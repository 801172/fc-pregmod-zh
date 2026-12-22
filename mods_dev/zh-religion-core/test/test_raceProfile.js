/* test_raceProfile.js —— 种族档案单元测试 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const dir = path.join(__dirname, "..", "plugin");
const sb = { console, V: { week: 10, arcologies: [{ FSAscension: 0, FSInfernal: 0 }] }, App: {} };
vm.createContext(sb);
vm.runInContext(fs.readFileSync(path.join(dir, "canonization.js"), "utf8"), sb);
vm.runInContext(fs.readFileSync(path.join(dir, "raceProfile.js"), "utf8"), sb);
const R = sb.RaceProfile;

function ok(label, cond, extra) {
	console.log((cond ? "✓ " : "✗ ") + label + (extra ? "  " + extra : ""));
	if (!cond) { process.exitCode = 1; }
}
const human = { ID: 1, celestialType: "human" };
const trueA = { ID: 2, celestialType: "angel", angelTruth: 1 };
const falseA = { ID: 3, celestialType: "angel", angelTruth: 2 };
const bornD = { ID: 4, celestialType: "demon", demonOrigin: "born" };
const madeD = { ID: 5, celestialType: "demon", demonOrigin: "made" };
const unknown = { ID: 6, celestialType: "angel", angelTruth: 0 };

console.log("\n=== 1 类型与档案 ===");
for (const [n, s] of [["人类", human], ["真天使", trueA], ["伪天使", falseA], ["原生恶魔", bornD], ["转化恶魔", madeD]]) {
	const g = R.get(s);
	ok(n + " 档案可读", g && g.matrix && g.body, "textKey=" + g.textKey);
}
ok("真伪未明 → angelUnknown", R.typeOf(unknown) === "angelUnknown");

console.log("\n=== 2 核心分歧：真天使排斥变态色色 / 恶魔全接 ===");
ok("真天使 普通性交 接受", R.accepts(trueA, "vanilla").ok === true, String(R.accepts(trueA, "vanilla").level));
ok("真天使 羞辱贬低 拒绝", R.accepts(trueA, "degradation").ok === false, R.accepts(trueA, "degradation").reason);
ok("真天使 见血 拒绝", R.accepts(trueA, "blood").ok === false, R.accepts(trueA, "blood").reason);
ok("真天使 拆解 拒绝", R.accepts(trueA, "gore").ok === false);
ok("伪天使 羞辱贬低 主动偏好", R.accepts(falseA, "degradation").level === 3);
ok("伪天使 普通性交 勉强", R.accepts(falseA, "vanilla").retreat === true, "level=" + R.accepts(falseA, "vanilla").level);
ok("伪天使 拆解 拒绝", R.accepts(falseA, "gore").ok === false, R.accepts(falseA, "gore").reason);
ok("原生恶魔 见血 偏好", R.accepts(bornD, "blood").level === 3);
ok("原生恶魔 拆解 偏好", R.accepts(bornD, "gore").level === 3);
ok("原生恶魔 灵魂抽取 偏好", R.accepts(bornD, "soul").level === 3);
ok("转化恶魔 羞辱 只算接受", R.accepts(madeD, "degradation").level === 2);
ok("转化恶魔 见血 只算接受", R.accepts(madeD, "blood").level === 2);
ok("人类 见血 拒绝", R.accepts(human, "blood").ok === false);
ok("真伪未明 一律拒绝", R.accepts(unknown, "vanilla").ok === false, R.accepts(unknown, "vanilla").reason);

console.log("\n=== 3 漂移乘数 ===");
const humanDev = R.applyTo(human, "vanilla", { devotion: 10, piety: 10, fear: 5 });
const demonDev = R.applyTo(bornD, "vanilla", { devotion: 10, piety: 10, fear: 5 });
ok("人类偏好项有加成（×1.3）", Math.abs(humanDev.deltas.devotion - 13) < 0.01, JSON.stringify(humanDev.deltas));
ok("恶魔敬虔被压", demonDev.deltas.piety < 4, JSON.stringify(demonDev.deltas));
const retreat = R.applyTo(falseA, "vanilla", { devotion: 10, piety: 10, fear: 5 });
ok("勉强接受 → 恐惧放大", retreat.deltas.fear > 8, JSON.stringify(retreat.deltas));
const refused = R.applyTo(trueA, "degradation", { devotion: 10 });
ok("拒绝 → 全部归零", refused.ok === false && refused.deltas.devotion === 0);

console.log("\n=== 4 身体与穿戴（立绘流水线用） ===");
console.log("  真天使 body:", JSON.stringify(R.body(trueA)));
console.log("  原生恶魔 body:", JSON.stringify(R.body(bornD)));
ok("真天使有翼无角", R.body(trueA).wings === 1 && R.body(trueA).horns === 0);
ok("原生恶魔有角有尾", R.body(bornD).horns === 1 && R.body(bornD).tail === 1);
ok("转化恶魔角是小的", R.outfit(madeD).includes("demon_horn_small"));
ok("真天使大理石装", R.outfit(trueA).includes("angel_marble"));
ok("伪天使金箔装", R.outfit(falseA).includes("angel_gold_leaf"));
ok("套装 id 全为英文", R.outfit(falseA).every(x => /^[a-z_]+$/.test(x)), R.outfit(falseA).join(","));

console.log("\n=== 5 性格偏向 ===");
ok("真天使更易 devout", R.flawBias(trueA).devout > R.flawBias(human).devout, String(R.flawBias(trueA).devout));
ok("恶魔不易 devout", R.flawBias(bornD).devout < 0.5, String(R.flawBias(bornD).devout));

console.log("\n=== 6 文本键 ===");
ok("键格式", R.textId(trueA, "degradation", 2, 3) === "act.angelTrue.degradation.L2.3", R.textId(trueA, "degradation", 2, 3));
ok("恶魔键", R.textId(bornD, "blood", 2, 1) === "act.demonBorn.blood.L2.1");
console.log("\n  摘要样例：");
for (const s of [human, trueA, falseA, bornD, madeD]) { console.log("    " + R.summary(s)); }

console.log("\n完成。");
