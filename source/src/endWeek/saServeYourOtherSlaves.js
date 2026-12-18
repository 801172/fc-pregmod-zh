/**
 * @param {FC.ReportSlave} slave
 * @returns {DocumentFragment}
 */
App.SlaveAssignment.serveYourOtherSlaves = function saServeYourOtherSlaves(slave) {
	/** @type {(string|HTMLElement|DocumentFragment)[]} */
	const r = [];

	const {
		he, him, his, himself, girl, He, His,
	} = getPronouns(slave);

	const fetishChange = fetishChangeChance(slave);
	const oldCounters = clone(slave.counter);

	/** @type {FC.SlaveState} */
	let domSlave;
	let domName;
	let domFetishKnown;
	let domSlaveUsedFetish;
	let subHatesDom;
	/** @type {FC.HumanID[]} */
	let otherSubs = [];
	let domSlaveUnavailable;

	let oralUse = 0;
	let analUse = 0;
	let vaginalUse = 0;
	let mammaryUse = 0;
	let penetrativeUse = 0;
	let cervixPump = 0;
	let fuckCount = 0;

	const subName = slave.slaveName;
	let subSlaveLikedFetish = 0;

	const jobType = validateJob(slave);
	if (jobType === "stud") {
		studLife(slave);
	} else if (jobType === "cumdump") {
		cumdumpLife(slave);
	} else if (jobType === "sub") {
		subLife(slave);
	}
	sexualSatiation(slave);
	physicalEffects(slave);
	mentalEffects(slave);
	slaveSkills(slave);

	// Calls App.Events.spaceSentences and removes extra spaces "  "
	return App.Events.makeNode(r);

	/**
	 * @param {FC.SlaveState} slave
	 */
	function validateJob(slave) {
		if (slave.subTarget === -1) {
			return "stud";
		} else if (slave.subTarget === 0) {
			return "cumdump";
		} else {
			// validate .subTarget
			domSlave = getSlave(slave.subTarget);
			// Send to general population if dom is not available.
			if (domSlave && !isSlaveAvailable(domSlave)) {
				domName = domSlave.slaveName;
				r.push(`原本应由 ${domName} 接待，但 ${domName} 目前无法到场，因此改由 ${he} 代替`);
				domSlave = undefined;
				domSlaveUnavailable = true;
			}
			if (domSlave) {
				domName = domSlave.slaveName;
				domFetishKnown = domSlave.fetishKnown;
				domSlaveUsedFetish = 0;
				subHatesDom = 0;
				return "sub";
			} else {
				slave.subTarget = 0;
				return "cumdump";
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function studLife(slave) {
		if (slave.fuckdoll > 0) {
			r.push(`被设置为一个精子分配器，供有生育能力的奴隶随意骑乘或挤奶。`);
		} else if (slave.fetish === Fetish.MINDBROKEN) {
			if (slave.career === "a breeding bull" && canMove(slave)) {
				r.push(`被允许自由与${he}能找到的任何可生育奴隶交配繁殖。`);
			} else {
				r.push(`被留作一个精子分配器，供有生育能力的奴隶随意骑乘或挤奶。`);
			}
		} else if (slave.career === "a breeding bull") {
			r.push(`把让${his}所经之处的每个人都怀孕视为${his}的职责。这份角色${he}，<span class="hotpink">很感激</span>你<span class="mediumaquamarine">将${him}托付。</span>`);
			slave.devotion += 1;
			slave.trust += 1;
			if (slave.fetishKnown === 1) {
				if (slave.fetish === Fetish.PREGNANCY) {
					r.push(`${He} <span class="hotpink">十分享受</span> ${his}梦幻般、以怀孕为中心的生活。`);
					slave.devotion += 1;
					subSlaveLikedFetish = 1;
				} else if (slave.fetish === Fetish.DOM) {
					r.push(`${He} <span class="hotpink">非常享受</span> 获准骑乘并让任何 ${he} 想要的奴隶受孕。`);
					slave.devotion += 1;
					subSlaveLikedFetish = 1;
				}
			}
		} else if (slave.devotion <= 20) {
			if (slave.trust >= -20) {
				r.push(`被束缚并摆放好，以作为你那些多产奴隶的精液来源。被绑住并留给狼群 <span class="gold">吓唬 ${him} 以达到服从的目的。</span>`);
				slave.trust -= 5;
				if (slave.fetishKnown === 1) {
					if (slave.fetish === Fetish.PREGNANCY) {
						r.push(`${He} 一想到所有 ${he} 将播下种子的子宫就暗自兴奋，<span class="hotpink">并且迫不及待想开始工作。</span>`);
						slave.devotion += 1;
						subSlaveLikedFetish = 1;
					} else if (slave.fetish === Fetish.SUBMISSIVE) {
						r.push(`${He}秘密地享受被准妈妈们压住并榨取到高潮的前景；<span class="hotpink">${he}需要它。</span>`);
						slave.devotion += 1;
						subSlaveLikedFetish = 1;
					}
				}
			} else {
				r.push(`被迫为你的能生育奴隶充当配种工具。以这种方式被利用<span class="hotpink">使${him}习惯于屈从</span>，并<span class="gold">让${him}心怀恐惧。</span>`);
				slave.trust -= 2;
				slave.devotion += 2;
				if (slave.fetishKnown === 1) {
					if (slave.fetish === Fetish.PREGNANCY) {
						r.push(`${He}私下很享受让这么多卵子受精的前景<span class="hotpink">并接受了它。</span>`);
						slave.devotion += 1;
						subSlaveLikedFetish = 1;
					} else if (slave.fetish === Fetish.MASOCHIST) {
						r.push(`${He}私下里喜欢被粗暴对待的可能性，<span class="hotpink">并且接受这一点。</span>`);
						slave.devotion += 1;
						subSlaveLikedFetish = 1;
					} else if (slave.fetish === Fetish.SUBMISSIVE) {
						r.push(`${He}私下里很享受被当作单纯工具的前景<span class="hotpink">并接受了这一点。</span>`);
						slave.devotion += 1;
						subSlaveLikedFetish = 1;
					}
				}
			}
		} else {
			r.push(`顺从地为你的能生育奴隶播种。被当作种马使用<span class="hotpink">使${him}保持良好心态</span>，并<span class="mediumaquamarine">增强${his}对你的信任。</span>`);
			slave.devotion += 2;
			slave.trust += 2;
			if (slave.fetishKnown === 1) {
				if (slave.fetish === Fetish.PREGNANCY) {
					r.push(`${He} <span class="hotpink">公开享受</span> 代你繁衍新奴隶的荣幸。`);
					slave.devotion += 1;
					subSlaveLikedFetish = 1;
				} else if (slave.fetish === Fetish.DOM) {
					r.push(`${He} <span class="hotpink">公开享受</span>将任何送到${his}面前的子宫据为己有的前景。`);
					slave.devotion += 1;
					subSlaveLikedFetish = 1;
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function cumdumpHeavyUseDevotion(slave) {
		if (slave.sexualFlaw === SexualFlaw.SELFHATING) {
			r.push(`由于有这么多其他奴隶在利用${his}的身体，${his}的人生目标——<span class="hotpink">只不过是一块肉</span>——已经实现了。`);
			slave.devotion += 5;
		} else if (slave.sexualFlaw === SexualFlaw.ATTENTION) {
			r.push(`由于对${his}身体的竞争很少，而且有如此多的奴隶渴望使用${him}，${his}成为关注中心的梦想<span class="hotpink">已经成真。</span>`);
			if (slave.weight < 10 && slave.belly < 100) {
				if (canDoVaginal(slave) && slave.vagina > 0 && canDoAnal(slave) && slave.anus > 0) {
					r.push(`${He} 每天结束时都抱着 ${his} 腹部，因充满精液而肿胀，惊叹于 ${him} 所受到的"关注"。`);
				} else if ((canDoVaginal(slave) && slave.vagina > 0) || (canDoAnal(slave) && slave.anus > 0)) {
					r.push(`由于${him}受到了所有这些“关注”，到一天结束时，${his}的肚子已经明显鼓了起来。`);
				}
			}
			slave.devotion += 5;
		} else if (slave.energy > 95) {
			r.push(`由于有这么多其他奴隶使用${his}的身体，${his}的<span class="hotpink">炽热性欲终于得到满足。</span>`);
			slave.devotion += 2;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function cumdumpLife(slave) {
		if (slave.fuckdoll > 0) {
			r.push(`被摆成一个玩物的姿势，供其他奴隶随意使用。`);
		} else if (slave.fetish === Fetish.MINDBROKEN) {
			r.push(`被留作一个无意识的玩物，供其他奴隶随意使用。`);
		} else if (slave.devotion <= 20) {
			if (slave.trust >= -20) {
				r.push(`被迫通过不断的惩罚来满足你其他奴隶的性需求。被责骂和强奸 <span class="gold"> 让 ${him} 害怕得服从。</span>`);
				slave.trust -= 5;
				if (slave.sexualQuirk === SexualQuirk.STRUGGLE) {
					r.push(`${He}秘密地喜欢被强奸<span class="hotpink">并且想要更多。</span>`);
					slave.devotion += 1;
				} else if (slave.sexualQuirk === SexualQuirk.GAGFUCK) {
					r.push(`${He}暗自享受这种口头辱骂<span class="hotpink">，还想要更多。</span>`);
					slave.devotion += 1;
				} else if (slave.sexualQuirk === SexualQuirk.PAINAL) {
					r.push(`${He}暗地里因肛奸<span class="hotpink">而兴奋，还想要更多。</span>`);
					slave.devotion += 1;
				}
			} else {
				r.push(`出于${his}恐惧，被迫满足你其他奴隶的性需求。在惩罚的威胁下被使用<span class="hotpink">使${him}习惯于屈从</span>，并<span class="gold">让${him}心怀恐惧。</span>`);
				slave.trust -= 2;
				slave.devotion += 2;
				if (slave.sexualQuirk === SexualQuirk.STRUGGLE) {
					r.push(`${He}私下喜欢被虐待，<span class="hotpink">并接受这一点。</span>`);
					slave.devotion += 1;
				} else if (slave.sexualQuirk === SexualQuirk.GAGFUCK) {
					r.push(`${He}私下里喜欢当口交玩具，并且<span class="hotpink">接受这一点。</span>`);
					slave.devotion += 1;
				} else if (slave.sexualQuirk === SexualQuirk.PAINAL) {
					r.push(`${He} 私下里喜欢当肛交玩具 <span class="hotpink">并接受这一点。</span>`);
					slave.devotion += 1;
				}
			}
		} else {
			r.push(`顺从地满足你其他奴隶的性需求。被所有人当作性发泄对象<span class="hotpink">让${him}保持良好的心态。</span>`);
			slave.devotion += 2;
			if (slave.sexualQuirk === SexualQuirk.STRUGGLE) {
				r.push(`${He} <span class="hotpink">公开享受</span> 其他奴隶可以从 ${him} 身上予取予求。`);
				slave.devotion += 1;
			} else if (slave.sexualQuirk === SexualQuirk.GAGFUCK) {
				r.push(`${He} <span class="hotpink">公开乐于</span>其他奴隶竟能命令${him}舔、吮或吸吮任何东西。`);
				slave.devotion += 1;
			} else if (slave.sexualQuirk === SexualQuirk.PAINAL) {
				r.push(`${He} <span class="hotpink">公开享受</span>其他奴隶可以不经询问就把任何东西塞进${his}屁股这件事。`);
				slave.devotion += 1;
			}
		}
		if (!canWalk(slave) && canMove(slave)) {
			r.push(`由于${he}被迫四处爬行，${he}格外脆弱。`);
		} else if (!canMove(slave)) {
			r.push(`由于${he}完全无法移动，${he}尤其脆弱。`);
		}
		if (domSlaveUnavailable) {
			r.push(`你的奴隶需要一些时间才能意识到${he}不再专属于${domName}，所以本周${he}很少受到关注。`);
			return;
		}
		// week-end reassignment (returning to previous job) can fuck up the subslave count if she's the only one...normally this should never happen
		if (App.EndWeek.saVars.subSlaveRatio === 0) {
			r.push(`${He}'s just returning to ${his} job, so ${he} 本周没怎么被使用。`);
			return;
		}
		const subSlaves = App.EndWeek.saVars.subSlaveMap.get(0) || [];
		if ((V.dormitoryPopulation + V.roomsPopulation - subSlaves.length) > 5) {
			const load = App.EndWeek.saVars.subSlaveRatio;
			if (load > 0.8) {
				r.push(`既然有足够多的其他奴隶一同服侍你的奴隶群 ${him}, ${he} sees limited action.`);
			} else if (load > 0.5) {
				r.push(`随着 ${his} servicing sisters, ${his} workload is reasonable and ${he} isn't overworked.`);
			} else if (load > 0.2) {
				r.push(`而 ${he} 在服侍你的奴隶群时可能会有帮手, ${he} is <span class="health dec">被他们共同的需求所淹没。</span>`);
				cumdumpHeavyUseDevotion(slave);
			} else {
				r.push(`自从`);
				if (subSlaves.length === 1) {
					r.push(`${he} is the only slave`);
				} else {
					r.push(`there are so few other slaves`);
				}
				r.push(`servicing your stock, ${he} is used to the <span class="health dec">point of exhaustion.</span>`);
				healthDamage(slave, 10);
				if (V.seeStretching === 1 && App.EndWeek.saVars.averageDick > 5) {
					if (canDoVaginal(slave) && slave.vagina.isBetween(0, 4)) {
						if ((slave.vagina * 40) - (App.EndWeek.saVars.averageDick * 5) < random(1, 100)) {
							r.push(`如此多的巨大阴茎在进出 ${his} pussy <span class="lime">loosen ${him} 起来。</span>`);
							slave.vagina++;
							actX(slave, "vaginal", 3);
						}
					}
					if (canDoAnal(slave) && slave.anus.isBetween(0, 4)) {
						if ((slave.anus * 40) - (App.EndWeek.saVars.averageDick * 5) < random(1, 100)) {
							r.push(`<span class="lime">${His} asshole is loosened</span> 在被如此多的巨型鸡巴猛干之后。`);
							slave.anus++;
							actX(slave, "anal", 3);
						}
					}
				}
				cumdumpHeavyUseDevotion(slave);
			}
		} else {
			r.push(`既然你需要释放的奴隶如此之少, ${he} sees little action.`);
		}
		// TODO: This needs some enhancement as currently cumDumps will have sex even if slaves aren't using them, and there's no tracking of who is actually fucking them.
		// service the fraction of the eligible slave population that's not served by another subslave between 1 and 5 times per day
		fuckCount = Math.ceil((random(7, 35) / App.EndWeek.saVars.subSlaveRatio) * healthPenalty(slave));
		SimpleSexAct.Slave(slave, fuckCount);
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function addFuckCount(slave) {
		if (canPenetrate(domSlave)) {
			fuckCount = random(15, 25);
			r.push(SimpleSexAct.Slaves(slave, domSlave, fuckCount));
		} else if (canPenetrate(slave) && ((canDoVaginal(domSlave) && domSlave.vagina > 0) || (canDoAnal(domSlave) && domSlave.anus > 0))) {
			/* yes, that means she rides her */
			penetrativeUse = random(15, 25);
			r.push(SimpleSexAct.Slaves(domSlave, slave, fuckCount));
		} else {
			fuckCount = random(15, 25);
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.SlaveState} domSlave
	 */
	function knockUpAnal(slave, domSlave) {
		seX(domSlave, "anal", slave, "penetrative", penetrativeUse);
		if (canPenetrate(slave) && tryKnockMeUp(domSlave, 30, 1, slave)) {
			const {he2, his2} = getPronouns(domSlave).appendSuffix('2');
			r.push(`With so many potent deposits into ${his2} 后庭肥沃，因此当 <span class="lime">${he2} ends up pregnant with ${subName}'s child.</span>`);
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.SlaveState} domSlave
	 */
	function stimulateSlaveProstate(slave, domSlave) {
		const {he2, his2} = getPronouns(domSlave).appendSuffix('2');
		r.push(`${domName} has ${his2} own private semen dispenser. ${domName} 有时会厌倦为了精液而卖力，所以 ${he2} spends the week`);
		if (hasAnyArms(domSlave)) {
			r.push(`stimulating poor ${subName}'s`);
		} else {
			r.push(`ordering ${subName} to stimulate ${his} own`);
		}
		if (slave.prostate) {
			r.push(`prostate`);
		} else {
			r.push(`balls`);
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function subLife(slave) {
		const {
			he2, him2, his2, himself2,
		} = getPronouns(domSlave).appendSuffix('2');

		/** @type {FC.Race|""} */
		let domRace;
		/** @type {FC.Race|""} */
		let subRace;
		if (V.seeRace === 1) {
			domRace = domSlave.race;
			subRace = slave.race;
		} else {
			domRace = "";
			subRace = "";
		}

		const domFacility = App.Utils.jobForAssignment(domSlave.assignment)?.facility;
		otherSubs = App.EndWeek.saVars.subSlaveMap.get(domSlave.ID)?.filter(id => id !== slave.ID) ?? [];

		r.push(`is serving <strong>${domName}</strong> this week`);
		if (otherSubs.length > 1) {
			r.push(`alongside ${otherSubs.length} other slaves`);
		} else if (otherSubs.length > 0) {
			const otherSub = getSlave(otherSubs[0]);
			if (otherSub) {
				r.push(`alongside`);
				if (isRivalP(slave, otherSub)) {
					r.push(`${his} ${rivalryTerm(slave)}`);
				} else if (haveRelationshipP(slave, otherSub)) {
					r.push(`${his} ${relationshipTerm(slave)}`);
				} else if (areRelated(slave, otherSub)) {
					r.push(`${his} ${relativeTerm(slave, otherSub)}`);
				}
				r.push(otherSub.slaveName);
			}
		}
		if (!assignmentVisible(domSlave) && domFacility) {
			r.push(`in ${domFacility.name}.`);
		} else {
			r.push(`in the penthouse.`);
		}
		if (hasAnyLegs(domSlave) && !canMove(slave)) {
			r.push(`自从 ${subName} cannot move, ${domName} has no trouble taking whatever ${he2} wants from ${him}.`);
		} else if (isAmputee(domSlave)) {
			r.push(`自从 ${he2} has no limbs, ${domName} 不得不额外费力地承受任何 ${he2} wants from ${subName}.`);
		}

		if (canPenetrate(domSlave)) {
			if (slave.anus === 0 && canDoAnal(slave) && slave.vagina === 0 && canDoVaginal(slave)) {
				r.push(`Of course, ${he2} respects ${subName}'的处女穴且不插入 ${him}.`);
			} else if (slave.anus === 0 && canDoAnal(slave)) {
				r.push(`Of course, ${he2} respects ${subName}'的肛门处女之身且不插入 ${him} there.`);
			} else if (slave.vagina === 0 && canDoVaginal(slave)) {
				r.push(`Of course, ${he2} respects ${subName}'s virginity and does not penetrate ${his} 小穴。`);
			}
		}

		const hands = hasBothArms(slave) ? "hands" : "hand";
		if (domSlave.energy <= 20 || (!onBedRest(V.PC, true) && ["ravish", "ravished"].includes(getPersonalAttentionType(slave.ID)))) { // Dom doesn't fuck sub if frigid or being ravished by Player
			if (domSlave.energy <= 20) {
				r.push(`${domName} is frigid,`);
			} else { // Ravaged
				r.push(`${domName} 被你彻底蹂躏，`);
			}
			r.push(`于是${he2}只是为图舒适和方便而使用${subName}。${subName}彻底清洗${his}上司的${domRace}身体，夜里则用${his}自己的${subRace}身体给${domName}暖床。<span class="hotpink">${domName}享受着这份安逸与陪伴。</span>`);
		} else if (domSlave.fetishStrength > 60 && domSlave.fetish === Fetish.BUTTSLUT) {
			domSlaveUsedFetish = 1;
			if (canPenetrate(slave) && canDoAnal(domSlave) && (domSlave.anus !== 0)) {
				if (slave.devotion < -20) {
					if (domFetishKnown) {
						r.push(`由于 ${domName} 爱肛交,`);
					} else {
						r.push(`${domName}，结果发现，<span class="lightcoral">真的很喜欢肛交，</span> 所以`);
						domSlave.fetishKnown = 1;
					}
					r.push(`${subName}发现${himself}被迫用${his}硬挺的阴茎去满足${domName}那贪得无厌的屁股。${He}整周都试图避开${domName}，因为${domName}不停地强迫${him}让${his}的${subRace}阴茎硬起来，好让${domName}能骑着${his2}的${domRace}屁股在它上面上下起伏。<span class="hotpink">${domName}很享受这一周拥有${his2}自己的专属阴茎，</span>哪怕它还得被哄着才行。`);
				} else if (slave.devotion <= 50) {
					if (domFetishKnown) {
						r.push(`由于 ${domName} 爱肛交,`);
					} else {
						r.push(`${domName}，结果发现，<span class="lightcoral">真的很喜欢肛交，</span> 所以`);
						domSlave.fetishKnown = 1;
					}
					r.push(`${subName}发现${himself}不断被要求用${his}硬挺的阴茎去满足${domName}那贪得无厌的屁股。${He}整周都拼命让${himself}保持硬挺，因为${domName}总是期望${his}的${subRace}阴茎勃起，好让${domName}能骑着${his2}的${domRace}屁股在它上面上下起伏。<span class="hotpink">${domName}很享受这一周拥有${his2}自己的专属阴茎。</span>`);
				} else {
					if (domFetishKnown) {
						r.push(`由于 ${domName} 热爱肛交，而 ${subName} 有坚硬的阴茎`);
					} else {
						r.push(`${domName}，结果发现，<span class="lightcoral">真的很喜欢肛交</span>，而${subName}有坚硬的阴茎，所以`);
						domSlave.fetishKnown = 1;
					}
					r.push(`她们俩在一起玩得很开心。`);
					if (hasAnyLegs(domSlave)) {
						r.push(`${domName} 不断将 ${his2} 的肛门 ${girl} 玩具拉进浴室和角落里。`);
					} else {
						r.push(`${domName} 有 ${his2} 的肛门 ${girl} 玩具，它握着 ${his2}`);
						if (isAmputee(domSlave)) {
							r.push(`limbless`);
						}
						r.push(`torso`);
					}
					r.push(`这样${he2}就能骑着那根${subRace}阴茎，用${his2}的${domRace}屁股上下套弄。<span class="hotpink">${domName}享受了一整周持续不断的屁股欢爱。</span>`);
				}
				penetrativeUse = random(9, 12);
				seX(domSlave, "anal", slave, "penetrative", penetrativeUse);
				knockUpAnal(slave, domSlave);
			} else if (canDoAnal(domSlave)) {
				if (slave.devotion < -20) {
					if (domFetishKnown) {
						r.push(`由于 ${domName} 爱肛交,`);
					} else {
						r.push(`${domName}，结果发现，<span class="lightcoral">真的很喜欢肛交，</span> 所以`);
						domSlave.fetishKnown = 1;
					}
					r.push(`${subName}发现${himself}被迫听从命令舔肛。${He}整周都试图避免用${his} ${subRace}的嘴去伺候${domName}那永不满足的${domRace}屁股，但${domName}坚持要求。<span class="hotpink">${domName}很享受能强迫${subName}伺候${his2}的屁股。</span>`);
				} else if (slave.devotion <= 50) {
					if (domFetishKnown) {
						r.push(`由于 ${domName} 爱肛交,`);
					} else {
						r.push(`${domName}，结果发现，<span class="lightcoral">真的很喜欢肛交，</span> 所以`);
						domSlave.fetishKnown = 1;
					}
					r.push(`${subName}发现${himself}正听从命令舔肛。${He}整周都在用${his} ${subRace}的嘴伺候${domName}那永不满足的${domRace}屁股。<span class="hotpink">${domName}很享受${his2}的屁股能在${he2}想要时得到取悦。</span>`);
				} else {
					if (domFetishKnown) {
						r.push(`既然${domName}喜欢肛交,`);
					} else {
						r.push(`${domName}，结果发现，<span class="lightcoral">真的很喜欢肛交，</span> 所以`);
						domSlave.fetishKnown = 1;
					}
					r.push(`${subName}对${his2}的屁股百般照料。${He}整周都在用${his} ${subRace}的嘴伺候${domName}那永不满足的${domRace}屁股。<span class="hotpink">${domName}喜欢有一个热情的后庭玩伴。</span>`);
				}
				oralUse = random(9, 12);
				seX(slave, "oral", domSlave, "anal", oralUse);
			} else {
				if (slave.devotion < -20) {
					if (domFetishKnown) {
						r.push(`既然${domName}喜欢${his2}的臀部，`);
					} else {
						r.push(`原来 ${domName} <span class="lightcoral">真的很喜欢 ${his2} 的臀部被摸，</span> 所以`);
						domSlave.fetishKnown = 1;
					}
					r.push(`${subName} 发现 ${himself} 被迫`);
					if (!hasAnyArms(slave)) {
						r.push(`massage`);
					} else {
						r.push(`fondle`);
					}
					r.push(`听从命令做这事。${He}整周都试图避免用${his} ${subRace}去伺候${domName}的${domRace}屁股`);
					if (!hasAnyArms(slave)) {
						r.push(`face,`);
					} else {
						r.push(`${hands},`);
					}
					r.push(`但${domName}坚持如此。<span class="hotpink">${domName}很享受能强迫${subName}为${his2}的臀部服务。</span>`);
				} else if (slave.devotion <= 50) {
					if (domFetishKnown) {
						r.push(`既然${domName}喜欢${his2}的臀部，`);
					} else {
						r.push(`原来 ${domName} <span class="lightcoral">真的很喜欢 ${his2} 的臀部被摸，</span> 所以`);
						domSlave.fetishKnown = 1;
					}
					r.push(`${subName} finds ${himself}`);
					if (!hasAnyArms(slave)) {
						r.push(`massaging`);
					} else {
						r.push(`fondling`);
					}
					r.push(`服从命令。${He}整周都在用${his} ${subRace}为${domName}的${domRace}臀部服务`);
					if (!hasAnyArms(slave)) {
						r.push(`脸上。`);
					} else {
						r.push(`${hands}.`);
					}
					r.push(`<span class="hotpink">${domName}很享受随时在${he2}想要时让${his2}的臀部得到取悦。</span>`);
				} else {
					if (domFetishKnown) {
						r.push(`既然${domName}喜欢${his2}玩弄后庭，`);
					} else {
						r.push(`${domName}，原来<span class="lightcoral">真的很喜欢${his2}的臀部被玩弄，</span>所以`);
						domSlave.fetishKnown = 1;
					}
					r.push(`${subName}对${his2}的臀部百般呵护。${He}整周都在用${his} ${subRace}抚摸${domName}的${domRace}臀部`);
					if (!hasAnyArms(slave)) {
						r.push(`脸上。`);
					} else {
						r.push(`${hands}.`);
					}
					r.push(`<span class="hotpink">${domName}喜欢有一个如此迷恋${his2}臀部的玩伴。</span>`);
				}
			}
			if (slave.need && slave.fetish === Fetish.BUTTSLUT) {
				if (slave.fetishKnown) {
					r.push(`${subName}需要这种玩法才能真正获得性满足；本周，${his}生活中那个形如屁股的空缺被填补了。`);
				}
				subSlaveLikedFetish = 1;
			}
		} else if (slave.devotion >= -20 && domSlave.fetish === Fetish.SUBMISSIVE && domSlave.fetishStrength > 60) {
			domSlaveUsedFetish = 1;
			if (domFetishKnown) {
				r.push(`${domName} 喜欢顺从，并告诉`);
			} else {
				r.push(`原来 ${domName} <span class="lightcoral">真的很喜欢顺从，</span> 所以 ${he2} 告诉`);
				domSlave.fetishKnown = 1;
			}
			r.push(`${subName} to fuck ${him2}; when ${subName} asks how, ${domName} tells ${him} to take charge.`);
			if (canPenetrate(slave)) {
				penetrativeUse = random(9, 12);
				if (isAmputee(slave)) {
					if (canDoVaginal(domSlave) && domSlave.vagina !== 0) {
						r.push(`在${subName}无肢身体的重量下，${domName}发现${himself2}，而${his2} ${domRace}的缝隙容纳着一根急切的${subRace}阴茎。之后，${domName}不断亲吻${his2}这位令人满意的上位者，以回报${his}的努力。${domName} <span class="hotpink">享受着为期一周的持续臣服，</span>尽管${he}从技术上讲是被利用的，${subName} <span class="hotpink">并不介意</span>被期望去操一个愿意迎合的阴道。`);
						seX(domSlave, "vaginal", slave, "penetrative", penetrativeUse);
						if (tryKnockMeUp(domSlave, 30, 0, slave)) {
							r.push(`有这么多浓烈的精液浇在${his2}的子宫颈上，<span class="lime">${he2}怀上${subName}的孩子也就不足为奇了。</span>`);
						}
					} else if (canDoAnal(domSlave) && domSlave.anus !== 0) {
						r.push(`在${subName}无肢身体的重量下，${domName}发现${himself2}，而${his2} ${domRace}的臀部容纳着一根急切的${subRace}阴茎。之后，${domName}不断亲吻${his2}这位令人满意的上位者，以回报${his}的努力。${domName} <span class="hotpink">享受着为期一周的持续臣服，</span>尽管${he}从技术上讲是被利用的，${subName} <span class="hotpink">并不介意</span>被期望去操一个愿意迎合的屁眼。`);
						knockUpAnal(slave, domSlave);
					} else {
						r.push(`在${subName}无肢身体的重量下，${domName}发现${his2}的头，而${his2} ${domRace}的脸容纳着一根急切的${subRace}阴茎。之后，${domName}不断亲吻${his2}这位令人满意的上位者，以回报${his}的努力。${domName} <span class="hotpink">享受着为期一周的持续臣服，</span>尽管${he}从技术上讲是被利用的，${subName} <span class="hotpink">并不介意</span>被期望去操一个愿意迎合的屁眼。`);
						seX(domSlave, "oral", slave, "penetrative", penetrativeUse);
					}
				} else {
					if (canDoVaginal(domSlave) && domSlave.vagina !== 0) {
						r.push(`${domName}发现${himself2}，${his2}的脸被紧紧按在${his2}的床单上，${his2}${domRace}的小穴容纳着${subName}急切的${subRace}鸡巴。事后，${domName}对${his2}令人满意的上位者献上无数亲吻。${domName}<span class="hotpink">享受了一周持续不断的臣服，</span>尽管${he}严格来说是被利用，${subName}<span class="hotpink">并不介意</span>被要求去操一个心甘情愿的小穴。`);
						seX(domSlave, "vaginal", slave, "penetrative", penetrativeUse);
						if (tryKnockMeUp(domSlave, 30, 0, slave)) {
							r.push(`有这么多浓烈的精液浇在${his2}的子宫颈上，<span class="lime">${he2}怀上${subName}的孩子也就不足为奇了。</span>`);
						}
					} else if (canDoAnal(domSlave) && domSlave.anus !== 0) {
						r.push(`${domName}发现${himself2}，${his2}的脸被紧紧按在${his2}的床单上，${his2}${domRace}的屁股容纳着${subName}急切的${subRace}鸡巴。事后，${domName}对${his2}令人满意的上位者献上无数亲吻。${domName}<span class="hotpink">享受了一周持续不断的臣服，</span>尽管${he}严格来说是被利用，${subName}<span class="hotpink">并不介意</span>被要求去操一个心甘情愿的屁眼。`);
						seX(domSlave, "anal", slave, "penetrative", penetrativeUse);
						if (tryKnockMeUp(domSlave, 30, 1, slave)) {
							r.push(`鉴于有如此多强效的精液注入${his2}肥沃的后庭，<span class="lime">${he2}最终怀上${subName}的孩子也就不足为奇了。</span>`);
						}
					} else {
						r.push(`${domName}发现${himself2}，${his2}的脸被紧紧按在${subName}的胯间，${his2}${domRace}的脸容纳着${subRace}急切的鸡巴。事后，${domName}对${his2}令人满意的上位者献上无数亲吻。${domName}<span class="hotpink">享受了一周持续不断的臣服，</span>尽管${he}严格来说是被利用，${subName}<span class="hotpink">并不介意</span>被要求去操一个心甘情愿的屁眼。`);
						seX(domSlave, "oral", slave, "penetrative", penetrativeUse);
					}
				}
			} else if (slave.clit > 2) {
				if (isAmputee(slave)) {
					r.push(`${domName}发现${himself2}被${subName}无肢体的身体的重量压住，而${his}迅速变硬的${subRace}阴蒂正急切地被推入${his2} ${domRace}嘴里。事后，${domName}因${his}的努力而对${his2}这位令人满意的上位者大加亲吻。`);
				} else {
					r.push(`${domName}发现${himself2}的${his2}背部被紧紧压入${his2}床单，而${subName}迅速变硬的阴蒂正急切地被推入${his2}嘴里。事后，${domName}对${his2}这位令人满意的上位者大加亲吻。`);
				}
				r.push(`${domName} <span class="hotpink">享受着一周持续的顺从，</span>而且尽管${he}严格来说是被使用，${subName} <span class="hotpink">并不介意</span>持续的口部关注。`);
				penetrativeUse = random(9, 12);
				seX(domSlave, "oral", slave, "penetrative", penetrativeUse);
			} else {
				if (isAmputee(slave)) {
					if (canDoVaginal(domSlave)) {
						r.push(`${domName}发现${himself2}在${subName}无肢体的身体的重压下，而${his2} ${domRace}的阴缝正被一条急切的舌头骚扰。事后，${domName}因${his}的努力而对${his2}这位令人满意的上位者大加亲吻。${domName} <span class="hotpink">享受着一周持续的顺从，</span>而且尽管${he}严格来说是被使用，${subName} <span class="hotpink">并不介意</span>被要求折磨一个心甘情愿的阴户。`);
						oralUse = random(9, 12);
						seX(domSlave, "vaginal", slave, "oral", oralUse);
					} else if (!(domSlave.chastityPenis) && domSlave.dick > 0) {
						r.push(`${domName}发现${himself2}被压在${subName}无肢的身体下，${subRace}的嘴唇紧紧含住${his2}的${domRace}阴茎。事后，${domName}对${his2}令人满意的主导者百般亲吻，以酬谢${his}的努力。${domName} <span class="hotpink">享受着为期一周的持续臣服，</span>尽管${he}从技术上说是在被利用，${subName} <span class="hotpink">却不介意</span>被要求去折磨一根心甘情愿的阴茎。`);
						oralUse = random(9, 12);
						seX(slave, "oral", domSlave, "penetrative", oralUse);
					} else {
						r.push(`${domName}发现${himself2}被压在${subName}无四肢的身体下，并且`);
						if (domSlave.boobs >= 300) {
							r.push(`${his2} ${domRace} tits`);
						} else {
							r.push(`${his2} ${nippleColor(domSlave)} 乳头`);
						}
						r.push(`正遭到一张热切的嘴的攻击。事后，${domName}对${his2}令人满意的主导者百般亲吻，以酬谢${his}的努力。${domName} <span class="hotpink">享受着为期一周的持续臣服，</span>尽管${he}从技术上说是在被利用，${subName} <span class="hotpink">不介意</span>被要求去玩弄一个心甘情愿的胸部。`);
						oralUse = random(9, 12);
						seX(slave, "oral", domSlave, "mammary", oralUse);
					}
				} else {
					if (canDoVaginal(domSlave) && domSlave.vagina !== 0) {
						r.push(`${domName}发现${himself2}，${his2}的脸被牢牢按进${his2}的床单里，${his2}的${domRace}阴缝正容纳着${subName}不断抽插的${subRace}手指。事后，${domName}对${his2}令人满意的主导者百般亲吻。${domName} <span class="hotpink">享受着为期一周的持续臣服，</span>尽管${he}从技术上说是在被利用，${subName} <span class="hotpink">并不介意这种乐趣。</span>`);
						fuckCount = random(9, 12);
						seX(domSlave, "vaginal", slave, "penetrative", fuckCount);
					} else if (canDoAnal(domSlave) && domSlave.anus !== 0) {
						r.push(`${domName}发现${himself2}，${his2}的脸被牢牢按进${his2}的床单里，${his2}的${domRace}臀部正容纳着${subName}不断抽插的${subRace}手指。事后，${domName}对${his2}令人满意的主导者百般亲吻。${domName} <span class="hotpink">享受着为期一周的持续臣服，</span>尽管${he}从技术上说是在被利用，${subName} <span class="hotpink">并不介意这种乐趣。</span>`);
						fuckCount = random(9, 12);
						seX(domSlave, "anal", slave, "penetrative", fuckCount);
					} else {
						r.push(`${domName} 发现 ${himself2} 被紧紧按进 ${his2} 的床单里，${his2}`);
						if (domSlave.boobs >= 300) {
							r.push(`${domRace} tits`);
						} else {
							r.push(`${nippleColor(domSlave)} nipples`);
						}
						r.push(`被${subName}的${subRace}手指粗暴地摆弄。事后，${domName}对${his2}令人满意的上身大加亲吻。${domName} <span class="hotpink">享受着为期一周的持续顺从，</span> 尽管严格来说${he}是在被利用，${subName} <span class="hotpink">却并不介意这种乐趣。</span>`);
						fuckCount = random(9, 12);
						seX(domSlave, "mammary", slave, "penetrative", fuckCount);
					}
				}
			}
			if (slave.need && slave.fetish === Fetish.DOM) {
				if (slave.fetishKnown) {
					r.push(`${subName}需要这种权力才能真正获得性满足；本周，${his}控制的欲望得到了满足。`);
				}
				subSlaveLikedFetish = 1;
			}
			slave.devotion += 1;
		} else if (slave.devotion >= -20 && domSlave.fetishStrength > 60 && domSlave.fetish === Fetish.DOM && canWalk(domSlave)) {
			domSlaveUsedFetish = 1;
			if (domFetishKnown) {
				r.push(`${domName}喜欢支配，`);
			} else {
				r.push(`${domName}，结果发现，<span class="lightcoral">非常喜欢支配，</span>`);
				domSlave.fetishKnown = 1;
			}
			r.push(`${subName}第一次意识到${he}这周会遭遇什么，是在${domName}于宿舍伏击${him}、从背后扑倒${him}并`);
			if (isAmputee(slave)) {
				r.push(`bursts out`);
				if (canTalk(domSlave)) {
					r.push(`laughing`);
				} else {
					r.push(`in silent laughter`);
				}
				r.push(`对${his}没有四肢就无法扶正${himself}的无能`);
			} else {
				r.push(`用床单把${him}五花大绑。`);
			}
			r.push(`${subName}微微扭动，但直到${domName}开始小心地挑逗${his} ${subRace}时，才真正开始试图逃跑`);
			if (slave.dick > 0 && !(slave.chastityPenis)) {
				r.push(`dickhead,`);
			} else if (slave.clit > 0) {
				r.push(`clit,`);
			} else if (canDoVaginal(slave)) {
				r.push(`pussy,`);
			} else {
				r.push(`nipples,`);
			}
			r.push(`让${him}一直悬在高潮边缘，并让${him}苦苦哀求。对${subName}来说，这是漫长但<span class="hotpink">培养服从</span>的一周，而${domName}当然<span class="hotpink">很享受${his2}这个玩具。</span>`);
			slave.devotion += 1;
			if (slave.need && slave.fetish === Fetish.SUBMISSIVE) {
				if (slave.fetishKnown) {
					r.push(`${subName}需要这种对待才能真正在性方面得到满足；本周，${his}被控制的欲望得到了满足。`);
				}
				subSlaveLikedFetish = 1;
			}
		} else if (domSlave.fetishStrength > 60 && domSlave.fetish === Fetish.SADIST && canWalk(domSlave)) {
			domSlaveUsedFetish = 1;
			if (domFetishKnown) {
				r.push(`${domName}喜欢施加痛苦，`);
			} else {
				r.push(`${domName}，事实证明，<span class="lightcoral">真的很喜欢施加痛苦，</span>`);
				domSlave.fetishKnown = 1;
			}
			r.push(`${subName}首次察觉到${he}这周要面对什么，是当${domName}在宿舍伏击${him}、从背后扑倒${him}，并用床单将${him}五花大绑时。`);
			if (canTalk(domSlave)) {
				r.push(`${domName}凑近无法动弹的${subName}的耳边，低声对${him}说，${he}还不如大声尖叫。`);
			} else {
				r.push(`${domName} 小心地用手势向 ${him} 示意 ${he} 不如尖叫出来。`);
			}
			r.push(`${subName}试图逃脱的挣扎在此刻变得绝望，而当本周第一次<span class="health dec">殴打</span>开始时，就更加绝望了。后来，${he}试着变得软绵绵、不反抗，但这只是让恼火的${domName}更加用力地殴打${his2}这个痛苦奴隶，直到${he2}再次有所反应。这是漫长且<span class="hotpink">意志崩溃</span>的一周，对${subName}来说，而${domName}当然<span class="hotpink">享受折磨${his2}的玩具。</span>`);
			slave.devotion += 1;
			healthDamage(slave, 3);
			if (slave.need && slave.fetish === Fetish.MASOCHIST) {
				if (slave.fetishKnown) {
					r.push(`${subName}需要这种对待才能真正获得性满足；本周，${his}受虐的欲望得到了满足。`);
				}
				subSlaveLikedFetish = 1;
			}
		} else if (domSlave.fetishStrength > 60 && domSlave.fetish === Fetish.MASOCHIST && hasAnyLimbs(slave)) {
			domSlaveUsedFetish = 1;
			if (domFetishKnown) {
				r.push(`${domName} loves pain,`);
			} else {
				r.push(`${domName}，结果发现，<span class="lightcoral">非常喜欢疼痛，</span>`);
				domSlave.fetishKnown = 1;
			}
			r.push(`而${subName}第一次意识到${he}这周将要面对什么，是在${domName}的时候`);
			if (canHold(domSlave)) {
				r.push(`hands ${him}`);
			} else if (canTalk(domSlave)) {
				r.push(`命令${him}拿起`);
			} else {
				r.push(`gestures at`);
			}
			if (domFetishKnown) {
				r.push(`${his2} favorite`);
			} else {
				r.push(`a`);
			}
			r.push(`crop and implores ${subName} to punish ${him2}; ${domName} has been bad and ${subName} needs to teach ${him2} a lesson. ${subName} spends a long and <span class="trust inc">empowering</span> week learning new ways to <span class="health dec">inflict pain</span> on someone, not that the <span class="hotpink">thoroughly bruised ${domName} will complain.</span>`);
			slave.trust += 1;
			healthDamage(domSlave, 3);
			if (slave.need && slave.fetish === Fetish.SADIST) {
				if (slave.fetishKnown) {
					r.push(`${subName}需要这种玩法才能真正获得性满足；本周，${his}施虐的欲望得到了满足。`);
				}
				subSlaveLikedFetish = 1;
			}
		} else if (domSlave.fetishStrength > 60 && domSlave.fetish === Fetish.BOOBS && domSlave.boobs >= 300) { // I require flat content - focus on subSlave's tits unless she too is flat.
			domSlaveUsedFetish = 1;
			if (domSlave.nipples === NippleShape.FUCKABLE && canPenetrate(slave)) {
				if (domFetishKnown) {
					r.push(`自从 ${domName} loves to have ${his2} nipples fucked,`);
				} else {
					r.push(`${domName}, it turns out, <span class="lightcoral">really likes having ${his2} nipples fucked,</span> so`);
					domSlave.fetishKnown = 1;
				}
				r.push(`${subName} spends the week getting to use ${his} dick for a change. ${subName}'s ${subRace} body thrusting into ${domName}'s supple ${domRace} breasts is a frequent sight as ${domName} takes ${his2} pleasure. <span class="hotpink">${domName} enjoys being able to use ${subName}.</span>`);
				penetrativeUse = random(9, 12);
				seX(domSlave, "mammary", slave, "penetrative", penetrativeUse);
			} else if (domSlave.lactation > 0) {
				if (domFetishKnown) {
					r.push(`自从 ${domName} loves giving milk,`);
				} else {
					r.push(`${domName}, it turns out, <span class="lightcoral">really likes giving milk,</span> so`);
					domSlave.fetishKnown = 1;
				}
				if (slave.devotion < -20) {
					r.push(`${subName} finds ${himself} forced to nurse. ${He} 整周都在试图避免大口灌饮来自 ${domName}'s ${nippleColor(domSlave)} ${domRace} nipples with ${his} ${subRace} mouth, but ${domName} insists. <span class="hotpink">${domName} enjoys being able to force ${subName} to drink from ${him2}.</span>`);
				} else if (slave.devotion <= 50) {
					r.push(`${subName} finds ${himself} constantly nursing. ${He} 整周都顺从地喝着来自 ${domName}'s ${nippleColor(domSlave)} ${domRace} nipples with ${his} ${subRace} mouth, to ${domName}'s motherly satisfaction. <span class="hotpink">${domName} enjoys having ${subName} to drink from ${him2} whenever ${he2} feels overfull.</span>`);
				} else {
					r.push(`${subName} constantly nurses from ${him2}. ${He} 整周都开心地喝着来自 ${domName}'s ${nippleColor(domSlave)} ${domRace} nipples with ${his} hungry ${subRace} mouth, to ${domName}'s motherly delight. <span class="hotpink">${domName} loves having ${subName} to feed and fill.</span>`);
				}
			} else {
				if (domFetishKnown) {
					r.push(`自从 ${domName} loves having ${his2} breasts attended to,`);
				} else {
					r.push(`${domName}, it turns out, <span class="lightcoral">really likes having ${his2} breasts touched,</span> so`);
					domSlave.fetishKnown = 1;
				}
				if (slave.devotion < -20) {
					r.push(`${subName} finds ${himself} forced to`);
					if (!hasAnyArms(slave)) {
						r.push(`nuzzle and suck.`);
					} else {
						r.push(`揉捏、按摩，甚至吮吸。`);
					}
					r.push(`${He} 这一周都在设法避免服侍 ${domName}'s ${domRace} breasts with ${his} ${subRace}`);
					if (!hasAnyArms(slave)) {
						r.push(`face,`);
					} else {
						r.push(`${hands},`);
					}
					r.push(`but ${domName} insists. <span class="hotpink">${domName} enjoys being able to force ${subName} to see to ${his2} tits.</span>`);
				} else if (slave.devotion <= 50) {
					r.push(`${subName} finds ${himself}`);
					if (!hasAnyArms(slave)) {
						r.push(`nuzzling and sucking.`);
					} else {
						r.push(`揉捏、按摩，甚至吮吸。`);
					}
					r.push(`${He} 这一周都顺从地用 ${his} ${subRace} 伺候 ${domName} 的 ${domRace} 乳房`);
					if (!hasAnyArms(slave)) {
						r.push(`face,`);
					} else {
						r.push(`${hands},`);
					}
					r.push(`to ${domName}'s languorous pleasure. <span class="hotpink">${domName} enjoys having ${subName} to see to ${his2} tits.</span>`);
				} else {
					r.push(`${subName} 不知羞耻地娇惯 ${his2} 的乳房。${He} 这一周都专心地用 ${his} ${subRace} 按摩 ${domName} 的 ${domRace} 乳房`);
					if (!hasAnyArms(slave)) {
						r.push(`face,`);
					} else {
						r.push(`${hands},`);
					}
					r.push(`sucking lovingly at ${his2} 乳头，并用乳液照料每一处，以及`);
					if (!hasAnyArms(slave)) {
						r.push(`精油（${he} 没有手，只能尽力而为）。`);
					} else {
						r.push(`oils.`);
					}
					r.push(`他们睡在一起，以便${subName}能够`);
					if (!hasAnyArms(slave)) {
						r.push(`snuggle into ${his2} bust`);
					} else {
						r.push(`hold ${his2} boobs`);
					}
					r.push(`as ${he} 入睡，有时会让两人都睡得更少，因为玩弄乳房会持续到深夜。 <span class="hotpink">${domName} enjoys having ${subName} to see to ${his2} tits.</span>`);
				}
			}
			if (domSlave.lactation > 0) {
				domSlave.lactationDuration = 2;
				domSlave.boobs -= domSlave.boobsMilk;
				domSlave.boobsMilk = 0;
			}
			oralUse = random(9, 12);
			seX(domSlave, "mammary", slave, "penetrative", oralUse);
			if (slave.need && slave.fetish === Fetish.BOOBS) {
				if (slave.fetishKnown) {
					r.push(`${subName} 需要这种玩法才能真正获得性满足; this week,`);
					if (slave.boobs < 400) {
						r.push(`${his}生活中那些乳房形状的空缺被填补了。`);
					} else {
						r.push(`${his}对${his}生活中拥有更多乳房的渴望得到了满足。`);
					}
				}
				subSlaveLikedFetish = 1;
			}
		} else if (slave.balls !== 0 && ((slave.chastityPenis === 0 && slave.dick > 0) || (slave.chastityVagina === 0)) && domSlave.fetishStrength > 60 && domSlave.fetish === Fetish.CUMSLUT) {
			domSlaveUsedFetish = 1;
			if (canAchieveErection(slave)) {
				if (domFetishKnown) {
					r.push(`自从 ${domName} loves cum, and ${subName} has a dick,`);
				} else {
					r.push(`${domName}, it turns out, <span class="lightcoral">really likes cum,</span> and ${subName} has a dick, so`);
					domSlave.fetishKnown = 1;
				}
				stimulateSlaveProstate(slave, domSlave);
				r.push(`to force ${him} to climax so ${domName} can wrap ${his2} ${domRace} lips around ${subName}'s ${subRace} dickhead to suck down ${his} cum. <span class="hotpink">${domName} 喜欢随时有一个顺从的鸡巴供自己使唤。</span>`);
			} else if (slave.dick > 0 && !canAchieveErection(slave)) {
				if (domFetishKnown) {
					r.push(`自从 ${domName} loves cum, and ${subName} has a dick,`);
				} else {
					r.push(`${domName}, it turns out, <span class="lightcoral">really likes cum,</span> and ${subName} has a dick, so`);
					domSlave.fetishKnown = 1;
				}
				r.push(`${domName} has ${his2} 自己专属的精液分配器，尽管它相当疲软。 ${domName} 有时会厌倦为了精液而卖力，所以 ${he2} spends the week making ${subName} painstakingly bring ${his} flaccid dick almost to orgasm before ${domName} wraps ${his2} ${domRace} lips around ${subName}'s ${subRace} 软塌塌的龟头供人吮吸精液。 <span class="hotpink">${domName} 喜欢随时有一个顺从的鸡巴供自己使唤。</span>`);
			} else {
				if (domFetishKnown) {
					r.push(`自从 ${domName} loves cum, and ${subName} has balls,`);
				} else {
					r.push(`${domName}, it turns out, <span class="lightcoral">really likes cum,</span> and ${subName} has balls, so`);
					domSlave.fetishKnown = 1;
				}
				stimulateSlaveProstate(slave, domSlave);
				r.push(`迫使${him}达到高潮，好让${domName}把${his2} ${domRace}双唇覆在${subName}的${subRace}上`);
				if (slave.vagina >= 0) {
					r.push(`urethra`);
				} else {
					r.push(`smooth crotch`);
				}
				r.push(`to catch ${his} cum. <span class="hotpink">${domName} enjoys having ${his2} little sperm fountain.</span>`);
			}
			penetrativeUse = random(9, 12);
			seX(domSlave, "oral", slave, "penetrative", penetrativeUse);
		} else if (domSlave.fetishStrength > 60 && domSlave.fetish === Fetish.HUMILIATION && hasAnyLegs(slave)) {
			domSlaveUsedFetish = 1;
			if (domFetishKnown) {
				r.push(`${domName} loves being degraded, and`);
			} else {
				r.push(`${domName}, it turns out, <span class="lightcoral">really likes being degraded,</span> so`);
				domSlave.fetishKnown = 1;
			}
			r.push(`${subName}首次意识到${he}这周将要面对什么，是在${domName}时`);
			if (canWalk(domSlave)) {
				r.push(`护送 ${him} 去食堂吃午饭`);
			} else {
				r.push(`恳求带自己去食堂吃午饭`);
			}
			r.push(`and settles ${himself2}`);
			if (hasBothLegs(slave)) {
				r.push(`between ${subName}'s legs,`);
			} else {
				r.push(`in ${subName}'s crotch,`);
			}
			r.push(`before asking for ${his2} 将适量的份量装盘。 ${subName} struggles to eat`);
			if (slave.dick > 0) {
				if (slave.chastityPenis) {
					r.push(`用急切的舌头探弄着周围的缝隙 ${his} 贞操锁试图收集每一滴奴隶食物。`);
				} else {
					r.push(`while ${his}`);
					if (slave.dick === 1) {
						r.push(`tiny`);
					} else if (slave.dick === 2) {
						r.push(`cute`);
					} else if (slave.dick === 3) {
						r.push(`average`);
					} else if (slave.dick === 4) {
						r.push(`big`);
					} else if (slave.dick === 5) {
						r.push(`impressive`);
					} else if (slave.dick === 6) {
						r.push(`huge`);
					} else if (slave.dick === 7) {
						r.push(`gigantic`);
					} else if (slave.dick === 8) {
						r.push(`titanic`);
					} else if (slave.dick === 9) {
						r.push(`absurd`);
					} else if (slave.dick === 10) {
						r.push(`inhuman`);
					} else {
						r.push(`immense`);
					}
					if (canAchieveErection(slave)) {
						r.push(`erection`);
					} else {
						r.push(`dick`);
					}
					r.push(`被舔干净，任何沾在上面的奴隶食物都不剩。`);
					if (domSlave.skill.oral - ((slave.dick * 15) - 20) >= 0) {
						r.push(`${subName} practically throws ${his} cup when ${domName} sucks the entire length of ${his} dick into ${his2} mouth${canPenetrateThroat(slave) ? `and down ${his2} throat` : ``}, and`);
					} else {
						r.push(`当 ${domName} 用 ${his2} 双唇包裹住 ${his} 龟头时，${subName} 不禁颤抖起来，`);
					}
					r.push(`努力维持哪怕一丝镇定，同时 ${domName} works for ${his2} dessert.`);
					if (slave.ballType !== "sterile" && slave.balls > 0) {
						r.push(`这种刺激不可避免地让 ${him} 达到临界点，`);
						if (slave.vasectomy) {
							r.push(`迫使 ${him} 猛地挺动，把 ${his} 的阴茎顶进 ${domName} 体内过深。`);
						} else if (slave.balls >= 30 || slave.prostate > 2) {
							r.push(`unleashing a massive spurt down ${domName}'s throat. ${domName} 干呕着向后退开，接下了剩下的 ${subName}'的精液洒在${his2}的脸和身体上。${domName}无法'甚至连掩盖发生的事都远远做不到 — just the way ${he2} likes it.`);
						} else if (slave.balls >= 10) {
							r.push(`filling ${domName}'s ${canPenetrateThroat(slave) ? `mouth and throat` : `mouth`} with such volume it sprays out ${his2} nose. ${domName} stands no chance of cleaning ${himself2} up without being seen — quite enjoyable, really.`);
						} else {
							r.push(`giving ${domName} a cum chaser to ${his2} meal.`);
						}
					} else {
						r.push(`但可惜，${subName} 的储精囊里没有什么能给 ${domName} 的，所以 ${his2} 的努力都是徒劳——而从某种意义上说，${he2} 反倒更喜欢这样。`);
					}
				}
				penetrativeUse = 7;
				seX(domSlave, "oral", slave, "penetrative", penetrativeUse);
			} else if (slave.scrotum > 0) {
				r.push(`while ${his}`);
				if (slave.balls === 0) {
					r.push(`empty ballsack is`);
				} else if (slave.balls === 1) {
					r.push(`tiny balls are`);
				} else if (slave.balls === 2) {
					r.push(`small balls are`);
				} else if (slave.balls === 3) {
					r.push(`balls are`);
				} else if (slave.balls === 4) {
					r.push(`big balls are`);
				} else if (slave.balls === 5) {
					r.push(`lemon-sized balls are`);
				} else if (slave.balls < 9) {
					r.push(`fist-sized balls are`);
				} else if (slave.balls < 14) {
					r.push(`softball-sized balls are`);
				} else if (slave.balls < 30) {
					r.push(`melon-sized balls are`);
				} else {
					r.push(`${his} hypertrophied balls are`);
				}
				r.push(`把奴隶食物舔吸干净。`);
				if (slave.balls > 0 && slave.ballType !== "sterile") {
					r.push(`这种刺激不可避免地让 ${him} 达到临界点，`);
					if (slave.vasectomy) {
						r.push(`forcing ${him} to buck and smacking ${domName} 洒到了桌子底下，洒了出来 ${his} cup.`);
					} else if (slave.balls >= 30 || slave.prostate > 2) {
						r.push(`将一股名副其实的精液洪流倾泻到 ${his} nuts. ${domName} sighs a little as ${his2} 餐食被冲刷殆尽，却仍着手清理新造成的狼藉。`);
					} else if (slave.balls >= 10) {
						r.push(`completely refilling ${domName}'临时凑合的碗里盛着分量很重的第二道菜——倒不是说${he2}'d complain.`);
					} else {
						r.push(`adding a mix of semen into ${domName}'s meal — which ${he2} 毫不迟疑地舔舐起来。`);
					}
				}
				fuckCount = 7;
				seX(domSlave, "oral", slave, "penetrative", fuckCount);
			} else if (canDoVaginal(slave)) {
				r.push(`while ${his} 小穴正被奴隶食物的液滴侵入，舌头追逐着它们。`);
				if (slave.clit > 2) {
					r.push(`${subName} practically throws ${his} cup when ${domName} sucks the entire length of ${his} clit into ${his2} 嘴。`);
				}
				fuckCount = 7;
				seX(domSlave, "oral", slave, "penetrative", fuckCount);
			} else {
				r.push(`with an eager tongue roaming ${his} 大腿、耻丘与会阴正试图赶在奴隶食物滑走前把它舔干净。`);
				fuckCount = 7;
				seX(domSlave, "oral", slave, "penetrative", fuckCount);
			}
			r.push(`桌下散发出的淫靡气息并未被其他食客忽略。, <span class="hotpink">much to ${domName}'s enjoyment.</span>`);
			if (slave.need && slave.fetish === Fetish.HUMILIATION) {
				if (slave.fetishKnown) {
					r.push(`${subName} 需要这种曝光才能真正获得性满足; this week, ${his} 公开性交的欲望得到了满足。`);
				}
				subSlaveLikedFetish = 1;
			}
		} else if (domSlave.fetishStrength > 60 && domSlave.fetish === Fetish.PREGNANCY) {
			domSlaveUsedFetish = 1;
			if (canImpreg(slave, domSlave, !fertKnown(slave))) {
				if (domFetishKnown) {
					r.push(`${domName} loves pregnancy, and`);
				} else {
					r.push(`${domName}, it turns out, <span class="lightcoral">really likes pregnancy,</span> so`);
					domSlave.fetishKnown = 1;
				}
				r.push(`${subName}首次意识到${he}这周将要面对什么，是在${domName}时`);
				if (hasAnyArms(domSlave)) {
					r.push(`pushes ${him} down,`);
				} else if (hasBothLegs(slave)) {
					r.push(`bends ${him} over,`);
				}
				if (slave.mpreg > 0 && slave.anus === 0) {
					r.push(`lines up ${his2} shot, and lands it perfectly in ${his} virgin asshole. ${subName} spends the week with ${his} 臀部翘起，浑身沾满精液，让 ${domName}'的浓稠精子渗入 ${his} womb <span class="hotpink">的深处，直到受孕几乎已成定局。</span>`);
				} else if (slave.mpreg === 0 && slave.vagina === 0) {
					r.push(`lines up ${his2} shot, and lands it perfectly in ${his} 处女的小穴。 ${subName} spends the week with ${his} 胯部悬在空中，灌满了精液，任凭 ${domName}'的浓稠精子渗入 ${his} womb <span class="hotpink">的深处，直到受孕几乎已成定局。</span>`);
				} else {
					r.push(`mounts ${his} fertile ${slave.mpreg > 0 ? "ass" : ""}小穴，然后释放出众多精液中的第一发。 ${subName} 这一周都在被彻底配种，直到 ${domName}'s potent sperm <span class="hotpink">achieves ${his2} goal,</span> 然后为了保险起见再多来一点。`);
					fuckCount = random(10, 16);
					if (slave.mpreg > 0) {
						analUse = fuckCount;
						seX(slave, "anal", domSlave, "penetrative", fuckCount);
					} else {
						vaginalUse = fuckCount;
						seX(slave, "vaginal", domSlave, "penetrative", fuckCount);
					}
				}
				if (tryKnockMeUp(slave, 100, 2, domSlave)) {
					r.push(`<span class="pregnant">${domSlave.slaveName} has gotten ${him} pregnant.</span>`);
				}
			} else if (domSlave.pregKnown === 1 || slave.belly > 10000 || slave.bellyPreg >= 1500) {
				if (domSlave.pregKnown === 1) {
					if (domFetishKnown) {
						r.push(`自从 ${domName} is pregnant,`);
					} else {
						r.push(`${domName}, it turns out, <span class="lightcoral">really likes ${his2} pregnancy,</span> so`);
						domSlave.fetishKnown = 1;
					}
					if (slave.devotion < -20) {
						r.push(`${subName} finds ${himself} forced to`);
						if (!hasAnyArms(slave)) {
							r.push(`nuzzle and lick`);
						} else {
							r.push(`按摩、揉搓，甚至用舌头`);
						}
						r.push(`${his2} ${bellyAdjective(domSlave)} middle. ${He} 这一周都在尽量避开与 ${domName}'s ${domRace} belly with ${his} ${subRace}`);
						if (!hasAnyArms(slave)) {
							r.push(`face,`);
						} else {
							r.push(`${hands},`);
						}
						r.push(`but ${domName} insists. <span class="hotpink">${domName} enjoys being able to force ${subName} to attend to ${his2} gravidity.</span>`);
					} else if (slave.devotion <= 50) {
						r.push(`${subName} finds ${himself}`);
						if (!hasAnyArms(slave)) {
							r.push(`nuzzling and licking`);
						} else {
							r.push(`按摩、揉搓，甚至舔舐`);
						}
						r.push(`${his2} ${bellyAdjective(domSlave)} 腹部。${He} 整周都顺从地用 ${his} ${subRace} 服侍 ${domName} 的 ${domRace} 肚子`);
						if (!hasAnyArms(slave)) {
							r.push(`face,`);
						} else {
							r.push(`${hands},`);
						}
						r.push(`to ${domName}'s languorous pleasure. <span class="hotpink">${domName} enjoys having ${subName} to attend to ${his2} gravidity.</span>`);
					} else {
						r.push(`${subName} 肆无忌惮地宠溺 ${his2} 的 ${bellyAdjective(domSlave)} 腹部。${He} 整周都专心地用 ${his} ${subRace} 按摩 ${domName} 的 ${domRace} 肚子`);
						if (!hasAnyArms(slave)) {
							r.push(`face,`);
						} else {
							r.push(`${hands},`);
						}
						r.push(`lovingly teasing ${his2} ${domName.belly > 10000 ? "popped" : ""} 肚脐，并用乳液防止妊娠纹，还有`);
						if (!hasAnyArms(slave)) {
							r.push(`精油（${he} 没有手，只能尽力而为）。`);
						} else {
							r.push(`oils.`);
						}
						r.push(`他们睡在一起，以便${subName}能够`);
						if (!hasAnyArms(slave)) {
							r.push(`snuggle against ${his2} stomach`);
						} else {
							r.push(`clutch ${his2} stomach`);
						}
						r.push(`as ${he} 入睡，这有时会导致两人的睡眠都变少，因为爱抚会持续到深夜。 <span class="hotpink">${domName} enjoys having ${subName} to attend to ${his2} gravidity.</span>`);
					}
				} else {
					if (domFetishKnown) {
						r.push(`${domName} loves pregnant ${girl}s,`);
					} else {
						r.push(`${domName}, it turns out, <span class="lightcoral">really likes pregnant ${girl}s,</span>`);
						domSlave.fetishKnown = 1;
					}
					r.push(`and ${subName} 恰巧是一位怀孕的 ${girl}, so ${domName} spends the week fucking ${him}.`);
					if (slave.devotion < -20) {
						r.push(`${domName}'的${domRace}身体压在${subName}上's swollen ${subRace} form is a frequent sight as ${domName} takes ${his2} pleasure. <span class="hotpink">${domName} enjoys being able to use ${subName} and ${his} ${bellyAdjective(slave)} 腹部。</span>`);
					} else if (slave.devotion <= 50) {
						r.push(`${domName}'的${domRace}身体压在${subName}上's compliant swollen ${subRace} form is a frequent sight as ${domName} takes ${his2} pleasure. <span class="hotpink">${domName} enjoys being able to use ${subName} and ${his} ${bellyAdjective(slave)} 腹部。</span>`);
					} else {
						r.push(`${domName}'将${domRace}的身体贴向热情的${subName}'s ${bellyAdjective(slave)} ${subRace} 也经常能看到她俩共享欢愉时隆起的肚子。 <span class="hotpink">${domName} 喜欢拥有一个怀孕的玩物。</span>`);
					}
					addFuckCount(slave);
				}
			} else if (canImpreg(domSlave, slave, !fertKnown(domSlave))) {
				if (domFetishKnown) {
					r.push(`${domName} loves pregnancy, and`);
				} else {
					r.push(`${domName}, it turns out, <span class="lightcoral">really likes pregnancy,</span> so`);
					domSlave.fetishKnown = 1;
				}
				r.push(`${subName}首次意识到${he}这周将要面对什么，是在${domName}时`);
				if (hasAnyLimbs(domSlave)) {
					r.push(`pushes ${him} down`);
				} else {
					r.push(`has ${him} get in position`);
				}
				if (canPenetrate(slave)) {
					r.push(`and mounts ${his} rigid dick.`);
				} else {
					r.push(`and begins to work ${him} to orgasm.`);
				}
				r.push(`${domName} spends the week extracting loads from ${subName} until ${his} potent sperm <span class="hotpink">slakes the burning need in ${his2} loins.</span>`);
				if (tryKnockMeUp(domSlave, 100, 2, slave)) {
					r.push(`<span class="pregnant">${slave.slaveName} has gotten ${him2} pregnant.</span>`);
				}
				fuckCount = random(10, 16);
				penetrativeUse = fuckCount;
				seX(domSlave, domSlave.mpreg ? "anal" : "vaginal", slave, "penetrative", fuckCount);
			} else {
				if (domFetishKnown) {
					r.push(`${domName} adores pregnancy, and`);
				} else {
					r.push(`${domName}, it turns out, <span class="lightcoral">really likes pregnancy,</span> so`);
					domSlave.fetishKnown = 1;
				}
				r.push(`${subName}首次意识到${he}这周将要面对什么，是在${domName}时`);
				if (canStand(domSlave)) {
					if (domName.mpreg > 0 || domName.ovaries > 0) {
						r.push(`把足月的肚子顶向 ${subName} 的后背，并`);
					}
				} else {
					r.push(`出现，假装怀孕，并`);
				}
				if (hasAnyArms(domSlave)) {
					r.push(`hands ${him}`);
					if (isItemAccessible.entry("a small empathy belly", "bellyAccessory")) {
						r.push(`an enormous empathy belly`);
					} else {
						r.push(`一条支撑带和一个大枕头`);
					}
					if (domName.mpreg > 0 || domName.ovaries > 0) {
						r.push(`of ${his} own.`);
					} else {
						r.push(`to wear.`);
					}
				} else {
					r.push(`instructs ${him} to pretend to be pregnant using`);
					if (isItemAccessible.entry("a small empathy belly", "bellyAccessory")) {
						r.push(`an enormous empathy belly`);
					} else {
						r.push(`一条支撑带和一个大枕头`);
					}
					if (domName.mpreg > 0 || domName.ovaries > 0) {
						r.push(`like ${he2} 是。`);
					} else {
						r.push(`over ${his} middle.`);
					}
				}
				if (slave.weight >= 130) {
					r.push(`${subName} is too fat for ${domName}'s plan, so it'已经确定${he}'ll just pretend instead.`);
				}
				r.push(`一旦 ${he} 肚子恰到好处地‘大了起来’，好戏开始了; ${subName} 整周都在笨拙地被人操。`);
				if (slave.devotion < -20) {
					r.push(`${domName}'使${domRace}的身体与${subName}挣扎's resisting ${subRace} form is a frequent sight as ${domName} takes ${his2} pleasure. <span class="hotpink">${domName} enjoys being able to use ${subName},</span> even if ${he2} has to pretend a little.`);
				} else if (slave.devotion <= 50) {
					r.push(`${domName}'使${domRace}的身体在${subName}上保持平衡's compliant ${subRace} form is a frequent sight as ${domName} takes ${his2} pleasure. <span class="hotpink">${domName} enjoys being able to use ${subName},</span> even if ${he2} has to pretend a little.`);
				} else {
					r.push(`${domName}'使${domRace}的身体与${subName}交缠's enthusiastic ${subRace} 两人共享欢愉时，这种姿态屡见不鲜。 <span class="hotpink">${domName} 喜欢与愿意纵容自己的伴侣共度时光 ${his2} fantasies.</span>`);
				}
				addFuckCount(slave);
			}
			if (slave.need && slave.fetish === Fetish.PREGNANCY) {
				if (slave.fetishKnown) {
					r.push(`${subName} 需要这种玩法才能真正获得性满足; this week, ${his} 对怀孕的渴望得到了满足。`);
				}
				subSlaveLikedFetish = 1;
			}
		} else if (domSlave.energy > 95) {
			if (slave.devotion < -20) {
				r.push(`自从 ${domName} loves to fuck, ${subName} 整周都在被操。 ${domName}'的${domRace}身体压在${subName}上's resisting ${subRace} form is a frequent sight as ${domName} takes ${his2} pleasure. <span class="hotpink">${domName} enjoys being able to use ${subName}.</span>`);
			} else if (slave.devotion <= 50) {
				r.push(`自从 ${domName} loves to fuck, ${subName} 整周都在被操。 ${domName}'的${domRace}身体压在${subName}上's compliant ${subRace} form is a frequent sight as ${domName} takes ${his2} pleasure. <span class="hotpink">${domName} enjoys being able to use ${subName}.</span>`);
			} else {
				r.push(`自从 ${domName} loves to fuck, ${subName} 整周都在被操。 ${domName}'的${domRace}身体压在${subName}上's enthusiastic ${subRace} 两人共享欢愉时，这种姿态屡见不鲜。 <span class="hotpink">${domName} enjoys having an extra outlet for ${his2} sexual needs.</span>`);
			}
			addFuckCount(slave);
		} else if (domSlave.dick > 0 && canPenetrate(domSlave)) {
			if (slave.devotion < -20) {
				r.push(`${domName} doesn'无法像${he2}那样充分使用${his2}仍然功能正常的阴茎；它经常僵硬而无人照料，而${he2}'s being used. Not this week: ${subName} spends the week with ${domName}'s ${domRace} dick thrusting in and out of ${his} ${subRace} body, whenever ${he2} feels like forcing it into ${subName}'s unwilling holes. <span class="hotpink">${domName} loves having someone to fuck whenever ${he2} 欲望。</span>`);
			} else if (slave.devotion <= 50) {
				r.push(`${domName} doesn'无法像${he2}那样充分使用${his2}仍然功能正常的阴茎；它经常僵硬而无人照料，而${he2}'s being used. Not this week: ${subName} spends the week with ${domName}'s ${domRace} dick thrusting in and out of ${his} ${subRace} body, whenever ${he2} feels like putting it into ${subName}'s compliant holes. <span class="hotpink">${domName} loves having someone to stick ${his2} dick in at last.</span>`);
			} else {
				r.push(`${domName} doesn'无法像${he2}那样充分使用${his2}仍然功能正常的阴茎；它经常僵硬而无人照料，而${he2}'s being used. Not this week: ${subName} spends the week with ${domName}'s ${domRace} dick thrusting in and out of ${his} ${subRace} body, whenever ${he2} 想来一场热烈痛快的操弄。 <span class="hotpink">${domName} loves having someone to tend to ${his2} prick at last.</span>`);
			}
			fuckCount = random(9, 12);
			r.push(SimpleSexAct.Slaves(slave, domSlave, fuckCount));
		} else if (hasAnyArms(domSlave) && domSlave.attrXX > 85 && slave.dick === 0 && slave.vagina > -1) { // feminine check
			if (slave.devotion < -20) {
				r.push(`自从 ${domName} loves girls, ${subName} finds ${himself} 被乱摸、被抠弄、被玩弄。 ${He} spends the week trying to avoid ${domName}'s playful ${domRace}`);
				if (hasBothArms(domSlave)) {
					r.push(`hands,`);
				} else {
					r.push(`fingers,`);
				}
				r.push(`but they rove across ${his} ${subRace} body anyway. <span class="hotpink">${domName} 喜欢手边有个可心的小玩具,</span> even if ${he} does have to be forced.`);
			} else if (slave.devotion <= 50) {
				r.push(`自从 ${domName} loves girls, ${subName} finds ${himself} 被乱摸、被抠弄、被玩弄。 ${He} 整周都在接受……的关注 ${domName}'s playful ${domRace}`);
				if (hasBothArms(domSlave)) {
					r.push(`hands.`);
				} else {
					r.push(`fingers.`);
				}
				r.push(`They rove across ${his} ${subRace} body, eliciting embarrassed arousal. <span class="hotpink">${domName} 喜欢手边有个可心的小玩具,</span> even if ${he} is a little hesitant.`);
			} else {
				r.push(`自从 ${domName} loves girls, ${subName} finds ${himself} 与一位坦率直白的情人共度这一周。 ${He} 整周都在接受……的关注 ${domName}'s adoring ${domRace}`);
				if (hasBothArms(domSlave)) {
					r.push(`hands.`);
				} else {
					r.push(`fingers.`);
				}
				r.push(`They rove across ${his} ${subRace} 身体，知道该触碰哪里，该按压哪里。 <span class="hotpink">${domName} enjoys having a compliant ${girl} friend,</span> 他们尽可能多地待在一起。`);
			}
			fuckCount = random(9, 12);
			r.push(SimpleSexAct.Slaves(slave, domSlave, fuckCount));
		} else if (slave.dick > 0 && hasAnyArms(domSlave) && domSlave.attrXY > 85) {
			if (canPenetrate(slave)) {
				if (slave.devotion < -20) {
					r.push(`自从 ${domName} loves hard cocks, ${subName} finds ${himself} 被迫硬起来并操。 ${He} spends the week trying to avoid ${domName}'s constant demands. <span class="hotpink">${domName} 喜欢手边就有根不错的阴茎,</span> 即使不得不被强迫勃起以供 ${him2}.`);
				} else if (slave.devotion <= 50) {
					r.push(`自从 ${domName} loves hard cocks, ${subName} finds ${himself} 被要求不断勃起并操干。 ${He} spends the week doing ${his} best to satisfy ${domName}'s constant demands. <span class="hotpink">${domName} 喜欢手边就有根不错的阴茎,</span> and won't leave it alone.`);
				} else {
					r.push(`自从 ${domName} loves hard cocks, ${subName} finds ${himself} 被请求不断勃起并操干。 ${He} spends the week doing ${his} best to satisfy ${domName}'s constant demands. <span class="hotpink">${domName} 喜欢手边就有根不错的阴茎,</span> and won't leave it alone.`);
				}
			} else if (canAchieveErection(slave)){
				if (slave.devotion < -20) {
					r.push(`自从 ${domName} loves hard cocks, ${subName} finds ${himself} 被吮吸、揉捏，并因此遭到残酷的嘲弄 ${his} inability to fit in ${domName}. ${He} spends the week trying to avoid ${domName}'s abuse of ${his} poor oversized penis. <span class="hotpink">${domName} 喜欢手边就有根不错的阴茎,</span> 哪怕它只配用来嘲讽和折磨。`);
				} else if (slave.devotion <= 50) {
					r.push(`自从 ${domName} loves hard cocks, ${subName} finds ${himself} 被吸吮、抚摸和玩弄。 ${He} spends the week complying with ${domName}'s amusements. <span class="hotpink">${domName} 喜欢手边就有根不错的阴茎,</span> 即使它太大，装不进去 ${him}.`);
				} else {
					r.push(`自从 ${domName} loves hard cocks, ${subName} finds ${himself} 被吮吸、揉捏、玩弄直到 ${he} comes. ${He} spends the week enjoying with ${domName}'s little games. <span class="hotpink">${domName} 喜欢手边就有根不错的阴茎,</span> 即使它太大，装不进去 ${him}.`);
				}
			} else if (slave.dick > 6 && slave.balls > 0) {
				if (slave.devotion < -20) {
					r.push(`自从 ${domName} loves cocks, even big soft ones, ${subName} finds ${himself} 被吮吸、揉捏，并因此遭到残酷的嘲弄 ${his} inability to get hard. ${He} spends the week trying to avoid ${domName}'s abuse of ${his} poor oversized penis. <span class="hotpink">${domName} 喜欢手边就有根不错的阴茎,</span> 哪怕它只配用来嘲讽和折磨。`);
				} else if (slave.devotion <= 50) {
					r.push(`自从 ${domName} loves cocks, even big soft ones, ${subName} finds ${himself} 被吸吮、抚摸和玩弄。 ${He} spends the week complying with ${domName}'s amusements. <span class="hotpink">${domName} 喜欢手边就有根不错的阴茎,</span> 就算只能当个抱枕也好。`);
				} else {
					r.push(`自从 ${domName} loves cocks, even big soft ones, ${subName} finds ${himself} 被吮吸、揉捏、玩弄直到 ${he} comes. ${He} spends the week enjoying with ${domName}'s little games. <span class="hotpink">${domName} 喜欢手边就有根不错的阴茎,</span> 即使它只能当作一个偶尔喷出精液团块的抱枕。`);
				}
			} else {
				if (slave.devotion < -20) {
					r.push(`自从 ${domName} loves cocks, even soft ones, ${subName} finds ${himself} 被吮吸、揉捏，并因此遭到残酷的嘲弄 ${his} impotence. ${He} spends the week trying to avoid ${domName}'s abuse of ${his} poor useless penis. <span class="hotpink">${domName} 喜欢手边就有根不错的阴茎,</span> 哪怕它只配用来嘲讽和折磨。`);
				} else if (slave.devotion <= 50) {
					r.push(`自从 ${domName} loves cocks, even soft ones, ${subName} finds ${himself} 被吸吮、抚摸和玩弄。 ${He} spends the week complying with ${domName}'s amusements. <span class="hotpink">${domName} 喜欢手边就有根不错的阴茎,</span> 即使它只能当作一个柔软的玩具。`);
				} else {
					r.push(`自从 ${domName} loves cocks, even soft ones, ${subName} finds ${himself} 被吮吸、揉捏、玩弄直到 ${he} comes. ${He} spends the week enjoying with ${domName}'s little games. <span class="hotpink">${domName} 喜欢手边就有根不错的阴茎,</span> 即使它只能当作一个柔软、滴着液的玩具。`);
				}
			}
			fuckCount = random(9, 12);
			r.push(SimpleSexAct.Slaves(domSlave, slave, fuckCount));
		} else if (isAmputee(slave)) {
			r.push(`${domName} doesn't have any special desires, so ${he2} simply uses the helpless ${subName} for comfort and convenience. ${subName} finds ${his} helpless ${subRace} 躯干被当作沐浴玩具、暖床工具，以及满足性欲的便利品。 <span class="hotpink">${domName} 享受这份轻松与陪伴。</span>`);
			fuckCount = random(9, 12);
			r.push(SimpleSexAct.Slaves(slave, domSlave, fuckCount));
		} else {
			r.push(`${domName} doesn't have any special desires ${subName} can satisfy, so ${he2} simply uses ${subName} for comfort and convenience. ${subName} washes ${his} superior's ${domRace} body thoroughly and uses ${his} own ${subRace} body to warm ${domName}'s bed at night. <span class="hotpink">${domName} 享受这份轻松与陪伴。</span>`);
			fuckCount = random(9, 12);
			r.push(SimpleSexAct.Slaves(slave, domSlave, fuckCount));
		}
		domSlave.devotion += 4;
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function sexualSatiation(slave) {
		/* This is here because SimpleSexAct.Slaves doesn't update analUse, etc. and that is needed to calculate cervixPump and .need clearing */
		oralUse = slave.counter.oral - oldCounters.oral;
		analUse = slave.counter.anal - oldCounters.anal;
		vaginalUse = slave.counter.vaginal - oldCounters.vaginal;
		mammaryUse = slave.counter.mammary - oldCounters.mammary;
		penetrativeUse = slave.counter.penetrative - oldCounters.penetrative;

		slave.sexAmount = oralUse + analUse + vaginalUse + mammaryUse + penetrativeUse;

		if (jobType === "stud") {
			slave.need -= 50;
			if (subSlaveLikedFetish) {
				slave.need = 0;
				if (slave.fetishStrength < 100) {
					slave.fetishStrength++;
				}
			}
			if (fetishChange > random(0, 99) && !subSlaveLikedFetish) {
				r.push(`${His} work starts to pervade ${his} fantasies; <span class="lightcoral">${he}'s 产生了怀孕癖好。</span>`);
				slave.fetish = Fetish.PREGNANCY;
				slave.fetishStrength = 65;
				slave.fetishKnown = 1;
			}
		} else if (jobType === "cumdump") {
			slave.need -= ((penetrativeUse + vaginalUse + analUse) * 3);
			// cumdumps don't get to be doms or sadists
			switch (slave.fetish) {
				case Fetish.MASOCHIST:
				case Fetish.SUBMISSIVE:
					if (analUse + vaginalUse > 5) {
						if (slave.fetishKnown) {
							r.push(`经常被按住操真的很满足 ${him}.`);
						} else {
							r.push(`${He} 似乎喜欢被按倒在地然后被操; ${he}'s got a <span class="lightcoral"> ${slave.fetish === Fetish.MASOCHIST ? "masochistic" : "submissive"} streak</span> in ${him}.`);
							slave.fetishKnown = 1;
						}
						subSlaveLikedFetish = 1;
					}
					break;
				case Fetish.CUMSLUT:
					if (oralUse > 5) {
						if (slave.fetishKnown) {
							r.push(`经常能从奴隶身上吸出精液，真的很满足 ${him}.`);
						} else {
							r.push(`${He} seems to enjoy putting ${his} mouth to use; ${he}'s got a <span class="lightcoral">taste for cum.</span>`);
							slave.fetishKnown = 1;
						}
						subSlaveLikedFetish = 1;
					}
					break;
				case Fetish.BUTTSLUT:
					if (analUse > 5) {
						if (slave.fetishKnown) {
							r.push(`Frequently having ${his} butthole fucked really satisfies ${subName}.`);
						} else {
							r.push(`${He} seems to rather enjoy getting assfucked; <span class="lightcoral">anal gets ${him} worked up.</span>`);
							slave.fetishKnown = 1;
						}
						subSlaveLikedFetish = 1;
					}
					break;
				case Fetish.PREGNANCY:
					if (canGetPregnant(slave, !fertKnown(slave))) {
						if (slave.mpreg === 0 && vaginalUse > 7) {
							if (slave.fetishKnown) {
								r.push(`Having ${his} ${fertKnown(slave) ? `potentially ` : ``}肥沃的屄被使用这么多次，真是令人满足 ${subName}.`);
							} else {
								r.push(`Frequent unprotected sex in ${his} ${fertKnown(slave) ? `potentially ` : ``}fertile hole exposes ${him} for the <span class="lightcoral">pregnancy fetishist ${he} 是。</span>`);
								slave.fetishKnown = 1;
							}
							subSlaveLikedFetish = 1;
						} else if (slave.mpreg === 1 && analUse > 7) {
							if (slave.fetishKnown) {
								r.push(`Having ${his} ${fertKnown(slave) ? `potentially ` : ``}肥沃的屁股被使用这么多次，真是令人满足 ${subName}.`);
							} else {
								r.push(`Frequent unprotected sex in ${his} ${fertKnown(slave) ? `potentially ` : ``}fertile hole exposes ${him} for the <span class="lightcoral">pregnancy fetishist ${he} 是。</span>`);
								slave.fetishKnown = 1;
							}
							subSlaveLikedFetish = 1;
						}
					}
					break;
				case Fetish.HUMILIATION:
					if (slave.fetishKnown) {
						r.push(`Having all the other slaves see ${him} 处于如此屈辱的角色中确实让人满足 ${subName}.`);
					} else {
						r.push(`${He} seems to enjoy ${his} humiliating role; ${he} <span class="lightcoral">gets off to being degraded.</span>`);
						slave.fetishKnown = 1;
					}
					subSlaveLikedFetish = 1;
					break;
				case Fetish.BOOBS:
					if (mammaryUse > 5) {
						if (slave.fetishKnown) {
							r.push(`Having so much attention lavished on ${his} tits really satisfies ${subName}.`);
						} else {
							r.push(`${He} seems to enjoy all the attention ${his} breasts are getting; ${he}'s a <span class="lightcoral">breast fetishist.</span>`);
							slave.fetishKnown = 1;
						}
						subSlaveLikedFetish = 1;
						r.push(induceLactation(slave, 2));
					}
					break;
			}
			if (subSlaveLikedFetish) {
				slave.need = 0;
				if (slave.fetishStrength < 100) {
					slave.fetishStrength++;
				}
			} else if (fetishChange > random(0, 100) && slave.fetish !== Fetish.MASOCHIST && slave.fetish !== Fetish.SUBMISSIVE && App.EndWeek.saVars.subSlaveRatio.isBetween(0, 0.8)) {
				r.push(`Being used as much as ${he} is starts to take a toll on ${him} sexuality; <span class="lightcoral">${he} 开始享受成为你的所有物的性玩具。</span>`);
				slave.fetish = Fetish.SUBMISSIVE;
				slave.fetishStrength = 65;
				slave.fetishKnown = 1;
			}
		} else if (jobType === "sub") {
			if (domSlaveUsedFetish) {
				domSlave.fetishStrength = Math.clamp(domSlave.fetishStrength + 3, 0, 100);
			}
			if (subSlaveLikedFetish) {
				slave.need = 0;
				if (slave.fetishStrength < 100) {
					slave.fetishStrength++;
				}
			}
			slave.need -= ((penetrativeUse + vaginalUse + analUse) * 5);
			if (domSlaveUsedFetish && !subSlaveLikedFetish && fetishChange > random(70, 100)) {
				// If subslave is uncertain of her fetish, allow her to take one based off her dom.
				switch (domSlave.fetish) {
					case Fetish.BUTTSLUT:
						if (slave.fetish !== Fetish.BUTTSLUT) {
							r.push(`${domName}'对肛交的嗜好的持久影响作用于 ${subName}; <span class="lightcoral">${he}'s 对肛交产生了好奇。</span>`);
							slave.fetish = Fetish.BUTTSLUT;
							slave.fetishStrength = 35;
							slave.fetishKnown = 1;
						}
						break;
					case Fetish.SUBMISSIVE:
						if (slave.fetish !== Fetish.DOM) {
							r.push(`${domName}'s 的性顺服对……有着持久的影响 ${subName}; <span class="lightcoral">${he}'s 开始喜欢支配他人。</span>`);
							slave.fetish = Fetish.DOM;
							slave.fetishStrength = 35;
							slave.fetishKnown = 1;
						}
						break;
					case Fetish.DOM:
						if (slave.fetish !== Fetish.SUBMISSIVE) {
							r.push(`${domName}'s 的性支配对……有着持久的影响 ${subName}; <span class="lightcoral">${he}'s 开始喜欢顺从。</span>`);
							slave.fetish = Fetish.SUBMISSIVE;
							slave.fetishStrength = 35;
							slave.fetishKnown = 1;
						}
						break;
					case Fetish.SADIST:
						if (slave.fetish !== Fetish.MASOCHIST) {
							r.push(`${domName}'s 的虐待癖好会持久影响 ${subName}; <span class="lightcoral">${he}'s grown an itch for pain.</span>`);
							slave.fetish = Fetish.MASOCHIST;
							slave.fetishStrength = 35;
							slave.fetishKnown = 1;
						}
						break;
					case Fetish.MASOCHIST:
						if (slave.fetish !== Fetish.SADIST) {
							r.push(`${domName}'s 对疼痛的癖好会持久影响 ${subName}; <span class="lightcoral">${he}'s become slightly sadistic.</span>`);
							slave.fetish = Fetish.SADIST;
							slave.fetishStrength = 35;
							slave.fetishKnown = 1;
						}
						break;
					case Fetish.BOOBS:
						if (slave.fetish !== Fetish.BOOBS) {
							r.push(`${domName}'s 对乳房游戏的癖好会持久影响 ${subName}; <span class="lightcoral">${he} 忍不住一直想着玩弄一对。</span>`);
							slave.fetish = Fetish.BOOBS;
							slave.fetishStrength = 35;
							slave.fetishKnown = 1;
						}
						break;
					case Fetish.PREGNANCY:
						if (slave.fetish !== Fetish.PREGNANCY) {
							r.push(`${domName}'s 对怀孕的癖好会持久影响 ${subName}; <span class="lightcoral">${he} can't stop thinking about pregnancy ${himself}.</span>`);
							slave.fetish = Fetish.PREGNANCY;
							slave.fetishStrength = 35;
							slave.fetishKnown = 1;
						}
						break;
					case Fetish.HUMILIATION:
						if (slave.fetish !== Fetish.HUMILIATION) {
							r.push(`${domName}'s 对公开性爱的嗜好会持久地影响 ${subName}; <span class="lightcoral">${he}'s 已经喜欢上暴露了。</span>`);
							slave.fetish = Fetish.HUMILIATION;
							slave.fetishStrength = 35;
							slave.fetishKnown = 1;
						}
						break;
				}
			} else {
				switch (slave.fetish) {
					case Fetish.MASOCHIST:
					case Fetish.SUBMISSIVE:
						if (analUse + vaginalUse > 0) {
							if (slave.fetishKnown) {
								r.push(`Being someone's submissive toy really satisfies ${subName}.`);
							} else {
								r.push(`${He} seems to enjoy being a toy; ${he}'s got a <span class="lightcoral"> ${slave.fetish === Fetish.MASOCHIST ? "masochistic" : "submissive"} streak</span> in ${him}.`);
								slave.fetishKnown = 1;
							}
							slave.need = 0;
						}
						break;
					case Fetish.DOM:
					case Fetish.SADIST:
						if (penetrativeUse > 0) {
							if (slave.fetishKnown) {
								r.push(`能占据上位十分难得，而且真的让人满足 ${subName}.`);
							} else {
								r.push(`${He} relishes getting to be on top; ${he}'s got a <span class="lightcoral"> ${slave.fetish === Fetish.DOM ? "dominant" : "sadistic"} side</span> to ${him}.`);
								slave.fetishKnown = 1;
							}
							slave.need = 0;
						}
						break;
					case Fetish.CUMSLUT:
						if (oralUse > 0) {
							if (slave.fetishKnown) {
								r.push(`Being someone's oral toy really satisfies ${subName}.`);
							} else {
								r.push(`${He} 似乎非常享受充当口交玩具; ${he}'s <span class="lightcoral">an honest cumslut.</span>`);
								slave.fetishKnown = 1;
							}
							slave.need = 0;
						}
						break;
					case Fetish.BUTTSLUT:
						if (analUse > 0) {
							if (slave.fetishKnown) {
								r.push(`Having ${his} 屁眼充当别人的玩物真的让人满足 ${subName}.`);
							} else {
								r.push(`${He} seems to thoroughly enjoy ${his} ass being reduced to someone's toy; ${he}'s <span class="lightcoral">an honest buttslut.</span>`);
								slave.fetishKnown = 1;
							}
							slave.need = 0;
						}
						break;
					case Fetish.PREGNANCY:
						if (canGetPregnant(slave, !fertKnown(slave))) {
							if (slave.mpreg === 0 && vaginalUse > 0) {
								if (slave.fetishKnown) {
									r.push(`Having ${his} ${fertKnown(slave) ? `potentially ` : ``}多产的阴道充当某人的玩具实在令人满足 ${subName}.`);
								} else {
									r.push(`Having ${his} ${fertKnown(slave) ? `potentially ` : ``}fertile pussy used exposes ${him} for the <span class="lightcoral">pregnancy fetishist ${he} 是。</span>`);
									slave.fetishKnown = 1;
								}
								slave.need = 0;
							} else if (slave.mpreg === 1 && analUse > 0) {
								if (slave.fetishKnown) {
									r.push(`Having ${his} ${fertKnown(slave) ? `potentially ` : ``}多产的屁股充当某人的玩具实在令人满足 ${subName}.`);
								} else {
									r.push(`Having ${his} ${fertKnown(slave) ? `potentially ` : ``}fertile asspussy used exposes ${him} for the <span class="lightcoral">pregnancy fetishist ${he} 是。</span>`);
									slave.fetishKnown = 1;
								}
								slave.need = 0;
							}
						}
						break;
					case Fetish.HUMILIATION:
						if (slave.fetishKnown) {
							r.push(`Having all the other slaves see ${him} 处于如此屈辱的角色中确实让人满足 ${subName}.`);
						} else {
							r.push(`${He} seems to enjoy ${his} humiliating role; ${he} <span class="lightcoral">gets off to being degraded.</span>`);
							slave.fetishKnown = 1;
						}
						slave.need = 0;
						break;
					case Fetish.BOOBS:
						if (mammaryUse > 0) {
							if (slave.fetishKnown) {
								r.push(`Having ${his} 乳房作为某人的玩物，实在令人满足 ${subName}.`);
							} else {
								r.push(`${He} seems to thoroughly enjoy ${his} breasts being reduced to someone's toys; ${he}'s <span class="lightcoral">an honest boobslut.</span>`);
								slave.fetishKnown = 1;
							}
							slave.need = 0;
							r.push(induceLactation(slave, 2));
						}
						break;
				}
			}
		}
	}

	/**
	 * @param {FC.ReportSlave} slave
	 */
	function physicalEffects(slave) {
		if (slave.health.illness > 0 || slave.health.tired > 60) {
			if (jobType === "sub") {
				r.push(`${subName}`);
			} else {
				r.push(`${He}`);
			}
			r.push(`is<span class="health dec">`);
			if (slave.health.tired > 60) {
				if (slave.health.illness === 1) {
					r.push(`feeling under the weather and`);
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
					r.push(`feeling under the weather,`);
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
			if (slave.health.illness !== 0) {
				r.push(`</span> making ${him} rather unappealing to use.`);
			} else {
				r.push(`</span> making ${him} less enjoyable to fuck.`);
			}
		}
		if (jobType === "stud") {
			if (slaveResting(slave)) {
				r.push(`${He} 仅在特定时段提供，以最大化 ${his} potency while <span class="health inc">keeping ${him} rested.</span>`);
				if (slave.fetish === Fetish.MINDBROKEN && slave.fuckdoll > 0) {
					r.push(`This doesn't stop recreational breeding, should ${he} be in the mood, but gives ${him} 有机会按需恢复。`);
				}
			} else if (slave.health.tired + 5 >= 90 && !willWorkToDeath(slave)) {
				r.push(`${He} <span class="devotion dec">underperforms in ${his} role,</span> mating far less than ${he} could be, and is <span class="trust dec">punished accordingly.</span>`);
				slave.devotion -= 2;
				slave.trust -= 5;
			} else {
				r.push(`${He} 过着只有性、别无其他的简单生活;`);
				if (slave.devotion > 20) {
					r.push(`understanding that ${his} role is to ejaculate, not pleasure ${his} partner, allows ${him} ample free time when ${he} needs it.`);
				} else {
					r.push(`all ${he} needs to do is ejaculate, though ${he} fails to realize it.`);
				}
			}
		} else if (jobType === "cumdump") {
			if (slaveResting(slave)) {
				r.push(`${He} 仅在特定时段开放于 <span class="health inc">an effort to keep ${him} rested.</span>`);
			} else if (slave.health.tired >= 60 && !willWorkToDeath(slave)) {
				r.push(`As much as ${he} <span class="devotion dec">wishes to resist being used</span> in ${his} tired state, ${he} <span class="trust dec">can do little to avoid it.</span>`);
				slave.devotion -= 5;
				slave.trust -= 5;
			} else {
				if (slave.devotion > 20) {
					r.push(`${He} 已经足够习惯奴隶生活，能够妥善应对 ${his} time.`);
				} else {
					r.push(`${He} <span class="health dec">wastes time and energy resisting</span> 而被彻底驯服的奴隶会接受眼前的一切并承受下来。`);
				}
			}
			tiredFucks(slave);
		} else if (jobType === "sub") {
			const {him2, his2} = getPronouns(domSlave).appendSuffix('2');
			if (slaveResting(slave)) {
				r.push(`${domName} only uses ${subName} sexually <span class="health inc">out of respect for ${his} rest rules.</span>`);
			} else if (slave.relationshipTarget === domSlave.ID && slave.health.tired > 60) {
				r.push(`${domName} goes easy on ${his2} ${relationshipTerm(domSlave)} ${subName} outside of the bedroom.`);
			} else if (slave.health.tired + 10 >= 90 && !willWorkToDeath(slave)) {
				r.push(`${subName} leverages sex with ${domName} in order to shirk ${his} other work;`);
				if (domSlave.energy > 20 || domSlave.sexualQuirk === SexualQuirk.CARING) {
					r.push(`${domName} prefers satisfaction and <span class="trust inc">lets ${subName} get away with it.</span>`);
					slave.trust += 2;
				} else {
					r.push(`${domName} does not care for ${subName}'s game and <span class="trust dec">punishes ${him} appropriately.</span>`);
					slave.trust -= 5;
					subHatesDom = 1;
				}
			} else {
				r.push(`自从 ${subName} is essentially splitting chores with ${domName}, ${his} days are not particularly difficult;`);
				if (slave.relationshipTarget === domSlave.ID) {
					r.push(`spending that time with one's ${relationshipTerm(domSlave)} makes it even easier.`);
				} else if (slave.devotion > 20) {
					r.push(`${subName} understands that working with ${domName} makes things easier.`);
				} else {
					r.push(`${subName} 没有意识到配合而非对抗, ${domName} <span class="health dec">会让事情进展得更顺利。</span>`);
				}
				if (domSlave.health.condition < 40) {
					r.push(`<span class="health inc">${domName}'s health improves</span> with ${subName} to serve ${him2} and`);
					improveCondition(domSlave, 10);
				} else {
					r.push(`<span class="health inc">${domName} spends more time at ease</span> with ${subName} to`);
				}
				r.push(`help with some of ${his2} harder duties.`);
				domSlave.health.tired -= 10;
			}
		}
		tired(slave);

		// Check if dom slave actually produces enough cum to fill implant.
		// TODO: Adjust for Cumdump - filling can happen even if no slave produces cum.
		const fillsImplant = (jobType === "sub" && domSlave && cumAmount(domSlave) > 5) || jobType === "cumdump";
		if (fillsImplant) {
			if (slave.cervixImplant === 1 || slave.cervixImplant === 3) {
				cervixPump += 20 * vaginalUse;
			}
			if (slave.cervixImplant === 2 || slave.cervixImplant === 3) {
				cervixPump += 20 * analUse;
			}
		}
		if (cervixPump > 0) {
			r.push(`${He} notices ${his}`);
			if (slave.cervixImplantTarget === "all") {
				r.push(`<span class="change positive">body is a little more bloated</span>`);
			} else if (slave.cervixImplantTarget === "TnA") {
				r.push(`<span class="change positive">胸部与臀部更显丰腴厚实</span>`);
			} else if (slave.cervixImplantTarget === "mombod") {
				r.push(`<span class="change positive">腹部与胸部更具母性韵味</span>`);
			} else if (slave.cervixImplantTarget === "bottomHeavy") {
				r.push(`<span class="change positive">臀部与腹部略显充盈</span>`);
			} else if (slave.cervixImplantTarget === "boobsImplant") {
				r.push(`<span class="change positive">boobs have expanded a little</span>`);
			} else if (slave.cervixImplantTarget === "buttImplant") {
				r.push(`<span class="change positive">butt has grown a little</span>`);
			} else {
				r.push(`<span class="change positive">belly is a little heavier</span>`);
			}
			r.push(`after all the`);
			if (slave.cervixImplant === 1) {
				r.push(`vaginal`);
			} else if (slave.cervixImplant === 2) {
				r.push(`anal`);
			}
			r.push(`sex throughout the week.`);
			cervixPumpFillsImplant(slave, cervixPump);
		}

		if (slave.lactation > 0 && mammaryUse > 0) {
			slave.lactationDuration = 2;
			if (slave.boobsMilk > 0) {
				slave.boobs -= slave.boobsMilk;
				slave.boobsMilk = 0;
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function mentalEffects(slave) {
		if (jobType === "stud") {
			if (slave.behavioralFlaw === BehavioralFlaw.HATESWOMEN) {
				if (slave.devotion > 20 && random(1, 100) > 70) {
					r.push(`长时间近距离接触阴户 <span class="green">reconciles ${him} to sex with girls.</span>`);
					slave.behavioralFlaw = BehavioralFlaw.NONE;
				}
			}
		} else if (jobType === "cumdump") {
			if (App.EndWeek.saVars.subSlaveRatio <= 0.8) {
				if (slave.sexualFlaw === SexualFlaw.REPRESSED) {
					if (slave.devotion > 20 && random(1, 100) > (100 - fuckCount)) {
						r.push(`在如此多次被带到高潮之后, <span class="green">${he} begins to enjoy having sex.</span>`);
						slave.sexualFlaw = SexualFlaw.NONE;
					}
				}
			}
		} else if (jobType === "sub") {
			if (slave.devotion <= 20) {
				if (slave.trust >= -20) {
					r.push(`${subName} <span class="gold">is further habituated to subservience</span> by ${domName}.`);
					slave.trust -= 5;
					if (slave.sexualQuirk === SexualQuirk.STRUGGLE) {
						r.push(`Secretly, though, ${subName} gets off on being raped, <span class="hotpink">and wants more.</span>`);
						slave.devotion += 1;
					}
				}
			}

			if (slave.behavioralFlaw === BehavioralFlaw.HATESMEN) {
				if (domSlave.dick > 0 && slave.devotion > 20) {
					r.push(`与一名有阴茎的奴隶长时间近距离相处 <span class="green">reconciles ${him} to getting fucked by them.</span>`);
					slave.behavioralFlaw = BehavioralFlaw.NONE;
				}
			} else if (slave.behavioralFlaw === BehavioralFlaw.HATESWOMEN) {
				if (domSlave.vagina !== -1 && slave.devotion > 20) {
					r.push(`与一名有阴道的奴隶长时间近距离相处 <span class="green">reconciles ${him} to sex with girls.</span>`);
					slave.behavioralFlaw = BehavioralFlaw.NONE;
				}
			}

			if (!subHatesDom) {
				if (slave.relationship === 0) {
					if (slave.rivalryTarget !== domSlave.ID && slave.devotion >= 10 && domSlave.relationship === 0) {
						if (random(1, 100) > 50) {
							r.push(`${subName} and ${domName} enjoy spending time together and <span class="lightgreen">strike up a friendship.</span>`);
							domSlave.relationship = 1;
							domSlave.relationshipTarget = slave.ID;
							slave.relationship = 1;
							slave.relationshipTarget = domSlave.ID;
						} else {
							r.push(`${subName} and ${domName} 发现自己很享受他们的性关系，并且 <span class="lightgreen">become friends with benefits.</span>`);
							domSlave.relationship = 3;
							domSlave.relationshipTarget = slave.ID;
							slave.relationship = 3;
							slave.relationshipTarget = domSlave.ID;
						}
					}
				} else if (slave.relationship > 0) {
					if (slave.relationshipTarget === domSlave.ID && slave.devotion >= -20) {
						r.push(`${subName} likes getting fucked by ${domName} and <span class="hotpink">appreciates</span> having it as ${his} job.`);
						slave.devotion += 1;
					}
					if (slave.relationship < 3) {
						if (slave.relationshipTarget === domSlave.ID) {
							if (slave.devotion >= 10) {
								r.push(`${subName} and ${domName} 发现自己既喜欢做朋友，也同样享受性爱，于是变得 <span class="lightgreen">friends with benefits.</span>`);
								domSlave.relationship = 3;
								slave.relationship = 3;
							} else if (slave.devotion <= 20) {
								r.push(`${subName} and ${domName}'s relationship is <span class="lightsalmon">damaged</span> by ${domName} having the right to use ${subName}.`);
								domSlave.relationship--;
								slave.relationship--;
							}
						}
					} else if (slave.relationship < 4) {
						if (slave.relationshipTarget === domSlave.ID && slave.devotion >= 10) {
							r.push(`${subName} and ${domName} 不必被鼓励也会发生性行为，但有了更多时间，她们变得 <span class="lightgreen">lovers.</span>`);
							domSlave.relationship++;
							slave.relationship++;
						}
					}
				}
			}

			if (slave.rivalry === 0) {
				if (slave.relationshipTarget !== domSlave.ID && slave.devotion <= 50 && domSlave.rivalry === 0 && random(1, 100) > 50 - (subHatesDom * 20)) {
					r.push(`${subName} resents ${domName} for using ${him} and the two <span class="lightsalmon">开始互相厌恶。</span>`);
					domSlave.rivalry = 1;
					domSlave.rivalryTarget = slave.ID;
					slave.rivalry = 1;
					slave.rivalryTarget = domSlave.ID;
				}
			} else {
				if (slave.rivalryTarget === domSlave.ID && slave.devotion <= 50) {
					r.push(`${subName} resents subordinating ${himself} to ${domName} and <span class="devotion dec">dislikes</span> having it as ${his} job.`);
					slave.devotion -= 2;
				}
				if (slave.rivalry < 3 && slave.rivalryTarget === domSlave.ID) {
					if (slave.devotion <= 50) {
						r.push(`${subName} hates being used by ${his} rival ${domName} so much that their <span class="lightsalmon">feud worsens.</span>`);
						domSlave.rivalry++;
						slave.rivalry++;
					} else if (slave.devotion > 50) {
						r.push(`${subName} serves ${domName} so devotedly that they <span class="lightgreen">work out</span> 通过性爱化解一些彼此的分歧。`);
						domSlave.rivalry--;
						slave.rivalry--;
					}
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {"oral"|"vaginal"|"anal"|"penetrative"} skillName
	 * @param {number} skillUse
	 */
	function increaseSkillFromCumdump(slave, skillName, skillUse) {
		const devAdjustment = Math.floor(slave.devotion / 30); // -4 to 4
		const intAdjustment = Math.floor(slave.intelligence + slave.intelligenceImplant) / 64; // -2 to 2
		if (slave.skill[skillName] < 30) {
			r.push(slaveSkillIncrease(skillName, slave, Math.max((Math.floor((skillUse / 2) + devAdjustment + intAdjustment)), 0)));
		} else if (slave.skill[skillName] < 100) {
			r.push(slaveSkillIncrease(skillName, slave, Math.max((Math.floor((skillUse / 4) + devAdjustment + intAdjustment)), 0)));
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function slaveSkills(slave) {
		if (jobType === "stud") {
			if (slave.fuckdoll === 0 && slave.fetish !== Fetish.MINDBROKEN) {
				if (slave.career === "a breeding bull" || slave.devotion > 20) {
					r.push(slaveSkillIncrease("penetrative", slave, 2));
				}
			}
		} else if (jobType === "cumdump") {
			if (oralUse > 0) {
				increaseSkillFromCumdump(slave, "oral", oralUse);
			}
			if (vaginalUse > 0) {
				increaseSkillFromCumdump(slave, "vaginal", vaginalUse);
			}
			if (analUse > 0) {
				increaseSkillFromCumdump(slave, "anal", analUse);
			}
			if (penetrativeUse > 0) {
				increaseSkillFromCumdump(slave, "penetrative", penetrativeUse);
			}
		} else if (jobType === "sub") {
			const {his2, he2, him2} = getPronouns(domSlave).appendSuffix('2');
			if ((slave.rivalry === 0 || slave.rivalryTarget !== domSlave.ID) && slave.devotion > 20 && domSlave.devotion > 20) {
				const devAdjustment = Math.floor(slave.devotion / 30); // -4 to 4
				const intAdjustment = Math.floor(slave.intelligence + slave.intelligenceImplant) / 64; // -2 to 2
				/**
				 * Get skill increase amount with a min of 1
				 * @param {number} use
				 * @param {number} [min=1]
				 */
				const skillIncreaseAmount = (use, min=1) => {
					return Math.trunc(Math.max(Math.min(use, 5) + devAdjustment + intAdjustment, min)); // 1 to 11
				};
				// Cap skill increases from domSlave per week to 2 categories.
				let skillIncreased = 0;
				const skillIncreaseCap = 2;
				if (oralUse > 0) {
					if (slave.skill.oral < domSlave.skill.oral && skillIncreased < skillIncreaseCap) {
						r.push(`${domName} is better at oral than ${subName} and lets ${him} in on some of ${his2} techniques.`);
						r.push(slaveSkillIncrease('oral', slave, skillIncreaseAmount(oralUse)));
						skillIncreased++;
					} else if (slave.skill.oral < 30) {
						r.push(slaveSkillIncrease('oral', slave, skillIncreaseAmount(oralUse / 4, 0)));
					}
				}
				if (vaginalUse > 0) {
					if (slave.skill.vaginal < domSlave.skill.vaginal && domSlave.vagina >= 0 && skillIncreased < skillIncreaseCap) {
						r.push(`${domName} knows how to use ${his2} pussy better than ${subName} does and passes on some of ${his2} knowledge.`);
						r.push(slaveSkillIncrease('vaginal', slave, skillIncreaseAmount(vaginalUse)));
						skillIncreased++;
					} else if (slave.skill.vaginal < 30) {
						r.push(slaveSkillIncrease('vaginal', slave, skillIncreaseAmount(vaginalUse / 2, 0)));
					}
				}
				if (analUse > 0) {
					if (slave.skill.anal < domSlave.skill.anal && skillIncreased < skillIncreaseCap) {
						r.push(`${domName} 比……更熟悉肛交 ${subName} is and lets some of ${his2} skill rub off on ${him}.`);
						r.push(slaveSkillIncrease('anal', slave, skillIncreaseAmount(analUse)));
						skillIncreased++;
					} else if (slave.skill.anal < 30) {
						r.push(slaveSkillIncrease('anal', slave, skillIncreaseAmount(analUse / 2, 0)));
					}
				}
				if (penetrativeUse > 0) {
					if (slave.skill.penetrative < domSlave.skill.penetrative && skillIncreased < skillIncreaseCap) {
						r.push(`${domName} is better at fucking others than ${subName} is, so ${he2} gives ${him} some pointers to improve ${his} skills.`);
						r.push(slaveSkillIncrease('penetrative', slave, skillIncreaseAmount(penetrativeUse)));
						skillIncreased++;
					} else if (slave.skill.penetrative < 30) {
						r.push(slaveSkillIncrease('penetrative', slave, skillIncreaseAmount(penetrativeUse / 2, 0)));
					}
				}
				if (skillIncreased < skillIncreaseCap && [Job.WHORE, Job.BROTHEL, Job.MADAM].includes(domSlave.assignment)) {
					if (slave.skill.whoring < 30 && domSlave.skill.whoring > 30) {
						r.push(`${He} 设法从……那里学到一些基本的街头常识和卖淫知识 ${domName} while assisting ${him2}.`);
						r.push(slaveSkillIncrease('whoring', slave, skillIncreaseAmount(domSlave.skill.whoring / 20)));
						skillIncreased++;
					}
				}
				if (skillIncreased < skillIncreaseCap && [Job.PUBLIC, Job.CLUB, Job.DJ].includes(domSlave.assignment)) {
					if (slave.skill.entertainment < 30 && domSlave.skill.entertainment > 30) {
						r.push(`${He} 从……那里获得了一些关于招待市民的经验和基本了解 ${domName} while helping ${him2}.`);
						r.push(slaveSkillIncrease('entertainment', slave, skillIncreaseAmount(domSlave.skill.entertainment / 20)));
						skillIncreased++;
					}
				}
			}
		}
	}
};
