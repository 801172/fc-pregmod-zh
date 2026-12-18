App.Events.RELegendaryWhore = class RELegendaryWhore extends App.Events.BaseEvent {
	actorPrerequisites() {
		return [[
			(s) => s.fetish !== Fetish.MINDBROKEN,
			hasAnyArms,
			canWalk,
			canTalk,
			(s) => s.devotion > 50,
			(s) => s.trust > 50,
			(s) => s.prestige === 0,
			(s) => s.skill.whoring >= 100,
			(s) => (canDoAnal(s) && s.anus > 0) || (canDoVaginal(s) && s.vagina > 0),
			(s) => [Job.WHORE, Job.BROTHEL, Job.MADAM].includes(s.assignment)
		]];
	}

	execute(node) {
		const slave = getSlave(this.actors[0]);
		let r = [];

		const {
			His,
			he, his, him
		} = getPronouns(slave);

		App.Events.drawEventArt(node, slave);

		slave.devotion += 4;

		r.push(
			`自由城市中的红灯区充斥着廉价而容易获得的性服务，以至于妓女的时尚风格变得滑稽而不稳定。这周，`,
			App.UI.DOM.slaveDescriptionDialog(slave),
			`是时尚的。由于太多顾客想租用${his}的身体，因此有必要安排其他妓女来分担一些工作，将不太重要的顾客从${him}和${him}那里转移开。`
		);

		App.Events.addParagraph(node, r);
		r = [];

		r.push(`这是一个难得的机会。如此的知名度和声望今天拥有，明天就可能消失。如果投入大量资金进行宣传，也许真的可以将${him}在公众心中树立为一位著名的妓女。成功并不能保证，但如果你成功了，${his}的价值将大大增加。`);

		App.Events.addParagraph(node, r);

		const cashSmall = 5000;
		const cashBig = 10000;
		const choices = [];
		choices.push(new App.Events.Result(`就趁${his}现在的人气加以利用`, asIs));
		if (V.cash > cashSmall) {
			choices.push(new App.Events.Result(`投入 ${cashFormat(cashSmall)} 提升 ${his} 的恶名`, investSmall));
			if (V.cash > cashBig) {
				choices.push(new App.Events.Result(`在 ${his} 的名声上挥霍 ${cashFormat(cashBig)}`, investBig));
			} else {
				choices.push(new App.Events.Result(null, null, `现金不足，无法大肆投资`));
			}
		} else {
			choices.push(new App.Events.Result(null, null, `现金不足，无法投资`));
		}

		App.Events.addResponses(node, choices);

		/** @returns {DocumentFragment} */
		function asIs() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你决定只利用${his}暂时的人气做一点营销和少量提价。你获得了一些意外的<span class="cash inc">利润，</span>并赢得了一点<span class="reputation inc">恶名。</span>`);
			cashX(1000, "event", slave);
			repX(500, "event", slave);
			App.Events.addParagraph(frag, r);
			return frag;
		}

		/** @returns {DocumentFragment} */
		function investSmall() {
			const frag = new DocumentFragment();
			let r = [];
			cashX(-cashSmall, "event", slave);
			repX(500, "event", slave);
			if (random(1, 100) > 50) {
				r.push(`你为${him}买下媒体报道，投资广告宣传，甚至安排有影响力且品味不俗的人士来品尝并评价${his}的诸多妙处。你的努力取得了成功。${His}目前极高的热度会随着时间消退，但你已经为${him}安排了一个永久的位置，使其成为<span class="prestigious">臭名昭著且极受欢迎的妓女。</span>作为${his}的主人，你的名声<span class="reputation inc">也有所提升。</span>`);
				slave.prestige = 1;
				slave.prestigeDesc = "$He 是自由之城中著名的妓女，价格昂贵。";
				addTrinket(`famous whore`, {
					name: slave.slaveName,
					id: slave.ID
				});
			} else {
				r.push(`You buy media coverage of ${him}, 投资一场广告宣传活动，甚至安排有影响力且品味出众的人士品尝并评价 ${his} many delights. Unfortunately, popularity remains an art, not a science; though you do your best, the public mind's fancy eludes your grasp. As ${his} owner, your reputation has <span class="green">increased,</span> but in a week ${he}'ll be forgotten.`);
			}
			App.Events.addParagraph(frag, r);
			return frag;
		}

		/** @returns {DocumentFragment} */
		function investBig() {
			const frag = new DocumentFragment();
			let r = [];
			cashX(-cashBig, "event", slave);
			repX(1000, "event", slave);
			if (random(1, 100) > 10) {
				r.push(`你为${him}买下黄金媒体报道，投入巨资进行广告宣传，甚至安排极具影响力且品味高雅的人士来品尝并评价${his}的诸多妙处。你的努力取得了成功。${His}目前极高的热度会随着时间消退，但你已经为${him}安排了一个永久的位置，使其成为<span class="green">臭名昭著且极受欢迎的妓女。</span>作为${his}的主人，你的名声<span class="green">也有所提升。</span>`);
				slave.prestige = 1;
				slave.prestigeDesc = "$He 是自由之城中著名的妓女，价格昂贵。";
				addTrinket(`famous whore`, {
					name: slave.slaveName,
					id: slave.ID
				});
			} else {
				r.push(`You buy prime media coverage of ${him}, 投入巨资开展一场盛大的广告宣传，甚至安排极具影响力且品味高雅的人士前来品尝并撰写评价 ${his} many delights. Unfortunately, popularity remains an art, not a science; though you do your best, the public mind's fancy eludes your grasp. As ${his} owner, your reputation has <span class="green">increased,</span> but in a week ${he}'ll be forgotten.`);
			}
			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
