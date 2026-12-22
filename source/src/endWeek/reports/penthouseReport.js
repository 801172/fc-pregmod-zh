/**
 * @returns {FC.EndWeek.FacilityReport}
 */
App.EndWeek.penthouseReport = function() {
	const beforeFrag = document.createElement("p");

	const penthouseSlaves = getSlaves().filter(s => assignmentVisible(s) || !App.EndWeek.saVars.slaveCheckedIn.includes(s.ID));
	const HGSuiteSlaves = App.Utils.jobForAssignment(Job.HEADGIRLSUITE).employees();
	const hgSlave = HGSuiteSlaves.length > 0 ? App.SlaveAssignment.reportSlave(HGSuiteSlaves[0]) : null;
	const HGTrainSlavesIDs = slavesToTrain();

	// penthouse images are larger and on the right (for some reason), so we need to initialize a second batch renderer instead of using the global SA Report one
	let penthouseArtRenderer = null;
	if (V.seeImages && V.seeReportImages) {
		const penthouseArtSlaveIDs = penthouseSlaves.map(s => s.ID);
		if (hgSlave) {
			penthouseArtSlaveIDs.push(hgSlave.ID);
		}
		penthouseArtRenderer = new App.Art.SlaveArtBatch(penthouseArtSlaveIDs, 2);
		beforeFrag.append(penthouseArtRenderer.writePreamble());
	}

	/**
	 * @type {Array<FC.EndWeek.SlaveReport>}
	 */
	const slaveReports = [];

	for (const slave of App.SlaveAssignment.reportSlaves(penthouseSlaves.asArray())) {
		const slaveEntry = App.UI.DOM.makeElement("div", null, ["slave-report"]);
		if (penthouseArtRenderer) {
			App.UI.DOM.drawOneSlaveRight(slaveEntry, slave, penthouseArtRenderer);
		}
		slaveEntry.append(fullReport(slave));

		slaveReports.push({
			id: slave.ID,
			report: slaveEntry,
		});

		if (slave.ID === V.HeadGirlID && hgSlave) {
			/* Output the HG's slave immediately after the hg */
			const {He2} = getPronouns(hgSlave).appendSuffix("2");
			const hgSlaveEntry = App.UI.DOM.makeElement("div", null, ["slave-report"]);
			const r = [];
			if (penthouseArtRenderer) {
				App.UI.DOM.drawOneSlaveRight(hgSlaveEntry, hgSlave, penthouseArtRenderer);
			}
			r.push(App.SlaveAssignment.saSlaveIntro(hgSlave, ''));
			if (hgSlave.choosesOwnAssignment) {
				r.push(He2); // starts new sentence
			}
			r.push(App.SlaveAssignment.liveWithHG(hgSlave));

			App.Events.addNode(hgSlaveEntry, r);

			slaveReports.push({
				id: hgSlave.ID,
				report: hgSlaveEntry,
			});
		}
	}

	/* count open spots in facilities after all assignments have been decided for the week */
	let fcs = App.Entity.facilities;
	V.brothelSpots = fcs.brothel.freeSpace;
	V.clubSpots = fcs.club.freeSpace;
	V.dairySpots = fcs.dairy.freeSpace;
	App.EndWeek.saVars.facilitySpots.servantsQuarters = fcs.servantsQuarters.freeSpace;

	return {
		before: beforeFrag,
		slaves: slaveReports,
		after: new DocumentFragment(),
	};

	/**
	 * @param {FC.ReportSlave} slave
	 */
	function fullReport(slave) {
		const el = new DocumentFragment();
		const {
			He, His, his,
			he, him,
		} = getPronouns(slave);
		let r = [];
		let milkResults;

		r.push(App.SlaveAssignment.saSlaveIntro(slave, ''));
		if (slave.choosesOwnAssignment) {
			r.push(He); // starts new sentence
		}

		switch (slave.assignment) {
			case Job.REST:
				r.push(App.SlaveAssignment.rest(slave));
				break;
			case Job.WHORE:
				r.push(App.SlaveAssignment.whore(slave));
				break;
			case Job.PUBLIC:
				r.push(App.SlaveAssignment.serveThePublic(slave));
				break;
			case Job.GLORYHOLE:
				r.push(App.SlaveAssignment.workAGloryHole(slave));
				break;
			case Job.MILKED:
				milkResults = App.SlaveAssignment.getMilked(slave);
				r.push(milkResults.text);
				break;
			case Job.CLASSES:
				r.push(App.SlaveAssignment.takeClasses(slave));
				break;
			case Job.FUCKTOY:
				r.push(App.SlaveAssignment.pleaseYou(slave));
				break;
			case Job.SUBORDINATE:
				r.push(App.SlaveAssignment.serveYourOtherSlaves(slave));
				break;
			case Job.HOUSE:
				r.push(App.SlaveAssignment.servant(slave));
				break;
			case Job.CONFINEMENT:
				r.push(App.SlaveAssignment.stayConfined(slave).text);
				break;
			case Job.BODYGUARD:
				r.push(App.SlaveAssignment.guardYou(slave));
				break;
			case Job.HEADGIRL:
				r.push(App.SlaveAssignment.beYourHeadGirl(slave));
				break;
			case Job.RECRUITER:
				r.push(App.SlaveAssignment.recruitGirls(slave));
				break;
			case Job.CLINIC:
				r.push(`在 ${V.clinicName} 接受初步治疗，同时准备 ${his} 的床铺。`);
				break;
			case Job.CELLBLOCK:
				r.push(`一直被关在候押区，直到 ${his} 位于 ${fcs.cellblock.name} 的牢房准备好。`);
				break;
			case Job.SCHOOL:
				r.push(`现在加入正在进行的课程已经太晚，将被正式注册进入 ${V.schoolroomName} 下周。`);
				break;
			case Job.NURSE:
			case Job.WARDEN:
			case Job.TEACHER:
			case Job.ATTENDANT:
				r.push(`正在适应 ${his} 的角色，并将于下周正式掌管 ${his} 设施。`);
				break;
			default:
				removeJob(slave, slave.assignment);
				r.push(App.SlaveAssignment.rest(slave));
		}

		if (V.servantMilkers === 1 && slave.lactation > 0 && slave.assignment !== Job.MILKED) {
			r.push(`${His} 任务`);
			if (App.Data.misc.servantMilkersJobs.includes(slave.assignment)) {
				r.push(`并不费力，所以${he}`);
				if (slave.devotion > 20) {
					if (slave.fetish === Fetish.BOOBS) {
						r.push(`eagerly`);
					}
					r.push(`uses`);
				} else if (slave.devotion >= -20) {
					r.push(`需要使用`);
				} else {
					r.push(`被迫使用`);
				}
				r.push(`经常使用顶层的挤奶机，`);
				milkResults = App.SlaveAssignment.getMilked(slave, 0.5);
			} else {
				r.push(`让${him}忙碌，但${he}`);
				if (slave.devotion > 20) {
					if (slave.fetish === Fetish.BOOBS) {
						r.push(`eagerly`);
					}
					r.push(`uses`);
				} else if (slave.devotion >= -20) {
					r.push(`需要使用`);
				} else {
					r.push(`被迫使用`);
				}
				r.push(`只要 ${he} 能，就用顶层公寓的挤奶设备，`);
				milkResults = App.SlaveAssignment.getMilked(slave, 0.25);
			}
			r.push(`和 ${he}给予@${milkResults.milk} 升牛奶，本周售出所得为 <span class="yellowgreen">${cashFormat(milkResults.milkSale)} 喝。</span>`);
		}
		App.Events.addNode(el, r);

		const partTime = App.SlaveAssignment.PartTime.saPartTime(slave);
		if (V.showEWD !== 0 || (V.favSeparateReport === 1 && V.favorites.includes(slave.ID))) {
			if (partTime.length > 0) {
				App.Events.addNode(el, partTime, "div", "indent");
			}
			r = [];
			if (slave.minorInjury !== 0) {
				r.push(`${His} ${slave.minorInjury} 将在本周末前痊愈。`);
			}
			r.push(App.SlaveAssignment.choosesOwnClothes(slave));
			r.push(...App.SlaveAssignment.individualSlaveReport(slave));
			App.Events.addNode(el, r, "div", "indent");
		} else {
			// discard return values silently
			App.SlaveAssignment.choosesOwnClothes(slave);
			App.SlaveAssignment.individualSlaveReport(slave);
		}

		el.append(App.PersonalAttention.slaveReport(slave));
		if (S.HeadGirl && HGTrainSlavesIDs.length > 0) {
			const trainee = HGTrainSlavesIDs.find(trainee => slave.ID === trainee.ID);
			if (trainee) {
				el.append(HGApplication(slave, trainee.training));
			}
		}

		App.Events.addNode(el, [App.SlaveAssignment.devotion(slave)], "div", "indent");
		return el;
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {string} headGirlsTraining
	 */
	function HGApplication(slave, headGirlsTraining) {
		const el = new DocumentFragment();
		const {
			He, His,
			he, his, him, himself, girl,
		} = getPronouns(S.HeadGirl);
		const {he2, His2, his2, him2, himself2, girl2} = getPronouns(slave).appendSuffix("2");
		let r = [];
		const popup = App.UI.DOM.slaveDescriptionDialog(
			S.HeadGirl,
			SlaveFullName(S.HeadGirl),
			undefined,
			{
				linkClasses: ["slave-name", "bold"]
			}
		);

		slave.training = Math.clamp(slave.training, 0, 150);
		let effectiveness = S.HeadGirl.actualAge +
			((S.HeadGirl.intelligence + S.HeadGirl.intelligenceImplant) / 4) - (S.HeadGirl.accent * 5) + (V.HGSeverity * 10) +
			(slave.devotion / 5) + ((slave.intelligence + slave.intelligenceImplant) / 5) - (slave.accent * 5);
		if (V.AgePenalty === 0) {
			effectiveness += Math.max(0, (30 - S.HeadGirl.actualAge));
		}
		if (S.HeadGirl.sexualFlaw === SexualFlaw.ABUSIVE && V.HGSeverity >= 0) {
			effectiveness += 10;
		}
		if (headGirlsTraining !== "health") {
			slave.health.tired += 25;
		}

		r.push(`<span style="font-weight: bold">你的女班长</span>`, popup, ` 注意到 <span class='slave-name'>${slave.slaveName}</span>`);
		switch (headGirlsTraining) {
			case "health":
				r.push(`身体不适。`);
				break;
			case "obedience":
				r.push(`不服从。`);
				break;
			case "paraphilia":
				r.push(`有恋物癖。`);
				break;
			case "flaw":
				r.push(`有一个令人不快的缺陷，值得修复。`);
				break;
			case "soften":
				r.push(`有一个令人不愉快的缺陷，${he} 可以尝试将其淡化成一个独特的怪癖。`);
				break;
			case "speech":
				r.push(`不如 ${he} 是。`);
				break;
			case "anus":
				r.push(`在承受肛交方面不如 ${he} 是。`);
				break;
			case "fuck":
				r.push(`在阴道性交方面不如 ${he} 是。`);
				break;
			case "penetrative skill":
				r.push(`不如 ${he} 是。`);
				break;
			case "prostitution":
				r.push(`在卖身赚钱这门精湛技艺方面不如 ${he} 是。`);
				break;
			case "entertainment":
				r.push(`不如 ${he} 是。`);
		}

		if (headGirlsTraining === "health") {
			r.push(`${He}尽${he}所能帮助${slave.slaveName}。这份温柔的照料<span class="health inc">改善了${slave.slaveName}的健康。</span>`);
			improveCondition(slave, 10);
			slave.health.tired = Math.clamp(slave.health.tired - 10, 0, 1000);
			slave.training = 0;
		} else {
			if (S.HeadGirl.career === "an arcology owner") {
				r.push(`${He} 曾经是一位弧形都市的业主 ${himself}, 使 ${him} 作为女班长真是无人能及。`);
				effectiveness += 50;
			} else if (App.Data.Careers.Leader.HG.includes(S.HeadGirl.career)) {
				r.push(`${He} 习惯了在……中发号施令并被人服从 ${his} 生命之前 ${he} 曾是奴隶，体验 ${he} 可以现在召唤。`);
				effectiveness += 5;
			} else if (S.HeadGirl.skill.headGirl >= Constant.MASTERED_XP) {
				r.push(`${He} 习惯于发号施令并凭经验让人服从，使其 ${him} 非常有效。`);
				effectiveness += 5;
			} else if (S.HeadGirl.skill.headGirl > 120) {
				r.push(`${He} 懂得如何下达命令并留意潜在问题，使其 ${him} 更有效。`);
				effectiveness += 3;
			} else if (S.HeadGirl.skill.headGirl > 60) {
				r.push(`${He} 懂得如何以他人愿意听从的方式下达命令，使其 ${him} 更有效。`);
				effectiveness += 2;
			} else if (S.HeadGirl.skill.headGirl > 30) {
				r.push(`${He} 基本掌握了如何下达命令的要领，使其 ${him} 稍微更有效。`);
				effectiveness += 1;
			}

			if (S.HeadGirl.actualAge > 30) {
				r.push(`${His}的年龄与经验在${he}与${slave.slaveName}共事时对${him}有所帮助。`);
			} else if (S.HeadGirl.actualAge < 25 && V.AgePenalty > 0) {
				r.push(`${His}的年轻与缺乏经验在${he}与${slave.slaveName}共事时对${him}形成阻碍。`);
			}

			if (S.HeadGirl.accent >= 3) {
				r.push(`${He}做${his} best to give orders in ${V.language}, 但不得不大量使用不体面的手势和喊叫，使其 ${him} 效果差很多。`);
			} else if (S.HeadGirl.accent === 2) {
				r.push(`${His}浓重的${aNational(S.HeadGirl.nationality)}口音影响了${his}在${V.language}中的清晰度，使${him}的效果有所降低。`);
			}

			if (headGirlsTraining === "obedience" || headGirlsTraining === "flaw" || headGirlsTraining === "soften") {
				if (S.HeadGirl.intelligence + S.HeadGirl.intelligenceImplant > 50) {
					if (slave.intelligence + slave.intelligenceImplant > 50) {
						r.push(`${He}需要${his}让${him}保持头脑清醒，才能塑造${slave.slaveName}，而${slave.slaveName}相当聪明${himself2}。`);
					} else if (slave.intelligence + slave.intelligenceImplant >= -50) {
						r.push(`${His}的智力帮助${him}塑造${slave.slaveName}。`);
					} else {
						r.push(`塑造@${slave.slaveName} 非常简单，尤其是对于一位聪明的女学生会主席来说，就像 ${him}.`);
					}
				}
			} else {
				if (S.HeadGirl.intelligence + S.HeadGirl.intelligenceImplant > 50) {
					if (slave.intelligence + slave.intelligenceImplant > 50) {
						r.push(`两名奴隶都相当聪明，这让${his}的工作轻松了许多。`);
					} else if (slave.intelligence + slave.intelligenceImplant >= -50) {
						r.push(`${He}相当聪明，能很好地教导${slave.slaveName}。`);
					} else {
						r.push(`${He} 需要所有@${his} 需要相当高的智力才能让这个白痴明白过来 ${he} 必须进行教学。`);
					}
				}
			}

			/**
			 * ~ how much sex the HG will have with the slave.
			 */
			let sexAmount = 5;

			if (V.HGSeverity > 0) {
				sexAmount += 10;
				r.push(`你的指令鼓励@${him} 强奸任何稍有差池的奴隶，这项任务 ${he} 的方法`);
				if (S.HeadGirl.sexualFlaw === SexualFlaw.ABUSIVE) {
					r.push(`急切地，因为${he}更愿意不经同意就获取${his}的快感。`);
					sexAmount += 5;
				} else if (S.HeadGirl.fetish === Fetish.SADIST) {
					r.push(`带着残忍的热忱。`);
					sexAmount += 5;
				} else if (S.HeadGirl.fetish === Fetish.DOM) {
					r.push(`带着自信。`);
					sexAmount += 5;
				} else if (isHorny(S.HeadGirl)) {
					r.push(`作为一种便捷的方式`);
					if (S.HeadGirl.balls > 0) {
						r.push(`排水 ${his} 始终被过度灌满的睾丸，注入一连串痉挛着的孔洞中。`);
					} else {
						r.push(`满足${his}过剩的性欲。`);
					}
					sexAmount += 5;
				} else {
					r.push(`dutifully.`);
				}
				if (slave.vagina === 0) {
					r.push(`在 ${slave.slaveName}'s case, ${he}'s careful to limit ${his2} 对不肯接受这些的事物施以性虐待 ${girl2}的处女膜。奴隶`);
				} else if (slave.anus === 0) {
					r.push(`${He}'小心地以不会……的方式骚扰${slave.slaveName}'t involve penetrating ${his2}处女的屁股。奴隶`);
				} else {
					r.push(`${slave.slaveName}`);
				}
				if (slave.devotion > 50) {
					r.push(`接受这种虐待，认为${he2}活该被强奸。`);
				} else if (slave.devotion >= -20) {
					r.push(`is <span class="gold">frightened</span> by the unceasing abuse.`);
					slave.trust -= 1;
				} else {
					r.push(`<span class="mediumorchid">憎恨</span>，而<span class="gold">害怕</span>持续不断的虐待。`);
					slave.trust -= 1;
					slave.devotion -= 1;
				}
				r.push(`${S.HeadGirl.slaveName}确保 ${his} victim hates it, every time, and ${slave.slaveName}不得不做${his2} 最好极力避免这种待遇。`);
			} else if (V.HGSeverity === 0) {
				sexAmount += 5;
				r.push(`你允许${him}在惩罚犯错者时运用${his}自己的判断，`);
				if (S.HeadGirl.sexualFlaw === SexualFlaw.ABUSIVE) {
					r.push(`和 ${he} 通常会决定支持强迫行为不端的奴隶去接受 ${him} 高潮。`);
					sexAmount += 5;
				} else if (S.HeadGirl.fetish === Fetish.SADIST) {
					r.push(`这份许可被这位施虐者用来满足${his}自己的快感。`);
					sexAmount += 5;
				} else if (S.HeadGirl.fetish === Fetish.DOM) {
					r.push(`而${girl}这位支配者自信地加以利用。`);
					sexAmount += 5;
				} else if (isHorny(S.HeadGirl)) {
					r.push(`这是${he}用来`);
					if (S.HeadGirl.balls > 0) {
						r.push(`强迫${his}下属让${his}的睾丸保持排空。`);
					} else {
						r.push(`不断榨取${his}性欲所要求的性服务。`);
					}
					sexAmount += 5;
				} else {
					r.push(`并且${he}尽${his}所能保持公正。`);
				}
				r.push(`${slave.slaveName}`);
				if (slave.devotion > 50) {
					r.push(`<span class="mediumaquamarine">很感激</span>，因为当${he2}犯错时，${he2}会受到公正的惩罚。`);
					slave.trust += 1;
				} else if (slave.devotion >= -20) {
					r.push(`做${his2} 最好尽快学会，以免受罚。`);
				} else {
					r.push(`<span class="gold">因${his2}连最微小的违抗都无法得逞而<span class="gold">害怕</span>。`);
					slave.trust -= 1;
				}
			} else {
				r.push(`需要${him}使用尊重来惩罚；${he}做${his}最好通过激励，但无法使用真实的恐惧作为工具。${slave.slaveName} 理解这一点，并 <span class="mediumaquamarine">信任</span> 如果 ${he2} 失败的话，后果也不会太糟糕。`);
				slave.trust += 1;
				if (isHorny(slave) && (slave.devotion >= 20 || slave.relationshipTarget === S.HeadGirl.ID)) { // slave consenting to sex
					sexAmount += 5;
				}
			}

			if (headGirlsTraining === "obedience") {
				slave.training = 0;
				effectiveness -= (slave.intelligence + slave.intelligenceImplant) / 3;
				if (effectiveness <= 0) {
					r.push(`${slave.slaveName} 足够聪明以至于让事情复杂化； ${he2} 设法智取 ${him} 本周，且毫无进展。`);
				} else {
					slave.devotion += Math.ceil(effectiveness / 4);
					if (slave.devotion < -50) {
						r.push(`${He}协助看管并约束叛逆的${slave.slaveName}，帮助消磨${him2}的意志，<span class="gold">打破${slave.slaveName}的叛逆。</span>`);
					} else if (slave.devotion < -20) {
						r.push(`${He}让${slave.slaveName}时刻意识到${his2}的奴役处境，<span class="gold">瓦解${slave.slaveName}的抵抗。</span>`);
					} else {
						r.push(`${He} 充当另一双监视的眼睛 ${slave.slaveName} 并施以惩罚，<span class="gold">改善 ${slave.slaveName}'s servitude.</span>`);
					}
				}
				SimpleSexAct.Slaves(slave, S.HeadGirl, jsRandom(sexAmount - 2, sexAmount + 2));
			} else if (headGirlsTraining === "paraphilia") {
				effectiveness -= (slave.intelligence + slave.intelligenceImplant) / 3;
				slave.training += effectiveness;
				r.push(`${S.HeadGirl.slaveName}尽${his}所能，用惩罚和奖励帮${slave.slaveName}克服这一点，`);
				if (slave.training > 100) {
					r.push(`和 <span class="green">解决${slave.slaveName}'s paraphilia.</span>`);
					slave.training = 0;
					slave.sexualFlaw = SexualFlaw.NONE;
				} else {
					r.push(`并取得了一定进展。`);
				}
				// TODO: paraphilia specific sex acts
				SimpleSexAct.Slaves(slave, S.HeadGirl, jsRandom(sexAmount - 2, sexAmount + 2));
			} else if (headGirlsTraining === "flaw") {
				effectiveness -= (slave.intelligence + slave.intelligenceImplant) / 3;
				slave.training += effectiveness;
				r.push(`每当${he}发现${him2}沉溺于${his2}的坏习惯时，${S.HeadGirl.slaveName}就会惩罚${slave.slaveName}，`);
				if (slave.training > 100) {
					r.push(`和 <span class="green">修复 ${slave.slaveName}'s flaw.</span>`);
					slave.training = 0;
					if (slave.behavioralFlaw !== BehavioralFlaw.NONE) {
						slave.behavioralFlaw = BehavioralFlaw.NONE;
					} else if (slave.sexualFlaw !== SexualFlaw.NONE) {
						slave.sexualFlaw = SexualFlaw.NONE;
					}
				} else {
					r.push(`并取得了一定进展。`);
				}
				// TODO: flaw specific sex acts
				SimpleSexAct.Slaves(slave, S.HeadGirl, jsRandom(sexAmount - 2, sexAmount + 2));
			} else if (headGirlsTraining === "soften") {
				effectiveness -= (slave.intelligence + slave.intelligenceImplant) / 3;
				slave.training += effectiveness;
				r.push(`${He}惩罚${slave.slaveName}每当@${he}看到 ${him2} 正在打破规则却尚未 ${his} 最好保留让奴隶与众不同的特质,`);
				if (slave.training > 150) {
					slave.training = 0;
					r.push(`和成功<span class="green">软化${slave.slaveName}'s flaw.</span>`);
					if (slave.behavioralFlaw !== BehavioralFlaw.NONE) {
						SoftenBehavioralFlaw(slave);
					} else if (slave.sexualFlaw !== SexualFlaw.NONE) {
						SoftenSexualFlaw(slave);
					}
				} else {
					r.push(`并取得了一定进展。`);
				}
				// TODO: flaw specific sex acts
				SimpleSexAct.Slaves(slave, S.HeadGirl, jsRandom(sexAmount - 2, sexAmount + 2));
			} else if (headGirlsTraining === "oral skill") {
				slave.training = 0;
				let skillIncrease = Math.ceil(effectiveness / 5);
				if (S.HeadGirl.fetish === Fetish.CUMSLUT && S.HeadGirl.fetishStrength > 60) {
					r.push(`在空闲时间 ${he} 教 ${slave.slaveName} 如何吸吮阴茎、阴户和肛门。 ${His} 对口交的热情是有感染力的。 ${slave.slaveName}'s <span class="green">口头技巧有了提高.</span>`);
					skillIncrease += random(1, 6);
					if (slave.balls > 0) {
						if (slave.dick > 0 && slave.chastityPenis > 0) {
							seX(S.HeadGirl, 'oral', slave, 'penetrative', Math.trunc(sexAmount / 2));
						} else if (canDoVaginal(slave)) {
							seX(S.HeadGirl, 'oral', slave, 'vaginal', Math.trunc(sexAmount / 2));
						}
					}
					if (canPenetrateAny(S.HeadGirl)) {
						seX(S.HeadGirl, 'penetrative', slave, 'oral', Math.trunc(sexAmount / 2));
					}
				} else if (S.HeadGirl.dick > 0 && canPenetrate(S.HeadGirl)) {
					r.push(`在空闲时间 ${he} 教 ${slave.slaveName} 如何吸吮阴茎、阴道和肛门。你的首席女孩使用 ${his} 阴茎作为有效的教学工具。 ${slave.slaveName}'s <span class="green">口头技巧有了提高.</span>`);
					skillIncrease += random(1, 6);
				} else if (S.HeadGirl.clit > 2 && S.HeadGirl.chastityVagina === 0) {
					r.push(`在空闲时间 ${he} 教 ${slave.slaveName} 如何吸吮阴茎、阴道和肛门。你的首席女孩使用 ${his} 假阳具大小的阴蒂作为有效的教学工具。 ${slave.slaveName}'s <span class="green">口头技巧有了提高.</span>`);
					skillIncrease += random(1, 6);
				} else {
					r.push(`在空闲时间 ${he} 教 ${slave.slaveName} 如何吸吮阴茎、阴户和肛门。 ${slave.slaveName}'s <span class="green">口头技巧有了提高.</span>`);
				}
				SimpleSexAct.Service(slave, S.HeadGirl, jsRandom(sexAmount, sexAmount + 4));
				const maxIncrease = S.HeadGirl.skill.oral - slave.skill.oral;
				slaveSkillIncrease('oral', slave, Math.min(skillIncrease, maxIncrease));
			} else if (headGirlsTraining === "anal skill") {
				slave.training = 0;
				let skillIncrease = Math.ceil(effectiveness / 5);
				if (S.HeadGirl.fetish === Fetish.BUTTSLUT && S.HeadGirl.fetishStrength > 60) {
					r.push(`在空闲时间 ${he} 教 ${slave.slaveName} 如何接受肛交。你的首席女孩对后门性爱的热情很有感染力。${slave.slaveName}'s <span class="green">肛交技巧有了提高.</span>`);
					skillIncrease += random(1, 6);
					if (canPenetrateAny(slave) && canDoAnal(S.HeadGirl)) {
						seX(S.HeadGirl, 'anal', slave, 'penetrative', Math.trunc(sexAmount / 2));
						if (slave.dick > 0) {
							tryKnockMeUp(S.HeadGirl, 0, 1, slave);
						}
					}
				} else if (S.HeadGirl.dick > 0 && canPenetrate(S.HeadGirl)) {
					r.push(`在空闲时间 ${he} 教 ${slave.slaveName} 如何接受肛交。你的首席女孩使用 ${his} 阴茎作为有效的教学工具。 ${slave.slaveName}'s <span class="green">肛交技巧有了提高.</span>`);
					tryKnockMeUp(slave, sexAmount, 1, S.HeadGirl);
					skillIncrease += random(1, 6);
				} else if (S.HeadGirl.clit > 2 && S.HeadGirl.chastityVagina === 0) {
					r.push(`在空闲时间 ${he} 教 ${slave.slaveName} 如何接受阴茎插入肛门。你的首席女孩使用 ${his} 假阳具大小的阴蒂作为有效的教学工具。 ${slave.slaveName}'s <span class="green">肛交技巧有了提高.</span>`);
					skillIncrease += random(1, 6);
				} else {
					r.push(`在空闲时间 ${he} 教 ${slave.slaveName} 如何让阴茎插入后庭。 ${slave.slaveName}'s <span class="green">肛交技巧有了提高.</span>`);
				}
				seX(S.HeadGirl, 'penetrative', slave, 'anal', jsRandom(sexAmount, sexAmount + 4));
				const maxIncrease = S.HeadGirl.skill.anal - slave.skill.anal;
				slaveSkillIncrease('anal', slave, Math.min(skillIncrease, maxIncrease));
			} else if (headGirlsTraining === "fuck skill") {
				slave.training = 0;
				let skillIncrease = Math.ceil(effectiveness / 5);
				if (isHorny(S.HeadGirl)) {
					r.push(`在空闲时间 ${he} 教 ${slave.slaveName}如何接受插入。你的头女孩对性的热情具有感染力。${slave.slaveName}'s <span class="green">基础性技巧有所提升。</span>`);
					skillIncrease += random(1, 6);
					if (canPenetrateAny(slave) && canDoVaginal(S.HeadGirl)) {
						seX(S.HeadGirl, 'vaginal', slave, 'penetrative', Math.trunc(sexAmount / 2));
						if (slave.dick > 0) {
							tryKnockMeUp(S.HeadGirl, 0, 1, slave);
						}
					}
				} else if (S.HeadGirl.dick > 0 && canPenetrate(S.HeadGirl)) {
					r.push(`在空闲时间 ${he} 教 ${slave.slaveName}如何接受插入。你的头女孩使用${his} 阴茎作为有效的教学工具。 ${slave.slaveName}'s <span class="green">基础性技巧有所提升。</span>`);
					tryKnockMeUp(slave, sexAmount, 0, S.HeadGirl);
					skillIncrease += random(1, 6);
				} else if (S.HeadGirl.clit >= 3) {
					r.push(`在空闲时间 ${he} 教 ${slave.slaveName}如何接受阴茎。你的头女孩使用${his} 假阳具大小的阴蒂作为有效的教学工具。 ${slave.slaveName}'s <span class="green">基础性技巧有所提升。</span>`);
					skillIncrease += random(1, 6);
				} else {
					r.push(`在空闲时间 ${he} 教 ${slave.slaveName} 如何承受阴茎。 ${slave.slaveName}'s <span class="green">基础性技巧有所提升。</span>`);
				}
				seX(S.HeadGirl, 'penetrative', slave, 'vaginal', jsRandom(sexAmount, sexAmount + 4));
				const maxIncrease = S.HeadGirl.skill.vaginal - slave.skill.vaginal;
				slaveSkillIncrease('vaginal', slave, Math.min(skillIncrease, maxIncrease));
			} else if (headGirlsTraining === "penetrative skill") {
				slave.training = 0;
				let skillIncrease = Math.ceil(effectiveness / 5);
				if (isHorny(S.HeadGirl)) {
					r.push(`在空闲时间 ${he} 教 ${slave.slaveName}如何正确地插入一个${girl}. 你的女班长'对性的热情很有感染力。${slave.slaveName}'s <span class="green">插入技巧有所提高。</span>`);
					skillIncrease += random(1, 6);
					SimpleSexAct.Slaves(S.HeadGirl, slave, jsRandom(sexAmount + 2, sexAmount + 6));
				} else if (S.HeadGirl.vagina > 0 && canDoVaginal(S.HeadGirl) && S.HeadGirl.fetish === "pregnancy" && S.HeadGirl.fetishStrength > 60) {
					r.push(`在空闲时间 ${he} 教 ${slave.slaveName}如何正确地插入一个${girl}. 你的女仆长使用 ${his} 小穴作为一种有效的教学工具。 ${slave.slaveName}'s <span class="green">插入技巧有所提高。</span>`);
					skillIncrease += random(1, 6);
					seX(S.HeadGirl, 'vaginal', slave, 'penetrative', sexAmount + 4);
					if (canPenetrate(slave)) {
						tryKnockMeUp(S.HeadGirl, sexAmount + 10, 0, slave);
					}
				} else if (S.HeadGirl.anus > 0 && canDoAnal(S.HeadGirl) && S.HeadGirl.fetish === Fetish.BUTTSLUT && S.HeadGirl.fetishStrength > 60) {
					r.push(`在空闲时间 ${he} 教 ${slave.slaveName}如何正确地插入一个${girl}. 你的女仆长使用 ${his} 后穴作为一种有效的教学工具。 ${slave.slaveName}'s <span class="green">插入技巧有所提高。</span>`);
					skillIncrease += random(1, 6);
					seX(S.HeadGirl, 'anal', slave, 'penetrative', sexAmount + 4);
					if (canPenetrate(slave)) {
						tryKnockMeUp(S.HeadGirl, sexAmount + 10, 1, slave);
					}
				} else {
					r.push(`闲暇时，${he}教${slave.slaveName}如何正确地操${girl}。${slave.slaveName}的<span class="green">插入技巧有所提高。</span>`);
					SimpleSexAct.Slaves(S.HeadGirl, slave, jsRandom(sexAmount, sexAmount + 4));
				}
				const maxIncrease = S.HeadGirl.skill.penetrative - slave.skill.penetrative;
				slaveSkillIncrease('penetrative', slave, Math.min(skillIncrease, maxIncrease));
			} else if (headGirlsTraining === "whore skill") {
				slave.training = 0;
				r.push(`闲暇时，${he}教${slave.slaveName}如何让${himself2}卖淫。${slave.slaveName}的<span class="green">卖淫技巧有所提高。</span>`);
				let skillIncrease = Math.ceil(effectiveness / 5);
				const maxIncrease = S.HeadGirl.skill.whoring - slave.skill.whoring;
				slaveSkillIncrease('whoring', slave, Math.min(skillIncrease, maxIncrease));
				SimpleSexAct.Slaves(slave, S.HeadGirl, jsRandom(sexAmount - 2, sexAmount + 2));
			} else if (headGirlsTraining === "entertainment skill") {
				slave.training = 0;
				let skillIncrease = Math.ceil(effectiveness / 5);
				if (S.HeadGirl.fetish === Fetish.HUMILIATION && S.HeadGirl.fetishStrength > 60) {
					r.push(`在空闲时间 ${he} 教 ${slave.slaveName}如何取悦。你的首席女孩对公开露骨的热情很有感染力。${slave.slaveName}'s <span class="green">娱乐技能已经提高了。</span>`);
					skillIncrease += random(1, 6);
				} else {
					r.push(`在空闲时间 ${he} 教 ${slave.slaveName} 如何娱乐。 ${slave.slaveName}'s <span class="green">娱乐技能已经提高了。</span>`);
				}
				const maxIncrease = S.HeadGirl.skill.entertainment - slave.skill.entertainment;
				slaveSkillIncrease('entertainment', slave, Math.min(skillIncrease, maxIncrease));
				SimpleSexAct.Slaves(slave, S.HeadGirl, jsRandom(sexAmount - 2, sexAmount + 2));
			}
		}

		if (slave.devotion >= -20) {
			if (slave.attrKnown === 0) {
				slave.attrKnown = 1;
				r.push(`${S.HeadGirl.slaveName} 还会调查奴隶的基本性取向，发现 ${he2} is`);
				if (slave.attrXY <= 40) {
					r.push(`<span class="red">disgusted by men</span>`);
				} else if (slave.attrXY <= 60) {
					r.push(`对男性漠不关心`);
				} else if (slave.attrXY <= 80) {
					r.push(`<span class="green">attracted to men</span>`);
				} else {
					r.push(`<span class="green">intensely attracted to men</span>`);
				}
				r.push(`and`);
				if (slave.attrXX <= 40) {
					r.push(`<span class="red">disgusted by women.</span>`);
				} else if (slave.attrXX <= 60) {
					r.push(`对女性漠不关心。`);
				} else if (slave.attrXX <= 80) {
					r.push(`<span class="green">attracted to women.</span>`);
				} else {
					r.push(`<span class="green">intensely attracted to women.</span>`);
				}
			}
		}

		if (V.HGPiercings) {
			if (slave.devotion >= -20 && slave.genes === GenderGenes.MALE && slave.attrXY <= 35 && !FutureSocieties.isActive('FSBodyPurist') && (!FutureSocieties.isActive('FSPaternalist') || SlaveStatsChecker.modScore(slave).total < 13)) {
				piercingCheck();
			}
		}

		App.Events.addNode(el, r, "div", "indent");
		return el;

		/**
		 * Gives a back a clone with RA applied to it. The original is not modified.
		 * Call and then check potential change against it to see if the RA would revert it.
		 *
		 * @param {FC.SlaveState} slave
		 * @returns {FC.SlaveState}
		 */
		function slaveAfterRA(slave) {
			const after = clone(slave);
			DefaultRules(after);
			return after;
		}

		function piercingCheck() {
			let piercingForbidden = 0;
			if (slave.piercing.ear.weight === 0 && slave.earShape !== "none") {
				if (FutureSocieties.isActive('FSDegradationist')) {
					slave.piercing.ear.weight = 2;
				} else {
					slave.piercing.ear.weight = 1;
				}
				if (slave.piercing.ear.weight !== slaveAfterRA(slave).piercing.ear.weight) {
					piercingForbidden = 1;
					slave.piercing.ear.weight = 0;
				} else {
					if (FutureSocieties.isActive('FSDegradationist')) {
						r.push(`${S.HeadGirl.slaveName}知道 ${slave.slaveName} 需要适应奴隶生活${girl2}, so ${he}给奴隶穿了耳洞。这将是一个持续的提醒，${he2} 在这里只是一个性对象。`);
					} else {
						r.push(`${S.HeadGirl.slaveName}知道 ${slave.slaveName} 需要帮助适应奴隶生活${girl2}, so ${he}给奴隶穿了耳洞。一点女性化的触感可以带来巨大的不同。`);
					}
					cashX(forceNeg(V.modCost), "slaveMod", slave);
					return;
				}
			}
			if (slave.piercing.nose.weight === 0) {
				if (FutureSocieties.isActive('FSDegradationist')) {
					slave.piercing.nose.weight = 2;
				} else {
					slave.piercing.nose.weight = 1;
				}
				if (slave.piercing.nose.weight !== slaveAfterRA(slave).piercing.nose.weight) {
					piercingForbidden = 1;
					slave.piercing.nose.weight = 0;
				} else {
					if (FutureSocieties.isActive('FSDegradationist')) {
						r.push(`${S.HeadGirl.slaveName}知道 ${slave.slaveName} 需要适应奴隶生活${girl2}, so ${he}给奴隶做了鼻钉和一个大鼻中隔环。这应该会促使${slave.slaveName}看到${himself2} 作为供他人使用的性工具。`);
					} else {
						r.push(`${S.HeadGirl.slaveName}知道 ${slave.slaveName} 需要帮助适应奴隶生活${girl2}, so ${he}给奴隶做了可爱的小鼻环。这应该会帮助${slave.slaveName}看到${himself2}看起来更女性化一些。`);
					}
					cashX(forceNeg(V.modCost), "slaveMod", slave);
					return;
				}
			}
			if (slave.piercing.eyebrow.weight === 0) {
				if (FutureSocieties.isActive('FSDegradationist')) {
					slave.piercing.eyebrow.weight = 2;
				} else {
					slave.piercing.eyebrow.weight = 1;
				}
				if (slave.piercing.eyebrow.weight !== slaveAfterRA(slave).piercing.eyebrow.weight) {
					piercingForbidden = 1;
					slave.piercing.eyebrow.weight = 0;
				} else {
					if (FutureSocieties.isActive('FSDegradationist')) {
						r.push(`${S.HeadGirl.slaveName}知道 ${slave.slaveName} 需要适应奴隶生活${girl2}, so ${he}给奴隶做了多处眉毛穿孔。一种让奴隶显得很下贱的装饰${girl2}应该有所帮助 ${him2} 会让人更渴望肉棒。`);
					} else {
						r.push(`${S.HeadGirl.slaveName}知道 ${slave.slaveName} 需要帮助适应奴隶生活${girl2}, so ${he}给奴隶做了个可爱的小眉毛穿孔。一种让奴隶显得很下贱的装饰${girl2}应该有所帮助 ${him2} 会让人更渴望肉棒。`);
					}
					cashX(forceNeg(V.modCost), "slaveMod", slave);
					return;
				}
			}
			if (slave.piercing.lips.weight === 0) {
				if (FutureSocieties.isActive('FSDegradationist')) {
					slave.piercing.lips.weight = 2;
				} else {
					slave.piercing.lips.weight = 1;
				}
				if (slave.piercing.lips.weight !== slaveAfterRA(slave).piercing.lips.weight) {
					piercingForbidden = 1;
					slave.piercing.lips.weight = 0;
				} else {
					if (FutureSocieties.isActive('FSDegradationist')) {
						r.push(`${S.HeadGirl.slaveName}知道 ${slave.slaveName} 需要适应奴隶生活${girl2}, so ${he}的下唇被穿孔了。${His2}的嘴巴现在是为了取悦阴茎而存在的，所以它'll help ${him2}如果看起来像那样的话。`);
					} else {
						r.push(`${S.HeadGirl.slaveName}知道 ${slave.slaveName} 需要帮助适应奴隶生活${girl2}, so ${he}的下唇被穿孔了。${His2}的嘴巴现在是为了取悦阴茎而存在的，所以它'll help ${him2}如果看起来像那样的话。`);
					}
					cashX(forceNeg(V.modCost), "slaveMod", slave);
					return;
				}
			}
			if (slave.piercing.navel.weight === 0) {
				if (FutureSocieties.isActive('FSDegradationist')) {
					slave.piercing.navel.weight = 2;
				} else {
					slave.piercing.navel.weight = 1;
				}
				if (slave.piercing.navel.weight !== slaveAfterRA(slave).piercing.navel.weight) {
					piercingForbidden = 1;
					slave.piercing.navel.weight = 0;
				} else {
					if (FutureSocieties.isActive('FSDegradationist')) {
						r.push(`${S.HeadGirl.slaveName}知道 ${slave.slaveName} 需要帮助适应奴隶生活${girl2}, so ${he}用一个大环给奴隶的肚脐穿孔。无论怎样 ${he2} thinks in ${his2} 精神， ${S.HeadGirl.slaveName} 明确告知 ${him2}来说， ${his2}身体属于你。`);
					} else {
						r.push(`${S.HeadGirl.slaveName}知道 ${slave.slaveName} 需要帮助适应奴隶生活${girl2}, so ${he} 的奴隶的肚脐被穿孔了。更漂亮 ${his2}下半身看起来越少，越不情愿${he2} 应该会喜欢被从后面干。`);
					}
					cashX(forceNeg(V.modCost), "slaveMod", slave);
					return;
				}
			}
			if (piercingForbidden) {
				if (FutureSocieties.isActive('FSDegradationist')) {
					r.push(`${S.HeadGirl.slaveName} thinks some piercings might push ${slave.slaveName} 以适应奴隶的生活${girl2}, 但 ${he} 也知道你对这个奴隶施加了禁止此事的规则。`);
				} else {
					r.push(`${S.HeadGirl.slaveName} thinks some cute piercings might help ${slave.slaveName}适应奴隶的生活${girl2}, 但 ${he} 也知道你对这个奴隶施加了禁止此事的规则。`);
				}
			}
		}
	}

	/**
	 * @returns {FC.HeadGirlTrainee[]}
	 */
	function slavesToTrain() {
		if (S.HeadGirl) {
			/** @type {FC.HeadGirlTrainee[][]} */
			const HGPossibleSlaves = [[], [], [], [], [], []];
			for (const slave of penthouseSlaves.values()) {
				if (slave.fuckdoll === 1 || slave.ID === V.BodyguardID || slave.ID === V.HeadGirlID || slave.fetish === Fetish.MINDBROKEN) {
					continue;
				} else if (V.personalAttention.task === PersonalAttention.TRAINING && V.personalAttention.slaves.some(p => p.ID === slave.ID) && !onBedRest(V.PC, true)) {
					continue;
				}

				if (V.headGirlTrainsHealth && slave.health.condition < -20) {
					HGPossibleSlaves[0].push({ID: slave.ID, training: "health"});
					continue;
				}

				if (slave.health.tired < 50) {
					const hasParaphilia = (App.Data.misc.paraphiliaList.includes(slave.sexualFlaw));
					if (V.headGirlTrainsParaphilias && hasParaphilia) {
						HGPossibleSlaves[1].push({ID: slave.ID, training: "paraphilia"});
						continue;
					}

					if (V.headGirlTrainsFlaws || V.headGirlSoftensFlaws || V.headGirlOverridesQuirks) {
						if (slave.behavioralFlaw !== BehavioralFlaw.NONE || (slave.sexualFlaw !== SexualFlaw.NONE && !hasParaphilia)) {
							if (V.headGirlOverridesQuirks) {
								if (slave.devotion > 20) {
									if (slave.behavioralFlaw !== BehavioralFlaw.NONE || (slave.sexualFlaw !== SexualFlaw.NONE && !hasParaphilia)) {
										HGPossibleSlaves[3].push({ID: slave.ID, training: "soften"});
									} else {
										HGPossibleSlaves[3].push({ID: slave.ID, training: "flaw"});
									}
									continue;
								}
							} else if (V.headGirlSoftensFlaws) {
								if (slave.devotion > 20) {
									if ((slave.behavioralFlaw !== BehavioralFlaw.NONE && slave.behavioralQuirk === BehavioralQuirk.NONE) || (slave.sexualFlaw !== SexualFlaw.NONE && slave.sexualQuirk === SexualQuirk.NONE && !hasParaphilia)) {
										HGPossibleSlaves[3].push({ID: slave.ID, training: "soften"});
									} else {
										HGPossibleSlaves[3].push({ID: slave.ID, training: "flaw"});
									}
									continue;
								}
							} else if (V.headGirlTrainsFlaws) {
								HGPossibleSlaves[2].push({ID: slave.ID, training: "flaw"});
								continue;
							}
						}
					}

					if (V.headGirlTrainsObedience && slave.devotion <= 20 && slave.trust >= -20) {
						HGPossibleSlaves[4].push({ID: slave.ID, training: "obedience"});
						continue;
					}

					if (V.headGirlTrainsSkills) {
						if (slave.skill.oral < S.HeadGirl.skill.oral) {
							HGPossibleSlaves[5].push({ID: slave.ID, training: "口头技能"});
						} else if (slave.skill.vaginal < S.HeadGirl.skill.vaginal && slave.vagina > 0 && canDoVaginal(slave)) {
							HGPossibleSlaves[5].push({ID: slave.ID, training: "fuck技能"});
						} else if (slave.skill.penetrative < S.HeadGirl.skill.penetrative && penetrativeSocialUse(slave) >= 40) {
							HGPossibleSlaves[5].push({ID: slave.ID, training: "插入技能"});
						} else if (slave.skill.anal < S.HeadGirl.skill.anal && slave.anus > 0 && canDoAnal(slave)) {
							HGPossibleSlaves[5].push({ID: slave.ID, training: "肛门技能"});
						} else if (slave.skill.whoring < S.HeadGirl.skill.whoring) {
							HGPossibleSlaves[5].push({ID: slave.ID, training: "妓女技能"});
						} else if (slave.skill.entertainment < S.HeadGirl.skill.entertainment && !isAmputee(slave)) {
							HGPossibleSlaves[5].push({ID: slave.ID, training: "娱乐技能"});
						}
					}
				}
			}
			// @ts-ignore
			return HGPossibleSlaves.flat(Number.POSITIVE_INFINITY).slice(0, App.EndWeek.saVars.HGEnergy);
		} else {
			return [];
		}
	}
};
