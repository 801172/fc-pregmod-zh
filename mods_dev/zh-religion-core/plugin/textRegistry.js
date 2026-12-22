/* textRegistry.js —— 文本槽运行时查表 + 占位符替换 + 缺文本兜底
 *
 * 用法（游戏代码里）：
 *   ReligionText("rep.piety.rise.L1.2", { name: slave.slaveName, pr: getPronouns(slave) })
 *   ReligionText("act.confess.L2.1", { name: slave.slaveName, pr: getPronouns(slave) }, "她低着头，什么也没说。")
 *
 * 文本由本地模型按 slots.jsonl 填好后，经 tools/text_slot_merge.py 生成
 * plugin/textData.js（形如 App.Religion.textData = { "id": "…" }）。
 * 没有对应文本时返回 【待补:id】（不抛错、不阻断游戏）。
 */
globalThis.ReligionText = (function () {
	function table() {
		if (typeof App !== "undefined" && App.Religion && App.Religion.textData) {
			return App.Religion.textData;
		}
		return {};
	}

	function has(id) {
		return Object.prototype.hasOwnProperty.call(table(), id);
	}

	/** 代词映射：支持 getPronouns() 的返回对象 */
	function pronounMap(pr) {
		if (!pr) { return {}; }
		return {
			"He": pr.He, "he": pr.he,
			"His": pr.His, "his": pr.his,
			"Him": pr.Him, "him": pr.him,
			"girl": pr.girl, "girlA": pr.girlA,
			"HeA": pr.HeA, "hisA": pr.hisA
		};
	}

	function interpolate(text, params) {
		const p = params || {};
		const map = pronounMap(p.pr);
		if (p.name !== undefined) { map.name = p.name; }
		if (p.slaveName !== undefined) { map.name = p.slaveName; }
		return text.replace(/{{(\w+)}}/g, function (m, key) {
			if (map[key] !== undefined) { return String(map[key]); }
			if (p[key] !== undefined) { return String(p[key]); }
			return m;
		});
	}

	/**
	 * @param {string} id 槽位 id
	 * @param {object} [params] { name, pr, ... }
	 * @param {string} [fallback] 没有文本时的兜底
	 * @returns {string}
	 */
	function T(id, params, fallback) {
		const t = table();
		if (!Object.prototype.hasOwnProperty.call(t, id)) {
			return fallback !== undefined ? interpolate(String(fallback), params) : "【待补:" + id + "】";
		}
		return interpolate(t[id], params);
	}

	/** 覆盖率自检（调试面板/构建脚本用） */
	function coverage(ids) {
		const t = table();
		let have = 0;
		const missing = [];
		for (const id of ids) {
			if (Object.prototype.hasOwnProperty.call(t, id)) { have++; } else { missing.push(id); }
		}
		return { total: ids.length, have: have, missing: missing };
	}

	/** 可直接调用：ReligionText(id, params, fallback)，同时挂着辅助方法 */
	function ReligionText(id, params, fallback) {
		return T(id, params, fallback);
	}
	ReligionText.get = T;
	ReligionText.T = T;
	ReligionText.has = has;
	ReligionText.coverage = coverage;
	ReligionText.interpolate = interpolate;

	return ReligionText;
})();
