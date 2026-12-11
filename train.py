"""Обучение моделей прогноза итогового балла (датасет UCI Student Performance).

Обучаем два варианта:
  • ПОЛНЫЙ  — текущие оценки G1, G2 + поведенческие признаки (основной прогноз);
  • БЕЗ ОЦЕНОК — только поведение (что можно сказать в начале семестра).

Запуск:  python train.py
"""

from __future__ import annotations

import json
from pathlib import Path

import joblib
import numpy as np
import pandas as pd
from sklearn.ensemble import GradientBoostingRegressor, RandomForestRegressor
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
from sklearn.model_selection import train_test_split

BASE = Path(__file__).resolve().parent
DATA = BASE / "data" / "students.csv"
MODELS = BASE / "models"
MODEL_PATH = MODELS / "model.joblib"

BEHAVIOR_FEATURES = [
    "absences",
    "studytime",
    "failures",
    "goout",
    "dalc",
    "walc",
    "health",
    "freetime",
    "traveltime",
    "schoolsup",
    "famsup",
    "paid",
    "activities",
    "higher",
    "internet",
]
FEATURES = ["g1", "g2"] + BEHAVIOR_FEATURES

LABELS = {
    "g1": "Оценка за 1-й рубеж",
    "g2": "Оценка за 2-й рубеж",
    "absences": "Пропущено занятий",
    "studytime": "Время на учёбу (1–4)",
    "failures": "Несданные предметы в прошлом",
    "goout": "Встречи с друзьями (1–5)",
    "dalc": "Алкоголь в будни (1–5)",
    "walc": "Алкоголь в выходные (1–5)",
    "health": "Здоровье (1–5)",
    "freetime": "Свободное время (1–5)",
    "traveltime": "Дорога до школы (1–4)",
    "schoolsup": "Доп. занятия в школе",
    "famsup": "Поддержка семьи",
    "paid": "Платные занятия",
    "activities": "Внеучебные секции",
    "higher": "Хочет в вуз",
    "internet": "Интернет дома",
}

HINTS = {
    "g1": "Оценка за первый рубежный контроль, пересчёт в 100-балльную шкалу.",
    "g2": "Оценка за второй рубежный контроль.",
    "absences": "Сколько занятий пропущено за семестр.",
    "studytime": "1 — меньше 2 часов в неделю, 4 — больше 10 часов.",
    "failures": "Сколько предметов было не сдано ранее.",
    "goout": "1 — почти не выходит, 5 — каждый день.",
    "walc": "1 — почти не пьёт, 5 — очень часто (выходные).",
    "dalc": "То же, но про рабочие дни.",
    "health": "1 — плохое, 5 — отличное самочувствие.",
    "freetime": "Сколько свободного времени после учёбы.",
    "traveltime": "1 — меньше 15 минут, 4 — больше часа.",
    "higher": "Планирует ли получать высшее образование.",
}

BINARIES = ["schoolsup", "famsup", "paid", "activities", "higher", "internet"]


def candidates() -> dict:
    return {
        "LinearRegression": LinearRegression(),
        "RandomForest": RandomForestRegressor(
            n_estimators=300, min_samples_leaf=1, random_state=42, n_jobs=-1
        ),
        "GradientBoosting": GradientBoostingRegressor(
            # Robust loss reduces the influence of the few abrupt zero-score
            # outcomes, while shallower trees regularize this small dataset.
            loss="huber",
            alpha=0.95,
            n_estimators=400,
            learning_rate=0.035,
            max_depth=2,
            min_samples_leaf=2,
            random_state=42,
        ),
    }


def scores(y_true, y_pred) -> dict:
    errors = np.abs(np.asarray(y_true) - np.asarray(y_pred))
    return {
        "mae": round(float(mean_absolute_error(y_true, y_pred)), 2),
        "rmse": round(float(np.sqrt(mean_squared_error(y_true, y_pred))), 2),
        "r2": round(float(r2_score(y_true, y_pred)), 3),
        # доля прогнозов, которые ошиблись меньше чем на 10 баллов из 100
        "within10": round(float(np.mean(errors <= 10)), 3),
    }


def main() -> dict:
    if not DATA.exists():
        from prepare_data import main as prepare

        prepare()

    frame = pd.read_csv(DATA)
    y = frame["g3"]

    train_idx, test_idx = train_test_split(frame.index, test_size=0.2, random_state=42)
    y_train, y_test = y.loc[train_idx], y.loc[test_idx]
    baseline_mae = round(float(np.mean(np.abs(y_test - y_train.mean()))), 2)

    x_train, x_test = frame.loc[train_idx, FEATURES], frame.loc[test_idx, FEATURES]

    print(f"{'модель':<18}{'MAE':>7}{'RMSE':>8}{'R2':>8}")
    print("-" * 41)
    results: dict[str, dict] = {}
    best_name, best_model, best_mae = "", None, float("inf")
    for name, model in candidates().items():
        model.fit(x_train, y_train)
        result = scores(y_test, model.predict(x_test))
        results[name] = result
        print(f"{name:<18}{result['mae']:>7}{result['rmse']:>8}{result['r2']:>8}")
        if result["mae"] < best_mae:
            best_name, best_model, best_mae = name, model, result["mae"]

    print(f"бейзлайн «среднее»: MAE {baseline_mae}")
    print(f"основная модель: {best_name}\n")

    # модель только на поведении (без текущих оценок)
    b_train, b_test = frame.loc[train_idx, BEHAVIOR_FEATURES], frame.loc[test_idx, BEHAVIOR_FEATURES]
    behavior_model = RandomForestRegressor(
        n_estimators=300, min_samples_leaf=1, random_state=42, n_jobs=-1
    )
    behavior_model.fit(b_train, y_train)
    behavior_scores = scores(y_test, behavior_model.predict(b_test))
    print(f"без текущих оценок (RandomForest): MAE {behavior_scores['mae']}")

    bundle = {
        "model": best_model,
        "model_name": best_name,
        "features": FEATURES,
        "behavior_model": behavior_model,
        "behavior_features": BEHAVIOR_FEATURES,
        "labels": LABELS,
        "hints": HINTS,
        "binaries": BINARIES,
        "metrics": {
            "best": results[best_name],
            "all": results,
            "baseline_mae": baseline_mae,
            "behavior": behavior_scores,
            "samples": int(len(frame)),
            "train_size": int(len(train_idx)),
            "test_size": int(len(test_idx)),
        },
    }

    MODELS.mkdir(exist_ok=True)
    joblib.dump(bundle, MODEL_PATH)
    (MODELS / "metrics.json").write_text(
        json.dumps(bundle["metrics"], ensure_ascii=False, indent=2), encoding="utf-8"
    )
    print(f"сохранено: {MODEL_PATH.relative_to(BASE)}")
    return bundle


if __name__ == "__main__":
    main()
