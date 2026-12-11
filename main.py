"""AcademIQ — прогноз успеваемости студентов (датасет UCI Student Performance).

Запуск:  uvicorn main:app --port 8099
"""

from __future__ import annotations

from pathlib import Path

import joblib
import numpy as np
import pandas as pd
from fastapi import FastAPI, HTTPException
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel

BASE = Path(__file__).resolve().parent
MODEL_PATH = BASE / "models" / "model.joblib"

# зоны риска по прогнозному баллу (100-балльная шкала)
RISK_LOW, RISK_MID = 70, 50


def risk_of(score: float) -> str:
    if score >= RISK_LOW:
        return "low"
    if score >= RISK_MID:
        return "mid"
    return "high"


# ---------------------------------------------------------------- данные и модель

if not MODEL_PATH.exists():
    import train

    train.main()

bundle = joblib.load(MODEL_PATH)
MODEL = bundle["model"]
FEATURES: list[str] = bundle["features"]
BEHAVIOR_MODEL = bundle["behavior_model"]
BEHAVIOR_FEATURES: list[str] = bundle["behavior_features"]
LABELS: dict[str, str] = bundle["labels"]
HINTS: dict[str, str] = bundle["hints"]
BINARIES: list[str] = bundle["binaries"]
METRICS: dict = bundle["metrics"]

STUDENTS = pd.read_csv(BASE / "data" / "students.csv")
# модель может выйти за границы шкалы — обрезаем до 0..100
STUDENTS["prediction"] = np.round(
    np.clip(MODEL.predict(STUDENTS[FEATURES]), 0, 100), 1
)
STUDENTS["behavior_prediction"] = np.round(
    np.clip(BEHAVIOR_MODEL.predict(STUDENTS[BEHAVIOR_FEATURES]), 0, 100), 1
)
STUDENTS["risk"] = [risk_of(score) for score in STUDENTS["prediction"]]
MEDIAN = {name: float(STUDENTS[name].median()) for name in FEATURES}

# признаки, которые можно менять в сценарии «что если»
TUNABLE = ["g1", "g2", "absences", "studytime", "failures", "goout", "walc"]

MAE = float(METRICS["best"]["mae"])


def recommendations(row: dict) -> list[dict]:
    """Простые правила поверх признаков: что куратору делать дальше."""
    items: list[dict] = []
    if row["absences"] >= 10:
        items.append({"code": "absences", "severity": "high", "value": int(row["absences"])})
    if row["failures"] >= 1:
        items.append({"code": "failures", "severity": "high", "value": int(row["failures"])})
    if row["g2"] < 50:
        items.append({"code": "g2_low", "severity": "high", "value": None})
    if row["studytime"] <= 1:
        items.append({"code": "studytime", "severity": "mid", "value": None})
    if row["goout"] >= 4 and row["walc"] >= 3:
        items.append({"code": "lifestyle", "severity": "mid", "value": None})
    if not items:
        items.append({"code": "ok", "severity": "low", "value": None})
    return items[:3]


def contributions(values: dict) -> list[dict]:
    """Вклад признака = насколько изменится прогноз, если признак станет средним.

    Model-agnostic объяснение (упрощённый SHAP): не требует лишних библиотек
    и легко объясняется на защите.
    """
    base = float(MODEL.predict(pd.DataFrame([values])[FEATURES])[0])
    result = []
    for name in FEATURES:
        probe = dict(values)
        probe[name] = MEDIAN[name]
        shifted = float(MODEL.predict(pd.DataFrame([probe])[FEATURES])[0])
        result.append(
            {"key": name, "label": LABELS[name], "delta": round(base - shifted, 1)}
        )
    result.sort(key=lambda item: abs(item["delta"]), reverse=True)
    return result


def student_row(student_id: str) -> pd.Series:
    match = STUDENTS[STUDENTS["student_id"] == student_id]
    if match.empty:
        raise HTTPException(status_code=404, detail="student not found")
    return match.iloc[0]


def features_of(row) -> dict:
    return {name: float(row[name]) for name in FEATURES}


# ------------------------------------------------------------------------- API

app = FastAPI(title="AcademIQ")
app.mount("/static", StaticFiles(directory=BASE / "static"), name="static")


class WhatIf(BaseModel):
    student_id: str
    g1: float | None = None
    g2: float | None = None
    absences: float | None = None
    studytime: float | None = None
    failures: float | None = None
    goout: float | None = None
    walc: float | None = None


@app.get("/")
def index() -> FileResponse:
    return FileResponse(BASE / "static" / "index.html")


@app.get("/api/model")
def model_info() -> dict:
    return {
        "name": bundle["model_name"],
        "metrics": METRICS,
        "features": [{"key": k, "label": v} for k, v in LABELS.items()],
        "tunable": TUNABLE,
    }


@app.get("/api/overview")
def overview() -> dict:
    counts = STUDENTS["risk"].value_counts().to_dict()
    return {
        "students": int(len(STUDENTS)),
        "groups": sorted(STUDENTS["group_name"].unique().tolist()),
        "average_prediction": round(float(STUDENTS["prediction"].mean()), 1),
        "average_actual": round(float(STUDENTS["g3"].mean()), 1),
        "risk": {
            "low": int(counts.get("low", 0)),
            "mid": int(counts.get("mid", 0)),
            "high": int(counts.get("high", 0)),
        },
        "model": bundle["model_name"],
        "mae": METRICS["best"]["mae"],
        "r2": METRICS["best"]["r2"],
        "within10": METRICS["best"]["within10"],
        "baseline_mae": METRICS["baseline_mae"],
        "behavior_mae": METRICS["behavior"]["mae"],
        "samples": int(METRICS["samples"]),
        "risk_thresholds": {"low": RISK_LOW, "mid": RISK_MID},
    }


@app.get("/api/students")
def students(group: str | None = None, risk: str | None = None, q: str | None = None) -> dict:
    frame = STUDENTS
    if group:
        frame = frame[frame["group_name"] == group]
    if risk:
        frame = frame[frame["risk"] == risk]
    if q:
        frame = frame[frame["full_name"].str.contains(q, case=False, na=False)]
    # студенты с итоговым баллом 0 — фактически отчислены; держим их в конце
    # списка, иначе они занимают весь первый экран
    frame = frame.assign(_drop=(frame["g3"] <= 0)).sort_values(["_drop", "prediction"])

    rows = [
        {
            "id": row["student_id"],
            "name": row["full_name"],
            "group": row["group_name"],
            "absences": float(row["absences"]),
            "g2": float(row["g2"]),
            "actual": float(row["g3"]),
            "prediction": float(row["prediction"]),
            "risk": row["risk"],
        }
        for _, row in frame.iterrows()
    ]
    return {"count": len(rows), "items": rows}


@app.get("/api/students/{student_id}")
def student_detail(student_id: str) -> dict:
    row = student_row(student_id)
    values = features_of(row)
    prediction = float(row["prediction"])

    return {
        "id": row["student_id"],
        "name": row["full_name"],
        "group": row["group_name"],
        "features": values,
        "labels": LABELS,
        "hints": HINTS,
        "binaries": BINARIES,
        "variability": float(MAE),
        "interval": [round(max(0, prediction - MAE), 1), round(min(100, prediction + MAE), 1)],
        "actual": float(row["g3"]),
        "prediction": prediction,
        "behavior_prediction": float(row["behavior_prediction"]),
        "risk": row["risk"],
        "history": [
            {"label": "G1", "score": float(row["g1"])},
            {"label": "G2", "score": float(row["g2"])},
            {"label": "итог", "score": float(row["g3"])},
        ],
        "contributions": contributions(values),
        "recommendations": recommendations(values),
        "tunable": TUNABLE,
    }


@app.post("/api/whatif")
def whatif(payload: WhatIf) -> dict:
    row = student_row(payload.student_id)
    values = features_of(row)
    for name in TUNABLE:
        value = getattr(payload, name)
        if value is not None:
            values[name] = float(value)

    score = float(MODEL.predict(pd.DataFrame([values])[FEATURES])[0])
    score = round(max(0.0, min(100.0, score)), 1)
    return {
        "prediction": score,
        "base_prediction": float(row["prediction"]),
        "risk": risk_of(score),
        "contributions": contributions(values),
        "interval": [round(max(0, score - MAE), 1), round(min(100, score + MAE), 1)],
    }
