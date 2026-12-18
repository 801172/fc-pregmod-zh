/** Administer rewards and punishments for the slave
 * @param {FC.SlaveState} forSlave
 * @returns {string}
 */
App.SlaveAssignment.rewardAndPunishment = function rewardAndPunish(forSlave) {
	/** @type {string[]} */
	const r = [];

	let fcs = App.Entity.facilities;

	const slave = forSlave;
	const {He, he, His, his, him, himself} = getPronouns(slave);

	let rewards = 0;
	let punishments = 0;
	let combinedText = false;

	if (slave.assignment === Job.CLINIC && random(-200, 200) < slave.health.health) {
		r.push(`${He} 这周感觉没什么精神，所以 ${he} 这周既不需要奖励也不需要惩罚。`);
	} else {
		const you = (slave.assignment !== Job.HEADGIRLSUITE) ? `you` : `你和${S.HeadGirl.slaveName}`;
		if (slave.devotion > 50) {
			r.push(`${He} 为 ${his} 做 ${you} 最好，所以 ${he} 经常应得奖励，从不需要被惩罚。`);
			punishments = 0;
			rewards = 3;
		} else if (slave.devotion > 20) {
			r.push(`${He} 的顺从是出于对 ${his} 地位的接受，所以 ${he} 经常值得奖励，很少需要惩罚。`);
			punishments = 1;
			rewards = 2;
		} else if (slave.devotion >= -20) {
			if (slave.trust < -20) {
				r.push(`${He} 是出于恐惧才服从的，所以 ${he} 只有很少的时候值得奖励，有时甚至需要惩罚。`);
				punishments = 1;
				rewards = 1;
			} else {
				r.push(`${He}太容易信任他人，难以服从，经常需要被惩罚。`);
				punishments = 2;
				rewards = 0;
			}
		} else {
			if (slave.trust < -50) {
				r.push(`${He}只因恐惧而服从，所以 ${he} 有时需要被惩罚。`);
				punishments = 1;
				rewards = 0;
			} else {
				r.push(`${He}太讨厌${you}了，以至于不愿服从，所以${he}需要持续的惩罚。`);
				punishments = 3;
				rewards = 0;
			}
		}
	}

	combinedText = (slave.rules.reward === slave.rules.punishment) && rewards > 0 && punishments > 0;
	if (rewards > 0) {
		r.push(...reward(slave, slave.rules.reward));
	}
	if (punishments > 0) {
		r.push(...punish(slave, slave.rules.punishment));
	}
	return r.join(' ');

	/**
	 * @param {FC.SlaveState} slave
	 * @param {"relaxation" | "drugs" | "orgasm" | "situational" | "confinement"} type
	 * @returns {string[]}
	 */
	function reward(slave, type) {
		/** @type {string[]} */
		const r = [];
		switch (type) {
			case "relaxation":
				r.push(`${He}获得了空闲时间，${he}`);
				if (slave.assignment === Job.CLINIC) {
					r.push(`在 ${V.clinicName} 为康复中的奴隶准备的设施里消磨时间。`);
				} else if (slave.assignment === Job.ATTENDANT) {
					r.push(`通常泡在热水浴里，或享受${his}设施提供的各种便利。`);
				} else if (slave.assignment === Job.CONCUBINE) {
					if (onBedRest(V.PC, true)) {
						r.push(`通常和你一起躺在床上，帮你缓解忧虑。`);
					} else if (V.spa !== 0) {
						r.push(`通常会留出时间在${V.spaName}与你共度。`);
						if (App.EndWeek.saVars.poolJizz > ((S.Attendant && canSee(S.Attendant)) ? 5000 : 1000)) {
							if (V.PC.intelligence + V.PC.intelligenceImplant < 10 || !canSee(V.PC)) { // Free swimming sperm do not respect chastity.
								let sperm;
								sperm = weightedRandom(App.EndWeek.saVars.poolJizzers);
								tryKnockMeUp(slave, 25, 2, getSlave(sperm.ID));
								sperm = weightedRandom(App.EndWeek.saVars.poolJizzers);
								tryKnockMeUp(V.PC, 25, 2, getSlave(sperm.ID));
							}
						}
					} else {
						r.push(`通常和你一起放松度过。`);
					}
				} else if (V.spa !== 0) {
					const where = (slave.assignment !== Job.SPA || slave.breedingMark) ? V.spaName : `a private bath`;
					const attendant = S.Attendant ? `, enjoying ${S.Attendant.slaveName}'s care` : ``;
					r.push(`通常在${where}${attendant}中度过。`);
					if (slave.assignment !== Job.SPA && slave.breedingMark === 0 && App.EndWeek.saVars.poolJizz > ((S.Attendant && canSee(S.Attendant)) ? 5000 : 1000)) {
						if (slave.fetish === Fetish.CUMSLUT && (canSee(slave) || canTaste(slave) || canSmell(slave))) {
							r.push(`作为额外的奖励，${he}可以泡在盛满活精子的池子里；<span class="hotpink">真是好运！</span>`);
							slave.devotion++;
						}
						if (isFertile(slave) && slave.preg !== -1) { // Free swimming sperm do not respect chastity.
							const sperm = weightedRandom(App.EndWeek.saVars.poolJizzers);
							tryKnockMeUp(slave, 25, 2, getSlave(sperm.ID));
							if (slave.sexualFlaw === SexualFlaw.BREEDER && (canSee(slave) || canTaste(slave) || canSmell(slave))) {
								r.push(`${He} 发现自己的腰间被黏液绳索缠绕着 ${his} 的腰际 <span class="hotpink"> 这是个不错的触感。</span>`);
								slave.devotion++;
							}
						}
					}
				} else if (slave.assignment === Job.MASTERSUITE) {
					r.push(`通常会在${his}最喜欢的枕头上放松休息。`);
				} else if (slave.assignment === Job.HEADGIRLSUITE) {
					r.push(`通常会在你的首席女奴的私人房间里放松休息。`);
				} else if (slave.rules.living === "luxurious") {
					let roomActivity = '';
					if (slave.assignment === Job.NURSE) {
						roomActivity = ` 供康复中的奴隶使用设施娱乐 ${himself}`;
					} else if (slave.assignment === Job.WARDEN && App.Entity.facilities.cellblock.employeesIDs().size > 0) {
						roomActivity = ` 教导不听话的奴隶如何正确使用嘴巴`;
					} else if (slave.assignment === Job.TEACHER && App.Entity.facilities.schoolroom.employeesIDs().size > 0) {
						roomActivity = `给学生上私人辅导课`;
					} else if (slave.assignment === Job.STEWARD && App.Entity.facilities.servantsQuarters.employeesIDs().size > 0) {
						roomActivity = ` 同时享受 ${his} 下属的一些服务`;
					} else if (slave.assignment === Job.MILKMAID && App.Entity.facilities.dairy.employeesIDs().size > 0) {
						roomActivity = ` 用最柔软的奶牛`;
					} else if (slave.assignment === Job.FARMER && App.Entity.facilities.farmyard.employeesIDs().size > 0) {
						roomActivity = ` 用最柔软的奶牛`; // FIXME: needs improvement
					} else if (canSee(slave) && (slave.intelligence + slave.intelligenceImplant > 50)) {
						roomActivity = ` reading books`;
					} else if (canSee(slave) && canHear(slave)) {
						roomActivity = ` watching television`;
					} else if (canSee(slave)) {
						roomActivity = ` reading magazines`;
					} else if (canHear(slave)) {
						roomActivity = ` listening to music`;
					}
					r.push(`通常待在${his}私人房间${roomActivity}里放松。`);
				} else if (slave.assignment === Job.SCHOOL) {
					r.push(`通常会在${his}的宿舍里放松休息。`);
				} else {
					r.push(`通常会在奴隶区里放松休息。`);
				}
				if (slave.relationship > 0) {
					r.push(`${He} 经常请求把这些休息时间留出来，好让 ${he} 能和 ${his} ${relationshipTerm(slave)} 一起度过。`);
				}
				r.push(`这些休息<span class="health inc">对 ${him} 有益。</span>`);
				improveCondition(slave, rewards);
				return r;

			case "drugs":
				r.push(`${He} 的 <span class="hotpink"> 被用少量温和的消遣性药物作为奖励</span>，这<span class="health dec">并不健康，</span>但有助于把 ${him} 牢牢绑在你身边。`);
				if ([Job.CLUB, Job.PUBLIC].includes(slave.assignment)) {
					r.push(`${His} 顾客们也没有抱怨。`);
				}
				healthDamage(slave, rewards);
				slave.devotion += rewards * 2;
				return r;

			case "orgasm":
				r.push(`${He} 的 <span class="hotpink"> 得到了 </span> 奖励：`);
				if (slave.piercing.genitals.smart) {
					r.push(`从 ${his} 获得持续的高潮`);
					if (slave.dick === 0) {
						r.push(`clit`);
					} else {
						r.push(`dick`);
					}
					r.push(`piercing,`);
					if (slave.assignment === Job.CLUB) {
						r.push(`在舞蹈中经常出现在舞台上，`);
					}
				} else if ([Job.CONCUBINE, Job.MASTERSUITE, Job.FUCKTOY].includes(slave.assignment)) {
					if (slave.rules.release.master) {
						r.push(`立即与你发生性关系，`);
						if (canDoVaginal(slave)) {
							seX(slave, "vaginal", V.PC, slave.vagina > 0 ? "penetrative" : "oral", rewards);
						} else if (canDoAnal(slave)) {
							seX(slave, "anal", V.PC, slave.anus > 0 ? "penetrative" : "oral", rewards);
						}
					} else {
						r.push(`直接从 ${his} ${getWrittenTitle(slave)} 的手中获得高潮，`);
					}
				} else if (slave.rules.release.slaves === 1 && slaveCount() > 1) {
					/** @type {FC.SlaveState | undefined} */
					let partner;
					const subSlaveIds = App.EndWeek.saVars.subSlaveMap.get(slave.ID);
					const maidId = App.EndWeek.saVars.slaveToMaidAssignments[slave.ID];
					// Priority is Sub slave -> maid -> any slaves
					if (!_.isEmpty(subSlaveIds)) {
						partner = getSlave(jsEither(subSlaveIds));
						r.push(`立即与 ${his} 的下属奴隶 ${partner.slaveName} 发生性关系，`);
						SimpleSexAct.Slaves(partner, slave, rewards);
					} else if (maidId) {
						partner = getSlave(maidId);
						r.push(`由 ${his} 指派的女仆 ${partner.slaveName} 立即提供性服务，`);
						SimpleSexAct.Service(partner, slave, rewards);
					} else {
						r.push(`立即与附近的任何奴隶发生性关系，`);
						if (canDoVaginal(slave)) {
							seX(slave, "vaginal", "slaves", slave.vagina > 0 ? "penetrative" : "oral", rewards);
						} else if (canDoAnal(slave)) {
							seX(slave, "anal", "slaves", slave.anus > 0 ? "penetrative" : "oral", rewards);
						} else if (canPenetrateAny(slave)) {
							seX(slave, "penetrative", "slaves", "oral", rewards);
						} else {
							seX(slave, "mammary", "slaves", "oral", rewards);
						}
					}
				} else {
					r.push(`来自振动器的快速高潮,`);
				}
				r.push(`<span class="libido inc">提高${his}的性欲。</span>`);
				if (slave.energy < 98) {
					slave.energy += rewards;
				}
				slave.need -= (rewards * 10);
				slave.devotion += rewards;
				return r;

			case "situational":
				r.push(`${He}的<span class="hotpink">受到奖励</span>`);
				if (combinedText) {
					r.push(`并 <span class="gold">惩罚</span>`);
				}
				r.push(`视情况而定，让${him}正常发育。`);
				slave.devotion += rewards;
				return r;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {"confinement" | "whipping" | "chastity" | "situational"} type
	 * @returns {string[]}
	 */
	function punish(slave, type) {
		/** @type {string[]} */
		const r = [];
		switch (type) {
			case "confinement":
				r.push(`当 ${he} disobeys,`);
				if (slave.assignment === Job.CLINIC) {
					r.push(`${he} 花 ${his} 时间<span class="gold">被绑</span>在 ${his} 床上，直到 ${he} 乖乖听话。`);
				} else if (slave.assignment === Job.DAIRY) {
					r.push(`${he} 花 ${his} 时间<span class="gold">在狭窄昏暗的隔间里被挤奶</span>，直到 ${he} 乖乖听话。`);
				} else if (fcs.cellblock.established) {
					if (slave.assignment === Job.CELLBLOCK) {
						r.push(`${he} <span class="gold"> 在禁闭室度过 ${his} 天。</span>`);
					} else if (slave.assignment === Job.SCHOOL) {
						r.push(`${he} <span class="gold">放学后被罚在${fcs.cellblock.name}</span>${S.Wardeness ? 留堂`, where ${he} can experience ${S.Wardeness.slaveName}'s teaching methods` : ``}.`);
					} else if (slave.assignment === Job.QUARTER) {
						r.push(`${he} <span class="gold">spends ${his} day (and night) cleaning the cells in ${fcs.cellblock.name}</span>${S.Wardeness ? `, where ${he} can experience ${S.Wardeness.slaveName}'s tender mercies` : ``}.`);
					} else {
						r.push(`${he} <span class="gold">spends ${his} off hours in ${fcs.cellblock.name}</span>${S.Wardeness ? `, where ${he} can experience ${S.Wardeness.slaveName}'s tender mercies` : ``}.`);
					}
				} else {
					r.push(`${he} spends ${his} off hours <span class="gold">shut up in a box</span> until ${he} behaves.`);
				}
				slave.trust -= punishments;
				return r;

			case "whipping":
				r.push(`当 ${he} disobeys, ${he}'s`);
				if (slave.assignment === Job.SCHOOL) {
					r.push(`被拖到全班前面，并且`);
				}
				r.push(`<span class="gold">whipped,</span> not hard enough to mark ${him}${slave.assignment === Job.CLINIC ? `或让${his}的停留更复杂` : ``}, but hard enough to <span class="health dec">hurt,</span> breaking ${him} quickly.`);
				healthDamage(slave, punishments);
				slave.trust -= 2 * punishments;
				return r;

			case "chastity":
				r.push(`当 ${he} disobeys,`);
				if (slave.assignment === Job.BROTHEL) {
					r.push(`${he} finds ${his} next client is into <span class="gold">orgasm denial,</span>`);
				} else if (slave.assignment === Job.CLUB) {
					r.push(`${he} finds ${his} 下一支舞既要极度性感，又要 <span class="gold">completely unsatisfying,</span>`);
				} else if (slave.assignment === Job.CELLBLOCK) {
					r.push(`${he}'s被给了一剂温和的催情药，并且 <span class="gold">left to squirm without release,</span>`);
				} else if (slave.assignment === Job.SCHOOL) {
					r.push(`${he}'s因为一堂关于控制高潮边缘的课而被拖到全班前面。 ${He} is kept <span class="gold">just shy of orgasm</span> for the rest of the day,`);
				} else if (slave.assignment === Job.QUARTER) {
					r.push(`${he} finds ${himself} 在一场正在进行的群交狂欢旁清理，却 <span class="gold">forbidden from getting off,</span>`);
				} else if (slave.assignment === Job.DAIRY) {
					r.push(`${he} finds ${his} <span class="gold">milkings fewer and farther between,</span>`);
				} else {
					r.push(`${he}'s <span class="gold">denied</span> ${his} next orgasm,`);
				}
				r.push(`<span class="libido dec">reducing ${his} libido</span> but breaking ${him} to <span class="hotpink">sexual obedience.</span>`);
				if (slave.energy > 2) {
					slave.energy -= 2 * punishments;
				}
				slave.devotion += punishments;
				slave.trust -= punishments;
				return r;

			case "situational":
				if (!combinedText) {
					r.push(`当 ${he} disobeys, ${he}'s <span class="gold">punished</span> situationally, letting ${him} develop normally.`);
				}
				slave.trust -= punishments;
				return r;
		}
	}
};
