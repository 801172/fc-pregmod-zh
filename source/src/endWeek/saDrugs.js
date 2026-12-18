/**
 * @param {FC.SlaveState} slave
 * @returns {string}
 */
App.SlaveAssignment.drugs = function saDrugs(slave) {
	let r = "";

	const intensive = (slave.drugs === Drug.INTENSIVEBREAST || slave.drugs === Drug.INTENSIVEBUTT ||
		slave.drugs === Drug.INTENSIVEPENIS || slave.drugs === Drug.INTENSIVETESTICLE) ? 1 : 0;
	const gigantomastiaMod = getMastiaMod(slave);
	const rearLipedemaMod = slave.geneticQuirks.rearLipedema === 2 ? 1 : 0;
	const boobSize = App.Medicine.fleshSize(slave, 'boobs');
	const buttSize = App.Medicine.fleshSize(slave, 'butt');

	const {
		he, him, his, himself, He, His
	} = getPronouns(slave);

	if (slave.drugs !== Drug.NONE) {
		drugEffects(slave);
	}
	if (slave.pregControl !== "none" && slave.pregKnown === 1) {
		pregnancyDrugEffects(slave);
	}
	if (slave.curatives > 1) {
		curativeEffects(slave);
	}
	if (slave.aphrodisiacs > 0) {
		aphrodisiacEffects(slave);
	}
	healthAndWellness(slave);
	if (slave.drugs !== Drug.NONE) {
		drugExpiry(slave);
	}

	return r;

	/**
	 * @param {FC.SlaveState} slave
	 * @returns {string}
	 */
	function galactorrheaTriggerCheck(slave) {
		if (slave.geneticQuirks.galactorrhea === 2 && slave.lactation === 0 && random(1, 100) <= slave.hormoneBalance) {
			slave.lactation = 1;
			slave.lactationDuration = 2;
			if (V.geneticMappingUpgrade > 0) {
				return ` 激素的突然激增毫不意外地 <span class="lime">引发了 ${his} 的溢乳。</span>`;
			} else {
				return ` 激素影响已导致 ${him} 开始 <span class="lime">泌乳。</span>`;
			}
		}
		return "";
	}

	/**
	 * Decreases butt growth if NCS is active.
	 *
	 * @param {FC.SlaveState} slave
	 * @param {number} growth without NCS applied
	 * @returns {number}
	 */
	function ncsFightsButtGrowth(slave, growth) {
		if (slave.geneMods.NCS === 1) {
			growth = Math.trunc(growth / 2.2);
			r += ` ${His} <span class="orange">NCS</span>开始起作用，对抗臀部增长，`;
			if (growth > 1) {
				r += `将多余的脂肪转化为性欲能量。`;
			} else {
				r += `but has no effect.`;
			}
			slave.energy += growth;
		}
		return growth;
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function drugEffects(slave) {
		let dietInfluence;
		let growth;
		let shrinkage;

		r += ` `;
		switch (slave.drugs) {
			case Drug.HORMONEENHANCE:
				r += `${His} 的药物方案让 ${his} 的身体准备好接受激素效果。`;
				break;
			case Drug.HORMONEBLOCK:
				break; // hormone blockers take effect solely in saLongTermEffects - this is a placeholder to prevent the unrecognized drug handler from clearing .drugs
			case Drug.PRIAPISM:
				if (slave.dick === 0) {
					r += `由于${he}没有阴茎，试图让它保持勃起毫无意义。<span class="yellow">${His}的药物方案已经结束。</span>`;
					slave.drugs = Drug.NONE;
				} else if (slave.chastityPenis === 1) {
					r += `紧致的笼子套在被迫勃起的阴茎上是个糟糕的组合，因此 <span class="yellow">${his} 的药物方案已被终止。</span>`;
					slave.drugs = Drug.NONE;
				} else if (slave.health.condition <= -50) {
					r += `${He} 身体太差，不能再冒阴茎异常勃起引发进一步健康并发症的风险。<span class="yellow">${His} 的药物治疗方案已经结束。</span>`;
					slave.drugs = Drug.NONE;
				} else if (slave.dick > 10) {
					r += `${His}的阴茎太过巨大，试图强行勃起会要了${him}的命。<span class="yellow">${His}的药物疗程已被仁慈地终止了。</span>`;
					slave.drugs = Drug.NONE;
				} else {
					r += `${His}的药物制度让${his}的阴茎<span class="health dec">痛苦地保持勃起。</span>`;
					healthDamage(slave, 5);
					if (slave.dick >= 7) {
						r += ` 为了维持 ${his} 那巨大的阴茎坚硬，所需的血液量对 ${his} 的健康造成了 <span class="health dec"> 严重的影响！</span>`;
						healthDamage(slave, slave.dick * 5);
					}
				}
				break;
			case Drug.PSYCHOSUPP:
				if (slave.fetish !== Fetish.MINDBROKEN) {
					r += `精神抑制剂<span class="hotpink">会削弱${his}质疑${his}自身角色</span>或<span class="mediumaquamarine">独立思考的能力。</span>`;
					slave.devotion += 4;
					slave.trust += 4;
					if (slave.intelligence >= -95) {
						r += ` 它们<span class="orange">也会对${his}的智力产生负面影响，</span>。`;
						slave.intelligence -= 5;
					}
					if (slave.fuckdoll === 0 && slave.intelligence < -15 && slave.fetishStrength <= 60 && slave.fetish !== Fetish.SUBMISSIVE && fetishChangeChance(slave) > jsRandom(0, 100)) {
						r += `药物造成的<span class="lightcoral">顺从</span>意愿也侵入了${his}的性欲。`;
						slave.fetish = Fetish.SUBMISSIVE;
						slave.fetishKnown = 1;
						slave.fetishStrength = 10;
					}
				} else {
					r += `精神抑制剂对${his}被动的心智几乎不起作用。`;
				}
				break;
			case Drug.PSYCHOSTIM:
				r += `${He} 每餐都会喝一杯<span class="deepskyblue">提神</span>茶；`;
				if (slave.fetish !== Fetish.MINDBROKEN) {
					r += ` 舒缓的饮品<span class="mediumaquamarine">让${his}的心情平复下来。</span>`;
					if (slave.devotion < -50) {
						slave.trust += 6;
					} else if (slave.devotion < -20) {
						slave.trust += 4;
					} else if (slave.devotion <= 20) {
						slave.trust += 2;
					} else {
						slave.trust += 1;
					}
					slave.intelligence += 1;
					if (slave.energy > 60) {
						r += ` ${He}也<span class="libido dec">更少花时间想着性事，</span>。`;
						if (slave.energy > 95) {
							slave.energy -= 3;
						} else if (slave.energy > 80) {
							slave.energy -= 2;
						} else {
							slave.energy -= 1;
						}
					}
				} else {
					r += ` 它对 ${his} 被动的心智几乎没有影响。`;
				}
				break;
			case Drug.HYPERBREAST:
				slave.chem += 2;
				growth = (1 + V.injectionUpgrade) * 3 * gigantomastiaMod;
				r += ` ${He}接受<span class="lime">的直接注射`;
				if (V.injectionUpgrade !== 0) {
					r += ` advanced`;
				}
				r += `超生长激素，直接注入${his}的乳房；</span>`;
				if (slave.diet === Diet.FATTEN) {
					r += ` ${he}所需消耗的所有食物都用于促进生长，`;
					if (slave.health.condition > -20) {
						r += `and`;
					} else {
						r += `but`;
					}
					growth += 6;
				} else if (slave.diet === Diet.FERTILITY) {
					r += ` ${his} 食物中的生育激素有利于乳房发育， `;
					if (slave.health.condition > -20) {
						r += `and`;
					} else {
						r += `but`;
					}
					growth += 1;
				} else if (slave.diet === Diet.RESTRICTED) {
					r += ` ${his}的受限饮食意味着${his}的身体几乎没有可用于生长的资源，`;
					if (slave.health.condition > -20) {
						r += `and`;
					} else {
						r += `but`;
					}
					growth -= 1;
				} else if (slave.weight > 130) {
					r += ` ${he}为维持${his}而吃下的巨量食物 ${slave.weight > 195 ? `whale-like` : `hugely fat`} body helps support growth, `;
					if (slave.health.condition > -20) {
						r += `and`;
					} else {
						r += `but`;
					}
					growth += 4;
				} else if (slave.weight > 30) {
					r += ` ${he}为维持${his}而吃下的丰盛食物 ${slave.weight > 95 ? `fat` : `chubby`} body helps support growth, `;
					if (slave.health.condition > -20) {
						r += `and`;
					} else {
						r += `but`;
					}
					growth += 2;
				} else if (slave.weight <= -30) {
					r += ` ${he}为保持苗条而必须维持的饮食阻碍了身体发育，`;
					if (slave.health.condition > -20) {
						r += `and`;
					} else {
						r += `but`;
					}
					growth--;
				}
				if (slave.health.condition > 80) {
					r += ` ${his} 完美的健康状况对成长支持极佳， `;
					if (slave.boobs < 5000 || slave.boobs >= 10000) {
						r += `and`;
					} else {
						r += `but`;
					}
					growth += 6;
				} else if (slave.health.condition > -20) {
					r += ` ${his}的健康状况支持生长， `;
					if (slave.boobs < 2000 || slave.boobs >= 10000) {
						r += `and`;
					} else {
						r += `but`;
					}
				} else {
					r += ` ${his}健康状况不佳不利于稳定生长，但`;
					growth--;
				}
				r += ` ${his}`;
				if (slave.boobs < 800) {
					r += ` 小巧的胸部往往会迅速发育。`;
					growth += 10;
					if (slave.boobShape !== BreastShape.SAGGY && slave.boobsImplant / slave.boobs < 0.5 && slave.breastMesh !== 1) {
						if (jsRandom(1, 10) < 5) {
							r += `当 ${his} 的胸部迅速增长时，它们在自身快速增重下变得下垂。`;
							slave.boobShape = BreastShape.SAGGY;
						}
					}
				} else if (slave.boobs < 2000) {
					r += `适度的乳房往往快速生长。`;
					growth += 8;
					if (slave.boobShape !== BreastShape.SAGGY && slave.boobsImplant / slave.boobs < 0.5 && slave.breastMesh !== 1) {
						if (jsRandom(1, 10) < 5) {
							r += `当 ${his} 的胸部迅速增长时，它们在自身快速增重下变得下垂。`;
							slave.boobShape = BreastShape.SAGGY;
						}
					}
				} else if (slave.boobs < 5000) {
					r += `丰满的乳房往往适度生长。`;
					growth += 6;
					if (slave.boobShape !== BreastShape.SAGGY && (slave.boobsImplant / slave.boobs < 0.5) && slave.breastMesh !== 1) {
						if (jsRandom(1, 10) === 1) {
							r += ` 随着它们的增长，它们 <span class="coral">开始因自身的巨大重量而下垂</span>，${his}的乳房组织将${his}的乳头向下引导。`;
							slave.boobShape = BreastShape.SAGGY;
						}
					}
				} else if (slave.boobs < 10000) {
					r += `巨大的乳房往往缓慢生长。`;
					growth += 4;
					if (slave.boobShape !== BreastShape.SAGGY && (slave.boobsImplant / slave.boobs < 0.5) && slave.breastMesh !== 1) {
						if (jsRandom(1, 10) === 1) {
							r += ` 随着它们的增长，它们 <span class="coral">开始因自身的巨大重量而下垂</span>，${his}的乳房组织将${his}的乳头向下引导。`;
							slave.boobShape = BreastShape.SAGGY;
						}
					}
				} else {
					r += ` 巨型乳房的大小正合适，能体验到药物承诺的爆炸性增长。`;
					growth += 10;
					if (slave.boobShape !== BreastShape.NORMAL && (slave.boobsImplant / slave.boobs < 0.9) && slave.breastMesh !== 1) {
						if (jsRandom(1, 10) === 1) {
							r += ` ${His} <span class="coral">乳房失去其独特形状</span>，以适应其怪物般不自然的尺寸。${his}这团乳房实在无处可去，其膨胀撑满了${his}乳房，并使${his}乳头向前凸出。`;
							slave.boobShape = BreastShape.NORMAL;
						}
					}
				}
				if (slave.geneMods.NCS === 1) {
					growth = Math.trunc(growth / 2.2);
					r += ` ${His} <span class="orange">NCS</span> 开始运作，抵抗胸部增长，将多余的脂肪转化为 ${him} 的性能量。`;
					slave.energy += growth;
				}
				growth = 25 * Math.trunc(growth * 0.8);
				slave.boobs += Math.clamp(growth, 25, 5000);
				if (jsRandom(1, 100) > 30 + (slave.areolae * 10) && slave.areolae < 4) {
					r += ` 乳房尺寸的增加 <span class="lime">拉伸并扩大 ${his}乳晕。</span>`;
					slave.areolae += 1;
				}
				if (jsRandom(1, 100) > 70 && slave.nipples !== NippleShape.INVERTED && slave.nipples !== NippleShape.FUCKABLE && slave.nipples !== NippleShape.FLAT) {
					if ([NippleShape.CUTE, NippleShape.HUGE, NippleShape.PUFFY, NippleShape.TINY].includes(slave.nipples)) {
						r += ` 爆炸性增加的胸部组织也 <span class="lime">完全吞没 ${his} 乳头。</span>`;
						slave.nipples = NippleShape.INVERTED;
					}
				}
				if (slave.geneticQuirks.gigantomastia === 3 && jsRandom(1, 200) < slave.hormoneBalance) {
					slave.geneticQuirks.gigantomastia = 2;
				}
				if (slave.geneticQuirks.macromastia === 3 && jsRandom(1, 200) < slave.hormoneBalance) {
					slave.geneticQuirks.macromastia = 2;
				}
				if (slave.geneticQuirks.galactorrhea === 2 && slave.lactation === 0 && random(1, 50) <= slave.hormoneBalance) {
					if (V.geneticMappingUpgrade > 0) {
						r += ` 激素的突然激增毫不意外地 <span class="lime">引发了 ${his} 的溢乳。</span>`;
					} else {
						r += ` 激素影响已导致 ${him} 开始 <span class="lime">泌乳。</span>`;
					}
					slave.lactation = 1;
					slave.lactationDuration = 2;
				}
				break;
			case Drug.GROWBREAST:
			case Drug.INTENSIVEBREAST:
				growth = 1 + V.injectionUpgrade * gigantomastiaMod;
				r += ` ${He}获得<span class="lime">`;
				if (intensive) {
					r += ` massive`;
					growth *= 2;
				}
				r += ` injections of`;
				if (V.injectionUpgrade !== 0) {
					r += ` advanced`;
				}
				r += ` 生长激素，直接注入 ${his} 的乳房；</span>`;
				if (slave.diet === Diet.FATTEN) {
					r += ` ${he}所需消耗的所有食物都用于促进生长，`;
					if (slave.health.condition > -20) {
						r += `and`;
					} else {
						r += `but`;
					}
					growth += 2;
				} else if (slave.diet === Diet.FERTILITY) {
					r += ` ${his} 食物中的生育激素有利于乳房发育， `;
					if (slave.health.condition > -20) {
						r += `and`;
					} else {
						r += `but`;
					}
					growth += 1;
				} else if (slave.diet === Diet.RESTRICTED) {
					r += ` ${his}的受限饮食意味着${his}的身体几乎没有可用于生长的资源，`;
					if (slave.health.condition > -20) {
						r += `but`;
					} else {
						r += `and`;
					}
					growth -= 2;
				} else if (slave.weight > 130) {
					r += ` ${he}为维持${his}而吃下的巨量食物 ${slave.weight > 195 ? `whale-like` : `hugely fat`} body helps support growth, `;
					if (slave.health.condition > -20) {
						r += `and`;
					} else {
						r += `but`;
					}
					growth++;
				} else if (slave.weight > 30) {
					r += ` ${he}为维持${his}而吃下的丰盛食物 ${slave.weight > 95 ? `fat` : `chubby`} body helps support growth, `;
					if (slave.health.condition > -20) {
						r += `and`;
					} else {
						r += `but`;
					}
					growth++;
				} else if (slave.weight <= -30) {
					r += ` ${he}为保持苗条而必须维持的饮食阻碍了身体发育，`;
					if (slave.health.condition > -20) {
						r += `and`;
					} else {
						r += `but`;
					}
					growth--;
				}
				if (slave.health.condition > 80) {
					r += ` ${his} 完美的健康状况对成长支持极佳， `;
					if (slave.boobs < 2000) {
						r += `and`;
					} else {
						r += `but`;
					}
					growth++;
				} else if (slave.health.condition > -20) {
					r += ` ${his}的健康状况支持生长， `;
					if (slave.boobs < 2000) {
						r += `and`;
					} else {
						r += `but`;
					}
				} else {
					r += ` ${his}健康状况不佳，无法支撑稳定增长，`;
					if (slave.boobs < 2000) {
						r += `and`;
					} else {
						r += `but`;
					}
					growth--;
				}
				r += ` ${his}`;
				if (slave.boobs < 800) {
					r += ` 适中的胸部往往会快速发育。`;
					growth += 3;
					if (slave.boobShape !== BreastShape.TORPEDO && slave.boobShape !== BreastShape.WIDE && slave.breastMesh !== 1) {
						if (jsRandom(1, 10) === 1) {
							if (slave.shoulders < 0) {
								r += ` <span class="lime">随着${his}的乳房长大，它们在${his}狭窄肩膀的框架内呈现出鱼雷形，</span>从${his}的胸前长长地突出，在${he}赤裸时愉悦地晃动。`;
								slave.boobShape = BreastShape.TORPEDO;
							} else {
								r += ` <span class="lime">随着${his}的乳房变大，它们会横跨${his}宽阔的胸膛分布，</span>即使${he}没有仰躺在${his}的背上，也会向两侧摊开。`;
								slave.boobShape = BreastShape.WIDE;
							}
						}
					}
				} else if (slave.boobs < 2000) {
					r += `大乳房往往容易生长。`;
					growth += 2;
					if (slave.boobShape === BreastShape.SAGGY || (slave.boobShape === BreastShape.DOWNWARD && slave.breastMesh !== 1)) {
						if (jsRandom(1, 10) === 1) {
							r += ` <span class="lime"> 随着她们的成长，她们的乳房不再下垂， </span> 扩张的组织将 ${his} 的乳头向上托起，指向前方。`;
							slave.boobShape = BreastShape.NORMAL;
						}
					}
				} else if (slave.boobs < 5000) {
					r += `丰满的乳房往往缓慢生长。`;
					growth++;
					if (slave.boobShape !== BreastShape.SAGGY && (slave.boobsImplant / slave.boobs < 0.5) && slave.breastMesh !== 1) {
						if (jsRandom(1, 10) === 1) {
							r += ` <span class="coral">随着它们的增长，它们开始因自身的巨大重量而下垂</span>，${his}的乳房组织将${his}的乳头向下引导。 `;
							slave.boobShape = BreastShape.SAGGY;
						}
					}
				} else {
					r += ` 巨大的乳房往往增长得非常缓慢。`;
					if (slave.boobShape !== BreastShape.NORMAL && slave.breastMesh !== 1) {
						if (jsRandom(1, 10) === 1) {
							r += ` <span class="coral">${His}的乳房在适应其巨大而反常的尺寸时，失去了原本独特的形状</span>。${his}的那团乳房实在无处可去，其膨胀撑满了${his}的乳房，并使${his}的乳头向前挺出。`;
							slave.boobShape = BreastShape.NORMAL;
						}
					}
				}
				if (slave.geneMods.NCS === 1) {
					growth = Math.trunc(growth / 2.2);
					r += ` ${His} <span class="orange">NCS</span> 开始运作，抵抗胸部增长，将多余的脂肪转化为 ${him} 的性能量。`;
					slave.energy += growth;
				}
				growth = 25 * Math.trunc(growth * 0.8);
				slave.boobs += Math.clamp(growth, 25, 200);
				if (slave.areolae < 4) {
					if (growth > slave.areolae * 25) {
						r += ` 乳房尺寸的增加 <span class="lime">拉伸并扩大 ${his}乳晕。</span>`;
						slave.areolae += 1;
					}
				}
				if (slave.nipples !== NippleShape.HUGE && (slave.nipples !== NippleShape.FUCKABLE) && (slave.nipples !== NippleShape.FLAT)) {
					if (jsRandom(1, 200) < growth) {
						if (slave.nipples === NippleShape.TINY) {
							r += `这些荷尔蒙也<span class="lime">导致乳头生长。</span>`;
							slave.nipples = NippleShape.CUTE;
						} else if (slave.nipples === NippleShape.CUTE) {
							if (jsRandom(1, 2) === 1) {
								r += ` 激素也会 <span class="lime">导致 ${his}可爱的小乳头变得肿胀。</span>`;
								slave.nipples = NippleShape.PUFFY;
							} else {
								r += ` 爆炸性的胸部增长也 <span class="lime">导致 ${his} 可爱的乳头部分内陷。</span>`;
								slave.nipples = NippleShape.PARTIAL;
							}
						} else if (slave.nipples === NippleShape.PUFFY) {
							if (jsRandom(1, 2) === 1) {
								r += ` 激素也 <span class="lime">导致 ${his} 肿胀的乳头变得非常巨大。</span>`;
								slave.nipples = NippleShape.HUGE;
							} else {
								r += ` 爆炸性的胸部增长也 <span class="lime">导致 ${his} 肿胀的乳头完全内陷。</span>`;
								slave.nipples = NippleShape.INVERTED;
							}
						} else if (slave.nipples === NippleShape.PARTIAL) {
							r += ` 爆炸性的胸部增长也 <span class="lime">导致 ${his} 乳头完全内陷。</span>`;
							slave.nipples = NippleShape.INVERTED;
						}
					}
				}
				if (slave.geneticQuirks.gigantomastia === 3 && jsRandom(1, 300) < slave.hormoneBalance) {
					slave.geneticQuirks.gigantomastia = 2;
				}
				if (slave.geneticQuirks.macromastia === 3 && jsRandom(1, 300) < slave.hormoneBalance) {
					slave.geneticQuirks.macromastia = 2;
				}
				r += galactorrheaTriggerCheck(slave);
				break;
			case Drug.GROWNIPPLE: {
				let nippleThreshold = ((60 - (V.injectionUpgrade * 15)) / (1 + slave.geneMods.NCS));
				r += ` ${He} 接受到 <span class="lime"> 次直接注入增强剂到 ${his} 的乳头，</span> 导致它们肿胀并扩张`;
				if (slave.geneMods.NCS === 1) {
					r += `; ${his} <span class="orange">NCS</span> reduces their effectiveness`;
				}
				r += `.`;
				switch (slave.nipples) {
					case NippleShape.INVERTED:
						if (jsRandom(1, 100) > nippleThreshold) {
							r += ` <span class="lime">${His} 的倒置乳头疼痛地肿胀，</span> 把它们往外推。`;
							slave.nipples = NippleShape.PARTIAL;
						}
						break;
					case NippleShape.PARTIAL:
						if (jsRandom(1, 100) > nippleThreshold) {
							r += ` <span class="lime">${His} 的乳头疼痛地肿胀，</span> 暴露了 ${His} 之前倒置的乳头。`;
							slave.nipples = jsEither([NippleShape.TINY, NippleShape.CUTE, NippleShape.PUFFY, NippleShape.HUGE]);
						}
						break;
					case NippleShape.TINY:
						if (jsRandom(1, 100) > nippleThreshold) {
							r += ` <span class="lime">${His} 胯部痛苦地肿胀着，</span> 变得更大更可爱。`;
							slave.nipples = NippleShape.CUTE;
						}
						break;
					case NippleShape.CUTE:
						if (jsRandom(1, 100) > nippleThreshold) {
							r += ` <span class="lime">${His} 胯部痛苦地肿胀起来，</span> 变得更大且胀起。`;
							slave.nipples = NippleShape.PUFFY;
						}
						break;
					case NippleShape.PUFFY:
						if (jsRandom(1, 100) > nippleThreshold) {
							r += ` <span class="lime">${His} 的乳头痛苦地肿胀，</span> 变得壮观地巨大。`;
							slave.nipples = NippleShape.HUGE;
						}
						break;
					case NippleShape.FLAT:
						if (jsRandom(1, 100) > nippleThreshold) {
							r += ` <span class="lime">${His} 平坦的乳头痛苦地肿胀，</span> 变得巨大而引人注目。`;
							slave.nipples = NippleShape.HUGE;
						}
						break;
					case NippleShape.HUGE:
						r += ` ${His} 的乳头现在变得如此巨大，进一步使用药物将无法使它们再变大； <span class="yellow">${his} 的药物方案已经结束。</span>`;
						slave.drugs = Drug.NONE;
						break;
					default:
						r += ` The injections fail to affect ${his} ${slave.nipples} nipples; <span class="yellow">${his} 药物疗程已结束。</span>`;
						slave.drugs = Drug.NONE;
						break;
				}
				break;
			}
			case Drug.GROWBUTT:
			case Drug.INTENSIVEBUTT:
				growth = 1 + V.injectionUpgrade;
				r += ` ${He}获得<span class="lime">`;
				if (intensive) {
					r += ` massive`;
					growth *= 2;
				}
				r += ` injections of`;
				if (V.injectionUpgrade !== 0) {
					r += ` advanced`;
				}
				r += ` 生长激素，直接注入${his}的臀部；</span>`;
				dietInfluence = false;
				if (slave.diet === Diet.FATTEN) {
					r += ` ${he}所需消耗的所有食物都用于促进生长，`;
					dietInfluence = true;
					growth += 2;
				} else if (slave.diet === Diet.RESTRICTED) {
					r += ` ${his}的受限饮食意味着${his}的身体几乎没有可用于生长的资源，`;
					dietInfluence = true;
					growth -= 2;
				} else if (slave.weight > 130) {
					r += ` ${he}为维持${his}而吃下的巨量食物 ${slave.weight > 195 ? `whale-like` : `hugely fat`} body helps support growth, `;
					dietInfluence = true;
					growth += 3;
				} else if (slave.weight > 30) {
					r += ` ${he}为维持${his}而吃下的丰盛食物 ${slave.weight > 95 ? `fat` : `chubby`} body helps support growth, `;
					dietInfluence = true;
					growth++;
				} else if (slave.weight <= -30) {
					r += ` ${he}为保持苗条而必须维持的饮食阻碍了身体发育，`;
					dietInfluence = true;
					growth--;
				}
				if (dietInfluence) {
					if (slave.health.condition > -20) {
						r += `and`;
					} else {
						r += `but`;
					}
				}
				if (slave.health.condition > 80) {
					r += ` ${his} 完美的健康状况对成长支持极佳， `;
					growth++;
				} else if (slave.health.condition > -20) {
					r += ` ${his}的健康状况支持生长， `;
				} else {
					r += ` ${his}健康状况不佳，无法支撑稳定增长，`;
					growth--;
				}
				if (slave.butt < 6) {
					r += `and`;
				} else {
					r += `but`;
				}
				r += ` ${his}`;
				if (slave.butt < 2) {
					r += ` 适中的臀部往往会快速发育。`;
					growth += 3;
				} else if (slave.butt < 4) {
					r += `大屁股往往容易增长。`;
					growth += 2;
				} else if (slave.butt < 6) {
					r += `巨大的臀部往往增长缓慢。`;
					growth++;
				} else {
					r += ` 巨大的臀瓣往往增长得非常缓慢。`;
				}
				if (rearLipedemaMod !== 0) {
					growth += 3;
					if (V.geneticMappingUpgrade > 0) {
						r += ` ${His}臀部的脂肪水肿增强了药物对${his}臀部的影响。`;
					} else {
						r += ` 药物似乎对${him}产生了额外的影响。`;
					}
				}
				growth *= 0.2;
				growth = ncsFightsButtGrowth(slave, growth);
				slave.butt += Math.clamp(growth, 0, 2 + rearLipedemaMod);
				if (slave.geneMods.rapidCellGrowth !== 1) {
					if (intensive) {
						if (slave.anus > 1) {
							r += ` 鲁莽的药物治疗产生了使${his}括约肌恢复活力的副作用，<span class="lime">使${his}收紧 `;
							if (slave.anus > 4) {
								r += `gaping`;
							} else if (slave.anus > 3) {
								r += `loose`;
							} else {
								r += `relaxed`;
							}
							r += ` 肛门。</span>`;
							slave.anus--;
						}
					} else {
						if (slave.anus > 2) {
							r += ` 附近的药物使${his}的括约肌恢复活力，<span class="lime">收紧${his} `;
							if (slave.anus > 4) {
								r += `gaping`;
							} else {
								r += `loose`;
							}
							r += ` 肛门。</span>`;
							slave.anus--;
						}
					}
				}
				break;
			case Drug.HYPERBUTT:
				slave.chem += 2;
				growth = 0.5;
				r += ` ${He}接受<span class="lime">的直接注射`;
				if (V.injectionUpgrade !== 0) {
					r += ` advanced`;
				}
				r += ` 超强生长激素，直接注入 ${his} 的臀部；</span>`;
				dietInfluence = false;
				if (slave.diet === Diet.FATTEN) {
					r += ` ${he}所需消耗的所有食物都用于促进生长，`;
					dietInfluence = true;
					growth += 0.2;
				} else if (slave.diet === Diet.RESTRICTED) {
					r += ` ${his}的受限饮食意味着${his}的身体几乎没有可用于生长的资源，`;
					dietInfluence = true;
					growth -= 0.2;
				} else if (slave.weight > 130) {
					r += ` ${he}为维持${his}而吃下的巨量食物 ${slave.weight > 195 ? `whale-like` : `hugely fat`} body helps support growth, `;
					dietInfluence = true;
					growth += 0.2;
				} else if (slave.weight > 30) {
					r += ` ${he}为维持${his}而吃下的丰盛食物 ${slave.weight > 95 ? `fat` : `chubby`} body helps support growth, `;
					dietInfluence = true;
					growth += 0.1;
				} else if (slave.weight <= -30) {
					r += ` ${he}为保持苗条而必须维持的饮食阻碍了身体发育，`;
					dietInfluence = true;
					growth -= 0.1;
				}
				if (dietInfluence) {
					if (slave.health.condition > -20) {
						r += `and`;
					} else {
						r += `but`;
					}
				}
				if (slave.health.condition > 80) {
					r += ` ${his} 完美的健康状况对成长支持极佳， `;
					growth += 0.5;
				} else if (slave.health.condition > -20) {
					r += ` ${his}的健康状况足以支持成长，`;
				} else {
					r += ` ${his}健康状况不佳，无法支撑稳定增长，`;
					growth -= 0.1;
				}
				if (slave.butt < 10) {
					r += `and`;
				} else {
					r += `but`;
				}
				r += ` ${his} `;
				if (slave.butt < 6) {
					r += `不算大的臀部往往会迅速变大。`;
					growth += 1;
				} else if (slave.butt < 8) {
					r += `硕大的臀部往往很容易变大。`;
					growth += 0.8;
				} else if (slave.butt < 10) {
					r += `巨大而颤动的屁股往往会稳步增长。`;
					growth += 0.6;
				} else {
					r += `非人的脸颊往往会缓慢生长。`;
					growth += 0.4;
				}
				if (rearLipedemaMod !== 0) {
					growth += 1;
					if (V.geneticMappingUpgrade > 0) {
						r += ` ${His}的臀部脂肪水肿大幅放大了药物的效果。`;
					} else {
						r += ` 药物似乎对${him}产生了额外的影响。`;
					}
				}
				growth = ncsFightsButtGrowth(slave, growth);
				if (growth > 1 || slave.geneMods.NCS === 1) {
					slave.butt += growth;
				} else {
					slave.butt += 1;
				}
				if (slave.butt >= 20) {
					slave.butt = 20;
				}
				break;
			case Drug.GROWLIP:
				if (slave.lips <= 95) {
					r += ` <span class="lime">${His}的嘴唇因注射而迅速肿胀`;
					if (V.injectionUpgrade !== 0) {
						r += ` advanced `;
					}
					r += ` growth agents`;
					if (slave.lips > 90) {
						r += `，变成了除了口交之外毫无用处的面部阴户。</span>`;
					} else if (slave.lips > 70 && slave.lips <= 75) {
						r += `，而且它们现在大得让${he}已经无法正常发音。</span>`;
					} else {
						r += `.</span>`;
					}
					if (slave.geneMods.NCS === 1) {
						slave.lips += 2;
					} else {
						slave.lips += 5;
					}
				}
				break;
			case Drug.GROWTHSTIM:
				slave.chem += 2;
				growth = 1;
				r += `${He} 频繁接受<span class="lime">生长刺激剂注射。</span>`;
				// genetic quirks
				if (slave.geneticQuirks.dwarfism === 2 && slave.geneticQuirks.gigantism === 2) {
					growth += (0.1 * random(-5, 5));
					if (V.geneticMappingUpgrade > 0) {
						r += ` ${His}巨人症和侏儒症的遗传因素组合导致治疗效果出现反复无常的波动。`;
					}
				} else if (slave.geneticQuirks.dwarfism === 2) {
					growth -= 0.5;
					if (V.geneticMappingUpgrade > 0) {
						r += ` ${His}的侏儒症显著限制了治疗的效果。`;
					}
				} else if (slave.geneticQuirks.gigantism === 2) {
					growth += 0.5;
					if (V.geneticMappingUpgrade > 0) {
						r += ` ${His}的巨大化提高了治疗效果。`;
					}
				}
				// hormones
				if (slave.hormones === 2 || slave.hormones === -2) {
					growth--;
					r += ` 大量性激素涌入 ${his} 的身体，限制了治疗的效果。`;
				} else if (slave.hormones === 0) {
					growth += 0.2;
					r += ` 在缺乏显著水平的性激素时，治疗效果更好。`;
				} else if (slave.hormones === 1 || slave.hormones === -1) {
					r += ` ${His}较低的性激素水平使治疗不受干扰地发挥作用。`;
				}
				// hormone balance
				if (slave.hormoneBalance <= -50) {
					growth += 0.5;
				} else if (slave.hormoneBalance <= -25) {
					growth += 0.2;
				} else if (slave.hormoneBalance < 50) {
					growth -= 0.2;
				} else {
					growth -= 0.5;
				}
				// diet
				if (slave.diet === Diet.FATTEN) {
					r += ` ${he}必须摄入的所有食物都会提升 `;
					if (slave.dietMilk === 2) {
						r += `生长，大量添加的乳汁增强了其效果。`;
						growth += 0.3;
					} else if (slave.dietMilk === 1) {
						r += `生长，而添加的乳汁增强了效果。`;
						growth += 0.2;
					} else {
						r += `growth.`;
					}
					growth += 0.2;
				} else if (slave.diet === Diet.RESTRICTED) {
					r += ` ${His}的饮食受限，意味着${his}的身体几乎没有可供生长的营养 `;
					if (slave.dietMilk === 2) {
						r += `不过大量添加的牛奶缓解了它的效果。`;
						growth += 0.3;
					} else if (slave.dietMilk === 1) {
						r += `继续着，但加入的牛奶减轻了它的效果。`;
						growth += 0.2;
					} else {
						r += `on.`;
					}
					growth--;
				} else if (slave.diet === Diet.SLIM) {
					r += ` ${His}的生长受到${his}严格限制的轻微抑制 `;
					if (slave.dietMilk === 2) {
						r += ` 饮食，但大量添加的牛奶减轻了其效果。`;
						growth += 0.3;
					} else if (slave.dietMilk === 1) {
						r += ` 节食，但额外添加的奶会减轻其效果。`;
						growth += 0.2;
					} else {
						r += ` diet.`;
					}
					growth -= 0.2;
				} else if (slave.diet === Diet.FERTILITY) {
					r += ` ${his}食物中的生育激素抑制${his}`;
					if (slave.dietMilk === 2) {
						r += ` 生长，但大量添加的牛奶减轻了其效果。`;
						growth += 0.3;
					} else if (slave.dietMilk === 1) {
						r += ` 生长，但额外添加的奶会减轻其效果。`;
						growth += 0.2;
					} else {
						r += ` growth.`;
					}
					growth -= 0.1;
				} else if (slave.diet === Diet.MALE || slave.diet === Diet.FEMALE || slave.diet === Diet.FUTA) {
					r += ` ${His}的生长受到${his}丰富的性激素抑制`;
					if (slave.dietMilk === 2) {
						r += ` 饮食，但大量添加的牛奶减轻了其效果。`;
						growth += 0.3;
					} else if (slave.dietMilk === 1) {
						r += ` 节食，但额外添加的奶会减轻其效果。`;
						growth += 0.2;
					} else {
						r += ` diet.`;
					}
					growth -= 0.5;
				} else if (slave.diet === Diet.CLEANSE) {
					r += ` ${His}的生长受到${his}净化的严重抑制`;
					if (slave.dietMilk === 2) {
						r += ` 饮食，但大量添加的牛奶减轻了其效果。`;
						growth += 0.3;
					} else if (slave.dietMilk === 1) {
						r += ` 节食，但额外添加的奶会减轻其效果。`;
						growth += 0.2;
					} else {
						r += ` diet.`;
					}
					growth--;
				} else if (slave.diet === Diet.MUSCLE || slave.muscles >= 96) {
					r += ` ${His}的锻炼饮食和持续的身体训练有助于支持`;
					if (slave.dietMilk === 2) {
						r += ` 生长，而大量添加的牛奶增强了其效果。`;
						growth += 0.3;
					} else if (slave.dietMilk === 1) {
						r += ` 生长，而额外添加的奶会增强其效果。`;
						growth += 0.2;
					} else {
						r += ` growth.`;
					}
					growth += 0.5;
				} else {
					if (slave.dietMilk === 2) {
						r += ` ${his}饮食中添加的大量牛奶促进了${his}的生长。`;
						growth += 0.3;
					} else if (slave.dietMilk === 1) {
						r += `在${his}的饮食中添加牛奶有助于${his}的生长。`;
						growth += 0.2;
					}
				}
				// health
				if (slave.health.condition > 80) {
					r += ` ${His} 完美的健康极大地支撑了 ${his} 的成长。`;
					growth += 0.2;
				} else if (slave.health.condition > -20) {
					r += ` ${His}的健康支持${his}的生长。`;
				} else {
					r += ` ${His}的健康不佳会阻碍生长。`;
					growth--;
				}
				// if growth was accomplished
				if (growth > 0) {
					// age modifier
					let ageMod = 1;
					const pubertyLength = 5;
					const maxGrowthAge = 24;

					if (slave.geneMods.NCS === 1) {
						r += ` ${His} <span class="orange">NCS</span>会抑制${his}身体对治疗的反应。`;
						ageMod = 0.25;
					} else if (slave.genes === GenderGenes.MALE) {
						if (slave.pubertyXY === 0 && slave.physicalAge <= 3) {
							r += ` ${His}非常年轻的身体对治疗反应极佳。`;
							ageMod = 2.5;
						} else if (slave.pubertyXY === 0 && slave.physicalAge > 3) {
							r += ` ${His}年轻的身体对兴奋剂反应热烈。`;
							ageMod = 1.5;
						} else if (slave.physicalAge <= (slave.pubertyAgeXY + pubertyLength)) {
							r += ` 由于${his}最近进入青春期，${his}的身体欣然接受这项治疗。`;
							ageMod = 2;
						} else if (slave.physicalAge <= maxGrowthAge) {
							r += `随着${his}青春期结束，${his}的身体开始抵抗这些兴奋剂。`;
							ageMod = 1;
						} else {
							r += ` ${His}成熟的身体难以对治疗作出反应，导致进展困难。`;
							ageMod = 0.5;
						}
					} else if (slave.genes === GenderGenes.FEMALE) {
						if (slave.pubertyXX === 0 && slave.physicalAge <= 3) {
							r += ` ${His}非常年轻的身体对治疗反应极佳。`;
							ageMod = 2.5;
						} else if (slave.pubertyXX === 0 && slave.physicalAge > 3) {
							r += ` ${His}年轻的身体对兴奋剂反应热烈。`;
							ageMod = 1.5;
						} else if (slave.physicalAge <= (slave.pubertyAgeXX + pubertyLength)) {
							r += ` 由于${his}最近进入青春期，${his}的身体欣然接受这项治疗。`;
							ageMod = 2;
						} else if (slave.physicalAge <= maxGrowthAge) {
							r += `随着${his}青春期结束，${his}的身体开始抵抗这些兴奋剂。`;
							ageMod = 1;
						} else {
							r += ` ${His}成熟的身体难以对治疗作出反应，导致进展困难。`;
							ageMod = 0.5;
						}
					}
					// evaluate against slave expected height, with neoteny slaves comparing against expected height for 12 year olds...
					let heightDiff;
					if (slave.geneticQuirks.neoteny === 2 && slave.physicalAge > 12) {
						heightDiff = (slave.height - slave.heightImplant * 10) / Height.forAge(slave.natural.height, 12, slave.genes);
					} else {
						heightDiff = (slave.height - slave.heightImplant * 10) / Height.forAge(slave.natural.height, slave);
					}
					// if ${he} is taller than the expected height the growth is reduced, if shorter accelerated proportionally to the distance from the expected height
					heightDiff = 1 - heightDiff;
					// ...and calculates final value
					growth = (growth + growth * heightDiff) * ageMod;
					if (slave.geneMods.NCS === 0) {
						growth = Math.round(Math.clamp(growth, 0, 5));
					} else {
						growth = Math.round(Math.clamp(growth, 0, 2));
					}
					// communicates the amount of growth
					if (growth < 1) { // in case heightDiff manages to bring growth down enough
						r += ` 尽管接受了治疗，${his} 的身高本周没有增加。`;
					} else if (growth === 1) {
						r += ` <span class="lime">${His} 的身高本周略有增加。</span>`;
					} else if (growth === 2) {
						r += ` <span class="lime">${His}身高本周增加了。</span>`;
					} else if (growth === 3) {
						r += ` <span class="lime">${His} 的身高本周显著增加。</span>`;
					} else if (growth === 4) {
						r += ` <span class="lime">${His} 的身高本周大幅增加。</span>`;
					} else if (growth === 5) {
						r += ` <span class="lime">${His}的身体本周经历了爆发式增长，</span>程度之剧烈以至于${his}心血管系统几乎跟不上，<span class="health dec">严重损害了${his}健康。</span>`;
						healthDamage(slave, 20);
					}
					// health issues
					if (jsRandom(1, 10) === 1 && growth !== 5) {
						r += ` 兴奋剂对${slave.slaveName}的身体造成的压力超出预期，<span class="health dec">损害了${his}的健康。</span>`;
						healthDamage(slave, 10);
					}
					if (slave.physicalAge > maxGrowthAge) {
						if (jsRandom(1, 6) === 1) {
							r += ` 由于${his}的身体已经结束了${his}自然生长过程，该治疗<span class="health dec">大幅减弱了${him}。</span>`;
							healthDamage(slave, 15);
						}
					}
					// updates slave's height
					slave.height += growth;
				} else {
					// if growth is zero or negative
					r += ` Despite the treatment, ${his} 本周身高没有增加。`;
				}
				break;
			case Drug.HORMONEMALE:
				if (slave.pubertyXY === 1) {
					r += ` ${He} has potent sperm. <span class="yellow">${His} 药物疗程已结束。</span>`;
					slave.drugs = Drug.NONE;
				} else {
					r += ` The intense hormonal injections leave ${him} <span class="health dec">sickened and weak</span> as ${his} 身体艰难地适应着涌入的大量化学药剂 ${his} system.`;
					slave.chem += 20;
					healthDamage(slave, 10);
					if (slave.energy > 5) {
						slave.energy -= 5;
					}
				}
				break;
			case Drug.HORMONEFEMALE:
				if (slave.pubertyXX === 1) {
					r += ` ${He} has begun ovulating. <span class="yellow">${His} 药物疗程已结束。</span>`;
					slave.drugs = Drug.NONE;
				} else {
					r += ` The intense hormonal injections leave ${him} <span class="health dec">sickened and weak</span> as ${his} 身体艰难地适应着涌入的大量化学药剂 ${his} system.`;
					slave.chem += 20;
					healthDamage(slave, 10);
					if (slave.energy > 5) {
						slave.energy -= 5;
					}
					r += galactorrheaTriggerCheck(slave);
				}
				break;
			case Drug.GROWPENIS:
			case Drug.INTENSIVEPENIS:
				growth = 60 - (V.injectionUpgrade * 10);
				if (intensive) {
					growth -= 20;
				}
				if (slave.geneMods.NCS === 1) {
					growth += 30;
				}
				if (slave.dick > 0) {
					if (jsRandom(1, 100) > growth + (slave.dick * 5)) {
						r += ` <span class="lime">${His} cock grows painfully,</span> 变得更长、更粗。`;
						slave.dick++;
					} else {
						r += ` 尽管被施以多种强效生长促进剂, ${his} dick does not grow.`;
					}
					if (slave.balls === 1) {
						if (slave.scrotum > 0) {
							r += ` 作为阴茎增大药物的副作用, <span class="lime">${his} balls drop.</span>`;
							slave.balls += 1;
						}
					}
					if (slave.dick === maxErectionSize(slave)) {
						if (slave.balls > 0) {
							r += ` <span class="yellow">${His} 阴茎已经达到……的极限 ${his} 心血管系统或许能让它勃起。</span> Further penis enhancement may limit ${his} ability to get hard.`;
						}
					}
					if (slave.dick === 7) {
						r += ` <span class="yellow">${His} 阴茎的长度和周长已经让大多数孔洞难以容纳。</span> Continued growth will leave ${him} unable to safely penetrate ${his} partners.`;
					}
				}
				break;
			case Drug.GROWCLIT:
			case Drug.INTENSIVECLIT:
				if (slave.vagina >= 0) {
					growth = 60 - (V.injectionUpgrade * 10);
					if (intensive) {
						growth -= 20;
					}
					if (slave.geneMods.NCS === 1) {
						growth += 30;
					}
					if (slave.clit >= 5) {
						r += `${His} 阴蒂如今已大到进一步用药也不会再增大其尺寸。 <span class="yellow">${His} 药物疗程已结束。</span> `;
						slave.drugs = Drug.NONE;
					} else if (jsRandom(1, 100) > growth - (slave.clit * 10)) {
						r += ` <span class="lime">${His} clit grows painfully,</span> 变得更长、更粗。`;
						slave.clit++;
					} else {
						r += ` 尽管被施以多种强效生长促进剂, ${his} clit does not grow.`;
					}
				} else {
					slave.drugs = Drug.NONE;
				}
				break;
			case Drug.HYPERPENIS:
				if (slave.dick > 0) {
					r += `${He} receives <span class="lime">将超强生长激素直接注射进 ${his} 鸡巴。</span> `;
					slave.chem += 2;
					if (slave.dick >= 30) {
						r += `${His} 阴茎如今已大到进一步用药也不会再增大其尺寸。 <span class="yellow">${His} 药物疗程已结束。</span> `;
						slave.drugs = Drug.NONE;
					} else {
						if (slave.geneMods.NCS === 0) {
							r += `<span class="lime">${His} cock grows painfully,</span> 变得更长、更粗。 `;
							slave.dick += 1;
						} else if (jsRandom(1, (20 - slave.dick)) > 12) {
							r += `<span class="lime">${His} cock grows painfully,</span> becoming both longer and girthier, despite ${his} <span class="orange">NCS.</span> `;
							slave.dick += 1;
						} else {
							r += `The treatment fails to overcome ${his} <span class="orange">NCS</span> and ${his} cock fails to grow. `;
						}
					}
					if (slave.dick === maxErectionSize(slave)) {
						if (slave.balls > 0) {
							r += ` <span class="yellow">${His} 阴茎已经达到……的极限 ${his} 心血管系统或许能让它勃起。</span> Further penis enhancement may limit ${his} ability to get hard.`;
						}
					}
					if (slave.dick === 7) {
						r += ` <span class="yellow">${His} 阴茎的长度和周长已经让大多数孔洞难以容纳。</span> Continued growth will leave ${him} unable to safely penetrate ${his} partners.`;
					}
				} else {
					r += ` ${He} receives <span class="lime">将超强生长激素直接注射进 ${his} clit.</span>`;
					slave.chem += 2;
					if (slave.clit === 5) {
						r += ` ${His} 阴蒂如今已大到进一步用药也不会再增大其尺寸。 <span class="yellow">${His} 药物疗程已结束。</span>`;
						slave.drugs = Drug.NONE;
					} else {
						if (slave.geneMods.NCS === 0 && slave.vagina >= 0) {
							r += ` <span class="lime">${His} clit grows painfully,</span> 变得更长、更粗。`;
							slave.clit += 1;
						} else if (jsRandom(1, (16 - slave.clit)) > 10) {
							r += ` <span class="lime">${His} clit grows painfully,</span> becoming both longer and girthier, despite ${his} <span class="orange">NCS.</span>`;
							slave.clit += 1;
						} else {
							r += ` The treatment does not overcome ${his} <span class="orange">NCS</span> and ${his} clit fails to grow.`;
						}
					}
				}
				break;
			case Drug.GROWTESTICLE:
			case Drug.INTENSIVETESTICLE:
				if (slave.balls < 10) {
					growth = 60 - (V.injectionUpgrade * 10);
					if (intensive) {
						growth -= 20;
					}
					if (slave.geneMods.NCS === 1) {
						growth += 30;
					}
					if (jsRandom(1, 100) > growth + (slave.balls * 5)) {
						r += ` <span class="lime">${His} balls swell painfully.</span>`;
						slave.balls++;
					} else {
						r += ` 尽管体内充满了睾丸增强药物，并因随之而来的精液过量分泌而痛苦地肿胀, ${his} balls do not grow.`;
					}
					if (slave.dick === 1 && slave.geneMods.NCS === 0) {
						if (slave.scrotum > 0) {
							r += ` 作为睾丸增强药物的副作用, <span class="lime">${his} micropenis grows,</span> becoming merely tiny.`;
							slave.dick++;
						}
					}
				}
				break;
			case Drug.HYPERTESTICLE:
				r += ` ${He} receives <span class="lime">将超强生长激素直接注射进 ${his} testicles</span> 迫使它们因精液过量分泌而肿胀。`;
				slave.chem += 2;
				if (slave.balls >= 125) {
					r += ` ${His} balls are now so immense that further drug enhancement will not increase their size. However, leaving ${him} 它们仍会刺激精液的生成。`;
				} else if (slave.balls < 125) {
					if (slave.geneMods.NCS === 0) {
						r += ` <span class="lime">${His} balls swell painfully.</span>`;
						slave.balls += 2;
					} else if (jsRandom(1, 400 - slave.balls) > 200) {
						r += ` <span class="lime">${His} balls swell painfully,</span> despite ${his} <span class="orange">NCS.</span>`;
						slave.balls += 1;
					} else {
						r += ` The treatment fails to overcome ${his} <span class="orange">NCS</span> and ${his} balls fail to grow.`;
					}
				}
				break;
			case Drug.STEROID:
				if (slave.geneMods.NCS === 0 || jsRandom(1, 100) > 50) {
					if (slave.dick === 0 && jsRandom(1, 100) > 40 + (slave.clit * 10) && slave.vagina >= 0) {
						r += ` The gear ${he}'s on <span class="lime">increases the size of ${his} clit.</span>`;
						slave.clit += 1;
					} else if (slave.dick !== 0 && slave.dick.isBetween(0, 3) && jsRandom(1, 100) > 95) {
						r += ` The gear ${he}'s on <span class="lime">increases the size of ${his} penis.</span>`;
						slave.dick += 1;
					} else if (slave.faceShape !== FaceShape.MASC && slave.faceShape !== FaceShape.ANDRO && jsRandom(1, 100) > 95) {
						r += ` The gear ${he}'s on <span class="orange">hardens ${his} face into androgyny.</span>`;
						slave.faceShape = FaceShape.ANDRO;
					} else if (slave.balls !== 0 && slave.scrotum !== 0 && slave.balls < 3 && jsRandom(1, 100) > 95) {
						r += ` The gear ${he}'s on <span class="lime">increases the size of ${his} 睾丸。</span>`;
						slave.balls += 1;
					} else if (jsRandom(1, 100) > 110 - (slave.anus * 10) && slave.geneMods.rapidCellGrowth !== 1) {
						r += ` The steroids ${he}'s on have an effect on ${his} stretched anal muscles, giving ${him} a <span class="lime">tighter butthole.</span>`;
						slave.anus -= 1;
					} else if (jsRandom(1, 100) > 110 - (slave.vagina * 10) && slave.geneMods.rapidCellGrowth !== 1) {
						r += ` The steroids ${he}'s on have an effect on ${his} vaginal muscles, giving ${him} a <span class="lime">tighter pussy.</span>`;
						slave.vagina -= 1;
					} else if (slave.face - slave.faceImplant > 10 && jsRandom(1, 100) > 95) {
						r += ` The gear ${he}'s on <span class="orange">hardens ${his} pretty face a little.</span>`;
						slave.face -= 5;
					}
				}
				break;
			case Drug.ANTIAGE:
				if (slave.visualAge <= 18) {
					r += ` ${His} outward age has regressed to the point that the creams will have little effect. Since there is no gain for further treatment, <span class="yellow">${his} 药物疗程已结束。</span>`;
					slave.drugs = Drug.NONE;
				} else {
					r += ` The skin creams <span class="lime">soothe ${his} aging skin</span> leaving ${him} 看起来更年轻，但效果只停留在表面。`;
					slave.visualAge -= 1;
				}
				if (FutureSocieties.isActive('FSYouthPreferentialist')) {
					if (slave.visualAge > 30) {
						r += ` ${He} <span class="mediumaquamarine">trusts you more</span> for allowing ${him} 为了更好地融入社会，不因 ${his} looks.`;
						slave.trust += 2;
					}
				}
				if (FutureSocieties.isActive('FSMaturityPreferentialist')) {
					if (slave.visualAge > 30) {
						r += ` ${He} is <span class="gold">terrified</span> that ${his} fading age will single ${him} 在你的社会中成为虐待对象。`;
						slave.trust -= 2;
					}
				}
				break;
			case Drug.SUPERFERTILITY:
				if (slave.pregKnown === 1) {
					if (slave.geneticQuirks.superfetation === 2 && V.geneticMappingUpgrade !== 0) {
						r += ` ${He}'s already pregnant, but combined with ${his} superfetation the fertility drugs will cause ${him} multiple pregnancies.`;
					} else {
						r += ` <span class="yellow">${He}'已经怀孕了，所以生育药物 ${he}'s on do ${him} no good.</span>`;
					}
				} else if (slave.pregWeek < 0) {
					r += ` ${He}'刚怀孕不久，身体仍在恢复，因此促生育药物 ${he}'s on do ${him} little good.`;
				} else if (slave.preg > 1) {
					r += ` Despite being on intense fertility drugs, ${he} shows no signs of increased fertility. Cursory tests reveal that <span class="lime">${he} 已经怀上孩子了。</span>`;
					discoverPregnancy(slave, true);
				} else if (slave.vagina === -1 && slave.mpreg !== 1) {
					if (slave.lactation === 0) {
						r += ` Unfortunately, it's impossible to fuck ${his} 肛门怀孕，限制了促生育药物的潜在效果 ${he}'s on to ${his} boobs.`;
					} else {
						r += ` The fertility drugs ${he}'s on are pointless, since ${he}'已经泌乳了，而且它's impossible to impregnate ${his} butthole. That's no reason not to try, of course.`;
					}
				} else if (slave.preg < -1) {
					r += ` ${He}'s sterile, so the fertility drugs ${he}'s on do ${him} no good.`;
				} else if (slave.ovaries === 0 && slave.mpreg !== 1) {
					r += ` ${He}'s barren, so the fertility drugs ${he}'s on do ${him} no good.`;
				} else if (slave.pubertyXX === 0 && (slave.ovaries === 1 || slave.mpreg === 1)) {
					r += ` ${He}'s prepubescent, so the fertility drugs ${he}'s on do ${him} no good.`;
				} else if (slave.contraceptives === 1) {
					r += ` ${He}'正在服用避孕药，因此生育药物 ${he}'s on do ${him} no good.`;
				} else {
					r += ` ${He}'s on super fertility drugs, so ${he} 更有可能受孕，并且会怀上多胎。`;
				}
				if (slave.geneMods.NCS === 0) {
					if (slave.lactation === 0 && jsRandom(0, 50) < slave.health.condition) {
						r += ` 生育药物引起的激素变化会产生以下副作用： <span class="lime">inducing lactation,</span> indistinguishable from natural lactation.`;
						slave.lactation = 1;
						slave.lactationDuration = 1;
					}
				}
				r += galactorrheaTriggerCheck(slave);
				if (slave.attrXY < 100 && jsRandom(0, 10) < slave.health.condition) {
					r += ` 生育药物引起的激素变化会导致 ${him} to begin <span class="improvement">finding men more attractive.</span>`;
					slave.attrXY += jsRandom(5, 10);
				}
				if (slave.energy < 85 && jsRandom(0, 10) < slave.health.condition) {
					r += ` 生育药物引起的激素变化会导致 ${him} to <span class="libido inc">begin craving sex more.</span>`;
					slave.energy += 2;
				}
				break;
			case Drug.FERTILITY:
				if (slave.pregKnown === 1) {
					if (slave.geneticQuirks.superfetation === 2 && V.geneticMappingUpgrade !== 0) {
						r += ` ${He}'s already pregnant, but combined with ${his} 生育药物可能导致异期复孕 ${him} multiple pregnancies.`;
					} else {
						r += ` <span class="yellow">${He}'已经怀孕了，所以生育药物 ${he}'s on do ${him} no good.</span>`;
					}
				} else if (slave.pregWeek < 0) {
					r += ` ${He}'刚怀孕不久，身体仍在恢复，因此促生育药物 ${he}'s on do ${him} little good.`;
				} else if (slave.preg > 1) {
					r += ` Despite being on intense fertility drugs, ${he} shows no signs of increased fertility. Cursory tests reveal that <span class="lime">${he} 已经怀上孩子了。</span>`;
					discoverPregnancy(slave, true);
				} else if (slave.vagina === -1 && slave.mpreg !== 1) {
					if (slave.lactation === 0) {
						r += ` Unfortunately, it's impossible to fuck ${his} 肛门怀孕，限制了促生育药物的潜在效果 ${he}'s on to ${his} boobs.`;
					} else {
						r += ` The fertility drugs ${he}'s on are pointless, since ${he}'已经泌乳了，而且它's impossible to impregnate ${his} butthole. That's no reason not to try, of course.`;
					}
				} else if (slave.preg < -1) {
					r += `${He}'s sterile, so the fertility drugs ${he}'s on do ${him} no good.`;
				} else if (slave.ovaries === 0 && slave.mpreg !== 1) {
					r += ` ${He}'s barren, so the fertility drugs ${he}'s on do ${him} no good.`;
				} else if (slave.pubertyXX === 0 && (slave.ovaries === 1 || slave.mpreg === 1)) {
					r += ` ${He}'s prepubescent, so the fertility drugs ${he}'s on do ${him} no good.`;
				} else if (slave.contraceptives === 1) {
					r += ` ${He}'正在服用避孕药，因此生育药物 ${he}'s on do ${him} no good.`;
				} else {
					r += ` ${He}'s on fertility drugs, so ${he} 更容易受孕，并可能怀上多胞胎。`;
				}
				if (slave.geneMods.NCS === 0) {
					if (slave.lactation === 0 && jsRandom(0, 100) < slave.health.condition) {
						r += ` 生育药物引起的激素变化会产生以下副作用： <span class="lime">inducing lactation,</span> indistinguishable from natural lactation.`;
						slave.lactation = 1;
						slave.lactationDuration = 1;
					}
				}
				r += galactorrheaTriggerCheck(slave);
				break;
			case Drug.APPETITESUPP:
				if (slave.weight <= -95) {
					r += ` 自从 ${his} 身体已无多余体重可减, ${he} 不再需要食欲抑制剂来维持; <span class="yellow">${his} 药物疗程已结束。</span>`;
					slave.drugs = Drug.NONE;
				} else {
					switch (slave.diet) {
						case Diet.SLIM:
						case Diet.RESTRICTED:
							r += ` 自从 ${he} 已经采用有利于减重的饮食, ${his} reduced appetite allows ${his} body <span class="lime">to shed pounds</span> even more effectively.`;
							slave.weight -= 5;
							break;
						case Diet.FATTEN:
							r += ` 自从 ${he} 正在采用有利于增重的饮食, ${his} reduced appetite is counter productive; <span class="yellow">${his} 药物疗程已结束。</span>`;
							slave.drugs = Drug.NONE;
							break;
						default:
							r += ` The appetite suppressors encourage ${him} 在用餐时少吃一些，逐渐导致 ${him} to <span class="lime">lose weight.</span>`;
							slave.weight -= 2;
							break;
					}
				}
				break;
			case Drug.ATROPHYPENIS:
				r += ` ${He} receives <span class="lime">direct injections of atrophiers right into ${his} penis,</span> causing ${his} 开始从中提取资源的机构`;
				if (slave.geneMods.NCS === 1) {
					r += `; ${his} <span class="orange">NCS</span> amplifies their effectiveness`;
				}
				r += `.`;
				shrinkage = 0;
				if (slave.dick === 1) {
					r += ` ${His} penis is now so minuscule that further drug use will fail to shrink it further; <span class="yellow">${his} 药物疗程已结束。</span>`;
					slave.drugs = Drug.NONE;
				} else if (slave.dick >= 20) {
					r += ` <span class="lime">${His} cock shrinks painfully,</span> 变得明显更短、更细。`;
					shrinkage = 3;
				} else if (slave.dick >= 10) {
					r += ` <span class="lime">${His} cock shrinks painfully,</span> becoming shorter and thinner.`;
					shrinkage = 2;
				} else if ((slave.geneMods.NCS === 1) || (jsRandom(1, 100) > 40 - (V.injectionUpgrade * 10) - (slave.dick * 5) && slave.dick > 1)) {
					r += ` <span class="lime">${His} cock shrinks painfully,</span> becoming shorter and thinner.`;
					shrinkage = 1;
				}
				if (slave.geneMods.NCS === 1 && slave.dick > 2) {
					shrinkage *= 2;
				}
				slave.dick -= shrinkage;
				break;
			case Drug.ATROPHYTESTICLE:
				r += ` ${He} receives <span class="lime">direct injections of atrophiers right into ${his} testicles,</span> causing ${his} 开始从他们那里抽调资源的机构`;
				if (slave.geneMods.NCS === 1) {
					r += `; ${his} <span class="orange">NCS</span> amplifies their effectiveness`;
				}
				r += `.`;
				shrinkage = 0;
				if (slave.balls === 1) {
					r += ` ${His} balls are now so minuscule that further drug use will fail to shrink them further; <span class="yellow">${his} 药物疗程已结束。</span>`;
					slave.drugs = Drug.NONE;
				} else if (slave.balls >= 100) {
					r += ` <span class="lime">${His} balls shrink painfully,</span> becoming massively smaller and leaving ${his} scrotum looser.`;
					shrinkage = 5;
				} else if (slave.balls >= 80) {
					r += ` <span class="lime">${His} balls shrink painfully,</span> becoming massively smaller and leaving ${his} scrotum looser.`;
					shrinkage = 4;
				} else if (slave.balls >= 60) {
					r += ` <span class="lime">${His} balls shrink painfully,</span> becoming massively smaller and leaving ${his} scrotum looser.`;
					shrinkage = 3;
				} else if (slave.balls >= 40) {
					r += ` <span class="lime">${His} balls shrink painfully,</span> becoming much smaller and leaving ${his} scrotum looser.`;
					shrinkage = 2;
				} else if (slave.balls >= 20) {
					r += ` <span class="lime">${His} balls shrink painfully,</span> becoming smaller and leaving ${his} scrotum looser.`;
					shrinkage = 1;
				} else if ((slave.geneMods.NCS === 1) || (jsRandom(1, 100) > 40 - (V.injectionUpgrade * 10) - (slave.balls * 2) && slave.balls > 1)) {
					r += ` <span class="lime">${His} balls shrink painfully,</span> becoming smaller and leaving ${his} scrotum looser.`;
					shrinkage = 1;
				}
				if (slave.geneMods.NCS === 1 && slave.balls > 2) {
					shrinkage *= 2;
				}
				slave.balls -= shrinkage;
				break;
			case Drug.ATROPHYCLIT:
				r += ` ${He} receives <span class="lime">direct injections of atrophiers right into ${his} clitoris,</span> causing ${his} 开始从中提取资源的机构`;
				if (slave.geneMods.NCS === 1) {
					r += `; ${his} <span class="orange">NCS</span> amplifies their effectiveness`;
				}
				r += `.`;
				if (slave.clit === 0) {
					r += ` ${His} clit is now so minuscule that further drug use will fail to shrink it further; <span class="yellow">${his} 药物疗程已结束。</span>`;
					slave.drugs = Drug.NONE;
				} else if ((slave.geneMods.NCS === 1) || (jsRandom(1, 100) > 60 - (V.injectionUpgrade * 10) - (slave.clit * 5) && slave.clit > 0)) {
					r += ` <span class="lime">${His} clit shrinks painfully,</span> becoming smaller.`;
					slave.clit -= 1;
				}
				if (slave.geneMods.NCS === 1 && slave.clit > 2) {
					slave.clit -= 1;
				}
				break;
			case Drug.ATROPHYLABIA:
				r += ` ${He} receives <span class="lime">direct injections of atrophiers right into ${his} labia majora,</span> causing ${his} 开始从他们那里抽调资源的机构`;
				if (slave.geneMods.NCS === 1) {
					r += `; ${his} <span class="orange">NCS</span> amplifies their effectiveness`;
				}
				r += `.`;
				if (slave.labia === 0) {
					r += ` ${His} labia are now so minuscule that further drug use will fail to shrink them further; <span class="yellow">${his} 药物疗程已结束。</span>`;
					slave.drugs = Drug.NONE;
				} else if ((slave.geneMods.NCS === 1) || (jsRandom(1, 100) > 60 - (V.injectionUpgrade * 10) - (slave.labia * 5) && slave.labia > 0)) {
					r += ` <span class="lime">${His} labia shrink painfully,</span> becoming smaller. `;
					slave.labia -= 1;
				}
				if (slave.geneMods.NCS === 1 && slave.labia > 2) {
					slave.labia -= 1;
				}
				break;
			case Drug.ATROPHYNIPPLE:
				r += ` ${He} receives <span class="lime">direct injections of atrophiers right into ${his} nipples,</span> causing ${his} 开始从中提取资源的机构`;
				if (slave.geneMods.NCS === 1) {
					r += `; ${his} <span class="orange">NCS</span> amplifies their effectiveness`;
				}
				r += `.`;
				switch (slave.nipples) {
					case NippleShape.HUGE:
						if ((slave.geneMods.NCS === 1) || (jsRandom(1, 100) > 60 - (V.injectionUpgrade * 15))) {
							r += ` <span class="lime">${His} nipples shrink painfully,</span> becoming smaller and puffy.`;
							slave.nipples = NippleShape.PUFFY;
						}
						break;
					case NippleShape.PUFFY:
						if ((slave.geneMods.NCS === 1) || (jsRandom(1, 100) > 60 - (V.injectionUpgrade * 15))) {
							r += ` <span class="lime">${His} nipples shrink painfully,</span> becoming smaller and cuter.`;
							slave.nipples = NippleShape.CUTE;
						}
						break;
					case NippleShape.CUTE:
						if ((slave.geneMods.NCS === 1) || (jsRandom(1, 100) > 60 - (V.injectionUpgrade * 15))) {
							r += ` <span class="lime">${His} nipples shrink painfully,</span> becoming tiny.`;
							slave.nipples = NippleShape.TINY;
						}
						break;
					default:
						r += ` ${His} nipples are now so small that further drug use will fail to shrink them further; <span class="yellow">${his} 药物疗程已结束。</span>`;
						slave.drugs = Drug.NONE;
						break;
				}
				break;
			case Drug.ATROPHYLIP:
				r += ` ${He} receives <span class="lime">direct injections of atrophiers right into ${his} lips,</span> causing ${his} 开始从他们那里抽调资源的机构`;
				if (slave.geneMods.NCS === 1) {
					r += `; ${his} <span class="orange">NCS</span> amplifies the effectiveness`;
				}
				r += `.`;
				shrinkage = 0;
				if ((slave.lips - slave.lipsImplant) === 0) {
					r += ` ${His} natural lips are now so thin that further drug use will fail to shrink them further; <span class="yellow">${his} 药物疗程已结束。</span>`;
					slave.drugs = Drug.NONE;
				} else if ((slave.lips - slave.lipsImplant) >= 70) {
					r += ` <span class="lime">${His} natural lips shrink painfully,</span> 变得极其渺小、纤细。`;
					shrinkage = 5;
				} else if ((slave.lips - slave.lipsImplant) >= 50) {
					r += ` <span class="lime">${His} natural lips shrink painfully,</span> becoming smaller and thinner.`;
					shrinkage = 3;
				} else if ((slave.lips - slave.lipsImplant) >= 20) {
					r += ` <span class="lime">${His} natural lips shrink painfully,</span> becoming smaller and thinner.`;
					shrinkage = 1;
				} else if ((slave.geneMods.NCS === 1) || (jsRandom(1, 100) > (40 - (V.injectionUpgrade * 10) - (slave.lips - slave.lipsImplant)) && (slave.lips - slave.lipsImplant) > 0)) {
					r += ` <span class="lime">${His} natural lips shrink painfully,</span> becoming smaller and thinner.`;
					shrinkage = 1;
				}
				if (slave.geneMods.NCS === 1 && slave.lipsImplant > 1) {
					shrinkage *= 2;
				}
				slave.lips -= shrinkage;
				break;
			case Drug.REDISTBREAST:
				r += ` ${He} receives <span class="lime">直接注射脂肪再分配剂到 ${his}`;
				if (gigantomastiaMod < 3) {
					r += ` breasts,</span> causing ${his} 身体开始将脂肪组织从这些部位转移到 ${his} core`;
					if (slave.geneMods.NCS === 1) {
						r += `; ${his} <span class="orange">NCS</span> amplifies the effectiveness`;
					}
					r += `.`;
					let factor = 0;
					if (boobSize <= 100) {
						r += ` ${His} natural breast tissue is now so thin that further drug use will fail to shrink it further; <span class="yellow">${his} 药物疗程已结束。</span>`;
						slave.drugs = Drug.NONE;
					} else if (slave.weight >= 200) {
						r += ` ${He} is now so immensely obese ${his} health is greatly at risk; <span class="yellow">${his} 药物疗程已结束。</span>`;
						slave.drugs = Drug.NONE;
					} else if (boobSize >= 20000) {
						r += ` <span class="lime">${His} breasts shrink painfully,</span> becoming massively smaller while ${his} <span class="orange">waistline swells tremendously.</span>`;
						factor = 20;
					} else if (boobSize >= 10000) {
						r += ` <span class="lime">${His} breasts shrink painfully,</span> becoming greatly smaller while ${his} <span class="orange">waistline swells.</span>`;
						factor = 10;
					} else if (boobSize >= 5000) {
						r += ` <span class="lime">${His} breasts shrink painfully,</span> becoming smaller while ${his} <span class="orange">waistline swells.</span>`;
						factor = 5;
					} else if (boobSize >= 1000) {
						r += ` <span class="lime">${His} breasts shrink painfully,</span> becoming smaller while ${his} <span class="orange">waistline grows.</span>`;
						factor = 3;
					} else if (boobSize > 100) {
						r += ` <span class="lime">${His} breasts shrink painfully,</span> becoming smaller while ${his} <span class="orange">waistline grows slightly.</span>`;
						factor = 1;
					}
					slave.weight += factor;
					if (slave.geneMods.NCS === 1 && boobSize > 200) {
						factor *= 2;
					}
					if (gigantomastiaMod >= 2) {
						factor = 1;
						if (V.geneticMappingUpgrade > 0) {
							r += ` 然而, <span class="orange">${his} gigantomastia inhibits ${his} breast loss.</span>`;
						} else {
							r += ` 然而, <span class="orange">${his} breasts do not shrink proportionately to ${his} stomach's growth.</span>`;
						}
					}
					slave.boobs -= 100 * factor;
				} else if (V.geneticMappingUpgrade > 0) {
					r += ` breasts to no avail; ${his} body refuses to allow ${his} breasts to shrink, and as such, <span class="yellow">${his} 药物疗程已结束。</span>`;
					slave.drugs = Drug.NONE;
				} else {
					r += ` breasts to no avail; <span class="yellow">${his} 药物疗程已结束。</span>`;
					slave.drugs = Drug.NONE;
				}
				break;
			case Drug.REDISTBUTT:
				r += ` ${He} receives <span class="lime">直接注射脂肪再分配剂到 ${his} buttocks,</span> causing ${his} 身体开始将脂肪组织从中转移到 ${his} core`;
				if (slave.geneMods.NCS === 1 && rearLipedemaMod === 0) {
					r += `; ${his} <span class="orange">NCS</span> amplifies the effectiveness`;
				}
				r += `.`;
				if (buttSize <= 0) {
					r += ` ${His} natural ass flesh is now so thin that further drug use will fail to shrink it further; <span class="yellow">${his} 药物疗程已结束。</span>`;
					slave.drugs = Drug.NONE;
				} else if (slave.weight >= 200) {
					r += ` ${He} is now so immensely obese ${his} health is greatly at risk; <span class="yellow">${his} 药物疗程已结束。</span>`;
					slave.drugs = Drug.NONE;
				} else if (rearLipedemaMod === 1) {
					r += ` ${His} <span class="orange">waistline swells slightly,</span> but <span class="lime">${his} butt barely loses any mass</span>`;
					if (V.geneticMappingUpgrade > 0) {
						r += ` due to ${his} 后部的脂肪水肿又把它原样放了回去。`;
					} else {
						r += ` for an unknown reason.`;
					}
					slave.butt -= 0.2;
					slave.weight += 5;
				} else if (buttSize >= 15) {
					r += ` <span class="lime">${His} butt shrinks painfully,</span> becoming massively smaller while ${his} <span class="orange">waistline swells tremendously.</span>`;
					slave.butt -= 2;
					slave.weight += 25;
				} else if (buttSize >= 10) {
					r += ` <span class="lime">${His} butt shrinks painfully,</span> becoming smaller while ${his} <span class="orange">waistline swells tremendously.</span>`;
					slave.butt -= 1;
					slave.weight += 20;
				} else if ((slave.geneMods.NCS === 1) || (jsRandom(1, 100) > (50 - (V.injectionUpgrade * 10) - buttSize))) {
					r += ` <span class="lime">${His} butt shrinks painfully,</span> becoming smaller while ${his} <span class="orange">waistline swells greatly.</span>`;
					slave.butt -= 1;
					slave.weight += 10;
				}
				slave.butt = Math.clamp(slave.butt, 0, 20);
				// failsafe for rounding errors
				if (slave.butt < slave.buttImplant) {
					slave.butt = slave.buttImplant;
				}
				break;
			case Drug.SAGBGONE:
				if (slave.assignment === Job.CONCUBINE) {
					r += ` 睡前和醒来时，你都会花些时间，充满情欲地 <span class="coral">massage sag-B-gone into ${his} breasts,</span> 这对你们俩来说虽然很享受，但似乎没什么实际效果。`;
				} else if (slave.assignment === Job.FUCKTOY) {
					r += ` 每当你有空闲时间，你就会利用那段时间来 <span class="coral">massage sag-B-gone into ${his} breasts,</span> 这虽然令人愉悦，但似乎没什么效果。`;
				} else {
					r += ` ${He} is required to frequently <span class="coral">massage sag-B-gone into ${his} breasts,</span> 虽然看着令人愉悦，但似乎没什么效果。`;
				}
				break;

			// Adds a default to handle unexpected(modded) drugs
			default: {
				const drug = App.Mods.Drugs.list.filter(drug => !drug.isPCDrug).find(e => e.name === slave.drugs);
				if (drug) {
					r += drug.effect(slave);
				} else {
					console.error(`Drug effect of ${slave.drugs} not found!`);
					slave.drugs = Drug.NONE;
				}
			}
		}
		if (slave.drugs !== Drug.NONE && slave.drugs !== Drug.APPETITESUPP) {
			if (V.arcologies[0].FSBodyPuristLaw === 0) {
				if (V.healthyDrugsUpgrade === 0) {
					slave.chem += 1.5;
					if (intensive) {
						slave.chem += 1;
					}
				}
			}
		}
		if (intensive) {
			r += ` Such reckless doping is dangerous and <span class="health dec">unhealthy.</span>`;
			healthDamage(slave, jsRandom(3, 5));
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function pregnancyDrugEffects(slave) {
		switch (slave.pregControl) {
			case GestationDrug.SLOW:
				slave.chem += 1;
				if (slave.preg >= slave.pregData.normalBirth) {
					r += ` ${He} is full term; gestation restriction agents <span class="health dec">can't suppress labor</span> and ${his} 为避免损害健康，该疗程已结束。`;
					slave.pregControl = "none";
				} else if ((slave.preg >= slave.pregData.normalBirth / 2.5) || (slave.bellyPreg >= 1500 && slave.weight <= 130)) {
					r += ` ${His} belly feels very docile, ${his} gestation rate is <span class="coral">greatly reduced.</span>`;
				} else if (slave.preg > 0) {
					r += ` ${His} gestation rate is <span class="coral">greatly reduced,</span> 延长等待时间，直至 ${his} pregnancy is visible.`;
				}
				break;
			case GestationDrug.FAST:
				slave.chem += 2;
				if (slave.preg >= slave.pregData.normalBirth) {
					r += ` ${His} 孩子准备从……出来 ${his} womb; <span class="yellow">${his} 快速催孕疗程已结束。</span>`;
					slave.pregControl = "none";
				} else if ((slave.assignment !== Job.CLINIC || !S.Nurse) && slave.geneMods.rapidCellGrowth !== 1) {
					r += ` ${His} `;
					if (slave.pregType > 1) {
						r += `children are`;
					} else {
						r += `child is`;
					}
					r += ` growing rapidly within ${his} womb, far faster than ${his} <span class="health dec">poor body can handle.</span>`;
					if (slave.pregType >= 10 && slave.bellyPreg >= 100000) {
						r += ` ${His} rate of growth is straining ${his} womb; ${he} is <span class="health dec">at risk of bursting!</span>`;
					}
					healthDamage(slave, (slave.preg + slave.pregType - slave.bellySag));
					if (slave.health.condition < -90) {
						r += ` ${His} critically poor health <span class="orange">caused ${him} to miscarry.</span>`;
						slave.preg = 0;
						if (rulesDemandContraceptives(slave, V.defaultRules)) {
							slave.contraceptives = 1;
						}
						TerminatePregnancy(slave);
						actX(slave, "miscarriages");
						if (slave.fetish !== Fetish.MINDBROKEN && slave.fuckdoll === 0) {
							r += ` ${He} is`;
							if (slave.devotion < -50) {
								r += ` <span class="mediumorchid">filled with violent, consuming hatred</span> and <span class="gold">fear.</span> 尽管 ${he} knew ${his} 看来这个婴儿注定要进奴隶孤儿院了 ${he} 曾经照料过它，却将你视为它的杀手。`;
								slave.devotion -= 25;
								slave.trust -= 25;
							} else if (slave.devotion < -20) {
								r += ` <span class="mediumorchid">afflicted by desperate, inconsolable grief</span> and <span class="gold">horror.</span> 尽管 ${he} knew ${his} 看来这个婴儿注定要进奴隶孤儿院了 ${he} cared for it.`;
								slave.devotion -= 10;
								slave.trust -= 20;
							} else if (slave.devotion <= 20) {
								r += ` <span class="mediumorchid">consumed by enduring sorrow</span> and <span class="gold">horror.</span> 尽管 ${he} knew ${his} 看来这个婴儿注定要进奴隶孤儿院了 ${he} cared for it.`;
								slave.devotion -= 5;
								slave.trust -= 5;
							} else if (slave.devotion <= 50) {
								r += ` dully obedient. ${He} 已被奴隶生活彻底磨垮，以至于连这也既不令人惊讶，也不令人动容。`;
							} else {
								r += ` <span class="hotpink">pleased by this stark development,</span> since ${he} 如此体贴地顺从你的意愿。 ${He} also expects ${he} 一旦……现在就能干得更爽了 ${his} health recovers.`;
								slave.devotion += 4;
							}
						}
						if (slave.abortionTat > -1) {
							slave.abortionTat++;
							r += ` 孩子的临时纹身已被替换为 ${his} ${ordinalSuffix(slave.abortionTat)} crossed out infant.`;
							cashX(forceNeg(V.modCost), "slaveMod", slave);
						}
					}
				}
				break;
			case GestationDrug.LABOR:
				slave.chem += 2;
				if (WombBirthReady(slave, slave.pregData.normalBirth * 1.5) > 0) {
					healthDamage(slave, 20);
					induce(slave);
					r += ` ${He} has been ready to give birth for some time now. Suppressing birth for so long <span class="health dec">greatly affects ${his} health.</span> ${He} may <span class="health dec">have trouble</span> giving birth to ${his} oversized ${(slave.pregType === 1) ? `child` : `children`}. ${He} seems to be in distress, ${his} body is <span class="health dec">forcing ${his} ${(slave.pregType === 1) ? `child` : `children`} out!</span>`;
				} else if (WombBirthReady(slave, slave.pregData.normalBirth * 1.25) > 0) {
					healthDamage(slave, 20);
					r += ` ${He} has been ready to give birth for some time now. Suppressing birth for so long <span class="health dec">greatly affects ${his} health.</span> ${He} may <span class="health dec">have trouble</span> giving birth to ${his} oversized ${(slave.pregType === 1) ? `child` : `children`}. `;
				} else if (WombBirthReady(slave, slave.pregData.normalBirth) > 0) {
					healthDamage(slave, 10);
					r += ` Labor suppressing agents <span class="health dec">negatively affect ${his} health.</span> `;
				}
				break;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function curativeEffects(slave) {
		if (slave.health.condition > 90 && slave.health.illness < 1) {
			r += ` ${His} health is already outstanding and cannot be improved with further drug treatment. <span class="yellow">${His} 药物方案已默认改为预防性用药。</span>`;
			slave.curatives = 1;
		} else if ((slave.assignment === Job.REST || slave.assignment === Job.SPA) && (slave.fetish !== Fetish.MINDBROKEN)) {
			if (slave.inflationType !== InflationLiquid.CURATIVE || slave.inflation === 0) {
				r += ` The curatives ${he}'s taking synergize with rest, keeping ${him} asleep most of the time. This is an <span class="health inc">extremely effective health treatment.</span>`;
			} else {
				r += ` 自从 ${he} 通常睡得正沉，这些治疗手段能够 <span class="health inc">work more efficiently.</span>`;
			}
			improveCondition(slave, 4);
		} else if (slave.health.condition < -20) {
			r += ` <span class="health inc">${His} poor health rapidly improves</span> under drug treatment.`;
			improveCondition(slave, 2);
		} else {
			r += ` <span class="health inc">${His} health improves</span> under curative treatment.`;
		}
		if (slave.fuckdoll === 0 && slave.fetish !== Fetish.MINDBROKEN) {
			r += ` ${He} <span class="mediumaquamarine">trusts you more</span> for giving ${him} 获得昂贵的现代医疗服务。`;
			slave.trust += 1;
		}
		if (slave.curatives === 2) {
			if (slave.health.condition <= 90) {
				improveCondition(slave, 6);
				improveCondition(slave, V.curativeUpgrade * 6);
			}
			slave.chem += 1;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function aphrodisiacEffects(slave) {
		if (slave.aphrodisiacs > 1) {
			r += ` The aphrodisiacs ${he}'s on `;
			if (slave.energy <= 95) {
				r += `<span class="libido inc">rapidly boost ${his} 性欲。</span>`;
				slave.energy += 5;
			} else {
				r += `can't improve ${his} absurd sex drive.`;
			}
			if (slave.fuckdoll === 0 && slave.fetish !== Fetish.MINDBROKEN) {
				r += ` 他们 <span class="hotpink">increase ${his} acceptance</span> of sexual slavery.`;
				slave.devotion += 5;
			}
			if (V.arcologies[0].FSBodyPuristLaw === 0 && V.healthyDrugsUpgrade === 0) {
				r += ` Such a high dosage <span class="health dec">isn't healthy.</span>`;
				healthDamage(slave, 5);
			}
			slave.chem += 1;
		} else {
			r += ` The aphrodisiacs ${he}'s on `;
			if (slave.energy <= 95) {
				r += `<span class="libido inc">boost ${his} 性欲。</span>`;
				slave.energy += 3;
			} else {
				r += `can't improve ${his} absurd sex drive.`;
			}
			if (slave.fuckdoll === 0 && slave.fetish !== Fetish.MINDBROKEN) {
				r += ` 他们 <span class="hotpink">increase ${his} acceptance</span> of sexual slavery.`;
				slave.devotion += 3;
			}
			slave.chem += 0.5;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function healthAndWellness(slave) {
		slave.chem = Math.clamp(slave.chem - 0.5, 0, 1000);
		// illness
		if (slave.curatives < 2 && slave.inflationType !== InflationLiquid.CURATIVE && slave.assignment !== Job.SPA && slave.assignment !== Job.REST && slave.assignment !== Job.CLINIC) {
			if (slave.health.illness > 0) {
				r += ` ${He} is `;
				if (slave.health.illness > 4) {
					r += `deathly`;
				} else if (slave.health.illness > 3) {
					r += `seriously`;
				} else if (slave.health.illness < 2) {
					r += `slightly`;
				}
				if (slave.fuckdoll === 0) {
					if (slave.fetish === Fetish.MINDBROKEN) {
						r += ` 生了病，却仍继续机械地执行 ${his} 职责。`;
					} else if (slave.health.illness < 2) {
						r += ` 生了病，但还不至于抱怨。`;
					} else if (slave.devotion < 20) {
						r += ` ill and <span class="mediumorchid">hates</span> having ${his} health issues <span class="gold">ignored.</span>`;
						slave.devotion -= slave.health.illness * 2;
						slave.trust -= slave.health.illness;
					} else if (slave.devotion < 50) {
						r += ` ill and <span class="mediumorchid">resents</span> being <span class="gold">denied</span> proper treatment.`;
						slave.devotion -= slave.health.illness * 3;
						slave.trust -= slave.health.illness * 2;
					} else if (slave.health.illness > 3) {
						r += ` ill and <span class="gold">struggles with</span> being withheld treatment.`;
						slave.trust -= slave.health.illness * 3;
					} else {
						r += ` ill and does ${his} best to continue with ${his} 出于对你的忠诚而履行职责。`;
					}
				} else {
					r += ` ill, triggering ${his} suit's preventative measures.`;
				}
			}
			if (slave.fuckdoll === 0) {
				if (slave.fetish !== Fetish.MINDBROKEN) {
					if (slave.health.condition < -50) {
						r += ` 身体状况如此糟糕很难受，而且 ${he} <span class="mediumorchid">resents you</span> for ignoring ${his} plight.`;
						slave.devotion -= 2;
					} else if (slave.health.condition > 50) {
						r += ` ${He} understands that ${he} owes ${his} near-perfect health to you and <span class="trust inc">believes</span> 和你在一起的生活在某些方面比自由更好。`;
						slave.trust += 1;
					}
				}
			}
		}
		r += ` ${illness(slave)}`;
		// tiredness
		if (slave.fuckdoll === 0 && slave.fetish !== Fetish.MINDBROKEN) {
			if (slave.drugs !== Drug.STIM && slave.inflationType !== InflationLiquid.STIM) {
				if (slave.assignment !== Job.SPA && slave.assignment !== Job.REST && slave.assignment !== Job.CLINIC) {
					if (slave.health.tired > 90) {
						r += ` ${He} has been worked to the bone`;
						if (slave.devotion < 20) {
							r += ` and <span class="hotpink">更加顺从你的意愿,</span> while <span class="gold">fearing ${he}'ll never earn a reprieve</span> from toiling.`;
							slave.devotion += 1;
							slave.trust -= 2;
						} else if (slave.devotion < 50) {
							r += ` and can't help but <span class="gold">worry a little about ${his} well-being.</span>`;
							slave.trust -= 1;
						} else {
							r += ` but ${he} carries on without complaint, keeping ${his} <span class="mediumorchid">growing doubts</span> to ${himself}.`;
							slave.devotion -= 2;
						}
					} else if (slave.health.tired > 60) {
						r += ` ${He} is suffering from exhaustion`;
						if (slave.devotion < 20) {
							r += ` and it is <span class="hotpink">wearing away at ${his} resistance.</span>`;
							slave.devotion += 1;
						} else {
							r += ` but ${he} tries not to let it show.`;
						}
					}
				}
			}
		}
		// addiction
		if (slave.addict > 0) {
			if (slave.aphrodisiacs > 0) {
				slave.addict += slave.aphrodisiacs;
			} else if (slave.inflationType === InflationLiquid.APHRO) {
				r += ` ${He} gets ${his} fix from ${his} aphrodisiac-filled belly.`;
			} else if (slave.addict < 2) {
				r += ` ${He} has finally been <span class="cyan">weaned off aphrodisiacs.</span>`;
				slave.addict = 0;
			} else if (V.aphrodisiacUpgrade === 1) {
				r += ` 由你的高级药品制造机生产的替代品可保护 ${him} 因催情剂戒断的负面效果，甚至加速排出 ${his} system.`;
				slave.addict -= 2;
			} else {
				r += ` ${He} 强烈感受到催情剂戒断的影响，并且 ${he} is <span class="mediumorchid">bitterly resentful.</span>`;
				slave.addict -= 2;
				slave.devotion -= 10;
			}
		} else {
			if (slave.aphrodisiacs > 0) {
				if (jsRandom(1, 100) < 40 + (20 * slave.aphrodisiacs)) {
					r += ` <span class="cyan">${He} 已成为催情剂成瘾者。</span>`;
					slave.addict = 1;
				}
			}
		}
		// suppository drug delivery
		if (slave.fuckdoll === 0) {
			if (V.suppository === 1) {
				if ((slave.aphrodisiacs > 0) || (slave.curatives > 0) || (slave.drugs === Drug.PSYCHOSUPP) || (slave.drugs === Drug.HORMONEENHANCE) || (slave.drugs === Drug.HORMONEBLOCK) || (slave.hormones !== 0)) {
					if (slave.anus === 0) {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r += ` ${His} <span class="lime">virgin anus is broken in</span> by a callous machine, but ${he} didn't notice.`;
						} else if (slave.devotion <= 20) {
							r += ` ${His} <span class="lime">anal virginity is taken</span> 被一台唯一用途就是把药物操入体内的机器 ${him}; <span class="mediumorchid">an indignity ${he} does not take well.</span>`;
							slave.devotion -= 10;
						} else {
							r += ` ${His} <span class="lime">virgin anus is broken in</span> by a callous machine, but ${he} 将此类屈辱视为生活的一部分。`;
						}
						slave.anus = 1;
					} else {
						if (slave.fetish === Fetish.MINDBROKEN) {
							r += ` A reciprocating dildo pumps ${his} drug regime into ${him} each morning and night.`;
						} else if (slave.sexualFlaw === SexualFlaw.HATESANAL) {
							if (jsRandom(1, 100) > 80) {
								r += ` 早晚被能射精的往复式假阳具操屁股 ${his} drug regime forces ${him} to <span class="green">accept anal sex</span> as a fact of life.`;
								slave.sexualFlaw = SexualFlaw.NONE;
							} else {
								r += ` 早晚被能射精的往复式假阳具操屁股 ${his} drug regime <span class="mediumorchid">infuriates ${him},</span> since ${he} hates getting assraped.`;
								slave.devotion -= 4;
							}
						} else if (slave.fetish === Fetish.BUTTSLUT) {
							if (slave.fetishKnown === 0) {
								r += ` 早晚被能射精的往复式假阳具操屁股 ${his} drug regime has revealed something: <span class="lightcoral">${he} likes it up the ass!</span>`;
								slave.fetishKnown = 1;
							} else if (slave.fetishStrength <= 95 && slave.devotion > 20) {
								r += ` 早晚被能射精的往复式假阳具操屁股 ${his} drug regime has <span class="lightcoral">deepened ${his} anal fixation.</span>`;
								slave.fetishStrength += 5;
							}
						} else {
							if (slave.devotion < -20) {
								r += ` 早晚被能射精的往复式假阳具操屁股 ${his} drug regime <span class="mediumorchid">disgusts ${him}.</span>`;
								slave.devotion -= 2;
							} else if (fetishChangeChance(slave) > jsRandom(0, 100)) {
								r += ` ${He} 开始期待早晚被能射精的往复式假阳具操屁股 ${his} drug regime; ${he}'s <span class="lightcoral">become anally fixated.</span>`;
								slave.fetish = Fetish.BUTTSLUT;
								slave.fetishKnown = 1;
								slave.fetishStrength = 10;
							} else {
								r += ` A reciprocating dildo pumps ${his} drug regime into ${him} each morning and night.`;
							}
						}
						if (slave.sexualQuirk === SexualQuirk.PAINAL) {
							r += ` ${He} <span class="hotpink">secretly enjoys</span> 每天被机器强奸屁股两次。`;
							slave.devotion += 1;
						}
						if (V.seeStretching === 1 && slave.anus === 1) {
							if (jsRandom(1, 100) > 70) {
								r += ` The regular machine anal <span class="lime">stretches out ${his} tight asshole.</span>`;
								slave.anus += 1;
							}
						}
					}
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function drugExpiry(slave) {
		switch (slave.drugs) {
			case Drug.GROWTHSTIM:
				if (!canImproveHeight(slave)) {
					r += ` ${His} body has already grown far past ${his} natural limits; 进一步的兴奋剂注射将不会产生效果。 <span class="yellow">${His} 药物疗程已结束。</span>`;
					slave.height = Math.clamp(slave.height, 0, Math.min(maxHeight(slave) + slave.heightImplant * 10, 274));
					slave.drugs = Drug.NONE;
				}
				break;
			case Drug.GROWBREAST:
			case Drug.INTENSIVEBREAST:
				if (slave.boobs >= 50000) {
					r += ` ${His} 乳房现在大得进一步使用 A-HGH 治疗也不会增加其尺寸。 <span class="yellow">${His} 药物疗程已结束。</span>`;
					slave.boobs = Math.clamp(slave.boobs, 0, 50000);
					slave.drugs = Drug.NONE;
				}
				break;
			case Drug.GROWBUTT:
			case Drug.INTENSIVEBUTT:
				if (slave.butt >= 10) {
					r += ` ${His} 屁股现在大得惊人，进一步的 A-HGH 治疗不会再增加其尺寸。 <span class="yellow">${His} 药物疗程已结束。</span>`;
					slave.butt = Math.clamp(slave.butt, 0, 20);
					slave.drugs = Drug.NONE;
				}
				break;
			case Drug.HYPERBUTT:
				if (slave.butt >= 20) {
					r += ` ${His} 屁股现在大得异常可怖，进一步的 HA-HGH 治疗不会再增加其尺寸。 <span class="yellow">${His} 药物疗程已结束。</span>`;
					slave.butt = Math.clamp(slave.butt, 0, 20);
					slave.drugs = Drug.NONE;
				}
				break;
			case Drug.HYPERBREAST:
				if (slave.boobs >= 50000) {
					r += ` ${His} 乳房现在大得惊人，进一步的 HA-HGH 治疗不会再增加其尺寸。 <span class="yellow">${His} 药物疗程已结束。</span>`;
					slave.boobs = Math.clamp(slave.boobs, 0, 50000);
					slave.drugs = Drug.NONE;
				}
				break;
			case Drug.GROWLIP:
				if ((slave.lips > 95) || (slave.lips > 85 && V.seeExtreme !== 1)) {
					r += ` ${His} 嘴唇现在大得惊人，进一步的 A-HGH 治疗不会再增加其尺寸。 <span class="yellow">${His} 药物疗程已结束。</span>`;
					slave.drugs = Drug.NONE;
				}
				break;
			case Drug.GROWPENIS:
			case Drug.INTENSIVEPENIS:
				if (slave.dick >= 10) {
					r += ` ${His} 阴茎如今已大到进一步用药也不会再增大其尺寸。 <span class="yellow">${His} 药物疗程已结束。</span>`;
					slave.dick = Math.clamp(slave.dick, 0, 10);
					slave.drugs = Drug.NONE;
				} else if (slave.clit >= 5 && slave.dick === 0) {
					r += ` ${His} 阴蒂如今已大到进一步用药也不会再增大其尺寸。 <span class="yellow">${His} 药物疗程已结束。</span>`;
					slave.clit = /** @type {FC.ClitType} */ (Math.clamp(slave.clit, 0, 5));
					slave.drugs = Drug.NONE;
				}
				break;
			case Drug.GROWTESTICLE:
			case Drug.INTENSIVETESTICLE:
				if (slave.balls >= 10) {
					r += ` ${His} balls are now so huge that further drug enhancement will not increase their size. However, leaving ${him} 它们仍会刺激精液的生成。`;
				} else if (slave.balls >= 2 && slave.scrotum === 0) {
					r += ` ${His} balls are now functionally sized, and cannot sustainably grow larger hidden within ${his} abdomen. <span class="yellow">${His} 药物疗程已结束。</span>`;
					slave.balls = Math.clamp(slave.balls, 0, 2);
					slave.drugs = Drug.NONE;
				}
				break;
			case Drug.PSYCHOSUPP:
				if (slave.intelligence < -95) {
					r += ` ${He} is so moronic that drug treatment can't really make ${him} more willing to obey others than ${he} already is. <span class="yellow">${His} 药物疗程已结束。</span>`;
					slave.drugs = Drug.NONE;
				}
				break;
			case Drug.PSYCHOSTIM:
				if (!canImproveIntelligence(slave)) {
					r += ` ${His} 智力已经通过饮品提升到了可能达到的极限。 <span class="yellow">${His} 药物疗程已结束。</span>`;
					slave.drugs = Drug.NONE;
				}
				break;
		}
		if (slave.pregControl !== "none" && slave.pregKnown === 0) {
			r += ` ${He} is not pregnant; 使用妊娠控制药物将不会产生任何效果。 <span class="yellow">${His} 药物疗程已结束。</span>`;
			slave.pregControl = "none";
		}
	}
};
