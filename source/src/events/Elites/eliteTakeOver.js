App.Events.eliteTakeOver = class eliteTakeOver extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => FutureSocieties.isActive('FSRestart'),
			() => V.failedElite > 300,
			() => V.eugenicsFullControl !== 1
		];
	}

	execute(node) {
		const container = App.UI.DOM.appendNewElement("div", node);
		let r = [];
		/* Elites */
		let eliteTotal = 12;
		let eliteDead = 0;
		let eliteVegetable = 0;
		let mercenariesMessageSent = 0;
		let specialForcesMessageSent = 0;
		V.nextButton = " ";
		const {
			He,
			he, his
		} = getPronouns(S.Bodyguard ? S.Bodyguard : {pronoun: App.Data.Pronouns.Kind.neutral});

		let pregSurrender = 0; // preg/lobotomization check
		r.push(`你早就知道这一天会到来。身边围绕着有权势的人有其好处，但也构成了明显的威胁。你进门时听到他们低声议论，你看到他们找借口离开你的身旁，而最近他们一直公然怀有敌意。社会精英${(V.arcologies[0].FSNeoImperialistLaw2 === 1) ? ", 多半还有你那帮一向爱算计的男爵们在背后支持," : ""}已经转而对付你。`);
		App.Events.addNode(container, r, "div");
		r = [];
		r.push(`你从办公桌前抬起头，办公室紧锁的门打开了，十几个人肆无忌惮地走进你的视野。`);
		if (S.Bodyguard) {
			r.push(`${S.Bodyguard.slaveName} 站在你和他们之间。那群人的首领只瞪了一眼，${he} 就退开了，眼睛盯着地面。`);
		}
		App.Events.addNode(container, r, "div");
		r = [];
		if (V.PC.pregSource === SID.PC || V.PC.pregSource === SID.ELITE) {
			if (V.PC.refreshmentType === 0) {
				r.push(`吸一口新鲜的${V.PC.refreshment}，`);
			} else if (V.PC.refreshmentType === 1) {
				r.push(`喝下一杯新鲜的${V.PC.refreshment}，`);
			} else if (V.PC.refreshmentType === 2) {
				r.push(`咬一口新鲜的${V.PC.refreshment}，`);
			} else if (V.PC.refreshmentType === 3) {
				r.push(`吸食一条${V.PC.refreshment}，`);
			} else if (V.PC.refreshmentType === 4) {
				r.push(`往你手臂注射一剂${V.PC.refreshment}，`);
			} else if (V.PC.refreshmentType === 5) {
				r.push(`吞下一根${V.PC.refreshment}，`);
			} else if (V.PC.refreshmentType === 6) {
				r.push(`将一片${V.PC.refreshment}放在舌下，`);
			}
			r.push(`你迎接相当不受欢迎的客人。`);
			App.Events.addParagraph(container, r);
			r = [];
			r.push(`“你已不配成为我们社会的一员。但你体内怀着我们的一名继承人。对某些人来说这是个难题，不过我们已经解决了这个问题。”`);
			App.Events.addNode(container, r, "div");
			r = [];
			r.push(`他最后说的那是什么？现在越来越难思考了。那${V.PC.refreshment}……被下药了……你瘫倒在书桌上，失去意识。`);
			App.Events.addNode(container, r, "div");
			r = [];
			if (S.Bodyguard) {
				r.push(`一阵剧痛和肾上腺素飙升把你拉回现实。你偷偷瞄了一眼，目睹${S.Bodyguard.slaveName}正勇敢地试图保护你，尽管`);
				if (hasAnyProstheticLimbs(S.Bodyguard)) {
					r.push(`${his}的机械义体正在被锁定。`);
				} else {
					r.push(`压倒性的劣势。`);
				}
				r.push(`当${he}和他们的首领挣扎着靠近你的书桌时，他的左轮手枪和一支注射器被撞落到你的桌上。看来给你下药并不是他们最初的想法。随着${S.Bodyguard.slaveName}的冒险一搏，你的命运又回到了自己手中。`);
			} else {
				r.push(`你余生都将作为社会精英的繁育者度过；双眼被挖去，舌头被割下，彻底沦为瞎子与哑巴。你比奴隶高一级，却仍远远低于你的主人。考虑到各种可能，你的生活还不算太糟——你最忠心的两名奴隶被一同带来，他们将日夜服侍你，让你感到愉悦，你也会受到相当不错的待遇。不过一旦你的卵子干涸，你所剩无几的用处很可能就到头了。最好别想太多。`);
				pregSurrender = 1;
				V.ui = "start";
				App.Events.addParagraph(container, r);
				r = [];
				App.UI.DOM.appendNewElement("p", container, "游戏结束", "bold");
			}
		} else {
			r.push(`领头人把手伸进外套，取出一支注射器——你认出那是用于脑叶切除术的强效药物——放在你的左边。他又从腰间拔出一把六膛左轮手枪，装上五颗子弹，转动弹巢，放在你的右边。`);
			App.Events.addNode(container, r, "div");
			r = [];
			r.push(`“你已经不配再作为我们社会的一员存在。你清楚，绝不能允许你传播任何信息。但我们并非毫无怜悯；我们其中一名成员对你产生了浓厚的兴趣，想要你成为她的宠物。你可以选择彻底丧失理智，卑微地服侍她，直到她对你感到厌倦，甚至丢掉性命；或者，你也可以冒生命危险，依然乖乖地做她的奴仆。现在，立刻做出你的选择。”`);
		}
		App.Events.addParagraph(container, r);

		if (pregSurrender === 0) {
			App.UI.DOM.appendNewElement("div", container, "你决定");

			const choices = [];
			if (S.Bodyguard) {
				if (V.PC.pregSource === SID.PC || V.PC.pregSource === SID.ELITE) {
					choices.push(new App.Events.Result(null, null, `${S.Bodyguard.slaveName}已经在竭尽${his}所能来救你。`));
				} else {
					choices.push(new App.Events.Result(`尝试向你的保镖 ${S.Bodyguard.slaveName} 发信号`, BG));
				}
			}
			if (V.mercenaries >= 1) {
				choices.push(new App.Events.Result(`向${V.mercenariesTitle}的领袖发送消息`, mercenaries));
			}
			if (V.SF.Toggle && V.SF.Active >= 1) {
				choices.push(new App.Events.Result(`向 ${App.Mods.SF.SFC()} 发送消息`, SF));
			}
			if (V.PC.pregSource !== SID.PC && V.PC.pregSource !== SID.ELITE) {
				choices.push(new App.Events.Result(`试着激怒他们。`, enrage));
			}
			choices.push(new App.Events.Result(`做最后的抵抗`, finalStand));
			choices.push(new App.Events.Result(`屈服`, giveIn));
			App.Events.addResponses(container, choices);
		}
		function BG() {
			$(container).empty().append(eliteTakeOverFight("bodyguard"));
			return [];
		}
		function mercenaries() {
			$(container).empty().append(eliteTakeOverFight("mercenaries"));
			return [];
		}
		function SF() {
			$(container).empty().append(eliteTakeOverFight("SF"));
			return [];
		}
		function enrage() {
			$(container).empty().append(eliteTakeOverFight("enrage"));
			return [];
		}
		function finalStand() {
			$(container).empty().append(eliteTakeOverFight("最后的抵抗"));
			return [];
		}
		function giveIn() {
			$(container).empty().append(eliteTakeOverFight("屈服"));
			return [];
		}
		function eliteTakeOverFight(finalChoice) {
			const node = new DocumentFragment();
			let r = [];
			let bgSignaled;
			let eliteEnraged;

			switch (finalChoice) {
				case "bodyguard": {
					const roll = random(0, 100);
					if (V.PC.career === "mercenary") {
						r.push(`由于你之前担任雇佣兵的经历，你能够成功向 ${S.Bodyguard.slaveName} 发出信号而不被精英们察觉。`);
						bgSignaled = 1;
					} else if (V.PC.skill.warfare >= 100 && roll > 20) {
						r.push(`由于你对战争的精通，你成功地向${S.Bodyguard.slaveName}发出了信号，而没有引起精英们的注意。`);
						bgSignaled = 1;
					} else if (V.PC.skill.warfare >= 60 && roll > 30) {
						r.push(`凭借你对战争的精通，你成功地向${S.Bodyguard.slaveName}发出了信号，而没有被精英们察觉。`);
						bgSignaled = 1;
					} else if (V.PC.skill.warfare >= 30 && roll > 40) {
						r.push(`由于你有一些战争技能，你得以成功向${S.Bodyguard.slaveName}发出信号，而没有引起精英们的注意。`);
						bgSignaled = 1;
					} else if (V.PC.skill.warfare >= 10 && roll > 50) {
						r.push(`由于你有一点战争技能，你成功向${S.Bodyguard.slaveName}发出了信号，而没有引起精英们的注意。`);
						bgSignaled = 1;
					} else if (V.PC.skill.warfare < 10 && roll > 60) {
						r.push(`全靠运气，以及你对战争课程仅存的一点记忆，你们成功向${S.Bodyguard.slaveName}发出了信号，而没有被精英们发现。`);
						bgSignaled = 1;
					} else {
						r.push(`其中一个精英喊道："你他妈到底想干什么？" 好吧，这个选项就这样没了。`);
						bgSignaled = 0;
					}
					App.Events.addNode(node, r, "div");
					r = [];
					r.push(`然后你拿起左轮手枪，迅速瞄准。`);
					break;
				}
				case "mercenaries":
					r.push(`你迅速给你${V.mercenariesTitle}的首领发了一条信息，说明你的处境，然后你拿起左轮手枪，迅速瞄准。`);
					mercenariesMessageSent = 1;
					break;
				case "SF":
					r.push(`你快速发送了一条消息给`);
					App.Mods.SF.SFC();
					r.push(`关于你的处境，然后你拿起左轮手枪迅速瞄准。`);
					specialForcesMessageSent = 1;
					break;
				case "enrage":
					if (["摩天生态城主", "BlackHat", "capitalist", "celebrity", "儿童妓女", "escort", "gang", "hacker", "hoodlum", "医疗助手", "medicine", "prostitute", "富家子弟", "新星", "信托基金", "wealth"].includes(V.PC.career)) {
						r.push(`你很清楚该说什么来激怒他们。`);
						eliteEnraged = 1;
					} else if (random(0, 100) > 50) {
						r.push(`你成功选对了话语来激怒他们。`);
						eliteEnraged = 1;
					} else {
						r.push(`你试图激怒他们，但你的话毫无效果。`);
						eliteEnraged = 0;
					}
					App.Events.addNode(node, r, "div");
					r = [];
					r.push(`然后你拿起左轮手枪，迅速瞄准。`);
					break;
				case "final stand":
					r.push(`你拿起左轮手枪，迅速瞄准。`);
					break;
				case "give in":
					r.push(`你拿起左轮手枪，把枪管抵在太阳穴上。`);
					break;
			}

			if (finalChoice === "give in") {
				if (V.PC.pregSource === SID.PC || V.PC.pregSource === SID.ELITE) {
					r.push(`管他什么计划，你走人了。`);
				}
				r.push(`随着一声“砰！”，你倒地身亡。`);
				V.ui = "start";
				App.Events.addParagraph(node, r);
				App.UI.DOM.appendNewElement("p", node, "游戏结束", "bold");
			} else {
				/* PC shooting */
				/* higher skill means a higher chance to hit due to lower requirements and if the elites are enraged they very slightly become easier targets. */
				/* 5/6 = 83% rounded down is the chance that it was loaded chamber (simplified version based off the Wikipedia article) */

				/* variables: */
				/* Revolver */
				let revolverChambers = 6;
				let revolverBullets = 5;

				/* To Hit chance */
				let toHit;
				if (V.PC.pregSource === SID.PC || V.PC.pregSource === SID.ELITE) { /* still woozy */
					toHit = 56;
				} else if (V.PC.career === "mercenary" || V.PC.skill.warfare >= 100) {
					toHit = 83;
				} else if (V.PC.skill.warfare >= 60) {
					toHit = 76;
				} else if (V.PC.skill.warfare >= 30) {
					toHit = 67;
				} else if (V.PC.skill.warfare >= 10) {
					toHit = 60;
				} else {
					toHit = 56;
				}
				if (eliteEnraged === 1) {
					toHit += 5;
				}

				/* shooting */
				/* in the end I removed the messages from the cycle. I don't think having 6 lines of "你开枪" is pretty looking. Feel free to re add them in however */
				for (let i = revolverChambers; i > 0; i--) {
					if (random(0, 100) <= toHit && revolverBullets > 0) {
						eliteDead += 1;
						revolverBullets -= 1;
					} else if (revolverBullets > 0) {
						revolverBullets -= 1;
					}
				}
				App.Events.addNode(node, r, "div");
				r = [];
				if (eliteDead >= 1) {
					r.push(`你成功连续击杀了数名精英，令其余精英陷入震惊与恐惧。`);
				} else if (eliteDead === 1) {
					r.push(`你成功击杀了一名精英，令其余精英陷入震惊与恐惧。`);
				} else {
					r.push(`遗憾的是，你一名精英也没能击杀。`);
				}
				App.Events.addNode(node, r, "div");
				r = [];

				/* syringe shot */
				eliteVegetable = 0;
				let druggedThrow = 0;

				if (eliteDead > 0) {
					r.push(`随着 ${eliteDead} 精英已死，你从桌上拿起注射器，对准另一名精英的额头。`);
				} else {
					r.push(`用左轮手枪没能杀死他们，你孤注一掷，从桌上拿起注射器，对准其中一名精英的额头。`);
				}
				if (V.PC.pregSource === SID.PC || V.PC.pregSource === SID.ELITE) {
					r.push(`但有两个人……你摇头，意识到是毒品在影响你。你只需要集中注意力。`);
				}
				const hitRoll = (random(0, 100) - druggedThrow);
				let syringeHeadShot;
				if (V.PC.career === "mercenary" && hitRoll > 0) {
					r.push(`凭借你当佣兵的经历，投出这一击对你来说易如反掌。`);
					syringeHeadShot = 1;
				} else if (V.PC.skill.warfare >= 100) {
					if (hitRoll > 50) {
						r.push(`凭借你精湛的战法造诣，你成功地投出了这一击。`);
						syringeHeadShot = 1;
					} else {
						r.push(`很遗憾，你投偏了。`);
						syringeHeadShot = 0;
					}
				} else if (V.PC.skill.warfare >= 60) {
					if (hitRoll > 60) {
						r.push(`凭借你的战斗专长，你成功地投出了这一击。`);
						syringeHeadShot = 1;
					} else {
						r.push(`很遗憾，你投偏了。`);
						syringeHeadShot = 0;
					}
				} else if (V.PC.skill.warfare >= 30) {
					if (hitRoll > 70) {
						r.push(`凭借你的一些技巧，你成功地投出了这一击。`);
						syringeHeadShot = 1;
					} else {
						r.push(`很遗憾，你投偏了。`);
						syringeHeadShot = 0;
					}
				} else if (V.PC.skill.warfare >= 10) {
					if (hitRoll > 80) {
						r.push(`你略施技巧，成功完成了投掷。`);
						syringeHeadShot = 1;
					} else {
						r.push(`很遗憾，你投偏了。`);
						syringeHeadShot = 0;
					}
				} else if (V.PC.skill.warfare < 10) {
					if (hitRoll > 90) {
						r.push(`你纯属运气好，成功完成了投掷。`);
						syringeHeadShot = 1;
					} else {
						r.push(`很遗憾，你投偏了。`);
						syringeHeadShot = 0;
					}
				}
				App.Events.addNode(node, r, "div");
				r = [];
				let spentRevolverHitSyringePlunger;
				if (syringeHeadShot === 1) {
					r.push(`你捡起打空了弹药的左轮手枪，瞄准注射器的推杆。`);
					if (V.PC.career === "mercenary") {
						r.push(`凭借你当佣兵的经历，投出这一击对你来说易如反掌。`);
						spentRevolverHitSyringePlunger = 1;
					} else if (V.PC.skill.warfare >= 100 && random(0, 100) > 50) {
						r.push(`凭借你精湛的战法造诣，你成功地投出了这一击。`);
						spentRevolverHitSyringePlunger = 1;
					} else if (V.PC.skill.warfare >= 60 && random(0, 100) > 60) {
						r.push(`凭借你精湛的作战技艺，你成功完成了投掷。`);
						spentRevolverHitSyringePlunger = 1;
					} else if (V.PC.skill.warfare >= 30 && random(0, 100) > 70) {
						r.push(`由于你略有一些技巧，你成功完成了投掷。`);
						spentRevolverHitSyringePlunger = 1;
					} else if (V.PC.skill.warfare >= 10 && random(0, 100) > 80) {
						r.push(`你略施技巧，成功完成了投掷。`);
						spentRevolverHitSyringePlunger = 1;
					} else if (V.PC.skill.warfare < 10 && random(0, 100) > 90) {
						r.push(`你纯属运气好，成功完成了投掷。`);
						spentRevolverHitSyringePlunger = 1;
					} else {
						r.push(`很遗憾，你投偏了。`);
						spentRevolverHitSyringePlunger = 0;
					}
				}
				App.Events.addNode(node, r, "div");
				r = [];
				if (spentRevolverHitSyringePlunger === 1) {
					if (random(0, 100) > 50) {
						r.push(`目标因药物引发的神经系统过载而死亡。`);
						eliteDead += 1;
					} else {
						r.push(`目标仍然活着，但已形同植物人。`);
						eliteVegetable = 1;
					}
				}
			}

			let eliteLeft = eliteTotal - eliteDead - eliteVegetable;

			/* if the player has managed to make enough damage to the Elite and the rep is high enough the citizens will come to save the PC */
			/* this is to give reason to exist for the "enrage" and "最后的抵抗" option */
			/* result							*/
			/* fate:							*/
			/*		killed = 0					*/
			/*		enslaved = 1				*/
			/*		had fun (and enslaved) = 2	*/

			if (bgSignaled === 1) {
				const {title: Master} = getEnunciation(S.Bodyguard);
				r.push(`${S.Bodyguard.slaveName}问道，"${Master}，我应该怎么办`);
				if (eliteLeft < eliteTotal) {
					r.push(`remaining`);
				}
				r.push(`'精英'离开了？"`);
				App.Events.addNode(node, r, "div");
				node.append(resultLinks());
			} else if (mercenariesMessageSent === 1) {
				r.push(`现在，一队${V.mercenariesTitle}登场，用枪指着……`);
				if (eliteLeft < eliteTotal) {
					r.push(`remaining`);
				}
				r.push(`精英。军官问，"${properTitle()}，你的命令是什么？"`);

				App.Events.addNode(node, r, "div");
				node.append(resultLinks());
			} else if (specialForcesMessageSent) {
				r.push(`现在，一队${V.SF.Lower}登场，用枪指着……`);
				if (eliteLeft < eliteTotal) {
					r.push(`remaining`);
				}
				r.push(`精英。军官问，"${properTitle()}，你的命令是什么？"`);

				node.append(resultLinks());
			} else if (V.BodyguardID !== 0) {
				const {title: Master} = getEnunciation(S.Bodyguard);
				r.push(`就在这时，${S.Bodyguard.slaveName} ${his}登场，将 ${his} 支枪指向`);
				if (eliteLeft < eliteTotal) {
					r.push(`remaining`);
				}
				r.push(`精英。${He}然后问"${Master}，我应该怎么做`);
				if (eliteLeft < eliteTotal) {
					r.push(`remaining`);
				}
				r.push(`'精英'离开了？"`);
				node.append(resultLinks());
			} else if (eliteLeft <= 9 && V.rep >= 10000) {
				r.push(`一些在顶层公寓外等着见你的公民听到骚动，忧心忡忡地冲了进来。时间仿佛凝固了几秒钟，剩下的精英从恐惧中回过神来，公民们则消化着眼前血腥的一幕。`);
				r.push(`新来者迅速站到了你这边。没过多久，寡不敌众的精英们就被制服了。`);
				App.Events.addNode(node, r, "div");
				r = [];
				r.push(`一名较为勇敢的市民走近你，问道 "${properTitle()}，我们该怎么处理他们？"`);
				App.Events.addNode(node, r, "div");
				node.append(resultLinks());
			} else if (finalChoice !== "give in") {
				r.push(`已无计可施，你无力阻止`);
				if (eliteLeft < eliteTotal) {
					r.push(`remaining`);
				}
				r.push(`精英，他们迅速将你抓获并奴役。你个人的故事或许还会继续，但其中值得讲述的部分已经结束了。`);
				V.ui = "start";
				App.Events.addParagraph(node, r);
				App.UI.DOM.appendNewElement("p", node, "游戏结束", "bold");
			}
			return node;

			function resultLinks() {
				const div = document.createElement("div");
				App.UI.DOM.appendNewElement("div", div, App.UI.DOM.link(
					"开火",
					() => {
						$(container).empty().append(eliteTakeOverResult(0));
					}
				));
				App.UI.DOM.appendNewElement("div", div, App.UI.DOM.link(
					"奴役他们",
					() => {
						$(container).empty().append(eliteTakeOverResult(1));
					}
				));
				App.UI.DOM.appendNewElement("div", div, App.UI.DOM.link(
					"与他们寻欢作乐",
					() => {
						$(container).empty().append(eliteTakeOverResult(2));
					}
				));
				return div;
			}

			/**
			 *
			 * @param {0|1|2} fate
			 * @returns {DocumentFragment}
			 */
			function eliteTakeOverResult(fate) {
				const node = new DocumentFragment();
				let r = [];

				V.nextButton = "Continue";
				App.Utils.updateUserButton(); /* unlock Continue button */

				const {
					himU, hisU
				} = getNonlocalPronouns(V.seeDicks).appendSuffix("U");
				let sfHappyEverAfter;

				switch (fate) {
					case 0:
						if (mercenariesMessageSent === 1) {
							r.push(`雇佣兵奉命开火。不久之后，密谋的精英们就死了。`);
						} else if (specialForcesMessageSent === 1) {
							r.push(`士兵们奉命开火。不久之后，密谋的精英们就死了。`);
						} else if (eliteLeft <= 9 && V.rep >= 10000) {
							r.push(`你的公民愣了一秒，随后服从了你的命令。不久之后，密谋的精英们就死了。`);
						} else {
							r.push(`你的保镖奉命开火。不久之后，密谋的精英们就死了。`);
						}
						break;
					case 1:
						if (random(0, 100) > 50) {
							r.push(`一名精英分子咬下藏在假牙里的氰化物药丸，`);
							if (random(0, 100) > 75) {
								r.push(`选择了懦夫的道路（真不出所料），口吐白沫。`);
								eliteDead += 1;
							} else {
								r.push(`经历了极大的痛苦，但不幸的是（至少对他们自己而言）活了下来。`);
							}
						}
						App.Events.addNode(node, r, "div");
						r = [];
						if (mercenariesMessageSent === 1) {
							r.push(`这`);
							if (eliteLeft < eliteTotal) {
								r.push(`remaining`);
							}
							r.push(`精英迅速被你的雇佣兵俘获并奴役。`);
						} else if (specialForcesMessageSent === 1) {
							r.push(`这`);
							if (eliteLeft < eliteTotal) {
								r.push(`remaining`);
							}
							r.push(`精英迅速被你的士兵俘获并奴役。`);
						} else if (eliteLeft <= 9 && V.rep >= 10000) {
							r.push(`这`);
							if (eliteLeft < eliteTotal) {
								r.push(`remaining`);
							}
							r.push(`精英迅速被你忠诚的市民俘获并奴役。`);
						} else {
							r.push(`这`);
							if (eliteLeft < eliteTotal) {
								r.push(`remaining`);
							}
							r.push(`精英迅速被你的保镖俘获并奴役。`);
						}
						break;
					case 2:
						if (random(0, 100) > 50) {
							r.push(`一名精英分子咬下藏在假牙里的氰化物药丸，`);
							if (random(0, 100) > 75) {
								r.push(`选择了懦夫的道路（真不出所料），口吐白沫。`);
								eliteDead += 1;
							} else {
								r.push(`经历了极大的痛苦，但不幸的是（至少对他们自己而言）活了下来。`);
							}
						}
						App.Events.addNode(node, r, "div");
						r = [];
						if (mercenariesMessageSent === 1) {
							r.push(`这`);
							if (eliteLeft < eliteTotal) {
								r.push(`remaining`);
							}
							r.push(`精英们很快被俘虏、虐待并沦为奴隶。军官感激地给了士兵们一次发泄的机会。两名士兵决定联手对付一名精英；一个从后面攻击，另一个则正面攻击。另一名士兵对一名精英产生了特别的兴趣，并礼貌地问你："${properTitle()}，我能留下${himU}吗？"`);
							App.Events.addNode(node, r, "div");

							const no = () => {
								return `你的拒绝让他们中的一些人感到不快，但他们的职业素养确保了这一点不会表露出来。`;
							};
							const yes = () => {
								eliteLeft -= 1;
								repX(2500, "event");
								return `你的接受让他们震惊了一秒钟。一旦他们恢复过来，他们非常感激。"谢谢您，${properTitle()}，我会好好照顾${himU}。" 很快，这位仁慈的拱顶城市主人的故事传开了，提升了你的声誉。`;
							};

							App.Events.addResponses(node, [
								new App.Events.Result(`不`, no),
								new App.Events.Result(`是`, yes)
							]);
						} else if (specialForcesMessageSent) {
							r.push(`这`);
							if (eliteLeft < eliteTotal) {
								r.push(`remaining`);
							}
							r.push(`精英很快就被抓获、虐待并沦为奴隶。`);
							if (V.SF.Depravity <= 0.3) {
								r.push(`两名士兵决定一起对付一名精英；一名抚摸${hisU}的屁股，另一名抚摸${hisU}的胸部。`);
							} else if (V.SF.Depravity <= 1.2) {
								r.push(`两名士兵决定一起对付一名精英; 一个操她的屁股，另一个操她的嘴。`);
							} else {
								r.push(`两名士兵决定一起对付一名精英; 一个掏出刀子，开始在精英的皮肤上划出小口子，另一名士兵则操着她的嘴。`);
							}
							r.push(`另一名士兵对一名精英特别感兴趣，礼貌地问你 "${properTitle()}, can I keep ${himU}?"`);
							App.Events.addParagraph(node, r);
							r = [];

							const no = () => {
								sfHappyEverAfter = 0;
								return `你的拒绝让他们中的一些人感到不快，但他们的职业素养确保了这一点不会表露出来。`;
							};
							const yes = () => {
								eliteLeft -= 1;
								sfHappyEverAfter = 1;
								repX(2500, "event");
								return `你的接受让他们震惊了一秒钟。一旦他们恢复过来，他们非常感激。"谢谢您，${properTitle()}，我会好好照顾${himU}。" 很快，这位仁慈的拱顶城市主人的故事传开了，提升了你的声誉。`;
							};

							App.Events.addResponses(node, [
								new App.Events.Result(`不`, no),
								new App.Events.Result(`是`, yes)
							]);

							if (V.SF.MercCon.CanAttend === -2) {
								switch (V.SF.Colonel.Core) {
									case "kind":
										r.push(`上校对你会允许她的士兵这样做感到震惊，但也明白这是难免的。`);
										if (sfHappyEverAfter === 1) { // TODO: this never worked in tw since this is set by a link that doesn't refresh this content.
											r.push(`"谢谢你对我的一名士兵这么好。"`);
										}
										break;
									case "brazen":
									case "cruel":
									case "jaded":
										r.push(`上校很感激你让她的部队得以发泄一下。`);
										if (sfHappyEverAfter === 1) {
											r.push(`"谢谢你对我的一名士兵这么好。"`);
										}
								}
							}
							V.SF.Depravity += 0.05;
						} else if (eliteLeft <= 9 && V.rep >= 10000) {
							if (FutureSocieties.isActive('FSDegradationist')) {
								r.push(`你忠诚的公民们脸上露出邪恶的笑容，而幸存的精英则恐惧地僵住了。这场即兴的庆祝活动将持续数小时，变得越来越堕落。`);
							} else {
								r.push(`有些市民恭敬地退了出去，有些则加入你的欢愉。这场即兴庆典将持续数小时，变得越来越堕落。`);
							}
						} else {
							if (S.Bodyguard.fetish === "sadist") {
								r.push(`${S.Bodyguard.slaveName} 掏出 ${his} 的近战武器，开始在他们身上划出许多小伤口，${his} 脸上愉悦的表情显而易见。`);
							} else {
								r.push(`${S.Bodyguard.slaveName}把他们绑起来，然后拿出${his}近战武器开始虐待他们；${his}面无表情。`);
							}
							App.Events.addNode(node, r, "div");
							r = [];
							r.push(`不久之后，惊恐的`);
							if (eliteLeft < eliteTotal) {
								r.push(`remaining`);
							}
							r.push(`精英们很快被带走，正式沦为奴隶。`);
						}
				}
				App.Events.addParagraph(node, r);

				if (fate >= 1) {
					if (eliteVegetable === 1) {
						eliteLeft--;
						let slave;
						const gender = (V.seeDicks === 100 || (random(1, 100) > 50)) ? "XY" : "XX"; /* 50% chance of getting girl or boy */

						slave = GenerateNewSlave(
							gender,
							{
								minAge: 25, maxAge: V.retirementAge - 2, disableDisability: 1, race: "nonslave"
							});
						slave.origin = "$He 曾是社会精英阶层的一员，在他们一次表达不满的失败行动中被俘。";
						slave.career = "a well connected individual";
						slave.prestige = either(2, 2, 3); /* 33% chance of getting level 3 prestige */
						slave.prestigeDesc = "$He 曾经一度在社会上很有影响力，但现在 $he 却是那个被操的人。";
						slave.face = random(70, 100);
						if (slave.boobShape === "saggy" || slave.boobShape === "downward-facing") {
							slave.boobShape = either("perky", "torpedo-shaped", "wide-set");
						}
						applyMindbroken(slave, random(70, 100));
						slave.pubicHStyle = "waxed";
						slave.underArmHStyle = "waxed";
						slave.anus = 0;
						slave.weight = random(10, 75);
						setHealth(slave, jsRandom(60, 75), 0, 0, 0, jsRandom(0, 20));
						slave.canRecruit = 0;
						newSlave(slave); /* skip New Slave Intro */
					}
					for (let i = eliteLeft; i > 0; i--) {
						const gender = (V.seeDicks === 100 || (random(1, 100) > 50)) ? "XY" : "XX"; /* 50% chance of getting girl or boy */
						const slave = GenerateNewSlave(gender, {minAge: 25, maxAge: V.retirementAge - 2, race: "nonslave"});
						slave.origin = "$He 曾是社会精英阶层的一员，在他们一次表达不满的失败行动中被俘。";
						slave.career = "a well connected individual";
						slave.prestige = either(2, 2, 3);
						slave.prestigeDesc = "$He 曾经一度在社会上很有影响力，但现在 $he 却是那个被操的人。";
						slave.face = random(70, 100);
						slave.devotion = random(-10, -20);
						slave.trust = random(-20, -30);
						if (slave.boobShape === "saggy" || slave.boobShape === "downward-facing") {
							slave.boobShape = either("perky", "torpedo-shaped", "wide-set");
						}
						slave.pubicHStyle = "waxed";
						slave.underArmHStyle = "waxed";
						slave.anus = 0;
						slave.weight = random(-30, 75);
						slave.intelligence = random(0, 60);
						slave.intelligenceImplant = 30;
						slave.skill.entertainment = 0;
						slave.skill.whoring = 0;
						setHealth(slave, jsRandom(60, 75), 0, 0, 0, jsRandom(0, 20));
						slave.canRecruit = 0;
						slave.behavioralFlaw = either("arrogant", "bitchy");
						if (fate === 2 && random(1, 100) >= 75) { /* 25% chance of getting mindbroken elites if they were abused */
							applyMindbroken(slave);
						}
						newSlave(slave); /* skip New Slave Intro */
					}
				}

				/* clean up */
				V.failedElite = 0;
				V.eugenicsFullControl = 1;
				return node;
			}
		}
	}
};
