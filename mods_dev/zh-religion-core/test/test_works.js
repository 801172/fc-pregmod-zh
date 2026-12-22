/* test_works.js —— 圣所工程：设施升级 / 繁荣 / 武器 / 兵营 / 克制三角 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const dir = path.join(__dirname, "..", "plugin");

const sb = {
	console,
	V: { week: 100, cash: 2000000, rep: 1000, arcologies: [{ FSAscension: 0, FSInfernal: 0, prosperity: 20 }], mods: { food: { enabled: true, lastWeek: 0, market: 0, deficit: 0, overstocked: 0 } } },
	App: {},
	cashX: (n) => { sb.V.cash += n; },
	cashFormat: (n) => "$" + n
};
sb.repX = (n) => { sb.V.rep = (sb.V.rep || 0) + n; };
sb.App.UI = { DOM: { appendNewElement: () => {}, link: (l, f) => ({ l, f }) } };
sb.document = { createElement: () => ({ append() {} }) };
sb.DocumentFragment = function () { this.append = () => {}; };
sb.getPronouns = () => ({ He: "她" });
sb.ReligionText = (id) => "[" + id + "]";
vm.createContext(sb);
for (const f of ["slavePiety.js", "canonization.js", "raceProfile.js", "celestialSource.js", "realms.js",
	"realmShop.js", "celestialCombat.js", "celestialDefile.js", "hellBindings.js", "realmWorks.js", "demonRites.js"]) {
	vm.runInContext(fs.readFileSync(path.join(dir, f), "utf8"), sb, { filename: f });
}
const R = sb.App.Religion, Can = sb.Canonization, r = Can.ensureV();
r.blood = 80; r.kink = 80; r.realmRep = { hell: 90, heaven: 90, fallen: 90 }; r.works = {};

function ok(label, cond, extra) {
	console.log((cond ? "✓ " : "✗ ") + label + (extra ? "  " + extra : ""));
	if (!cond) { process.exitCode = 1; }
}
const mk = (extra) => Object.assign({ ID: 1, slaveName: "测", obedience: 50, devotion: 40, trust: 40, fear: 0, piety: 30, zeal: 0, dick: 0, vagina: 0 }, extra);

console.log("\n=== 1 工程表：每个要求的设施都有 ===");
const byFac = {};
for (const w of R.WORKS) { (byFac[w.facilityCn] = byFac[w.facilityCn] || []).push(w.name); }
console.log("  " + JSON.stringify(byFac, null, 0).slice(0, 260));
ok("决斗坑有地狱工程", byFac["决斗坑"] && byFac["决斗坑"].includes("地狱决斗坑"));
ok("光荣洞有", byFac["光荣洞"] && byFac["光荣洞"].includes("血洞"));
ok("农厂有", byFac["农厂"] && byFac["农厂"].includes("硫磺农厂"));
ok("器官农场有", byFac["器官农场"] && byFac["器官农场"].includes("地狱器官农场"));
ok("教堂三路线各一座", (byFac["教堂"] || []).length === 3, String((byFac["教堂"] || []).length));
ok("妓院有堕天使与天使两座", (byFac["妓院"] || []).length === 2);
ok("俱乐部有堕落与天国两座", (byFac["俱乐部"] || []).length === 2, String((byFac["俱乐部"] || []).length));
ok("堕落俱乐部已改名谢幕剧场", (byFac["俱乐部"] || []).includes("谢幕剧场"), JSON.stringify(byFac["俱乐部"]));
ok("天国俱乐部是忏悔室", byFac["俱乐部"].includes("忏悔室"));
ok("旧名字「演出俱乐部」已消失", !JSON.stringify(byFac).includes("演出俱乐部"));
ok("工坊三路线", (byFac["工坊"] || []).length === 3);
ok("兵营三路线", (byFac["兵营"] || []).length === 3);
ok("每项都是 main（城市升级）", R.WORKS.every(w => w.main === true));
ok("每项都有繁荣数值", R.WORKS.every(w => typeof w.prosperity === "number" && w.prosperity > 0));

console.log("\n=== 2 建一座：扣钱 + 加繁荣 ===");
const p0 = sb.V.arcologies[0].prosperity, c0 = sb.V.cash;
const res = R.buyWork("hellPit");
ok("地狱决斗坑开工", res.ok === true, res.msg.slice(0, 40));
ok("繁荣 20 → 22", sb.V.arcologies[0].prosperity === p0 + 2, String(sb.V.arcologies[0].prosperity));
ok("钱扣 20 万", sb.V.cash === c0 - 200000, String(sb.V.cash));
ok("血腥度扣 8", r.blood === 72, String(r.blood));
ok("不能重复建", R.buyWork("hellPit").ok === false);

console.log("\n=== 3 每周结算：收入/食物/敬虔/血/变态度 ===");
R.buyWork("hellFarmyard");
R.buyWork("hellOrganFarm");
R.buyWork("hellChurch");
const before = sb.V.cash;
const w1 = R.applyWorksWeekly([mk({ celestialType: "human" })]);
console.log("  " + JSON.stringify(w1));
ok("周收入为正（决斗坑 4 万 + 器官 5.5 万）", w1.cash === 95000, String(w1.cash));
ok("钱真的进账", sb.V.cash === before + 95000);
ok("食物 +40 进饥饿系统", sb.V.mods.food.lastWeek === 40, String(sb.V.mods.food.lastWeek));
ok("敬虔 +2", w1.piety === 2);
ok("血腥度 +3（农厂 1 + 器官 2）", w1.blood === 3, String(w1.blood));
ok("建满 3 座后繁荣每周 +1", w1.prosperity === 1, String(w1.prosperity));

console.log("\n=== 4 天国工程只收好感 ===");
console.log("\n=== 4b 忏悔室：每周还涨天国好感 ===");
const repB = R.realmRep("heaven");
const prosB = sb.V.arcologies[0].prosperity;
const clubH_IS_PER = () => R.WORKS.find(w => w.id === "heavenClub").perSlave === true;
ok("忏悔室建成", R.buyWork("heavenClub").ok === true);
ok("忏悔室加繁荣 +2", sb.V.arcologies[0].prosperity === prosB + 2, prosB + " → " + sb.V.arcologies[0].prosperity);
R.applyWorksWeekly([]);
ok("忏悔室没有固定好感，改成按上台的人算（买时 −20）", R.realmRep("heaven") === repB - 20 && clubH_IS_PER(), repB + " → " + R.realmRep("heaven"));
const rep0 = R.realmRep("heaven"), cash1 = sb.V.cash;
const h = R.buyWork("heavenChurch");
ok("白石教堂建成", h.ok === true, h.msg.slice(0, 30));
ok("钱没动", sb.V.cash === cash1);
ok("好感 −22", R.realmRep("heaven") === rep0 - 22);
/* 每座工程各自的繁荣累加 + 周漂移，不写死数字，看它确实涨了 */
ok("繁荣随工程累加（≥ 27）", sb.V.arcologies[0].prosperity >= 27, String(sb.V.arcologies[0].prosperity));

console.log("\n=== 5 武器制造：特殊武器周收益 + 敬虔 ===");
R.buyWork("forgeHeaven");
const w2 = R.applyWorksWeekly([]);
ok("白银工坊周收入 5.8 万计入总额", w2.cash > 95000, String(w2.cash));
const expectedPiety = R.WORKS.filter(w => R.hasWork(w.id) && w.weeklyPiety).reduce((a, w) => a + w.weeklyPiety, 0);
	ok("敬虔合计等于所有已建工程的每周敬虔之和", w2.piety === expectedPiety, w2.piety + " / 期望 " + expectedPiety);
ok("可造武器标记", R.WORKS.some(w => w.weapon && R.hasWork(w.id)) === true);

console.log("\n=== 6 兵营：三族特殊奴隶兵 ===");
R.buyWork("barracksHell");
ok("恶魔兵营建成", R.barracksKind() === "demon", String(R.barracksKind()));
const demon = mk({ celestialType: "demon", demonOrigin: "born" });
const t1 = R.trainSoldier(demon);
ok("恶魔入编", t1.ok === true, t1.msg.slice(0, 22));
ok("标记为恶魔兵", demon.troop === "恶魔兵");
ok("兵种加成 +15%", Math.abs(R.troopBonus(demon) - 0.15) < 1e-9, String(R.troopBonus(demon)));
const human = mk({ celestialType: "human" });
ok("人类不能进恶魔兵营", R.trainSoldier(human).ok === false, R.trainSoldier(human).msg);
const angel = mk({ celestialType: "angel", angelTruth: 1 });
ok("真天使也不能进恶魔兵营", R.trainSoldier(angel).ok === false);

console.log("\n=== 7 克制三角 ===");
const dBorn = mk({ celestialType: "demon", demonOrigin: "born" });
const aTrue = mk({ celestialType: "angel", angelTruth: 1 });
const aFalse = mk({ celestialType: "angel", angelTruth: 2 });
ok("天使克恶魔", R.counterBonus(aTrue, dBorn) === 0.15);
ok("恶魔克堕天使", R.counterBonus(dBorn, aFalse) === 0.15);
ok("堕天使克天使", R.counterBonus(aFalse, aTrue) === 0.15);
ok("反向不加成（恶魔打天使）", R.counterBonus(dBorn, aTrue) === 0);
ok("人类之间没有克制", R.counterBonus(human, human) === 0);
const base = R.combatMult(aFalse);
const withCounter = R.combatVs(aFalse, aTrue);
ok("克制后战斗力真的更高", withCounter > base, base.toFixed(3) + " → " + withCounter.toFixed(3));
ok("总加成仍受 20% 上限", withCounter <= base * 1.2000001, String(withCounter));

console.log("\n=== 8 兵种加成也计入 combatVs ===");
const d2 = mk({ celestialType: "demon", demonOrigin: "born" });
R.trainSoldier(d2);
const vs = R.combatVs(d2, aFalse);
ok("恶魔兵打堕天使 = 克制 15%（兵种 15% 被同一 20% 上限截住）", vs <= R.combatMult(d2) * 1.2000001, String(vs));

console.log("\n=== 8b 俱乐部：按上台的奴隶逐人算，不是建筑固定值 ===");
const aTrueS = { celestialType: "angel", angelTruth: 1 };
const aFalseS = { celestialType: "angel", angelTruth: 2 };
const dBornS = { celestialType: "demon", demonOrigin: "born" };
const humanS = { celestialType: "human" };
const clubF = R.WORKS.find(w => w.id === "fallenClub");
const clubH = R.WORKS.find(w => w.id === "heavenClub");
ok("谢幕剧场不再是固定周收入", !clubF.weeklyCash && !clubF.weeklyCityRep, "cash=" + clubF.weeklyCash + " rep=" + clubF.weeklyCityRep);
ok("忏悔室也不再是固定周收入", !clubH.weeklyCash && !clubH.weeklyCityRep, "cash=" + clubH.weeklyCash + " rep=" + clubH.weeklyCityRep);
ok("两座都标记了 perSlave", clubF.perSlave === true && clubH.perSlave === true);
ok("谢幕剧场：真天使上台权重最高（150）", R.clubSlaveWeight("fallenClub", aTrueS) && R.clubSlaveWeight("fallenClub", aTrueS).rep === 150);
ok("谢幕剧场：人类最低（40）", R.clubSlaveWeight("fallenClub", humanS).rep === 40);
ok("忏悔室：真天使权重最高（120）", R.clubSlaveWeight("heavenClub", aTrueS).rep === 120);
ok("真天使上谢幕剧场会掉天国好感", R.clubSlaveWeight("fallenClub", aTrueS).heaven === -0.5);
ok("恶魔上忏悔室也掉天国好感", R.clubSlaveWeight("heavenClub", dBornS).heaven === -0.3);
sb.Job = { CLUB: "club", DJ: "DJ" };
sb.V.slaves = [
	Object.assign({ assignment: "club", slaveName: "甲" }, aTrueS),
	Object.assign({ assignment: "club", slaveName: "乙" }, aFalseS),
	Object.assign({ assignment: "DJ", slaveName: "丙" }, humanS)
];
const cF = R.clubContribution("fallenClub");
console.log("  " + JSON.stringify(cF.list) + " => rep " + cF.rep + " kink " + cF.kink + " fallen " + cF.fallen + " heaven " + cF.heaven);
ok("三人上台都算进去", cF.count === 3);
ok("荣誉 = 150 + 110 + 40×0.5 = 280", cF.rep === 280, String(cF.rep));
ok("有真天使在 → 天国好感是负的", cF.heaven < 0, String(cF.heaven));
sb.V.slaves = [Object.assign({ assignment: "club", slaveName: "丁" }, humanS)];
const cH = R.clubContribution("heavenClub");
ok("忏悔室换成人类上台 = 60", cH.rep === 60, String(cH.rep));
sb.V.slaves = [];
ok("空场时什么也没有", R.clubContribution("heavenClub").count === 0);

console.log("\n=== 9 工程页渲染不报错 ===");
let pageOk = true;
try { R.worksPage(() => {}); } catch (e) { pageOk = false; console.log("  错误：" + e.message + "\n" + (e.stack || "").split("\n").slice(0,3).join("\n")); }
ok("worksPage 可渲染", pageOk);

console.log("\n完成。");
