// cSpell:ignore mhhh

App.Events.RETSSimpleAssault = class RETSSimpleAssault extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.universalRulesConsent === 0
		];
	}

	actorPrerequisites() {
		return [
			[ // event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				s => s.rules.release.slaves !== 0,
				hasAnyArms,
				canStand,
				canTalk,
				canPenetrate,
				s => s.devotion > 50
			],
			[ // and her sub
				s => s.fetish !== Fetish.MINDBROKEN,
				canStand,
				canTalk,
				isSlaveAvailable,
				s => s.relationship <= 2 || s.relationshipTarget !== this.actors[0],
				s => (canDoAnal(s) && s.anus !== 0) || (canDoVaginal(s) && s.vagina !== 0),
				s => s.devotion < 20,
				s => s.belly < 2000,
				s => s.skill.combat <= 30,
				s => s.muscles <= 30
			]
		];
	}

	execute(node) {
		const [domSlave, subSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, his, him, himself
		} = getPronouns(domSlave);
		const {
			He2, he2, His2, his2, him2
		} = getPronouns(subSlave).appendSuffix("2");
		const {say, title: Master} = getEnunciation(domSlave);
		const {title: Master2} = getEnunciation(subSlave);
		const desc = SlaveTitle(domSlave);
		const PC = V.PC;

		const vaginal = subSlave.vagina !== 0 && canDoVaginal(subSlave);

		App.Events.drawEventArt(node, [domSlave, subSlave], ["no clothing", subSlave.clothes]);

		let t = [];

		t.push(`你转过一个拐角，差点绊到`);
		t.push(App.UI.DOM.combineNodes(contextualIntro(V.PC, domSlave, true), "."));
		t.push(`${He} 骑在另一个奴隶身上，不停地耸动；${his}`);
		if (domSlave.butt > 8) {
			t.push(`巨大的、赤裸的屁股淫荡地摇晃`);
		} else if (domSlave.anus > 2) {
			t.push(`松垮的屁眼淫荡地眨动`);
		} else if (domSlave.muscles > 30) {
			t.push(`肌肉发达的臀部有力地绷紧`);
		} else if (domSlave.butt > 3) {
			t.push(`大屁股卖力地抽送`);
		} else {
			t.push(`可爱的小屁股俏皮地绷紧`);
		}
		t.push(`当${he}推挤时。你几乎看不到奴隶的${vaginal ? `lying on ${his2} back` : "面朝下"} 在 ${domSlave.slaveName} 身下，但你认出 ${him2} 是`);
		t.push(contextualIntro(domSlave, subSlave, true));
		t.push(`${his2} 抽泣着。${He2} 略微挣扎了一下，但 ${domSlave.slaveName} 用 ${his2} ${hasBothArms(subSlave) ? "wrists" : "wrist"} 把 ${him2} 按在地板上，${domSlave.slaveName} 正迅速用强暴磨去 ${SlaveTitle(subSlave)} 的反抗。`);
		App.Events.addParagraph(node, t);
		t = [];

		t.push(`${domSlave.slaveName} 察觉到你出现在 ${him} 的上方和身后，便把 ${his} ${domSlave.hColor} 头扭过来，转向 ${canSee(domSlave) ? `see who it is. ${He} sees that it's you` : `discern who it is. ${He} realizes that it's you`}, and greets you cheerfully. "${Spoken(domSlave, `Hi, ${Master}`)}," ${he} trills.`);
		if (domSlave.fetishKnown && domSlave.fetish === "sadist") {
			t.push(`"${Spoken(domSlave, `This is so awesome`)}," the sadistic ${desc} gushes. "${Spoken(domSlave, `The crying, the struggling. Thank you for letting us do this`)}."`);
		} else if (domSlave.fetishKnown && domSlave.fetish === "dom") {
			t.push(`"${Spoken(domSlave, `她的哭声几乎让我感到愧疚，但操一个婊子感觉真是太爽、太爽了`)}," the dominant ${desc} admits conversationally.`);
		} else if (domSlave.fetishKnown && domSlave.fetish === "pregnancy" && vaginal && canImpreg(subSlave, domSlave, !fertKnown(subSlave))) {
			t.push(`"${Spoken(domSlave, `I couldn't help myself`)}," the ${desc} admits. "${Spoken(domSlave, `${He2}'d look so pretty with a pregnant belly and I just couldn'忍不住给了 ${him2} 一下。${He2} 想说 ${he2} 不't want to be a mother, so...`)}"`);
		} else if (domSlave.energy > 95) {
			t.push(`"${Spoken(domSlave, `I can't help myself`)}," the nymphomaniac ${desc} admits breathlessly. "${Spoken(domSlave, `谢谢你让我从其他女孩身上拿走我需要的东西`)}."`);
		} else if (domSlave.energy > 60) {
			t.push(`"${Spoken(domSlave, `I couldn't help myself`)}," the ${desc} admits. "${Spoken(domSlave, `I was really, really horny and ${he2} was just, um, there. And ${he2} tried to say no`)}."`);
		} else {
			t.push(`"${Spoken(domSlave, `I know it's not like me`)}," the ${desc} admits. "${Spoken(domSlave, `But I asked ${him2}, like, mostly joking, and ${he2} tried to say no`)}."`);
		}
		App.Events.addParagraph(node, t);
		t = [];

		t.push(`${subSlave.slaveName} ${vaginal ? `looks out from under ${domSlave.slaveName}` : `turns ${his2} head`} and ${canSee(subSlave) ? "looks at" : "faces"} you too. "${Spoken(subSlave, `${Master2}, please`)}," ${he2} begs. "${Spoken(subSlave, `P-please, make ${him} s-stop — mhhh —`)}" ${domSlave.slaveName} shuts ${him2} up by ${vaginal ? `kissing ${his2} unwilling mouth` : `shoving ${his2} face back against the floor`}. 一旦 ${he} has ${subSlave.slaveName} back under control, ${domSlave.slaveName} slows ${his} thrusting, reaches around behind ${himself}, and ${domSlave.vagina !== 0 && canDoVaginal(domSlave) ? `spreads ${his} futa pussy for you` : `拨开一侧臀瓣献给你 ${his} anus. To make the offer extra clear, ${he} starts winking it lewdly`}.`);
		App.Events.addParagraph(node, t);
		t = [];

		t.push(`"${Spoken(domSlave, `Please fuck me while I rape ${him2}, ${Master}`)}," ${domSlave.slaveName} ${say}s in a mockery of ${subSlave.slaveName}'s `);
		if (subSlave.voice > 2) {
			t.push(`high-pitched whining.`);
		} else if (subSlave.voice > 1) {
			t.push(`begging.`);
		} else {
			t.push(`deep-voiced begging.`);
		}
		t.push(`"${Spoken(domSlave, `Ooh, or, please, ${Master}, may I flip ${him2} over? I'd love to feel ${PC.dick ? `your cock inside ${him2} alongside mine` : `that strap-on you use inside ${him2} alongside my cock`}`)}!"`);
		App.Events.addParagraph(node, t);
		t = [];

		t.push(`"${Spoken(subSlave, `Please, no`)}," sobs ${subSlave.slaveName}.`);
		App.Events.addParagraph(node, t);
		t = [];

		App.Events.addResponses(node, [
			((canDoAnal(domSlave) && domSlave.anus !== 0) || (canDoVaginal(domSlave) && domSlave.vagina !== 0)
				? new App.Events.Result("Slide in behind", behind)
				: new App.Events.Result()
			),
			new App.Events.Result("Slide in alongside", alongside),
			new App.Events.Result("Put a stop to it", stop)
		]);

		function behind() {
			t = [];

			t.push(`你命令 ${domSlave.slaveName} to go back to what ${he} was doing. ${He}'对你有点失望're not joining in, but ${he} obeys, pounding the crying ${subSlave.slaveName} without mercy. Then ${domSlave.slaveName} feels the head of ${PC.dick ? "your dick" : "a strap-on"} brush ${his} 臀部。 "哦！" ${he} squeals, <span class="hotpink">pleased ${he} was wrong after all.</span> "${Spoken(domSlave, `Yes, thank you, ${Master}! Fuck me! Fuck me while I rape ${him2}!`)}" Underneath ${him}, ${subSlave.slaveName} cries harder, even though ${domSlave.slaveName} has to stop ${his} thrusting for a moment to let you inside. In fact, you reflect as you hammer ${domSlave.slaveName}'s`);
			if (domSlave.vagina !== 0 && canDoVaginal(domSlave)) {
				if (domSlave.vagina > 2) {
					t.push(`roomy`);
				} else if (domSlave.vagina > 1) {
					t.push(`delectable`);
				} else {
					t.push(`tight little`);
				}
				t.push(`cunt,`);
			} else {
				if (domSlave.anus > 2) {
					t.push(`gaping`);
				} else if (domSlave.anus > 1) {
					t.push(`relaxed`);
				} else {
					t.push(`poor little`);
				}
				t.push(`asspussy,`);
			}
			t.push(`it's a little strange that ${subSlave.slaveName} <span class="gold">seems to think this is worse</span> than just being raped by ${domSlave.slaveName}. After all, having your ${PC.dick ? "turgid cock" : "formidable strap-on"} sliding energetically in and out of ${his} ${domSlave.vagina !== 0 && canDoVaginal(domSlave) ? "womanhood" : "rectum"} is cramping ${domSlave.slaveName}'的风格有点。也许它's that ${subSlave.slaveName} 在下面被压得有点扁。`);

			domSlave.devotion += 4;
			subSlave.trust -= 4;
			if (domSlave.vagina !== 0 && canDoVaginal(domSlave)) {
				seX(domSlave, "vaginal", PC, "penetrative");
				if (canPenetrate(PC)) {
					tryKnockMeUp(domSlave, 5, 0, V.PC);
				}
			} else {
				seX(domSlave, "anal", PC, "penetrative");
				if (canPenetrate(PC)) {
					tryKnockMeUp(domSlave, 5, 1, V.PC);
				}
			}
			if (vaginal) {
				seX(subSlave, "vaginal", domSlave, "penetrative");
				if (canPenetrate(domSlave)) {
					tryKnockMeUp(subSlave, 5, 0, domSlave);
				}
			} else {
				seX(subSlave, "anal", domSlave, "penetrative");
				if (canPenetrate(domSlave)) {
					tryKnockMeUp(subSlave, 5, 1, domSlave);
				}
			}
			return t;
		}

		function alongside() {
			const fit = vaginal ? subSlave.vagina > 2 : subSlave.anus > 2;
			t = [];

			t.push(`你命令 ${domSlave.slaveName} to flip ${subSlave.slaveName} over and let you in too. Just as you expected, ${domSlave.slaveName} responds with a vicious giggle, and ${subSlave.slaveName} cries even harder. "${Spoken(subSlave, `Please!`)}" ${he2} screams. "${Spoken(subSlave, `${Master2}, it'll hurt! Please don't!`)}"`);
			if (fit) {
				t.push(`它'尚不清楚${he2}是什么's so worked up about. ${His2} cavernous ${vaginal ? "cunt" : "asshole"} 应该能毫不费力地容下两根鸡巴。`);
			} else {
				if (domSlave.dick < 5) {
					t.push(`它'尚不清楚${he2}是什么's so worked up about. ${PC.dick ? "You're quite large" : "你使用了一根大号假阳具"}, but ${domSlave.slaveName}'的阴茎大小适中。它's not like ${subSlave.slaveName}'s ${vaginal ? "cunt" : "asshole"} 会永久受损之类的。`);
				} else {
					t.push(`${He2}'s right to be concerned. ${PC.dick ? "You're quite large" : "你使用了一根大号假阳具"}, and ${domSlave.slaveName}'s的阴茎也非常巨大。${subSlave.slaveName}'s ${vaginal ? "cunt" : "asshole"} is in serious peril.`);
				}
			}
			t.push(`${domSlave.slaveName} pulls out, sits ${his} 光着的屁股按在地板上，把挣扎着的 ${subSlave.slaveName} onto ${his} lap, shoving ${his} stiff prick back where it belongs. Then ${domSlave.slaveName} hauls ${subSlave.slaveName}'s legs back, offering you ${his2} already-occupied hole. ${subSlave.vagina !== 0 && vaginal ? `${subSlave.slaveName} has another hole, and ${he2} 泪流满面地恳求您使用它，但徒劳无功。` : ""}`);
			t.push(`You jam yourself inside, enjoying ${subSlave.slaveName}'s ${!fit ? `扭动，以及${his2}被塞得太满的内部带来的极度紧致。当你强行挤进${him2}时，${He2}因疼痛而痉挛` : "wriggling"}. ${domSlave.slaveName} can't thrust much from where ${he} is, and serves mostly to tighten ${subSlave.slaveName} for you, but ${he} ${canSee(domSlave) ? "stares into your eyes lovingly" : "lovingly smiles at you"}. 与您扮演如此对等的性角色绝对 <span class="mediumaquamarine">builds ${his} trust</span> in ${his} role. For ${his2} part, ${subSlave.slaveName} is <span class="gold">thoroughly degraded,</span> ${fit ? "but physically unhurt." : `and <span class="orange">stretched out.</span>`}`);

			domSlave.trust += 4;
			subSlave.trust -= 4;
			if (vaginal) {
				seX(subSlave, "vaginal", domSlave, "penetrative");
				if (canPenetrate(PC)) {
					tryKnockMeUp(domSlave, 5, 0, V.PC);
				}
				if (canPenetrate(domSlave)) {
					tryKnockMeUp(subSlave, 5, 0, domSlave);
				}
			} else {
				seX(subSlave, "anal", domSlave, "penetrative");
				if (canPenetrate(PC)) {
					tryKnockMeUp(domSlave, 5, 1, V.PC);
				}
				if (canPenetrate(domSlave)) {
					tryKnockMeUp(subSlave, 5, 1, domSlave);
				}
			}
			if (!fit) {
				if (vaginal) {
					subSlave.vagina++;
				} else {
					subSlave.anus++;
				}
			}
			return t;
		}

		function stop() {
			t = [];

			t.push(`你命令 ${domSlave.slaveName} to stop raping ${subSlave.slaveName}.
			"${Spoken(domSlave, `Yes, ${Master}`)}," ${he} ${say}s automatically, and gets up, pulling ${his} dick out of ${subSlave.slaveName}'s poor ${vaginal ? "pussy" : "asshole"}. ${domSlave.slaveName} doesn'不明白，而${his}的阴茎在${his}的困惑中迅速变软。${He}以为${he}没'不需要征得同意就能操其他奴隶，而且 ${he} <span class="gold">doubts ${himself}.</span>`);
			App.Events.addParagraph(node, t);
			t = [];

			t.push(`${subSlave.slaveName} gets to ${his2} 双脚也一样，用手按摩 ${his2} outraged hole. "${Spoken(subSlave, `Thank you, ${Master2}, thank you`)}," ${he2} repeats over and over, <span class="mediumaquamarine">weeping with relief.</span>`);
			App.Events.addParagraph(node, t);
			t = [];

			domSlave.trust -= 4;
			subSlave.trust += 4;
			if (vaginal) {
				seX(subSlave, "vaginal", domSlave, "penetrative");
			} else {
				seX(subSlave, "anal", domSlave, "penetrative");
			}
			return t;
		}
	}
};
