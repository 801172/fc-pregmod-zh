/* test_summon.js —— 三神域召唤：门槛 / 扣费 / 产出 / 冷却 / 入队 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const dir = path.join(__dirname, "..", "plugin");

const enqueued = [];
const sb = {
	console,
	V: { week: 50, cash: 200000, market: null, arcologies: [{ FSAscension: 0, FSInfernal: 0 }] },
	App: { Markets: { Global: function (m) { this.slaveMarket = m; this.newSlaves = []; this.introType = ""; } } },
	cashX: (n) => { sb.V.cash += n; },
	cashFormat: (n) => "$" + n,
	getPronouns: () => ({ He: "她", his: "她的", he: "她" }),
	ReligionText: (id, p, fb) => "（" + id + "）",
	generateMarketSlave: () => ({ slave: { ID: 900 + enqueued.length, slaveName: "神殿来客", obedience: 40, devotion: 10, trust: 5, beauty: 60, fear: 0, dick: 0, vagina: 0 } })
};
sb.App.UI = { DOM: { makeElement: (t, c, k) => ({ tag: t, c, k }), appendNewElement: () => {}, link: (l, f) => ({ l, f }), passageLink: () => ({}) } };
sb.document = { createElement: () => ({ append() {}, style: {} }), createDocumentFragment: () => ({ append() {}, children: [] }), createTextNode: (t) => ({ t }) };
vm.createContext(sb);
for (const f of ["slavePiety.js", "canonization.js", "raceProfile.js", "celestialSource.js", "realms.js", "religionRealmPage.js"]) {
	vm.runInContext(fs.readFileSync(path.join(dir, f), "utf8"), sb, { filename: f });
}
const R = sb.App.Religion, RP = sb.RaceProfile, Can = sb.Canonization, r = Can.ensureV();

function ok(label, cond, extra) {
	console.log((cond ? "✓ " : "✗ ") + label + (extra ? "  " + extra : ""));
	if (!cond) { process.exitCode = 1; }
}

console.log("\n=== 1 地狱：门槛 ===");
r.blood = 10; r.sacrificeStreak = 0; r.kink = 0; r.path = "none"; r.realmRep = { hell: 0, heaven: 0, fallen: 0 }; r.realmCd = {};
const ready1 = R.realmReady("hell");
ok("血不够 → 门不开", ready1.ok === false, ready1.reason);
r.blood = 45; r.sacrificeStreak = 1;
ok("血 45 + 最近 1 周有献祭 → 门开", R.realmReady("hell").ok === true);
r.sacrificeStreak = 6;
ok("血够但 6 周没献祭 → 门关", R.realmReady("hell").ok === false, R.realmReady("hell").reason);
r.sacrificeStreak = 1;

console.log("\n=== 2 地狱：买一只并扣费 ===");
const cashBefore = sb.V.cash;
const res = R.summon("hell");
ok("召唤成功", res.ok === true, res.msg.slice(0, 28));
ok("扣了现金 120000", sb.V.cash === cashBefore - 120000, cashBefore + " → " + sb.V.cash);
ok("扣了血 8", r.blood === 37, String(r.blood));
ok("地狱好感降 3", R.realmRep("hell") === -3, String(R.realmRep("hell")));
ok("产出是恶魔系", res.ok && RP.typeOf(res.slave).indexOf("demon") === 0, RP.titleOf(res.slave));
ok("冷却 3 周生效", R.realmReady("hell").ok === false, R.realmReady("hell").reason);
ok("进了入队队列", sb.V.market.newSlaves.length === 1 && sb.V.market.introType === "multi", String(sb.V.market.newSlaves.length));
ok("进队的是同一只", sb.V.market.newSlaves[0] === res.slave);

console.log("\n=== 3 堕天使：变态度换 ===");
r.kink = 60; r.path = "infernal"; r.realmCd = {}; sb.V.cash = 200000;
const res2 = R.summon("fallen");
ok("堕落神域可买", res2.ok === true, res2.msg.slice(0, 24));
ok("产出是堕天使", RP.typeOf(res2.slave) === "angelFalse" && RP.titleOf(res2.slave) === "堕天使");
ok("扣了变态度 5 + 钱 90000", r.kink === 55, String(r.kink));
ok("冷却 2 周", R.realmReady("fallen").ok === false);
console.log("  提示文本：" + res2.msg);

console.log("\n=== 4 天国：不卖，只给认可 ===");
r.blood = 10; r.sacrificeStreak = 0; r.kink = 60; r.path = "infernal"; r.realmRep = { hell: 0, heaven: 80, fallen: 0 }; r.realmCd = {};
const noWitness = R.realmReady("heaven");
ok("好感够但没有封圣真天使 → 仍拒", noWitness.ok === false, noWitness.reason);
const saint = { ID: 77, celestialType: "angel", angelTruth: 1, piety: 96, devotion: 90, trust: 40, zeal: 40, sect: "old church", canonStage: 0 };
r.path = "ascension"; r.sacrificeStreak = 8; r.blood = 0; r.kink = 70; r.worship = 0;
Can.ensureSlave(saint);
const cRes = Can.canonize(saint, sb.V.week);
ok("先封一位真天使", cRes.ok === true, cRes.ok ? "已封" : cRes.reason);
const ready2 = R.realmReady("heaven");
ok("有见证人 → 门开", ready2.ok === true, ready2.reason);
const cashB2 = sb.V.cash;
const res3 = R.summon("heaven");
ok("召见成功", res3.ok === true, res3.msg.slice(0, 26));
ok("天国不收钱", sb.V.cash === cashB2, String(sb.V.cash));
ok("扣天国好感 10", R.realmRep("heaven") === 70, String(R.realmRep("heaven")));
ok("产出是真天使", RP.typeOf(res3.slave) === "angelTrue", RP.titleOf(res3.slave));
ok("冷却 1 周", R.realmReady("heaven").ok === false, R.realmReady("heaven").reason);
console.log("  提示文本：" + res3.msg);

console.log("\n=== 5 钱不够时不能强买 ===");
sb.V.cash = 1000; r.realmCd = {};
const nBefore = sb.V.market.newSlaves.length;
const res4 = R.summon("hell");
ok("钱不够 → 失败", res4.ok === false, res4.msg);
ok("失败不产奴隶", sb.V.market.newSlaves.length === nBefore, nBefore + " → " + sb.V.market.newSlaves.length);

console.log("\n完成。");
