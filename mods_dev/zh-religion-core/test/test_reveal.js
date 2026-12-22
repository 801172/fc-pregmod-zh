/* test_reveal.js —— 验证"信仰显露"与"未知显示"逻辑 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

let seed = 987654321;
function jsRandom(lo, hi) {
	seed = (seed * 1103515245 + 12345) & 0x7fffffff;
	return lo + Math.floor((seed / 0x7fffffff) * (hi - lo + 1));
}
const code = fs.readFileSync(path.join(__dirname, "..", "plugin", "slavePiety.js"), "utf8");
const sb = { jsRandom, Math, Number, console };
sb.globalThis = sb;
const ctx = vm.createContext(sb);
vm.runInContext(code, ctx);
const P = sb.SlavePiety;

let revealed = 0;
const N = 500;
let weeksMedian = [];
for (let i = 0; i < N; i++) {
	const s = P.set({ slaveName: "r" + i, devotion: 50, trust: 50, behavioralFlaw: "none" }, 60, "chattel", 0);
	let w = 0;
	while (!s.pietyKnown && w < 60) {
		w++;
		P.weekly(s, { assignment: "", fsScore: 0, creed: 0 });
	}
	if (s.pietyKnown) { revealed++; weeksMedian.push(w); }
}
weeksMedian.sort((a, b) => a - b);
console.log(`显露 ${revealed}/${N}（${Math.round(revealed * 100 / N)}%）；中位周数 ${weeksMedian[Math.floor(weeksMedian.length / 2)]} 周`);
console.log(`未知显示样例：${P.describe(P.set({ slaveName: "u" }, 55, "ancestral", 0))}`);
console.log(`已知显示样例：${P.describe(P.set({ slaveName: "k" }, 55, "ancestral", 1))}`);
