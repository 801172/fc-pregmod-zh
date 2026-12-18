/** Apply non-assignment release rules to a slave to determine need, fetish discovery, etc.
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.SlaveAssignment.nonAssignmentRelease = function(slave) {
	/** @type {Array<string|DocumentFragment>} */
	let r = [];
	const release = slave.rules.release;
	const {he, his, him, himself} = getPronouns(slave);
	const startNeed = slave.need;

	const subSlaves = App.EndWeek.saVars.subSlaveMap.get(slave.ID);
	if (subSlaves && subSlaves.length > 0 && isSlaveAvailable(slave)) { // Check if slave is actually available.
		// if a slave has been assigned a specific personal subslave, or several, go to them first for relief
		// there is no check for release rules in this case...permission is implicit in the assignment (saServeYourOtherSlaves also does not check)
		const whom = subSlaves.length > 1 ? "several slaves" : getSlave(subSlaves[0]).slaveName;
		r.push(`<span class="devotion inc">很高兴</span>你把${whom}分配给${him}供${his}个人使用，并且<span class="trust inc">享受</span>被服侍的感觉。`);
		// note rapid trust increase...power is dangerous if the target isn't devoted yet!
		if (subSlaves.length > 1) {
			slave.devotion += 2;
			slave.trust += 6;
		} else {
			slave.devotion += 1;
			slave.trust += 4;
		}
		// no fetish effects/discovery here...saServeYourOtherSlaves' subLife will take care of that
		slave.need = 0;
	} else if (!onBedRest(V.PC, true) && ["ravish", "ravished"].includes(getPersonalAttentionType(slave.ID))) {
		r.push(`被你个人的关注完全满足，对寻求额外的性刺激没什么兴趣。`);
		slave.need = 0;
	} else if (!App.Utils.hasNonassignmentSex(slave) && release.masturbation === 0) {
		if (release.master === 1) {
			const toYou = assignmentVisible(slave) ? `to you` : `up to the penthouse`;
			if (slave.devotion <= 20 && slave.trust >= -20) {
				if ([Job.HOUSE, Job.QUARTER].includes(slave.assignment)) {
					r.push(`拒绝将${himself}献给你`);
				} else {
					r.push(`拒绝来到${toYou}`);
				}
				r.push(`for sexual release,`);
				if (slave.assignment === Job.SPA) {
					r.push(`或者与您共浴，`);
				}
				r.push(`并因非法自慰而被<span class="trust dec">严厉惩罚</span>。`);
				slave.trust -= 2;
			} else if (slave.devotion <= 50) {
				if (slave.devotion <= 20) {
					if ([Job.HOUSE, Job.QUARTER].includes(slave.assignment)) {
						r.push(`偶尔会来你的办公室，把 ${himself} 献给你。`);
					} else {
						r.push(`偶尔会${toYou}来乞求性释放。`);
					}
				} else {
					if ([Job.HOUSE, Job.QUARTER].includes(slave.assignment)) {
						r.push(`不介意顺路来你的办公室`);
					} else {
						r.push(`不介意不得不来${toYou}`);
					}
					r.push(`乞求性的释放。`);
				}
				r.push(App.EndWeek.Rules.playerEnergy(slave));
			} else { /* slave.devotion > 50 */
				if ([Job.HOUSE, Job.QUARTER].includes(slave.assignment)) {
					r.push(`自愿来到你的办公室并`);
				} else if (!assignmentVisible(slave)) {
					r.push(`自愿来到顶层公寓并`);
				}
				r.push(`乞求你${App.EndWeek.Rules.playerFetishPlay(slave)}`);
				if (App.Data.misc.facilityHeads.includes(slave.assignment)) {
					if (slave.assignment === Job.TEACHER) {
						r.push(`在${his}班级面前`);
					}
					r.push(`每当${he}与你相遇时。`);
				} else if (slave.assignment === Job.SPA) {
					r.push(`每当冲动袭来时。`);
				} else {
					r.push(`${he} 抓住的每一个机会。`);
				}
				r.push(App.EndWeek.Rules.playerEnergy(slave));
			}
			r.push(App.EndWeek.Rules.playerDiscoversFetish(slave));
			r.push(App.EndWeek.Rules.playerDrugEffects(slave));
		} else { /* release.master === 0 */
			r.push(App.EndWeek.Rules.noRelease(slave));
			r.push(App.EndWeek.Rules.noReleaseDrugEffects(slave));
		}
	} else if (!App.Utils.hasNonassignmentSex(slave) && release.masturbation === 1) {
		if (slave.sexualFlaw === SexualFlaw.ATTENTION && [Job.WHORE, Job.BROTHEL, Job.CLUB, Job.PUBLIC].includes(slave.assignment)) {
			r.push(`<span class="devotion inc">喜欢被允许自慰，</span>尤其是因为`);
			if ([Job.WHORE, Job.BROTHEL].includes(slave.assignment)) {
				r.push(`常常让兴奋的客户感到愉悦。`);
			} else if (slave.assignment === Job.CLUB) {
				r.push(`经常上台供${V.clubName}取乐。`);
			} else { // slave.assignment === Job.PUBLIC
				r.push(`常常在公共场合，供市民和路人取乐。`);
			}
			slave.devotion += 1;
			slave.need = 0;
		} else if (slave.devotion <= 20 && slave.trust >= -20) {
			r.push(`在 ${his} 被允许自慰而不是被迫乞求性行为中找到安慰，`);
			if ([Job.PUBLIC, Job.CLUB].includes(slave.assignment)) {
				r.push(`不过被迫在市民围观的桌子上做这件事，让 ${him} 无法自满；你永远不知道他们什么时候会想要更多。`);
			} else if ([Job.BROTHEL, Job.WHORE].includes(slave.assignment)) {
				r.push(`虽然不得不在一位兴奋的客户面前进行，这让${him}无法变得自满；你永远不知道他们什么时候会想要更多。`);
			} else {
				r.push(`<span class="trust inc">减轻了${his}的恐惧</span>，对你。`);
				slave.trust += 2;
			}
			slave.need = 0;
		} else if (slave.devotion <= 20) {
			r.push(`享受被允许自慰，而不是与其他奴隶交换性交易，`);
			if ([Job.PUBLIC, Job.CLUB].includes(slave.assignment)) {
				r.push(`尽管被迫在围满市民的桌子上做这件事<span class="trust dec">令${him}恐惧；</span>你永远不知道他们什么时候会想要更多。`);
				slave.trust -= 1;
			} else if ([Job.BROTHEL, Job.WHORE].includes(slave.assignment)) {
				r.push(`虽然不得不在一位兴奋的客户面前做这件事 <span class="trust dec">会吓到 ${him};</span> 你永远不知道他们什么时候会想要更多。`);
				slave.trust -= 1;
			} else {
				r.push(`<span class="trust inc">略微减轻了${his}对你的恐惧</span>，但<span class="devotion dec">让${him}仍能掌控${him}的性欲</span>。`);
				slave.trust += 1;
				slave.devotion -= 1;
			}
			slave.need = 0;
		} else if (slave.devotion <= 50) {
			r.push(`接受只能通过自慰来缓解 ${himself} 的需求。`);
			slave.need = 0;
		} else if (slave.devotion < 80) {
			r.push(`对${he}仅限于${his}有些失望`);
			if (!hasAnyArms(slave)) {
				r.push(`imagination`);
			} else if (!hasBothArms(slave)) {
				r.push(`hand`);
			} else {
				r.push(`hands`);
			}
			r.push(`还有玩具，但<span class="trust inc">相信你知道什么对${him}最好。</span>`);
			slave.trust += 1;
			slave.need = 0;
		} else {
			r.push(`<span class="trust inc">信任你的判断</span>，认为只有${he}真正懂得如何取悦`);
			if (release.master === 0) {
				r.push(`${himself}，尽管${he} <span class="devotion dec">常常纳闷你为什么不`);
				if (slave.assignment === Job.TEACHER) {
					r.push(`杀一儆百`);
				} else {
					r.push(`use`);
				}
				r.push(`${him}.</span>`);
				slave.devotion -= 2;
			} else {
				r.push(`${himself}.`);
			}
			slave.trust += 1;
			slave.need = 0;
		}
		if (slave.devotion > 20) {
			r.push(`当${he}玩弄${himself}时，${he}`);
			r.push(App.EndWeek.Rules.masturbationFetishPlay(slave));
			r.push(App.EndWeek.Rules.masturbationDiscoversFetish(slave));
		}
		r.push(App.EndWeek.Rules.masturbationDrugEffects(slave));
	} else { /* hasNonassignmentSex is true */
		const whom = (release.slaves === 1) ? "other slaves" : `${his} family`;
		if (!App.Utils.hasFamilySex(slave) && release.slaves === 0) {
			/* no family and no other slaves, so release comes from her partner */
			r.push(`finds frequent sexual release with ${his} ${relationshipTerm(slave)} <span class="relationship">${getSlave(slave.relationshipTarget).slaveName}</span> which ${he} is <span class="trust inc">thankful for.</span>`);
			r.push(App.EndWeek.Rules.partnerDrugEffects(slave));
			slave.trust++;
			slave.need -= 20; /* TODO: probably should be based on BOTH slaves' need, leaving the less needy partner slightly frustrated */
		} else if (slave.assignment === Job.WARDEN) {
			/* Wardeness ignores consent, rapes prisoners at will */
			r.push(`选择<span class="trust inc">利用囚犯</span>来`);
			r.push(App.EndWeek.Rules.rapeFetish(slave));
			r.push(App.EndWeek.Rules.rapeDiscoversFetish(slave));
			r.push(App.EndWeek.Rules.permissiveDrugEffects(slave));
			slave.trust += 1;
			slave.need = 0;
		} else if (V.universalRulesConsent === 0) { /* rape is authorized */
			if (slave.devotion <= 20 && slave.trust >= -20) {
				if (release.masturbation === 1) {
					r.push(`每当 ${he} 能找到一个私密的时刻来处理食物引发的欲望时就会自慰，<span class="trust inc">略微减少 ${his} 对你的恐惧</span>。`);
					slave.trust += 1;
					slave.need = 0;
				} else {
					r.push(`拒绝用${whom}来获得快感，而且`);
					if ([Job.CLUB, Job.PUBLIC].includes(slave.assignment)) {
						r.push(`被迫与市民及其游荡的手 <span class="trust dec">作为惩罚</span>`);
					} else if ([Job.WHORE, Job.BROTHEL].includes(slave.assignment)) {
						r.push(`被迫接受额外的客户<span class="trust dec">作为惩罚</span>`);
					} else {
						r.push(`<span class="trust dec">严厉惩罚</span>`);
					}
					r.push(`for illicit masturbation.`);
					slave.trust -= 2;
					slave.need -= 10;
				}
			} else if (slave.devotion <= 20) {
				let jobOption = ``;
				if (release.masturbation === 1) {
					if ([Job.CLUB, Job.PUBLIC].includes(slave.assignment)) {
						jobOption = ` 或向顾客提供 ${himself}`;
					} else if ([Job.BROTHEL, Job.WHORE].includes(slave.assignment)) {
						jobOption = ` 或提供免费样品`;
					}
					r.push(`宁愿自慰也不向${whom}${jobOption}索求性爱，<span class="trust inc">略微减轻了${his}对你的恐惧</span>。`);
					slave.trust += 1;
					slave.need = 0;
				} else {
					if ([Job.CLUB, Job.PUBLIC].includes(slave.assignment)) {
						jobOption = ` 或向顾客提供 ${himself}`;
					} else if ([Job.BROTHEL, Job.WHORE].includes(slave.assignment)) {
						jobOption = ` 或尝试吸引更多客户`;
					}
					r.push(`在食物诱发的冲动驱使下，被迫向${whom}${jobOption}索求性，<span class="devotion inc">因此憎恨${himself}</span>。`);
					slave.devotion += 1;
					slave.need *= 0.5;
				}
			} else if (slave.devotion <= 50) {
				r.push(`<span class="devotion inc">接受需要</span>去`);
				r.push(App.EndWeek.Rules.rapeFetish(slave));
				r.push(App.EndWeek.Rules.rapeDiscoversFetish(slave));
				slave.devotion += 1;
				slave.need = 0;
			} else {
				r.push(`高兴地<span class="trust inc">利用${himself}</span>你的许可来`);
				r.push(App.EndWeek.Rules.rapeFetish(slave));
				r.push(App.EndWeek.Rules.rapeDiscoversFetish(slave));
				slave.trust += 1;
				slave.need = 0;
			}
		} else { /* consent is required */
			let jobOption = ``;
			if (release.masturbation === 1) {
				if ([Job.CLUB, Job.PUBLIC].includes(slave.assignment)) {
					jobOption = ` 或向顾客提供 ${himself}`;
				} else if ([Job.BROTHEL, Job.WHORE].includes(slave.assignment)) {
					jobOption = ` 或提供免费样品`;
				}
			} else {
				if ([Job.CLUB, Job.PUBLIC].includes(slave.assignment)) {
					jobOption = ` 或尝试勾引多情的市民`;
				} else if ([Job.BROTHEL, Job.WHORE].includes(slave.assignment)) {
					jobOption = ` 或尝试吸引更多客户`;
				}
			}
			if (slave.devotion <= 20 && slave.trust >= -20) {
				if (release.masturbation === 1) {
					r.push(`宁愿自慰也不愿向${whom}求欢${jobOption}，<span class="trust inc">略微降低${his}对你的恐惧</span>。`);
					slave.trust += 1;
					slave.need = 0;
				} else {
					r.push(`拒绝向${whom}要求性行为${jobOption}，并因非法自慰而受到<span class="trust dec">严厉惩罚</span>。`);
					slave.trust -= 2;
					slave.need -= 10;
				}
			} else if (slave.devotion <= 20) {
				if (release.masturbation === 1) {
					r.push(`宁愿自慰也不愿与${whom}${jobOption}进行性交易，<span class="trust inc">略微降低${his}对你的恐惧</span>。`);
					slave.trust += 1;
					slave.need = 0;
				} else {
					r.push(`在食物诱发的冲动驱使下，被迫向${whom}${jobOption}索求性，<span class="devotion inc">因此憎恨${himself}</span>。`);
					slave.devotion += 1;
					slave.need *= 0.5;
				}
			} else if (slave.devotion <= 50) {
				r.push(`<span class="devotion inc">接受不得不向</span> ${whom} 求欢，`);
				r.push(App.EndWeek.Rules.consentFetish(slave));
				r.push(App.EndWeek.Rules.consentDiscoversFetish(slave));
				slave.devotion += 1;
				slave.need = 0;
			} else {
				r.push(`<span class="trust inc">依赖</span>${whom}来获得彼此满足，`);
				r.push(App.EndWeek.Rules.consentFetish(slave));
				r.push(App.EndWeek.Rules.consentDiscoversFetish(slave));
				slave.trust += 1;
				slave.need = 0;
			}
		} /* closes universalRulesConsent */
		r.push(App.EndWeek.Rules.permissiveDrugEffects(slave));
	} /* closes releaseRules not restrictive */

	if (V.debugMode) {
		r.push(`（NC：${App.EndWeek.saVars.needCapPerSlave[slave.ID]}，需要：${startNeed}，剩余：${slave.need}）`);
	}

	const frag = document.createDocumentFragment();
	$(frag).append(...App.Events.spaceSentences(r));
	return frag;
};
