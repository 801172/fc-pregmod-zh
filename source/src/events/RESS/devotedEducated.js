App.Events.RESSDevotedEducated = class RESSDevotedEducated extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [];
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				s => (canWalk(s) || (canMove(s) && s.rules.mobility === "permissive")),
				hasAnyArms,
				canTalk,
				s => s.devotion > 50,
				s => s.intelligence + s.intelligenceImplant > 50,
				s => s.intelligenceImplant >= 15,
				s => s.accent < 4
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, his, him, himself
		} = getPronouns(eventSlave);
		const {say, title: Master} = getEnunciation(eventSlave);
		const desc = SlaveTitle(eventSlave);
		const PC = V.PC;

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		let t = [];

		t.push(App.UI.DOM.slaveDescriptionDialog(eventSlave));
		t.push(`来到你面前接受例行检查。这位${desc}是受过良好教育且顺从的奴隶。尽管${he}尽心尽力地履行${his}职责，并已竭尽${his}所能，但奴隶生活并不特别有利于发挥个人的脑力。你恰好在顶层公寓的走廊里遇见了${eventSlave.slaveName}，${he}便借此机会无言地示意${he}希望引起你的注意。`);
		if (canTalk(eventSlave)) {
			t.push(`"${Master}," ${he} ${say}s. "${Spoken(eventSlave, `I really enjoy my role as your slave, but I just don't feel like my new life stimulates me.`)}" ${He} blushes prettily at ${his} choice of words before continuing, "${Spoken(eventSlave, `Stimulate my mind, I mean.`)}"`);
		} else {
			t.push(`${He} 用手势请求你的原谅，并解释说虽然 ${he} enjoys life as your slave, ${he} doesn't feel like ${his} new role in your arcology allows ${him} to stimulate ${his} mind as often as it does ${his} 身体。`);
		}
		App.Events.addParagraph(node, t);
		t = [];

		App.Events.addResponses(node, [
			new App.Events.Result(`Have a conversation with ${him}`, conversation),
			canDoAnal(eventSlave) || canDoVaginal(eventSlave)
				? new App.Events.Result(`Stimulate ${his} mind and body`, stimulate, virginityCheck())
				: new App.Events.Result(),
			FutureSocieties.isActive('FSDegradationist')
				? new App.Events.Result(`A public blowbang will show ${him} 堕落派的生态建筑对“受过教育的”奴隶的看法`, blowbang)
				: new App.Events.Result(),
			FutureSocieties.isActive('FSPaternalist')
				? new App.Events.Result(`Allow ${him} 去旁听父权主义奴隶学校的几门高级课程`, schooling)
				: new App.Events.Result()
		]);

		function conversation() {
			t = [];

			t.push(`你在走廊里与 ${eventSlave.slaveName} and enjoy a brief but verbose discussion. It's clear ${he} 已经有一阵子没机会进行任何有意义的交谈了，所以 ${he} relishes the opportunity energetically.`);
			App.Events.addParagraph(node, t);
			t = [];

			t.push(`尽管你们两人只涉及了寥寥几个深奥的话题，但到你离开时 ${him} to tend to other matters, ${eventSlave.slaveName} is beaming happily as ${he} continues on to ${his} duties for the day. ${He} <span class="mediumaquamarine">trusts you more</span> 为抽出时间与 ${him} intellectually.`);
			App.Events.addParagraph(node, t);
			t = [];

			eventSlave.trust += 4;
			return t;
		}

		function stimulate() {
			t = [];

			t.push(`你找到一个舒适的座位坐下 ${PC.dick === 0 ? "and don a strap-on" : ""} as ${he} seats ${his}`);
			if (eventSlave.butt < 2) {
				t.push(`narrow`);
			} else if (eventSlave.butt < 5) {
				t.push(`average`);
			} else if (eventSlave.butt < 8) {
				t.push(`plump`);
			} else if (eventSlave.butt < 12) {
				t.push(`impressive`);
			} else {
				t.push(`mind-blowing`);
			}
			t.push(`ass on your ${PC.dick === 0 ? "strap-on" : "dick"} and rides you. While your cock plumbs the depths of ${his} ${canDoVaginal(eventSlave) ? "pussy" : "butt"}, 你们两人就若干诡辩话题展开随意辩论。`);
			App.Events.addParagraph(node, t);
			t = [];

			t.push(`At the crux of one of ${his} 结束争论，来自长时间的强烈快感 ${canDoVaginal(eventSlave) ? "fucking" : "buttfucking"} pushes ${him} 冲过边缘进入高潮，使那抽送失去了 ${his} 为其曾经拥有的任何庄重所作的辩护。 ${He} 不过似乎并不介意，反而选择缠上 ${his} remarks by <span class="hotpink">blowing you a kiss.</span>`);
			if (canDoVaginal(eventSlave)) {
				t.push(VCheck.Vaginal(eventSlave, 1));
			} else {
				t.push(VCheck.Anal(eventSlave, 1));
			}
			App.Events.addParagraph(node, t);
			t = [];

			eventSlave.devotion += 4;
			return t;
		}

		function blowbang() {
			t = [];

			t.push(`你告诉 ${him} ${he}'会被操嘴直到 ${he} 要么放下因……而自视特殊的念头 ${his} education or until all ${his} learning is fucked out of ${his} head. You drag the protesting ${eventSlave.slaveName} out into a public plaza, restrain ${him} in stocks so that ${his} 嘴巴可供使用，并告知聚集的市民们，这个奴隶自以为 ${himself} 凭着一身花哨的“教育”，就不只是个泄欲的洞'.`);
			App.Events.addParagraph(node, t);
			t = [];

			t.push(`当晚些时候你回来时，便再清楚不过地看出你的市民们 ${eventSlave.slaveName} 就奴隶在……中的地位上了一堂严厉的课 ${V.arcologies[0].name}. ${eventSlave.slaveName} has certainly <span class="green">学会了不再对任何自命不凡的想法抱有 ${his} education in ${his} 头部。</span> ${He} did, however, <span class="health dec">have quite a rough time</span> sucking all those dicks${eventSlave.skill.oral <= 30 ? `, though ${he} did learn about sucking dick, so ${he} can't claim enslavement isn't educational. ${slaveSkillIncrease('oral', eventSlave, 10)}` : "."} And last of all, you and ${eventSlave.slaveName} did make <span class="green">quite a good impression</span> 不过今天，尽管原因大相径庭。`);
			App.Events.addParagraph(node, t);
			t = [];

			seX(eventSlave, "oral", "public", "penetrative", jsRandom(65, 80));
			repX(500, "event", eventSlave);
			healthDamage(eventSlave, 10);
			return t;
		}

		function schooling() {
			t = [];

			t.push(`你告诉 ${him} 请一天假去旁听课程，地点在 ${V.arcologies[0].name}'最著名的父权主义奴隶学校。 ${eventSlave.slaveName} 被你的话语惊得陷入恍惚，随后跑上前紧紧 ${his} ${hasBothArms(eventSlave) ? "arms" : "arm"} around you in a tight hug. When ${he} eventually untangles ${himself} from you, ${he} races off to get ready for ${his} day of intellectualism while you direct ${V.assistant.name} 做出必要的安排。`);
			App.Events.addParagraph(node, t);
			t = [];

			t.push(`当 ${eventSlave.slaveName} returns, ${he} looks exhausted but happier than you'你见过的最……的 ${him}。看来 ${he} 从 ${V.arcologies[0].name} 中获益匪浅's 的父权主义制度，并且已发展到 <span class="mediumaquamarine">trust you more</span> while also <span class="hotpink">deepening ${his} acceptance of slavery.</span>`);
			App.Events.addParagraph(node, t);
			t = [];

			eventSlave.trust += 4;
			eventSlave.devotion += 4;
			return t;
		}

		function virginityCheck() {
			if (canDoVaginal(eventSlave) && eventSlave.vagina === 0) {
				return `This option will take ${his} virginity`;
			} else if (canDoAnal(eventSlave) && eventSlave.anus === 0) {
				return `This option will take ${his} anal virginity`;
			}
		}
	}
};
