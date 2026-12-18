/**
 * @param {FC.ReportSlave} slave
 * @param {number} [stewardessBonus=0] - bonus from facility leader effects
 * @returns {string}
 */
App.SlaveAssignment.servant = function saServant(slave, stewardessBonus = 0) {
	/** @type {string[]} */
	const r = [];

	const {
		he, him, his, himself, He, His, wife
	} = getPronouns(slave);

	let cash = 0;
	const assignedSlaves = App.EndWeek.saVars.maidToSlaveAssignments[slave.ID] ?? [];
	/** @type {Set<FC.HumanID>} stores all the slaves that were actually serviced */
	const servicedSlaves = new Set();
	const maxCapacity = houseServantEffectiveness(slave);

	let oralUse = 0;
	let mammaryUse = 0;
	let dicks = 0;

	jobPreface(slave);
	if (App.Entity.facilities.servantsQuarters.established) {
		if ((V.universalRulesFacilityWork === 1 && slave.assignment === window.Job.HOUSE && App.EndWeek.saVars.facilitySpots.servantsQuarters > 0) || (slave.assignment === window.Job.QUARTER)) {
			facilityEffects(slave);
		}
	}
	jobReaction(slave);
	jobEffects(slave);
	if (V.servantsQuarters.rules.sexualRelief === 1) {
		sexualService(slave);
	}
	mentalEffects(slave);
	physicalEffects(slave);
	slaveSkills(slave);
	sexualSatisfaction(slave);
	if (V.showVignettes === 1 && (slave.assignment === window.Job.QUARTER || slave.assignment === window.Job.HOUSE)) {
		assignmentVignette(slave);
	}

	return r.join(" ");

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function jobPreface(slave) {
		r.push(`担任仆从。${He}在你的顶层公寓里做最低贱的工作，替你的其他奴隶收拾、给她们洗澡，`);
		if (V.servantsQuarters.rules.sexualRelief === 1) {
			r.push(`帮她们穿衣，并给予性纾解。`);
		} else {
			r.push(`并帮助他们穿好衣服。`);
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function facilityEffects(slave) {
		if (slave.assignment === window.Job.HOUSE) {
			r.push(`由于仆人宿舍还有多余空间，${V.assistant.name}把${him}编入那里的女仆队伍。`);
			App.EndWeek.saVars.facilitySpots.servantsQuarters--;
		}
		if (S.Stewardess) {
			const hasSex = App.EndWeek.saVars.flSex.has(slave.ID);
			const impregData = App.EndWeek.saVars.flImpreg[slave.ID];
			const baseSexCount = Math.trunc(2 + S.Stewardess.energy / 20);
			const {his:hisS} = getPronouns(S.Stewardess);
			r.push(`这将使 ${him} 处于 ${S.Stewardess.slaveName} 的监管之下。女管家`);
			if (slave.devotion < -20) {
				if (hasSex || impregData) {
					r.push(`使${him}遭受<span class="trust dec">矫正性强奸</span>，当${his}服务不完美时，<span class="devotion inc">当${he}越界时，</span>或当女管家只是想强暴${him}时，迫使可怜的奴隶<span class="yellowgreen">在工作中寻求庇护。</span>`);
					if (impregData) { // Sex is already done in servantQuartersReport
						r.push(`${S.Stewardess.slaveName} 将${hisS}的注意力集中在${slave.slaveName}的 ${slave.mpreg === 1 ? `ass` : `pussy`},`);
						if (impregData.virginityLoss) {
							r.push(`服用 ${his} <span class="virginity loss">${slave.mpreg === 1 ? `anal virginity` : `virginity`}</span> and ensuring`);
						}
						r.push(`确保 ${his} ${slave.mpreg === 1 ? `anal womb` : `womb`} is always full of cum.`);

						if (impregData.success && slave.pregKnown === 1) {
							r.push(`${He} 现在<span class="pregnant">怀上了 ${S.Stewardess.slaveName} 的孩子。</span>`);
						}
						if (slave.fetish === Fetish.PREGNANCY) {
							r.push(`尽管${his}不情愿，${he}<span class="devotion inc">还是因被这样配种而羞耻地达到高潮</span>。`);
							slave.devotion++;
						}
					} else {
						SimpleSexAct.Slaves(slave, S.Stewardess, jsRandom(baseSexCount, baseSexCount + 3));
						slave.need -= [Fetish.SUBMISSIVE, Fetish.MASOCHIST].includes(slave.fetish) ? 20 : 5;
					}
				} else {
					r.push(`当${his}服务不完美时，<span class="devotion inc">当${he}越界时，</span>或当女管家只是想伤害${him}时，施加<span class="trust dec">严厉惩罚</span>，迫使可怜的奴隶<span class="yellowgreen">在工作中寻求庇护。</span>`);
				}
				slave.devotion += 2;
				slave.trust -= 2;
			} else if (slave.devotion <= 20) {
				if (impregData) { // Sex is already done in servantQuartersReport
					r.push(`定期使 ${his} 受孕 ${slave.mpreg === 1 ? `ass`: `pussy`},`);
					if (impregData.virginityLoss) {
						r.push(`服用 ${his} <span class="virginity loss">${slave.mpreg === 1 ? `anal virginity` : `virginity`}</span> and`);
					}
					r.push(`鼓励可怜的奴隶<span class="devotion inc">让${his}低头</span>并<span class="cash inc">更加努力工作。</span>`);

					if (impregData.success && slave.pregKnown === 1) {
						r.push(`${S.Stewardess.slaveName}的努力有了回报，<span class="pregnant">成功让${slave.slaveName}受孕。</span>`);
					}
					if (slave.fetish === Fetish.PREGNANCY) {
						r.push(`${He} <span class="devotion inc">enjoys all the attention</span> ${his} ${slave.mpreg === 1 ? `anal womb` : `womb`} receives from ${S.Stewardess.slaveName}.`);
						slave.devotion++;
					}
				} else if (hasSex) {
					r.push(`骚扰${him}，鼓励这个可怜的奴隶<span class="devotion inc">低垂${his}的头</span>并<span class="cash inc">更加努力工作。</span>`);
					SimpleSexAct.Slaves(slave, S.Stewardess, jsRandom(baseSexCount, baseSexCount + 3));
					slave.need -= [Fetish.SUBMISSIVE, Fetish.MASOCHIST].includes(slave.fetish) ? 20 : 10;
				} else {
					r.push(`在适当时惩罚${him}，鼓励这个可怜的奴隶<span class="devotion inc">低垂${his}的头</span>并<span class="cash inc">更加努力工作。</span>`);
				}
				slave.devotion += 2;
			} else {
				 if (impregData) { // Sex is already done in servantQuartersReport
					r.push(`经常要求${he}呈上${his} ${slave.mpreg === 1 ? `ass` : `pussy`} for breeding.`);
					r.push(`${He} <span class="devotion inc">心甘情愿地服从，</span>`);
					if (impregData.virginityLoss) {
						r.push(`让${S.Stewardess.slaveName}将${his} <span class="virginity loss">${slave.mpreg === 1 ? `anal virginity` : `virginity`} in the process.</span>`);
					} else {
						const skill = slave.mpreg === 1 ? slave.skill.anal : slave.skill.vaginal;
						r.push(`使用 ${his} ${slave.mpreg === 1 ? anusDesc(slave) : vaginaDesc(slave)} 来 ${skill > 60 ? `skillfully` : `enthusiastically`} empty ${S.Stewardess.slaveName}'s balls.`);
					}
					if (impregData.success && slave.pregKnown === 1) {
						r.push(`${He}现在<span class="pregnant">怀上了${S.Stewardess.slaveName}的孩子。</span>`);
					}
					if (slave.fetish === Fetish.PREGNANCY) {
						r.push(`${He} <span class="devotion inc">喜欢被</span>${S.Stewardess.slaveName}浓烈的精液灌满。`);
						slave.devotion++;
					}
				} else if (hasSex) {
					r.push(`将<span class="devotion inc">性作为奖励，</span>当${he}<span class="cash inc">更加努力工作时让${him}获得满足。</span>`);
					SimpleSexAct.Slaves(S.Stewardess, slave, jsRandom(baseSexCount - 1, baseSexCount + 2));
					slave.need -= (20 + (3 * S.Stewardess.skill.penetrative / 30));
				} else {
					r.push(`<span class="devotion inc">相应地给予${him}奖励与称赞，</span>激励${him}<span class="cash inc">以${his}最大努力去工作。</span>`);
				}
				slave.devotion++;
			}
			// Portion that calculates upkeep reduction, we call it income
			if (!(canHear(slave))) {
				r.push(`然而，${his}听不见声音，常常使${him}对${S.Stewardess.slaveName}的命令毫无察觉，限制了他们之间的有效互动。`);
				cash = stewardessBonus / 4 * healthPenalty(slave);
			} else if ((slave.hears === -1 && slave.earwear !== "hearing aids") || (slave.hears === 0 && slave.earwear === "muffling ear plugs")) {
				r.push(`然而，${he}常常听不清${S.Stewardess.slaveName}说的话，导致沮丧、困惑，工作也完成得更少。`);
				cash = stewardessBonus / 2 * healthPenalty(slave);
			} else {
				cash = stewardessBonus * healthPenalty(slave);
			}
			if (slave.assignment === window.Job.HOUSE) {
				cashX(cash, "slaveAssignmentHouse", slave);
			} else if (slave.assignment === window.Job.QUARTER) {
				cashX(cash, "slaveAssignmentQuarter", slave);
			} else {
				cashX(cash, "在未登记建筑中产生收入", slave);
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function jobReaction(slave) {
		r.push(`${He} is`);
		if (slave.trust < -20) {
			r.push(`害怕惩罚而非常努力工作， <span class="cash inc">减少奴隶的维护费用</span>。`);
		} else if (slave.devotion < -20) {
			if (slave.trust >= 20) {
				r.push(`对做这种工作不感兴趣，几乎不肯动一根手指来<span class="cash inc">降低</span>你奴隶的维持开销。`);
			} else {
				r.push(`不情愿，需要你的其他奴隶强迫${his}提供服务，并且不会<span class="cash inc">使</span>你奴隶的维护费用降低多少。`);
			}
		} else if (slave.devotion <= 20) {
			r.push(`犹豫不决，需要你的其他奴隶主动要求${his}服务，且仅略微<span class="cash inc">降低你奴隶的维护费</span>。`);
		} else if (slave.devotion <= 50) {
			r.push(`顺从，为你的其他奴隶提供 ${his} 服务，并适度地 <span class="cash inc">降低你奴隶的维护费</span>。`);
		} else if (slave.devotion <= 95) {
			r.push(`忠诚，乐于为你的其他奴隶提供 ${his} 服务，并且 <span class="cash inc">降低你奴隶的维护费</span>。`);
		} else {
			r.push(`如此乐于服务你的其他奴隶，以至于${he}常常在他们意识到自己有需求之前就满足了他们，并大大<span class="cash inc">降低</span>你奴隶的维护成本。`);
		}

		if (App.SlaveAssignment.PartTime.efficiencyModifier(slave) < 1) {
			r.push(`${his}一天中有一些时间被${his}兼职工作占用，<span class="cash dec">减少</span>了用于清洁的时间。`);
		}

		// Overworked
		if (assignedSlaves.length > maxCapacity) {
			if (slaveCount() <= App.EndWeek.saVars.maidStats.capacity) {
				if (App.EndWeek.saVars.maidStats.count > 1) {
					r.push(`${He} 未能完成所有 ${his} 分配的工作，但 ${App.EndWeek.saVars.maidStats.count > 2 ? `your other servants` : `the other servant`} managed to make up for ${him}.`);
				}
			} else { // Under capacity
				// Cash reduction taken into account in economy
				r.push(`${He}未能完成分配给${his}的全部任务，<span class="cash dec">减轻了${his}对你开支的影响。</span>`);
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function sexualService(slave) {
		// Caps sexual service if slave is too busy.
		if (assignedSlaves.length > maxCapacity * 2) {
			r.push(`${He} 这周太忙了，没能提供任何性服务。`);
			return;
		}
		// Sex with slaves
		for (const assignedSlaveId of assignedSlaves) {
			const assignedSlave = getSlave(assignedSlaveId);
			if (!assignedSlave) { continue; } // Sanity check;
			if (App.Facilities.ServantsQuarters.willServiceSlave(slave, assignedSlave)) {
				let baseSexCount = (2 + (assignedSlave.energy / 20)) * healthPenalty(slave);
				if (assignedSlaves.length > maxCapacity) {
					baseSexCount *= maxCapacity / assignedSlaves.length;
				}
				baseSexCount = Math.max(Math.trunc(baseSexCount), 2);

				const {giver} = SimpleSexAct.Service(slave, assignedSlave, jsRandom(baseSexCount - 1, baseSexCount + 2)); // min of 1 - 4 times/week
				oralUse += giver.oral;
				mammaryUse += giver.mammary;
				if (assignedSlave.dick > 0 && assignedSlave.chastityPenis === 0) {
					dicks++;
				}
				servicedSlaves.add(assignedSlave.ID);
			}
		}

		if (servicedSlaves.size > 0) {
			r.push(`${He}`);
			if (slave.trust < -20) {
				r.push(`紧张地主动提供性纾解`);
			} else if (slave.devotion <= 20) {
				r.push(`被迫提供性服务`);
			} else if (slave.devotion <= 50) {
				r.push(`向 ${his} 提供性服务`);
			} else {
				r.push(`主动提供性纾解`);
			}
			if (servicedSlaves.size === 1) {
				const servicedSlave = getSlave(servicedSlaves.values().next().value);
				if (servicedSlave) {
					r.push(`to ${servicedSlave.slaveName}`);
				} else {
					r.push(`对你的一个奴隶`);
				}
			} else {
				r.push(`给${num(servicedSlaves.size)}的奴隶`);
			}
			r.push(`作为${his}日常惯例的一部分。`);
		}

		// Health damage if over capacity
		if (servicedSlaves.size > maxCapacity && slaveCount() <= App.EndWeek.saVars.maidStats.capacity) {
			r.push(`${he}需要伺候的奴隶数量过多，再加上${his}的日常杂务，<span class="health dec">损害了${his}的健康。</span>`);
			healthDamage(slave, Math.min(servicedSlaves.size - maxCapacity, 5));
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function jobEffects(slave) {
		if (slave.relationship === -2) {
			r.push(`${He} 出于对您 ${his} 的情感纽带，尽 ${his} 所能来完善您的居家生活。`);
		} else if (slave.relationship === -3 && slave.devotion > 50) {
			r.push(`${He} 竭尽${his}所能，做最完美的家庭${wife}，让${him}成为出色的仆人。`);
		}

		if (slave.fetishStrength > 60) {
			if (slave.fetish === Fetish.SUBMISSIVE && slave.fetishKnown === 1) {
				r.push(`${His}天生的顺从倾向提高了${his}的效果。`);
			} else if (slave.fetishKnown === 1 && slave.fetish === Fetish.DOM) {
				r.push(`${His}对支配的性欲降低了${his}的效率。`);
			}
		}

		if (slave.energy < 20) {
			r.push(`${His}的性冷淡使${him}能够无视${him}周围发生的性交，让${him}效率很高。`);
		} else if (slave.energy < 40) {
			r.push(`${His}性欲低下使${him}不至于被${him}周围随处发生的性交分散太多注意力，从而让${him}更有效率。`);
		}

		if (!canMove(slave)) {
			r.push(`${His} 行动不便限制了 ${he} 在 ${his} 日常事务中能完成的事情。`);
		} else if (!canWalk(slave)) {
			r.push(`${His}无法快速从一处移动到另一处，降低了${his}管理${his}工作量的整体效率。`);
		}

		if (!canSeePerfectly(slave)) {
			r.push(`${His} 视力不佳，导致 ${him} 作为仆人表现更差。`);
		}

		if (slave.lactation > 0) {
			r.push(`由于 ${he} 正在泌乳,`);
			if (slave.devotion > 20 || slave.trust < -20) {
				r.push(`${he} serves`);
			} else {
				r.push(`而且不服从，${he}被约束着去服侍`);
			}
			r.push(`在进餐时充当饮料分配器，并与喂食系统协同，为 ${his} 名同伴奴隶的营养做出了切实贡献。`);
			slave.lactationDuration = 2;
			if (slave.boobsMilk > 0) {
				slave.boobs -= slave.boobsMilk;
				slave.boobsMilk = 0;
			}
		}

		if (App.Entity.facilities.servantsQuarters.upgrade('monitoring')) {
			r.push(`增强的监控系统确保${he}始终忙碌工作，提高了${his}的效率。`);
			if (slave.fetish !== Fetish.MINDBROKEN && slave.devotion < 20 && jsRandom(0, 3) === 1) {
				if (isHorny(slave) && jsRandom(0, 1) === 1) {
					r.push(`由于无法控制${his}的性欲，${slave.slaveName}被发现正绝望地隔着衣服蹭着一张${he}本该整理的床；`);
				} else {
					r.push(`摄像头拍到${him}在偷懒并逃避分配的工作；`);
				}
				r.push(`${S.Stewardess ? S.Stewardess.slaveName : V.assistant.name}立即得到通知，对${him}进行适当的惩罚，<span class="devotion inc">提高了${his}的服从度。</span>`);
				slave.devotion += S.Stewardess ? 3 : 2;
				if (slave.trust > -30) {
					r.push(`意识到${he}一直受到监视，<span class="trust dec">增加${his}对你的恐惧。</span>`);
					slave.trust -= 2;
				}
			}
		}
	}

	/**
	 * @param {FC.ReportSlave} slave
	 */
	function mentalEffects(slave) {
		if (slave.sexualFlaw === SexualFlaw.HATESORAL && oralUse > 0) {
			r.push(`${He} <span class="devotion dec">讨厌 ${slave.devotion <= 20 ? `being forced` : `needing`} to ${dicks > 0 ? `suck cock` : ` orally pleasure your slaves`}</span> as part of ${his} 工作的看法。`);
			slave.devotion--;
		}
		if (slave.sexualQuirk === SexualQuirk.CARING && mammaryUse + oralUse > 0) {
			r.push(`${slave.slaveName} <span class="trust inc">获得了一些信心</span>帮助你的奴隶满足他们的性需求。`);
			slave.trust++;
		}
	}

	/**
	 * @param {FC.ReportSlave} slave
	 */
	function physicalEffects(slave) {
		if (slave.health.illness > 0 || slave.health.tired > 60) {
			r.push(`${He} 是<span class="health dec">`);
			if (slave.health.tired > 60) {
				if (slave.health.illness === 1) {
					r.push(`感到身体不适，并且`);
				} else if (slave.health.illness === 2) {
					r.push(`somewhat ill and`);
				} else if (slave.health.illness === 3) {
					r.push(`sick and`);
				} else if (slave.health.illness === 4) {
					r.push(`very sick and`);
				} else if (slave.health.illness === 5) {
					r.push(`terribly ill and`);
				}
			} else {
				if (slave.health.illness === 1) {
					r.push(`感到身体不适，`);
				} else if (slave.health.illness === 2) {
					r.push(`somewhat ill,`);
				} else if (slave.health.illness === 3) {
					r.push(`sick,`);
				} else if (slave.health.illness === 4) {
					r.push(`very sick,`);
				} else if (slave.health.illness === 5) {
					r.push(`terribly ill,`);
				}
			}
			if (slave.health.tired > 90) {
				r.push(`exhausted,`);
			} else if (slave.health.tired > 60) {
				r.push(`fatigued,`);
			}
			r.push(`</span>限制了${his}的效果。`);
		}
		if (slave.assignment === window.Job.QUARTER) {
			if (slaveResting(slave)) {
				r.push(`${He}被分配了轻松的任务<span class="health inc">，这样${he}可以休息</span>，同时仍能有所产出。`);
			} else if (slave.health.tired + 11 >= 90 && !willWorkToDeath(slave)) {
				r.push(`${He}因${his}精疲力竭而试图拒绝工作，但几乎无法避免工作或由此产生的`);
				if (S.Stewardess) {
					r.push(`<span class="trust dec">受到${S.Stewardess.slaveName}的严厉惩罚</span>。${His}的偷懒被警惕的女管家及时制止，她让${him}专注于工作，但到了${his}轮班结束时，<span class="devotion dec">${his}的想法在${he}糟糕的工作表现中显露无遗。</span>`);
				} else {
					r.push(`<span class="trust dec">严厉的惩罚。</span> ${He} <span class="devotion dec">收效甚微，</span>选择了${his}整体福祉，而罔顾后果。`);
				}
				slave.devotion -= 10;
				slave.trust -= 5;
			} else {
				r.push(`${His}日子漫长，但不会过于劳累；`);
				if (slave.devotion > 20) {
					r.push(`${him} 有很多放松的机会，无论是在清洁时陷入冥想般的恍惚，还是仅仅在叠床单时坐下歇一会儿。`);
				} else {
					r.push(`<span class="health dec">${he}会觉得${himself}没那么累</span>，只要${he}能学会让${himself}沉浸于${his}工作就好了。`);
				}
			}
			tired(slave);
		} else if (slave.assignment === window.Job.HOUSE) {
			if (slaveResting(slave)) {
				r.push(`${He}被分配了轻松的任务<span class="health inc">，这样${he}可以休息</span>，同时仍能有所产出。`);
			} else if (slave.health.tired + 11 >= 90 && !willWorkToDeath(slave)) {
				r.push(`${He}因${his}精疲力竭而试图拒绝工作，但几乎无法避免工作或由此产生的`);
				if (App.Entity.facilities.servantsQuarters.established && V.universalRulesFacilityWork === 1 && App.Entity.facilities.servantsQuarters.hasFreeSpace && S.Stewardess) {
					r.push(`<span class="trust dec">受到${S.Stewardess.slaveName}的严厉惩罚</span>。${His}的偷懒被警惕的女管家及时制止，她让${him}专注于工作，但到了${his}轮班结束时，<span class="devotion dec">${his}的想法在${he}糟糕的工作表现中显露无遗。</span>`);
				} else {
					r.push(`<span class="trust dec">严厉的惩罚。</span> ${He} <span class="devotion dec">收效甚微，</span>选择了${his}整体福祉，而罔顾后果。`);
				}
				slave.devotion -= 10;
				slave.trust -= 5;
			} else {
				r.push(`${His}日子漫长，但不会过于劳累；`);
				if (slave.devotion > 20) {
					r.push(`${him} 有很多放松的机会，无论是在清洁时陷入冥想般的恍惚，还是仅仅在叠床单时坐下歇一会儿。`);
				} else {
					r.push(`<span class="health dec">${he}会觉得${himself}没那么累</span>，只要${he}能学会让${himself}沉浸于${his}工作就好了。`);
				}
			}
			tired(slave);
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function slaveSkills(slave) {
		if (App.Data.Careers.General.servant.includes(slave.career)) {
			r.push(`${He}在${he}成为奴隶之前的${his}生活中就有料理家务的经验，这使${him}更加有效。`);
		} else if (slave.skill.servant >= Constant.MASTERED_XP) {
			r.push(`${He}为您工作，积累了家政经验，使${him}更有效率。`);
		} else if (slave.fetish !== Fetish.MINDBROKEN) {
			slave.skill.servant += jsRandom(1, 3 + Math.floor(slave.devotion / 15) + Math.ceil((slave.intelligence + slave.intelligenceImplant) / 15));
		}

		if (oralUse > 0 && slave.skill.oral < 60 && slave.fetish !== Fetish.MINDBROKEN) {
			const intAdjustment = Math.floor(slave.intelligence + slave.intelligenceImplant) / 32; // -4 to 4
			const skillIncreaseAmount = Math.trunc(Math.max(Math.min(oralUse, 2 + Math.floor(slave.devotion / 30)) + intAdjustment, 0));
			if (skillIncreaseAmount > 0) {
				r.push(slaveSkillIncrease('oral', slave, skillIncreaseAmount));
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function sexualSatisfaction(slave) {
		const totalUse = mammaryUse + oralUse;
		slave.need -= totalUse / 2;
		// Sexual satisfaction
		switch (slave.fetish) {
			case Fetish.CUMSLUT:
				if (oralUse > 0) {
					r.push(`${He} 喜欢口交，并从 ${dicks > 1 ? 获得性满足`performing blowjobs` : `orally pleasuring slaves`} this week.`);
					slave.need -= oralUse / (dicks > 1 ? 1 : 2);
				}
				break;
			case Fetish.BOOBS:
				if (mammaryUse > 0) {
					r.push(`${He} enjoys `);
					if (slave.nipples === NippleShape.FUCKABLE) {
						r.push(`让 ${his} 的乳房被 fucking，`);
					} else {
						r.push(`好好地来了一次乳交，`);
					}
					r.push(`并在本周通过使用它们获得了性满足。`);
					slave.need -= mammaryUse;
				}
				break;
			case Fetish.SUBMISSIVE:
				if (totalUse > 0) {
					r.push(`${He} 享受被支配，并从服侍你的其他奴隶中获得了性满足。`);
					slave.need -= totalUse / 2;
				}
				break;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function assignmentVignette(slave) {
		const vignette = GetVignette(slave);
		r.push(`<span class="story-label">本周</span> ${vignette.text}`);
		if (vignette.type === "cash") {
			let modifier = FResult(slave);
			const cashVign = Math.trunc(modifier * vignette.effect);
			if (vignette.effect > 0) {
				r.push(`<span class="cash inc">让你多出一个 ${cashFormat(cashVign)}。</span>`);
			} else if (vignette.effect < 0) {
				r.push(`<span class="cash dec">失去你 ${cashFormat(Math.abs(cashVign))}。</span>`);
			} else {
				r.push(`一次没有持久影响的事件。`);
			}
			if (slave.assignment === window.Job.HOUSE) {
				if (vignette.effect > 0) {
					cashX(cashVign, "slaveAssignmentHouseVign", slave);
				} else if (vignette.effect < 0) {
					cashX(forceNeg(cashVign), "slaveAssignmentHouseVign", slave);
				}
			} else if (slave.assignment === window.Job.QUARTER) {
				if (vignette.effect > 0) {
					cashX(cashVign, "slaveAssignmentQuarterVign", slave);
				} else if (vignette.effect < 0) {
					cashX(forceNeg(cashVign), "slaveAssignmentQuarterVign", slave);
				}
			} else {
				if (vignette.effect > 0) {
					cashX(cashVign, "未登记建筑中的服务收入小插曲", slave);
				} else if (vignette.effect < 0) {
					cashX(forceNeg(cashVign), "未登记建筑中的服务支出小插曲", slave);
				}
			}
		} else if (vignette.type === "devotion") {
			if (vignette.effect > 0) {
				if (slave.devotion > 50) {
					r.push(`<span class="devotion inc">增加${his}对你的忠诚。</span>`);
				} else if (slave.devotion >= -20) {
					r.push(`<span class="devotion inc">增加${his}对你的接纳。</span>`);
				} else if (slave.devotion > -10) {
					r.push(`<span class="devotion inc">减少${his}对你的厌恶。</span>`);
				} else {
					r.push(`<span class="devotion inc">减少${his}对你的仇恨。</span>`);
				}
			} else if (vignette.effect < 0) {
				if (slave.devotion > 50) {
					r.push(`<span class="devotion dec">降低${his}对你的忠诚。</span>`);
				} else if (slave.devotion >= -20) {
					r.push(`<span class="devotion dec">降低${his}对你的接纳。</span>`);
				} else if (slave.devotion > -10) {
					r.push(`<span class="devotion dec">加深${his}对你的厌恶。</span>`);
				} else {
					r.push(`<span class="devotion dec">加深${his}对你的仇恨。</span>`);
				}
			} else {
				r.push(`一次没有持久影响的事件。`);
			}
			slave.devotion += vignette.effect;
		} else if (vignette.type === "trust") {
			if (vignette.effect > 0) {
				if (slave.trust > 20) {
					r.push(`<span class="trust inc">增加了${his}对你的信任。</span>`);
				} else if (slave.trust > -10) {
					r.push(`<span class="trust inc">减轻了${his}对你的恐惧。</span>`);
				} else {
					r.push(`<span class="trust inc">减轻了${his}对你的惊惧。</span>`);
				}
			} else if (vignette.effect < 0) {
				if (slave.trust > 20) {
					r.push(`<span class="trust dec">降低了${his}对你的信任。</span>`);
				} else if (slave.trust >= -20) {
					r.push(`<span class="trust dec">增加了${his}对你的恐惧。</span>`);
				} else {
					r.push(`<span class="trust dec">增加了${his}对你的惊惧。</span>`);
				}
			} else {
				r.push(`一次没有持久影响的事件。`);
			}
			slave.trust += vignette.effect;
		} else if (vignette.type === "health") {
			if (vignette.effect > 0) {
				r.push(`<span class="health inc">改善${his}的健康。</span>`);
			} else if (vignette.effect < 0) {
				r.push(`<span class="health dec">影响${his}的健康。</span>`);
			} else {
				r.push(`一次没有持久影响的事件。`);
			}
			improveCondition(slave, 2 * vignette.effect);
		} else {
			let modifier = FResult(slave);
			if (vignette.effect > 0) {
				r.push(`<span class="reputation inc">让你赢得了一点声望。</span>`);
			} else if (vignette.effect < 0) {
				r.push(`<span class="reputation dec">让你失去一点声望。</span>`);
			} else {
				r.push(`一次没有持久影响的事件。`);
			}
			repX((modifier * vignette.effect * 0.1), "vignette", slave);
		}
	}
};
