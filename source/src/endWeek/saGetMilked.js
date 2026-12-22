{
	class MilkingResults {
		constructor() {
			/** full description of milking */
			this.text = ``;
			/** cum collected in deciliters */
			this.cum = 0;
			/** cash expected from sale of cum */
			this.cumSale = 0;
			/** girlcum collected in deciliters */
			this.fluid = 0;
			/** cash expected from sale of girlcum */
			this.fluidSale = 0;
			/** milk collected in liters */
			this.milk = 0;
			/** cash expected from sale of milk */
			this.milkSale = 0;
		}

		/** total cash collected by this milking */
		get cash() {
			return this.cumSale + this.fluidSale + this.milkSale;
		}
	}

	/**
	 * @param {FC.ReportSlave} slave
	 * @param {number} [multiplier=1.0]
	 * @param {boolean} [preview=false] are we trying to preview milking income, or may we make changes to the slave?
	 * @returns {MilkingResults}
	 */
	App.SlaveAssignment.getMilked = function saGetMilked(slave, multiplier = 1.0, preview = false) {
		const r = new MilkingResults();
		const arcology = V.arcologies[0];
		const {
			he, him, his, He, His
		} = getPronouns(slave);

		// could probably move these back or something
		let implantEffect;
		// if milkmaid is impregnating during prostate stim. Prevents doubling up on sex.
		let prostateStimImpreg = false;

		let vignetteCash = 0;
		let vignetteRep = 0;

		if (!preview) {
			jobPreface(slave);
		}

		if (slave.lactation > 0) {
			harvestMilk(slave, multiplier, preview);
			if (!preview) {
				milkingEffects(slave);
			}
		}
		// Limits penthouse milkers to milk only.
		if ([Job.ARCADE, Job.MILKED, Job.DAIRY].includes(slave.assignment) || preview) {
			if (slave.balls > 0 && !App.Facilities.Dairy.cumMilkingBlocked(slave)) {
				harvestCum(slave, multiplier);
				if (!preview) {
					cumEffects(slave);
				}
			}
			if (App.Facilities.Dairy.canMilkGirlcum(slave)) {
				harvestGirlCum(slave, multiplier);
			}
		}
		if (!preview) {
			recordTotals(slave);
			physicalEffects(slave);
			mentalEffects(slave);
			pregnancy(slave);
			if (V.showVignettes === 1 && (slave.assignment === window.Job.MILKED || slave.assignment === window.Job.DAIRY)) {
				assignmentVignette(slave);
			}
			if (slave.assignment === window.Job.MILKED) {
				cashX(r.cash, "slaveAssignmentMilked", slave);
			} else if (slave.assignment === window.Job.DAIRY) {
				recordFacilityStatistics(getSlaveStatisticData(slave, V.facility.dairy));
				applyFSDecoration();
				cashX(r.cash, "slaveAssignmentDairy", slave);
			} else {
				cashX(r.cash, "slaveAssignmentExtraMilk", slave);
			}
		}
		return r;

		/**
		 * @param {FC.SlaveState} slave
		 */
		function recordTotals(slave) {
			actX(slave, "milk", r.milk);
			actX(slave, "cum", r.cum);
		}

		/**
		 * @param {FC.SlaveStatisticData} incomeStats
		 */
		function recordFacilityStatistics(incomeStats) {
			incomeStats.milk = r.milk;
			incomeStats.cum = r.cum;
			incomeStats.fluid = r.fluid;
			incomeStats.income = r.cash + vignetteCash;
			incomeStats.rep = vignetteRep;
		}

		/**
		 * @param {FC.SlaveState} slave
		 */
		function jobPreface(slave) {
			r.text += `本周被挤奶。`;
			if (V.dairy > 0 && V.dairyRestraintsSetting < 2) {
				if ((V.universalRulesFacilityWork === 1 && slave.assignment === window.Job.MILKED && V.dairySpots > 0) || (slave.assignment === window.Job.DAIRY)) {
					if (slave.assignment === window.Job.MILKED) {
						r.text += `由于${V.dairyName}里还有多余的空间，${he}的${his}次挤乳大多是在那里进行的。`;
						V.dairySpots -= 1; // Would this need to be pulled for statistics gathering?
					}
					if (V.MilkmaidID !== 0) {
						r.text += ` 在那里期间，${he}享受到${S.Milkmaid.slaveName}的 `;
						if (S.Milkmaid.physicalAge < 21) {
							r.text += `youthful energy`;
						} else {
							r.text += `care`;
						}
						if (S.Milkmaid.skill.oral >= 100) {
							r.text += ` and talented tongue`;
						}
						r.text += `.`;
						if (slave.devotion < V.milkmaidDevotionThreshold) {
							slave.devotion += V.milkmaidDevotionBonus;
						}
						if (slave.trust < V.milkmaidTrustThreshold) {
							slave.trust += V.milkmaidTrustBonus;
						}
						if (slave.health.condition < 100) {
							improveCondition(slave, V.milkmaidHealthBonus);
						}
					}
				}
			}
		}

		/**
		 * @param {FC.SlaveState} slave
		 * @param {number} multiplier
		 * @param {boolean} preview
		 */
		function harvestMilk(slave, multiplier, preview) {
			r.milk = milkAmount(slave);

			r.text += ` ${He} produces from ${his} ${jsEither(["boobs", "breasts", "mammaries", "tits",
				"udders"])}, which have a combined volume of ${(slave.boobs * 2)} CCs; `;
			if (slave.lactation === 1) {
				r.text += `${he}自然地泌乳并产生 `;
				if (implantEffect >= 0.90) {
					r.text += `一丝微弱的乳汁。`;
				} else if (implantEffect >= 0.75) {
					r.text += `一股细弱的乳汁。`;
				} else {
					r.text += `一股健康的乳汁。`;
				}
				// I want to increase lactationAdaptation for normal milk too. Since it is locked to integers, I would need something like .ageAdjust it seems.
			} else if (slave.lactation === 2) {
				r.text += `${he}正在服用泌乳药物并产生 `;
				if (implantEffect >= 0.90) {
					r.text += `源源不断的乳汁。`;
				} else if (implantEffect >= 0.75) {
					r.text += `猛烈喷出的乳汁。`;
				} else {
					r.text += `a river of milk.`;
				}
				if (!preview) {
					if (slave.lactationAdaptation < 100) {
						r.text += ` ${His}的乳房被迫适应这种不自然的产奶量。`;
						slave.lactationAdaptation += 1;
					}
					if (slave.curatives === 0 && slave.inflationType !== InflationLiquid.CURATIVE) {
						r.text += ` 极端产奶的压力 <span class="health dec">损害了 ${his} 的健康。</span>`;
						healthDamage(slave, 3);
					}
				}
			}

			if (slave.boobsMilk > 0) {
				r.text += ` ${He} 也需要一次好的挤奶。 `;
			}

			if (slave.devotion > 50) {
				r.text += ` ${He} 是一头如此快乐的奶牛，${his} 的精神状态对 ${his} 的产量有正面影响。`;
			} else if (slave.devotion < -50) {
				r.text += ` ${He} 是一头如此不快乐的奶牛，${his} 的精神状态对 ${his} 的产量有负面影响。`;
			}

			if (slave.boobsImplant > 0) {
				implantEffect = (slave.boobsImplant / slave.boobs);
			}
			if (slave.boobsImplant > 0) {
				r.text += ` 然而, ${his} `;
				if (implantEffect >= 0.90) {
					r.text += `乳房植入物并不适合`;
				} else if (implantEffect >= 0.75) {
					r.text += `乳房几乎完全由植入物构成，极大地限制了${his}的活动。`;
				} else if (implantEffect >= 0.60) {
					r.text += `乳房大部分是植入物，限制了 ${his}`;
				} else if (implantEffect >= 0.45) {
					r.text += `植入物构成了${his}乳房的相当一部分，并大大阻碍了`;
				} else if (implantEffect >= 0.30) {
					r.text += `乳房植入物占据了足够的空间，妨碍了行动。`;
				} else if (implantEffect >= 0.10) {
					r.text += `胸部植入物略微阻碍`;
				} else {
					r.text += `乳房植入物导致略微减少`;
				}
				r.text += ` milk production`;
				if (implantEffect >= 0.90) {
					r.text += `，鉴于缺乏实际的乳房组织`;
				}
				r.text += `.`;
			}

			let hormones = (slave.hormoneBalance / 100);
			if (slave.balls !== 0) {
				hormones -= 1;
			}
			if (slave.ovaries !== 0 || slave.mpreg !== 0) {
				hormones += 1;
			}
			if (hormones > 1) {
				r.text += ` ${His}的内在化学机制非常适合产奶。`;
			} else if (hormones > 0) {
				r.text += ` ${His}的荷尔蒙平衡有利于产奶。`;
			} else if (hormones < 0) {
				r.text += ` ${His}的荷尔蒙平衡阻碍产奶。`;
			} else if (hormones < -1) {
				r.text += ` ${His}的内在化学机制不太适合产奶。`;
			}

			if (!preview && slave.lactationAdaptation < 100 && slave.assignment === Job.MILKED || slave.assignment === Job.DAIRY) {
				r.text += ` 作为奶牛生活有助于${his}的身心适应产奶。`;
				slave.lactationAdaptation += 1;
			}

			if (!preview && slave.preg > (slave.pregData.normalBirth / 8) && slave.pregKnown === 1) {
				r.text += ` ${His}怀孕有助于${his}的身体自然产生更多乳汁`;
				if (slave.lactationAdaptation < 100) {
					r.text += `，并且还有助于其适应产奶`;
					slave.lactationAdaptation += 1;
				}
				r.text += `.`;
			}

			if (slave.health.condition > 50) {
				r.text += ` ${His} 光彩照人的健康帮助 ${him} 真正产出。`;
			} else if (slave.health.condition < -50) {
				r.text += ` ${His}健康状况不佳阻碍产奶。`;
			}

			if (slave.weight > 10) {
				r.text += ` ${His}的多余体重支撑着${his}的产出。`;
			} else if (slave.weight < -10) {
				r.text += ` ${His}的消瘦阻碍${his}的生产力。`;
			}

			if (slave.geneMods.livestock === 1) {
				r.text += ` ${His} 的基因治疗提高了 ${his} 的产量。`;
			}

			if (slave.lactationAdaptation > 10) {
				if (slave.lactationAdaptation > 150) {
					r.text += ` ${His}的身体已完全围绕产奶重塑，使${him}成为生产力的光辉典范。`;
				} else if (slave.lactationAdaptation > 50) {
					r.text += ` ${His}的身体已高度适应泌乳，使${him}产量极高。`;
				} else {
					r.text += ` ${His}的身体已习惯产奶，使${him}产量很高。`;
				}
			}

			if (V.dairySlimMaintainUpgrade === 1) {
				if (V.dairySlimMaintain === 1) {
					if (slave.boobs <= 700) {
						if (arcology.FSSlimnessEnthusiast > 80) {
							r.text += ` 你的摩天大楼的挤奶机被优化为从胸部较小的奴隶身上提取最大产量，这大大提高了 ${his} 本就不高的生产力。`;
							r.milk *= 1.5;
						} else if (arcology.FSSlimnessEnthusiast > 20) {
							r.text += ` 你的摩天大楼的挤奶装置经过精心修改，以便更方便地容纳乳房较小的奴隶，这在一定程度上缓解了 ${his} 不太理想的生理结构对产奶的影响。`;
							r.milk *= 1.1;
						}
					}
				}
			}

			if (slave.assignment === Job.DAIRY) { // FIXME: no text for this block???
				if (V.dairyFeedersUpgrade === 1) {
					if (V.dairyFeedersSetting > 0) {
						r.milk += (r.milk * (0.1 * (V.dairyFeedersUpgrade + V.dairyRestraintsSetting + ((50 - slave.physicalAge) / 20))));
						if (slave.chem > 360) {
							r.milk *= 0.6;
						} else if (slave.chem > 100) {
							r.milk *= ((600 - slave.chem) / 600);
						}
					}
				}
			}

			r.milk *= multiplier;
			r.milk = Math.max(Math.trunc(r.milk), 1);

			r.text += ` 因此，${he} 在一周内产出了 ${numberWithPluralOne(r.milk, "liter")} 的乳汁。`;

			// 宗教 mod：挤奶本身就是一次感官刺激（三族强度不同）
		if (typeof App !== "undefined" && App.Religion && typeof App.Religion.milkStimTick === "function") {
			App.Religion.milkStimTick(slave);
		}

		// make sure milkSale is set here
			if (FutureSocieties.isActive('FSPastoralist', arcology)) {
				if (arcology.FSPastoralistLaw === 1) {
					r.milkSale = App.Religion.milkPriceAdjust(slave, (r.milk * (8 + Math.trunc(arcology.FSPastoralist / 30))));
					r.text += ` 由于母乳是${arcology.name}唯一合法的乳制品，${he}被挤奶的速度几乎怎么都跟不上需求，而${he}让<span class="cash inc">${cashFormat(r.milkSale)}。</span>`;
				} else {
					r.milkSale = App.Religion.milkPriceAdjust(slave, (r.milk * (6 + Math.trunc(arcology.FSPastoralist / 30))));
					r.text += ` 由于奶正迅速成为${arcology.name}饮食文化的重要组成部分，${his}奶需求旺盛，而${he}让<span class="cash inc">${cashFormat(r.milkSale)}。</span>`;
				}
			} else if (FutureSocieties.isActive('FSRepopulationFocus', arcology) && arcology.FSRepopulationFocusLaw === 1) {
				r.milkSale = App.Religion.milkPriceAdjust(slave, (r.milk * (6 + Math.trunc(arcology.FSRepopulationFocus / 50))));
				r.text += ` 由于${arcology.name}嗷嗷待哺的婴儿数量超过了可用乳房的供给量，${his}奶需求旺盛，而${he}让<span class="cash inc">${cashFormat(r.milkSale)}。</span>`;
			} else {
				r.milkSale = App.Religion.milkPriceAdjust(slave, (r.milk * 6));
				r.text += ` ${His}的乳汁售价为<span class="cash inc">${cashFormat(r.milkSale)}.</span>`;
			}
		}

		/**
		 * @param {FC.SlaveState} slave
		 */
		function milkingEffects(slave) {
			if (slave.fetishKnown) {
				if (slave.fetish === Fetish.BOOBS || slave.energy > 95) {
					r.text += ` 对${he}来说，经常被挤奶就跟做爱一样舒服。<span class="devotion inc">${He}很高兴</span>能让${his}的乳房得到如此多的关注。`;
					slave.devotion += 1;
					if (slave.need > 0) {
						slave.need = 0;
					}
				}
			}

			if (slave.career === "a dairy cow" && slave.fetish !== Fetish.MINDBROKEN && slave.fuckdoll === 0) {
				r.text += ` ${He} 觉得 <span class="devotion inc">${he} 天生就是用来榨取的，</span> <span class="trust inc">不过 ${he} 可不会抱怨这么美妙的感觉。</span>`;
				slave.devotion++;
				slave.trust++;
				if (slave.need > 0) {
					slave.need = 0;
				}
			}

			if (slave.nipples !== NippleShape.HUGE) {
				if (slave.nipples === NippleShape.INVERTED) {
					if (slave.fetish === Fetish.MASOCHIST && slave.fetishKnown === 1) {
						r.text += `让挤奶器不断拉出${his}的倒置乳头是<span class="devotion inc">极其不舒服的；${he}却喜欢。</span>`;
						slave.devotion += 3;
					} else {
						r.text += `被挤奶器不断拉扯出${his}的内陷乳头，对<span class="devotion dec">来说是非常不舒服的。</span>`;
						slave.devotion -= 3;
					}
					if (jsRandom(1, 100) > 50) {
						r.text += ` 持续的吸吮<span class="change positive">使它们永久凸出，</span>并且 `;
						if (jsRandom(1, 2) === 1) {
							r.text += `结果它们大得惊人。`;
							slave.nipples = NippleShape.HUGE;
						} else {
							r.text += `结果它们既漂亮又蓬松。`;
							slave.nipples = NippleShape.PUFFY;
						}
					}
				} else if (slave.nipples === NippleShape.PARTIAL) {
					if (slave.fetish === Fetish.MASOCHIST && slave.fetishKnown === 1) {
						r.text += `让挤奶器不断拉出${his}的倒置乳头是<span class="devotion inc">相当不舒服的；${he}却喜欢。</span>`;
						slave.devotion += 1;
					} else {
						r.text += `被挤奶器不断拉扯出${his}的内陷乳头，对<span class="devotion dec">来说是相当不舒服的。</span>`;
						slave.devotion -= 1;
					}
					if (jsRandom(1, 100) > 30) {
						r.text += ` 持续的吸吮<span class="change positive">使它们永久凸出，</span>并且 `;
						if (jsRandom(1, 2) === 1) {
							r.text += `结果它们还挺可爱的。`;
							slave.nipples = NippleShape.CUTE;
						} else {
							r.text += `结果它们既漂亮又蓬松。`;
							slave.nipples = NippleShape.PUFFY;
						}
					}
				} else if (slave.nipples === NippleShape.PUFFY && jsRandom(1, 100) > 90) {
					r.text += `生产这条牛奶河 <span class="change positive">增大 ${his} 乳头：</span> 它们现在变得非常巨大。`;
					slave.nipples = NippleShape.HUGE;
				} else if (slave.nipples === NippleShape.CUTE && jsRandom(1, 100) > 80) {
					r.text += `生产这条牛奶河 <span class="change positive">使 ${his} 乳头变得柔软饱满。</span>`;
					slave.nipples = NippleShape.PUFFY;
				} else if (slave.nipples === NippleShape.TINY) {
					r.text += `产出这条奶河 <span class="change positive"> 使 ${his} 的乳头长到一个不错的尺寸。</span>`;
					slave.nipples = NippleShape.CUTE;
				} else if (slave.nipples === NippleShape.FLAT) {
					r.text += `生产这条牛奶河 <span class="change positive">迫使 ${his} 乳头生长到更合适的尺寸。</span>`;
					slave.nipples = NippleShape.HUGE;
				} else if (slave.areolae < 4 && jsRandom(1, 100) > (30 + (slave.areolae * 20))) {
					if (slave.nipples === NippleShape.FUCKABLE) {
						r.text += `持续地吸吮着${his}的乳头，将乳汁吸尽`;
					} else {
						r.text += ` 产出这条奶液之河`;
					}
					r.text += ` <span class="change positive">使${his}的乳晕变宽。</span>`;
					slave.areolae += 1;
				}
			}
			slave.lactationDuration = 2;
			if (slave.boobsMilk > 0) {
				slave.boobs -= slave.boobsMilk;
				slave.boobsMilk = 0;
			}
		}

		/**
		 * @param {FC.SlaveState} slave
		 * @param {number} multiplier
		 */
		function harvestCum(slave, multiplier) {
			let qualityMultiplier = 1.0;
			r.cum = cumAmount(slave);

			if (slave.lactation > 0) {
				r.text += ` ${His} `;
			} else {
				r.text += ` ${slave.slaveName}'s `;
			}

			if (slave.dick > 0) {
				if (slave.dick > 6) {
					r.text += `inhuman`;
				} else if (slave.dick > 5) {
					r.text += `massive`;
				} else if (slave.dick > 4) {
					r.text += `big`;
				} else if (slave.dick > 3) {
					r.text += `sizable`;
				} else if (slave.dick > 2) {
					r.text += `moderate`;
				} else if (slave.dick > 1) {
					r.text += `little`;
				} else {
					r.text += `tiny`;
				}
				r.text += ` prick is`;
				if (slave.lactation > 0) {
					r.text += ` also`;
				}
				r.text += ` machine-milked`;
			} else {
				r.text += `屁股被机器操了`;
			}
			r.text += `从${his}体内提取精液`;
			if (slave.scrotum === 0) {
				r.text += `invisible`;
			} else {
				if (slave.balls > 10) {
					r.text += `hypertrophied`;
				} else if (slave.balls >= 10) {
					r.text += `inhuman`;
				} else if (slave.balls >= 9) {
					r.text += `titanic`;
				} else if (slave.balls >= 8) {
					r.text += `gigantic`;
				} else if (slave.balls >= 7) {
					r.text += `monstrous`;
				} else if (slave.balls >= 6) {
					r.text += `pendulous`;
				} else if (slave.balls >= 5) {
					r.text += `huge`;
				} else if (slave.balls >= 4) {
					r.text += `big`;
				} else if (slave.balls >= 3) {
					r.text += `average`;
				} else {
					r.text += `pathetic`;
				}
			}
			if (slave.drugs === Drug.GROWTESTICLE) {
				r.text += `睾丸增大药物导致过度分泌精液，现在睾丸得到了缓解。`;
			} else if (slave.drugs === Drug.HYPERTESTICLE) {
				r.text += ` 睾丸，缓解了因超睾丸增强药物导致的过度精液生产带来的压力。`;
			} else {
				r.text += ` 睾丸。`;
			}

			if (isVirile(slave)) {
				if (slave.geneMods.aggressiveSperm === 1) {
					r.text += ` ${His} 的睾丸会产生 过大的、耐用的精子细胞，这些精子细胞不仅难以成批排出，而且由于密度高，容易堵塞管道，从而降低 ${his} 的整体生产率。`;
				}
				if (slave.geneMods.livestock === 1) {
					r.text += ` ${He} 已经被基因改造以过度产生精子。`;
				}
				if (slave.diet === Diet.CUM) {
					r.text += ` ${His} 的饮食是为了精液生产而设计的。`;
				}
			}

			const cumHormones = (slave.hormoneBalance / 50);
			if (cumHormones < -1) {
				r.text += ` ${His} 内部的化学成分非常适合精液的生成。 `;
			} else if (cumHormones < 0) {
				r.text += ` ${His} 激素平衡有利于精液分泌。`;
			} else if (cumHormones > 0) {
				r.text += ` ${His} 激素平衡阻碍精液分泌。`;
			} else if (cumHormones > 1) {
				r.text += ` ${His} 内部的化学成分不适合精液的生成。 `;
			}

			if (isVirile(slave)) {
				if (slave.scrotum === 0) {
					r.text += ` ${He}确实能分泌精液，尽管${his}没有明显的睾丸，但分泌量比${he}如果它们没有藏在${him}体内时要少。`;
				}
			}

			if (slave.prostate > 0) {
				if (slave.prostate > 2) {
					r.text += ` ${His}严重改变的前列腺大大增加了${his}射精的体积，并促进大量稀薄精液的产生。这种稀释的精液相比正常精液<span class="cash dec">销售不佳</span>。`;
					qualityMultiplier *= 0.5;
				} else if (slave.prostate > 1) {
					r.text += ` ${His} 过度活跃的前列腺增加了 ${his} 的射精量并促进了优质精液的产生。`;
				}
			} else {
				r.text += ` ${His}没有前列腺，会降低${his}射精的健康程度和射精量。`;
				qualityMultiplier *= 0.5;
			}

			if (slave.devotion > 50) {
				r.text += ` ${He}如此开心，以至于${his}的心理状态对${his}的精液产量有积极影响。`;
			} else if (slave.devotion < -50) {
				r.text += ` ${He}如此不开心，以至于${his}的心理状态对${his}的精液产量有负面影响。`;
			}

			if (slave.health.condition > 50) {
				r.text += ` ${His} 光彩照人的健康帮助 ${him} 真正产出。`;
			} else if (slave.health.condition < -50) {
				r.text += ` ${His} 贫弱的健康状况阻碍精液分泌。`;
			}

			if (slave.vasectomy === 1) {
				r.text += ` ${His} 的精液因为 ${his} 的输精管切除术而缺少了主要成分——精子，<span class="cash dec">大大降低了</span> ${his} 射出物的价值。`;
				qualityMultiplier *= 0.2;
			} else if (slave.ballType === "sterile") {
				r.text += ` ${His} 的精液因为 ${his} 的化学阉割而完全缺乏活力，<span class="cash dec">大大降低了</span> ${his} 射出物的价值。`;
				qualityMultiplier *= 0.2;
			} else if (!isVirile(slave)) {
				r.text += `${His} 的精液缺少了主要成分——精子，因为 ${he} 还没有成为男人。虽然这种独特的液体价值 <span class="cash dec"> 比正常的射精要低 </span>，但对某些群体来说，它仍然具有价值。`;
				qualityMultiplier *= 0.8;
			} else if (slave.geneMods.aggressiveSperm === 1) {
				r.text += ` ${His} 强烈的精液被视为稀有， <span class="cash inc"> 提高了它的价值</span>，并有助于弥补采集它的损失。`;
				qualityMultiplier *= 1.3;
			}

			// Text and effects are in cumEffects
			if (slave.assignment === Job.DAIRY) {
				const milkmaidSodomizes = App.Facilities.Dairy.milkmaidWillSodomize(slave);
				if (V.dairyStimulatorsUpgrade === 1 && V.dairyStimulatorsSetting > 0) {
					r.cum += (r.cum * (0.2 * (V.dairyStimulatorsSetting + V.dairyRestraintsSetting + Math.trunc((50 - slave.physicalAge) / 20))));
					if (slave.chem > 360) {
						r.cum *= 0.6;
					} else if (slave.chem > 100) {
						r.cum *= ((600 - slave.chem) / 600);
					}
				}
				if (V.MilkmaidID !== 0 && V.dairyStimulatorsSetting === 0) {
					if (milkmaidSodomizes) {
						if (S.Milkmaid.skill.penetrative > 90) {
							r.cum *= 1.3;
						} else if (S.Milkmaid.skill.penetrative > 10) {
							r.cum *= 1.2;
						} else {
							r.cum *= 1.1;
						}
					}
				}
			}

			r.cum *= multiplier;
			r.cum = Math.max(Math.trunc(r.cum), 1);
			r.text += ` ${He} 一周内产生 ${numberWithPluralOne(r.cum, "deciliter")} 的精液；`;

			if (!FutureSocieties.isActive('FSPastoralist', arcology)) {
				r.cumSale = Math.max(Math.trunc((r.cum * jsRandom(15, 25) * qualityMultiplier)), 1);
				r.text += ` 新鲜精液售价为 <span class="cash inc">${cashFormat(r.cumSale)}.</span>。`;
			} else if (arcology.FSPastoralistLaw === 1) {
				r.cumSale = Math.max(Math.trunc((r.cum * (jsRandom(20, 40)) * qualityMultiplier)), 1);
				r.text += ` 新鲜精液，作为${arcology.name}为数不多的合法动物蛋白来源之一，需求量极高，售价为<span class="cash inc">${cashFormat(r.cumSale)}。</span>`;
			} else {
				r.cumSale = Math.max(Math.trunc((r.cum * (jsRandom(10, 20) + Math.trunc(arcology.FSPastoralist / 10)) * qualityMultiplier)), 1);
				r.text += ` 新鲜的精液，鉴于新的文化对奴隶产品的偏好而需求旺盛，以<span class="cash inc">${cashFormat(r.cumSale)}.</span>的价格售出。`;
			}
		}

		/**
		 * @param {FC.SlaveState} slave
		 */
		function cumEffects(slave) {
			if (slave.energy > 95 && slave.dick > 0) {
				r.text += ` 对 ${he} 来说，让 ${his} 的鸡巴不断被榨取几乎和不断被口交一样爽。<span class="devotion inc">${He} 很高兴</span>能让 ${his} 的器官受到这么多关注。`;
				slave.devotion += 1;
			}

			if (slave.need > 0) {
				r.text += ` ${His} ${slave.dick > 0 ? `cock and balls` : `balls`} 被彻底挤奶，以至于 ${he} 不由自主地感到性满足，无论 ${his} 的感受和喜好如何。`;
				slave.need = 0;
			}

			// Milkmaid Effects
			if (slave.assignment === Job.DAIRY) {
				const milkmaidSodomizes = App.Facilities.Dairy.milkmaidWillSodomize(slave);
				if (V.dairyStimulatorsUpgrade === 1 && V.dairyStimulatorsSetting > 0 && milkmaidSodomizes) {
					r.text += `虽然没有必要，但${S.Milkmaid.slaveName}有时会代替施虐者，fuck${slave.slaveName}的屁股以帮助${him}射精。`;
					// We assume sodomizer will take the slave's virginity, so no check here.
					const sexCount = isHorny(S.Milkmaid) ? jsRandom(8, 12) : jsRandom(1, Math.trunc(S.Milkmaid.energy / 10));
					seX(slave, 'anal', S.Milkmaid, 'penetrative', sexCount);
					if (slave.mpreg === 1 && App.Facilities.Dairy.milkmaidWillImpreg(slave)) {
						prostateStimImpreg = true;
						r.text += ` ${S.Milkmaid.slaveName} 每次前列腺按摩后都会多花些时间填满 ${his} ${fertKnown(slave) ? `fertile` : `potentially fertile`} anal womb.`;
					}
				}
				if (V.dairyStimulatorsSetting === 0 && milkmaidSodomizes) {
					r.text += ` ${S.Milkmaid.slaveName} sometimes fucks ${slave.slaveName}'s ass to help ${him} cum.`;
					if (slave.anus === 0) {
						r.text += ` This takes ${his} <span class="virginity loss">anal virginity</span>.`;
						slave.anus++;
					}
					seX(slave, 'anal', S.Milkmaid, 'penetrative', jsRandom(8, 12));
					if (slave.mpreg === 1 && App.Facilities.Dairy.milkmaidWillImpreg(slave)) {
						r.text += ` ${S.Milkmaid.slaveName} 每次前列腺按摩后都会多花些时间填满 ${his} ${fertKnown(slave) ? `fertile` : `potentially fertile`} anal womb.`;
					}
				}
			}

			if (!canAchieveErection(slave) && canDoAnal(slave)) {
				if (slave.dick === 0) {
					r.text += ` 自从 ${he} is lacking a penis,`;
				} else {
					r.text += ` 自从 ${he} cannot maintain an erection,`;
				}
				r.text += ` ${he} requires <span class="trust dec">painful</span> and <span class="devotion dec">degrading</span> anal electrostimulation to produce.`;
				slave.devotion -= 2;
				slave.trust -= 2;
				if (slave.anus === 0) {
					r.text += ` The electrostimulator <span class="virginity loss">breaks in ${his} virgin asshole.</span>`;
					slave.anus = 1;
				}
			} else if (slave.devotion <= 20 && !isHorny(slave) && canDoAnal(slave)) {
				r.text += ` 自从 ${he}'s unaroused by ${his} situation, ${he} requires <span class="trust dec">painful</span> and <span class="devotion dec">degrading</span> anal electrostimulation to produce.`;
				slave.devotion -= 2;
				slave.trust -= 2;
				if (slave.anus === 0) {
					r.text += ` The electrostimulator <span class="virginity loss">breaks in ${his} virgin asshole.</span>`;
					slave.anus = 1;
				}
			}

			if (slave.balls < 3 && isVirile(slave)) {
				if (slave.balls < 2) {
					if (jsRandom(1, 100) > (70 + (slave.geneMods.NCS * 15))) {
						r.text += ` 持续不断产生精液并不断排空与重新填满 <span class="change positive">increases the size of ${his} tiny testicles.</span>`;
						slave.balls += 1;
					}
				} else if (jsRandom(1, 100) > (90 + (slave.geneMods.NCS * 5))) {
					r.text += ` 持续不断产生精液并不断排空与重新填满 <span class="change positive">increases the size of ${his} small testicles.</span>`;
					slave.balls += 1;
				}
			}
		}

		/**
		 * @param {FC.SlaveState} slave
		 * @param {number} multiplier
		 */
		function harvestGirlCum(slave, multiplier) {
			r.fluid = girlCumAmount(slave) * multiplier;
			r.text += ` ${His} 女性前列腺液被视为珍馐美味。`;
			if (slave.vagina >= 0) {
				if (slave.vaginaLube === 2) {
					r.text += ` ${His} 过多的阴道分泌物充实了混合物。`;
				} else if (slave.vaginaLube === 1) {
					r.text += ` ${His} 天然的阴道分泌物为混合物增添风味。`;
				}
			}
			if (slave.geneMods.livestock === 1) {
				r.text += ` ${His} 基因改造有助于增大体积。`;
			}
			if (slave.energy > 10) {
				if (slave.health.condition > 50) {
					if (slave.energy > 90) {
						r.text += ` As a nympho, ${he} 几乎能毫无困难地持续达到高潮。`;
					}
					r.text += ` ${His} shining health keeps ${his} juices flowing.`;
				} else if (slave.health.condition < -50) {
					r.text += ` ${He} is so unwell, ${he} produces less than normal.`;
				}
			} else {
				/* slave.energy <= 10 */
				r.text += ` Unfortunately, ${he} 性冷淡，尽管有强烈的自动刺激，也极少达到高潮。`;
			}

			r.fluidSale = (r.fluid * jsRandom(40, 50));
			r.text += ` ${capFirstChar(numberWithPluralOne(r.fluid, "deciliter"))} of uncommon ejaculate is gathered during ${his} milkings.`;
			if (arcology.FSPastoralist > 30) {
				r.fluidSale = (Math.trunc(r.fluidSale * (1 + (arcology.FSPastoralist - 30) / 140))); /* fully accepted pastoralism gives +50% on the price */
				r.text += ` 由于你的生态建筑的文化偏好，它带有额外价值。`;
			}
			r.text += ` It is sold for <span class="cash inc">${cashFormat(r.fluidSale)}.</span>`;
		}

		/**
		 * @param {FC.ReportSlave} slave
		 */
		function physicalEffects(slave) {
			if (r.milk + r.cum + r.fluid > 0) {
				if (slave.health.illness > 0 || slave.health.tired > 60) {
					r.text += ` ${His} 本周产量因以下原因而减少<span class="cash dec">`;
					if (slave.health.illness === 1) {
						r.text += ` malaise`;
					} else if (slave.health.illness === 2) {
						r.text += ` minor illness`;
					} else if (slave.health.illness === 3) {
						r.text += ` sickness`;
					} else if (slave.health.illness === 4) {
						r.text += ` severe sickness`;
					} else if (slave.health.illness === 5) {
						r.text += ` terrible illness`;
					}
					if (slave.health.illness > 0 && slave.health.tired > 60) {
						r.text += ` and`;
					}
					if (slave.health.tired > 90) {
						r.text += ` exhaustion`;
					} else if (slave.health.tired > 60) {
						r.text += ` fatigue`;
					}
					r.text += `.</span>`;
				}
				if (slave.assignment === Job.DAIRY) {
					if (V.dairyRestraintsSetting > 1) {
						r.text += ` 挤奶机在榨取液体时毫不留情，它从 ${him}, but ${his} 身体会被注入化学兴奋剂，以防疲劳袭来。`;
					} else if (V.dairyRestraintsSetting > 0) {
						if (slaveResting(slave)) {
							r.text += ` Resting doesn't stop ${him} 免于被彻底挤奶，不过它确实能让 ${him} 免于一些相关的杂务，从而让 ${him} time <span class="health inc">to snooze</span> in ${his} harness post harvesting.`;
						} else if (slave.health.tired + 9 >= 90 && !willWorkToDeath(slave)) {
							r.text += ` ${He} 试图逃避挤奶，因为 ${his} 精疲力竭，但几乎无力反抗，只能被拖走并绑到挤奶机上，由 `;
							if (V.MilkmaidID !== 0) {
								r.text += `${S.Milkmaid.slaveName}.`;
							} else {
								r.text += `force.`;
							}
							r.text += ` ${He} quickly learns <span class="devotion inc">submission is the only choice</span> lest ${he} 仍被锁定在机器上。`;
							slave.devotion += 2;
						} else {
							if (slave.devotion > 20) {
								r.text += ` All that is expected from ${him} is to submit to the machine's manipulations. It can get a little tiring by the end of the day, `;
								if (V.dairyFeedersSetting + V.dairyStimulatorsSetting + V.dairyPregSetting > 0) {
									r.text += `<span class="red">more so given the dairy's settings,</span> `;
								}
								r.text += `但大体上还是应付得来的。`;
							} else {
								r.text += ` 被绑在机器上这么长时间、被强行榨取，不仅仅会 <span class="red">exhausting, `;
								if (V.dairyFeedersSetting + V.dairyStimulatorsSetting + V.dairyPregSetting > 0) {
									r.text += `especially given the dairy's settings, `;
								}
								r.text += `</span> but also haunts ${him} even after ${he} 被从疗程中释放。`;
							}
						}
					} else {
						if (slaveResting(slave)) {
							r.text += ` Resting doesn't stop ${him} 免于被彻底挤奶，不过它确实能让 ${him} 免于一些相关的杂务，从而让 ${him} time <span class="health inc">to catch some extra sleep</span> in ${his} stall.`;
						} else if (slave.health.tired + 9 >= 90 && !willWorkToDeath(slave)) {
							r.text += ` ${He} 试图逃避挤奶，因为 ${his} 精疲力竭，但几乎无力抗拒被拖去并接上挤奶器，被 `;
							if (V.MilkmaidID !== 0) {
								r.text += `${S.Milkmaid.slaveName}.`;
							} else {
								r.text += `force.`;
							}
							r.text += ` ${He} quickly learns <span class="devotion inc">submitting to such a carefree life</span> 远比反抗它容易得多。`;
							slave.devotion += 2;
						} else {
							if (slave.devotion > 20) {
								r.text += ` 成为一头散养奶牛是……之一 <span class="health inc">the most laid-back assignments</span> available. All that is required of ${him} is that ${he} lie back and get milked.`;
							} else {
								r.text += ` 做一头自由放养的奶牛可以是现有最清闲的差事之一，但 ${he} 没有意识到这一点，反而选择 <span class="red">waste energy</span> struggling against the inevitable.`;
							}
						}
					}
					tired(slave);
				} else if (slave.assignment === Job.MILKED) {
					if (slaveResting(slave)) {
						r.text += ` While less is required of ${him} during ${his} <span class="health inc">mandatory rest periods,</span> ${he} 仍然需要频繁地去挤奶器那里，降低了整体的效率 ${his} breaks.`;
					} else if (slave.health.tired + 8 >= 90 && !willWorkToDeath(slave)) {
						r.text += ` ${He} 试图逃避挤奶，因为 ${his} 精疲力竭，但几乎无力抗拒被拖去并接上挤奶器，被 `;
						if (V.dairy > 0 && V.universalRulesFacilityWork === 1 && V.dairySpots > 0 && V.MilkmaidID !== 0 && V.dairyRestraintsSetting < 2) {
							r.text += `${S.Milkmaid.slaveName}.`;
						} else {
							r.text += `force.`;
						}
						r.text += ` ${His} <span class="devotion dec">protests</span> quickly fall silent as ${he} 意识到挣扎比顺其自然更耗费精力。`;
						slave.devotion -= 2;
					} else {
						r.text += ` ${His} assignment doesn't expect much from ${him}, `;
						if (slave.devotion > 20) {
							r.text += `giving ${him} 一整天都有充足的时间放松。`;
						} else {
							r.text += `but ${he} complicates things, <span Class="red">wasting energy</span> ${he} should be conserving for ${his} other responsibilities.`;
						}
					}
					tired(slave);
				} else {
					r.text += ` 必须去挤奶并事后清理，会占用一些 ${his} breaks.`;
					slave.health.tired += 2;
				}
			}
		}

		/**
		 * @param {FC.SlaveState} slave
		 */
		function mentalEffects(slave) {
			if (slave.assignment === window.Job.MILKED || (slave.assignment === window.Job.DAIRY && V.dairyRestraintsSetting < 2)) {
				if (slave.behavioralQuirk === BehavioralQuirk.FITNESS) {
					r.text += ` ${slave.slaveName} <span class="devotion inc">privately enjoys</span> the focus on ${his} 作为奶牛所带来的健康与体能。`;
					slave.devotion += 1;
				}
			}
		}

		/**
		 * @param {FC.SlaveState} slave
		 */
		function pregnancy(slave) {
			if (slave.assignment === Job.DAIRY) {
				if (prostateStimImpreg) { // This conditional prevents doubling up on anal impregnation
					App.EndWeek.saVars.addPregEvent(slave, V.MilkmaidID, `Due to ${S.Milkmaid.slaveName} cumming in ${his} ass, <span class="pregnant">${he} has become pregnant.</span>`);
				} else if (App.Facilities.Dairy.milkmaidWillImpreg(slave)) {
					r.text += ` ${S.Milkmaid.slaveName} keeps ${his} ${fertKnown(slave) ? `fertile` : `potentially fertile`} ${slave.mpreg === 1 ? `anal womb` : `womb`} full of cum.`;
					if (slave.mpreg === 1 && slave.anus === 0) {
						r.text += ` This breaks in ${his} <span class="virginity loss">virgin anus.</span>`;
						slave.anus++;
					}
					if (slave.mpreg === 0 && slave.vagina === 0) {
						r.text += ` This breaks in ${his} <span class="virginity loss">处女的小穴。</span>`;
						slave.vagina++;
					}
					seX(slave, slave.mpreg ? 'anal' : 'vaginal', S.Milkmaid, 'penetrative', jsRandom(8, 12));
					App.EndWeek.saVars.addPregEvent(slave, V.MilkmaidID, `Due to ${S.Milkmaid.slaveName} inseminating ${his} ${slave.mpreg === 1 ? `ass` : `vagina`}, <span class="pregnant">${he} has become pregnant.</span>`);
				}
			}
		}

		/**
		 * @param {FC.SlaveState} slave
		 */
		function assignmentVignette(slave) {
			const vignette = GetVignette(slave);
			const FuckResult = FResult(slave); // Got to be something better than this
			r.text += ` <span class="story-label">本周</span> ${vignette.text} `;
			if (vignette.type === "cash") {
				const cashVign = Math.trunc(FuckResult * vignette.effect);
				if (vignette.effect > 0) {
					r.text += `<span class="cash inc">making you an extra ${cashFormat(cashVign)}.</span>`;
				} else if (vignette.effect < 0) {
					r.text += `<span class="cash dec">losing you ${cashFormat(Math.abs(cashVign))}.</span>`;
				} else {
					r.text += `an incident without lasting effect.`;
				}
				if (slave.assignment === window.Job.MILKED) {
					if (vignette.effect > 0) {
						cashX(cashVign, "slaveAssignmentMilkedVign", slave);
					} else if (vignette.effect < 0) {
						cashX(forceNeg(cashVign), "slaveAssignmentMilkedVign", slave);
					}
				} else if (slave.assignment === window.Job.DAIRY) {
					if (vignette.effect > 0) {
						cashX(cashVign, "slaveAssignmentDairyVign", slave);
					} else if (vignette.effect < 0) {
						cashX(forceNeg(cashVign), "slaveAssignmentDairyVign", slave);
					}
				} else {
					cashX(cashVign, "slaveAssignmentExtraMilkVign", slave);
				}
				vignetteCash += cashVign;
			} else if (vignette.type === "devotion") {
				if (vignette.effect > 0) {
					if (slave.devotion > 50) {
						r.text += `<span class="devotion inc">increasing ${his} devotion to you.</span>`;
					} else if (slave.devotion >= -20) {
						r.text += `<span class="devotion inc">increasing ${his} acceptance of you.</span>`;
					} else if (slave.devotion >= -50) {
						r.text += `<span class="devotion inc">reducing ${his} dislike of you.</span>`;
					} else {
						r.text += `<span class="devotion inc">reducing ${his} hatred of you.</span>`;
					}
				} else if (vignette.effect < 0) {
					if (slave.devotion > 50) {
						r.text += `<span class="devotion dec">reducing ${his} devotion to you.</span>`;
					} else if (slave.devotion >= -20) {
						r.text += `<span class="devotion dec">reducing ${his} acceptance of you.</span>`;
					} else if (slave.devotion >= -50) {
						r.text += `<span class="devotion dec">increasing ${his} dislike of you.</span>`;
					} else {
						r.text += `<span class="devotion dec">increasing ${his} hatred of you.</span>`;
					}
				} else {
					r.text += `an incident without lasting effect.`;
				}
				slave.devotion += vignette.effect;
			} else if (vignette.type === "trust") {
				if (vignette.effect > 0) {
					if (slave.trust > 20) {
						r.text += `<span class="trust inc">increasing ${his} trust in you.</span>`;
					} else if (slave.trust >= -50) {
						r.text += `<span class="trust inc">reducing ${his} fear of you.</span>`;
					} else {
						r.text += `<span class="trust inc">reducing ${his} terror of you.</span>`;
					}
				} else if (vignette.effect < 0) {
					if (slave.trust > 20) {
						r.text += `<span class="trust dec">reducing ${his} trust in you.</span>`;
					} else if (slave.trust >= -20) {
						r.text += `<span class="trust dec">increasing ${his} fear of you.</span>`;
					} else {
						r.text += `<span class="trust dec">increasing ${his} terror of you.</span>`;
					}
				} else {
					r.text += `an incident without lasting effect.`;
				}
				slave.trust += vignette.effect;
			} else if (vignette.type === "health") {
				if (vignette.effect > 0) {
					r.text += `<span class="health inc">improving ${his} health.</span>`;
				} else if (vignette.effect < 0) {
					r.text += `<span class="health dec">affecting ${his} health.</span>`;
				} else {
					r.text += `an incident without lasting effect.`;
				}
				improveCondition(slave, 2 * vignette.effect);
			} else {
				if (vignette.effect > 0) {
					r.text += `<span class="reputation inc">为你赢得了一点声望。</span>`;
				} else if (vignette.effect < 0) {
					r.text += `<span class="reputation dec">让你损失了一点声望。</span>`;
				} else {
					r.text += `an incident without lasting effect.`;
				}
				repX(Math.trunc(FuckResult * vignette.effect * 0.1), "vignette", slave);
				vignetteRep += Math.trunc(FuckResult * vignette.effect * 0.1);
			}
		}

		// FACILITY DECORATION IMPACTS
		function applyFSDecoration() {
			const fsGain = 0.0001 * (r.milk + (5 * r.cum));
			FutureSocieties.DecorationBonus(V.dairyDecoration, fsGain);
		}
	};
}
