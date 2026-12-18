App.Events.RELegendaryEntertainer = class RELegendaryEntertainer extends App.Events.BaseEvent {
	actorPrerequisites() {
		return [[
			(s) => s.fetish !== Fetish.MINDBROKEN,
			hasAnyArms,
			canWalk,
			canTalk,
			(s) => s.devotion > 50,
			(s) => s.trust > 50,
			(s) => s.prestige === 0,
			(s) => s.skill.entertainment >= 100,
			(s) => (canDoAnal(s) && s.anus > 0) || (canDoVaginal(s) && s.vagina > 0),
			(s) => [Job.CLUB, Job.DJ].includes(s.assignment)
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
			`自由城的时尚圈当然也延伸到了奴隶的身体；只满足于衣服和行为，是旧世界的自以为是。本周，`,
			App.UI.DOM.slaveDescriptionDialog(slave),
			`正流行。一大群围观者和攀附者跟着 ${him} 在俱乐部里转，以至于有机会与 ${his} 共度一小时的体面市民必须挤过人群。`
		);

		App.Events.addParagraph(node, r);
		r = [];

		r.push(`这是一个难得的机会。这样的受欢迎程度和名气今天还在，明天就可能消失。通过在宣传上投入大笔资金，有可能真正让${him}在公众心中确立为一位引人注目的名妓。成功没有保证，但如果你成功了，${his}的价值将大大提升。`);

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
			r.push(`你决定将 ${his} 暂时人气带来的优势限制在一点宣传和一些广告上。你获得了一点 <span class="green">恶名。</span>`);
			repX(1000, "event", slave);
			App.Events.addParagraph(frag, r);
			return frag;
		}

		/** @returns {DocumentFragment} */
		function investSmall() {
			const frag = new DocumentFragment();
			let r = [];
			cashX(-cashSmall, "event", slave);
			repX(1000, "event", slave);
			if (random(1, 100) > 50) {
				r.push(`你购买关于${him}的媒体报道，投资广告宣传，甚至安排有影响力且品味高雅的人士来体验并评价${his}温柔的抚摸。你的努力取得了成功。${His}目前极高的人气终将随时间消退，但你已设法为${him}安排了一个永久地位，使其成为<span class="prestigious">受人尊敬且声名远扬的名妓。</span>作为${his}的主人，你的声誉<span class="reputation inc">也提升了</span>。`);
				if (slave.prestige <= 1) {
					slave.prestige = 1;
					slave.prestigeDesc = "$He 是自由之城中著名的妓女，可以取悦任何人。";
				}
				addTrinket(`famous courtesan`, {
					name: slave.slaveName,
					id: slave.ID
				});
			} else {
				r.push(`You buy media coverage of ${him}, 投资一场广告宣传活动，甚至安排有影响力且品味出众的人士品尝并评价 ${his} gentle caresses. Unfortunately, popularity remains an art, not a science; though you do your best, the public mind's fancy eludes your grasp. As ${his} owner, your reputation has <span class="green">increased,</span> but in a week ${he}'ll be forgotten.`);
			}

			App.Events.addParagraph(frag, r);
			return frag;
		}

		/** @returns {DocumentFragment} */
		function investBig() {
			const frag = new DocumentFragment();
			let r = [];
			cashX(-cashBig, "event", slave);
			if (random(1, 100) > 10) {
				r.push(`你买下了关于${him}的顶级媒体报道，投入巨资展开奢华的广告宣传，甚至安排权势显赫、品味高雅的人士来体验并评价${his}温柔的爱抚。你的努力大获成功。${His}当前极高的人气终将随时间消退，但你已成功为${him}安排了作为<span class="green">受人尊敬且著名的交际花的永久地位。</span>作为${his}所有者，你的声誉<span class="reputation inc">也提升了。</span>`);
				repX(2000, "event", slave);
				if (slave.prestige <= 1) {
					slave.prestige = 1;
					slave.prestigeDesc = "$He 是自由之城中著名的妓女，可以取悦任何人。";
				}
				addTrinket(`famous courtesan`, {
					name: slave.slaveName,
					id: slave.ID
				});
			} else {
				r.push(`You buy prime media coverage of ${him}, 投入巨资开展一场盛大的广告宣传，甚至安排极具影响力且品味高雅的人士前来品尝并撰写评价 ${his} gentle caresses. Unfortunately, popularity remains an art, not a science; though you do your best, the public mind's fancy eludes your grasp. As ${his} owner, your reputation has <span class="reputation">increased,</span> but in a week ${he}'ll be forgotten.`);
				repX(2000, "event", slave);
			}
			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
