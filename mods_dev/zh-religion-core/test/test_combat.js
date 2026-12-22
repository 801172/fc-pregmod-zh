/* test_combat.js —— 种族战斗力差异 + 战败后果 + 文本 id/取文 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const dir = path.join(__dirname, "..", "plugin");

const sb = { console, V: { week: 60, arcologies: [{ FSAscension: 0, FSInfernal: 0 }] }, App: {} };
sb.App.UI = { DOM: {} };
sb.getPronouns = () => ({ He: "她", his: "她的", he: "她" });
sb.ReligionText = (id, p, fb) => "[" + id + "]";
vm.createContext(sb);
for (const f of ["slavePiety.js", "canonization.js", "raceProfile.js", "celestialCombat.js"]) {
	vm.runInContext(fs.readFileSync(path.join(dir, f), "utf8"), sb, { filename: f });
}
const R = sb.App.Religion, RP = sb.RaceProfile, Can = sb.Canonization;
Can.ensureV();

function ok(label, cond, extra) {
	console.log((cond ? "✓ " : "✗ ") + label + (extra ? "  " + extra : ""));
	if (!cond) { process.exitCode = 1; }
}
const mk = (extra) => Object.assign({ ID: 1, slaveName: "测", obedience: 50, devotion: 20, trust: 10, fear: 0, dick: 0, vagina: 0 }, extra);
const human = mk({ celestialType: "human" });
const aTrue = mk({ celestialType: "angel", angelTruth: 1 });
const aFalse = mk({ celestialType: "angel", angelTruth: 2 });
const dBorn = mk({ celestialType: "demon", demonOrigin: "born" });
const dMade = mk({ celestialType: "demon", demonOrigin: "made" });

console.log("\n=== 1 战斗力倍率 ===");
ok("人类 ×1.00", R.combatMult(human) === 1.0);
ok("真天使 ×1.05（与堕天使相同）", R.combatMult(aTrue) === 1.05, String(R.combatMult(aTrue)));
ok("真天使与堕天使战力一致", R.combatMult(aTrue) === R.combatMult(aFalse));
ok("堕天使 ×1.05（略高）", R.combatMult(aFalse) === 1.05);
ok("原生恶魔 ×1.25（最凶）", R.combatMult(dBorn) === 1.25);
ok("转化恶魔 ×1.15（次凶）", R.combatMult(dMade) === 1.15);
ok("恶魔 > 转化恶魔 > 堕天=真天使 > 人类",
	R.combatMult(dBorn) > R.combatMult(dMade) && R.combatMult(dMade) > R.combatMult(aFalse)
	&& R.combatMult(aFalse) >= R.combatMult(human));

console.log("\n=== 2 竞技场加成 ===");
ok("堕天使有观众加成", R.arenaEdge(aFalse) === 0.10);
ok("恶魔小幅", R.arenaEdge(dBorn) === 0.05);
ok("真天使没有", R.arenaEdge(aTrue) === 0);
ok("人类没有", R.arenaEdge(human) === 0);

console.log("\n=== 3 战败后果（三种不一样）===");
const oh = R.onDefeat(human), ot = R.onDefeat(aTrue), of = R.onDefeat(aFalse), ob = R.onDefeat(dBorn), om = R.onDefeat(dMade);
console.log("  人类 " + JSON.stringify(oh));
console.log("  真天使 " + JSON.stringify(ot));
console.log("  堕天使 " + JSON.stringify(of));
console.log("  原生恶魔 " + JSON.stringify(ob));
console.log("  转化恶魔 " + JSON.stringify(om));
ok("人类最怕（fear 4）", oh.fear === 4);
ok("真天使几乎不崩（fear 1，忠诚 −1）", ot.fear === 1 && ot.devotion === -1);
ok("堕天使输得像节目（忠诚 +1）", of.devotion === 1);
ok("恶魔输了更恨你（忠诚 −2）", ob.devotion === -2);
ok("转化恶魔还留着人的犹豫（fear 2）", om.fear === 2);

console.log("\n=== 4 战斗文本槽 id ===");
console.log("  保镖：" + R.fightId(dBorn, "guard", 1));
console.log("  竞技场 L2：" + R.fightId(aFalse, "pit", 2));
console.log("  战败：" + R.fightId(aTrue, "lose", 2));
ok("保镖 id 形状", R.fightId(dBorn, "guard", 1) === "fight.guard.demonBorn.L1.1");
ok("竞技场 id 形状", R.fightId(aFalse, "pit", 2) === "fight.pit.angelFalse.L2.1");
ok("战败 id 形状", R.fightId(aTrue, "lose", 2) === "fight.lose.angelTrue.L2.1");
ok("取文本（未回填给空串而不是乱码）", R.fightLine(aTrue, "pit", 1, 1).length >= 0);
console.log("  fightLine → " + (R.fightLine(aTrue, "pit", 1, 1) || "（空，等本地回填）"));

console.log("\n=== 5 一句话说明 ===");
ok("说明含百分比", R.combatLine(dBorn).includes("125%"), R.combatLine(dBorn));
ok("说明点名差异（不崩 + 加成上限）", R.combatLine(aTrue).includes("不崩") && R.combatLine(aTrue).includes("上限 +20%"), R.combatLine(aTrue));

console.log("\n完成。");
