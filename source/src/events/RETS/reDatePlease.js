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

		t.push(`"Thank you, ${master}" ${he} ${say}s. ${Spoken(eventSlave, `"我想为……做点什么`)}`);
		t.push(App.UI.DOM.combineNodes(App.UI.DOM.slaveDescriptionDialog(subSlave, Spoken(eventSlave, subSlave.slaveName)), `."`));
		t.push(`You ask if ${he}'s worried about ${his} ${partner} for some reason. "Oh no, ${master}", ${he} answers hurriedly.`);
		t.push(Spoken(eventSlave, `"No, no, that came out wrong. It's just that I love ${him2} 而且我想，你知道的，弄到 ${him2} something or do something special for ${him2}. We don'其实没有我们自己的东西，所以我可以't give ${him2} 一份礼物，而我们在床上已经做了任何一方想做的事，所以我实在想不出什么来。"`));
		t.push(`${He} ${canSee(eventSlave) ? `looks` : `gazes`} at you hopefully.`);

		App.Events.addParagraph(node, t);
		App.Events.addResponses(node, [
			new App.Events.Result("Give them a night off together", nightOff, `This will cost ${cashFormat(500)}`),
			(V.AttendantID !== 0 && ![eventSlave.ID, subSlave.ID].includes(V.AttendantID))
				? new App.Events.Result("让他们一起在水疗中心度过一晚", spa, `This will cost ${cashFormat(500)}`)
				: new App.Events.Result(),
			new App.Events.Result("Trust them with a night out", nightOut, `This will cost ${cashFormat(1000)}`),
		]);


		function nightOff() {
			$(artDiv).empty();
			App.Events.drawEventArt(artDiv, [eventSlave, subSlave]);
			t = [];

			t.push(`Rather than answering ${him} directly, you tell ${V.assistant.name} to clear ${eventSlave.slaveName}'s and ${subSlave.slaveName}'s 的晚间日程安排。 ${He} ${canSee(eventSlave) ? `looks` : `smiles`} 充满期待地看向你，但当你没有给出回应时，它感到困惑 ${him} any further orders. "呃，谢谢你，${master}" ${he} asks hesitantly.`);
			t.push(Spoken(eventSlave, `"但是，我不明白。我们打算怎么办？"`));
			t.push(`Whatever you want, you tell ${him}. ${He} furrows ${his} 眉头紧锁，神情忧虑，仿佛这个概念对它来说有些陌生 ${him}. After some thought, ${he} brightens and asks if ${he} can go tell ${his} ${partner}. ${He} can, you respond, and the slave bounces over to give you a kiss before running out. It costs you a small sum in upkeep and other trifles to cover an unexpected unavailability of both slaves, but they deserve it. Their busy lives mean that their shifts rarely align exactly, and this is more time than they'很久以来我们一起度过的。这不是't particularly exciting, but they enjoy themselves. They eat a meal in the kitchen together, watch the sunset from one of the penthouse balconies, make love out there, share a long shower, and then go to bed, spending the rest of the night cuddling and chatting quietly. The next morning, they come to see you hand in hand, and <span class="devotion inc">thank you in unison.</span> As they leave, ${eventSlave.slaveName} looks back over ${his} shoulder at you, and mouths '那太完美了，${getWrittenTitle(eventSlave)}！'`);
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

			t.push(`Rather than answering ${him} directly, you tell ${V.assistant.name} to clear ${eventSlave.slaveName}'的与${subSlave.slaveName}'晚上的日程安排，然后联系 ${S.Attendant.slaveName}, 你的水疗中心侍从，指示其 ${him3} 期待两名奴隶共度一段优质时光。 ${S.Attendant.slaveName}, of course, is all for it (${Spoken(S.Attendant, `“交给我吧，${getWrittenTitle(S.Attendant)}！”`)}). ${He3} 一小时后，在蒸汽弥漫的水疗中心入口迎接这对奴隶，以慈母般的姿态照管她们，让她们脱衣放松。`);
			App.Events.addParagraph(frag, t);
			t = [];
			t.push(`It costs you a small sum in upkeep and other trifles to cover an unexpected unavailability of both slaves, but they deserve it, and your Attendant does not disappoint. After the slaves have soaked in the main pool for a while, ${he3} gives them a series of mud packs, hot rock massages, and skin treatments, always setting them up right next to each other. They chat a bit at first, but soon relax into companionable silence, ${hasAnyArms(eventSlave) && hasAnyArms(subSlave) ? "手牵着手，享受着" : "并排享受"} the pampering.`);
			if (S.Attendant.lactation > 0) {
				t.push(`${S.Attendant.slaveName} 命人把她们的晚餐送下来，还额外配上了 ${S.Attendant.milkFlavor === "none" ? `` : `${S.Attendant.milkFlavor}味的 `}milk drunk fresh from ${his3} own nipples.`);
			}
			t.push(`This being your penthouse, ${his3} 服务在深夜变得相当情色，因为侍从施展出浑身解数 ${his3} talents in choosing positions that emphasize ${eventSlave.slaveName} and ${subSlave.slaveName} 彼此亲近，考虑到……这绝非易事`);
			if (S.Attendant.bellyPreg >= 10000 && eventSlave.bellyPreg >= 10000 && subSlave.bellyPreg >= 10000) {
				t.push(`that they are all heavily pregnant,`);
			} else if (S.Attendant.belly >= 10000 && eventSlave.belly >= 10000 && subSlave.belly >= 10000) {
				t.push(`how big everyone's bellies are,`);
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
			App.Events.drawEventArt(artDiv, [eventSlave, subSlave], "conservative clothing");
			const frag = document.createDocumentFragment();
			t = [];
			t.push(`Rather than answering ${him} directly, you tell ${V.assistant.name} to clear ${eventSlave.slaveName}'的与${subSlave.slaveName}'s 的晚间日程安排。 ${He} 满怀期待与喜悦地看着你，但这与……相比根本不算什么 ${his} gratitude when you tell ${him} that you'会为他们安排一个约会之夜。值得信任的奴隶经常在你的生态建筑中无人陪同地出现，还有几家场所专门接待希望带奴隶外出、甚至让奴隶独自外出的奴隶主。你告诉 ${him} 你've made a reservation for ${him} and ${his} ${partner} at one of the less formal places, an ethnic restaurant that manages to add spice to liquid slave nutrition without ruining its good qualities. They're to spend the night out, and can wear what they like. ${He} hurries off to collect ${his} ${girl2} 一边穿好衣服，一边还想继续向你道谢， ${his} 往外走时，差点撞上门框， ${he} goes.`);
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
