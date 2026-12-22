/* index.js —— 玩家 mod 包入口（zh-inspection）
 *
 * 只做四件事：填元数据 → 声明要加载的子脚本 → scriptDone。
 * 子脚本路径相对本包目录；每个子脚本结尾都必须 App.Modding.scriptDone()。
 */
(function () {
	"use strict";

	const mod = App.Modding.currentMod;
	if (!mod) { return; }

	mod.name = "例行检视";
	mod.version = "1.0.0";
	mod.description = "为符合条件的奴隶每周增加两个可抽取的随机事件：办公室例行检视、晨间报数。";

	/* 顺序加载：所有对外暴露的文本都写中文，代词按 getPronouns 判定性别，不写死「他」 */
	mod.addSubscript("events/inspection.js");
	mod.addSubscript("events/morningRoll.js");

	App.Modding.scriptDone();
})();
