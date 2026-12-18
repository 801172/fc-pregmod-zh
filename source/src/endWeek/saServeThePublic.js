/**
 * @param {FC.ReportSlave} slave
 * @returns {string}
 */
App.SlaveAssignment.serveThePublic = function saServeThePublic(slave) {
	const {
		he, him, his, hers, himself, girl, He, His, loli
	} = getPronouns(slave);
	const arcology = V.arcologies[0];
	const arcologyInfo = new App.Utils.Arcology(arcology);
	let r = ` `;

	let cervixPump = 0;

	let oralUse;
	let analUse;
	let vaginalUse;
	let mammaryUse;
	let penetrativeUse;

	const incomeStats = gatherStatistics(slave);

	// Does the customer know slave is fertile? Either biometrics is active or slave has a preg fetish and will advertise this.
	const customerKnowsFertile = fertKnown(slave) &&
		isFertile(slave) &&
		slave.pregKnown === 0 &&
		(slave.collar === "preg biometrics" || slave.fetish === Fetish.PREGNANCY || slave.sexualFlaw === SexualFlaw.BREEDER);

	if (slave.assignment === Job.CLUB) {
		// By being at the end, every slave after the first will get a bonus. By moving it up, the first can enjoy it too. slaveJobValues() checks Edo Revivalist, so here we are.
		applyFSDecoration(slave);
	}
	addRep(slave);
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
	sexualSatiation(slave);
	if (V.showVignettes === 1) {
		assignmentVignette(slave);
	}
	pregnancy(slave);

	return r;


	/**
	 * @param {FC.SlaveState} slave
	 * @returns {FC.SlaveStatisticData}
	 */
	function gatherStatistics(slave) {
		const facility = (slave.assignment === Job.CLUB || slave.assignment === Job.DJ) ? V.facility.club : undefined;
		const incomeStats = getSlaveStatisticData(slave, facility);
		incomeStats.customers = slave.sexAmount;
		return incomeStats;
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function jobPreface(slave) {
		if (slave.devotion > 95 || slave.energy > 95) {
			r += `enthusiastically serves`;
		} else if (slave.devotion > 50) {
			r += `willingly serves`;
		} else if (slave.devotion > 20) {
			r += `obediently serves`;
		} else if (slave.trust < -20) {
			r += `reluctantly serves`;
		} else {
			r += `is forced to serve`;
		}
		r += ` the public.`;
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function bonusMultiplierText(slave) {
		if (V.club > 0) {
			if ((V.universalRulesFacilityWork === 1 && slave.assignment === Job.PUBLIC && V.clubSpots > 0) || (slave.assignment === Job.CLUB)) {
				if (slave.assignment === Job.PUBLIC) {
					r += ` 由于${V.clubName}里有多余的空间，${he}在那里滥交。`;
				}
				// ads
				if (V.clubAdsSpending !== 0) {
					const adCats = App.Ads.Categories; // for brevity
					if (V.clubAdsStacked === 1 && adCats.assetSize.classifySlave(slave) === 1) {
						r += ` ${His}丰满的身材符合${V.clubName}的广告宣传，让${him}获得更多关注。`;
					} else if (V.clubAdsStacked === -1 && adCats.assetSize.classifySlave(slave) === -1) {
						r += ` ${His}苗条的身材符合${V.clubName}的广告宣传，让${him}获得更多关注。`;
					}
					if (V.clubAdsPreg === 1 && adCats.preg.classifySlave(slave) === 1) {
						r += ` ${His}孕态的身形符合${V.clubName}的广告宣传，让${him}获得更多关注。`;
					} else if (V.clubAdsPreg === -1 && adCats.preg.classifySlave(slave) === -1) {
						r += ` ${His}平坦的腹部符合${V.clubName}的广告宣传，让${him}获得更多关注。`;
					}
					if (V.clubAdsModded === 1 && adCats.mods.classifySlave(slave) === 1) {
						r += ` 像${hers}这样的身体艺术是一大吸引力。`;
					} else if (V.clubAdsModded === -1 && adCats.mods.classifySlave(slave) === -1) {
						r += `像${hers}这样非常干净的身体是一大吸引力。`;
					}
					if (V.clubAdsImplanted === 1 && adCats.assetOrigin.classifySlave(slave) === 1) {
						r += `许多市民来到 ${V.clubName}，想要与像 ${him} 这样的塑料妓女发生关系。`;
					} else if (V.clubAdsImplanted === -1 && adCats.assetOrigin.classifySlave(slave) === -1) {
						r += ` 许多市民来到 ${V.clubName}，想勾搭像 ${him} 这样的天然 ${girl}。`;
					}
					if (V.clubAdsOld === 1 && adCats.age.classifySlave(slave) === 1) {
						r += ` ${He}非常适合${V.clubName}，${V.clubName}的存在几乎就是为了给公民配对成熟奴隶。`;
					} else if (V.clubAdsOld === -1 && adCats.age.classifySlave(slave) === -1) {
						r += ` ${He}非常适合${V.clubName}，${V.clubName}的存在几乎就是为了给公民配对年轻奴隶。`;
					} else if (V.clubAdsOld === -2 && adCats.age.classifySlave(slave) === -2) {
						r += ` ${He}非常适合${V.clubName}，${V.clubName}的存在几乎就是为了给公民配对青少年奴隶。`;
					} else if (V.clubAdsOld === -3 && adCats.age.classifySlave(slave) === -3) {
						r += ` ${He}非常适合${V.clubName}，${V.clubName}的存在几乎就是为了给公民配对${loli}奴隶。`;
					}
					if (V.clubAdsXX === 1 && adCats.genitalia.classifySlave(slave) === 1) {
						r += ` 几乎所有来到${V.clubName}的人都在寻找一个像${him}一样的${girl}来性交。`;
					} else if (V.clubAdsXX === -1 && adCats.genitalia.classifySlave(slave) === -1) {
						r += ` 几乎每个来找 ${V.clubName} 的人都想插一个被肛交时会高潮的 ${girl}。`;
					}
				}
				if ((slave.hears === -1 && slave.earwear !== "hearing aids") || (slave.hears === 0 && slave.earwear === "muffling ear plugs") || (slave.hears === -2)) {
					r += ` ${His}无法跟上音乐节奏，这让想寻欢作乐的人非常扫兴。`;
				}
				if (S.DJ) {
					const DJpronouns = getPronouns(S.DJ);
					if (DJRepBonus() > 0) {
						if (slave.assignment === Job.PUBLIC) {
							r += ` Working`;
						} else {
							r += ` Living and working`;
						}
						r += ` 离开俱乐部后，${he}落入${SlaveFullName(S.DJ)}的 `;
						if (DJRepBonus() < 0.1) {
							r += `completely inept`;
						} else if (DJRepBonus() < 0.2) {
							r += `unskilled`;
						} else if (DJRepBonus() < 0.3) {
							r += `skillful`;
						} else {
							r += `masterful`;
						}
						r += ` leadership.`;
						if (S.DJ.face > 40 && (S.DJ.intelligence + S.DJ.intelligenceImplant > 50)) {
							if (slave.devotion > 20) {
								r += `这位 DJ 是位如此惊艳的歌姬，${he} 被 ${DJpronouns.possessive} 的魅力所席卷，并尽 ${his} 最大努力成为 ${DJpronouns.possessive} 随行团队中称职的一员。`;
							}
						}
						if (V.DJignoresFlaws !== 1) {
							if (!App.Data.misc.paraphiliaList.includes(slave.sexualFlaw) && slave.sexualFlaw !== SexualFlaw.NONE && jsRandom(1, 100) > 90) {
								r += ` ${SlaveFullName(S.DJ)}成功<span class="flaw break">破除</span> ${his}的${slave.slaveName}项性缺陷。`;
								slave.sexualFlaw = SexualFlaw.NONE;
							} else if (slave.behavioralFlaw !== BehavioralFlaw.NONE && jsRandom(1, 100) > 90) {
								r += ` ${SlaveFullName(S.DJ)}成功<span class="flaw break">破除</span> ${his}的${slave.slaveName}项缺陷。`;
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
	 *
	 */
	function usageCountDescriptions(slave) {
		r += ` ${His} 的外貌吸引了 ${slave.sexAmount} 名公众（每天 ${Math.trunc(slave.sexAmount / 7)} 名）`;
		if (slave.sexAmount > 160) {
			r += `, so many that `;
			if (canDoVaginal(slave) && canDoAnal(slave)) {
				r += `${his}的每个洞都`;
			} else if (canDoVaginal(slave) || canDoAnal(slave)) {
				r += `${his}每一个可用的洞都被`;
			} else {
				r += `${his}的嘴以及任何能塞进阴茎的地方都`;
			}
			r += ` 经常被多个阴茎填充`;
		} else if (slave.sexAmount > 140) {
			r += `，数量如此之多，以至于${he}花了${his}大部分时间被人轮奸`;
		} else if (slave.sexAmount > 120) {
			r += `, so many that citizens often `;
			if (canDoAnal(slave) || canDoVaginal(slave)) {
				r += `spitroasted`;
			} else {
				r += `double-teamed`;
			}
			r += ` the slut`;
		} else if (slave.sexAmount > 100) {
			r += `，多到${he}频繁同时与多名市民发生性关系`;
		} else if (slave.sexAmount > 70) {
			r += `，多到${he}偶尔会同时与多名市民发生性关系`;
		}
		r += `. Most of them `;
		if (slave.sexQuality > 15) {
			r += `${his}手中的软泥`;
			if (hasBothArms(slave) || !hasAnyArms(slave)) {
				r += `s`;
				if (!hasAnyArms(slave)) {
					r += `, so to speak`;
				}
			}
			r += `.`;
		} else if (slave.sexQuality > 10) {
			r += `非常享受${his}的服务。`;
		} else if (slave.sexQuality > 5) {
			r += `enjoyed ${his} 身体。`;
		} else {
			r += `liked using ${him}.`;
		}
		const pMod = App.SlaveAssignment.PartTime.efficiencyModifier(slave);
		if (pMod < 1) {
			const loss = Math.ceil((slave.sexAmount / pMod) * (1 - pMod));
			r += ` 由于 ${his} 的兼职工作，${he} 服务 ${loss} 的次数比 ${he} 正常情况下要少。`;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function comingOfAge(slave) {
		if (slave.physicalAge === V.minimumSlaveAge && slave.physicalAge === V.fertilityAge && canGetPregnant(slave, !fertKnown(slave)) && (arcologyInfo.fsActive('FSRepopulationFocus') || arcologyInfo.fsActive('FSGenderFundamentalist')) && !arcologyInfo.fsActive('FSRestart')) {
			if (slave.birthWeek === 0) {
				r += ` ${He}本周刚满${V.minimumSlaveAge}岁，使${him}的人气与吸引力都获得了巨大提升。${He}预计很快也会具备生育能力，市民们争相想要占据${his}的新鲜子宫，这又为${him}带来了额外的提升。`;
			} else if (slave.birthWeek < 4) {
				r += ` 这仍是允许付费与${him}发生性关系的第一个月，使${him}的人气和吸引力都得到提升。${He}本月也被预计将进入受孕期，而${his}的子宫仍未受孕，这给${him}带来了额外加成。`;
			}
		} else if (slave.physicalAge === V.minimumSlaveAge) {
			if (slave.birthWeek === 0) {
				r += ` ${He}本周刚满${V.minimumSlaveAge}岁，使${him}的人气和吸引力都大幅提升。`;
			} else if (slave.birthWeek < 4) {
				r += `这仍然是允许支付以与 ${him} 发生性关系的第一个月，使 ${him} 的受欢迎程度和吸引力都得到了提升。`;
			}
		} else if (slave.physicalAge === V.fertilityAge && canGetPregnant(slave, !fertKnown(slave)) && (arcologyInfo.fsActive('FSRepopulationFocus') || arcologyInfo.fsActive('FSGenderFundamentalist'))) {
			if (slave.birthWeek === 0) {
				r += `预计${He}很快便会具备生育能力，市民们争相要占有${his}新鲜的子宫，这令${him}的人气与吸引力都大增。`;
			} else if (slave.birthWeek < 4) {
				r += `这仍是预计 ${he} 会变得可受孕的第一个月，而 ${his} 的子宫仍未被占用，使 ${him} 的人气和吸引力都得到提升。`;
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function mentalEffects(slave) {
		if (slave.behavioralQuirk === BehavioralQuirk.ADVOCATE) {
			r += ` ${slave.slaveName} <span class="devotion inc">真的很享受</span>能够与新人分享 ${his} 皈依者对奴隶制的热情。`;
			slave.devotion += 1;
		} else if (slave.behavioralQuirk === BehavioralQuirk.FUNNY) {
			r += ` ${slave.slaveName} <span class="devotion inc">真的很享受</span>让这么多人发笑。`;
			slave.devotion += 1;
		}
		if (slave.sexualQuirk === SexualQuirk.TEASE) {
			r += ` ${slave.slaveName} <span class="trust inc">信任你为${him}分配一份能让${him}有机会挑逗和调情的工作的判断</span>。`;
			slave.trust += 1;
		}
		if (slave.assignment === Job.CLUB && slave.devotion > 50) {
			r += ` 离你如此遥远，<span class="mediumorchid">削弱了${his}对你的强烈忠诚。</span>`;
		}
	}

	/**
	 * @param {FC.ReportSlave} slave
	 */
	function physicalEffects(slave) {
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
			r += `，</span>妨碍了${his}吸引和取悦市民的能力。`;
		}
		if (slave.assignment === Job.CLUB) {
			if (slaveResting(slave)) {
				r += ` ${He}减少了在${V.clubName}接客的时间，以便<span class="health inc">弥补${his}休息不足。</span>`;
			} else if (slave.health.tired + 15 >= 90 && !willWorkToDeath(slave)) {
				r += ` ${He}试图因${his}疲惫而拒绝市民，但几乎无法阻止这种情况或由此产生的 `;
				if (S.DJ) {
					r += `<span class="trust dec">严厉惩罚</span>，由${S.DJ.slaveName}执行。${His} <span class="devotion dec">不情愿</span>被你警觉的DJ化解，使市民永远无法察觉${his}的意图。`;
				} else {
					r += `<span class="trust dec">严厉惩罚。</span> ${He} <span class="devotion dec">故意表现不佳，</span>选择${his}整体福祉而非后果，<span class="reputation dec">激怒市民并损害该机构的形象。</span>`;
					repX(forceNeg(50), "disobedience", slave);
				}
				slave.devotion -= 10;
				slave.trust -= 5;
			} else {
				r += ` It gets tiring `;
				if (hasBothLegs(slave)) {
					r += `整天跳舞和做爱，`;
				} else {
					r += `作为一位受欢迎的荡妇， `;
				}
				r += `于是${he}结束了${his}的轮班，<span class="health dec">渴望入睡。</span>`;
			}
			tired(slave);
		} else if (slave.assignment === Job.PUBLIC) {
			if (slaveResting(slave)) {
				r += ` ${He}减少了服务时间，以<span class="health inc">弥补${his}休息不足。</span>`;
			} else if (slave.health.tired + 15 >= 90 && !willWorkToDeath(slave)) {
				r += ` ${He}试图因${his}疲惫而拒绝市民，但几乎无法避免这种情况或由此产生的 `;
				if (V.club > 0 && V.universalRulesFacilityWork === 1 && V.clubSpots > 0 && S.DJ) {
					r += `<span class="trust dec">严厉惩罚</span>，由${S.DJ.slaveName}执行。${His} <span class="devotion dec">不情愿</span>被你警觉的DJ化解，使市民永远无法察觉${his}的意图。`;
				} else {
					r += `<span class="trust dec">严厉惩罚。</span> ${He} <span class="devotion dec">故意表现不佳，</span>选择${his}整体福祉而非后果，<span class="reputation dec">引发事端并损害你公仆的形象。</span>`;
					repX(forceNeg(100), "disobedience", slave);
				}
				slave.devotion -= 10;
				slave.trust -= 5;
			} else {
				r += ` 做一个受欢迎的妓女真的很累，${he}结束了${his}的轮班，<span class="health dec">迫不及待地想睡觉。</span>`;
			}
			tired(slave);
		}

		if (slave.assignment !== Job.CLUB) {
			if (slave.curatives > 0 || slave.inflationType === InflationLiquid.CURATIVE) {
				r += ` The drugs `;
				if (slave.inflationType === InflationLiquid.CURATIVE) {
					r += `${he} 腹中怀着 ${his}`;
				} else {
					r += `${he}'s on`;
				}
				r += ` 保护 ${him} 免受作为妓女的磨损。 `;
			} else if (slave.health.condition < -50) {
				r += ` 在身体状况极差的情况下，还要承受被当作妓女的压力，对${him}来说<span class="health dec">非常艰难。</span>`;
			} else if (slave.health.condition < -20 && jsRandom(1, 100) > 50) {
				r += `在身体状况不佳的情况下，作为妓女所带来的压力对${him}来说是<span class="health dec">巨大的负担。</span>`;
			} else if (slave.vagina < 0) {
				if (slave.minorInjury === 0) {
					r += ` ${He} 是如此优秀的公共服务者，以至于 ${he} 能够应对作为 ${SlaveTitle(slave)} 的 slut 的压力。`;
				} else {
					r += `作为${SlaveTitle(slave)}妓女的压力对${him}来说是<span class="health dec">难以承受的。</span>`;
				}
			} else if (slave.vagina > 0 && !canDoVaginal(slave)) {
				if (canDoAnal(slave)) {
					if (slave.minorInjury === 0) {
						r += `${He}的性能力如此之强，以至于${he}能够承受只能进行肛交和口交所带来的压力。`;
					} else {
						r += ` 被限制只能进行肛交和口交的压力对${him}来说<span class="health dec">很难承受。</span>`;
					}
				} else {
					if (slave.minorInjury === 0) {
						r += `${He}的性能力如此之强，以至于${he}能够承受只能进行口交所带来的压力。`;
					} else {
						r += ` 被限制只能口交的压力 <span class="health dec">对 ${him} 来说很沉重。</span>`;
					}
				}
			}
			if (slave.minorInjury !== 0) {
				if (slave.minorInjury === "sore ass") {
					r += `与一个粗心的市民进行粗暴的肛交，让${him}留下了<span class="health dec">${slave.minorInjury}。</span>`;
					r += minorInjuryResponse(slave);
				} else if (slave.minorInjury === "black eye") {
					r += ` 一名暴力的市民给 ${him} 留下了 <span class="health dec">${slave.minorInjury}。</span>`;
					r += minorInjuryResponse(slave);
				} else if (slave.minorInjury === "split lip") {
					r += ` 一名施虐的市民给 ${him} 留下了 <span class="health dec">${slave.minorInjury}。</span>`;
					r += minorInjuryResponse(slave);
				} else if (slave.minorInjury === "bad bruise") {
					r += ` 一名粗鲁的市民给 ${him} 留下了 <span class="health dec">${slave.minorInjury}。</span>`;
					r += minorInjuryResponse(slave);
				} else {
					r += ` 持续不断的性爱劳作让 ${him} 落得一个 <span class="health dec">${slave.minorInjury}。</span>`;
				}
			}
		}

		if (canDoVaginal(slave)) {
			if (slave.vagina === 0) {
				if (slave.aphrodisiacs > 1 || slave.inflationType === InflationLiquid.APHRO) {
					r += ` ${His} 的处女之身归于 <span class="green">最配得上这份奴隶初夜礼物的市民。</span> ${He}体内充满催情药，以至于 ${he} <span class="devotion inc">享受这段经历。</span> <span class="virginity loss">${His} 的小穴如今已被开苞。</span>`;
					slave.devotion += 4;
					slave.vagina = 1;
				} else if (slave.devotion > 20) {
					r += ` ${His} 的童贞归属于 <span class="green">最配得上这份奴隶初夜礼物的公民</span>。以这种方式失去 ${his} 童贞 <span class="devotion inc">确认了 ${his} 对你的臣服。</span> <span class="virginity loss">${His} 的小穴现在被开苞了。</span>`;
					slave.devotion += 4;
					slave.vagina = 1;
				} else {
					r += ` ${His} 的童贞归属于 <span class="green">最配得上这份奴隶初夜礼物的公民</span>。${He} 试图反抗，而因强奸失去 ${his} 童贞让 ${him} <span class="devotion dec">憎恨</span> 并 <span class="trust dec">恐惧</span> 你至极。 <span class="virginity loss">${His} 的小穴现在被开苞了。</span>`;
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
					r += ` ${His} 紧致的小肛门归属于 <span class="green">最显赫的公民</span>，以示对肛门处女的兴趣。${He} 体内满是催情药，以至于 ${he} <span class="devotion inc">很享受这段经历。</span> ${His} 的新鲜屁眼被操了一整周，到最后 <span class="virginity loss">${he} 都坐不下来。</span>`;
					slave.devotion += 4;
					slave.anus = 2;
				} else if (slave.devotion > 20) {
					r += ` ${His} 紧致的小肛门归属于 <span class="green">最显赫的公民</span>，以示对肛门处女的兴趣。痛苦与屈辱 <span class="devotion inc">确认了 ${his} 对你的臣服。</span> ${His} 的新鲜屁眼被操了一整周，到最后 <span class="virginity loss">${he} 都坐不下来。</span>`;
					slave.devotion += 4;
					slave.anus = 2;
				} else {
					r += ` ${His}紧致的小肛门被送给<span class="green">最显赫的市民</span>，以表示对肛门处女的兴趣。痛苦与屈辱加深了${his}<span class="devotion dec">对你的仇恨</span>和<span class="trust dec">恐惧</span>。${His}鲜嫩的肛门被操了整整一周，到最后<span class="virginity loss">${he}都坐不下来。</span>`;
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
	 *
	 */
	function slaveSkills(slave) {
		let learnsProfSkills = true;
		let learnsSexSkills = true;
		let skillIncrease;
		if (slave.aphrodisiacs > 1 || slave.inflationType === InflationLiquid.APHRO) {
			r += ` 催情鸡尾酒让${him}欲火难耐，以至于不顾${his}的个人感受，${he}<span class="devotion inc">整周都与公众寻欢作乐。</span>在${his}药物迷醉的状态下，${he}记不清足够的内容来学习性技巧。`;
			slave.devotion += 4;
			learnsProfSkills = false;
			learnsSexSkills = false;
		} else if (slave.fetish === Fetish.MINDBROKEN) {
			r += ` ${He}毫无抗拒地服务公众，但${his}头脑空空，记不住${he}经历的任何事情。`;
			learnsProfSkills = false;
			learnsSexSkills = false;
		} else {
			if (slave.devotion <= 20 && slave.energy <= 95) {
				if (slave.trust >= -20) {
					r += ` ${He}试图拒绝被当作公开的荡妇对待，因此${he}被迫屈从于公众的享用。${He}不情愿地学会了这份差事，并因一周的强奸而失去了一些${himself}，但记得足够清楚，知道<span class="devotion dec">你要负责，</span>而且<span class="trust dec">必要时可以强迫${him}。</span>`;
					slave.devotion -= 5;
					slave.trust -= 5;
				} else {
					r += ` ${He}表现得并不热情，学到的内容也少于一个愿意的妓女，但性奴役的习惯<span class="devotion inc">逐渐削弱了${his}的意志。</span>`;
					slave.devotion += 4;
				}
			}
		}

		if (isAmputee(slave)) {
			r += ` 由于${he}无法靠${his}自己行动，${he}被支在一张方便的桌子上，从那里卖弄风情……或者从上一个使用${him}的市民把${him}放下的任何地方。`;
		} else if (!canWalk(slave)) {
			r += `由于${he}无法行走，更别提跳舞了，${he}坐在靠近地面的凳子上调情，直到有市民愿意帮${him}回到包间。`;
		} else if (slave.skill.entertainment <= 30) {
			r += ` ${He}靠脱衣、挑逗和简单的舞蹈吸引了一些注意。`;
		} else if (slave.skill.entertainment <= 60) {
			r += ` ${He}以脱衣舞、调情和情色舞蹈吸引更多关注。`;
		} else if (slave.skill.entertainment < 100) {
			r += ` ${He}以撩人的暗示和挑逗的脱衣舞吸引大量关注。`;
		} else {
			r += ` ${He} 以巧妙的调情和世界级的色情舞蹈吸引大众关注。`;
		}

		if (App.Data.Careers.General.entertainment.includes(slave.career)) {
			r += ` ${He}在${he}成为奴隶之前，从${his}的生活中获得了娱乐方面的经验，使${him}更有效。`;
		} else if (slave.skill.entertainer >= Constant.MASTERED_XP) {
			r += ` ${He}因为你工作而学会了取悦他人，使${him}更有效。`;
		}

		if (learnsProfSkills === true) {
			if (slave.skill.entertainment < 100) {
				skillIncrease = 7 + (Math.floor(slave.devotion / 30) + Math.floor((slave.intelligence + slave.intelligenceImplant) / 32));
				if (skillIncrease > 0) {
					r += ` ${He} 作为公共妓女获得经验。`;
					r += ` ${slaveSkillIncrease('entertainment', slave, skillIncrease)}`;
				}
			}

			if (!App.Data.Careers.General.entertainment.includes(slave.career) && slave.skill.entertainer < Constant.MASTERED_XP) {
				let maxSkillIncrease = 3 + Math.floor(slave.devotion / 15) + Math.ceil((slave.intelligence + slave.intelligenceImplant) / 15);
				if (maxSkillIncrease >= 1) {
					slave.skill.entertainer += jsRandom(1, maxSkillIncrease);
				}
			}

			if (slave.skill.entertainment > jsRandom(50, 99) && slave.skill.whoring < 50) {
				skillIncrease = (1 + Math.floor(slave.devotion / 45) + Math.floor((slave.intelligence + slave.intelligenceImplant) / 64));
				if (skillIncrease > 0) {
					r += ` ${His}的娱乐能力让${him}更好地理解了${his}<span class="skill inc">身体作为性对象的价值。</span>`;
					slave.skill.whoring += skillIncrease;
				}
			}
		}

		if ((slave.skill.oral >= 100) && ((slave.skill.anal >= 100) || !canDoAnal(slave)) && ((slave.skill.vaginal >= 100) || !canDoVaginal(slave)) && (slave.skill.penetrative >= 100 || penetrativeSocialUse(slave) <= 0)) {
			learnsSexSkills = false;
			r += ` ${He}是一位<span class="slave skill">性爱大师</span> `;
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
			r += ` 魅力只留给<span class="green">最显赫的市民。</span> 当${he}不`;
			if (slave.sexAmount > 70 && jsRandom(1, 3) === 1) {
				r += `getting gangbanged,`;
			} else if (adjustedPenSkill(slave, true) >= 100 && canPenetrate(slave) && jsRandom(1, 3) === 1) {
				r += `plunging ${his} `;
				if (slave.prestige > 1 || slave.porn.prestige > 2) {
					r += `coveted`;
				} else {
					r += `renowned`;
				}
				r += ` cock into some lucky hole,`;
			} else if (canDoVaginal(slave) && jsRandom(1, 2) === 1) {
				r += `用${his}取悦上流社会 `;
				if (slave.prestige > 1 || slave.porn.prestige > 2) {
					r += `prestigious`;
				} else {
					r += `popular`;
				}
				r += ` pussy,`;
			} else if (jsRandom(1, 3) === 1 && canDoAnal(slave)) {
				r += `可自由使用${his} `;
				if (slave.prestige > 1 || slave.porn.prestige > 2) {
					r += `legendary`;
				} else {
					r += `notorious`;
				}
				r += ` anus,`;
			} else {
				r += `送出${his}中的一个 `;
				if (slave.prestige > 1 || slave.porn.prestige > 2) {
					r += `famous`;
				} else {
					r += `top-tier`;
				}
				r += ` blowjobs,`;
			}
			r += ` ${he} 提供私人训练和性治疗。`;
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
			if (canDoAnal(slave)) {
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
				r += ` ${His} <span class="skill inc">${toSentence(weakSkills)}技能得到提升，</span>符合公民的需求`;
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
	 *
	 */
	function publicReactions(slave) {
		if ((slave.rules.release.masturbation === 0 && !App.Utils.hasFamilySex(slave) && slave.rules.release.slaves === 0) && slave.rules.reward !== "orgasm") {
			r += ` ${He} 是个更好的 slut，因为公共服务是 ${his} 主要的性出口。`;
		}

		if (totalRelatives(slave) > 0) {
			let children = getSlaves().filter((s) => areRelated(slave, s) && (s.assignment === slave.assignment));
			if (children.size > 1) {
				r += ` 由于${his}的亲戚${toSentence(children.map(s => s.slaveName))}也是公开的荡妇，${he}获得了额外关注。`;
			} else if (children.size > 0) {
				r += `因为${his} ${relativeTerm(slave, children.atIndex(0).value)}，${children.atIndex(0).value.slaveName}，也是一个公开的妓女，所以${he}获得了额外的关注。`;
			}
			if (children.size > 0) {
				if (arcology.FSEgyptianRevivalist > 20) {
					r += `市民们对于能够像古埃及人那样参与乱伦性行为感到非常兴奋。`;
				} else if (arcology.FSEgyptianRevivalistIncestPolicy === 1) {
					r += ` 市民们对能够参与乱伦性行为感到非常兴奋。`;
				}
			}
		}
		if (slave.relationship > 0) {
			const partner = getSlave(slave.relationshipTarget);
			if (partner && slave.assignment === partner.assignment) {
				r += ` ${His} ${relationshipTerm(slave)} ${partner.slaveName} 也在为公众服务，而且他们合作得很好。`;
			}
		} else if (slave.relationship === -1) {
			r += ` ${He} 依靠市民想要 fuck ${him} 的欲望来获得情感支持，使 ${him} 成为一个优秀但偶尔令人不安的 slut。`;
		}
		if (slave.rivalry !== 0) {
			const rival = getSlave(slave.rivalryTarget);
			if (rival && slave.assignment === rival.assignment) {
				r += ` ${He}效率稍低，因为${his}与${rival.slaveName}互相讨厌。`;
			}
		}

		if (slave.minorInjury !== 0) {
			r += ` 由于${his}受了轻伤，${He}吸引的人变少了。`;
		}

		if ((slave.hears === -1 && slave.earwear !== "hearing aids") || (slave.hears === 0 && slave.earwear === "muffling ear plugs") || (slave.hears === -2)) {
			r += ` ${His}听力障碍导致${him}错过潜在伴侣。`;
		}

		if (canTalk(slave)) {
			if (arcologyInfo.fsActive('FSSlaveProfessionalism') && slave.accent > 1) {
				r += ` ${His}对当地语言的蹩脚使用赶走了好奇的市民。`;
			} else if (slave.voice > 2) {
				if (slave.voiceImplant > 0) {
					r += ` ${His}尖细的荡妇嗓音提升了${his}的勾引效果。`;
				} else {
					r += ` ${His}高亢、少女般的嗓音提高了${his}的挑逗效果。`;
				}
			} else if (slave.voice === 1) {
				r += ` 大多数市民觉得 ${his} 低沉的嗓音缺乏吸引力，这让 ${him} 更难成功调情。`;
			}
		}

		const modScore = SlaveStatsChecker.modScore(slave);
		if (arcology.FSTransformationFetishist > 20 || arcology.FSDegradationist > 20) {
			if ((modScore.total > 15) || (modScore.piercing > 8 && modScore.tat > 5)) {
				r += `公众迷恋身体改造，觉得${hers}很迷人。`;
			} else if (modScore.total > 7) {
				r += `公众迷恋身体改造，觉得${hers}很有趣。`;
			}
		} else if (arcology.FSBodyPurist > 20 || arcology.FSPaternalist > 20) {
			if (modScore.total <= 7) {
				r += `公众不赞成身体改造，并对${he}在这方面保持原装感到满意。`;
			} else {
				r += ` 公众不赞成身体改造，并认为${hers}缺乏吸引力。`;
			}
		} else {
			if ((modScore.total > 15) || (modScore.piercing > 8 && modScore.tat > 5)) {
				r += ` ${He}有太多身体艺术，以至于大多数潜在顾客认为${he}不需要更多了。`;
			} else if (slave.piercing.corset.weight !== 0 || modScore.piercing >= 3 || modScore.tat >= 2) {
				r += ` ${His}身体彩绘有助于吸引顾客随意使用${him}。`;
			}
		}

		if (slave.aphrodisiacs > 1 || (slave.inflationType === InflationLiquid.APHRO && slave.inflation > 1)) {
			r += `在如此强烈的春药剂量下，${he}迫不及待地等待每个市民与${him}发生关系。`;
			if (slave.inflationType === InflationLiquid.APHRO && canDoAnal(slave)) {
				r += `这种情况几乎从未停止过，因为任何与${his}肛交的人都会受到${his}腹腔内春药的影响。`;
			}
		} else if (slave.aphrodisiacs > 0 || (slave.inflationType === InflationLiquid.APHRO)) {
			r += ` 在使用春药时，${he} 会与每一位市民达到高潮。`;
			if (slave.inflationType === InflationLiquid.APHRO && canDoAnal(slave)) {
				r += `这种情况经常发生，因为任何与${his}肛交的人都会受到${his}腹腔内春药的轻微影响。`;
			}
		} else if (slave.devotion > 95) {
			r += ` ${He}如此尽职，${he}会尽${his}最大努力，让每位市民都满意。`;
		} else if (slave.devotion > 50) {
			r += ` ${He}如此忠诚，以至于${he}努力取悦公民。`;
		} else if (slave.trust < -20) {
			r += ` ${He}害怕你，所以${he}努力取悦公民。`;
		} else {
			r += ` ${He}既不爱你也不怕你，因此不够努力工作，是个差劲的妓女。`;
		}

		if (isStacked(slave)) {
			if (arcologyInfo.fsActive('FSAssetExpansionist')) {
				r += ` ${His} 巨大而时尚的资产极受欢迎。`;
				if (canTalk(slave)) {
					if (slave.voice > 2) {
						r += ` ${His}尖细的嗓音强化了${his}的无脑性感形象，因此${he}表现得更出色。`;
					}
				}
			} else if (arcology.FSSlimnessEnthusiast >= 20) {
				r += ` ${He}因${his}的丰满身材而很少受到关注，因为许多市民觉得那令人恶心。`;
			} else {
				r += ` 公众喜爱${his}丰满的胸部。`;
			}
			if (arcologyInfo.fsActive('FSGenderRadicalist')) {
				if (slave.dick > 0) {
					r += ` 对叠式妓女的全新需求让 ${him} 特别成功。`;
				}
			}
		}

		if (arcologyInfo.fsActive('FSPetiteAdmiration')) {
			if (heightPass(slave)) {
				r += ` ${His}娇小可爱的身材吸引了公众的目光。`;
			} else if (slave.height >= 170) {
				r += ` ${His} 身材高大，会让大多数市民反感。`;
			}
		} else if (arcologyInfo.fsActive('FSStatuesqueGlorification')) {
			if (heightPass(slave)) {
				r += ` ${His}高挑出众的身材吸引了公众的目光。`;
			} else {
				r += ` ${His} 身材矮小，会让大多数市民反感。`;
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
			r += ` ${His} 的晚期早衰症降低了 ${his} 的整体精力。`;
		} else if (slave.geneticQuirks.neoteny === 2 && slave.visualAge < V.minimumSlaveAge) {
			r += ` ${His}的幼态特征让一些人误以为实际上与${him}做爱是非法的。`;
		}

		if (arcology.FSGenderFundamentalistLawBeauty + arcology.FSGenderRadicalistLawBeauty > 0) {
			if (genderLawPass(slave) === 1) {
				if (arcologyInfo.fsActive('FSAssetExpansionist')) {
					r += ` 公众喜爱 ${his} 时尚而女性化的身材。`;
				} else {
					r += ` 公众喜爱${his}那光滑纤细的少女身材。`;
				}
				if (canTalk(slave) && slave.voice > 2) {
					r += ` ${His}尖细的嗓音强化了${his}的少女形象，因此${he}表现得更出色。`;
				}
			}
		} else if (arcology.FSSlimnessEnthusiastLaw === 1) {
			if (slimLawPass(slave) === 1) {
				r += ` 公众欣赏${his}时尚纤细的小巧身材。`;
				if (canTalk(slave) && slave.voice > 2) {
					r += ` ${His}尖细的嗓音强化了${his}的少女形象，因此${he}表现得更出色。`;
				}
			}
		} else if (arcology.FSHedonisticDecadenceLaw2 === 1) {
			if (slave.boobs >= 2000 && slave.butt >= 5 && slave.weight > 95) {
				r += ` 公众喜爱${his}那时髦丰满的身材。`;
				if (canTalk(slave) && slave.voice > 2) {
					r += ` ${His}尖细的嗓音强化了${his}的女性化形象，因此${he}表现得更出色。`;
				}
			}
		} else {
			if (slave.boobs < 500 && slave.butt < 3) {
				if (slave.muscles <= 30 && !arcologyInfo.fsActive('FSPhysicalIdealist') && slave.weight <= 10 && !arcologyInfo.fsActive('FSHedonisticDecadence')) {
					if (arcology.FSSlimnessEnthusiast > 20) {
						r += ` 公众欣赏${his}时尚纤细的小巧身材。`;
					} else {
						r += ` 公众喜爱${his}那光滑纤细的少女身材。`;
					}
					if (canTalk(slave) && slave.voice > 2) {
						r += ` ${His}尖细的嗓音强化了${his}的少女形象，因此${he}表现得更出色。`;
					}
				} else if (arcologyInfo.fsActive('FSPhysicalIdealist')) { // no muscle malus for muscle loving societies
					if ((arcology.FSPhysicalIdealistStrongFat === 1 && slave.weight <= 30) || slave.weight <= 10) { // reduced weight malus for fat loving societies
						if (arcology.FSSlimnessEnthusiast > 20) {
							r += ` 公众欣赏${his}时尚纤细的小巧身材。`;
						} else {
							r += ` 公众喜爱${his}那光滑纤细的少女身材。`;
						}
						if (canTalk(slave) && slave.voice > 2) {
							r += ` ${His}尖细的嗓音强化了${his}的少女形象，因此${he}表现得更出色。`;
						}
					}
				} else if (arcologyInfo.fsActive('FSHedonisticDecadence') && slave.weight <= 30) { // reduced weight malus for fat loving societies
					if (arcology.FSHedonisticDecadenceStrongFat === 1 || slave.muscles <= 30) { // no muscle malus for muscle loving societies
						if (arcology.FSSlimnessEnthusiast > 20) {
							r += ` 公众欣赏${his}时尚纤细的小巧身材。`;
						} else {
							r += ` 公众喜爱${his}那光滑纤细的少女身材。`;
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
				r += ` 市民们蜂拥而至，想与${him}这样彻底的无脑尤物共度时光。`;
			}
		}

		if (slave.boobsImplant === 0 && slave.buttImplant === 0 && slave.waist >= -95 && slave.bellyImplant === -1 && slave.lipsImplant === 0 && slave.faceImplant < 30) {
			if (arcologyInfo.fsActive('FSBodyPurist')) {
				r += ` 凭借${his}纯天然、无植入物的外表，${he}非常受欢迎。`;
			} else if (arcology.FSTransformationFetishist >= 20) {
				r += ` 公众对${his}完全天然、没有植入物的外貌感到失望。`;
			} else {
				r += ` 一些眼光挑剔的人欣赏 ${his} 纯天然、无植入物的外观。`;
			}
		} else {
			if (arcologyInfo.fsActive('FSTransformationFetishist')) {
				r += ` 公众欣赏${his}被强化的身体。`;
			}
		}

		if (slave.nipples === NippleShape.FUCKABLE) {
			if (arcologyInfo.fsActive('FSTransformationFetishist')) {
				r += ` ${His} 可 fuck 的乳头让 ${him} 在那些没有这种身体改造的人中占了优势。`;
			} else {
				r += `${His}可被fuck的乳头吸引了一些更好奇的市民。`;
			}
		}

		if (slave.teeth === "removable") {
			if (V.policies.gumjobFetishism === 1) {
				r += ` 大多数使用 ${him} 的市民对 ${his} 无齿口交的能力相当满意。`;
			} else {
				r += ` ${he}因${his}无齿口交的能力而获得的额外关注，大致被对此感到厌恶的市民抵消了。`;
			}
		} else if (slave.teeth === "pointy") {
			if (V.policies.gumjobFetishism === 1) {
				r += `大多数使用${him}的市民发现${his}嘴里长满牙齿时都相当失望，但仍有一小撮人对${his}不寻常的牙科服务感兴趣。`;
			} else {
				r += ` ${he} 因 ${his} 尖牙而受到的额外关注，被那些被尖牙吓退的市民所抵消。`;
			}
		} else if (slave.teeth === "fangs") {
			if (V.policies.gumjobFetishism === 1) {
				r += `大多数使用${him}的市民发现${his}嘴里长满牙齿时都相当失望，但仍有一小撮人对${his}不寻常的牙科服务感兴趣。`;
			} else {
				r += ` ${he}因${his}獠牙而受到的额外关注，被那些被獠牙吓跑的市民所抵消。`;
			}
		} else {
			if (V.policies.gumjobFetishism === 1) {
				r += ` 大多数公众对${his}的牙齿没有长出来感到失望。`;
			}
		}

		if (slave.dick !== 0) {
			if (!arcologyInfo.fsActive('FSGenderRadicalist')) {
				r += ` ${He} 不那么受欢迎，因为很多市民更喜欢没有阴茎的妓女。`;
			} else if (arcology.FSGenderRadicalist < 50) {
				r += ` ${His}的阴茎吸引了一些市民，也让一些人失望；对${his}的受欢迎程度影响不大。`;
			} else {
				r += `绝大多数市民认为${his}的阴茎具有吸引力。`;
			}
		}

		if (slave.muscles > 95) {
			if (arcologyInfo.fsActive('FSPhysicalIdealist')) {
				r += ` 在 ${arcology.name} 的新文化中，${his} 的肌肉令人大为赞赏。`;
			} else {
				r += ` ${His} 的肌肉吓退了许多人，但有些人为了享受肌肉发达的奴隶什么都愿意做。`;
			}
		}

		if (isAmputee(slave)) {
			r += ` 很多人更喜欢与有四肢的人发生关系，但有些人非常享受与无助的截肢者发生关系。`;
		}

		if (slave.lactation > 0) {
			r += ` ${He} 吸引喜欢哺乳戏的市民，或者只是喜欢可以喝牛奶的妓女。`;
			slave.lactationDuration = 2;
			slave.boobs -= slave.boobsMilk;
			slave.boobsMilk = 0;
		}

		if (V.menstruation === 1 && arcologyInfo.fsActive('FSRepopulationFocus') && customerKnowsFertile) {
			if (slave.mpreg === 0 ? canDoVaginal(slave) && vaginalUse > 0 : canDoAnal(slave) && analUse > 0) {
				r += ` ${His} 本周的肥沃程度使 ${his} ${slave.mpreg === 0 ? 'pussy' : 'ass'} 额外诱人。`;
			}
		}

		if (slave.bellyPreg >= 1500 || App.Data.misc.fakeBellies.includes(slave.bellyAccessory) || slave.bellyImplant >= 1500) {
			if (arcologyInfo.fsActive('FSRepopulationFocus')) {
				r += ` 在${arcology.name}的新文化中，${his}`;
				if (App.Data.misc.fakeBellies.includes(slave.bellyAccessory) || slave.bellyImplant >= 1500) {
					r += ` apparent`;
				}
				r += ` 怀孕会让${him}备受关注。`;
			} else if (arcology.FSRepopulationFocusPregPolicy === 1 && slave.bellyPreg >= 1500) {
				r += ` 目前身怀六甲正流行，因此 ${his} 的怀孕让 ${him} 获得大量关注。`;
			} else if (arcologyInfo.fsActive('FSRestart')) {
				if (slave.breedingMark === 0 || V.propOutcome === 0) {
					r += ` 在${arcology.name}的新文化中，${his}`;
					if (App.Data.misc.fakeBellies.includes(slave.bellyAccessory) || slave.bellyImplant >= 1500) {
						r += ` apparent`;
					}
					r += ` 怀孕对公民来说是非常大的性冷感因素。`;
				}
			} else if (arcologyInfo.fsActive('FSGenderFundamentalist')) {
				r += ` 对奴隶生育能力的新尊重确保${he}能像没有怀孕肚子的奴隶一样得到同样多的爱`;
				if (App.Data.misc.fakeBellies.includes(slave.bellyAccessory) || slave.bellyImplant >= 1500) {
					r += `, even if ${his} bump isn't real`;
				}
				r += `.`;
			} else {
				r += ` 许多市民会避开明显怀孕的奴隶。`;
			}
		}

		if (arcologyInfo.fsActive('FSRestart') && slave.breedingMark === 1 && V.propOutcome === 1) {
			r += `市民们对有机会使用一个通常只属于奴隶的繁殖奴隶感到欣喜若狂。`;
		}

		if (arcology.FSRepopulationFocusMilfPolicy === 1 && slave.counter.birthsTotal > 0) {
			r += ` 生过孩子的奴隶现在很受欢迎，这让 ${him} 成了相当有吸引力的辣妈。`;
		}

		if (V.seeRace === 1) {
			if (V.racialAttractivenessBonus === 2 && !FutureSocieties.isActive("FSSupremacist") && slave.race === arcology.FSSupremacistRace) {
				r += ` 公众的品味更青睐像${slave.slaveName}这样的${arcology.FSSupremacistRace} ${girl}。`;
			} else if (V.racialAttractivenessBonus === 1 && slave.race === "white") {
				r += ` 公众品味偏爱像${slave.slaveName}这样的白人${girl}。`;
			}
		}
		if (arcologyInfo.fsActive('FSSupremacist')) {
			if (slave.race !== arcology.FSSupremacistRace) {
				r += `一些市民迷恋奴性种族的${girl}。`;
			}
		}
		if (arcologyInfo.fsActive('FSSubjugationist')) {
			if (slave.race === arcology.FSSubjugationistRace) {
				r += `许多人更喜欢使用并虐待符合规范的奴隶种族的妓女。`;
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
				r += ` ${His}的聪慧令那些不满足于只找一个洞的公民感到满意。`;
			} else if (slave.intelligence + slave.intelligenceImplant < -10) {
				r += ` ${His} 的愚蠢激怒了那些想要的不仅仅是 cum 倒垃圾的市民。`;
			}
		} else if (arcologyInfo.fsActive('FSIntellectualDependency')) {
			if (slave.intelligence + slave.intelligenceImplant > 10) {
				r += ` ${His}的智识包袱超出了大多数公民愿意应对的范围。`;
			} else if (slave.intelligence + slave.intelligenceImplant < -50) {
				r += ` ${His}的单纯使${him}顺从，愿意做或尝试任何事情。`;
			}
		} else if (slave.intelligence + slave.intelligenceImplant > 15) {
			r += ` ${His}的智慧帮助${him}洞察每个人的需求。`;
		} else if (slave.intelligence + slave.intelligenceImplant < -15) {
			r += ` ${He}很难弄明白每个人的需求。`;
		}

		if (slave.prestige > 0) {
			r += ` ${He} 吸引了更多关注，因为与 ${him} 一同露面很有面子。`;
		}

		if (slave.porn.prestige > 2) {
			r += ` 主顾们排起队，只为有机会与 ${slave.porn.fameType} 色情作品的门面共度时光。`;
		} else if (slave.porn.prestige > 1) {
			r += ` ${He}拥有相当可观的粉丝群，他们渴望与${him}共度时光。`;
		} else if (slave.porn.prestige > 0) {
			r += ` ${his}的一些粉丝认出了${him}，并急切地利用${him}。`;
		}

		if (slave.piercing.genitals.smart && slave.devotion >= -20) {
			r += `几乎所有市民都爱${his}由${his}聪明的穿刺所鼓励的高潮。`;
		} else if (slave.piercing.genitals.smart) {
			r += ` 几乎所有人都乐于见到${his}的智能穿孔降低${his}的抗拒感。`;
		}

		if (slave.fetishKnown === 1 && slave.fetishStrength > 60) {
			switch (slave.fetish) {
				case Fetish.SUBMISSIVE:
					r += ` ${He}因${his}急于顺从而获得额外关注。`;
					break;
				case Fetish.CUMSLUT:
					r += ` ${He} 因为 ${his} 喜欢精液而受到额外关注。 `;
					break;
				case Fetish.HUMILIATION:
					r += ` ${He}因${his}热衷于被公民羞辱而获得额外关注。`;
					break;
				case Fetish.BUTTSLUT:
					if (canDoAnal(slave)) {
						r += ` ${He}因${his}明显享受肛交而获得额外关注。`;
					}
					break;
				case Fetish.DOM:
					r += ` ${He}因${his}在群交中以热情压过其他奴隶而获得一些额外关注。`;
					break;
				case Fetish.MASOCHIST:
					r += ` ${He}因${his}明显享受疼痛而获得额外关注。`;
					break;
				case Fetish.BOOBS:
					r += ` ${He} 因 ${his} 明显享受被狠狠揉胸而获得了额外关注。`;
					break;
				case Fetish.SADIST:
					r += ` ${He}因${his}愿意虐待其他奴隶而获得一些额外关注。`;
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
					r += ` ${He}得到的关注更少，因为${he}只是躺在那里，毫无反应。`;
					break;
			}
		}

		let needText = ``;
		if (slave.energy > 95) {
			needText = ` 作为一名色情狂，${he} 从每次性行为中获得性释放${arcologyInfo.fsActive('FSSlaveProfessionalism') ? `` : ` and is a crowd favorite`}.`;
			slave.need -= slave.sexAmount;
		} else if (slave.energy > 80) {
			needText = `拥有${his}强大的性欲${he}很少需要假装高潮。`;
			slave.need -= (slave.sexAmount * 0.9);
		} else if (slave.aphrodisiacs > 0 || slave.inflationType === InflationLiquid.APHRO) {
			needText = `由于${his}的性欲被春药提升，几乎无法将${him}与天生的慕男狂区分开来。`;
			slave.need -= (slave.sexAmount * 0.9);
		} else if (slave.energy > 60) {
			needText = `凭借${his}良好的性欲，${he}经常与市民达到高潮。`;
			slave.need -= (slave.sexAmount * 0.8);
		} else if (slave.energy > 40) {
			needText = `凭借${his}平均的性欲，${he}偶尔会与市民达到高潮。`;
			slave.need -= (slave.sexAmount * 0.5);
		} else if (slave.energy > 20) {
			needText = ` 由于 ${his} 性欲低下 ${he} 几乎不会与市民达到高潮。`;
			slave.need -= (slave.sexAmount * 0.1);
		} else {
			needText = `由于${he}的严寒，${he}很少能与市民产生真实的激情。`;
		}
		if (slave.attrKnown === 1) {
			r += needText;
			if (slave.attrXY <= 15) {
				if (slave.attrXX <= 15) {
					r += ` ${His} 对性普遍的厌恶使 ${him} 成为一个非常差的妓女。`;
				} else if (slave.attrXX <= 85) {
					r += `${His}对男性的性厌恶使${him}成为一个糟糕的 slut。`;
				} else if (slave.attrXX <= 95) {
					r += ` ${His} 对男性的性厌恶妨碍了 ${him}，不过 ${he} 对女性市民更热情。`;
				} else {
					r += ` ${His}对男性的性厌恶阻碍了${him}，不过${he}能以女性公民弥补。`;
				}
			} else if (slave.attrXY <= 85) {
				if (slave.attrXX <= 15) {
					r += `${His}对女性的性厌恶使${him}成为一个糟糕的 slut。`;
				} else if (slave.attrXX <= 85) {
					r += ` ${His} 对男女漠不关心，使 ${him} 成为一个差劲的妓女。`;
				} else if (slave.attrXX <= 95) {
					r += ` ${His} 对男性的性冷淡妨碍了 ${him}，不过 ${he} 对女性市民更热情。`;
				} else {
					r += ` ${His}对男性的性冷漠阻碍了${him}，不过${he}能以女性公民弥补。`;
				}
			} else if (slave.attrXY <= 95) {
				if (slave.attrXX <= 15) {
					r += ` ${His}对女性的性厌恶阻碍了${him}，不过${he}能以男性公民弥补。`;
				} else if (slave.attrXX <= 85) {
					r += ` ${His}对女性的性冷感妨碍了${him}，不过${he}凭借男性市民弥补了这一点。`;
				} else if (slave.attrXX <= 95) {
					r += ` ${He} 的优势在于对男女都抱以真诚的性态度。`;
				} else {
					r += ` ${He} 是个对男性市民很好的 slut，对女性则非常热情。`;
				}
			} else {
				if (slave.attrXX <= 15) {
					r += ` ${His}对女性的性厌恶妨碍了${him}，不过${he}对男性市民很热情。`;
				} else if (slave.attrXX <= 85) {
					r += ` ${His}对女性的性冷淡妨碍了${him}，不过${he}对男性市民很热情。`;
				} else if (slave.attrXX <= 95) {
					r += ` ${He} 是个对女性市民很好的 slut，对男性则非常热情。`;
				} else {
					r += ` ${He}对所有市民，无论男女，都公开表现出好色。`;
				}
			}
			if (arcologyInfo.fsActive('FSSlaveProfessionalism') && slave.energy > 80) {
				r += ` ${His}强烈的性欲让一些市民感到反感。 `;
			}
		}

		switch (slave.behavioralQuirk) {
			case BehavioralQuirk.CONFIDENT:
				r += ` ${He}更擅长${his}的工作，因为${he}在俱乐部里非常自信。`;
				break;
			case BehavioralQuirk.CUTTING:
				r += ` ${He}因${his}拿主顾开涮的本事而备受关注。`;
				break;
			case BehavioralQuirk.FUNNY:
				r += ` ${He} 经常让 ${his} 俱乐部一角的人被 ${his} 的滑稽举动逗得笑弯了腰。`;
				break;
			case BehavioralQuirk.ADORESWOMEN:
				r += ` ${He} 挑出俱乐部里最漂亮的女士给予特别的个人关照。`;
				break;
			case BehavioralQuirk.ADORESMEN:
				r += ` ${He} 挑出俱乐部里最火辣的猛男给予特别的个人关照。`;
				break;
			case BehavioralQuirk.FITNESS:
				r += ` ${He}把在俱乐部的生活当作一次很好的锻炼，令${his}那些疲惫不堪的伴侣们欣喜。`;
				break;
			case BehavioralQuirk.INSECURE:
				r += ` ${He}非常愿意滥交，因为${he}主要把${himself}当作性对象看待。`;
				break;
			case BehavioralQuirk.SINFUL:
				r += ` ${He}在俱乐部里公然亵渎神圣，欣然逾越文化界限。`;
				break;
			case BehavioralQuirk.ADVOCATE:
				r += ` ${He} 认为俱乐部很好地代表了 ${arcology.name}，并尽 ${his} 所能做出贡献。`;
				break;
		}
		switch (slave.sexualQuirk) {
			case SexualQuirk.GAGFUCK:
				r += ` ${He}深夜在俱乐部里是口交轮奸的热门目标。`;
				break;
			case SexualQuirk.PAINAL:
				if (canDoAnal(slave)) {
					r += ` ${He} 是俱乐部里深夜肛交派对的热门目标。`;
				}
				break;
			case SexualQuirk.STRUGGLE:
				r += ` ${He}是俱乐部深夜群交的热门对象。`;
				break;
			case SexualQuirk.TEASE:
				r += ` 尽管是俱乐部妓女，${he}不知何故仍然保留着对裸露时迷人地脸红的能力。`;
				break;
			case SexualQuirk.ROMANTIC:
				r += `尽管是个俱乐部妓女，但${he}不知为何仍能让${his}市民感到特别。`;
				break;
			case SexualQuirk.PERVERT:
				r += ` ${He}能从容应对最变态市民的欲望。`;
				break;
			case SexualQuirk.UNFLINCHING:
				r += ` ${He}无法被恶心或惊吓，能取悦口味古怪的公民。`;
				break;
			case SexualQuirk.SIZEQUEEN:
				r += `${He}非常渴望与大阴茎共度美好时光，这让${him}成为众多大阴茎男性的最爱。`;
				break;
			case SexualQuirk.CARING:
				r += `${He}真的很关心${he}在俱乐部里遇到的每个人，并会为任何只是想倾诉的人提供富有同情心的倾听。`;
				break;
		}

		switch (slave.behavioralFlaw) {
			case BehavioralFlaw.ARROGANT:
				r += ` ${He}获得的感激较少，因为${he}认为客户有失${his}的尊严。`;
				break;
			case BehavioralFlaw.BITCHY:
				r += ` ${He}得到的感激更少，因为${he}对客人出言刻薄。`;
				break;
			case BehavioralFlaw.ODD:
				r += ` ${He}获得的感激较少，因为客户对${his}的古怪行为感到恼火。`;
				break;
			case BehavioralFlaw.HATESMEN:
				r += ` ${He}得到的感激较少，因为${he}无法掩饰${his}对与男人相处的厌恶。`;
				break;
			case BehavioralFlaw.HATESWOMEN:
				r += ` ${He}得到的感激较少，因为${he}无法掩饰${his}对与女人相处的厌恶。`;
				break;
			case BehavioralFlaw.DEVOUT:
				r += ` ${He} 得到的感激较少，因为人们厌烦 ${his} 在性爱时祈求宽恕的习惯。`;
				break;
			case BehavioralFlaw.LIBERATED:
				r += ` ${He}得到的感激更少，因为人们恼火于${his}明显认为被迫为他们服务是错误的。`;
				break;
		}
		switch (slave.sexualFlaw) {
			case SexualFlaw.HATESORAL:
				r += ` ${He} 得到的感激更少，因为 ${he} 努力避免吸吮阴茎。`;
				break;
			case SexualFlaw.HATESANAL:
				if (canDoAnal(slave)) {
					r += ` ${He}获得的感激较少，因为${he}尽量避免被肛交。`;
				}
				break;
			case SexualFlaw.HATESPEN:
				r += ` ${He} 得到的感激更少，因为 ${he} 努力避免被操。`;
				break;
			case SexualFlaw.REPRESSED:
				r += ` ${He} 获得的感激较少，因为不愿强迫 ${him} 的市民有时不得不哄劝 ${him} 克服 ${his} 压抑的性欲。`;
				break;
			case SexualFlaw.IDEAL:
				r += `${He}得到的感激较少，因为不想强迫${him}的市民有时不得不说服${him}与他们发生性关系。`;
				break;
			case SexualFlaw.APATHETIC:
				r += ` ${He}获得的感激较少，因为${he}常常只是躺在那里任人插入。`;
				break;
			case SexualFlaw.CRUDE:
				r += ` ${He}获得的感激较少，因为${he}并非最优雅的性伴侣。`;
				break;
			case SexualFlaw.JUDGEMENT:
				r += ` ${He}获得的感激更少，因为${he}公开蔑视相貌不佳的市民。`;
				break;
			case SexualFlaw.SHAMEFAST:
				r += ` ${He} 得到的感激较少，因为 ${he} 有时会犹豫是否脱下 ${his} 衣服开始工作。`;
				break;
			case SexualFlaw.CUMADDICT:
				r += `${His} 呕吐物乞讨让那些不寻求口交的市民感到厌烦，但对那些寻求口交的市民来说，这种行为带来的愉悦远远超过了厌烦。`;
				break;
			case SexualFlaw.ANALADDICT:
				r += ` ${His} 贫穷地乞求肛交让那些对肛交不感兴趣的市民感到厌烦 ${his} ，但这也被那些对此感到愉悦的人所抵消。`;
				break;
			case SexualFlaw.ATTENTION:
				r += ` 作为一个爱出风头的人，公共服务是 ${his} 的强项，而 ${he} 则以 ${his} 愿意尝试任何公开事务的热情取悦市民。`;
				break;
			case SexualFlaw.BREASTEXP:
				r += ` ${His}对${his}自己的乳房过度痴迷，这损害了大多数性行为，让市民感到恼火。`;
				break;
			case SexualFlaw.ABUSIVE:
				r += ` 每当${his}的性侵倾向显现，${He}就会惹恼市民。`;
				break;
			case SexualFlaw.MALICIOUS:
				r += ` 每当${his}的性恶意显现，${He}就会惹恼市民。`;
				break;
			case SexualFlaw.SELFHATING:
				r += ` ${He} 在 ${his} 因自我厌恶而痛哭不止时惹恼了公民。`;
				break;
			case SexualFlaw.NEGLECT:
				r += ` ${He}惹恼了那些能分辨出${he}在与他们做爱时没有达到高潮的精明市民。`;
				break;
			case SexualFlaw.BREEDER:
				r += ` ${His}对怀孕的痴迷惹恼了对此不感兴趣的公民。`;
				break;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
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
	 *
	 */
	function addRep(slave) {
		if (slave.assignment !== Job.RECRUITER) {
			if (slave.assignment === Job.DJ) {
				repX(Math.trunc((slave.sexAmount * slave.sexQuality) * (1 + (0.003 * slave.skill.entertainment)) * 0.15), "publicServant", slave);
				// DJ bonus rep
				repX(Math.trunc((slave.sexAmount * slave.sexQuality) * (1 + (0.003 * slave.skill.entertainment)) * 0.15), "publicServantClub", slave);
				incomeStats.income += Math.trunc((slave.sexAmount * slave.sexQuality) * (1 + (0.003 * slave.skill.entertainment)) * 0.15);
			} else if (slave.assignment === Job.CLUB) {
				repX(Math.trunc((slave.sexAmount * slave.sexQuality) * (1 + (0.003 * slave.skill.entertainment)) * 0.15), "publicServantClub", slave);
			} else if (slave.assignment === Job.PUBLIC) {
				repX(Math.trunc((slave.sexAmount * slave.sexQuality) * (1 + (0.003 * slave.skill.entertainment)) * 0.15), "publicServant", slave);
			} else {
				repX(Math.trunc((slave.sexAmount * slave.sexQuality) * (1 + (0.003 * slave.skill.entertainment)) * 0.15), "在未登记的建筑中为公众服务", slave);
			}
		}
		incomeStats.income += Math.trunc((slave.sexAmount * slave.sexQuality) * (1 + (0.003 * slave.skill.entertainment)) * 0.15);
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function applyFSDecoration(slave) {
		const fsBeauty = 0.0005 * slave.sexAmount;
		FutureSocieties.DecorationBonus(V.clubDecoration, fsBeauty);
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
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

		oralUse = Math.trunc((oralUse / demand) * slave.sexAmount);
		analUse = Math.trunc((analUse / demand) * slave.sexAmount);
		vaginalUse = Math.trunc((vaginalUse / demand) * slave.sexAmount);
		mammaryUse = Math.trunc((mammaryUse / demand) * slave.sexAmount);
		penetrativeUse = Math.trunc((penetrativeUse / demand) * slave.sexAmount);

		seX(slave, "oral", "public", "penetrative", oralUse);
		seX(slave, "anal", "public", "penetrative", analUse);
		seX(slave, "vaginal", "public", "penetrative", vaginalUse);
		seX(slave, "mammary", "public", "penetrative", mammaryUse);
		seX(slave, "penetrative", "public", "penetrative", penetrativeUse);

		if (slave.cervixImplant === 1 || slave.cervixImplant === 3) {
			cervixPump += (20 * vaginalUse);
		}
		if (slave.cervixImplant === 2 || slave.cervixImplant === 3) {
			cervixPump += (20 * analUse);
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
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
						r += `${He}享受被当作公共妓女的羞辱，并从本周 ${he} 所进行的每一次性行为中获得一些性满足。`;
						slave.need -= slave.sexAmount;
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
	 *
	 */
	function assignmentVignette(slave) {
		let vignette;
		if (slave.assignment !== window.Job.RECRUITER) {
			vignette = GetVignette(slave);
			r += ` <span class="story-label">本周</span> ${vignette.text} `;
			if (vignette.type === "cash") {
				const cashVign = Math.trunc(slave.sexQuality * vignette.effect);
				if (vignette.effect > 0) {
					r += `<span class="cash inc">让你多出一个 ${cashFormat(cashVign)}。</span>`;
				} else if (vignette.effect < 0) {
					r += `<span class="cash dec">失去你 ${cashFormat(Math.abs(cashVign))}。</span>`;
				} else {
					r += `一次没有持久影响的事件。`;
				}
				if (slave.assignment === window.Job.PUBLIC) {
					if (vignette.effect > 0) {
						cashX(cashVign, "slaveAssignmentPublicVign", slave);
					} else if (vignette.effect < 0) {
						cashX(forceNeg(cashVign), "slaveAssignmentPublicVign", slave);
					}
				} else if (slave.assignment === window.Job.CLUB) {
					if (vignette.effect > 0) {
						cashX(cashVign, "slaveAssignmentClubVign", slave);
					} else if (vignette.effect < 0) {
						cashX(forceNeg(cashVign), "slaveAssignmentClubVign", slave);
					}
				} else if (slave.assignment === window.Job.DJ) {
					if (vignette.effect > 0) {
						cashX(cashVign, "slaveAssignmentDjVign", slave);
					} else if (vignette.effect < 0) {
						cashX(forceNeg(cashVign), "slaveAssignmentDjVign", slave);
					}
				} else {
					if (vignette.effect > 0) {
						cashX(cashVign, "短篇：未注册建筑内公共性奴隶的收入", slave);
					} else if (vignette.effect < 0) {
						cashX(forceNeg(cashVign), "短篇：未注册建筑内公共性奴隶的支出", slave);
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
				repX(Math.trunc(slave.sexQuality * vignette.effect * 0.1), "vignette", slave);
				incomeStats.income += Math.trunc(slave.sexQuality * vignette.effect * 0.1);
			}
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
			let citizenDesc = `a citizen`;
			if (fertileUseCount > 100) {
				citizenDesc = `masses of citizens`;
			} else if (fertileUseCount > 50) {
				citizenDesc = `大量市民`;
			} else if (fertileUseCount > 10) {
				citizenDesc = `several citizens`;
			} else if (fertileUseCount > 1) {
				citizenDesc = `citizens`;
			}
			App.EndWeek.saVars.addPregEvent(slave, SID.CITIZEN, `由于${citizenDesc}在${his}易受孕的${slave.mpreg === 1 ? anusDesc(slave, true) : vaginaDesc(slave, true)}中射精，<span class="pregnant">${he}怀孕了。</span>`);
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
				App.EndWeek.saVars.addPregEvent(slave, slave.ID, `由于 ${his} 攻势猛烈的精子抵达 ${his} 肥沃的 ${slave.mpreg === 1 ? `anal womb` : `womb`}, <span class="pregnant">${he}已经怀上了${his}自己的孩子.</span>`);
			}
		}
	}
};
