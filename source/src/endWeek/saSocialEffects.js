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
					t.push(new SocialEffect("Supremacist", -1, "Degrading job for race",
						`社会 <span class="red">${V.arcologies[0].FSSupremacist >= V.FSLockinLevel * 0.6 ? "strongly " : ''}disapproves</span> 你让一名属于 ${V.arcologies[0].FSSupremacistRace} race in a degrading, public role; this also holds back acceptance of ${V.arcologies[0].FSSupremacistRace} superiority.`, true));
				} else if (slave.assignment === Job.HEADGIRL) {
					t.push(new SocialEffect("Supremacist", 2, "Headgirl race",
						`社会 <span class="green">strongly approves</span> 你让一名属于 ${V.arcologies[0].FSSupremacistRace} 种族的奴隶担任首席女仆这一领导职位，宣扬那些属于 ${V.arcologies[0].FSSupremacistRace} 种族的人应当处于凌驾于他人之上的权力位置。`));
				} else if (slave.assignment === Job.RECRUITER) {
					t.push(new SocialEffect("Supremacist", 2, "Recruiter race",
						`社会 <span class="green">strongly approves</span> 你让一名属于 ${V.arcologies[0].FSSupremacistRace} 种族的奴隶担任招募员这一领导职位，宣扬这样一种观念：那些属于 ${V.arcologies[0].FSSupremacistRace} 种族应带头奴役其他种族。`));
				} else if (slave.assignment === Job.CONCUBINE) {
					t.push(new SocialEffect("Supremacist", 2, "Concubine race",
						`社会 <span class="green">strongly approves</span> 你让一名属于 ${V.arcologies[0].FSSupremacistRace} 种族作为你的妾室处于重要地位，推行这样一种观念：你最宠爱的床奴自然应属于 ${V.arcologies[0].FSSupremacistRace} 种族。`));
				} else {
					t.push(new SocialEffect("Supremacist", 0, "Normal job for race",
						`社会并不反对你保有一名属于以下种族的奴隶： ${V.arcologies[0].FSSupremacistRace} race, since ${he} 并未处于公开羞辱性的角色中。`));
				}
				if (slave.pregKnown === 1) {
					if (slave.pregSource > 0) {
						const dad = findFather(slave.pregSource);
						if (dad) {
							if (V.arcologies[0].FSSupremacistRace === "mixed race") {
								t.push(new SocialEffect("Supremacist", 2, "Mixed race breeding",
									`社会 <span class="green">strongly approves</span> of your using slave breeders like ${slave.slaveName} 以传播新的混血种族文明。`));
							} else if (slave.race !== dad.race) {
								t.push(new SocialEffect("Supremacist", -2, "Miscegenation",
									`社会 <span class="red">strongly disapproves</span> of your allowing a pure ${V.arcologies[0].FSSupremacistRace} slave's womb to be sullied by ${dad.slaveName}'s ${dad.race} 种子。`));
							} else {
								t.push(new SocialEffect("Supremacist", 2, "Pure race breeding",
									`社会 <span class="green">strongly approves</span> of your using slave breeders like ${slave.slaveName} to propagate the ${V.arcologies[0].FSSupremacistRace} civilization.`));
							}
						}
					}
				}
				if (slave.fuckdoll > 0) {
					t.push(new SocialEffect("Supremacist", -2, "Superior race fuckdoll",
						`社会 <span class="red">strongly disapproves</span> of your owning ${addA(V.arcologies[0].FSSupremacistRace)} Fuckdoll.`));
				}
			} else {
				t.push(new SocialEffect("Supremacist", 1, "Inferior race slave",
					`社会 <span class="green">approves</span> 你保留了一个劣等种族的奴隶; this also advances ${V.arcologies[0].FSSupremacistRace} superiority.`));
				if (slave.fuckdoll > 0) {
					t.push(new SocialEffect("Supremacist", 1, "Inferior race fuckdoll",
						`社会 <span class="green">approves</span> 你保留了一个劣等种族的性爱玩偶。`));
				}
				if (V.arcologies[0].FSSupremacistRace === "mixed race") {
					if (slave.pregKnown === 1) {
						if (slave.pregSource > 0) {
							const dad = findFather(slave.pregSource);
							if (dad) {
								if (slave.race === dad.race) {
									t.push(new SocialEffect("Supremacist", -2, "Pure race breeding",
										`社会 <span class="red">strongly disapproves</span> 你允许你的奴隶繁殖者繁衍他们所谓的纯种，而不是为种族混合的进步做出贡献。`));
								} else {
									t.push(new SocialEffect("Supremacist", 2, "Mixed race breeding",
										`社会 <span class="green">strongly approves</span> 你从劣等纯血中产生了优越的混血后代 ${slave.race} mother and ${dad.race} father.`));
								}
							}
						}
					}
				}
			}
		}

		if (FutureSocieties.isActive('FSSubjugationist')) {
			if (slave.race === V.arcologies[0].FSSubjugationistRace) {
				t.push(new SocialEffect("Subjugationist", 1, "Inferior race slave",
					`社会 <span class="green">approves</span> 你保留了一个臣民奴隶 ${V.arcologies[0].FSSubjugationistRace} race; this also advances ${V.arcologies[0].FSSubjugationistRace} 低人一等。`));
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
						r.push(`which ensures that ${he} will not propagate the ${V.arcologies[0].FSSubjugationistRace} 种族。`);
						t.push(new SocialEffect("Subjugationist", 1, "Sterilized inferior slave", r.join(' ')));
					}
				}
				if (slave.fuckdoll > 0) {
					t.push(new SocialEffect("Subjugationist", 1, "Inferior race fuckdoll",
						`社会 <span class="green">approves</span> 你豢养了一名……的性玩偶 ${V.arcologies[0].FSSubjugationistRace} 种族。`));
				}
			} else {
				if (slave.pregKnown === 1 && slave.pregSource > 0) {
					const dad = findFather(slave.pregSource);
					if (dad) {
						if (dad.race === V.arcologies[0].FSSubjugationistRace) {
							t.push(new SocialEffect("Subjugationist", -2, "Miscegenation",
								`社会 <span class="red">strongly disapproves</span> of your allowing ${slave.slaveName}'s womb to be sullied by ${addA(V.arcologies[0].FSSubjugationistRace)} subhuman like ${dad.slaveName}.`));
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
				t.push(new SocialEffect("Youth Preferentialist", 2, "NCS Youthening",
					`社会 <span class="green">strongly approves</span> of you keeping ${slave.slaveName} forever young and youthening; 这助长了年轻奴隶的风尚。`));
			} else if (slave.visualAge < 30) {
				const youthRepChange = ((30 - slave.visualAge) / 5);
				t.push(new SocialEffect("Youth Preferentialist", youthRepChange, "Young-looking slave",
					`社会 <span class="green">approves</span> of ${slave.slaveName}'s youthful body; ${he} 助长了年轻奴隶的风尚。`));
			}
		} else if (FutureSocieties.isActive('FSMaturityPreferentialist')) {
			if (slave.visualAge >= 30) {
				const matureRepChange = ((slave.visualAge - 25) / 5);
				t.push(new SocialEffect("Maturity Preferentialist", matureRepChange, "Mature-looking slave",
					`社会 <span class="green">approves</span> of ${slave.slaveName}'s mature body; ${he} 助长了年长女性的风尚。`));
			}
		}

		if (FutureSocieties.isActive('FSPetiteAdmiration')) {
			if (heightPass(slave)) {
				t.push(new SocialEffect("Petite Admiration", 1, "Short slave",
					`社会 <span class="green">approves</span> 让奴隶保持矮至 ${slave.slaveName} is; ${he} 推动更矮奴隶的时尚潮流。`));
			} else if (slave.height >= 170) {
				t.push(new SocialEffect("Petite Admiration", -1, "Tall slave",
					`社会 <span class="red">frowns</span> 让奴隶保持高至 ${slave.slaveName}; ${he} 阻碍更矮奴隶的时尚潮流。`));
			}
		} else if (FutureSocieties.isActive('FSStatuesqueGlorification')) {
			if (heightPass(slave)) {
				t.push(new SocialEffect("Statuesque Glorification", 1, "Tall slave",
					`社会 <span class="green">approves</span> 让奴隶保持高至 ${slave.slaveName} is; ${he} 助长了以更高大的奴隶为时尚的风气。`));
			} else {
				t.push(new SocialEffect("Statuesque Glorification", -1, "Short slave",
					`社会 <span class="red">frowns</span> 让某人保持像……一样矮得令人尴尬的身高 ${slave.slaveName}; ${he} 阻碍了以更高大的奴隶为时尚的风气。`));
			}
		}

		if (FutureSocieties.isActive('FSGenderRadicalist')) {
			if (slave.balls > 0 && slave.pubertyXY === 0 && slave.physicalAge >= V.potencyAge) {
				t.push(new SocialEffect("Gender Radicalist", 2, "Avoiding male puberty",
					`社会 <span class="green">approves</span> of you keeping ${slave.slaveName} from going through puberty; this advances public interest in ${girl}s with soft little dicks.`));
			} else if (slave.balls > 0 && slave.dick > 0 && slave.hormoneBalance >= 100) {
				t.push(new SocialEffect("Gender Radicalist", 1, "Feminization",
					`社会 <span class="green">approves</span> of your heavy hormonal feminization of ${slave.slaveName}; this advances public interest in ${girl}s with soft little dicks.`));
			} else if (slave.dick > 0 && slave.balls === 0) {
				t.push(new SocialEffect("Gender Radicalist", 1, "Gelded slave",
					`社会 <span class="green">approves</span> of your keeping a gelded slave; this advances public interest in ${girl}s with soft dickclits.`));
			} else if (slave.dick > 0 && slave.anus > 0 && slave.devotion > 20 && slave.trust >= -20) {
				t.push(new SocialEffect("Gender Radicalist", 1, "Contented dickgirl bottom",
					`社会 <span class="green">approves</span> 你养着一个心满意足的扶她小受; this advances public interest in ${girl}s 在被操屁股时会硬起来。`));
			}
		} else if (FutureSocieties.isActive('FSGenderFundamentalist')) {
			if (!FutureSocieties.isActive('FSRestart')) {
				if (slave.bellyPreg >= 1500) {
					t.push(new SocialEffect("Gender Fundamentalist", 1, "Pregnant",
						`社会 <span class="green">${V.arcologies[0].FSGenderFundamentalist >= V.FSLockinLevel * 0.5 ? "strongly " : ""}approves</span> of your keeping a pregnant slave; 这也支持了奴隶女性应当生育的观念。`));
				} else if (slave.preg === 0 && isFertile(slave, true)) {
					t.push(new SocialEffect("Gender Fundamentalist", 1, "Fertile",
						`社会 <span class="green">${V.arcologies[0].FSGenderFundamentalist >= V.FSLockinLevel * 0.5 ? "strongly " : ""}approves</span> of your keeping a slave fertile; 这也支持了奴隶女性应当生育的观念。`));
				}
			} else {
				if (slave.hips > slave.shoulders) {
					t.push(new SocialEffect("Gender Fundamentalist", 1, "Feminine figure",
						`社会 <span class="green">approves</span> 让奴隶保持女性化的身材。`));
				}
			}
			if ((slave.intelligenceImplant > 15 || slave.intelligenceImplant < 0) && V.arcologies[0].FSGenderFundamentalistLawBimbo === 1) {
				t.push(new SocialEffect("Gender Fundamentalist", -1, "Educated woman",
					`社会 <span class="red">disapproves</span> 鼓励女性接受教育。`));
			}
			if (slave.devotion <= 95 && canPenetrate(slave)) {
				t.push(new SocialEffect("Gender Fundamentalist", -1, "Can penetrate, not worshipful",
					`社会 <span class="red">disapproves</span> of ${slave.slaveName}'挺硬、不受拘束的鸡巴，因为${he}不是't even worshipful of you.`));
			}
		}

		function repopRacialPregnancy() {
			if (FutureSocieties.isActive('FSSubjugationist') && (slave.race === V.arcologies[0].FSSubjugationistRace)) {
				t.push(new SocialEffect("Repopulationist", 0, "Undesirable race (Subjugationist)",
					`They just wish ${he} wasn't ${V.arcologies[0].FSSubjugationistRace}, 当然。`));
			} else if (FutureSocieties.isActive('FSSupremacist') && (slave.race === V.arcologies[0].FSSupremacistRace)) {
				t.push(new SocialEffect("Repopulationist", 0, "Desirable race (Supremacist)",
					`The fact that ${he} is ${V.arcologies[0].FSSupremacistRace} only makes it better.`));
			}
		}

		if (FutureSocieties.isActive('FSRepopulationFocus')) {
			if (slave.preg > slave.pregData.normalBirth / 1.33) {
				if (slave.pregType >= 20) {
					t.push(new SocialEffect("Repopulationist", 5, "Broodmother",
						`Society is <span class="green">very pleased</span> at ${slave.slaveName}'s dedication to pregnancy.`));
				} else if (slave.pregType >= 10) {
					t.push(new SocialEffect("Repopulationist", 3, "Large multiple pregnancy",
						`Society is <span class="green">pleased</span> by ${slave.slaveName}'s abnormally large pregnancy.`));
				} else {
					t.push(new SocialEffect("Repopulationist", 2, "Advanced pregnancy",
						`Society is <span class="green">pleased</span> by ${slave.slaveName}'s 晚期妊娠。`));
				}
				repopRacialPregnancy();
			} else if (slave.weight > 130) {
				let r = [];
				r.push(`${slave.slaveName} 太胖了，社会只能默认她肚子里怀着孩子，尽管人们希望这一点能更明显些。`);
				if (slave.pregWeek < 0) {
					r.push(`But fortunately for ${him}, word of ${his} recent birth has gotten around <span class="green">reassuring the masses</span> that ${he} can still bear children.`);
					t.push(new SocialEffect("Repopulationist", 2, "Fat recent mother", r.join(" ")));
				} else if (slave.collar === "preg biometrics") {
					if (slave.preg > 0) {
						r.push(`<span class="green">Their wish is granted</span> by ${slave.slaveName}'的项圈露出${his}子宫's secret${slave.pregType > 1 ? 's' : ''} even when ${his} 身体正竭尽全力维持 ${slave.pregType > 1 ? "them" : "it"} hidden.`);
						t.push(new SocialEffect("Repopulationist", 2, "Fat pregnancy", r.join(" ")));
						repopRacialPregnancy();
					} else if (slave.preg <= 0) {
						r.push(`<span class="red">The illusion is shattered</span> by ${slave.slaveName}'s collar revealing ${his} vacant womb.`);
						t.push(new SocialEffect("Repopulationist", -2, "Fat but not pregnant", r.join(" ")));
					}
				}
			} else if (slave.bellyPreg >= 1500) {
				t.push(new SocialEffect("Repopulationist", 1, "Obviously pregnant",
					`Society is <span class="green">pleased</span> by ${slave.slaveName}'s 怀孕。`));
				repopRacialPregnancy();
			} else if (FutureSocieties.isActive('FSSubjugationist') && (slave.race === V.arcologies[0].FSSubjugationistRace) && slave.bellyImplant >= 1500) {
				t.push(new SocialEffect("", 0.1, "Belly implant for inferior race (Repopulation Focus)",
					`社会 <span class="green">is satisfied</span> with ${slave.slaveName}'塞满植入物的肚子，因为${his}那种人真的不该't be breeding.`));
			} else if (slave.bellyImplant >= 1500 && ((slave.ovaries === 0 && slave.mpreg === 0) || slave.preg < -1)) {
				t.push(new SocialEffect("", 0.1, "Belly implant for infertile slave (Repopulation Focus)",
					`社会 <span class="green">accepts</span> ${slave.slaveName}'s implant-filled belly due to ${his} infertility.`));
			} else if (slave.collar === "preg biometrics" && slave.preg > 0) {
				t.push(new SocialEffect("Repopulationist", 1, "Pregnancy biometrics",
					`Society is <span class="green">pleased</span> by ${slave.slaveName}'s collar revealing ${his} womb'的秘密${slave.pregType > 1 ? 's' : ''} even when ${his} 身体正竭尽全力维持 ${slave.pregType > 1 ? "them" : "it"} hidden.`));
				repopRacialPregnancy();
			} else if (slave.pregWeek < 0) {
				t.push(new SocialEffect("Repopulationist", 2, "Recently gave birth",
					`Society is <span class="green">pleased</span> by ${slave.slaveName}'s recent birth.`));
			} else if (App.Data.misc.fakeBellies.includes(slave.bellyAccessory)) {
				t.push(new SocialEffect("", 0.01, "Fake belly (Repopulation Focus)",
					`Society is <span class="green">placated</span> by ${slave.slaveName}'s fake belly.`));
			} else if (FutureSocieties.isActive('FSSubjugationist') && (slave.race === V.arcologies[0].FSSubjugationistRace)) {
				t.push(new SocialEffect("Repopulationist", 0, "Not pregnant but inferior race (Subjugationist)",
					`Society is perfectly fine with ${slave.slaveName} not reproducing. ${His} 不过，肚子还是小得不好看。`));
			} else if ((slave.ovaries === 0 && slave.mpreg === 0) || (slave.preg < -1) || (slave.pubertyXX === 0)) {
				t.push(new SocialEffect("Repopulationist", -1, "Unable to become pregnant",
					`Society is <span class="red">mildly disappointed</span> that ${slave.slaveName} is unable to become pregnant.`));
			} else if (slave.contraceptives === 1 && slave.pregKnown === 0) {
				t.push(new SocialEffect("Repopulationist", -2, "On contraceptives",
					`Society is <span class="red">disapproving</span> of ${slave.slaveName}'s contraceptive regimen.`));
			} else {
				t.push(new SocialEffect("Repopulationist", -2, "Not visibly pregnant",
					`Society is <span class="red">disapproving</span> of ${slave.slaveName}'s lack of a baby bump.`));
			}
			if (slave.abortionTat > 0) {
				t.push(new SocialEffect("Repopulationist", -1, "Abortion tattoos",
					`社会 <span class="red">is disgusted</span> 依着所饰挂的堕胎孩子的计数 ${his} 皮肤。`));
			}
			if (slave.birthsTat > 0) {
				t.push(new SocialEffect("Repopulationist", 1, "Birth tattoos",
					`社会 <span class="green">is pleased</span> 以装点其上的成功分娩计数 ${his} 皮肤。`));
			}
		} else if (FutureSocieties.isActive('FSRestart')) {
			if (slave.chastityVagina) {
				t.push(new SocialEffect("Eugenics", 1, "Vaginal chastity",
					`Society is <span class="green">mildly pleased</span> at you keeping ${his} vagina in check.`));
			}
			if (slave.chastityPenis) {
				t.push(new SocialEffect("Eugenics", 1, "Penile chastity",
					`Society is <span class="green">mildly pleased</span> at you keeping ${his} dick in check.`));
			}
			if (slave.breedingMark === 1 && V.propOutcome === 1) {
				if (slave.pregKnown === 1 && (slave.pregSource === SID.PC || slave.pregSource === SID.ELITE)) {
					let r = [];
					r.push(`The Societal Elite <span class="green">are pleased</span>`);
					if (slave.pregSource === SID.PC) {
						r.push(`your`);
					} else if (slave.pregSource === SID.ELITE) {
						r.push(`an Elite`);
					}
					r.push(`child${slave.pregType > 1 ? 'ren are' : ' is'} growing within ${him}. The mark covering ${his} lower belly, coupled with ${his} gravidity and blessing, <span class="green">enamors</span> your populace.`);
					netFailedElite -= (5 + slave.pregType);
					t.push(new SocialEffect("Eugenics", 3, "Breeder carrying elite baby", r.join(' ')));
					if (slave.abortionTat > 0) {
						r = [];
						r.push(`这`);
						if (slave.abortionTat > 1) {
							r.push(`tally of aborted children`);
						} else {
							r.push(`tattoo marking an aborted child`);
						}
						r.push(`adorning ${his} middle <span class="red">is worrying,</span> however.`);
						t.push(new SocialEffect("Eugenics", -1, "Elite breeder abortion tattoo", r.join(' ')));
					}
				}
			} else {
				if (slave.preg > slave.pregData.normalBirth / 1.33) {
					if (slave.pregType >= 10) {
						t.push(new SocialEffect("Eugenics", -10, "Broodmother carrying unapproved babies",
							`Society is <span class="red">furious</span> at ${slave.slaveName}'s infested womb.`));
					} else if (slave.pregType >= 4) {
						t.push(new SocialEffect("Eugenics", -5, "Unapproved advanced multiple pregnancy",
							`Society is <span class="red">disgusted</span> by ${slave.slaveName}'s abnormally large pregnancy.`));
					} else {
						t.push(new SocialEffect("Eugenics", -3, "Unapproved advanced pregnancy",
							`Society is <span class="red">greatly displeased</span> by ${slave.slaveName}'s 晚期妊娠。`));
					}
				} else if (slave.bellyPreg >= 1500) {
					t.push(new SocialEffect("Eugenics", -2, "Visible unapproved pregnancy",
						`Society is <span class="red">very displeased</span> by ${slave.slaveName}'s 怀孕。`));
				} else if (slave.preg < -1 && slave.vagina > -1) {
					t.push(new SocialEffect("Eugenics", 2, "Not fertile",
						`Society is <span class="green">pleased</span> that ${slave.slaveName} is unable to become pregnant.`));
				}
				if (slave.abortionTat > 0) {
					t.push(new SocialEffect("Eugenics", 1, "Abortion tattoos",
						`The tally of aborted pregnancies adorning ${his} middle shows <span class="green">just how responsible</span> of an owner ${he} has.`));
				}
				if (slave.pregKnown === 1 && V.eugenicsFullControl !== 1) {
					t.push(new SocialEffect("Eugenics", 0, "Unapproved pregnancy (ELITE WARNING)",
						`The Societal Elite <span class="red">judge you</span> for keeping pregnant slaves. It falls to the slaveowner to deal with subhuman pregnancies and you are failing in your duties as a member of the Elite.`));
					netFailedElite += (5 + slave.pregType);
				}
			}
			if (isVirile(slave)) {
				t.push(new SocialEffect("Eugenics", -slave.balls, "Working testicles",
					`社会 <span class="red">disapproves</span> of ${his} working testicles.`));
			} else if (slave.dick > 0 && slave.balls > 0 && slave.vasectomy === 1) {
				t.push(new SocialEffect("Eugenics", 1, "Vasectomy",
					`社会 <span class="green">approves</span> of ${his} vasectomy.`));
			} else if (slave.dick > 0 && slave.balls > 0 && slave.ballType === "sterile") {
				t.push(new SocialEffect("Eugenics", 1, "Sterile testicles",
					`社会 <span class="green">approves</span> of ${his} useless testicles.`));
			} else if (slave.dick > 0 && slave.balls === 0) {
				t.push(new SocialEffect("Eugenics", 2, "Castrated",
					`社会 <span class="green">approves</span> of ${his} lack of testicles.`));
			}
		} else if (V.arcologies[0].FSRepopulationFocusPregPolicy === 1) {
			if (slave.preg > 30) {
				t.push(new SocialEffect("", 1, "Advanced pregnancy (Repopulation Policy)",
					`社会 <span class="green">loves</span> ${slave.slaveName}'s advanced pregnancy. It's very trendy.`));
			} else if (slave.bellyPreg >= 1500) {
				t.push(new SocialEffect("", 0.5, "Big pregnant belly (Repopulation Policy)",
					`社会 <span class="green">enjoys</span> ${slave.slaveName}'s pregnancy. Being heavy with child is in right now.`));
			}
		}
		if (V.arcologies[0].FSRepopulationFocusMilfPolicy === 1 && slave.counter.birthsTotal > 0) {
			t.push(new SocialEffect("", 1, "MILF Policy",
				`社会 <span class="green">loves</span> MILFs and as a mother, ${slave.slaveName} fits right in.`));
		}

		if (FutureSocieties.isActive('FSPaternalist')) {
			if (slave.geneMods.NCS > 0 && slave.visualAge <= V.potencyAge && slave.physicalAge >= V.potencyAge) {
				t.push(new SocialEffect("Paternalist", 1, "NCS Youthening",
					`社会 <span class="green">approves</span> of you keeping ${slave.slaveName} 永远年轻天真的外表，这样你就能继续照顾 ${him}; this advances paternalistic ideals.`));
			} else if (slave.intelligenceImplant >= 15 && slave.fetish !== Fetish.MINDBROKEN) {
				t.push(new SocialEffect("Paternalist", 1, "Educated",
					`社会 <span class="green">approves</span> of ${slave.slaveName} being properly educated; 这推进了关于奴隶改良的理念。`));
			}
			if (slave.fetish !== Fetish.MINDBROKEN) {
				if (slave.intelligenceImplant <= -15) {
					t.push(new SocialEffect("Paternalist", -2, "Miseducated",
						`社会 <span class="red">is appalled</span> by ${slave.slaveName}'s twisted education; 这违背了家长主义的价值观。`));
				} else if (V.arcologies[0].FSGenderFundamentalistLawBimbo !== 1 && !FutureSocieties.isActive('FSIntellectualDependency') && slave.intelligenceImplant < 15) {
					if (slave.assignment !== Job.SCHOOL && slave.assignment !== Job.CLASSES) {
						if (slave.assignment !== Job.REST && slave.assignment !== Job.CLINIC && slave.assignment !== Job.SPA) {
							t.push(new SocialEffect("Paternalist", -1, "Uneducated",
								`社会 <span class="red">disapproves</span> of ${slave.slaveName} being uneducated; 这会抑制关于提升奴隶的观念。`));
						} else {
							t.push(new SocialEffect("Paternalist", 0, "Uneducated",
								`Society disapproves of ${slave.slaveName} 虽未受过教育，但明白治疗优先。`));
						}
					}
				}
			}
			if (slave.health.condition > 80) {
				t.push(new SocialEffect("Paternalist", 1, "Healthy",
					`社会 <span class="green">approves</span> of ${his} shining health; 这推动了奴隶主职责观念的发展。`));
			}
			if (slave.health.tired > 60 && !slave.slaveUsedRest && ![Job.REST, Job.SPA, Job.CLINIC, Job.CONFINEMENT, Job.CELLBLOCK].includes(slave.assignment)) {
				t.push(new SocialEffect("Paternalist", -2, "Exhausted and not resting",
					`社会 <span class="red">is appalled</span> that ${he}'s required to work in ${his} exhausted state.`));
			} else if (slave.health.tired > 70 && slave.assignment === Job.CELLBLOCK && !!S.Wardeness) {
				t.push(new SocialEffect("Paternalist", -1, "Sleep deprived by Wardeness",
					`社会 <span class="red">disapproves</span> of the harsh measures that ${S.Wardeness.slaveName} is using to break ${him}.`));
			}
			if (slave.devotion + slave.trust > 180) {
				if (slave.relationship === -3) {
					t.push(new SocialEffect("Paternalist", 5, `Happy slave ${wife}`,
						`社会 <span class="green">approves very strongly</span> of ${his} happiness as your ${wife}; this advances paternalistic ideals.`));
				} else if (slave.relationship === -2) {
					t.push(new SocialEffect("Paternalist", 2, `Happy and emotionally bonded`,
						`社会 <span class="green">strongly approves</span> of ${his} emotional bond to you; this advances paternalistic ideals.`));
				} else {
					t.push(new SocialEffect("Paternalist", 1, `Devoted and trusting`,
						`社会 <span class="green">approves</span> of ${his} attachment to you; this advances paternalistic ideals.`));
				}
			} else {
				if (slave.devotion > 95) {
					t.push(new SocialEffect("Paternalist", 1, `Worshipful`,
						`社会 <span class="green">approves</span> of ${his} attachment to you; this advances paternalistic ideals.`));
				}
				if (slave.trust > 95) {
					t.push(new SocialEffect("Paternalist", 1, `Completely trusting`,
						`社会 <span class="green">approves</span> of ${his} trust in you; this advances paternalistic ideals.`));
				}
			}
			if (slave.choosesOwnAssignment === 1) {
				t.push(new SocialEffect("Paternalist", 1, `Choosing own assignment`,
					`社会 <span class="green">approves</span> of ${slave.slaveName} being allowed to choose ${his} 在自己的工作中，推进奴隶自我实现的理念。`));
			}
			if (slave.relationship === -3) {
				if (slave.fetish === Fetish.MINDBROKEN) {
					t.push(new SocialEffect("Paternalist", 1, `Mindbroken, married`,
						`社会对你与心智崩溃者的婚姻看法不一。 ${girl}; on one hand ${he} 没有得到同意，但另一方面，你 <span class="green">surely must love ${him}</span> to marry ${him}.`));
				} else if (slave.devotion <= 20) {
					t.push(new SocialEffect("Paternalist", -3, `Forced marriage`,
						`Society is <span class="red">thoroughly disgusted</span> that you took ${his} hand in marriage by force.`));
				}
			}
			if (modScore.total > 15 || (modScore.piercing > 8 && modScore.tat > 5)) {
				t.push(new SocialEffect("Paternalist", -1, `Body mods`,
					`社会 <span class="red">disapproves</span> of ${his} 有辱人格的身体改造，这削弱了公众对让奴隶自主选择外貌的兴趣。`));
			}
			if (slave.fuckdoll > 0) {
				t.push(new SocialEffect("Paternalist", -2, `Fuckdoll`,
					`社会 <span class="red">strongly disapproves</span> of your owning a Fuckdoll.`));
			} else if (!canWalk(slave) && canMove(slave) && slave.rules.mobility !== "permissive") {
				t.push(new SocialEffect("Paternalist", -1, `Lack of mobility`,
					`社会 <span class="red">disapproves</span> that you are forcing ${him} to crawl instead of aiding ${his} mobility.`));
			}
		} else if (FutureSocieties.isActive('FSDegradationist')) {
			if (slave.fetish === Fetish.MINDBROKEN) {
				t.push(new SocialEffect("Degradationist", 1, `Mindbroken`,
					`社会 <span class="green">approves</span> of ${his} broken spirit; ${he} 是一个没有灵魂的性爱玩偶的典型。`));
			} else {
				if (slave.trust <= 4) {
					t.push(new SocialEffect("Degradationist", 1, `Fearful`,
						`社会 <span class="green">approves</span> of ${slave.slaveName}'s fear of you.`));
				} else {
					if (slave.assignment === Job.HEADGIRL) {
						t.push(new SocialEffect("Degradationist", 0, `Trusting headgirl`,
							`Society accepts ${slave.slaveName} trusting you, since ${he} 是你的首席女奴，负责压制其他奴隶。`));
					} else if (slave.assignment === Job.RECRUITER) {
						t.push(new SocialEffect("Degradationist", 0, `Trusting recruiter`,
							`Society accepts ${slave.slaveName} trusting you, since ${he} 是你的招募者，负责诱捕新奴隶。`));
					} else if (slave.devotion > 95) {
						t.push(new SocialEffect("Degradationist", 0, `Trusting worshipful`,
							`Society reluctantly accepts of ${slave.slaveName} trusting you, since ${he} is worshipful of you.`));
					} else {
						t.push(new SocialEffect("Degradationist", -1, `Trusting without cause`,
							`社会 <span class="red">disapproves</span> of ${slave.slaveName} being trusting of you; ${he} is not being properly degraded for ${his} role.`));
					}
				}
				if (slave.intelligenceImplant <= -15) {
					t.push(new SocialEffect("Degradationist", 1, `Miseducated`,
						`社会 <span class="reputation inc">is amused</span> by ${slave.slaveName}'的教育以及它在多大程度上阻碍批判性思维。`));
				}
			}
			if (slave.assignment === Job.GLORYHOLE || slave.assignment === Job.ARCADE) {
				t.push(new SocialEffect("Degradationist", 1, `Restrained for sex`,
					`社会 <span class="green">approves</span> of how ${he} 被束缚起来供人非自愿使用，并将此视为性关系的未来。`));
			}
			if (slave.health.tired > 60 && !slave.slaveUsedRest && ![Job.REST, Job.SPA, Job.CLINIC, Job.CONFINEMENT, Job.CELLBLOCK].includes(slave.assignment)) {
				t.push(new SocialEffect("Degradationist", 1, "Exhausted but still working",
					`社会 <span class="green">approves</span> 获得……所需的严酷纪律 ${him} to work productively in ${his} exhausted state.`));
			}
			if (modScore.total > 15 || (modScore.piercing > 8 && modScore.tat > 5)) {
				t.push(new SocialEffect("Degradationist", 1, `Heavily modified`,
					`社会 <span class="green">approves</span> of ${his} 许多身体改造，这推动了公众对这种贬损奴隶身体行为的偏好。`));
			}
			if (slave.abortionTat > 0 && !FutureSocieties.isActive('FSRepopulationFocus')) {
				t.push(new SocialEffect("Degradationist", FutureSocieties.isActive('FSRestart') ? 2 : 1, `Abortion tattoos`,
					`社会 <span class="green">${FutureSocieties.isActive('FSRestart') ? "greatly " : ""}approves</span> of ${his} tally of aborted children.`));
			}
			if (slave.voice !== 0) {
				if (slave.lips > 95) {
					t.push(new SocialEffect("Degradationist", 1, `Facepussy`,
						`社会 <span class="green">approves</span> of the way ${his} 嘴及其无用的说话能力已被一个诱人的洞所取代。`));
				}
			}
			if (slave.choosesOwnAssignment === 1) {
				t.push(new SocialEffect("Degradationist", -1, `Choosing own assignment`,
					`社会 <span class="red">disapproves</span> of ${slave.slaveName} being allowed to choose ${his} own job; 这会阻碍关于奴隶堕落的观念。`));
			}
			if (slave.fuckdoll > 0) {
				t.push(new SocialEffect("Degradationist", 1, `Fuckdoll`,
					`社会 <span class="green">approves</span> of your owning a Fuckdoll.`));
			} else if (!canWalk(slave) && canMove(slave) && slave.rules.mobility === "restrictive") {
				t.push(new SocialEffect("Degradationist", 1, `Lack of mobility`,
					`社会 <span class="green">approves</span> that ${he} 被迫像狗一样爬行 ${he} 是。`));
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
					t.push(new SocialEffect("Intellectual Dependency", 1, `Perfect bimbo`,
						`社会<span class="green">欣喜</span>于${slave.slaveName}完美的无脑美女外表。`));
				}
			}
			if (slave.intelligence + slave.intelligenceImplant < -10) {
				t.push(new SocialEffect("Intellectual Dependency", 1, `Dimwitted`,
					`社会<span class="green">认可</span> ${slave.slaveName}愚钝的心智；这支持了奴隶应完全依赖主人的观念。`));
			} else if ([Job.HEADGIRL, Job.ATTENDANT, Job.FARMER, Job.MADAM, Job.MATRON, Job.NURSE, Job.TEACHER, Job.STEWARD, Job.BODYGUARD].includes(slave.assignment)) {
				t.push(new SocialEffect("Intellectual Dependency", 0, `工作所需智力`,
					`社会理解 ${his} 在所任职位上的智慧价值，并愿意对此不予计较。`));
			} else if ([Job.ARCADE, Job.GLORYHOLE].includes(slave.assignment) && (slave.intelligence + slave.intelligenceImplant > 10)) {
				t.push(new SocialEffect("Intellectual Dependency", 1, `Smart Fuckmeat`,
					`社会认为看到聪明的奴隶沦为一组肉洞<span class="green">很有趣</span>；${his}的智力在这里不会让任何人感到无聊。`));
			} else if (slave.assignment === Job.DAIRY && V.dairyRestraintsSetting > 1 && (slave.intelligence + slave.intelligenceImplant > 10)) {
				t.push(new SocialEffect("Intellectual Dependency", 1, `Smart Industrial Cow`,
					`看到聪明的奴隶被沦为一头奶牛，${his} 的智慧在作为产液工具时已完全无用，社会觉得 <span class="green">很搞笑</span>。`));
			} else if (slave.intelligence + slave.intelligenceImplant > 10) {
				t.push(new SocialEffect("Intellectual Dependency", -1, `Too smart`,
					`社会<span class="red">不赞同</span>${slave.slaveName}敏锐的头脑；这阻碍了人们接受奴隶应当愚笨且依赖主人的观念。`));
			}
			if (slave.energy > 95) {
				t.push(new SocialEffect("Intellectual Dependency", 1, `Nymphomania`,
					`社会<span class="green">赞同</span>${slave.slaveName}那无底线的欲望，向公众展示了奴隶依赖${his}主人的又一种方式。`));
			} else if ([Job.ARCADE, Job.GLORYHOLE].includes(slave.assignment) && (slave.energy <= 60)) {
				t.push(new SocialEffect("Intellectual Dependency", 0, `Low Libido Fuckmeat`,
					`当${he}仅仅成为一个泄欲孔时，社会不会注意到${slave.slaveName}的低性欲。`));
			} else if (slave.energy <= 60 && slave.aphrodisiacs === 0 && slave.inflationType !== "aphrodisiac") {
				t.push(new SocialEffect("Intellectual Dependency", -1, `Low libido`,
					`社会<span class="red">不赞成</span>${slave.slaveName}受压抑的性欲；在公众看来，这让${him}有过多的自由去关注性以外的事情。`));
			}
		} else if (FutureSocieties.isActive('FSSlaveProfessionalism')) {
			if (slave.intelligence + slave.intelligenceImplant > 95) {
				t.push(new SocialEffect("Slave Professionalism", 1, `Brilliant`,
					`社会<span class="green">强烈赞同</span> ${slave.slaveName}的才华；${his}的敏锐机智是奴隶完美主义的基础。`));
			} else if (slave.intelligenceImplant >= 30) {
				t.push(new SocialEffect("Slave Professionalism", 1, `Highly educated`,
					`社会<span class="green">赞同</span>${slave.slaveName}的高等教育；这推动了对打造完美奴隶的构想。`));
			} else if (slave.intelligenceImplant <= -15) {
				t.push(new SocialEffect("Slave Professionalism", -3, `Miseducated`,
					`社会<span class="red">对${slave.slaveName}的扭曲教育感到震惊</span>；他们无法理解为什么会有人这样做。`));
			} else if (slave.intelligence < -10 && slave.intelligenceImplant < 15) {
				t.push(new SocialEffect("Slave Professionalism", -2, `Slow and uneducated`,
					`社会 <span class="red">不赞成</span> 养着像 ${slave.slaveName} 这么迟钝的奴隶；不去尝试纠正这一点，会给其他主人树立坏榜样。`));
			}
			if (slave.accent > 1 && canTalk(slave) && (slave.rules.speech !== "restrictive" || (slave.rules.speech === "restrictive" && slave.devotion < 20 && slave.trust >= -20))) {
				t.push(new SocialEffect("Slave Professionalism", -2, `不能说${V.language}，也不能保持沉默`,
					`社会 <span class="red">dislikes</span> ${slave.slaveName}'s inability to properly speak ${V.language} or hold ${his} tongue; 允许这种缺陷会妨碍职业奴隶制的理念。`));
			}
			if (slave.skill.entertainment + slave.skill.whoring + slave.skill.oral + slave.skill.anal + slave.skill.vaginal + adjustedPenSkill(slave) >= 400) {
				t.push(new SocialEffect("Slave Professionalism", 1, `Highly skilled`,
					`社会<span class="green">赞赏</span>拥有${slave.slaveName}水准技能的奴隶。`));
			}
			if (slave.energy <= 40 && slave.devotion > 50) {
				t.push(new SocialEffect("Slave Professionalism", 1, `头脑清明（性欲低下且忠诚）`,
					`社会 <span class="green">approves</span> of a ${girl} with a clear mind like ${slave.slaveName}; ${he} can pour all ${his} efforts into ${his} lover's pleasure without being lost in ${his} own.`));
			}
		}

		if (FutureSocieties.isActive('FSBodyPurist')) {
			if (slave.boobsImplant === 0 && slave.buttImplant === 0 && slave.lipsImplant === 0 && slave.bellyImplant === -1) {
				t.push(new SocialEffect("Body Purist", 1, `No implants`,
					`社会<span class="green">赞同</span>${slave.slaveName}的自然身体；这支持了未经手术改造的奴隶的时尚。`));
			} else {
				t.push(new SocialEffect("Body Purist", -1, `Implants`,
					`社会<span class="red">不赞成</span>${slave.slaveName}的植入物；这阻碍了人们接受奴隶应当完全天然的观念。`));
			}
			if (slave.piercing.corset.weight === 0 && modScore.piercing < 3 && modScore.tat < 2) {
				t.push(new SocialEffect("Body Purist", 1, `Minimal piercings/tats`,
					`社会<span class="green">认可</span>${his}无印记、无瑕疵的肌肤，推动了完好无损奴隶的时尚潮流。`));
			}
			if (slave.race !== "catgirl" || V.arcologies[0].FSBodyPuristCatLaw === 0) {
				if ((slave.earShape !== "normal" && slave.earShape !== "damaged") || slave.earT !== "none") {
					t.push(new SocialEffect("Body Purist", -1, `Inhuman ears`,
						`社会认为 ${his} 非人的耳朵 <span class="red">令人震惊。</span>`));
				}
				if (slave.horn !== "none" || slave.tail !== "none") {
					t.push(new SocialEffect("Body Purist", -1, `非人尾巴或角`,
						`社会对${his}的非人特征<span class="red">感到厌恶</span>。`));
				}
			}
			if (slave.race === "catgirl" && V.arcologies[0].FSBodyPuristCatLaw === 0) {
				t.push(new SocialEffect("Body Purist", -2, `Nonhuman`,
					`社会对${his}的猫科天性<span class="red">感到厌恶</span>。`));
			}
			if (slave.faceImplant <= 5 && slave.race === slave.origRace) {
				t.push(new SocialEffect("Body Purist", 1, `Unaltered appearance`,
					`社会<span class="green">认可</span>${his}天然、未经修饰的外貌，推动了未改造奴隶的时尚潮流。`));
			} else {
				t.push(new SocialEffect("Body Purist", -2, `Surgically altered appearance`,
					`社会<span class="red">不赞成</span>${slave.slaveName}的外科美容；这阻碍了人们接受“天然的奴隶就是美丽的奴隶”这一观念。`));
			}
			if (slave.heightImplant < -1 || slave.heightImplant > 1 || (slave.hipsImplant > 0 && slave.hips > 2)) {
				t.push(new SocialEffect("Body Purist", -2, `Inhuman proportions`,
					`社会<span class="red">感到</span>厌恶，因为${his}的身材比例明显不自然、经过手术改造。`));
			}
			if (slave.fuckdoll === 0) {
				if (slave.vagina === 0 && slave.anus === 0 && slave.counter.reHymen === 0 && slave.counter.anal === 0) {
					t.push(new SocialEffect("Body Purist", 3, `Total virgin`,
						`社会<span class="green">强烈赞成</span>${his}完好的孔洞，崇拜${his}一尘不染的身体。`));
				} else if (slave.vagina === 0 && slave.counter.reHymen === 0) {
					t.push(new SocialEffect("Body Purist", 1, `Vaginal virgin`,
						`社会 <span class="green">认可</span> ${his} 完好无损的处女膜，推崇纯净、新鲜奴隶的理想。`));
				} else if (slave.anus === 0 && slave.counter.anal === 0) {
					t.push(new SocialEffect("Body Purist", 1, `Anal virgin`,
						`社会 <span class="green">赞成</span> ${his} 完整的肛门，推动纯洁、新鲜奴隶的理想。`));
				}
			}
			if (slave.makeup === 0 && slave.face > 10) {
				t.push(new SocialEffect("Body Purist", 1, `Makeup-free beauty`,
					`社会<span class="green">赞同</span>让${his}天生丽质的面容保持素颜。`));
			} else if (slave.makeup > 1) {
				t.push(new SocialEffect("Body Purist", -1, `Heavy makeup`,
					`社会 <span class="red">不赞成</span> ${his} 的浓妆，因为它掩盖了 ${his} 的自然特征。`));
			}
		} else if (FutureSocieties.isActive('FSTransformationFetishist')) {
			let transformed = 0;
			if (slave.boobsImplant > 0 && slave.buttImplant > 0 && slave.lipsImplant > 0) {
				t.push(new SocialEffect("Transformation Fetishist", 1, `Implants`,
					`社会<span class="green">赞同</span> ${slave.slaveName}经过彻底改造的身体；这支持了通过手术升级奴隶的风尚。`));
				transformed++;
			}
			if ((slave.lipsImplant / slave.lips >= .50) || (slave.buttImplant / slave.butt >= .50 && slave.butt >= 6) || (slave.buttImplant / slave.butt >= .25 && slave.butt >= 3) || (slave.boobsImplant / slave.boobs >= .75 && slave.boobs >= 10000) || (slave.boobsImplant / slave.boobs >= .50 && slave.boobs >= 2000) || (slave.boobsImplant / slave.boobs >= .25 && slave.boobs >= 1000) || (slave.boobsImplant / slave.boobs >= .10 && slave.boobs >= 400)) {
				t.push(new SocialEffect("Transformation Fetishist", 1, `Big implants`,
					`社会 <span class="green">认可</span> ${his} 明显的植入物。`));
				transformed++;
			}
			if (slave.bellyImplant >= 1500) {
				t.push(new SocialEffect("Transformation Fetishist", 1, `Big belly implant`,
					`社会<span class="green">略微赞同</span> ${slave.slaveName}的腹部隆起植入物；这支持了对更不寻常植入物的兴趣。`));
				transformed++;
			}
			if (isAmputee(slave) || (slave.waist < -95) || (slave.teeth === "pointy") || (slave.teeth === "fangs") || (slave.teeth === "removable") || (slave.hips === 3 && slave.hipsImplant > 0)) {
				t.push(new SocialEffect("Transformation Fetishist", 1, `Extreme surgery`,
					`社会<span class="green">赞同</span>${his}的极端手术；对${him}的兴趣会激发对各种改造的兴趣。`));
				transformed++;
			}
			if (slave.faceImplant > 30 || slave.race !== slave.origRace) {
				t.push(new SocialEffect("Transformation Fetishist", 1, `Surgically improved`,
					`社会 <span class="green">赞同</span> ${his} 通过手术改善的外貌；这支持了手术矫正的时尚。`));
				transformed++;
			}
			if (slave.faceImplant > 95 && slave.face > 40) {
				t.push(new SocialEffect("Transformation Fetishist", 1, `Uncannily beautiful face`,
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
				t.push(new SocialEffect("Transformation Fetishist", Math.min(addons.length, 2), `Transhuman addons`,
					`社会<span class="green">强烈赞同</span>${his}超人类${toSentence(addons)}。`));
				transformed += addons.length;
			}
			if (slave.dick > 8) {
				t.push(new SocialEffect("Transformation Fetishist", 1, `Giant dick`,
					`社会 <span class="green">赞同</span> ${his} 的巨大阴茎，因为这是如此明显的改造杰作。`));
				transformed++;
			}
			if (slave.lips > 95) {
				t.push(new SocialEffect("Transformation Fetishist", 1, `Facepussy`,
					`社会 <span class="green">approves</span> 对 ${his} 荒谬的 facepussy 作为将 ${his} 的嘴巴变成另一个 fuckhole 的一种转变。`));
				transformed++;
			}
			if (slave.nipples === NippleShape.FUCKABLE) {
				t.push(new SocialEffect("Transformation Fetishist", 1, `Fuckable nipples`,
					`社会<span class="green">批准</span>了${slave.slaveName}可被性交的乳头；这支持了对更不寻常的身体改造的兴趣。`));
				transformed++;
			}
			if (slave.fuckdoll > 0) {
				t.push(new SocialEffect("Transformation Fetishist", 1, `Fuckdoll`,
					`社会<span class="green">赞成</span>你拥有一个fuckdoll。`));
				transformed += 5; // total transformation
			}
			if (transformed === 0 && [Job.ARCADE, Job.GLORYHOLE].includes(slave.assignment)) {
				t.push(new SocialEffect("Transformation Fetishist", -1, `Totally unmodified fuckmeat`,
					` 社会 <span class="red">would prefer</span> ${slave.slaveName}的身体稍微有趣一些，但同意一个简单的fuckhole可能不值得太多投资。`));
			} else if (transformed === 0) {
				t.push(new SocialEffect("Transformation Fetishist", -2, `Totally unmodified`,
					`社会<span class="red">强烈不赞同</span>${slave.slaveName}完全没有任何明显改造；${he}无助于推进身体改造的理想。`));
			} else if (transformed === 1 && [Job.ARCADE, Job.GLORYHOLE].includes(slave.assignment)) {
				t.push(new SocialEffect("Transformation Fetishist", 0, `Slightly modified fuckmeat`,
					`社会接受${slave.slaveName}所经历的最低限度的改造；毕竟，改善一个低贱的性器官的外观并不是一项明智的投资。`));
			} else if (transformed === 1) {
				t.push(new SocialEffect("Transformation Fetishist", -1, `Too few modifications`,
					`社会<span class="red">不赞成</span>${slave.slaveName}基本天然的外貌；更多的改造将有助于推进身体改造的理想。`));
			}
		}

		if (FutureSocieties.isActive('FSEgyptianRevivalist') && V.seeCats === 1) {
			if (slave.race === "catgirl") {
				t.push(new SocialEffect("Egyptian Revivalist", 2, `Catgirl`,
					`由于${his}的猫科天性，社会<span class="green">崇拜</span> ${slave.slaveName}，这让人想起许多古埃及女神。`));
			}
		}

		if (FutureSocieties.isActive('FSAntebellumRevivalist')) {
			if (slave.assignment === Job.QUARTER) {
				if (FutureSocieties.isActive('FSSubjugationist') && slave.race === V.arcologies[0].FSSubjugationistRace) {
					t.push(new SocialEffect("Antebellum Revivalist", 2, `Servants`,
						`社会<span class="green">强烈赞同</span>${slave.slaveName}——一名劣等种族的奴隶——担任仆人。`));
				} else {
					t.push(new SocialEffect("Antebellum Revivalist", 1, `Servants`,
						`社会<span class="green">赞成</span>${slave.slaveName}作为仆人工作。`));
				}
			}

			if (slave.skill.entertainment > 60 && slave.devotion > 20) {
				t.push(new SocialEffect("Antebellum Revivalist", 1, `Entertaining`,
					`社会 <span class="green">认可</span> 拥有像 ${slave.slaveName} 这样顺从友善的奴隶。`));
			}
		}

		if (FutureSocieties.isActive('FSSlimnessEnthusiast')) {
			if (isSlim(slave)) {
				t.push(new SocialEffect("Slimness Enthusiast", 1, `Slim`,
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
				t.push(new SocialEffect("Slimness Enthusiast", -1, `Big tits/ass`,
					`社会 <span class="red">disapproves</span> of ${slave.slaveName}'s boorishly large ${toSentence(notSlim)}; ${he} 损害了纤细奴隶的时尚。`));
			}
		} else if (FutureSocieties.isActive('FSAssetExpansionist')) {
			let assets = 0;
			if (slave.geneMods.NCS > 0 && (slave.boobs <= 2000 || slave.butt <= 7)) {
				t.push(new SocialEffect("Asset Expansionist", -2, `NCS Youthening`,
					`社会<span class="red">强烈不赞成</span>${slave.slaveName}无法变得更大；${his}缩小的身体损害了资产扩张的风尚。`));
			}
			if (slave.boobs > 2000) {
				t.push(new SocialEffect("Asset Expansionist", 1, `Titanic tits`,
					`社会 <span class="green">approves</span> 对 ${slave.slaveName} 的巨大乳房；${his} 的乳房进一步推动了奴隶上 bouncing boobs 的时尚。`));
				assets++;
			}
			if (slave.butt > 7) {
				t.push(new SocialEffect("Asset Expansionist", 1, `Big butt`,
					`社会<span class="green">赞同</span>${his}的巨臀；${his}的臀部进一步推动了奴隶大臀的时尚。`));
				assets++;
			}
			if (slave.dick > 8) {
				t.push(new SocialEffect("Asset Expansionist", Math.ceil(slave.dick / 10), `Massive member`,
					`社会<span class="green">赞同</span>${his}的巨大阳具，它可能没有功能，却是扩张主义的奇观。`));
				assets++;
			} else if (slave.dick >= 6) {
				t.push(new SocialEffect("Asset Expansionist", 1, `Prodigious penis`,
					`社会<span class="green">批准</span>了${his}巨大的阴茎；${his}的阴茎进一步推动了在奴隶身上悬挂阴茎的时尚。`));
				assets++;
			}
			if (slave.balls > 6) {
				t.push(new SocialEffect("Asset Expansionist", 1, `Tremendous testicles`,
					`社会<span class="green">赞同</span>${his}晃荡的睾丸；${his}的蛋蛋进一步推动了奴隶巨大睾丸的时尚。`));
				assets++;
			}
			if (slave.lips > 95) {
				t.push(new SocialEffect("Asset Expansionist", 1, `Luscious lips`,
					`社会<span class="green">认可</span>${his}丰满的嘴唇。`));
				assets++;
			}
			if (assets === 0 && [Job.ARCADE, Job.GLORYHOLE].includes(slave.assignment)) {
				t.push(new SocialEffect("Asset Expansionist", 0, `Unexceptional fuckmeat`,
					`社会对 ${his} 小小的资产并不感到高兴，但接受 ${his} 作为仅仅一个泄欲孔的角色；当然，如果 ${he} 能从这个单元中流出，那就更好了，但为什么要在一块无价值的泄欲肉上浪费钱呢？`));
			} else if (assets === 0) {
				t.push(new SocialEffect("Asset Expansionist", -1, `Unexceptional assets`,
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
					t.push(new SocialEffect("Physical Idealist", 1, `Overmuscled (Fit Feminine)`,
						`社会<span class="green">认可</span>${slave.slaveName}对健身的投入；但认为${his}的肌肉太大且血管过于明显。`));
				} else if (slave.muscles >= 20) {
					t.push(new SocialEffect("Physical Idealist", 2, `Fit (Fit Feminine)`,
						`社会<span class="green">高度认可</span>${slave.slaveName}的健美身材；健身爱好者将${him}视为女性健美的最佳典范。`));
				} else if (slave.muscles > 5) {
					t.push(new SocialEffect("Physical Idealist", 1, `Toned (Fit Feminine)`,
						`社会<span class="green">认可</span>${slave.slaveName}的紧实身材；公众从那些肌肉中看到了潜力。`));
				}
			} else {
				if (slave.muscles > 95) {
					t.push(new SocialEffect("Physical Idealist", 2, `Bodybuilder`,
						`社会<span class="green">强烈赞成</span> ${slave.slaveName}那令人赞叹的肌肉；人人都想训练出一名像${him}那样肌肉发达的奴隶。`));
				} else if (slave.muscles > 30) {
					t.push(new SocialEffect("Physical Idealist", 1, `Fit`,
						`社会 <span class="green">approves</span> of ${slave.slaveName}'s fit body; physical enthusiasts see ${him} as on ${his} way to something great.`));
				} else if (slave.muscles > 5) {
					t.push(new SocialEffect("Physical Idealist", 1, `Toned`,
						`社会<span class="green">认可</span>${slave.slaveName}的紧实身材；公众从那些肌肉中看到了潜力。`));
				}
			}
			if (slave.muscles < -30) {
				t.push(new SocialEffect("Physical Idealist", -1, `Frail`,
					`社会 <span class="red">disapproves</span> of ${slave.slaveName}'s frail state; ${he} needs to build some muscles if ${he}'将有助于公众崇拜健身。`));
			}
			if (slave.height >= 185) {
				t.push(new SocialEffect("Physical Idealist", 1, `Tall`,
					`社会<span class="green">赞成</span>${he}的身高；${his}身高的性优势被灌输进公众意识之中。`));
			}
			if (slave.health.condition > 80) {
				t.push(new SocialEffect("Physical Idealist", 1, `Healthy`,
					`社会<span class="green">认可</span>${his}的健康状况；人们越来越期望奴隶应保持完全健康。`));
			}
		} else if (FutureSocieties.isActive('FSHedonisticDecadence')) {
			if (slave.weight > 160) {
				t.push(new SocialEffect("Hedonistic", 3, `Obese`,
					`社会<span class="green">强烈认可</span>${slave.slaveName}那壮观的赘肉层；人人都想拥有一个像${him}这样柔软如枕的奴隶。`));
			} else if (slave.weight > 95) {
				t.push(new SocialEffect("Hedonistic", 2, `Voluptuous`,
					`社会 <span class="green">认可</span> ${slave.slaveName} 的肥胖身体；能把奴隶娇养到 ${him} 这种程度，足见你的生活有多么奢华。`));
			} else if (slave.weight > 30) {
				t.push(new SocialEffect("Hedonistic", 1, `Chubby`,
					`社会<span class="green">认可</span>${slave.slaveName}圆胖的体态；公众喜欢看到体态丰满的奴隶。`));
			} else if (slave.weight < -30) {
				t.push(new SocialEffect("Hedonistic", -1, `Skin and bones`,
					`社会 <span class="red">disapproves</span> of ${slave.slaveName}'s emaciated state; let the poor ${girl} eat, for goodness' sake!`));
			}
			if (slave.muscles < -30) {
				t.push(new SocialEffect("Hedonistic", 1, `Soft and weak`,
					`社会<span class="green">赞同</span>${he}如此柔弱；能够毫不费力地压制${him}所带来的性方面的好处，他们并非看不出来。`));
			}
			if (slave.fetishStrength > 95) {
				t.push(new SocialEffect("Hedonistic", 1, `Intense fetish`,
					`社会<span class="green">赞同</span> ${his}的强烈癖好；认为每个人最深层的欲望都应得到满足的期望日益增强。`));
			}
			// paraphiliaSatisfied is set in saLongTermMentalEffects.js
			if (slave.paraphiliaSatisfied > 0) {
				t.push(new SocialEffect("Hedonistic", 1, `Satisfied paraphilia`,
					`社会 <span class="green">很高兴</span> ${he} 被允许充分沉溺于 ${his} 的性癖。`));
			} else if (slave.paraphiliaSatisfied < 0) {
				t.push(new SocialEffect("Hedonistic", -2, `Unsatisfied paraphilia`,
					`社会 <span class="red">不满</span> ${him} 不被允许沉溺于 ${his} 的性癖。`));
			}
		}

		if (FutureSocieties.isActive('FSChattelReligionist')) {
			const collar = App.Data.slaveWear.collar.get(slave.collar);
			if (collar && collar.fs && collar.fs.loves && collar.fs.loves.has("FSChattelReligionist")) {
				t.push(new SocialEffect("Chattel Religionist", 1, `Punishing collar`,
					`社会<span class="green">认可</span>${slave.slaveName}的项圈，将其视为旧日肉体苦修理想的体现，推动了宗教原旨主义与现代奴隶制的结合。`));
			}
			const clothes = App.Data.clothes.get(slave.clothes);
			let clothesOK = false;
			if (V.arcologies[0].FSChattelReligionistLaw2 !== 1) {
				if (ChattelReligionistClothingPass(slave.clothes)) {
					t.push(new SocialEffect("Chattel Religionist", 1, `Religious clothing`,
						`社会<span class="green">认可</span>${his}的宗教主题服装，加强了性奴役与信仰之间的联系。`));
					clothesOK = true;
				} else if (clothes && clothes.fs && clothes.fs.tolerates && clothes.fs.tolerates.has("FSChattelReligionist")) {
					t.push(new SocialEffect("Chattel Religionist", 0, `Spartan clothing`,
						`社会接受${his}简朴的衣着，认为在新宗教道德下这是允许的。`));
					clothesOK = true;
				}
			} else {
				if (clothes && clothes.exposure > 3) {
					t.push(new SocialEffect("Chattel Religionist", 2, `Holy Nudism`,
						`社会<span class="green">强烈认可</span>${his}的神圣裸体主义，加强了性奴役与信仰之间的联系。`));
					clothesOK = true;
				} else if (ChattelReligionistClothingPass(slave.clothes)) {
					t.push(new SocialEffect("Chattel Religionist", 1, `Revealing religious clothing`,
						`社会<span class="green">赞同</span>${his}暴露的宗教主题服装，加强了性奴役与信仰之间的联系。`));
					clothesOK = true;
				} else if (clothes && clothes.fs && clothes.fs.loves && clothes.fs.loves.has("FSChattelReligionist")) {
					t.push(new SocialEffect("Chattel Religionist", 0, `Conservative religious clothing`,
						`社会接受 ${his} 宗教主题服装，但认为其暴露程度不足以推广神圣裸体主义。`));
					clothesOK = true;
				}
			}
			if (!clothesOK && slave.fuckdoll === 0) {
				t.push(new SocialEffect("Chattel Religionist", -1, `Extravagant clothing`,
					`社会<span class="red">不认可</span>${his}过于花哨的衣着；这减缓了人们对信仰与性奴役之间联系的接受。`));
			}
			if (slave.devotion > 95) {
				t.push(new SocialEffect("Chattel Religionist", 1, `Worshipful`,
					`社会<span class="green">认可</span> ${his}对你的奉献，将其与宗教虔诚相提并论，认为二者都是圣洁奴隶的典范。`));
			}
			if (slave.trust > 95) {
				t.push(new SocialEffect("Chattel Religionist", 2, `Completely trusting`,
					`社会 <span class="green">高度认可</span> ${his} 对你的信仰，将其视为对上帝的信仰的伴侣，并把两者看作未来正直奴隶的典范。`));
			}
			if (slave.behavioralFlaw === BehavioralFlaw.DEVOUT) {
				t.push(new SocialEffect("Chattel Religionist", 0, `Devout`,
					`社会并不反对${his}虔诚地信奉旧世界信仰，相信你会让${him}回心转意，并期待看到${him}被改造成神圣的性玩物。`));
			} else if (slave.behavioralQuirk === BehavioralQuirk.SINFUL) {
				t.push(new SocialEffect("Chattel Religionist", 2, `Sinful`,
					`社会<span class="green">强烈认可</span>${his}渴望违背${he}曾珍视的旧世界宗教习俗。`));
			}
			if (slave.shouldersTat === "sacrilege" && slave.lipsTat === "sacrilege" && slave.boobsTat === "sacrilege" && slave.armsTat === "sacrilege" && slave.backTat === "sacrilege" && slave.stampTat === "sacrilege" && slave.buttTat === "sacrilege" && slave.vaginaTat === "sacrilege" && slave.dickTat === "sacrilege" && slave.anusTat === "sacrilege" && slave.legsTat === "sacrilege" && slave.fuckdoll === 0) {
				t.push(new SocialEffect("Chattel Religionist", 1, `Sacrilegious tattoos`,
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
								t.push(new SocialEffect("Paternalist", 2, "Happy shelter girl",
									`社会 <span class="green">强烈赞同</span> 你让收容所中的 ${girl} 获得健康与幸福。`, true));
							} else if (!FutureSocieties.isActive('FSDegradationist')) {
								t.push(new SocialEffect(null, 1, "Happy shelter girl",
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
			frag.append(`Society has a `);
			if (sum > 0) {
				const opinion = App.UI.DOM.makeElement("span", "positive", ["green", "major-link", "has-tooltip"]);
				tippy(opinion, {content: renderTooltip(), placement: "right"});
				frag.append(opinion, ` ${slave.slaveName} 的整体概况 `, sumFrag, `，这会提升你的声誉并推动社会进步。`);
			} else if (sum === 0) {
				const opinion = App.UI.DOM.makeElement("span", "neutral", ["yellow", "major-link", "has-tooltip"]);
				tippy(opinion, {content: renderTooltip(), placement: "right"});
				frag.append(opinion, ` ${slave.slaveName} 的整体概况 `, sumFrag, `; ${he} 本周对你的声望或社会进步没有净影响。`);
			} else {
				const opinion = App.UI.DOM.makeElement("span", "negative", ["red", "major-link", "has-tooltip"]);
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
