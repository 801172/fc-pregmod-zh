/* events/morningRoll.js —— 随机单人事件：晨间报数
 *
 * 展示「mod 只用官方 API、不碰状态字段文本」的写法：
 * 只读数值字段（devotion / trust / skill），只调官方 UI 与事件工具。
 */
App.Events.ZhMorningRoll = class ZhMorningRoll extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.seeExtreme != 0
		];
	}

	actorPrerequisites() {
		return [[
			s => isSlaveAvailable(s),
			s => s.living === 1,
			s => canSee(s) && canHear(s)
		]];
	}

	get weight() {
		return 2;
	}

	execute(node) {
		const slave = getSlave(this.actors[0]);
		const pr = getPronouns(slave);
		const T = pr.pronoun === "she" ? "她" : "他";
		const TDE = pr.pronoun === "she" ? "她的" : "他的";
		const name = SlaveFullName(slave);

		/* 数值型字段可以放心读：汉化只改文本，不改数值语义 */
		const skillLine = Number(slave.skill && slave.skill.whoring) > 60
			? `${TDE}技艺已经不需要人教了，只是缺一个能撑腰的身份。`
			: `${T}还在按别人的口授做事，做得不错，但看得出在等指令。`;

		App.Events.drawEventArt(node, slave, "no clothing");

		App.Events.addParagraph(node, [
			`晨间报数时${name}排在队伍里，等你叫到名字才出列。`,
			`${T}没有背稿子，说的都是这一周实际做了什么、被谁为难、哪一天空着。`,
			`${skillLine}`
		]);

		const responses = [];

		responses.push(new App.Events.Result("记功", function credit() {
			slave.devotion += 6;
			slave.trust += 4;
			repX(30, "event");
			return `${T}没想到会被单独记一笔，出列时差点忘了该说什么，末了只是把腰弯得更低一点。`;
		}, "忠诚、信任与声望上升。"));

		responses.push(new App.Events.Result("指出空着的那一天", function scoldDay() {
			slave.devotion += 3;
			slave.trust -= 3;
			return `你只问了一句那一天为什么空着。${T}张了张嘴，最后什么也没辩解，把原因一句一句讲清楚。`;
		}));

		responses.push(new App.Events.Result("让她归队", function dismiss() {
			slave.devotion += 1;
			return `${T}退回队伍里，站回原来的位置，接下来报数的每一个人都说得更短。`;
		}));

		App.Events.addResponses(node, responses);
	}
};

(function () {
	const pool = App.Mods.events.random.individual;
	for (const ev of pool) {
		if (ev instanceof App.Events.ZhMorningRoll) { return; }
	}
	pool.push(new App.Events.ZhMorningRoll([], {}));
})();

App.Modding.scriptDone();
