/**
 * @param {FC.ReportSlave} slave
 * @returns {string}
 */
App.SlaveAssignment.guardYou = function saGuardYou(slave) {
	/** @type {string[]} */
	const r = [];

	const {
		he, him, his, He, His
	} = getPronouns(slave);

	updateBGState(slave);
	jobPreface(slave);
	publicImpression(slave);
	jobEffects(slave);
	if (V.bodyguardTrains === 1) {
		trainReplacements(slave);
	}

	return r.join(" ");

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function jobPreface(slave) {
		r.push(`携带武器为你防御。`);
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function updateBGState(slave) {
		if (V.dojo > 1) {
			slave.rules.living = "luxurious";
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * TODO @Arkerthan
	 *      Sync with actual deadliness calculation
	 */
	function publicImpression(slave) {
		const pMod = App.SlaveAssignment.PartTime.efficiencyModifier(slave);

		if (slave.skill.combat > 30) {
			r.push(`${His} 的战斗技能大幅提高了${his}的致命性。`);
		}

		if (App.Data.Careers.Leader.bodyguard.includes(slave.career)) {
			r.push(`${He} 在 ${he} 沦为奴隶之前就已具备个人防身经验。`);
		} else if (slave.skill.bodyguard >= Constant.MASTERED_XP) {
			r.push(`${He}为你工作期间获得了个人防卫经验。`);
		} else {
			let max = Math.floor(pMod * (3 + Math.floor(slave.devotion / 15) + (slave.intelligence + slave.intelligenceImplant) / 15));
			if (V.dojo <= 1) {
				max /= 2;
			}
			const skillIncrease = jsRandom(1, Math.ceil(max));
			r.push(slaveSkillIncrease('bodyguard', slave, skillIncrease));
		}

		if (V.AgePenalty !== 0) {
			if (slave.physicalAge >= 100) {
				r.push(`${His}荒谬的年龄摧残了${him}，使${him}在不止一种意义上失去了牙齿。`);
			} else if (slave.physicalAge >= 85) {
				r.push(`${His} 极度衰老束缚着${him}，限制了${he}能做什么、能承受什么。`);
			} else if (slave.physicalAge >= 70) {
				r.push(`${His}年事已高，常使${him}气喘吁吁。`);
			}
		}

		if (slave.muscles > 30 && slave.muscles <= 95) {
			r.push(`${He}强壮有力，却又敏捷灵活。`);
		} else if (slave.muscles > 95 && slave.height >= 185) {
			r.push(`${His}巨大的肌肉看起来令人畏惧，而且尽管它们体积庞大，${he}个子足够高，能有效地运用它们。`);
		} else if (slave.muscles > 95) {
			r.push(`${His}的巨大肌肉是令人生畏的景象，但实在太大，反而削弱了${his}的战斗效能。`);
		} else if (slave.muscles > 5) {
			r.push(`${He} 的身体素质尚可，但不足以显著影响 ${his} 的战斗效能。`);
		} else if (slave.muscles < -95) {
			r.push(`${He}几乎连站都站不稳，更别说战斗了。${his}自己的武器只要开一枪，就很可能让${him}失去行动能力，这让${him}作为保镖简直是个天大的笑话。`);
		} else if (slave.muscles < -30) {
			r.push(`${He} 光是站着就累了，使 ${him} 既无效率又作为你的守卫很丢人。`);
		} else if (slave.muscles < -5) {
			r.push(`${He} 体能相当差，足以对${his}的战斗力造成负面影响。`);
		}

		if (getLimbCount(slave, 6) > 1) {
			r.push(`${his}的赛博格义肢的人造肌肉提高了${his}的力量和柔韧性，以增强${his}的战斗能力，并赋予${him}超级士兵般令人生畏的外表。`);
		} else if (getLimbCount(slave, 105) > 1) {
			r.push(`${His} 强韧的战斗肢体让 ${him} 看起来令人生畏。`);
		}

		if (slave.height >= 170) {
			r.push(`${His}的身高让${him}使用${his}剑时拥有攻击距离优势。`);
		}

		if (slave.health.condition > 50) {
			r.push(`${His}的健康焕发使${him}成为更强的战斗者。`);
		}

		if (slave.boobs > 4000) {
			r.push(`${His}巨大的乳房在实际战斗中是个可怕的障碍。`);
		} else if (slave.boobs > 2000) {
			r.push(`${His} 的大乳房挡住了 ${his} 的路，降低了 ${his} 的效率。`);
		}

		if (slave.dick >= 10) {
			r.push(`${His}巨大的阴茎妨碍了${his}，降低了${his}的效率。`);
		}

		if (slave.balls >= 15) {
			r.push(`${His}巨大的睾丸拖慢了${him}的速度，并限制了${his}的活动范围。`);
		}

		if (slave.butt > 6) {
			r.push(`${His}巨大的屁股拖慢了${him}的速度，并限制了${his}的活动范围。`);
		}

		if (slave.hips > 2) {
			r.push(`${He}拖着${his}那宽得异乎寻常的胯部艰难移动，试图跟着你时经常被东西卡住。`);
		}

		if (slave.weight > 190) {
			r.push(`${His}极度超重，几乎让${him}动弹不得。${He}连移动都很吃力，更别说保护你了。不过至少${his}臃肿的身体在需要时大概能挡住子弹、堵住门口。`);
		} else if (slave.weight > 160) {
			r.push(`${His}的极端体重限制了${his}的移动能力和活动范围，使${him}成为糟糕的保镖，但还算合格的肉盾。`);
		} else if (slave.weight > 130) {
			r.push(`${His}极端的体重作为保镖是一种障碍。`);
		} else if (slave.weight > 30) {
			r.push(`${His}沉重的体重成了其作为保镖时的阻碍。`);
		} else if (slave.weight < -10) {
			r.push(`${His} 体重过轻，作为保镖是个障碍。`);
		}

		if (slave.health.condition < -50) {
			r.push(`${His}的健康不佳使${him}成为较弱的战斗者。`);
		}

		if (slave.health.tired > 90) {
			r.push(`${He}精疲力竭，勉强才能保持清醒，更别说准备好武器了。`);
		} else if (slave.health.tired > 60) {
			r.push(`${He} 疲惫不堪，导致${his}的态势感知和反应速度受到影响。`);
		} else if (slave.health.tired > 30) {
			r.push(`${He}累了，略微降低了${his}的反应时间。`);
		}

		if (slave.pregKnown === 1 || slave.bellyPreg >= 1500) {
			if (slave.bellyPreg >= 750000) {
				r.push(`${His}巨大隆起的孕腹极大限制了${his}的行动，使${him}在战斗中几乎毫无用处。${He}只能勉强跟在你身后蹒跚而行，而当${he}真的跟上时，却发现门和小通道对${his}臃肿的身形并不友好。`);
			} else if (slave.bellyPreg >= 450000) {
				r.push(`${His}巨大的孕肚严重妨碍了${his}的移动，并大幅降低${his}的战斗效率。它还限制了${he}能跟随你的范围，因为门和小通道不适合${his}臃肿的身形。`);
			} else if (slave.bellyPreg >= 300000) {
				r.push(`${His}硕大的孕肚阻碍了${his}的移动，并严重妨碍${his}保护你的能力。它还限制了${he}能跟随你的范围，因为门和小通道不适合${his}臃肿的身形。`);
			} else if (slave.bellyPreg >= 150000) {
				r.push(`${His}巨大的孕肚阻碍了${his}的移动，并大幅拖慢${him}的速度。它还限制了${he}能跟随你的范围，因为${he}很难摇摇摆摆地穿过人群。`);
			} else if (slave.bellyPreg >= 100000) {
				r.push(`${His} 巨大的肚子妨碍了 ${his}，还压得 ${him} 行动沉重。`);
			} else if (slave.bellyPreg >= 10000) {
				r.push(`${His}巨大的腹部笨重不便，妨碍着${him}。`);
			} else if (slave.bellyPreg >= 5000) {
				r.push(`${His}的晚期妊娠限制了${his}的效率。`);
			} else if (slave.bellyPreg >= 1500) {
				r.push(`${His}日渐明显的孕态偶尔会让${him}从${his}的工作中分心。`);
			} else {
				r.push(`刚刚在${him}体内开始孕育的生命偶尔会让${him}从${his}的工作中分心。`);
			}
		} else if (slave.bellyImplant >= 1500) {
			if (slave.bellyImplant >= 750000) {
				r.push(`${His}如巨石般、塞满${slave.bellyImplant}cc植入物的腹部极大地限制了${his}的移动，使${him}在战斗中几乎毫无用处。${He}几乎无法摇摇摆摆地跟在你身后，而当${he}这样做时，会发现门和小通道不适合${his}臃肿的身形。`);
			} else if (slave.bellyImplant >= 450000) {
				r.push(`${His}巨大无比、塞满${slave.bellyImplant}cc植入物的肚子严重妨碍了${his}的行动，并极大地削弱了${his}的战斗效能。这也限制了${he}能跟随你前往的地方，因为门和小通道容不下${his}臃肿的身形。`);
			} else if (slave.bellyImplant >= 300000) {
				r.push(`${His}巨大、塞满${slave.bellyImplant}cc植入物的肚子阻碍了${his}的行动，并极大地妨碍了${his}保护你的能力。这也限制了${he}能跟随你前往的地方，因为门和小通道容不下${his}臃肿的身形。`);
			} else if (slave.bellyImplant >= 150000) {
				r.push(`${His}庞大、塞满${slave.bellyImplant}cc植入物的肚子阻碍了${his}的行动，并大大拖慢了${him}的速度。这也限制了${he}能跟随你前往的地方，因为${he}很难摇摇摆摆地挤过人群。`);
			} else if (slave.bellyImplant >= 100000) {
				r.push(`${His}那装满${slave.bellyImplant}cc植入物的巨大肚子非常沉重笨拙，经常妨碍${his}的工作。`);
			} else if (slave.bellyImplant >= 10000) {
				r.push(`${His}庞大且塞满${slave.bellyImplant}cc植入物的腹部非常沉重笨重，扰乱了${his}的重心，使${him}的效果大打折扣。`);
			} else if (slave.bellyImplant >= 5000) {
				r.push(`${His} 硕大且充满 ${slave.bellyImplant}cc 植入物的肚子沉重而笨拙，限制了 ${his} 的效能。`);
			} else if (slave.bellyImplant >= 1500) {
				r.push(`${His} 肿胀的、充满${slave.bellyImplant}cc植入物的腹部很沉重，偶尔会让${him}分心。`);
			}
		}
		if (isInLabor(slave)) {
			r.push(`${He} 正感到阵痛，这大大削弱了${his}保护你的能力。`);
		} else if (slave.preg >= slave.pregData.normalBirth && slave.pregControl !== GestationDrug.LABOR) {
			r.push(`${He}随时都可能分娩，这会削弱${his}保护你的能力。`);
		}

		if (slave.bellyFluid >= 10000) {
			r.push(`${His}极度膨胀、装满${slave.inflationType}的肚子又紧又痛，妨碍了${his}保护你的能力。`);
		} else if (slave.bellyFluid >= 5000) {
			r.push(`${His}胀鼓鼓、塞满${slave.inflationType}的肚子不停晃动，分散了${him}的注意力，也扰乱了${his}的重心。`);
		} else if (slave.bellyFluid >= 2000) {
			r.push(`${His} 鼓胀的 ${slave.inflationType} 肚子又沉又不舒服，让 ${him} 分心。`);
		}

		if (slave.teeth === "pointy") {
			r.push(`${His}锋利的牙齿对${his}的实际效果毫无助益，但确实令人生畏。`);
		}

		if (slave.skill.combat < 100 && App.Entity.facilities.pit.job("trainee").isEmployed(slave)) {
			r.push(`${He} 在 ${App.Entity.facilities.pit.name} 中勤奋训练，以便更好地保护你。`);
		} else {
			let increase = 7 + Math.floor(slave.devotion / 30) + Math.floor((slave.intelligence + slave.intelligenceImplant) / 32);
			if (V.dojo > 1) {
				if (slave.skill.combat < 60) {
					r.push(`在积累了一些护卫你的经验，并在军械库中勤奋练习之后，<span class="green">${his}的战斗技能提升了。</span>`);
				} else {
					if (slave.skill.combat < 100) {
						r.push(`${He}已经学会了${he}能靠${his}自己学会的一切，并且`);
					} else {
						r.push(He);
					}
					r.push(`通过在军械库练习，保持${his}的战斗技能。`);
				}
			} else {
				r.push(`${He}无法正常训练，这让${him} <span class="devotion dec">担忧</span>，不知${he}将来能否妥善保护你。`);
				slave.devotion -= 2;
				increase *= 0.3;
			}
			if (slave.skill.combat < 60) {
				slave.skill.combat += pMod * increase;
			}
		}

		r.push(His);
		if (pMod < 0.4) {
			r.push("rare");
		} else if (pMod < 0.9) {
			r.push("regular");
		} else {
			r.push("constant");
		}
		r.push(`presence is`);
		const impressiveness = deadliness(slave).value * pMod;
		if (impressiveness > 6) {
			r.push(`极具威慑力，<span class="green">大大提升了你的声望。</span>`);
			if (slave.career === "an arcology owner") {
				r.push(`你把曾经的一位竞争对手拱顶城市所有者变成了致命而忠诚的保护者，这一奴隶主壮举<span class="green">享誉国际。</span>`);
				repX(impressiveness * 50, "bodyguard", slave);
			}
		} else if (impressiveness > 3) {
			r.push(`威严慑人，<span class="green">增加你的声望。</span>`);
		} else {
			r.push(`几乎没什么威慑力，<span class="yellow"> 对您的声望几乎没有帮助。</span>`);
		}

		repX(impressiveness * 50, "bodyguard", slave);
	}

	/**
	 * @param {FC.ReportSlave} slave
	 *
	 */
	function jobEffects(slave) {
		r.push(`持续被托付性命<span class="hotpink">会加深${his}对你的忠诚</span>，并鼓励${him}<span class="mediumaquamarine">也信任你。</span>`);
		slave.devotion += 2;
		slave.trust += 4;

		if (V.dojo > 1) {
			r.push(`${He} <span class="hotpink"></span>深感${he}能有一间紧邻军械库的舒适房间休息是多么难得。${He}终于可以<span class="health inc">安心休息</span>，同时仍能留意你的安全。`);
			slave.devotion += 1;
		} else {
			r.push(`在保护你、训练以及在你睡觉时守夜之间，${he}过着<span class="health dec">非常疲惫</span>的生活。`);
		}
		tired(slave);
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function trainReplacements(slave) {
		/** @type {[boolean, string][]} */
		const requirements = [
			[slave.devotion <= 95, "not devoted enough"],
			[slave.trust <= 50, "too fearful"],
			[slave.skill.combat <= 60, "训练还不够"],
			[slave.intelligence + slave.intelligenceImplant <= 15, "too stupid"],
		];

		if (requirements.filter(s => s[0]).length > 0) {
			if (V.debugMode > 0) {
				r.push(`<span class="yellow">${He}${toSentence(requirements.filter(s => s[0]).map(s => s[1]))}愿意培养任何接班人。</span>`);
			}
		} else {
			const successorCandidates = getSlaves().filter(s => (assignmentVisible(s) || [Job.CONCUBINE, Job.WARDEN, Job.HEADGIRL, Job.QUARTER, Job.MASTERSUITE].includes(s.assignment)) && bodyguardSuccessorEligible(s));
			const combatSkilled = successorCandidates.filter(s => s.skill.combat > 60);

			r.push(`${He}对${his}的武艺很有信心，但足够聪明，知道${slave.geneMods.immortality > 0 ? `, while technically immortal, ${he} isn't invincible` : ` ${he} isn't immortal`}, 并且足够投入，以至于担心如果 ${he} 去世，谁会来保护你。`);
			if (combatSkilled.size < 2) {
				let candidate = null;
				let flawedTrainee = false;
				if (slave.relationship > 1) {
					candidate = getSlave(slave.relationshipTarget);
					if (candidate !== undefined && candidate.skill.combat <= 60 && bodyguardSuccessorEligible(candidate)) {
						const candidatePronouns = getPronouns(candidate);
						r.push(`${He}会尽${his}最大努力训练${candidate.slaveName}，只要${he}能做到，希望${his}`);
						if (slave.relationship > 4) {
							r.push(`${candidatePronouns.wife}`);
						} else if (slave.relationship === 4) {
							r.push(`lover`);
						} else if (slave.relationship === 3) {
							r.push(`${candidatePronouns.girl} friend`);
						} else {
							r.push(`best friend`);
						}
						r.push(`可以被改造得能够接替${his}的位置。`);
					}
				}
				if (!candidate) {
					if (V.HeadGirlID !== 0 && S.HeadGirl.skill.combat <= 60 && bodyguardSuccessorEligible(S.HeadGirl)) {
						r.push(`${He}只要${he}能，就会尽${his}所能训练${S.HeadGirl.slaveName}，希望你的女奴长能够有能力接替${his}的位置。`);
						candidate = S.HeadGirl;
					}
				}
				if (!candidate) {
					if (V.ConcubineID !== 0 && S.Concubine.skill.combat <= 60 && S.Concubine.devotion > 50 && S.Concubine.muscles >= -30 && S.Concubine.weight < 160 && S.Concubine.butt < 10 && S.Concubine.boobs < 25000 && S.Concubine.belly < 5000 && S.Concubine.balls < 20 && S.Concubine.dick < 15 && S.Concubine.fuckdoll === 0 && S.Concubine.fetish !== Fetish.MINDBROKEN && canWalk(S.Concubine)) {
						r.push(`${He}只要${he}能，就会尽${his}所能训练${S.Concubine.slaveName}，希望你的妾室能够有能力接替${his}的位置。`);
						if (S.Concubine.boobs >= 8000 || S.Concubine.butt >= 10 || S.Concubine.belly >= 5000 || S.Concubine.balls >= 10 || S.Concubine.dick >= 10 || S.Concubine.muscles < 0 || S.Concubine.weight >= 130) {
							r.push(`${His}的身体不适合战斗，但${he}只要付出足够努力，就能学会适应。`);
							flawedTrainee = true;
						}
						candidate = S.Concubine;
					}
				}
				if (!candidate) {
					if (V.WardenessID !== 0 && S.Wardeness.skill.combat <= 60 && bodyguardSuccessorEligible(S.Wardeness)) {
						r.push(`${He}只要${he}能，就会尽${his}所能训练${S.Wardeness.slaveName}，希望你的女看守长能够有能力接替${his}的位置。`);
						candidate = S.Wardeness;
					}
				}
				if (!candidate) {
					candidate = successorCandidates.find(function(s) { return s.skill.combat <= 60; })?.value;
					if (candidate) {
						r.push(`${He}只要${he}能，就会尽${his}所能训练${candidate.slaveName}，希望${his}下属能够有能力接替${his}的位置。`);
					}
				}
				if (candidate) {
					let gain = 10 + Math.floor((slave.intelligence + slave.intelligenceImplant) / 32);
					if (flawedTrainee) {
						gain /= 2;
					}
					candidate.skill.combat += gain;
					if (candidate.skill.combat > 60) {
						r.push(`到本周末，${he}满意地认定${candidate.slaveName} <span class="green">具备战斗技能</span>，可以为你的防御出力。`);
					} else {
						r.push(`遗憾的是，本周${candidate.slaveName}未能通过严格的战斗测试，让${his}满意。`);
					}
				} else {
					r.push(`${He}找不到合适的人选来接替${his}，这让${him}对你未来的安全忧心忡忡。这种担忧<span class="health dec">令人疲惫</span>，而且<span class="health dec">对${his}的健康不利</span>。`);
					healthDamage(slave, 3);
					slave.health.tired += 15;
				}
			} else {
				r.push(`${He}用心维护你其他有防御能力的奴隶的技能，对住在你顶层公寓里的这类奴隶数量足够感到满意。`);
			}
		}
	}
};
