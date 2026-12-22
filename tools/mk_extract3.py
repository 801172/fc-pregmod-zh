# -*- coding: utf-8 -*-
r"""由 extract2.py 生成 extract3.py：额外记录每条 segment 的源文件路径（file 字段）。"""
import io
import os
import re
import sys

sys.stdout.reconfigure(encoding="utf-8")

TOOLS = r"C:\Users\疾驰往泰拉还有9小时\Desktop\FC_汉化工作副本\tools"
src = io.open(os.path.join(TOOLS, "extract2.py"), encoding="utf-8", errors="replace").read()
src = src.replace("'segments2.jsonl'", "'segments3.jsonl'")
# 在记录字典里加 file 字段
src = src.replace("'tokens': toks,", "'tokens': toks,\n            'file': rel,")
out = os.path.join(TOOLS, "extract3.py")
io.open(out, "w", encoding="utf-8", newline="\n").write(src)
print("extract3.py 已生成")
print("含 file 注入:", "'file': rel," in src)
# 打印原记录构造片段，便于核对
i = src.find("'tokens': toks")
print(src[max(0, i - 260):i + 180])
