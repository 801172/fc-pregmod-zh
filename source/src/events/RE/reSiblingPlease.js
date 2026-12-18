App.Events.RESiblingPlease = class RESiblingPlease extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.seePreg !== 0,
			() => V.seeIncest !== 0, // daughter participates in sex scenes
			() => isFullyPotent(V.PC), // natural impregnation of slave's mother by potent PC; other paths are potentially possible but not written
			() => !FutureSocieties.isActive('FSRestart') // 在优生学摩天大楼中，这个事件需要额外的检查和特殊的对话，但't been written
		];
	}

	actorPrerequisites() {
		return [
			[ // requesting slave (daughter) is devoted, trusting, and relatively independent
				canTalk,
				canHear,
				canMove,
				s => s.fetish !== Fetish.MINDBROKEN,
				s => s.devotion > 50,
				s => s.trust > 50,
				hasAnyEyes, // for winking
			],
			[ // and her mother, who has only the one child, but is capable of bearing another for the PC
				s => s.ID === getSlave(this.actors[0]).mother,
				s => s.daughters === 1, // note that the requesting slave CAN have half-sisters on her *father's* 一侧，所以男性 PC's children are eligible to ask for a full sibling
				this.impregCheck,
				s => s.womb.length === 0 // and not already expecting another child...no begging for superfet babies in this event
			]
		];
	}

	/** @param {FC.SlaveState} slave */
	impregCheck(slave) {
		// we can't just ask for canGetPregnant here, because of contraceptives and chastity devices, which the PC can remove
		return isFertile(slave, !fertKnown(slave)) && !isMenstruating(slave) && ((slave.ovaries === 1 && slave.vagina >= 0) || slave.mpreg === 1) && canBreed(slave, V.PC);
	}

	execute(node) {
		const [dau, mom] = this.actors.map(a => getSlave(a));

		const {He, His, he, him, his, himself, daughter} = getPronouns(dau);
		const {He2, he2, him2, his2, himself2} = getPronouns(mom).appendSuffix('2');
		const {title: Master} = getEnunciation(dau);

		App.Events.drawEventArt(node, [dau, mom]);

		const t = new SpacedTextAccumulator(node);
		t.push(`After you complete your weekly inspection of`);
		t.push(App.UI.DOM.combineNodes(contextualIntro(V.PC, dau, true), `, your instincts tell you that the ${SlaveTitle(dau)} has something more on ${his} 心思。`));
		t.push(`你花了一点时间打量 ${him}, ${canStand(dau) ? "standing" : "sitting"} 就在你的书桌前。 ${He}'s 忠于你，愿意为了取悦你而取悦你，而不是为了避免惩罚或为了 ${his} own life easier, and ${he} trusts you implicitly. With that in mind, you ask what's bothering ${him}.`);
		t.toParagraph();

		t.push(Spoken(dau, `"I... I was thinking about family, and mom. Can... can I have a little sister, ${Master}? 我们可以一起做各种各样的事情！"`));
		t.push(`${He} winks seductively at you, and suddenly you're thinking about all the fun things you could do with them. And with a bit of patience it's definitely workable;`, contextualIntro(dau, mom, true), `could bear ${mom.counter.births > 0 ? `another` : `a`} 毫无疑问，是你的孩子。`);
		t.toParagraph();

		App.Events.addResponses(node, [
			new App.Events.Result(`Bring ${mom.slaveName} up and impregnate ${him2} now`, impregMom, virginityCheck(mom)),
			this.impregCheck(dau) ? new App.Events.Result(`Give ${him} a daughter, instead of a sister`, impregDau, virginityCheck(dau)) : new App.Events.Result(),
			this.impregCheck(dau) ? new App.Events.Result(`让她们两个都怀孕，增添家庭乐趣`, impregBoth, virginityCheck(mom, dau)) : new App.Events.Result(),
			new App.Events.Result(`${He}'s fine as an only child`, decline)
		]);

		/** @param {FC.SlaveState[]} slaves */
		function virginityCheck(...slaves) {
			const vir = [];
			for (const slave of slaves) {
				if (canDoVaginal(slave) && slave.vagina === 0) {
					vir.push(`${slave.slaveName}'s virginity`);
				} else if (slave.mpreg === 1 && canDoAnal(slave) && slave.anus === 0) {
					vir.push(`${slave.slaveName}'s anal virginity`);
				}
			}
			if (vir.length > 0) {
				return `This option will take ${toSentence(vir)}.`;
			}
		}

		/** Prepare and actually fuck the mom
		 * @param {SpacedTextAccumulator} t
		 * @param {boolean} disobedient
		 */
		function fuckMom(t, disobedient) {
			const mobile = canMove(mom);
			if (!mobile) {
				t.push(`你有 ${mom.slaveName} 被带到你的办公室，剥去衣物，安置在长沙发上。`);
			} else {
				t.push(`你命令 ${mom.slaveName} 立即到你的办公室来。 ${He2} presents ${himself2} 在适当短的时间内，奉命脱去衣物，或许是在期待一次突击检查。`);
			}
			t.push(`You explain the situation briefly; upon`);
			if (canHear(mom)) {
				t.push(`hearing`);
			} else {
				t.push(`learning`);
			}
			t.push(`that you intend to impregnate ${him2}, ${he2}`);
			if (disobedient) {
				t.push(`starts to struggle.`);
				if (mobile) {
					t.push(`你扔 ${him2} down on the couch, and at`);
				} else {
					 t.push(`在`);
				}
				t.push(`your word, ${dau.slaveName} holds ${him2} down so you can rape ${him2}. ${mom.slaveName}'脸上露出对${his2} ${daughter}的震惊's betrayal, and replaces ${his2} struggling with sobbing.`);
			} else if (mom.fetish === "pregnancy") {
				t.push(`展颜大笑，并开始流下喜悦的泪水，当 ${dau.slaveName} embraces ${him2}`);
				if (mobile) {
					t.push(`before guiding ${him2} to lay down on the couch`);
				}
				t.addToLast('.');
			} else if (mom.devotion > 50) {
				t.push(`seems eager to use ${his2} 身体为你再添一名奴隶，并 ${dau.slaveName} a new sibling.`);
				if (mobile) {
					t.push(`${He2} lays on the couch, presenting ${his2} ${mom.mpreg ? 'ass' : 'vagina'} 对你。`);
				}
			} else {
				if (mobile) {
					t.push(`顺从地躺在沙发上，等待着不可避免的事。`);
				} else {
					t.push(`indicates ${his2} compliance.`);
				}
			}

			t.toParagraph();

			if (!mom.mpreg && mom.chastityVagina) {
				mom.chastityVagina = 0;
				t.push(`You remove ${mom.slaveName}'的贞操带，放在一边；它不'现在让它挡着路也没什么办法。`);
			} else if (mom.mpreg && mom.chastityAnus) {
				mom.chastityAnus = 0;
				t.push(`You remove ${mom.slaveName}'的肛门贞操装置并把它放在一边；它没有'现在让它挡着路也没什么办法。`);
			}

			if (mom.vaginaLube === 2 && !mom.mpreg) {
				t.push(`尽管 ${mom.slaveName}'她湿透的屄已经在沙发上滴着水，你命令 ${dau.slaveName} to use ${his} mouth to get ${him2} ready for you, and ${he} dives in eagerly.`);
				seX(dau, "oral", mom, "vaginal", 1);
			} else if (mom.mpreg) {
				t.push(`As you had directed, ${dau.slaveName} uses ${his} 嘴和舌头清洁并润滑入口，为 ${his} 母亲的肛门子宫做准备。`);
				seX(dau, "oral", mom, "anal", 1);
			} else {
				t.push(`As you had directed, ${dau.slaveName} eagerly goes down on ${his} mother's cunt, to get ${him2} 已经完全准备好了，正等着你的鸡巴。`);
				seX(dau, "oral", mom, "vaginal", 1);
			}
			if (mom.devotion > 50) {
				t.push(`Knowing just how receptive ${his} mother is, ${dau.slaveName} straddles ${mom.slaveName}'s face and allows ${him2} to return the favor.`);
			}
			t.toParagraph();

			t.push(`你走到沙发那边，为让她怀上孩子出一份力 ${mom.slaveName}.`);
			if (!mom.mpreg) {
				const vCheckText = VCheck.Vaginal(mom, 7);
				if (vCheckText) {
					t.push(vCheckText);
				} else {
					t.push(`You push yourself into ${his}`);
					if (mom.vagina > 2) {
						t.push("gaping");
					} else if (mom.vagina === 1) {
						t.push("tight");
					}
					t.push(`pussy, working away at ${him} vigorously.`);
				}
			} else { // mpreg
				const vCheckText = VCheck.Anal(mom, 7);
				if (vCheckText) {
					t.push(vCheckText);
				} else {
					t.push(`You push yourself into ${his}`);
					if (mom.anus > 2) {
						t.push("gaping");
					} else if (mom.anus === 1) {
						t.push("tight");
					}
					t.push(`anus, working away at ${him} vigorously.`);
				}
			}
			if (disobedient) {
				t.push(`Meanwhile, ${dau.slaveName} watches transfixed as ${he} holds ${mom.slaveName} 固定到位。`);
			} else {
				const helping = [];
				if (V.PC.scrotum > 1 && V.PC.balls > 1) {
					helping.push("sucking your balls");
				}
				if (V.PC.boobs >= 300) {
					helping.push("massaging your breasts");
				}
				if (mom.dick > 0) {
					helping.push(`sliding ${his} hand up and down ${mom.slaveName}'s dick`);
				} else if (mom.clit > 0) {
					helping.push(`rubbing ${mom.slaveName}'s clit`);
				}
				helping.push("licking your nipples");
				if (helping.length < 2) {
					helping.push("so on");
				}
				t.push(`Meanwhile, ${dau.slaveName} "helps" any way ${he} can... running ${his} hands over both your bodies, ${toSentence(helping)}.`);
			}
			t.push(`Eventually, you come deep inside ${him2}, filling ${his2}${mom.mpreg ? ` anal` : ``} womb with your seed.`);
			t.toParagraph();
		}

		/** Actually fuck the daughter
		 * @param {SpacedTextAccumulator} t
		 */
		function fuckDau(t) {
			t.push(`你走到旁边一把方便的皮椅上坐下，示意 ${dau.slaveName} that ${he} should climb on top`);
			if (!dau.mpreg && dau.chastityVagina) {
				t.push(`after removing ${his} chastity belt, which you've unlocked`);
				dau.chastityVagina = 0;
			} else if (dau.mpreg && dau.chastityAnus) {
				t.push(`after removing ${his} anal chastity belt, which you've unlocked`);
				dau.chastityAnus = 0;
			}
			t.addToLast(`.`);
			t.push(`${He} 急忙照做，几乎是迫不及待地扑到你身上 ${his} eagerness.`);
			if (!dau.mpreg) {
				const vCheckText = VCheck.Vaginal(dau, 7);
				if (vCheckText) {
					t.push(vCheckText);
				} else {
					t.push(`${He} faces you, sliding ${himself} 向下套上你勃起的鸡巴，逐渐建立起了节奏。`);
				}
			} else { // mpreg
				const vCheckText = VCheck.Anal(dau, 7);
				if (vCheckText) {
					t.push(vCheckText);
				} else {
					t.push(`${He} faces away from you,`);
					if (dau.anus > 2) {
						t.push(`sliding ${his} gaping`);
					} else if (dau.anus === 1) {
						t.push(`forcing ${his} tight`);
					} else {
						t.push(`pushing ${his} practiced`);
					}
					t.push(`臀部压在你勃起的阴茎上，逐渐建立起节奏。`);
				}
			}
			t.push(`没过多久，你就在 ${him}. ${He} 吻了吻你，然后起身离开，你的精液顺着 ${his} leg.`);
			t.toParagraph();
		}

		function impregMom() {
			const t = new SpacedTextAccumulator();

			t.push(`你向 ${dau.slaveName} that you'll want ${his} help, and ${he} agrees eagerly.`);
			t.toParagraph();

			const disobedient = (disobedience(mom) > random(0, 100));
			fuckMom(t, disobedient);
			const outcomeKnown = fertKnown(mom) && tryKnockMeUp(mom, 100, 2, V.PC);

			if (mom.contraceptives === 1) {
				mom.contraceptives = 0;
				t.push(`You know it probably won'今天不会，但你've already ordered ${V.assistant.name} to discontinue ${his2} 避孕方案，而你这一整周都会重复这个仪式。`);
				if (outcomeKnown) {
					t.push(`${He2}'s <span class="pregnant">bound to end up pregnant.</span>`);
				} else {
					t.push(`${He2}'恐怕最终会怀孕。`);
				}
			} else {
				t.push(`You won't know if it'会被立即拿走，但你'整个星期都会重复这个仪式,`);
				if (outcomeKnown) {
					t.push(`so ${he2}'s <span class="pregnant">going to end up pregnant.</span>`);
				} else {
					t.push(`so ${he2}'很可能会怀孕。`);
				}
			}

			t.toParagraph();

			dau.devotion += 2;
			dau.trust += 5;
			t.push(`${dau.slaveName} is <span class="devotion inc">excited</span> to${outcomeKnown ? `` : ` potentially`} 将有一个弟弟或妹妹要出生，而且 <span class="trust inc">grateful</span> that you fulfilled ${his} request,`);
			if (disobedient) {
				mom.devotion -= 4;
				mom.trust -= 4;
				t.push(`but ${mom.slaveName} <span class="devotion dec">hates that ${outcomeKnown ? `it's yours` : `${he2}可能怀了你的孩子`} </span> and is <span class="trust dec">terrified</span> of your control over ${his2} 身体。`);
			} else if (mom.devotion > 50 || mom.fetish === "pregnancy") {
				mom.devotion += 4;
				t.push(`and ${mom.slaveName} is <span class="devotion inc">even more excited</span> that ${he2} gets to carry it.`);
			} else {
				mom.devotion += 1;
				mom.trust -= 1;
				t.push(`and while ${mom.slaveName} <span class="trust dec">fears your arbitrary control of ${his2} body,</span> ${he2} feels <span class="devotion inc">closer to you</span> because ${he2}'s${fertKnown(mom) ? `` : ` potentially`} carrying the child that ${dau.slaveName} wanted so badly.`);
			}
			t.toParagraph();

			return t.container();
		}

		function impregDau() {
			const t = new SpacedTextAccumulator();

			t.push(`You pause for a moment. You could, of course, grant ${his} request, but you have a better idea. You inform ${him} that ${he}'ll soon have a daughter of ${his} own, so ${he} 不会需要一个妹妹了。`);
			if (dau.intelligence + dau.intelligenceImplant > 50) {
				t.push(`${He}'是个机灵的奴隶，立刻明白了你的意思。 ${He}`);
			} else {
				t.push(`${him} 花了几秒钟才让 ${he} 明白你的意思。当 ${he} 明白过来时，${he}`);
			}
			t.push(`grins and ${hasBothArms(dau) ? `${his} 在 ${himself} 面前紧握双手，蹦跳着` : `bounces`} eagerly.`);
			t.push(Spoken(dau, `"哦，那更好了，${Master}！我们现在就能做吗？"`));
			t.toParagraph();

			fuckDau(t);

			const outcomeKnown = fertKnown(dau) && tryKnockMeUp(dau, 100, 2, V.PC);

			if (dau.contraceptives === 1) {
				dau.contraceptives = 0;
				t.push(`You know it probably won'今天不会，但你've already ordered ${V.assistant.name} to discontinue ${his} 避孕方案，而你这一整周都会重复这个仪式。`);
				if (outcomeKnown) {
					t.push(`${He}'s <span class="pregnant">bound to end up pregnant.</span>`);
				} else {
					t.push(`${He}'恐怕最终会怀孕。`);
				}
			} else {
				t.push(`You won't know if it'会被立即拿走，但你'整个星期都会重复这个仪式,`);
				if (outcomeKnown) {
					t.push(`so ${he}'s <span class="pregnant">going to end up pregnant.</span>`);
				} else {
					t.push(`so ${he}'很可能会怀孕。`);
				}
			}
			t.toParagraph();

			dau.devotion += 5;
			dau.trust += 5;
			t.push(`${dau.slaveName} is <span class="devotion inc">overjoyed</span> to be${outcomeKnown ? `` : ` potentially`} carrying a child, and <span class="trust inc">grateful</span> that you understood the heart of ${his} 请求，即使你并没有完全按照 ${he} was originally hoping.`);
			if (dau.fetish === "pregnancy") {
				if (!dau.fetishKnown) {
					t.push(`In fact, ${he}'s <em>so</em> excited that you'已经开始更好地理解${his}的性取向；${he}'s a <span class="fetish gain">pregnancy fetishist!</span>`);
					dau.fetishKnown = 1;
					if (dau.fetishStrength < 90) {
						dau.fetishStrength += 10;
					}
				} else if (dau.fetishStrength < 90) {
					t.push(`${His} pregnancy fetish <span class="fetish inc">has strengthened</span> since you${outcomeKnown ? `` : ` tried`} put a new baby in ${him}.`);
					dau.fetishStrength += 10;
				}
			} else if (fetishChangeChance(dau) > jsRandom(0, 100)) {
				t.push(`这一周对 ${dau.slaveName}; ${he} starts to develop an ongoing <span class="fetish gain">pregnancy fetish.</span>`);
				dau.fetish = "pregnancy";
				dau.fetishKnown = 1;
				dau.fetishStrength = 20;
			}
			t.toParagraph();

			return t.container();
		}

		function impregBoth() {
			const t = new SpacedTextAccumulator();

			/* Por qué no los dos? */

			t.push(`你向 ${dau.slaveName} 你非常乐意去 ${mom.slaveName} pregnant, but you want ${him} 也为你怀上一个孩子。 ${He} grins and ${hasBothArms(dau) ? `clasps ${his} hands in front of ${himself}, bouncing` : `bounces`} eagerly.`);
			t.push(Spoken(dau, `"When can we start, ${Master}?"`));
			t.push(`You spend a few moments letting ${him} know what you expect from ${him} during the upcoming session; ${he} knows what's coming, but ${his} mother doesn't yet.`);
			t.toParagraph();

			const disobedient = (disobedience(mom) > random(0, 100));
			fuckMom(t, disobedient);

			const outcomeKnown = fertKnown(dau) && fertKnown(mom) && tryKnockMeUp(mom, 100, 2, V.PC) && tryKnockMeUp(dau, 100, 2, V.PC);

			if (!disobedient) {
				t.push(`你决定让 ${mom.slaveName} 旁观，而你则让 ${his2} ${daughter} 受孕。`);
				if (mom.devotion > 50 || mom.energy > 80) {
					t.push(`${He2} 稍微坐起身，开始懒洋洋地自慰，而你则开始动手。`);
				}
			} else {
				t.push(`你命令 ${mom.slaveName} 留下来观看你使……受孕 ${his2} ${daughter}.`);
			}
			t.toParagraph();

			fuckDau(t);

			if (dau.contraceptives === 1 || mom.contraceptives === 1) {
				t.push(`You've already ordered ${V.assistant.name} 停止她们的避孕措施，而你`);
				dau.contraceptives = 0;
				mom.contraceptives = 0;
			} else {
				t.push(`You won't know if they'被立刻拿走了，但你're`);
			}
			if (outcomeKnown) {
				t.push(`确信整个星期重复这一仪式将会导致 <span class="pregnant">both of them getting pregnant</span> with your children.`);
			} else {
				t.push(`希望整周重复这一仪式能让她们两人都怀上你的孩子。`);
			}

			t.toParagraph();

			dau.devotion += 2;
			dau.trust += 5;
			t.push(`${dau.slaveName} is <span class="devotion inc">excited</span> to${outcomeKnown ? `` : ` potentially`} 既有兄弟姐妹即将出生，又有一个孩子即将降生，并且 <span class="trust inc">grateful</span> that you fulfilled ${his} request,`);
			if (disobedient) {
				mom.devotion -= 5;
				mom.trust -= 8;
				t.push(`but ${mom.slaveName} <span class="devotion dec">hates that you're the father</span> of both${outcomeKnown ? `` : ` possible`} children and is <span class="trust dec">terrified</span> of your control over ${his2} and ${his2} ${daughter}'s bodies.`);
			} else if (mom.devotion > 50 || mom.fetish === "pregnancy") {
				mom.devotion += 4;
				mom.trust += 2;
				t.push(`while ${mom.slaveName} is <span class="devotion inc">just as excited</span> about ${his2} upcoming child and grandchild, and <span class="trust inc">hopes and trusts</span> you'll allow ${him2} to provide good advice for ${his2}${fertKnown(dau) ? `` : ` potentially`} pregnant ${daughter}.`);
			} else {
				mom.trust -= 4;
				t.push(`but ${mom.slaveName} <span class="trust dec">fears your arbitrary control</span> of ${his2} and ${his2} ${daughter}'s bodies.`);
			}
			t.toParagraph();

			return t.container();
		}

		function decline() {
			dau.trust += 2;
			return [`你告诉 ${dau.slaveName} that you'作为独生子女对${his}为你提供的服务感到满意，而你并不't going to knock up ${mom.slaveName}${dau.father === SID.PC ? " again" : ""} just to make a sibling for ${him}. Like the good slave ${he} is, ${he} accepts your decision and <span class="trust inc">appreciates</span> 你的关注。`];
		}
	}
};
