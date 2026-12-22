/* test_shop.js —— 神域商店：物品/科技/魔法/建筑扩展 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const dir = path.join(__dirname, "..", "plugin");

const sb = {
	console,
	V: { week: 70, cash: 1000000, arcologies: [{ FSAscension: 0, FSInfernal: 0 }] },
	App: {},
	cashX: (n) => { sb.V.cash += n; },
	cashFormat: (n) => "$" + n
};
sb.App.UI = { DOM: { appendNewElement: () => {}, link: (l, f) => ({ l, f }), makeElement: () => ({}) } };
sb.document = { createElement: () => ({ append() {} }), createDocumentFragment: () => ({ append() {}, children: [] }) };
sb.getPronouns = () => ({ He: "她" });
sb.ReligionText = (id) => "[" + id + "]";
vm.createContext(sb);
for (const f of ["slavePiety.js", "canonization.js", "raceProfile.js", "celestialSource.js", "realms.js",
	"realmShop.js", "celestialCombat.js", "demonRites.js"]) {
	vm.runInContext(fs.readFileSync(path.join(dir, f), "utf8"), sb, { filename: f });
}
const R = sb.App.Religion, RP = sb.RaceProfile, Can = sb.Canonization, r = Can.ensureV();

function ok(label, cond, extra) {
	console.log((cond ? "✓ " : "✗ ") + label + (extra ? "  " + extra : ""));
	if (!cond) { process.exitCode = 1; }
}
const mk = (extra) => Object.assign({ ID: 1, slaveName: "测", obedience: 50, devotion: 20, trust: 10, fear: 0, piety: 0, zeal: 0, dick: 0, vagina: 0 }, extra);
r.blood = 60; r.kink = 60; r.realmRep = { hell: 60, heaven: 60, fallen: 60 }; r.goods = { hell: [], fallen: [], heaven: [] };

console.log("\n=== 1 目录：三类各卖不同东西 ===");
const kinds = { hell: [], fallen: [], heaven: [] };
for (const id of Object.keys(R.GOODS)) {
	for (const g of R.GOODS[id]) { kinds[id].push(g.kind); }
}
ok("地狱五件", R.GOODS.hell.length === 5);
ok("堕落神域五件", R.GOODS.fallen.length === 5);
ok("天国四件", R.GOODS.heaven.length === 4);
ok("四类都齐（物品/科技/魔法/建筑）",
	["item", "tech", "magic", "building"].every(k => kinds.hell.includes(k) && kinds.fallen.includes(k) && kinds.heaven.includes(k)),
	kinds.hell.join(","));

console.log("\n=== 2 买地狱物品：钱 + 血 ===");
const cash0 = sb.V.cash, blood0 = r.blood;
const b1 = R.buyGood("hell", "hornGauntlet");
ok("买下角钉护手", b1.ok === true, b1.msg.slice(0, 30));
ok("扣钱 45000", sb.V.cash === cash0 - 45000, cash0 + " → " + sb.V.cash);
ok("扣血 4", r.blood === blood0 - 4, String(r.blood));
ok("只能买一次", R.buyGood("hell", "hornGauntlet").ok === false);

console.log("\n=== 3 效果真的生效 ===");
const dBorn = mk({ celestialType: "demon", demonOrigin: "born" });
const before = R.combatMult(dBorn);
ok("护手让恶魔战斗力上浮（1.25 → 1.35，未超 20% 上限）", Math.abs(before - 1.35) < 1e-9, String(before));
const aFalse = mk({ celestialType: "angel", angelTruth: 2 });
R.buyGood("fallen", "showChoreo");
ok("编排让竞技场加成涨到封顶 20%（原 10%+15%，被 20% 上限截住）", Math.abs(R.arenaEdge(aFalse) - 0.20) < 1e-9, String(R.arenaEdge(aFalse)));
R.buyGood("hell", "contractKnife");
const bonuses = R.goodBonuses();
ok("刻刀让封印衰减 −1", bonuses.sealDecayCut === 1);

console.log("\n=== 4 天国：只收好感，不收钱 ===");
const cash1 = sb.V.cash, rep0 = R.realmRep("heaven");
const b2 = R.buyGood("heaven", "holyFeather");
ok("买下圣羽", b2.ok === true, b2.msg.slice(0, 24));
ok("钱完全没动", sb.V.cash === cash1, String(sb.V.cash));
ok("好感 −12", R.realmRep("heaven") === rep0 - 12, String(R.realmRep("heaven")));
ok("好感不足则买不了", (() => { R.addRealmRep("heaven", -40); return R.buyGood("heaven", "silentPrayer").ok === false; })(), R.buyGood("heaven", "silentPrayer").msg);

console.log("\n=== 5 每周被动（tick 里跑一次）===");
R.buyGood("fallen", "goldMask");
const kink0 = r.kink;
const wk = R.applyGoodWeekly([dBorn, aFalse, mk({ celestialType: "angel", angelTruth: 1 }), mk({ celestialType: "human" }), mk({ celestialType: "human" })]);
ok("金箔面具推变态度 +2", r.kink === kink0 + 2, kink0 + " → " + r.kink);
console.log("  每周结果：" + JSON.stringify(wk));
R.buyGood("hell", "hellfire");
const ob0 = dBorn.obedience;
const humans = [mk({ celestialType: "human" }), mk({ celestialType: "human" })];
humans[0].fear = 10;
const wk2 = R.applyGoodWeekly([dBorn, ...humans]);
ok("硫火让恶魔服从 +1", dBorn.obedience === ob0 + 1, ob0 + " → " + dBorn.obedience);
ok("硫火让人类恐惧 +2", humans[0].fear === 12, String(humans[0].fear));

console.log("\n=== 6 建筑扩展的方向 ===");
r.realmRep.heaven = 80;
ok("钟塔买下", R.buyGood("heaven", "bellTower").ok === true);
R.buyGood("heaven", "silverCraft");
const b3 = R.goodBonuses();
ok("钟塔允许教堂到 Ⅳ", b3.chapelMaxBonus === 1);
ok("银器让教堂便宜 20%", b3.chapelCostFactor === 0.8);
R.buyGood("fallen", "fallenAltar");
ok("堕落祭坛解锁堕落神域前哨站", R.goodBonuses().outpostUnlocked.fallen === true);

console.log("\n=== 7 钱不够 ===");
sb.V.cash = 100;
ok("钱不够 → 拒绝", R.buyGood("hell", "gateForge").ok === false, R.buyGood("hell", "gateForge").msg);
ok("拒绝不入清单", R.hasGood("gateForge") === false);

console.log("\n=== 8 每件都有说明文案槽 ===");
let missing = 0;
for (const realm of Object.keys(R.GOODS)) {
	for (const g of R.GOODS[realm]) { if (!g.desc || g.desc.length < 6) { missing++; } }
}
ok("14 件都有短说明", missing === 0, "缺 " + missing);

console.log("\n完成。");
