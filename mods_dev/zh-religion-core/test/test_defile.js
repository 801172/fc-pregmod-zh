/* test_defile.js —— 竞技场战败：真天使两态（玷污 / 飞升后无恙） */
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const dir = path.join(__dirname, "..", "plugin");

const sb = { console, V: { week: 80, arcologies: [{ FSAscension: 0, FSInfernal: 0 }] }, App: {} };
sb.App.UI = { DOM: { appendNewElement: () => {} } };
sb.getPronouns = () => ({ He: "她", his: "她的", he: "她" });
sb.ReligionText = (id) => "[" + id + "]";
vm.createContext(sb);
for (const f of ["slavePiety.js", "canonization.js", "raceProfile.js", "celestialDefile.js", "celestialCombat.js"]) {
	vm.runInContext(fs.readFileSync(path.join(dir, f), "utf8"), sb, { filename: f });
}
const R = sb.App.Religion, RP = sb.RaceProfile, Can = sb.Canonization, r = Can.ensureV();

function ok(label, cond, extra) {
	console.log((cond ? "✓ " : "✗ ") + label + (extra ? "  " + extra : ""));
	if (!cond) { process.exitCode = 1; }
}
const mk = (extra) => Object.assign({ ID: 1, slaveName: "天使", obedience: 50, devotion: 60, trust: 40, fear: 0, piety: 80, zeal: 20, dick: 0, vagina: 0, celestialType: "angel", angelTruth: 1 }, extra);
const angel = mk({});
const winner = { slaveName: "铁链", ID: 2 };

console.log("\n=== 1 未飞升：会被玷污 ===");
r.path = "none";
ok("路线不是圣耀 → 可被玷污", R.canBeDefiled(angel) === true);
const lines1 = R.pitDefile(angel, winner);
ok("返回我们的文本（不交回原版）", Array.isArray(lines1) && lines1.length >= 3, "行数 " + (lines1 ? lines1.length : 0));
ok("写到她哭了", lines1.join("").includes("哭"), "");
ok("标记为已玷污", angel.defiled === true);
ok("恐惧 +3", angel.fear === 3, String(angel.fear));
ok("忠诚 −2", angel.devotion === 58, String(angel.devotion));
ok("敬虔 −5", angel.piety === 75, String(angel.piety));
ok("计数 +1", (r.defiledCount || 0) === 1, String(r.defiledCount));
ok("状态一行可读", R.defileLine(angel).includes("已被玷污过"), R.defileLine(angel));

console.log("\n=== 2 圣耀路线但仍未封圣：仍会被玷污 ===");
r.path = "ascension";
const angel2 = mk({});
ok("路线是圣耀但没封圣 → 仍可被玷污", R.canBeDefiled(angel2) === true);
ok("isAscended = false", R.isAscended(angel2) === false);

console.log("\n=== 3 已封圣（飞升）：打不脏 ===");
angel2.canonStage = 2;   /* canonized */
ok("isAscended = true", R.isAscended(angel2) === true, "stage " + angel2.canonStage);
ok("canBeDefiled = false", R.canBeDefiled(angel2) === false);
const lines2 = R.pitDefile(angel2, winner);
ok("给出'无事发生'的文本", Array.isArray(lines2) && lines2.length >= 3);
ok("写到对手被赶走", lines2.join("").includes("墙边"), "");
ok("没有玷污标记", !angel2.defiled);
ok("标记为无恙", angel2.untouched === true);
ok("忠诚 +2（更信）", angel2.devotion === 62, String(angel2.devotion));
ok("敬虔 +3", angel2.piety === 83, String(angel2.piety));
ok("状态一行可读", R.defileLine(angel2).includes("没被碰到"), R.defileLine(angel2));

console.log("\n=== 4 至圣同样免疫 ===");
angel2.canonStage = 3;
ok("至圣仍然无恙", R.isAscended(angel2) === true && R.canBeDefiled(angel2) === false);

console.log("\n=== 5 其他种族交回原版 ===");
const human = mk({ celestialType: "human" });
const fallen = mk({ celestialType: "angel", angelTruth: 2 });
const demon = mk({ celestialType: "demon", demonOrigin: "born" });
ok("人类 → null（原版照跑）", R.pitDefile(human, winner) === null);
ok("堕天使 → null", R.pitDefile(fallen, winner) === null);
ok("恶魔 → null", R.pitDefile(demon, winner) === null);
ok("人类可被玷污（原版判定）", R.canBeDefiled(human) === true);

console.log("\n=== 6 副本：飞升前被打过一次，飞升后再打 ===");
const mixed = mk({});
r.path = "ascension";
R.pitDefile(mixed, winner);
ok("第一次被玷污", mixed.defiled === true);
mixed.canonStage = 2;
R.pitDefile(mixed, winner);
ok("飞升后第二次没事", mixed.untouched === true && mixed.defiled === true, "两种标记并存（她记得，也撑住了）");

console.log("\n完成。");
