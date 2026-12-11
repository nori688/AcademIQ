"""Подготовка реального датасета UCI "Student Performance" (Cortez & Silva, 2008).

Источник: https://archive.ics.uci.edu/dataset/320/student+performance
Файлы: data/raw/student-mat.csv (395 студентов, математика) и
       data/raw/student-por.csv (649 студентов, португальский язык).

Что делаем:
1. объединяем два предмета в один датафрейм;
2. переводим оценки из 20-балльной шкалы в 100-балльную (G3 * 5);
3. оставляем только признаки, которые не дискриминируют студента
   (пол, адрес, образование и работа родителей, семейное положение — убраны);
4. генерируем имена для отображения (в открытом датасете их нет).

Запуск:  python prepare_data.py
"""

from __future__ import annotations

import csv
from pathlib import Path

import numpy as np
import pandas as pd

BASE = Path(__file__).resolve().parent
RAW = BASE / "data" / "raw"
DATA = BASE / "data"

COURSES = {"student-mat.csv": ("Математика", "MAT"), "student-por.csv": ("Португальский язык", "POR")}

# числовые признаки: колонка в датасете -> понятное имя
NUMERIC = {
    "absences": "absences",
    "studytime": "studytime",
    "failures": "failures",
    "goout": "goout",
    "Dalc": "dalc",
    "Walc": "walc",
    "health": "health",
    "freetime": "freetime",
    "traveltime": "traveltime",
}

# да/нет признаки
BINARY = ["schoolsup", "famsup", "paid", "activities", "higher", "internet"]

LAST_NAMES = [
    "Ахметов", "Оспанов", "Сериков", "Жумабаев", "Нурланов", "Бекова", "Смагулова",
    "Ким", "Ибраева", "Толеген", "Сатыбалдиев", "Мухтаров", "Алимжан", "Досжан",
    "Ергали", "Куаныш", "Аманжол", "Байжанов", "Габдуллина", "Жакупова", "Исаев",
    "Калиев", "Мукашева", "Оралбек", "Рахимов", "Сагиндыкова", "Ускенбай",
    "Шарипова", "Юсупов", "Якупова", "Абдрахманов", "Сарсенов", "Турсынбек",
]

FIRST_NAMES = [
    "Айгерим", "Данияр", "Мадина", "Ерасыл", "Аружан", "Нурсултан", "Камила",
    "Алишер", "Дильназ", "Санжар", "Аяулым", "Бекзат", "Жанна", "Тимур", "Инкар",
    "Арман", "Асель", "Ержан", "Меруерт", "Даулет", "Сабина", "Руслан", "Томирис",
    "Азамат", "Перизат", "Нурбол", "Жанель", "Мирас", "Аида", "Елдос", "Аяна",
    "Бексултан", "Алия", "Нурдаулет",
]


def load_frame() -> pd.DataFrame:
    frames = []
    for filename, (course, code) in COURSES.items():
        frame = pd.read_csv(RAW / filename, sep=";")
        frame["course"] = course
        frame["course_code"] = code
        frame["school"] = frame["school"].map({"GP": "Габриэль Перейра", "MS": "Моуринью"})
        frames.append(frame)

    frame = pd.concat(frames, ignore_index=True)

    # оценки 0..20 -> 0..100
    for column in ["G1", "G2", "G3"]:
        frame[column] = frame[column] * 5

    frame = frame.rename(columns={"G1": "g1", "G2": "g2", "G3": "g3"})

    for source, target in NUMERIC.items():
        frame[target] = frame[source].astype(float)

    for column in BINARY:
        frame[column] = (frame[column] == "yes").astype(int)

    return frame


def add_display_names(frame: pd.DataFrame) -> pd.DataFrame:
    """В датасете нет имён — генерируем стабильные псевдонимы для интерфейса."""
    rng = np.random.default_rng(7)
    used: set[str] = set()
    names = []
    for _ in range(len(frame)):
        while True:
            name = f"{rng.choice(LAST_NAMES)} {rng.choice(FIRST_NAMES)}"
            if name not in used:
                used.add(name)
                names.append(name)
                break
    frame["full_name"] = names
    return frame


def main() -> None:
    frame = load_frame()
    frame = add_display_names(frame)
    frame = frame.sort_values(["course_code", "school"]).reset_index(drop=True)

    frame["student_id"] = [f"S{i + 1:04d}" for i in range(len(frame))]
    frame["group_name"] = frame["school"] + " · " + frame["course"]

    columns = [
        "student_id", "full_name", "group_name",
        "g1", "g2", "absences", "studytime", "failures", "goout",
        "dalc", "walc", "health", "freetime", "traveltime",
        "schoolsup", "famsup", "paid", "activities", "higher", "internet",
        "g3",
    ]

    DATA.mkdir(exist_ok=True)
    frame[columns].to_csv(DATA / "students.csv", index=False, encoding="utf-8")

    print(f"Готово: {len(frame)} студентов -> data/students.csv")
    print(frame["group_name"].value_counts().to_string())
    print(f"средний итоговый балл: {frame['g3'].mean():.1f} из 100")
    print(f"выпускников с 0 баллов (отчислены): {int((frame['g3'] == 0).sum())}")


if __name__ == "__main__":
    main()
