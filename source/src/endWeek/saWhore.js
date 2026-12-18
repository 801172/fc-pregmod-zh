/**
 * @param {FC.ReportSlave} slave
 * @returns {string}
 */
App.SlaveAssignment.whore = function(slave) {
	let r = ` `;
	const {
		he, him, his, hers, himself, girl, He, His, loli
	} = getPronouns(slave);

	let beauty;
	let customers;
	let FuckResult;
	let cash;

	let cervixPump;

	let oralUse;
	let analUse;
	let vaginalUse;
	let mammaryUse;
	let penetrativeUse;

	const arcology = V.arcologies[0];
	const arcologyInfo = new App.Utils.Arcology(arcology);

	const incomeStats = gatherStatistics(slave);

	// Does the customer know slave is fertile? Either biometrics is active or slave has a preg fetish and will advertise this.
	const customerKnowsFertile = fertKnown(slave) &&
		isFertile(slave) &&
		slave.pregKnown === 0 &&
		(slave.collar === "preg biometrics" || slave.fetish === Fetish.PREGNANCY || slave.sexualFlaw === SexualFlaw.BREEDER);

	updateNonSlaveVariables(slave); // must be run before applyFSDecoration() or you will face NaNs
	if (slave.assignment === Job.BROTHEL || slave.assignment === Job.MADAM) {
		// By being at the end, every slave after the first will get a bonus. By moving it up, the first can enjoy it too. slaveJobValues() checks Edo Revivalist, so here we are.
		applyFSDecoration();
	}
	addCash(slave);
	sexCounts(slave);
	jobPreface(slave);
	bonusMultiplierText(slave);
	usageCountDescriptions(slave);
	if (V.seeAge === 1) {
		comingOfAge(slave);
	}
	mentalEffects(slave);
	physicalEffects(slave);
	slaveSkills(slave);
	if (V.showEWM === 1 || (V.favSeparateReport === 1 && V.favorites.includes(slave.ID))) {
		publicReactions(slave);
	}
	if (slave.sexualFlaw === SexualFlaw.NONE) {
		addFlaw(slave);
	}
	addCashText(slave);
	sexualSatiation(slave);
	if (V.showVignettes === 1) {
		assignmentVignette(slave);
	}
	pregnancy(slave);

	return r;

	/**
	 * @param {FC.SlaveState} slave
	 * */
	function gatherStatistics(slave) {
		/* Statistics gathering */
		const facility = (slave.assignment === Job.BROTHEL || slave.assignment === Job.MADAM) ? V.facility.brothel : undefined;
		return getSlaveStatisticData(slave, facility);
	}

	// I suspect this one will mostly be cut out in the overhauling
	/**
	 * @param {FC.SlaveState} slave
	 */
	function updateNonSlaveVariables(slave) {
		// FuckResult and FuckAmount setting
		beauty = slave.sexAmount;
		incomeStats.customers = beauty;
		if (App.EndWeek.saVars.effectiveWhoreClass[slave.ID] === 4) {
			customers = "extremely wealthy";
			FuckResult = Math.trunc(slave.sexQuality * App.EndWeek.saVars.whorePriceAdjustment.topClass);
		} else if (App.EndWeek.saVars.effectiveWhoreClass[slave.ID] === 3) {
			customers = "upper class";
			FuckResult = Math.trunc(slave.sexQuality * App.EndWeek.saVars.whorePriceAdjustment.upperClass);
		} else if (App.EndWeek.saVars.effectiveWhoreClass[slave.ID] === 2) {
			customers = "middle class";
			FuckResult = Math.trunc(slave.sexQuality * App.EndWeek.saVars.whorePriceAdjustment.middleClass);
		} else if (App.EndWeek.saVars.effectiveWhoreClass[slave.ID] === 1) {
			customers = "lower class";
			FuckResult = Math.trunc(slave.sexQuality * App.EndWeek.saVars.whorePriceAdjustment.lowerClass);
		} else {
			customers = "ERROR";
			FuckResult = 1;
			console.log("effectiveWhoreClass 出错，对象：" + slave.slaveName + ", expected 1-4, got: ", App.EndWeek.saVars.effectiveWhoreClass[slave.ID], "whoreClass:", slave.whoreClass, slave.assignment, slave);
		}
		// Minimum whore cost is 1, regardless of price scaling
		FuckResult = Math.max(FuckResult, 1);
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function jobPreface(slave) {
		if (slave.devotion > 95 || slave.energy > 95) {
			r += `enthusiastically sells`;
		} else if (slave.devotion > 50) {
			r += `willingly sells`;
		} else if (slave.devotion > 20) {
			r += `obediently sells`;
		} else if (slave.trust < -20) {
			r += `reluctantly sells`;
		} else {
			r += `is forced to sell`;
		}
		r += ` ${his} 身体。`;
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function bonusMultiplierText(slave) {
		if (V.brothel > 0) {
			if ((V.universalRulesFacilityWork === 1 && slave.assignment === Job.WHORE && V.brothelSpots > 0) || (slave.assignment === Job.BROTHEL)) {
				if (slave.assignment === Job.WHORE) {
					r += ` 由于${V.brothelName}里有多余的空间，${he}在那里出售${himself}。`;
					const maxBrothelBoost = Math.max(Math.trunc(100 * Math.pow(1.26, V.brothelBoost.eligible - 1)) * 50 * V.brothelBoost.eligible, 1); // Correcting prices in case benefits outgrow the cap
					if (maxBrothelBoost < App.EndWeek.saVars.slaveJobValues.brothel.boost) {
						FuckResult = Math.trunc(FuckResult * (1 + V.brothelBoost.eligible / 20) * maxBrothelBoost / App.EndWeek.saVars.slaveJobValues.brothel.boost);
					} else {
						FuckResult = Math.trunc(FuckResult * (1 + V.brothelBoost.eligible / 20));
					}
				}
				// ads
				if (V.brothelAdsSpending !== 0) {
					const adCats = App.Ads.Categories; // for brevity
					if (V.brothelAdsStacked === 1 && adCats.assetSize.classifySlave(slave) === 1) {
						r += ` ${His}丰满的身材符合${V.brothelName}的广告宣传，为${him}带来更多生意。`;
					} else if (V.brothelAdsStacked === -1 && adCats.assetSize.classifySlave(slave) === -1) {
						r += ` ${His}苗条的身材符合${V.brothelName}的广告宣传，为${him}带来更多生意。`;
					}
					if (V.brothelAdsPreg === 1 && adCats.preg.classifySlave(slave) === 1) {
						r += ` ${His}孕态的身形符合${V.brothelName}的广告宣传，让${him}获得更多关注。`;
					} else if (V.brothelAdsPreg === -1 && adCats.preg.classifySlave(slave) === -1) {
						r += ` ${His}平坦的腹部符合${V.brothelName}的广告宣传，让${him}获得更多关注。`;
					}
					if (V.brothelAdsModded === 1 && adCats.mods.classifySlave(slave) === 1) {
						r += ` 像${hers}这样的身体艺术是一大吸引力。`;
					} else if (V.brothelAdsModded === -1 && adCats.mods.classifySlave(slave) === -1) {
						r += `像${hers}这样非常干净的身体是一大吸引力。`;
					}
					if (V.brothelAdsImplanted === 1 && adCats.assetOrigin.classifySlave(slave) === 1) {
						r += `许多市民来到 ${V.brothelName}，想要租用像 ${him} 这样的塑料妓女。`;
					} else if (V.brothelAdsImplanted === -1 && adCats.assetOrigin.classifySlave(slave) === -1) {
						r += ` 许多市民来到 ${V.brothelName}，想和像 ${him} 这样的天然 ${girl} 玩玩。`;
					}
					if (V.brothelAdsOld === 1 && adCats.age.classifySlave(slave) === 1) {
						r += ` ${He}非常适合${V.brothelName}，其招牌是成熟奴隶。`;
					} else if (V.brothelAdsOld === -1 && adCats.age.classifySlave(slave) === -1) {
						r += ` ${He}非常适合${V.brothelName}，其招牌是年轻奴隶。`;
					} else if (V.brothelAdsOld === -2 && adCats.age.classifySlave(slave) === -2) {
						r += ` ${He}非常适合${V.brothelName}，其招牌是青少年奴隶。`;
					} else if (V.brothelAdsOld === -3 && adCats.age.classifySlave(slave) === -3) {
						r += ` ${He}非常适合${V.brothelName}，其招牌是${loli}奴隶。`;
					}
					if (V.brothelAdsXX === 1 && adCats.genitalia.classifySlave(slave) === 1) {
						r += ` 几乎所有来到${V.brothelName}的人都在寻找一个像${him}一样的${girl}来性交。`;
					} else if (V.brothelAdsXX === -1 && adCats.genitalia.classifySlave(slave) === -1) {
						r += ` 几乎每个来找 ${V.brothelName} 的人都想猛干一个被肛交时会高潮的 ${girl}。`;
					}
				}
				if (V.MadamID !== 0) {
					const madam = S.Madam;
					const madamPronouns = getPronouns(madam);
					const madamBonus = App.EndWeek.saVars.madamBonus;
					if (madamBonus > 0) {
						if (slave.assignment === Job.WHORE) {
							r += ` Working`;
						} else {
							r += ` Living and working`;
						}
						r += ` 离开妓院后，${he}落入${SlaveFullName(madam)}的`;
						if (madamBonus < 0.1) {
							r += `completely inept`;
						} else if (madamBonus < 0.2) {
							r += `unskilled`;
						} else if (madamBonus < 0.3) {
							r += `skillful`;
						} else {
							r += `masterful`;
						}
						r += ` leadership.`;
						if (madam.dick > 2 && canAchieveErection(madam)) {
							if (slave.devotion <= 20) {
								r += `当${he}未能达到标准时，Madam会强奸${him}。`;
							} else {
								r += ` 当 ${he} 表现出色、需要疼爱时，夫人会用 ${madamPronouns.his} 的鸡巴奖励 ${him}。`;
							}
						}
						if (!canHear(slave)) {
							r += ` 不幸的是，${his}听不见，浪费了${madam.slaveName}的大部分建议。`;
						}
						if (V.MadamIgnoresFlaws !== 1) {
							if (!App.Data.misc.paraphiliaList.includes(slave.sexualFlaw) && slave.sexualFlaw !== SexualFlaw.NONE && jsRandom(1, 100) > 90) {
								r += ` ${SlaveFullName(madam)} 设法<span class="flaw break">消除</span>了${slave.slaveName}个${his}的性方面的缺陷。`;
								slave.sexualFlaw = SexualFlaw.NONE;
							} else if (slave.behavioralFlaw !== BehavioralFlaw.NONE && jsRandom(1, 100) > 90) {
								r += ` ${SlaveFullName(madam)} 设法<span class="flaw break">消除</span>了${slave.slaveName}个${his}的缺陷。`;
								slave.behavioralFlaw = BehavioralFlaw.NONE;
							}
						}
					}
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function usageCountDescriptions(slave) {
		r += ` ${His} appearance`;
		if (App.EndWeek.saVars.maxWhoreClass[slave.ID] > App.EndWeek.saVars.effectiveWhoreClass[slave.ID]) {
			let customers2;
			if (App.EndWeek.saVars.maxWhoreClass[slave.ID] === 4) {
				customers2 = "extremely wealthy";
			} else if (App.EndWeek.saVars.maxWhoreClass[slave.ID] === 3) {
				customers2 = "upper class";
			} else if (App.EndWeek.saVars.maxWhoreClass[slave.ID] === 2) {
				customers2 = "middle class";
			} else {
				customers2 = "ERROR";
			}
			r += `可以吸引${customers2}，但他们已经有大量的其他奴隶可供强奸，所以${he} `;
		}
		r += ` 吸引了${beauty}${customers}名公众成员（每天${Math.trunc(beauty / 7)}）`;
		if (App.EndWeek.saVars.maxWhoreClass[slave.ID] > App.EndWeek.saVars.effectiveWhoreClass[slave.ID]) {
			r += ` instead`;
		}
		if (beauty > 160) {
			r += `, so many that `;
			if (canDoVaginal(slave) && canDoAnal(slave)) {
				r += `${his}的每个洞都`;
			} else if (canDoVaginal(slave) || canDoAnal(slave)) {
				r += `${his}每一个可用的洞都被`;
			} else {
				r += `${his}的嘴以及任何能塞进阴茎的地方都`;
			}
			r += ` 经常被多个阴茎填充`;
		} else if (beauty > 140) {
			r += `, so many that ${he} spent much of ${his} time getting gangbanged`;
		} else if (beauty > 120) {
			r += `, so many that customers often `;
			if (canDoAnal(slave) || canDoVaginal(slave)) {
				r += `spitroasted`;
			} else {
				r += `double-teamed`;
			}
			r += ` the slut`;
		} else if (beauty > 100) {
			r += `，数量多到${he}经常同时与多名顾客发生性关系`;
		} else if (beauty > 70) {
			r += `，数量多到${he}偶尔会同时与多名顾客发生性关系`;
		}
		const pMod = App.SlaveAssignment.PartTime.efficiencyModifier(slave);
		if (pMod < 1) {
			const loss = Math.ceil((beauty / pMod) * (1 - pMod));
			r += `. 由于${his}的兼职工作，${he}提供的${loss}比${he}平时要少`;
		}
		r += `. 他们平均支付了 ${cashFormat(FuckResult)}`;
		r += `.`;
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function comingOfAge(slave) {
		if (slave.physicalAge === V.minimumSlaveAge && slave.physicalAge === V.fertilityAge && canGetPregnant(slave, !fertKnown(slave)) && (arcologyInfo.fsActive('FSRepopulationFocus') || arcologyInfo.fsActive('FSGenderFundamentalist')) && !arcologyInfo.fsActive('FSRestart')) {
			if (slave.birthWeek === 0) {
				r += ` ${He} 这周刚满 ${V.minimumSlaveAge} 岁，使 ${him} 的人气和价格都大幅提升。${He} 也预计很快会具备生育能力，随着顾客争相占有 ${his} 新鲜的子宫，这会给 ${him} 带来额外提升。`;
			} else if (slave.birthWeek < 4) {
				r += ` 这仍然是合法付费与 ${him} 发生性关系的第一个月，使 ${him} 的人气和价格都得到提升。${He} 本月也被预计会具备生育能力，而 ${his} 的子宫仍未被占用，这给 ${him} 带来了额外提升。`;
			}
		} else if (slave.physicalAge === V.minimumSlaveAge) {
			if (slave.birthWeek === 0) {
				r += ` ${He} 这周刚满 ${V.minimumSlaveAge} 岁，这让 ${him} 的人气和价格都大幅提升。`;
			} else if (slave.birthWeek < 4) {
				r += `这仍然是允许支付以与 ${him} 发生性关系的第一个月，使 ${him} 的受欢迎程度和价格都得到了提升。`;
			}
		} else if (slave.physicalAge === V.fertilityAge && canGetPregnant(slave, !fertKnown(slave)) && (arcologyInfo.fsActive('FSRepopulationFocus') || arcologyInfo.fsActive('FSGenderFundamentalist'))) {
			if (slave.birthWeek === 0) {
				r += `预计${He}很快便会具备生育能力，市民们争相要占有${his}新鲜的子宫，这令${him}的人气与价格都大增。`;
			} else if (slave.birthWeek < 4) {
				r += `这仍是预计 ${he} 会变得可受孕的第一个月，而 ${his} 的子宫仍未被占用，使 ${him} 的人气和价格都得到提升。`;
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function mentalEffects(slave) {
		if (slave.behavioralQuirk === BehavioralQuirk.SINFUL) {
			r += ` ${slave.slaveName} <span class="devotion inc">暗自享受</span> ${him} 出卖 ${his} 身体是多么罪恶和堕落。`;
			slave.devotion += 1;
		} else if (slave.behavioralQuirk === BehavioralQuirk.CUTTING) {
			r += ` ${slave.slaveName} <span class="devotion inc">公开享受</span> 妓女直接、坦率的语言，并以尖锐的评论取悦顾客，即使他们在与 ${him} 交配时也是如此。`;
			slave.devotion += 1;
		}
		if (slave.sexualQuirk === SexualQuirk.CARING) {
			r += ` ${slave.slaveName} 认为 ${his} 的角色是帮助人们满足性需求，而 ${he} <span class="trust inc">相信 ${his} 在社会中</span>的地位非常重要。`;
			slave.trust += 1;
		}
		if (slave.assignment === window.Job.BROTHEL && slave.devotion > 50) {
			r += ` 离你如此遥远，<span class="mediumorchid">削弱了${his}对你的强烈忠诚。</span>`;
		}
	}

	/**
	 * @param {FC.ReportSlave} slave
	 */
	function physicalEffects(slave) {
		let injury = 0;

		if (slave.health.illness > 0 || slave.health.tired > 60) {
			r += ` ${He}是<span class="health dec">`;
			if (slave.health.illness === 1) {
				r += ` 感觉身体不适`;
			} else if (slave.health.illness === 2) {
				r += ` somewhat ill`;
			} else if (slave.health.illness === 3) {
				r += ` sick`;
			} else if (slave.health.illness === 4) {
				r += ` very sick`;
			} else if (slave.health.illness === 5) {
				r += ` terribly ill`;
			}
			if (slave.health.illness > 0 && slave.health.tired > 60) {
				r += ` and`;
			}
			if (slave.health.tired > 90) {
				r += ` exhausted`;
			} else if (slave.health.tired > 60) {
				r += ` fatigued`;
			}
			r += `，</span>削弱了${his}吸引和取悦顾客的能力。`;
		}
		if (slave.assignment === Job.BROTHEL) {
			if (slaveResting(slave)) {
				r += ` ${He}减少了${V.brothelName}的工作时间，以<span class="health inc">弥补${his}休息不足。</span>`;
			} else if (slave.health.tired + 15 >= 90 && !willWorkToDeath(slave)) {
				r += ` ${He}因${his}精疲力竭而试图拒绝客人，但几乎无法阻止，也无法阻止由此产生的 `;
				if (V.MadamID !== 0) {
					r += `<span class="trust dec">严厉惩罚</span>，由${S.Madam.slaveName}执行。${His} <span class="devotion dec">情绪爆发</span>在你警觉的老鸨监控下得到了遏制，顾客始终无从察觉，同时${him}仍能保持工作效率。`;
				} else {
					r += `<span class="trust dec">严厉惩罚。</span> ${He} <span class="devotion dec">故意消极怠工</span>，选择${his}整体健康而置后果于不顾，<span class="reputation dec">激怒顾客并损害该场所的形象。</span>`;
					repX(forceNeg(50), "disobedience", slave);
				}
				slave.devotion -= 10;
				slave.trust -= 5;
			} else {
				r += ` 要成为一个有生产力的妓女需要努力，而 ${he} 结束了 ${his} 的动作，变得 <span class="health dec"> 想要睡觉。</span>`;
			}
			tired(slave);
		} else if (slave.assignment === Job.WHORE) {
			if (slaveResting(slave)) {
				r += ` ${He}减少了从事${his}买卖的时间，以<span class="health inc">弥补${his}休息不足。</span>`;
			} else if (slave.health.tired + 15 >= 90 && !willWorkToDeath(slave)) {
				r += ` ${He}试图拒绝卖淫，因为${his}的疲惫，但几乎无法避免它或由此带来的`;
				if (V.brothel > 0 && V.universalRulesFacilityWork === 1 && V.brothelSpots > 0 && V.MadamID !== 0) {
					r += `<span class="trust dec">严厉惩罚</span>，由${S.Madam.slaveName}执行。${His} <span class="devotion dec">情绪爆发</span>被你警觉的老鸨制止，使顾客始终无从察觉，并让${him}保持高效。`;
				} else {
					r += `<span class="trust dec">严厉惩罚。</span> ${He} <span class="devotion dec">故意表现不佳，</span>选择${his}整体健康而非后果，<span class="reputation dec">大闹一场并损害了你手下妓女的形象。</span>`;
					repX(forceNeg(100), "disobedience", slave);
				}
				slave.devotion -= 10;
				slave.trust -= 5;
			} else {
				r += ` 要做一名高效的妓女需要付出努力，${he} 结束 ${his} 的工作班次后<span class="health dec">渴望入睡。</span>`;
			}
			tired(slave);
		}

		if (slave.assignment !== window.Job.BROTHEL) {
			if (slave.curatives > 0 || slave.inflationType === InflationLiquid.CURATIVE) {
				r += ` The drugs `;
				if (slave.inflationType === InflationLiquid.CURATIVE) {
					r += `${he}怀在${his}腹中`;
				} else {
					r += `${he}'s on`;
				}
				r += ` 保护 ${him} 免受卖淫的损耗。`;
			} else if (slave.health.condition < -50) {
				r += ` 在状况极差时卖淫的压力对${him}来说<span class="health dec">非常难以承受。</span>`;
				healthDamage(slave, 13);
				injury = 1;
			} else if (slave.health.condition < -20 && jsRandom(1, 100) > 50) {
				r += ` 在身体状况不佳时卖淫的压力 <span class="health dec">对 ${him} 来说很沉重。</span>`;
				healthDamage(slave, 10);
				injury = 1;
			} else {
				let canA = canDoAnal(slave) ? 1 : 0;
				let canV = canDoVaginal(slave) ? 1 : 0;
				let canP = canPenetrate(slave) && penetrativeSocialUse(slave) >= 40 ? 1 : 0;
				let skillTarget = 100 +
					(
						(slave.skill.anal - 100) * canA * [0, 6, 4, 3][canA + canV + canP] + // 100 -> 0, 600, 400, 300
						(slave.skill.vaginal - 100) * canV * [0, 6, 4, 3][canA + canV + canP] + // 100 -> 0, 600, 400, 300
						(slave.skill.penetrative - 100) * canP * [0, 6, 4, 3][canA + canV + canP] + // 100 -> 0, 600, 400, 300
						(slave.skill.oral - 100) * [12, 6, 4, 3][canA + canV + canP] // 100 -> 1200, 600, 400, 300
					) / 12 * .9;
				// Complicated, I know - but it should automatically account for what acts are possible to scale the injury risk smoothly between 90% when totally unskilled
				// and 0% when perfectly skilled in the relevant method or methods.

				if (jsRandom(1, 100) > skillTarget) {
					healthDamage(slave, 10 - 7 * canA * (canV | canP));		// Any limitations means an injury inflicts the harsher 10 instead of 3
					injury = 1;
				}

				if (canA + canV + canP < 2){
					if (slave.vagina < 0) {
						if (!injury) {
							r += ` ${He}是个如此专业的妓女，以至于${he}能够应对作为${SlaveTitle(slave)}妓女的压力。`;
						} else {
							r += ` 作为一名 ${SlaveTitle(slave)} 妓女，其压力 <span class="health dec">对 ${him} 来说很沉重。</span>`;
						}
					} else if (canA) {
						if (!injury) {
							r += `${He}的性能力如此之强，以至于${he}能够承受只能进行肛交和口交所带来的压力。`;
						} else {
							r += ` 被限制只能进行肛交和口交的压力对${him}来说<span class="health dec">很难承受。</span>`;
						}
					} else if (canV) {
						if (!injury) {
							r += `${He}的性能力如此之强，以至于${he}能够承受只能进行阴道和口交所带来的压力。`;
						} else {
							r += ` 被限制在阴道和口腔的 stress 对 ${him} 来说 <span class="health dec"> 很困难。</span>`;
						}
					} else if (canP) {
						if (!injury) {
							r += `${He}的性能力如此之强，以至于${he}能够承受只能进行插入式和口交所带来的压力。`;
						} else {
							r += ` 被限制只能进行插入式性交和口交的压力对${him}来说<span class="health dec">很难承受。</span>`;
						}
					} else if (canA + canV + canP === 0) {
						if (!injury) {
							r += `${He}的性能力如此之强，以至于${he}能够承受只能进行口交所带来的压力。`;
						} else {
							r += ` 被限制只能口交的压力 <span class="health dec">对 ${him} 来说很沉重。</span>`;
						}
					}
				}
			}
			if (injury === 1) {
				let injuryChance;
				if (canDoAnal(slave)) {
					injuryChance = jsRandom(1, 100);
				} else {
					injuryChance = jsRandom(1, 80);
				}
				if (injuryChance > 80) {
					slave.minorInjury = "sore ass";
					r += `与一个粗心的顾客进行粗暴的肛交，让${him}留下了<span class="health dec">${slave.minorInjury}。</span>`;
					r += minorInjuryResponse(slave);
				} else if (injuryChance > 60) {
					slave.minorInjury = "black eye";
					r += ` 一名暴力的顾客给 ${him} 留下了 <span class="health dec">${slave.minorInjury}。</span>`;
					r += minorInjuryResponse(slave);
				} else if (injuryChance > 40) {
					slave.minorInjury = "split lip";
					r += ` 一名施虐的顾客给 ${him} 留下了 <span class="health dec">${slave.minorInjury}。</span>`;
					r += minorInjuryResponse(slave);
				} else if (injuryChance > 20) {
					slave.minorInjury = "bad bruise";
					r += ` 一名粗鲁的顾客给 ${him} 留下了 <span class="health dec">${slave.minorInjury}。</span>`;
					r += minorInjuryResponse(slave);
				} else {
					slave.minorInjury = "sore muscle";
					r += ` 持续不断的性爱劳作让 ${him} 落得一个 <span class="health dec">${slave.minorInjury}。</span>`;
				}
			}
		}

		if (canDoVaginal(slave)) {
			if (slave.vagina === 0) {
				if (slave.aphrodisiacs > 1 || slave.inflationType === InflationLiquid.APHRO) {
					r += ` ${His}的初夜被卖给出价最高者，赚得${cashFormat(beauty * 10)}。${He}体内满是催情药，以至于${he} <span class="devotion inc">很享受这次经历。</span> <span class="virginity loss">${His}的小穴如今已被开苞。</span>`;
					slave.devotion += 4;
					slave.vagina = 1;
				} else if (slave.devotion > 20) {
					r += ` ${His}的初夜被卖给出价最高者，赚得${cashFormat(beauty * 10)}。以这种方式失去${his}的童贞，<span class="devotion inc">确认了${his}对你的臣服。</span> <span class="virginity loss">${His}的小穴如今已被彻底开发。</span>`;
					slave.devotion += 4;
					slave.vagina = 1;
				} else {
					r += ` ${His}的初夜被卖给出价最高者，赚得${cashFormat(beauty * 10)}。${He}试图反抗，而因被强奸而失去${his}的童贞，使得${him} <span class="devotion dec">憎恨</span>并<span class="trust dec">畏惧</span>你至极。<span class="virginity loss">${His}的小穴如今已被彻底开发。</span>`;
					slave.devotion -= 10;
					slave.trust -= 10;
					slave.vagina = 1;
				}
			} else if (V.seeStretching === 1 && slave.vagina < 3) {
				if (jsRandom(1, 100) > ((110 - vaginalUse) + (slave.vagina * 10) + (slave.skill.vaginal / 3))) {
					r += ` <span class="change positive">${His} 的 pussy 因为高强度使用而变得松软。</span>`;
					slave.vagina += 1;
				}
			}
		}

		if (canDoAnal(slave)) {
			if (slave.anus === 0) {
				if (slave.aphrodisiacs > 1 || slave.inflationType === InflationLiquid.APHRO) {
					r += ` ${His}紧致的小肛门被卖给出价最高者，赚得${cashFormat(beauty * 5)}。${He}体内满是催情药，以至于${he} <span class="devotion inc">很享受这次经历。</span> ${His}的新鲜屁眼被操了整整一周，到最后<span class="virginity loss">${he}都坐不下了。</span>`;
					slave.devotion += 4;
					slave.anus = 2;
				} else if (slave.devotion > 20) {
					r += ` ${His}紧致的小肛门被卖给出价最高者，赚得${cashFormat(beauty * 5)}。痛苦与屈辱<span class="devotion inc">确认了${his}对你的臣服。</span> ${His}的新鲜屁眼被操了整整一周，到最后<span class="virginity loss">${he}都坐不下了。</span>`;
					slave.devotion += 4;
					slave.anus = 2;
				} else {
					r += ` ${His}紧致的小肛门被卖给出价最高的人，赚取了${cashFormat(beauty * 5)}。痛苦与屈辱增加了${his}对你的<span class="devotion dec">仇恨</span>和<span class="trust dec">恐惧</span>。${His}鲜嫩的屁眼被操了一整周，到最后<span class="virginity loss">${he}都坐不下去了。</span>`;
					slave.devotion -= 5;
					slave.trust -= 5;
					slave.anus = 2;
				}
			} else if (V.seeStretching === 1 && slave.anus < 3) {
				if (slave.vagina < 0) {
					if (jsRandom(1, 100) > ((100 - analUse) + (slave.anus * 10) + (slave.skill.anal / 6))) {
						r += `<span class="change positive">${His}这个混蛋经常被使用来代替阴道，因此变得松弛了。</span>`;
						slave.anus += 1;
					}
				} else if (!canDoVaginal(slave)) {
					if (jsRandom(1, 100) > ((100 - analUse) + (slave.anus * 10) + (slave.skill.anal / 6))) {
						r += ` <span class="change positive">${His} 老子经常代替 ${his} 的保护 pussy 使用，导致松弛。</span>`;
						slave.anus += 1;
					}
				} else {
					if (jsRandom(1, 100) > ((110 - analUse) + (slave.anus * 10) + (slave.skill.anal / 6))) {
						r += ` <span class="change positive">${His}的屁眼因频繁使用而变得松弛。</span>`;
						slave.anus += 1;
					}
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function slaveSkills(slave) {
		let learnsProfSkills = true;
		let learnsSexSkills = true;
		let skillIncrease;
		if (slave.aphrodisiacs > 1 || slave.inflationType === InflationLiquid.APHRO) {
			r += ` 催情鸡尾酒让${him}欲火焚身到极点，以至于不管${his}的个人感受如何，${he}<span class="devotion inc">整周都在和客人寻欢作乐。</span> 在${his}药力迷乱的状态下，${he}记不清楚，学不到性技巧。`;
			slave.devotion += 4;
			learnsProfSkills = false;
			learnsSexSkills = false;
		} else if (slave.fetish === Fetish.MINDBROKEN) {
			r += ` ${He} 毫无抗拒地服务客户，但 ${his} 空洞的头脑记不住 ${he} 所经历的任何事。`;
			learnsProfSkills = false;
			learnsSexSkills = false;
		} else if (slave.devotion <= 20 && slave.energy <= 95) {
			if (slave.trust >= -20) {
				r += ` ${He}试图拒绝被卖作妓女，于是${he}被迫去招待客人。${He}不情愿地学会了这门差事，并在一周的强暴中失去了一些${himself}，但记得足够清楚，知道<span class="devotion dec">你是罪魁祸首，</span>而且<span class="trust dec">必要时可以强迫${him}。</span>`;
				slave.devotion -= 5;
				slave.trust -= 5;
			} else {
				r += ` ${He}表现得并不热情，学到的内容也少于一个愿意的妓女，但性卖淫的习惯<span class="devotion inc">逐渐削弱了${his}的意志。</span>`;
				slave.devotion += 4;
			}
		}

		if (!canWalk(slave)) {
			if ((V.universalRulesFacilityWork === 1 && slave.assignment === Job.WHORE && V.brothelSpots > 0) || (slave.assignment === Job.BROTHEL)) {
				r += ` 由于${he}无法行走，${he}把所有${his}时间都花在${V.brothelName}里${his}自己的房间里。客人进来，操${him}，然后离开。`;
			} else {
				r += ` 由于${he}无法行走，${he}被安排成让顾客可以使用${him}、付款，然后继续赶路。`;
			}
		}

		if (App.Data.Careers.General.whore.includes(slave.career)) {
			r += ` ${He}在${he}成为奴隶之前，从${his}的生活中获得了性工作经验，使${him}更有效。`;
		} else if (slave.skill.whore >= Constant.MASTERED_XP) {
			r += ` ${He}因为你工作而积累了妓女经验，使${him}更有效。`;
		}

		if (slave.skill.whoring >= 100) {
			r += ` 作为技艺高超的妓女，${he}赚得更多。`;
		} else if (slave.skill.whoring > 60) {
			r += ` 作为一名资深妓女，${he}能从客人身上赚到更多钱。`;
		} else if (slave.skill.whoring > 30) {
			r += ` 作为一名熟练的妓女，${he}能从顾客那里多赚一点钱。`;
		}

		if (learnsProfSkills === true) {
			if (slave.skill.whoring < 100) {
				skillIncrease = 7 + Math.floor(slave.devotion / 30) + Math.floor((slave.intelligence + slave.intelligenceImplant) / 32);
				if (skillIncrease > 0) {
					slave.skill.whoring += skillIncrease;
					r += ` ${He} <span class="skill inc">作为妓女获得经验，</span>并更擅长 `;
					if (slave.skill.whoring <= 30) {
						r += `basic street smarts.`;
					} else if (slave.skill.whoring <= 60) {
						r += `引导客户转向更有利可图的性行为。`;
					} else {
						r += `从嫖客身上榨干每一分钱。`;
					}
				}
			}
			if (!App.Data.Careers.General.whore.includes(slave.career) && slave.skill.whore < Constant.MASTERED_XP) {
				let maxSkillIncrease = 3 + Math.floor(slave.devotion / 15) + Math.ceil((slave.intelligence + slave.intelligenceImplant) / 15);
				if (maxSkillIncrease >= 1) {
					slave.skill.whore += jsRandom(1, maxSkillIncrease);
				}
			}
			if (slave.skill.entertainment < 50 && App.EndWeek.saVars.effectiveWhoreClass[slave.ID] > 2) {
				skillIncrease = 1 + Math.floor(slave.devotion / 45) + Math.floor((slave.intelligence + slave.intelligenceImplant) / 64);
				if (skillIncrease > 0) {
					slave.skill.entertainment += skillIncrease;
					r += ` ${He} 学会了一点如何更好地 <span class="skill inc">招待</span> ${his} 上流客户。`;
				}
			}
		}

		if ((slave.skill.oral >= 100) && ((slave.skill.anal >= 100) || !canDoAnal(slave)) && ((slave.skill.vaginal >= 100) || !canDoVaginal(slave)) && (slave.skill.penetrative >= 100 || penetrativeSocialUse(slave) <= 0)) {
			learnsSexSkills = false;
			r += ` ${He}是一位<span class="skill">性爱大师</span> `;
			if (canDoVaginal(slave)) {
				r += `whose`;
			} else {
				r += `and despite `;
				if (slave.vagina < 0) {
					r += `${his} lack of a`;
				} else {
					r += `${his}的难以接近`;
				}
				r += ` front hole, ${his}`;
			}
			r += ` 身体能索要 <span class="cash inc">高价。</span> 当 ${he} 不 `;
			if (canDoVaginal(slave) && jsRandom(1, 4) === 1) {
				r += `用${his}取悦富人 `;
				if (slave.prestige > 1 || slave.porn.prestige > 2) {
					r += `prestigious`;
				} else {
					r += `popular`;
				}
				r += ` pussy,`;
			} else if (adjustedPenSkill(slave, true) >= 100 && canPenetrate(slave) && jsRandom(1, 3) === 1) {
				r += `plunging ${his} `;
				if (slave.prestige > 1 || slave.porn.prestige > 2) {
					r += `coveted`;
				} else {
					r += `renowned`;
				}
				r += ` 把鸡插入某个富裕的洞中，`;
			} else if (beauty > 70 && jsRandom(1, 3) === 1) {
				r += `getting gangbanged,`;
			} else if (jsRandom(1, 2) === 1) {
				r += `进行${his}的其中一项 `;
				if (slave.prestige > 1 || slave.porn.prestige > 2) {
					r += `famous`;
				} else {
					r += `top-tier`;
				}
				r += ` blowjobs,`;
			} else if (canDoAnal(slave)) {
				r += ` 出售 ${his} 的访问权`;
				if (slave.prestige > 1 || slave.porn.prestige > 2) {
					r += `legendary`;
				} else {
					r += `notorious`;
				}
				r += ` anus,`;
			} else {
				r += ` 用${his}胸部取悦大众，`;
			}
			r += ` ${he} 从事社交聚会和上流社会方面的工作。`;
		}

		if (learnsSexSkills) {
			const weakSkills = [];
			let skillIncreaseText = '';
			let sexSkillBase = 2 + Math.floor(slave.devotion / 30) + Math.floor((slave.intelligence + slave.intelligenceImplant) / 32);
			if (oralUse && slave.skill.oral < 100) {
				skillIncrease = sexSkillBase + V.oralUseWeight;
				if (skillIncrease > 0) {
					skillIncreaseText += ` ${slaveSkillIncrease('oral', slave, skillIncrease)}`;
					weakSkills.push("oral");
				}
			}
			if (vaginalUse && slave.skill.vaginal < 100) {
				skillIncrease = sexSkillBase + V.vaginalUseWeight;
				if (skillIncrease > 0) {
					skillIncreaseText += ` ${slaveSkillIncrease('vaginal', slave, skillIncrease)}`;
					weakSkills.push("vaginal");
				}
			}
			if (analUse && slave.skill.anal < 100) {
				skillIncrease = sexSkillBase + V.analUseWeight;
				if (skillIncrease > 0) {
					skillIncreaseText += ` ${slaveSkillIncrease('anal', slave, skillIncrease)}`;
					weakSkills.push("anal");
				}
			}
			if (penetrativeUse && slave.skill.penetrative < 100) {
				skillIncrease = sexSkillBase + V.penetrativeUseWeight;
				if (skillIncrease > 0) {
					skillIncreaseText += ` ${slaveSkillIncrease('penetrative', slave, skillIncrease)}`;
					weakSkills.push("penetrative");
				}
			}
			if (weakSkills.length > 0) {
				r += ` ${His} <span class="skill inc">${toSentence(weakSkills)}技能得到提升，</span>符合顾客的需求`;
				if (!canDoVaginal(slave) || !canDoAnal(slave)) {
					r += `，以及${him}可以做到什么`;
				}
				r += `.`;
				r += skillIncreaseText;
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function publicReactions(slave) {
		if ((slave.rules.release.masturbation === 0 && !App.Utils.hasFamilySex(slave) && slave.rules.release.slaves === 0) && slave.rules.reward !== "orgasm") {
			r += `${He}是个更好的妓女，因为卖淫是${his}主要的性释放方式。`;
		}

		if (totalRelatives(slave) > 0) {
			let children = getSlaves().filter((s) => areRelated(slave, s) && (s.assignment === slave.assignment));
			if (children.size > 1) {
				r += ` 由于 ${his} 名亲属 ${toSentence(children.map(s => s.slaveName))} 也在出卖自己，${he} 通过与她们一起工作赚取额外的 ¤。`;
			} else if (children.size > 0) {
				const child0 = children.atIndex(0).value;
				const relativePronouns = getPronouns(child0);
				r += ` 由于 ${his} ${relativeTerm(slave, child0)}，${child0.slaveName}，也在出售 ${relativePronouns.objectReflexive}，${he} 通过与 ${relativePronouns.object} 一起工作赚取额外的 ¤。`;
			}
			if (children.size > 0) {
				if (arcology.FSEgyptianRevivalist > 20) {
					r += `顾客们对于能够像古埃及人那样参与乱伦性行为非常热衷。`;
				} else if (arcology.FSEgyptianRevivalistIncestPolicy === 1) {
					r += ` 顾客们对能够参与乱伦性行为非常热衷。`;
				}
			}
		}
		if (slave.relationship > 0) {
			const partner = getSlave(slave.relationshipTarget);
			if (partner && slave.assignment === partner.assignment) {
				r += ` ${His} ${relationshipTerm(slave)} ${partner.slaveName}也在接客，所以${he}赚得稍多一点。`;
			}
		} else if (slave.relationship === -1) {
			r += ` ${He} 依靠市民想要 fuck ${him} 的欲望来获得情感支持，使 ${him} 成为一个优秀但偶尔令人不安的妓女。`;
		}
		if (slave.rivalry !== 0) {
			const rival = getSlave(slave.rivalryTarget);
			if (rival && slave.assignment === rival.assignment) {
				r += ` ${He}因与${rival.slaveName}争吵而少赚了一点¤。`;
			}
		}

		if (slave.minorInjury !== 0) {
			r += ` 由于${his}受了轻伤，${He}吸引的人变少了。`;
		}

		if ((slave.hears === -1 && slave.earwear !== "hearing aids") || (slave.hears === 0 && slave.earwear === "muffling ear plugs") || (slave.hears === -2)) {
			r += ` ${His}听力有问题，导致${him}常常察觉不到${he}被人挑走，从而错失伴侣。`;
		}

		if (canTalk(slave)) {
			if (arcologyInfo.fsActive('FSSlaveProfessionalism') && slave.accent > 1) {
				r += ` ${His}对当地语言的蹩脚使用赶走了潜在顾客。`;
			} else if (slave.voice > 2) {
				if (slave.voiceImplant > 0) {
					r += ` ${His}尖细的荡妇嗓音让${him}更容易引诱潜在顾客。`;
				} else {
					r += ` ${His}高亢的少女嗓音让${him}更容易吸引潜在顾客。`;
				}
			} else if (slave.voice === 1) {
				r += `大多数潜在顾客觉得${his}低沉的嗓音缺乏吸引力，使${him}更难吸引他们。`;
			}
		}

		const modScore = SlaveStatsChecker.modScore(slave);
		if (arcology.FSTransformationFetishist > 20 || arcology.FSDegradationist > 20) {
			if ((modScore.total > 15) || (modScore.piercing > 8 && modScore.tat > 5)) {
				r += `许多顾客迷恋身体改造，觉得${hers}很迷人。`;
			} else if (modScore.total > 7) {
				r += `许多顾客迷恋身体改造，觉得${hers}很有趣。`;
			}
		} else if (arcology.FSBodyPurist > 20 || arcology.FSPaternalist > 20) {
			if (modScore.total <= 7) {
				r += `许多顾客不赞成身体改造，并对${he}在这方面保持原装感到满意。`;
			} else {
				r += ` 许多顾客不赞成身体改造，并认为 ${hers} 缺乏吸引力。`;
			}
		} else {
			if ((modScore.total > 15) || (modScore.piercing > 8 && modScore.tat > 5)) {
				r += ` ${He}身上的身体艺术太多了，大多数顾客认为${he}不需要再添了。`;
			} else if (slave.piercing.corset.weight !== 0 || modScore.piercing >= 3 || modScore.tat >= 2) {
				r += ` ${His}的身体艺术有助于吸引顾客。`;
			}
		}

		if (slave.aphrodisiacs > 1 || (slave.inflationType === InflationLiquid.APHRO && slave.inflation > 1)) {
			r += `在如此强烈的春药剂量下，${he}迫不及待地等待每个顾客与${him}发生关系。`;
			if (slave.inflationType === InflationLiquid.APHRO && canDoAnal(slave)) {
				r += `这种情况几乎从未停止过，因为任何与${his}肛交的人都会受到${his}腹腔内春药的影响。`;
			}
		} else if (slave.aphrodisiacs > 0 || (slave.inflationType === InflationLiquid.APHRO)) {
			r += ` 在使用春药时，${he} 会与每一位顾客达到高潮。`;
			if (slave.inflationType === InflationLiquid.APHRO && canDoAnal(slave)) {
				r += `这种情况经常发生，因为任何与${his}肛交的人都会受到${his}腹腔内春药的轻微影响。`;
			}
		} else if (slave.devotion > 95) {
			r += ` ${He}如此尽职，${he}会尽${his}最大努力，让每位顾客都满意。`;
		} else if (slave.devotion > 50) {
			r += ` ${He}如此忠诚，以至于${he}努力取悦顾客。`;
		} else if (slave.trust < -20) {
			r += ` ${He}害怕你，所以${he}努力取悦顾客。`;
		} else {
			r += ` ${He}既不爱你也不怕你，因此不够努力工作，是个差劲的妓女。`;
		}

		if (slave.butt > 4 && slave.boobs > 800) {
			if (arcologyInfo.fsActive('FSAssetExpansionist')) {
				r += ` ${He}凭借${his}巨大而时尚的身材赚取大量¤。`;
				if (canTalk(slave)) {
					if (slave.voice > 2) {
						r += ` ${His}尖细的嗓音强化了${his}的无脑性感形象，因此${he}表现得更出色。`;
					}
				}
			} else if (arcology.FSSlimnessEnthusiast >= 20) {
				r += ` ${He}并未因${his}的丰满身材而额外赚取¤，因为许多市民觉得那令人恶心。`;
			} else {
				r += ` ${He} 因拥有巨大资产而获得额外 ¤。`;
			}
			if (arcologyInfo.fsActive('FSGenderRadicalist')) {
				if (slave.dick > 0) {
					r += ` 社会对拥有阴茎的叠式妓女的胃口使 ${him} 尤其有利可图。`;
				}
			}
		}

		if (arcologyInfo.fsActive('FSPetiteAdmiration')) {
			if (heightPass(slave)) {
				r += ` ${His} 可爱娇小的身材吸引了额外的顾客。`;
			} else if (slave.height >= 170) {
				r += ` ${His} 身材高大，会让潜在顾客反感。`;
			}
		} else if (arcologyInfo.fsActive('FSStatuesqueGlorification')) {
			if (heightPass(slave)) {
				r += ` ${His} 高大挺拔的身材吸引了额外的顾客。`;
			} else {
				r += ` ${His} 身材矮小，会让潜在顾客反感。`;
			}
		}

		if (slave.visualAge >= 30) {
			if (arcologyInfo.fsActive('FSMaturityPreferentialist')) {
				r += ` ${His}成熟的体格非常时尚。`;
			} else if (arcologyInfo.fsActive('FSYouthPreferentialist')) {
				r += ` ${His}年老的身体严重过时。`;
			}
		} else {
			if (arcologyInfo.fsActive('FSYouthPreferentialist')) {
				r += ` ${His}年轻的体格非常时尚。`;
			} else if (arcologyInfo.fsActive('FSMaturityPreferentialist')) {
				r += ` ${His} 年轻的身体已不合潮流。`;
			}
		}
		if (slave.geneticQuirks.progeria === 2 && slave.physicalAge >= 45) {
			r += ` ${His}的晚期早衰症降低了${his}在床上的整体精力。`;
		} else if (slave.geneticQuirks.neoteny === 2 && slave.visualAge < V.minimumSlaveAge) {
			r += ` ${His}的幼态特征让一些人误以为实际上与${him}做爱是非法的。`;
		}

		if (arcology.FSGenderFundamentalistLawBeauty + arcology.FSGenderRadicalistLawBeauty > 0) {
			if (genderLawPass(slave) === 1) {
				if (arcologyInfo.fsActive('FSAssetExpansionist')) {
					r += ` ${He}因${his}时尚的女性化身材而赚取额外¤。`;
				} else {
					r += ` ${He}因拥有纤巧的少女般身材而获得额外¤。`;
				}
				if (canTalk(slave) && slave.voice > 2) {
					r += ` ${His}尖细的嗓音强化了${his}的少女形象，因此${he}表现得更出色。`;
				}
			}
		} else if (arcology.FSSlimnessEnthusiastLaw === 1) {
			if (slimLawPass(slave) === 1) {
				r += ` ${He}因为${his}时尚而纤细娇小的身体赚取额外¤。`;
				if (canTalk(slave) && slave.voice > 2) {
					r += ` ${His}尖细的嗓音强化了${his}的少女形象，因此${he}表现得更出色。`;
				}
			}
		} else if (arcology.FSHedonisticDecadenceLaw2 === 1) {
			if (slave.boobs >= 2000 && slave.butt >= 5 && slave.weight > 95) {
				r += ` ${He}因${his}时尚的丰腴身材而赚取额外¤。`;
				if (canTalk(slave) && slave.voice > 2) {
					r += ` ${His}尖细的嗓音强化了${his}的女性化形象，因此${he}表现得更出色。`;
				}
			}
		} else {
			if (slave.boobs < 500 && slave.butt < 3) {
				if (slave.muscles <= 30 && !arcologyInfo.fsActive('FSPhysicalIdealist') && slave.weight <= 10 && !arcologyInfo.fsActive('FSHedonisticDecadence')) {
					if (arcology.FSSlimnessEnthusiast > 20) {
						r += ` ${He}因为${his}时尚而纤细娇小的身体赚取额外¤。`;
					} else {
						r += ` ${He}因拥有纤巧的少女般身材而获得额外¤。`;
					}
					if (canTalk(slave) && slave.voice > 2) {
						r += ` ${His}尖细的嗓音强化了${his}的少女形象，因此${he}表现得更出色。`;
					}
				} else if (arcologyInfo.fsActive('FSPhysicalIdealist')) { // no muscle malus for muscle loving societies
					if ((arcology.FSPhysicalIdealistStrongFat === 1 && slave.weight <= 30) || slave.weight <= 10) { // reduced weight malus for fat loving societies
						if (arcology.FSSlimnessEnthusiast > 20) {
							r += ` ${He}因为${his}时尚而纤细娇小的身体赚取额外¤。`;
						} else {
							r += ` ${He}因拥有纤巧的少女般身材而获得额外¤。`;
						}
						if (canTalk(slave) && slave.voice > 2) {
							r += ` ${His}尖细的嗓音强化了${his}的少女形象，因此${he}表现得更出色。`;
						}
					}
				} else if (arcologyInfo.fsActive('FSHedonisticDecadence') && slave.weight <= 30) { // reduced weight malus for fat loving societies
					if (arcology.FSHedonisticDecadenceStrongFat === 1 || slave.muscles <= 30) { // no muscle malus for muscle loving societies
						if (arcology.FSSlimnessEnthusiast > 20) {
							r += ` ${He}因为${his}时尚而纤细娇小的身体赚取额外¤。`;
						} else {
							r += ` ${He}因拥有纤巧的少女般身材而获得额外¤。`;
						}
						if (canTalk(slave) && slave.voice > 2) {
							r += ` ${His}尖细的嗓音强化了${his}的少女形象，因此${he}表现得更出色。`;
						}
					}
				}
			}
		}

		if (arcology.FSIntellectualDependencyLawBeauty === 1) {
			if (bimboScore(slave) >= 6) {
				r += ` 客户非常愿意额外支付 ¤ 来与像 ${him} 这样的十足花痴共度时光。`;
			}
		}

		if (slave.boobsImplant === 0 && slave.buttImplant === 0 && slave.waist >= -95 && slave.bellyImplant === -1 && slave.lipsImplant === 0 && slave.faceImplant < 30) {
			if (arcologyInfo.fsActive('FSBodyPurist')) {
				r += ` 凭借${his}纯天然、无植入物的外表，${he}非常赚钱。`;
			} else if (arcology.FSTransformationFetishist >= 20) {
				r += ` 顾客对 ${his} 纯天然、无植入物的外观感到失望。`;
			} else {
				r += ` 一些眼光挑剔的顾客欣赏 ${his} 纯天然、无植入物的外观。`;
			}
		} else {
			if (arcologyInfo.fsActive('FSTransformationFetishist')) {
				r += ` 公众愿意为${his}经过改造的身体支付更多费用。`;
			}
		}

		if (slave.nipples === NippleShape.FUCKABLE) {
			if (arcologyInfo.fsActive('FSTransformationFetishist')) {
				r += ` ${His} 可爱的可交配乳头让 ${him} 在那些没有这种身体改造的人中具有盈利优势。`;
			} else {
				r += `${His}可被fuck的乳头吸引了一些更冒险的顾客。`;
			}
		}

		if (slave.teeth === "removable") {
			if (V.policies.gumjobFetishism === 1) {
				r += ` 大多数顾客对 ${his} 提供无齿吸吮的能力相当满意，并大方地购买与 ${his} 嘴巴共处的时间。`;
			} else {
				r += ` ${he}因${his}无齿口交的能力而获得的额外关注，大致被对此感到厌恶的顾客抵消了。`;
			}
		} else if (slave.teeth === "pointy") {
			if (V.policies.gumjobFetishism === 1) {
				r += ` 大多数顾客对 ${his} 满口牙齿的嘴相当失望，但仍有少数人对 ${his} 不寻常的牙科特征感兴趣。`;
			} else {
				r += ` ${he} 因 ${his} 尖牙而受到的额外关注，被那些被尖牙吓退的顾客所抵消。`;
			}
		} else if (slave.teeth === "fangs") {
			if (V.policies.gumjobFetishism === 1) {
				r += ` 大多数顾客对 ${his} 满口牙齿的嘴相当失望，但仍有少数人对 ${his} 不寻常的牙科特征感兴趣。`;
			} else {
				r += ` ${he}因${his}獠牙而受到的额外关注，被那些被獠牙吓跑的顾客所抵消。`;
			}
		} else {
			if (V.policies.gumjobFetishism === 1) {
				r += ` 大多数顾客对${his}的牙齿没有脱落感到相当失望。`;
			}
		}

		if (slave.dick !== 0) {
			if (!arcologyInfo.fsActive('FSGenderRadicalist')) {
				r += `${He}因为许多顾客更喜欢没有阴茎的妓女而看到更少的顾客。`;
			} else if (arcology.FSGenderRadicalist < 50) {
				r += ` ${His}的阴茎吸引了一些顾客，也让一些人失望；对${his}的受欢迎程度影响不大。`;
			} else {
				r += `绝大多数潜在顾客认为${his}鸡冠是一种吸引力。`;
			}
		}

		if (slave.muscles > 95) {
			if (arcologyInfo.fsActive('FSPhysicalIdealist')) {
				r += ` 在${arcology.name}的新文化中，${his}的肌肉使${him}成为一个非常赚钱的妓女。`;
			} else {
				r += ` ${His}的肌肉吓跑了部分顾客，但有些人愿意支付高额费用来享受一个肌肉发达的妓女。`;
			}
		}

		if (isAmputee(slave)) {
			r += `许多人喜欢与有四肢的妓女发生关系，但有些人则非常享受购买一个无助的截肢者的使用权。`;
		}

		if (slave.lactation > 0) {
			r += `${He} 会吸引喜欢哺乳戏码的顾客，或者只是想要一个可以喝奶的妓女。`;
			slave.lactationDuration = 2;
			slave.boobs -= slave.boobsMilk;
			slave.boobsMilk = 0;
		}

		if (V.menstruation === 1 && arcologyInfo.fsActive('FSRepopulationFocus') && customerKnowsFertile) {
			if (slave.mpreg === 0 ? canDoVaginal(slave) : canDoAnal(slave)) {
				r += ` ${His} 本周的生育能力让 ${his} ${slave.mpreg === 0 ? 'pussy' : 'ass'} 对顾客来说格外有吸引力。`;
			}
		}

		if (slave.bellyPreg >= 1500 || App.Data.misc.fakeBellies.includes(slave.bellyAccessory) || slave.bellyImplant >= 1500) {
			if (arcologyInfo.fsActive('FSRepopulationFocus')) {
				r += `在 ${arcology.name} 的新文化中， ${his} 的怀孕使 ${him} 成为一个有利可图的妓女`;
				if (App.Data.misc.fakeBellies.includes(slave.bellyAccessory) || slave.bellyImplant >= 1500) {
					r += `, even if it's not real`;
				}
				r += `.`;
			} else if (arcology.FSRepopulationFocusPregPolicy === 1 && slave.bellyPreg >= 1500) {
				r += `目前流行与一个怀有孩子的妓女交配，而${he}完美地适应了这个角色。`;
			} else if (arcologyInfo.fsActive('FSRestart')) {
				if (slave.breedingMark === 0 || V.propOutcome === 0) {
					r += ` 在${arcology.name}的新文化中，${his}`;
					if (App.Data.misc.fakeBellies.includes(slave.bellyAccessory) || slave.bellyImplant >= 1500) {
						r += ` apparent`;
					}
					r += `怀孕会让潜在顾客大倒胃口。`;
				}
			} else if (arcologyInfo.fsActive('FSGenderFundamentalist')) {
				r += `对传统性别角色的新尊重让许多市民对怀孕的妓女产生了兴趣。`;
				if (App.Data.misc.fakeBellies.includes(slave.bellyAccessory) || slave.bellyImplant >= 1500) {
					r += `, 哪怕她们只是看起来像怀孕`;
				}
				r += `.`;
			} else {
				r += `许多顾客会避开那些明显怀孕的妓女。`;
			}
		}

		if (arcologyInfo.fsActive('FSRestart') && slave.breedingMark === 1 && V.propOutcome === 1) {
			r += `顾客们对有机会与一个通常只属于奴隶的繁殖奴隶发生关系感到无比高兴。`;
		}

		if (arcology.FSRepopulationFocusMilfPolicy === 1 && slave.counter.birthsTotal > 0) {
			r += ` 生过孩子的奴隶现在很受欢迎，这让 ${him} 成了相当有吸引力的辣妈。`;
		}

		if (V.seeRace === 1) {
			if (V.racialAttractivenessBonus === 2 && !FutureSocieties.isActive("FSSupremacist") && slave.race === arcology.FSSupremacistRace) {
				r += ` 许多顾客更喜欢像 ${slave.slaveName} 这样的 ${arcology.FSSupremacistRace} ${girl}。`;
			} else if (V.racialAttractivenessBonus === 1 && slave.race === "white") {
				r += `许多顾客偏爱像${slave.slaveName}这样的白色${girl}。`;
			}
		}
		if (arcologyInfo.fsActive('FSSupremacist')) {
			if (slave.race !== arcology.FSSupremacistRace) {
				r += ` 一些市民对被奴役种族的妓女着迷。`;
			}
		}
		if (arcologyInfo.fsActive('FSSubjugationist')) {
			if (slave.race === arcology.FSSubjugationistRace) {
				r += `许多人更喜欢使用并虐待合适的奴隶种族的妓女。`;
			}
		}
		if (arcologyInfo.fsActive('FSEdoRevivalist')) {
			if (slave.nationality === "Japanese" || slave.nationality === "Edo Revivalist") {
				r += ` 作为一个标准的日本${girl}，${he}被认为极具吸引力。`;
			}
		} else if (arcologyInfo.fsActive('FSChineseRevivalist')) {
			if (slave.nationality === "Chinese" || slave.nationality === "Ancient Chinese Revivalist") {
				r += ` 作为一个标准的中国${girl}，${he}被认为极具吸引力。`;
			}
		}

		if (arcologyInfo.fsActive('FSSlaveProfessionalism')) {
			if (slave.intelligence + slave.intelligenceImplant > 50) {
				r += ` ${His} 的智力满足了那些想要的不仅仅是 fuck 的洞的顾客。`;
			} else if (slave.intelligence + slave.intelligenceImplant < -10) {
				r += ` ${His} 的愚蠢激怒了那些想要的不仅仅是 fuck 的洞的顾客。`;
			}
		} else if (arcologyInfo.fsActive('FSIntellectualDependency')) {
			if (slave.intelligence + slave.intelligenceImplant > 10) {
				r += `${His}的智力负担让那些想要简单性交易的顾客感到烦恼。`;
			} else if (slave.intelligence + slave.intelligenceImplant < -50) {
				r += ` ${His}的单纯使${him}顺从听话，愿意与顾客尝试任何事。`;
			}
		} else if (slave.intelligence + slave.intelligenceImplant > 15) {
			r += ` ${His}的智慧让${him}在出卖${his}身体的生意上更具优势。`;
		} else if (slave.intelligence + slave.intelligenceImplant < -15) {
			r += ` ${His}的愚蠢让${him}在出卖${his}身体的生意上处于劣势。`;
		}

		if (slave.prestige > 0) {
			r += ` ${He} 吸引了更多关注，因为和 ${him} 交配是很有声望的。`;
		}

		if (slave.porn.prestige > 2) {
			r += ` 顾客们排起队，只为有机会花钱与 ${slave.porn.fameType} 色情作品的门面共度时光。`;
		} else if (slave.porn.prestige > 1) {
			r += ` ${He}拥有相当可观的粉丝群，他们渴望花钱买与${him}共度的时间。`;
		} else if (slave.porn.prestige > 0) {
			r += ` ${his}的一些粉丝认出了${him}，并热切地光顾${him}。`;
		}

		if (slave.piercing.genitals.smart && slave.devotion >= -20) {
			r += ` 几乎所有人都喜爱${his}因${his}智能穿刺而激发出的性爱热情。`;
		} else if (slave.piercing.genitals.smart) {
			r += ` 几乎所有人都欣赏${his}的智能穿孔所促成的${his}对性行为抵触情绪的降低。`;
		}

		if (slave.fetishKnown === 1 && slave.fetishStrength > 60) {
			switch (slave.fetish) {
				case Fetish.SUBMISSIVE:
					r += ` ${He}因${his}的顺从意愿而获得更多 ¤。`;
					break;
				case Fetish.CUMSLUT:
					r += `${He} 因 ${his} 的愉悦获得更多 ¤。`;
					break;
				case Fetish.HUMILIATION:
					r += ` ${He}因为${his}渴望被公民羞辱而赚得更多¤。`;
					break;
				case Fetish.BUTTSLUT:
					if (canDoAnal(slave)) {
						r += ` ${He}因${his}明显享受肛交而获得更多¤。`;
					}
					break;
				case Fetish.DOM:
					r += ` ${He} 因 ${his} 在群交中支配其他奴隶的热情而获得更多 ¤。`;
					break;
				case Fetish.MASOCHIST:
					r += ` ${He}因${his}明显享受疼痛而获得更多¤。`;
					break;
				case Fetish.BOOBS:
					r += ` ${He} 获得的 ¤ 更多，因为 ${his} 渴望有人上手摸 ${his} 的胸部。`;
					break;
				case Fetish.SADIST:
					r += ` ${He}因为${his}愿意虐待其他奴隶而多赚了一些¤。`;
					break;
				case Fetish.PREGNANCY:
					if (slave.mpreg === 0) {
						if (slave.vagina > 0 && canDoVaginal(slave)) {
							r += ` 作为一个受孕癖好者，${he} 对阴道性交非常热衷。`;
						}
					} else {
						if (slave.anus > 0 && canDoAnal(slave)) {
							r += ` 作为一个受孕癖好者，${he} 对肛交非常热衷。`;
						}
					}
					break;
				case Fetish.MINDBROKEN:
					r += ` ${He}得到的¤更少，因为${he}只是躺在那里，完全没有反应。`;
					break;
			}
		}

		let needText = ``;
		if (slave.energy > 95) {
			needText = ` 作为一个慕男狂，${he}从每笔交易中都能获得性释放${arcologyInfo.fsActive('FSSlaveProfessionalism') ? `` : ` and is wildly successful`}.`;
			slave.need -= beauty;
		} else if (slave.energy > 80) {
			needText = `拥有${his}强大的性欲${he}很少需要假装高潮。`;
			slave.need -= (beauty * 0.9);
		} else if (slave.aphrodisiacs > 0 || slave.inflationType === InflationLiquid.APHRO) {
			needText = `由于${his}的性欲被春药提升，几乎无法将${him}与天生的慕男狂区分开来。`;
			slave.need -= (beauty * 0.9);
		} else if (slave.energy > 60) {
			needText = `凭借${his}良好的性欲，${he}经常与顾客达到高潮。`;
			slave.need -= (beauty * 0.8);
		} else if (slave.energy > 40) {
			needText = `凭借${his}平均的性欲，${he}偶尔会与顾客达到高潮。`;
			slave.need -= (beauty * 0.5);
		} else if (slave.energy > 20) {
			needText = ` 由于 ${his} 性欲低下 ${he} 几乎从不会与顾客达到高潮。`;
			slave.need -= (beauty * 0.1);
		} else {
			needText = `由于${he}的严寒，${he}在工作中很少能真正感到兴奋。`;
		}
		if (slave.attrKnown === 1) {
			r += needText;
			if (slave.attrXY <= 15) {
				if (slave.attrXX <= 15) {
					r += ` ${His} 对性普遍的厌恶使 ${him} 成为一个非常差的妓女。`;
				} else if (slave.attrXX <= 85) {
					r += `${His}对男性的性厌恶使${him}成为一个糟糕的 whore。`;
				} else if (slave.attrXX <= 95) {
					r += ` ${His} 对男性的性厌恶妨碍了 ${him}，不过 ${he} 对女性客户更热情。`;
				} else {
					r += ` ${His}对男性的性厌恶阻碍了${him}，不过${he}能以女性顾客弥补。`;
				}
			} else if (slave.attrXY <= 85) {
				if (slave.attrXX <= 15) {
					r += `${His}对女性的性厌恶使${him}成为一个糟糕的 whore。`;
				} else if (slave.attrXX <= 85) {
					r += ` ${His} 对男女漠不关心，使 ${him} 成为一个差劲的妓女。`;
				} else if (slave.attrXX <= 95) {
					r += ` ${His} 对男性的性冷淡妨碍了 ${him}，不过 ${he} 对女性客户更热情。`;
				} else {
					r += ` ${His}对男性的性冷感妨碍了${him}，不过${he}凭借女性顾客弥补了这一点。`;
				}
			} else if (slave.attrXY <= 95) {
				if (slave.attrXX <= 15) {
					r += ` ${His}对女性的性厌恶阻碍了${him}，不过${he}能以男性顾客弥补。`;
				} else if (slave.attrXX <= 85) {
					r += ` ${His}对女性的性冷感妨碍了${him}，不过${he}凭借男性顾客弥补了这一点。`;
				} else if (slave.attrXX <= 95) {
					r += ` ${He} 的优势在于对男女都抱以真诚的性态度。`;
				} else {
					r += ` ${He} 是个对男性顾客很好的 slut，对女性则非常热情。`;
				}
			} else {
				if (slave.attrXX <= 15) {
					r += ` ${His}对女性的性厌恶妨碍了${him}，不过${he}对男性顾客很热情。`;
				} else if (slave.attrXX <= 85) {
					r += ` ${His}对女性的性冷淡妨碍了${him}，不过${he}对男性顾客很热情。`;
				} else if (slave.attrXX <= 95) {
					r += ` ${He} 是个对女性顾客很好的 slut，对男性则非常热情。`;
				} else {
					r += ` ${He}对所有顾客，无论男女，都公开表现出好色。`;
				}
			}
			if (arcologyInfo.fsActive('FSSlaveProfessionalism') && slave.energy > 80) {
				r += ` ${His}强烈的性欲对某些顾客缺乏吸引力。 `;
			}
		}

		switch (slave.behavioralQuirk) {
			case BehavioralQuirk.CONFIDENT:
				r += ` ${He} 更擅长 ${his} 的工作，因为 ${he} 是个如此自信的妓女。`;
				break;
			case BehavioralQuirk.CUTTING:
				r += ` ${He}因${his}拿顾客开涮的本事而备受关注。`;
				break;
			case BehavioralQuirk.FUNNY:
				r += ` ${He}给辛苦的卖淫工作带来了无意的喜剧调剂。`;
				break;
			case BehavioralQuirk.ADORESWOMEN:
				r += ` ${He}深受女性顾客喜爱，${he}热情地迎接她们。`;
				break;
			case BehavioralQuirk.ADORESMEN:
				r += ` ${He} 是男性客户的最爱，${he} 以坦率而公开的欲望迎接他们。`;
				break;
			case BehavioralQuirk.FITNESS:
				r += ` ${He}急于取悦顾客，因为${he}从他们愿意花钱和${him}发生性关系中获得认同感。`;
				break;
			case BehavioralQuirk.INSECURE:
				r += ` ${He}觉得${himself}真的很美，尽管性工作偶尔很残酷。`;
				break;
			case BehavioralQuirk.SINFUL:
				r += ` ${He}认同圣书中的妓女，并以${his}露骨的经文引用令顾客哗然。`;
				break;
			case BehavioralQuirk.ADVOCATE:
				r += ` ${He} 安抚感到不适的顾客，说卖淫对 ${him} 根本没什么不好。`;
				break;
		}
		switch (slave.sexualQuirk) {
			case SexualQuirk.GAGFUCK:
				r += ` ${He} 是那些喜欢用喉咙 fuck 吐着的妓女的顾客的最爱。`;
				break;
			case SexualQuirk.PAINAL:
				if (canDoAnal(slave)) {
					r += ` ${He} 是那些喜欢用屁股抓挠挣扎的妓女的顾客的最爱。`;
				}
				break;
			case SexualQuirk.STRUGGLE:
				r += ` ${He} 是那些喜欢与挣扎的妓女搏斗的顾客的最爱。`;
				break;
			case SexualQuirk.TEASE:
				r += `尽管是个妓女， ${he} 某种程度上仍然保留着在裸露时诱人的脸红能力。`;
				break;
			case SexualQuirk.ROMANTIC:
				r += ` 尽管是妓女，${he}不知何故仍然保留着让${his}顾客感到特别的能力。`;
				break;
			case SexualQuirk.PERVERT:
				r += ` ${He} 喜欢顾客提出的意想不到的变态要求。`;
				break;
			case SexualQuirk.UNFLINCHING:
				r += ` ${He}无法被恶心或惊吓，能取悦口味古怪的顾客。`;
				break;
			case SexualQuirk.SIZEQUEEN:
				r += `${He}非常渴望与大阴茎共度美好时光，这让${him}成为众多大阴茎男性的最爱。`;
				break;
			case SexualQuirk.CARING:
				r += `${He}是个令人放松的妓女，值得光顾，她会尽 ${he} 所能去让 ${his} 的顾客感到舒适。`;
				break;
		}

		switch (slave.behavioralFlaw) {
			case BehavioralFlaw.ARROGANT:
				r += ` ${He} 获得的 ¤ 更少，因为 ${he} 把顾客当作配不上 ${his} 尊严的人。`;
				break;
			case BehavioralFlaw.BITCHY:
				r += ` ${He}赚取的¤更少，因为${he}对客户出言刻薄。`;
				break;
			case BehavioralFlaw.ODD:
				r += ` ${He}赚的¤更少，因为客人们对${his}的古怪行为感到厌烦。`;
				break;
			case BehavioralFlaw.HATESMEN:
				r += ` ${He} 收到的 ¤ 更少，因为 ${he} 无法掩饰 ${his} 对男性陪伴的厌恶。`;
				break;
			case BehavioralFlaw.HATESWOMEN:
				r += ` ${He} 收到的 ¤ 更少，因为 ${he} 无法掩饰 ${his} 对女性陪伴的厌恶。`;
				break;
			case BehavioralFlaw.DEVOUT:
				r += ` ${He}得到的¤较少，因为人们反感${his}在性爱时祈祷宽恕的习惯。`;
				break;
			case BehavioralFlaw.LIBERATED:
				r += ` ${He}收到的¤更少，因为人们恼火于${his}明显认为被迫服侍他们是错误的。`;
				break;
		}
		switch (slave.sexualFlaw) {
			case SexualFlaw.HATESORAL:
				r += `${He}因为${he}试图避免吸吮阴茎而收到更少的¤。`;
				break;
			case SexualFlaw.HATESANAL:
				if (canDoAnal(slave)) {
					r += ` ${He} 获得的 ¤ 更少，因为 ${he} 尽量避免被插屁股。`;
				}
				break;
			case SexualFlaw.HATESPEN:
				r += `${He}因为${he}试图避免被fuck而收到更少的¤。`;
				break;
			case SexualFlaw.REPRESSED:
				r += ` ${He} 收到的 ¤ 较少，因为不想强迫 ${him} 的顾客有时不得不哄劝 ${him} 克服 ${his} 压抑的性欲。`;
				break;
			case SexualFlaw.IDEAL:
				r += ` ${He} 获得的 ¤ 较少，因为不愿强迫 ${him} 的顾客有时不得不说服 ${him} 与他们发生性关系。`;
				break;
			case SexualFlaw.APATHETIC:
				r += ` ${He}赚的¤更少，因为${he}常常只是躺在那儿任人操。`;
				break;
			case SexualFlaw.CRUDE:
				r += ` ${He} 获得的 ¤ 更少，因为 ${he} 算不上最优雅的性伴侣。`;
				break;
			case SexualFlaw.JUDGEMENT:
				r += ` ${He}因${he}公开鄙视相貌不佳的市民而获得更少¤。`;
				break;
			case SexualFlaw.SHAMEFAST:
				r += ` ${He}得到的¤较少，因为${he}有时会犹豫是否脱下${his}的衣服开始干活。`;
				break;
			case SexualFlaw.CUMADDICT:
				r += `${His} 呼吁顾客提供精液会让那些不寻求口交服务的顾客感到不满，但这也远远抵消不了那些寻求这种服务的顾客所获得的愉悦。`;
				break;
			case SexualFlaw.ANALADDICT:
				r += ` ${His} 哀求以屁股性交易令人反感，会惹恼那些对 fucking ${his} 臀部不感兴趣的顾客，但这种做法对那些感兴趣的人带来的愉悦远远超过了这种反感。`;
				break;
			case SexualFlaw.ATTENTION:
				r += ` ${He}因${his}不断寻求关注而失去顾客。`;
				break;
			case SexualFlaw.BREASTEXP:
				r += ` ${His}对${his}自己的乳房过度痴迷，这损害了大多数性行为，导致失去顾客。`;
				break;
			case SexualFlaw.ABUSIVE:
				r += ` 每当${his}的性侵倾向显现，${He}就会失去顾客。`;
				break;
			case SexualFlaw.MALICIOUS:
				r += ` 每当${his}的性恶意显现，${He}就会失去顾客。`;
				break;
			case SexualFlaw.SELFHATING:
				r += ` ${He} 在 ${his} 因自我厌恶而痛哭不止时流失了顾客。`;
				break;
			case SexualFlaw.NEGLECT:
				r += ` 偶尔会有顾客喜欢让妓女真正达到高潮，并且能分辨出差别，但他们会因${his}对${his}自身愉悦的忽视而感到失望，不过这样的人很少。大多数人则因${him}而感到兴奋。`;
				break;
			case SexualFlaw.BREEDER:
				r += ` ${His}对怀孕的痴迷会失去对此不感兴趣的顾客。`;
				break;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function addFlaw(slave) {
		if (slave.devotion < 10) {
			if (jsRandom(1, 100) > 70) {
				if (slave.skill.vaginal <= 30 && canDoVaginal(slave)) {
					r += `在被反复猛烈地插入之后，${he}现在<span class="flaw gain">不喜欢被插入。</span>`;
					slave.sexualFlaw = SexualFlaw.HATESPEN;
				} else if (slave.skill.anal <= 30 && canDoAnal(slave)) {
					r += ` 经历了太多肛交疼痛后，${he}现在<span class="flaw gain">不喜欢被肛交。</span>`;
					slave.sexualFlaw = SexualFlaw.HATESANAL;
				} else if (slave.skill.oral <= 30) {
					r += ` 经历了太多次面部按摩后，${he}现在<span class="flaw gain">不喜欢吸吮阴茎。</span>`;
					slave.sexualFlaw = SexualFlaw.HATESORAL;
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function addCash(slave) {
		cash = slave.sexAmount * FuckResult; // The standard amount of money the whore is expected to make in a week
		if (slave.assignment === window.Job.WHORE) {
			cashX(cash, "slaveAssignmentWhore", slave);
		} else if (slave.assignment === window.Job.MADAM) {
			cashX(cash, "slaveAssignmentMadam", slave);
		} else if (slave.assignment === window.Job.BROTHEL) {
			cashX(cash, "slaveAssignmentBrothel", slave);
		} else {
			cashX(cash, "在未登记建筑中的卖淫收入", slave);
		}
		incomeStats.income += cash;
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function addCashText(slave) {
		r += ` 本周，你因使用 ${slave.slaveName} 的身体总共获得了 <span class="cash inc">${cashFormat(cash)}</span> 报酬。`;
	}

	/**
	 */
	function applyFSDecoration() {
		/* FACILITY DECORATION IMPACTS */
		const fsBeauty = 0.0005 * beauty;
		FutureSocieties.DecorationBonus(V.brothelDecoration, fsBeauty);
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function sexCounts(slave) {
		/* SEX ACT COUNTS AND SEXUAL SATISFACTION */

		oralUse = (V.oralUseWeight + (slave.skill.oral / 30) + (slave.lips / 20));
		if (V.policies.gumjobFetishism === 1 && slave.teeth !== "removable") {
			oralUse = Math.max(Math.trunc(oralUse * .75), 1);
		}
		analUse = 0;
		if (canDoAnal(slave)) {
			analUse = (V.analUseWeight + (slave.skill.anal / 30) - slave.anus);
			if (V.menstruation === 1 && slave.mpreg === 1) {
				// Increase anal weight for those that want to impreg
				if (FutureSocieties.isActive("FSRepopulationFocus") && customerKnowsFertile) {
					analUse += 2;
				}
			}

			if (analUse < 0) {
				analUse = 0;
			}
		}
		vaginalUse = 0;
		if (canDoVaginal(slave)) {
			vaginalUse = (V.vaginalUseWeight + (slave.skill.vaginal / 30) - slave.vagina);
			if (V.menstruation === 1 && slave.mpreg === 0) {
				// Increase vaginal weight for those that want to impreg
				if (FutureSocieties.isActive("FSRepopulationFocus") && customerKnowsFertile) {
					vaginalUse += 2;
				}
			}
			if (vaginalUse < 0) {
				vaginalUse = 0;
			}
		}
		mammaryUse = 0;
		// perhaps boost this for truly massive breasts
		if (slave.boobs > 10000) {
			mammaryUse = (5 + V.mammaryUseWeight);
		} else if (slave.boobs > 500) {
			mammaryUse = (V.mammaryUseWeight + (slave.boobs / 2000));
		}
		if (slave.nipples === NippleShape.FUCKABLE) {
			mammaryUse *= 2;
		}
		penetrativeUse = 0;
		if (canDoVaginal(slave) && slave.clit >= 3) {
			penetrativeUse += (V.penetrativeUseWeight + (slave.skill.vaginal / 30) + slave.clit);
		}
		if (slave.dick && slave.chastityPenis !== 1) {
			if (canPenetrate(slave)) {
				penetrativeUse += (V.penetrativeUseWeight + (slave.skill.penetrative / 30) + slave.dick + Math.min(slave.balls, 10) / 4);
				if (slave.drugs === Drug.HYPERTESTICLE) {
					penetrativeUse += Math.min(slave.balls, 5);
				}
			} else {
				penetrativeUse += (V.penetrativeUseWeight + (slave.skill.penetrative / 30) + Math.min(slave.balls, 15) + Math.min(slave.balls, 10) / 8);
				if (slave.drugs === Drug.HYPERTESTICLE) {
					penetrativeUse += Math.min(slave.balls, 5);
				}
			}
		}
		if (penetrativeSocialUse(slave) >= 20) {
			penetrativeUse += random(0, V.penetrativeUseWeight + (slave.skill.penetrative / 30));
		}

		const demand = (oralUse + analUse + vaginalUse + mammaryUse + penetrativeUse);
		oralUse = Math.trunc((oralUse / demand) * beauty);
		analUse = Math.trunc((analUse / demand) * beauty);
		vaginalUse = Math.trunc((vaginalUse / demand) * beauty);
		mammaryUse = Math.trunc((mammaryUse / demand) * beauty);
		penetrativeUse = Math.trunc((penetrativeUse / demand) * beauty);

		seX(slave, "oral", "public", "penetrative", oralUse);
		seX(slave, "anal", "public", "penetrative", analUse);
		seX(slave, "vaginal", "public", "penetrative", vaginalUse);
		seX(slave, "mammary", "public", "penetrative", mammaryUse);
		seX(slave, "penetrative", "public", "penetrative", penetrativeUse);

		cervixPump = 0;
		if (slave.cervixImplant === 1 || slave.cervixImplant === 3) {
			cervixPump += (20 * vaginalUse);
		}
		if (slave.cervixImplant === 2 || slave.cervixImplant === 3) {
			cervixPump += (20 * analUse);
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function sexualSatiation(slave) {
		if (slave.need) {
			if (slave.fetishKnown) {
				switch (slave.fetish) {
					case Fetish.SUBMISSIVE:
					case Fetish.MASOCHIST:
						if (analUse + vaginalUse > 0) {
							r += ` ${He} 喜欢被 fuck，本周从 ${num(analUse + vaginalUse)} 插入 ${him} 的阴茎中获得了性满足。`;
							slave.need -= (analUse + vaginalUse);
						}
						break;
					case Fetish.DOM:
					case Fetish.SADIST:
						if (penetrativeUse > 0) {
							r += ` ${He} 喜欢在上位，从 ${num(penetrativeUse)} 次 ${he} 这周能操弄某人时，获得了特殊的性满足。`;
							slave.need -= 2 * penetrativeUse;
						}
						break;
					case Fetish.CUMSLUT:
						if (oralUse > 0) {
							r += ` ${He}喜欢吮吸，并从${he}本周提供的${num(oralUse)}次口交中获得了性满足。`;
							slave.need -= oralUse;
						}
						break;
					case Fetish.BUTTSLUT:
						if (analUse > 0) {
							r += ` ${He} 喜欢被肛交，并且从 ${num(analUse)} 次 ${he} 这周被肛交中获得了性满足。`;
							slave.need -= analUse;
						}
						break;
					case Fetish.BOOBS:
						if (mammaryUse > 0) {
							r += ` ${He} enjoys `;
							if (slave.nipples === NippleShape.FUCKABLE) {
								r += `让 ${his} 的乳房被 fucking，`;
							} else {
								r += `好好地来了一次乳交，`;
							}
							r += ` 并从 ${num(mammaryUse)} 次 ${his} 乳房本周被使用中获得了性满足。`;
							slave.need -= mammaryUse;
						}
						break;
					case Fetish.PREGNANCY:
						if (slave.mpreg === 0) {
							if (vaginalUse > 0) {
								r += ` ${He}喜欢被${his}的阴道fuck，并从这${num(vaginalUse)}次中获得性满足，这周${he}得到了阴茎。`;
								slave.need -= vaginalUse;
							}
						} else {
							if (analUse > 0) {
								r += ` ${He}喜欢被${his}的屁股fuck，并从这${num(analUse)}次中获得性满足，这周${he}得到了阴茎。`;
								slave.need -= analUse;
							}
						}
						if (penetrativeUse > 0 && isVirile(slave) && canPenetrate(slave)) {
							r += `本周有几次，${he}在将${his}的精液灌进别人体内前无须戴安全套，这让${He}获得了特别的性满足。`;
							slave.need -= Math.max(1, penetrativeUse * .5);
						}
						break;
					case Fetish.HUMILIATION:
						r += `${He}享受被当作妓女的屈辱，并从本周 ${he} 所进行的每一次性行为中获得一些性满足。`;
						slave.need -= beauty;
				}
			}
		}

		if (slave.energy.isBetween(40, 95)) {
			r += ` 整周被用于性事 <span class="change positive">提升了 ${his} 的性欲。</span>`;
			slave.energy += 1;
		}

		if (cervixPump > 0) {
			if (slave.cervixImplantTarget === "all") {
				r += ` ${slave.slaveName}注意到${his} <span class="change positive">身体肿胀了</span>`;
			} else if (slave.cervixImplantTarget === "TnA") {
				r += ` ${slave.slaveName} 注意到 ${his} <span class="change positive"> 的乳房和臀部已经扩张了</span>`;
			} else if (slave.cervixImplantTarget === "mombod") {
				r += ` ${slave.slaveName} 注意到 ${his} <span class="change positive"> 的腹部和乳房已经肿胀了</span>`;
			} else if (slave.cervixImplantTarget === "bottomHeavy") {
				r += ` ${slave.slaveName} 注意到 ${his} <span class="change positive">屁股和肚子变大了</span>`;
			} else if (slave.cervixImplantTarget === "boobsImplant") {
				r += ` ${slave.slaveName} 注意到 ${his} <span class="change positive">的胸部长大了</span>`;
			} else if (slave.cervixImplantTarget === "buttImplant") {
				r += ` ${slave.slaveName}注意到${his} <span class="change positive">臀部变大了</span>`;
			} else {
				r += ` ${slave.slaveName}注意到${his} <span class="change positive">腹部肿胀了</span>`;
			}
			r += ` from all the `;
			if (slave.cervixImplant === 1) {
				r += `vaginal`;
			} else if (slave.cervixImplant === 2) {
				r += `anal`;
			}
			r += ` 一整周都在从事性工作。`;
			cervixPumpFillsImplant(slave, cervixPump);
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function assignmentVignette(slave) {
		const vignette = GetVignette(slave);
		r += ` <span class="story-label">本周</span> ${vignette.text} `;
		if (vignette.type === "cash") {
			const cashVign = Math.trunc(FuckResult * vignette.effect);
			if (vignette.effect > 0) {
				r += `<span class="cash inc">让你多出一个 ${cashFormat(cashVign)}。</span>`;
			} else if (vignette.effect < 0) {
				r += `<span class="cash dec">失去你 ${cashFormat(Math.abs(cashVign))}。</span>`;
			} else {
				r += `一次没有持久影响的事件。`;
			}
			if (slave.assignment === window.Job.WHORE) {
				if (vignette.effect > 0) {
					cashX(cashVign, "slaveAssignmentWhoreVign", slave);
				} else if (vignette.effect < 0) {
					cashX(forceNeg(cashVign), "slaveAssignmentWhoreVign", slave);
				}
			} else if (slave.assignment === window.Job.MADAM) {
				if (vignette.effect > 0) {
					cashX(cashVign, "slaveAssignmentMadamVign", slave);
				} else if (vignette.effect < 0) {
					cashX(forceNeg(cashVign), "slaveAssignmentMadamVign", slave);
				}
			} else if (slave.assignment === window.Job.BROTHEL) {
				if (vignette.effect > 0) {
					cashX(cashVign, "slaveAssignmentBrothelVign", slave);
				} else if (vignette.effect < 0) {
					cashX(forceNeg(cashVign), "slaveAssignmentBrothelVign", slave);
				}
			} else {
				if (vignette.effect > 0) {
					cashX(cashVign, "未登记建筑中的卖淫收入小插曲", slave);
				} else if (vignette.effect < 0) {
					cashX(forceNeg(cashVign), "未登记建筑中的卖淫支出小插曲", slave);
				}
			}
			incomeStats.income += cashVign;
		} else if (vignette.type === "devotion") {
			if (vignette.effect > 0) {
				if (slave.devotion > 50) {
					r += `<span class="devotion inc">增加${his}对你的忠诚。</span>`;
				} else if (slave.devotion >= -20) {
					r += `<span class="devotion inc">增加${his}对你的接纳。</span>`;
				} else if (slave.devotion >= -50) {
					r += `<span class="devotion inc">减少${his}对你的厌恶。</span>`;
				} else {
					r += `<span class="devotion inc">减少${his}对你的仇恨。</span>`;
				}
			} else if (vignette.effect < 0) {
				if (slave.devotion > 50) {
					r += `<span class="devotion dec">降低${his}对你的忠诚。</span>`;
				} else if (slave.devotion >= -20) {
					r += `<span class="devotion dec">降低${his}对你的接纳。</span>`;
				} else if (slave.devotion >= -50) {
					r += `<span class="devotion dec">加深${his}对你的厌恶。</span>`;
				} else {
					r += `<span class="devotion dec">加深${his}对你的仇恨。</span>`;
				}
			} else {
				r += `一次没有持久影响的事件。`;
			}
			slave.devotion += vignette.effect;
		} else if (vignette.type === "trust") {
			if (vignette.effect > 0) {
				if (slave.trust > 20) {
					r += `<span class="trust inc">增加了${his}对你的信任。</span>`;
				} else if (slave.trust >= -50) {
					r += `<span class="trust inc">减轻了${his}对你的恐惧。</span>`;
				} else {
					r += `<span class="trust inc">减轻了${his}对你的惊惧。</span>`;
				}
			} else if (vignette.effect < 0) {
				if (slave.trust > 20) {
					r += `<span class="trust dec">降低了${his}对你的信任。</span>`;
				} else if (slave.trust >= -20) {
					r += `<span class="trust dec">增加了${his}对你的恐惧。</span>`;
				} else {
					r += `<span class="trust dec">增加了${his}对你的惊惧。</span>`;
				}
			} else {
				r += `一次没有持久影响的事件。`;
			}
			slave.trust += vignette.effect;
		} else if (vignette.type === "health") {
			if (vignette.effect > 0) {
				r += `<span class="health inc">改善${his}的健康。</span>`;
				improveCondition(slave, 2 * vignette.effect);
			} else if (vignette.effect < 0) {
				r += `<span class="health dec">影响${his}的健康。</span>`;
				healthDamage(slave, 2 * vignette.effect);
			} else {
				r += `一次没有持久影响的事件。`;
			}
		} else {
			if (vignette.effect > 0) {
				r += `<span class="reputation inc">让你赢得了一点声望。</span>`;
			} else if (vignette.effect < 0) {
				r += `<span class="reputation dec">让你失去一点声望。</span>`;
			} else {
				r += `一次没有持久影响的事件。`;
			}
			repX(Math.trunc(FuckResult * vignette.effect * 0.1), "vignette", slave);
			incomeStats.rep += Math.trunc(FuckResult * vignette.effect * 0.1);
		}
	}

	/**
	 * Checks for pregnancy
	 * @param {FC.SlaveState} slave
	 */
	function pregnancy(slave) {
		if (!canGetPregnant(slave) || slave.eggType !== "human") {
			return;
		}
		const fertileUseCount = slave.mpreg === 1 ? analUse : vaginalUse;
		if (fertileUseCount < 1) {
			return;
		}
		const pregChance = Math.log(fertileUseCount + 1) * (V.reproductionFormula ? 10 : 7.5);
		if (jsRandom(0, 99) < pregChance) {
			let customerDesc = `a customer`;
			if (fertileUseCount > 100) {
				customerDesc = `scores of customers`;
			} else if (fertileUseCount > 50) {
				customerDesc = `many customers`;
			} else if (fertileUseCount > 10) {
				customerDesc = `several customers`;
			} else if (fertileUseCount > 1) {
				customerDesc = `customers`;
			}
			App.EndWeek.saVars.addPregEvent(slave, SID.CITIZEN, `由于 ${customerDesc} 射入 ${his} 可受孕的 ${slave.mpreg === 1 ? anusDesc(slave, true) : vaginaDesc(slave, true)}，<span class="pregnant">${he} 已经怀孕。</span>`);
		} else if (isVirile(slave) && isFertile(slave) && slave.preg !== -1 && slave.geneMods.aggressiveSperm === 1 && canBreed(slave, slave) && ((slave.chastityVagina === 0 && slave.dick === 0) || (slave.chastityPenis === 0 && slave.dick > 0))) { // Possible Self Impreg, aggressive sperm ignores chastity
			let baseCum = cumAmount(slave); // DL
			const loadAmount = baseCum / 7;
			if (slave.dick > 0) { // Cumming inside others significantly reduces risk
				baseCum *= (1 - (0.80 * (Math.min((loadAmount * penetrativeUse), baseCum) / baseCum))); // Up to 80% reduction of base cum amount
			}
			if (isHorny(slave)) {
				baseCum *= 1.1;
			} else {
				baseCum *= (slave.energy / 100);
			}
			let chance = Math.log(baseCum + 1) * 5;
			if (slave.dick === 0) { // Increased chance if no dick (cumming is messier)
				chance *= 1.1;
			}
			if (!canWalk(slave)) {
				chance *= 1.1;
			}
			if (jsRandom(0, 999) < chance) { // Ends up being about 1% at 7DL of cum -> 3.2% at 700DL of cum, but will be lower as it relies on the previous preg event not triggering.
				App.EndWeek.saVars.addPregEvent(slave, slave.ID, `由于 ${his} 攻势猛烈的精子抵达 ${his} 肥沃的 ${slave.mpreg === 1 ? `anal womb` : `womb`}, <span class="pregnant">${he} has become pregnant with ${his} own child.</span>`);
			}
		}
	}
};
