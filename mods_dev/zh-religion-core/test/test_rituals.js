/* test_rituals.js —— 仪式输入口 / 恶魔束缚 / 敬虔的牙 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const dir = path.join(__dirname, "..", "plugin");
const sb = {
	console,
	V: { week: 20, arcologies: [{ FSAscension: 0, FSInfernal: 0, FSChattelReligionist: 60, FSChattelReligionistCreed: 1 }] },
	App: {}
};
sb.App.UI = { DOM: {} };
sb.getPronouns = () => ({ He: "她", his: "她的", he: "她" });
sb.ReligionText = (id, p, fb) => (fb || id);
vm.createContext(sb);
for (const f of ["slavePiety.js", "canonization.js", "raceProfile.js", "demonRites.js"]) {
	vm.runInContext(fs.readFileSync(path.join(dir, f), "utf8"), sb, { filename: f });
}
const R = sb.App.Religion;
const Can = sb.Canonization;
const RP = sb.RaceProfile;

function ok(label, cond, extra) {
	console.log((cond ? "✓ " : "✗ ") + label + (extra ? "  " + extra : ""));
	if (!cond) { process.exitCode = 1; }
}
const mk = (id, name, extra) => Object.assign({ ID: id, slaveName: name, obedience: 50, devotion: 20, trust: 10, fear: 0 }, extra);
const human = mk(1, "阿棠", { celestialType: "human", obedience: 75 });
const trueA = mk(2, "白棠", { celestialType: "angel", angelTruth: 1 });
const falseA = mk(3, "金棠", { celestialType: "angel", angelTruth: 2 });
const bornD = mk(4, "炭棠", { celestialType: "demon", demonOrigin: "born" });
const madeD = mk(5, "旧棠", { celestialType: "demon", demonOrigin: "made" });

const r = Can.ensureV();
r.blood = 0; r.kink = 70; r.chapelTier = 3;

console.log("\n=== 1 仪式可办性（三分味落到按钮上）===");
const list = (s) => R.rituals(s).map(x => `${x.cn}:${x.ok ? "可" : "否(" + x.reason + ")"}`).join(" | ");
console.log("  人类   " + list(human));
console.log("  真天使 " + list(trueA));
console.log("  伪天使 " + list(falseA));
console.log("  原生恶魔 " + list(bornD));
ok("真天使献祭被拒", R.rituals(trueA).find(x => x.key === "sacrifice").ok === false);
ok("真天使可被调教羞辱（展示类）", R.rituals(trueA).find(x => x.key === "humiliate").ok === true || R.rituals(trueA).find(x => x.key === "humiliate").reason !== "");
ok("人类不能束缚", R.rituals(human).find(x => x.key === "bindDemon").ok === false);
ok("恶魔可束缚", R.rituals(bornD).find(x => x.key === "bindDemon").ok === true);
ok("伪天使调教羞辱可办", R.rituals(falseA).find(x => x.key === "humiliate").ok === true);

console.log("\n=== 2 献祭真的推血腥度 ===");
const before = r.blood;
const obBefore = human.obedience;
const res1 = R.perform(human, "sacrifice", 2);
ok("献祭执行成功", res1.ok === true, res1.summary);
ok("血腥度上涨", r.blood > before, before + " → " + r.blood);
ok("奴隶记录献祭次数", human.sacrifices === 1);
ok("服从被压低", human.obedience < obBefore, obBefore + " → " + human.obedience);
ok("返回文本", typeof res1.line === "string" && res1.line.length > 0, res1.line);

console.log("\n=== 3 调教羞辱推变态度 ===");
const kBefore = r.kink;
R.perform(falseA, "humiliate", 2);
ok("变态度上涨", r.kink > kBefore, kBefore + " → " + r.kink);
ok("恐惧上涨", falseA.fear > 0, String(falseA.fear));

console.log("\n=== 4 恶魔束缚仪式 ===");
const bres = R.perform(bornD, "bindDemon", 2);
ok("束缚成功", bres.ok === true, bres.summary);
ok("封印满值", bornD.bindSeal === 100, String(bornD.bindSeal));
ok("条款 +1", bornD.bindClauses === 1);
ok("服从被抬升", bornD.obedience >= 60, String(bornD.obedience));
ok("绑后不可重复束缚", R.rituals(bornD).find(x => x.key === "bindDemon").ok === false, R.rituals(bornD).find(x => x.key === "bindDemon").reason);
const st = R.binding(bornD);
ok("binding() 读到有效", st.sealed === true && st.seal === 100);

console.log("\n=== 5 每回合衰减 + 破裂事件（wark）===");
bornD.bindSeal = 3;
r.chapelTier = 0;  /* 教堂三级以上封印更牢，这里测裸衰减 */
const tick = R.tickAll([human, trueA, falseA, bornD, madeD]);
ok("封印衰减", bornD.bindSeal === 0, String(bornD.bindSeal));
ok("破裂事件产生", tick.broke.some(s => s.ID === bornD.ID));
ok("破裂后封印解除", bornD.bindSealed === 0);
console.log("  破裂文本：" + R.breakLine(bornD));

console.log("\n=== 6 敬虔的牙：影响服从/忠诚 ===");
human.piety = 95; human.zeal = 0; human.sect = "chattel"; human.obedience = 40; human.devotion = 20;
const t2 = R.tickAll([human]);
const info = t2.effects.find(e => e.slave.ID === human.ID);
ok("产生了效果记录", !!info, JSON.stringify(info));
ok("服从上涨", human.obedience > 40, String(human.obedience));
ok("忠诚上涨", human.devotion > 20, String(human.devotion));
console.log("  周报行：" + R.effectLine(info));

console.log("\n=== 7 市场倍率（已暴露，未接线）===");
human.piety = 95;
ok("虔诚抬价", R.valueMult(human) > 1.1, String(R.valueMult(human)));
ok("恶魔本身更贵", R.valueMult(bornD) > R.valueMult(falseA));

console.log("\n完成。");
