App.Events.RETSDatePlease = class RETSDatePlease extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [];
	}

	actorPrerequisites() {
		return [
			[ // event slave/domslave
				s => s.fetish !== Fetish.MINDBROKEN,
				canTalk,
				canWalk,
				canHear,
				s => s.assignment !== Job.QUARTER,
				s => s.relationship > 3,
				s => s.devotion > 50,
				s => s.trust > 50,
				s => s.rules.speech !== "restrictive",
			],
			[ // and subslave
				s => s.ID === getSlave(this.actors[0]).relationshipTarget, // relationshipTarget of event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				isSlaveAvailable,
				canMove,
				canTalk,
				s => s.devotion > 20,
			]
		];
	}

	execute(node) {
		const [eventSlave, subSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, his, him, girl
		} = getPronouns(eventSlave);
		const {say, title: master} = getEnunciation(eventSlave);
		const {him2, girl2, wife2} = getPronouns(subSlave).appendSuffix("2");

		let artDiv = document.createElement("div"); // named container so we can replace it later
		App.Events.drawEventArt(artDiv, eventSlave, "no clothing");
		node.appendChild(artDiv);

		const partner = (eventSlave.relationship >= 5) ? `${wife2}` : `${girl2}friend`;
		const pitch = (eventSlave.voice > 2) ? "high" : (eventSlave.voice > 1 ? "feminine" : "deep"); // When true male slaves are implemented, split "deep" into husky and masculine?

		let t = [];

		t.push(`在你完成每周检查之后`);
		t.push(App.UI.DOM.combineNodes(contextualIntro(V.PC, eventSlave, true), `，${SlaveTitle(eventSlave)} 问 ${he} 能否请求一个恩惠。听起来虽荒谬，${he} 却正是这么做的，用 ${his} ${pitch} 的声音说：“${master}，我能请求一个恩惠吗？”`));
		t.push(`你花了一点时间打量 ${him}，${He} 就站在你书桌前。${He} 对你很忠诚，愿意为了取悦你而取悦你，而不是为了避免惩罚或让 ${his} 自己的生活更轻松。而且 ${he} 非常信任你，确信 ${he} 能毫无畏惧地说出这种古怪的话。于是，你听 ${him} 把话说完。`);
		App.Events.addParagraph(node, t);
		t = [];

		t.push(`"谢谢， ${master}" ${he} ${say}s. ${Spoken(eventSlave, `"我想为……做点什么`)}`);
		t.push(App.UI.DOM.combineNodes(App.UI.DOM.slaveDescriptionDialog(subSlave, Spoken(eventSlave, subSlave.slaveName)), `."`));
		t.push(`你问${he}是否因为某种原因担心${his}的${partner}。"哦不，${master}，"${he}急忙回答。`);
		t.push(Spoken(eventSlave, `"不，不，我说错了。我只是非常爱 ${him2} 而且我想，你知道的，弄到 ${him2} 某样东西，或者为 ${him2} 做点特别的事。我们其实没有自己的东西，所以我不能给 ${him2} 一份礼物，而我们在床上已经做了任何一方想做的事，所以我实在想不出什么来。"`));
		t.push(`${He} ${canSee(eventSlave) ? `looks` : `gazes`} at you hopefully.`);

		App.Events.addParagraph(node, t);
		App.Events.addResponses(node, [
			new App.Events.Result("给他们一晚共处的假期", nightOff, `这将花费${cashFormat(500)}`),
			(V.AttendantID !== 0 && ![eventSlave.ID, subSlave.ID].includes(V.AttendantID))
				? new App.Events.Result("让他们一起在水疗中心度过一晚", spa, `这将花费${cashFormat(500)}`)
				: new App.Events.Result(),
			new App.Events.Result("放心让他们外出过夜", nightOut, `这将花费${cashFormat(1000)}`),
		]);


		function nightOff() {
			$(artDiv).empty();
			App.Events.drawEventArt(artDiv, [eventSlave, subSlave]);
			t = [];

			t.push(`与其直接回答 ${him}，你告诉 ${V.assistant.name}去清理 ${eventSlave.slaveName}'s 和 ${subSlave.slaveName}'s 的晚间日程安排。 ${He} ${canSee(eventSlave) ? `looks` : `smiles`} 充满期待地看向你，但当你没有给出回应时，它感到困惑 ${him} any further orders. "呃，谢谢你，${master}" ${he} asks hesitantly.`);
			t.push(Spoken(eventSlave, `"但是，我不明白。我们打算怎么办？"`));
			t.push(`无论你想做什么，你都告诉${him}。${He}皱起${his}眉头紧锁，神情忧虑，仿佛这个概念对它来说有些陌生${him}。经过一番思考，${he}神情开朗起来，问${he}是否可以去告诉${his}${partner}。${He}可以，你回答，奴隶立刻蹦跳着过来亲吻你，然后跑出去了。你不得不花费一小笔费用用于维持开支和其他琐事，以弥补两名奴隶意外无法同时出现的情况，但这一切都是值得的。他们忙碌的生活意味着他们的工作时间很少完全一致，而这次是他们很久以来一起度过的时光。这并不特别令人兴奋，但他们玩得很开心。他们在厨房里一起吃了一顿饭，从其中一个顶层公寓的阳台上看日落，在那里做爱，一起洗了一个长时间的澡，然后去睡觉，整晚都依偎在一起轻声聊天。第二天早上，他们手牵手来到你面前，<span class="devotion inc">齐声感谢你。</span> 当他们离开时，${eventSlave.slaveName}回头看向${his}肩膀处的你，然后比划出‘那太完美了，${getWrittenTitle(eventSlave)}！’`);
			cashX(-500, "event", eventSlave);
			if (canPenetrate(eventSlave)) {
				SimpleSexAct.Slaves(subSlave, eventSlave);
			} else if (canPenetrate(subSlave)) {
				SimpleSexAct.Slaves(eventSlave, subSlave);
			} else {
				SimpleSexAct.Slaves(subSlave, eventSlave);
			}
			subSlave.devotion += 2;
			eventSlave.devotion += 2;
			return t;
		}

		function spa() {
			$(artDiv).empty();
			App.Events.drawEventArt(artDiv, [eventSlave, subSlave], "no clothing");
			const {He3, he3, his3, him3} = getPronouns(S.Attendant).appendSuffix("3");
			const frag = document.createDocumentFragment();
			t = [];

			t.push(`你没有直接回答${him}，而是告诉${V.assistant.name}去清理${eventSlave.slaveName}’与${subSlave.slaveName}’晚上的日程安排，然后联系${S.Attendant.slaveName}，你的水疗中心侍从，指示其${him3}期待两名奴隶共度一段优质时光。${S.Attendant.slaveName}，当然，对此非常赞同(${Spoken(S.Attendant, `“交给我吧，${getWrittenTitle(S.Attendant)}！”`)}). ${He3} 一小时后，在蒸汽弥漫的水疗中心入口迎接这对奴隶，以慈母般的姿态照管她们，让她们脱衣放松。`);
			App.Events.addParagraph(frag, t);
			t = [];
			t.push(`你花费了一小笔费用用于维护和其他琐事，以弥补两名奴隶意外无法到场的情况，但他们是值得的，而你的侍从也没有令你失望。在奴隶们在主池中泡了一段时间后，${he3}给他们一系列的泥浆面膜、热石按摩和皮肤护理，总是把他们安排在彼此旁边。他们一开始聊了一会儿，但很快便放松下来，进入了友好的沉默，${hasAnyArms(eventSlave) && hasAnyArms(subSlave) ? "holding hands and enjoying" : "并排享受"}享受着 pampering。`);
			if (S.Attendant.lactation > 0) {
				t.push(`${S.Attendant.slaveName}命人把她们的晚餐送下来，还额外配上了${S.Attendant.milkFlavor === "none" ? `` : `${S.Attendant.milkFlavor}味的 `}milk drunk fresh from ${his3} 自己的乳头。`);
			}
			t.push(`这是你的顶层公寓，${his3} 的服务在深夜变得相当情色，因为侍从使出浑身解数 ${his3} talents in choosing positions that emphasize ${eventSlave.slaveName} and ${subSlave.slaveName} 彼此亲近，考虑到……这绝非易事`);
			if (S.Attendant.bellyPreg >= 10000 && eventSlave.bellyPreg >= 10000 && subSlave.bellyPreg >= 10000) {
				t.push(`她们全都大着肚子，`);
			} else if (S.Attendant.belly >= 10000 && eventSlave.belly >= 10000 && subSlave.belly >= 10000) {
				t.push(`每个人的肚子有多大，`);
			}
			t.push(`as they share ${S.Attendant.slaveName}'s body. Much later, the Attendant sends you a brief message relaying their <span class="devotion inc">heartfelt thanks,</span> which ${he3}'把它传给你是因为他们're asleep together.`);
			SimpleSexAct.Slaves(S.Attendant, eventSlave);
			SimpleSexAct.Slaves(S.Attendant, subSlave);
			SimpleSexAct.Slaves(subSlave, eventSlave);
			SimpleSexAct.Slaves(eventSlave, subSlave);
			cashX(-500, "event", eventSlave);
			subSlave.devotion += 3;
			eventSlave.devotion += 3;
			App.Events.addParagraph(frag, t);
			return frag;
		}

		function nightOut() {
			$(artDiv).empty();
			App.Events.drawEventArt(artDiv, [eventSlave, subSlave], "保守服装");
			const frag = document.createDocumentFragment();
			t = [];
			t.push(`Rather than answering ${him} directly, you tell ${V.assistant.name} to clear ${eventSlave.slaveName}'的与${subSlave.slaveName}'s 的晚间日程安排。 ${He} 满怀期待与喜悦地看着你，但这与……相比根本不算什么 ${his} 表达感谢时 ${him} that you'会为他们安排一个约会之夜。值得信任的奴隶经常在你的生态建筑中无人陪同地出现，还有几家场所专门接待希望带奴隶外出、甚至让奴隶独自外出的奴隶主。你告诉 ${him} 你've made a reservation for ${him} and ${his} ${partner}在一些不太正式的地方，比如一家民族风味餐厅，他们设法在液体奴隶营养液中加入香料，而又不破坏其原有的优点。他们将在这里过夜，可以随意穿着。${He} 匆忙离开去收集 ${his} ${girl2} 一边穿好衣服，一边还想继续向你道谢， ${his} 往外走时，差点撞上门框， ${he} goes.`);
			App.Events.addParagraph(frag, t);
			t = [];

			t.push(`自从 ${he} trusts you, they dress very daringly for slaves. That is, they dress about as conservatively as slaves can dress, in comfortable pants and soft sweaters whose high collars they roll down to keep their collars visible. Any hesitations citizens who see them might have are banished by their obvious love for each other, and their total lack of shame about having it seen. Indeed, as the night wears on they attract more than a few <span class="reputation inc">admiring glances</span> 来自那些羡慕你能得到这对 ${girl === girl2 ? `${girl}s` : `slaves`} occupying one side of the corner booth. After all, they'd rather lean against each other than look at each other from across a table. The next day, they both come to you individually and <span class="trust inc">thank you almost gravely,</span> 十分清楚你对他们寄予的信任。`);
			cashX(-1000, "event", eventSlave);
			repX(500, "event", eventSlave);
			subSlave.trust += 2;
			eventSlave.trust += 2;
			App.Events.addParagraph(frag, t);
			return frag;
		}
	}
};
