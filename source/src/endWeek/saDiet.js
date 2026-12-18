/**
 * @param {FC.ReportSlave} slave
 * @returns {string}
 */
App.SlaveAssignment.diet = function saDiet(slave) {
	/** @type {string[]} */
	const r = [];

	const gigantomastiaMod = getMastiaMod(slave);
	const rearQuirk = slave.geneticQuirks.rearLipedema === 2 ? 2 : 0;
	const boobSize = App.Medicine.fleshSize(slave, 'boobs');
	const buttSize = App.Medicine.fleshSize(slave, 'butt');

	let growthGoal;
	let roll;
	let target;

	let weightGain = -1; // -1 used in cockFeeder()

	const {
		he, him, his, himself, He, His
	} = getPronouns(slave);

	if (V.feeder === 1) {
		feederUsed(slave);
	}
	foodEffects(slave);
	geneticQuirkEffects(slave);
	if (slave.fuckdoll === 0 && slave.fetish !== Fetish.MINDBROKEN) {
		if (slave.dietCum > 0) {
			cumDiet(slave);
		}
		if (V.cockFeeder === 1) {
			cockFeeder(slave);
		}
		if (V.revealFoodEffects === 1) {
			slaveFoodEffects(slave);
		}
	}

	return r.join(" ");

	/**
	 * @param {FC.SlaveState} slave
	 */
	function feederUsed(slave) {
		if (slave.diet !== Diet.HEALTHY) {
			r.push(`升级后的厨房密切监控${his}的饮食。`);
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function cumIncreasesCumslut(slave) {
		if (slave.fetishStrength < 95) {
			if (slave.dietCum === 2) {
				r.push(`在 ${his} 的食物 <span class="fetish inc">further 中精液的高浓度`);
				if (slave.fetishStrength < 60) {
					r.push(`habituates`);
				} else {
					r.push(`endears`);
				}
				r.push(`${him}符合口味。</span>`);
				slave.fetishStrength += 2;
			} else if (slave.dietCum === 1) {
				r.push(`将精液添加到${his}的食物中会使${him}`);
				if (slave.fetishStrength < 60) {
					r.push(`<span class="fetish inc">更加习惯它的味道了。</span>`);
				} else {
					r.push(`<span class="fetish inc">更加喜欢它的味道。</span>`);
				}
				slave.fetishStrength += 1;
			}
		}
	}

	/**
	 * Weight loss
	 * @param {FC.ReportSlave} slave
	 */
	function restrictedDiet(slave) {
		let weightLoss = 5;
		if (slave.fuckdoll > 0) {
			r.push(`Fuckdoll 服上的接口允许完全控制饮食，而 ${he} 几乎没有意识到 ${he} 正在被 <span class="change positive"> 减肥。</span>`);
			if (slave.weightDirection === -1) {
				slave.weight -= 12;
			} else if (slave.weightDirection === 1) {
				slave.weight -= 6;
			} else {
				slave.weight -= 9;
			}
		} else {
			if (slave.fetish !== Fetish.MINDBROKEN) {
				if (slave.behavioralFlaw === BehavioralFlaw.ANOREXIC) {
					if (slave.devotion >= -20) {
						r.push(`作为厌食者，<span class="devotion inc">${he}从吃不饱中获得病态的享受。</span>`);
						slave.devotion += 1;
					} else {
						r.push(`作为厌食者，${he}接受被喂食不足。`);
					}
				} else if (slave.behavioralFlaw === BehavioralFlaw.GLUTTONOUS) {
					r.push(`作为一个压力暴食者，<span class="trust dec">吃不饱会让${him}极度焦虑。</span>`);
					slave.trust -= 5;
				} else if (slave.behavioralQuirk === BehavioralQuirk.FITNESS) {
					r.push(`作为一名健身狂热者，<span class="devotion inc">${he} 很享受瘦身的过程。</span>`);
					slave.devotion += 1;
				} else if (slave.devotion <= 20) {
					r.push(`<span class="devotion dec">${He}对喂食不足感到不满。</span>`);
					slave.devotion -= 4;
				}
				if (slave.devotion <= 20) {
					if (slave.dietCum > 0) {
						if (slave.sexualFlaw !== SexualFlaw.CUMADDICT) {
							if (slave.fetish !== Fetish.CUMSLUT) {
								if (slave.dietCum === 2) {
									if (V.cockFeeder === 0) {
										if (random(1, 100) > 50) {
											r.push(`${His}的<span class="devotion dec">恶心饮食</span>不过是掺了营养补充剂的人类精液，${he}无法咽下大部分。`);
											weightLoss = 8;
											slave.devotion -= 4;
										} else {
											r.push(`尽管${his}的食物里掺有大量浓稠的人类精液，${he}还是设法咽下了足够多，以至于${he}不会因营养不良而生病。`);
											weightLoss = 6;
											slave.devotion -= 2;
										}
									} else {
										r.push(`阳具饲喂器将${his}食物直接注入${his}的胃中，帮助${him}获得${his}规定的份量，以便${his}的减重安全且稳定。然而，精液那再明显不过的味道随后${he}打嗝涌上来，<span class="devotion dec">令</span>恶心，并<span class="trust dec">使</span>不安${him}。`);
										weightLoss = 5;
										slave.devotion -= 3;
										slave.trust -= 1;
									}
								} else if (slave.dietCum === 1) {
									if (V.cockFeeder === 0) {
										if (random(1, 100) < 20) {
											r.push(`${He}因使用人类精液作为食品添加剂而<span class="devotion dec">感到困扰</span>，并且${he}无法将${his}的食物全部留在胃里。`);
											weightLoss = 7;
											slave.devotion -= 2;
										} else {
											r.push(`尽管${his}的食物里加入了人类精液，${he}这周还是设法咽了下去，<span class="devotion dec">但这很艰难。</span>`);
											weightLoss = 5;
											slave.devotion -= 2;
										}
									} else {
										r.push(`阳具饲喂器将${his}食物直接注入${his}的胃中，帮助${him}获得${his}规定的份量，以便${his}的减重安全且稳定。然而，想到被强行喂食掺有精液的食物<span class="devotion dec">令${him}感到不安。</span>`);
										weightLoss = 5;
										slave.devotion -= 3;
									}
								}
							} else {
								r.push(`${He}`);
								if (slave.fetishKnown === 0) {
									r.push(`显然，<span class="fetish gain">显然喜欢精液，</span>`);
									slave.fetishKnown = 1;
								} else if (slave.fetishStrength < 20) {
									r.push(`正在培养对精液的喜好，`);
								} else if (slave.fetishStrength < 60) {
									r.push(`习惯吃精液，`);
								} else {
									r.push(`loves eating cum,`);
								}
								r.push(`so ${he}`);
								if (slave.behavioralFlaw === BehavioralFlaw.GLUTTONOUS) {
									r.push(`desperately`);
								}
								r.push(`把每一滴……都吸干`);
								if (slave.dietCum === 2) {
									r.push(`营养强化的人类精液`);
								} else {
									r.push(`cum supplemented food`);
								}
								r.push(`${he}得到食物，尤其是因为${his}的份量很小。`);
								cumIncreasesCumslut(slave);
							}
						}
					}
				} else { // For Devotion Higher than 20
					if (slave.sexualFlaw === SexualFlaw.CUMADDICT) {
						if (slave.dietCum === 2) {
							if (slave.behavioralFlaw !== BehavioralFlaw.ANOREXIC) {
								r.push(`尽管想吃得更多，`);
							} else {
								r.push(`这`);
							}
							r.push(`作为cum addict，${his}很庆幸自己的饮食中含有如此高浓度的cum。`);
						} else if (slave.dietCum === 1) {
							r.push(`尽管${his}的食物中补充了精液，但${he}对精液如此上瘾，以至于限制${he}能吃的量<span class="devotion dec">使${him}心烦。</span>`);
							slave.devotion -= 1;
						}
					}
				}
			}
			if (weightLoss === 8) {
				r.push(`${His} <span class="change positive">本月的减重</span>幅度大得危险，<span class="health dec">${his}的健康也因此受损。</span> <span class="trust dec">你对${his}健康的漠视让${him}感到恐惧。</span>`);
				healthDamage(slave, 4);
				slave.trust -= 2;
			} else if (weightLoss === 7) {
				r.push(`Distaste for ${his} food caused ${him} to <span class="change positive">lose weight</span> 有点太快了，到了周末 ${he} looks <span class="trust dec">a little unsettled</span> and <span class="health dec">slightly malnourished.</span>`);
				healthDamage(slave, 1);
				slave.trust -= 1;
			} else if (weightLoss === 6) {
				r.push(`由于${his}对${his}饮食的厌恶，${he}<span class="change positive">本月的减重比${he}原本应该减掉的要多一点，</span>这让${him}<span class="trust dec">有些焦虑。</span>`);
				slave.trust -= 1;
			} else if (weightLoss === 5) {
				r.push(`${He} <span class="change positive">体重减轻。</span>`);
			}
			weightLoss += V.feeder * 2;
			if (slave.weightDirection === -1) {
				slave.weight -= (weightLoss + 3);
			} else if (slave.weightDirection === 1) {
				slave.weight -= (weightLoss - 3) - (V.feeder);
			} else {
				slave.weight -= weightLoss;
			}
		}
		slave.weight = Math.max(slave.weight, -100);
		if (slave.hormoneBalance > 30 && slave.geneMods.NCS !== 0) { // 'Expected' breast size based on weight for feminine-bodied slaves
			growthGoal = Math.trunc((100 + ((slave.weight + 100) * 5) + (2 * slave.lactationAdaptation)) * (0.85 + (slave.hormoneBalance / 400)) * gigantomastiaMod);
			roll = 300;
			target = Math.trunc(Math.clamp((weightLoss * 20) + (boobSize - growthGoal) / 5, 0, 270));
		} else { // For masculine and childish-bodied slaves
			growthGoal = ((slave.weight + 100) * 2 + slave.lactationAdaptation) * gigantomastiaMod;
			roll = 75;
			target = Math.trunc(Math.clamp(weightLoss * 2 + (boobSize - growthGoal) / 20, 0, 68));
		}
		if (random(1, roll) <= target && (gigantomastiaMod < 3 && boobSize >= 100)) {
			if (random(1, 2) === 1) {
				r.push(`<span class="change negative">${His} 的胸部变小了。</span>`);
				slave.boobs -= 100;
			} else {
				r.push(`<span class="change negative">${His}的胸部稍微变小了。</span>`);
				slave.boobs -= 50 * (1 + slave.geneMods.NCS);
			}
		}
		if (slave.hormoneBalance > 30) { // 'Expected' butt size based on weight for feminine-bodied slaves, scaled up by 1000
			growthGoal = Math.trunc((slave.weight + 100) * 25 * (0.9 + slave.hormoneBalance / 600) * (rearQuirk / 2 + 1));
			roll = 40000;
			target = Math.trunc(Math.clamp(weightLoss * 1000 + (buttSize * 1000 - growthGoal) * 2, 0, 36000));
		} else { // For masculine- and childish-bodied slaves, likewise scaled up
			growthGoal = Math.trunc((slave.weight + 100) * 12.5) * (rearQuirk / 2 + 1);
			roll = 80000;
			target = Math.trunc(Math.clamp(weightLoss * 1000 + (buttSize * 1000 - growthGoal) * 4, 0, 72000));
		}
		if (random(1, roll) <= target && buttSize > 0) {
			if (slave.geneMods.NCS === 1 && buttSize > 2) {
				r.push(`<span class="change negative">${His}的屁股变小了。</span>`);
				slave.butt -= 2;
			} else {
				r.push(`<span class="change negative">${His} 的屁股小了一点。</span>`);
				slave.butt -= 1;
			}
		}
		if (slave.weight < -95) {
			r.push(`${He} 现在相当消瘦，所以 ${his} 的饮食<span class="noteworthy">已默认维持这一体重。</span>`);
			slave.diet = Diet.HEALTHY;
		}
	}

	/**
	 * Weight gain
	 * @param {FC.ReportSlave} slave
	 */
	function fatteningDiet(slave) {
		weightGain = 5;
		if (slave.fuckdoll > 0) {
			r.push(`Fuckdoll 服上的接口允许完全控制饮食，而 ${he} 几乎没有意识到 ${he} 正在被 <span class="change positive"> 肥胖。</span>`);
			if (slave.weightDirection === 1) {
				slave.weight += 12;
			} else if (slave.weightDirection === -1) {
				slave.weight += 6;
			} else {
				slave.weight += 9;
			}
			weightGainShared(slave);
		} else {
			if (slave.fetish !== Fetish.MINDBROKEN) {
				if (slave.behavioralFlaw === BehavioralFlaw.ANOREXIC) {
					r.push(`患有厌食症的 <span class="devotion dec">${he} 对被过度喂食极为怨恨。</span>`);
					slave.devotion -= 5;
				} else if (slave.behavioralFlaw === BehavioralFlaw.GLUTTONOUS) {
					r.push(`As a glutton,`);
					if (slave.devotion >= -20) {
						r.push(`<span class="devotion inc">${he}从被过度喂食中获得近乎性快感的愉悦。</span>`);
						slave.devotion += 4;
					} else {
						r.push(`${he} 接受被过度喂食。`);
					}
				} else if (App.Data.Careers.General.grateful.includes(slave.career) && slave.weight < 100) {
					r.push(`<span class="trust inc">${He}很感激能吃饱肚子。</span>`);
					slave.trust += 1;
				} else if (slave.devotion <= 20) {
					r.push(`<span class="devotion dec">${He}对喂食过多感到不满。</span>`);
					slave.devotion -= 4;
				}
				if (slave.devotion <= 20) {
					if (slave.dietCum > 0) {
						if (slave.sexualFlaw !== SexualFlaw.CUMADDICT) {
							if (slave.fetish !== Fetish.CUMSLUT) {
								if (slave.dietCum === 2) {
									if (V.cockFeeder === 0) {
										if (random(1, 100) > 50) {
											r.push(`<span class="devotion dec">${He}对此感到厌恶</span>：${he}被迫饮用大量人类精液来维持生命。`);
											if (slave.sexualFlaw === SexualFlaw.HATESORAL) {
												r.push(`这因${his}对口交的厌恶而<span class="devotion dec">加剧</span>。`);
												slave.devotion -= 1;
											}
											r.push(`${He}难以把${his}的食物留在胃里。`);
											weightGain = 0;
											slave.devotion -= 4;
										} else {
											r.push(`尽管${his}食物中充满了大量人类精液，${he}还是设法咽下了一些，但<span class="devotion dec">${he}因此恨透了你。</span>`);
											weightGain = 2;
											slave.devotion -= 2;
										}
									} else {
										if (random(1, 100) < 30) {
											r.push(`阳具喂食器将${his}食物直接注入${his}的胃中，帮助${him}摄取${he}规定量的额外卡路里，但<span class="devotion dec">精液基食物在${his}的胃里</span>太过沉重，以至于${he}因餐后恶心而损失了一点点${his}的摄入量。`);
											weightGain = 4;
											slave.devotion -= 4;
										} else {
											r.push(`阳具喂食器将${his}食物直接注入${his}的胃中，确保${he}摄取${his}规定的全部卡路里，并且<span class="devotion dec">尽管之后有些剧烈的恶心，</span>${he}仍能把${his}厚重的精液饮食留在胃里不吐出来。`);
											slave.devotion -= 4;
										}
									}
								} else if (slave.dietCum === 1) {
									if (V.cockFeeder === 0) {
										if (random(1, 100) < 15) {
											r.push(`${He}讨厌被迫吃掺有精液的食物，因为这是${his}主要来源`);
											if (slave.sexualFlaw === SexualFlaw.HATESORAL) {
												r.push(`营养，而${his}对口交的厌恶让情况更糟。`);
											} else {
												r.push(`nourishment.`);
											}
											r.push(`<span class="trust dec">${He}感到如此恶心</span>，以至于${he}难以把大部分${his}食物留在胃里。`);
											weightGain = 0;
											slave.devotion -= 4;
										} else {
											r.push(`尽管 ${his} food`);
											if (canTaste(slave)) {
												r.push(`tasting`);
											} else if (canSmell(slave)) {
												r.push(`smelling`);
											} else {
												r.push(`reminding ${him}`);
											}
											r.push(`非常讨厌精液，但 ${he} 这周设法咽下了大部分，<span class="devotion dec">不过 ${he} 嫌自己是个被精液喂养的妓女。</span>`);
											weightGain = 3;
											slave.devotion -= 2;
										}
									} else {
										r.push(`阳具喂食器将${his}食物直接注入${his}的胃中，帮助${him}摄取${his}规定的卡路里，尽管<span class="devotion dec">${he}讨厌被强灌精液的想法。</span>`);
										slave.devotion -= 2;
									}
								}
							} else {
								if (slave.behavioralFlaw === BehavioralFlaw.ANOREXIC) {
									r.push(`尽管${his}有饿死${himself}的倾向，${he}`);
								} else {
									r.push(`${He}`);
								}
								if (slave.fetishKnown === 0) {
									r.push(`显然，<span class="fetish gain">享受精液的味道</span>，以至于${he}`);
									slave.fetishKnown = 1;
								} else if (slave.fetishStrength > 60) {
									r.push(`如此喜爱精液，以至于${he}`);
								}
								r.push(`忍不住把${he}给来吃的每一滴富含营养的人类精液都吸干。`);
								cumIncreasesCumslut(slave);
							}
						} else {
							if (slave.dietCum === 2) {
								r.push(`${He}因此恨${himself}，但这个精液成瘾者<span class="devotion inc">很感激</span>能在${his}的饮食中摄入这么多精液，尤其是因为${he}这周得到了额外的食物。`);
								slave.devotion += 1;
							} else if (slave.dietCum === 1) {
								r.push(`这个精液成瘾者<span class="trust dec">急切地</span>吸食着${his}添加了精液的食物中的每一滴。${He}吃掉了${he}给的所有额外食物，并对${his}对更多食物无法满足的饥饿感到<span class="devotion inc">不安</span>。`);
								slave.devotion -= 1;
								slave.trust -= 1;
							}
						}
					}
					if (slave.dietMilk > 0) {
						if (slave.sexualFlaw !== SexualFlaw.BREASTEXP) {
							if (slave.fetish !== Fetish.PREGNANCY) {
								if (slave.dietMilk === 2) {
									if (V.cockFeeder === 0) {
										r.push(`尽管${his}的食物以大量母乳为基础，${he}还是设法保住了大部分，但<span class="devotion dec">${he}因此恨你。</span>`);
										weightGain = 2;
										slave.devotion -= 2;
									} else {
										r.push(`阳具喂食器将${his}的食物直接注入${his}的胃中，确保${he}获得${his}规定的全部热量，而且<span class="devotion dec">尽管之后有些强烈的恶心，</span>${he}仍能保住${his}的厚重奶制饮食。`);
										slave.devotion -= 4;
									}
								} else if (slave.dietMilk === 1) {
									if (V.cockFeeder === 0) {
										r.push(`尽管 ${his} food`);
										if (canTaste(slave)) {
											r.push(`tasting`);
										} else if (canSmell(slave)) {
											r.push(`smelling`);
										} else {
											r.push(`reminding ${him}`);
										}
										r.push(`强烈的人类母乳，${he}设法在这周吞下了大部分，<span class="devotion dec">但${he}憎恨自己是个喝奶长大的妓女。</span>`);
										weightGain = 3;
										slave.devotion -= 2;
									} else {
										r.push(`阳具喂食器将${his}食物直接注入${his}的胃中，帮助${him}摄入${his}规定的热量，尽管<span class="devotion dec">${he}讨厌被强制灌食人奶的想法。</span>`);
										slave.devotion -= 2;
									}
								}
							} else {
								if (slave.behavioralFlaw === BehavioralFlaw.ANOREXIC) {
									r.push(`尽管${his}有饿死${himself}的倾向，${he}`);
								} else {
									r.push(`${He}`);
								}
								if (slave.fetishKnown === 0) {
									r.push(`显然对哺乳的某个方面有足够强烈的迷恋以至于 ${he}`);
								} else if (slave.fetishStrength > 60) {
									r.push(`非常喜爱乳汁，以至于 ${he}`);
								}
								r.push(`忍不住把${he}给来吃的每一滴富含营养的人乳都吸干。`);
								if (slave.fetishStrength < 95 && slave.fetishKnown === 1) {
									if (slave.dietMilk === 2) {
										r.push(`${his}食物中高浓度的奶 <span class="fetish inc">进一步`);
										if (slave.fetishStrength < 60) {
											r.push(`habituates`);
										} else {
											r.push(`endears`);
										}
										r.push(`${him} 对正常怀孕与母职的败坏。</span>`);
										slave.fetishStrength += 1;
									} else if (slave.dietMilk === 1) {
										r.push(`在${his}的食物中加入奶会使${him}`);
										if (slave.fetishStrength < 60) {
											r.push(`<span class="fetish inc">接受正常怀孕的变态化。</span>`);
										} else {
											r.push(`<span class="fetish inc">对任何与怀孕相关的事物更加欲火中烧。</span>`);
										}
										slave.fetishStrength += 1;
									}
								}
							}
						} else {
							if (slave.dietMilk === 2) {
								r.push(`${He}因此恨${himself}，但这位丰胸狂热者<span class="devotion inc">感激</span>能在${his}的饮食中有这么多母乳，尤其是因为${he}这周得到了额外的食物。`);
								slave.devotion += 1;
							} else if (slave.dietMilk === 1) {
								r.push(`这位乳房发育狂热者本周<span class="trust dec">焦急地</span>啜饮每一滴${his}母乳补充食物。${He}吃掉了给${he}的所有额外食物，并对${his}无法满足的渴望更多母乳感到<span class="devotion dec">不安</span>。`);
								slave.devotion -= 1;
								slave.trust -= 1;
							}
						}
					}
				} else { // For Devotion Higher than 20 See Below for more diet effects for this condition
					if (slave.sexualFlaw === SexualFlaw.CUMADDICT) {
						if (slave.dietCum === 2) {
							r.push(`${His}饮食几乎纯粹是人类精液，且带有营养`);
							if (slave.behavioralFlaw === BehavioralFlaw.ANOREXIC) {
								r.push(`添加剂。尽管 ${his} 想保持苗条，但 ${his} 对精液的成瘾更加强烈。`);
							} else {
								r.push(`添加剂——对一个精液成瘾者来说完美的食物。`);
							}
							r.push(`${He}本周获得了额外食物。${He}在进食时弄得一团糟，把精液弄满${himself}，而${he}对${his}病态地需要成为你的精液喂养的荡妇毫不羞耻。<span class="devotion inc">${He}是个快乐的小精液猪。</span>唯一的缺点是${his}的一些食物最后落在${him}上，而不是进入${him}中。`);
							slave.devotion += 3;
							weightGain = 4;
						} else if (slave.dietCum === 1) {
							r.push(`${His} 食物中注入了精液，`);
							if (slave.behavioralFlaw === BehavioralFlaw.ANOREXIC) {
								r.push(`而 ${his} 的精液成瘾症胜过了 ${his} 保持苗条的欲望。 ${He}`);
							} else {
								r.push(`${he}`);
							}
							r.push(`本周能得到额外的<span class="devotion inc">，兴奋不已。</span> ${He} 像快乐的`);
							if (slave.weight < 0) {
								r.push(`little`);
							} else {
								r.push(`chubby`);
							}
							r.push(`精液成瘾者 ${he} 是。`);
							slave.devotion += 2;
						}
					}
				}
			}
			if (weightGain > 0) {
				if (weightGain === 5) {
					r.push(`${He} <span class="change positive">体重增加。</span>`);
				} else if (weightGain >= 3) {
					r.push(`${He}<span class="change positive">体重增加了一些。</span>`);
				} else if (weightGain >= 1) {
					r.push(`${He} <span class="change positive">体重略有增加，</span>但${his}的进展因${he}被迫吃的东西而严重受限，<span class="trust dec">这让${him}度过了焦虑的一周。</span>`);
					slave.trust -= 1;
				}
				weightGain += V.feeder * 2;
				if (slave.weightDirection === -1) {
					slave.weight += Math.max((weightGain - 3) - (V.feeder), 1);
				} else if (slave.weightDirection === 1) {
					slave.weight += weightGain + 3;
				} else {
					slave.weight += weightGain;
				}
				weightGainShared(slave);
				if (slave.geneticQuirks.galactorrhea === 2 && random(1, 100) < slave.hormoneBalance && slave.lactation === 0) {
					slave.inappropriateLactation = 1;
				}
			} else if (slave.weightDirection === 1) {
				r.push(`尽管${his}在饮食方面有些问题，${He}本周还是胖了一点。`);
				slave.weight += 1;
			} else {
				r.push(`${He} 这周体重没有增加。`);
			}
		}
		slave.weight = Math.min(slave.weight, 200);
	}

	/**
	 * Normalize weight towards 0
	 * @param {FC.ReportSlave} slave
	 */
	function correctiveDiet(slave) {
		let weightShift = 0;
		if (slave.weight < -10) {
			weightShift = V.feeder + 1;
			r.push(`通过仔细调整 ${his} 的摄入量，${he} 在不知不觉中慢慢胖了起来。`);
		} else if (slave.weight > 10) {
			weightShift = -(V.feeder + 1);
			r.push(`通过仔细调整${his}的摄入量，${he}在不知不觉中慢慢减重。`);
		}
		if (slave.weightDirection === -1) {
			slave.weight += (weightShift - random(0, 1));
		} else if (slave.weightDirection === 1) {
			slave.weight += (weightShift + random(0, 1));
		} else {
			slave.weight += weightShift;
		}
		if (weightShift < 0) {
			if (slave.hormoneBalance > 30 && slave.geneMods.NCS !== 0) { // 'Expected' breast size based on weight for feminine-bodied slaves
				growthGoal = Math.trunc((100 + (slave.weight + 100) * 5 + 2 * slave.lactationAdaptation) * (0.85 + slave.hormoneBalance / 400) * gigantomastiaMod);
				roll = 600;
				target = Math.trunc(Math.clamp(weightShift * 20 + (boobSize - growthGoal) / 5, 0, 270));
			} else { // For masculine- and childish-bodied slaves
				growthGoal = ((slave.weight + 100) * 2 + slave.lactationAdaptation) * gigantomastiaMod;
				roll = 200;
				target = Math.trunc(Math.clamp(weightShift * 2 + (boobSize - growthGoal) / 20, 0, 68));
			}
			if (random(1, roll) <= target && gigantomastiaMod < 3 && boobSize >= 100) {
				if (random(1, 2) === 1) {
					r.push(`<span class="change negative">${His} 的胸部变小了。</span>`);
					slave.boobs -= 20;
				} else {
					r.push(`<span class="change negative">${His}的胸部稍微变小了。</span>`);
					slave.boobs -= 10 * (1 + slave.geneMods.NCS);
				}
			}
			if (slave.hormoneBalance > 30) { // 'Expected' butt size based on weight for feminine-bodied slaves, scaled up by 1000 */
				growthGoal = Math.trunc((slave.weight + 100) * 25 * (0.9 + slave.hormoneBalance / 600) * (rearQuirk / 2 + 1));
				roll = 60000;
				target = Math.trunc(Math.clamp(weightShift * 1000 + (buttSize * 1000 - growthGoal) * 2, 0, 36000));
			} else { // For masculine- and childish-bodied slaves, likewise scaled up
				growthGoal = Math.trunc((slave.weight + 100) * 12.5) * (rearQuirk / 2 + 1);
				roll = 100000;
				target = Math.trunc(Math.clamp(weightShift * 1000 + (buttSize * 1000 - growthGoal) * 4, 0, 72000));
			}
			if (random(1, roll) <= target && buttSize > 0) {
				r.push(`<span class="change negative">${His} 的屁股小了一点。</span>`);
				slave.butt -= 1;
				// FIXME: identical branches
				// if (slave.geneMods.NCS === 1 && buttSize > 2) {
				// 	r.push(`<span class="change negative">${His} 的屁股小了一点。</span>`);
				// 	slave.butt -= 1;
				// } else {
				// 	// TODO: write this
				// 	r.push(`<span class="change negative">${His} 的屁股小了一点。</span>`);
				// 	slave.butt -= 1;
				// }
			}
		} else if (weightShift > 0) {
			if (slave.hormoneBalance > 30 && slave.geneMods.NCS !== 1) { // 'Expected' breast size based on weight for feminine-bodied slaves */
				growthGoal = Math.trunc((100 + (slave.weight + 100) * 5 + 2 * slave.lactationAdaptation) * (0.85 + slave.hormoneBalance / 400) * gigantomastiaMod);
				roll = 600;
				target = Math.trunc(Math.clamp(weightShift * 20 - (boobSize - growthGoal) / 5, 0, 270));
			} else { // For masculine- and childish-bodied slaves */
				growthGoal = ((slave.weight + 100) * 2 + slave.lactationAdaptation) * gigantomastiaMod;
				roll = 200;
				target = Math.trunc(Math.clamp(weightShift * 2 - (boobSize - growthGoal) / 20, 0, 68));
			}
			if (slave.geneMods.NCS === 1) {
				roll *= 2;
			}
			if (random(1, roll) <= target) {
				if (random(1, 2) === 1) {
					r.push(`<span class="change positive">${His} 的胸部变大了。</span>`);
					slave.boobs += 40 / (1 + slave.geneMods.NCS);
				} else {
					r.push(`<span class="change positive">${His}的胸部稍微变大了。</span>`);
					slave.boobs += 20 / (1 + slave.geneMods.NCS);
				}
			}
			if (slave.hormoneBalance > 30) { // 'Expected' butt size based on weight for feminine-bodied slaves, scaled up by 1000
				growthGoal = Math.trunc((slave.weight + 100) * 25 * (0.9 + slave.hormoneBalance / 600) * (rearQuirk / 2 + 1));
				roll = 60000;
				target = Math.trunc(Math.clamp(weightShift * 1000 - (buttSize * 1000 - growthGoal) * 2, 0, 36000));
			} else { // For masculine- and childish-bodied slaves, likewise scaled up
				growthGoal = Math.trunc((slave.weight + 100) * 12.5) * (rearQuirk / 2 + 1);
				roll = 100000;
				target = Math.trunc(Math.clamp(weightShift * 1000 - (buttSize * 1000 - growthGoal) * 4, 0, 72000));
			}
			if (slave.geneMods.NCS === 1) {
				roll *= 2;
			}
			if (random(1, roll) <= target) {
				r.push(`<span class="change positive">${His}的臀部变大了一点。</span>`);
				slave.butt += 1;
			}
		}
		if (slave.weight >= -10 && slave.weight <= 10) {
			r.push(`${He}现在体重健康，所以${his}的饮食<span class="noteworthy">已默认保持这样。</span>`);
			slave.diet = Diet.HEALTHY;
		}
	}

	/**
	 * Reduce fat by exercising - Fuckdoll variant
	 * @param {FC.ReportSlave} slave
	 */
	function burnFatFuckdoll(slave) {
		if (random(1, 100) > 90) {
			if (boobSize >= 200 * gigantomastiaMod && gigantomastiaMod < 3) {
				r.push(`<span class="change negative">${His}的胸部稍微变小了。</span>`);
				slave.boobs -= 50;
			} else if (buttSize > 1 && (slave.geneticQuirks.rearLipedema !== 2 || (buttSize > 10 && random(1, 100) > 80))) {
				r.push(`<span class="change negative">${His} 的屁股小了一点。</span>`);
				slave.butt -= 1;
			}
		}
		if (slave.weight > 10 && slave.weightDirection !== 1) {
			r.push(`${His} 的锻炼也<span class="change positive">燃烧掉了一些多余脂肪。</span>`);
			slave.weight -= 2;
			if (slave.weightDirection === -1) {
				slave.weight -= 2;
			}
		}
	}

	/**
	 * Reduce fat by exercising - Slave variant
	 * @param {FC.ReportSlave} slave
	 */
	function burnFatSlave(slave,) {
		if ((slave.geneMods.NCS === 0 && random(1, 100) > 90) ||
			(slave.geneMods.NCS === 1 && random(1, 100) > 45)) {
			if ((slave.geneMods.NCS === 0 && boobSize >= 200) ||
				(slave.geneMods.NCS === 1 && boobSize > 100) && gigantomastiaMod < 3) {
				if (slave.geneMods.NCS === 0) {
					r.push(`<span class="change negative">${His}的胸部稍微变小了。</span>`);
					slave.boobs -= 50;
				} else {
					r.push(`<span class="change negative">${His} 的胸部变小了。</span>`);
					slave.boobs -= 100;
				}
			} else if (buttSize > 1 && (slave.geneticQuirks.rearLipedema !== 2 || (buttSize > 10 && random(1, 100) > 80))) {
				if (slave.geneMods.NCS === 0 || buttSize === 1) {
					r.push(`<span class="change negative">${His} 的屁股小了一点。</span>`);
					slave.butt -= 1;
				} else {
					r.push(`<span class="change negative">${His}的屁股变小了。</span>`);
					slave.butt -= 2;
				}
			}
		}
		if (random(1, 100) > 80) {
			r.push(`${His} 的锻炼成果<span class="health inc">改善了${his}的健康。</span>`);
			improveCondition(slave, 10);
		}
		if (slave.weight > 10 && slave.weightDirection !== 1) {
			r.push(`${His} 的锻炼也<span class="change positive">燃烧掉了一些多余脂肪。</span>`);
			slave.weight -= 2;
			if (slave.weightDirection === -1) {
				slave.weight -= 2;
			}
		}
	}

	/**
	 * Muscle Gain
	 * @param {FC.ReportSlave} slave
	 */
	function muscleBuildingDiet(slave) {
		if (slave.fuckdoll > 0) {
			r.push(`fuckdoll装可以强迫其居住者`);
			if (hasAnyArms(slave)) {
				r.push(`lift weights`);
			} else {
				r.push(`exercise`);
			}
			r.push(`until they drop.`);
			if (slave.geneticQuirks.mGain === 2) {
				r.push(`${He} <span class="change positive">爆发式增长`);
				if (V.geneticMappingUpgrade > 0) {
					r.push(`肌肉</span>，由 ${his} 肌强直性肥大所致。`);
				} else {
					r.push(`muscle.</span>`);
				}
				slave.muscles += 15;
			} else if (slave.geneticQuirks.mLoss === 2) {
				r.push(`${He} <span class="change positive">缓慢增加`);
				if (V.geneticMappingUpgrade > 0) {
					r.push(`肌肉</span>，由 ${his} 肌强直性营养不良引起。`);
				} else {
					r.push(`muscle.</span>`);
				}
				slave.muscles += 4;
			} else {
				r.push(`${He}<span class="change positive">迅速增长了肌肉。</span>`);
				slave.muscles += 9;
			}
			slave.muscles = Math.clamp(slave.muscles, -100, 100);
			burnFatFuckdoll(slave);
			if (slave.muscles === 100) {
				r.push(`${He} 已稳定在<span class="lime">完美肌肉</span>的状态。`);
				slave.diet = Diet.HEALTHY;
			}
			r.push(`与${he}经历的其他一切相比，强制锻炼的压力微不足道，${he}在精神上未受影响。`);
		} else {
			if (isAmputee(slave)) {
				r.push(`${He} 已不再能以任何合理方式进行锻炼。${His} 的特殊饮食 <span class="noteworthy">已经结束。</span>`);
				slave.diet = Diet.HEALTHY;
			} else {
				if (slave.geneticQuirks.mGain === 2) {
					r.push(`${His}高强度训练侧重举重，`);
					if (V.geneticMappingUpgrade > 0) {
						r.push(`并伴有${his}强直性肥大，`);
					} else {
						r.push(`而且尽管日常惯例平平无奇，`);
					}
					r.push(`${he} <span class="change positive">迅速长出肌肉。</span>`);
					slave.muscles += 10;
				} else if (slave.drugs === Drug.STEROID) {
					r.push(`${His}高强度训练侧重于举重，而由于${he}服用了大量类固醇，${he} <span class="change positive">肌肉增长迅速。</span>`);
					slave.muscles += 8 + slave.geneticQuirks.mGain;
				} else if (slave.geneticQuirks.mLoss === 2) {
					r.push(`${His}高强度训练侧重举重，`);
					if (V.geneticMappingUpgrade > 0) {
						r.push(`但患有${his}强直性肌营养不良，`);
					} else {
						r.push(`但尽管 ${his} 努力，`);
					}
					r.push(`${he} 勉强 <span class="change positive"> 长了些肌肉。</span>`);
					slave.muscles += 2;
				} else if (slave.balls > 0 && slave.ballType !== "sterile" && slave.hormoneBalance >= 100) {
					r.push(`${His}高强度训练侧重于举重，但由于天然睾酮和人工雌性激素在${his}体内相互冲突，${he}只是<span class="change positive">缓慢地增长肌肉。</span>`);
					slave.muscles += 3 + slave.geneticQuirks.mGain;
				} else if (slave.balls > 0 && slave.ballType !== "sterile" && slave.hormoneBalance <= -100) {
					r.push(`${His}高强度训练侧重于举重，而天然睾酮和人工雄性激素在${his}体内，${he} <span class="change positive">肌肉增长迅速。</span>`);
					slave.muscles += 8;
				} else if (slave.balls > 0 && slave.ballType !== "sterile") {
					r.push(`${His}高强度锻炼以举重为主，且由于${his}系统中有天然睾酮，${he}<span class="change positive">增长肌肉。</span>`);
					slave.muscles += 5 + slave.geneticQuirks.mGain;
				} else if (slave.balls > 0) {
					r.push(`${His}高强度锻炼以举重为主，但由于${his}无用的睾丸使${his}系统产生的睾酮很少，${he}只能<span class="change positive">缓慢地增长肌肉。</span>`);
					slave.muscles += 2 + slave.geneticQuirks.mGain;
				} else if (slave.hormoneBalance <= -100) {
					r.push(`${His}高强度锻炼以举重为主，且由于${his}系统中有人工睾酮，${he}<span class="change positive">增长肌肉。</span>`);
					slave.muscles += 5 + slave.geneticQuirks.mGain;
				} else if (slave.hormoneBalance >= 100) {
					r.push(`${His}高强度锻炼以举重为主，但由于${his}系统中有大量女性激素，${he}几乎不<span class="change positive">增长肌肉。</span>`);
					slave.muscles += 2 + slave.geneticQuirks.mGain;
				} else {
					r.push(`${His} 的高强度训练侧重于举重，${he} <span class="change positive">肌肉缓慢增长。</span>`);
					slave.muscles += 3 + slave.geneticQuirks.mGain;
				}
				if (slave.behavioralQuirk === BehavioralQuirk.FITNESS) {
					r.push(`${He} 满怀热情地猛练举重，进一步增加了 ${his} 的肌肉量。`);
					slave.muscles += 2 + slave.geneticQuirks.mGain;
				}
				burnFatSlave(slave);
				slave.muscles = Math.clamp(slave.muscles, -100, 100);
				if (slave.muscles >= 100) {
					r.push(`${He}已稳定在<span class="lime">女神般的肌肉</span>状态。`);
					slave.diet = Diet.HEALTHY;
				}
			}
		}
	}

	/**
	 * Muscle Loss
	 * @param {FC.ReportSlave} slave
	 */
	function slimmingDiet(slave) {
		if (slave.fuckdoll > 0) {
			r.push(`fuckdoll服装可以让居住者持续锻炼直到筋疲力尽。`);
			if (slave.geneticQuirks.mLoss === 2) {
				r.push(`${He} <span class="change positive">迅速减少`);
				if (V.geneticMappingUpgrade > 0) {
					r.push(`肌肉</span>，由 ${his} 肌强直性营养不良所致。`);
				} else {
					r.push(`muscle.</span>`);
				}
				slave.muscles = Math.clamp(slave.muscles - 15, -100, 100);
			} else if (slave.geneticQuirks.mGain === 2) {
				r.push(`${He} <span class="change positive">缓慢减少`);
				if (V.geneticMappingUpgrade > 0) {
					r.push(`肌肉组织</span>，因为${his}的肌强直性肥大正不断试图将其恢复。`);
				} else {
					r.push(`musculature.</span>`);
				}
				slave.muscles -= 4;
			} else {
				r.push(`${He} <span class="change positive">肌肉量减少。</span>`);
				slave.muscles -= 9;
			}
			slave.muscles = Math.clamp(slave.muscles, -100, 100);
			burnFatFuckdoll(slave);
			if (slave.muscles <= 0) {
				r.push(`${He} 终于<span class="lime">失去了所有可见的肌肉。</span>`);
				slave.diet = Diet.HEALTHY;
			}
			r.push(`与${he}经历的其他一切相比，强制锻炼的压力微不足道，${he}在精神上未受影响。`);
		} else {
			if (!canWalk(slave)) {
				r.push(`${He}已无法再进行主动锻炼。${His}的特殊饮食<span class="noteworthy">已经结束。</span>`);
				slave.diet = Diet.HEALTHY;
			} else if (slave.muscles > 0) {
				if (slave.geneticQuirks.mLoss === 2) {
					r.push(`${His} 长时间锻炼侧重有氧运动，`);
					if (V.geneticMappingUpgrade > 0) {
						r.push(`并伴有${his}强直性营养不良，`);
					} else {
						r.push(`而且尽管日常惯例平平无奇，`);
					}
					r.push(`${he} <span class="change positive">迅速流失肌肉。</span>`);
					slave.muscles -= 10;
				} else if (slave.geneticQuirks.mGain === 2) {
					r.push(`${His} 长时间锻炼侧重有氧运动，`);
					if (V.geneticMappingUpgrade > 0) {
						r.push(`但患有${his}肌强直性肥大，`);
					} else {
						r.push(`但尽管${his}竭尽全力，`);
					}
					r.push(`${he} <span class="change positive">缓慢减少体重。</span>`);
					slave.muscles -= 2;
				} else if (slave.drugs === Drug.STEROID) {
					r.push(`${His}长时间锻炼以有氧为主，但既然${he}仍在注射类固醇，${he} <span class="change positive">体重缓慢下降。</span>`);
					slave.muscles -= 3 + slave.geneticQuirks.mLoss;
				} else if (slave.balls > 0 && slave.ballType !== "sterile" && slave.hormoneBalance <= -100) {
					r.push(`${His}长时间锻炼以有氧为主，但既然${he}体内有这么多天然和人工睾酮，${he} <span class="change positive">体重缓慢下降。</span>`);
					slave.muscles -= 3 + slave.geneticQuirks.mLoss;
				} else if (slave.balls > 0 && slave.ballType !== "sterile" && slave.hormoneBalance >= 100) {
					r.push(`${His}长时间锻炼以有氧为主，而${his}体内的天然睾酮被激素治疗抵消，${he} <span class="change positive">肌肉量减少。</span>`);
					slave.muscles -= 5 + slave.geneticQuirks.mLoss;
				} else if (slave.balls > 0 && slave.ballType !== "sterile") {
					r.push(`${His}长时间锻炼以有氧为主，但由于${his}体内有一些天然睾酮，${he} <span class="change positive">肌肉缓慢流失。</span>`);
					slave.muscles -= 3 + slave.geneticQuirks.mLoss;
				} else if (slave.balls > 0) {
					r.push(`${His}长时间锻炼侧重有氧运动，而由于${his}无用的睾丸几乎不产生睾酮，${he} <span class="change positive">正在流失肌肉。</span>`);
					slave.muscles -= 5 + slave.geneticQuirks.mLoss;
				} else if (slave.hormoneBalance >= 100) {
					r.push(`${His}长时间锻炼侧重有氧运动，并配合女性激素治疗，${he} <span class="change positive">迅速失去肌肉。</span>`);
					slave.muscles -= 8 + slave.geneticQuirks.mLoss;
				} else if (slave.hormoneBalance <= -100) {
					r.push(`${His}长时间锻炼侧重有氧运动，但在男性激素治疗下，${he} <span class="change positive">缓慢失去肌肉。</span>`);
					slave.muscles -= 3 + slave.geneticQuirks.mLoss;
				} else {
					r.push(`${His} 长时间锻炼侧重有氧运动，${he} <span class="change positive">肌肉流失。</span>`);
					slave.muscles -= 5 + slave.geneticQuirks.mLoss;
				}
				if (slave.behavioralQuirk === BehavioralQuirk.FITNESS) {
					r.push(`${He}满怀热情地进行耐力训练，很快就让${him}瘦了下来。`);
					slave.muscles -= 2 + slave.geneticQuirks.mLoss;
				}
				burnFatSlave(slave);
				slave.muscles = Math.clamp(slave.muscles, 0, 100);
				if (slave.muscles <= 0) {
					r.push(`${He} 终于<span class="orange">失去了所有可见的肌肉。</span>`);
					slave.diet = Diet.HEALTHY;
				}
			} else {
				r.push(`${His}长时间的锻炼侧重有氧运动，以保持${his}的身体柔韧。`);
				if (slave.behavioralQuirk === BehavioralQuirk.FITNESS) {
					r.push(`${He}<span class="devotion inc">很享受</span>${he}用来锻炼的时间。`);
					slave.devotion += 2;
				}
				if (slave.muscles < -10) {
					r.push(`由于${he}相当虚弱，${his}的日常训练会慢慢使${his}松弛的肌肉变得紧实。`);
					slave.muscles++;
				}
				if (((slave.geneMods.NCS === 0 && boobSize >= 200) || (slave.geneMods.NCS === 1 && (boobSize > 100))) && gigantomastiaMod < 3) {
					if (slave.geneMods.NCS === 0) {
						r.push(`<span class="change negative">${His}的胸部稍微变小了。</span>`);
						slave.boobs -= 50;
					} else {
						r.push(`<span class="change negative">${His} 的胸部变小了。</span>`);
						slave.boobs -= 100;
					}
				}
				if (random(1, 100) > 50) {
					if (buttSize > 1 && (slave.geneticQuirks.rearLipedema !== 2 || (buttSize > 10 && random(1, 100) > 80))) {
						r.push(`<span class="change negative">${His}的臀部减少了一点体积。</span>`);
						slave.butt -= 1;
					}
				}
				if (random(1, 100) > 50 && slave.health.condition <= 90 && slave.health.condition >= -20) {
					r.push(`${His} 的锻炼成果<span class="health inc">改善了${his}的健康。</span>`);
					improveCondition(slave, 5);
				}
				if (slave.weight > 10 && slave.weightDirection !== 1) {
					r.push(`${His} 的锻炼也<span class="change positive">燃烧掉了一些多余脂肪。</span>`);
					slave.weight -= 2;
					if (slave.weightDirection === -1) {
						slave.weight -= 2;
					}
				}
			}
		}
	}

	/**
	 * @param {FC.ReportSlave} slave
	 */
	function cumProductionDiet(slave) {
		if (slave.fuckdoll > 0) {
			r.push(`Fuckdoll 服装配有易于连接的储精器，可以收集多余的精液。`);
			if (slave.geneMods.NCS === 0 && slave.balls < 6 && random(1, 100) > 90) {
				r.push(`${His} <span class="fetish gain"> 的睾丸肿胀</span> 以更好地容纳 ${his} 增加的精液产量。`);
				slave.balls += 1;
			} else if (slave.geneMods.NCS === 1 && slave.balls < 3 && random(1, 100) > 95) {
				r.push(`${He} 的 <span class="fetish gain"> 睾丸略微 </span> 膨胀，以更好地容纳 ${his} 增加的精液产量。`);
				slave.balls += 1;
			}
		} else {
			if (slave.fetish !== Fetish.MINDBROKEN) {
				if (slave.attrXX < 80) {
					r.push(`${He}发现${himself} <span class="improvement">幻想操女孩</span>，于${his}空闲时。`);
					slave.attrXX += 2;
				}
				if (slave.fetishKnown === 1) {
					if (slave.fetishStrength < 95 && slave.fetish === Fetish.PREGNANCY) {
						r.push(`${His}的思绪经常飘向<span class="fetish inc">因怀着${his}孩子而隆起的肚子</span>，每当${he}做爱或取悦${himself}时。`);
						slave.fetishStrength += 1;
					} else if (slave.energy < 90 && slave.fetish === Fetish.PREGNANCY) {
						r.push(`${His}对性的渴望<span class="libido inc">变得更强</span>，${his}胀痛的睾丸就越渴望让肥沃的子宫受孕。`);
						slave.energy += 1;
					}
				}
				if (slave.fetishStrength <= 65) {
					if (slave.fetish !== Fetish.PREGNANCY) {
						if (fetishChangeChance(slave) > random(0, 100)) {
							r.push(`${He}开始觉得将精子注入肥沃的子宫的想法<span class="fetish gain">无法抗拒。</span>`);
							fetishChange(slave, Fetish.PREGNANCY, 10);
						}
					}
				}
			}
			if (slave.geneMods.NCS === 0 && slave.balls < 6 && random(1, 100) > 90) {
				r.push(`${His} <span class="change positive"> 的睾丸肿胀</span> 以更好地容纳 ${his} 增加的精液产量。`);
				slave.balls += 1;
			} else if (slave.geneMods.NCS === 1 && slave.balls < 3 && random(1, 100) > 95) {
				r.push(`${His}的<span class="change positive">睾丸略微变大</span>，以更好地适应${his}增加的精液产量。`);
				slave.balls += 1;
			}
		}
	}

	/**
	 * @param {FC.ReportSlave} slave
	 */
	function femaleHormonesDiet(slave) {
		if (slave.fuckdoll > 0) {
			r.push(`Fuckdoll 服中的接口允许完全的饮食控制，而 ${he} 几乎没意识到 ${he} 正在被 <span class="lime">女性化。</span>`);
		} else {
			if (slave.behavioralQuirk === BehavioralQuirk.INSECURE) {
				if (slave.balls > 0) {
					r.push(`尽管${his}内心深处潜藏着一些疑虑，你坚持认为${he}如果${he}更有女人味就会更漂亮，<span class="devotion inc">让${him}享受</span>给予${him}的富含雌激素的食物。`);
					slave.devotion += 1;
				} else if (slave.ovaries === 1 || slave.mpreg === 1) {
					r.push(`尽管${his}心底仍潜藏着一些疑虑，你坚持认为如果${he}更有生育力，${he}会更漂亮，<span class="devotion inc">让${him}享用</span>给${him}的富含雌激素的食物。`);
					slave.devotion += 1;
				}
			}
		}
		if ((slave.ovaries === 1 || slave.mpreg === 1) && slave.balls > 0) { // herm
			if (slave.weight < 30 && slave.weightDirection !== -1) {
				r.push(`激素变化促使${his}的身体<span class="change positive">变得更柔软。</span>`);
				slave.weight += 1;
				if (slave.weightDirection === 1) {
					slave.weight += 2;
				}
			}
			if (slave.geneMods.NCS === 0 && slave.boobs < 500 * gigantomastiaMod) {
				r.push(`${His}的乳房<span class="change positive">因雌激素而略微增长</span>。`);
				slave.boobs += 10;
			}
			if (slave.geneMods.NCS === 0 && slave.butt < 4 && random(1, 100) > (75 - (rearQuirk * 20))) {
				r.push(`${His} 的臀部 <span class="change positive">变得圆润</span>，以适应 ${his} 日渐发育的女性特征。`);
				slave.butt += 1;
			}
			if (slave.waist > -20) {
				r.push(`激素变化<span class="change positive">使${his}的腰部变细。</span>`);
				slave.waist--;
			}
			if (slave.dick > 1 && (((slave.geneMods.NCS === 0) && (random(1, 100) > 95)) || ((slave.geneMods.NCS === 1) && (random(1, 100) > 43)))) {
				if (slave.geneMods.NCS === 1 && slave.dick > 2) {
					r.push(`${His}阴茎因${his}的身体化学变化<span class="change negative">缩小</span>。`);
					slave.dick -= 1;
				} else {
					r.push(`${His}阴茎因${his}的身体化学变化<span class="change negative">略微缩小</span>。`);
				}
				slave.dick -= 1;
			}
			if (slave.balls > 1 && (((slave.geneMods.NCS === 0) && (random(1, 100) > 95)) || ((slave.geneMods.NCS === 1) && (random(1, 100) > 43)))) {
				if (slave.geneMods.NCS === 1 && slave.balls > 2) {
					r.push(`${His}的睾丸因${his}的体内化学作用而<span class="change negative">缩小</span>。`);
					slave.balls -= 1;
				} else {
					r.push(`${His} 的睾丸因 ${his} 的身体化学成分而 <span class="change negative">萎缩</span>。`);
				}
				slave.balls -= 1;
			}
		} else if (slave.ovaries === 1 || slave.mpreg === 1) { // female
			if (slave.weight < 40 && slave.weightDirection !== 1) {
				r.push(`激素变化促使${his}的身体<span class="change positive">变得更柔软。</span>`);
				slave.weight += 1;
				if (slave.weightDirection === 1) {
					slave.weight += 2;
				}
			}
			if (slave.geneMods.NCS === 0 && slave.boobs < 600 * gigantomastiaMod) {
				r.push(`${His}的乳房<span class="change positive">因雌激素而略微增长</span>。`);
				slave.boobs += 10;
			}
			if (slave.waist > -30) {
				r.push(`激素变化<span class="change positive">使${his}的腰部变细。</span>`);
				slave.waist--;
			}
			if (slave.geneMods.NCS === 0 && slave.butt < 5 && random(1, 100) > (75 - (rearQuirk * 20))) {
				r.push(`${His} 的臀部 <span class="change positive">变得圆润</span>，以适应 ${his} 日渐发育的女性特征。`);
				slave.butt += 1;
			}
		} else if (slave.balls > 0) { // male
			if (slave.weight < 20 && slave.weightDirection !== 1) {
				r.push(`激素变化促使${his}的身体<span class="change positive">变得更柔软。</span>`);
				slave.weight += 1;
				if (slave.weightDirection === 1) {
					slave.weight += 2;
				}
			}
			if (slave.geneMods.NCS === 0 && slave.boobs < 400 * gigantomastiaMod) {
				r.push(`${His}的乳房<span class="change positive">因雌激素而略微增长</span>。`);
				slave.boobs += 10;
			}
			if (slave.waist > -10) {
				r.push(`激素变化<span class="change positive">使${his}的腰部变细。</span>`);
				slave.waist--;
			}
			if (slave.geneMods.NCS === 0 && slave.butt < 3 && random(1, 100) > (75 - (rearQuirk * 20))) {
				r.push(`${His} 的臀部 <span class="change positive">变得圆润</span>，以适应 ${his} 日渐发育的女性特征。`);
				slave.butt += 1;
			}
			if (slave.dick > 1 && (((slave.geneMods.NCS === 0) && (random(1, 100) > 99)) || ((slave.geneMods.NCS === 1) && (random(1, 100) > 48)))) {
				if (slave.geneMods.NCS === 1 && slave.dick > 2) {
					r.push(`${His}阴茎因${his}的身体化学变化<span class="change negative">缩小</span>。`);
					slave.dick -= 1;
				} else {
					r.push(`${His}阴茎因${his}的身体化学变化<span class="change negative">略微缩小</span>。`);
				}
				slave.dick -= 1;
			}
			if (slave.balls > 1 && (((slave.geneMods.NCS === 0) && (random(1, 100) > 99)) || ((slave.geneMods.NCS === 1) && (random(1, 100) > 48)))) {
				if (slave.geneMods.NCS === 1 && slave.balls > 2) {
					r.push(`${His}的睾丸因${his}的体内化学作用而<span class="change negative">缩小</span>。`);
					slave.balls -= 1;
				} else {
					r.push(`${His} 的睾丸因 ${his} 的身体化学成分而 <span class="change negative">萎缩</span>。`);
				}
				slave.balls -= 1;
			}
		}
		if (slave.fuckdoll === 0) {
			if (slave.fetish !== Fetish.MINDBROKEN) {
				if (slave.attrXY < 100) {
					r.push(`${He}开始觉得男人<span class="change positive">稍微更有吸引力</span>，这要归功于雌性激素。`);
					slave.attrXY += 1;
				}
			}
			if (slave.energy < 70) {
				r.push(`激素让${him}对他人<span class="change positive">更有些春心荡漾</span>。`);
				slave.energy += 1;
			}
		}
		if (slave.geneticQuirks.galactorrhea === 2 && random(1, 100) < slave.hormoneBalance && slave.lactation === 0) {
			slave.inappropriateLactation = 1;
		}
	}

	/**
	 * @param {FC.ReportSlave} slave
	 */
	function maleHormonesDiet(slave) {
		if (slave.fuckdoll > 0) {
			r.push(`Fuckdoll 服中的接口允许完全的饮食控制，而 ${he} 几乎没意识到 ${he} 正在变得 <span class="lime">男性化。</span>`);
		} else {
			if (slave.behavioralQuirk === BehavioralQuirk.INSECURE) {
				if (slave.balls > 0) {
					r.push(`尽管${his}心底仍潜藏着一些疑虑，你坚持认为如果${he}更具男性气质，${he}会更英俊，<span class="devotion inc">让${him}享用</span>给${him}的富含睾酮的食物。`);
					slave.devotion += 1;
				} else if (slave.ovaries === 1 || slave.mpreg === 1) {
					r.push(`尽管${his}心底仍潜藏着一些疑虑，你坚持认为如果${he}少一些女性气质，${he}会更英俊，<span class="devotion inc">让${him}享用</span>给${him}的富含睾酮的食物。`);
					slave.devotion += 1;
				}
			}
		}
		if ((slave.ovaries === 1 || slave.mpreg === 1) && slave.balls > 0) { // herm
			if (slave.muscles < 30) {
				r.push(`激素变化促使${his}的身体<span class="change positive">增长肌肉。</span>`);
				slave.muscles += 1 + slave.geneticQuirks.mGain;
			}
			if (slave.geneMods.NCS === 0 && slave.dick.isBetween(0, 4) && random(1, 100) > 95) {
				r.push(`${His}的阴茎因${his}饮食中的雄性激素而<span class="change positive">略微增大</span>。`);
				slave.dick += 1;
			}
			if (slave.geneMods.NCS === 0 && slave.balls < 3 && random(1, 100) > 95) {
				r.push(`${His}的睾丸因${his}饮食中的雄性激素而<span class="change positive">肿胀</span>。`);
				slave.balls += 1;
			}
			if ((slave.geneMods.NCS === 0 && boobSize > 400) || (slave.geneMods.NCS === 1 && boobSize > 200) && gigantomastiaMod < 3) {
				r.push(`${His}的乳房因${his}饮食中缺乏雌激素而<span class="change negative">失去了一些质量</span>`);
				slave.boobs -= 10;
				if (slave.geneMods.NCS === 1) {
					slave.boobs -= 10;
				}
			}
			if (slave.waist < 15) {
				r.push(`激素变化<span class="change negative">使${his}的腰部变粗。</span>`);
				slave.waist++;
			}
		} else if (slave.ovaries === 1 || slave.mpreg === 1) { // female
			if (slave.muscles < 15) {
				r.push(`激素变化促使${his}的身体<span class="change positive">增长肌肉。</span>`);
				slave.muscles += 1 + slave.geneticQuirks.mGain;
			}
			if ((slave.geneMods.NCS === 0 && boobSize > 500) || (slave.geneMods.NCS === 1 && boobSize > 200) && gigantomastiaMod < 3) {
				r.push(`${His}的乳房因${his}饮食中缺乏雌激素而<span class="change negative">失去了一些质量</span>`);
				slave.boobs -= 10;
				if (slave.geneMods.NCS === 1) {
					slave.boobs -= 10;
				}
			}
			if (slave.waist < 0) {
				r.push(`激素变化<span class="change negative">使${his}的腰部变粗。</span>`);
				slave.waist++;
			}
		} else if (slave.balls > 0) { // male
			if (slave.muscles < 60) {
				r.push(`激素变化促使${his}的身体<span class="change positive">增长肌肉。</span>`);
				slave.muscles += 1 + slave.geneticQuirks.mGain;
			}
			if (slave.geneMods.NCS === 0 && slave.dick.isBetween(0, 4) && random(1, 100) > 95) {
				r.push(`${His}的阴茎因${his}饮食中的雄性激素而<span class="change positive">略微增大</span>。`);
				slave.dick += 1;
			}
			if (slave.waist < 30) {
				r.push(`激素变化<span class="change negative">使${his}的腰部变粗。</span>`);
				slave.waist++;
			}
			if (slave.geneMods.NCS === 0 && slave.balls < 3 && random(1, 100) > 95) {
				r.push(`${His}的睾丸因${his}饮食中的雄性激素而<span class="change positive">肿胀</span>。`);
				slave.balls += 1;
			}
			if (boobSize > 300 && gigantomastiaMod < 3) {
				r.push(`${His}的乳房<span class="change negative">失去了一些质量</span>，以更好地适应${his}的身体化学特性。`);
				slave.boobs -= 10;
			}
		}
		if (slave.fuckdoll === 0) {
			if (slave.fetish !== Fetish.MINDBROKEN) {
				if (slave.attrXX < 100) {
					r.push(`${He}开始觉得女人<span class="change positive">稍微更有吸引力</span>，这要归功于雄性激素。`);
					slave.attrXX += 1;
				}
			}
			if (slave.energy < 70) {
				r.push(`激素让${him}对他人<span class="change positive">更有些春心荡漾</span>。`);
				slave.energy += 1;
			}
		}
	}

	/**
	 * @param {FC.ReportSlave} slave
	 */
	function futaHormonesDiet(slave) {
		if (slave.fuckdoll > 0) {
			r.push(`Fuckdoll 服装上的接口允许完全控制饮食，而 ${he}几乎没意识到 ${he}正在变得 <span class="change positive">性别中性。</span>`);
		} else {
			if (slave.behavioralQuirk === BehavioralQuirk.INSECURE) {
				r.push(`尽管${his}心底仍潜藏着一些疑虑，你坚持认为如果${he}接纳${his}性取向的两个方面，${he}会变得光彩照人，<span class="devotion inc">让${him}享用</span> ${his}特殊饮食。`);
				slave.devotion += 1;
			}
		}
		if (slave.muscles < 90) {
			r.push(`激素变化促使${his}的身体<span class="change positive">增长肌肉。</span>`);
			slave.muscles += 1 + slave.geneticQuirks.mGain;
		}
		if (slave.weight < 50 && slave.weightDirection !== -1) {
			r.push(`激素变化促使${his}的身体<span class="change positive">变得更柔软。</span>`);
			slave.weight += 1;
			if (slave.weightDirection === 1) {
				slave.weight += 2;
			}
		}
		if (slave.geneMods.NCS === 0 && slave.boobs < 800 * gigantomastiaMod) {
			r.push(`${His} 乳房 <span class="change positive">略微生长</span> 以适应 ${his} 发展中的女性气质。`);
			slave.boobs += 10;
		}
		if (slave.geneMods.NCS === 0 && slave.butt < 5 && random(1, 100) > (75 - (rearQuirk * 20))) {
			r.push(`${His} 的臀部 <span class="change positive">变得圆润</span>，以适应 ${his} 日渐发育的女性特征。`);
			slave.butt += 1;
		}
		if (slave.geneMods.NCS === 0 && slave.dick.isBetween(0, 5) && random(1, 100) > 90) {
			r.push(`${His}阴茎<span class="change positive">略微增大</span>，以适应${his}正在发育的男性特质。`);
			slave.dick += 1;
		}
		if (slave.geneMods.NCS === 0 && slave.balls < 5 && random(1, 100) > 90) {
			r.push(`${His} 的睾丸 <span class="change positive">膨胀</span> 以适应 ${his} 逐渐发育的男性特征。`);
			slave.balls += 1;
		}
		if (slave.waist < 0) {
			r.push(`激素变化<span class="change negative">使${his}的腰部变粗。</span>`);
			slave.waist++;
		} else if (slave.waist > 0) {
			r.push(`激素变化<span class="change positive">使${his}的腰部变瘦。</span>`);
			slave.waist--;
		}
		if (slave.fuckdoll === 0) {
			if (slave.fetish !== Fetish.MINDBROKEN) {
				if (slave.attrXX < 100) {
					r.push(`${He}开始觉得女人<span class="change positive">稍微更有吸引力</span>，这要归功于${his}的特殊荷尔蒙。`);
					slave.attrXX += 1;
				}
				if (slave.attrXY < 100) {
					r.push(`${He}开始觉得男人<span class="change positive">稍微更有吸引力</span>，这要归功于${his}的特殊荷尔蒙。`);
					slave.attrXY += 1;
				}
			}
			if (slave.energy < 90) {
				r.push(`激素让${him}对他人<span class="change positive">更有些春心荡漾</span>。`);
				slave.energy += 1;
			}
		}
		if (slave.geneticQuirks.galactorrhea === 2 && random(1, 100) < slave.hormoneBalance && slave.lactation === 0) {
			slave.inappropriateLactation = 1;
		}
	}

	/**
	 * Reduce .chem and increase health
	 * @param {FC.ReportSlave} slave
	 */
	function cleansingDiet(slave) {
		if (slave.fuckdoll > 0) {
			r.push(`Fuckdoll 服装上的接口允许完全控制饮食，而 ${he}几乎没意识到 ${he}的 <span class="health inc">正在变得健康。</span>`);
		} else if (slave.fetish === Fetish.MINDBROKEN) {
			r.push(`${His}的饮食味道和气味都很糟糕，但${his}破碎的心灵对此毫无察觉。然而，${His}的身体<span class="health inc">却很受用</span>。`);
		} else if (!canSmell(slave) && !canTaste(slave)) {
			r.push(`${His}的饮食味道和气味都很糟糕，但${he}无法察觉这一点，这让${him}只能感受到它<span class="health inc">显著的恢复效果。</span> ${He} <span class="trust inc">更加信任你</span>，因为你似乎关心${his}的健康。`);
			slave.trust++;
		} else if (!canSmell(slave) || !canTaste(slave)) {
			r.push(`${His}的饮食<span class="devotion dec">味道和气味都很糟糕，</span>但幸运的是，${he}对此只有部分察觉，这让${him}能更多地体会其<span class="health inc">显著的恢复效果</span>。${He} <span class="trust inc">更加信任你</span>，因为你似乎关心${his}的健康。`);
			slave.devotion -= 1;
			slave.trust++;
		} else if (slave.sexualFlaw === SexualFlaw.SELFHATING) {
			r.push(`${His}的饮食<span class="devotion inc">味道和气味都很糟糕，</span>对于像${himself}这样可悲的生物来说正是完美的餐食。${He}知道你在<span class="health inc">维持${his}的健康</span>，但不明白你为什么要浪费时间和信用点${him}身上。`);
			slave.devotion += 2;
		} else {
			r.push(`${His}的饮食<span class="devotion dec">味道和气味都很糟糕</span>，但${he}吃得越多，${he}就<span class="health inc">感觉越好</span>。${He} <span class="trust inc">更信任你</span>，因为你看上去关心${his}的健康。`);
			slave.devotion -= 2;
			slave.trust++;
		}
		if (slave.health.condition <= 90) {
			improveCondition(slave, 2);
		}
		if (slave.chem > 2) {
			slave.chem -= 2;
		}
		if (slave.health.condition > 90 && slave.chem < 10) {
			if (slave.fuckdoll > 0) {
				r.push(`${He}已经健康得不能再健康了。<span class="noteworthy">${His}的净化饮食已经结束。</span>`);
			} else {
				r.push(`${His} 的健康状况总体而言已经好得不能再好了。<span class="noteworthy">${His} 的净化饮食已经结束。</span>`);
			}
			slave.diet = Diet.HEALTHY;
		}
	}

	/**
	 * Increases Fertility
	 * + ovum and small boosts to energy and attrXY
	 * @param {FC.ReportSlave} slave
	 */
	function fertilityDiet(slave) {
		const superFetKnown = (slave.geneticQuirks.superfetation === 2 && V.geneticMappingUpgrade > 0);
		if (slave.fuckdoll > 0) {
			r.push(`Fuckdoll 人形装置允许对港口实施完全的饮食控制，而 ${he} 几乎没有意识到 ${he} 正在 <span class="change positive"> 准备携带多个。</span>`);
		}
		if (!isFertile(slave, true) || (slave.preg !== 0)) {
			if (!superFetKnown) {
				if (slave.pregKnown === 0 && slave.preg > 0) {
					if (slave.fuckdoll > 0) {
						r.push(`${His} 套装提醒你，由于 <span class="pregnant">怀孕，节食没有效果。</span>`);
					} else {
						r.push(`节食没有正常起效；检查显示原因是<span class="pregnant">新的怀孕。</span>`);
					}
					discoverPregnancy(slave, true);
					r.push(`<span class="noteworthy">${His}的生育饮食已结束。</span>`);
					slave.diet = Diet.HEALTHY;
				} else {
					if (slave.fuckdoll > 0) {
						r.push(`${He}不再能够受孕。`);
					} else {
						r.push(`${He} 由于某种原因不再能够怀孕。`);
					}
					r.push(`<span class="noteworthy">${His}的生育饮食已结束。</span>`);
					slave.diet = Diet.HEALTHY;
				}
			}
		}
		if (slave.diet === Diet.FERTILITY && slave.fuckdoll === 0) {
			if (slave.fetish === Fetish.MINDBROKEN) {
				r.push(`${He}并未真正注意到<span class="change positive">${his}的身体正在被调试以用于`);
				if (superFetKnown) {
					r.push(`develop additional pregnancies`);
				} else {
					r.push(`carry multiples`);
				}
				r.push(`</span>由${his}饮食造成。`);
				if (slave.energy < 45 && slave.energy > 20) {
					r.push(`${He}开始仅仅为了生育而渴望<span class="libido inc">性爱，</span>即便${he}并不理解这一点。`);
					slave.energy++;
				}
			} else if (slave.sexualFlaw === SexualFlaw.BREEDER) {
				r.push(`${His} 的饮食正在 <span class="change positive"> 让 ${him} 准备好`);
				if (superFetKnown) {
					r.push(`develop additional pregnancies,`);
				} else {
					r.push(`carry multiple fetuses,`);
				}
				r.push(`</span>，${he} 感觉到了。${He}`);
				if (slave.bellyPreg >= 1000) {
					r.push(`<span class="devotion inc">急切地等待着看${he}究竟能怀到何种程度。</span>`);
				} else {
					r.push(`<span class="devotion inc">热切期待怀上孩子。</span>`);
				}
				slave.devotion += 2;
				if (slave.attrXY < 70) {
					r.push(`${He}肯定注意到了<span class="improvement">男人现在有多么更具吸引力。</span>`);
					slave.attrXY += 2;
				}
				if (slave.energy < 45 && slave.energy > 20) {
					r.push(`${He}开始渴望<span class="libido inc">插入式性爱，以及留在${him}</span>体内的滚烫精液。`);
					slave.energy++;
				}
			} else {
				r.push(`${He}并未真正注意到<span class="change positive">${his}的身体正在被调试以用于`);
				if (superFetKnown) {
					r.push(`develop additional pregnancies`);
				} else {
					r.push(`carry multiples`);
				}
				r.push(`</span>因${his}饮食所致，除了轻微的`);
				if (slave.bellyPreg >= 1000) {
					r.push(`${his}肿胀的腹部传来酥麻感。`);
				} else {
					r.push(`${his}小腹一阵酥麻。`);
				}
				if (slave.attrXY < 70) {
					r.push(`然而，${He} 当然注意到 <span class="improvement">男人要迷人得多，</span>。`);
					slave.attrXY += 2;
				}
				if (slave.energy < 45 && slave.energy > 20) {
					r.push(`${He}开始渴望<span class="libido inc">插入式性爱，以及留在${him}</span>体内的滚烫精液。`);
					slave.energy++;
				}
			}
		}
	}

	/**
	 * @param {FC.ReportSlave} slave
	 */
	function foodEffects(slave) {
		switch (slave.diet) {
			case Diet.RESTRICTED: // weight loss
				restrictedDiet(slave);
				break;
			case Diet.FATTEN: // weight gain
				fatteningDiet(slave);
				break;
			case Diet.CORRECTIVE: // normalizes weight towards 0
				correctiveDiet(slave);
				break;
			case Diet.MUSCLE: // Muscle Gain
				muscleBuildingDiet(slave);
				break;
			case Diet.SLIM: // Muscle Loss
				slimmingDiet(slave);
				break;
			case Diet.CUM:
				cumProductionDiet(slave);
				break;
			case Diet.FEMALE:
				femaleHormonesDiet(slave);
				break;
			case Diet.MALE:
				maleHormonesDiet(slave);
				break;
			case Diet.FUTA:
				futaHormonesDiet(slave);
				break;
			case Diet.CLEANSE: // chem reduce and health plus
				cleansingDiet(slave);
				break;
			case Diet.FERTILITY:
				fertilityDiet(slave);
				break;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function weightGainShared(slave) {
		if (slave.hormoneBalance > 30 && slave.geneMods.NCS !== 1) { // 'Expected' breast size based on weight for feminine-bodied slaves */
			growthGoal = Math.trunc((100 + (slave.weight + 100) * 5 + 2 * slave.lactationAdaptation) * (0.85 + slave.hormoneBalance / 400) * gigantomastiaMod);
			roll = 300;
			target = Math.trunc(Math.clamp(weightGain * 20 - (boobSize - growthGoal) / 5, 0, 270));
		} else { // For masculine and childish-bodied slaves
			growthGoal = ((slave.weight + 100) * 2 + slave.lactationAdaptation) * gigantomastiaMod;
			roll = 75;
			target = Math.trunc(Math.clamp(weightGain * 2 - (boobSize - growthGoal) / 20, 0, 68));
		}
		if (slave.geneMods.NCS === 1 || V.arcologies[0].FSSlimnessEnthusiastFoodLaw === 1) {
			roll *= 2;
		}
		if (random(1, roll) <= target) {
			if (random(1, 2) === 1) {
				r.push(`<span class="change positive">${His} 的胸部变大了。</span>`);
				slave.boobs += 100 / (1 + slave.geneMods.NCS);
			} else {
				r.push(`<span class="change positive">${His}的胸部稍微变大了。</span>`);
				slave.boobs += 50 / (1 + slave.geneMods.NCS);
			}
		}
		if (slave.hormoneBalance > 30) { // 'Expected' butt size based on weight for feminine-bodied slaves, scaled up by 1000
			growthGoal = Math.trunc((slave.weight + 100) * 25 * (0.9 + slave.hormoneBalance / 600) * (rearQuirk / 2 + 1));
			roll = 40000;
			target = Math.trunc(Math.clamp(weightGain * 1000 - (buttSize * 1000 - growthGoal) * 2, 0, 36000));
		} else { // For masculine and childish-bodied slaves, likewise scaled up
			growthGoal = Math.trunc((slave.weight + 100) * 12.5) * (rearQuirk / 2 + 1);
			roll = 80000;
			target = Math.trunc(Math.clamp(weightGain * 1000 - (buttSize * 1000 - growthGoal) * 4, 0, 72000));
		}
		if (slave.geneMods.NCS === 1 || V.arcologies[0].FSSlimnessEnthusiastFoodLaw === 1) {
			roll *= 2;
		}
		if (random(1, roll) <= target) {
			r.push(`<span class="change positive">${His}的臀部变大了一点。</span>`);
			slave.butt += 1;
		}
		if (slave.weight > 200) {
			r.push(`${He} 现在相当肥胖，所以 ${his} 的饮食<span class="noteworthy">已默认维持这一体重。</span>`);
			slave.diet = Diet.HEALTHY;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function geneticQuirkEffects(slave) {
		if (![Diet.MUSCLE, Diet.SLIM].includes(slave.diet)) {
			if (slave.geneticQuirks.mLoss === 2 && slave.muscles > -100) {
				if (V.geneticMappingUpgrade > 0) {
					r.push(`${His} 身体因 ${his} 强直性肌营养不良而<span class="lime">被动流失肌肉量</span>。`);
				}
				slave.muscles = Math.clamp(slave.muscles - 3, -100, 100);
			} else if (slave.geneticQuirks.mGain === 2 && slave.muscles < 100 && slave.weight >= -95) {
				if (V.geneticMappingUpgrade > 0) {
					r.push(`${His}身体因${his}肌强直性肥大而<span class="lime">被动地增长肌肉量</span>。`);
				}
				slave.muscles = Math.clamp(slave.muscles + 3, -100, 100);
			}
		}
		if (![Diet.FATTEN, Diet.RESTRICTED, Diet.SLIM].includes(slave.diet)) {
			if (slave.weightDirection === -1 && slave.weight > -100) {
				if (V.geneticMappingUpgrade > 0) {
					r.push(`${His}的身体因${his}而<span class="lime">剧烈燃烧脂肪</span>`);
					if (slave.geneticQuirks.wGain === 2 && slave.geneticQuirks.wLoss === 2) {
						r.push(`irregular leptin production.`);
					} else {
						r.push(`hypoleptinemia.`);
					}
				}
				slave.weight = Math.clamp(slave.weight - 3, -100, 200);
			} else if (slave.weightDirection === 1 && slave.geneticQuirks.wGain === 2 && slave.weight < 200) {
				if (V.geneticMappingUpgrade > 0) {
					r.push(`${His}的身体因${his}而<span class="lime">大量储存脂肪</span>`);
					if (slave.geneticQuirks.wGain === 2 && slave.geneticQuirks.wLoss === 2) {
						r.push(`irregular leptin production.`);
					} else {
						r.push(`hyperleptinemia.`);
					}
				}
				slave.weight = Math.clamp(slave.weight + 3, -100, 200);
			}
		}
		if (slave.geneMods.livestock === 1 && [Diet.FATTEN, Diet.RESTRICTED, Diet.SLIM, Diet.CORRECTIVE, Diet.MALE, Diet.FUTA].includes(slave.diet)) {
			r.push(`用于提高 ${his} 生产力的基因疗法有增重的副作用，而且由于它会使此过程中的减重变得复杂，倒不如说是 <class="lime">在把 ${him} 养肥以便批发。</span>`);
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @returns {string}
	 */
	function ejaculateDescription(slave) {
		if (slave.fetish === Fetish.MASOCHIST) {
			return `施虐情人的精液`;
		} else if (slave.fetish === Fetish.BOOBS) {
			return `来自漂亮奶牛的新鲜牛奶`;
		} else if (slave.fetish === Fetish.SUBMISSIVE) {
			return `强势伴侣的精液`;
		} else if (slave.fetish === Fetish.PREGNANCY) {
			if (slave.ovaries === 1 || slave.mpreg === 1) {
				return `${his}未来孩子父亲的精液`;
			} else {
				return `有朝一日生育孩子的关键。`;
			}
		} else if (slave.fetish === Fetish.SADIST) {
			return `刚被榨取过的受虐狂${he}的精液`;
		} else if (slave.fetish === Fetish.BUTTSLUT) {
			return `从${his}的屁股刚出来的阴茎的射精`;
		} else if (slave.fetish === Fetish.DOM) {
			return `意志薄弱的顺从者的精液`;
		} else if (slave.fetish === Fetish.HUMILIATION) {
			return `一个被公开使用过的妓女的射精`;
		} else {
			return `温柔情人的精液`;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function cumDiet(slave) {
		if (slave.devotion > 20) { // Diet effects for Devotion over 20 — For ALL cum diets
			if (slave.fetishStrength > 95 && slave.fetish === Fetish.CUMSLUT && slave.fetishKnown === 1) {
				r.push(`${He} <span class="devotion inc">经常在吮吸 ${his} 含精早餐时达到高潮。</span>`);
				slave.devotion += 1;
			} else if (slave.energy > 95 || (slave.fetish === Fetish.CUMSLUT && slave.fetishKnown === 1)) {
				r.push(`${He} <span class="devotion inc">享受</span> ${his}的饮食中含有大量精液这种反常之事。`);
				slave.devotion += 1;
			} else if (slave.fetish === Fetish.CUMSLUT) { // high energy obscures cumlust
				r.push(`${He} <span class="devotion inc">似乎很享受</span>每餐大量食用精液。${He}不可否认<span class="fetish gain">喜欢精液的味道</span>。`);
				slave.devotion += 1;
				slave.fetishKnown = 1;
			}
			if (slave.fetishStrength <= 95) {
				if (slave.fetish !== Fetish.CUMSLUT) {
					if (fetishChangeChance(slave) > random(0, 100)) {
						r.push(`在以精液为生之后，${he}开始认为这已成为生活中的<span class="fetish gain">正常部分</span>。`);
						fetishChange(slave, Fetish.CUMSLUT, 10);
					}
				}
			}
		} else { // For devotion under 20. This is for all cum diets EXCEPT restricted and fattening diets. See above for those effects
			if (slave.sexualFlaw !== SexualFlaw.CUMADDICT) {
				if (slave.fetish !== Fetish.CUMSLUT) {
					if (slave.diet !== Diet.FATTEN && slave.diet !== Diet.RESTRICTED) {
						if (slave.energy < 60) {
							if (slave.dietCum === 2) {
								r.push(`${His}的饮食基本上就是纯精液，辅以营养维生素。被迫依靠人类性液维持生存<span class="devotion dec">让${him}感到恶心。</span>`);
								slave.devotion -= 3;
							} else if (slave.dietCum === 1) {
								r.push(`${He}对${his}饮食中大量的精液感到<span class="devotion dec">恶心</span>。`);
								slave.devotion -= 2;
							}
							if (slave.weight > -100) {
								if (V.cockFeeder !== 1) {
									if (slave.dietCum === 2) {
										r.push(`${He} 难以咽下${his}恶心的食物；${he}体重下降了。`);
										slave.weight = Math.clamp(slave.weight - 5, -100, 200);
									} else if (slave.dietCum === 1) {
										if (random(1, 3) === 3) {
											r.push(`${He} 难以咽下${his}恶心的食物；${he}体重下降了。`);
											slave.weight = Math.clamp(slave.weight - 5, -100, 200);
											if (boobSize >= 200 * gigantomastiaMod && gigantomastiaMod < 3) {
												r.push(`<span class="change negative">${His}的胸部稍微变小了。</span>`);
												slave.boobs -= 50;
											} else if (buttSize > 1 && (slave.geneticQuirks.rearLipedema !== 2 || (slave.butt > 10 && random(1, 100) > 80))) {
												r.push(`<span class="change negative">${His} 的屁股小了一点。</span>`);
												slave.butt -= 1;
											}
										}
									}
								} else {
									r.push(`尽管${his}感到厌恶，深喉式阳具喂食器仍确保${he}吞下所有${his}食物。`);
								}
							}
						} else {
							if (slave.dietCum === 2) {
								if (slave.energy > 80) {
									r.push(`${He}变得如此性欲旺盛，以至于${he}<span class="libido inc">欣赏</span>${his}极端精液饮食的变态之处，尽管<span class="devotion dec">有时对${him}来说有点太过。</span>`);
									slave.devotion -= 1;
									slave.energy += 1;
								} else {
									r.push(`${His} 高性欲有助于 ${him} 假装 ${his} 以高精液为基础的饮食是`);
									r.push(ejaculateDescription(slave));
									r.push(`——帮助${him}把${his} <span class="devotion dec">难以下咽</span>的食物留在胃里。`);
									slave.devotion -= 1;
								}
							} else if (slave.dietCum === 1) {
								if (slave.energy > 80) {
									r.push(`${He}变得如此性欲旺盛，以至于${he}欣赏${his}精液饮食的变态之处，让${him}<span class="libido inc">光是吃它就感到燥热</span>。`);
									slave.energy += 2;
								} else {
									r.push(`${His}的高性欲帮助${him}假装${his}补充精液的饮食是`);
									r.push(ejaculateDescription(slave));
									r.push(`— 帮助${him}毫无怨言地咽下${his}的食物。`);
								}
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
	function cockFeeder(slave) {
		// Cockfeeder effects independent of diet type. There are other special cockfeeder effects for fattening and slimming cum diets above
		if (slave.sexualFlaw === SexualFlaw.HATESORAL) {
			if (weightGain === -1) {
				if (random(1, 100) > 80) {
					r.push(`只有在操作厨房里的阴茎状食物分配器后才能获得 ${his} 营养，这迫使 ${him} 将 <span class="flaw break">接受口交</span> 视为生活常态。`);
					slave.sexualFlaw = SexualFlaw.NONE;
				} else {
					r.push(`被迫只能通过在厨房操作阳具状食物分配器来获取${his}养分，<span class="devotion dec">这令${him},</span>极为愤怒，因为${he}讨厌口交。`);
					slave.devotion -= 4;
				}
			}
		} else if (slave.fetish === Fetish.CUMSLUT) {
			if (slave.fetishKnown === 0) {
				r.push(`被迫只能通过操作厨房里的阳具形食物分配器来获取${his}的食物，这揭示了某件事：<span class="fetish gain">${he}有口交癖！</span>`);
				slave.fetishKnown = 1;
			} else if (slave.fetishStrength <= 95 && slave.devotion > 20) {
				r.push(`被迫只能通过操作厨房里阴茎状的食物分配器来获得${his}的养分，这<span class="fetish inc">加深了${his}的口腔执念。</span>`);
				slave.fetishStrength += 5;
			}
		} else {
			if (weightGain === -1) {
				if (slave.devotion < -20) {
					r.push(`被迫只能通过在厨房操作阳具状食物分配器来获取${his}营养补给，<span class="devotion dec">令${him}感到恶心。</span>`);
					slave.devotion -= 2;
				} else if (fetishChangeChance(slave) > random(0, 100)) {
					r.push(`只有在操作厨房里的阳具状食物分配器之后才能获得${his}养分，这使得把阴茎吸到射精成为${his}生活中如此不可或缺的一部分，以至于${he}开始<span class="fetish gain">对精液产生恋物癖。</span>`);
					fetishChange(slave, Fetish.CUMSLUT, 10);
				}
			}
		}
		if (slave.sexualQuirk === SexualQuirk.GAGFUCK) {
			r.push(`${He} <span class="devotion inc">暗自享受</span>每天早上被${his}的早餐噎住。`);
			slave.devotion += 1;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function slaveFoodEffects(slave) {
		r.push(`${He}知道，每一餐液态奴隶食物${he}`);
		if (V.cockFeeder === 1) {
			r.push(`sucks down`);
		} else {
			r.push(`eats`);
		}
		r.push(`让${he}离开它后还能活下来的可能性越来越小，`);
		if (slave.devotion > 50) {
			r.push(`但${he}其实<span class="trust inc">感到某种安慰</span>，因为知道${he}永远都会是奴隶。`);
			slave.trust++;
		} else if (slave.devotion > 20) {
			r.push(`但自从${he}被奴役至彻底屈服以来，${he}便尽${his}所能不去想这件事。`);
		} else if (slave.devotion >= -20) {
			r.push(`尽管${he}已经尽了${his}最大努力不去想这件事，但有时还是会让${him}<span class="trust dec">哭着${himself}入睡。</span>`);
			slave.trust--;
		} else {
			r.push(`每当${he}想到这件事，这种认知就会让${him}充满<span class="trust dec">恐惧</span>和<span class="devotion dec">惊骇</span>。`);
			slave.trust--;
			slave.devotion--;
		}
	}
};
