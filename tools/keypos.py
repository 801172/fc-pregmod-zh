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

# --- 后续踩坑补丁：这些位置看起来像文本，其实是段落名 / 选项键 / 引擎标识符 ---
# 翻掉它们 = 运行时 "the passage ... does not exist"、选项值 undefined、ReferenceError。
# 1) 段落（passage）名：App.DomPassage 定义、passageLink 第二参、Engine.play/goto/showPassage、
#    V.nextLink 赋值、对象里的 nextLink 字段
PASSAGE_PATTERNS = [
    re.compile(r'new\s+App\.DomPassage\s*\(\s*("(?:\\.|[^"\\])*"|\'(?:\\.|[^\'\\])*\')'),
    re.compile(r'\.passageLink\s*\(\s*(?:"(?:\\.|[^"\\])*"|\'(?:\\.|[^\'\\])*\')\s*,\s*("(?:\\.|[^"\\])*"|\'(?:\\.|[^\'\\])*\')'),
    re.compile(r'Engine\.(?:play|showPassage|goto)\s*\(\s*("(?:\\.|[^"\\])*"|\'(?:\\.|[^\'\\])*\')'),
    re.compile(r'\.nextLink\s*=\s*("(?:\\.|[^"\\])*"|\'(?:\\.|[^\'\\])*\')'),
    re.compile(r'\bnextLink\s*:\s*("(?:\\.|[^"\\])*"|\'(?:\\.|[^\'\\])*\')'),
]
# 2) 选项键：addOption(标签, "key", 对象) 的第二参；addValue(标签, value) 的 value（字符串时）
OPTIONKEY_PATTERNS = [
    re.compile(r'\.addOption\s*\(\s*(?:"(?:\\.|[^"\\])*"|\'(?:\\.|[^\'\\])*\')\s*,\s*("(?:\\.|[^"\\])*"|\'(?:\\.|[^\'\\])*\')'),
    re.compile(r'\.addValue\s*\(\s*(?:"(?:\\.|[^"\\])*"|\'(?:\\.|[^\'\\])*\')\s*,\s*("(?:\\.|[^"\\])*"|\'(?:\\.|[^\'\\])*\')'),
]

# 4) className getter 是 Serializable 的反序列化类名，翻了读档会找不到类
CLASSNAME_PATTERNS = [
    re.compile(r'get\s+className\s*\(\s*\)\s*\{\s*return\s*("(?:\\.|[^"\\])*"|\'(?:\\.|[^\'\\])*\')'),
]
# 3) 已实际踩过的标识符，逐字不能再翻（保险起见再记一份）
PROTECTED = {
    # passage 名
    'Economy Intro', 'Next Week', 'Costs Budget', 'Rep Budget', 'Backwards Compatibility',
    'Variable Difference', 'Free Range Dairy Assignment Scene',
    'MOD_Edit Arcology Cheat Datatype Cleanup', 'MOD_Edit Neighbor Arcology Cheat Datatype Cleanup',
    'Alpha disclaimer', 'Starting Girls', 'Intro Summary', 'Main',
    # 选项 key
    'SexSlaveCount', 'Authority', 'NPCSlaves', 'AProsperityCap', 'RIEPerWeek',
    # 函数名 / 内部标识符
    'generateXXGeneticQuirks', 'generateXYGeneticQuirks', 'generateAge',

    # Job 枚举值（存档里 slave.assignment 存的就是这些字符串）
    'be a subordinate slave', 'live with your Head Girl', 'live with your agent',
    'be confined in the arcade', 'be confined in the cellblock', 'get treatment in the clinic',
    'serve in the master suite', 'learn in the schoolroom', 'labor in the production line',

    # 选项取值：单参数 addValue / addValueList 的裸字符串（label 即 value，不能翻）
    'a committee', 'a corporation', 'an individual', 'an oligarchy', 'direct democracy', 'elected officials',
    # 语言 / 地区名：值必须保持英文（显示走 continentNames / languageNames / nationalityNames 映射）
    'English', 'Spanish', 'Arabic', 'Chinese', 'Japanese', 'Portuguese', 'German', 'Russian', 'Italian',
    'Norwegian', 'Latin', 'Ancient Egyptian', 'Nahuatl',
    'North America', 'South America', 'Brazil', 'Western Europe', 'Central Europe', 'Eastern Europe',
    'Southern Europe', 'Scandinavia', 'the Middle East', 'Africa', 'Asia', 'Australia', 'Japan',
}


def _top_elements(text, start, end):
    """Split text[start:end] into top-level comma-separated (start,end) spans."""
    out, cur, depth, instr, esc = [], start, 0, None, False
    i = start
    while i < end:
        c = text[i]
        if instr:
            if esc: esc = False
            elif c == '\\': esc = True
            elif c == instr: instr = None
        else:
            if c in '"\'`': instr = c
            elif c in '([{': depth += 1
            elif c in ')]}': depth -= 1
            elif c == ',' and depth == 0:
                out.append((cur, i)); cur = i + 1
        i += 1
    if cur < end:
        out.append((cur, end))
    res = []
    for a, b in out:
        while a < b and text[a] in ' \t\r\n': a += 1
        while b > a and text[b - 1] in ' \t\r\n': b -= 1
        if a < b: res.append((a, b))
    return res


def _value_spans(text, sspans):
    """Protect values of single-arg addValue(...) and bare-string addValueList([...])."""
    out = []
    for m in re.finditer(r'\.addValue\s*\(', text):
        if _in(sspans, m.start()): continue
        op = m.end() - 1
        depth, i, instr, esc = 0, op, None, False
        while i < len(text):
            c = text[i]
            if instr:
                if esc: esc = False
                elif c == '\\': esc = True
                elif c == instr: instr = None
            else:
                if c in '"\'`': instr = c
                elif c == '(': depth += 1
                elif c == ')':
                    depth -= 1
                    if depth == 0: break
            i += 1
        els = _top_elements(text, op + 1, i)
        if len(els) == 1:
            a, b = els[0]
            seg = text[a:b]
            if len(seg) >= 2 and seg[0] in '"\'' and seg[-1] == seg[0]:
                out.append((a, b))
    for m in re.finditer(r'\.addValueList\s*\(', text):
        if _in(sspans, m.start()): continue
        op = m.end() - 1
        # first top-level argument
        depth, i, instr, esc = 0, op, None, False
        while i < len(text):
            c = text[i]
            if instr:
                if esc: esc = False
                elif c == '\\': esc = True
                elif c == instr: instr = None
            else:
                if c in '"\'`': instr = c
                elif c in '([{': depth += 1
                elif c in ')]}':
                    depth -= 1
                    if depth == 0: break
                elif c == ',' and depth == 1: break
            i += 1
        a0 = op + 1
        while a0 < i and text[a0] in ' \t\r\n': a0 += 1
        b0 = i
        while b0 > a0 and text[b0 - 1] in ' \t\r\n': b0 -= 1
        if a0 < b0 and text[a0] == '[' and text[b0 - 1] == ']':
            for a, b in _top_elements(text, a0 + 1, b0 - 1):
                seg = text[a:b]
                if len(seg) >= 2 and seg[0] in '"\'' and seg[-1] == seg[0]:
                    out.append((a, b))
    return out


def _raw_string(span_text):
    """'\"foo\"' -> foo (simple unescape of quotes/backslashes)."""
    if len(span_text) >= 2 and span_text[0] in '"\'' and span_text[-1] == span_text[0]:
        body = span_text[1:-1]
        return body.replace('\\' + span_text[0], span_text[0]).replace('\\\\', '\\')
    return span_text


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
    # 段落名 / 选项键 / 引擎标识符（含此前踩坑的具体词）
    for rx in PASSAGE_PATTERNS + OPTIONKEY_PATTERNS + CLASSNAME_PATTERNS:
        for m in rx.finditer(text):
            if _in(sspans, m.start()):
                continue
            spans.append((m.start(1), m.end(1)))
    for a, b in sspans:
        if _raw_string(text[a:b]) in PROTECTED:
            spans.append((a, b))
    spans.extend(_value_spans(text, sspans))
    spans.sort()
    return spans


def hits(spans, pos):
    for a, b in spans:
        if a <= pos < b:
            return True
        if a > pos:
            break
    return False
