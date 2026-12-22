/**
 * This function is the old "首次尝试", which actually picks the job.
 * The slaves' reasoning is saved in saVars for later use.
 * @param {FC.SlaveState} slave
 */
App.SlaveAssignment.choosesOwnJob = function saChoosesOwnJob(slave) {
	/** @type {string[]} */
	const r = [];

	const arcology = V.arcologies[0];
	const clinicL = App.Entity.facilities.clinic.employeesIDs().size;
	const schoolL = App.Entity.facilities.schoolroom.employeesIDs().size;
	const servQL = App.Entity.facilities.servantsQuarters.employeesIDs().size;
	const nurseryL = App.Entity.facilities.nursery.employeesIDs().size;
	const brothelL = App.Entity.facilities.brothel.employeesIDs().size;
	const clubL = App.Entity.facilities.club.employeesIDs().size;
	const masterSL = App.Entity.facilities.masterSuite.employeesIDs().size;
	const spaL = App.Entity.facilities.spa.employeesIDs().size;
	const dairyL = App.Entity.facilities.dairy.employeesIDs().size;
	const farmL = App.Entity.facilities.farmyard.employeesIDs().size;

	const {
		He, he, him, his, himself, girl,
	} = getPronouns(slave);

	if (slave.fuckdoll > 0 || slave.fetish === Fetish.MINDBROKEN) {
		// deal with slaves who are incapable of actually choosing their own assignment
		r.push(`被指派自行选择${his}的工作，但<span style="warning">精神上无法</span>做到，`);
		if (slave.assignment === Job.CHOICE) {
			r.push(`而是<span class="job change">休息一周</span>。`);
			removeJob(slave, slave.assignment);
		} else {
			r.push(`而这周只是一直在做同样的事情。`);
		}
		slave.choosesOwnAssignment = 0;
		App.EndWeek.saVars.choosesOwnAssignmentText[slave.ID] = r.join(' ');
	} else {
		// give stats bonus, construct decision string for display during slave report, and actually change the assignment
		slave.devotion++;
		slave.trust++;
		App.EndWeek.saVars.choosesOwnAssignmentText[slave.ID] = jobSelection(slave);
	}

	return;

	/**
	 * @param {FC.SlaveState} slave
	 * @returns {Array<string>}
	 */
	function assignPublicService(slave) {
		slave.sexAmount = 10;
		if (V.universalRulesAssignsSelfFacility === 1 && V.club > clubL) {
			return [`in ${V.clubName}.</span>`, assignJob(slave, Job.CLUB)];
		} else {
			return [`on the streets.</span>`, assignJob(slave, Job.PUBLIC)];
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @returns {Array<string>}
	 */
	function assignFucktoy(slave) {
		if (V.universalRulesAssignsSelfFacility === 1 && V.masterSuite > masterSL) {
			r.push(`so ${he} <span class="job change">径直前往 ${V.masterSuiteName}.</span>`);
			r.push(assignJob(slave, Job.MASTERSUITE));
		} else {
			r.push(`于是${he}愉快地<span class="job change">指定${himself}为你的一件性玩具。</span>`);
			r.push(assignJob(slave, Job.FUCKTOY));
		}
		return r;
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @returns {Array<string>}
	 */
	function assignServant(slave) {
		const r = [`so ${he}<span class="job change">决定工作`];
		if (V.universalRulesAssignsSelfFacility === 1 && App.Entity.facilities.servantsQuarters.capacity > servQL) {
			r.push(`from ${App.Entity.facilities.servantsQuarters.name}</span> 让你的顶层公寓尽可能干净、有家的温馨感。`);
			r.push(assignJob(slave, Job.QUARTER));
		} else {
			r.push(`as a servant</span> 让你的顶层公寓尽可能干净、有家的温馨感。`);
			r.push(assignJob(slave, Job.HOUSE));
		}
		return r;
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function jobSelection(slave) {
		let choice = [];

		choice.push(`已被指派选择 ${his}自己的工作。${He} ${canSee(slave) ? "watches" : "observes"} 由你的其他奴隶来决定做什么, <span class="devotion inc">happy</span> 被允许做出选择，还能多拥有一点 <span class="trust inc">confident</span> than if you had just given ${him}订单。The ${SlaveTitle(slave)}`);

		if (slave.devotion <= 20 && slave.trust >= -20) {
			if (slave.relationship === -3 && slave.devotion < -20) {
				choice.push(`不情愿地嫁给了你，而${he}思量着${he} <span class="devotion dec">能利用这一点的种种方式，</span>`);
				if (V.universalRulesAssignsSelfFacility === 1 && V.spa > spaL) {
					choice.push(`so ${he} <span class="job change">heads straight to ${V.spaName}</span>放松一下。`);
					choice.push(assignJob(slave, Job.SPA));
				} else {
					choice.push(`so ${he} cheerfully <span class="job change">决定在顶层公寓里懒散地消磨时光。</span>`);
					choice.push(removeJob(slave, slave.assignment));
				}
			} else {
				choice.push(`<span class="job change">决定休息，</span>利用你的许可<span class="devotion dec">继续懒散。</span>`);
				choice.push(removeJob(slave, slave.assignment));
			}
			slave.devotion -= 5;
		} else if (slave.health.illness > 1) {
			if (V.universalRulesAssignsSelfFacility === 1 && V.clinic > clinicL) {
				choice.push(`生病了，所以 ${he} <span class="job change">decides to get treatment at ${V.clinicName}.</span>`);
				choice.push(assignJob(slave, Job.CLINIC));
			} else {
				choice.push(`is ill, so ${he} <span class="job change">决定休息。</span>`);
				choice.push(removeJob(slave, slave.assignment));
			}
		} else if (slave.health.condition < 20) {
			if (V.universalRulesAssignsSelfFacility === 1 && V.spa > spaL) {
				choice.push(`状态不佳，所以 ${he}<span class="job change">决定在 ${V.spaName}.</span>`);
				choice.push(assignJob(slave, Job.SPA));
			} else {
				choice.push(`is unhealthy, so ${he} <span class="job change">decides to rest.</span>`);
				choice.push(removeJob(slave, slave.assignment));
			}
		} else if (slave.health.tired > 45) {
			if (V.universalRulesAssignsSelfFacility === 1 && V.spa > spaL) {
				choice.push(`状态不佳，所以 ${he} <span class="job change">decides to recover at ${V.spaName}.</span>`);
				choice.push(assignJob(slave, Job.SPA));
			} else {
				choice.push(`is tired, so ${he} <span class="job change">decides to rest.</span>`);
				choice.push(removeJob(slave, slave.assignment));
			}
		} else if (slave.boobsMilk > 0) {
			choice.push(`<span class="job change">急忙去挤奶</span> 因为 ${his} 乳房因涨奶而疼痛肿胀。`);
			choice.push(assignJob(slave, Job.MILKED));
		} else if (slave.intelligenceImplant < 15 && slave.intelligence > 10 && (arcology.FSPaternalist > 20 || arcology.FSSlaveProfessionalism > 20) && arcology.FSGenderFundamentalistLawBimbo !== 1 ) {
			if (V.universalRulesAssignsSelfFacility === 1 && V.schoolroom > schoolL) {
				choice.push(`缺乏教育，所以 ${he}<span class="job change">坐在 ${himself}的 ${V.schoolroomName}.</span>`);
				choice.push(assignJob(slave, Job.SCHOOL));
			} else {
				choice.push(`is uneducated, so ${he} <span class="job change">sits ${himself}坐下学习。</span>`);
				choice.push(assignJob(slave, Job.CLASSES));
			}
		} else if ((S.Attendant && V.universalRulesAssignsSelfFacility === 1 && V.spa > spaL) && (slave.devotion < 45 || slave.trust < 45 || (slave.sexualFlaw !== SexualFlaw.NONE && !App.Data.misc.paraphiliaList.includes(slave.sexualFlaw)) || slave.behavioralFlaw !== BehavioralFlaw.NONE)) {
			choice.push(`可能需要一些心理咨询，所以${he}<span class="job change">决定去拜访${V.spaName}。</span>`);
			choice.push(assignJob(slave, Job.SPA));
		} else if (slave.devotion <= 50 && canWalk(slave) && canSee(slave)) {
			if (V.universalRulesAssignsSelfFacility === 1 && App.Entity.facilities.servantsQuarters.capacity > servQL) {
				choice.push(`服从但不忠诚，所以 ${he}<span class="job change">决定在${App.Entity.facilities.servantsQuarters.name}</span> 因为这是现有工作中性要求最低的一份。`);
				choice.push(assignJob(slave, Job.QUARTER));
			} else {
				choice.push(`is obedient but not devoted, so ${he}<span class="job change">决定在</span>当仆人，因为这是现有工作中性要求最低的一份。`);
				choice.push(assignJob(slave, Job.HOUSE));
			}
		} else if (V.universalRulesAssignsSelfFacility === 1 && slave.devotion > 50 && canWalk(slave) && canSee(slave) && V.nursery > nurseryL && getInfants().find((c) => (c.mother === slave.ID || c.father === slave.ID))) {
			if (getInfants().find((c) => (c.mother === slave.ID || c.father === slave.ID))) {
				choice.push(`想照顾${his}的孩子，所以${he}<span class="job change">决定在${V.nurseryName}工作。</span>`);
				choice.push(assignJob(slave, Job.NURSERY));
			} else { // motherly sexualQuirk
				choice.push(`喜欢照顾孩子，所以${he} <span class="job change">决定在${V.nurseryName}工作。</span>`);
				choice.push(assignJob(slave, Job.NURSERY));
			}
		} else if (slave.relationship === -1) {
			choice.push(`依靠滥交来满足${his}的情感需求，`);
			if (V.cash < 10000) {
				choice.push(`而且不介意当妓女，<span class="job change">所以${he}出卖${himself}`);
				if (V.universalRulesAssignsSelfFacility === 1 && V.brothel > brothelL) {
					choice.push(`in ${V.brothelName}.</span>`);
					choice.push(assignJob(slave, Job.BROTHEL));
				} else {
					choice.push(`on the streets.</span>`);
					choice.push(assignJob(slave, Job.WHORE));
				}
			} else {
				choice.push(`so ${he}急不可待地<span class="job change">决定四处勾搭`);
				choice.push(...assignPublicService(slave));
			}
		} else if (slave.relationship === -2) {
			choice.push(`与你建立了情感联系，`);
			if (slave.behavioralQuirk === BehavioralQuirk.INSECURE) {
				choice.push(`但因为不自信，所以${he} <span class="job change">决定让你卖淫来赚钱 ${himself}`);
				if (V.universalRulesAssignsSelfFacility === 1 && V.brothel > brothelL) {
					choice.push(`in ${V.brothelName}.</span>`);
					choice.push(assignJob(slave, Job.BROTHEL));
				} else {
					choice.push(`on the streets.</span>`);
					choice.push(assignJob(slave, Job.WHORE));
				}
				slave.sexAmount = 10;
			} else if (slave.behavioralQuirk === BehavioralQuirk.ADVOCATE) {
				choice.push(`并且是奴隶制的倡导者，所以${he} <span class="job change">决定让你卖弄风骚来提升你的名声`);
				choice.push(...assignPublicService(slave));
			} else if (slave.energy > 60) {
				choice.push(`and ${he} 除了想和你做爱，几乎不想别的,`);
				choice.push(...assignFucktoy(slave));
			} else if (canSee(slave) && canWalk(slave)) {
				choice.push(...assignServant(slave));
			} else {
				choice.push(`但无法在${his}自己身上做太多，`);
				if (V.universalRulesAssignsSelfFacility === 1 && V.masterSuite > masterSL) {
					choice.push(`所以${he} <span class="job change">径直前往${V.masterSuiteName}等待你的爱抚。</span>`);
					choice.push(assignJob(slave, Job.MASTERSUITE));
				} else {
					choice.push(`所以${he}高高兴兴地<span class="job change">指定${himself}为你性玩具中的一员</span>，以便亲近你。`);
					choice.push(assignJob(slave, Job.FUCKTOY));
				}
			}
		} else if (slave.relationship === -3) {
			if (slave.devotion+slave.trust >= 175) {
				choice.push(`与你幸福地结婚了，`);
			} else if (slave.devotion < -20) {
				choice.push(`被强迫与你结婚了，`);
			} else {
				choice.push(`与你结婚了，`);
			}
			if (slave.devotion > 50) {
				if (slave.energy > 60) {
					choice.push(`and ${he} 除了想和你做爱，几乎不想别的,`);
					choice.push(...assignFucktoy(slave));
				} else if (canSee(slave) && canWalk(slave)) {
					choice.push(...assignServant(slave));
				} else {
					choice.push(`但无法独自${his}行动`);
					if (V.universalRulesAssignsSelfFacility === 1 && V.masterSuite > masterSL) {
						choice.push(`所以${he} <span class="job change">径直前往${V.masterSuiteName}</span>等待你的爱抚。`);
						choice.push(assignJob(slave, Job.MASTERSUITE));
					} else {
						choice.push(`所以${he}高高兴兴地<span class="job change">指定${himself}为你性玩具中的一员</span>，以便亲近你。`);
						choice.push(assignJob(slave, Job.FUCKTOY));
					}
				}
			} else if (slave.devotion < -20) {
				choice.push(`and ${he} is scared of you, so ${he}<span class="job change">选择成为一名仆人</span>以便 ${he} 可能会在不"服务"你的情况下为你服务。`);
				choice.push(assignJob(slave, Job.HOUSE));
			} else {
				if (slave.energy > 60) {
					choice.push(`而且${he}满脑子想的都是性，`);
					choice.push(...assignFucktoy(slave));
				} else if (canSee(slave) && canWalk(slave)) {
					choice.push(...assignServant(slave));
				} else {
					choice.push(`but unable to do much on ${his} own, so ${he} <span class="job change">指定 ${himself} one of your fucktoys</span> 以便与你更加亲密。`);
					choice.push(assignJob(slave, Job.FUCKTOY));
				}
			}
		} else if (
			V.universalRulesAssignsSelfFacility === 1 &&
			V.farmyardSlavesAssignThemselves === 1 &&
			V.FarmerID !== 0 && V.farmyard > farmL &&
			slave.health.health > 20 && slave.devotion > 30 &&
			(
				(V.assignmentRecords[slave.ID] === Job.FARMYARD && jsRandom(1, 100) <= 95) || // 95% chance of keeping farm assignment
				(
					(
						slave.fetish === Fetish.BESTIALITY && // if the slave has bestiality fetish
						V.assignmentRecords[slave.ID] !== Job.FARMYARD && jsRandom(1, 100) <= 90 // 90% chance of getting the farm assignment
					) ||
					(
						slave.fetish !== Fetish.BESTIALITY && // // otherwise
						V.assignmentRecords[slave.ID] !== Job.FARMYARD && jsRandom(1, 100) <= 20 // 20% chance of getting the farm assignment
					)
				)
			)
		) {
			const flavor = [`需要新鲜空气，`, `想看看户外的大好风光，`];
			if (slave.fetish === Fetish.BESTIALITY) { // TODO:@franklygeorge edit assignJob(slave, Job.FARMYARD) so that the slave is disappointed if there isn't any animals to fuck
				flavor.push(`想和动物们玩耍，`);
			}
			choice.push(flavor.pluck());
			choice.push(`于是${he}决定去农场参观。`);
			choice.push(assignJob(slave, Job.FARMYARD));
		} else if (slave.fetishKnown === 1 || jsRandom(1, 100) > 5) { // Yes, this segues into other things than fetish. PM - I added a 5% chance for her to not think of something just for flavor.
			if (slave.fetish === Fetish.SUBMISSIVE && canWalk(slave) && canSee(slave)) {
				if (V.universalRulesAssignsSelfFacility === 1 && App.Entity.facilities.servantsQuarters.capacity > servQL) {
					choice.push(`思考 ${he} 属于顶层公寓等级体系的最底层，所以 ${he} <span class="job change">去居住在 ${App.Entity.facilities.servantsQuarters.name}.</span>`);
					choice.push(assignJob(slave, Job.QUARTER));
				} else {
					choice.push(`thinks ${he} 属于顶层公寓等级体系的最底层，所以 ${he} <span class="job change">决定 ${he} 应该是个仆人。</span>`);
					choice.push(assignJob(slave, Job.HOUSE));
				}
			} else if (slave.fetish === Fetish.DOM || slave.fetish === Fetish.SADIST) {
				if (V.universalRulesAssignsSelfFacility === 1 && V.club > clubL) {
					choice.push(`很自信，所以 ${he} <span class="job change">决定在...工作 ${V.clubName}.</span>`);
					choice.push(assignJob(slave, Job.CLUB));
				} else {
					choice.push(`is self-confident, so ${he} <span class="job change">决定去做公务员。</span>`);
					choice.push(assignJob(slave, Job.PUBLIC));
				}
				slave.sexAmount = 10;
			} else if (slave.fetish === Fetish.MASOCHIST) {
				if (V.universalRulesAssignsSelfFacility === 1 && V.brothel > brothelL) {
					choice.push(`享受被虐待，所以 ${he} <span class="job change">匆忙前往 ${V.brothelName}.</span>`);
					choice.push(assignJob(slave, Job.BROTHEL));
				} else {
					choice.push(`享受虐待，所以${he} <span class="job change">决定成为妓女。</span>`);
					choice.push(assignJob(slave, Job.WHORE));
				}
				slave.sexAmount = 10;
			} else if (slave.fetish === Fetish.CUMSLUT) {
				if (V.universalRulesAssignsSelfFacility === 1 && V.brothel > brothelL) {
					choice.push(`<span class="job change">匆忙走向${V.brothelName}</span> to suck cocks.`);
					choice.push(assignJob(slave, Job.BROTHEL));
				} else {
					choice.push(`<span class="job change">决定成为妓女，</span>主要是为了含鸡巴。`);
					choice.push(assignJob(slave, Job.WHORE));
				}
				slave.sexAmount = 10;
			} else if (slave.fetish === Fetish.HUMILIATION) {
				if (V.universalRulesAssignsSelfFacility === 1 && V.brothel > brothelL) {
					choice.push(`<span class="job change">决定在 ${V.brothelName},</span> 因为做妓女比做俱乐部的荡妇还要羞耻。`);
					choice.push(assignJob(slave, Job.BROTHEL));
				} else {
					choice.push(`<span class="job change">决定当妓女,</span> 因为做妓女比做公务员还要羞耻。`);
					choice.push(assignJob(slave, Job.WHORE));
				}
				slave.sexAmount = 10;
			} else if (slave.fetish === Fetish.BUTTSLUT) {
				if (slave.balls > 0 && slave.prostate > 0 && V.universalRulesAssignsSelfFacility === 1 && V.dairyRestraintsSetting < 2 && V.dairyStimulatorsSetting > 0 && V.dairy > dairyL) {
					choice.push(`<span class="job change">选择监禁在 ${V.dairyName},</span> 自从所有 ${he} 要做的就是靠肛交高潮来产出精液。`);
					choice.push(assignJob(slave, Job.DAIRY));
				} else if (canDoAnal(slave)){
					if (V.universalRulesAssignsSelfFacility === 1 && V.brothel > brothelL) {
						choice.push(`<span class="job change">decides to work in ${V.brothelName},</span> 因为妓女被肛交的次数比谁都多。`);
						choice.push(assignJob(slave, Job.BROTHEL));
					} else {
						choice.push(`<span class="job change">决定当妓女，</span> 因为妓女被肛交的次数比谁都多。`);
						choice.push(assignJob(slave, Job.WHORE));
					}
					slave.sexAmount = 10;
				} else {
					if (V.universalRulesAssignsSelfFacility === 1 && V.club > clubL) {
						choice.push(`<span class="job change">决定摇 ${his} 摇钱树在 ${V.clubName}.</span>`);
						choice.push(assignJob(slave, Job.CLUB));
					} else {
						choice.push(`<span class="job change">决定上街摇${his}的摇钱树。</span>`);
						choice.push(assignJob(slave, Job.PUBLIC));
					}
					slave.sexAmount = 10;
				}
			} else if (slave.fetish === Fetish.PREGNANCY) {
				if (V.PC.dick > 0 && isFertile(slave, !fertKnown(slave)) && !isMenstruating(slave)) {
					if (V.universalRulesAssignsSelfFacility === 1 && V.masterSuite > masterSL) {
						choice.push(`<span class="job change">决定在${V.masterSuiteName}为你服务，</span>希望你能让${him}怀孕。`);
						choice.push(assignJob(slave, Job.MASTERSUITE));
					} else {
						choice.push(`<span class="job change">决定成为你的性玩具，</span>希望你能让${him}怀孕。`);
						choice.push(assignJob(slave, Job.FUCKTOY));
					}
				} else if (V.universalRulesAssignsSelfFacility === 1 && V.dairyPregSetting > 0 && V.dairy > dairyL && isFertile(slave, !fertKnown(slave)) && !isMenstruating(slave)) {
					if (V.dairyPregSetting > 1) {
						choice.push(`<span class="job change">急切地冲向${V.dairyName}</span>，希望${his} ${fertKnown(slave) ? `fertile` : `potentially fertile`} 子宫将被孩子们塞得满满的。`);
						choice.push(assignJob(slave, Job.DAIRY));
					} else {
						choice.push(`<span class="job change">冲向${V.dairyName}</span> 希望 ${his} ${fertKnown(slave) ? `fertile` : `potentially fertile`} womb will be rented out.`);
						choice.push(assignJob(slave, Job.DAIRY));
					}
				} else if (slave.bellyPreg >= 1500) {
					if (arcology.FSRepopulationFocus > 20) {
						if (V.cash < 10000) {
							if (V.brothel > brothelL && V.universalRulesAssignsSelfFacility === 1) {
								choice.push(`<span class="job change">前往 ${V.brothelName}</span> 自 ${he} 想为任何尚未怀孕的女孩树立榜样。`);
								choice.push(assignJob(slave, Job.BROTHEL));
							} else {
								choice.push(`<span class="job change">heads to the streets</span> 尽情享受怀孕妓女所受到的关注。`);
								choice.push(assignJob(slave, Job.WHORE));
							}
						} else {
							if (V.club > clubL && V.universalRulesAssignsSelfFacility === 1) {
								choice.push(`<span class="job change">heads to ${V.clubName}</span> 展示 ${his} 隆起的腹部，尽情享受公众的关注。`);
								choice.push(assignJob(slave, Job.CLUB));
							} else {
								choice.push(`<span class="job change">heads to the streets</span> 为周围明显怀孕的女性数量添砖加瓦。`);
								choice.push(assignJob(slave, Job.PUBLIC));
							}
						}
						slave.sexAmount = 10;
					} else if (V.masterSuite > masterSL && V.universalRulesAssignsSelfFacility === 1) {
						choice.push(`<span class="job change">径直前往${V.masterSuiteName}</span>，与你共享${his}孕身的亲密。`);
						choice.push(assignJob(slave, Job.MASTERSUITE));
					} else {
						choice.push(`<span class="job change">决定成为你的性玩具</span>，与你共享${his}孕身的亲密。`);
						choice.push(assignJob(slave, Job.FUCKTOY));
					}
				} else if (slave.pregKnown === 1) {
					if (V.masterSuite > masterSL && V.universalRulesAssignsSelfFacility === 1) {
						choice.push(`<span class="job change">径直走向 ${V.masterSuiteName}</span> 以便你能留意到……的那一天 ${he}终于开始显现。`);
						choice.push(assignJob(slave, Job.MASTERSUITE));
					} else {
						choice.push(`<span class="job change">决定成为你的性玩具</span>，好让你能享受看着${him}开始显怀。`);
						choice.push(assignJob(slave, Job.FUCKTOY));
					}
				} else if (canGetPregnant(slave, !fertKnown(slave))) {
					if (V.universalRulesAssignsSelfFacility === 1 && V.brothel > brothelL) {
						choice.push(`不挨操就无法满足${his}的怀孕癖，所以${he} <span class="job change">前往${V.brothelName}</span>去做这件事。`);
						choice.push(assignJob(slave, Job.BROTHEL));
					} else {
						choice.push(`不挨操就无法满足${his}的怀孕癖，所以${he}<span class="job change">决定去当妓女</span>来让自己被播种。`);
						choice.push(assignJob(slave, Job.WHORE));
					}
					slave.sexAmount = 10;
				} else if (slave.lactation > 0) {
					if (V.universalRulesAssignsSelfFacility === 1 && V.dairyRestraintsSetting < 2 && V.dairy > dairyL) {
						choice.push(`<span class="job change">低头看向${V.dairyName}</span> 和其他泌乳的女孩待在一起。`);
						choice.push(assignJob(slave, Job.DAIRY));
					} else {
						choice.push(`<span class="job change">决定让人挤奶，</span>因为${he}已经在泌乳了。`);
						choice.push(assignJob(slave, Job.MILKED));
					}
				} else {
					if (V.universalRulesAssignsSelfFacility === 1 && V.brothel > brothelL) {
						choice.push(`无法通过${himself}怀孕来满足${his}的癖好，所以${he}只是<span class="job change">前往${V.brothelName}。</span>`);
						choice.push(assignJob(slave, Job.BROTHEL));
					} else {
						choice.push(`无法通过${himself}怀孕来满足${his}的癖好，所以${he}闷闷不乐地<span class="job change">决定去当妓女。</span>`);
						choice.push(assignJob(slave, Job.WHORE));
					}
					slave.sexAmount = 10;
				}
			} else if (slave.fetish === Fetish.BOOBS) {
				if (slave.lactation > 0) {
					if (V.universalRulesAssignsSelfFacility === 1 && V.dairyRestraintsSetting < 2 && V.dairy > dairyL) {
						choice.push(`<span class="job change">heads down to ${V.dairyName}</span> 为了将倾注在……身上的所有关注 ${his} nipples.`);
						choice.push(assignJob(slave, Job.DAIRY));
					} else {
						choice.push(`<span class="job change">决定让人挤奶，</span>因为${he}很喜欢以此获得快感。`);
						choice.push(assignJob(slave, Job.MILKED));
					}
				} else if (V.universalRulesAssignsSelfFacility === 1 && V.club > clubL) {
					choice.push(`<span class="job change">决定在${V.clubName}</span>工作，好让${he}能展示${his}裸露的乳房。`);
					choice.push(assignJob(slave, Job.CLUB));
					slave.sexAmount = 10;
				} else {
					choice.push(`<span class="job change">决定做一名公职人员</span> so ${he}可以炫耀${his}裸露的乳房。`);
					choice.push(assignJob(slave, Job.PUBLIC));
					slave.sexAmount = 10;
				}
			} else if (slave.attrXX > 85) {
				if (V.universalRulesAssignsSelfFacility === 1 && V.club > clubL) {
					choice.push(`<span class="job change">决定在${V.clubName}</span>工作，好让${he}能去搭讪辣妹。`);
					choice.push(assignJob(slave, Job.CLUB));
				} else {
					choice.push(`<span class="job change">决定做一名公职人员</span> so ${he}可以勾引性感的姑娘。`);
					choice.push(assignJob(slave, Job.PUBLIC));
				}
				slave.sexAmount = 10;
			} else if (slave.attrXY > 85) {
				if (V.universalRulesAssignsSelfFacility === 1 && V.club > clubL) {
					choice.push(`<span class="job change">决定在${V.clubName}</span>工作，好让${he}能去搭讪可爱男孩。`);
					choice.push(assignJob(slave, Job.CLUB));
				} else {
					choice.push(`<span class="job change">决定做一名公职人员</span> so ${he}可以勾引可爱的男孩。`);
					choice.push(assignJob(slave, Job.PUBLIC));
				}
				slave.sexAmount = 10;
			} else if (slave.energy > 95) {
				if (V.universalRulesAssignsSelfFacility === 1 && V.brothel > brothelL) {
					choice.push(`<span class="job change">决定在……工作，以帮助那些不愿整天含屌的奴隶 ${V.brothelName}.</span>`);
					choice.push(assignJob(slave, Job.BROTHEL));
				} else {
					choice.push(`<span class="job change">决定通过卖淫来帮助你的那些不愿整天被干的奴隶。</span>`);
					choice.push(assignJob(slave, Job.WHORE));
				}
				slave.sexAmount = 10;
			} else if (arcology.FSChattelReligionist > 0) {
				if (V.universalRulesAssignsSelfFacility === 1 && V.brothel > brothelL) {
					choice.push(`是纯洁而忠诚的奴隶，<span class="job change">所以${he}在神圣妓院出卖${his}的身体。</span>`);
					choice.push(assignJob(slave, Job.BROTHEL));
				} else {
					choice.push(`<span class="job change">是一名纯洁而忠诚的奴隶，因此${he}以神圣妓女的身份出卖${his}身体。</span>`);
					choice.push(assignJob(slave, Job.WHORE));
				}
				slave.sexAmount = 10;
			} else if (arcology.FSEgyptianRevivalist > 0) {
				if (V.universalRulesAssignsSelfFacility === 1 && V.masterSuite > masterSL) {
					choice.push(`<span class="job change">是一名忠诚的奴隶，因此${he}立即加入了你的后宫。</span>`);
					choice.push(assignJob(slave, Job.MASTERSUITE));
				} else {
					choice.push(`<span class="job change">是一名忠诚的奴隶，因此${he}立即加入了你的后宫。</span>`);
					choice.push(assignJob(slave, Job.FUCKTOY));
				}
			} else if (arcology.FSRomanRevivalist > 0) {
				if (V.universalRulesAssignsSelfFacility === 1 && V.brothel > brothelL) {
					choice.push(`是虔诚的奴隶，所以 ${he} <span class="job change">decides ${he} 能通过售卖来为国库筹款，从而最好地为国家服务 ${his} 体在 ${V.brothelName}.</span>`);
					choice.push(assignJob(slave, Job.BROTHEL));
				} else {
					choice.push(`is a devoted slave, so ${he} <span class="job change">decides ${he} 能通过售卖来为国库筹款，从而最好地为国家服务 ${his} 以妓女的身份</span>`);
					choice.push(assignJob(slave, Job.WHORE));
				}
				slave.sexAmount = 10;
			} else if (arcology.FSAztecRevivalist > 0) {
				if (V.universalRulesAssignsSelfFacility === 1 && V.brothel > brothelL) {
					choice.push(`is a devoted slave, so ${he} <span class="job change">decides ${he} 在生育神庙服务，最能报效帝国。</span>`);
					choice.push(assignJob(slave, Job.BROTHEL));
				} else {
					choice.push(`is a devoted slave, so ${he} <span class="job change">decides ${he} 能通过奉献来最好地报效帝国 ${himself}公开</span>`);
					choice.push(assignJob(slave, Job.PUBLIC));
				}
				slave.sexAmount = 10;
			} else if (arcology.FSPaternalist > 0) {
				if (V.universalRulesAssignsSelfFacility === 1 && V.brothel > brothelL) {
					choice.push(`<span class="job change">decides to work in ${V.brothelName},</span> 在这个开明的生态建筑中，一个奴隶能拥有的体面职位。`);
					choice.push(assignJob(slave, Job.BROTHEL));
				} else {
					choice.push(`<span class="job change">决定当妓女,</span> 在这个开明的生态建筑中，一个奴隶能拥有的体面职位。`);
					choice.push(assignJob(slave, Job.WHORE));
				}
				slave.sexAmount = 10;
			} else if (arcology.FSPastoralist > 0) {
				if (slave.lactation > 0) {
					if (V.universalRulesAssignsSelfFacility === 1 && V.dairyRestraintsSetting < 2 && V.dairy > dairyL) {
						choice.push(`<span class="job change">匆匆赶去加入你的奶牛群。</span>`);
						choice.push(assignJob(slave, Job.DAIRY));
					} else {
						choice.push(`<span class="job change">匆匆赶去加入你的牛群。</span>`);
						choice.push(assignJob(slave, Job.MILKED));
					}
				} else {
					if (V.universalRulesAssignsSelfFacility === 1 && V.brothel > brothelL) {
						choice.push(`<span class="job change">decides to work in ${V.brothelName}</span> 以帮助筹集资金，让更多女孩正常泌乳。`);
						choice.push(assignJob(slave, Job.BROTHEL));
					} else {
						choice.push(`<span class="job change">决定成为妓女${himself}</span> 以帮助筹集资金，让更多女孩正常泌乳。`);
						choice.push(assignJob(slave, Job.WHORE));
					}
					slave.sexAmount = 10;
				}
			} else if (arcology.FSHedonisticDecadence > 0) {
				if (V.universalRulesAssignsSelfFacility === 1 && V.spa > spaL && (slave.trust < 60 || slave.devotion <= 60)) {
					choice.push(`需要休息一下，所以 ${he} <span class="job change">前往水疗池泡一泡。</span>`);
					choice.push(assignJob(slave, Job.SPA));
				} else {
					choice.push(`需要吃顿饭、小睡一会儿，所以 ${he} grabs a cup of food and <span class="job change">heads to bed.</span>`);
					choice.push(removeJob(slave, slave.assignment));
				}
			} else {
				if (slave.skill.whoring > slave.skill.entertainment) {
					if (V.universalRulesAssignsSelfFacility === 1 && V.brothel > brothelL) {
						choice.push(`<span class="job change">decides to work in ${V.brothelName},</span> since ${he} thinks ${himself} 做个妓女也比做公共荡妇强。`);
						choice.push(assignJob(slave, Job.BROTHEL));
					} else {
						choice.push(`<span class="job change">决定当妓女，</span>，因为${he} thinks ${himself} 做个妓女也比做公共荡妇强。`);
						choice.push(assignJob(slave, Job.WHORE));
					}
					slave.sexAmount = 10;
				} else if (slave.skill.entertainment > slave.skill.whoring) {
					if (V.universalRulesAssignsSelfFacility === 1 && V.club > clubL) {
						choice.push(`<span class="job change">决定成为俱乐部${girl},</span> since ${he} thinks ${himself} 做公共荡妇也比做妓女强。`);
						choice.push(assignJob(slave, Job.CLUB));
					} else {
						choice.push(`<span class="job change">决定为公众服务，</span>毕竟${he} thinks ${himself} 做公共荡妇也比做妓女强。`);
						choice.push(assignJob(slave, Job.PUBLIC));
					}
					slave.sexAmount = 10;
				} else {
					if (V.universalRulesAssignsSelfFacility === 1 && V.brothel > brothelL) {
						choice.push(`<span class="job change">决定加入${his}姐妹们，在${V.brothelName}工作。</span>`);
						choice.push(assignJob(slave, Job.BROTHEL));
					} else {
						choice.push(`<span class="job change">决定让${himself}</span>去卖淫，以帮助你升级${arcology.name}并改善大家的生活。`);
						choice.push(assignJob(slave, Job.WHORE));
					}
					slave.sexAmount = 10;
				}
			}
		} else {
			if (V.universalRulesAssignsSelfFacility === 1 && V.club > clubL) {
				choice.push(`<span class="job change">decides to be a club ${girl}，</span>毕竟参加派对总比闲坐着想不出该做什么工作强。`);
				choice.push(assignJob(slave, Job.CLUB));
				slave.sexAmount = 10;
			} else if (canWalk(slave) && canSee(slave)) {
				choice.push(`<span class="job change">决定趁${he}思考时稍微整理一下顶层公寓</span>。`);
				choice.push(assignJob(slave, Job.HOUSE));
			} else {
				choice.push(`<span class="job change">stays in bed,</span> 想不出任何办法。`);
				choice.push(removeJob(slave, slave.assignment));
			}
		}

		V.assignmentRecords[slave.ID] = slave.assignment;
		slave.choosesOwnAssignment = 1; // removeJob may have cleared this, but we want it to stay

		return choice.join(" ");
	}
};
