#!/usr/bin/env python3
"""Validate the personalized LLM post-training built-in question bank."""

from __future__ import annotations

import json
import re
import sys
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
QUESTION_ROOT = ROOT / "public" / "questions"

EXPECTED_CATEGORY = "LLM 后训练"
EXPECTED_FILES = [
    "post-training/basics.json",
    "post-training/data.json",
    "post-training/sft.json",
    "post-training/preference.json",
    "post-training/rl.json",
    "post-training/evaluation.json",
]
EXPECTED_MODULES = {
    "后训练基础",
    "数据构造与轨迹蒸馏",
    "SFT与QLoRA",
    "偏好学习与DPO",
    "GRPO与Agentic RL",
    "后训练评测与面试防御",
}
PERSONAL_ANCHORS = [
    "AirportAlertGym",
    "Qwen2.5-14B",
    "QLoRA",
    "DPO",
    "GRPO",
    "Evidence Pack",
    "runtime log",
    "unsupported detector claim",
    "taxonomy drift",
    "Langfuse",
    "Golden Set",
    "Recall@5",
    "Citation Coverage",
]

FAILURES: list[str] = []


def read_text(path: Path) -> str:
    try:
        return path.read_text(encoding="utf-8")
    except FileNotFoundError:
        FAILURES.append(f"missing file: {path.relative_to(ROOT)}")
        return ""


def assert_contains(path: str, text: str, needle: str) -> None:
    if needle not in text:
        FAILURES.append(f"{path} should contain {needle!r}")


def load_questions(relative_path: str) -> list[dict]:
    path = QUESTION_ROOT / relative_path
    if not path.exists():
        FAILURES.append(f"missing question file: public/questions/{relative_path}")
        return []
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except json.JSONDecodeError as exc:
        FAILURES.append(f"invalid JSON in public/questions/{relative_path}: {exc}")
        return []
    if not isinstance(data, list):
        FAILURES.append(f"public/questions/{relative_path} must be a JSON array")
        return []
    return data


def main() -> int:
    loader = read_text(ROOT / "src" / "lib" / "questionLoader.ts")
    db = read_text(ROOT / "src" / "lib" / "db.ts")
    types = read_text(ROOT / "src" / "types" / "index.ts")

    assert_contains("src/lib/questionLoader.ts", loader, EXPECTED_CATEGORY)
    assert_contains("src/lib/db.ts", db, EXPECTED_CATEGORY)
    assert_contains("src/types/index.ts", types, EXPECTED_CATEGORY)

    for file in EXPECTED_FILES:
        assert_contains("src/lib/questionLoader.ts", loader, file)

    for module in EXPECTED_MODULES:
        assert_contains("src/lib/db.ts", db, module)
        assert_contains("src/types/index.ts", types, module)

    questions: list[dict] = []
    for relative_path in EXPECTED_FILES:
        for item in load_questions(relative_path):
            if isinstance(item, dict):
                questions.append({**item, "_file": relative_path})
            else:
                FAILURES.append(f"public/questions/{relative_path} contains a non-object item")

    if len(questions) < 60:
        FAILURES.append(f"expected at least 60 post-training questions, found {len(questions)}")

    modules = {q.get("module") for q in questions}
    missing_modules = EXPECTED_MODULES.difference(modules)
    extra_modules = modules.difference(EXPECTED_MODULES)
    if missing_modules:
        FAILURES.append(f"missing modules in questions: {sorted(missing_modules)}")
    if extra_modules:
        FAILURES.append(f"unexpected modules in questions: {sorted(extra_modules)}")

    ids = Counter(str(q.get("id", "")) for q in questions)
    duplicate_ids = [qid for qid, count in ids.items() if count > 1]
    if duplicate_ids:
        FAILURES.append(f"duplicate question ids: {duplicate_ids}")

    normalized_questions = Counter(
        re.sub(r"\s+", " ", str(q.get("question", "")).strip()) for q in questions
    )
    duplicate_questions = [text for text, count in normalized_questions.items() if text and count > 1]
    if duplicate_questions:
        FAILURES.append(f"duplicate question text: {duplicate_questions[:5]}")

    difficulty_counts = Counter(q.get("difficulty") for q in questions)
    for difficulty in (1, 2, 3):
        if difficulty_counts[difficulty] < 12:
            FAILURES.append(
                f"difficulty {difficulty} should have at least 12 questions, "
                f"found {difficulty_counts[difficulty]}"
            )

    anchor_hits = Counter()
    for q in questions:
        file = q.get("_file")
        qid = q.get("id")
        if not isinstance(q.get("id"), str) or not q["id"].strip():
            FAILURES.append(f"{file}: question has missing id")
        if q.get("difficulty") not in (1, 2, 3):
            FAILURES.append(f"{file} {qid}: invalid difficulty {q.get('difficulty')!r}")
        if q.get("module") not in EXPECTED_MODULES:
            FAILURES.append(f"{file} {qid}: invalid module {q.get('module')!r}")
        if not isinstance(q.get("question"), str) or len(q["question"].strip()) < 12:
            FAILURES.append(f"{file} {qid}: question is too short")
        if not isinstance(q.get("answer"), str) or len(q["answer"].strip()) < 260:
            FAILURES.append(f"{file} {qid}: answer is too short")
        tags = q.get("tags")
        if not isinstance(tags, list) or len(tags) < 3:
            FAILURES.append(f"{file} {qid}: expected at least 3 tags")

        answer = str(q.get("answer", ""))
        for anchor in PERSONAL_ANCHORS:
            if anchor in answer:
                anchor_hits[anchor] += 1

    for anchor in PERSONAL_ANCHORS:
        if anchor_hits[anchor] == 0:
            FAILURES.append(f"personalized anchor never appears in answers: {anchor}")

    if FAILURES:
        print("LLM post-training question bank check failed:")
        for failure in FAILURES:
            print(f"- {failure}")
        return 1

    print(
        "LLM post-training question bank check passed: "
        f"{len(questions)} questions, modules={len(modules)}, "
        f"difficulty={dict(sorted(difficulty_counts.items()))}"
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
