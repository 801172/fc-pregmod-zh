/**
 * @returns {FC.EndWeek.FacilityReport}
 */
App.EndWeek.masterSuiteReport = function() {
	const beforeFrag = new DocumentFragment();
	const concubine = S.Concubine ? App.SlaveAssignment.reportSlave(S.Concubine) : undefined;
	const slaves = App.Utils.sortedEmployees(App.Entity.facilities.masterSuite);
	const msAvg = App.Utils.masterSuiteAverages();

	const pregnantSlaves = V.masterSuiteUpgradePregnancy ? slaves.filter((s) => s.pregKnown > 0).length : 0;

	/** @returns {DocumentFragment} */
	function concubineText() {
		const frag = new DocumentFragment();
		let r = [];
		const {He, he, his, him, himself} = getPronouns(S.Concubine);
		r.push(App.SlaveAssignment.saSlaveIntro(S.Concubine, `在${V.masterSuiteName}担任你的妾室。`));
		r.push(`与其他任何奴隶相比，${his} 的性魅力和身体吸引力对你的声誉 <span class="reputation inc">至关重要</span>。`);

		if (S.Concubine.prestigeDesc ==="You bankrupted and enslaved $him in revenge for $his part in the attack on your arcology by the Daughters of Liberty." && S.Concubine.newGamePlus === 0) {
			r.push(`${He}曾是你的对手，而你们的关系被普遍认为是<span class="reputation inc">完美的现代恋情。</span>`);
			repX(500, "concubine", S.Concubine);
		}
		if (S.Concubine.prestige > 0) {
			repX(500 * S.Concubine.prestige, "concubine", S.Concubine);
			if (V.verboseDescriptions === 1 || (V.favSeparateReport === 1 && V.favorites.includes(S.Concubine.ID))) {
				r.push(`把如此有声望的奴隶留作你的侍妾<span class="reputation inc">会增添你的名望。</span>`);
				if (S.Concubine.fetish !== Fetish.MINDBROKEN) {
					if (S.Concubine.prestigeDesc ==="$He is a famed Free Cities whore, and commands top prices.") {
						r.push(`当 ${he} 有空闲时，${he} 会磨练 ${his} 的柔韧性，以便 ${he} 做好准备`);
						if (isPlayerFrigid()) {
							r.push(`让你在感到一丝冲动的瞬间，享受到一生中最棒的性爱。`);
						} else {
							r.push(`涵盖你能想到的任何性爱姿势，以及${he}专为取悦你而研究出的更多姿势。`);
						}
					}
					if (S.Concubine.prestigeDesc ==="$He is a famed Free Cities slut, and can please anyone.") {
						r.push(`当${he}有空闲时，${he}会打扮${himself}，让${he}尽可能美丽，从而让你显得更加出色。`);
					}
					if (S.Concubine.prestigeDesc ==="$He is remembered for winning best in show as a cockmilker.") {
						if (S.Concubine.balls > 0) {
							if (S.Concubine.vasectomy !== 1) {
								if (isVirile(S.Concubine)) {
									if (S.Concubine.geneMods.aggressiveSperm === 1 && isFertile(V.PC) && V.seePreg) {
										r.push(`${He}努力${his}最不留下蠕动的精液池在床铺上，知道其中有一个很可能会进入你肥沃的子宫，但发现很难全部控制，因为${he}必须不断为${himself}缓解压力。`);
										if (S.Concubine.fetish === Fetish.PREGNANCY) {
											if (S.Concubine.fetishKnown) {
												r.push(`一想到你的肚子会因为怀着${his}的孩子而鼓胀起来，情况就更糟了。`);
											} else {
												r.push(`你不禁觉得${he}会喜欢那样。`);
											}
											tryKnockMeUp(V.PC, -70, 2, S.Concubine);
										} else {
											tryKnockMeUp(V.PC, -80, 2, S.Concubine);
										}
									} else if (cumLoad(V.PC) > cumLoad(S.Concubine) && V.PC.balls > 0) {
										r.push(`当 ${he} has a free moment, ${he} 研究如何增大 ${his} loads; ${he} 非常嫉妒 ${his} 冠军的射精量仅次于你的。`);
									} else if (S.Concubine.balls > 10 && S.Concubine.prostate > 1) {
										r.push(`${He}尽${his}所能，在你不想弄得一团糟的时候阻止${himself}乱来。当${he}有空闲时，${he}会研究新的技巧，利用${his}大量精液来取悦你。`);
									} else {
										r.push(`当 ${he} has a free moment, ${he} 研究如何增大 ${his} loads for you; ${he} dreams of the day ${he} can show you just what ${he} was capable of.`);
									}
								} else {
									r.push(`${He}迫不及待想为你射出大量精液，并渴望${he}性成熟到足以做到的那一天。`);
								}
							} else {
								r.push(`${He}希望${he}能为你射出大量精液，但${his}输精管已被切断，这根本不可能。`);
							}
						} else {
							r.push(`${He}希望${he}能为你喷射大量精液，但没有睾丸，${he}也做不了什么。`);
						}
					}
					if (S.Concubine.prestigeDesc ==="$He is remembered for winning best in show as a dairy cow.") {
						if (milkLoad(V.PC) > milkLoad(S.Concubine) && S.Concubine.lactation > 0 && V.PC.lactation > 0) {
							r.push(`当${he}有空闲时间时，${he}被${his}的好胜心驱使，研究增加${his}产奶量的方法，以图与你匹敌。`);
						} else if (S.Concubine.lactation > 1 || S.Concubine.lactationAdaptation > 90) {
							r.push(`${He}尽${his}所能，在你不想弄得一团糟的时候阻止${himself}乱来。当${he}有空闲时，${he}会研究新的技巧，利用${his}过多乳汁来取悦你。`);
						} else if (S.Concubine.lactation > 0) {
							r.push(`${He}尽${his}所能，在你不想弄得一团糟的时候阻止${himself}乱来。当${he}有空闲时，${he}会研究新的技巧，利用${his}母乳来取悦你。`);
						} else {
							r.push(`${He} 希望 ${he} 能为你泌乳，但 ${he} 已经在 ${his} 的辉煌时期干涸了。`);
						}
					}
					if (S.Concubine.prestigeDesc ==="$He is remembered for winning best in show as a breeder.") {
						if (S.Concubine.bellyPreg >= 5000) {
							if (V.PC.bellyPreg >= 5000) {
								if (V.PC.womb.length > S.Concubine.womb.length) {
									r.push(`当 ${he} has a free moment, ${he} researches methods to assure ${he}'ll have more children with ${his} next pregnancy; ${he} 忍不住嫉妒你那沉甸甸的子宫。`);
								} else {
									r.push(`当${he}有空闲时，${he}会磨练${his}柔韧性，好让${he}能在${his}孕态下为${him}摆出任何可行的性爱姿势。${He}会花时间研究新姿势，以适应你们两人共同拥有的大肚子。`);
								}
							} else {
								r.push(`当${he}有空闲时，${he}会磨练${his}的柔韧性，使${he}在${his}的母性状态下能够摆出${him}所能做到的任何性爱体位。${He}会花时间研究新体位，以适应${his}日益隆起的孕肚。`);
							}
						} else if (isFertile(S.Concubine, true) || S.Concubine.preg > 0) {
							r.push(`当${he}有空闲时，${he}会磨练${his}的柔韧性，让${he}做好准备，无论${he}怀着孩子变得多么沉重，都能摆出你能想到的任何性爱体位。`);
						} else {
							r.push(`当 ${he} has a free moment, ${he} researches ways to restore ${his} fertility; ${he} dreams of the day ${he} can carry`);
							if (V.PC.dick !== 0) {
								r.push(`你的孩子。`);
							} else {
								r.push(`为你提供孩子。`);
							}
						}
					}
				} else {
					if (S.Concubine.prestigeDesc ==="$He is remembered for winning best in show as a cockmilker.") {
						if (S.Concubine.geneMods.aggressiveSperm === 1 && isVirile(S.Concubine) && isFertile(V.PC) && V.seePreg) {
							r.push(`${He} 有一个非常不好的习惯，就是会在房间里到处留下大量具有攻击性的精液，而且这还没算上夜间遗精。你知道 ${he} 根本无法控制自己，`);
							if (tryKnockMeUp(V.PC, 25, 2, S.Concubine)) {
								r.push(`正当你忍不住让<span class="pregnancy">怀孕时。</span>`);
							} else {
								r.push(`但当它爬过你身上时，感觉仍然非常怪异。`);
							}
						}
					}
				}
			}
		}
		if (S.Concubine.porn.prestige > 2) {
			repX(800, "concubine", S.Concubine);
			r.push(`让一名色情明星做你的私人暖床人<span class="reputation inc">会影响你的声望。</span>你的公民只能遐想关起门后会发生什么变态的事。`);
		} else if (S.Concubine.porn.prestige > 1) {
			repX(300, "concubine", S.Concubine);
			r.push(`拥有一位当红的色情新星作为你的私人暖床人，<span class="reputation inc">会对你的声望产生影响。</span>`);
		}
		if (S.Concubine.counter.oral + S.Concubine.counter.anal + S.Concubine.counter.vaginal + S.Concubine.counter.mammary + S.Concubine.counter.penetrative > 1000) {
			if (V.verboseDescriptions === 1 || (V.favSeparateReport === 1 && V.favorites.includes(S.Concubine.ID))) {
				r.push(`许多市民`);
				if (S.Concubine.counter.publicUse > 10) {
					r.push(`记得自己也曾有过${him}，并且`);
				}
				r.push(`<span class="reputation inc">恭敬地</span>羡慕你拥有${his}专属陪伴。`);
			}
			repX(300, "concubine", S.Concubine);
		}
		/* Perform facility based rule changes - FIXME - dev/trust living condition changes probably should be in saRules; there's no text reporting these changes here */
		// move the stat changes there too!
		if (V.masterSuiteUpgradeLuxury > 0) {
			S.Concubine.rules.living = "luxurious";
			S.Concubine.devotion += 4;
			S.Concubine.trust += 4;
		} else {
			S.Concubine.rules.living = "normal";
			S.Concubine.devotion += 2;
			S.Concubine.trust += 2;
		}
		repX(Beauty(S.Concubine) * 5 + (adjustedPenSkill(S.Concubine, true) || 0) + (S.Concubine.skill.vaginal || 0) + (S.Concubine.skill.anal || 0) + (S.Concubine.skill.oral || 0) + (S.Concubine.skill.whoring || 0) + (S.Concubine.skill.entertainment || 0), "concubine", S.Concubine);

		App.Events.addNode(frag, r);

		return frag;
	}

	/** Generate text specific to non-concubine MS slaves
	 * @param {FC.SlaveState} slave
	 * @returns {DocumentFragment}
	 */
	function nonConcubineText(slave) {
		const frag = new DocumentFragment();
		frag.append(App.SlaveAssignment.saSlaveIntro(slave, `在${V.masterSuiteName}中照顾你的愉悦。`));

		/* Perform facility based rule changes - FIXME - dev/trust living condition changes probably should be in saRules; there's no text reporting these changes here */
		if (V.masterSuiteUpgradeLuxury === 1) {
			slave.rules.living = "luxurious";
			if (slave.devotion <= 95) {
				slave.devotion += 2;
			}
			if (slave.trust < 60) {
				slave.trust++;
			}
		} else if (V.masterSuiteUpgradeLuxury === 2) {
			slave.rules.living = "luxurious";
			if (slave.energy > 90) {
				if (slave.devotion <= 95) {
					slave.devotion += 2;
				}
				if (slave.trust <= 95) {
					slave.trust += 2;
				}
			} else {
				if (slave.devotion <= 60) {
					slave.devotion++;
				}
				if (slave.trust < 60) {
					slave.trust++;
				}
			}
		} else {
			slave.rules.living = "spare";
			if (slave.devotion <= 20 && slave.trust >= -20) {
				slave.devotion -= 2;
				slave.trust -= 5;
			} else if (slave.devotion <= 60) {
				slave.devotion += 2;
			} else if (slave.devotion > 60) {
				slave.devotion -= 2;
			}
			if (slave.trust < 60) {
				slave.trust++;
			}
		}
		// decoration dev bonus (reported at end)
		if (V.masterSuiteDecoration !== "standard") {
			slave.devotion++;
		}

		return frag;
	}

	/** Generate text shared by concubine and non-concubine MS slaves
	 * @param {FC.ReportSlave} slave
	 * @returns {DocumentFragment}
	 */
	function commonText(slave) {
		const frag = new DocumentFragment();
		let r = [];
		const {He, he, His, his, him, himself} = getPronouns(slave);

		if (V.masterSuiteUpgradeLuxury === 2 && msAvg.energy > random(40, 90) && slaves.length > 1) {
			const energy = (Math.ceil(slave.energy / 5) * 7);
			SimpleSexAct.Slave(slave, energy);
			if (canPenetrate(slave)) {
				actX(slave, "penetrative", random(1, 3) * energy);
			}
			if (slave.nipples === NippleShape.FUCKABLE && msAvg.dick > 2) {
				actX(slave, "mammary", random(1, 3) * energy);
			}
			if (slave.trust >= -20 && slave.devotion > -10 && slave.fetishStrength <= 95 && slave.fetish !== Fetish.MINDBROKEN) {
				const fetishChange = fetishChangeChance(slave);
				if (msAvg.milk > 2000 && fetishChange > random(0, 50)) {
					if (slave.fetish === Fetish.BOOBS) {
						if (V.verboseDescriptions === 1 || (V.favSeparateReport === 1 && V.favorites.includes(slave.ID))) {
							r.push(`${His}`);
						} else {
							r.push(`${slave.slaveName}'s`);
						}
						r.push(`<span class="fetish inc">对乳房的癖好被加强了，</span>因为 ${him} 可以随时玩弄那些充满奶水的乳头。`);
						slave.fetishStrength += 4;
					} else {
						if (V.verboseDescriptions === 1 || (V.favSeparateReport === 1 && V.favorites.includes(slave.ID))) {
							r.push(`${He}`);
						} else {
							r.push(slave.slaveName);
						}
						r.push(`<span class="fetish gain">在fuckpit里花了很多时间，从${his}的其他fucktoys的乳房中喝酒后，获得了对乳房的癖好。</span>`);
						slave.fetish = Fetish.BOOBS;
						slave.fetishStrength = 65;
						slave.fetishKnown = 1;
					}
				} else if (msAvg.dick > 3 && slave.anus > 0 && canDoAnal(slave) && fetishChange > random(0, 50)) {
					r.push(`${He}`);
					if (slave.fetish === Fetish.BUTTSLUT) {
						r.push(`<span class="fetish inc">更深地沉溺于肛交的快感中，</span>因为${he}在淫窟里度过${his}的时光，至少有一根可用的鸡巴插在${his}的屁股里。`);
						slave.fetishStrength += 4;
					} else {
						r.push(`<span class="fetish gain">在无助地被你的众多fucktoy强迫高潮后，获得了对肛门的癖好</span>，这些fucktoy迫不及待地想把它们粗大的坚硬阴茎塞进${his}的屁股里。`);
						slave.fetish = Fetish.BUTTSLUT;
						slave.fetishStrength = 65;
						slave.fetishKnown = 1;
					}
				} else if (msAvg.cum > 3 && fetishChange > random(0, 50)) {
					r.push(`${He}`);
					if (slave.fetish === Fetish.CUMSLUT) {
						r.push(`<span class="fetish inc">沉溺于cum成瘾更深了，</span>，因为${he}花着${his}时间在fuckpit里贪婪地吮吸精液，这些精液来自多个来源。`);
						slave.fetishStrength += 4;
					} else {
						r.push(`<span class="fetish gain">在为你的众多fucktoys服务后，对口部产生了执念</span>，他们渴望将精液射入${his}的喉咙中。`);
						slave.fetish = Fetish.CUMSLUT;
						slave.fetishStrength = 65;
						slave.fetishKnown = 1;
					}
				} else if (msAvg.preg > 10 && fetishChange > random(0, 50)) {
					r.push(`${He}`);
					if (slave.fetish === Fetish.PREGNANCY) {
						r.push(`<span class="fetish inc">越来越深陷于怀孕迷恋，</span>因为${he}从来不缺怀孕女孩可以与之做爱。`);
						slave.fetishStrength += 4;
					} else {
						r.push(`<span class="fetish gain">获得对怀孕的癖好，</span>因为 粪坑 里的许多 ${his} 性伴侣都怀孕了。`);
						slave.fetish = Fetish.PREGNANCY;
						slave.fetishStrength = 65;
						slave.fetishKnown = 1;
					}
				} else if (msAvg.dom < -25 && fetishChange > random(0, 50)) {
					r.push(`${He}`);
					if (slave.fetish === Fetish.DOM) {
						r.push(`<span class="fetish inc">变得更加主导，</span>因为fuckpit里有很多sub，他们恳求${him}狠狠地虐待他们。`);
						slave.fetishStrength += 4;
					} else {
						r.push(`<span class="fetish gain">在玩弄了fuckpit中许多顺从的玩具后变得性情主导</span>，这些玩具恳求${him}来主导他们。`);
						slave.fetish = Fetish.DOM;
						slave.fetishStrength = 65;
						slave.fetishKnown = 1;
					}
				} else if (msAvg.dom > 25 && fetishChange > random(0, 50)) {
					r.push(`${He}`);
					if (slave.fetish === Fetish.SUBMISSIVE) {
						r.push(`<span class="fetish inc">变得更加顺从，</span>，因为fuckpit里有这么多dom，以至于${he}经常被同时使用。`);
						slave.fetishStrength += 4;
					} else {
						r.push(`<span class="fetish gain">在被fuckpit里众多强势的奴隶按住${him}并使用${him}取乐后，变得性情顺从</span>。`);
						slave.fetish = Fetish.SUBMISSIVE;
						slave.fetishStrength = 65;
						slave.fetishKnown = 1;
					}
				} else if (msAvg.sadism < -25 && fetishChange > random(0, 50)) {
					r.push(`${He}`);
					if (slave.fetish === Fetish.SADIST) {
						r.push(`<span class="fetish inc">变得更加残忍，</span>，因为fuckpit里有这么多妓女，只要${he}打她们一下，她们就会为${him}做任何事。`);
						slave.fetishStrength += 4;
					} else {
						r.push(`<span class="fetish gain">变得有些施虐倾向，</span>因为在${he}注意到${his}的许多同为性爱玩具的伙伴，只要${he}给他们一点好的，就会射得更猛`);
						if (hasAnyArms(slave)) {
							r.push(`slap.`);
						} else {
							r.push(`smack.`);
						}
						slave.fetish = Fetish.SADIST;
						slave.fetishStrength = 65;
						slave.fetishKnown = 1;
					}
				} else if (msAvg.sadism > 25 && fetishChange > random(0, 50)) {
					if (slave.fetish === Fetish.MASOCHIST) {
						if (V.verboseDescriptions === 1 || (V.favSeparateReport === 1 && V.favorites.includes(slave.ID))) {
							r.push(`${His}`);
						} else {
							r.push(`${slave.slaveName}'s`);
						}
						r.push(`<span class="fetish inc">对疼痛的成瘾加深了，</span>因为 fuckpit 中有许多女士乐于在 ${he} 的情况下与 ${him} 发生性关系。`);
						if (canTalk(slave)) {
							r.push(`screams.`);
						} else {
							r.push(`writhes.`);
						}
						slave.fetishStrength += 4;
					} else {
						if (V.verboseDescriptions === 1 || (V.favSeparateReport === 1 && V.favorites.includes(slave.ID))) {
							r.push(`${He}`);
						} else {
							r.push(slave.slaveName);
						}
						r.push(`<span class="fetish gain">在经历了粪坑中虐待狂的精致性虐待并多次达到高潮后，学会了受虐主义。</span>`);
						slave.fetish = Fetish.MASOCHIST;
						slave.fetishStrength = 65;
						slave.fetishKnown = 1;
					}
				}
			}
			// If a slave isn't drinking it, then someone is probably squeezing it, hence no milk to be spared.
			// But doesn't the servants milking block run anyway? At the worst, it just loses any backed up milk.
			if (slave.lactation > 0) {
				slave.lactationDuration = 2;
				slave.boobs -= slave.boobsMilk;
				slave.boobsMilk = 0;
			}
			if (slave.energy.isBetween(40, 95)) {
				r.push(`作为fuckpit orgy的常客，<span class="libido inc">极大地提高了 ${his} 的性欲。</span>`);
				slave.energy += 2;
			}
			if (msAvg.aggroSperm > 2 && msAvg.cum > 4) {
				r.push(`大量好斗的精子占据了这个fuckpit，渴望寻找任何未被占用、并且希望是肥沃的洞穴作为庇护所。`);
				tryKnockMeUp(slave, (-50 + msAvg.aggroSperm * 30), 2, slaves.filter((s) => s.geneMods.aggressiveSperm === 1 && isVirile(s)).random());
			}
			slave.need -= 50;
		}

		if (V.masterSuiteUpgradePregnancy === 1) {
			/* If they're not on fertility drugs and the toggle is active, stick them on (if they can take them). Otherwise take them off. */
			/* Keeps them on as long as they aren't menstruating will more less ensure they are on the drugs during their fertile week. */
			if (V.masterSuiteHyperPregnancy === 1 && slave.drugs !== Drug.SUPERFERTILITY && canGetPregnant(slave, true)) {
				slave.drugs = Drug.SUPERFERTILITY;
			} else if (V.masterSuitePregnancyFertilityDrugs === 1 && slave.drugs !== Drug.FERTILITY && canGetPregnant(slave, true)) {
				slave.drugs = Drug.FERTILITY;
			} else if (
				(
					(V.masterSuitePregnancyFertilityDrugs === 0 && slave.drugs === Drug.FERTILITY) ||
					(V.masterSuiteHyperPregnancy === 0 && slave.drugs === Drug.SUPERFERTILITY)
				) ||
				(!canGetPregnant(slave, true) && [Drug.FERTILITY, Drug.SUPERFERTILITY].includes(slave.drugs))
			) {
				slave.drugs = Drug.NONE;
			}
			/* We don't知道他们're pregnant for a month or so by game logic */
			if (slave.pregKnown === 1) {
				/* If they'怀孕了并住在升级套间里，给予他们额外的奉献。如果她们're being given lighter duties. */
				if (V.verboseDescriptions === 1 || (V.favSeparateReport === 1 && V.favorites.includes(slave.ID))) {
					r.push(`怀上${slave.pregType > 1 ? "children" : "a child"}可能会让人压力很大，所以${he}真心感激给予${him}的<span class="devotion inc">慰藉</span>和<span class="trust inc">支持</span>。`);
					if (V.masterSuitePregnancySlaveLuxuries === 1) {
						r.push(`被当作王室般对待，除了不断膨胀和陪你之外没有任何义务，这只会让这桩交易更加诱人。`);
					}
				}
				if (slave.devotion <= 100) {
					if (V.masterSuitePregnancySlaveLuxuries === 0) {
						slave.devotion += 2;
					} else {
						slave.devotion += 5;
					}
				}
				/* If they'怀孕了并住在升级套间里，给予他们额外的信任。如果她们're being given lighter duties. */
				if (slave.trust <= 100) {
					if (V.masterSuitePregnancySlaveLuxuries === 0) {
						slave.trust += 2;
					} else {
						slave.trust += 5;
					}
				}
				/* If they'怀孕了并住在升级套间里，给予他们额外的健康。如果她们're being given lighter duties. */
				if (slave.health.condition < 100) {
					if (V.verboseDescriptions === 1 || (V.favSeparateReport === 1 && V.favorites.includes(slave.ID))) {
						r.push(`作为准母亲，为了孩子，${his}的健康至关重要；不惜一切代价让${him}保持<span class="health inc">最佳状态。</span>`);
					}
					if (V.masterSuitePregnancySlaveLuxuries === 0) {
						improveCondition(slave, 15);
					} else {
						improveCondition(slave, 25);
					}
				}
			}
		}

		App.Events.addNode(frag, r);

		if (V.verboseDescriptions === 1 || (V.favSeparateReport === 1 && V.favorites.includes(slave.ID))) {
			App.Events.addNode(frag, [He, App.SlaveAssignment.pleaseYou(slave)], "div", ["indent"]);

			if (V.servantMilkers === 1 && slave.lactation > 0 && slave.fuckdoll === 0 && slave.fetish !== Fetish.MINDBROKEN && canMove(slave) && slave.intelligence + slave.intelligenceImplant >= -90) {
				const milkingResults = App.SlaveAssignment.getMilked(slave, 0.25);
				const milkDiv = App.UI.DOM.appendNewElement("div", frag, `当${his}的乳房开始感到充实而你不在时，${he}会将${himself}送到顶层的挤奶工那里，并在一周内产出${milkingResults.milk}升牛奶，这些牛奶会被卖出`, ["indent"]);
				App.UI.DOM.appendNewElement("span", milkDiv, `${cashFormat(milkingResults.milkSale)}.`, ["cash", "inc"]);
			}
			const partTime = App.SlaveAssignment.PartTime.saPartTime(slave);
			if (partTime.length > 0) {
				App.Events.addNode(frag, partTime, "div", "indent");
			}
			App.Events.addNode(frag, [
				App.SlaveAssignment.choosesOwnClothes(slave),
				...App.SlaveAssignment.individualSlaveReport(slave),
			], "div", ["indent"]);
		} else {
			// discard return values silently
			App.SlaveAssignment.pleaseYou(slave);
			if (V.servantMilkers === 1 && slave.lactation > 0 && slave.fuckdoll === 0 && slave.fetish !== Fetish.MINDBROKEN && canMove(slave) && slave.intelligence + slave.intelligenceImplant >= -90) {
				App.SlaveAssignment.getMilked(slave, 0.25);
			}
			App.SlaveAssignment.PartTime.saPartTime(slave);
			App.SlaveAssignment.choosesOwnClothes(slave);
			App.SlaveAssignment.individualSlaveReport(slave);
		}
		frag.append(App.PersonalAttention.slaveReport(slave));
		App.Events.addNode(frag, [App.SlaveAssignment.devotion(slave)], "div", ["indent"]);

		if (slave.health.condition < 80) {
			if (V.masterSuiteUpgradeLuxury === 1) {
				improveCondition(slave, 20);
			} else {
				improveCondition(slave, 10);
			}
		}

		return frag;
	}

	if (slaves.length > 0) {
		const intro = App.UI.DOM.appendNewElement("p", beforeFrag, '', ["indent"]);
		let r = [];
		if (S.Concubine) {
			r.push(`<strong>${SlaveFullName(S.Concubine)}和${numberWithPluralOne(slaves.length, "other slave")}是`);
		} else if (slaves.length > 1) {
			r.push(`<strong>有 ${slaves.length} 名奴隶`);
		} else {
			r.push(`<strong>有一名奴隶`);
		}
		r.push(`在主卧套间里满足你的欢愉。</strong> 如此奢靡的性享受<span class="reputation inc">提升</span>你的声望。`);

		if (V.arcologies[0].FSEgyptianRevivalist > 0 && slaves.length >= 5) {
			r.push(`社会<span class="reputation inc">赞同</span>你养着大量女性。这推进了埃及复兴主义的多妾制理想。`);
			FutureSocieties.Change("埃及复兴派", 2);
		}
		if (pregnantSlaves >= 1) {
			r.push(`套房正在为奴隶们的孕期提供支持`);
			if (V.masterSuitePregnancyFertilityDrugs === 1 || V.masterSuiteHyperPregnancy === 1) {
				r.push(`在里面，并向他们提供生育药物`);
				if (V.masterSuitePregnancyFertilitySupplements === 1) {
					r.push(`以及促进受孕的补充剂。`);
				} else {
					r.push(`以鼓励受孕。`);
				}
			} else {
				r.push(`within.`);
			}
			if (V.arcologies[0].FSHedonisticDecadence > 0) {
				r.push(`社会<span class="reputation inc">认可</span>你怀孕的后宫所受到的娇惯。这推进了每个人的欲望都应得到满足的理想。`);
				FutureSocieties.Change("Hedonistic", 1);
			}
		}
		if (slaves.length > 1) {
			r.push(`套房里的性奋氛围`);
			if (V.masterSuiteUpgradeLuxury === 1) {
				if (msAvg.energy > 90) {
					r.push(`强烈. 当你进入你的奢华避风港时，只需轻轻一触，便可释放积压已久的高潮。`);
				} else if (msAvg.energy > 60) {
					r.push(`高涨；每当你进入自己的静居处，就会有人激烈地争抢你的宠幸。`);
				} else {
					r.push(`相对正常；奴隶们先满足你的快感，再顾自己的。`);
				}
			} else if (V.masterSuiteUpgradeLuxury === 2) {
				if (msAvg.energy > 90) {
					r.push(`激烈的。你的奴隶几乎所有时间都在粪坑里，一堆人在一起做爱。`);
				} else if (msAvg.energy > 60) {
					r.push(`高；你的奴隶大部分时间都在 粪坑 里，彼此发生性关系。`);
				} else {
					r.push(`相对正常；奴隶们在粪坑里闲荡时，想怎么互相取乐就怎么来。`);
				}
				if (msAvg.cum > 4) {
					r.push(`除非是在自动清洁之后，否则粪坑里到处都是精液。`);
				}
				if (msAvg.milk > 4000) {
					r.push(`乳汁分泌如此之多，以至于fuckpit最底层变成了一池乳汁。`);
				}
			} else {
				r.push(`相对正常。`);
			}
		}
		App.Events.addNode(intro, r);
	}

	/** @type {Array<FC.EndWeek.SlaveReport>} */
	const slaveReports = [];

	if (concubine) {
		tired(concubine);
		const concubineEntry = App.UI.DOM.makeElement("div", '', ["slave-report"]);
		const artSpan = App.UI.DOM.appendNewElement("span", concubineEntry);
		App.Events.addNode(concubineEntry, [concubineText(), commonText(concubine)]);
		App.SlaveAssignment.appendSlaveArt(artSpan, concubine);
		slaveReports.push({
			id: concubine.ID,
			report: concubineEntry,
		});
	}

	for (const slave of App.SlaveAssignment.reportSlaves(slaves)) {
		const slaveEntry = App.UI.DOM.makeElement("div", null, ["slave-report"]);
		const artSpan = App.UI.DOM.appendNewElement("span", slaveEntry);
		App.Events.addNode(slaveEntry, [nonConcubineText(slave), commonText(slave)]);
		App.SlaveAssignment.appendSlaveArt(artSpan, slave);
		slaveReports.push({
			id: slave.ID,
			report: slaveEntry,
		});
	}

	const afterFrag = new DocumentFragment();

	if (pregnantSlaves > 0 && FutureSocieties.isActive('FSRestart') && V.propOutcome !== 1 && V.eugenicsFullControl !== 1) {
		App.Events.addNode(afterFrag, [`社会精英们知道你在对你的床奴做什么。<span class="warning">他们不赞成。</span>`], "p", ["indent"]);
		V.failedElite += (5 * pregnantSlaves);
	}

	if (V.masterSuiteDecoration !== "standard") {
		App.Events.addNode(afterFrag, [`${capFirstChar(V.masterSuiteName)}的${fsDecoCn(V.masterSuiteDecoration)}氛围<span class="devotion inc">对你的玩物有轻微影响。</span>`], "p", ["indent"]);
	}

	return {
		before: beforeFrag,
		slaves: slaveReports,
		after: afterFrag,
	};
};
