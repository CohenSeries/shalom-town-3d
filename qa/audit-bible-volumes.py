#!/usr/bin/env python3
"""Structural integrity audit for the 12 compressed Bible data volumes.

This is deliberately schema-discovery-safe: it validates gzip/UTF-8/JSON integrity,
reports observed shapes and candidate verse records, and does not claim complete
canon coverage or interlinear accuracy until the source schema is formally mapped.
"""
from __future__ import annotations

import gzip
import json
import sys
from collections import Counter
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parents[1]
VOLUME_DIR = ROOT / "assets" / "bible"
VOLUME_COUNT = 12


def reject_constant(value: str) -> None:
    raise ValueError(f"non-standard JSON numeric constant: {value}")


def walk(value: Any, path: str = "$"):
    yield path, value
    if isinstance(value, dict):
        for key, child in value.items():
            yield from walk(child, f"{path}.{key}")
    elif isinstance(value, list):
        for index, child in enumerate(value):
            yield from walk(child, f"{path}[{index}]")


def has_unpaired_surrogate(value: str) -> bool:
    return any(0xD800 <= ord(char) <= 0xDFFF for char in value)


def audit(path: Path) -> tuple[bool, dict[str, Any]]:
    try:
        with gzip.open(path, "rt", encoding="utf-8", errors="strict") as stream:
            payload = json.load(stream, parse_constant=reject_constant)
    except Exception as exc:
        return False, {"file": str(path.relative_to(ROOT)), "error": str(exc)}

    key_counts: Counter[str] = Counter()
    string_count = 0
    object_count = 0
    array_count = 0
    surrogate_paths: list[str] = []
    candidate_refs: Counter[tuple[str, str, str]] = Counter()
    tokenish_arrays = 0

    for node_path, node in walk(payload):
        if isinstance(node, dict):
            object_count += 1
            key_counts.update(str(key) for key in node)
            if all(key in node for key in ("bookId", "chapterNumber", "verseNumber")):
                candidate_ref = tuple(json.dumps(node[key], ensure_ascii=False, sort_keys=True) for key in ("bookId", "chapterNumber", "verseNumber"))
                candidate_refs[candidate_ref] += 1
        elif isinstance(node, list):
            array_count += 1
            leaf = node_path.lower()
            if any(term in leaf for term in ("token", "word", "align")):
                tokenish_arrays += 1
        elif isinstance(node, str):
            string_count += 1
            if has_unpaired_surrogate(node):
                surrogate_paths.append(node_path)

    duplicate_refs = [ref for ref, count in candidate_refs.items() if count > 1]
    ok = not surrogate_paths
    summary = {
        "file": str(path.relative_to(ROOT)),
        "root_type": type(payload).__name__,
        "objects": object_count,
        "arrays": array_count,
        "strings": string_count,
        "candidate_verse_records": sum(candidate_refs.values()),
        "duplicate_candidate_verse_refs": len(duplicate_refs),
        "tokenish_arrays": tokenish_arrays,
        "top_keys": list(payload.keys())[:30] if isinstance(payload, dict) else [],
        "frequent_keys": key_counts.most_common(20),
        "unpaired_surrogate_strings": len(surrogate_paths),
    }
    if surrogate_paths:
        summary["surrogate_examples"] = surrogate_paths[:5]
    if duplicate_refs:
        summary["duplicate_ref_examples"] = [list(ref) for ref in duplicate_refs[:5]]
    return ok, summary


def main() -> int:
    if not VOLUME_DIR.is_dir():
        print(f"FAIL: missing Bible data directory: {VOLUME_DIR}")
        return 1

    failures = 0
    total_bytes = 0
    for number in range(1, VOLUME_COUNT + 1):
        path = VOLUME_DIR / f"vol-{number}.json.gz"
        if not path.is_file():
            print(f"FAIL: missing volume {path.relative_to(ROOT)}")
            failures += 1
            continue
        total_bytes += path.stat().st_size
        ok, report = audit(path)
        print(json.dumps(report, ensure_ascii=False, sort_keys=True))
        if not ok:
            failures += 1
            print(f"FAIL: {path.name} contains invalid Unicode scalar data")

    print(
        f"Bible volume integrity: {VOLUME_COUNT - failures}/{VOLUME_COUNT} "
        f"volumes structurally readable; {total_bytes:,} compressed bytes."
    )
    print(
        "LIMITATION: this audit does not yet certify 66-book coverage, "
        "chapter/verse completeness, source provenance, or word-level alignment."
    )
    return 1 if failures else 0


if __name__ == "__main__":
    raise SystemExit(main())
