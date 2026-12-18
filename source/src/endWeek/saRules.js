/**
 *
 * @param {FC.ReportSlave} slave
 * @returns {DocumentFragment}
 */
App.SlaveAssignment.rules = function(slave) {
	const el = new DocumentFragment();
	const L = App.Utils.countFacilityWorkers();
	const release = slave.rules.release;
	let r = [];
	let fcs = App.Entity.facilities;

	if (slave.fuckdoll === 0) {
		const {
			He, His,
			he, his, him, himself, girl, wife
		} = getPronouns(slave);
		const hands = (hasBothArms(slave)) ? `hands` : `hand`;
		let milkResult;
		// Servant need reduction
		const servant = getSlave(App.EndWeek.saVars.slaveToMaidAssignments[slave.ID] ?? 0);
		if (servant && App.Facilities.ServantsQuarters.willServiceSlave(servant, slave)) {
			const workload = App.EndWeek.saVars.maidToSlaveAssignments[servant.ID]?.length ?? 1; // Shouldn't be missing, but just in case, 1 to prevent divide by 0 error below.
			const slots = houseServantEffectiveness(servant);
			if (workload <= slots * 2) {
			// Based on how busy servant is. Devotion influences their cap for having free time; a devoted slave that isn't too busy will spend extra time servicing.
				const workloadMultiplier = Math.min((slots / workload), 1 + (slave.devotion / 500));
				// Bonus or malice based on skill, health, and how busy servant is.
				slave.need -= Math.trunc(((hasAnyArms(slave) ? 5 : 3) + (servant.skill.oral / 30)) * healthPenalty(servant) * workloadMultiplier);
			}
		}
		r.push(`${He}`);
		if (slave.fetish === Fetish.MINDBROKEN) {
			r.push(`精神已经崩溃，所以任何规则都形同虚设。`);
		} else {
			const weeksAssistantObservingSlave = V.week - Math.max(0, slave.weekAcquired);
			const assistantHasSeenSexuality = weeksAssistantObservingSlave > 4 && slave.energy > 20;
			switch (slave.assignment) {
				case Job.ARCADE:
					if (slave.devotion < -50) {
						r.push(`很不高兴，以至于${he}没什么兴趣达到高潮，只不过${he}没得选。`);
						slave.need = 0;
					} else if (slave.energy <= 20) {
						r.push(`性冷淡，对获得高潮没什么兴趣——不过${he}也由不得自己。`);
						slave.need = 0;
					} else if (slave.need < App.EndWeek.saVars.needCapPerSlave[slave.ID] * 0.5) {
						if (slave.devotion <= 20) {
							r.push(`尽管 ${his} 不情愿，但 <span class="hotpink"> 仍然在工作中达到高潮，逐渐让 ${him} 习惯成为被操的对象。</span>`);
							slave.devotion += 1;
							if (slave.trust >= -20 && slave.devotion <= 20) {
								r.push(`${He}因高潮而憎恨${himself}，也知道食物中的温和催情剂正迫使${his}产生性兴奋，<span class="gold">令${him}恐惧。</span>`);
								slave.trust -= 1;
							}
						} else if (App.Utils.hasNonassignmentSex(slave)) {
							r.push(`在工作时和 ${his} 休息时间都能达到高潮。`);
						} else if (release.masturbation === 0) {
							r.push(`会在工作时性奋，所以无法触碰 ${himself} 不会让 ${him} 困扰。`);
						} else {
							r.push(`会在工作中高潮，因此无法满足${his}的欲望并不会严重影响${him}。`);
						}
						slave.need -= 20;
					} else {
						r.push(`不够受欢迎的洞无法满足${his}的性欲，让${him}<span class="gold">难耐地发情</span>，尽管有${his}的条件。`);
						slave.trust -= 3;
					}
					if (slave.attrKnown === 0) {
						if (assistantHasSeenSexuality) {
							slave.attrKnown = 1;
							r.push(`${capFirstChar(V.assistant.name)}一直在观察${him}，随着${his}的身体逐渐适应。看来${he}是`);
							r.push(App.EndWeek.Rules.attractionDiscovery(slave));
						}
					}
					break;
				case Job.MADAM:
					slave.need -= (App.Entity.facilities.brothel.employeesIDs().size * 10);
					if (slave.energy <= 20) {
						r.push(`性冷淡，对达到高潮没什么兴趣${(App.Utils.releaseRestricted(slave)) ? `, making the rule restricting ${his} sexual outlets superfluous` : ``}.`);
						slave.need = 0;
					} else if (slave.need < App.EndWeek.saVars.needCapPerSlave[slave.ID] * 0.5) {
						if (App.Utils.hasNonassignmentSex(slave)) {
							r.push(`在工作时和 ${his} 休息时间都能达到高潮。`);
						} else if (release.masturbation === 0) {
							r.push(`会在工作时性奋，所以无法触碰 ${himself} 不会让 ${him} 困扰。`);
						} else {
							r.push(`会在工作中高潮，因此无法满足${his}的欲望并不会严重影响${him}。`);
						}
						slave.need -= 20;
					} else {
						r.push(App.SlaveAssignment.nonAssignmentRelease(slave));
					}

					r.push(`${He}<span class="hotpink">非常高兴</span>，${his}在${V.brothelName}里的私人房间正合心意；并且<span class="mediumaquamarine">更信任</span>你一点，因为你让${him}负责管理它。这也有助于抵消${his}职位令人疲惫的特性。`);
					slave.devotion += 1;
					slave.trust += 1;

					if (slave.slaveUsedRest) {
						r.push(`${He}获准每周短暂休息，以帮助缓解${his}不断累积的疲惫，不过这确实限制了${his}的非必要活动。`);
					}

					r.push(App.EndWeek.Rules.consentRules(slave));

					if (slave.attrKnown === 0) {
						if (assistantHasSeenSexuality) {
							slave.attrKnown = 1;
							r.push(`${capFirstChar(V.assistant.name)}一直在监视${him}，在${he}接待客户时分析${his}的品味。看来${he}是`);
							r.push(App.EndWeek.Rules.attractionDiscovery(slave));
						}
					}

					if (slave.rules.lactation === "induce") {
						r.push(`每当${he}从${his}的职责中抽出空闲时间，${he}就会利用这段时间按摩${his}的乳房，并揉弄${his}的乳头。`);
						r.push(induceLactation(slave, 2));
						if (slave.lactation === 1) {
							slave.rules.lactation = "maintain";
						}
					} else if (slave.rules.lactation === "maintain") {
						if (V.servantMilkers === 1) {
							milkResult = App.SlaveAssignment.getMilked(slave, 0.25);
							r.push(`${His} 的职责让 ${him} 忙个不停，但 ${he}`);
							if (slave.fetish === Fetish.BOOBS) {
								r.push(`eagerly`);
							}
							r.push(`只要${he}一有机会就会使用顶层公寓的挤奶器，一周产出${milkResult.milk}升乳汁，出售后获得<span class="yellowgreen">${cashFormat(milkResult.milkSale)}.</span>`);
						} else {
							r.push(`每当${he}从${his}的职责中抽出空闲时间，${he}就会花时间把${his}的乳房彻底挤一遍，以保持${his}的泌乳旺盛，为你所用。`);
							slave.lactationDuration = 2;
							slave.boobs -= slave.boobsMilk;
							slave.boobsMilk = 0;
						}
					}

					r.push(App.SlaveAssignment.rewardAndPunishment(slave));
					break;
				case Job.BROTHEL:
					if (slave.devotion < -50) {
						r.push(`很不开心，${he}对高潮没什么兴趣，不过${his}的客人也不在乎。`);
						slave.need = 0;
					} else if (slave.energy <= 20) {
						r.push(`性冷淡，对高潮没什么兴趣，不过${his}的客人也不在乎。`);
						slave.need = 0;
					} else if (slave.need < App.EndWeek.saVars.needCapPerSlave[slave.ID] * 0.5) {
						if (slave.devotion <= 20) {
							r.push(`尽管${his}不情愿，${him}还是在工作时高潮了，<span class="hotpink">使${him}习惯于性奴役。</span>`);
							slave.devotion += 1;
							if (slave.trust >= -20 && slave.devotion <= 20) {
								r.push(`${He}因高潮而憎恨${himself}，也知道食物中的温和催情剂正迫使${his}产生性兴奋，<span class="gold">令${him}恐惧。</span>`);
								slave.trust -= 1;
							}
						} else if (App.Utils.hasNonassignmentSex(slave)) {
							r.push(`在工作时和 ${his} 休息时间都能达到高潮。`);
						} else if (release.masturbation === 0) {
							r.push(`会在工作时性奋，所以无法触碰 ${himself} 不会让 ${him} 困扰。`);
						} else {
							r.push(`会在工作中高潮，因此无法满足${his}的欲望并不会严重影响${him}。`);
						}
						slave.need -= 20;
					} else {
						r.push(App.SlaveAssignment.nonAssignmentRelease(slave));
					}

					r.push(App.EndWeek.Rules.speechRules(slave));

					if (slave.devotion <= 20) {
						switch (V.brothelDecoration) {
							case "Degradationist":
							case "standard":
								r.push(`${V.brothelName}的简朴生活条件<span class="hotpink">让${him}习惯</span>日常作息`);
								if (slave.trust > 20) {
									r.push(`奴隶制，以及 <span class="gold">让 ${him} 时刻意识到 ${his} 卑微的地位。</span>`);
									slave.trust -= 1;
								} else {
									r.push(`slavery.`);
								}
								slave.devotion += 1;
								break;
							case "Chattel Religionist":
								r.push(`${V.brothelName}开放而舒适的环境，<span class="hotpink">让${him}逐渐</span>习惯了奴隶生活的日常。`);
								slave.devotion += 1;
								break;
							default:
								r.push(`${He}给${himself}弄到一间只属于${himself}的小房间，好让${him}觉得自己能够自立；本来确实能这样，要不是${he}在里面接待过所有那些客人后，房间散发着性事和羞耻的恶臭。`);
						}
					} else {
						switch (V.brothelDecoration) {
							case "Degradationist":
							case "standard":
								if (slave.trust > 40) {
									r.push(`${V.brothelName}的简朴居住条件<span class="gold">提醒${him}，不要过于安逸</span>而安于${his}的生活。`);
									slave.trust -= 2;
								} else if (slave.trust > 10) {
									r.push(`${V.brothelName} 简朴的生活条件<span class="gold">让 ${him} 清楚地意识到${his}的处境。</span>`);
									slave.trust -= 1;
								} else {
									r.push(`${He}习惯了简朴的生活条件，所以${he}并不介意${V.brothelName}的。`);
								}
								break;
							case "Chattel Religionist":
								r.push(`${V.brothelName}的奴隶宿舍环境开放而舒适，即使${he}必须和其他妓女一起分享，也让人在一天的公开性交后感到非常放松。`);
								break;
							default:
								r.push(`${He} 喜欢 ${his} 在 ${V.brothelName} 中的小空间，即使`);
								if (canSmell(slave)) {
									r.push(`it smells of sex`);
								} else {
									r.push(`充满了性爱的热度`);
								}
								r.push(`在它里面玩了一整天之后。`);
						}
					}
					if (slave.rules.living === "luxurious") {
						r.push(`每次${he}入睡时，它们都会提供<span class="health inc">令人满足的休息</span>。`);
					} else if (slave.rules.living === "spare") {
						if (slave.devotion > 20 && slave.trust <= 10) {
							r.push(`然而，它们并不能提供多少休息。`);
						} else {
							r.push(`它们几乎不能提供什么休息。`);
						}
					} else {
						r.push(`They provide`);
						if (slave.devotion > 20) {
							r.push(`<span class="health inc">充足的休息</span>对于一个懂得管理${his}时间的${girl}来说。`);
						} else {
							r.push(`<span class="health inc">充足的休息，</span>但对缺乏时间管理的奴隶来说还不够。`);
						}
					}

					if (slave.rules.rest === "mandatory") {
						if (slave.devotion <= 20) {
							r.push(`每周获得一天休息会<span class="mediumaquamarine">培养出自由感</span>，这是奴隶不该有的。`);
							slave.trust += 3;
						} else {
							r.push(`${He} 感激每周能有一天的休息，并视之为 ${he} 拥有一位<span class="mediumaquamarine">体贴的${getWrittenTitle(slave)}的迹象。</span>`);
							slave.trust += 1;
						}
					} else if (slave.slaveUsedRest) {
						if (slave.rules.rest === "permissive") {
							if (slave.devotion <= 20) {
								r.push(`${He}'s permitted to rest whenever ${he} feels even the slightest bit tired; <span class="mediumaquamarine">a privilege not lost on ${him}.</span>`);
								slave.trust += 2;
							} else {
								r.push(`${He} <span class="hotpink">喜欢</span>你<span class="mediumaquamarine">足够关心</span>，让 ${him} 在 ${he} 累了的时候休息。`);
								slave.devotion += 1;
								slave.trust += 1;
							}
						} else if (slave.rules.rest === "restrictive") {
							if (slave.devotion <= -20) {
								r.push(`${He}'允许在疲劳出现时休息，但不足以消除疲劳 ${his} tiredness; ${he} feels this <span class="gold">deprivation</span> is intentional.`);
								slave.trust -= 1;
							} else if (slave.devotion <= 20) {
								r.push(`允许 ${He} 在疲惫时休息，而 <span class="hotpink">明白</span>这与其说是为了 ${his} 的福祉，不如说是为了防止 ${him} 变得低效。`);
								slave.devotion += 1;
							} else {
								r.push(`${He}被允许在感到疲劳时休息，并且<span class="mediumaquamarine">感激</span>你允许${him}享有这一特权，以便${he}能更好地为你服务。`);
								slave.trust += 1;
							}
						} else if (slave.rules.rest === "cruel") {
							if (slave.devotion <= -20) {
								r.push(`${He} <span class="gold">害怕</span>，认为${he}能得到任何休息时间的唯一原因，只是为了延长你对${him}的折磨。`);
								slave.trust -= 3;
							} else if (slave.devotion <= 20) {
								r.push(`你让${him}累到筋疲力尽，只在${him}濒临崩溃时才允许${him}休息。${He} <span class="gold">担心</span>这种<span class="mediumorchid">残酷</span>只是开始。`);
								slave.trust -= 3;
								slave.devotion -= 3;
							} else {
								r.push(`只有在濒临崩溃时才被允许休息，这<span class="mediumorchid">动摇了${his}对你的信念</span>些许。`);
								slave.devotion -= 2;
							}
						}
					}

					r.push(App.EndWeek.Rules.consentRules(slave));

					if (slave.attrKnown === 0) {
						if (assistantHasSeenSexuality) {
							slave.attrKnown = 1;
							r.push(`${capFirstChar(V.assistant.name)}一直在监视${him}作为${he}接待顾客，分析${his}的性取向。看来${he}是`);
							r.push(App.EndWeek.Rules.attractionDiscovery(slave));
						}
					}

					if (slave.rules.lactation === "induce") {
						r.push(`鼓励顾客努力工作 ${his}的乳房和乳头以诱导泌乳；谁能让 ${him}开始滴奶，谁就能赢得一周的免费饮品。`);
						r.push(induceLactation(slave, 4));
						if (slave.lactation === 1) {
							slave.rules.lactation = "maintain";
						}
					} else if (slave.rules.lactation === "maintain") {
						if (slave.devotion > 20) {
							if (slave.fetish === Fetish.BOOBS) {
								r.push(`不清楚${he}是否在与你进行性行为时使用了${his}的乳汁乳房，还是用于${himself}；无论如何，${his}的泌乳不会停止。`);
							} else {
								r.push(`${He} 高兴地在性生活中使用 ${his} 白皙的乳房，以持续为你哺乳。`);
							}
						} else if (slave.devotion >= -20) {
							if (slave.fetish === Fetish.BOOBS) {
								r.push(`${He} 不需要被命令在性行为中使用 ${his} 的乳白色乳房，因为 ${he} 非常喜欢它们。`);
							} else {
								r.push(`${He} 被要求在性行为中使用 ${his} 的乳汁乳房，以保持 ${his} 的泌乳强劲。`);
							}
						} else {
							r.push(`鼓励顾客骚扰${his}的乳房以保持${him}持续泌乳。`);
						}
						slave.lactationDuration = 2;
						slave.boobs -= slave.boobsMilk;
						slave.boobsMilk = 0;
					}

					r.push(App.SlaveAssignment.rewardAndPunishment(slave));
					break;
				case Job.DJ:
					if (slave.energy <= 20) {
						r.push(`性冷淡，对达到高潮没什么兴趣${(App.Utils.releaseRestricted(slave)) ? `, making the rule restricting ${his} sexual outlets superfluous` : ``}.`);
						slave.need = 0;
					} else if (slave.need < App.EndWeek.saVars.needCapPerSlave[slave.ID] * 0.5) {
						if (App.Utils.hasNonassignmentSex(slave)) {
							r.push(`在工作时和 ${his} 休息时间都能达到高潮。`);
						} else if (release.masturbation === 0) {
							r.push(`会在工作时性奋，所以无法触碰 ${himself} 不会让 ${him} 困扰。`);
						} else {
							r.push(`会在工作中高潮，因此无法满足${his}的欲望并不会严重影响${him}。`);
						}
						slave.need -= 20;
					} else {
						r.push(App.SlaveAssignment.nonAssignmentRelease(slave));
					}

					r.push(`${He}对${his}在${V.clubName}后面的私人房间<span class="hotpink">非常满意</span>，并且<span class="mediumaquamarine">更加信任</span>你，因为你信任${his}的能力。这有助于缓解${his}职位带来的疲惫，并给${him}一个在一天结束时让${himself}静下心来的地方。`);
					slave.devotion += 1;
					slave.trust += 1;

					if (slave.slaveUsedRest) {
						r.push(`${He}获准每周短暂休息，以帮助缓解${his}不断累积的疲惫，不过这确实限制了${his}的非必要活动。`);
					}

					r.push(App.EndWeek.Rules.consentRules(slave));

					if (slave.attrKnown === 0) {
						if (assistantHasSeenSexuality) {
							slave.attrKnown = 1;
							r.push(`${capFirstChar(V.assistant.name)}一直在观察${him}，因为${he}在人群中招揽客人，分析${his}的性喜好。看来${he}是`);
							r.push(App.EndWeek.Rules.attractionDiscovery(slave));
						}
					}

					if (slave.rules.lactation === "induce") {
						r.push(`每当${he}在${his}的演出间隙找到空闲时间时，${he}都会利用那段时间按摩${his}的乳房并揉弄${his}的乳头。`);
						r.push(induceLactation(slave, 2));
						if (slave.lactation === 1) {
							slave.rules.lactation = "maintain";
						}
					} else if (slave.rules.lactation === "maintain") {
						if (V.servantMilkers === 1) {
							milkResult = App.SlaveAssignment.getMilked(slave, 0.25);
							r.push(`${His} 的职责让 ${him} 忙个不停，但 ${he}`);
							if (slave.fetish === Fetish.BOOBS) {
								r.push(`eagerly`);
							}
							r.push(`只要${he}一有机会就会使用顶层公寓的挤奶器，一周产出${milkResult.milk}升乳汁，出售后获得<span class="yellowgreen">${cashFormat(milkResult.milkSale)}.</span>`);
						} else {
							r.push(`${He}曾负责挤奶，将${himself}挤出的奶融入到${his}的舞蹈动作中，既娱乐了观众，又保持了${his}的泌乳量对你而言足够强。`);
							slave.lactationDuration = 2;
							slave.boobs -= slave.boobsMilk;
							slave.boobsMilk = 0;
						}
					}

					r.push(App.SlaveAssignment.rewardAndPunishment(slave));
					break;
				case Job.CLUB:
					if (slave.devotion < -50) {
						r.push(`很不开心，${he}对高潮没什么兴趣，不过${his}的观众也不在乎。`);
						slave.need = 0;
					} else if (slave.energy <= 20) {
						r.push(`性冷淡，对高潮没什么兴趣，不过${his}的围观者也不在乎。`);
						slave.need = 0;
					} else if (slave.need < App.EndWeek.saVars.needCapPerSlave[slave.ID] * 0.5) {
						if (slave.devotion <= 20) {
							r.push(`尽管${his}不情愿，${him}还是在工作时高潮了，<span class="hotpink">使${him}习惯于性奴役。</span>`);
							slave.devotion += 1;
							if (slave.trust >= -20 && slave.devotion <= 20) {
								r.push(`${He}因高潮而憎恨${himself}，也知道食物中的温和催情剂正迫使${his}产生性兴奋，<span class="gold">令${him}恐惧。</span>`);
								slave.trust -= 1;
							}
						} else if (App.Utils.hasNonassignmentSex(slave)) {
							r.push(`在工作时和 ${his} 休息时间都能达到高潮。`);
						} else if (release.masturbation === 0) {
							r.push(`会在工作时性奋，所以无法触碰 ${himself} 不会让 ${him} 困扰。`);
						} else {
							r.push(`会在工作中高潮，因此无法满足${his}的欲望并不会严重影响${him}。`);
						}
						slave.need -= 20;
					} else {
						r.push(App.SlaveAssignment.nonAssignmentRelease(slave));
					}

					r.push(App.EndWeek.Rules.speechRules(slave));

					if (slave.devotion <= 20) {
						r.push(`${He}与……同住一间房`);
						if (App.Entity.facilities.club.employeesIDs().size > 4) {
							r.push(`some of`);
						}
						r.push(`其他妓女，防止${him}变得过于自满。更糟糕的是，在营业时间里，${he}不得不让市民在${his}自己的床上过夜。`);
					} else {
						r.push(`${He} 喜欢 ${his} 在 ${V.clubName} 中的个人空间，即使`);
						if (canSmell(slave)) {
							r.push(`it smells of`);
						} else {
							r.push(`它充满了来自`);
						}
						r.push(`sex and citizens.`);
					}
					r.push(`It provides`);
					if (slave.devotion > 20) {
						r.push(`<span class="health inc">充分休息</span>，对于一个懂得如何管理 ${his} 时间的妓女来说。`);
					} else {
						r.push(`<span class="health inc">休息充足，</span>但不足以让一个缺乏时间管理的妓女满足。`);
					}

					if (slave.rules.rest === "mandatory") {
						if (slave.devotion <= 20) {
							r.push(`每周获得一天休息会<span class="mediumaquamarine">培养出自由感</span>，这是奴隶不该有的。`);
							slave.trust += 3;
						} else {
							r.push(`${He} 感激每周能有一天的休息，并视之为 ${he} 拥有一位<span class="mediumaquamarine">体贴的${getWrittenTitle(slave)}的迹象。</span>`);
							slave.trust += 1;
						}
					} else if (slave.slaveUsedRest) {
						if (slave.rules.rest === "permissive") {
							if (slave.devotion <= 20) {
								r.push(`${He}'s permitted to rest whenever ${he} feels even the slightest bit tired; <span class="mediumaquamarine">a privilege not lost on ${him}.</span>`);
								slave.trust += 2;
							} else {
								r.push(`${He} <span class="hotpink">喜欢</span>你<span class="mediumaquamarine">足够关心</span>，让 ${him} 在 ${he} 累了的时候休息。`);
								slave.devotion += 1;
								slave.trust += 1;
							}
						} else if (slave.rules.rest === "restrictive") {
							if (slave.devotion <= -20) {
								r.push(`${He}'允许在疲劳出现时休息，但不足以消除疲劳 ${his} tiredness; ${he} feels this <span class="gold">deprivation</span> is intentional.`);
								slave.trust -= 1;
							} else if (slave.devotion <= 20) {
								r.push(`允许 ${He} 在疲惫时休息，而 <span class="hotpink">明白</span>这与其说是为了 ${his} 的福祉，不如说是为了防止 ${him} 变得低效。`);
								slave.devotion += 1;
							} else {
								r.push(`${He}被允许在感到疲劳时休息，并且<span class="mediumaquamarine">感激</span>你允许${him}享有这一特权，以便${he}能更好地为你服务。`);
								slave.trust += 1;
							}
						} else if (slave.rules.rest === "cruel") {
							if (slave.devotion <= -20) {
								r.push(`${He} <span class="gold">害怕</span>，认为${he}能得到任何休息时间的唯一原因，只是为了延长你对${him}的折磨。`);
								slave.trust -= 3;
							} else if (slave.devotion <= 20) {
								r.push(`你让${him}累到筋疲力尽，只在${him}濒临崩溃时才允许${him}休息。${He} <span class="gold">担心</span>这种<span class="mediumorchid">残酷</span>只是开始。`);
								slave.trust -= 3;
								slave.devotion -= 3;
							} else {
								r.push(`只有在濒临崩溃时才被允许休息，这<span class="mediumorchid">动摇了${his}对你的信念</span>些许。`);
								slave.devotion -= 2;
							}
						}
					}

					r.push(App.EndWeek.Rules.consentRules(slave));

					if (slave.attrKnown === 0) {
						if (assistantHasSeenSexuality) {
							slave.attrKnown = 1;
							r.push(`${capFirstChar(V.assistant.name)}一直在观察${him}，因为${he}在为市民服务时，分析${his}的性取向。看来${he}是`);
							r.push(App.EndWeek.Rules.attractionDiscovery(slave));
						}
					}

					if (slave.rules.lactation === "induce") {
						r.push(`鼓励市民努力工作 ${his}的乳房和乳头以诱导泌乳；谁能让 ${him}开始滴奶，谁就能赢得一周的免费饮品。`);
						r.push(induceLactation(slave, 4));
						if (slave.lactation === 1) {
							slave.rules.lactation = "maintain";
						}
					} else if (slave.rules.lactation === "maintain") {
						if (slave.devotion > 20) {
							if (slave.fetish === Fetish.BOOBS) {
								r.push(`不清楚${his}基于泌乳的日常安排是为了你的利益还是为了${his}自己；无论如何，${his}的产奶量不会减慢。`);
							} else {
								r.push(`${He} 高兴地将 ${his} 的泌乳融入 ${his} 的日常程序中，以保持 ${his} 的乳汁流动。`);
							}
						} else if (slave.devotion >= -20) {
							if (slave.fetish === Fetish.BOOBS) {
								r.push(`${He} 不需要被命令去工作 ${his} 哺乳进入 ${his} 路线图，因为 ${he} 已经这样做了。`);
							} else {
								r.push(`必须使用${He}来利用${his}泌乳，同时进行娱乐以保持${his}泌乳强劲。`);
							}
						} else {
							r.push(`鼓励市民骚扰${his}的乳房以保持${him}持续泌乳。`);
						}
						slave.lactationDuration = 2;
						slave.boobs -= slave.boobsMilk;
						slave.boobsMilk = 0;
					}

					r.push(App.SlaveAssignment.rewardAndPunishment(slave));
					break;
				case Job.NURSE:
					slave.need -= App.EndWeek.saVars.flSex.size * 3;
					if (slave.energy <= 20) {
						r.push(`性冷淡，对达到高潮没什么兴趣${(App.Utils.releaseRestricted(slave)) ? `, making the rule restricting ${his} sexual outlets superfluous` : ``}.`);
						slave.need = 0;
					} else if (slave.need < App.EndWeek.saVars.needCapPerSlave[slave.ID] * 0.5) {
						if (App.Utils.hasNonassignmentSex(slave)) {
							r.push(`在工作时和 ${his} 休息时间都能达到高潮。`);
						} else if (release.masturbation === 0) {
							r.push(`会在工作时性奋，所以无法触碰 ${himself} 不会让 ${him} 困扰。`);
						} else {
							r.push(`会在工作中高潮，因此无法满足${his}的欲望并不会严重影响${him}。`);
						}
						slave.need -= 20;
					} else {
						r.push(App.SlaveAssignment.nonAssignmentRelease(slave));
					}

					r.push(`${He}对${his}在${V.clinicName}的私人房间<span class="hotpink">非常高兴</span>。而且<span class="mediumaquamarine">因为安排${him}负责这间房，更加信任</span>你。每晚有个能称作${his}自己的地方，有助于让${his}的职责压力不至于压垮${him}。`);
					slave.devotion += 1;
					slave.trust += 1;

					if (slave.slaveUsedRest) {
						r.push(`${He}获准每周短暂休息，以帮助缓解${his}不断累积的疲惫，不过这确实限制了${his}的非必要活动。`);
					}

					r.push(App.EndWeek.Rules.consentRules(slave));

					if (slave.attrKnown === 0) {
						if (assistantHasSeenSexuality) {
							slave.attrKnown = 1;
							r.push(`${capFirstChar(V.assistant.name)}一直在观察${him}在${he}照料${his}病人时的表现，以判断${his}的喜好。看来${he}是`);
							r.push(App.EndWeek.Rules.attractionDiscovery(slave));
						}
					}

					if (slave.rules.lactation === "induce") {
						r.push(`${He} 大部分时间 ${his} 都是连接着一对自动吸乳器，附着在 ${his} 的胸部上。持续的刺激很快就会让 ${him} 变得充满奶水。`);
						r.push(induceLactation(slave, 8));
						if (slave.lactation === 1) {
							slave.rules.lactation = "maintain";
						}
					} else if (slave.rules.lactation === "maintain") {
						if (V.servantMilkers === 1) {
							milkResult = App.SlaveAssignment.getMilked(slave, 0.25);
							r.push(`${His} 的职责让 ${him} 忙个不停，但 ${he}`);
							if (slave.fetish === Fetish.BOOBS) {
								r.push(`eagerly`);
							}
							r.push(`${he}只要有机会就会使用顶层公寓的挤奶器，一周下来共产出${milkResult.milk}升奶，售得<span class="yellowgreen"> ${cashFormat(milkResult.milkSale)}。</span>`);
						} else {
							r.push(`看到 ${him} 在用一对乳房泵吸吮着 ${his} 的乳房，同时照顾 ${his} 的病人，这并不罕见。`);
							slave.lactationDuration = 2;
							slave.boobs -= slave.boobsMilk;
							slave.boobsMilk = 0;
						}
					}

					r.push(App.SlaveAssignment.rewardAndPunishment(slave));
					break;
				case Job.CLINIC:
					if (slave.devotion < -50) {
						r.push(`非常不开心，以至于${he}对获得高潮没什么兴趣${(App.Utils.releaseRestricted(slave)) ? `, making the rule restricting ${his} sexual outlets superfluous` : ``}.`);
						slave.need = 0;
					} else if (slave.energy <= 20) {
						r.push(`性冷淡，对达到高潮没什么兴趣${(App.Utils.releaseRestricted(slave)) ? `, making the rule restricting ${his} sexual outlets superfluous` : ``}.`);
						slave.need = 0;
					} else {
						let partner = App.EndWeek.getClinicPartner(slave);
						switch (partner.type) {
							case "player":
								r.push(`在${his}留宿${V.clinicName}期间得到了悉心照料；你确保${wife}的每一项性需求都由你亲自满足。`);
								slave.need = 0;
								if (canImpreg(slave, V.PC) && ((slave.vagina > 0 && slave.ovaries === 1) || (slave.anus !== 0 && slave.mpreg === 1))) {
									if (slave.vagina > 0 && slave.ovaries === 1) {
										seX(slave, "vaginal", V.PC, "penetrative", 7);
									} else {
										seX(slave, "anal", V.PC, "penetrative", 7);
									}
									if (tryKnockMeUp(slave, 10, 0, V.PC)) {
										r.push(`当常规健康检查开始显示<span class="lime">${he}怀孕了！</span>时，这并不令人意外。`);
									}
								}
								break;
							case "lover":
								slave.need = 0;
								r.push(`在${his}逗留${V.clinicName}期间得到了很好的照料；${his}`);
								if (slave.relationship === 3) {
									r.push(`friend with benefits`);
								} else if (slave.relationship === 4) {
									r.push(`sweetheart`);
								} else {
									r.push(getPronouns(partner.slave).wife);
								}
								r.push(`只要${he}有机会，就会经常过来看看，确保${his}的性需求得到妥善满足。`);
								seX(partner.slave, "oral", slave, "penetrative", 14);
								break;
							case "family":
								r.push(`is well-loved by ${his} family; this week, ${his} ${relativeTerm(slave, partner.slave)} <span class="lightgreen">${partner.slave.slaveName}</span> pays special attention to ${him}, making sure ${his} sexual needs are met.`);
								slave.need = 0;
								seX(partner.slave, "oral", slave, "penetrative", 7);
								break;
							case "friend":
								r.push(`与<span class="lightgreen">${partner.slave.slaveName}是朋友，</span>会定期来看望${him}。${His}因被限制在诊所里而产生的性挫败感显露了出来，${partner.slave.slaveName}常常最终会帮${him}缓解。`);
								if (partner.slave.rules.relationship === "permissive" && slave.rules.relationship === "permissive") {
									r.push(`他们已经<span class="lightgreen">成为了恋人。</span>`);
									slave.relationship = 3;
									partner.slave.relationship = 3;
								} else {
									r.push(`他们知道你的规矩不允许他们再进一步，但他们依然乐在其中。`);
								}
								slave.need = 0;
								seX(partner.slave, "oral", slave, "penetrative", 7);
								break;
							case "nurse":
								r.push(`经常被${S.Nurse.slaveName}通过${his}的职责带到高潮。`);
								if (canPenetrate(slave) && S.Nurse.boobs >= 500) {
									seX(S.Nurse, "mammary", slave, "penetrative", 14);
								} else {
									actX(S.Nurse, "oral", 14);
									/* possible cumflation code here */
								}
								slave.need -= 60;
								break;
							case "sub":
								r.push(`由指派的${his}定期服务${numberWithPlural(App.EndWeek.saVars.subSlaveMap[slave.ID].length, `subordinate slave`)} at ${his} pleasure.`);
								// Sex taken care of on the sub side.
								slave.need = 0;
								break;
							default:
								if (release.masturbation === 1) {
									if (slave.devotion <= 20 && slave.trust >= -20) {
										r.push(`在 ${his} 被允许自慰而不是被迫寻找其他释放方式的许可中找到安慰，从而 <span class="mediumaquamarine"> 减少了 ${his} 对你的 </span> 恐惧。`);
										slave.trust += 2;
										slave.need = 0;
									} else if (slave.devotion <= 20) {
										r.push(`喜欢被允许自慰，而不是不得不寻求其他释放方式，<span class="mediumaquamarine">略微减少${his}对</span>你的恐惧，但<span class="mediumorchid">让${him}仍能掌控${him}的性欲。</span>`);
										slave.trust += 1;
										slave.devotion -= 1;
										slave.need = 0;
									} else if (slave.devotion <= 50) {
										r.push(`接受只能通过自慰来缓解 ${himself} 的需求。`);
										slave.need = 0;
									} else {
										r.push(`对${he}仅限于${his}有些失望`);
										if (!hasAnyArms(slave)) {
											r.push(`imagination`);
										} else {
											r.push(`${hands}`);
										}
										r.push(`和玩具，但<span class="mediumaquamarine">明白你关心${his}当前的健康状况。</span>`);
										slave.trust += 1;
										slave.need = 0;
									}
									if (slave.devotion > 20) {
										r.push(`当${he}玩弄${himself}时，${he}`);
										r.push(App.EndWeek.Rules.masturbationFetishPlay(slave));
										r.push(App.EndWeek.Rules.masturbationDiscoversFetish(slave));
									}
									r.push(App.EndWeek.Rules.masturbationDrugEffects(slave));
								} else {
									r.push(`最终屈服于${his}的欲望，并因非法自慰而被<span class="gold">惩罚</span>。`);
									slave.trust -= 2;
									slave.need -= 10;
								}
						}
					}

					r.push(App.EndWeek.Rules.speechRules(slave));

					if (slave.devotion <= 20) {
						switch (V.clinicDecoration) {
							case "Eugenics":
							case "Gender Fundamentalist":
							case "Gender Radicalist":
							case "Hedonistic":
							case "Maturity Preferentialist":
							case "Paternalist":
							case "Repopulationist":
							case "Slimness Enthusiast":
							case "Youth Preferentialist":
							case "Neo-Imperialist":
								r.push(`奢华的生活条件促使${him}<span class="mediumaquamarine">觉得自己体面。</span>${He}不禁<span class="hotpink">觉得，在这样的优厚待遇下，你关心</span>${him}，将其视为不只是物件。`);
								slave.trust += 3;
								slave.devotion += 1;
								break;
							case "Arabian Revivalist":
							case "Aztec Revivalist":
							case "Chattel Religionist":
							case "Chinese Revivalist":
							case "Egyptian Revivalist":
							case "Roman Revivalist":
								r.push(`尽管生活条件开放，但仍<span class="mediumaquamarine">相当令人放松。</span>${His}对你的看法<span class="hotpink">只会提高</span>，因为受到如此优厚的待遇。`);
								slave.trust += 2;
								slave.devotion += 1;
								break;
							case "Antebellum Revivalist":
								r.push(`生活条件尽管简朴，却宁静，并且相当${him} <span class="mediumaquamarine">令人安心。</span>`);
								slave.trust += 2;
								break;
							case "Edo Revivalist":
								r.push(`尽管生活条件简朴，却<span class="mediumaquamarine">令人平静。</span>${His}对你的看法<span class="hotpink">有所改善</span>，这与${his}平时的生活形成如此鲜明的对比。`);
								slave.trust += 1;
								slave.devotion += 1;
								break;
							case "standard":
								r.push(`${V.clinicName} 简陋的居住条件时刻提醒着 <span class="hotpink">你只在乎 ${his} 的身体</span>，而不在乎 ${him}。`);
								if (slave.trust > 20) {
									r.push(`<span class="gold">${He} 完全明白这对 ${him} 意味着什么。</span>`);
									slave.trust -= 1;
								}
								slave.devotion += 1;
								break;
							default:
								r.push(`${V.clinicName}简陋的居住条件时刻提醒着，<span class="hotpink">${he}不过是一件供你消遣的物品</span>。`);
								if (slave.trust > 20) {
									r.push(`${He}只能<span class="gold">想象那些恐怖</span>，它们在你的照料下等待着${him}。`);
									slave.trust -= 2;
								}
								slave.devotion += 1;
						}
					} else {
						switch (V.clinicDecoration) {
							case "Eugenics":
							case "Gender Fundamentalist":
							case "Gender Radicalist":
							case "Hedonistic":
							case "Intellectual Dependency":
							case "Maturity Preferentialist":
							case "Paternalist":
							case "Petite Admiration":
							case "Repopulationist":
							case "Slimness Enthusiast":
							case "Statuesque Glorification":
							case "Youth Preferentialist":
							case "Neo-Imperialist":
								r.push(`${He} <span class="hotpink">喜欢 ${his} 在 ${V.clinicName} 逗留</span>，几乎希望这不必结束。`);
								slave.devotion += 1;
								break;
							case "Arabian Revivalist":
							case "Aztec Revivalist":
							case "Chattel Religionist":
							case "Chinese Revivalist":
							case "Egyptian Revivalist":
							case "Roman Revivalist":
								r.push(`尽管居住环境是开放式的，却 <span class="mediumaquamarine">相当令人放松。</span> ${He} 很享受 ${his} 在 ${V.clinicName} 的停留。`);
								slave.trust += 1;
								break;
							case "Edo Revivalist":
								r.push(`尽管居住环境十分简朴，却 <span class="mediumaquamarine">令人平静。</span> ${He} 很享受 ${his} 在 ${V.clinicName} 的停留。`);
								slave.trust += 1;
								break;
							case "Antebellum Revivalist":
								r.push(`所有的新鲜空气都<span class="health inc">有益于${his}的健康。</span> ${He}很感激${his}在${V.clinicName}停留。`);
								slave.health.condition += 1;
								break;
							case "standard":
								if (slave.trust > 40) {
									r.push(`${V.clinicName} <span class="gold">简陋的居住条件提醒${him}，不要对${his}的生活过于安逸</span>。`);
									slave.trust -= 2;
								} else if (slave.trust > 10) {
									r.push(`${V.clinicName} <span class="gold">简陋的居住条件让${him}时刻意识到${his}的地位。</span>`);
									slave.trust -= 1;
								}
								break;
							default:
								if (slave.devotion >= 80) {
									r.push(`${V.clinicName}简陋的居住条件提醒${him}，${he}只是供你取乐的对象，而${him}对此并不介意。`);
								} else if (slave.trust > 40) {
									r.push(`${V.clinicName} <span class="gold">简陋的居住条件提醒${him}，${he}对你而言不过是一个物件。</span>`);
									slave.trust -= 2;
								} else if (slave.trust > 10) {
									r.push(`${V.clinicName} <span class="gold">的简陋居住条件让${him}清楚地意识到${his}作为你玩物的处境。</span>`);
									slave.trust -= 1;
								}
						}
					}

					/* diverges from App.EndWeek.Rules.consentRules(slave) */
					if (V.universalRulesConsent === 0) {
						if (slave.devotion <= 20) {
							if (slave.trust > -10) {
								r.push(`根据规则，${he}是其他奴隶可以随意骚扰的对象，过着${his}生活，时刻<span class="gold">害怕</span>${he}从${V.clinicName}获释的那一天。`);
								slave.trust -= 2;
							} else {
								r.push(`根据规则，一旦${he}离开${V.clinicName}，${he}就会发现${himself}不断遭到其他奴隶骚扰，但${he}早已陷入持续的恐惧，${his}根本不会想到这一点。`);
							}
						} else if (release.slaves === 1) {
							if (slave.energy > 95) {
								r.push(`根据规则，${he}可以要求其他奴隶让${him}高潮，而每当有来访的奴隶在场时，${he} <span class="hotpink">都会急切地抓住机会</span>。`);
								slave.devotion += 1;
							} else if (slave.fetishKnown === 1 && slave.fetishStrength > 60) {
								if (slave.fetish === Fetish.SADIST) {
									r.push(`根据规则，${he}可以要求其他奴隶让${him}高潮，而${he} <span class="hotpink">急切地命令</span>来访的奴隶与${him}上床。`);
									slave.devotion += 1;
								} else if (slave.fetish === Fetish.DOM) {
									r.push(`根据规则，${he}可以要求其他奴隶与${him}发生性关系，而${he} <span class="hotpink">急切地命令</span>来访的奴隶满足${his}的每一个欲望。`);
									slave.devotion += 1;
								}
							}
						}
					} else {
						if (slave.devotion <= 20 && slave.devotion >= -20) {
							r.push(`由于${he}在奴隶等级中地位低下，<span class="mediumaquamarine">${he}知道${he}是安全的</span>，在${he}恢复期间不会受到其他奴隶的虐待。`);
							slave.trust += 1;
						}
					}

					if (slave.attrKnown === 0) {
						if (assistantHasSeenSexuality) {
							slave.attrKnown = 1;
							r.push(`${capFirstChar(V.assistant.name)}一直在关注${his}的娱乐选择，分析${his}的性取向。看来${he}是`);
							r.push(App.EndWeek.Rules.attractionDiscovery(slave));
						}
					}

					if (slave.rules.lactation === "induce") {
						r.push(`${He}在${his}停留期间，用一对自动乳房泵连接到${his}的胸部。持续的刺激很快会让${him}分泌乳汁。`);
						r.push(induceLactation(slave, 10));
						if (slave.lactation === 1) {
							slave.rules.lactation = "maintain";
						}
					} else if (slave.rules.lactation === "maintain") {
						if (slave.devotion > 20) {
							if (slave.fetish === Fetish.BOOBS) {
								if (canHold(slave)) {
									r.push(`每当${he}感觉有精神的时候，${he}喜欢亲手给${himself}挤奶，而不是使用吸奶器；这通常发生在${he}无法鼓起精力的时候。`);
								} else {
									r.push(`${He}在${his}停留期间，大部分时间都带着一对连接在${his}胸前的自动吸乳器。它们把${him}弄得如此兴奋，${he}不得不被要求暂停使用它们。`);
								}
							} else {
								r.push(`${He}在与${his}的停留期间，身上连接着一对自动乳房泵，固定在${his}的胸部上。周期性的吸力既缓解又令人振奋。`);
							}
						} else if (slave.devotion >= -20) {
							if (slave.fetish === Fetish.BOOBS) {
								r.push(`${He}在${his}逗留期间大部分时间都连接着自动乳房泵，安装在${his}的胸部。它们让${him}如此兴奋，以至于与${his}的时间必须受到限制。`);
							} else {
								r.push(`${He}花费${his}时间与一对自动吸乳器连接到${his}胸部。这有点不舒服，但${he}不敢抱怨。`);
							}
						} else {
							r.push(`${He}在${his}停留期间，用一对自动吸乳器固定在${his}的胸部上。${His}的泌乳将不会轻易减少。`);
						}
						slave.lactationDuration = 2;
						slave.boobs -= slave.boobsMilk;
						slave.boobsMilk = 0;
					}

					r.push(App.SlaveAssignment.rewardAndPunishment(slave));
					break;
				case Job.WARDEN:
					slave.need -= App.EndWeek.saVars.flSex.size * 5;
					if (slave.energy <= 20) {
						r.push(`性冷淡，对达到高潮没什么兴趣${(App.Utils.releaseRestricted(slave)) ? `, making the rule restricting ${his} sexual outlets superfluous` : ``}.`);
						slave.need = 0;
					} else if (slave.need < App.EndWeek.saVars.needCapPerSlave[slave.ID] * 0.5) {
						r.push(`在工作时得到发泄，所以${he}不常觉得有释放的需要。`);
						slave.need -= 20;
					} else {
						r.push(App.SlaveAssignment.nonAssignmentRelease(slave));
					}

					r.push(`${He}对${his}在${fcs.cellblock.name}的私人房间<span class="hotpink">非常满意</span>，并且<span class="mediumaquamarine">更加信任</span>你，因为你让${him}负责这间房。这也有助于抵消${his}这个职位令人疲惫的性质。`);
					slave.devotion += 1;
					slave.trust += 1;

					if (slave.slaveUsedRest) {
						r.push(`${He}获准每周短暂休息，以帮助缓解${his}不断累积的疲惫，不过这确实限制了${his}的非必要活动。`);
					}

					if (slave.attrKnown === 0) {
						if (assistantHasSeenSexuality) {
							slave.attrKnown = 1;
							r.push(`${capFirstChar(V.assistant.name)}一直在监视${him}，因为${he}负责看管囚犯，并分析${his}的偏好。看来${he}是`);
							r.push(App.EndWeek.Rules.attractionDiscovery(slave));
						}
					}

					if (slave.rules.lactation === "induce") {
						r.push(`每当${he}从${his}的职责中抽出空闲时间，${he}就会利用这段时间按摩${his}的乳房，并揉弄${his}的乳头。`);
						r.push(induceLactation(slave, 3));
						if (slave.lactation === 1) {
							slave.rules.lactation = "maintain";
						}
					} else if (slave.rules.lactation === "maintain") {
						if (V.servantMilkers === 1) {
							milkResult = App.SlaveAssignment.getMilked(slave, 0.25);
							r.push(`${His} 的职责让 ${him} 忙个不停，但 ${he}`);
							if (slave.fetish === Fetish.BOOBS) {
								r.push(`eagerly`);
							}
							r.push(`只要${he}一有机会就会使用顶层公寓的挤奶器，一周产出${milkResult.milk}升乳汁，出售后获得<span class="yellowgreen">${cashFormat(milkResult.milkSale)}.</span>`);
						} else {
							r.push(`${He} works maintaining ${his} lactation into ${his} duties; when ${he} feels ${his} 胸部已经变得太重了，最近的囚犯最好胃口够好，否则就会受到惩罚。`);
							slave.lactationDuration = 2;
							slave.boobs -= slave.boobsMilk;
							slave.boobsMilk = 0;
						}
					}

					r.push(App.SlaveAssignment.rewardAndPunishment(slave));
					break;
				case Job.CELLBLOCK: {
					let wardenFunTimes = 0;
					let pregNotice = ``;
					if (App.EndWeek.saVars.flSex.has(slave.ID)) {
						wardenFunTimes = random(0, 5);
						slave.need -= (10 * wardenFunTimes);
						// SimpleSexAct already checks pregnancy
						SimpleSexAct.Slaves(slave, S.Wardeness, wardenFunTimes, V.cellblockWardenCumsInside === 1 || isMindbroken(S.Wardeness));
					}
					if (slave.devotion < -50) {
						r.push(`非常不快乐，以至于${he}几乎没兴趣满足性欲，使得限制${his}性发泄途径的规则变得多余。`);
						if (wardenFunTimes > 0) {
							r.push(`${His}的不快当然并不能阻止${S.Wardeness.slaveName}强奸${him}，这<span class="trust dec">加剧了${his}日益增长的恐惧。</span>`);
							r.push(pregNotice);
							slave.trust--;
						}
						slave.need = 0;
					} else if (slave.energy <= 20) {
						r.push(`性冷淡，对获得高潮没什么兴趣，使得限制${his}性发泄途径的规定变得多余。`);
						if (wardenFunTimes > 0) {
							r.push(`${His}的冷漠当然无法阻止${S.Wardeness.slaveName}强奸${him}，而这<span class="trust dec">加剧了${his}日益增长的恐惧。</span>`);
							r.push(pregNotice);
							slave.trust--;
						}
						slave.need = 0;
					} else if (slave.relationship === -3) {
						r.push(`你确保你那个麻烦的${wife}的性需求得到公开处理，就在${fcs.cellblock.name}中央，让所有人都能看到、听到并闻到你的支配。`);
						slave.need = 0;
						if (canDoVaginal(slave) && slave.vagina > 0) {
							seX(slave, "vaginal", V.PC, "penetrative", 7);
						} else if (canDoAnal(slave) && slave.anus > 0) {
							seX(slave, "anal", V.PC, "penetrative", 7);
						} else {
							seX(slave, "penetrative", V.PC, "oral", 7);
						}
						if (canPenetrate(V.PC) && ((slave.vagina > 0 && slave.ovaries === 1) || (slave.anus !== 0 && slave.mpreg === 1))) {
							if (tryKnockMeUp(slave, 10, 2, V.PC)) {
								r.push(`作为额外展示，你<span class="lime">自豪地向所有人展示${his}的阳性妊娠</span>检测结果。`);
							}
						}
					} else {
						if (wardenFunTimes > 0) {
							r.push(`经常被 ${S.Wardeness.slaveName} 强奸至高潮。`);
							r.push(pregNotice);
						}
						if (slave.need < App.EndWeek.saVars.needCapPerSlave[slave.ID] * 0.5 && wardenFunTimes > 0) {
							r.push(`${He}不顾${his}的不情愿而获得性满足，<span class="hotpink">使${him}逐渐习惯于性奴役。</span>`);
							slave.devotion += 1;
							if (slave.trust >= -20 && slave.devotion <= 20) {
								r.push(`${He}因高潮而憎恨${himself}，也知道食物中的温和催情剂正迫使${his}产生性兴奋，<span class="gold">令${him}恐惧。</span>`);
								slave.trust -= 1;
							}
							slave.need -= 20;
						} else {
							if (wardenFunTimes > 0) {
								r.push(`这不足以满足${his}的需求，而且${he}`);
							}
							if (random(-100, 0) > slave.devotion) {
								r.push(`拒绝不触碰${himself}并因非法自慰而受到<span class="gold">严厉惩罚</span>。`);
								slave.trust -= 2;
								slave.need -= 10;
							} else {
								r.push(`<span class="gold">害怕</span>试图`);
								if (canAchieveErection(slave) && !slave.chastityPenis) {
									r.push(`jack off`);
								} else {
									r.push(`touch ${himself}`);
								}
								r.push(`在${he}明知后果的情况下求得解脱。`);
								slave.trust -= 1;
							}
						}
					}

					r.push(App.EndWeek.Rules.speechRules(slave));

					switch (fcs.cellblock.decoration) {
						case "Antebellum Revivalist":
						case "Degradationist":
							r.push(`${He}原本以为居住条件会很简陋。实际上，情况要糟糕得多。<span class="gold">没有一刻${he}不是充满恐惧。</span>`);
							slave.trust -= 3;
							break;
						case "Paternalist":
							r.push(`${He}原本以为居住条件会糟糕得多，虽然仍心存抗拒，但<span class="hotpink">发现${himself}更愿意服从了。</span>`);
							slave.devotion += 1;
							break;
						case "Pastoralist":
							r.push(`${He}预料到了简陋的居住条件，却没料到还有膳食补充剂。${He}从未想到<span class="gold">你会做到这种地步</span>，竟强迫${him}塑形，并不断意识到${his}的变化，因为满腹牛奶时${his}牢房显得如此狭小。`);
							slave.trust -= 2;
							break;
						case "Body Purist":
							r.push(`${He}预料到了简陋的居住条件，却没料到会被强制大量饮水。${He}从未想到<span class="gold">你会做到这种地步</span>，竟强迫${him}塑形，并不断意识到${his}的变化，因为${his}膀胱总是胀满。`);
							slave.trust -= 2;
							break;
						case "Hedonistic":
							r.push(`${He}预料到了简陋的居住条件，但没料到还有饮食补充。${He}从没想过<span class="gold">你会做到这种地步</span>来迫使${him}改造体型，而肚子塞满食物时${his}牢房显得多么狭小，时刻提醒着${his}这些变化。`);
							slave.trust -= 2;
							break;
						default:
							r.push(`${He}预料到了简陋的居住条件，但无论${he}多么努力想屏蔽${his}周围环境，<span class="gold">它们仍然在消磨${his}的意志。</span>`);
							slave.trust -= 1;
					}

					if (slave.rules.lactation === "induce") {
						r.push(`${He}花费${his}句话的时间，用一对自动乳房泵固定在${his}的胸部。如果一切顺利，到${his}发布时，${he}将既被改造又开始泌乳。`);
						r.push(induceLactation(slave, 10));
						if (slave.lactation === 1) {
							slave.rules.lactation = "maintain";
						}
					} else if (slave.rules.lactation === "maintain") {
						r.push(`${He} 在 ${his} 的停留期间，与一对固定在 ${his} 胸部的自动乳房泵一起度过。`);
						if (slave.devotion > 20) {
							if (slave.fetish === Fetish.BOOBS) {
								r.push(`这既令人愉快又正是你想要的，所以不便很容易忍受。`);
							} else {
								r.push(`它比肿胀的乳房更有效，所以${he}不会抱怨。`);
							}
						} else if (slave.devotion >= -20) {
							if (slave.fetish === Fetish.BOOBS) {
								r.push(`这很享受，但展示它只会招致惩罚。`);
							} else {
								r.push(`这很不舒服，但抱怨只会换来惩罚。`);
							}
						} else {
							r.push(`${His} 的泌乳不会轻易减少。`);
						}
						slave.lactationDuration = 2;
						slave.boobs -= slave.boobsMilk;
						slave.boobsMilk = 0;
					}

					r.push(App.SlaveAssignment.rewardAndPunishment(slave));
					break;
				}
				case Job.ATTENDANT:
					slave.need -= App.EndWeek.saVars.flSex.size * 3;
					if (slave.energy <= 20) {
						r.push(`性冷淡，对达到高潮没什么兴趣${(App.Utils.releaseRestricted(slave)) ? `, making the rule restricting ${his} sexual outlets superfluous` : ``}.`);
						slave.need = 0;
					} else if (slave.need < App.EndWeek.saVars.needCapPerSlave[slave.ID] * 0.5) {
						if (App.Utils.hasNonassignmentSex(slave)) {
							r.push(`在工作时和 ${his} 休息时间都能达到高潮。`);
						} else if (release.masturbation === 0) {
							r.push(`会在工作时性奋，所以无法触碰 ${himself} 不会让 ${him} 困扰。`);
						} else {
							r.push(`会在工作中高潮，因此无法满足${his}的欲望并不会严重影响${him}。`);
						}
						slave.need -= 20;
					} else {
						r.push(App.SlaveAssignment.nonAssignmentRelease(slave));
					}

					r.push(`${He}对${his}在${V.spaName}后方的私人房间<span class="hotpink">非常满意</span>，并且因为把你奴隶的福祉置于${his}，<span class="mediumaquamarine">更信任</span>你一些`);
					if (!hasAnyArms(slave)) {
						r.push(`figurative`);
					}
					r.push(`${hands}.`);
					slave.devotion += 1;
					slave.trust += 1;
					r.push(`${He}在${his}的职责间隙或执行职责时，只要需要${his}陪伴，都能找到充足时间放松。`);

					r.push(App.EndWeek.Rules.consentRules(slave));

					if (slave.attrKnown === 0) {
						if (assistantHasSeenSexuality) {
							slave.attrKnown = 1;
							r.push(`${capFirstChar(V.assistant.name)}一直在观察${him}，在${he}为奴隶按摩并缓解他们的不适时，分析${his}的喜好。看来${he}是`);
							r.push(App.EndWeek.Rules.attractionDiscovery(slave));
						}
					}

					if (slave.rules.lactation === "induce") {
						r.push(`每当${he}从${his}的职责中抽出空闲时间，${he}就会利用这段时间按摩${his}的乳房，并揉弄${his}的乳头。`);
						r.push(induceLactation(slave, 4));
						if (slave.lactation === 1) {
							slave.rules.lactation = "maintain";
						}
					} else if (slave.rules.lactation === "maintain") {
						if (V.servantMilkers === 1) {
							milkResult = App.SlaveAssignment.getMilked(slave, 0.25);
							r.push(`${His} 的职责让 ${him} 忙个不停，但 ${he}`);
							if (slave.fetish === Fetish.BOOBS) {
								r.push(`eagerly`);
							}
							r.push(`只要${he}一有机会就会使用顶层公寓的挤奶器，一周产出${milkResult.milk}升乳汁，出售后获得<span class="yellowgreen">${cashFormat(milkResult.milkSale)}.</span>`);
						} else {
							r.push(`每当${he}从${his}的职责中抽出空闲时间，${he}就会花时间把${his}的乳房彻底挤一遍，以保持${his}的泌乳旺盛，为你所用。`);
							slave.lactationDuration = 2;
							slave.boobs -= slave.boobsMilk;
							slave.boobsMilk = 0;
						}
					}

					r.push(App.SlaveAssignment.rewardAndPunishment(slave));
					break;
				case Job.SPA:
					if (slave.devotion < -50) {
						r.push(`非常不快，${he}几乎没有兴致达到高潮。`);
						slave.need = 0;
					} else if (slave.energy <= 20) {
						r.push(`性冷淡，对获得快感没什么兴趣。`);
						slave.need = 0;
					} else if (App.EndWeek.saVars.flSex.has(slave.ID)) {
						r.push(`被${S.Attendant.slaveName}定期释放积压的紧张感`);
						if (canPenetrate(slave) && S.Attendant.boobs >= 500) {
							r.push(`丰满的乳房。`);
							actX(S.Attendant, "mammary", 14);
						} else {
							if (S.Attendant.lips > 40) {
								r.push(`luscious lips.`);
							} else if (S.Attendant.skill.oral > 30) {
								r.push(`skilled tongue.`);
							} else {
								r.push(`willing mouth.`);
							}
							actX(S.Attendant, "oral", 14);
							/* possible cumflation code here */
						}
						slave.need -= 60;
					} else {
						r.push(App.SlaveAssignment.nonAssignmentRelease(slave));
					}

					r.push(App.EndWeek.Rules.speechRules(slave));

					if (slave.devotion <= 20) {
						switch (V.spaDecoration) {
							case "Chinese Revivalist":
								r.push(`澡堂的蒸汽甚至弥漫到${his}的私人房间，<span class="hotpink">使${his}的意志变得迟钝。</span>`);
								slave.devotion += 1;
								break;
							case "Antebellum Revivalist":
								r.push(`温室里浓重的空气带给 ${his} 一种深沉而短暂的 <span class="mediumaquamarine">平静。</span>`);
								slave.trust += 2;
								break;
							case "Chattel Religionist":
								r.push(`${He}在公共奴隶住所里得到了属于${his}自己的空间，但其他奴隶持续不断的性存在<span class="hotpink">使${him}习惯于</span>……的日常`);
								if (slave.trust > 20) {
									r.push(`奴隶制，以及 <span class="gold">让 ${him} 时刻意识到 ${his} 卑微的地位。</span>`);
									slave.trust -= 1;
								} else {
									r.push(`slavery.`);
								}
								slave.devotion += 1;
								break;
							case "Degradationist":
								r.push(`${He} gets a little room all to ${himself}, allowing ${him} to feel self-reliant; 本该如此，要不是有无数摄像头在监视的话 ${his} every move. The conditions <span class="hotpink">get ${him} used</span> to the routine of`);
								if (slave.trust > 20) {
									r.push(`奴隶制，以及 <span class="gold">让 ${him} 时刻意识到 ${his} 卑微的地位。</span>`);
									slave.trust -= 1;
								} else {
									r.push(`slavery.`);
								}
								break;
							case "Asset Expansionist":
							case "Transformation Fetishist":
							case "Pastoralist":
								r.push(`${He} gets a little room all to ${himself}, allowing ${him} to feel self-reliant; 本该如此，要不是这里充斥着不断提醒着 ${his} changing body. The conditions <span class="hotpink">get ${him} used</span> to the routine of`);
								if (slave.trust > 20) {
									r.push(`奴隶制，以及 <span class="gold">让 ${him} 时刻意识到 ${his} 卑微的地位。</span>`);
									slave.trust -= 1;
								} else {
									r.push(`slavery.`);
								}
								break;
							default:
								r.push(`${He}得到了一间舒适的小房间，完全归${himself}所有，让${him}可以放下${his}戒备，<span class="mediumaquamarine">感到自食其力。</span>`);
								slave.trust += 1;
						}
					} else {
						switch (V.spaDecoration) {
							case "Chinese Revivalist":
								r.push(`澡堂的水汽甚至弥漫在${his}的私人房间里，<span class="hotpink">让${him}变得更加顺从。</span>`);
								slave.devotion += 1;
								break;
							case "Antebellum Revivalist":
								r.push(`温室里浓重的空气带给${his}一种更深沉、更宁静的<span class="mediumaquamarine">平静。</span>如今${his}的内心已不再对自己身为你的奴隶而心存疑虑。`);
								slave.trust += 4;
								break;
							case "Chattel Religionist":
								r.push(`${He} 喜欢 ${his} 在 ${V.spaName} 中的个人空间，即使`);
								if (canSmell(slave)) {
									r.push(`it smells of`);
								} else {
									r.push(`它充满了来自`);
								}
								r.push(`sex and steam.`);
								break;
							case "Degradationist":
								if (slave.trust > 40) {
									r.push(`${V.spaName} <span class="gold">那侵扰性的居住条件提醒${him}不要对${his}的生活过于安逸</span>。`);
									slave.trust -= 2;
								} else if (slave.trust > 10) {
									r.push(`${V.spaName} <span class="gold">的严苛居住条件让${him}时刻意识到${his}的处境。</span>`);
									slave.trust -= 1;
								}
								break;
							case "Asset Expansionist":
							case "Transformation Fetishist":
							case "Pastoralist":
								r.push(`${He}喜欢${his}在${V.spaName}的小房间，`);
								if (slave.boobs < 10000) {
									r.push(`即使${his}的乳房太小，也无法充分利用它。`);
								} else {
									r.push(`更是如此，因为它容纳了${his}丰满的胸部。`);
								}
								break;
							default:
								r.push(`${He}很喜欢${his}在${V.spaName}的小房间。这是放松一天后完美的收尾。`);
								slave.trust += 1;
						}
					}

					r.push(App.EndWeek.Rules.consentRules(slave));

					if (slave.attrKnown === 0) {
						if (assistantHasSeenSexuality) {
							slave.attrKnown = 1;
							r.push(`${capFirstChar(V.assistant.name)}一直在监视${him}，因为${he}与其他浸泡中的奴隶混在一起，分析${his}的性偏好。看来${he}是`);
							r.push(App.EndWeek.Rules.attractionDiscovery(slave));
						}
					}

					if (V.AttendantID !== 0) {
						/* Attendant milks natural lactation in order to relieve physical stress — spaReport */
						if (slave.rules.lactation === "induce") {
							if (canHold(slave) && slave.devotion >= -20) {
								r.push(`${He} 按摩 ${his} 的乳房，同时放松以尝试引发 ${his} 的泌乳。`);
							} else {
								r.push(`${He}尽量放松，尽管${he}能做的有限，但有一对自动吸乳器连接在${his}的胸部上，试图诱导泌乳。`);
							}
							r.push(induceLactation(slave, 4));
							if (slave.lactation === 1) {
								slave.rules.lactation = "maintain";
							}
						} else if (slave.rules.lactation === "maintain") {
							if (canHold(slave) && (slave.devotion >= -20 || slave.fetish === Fetish.BOOBS)) {
								r.push(`${He} 按摩 ${his} 的乳房，同时放松以缓解压力，保持乳汁流动。`);
							} else {
								r.push(`${He}尽力让自己放松下来，一对自动吸奶器贴在${his}胸前，让${his}的乳汁不断流出。`);
							}
							slave.lactationDuration = 2;
							slave.boobs -= slave.boobsMilk;
							slave.boobsMilk = 0;
						}
					}

					r.push(App.SlaveAssignment.rewardAndPunishment(slave));
					break;
				case Job.MATRON:
					slave.need -= App.EndWeek.saVars.flSex.size * 3;
					if (slave.energy <= 20) {
						r.push(`性冷淡，对达到高潮没什么兴趣${(App.Utils.releaseRestricted(slave)) ? `, making the rule restricting ${his} sexual outlets superfluous` : ``}.`);
						slave.need = 0;
					} else if (slave.need < App.EndWeek.saVars.needCapPerSlave[slave.ID] * 0.5) {
						if (release.masturbation === 0) {
							r.push(`在解除 ${his} 的指控时达到高潮，因此禁止自慰对 ${him} 来说并不困扰。`);
						} else {
							r.push(`在照看${his}所负责的人时达到高潮，因此${he}不常感到有释放的需要。`);
						}
						slave.need -= 20;
					} else {
						r.push(App.SlaveAssignment.nonAssignmentRelease(slave));
					}

					r.push(`${He}对${his}在${V.nurseryName}后面的私人房间<span class="hotpink">非常满意</span>，并且因为把抚养${V.arcologies[0].name}孩子的责任交给${his}，<span class="mediumaquamarine">更信任</span>你一点。`);
					if (!hasAnyArms(slave)) {
						r.push(`figurative`);
					}
					r.push(`${hands}.`);
					slave.devotion += 1;
					slave.trust += 1;

					r.push(App.EndWeek.Rules.consentRules(slave));

					if (slave.attrKnown === 0) {
						if (assistantHasSeenSexuality) {
							slave.attrKnown = 1;
							r.push(`${capFirstChar(V.assistant.name)}一直在观察${him}，在${he}为奴隶按摩并缓解他们的不适时，分析${his}的喜好。看来${he}是`);
							r.push(App.EndWeek.Rules.attractionDiscovery(slave));
						}
					}

					if (slave.rules.lactation === "induce") {
						r.push(`每当${he}从${his}的职责中抽出空闲时间，${he}就会利用这段时间按摩${his}的乳房，并揉弄${his}的乳头。`);
						r.push(induceLactation(slave, 4));
						if (slave.lactation === 1) {
							slave.rules.lactation = "maintain";
						}
					} else if (slave.rules.lactation === "maintain") {
						if (V.servantMilkers === 1) {
							milkResult = App.SlaveAssignment.getMilked(slave, 0.25);
							r.push(`${His} 的职责让 ${him} 忙个不停，但 ${he}`);
							if (slave.fetish === Fetish.BOOBS) {
								r.push(`eagerly`);
							}
							r.push(`只要${he}一有机会就会使用顶层公寓的挤奶器，一周产出${milkResult.milk}升乳汁，出售后获得<span class="yellowgreen">${cashFormat(milkResult.milkSale)}.</span>`);
						} else {
							r.push(`每当${he}从${his}的职责中抽出空闲时间，${he}就会花时间把${his}的乳房彻底挤一遍，以保持${his}的泌乳旺盛，为你所用。`);
							slave.lactationDuration = 2;
							slave.boobs -= slave.boobsMilk;
							slave.boobsMilk = 0;
						}
					}

					r.push(App.SlaveAssignment.rewardAndPunishment(slave));
					break;
				case Job.NURSERY:
					if (slave.devotion < -50) {
						r.push(`非常不快，${he}几乎没有兴致达到高潮。`);
						slave.need = 0;
					} else if (slave.energy <= 20) {
						r.push(`性冷淡，对获得快感没什么兴趣。`);
						slave.need = 0;
					} else if (App.EndWeek.saVars.flSex.has(slave.ID)) {
						r.push(`被${S.Matron.slaveName}定期释放积压的紧张感`);
						if (canPenetrate(slave) && S.Matron.boobs >= 500) {
							r.push(`丰满的乳房。`);
							actX(S.Matron, "mammary", 14);
						} else {
							if (S.Matron.lips > 40) {
								r.push(`luscious lips.`);
							} else if (S.Matron.skill.oral > 30) {
								r.push(`skilled tongue.`);
							} else {
								r.push(`willing mouth.`);
							}
							actX(S.Matron, "oral", 14);
							/* possible cumflation code here */
						}
						slave.need -= 60;
					} else {
						r.push(App.SlaveAssignment.nonAssignmentRelease(slave));
					}

					r.push(App.EndWeek.Rules.speechRules(slave));

					if (slave.devotion <= 20) {
						switch (V.nurseryDecoration) {
							case "Chinese Revivalist":
								r.push(`${his}的私人房间里的东方艺术品提醒${him} ${he}身在何处，并<span class="hotpink">削弱${his}的意志。</span>`);
								slave.devotion += 1;
								break;
							case "Chattel Religionist":
								r.push(`${He}在公共奴隶住所里得到了属于${his}自己的空间，但其他奴隶持续不断的性存在<span class="hotpink">使${him}习惯于</span>……的日常`);
								if (slave.trust > 20) {
									r.push(`奴隶制，以及 <span class="gold">让 ${him} 时刻意识到 ${his} 卑微的地位。</span>`);
									slave.trust -= 1;
								} else {
									r.push(`slavery.`);
								}
								slave.devotion += 1;
								break;
							case "Degradationist":
								r.push(`${He} gets a little room all to ${himself}, allowing ${him} to feel self-reliant; 本该如此，要不是有无数摄像头在监视的话 ${his} every move. The conditions <span class="hotpink">get ${him} used</span> to the routine of`);
								if (slave.trust > 20) {
									r.push(`奴隶制，以及 <span class="gold">让 ${him} 时刻意识到 ${his} 卑微的地位。</span>`);
									slave.trust -= 1;
								} else {
									r.push(`slavery.`);
								}
								break;
							case "Asset Expansionist":
							case "Transformation Fetishist":
							case "Pastoralist":
								r.push(`${He} gets a little room all to ${himself}, allowing ${him} to feel self-reliant; 本该如此，要不是这里充斥着不断提醒着 ${his} changing body. The conditions <span class="hotpink">get ${him} used</span> to the routine of`);
								if (slave.trust > 20) {
									r.push(`奴隶制，以及 <span class="gold">让 ${him} 时刻意识到 ${his} 卑微的地位。</span>`);
									slave.trust -= 1;
								} else {
									r.push(`slavery.`);
								}
								break;
							default:
								r.push(`${He}得到了一间舒适的小房间，完全归${himself}所有，让${him}可以放下${his}戒备，<span class="mediumaquamarine">感到自食其力。</span>`);
								slave.trust += 1;
						}
					} else {
						switch (V.nurseryDecoration) {
							case "Chinese Revivalist":
								r.push(`${his}的私人房间里的东方艺术品让${him}想起${his}的地位，<span class="hotpink">使${him}变得更加顺从。</span>`);
								slave.devotion += 1;
								break;
							case "Chattel Religionist":
								r.push(`${He}喜欢${V.nurseryName}中${his}的私人空间，即便这不断提醒${him}，${he}不过是先知的一名仆人。`);
								break;
							case "Degradationist":
								if (slave.trust > 40) {
									r.push(`${V.nurseryName}的侵入性生活条件<span class="gold">提醒${him}不要对${his}的生活过于安逸</span>。`);
									slave.trust -= 2;
								} else if (slave.trust > 10) {
									r.push(`${V.nurseryName}的侵入性生活条件<span class="gold">让${him}时刻意识到${his}的地位。</span>`);
									slave.trust -= 1;
								}
								break;
							case "Asset Expansionist":
							case "Transformation Fetishist":
							case "Pastoralist":
								r.push(`${He}喜欢${his}在${V.nurseryName}的小房间，`);
								if (slave.boobs < 10000) {
									r.push(`即使${his}的乳房太小，也无法充分利用它。`);
								} else {
									r.push(`更是如此，因为它容纳了${his}丰满的胸部。`);
								}
								break;
							default:
								r.push(`${He} 很喜欢 ${V.nurseryName} 里 ${his} 的小房间。照顾孩子忙碌一天后，这是完美的结束。`);
								slave.trust += 1;
						}
					}

					r.push(App.EndWeek.Rules.consentRules(slave));

					if (slave.attrKnown === 0) {
						if (assistantHasSeenSexuality) {
							slave.attrKnown = 1;
							r.push(`${capFirstChar(V.assistant.name)}一直在观察${him}，看${he}与其他忙碌工作的奴隶交往，分析${his}的性品味。看来${he}是`);
							r.push(App.EndWeek.Rules.attractionDiscovery(slave));
						}
					}

					/* update me, things like wet nursing and the like are important here */
					if (slave.rules.lactation === "induce") {
						r.push(`${He}在${his}停留期间，用一对自动乳房泵连接到${his}的胸部。持续的刺激很快会让${him}分泌乳汁。`);
						r.push(induceLactation(slave, 10));
						if (slave.lactation === 1) {
							slave.rules.lactation = "maintain";
						}
					} else if (slave.rules.lactation === "maintain") {
						if (slave.devotion > 20) {
							r.push(`牛奶在育婴室中总是必不可少的，${his}也不例外。${He}每天都会被彻底吸干，无论是用吸奶器还是哺乳的婴儿。`);
						} else if (slave.devotion >= -20) {
							r.push(`育婴室里总是需要奶水，${his}也不例外。${He}每天都被彻底榨干。`);
						} else {
							r.push(`${He} 在 ${his} 的停留期间，一对自动乳房泵固定在 ${his} 的胸部上。${His} 是一种有价值的物品，需要被维护。`);
						}
						slave.lactationDuration = 2;
						slave.boobs -= slave.boobsMilk;
						slave.boobsMilk = 0;
					}

					r.push(App.SlaveAssignment.rewardAndPunishment(slave));
					break;
				case Job.TEACHER:
					slave.need -= App.EndWeek.saVars.flSex.size * 10;
					if (slave.energy <= 20) {
						r.push(`性冷淡，对达到高潮没什么兴趣${(App.Utils.releaseRestricted(slave)) ? `, making the rule restricting ${his} sexual outlets superfluous` : ``}.`);
						slave.need = 0;
					} else if (slave.need < App.EndWeek.saVars.needCapPerSlave[slave.ID] * 0.5) {
						if (release.masturbation === 0) {
							r.push(`与 ${his} 名学生发生关系，因此禁止自慰对 ${him} 来说并不真正困扰。`);
						} else {
							r.push(`会和${his}的学生们一起高潮，所以${he}不太常感到需要释放。`);
						}
						slave.need -= 20;
					} else {
						r.push(App.SlaveAssignment.nonAssignmentRelease(slave));
					}

					r.push(`${He}对${V.schoolroomName}后面的${his}私人房间感到<span class="hotpink">非常满意</span>，并且<span class="mediumaquamarine">对</span>你把奴隶的未来教育交给${his}而更信任</span>你一些`);
					if (!hasAnyArms(slave)) {
						r.push(`figurative`);
					}
					r.push(`${hands}。这也有助于抵消${his}职位的劳神性质。`);
					slave.devotion += 1;
					slave.trust += 1;

					if (slave.slaveUsedRest) {
						r.push(`${He}获准每周短暂休息，以帮助缓解${his}不断累积的疲惫，不过这确实限制了${his}的非必要活动。`);
					}

					r.push(App.EndWeek.Rules.consentRules(slave));

					if (slave.attrKnown === 0) {
						if (assistantHasSeenSexuality) {
							slave.attrKnown = 1;
							r.push(`${capFirstChar(V.assistant.name)}一直在观察${him}，看${he}教导学生，分析${his}的偏好。看来${he}是`);
							r.push(App.EndWeek.Rules.attractionDiscovery(slave));
						}
					}

					if (slave.rules.lactation === "induce") {
						r.push(`${His} 的讲座经常包括关于正确诱导泌乳方式的示范。`);
						r.push(induceLactation(slave, 5));
						if (slave.lactation === 1) {
							slave.rules.lactation = "maintain";
						}
					} else if (slave.rules.lactation === "maintain") {
						if (V.servantMilkers === 1) {
							milkResult = App.SlaveAssignment.getMilked(slave, 0.25);
							r.push(`${His} 的职责让 ${him} 忙个不停，但 ${he}`);
							if (slave.fetish === Fetish.BOOBS) {
								r.push(`eagerly`);
							}
							r.push(`只要${he}一有机会就会使用顶层公寓的挤奶器，一周产出${milkResult.milk}升乳汁，出售后获得<span class="yellowgreen">${cashFormat(milkResult.milkSale)}.</span>`);
						} else {
							r.push(`${He}每次${his}的乳房开始感到充实时，都会特别讲解正确的挤奶方法，以教导${girl}。`);
							slave.lactationDuration = 2;
							slave.boobs -= slave.boobsMilk;
							slave.boobsMilk = 0;
						}
					}

					r.push(App.SlaveAssignment.rewardAndPunishment(slave));
					break;
				case Job.SCHOOL:
					if (App.EndWeek.saVars.flSex.has(slave.ID)) {
						slave.need -= 30;
						seX(slave, "oral", S.Schoolteacher, "oral", 7);
						if (canPenetrate(S.Schoolteacher) && slave.boobs > 500) {
							seX(slave, "mammary", S.Schoolteacher, "penetrative", 7);
						}
						if (canDoVaginal(slave)) {
							if (slave.vagina !== 0) {
								seX(S.Schoolteacher, "penetrative", slave, "vaginal", 7);
								if (canPenetrate(S.Schoolteacher) && (slave.breedingMark === 0 || V.propOutcome === 0 || V.eugenicsFullControl === 1 || !FutureSocieties.isActive('FSRestart'))) {
									tryKnockMeUp(slave, 5, 0, S.Schoolteacher);
								}
							}
							slave.need -= 10;
						}
						if (canDoAnal(slave)) {
							if (slave.anus !== 0) {
								seX(S.Schoolteacher, "penetrative", slave, "anal", 7);
								if (canPenetrate(S.Schoolteacher) && (slave.breedingMark === 0 || V.propOutcome === 0 || V.eugenicsFullControl === 1 || !FutureSocieties.isActive('FSRestart'))) {
									tryKnockMeUp(slave, 5, 1, S.Schoolteacher);
								}
							}
							slave.need -= 10;
						}
						if (canPenetrate(slave)) {
							if (S.Schoolteacher.vagina !== 0 && canDoVaginal(S.Schoolteacher)) {
								seX(S.Schoolteacher, "vaginal", slave, "penetrative", 7);
							} else if (S.Schoolteacher.anus !== 0 && canDoAnal(S.Schoolteacher)) {
								seX(S.Schoolteacher, "anal", slave, "penetrative", 7);
							}
							if ((S.Schoolteacher.breedingMark === 0 || V.propOutcome === 0 || V.eugenicsFullControl === 1 || !FutureSocieties.isActive('FSRestart'))) {
								if (S.Schoolteacher.vagina !== 0 && canDoVaginal(S.Schoolteacher)) {
									tryKnockMeUp(S.Schoolteacher, 5, 0, slave);
								} else if (S.Schoolteacher.anus !== 0 && canDoAnal(S.Schoolteacher)) {
									tryKnockMeUp(S.Schoolteacher, 5, 1, slave);
								}
							}
							slave.need -= 10;
						}
					}
					if (slave.devotion < -50) {
						r.push(`非常不快乐，以至于${he}几乎没兴趣满足性欲，使得限制${his}性发泄途径的规则变得多余。`);
						slave.need = 0;
					} else if (slave.energy <= 20) {
						r.push(`性冷淡，对达到高潮没什么兴趣${(App.Utils.releaseRestricted(slave)) ? `, making the rule restricting ${his} sexual outlets superfluous` : ``}.`);
						slave.need = 0;
					} else if (slave.need < App.EndWeek.saVars.needCapPerSlave[slave.ID] * 0.5) {
						if (slave.devotion <= 20) {
							r.push(`尽管${his}不情愿，${him}还是在课堂上高潮了，<span class="hotpink">使${him}习惯于性奴役。</span>`);
							slave.devotion += 1;
							if (slave.trust >= -20 && slave.devotion <= 20) {
								r.push(`${He}因高潮而憎恨${himself}，也知道食物中的温和催情剂正迫使${his}产生性兴奋，<span class="gold">令${him}恐惧。</span>`);
								slave.trust -= 1;
							}
						} else if (App.Utils.hasNonassignmentSex(slave)) {
							r.push(`在课堂上和 ${his} 休息时间都能达到高潮。`);
						} else if (release.masturbation === 0) {
							r.push(`会在上课时性奋，所以无法触碰 ${himself} 不会让 ${him} 困扰。`);
						} else {
							r.push(`在上课时就能达到高潮，所以${he}并不觉得需要频繁自慰。`);
						}
						slave.need -= 20;
					} else {
						r.push(App.SlaveAssignment.nonAssignmentRelease(slave));
					}

					r.push(App.EndWeek.Rules.speechRules(slave));

					if (slave.devotion <= 20) {
						r.push(`合理的居住条件让${him}能够<span class="mediumaquamarine">感到自食其力。</span>`);
						slave.trust += 1;
					} else {
						r.push(`${He} 喜欢宿舍里 ${his} 自己的个人空间，即使其他学生有时会打扰 ${him}。`);
					}

					r.push(App.EndWeek.Rules.consentRules(slave));

					if (slave.attrKnown === 0) {
						if (assistantHasSeenSexuality) {
							slave.attrKnown = 1;
							r.push(`${capFirstChar(V.assistant.name)} 一直在 ${he} 学习时观察 ${him}，分析 ${he} 总是倾向于反复回到哪些话题上。看来 ${he} 是`);
							r.push(App.EndWeek.Rules.attractionDiscovery(slave));
						}
					}

					if (slave.rules.lactation === "induce") {
						r.push(`${He} 被教导并测试如何正确诱导泌乳。`);
						r.push(induceLactation(slave, 2));
						if (slave.lactation === 1) {
							slave.rules.lactation = "maintain";
						}
					} else if (slave.rules.lactation === "maintain") {
						r.push(`${He} 被教导并测试如何正确管理泌乳。`);
						slave.lactationDuration = 2;
						slave.boobs -= slave.boobsMilk;
						slave.boobsMilk = 0;
					}

					r.push(App.SlaveAssignment.rewardAndPunishment(slave));
					break;
				case Job.STEWARD:
					slave.need -= App.EndWeek.saVars.flSex.size * 10;
					if (slave.energy <= 20) {
						r.push(`性冷淡，对达到高潮没什么兴趣${(App.Utils.releaseRestricted(slave)) ? `, making the rule restricting ${his} sexual outlets superfluous` : ``}.`);
						slave.need = 0;
					} else if (slave.need < App.EndWeek.saVars.needCapPerSlave[slave.ID] * 0.5) {
						if (release.masturbation === 0) {
							r.push(`在执行 ${his} 的职责时达到高潮，因此禁止自慰对 ${him} 来说并不困扰。`);
							slave.need -= 20;
						} else {
							r.push(`在执行${his}职责时达到高潮，因此${he}不常感到有释放的需要。`);
							slave.need -= 20;
						}
					} else {
						r.push(App.SlaveAssignment.nonAssignmentRelease(slave));
					}

					r.push(`${He}对${his}在${App.Entity.facilities.servantsQuarters.name}旁边的私人房间<span class="hotpink">非常高兴</span>，而且<span class="mediumaquamarine">因您让${him}负责这间房而</span>更加信任您一点。这也有助于减轻${his}职位的劳累。`);
					slave.devotion += 1;
					slave.trust += 1;

					if (slave.slaveUsedRest) {
						r.push(`${He}获准每周短暂休息，以帮助缓解${his}不断累积的疲惫，不过这确实限制了${his}的非必要活动。`);
					}

					r.push(App.EndWeek.Rules.consentRules(slave));

					if (slave.attrKnown === 0) {
						if (assistantHasSeenSexuality) {
							slave.attrKnown = 1;
							r.push(`${capFirstChar(V.assistant.name)}一直在监视${him}，同时${he}管理着仆人，并分析${his}的偏好。看来${he}是`);
							r.push(App.EndWeek.Rules.attractionDiscovery(slave));
						}
					}

					if (slave.rules.lactation === "induce") {
						r.push(`每当${he}从${his}的职责中抽出空闲时间，${he}就会利用这段时间按摩${his}的乳房，并揉弄${his}的乳头。`);
						r.push(induceLactation(slave, 2));
						if (slave.lactation === 1) {
							slave.rules.lactation = "maintain";
						}
					} else if (slave.rules.lactation === "maintain") {
						if (V.servantMilkers === 1) {
							milkResult = App.SlaveAssignment.getMilked(slave, 0.25);
							r.push(`${His} 的职责让 ${him} 忙个不停，但 ${he}`);
							if (slave.fetish === Fetish.BOOBS) {
								r.push(`eagerly`);
							}
							r.push(`${he}只要有机会就会使用顶层公寓的挤奶器，一周下来共产出${milkResult.milk}升奶，售得<span class="yellowgreen"> ${cashFormat(milkResult.milkSale)}。</span>`);
						} else {
							r.push(`每当${he}从${his}的职责中抽出空闲时间，${he}就会花时间把${his}的乳房彻底挤一遍，以保持${his}的泌乳旺盛，为你所用。`);
							slave.lactationDuration = 2;
							slave.boobs -= slave.boobsMilk;
							slave.boobsMilk = 0;
						}
					}

					r.push(App.SlaveAssignment.rewardAndPunishment(slave));
					break;
				case Job.QUARTER:
					if (slave.devotion < -50) {
						r.push(`非常不快，${he}几乎没有兴致达到高潮。`);
						slave.need = 0;
					} else if (slave.energy <= 20) {
						r.push(`性冷淡，对获得快感没什么兴趣。`);
						slave.need = 0;
					} else if (slave.need < App.EndWeek.saVars.needCapPerSlave[slave.ID] * 0.5) {
						if (slave.devotion <= 20) {
							r.push(`尽管${his}不情愿，${him}还是在工作时高潮了，<span class="hotpink">使${him}习惯于性奴役。</span>`);
							slave.devotion += 1;
							if (slave.trust >= -20 && slave.devotion <= 20) {
								r.push(`${He}因高潮而憎恨${himself}，也知道食物中的温和催情剂正迫使${his}产生性兴奋，<span class="gold">令${him}恐惧。</span>`);
								slave.trust -= 1;
							}
						} else if (App.Utils.hasNonassignmentSex(slave)) {
							r.push(`在工作时和 ${his} 休息时间都能达到高潮。`);
						} else if (release.masturbation === 0) {
							r.push(`会在工作时性奋，所以无法触碰 ${himself} 不会让 ${him} 困扰。`);
						} else {
							r.push(`会在工作中高潮，因此无法满足${his}的欲望并不会严重影响${him}。`);
						}
						slave.need -= 20;
					} else {
						r.push(App.SlaveAssignment.nonAssignmentRelease(slave));
					}

					r.push(App.EndWeek.Rules.speechRules(slave));

					if (slave.devotion <= 20) {
						switch (App.Entity.facilities.servantsQuarters.decoration) {
							case "Degradationist":
								r.push(`恶劣的生活条件<span class="hotpink">迫使${him}逐渐习惯</span>于……的日常`);
								if (slave.trust > 20) {
									r.push(`奴役和<span class="gold">让${him}时刻意识到${he}是多么微不足道。</span>`);
									slave.trust -= 3;
								} else {
									r.push(`奴隶制，以及 <span class="gold">提醒 ${him}，${his} 的生命毫无意义。</span>`);
									slave.trust -= 1;
								}
								break;
							case "Subjugationist":
							case "Supremacist":
							case "Antebellum Revivalist":
								r.push(`简朴的居住条件<span class="hotpink">使${him}习惯于</span>……的日常作息`);
								if (slave.trust > 20) {
									r.push(`奴隶制，以及 <span class="gold">让 ${him} 时刻意识到 ${his} 卑微的地位。</span>`);
									slave.trust -= 1;
								} else {
									r.push(`slavery.`);
								}
								r.push(`每当${he}不得不看着另一名奴隶被殴打，<span class="gold">都会加深${his}的恐惧。</span>`);
								slave.trust -= 1;
								break;
							case "Aztec Revivalist":
							case "Chattel Religionist":
							case "Chinese Revivalist":
							case "Edo Revivalist":
							case "Roman Revivalist":
								r.push(`简陋的生活条件<span class="hotpink">让${him}习惯于</span>奴隶生活的日常。`);
								break;
							case "Arabian Revivalist":
							case "Egyptian Revivalist":
							case "Neo-Imperialist":
								r.push(`简朴的居住条件<span class="hotpink">使${him}习惯于</span>……的日常作息`);
								if (slave.trust > 20) {
									r.push(`奴隶制，但些许奢侈<span class="mediumaquamarine">让 ${him} 保有几分尊严。</span>`);
									slave.trust += 1;
								} else {
									r.push(`slavery.`);
								}
								break;
							default:
								r.push(`合理的居住条件让${him}在<span class="hotpink">整天清理性液并服侍奴隶之后</span>能够<span class="mediumaquamarine">感到些许尊严</span>。`);
								slave.trust += 1;
						}
						slave.devotion += 1;
					} else {
						switch (App.Entity.facilities.servantsQuarters.decoration) {
							case "Degradationist":
								if (slave.trust > 40) {
									r.push(`${App.Entity.facilities.servantsQuarters.name}的恶劣居住条件<span class="gold">提醒${him}，${his}的生活对您来说绝对毫无意义。</span>`);
									slave.trust -= 3;
								} else if (slave.trust > 10) {
									r.push(`${App.Entity.facilities.servantsQuarters.name} <span class="gold">的恶劣居住条件提醒${him}，${he}作为一个人对你而言毫无价值。</span>`);
									slave.trust -= 2;
								}
								break;
							case "Subjugationist":
							case "Supremacist":
							case "Antebellum Revivalist":
								if (slave.trust > 40) {
									r.push(`${App.Entity.facilities.servantsQuarters.name} <span class="gold">的简陋居住条件提醒${him}不要对${his}的生活过于安逸</span>。`);
									slave.trust -= 2;
								} else if (slave.trust > 10) {
									r.push(`${App.Entity.facilities.servantsQuarters.name} <span class="gold">的简陋居住条件让${him}时刻清楚${his}的地位。</span>`);
									slave.trust -= 1;
								}
								break;
							case "Aztec Revivalist":
							case "Chattel Religionist":
							case "Chinese Revivalist":
							case "Edo Revivalist":
							case "Roman Revivalist":
								r.push(`${App.Entity.facilities.servantsQuarters.name}的居住条件可能简朴，但一点也不难受。`);
								break;
							case "Arabian Revivalist":
							case "Egyptian Revivalist":
							case "Neo-Imperialist":
								r.push(`${App.Entity.facilities.servantsQuarters.name}的生活条件可能很简陋，但${he}喜欢随之而来的小小奢华。`);
								break;
							default:
								r.push(`${He}喜欢在${App.Entity.facilities.servantsQuarters.name}的宿舍里拥有${his}的私人空间。`);
						}
					}
					if (slave.rules.living === "luxurious") {
						r.push(`每次${he}入睡时，它们都会提供<span class="health inc">令人满足的休息</span>。`);
					} else if (slave.rules.living === "spare") {
						if (slave.devotion > 20 && slave.trust <= 10) {
							r.push(`然而，它们并不能提供多少休息。`);
						} else {
							r.push(`它们几乎不能提供什么休息。`);
						}
					} else {
						r.push(`They provide`);
						if (slave.devotion > 20) {
							r.push(`<span class="health inc">充足的休息</span>对于一个懂得管理${his}时间的${girl}来说。`);
						} else {
							r.push(`<span class="health inc">充足的休息，</span>但对缺乏时间管理的奴隶来说还不够。`);
						}
					}

					if (slave.rules.rest === "mandatory") {
						if (slave.devotion <= 20) {
							r.push(`每周获得一天休息会<span class="mediumaquamarine">培养出自由感</span>，这是奴隶不该有的。`);
							slave.trust += 3;
						} else {
							r.push(`${He} 感激每周能有一天的休息，并视之为 ${he} 拥有一位<span class="mediumaquamarine">体贴的${getWrittenTitle(slave)}的迹象。</span>`);
							slave.trust += 1;
						}
					} else if (slave.slaveUsedRest) {
						if (slave.rules.rest === "permissive") {
							if (slave.devotion <= 20) {
								r.push(`${He}'s permitted to rest whenever ${he} feels even the slightest bit tired; <span class="mediumaquamarine">a privilege not lost on ${him}.</span>`);
								slave.trust += 2;
							} else {
								r.push(`${He} <span class="hotpink">喜欢</span>你<span class="mediumaquamarine">足够关心</span>，让 ${him} 在 ${he} 累了的时候休息。`);
								slave.devotion += 1;
								slave.trust += 1;
							}
						} else if (slave.rules.rest === "restrictive") {
							if (slave.devotion <= -20) {
								r.push(`${He}'允许在疲劳出现时休息，但不足以消除疲劳 ${his} tiredness; ${he} feels this <span class="gold">deprivation</span> is intentional.`);
								slave.trust -= 1;
							} else if (slave.devotion <= 20) {
								r.push(`允许 ${He} 在疲惫时休息，而 <span class="hotpink">明白</span>这与其说是为了 ${his} 的福祉，不如说是为了防止 ${him} 变得低效。`);
								slave.devotion += 1;
							} else {
								r.push(`${He}被允许在感到疲劳时休息，并且<span class="mediumaquamarine">感激</span>你允许${him}享有这一特权，以便${he}能更好地为你服务。`);
								slave.trust += 1;
							}
						} else if (slave.rules.rest === "cruel") {
							if (slave.devotion <= -20) {
								r.push(`${He} <span class="gold">害怕</span>，认为${he}能得到任何休息时间的唯一原因，只是为了延长你对${him}的折磨。`);
								slave.trust -= 3;
							} else if (slave.devotion <= 20) {
								r.push(`你让${him}累到筋疲力尽，只在${him}濒临崩溃时才允许${him}休息。${He} <span class="gold">担心</span>这种<span class="mediumorchid">残酷</span>只是开始。`);
								slave.trust -= 3;
								slave.devotion -= 3;
							} else {
								r.push(`只有在濒临崩溃时才被允许休息，这<span class="mediumorchid">动摇了${his}对你的信念</span>些许。`);
								slave.devotion -= 2;
							}
						}
					}

					r.push(App.EndWeek.Rules.consentRules(slave));

					if (slave.attrKnown === 0) {
						if (assistantHasSeenSexuality) {
							slave.attrKnown = 1;
							r.push(`${capFirstChar(V.assistant.name)}一直在监视${him}，而${he}在照看你的其他奴隶时，也在分析${his}的性取向。看来${he}是`);
							r.push(App.EndWeek.Rules.attractionDiscovery(slave));
						}
					}

					if (slave.rules.lactation === "induce") {
						r.push(`${He} 使用连接到 ${his} 胸部的一对自动吸乳器完成 ${his} 的日常任务，以帮助增加 ${his} 的泌乳量。`);
						r.push(induceLactation(slave, 6));
						if (slave.lactation === 1) {
							slave.rules.lactation = "maintain";
						}
					} else if (slave.rules.lactation === "maintain" && V.servantMilkers !== 1) {
						r.push(`${He} 在需要时于 ${his} 的日常任务中利用 ${his} 的泌乳功能，若不需要，则会在晚上使用自动吸乳器。`);
						slave.lactationDuration = 2;
						slave.boobs -= slave.boobsMilk;
						slave.boobsMilk = 0;
					}

					r.push(App.SlaveAssignment.rewardAndPunishment(slave));
					break;
				case Job.MILKMAID:
					slave.need -= L.dairy * 5;
					if (slave.energy <= 20) {
						r.push(`性冷淡，对达到高潮没什么兴趣${(App.Utils.releaseRestricted(slave)) ? `, making the rule restricting ${his} sexual outlets superfluous` : ``}.`);
						slave.need = 0;
					} else if (slave.need < App.EndWeek.saVars.needCapPerSlave[slave.ID] * 0.5) {
						if (release.masturbation === 0) {
							r.push(`在执行 ${his} 的职责时达到高潮，因此禁止自慰对 ${him} 来说并不困扰。`);
						} else {
							r.push(`在执行${his}职责时达到高潮，因此${he}不常感到有释放的需要。`);
						}
						slave.need -= 20;
					} else {
						r.push(App.SlaveAssignment.nonAssignmentRelease(slave));
					}

					r.push(`${He}对${his}在${V.dairyName}的私人房间<span class="hotpink">非常满意</span>，并且因为您让${him}负责这间房间，<span class="mediumaquamarine">对您的信任</span>多了一些。这也有助于抵消${his}职位令人疲惫的性质。`);
					slave.devotion += 1;
					slave.trust += 1;

					if (slave.slaveUsedRest) {
						r.push(`${He}获准每周短暂休息，以帮助缓解${his}不断累积的疲惫，不过这确实限制了${his}的非必要活动。`);
					}

					r.push(App.EndWeek.Rules.consentRules(slave));

					if (slave.attrKnown === 0) {
						if (assistantHasSeenSexuality) {
							slave.attrKnown = 1;
							r.push(`${capFirstChar(V.assistant.name)}一直在${he}照料牛群时监视${him}，分析${his}的偏好。看来${he}是`);
							r.push(App.EndWeek.Rules.attractionDiscovery(slave));
						}
					}

					if (slave.rules.lactation === "induce") {
						r.push(`每当${he}从${his}的职责中抽出空闲，${he}就会把这段时间用在连接挤奶器上，以加快${his}的产奶。`);
						r.push(induceLactation(slave, 10));
						if (slave.lactation === 1) {
							slave.rules.lactation = "maintain";
						}
					} else if (slave.rules.lactation === "maintain") {
						milkResult = App.SlaveAssignment.getMilked(slave, 0.25);
						r.push(`${His} 的职责让 ${him} 忙个不停，但 ${he}`);
						if (slave.fetish === Fetish.BOOBS) {
							r.push(`eagerly`);
						}
						r.push(`只要${he}能做到就会使用挤奶器，一周产出${milkResult.milk}升牛奶，卖得<span class="yellowgreen"> ${cashFormat(milkResult.milkSale)}。</span>`);
					}

					r.push(App.SlaveAssignment.rewardAndPunishment(slave));
					break;
				case Job.DAIRY:
					if (V.dairyRestraintsSetting > 1) {
						if (slave.devotion < -50) {
							r.push(`很不高兴，以至于${he}没什么兴趣达到高潮，只不过选择权不在${he}手里。`);
						} else if (slave.energy <= 20) {
							r.push(`性冷淡，对获得高潮没什么兴趣——不过${he}也由不得自己。`);
						} else {
							r.push(`无论 ${his} 对此事怎么想，都能获得快感。`);
						}
						slave.need = 0;
						if (slave.attrKnown === 0) {
							if (assistantHasSeenSexuality) {
								slave.attrKnown = 1;
								r.push(`${capFirstChar(V.assistant.name)} 已经在监测 ${him} 对视觉刺激的兴奋程度。看来 ${he} 是`);
								r.push(App.EndWeek.Rules.attractionDiscovery(slave));
							}
						}
					} else {
						if (slave.devotion < -50) {
							r.push(`非常不开心，以至于${he}对获得高潮没什么兴趣${(App.Utils.releaseRestricted(slave)) ? `, making the rule restricting ${his} sexual outlets superfluous` : ``}.`);
							slave.need = 0;
						} else if (slave.energy <= 20) {
							r.push(`性冷淡，对达到高潮没什么兴趣${(App.Utils.releaseRestricted(slave)) ? `, making the rule restricting ${his} sexual outlets superfluous` : ``}.`);
							slave.need = 0;
						} else if (slave.need < App.EndWeek.saVars.needCapPerSlave[slave.ID] * 0.5) {
							if (slave.devotion <= 20) {
								r.push(`尽管${his}不情愿，仍因被挤奶而达到高潮，<span class="hotpink">使${him}逐渐习惯于性奴役。</span>`);
								slave.devotion += 1;
								if (slave.trust >= -20 && slave.devotion <= 20) {
									r.push(`${He}因高潮而憎恨${himself}，也知道食物中的温和催情剂正迫使${his}产生性兴奋，<span class="gold">令${him}恐惧。</span>`);
									slave.trust -= 1;
								}
								slave.need -= 20;
							} else if (release.masturbation === 0) {
								r.push(`因不再被挤奶而得到释放，所以禁止自慰对 ${him} 来说影响不大。`);
								slave.need -= 20;
							} else {
								r.push(`因不再被挤奶而得到释放，所以 ${he} 不再频繁地自慰。`);
								slave.need -= 20;
							}
						} else {
							r.push(App.SlaveAssignment.nonAssignmentRelease(slave));
						}

						r.push(App.EndWeek.Rules.speechRules(slave));
						let adequateConditions;
						if (slave.devotion <= 20) {
							switch (V.dairyDecoration) {
								case "Degradationist":
									r.push(`恶劣的生活条件<span class="hotpink">迫使${him}逐渐习惯</span>于……的日常`);
									if (slave.trust > 20) {
										r.push(`奴役以及<span class="gold">让${him}意识到${his}的体液比${his}的生命更有价值。</span>`);
										slave.trust -= 3;
									} else {
										r.push(`奴隶制，而<span class="gold">提醒${him}，${he}不过是一头奶牛罢了。</span>`);
										slave.trust -= 1;
									}
									slave.devotion += 1;
									break;
								case "Subjugationist":
								case "Supremacist":
									r.push(`简朴的居住条件<span class="hotpink">使${him}习惯于</span>……的日常作息`);
									if (slave.trust > 20) {
										r.push(`奴隶制，以及 <span class="gold">让 ${him} 时刻意识到 ${his} 卑微的地位。</span>`);
										slave.trust -= 1;
									} else {
										r.push(`slavery.`);
									}
									slave.devotion += 1;
									break;
								case "Arabian Revivalist":
								case "Aztec Revivalist":
								case "Chattel Religionist":
								case "Chinese Revivalist":
								case "Edo Revivalist":
								case "Egyptian Revivalist":
								case "Roman Revivalist":
								case "Neo-Imperialist":
								case "Antebellum Revivalist":
									r.push(`简朴的生活条件和日常劳役<span class="hotpink">使${him}习惯</span>了奴隶生活的常规。`);
									slave.devotion += 1;
									break;
								default:
									r.push(`合理的居住条件让 ${him} 能在一天的劳作后放松下来，或者说，如果 ${his} 的话。`);
									if (slave.lactation) {
										r.push(`breasts`);
										if (slave.balls) {
											r.push(`and`);
										}
									}
									if (slave.balls) {
										r.push(`balls`);
									}
									r.push(`……不那么疼了，不会时刻提醒${him}${his}作为奶牛的角色。`);
									if (slave.pregKnown && V.dairyPregSetting >= 1 && slave.bellyPreg >= 1500) {
										r.push(`Getting comfortable`);
										let belly;
										if (slave.bellyPreg >= 750000) {
											belly = bellyAdjective(slave);
											r.push(`带着紧绷的、${belly}的腹部，收缩的小腿让它随时要炸开。`);
										} else if (slave.bellyPreg >= 600000) {
											belly = bellyAdjective(slave);
											r.push(`有着不断颤抖的${belly}肚子，里面塞满了蜷缩的小牛`);
										} else if (slave.bellyPreg >= 450000) {
											belly = bellyAdjective(slave);
											r.push(`有着${belly}的肚子，被蜷缩的小腿塞得满满当当`);
										} else if (slave.bellyPreg >= 150000) {
											r.push(`带着${his}契约怀孕的巨大隆起`);
										} else if (slave.bellyPreg >= 120000) {
											r.push(`一边怀着如此巨大的牛犊身孕`);
										} else if (slave.bellyPreg >= 10000) {
											r.push(`同时大腹便便地怀着`);
											if (slave.pregType > 1) {
												r.push(`contracted children`);
											} else {
												r.push(`a contracted child`);
											}
										} else if (slave.bellyPreg >= 5000) {
											r.push(`带有 ${his} 契约怀孕`);
										} else {
											r.push(`带着怀孕的微微隆起`);
										}
										r.push(`也沉重地压在 ${his} 心头`);
										if (slave.bellyPreg >= 120000) {
											r.push(`心思，不过${he}常常沉浸在自己如此充满活力的感觉中。`);
										} else {
											r.push(`心思。`);
										}
									}
							}
						} else {
							switch (V.dairyDecoration) {
								case "Degradationist":
									if (slave.trust > 40) {
										r.push(`${V.dairyName} <span class="gold">恶劣的生活条件让${him}意识到，${his}的体液对你而言比${his}的生命更有价值。</span>`);
										slave.trust -= 3;
									} else if (slave.trust > 10) {
										r.push(`${V.dairyName} <span class="gold">恶劣的生活条件让${him}意识到，${he}作为人对你毫无价值</span>，并迫使${him}接受${he}不过是一头低贱的母牛。`);
										slave.trust -= 2;
									}
									break;
								case "Subjugationist":
								case "Supremacist":
									if (slave.trust > 40) {
										r.push(`${V.dairyName} <span class="gold">简陋的生活条件提醒${him}不要对${his}的生活过于安逸</span>。`);
										slave.trust -= 2;
									} else if (slave.trust > 10) {
										r.push(`${V.dairyName} <span class="gold">简陋的生活条件让${him}牢记${his}的地位。</span>`);
										slave.trust -= 1;
									}
									break;
								case "Arabian Revivalist":
								case "Aztec Revivalist":
								case "Chattel Religionist":
								case "Chinese Revivalist":
								case "Edo Revivalist":
								case "Egyptian Revivalist":
								case "Roman Revivalist":
									r.push(`${V.dairyName}的居住条件可能简陋，但绝不意味着会让人不舒服。`);
									adequateConditions = 1;
									break;
								case "Antebellum Revivalist":
									r.push(`${He}喜欢${his}在${V.dairyName}宿舍里的私人空间，哪怕那地方像个牲口棚隔间。`);
									adequateConditions = 1;
									break;
								default:
									r.push(`${He}喜欢在${V.dairyName}的宿舍里保有自己的${his}个人空间，哪怕只是一个隔间。`);
							}
						}
						if (slave.rules.living === "luxurious") {
							r.push(`它会在每次${he}入睡时提供<span class="health inc">令人满足的休息</span>。`);
						} else if (slave.rules.living === "spare") {
							if (slave.devotion > 20) {
								if (adequateConditions) {
									r.push(`它们<span class="health inc">相当令人放松</span>`);
								} else {
									r.push(`They suffice`);
								}
								r.push(`给那些安分守己的母牛。`);
							} else {
								if (adequateConditions) {
									r.push(`如果欣赏得当，甚至可以算得上令人放松。`);
								} else {
									r.push(`它们勉强够用，但前提是得到妥善利用。`);
								}
							}
						} else {
							r.push(`It provides`);
							if (slave.devotion > 20) {
								r.push(`<span class="health inc">绰绰有余的休息</span>，足以让一头想放松身心的快乐奶牛惬意无比。`);
							} else {
								r.push(`<span class="health inc">充足的休息，</span>但只给懂得珍惜自己所拥有的奶牛。`);
							}
						}

						if (slave.rules.rest === "mandatory") {
							if (slave.devotion <= 20) {
								r.push(`每周获得一天休息会<span class="mediumaquamarine">培养出自由感</span>，这是奴隶不该有的。`);
								slave.trust += 3;
							} else {
								r.push(`${He} 感激每周能有一天的休息，并视之为 ${he} 拥有一位<span class="mediumaquamarine">体贴的${getWrittenTitle(slave)}的迹象。</span>`);
								slave.trust += 1;
							}
						} else if (slave.slaveUsedRest) {
							if (slave.rules.rest === "permissive") {
								if (slave.devotion <= 20) {
									r.push(`${He}'s permitted to rest whenever ${he} feels even the slightest bit tired; <span class="mediumaquamarine">a privilege not lost on ${him}.</span>`);
									slave.trust += 2;
								} else {
									r.push(`${He} <span class="hotpink">喜欢</span>你<span class="mediumaquamarine">足够关心</span>，让 ${him} 在 ${he} 累了的时候休息。`);
									slave.devotion += 1;
									slave.trust += 1;
								}
							} else if (slave.rules.rest === "restrictive") {
								if (slave.devotion <= -20) {
									r.push(`${He}'允许在疲劳出现时休息，但不足以消除疲劳 ${his} tiredness; ${he} feels this <span class="gold">deprivation</span> is intentional.`);
									slave.trust -= 1;
								} else if (slave.devotion <= 20) {
									r.push(`允许 ${He} 在疲惫时休息，而 <span class="hotpink">明白</span>这与其说是为了 ${his} 的福祉，不如说是为了防止 ${him} 变得低效。`);
									slave.devotion += 1;
								} else {
									r.push(`${He}被允许在感到疲劳时休息，并且<span class="mediumaquamarine">感激</span>你允许${him}享有这一特权，以便${he}能更好地为你服务。`);
									slave.trust += 1;
								}
							} else if (slave.rules.rest === "cruel") {
								if (slave.devotion <= -20) {
									r.push(`${He} <span class="gold">害怕</span>，认为${he}能得到任何休息时间的唯一原因，只是为了延长你对${him}的折磨。`);
									slave.trust -= 3;
								} else if (slave.devotion <= 20) {
									r.push(`你让${him}累到筋疲力尽，只在${him}濒临崩溃时才允许${him}休息。${He} <span class="gold">担心</span>这种<span class="mediumorchid">残酷</span>只是开始。`);
									slave.trust -= 3;
									slave.devotion -= 3;
								} else {
									r.push(`只有在濒临崩溃时才被允许休息，这<span class="mediumorchid">动摇了${his}对你的信念</span>些许。`);
									slave.devotion -= 2;
								}
							}
						}

						r.push(App.EndWeek.Rules.consentRules(slave));

						if (slave.attrKnown === 0) {
							if (assistantHasSeenSexuality) {
								slave.attrKnown = 1;
								r.push(`${capFirstChar(V.assistant.name)}一直在观察${him}，同时${he}正在被挤奶，试图判断${his}的性取向。看起来${he}是`);
								r.push(App.EndWeek.Rules.attractionDiscovery(slave));
							}
						}

						r.push(App.SlaveAssignment.rewardAndPunishment(slave));
					}
					break;
				case Job.FARMER:
					slave.need -= L.farmyard * 5;
					if (slave.energy <= 20) {
						r.push(`性冷淡，对达到高潮没什么兴趣${(App.Utils.releaseRestricted(slave)) ? `, making the rule restricting ${his} sexual outlets superfluous` : ``}.`);
						slave.need = 0;
					} else if (slave.need < App.EndWeek.saVars.needCapPerSlave[slave.ID] * 0.5) {
						if (release.masturbation === 0) {
							r.push(`在执行 ${his} 的职责时达到高潮，因此禁止自慰对 ${him} 来说并不困扰。`);
							slave.need -= 20;
						} else {
							r.push(`在执行${his}职责时达到高潮，因此${he}不常感到有释放的需要。`);
							slave.need -= 20;
						}
					} else {
						r.push(App.SlaveAssignment.nonAssignmentRelease(slave));
					}

					r.push(`${He}对${his}在${V.farmyardName}的私人房间<span class="hotpink">非常满意</span>，并且因为<span class="mediumaquamarine">把${him}交由其管理，<span class="mediumaquamarine">对你</span>多了一点信任。`);
					slave.devotion += 1;
					slave.trust += 1;

					if (slave.slaveUsedRest) {
						r.push(`${He} 被允许在一周中短暂休息，以帮助缓解 ${his} 不断累积的疲惫，不过这会限制 ${his} 的效果。`);
					}

					r.push(App.EndWeek.Rules.consentRules(slave));

					if (slave.attrKnown === 0) {
						if (assistantHasSeenSexuality) {
							slave.attrKnown = 1;
							r.push(`${capFirstChar(V.assistant.name)}一直在${he}照料牛群时监视${him}，分析${his}的偏好。看来${he}是`);
							r.push(App.EndWeek.Rules.attractionDiscovery(slave));
						}
					}

					if (slave.rules.lactation === "induce") {
						r.push(`每当${he}从${his}的职责中抽出空闲时间，${he}就会利用这段时间按摩${his}的乳房，并揉弄${his}的乳头。`);
						r.push(induceLactation(slave, 2));
						if (slave.lactation === 1) {
							slave.rules.lactation = "maintain";
						}
					} else if (slave.rules.lactation === "maintain") {
						if (V.servantMilkers === 1) {
							milkResult = App.SlaveAssignment.getMilked(slave, 0.25);
							r.push(`${His} 的职责让 ${him} 忙个不停，但 ${he}`);
							if (slave.fetish === Fetish.BOOBS) {
								r.push(`eagerly`);
							}
							r.push(`只要${he}一有机会就会使用顶层公寓的挤奶器，一周产出${milkResult.milk}升乳汁，出售后获得<span class="yellowgreen">${cashFormat(milkResult.milkSale)}.</span>`);
						} else {
							r.push(`每当${he}从${his}的职责中抽出空闲时间，${he}就会花时间把${his}的乳房彻底挤一遍，以保持${his}的泌乳旺盛，为你所用。`);
							slave.lactationDuration = 2;
							slave.boobs -= slave.boobsMilk;
							slave.boobsMilk = 0;
						}
					}

					r.push(App.SlaveAssignment.rewardAndPunishment(slave));
					break;
				case Job.FARMYARD:
					if (slave.devotion < -50) {
						r.push(`非常不开心，以至于${he}对获得高潮没什么兴趣${(App.Utils.releaseRestricted(slave)) ? `, making the rule restricting ${his} sexual outlets superfluous` : ``}.`);
						slave.need = 0;
					} else if (slave.energy <= 20) {
						r.push(`性冷淡，对达到高潮没什么兴趣${(App.Utils.releaseRestricted(slave)) ? `, making the rule restricting ${his} sexual outlets superfluous` : ``}.`);
						slave.need = 0;
					} else if (slave.need < App.EndWeek.saVars.needCapPerSlave[slave.ID] * 0.5) {
						if (slave.devotion <= 20) {
							r.push(`尽管${his}不情愿，仍从做农场工人中获得快感，<span class="hotpink">使${him}习惯于性奴役。</span>`);
							slave.devotion += 1;
							if (slave.trust >= -20 && slave.devotion <= 20) {
								r.push(`${He}因高潮而憎恨${himself}，也知道食物中的温和催情剂正迫使${his}产生性兴奋，<span class="gold">令${him}恐惧。</span>`);
								slave.trust -= 1;
							}
							slave.need -= 20;
						} else if (release.masturbation === 0) {
							r.push(`因为作为农场工人工作后会达到高潮，所以被禁止自慰对 ${him} 来说影响不大。`);
							slave.need -= 20;
						} else {
							r.push(`因为作为农场工人工作后会达到高潮，所以 ${he} 不觉得需要频繁自慰。`);
							slave.need -= 20;
						}
					} else {
						r.push(App.SlaveAssignment.nonAssignmentRelease(slave));
					}

					r.push(App.EndWeek.Rules.speechRules(slave));

					if (slave.devotion <= 20) {
						switch (V.farmyardDecoration) {
							case "Degradationist":
								r.push(`恶劣的生活条件<span class="hotpink">迫使${him}逐渐习惯</span>于……的日常`);
								if (slave.trust > 20) {
									r.push(`奴隶制，并且<span class="gold">让${him}明白，${his}在田间劳作比${his}的性命更有价值。</span>`);
									slave.trust -= 3;
								} else {
									r.push(`奴隶制和 <span class="gold"> 提醒 ${him}，${he} 不过是一件农具。</span>`);
									slave.trust -= 1;
								}
								slave.devotion += 1;
								break;
							case "Subjugationist":
							case "Supremacist":
								r.push(`简朴的居住条件<span class="hotpink">使${him}习惯于</span>……的日常作息`);
								if (slave.trust > 20) {
									r.push(`奴隶制，以及 <span class="gold">让 ${him} 时刻意识到 ${his} 卑微的地位。</span>`);
									slave.trust -= 1;
								} else {
									r.push(`slavery.`);
								}
								slave.devotion += 1;
								break;
							case "Arabian Revivalist":
							case "Aztec Revivalist":
							case "Chattel Religionist":
							case "Chinese Revivalist":
							case "Edo Revivalist":
							case "Egyptian Revivalist":
							case "Neo-Imperialist":
							case "Antebellum Revivalist":
								r.push(`简朴的生活条件和日常劳役<span class="hotpink">使${him}习惯</span>了奴隶生活的常规。`);
								slave.devotion += 1;
								break;
							case "Roman Revivalist":
								r.push(`${He}对${his}安逸的居住条件<span class="hotpink">很满意</span>，并因此<span class="mediumaquamarine">对你更加信任</span>。`);
								slave.devotion += 2;
								slave.trust += 2;
								break;
							default:
								r.push(`合理的居住条件让${him}在工作一天后得以放松。`);
								if (slave.pregKnown && V.farmyardPregSetting >= 1 && slave.bellyPreg >= 1500) {
									r.push(`Getting comfortable`);
									let belly;
									if (slave.bellyPreg >= 750000) {
										belly = bellyAdjective(slave);
										r.push(`有着紧绷、${belly}的肚子，仿佛随时会胀破`);
									} else if (slave.bellyPreg >= 600000) {
										belly = bellyAdjective(slave);
										r.push(`伴着不断颤抖、被填得满满的${belly}肚子`);
									} else if (slave.bellyPreg >= 450000) {
										belly = bellyAdjective(slave);
										r.push(`肚子被${belly}撑得过饱`);
									} else if (slave.bellyPreg >= 150000) {
										r.push(`带着${his}怀孕造成的巨大隆起`);
									} else if (slave.bellyPreg >= 120000) {
										r.push(`当孕肚如此巨大时`);
									} else if (slave.bellyPreg >= 10000) {
										r.push(`同时大腹便便地怀着`);
										if (slave.pregType > 1) {
											r.push(`children`);
										} else {
											r.push(`a child`);
										}
									} else if (slave.bellyPreg >= 5000) {
										r.push(`with ${his} pregnancy`);
									} else {
										r.push(`带着怀孕的微微隆起`);
									}
									r.push(`也沉重地压在 ${his} 心头`);
									if (slave.bellyPreg >= 120000) {
										r.push(`心思，不过${he}常常沉浸在自己如此充满活力的感觉中。`);
									} else {
										r.push(`心思。`);
									}
								}
						}
					} else {
						switch (V.farmyardDecoration) {
							case "Degradationist":
								if (slave.trust > 40) {
									r.push(`${V.farmyardName} <span class="gold">的恶劣生活条件提醒${him}，${his}在田间劳作对你而言比${his}的生命更有价值。</span>`);
									slave.trust -= 3;
								} else if (slave.trust > 10) {
									r.push(`${V.farmyardName} <span class="gold">的恶劣生活条件提醒${him}，${he}作为一个人对你而言毫无价值</span>，并迫使${him}接受${he}不过是个低贱的农夫。`);
									slave.trust -= 2;
								}
								break;
							case "Subjugationist":
							case "Supremacist":
								if (slave.trust > 40) {
									r.push(`${V.farmyardName} <span class="gold">简陋的生活条件提醒${him}不要对${his}的生活过于安逸</span>。`);
									slave.trust -= 2;
								} else if (slave.trust > 10) {
									r.push(`${V.farmyardName} <span class="gold">简陋的生活条件让${him}时刻清楚${his}的地位。</span>`);
									slave.trust -= 1;
								}
								break;
							case "Arabian Revivalist":
							case "Aztec Revivalist":
							case "Chattel Religionist":
							case "Chinese Revivalist":
							case "Edo Revivalist":
							case "Egyptian Revivalist":
							case "Neo-Imperialist":
								r.push(`${V.farmyardName}的生活条件或许简朴，但绝非有意让人感到不适。`);
								break;
							case "Roman Revivalist":
								r.push(`${He}对${his}舒适的居住条件感到<span class="hotpink">非常满意</span>，并因此<span class="mediumaquamarine">更加信任你</span>。`);
								slave.devotion += 2;
								slave.trust += 2;
								break;
							case "Antebellum Revivalist":
								r.push(`${V.farmyardName}的奴隶住所确实简陋，但并非特别难受。`);
								break;
							default:
								r.push(`${He}喜欢${his}在${V.farmyardName}宿舍里的私人空间，哪怕那只是个小房间。`);
						}
					}

					r.push(App.EndWeek.Rules.consentRules(slave));

					if (slave.attrKnown === 0) {
						if (assistantHasSeenSexuality) {
							slave.attrKnown = 1;
							r.push(`${capFirstChar(V.assistant.name)}一直在观察${him}，看${he}如何照料农作物和牲畜，试图揣测${his}的性取向。看来${he}是`);
							r.push(App.EndWeek.Rules.attractionDiscovery(slave));
						}
					}

					if (slave.rules.lactation === "induce") {
						r.push(`${He} 使用连接到 ${his} 胸部的一对自动吸乳器完成 ${his} 的日常任务，以帮助增加 ${his} 的泌乳量。`);
						r.push(induceLactation(slave, 6));
						if (slave.lactation === 1) {
							slave.rules.lactation = "maintain";
						}
					} else if (slave.rules.lactation === "maintain") {
						r.push(`${He} 使用连接在 ${his} 胸部的一对自动吸乳器完成 ${his} 的日常任务，以保持 ${him} 高效且疲惫。`);
						slave.lactationDuration = 2;
						slave.boobs -= slave.boobsMilk;
						slave.boobsMilk = 0;
					}

					r.push(App.SlaveAssignment.rewardAndPunishment(slave));
					break;
				case Job.CONCUBINE:
					if (slave.energy <= 20) {
						r.push(`性冷淡，对获得高潮没什么兴趣，这让${him}能专心让你达到高潮。`);
						slave.need = 0;
					} else {
						r.push(`每天得到的你的关注比其他任何奴隶都多，让${him}彻底满足。`);
						slave.need = 0;
					}

					/*
					FIXME mirror
					if (V.masterSuiteUpgradeLuxury > 0) {
						S.Concubine.devotion += 4;
						S.Concubine.trust += 4;
					} else {
						S.Concubine.devotion += 2;
						S.Concubine.trust += 2;
					}
					*/

					if (slave.attrKnown === 0) {
						if (assistantHasSeenSexuality) {
							slave.attrKnown = 1;
							r.push(`${capFirstChar(V.assistant.name)}一直在观察${him}，看${he}如何逗${himself}开心，并分析${his}的喜好。看来${he}是`);
							r.push(App.EndWeek.Rules.attractionDiscovery(slave));
						}
					}

					if (slave.rules.lactation === "induce") {
						r.push(`${He} 花费 ${his} 的时间远离你，热切地工作以诱导泌乳，渴望与你一起享受。`);
						r.push(induceLactation(slave, 9));
						if (slave.lactation === 1) {
							slave.rules.lactation = "maintain";
						}
					} else if (slave.rules.lactation === "maintain") {
						r.push(`${He} 不需要做任何事情来维持 ${his} 的泌乳，因为您每晚都会亲自照料。`);
						slave.lactationDuration = 2;
						slave.boobs -= slave.boobsMilk;
						slave.boobsMilk = 0;
					}

					r.push(App.SlaveAssignment.rewardAndPunishment(slave));
					break;
				case Job.MASTERSUITE:
					if (slave.devotion < -50) {
						r.push(`非常不快，${he}几乎没有兴致达到高潮。`);
						slave.need = 0;
					} else if (slave.energy <= 20) {
						r.push(`性冷淡，对获得快感没什么兴趣。`);
						slave.need = 0;
					} else if (V.masterSuiteUpgradeLuxury === 2 && L.masterSuite > 3) {
						r.push(`从不满足，因为fuckpit里有这么多动作。`);
						slave.need -= 80;
					} else if (slave.need < App.EndWeek.saVars.needCapPerSlave[slave.ID] * 0.5) {
						if (slave.devotion <= 20) {
							r.push(`尽管${his}不情愿，仍定期让其发泄，<span class="hotpink">使${him}习惯了性奴役。</span>`);
							slave.devotion += 1;
							if (slave.trust >= -20 && slave.devotion <= 20) {
								r.push(`${He}因高潮而憎恨${himself}，也知道食物中的温和催情剂正迫使${his}产生性兴奋，<span class="gold">令${him}恐惧。</span>`);
								slave.trust -= 1;
							}
							slave.need -= 20;
						} else if (release.masturbation === 0) {
							r.push(`经常自慰，因此被禁止自慰对${him}影响不大。`);
							slave.need -= 20;
						} else {
							r.push(`定期得到性满足，所以 ${he} 觉得没必要去寻求发泄。`);
							slave.need -= 20;
						}
					} else {
						if (slave.devotion <= 20) {
							r.push(`有时需要你的一点额外关注，<span class="hotpink"> 让 ${him} 习惯于性奴役。</span>`);
							slave.devotion += 1;
							if (slave.trust >= -20 && slave.devotion <= 20) {
								r.push(`${He}憎恨${himself}在你的触碰下达到高潮，而且知道食物中的温和催情剂正在迫使${his}性兴奋，<span class="gold">这令${him}恐惧</span>。`);
								slave.trust -= 1;
							}
							slave.need -= 40;
						} else {
							r.push(`有时需要多一点性方面的关注，不过你并不介意把它给 ${him}。`);
							slave.need -= 40;
						}
					}

					r.push(App.EndWeek.Rules.speechRules(slave));

					/*
					FIXME mirror
					if (V.masterSuiteUpgradeLuxury === 1) {
						if (slave.devotion <= 95) {
							slave.devotion += 2;
						}
						if (slave.trust < 60) {
							slave.trust++;
						}
					} else if (V.masterSuiteUpgradeLuxury === 2) {
						if (slave.energy > 90) {
							if (slave.devotion <= 95) {
								slave.devotion += 2;
							}
							if (slave.trust <= 95) {
								slave.trust += 2;
							}
						} else {
							if (slave.devotion <= 60) {
								slave.devotion++;
							}
							if (slave.trust < 60) {
								slave.trust++;
							}
						}
					} else {
						if (slave.devotion <= 20 && slave.trust >= -20) {
							slave.devotion -= 2;
							slave.trust -= 5;
						} else if (slave.devotion <= 60) {
							slave.devotion += 2;
						} else if (slave.devotion > 60) {
							slave.devotion -= 2;
						}
						if (slave.trust < 60) {
							slave.trust++;
						}
					}
					*/

					if (slave.attrKnown === 0) {
						if (assistantHasSeenSexuality) {
							slave.attrKnown = 1;
							r.push(`${capFirstChar(V.assistant.name)}一直在监视${him}，在${he}高潮时分析${his}的性取向。看起来${he}是`);
							r.push(App.EndWeek.Rules.attractionDiscovery(slave));
						}
					}

					if (slave.rules.lactation === "induce") {
						r.push(`当你有空闲时间时，你会按摩 ${his} 的乳房，并努力刺激 ${his} 的乳头以促使 ${his} 的泌乳。`);
						r.push(induceLactation(slave, 2));
						if (slave.lactation === 1) {
							slave.rules.lactation = "maintain";
						}
					} else if (slave.rules.lactation === "maintain") {
						if (slave.devotion > 20) {
							if (slave.fetish === Fetish.BOOBS) {
								r.push(`${He}在你满足${his}的口味时，会利用${his}的乳房，轻松地维持${his}的乳汁分泌不减少。`);
							} else {
								r.push(`你找到办法好好利用${his}的奶水，实在用不上时，就亲自确保${he}被排空并保持舒适。`);
							}
						} else if (slave.devotion >= -20) {
							if (slave.fetish === Fetish.BOOBS) {
								r.push(`${He} 对床上的乳房游戏做出积极反应，向 ${his} 保证泌乳不会停止。`);
							} else {
								r.push(`你在前戏中专注于 ${his} 的乳房，确保 ${he} 继续为你产奶。`);
							}
						} else {
							r.push(`你确保${he}持续分泌乳汁。`);
						}
						slave.lactationDuration = 2;
						slave.boobs -= slave.boobsMilk;
						slave.boobsMilk = 0;
					}

					r.push(App.SlaveAssignment.rewardAndPunishment(slave));
					break;
				case Job.HEADGIRLSUITE:
					if (slave.devotion < -50) {
						r.push(`很不高兴，以至于${he}没什么兴趣达到高潮，不过${S.HeadGirl.slaveName}也不在乎。`);
						slave.need = 0;
					} else if (slave.energy <= 20) {
						r.push(`性冷淡，对获得高潮没什么兴趣，不过这并不能阻止${S.HeadGirl.slaveName}。`);
						slave.need = 0;
					} else if (slave.need < App.EndWeek.saVars.needCapPerSlave[slave.ID] * 0.5) {
						if (slave.devotion <= 20) {
							r.push(`尽管${his}不情愿，仍与${S.HeadGirl.slaveName}一起高潮，<span class="hotpink">使${him}逐渐习惯于性奴役。</span>`);
							slave.devotion += 1;
							if (slave.trust >= -20 && slave.devotion <= 20) {
								r.push(`${He}因高潮而憎恨${himself}，也知道食物中的温和催情剂正迫使${his}产生性兴奋，<span class="gold">令${him}恐惧。</span>`);
								slave.trust -= 1;
							}
							slave.need -= 20;
						} else if (release.masturbation === 0) {
							r.push(`和 ${S.HeadGirl.slaveName} 一起达到高潮，因此禁止自慰对 ${him} 来说影响不大。`);
							slave.need -= 20;
						} else {
							r.push(`与${S.HeadGirl.slaveName}一起达到高潮，因此${he}不常感到有释放的需要。`);
							slave.need -= 20;
						}
					} else {
						r.push(`要么和${S.HeadGirl.slaveName}一起获得性满足，要么只能忍受性挫败。`);
					}

					r.push(App.EndWeek.Rules.speechRules(slave));

					if (slave.devotion <= 20) {
						r.push(`${He}与${S.HeadGirl.slaveName}同住一间房，有时还同床。不过你的女班长防止${his}因此得意忘形。`);
					} else {
						r.push(`${He}喜欢与${S.HeadGirl.slaveName}同住一间房，有时还同床。`);
					}

					if (slave.attrKnown === 0) {
						if (assistantHasSeenSexuality) {
							slave.attrKnown = 1;
							r.push(`${capFirstChar(V.assistant.name)}一直在监视${him}，当${he}与你的首席女孩共度时光时，分析${his}的性取向。看起来${he}是`);
							r.push(App.EndWeek.Rules.attractionDiscovery(slave));
						}
					}

					if (slave.rules.lactation === "induce") {
						if (S.HeadGirl.fetish === Fetish.BOOBS) {
							r.push(`你的首席女孩喜欢玩弄${his}的乳房，这使得${he}开始泌乳成为不可避免的事情。`);
						} else {
							r.push(`${He} 使用连接到 ${his} 胸部的一对自动吸乳器完成 ${his} 的日常任务，以帮助增加 ${his} 的泌乳量。`);
						}
						r.push(induceLactation(slave, 4));
						if (slave.lactation === 1) {
							slave.rules.lactation = "maintain";
						}
					} else if (slave.rules.lactation === "maintain") {
						if (S.HeadGirl.fetish === Fetish.BOOBS) {
							r.push(`你的头女孩喜欢玩弄 ${his} 的胸部，彻底吸干 ${him} 的乳汁，并鼓励 ${his} 继续泌乳。`);
						} else {
							r.push(`${He}利用${his}的泌乳来满足你作为头女生的要求，如果不需要的话，就晚上用一对自动吸乳器来度过时光。`);
						}
						slave.lactationDuration = 2;
						slave.boobs -= slave.boobsMilk;
						slave.boobsMilk = 0;
					}

					r.push(App.SlaveAssignment.rewardAndPunishment(slave));
					break;
				default:
					if (slave.devotion < -50) {
						r.push(`非常不开心，以至于${he}对获得高潮没什么兴趣${(App.Utils.releaseRestricted(slave)) ? `, making the rule restricting ${his} sexual outlets superfluous` : ``}.`);
						slave.need = 0;
					} else if (slave.energy <= 20) {
						r.push(`性冷淡，对达到高潮没什么兴趣${(App.Utils.releaseRestricted(slave)) ? `, making the rule restricting ${his} sexual outlets superfluous` : ``}.`);
						slave.need = 0;
					} else if (slave.need < App.EndWeek.saVars.needCapPerSlave[slave.ID] * 0.5) {
						if (slave.devotion <= 20) {
							r.push(`尽管${his}不情愿，${him}还是在工作时高潮了，<span class="hotpink">使${him}习惯于性奴役。</span>`);
							slave.devotion += 1;
							if (slave.trust >= -20 && slave.devotion <= 20) {
								r.push(`${He}因高潮而憎恨${himself}，也知道食物中的温和催情剂正迫使${his}产生性兴奋，<span class="gold">令${him}恐惧。</span>`);
								slave.trust -= 1;
							}
						} else if (release.masturbation === 0) {
							r.push(`在工作中就能达到高潮，所以被禁止自慰对${him}来说影响不大。`);
						} else {
							r.push(`在工作中就能达到高潮，所以${he}并不觉得需要频繁自慰。`);
						}
						slave.need -= 20;
					} else {
						// allowed to get off with other slaves, but not given a specific subslave...try to use the shared ones before going further
						if (release.slaves === 1 && slave.assignment !== Job.SUBORDINATE && !App.EndWeek.saVars.subSlaveMap.get(slave.ID) && App.EndWeek.saVars.subSlaveRatio > 0) {
							slave.need -= Math.min(50 * App.EndWeek.saVars.subSlaveRatio, slave.need);
							r.push(`经常利用顶层公寓的下属奴隶来满足${his}`);
							if (slave.need > 0) {
								r.push(`性需求，但这还不够；${he}`);
							} else {
								r.push(`sexual need.`);
							}
						}
						if (slave.need > 0) {
							r.push(App.SlaveAssignment.nonAssignmentRelease(slave));
						}
					}

					r.push(App.EndWeek.Rules.speechRules(slave));

					if (slave.assignment !== Job.HEADGIRL && slave.assignment !== Job.BODYGUARD) {
						if (V.roomsPopulation > V.rooms) {
							if (slave.rules.living === "luxurious") {
								r.push(`顶层公寓的单间已经住不下<span class="yellow">这么多奴隶，</span>于是${he}搬进了宿舍。`);
								slave.rules.living = "normal";
								penthouseCensus();
							}
						}
					}

					if (slave.devotion <= 20) {
						if (slave.rules.living === "spare") {
							r.push(`简朴的居住条件<span class="hotpink">使${him}习惯于</span>……的日常作息`);
							if (slave.trust > 20) {
								r.push(`奴隶制，以及 <span class="gold">让 ${him} 时刻意识到 ${his} 卑微的地位。</span>`);
								slave.trust -= 1;
							} else {
								r.push(`slavery.`);
							}
							slave.devotion += 1;
						} else if (slave.rules.living === "normal") {
							r.push(`合理的居住条件让${him}能够<span class="mediumaquamarine">感到自食其力。</span>`);
							slave.trust += 1;
						} else {
							r.push(`奢华的生活条件促使${him}<span class="mediumaquamarine">感到体面。</span>`);
							slave.trust += 2;
						}
					} else {
						if (slave.ID === V.HeadGirlID && V.HGSuite === 1) {
							r.push(`${He}对${his}的套房<span class="hotpink">非常满意</span>，并因为提供了它而<span class="mediumaquamarine">更加信任</span>你一点。`);
							slave.devotion += 1;
							slave.trust += 1;
						} else if (slave.ID === V.BodyguardID && V.dojo <= 1) {
							r.push(`${He} 很少离开您的身边，几乎不会用到 ${his} 的居住空间。`);
						} else if (slave.rules.living === "luxurious") {
							r.push(`${He} 对 ${his} 的小房间感到 <span class="hotpink">非常满意</span>，并且因为提供了它，<span class="mediumaquamarine">信任</span>你多了一点。`);
							slave.devotion += 1;
							slave.trust += 1;
						} else if (slave.rules.living === "normal") {
							r.push(`${He}喜欢宿舍里${his}的个人空间。`);
						} else if (slave.trust > 40) {
							r.push(`简朴的生活条件<span class="gold">提醒${him}不要对${his}的生活过于安逸</span>。`);
							slave.trust -= 2;
						} else if (slave.trust > 10) {
							r.push(`简陋的居住条件<span class="gold">让${him}意识到${his}的处境。</span>`);
							slave.trust -= 1;
						} else {
							r.push(`${He}已经习惯了最低限度的生活条件，所以${he}并不为此烦恼。`);
						}
					}
					if ([Job.HOUSE, Job.MILKED, Job.FUCKTOY, Job.PUBLIC, Job.WHORE, Job.FARMYARD, Job.GLORYHOLE].includes(slave.assignment)) {
						if (slave.rules.living === "luxurious") {
							if (slave.devotion <= 20) {
								r.push(`They provide`);
							} else {
								r.push(`It provides a`);
							}
							r.push(`<span class="health inc">令人满足的休息</span>，每当${he}入睡时。`);
						} else if (slave.rules.living === "spare") {
							if (slave.devotion > 20 && slave.trust <= 10) {
								r.push(`然而，它们并不能提供多少休息。`);
							} else {
								r.push(`然而，它们即使有用，也只能提供微薄的休息。`);
							}
						} else {
							if (slave.devotion <= 20) {
								r.push(`They provide`);
							} else {
								r.push(`It provides`);
							}
							if (slave.devotion > 20) {
								r.push(`<span class="health inc">充足的休息</span>对于一个懂得管理${his}时间的${girl}来说。`);
							} else {
								r.push(`<span class="health inc">充足的休息，</span>但对缺乏时间管理的奴隶来说还不够。`);
							}
						}
					}

					if (slave.rules.living !== "luxurious") {
						if (V.dormitoryPopulation > V.dormitory) {
							const dormPop = V.dormitoryPopulation - V.dormitory;
							r.push(`奴隶宿舍是`);
							if (dormPop <= 5) {
								r.push(`<span class="yellow">有些拥挤。</span> 轻微的不便`);
								if (slave.trust > 20) {
									r.push(`<span class="gold">使${his}对你的信任</span>略有降低。`);
									slave.trust -= 2;
								} else {
									r.push(`<span class="mediumorchid">使你的地位</span>在${his}心目中略有降低。`);
									slave.devotion -= 2;
								}
							} else if (dormPop <= 10) {
								r.push(`<span class="yellow">严重过度拥挤。</span> 持续不断的困难`);
								if (slave.trust > 20) {
									r.push(`<span class="gold">降低${his}对你的信任</span>`);
									slave.trust -= 3;
								} else {
									r.push(`<span class="mediumorchid">降低你</span>在${his}心目中的评价`);
									slave.devotion -= 3;
								}
								r.push(`而且<span class="health dec">对${him}不好，</span>因为在那里很难休息。`);
								healthDamage(slave, 2);
							} else {
								r.push(`<span class="yellow">极度拥挤。</span> 令人不快的情况`);
								if (slave.trust > 20) {
									r.push(`严重地<span class="gold">降低${his}对你的信任</span>`);
									slave.trust -= 5;
								} else {
									r.push(`严重地<span class="mediumorchid">降低你</span>在${his}心目中的评价`);
									slave.devotion -= 5;
								}
								r.push(`而且<span class="health dec">对${his}的健康有害。</span>`);
								healthDamage(slave, 4);
							}
						}
					}

					if ([Job.HOUSE, Job.MILKED, Job.FUCKTOY, Job.PUBLIC, Job.WHORE, Job.GLORYHOLE].includes(slave.assignment)) {
						if (slave.rules.rest === "mandatory") {
							if (slave.devotion <= 20) {
								r.push(`每周获得一天休息会<span class="mediumaquamarine">培养出自由感</span>，这是奴隶不该有的。`);
								slave.trust += 3;
							} else {
								r.push(`${He} 感激每周能有一天的休息，并视之为 ${he} 拥有一位<span class="mediumaquamarine">体贴的${getWrittenTitle(slave)}的迹象。</span>`);
								slave.trust += 1;
							}
						} else if (slave.slaveUsedRest) {
							if (slave.rules.rest === "permissive") {
								if (slave.devotion <= 20) {
									r.push(`${He}'s permitted to rest whenever ${he} feels even the slightest bit tired; <span class="mediumaquamarine">a privilege not lost on ${him}.</span>`);
									slave.trust += 2;
								} else {
									r.push(`${He} <span class="hotpink">喜欢</span>你<span class="mediumaquamarine">足够关心</span>，让 ${him} 在 ${he} 累了的时候休息。`);
									slave.devotion += 1;
									slave.trust += 1;
								}
							} else if (slave.rules.rest === "restrictive") {
								if (slave.devotion <= -20) {
									r.push(`${He}'允许在疲劳出现时休息，但不足以消除疲劳 ${his} tiredness; ${he} feels this <span class="gold">deprivation</span> is intentional.`);
									slave.trust -= 1;
								} else if (slave.devotion <= 20) {
									r.push(`允许 ${He} 在疲惫时休息，而 <span class="hotpink">明白</span>这与其说是为了 ${his} 的福祉，不如说是为了防止 ${him} 变得低效。`);
									slave.devotion += 1;
								} else {
									r.push(`${He}被允许在感到疲劳时休息，并且<span class="mediumaquamarine">感激</span>你允许${him}享有这一特权，以便${he}能更好地为你服务。`);
									slave.trust += 1;
								}
							} else if (slave.rules.rest === "cruel") {
								if (slave.devotion <= -20) {
									r.push(`${He} <span class="gold">害怕</span>，认为${he}能得到任何休息时间的唯一原因，只是为了延长你对${him}的折磨。`);
									slave.trust -= 3;
								} else if (slave.devotion <= 20) {
									r.push(`你让${him}累到筋疲力尽，只在${him}濒临崩溃时才允许${him}休息。${He} <span class="gold">担心</span>这种<span class="mediumorchid">残酷</span>只是开始。`);
									slave.trust -= 3;
									slave.devotion -= 3;
								} else {
									r.push(`只有在濒临崩溃时才被允许休息，这<span class="mediumorchid">动摇了${his}对你的信念</span>些许。`);
									slave.devotion -= 2;
								}
							}
						}
					}

					r.push(App.EndWeek.Rules.consentRules(slave));

					if (slave.attrKnown === 0) {
						if (assistantHasSeenSexuality) {
							slave.attrKnown = 1;
							r.push(`${capFirstChar(V.assistant.name)}一直在监视${him}，在${he}高潮时分析${his}的性取向。看起来${he}是`);
							r.push(App.EndWeek.Rules.attractionDiscovery(slave));
						}
					}

					if (slave.rules.lactation === "induce") {
						if (canHold(slave)) {
							r.push(`${He} 被要求用力按摩 ${his} 的乳房和乳头，以努力诱导泌乳。`);
						} else {
							r.push(`${He} 花 ${his} 的夜晚，用自动乳房泵连接 ${his} 的胸部，以促进 ${his} 的泌乳。`);
						}
						r.push(induceLactation(slave, 4));
						if (slave.lactation === 1) {
							slave.rules.lactation = "maintain";
						}
					} else if (slave.rules.lactation === "maintain" && (V.servantMilkers !== 1 || !App.Data.misc.servantMilkersJobs.includes(slave.assignment))) {
						r.push(`${He} 在 ${his} 的日常任务中根据需要利用 ${his} 的泌乳功能，当 ${he} 没有被充分排空时，会在晚上使用一对自动吸乳器。`);
						slave.lactationDuration = 2;
						slave.boobs -= slave.boobsMilk;
						slave.boobsMilk = 0;
					}

					r.push(App.SlaveAssignment.rewardAndPunishment(slave));
			}
		}
	}
	App.Events.addNode(el, r);
	return el;
};
