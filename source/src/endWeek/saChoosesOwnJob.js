/**
 * This function is the old "first pass", which actually picks the job.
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
		r.push(`was assigned to choose ${his} own job, but is <span style="warning">mentally incapable</span> of doing so,`);
		if (slave.assignment === Job.CHOICE) {
			r.push(`and <span class="job change">rests for the week</span> instead.`);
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
			r.push(`so ${he} <span class="job change">heads straight to ${V.masterSuiteName}.</span>`);
			r.push(assignJob(slave, Job.MASTERSUITE));
		} else {
			r.push(`so ${he} cheerfully <span class="job change">designates ${himself} one of your fucktoys.</span>`);
			r.push(assignJob(slave, Job.FUCKTOY));
		}
		return r;
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @returns {Array<string>}
	 */
	function assignServant(slave) {
		const r = [`so ${he} <span class="job change">decides to work`];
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

		choice.push(`was assigned to choose ${his} own job. ${He} ${canSee(slave) ? "watches" : "observes"} 由你的其他奴隶来决定做什么, <span class="devotion inc">happy</span> 被允许做出选择，还能多拥有一点 <span class="trust inc">confident</span> than if you had just given ${him} orders. The ${SlaveTitle(slave)}`);

		if (slave.devotion <= 20 && slave.trust >= -20) {
			if (slave.relationship === -3 && slave.devotion < -20) {
				choice.push(`is reluctantly married to you, and ${he} thinks of all the ways ${he} <span class="devotion dec">can take advantage of this,</span>`);
				if (V.universalRulesAssignsSelfFacility === 1 && V.spa > spaL) {
					choice.push(`so ${he} <span class="job change">heads straight to ${V.spaName}</span> to relax.`);
					choice.push(assignJob(slave, Job.SPA));
				} else {
					choice.push(`so ${he} cheerfully <span class="job change">决定在顶层公寓里懒散地消磨时光。</span>`);
					choice.push(removeJob(slave, slave.assignment));
				}
			} else {
				choice.push(`<span class="job change">decides to rest,</span> taking advantage of your permission to <span class="devotion dec">remain indolent.</span>`);
				choice.push(removeJob(slave, slave.assignment));
			}
			slave.devotion -= 5;
		} else if (slave.health.illness > 1) {
			if (V.universalRulesAssignsSelfFacility === 1 && V.clinic > clinicL) {
				choice.push(`is ill, so ${he} <span class="job change">decides to get treatment at ${V.clinicName}.</span>`);
				choice.push(assignJob(slave, Job.CLINIC));
			} else {
				choice.push(`is ill, so ${he} <span class="job change">decides to rest.</span>`);
				choice.push(removeJob(slave, slave.assignment));
			}
		} else if (slave.health.condition < 20) {
			if (V.universalRulesAssignsSelfFacility === 1 && V.spa > spaL) {
				choice.push(`is unhealthy, so ${he} <span class="job change">decides to recover at ${V.spaName}.</span>`);
				choice.push(assignJob(slave, Job.SPA));
			} else {
				choice.push(`is unhealthy, so ${he} <span class="job change">decides to rest.</span>`);
				choice.push(removeJob(slave, slave.assignment));
			}
		} else if (slave.health.tired > 45) {
			if (V.universalRulesAssignsSelfFacility === 1 && V.spa > spaL) {
				choice.push(`is tired, so ${he} <span class="job change">decides to recover at ${V.spaName}.</span>`);
				choice.push(assignJob(slave, Job.SPA));
			} else {
				choice.push(`is tired, so ${he} <span class="job change">decides to rest.</span>`);
				choice.push(removeJob(slave, slave.assignment));
			}
		} else if (slave.boobsMilk > 0) {
			choice.push(`<span class="job change">rushes to get milked</span> since ${his} 乳房因涨奶而疼痛肿胀。`);
			choice.push(assignJob(slave, Job.MILKED));
		} else if (slave.intelligenceImplant < 15 && slave.intelligence > 10 && (arcology.FSPaternalist > 20 || arcology.FSSlaveProfessionalism > 20) && arcology.FSGenderFundamentalistLawBimbo !== 1 ) {
			if (V.universalRulesAssignsSelfFacility === 1 && V.schoolroom > schoolL) {
				choice.push(`is uneducated, so ${he} <span class="job change">sits ${himself} down in ${V.schoolroomName}.</span>`);
				choice.push(assignJob(slave, Job.SCHOOL));
			} else {
				choice.push(`is uneducated, so ${he} <span class="job change">sits ${himself} down to learn.</span>`);
				choice.push(assignJob(slave, Job.CLASSES));
			}
		} else if ((S.Attendant && V.universalRulesAssignsSelfFacility === 1 && V.spa > spaL) && (slave.devotion < 45 || slave.trust < 45 || (slave.sexualFlaw !== SexualFlaw.NONE && !App.Data.misc.paraphiliaList.includes(slave.sexualFlaw)) || slave.behavioralFlaw !== BehavioralFlaw.NONE)) {
			choice.push(`could use some counseling, so ${he} <span class="job change">decides to visit ${V.spaName}.</span>`);
			choice.push(assignJob(slave, Job.SPA));
		} else if (slave.devotion <= 50 && canWalk(slave) && canSee(slave)) {
			if (V.universalRulesAssignsSelfFacility === 1 && App.Entity.facilities.servantsQuarters.capacity > servQL) {
				choice.push(`is obedient but not devoted, so ${he} <span class="job change">decides to work from ${App.Entity.facilities.servantsQuarters.name}</span> 因为这是现有工作中性要求最低的一份。`);
				choice.push(assignJob(slave, Job.QUARTER));
			} else {
				choice.push(`is obedient but not devoted, so ${he} <span class="job change">decides to work as a servant</span> 因为这是现有工作中性要求最低的一份。`);
				choice.push(assignJob(slave, Job.HOUSE));
			}
		} else if (V.universalRulesAssignsSelfFacility === 1 && slave.devotion > 50 && canWalk(slave) && canSee(slave) && V.nursery > nurseryL && getInfants().find((c) => (c.mother === slave.ID || c.father === slave.ID))) {
			if (getInfants().find((c) => (c.mother === slave.ID || c.father === slave.ID))) {
				choice.push(`wants to look after ${his} child, so ${he} <span class="job change">decides to work in ${V.nurseryName}.</span>`);
				choice.push(assignJob(slave, Job.NURSERY));
			} else { // motherly sexualQuirk
				choice.push(`enjoys taking care of children, so ${he} <span class="job change">decides to work in ${V.nurseryName}.</span>`);
				choice.push(assignJob(slave, Job.NURSERY));
			}
		} else if (slave.relationship === -1) {
			choice.push(`relies on promiscuity to fulfill ${his} emotional needs,`);
			if (V.cash < 10000) {
				choice.push(`and doesn't mind being a whore, <span class="job change">so ${he} prostitutes ${himself}`);
				if (V.universalRulesAssignsSelfFacility === 1 && V.brothel > brothelL) {
					choice.push(`in ${V.brothelName}.</span>`);
					choice.push(assignJob(slave, Job.BROTHEL));
				} else {
					choice.push(`on the streets.</span>`);
					choice.push(assignJob(slave, Job.WHORE));
				}
			} else {
				choice.push(`so ${he} eagerly <span class="job change">decides to slut around`);
				choice.push(...assignPublicService(slave));
			}
		} else if (slave.relationship === -2) {
			choice.push(`is emotionally bonded to you,`);
			if (slave.behavioralQuirk === BehavioralQuirk.INSECURE) {
				choice.push(`but insecure, so ${he} <span class="job change">决定让你卖淫来赚钱 ${himself}`);
				if (V.universalRulesAssignsSelfFacility === 1 && V.brothel > brothelL) {
					choice.push(`in ${V.brothelName}.</span>`);
					choice.push(assignJob(slave, Job.BROTHEL));
				} else {
					choice.push(`on the streets.</span>`);
					choice.push(assignJob(slave, Job.WHORE));
				}
				slave.sexAmount = 10;
			} else if (slave.behavioralQuirk === BehavioralQuirk.ADVOCATE) {
				choice.push(`and an advocate for slavery, so ${he} <span class="job change">决定让你卖弄风骚来提升你的名声`);
				choice.push(...assignPublicService(slave));
			} else if (slave.energy > 60) {
				choice.push(`and ${he} 除了想和你做爱，几乎不想别的,`);
				choice.push(...assignFucktoy(slave));
			} else if (canSee(slave) && canWalk(slave)) {
				choice.push(...assignServant(slave));
			} else {
				choice.push(`but unable to do much on ${his} own,`);
				if (V.universalRulesAssignsSelfFacility === 1 && V.masterSuite > masterSL) {
					choice.push(`so ${he} <span class="job change">heads straight to ${V.masterSuiteName} to await your caress.</span>`);
					choice.push(assignJob(slave, Job.MASTERSUITE));
				} else {
					choice.push(`so ${he} cheerfully <span class="job change">designates ${himself} one of your fucktoys</span> to be close to you.`);
					choice.push(assignJob(slave, Job.FUCKTOY));
				}
			}
		} else if (slave.relationship === -3) {
			if (slave.devotion+slave.trust >= 175) {
				choice.push(`is happily married to you,`);
			} else if (slave.devotion < -20) {
				choice.push(`is forcibly married to you,`);
			} else {
				choice.push(`is married to you,`);
			}
			if (slave.devotion > 50) {
				if (slave.energy > 60) {
					choice.push(`and ${he} 除了想和你做爱，几乎不想别的,`);
					choice.push(...assignFucktoy(slave));
				} else if (canSee(slave) && canWalk(slave)) {
					choice.push(...assignServant(slave));
				} else {
					choice.push(`but unable to do much on ${his} own`);
					if (V.universalRulesAssignsSelfFacility === 1 && V.masterSuite > masterSL) {
						choice.push(`so ${he} <span class="job change">heads straight to ${V.masterSuiteName}</span> to await your caress.`);
						choice.push(assignJob(slave, Job.MASTERSUITE));
					} else {
						choice.push(`so ${he} cheerfully <span class="job change">designates ${himself} one of your fucktoys</span> to be close to you.`);
						choice.push(assignJob(slave, Job.FUCKTOY));
					}
				}
			} else if (slave.devotion < -20) {
				choice.push(`and ${he} is scared of you, so ${he} <span class="job change">chooses to work as a servant</span> so that ${he} may serve you without "serving" you.`);
				choice.push(assignJob(slave, Job.HOUSE));
			} else {
				if (slave.energy > 60) {
					choice.push(`and ${he} thinks of little but sex,`);
					choice.push(...assignFucktoy(slave));
				} else if (canSee(slave) && canWalk(slave)) {
					choice.push(...assignServant(slave));
				} else {
					choice.push(`but unable to do much on ${his} own, so ${he} <span class="job change">designates ${himself} one of your fucktoys</span> 以便与你更加亲密。`);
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
			const flavor = [`is in need of fresh air,`, `wants to see the great outdoors,`];
			if (slave.fetish === Fetish.BESTIALITY) { // TODO:@franklygeorge edit assignJob(slave, Job.FARMYARD) so that the slave is disappointed if there isn't any animals to fuck
				flavor.push(`wants to play with the animals,`);
			}
			choice.push(flavor.pluck());
			choice.push(`so ${he} decides to visit the farm.`);
			choice.push(assignJob(slave, Job.FARMYARD));
		} else if (slave.fetishKnown === 1 || jsRandom(1, 100) > 5) { // Yes, this segues into other things than fetish. PM - I added a 5% chance for her to not think of something just for flavor.
			if (slave.fetish === Fetish.SUBMISSIVE && canWalk(slave) && canSee(slave)) {
				if (V.universalRulesAssignsSelfFacility === 1 && App.Entity.facilities.servantsQuarters.capacity > servQL) {
					choice.push(`thinks ${he} 属于顶层公寓等级体系的最底层，所以 ${he} <span class="job change">goes to live in ${App.Entity.facilities.servantsQuarters.name}.</span>`);
					choice.push(assignJob(slave, Job.QUARTER));
				} else {
					choice.push(`thinks ${he} 属于顶层公寓等级体系的最底层，所以 ${he} <span class="job change">decides ${he} should be a servant.</span>`);
					choice.push(assignJob(slave, Job.HOUSE));
				}
			} else if (slave.fetish === Fetish.DOM || slave.fetish === Fetish.SADIST) {
				if (V.universalRulesAssignsSelfFacility === 1 && V.club > clubL) {
					choice.push(`is self-confident, so ${he} <span class="job change">decides to work in ${V.clubName}.</span>`);
					choice.push(assignJob(slave, Job.CLUB));
				} else {
					choice.push(`is self-confident, so ${he} <span class="job change">决定去做公务员。</span>`);
					choice.push(assignJob(slave, Job.PUBLIC));
				}
				slave.sexAmount = 10;
			} else if (slave.fetish === Fetish.MASOCHIST) {
				if (V.universalRulesAssignsSelfFacility === 1 && V.brothel > brothelL) {
					choice.push(`enjoys abuse, so ${he} <span class="job change">hurries down to ${V.brothelName}.</span>`);
					choice.push(assignJob(slave, Job.BROTHEL));
				} else {
					choice.push(`enjoys abuse, so ${he} <span class="job change">decides to become a whore.</span>`);
					choice.push(assignJob(slave, Job.WHORE));
				}
				slave.sexAmount = 10;
			} else if (slave.fetish === Fetish.CUMSLUT) {
				if (V.universalRulesAssignsSelfFacility === 1 && V.brothel > brothelL) {
					choice.push(`<span class="job change">hurries down to ${V.brothelName}</span> to suck cocks.`);
					choice.push(assignJob(slave, Job.BROTHEL));
				} else {
					choice.push(`<span class="job change">decides to become a whore,</span> mostly to suck cock.`);
					choice.push(assignJob(slave, Job.WHORE));
				}
				slave.sexAmount = 10;
			} else if (slave.fetish === Fetish.HUMILIATION) {
				if (V.universalRulesAssignsSelfFacility === 1 && V.brothel > brothelL) {
					choice.push(`<span class="job change">decides to work in ${V.brothelName},</span> 因为做妓女比做俱乐部的荡妇还要羞耻。`);
					choice.push(assignJob(slave, Job.BROTHEL));
				} else {
					choice.push(`<span class="job change">decides to whore,</span> 因为做妓女比做公务员还要羞耻。`);
					choice.push(assignJob(slave, Job.WHORE));
				}
				slave.sexAmount = 10;
			} else if (slave.fetish === Fetish.BUTTSLUT) {
				if (slave.balls > 0 && slave.prostate > 0 && V.universalRulesAssignsSelfFacility === 1 && V.dairyRestraintsSetting < 2 && V.dairyStimulatorsSetting > 0 && V.dairy > dairyL) {
					choice.push(`<span class="job change">chooses confinement in ${V.dairyName},</span> since all ${he} 要做的就是靠肛交高潮来产出精液。`);
					choice.push(assignJob(slave, Job.DAIRY));
				} else if (canDoAnal(slave)){
					if (V.universalRulesAssignsSelfFacility === 1 && V.brothel > brothelL) {
						choice.push(`<span class="job change">decides to work in ${V.brothelName},</span> 因为妓女被肛交的次数比谁都多。`);
						choice.push(assignJob(slave, Job.BROTHEL));
					} else {
						choice.push(`<span class="job change">decides to whore,</span> 因为妓女被肛交的次数比谁都多。`);
						choice.push(assignJob(slave, Job.WHORE));
					}
					slave.sexAmount = 10;
				} else {
					if (V.universalRulesAssignsSelfFacility === 1 && V.club > clubL) {
						choice.push(`<span class="job change">decides to shake ${his} money maker in ${V.clubName}.</span>`);
						choice.push(assignJob(slave, Job.CLUB));
					} else {
						choice.push(`<span class="job change">decides to shake ${his} money maker on the streets.</span>`);
						choice.push(assignJob(slave, Job.PUBLIC));
					}
					slave.sexAmount = 10;
				}
			} else if (slave.fetish === Fetish.PREGNANCY) {
				if (V.PC.dick > 0 && isFertile(slave, !fertKnown(slave)) && !isMenstruating(slave)) {
					if (V.universalRulesAssignsSelfFacility === 1 && V.masterSuite > masterSL) {
						choice.push(`<span class="job change">decides to serve you in ${V.masterSuiteName},</span> hoping that you'll get ${him} pregnant.`);
						choice.push(assignJob(slave, Job.MASTERSUITE));
					} else {
						choice.push(`<span class="job change">decides to be your fucktoy,</span> hoping that you'll get ${him} pregnant.`);
						choice.push(assignJob(slave, Job.FUCKTOY));
					}
				} else if (V.universalRulesAssignsSelfFacility === 1 && V.dairyPregSetting > 0 && V.dairy > dairyL && isFertile(slave, !fertKnown(slave)) && !isMenstruating(slave)) {
					if (V.dairyPregSetting > 1) {
						choice.push(`eagerly <span class="job change">rushes to ${V.dairyName}</span> in the hopes that ${his} ${fertKnown(slave) ? `fertile` : `potentially fertile`} 子宫将被孩子们塞得满满的。`);
						choice.push(assignJob(slave, Job.DAIRY));
					} else {
						choice.push(`<span class="job change">rushes to ${V.dairyName}</span> in the hopes that ${his} ${fertKnown(slave) ? `fertile` : `potentially fertile`} womb will be rented out.`);
						choice.push(assignJob(slave, Job.DAIRY));
					}
				} else if (slave.bellyPreg >= 1500) {
					if (arcology.FSRepopulationFocus > 20) {
						if (V.cash < 10000) {
							if (V.brothel > brothelL && V.universalRulesAssignsSelfFacility === 1) {
								choice.push(`<span class="job change">heads to ${V.brothelName}</span> since ${he} 想为任何尚未怀孕的女孩树立榜样。`);
								choice.push(assignJob(slave, Job.BROTHEL));
							} else {
								choice.push(`<span class="job change">heads to the streets</span> 尽情享受怀孕妓女所受到的关注。`);
								choice.push(assignJob(slave, Job.WHORE));
							}
						} else {
							if (V.club > clubL && V.universalRulesAssignsSelfFacility === 1) {
								choice.push(`<span class="job change">heads to ${V.clubName}</span> to show off ${his} 隆起的腹部，尽情享受公众的关注。`);
								choice.push(assignJob(slave, Job.CLUB));
							} else {
								choice.push(`<span class="job change">heads to the streets</span> 为周围明显怀孕的女性数量添砖加瓦。`);
								choice.push(assignJob(slave, Job.PUBLIC));
							}
						}
						slave.sexAmount = 10;
					} else if (V.masterSuite > masterSL && V.universalRulesAssignsSelfFacility === 1) {
						choice.push(`<span class="job change">heads straight to ${V.masterSuiteName}</span> to share the intimacy of ${his} pregnant body with you.`);
						choice.push(assignJob(slave, Job.MASTERSUITE));
					} else {
						choice.push(`<span class="job change">decides to be your fucktoy</span> to share the intimacy of ${his} pregnant body with you.`);
						choice.push(assignJob(slave, Job.FUCKTOY));
					}
				} else if (slave.pregKnown === 1) {
					if (V.masterSuite > masterSL && V.universalRulesAssignsSelfFacility === 1) {
						choice.push(`<span class="job change">heads straight to ${V.masterSuiteName}</span> 以便你能留意到……的那一天 ${he} finally starts to show.`);
						choice.push(assignJob(slave, Job.MASTERSUITE));
					} else {
						choice.push(`<span class="job change">decides to be your fucktoy</span> so you may enjoy watching ${him} begin showing.`);
						choice.push(assignJob(slave, Job.FUCKTOY));
					}
				} else if (canGetPregnant(slave, !fertKnown(slave))) {
					if (V.universalRulesAssignsSelfFacility === 1 && V.brothel > brothelL) {
						choice.push(`can't indulge ${his} pregnancy fetish without getting dicked, so ${he} <span class="job change">heads down to ${V.brothelName}</span> to do just that.`);
						choice.push(assignJob(slave, Job.BROTHEL));
					} else {
						choice.push(`can't indulge ${his} pregnancy fetish without getting dicked, so ${he} <span class="job change">decides to be a whore</span> to get seeded.`);
						choice.push(assignJob(slave, Job.WHORE));
					}
					slave.sexAmount = 10;
				} else if (slave.lactation > 0) {
					if (V.universalRulesAssignsSelfFacility === 1 && V.dairyRestraintsSetting < 2 && V.dairy > dairyL) {
						choice.push(`<span class="job change">heads down to ${V.dairyName}</span> 和其他泌乳的女孩待在一起。`);
						choice.push(assignJob(slave, Job.DAIRY));
					} else {
						choice.push(`<span class="job change">decides to get milked,</span> since ${he} is already lactating.`);
						choice.push(assignJob(slave, Job.MILKED));
					}
				} else {
					if (V.universalRulesAssignsSelfFacility === 1 && V.brothel > brothelL) {
						choice.push(`can't indulge ${his} fetish by getting pregnant ${himself}, so ${he} just <span class="job change">heads down to ${V.brothelName}.</span>`);
						choice.push(assignJob(slave, Job.BROTHEL));
					} else {
						choice.push(`can't indulge ${his} fetish by getting pregnant ${himself}, so ${he} glumly <span class="job change">decides to be a whore.</span>`);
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
						choice.push(`<span class="job change">decides to get milked,</span> since ${he} loves getting off to it.`);
						choice.push(assignJob(slave, Job.MILKED));
					}
				} else if (V.universalRulesAssignsSelfFacility === 1 && V.club > clubL) {
					choice.push(`<span class="job change">decides to work in ${V.clubName}</span> so ${he} can show off ${his} bare breasts.`);
					choice.push(assignJob(slave, Job.CLUB));
					slave.sexAmount = 10;
				} else {
					choice.push(`<span class="job change">决定做一名公职人员</span> so ${he} can show off ${his} bare breasts.`);
					choice.push(assignJob(slave, Job.PUBLIC));
					slave.sexAmount = 10;
				}
			} else if (slave.attrXX > 85) {
				if (V.universalRulesAssignsSelfFacility === 1 && V.club > clubL) {
					choice.push(`<span class="job change">decides to work in ${V.clubName}</span> so ${he} can hit on hot girls.`);
					choice.push(assignJob(slave, Job.CLUB));
				} else {
					choice.push(`<span class="job change">决定做一名公职人员</span> so ${he} can hit on hot girls.`);
					choice.push(assignJob(slave, Job.PUBLIC));
				}
				slave.sexAmount = 10;
			} else if (slave.attrXY > 85) {
				if (V.universalRulesAssignsSelfFacility === 1 && V.club > clubL) {
					choice.push(`<span class="job change">decides to work in ${V.clubName}</span> so ${he} can hit on cute boys.`);
					choice.push(assignJob(slave, Job.CLUB));
				} else {
					choice.push(`<span class="job change">决定做一名公职人员</span> so ${he} can hit on cute boys.`);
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
					choice.push(`is a pure and faithful slave, <span class="job change">so ${he} sells ${his} body in the holy brothel.</span>`);
					choice.push(assignJob(slave, Job.BROTHEL));
				} else {
					choice.push(`is a pure and faithful slave, <span class="job change">so ${he} sells ${his} body as a holy prostitute.</span>`);
					choice.push(assignJob(slave, Job.WHORE));
				}
				slave.sexAmount = 10;
			} else if (arcology.FSEgyptianRevivalist > 0) {
				if (V.universalRulesAssignsSelfFacility === 1 && V.masterSuite > masterSL) {
					choice.push(`is a devoted slave, <span class="job change">so ${he} immediately joins your harem.</span>`);
					choice.push(assignJob(slave, Job.MASTERSUITE));
				} else {
					choice.push(`is a devoted slave, <span class="job change">so ${he} immediately joins your harem.</span>`);
					choice.push(assignJob(slave, Job.FUCKTOY));
				}
			} else if (arcology.FSRomanRevivalist > 0) {
				if (V.universalRulesAssignsSelfFacility === 1 && V.brothel > brothelL) {
					choice.push(`is a devoted slave, so ${he} <span class="job change">decides ${he} 能通过售卖来为国库筹款，从而最好地为国家服务 ${his} body in ${V.brothelName}.</span>`);
					choice.push(assignJob(slave, Job.BROTHEL));
				} else {
					choice.push(`is a devoted slave, so ${he} <span class="job change">decides ${he} 能通过售卖来为国库筹款，从而最好地为国家服务 ${his} body as a prostitute.</span>`);
					choice.push(assignJob(slave, Job.WHORE));
				}
				slave.sexAmount = 10;
			} else if (arcology.FSAztecRevivalist > 0) {
				if (V.universalRulesAssignsSelfFacility === 1 && V.brothel > brothelL) {
					choice.push(`is a devoted slave, so ${he} <span class="job change">decides ${he} 在生育神庙服务，最能报效帝国。</span>`);
					choice.push(assignJob(slave, Job.BROTHEL));
				} else {
					choice.push(`is a devoted slave, so ${he} <span class="job change">decides ${he} 能通过奉献来最好地报效帝国 ${himself} to the public.</span>`);
					choice.push(assignJob(slave, Job.PUBLIC));
				}
				slave.sexAmount = 10;
			} else if (arcology.FSPaternalist > 0) {
				if (V.universalRulesAssignsSelfFacility === 1 && V.brothel > brothelL) {
					choice.push(`<span class="job change">decides to work in ${V.brothelName},</span> 在这个开明的生态建筑中，一个奴隶能拥有的体面职位。`);
					choice.push(assignJob(slave, Job.BROTHEL));
				} else {
					choice.push(`<span class="job change">decides to be a whore,</span> 在这个开明的生态建筑中，一个奴隶能拥有的体面职位。`);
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
						choice.push(`<span class="job change">decides to prostitute ${himself}</span> 以帮助筹集资金，让更多女孩正常泌乳。`);
						choice.push(assignJob(slave, Job.WHORE));
					}
					slave.sexAmount = 10;
				}
			} else if (arcology.FSHedonisticDecadence > 0) {
				if (V.universalRulesAssignsSelfFacility === 1 && V.spa > spaL && (slave.trust < 60 || slave.devotion <= 60)) {
					choice.push(`could use a break, so ${he} <span class="job change">前往水疗池泡一泡。</span>`);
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
						choice.push(`<span class="job change">decides to whore,</span> since ${he} thinks ${himself} 做个妓女也比做公共荡妇强。`);
						choice.push(assignJob(slave, Job.WHORE));
					}
					slave.sexAmount = 10;
				} else if (slave.skill.entertainment > slave.skill.whoring) {
					if (V.universalRulesAssignsSelfFacility === 1 && V.club > clubL) {
						choice.push(`<span class="job change">decides to be a club ${girl},</span> since ${he} thinks ${himself} 做公共荡妇也比做妓女强。`);
						choice.push(assignJob(slave, Job.CLUB));
					} else {
						choice.push(`<span class="job change">decides to serve the public,</span> since ${he} thinks ${himself} 做公共荡妇也比做妓女强。`);
						choice.push(assignJob(slave, Job.PUBLIC));
					}
					slave.sexAmount = 10;
				} else {
					if (V.universalRulesAssignsSelfFacility === 1 && V.brothel > brothelL) {
						choice.push(`<span class="job change">decides to join ${his} sisters and work in ${V.brothelName}.</span>`);
						choice.push(assignJob(slave, Job.BROTHEL));
					} else {
						choice.push(`<span class="job change">decides to prostitute ${himself}</span> to help you upgrade ${arcology.name} and improve everyone's life.`);
						choice.push(assignJob(slave, Job.WHORE));
					}
					slave.sexAmount = 10;
				}
			}
		} else {
			if (V.universalRulesAssignsSelfFacility === 1 && V.club > clubL) {
				choice.push(`<span class="job change">decides to be a club ${girl},</span> 毕竟参加派对总比闲坐着想不出该做什么工作强。`);
				choice.push(assignJob(slave, Job.CLUB));
				slave.sexAmount = 10;
			} else if (canWalk(slave) && canSee(slave)) {
				choice.push(`<span class="job change">decides to tidy up the penthouse</span> a little while ${he} thinks.`);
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
