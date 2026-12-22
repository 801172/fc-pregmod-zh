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
			t.push(`${He} 用手势请求你的原谅，并解释说虽然 ${he}享受作为你的奴隶的生活，${he}不觉得${his}在你的弧形城市中的新角色允许${him}去刺激${his} 与它通常所做的那样 ${his} 身体。`);
		}
		App.Events.addParagraph(node, t);
		t = [];

		App.Events.addResponses(node, [
			new App.Events.Result(`与${him}交谈`, conversation),
			canDoAnal(eventSlave) || canDoVaginal(eventSlave)
				? new App.Events.Result(`刺激${his}的身心`, stimulate, virginityCheck())
				: new App.Events.Result(),
			FutureSocieties.isActive('FSDegradationist')
				? new App.Events.Result(`公共的blowbang将展示${him}堕落派的生态建筑对“受过教育的”奴隶的看法`, blowbang)
				: new App.Events.Result(),
			FutureSocieties.isActive('FSPaternalist')
				? new App.Events.Result(`允许${him}去旁听父权主义奴隶学校的几门高级课程`, schooling)
				: new App.Events.Result()
		]);

		function conversation() {
			t = [];

			t.push(`你在走廊里与${eventSlave.slaveName}并享受了一段简短但冗长的讨论。很明显${he}已经有一阵子没机会进行任何有意义的交谈了，所以${he}热情地抓住了这个机会。`);
			App.Events.addParagraph(node, t);
			t = [];

			t.push(`尽管你们两人只涉及了寥寥几个深奥的话题，但到你离开时${him}去处理其他事情，${eventSlave.slaveName}开心地微笑着，${he}继续去完成${his}当天的职责。${He} <span class="mediumaquamarine">trusts you more</span>为抽出时间与${him}进行智力交流。`);
			App.Events.addParagraph(node, t);
			t = [];

			eventSlave.trust += 4;
			return t;
		}

		function stimulate() {
			t = [];

			t.push(`你找到一个舒适的座位坐下 ${PC.dick === 0 ? "and don a strap-on" : ""} as ${he} 个座位 ${his}`);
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
			t.push(`屁股在你的 ${PC.dick === 0 ? "strap-on" : "dick"} 和你做爱。当你的阴茎深入 ${his} ${canDoVaginal(eventSlave) ? "pussy" : "butt"}, 你们两人就若干诡辩话题展开随意辩论。`);
			App.Events.addParagraph(node, t);
			t = [];

			t.push(`在其中一个的中心 ${his} 结束争论，来自长时间的强烈快感 ${canDoVaginal(eventSlave) ? "fucking" : "buttfucking"} 推动 ${him} 冲过边缘进入高潮，使那抽送失去了 ${his} 为其曾经拥有的任何庄重所作的辩护。 ${He} 不过似乎并不介意，反而选择缠上 ${his} <span class="hotpink"> 向你飞吻的评论。</span>`);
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

			t.push(`你告诉 ${him} ${he}'会被操嘴直到 ${he} 要么放下因……而自视特殊的念头 ${his} 教育或直到全部 ${his} 学习被彻底毁掉 ${his} 头。你拖着抗议的 ${eventSlave.slaveName} 拖到公共广场，将其束缚 ${him} 在 stocks 中，以便 ${his} 嘴巴可供使用，并告知聚集的市民们，这个奴隶自以为 ${himself} 凭着一身花哨的“教育”，就不只是个泄欲的洞'.`);
			App.Events.addParagraph(node, t);
			t = [];

			t.push(`当晚些时候你回来时，便再清楚不过地看出你的市民们 ${eventSlave.slaveName} 就奴隶在……中的地位上了一堂严厉的课 ${V.arcologies[0].name}. ${eventSlave.slaveName} 一定 <span class="green">学会了不再对任何自命不凡的想法抱有 ${his} 教育在 ${his} 头部。</span> ${He}不过，<span class="health dec">确实经历了一段非常艰难的时光</span>，不得不去舔那么多屁股${eventSlave.skill.oral <= 30 ? `, though ${he} did learn about sucking dick, so ${he} can't声称被奴役不是't educational. ${slaveSkillIncrease('oral', eventSlave, 10)}` : "."} And last of all, you and ${eventSlave.slaveName} did make <span class="green">quite a good impression</span> 不过今天，尽管原因大相径庭。`);
			App.Events.addParagraph(node, t);
			t = [];

			seX(eventSlave, "oral", "public", "penetrative", jsRandom(65, 80));
			repX(500, "event", eventSlave);
			healthDamage(eventSlave, 10);
			return t;
		}

		function schooling() {
			t = [];

			t.push(`你告诉 ${him} 请一天假去旁听课程，地点在 ${V.arcologies[0].name}'最著名的父权主义奴隶学校。 ${eventSlave.slaveName} 被你的话语惊得陷入恍惚，随后跑上前紧紧 ${his} ${hasBothArms(eventSlave) ? "arms" : "arm"} 抱住你，紧紧地。当 ${he} 最终解开 ${himself} from you, ${he} races off to get ready for ${his} 知识日，而你指挥 ${V.assistant.name} 做出必要的安排。`);
			App.Events.addParagraph(node, t);
			t = [];

			t.push(`当 ${eventSlave.slaveName} 返回， ${he} 看起来筋疲力尽但比你见过的最……的 ${him}。看来 ${he} 从 ${V.arcologies[0].name} 中获益匪浅's 的父权主义制度，并且已发展到 <span class="mediumaquamarine">trust you more</span> while also <span class="hotpink">deepening ${his}接受奴隶制。</span>`);
			App.Events.addParagraph(node, t);
			t = [];

			eventSlave.trust += 4;
			eventSlave.devotion += 4;
			return t;
		}

		function virginityCheck() {
			if (canDoVaginal(eventSlave) && eventSlave.vagina === 0) {
				return `此选项会夺走 ${his} 的童贞`;
			} else if (canDoAnal(eventSlave) && eventSlave.anus === 0) {
				return `此选项会夺走 ${his} 的后庭童贞`;
			}
		}
	}
};
