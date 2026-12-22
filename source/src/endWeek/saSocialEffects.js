// cSpell:ignore miscegenating

/** Apply and return description of social effects
 * @param {FC.ReportSlave} slave
 */
App.SlaveAssignment.saSocialEffects = function(slave) {
	const {His, his, him, he, girl, wife} = getPronouns(slave);
	let netFailedElite = 0;

	/** Build a social effect object
	 * @param {FC.FutureSocietyDeco|""} FS
	 * @param {number} magnitude positive or negative value (a small integer, or a fraction between -1 and 1)
	 * @param {string} shortDesc for compact/list mode (text string)
	 * @param {string} longDesc for expanded mode (HTML string)
	 * @param {boolean} [creditFacility=false] true if the effect is only due to the facility she's assigned to
	 */
	function SocialEffect(FS, magnitude, shortDesc, longDesc, creditFacility = false) {
		this.FS = FS;
		this.magnitude = magnitude;
		this.shortDesc = shortDesc;
		this.longDesc = longDesc;
		this.creditFacility = creditFacility;
	}

	/** @returns {FC.SlaveSocialEffect[]} */
	function makeSocialEffects() {
		let t = [];

		const modScore = SlaveStatsChecker.modScore(slave);

		if (FutureSocieties.isActive('FSSupremacist')) {
			if (slave.race === V.arcologies[0].FSSupremacistRace) {
				if ([Job.ARCADE, Job.PUBLIC, Job.CLUB, Job.WHORE, Job.GLORYHOLE, Job.BROTHEL].includes(slave.assignment)) {
					t.push(new SocialEffect("Supremacist", -1, "降级的种族工作",
						`社会 <span class="red">${V.arcologies[0].FSSupremacist >= V.FSLockinLevel * 0.6 ? "strongly " : ''}disapproves</span> 你让一名属于 ${V.arcologies[0].FSSupremacistRace} 以一种有辱人格的公共角色进行比赛；这也阻碍了对 ${V.arcologies[0].FSSupremacistRace} 优势。`, true));
				} else if (slave.assignment === Job.HEADGIRL) {
					t.push(new SocialEffect("Supremacist", 2, "女学生种族",
						`社会 <span class="green">strongly approves</span> 你让一名属于 ${V.arcologies[0].FSSupremacistRace} 种族的奴隶担任首席女仆这一领导职位，宣扬那些属于 ${V.arcologies[0].FSSupremacistRace} 种族的人应当处于凌驾于他人之上的权力位置。`));
				} else if (slave.assignment === Job.RECRUITER) {
					t.push(new SocialEffect("Supremacist", 2, "招募者种族",
						`社会 <span class="green">strongly approves</span> 你让一名属于 ${V.arcologies[0].FSSupremacistRace} 种族的奴隶担任招募员这一领导职位，宣扬这样一种观念：那些属于 ${V.arcologies[0].FSSupremacistRace} 种族应带头奴役其他种族。`));
				} else if (slave.assignment === Job.CONCUBINE) {
					t.push(new SocialEffect("Supremacist", 2, "妾室种族",
						`社会 <span class="green">strongly approves</span> 你让一名属于 ${V.arcologies[0].FSSupremacistRace} 种族作为你的妾室处于重要地位，推行这样一种观念：你最宠爱的床奴自然应属于 ${V.arcologies[0].FSSupremacistRace} 种族。`));
				} else {
					t.push(new SocialEffect("Supremacist", 0, "常规种族工作",
						`社会并不反对你保有一名属于以下种族的奴隶： ${V.arcologies[0].FSSupremacistRace} 种族，自从 ${he} 并未处于公开羞辱性的角色中。`));
				}
				if (slave.pregKnown === 1) {
					if (slave.pregSource > 0) {
						const dad = findFather(slave.pregSource);
						if (dad) {
							if (V.arcologies[0].FSSupremacistRace === "mixed race") {
								t.push(new SocialEffect("Supremacist", 2, "混血种族繁殖",
									`社会 <span class="green">strongly approves</span> of your using slave breeders like ${slave.slaveName} 以传播新的混血种族文明。`));
							} else if (slave.race !== dad.race) {
								t.push(new SocialEffect("Supremacist", -2, "Miscegenation",
									`社会 <span class="red">strongly disapproves</span> of your allowing a pure ${V.arcologies[0].FSSupremacistRace} 使奴隶的子宫被玷污 ${dad.slaveName}'s ${dad.race} 种子。`));
							} else {
								t.push(new SocialEffect("Supremacist", 2, "纯种种族繁殖",
									`社会 <span class="green">strongly approves</span> of your using slave breeders like ${slave.slaveName} 繁衍 ${V.arcologies[0].FSSupremacistRace} 文明。`));
							}
						}
					}
				}
				if (slave.fuckdoll > 0) {
					t.push(new SocialEffect("Supremacist", -2, "优越种族玩偶",
						`社会 <span class="red">强烈反对</span> 你拥有 ${addA(V.arcologies[0].FSSupremacistRace)} 玩偶。`));
				}
			} else {
				t.push(new SocialEffect("Supremacist", 1, "劣等种族奴隶",
					`社会 <span class="green">赞成</span> 你保留了一个劣等种族的奴隶；这也推动了 ${V.arcologies[0].FSSupremacistRace} 优势。`));
				if (slave.fuckdoll > 0) {
					t.push(new SocialEffect("Supremacist", 1, "劣等种族玩偶",
						`社会 <span class="green">approves</span> 你保留了一个劣等种族的性爱玩偶。`));
				}
				if (V.arcologies[0].FSSupremacistRace === "mixed race") {
					if (slave.pregKnown === 1) {
						if (slave.pregSource > 0) {
							const dad = findFather(slave.pregSource);
							if (dad) {
								if (slave.race === dad.race) {
									t.push(new SocialEffect("Supremacist", -2, "纯种种族繁殖",
										`社会 <span class="red">strongly disapproves</span> 你允许你的奴隶繁殖者繁衍他们所谓的纯种，而不是为种族混合的进步做出贡献。`));
								} else {
									t.push(new SocialEffect("Supremacist", 2, "混血种族繁殖",
										`社会 <span class="green">强烈赞成</span> 你从劣等纯血中产生了优越的混血后代 ${slave.race} 母亲和 ${dad.race} 父亲。`));
								}
							}
						}
					}
				}
			}
		}

		if (FutureSocieties.isActive('FSSubjugationist')) {
			if (slave.race === V.arcologies[0].FSSubjugationistRace) {
				t.push(new SocialEffect("Subjugationist", 1, "劣等种族奴隶",
					`社会 <span class="green">approves</span> 你保留了一个臣民奴隶 ${V.arcologies[0].FSSubjugationistRace} 种族；这也会推进 ${V.arcologies[0].FSSubjugationistRace} 低人一等。`));
				if (slave.ovaries === 0) {
					if (slave.balls === 0 || slave.vasectomy === 1) {
						let r = [];
						r.push(`社会 <span class="green">approves</span> of ${slave.slaveName}'s`);
						if (slave.vasectomy === 1 && slave.balls > 0) {
							r.push(`vasectomy,`);
						} else if (slave.dick > 0) {
							r.push(`gelding,`);
						} else {
							r.push(`sterilization,`);
						}
						r.push(`这确保了 ${he} 不会传播 ${V.arcologies[0].FSSubjugationistRace} 种族。`);
						t.push(new SocialEffect("Subjugationist", 1, "绝育劣等奴隶", r.join(' ')));
					}
				}
				if (slave.fuckdoll > 0) {
					t.push(new SocialEffect("Subjugationist", 1, "劣等种族玩偶",
						`社会 <span class="green">approves</span> 你豢养了一名……的性玩偶 ${V.arcologies[0].FSSubjugationistRace} 种族。`));
				}
			} else {
				if (slave.pregKnown === 1 && slave.pregSource > 0) {
					const dad = findFather(slave.pregSource);
					if (dad) {
						if (dad.race === V.arcologies[0].FSSubjugationistRace) {
							t.push(new SocialEffect("Subjugationist", -2, "Miscegenation",
								`社会 <span class="red">strongly disapproves</span> of your allowing ${slave.slaveName}'的子宫被玷污@${addA(V.arcologies[0].FSSubjugationistRace)} 类人之下 ${dad.slaveName}.`));
						} else if (V.arcologies[0].FSSubjugationistRace === "mixed race" && slave.race !== dad.race) {
							t.push(new SocialEffect("Subjugationist", -2, "Miscegenation",
								`社会 <span class="red">strongly disapproves</span> 你通过让纯血奴隶血统混血来繁育混血杂种。`));
						}
					}
				}
			}
		}

		if (FutureSocieties.isActive('FSYouthPreferentialist')) {
			if (slave.geneMods.NCS > 0 && slave.visualAge <= 18) {
				t.push(new SocialEffect("青年优先主义者", 2, "NCS青春化",
					`社会 <span class="green">strongly approves</span> of you keeping ${slave.slaveName} forever young and youthening; 这助长了年轻奴隶的风尚。`));
			} else if (slave.visualAge < 30) {
				const youthRepChange = ((30 - slave.visualAge) / 5);
				t.push(new SocialEffect("青年优先主义者", youthRepChange, "年轻貌的奴隶",
					`社会 <span class="green">approves</span> of ${slave.slaveName}'s youthful body; ${he} 助长了年轻奴隶的风尚。`));
			}
		} else if (FutureSocieties.isActive('FSMaturityPreferentialist')) {
			if (slave.visualAge >= 30) {
				const matureRepChange = ((slave.visualAge - 25) / 5);
				t.push(new SocialEffect("成熟优先主义者", matureRepChange, "成熟貌的奴隶",
					`社会 <span class="green">approves</span> of ${slave.slaveName}'s mature body; ${he} 助长了年长女性的风尚。`));
			}
		}

		if (FutureSocieties.isActive('FSPetiteAdmiration')) {
			if (heightPass(slave)) {
				t.push(new SocialEffect("娇小崇拜", 1, "矮小的奴隶",
					`社会 <span class="green">approves</span> 让奴隶保持矮至 ${slave.slaveName} is; ${he} 推动更矮奴隶的时尚潮流。`));
			} else if (slave.height >= 170) {
				t.push(new SocialEffect("娇小崇拜", -1, "高大的奴隶",
					`社会 <span class="red">frowns</span> 让奴隶保持高至 ${slave.slaveName}; ${he} 阻碍更矮奴隶的时尚潮流。`));
			}
		} else if (FutureSocieties.isActive('FSStatuesqueGlorification')) {
			if (heightPass(slave)) {
				t.push(new SocialEffect("高挑健美颂扬", 1, "高大的奴隶",
					`社会 <span class="green">批准</span> 让奴隶保持高至 ${slave.slaveName} is; ${he} 助长了以更高大的奴隶为时尚的风气。`));
			} else {
				t.push(new SocialEffect("高挑健美颂扬", -1, "矮小的奴隶",
					`社会 <span class="red">frowns</span> 让某人保持像……一样矮得令人尴尬的身高${slave.slaveName}; ${he} 阻碍了以更高大的奴隶为时尚的风气。`));
			}
		}

		if (FutureSocieties.isActive('FSGenderRadicalist')) {
			if (slave.balls > 0 && slave.pubertyXY === 0 && slave.physicalAge >= V.potencyAge) {
				t.push(new SocialEffect("性别激进主义者", 2, "回避男性青春期",
					`社会 <span class="green">批准</span>你保留 ${slave.slaveName} from going through puberty; this advances public interest in ${girl}s with soft little dicks.`));
			} else if (slave.balls > 0 && slave.dick > 0 && slave.hormoneBalance >= 100) {
				t.push(new SocialEffect("性别激进主义者", 1, "Feminization",
					`社会 <span class="green">批准</span> 你的重度荷尔蒙女性化 ${slave.slaveName}; this advances public interest in ${girl}s with soft little dicks.`));
			} else if (slave.dick > 0 && slave.balls === 0) {
				t.push(new SocialEffect("性别激进主义者", 1, "被阉割的奴隶",
					`社会 <span class="green">批准</span>你保留一个被阉割的奴隶；这推动了公众对 ${girl}s with soft dickclits.`));
			} else if (slave.dick > 0 && slave.anus > 0 && slave.devotion > 20 && slave.trust >= -20) {
				t.push(new SocialEffect("性别激进主义者", 1, "满足的阴茎女孩下位",
					`社会 <span class="green">approves</span> 你养着一个心满意足的扶她小受; 这推动了公众对 ${girl}s 在被操屁股时会硬起来。`));
			}
		} else if (FutureSocieties.isActive('FSGenderFundamentalist')) {
			if (!FutureSocieties.isActive('FSRestart')) {
				if (slave.bellyPreg >= 1500) {
					t.push(new SocialEffect("性别原教旨主义者", 1, "Pregnant",
						`社会 <span class="green">${V.arcologies[0].FSGenderFundamentalist >= V.FSLockinLevel * 0.5 ? "strongly " : ""}approves</span> of your keeping a pregnant slave; 这也支持了奴隶女性应当生育的观念。`));
				} else if (slave.preg === 0 && isFertile(slave, true)) {
					t.push(new SocialEffect("性别原教旨主义者", 1, "Fertile",
						`社会 <span class="green">${V.arcologies[0].FSGenderFundamentalist >= V.FSLockinLevel * 0.5 ? "strongly " : ""}approves</span> of your keeping a slave fertile; 这也支持了奴隶女性应当生育的观念。`));
				}
			} else {
				if (slave.hips > slave.shoulders) {
					t.push(new SocialEffect("性别原教旨主义者", 1, "女性化的身材",
						`社会 <span class="green">approves</span> 让奴隶保持女性化的身材。`));
				}
			}
			if ((slave.intelligenceImplant > 15 || slave.intelligenceImplant < 0) && V.arcologies[0].FSGenderFundamentalistLawBimbo === 1) {
				t.push(new SocialEffect("性别原教旨主义者", -1, "受过教育的女性",
					`社会 <span class="red">disapproves</span> 鼓励女性接受教育。`));
			}
			if (slave.devotion <= 95 && canPenetrate(slave)) {
				t.push(new SocialEffect("性别原教旨主义者", -1, "能够穿透，不虔诚",
					`社会 <span class="red">disapproves</span> of ${slave.slaveName}'挺硬、不受拘束的鸡巴，因为${he}不是't even worshipful of you.`));
			}
		}

		function repopRacialPregnancy() {
			if (FutureSocieties.isActive('FSSubjugationist') && (slave.race === V.arcologies[0].FSSubjugationistRace)) {
				t.push(new SocialEffect("Repopulationist", 0, "不受欢迎的种族（征服主义者）",
					`他们只是希望 ${he} wasn't ${V.arcologies[0].FSSubjugationistRace}, 当然。`));
			} else if (FutureSocieties.isActive('FSSupremacist') && (slave.race === V.arcologies[0].FSSupremacistRace)) {
				t.push(new SocialEffect("Repopulationist", 0, "受欢迎的种族（种族优越主义者）",
					`${he}是${V.arcologies[0].FSSupremacistRace}这一点只会让它更妙。`));
			}
		}

		if (FutureSocieties.isActive('FSRepopulationFocus')) {
			if (slave.preg > slave.pregData.normalBirth / 1.33) {
				if (slave.pregType >= 20) {
					t.push(new SocialEffect("Repopulationist", 5, "Broodmother",
						`社会对${slave.slaveName}致力于怀孕<span class="green">极为满意</span>。`));
				} else if (slave.pregType >= 10) {
					t.push(new SocialEffect("Repopulationist", 3, "多胎妊娠（数量大）",
						`社会对${slave.slaveName}异常巨大的孕肚<span class="green">感到满意</span>。`));
				} else {
					t.push(new SocialEffect("Repopulationist", 2, "妊娠晚期",
						`社会对<span class="green">感到满意</span>。${slave.slaveName}'s 晚期妊娠。`));
				}
				repopRacialPregnancy();
			} else if (slave.weight > 130) {
				let r = [];
				r.push(`${slave.slaveName} 太胖了，社会只能默认她肚子里怀着孩子，尽管人们希望这一点能更明显些。`);
				if (slave.pregWeek < 0) {
					r.push(`但对${him}来说幸运的是，${his}最近分娩的消息已传开，<span class="green">令大众安心</span>，${he}仍能生育。`);
					t.push(new SocialEffect("Repopulationist", 2, "肥胖的近期产妇", r.join(" ")));
				} else if (slave.collar === "preg biometrics") {
					if (slave.preg > 0) {
						r.push(`<span class="green">他们的愿望已实现</span>由 ${slave.slaveName}'的项圈露出${his}子宫的秘密${slave.pregType > 1 ? 's' : ''}即使${his} 身体正竭尽全力维持 ${slave.pregType > 1 ? "them" : "it"} 隐藏。`);
						t.push(new SocialEffect("Repopulationist", 2, "肥胖妊娠", r.join(" ")));
						repopRacialPregnancy();
					} else if (slave.preg <= 0) {
						r.push(`<span class="red">幻象破灭</span>：${slave.slaveName}的项圈露出了${his}空虚的子宫。`);
						t.push(new SocialEffect("Repopulationist", -2, "体态丰满但未怀孕", r.join(" ")));
					}
				}
			} else if (slave.bellyPreg >= 1500) {
				t.push(new SocialEffect("Repopulationist", 1, "明显怀孕",
					`社会对<span class="green">感到满意</span>。${slave.slaveName}'s 怀孕。`));
				repopRacialPregnancy();
			} else if (FutureSocieties.isActive('FSSubjugationist') && (slave.race === V.arcologies[0].FSSubjugationistRace) && slave.bellyImplant >= 1500) {
				t.push(new SocialEffect("", 0.1, "劣等种族的腹部植入物（繁衍重点）",
					`社会 <span class="green">满意</span> with ${slave.slaveName}'塞满植入物的肚子，因为${his}那种人真的不该't be breeding.`));
			} else if (slave.bellyImplant >= 1500 && ((slave.ovaries === 0 && slave.mpreg === 0) || slave.preg < -1)) {
				t.push(new SocialEffect("", 0.1, "为不孕奴隶植入的孕腹植入物（人口繁衍重点）",
					`社会 <span class="green">接受</span> ${slave.slaveName}'s implant-filled belly due to ${his} 不育。`));
			} else if (slave.collar === "preg biometrics" && slave.preg > 0) {
				t.push(new SocialEffect("Repopulationist", 1, "妊娠生物特征",
					`社会对<span class="green">感到满意</span>。${slave.slaveName}'s collar revealing ${his} womb'的秘密${slave.pregType > 1 ? 's' : ''}即使${his} 身体正竭尽全力维持 ${slave.pregType > 1 ? "them" : "it"} 隐藏。`));
				repopRacialPregnancy();
			} else if (slave.pregWeek < 0) {
				t.push(new SocialEffect("Repopulationist", 2, "近期分娩",
					`社会对<span class="green">感到满意</span>。${slave.slaveName}'s recent birth.`));
			} else if (App.Data.misc.fakeBellies.includes(slave.bellyAccessory)) {
				t.push(new SocialEffect("", 0.01, "假肚子（人口复兴专注）",
					`社会对<span class="green">placated</span>的${slave.slaveName}'s fake belly.`));
			} else if (FutureSocieties.isActive('FSSubjugationist') && (slave.race === V.arcologies[0].FSSubjugationistRace)) {
				t.push(new SocialEffect("Repopulationist", 0, "未怀孕但属劣等种族（征服主义者）",
					`社会完全接受${slave.slaveName} 不生育。${His} 不过，肚子还是小得不好看。`));
			} else if ((slave.ovaries === 0 && slave.mpreg === 0) || (slave.preg < -1) || (slave.pubertyXX === 0)) {
				t.push(new SocialEffect("Repopulationist", -1, "无法怀孕",
					`对于 ${slave.slaveName} 无法怀孕，社会<span class="red">略感失望</span>。`));
			} else if (slave.contraceptives === 1 && slave.pregKnown === 0) {
				t.push(new SocialEffect("Repopulationist", -2, "正在使用避孕措施",
					`社会对<span class="red">disapproving</span>的${slave.slaveName}'s contraceptive regimen.`));
			} else {
				t.push(new SocialEffect("Repopulationist", -2, "未明显怀孕",
					`社会<span class="red">不赞同</span>${slave.slaveName}没有孕肚。`));
			}
			if (slave.abortionTat > 0) {
				t.push(new SocialEffect("Repopulationist", -1, "堕胎纹身",
					`社会 <span class="red">is disgusted</span> 依着所饰挂的堕胎孩子的计数 ${his} 皮肤。`));
			}
			if (slave.birthsTat > 0) {
				t.push(new SocialEffect("Repopulationist", 1, "出生纹身",
					`社会 <span class="green">is pleased</span> 以装点其上的成功分娩计数 ${his} 皮肤。`));
			}
		} else if (FutureSocieties.isActive('FSRestart')) {
			if (slave.chastityVagina) {
				t.push(new SocialEffect("Eugenics", 1, "阴道贞洁",
					`你管束 ${his} 的阴道，社会<span class="green">略感满意</span>。`));
			}
			if (slave.chastityPenis) {
				t.push(new SocialEffect("Eugenics", 1, "阴茎贞洁",
					`你管束 ${his} 的阴茎，社会<span class="green">略感满意</span>。`));
			}
			if (slave.breedingMark === 1 && V.propOutcome === 1) {
				if (slave.pregKnown === 1 && (slave.pregSource === SID.PC || slave.pregSource === SID.ELITE)) {
					let r = [];
					r.push(`社会精英<span class="green">感到满意</span>`);
					if (slave.pregSource === SID.PC) {
						r.push(`your`);
					} else if (slave.pregSource === SID.ELITE) {
						r.push(`一名精英`);
					}
					r.push(`孩子${slave.pregType > 1 ? 'ren are' : ' is'}在 ${him} 体内成长。覆盖 ${his} 下腹的印记，连同 ${his} 的孕态与祝福，<span class="green">令</span>你的民众倾心。`);
					netFailedElite -= (5 + slave.pregType);
					t.push(new SocialEffect("Eugenics", 3, "携带精英婴儿的繁殖者", r.join(' ')));
					if (slave.abortionTat > 0) {
						r = [];
						r.push(`这`);
						if (slave.abortionTat > 1) {
							r.push(`流产儿童的数量`);
						} else {
							r.push(`标记流产儿童的纹身`);
						}
						r.push(`装饰 ${his} 中间<span class="red">感到担忧，</span>然而。`);
						t.push(new SocialEffect("Eugenics", -1, "精英繁殖者的流产纹身", r.join(' ')));
					}
				}
			} else {
				if (slave.preg > slave.pregData.normalBirth / 1.33) {
					if (slave.pregType >= 10) {
						t.push(new SocialEffect("Eugenics", -10, "携带未经批准婴儿的母体",
							`社会对<span class="red">愤怒</span>的${slave.slaveName}的受孕子宫感到厌恶。`));
					} else if (slave.pregType >= 4) {
						t.push(new SocialEffect("Eugenics", -5, "未经批准的高级多胎妊娠",
							`社会对 ${slave.slaveName}异常大的孕肚<span class="red">感到厌恶</span>。`));
					} else {
						t.push(new SocialEffect("Eugenics", -3, "未经批准的晚期妊娠",
							`社会对<span class="red">非常不满</span>的${slave.slaveName}'s 晚期妊娠。`));
					}
				} else if (slave.bellyPreg >= 1500) {
					t.push(new SocialEffect("Eugenics", -2, "可见的未经批准的妊娠",
						`社会对<span class="red">极为不满</span>的${slave.slaveName}'s 怀孕。`));
				} else if (slave.preg < -1 && slave.vagina > -1) {
					t.push(new SocialEffect("Eugenics", 2, "不育",
						`对于 ${slave.slaveName}无法怀孕，社会<span class="green">感到满意</span>。`));
				}
				if (slave.abortionTat > 0) {
					t.push(new SocialEffect("Eugenics", 1, "堕胎纹身",
						`装饰在 ${his}腹部的流产记录表明 <span class="green"></span>${he} 作为主人有多负责任。`));
				}
				if (slave.pregKnown === 1 && V.eugenicsFullControl !== 1) {
					t.push(new SocialEffect("Eugenics", 0, "未经批准的妊娠（精英警告）",
						`社会精英<span class="red">指责你</span>养着怀孕的奴隶。处理次等人的怀孕是奴隶主的职责，而你作为精英的一员未能履行职责。`));
					netFailedElite += (5 + slave.pregType);
				}
			}
			if (isVirile(slave)) {
				t.push(new SocialEffect("Eugenics", -slave.balls, "工作睾丸",
					`社会 <span class="red">disapproves</span> of ${his} 工作的睾丸。`));
			} else if (slave.dick > 0 && slave.balls > 0 && slave.vasectomy === 1) {
				t.push(new SocialEffect("Eugenics", 1, "Vasectomy",
					`社会 <span class="green">approves</span> of ${his} 输精管结扎。`));
			} else if (slave.dick > 0 && slave.balls > 0 && slave.ballType === "sterile") {
				t.push(new SocialEffect("Eugenics", 1, "不育睾丸",
					`社会 <span class="green">approves</span> of ${his} 无用的睾丸。`));
			} else if (slave.dick > 0 && slave.balls === 0) {
				t.push(new SocialEffect("Eugenics", 2, "Castrated",
					`社会 <span class="green">approves</span> of ${his} 缺少睾丸。`));
			}
		} else if (V.arcologies[0].FSRepopulationFocusPregPolicy === 1) {
			if (slave.preg > 30) {
				t.push(new SocialEffect("", 1, "晚期妊娠（人口复兴政策）",
					`社会 <span class="green">loves</span> ${slave.slaveName}'s advanced pregnancy. It's very trendy.`));
			} else if (slave.bellyPreg >= 1500) {
				t.push(new SocialEffect("", 0.5, "大孕肚（人口繁衍政策）",
					`社会 <span class="green">enjoys</span> ${slave.slaveName}'s pregnancy. Being heavy with child is in right now.`));
			}
		}
		if (V.arcologies[0].FSRepopulationFocusMilfPolicy === 1 && slave.counter.birthsTotal > 0) {
			t.push(new SocialEffect("", 1, " MILF政策",
				`社会 <span class="green">loves</span> MILFs 和作为一个母亲， ${slave.slaveName} fits right in.`));
		}

		if (FutureSocieties.isActive('FSPaternalist')) {
			if (slave.geneMods.NCS > 0 && slave.visualAge <= V.potencyAge && slave.physicalAge >= V.potencyAge) {
				t.push(new SocialEffect("Paternalist", 1, "NCS青春化",
					`社会 <span class="green">批准</span>你保留 ${slave.slaveName} 永远年轻天真的外表，这样你就能继续照顾 ${him}; 这推进了家长主义的理念。`));
			} else if (slave.intelligenceImplant >= 15 && slave.fetish !== Fetish.MINDBROKEN) {
				t.push(new SocialEffect("Paternalist", 1, "Educated",
					`社会 <span class="green">approves</span> of ${slave.slaveName}接受良好教育；这推进了关于奴隶改良的理念。`));
			}
			if (slave.fetish !== Fetish.MINDBROKEN) {
				if (slave.intelligenceImplant <= -15) {
					t.push(new SocialEffect("Paternalist", -2, "Miseducated",
						`社会 <span class="red">is appalled</span> by ${slave.slaveName}'s 扭曲的教育；这违背了家长主义的价值观。`));
				} else if (V.arcologies[0].FSGenderFundamentalistLawBimbo !== 1 && !FutureSocieties.isActive('FSIntellectualDependency') && slave.intelligenceImplant < 15) {
					if (slave.assignment !== Job.SCHOOL && slave.assignment !== Job.CLASSES) {
						if (slave.assignment !== Job.REST && slave.assignment !== Job.CLINIC && slave.assignment !== Job.SPA) {
							t.push(new SocialEffect("Paternalist", -1, "Uneducated",
								`社会 <span class="red">disapproves</span> of ${slave.slaveName}未受教育；这会抑制关于提升奴隶的观念。`));
						} else {
							t.push(new SocialEffect("Paternalist", 0, "Uneducated",
								`社会 disapproves of ${slave.slaveName} 虽未受过教育，但明白治疗优先。`));
						}
					}
				}
			}
			if (slave.health.condition > 80) {
				t.push(new SocialEffect("Paternalist", 1, "Healthy",
					`社会 <span class="green">approves</span> of ${his}闪耀的健康；这推动了奴隶主职责观念的发展。`));
			}
			if (slave.health.tired > 60 && !slave.slaveUsedRest && ![Job.REST, Job.SPA, Job.CLINIC, Job.CONFINEMENT, Job.CELLBLOCK].includes(slave.assignment)) {
				t.push(new SocialEffect("Paternalist", -2, "精疲力尽且未休息",
					`社会 <span class="red">震惊</span>于${he}'s required to work in ${his}精疲力竭的状态。`));
			} else if (slave.health.tired > 70 && slave.assignment === Job.CELLBLOCK && !!S.Wardeness) {
				t.push(new SocialEffect("Paternalist", -1, "因守卫者而睡眠不足",
					`社会 <span class="red">反对</span>该采取的严厉措施${S.Wardeness.slaveName} is using to break ${him}.`));
			}
			if (slave.devotion + slave.trust > 180) {
				if (slave.relationship === -3) {
					t.push(new SocialEffect("Paternalist", 5, `快乐的奴隶 ${wife}`,
						`社会 <span class="green">非常赞同</span>${his}将幸福作为你的${wife}; 这推进了家长主义的理念。`));
				} else if (slave.relationship === -2) {
					t.push(new SocialEffect("Paternalist", 2, `快乐且情感联结`,
						`社会 <span class="green">强烈赞同</span> ${his} 与你之间的情感纽带；这推动了父权主义理想。`));
				} else {
					t.push(new SocialEffect("Paternalist", 1, `忠诚且信任`,
						`社会 <span class="green">approves</span> of ${his} 与你之间的依附关系；这推动了父权主义理想。`));
				}
			} else {
				if (slave.devotion > 95) {
					t.push(new SocialEffect("Paternalist", 1, `Worshipful`,
						`社会 <span class="green">approves</span> of ${his} 与你之间的依附关系；这推动了父权主义理想。`));
				}
				if (slave.trust > 95) {
					t.push(new SocialEffect("Paternalist", 1, `完全信任`,
						`社会 <span class="green">approves</span> of ${his} 对你的信任；这推动了父权主义理想。`));
				}
			}
			if (slave.choosesOwnAssignment === 1) {
				t.push(new SocialEffect("Paternalist", 1, `选择自己的任务`,
					`社会 <span class="green">approves</span> of ${slave.slaveName} 被允许选择 ${his} 在自己的工作中，推进奴隶自我实现的理念。`));
			}
			if (slave.relationship === -3) {
				if (slave.fetish === Fetish.MINDBROKEN) {
					t.push(new SocialEffect("Paternalist", 1, `精神崩溃，已婚`,
						`社会对你与心智崩溃者的婚姻看法不一。 ${girl}；一方面 ${he} 没有得到同意，但另一方面，你 <span class="green">surely must love ${him}</span> 与你结婚${him}.`));
				} else if (slave.devotion <= 20) {
					t.push(new SocialEffect("Paternalist", -3, `强迫婚姻`,
						`社会<span class="red">彻底厌恶</span>你强行娶 ${his} 为妻。`));
				}
			}
			if (modScore.total > 15 || (modScore.piercing > 8 && modScore.tat > 5)) {
				t.push(new SocialEffect("Paternalist", -1, `身体改造`,
					`社会 <span class="red">disapproves</span> of ${his} 有辱人格的身体改造，这削弱了公众对让奴隶自主选择外貌的兴趣。`));
			}
			if (slave.fuckdoll > 0) {
				t.push(new SocialEffect("Paternalist", -2, `Fuckdoll`,
					`社会 <span class="red">强烈反对</span> 你拥有一个Fuckdoll。`));
			} else if (!canWalk(slave) && canMove(slave) && slave.rules.mobility !== "permissive") {
				t.push(new SocialEffect("Paternalist", -1, `缺乏流动性`,
					`社会 <span class="red">反对</span>你强迫 ${him}爬行而不是帮助 ${his}行动能力。`));
			}
		} else if (FutureSocieties.isActive('FSDegradationist')) {
			if (slave.fetish === Fetish.MINDBROKEN) {
				t.push(new SocialEffect("Degradationist", 1, `Mindbroken`,
					`社会 <span class="green">approves</span> of ${his}破碎的精神； ${he} 是一个没有灵魂的性爱玩偶的典型。`));
			} else {
				if (slave.trust <= 4) {
					t.push(new SocialEffect("Degradationist", 1, `Fearful`,
						`社会 <span class="green">approves</span> of ${slave.slaveName}对你的恐惧。`));
				} else {
					if (slave.assignment === Job.HEADGIRL) {
						t.push(new SocialEffect("Degradationist", 0, `信任班长`,
							`社会接受 ${slave.slaveName}信任你，因为 ${he} 是你的首席女奴，负责压制其他奴隶。`));
					} else if (slave.assignment === Job.RECRUITER) {
						t.push(new SocialEffect("Degradationist", 0, `信任招募者`,
							`社会接受 ${slave.slaveName}信任你，因为 ${he} 是你的招募者，负责诱捕新奴隶。`));
					} else if (slave.devotion > 95) {
						t.push(new SocialEffect("Degradationist", 0, `信任崇拜者`,
							`社会不情愿地接受 ${slave.slaveName} 信任你，因为 ${he} 崇拜你。`));
					} else {
						t.push(new SocialEffect("Degradationist", -1, `无理由信任`,
							`社会 <span class="red">disapproves</span> of ${slave.slaveName} 对你很信任； ${he} 没有被正确地降级为 ${his} 角色。`));
					}
				}
				if (slave.intelligenceImplant <= -15) {
					t.push(new SocialEffect("Degradationist", 1, `Miseducated`,
						`社会 <span class="reputation inc">is amused</span> by ${slave.slaveName}'的教育以及它在多大程度上阻碍批判性思维。`));
				}
			}
			if (slave.assignment === Job.GLORYHOLE || slave.assignment === Job.ARCADE) {
				t.push(new SocialEffect("Degradationist", 1, `为性行为被束缚`,
					`社会 <span class="green">approves</span> of how ${he} 被束缚起来供人非自愿使用，并将此视为性关系的未来。`));
			}
			if (slave.health.tired > 60 && !slave.slaveUsedRest && ![Job.REST, Job.SPA, Job.CLINIC, Job.CONFINEMENT, Job.CELLBLOCK].includes(slave.assignment)) {
				t.push(new SocialEffect("Degradationist", 1, "精疲力尽但仍工作",
					`社会 <span class="green">approves</span> 获得……所需的严酷纪律 ${him} to work productively in ${his}精疲力竭的状态。`));
			}
			if (modScore.total > 15 || (modScore.piercing > 8 && modScore.tat > 5)) {
				t.push(new SocialEffect("Degradationist", 1, `高度改造`,
					`社会 <span class="green">approves</span> of ${his} 许多身体改造，这推动了公众对这种贬损奴隶身体行为的偏好。`));
			}
			if (slave.abortionTat > 0 && !FutureSocieties.isActive('FSRepopulationFocus')) {
				t.push(new SocialEffect("Degradationist", FutureSocieties.isActive('FSRestart') ? 2 : 1, `堕胎纹身`,
					`社会 <span class="green">${FutureSocieties.isActive('FSRestart') ? "greatly " : ""}批准</span>${his}被中止的胎儿数量。`));
			}
			if (slave.voice !== 0) {
				if (slave.lips > 95) {
					t.push(new SocialEffect("Degradationist", 1, `Facepussy`,
						`社会 <span class="green">批准</span> 这种方式 ${his} 嘴及其无用的说话能力已被一个诱人的洞所取代。`));
				}
			}
			if (slave.choosesOwnAssignment === 1) {
				t.push(new SocialEffect("Degradationist", -1, `选择自己的任务`,
					`社会 <span class="red">disapproves</span> of ${slave.slaveName} 被允许选择 ${his}自己的工作；这会阻碍关于奴隶堕落的观念。`));
			}
			if (slave.fuckdoll > 0) {
				t.push(new SocialEffect("Degradationist", 1, `Fuckdoll`,
					`社会 <span class="green">赞成</span> 你拥有一个 Fuckdoll。`));
			} else if (!canWalk(slave) && canMove(slave) && slave.rules.mobility === "restrictive") {
				t.push(new SocialEffect("Degradationist", 1, `缺乏流动性`,
					`社会 <span class="green">批准</span> 那 ${he} 被迫像狗一样爬行 ${he} 是。`));
			}
		}

		const scars = App.Medicine.Modification.scarRecord(slave);
		if (!(jQuery.isEmptyObject(scars))) {
			let hasScar = 0;
			for (const scarPlace in scars) {
				for (const scarType in scars[scarPlace]) {
					// exotic scars don't count
					if (scarType !== "exotic") {
						if (FutureSocieties.isActive('FSDegradationist')) {
							t.push(new SocialEffect("Degradationist", 1, `Scarred`,
								`社会<span class="green">略微认可</span>你奴隶的疤痕；这会鼓励进一步虐待奴隶。`));
						} else if (FutureSocieties.isActive('FSPaternalist')) {
							t.push(new SocialEffect("Paternalist", -1, `Scarred`,
								`社会 <span class="red">轻度不赞同</span> 你那些满身伤疤的奴隶，认为这是虐待的迹象。`));
						}
						hasScar = 1;
						break;
					}
				}
				if (hasScar) {
					break;
				}
			}
		}

		if (FutureSocieties.isActive('FSIntellectualDependency')) {
			if (V.arcologies[0].FSIntellectualDependencyLawBeauty === 1) {
				if (bimboScore(slave) >= 6) {
					t.push(new SocialEffect("智力依赖", 1, `完美的娇妻`,
						`社会<span class="green">欣喜</span>于${slave.slaveName}完美的无脑美女外表。`));
				}
			}
			if (slave.intelligence + slave.intelligenceImplant < -10) {
				t.push(new SocialEffect("智力依赖", 1, `Dimwitted`,
					`社会<span class="green">认可</span> ${slave.slaveName}愚钝的心智；这支持了奴隶应完全依赖主人的观念。`));
			} else if ([Job.HEADGIRL, Job.ATTENDANT, Job.FARMER, Job.MADAM, Job.MATRON, Job.NURSE, Job.TEACHER, Job.STEWARD, Job.BODYGUARD].includes(slave.assignment)) {
				t.push(new SocialEffect("智力依赖", 0, `工作所需智力`,
					`社会理解 ${his} 在所任职位上的智慧价值，并愿意对此不予计较。`));
			} else if ([Job.ARCADE, Job.GLORYHOLE].includes(slave.assignment) && (slave.intelligence + slave.intelligenceImplant > 10)) {
				t.push(new SocialEffect("智力依赖", 1, `聪明的傻瓜`,
					`社会认为看到聪明的奴隶沦为一组肉洞<span class="green">很有趣</span>；${his}的智力在这里不会让任何人感到无聊。`));
			} else if (slave.assignment === Job.DAIRY && V.dairyRestraintsSetting > 1 && (slave.intelligence + slave.intelligenceImplant > 10)) {
				t.push(new SocialEffect("智力依赖", 1, `聪明的工业牛`,
					`看到聪明的奴隶被沦为一头奶牛，${his}的智慧在作为产液工具时已完全无用，社会觉得 <span class="green">很搞笑</span>。`));
			} else if (slave.intelligence + slave.intelligenceImplant > 10) {
				t.push(new SocialEffect("智力依赖", -1, `过于聪明`,
					`社会<span class="red">不赞同</span>${slave.slaveName}敏锐的头脑；这阻碍了人们接受奴隶应当愚笨且依赖主人的观念。`));
			}
			if (slave.energy > 95) {
				t.push(new SocialEffect("智力依赖", 1, `Nymphomania`,
					`社会<span class="green">赞同</span>${slave.slaveName}那无底线的欲望，向公众展示了奴隶依赖${his}主人的又一种方式。`));
			} else if ([Job.ARCADE, Job.GLORYHOLE].includes(slave.assignment) && (slave.energy <= 60)) {
				t.push(new SocialEffect("智力依赖", 0, `性欲低的傻瓜`,
					`当${he}仅仅成为一个泄欲孔时，社会不会注意到${slave.slaveName}的低性欲。`));
			} else if (slave.energy <= 60 && slave.aphrodisiacs === 0 && slave.inflationType !== "aphrodisiac") {
				t.push(new SocialEffect("智力依赖", -1, `性欲低`,
					`社会<span class="red">不赞成</span>${slave.slaveName}受压抑的性欲；在公众看来，这让${him}有过多的自由去关注性以外的事情。`));
			}
		} else if (FutureSocieties.isActive('FSSlaveProfessionalism')) {
			if (slave.intelligence + slave.intelligenceImplant > 95) {
				t.push(new SocialEffect("奴隶职业化", 1, `Brilliant`,
					`社会<span class="green">强烈赞同</span>${slave.slaveName}的才华；${his}的敏锐机智是奴隶完美主义的基础。`));
			} else if (slave.intelligenceImplant >= 30) {
				t.push(new SocialEffect("奴隶职业化", 1, `受过高等教育`,
					`社会<span class="green">赞同</span>${slave.slaveName}的高等教育；这推动了对打造完美奴隶的构想。`));
			} else if (slave.intelligenceImplant <= -15) {
				t.push(new SocialEffect("奴隶职业化", -3, `Miseducated`,
					`社会<span class="red">对${slave.slaveName}的扭曲教育感到震惊</span>；他们无法理解为什么会有人这样做。`));
			} else if (slave.intelligence < -10 && slave.intelligenceImplant < 15) {
				t.push(new SocialEffect("奴隶职业化", -2, `缓慢且未受过教育`,
					`社会 <span class="red">不赞成</span> 养着像 ${slave.slaveName} 这么迟钝的奴隶；不去尝试纠正这一点，会给其他主人树立坏榜样。`));
			}
			if (slave.accent > 1 && canTalk(slave) && (slave.rules.speech !== "restrictive" || (slave.rules.speech === "restrictive" && slave.devotion < 20 && slave.trust >= -20))) {
				t.push(new SocialEffect("奴隶职业化", -2, `不能说${V.language}，也不能保持沉默`,
					`社会 <span class="red">不喜欢</span>${slave.slaveName}'s inability to properly speak ${V.language} 或持有 ${his} 舌头；允许这种缺陷会妨碍职业奴隶制的理念。`));
			}
			if (slave.skill.entertainment + slave.skill.whoring + slave.skill.oral + slave.skill.anal + slave.skill.vaginal + adjustedPenSkill(slave) >= 400) {
				t.push(new SocialEffect("奴隶职业化", 1, `高技能`,
					`社会<span class="green">赞赏</span>拥有${slave.slaveName}水准技能的奴隶。`));
			}
			if (slave.energy <= 40 && slave.devotion > 50) {
				t.push(new SocialEffect("奴隶职业化", 1, `头脑清明（性欲低下且忠诚）`,
					`社会 <span class="green">赞成</span>拥有一个 ${girl} 以清晰的头脑如 ${slave.slaveName}; ${he} 可以将所有 ${his} 努力投入 ${his} 爱人愉悦而不迷失于 ${his}拥有。`));
			}
		}

		if (FutureSocieties.isActive('FSBodyPurist')) {
			if (slave.boobsImplant === 0 && slave.buttImplant === 0 && slave.lipsImplant === 0 && slave.bellyImplant === -1) {
				t.push(new SocialEffect("身体纯粹主义者", 1, `无植入物`,
					`社会<span class="green">赞同</span>${slave.slaveName}的自然身体；这支持了未经手术改造的奴隶的时尚。`));
			} else {
				t.push(new SocialEffect("身体纯粹主义者", -1, `Implants`,
					`社会<span class="red">不赞成</span>${slave.slaveName}的植入物；这阻碍了人们接受奴隶应当完全天然的观念。`));
			}
			if (slave.piercing.corset.weight === 0 && modScore.piercing < 3 && modScore.tat < 2) {
				t.push(new SocialEffect("身体纯粹主义者", 1, `最少的穿刺/纹身`,
					`社会<span class="green">认可</span>${his}无印记、无瑕疵的肌肤，推动了完好无损奴隶的时尚潮流。`));
			}
			if (slave.race !== "catgirl" || V.arcologies[0].FSBodyPuristCatLaw === 0) {
				if ((slave.earShape !== "normal" && slave.earShape !== "damaged") || slave.earT !== "none") {
					t.push(new SocialEffect("身体纯粹主义者", -1, `非人类的耳朵`,
						`社会认为 ${his}非人的耳朵 <span class="red">令人震惊。</span>`));
				}
				if (slave.horn !== "none" || slave.tail !== "none") {
					t.push(new SocialEffect("身体纯粹主义者", -1, `非人尾巴或角`,
						`社会对${his}的非人特征<span class="red">感到厌恶</span>。`));
				}
			}
			if (slave.race === "catgirl" && V.arcologies[0].FSBodyPuristCatLaw === 0) {
				t.push(new SocialEffect("身体纯粹主义者", -2, `Nonhuman`,
					`社会对${his}的猫科天性<span class="red">感到厌恶</span>。`));
			}
			if (slave.faceImplant <= 5 && slave.race === slave.origRace) {
				t.push(new SocialEffect("身体纯粹主义者", 1, `未改变的外貌`,
					`社会<span class="green">认可</span>${his}天然、未经修饰的外貌，推动了未改造奴隶的时尚潮流。`));
			} else {
				t.push(new SocialEffect("身体纯粹主义者", -2, `经过手术改造的外貌`,
					`社会<span class="red">不赞成</span>${slave.slaveName}的外科美容；这阻碍了人们接受“天然的奴隶就是美丽的奴隶”这一观念。`));
			}
			if (slave.heightImplant < -1 || slave.heightImplant > 1 || (slave.hipsImplant > 0 && slave.hips > 2)) {
				t.push(new SocialEffect("身体纯粹主义者", -2, `非人类的比例`,
					`社会<span class="red">感到</span>厌恶，因为${his}的身材比例明显不自然、经过手术改造。`));
			}
			if (slave.fuckdoll === 0) {
				if (slave.vagina === 0 && slave.anus === 0 && slave.counter.reHymen === 0 && slave.counter.anal === 0) {
					t.push(new SocialEffect("身体纯粹主义者", 3, `总处女`,
						`社会<span class="green">强烈赞成</span>${his}完好的孔洞，崇拜${his}一尘不染的身体。`));
				} else if (slave.vagina === 0 && slave.counter.reHymen === 0) {
					t.push(new SocialEffect("身体纯粹主义者", 1, `阴道处女`,
						`社会 <span class="green">认可</span>${his} 完好无损的处女膜，推崇纯净、新鲜奴隶的理想。`));
				} else if (slave.anus === 0 && slave.counter.anal === 0) {
					t.push(new SocialEffect("身体纯粹主义者", 1, `肛交处女`,
						`社会 <span class="green">赞成</span> ${his} 完整的肛门，推动纯洁、新鲜奴隶的理想。`));
				}
			}
			if (slave.makeup === 0 && slave.face > 10) {
				t.push(new SocialEffect("身体纯粹主义者", 1, `无妆容美`,
					`社会<span class="green">赞同</span>让${his}天生丽质的面容保持素颜。`));
			} else if (slave.makeup > 1) {
				t.push(new SocialEffect("身体纯粹主义者", -1, `浓妆`,
					`社会 <span class="red">不赞成</span> ${his} 的浓妆，因为它掩盖了 ${his} 的自然特征。`));
			}
		} else if (FutureSocieties.isActive('FSTransformationFetishist')) {
			let transformed = 0;
			if (slave.boobsImplant > 0 && slave.buttImplant > 0 && slave.lipsImplant > 0) {
				t.push(new SocialEffect("变形癖好者", 1, `Implants`,
					`社会<span class="green">赞同</span> ${slave.slaveName}经过彻底改造的身体；这支持了通过手术升级奴隶的风尚。`));
				transformed++;
			}
			if ((slave.lipsImplant / slave.lips >= .50) || (slave.buttImplant / slave.butt >= .50 && slave.butt >= 6) || (slave.buttImplant / slave.butt >= .25 && slave.butt >= 3) || (slave.boobsImplant / slave.boobs >= .75 && slave.boobs >= 10000) || (slave.boobsImplant / slave.boobs >= .50 && slave.boobs >= 2000) || (slave.boobsImplant / slave.boobs >= .25 && slave.boobs >= 1000) || (slave.boobsImplant / slave.boobs >= .10 && slave.boobs >= 400)) {
				t.push(new SocialEffect("变形癖好者", 1, `大假体`,
					`社会 <span class="green">认可</span>${his} 明显的植入物。`));
				transformed++;
			}
			if (slave.bellyImplant >= 1500) {
				t.push(new SocialEffect("变形癖好者", 1, `大腹部假体`,
					`社会<span class="green">略微赞同</span> ${slave.slaveName}的腹部隆起植入物；这支持了对更不寻常植入物的兴趣。`));
				transformed++;
			}
			if (isAmputee(slave) || (slave.waist < -95) || (slave.teeth === "pointy") || (slave.teeth === "fangs") || (slave.teeth === "removable") || (slave.hips === 3 && slave.hipsImplant > 0)) {
				t.push(new SocialEffect("变形癖好者", 1, `极端手术`,
					`社会<span class="green">赞同</span>${his}的极端手术；对${him}的兴趣会激发对各种改造的兴趣。`));
				transformed++;
			}
			if (slave.faceImplant > 30 || slave.race !== slave.origRace) {
				t.push(new SocialEffect("变形癖好者", 1, `外科手术改良`,
					`社会 <span class="green">赞同</span> ${his} 通过手术改善的外貌；这支持了手术矫正的时尚。`));
				transformed++;
			}
			if (slave.faceImplant > 95 && slave.face > 40) {
				t.push(new SocialEffect("变形癖好者", 1, `诡异美丽的面容`,
					`社会<span class="green">认可</span>${his}的美丽面容，认为其诡异之处是恩赐而非缺陷；这支持了手术永不为过的信念。`));
				transformed++;
			}
			let addons = [];
			if (hasAnyProstheticLimbs(slave)) {
				addons.push("limbs");
			}
			if (slave.earT !== "none") {
				addons.push("ears");
			}
			if (slave.horn !== "none") {
				addons.push("horns");
			}
			if (slave.tail !== "none") {
				addons.push("tail");
			}
			if (addons.length > 0) {
				t.push(new SocialEffect("变形癖好者", Math.min(addons.length, 2), `后人类附加组件`,
					`社会<span class="green">强烈赞同</span>${his}超人类${toSentence(addons)}。`));
				transformed += addons.length;
			}
			if (slave.dick > 8) {
				t.push(new SocialEffect("变形癖好者", 1, `巨大的阴茎`,
					`社会 <span class="green">赞同</span> ${his} 的巨大阴茎，因为这是如此明显的改造杰作。`));
				transformed++;
			}
			if (slave.lips > 95) {
				t.push(new SocialEffect("变形癖好者", 1, `Facepussy`,
					`社会 <span class="green">批准</span> 对 ${his} 荒谬的臀部作为将 ${his} 的嘴巴变成另一个泄欲孔的一种转变。`));
				transformed++;
			}
			if (slave.nipples === NippleShape.FUCKABLE) {
				t.push(new SocialEffect("变形癖好者", 1, `可被插入的乳头`,
					`社会<span class="green">批准</span>了${slave.slaveName}可被性交的乳头；这支持了对更不寻常的身体改造的兴趣。`));
				transformed++;
			}
			if (slave.fuckdoll > 0) {
				t.push(new SocialEffect("变形癖好者", 1, `Fuckdoll`,
					`社会<span class="green">赞成</span>你拥有一个玩偶。`));
				transformed += 5; // total transformation
			}
			if (transformed === 0 && [Job.ARCADE, Job.GLORYHOLE].includes(slave.assignment)) {
				t.push(new SocialEffect("变形癖好者", -1, `完全未修改的可插入肉体`,
					` 社会 <span class="red">would prefer</span> ${slave.slaveName}的身体稍微有趣一些，但同意一个简单的fuckhole可能不值得太多投资。`));
			} else if (transformed === 0) {
				t.push(new SocialEffect("变形癖好者", -2, `完全未修改`,
					`社会<span class="red">强烈不赞同</span>${slave.slaveName}完全没有任何明显改造；${he}无助于推进身体改造的理想。`));
			} else if (transformed === 1 && [Job.ARCADE, Job.GLORYHOLE].includes(slave.assignment)) {
				t.push(new SocialEffect("变形癖好者", 0, `略微修改的可插入肉体`,
					`社会接受${slave.slaveName}所经历的最低限度的改造；毕竟，改善一个低贱的性器官的外观并不是一项明智的投资。`));
			} else if (transformed === 1) {
				t.push(new SocialEffect("变形癖好者", -1, `修改太少`,
					`社会<span class="red">不赞成</span>${slave.slaveName}基本天然的外貌；更多的改造将有助于推进身体改造的理想。`));
			}
		}

		if (FutureSocieties.isActive('FSEgyptianRevivalist') && V.seeCats === 1) {
			if (slave.race === "catgirl") {
				t.push(new SocialEffect("埃及复兴派", 2, `Catgirl`,
					`由于${his}的猫科天性，社会<span class="green">崇拜</span> ${slave.slaveName}，这让人想起许多古埃及女神。`));
			}
		}

		if (FutureSocieties.isActive('FSAntebellumRevivalist')) {
			if (slave.assignment === Job.QUARTER) {
				if (FutureSocieties.isActive('FSSubjugationist') && slave.race === V.arcologies[0].FSSubjugationistRace) {
					t.push(new SocialEffect("内战前复兴派", 2, `Servants`,
						`社会<span class="green">强烈赞同</span>${slave.slaveName}——一名劣等种族的奴隶——担任仆人。`));
				} else {
					t.push(new SocialEffect("内战前复兴派", 1, `Servants`,
						`社会<span class="green">赞成</span>${slave.slaveName}作为仆人工作。`));
				}
			}

			if (slave.skill.entertainment > 60 && slave.devotion > 20) {
				t.push(new SocialEffect("内战前复兴派", 1, `Entertaining`,
					`社会 <span class="green">认可</span> 拥有像 ${slave.slaveName} 这样顺从友善的奴隶。`));
			}
		}

		if (FutureSocieties.isActive('FSSlimnessEnthusiast')) {
			if (isSlim(slave)) {
				t.push(new SocialEffect("苗条爱好者", 1, `Slim`,
					`社会 <span class="green">approves</span> of ${slave.slaveName}'s graceful, girlish form; ${he} furthers the fashion for slaves like ${him}.`));
			}
			let notSlim = [];
			const arcology = V.arcologies[0];
			let maxFashionableBoobsSize = 400;
			let maxFashionableButtSize = 2;
			if (arcology.FSGenderFundamentalistLawBeauty + arcology.FSGenderRadicalistLawBeauty > 0) {
				maxFashionableBoobsSize = 800;
				maxFashionableButtSize = 4;
			} else if (arcology.FSSlimnessEnthusiastLaw === 1) {
				maxFashionableBoobsSize = 300;
				maxFashionableButtSize = 1;
			}
			// We allow for a bit more than fashionable
			if (slave.boobs - maxFashionableBoobsSize > 250 && arcology.FSHedonisticDecadenceLaw2 !== 1) {
				notSlim.push("tits");
			}
			if (slave.butt - maxFashionableButtSize > 2 && arcology.FSHedonisticDecadenceLaw2 !== 1) {
				notSlim.push("ass");
			}
			if (notSlim.length > 0) {
				t.push(new SocialEffect("苗条爱好者", -1, `大胸/臀`,
					`社会 <span class="red">disapproves</span> of ${slave.slaveName}'s boorishly large ${toSentence(notSlim)}; ${he} 损害了纤细奴隶的时尚。`));
			}
		} else if (FutureSocieties.isActive('FSAssetExpansionist')) {
			let assets = 0;
			if (slave.geneMods.NCS > 0 && (slave.boobs <= 2000 || slave.butt <= 7)) {
				t.push(new SocialEffect("资产扩张主义者", -2, `NCS青春化`,
					`社会<span class="red">强烈不赞成</span>${slave.slaveName}无法变得更大；${his}缩小的身体损害了资产扩张的风尚。`));
			}
			if (slave.boobs > 2000) {
				t.push(new SocialEffect("资产扩张主义者", 1, `巨乳`,
					`社会 <span class="green">赞同</span> 对 ${slave.slaveName} 的巨大乳房；${his} 的乳房进一步推动了奴隶上 弹跳的 胸部 的时尚。`));
				assets++;
			}
			if (slave.butt > 7) {
				t.push(new SocialEffect("资产扩张主义者", 1, `大屁股`,
					`社会<span class="green">赞同</span>${his}的巨臀；${his}的臀部进一步推动了奴隶大臀的时尚。`));
				assets++;
			}
			if (slave.dick > 8) {
				t.push(new SocialEffect("资产扩张主义者", Math.ceil(slave.dick / 10), `巨大阴茎`,
					`社会<span class="green">赞同</span>${his}的巨大阳具，它可能没有功能，却是扩张主义的奇观。`));
				assets++;
			} else if (slave.dick >= 6) {
				t.push(new SocialEffect("资产扩张主义者", 1, `硕大阴茎`,
					`社会<span class="green">批准</span>了${his}巨大的阴茎；${his}的阴茎进一步推动了在奴隶身上悬挂阴茎的时尚。`));
				assets++;
			}
			if (slave.balls > 6) {
				t.push(new SocialEffect("资产扩张主义者", 1, `巨大睾丸`,
					`社会<span class="green">赞同</span>${his}晃荡的睾丸；${his}的蛋蛋进一步推动了奴隶巨大睾丸的时尚。`));
				assets++;
			}
			if (slave.lips > 95) {
				t.push(new SocialEffect("资产扩张主义者", 1, `丰润的嘴唇`,
					`社会<span class="green">认可</span>${his}丰满的嘴唇。`));
				assets++;
			}
			if (assets === 0 && [Job.ARCADE, Job.GLORYHOLE].includes(slave.assignment)) {
				t.push(new SocialEffect("资产扩张主义者", 0, `平庸的fuckmeat`,
					`社会对 ${his} 小小的资产并不感到高兴，但接受 ${his} 作为仅仅一个泄欲孔的角色；当然，如果 ${he} 能从这个单元中流出，那就更好了，但为什么要在一块无价值的泄欲肉上浪费钱呢？`));
			} else if (assets === 0) {
				t.push(new SocialEffect("资产扩张主义者", -1, `平庸的资产`,
					`社会 <span class="red">对</span> ${his} 普通尺寸（甚至按扩张主义标准算娇小）的资产感到失望。`));
			}
		}

		if (FutureSocieties.isActive('FSPastoralist')) {
			if (slave.lactation > 0) {
				t.push(new SocialEffect("Pastoralist", 1, `Lactating`,
					`社会 <span class="green">赞成</span> ${slave.slaveName}的乳白色乳房；看到 ${his}的奶油牛奶，鼓励了公众对直接从乳头获取乳制品的口味。`));
			}
			if ((slave.assignment === Job.MILKED || slave.assignment === Job.DAIRY) && slave.balls > 0) {
				t.push(new SocialEffect("Pastoralist", 1, `Cockmilked`,
					`社会 <span class="green">批准</span> ${slave.slaveName}被挤奶的方式；看到 ${his}的产品会鼓励人们尝试基于精液的配方。`));
			}
		}

		if (FutureSocieties.isActive('FSPhysicalIdealist')) {
			if (V.arcologies[0].FSPhysicalIdealistLaw === 1) {
				if (slave.muscles > 50) {
					t.push(new SocialEffect("身体理想主义者", 1, `肌肉过多（健美女性）`,
						`社会<span class="green">认可</span>${slave.slaveName}对健身的投入；但认为${his}的肌肉太大且血管过于明显。`));
				} else if (slave.muscles >= 20) {
					t.push(new SocialEffect("身体理想主义者", 2, `健美（健美女性）`,
						`社会<span class="green">高度认可</span>${slave.slaveName}的健美身材；健身爱好者将${him}视为女性健美的最佳典范。`));
				} else if (slave.muscles > 5) {
					t.push(new SocialEffect("身体理想主义者", 1, `匀称（健美女性）`,
						`社会<span class="green">认可</span>${slave.slaveName}的紧实身材；公众从那些肌肉中看到了潜力。`));
				}
			} else {
				if (slave.muscles > 95) {
					t.push(new SocialEffect("身体理想主义者", 2, `Bodybuilder`,
						`社会<span class="green">强烈赞成</span>${slave.slaveName}那令人赞叹的肌肉；人人都想训练出一名像${him}那样肌肉发达的奴隶。`));
				} else if (slave.muscles > 30) {
					t.push(new SocialEffect("身体理想主义者", 1, `Fit`,
						`社会 <span class="green">approves</span> of ${slave.slaveName}'s fit body; physical enthusiasts see ${him} as on ${his}通向伟大之路。`));
				} else if (slave.muscles > 5) {
					t.push(new SocialEffect("身体理想主义者", 1, `Toned`,
						`社会<span class="green">认可</span>${slave.slaveName}的紧实身材；公众从那些肌肉中看到了潜力。`));
				}
			}
			if (slave.muscles < -30) {
				t.push(new SocialEffect("身体理想主义者", -1, `Frail`,
					`社会 <span class="red">disapproves</span> of ${slave.slaveName}'s frail state; ${he} needs to build some muscles if ${he}'将有助于公众崇拜健身。`));
			}
			if (slave.height >= 185) {
				t.push(new SocialEffect("身体理想主义者", 1, `Tall`,
					`社会<span class="green">赞成</span>${he}的身高；${his}身高的性优势被灌输进公众意识之中。`));
			}
			if (slave.health.condition > 80) {
				t.push(new SocialEffect("身体理想主义者", 1, `Healthy`,
					`社会<span class="green">认可</span>${his}的健康状况；人们越来越期望奴隶应保持完全健康。`));
			}
		} else if (FutureSocieties.isActive('FSHedonisticDecadence')) {
			if (slave.weight > 160) {
				t.push(new SocialEffect("Hedonistic", 3, `Obese`,
					`社会<span class="green">强烈认可</span>${slave.slaveName}那壮观的赘肉层；人人都想拥有一个像${him}这样柔软如枕的奴隶。`));
			} else if (slave.weight > 95) {
				t.push(new SocialEffect("Hedonistic", 2, `Voluptuous`,
					`社会 <span class="green">认可</span>${slave.slaveName} 的肥胖身体；能把奴隶娇养到 ${him} 这种程度，足见你的生活有多么奢华。`));
			} else if (slave.weight > 30) {
				t.push(new SocialEffect("Hedonistic", 1, `Chubby`,
					`社会<span class="green">认可</span>${slave.slaveName}圆胖的体态；公众喜欢看到体态丰满的奴隶。`));
			} else if (slave.weight < -30) {
				t.push(new SocialEffect("Hedonistic", -1, `瘦骨嶙峋`,
					`社会 <span class="red">disapproves</span> of ${slave.slaveName}'s emaciated state; let the poor ${girl}吃点东西吧，天哪！`));
			}
			if (slave.muscles < -30) {
				t.push(new SocialEffect("Hedonistic", 1, `柔软而虚弱`,
					`社会<span class="green">赞同</span>${he}如此柔弱；能够毫不费力地压制${him}所带来的性方面的好处，他们并非看不出来。`));
			}
			if (slave.fetishStrength > 95) {
				t.push(new SocialEffect("Hedonistic", 1, `强烈的癖好`,
					`社会<span class="green">赞同</span> ${his}的强烈癖好；认为每个人最深层的欲望都应得到满足的期望日益增强。`));
			}
			// paraphiliaSatisfied is set in saLongTermMentalEffects.js
			if (slave.paraphiliaSatisfied > 0) {
				t.push(new SocialEffect("Hedonistic", 1, `满足的癖好`,
					`社会 <span class="green">很高兴</span> ${he} 被允许充分沉溺于 ${his} 的性癖。`));
			} else if (slave.paraphiliaSatisfied < 0) {
				t.push(new SocialEffect("Hedonistic", -2, `未满足的癖好`,
					`社会 <span class="red">不满</span> ${him} 不被允许沉溺于 ${his} 的性癖。`));
			}
		}

		if (FutureSocieties.isActive('FSChattelReligionist')) {
			const collar = App.Data.slaveWear.collar.get(slave.collar);
			if (collar && collar.fs && collar.fs.loves && collar.fs.loves.has("FSChattelReligionist")) {
				t.push(new SocialEffect("物化宗教主义者", 1, `惩罚项圈`,
					`社会<span class="green">认可</span>${slave.slaveName}的项圈，将其视为旧日肉体苦修理想的体现，推动了宗教原旨主义与现代奴隶制的结合。`));
			}
			const clothes = App.Data.clothes.get(slave.clothes);
			let clothesOK = false;
			if (V.arcologies[0].FSChattelReligionistLaw2 !== 1) {
				if (ChattelReligionistClothingPass(slave.clothes)) {
					t.push(new SocialEffect("物化宗教主义者", 1, `宗教服饰`,
						`社会<span class="green">认可</span>${his}的宗教主题服装，加强了性奴役与信仰之间的联系。`));
					clothesOK = true;
				} else if (clothes && clothes.fs && clothes.fs.tolerates && clothes.fs.tolerates.has("FSChattelReligionist")) {
					t.push(new SocialEffect("物化宗教主义者", 0, `斯巴达服饰`,
						`社会接受${his}简朴的衣着，认为在新宗教道德下这是允许的。`));
					clothesOK = true;
				}
			} else {
				if (clothes && clothes.exposure > 3) {
					t.push(new SocialEffect("物化宗教主义者", 2, `神圣裸体主义`,
						`社会<span class="green">强烈认可</span>${his}的神圣裸体主义，加强了性奴役与信仰之间的联系。`));
					clothesOK = true;
				} else if (ChattelReligionistClothingPass(slave.clothes)) {
					t.push(new SocialEffect("物化宗教主义者", 1, `揭示宗教服饰`,
						`社会<span class="green">赞同</span>${his}暴露的宗教主题服装，加强了性奴役与信仰之间的联系。`));
					clothesOK = true;
				} else if (clothes && clothes.fs && clothes.fs.loves && clothes.fs.loves.has("FSChattelReligionist")) {
					t.push(new SocialEffect("物化宗教主义者", 0, `保守的宗教服饰`,
						`社会接受 ${his} 宗教主题服装，但认为其暴露程度不足以推广神圣裸体主义。`));
					clothesOK = true;
				}
			}
			if (!clothesOK && slave.fuckdoll === 0) {
				t.push(new SocialEffect("物化宗教主义者", -1, `奢华的服饰`,
					`社会<span class="red">不认可</span>${his}过于花哨的衣着；这减缓了人们对信仰与性奴役之间联系的接受。`));
			}
			if (slave.devotion > 95) {
				t.push(new SocialEffect("物化宗教主义者", 1, `Worshipful`,
					`社会<span class="green">认可</span> ${his}对你的奉献，将其与宗教虔诚相提并论，认为二者都是圣洁奴隶的典范。`));
			}
			if (slave.trust > 95) {
				t.push(new SocialEffect("物化宗教主义者", 2, `完全信任`,
					`社会 <span class="green">高度认可</span> ${his} 对你的信仰，将其视为对上帝的信仰的伴侣，并把两者看作未来正直奴隶的典范。`));
			}
			if (slave.behavioralFlaw === BehavioralFlaw.DEVOUT) {
				t.push(new SocialEffect("物化宗教主义者", 0, `Devout`,
					`社会并不反对${his}虔诚地信奉旧世界信仰，相信你会让${him}回心转意，并期待看到${him}被改造成神圣的性玩物。`));
			} else if (slave.behavioralQuirk === BehavioralQuirk.SINFUL) {
				t.push(new SocialEffect("物化宗教主义者", 2, `Sinful`,
					`社会<span class="green">强烈认可</span>${his}渴望违背${he}曾珍视的旧世界宗教习俗。`));
			}
			if (slave.shouldersTat === "sacrilege" && slave.lipsTat === "sacrilege" && slave.boobsTat === "sacrilege" && slave.armsTat === "sacrilege" && slave.backTat === "sacrilege" && slave.stampTat === "sacrilege" && slave.buttTat === "sacrilege" && slave.vaginaTat === "sacrilege" && slave.dickTat === "sacrilege" && slave.anusTat === "sacrilege" && slave.legsTat === "sacrilege" && slave.fuckdoll === 0) {
				t.push(new SocialEffect("物化宗教主义者", 1, `亵渎的纹身`,
					`社会 <span class="green">喜欢看到</span> 写在 ${his} 皮肤上的宗教亵渎内容。`));
			}
		}

		return t;
	}

	function makeShelterGirlEffects() {
		let t = [];
		if (slave.fuckdoll === 0) {
			if (slave.fetish !== Fetish.MINDBROKEN) {
				if (isShelterSlave(slave)) {
					if ([Job.CLUB, Job.PUBLIC, Job.WHORE, Job.BROTHEL].includes(slave.assignment)) {
						if (slave.trust > 20 && slave.health.condition > 40) {
							if (FutureSocieties.isActive('FSPaternalist')) {
								t.push(new SocialEffect("Paternalist", 2, "快乐的庇护所女孩",
									`社会 <span class="green">强烈赞同</span> 你让收容所中的 ${girl} 获得健康与幸福。`, true));
							} else if (!FutureSocieties.isActive('FSDegradationist')) {
								t.push(new SocialEffect(null, 1, "快乐的庇护所女孩",
									`公众知道 ${he} 是你收留的收容所 ${girl}，并且 <span class="green">感动</span> 于 ${he} 现在似乎快乐又健康。`, true));
							}
						}
					}
				}
			}
		}
		return t;
	}

	function applySocialEffects() {
		function applyFacilityCredit(value) {
			switch (slave.assignment) {
				case Job.BROTHEL:
					getSlaveStatisticData(slave, V.facility.brothel).rep += value;
					break;
				/* TODO: presumably more go here? */
			}
		}

		for (const effect of socialEffects) {
			if (effect.FS) { // combined rep & FS
				const repChange = FutureSocieties.Change(effect.FS, effect.magnitude, slave.pornFameBonus);
				if (effect.creditFacility) {
					applyFacilityCredit(repChange);
				}
			} else { // rep only
				repX(V.FSSingleSlaveRep * effect.magnitude, "futureSocieties" /* really? */, slave);
				if (effect.creditFacility) {
					applyFacilityCredit(V.FSSingleSlaveRep * effect.magnitude);
				}
			}
		}

		// apply elite failure
		V.failedElite += netFailedElite;
	}

	function renderTooltip() {
		const el = document.createElement("div");
		el.classList.add("tip-details", "grid-2columns-auto");
		for (const effect of socialEffects) {
			let text = "";
			let className;
			if (effect.magnitude > 0) {
				for (let i = 0; i < effect.magnitude; ++i) {
					text += "+";
				}
				className = "green";
			} else if (effect.magnitude < 0) {
				for (let i = 0; i > effect.magnitude; --i) {
					text += "-";
				}
				className = "red";
			} else {
				text = '0';
				className = "gray";
			}
			App.UI.DOM.appendNewElement("span", el, text, className);

			const div = document.createElement('div');
			div.append(effect.shortDesc);
			if (effect.FS) {
				div.append(` (${effect.FS})`);
			}
			el.appendChild(div);
		}
		return el;
	}

	function report() {
		function displayCompressed() {
			const positiveSum = socialEffects.filter(e => e.magnitude > 0).reduce((acc, cur) => acc += cur.magnitude, 0);
			const negativeSum = socialEffects.filter(e => e.magnitude < 0).reduce((acc, cur) => acc += cur.magnitude, 0);

			const sumFrag = document.createDocumentFragment();
			sumFrag.append(`(`);
			App.UI.DOM.appendNewElement("span", sumFrag, '+' + positiveSum.toString(), positiveSum > 0 ? "green" : "gray");
			sumFrag.append(`/`);
			App.UI.DOM.appendNewElement("span", sumFrag, '-' + Math.abs(negativeSum).toString(), negativeSum < 0 ? "red" : "gray"); // literal '-' + Math.abs needed to handle 0 case
			sumFrag.append(`)`);

			const sum = positiveSum + negativeSum;
			frag.append(`社会有一个 `);
			if (sum > 0) {
				const opinion = App.UI.DOM.makeElement("span", "正面", ["green", "major-link", "has-tooltip"]);
				tippy(opinion, {content: renderTooltip(), placement: "right"});
				frag.append(opinion, ` ${slave.slaveName} 的整体概况 `, sumFrag, `，这会提升你的声誉并推动社会进步。`);
			} else if (sum === 0) {
				const opinion = App.UI.DOM.makeElement("span", "中立", ["yellow", "major-link", "has-tooltip"]);
				tippy(opinion, {content: renderTooltip(), placement: "right"});
				frag.append(opinion, ` ${slave.slaveName} 的整体概况 `, sumFrag, `; ${he} 本周对你的声望或社会进步没有净影响。`);
			} else {
				const opinion = App.UI.DOM.makeElement("span", "负面", ["red", "major-link", "has-tooltip"]);
				tippy(opinion, {content: renderTooltip(), placement: "right"});
				frag.append(opinion, ` ${slave.slaveName} 的整体概况 `, sumFrag, `，这会降低你的声望并阻碍社会进步。`);
			}
		}

		function displayLong() {
			$(frag).append(socialEffects.map(e => e.longDesc).join(" "));
		}

		const frag = document.createDocumentFragment();

		if (V.FSAnnounced > 0) {
			if (V.studio === 1) {
				if (slave.porn.viewerCount > 0) {
					slave.pornFameBonus += (Math.ceil(slave.porn.viewerCount / 100000));
					if (slave.porn.viewerCount >= 100000) {
						frag.append(`${His}在生态建筑色情作品中近乎无所不在的存在，极大地增强了${his}对社会的影响力。 `);
					} else if (slave.porn.viewerCount >= 10000) {
						frag.append(`${His}出现在弧光都市色情作品中，增强了${his}对社会的影响。`);
					} else {
						frag.append(`${His} 偶尔出现在生态建筑色情作品中，会略微增加 ${his} 对社会的影响。`);
					}
				}
			}
		}
		if (socialEffects.length > 0) {
			applySocialEffects();
			if (!V.UI.compressSocialEffects) {
				displayLong();
			} else {
				displayCompressed();
			}
		}

		return frag;
	}

	/** Test what new social effects this slave would gain if a new FS were added
	 *  Note that this function does not currently take into account the social effects
	 *  that would be *lost* if a new FS was enacted; this is a rare but extant case.
	 * @param {FC.FutureSociety} proposedFS
	 */
	function newForFS(proposedFS) {
		// make sure the FS is not currently enacted
		if (V.arcologies[0][proposedFS] !== null) {
			throw new Error(`无法为现有 FS ${proposedFS} 测试新的 FS 社会效果`);
		}
		// temporarily enact the FS at full strength
		V.arcologies[0][proposedFS] = 100;
		// see what the slave's social effects would be under the proposed FS
		const newSocialEffects = [...makeSocialEffects(), ...makeShelterGirlEffects()];
		// undo the temporary FS enactment
		V.arcologies[0][proposedFS] = null;
		// return the differences between the current and new states
		return _.differenceBy(newSocialEffects, socialEffects, s => s.shortDesc);
	}

	function effects() {
		return socialEffects;
	}

	const socialEffects = [...makeSocialEffects(), ...makeShelterGirlEffects()];

	return {
		report,
		newForFS,
		effects
	};
};
