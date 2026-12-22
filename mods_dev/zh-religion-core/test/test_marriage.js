/* test_marriage.js —— 婚礼三式 × 五种存在 单元测试 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const dir = path.join(__dirname, "..", "plugin");
const sb = { console, V: { week: 30, arcologies: [{ FSAscension: 0, FSInfernal: 0 }] }, App: {} };
sb.App.Marriage = {};
sb.App.UI = { DOM: {} };
sb.document = { createElement: (t) => ({ tagName: t, children: [], _t: "", append(x) { this._t += String(x && x._t !== undefined ? x._t : x); } }) };
sb.getPronouns = () => ({ He: "她", his: "她的", he: "她" });
sb.ReligionText = () => "（文本）";
vm.createContext(sb);
for (const f of ["canonization.js", "raceProfile.js", "marriageRites.js"]) {
	vm.runInContext(fs.readFileSync(path.join(dir, f), "utf8"), sb, { filename: f });
}
const M = sb.App.Marriage;

function ok(label, cond, extra) {
	console.log((cond ? "✓ " : "✗ ") + label + (extra ? "  " + extra : ""));
	if (!cond) { process.exitCode = 1; }
}
const human = { ID: 1, slaveName: "阿棠", celestialType: "human" };
const trueA = { ID: 2, slaveName: "白棠", celestialType: "angel", angelTruth: 1 };
const falseA = { ID: 3, slaveName: "金棠", celestialType: "angel", angelTruth: 2 };
const bornD = { ID: 4, slaveName: "炭棠", celestialType: "demon", demonOrigin: "born" };
const madeD = { ID: 5, slaveName: "旧棠", celestialType: "demon", demonOrigin: "made" };

const R = sb.Canonization.ensureV();
R.blood = 10; R.kink = 70; R.sacrificeStreak = 12;

console.log("\n=== 1 三式 × 五类的可行性 ===");
for (const [n, s] of [["人类", human], ["真天使", trueA], ["伪天使", falseA], ["原生恶魔", bornD], ["转化恶魔", madeD]]) {
	const av = M.avail(s);
	const good = av.filter(x => x.ok).map(x => x.methodCN);
	const bad = av.filter(x => !x.ok).map(x => x.methodCN + "(" + x.reason + ")");
	ok(n + " 三式可判定", av.length === 3, "可办：" + (good.join("、") || "无") + (bad.length ? " | 不可办：" + bad.join("；") : ""));
}

console.log("\n=== 2 种族门禁 ===");
R.blood = 60;
const blocked = M.avail(trueA).filter(x => !x.ok);
ok("真天使 + 血腥60 → 婚礼被拦", blocked.length >= 1, blocked.map(x => x.methodCN + "：" + x.reason).join(" / "));
R.blood = 10;
R.kink = 20;
const falseBlocked = M.avail(falseA).filter(x => !x.ok);
ok("伪天使 + 变态20 → 简约仪式被拦", falseBlocked.some(x => x.method === "simple"), falseBlocked.map(x => x.methodCN + "：" + x.reason).join(" / "));
R.kink = 70;
ok("伪天使 + 变态70 → 三式全开", M.avail(falseA).every(x => x.ok));
ok("恶魔不受影响", M.avail(bornD).every(x => x.ok));

console.log("\n=== 3 文本键 ===");
ok("简单婚礼 求婚", M.riteId(trueA, "simple", "ask", 1, 1) === "wed.simple.angelTrue.ask.L1.1", M.riteId(trueA, "simple", "ask", 1, 1));
ok("纵欲婚礼 婚夜 L2", M.riteId(bornD, "orgy", "night", 2, 2) === "wed.orgy.demonBorn.night.L2.2");
ok("受孕婚礼 誓词", M.riteId(madeD, "breed", "vow", 2, 1) === "wed.breed.demonMade.vow.L2.1");
ok("真伪未明按人类", M.riteId({ celestialType: "angel", angelTruth: 0 }, "simple", "vow", 1, 1) === "wed.simple.human.vow.L1.1");

console.log("\n=== 4 页面提示 ===");
console.log("  真天使：" + M.note(trueA));
console.log("  伪天使：" + M.note(falseA));
console.log("  转化恶魔：" + M.note(madeD));
ok("提示含种族名", M.note(trueA).includes("真天使"));
ok("提示含可行仪式", M.note(trueA).includes("简约仪式"));
ok("提示含味道描述", M.note(bornD).includes("契约") || M.note(bornD).includes("刻在皮肤上"));

console.log("\n=== 5 文本取值兜底 ===");
ok("line() 走 ReligionText", M.line(trueA, "simple", "vow", 1, 1, "兜底") === "（文本）");

console.log("\n完成。");
