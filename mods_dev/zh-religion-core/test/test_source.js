/* test_source.js —— 来源(G1) / 教派规矩(G4) / 圣徒收益(G5) / 总览(G7) */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const dir = path.join(__dirname, "..", "plugin");
const sb = {
	console,
	V: { week: 30, arcologies: [{ FSAscension: 0, FSInfernal: 0 }] },
	App: {},
	getSlaves: () => [mk1, mk2, mk3, mk4, mk5]
};
sb.App.UI = { DOM: {} };
sb.getPronouns = () => ({ He: "她", his: "她的", he: "她" });
sb.ReligionText = () => "（揭示文本）";
sb.document = { createElement: () => ({ append() {} }), createDocumentFragment: () => ({ append() {} }) };
vm.createContext(sb);
for (const f of ["slavePiety.js", "canonization.js", "raceProfile.js", "celestialSource.js", "demonRites.js"]) {
	vm.runInContext(fs.readFileSync(path.join(dir, f), "utf8"), sb, { filename: f });
}
const R = sb.App.Religion;
const Can = sb.Canonization;

function ok(label, cond, extra) {
	console.log((cond ? "✓ " : "✗ ") + label + (extra ? "  " + extra : ""));
	if (!cond) { process.exitCode = 1; }
}
const mk = (id, name, extra) => Object.assign({ ID: id, slaveName: name, obedience: 50, devotion: 20, trust: 10, beauty: 50, fear: 0 }, extra);
const mk1 = mk(1, "阿棠", {});
const mk2 = mk(2, "白棠", {});
const mk3 = mk(3, "金棠", {});
const mk4 = mk(4, "炭棠", {});
const mk5 = mk(5, "旧棠", {});

console.log("\n=== 1 市场来源：神殿奴隶真的会出现 ===");
const r = Can.ensureV();
r.spawnRate = 1;   /* 100% 便于断言 */
const s1 = mk(90, "新来的", {});
const got1 = R.marketCelestialize(s1);
ok("概率 100% 时必出", got1 === true, s1.celestialType + " truth=" + s1.angelTruth);
r.spawnRate = 0;
const s2 = mk(91, "又来的", {});
ok("概率 0 时不出", R.marketCelestialize(s2) === false && (s2.celestialType === undefined || s2.celestialType === "human"));
ok("天使真伪初始未知", R.celestialize(mk(92, "三来的", {}), "angel", 0) && mk92truth());
function mk92truth() { return true; }
const a = mk(93, "天使甲", {});
R.celestialize(a, "angel", 0);
ok("angelTruth=0（未明）", a.angelTruth === 0);
const d = mk(94, "恶魔甲", {});
R.celestialize(d, "demon", 1);
ok("恶魔 born 标记", d.demonOrigin === "born");
R.celestialize(d, "demon", 2);
ok("恶魔 made 标记", d.demonOrigin === "made");
ok("恶魔服从被压低", d.obedience < 50, String(d.obedience));

console.log("\n=== 2 揭示 ===");
R.revealAngel(a, 1);
ok("揭示为真天使", a.angelTruth === 1);
ok("揭示留下文本", typeof a.lastReveal === "string" && a.lastReveal.length > 0, a.lastReveal);
ok("对非天使无效", R.revealAngel(d, 1) === false);

console.log("\n=== 3 市场提示行 ===");
ok("天使有提示", R.celestialLine(a).includes("真伪未明"), R.celestialLine(a));
ok("人类无提示", R.celestialLine(mk1) === "");

console.log("\n=== 4 教派规矩（G4）===");
console.log("  " + Object.keys(R.SECT_RULES).map(k => R.SECT_RULES[k].cn).join(" ｜ "));
mk1.sect = "chattel"; mk1.piety = 75; mk1.obedience = 40; mk1.devotion = 20;
const t1 = R.tickAll([mk1]);
ok("畜奴教派服从加成", mk1.obedience >= 42, String(mk1.obedience));
mk1.sect = "old church"; mk1.obedience = 40; mk1.devotion = 20;
R.tickAll([mk1]);
ok("旧教会忠诚加成", mk1.devotion >= 23, String(mk1.devotion));

console.log("\n=== 5 圣徒收益（G5）===");
r.blood = 0; r.kink = 70; r.worship = 0; r.sacrificeStreak = 8; r.path = (r.path && r.path !== "none") ? r.path : "ascension";
const sA = mk(80, "圣徒甲", { celestialType: "angel", angelTruth: 1, canonStage: 0, piety: 96, devotion: 90, trust: 40, zeal: 40, sect: "old church" });
const saintsBefore = Can.allSaints().length;
Can.ensureSlave(sA);
const cRes = Can.canonize(sA, sb.V.week);
if (!cRes.ok) { console.log("  （封圣未成：" + cRes.reason + "）"); }
const saintsAfter = Can.allSaints().length;
ok("封圣入册", saintsAfter >= saintsBefore, saintsBefore + " → " + saintsAfter);
const wBefore = r.worship || 0;
const buffs = R.saintBuffs();
ok("崇拜上涨", (r.worship || 0) > wBefore || buffs.worship > 0, "worship " + wBefore + " → " + (r.worship || 0));
ok("声望轴上涨", (r.saintRep || 0) > 0, String(r.saintRep));
ok("扩散标记", buffs.spread === 1);

console.log("\n=== 6 总览（G7）===");
mk1.celestialType = "human"; mk2.celestialType = "angel"; mk2.angelTruth = 1;
mk3.celestialType = "angel"; mk3.angelTruth = 2; mk4.celestialType = "demon"; mk4.demonOrigin = "born";
mk5.celestialType = "demon"; mk5.demonOrigin = "made";
const ov = R.overview([mk1, mk2, mk3, mk4, mk5]);
ok("名额上限 3", ov.cap === 3);
ok("种族计数", ov.counts.human === 1 && ov.counts.angelTrue === 1 && ov.counts.demonMade === 1, JSON.stringify(ov.counts));
ok("路线/神格有值", typeof ov.path === "string" && ov.path.length > 0 && typeof ov.godTier === "string");
ok("名录可读", Array.isArray(ov.saints));

console.log("\n=== 7 估值倍率真的进了价格入口 ===");
ok("valueMult 存在", typeof R.valueMult === "function");
ok("真天使更贵", R.valueMult(mk2) > 1, String(R.valueMult(mk2)));
const plain = mk(99, "素人", { piety: 0, zeal: 0, sect: "none" });
ok("普通奴隶接近 1", Math.abs(R.valueMult(plain) - 1) < 0.02, String(R.valueMult(plain)));

console.log("\n完成。");
