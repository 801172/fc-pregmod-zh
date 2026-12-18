App.Events.RETSFucktoyPrefersRelative = class RETSFucktoyPrefersRelative extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.seeIncest > 0,
		];
	}

	actorPrerequisites() {
		return [
			[ // event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				s => s.devotion > 20,
				s => s.relationship > -2, // emotionally bonded and lower always prefer PC
				s => s.devotion < 95, // perfectly devoted prefer PC
				s => [Job.CONCUBINE, Job.MASTERSUITE, Job.FUCKTOY].includes(s.assignment), // is assigned to fuck you
				s => !["either", V.PC.genes].includes(RETSFucktoyPrefersRelative.preferredSex(s)), // but swings the other way
				s => s.energy > 40, // scene assumes horniness...professionals might feel the same way, but you'd never know
				canSee,
				canHear
			],
			[ // and a relative that they prefer over you
				s => s.fetish !== Fetish.MINDBROKEN,
				s => s.genes === RETSFucktoyPrefersRelative.preferredSex(getSlave(this.actors[0])),
				s => areRelated(s, getSlave(this.actors[0])),
				s => s.rivalTarget !== this.actors[0],
				s => (canWalk(s) || (canMove(s) && s.rules.mobility === "permissive")),
				isSlaveAvailable
			]
		];
	}

	/** Return the preferred sex for this slave's partners
	 * @param {FC.SlaveState} slave
	 * @returns {string}
	 */
	static preferredSex(slave) {
		if (slave.attrXX > (slave.attrXY + 5)) {
			return "XX";
		} else if (slave.attrXY > (slave.attrXX + 5)) {
			return "XY";
		}
		return "either";
	}

	execute(node) {
		const [fucktoy, relative] = this.actors.map(a => getSlave(a));
		const {
			He, he, His, his, him
		} = getPronouns(fucktoy);
		const {
			He2, he2, His2, his2, him2, girl2, women2
		} = getPronouns(relative).appendSuffix("2");

		App.Events.drawEventArt(node, [fucktoy, relative], "no clothing");

		let fuckhole = fucktoy.toyHole;
		if (fuckhole === "all her holes") {
			if (canDoVaginal(fucktoy)) {
				fuckhole = "pussy";
			} else if (canDoAnal(fucktoy)) {
				fuckhole = "ass";
			} else {
				fuckhole = "mouth";
			}
		}
		if (fuckhole === "dick" && V.PC.vagina <= 0 && V.PC.anus === 0) {
			// prevent loss of player virginity from this scene
			fuckhole = "mouth";
		}

		let t = [];
		t.push(`You're enjoying`, contextualIntro(V.PC, fucktoy, true), `一天晚上在你的办公室里，当`, contextualIntro(fucktoy, relative, true), `passes by stark naked (probably on ${his2} way to or from the shower). 你办公室的玻璃墙设计，是为了让你——以及由此推及室内的其他人——能清楚地看到顶层公寓其他区域发生的一切，以及你所有奴隶的进出往来。`);
		App.Events.addParagraph(node, t);

		t = [];
		t.push(`在这种情况下，这意味着当${he2}经过时，${fucktoy.slaveName}把${relative.slaveName}看了个够。${He}是个训练有素的奴隶，而${his}的反应本可能不被注意到，如果你不是`);
		switch (fuckhole) {
			case "pussy":
				if (V.PC.dick > 0) {
					t.push(`深入${his}的阴道${fucktoy.vagina === 0 ? `, <span class="virginity loss">taking ${his} cherry` : ""}. 当${he}剧烈高潮时，你感觉到${his}的壁在你周围脉动和收缩。`);
				} else {
					t.push(`将 strapon 深深插入${his}的阴道${fucktoy.vagina === 0 ? `, <span class="virginity loss">taking ${his} cherry` : ""}。你暂停了你的冲刺，因为 ${he} 吸气并抽搐，强烈地射精了。`);
				}
				seX(V.PC, "penetrative", fucktoy, "vaginal");
				break;
			case "ass":
				if (V.PC.dick > 0) {
					t.push(`深入 ${his} 的肛门${fucktoy.anus === 0 ? `, <span class="virginity loss">taking ${his} anal cherry` : ""}。当${he}猛烈高潮时，你感到${his}的括约肌收缩夹紧你。`);
				} else {
					t.push(`将 strapon 深深插入${his}的肛门${fucktoy.anus === 0 ? `, <span class="virginity loss">taking ${his} cherry` : ""}。你暂停了你的冲刺，因为 ${he} 吸气并抽搐，强烈地射精了。`);
				}
				seX(V.PC, "penetrative", fucktoy, "anal");
				break;
			case "mouth":
				if (V.PC.dick > 0) {
					t.push(`深埋在${his}中 ${canPenetrateThroat(V.PC) ? `throat` : `mouth`}. ${His} motions waver and you feel ${his} ${canPenetrateThroat(V.PC) ? `throat` : `lips`} contract around you as ${he} cums hard.`);
				} else {
					t.push(`将 strapon 深深插入 ${his} 的喉咙。${His} 的动作开始摇晃，因为 ${he} 在抽搐，高潮强烈。`);
				}
				seX(V.PC, "penetrative", fucktoy, "oral");
				break;
			case "boobs":
				if (V.PC.dick > 0) {
					t.push(`从 ${him} 那里接受一个 ${fucktoy.boobs > 300 ? "boobjob" : "naizuri"}。${His} 的动作摇晃不定，${he} 大声喘息，${he} 猛烈地高潮了。`);
				} else if (fucktoy.boobs > 300) {
					t.push(`抚摸 ${his} 的乳房。${He} 吸气并抽搐，高潮强烈。`);
				} else {
					t.push(`调戏${his}平坦的胸部。${He}惊呼并抽搐，高潮强烈。`);
				}
				seX(V.PC, "penetrative", fucktoy, "mammary");
				break;
			case "dick":
				t.push(`骑在${him}身上。${He}呻吟着，因为${he}意外地猛烈射精，把你灌满。`);
				if (V.PC.vagina > 0 && getPCPreferredHole() === "vagina") {
					if (canImpreg(V.PC, fucktoy) && V.PC.mpreg === 0) {
						t.push(`你短暂地想着，${he}会不会刚刚让你怀孕了。`);
						tryKnockMeUp(V.PC, 5, 0, fucktoy);
					}
					seX(V.PC, "vaginal", fucktoy, "penetrative");
				} else {
					if (canImpreg(V.PC, fucktoy) && V.PC.mpreg === 1) {
						t.push(`你短暂地想着，${he}会不会刚刚让你怀孕了。`);
						tryKnockMeUp(V.PC, 5, 1, fucktoy);
					}
					seX(V.PC, "anal", fucktoy, "penetrative");
				}
				break;
			default:
				throw Error(`Unexpected toyhole ${fuckhole}`);
		}
		t.push(`你对奴隶达到高潮有很多经验，你相当确定这种反应不仅仅是由于你使用了${him}，还因为同时盯着${relative.slaveName}那裸露的身体。`);
		App.Events.addParagraph(node, t);

		t = [];
		t.push(`你决定测试一下你的肉玩具，直接问${him}，${he}是否因${his} ${relativeTerm(fucktoy, relative)} ${relative.slaveName}而兴奋起来。`);
		if (fucktoy.trust <= 20) { // illusion of choice...he'll always tell you, just for a different reason
			t.push(`${He} 知道不该对你撒谎，于是惊恐地回答说 ${he} was.`);
		} else if (fucktoy.devotion < -20) {
			t.push(`${He} defiantly replies that ${he} was.`);
		} else {
			t.push(`${He} 足够信任你，毫无保留地告诉你真相，回答说 ${he} was.`);
		}
		App.Events.addParagraph(node, t);

		t = [];
		t.push(`Pushing further, you ask ${him} what turns ${him} on so much about ${relative.slaveName} that ${he}'d cum from looking at ${him2} 但不是因为看着你。`);
		if (fucktoy.devotion < -20 && fucktoy.trust > 20) {
			t.push(`${He} 先是一通废话，说 ${he} loves ${his} ${relativeTerm(fucktoy, relative)}, 但最后以一句挖苦的话收尾，说`);
		} else {
			t.push(`明知这个回答可能很危险，却不愿对你说谎, ${he} responds`);
			if (!canTalk(fucktoy)) {
				t.push(`with nervous gestures, indicating that`);
			} else {
				t.push(`nervously that`);
			}
			t.push(`${he} loves ${his} ${relativeTerm(fucktoy, relative)}, and besides,`);
		}
		if (RETSFucktoyPrefersRelative.preferredSex(fucktoy) === "XX") { // likes women
			if (relative.vagina > -1 && V.PC.vagina === -1) {
				t.push(`${he2} 阴部很漂亮，而你没有。`);
			} else if (relative.boobs > 300 && V.PC.boobs < 300) {
				t.push(`${he2} 胸部很棒，而你没有。`);
			} else if (relative.boobs > V.PC.boobs * 1.2) {
				t.push(`${he2} 胸部比你的大得多。`);
			} else if (V.PC.title === 0) { // gender overhaul
				t.push(`${he2}'是女人，而你只是看起来像女人。`);
			} else {
				t.push(`${he2}'是女人，而你不是't.`); // meh
			}
		} else { // likes men
			if (relative.dick > V.PC.dick) {
				if (V.PC.dick === 0) {
					t.push(`${he2} has a cock, and ${he} loves cocks.`);
				} else {
					t.push(`${he2} 拥有比你更大的鸡巴。`);
				}
			} else if (relative.balls > 0 && V.PC.balls === 0) {
				t.push(`${he2} has balls, and you don't.`);
			} else if (relative.boobs === 0 && (V.PC.boobs >= 300 || V.PC.title === 0)) {
				t.push(`${he2} 拥有男性化、肌肉发达的胸膛。`);
			} else if (V.PC.title === 1) { // gender overhaul
				t.push(`${he2}'是男人，而你只是看起来像男人。`);
			} else {
				t.push(`${he2}'是男人，而你不是't.`); // meh
			}
		}
		App.Events.addParagraph(node, t);

		t = [];
		t.push(`You consider this for a moment... it's objectively a true difference between you and ${relative.slaveName}, 而且那个理由与你的相符。 ${fucktoy.attrKnown ? "know" : "have guessed"} about ${his} sexuality already.`);
		if (App.Utils.sexAllowed(fucktoy, relative)) {
			t.push(`事实上，你相当确定你以前见过他们俩特意相当激烈地干过那事。`);
		}
		t.push(`${His} higher attraction to ${women2} isn't necessarily a problem... ${he}'一直非常照顾你的性需求，即使${he}'s not necessarily turned on by your body... but at the same time, you could probably do something about it if you wanted.`);
		fucktoy.attrKnown = 1; // now you know
		App.Events.addParagraph(node, t);

		App.Events.addResponses(node, [
			new App.Events.Result(`Punish ${him}`, punish),
			new App.Events.Result(`Condition ${him} to appreciate ${RETSFucktoyPrefersRelative.preferredSex(fucktoy) === "XX" ? "men" : "women"}`, condition),
			new App.Events.Result(`Call ${relative.slaveName} back and have a threesome`, threesome),
		]);

		/** @returns {DocumentFragment[]} */
		function punish() {
			const frag = document.createDocumentFragment();
			t = [];
			t.push(`You push ${fucktoy.slaveName} 面朝下趴在你的书桌上，并严厉地告知 ${he} 在充当你的肉玩具时只有一个目的: bringing you pleasure. To punctuate each phrase, you strike ${his} 臀部，留下一个红印。 ${He} 当……时不可分心 ${girl2} ${he} 喜欢散步经过时，或你接到电话时，或出于任何其他原因，除非你明确告诉 ${him} to stop. And ${he} 未经允许，绝对不许在你之前高潮。`);
			App.Events.addParagraph(frag, t);

			t = [];
			t.push(`${He} meekly acknowledges your instructions and <span class="devotion inc">vows to do better</span> 为你，而且你能看出 ${he} <span class="trust dec">fears</span> a repeat of this lesson.`);
			fucktoy.devotion += 4;
			fucktoy.trust -= 4;
			if (fucktoy.fetish === Fetish.SUBMISSIVE && fucktoy.fetishKnown === 1) {
				t.push(`不过，当你低头瞥去时，你捕捉到一丝极其微弱的笑意; it seems your punishment appealed to ${him}, <span class="fetish inc">reinforcing ${his} submission</span> to your will.`);
				fucktoy.fetishStrength += 10;
			} else {
				t.push(`${His} suppression of ${his} attraction naturally leads to a <span class="libido dec">decrease in ${his} libido</span> and <span class="stat drop">attraction to ${women2}.</span>`);
				fucktoy.energy -= 3;
				if (RETSFucktoyPrefersRelative.preferredSex(fucktoy) === "XX") {
					fucktoy.attrXX -= 5;
				} else {
					fucktoy.attrXY -= 5;
				}
			}
			App.Events.addParagraph(frag, t);

			if (FutureSocieties.isActive('FSSlaveProfessionalism')) {
				t = [];
				t.push(`关于你对待奴隶有多认真，低语在你的生态建筑中蔓延' <span class="reputation inc">duty to professional detachment.</span>`);
				FutureSocieties.Change("Slave Professionalism", 3);
				App.Events.addParagraph(frag, t);
			}

			return [frag];
		}

		/** @returns {string[]} */
		function condition() {
			const {himA} = getPronouns(assistant.pronouns().main).appendSuffix('一个');
			t = [];
			t.push(`而 ${fucktoy.slaveName} kneels before you, ready to resume ${his} service to you, you inform ${him} that ${he}'ll get some help to see things the right way. You summon ${V.assistant.name} and instruct ${himA} 开始一套调理方案以鼓励 ${fucktoy.slaveName} to engage sexually with`);
			if (RETSFucktoyPrefersRelative.preferredSex(fucktoy) === "XX") {
				t.push(`<span class="improvement">men rather than women.</span>`);
				fucktoy.attrXX -= 10;
				fucktoy.attrXY += 15;
			} else {
				t.push(`<span class="improvement">women rather than men.</span>`);
				fucktoy.attrXX += 15;
				fucktoy.attrXY -= 10;
			}
			t.push(`${fucktoy.slaveName} is <span class="trust dec">apprehensive</span> of conditioning`);
			if (fucktoy.devotion < -20) {
				t.push(`and <span class="devotion dec">none too thrilled</span> that you're willing to twist ${his} tastes this way.`);
				fucktoy.devotion -= 1;
			} else {
				t.push(`but <span class="devotion inc">thankful</span> that you're willing to help ${him} this way.`);
				fucktoy.devotion += 1;
			}
			fucktoy.trust -= 1;
			return t;
		}

		/** @returns {DocumentFragment[]} */
		function threesome() {
			const frag = document.createDocumentFragment();
			const enjoysIncest = s => s.sexualQuirk === "perverted" || s.behavioralQuirk === "sinful";

			t = [];
			t.push(`你'你还没完${fucktoy.slaveName}，但如果你不维持一群性奴隶，还有什么用呢？'不偶尔来个三人行吗？ You have your assistant call ${relative.slaveName} back to your office. ${He2} 几秒钟后就到达了，发现 ${fucktoy.slaveName} blushing with embarrassment. You inform ${him2} that you'll be using ${him2} with ${fucktoy.slaveName}.`);
			if (enjoysIncest(relative) || relative.relationshipTarget === fucktoy.ID) {
				t.push(`${He2} 咧嘴一笑，显然一想到就动了情，然后绕过书桌朝你们俩走来。`);
			} else if (relative.devotion > 50) {
				t.push(`${His2} eyes widen slightly, but ${he2} 足够忠诚，会全身心投入于你要求 ${him2}.`);
			} else {
				t.push(`${He2} stops in ${his2} 的所作所为，显然对即将发生的事感到不安，直到你重复了一遍命令。`);
			}
			App.Events.addParagraph(frag, t);

			/* Double pen the fucktoy if she prefers dudes and can take it */
			const doublePenFucktoy = RETSFucktoyPrefersRelative.preferredSex(fucktoy) === "XY" && (canDoAnal(fucktoy) || canDoVaginal(fucktoy)) && canPenetrate(relative);
			/* Double pen the relative if the fucktoy prefers chicks and the relative can take it */
			const doublePenRelative = RETSFucktoyPrefersRelative.preferredSex(fucktoy) === "XX" && (canDoAnal(relative) || canDoVaginal(relative)) && canPenetrate(fucktoy);
			/* If double pen is not possible or desirable, and EITHER slave can ride you, double cowgirl on the player, so the slaves face each other */
			const doubleCowgirl = canDoAnal(fucktoy) || canDoVaginal(fucktoy) || canDoAnal(relative) || canDoVaginal(relative);
			if (doublePenFucktoy || doublePenRelative) {
				const recipient = doublePenFucktoy ? fucktoy : relative;
				const coPenetrator = doublePenFucktoy ? relative : fucktoy;
				const {heR, himR, hisR} = getPronouns(recipient).appendSuffix('R');
				t = [];
				t.push(`你仰躺在沙发上，同时 ${recipient.slaveName} mounts you, with ${coPenetrator.slaveName} getting ready behind ${himR}.`);
				if (canDoAnal(recipient) && canDoVaginal(recipient)) {
					t.push(`而 ${heR} slides your ${V.PC.dick > 0 ? "dick" : "strap-on"} into ${hisR} waiting pussy, ${coPenetrator.slaveName} pushes into ${hisR} ass. You continue like this for a bit, before swapping positions with ${coPenetrator.slaveName}.`);
					t.push(VCheck.Both(recipient, 2, 2));
				} else {
					const anal = canDoAnal(recipient);
					t.push(`它'${recipient.slaveName}里有点紧's ${anal ? 'ass' : 'pussy'}, with both ${coPenetrator.slaveName} and your ${V.PC.dick > 0 ? "dick" : "strap-on"} 共用这个空间，但你设法做到了。`);
					if (anal && recipient.anus < 3) {
						t.push(VCheck.Anal(recipient, 2));
						t.push(`Having both of you in ${hisR} tight ass <span class="lime">stretches it out</span> a bit.`);
						recipient.anus++;
					} else if (!anal && recipient.vagina < 3) {
						t.push(VCheck.Vaginal(recipient, 2));
						t.push(`Having both of you in ${hisR} tight pussy <span class="lime">stretches it out</span> a bit.`);
						recipient.vagina++;
					}
				}
				t.push(`花了一会儿才找到节奏，但 ${fucktoy.slaveName} is excited that ${he} gets to do this with ${his} ${getWrittenTitle(fucktoy)} and ${his} ${relativeTerm(fucktoy, relative)}. 很容易享受这种节奏的变化，尤其是和 ${recipient.slaveName} writhing on your ${V.PC.dick > 0 ? `dick` : `strap-on`}.`);
				App.Events.addParagraph(frag, t);
			} else if (doubleCowgirl) {
				const onDick = canDoVaginal(fucktoy) ? fucktoy : canDoVaginal(relative) ? relative : canDoAnal(fucktoy) ? fucktoy : relative; // whee
				const onMouth = onDick === fucktoy ? relative : fucktoy;
				const {heD} = getPronouns(onDick).appendSuffix('D');
				const {himM, heM, hisM} = getPronouns(onMouth).appendSuffix('M');
				t = [];
				t.push(`You lay back on your couch ${V.PC.dick < 1 ? `with your strap-on attached ` : ``}and have ${onDick.slaveName} climb onto you, facing you while ${heD} rides.`);
				t.push(VCheck.Simple(onDick, 1));
				t.push(`Meanwhile, you signal to ${onMouth.slaveName} that you want to taste ${himM}, and ${heM} straddles your face, facing ${hisM} ${relativeTerm(onMouth, onDick)}.`);
				t.push(`自然, ${fucktoy.slaveName} starts a makeout session while ${he} and ${relative.slaveName} ride you. It doesn't take long for moans to turn to screams.`);
				App.Events.addParagraph(frag, t);
			} else {
				/* FFS, really? You have two sex slaves here, one of whom is your *personal fucktoy*, and neither can do anything but oral? Fine, have an oral triangle. */
				t = [];
				t.push(`你们三人一起躺下，你吩咐他们 ${fucktoy.slaveName} to continue servicing you orally. You tell ${relative.slaveName} to`);
				if (fucktoy.dick > 0) {
					t.push(`give ${fucktoy.slaveName} a blowjob`);
				} else if (fucktoy.vagina > 0) {
					t.push(`eat ${fucktoy.slaveName} out`);
				} else {
					t.push(`give ${fucktoy.slaveName} a rimjob`); // I guess?
				}
				t.push(`while you get a taste of ${him2}. 花了一会儿才找到节奏，但 ${fucktoy.slaveName} is excited that ${he} gets to do this with ${his} ${getWrittenTitle(fucktoy)} and ${his} ${relativeTerm(fucktoy, relative)}, 没过多久，你们全都达到了高潮。`);
				seX(fucktoy, "oral", relative, "oral", 1);
				App.Events.addParagraph(frag, t);
			}

			t = [];
			t.push(`你们三人瘫倒在一起，化作一团温暖而满足的肉体。 ${fucktoy.slaveName} is <span class="devotion inc">grateful</span> that you indulged ${his} fantasy, and <span class="trust inc">trusts</span> that you'll continue to keep ${his} satisfaction in mind.`);
			fucktoy.devotion += 2;
			fucktoy.trust += 2;

			/* did one or both of them *really* have fun? */
			if (enjoysIncest(fucktoy) && enjoysIncest(relative)) {
				t.push(`更糟的是，原来 ${fucktoy.slaveName} and ${relative.slaveName} 两人都很享受打破乱伦禁忌，而且他们已经 <span class="devotion inc">grown closer to you</span> from this encounter.`);
				fucktoy.devotion += 4;
				relative.devotion += 4;
			} else if (enjoysIncest(fucktoy)) {
				t.push(`更糟的是，原来 ${he} 很享受打破乱伦禁忌，并且 ${he}'s <span class="devotion inc">grown closer to you</span> from this encounter.`);
				fucktoy.devotion += 3;
			} else if (enjoysIncest(relative)) {
				t.push(`更糟的是，原来 ${relative.slaveName} 很享受打破乱伦禁忌，并且 ${he2}'s <span class="devotion inc">grown closer to you</span> from this encounter.`);
				relative.devotion += 3;
			}
			App.Events.addParagraph(frag, t);

			return [frag];
		}
	}
};
