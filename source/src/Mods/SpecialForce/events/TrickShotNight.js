
App.Events.TrickShotNight = class TrickShotNight extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.SF.Toggle,
			() => V.SF.Active >= 1
		];
	}

	execute(node) {
		let r = [];
		const buyIn = 50000;
		const {
			HeA
		} = getPronouns(assistant.pronouns().main).appendSuffix("A");
		const shootChance = Math.max(25 + V.PC.skill.warfare * 0.2, 25 + V.PC.skill.warfare * 0.65); // Odds increase slowly up to 0 skill, then greatly after. Always some odds to succeed or fail.

		App.Events.addParagraph(node, [`尽管你有直达电梯，但与特种部队大多数成员的接触仍然相对稀少。除了在火力基地里互相点头致意和偶尔的简报之外，你的${V.SF.Lower}享有一定程度的自主权。`]);

		r.push(`在一个格外懒散的晚上，你被${V.assistant.name}的消息提醒惊动了。`);
		if (V.assistant.personality > 0) {
			r.push(`"${properMaster()}，来自${V.SF.Lower}的消息。" ${HeA}停顿了一下才继续。"看起来他们是在问你愿不愿意参加他们的花式投篮之夜。"`);
		} else {
			r.push(`它通知你，${V.SF.Lower}发来消息，邀请你参加他们的花式射击之夜。`);
		}
		App.Events.addParagraph(node, r);

		const choices = [];
		choices.push(new App.Events.Result(`礼貌拒绝`, decline));
		if (V.cash < buyIn) {
			choices.push(new App.Events.Result(null, null, "你缺乏参加所需的资金。"));
		} else {
			choices.push(new App.Events.Result(`参加花式投篮之夜`, attend, `参加花式射击之夜将花费 ${cashFormat(buyIn)}。`));
		}
		App.Events.addResponses(node, choices);

		function decline() {
			return `你告知${V.SF.Lower}你不打算参加。不久之后，你收到对方的消息，说邀请长期有效，欢迎你改天晚上再来加入。`;
		}

		function attend() {
			const frag = new DocumentFragment();
			App.Events.addParagraph(frag, [`你吩咐 ${V.assistant.name} 去通知 ${V.SF.Lower}，说你将出席他们的特技射击之夜；在顶层公寓处理完事务后，你动身前往火力基地。基地里的气氛很随意，尤其与你平时见他们的那些场合相比，不过你的特种部队作为雇员对你仍然保持着一定程度的礼数。最终，你和几名 ${V.SF.Lower} 军官在桌边落了座，把你带来的 <span class="cash">${cashFormat(buyIn)}</span> 装进弹夹。剩下要做的就是决定今晚的策略。`]);

			const choices = [];
			choices.push(new App.Events.Result(`稳妥行事`, safe));
			if (random(1, 100) < shootChance) {
				choices.push(new App.Events.Result(`加大赌注`, ante));
			}
			App.Events.addResponses(frag, choices);
			return frag;

			function safe() {
				if (random(1, 100) > shootChance) {
					repX(5000, "event");
					cashX(-25000, "event");
					return `尽管你试图减轻风险并尽可能采取最安全的射击方式，但今晚似乎命运女神与你作对。然而，当你最后一颗子弹射出时，一些特种部队成员递给你几颗子弹，让你继续在今晚的游戏中坚持下去。你可能失去了大部分的¤，但看起来你<span class="reputation inc">交到了一些朋友。</span>`;
				} else {
					const winnings = buyIn * 2;
					repX(5000, "event");
					cashX(winnings, "event");
					return `虽然你一晚上都凭着对精准度的细心把握稳扎稳打，但在好几杆关键的近距离对决中，最终决定胜负的仍是运气。遗憾的是，你一丝不苟的打法限制了你赢取更大彩头机会，这一晚下来，你只比来时多赢了 <span class="cash inc">${cashFormat(winnings)}</span>，还有 <span class="reputation inc">你特种部队的敬意。</span>`;
				}
			}

			function ante() {
				const frag = new DocumentFragment();
				let r = [];
				const genParam = {
					minAge: 25, maxAge: 35, ageOverridesPedoMode: 1, race: "nonslave", disableDisability: 1
				};
				const soldier = GenerateNewSlave(V.seeDicks !== 100 ? "XX" : "XY", genParam);
				soldier.origin = "$He 在一场花式击球游戏中把 $himself 当作抵押品，结果输了。";
				soldier.career = "a soldier";
				soldier.indentureRestrictions = 2;
				soldier.indenture = 52;
				soldier.devotion = random(45, 60);
				soldier.trust = random(55, 65);
				setHealth(soldier, jsRandom(60, 80), 0, undefined, 0, jsRandom(10, 30));
				soldier.muscles = 60;
				if (soldier.weight > 130) {
					soldier.weight -= 100;
					soldier.waist = random(-10, 50);
				}
				soldier.anus = 0;
				soldier.skill.anal = 0;
				soldier.skill.whoring = 0;
				soldier.skill.combat = 70;
				soldier.accent = random(0, 1);
				soldier.behavioralFlaw = "arrogant";
				soldier.hLength = 1;
				soldier.hStyle = "buzzcut";
				soldier.clothes = "a military uniform";
				App.Events.drawEventArt(frag, soldier);

				const {
					He,
					he, his
				} = getPronouns(soldier);

				r.push(`一些激进的打法，加上你那善于挑逗、激怒其他玩家的本事，让你获得了巨额收益；随着局势的升级，你的对手中除了一个之外都已经弃牌。唯一仍在竞争的玩家，是个狡猾的老雇佣兵，经历过 ${his} 场足以令常人胆寒的战斗，无论是战场还是射击场，他都曾浴血奋战。然而，${He} 的子弹已经所剩无几，而 ${he} 将不得不以别的东西作为抵押——或许是血肉之躯，或许是自己的尊严，来继续这场赌局。`);
				App.Events.addParagraph(frag, r);

				App.Events.addResponses(frag, [
					new App.Events.Result(`一年的奴役`, serve),
					new App.Events.Result(`扣除 ${his} 的工资`, wages)
				]);
				return frag;

				function serve() {
					const frag = new DocumentFragment();
					let r = [];
					if (random(1, 100) > shootChance) {
						r.push(`尽管你巧妙地周旋才走到这一步，但最终胜负还是取决于运气。然而这次幸运女神没有站在你这边。胜利者粗暴地扫走${his}战利品，手指沾满你被撕裂的血肉和黏液，其他特种部队成员则冷笑着拍着你的背，用沾满你精液和血的双手拍打你那被折断的肋骨，对你的失败表示“慰问”。虽然你可能损失了¤，但看来你<span class="green">交到了一些朋友。</span>`);
						repX(5000, "event");
						cashX(-buyIn, "event");
					} else {
						soldier.clothes = "no clothing";
						App.Events.refreshEventArt(soldier);
						r.push(`尽管你凭借巧妙的周旋才走到这个位置，但最终的胜利还是取决于运气。然而这一次，幸运让你成为了赢家。结果宣布后，房间里一片寂静，但过了片刻，你的对手打破沉默，开玩笑说做你的奴隶大概比替 ${V.arcologies[0].name} 卖命要轻松些。一阵尴尬的笑声过后，夜晚继续下去；到最后，你这位前任雇佣兵随你一同返回顶层公寓，准备接受处理，开始 ${his} 作为你的性奴的新生活。${He} 不再年轻，但 ${he} 身板硬朗，而且因为 ${his} 在 ${V.SF.Lower} 服役的经历，倒也不太提防你。`);
						r.push(App.UI.newSlaveIntro(soldier));
					}
					IncreasePCSkills('warfare', 1);
					App.Events.addParagraph(frag, r);
					return frag;
				}

				function wages() {
					IncreasePCSkills('warfare', 1);
					if (random(1, 100) > shootChance) {
						repX(5000, "event");
						cashX(-buyIn, "event");
						return `尽管你巧妙地运筹帷幄才走到这个位置，但最终的胜利终究取决于运气。然而这一次，幸运没有站在你这边。当胜利者粗暴地抢走${his}战利品时，其他特种部队成员冷笑着拍了拍你的背，用沾满汗水和血腥的手掌狠狠地揉搓你的肩膀，对你的失败表示嘲讽和慰问。虽然你可能失去了你的¤，但看来你<span class="reputation inc">交到了一些朋友——那些在你被剥夺得一无所有时，仍然愿意用沾满你体液的双手与你握手的家伙。</span>`;
					} else {
						repX(10000, "event");
						cashX(buyIn, "event");
						return `尽管你凭借娴熟的周旋才走到这一步，但最终胜负仍取决于运气。不过这一次，幸运让你成为了赢家。你的对手优雅地接受了${his}的失败，还向${his}的战友开玩笑说，${he}接下来几个月都要穿着${his}内裤作战了，他们爆发出的哄笑声充满了房间。虽然你拿走了绝大部分的¤，但你的特种部队也<span class="reputation inc">与你相处得很愉快。</span>`;
					}
				}
			}
		}
	}
};
