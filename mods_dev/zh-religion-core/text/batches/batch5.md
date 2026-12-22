# 批次 5（223 条）—— 直接贴给本地模型

重点：种族×行为矩阵（P1）：id 里就写着种族与行为类。真天使：色色可以硬、不许见血、不许羞辱；伪天使：变态色色是主场、血只点缀；原生恶魔：全接，血与超级重口写实；转化恶魔：全接但还记得自己名字；人类：会怕会羞会崩。refuse 槽写她被要求时怎么拒绝

指令：按 §1 主提示词写，只输出 JSONL。每条按自己的 level / tone / heavyTokens / lenMin / lenMax 写。
L2 必须真的写重口，L0 不许写血——降级或越级都会被 `tools/text_slot_check.py` 判不合格。
输出保存为 `batch5.jsonl` 放进 `text/inbox/`，然后：

```bash
python tools/text_slot_check.py
python tools/text_slot_merge.py --write --allow-partial
```

槽位清单见下方（每行一个 JSON，字段说明：level=0/1/2，heavyTokens=必须命中的重口词）：
