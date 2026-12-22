/* test_fs.js —— 地狱主义/飞升主义的公民接受度 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const dir = path.join(__dirname, "..", "plugin");

const sb = { console, V: { week: 130, arcologies: [{ FSInfernal: null, FSAscension: null }] }, App: {} };
sb.App.UI = { DOM: { appendNewElement: () => {} } };
sb.DocumentFragment = function () { this.append = () => {}; };
sb.getPronouns = () => ({ He: "她" });
vm.createContext(sb);
for (const f of ["slavePiety.js", "canonization.js", "raceProfile.js", "fsAcceptance.js"]) {
	vm.runInContext(fs.readFileSync(path.join(dir, f), "utf8"), sb, { filename: f });
}
const R = sb.App.Religion;
const arc = sb.V.arcologies[0];
function ok(label, cond, extra) {
	console.log((cond ? "✓ " : "✗ ") + label + (extra ? "  " + extra : ""));
	if (!cond) { process.exitCode = 1; }
}
const setFS = (obj) => {
	for (const k of ["FSInfernal", "FSAscension", "FSPaternalist", "FSDegradationist", "FSHedonisticDecadence",
		"FSPhysicalIdealist", "FSChattelReligionist", "FSSubjugationist", "FSChattelReligionist"]) {
		arc[k] = obj.hasOwnProperty(k) ? obj[k] : null;
	}
};
const r = R.ensureV();

console.log("\n=== 1 飞升分支由主义决定 ===");
setFS({});
ok("什么主义都没有 → 立不起来", R.ascensionBranch() === "none", R.ascensionBranchCn());
setFS({ FSPaternalist: 20 });
ok("只有家长主义、没有宗教主义 → 仍然立不起来", R.ascensionBranch() === "none", R.ascensionBranchCn());
setFS({ FSChattelReligionist: 20 });
ok("宗教主义在场但无条件主义 → 未定", R.ascensionBranch() === "undecided", R.ascensionBranchCn());
setFS({ FSChattelReligionist: 20, FSPaternalist: 20 });
ok("宗教 + 家长 → 真飞升", R.ascensionBranch() === "true", R.ascensionBranchCn());
setFS({ FSChattelReligionist: 20, FSHedonisticDecadence: 20 });
ok("宗教 + 享乐 → 堕落飞升", R.ascensionBranch() === "fallen", R.ascensionBranchCn());
setFS({ FSChattelReligionist: 20, FSPaternalist: 20, FSHedonisticDecadence: 20 });
ok("家长优先（原版这两个本来就互斥，同在场时按真算）", R.ascensionBranch() === "true", R.ascensionBranchCn());

console.log("\n=== 2 飞升主义接受度：家长主义推、退化主义压 ===");
setFS({ FSPaternalist: 20 });
let t = R.acceptanceTerms("FSAscension");
ok("没有基础宗教 → −6 那一项在", t.some(x => x.label.includes("缺基础宗教主义") && x.value === -6));
ok("没有基础宗教 → 前提不成立", R.fsPrereq("FSAscension").ok === false);
setFS({ FSChattelReligionist: 20, FSPaternalist: 20 });
t = R.acceptanceTerms("FSAscension");
ok("基础宗教在场 → +1 前提项", t.some(x => x.label.includes("前提已满足") && x.value === 1));
ok("前提成立", R.fsPrereq("FSAscension").ok === true);
console.log("  " + t.map(x => (x.value > 0 ? "+" : "") + x.value + " " + x.label).join("｜"));
ok("家长主义 +3", t.some(x => x.label.includes("家长主义") && x.value === 3));
ok("总分 > 0", R.acceptanceScore("FSAscension") > 0, String(R.acceptanceScore("FSAscension")));
setFS({ FSDegradationist: 20 });
t = R.acceptanceTerms("FSAscension");
ok("退化主义 −2", t.some(x => x.label.includes("退化主义") && x.value === -2));

console.log("\n=== 3 血腥度会压飞升 ===");
setFS({ FSPaternalist: 20 });
r.blood = 80;
t = R.acceptanceTerms("FSAscension");
ok("血腥度 80 → −2", t.some(x => x.label.includes("血腥度") && x.value === -2));
ok("总分被压到 ≤ 2", R.acceptanceScore("FSAscension") <= 2, String(R.acceptanceScore("FSAscension")));
r.blood = 10;

console.log("\n=== 4 地狱主义：退化主义推，家长主义压 ===");
setFS({ FSDegradationist: 20 });
t = R.acceptanceTerms("FSInfernal");
ok("地狱主义缺基础宗教 → 前提不成立", R.fsPrereq("FSInfernal").ok === false);
setFS({ FSChattelReligionist: 20, FSDegradationist: 20 });
t = R.acceptanceTerms("FSInfernal");
ok("地狱主义前提成立", R.fsPrereq("FSInfernal").ok === true);
console.log("  " + t.map(x => (x.value > 0 ? "+" : "") + x.value + " " + x.label).join("｜"));
ok("退化主义 +3（家长的对立面）", t.some(x => x.label.includes("退化主义") && x.value === 3));
setFS({ FSPaternalist: 20 });
t = R.acceptanceTerms("FSInfernal");
ok("家长主义 −3（地狱主义的天敌）", t.some(x => x.label.includes("家长主义") && x.value === -3));
setFS({ FSChattelReligionist: 20, FSPaternalist: 20, FSDegradationist: 20 });
ok("两者同场互相抵（只剩基础宗教那 +1）", R.acceptanceScore("FSInfernal") === 1, String(R.acceptanceScore("FSInfernal")));

console.log("\n=== 5 血腥度推地狱主义 ===");
setFS({ FSChattelReligionist: 20, FSDegradationist: 20 });
r.blood = 70;
t = R.acceptanceTerms("FSInfernal");
ok("血腥度 70 → +2", t.some(x => x.label.includes("血腥度") && x.value === 2));
ok("总分 ≥ 5", R.acceptanceScore("FSInfernal") >= 5, String(R.acceptanceScore("FSInfernal")));
r.blood = 10;

console.log("\n=== 6 每周推力：只动已采纳的，未采纳只提示 ===");
setFS({ FSChattelReligionist: 20, FSDegradationist: 20, FSInfernal: 50 });
const w1 = R.applyFSAcceptance();
console.log("  " + w1.lines.join("\n  "));
ok("地狱主义被采纳 → 强度上涨", arc.FSInfernal > 50, String(arc.FSInfernal));
ok("飞升主义没采纳 → 不替玩家决定", arc.FSAscension === null);
ok("给了提示（接受度不够就没提示）", (w1.lines.join("").includes("飞升") === (R.acceptanceScore("FSAscension") >= 4)));

console.log("\n=== 7 极端：强压会把主义打没 ===");
setFS({ FSChattelReligionist: 20, FSPaternalist: 20, FSDegradationist: 20, FSAscension: 20, FSInfernal: 1 });
r.blood = 0; r.piety = 80;
const w2 = R.applyFSAcceptance();
let w3 = { lines: [] };
if (arc.FSInfernal > 0) { w3 = R.applyFSAcceptance(); }
w2.lines = w2.lines.concat(w3.lines);
console.log("  " + w2.lines.join("\n  "));
ok("地狱主义被压到 0", arc.FSInfernal === 0, String(arc.FSInfernal));
ok("掉到 0 时提示主义消失", arc.FSInfernal === 0 && w2.lines.join("").includes("消失"));

console.log("\n=== 8 6 条推动来源齐了才算完整 ===");
setFS({ FSChattelReligionist: 20, FSPaternalist: 20, FSPhysicalIdealist: 20, FSHedonisticDecadence: 20 });
const terms = R.acceptanceTerms("FSAscension");
console.log("  飞升来源数 " + terms.length + "：" + terms.map(x => x.label).join("｜"));
ok("飞升至少 3 个来源", terms.length >= 3, String(terms.length));
setFS({ FSChattelReligionist: 20, FSDegradationist: 20, FSHedonisticDecadence: 20, FSSubjugationist: 20 });
const t2 = R.acceptanceTerms("FSInfernal");
ok("地狱至少 3 个来源", t2.length >= 3, String(t2.length));

console.log("\n完成。");
