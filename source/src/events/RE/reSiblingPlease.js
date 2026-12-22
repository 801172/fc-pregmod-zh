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
		t.push(`在你完成每周的检查后`);
		t.push(App.UI.DOM.combineNodes(contextualIntro(V.PC, dau, true), `，你的直觉告诉你，${SlaveTitle(dau)} 对 ${his} 心思有更多想法。`));
		t.push(`你花了一点时间打量 ${him}, ${canStand(dau) ? "standing" : "sitting"} 就在你的书桌前。 ${He} 忠于你，愿意为了取悦你而取悦你，而不是为了避免惩罚或为了 ${his} 自己的生活更轻松，而且 ${he} 无条件信任你。考虑到这一点，你问 ${him} 怎么了。`);
		t.toParagraph();

		t.push(Spoken(dau, `"我...我在想家人，还有妈妈。可...可以让我有一个小妹妹吗，${Master}？我们可以一起做各种各样的事情！"`));
		t.push(`${He} winks seductively at you, and suddenly you're thinking about all the fun things you could do with them. And with a bit of patience it's definitely workable;`, contextualIntro(dau, mom, true), `could bear ${mom.counter.births > 0 ? `another` : `a`} 毫无疑问，是你的孩子。`);
		t.toParagraph();

		App.Events.addResponses(node, [
			new App.Events.Result(`现在带 ${mom.slaveName} 上来，让 ${him2} 受孕`, impregMom, virginityCheck(mom)),
			this.impregCheck(dau) ? new App.Events.Result(`让 ${him} 生个女儿，而不是妹妹`, impregDau, virginityCheck(dau)) : new App.Events.Result(),
			this.impregCheck(dau) ? new App.Events.Result(`让她们两个都怀孕，增添家庭乐趣`, impregBoth, virginityCheck(mom, dau)) : new App.Events.Result(),
			new App.Events.Result(`${He} 作为独生子女也不错`, decline)
		]);

		/** @param {FC.SlaveState[]} slaves */
		function virginityCheck(...slaves) {
			const vir = [];
			for (const slave of slaves) {
				if (canDoVaginal(slave) && slave.vagina === 0) {
					vir.push(`${slave.slaveName}'s virginity`);
				} else if (slave.mpreg === 1 && canDoAnal(slave) && slave.anus === 0) {
					vir.push(`${slave.slaveName}的处女膜`);
				}
			}
			if (vir.length > 0) {
				return `这个选项将消耗${toSentence(vir)}。`;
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
			t.push(`你打算让${him2}怀孕，${he2}。`);
			if (disobedient) {
				t.push(`开始挣扎起来。`);
				if (mobile) {
					t.push(`你把 ${him2} 扔到沙发上，然后`);
				} else {
					 t.push(`在`);
				}
				t.push(`你一说话，${dau.slaveName} 就按住 ${him2} 让你去强奸 ${him2}。${mom.slaveName} 脸上露出对 ${his2} ${daughter} 的震惊，随即用哭泣取代了 ${his2} 的挣扎。`);
			} else if (mom.fetish === "pregnancy") {
				t.push(`展颜大笑，并开始流下喜悦的泪水，当 ${dau.slaveName} 拥抱 ${him2}`);
				if (mobile) {
					t.push(`在引导 ${him2} 躺到沙发上之前`);
				}
				t.addToLast('.');
			} else if (mom.devotion > 50) {
				t.push(`似乎渴望用 ${his2} 的身体为你再添一名奴隶，并 ${dau.slaveName} 一个新成员。`);
				if (mobile) {
					t.push(`${He2} 躺在沙发上，将 ${his2} 的 ${mom.mpreg ? 'ass' : 'vagina'} 展示给你。`);
				}
			} else {
				if (mobile) {
					t.push(`顺从地躺在沙发上，等待着不可避免的事。`);
				} else {
					t.push(`表示${his2}的顺从。`);
				}
			}

			t.toParagraph();

			if (!mom.mpreg && mom.chastityVagina) {
				mom.chastityVagina = 0;
				t.push(`你取下 ${mom.slaveName} 的贞操带，放在一旁；它现在挡着路也没什么办法。`);
			} else if (mom.mpreg && mom.chastityAnus) {
				mom.chastityAnus = 0;
				t.push(`你取下 ${mom.slaveName} 的肛门贞操装置并把它放在一旁；它现在挡着路也没什么办法。`);
			}

			if (mom.vaginaLube === 2 && !mom.mpreg) {
				t.push(`尽管 ${mom.slaveName} 湿透的阴道已经在沙发上滴着水，你命令 ${dau.slaveName} 用 ${his} 的嘴为 ${him2} 做好准备，而 ${he} 兴奋地跳了进去。`);
				seX(dau, "oral", mom, "vaginal", 1);
			} else if (mom.mpreg) {
				t.push(`正如你所指示的，${dau.slaveName} 使用 ${his} 的嘴和舌头清洁并润滑入口，为 ${his} 的母亲的肛门子宫做准备。`);
				seX(dau, "oral", mom, "anal", 1);
			} else {
				t.push(`正如你所指示的，${dau.slaveName} 渴望地舔舐 ${his} 母亲的阴道，因为 ${him2} 已经完全准备好了，正等着你的阴茎。`);
				seX(dau, "oral", mom, "vaginal", 1);
			}
			if (mom.devotion > 50) {
				t.push(`得知 ${his} 的母亲如此乐意接受后，${dau.slaveName} 跨坐在 ${mom.slaveName} 的脸上，并让 ${him2} 回敬这份恩惠。`);
			}
			t.toParagraph();

			t.push(`你走到沙发那边，为让她怀上孩子出一份力 ${mom.slaveName}.`);
			if (!mom.mpreg) {
				const vCheckText = VCheck.Vaginal(mom, 7);
				if (vCheckText) {
					t.push(vCheckText);
				} else {
					t.push(`你将自己推进${his}`);
					if (mom.vagina > 2) {
						t.push("gaping");
					} else if (mom.vagina === 1) {
						t.push("tight");
					}
					t.push(`阴蒂，用力地摩擦${him}。`);
				}
			} else { // mpreg
				const vCheckText = VCheck.Anal(mom, 7);
				if (vCheckText) {
					t.push(vCheckText);
				} else {
					t.push(`你将自己推进${his}`);
					if (mom.anus > 2) {
						t.push("gaping");
					} else if (mom.anus === 1) {
						t.push("tight");
					}
					t.push(`肛门，用力地摩擦${him}。`);
				}
			}
			if (disobedient) {
				t.push(`与此同时，${dau.slaveName} 目不转睛地注视着 ${he} 将 ${mom.slaveName} 固定到位。`);
			} else {
				const helping = [];
				if (V.PC.scrotum > 1 && V.PC.balls > 1) {
					helping.push("吸你的睾丸");
				}
				if (V.PC.boobs >= 300) {
					helping.push("按摩你的乳房");
				}
				if (mom.dick > 0) {
					helping.push(`将 ${his} 的手在 ${mom.slaveName} 的阴茎上来回滑动`);
				} else if (mom.clit > 0) {
					helping.push(`摩擦${mom.slaveName}的阴蒂`);
				}
				helping.push("舔你的乳头");
				if (helping.length < 2) {
					helping.push("等等");
				}
				t.push(`与此同时，${dau.slaveName} "以任何${he}能想到的方式"帮忙……${his}的手在你们两人身上游走，${toSentence(helping)}。`);
			}
			t.push(`最终，你在 ${him2} 的深处射精，灌满了 ${his2}${mom.mpreg ? ` anal` : ``} womb with your seed.`);
			t.toParagraph();
		}

		/** Actually fuck the daughter
		 * @param {SpacedTextAccumulator} t
		 */
		function fuckDau(t) {
			t.push(`你走到旁边一把方便的皮椅上坐下，示意 ${dau.slaveName} that ${he}应该爬到顶部`);
			if (!dau.mpreg && dau.chastityVagina) {
				t.push(`在取下已经解锁的 ${his} 贞操带后`);
				dau.chastityVagina = 0;
			} else if (dau.mpreg && dau.chastityAnus) {
				t.push(`在取下已经解锁的 ${his} 肛门贞操带后`);
				dau.chastityAnus = 0;
			}
			t.addToLast(`.`);
			t.push(`${He} 急忙照做，几乎是迫不及待地扑到你身上 ${his}急切。`);
			if (!dau.mpreg) {
				const vCheckText = VCheck.Vaginal(dau, 7);
				if (vCheckText) {
					t.push(vCheckText);
				} else {
					t.push(`${He} 走向你，滑动着 ${himself} 向下套上你勃起的鸡巴，逐渐建立起了节奏。`);
				}
			} else { // mpreg
				const vCheckText = VCheck.Anal(dau, 7);
				if (vCheckText) {
					t.push(vCheckText);
				} else {
					t.push(`${He}背对着你，`);
					if (dau.anus > 2) {
						t.push(`滑入${his}张开的`);
					} else if (dau.anus === 1) {
						t.push(`迫使${his}紧贴`);
					} else {
						t.push(`推动${his}熟练`);
					}
					t.push(`臀部压在你勃起的阴茎上，逐渐建立起节奏。`);
				}
			}
			t.push(`没过多久，你就在 ${him}. ${He} 吻了吻你，然后起身离开，你的精液顺着 ${his} 腿。`);
			t.toParagraph();
		}

		function impregMom() {
			const t = new SpacedTextAccumulator();

			t.push(`你向 ${dau.slaveName} 表示你将需要 ${his} 的帮助，而 ${he} 愿意很乐意地协助你。`);
			t.toParagraph();

			const disobedient = (disobedience(mom) > random(0, 100));
			fuckMom(t, disobedient);
			const outcomeKnown = fertKnown(mom) && tryKnockMeUp(mom, 100, 2, V.PC);

			if (mom.contraceptives === 1) {
				mom.contraceptives = 0;
				t.push(`你知道今天可能不会，但你已经命令 ${V.assistant.name} 停止 ${his2} 的避孕方案，而你这一整周都会重复这个仪式。`);
				if (outcomeKnown) {
					t.push(`${He2}'s <span class="pregnant">注定会怀孕.</span>`);
				} else {
					t.push(`${He2}'恐怕最终会怀孕。`);
				}
			} else {
				t.push(`你不会知道它是否会被立即拿走，但你整个星期都会重复这个仪式，`);
				if (outcomeKnown) {
					t.push(`so ${he2}'s <span class="pregnant">将会怀孕.</span>`);
				} else {
					t.push(`so ${he2}'很可能会怀孕。`);
				}
			}

			t.toParagraph();

			dau.devotion += 2;
			dau.trust += 5;
			t.push(`${dau.slaveName} 对 <span class="devotion inc">兴奋</span>${outcomeKnown ? `` : ` potentially`} 将有一个弟弟或妹妹要出生，而且 <span class="trust inc">grateful</span> 你完成了 ${his} 的请求，`);
			if (disobedient) {
				mom.devotion -= 4;
				mom.trust -= 4;
				t.push(`but ${mom.slaveName} <span class="devotion dec">讨厌 ${outcomeKnown ? `it's yours` : `${he2}可能怀了你的孩子`} </span> and is <span class="trust dec">terrified</span> of your control over ${his2} 身体。`);
			} else if (mom.devotion > 50 || mom.fetish === "pregnancy") {
				mom.devotion += 4;
				t.push(`而且 ${mom.slaveName} <span class="devotion inc">更加兴奋</span>，因为 ${he2} 能怀上它。`);
			} else {
				mom.devotion += 1;
				mom.trust -= 1;
				t.push(`虽然 ${mom.slaveName} <span class="trust dec">害怕你对 ${his2} 对身体的任意控制，</span> ${he2} 却感到 <span class="devotion inc">更亲近你</span>，因为 ${he2}的${fertKnown(mom) ? `` : ` potentially`} carrying the child that ${dau.slaveName}想要得如此迫切。`);
			}
			t.toParagraph();

			return t.container();
		}

		function impregDau() {
			const t = new SpacedTextAccumulator();

			t.push(`你停顿了一下。当然，你可以授予 ${his}请求，但你有更好的主意。你告知 ${him} that ${he}'ll soon have a daughter of ${his}拥有，所以${he} 不会需要一个妹妹了。`);
			if (dau.intelligence + dau.intelligenceImplant > 50) {
				t.push(`${He}'是个机灵的奴隶，立刻明白了你的意思。 ${He}`);
			} else {
				t.push(`${him} 花了几秒钟才让 ${he} 明白你的意思。当 ${he} 明白过来时，${he}`);
			}
			t.push(`露出笑容并 ${hasBothArms(dau) ? `${his} 在 ${himself} 面前紧握双手，蹦跳着` : `bounces`} eagerly.`);
			t.push(Spoken(dau, `"哦，那更好了，${Master}！我们现在就能做吗？"`));
			t.toParagraph();

			fuckDau(t);

			const outcomeKnown = fertKnown(dau) && tryKnockMeUp(dau, 100, 2, V.PC);

			if (dau.contraceptives === 1) {
				dau.contraceptives = 0;
				t.push(`你知道这可能今天不会发生，但你've already ordered ${V.assistant.name} 停止 ${his} 避孕方案，而你这一整周都会重复这个仪式。`);
				if (outcomeKnown) {
					t.push(`${He}'s <span class="pregnant">bound to end up pregnant.</span>`);
				} else {
					t.push(`${He}'恐怕最终会怀孕。`);
				}
			} else {
				t.push(`你不会知道它是否会被立即拿走，但你整个星期都会重复这个仪式，`);
				if (outcomeKnown) {
					t.push(`so ${he}'s <span class="pregnant">going to end up pregnant.</span>`);
				} else {
					t.push(`so ${he}'很可能会怀孕。`);
				}
			}
			t.toParagraph();

			dau.devotion += 5;
			dau.trust += 5;
			t.push(`${dau.slaveName}对<span class="devotion inc">overjoyed</span>感到${outcomeKnown ? `` : ` potentially`} 正在怀孕，且 <span class="trust inc">感激</span> 你理解了 ${his} 请求的心意，即使你并没有完全按照 ${he} 最初的期望行事。`);
			if (dau.fetish === "pregnancy") {
				if (!dau.fetishKnown) {
					t.push(`事实上，${he} 的 <em>如此</em> 兴奋，因为你已经开始更好地理解 ${his} 的性取向；${he} 是个 <span class="fetish gain">怀孕癖好者</span>。`);
					dau.fetishKnown = 1;
					if (dau.fetishStrength < 90) {
						dau.fetishStrength += 10;
					}
				} else if (dau.fetishStrength < 90) {
					t.push(`${His} 的怀孕癖好 <span class="fetish inc">增强了</span>，自从你 ${outcomeKnown ? `` : ` tried`} put a new baby in ${him}.`);
					dau.fetishStrength += 10;
				}
			} else if (fetishChangeChance(dau) > jsRandom(0, 100)) {
				t.push(`这一周对 ${dau.slaveName} 来说；${he} 开始发展出持续的 <span class="fetish gain">怀孕癖好</span>。`);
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

			t.push(`你向 ${dau.slaveName} 表达了你非常乐意去 ${mom.slaveName}，但你希望 ${him} 也能为你怀上一个孩子。${He} 微笑着 ${hasBothArms(dau) ? `clasps ${his} hands in front of ${himself}, bouncing` : `bounces`} eagerly.`);
			t.push(Spoken(dau, `"我们什么时候可以开始，${Master}？"`));
			t.push(`你花了几分钟让 ${him}知道你对他的期望${him} during the upcoming session; ${he} 知道即将发生的事，但 ${his} 母亲还不知道。`);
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
				t.push(`你已经命令 ${V.assistant.name} 停止她们的避孕措施，而你`);
				dau.contraceptives = 0;
				mom.contraceptives = 0;
			} else {
				t.push(`你不会立刻知道结果，但你`);
			}
			if (outcomeKnown) {
				t.push(`确信整个星期重复这一仪式将会导致 <span class="pregnant">both of them getting pregnant</span> with your children.`);
			} else {
				t.push(`希望整周重复这一仪式能让她们两人都怀上你的孩子。`);
			}

			t.toParagraph();

			dau.devotion += 2;
			dau.trust += 5;
			t.push(`${dau.slaveName} is <span class="devotion inc">excited</span> to${outcomeKnown ? `` : ` potentially`} 既有兄弟姐妹即将出生，又有一个孩子即将降生，并且 <span class="trust inc">感激</span> that you fulfilled ${his} 请求，`);
			if (disobedient) {
				mom.devotion -= 5;
				mom.trust -= 8;
				t.push(`但 ${mom.slaveName} <span class="devotion dec">讨厌你是 </span>两者${outcomeKnown ? 的父亲`` : ` possible`} children and is <span class="trust dec">terrified</span> of your control over ${his2} and ${his2} ${daughter}'s bodies.`);
			} else if (mom.devotion > 50 || mom.fetish === "pregnancy") {
				mom.devotion += 4;
				mom.trust += 2;
				t.push(`而 ${mom.slaveName} <span class="devotion inc">同样兴奋</span>于 ${his2} 即将出生的孩子和孙辈，并且 <span class="trust inc"> 希望并相信</span>你会允许 ${him2} 为 ${his2}${fertKnown(dau) ?  提供好建议`` : ` potentially`} pregnant ${daughter}.`);
			} else {
				mom.trust -= 4;
				t.push(`但 ${mom.slaveName} <span class="trust dec">害怕你对 </span>${his2} 和 ${his2} ${daughter} 身体的任意控制。`);
			}
			t.toParagraph();

			return t.container();
		}

		function decline() {
			dau.trust += 2;
			return [`你告诉 ${dau.slaveName}作为独生子女对${his}为你提供的服务感到满意，而你并不${mom.slaveName}${dau.father === SID.PC ? " again" : ""} just to make a sibling for ${him}. 像个好奴隶 ${he} is, ${he} accepts your decision and <span class="trust inc">感激</span> 你的关注。`];
		}
	}
};
