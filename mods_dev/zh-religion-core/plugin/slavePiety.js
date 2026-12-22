/* slavePiety.js —— 奴隶宗教基座（P0 核心模块）
 *
 * 设计原则：
 *   1. 只依赖 jsRandom / 全局工具，不 import 任何东西
 *   2. 所有字段值写英文（none / chattel / old church / ancestral），显示文本由调用方给
 *   3. 幂等迁移：老存档缺字段就补默认值，不会 NaN
 *   4. 每周结算返回"报告行"，由 endWeek 拼进周报，不改既有报告结构
 *
 * 挂载：globalThis.SlavePiety
 * 字段：slave.piety(0-100) / slave.zeal(-100..100) / slave.sect / slave.pietyKnown / slave.pietySeed
 */
globalThis.SlavePiety = (function () {
	"use strict";

	const SECTS = ["none", "chattel", "old church", "ancestral"];
	const FIELDS = ["piety", "zeal", "pietySeed", "pietyKnown", "sect"];

	/* 漂移常数：改这里就能整体调节推进速度，不用碰公式结构 */
	const K = {
		/* 被动漂移改成"偶尔自发"，避免不操作也一年涨满 */
		passiveChance: 25,        // 每周 25% 概率 +1（一年约 +13）
		assignmentPietyMin: 2,
		assignmentPietyMax: 4,
		fsDivisor: 25,
		creedBonus: 1,
		creedPenalty: -1,
		missionAdjacent: 1,
		missionThreshold: 60,
		devoutFlawBonus: 1,
		trustPenalty: -2,
		healthPenalty: -1,
		softCapFactor: 0.5,
		zealFromPietyHigh: 1,
		zealFromPietyLow: -1,
		flawBecomeChance: 4,
		flawReliefChance: 8,
		flawReliefPietyCap: 15,
		flawBecomePietyMin: 70,
		revealPietyMin: 40,       // 信仰要到这个敬虔度才可能"显露"
		revealChance: 10,         // 每周 10% 显露（未知时详情页显示"？"）
		seedMin: 40,
		seedMax: 90
	};

	function clamp(v, lo, hi) {
		return v < lo ? lo : (v > hi ? hi : v);
	}

	function rndInt(lo, hi) {
		if (typeof jsRandom === "function") {
			return jsRandom(lo, hi);
		}
		return lo + Math.floor(Math.random() * (hi - lo + 1));
	}

	function seedFor() {
		return rndInt(K.seedMin, K.seedMax);
	}

	/** 幂等初始化：缺字段补默认，绝不覆盖已有值 */
	function init(slave) {
		if (!slave || typeof slave !== "object") { return slave; }
		if (typeof slave.piety !== "number" || !Number.isFinite(slave.piety)) {
			slave.piety = 0;
		}
		if (typeof slave.zeal !== "number" || !Number.isFinite(slave.zeal)) {
			slave.zeal = 0;
		}
		if (typeof slave.pietySeed !== "number" || !Number.isFinite(slave.pietySeed)) {
			slave.pietySeed = seedFor();
		}
		if (typeof slave.pietyKnown !== "number" || Number.isNaN(slave.pietyKnown)) {
			slave.pietyKnown = 0;
		}
		if (typeof slave.sect !== "string" || SECTS.indexOf(slave.sect) === -1) {
			slave.sect = "none";
		}
		return slave;
	}

	/** 批量迁移（调用点：旧档载入 / updateSlaveObject） */
	function migrateAll(slaves) {
		if (!slaves) { return 0; }
		let n = 0;
		for (const slave of slaves) {
			const before = slave.piety;
			init(slave);
			if (before !== slave.piety) { n++; }
		}
		return n;
	}

	/** 单个奴隶每周漂移。ctx 缺项按 0/false 处理 */
	function weekly(slave, ctx) {
		if (!slave) { return { lines: [] }; }
		init(slave);
		const c = ctx || {};
		const lines = [];

		let drift = (rndInt(1, 100) <= K.passiveChance) ? 1 : 0;
		if (c.assignment === "induce religious devotion") {
			drift += rndInt(K.assignmentPietyMin, K.assignmentPietyMax);
		}
		if (c.fsScore > 0) {
			drift += Math.min(Math.trunc(c.fsScore / K.fsDivisor), 4);
		}
		if (c.creed === 1) {
			drift += c.lewdAssignment ? K.creedBonus : K.creedPenalty;
		}
		if (c.adjacentDevout) {
			drift += K.missionAdjacent;
		}
		if (slave.behavioralFlaw === "devout") {
			drift += K.devoutFlawBonus;
		}
		if (typeof slave.trust === "number" && slave.trust < -20) {
			drift += K.trustPenalty;
		}
		if (typeof c.health === "number" && c.health < 20) {
			drift += K.healthPenalty;
		}
		if (slave.piety > slave.pietySeed) {
			drift *= K.softCapFactor;
			}
		const before = slave.piety;
		slave.piety = clamp(slave.piety + drift, 0, 100);
		const delta = slave.piety - before;
		if (Math.abs(delta) >= 1) {
			lines.push(`${slave.slaveName || "奴隶"} 敬虔 ${Math.round(before)}→${Math.round(slave.piety)}`);
		}

		/* 信仰显露：一开始看不见，敬虔到某个高度才可能被人察觉 */
		if (!slave.pietyKnown && slave.piety >= K.revealPietyMin && rndInt(1, 100) <= K.revealChance) {
			slave.pietyKnown = 1;
			lines.push(`${slave.slaveName || "奴隶"} 的信仰显露出来了`);
		}

		/* flaw 互转：复用既有 47 处 devout 文案，不改其语义 */
		if (slave.piety >= K.flawBecomePietyMin && slave.behavioralFlaw === "none" &&
			rndInt(1, 100) <= K.flawBecomeChance) {
			slave.behavioralFlaw = "devout";
			lines.push(`${slave.slaveName || "奴隶"} 变得虔诚`);
		}
		if (slave.piety <= K.flawReliefPietyCap && slave.behavioralFlaw === "devout" &&
			rndInt(1, 100) <= K.flawReliefChance) {
			slave.behavioralFlaw = "none";
			lines.push(`${slave.slaveName || "奴隶"} 的信仰动摇了`);
		}

		const zBefore = slave.zeal;
		if (slave.piety >= 70) { slave.zeal += K.zealFromPietyHigh; }
		if (slave.piety <= 20) { slave.zeal += K.zealFromPietyLow; }
		if (typeof c.zealDelta === "number") { slave.zeal += c.zealDelta; }
		if (c.known === true) { slave.pietyKnown = 1; }
		if (slave.zeal > 20) { slave.zeal -= 1; } else if (slave.zeal < -20) { slave.zeal += 1; }
		slave.zeal = clamp(slave.zeal, -100, 100);
		if (Math.abs(slave.zeal - zBefore) >= 3) {
			lines.push(`${slave.slaveName || "奴隶"} 狂热 ${Math.round(zBefore)}→${Math.round(slave.zeal)}`);
		}

		return { lines: lines, delta: delta };
	}

	/** 详情页文本（未知时显示"？"） */
	function describe(slave) {
		if (!slave) { return ""; }
		init(slave);
		const sectName = {
			"none": "无信仰",
			"chattel": "新信仰",
			"old church": "旧教会",
			"ancestral": "祖灵"
		}[slave.sect] || "无信仰";
		if (!slave.pietyKnown) { return `敬虔未知 · ${sectName}`; }
		/* 分档用数组查表：避免三元表达式被宏重写器误判成对象 key */
		const bands = ["无信仰之心", "淡薄", "尚可", "虔诚", "极其虔诚"];
		const bandIdx = slave.piety >= 80 ? 4 : slave.piety >= 60 ? 3 : slave.piety >= 40 ? 2 : slave.piety >= 20 ? 1 : 0;
		return `敬虔 ${Math.round(slave.piety)}/100（${bands[bandIdx]}）· ${sectName}`;
	}

	/** 调试/作弊面板用 */
	function set(slave, piety, sect, known) {
		init(slave);
		if (typeof piety === "number") { slave.piety = clamp(piety, 0, 100); }
		if (typeof sect === "string" && SECTS.indexOf(sect) !== -1) { slave.sect = sect; }
		if (typeof known === "number") { slave.pietyKnown = known ? 1 : 0; }
		return slave;
	}

	/** 邻近传教：给定全体奴隶，返回每个奴隶是否受传教影响（每周最多一次） */
	function missionMap(slaves) {
		const out = new Map();
		if (!slaves) { return out; }
		let anyDevout = false;
		for (const s of slaves) {
			if (s && typeof s.piety === "number" && s.piety >= K.missionThreshold) { anyDevout = true; break; }
		}
		for (const s of slaves) { out.set(s, anyDevout); }
		return out;
	}

	return {
		SECTS: SECTS,
		FIELDS: FIELDS,
		CONST: K,
		init: init,
		migrateAll: migrateAll,
		weekly: weekly,
		describe: describe,
		set: set,
		missionMap: missionMap,
		clamp: clamp
	};
})();

/* V.religion 的构造口：放在最早加载的文件里，所有宗教插件都能直接用 */
if (typeof App !== "undefined") {
App.Religion = App.Religion || {};
App.Religion.ensureV = function () {
	if (typeof Canonization !== "undefined" && typeof Canonization.ensureV === "function") {
		return Canonization.ensureV();
	}
	V.religion = V.religion || {};
	return V.religion;
};
}
