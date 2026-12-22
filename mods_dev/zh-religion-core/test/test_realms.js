/* test_realms.js —— 三神域地图归属 / 男女称谓 / 门槛 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const dir = path.join(__dirname, "..", "plugin");

const sb = { console, V: { week: 40, arcologies: [{ FSAscension: 0, FSInfernal: 0 }] }, App: {} };
sb.App.UI = { DOM: {} };
sb.ReligionText = () => "文本";
sb.getPronouns = () => ({ He: "她", his: "她的", he: "她" });
vm.createContext(sb);
for (const f of ["slavePiety.js", "canonization.js", "raceProfile.js", "celestialSource.js", "realms.js"]) {
	vm.runInContext(fs.readFileSync(path.join(dir, f), "utf8"), sb, { filename: f });
}
const R = sb.App.Religion, RP = sb.RaceProfile, Can = sb.Canonization;

function ok(label, cond, extra) {
	console.log((cond ? "✓ " : "✗ ") + label + (extra ? "  " + extra : ""));
	if (!cond) { process.exitCode = 1; }
}
const mk = (extra) => Object.assign({ ID: 1, slaveName: "测", obedience: 50, devotion: 20, trust: 10, beauty: 50, fear: 0, piety: 0, zeal: 0 }, extra);

console.log("\n=== 1 谁住哪个神域 ===");
const demonF = mk({ celestialType: "demon", demonOrigin: "born", dick: 0, vagina: 0 });
const demonM = mk({ celestialType: "demon", demonOrigin: "born", dick: 12, vagina: -1 });
const aTrue = mk({ celestialType: "angel", angelTruth: 1 });
const aFalse = mk({ celestialType: "angel", angelTruth: 2 });
ok("原生恶魔 → 地狱", R.realmOf(demonF).id === "hell");
ok("真天使 → 天国", R.realmOf(aTrue).id === "heaven");
ok("堕天使 → 堕落神域", R.realmOf(aFalse).id === "fallen");
ok("人类不属于任何神域", R.realmOf(mk({ celestialType: "human" })) === null);
ok("堕落神域只收堕天使", R.REALMS.fallen.types.length === 1 && R.REALMS.fallen.types[0] === "angelFalse");

console.log("\n=== 2 男女称谓：恶魔 / 魅魔 ===");
console.log("  女原生恶魔 → " + RP.titleOf(demonF));
console.log("  男原生恶魔 → " + RP.titleOf(demonM));
ok("女叫魅魔", RP.titleOf(demonF) === "魅魔");
ok("男叫恶魔", RP.titleOf(demonM) === "恶魔");
const madeF = mk({ celestialType: "demon", demonOrigin: "made", dick: 0 });
const madeM = mk({ celestialType: "demon", demonOrigin: "made", dick: 12 });
ok("女转化 → 转化魅魔", RP.titleOf(madeF) === "转化魅魔", RP.titleOf(madeF));
ok("男转化 → 转化恶魔", RP.titleOf(madeM) === "转化恶魔", RP.titleOf(madeM));
ok("堕天使不分性别", RP.titleOf(aFalse) === "堕天使" && RP.titleOf(mk({ celestialType: "angel", angelTruth: 2, dick: 12 })) === "堕天使");
ok("真天使称谓", RP.titleOf(aTrue) === "真天使");
ok("圣典对照表同步", Can.TYPE_CN.angelFalse === "堕天使", Can.TYPE_CN.angelFalse);

console.log("\n=== 3 天国不卖、只给认可 ===");
ok("天国不可买", R.canBuy("heaven", aTrue) === false);
ok("地狱可买恶魔", R.canBuy("hell", demonF) === true);
ok("堕落神域可买堕天使", R.canBuy("fallen", aFalse) === true);
ok("地狱不卖天使", R.canBuy("hell", aTrue) === false);

console.log("\n=== 4 门槛 ===");
const r = Can.ensureV();
r.blood = 10; r.sacrificeStreak = 0; r.kink = 0; r.realmRep = { hell: 0, heaven: 0, fallen: 0 }; r.path = "none";
ok("血腥低 → 地狱门不开", R.realmAccess("hell").ok === false, R.realmAccess("hell").reason);
r.blood = 45; r.sacrificeStreak = 1;
ok("血腥 45 + 最近有献祭 → 地狱门开", R.realmAccess("hell").ok === true);
r.sacrificeStreak = 6;
ok("6 周没血 → 地狱门关", R.realmAccess("hell").ok === false, R.realmAccess("hell").reason);
r.sacrificeStreak = 1;
ok("血腥 45 + 献祭近 → 天国门拒", R.realmAccess("heaven").ok === false, R.realmAccess("heaven").reason);
r.blood = 10; r.sacrificeStreak = 8; r.realmRep = { hell: 45, heaven: 45, fallen: 0 };
ok("好感 45/60 → 天国仍拒", R.realmAccess("heaven").ok === false, R.realmAccess("heaven").reason);
r.realmRep.heaven = 70;
ok("好感 70 → 天国门开", R.realmAccess("heaven").ok === true);
ok("加成上限 100", R.addRealmRep("heaven", 999) === 100 && R.addRealmRep("heaven", -999) === -100);

console.log("\n=== 5 三势力一览 ===");
const ov = R.realmsOverview();
ok("三行", ov.length === 3, ov.map(o => o.name).join(" / "));
ok("堕落神域只列堕天使", ov.find(o => o.id === "fallen").types.join("") === "angelFalse");
ok("天国标记不可卖", ov.find(o => o.id === "heaven").sellable === false);

console.log("\n完成。");
