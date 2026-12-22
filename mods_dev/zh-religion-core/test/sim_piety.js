/* sim_piety.js —— 离线数值模拟 v2：验证基座公式的节奏、收敛与边界
 * 用法：node test/sim_piety.js
 * 不依赖游戏本体，只用 plugin/slavePiety.js + 自带 LCG（可复现）
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

let seed = 123456789;
function jsRandom(lo, hi) {
	seed = (seed * 1103515245 + 12345) & 0x7fffffff;
	return lo + Math.floor((seed / 0x7fffffff) * (hi - lo + 1));
}

const code = fs.readFileSync(path.join(__dirname, "..", "plugin", "slavePiety.js"), "utf8");
const sandbox = { jsRandom, Math, Number, console };
sandbox.globalThis = sandbox;
const ctx = vm.createContext(sandbox);
vm.runInContext(code, ctx);
const P = sandbox.SlavePiety;
if (!P) { console.error("模块未挂载"); process.exit(1); }

function median(a) {
	if (!a.length) { return null; }
	const s = a.slice().sort((x, y) => x - y);
	return s[Math.floor(s.length / 2)];
}

function mkSlave(i) {
	return { slaveName: "S" + i, devotion: 50, trust: 50, behavioralFlaw: "none" };
}

/**
 * @param {string} label
 * @param {(s:object, w:number)=>object} ctxFn
 * @param {number} weeks
 * @param {number} n
 */
function runScenario(label, ctxFn, weeks, n) {
	const pieties = [];
	const zeals = [];
	let devoutFinal = 0;
	let knownCount = 0;
	let became = 0;
	let relieved = 0;
	const to50 = [];
	const to70 = [];

	for (let i = 0; i < n; i++) {
		const s = mkSlave(i);
		P.init(s);
		let hit50 = 0;
		let hit70 = 0;
		for (let w = 1; w <= weeks; w++) {
			const beforePiety = s.piety;
			const r = P.weekly(s, ctxFn(s, w) || {});
			if (beforePiety < 50 && s.piety >= 50 && !hit50) { hit50 = w; }
			if (beforePiety < 70 && s.piety >= 70 && !hit70) { hit70 = w; }
			for (const line of r.lines) {
				if (line.indexOf("变得虔诚") >= 0) { became++; }
				if (line.indexOf("信仰动摇了") >= 0) { relieved++; }
			}
		}
		pieties.push(Math.round(s.piety));
		zeals.push(Math.round(s.zeal));
		if (s.behavioralFlaw === "devout") { devoutFinal++; }
		if (s.pietyKnown) { knownCount++; }
		if (hit50) { to50.push(hit50); }
		if (hit70) { to70.push(hit70); }
	}

	const p = pieties.slice().sort((a, b) => a - b);
	const validP = pieties.every(v => Number.isFinite(v) && v >= 0 && v <= 100);
	const validZ = zeals.every(v => Number.isFinite(v) && v >= -100 && v <= 100);
	const lines = [];
	lines.push(`\n【${label}】${weeks} 周 × ${n} 名`);
	lines.push(`  敬虔 中位 ${p[Math.floor(n * 0.5)]} / p10 ${p[Math.floor(n * 0.1)]} / p90 ${p[Math.floor(n * 0.9)]} / 最高 ${p[n - 1]}`);
	lines.push(`  狂热 平均 ${(zeals.reduce((a, b) => a + b, 0) / n).toFixed(1)} / 范围 ${Math.min.apply(null, zeals)}~${Math.max.apply(null, zeals)}`);
	lines.push(`  终局 devout ${devoutFinal}/${n}（${Math.round(devoutFinal * 100 / n)}%）/ 累计转化 ${became} / 累计动摇 ${relieved}`);
	lines.push(`  达标速度：到 50 分中位第 ${median(to50) === null ? "—" : median(to50)} 周（${to50.length}/${n} 人）；到 70 分中位第 ${median(to70) === null ? "—" : median(to70)} 周（${to70.length}/${n} 人）`);
	lines.push(`  合法性：piety ${validP ? "OK" : "越界!"} / zeal ${validZ ? "OK" : "越界!"}`);
	console.log(lines.join("\n"));
	return { validP, validZ };
}

/* A 完全不管 */
runScenario("A 无干预", () => ({}), 52, 2000);
/* B 每周诱导宗教虔诚 */
runScenario("B 每周作业", () => ({ assignment: "induce religious devotion" }), 52, 2000);
/* C 作业 + 宗教主义 80 + 教义 1（淫秽作业） */
runScenario("C 作业+FS80+教义", () => ({
	assignment: "induce religious devotion", fsScore: 80, creed: 1, lewdAssignment: true
}), 52, 2000);
/* D 全城虔诚扩散 */
runScenario("D 传教扩散", () => ({
	assignment: "induce religious devotion", fsScore: 100, creed: 1, lewdAssignment: true, adjacentDevout: true
}), 52, 2000);
/* E 压迫环境：低信任 + 低健康 + 每 4 周一次惩罚性事件 */
runScenario("E 压迫环境", (s, w) => ({ trust: -40, health: 15, zealDelta: (w % 4 === 0 ? -8 : 0) }), 52, 2000);
/* F 长期 104 周 */
runScenario("F 104 周", () => ({ assignment: "induce religious devotion", fsScore: 100 }), 104, 1000);
/* G 半年曲线（判断节奏是否过陡） */
runScenario("G 半年作业", () => ({ assignment: "induce religious devotion" }), 26, 1000);

/* —— 迁移与文本 —— */
(function testMigration() {
	const old = [{ slaveName: "old1" }, { slaveName: "old2", piety: 42, sect: "chattel" }];
	const n1 = P.migrateAll(old);
	const n2 = P.migrateAll(old);
	const ok = old.every(o => Number.isFinite(o.piety) && typeof o.sect === "string" && Number.isFinite(o.pietySeed));
	console.log(`\n【H 迁移】首次补 ${n1} 名 / 二次改动 ${n2} 名（应为 0）/ 合法性 ${ok ? "OK" : "失败"}`);
	P.set(old[0], 88, "old church", 1);
	console.log(`  已知显示：${P.describe(old[0])}`);
	console.log(`  未知显示：${P.describe(old[1])}`);
})();

(function testDescribe() {
	console.log("\n【I 文本档位】");
	for (const piety of [0, 19, 20, 39, 40, 59, 60, 79, 80, 100]) {
		const s = P.set({ slaveName: "x" }, piety, "chattel", 1);
		console.log(`   ${String(piety).padStart(3)} → ${P.describe(s)}`);
	}
})();
