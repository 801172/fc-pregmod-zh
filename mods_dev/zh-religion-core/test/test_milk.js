/* test_milk.js —— 三族的奶：产量 / 单价 / 名字 / 文本入口 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const dir = path.join(__dirname, "..", "plugin");

const sb = { console, V: { week: 110, arcologies: [{ FSAscension: 0, FSInfernal: 0 }] }, App: {} };
sb.App.UI = { DOM: { appendNewElement: () => {} } };
sb.getPronouns = () => ({ He: "她" });
sb.ReligionText = (id) => "[" + id + "]";
vm.createContext(sb);
for (const f of ["slavePiety.js", "canonization.js", "raceProfile.js", "dairyRaces.js"]) {
	vm.runInContext(fs.readFileSync(path.join(dir, f), "utf8"), sb, { filename: f });
}
const R = sb.App.Religion;
function ok(label, cond, extra) {
	console.log((cond ? "✓ " : "✗ ") + label + (extra ? "  " + extra : ""));
	if (!cond) { process.exitCode = 1; }
}
const mk = (extra) => Object.assign({ ID: 1, slaveName: "奶", dick: 0, vagina: 0 }, extra);
const human = mk({ celestialType: "human" });
const aTrue = mk({ celestialType: "angel", angelTruth: 1 });
const aFalse = mk({ celestialType: "angel", angelTruth: 2 });
const dBorn = mk({ celestialType: "demon", demonOrigin: "born" });
const dMade = mk({ celestialType: "demon", demonOrigin: "made" });

console.log("\n=== 1 产量（milkMult）===");
console.log("  人类 " + R.milkMult(human) + "｜真天使 " + R.milkMult(aTrue) + "｜堕天使 " + R.milkMult(aFalse)
	+ "｜恶魔 " + R.milkMult(dBorn) + "｜转化 " + R.milkMult(dMade));
ok("人类是基线 1.0", R.milkMult(human) === 1.0);
ok("真天使产得最少 0.5", R.milkMult(aTrue) === 0.5);
ok("恶魔产得最多 1.6", R.milkMult(dBorn) === 1.6);
ok("恶魔 > 转化 > 人类 > 堕天 > 真天使",
	R.milkMult(dBorn) > R.milkMult(dMade) && R.milkMult(dMade) > R.milkMult(human)
	&& R.milkMult(human) > R.milkMult(aFalse) && R.milkMult(aFalse) > R.milkMult(aTrue));

console.log("\n=== 2 单价（milkPriceMult）===");
console.log("  人类 " + R.milkPriceMult(human) + "｜真天使 " + R.milkPriceMult(aTrue) + "｜堕天使 " + R.milkPriceMult(aFalse)
	+ "｜恶魔 " + R.milkPriceMult(dBorn) + "｜转化 " + R.milkPriceMult(dMade));
ok("真天使最贵 2.6 倍", R.milkPriceMult(aTrue) === 2.6);
ok("堕天使 1.7 倍", R.milkPriceMult(aFalse) === 1.7);
ok("恶魔最便宜 0.8 倍", R.milkPriceMult(dBorn) === 0.8);
ok("贵贱顺序：真天使 > 堕天使 > 人类 > 转化 > 恶魔",
	R.milkPriceMult(aTrue) > R.milkPriceMult(aFalse) && R.milkPriceMult(aFalse) > R.milkPriceMult(human)
	&& R.milkPriceMult(human) > R.milkPriceMult(dMade) && R.milkPriceMult(dMade) > R.milkPriceMult(dBorn));

console.log("\n=== 3 总收益：产量 × 单价（同一头牛一周的对比）===");
const base = 100;   /* 假设基础 100 升 × 每升 6 元 = 600 */
for (const [n, s] of [["人类", human], ["真天使", aTrue], ["堕天使", aFalse], ["恶魔", dBorn], ["转化", dMade]]) {
	const vol = Math.trunc(base * R.milkMult(s));
	const sale = R.milkPriceAdjust(s, vol * 6);
	console.log("  " + n + "：" + vol + " 升 → " + sale + " 元");
}
const humanSale = R.milkPriceAdjust(human, Math.trunc(base * R.milkMult(human)) * 6);
const angelSale = R.milkPriceAdjust(aTrue, Math.trunc(base * R.milkMult(aTrue)) * 6);
const demonSale = R.milkPriceAdjust(dBorn, Math.trunc(base * R.milkMult(dBorn)) * 6);
ok("单周总收益：恶魔 > 人类（靠量）", demonSale > humanSale, demonSale + " vs " + humanSale);
	const fallenSale = R.milkPriceAdjust(aFalse, Math.trunc(base * R.milkMult(aFalse)) * 6);
	ok("单周总收益：堕天使最高（量价兼备）", fallenSale > angelSale && fallenSale > demonSale, fallenSale + " 最高");
ok("真天使单周高于人类（单价顶得住），且高于恶魔（量少但贵）", angelSale > humanSale && angelSale > demonSale, angelSale + " vs 恶魔 " + demonSale);
console.log("  → 这就是差别：恶魔靠量赚钱，真天使靠单价，但一周下来真天使不如恶魔");

console.log("\n=== 4 名字与说明 ===");
ok("真天使叫圣乳", R.milkName(aTrue) === "圣乳", R.milkName(aTrue));
ok("堕天使叫金箔乳", R.milkName(aFalse) === "金箔乳");
ok("恶魔叫硫乳", R.milkName(dBorn) === "硫乳");
ok("人类叫人乳", R.milkName(human) === "人乳");
ok("说明含产量与单价百分比", R.milkLine(aTrue).includes("50%") && R.milkLine(aTrue).includes("260%"), R.milkLine(aTrue));
console.log("  " + R.milkLine(dBorn));

console.log("\n=== 5 文本槽入口 ===");
ok("挤奶文本 id 形状", R.milkAssignLine(aTrue).includes("milk.assign.angelTrue"), R.milkAssignLine(aTrue));
ok("品尝文本 id 形状", R.milkTasteLine(dBorn).includes("milk.taste.demonBorn"), R.milkTasteLine(dBorn));

console.log("\n=== 6 边界 ===");
ok("空对象按人类算", R.milkMult({}) === 1.0);
ok("null 不炸", R.milkMult(null) === 1.0);
ok("非法基数原样返回", R.milkPriceAdjust(human, undefined) === undefined);


console.log("\n=== 9 甜度与感官刺激 ===");
const R2 = sb.App.Religion;
const aF = { celestialType: "angel", angelTruth: 2, devotion: 40, slaveName: "金" };
const aT = { celestialType: "angel", angelTruth: 1, devotion: 40, slaveName: "白" };
const dB = { celestialType: "demon", demonOrigin: "born", devotion: 40, slaveName: "角" };
const hu = { celestialType: "human", devotion: 40, slaveName: "人" };
console.log("  甜度：真天使 " + R2.milkSweet(aT) + "｜堕天使 " + R2.milkSweet(aF) + "｜恶魔 " + R2.milkSweet(dB) + "｜人类 " + R2.milkSweet(hu));
ok("堕天使最甜（甜到发腻）", R2.milkSweet(aF) > R2.milkSweet(aT) && R2.milkSweet(aF) > R2.milkSweet(hu), String(R2.milkSweet(aF)));
ok("真天使只是清甜", R2.milkSweet(aT) === 1.2, String(R2.milkSweet(aT)));
ok("恶魔最不甜（腥）", R2.milkSweet(dB) < 1, String(R2.milkSweet(dB)));
ok("人类是 1.0 基准", R2.milkSweet(hu) === 1.0);
console.log("  刺激：真天使 " + R2.milkStim(aT) + "｜堕天使 " + R2.milkStim(aF) + "｜恶魔 " + R2.milkStim(dB) + "｜人类 " + R2.milkStim(hu));
ok("堕天刺激最强", R2.milkStim(aF) === 3, String(R2.milkStim(aF)));
ok("人类没有刺激", R2.milkStim(hu) === 0);
ok("真天使只有轻微", R2.milkStim(aT) === 1);
R2.ensureV().kink = 0; R2.ensureV().fear = 0;
const tickA = R2.milkStimTick(aF);
ok("堕天使挤一次 → 变态度 +5", R2.ensureV().kink === 5, String(R2.ensureV().kink));
ok("还有恐惧 +2", R2.ensureV().fear === 2, String(R2.ensureV().fear));
ok("她自己也涨忠诚", aF.devotion === 42, String(aF.devotion));
ok("未过载时产量不打折", R2.milkMult(aF) === 0.9, String(R2.milkMult(aF)));
ok("未过载时单价不加成", R2.milkPriceAdjust(aF, 100) === 170, String(R2.milkPriceAdjust(aF, 100)));
aF.devotion = 80; R2.ensureV().kink = 60;
const tickB = R2.milkStimTick(aF);
ok("数值压满 → 过载", tickB.over === true, JSON.stringify(tickB));
ok("过载后产量掉到 88%", Math.abs(R2.milkMult(aF) - 0.9 * 0.88) < 1e-9, String(R2.milkMult(aF)));
ok("过载后单价反而 +15%", R2.milkPriceAdjust(aF, 100) === Math.trunc(100 * 1.7 * 1.15), String(R2.milkPriceAdjust(aF, 100)));
const huTick = R2.milkStimTick(hu);
ok("人类挤奶没有刺激结算", huTick.level === 0);
ok("甜味句按族给文本", R2.milkSweetLine(aF).includes("milk.sweet.angelFalse"), R2.milkSweetLine(aF));

console.log("\n完成。");
