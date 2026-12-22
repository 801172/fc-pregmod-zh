/* test_birthpit.js —— 分娩与决斗：三族文本入口 + 机制不动 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const dir = path.join(__dirname, "..", "plugin");

const sb = {
	console,
	V: { week: 120, cash: 500000, pit: { lethal: 1, virginities: "none" }, arcologies: [{ FSAscension: 0, FSInfernal: 0 }] },
	App: {}
};
sb.App.UI = { DOM: { appendNewElement: () => {} } };
sb.getPronouns = () => ({ He: "她", his: "她的" });
let called = [];
sb.ReligionText = (id) => { called.push(id); return "[" + id + "]"; };
vm.createContext(sb);
for (const f of ["slavePiety.js", "canonization.js", "raceProfile.js", "celestialDefile.js", "birthRaces.js"]) {
	vm.runInContext(fs.readFileSync(path.join(dir, f), "utf8"), sb, { filename: f });
}
const R = sb.App.Religion;
function ok(label, cond, extra) {
	console.log((cond ? "✓ " : "✗ ") + label + (extra ? "  " + extra : ""));
	if (!cond) { process.exitCode = 1; }
}
const mk = (extra) => Object.assign({ ID: 1, slaveName: "测", dick: 0, vagina: 0, devotion: 50, fear: 0 }, extra);
const aTrue = mk({ celestialType: "angel", angelTruth: 1 });
const aFalse = mk({ celestialType: "angel", angelTruth: 2 });
const dBorn = mk({ celestialType: "demon", demonOrigin: "born" });
const dMade = mk({ celestialType: "demon", demonOrigin: "made" });
const human = mk({ celestialType: "human" });

console.log("\n=== 1 分娩：两种产式 × 三族，各有独立文本 id ===");
const ids = [];
for (const [n, s] of [["真天使", aTrue], ["堕天使", aFalse], ["恶魔", dBorn], ["转化", dMade], ["人类", human]]) {
	for (const cs of [false, true]) {
		const id = R.birthId(s, cs);
		ids.push(id);
		console.log("  " + n + (cs ? " 剖腹产 " : " 顺产　 ") + id);
	}
}
ok("顺产与剖腹产是两套 id", R.birthId(aTrue, false) !== R.birthId(aTrue, true));
ok("五族 × 两式 = 10 个不同 id", new Set(ids).size === 10, "去重后 " + new Set(ids).size);
ok("真天使顺产 id", R.birthId(aTrue, false) === "birth.natural.angelTrue.L1.1");
ok("恶魔剖腹产 id", R.birthId(dBorn, true) === "birth.csect.demonBorn.L1.1");
ok("文本取得到", R.birthLine(aTrue, true).includes("birth.csect.angelTrue"), R.birthLine(aTrue, true));
console.log("  → 机制（伤害/恢复/哺乳/孩子）完全没动，只有叙述换");

console.log("\n=== 2 侵犯观感：恶魔/堕天使加一层，真天使与人类走原版 ===");
const vic = R.pitVictoryLines(dBorn, aFalse);
console.log("  恶魔：" + (vic ? vic[0] : "null（原版独演）"));
ok("恶魔有观感行", Array.isArray(vic) && vic.length === 1);
ok("恶魔观感走 L2（死斗已开）", R.pitVictoryId(dBorn, 2).includes("L2"), R.pitVictoryId(dBorn, 2));
const vic2 = R.pitVictoryLines(aFalse, aTrue);
ok("堕天使有观感行", Array.isArray(vic2) && vic2[0].includes("pit.victory.angelFalse"));
ok("人类返回 null（完全原版）", R.pitVictoryLines(human, dBorn) === null);
ok("真天使返回 null（走玷污那条）", R.pitVictoryLines(aTrue, dBorn) === null);

console.log("\n=== 3 死斗开关影响等级 ===");
sb.V.pit.lethal = 0;
const vicL1 = R.pitVictoryLines(dBorn, aFalse);
ok("没开死斗 → L1", vicL1[0].includes("L1"), vicL1[0]);
sb.V.pit.lethal = 2;
const slaveLethal = Object.assign({}, aFalse, { lethal: true });
const vicL2 = R.pitVictoryLines(dBorn, slaveLethal);
ok("死斗按奴隶设定 → L2", vicL2[0].includes("L2"), vicL2[0]);

console.log("\n=== 4 处决观感：三种完全不同的收场 ===");
const exA = R.pitExecuteLines(aTrue, dBorn);
const exF = R.pitExecuteLines(aFalse, aTrue);
const exD = R.pitExecuteLines(dBorn, aFalse);
console.log("  真天使：" + exA[0]);
console.log("  堕天使：" + exF[0]);
console.log("  恶魔　：" + exD[0]);
ok("真天使有祷告/超度", exA.join("").includes("念") && exA.join("").includes("额头"));
ok("真天使没有血", !exA.join("").includes("血"));
ok("堕天使是谢幕", exF.join("").includes("谢幕") || exF.join("").includes("幕"));
ok("恶魔笑了一下、慢慢擦手", exD.join("").includes("笑") && exD.join("").includes("擦"), exD.length + " 行");
ok("人类交回原版", R.pitExecuteLines(human, aTrue) === null);

console.log("\n=== 5 三种族处决行数都 ≥ 3（够一段场面）===");
ok("真天使 3 行", exA.length >= 3, String(exA.length));
ok("堕天使 3 行", exF.length >= 3, String(exF.length));
ok("恶魔 3 行", exD.length >= 3, String(exD.length));

console.log("\n=== 5b 转化恶魔：八成按恶魔口径 ===");
ok("变态权重 demonBorn=1.0", R.demonish(dBorn) === 1.0);
ok("变态权重 demonMade=0.82", R.demonish(dMade) === 0.82);
ok("人类权重 0", R.demonish(human) === 0);
let demonCount = 0, memCount = 0;
for (let wk = 1; wk <= 100; wk++) {
	sb.V.week = wk;
	const tt = R.effectiveType(dMade);
	if (tt === "demonBorn") { demonCount++; } else { memCount++; }
}
console.log("  100 周里：按恶魔 " + demonCount + " 次，记起自己 " + memCount + " 次");
ok("按恶魔口径占多数（≥70 次）", demonCount >= 70, String(demonCount));
ok("记起自己只是偶尔（≤30 次）", memCount <= 30, String(memCount));
sb.V.week = 2;
const vMade = R.pitVictoryLines(dMade, aFalse);
ok("转化恶魔多数时候借恶魔的侵犯文本", vMade[0].includes("demonBorn"), vMade[0]);
const exMade = R.pitExecuteLines(dMade, aFalse);
ok("转化恶魔的处决也是四段（恶魔三段 + 一句梦）", exMade.length === 4, String(exMade.length));
ok("处决里仍有一句人的痕迹", exMade.join("").includes("梦"));

console.log("\n完成。");
