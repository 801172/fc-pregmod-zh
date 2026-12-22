/* test_invasion.js —— 入侵事件：谁打来、守备、胜负、俘虏两种处置 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const dir = path.join(__dirname, "..", "plugin");

const sb = {
	console,
	V: { week: 200, cash: 500000, rep: 1000, slaves: [], arcologies: [{ FSInfernal: null, FSAscension: null, prosperity: 30 }] },
	App: {}
};
sb.App.UI = { DOM: { appendNewElement: () => {}, link: (l, f) => ({ l, f }) }, reload: () => {} };
sb.DocumentFragment = function () { this.append = () => {}; };
sb.document = { createElement: () => ({ append() {} }) };
sb.getPronouns = () => ({ He: "她" });
sb.ReligionText = (id) => "[" + id + "]";
let rollQ = [];
sb.random = (a, b) => { const v = rollQ.length ? rollQ.shift() : 50; return v; };
vm.createContext(sb);
for (const f of ["slavePiety.js", "canonization.js", "raceProfile.js", "fsAcceptance.js", "invasions.js"]) {
	vm.runInContext(fs.readFileSync(path.join(dir, f), "utf8"), sb, { filename: f });
}
const R = sb.App.Religion;
const arc = sb.V.arcologies[0];
function ok(label, cond, extra) {
	console.log((cond ? "✓ " : "✗ ") + label + (extra ? "  " + extra : ""));
	if (!cond) { process.exitCode = 1; }
}
const setFS = (o) => {
	for (const k of ["FSInfernal", "FSAscension", "FSPaternalist", "FSDegradationist", "FSHedonisticDecadence",
		"FSPhysicalIdealist", "FSChattelReligionist"]) {
		arc[k] = o.hasOwnProperty(k) ? o[k] : null;
	}
};
const r = R.ensureV();

console.log("\n=== 1 自己算哪边 ===");
setFS({ FSInfernal: 30 });
ok("走地狱主义 → 地狱", R.invasionOwnFaction() === "hell", R.invasionOwnFaction());
setFS({ FSChattelReligionist: 20, FSHedonisticDecadence: 20 });
ok("宗教 + 享乐 → 堕落神域", R.invasionOwnFaction() === "fallen", R.invasionOwnFaction());
setFS({ FSChattelReligionist: 20, FSPaternalist: 20 });
ok("宗教 + 家长 → 天国", R.invasionOwnFaction() === "heaven", R.invasionOwnFaction());
setFS({});
r.realmRep = { hell: 10, fallen: 10, heaven: 10 };
ok("什么主义都没有、好感都低 → 无阵营", R.invasionOwnFaction() === "none", R.invasionOwnFaction());

console.log("\n=== 2 谁会来 ===");
setFS({ FSInfernal: 30 });
ok("走地狱 → 天使来讨伐", R.invasionEnemy(50) === "angel");
setFS({ FSChattelReligionist: 20, FSHedonisticDecadence: 20 });
ok("走堕落 → 也是天使来", R.invasionEnemy(50) === "angel");
setFS({ FSPhysicalIdealist: 20 });
ok("走天国、掷高 → 堕天使来", R.invasionEnemy(80) === "fallen", R.invasionEnemy(80));
ok("走天国、掷 10 → 魅魔来", R.invasionEnemy(10) === "succubus", R.invasionEnemy(10));
ok("走天国、掷 50 → 恶魔来", R.invasionEnemy(50) === "demon", R.invasionEnemy(50));
ok("走天国、掷 90 → 堕天使来（原有）", R.invasionEnemy(90) === "fallen");

console.log("\n=== 3 每周掷骰 ===");
setFS({ FSInfernal: 30 });
r.invasion = null;
rollQ = [1, 10];
const inv = R.maybeInvade();
ok("掷到 1（≤22）→ 有入侵", inv !== null, inv ? inv.enemy : "null");
ok("地狱招来天使", inv.enemy === "angel", inv.enemy);
ok("记了周次", inv.week === 200, String(inv.week));
rollQ = [99];
r.invasion = null;
ok("掷到 99 → 这周没事", R.maybeInvade() === null);
setFS({});
ok("无阵营 → 不会有入侵", R.maybeInvade() === null);

console.log("\n=== 4 守备力量 ===");
setFS({ FSInfernal: 30 });
sb.V.slaves = [
	{ troop: "恶魔兵" }, { troop: "恶魔兵" }, { ID: 9 }
];
r.blood = 50; r.piety = 20;
const def = R.invasionDefense();
console.log("  守备 " + def + "（2 个兵 + 繁荣 30 + 血腥 50）");
ok("两个兵各 +45", def >= 60 + 90, String(def));
setFS({ FSChattelReligionist: 20, FSPaternalist: 20 });
sb.V.slaves = [];
r.piety = 60;
const defH = R.invasionDefense();
ok("天国用敬虔顶守备（60 敬虔 → +24）", defH === 60 + 18 + 24, String(defH));

console.log("\n=== 5 胜负判定 ===");
setFS({ FSInfernal: 30 });
r.blood = 90;
sb.V.slaves = [{ troop: "恶魔兵" }, { troop: "恶魔兵" }, { troop: "恶魔兵" }, { troop: "恶魔兵" }];
r.invasion = { enemy: "angel", own: "hell", power: 100, week: 200, resolved: false };
rollQ = [1];
const W = R.resolveInvasion("fight");
console.log("  掷 1，阈值 " + W.threshold + "，守备 " + W.own + " / 对方 100 → " + W.result);
ok("打赢了", W.result === "win");
ok("打赢会记 lastResult", r.invasion.lastResult === "win");

r.invasion = { enemy: "angel", own: "hell", power: 300, week: 201, resolved: false };
rollQ = [95];
const L = R.resolveInvasion("fight");
console.log("  掷 95，阈值 " + L.threshold + "，守备 " + L.own + " / 对方 300 → " + L.result);
ok("打输了", L.result === "lose");

console.log("\n=== 6 闭门避战 ===");
setFS({ FSInfernal: 30 });
const cash0 = sb.V.cash;
r.invasion = { enemy: "angel", own: "hell", power: 120, week: 202, resolved: false };
const H = R.resolveInvasion("hide");
ok("避战不流血", H.result === "hide");
ok("但钱少了 6 万", sb.V.cash === cash0 - 60000, String(cash0 - sb.V.cash));

console.log("\n=== 7 俘虏：处决 vs 抓走 ===");
r.blood = 40; r.piety = 40;
r.invasion = { enemy: "angel", own: "hell", power: 120, week: 202, resolved: true, lastResult: "win" };
const b0 = r.blood, c1 = sb.V.cash;
const ex = R.resolveCaptives("execute");
ok("地狱处决 → 血腥 +4", r.blood === b0 + 4, String(r.blood));
ok("还有卖装备的 1.5 万", sb.V.cash === c1 + 15000, String(sb.V.cash));
r.invasion.settled = null;
const c2 = sb.V.cash, rep0 = sb.V.rep;
const cap = R.resolveCaptives("capture");
ok("抓走 → 赎金 4 万", sb.V.cash === c2 + 40000, String(sb.V.cash));
ok("抓走 → 城市荣誉 +40", sb.V.rep === rep0 + 40, String(sb.V.rep));
setFS({ FSChattelReligionist: 20, FSPaternalist: 20 });
r.piety = 50; r.blood = 40;
r.invasion = { enemy: "demon", own: "heaven", power: 120, week: 203, resolved: true, lastResult: "win" };
const p0 = r.piety;
R.resolveCaptives("execute");
ok("天国处决 → 敬虔 +3（不是血腥）", r.piety === p0 + 3, "敬虔 " + r.piety + " 血 " + r.blood);

console.log("\n=== 8 文本 id：9 个组合 × 4 类全都有 ===");
const combs = [];
for (const own of ["hell", "fallen", "heaven"]) {
	for (const en of ["demon", "fallen", "angel"]) {
		for (const k of ["win", "lose", "exec", "cap"]) {
			combs.push("inv." + k + "." + own + "." + en);
		}
	}
}
ok("36 个组合文本", combs.length === 36);
const missing = combs.filter(id => R.invasionText(id.split(".")[1], id.split(".")[2], id.split(".")[3]) === "");
ok("一个都不缺", missing.length === 0, missing.slice(0, 3).join(","));
ok("开场 3 种敌人各有", ["demon", "fallen", "angel"].every(e => R.invasionText("intro", "x", e).includes("inv.intro." + e)));
ok("真天使胜利文本是独立 id", R.invasionText("win", "heaven", "demon").includes("inv.win.heaven.demon"));
ok("地狱胜利文本是另一个 id", R.invasionText("win", "hell", "demon").includes("inv.win.hell.demon"));

console.log("\n=== 9 页面能渲染 ===");
sb.V.slaves = [];
r.invasion = null;
let okPage = true;
try { R.invasionPage(); } catch (e) { okPage = false; console.log("  " + e.message); }
ok("无战事也能渲染", okPage);
r.invasion = { enemy: "angel", own: "hell", power: 120, week: 204, resolved: false };
try { R.invasionPage(); } catch (e) { okPage = false; console.log("  " + e.message); }
ok("有战事能渲染", okPage);

console.log("\n完成。");
