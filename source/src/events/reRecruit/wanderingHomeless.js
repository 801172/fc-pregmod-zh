App.Events.recWanderingHomeless = class recWanderingHomeless extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.seeDicks !== 100,
			() => V.seePreg !== 0,
			() => (random(1, 1000) < 5) || (V.debugMode > 0 && V.debugModeEventSelection > 0),
		];
	}

	get eventName() {
		return "Wandering Homeless";
	}

	execute(node) {
		const slave = makeSlave();
		const {He, he, his, him, girl} = getPronouns(slave);
		let r = [];
		r.push(`当你监督完一家前景不错的新店开业，正返回顶层公寓时，你注意到附近拐角处有一张女性面孔在偷看。它迅速缩回视线之外，随后一只手招手示意你过去。那条小巷并不算特别隐蔽，所以进去看看也无妨。那个${girl}很年轻，有一头银发、蓝色眼睛、深色皮肤，而且`);
		if (slave.preg > 0 && slave.pregKnown === 1) {
			r.push(`is enormously pregnant;`);
		} else {
			r.push(`a waifish build;`);
		}
		r.push(`确实是一幅惹眼的景象。${He} 似乎完全不太会说 ${V.language}，而从 ${his} 的手势判断，是在试图请求你购买 ${him}。`);
		App.Events.addParagraph(node, r);

		node.append(App.Desc.longSlave(slave, {market: "generic"}));

		const contractCost = 1000;
		const responses = [];
		if (V.cash >= contractCost) {
			responses.push(new App.Events.Result(`Enslave ${him}`, enslave));
		} else {
			responses.push(new App.Events.Result(null, null, `你缺乏奴役${him}所需的资金`));
		}
		responses.push(new App.Events.Result(`快速的性行为也没什么坏处`, quickFuck));
		App.Events.addResponses(node, responses);

		function enslave() {
			const el = new DocumentFragment();
			let r = [];
			cashX(forceNeg(contractCost), "slaveTransfer", slave);
			r.push(`你总是随身备着几份奴隶契约，以备这种场合。${He} 怀疑地打量着它，随后签了字，褪下 ${his} 裙子并弯下腰。当你告诉 ${him} 这里不是进行正规检查的地方，并伸手把 ${him} 拉起来时，才意识到发生了什么。${He} 崩溃大哭，用你听不懂的某种语言哀求着，你只能猜测那是在讨回 ${his} 的自由。${He} 看起来健康状况不太好，所以 ${he} 很快就会学会感激命运对 ${him} 的安排。`);
			App.Events.addNode(el, r);
			el.appendChild(App.UI.newSlaveIntro(slave));
			return el;
		}

		function quickFuck() {
			const el = new DocumentFragment();
			let r = [];
			cashX(forceNeg(1), "personalBusiness");
			r.push(`你接受了 ${him} 的 ${his} 提议，`);
			if (V.PC.dick !== 0) {
				r.push(`抓住 ${his} 扭动的臀部，将阴茎一插到底，没入 ${his} 紧致的屁股里。${He} 对肛交毫无概念，所以这次体验对你来说并不怎么愉快。你给 ${him} 留下 ${cashFormat(1)} 小费，在 ${his} 屁股里留下一泡精液，而 ${his} 脸上则因好歹拿到了点钱而挂着笑容。`);
			} else {
				r.push(`你掏出一根随身携带、专为这种场合准备的假阳具，抓住${his}扭动的臀部，将它整根没入${his}紧致的后穴。${He}对肛交一窍不通，所以这次体验对你来说并不怎么愉快。你给${him}留下${cashFormat(1)}小费，${his}的后庭酸痛，脸上却因为好歹拿到了钱而挂着笑容。`);
			}

			App.Events.addNode(el, r);
			return el;
		}

		function makeSlave() {
			const slave = GenerateNewSlave("XX", {
				minAge: 6, maxAge: 12, disableDisability: 1, race: "asian", nationality: "Stateless"
			});
			slave.origin = "$He 提出把 $his 的肉体卖给你，你欣然接受了。";
			slave.devotion = random(-45, -25);
			slave.trust = random(-15, 0);
			slave.weight = -70;
			slave.boobs = 100;
			slave.origHColor = "silver";
			slave.eye.origColor = "blue";
			slave.origSkin = "dark";
			applyGeneticColor(slave);
			if (slave.actualAge < 13) {
				slave.career = "a child prostitute";
			} else {
				slave.career = "a prostitute";
			}
			slave.vagina = 2;
			slave.anus = 1;
			slave.skill.oral = 30;
			slave.skill.vaginal = 20;
			slave.accent = 3;
			slave.preg = 0;
			if (canGetPregnant(slave)) {
				slave.lactation = 1;
				slave.lactationDuration = 2;
				slave.preg = 30;
				slave.pregType = 3;
				slave.pregWeek = 30;
				SetBellySize(slave);
				discoverPregnancy(slave);
			}
			return slave;
		}
	}
};
