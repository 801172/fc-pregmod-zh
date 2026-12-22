/* birthRaces.js —— 分娩文本的种族差异（机制不动，只换叙述）
 *
 * 已接进 source/src/js/birth/birth.js 的 birthMainScene()（结尾那段 addNode 之后、return el 之前）。
 * 基础数值与人类完全一样：伤害、恢复、哺乳、孩子什么都没改。
 *
 * 两种产式 × 三种存在：
 *   顺产：真天使安静得反常 / 堕天使把它当演出 / 恶魔像打仗
 *   剖腹产：真天使先问孩子 / 堕天使先问疤会不会难看 / 恶魔自己看着刀口笑
 */
App.Religion = App.Religion || {};

App.Religion.birthId = function (slave, cSection) {
	const t = (slave && typeof RaceProfile !== "undefined") ? RaceProfile.typeOf(slave) : "human";
	return "birth." + (cSection ? "csect" : "natural") + "." + t + ".L1.1";
};

App.Religion.birthLine = function (slave, cSection) {
	if (typeof ReligionText === "undefined" || !slave) { return ""; }
	return ReligionText(App.Religion.birthId(slave, cSection),
		{ name: slave.slaveName, pr: (typeof getPronouns === "function" ? getPronouns(slave) : {}) }, "");
};

/* 决斗坑：三种存在的侵犯与处决文字
 *
 * 侵犯（非致命赛）：原版机制照跑（怀孕判定、记录都在），我们只在原版那段之前加一层观感。
 * 处决（致命赛，V.pit.lethal 允许死斗时）：胜利者杀完之后的样子。
 */
/** 嗜血/变态权重：转化恶魔大多数时候和恶魔一样，记起自己是人的时刻只是偶尔的裂缝
 *  demonBorn 1.0：始终是那副样子
 *  demonMade 0.82：八成时间等于恶魔，剩下两成才是"还认得自己"
 *  其它族 0
 */
App.Religion.DEMONISH = { demonBorn: 1.0, demonMade: 0.82 };
App.Religion.MEMORY_CHANCE = 0.18;

App.Religion.demonish = function (slave) {
	const t = (slave && typeof RaceProfile !== "undefined") ? RaceProfile.typeOf(slave) : "human";
	return App.Religion.DEMONISH[t] || 0;
};

/** 这一场里她/他是不是"像恶魔那样"（转化恶魔用掷骰；没有 random 时按周次定，可复现） */
App.Religion.isDemonish = function (slave) {
	const t = (slave && typeof RaceProfile !== "undefined") ? RaceProfile.typeOf(slave) : "human";
	if (t === "demonBorn") { return true; }
	if (t !== "demonMade") { return false; }
	let roll;
	if (typeof random === "function") {
		roll = random(1, 100);
	} else {
		const w = (typeof V !== "undefined" && V.week) ? V.week : 0;
		roll = ((w * 37) % 100) + 1;
	}
	return roll > Math.round(App.Religion.MEMORY_CHANCE * 100);
};

/** 文本/台词该按哪一族的口径写：转化恶魔大多数时候借恶魔那套 */
App.Religion.effectiveType = function (slave) {
	const t = (slave && typeof RaceProfile !== "undefined") ? RaceProfile.typeOf(slave) : "human";
	if (t === "demonMade") {
		const IDS = ["demonMade", "demonBorn"];
		return IDS[App.Religion.isDemonish(slave) ? 1 : 0];
	}
	return t;
};

App.Religion.pitVictoryId = function (winner, level) {
	const t = (winner && typeof RaceProfile !== "undefined") ? RaceProfile.typeOf(winner) : "human";
	return "pit.victory." + t + ".L" + (level === 2 ? 2 : 1) + ".1";
};

App.Religion.pitExecuteId = function (winner) {
	const t = (winner && typeof RaceProfile !== "undefined") ? RaceProfile.typeOf(winner) : "human";
	return "pit.execute." + t + ".L2.1";
};

/** 侵犯时的观感（返回数组或 null；null = 原版独演） */
App.Religion.pitVictoryLines = function (winner, loser) {
	if (!winner) { return null; }
	const t = (typeof RaceProfile !== "undefined") ? RaceProfile.typeOf(winner) : "human";
	const et = App.Religion.effectiveType(winner);   /* 转化恶魔大多数时候按恶魔写 */
	if (t === "human" || t === "angelTrue") { return null; }   /* 真天使的走 pitDefile 那条 */
	const lethal = (typeof V !== "undefined" && V.pit && (V.pit.lethal === 1 || (V.pit.lethal === 2 && loser && loser.lethal)));
	const level = lethal ? 2 : 1;
	const VIC_TYPE = { angelFalse: "angelFalse", demonBorn: "demonBorn", demonMade: "demonMade" };
	const id = "pit.victory." + (VIC_TYPE[et] || "demonBorn") + ".L" + (level === 2 ? 2 : 1) + ".1";
	const body = (typeof ReligionText !== "undefined")
		? ReligionText(id, { name: winner.slaveName, loser: (loser ? loser.slaveName : "对手"), pr: (typeof getPronouns === "function" ? getPronouns(winner) : {}) }, "")
		: "";
	const fallback = {
		demonBorn: "血还在滴，它已经先动了手；压上去的时候笑出声，像在数对方还剩几次。",
		demonMade: "它闻到自己手上的血，愣了一下，然后还是没有停。",
		angelFalse: "她把这场面做成给观众看的节目，声音抬得刚好能让前排听见。"
	};
	const line = body || fallback[t] || "";
	if (!line) { return null; }
	return [line];
};

/** 处决后的观感（致命赛） */
App.Religion.pitExecuteLines = function (winner, loser) {
	if (!winner) { return null; }
	const t = (typeof RaceProfile !== "undefined") ? RaceProfile.typeOf(winner) : "human";
	if (t === "human") { return null; }
	const et = App.Religion.effectiveType(winner);
	const EXEC_TYPE = { angelTrue: "angelTrue", angelFalse: "angelFalse", demonBorn: "demonBorn", demonMade: "demonMade" };
	const id = "pit.execute." + (EXEC_TYPE[et] || "demonBorn") + ".L2.1";
	const body = (typeof ReligionText !== "undefined")
		? ReligionText(id, { name: winner.slaveName, loser: (loser ? loser.slaveName : "对手"), pr: (typeof getPronouns === "function" ? getPronouns(winner) : {}) }, "")
		: "";
	if (t === "angelTrue") {
		return [
			body || `${winner.slaveName} 收手很快，没有多余的动作。`,
			`她跪下来，把手放在 ${loser ? loser.slaveName : "对手"} 的额头上，念了一段很短的东西。`,
			`念完之后她站起来，眼睛是干的，但看你的方式和之前不一样了。`
		];
	}
	if (t === "angelFalse") {
		return [
			body || `${winner.slaveName} 没有立刻走开，先理了理自己的头发。`,
			`她把这一下做成谢幕：抬下巴，让所有人看清血在她身上的位置。`,
			`观众在鼓掌。她接受了。`
		];
	}
	const demonName = (loser && loser.slaveName) ? loser.slaveName : "对手";
	const DEMON_LINES = [
		body || `${winner.slaveName} 站在尸体旁边，还在喘。`,
		`它低头看了一眼 ${demonName}，笑了一下。`,
		`这才想起要擦手，擦得很慢，像舍不得那层血。`
	];
	if (t === "demonMade") {
		/* 转化恶魔：行为完全像恶魔，但每晚都会留一句"人的残迹" */
		DEMON_LINES.push(`不过今晚它大概会做一个很好的人才会做的梦。`);
	}
	return DEMON_LINES;
};
