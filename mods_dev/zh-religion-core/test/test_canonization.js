/* test_canonization.js —— 封圣体系单元测试（v2：三分味 + 至圣城市事件） */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const dir = path.join(__dirname, "..", "plugin");
const sb = {
	V: { week: 12, arcologies: [{ FSAscension: 0, FSInfernal: 0, FSChattelReligionist: 20 }] },
	console
};
vm.createContext(sb);
vm.runInContext(fs.readFileSync(path.join(dir, "canonization.js"), "utf8"), sb);
const C = sb.Canonization;

function slave(over) {
	return Object.assign({
		ID: 1, slaveName: "阿棠", piety: 90, devotion: 90, soul: 100,
		celestialType: "human", canonStage: 0
	}, over || {});
}
function say(label, obj) { console.log("· " + label + "：" + JSON.stringify(obj)); }

console.log("\n=== 1 类型解析 ===");
say("人类", C.typeOf(slave()));
say("真伪未明天使", C.typeOf(slave({ celestialType: "angel", angelTruth: 0 })));
say("真天使", C.typeOf(slave({ celestialType: "angel", angelTruth: 1 })));
say("伪天使", C.typeOf(slave({ celestialType: "angel", angelTruth: 2 })));
say("原生恶魔", C.typeOf(slave({ celestialType: "demon", demonOrigin: "born", soul: 20 })));
say("转化恶魔", C.typeOf(slave({ celestialType: "demon", demonOrigin: "made", soul: 20 })));

console.log("\n=== 2 路线门禁 ===");
C.setPath("self");
say("自立", C.canSetPath("self"));
sb.V.arcologies[0].FSAscension = 55;
say("圣耀(主义55)", C.canSetPath("ascension"));
say("圣耀扎根后自立", C.canSetPath("self"));
sb.V.arcologies[0].FSAscension = 0;
C.setPath("self");

console.log("\n=== 3 三种味门禁（核心改动） ===");
const R = C.ensureV();
R.blood = 10; R.kink = 10; R.sacrificeStreak = 12;
say("真天使(血腥低+12周无献祭)", C.eligible(slave({ ID: 201, celestialType: "angel", angelTruth: 1 })));
R.blood = 40;
say("真天使(血腥40)", C.eligible(slave({ ID: 201, celestialType: "angel", angelTruth: 1 })));
R.blood = 10; R.sacrificeStreak = 3;
say("真天使(只3周无献祭)", C.eligible(slave({ ID: 201, celestialType: "angel", angelTruth: 1 })));
R.sacrificeStreak = 12;

R.kink = 20; R.blood = 10;
say("伪天使(变态20)", C.eligible(slave({ ID: 202, celestialType: "angel", angelTruth: 2 })));
R.kink = 75;
say("伪天使(变态75，血腥仅10)", C.eligible(slave({ ID: 202, celestialType: "angel", angelTruth: 2 })));

R.blood = 30; R.kink = 40;
say("恶魔(血30变40)", C.eligible(slave({ ID: 203, celestialType: "demon", demonOrigin: "born", soul: 20 })));
R.blood = 70; R.kink = 55;
say("恶魔(血70变55)", C.eligible(slave({ ID: 203, celestialType: "demon", demonOrigin: "born", soul: 20 })));
say("恶魔(灵魂完整)", C.eligible(slave({ ID: 204, celestialType: "demon", demonOrigin: "born", soul: 90 })));

console.log("\n=== 4 封圣位固定 3 ===");
C.ensureV().saints = [];
for (let i = 1; i <= 5; i++) {
	const s = slave({ ID: 300 + i, piety: 96, devotion: 90 });
	say("第 " + i + " 位", C.canonize(s, 20 + i));
}
say("封圣位上限", C.cap());

console.log("\n=== 5 至圣=城市事件（教堂触发） ===");
C.ensureV().saints = [];
const s5 = slave({ ID: 400, piety: 96, devotion: 90 });
C.ensureSlave(s5);
C.canonize(s5, 30);
C.canonize(s5, 31);
say("未建教堂时", C.apotheosisGate(s5, 32));
C.ensureV().chapelTier = 4;
say("教堂Ⅳ但神格不足", C.apotheosisGate(s5, 32));
C.ensureV().selfGod = 40;
say("条件齐备", C.apotheosisGate(s5, 32));
say("触发至圣", C.triggerApotheosis(s5, 32));
say("冷却期内再来", C.apotheosisGate(slave({ ID: 401, piety: 96, devotion: 90, canonStage: 2 }), 40));
say("至圣后阶位", C.stageOf(s5));
say("城市事件记录", C.ensureV().apotheosisHistory);

console.log("\n=== 6 行为登记：血 / 变态 ===");
say("献祭", C.registerSacrifice(12));
say("重口玩法", C.registerKink(9));
say("每周结算(无献祭周+1)", C.weeklyTick());
say("再结算", C.weeklyTick());
say("神格档位", C.godTier());
say("可双抓", C.canCaptureBoth());

console.log("\n=== 7 撤销 ===");
C.ensureV().saints = [];
const s7 = slave({ ID: 700, piety: 96, devotion: 90 });
C.ensureSlave(s7); C.canonize(s7, 50);
say("撤销", C.defrock(s7));
say("再撤", C.defrock(s7));

console.log("\n=== 8 迁移幂等 ===");
const old = { ID: 800, slaveName: "旧", piety: 50 };
C.ensureSlave(old); C.ensureSlave(old);
say("字段", { celestialType: old.celestialType, canonStage: old.canonStage, saintName: old.saintName });
console.log("\n完成。");
