/**
 * @param {FC.ReportSlave} slave
 * @returns {string}
 */
App.SlaveAssignment.takeClasses = function saTakeClasses(slave) {
	const {
		he, him, his, himself, He, His,
	} = getPronouns(slave);

	let r = ` `;

	const pMod = App.SlaveAssignment.PartTime.efficiencyModifier(slave);
	let learning = 1;

	jobPreface(slave);
	if (slave.fetish !== Fetish.MINDBROKEN) {
		learningDisability(slave);
		jobHealthImpact(slave);
		learningProgress(slave);
		if (slave.lactation > 0) {
			lactationBreak(slave);
		}
		skillLessons(slave);
		generalLessons(slave);
		if (slave.accent > 1 && slave.voice !== 0) {
			speechLessons(slave);
		}
		if (needsTutoring(slave)) {
			tutorLessons(slave);
		}
		graduation(slave);
	}
	return r;

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function jobPreface(slave) {
		if (slave.fetish === Fetish.MINDBROKEN) {
			r += `已不再具备心智能力，<span class="noteworthy">已被从班级除名。</span>`;
			slave.health.tired = Math.clamp(slave.health.tired - 10, 0, 100); // Since they avoid the tired call altogether, just toss them some reduction. It's not like they were listening anyway.
			if (slave.assignment === Job.CLASSES) {
				removeJob(slave, Job.CLASSES);
			}
		} else {
			r += `takes courses in slavery`;
			if (V.schoolroomUpgradeSkills + V.schoolroomUpgradeRemedial + V.schoolroomUpgradeLanguage !== 0) {
				r += `, using ${V.schoolroomName}'s improved educational materials,`;
			}
			if (slave.assignment === Job.SCHOOL && S.Schoolteacher) {
				const schoolteacherPronouns = getPronouns(S.Schoolteacher);
				let teaching = (S.Schoolteacher.intelligence + S.Schoolteacher.intelligenceImplant);
				if (S.Schoolteacher.visualAge > 35) {
					teaching += 10;
				}
				if (App.Data.Careers.Leader.schoolteacher.includes(S.Schoolteacher.career)) {
					teaching += 10;
				} else if (S.Schoolteacher.skill.teacher >= Constant.MASTERED_XP) {
					teaching += 10;
				} else if (S.Schoolteacher.skill.teacher > 120) {
					teaching += 6;
				} else if (S.Schoolteacher.skill.teacher > 60) {
					teaching += 3;
				} else if (S.Schoolteacher.skill.teacher > 20) {
					teaching += 1;
				}
				if (S.Schoolteacher.face > 40) {
					teaching += 10;
				}
				teaching *= App.SlaveAssignment.PartTime.efficiencyModifier(slave);
				if (jsRandom(1, 150) < teaching) {
					learning += 1;
				}
				r += ` under ${S.Schoolteacher.slaveName}'s supervision;`;
				if (slave.devotion > 20) {
					r += ` ${he} is such an obedient slave that ${schoolteacherPronouns.pronoun} <span class="devotion inc">encourages ${him}</span> to be the best slave ${he} 能。`;
					slave.devotion += 2;
				} else if (slave.trust < -20) {
					r += ` ${he} obeys out of fear, so ${schoolteacherPronouns.pronoun} <span class="devotion inc">encourages ${him}</span> to be a better slave.`;
					slave.devotion++;
				} else {
					r += ` ${he} is resistant, so ${schoolteacherPronouns.pronoun} ends up mostly <span class="trust dec">punishing ${him},</span> increasing ${his} <span class="devotion dec">dislike for slavery.</span>`;
					slave.devotion -= 2;
					slave.trust -= 4;
				}
			} else {
				r += ` under ${V.assistant.name}'s supervision;`;
				if (slave.devotion > 20) {
					r += ` ${he} is such an obedient slave that ${V.assistant.name} mostly <span class="devotion inc">encourages ${him}.</span>`;
					slave.devotion += 2;
				} else if (slave.trust < -20) {
					r += ` ${he} obeys out of fear, so ${V.assistant.name} mostly <span class="devotion inc">encourages ${him}</span> to be a better slave.`;
					slave.devotion++;
				} else {
					r += ` ${he} is resistant, so ${V.assistant.name} mostly <span class="trust dec">punishes ${him},</span> increasing ${his} <span class="devotion dec">dislike for slavery.</span>`;
					slave.devotion -= 2;
					slave.trust -= 4;
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function learningDisability(slave) {
		if (!canHear(slave) && !canSee(slave)) {
			r += ` 随着 ${his} 听不见也看不见，吸收内容极其困难。`;
			learning -= 3;
		} else if (!canHear(slave) || !canSee(slave)) {
			r += ` 随着 ${his} impairments, ${he} 需要专门的课程才能正确学习。`;
			learning -= 1;
		}
	}

	/**
	 * @param {FC.ReportSlave} slave
	 *
	 */
	function jobHealthImpact(slave) {
		if (slave.health.illness > 0 || slave.health.tired > 90) {
			r += ` ${He} performed worse this week due to<span class="health dec">`;
			if (slave.health.illness === 1) {
				r += ` feeling under the weather`;
				learning--;
			} else if (slave.health.illness === 2) {
				r += ` a minor illness`;
				learning--;
			} else if (slave.health.illness === 3) {
				r += ` being sick`;
				learning -= 2;
			} else if (slave.health.illness === 4) {
				r += ` being very sick`;
				learning -= 2;
			} else if (slave.health.illness === 5) {
				r += ` a terrible illness`;
				learning -= 3;
			}
			if (slave.health.illness > 0 && slave.health.tired > 60) {
				r += ` and`;
			}
			if (slave.health.tired > 90) {
				r += ` exhaustion`;
				learning -= 3;
			} else if (slave.health.tired > 60) {
				r += ` fatigue`;
				learning--;
			}
			r += `.</span>`;
		}
		r += ` ${His} lessons are not physically demanding, `;
		if (slave.rules.living === "spare") {
			r += `allowing ${him} ample rest despite ${his} sparse living conditions.`;
		} else {
			r += `allowing ${him} ample time for rest.`;
		}
		if (slave.health.tired > 80) {
			r += ` ${He} still finds ${himself} 不过会在课堂上打瞌睡。`;
			learning--;
		}
		tired(slave);
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function learningProgress(slave) {
		if (V.schoolroomRemodelBimbo !== 1 || slave.assignment !== Job.SCHOOL) {
			if (slave.intelligence > 95) { /* 200% education for brilliant */
				learning += 2;
			} else if (slave.intelligence > 50) { /* normal for very smart */
				learning++;
			} else if (slave.intelligence > 15) { /* 70% for smart */
				if (jsRandom(1, 100) < 70) {
					learning++;
				}
			} else if (slave.intelligence >= -15) { /* 50% for average */
				if (jsRandom(1, 100) < 50) {
					learning++;
				}
			} else { /* slow, very slow, and retards */
				let slaveDensity = (50 + slave.intelligence);
				if (V.schoolroomUpgradeRemedial === 1 && jsRandom(1, 100) < 50) { /* 50% chance to benefit from upgrade */
					slaveDensity = 55;
				}
				if (jsRandom(1, 100) < slaveDensity) { /* 55% with upgrade, [-50 to 34]% without, mapped from [-100 to -16] intelligence */
					learning++;
				}
			}
		} else {
			if (slave.intelligence < -95) { /* 200% de-education for retards */
				learning += 2;
			} else if (slave.intelligence < -50) { /* normal for very slow */
				learning++;
			} else if (slave.intelligence < -15) { /* 70% for slow */
				if (jsRandom(1, 100) < 70) {
					learning++;
				}
			} else if (slave.intelligence <= 15) { /* 50% for average */
				if (jsRandom(1, 100) < 50) {
					learning++;
				}
			} else { /* smart, very smart, and brilliant */
				let slaveDensity = (50 - slave.intelligence);
				if (V.schoolroomUpgradeRemedial === 1 && jsRandom(1, 100) < 50) { /* 50% chance to benefit from upgrade */
					slaveDensity = 55;
				}
				if (jsRandom(1, 100) < slaveDensity) { /* 55% with upgrade, [-50 to 34]% without, mapped from [100 to 16] intelligence */
					learning++;
				}
			}
		}
		r += ` ${He} is `;
		if (slave.intelligence > 95) {
			r += `a genius,`;
		} else if (slave.intelligence > 50) {
			r += `highly intelligent`;
		} else if (slave.intelligence > 15) {
			r += `of above average intelligence`;
		} else if (slave.intelligence >= -15) {
			r += `of average intelligence`;
		} else if (slave.intelligence >= -50) {
			r += `of below average intelligence`;
		} else if (slave.intelligence >= -95) {
			r += `quite stupid`;
		} else {
			r += `an imbecile,`;
		}
		if (slave.devotion > 95) {
			r += ` and worshipful of you,`;
			learning++;
		} else if (slave.devotion > 50) {
			r += ` and devoted to you,`;
			if (jsRandom(1, 100) < 70) {
				learning++;
			}
		} else if (slave.devotion > 20) {
			r += ` and obedient to you,`;
			if (jsRandom(1, 100) < 50) {
				learning++;
			}
		} else if (slave.trust < -20) {
			r += ` and frightened of you,`;
			if (jsRandom(1, 100) < 40) {
				learning++;
			}
		} else {
			r += ` 而且既不喜欢你也不怕你,`;
		}

		learning = Math.floor(learning * pMod);

		r += ` and ${he} `;
		if (V.schoolroomRemodelBimbo !== 1 || slave.assignment !== Job.SCHOOL) {
			if (learning <= 1) {
				r += `learns slowly`;
			} else if (learning === 2) {
				r += `does well with ${his} studies`;
			} else {
				r += `is perfectly studious`;
			}
		} else {
			if (learning <= 1) {
				r += `struggles with the lessons`;
			} else if (learning === 2) {
				r += `makes progress with the materials`;
			} else {
				r += `breezes through ${his} lessons`;
			}
		}
		r += ` this week.`;

		if (pMod < 1) {
			if (App.SlaveAssignment.PartTime.arenaTime(slave) > 0) {
				r += ` Some of ${his} 课程则侧重于学习战斗。`;
			} else {
				r += ` ${His} 兼职占用了……的一部分 ${his} day.`;
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function lactationBreak(slave) {
		// room for growth — do so during lactation rules expansion
		if (slave.lactation === 1 && slave.assignment === Job.SCHOOL && S.Schoolteacher && hasAnyArms(S.Schoolteacher)) {
			r += ` 随着 ${his} natural lactation, ${he} often finds ${himself} milked before the class by ${S.Schoolteacher.slaveName} 既作为一课，也为了保持 ${him} from becoming a milky mess.`;
			slave.lactationDuration = 2;
			slave.boobs -= slave.boobsMilk;
			slave.boobsMilk = 0;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @returns {number}
	 */
	function lessonSkillIncrease(slave) {
		if (V.schoolroomRemodelBimbo !== 1 || slave.assignment !== Job.SCHOOL) {
			return (7 + Math.floor(slave.devotion / 30) + Math.floor((slave.intelligence + slave.intelligenceImplant) / 32));
		} else {
			return (7 + Math.floor(slave.devotion / 30) + (Math.abs(Math.floor((slave.intelligence + slave.intelligenceImplant) / 32))));
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function skillLessons(slave) {
		let obedienceLesson = false; // forces an obedience lesson to replace the first skill lesson
		const skillIncrease = lessonSkillIncrease(slave);
		let lessons;
		const set = new Set();
		for (lessons = 0; lessons < Math.max(1, learning); lessons++) {
			if (slave.devotion <= 20 && !obedienceLesson) {
				set.add(`自从 ${he} is wanting in basic obedience, ${he} suffers through courses on <span class="devotion inc">${his} place</span> in the Free Cities world.`);
				slave.devotion += 10;
				obedienceLesson = true;
			} else if (slave.skill.oral <= 10) {
				set.add(`自从 ${he} is orally incompetent, ${he} 被教导基础的咽反射抑制练习及其他简单的口部技巧。`);
				set.add(slaveSkillIncrease('oral', slave, skillIncrease));
			} else if (slave.skill.vaginal <= 10 && slave.vagina > 0 && canDoVaginal(slave)) {
				set.add(`自从 ${he} is unskilled at using ${his} pussy, ${he} 被教导凯格尔练习及其他简单的阴道技巧。`);
				set.add(slaveSkillIncrease('vaginal', slave, skillIncrease));
			} else if (slave.skill.vaginal <= 10 && slave.vagina >= 0) {
				set.add(`自从 ${he} is unskilled at using ${his} 阴部，且不允许通过实践学习, ${he} 被教导凯格尔运动、阴道基础知识以及若干新体位。`);
				set.add(slaveSkillIncrease('vaginal', slave, skillIncrease));
			} else if (slave.skill.anal <= 10 && slave.anus > 0 && canDoAnal(slave)) {
				set.add(`自从 ${he} is a novice at taking it up ${his} butt, ${he} 被教导放松练习及其他简单的肛交基础知识。`);
				set.add(slaveSkillIncrease('anal', slave, skillIncrease));
			} else if (slave.skill.anal <= 10 && slave.anus >= 0) {
				set.add(`自从 ${he} is a novice at taking it up ${his} 臀部，且不允许通过实践学习, ${he} 被教导放松练习及其他简单的肛交基础知识。`);
				set.add(slaveSkillIncrease('anal', slave, skillIncrease));
			} else if (slave.skill.penetrative <= 10 && penetrativeSocialUse() >= 40 && (canPenetrate(slave) || slave.clit >= 3)) {
				set.add(`自从 ${he} is a novice at using ${his} ${slave.clit < 3 ? "dick" : "phallic clit"}, ${he} 被教导前戏、插入和运动的基础知识。`);
				set.add(slaveSkillIncrease('penetrative', slave, skillIncrease));
			} else if (slave.skill.penetrative <= 10 && penetrativeSocialUse() >= 40) {
				set.add(`自从 ${he} 在用人造阳具插入他人方面是个新手, ${he} 被教导前戏、插入和运动的基础知识。`);
				set.add(slaveSkillIncrease('penetrative', slave, skillIncrease));
			} else if (slave.skill.whoring <= 10) {
				set.add(`自从 ${he} 对买卖的门道几乎一无所知 ${his} body, ${he} 被教授基本的安全措施和其他简单的卖淫技巧。`);
				set.add(slaveSkillIncrease('whoring', slave, skillIncrease));
			} else if (slave.skill.entertainment <= 10) {
				set.add(`自从 ${his} entertainment value is limited to ${his} holes, ${he} 被教授简单的交谈技巧和其他名妓必备的素养。`);
				set.add(slaveSkillIncrease('entertainment', slave, skillIncrease));
			} else if (V.schoolroomUpgradeSkills === 1) {
				if (slave.skill.oral <= 30) {
					set.add(`完成了基础性奴隶课程, ${he} studies more advanced ways to use ${his} 用嘴唇和舌头取悦阴茎、阴户和肛门。`);
					set.add(slaveSkillIncrease('oral', slave, skillIncrease));
				} else if (slave.skill.whoring <= 30) {
					set.add(`完成了基础性奴隶课程, ${he} 学习中级卖淫技巧，包括如何尽可能保证安全并最大化 ${his} efficiency.`);
					set.add(slaveSkillIncrease('whoring', slave, skillIncrease));
				} else if (slave.skill.entertainment <= 30) {
					set.add(`完成了基础性奴隶课程, ${he} 学习交际花技艺，包括社交互动以及比直白求欢更含蓄的调情。`);
					set.add(slaveSkillIncrease('entertainment', slave, skillIncrease));
				} else if (slave.skill.vaginal <= 30 && slave.vagina >= 0) {
					set.add(`完成了基础性奴隶课程, ${he} 学习更高级的技巧和奇特的体位，以充分利用 ${his} ${(slave.vagina === 0) ? `处女阴户用于 ${his} 的第一次` : `pussy`}.`);
					set.add(slaveSkillIncrease('vaginal', slave, skillIncrease));
				} else if (slave.skill.anal <= 30) {
					set.add(`完成了基础性奴隶课程, ${he} 学习更高级的技巧和奇特的体位，以充分利用 ${his} ${(slave.anus === 0) ? `用于${his}第一次的处女后穴` : `ass`}.`);
					set.add(slaveSkillIncrease('anal', slave, skillIncrease));
				} else if (slave.skill.penetrative <= 30 && penetrativeSocialUse() >= 40) {
					set.add(`完成了基础性奴隶课程, ${he} 学习更高级的技巧和奇特的体位，以 ${canPenetrate(slave) ? `利用 ${his} 阴茎` : `better penetrate others`}.`);
					set.add(slaveSkillIncrease('penetrative', slave, skillIncrease));
				}
			}
		}
		if (lessons > 1) {
			r += ` ${He} passed ${num(lessons)} exams this week.`;
		}
		r += ' ' + [...set].join(' ');
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function generalLessons(slave) {
		// speedbumps at 0 and 15 allow players to fine tune education to meet FS demands.
		if (V.schoolroomRemodelBimbo === 1 && slave.assignment === Job.SCHOOL) {
			if (slave.intelligenceImplant > -15) {
				r += ` ${He} makes some progress `;
				if (slave.intelligenceImplant < 0) {
					r += `towards ${his} special education.`;
				} else {
					r += `in undoing ${his} education.`;
				}
				if (slave.intelligenceImplant > 15) {
					slave.intelligenceImplant -= Math.max(1, learning);
					if (slave.intelligenceImplant <= 15) {
						slave.intelligenceImplant = 15;
						r += ` ${He} is <span class="education neg">不再背负高等教育的负担。</span>`;
					}
				} else if (slave.intelligenceImplant > 0) {
					slave.intelligenceImplant -= Math.max(1, learning);
					if (slave.intelligenceImplant <= 0) {
						slave.intelligenceImplant = 0;
						r += ` ${He} is <span class="education neg">不再背负任何类似教育的负担。</span>`;
					}
				} else {
					slave.intelligenceImplant -= Math.max(1, learning);
					if (slave.intelligenceImplant <= -15) {
						slave.intelligenceImplant = -15;
						r += ` ${He} has completed ${his} special education, and for most purposes ${he} has become <span class="education neg">less intelligent.</span>`;
					}
				}
			}
		} else if (slave.intelligenceImplant < 30 && slave.assignment === Job.SCHOOL) {
			r += ` ${He} makes some progress `;
			if (slave.intelligenceImplant < 0) {
				r += `in correcting ${his} thought processes.`;
				slave.intelligenceImplant += Math.max(1, learning);
				if (slave.intelligenceImplant >= 0) {
					slave.intelligenceImplant = 0;
					r += ` ${His} 灾难性的教育已被撤销，在大多数情况下 ${he} has become <span class="intelligent">more intelligent.</span>`;
				}
			} else if (slave.intelligenceImplant < 15) {
				r += `towards a basic education.`;
				slave.intelligenceImplant += Math.max(1, learning);
				if (slave.intelligenceImplant >= 15) {
					slave.intelligenceImplant = 15;
					r += ` ${He} has completed ${his} basic courses, and for most purposes ${he} has become <span class="intelligent">more intelligent.</span>`;
				}
			} else {
				r += `in furthering ${his} education.`;
				slave.intelligenceImplant += Math.max(1, learning);
				if (slave.intelligenceImplant >= 30) {
					slave.intelligenceImplant = 30;
					r += ` ${He} has completed ${his} advanced education, and for most purposes ${he} has become <span class="intelligent">more intelligent.</span>`;
				}
			}
		} else if (slave.intelligenceImplant < 15 && slave.assignment === Job.CLASSES) {
			r += ` ${He} makes some progress `;
			if (slave.intelligenceImplant < 0) {
				r += `in correcting ${his} thought processes.`;
				slave.intelligenceImplant += Math.max(1, learning);
				if (slave.intelligenceImplant >= 0) {
					slave.intelligenceImplant = 0;
					r += ` ${His} 灾难性的教育已被撤销，在大多数情况下 ${he} has become <span class="intelligent">more intelligent.</span>`;
				}
			} else {
				r += `towards a basic education.`;
				slave.intelligenceImplant += Math.max(1, learning);
				if (slave.intelligenceImplant >= 15) {
					slave.intelligenceImplant = 15;
					r += ` ${He} 已完成奴隶教育课程，在大多数情况下 ${he} has become <span class="intelligent">more intelligent.</span>`;
				}
			}
		}
		slave.intelligenceImplant = Math.clamp(slave.intelligenceImplant, -15, 30);
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function speechLessons(slave) {
		let teacherBonus = 0;
		if (slave.assignment === Job.SCHOOL) {
			if (S.Schoolteacher) {
				if (S.Schoolteacher.accent >= 2) { // really === 2, because accent > 2 can't teach at all
					teacherBonus -= 5; // penalty for bad example
				}
				teacherBonus += (S.Schoolteacher.intelligence + S.Schoolteacher.intelligenceImplant) / 20; // -7 to 7
			}
			if (V.schoolroomUpgradeLanguage) {
				teacherBonus = Math.max(teacherBonus, 1); // automated teaching counterbalances terrible teachers
			}
			if (App.Entity.facilities.schoolroom.revivalistLanguageDecorationBonus()) {
				teacherBonus += 5;
			}
		}

		if (slave.intelligenceImplant >= 15 || slave.intelligenceImplant < 0) {
			if (slave.intelligence + teacherBonus > jsRandom(-110, 110)) {
				if (slave.accent > 3) {
					const langWeekThreshold = (V.schoolroomUpgradeLanguage === 0) ? 24 : 16;
					if (V.week - Math.max(0, slave.weekAcquired) > langWeekThreshold) {
						r += ` ${He} has <span class="improvement">learned some ${V.language},</span> and can make ${his} point with some gesturing, though ${he} speaks ${V.language} horribly.`;
						slave.accent--;
						if (slave.rules.speech === "language lessons") {
							slave.rules.speech = "accent elimination";
						}
					}
				} else if (slave.accent === 3) {
					r += ` ${He} has <span class="improvement">learned functional ${V.language}, </span>and can make ${himself} understood, though ${his} ${slave.nationality !== "Stateless" ? aNational(slave.nationality) : ``} 口音仍然相当重。`;
					slave.accent--;
				} else if (slave.accent === 2 && V.schoolroomUpgradeLanguage === 1) {
					r += ` ${He} has <span class="improvement">learned decent ${V.language}, </span>though ${he} retains enough of ${his} ${slave.nationality !== "Stateless" ? aNational(slave.nationality) : ``} accent to make ${his} voice distinctly sexy.`;
					slave.accent--;
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function tutorLessons(slave) {
		const skillIncrease = lessonSkillIncrease(slave);
		switch (tutorForSlave(slave)) {
			case "HeadGirl":
				if (App.Data.Careers.Leader.HG.includes(slave.career)) {
					r += ` ${He} 通过运用以下方面的适用技能让导师刮目相看： ${his} prior life as ${slave.career}. The service <span class="cash dec">will not offer a refund,</span> but does recognize ${him} 有资格担任女班长，这并不令人意外。`;
					slave.skill.headGirl = 200;
				} else {
					r += ` ${He} 花时间接受导师培训，学习如何成为一名称职的女班长。`;
					if (slave.skill.headGirl <= 20) {
						r += ` ${He} 太过不熟练，以至于导师教导 ${him} the basics. ${He} learns how to make slaves obey ${him} 以及如何处理轻伤。`;
					} else if (slave.skill.headGirl <= 60) {
						r += ` ${He} has some experience teaching others. The tutor has ${him} 练习教导奴隶如何取悦主人，并且已经 ${him} 参加关于奴隶心理学的讲座。`;
					} else if (slave.skill.headGirl <= 120) {
						r += ` The tutor arranges for ${him} 每周在不同地方工作，从处理急诊或在医院诊断病人，到为奴隶学校驯服抗拒的奴隶。 ${He} 真正成为了一个多面手。`;
					} else if (slave.skill.headGirl <= 200) {
						r += ` Now that ${he} has mastered individual skills, ${he} 被教导协助你管理整个巨型建筑。 ${He} 学习安保系统的运作方式，以及如何让每个奴隶发挥出最佳水平。`;
					}
					r += ` ${slaveSkillIncrease('headGirl', slave, skillIncrease)}`;
				}
				break;
			case "Recruiter":
				if (App.Data.Careers.Leader.recruiter.includes(slave.career)) {
					r += ` ${He} 通过运用以下方面的适用技能让导师刮目相看： ${his} prior life as ${slave.career}. The service <span class="cash dec">will not offer a refund,</span> but does recognize ${him} 已有资格担任招募者，这并不令人意外。`;
					slave.skill.recruiter = 200;
				} else {
					r += ` ${He} 花时间跟随导师训练，以成为一名高效的招募者。`;
					if (slave.skill.recruiter <= 20) {
						r += ` The tutor starts teaching ${him} the basics. ${He} 获得了关于交谈、发音、风格和时尚的课程。`;
					} else if (slave.skill.recruiter <= 60) {
						r += ` Having been taught the basics by ${his} tutor, ${he} is no longer awkward in conversation. But ${he} 还有很长的路要走，导师教授 ${him} how to carry ${himself} 以及如何解读他人的非言语暗示。`;
					} else if (slave.skill.recruiter <= 120) {
						r += ` 这位导师已经 ${him} practice convincing others. ${He} 观看关于奴隶心理学的在线讲座，并通过说服他人达成不利交易来付诸实践。`;
					} else if (slave.skill.recruiter <= 200) {
						r += ` Every move ${he} makes is practiced and calculated, yet looks entirely natural. He has ${him} 继续参加心理学讲座，并派出 ${him} 去说服自由公民自愿让自己沦为奴隶。`;
					}
					r += ` ${slaveSkillIncrease('recruiter', slave, skillIncrease)}`;
				}
				break;
			case "Bodyguard":
				if (App.Data.Careers.Leader.bodyguard.includes(slave.career)) {
					r += ` ${He} 通过运用以下方面的适用技能让导师刮目相看： ${his} prior life as ${slave.career}. The service <span class="cash dec">will not offer a refund,</span> but does recognize ${him} 有资格担任保镖，这毫不令人意外。`;
					slave.skill.bodyguard = 200;
				} else {
					r += ` ${He} 花时间跟随导师训练，以成为一名高效的保镖。`;
					if (slave.skill.bodyguard <= 20) {
						r += ` ${He} 以体能训练的形式接受个性化新兵训练，以确保 ${he} 具备进一步安保训练所需的基本技能。`;
					} else if (slave.skill.bodyguard <= 60) {
						r += ` The tutor trains ${him} 在使用和维护枪械方面，并通过 ${him} 反复的空枪训练，以灌输纪律性。`;
					} else if (slave.skill.bodyguard <= 120) {
						r += ` During the week ${he} 参加小规模冲突演习，并加入拱顶城周边的日常安保巡逻。`;
					} else if (slave.skill.bodyguard <= 200) {
						r += `${He} 接受战术和各种武器的多面训练，并在周末以一次实弹演习作为收尾。`;
					}
					r += ` ${slaveSkillIncrease('bodyguard', slave, skillIncrease)}`;
				}
				break;
			case "Madam":
				if (App.Data.Careers.Leader.madam.includes(slave.career)) {
					r += ` ${He} 通过运用以下方面的适用技能让导师刮目相看： ${his} prior life as ${slave.career}. The service <span class="cash dec">will not offer a refund,</span> but does recognize ${him} 有资格经营妓院，这一点毫不令人意外。`;
					slave.skill.madam = 200;
				} else {
					r += ` ${He} 花时间跟随导师学习，为成为一名能干的妓院老鸨而受训。`;
					if (slave.skill.madam <= 20) {
						r += ` The tutor teaches ${him} the basics of whoring. To make sure the customer pays before they're serviced, how to take care of hygiene and how to take care of whores' health.`;
					} else if (slave.skill.madam <= 60) {
						r += ` 学完基础知识后，课程转向学习如何最好地取悦客人。 ${He} 被教导如何交谈以及如何回应顾客的欲望。`;
					} else if (slave.skill.madam <= 120) {
						r += ` Now that ${he} 是一名娴熟的妓女，导师教授 ${him} how to discipline ${his} subordinate whores. ${He} 参加关于市场营销的线上讲座。`;
					} else if (slave.skill.madam <= 200) {
						r += ` ${He} 正逐渐精通从资产中榨取最大价值 ${he} 管理，并正在学习如何有效地经营妓院。`;
					}
					r += ` ${slaveSkillIncrease('madam', slave, skillIncrease)}`;
				}
				break;
			case "DJ":
				if (App.Data.Careers.Leader.DJ.includes(slave.career)) {
					r += ` ${He} 通过运用以下方面的适用技能让导师刮目相看： ${his} prior life as ${slave.career}. The service <span class="cash dec">will not offer a refund,</span> but does recognize ${him} 足以在俱乐部担任DJ，这并不令人意外。`;
					slave.skill.DJ = 200;
				} else {
					r += ` ${He} 花时间跟随导师接受训练，努力成为一名高效的俱乐部经理兼DJ。`;
					if (slave.skill.DJ <= 20) {
						r += ` 俱乐部对你的声望至关重要，而DJ负责管理俱乐部，所以课程要求相当严格。 ${He} 完全没有任何技能，因此导师正在教授。 ${him} the very basics. ${He} 正在接受类似军事化的舞蹈与仪态训练。`;
					} else if (slave.skill.DJ <= 60) {
						r += ` ${He} is still quite inexperienced, although ${he} 在交谈中至少不再尴尬了。 ${His} 课程重点集中在荡妇礼仪、舞蹈和仪态上，但 ${his} 动作仍然僵硬且不自信。`;
					} else if (slave.skill.DJ <= 120) {
						r += ` ${He} is already a skilled entertainer, yet ${his} DJ training continues. ${His} 训练现在更侧重于让 ${him} 负责管理整个俱乐部设施，这有助于提升公众对 ${his} owner. ${He} 被教导如何让客人感到宾至如归，以及如何管理 ${his} employees. `;
					} else if (slave.skill.DJ <= 200) {
						r += ` Every movement and gesture of ${him} must engage the crowd. ${He} is so well-trained that ${his} 妩媚而诱人的从容似乎完全浑然天成。 ${He} 还被教导如何照看下属俱乐部荡妇，确保她们发挥最佳状态，给客人带来难忘的体验。`;
					}
					r += ` ${slaveSkillIncrease('DJ', slave, skillIncrease)}`;
				}
				break;
			case "Nurse":
				if (App.Data.Careers.Leader.nurse.includes(slave.career)) {
					r += ` ${He} 通过运用以下方面的适用技能让导师刮目相看： ${his} prior life as ${slave.career}. The service <span class="cash dec">will not offer a refund,</span> but does recognize ${him} 被认定有资格经营诊所，这并不令人意外。`;
					slave.skill.nurse = 200;
				} else {
					r += ` ${He} 花时间跟随导师接受培训，以成为一名称职的临床护士。`;
					if (slave.skill.nurse <= 20) {
						r += ` ${He} 学习 bedside manner、急救和基础生理学，作为进一步医学辅导的基础。`;
					} else if (slave.skill.nurse <= 60) {
						r += ` During the week ${he} 在指导下执行常见医学检查、初步诊断和安全用药的指示。`;
					} else if (slave.skill.nurse <= 120) {
						r += ` ${He} 在导师监督下忙于观看生理学、病理学、生物化学及其他医学科目的讲座。`;
					} else if (slave.skill.nurse <= 200) {
						r += ` 除了大量冗长的医学讲座之外, ${he} 在监督下的模拟训练中学习急救护理和基础外科手术。`;
					}
					r += ` ${slaveSkillIncrease('nurse', slave, skillIncrease)}`;
				}
				break;
			case "Teacher":
				if (App.Data.Careers.Leader.schoolteacher.includes(slave.career)) {
					r += ` ${He} 通过运用以下方面的适用技能让导师刮目相看： ${his} prior life as ${slave.career}. The service <span class="cash dec">will not offer a refund,</span> but does recognize ${him} 有资格授课，这一点毫不令人意外。`;
					slave.skill.teacher = 200;
				} else {
					r += ` ${He} 花时间跟随导师，训练成为一名有成效的教师。`;
					if (slave.skill.teacher <= 20) {
						r += ` ${He} 如此无能，以至于导师不得不教 ${him} the very basics before ${he} can progress any further. ${He} 接受语法和算术课程。`;
					} else if (slave.skill.teacher <= 60) {
						r += ` Now that ${he} 对基础有一些了解，导师有 ${him} 参加关于语法、数学和发音的更高级讲座。`;
					} else if (slave.skill.teacher <= 120) {
						r += ` Having mastered basic skills, ${he} is now being taught how to teach others. The tutor sends ${him} 往当地的一所奴隶学校工作。`;
					} else if (slave.skill.teacher <= 200) {
						r += ` ${He} 现在懂得如何教导他人，并且正在学习如何教导那些不会说这门语言、有身体或精神残疾，或只是不愿意学习的学生。`;
					}
					r += ` ${slaveSkillIncrease('teacher', slave, skillIncrease)}`;
				}
				break;
			case "Attendant":
				if (App.Data.Careers.Leader.attendant.includes(slave.career)) {
					r += ` ${He} 通过运用以下方面的适用技能让导师刮目相看： ${his} prior life as ${slave.career}. The service <span class="cash dec">will not offer a refund,</span> but does recognize ${him} 被认为有资格管理水疗中心，这并不令人意外。`;
					slave.skill.attendant = 200;
				} else {
					r += ` ${He} 花时间跟随导师训练，学习如何成为一名高效的水疗服务员。`;
					if (slave.skill.attendant <= 20) {
						r += ` This week, a tutor has ${him} 在泳池边招待客人并提供背部按摩，这项练习最重要的是培养沉静的耐心。`;
					} else if (slave.skill.attendant <= 60) {
						r += ` ${He} 跟随导师练习按摩技巧，直到 ${his} 双手酸痛，然后还要在线上求助热线上煎熬数小时，听人倾诉烦恼。`;
					} else if (slave.skill.attendant <= 120) {
						r += ` A tutor teaches ${him} relaxing physical therapies. Additionally ${he} 参加一门应用心理学课程，专注于心理健康与压力管理。`;
					} else if (slave.skill.attendant <= 200) {
						r += ` ${He} 花了一周时间观看精神病学和物理治疗的讲座，随后参加了由……安排的实践考试 ${his} tutor.`;
					}
					r += ` ${slaveSkillIncrease('attendant', slave, skillIncrease)}`;
				}
				break;
			case "Matron":
				if (App.Data.Careers.Leader.matron.includes(slave.career)) {
					r += ` ${He} 通过运用以下方面的适用技能让导师刮目相看： ${his} prior life as ${slave.career}. The service <span class="cash dec">will not offer a refund,</span> but does recognize ${him} 被认定有资格经营托儿所，这并不令人意外。`;
					slave.skill.matron = 200;
				} else {
					r += ` ${He} 与一位导师共度时光，接受培训以成为称职的托儿所所长。`;
					if (slave.skill.matron <= 20) {
						r += ` The tutor teaches ${him} 如何照料孕期的身体：吃好、休息好，避免剧烈活动。`;
					} else if (slave.skill.matron <= 60) {
						r += ` ${He} 学习如何为婴儿的出生做好最佳的身体准备，以及如何在婴儿出生后照料它。`;
					} else if (slave.skill.matron <= 120) {
						r += ` 这位导师已经 ${him} 在当地医院担任助产士。 ${He} 还参加关于儿童发展和儿童心理学的讲座。`;
					} else if (slave.skill.matron <= 200) {
						r += ` ${He} 继续参加讲座，但与此同时导师还教授 ${him} 如何在他人怀孕期间照顾她们。 ${He}'很快就学会了如何最好地养育孩子。`;
					}
					r += ` ${slaveSkillIncrease('matron', slave, skillIncrease)}`;
				}
				break;
			case "Stewardess":
				if (App.Data.Careers.Leader.stewardess.includes(slave.career)) {
					r += ` ${He} 通过运用以下方面的适用技能让导师刮目相看： ${his} prior life as ${slave.career}. The service <span class="cash dec">will not offer a refund,</span> but does recognize ${him} 有资格监督仆人，这并不令人意外。`;
					slave.skill.stewardess = 200;
				} else {
					r += ` ${He} 花时间跟随家教学习，培训成为一名得力的女管家。`;
					if (slave.skill.stewardess <= 20) {
						r += ` ${He} 没有做仆人的技能，因此家教教授 ${him} 基础知识：打扫什么、如何打扫以及使用哪些用品。`;
					} else if (slave.skill.stewardess <= 60) {
						r += ` Having been taught the basics, ${his} 学习继续进行，跟随清洁队前往你生态建筑群的各个区域，以获得实践经验，并熟悉所有扇区的清洁流程。`;
					} else if (slave.skill.stewardess <= 120) {
						r += ` 这位导师已经 ${him} 参加关于奴隶驯服与管理的讲座，为后续做准备 ${him} for running a facility. ${He} 继续与清洁队一起工作，但现在外出时会担任指挥。`;
					} else if (slave.skill.stewardess <= 200) {
						r += ` ${He} 对你的生态建筑群了如指掌，每个角落都熟悉。 ${He} 不再随你的清洁队同行，而是 ${he} organizes their deployments. ${He} 正逐渐成为一名娴熟的管理者。`;
					}
					r += ` ${slaveSkillIncrease('stewardess', slave, skillIncrease)}`;
				}
				break;
			case "Milkmaid":
				if (App.Data.Careers.Leader.milkmaid.includes(slave.career)) {
					r += ` ${He} 通过运用以下方面的适用技能让导师刮目相看： ${his} prior life as ${slave.career}. The service <span class="cash dec">will not offer a refund,</span> but does recognize ${him} 有资格经营一家散养奶牛场，这并不令人意外。`;
					slave.skill.milkmaid = 200;
				} else {
					r += ` ${He} 花时间跟随导师训练，成为一名能干的挤奶女工。`;
					if (slave.skill.milkmaid <= 20) {
						r += ` The tutor teaches ${him} the basics. ${He} 被教导该吃什么以最大化产奶量，以及如何挤奶。`;
					} else if (slave.skill.milkmaid <= 60) {
						r += ` 在学完基础知识后，导师已经 ${him} 在农场工作，给奶牛挤奶。 ${He} 还参加关于营养与健康的在线讲座。`;
					} else if (slave.skill.milkmaid <= 120) {
						r += ` 已经学会了如何挤奶，以及如何保养身体以尽可能多地分泌体液, ${his} training shifts to teach ${him} leadership skills.`;
					} else if (slave.skill.milkmaid <= 200) {
						r += ` ${He} 正成为一名老练的领导者，知道如何从……身上榨出最后一滴奶和精液 ${his} cows. The tutor believes ${he} will soon be able to run ${his} facility on ${his} own.`;
					}
					r += ` ${slaveSkillIncrease('milkmaid', slave, skillIncrease)}`;
				}
				break;
			case "Farmer":
				if (App.Data.Careers.Leader.farmer.includes(slave.career)) {
					r += ` ${He} 通过运用以下方面的适用技能让导师刮目相看： ${his} prior life as ${slave.career}. The service <span class="cash dec">will not offer a refund,</span> but does recognize ${him} 完全有资格经营农场，这并不令人意外。`;
					slave.skill.farmer = 200;
				} else {
					r += ` ${He} 花时间跟随导师学习，训练成为一名高效的农夫。`;
					if (slave.skill.farmer <= 20) {
						r += ` 这位导师已经 ${him} 在农场劳作，没有什么比实践学习更有效。 ${He} 学习如何种植作物以及如何照料农场动物。`;
					} else if (slave.skill.farmer <= 60) {
						r += ` 熟悉了农业之后，导师现在拥有 ${him} 参加关于其背后科学的讲座。 ${His} 知识因此大大增加。`;
					} else if (slave.skill.farmer <= 120) {
						r += ` ${He} oversees a group of farmhands as they care for the animals and plow the fields. Having mastered farming, ${he}'s now training ${his} leadership skills.`;
					} else if (slave.skill.farmer <= 200) {
						r += ` 这位导师已经 ${him} lead an entire farm. ${He} 管理各个方面，而且做得令人钦佩。 ${He} 还被介绍了奴隶养殖的另一面，即 "shows". It doesn'没过多久 ${he}'s overseeing those too.`;
					}
					r += ` ${slaveSkillIncrease('farmer', slave, skillIncrease)}`;
				}
				break;
			case "Wardeness":
				if (App.Data.Careers.Leader.wardeness.includes(slave.career)) {
					r += ` ${He} 通过运用以下方面的适用技能让导师刮目相看： ${his} prior life as ${slave.career}. The service <span class="cash dec">will not offer a refund,</span> but does recognize ${him} 被认为有资格监管牢房区，这并不令人意外。`;
					slave.skill.wardeness = 200;
				} else {
					r += ` ${He} 花时间跟随导师训练，以成为一名能干的牢房区女看守。`;
					if (slave.skill.wardeness <= 20) {
						r += ` A tutor takes ${him} 学习基本自卫技巧以及监狱设备的安全使用方法。`;
					} else if (slave.skill.wardeness <= 60) {
						r += ` ${He} 与导师练习摔跤擒拿技巧，导师还示范了 ${him} 如何捆绑反抗的受害者。`;
					} else if (slave.skill.wardeness <= 120) {
						r += ` The correctional psychology lectures ${he} 本周的观察不受道德束缚。 ${He} 学习如何更有效地管理囚犯。`;
					} else if (slave.skill.wardeness <= 200) {
						r += ` ${He} 得以向一位经验丰富的导师学习强化审讯技巧，还有大量以活人为对象的示范，包括 ${himself}.`;
					}
					r += ` ${slaveSkillIncrease('wardeness', slave, skillIncrease)}`;
				}
				break;
			default:
				r += `tutorLessons ERROR unknown skill`;
		}
		if (tutorForSlave(slave)) {
			const skill = slave.skill[tutorKeyToSkillKey(tutorForSlave(slave))];
			r += ` ${He} is currently ${Math.round((skill / Constant.MASTERED_XP) * 100)}% 通过训练，预计将在大约 ${numberWithPluralOne(Math.ceil((Constant.MASTERED_XP - skill) / lessonSkillIncrease(slave)), "week")}.`;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function graduation(slave) {
		// can't graduate a slave not in the classroom
		if (slave.assignment !== Job.CLASSES) {
			return;
		}

		// check if the slave has something left to learn
		if (slave.intelligenceImplant < 15) {
			return;
		}
		if (slave.voice > 0 && slave.accent > 1 && (slave.accent > 2 || V.schoolroomUpgradeLanguage > 0)) {
			return;
		}
		if (slave.skill.oral <= 10 || slave.skill.whoring <= 10 ||
			slave.skill.entertainment <= 10 || slave.skill.anal <= 10 ||
			(V.schoolroomUpgradeSkills > 0 &&
				(
					slave.skill.oral <= 30 || slave.skill.whoring <= 30 ||
					slave.skill.entertainment <= 30 || slave.skill.anal <= 30
				))) {
			return;
		}
		if (slave.vagina >= 0 && (slave.skill.vaginal <= 10 || (V.schoolroomUpgradeSkills > 0 && slave.skill.vaginal <= 30))) {
			return;
		}
		if (penetrativeSocialUse() >= 40 && (slave.skill.penetrative <= 10 || (V.schoolroomUpgradeSkills > 0 && slave.skill.penetrative <= 30))) {
			return;
		}
		if (needsTutoring(slave)) {
			return;
		}

		// Throw the slave out
		r += ` ${He} can learn little from further classes, <span class="noteworthy">`;
		if (V.assignmentRecords[slave.ID]) {
			let oldJob = V.assignmentRecords[slave.ID];
			assignJobSafely(slave, oldJob);
			if (slave.choosesOwnAssignment === 1) {
				r += ` so ${he} 在选择另一项任务前稍作休息。`;
				// @ts-ignore
			} else if (slave.assignment === Job.REST) {
				if (oldJob !== Job.REST) {
					r += ` and since ${he} was unable to return to ${his} old job (${oldJob}), ${his} 该任务已默认设为休息。`;
				} else {
					r += ` so ${he} has returned to resting.`;
				}
			} else {
				r += ` so ${he} goes back to ${oldJob}.`;
			}
		} else {
			r += ` so ${his} 该任务已默认设为休息。`;
			removeJob(slave, slave.assignment);
		}
		r += `</span>`;
	}
};
