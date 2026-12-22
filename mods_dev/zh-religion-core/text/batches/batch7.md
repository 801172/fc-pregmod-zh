# 批次 7（454 条）—— 直接贴给本地模型

重点：仪式与束缚（批 7）：献祭推血腥度、调教羞辱推变态度、恶魔束缚刻契约、敬虔影响行为。这批对应游戏里已经接好的按钮（信仰标签『·轻/·重』），写完立刻可见

指令：按 §1 主提示词写，只输出 JSONL。每条按自己的 level / tone / heavyTokens / lenMin / lenMax 写。
L2 必须真的写重口，L0 不许写血——降级或越级都会被 `tools/text_slot_check.py` 判不合格。
输出保存为 `batch7.jsonl` 放进 `text/inbox/`，然后：

```bash
python tools/text_slot_check.py
python tools/text_slot_merge.py --write --allow-partial
```

槽位清单见下方（每行一个 JSON，字段说明：level=0/1/2，heavyTokens=必须命中的重口词）：
