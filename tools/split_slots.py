# -*- coding: utf-8 -*-
"""split_slots.py —— 把 slots.jsonl 切成三个批次文件，直接喂给本地模型

用法：python tools/split_slots.py
产物：mods_dev/zh-religion-core/text/batches/batch{1,2,3}.jsonl
      + batch{1,2,3}.md（含该批次的指令头，复制即可发给模型）
"""
import json
import os
import sys

sys.stdout.reconfigure(encoding="utf-8")

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TEXT_DIR = os.path.join(ROOT, "mods_dev", "zh-religion-core", "text")
OUT = os.path.join(TEXT_DIR, "batches")

# kind=="actr" 是"种族×行为矩阵"，单独放批 5，避免把批 1 撑到 260 条
BATCHES = {
    1: (["rep", "ui", "act", "city"], "周报/界面/主动作业/城市阶段 —— 周报要短、界面更短、act 可以最露骨"),
    2: (["ev", "book"], "事件与经卷 —— sacredWed/inquest/blaspheme 必须重口"),
    3: (["angel", "sac", "redeem", "sanctify", "captive", "corrupt", "pact", "fac"],
        "献祭四档全 L2；fac.chapel 写出大理石与金箔的材质差异；captive/corrupt 写折翼与堕化"),
    4: (["canon", "path", "capture"],
        "封圣五类必须写得彼此不同：真天使禁血、伪天使紫绸吸饱血、原生恶魔锁链与契约、转化恶魔还记得名字；自立路线写僭越与成神"),
    7: (["ritual", "bind", "piety", "reveal", "realm", "reality", "fight", "good", "defile", "look", "work", "troop", "milk", "birth", "pit", "inv", "child", "retire", "feel", "meat", "raid", "ransom", "mod", "black", "recover"],
        "仪式与束缚（批 7）：献祭推血腥度、调教羞辱推变态度、恶魔束缚刻契约、敬虔影响行为。"
        "这批对应游戏里已经接好的按钮（信仰标签『·轻/·重』），写完立刻可见"),
    6: (["wed"],
        "婚礼三式 × 五种存在（R 结婚线）：simple 简约 / orgy 纵欲 / breed 受孕 × 人类·真天使·伪天使·原生恶魔·转化恶魔。"
        "id 里写着仪式与种族。真天使婚礼不许见血不许羞辱；伪天使是表演式圣洁底下的调教；恶魔婚礼是刻在皮肤上的契约；转化恶魔还记得原来的名字"),
    5: (["actr"],
        "种族×行为矩阵（P1）：id 里就写着种族与行为类。真天使：色色可以硬、不许见血、不许羞辱；伪天使：变态色色是主场、血只点缀；"
        "原生恶魔：全接，血与超级重口写实；转化恶魔：全接但还记得自己名字；人类：会怕会羞会崩。refuse 槽写她被要求时怎么拒绝"),
}

HEADER = """# 批次 {n}（{count} 条）—— 直接贴给本地模型

重点：{focus}

指令：按 §1 主提示词写，只输出 JSONL。每条按自己的 level / tone / heavyTokens / lenMin / lenMax 写。
L2 必须真的写重口，L0 不许写血——降级或越级都会被 `tools/text_slot_check.py` 判不合格。
输出保存为 `batch{n}.jsonl` 放进 `text/inbox/`，然后：

```bash
python tools/text_slot_check.py
python tools/text_slot_merge.py --write --allow-partial
```

槽位清单见下方（每行一个 JSON，字段说明：level=0/1/2，heavyTokens=必须命中的重口词）：
"""


def main():
    os.makedirs(OUT, exist_ok=True)
    with open(os.path.join(TEXT_DIR, "slots.jsonl"), "r", encoding="utf-8") as f:
        rows = [json.loads(l) for l in f if l.strip()]

    total = 0
    for n, (cats, focus) in BATCHES.items():
        if n == 1:
            part = [r for r in rows if r["cat"] in cats and r.get("kind") != "actr"]
        elif n == 5:
            part = [r for r in rows if r.get("kind") == "actr"]
        else:
            part = [r for r in rows if r["cat"] in cats]
        path = os.path.join(OUT, "batch%d.jsonl" % n)
        with open(path, "w", encoding="utf-8", newline="\n") as f:
            for r in part:
                f.write(json.dumps(r, ensure_ascii=False) + "\n")
        md = os.path.join(OUT, "batch%d.md" % n)
        with open(md, "w", encoding="utf-8", newline="\n") as f:
            f.write(HEADER.format(n=n, count=len(part), focus=focus))
        total += len(part)
        print("batch%d：%d 条 → %s / %s" % (n, len(part), os.path.basename(path), os.path.basename(md)))
    print("合计 %d / 槽位总数 %d" % (total, len(rows)))
    return 0


if __name__ == "__main__":
    sys.exit(main())
