
App.Events.REPokerNight = class REPokerNight extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.mercenaries > 0
		];
	}

	execute(node) {
		let r = [];
		const buyIn = 5000;
		const {
			HeA
		} = getPronouns(assistant.pronouns().main).appendSuffix("A");

		r.push(`尽管你的雇佣兵持续存在于你的生态建筑中，但与他们的互动相对稀少。除了在街上互相点头致意和偶尔的简报之外，你的 ${V.mercenariesTitle} 享有一定程度的自主权。`);

		App.Events.addParagraph(node, r);
		r = [];

		r.push(`在一个格外懒散的晚上，你被${V.assistant.name}的消息提醒惊动了。`);
		if (V.assistant.personality > 0) {
			r.push(`“${properMaster()}，来自你的${V.mercenariesTitle}的一条消息。”${HeA}停顿了一下才继续说道，“他们似乎是在问你愿不愿意参加他们的扑克之夜。”`);
		} else {
			r.push(`${HeA} 通知你，${V.mercenariesTitle}发来消息，邀请你参加他们的扑克之夜。`);
		}

		App.Events.addParagraph(node, r);

		const choices = [];
		choices.push(new App.Events.Result(`礼貌拒绝`, decline));
		if (V.cash < buyIn) {
			choices.push(new App.Events.Result(null, null, "你缺少参加高额赌注扑克局所需的资金。"));
		} else {
			choices.push(new App.Events.Result(`参加扑克之夜`, attend, `参加扑克之夜将花费 ${cashFormat(buyIn)}。`));
		}
		App.Events.addResponses(node, choices);

		function decline() {
			return `你告知${V.assistant.name}你不打算参加。不久之后，你收到来自${V.mercenariesTitle}的消息，说邀请长期有效，欢迎你改天晚上再参加。`;
		}

		function attend() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你指示${V.assistant.name}通知你的${V.mercenariesTitle}，你将参加他们的扑克之夜；在顶层公寓处理完事务后，你下到兵营。毫不意外，兵营里的气氛很随意，尤其与生态建筑上流社会常见的高赌注牌局相比，不过你的雇佣兵作为你的雇员，对你仍保持一定礼节。最终，你和几名${V.mercenariesTitle}军官在桌边坐下，把你的${cashFormat(buyIn)}换成筹码。现在只剩下决定今晚的策略了。`);
			App.Events.addParagraph(frag, r);

			App.Events.addResponses(frag, [
				new App.Events.Result(`稳妥行事`, safe),
				new App.Events.Result(`加大赌注`, ante)
			]);
			return frag;

			function safe() {
				const frag = new DocumentFragment();
				let r = [];
				if (random(1, 100) > 50) {
					r.push(`尽管你竭力规避风险、尽量采取最稳妥的打法，今晚幸运女神似乎偏偏与你作对。然而，即便你输光了最后一个筹码，你的佣兵们还是凑了几个筹码给你，让你能继续玩到深夜。你或许输掉了大部分 ¤，但看来你<span class="reputation inc">交到了一些朋友。</span>`);
					repX(5000, "event");
					cashX(-2500, "event");
				} else {
					r.push(`尽管你对风险的谨慎眼光让你撑过了整个晚上，但最终在几手接近的牌局中，决定胜负的还是幸运女神。不幸的是，你一丝不苟的打法限制了你赢得更大彩金的机会，这个晚上结束时，你只比来时多带了${cashFormat(1000)}，以及<span class="reputation inc">你的雇佣兵的敬意。</span>`);
					repX(500, "event");
					cashX(1000, "event");
				}
				App.Events.addParagraph(frag, r);
				return frag;
			}

			function ante() {
				const frag = new DocumentFragment();
				let r = [];
				const genParam = {
					minAge: 38, maxAge: 43, ageOverridesPedoMode: 1, race: "nonslave", disableDisability: 1
				};
				const slave = GenerateNewSlave((V.seeDicks !== 100) ? "XX" : "XY", genParam);
				slave.origin = "$He在一场扑克赌局中将$himself作为抵押品，结果输掉了。";
				slave.career = "a soldier";
				slave.indentureRestrictions = 2;
				slave.indenture = 52;
				slave.devotion = random(25, 40);
				slave.trust = random(35, 45);
				setHealth(slave, jsRandom(60, 80), 0, undefined, 0, 10);
				slave.muscles = 50;
				if (slave.weight > 130) {
					slave.weight -= 100;
					slave.waist = random(-10, 50);
				}
				slave.anus = 0;
				slave.skill.anal = 0;
				slave.skill.whoring = 0;
				slave.skill.combat = 70;
				slave.accent = random(0, 1);
				slave.behavioralFlaw = "arrogant";
				slave.hLength = 1;
				slave.hStyle = "strip";
				slave.hLength = 5;
				slave.custom.tattoo = "$He身上有许多来自不同雇佣兵公司的纹身。";
				slave.clothes = "a military uniform";
				App.Events.drawEventArt(frag, slave);

				const {
					He,
					he, his
				} = getPronouns(slave);

				r.push(`一些激进的打法，加上你那擅长挑逗和激怒对手的手段，让你赢得了一大笔钱；随着局势一步步升级，你的对手中只剩下最后一个还在坚持的人——一个狡猾的老雇佣兵，他曾在战场上和牌桌上经历过 ${his} 次足以改变命运的较量。然而，此时 ${He} 的筹码已经所剩无几，而 ${he} 将不得不以别的东西作为抵押，继续这场赌局。那东西或许不是金钱，而是某种更私密、更令人羞辱的赌注。`);
				App.Events.addParagraph(frag, r);

				const choices = [];
				choices.push(new App.Events.Result(`一年的奴役`, serve));
				choices.push(new App.Events.Result(`扣除 ${his} 的工资`, wages));
				App.Events.addResponses(frag, choices);
				return frag;

				function serve() {
					const frag = new DocumentFragment();
					let r = [];
					if (random(1, 100) > 50) {
						r.push(`尽管你巧妙地周旋才走到这一步，但最终胜负还是取决于运气。然而这次幸运女神没有站在你这边。胜利者收走${his}战利品时，其他雇佣兵拍拍你的背，对你的失败表示慰问。虽然你可能损失了¤，但看来你<span class="reputation inc">交到了一些朋友。</span>`);
						repX(5000, "event");
						cashX(-5000, "event");
						App.Events.addParagraph(frag, r);
					} else {
						slave.clothes = "no clothing";
						App.Events.refreshEventArt(slave);
						r.push(`尽管你巧妙地运筹帷幄才走到这个位置，最终胜负仍取决于运气。不过这一次，幸运让你成为了胜利者。结果宣布时，房间里一片寂静，但过了一会儿，你的对手打破沉默，开玩笑说当你的奴隶可能比为 ${V.arcologies[0].name} 而战更轻松。一阵尴尬的笑声之后，夜晚继续，最后你的前雇佣兵与你一同返回顶层公寓，接受处理，并开始 ${his} 作为你的性仆的新生活。${He} 不再年轻，但 ${he} 很强悍，而且由于 ${his} 在 ${V.mercenariesTitle} 的服役经历，对你不存戒心。`);
						App.Events.addParagraph(frag, r);
						frag.appendChild(App.UI.newSlaveIntro(slave));
					}
					return frag;
				}

				function wages() {
					const frag = new DocumentFragment();
					let r = [];
					if (random(1, 100) > 50) {
						r.push(`尽管你巧妙地周旋才走到这一步，但最终胜负还是取决于运气。然而这次幸运女神没有站在你这边。胜利者收走${his}战利品时，其他雇佣兵拍拍你的背，对你的失败表示慰问。虽然你可能损失了¤，但看来你<span class="reputation inc">交到了一些朋友。</span>`);
						repX(5000, "event");
						cashX(-5000, "event");
					} else {
						r.push(`尽管你凭借娴熟的手段才走到这一步，但最终的胜负终究取决于运气。不过这一次，幸运让你成为了赢家。你的对手优雅地接受了${his}失败，还向${his}同伴开玩笑说，${he}接下来几个月只能穿着${his}内裤战斗了，他们爆发的笑声充满了房间。虽然你拿走了¤的大头，但你的雇佣兵也<span class="reputation inc">和你相处得很愉快。</span>`);
						repX(1000, "event");
						cashX(5000, "event");
					}
					App.Events.addParagraph(frag, r);
					return frag;
				}
			}
		}
	}
};
