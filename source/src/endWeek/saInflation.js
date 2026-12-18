/**
 * @param {FC.SlaveState} slave
 * @returns {string}
 */
App.SlaveAssignment.inflation = function saInflation(slave) {
	/** @type {string[]} */
	const r = [];

	let fcs = App.Entity.facilities;

	const gigantomastiaMod = getMastiaMod(slave);
	const rearLipedemaMod = slave.geneticQuirks.rearLipedema === 2 ? 2 : 0;
	const rearLipedemaDivider = rearLipedemaMod === 0 ? 1 : rearLipedemaMod;
	const dairyL = App.Entity.facilities.dairy.employeesIDs().size;

	let cow;
	if (slave.inflationMethod === 3) {
		cow = slave.inflationType === InflationLiquid.MILK ? getSlave(slave.milkSource) : getSlave(slave.cumSource);
	}

	const {
		he, him, his, himself, He, His,
	} = getPronouns(slave);

	inflationCancellation(slave);
	if (slave.inflation > 0) {
		fillUp(slave);
	}
	if (slave.fetish !== Fetish.MINDBROKEN && slave.fuckdoll === 0) {
		mentalEffects(slave);
	}
	if (slave.inflationType === InflationLiquid.MILK || slave.inflationType === InflationLiquid.FOOD) {
		foodMeansFat(slave);
	}
	if (slave.cervixImplant >= 2) {
		cervixImplantFluidConversion(slave);
	}

	return r.join(" ");

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function inflationCancellation(slave) {
		if (slave.assignment === Job.ARCADE || slave.assignment === Job.DAIRY) {
			deflate(slave);
		} else if (slave.inflationMethod === 3 && !cow) {
			r.push(`你不再拥有让${slave.slaveName}保持充盈的奴隶。<span class="yellow">${His}膨胀疗程已经结束。</span>`);
			deflate(slave);
		} else if (slave.inflationType === InflationLiquid.MILK && (slave.inflationMethod === 1 || slave.inflationMethod === 2) && (dairyL === 0 || V.dairy === 0) && V.arcologies[0].FSPastoralistLaw !== 1 && (slave.assignment !== Job.CELLBLOCK || fcs.cellblock.decoration !== "Pastoralist")) {
			r.push(`你不再有能产奶的奶牛了。<span class="yellow">${His}的催乳疗程已经结束。</span>`);
			deflate(slave);
		} else if (slave.inflationType === InflationLiquid.MILK && slave.inflationMethod === 3 && cow.lactation === 0) {
			r.push(`${cow.slaveName} 不再泌乳，因此无法再让 ${slave.slaveName} 充满乳汁。<span class="yellow">${His} 的充胀疗程已终止。</span>`);
			deflate(slave);
		} else if (slave.inflationType === InflationLiquid.CUM && (slave.inflationMethod === 1 || slave.inflationMethod === 2) && (dairyL === 0 || cumSlaves().length === 0 || V.dairy === 0) && V.arcologies[0].FSPastoralistLaw !== 1) {
			r.push(`你不再拥有功能性的精液奶源。 <span class="yellow"> ${His} 的充气计划已经结束。 </span>`);
			deflate(slave);
		} else if (slave.inflationType === InflationLiquid.CUM && slave.inflationMethod === 3 && cow.balls === 0) {
			r.push(`${cow.slaveName} 不再有睾丸，因此无法再让 ${slave.slaveName} 充满精液。<span class="yellow">${His} 的充胀疗程已终止。</span>`);
			deflate(slave);
		} else if (slave.bellyImplant >= 1500) {
			if (slave.inflation > 1) {
				r.push(`由于 ${his} 充盈的腹部植入物造成的压力不断增大，<span class="yellow">${he} 无法再将 ${himself} 充胀到 ${he} 过去所能达到的那么大。</span>`);
				slave.inflation = 1;
				SetBellySize(slave);
			} else {
				slave.bellyFluid = 2000;
				SetBellySize(slave);
			}
		} else if (slave.bellyPreg >= 1500) {
			if (slave.inflation > 1) {
				r.push(`由于${his}孕期不断增大带来的压力，<span class="yellow">${he}再也无法像以前那样把${himself}填得像${he}过去那么大。</span>`);
				slave.inflation = 1;
				SetBellySize(slave);
			} else {
				slave.bellyFluid = 2000;
				SetBellySize(slave);
			}
		} else if ((slave.inflationType === InflationLiquid.MILK || slave.inflationType === InflationLiquid.CUM) && slave.inflationMethod === 3) {
			const harvest = (slave.inflationType === InflationLiquid.MILK) ? Math.trunc(milkAmount(cow) / 14) : Math.trunc(cumAmount(cow) / 70);
			if (slave.inflation === 3 && harvest < 8) {
				r.push(`${cow.slaveName} 难以产出所需数量的`);
				if (harvest < 2) {
					r.push(`连填满${him}都需要${slave.inflationType}。<span class="yellow">${His}的充胀疗程已经终止。</span>`);
					deflate(slave);
				} else if (harvest < 4) {
					r.push(`${slave.inflationType}，所以<span class="yellow">${his}的份量已减少到仅仅两升。</span>`);
					slave.inflation = 1;
					SetBellySize(slave);
				} else {
					r.push(`${slave.inflationType}，因此<span class="yellow">${his}的份量已减少至四升。</span>`);
					slave.inflation = 2;
					SetBellySize(slave);
				}
			} else if (slave.inflation === 2 && harvest < 4) {
				r.push(`${cow.slaveName} 难以产出所需数量的`);
				if (harvest < 2) {
					r.push(`连填满${him}都需要${slave.inflationType}。<span class="yellow">${His}的充胀疗程已经终止。</span>`);
					deflate(slave);
				} else {
					r.push(`${slave.inflationType}，因此<span class="yellow">${his}的份量已减少至两升。</span>`);
					slave.inflation = 1;
					SetBellySize(slave);
				}
			} else if (slave.inflation === 1 && harvest < 2) {
				r.push(`${cow.slaveName}难以产出所需量的${slave.inflationType}，甚至连给${him}一顿简单的饭都做不到。<span class="yellow">${His}的充胀疗程已经终止。</span>`);
				deflate(slave);
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function gluttonousReaction(slave) {
		if (slave.inflationMethod === 1 || slave.inflationMethod === 3) {
			if (slave.inflation === 3) {
				r.push(`吃得饱饱的肚子，<span class="mediumaquamarine">心满意足地</span>，期待着${his}的下一顿大餐。`);
				slave.devotion += 5;
				slave.trust += 5;
			} else if (slave.inflation === 2) {
				r.push(`紧绷的肚子<span class="mediumaquamarine">满足地，</span>期待着${his}的下一次喂食。`);
				slave.devotion += 4;
				slave.trust += 4;
			} else if (slave.inflation === 1) {
				r.push(`肚子满足地晃荡着<span class="mediumaquamarine">，</span> 期待着 ${his} 的下一顿饭。`);
				slave.devotion += 3;
				slave.trust += 3;
			}
		} else {
			if (slave.inflation === 3) {
				r.push(`taut`);
				slave.devotion += 4;
				slave.trust += 4;
			} else if (slave.inflation === 2) {
				r.push(`full`);
				slave.devotion += 3;
				slave.trust += 3;
			} else if (slave.inflation === 1) {
				r.push(`sloshing`);
				slave.devotion += 1;
				slave.trust += 1;
			}
			r.push(`肚子 <span class="mediumaquamarine">满足地，</span>尽管 ${he} 希望 ${he} 能把它吞下去。`);
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function milkInflationMethod(slave) {
		if (slave.inflationMethod === 1) {
			r.push(`从乳汁龙头吮吸，直到${his}的胃`);
		} else if (slave.inflationMethod === 2) {
			r.push(`从奶嘴灌满${his}的直肠，直到${his}的胃`);
		} else if (slave.inflationMethod === 3) {
			r.push(`从${cow.slaveName}吸吮，直到${his}的肚子`);
			cow.lactationDuration = 2;
			cow.boobs -= cow.boobsMilk;
			cow.boobsMilk = 0;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function cumInflationMethod(slave) {
		if (slave.inflationMethod === 1) {
			r.push(`从乳汁龙头吮吸，直到${his}的胃`);
		} else if (slave.inflationMethod === 2) {
			r.push(`从奶嘴灌满${his}的直肠，直到${his}的胃`);
		} else if (slave.inflationMethod === 3) {
			r.push(`吮吸${cow.slaveName}的${(cow.dick > 0) ? `cock` : `cum hole`} until ${his} stomach is`);
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function anorexicBloatSize(slave) {
		if (slave.inflation === 3) {
			r.push(`<span class="health dec">痛苦地胀大</span>，几乎达到两加仑`);
			healthDamage(slave, 10);
			slave.devotion -= 8;
			slave.trust -= 8;
		} else if (slave.inflation === 2) {
			r.push(`因近四升而鼓胀`);
			slave.devotion -= 5;
			slave.trust -= 5;
		} else if (slave.inflation === 1) {
			r.push(`鼓胀着将近两升`);
			slave.devotion -= 3;
			slave.trust -= 3;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function milkOrCumSize(slave) {
		if (slave.inflation === 3) {
			r.push(`${He} 为你让 ${himself} 保持<span class="health dec">痛苦地充盈</span>。`);
			healthDamage(slave, 10);
		} else if (slave.inflation === 2) {
			r.push(`${He} 已经鼓胀起来，但还没到绷紧的程度。`);
		} else if (slave.inflation === 1) {
			r.push(`${He} 已经肿胀起来，但还没到肉眼可见地晃动的程度。`);
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function fillUp(slave) {
		let distensionTerm;
		if (slave.inflation === 3) {
			distensionTerm = `让${him}看起来快要撑破了`;
		} else if (slave.inflation === 2) {
			distensionTerm = `让${him}看起来像怀孕了`;
		} else {
			distensionTerm = `使${his}的肚子明显鼓胀起来`;
		}

		switch (slave.inflationType) {
			case InflationLiquid.WATER:
				r.push(`${He} 确保用几乎填满 ${his} 的后部`);
				if (slave.inflation === 3) {
					r.push(`两加仑水，${distensionTerm}，每当${he}漏出或需要释放${his}的负荷时。${He}为你让${himself}保持<span class="health dec">痛苦地饱胀</span>。`);
					healthDamage(slave, 10);
				} else if (slave.inflation === 2) {
					r.push(`四升水，${distensionTerm}，每当${he}漏出或需要排出${his}负荷时。${He}已经充盈到膨胀，但还没到绷紧的程度。`);
				} else if (slave.inflation === 1) {
					r.push(`两升水，${distensionTerm}，每当 ${he} 漏出或需要排出 ${his} 负荷时。${He} 满到足以肿胀，但还不足以明显晃动。`);
				}
				break;

			case InflationLiquid.URINE:
				r.push(`${He} 确保用几乎填满 ${his} 的后部`);
				if (slave.inflation === 3) {
					r.push(`两加仑尿液，每当 ${he} 漏出或需要排出 ${his} 负载时就会 ${distensionTerm}。${He} 让 ${himself} 为 <span class="health dec">痛苦地胀满</span> 供你使用。`);
					healthDamage(slave, 10);
				} else if (slave.inflation === 2) {
					r.push(`四升尿液，${distensionTerm}，每当${he}漏出或需要排出${his}负荷时。${He}已经充盈到膨胀，但还没到绷紧的程度。`);
				} else if (slave.inflation === 1) {
					r.push(`两升尿液，${distensionTerm}，每当 ${he} 漏出或需要排出 ${his} 负荷时。${He} 满到足以肿胀，但还不足以明显晃动。`);
				}
				break;

			case InflationLiquid.APHRO:
				r.push(`${He} 确保用几乎填满 ${his} 的后部`);
				if (slave.inflation === 3) {
					r.push(`两加仑催情药液，每当 ${he} 漏出或 ${his} 身体吸收过多时，就会让 ${him} 看起来快要胀破。${He} 让 ${himself} 为 <span class="health dec">痛苦地胀满</span> 供你使用，不过 ${he} 在 ${his} 情欲的驱使下几乎注意不到。尽管让 ${his} 身体灌满催情药并不会让 ${him} 更加顺从，但确实会放大它们的效果。${His} 胀满催情药液的肚子`);
					healthDamage(slave, 10);
				} else if (slave.inflation === 2) {
					r.push(`四升催情药液，每当 ${he} 漏出或 ${his} 身体吸收过多时，就会让 ${him} 看上去像怀孕了。${He} 胀得鼓起来，但还不至于紧绷。尽管让 ${his} 身体因催情药而膨胀并不会让 ${him} 更加顺从，但确实会放大它们的效果。${His} 过度灌满催情药液的肚子`);
				} else if (slave.inflation === 1) {
					r.push(`两升催情药液，每当 ${he} 漏出或 ${his} 身体吸收过多时，就会让 ${his} 的肚子明显鼓起。${He} 胀得足够大，但还不至于明显晃动。${His} 灌满催情药液的肚子`);
				}
				if (slave.energy <= 95) {
					r.push(`<span class="libido inc">迅速提高${his}的性欲。</span>`);
					slave.energy += 5 * slave.inflation;
				} else {
					r.push(`无法改善${his}荒谬的性欲。`);
				}
				if (slave.fuckdoll === 0 && slave.fetish !== Fetish.MINDBROKEN) {
					r.push(`除了令人羞辱之外，它还会在化学层面上<span class="hotpink">提高${his}对性奴役的接受度</span>。`);
					slave.devotion += 5;
				}
				if (V.arcologies[0].FSBodyPuristLaw === 0 && V.healthyDrugsUpgrade === 0) {
					r.push(`如此高的剂量持续这么久<span class="health dec">并不健康。</span>`);
					healthDamage(slave, 5);
				}
				slave.chem += 2 * slave.inflation;
				if (slave.addict > 0) {
					slave.addict += slave.inflation * 3;
				} else if (jsRandom(1, 100) < 40 + (20 * slave.inflation)) {
					r.push(`${his}肠道内积存的所有催情药导致<span class="cyan">${him}成为催情药成瘾者。</span>`);
					slave.addict = 1;
				}
				break;

			case InflationLiquid.CURATIVE:
				r.push(`${He} 确保用几乎填满 ${his} 的后部`);
				if (slave.inflation === 3) {
					r.push(`两加仑治疗溶液，每当 ${he} 漏出或 ${his} 的身体吸收过多时，就会让 ${him} 看起来快要胀破。${He} 为你让 ${himself} 保持充盈，${his} 肠道里的治疗药物让 ${him} 尽管疼痛却仍然健康。`);
					if ((slave.assignment === Job.REST || slave.assignment === Job.SPA) && slave.fetish !== Fetish.MINDBROKEN) {
						r.push(`The curative enema ${he}'s on synergizes with rest, keeping ${him} asleep most of the time. This is an <span class="health inc">extremely effective health treatment,</span> though being filled to ${his} limit doesn't hasten ${his} recovery at all; it's just perverted.`);
						improveCondition(slave, 4);
					} else if (slave.health.condition < -20) {
						r.push(`<span class="health inc">${His} poor health rapidly improves</span> 在治疗性灌肠之下，尽管被灌满到 ${his} limit doesn't hasten ${his} recovery at all; it's just perverted.`);
						improveCondition(slave, 2);
					} else {
						r.push(`<span class="health inc">${His} health improves</span> 在治疗性灌肠之下，尽管被灌满到 ${his} limit doesn't hasten ${his} recovery at all; it's just perverted.`);
					}
					improveCondition(slave, 1);
				} else if (slave.inflation === 2) {
					r.push(`四升治疗溶液，每当${he}漏出或${his}身体吸收过多时，就会让${him}看起来像怀孕了一样。${He}已经胀得鼓起来，但还没到绷紧的程度。`);
					if ((slave.assignment === Job.REST || slave.assignment === Job.SPA) && slave.fetish !== Fetish.MINDBROKEN) {
						r.push(`The curative enema ${he}'s on synergizes with rest, keeping ${him} asleep most of the time. This is an <span class="health inc">extremely effective health treatment,</span> though being overfilled doesn't hasten ${his} recovery at all; it's just perverted.`);
						improveCondition(slave, 4);
					} else if (slave.health.condition < -20) {
						r.push(`<span class="health inc">${His}的健康状况在治疗性灌肠下迅速改善</span>，不过灌得过满并不会加快${his}的康复；那只是变态而已。`);
						improveCondition(slave, 2);
					} else {
						r.push(`<span class="health inc">${His}的健康在治疗性灌肠下有所改善，</span>不过灌得过满并不会加快${his}的康复；那只是变态而已。`);
					}
					improveCondition(slave, 6);
				} else if (slave.inflation === 1) {
					r.push(`两升治疗溶液，每当${he}漏出或${his}身体吸收过多时，都会使${his}的腹部明显胀大。${He}已经满到肿胀，但还不足以明显晃动。`);
					if ((slave.assignment === Job.REST || slave.assignment === Job.SPA) && slave.fetish !== Fetish.MINDBROKEN) {
						r.push(`${he}正在接受的治疗性灌肠与休息相辅相成，使${him}大部分时间都处于睡眠状态。这是一种<span class="health inc">极其有效的健康疗法。</span>`);
						improveCondition(slave, 4);
					} else if (slave.health.condition < -20) {
						r.push(`<span class="health inc">${His}健康状况不佳迅速改善</span>，这得益于治疗性灌肠。`);
						improveCondition(slave, 2);
					} else {
						r.push(`<span class="health inc">${His}的健康在治疗性灌肠下有所改善</span>。`);
					}
					improveCondition(slave, 6);
				}
				if (slave.fuckdoll === 0 && slave.fetish !== Fetish.MINDBROKEN) {
					r.push(`${He} <span class="mediumaquamarine">更信任你了</span>，因为你让${him}用上了昂贵的现代药物，尽管挺着那个肚子被人看见实在很尴尬。`);
					slave.trust += 1;
				}
				if (slave.health.condition >= 90) {
					r.push(`${He}的健康状况已经达到${he}所能有的最佳状态。<span class="yellow">${His}的治疗性灌肠疗程已经结束。</span>`);
					deflate(slave);
				}
				slave.chem += 2;
				break;

			case InflationLiquid.TIGHTEN:
				r.push(`${He} 确保用几乎填满 ${his} 的后部`);
				if (slave.inflation === 3) {
					r.push(`两加仑紧致溶液，每当 ${he} 漏出或 ${his} 的身体吸收过多时，就会让 ${him} 看起来快要胀破。${He} 为你让 ${himself} <span class="health dec">痛苦地充盈</span>。`);
					healthDamage(slave, 10);
				} else if (slave.inflation === 2) {
					r.push(`四升紧致液，每当 ${he} 泄漏或 ${his} 的身体吸收过多时，就会让 ${him} 看起来像怀孕一样。${He} 充盈得足以膨胀，但还没到绷紧的程度。`);
				} else if (slave.inflation === 1) {
					r.push(`两升紧致液，使${his}的肚子明显鼓起，每当${he}漏出或${his}的身体吸收过多时。${He}已经满到肿胀，但还没满到会明显晃动。`);
				}
				if (slave.geneMods.rapidCellGrowth === 1) {
					r.push(`对 ${him} 来说不幸的是，${his} 的身体在经历 ${he} 的弹性治疗后毫无紧致起来的迹象。`);
				} else {
					let dupeTextFlag = false;
					if (slave.anus > 1) {
						r.push(`该溶液在 ${his} 肠道内缓慢收紧 ${his} 的肛门`);
						if (slave.inflation === 3) {
							r.push(`被溶液填满到${his}极限并不会让它收得更紧或更快；这只是变态而已。`);
							dupeTextFlag = true;
						} else if (slave.inflation === 2) {
							r.push(`被溶液过度填满并不会让它收得更紧或更快；这只是变态而已。`);
							dupeTextFlag = true;
						}
						if (jsRandom(1, 100) > 60) {
							r.push(`到周末时，<span class="lime">${his} 的屁眼已经紧致了不少。</span>`);
							slave.anus--;
						}
					} else {
						r.push(`${His}的肛门紧得就像解决方案能制造出的最紧程度。`);
					}
					if (slave.vagina > 1) {
						r.push(`随着${his}的身体逐渐吸收了解决方案，其益处开始影响到${his}的阴道。`);
						if (!dupeTextFlag) {
							if (slave.inflation === 3) {
								r.push(`被溶液填满到${his}极限并不会让它收得更紧或更快；这只是变态而已。`);
							} else if (slave.inflation === 2) {
								r.push(`被溶液过度填满并不会让它收得更紧或更快；这只是变态而已。`);
							}
						}
						if (jsRandom(1, 100) > 80) {
							r.push(`到周末时，<span class="lime">${his}的阴道已经恢复了一些紧致度。</span>`);
							slave.vagina--;
						}
					} else if (slave.vagina === 1) {
						r.push(`${His} 老娘的屁股紧得跟解决方案能做到的极限一样。`);
					}
				}
				if ((slave.anus <= 1 && slave.vagina <= 1) || (slave.geneMods.rapidCellGrowth === 1)) {
					if (slave.vagina >= 0) {
						r.push(`${His} holes are`);
					} else {
						r.push(`${His} hole is`);
					}
					r.push(`紧到药物能达到的极限`);
					if (slave.geneMods.rapidCellGrowth === 1) {
						if (slave.vagina >= 0) {
							r.push(`them`);
						} else {
							r.push(`it`);
						}
						r.push(`由于治疗抵消了他们的努力。<span class="yellow">${His} 的收紧灌肠方案已经结束。</span>`);
						deflate(slave);
					} else if ([Job.CLUB, Job.BROTHEL].includes(slave.assignment)) {
						if (slave.vagina >= 0) {
							r.push(`them,`);
						} else {
							r.push(`it,`);
						}
						r.push(`但考虑到${his}的任务，${he}很可能再次被撑开，所以${his}的收紧灌肠疗程继续。`);
					} else {
						if (slave.vagina >= 0) {
							r.push(`她们。`);
						} else {
							r.push(`it.`);
						}
						r.push(`<span class="yellow">${His}的收紧灌肠疗程已结束。</span>`);
						deflate(slave);
					}
				}
				slave.chem += 2;
				break;

			case InflationLiquid.MILK:
				r.push(`整个星期，${he}`);
				if (slave.behavioralFlaw === BehavioralFlaw.ANOREXIC) {
					r.push(`<span class="mediumorchid">不情愿地</span>`);
					milkInflationMethod(slave);
					anorexicBloatSize(slave);
					r.push(`${distensionTerm} 的牛奶。${He} 费力地把 ${his} 这顿油腻的液体餐留在胃里，<span class="gold">害怕</span>否则会受到惩罚。`);
				} else if (slave.behavioralFlaw === BehavioralFlaw.GLUTTONOUS) {
					r.push(`<span class="hotpink">${slave.inflationMethod === 2 ? `happily` : `eagerly`}</span>`);
					milkInflationMethod(slave);
					if (slave.inflation === 3) {
						r.push(`<span class="health dec">痛苦地胀大</span>，几乎达到两加仑`);
						healthDamage(slave, 10);
					} else if (slave.inflation === 2) {
						r.push(`因近四升而鼓胀`);
					} else if (slave.inflation === 1) {
						r.push(`鼓胀着将近两升`);
					}
					r.push(`奶水，${distensionTerm}。${He}揉搓${his}`);
					gluttonousReaction(slave);
				} else {
					r.push(`makes sure to`);
					if (slave.inflationMethod === 1) {
						r.push(`让${himself}几乎装满`);
					} else if (slave.inflationMethod === 2) {
						r.push(`用近乎……填满${his}的后庭`);
					} else if (slave.inflationMethod === 3) {
						r.push(`继续从${cow.slaveName}吸吮，直到${he}几乎被填满`);
						cow.lactationDuration = 2;
						cow.boobs -= cow.boobsMilk;
						cow.boobsMilk = 0;
					}
					if (slave.inflation === 3) {
						r.push(`两加仑牛奶，`);
					} else if (slave.inflation === 2) {
						r.push(`四升牛奶，`);
					} else if (slave.inflation === 1) {
						r.push(`two liters of milk,`);
					}
					if (slave.inflationMethod === 2) {
						r.push(`${distensionTerm}，每当 ${he} 漏出或需要释放 ${his} 负荷时。`);
					} else {
						r.push(`${distensionTerm}.`);
					}
					milkOrCumSize(slave);
				}
				break;

			case InflationLiquid.CUM:
				r.push(`整个星期，${he}`);
				if (slave.behavioralFlaw === BehavioralFlaw.ANOREXIC) {
					r.push(`<span class="mediumorchid">不情愿地</span>`);
					cumInflationMethod(slave);
					anorexicBloatSize(slave);
					r.push(`of cum, ${distensionTerm}.`);
					if (slave.inflationMethod === 1 || slave.inflationMethod === 3) {
						r.push(`${He} 努力控制住 ${his} 的液体餐，否则 <span class="gold"> 担心会受到 </span> 的惩罚。`);
					} else {
						r.push(`${He} 努力将${slave.inflation === 1 ? '' : slave.inflation === 2 ? 'huge ' : 'massive '}精液留在${him}内，<span class="gold">担心</span>不这样做会受到惩罚。`);
					}
				} else if (slave.behavioralFlaw === BehavioralFlaw.GLUTTONOUS) {
					r.push(`<span class="hotpink">${slave.inflationMethod === 2 ? `happily` : `eagerly`}</span>`);
					cumInflationMethod(slave);
					if (slave.inflation === 3) {
						r.push(`<span class="health dec">痛苦地胀大</span>，几乎达到两加仑`);
						healthDamage(slave, 10);
					} else if (slave.inflation === 2) {
						r.push(`因近四升而鼓胀`);
					} else if (slave.inflation === 1) {
						r.push(`鼓胀着将近两升`);
					}
					r.push(`精液，${distensionTerm}。${He}摩擦${his}`);
					gluttonousReaction(slave);
				} else {
					r.push(`makes sure to`);
					if (slave.inflationMethod === 1) {
						r.push(`让${himself}几乎装满`);
					} else if (slave.inflationMethod === 2) {
						r.push(`用近乎……填满${his}的后庭`);
					} else if (slave.inflationMethod === 3) {
						r.push(`吮吸${cow.slaveName}的${(cow.dick > 0) ? `cock` : `cum hole`} until ${he} is filled with nearly`);
					}
					if (slave.inflation === 3) {
						r.push(`two gallons of cum,`);
					} else if (slave.inflation === 2) {
						r.push(`four liters of cum,`);
					} else if (slave.inflation === 1) {
						r.push(`two liters of cum,`);
					}
					if (slave.inflationMethod === 2) {
						r.push(`${distensionTerm}，每当 ${he} 漏出或需要释放 ${his} 负荷时。`);
					} else {
						r.push(`${distensionTerm}.`);
					}
					milkOrCumSize(slave);
				}
				break;

			case InflationLiquid.FOOD:
				r.push(`整个星期，${he}`);
				if (slave.behavioralFlaw === BehavioralFlaw.ANOREXIC) {
					r.push(`将${his}的<span class="mediumorchid">厌恶</span>集中到你身上，同时${he}强行吞下几份奴隶食物，直到${his}的胃...`);
					if (slave.inflation === 3) {
						r.push(`<span class="health dec">因将近两加仑的糊状物而痛苦地胀满</span>，${distensionTerm}。`);
						healthDamage(slave, 10);
						slave.devotion -= 16;
						slave.trust -= 16;
					} else if (slave.inflation === 2) {
						r.push(`被将近四升的糊状物撑得腹胀，让 ${him} 活像怀了个食物宝宝。`);
						slave.devotion -= 10;
						slave.trust -= 10;
					} else if (slave.inflation === 1) {
						r.push(`肚子里灌了将近两升糊状物，胀得${his}的胃明显鼓了起来。`);
						slave.devotion -= 6;
						slave.trust -= 6;
					}
					r.push(`${He}努力控制住${his}的餐食，<span class="gold">担心否则会受到</span>惩罚。`);
				} else if (slave.behavioralFlaw === BehavioralFlaw.GLUTTONOUS) {
					r.push(`<span class="hotpink">急切地</span>把几份奴隶食物塞进${his}的嘴里，直到${his}的胃`);
					if (slave.inflation === 3) {
						r.push(`<span class="health dec">痛苦地胀大</span>，体内装着近两加仑的糊状物，${distensionTerm}。${He} 揉着${his}塞得满满的肚子，<span class="mediumaquamarine">满足地，</span>期待着${his}下一次暴食。`);
						healthDamage(slave, 10);
						slave.devotion += 10;
						slave.trust += 10;
					} else if (slave.inflation === 2) {
						r.push(`因近四升糊状物而胀大，让${him}的肚子鼓得活像怀了孕。${He} 揉着${his}紧绷的肚子，<span class="mediumaquamarine">满足地，</span>期待着${his}下一顿饭。`);
						slave.devotion += 7;
						slave.trust += 7;
					} else if (slave.inflation === 1) {
						r.push(`灌下了近两升糊状食物，让 ${his} 的肚子明显胀起。${He} 抚摸着 ${his} 撑得满满的肚子 <span class="mediumaquamarine">满足地</span>，期待着 ${his} 下一份。`);
						slave.devotion += 5;
						slave.trust += 5;
					}
				} else {
					r.push(`确保暴食直到`);
					if (slave.inflation === 3) {
						r.push(`${his} 的肚子里塞满了近两加仑的奴隶食物，${distensionTerm}。${He} 为了你让 ${himself} 一直 <span class="health dec">胀得难受</span>。`);
						healthDamage(slave, 10);
					} else if (slave.inflation === 2) {
						r.push(`${his} 的肚子里装满了将近四升奴隶食物，让${him} 撑出了不小的食物肚。${He} 已经饱到鼓胀，但还没到绷紧的程度。`);
					} else if (slave.inflation === 1) {
						r.push(`${he}已经吃了将近两升奴隶食物，${his}的肚子明显鼓了起来。${He}饱得发胀，但还没到能看出晃动的程度。`);
					}
				}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function mentalEffects(slave) {
		if (slave.fetish === Fetish.CUMSLUT && slave.inflationType === InflationLiquid.CUM && slave.bellyFluid >= 1500) {
			r.push(`被精液充满使${him}感受到<span class="hotpink">绝对的幸福。</span>`);
			slave.devotion += 5;
		} else if (slave.fetish === Fetish.MASOCHIST && slave.bellyFluid >= 10000) {
			r.push(`那种疼痛伴随着 <span class="hotpink">极致的快感</span>，因为 ${he} 正品味着这种独特的感觉。`);
			slave.devotion += 5;
		}
		if (slave.behavioralQuirk === BehavioralQuirk.FITNESS) {
			if ((slave.inflationType === InflationLiquid.MILK || slave.inflationType === InflationLiquid.CUM || slave.inflationType === InflationLiquid.FOOD) && slave.inflation > 0) {
				r.push(`${He}发誓要多锻炼，以应对<span class="mediumorchid">你强加给${him}的胀大的肚子。</span>不过体重增加只意味着更多锻炼的机会。`);
				slave.devotion -= 3;
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function foodMeansFat(slave) {
		if (slave.inflationType === InflationLiquid.MILK) {
			if (slave.weight < 200) {
				r.push(`${His}的身体<span class="lime">会变得更丰满一些</span>，因为它吸收了${his}消化道中的乳汁。`);
				slave.weight += 2;
				if (slave.weightDirection === 1) {
					slave.weight += 2;
				}
			}
			if (jsRandom(1, 100) > 50 / gigantomastiaMod && slave.boobs < 3000 * gigantomastiaMod) {
				r.push(`${he} 消化着 ${his} 消化道中的乳汁，${His} 的乳房 <span class="lime">因脂肪增加而胀大</span>。`);
				slave.boobs += 200;
			}
			if (jsRandom(1, 100) > (50 / rearLipedemaDivider) && slave.butt < 7 + ((7 / 2) * rearLipedemaMod)) {
				r.push(`${he} 消化着 ${his} 消化道中的乳汁，${His} 的臀部 <span class="lime">因脂肪增加而变丰满</span>。`);
				slave.butt += 1;
			}
		} else if (slave.inflationType === InflationLiquid.FOOD) {
			if (slave.weight < 200) {
				r.push(`${His}的身体在消化${his}消化道中的食物时<span class="lime">迅速增重</span>。`);
				slave.weight += 4;
				if (slave.weightDirection === 1) {
					slave.weight += 2;
				}
			}
			if (jsRandom(1, 100) > 50 / gigantomastiaMod && slave.boobs < 3000 * gigantomastiaMod) {
				r.push(`${His} 乳房 <span class="lime">胀大</span>，因脂肪增加，同时 ${he} 消化 ${his} 消化道中的食物。`);
				slave.boobs += 200;
			}
			if (jsRandom(1, 100) > (50 / rearLipedemaDivider) && slave.butt < 7 + ((7 / 2) * rearLipedemaMod)) {
				r.push(`${His} 臀部 <span class="lime">胀大</span>，因脂肪增加，同时 ${he} 消化 ${his} 消化道中的食物。`);
				slave.butt += 1;
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function cervixImplantFluidConversion(slave) {
		if (slave.inflationMethod === 2 && slave.cervixImplantTarget !== "none") {
			r.push(`${His} 直肠微型泵植入物在一周内从 ${him} 体内的 ${slave.inflationType} 中滤出一些液体，`);
			if (slave.cervixImplantTarget === "all") {
				r.push(`<span class="change positive">将其添加到${his}可填充植入物中。</span>`);
			} else if (slave.cervixImplantTarget === "TnA") {
				r.push(`<span class="change positive">将其添加到${his}的胸部和臀部植入物上。</span>`);
			} else if (slave.cervixImplantTarget === "mombod") {
				r.push(`<span class="change positive">将大部分添加到${his}的腹部植入物，其余的添加到${his}的乳房植入物。</span>`);
			} else if (slave.cervixImplantTarget === "bottomHeavy") {
				r.push(`<span class="change positive">将其加入${his}的臀部和腹部植入物中。</span>`);
			} else if (slave.cervixImplantTarget === "boobsImplant") {
				r.push(`<span class="change positive">添加到${his}的胸部植入物中。</span>`);
			} else if (slave.cervixImplantTarget === "buttImplant") {
				r.push(`<span class="change positive">将其添加到${his}臀部植入物中。</span>`);
			} else {
				r.push(`<span class="change positive">将其添加到${his}腹部植入物中。</span>`);
			}
			cervixPumpFillsImplant(slave, 200);
		}
	}
};
