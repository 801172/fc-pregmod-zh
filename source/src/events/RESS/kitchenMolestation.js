// cSpell:ignore rapey, tighter-assed

App.Events.RESSKitchenMolestation = class RESSKitchenMolestation extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.cockFeeder > 0,
			() => V.universalRulesConsent === 0
		];
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				s => s.rules.release.slaves !== 0,
				hasAnyArms,
				canWalk,
				canTalk,
				s => s.devotion > 50,
				s => s.fetish === "sadist" || s.fetish === "dom" || s.energy > 95,
				s => canPenetrate(s) || s.dick === 0
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, His, his, him, himself
		} = getPronouns(eventSlave);
		const {
			HeU, heU, hisU, himU, himselfU
		} = getNonlocalPronouns(V.seeDicks).appendSuffix('U');
		const belly = bellyAdjective(eventSlave);
		const targetJobs = ["be a servant", "成为从属奴隶", "get milked", "在教室里学习", "please you", "rest in the spa", "rest", "serve in the club", "serve the public", "take classes", "whore", "work a glory hole", "work as a servant", "work in the brothel"];
		const targetSlaves = getSlaves().filter(s => targetJobs.includes(s.assignment) && s.ID !== eventSlave.ID);
		const PC = V.PC;

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		let t = [];

		t.push(App.UI.DOM.slaveDescriptionDialog(eventSlave));
		t.push(`是个饥渴的婊子，而且${he}对${he}怎么获得快感并不特别挑剔。由于其他奴隶不允许反抗${his}的小动作，${he}便常在饭点前后徘徊在厨房里。因为每个人都得从阳具状的食物分配器里吸食饭菜，每个奴隶每天都必须花几分钟待在厨房里，面朝墙壁，后庭毫无防备。${eventSlave.slaveName}会尽${his}所能尽早赶到，并尽可能快地吃完，这样${he}就能接着玩弄任何吃得较慢的人。`);
		App.Events.addParagraph(node, t);
		t = [];

		t.push(`你决定去参观一下${his}的方法。当你到达时，${he}已经吃过了，并且至少达到了一次高潮。当你观看时，${he}`);
		if (canPenetrate(eventSlave) && eventSlave.prostate > 0) {
			t.push(`推了推自己的手指 ${his} 肛门，用前列腺刺激来强迫 ${himself} 再次变硬，一旦完成，便开心地转过去挑选一个慢吞吞的食客来插`);
		} else {
			t.push(`慵懒地玩弄着${himself}，将${his} ${hasBothArms(eventSlave) ? "hands" : "hand"}滑过各个脆弱的臀部，然后挑选一个受害者粗暴地用手指插入。`);
		}
		App.Events.addParagraph(node, t);
		t = [];

		App.Events.addResponses(node, [
			new App.Events.Result(`改进 ${his} 的虐待小游戏`, improve),
			canDoAnal(eventSlave)
				? new App.Events.Result("关于同意的规则对双方都适用", turnTables, analVirginWarning())
				: new App.Events.Result()
		]);

		function improve() {
			t = [];
			let virgins;
			let chaste;
			let anusOnly;
			let doubleAnal;
			let pussyOnly;
			let doubleVaginal;
			let subLove;

			t.push(`你暂时离开了，但在下一顿饭时间，甚至比${he}还早就出现了。你关闭了除一个之外的所有阳具式喂食器，并宣布一项法令。你宣布，仅在这一顿饭，${eventSlave.slaveName}要躺在唯一还运作的喂食器前，${canPenetrate(eventSlave) ?`${his} cock in the air` : `with a dildo jutting up from ${his} crotch`} 为了进食，每个奴隶都必须骑在 ${eventSlave.slaveName} 只要花上足够的时间把他们下面的东西吸干 ${eventSlave.belly >= 5000 ? `meal (given the ${belly} mass jutting from ${his} 中间，那场面应该相当壮观)` : "meal"}.`);
			t.push(`${eventSlave.slaveName} 张着嘴呆呆地看了你许久，看上去就像 ${he} wants to <span class="hotpink">declaim a speech of thanks,</span> but you cut ${him} off by pointing peremptorily at ${his} place; ${he} almost runs over, ${his} <span class="mediumaquamarine">trust in your whim</span> nearly absolute. But the true shape of your plan isn't apparent yet. When the first slave seats ${himselfU} on ${eventSlave.slaveName} 并开始吮吸分配器上的假阳具，你蹲在后面 ${himU} and insert yourself as well; the bitch is now airtight. ${HeU} 因不适而干呕呛咳，但仍继续卖力地吞吐，直到 ${heU} gets ${hisU} 咽下餐食，挣扎着从三根假阳具上脱身 ${heU} has in ${himU}. 下一个排队的人有些忐忑地开始动手: 就这样一个接一个奴隶地继续下去。`);

			for (const s of targetSlaves.values()) {
				if (hasAnyLegs(s) && s.relationship !== -3) {
					if (canDoAnal(s) && canDoVaginal(s)) {
						if (s.anus === 0 && s.vagina === 0) {
							virgins = true;
						} else if (s.vagina === 0) {
							virgins = true;
							anusOnly = true;
							seX(s, "anal", eventSlave, "penetrative");
							seX(s, "anal", PC, "penetrative");
							if (canPenetrate(PC)) {
								tryKnockMeUp(s, 5, 1, V.PC);
							}
							if (canPenetrate(eventSlave)) {
								tryKnockMeUp(s, 5, 1, eventSlave);
							}
							if (s.anus === 1) {
								s.trust -= 2;
								doubleAnal = true;
							}
						} else if (s.anus === 0) {
							virgins = true;
							pussyOnly = true;
							seX(s, "vaginal", eventSlave, "penetrative");
							seX(s, "vaginal", PC, "penetrative");
							if (canPenetrate(PC)) {
								tryKnockMeUp(s, 5, 0, V.PC);
							}
							if (canPenetrate(eventSlave)) {
								tryKnockMeUp(s, 5, 0, eventSlave);
							}
							if (s.vagina === 1) {
								s.trust -= 2;
								doubleVaginal = true;
							}
						} else {
							seX(s, "anal", eventSlave, "penetrative");
							seX(s, "vaginal", eventSlave, "penetrative");
							if (canPenetrate(PC)) {
								tryKnockMeUp(s, 5, 2, V.PC);
							}
							if (canPenetrate(eventSlave)) {
								tryKnockMeUp(s, 5, 1, eventSlave);
							}
						}
					} else if (canDoVaginal(s)) {
						pussyOnly = true;
						seX(s, "vaginal", eventSlave, "penetrative");
						seX(s, "vaginal", PC, "penetrative");
						if (canPenetrate(PC)) {
							tryKnockMeUp(s, 5, 0, V.PC);
						}
						if (canPenetrate(eventSlave)) {
							tryKnockMeUp(s, 5, 0, eventSlave);
						}
						if (s.vagina === 1) {
							s.trust -= 2;
							doubleVaginal = true;
						}
					} else if (canDoAnal(s)) {
						anusOnly = true;
						seX(s, "anal", eventSlave, "penetrative");
						seX(s, "anal", PC, "penetrative");
						if (canPenetrate(PC)) {
							tryKnockMeUp(s, 5, 1, V.PC);
						}
						if (canPenetrate(eventSlave)) {
							tryKnockMeUp(s, 5, 1, eventSlave);
						}
						if (s.anus === 1) {
							s.trust -= 2;
							doubleAnal = true;
						}
					} else {
						chaste = true;
					}
					if (s.fetishKnown === 1 && s.fetish === Fetish.SUBMISSIVE) {
						s.devotion++;
						subLove = true;
					}
				}
			}

			if (virgins) {
				t.push(`你让还是处女的${chaste ? "and chaste slaves" : ""}紧紧并拢大腿，稍微磨蹭一番了事，而不是就这样捅破她们的穴。`);
			} else if (chaste) {
				t.push(`你那些贞洁的奴隶如果无法容纳，就会紧紧并拢大腿进行一点摩擦。`);
			}
			if (anusOnly) {
				t.push(`那些没有阴蒂的奴隶被迫同时接受你和 ${eventSlave.slaveName} 的肛交。`);
				if (doubleAnal) {
					t.push(`有经验的肛交者可以轻松承受，但你那些更紧的奴隶<span class="gold">被肛交时的疼痛吓坏了</span>。`);
				}
			}
			if (pussyOnly) {
				t.push(`那些有禁区的奴隶的肛门很快被你和${eventSlave.slaveName}探索到她们的阴道深处。`);
				if (doubleVaginal) {
					t.push(`有经验的妓女可以很好地承受双重插入，但你那些更紧的奴隶因被迫承受的拉伸程度而感到<span class="gold">害怕</span>。`);
				}
			}
			if (subLove) {
				t.push(`你的顺从者则相反，认为这是<span class="hotpink">一顿值得铭记的美餐。</span>`);
			}

			eventSlave.devotion += 4;
			eventSlave.trust += 4;
			return t;
		}

		function turnTables() {
			t = [];

			t.push(`你告诉 ${eventSlave.slaveName} 爬上厨房台面并张开 ${his} 双腿。 ${He} catches something in the tone of your voice and looks frightened, but obeys. You then make several conversational observations, as though for no particular reason, to the rest of the slaves. First, you point out, the consent rule works for everyone: 假设，他们不需要问 ${eventSlave.slaveName} ${his} permission to fuck ${his} ass, just like ${he} 在用餐时不必征求他们的许可就可以猥亵他们。 (此时 ${eventSlave.slaveName}'s fear deepens into obvious <span class="gold">terror.</span>) Second, you have decided ${eventSlave.slaveName} 在所有人都吃完饭之前不会从台面上下来 — and anything else they wish to do in the kitchen. And third, you conclude, any number of large strap-ons and dildos can be found in the kitchen cabinets. There is a general rush for these; you tell ${eventSlave.slaveName}, whose`);
			if (eventSlave.lips > 40) {
				t.push(`bimbo`);
			} else if (eventSlave.lips > 20) {
				t.push(`big`);
			} else if (eventSlave.lips > 10) {
				t.push(`soft`);
			}
			t.push(`嘴唇颤抖着，想在之后来见你 ${he}'s done here. About an hour later, ${he} 一瘸一拐地走进你的办公室，你告诉 ${him} to show you ${his} 肛门。 ${His} 长期以来在用餐时间被骚扰的目标并未得到宽恕; they weren't stupid enough to damage ${him}, but that's one well-gaped butthole. You fuck it anyway, and ${he}'s too tired and desensitized to care. Your less trusting slaves carefully consider the rules, and realize that there's a <span class="mediumaquamarine">built-in mechanism for correction:</span> 如果有人太过分想强奸她们，她们也可以反过来强奸他们。`);
			t.push(VCheck.Anal(eventSlave, 20));

			if (canGetPregnant(eventSlave) && eventSlave.mpreg === 1) {
				const pregSources = targetSlaves.filter(s => canPenetrate(s));
				if (pregSources.size > 0) {
					tryKnockMeUp(eventSlave, 50, 1, pregSources.randomValue());
				}
			}
			for (const slave of targetSlaves.values()) {
				if (slave.trust < 50) {
					slave.trust += 4;
				}
			}
			if (eventSlave.anus === 1) {
				t.push(`可怜的${eventSlave.slaveName}的屁眼<span class="lime">事后就不太一样了</span>。`);
				eventSlave.anus += 1;
			}
			eventSlave.trust -= 5;
			return t;
		}

		function analVirginWarning() {
			if (eventSlave.anus === 0) {
				return `此选项将剥夺 ${his} 的肛门处女膜`;
			}
		}
	}
};
