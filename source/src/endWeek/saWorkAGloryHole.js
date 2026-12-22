/**
 * @param {FC.ReportSlave} slave
 * @returns {string}
 */
App.SlaveAssignment.workAGloryHole = function saWorkAGloryHole(slave) {
	const {
		he, him, his, He, His
	} = getPronouns(slave);
	const beauty = slave.sexAmount; /* This gets calculated during slaveAssignmentReport and stored on the slave for later use */
	const FResult = V.arcadePrice; /* This gets calculated during slaveAssignmentReport after we know the total 'arcade' sex slave supply */

	let r = ``;

	let vaginalUse = 0;
	let analUse = 0;
	let oralUse = 0;
	let cervixPump = 0;

	const incomeStats = gatherStatistics(slave);
	applyFSDecoration(slave);
	sexCounts(slave);
	jobPreface(slave);
	physicalEffects(slave);
	mentalEffects(slave);
	jobBody(slave);
	sexualSatiation(slave);
	profitReport(slave);

	return r;

	/**
	 * @param {FC.SlaveState} slave
	 * @returns {FC.SlaveStatisticData}
	 */
	function gatherStatistics(slave) {
		/* Statistics gathering */
		const facility = slave.assignment === window.Job.ARCADE ? V.facility.arcade : undefined;
		let incomeStats = getSlaveStatisticData(slave, facility);
		incomeStats.customers = beauty;
		return incomeStats;
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function jobPreface(slave) {
		r += ` is `;
		if (slave.fuckdoll === 0) {
			r += `被束缚在 glory hole 中。`;
		} else {
			r += `准备使用。`;
		}
		r += ` ${beauty} 名顾客（每天 ${Math.trunc(beauty / 7)}） `;
		if (V.policies.publicFuckdolls === 1) {
			r += `得益于你慷慨的政策，免费享用了 ${his} 的洞。`;
		} else {
			r += `paid `;
			// is this right? This really doesn't feel right. < 1 credit?
			if (FResult === 3) {
				r += `${cashFormat(3)}`;
			} else if (FResult >= 2.5) {
				r += `略低于${cashFormat(3)}`;
			} else if (FResult >= 2) {
				r += `略多于 ${cashFormat(2)}`;
			} else if (FResult >= 1.5) {
				r += `略少于 ${cashFormat(2)}`;
			} else if (FResult >= 1) {
				r += `略多于 ${cashFormat(1)}`;
			} else {
				r += `少于 ${cashFormat(1)}`;
			}
			r += ` 使用 ${his} 洞。`;
		}
		if (V.arcologies[0].FSDegradationist > 0) {
			r += ` 需求 ${his} 由于中盛行的堕落欲望，孔洞变得强韧 ${V.arcologies[0].name}.`;
		}
		const pMod = App.SlaveAssignment.PartTime.efficiencyModifier(slave);
		if (pMod < 1) {
			const loss = Math.ceil((beauty / pMod) * (1 - pMod));
			r += ` 由于${his}兼职工作，${he}为${loss}服务的时间比${he}平时本会服务的要少。`;
		}
	}

	/**
	 * @param {FC.ReportSlave} slave
	 */
	function physicalEffects(slave) {
		// check usage counts for these — more fucks should be more damaging
		if (slave.curatives > 0 || slave.inflationType === InflationLiquid.CURATIVE) {
			r += ` 药物 ${he}'s `;
			if (slave.inflationType === InflationLiquid.CURATIVE) {
				r += `藏在 ${his} 肠胃里`;
			} else {
				r += `on`;
			}
			r += ` 保护 ${his} 因被当作性器具使用而产生的压力导致的健康损耗。`;
		} else if (slave.health.condition < -50) {
			r += ` 在状况极差时被使用所带来的压力 <span class="health dec">damaged ${his}健康.</span>`;
			healthDamage(slave, Math.max(Math.trunc((slave.sexAmount - 400) / 25) + jsRandom(-2, 2), 1));
		} else if (slave.health.condition < -10) {
			if (jsRandom(1, 100) < 10) {
				r += ` 虚弱状态下被使用所带来的压力已经 <span class="health dec">damaged ${his} 健康.</span>`;
				healthDamage(slave, Math.max(Math.trunc((slave.sexAmount - 400) / 25) + jsRandom(-2, 2), 1));
			}
		} else if (!canDoVaginal(slave) && !canDoAnal(slave)) {
			if (jsRandom(1, 100) < 75) {
				r += ` 反复只使用同一个孔洞所带来的压力已经 <span class="health dec">damaged ${his} 健康.</span>`;
				healthDamage(slave, Math.max(Math.trunc((slave.sexAmount - 400) / 25) + jsRandom(-2, 2), 1));
			}
		} else if (!canDoVaginal(slave)) {
			if (jsRandom(1, 100) < 50) {
				r += ` 仅被使用两个洞所带来的压力已经 <span class="health dec">damaged ${his} 健康.</span>`;
				healthDamage(slave, Math.max(Math.trunc((slave.sexAmount - 400) / 25) + jsRandom(-2, 2), 1));
			}
		} else if (jsRandom(1, 100) < 25) {
			r += ` 被使用所带来的压力已经<span class="health dec">损害了${his}健康。</span>`;
			healthDamage(slave, Math.max(Math.trunc((slave.sexAmount - 400) / 25) + jsRandom(-2, 2), 1));
		}

		if (slave.health.illness > 0 || slave.health.tired > 60) {
			r += ` ${He}是<span class="health dec">`;
			if (slave.health.illness === 1) {
				r += `感觉不舒服`;
			} else if (slave.health.illness === 2) {
				r += `略感不适`;
			} else if (slave.health.illness === 3) {
				r += ` sick`;
			} else if (slave.health.illness === 4) {
				r += `非常生病`;
			} else if (slave.health.illness === 5) {
				r += `病得很重`;
			}
			if (slave.health.illness > 0 && slave.health.tired > 90) {
				r += ` and`;
			}
			if (slave.health.tired > 90) {
				r += ` exhausted`;
			} else if (slave.health.tired > 60) {
				r += ` fatigued`;
			}
			r += `,</span> but no one cared.`;
		}
		if (slave.assignment === Job.ARCADE) {
			if (!slave.fuckdoll) {
				r += ` ${He} 使用 ${his} 工作时间被限制在一个框里，并且 ${his} 用于准备的外部时间 ${his}下一班次；<span class="health dec">即使对最健康的奴隶来说，这也是一种令人精疲力竭的生活。</span>`;
				if (V.arcadeUpgradeHealth > 0) {
					r += ` 注入${him}体内的治疗混合液中掺有 `;
					if (V.arcadeUpgradeHealth === 2) {
						r += `镇静剂和止痛药，让${him}处于<span class="health inc">强制休息状态。</span>`;
					} else {
						r += `止痛药和轻度肌肉松弛剂；不足以毁掉顾客的乐趣，但足以保持 ${him}处于<span class="health inc">伪休息</span>状态`;
					}
				} else {
					r += ` 如果 ${he} 需要休息，不过， ${he} 总是可以直接在 ${his} 限制装置中休息。`;
				}
			}
			tired(slave);
		} else if (slave.assignment === Job.GLORYHOLE) {
			if (!slave.fuckdoll) {
				if (slaveResting(slave)) {
					r += ` ${He}缩短了在${his} 寻欢洞服务的时间，以<span class="health inc">弥补${his} 休息不足。</span>`;
				} else if (slave.health.tired + 20 >= 90 && !willWorkToDeath(slave)) {
					r += ` ${He} 尝试因 ${his} 精疲力竭，却几乎无力阻止它或由此带来的 <span class="trust dec">严重惩罚.</span>${He} <span class="devotion dec">故意表现不佳,</span> 选择 ${his} 优先考虑整体福祉而非后果，<span class="reputation dec">惹恼顾客，并损害场所的形象。</span>`;
					slave.devotion -= 10;
					slave.trust -= 5;
					repX(forceNeg(50), "disobedience", slave);
				} else {
					r += ` ${He}长时间被关在一个小箱子里，连个靠着休息的地方都没有。即便${he}试着靠在箱壁上，用不了多久就会有另一根鸡巴从洞口戳进来要求服务。等到${he}被放出来时，${he}已经<span class="health dec">精疲力竭。</span>`;
				}
			}
			tired(slave);
		}

		if (slave.vagina === 0 && canDoVaginal(slave)) {
			r += ` 一个 `;
			if (slave.fuckdoll === 0) {
				r += `暗门`;
			} else {
				r += `Fuckdoll`;
			}
			r += ` 用户采取 ${his} 处女膜。 ${He} 没有注意到或不在意。<span class="lime">${His} 阴道已经被</span>以<span class="trust dec">痛苦的</span>和<span class="devotion dec">降级的</span>方式破处。`;
			slave.devotion -= 10;
			slave.trust -= 10;
			slave.vagina = 1;
		} else if (V.seeStretching === 1 && slave.vagina < 3 && canDoVaginal(slave) && jsRandom(1, 100) > ((220 - vaginalUse) + (slave.vagina * 10))) {
			r += ` <span class="lime">${His} 小穴因使用而被撑松。</span>`;
			slave.vagina += 1;
		}

		if (slave.anus === 0 && canDoAnal(slave)) {
			r += ` ${His} 的肛门处女膜归于 `;
			if (slave.fuckdoll === 0) {
				r += `暗门`;
			} else {
				r += `Fuckdoll`;
			}
			r += ` 使用者，不明白为什么这一次针对 `;
			if (slave.fuckdoll === 0) {
				r += `暗巷`;
			} else {
				r += `a Fuckdoll`;
			}
			r += ` 是如此棒。<span class="lime">${His} 肛门在</span>中被以<span class="trust dec">痛苦</span>和<span class="devotion dec">降级</span>的方式摧残。`;
			slave.devotion -= 5;
			slave.trust -= 5;
			slave.anus = 1;
		} else if (V.seeStretching === 1 && slave.anus < 3 && canDoAnal(slave) && jsRandom(1, 100) > ((200 - analUse) + (slave.anus * 10))) {
			r += ` <span class="lime">${His}因为频繁使用，肛门变得松弛。</span>`;
			slave.anus += 1;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function mentalEffects(slave) {
		if (slave.fetish === Fetish.MINDBROKEN) {
			r += ` ${He} 为  服务 ${his} 作为一组无脑的肉洞的角色已臻完美。`;
		} else {
			if (slave.skill.oral <= 10) {
				r += ` 随着 ${his} 喉咙被粗暴地使用， ${his} 咽喉反射被抑制， ${his} 口交技巧得到提升。`;
				r += ` ${slaveSkillIncrease('oral', slave, 5)}`;
			} else if (slave.skill.vaginal <= 10 && canDoVaginal(slave)) {
				r += ` 随着 ${his} 阴道被粗暴地使用， ${his} 阴道技巧得到提升。`;
				r += ` ${slaveSkillIncrease('vaginal', slave, 5)}`;
			} else if (slave.skill.anal <= 10 && canDoAnal(slave)) {
				r += ` 随着 ${his} 被无情地肛交， ${his} 肛交技巧提高。`;
				r += ` ${slaveSkillIncrease('anal', slave, 5)}`;
			}
			let acceptance = 0;
			acceptance += Math.trunc(slave.energy / 10);
			acceptance -= Math.trunc((slave.intelligence + slave.intelligenceImplant) / 10);
			if (slave.fetish === Fetish.MASOCHIST || slave.fetish === Fetish.HUMILIATION) {
				acceptance += Math.trunc(slave.fetishStrength / 10);
			}
			if (slave.sexualFlaw === SexualFlaw.SELFHATING) {
				r += ` ${His} 自我厌恶如此之深，以至于 ${he} 相信 ${he} 理应在一个 glory hole 中服侍，甚至因这种贬低而兴奋。`;
			} else if (acceptance > 20 && slave.devotion > 20) {
				r += ` ${He} 因持续遭受贬低性的性使用而兴奋不已，并不考虑这对 ${his} 作为奴隶的未来。`;
			} else if (slave.sentence > 0) {
				if (slave.behavioralFlaw !== BehavioralFlaw.ODD && jsRandom(1, 100) > (100 + (slave.devotion / 5))) {
					r += ` 长期囚禁加上残暴的使用，已使 ${him} 并伴有不由自主的抽搐。`;
					slave.behavioralFlaw = BehavioralFlaw.ODD;
				}
				if (slave.devotion > 50) {
					r += ` ${He}尽${his}所能忍受${his}被罚去寻欢洞的判决，但<span class="devotion dec">${his}忠诚受到伤害</span>，${he} <span class="trust dec">充满恐惧</span>，害怕${he}不会被放出来。`;
				} else if (slave.devotion > 20) {
					r += ` ${He}不明白为什么${his}服从会为${him}换来如此折磨的判决。<span class="devotion dec">${His}服从受到伤害</span>，${he} <span class="trust dec">充满恐惧</span>，害怕${he}不会被放出来。`;
				} else if (slave.devotion >= -20) {
					r += ` ${His} 对你的恐惧在此时变成了绝望 ${his}句子。<span class="devotion dec">${His}服从度降低</span>，${he}是<span class="trust dec">充满恐惧</span>，${he}不会被释放。`;
				} else if (slave.devotion >= -50) {
					r += ` 不过 ${he}将暂时被判处痛苦，<span class="devotion dec">${his}抗性已提升</span>，${he}是<span class="trust dec">充满恐惧</span>，${he}不会被释放。`;
				} else {
					r += ` ${He}希望${he}在${his}刑期结束后会被释放，但<span class="devotion dec">${his}对你的仇恨增加了</span>，${he} <span class="trust dec">充满恐惧</span>，害怕${he}不会被放出来。`;
				}
				slave.devotion -= 5;
				slave.trust -= 5;
			} else {
				if (slave.behavioralFlaw !== BehavioralFlaw.ODD && jsRandom(1, 100) > (70 + (slave.devotion / 5))) {
					r += ` 长期囚禁加上残暴的使用，已使 ${him} 并伴有不由自主的抽搐。`;
					slave.behavioralFlaw = BehavioralFlaw.ODD;
				}
				if (slave.devotion > 50) {
					r += ` ${He}感到极度缺乏私人接触。<span class="devotion dec">${His}忠诚度已受损</span>，${he}是<span class="trust dec">充满恐惧</span>，${he}不会被释放。`;
				} else if (slave.devotion > 20) {
					r += ` ${He}不明白为什么${his}服从会为${him}换来这种囚禁。<span class="devotion dec">${His}服从受到伤害</span>，${he} <span class="trust dec">充满恐惧</span>，害怕${he}不会被放出来。`;
				} else if (slave.devotion >= -20) {
					r += ` ${His}对你的恐惧已经加深，近乎一种病态。<span class="devotion dec">${His}服从度降低</span>，${he}是<span class="trust dec">充满恐惧</span>，${he}不会被释放。`;
				} else if (slave.devotion >= -50) {
					r += ` ${His} 抵抗正在加深为仇恨。 <span class="devotion dec">${His}抗性已提升</span>，${he}是<span class="trust dec">充满恐惧</span>，${he}不会被释放。`;
				} else {
					r += ` <span class="devotion dec">${His}对你的无奈仇恨加深了</span>，${he} <span class="trust dec">充满恐惧</span>，害怕${he}不会被放出来。`;
				}
				slave.devotion -= 10;
				slave.trust -= 10;
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function jobBody(slave) {
		r += ` ${His} 感情、技能和外貌都无关紧要。 ${He} 被判处生活在一个只有狭小牢房的世界里，除了永无止境的鸡巴之外空无一物 ${he}需要进行维护。你 `;
		if (V.policies.publicFuckdolls === 0) {
			r += `已支付 <span class="cash inc">${cashFormat((Math.trunc(beauty * FResult)))}</span>`;
		} else {
			r += `<span class="reputation inc">gained reputation</span>`;
		}
		r += ` 本周使用${slave.slaveName}的孔洞的费用。`;
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function applyFSDecoration(slave) {
		if (slave.assignment === Job.ARCADE) {
			const impact = (0.0001 * beauty);
			FutureSocieties.DecorationBonus(V.arcadeDecoration, impact);
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function sexualSatiation(slave) {
		// this may need improvement with the new system
		if (slave.need) {
			if (slave.fetishKnown) {
				switch (slave.fetish) {
					case Fetish.SUBMISSIVE:
					case Fetish.MASOCHIST:
						if ((analUse + vaginalUse) > 0) {
							r += ` ${He} 喜欢被使用，并从中获得了性满足 ${analUse + vaginalUse} 有东西卡在里面了 ${him} 本周。`;
							slave.need -= (analUse + vaginalUse);
						}
						break;
					case Fetish.DOM:
					case Fetish.SADIST:
						break;
					case Fetish.CUMSLUT:
						if (oralUse > 0) {
							r += ` ${He} 喜欢被操嘴，并从中获得了性满足 ${oralUse} dicks shoved inside ${his} throat this week.`;
							slave.need -= oralUse;
						}
						break;
					case Fetish.BUTTSLUT:
						if (analUse > 0) {
							r += ` ${He} 喜欢被肛交，并从中获得了性满足 ${analUse} 次 ${he} was sodomized this week.`;
							slave.need -= analUse;
						}
						break;
					case Fetish.PREGNANCY:
						if (canGetPregnant(slave, !fertKnown(slave))) {
							if (slave.mpreg === 0) {
								if (vaginalUse > 0) {
									r += ` ${He}享受与@${his} 阴部被操，并从其中获得了性满足 ${vaginalUse} 次 ${he} received this week.`;
									slave.need -= vaginalUse;
								}
							} else {
								if (analUse > 0) {
									r += ` ${He}享受与@${his} 屁股被操，并从其中获得了性满足 ${analUse} 次 ${he} received this week.`;
									slave.need -= analUse;
								}
							}
						}
						break;
					case Fetish.HUMILIATION:
						r += ` ${He} enjoys the humiliation of having ${his} 最私密的部位被展示供公众使用，并从每一次性行为中获得了一点性满足 ${he} performed this week.`;
						slave.need -= beauty;
						break;
				}
			}
		}

		if (cervixPump > 0) {
			if (slave.cervixImplantTarget === "all") {
				r += ` ${slave.slaveName} 通知 ${his} <span class="change positive">身体肿胀了</span>`;
			} else if (slave.cervixImplantTarget === "TnA") {
				r += ` ${slave.slaveName}注意到${his} <span class="change positive">奶子和屁股变大了</span>`;
			} else if (slave.cervixImplantTarget === "mombod") {
				r += ` ${slave.slaveName}注意到${his}<span class="change positive">腹部和乳房已经肿大</span>`;
			} else if (slave.cervixImplantTarget === "bottomHeavy") {
				r += ` ${slave.slaveName}注意到${his}<span class="change positive">臀部和腹部变大了</span>`;
			} else if (slave.cervixImplantTarget === "boobsImplant") {
				r += ` ${slave.slaveName} 通知 ${his} <span class="change positive">乳房长大了</span>`;
			} else if (slave.cervixImplantTarget === "buttImplant") {
				r += ` ${slave.slaveName} 通知 ${his} <span class="change positive">臀部长大了</span>`;
			} else {
				r += ` ${slave.slaveName} 通知 ${his}<span class="change positive">腹部肿胀了</span>`;
			}
			r += `来自所有 `;
			if (slave.cervixImplant === 1) {
				r += `vaginal`;
			} else if (slave.cervixImplant === 2) {
				r += `anal`;
			}
			r += ` ${he}这一整周里发生的性行为。`;
			cervixPumpFillsImplant(slave, cervixPump);
		}
	}

	/**
	 * SEX ACT COUNTS
	 * @param {FC.SlaveState} slave
	 */
	function sexCounts(slave) {
		oralUse = (V.oralUseWeight + (slave.lips / 20));
		if (V.policies.gumjobFetishism === 1 && slave.teeth !== "removable") {
			oralUse = Math.max(Math.trunc(oralUse * .75), 1);
		}
		if (canDoAnal(slave)) {
			analUse = V.analUseWeight - slave.anus;
			if (analUse < 0) {
				analUse = 0;
			}
		}
		if (canDoVaginal(slave)) {
			vaginalUse = V.vaginalUseWeight - slave.vagina;
			if (vaginalUse < 0) {
				vaginalUse = 0;
			}
		}

		const demand = (oralUse + analUse + vaginalUse);

		oralUse = Math.trunc((oralUse / demand) * beauty);
		analUse = Math.trunc((analUse / demand) * beauty);
		vaginalUse = Math.trunc((vaginalUse / demand) * beauty);

		slave.need -= ((analUse + vaginalUse) / 4);

		seX(slave, "oral", "public", "penetrative", oralUse);
		seX(slave, "anal", "public", "penetrative", analUse);
		seX(slave, "vaginal", "public", "penetrative", vaginalUse);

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
	function profitReport(slave) {
		let cash;
		if (V.policies.publicFuckdolls === 0) {
			cash = Math.trunc(beauty * FResult);
		} else {
			cash = Math.trunc(beauty * FResult / 5);
		}

		if (slave.assignment === window.Job.GLORYHOLE) {
			cashX(cash, "slaveAssignmentGloryhole", slave);
		} else if (slave.assignment === window.Job.ARCADE) {
			cashX(cash, "slaveAssignmentArcade", slave);
		} else {
			cashX(cash, "slaveAssignmentGloryhole", slave);
		}

		incomeStats.income += cash;
	}
};
