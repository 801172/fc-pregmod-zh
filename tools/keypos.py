# -*- coding: utf-8 -*-
"""Which string literals are *code keys* and must never be translated.

A garment key (`"a sundress"`), an item key (`"an evening dress"`), a `contains:` entry,
a `case` label on a data switch, a data-table object key — translating any of them
silently breaks lookups: the switch never matches, the filter never finds the item.

`key_spans(text)` returns [(start, end)] spans of whole literals (quotes included)
that sit in a key position. `hits(spans, pos)` is the membership test.
"""
import re

SWITCH = re.compile(r'switch\s*\(([^)]*)\)')
CASE = re.compile(r'case\s*("(?:\\.|[^"\\])*")\s*:')
SCALAR = [
    re.compile(r'clothes:\s*("(?:\\.|[^"\\])*")'),
    re.compile(r'\.clothes\s*=\s*("(?:\\.|[^"\\])*")'),
    re.compile(r'\.clothes\.includes\(\s*("(?:\\.|[^"\\])*")'),
    re.compile(r'isItemAccessible\.entry\(\s*("(?:\\.|[^"\\])*")'),
    re.compile(r'\bV\.clothes\s*=\s*("(?:\\.|[^"\\])*")'),
    re.compile(r'\b(?:slave|activeSlave)\.clothes\s*=\s*("(?:\\.|[^"\\])*")'),
    re.compile(r'\b(?:slave|activeSlave)\.(?:hStyle|shoes|accessory)\s*=\s*("(?:\\.|[^"\\])*")'),
    re.compile(r'\bV\.boughtItem\.clothing\[("(?:\\.|[^"\\])*")\]'),
    re.compile(r'querySelectorAll\(\s*(\'(?:\\.|[^\'\\])*\'|"(?:\\.|[^"\\])*")'),
    re.compile(r'querySelector\(\s*(\'(?:\\.|[^\'\\])*\'|"(?:\\.|[^"\\])*")'),
    re.compile(r'getElementById\(\s*(\'(?:\\.|[^\'\\])*\'|"(?:\\.|[^"\\])*")'),
]
CONTAINS = re.compile(r'contains:\s*\[([^\]]*)\]')
OBJKEY = re.compile(r'("(?:\\.|[^"\\])*")\s*:\s*[\[{]')
TEXTY = ('slavetext', 'text', 'msg', 'description', 'desc', 'caption')


def _string_spans(text):
    spans, i, n = [], 0, len(text)
    while i < n:
        c = text[i]
        if c in '"\'':
            j = i + 1
            while j < n:
                if text[j] == '\\':
                    j += 2
                    continue
                if text[j] == c:
                    break
                j += 1
            spans.append((i, j + 1))
            i = j + 1
            continue
        if c == '`':
            j, depth = i + 1, 0
            while j < n:
                if text[j] == '\\':
                    j += 2
                    continue
                if text[j] == '$' and j + 1 < n and text[j + 1] == '{':
                    depth += 1
                    j += 2
                    continue
                if text[j] == '}' and depth:
                    depth -= 1
                elif text[j] == '`' and not depth:
                    break
                j += 1
            spans.append((i, j + 1))
            i = j + 1
            continue
        i += 1
    return spans


def _in(spans, pos):
    for a, b in spans:
        if a <= pos < b:
            return True
    return False


def _switch_blocks(text, sspans):
    out = []
    for m in SWITCH.finditer(text):
        if _in(sspans, m.start()):
            continue
        j = m.end()
        while j < len(text) and text[j] in ' \t\r\n':
            j += 1
        if j >= len(text) or text[j] != '{':
            continue
        depth, k = 0, j
        while k < len(text):
            if _in(sspans, k):
                for a, b in sspans:
                    if a == k:
                        k = b
                        break
                continue
            if text[k] == '{':
                depth += 1
            elif text[k] == '}':
                depth -= 1
                if depth == 0:
                    break
            k += 1
        out.append((m.group(1).lower(), j, k))
    return out


def key_spans(text):
    sspans = _string_spans(text)
    spans = []
    blocks = _switch_blocks(text, sspans)
    for m in CASE.finditer(text):
        if _in(sspans, m.start()):
            continue
        subj = None
        for s, a, b in blocks:
            if a <= m.start() <= b:
                subj = s
                break
        if subj is None:
            continue
        if any(t in subj for t in TEXTY):
            continue
        spans.append((m.start(1), m.end(1)))
    for rx in SCALAR:
        for m in rx.finditer(text):
            if _in(sspans, m.start()):
                continue
            spans.append((m.start(1), m.end(1)))
    for m in CONTAINS.finditer(text):
        base = m.start(1)
        for lit in re.finditer(r'"(?:\\.|[^"\\])*"', m.group(1)):
            spans.append((base + lit.start(), base + lit.end()))
    for m in OBJKEY.finditer(text):
        # object keys inside data tables, but not inside a sentence template
        line_start = text.rfind('\n', 0, m.start()) + 1
        prefix = text[line_start:m.start()]
        if '$' in prefix or '`' in prefix or '.' in prefix:
            continue
        spans.append((m.start(1), m.end(1)))
    spans.sort()
    return spans


def hits(spans, pos):
    for a, b in spans:
        if a <= pos < b:
            return True
        if a > pos:
            break
    return False
