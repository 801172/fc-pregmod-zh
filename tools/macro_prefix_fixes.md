# 开头宏前置还原

- 处理条数：**4**；文件：**2**
- 判据：字面量总数与上游相等 → 顺序对齐；上游以宏开头、我们无宏且不以性别字开头。

| 文件 | 补的宏 | 我们的文本 | 上游文本 |
|---|---|---|---|
| `slavesDatabase_XX.js` | `$He` | 你获得他时，他刚从奴隶市场出来 $him. | $He was fresh from the slave marke |
| `slavesDatabase_XX.js` | `$He` | 在……的背面有一道伤疤 $his head, concealed b | $He has a scar on the back of $his |
| `slavesDatabase_XX.js` | `$He` | 你见到他时，他看起来相当平庸、虚弱且不修边幅 $him. | $He looked rather homely, frail, a |
| `startingGirls.js` | `$He` | 当你决定摆弄 IFV 工具时，他在你的子宫里扎根了。 | $He took root in your womb when yo |
