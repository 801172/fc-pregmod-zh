// cSpell:ignore troublingly

/**
 * @param {FC.ReportSlave} slave
 * @returns {string}
 */
App.SlaveAssignment.longTermPhysicalEffects = function saLongTermPhysicalEffects(slave) {
	const r = [];

	const gigantomastiaMod = getMastiaMod(slave);
	const boobSize = App.Medicine.fleshSize(slave, 'boobs');
	const buttSize = App.Medicine.fleshSize(slave, 'butt');
	const totalInt = slave.intelligence + slave.intelligenceImplant;

	const {
		he, him, his, hers, himself, girl, He, His,
	} = getPronouns(slave);

	if (slave.fuckdoll > 0) {
		fuckdollEffects(slave); // Moved up to follow the disability block that proceeds this function in LTE
	}
	teeth(slave);
	if (V.weightAffectsAssets !== 0) {
		weightAffectsAssets(slave);
	}
	if (slave.anus > 0 || slave.vagina > 2) {
		holeRelaxation(slave);
	}
	malenessAdjustments(slave);
	if ((slave.balls === 0 || slave.ballType === "sterile") && slave.ovaries === 0 && slave.mpreg === 0) {
		noHormoneProduction(slave);
	}
	if (slave.vagina === -1 && slave.dick === 0) {
		nullSexualFrustration(slave);
	}
	if (slave.fuckdoll === 0) {
		adjustSexualAppetite(slave);
	}
	sexualSatisfaction(slave);
	healthEffects(slave);
	ageEffects(slave);
	if (slave.geneMods.NCS === 1) {
		NCSEffects(slave);
	}
	geneticQuirkEffects(slave);
	boobsEffects(slave); // Moved up from middle of the mobility and oversized asset set of text.
	bellyEffects(slave); // Moved up from middle of the mobility and oversized asset set of text.
	if (slave.fuckdoll === 0) {
		mobility(slave);
		hugeBreasts(slave);
		if (slave.fetish !== Fetish.MINDBROKEN && isSlaveAvailable(slave)) {
			boobAccessibility(slave);
		}
	}
	hugeBelly(slave);
	if (slave.fuckdoll === 0) {
		if (slave.fetish !== Fetish.MINDBROKEN && isSlaveAvailable(slave)) {
			bellyAccessibility(slave);
			hugeDick(slave);
			dickAccessibility(slave);
			hugeBalls(slave);
			ballsAccessibility(slave);
			hugeHips(slave);
			hugeButt(slave);
			buttAccessibility(slave);
		}
	}
	healthBlips(slave);

	return r.join(" ");

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function fuckdollEffects(slave) {
		if (getBestVision(slave) > 0) {
			if (slave.fuckdoll > random(20, 100)) {
				r.push(`${His}套装使${him}失明，且${his} <span class="health dec">因长期不用，视力恶化</span>。`);
				eyeSurgery(slave, "both", "blind");
			}
		}
		if (slave.hears >= 0) {
			if (slave.fuckdoll > random(20, 100)) {
				r.push(`${His}套装使${him}失聪，且${his} <span class="health dec">因长期不用，听力恶化</span>。`);
				slave.hears = -1;
			}
		}
		if (slave.curatives === 0 && slave.inflationType !== InflationLiquid.CURATIVE) {
			r.push(`穿着这套服装生活带来的极端身体压力<span class="health dec">损害${his}的健康。</span>`);
			healthDamage(slave, 10);
		} else {
			r.push(`这`);
			if (slave.curatives === 1) {
				r.push(`preventatives`);
			} else if (slave.inflationType === InflationLiquid.CURATIVE) {
				r.push(`rectal curatives`);
			} else {
				r.push(`curatives`);
			}
			r.push(`保护 ${him} 免受穿着这套服装生活所带来的极端身体压力。`);
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function teeth(slave) {
		if (slave.teeth === "straightening braces") {
			if (slave.fuckdoll === 0 && slave.fetish !== Fetish.MINDBROKEN) {
				if (slave.devotion <= 20) {
					r.push(`${His}满嘴牙套相当不舒服，`);
					if (totalInt > 15) {
						r.push(`但${he}很有理智，知道这是为了${his}好，${he}并不因此责怪你。`);
					} else {
						r.push(`而${he}蠢到会<span class="devotion dec">为这种不适责怪你</span>。`);
						slave.devotion -= 1;
					}
				} else {
					r.push(`${He} 为了你忍受着 ${his} 牙齿矫正带来的不适。`);
				}
			}
			if (random(1, 10) === 1) {
				r.push(`${His}牙套<span class="improvement">矫正${his}的牙齿。</span>现在可以取下，让${him}拥有美丽的笑容，也可以继续佩戴。`);
				slave.teeth = "cosmetic braces";
			}
		} else if (slave.teeth === "baby") {
			if (V.seeAge === 1 && slave.physicalAge >= 6 && random(0, (slave.birthWeek * 2))) {
				slave.teeth = "mixed";
				r.push(`${He}这周掉了${his}第一颗乳牙。`);
			}
		} else if (slave.teeth === "mixed") {
			if (V.seeAge === 1 && slave.physicalAge >= 12 && random(0, (slave.birthWeek * 2))) {
				r.push(`${He}这周掉完了${his}最后的乳牙。`);
				if (slave.race === "catgirl") {
					slave.teeth = "fangs";
					r.push(`${His}的乳牙已完全长成一副漂亮却锋利得令人畏惧的猫科獠牙。`);
				} else {
					const faceValue = slave.face - slave.faceImplant;
					const crookedTeethGen = ((faceValue + 100) / 10);
					if (random(0, crookedTeethGen) < 5) {
						r.push(`Unfortunately,`);
						if (random(0, 5) < 1) {
							slave.teeth = "gapped";
							r.push(`${he} 的 ${his} 门牙之间有一个很大的 <span class="noteworthy">缝隙</span>，那`);
						} else {
							slave.teeth = "crooked";
							r.push(`${his}的牙齿长得<span class="noteworthy">歪斜</span>，而且`);
						}
						r.push(`需要牙套矫正。`);
					} else {
						r.push(`${He} <span class="noteworthy">笑容相当迷人。</span>`);
						slave.teeth = "normal";
					}
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function weightAffectsAssets(slave) {
		if (slave.weight <= 10) {
			if (slave.diet !== Diet.FATTEN) {
				const rearQuirk = slave.geneticQuirks.rearLipedema === 2 ? 2 : 0;
				let normBreasts;
				let normButt;
				let adj1;
				let adj2;
				let adj3;
				if (slave.hormoneBalance > 30 && slave.geneMods.NCS !== 1) { // 'Expected' breast size based on weight for feminine-bodied slaves
					normBreasts = Math.trunc(((slave.natural.boobs / 5) + (slave.weight + 100) * 5 + 2 * slave.lactationAdaptation) * (0.85 + slave.hormoneBalance / 400) * gigantomastiaMod); // (slave.natural.boobs / 5 replaced 100, consider rebalacing?)
					normButt = ((slave.weight + 100) * .025 * ( 0.9 + slave.hormoneBalance / 600) * ( rearQuirk / 2 + 1));
				} else { // For masculine-and childish-bodied slaves
					normBreasts = ((slave.weight + 100) * 2 + slave.lactationAdaptation) * gigantomastiaMod;
					normButt = ((slave.weight + 100) * .0125 * (rearQuirk / 2 + 1));
				}
				if (slave.weight < -95) {
					adj1 = "desperately underweight";
					adj2 = "plush";
					adj3 = "healthy";
				} else if (slave.weight <= -30) {
					adj1 = "underweight";
					adj2 = "big";
					adj3 = "plush";
				} else if (slave.weight < -10) {
					adj1 = "skinny";
					adj2 = "huge";
					adj3 = "big";
				} else {
					adj1 = "thin";
					adj2 = "monstrous";
					adj3 = "huge";
				}
				if (boobSize > (4 * normBreasts + 400) && gigantomastiaMod < 3) {
					r.push(`${His} ${adj1}的身体<span class="change negative">燃烧掉${his} ${adj2}胸部的脂肪。</span>`);
					slave.boobs -= Math.floor(gigantomastiaMod);
				} else if (buttSize > (3 * normButt + 3) && rearQuirk !== 2) {
					r.push(`${His} ${adj1}的身体<span class="change negative">燃烧掉了${his} ${adj2}臀部的脂肪。</span>`);
					slave.butt -= 0.4;
				} else if (boobSize > (3 * normBreasts + 200) && gigantomastiaMod < 3) {
					r.push(`${His} ${adj1}的身体<span class="change negative">燃烧掉了一些${his} ${adj3}胸部的脂肪。</span>`);
					slave.boobs -= 25;
				} else if (buttSize > (2 * normButt + 2) && rearQuirk !== 2) {
					r.push(`${His} ${adj1}的身体<span class="change negative">燃烧掉了一些${his} ${adj3}臀部的脂肪。</span>`);
					slave.butt -= 0.2;
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function holeRelaxation(slave) {
		const jobStressesHoles = [Job.ARCADE, Job.CLUB, Job.PUBLIC, Job.WHORE, Job.GLORYHOLE, Job.BROTHEL].includes(slave.assignment) ||
			(slave.assignment === Job.MASTERSUITE && V.masterSuiteUpgradeLuxury === 2) ||
			(slave.assignment === Job.DAIRY && V.dairyStimulatorsSetting > 0);
		if (slave.geneMods.rapidCellGrowth !== 1) {
			if (slave.vagina >= 3 && dildoWidth(slave) < 2 && (!jobStressesHoles || slave.chastityVagina === 1)) {
				r.push(`在停止剧烈使用后，<span class="improvement">${his}松弛的阴道会恢复一些。</span>`);
				slave.vagina -= 1;
			} else if (slave.anus >= 3 && plugWidth(slave) < 2 && (!jobStressesHoles || slave.chastityAnus === 1)) {
				r.push(`在持续的肛交后休息片刻，<span class="improvement">${his}张开的肛门恢复了一些。</span>`);
				slave.anus -= 1;
			}
		}
		if (slave.anus >= slave.analArea) {
			if (random(1, 100) > (80 - (20 * (slave.anus - slave.analArea)))) {
				slave.analArea += 1;
				r.push(`${His} 的肛门区域正在适应被`);
				if (slave.analArea > 3) {
					r.push(`永久张开，而${his}肛门周围的褶皱皮肤现在从${his}的尾骨一直延伸到`);
					if (slave.vagina > -1) {
						r.push(`${his}的底部 pussy。`);
					} else {
						r.push(`${his} 阴茎的根部。`);
					}
				} else if (slave.analArea > 2) {
					r.push(`非常松， ${his} 肛门周围的褶皱皮肤现在覆盖了 ${his} 臀部之间的更多空间。`);
				} else if (slave.analArea > 1) {
					r.push(`显得舒适而放松，现在看起来相当淫靡。`);
				} else {
					r.push(`被穿透，而且，委婉地说，${his} 的肛门现在更加引人注目了。`);
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function malenessAdjustments(slave) {
		if (slave.dick > 0) {
			if (slave.foreskin > 0) {
				if (slave.foreskin - slave.dick < -1) {
					if (canAchieveErection(slave)) {
						r.push(`${His}的龟头已经生长到远大于${his}包皮的程度，使${his}勃起时产生的不适过于强烈，以至于${his} <span class="libido dec">对性事的欲望因${his}不愿承受这种不适而降低</span>。`);
						slave.energy -= 2;
						if (random(1, 300) < slave.energy || slave.geneMods.rapidCellGrowth === 1) {
							r.push(`尽管如此，${he} 仍花足够多的 ${his} 时间保持勃起，以至于 ${his} 的包皮 <span class="change positive">自然伸展。</span>`);
							slave.foreskin += 1;
						}
					}
				} else if (slave.foreskin - slave.dick < 0) {
					if (canAchieveErection(slave)) {
						r.push(`${His} 龟头已经长到对……来说过大的程度 ${his} foreskin, making ${his} erections uncomfortable to achieve; ${his} <span class="libido dec">arousal is slightly impeded</span> by ${his} 不愿承受这种不适。`);
						slave.energy -= 1;
						if (random(1, 500) < slave.energy || slave.geneMods.rapidCellGrowth === 1) {
							r.push(`尽管如此，${he} 仍花足够多的 ${his} 时间保持勃起，以至于 ${his} 的包皮 <span class="change positive">自然伸展。</span>`);
							slave.foreskin += 1;
						}
					}
				} else if (slave.foreskin - slave.dick > 1 && slave.geneMods.rapidCellGrowth !== 1) {
					if (canAchieveErection(slave)) {
						if (random(30, 110) > slave.energy) {
							r.push(`${His} 的阴茎已经变得太小，以至于即使 ${he} 勃起时，${his} 松弛的包皮也很少回缩。尽管 ${his} 经常勃起，<span class="change negative">${his} 的包皮仍在萎缩。</span>`);
							slave.foreskin -= 1;
						}
					} else {
						if (random(40, 120) > slave.energy) {
							r.push(`<span class="change negative">${His}的包皮萎缩了，</span>这并不令人意外，因为${his}的阴茎已经缩小，几乎从不坚硬。`);
							slave.foreskin -= 1;
						}
					}
				}
			}
			if (slave.clit > 0) {
				r.push(`${He} 没有阴蒂，因为 ${he} 的阴茎位于 ${his} 阴道上方，而正常阴蒂应该在那儿。`);
				slave.clit = 0;
			}
		}
		// slave may have balls but no dick
		if (slave.balls > 0) {
			if (slave.scrotum > 0) {
				const extraScrotum = slave.scrotum - slave.balls;
				if (extraScrotum < -1) {
					r.push(`${His} 的睾丸对 ${his} 的阴囊来说太大了，导致 ${him} 持续不适。${His} <span class="libido dec">性欲因 ${his} 下体疼痛而降低</span>。`);
					slave.energy -= 2;
					if (random(0, 2) === 0 || slave.geneMods.rapidCellGrowth === 1) {
						r.push(`${His}的阴囊<span class="change positive">自然伸展</span>，因为${his}的睾丸迫使它接纳其尺寸。`);
						slave.scrotum += 1;
					}
				} else if (extraScrotum < 0 && slave.balls > 5) {
					if (random(0, 4) === 0 || slave.geneMods.rapidCellGrowth === 1) {
						r.push(`${His}沉重的睾丸向下拉扯${his}的阴囊，而它在它们的重量下<span class="change positive">自然地伸展</span>。`);
						slave.scrotum += 1;
					}
				} else if (extraScrotum === -1) {
					if (random(0, 5) === 0 || slave.geneMods.rapidCellGrowth === 1) {
						r.push(`${His}的阴囊随着适应${his}新近胀大的睾丸而<span class="change positive">自然地伸展</span>。`);
						slave.scrotum += 1;
					}
				} else if (extraScrotum > 1 && slave.geneMods.rapidCellGrowth !== 1) {
					if (slave.hormoneBalance >= 100) {
						if (random(0, 2) === 0) {
							r.push(`<span class="change negative">${His} 的阴囊萎缩，</span>这并不奇怪，因为 ${he} 正在使用女性激素，而且 ${his} 女性化的睾丸已经变得很小。`);
							slave.scrotum -= 1;
						}
					}
				}
			} else {
				if (slave.balls > 2) {
					r.push(`${His} 的睾丸已被移到 ${his} 的腹部，虽然它们在那里仍能运作，但那并不是它们原本该待的地方。常规扫描显示 <span class="change negative">它们已经萎缩了，</span>`);
					if (slave.balls > 3) {
						r.push(`而且可能还会继续下去，直到它们稳定在低于平均的尺寸。`);
					} else {
						r.push(`但不太可能再变小了。`);
					}
					slave.balls -= 1;
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function noHormoneProduction(slave) {
		if (slave.energy > 5) {
			if (slave.energy <= 95) {
				if (slave.dick === 0) {
					r.push(`${His} 缺乏天然性激素 <span class="change negative">略微降低了 ${his} 的性欲。</span>`);
					slave.energy -= 1;
				} else {
					r.push(`${His}缺少睾丸<span class="change negative">会降低${his}的性欲。</span>`);
					slave.energy -= 2;
				}
			} else {
				r.push(`${He}对性如此上瘾，以至于${his}缺乏天然性激素也不影响${his}的性欲。`);
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function nullSexualFrustration(slave) {
		let frustration = 0;
		if (slave.energy > 20) {
			r.push(`${He}`);
			if (canDoAnal(slave)) {
				if (slave.prostate !== 0) {
					if (slave.fetish === Fetish.BUTTSLUT) {
						if (slave.fetishStrength > 60) {
							r.push(`is such a buttslut that ${his} null status doesn't affect ${his} libido at all; ${he}'s got ${his} prostate and that's all ${he} cares about.`);
						} else {
							r.push(`是个屁股婊，但还没到${his}缺乏`);
							if (V.seeDicks > 0) {
								r.push(`a dick or`);
							}
							r.push(`一个阴道并不令人沮丧。`);
							frustration = 1;
						}
					} else {
						r.push(`不是处女，但${he}有前列腺，使${him}即使在${his}缺乏的情况下也能有性出口`);
						if (V.seeDicks > 0) {
							r.push(`a dick or`);
						}
						r.push(`a pussy.`);
						frustration = 1;
					}
				} else {
					if (slave.fetish === Fetish.BUTTSLUT) {
						if (slave.fetishStrength > 95) {
							r.push(`是如此淫荡的屁股奴，以至于${his}完全缺乏`);
							if (V.seeDicks > 0) {
								r.push(`一个阴茎、一个阴道或一个前列腺`);
							} else {
								r.push(`a pussy`);
							}
							r.push(`只让${him}有点困扰。`);
							frustration = 1;
						} else {
							r.push(`是个屁股奴，但还不足以安慰${him}，因为${his}完全缺乏`);
							if (V.seeDicks > 0) {
								r.push(`一个阴茎、一个阴道或一个前列腺。`);
							} else {
								r.push(`a pussy.`);
							}
							frustration = 2;
						}
					} else {
						r.push(`has no`);
						if (V.seeDicks > 0) {
							r.push(`阴茎、阴道或前列腺`);
						} else {
							r.push(`pussy`);
						}
						r.push(`而且没有容易脱身的办法。`);
						frustration = 2;
					}
				}
			} else {
				r.push(`has no`);
				if (V.seeDicks > 0) {
					r.push(`dick, no`);
				}
				r.push(`阴道，甚至无法承受插入肛门，让${him}难以找到轻松的泄欲方式。`);
				frustration = 2;
			}
		}
		if (frustration > 0) {
			r.push(`这<span class="change negative">影响 ${his} 的性欲</span>，并且是`);
			if (slave.devotion > 50) {
				r.push(`很烦人，但${he}为了你忍受了。`);
			} else {
				r.push(`<span class="devotion dec">令人恼火。</span>`);
				slave.devotion -= frustration * 2;
			}
			slave.energy -= frustration * 3;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function adjustSexualAppetite(slave) {
		if (slave.fetish !== Fetish.MINDBROKEN) { // future proofing for mindbreak-pleasure
			if (slave.devotion > 95) {
				if (slave.energy <= 50) {
					r.push(`${He}对你如此崇拜，以至于${he}仅仅作为你的奴隶就能获得性满足，这让${him} <span class="libido inc">对性的欲望更强。</span>`);
					slave.energy += 1;
				}
			} else if (slave.devotion > 50) {
				r.push(`${He}对你如此忠诚，以至于${his}的性欲并未受到奴隶生活中那些不快部分的影响。`);
			} else if (slave.energy > 95) {
				// nymphos stay nymphos
			} else if (slave.energy > 0) {
				const sexJobs = [Job.PUBLIC, Job.WHORE, Job.BROTHEL, Job.CLUB, Job.GLORYHOLE, Job.ARCADE, Job.SUBORDINATE].includes(slave.assignment);
				const fucktoyJobs = [Job.FUCKTOY, Job.MASTERSUITE].includes(slave.assignment);
				const willPlayerFuck = ((V.PC.need - (V.PCSlutContacts === 2 ? 50 : 0) + (V.personalAttention.task === PersonalAttention.SEX ? 20 : 0)) / fuckSlavesLength()) > 0 && slave.rules.release.master === 1 && !isPlayerFrigid();
				if (slave.devotion > 20) {
					if (sexJobs || (fucktoyJobs && willPlayerFuck)) {
						r.push(`${His}的任务安排不断要求${him}做爱。${He}服从了，但<span class="libido dec">${his}对性的欲望减弱了。</span>`);
						slave.energy -= 2;
					} else {
						r.push(`有时，${he}希望${he}不是性奴，<span class="libido dec">这会降低${his}对性的欲望，</span>不过程度不如${his}的任务要求${him}不断做爱时那么严重。`);
						slave.energy -= 1;
					}
				} else if (slave.devotion >= -20) {
					if (sexJobs || (fucktoyJobs && willPlayerFuck)) {
						r.push(`${His}的任务安排迫使${him}让${himself}不断被操，<span class="libido dec">这降低了${his}对性的欲望。</span>`);
						slave.energy -= 3;
					} else {
						r.push(`${He} 还不习惯作为性奴的生活，持续不断的性焦虑<span class="libido dec">降低了${his}的性欲，</span>不过不如${his}的分配迫使${him}让${himself}不断被操时那么严重。`);
						slave.energy -= 2;
					}
				} else {
					if (sexJobs || (fucktoyJobs && willPlayerFuck)) {
						r.push(`${His} 的分配使${him}不断遭受强奸，<span class="libido dec">迅速降低了${his}的性欲。</span>`);
						slave.energy -= 5;
					} else {
						r.push(`${He} 憎恨做性奴，<span class="libido dec">降低了${his}的性欲，</span>不过不如${his}的分配让${him}不断遭受强奸时那么严重。`);
						slave.energy -= 3;
					}
				}
				slave.energy = Math.max(slave.energy, 0);
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function sexualSatisfaction(slave) {
		let sexPartner;
		let fuckCount;

		// There really is no good place for this since saRules is too early and saRivals/saRelationships is too late
		if (slave.rivalry > 1 && V.universalRulesConsent === 0) {
			sexPartner = getSlave(slave.rivalryTarget);
			if (sexPartner && isSlaveAvailable(slave) && isSlaveAvailable(sexPartner)) {
				// rape time
				if (App.Utils.sexAllowed(sexPartner, slave)) {
					fuckCount = random(1, (Math.ceil(slave.energy / 10) + 1));
					slave.need -= fuckCount * 10;
					SimpleSexAct.Slaves(sexPartner, slave, fuckCount);
				}
			}
		}
		if (App.Utils.hasPartnerSex(slave)) {
			sexPartner = getSlave(slave.relationshipTarget);
			if (sexPartner && isSlaveAvailable(slave) && isSlaveAvailable(sexPartner)) {
				// sexy time
				if (slave.relationship === 5 && canPenetrate(sexPartner)) {
					let virginityText;
					if (slave.vagina === 0 && canDoVaginal(slave)) {
						seX(slave, "vaginal", sexPartner, "penetrative");
						slave.vagina++;
						tryKnockMeUp(slave, 50, 0, sexPartner);
						virginityText = `${He} <span class="virginity loss">gives ${his} virginity</span> to ${his} ${relationshipTerm(slave)} ${sexPartner.slaveName}.`;
					}
					if (slave.anus === 0 && canDoAnal(slave)) {
						seX(slave, "anal", sexPartner, "penetrative");
						slave.anus++;
						tryKnockMeUp(slave, 50, 1, sexPartner);
						if (virginityText) { // already lost vaginal
							virginityText = `${He} 允许 ${his} ${relationshipTerm(slave)} ${sexPartner.slaveName} 夺走<span class="virginity loss">${his} 的两个处女穴。</span>`;
						} else {
							virginityText = `${He} <span class="virginity loss">gives ${his} virgin anus</span> to ${his} ${relationshipTerm(slave)} ${sexPartner.slaveName}.`;
						}
					}
					if (virginityText) {
						r.push(virginityText);
					}
				}
				fuckCount = random(Math.min(4, Math.ceil(slave.energy / 20)), 5);
				slave.need = 0;
				SimpleSexAct.Slaves(slave, sexPartner, fuckCount);
			}
		}
		// Has to come here otherwise runs too late for satiation.
		if (!onBedRest(V.PC, true)) {
			const pa = getPersonalAttentionType(slave.ID);
			if (pa === "spar") {
				if (canWalk(V.PC) && canWalk(slave) && hasAnyArms(V.PC) && hasAnyArms(slave) && canSee(slave) && slave.fetish !== Fetish.MINDBROKEN) {
					if (isHorny(V.PC)) {
						if (slave.energy > 95 || slave.aphrodisiacs > 0 || slave.inflationType === InflationLiquid.APHRO) {
							slave.need = 0;
						}
					}
				}
			}
		}

		if (slave.need && slave.need >= App.EndWeek.saVars.needCapPerSlave[slave.ID] * 0.5) {
			const decay = 1 + Math.trunc(slave.need / 20);
			if (App.Utils.releaseRestricted(slave)) {
				r.push(`${He} 不被允许获得`);
			} else {
				r.push(`${He} 无法`);
			}
			r.push(`像${his}一样频繁地`);
			if (slave.aphrodisiacs > 0 || slave.inflationType === InflationLiquid.APHRO) {
				r.push(`春药催发的性欲需求，以及持续不断的挫败感`);
				if (slave.fuckdoll !== 0 || slave.fetish === Fetish.MINDBROKEN) {
					r.push(`<span class="health dec">对${his}的身体造成相当大的压力。</span>`);
					healthDamage(slave, decay);
				} else {
					r.push(`让 ${him} 因情欲而发狂。${He} <span class="devotion dec">责怪你</span>如此<span class="trust dec">残忍</span>。`);
					slave.devotion -= decay;
					slave.trust -= decay;
				}
			} else if (slave.need > App.EndWeek.saVars.needCapPerSlave[slave.ID] * 0.75 && slave.energy >= 70) {
				r.push(`强烈的性欲要求，以及持续的挫败感`);
				if (slave.fuckdoll !== 0 || slave.fetish === Fetish.MINDBROKEN) {
					r.push(`<span class="health dec">对${his}的身体造成相当大的压力。</span>`);
					healthDamage(slave, decay);
				} else {
					r.push(`让 ${him} 因情欲而发狂。${He} <span class="devotion dec">责怪你</span>如此<span class="trust dec">残忍</span>。`);
					slave.devotion -= decay;
					slave.trust -= decay;
				}
				r.push(`无法获得${he}所需的释放，${his} <span class="libido dec">失控的性欲已受损。</span>`);
				slave.energy -= decay;
			} else {
				r.push(`健康的性欲需求，以及<span class="libido dec">不断累积的挫败感正在消磨${his}的性欲。</span>`);
				slave.energy -= decay;
			}
			slave.lusty++;
		} else {
			slave.lusty = 0;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function healthEffects(slave) {
		if (slave.health.condition > 90) {
			if (slave.lusty === 0) {
				if (slave.energy <= 70) {
					r.push(`${His} 出色的健康状况会<span class="libido inc">缓慢提升性欲。</span>`);
					slave.energy += 1;
				}
			}
			if (slave.face > 80) {
				if (slave.face < 100) {
					if (slave.trust > 95) {
						r.push(`${He} 如此健康且信任他人，以至于每次 ${he} 睡觉时，<span class="change positive">${his}脸上细小的瑕疵似乎都被抚平了</span>。`);
						r.push(faceIncrease(slave, 5));
					}
				}
			}

			if (V.seeAge === 1) {
				if (slave.visualAge > 20 && slave.physicalAge > 20) {
					if (slave.trust > 95 && slave.devotion > 95) {
						if (slave.ageAdjust === 40) {
							r.push(`${He} 在你手下过着幸福、健康且充满信任的生活已经太久，你发誓 <span class="change positive">${he} 看起来比 ${girl} ${his} 年龄应有的样子还年轻一点</span>。`);
							slave.visualAge--;
							slave.ageAdjust = 0;
						} else if (random(1, 100) > 60) {
							slave.ageAdjust++;
						}
					}
				}
			}
		} else if (slave.health.condition > 60) {
			if (slave.lusty === 0) {
				if (slave.energy <= 50) {
					r.push(`${His}良好的健康状况会<span class="libido inc">缓慢提升性欲。</span>`);
					slave.energy += 1;
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function ageEffects(slave) {
		if (slave.geneMods.immortality !== 1) {
			if (slave.physicalAge >= 30) {
				if (slave.physicalAge >= 70) {
					if (slave.health.condition >= -90) {
						if (slave.curatives === 0 && slave.inflationType !== InflationLiquid.CURATIVE) {
							if (slave.physicalAge - 30 > random(1, 100)) {
								r.push(`随着${his}年事已高，健康并发症日益增多。本周它<span class="health dec">追上了${him}</span>。`);
								healthDamage(slave, 10);
							}
						}
					}
				} else {
					if (slave.health.condition > 20) {
						if (slave.curatives === 0 && slave.inflationType !== InflationLiquid.CURATIVE) {
							if (slave.physicalAge - 30 > random(1, 100)) {
								r.push(`${his} 极佳健康的光彩稍微黯淡了一些。看起来 ${his} <span class="health dec">年龄</span> 可能正在影响 ${him}。`);
								healthDamage(slave, 10);
							}
						}
					}
				}
				if (slave.trust < random(1, 100) && slave.geneticQuirks.neoteny !== 2) {
					if (slave.health.condition < random(1, 100)) {
						if (slave.physicalAge - 30 > random(1, 100)) {
							r.push(`${His}的脸看起来比上周<span class="change negative">只是稍微老了一点</span>。${He}可不会变得更年轻。`);
							slave.face -= 2;
						}
					}
				}
			}
			if (V.seeAge === 1) {
				if (slave.visualAge > 15 && slave.physicalAge > 15 && slave.geneticQuirks.neoteny !== 2) {
					if (slave.trust < -20 && slave.devotion < -20) {
						if (slave.ageAdjust === -40) {
							r.push(`${He} 在你脚下过着悲惨的生活已经太久，你发誓 <span class="change negative">${he} 看起来比 ${girl} ${his} 应有的年龄要显老一些</span>。`);
							slave.visualAge++;
							slave.ageAdjust = 0;
						} else if (random(1, 100) > 40) {
							slave.ageAdjust--;
						}
					}
				}
			}
		} else {
			if (slave.physicalAge > 26 || slave.visualAge > 26) {
				r.push(`让${him}不会变老的基因改造也在稳步逆转衰老的痕迹，使${him} <span class="change positive">看起来年轻了一点。</span>`);
			}
			if (slave.physicalAge > 26) {
				slave.physicalAge--;
			}
			if (slave.visualAge > 26) {
				slave.visualAge--;
			}
		}
		if (slave.geneticQuirks.progeria === 2 && slave.birthWeek > 2) {
			if (((slave.birthWeek - 2) % 5) === 0) { // progeria should increase age on every fifth week but not zeroth week as the birthday age up has already handled that.
				if (V.geneticMappingUpgrade >= 1 || (slave.physicalAge >= slave.actualAge + 20 && slave.tankBaby === 0)) {
					if (V.geneticMappingUpgrade > 0) {
						r.push(`${His}的早衰症发作，<span class="change negative">残忍地将${him}推向早逝的坟墓。</span>`);
					} else {
						r.push(`令人担忧的是，${he} <span class="change negative">本周看起来比上周更显老</span>。`);
					}
				} else {
					r.push(`奇怪的是，${he} <span class="change negative">这周似乎比上周老了一点</span>。`);
				}
				slave.physicalAge++;
				slave.visualAge++;
				if (slave.ovaryAge >= 0) { // immortal ovaries counteract progeria's effect on ovaryAge
					slave.ovaryAge += 5; // Since we are using .physicalAge, we need to manipulate things to prevent the possibility of pregnancy.
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function NCSEffects(slave) {
		// NCS youthening and shrinkage of giant organs and regular shrinking for regular organs happening when not youthening
		let countNCS = 0;
		let youthening = 0;
		const youtheningLevel = Math.round(Math.clamp(((slave.physicalAge - 8) / 4) + .25, 0, 10));
		/*
		**	To prevent the NCS from firing on every attribute in one year, this variable counts the
		**	number of NCS affects that fire. Most affects will only trigger if one or two other
		**	have already fired, but won't fire beyond. There are two exceptions to that, first,
		**	massively oversized growth assets, which will fire always, e.g. boobs > 5000, dick > 10,
		**	etc. Second, Body structure, hips/shoulders may fire any time, (decreasing random).
		**
		**	Youthening (visual age year number reduction)
		**	Happens on a sliding scale, the older a slave is, the faster the de-aging goes.
		**	Consequently, it goes slower as the visual age approaches an 8 year old loli/shota body.
		**	Age 45+=> auto age reduction 1 year per 1 week.
		**	Age 41-44=> age reduction 1 year per 2 weeks.
		**	Age 37-40=> age reduction 1 year per 3 weeks.
		**	Age 33-36=> age reduction 1 year per 4 weeks.
		**	Age 29-32=> age reduction 1 year per 5 weeks.
		**	Age 25-28=> age reduction 1 year per 6 weeks.
		**	Age 21-24=> age reduction 1 year per 7 weeks.
		**	Age 17-20=> age reduction 1 year per 8 weeks.
		**	Age 13-16=> age reduction 1 year per 9 weeks.
		**	Age 9-12=> slowest age reduction 1 year per 10 weeks.
		**
		**	To track this, the slave.NCSyouthening field counts the *charge* of youthening the slave
		**	currently has, and if it's over the youthening requirements, the slave will become younger.
		**
		**	Additionally while years fly off quickly in the beginning for older slaves, and oversized body parts
		**	shrink away, other secondary characteristics slowly but surely drop off, but based on the above
		**	*charge* of youthening.
		**
		**	Note that with this system a 45 year old slave given NCS would be indistinguishable from an 8 year
		**	old in a little over 4 years time.
		*/
		slave.NCSyouthening++;
		if (slave.visualAge > 8 && slave.NCSyouthening >= (11 - youtheningLevel)) {
			// NCS: youthening fires!
			if (V.seeAge === 1) {
				r.push(`${He} 一直生活在……的影响之下 ${his} <span class="ncs">NCS</span> 已有一段时间，累积的效果使 <span class="change positive">${him} look younger again.</span>`);
			}
			slave.visualAge--;
			countNCS++;
			youthening++;
		}
		/*
		**	height always fires if over 176 cm,
		**	also fires if the slave is tall for their visual age
		**	also if they are in * NCSyouthening 3-5 (reverse teen years) and
		**	over 126 cm
		**	or over height (30% chance)
		*/
		const nonsurgicalHeight = slave.height - 10 * slave.heightImplant;
		const heightDelta = nonsurgicalHeight - slave.natural.height;
		let shrinkage;
		if ((nonsurgicalHeight > 176) || (heightDelta > 5) || ((slave.NCSyouthening >= 6) && ((nonsurgicalHeight > 126) || (heightDelta > 0)) && (random(1, 100) < 30))) {
			if (heightDelta > 15) {
				shrinkage = 5;
			} else if (heightDelta > 5) {
				shrinkage = 4;
			} else if (heightDelta > -5) {
				shrinkage = 3;
			} else if (heightDelta > -15) {
				shrinkage = 2;
			} else {
				shrinkage = 1;
			}
			r.push(`${His} <span class="ncs">NCS</span> is actively <span class="ncs">reducing ${his} stature, leaving ${him} shorter.</span>`);
			slave.height -= shrinkage;
			countNCS++;
		}
		/*
		**	Boobs, nipples and areolae.
		**	Boobs always fires for over 5000 cc,
		**	nipples/areolae shrinkage will fire for boobs under 5000,
		**	where nipples are tiny/cute at 30% chance.
		**	anything over 300 will fire if
		**	the slave's accumulated youthening is 6 or higher,
		**	or by a 50% chance.
		*/
		/** @type {FC.NippleShape} */
		let nipplesString;
		if ((boobSize >= 5000) && (random(1, 100) < 90) && gigantomastiaMod < 3) {
			r.push(`${His} <span class="ncs">NCS</span> 已经<span class="change negative">使 ${his} 丰满的乳房变小了。</span>`);
			slave.boobs -= Math.round(boobSize * .11);
			countNCS++;
		} else if ((boobSize <= 5000) && (![NippleShape.CUTE, NippleShape.FUCKABLE, NippleShape.TINY, NippleShape.FLAT].includes(slave.nipples)) && (random(1, 100) < 30)) {
			if (slave.nipples === NippleShape.INVERTED) {
				nipplesString = NippleShape.PARTIAL;
			} else if (slave.nipples === NippleShape.PARTIAL) {
				nipplesString = NippleShape.PUFFY;
			} else {
				nipplesString = either(NippleShape.CUTE, NippleShape.TINY);
			}
			r.push(`${His} <span class="ncs">NCS</span> has <span class="change positive">made ${his} nipples ${nipplesString}.</span>`);
			slave.nipples = nipplesString;
			if (slave.areolae > 1) {
				r.push(`${His}的乳晕也缩小至更正常的`);
				if (slave.areolaeShape !== "circle") {
					r.push(`尺寸，包括它们独特的${slave.areolaeShape}形状。`);
				} else {
					r.push(`size.`);
				}
				slave.areolae = 1;
				countNCS++;
			}
		} else if ((boobSize >= 300) && ((slave.NCSyouthening >= 6) || (random(1, 100) < 50)) && gigantomastiaMod < 3) {
			r.push(`${His} <span class="orange">NCS</span> 已经<span class="change negative">使 ${his} 的胸部变小了。</span>`);
			slave.boobs -= Math.round(boobSize * .09);
			countNCS++;
		}
		/*
		**	Hips and Shoulders reshaping
		**	One or the other can happen per week as long as the hips and shoulders are bigger than the smallest
		**	level, though the chances get much more likely for the widest sizes.
		*/
		if (((slave.hips - Math.abs(slave.hipsImplant)) > -2) && (random(1, 100) < ((slave.hips + 3) * 18))) {
			r.push(`${His} <span class="ncs">NCS</span> 忙着<span class="change negative">缩小 ${his} 的尺寸`);
			if (slave.hips >= 2) {
				r.push(`freakish`);
			} else if (slave.hips >= 0) {
				r.push(`wide`);
			} else if (slave.hips >= -2) {
				r.push(`already narrow`);
			}
			r.push(`hips.</span>`);
			slave.hips -= 1;
			countNCS++;
		} else if (((slave.shoulders - Math.abs(slave.shouldersImplant)) > -2) && (random(1, 100) < ((slave.shoulders + 3) * 18))) {
			r.push(`${His} <span class="ncs">NCS</span> 已施用并<span class="change negative">减小了${his}的尺寸`);
			if (slave.shoulders >= 2) {
				r.push(`domineering`);
			} else if (slave.shoulders >= -2 && slave.shoulders < 0) {
				r.push(`already narrow`);
			}
			r.push(`肩头卸下。</span>`);
			slave.shoulders -= 1;
			countNCS++;
		}
		/*
		**	Dick and clit shrinkage
		**	Massive 10+ Dicks or 5+ Clits always fire, and at double power.
		**	Below that by chance, (reducing chances by current size). In general clits shrink faster.
		*/
		if (slave.dick >= 10) {
			r.push(`${His} <span class="ncs">NCS</span> 正在积极<span class="change negative">缩小${his}巨大阴茎的尺寸。</span>`);
			slave.dick -= 2;
			countNCS++;
		} else if (slave.clit >= 5) {
			r.push(`${His} <span class="ncs">NCS</span> 已<span class="change negative">缩小了${his}巨大阴蒂阴茎的尺寸。</span>`);
			slave.clit -= 2;
			countNCS++;
		} else if ((countNCS < 3) && (slave.dick > 2) && (random(1, 100) < ((slave.dick + 1) * 9))) {
			r.push(`${His} <span class="ncs">NCS</span> 正在积极<span class="change negative">缩小${his}阴茎的尺寸。</span>`);
			slave.dick -= 1;
			countNCS++;
		} else if ((countNCS < 3) && (slave.clit >= 1) && (random(1, 100) < ((slave.clit + 2) * 16))) {
			r.push(`${His} <span class="ncs">NCS</span> 已经<span class="change negative">缩小了${his}阴蒂的尺寸。</span>`);
			slave.clit -= 1;
			countNCS++;
		}
		/*
		**	Balls.
		**	Massive testicles (10+) drop by 2 levels,
		**	Others decrease by chance based on current size.
		*/
		if (slave.balls >= 10) {
			r.push(`${His} <span class="ncs">NCS</span> 正忙着<span class="change negative">缩小${his}巨大睾丸的尺寸。</span>`);
			slave.balls -= 2;
			countNCS++;
		} else if ((countNCS < 3) && (slave.balls > 2) && (random(1, 100) < ((slave.balls + 1) * 8))) {
			r.push(`${His} <span class="ncs">NCS</span> 正忙着<span class="change negative">缩小${his}睾丸的尺寸。</span>`);
			slave.balls -= 1;
			countNCS++;
		}
		/*
		**	Butt.
		**	Tremendous butts burn of by 2 points.
		**	Regular butts based on chances, decrease as the size does.
		*/
		if (buttSize >= 10) {
			r.push(`${His} <span class="ncs">NCS</span> 动手并<span class="change negative">缩小了${his}球状臀部的尺寸。</span>`);
			slave.butt -= 2;
			countNCS++;
		} else if ((countNCS < 3) && (buttSize >= 1) && (random(1, 100) < (slave.butt * 9))) {
			r.push(`${His} <span class="ncs">NCS</span> 生效，<span class="change negative">使${his}的臀部尺寸缩小。</span>`);
			slave.butt -= 1;
			countNCS++;
		}
		/*
		**	Scrotum and Labia
		**	One or the other can fire per week.
		**	Pendulous ballsacks or sagging labia will always fire.
		**	Otherwise by reducing chance based on current sizes, but labia are a little more likely.
		*/
		if (slave.geneMods.rapidCellGrowth !== 1) {
			if (slave.scrotum >= 5) {
				r.push(`${His} <span class="ncs">NCS</span> 生效，<span class="change negative">使${his}下垂的阴囊尺寸缩小。</span>`);
				slave.scrotum -= 2;
				countNCS++;
			} else if (slave.labia >= 5) {
				r.push(`${His} <span class="ncs">NCS</span> 生效，<span class="change negative">使${his}松弛的阴唇尺寸缩小。</span>`);
				slave.labia -= 2;
				countNCS++;
			} else if ((countNCS < 3) && (slave.labia >= 1) && (random(1, 100) < (slave.labia * 11))) {
				r.push(`${His} <span class="ncs">NCS</span> 生效，<span class="change negative">使${his}的阴唇尺寸缩小。</span>`);
				slave.labia -= 1;
				countNCS++;
			} else if ((countNCS < 3) && (slave.scrotum > 1) && (random(1, 100) < (slave.scrotum * 8.5))) {
				r.push(`${His} <span class="ncs">NCS</span> 开始起效，<span class="change negative">缩小了${his}阴囊的尺寸。</span>`);
				slave.scrotum -= 1;
				countNCS++;
			}
		}
		/*
		**	Voice.
		**	Small chance for any non-childlike voice.
		*/
		if ((countNCS < 3) && (slave.voice < 3) && slave.voice !== 0 && (random(1, 100) > (slave.voice * 15))) {
			r.push(`${His} <span class="ncs">NCS</span> <span class="change positive">提高了${his}的音调，${he}现在听起来更`);
			if (slave.voice === 1) {
				r.push(`feminine.</span>`);
			} else {
				r.push(`childlike.</span>`);
			}
			slave.voice += 1;
			countNCS++;
		}
		/*
		**	Pussy/Ass-Pussy rejuvenation.
		**	10% chance of either one rejuvenating per week. (The Child Whore's delight!)
		*/
		if (slave.geneMods.rapidCellGrowth !== 1) {
			if ((countNCS < 2) && (slave.vagina > 1) && (random(1, 100) < (slave.vagina * 10))) {
				r.push(`${His} <span class="ncs">NCS</span> manages to <span class="change positive">reverse the stretching in ${his} vagina, ${his} 阴户现在看起来更幼态了。</span>`);
				slave.vagina -= 1;
				countNCS++; // These are in case anything is ever added after.
			} else if ((countNCS < 2) && (slave.anus > 1) && (random(1, 100) < (slave.anus * 10))) {
				r.push(`${His} <span class="ncs">NCS</span> effectively <span class="change positive">reverses the stretching in ${his} anus, ${his} 屁眼-阴户现在看起来更幼态了。</span>`);
				slave.anus -= 1;
				countNCS++;
			}
		}
		/*
		**	reset youthening for those that just got younger (see age above) or for already lolified slaves.
		*/
		if (youthening > 0 || slave.NCSyouthening > 9) {
			slave.NCSyouthening = 0;
		}
	}

	/**
	 * @param {FC.ReportSlave} slave
	 *
	 */
	function geneticQuirkEffects(slave) {
		/* progeria and neoteny triggers */
		if (slave.geneticQuirks.neoteny === 3 && slave.physicalAge >= 12) {
			slave.geneticQuirks.neoteny = 2;
		}
		if (slave.geneticQuirks.progeria === 3 && slave.physicalAge >= 3) {
			slave.geneticQuirks.progeria = 2;
		}
		/* macromastia random trigger + growth */
		if (slave.geneticQuirks.gigantomastia === 3 && random(70 - slave.physicalAge, 300) < slave.hormoneBalance) {
			slave.geneticQuirks.gigantomastia = 2;
		}
		if (slave.geneticQuirks.macromastia === 3 && random(70 - slave.physicalAge, 300) < slave.hormoneBalance) {
			slave.geneticQuirks.macromastia = 2;
		}
		if (slave.geneticQuirks.macromastia === 2 && slave.geneticQuirks.gigantomastia === 2) {
			if (boobSize < 100000 && slave.weight >= -95) {
				if (V.geneticMappingUpgrade > 0) {
					r.push(`${His} <span class="change positive">breasts expand</span> due to ${his} abnormal strain of gigantomastia.`);
				} else {
					r.push(`${His} <span class="change positive">breasts are undeniably larger</span> 比起上周，不过确切原因仍是个谜。`);
				}
				slave.boobs += 30;
			}
		} else if (slave.geneticQuirks.gigantomastia === 2) {
			if (boobSize < 25000 && slave.weight >= -95) {
				if (V.geneticMappingUpgrade > 0) {
					r.push(`${His} <span class="change positive">breasts expand</span> due to ${his} gigantomastia.`);
				} else {
					r.push(`You suspect that ${his} <span class="change positive">breasts have grown slightly</span> since last week, but you cannot account for why.`);
				}
				slave.boobs += 20;
			}
		} else if (slave.geneticQuirks.macromastia === 2) {
			if (boobSize < 5000 && slave.weight >= -95) {
				if (V.geneticMappingUpgrade > 0) {
					r.push(`${His} <span class="change positive">breasts expand</span> due to ${his} macromastia.`);
				}
				slave.boobs += 10;
			}
		}
		if (slave.geneticQuirks.galactorrhea === 2 && slave.inappropriateLactation === 1) {
			if (V.geneticMappingUpgrade > 0) {
				r.push(`${His} galactorrhea has caused ${him} to <span class="change positive">begin lactating.</span>`);
			} else {
				r.push(`${He} appears to have <span class="change positive">spontaneously begun lactating</span> for some reason or another.`);
			}
			slave.lactation = 1;
			slave.lactationDuration = 2;
		}
		if (slave.geneticQuirks.rearLipedema === 2 && slave.butt < 20 && slave.weight >= -95) {
			if (V.geneticMappingUpgrade > 0) {
				r.push(`${His} body <span class="change positive">continues to lay fat on ${his} rear</span> due to ${his} lipedema.`);
			}
			slave.butt += .1;
		}

		if (slave.geneticQuirks.uterineHypersensitivity === 2) {
			if (slave.vaginaLube < 2 && slave.vagina !== -1 && slave.preg >= slave.pregData.normalBirth * .75) {
				if (V.geneticMappingUpgrade > 0) {
					r.push(`${His} vagina begins to <span class="change positive">produce more sexual fluids</span> as the stimulation to ${his} 高度敏感的子宫接近高潮。`);
				} else {
					r.push(`${His} vagina oddly begins to <span class="change positive">produce more sexual fluids</span> in apparent preparation to ${his} upcoming birth.`);
				}
				slave.vaginaLube += 1;
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function boobsEffects(slave) {
		/* LACTATION EFFECTS */
		if (slave.lactation > 1) {
			if (slave.geneMods.NCS === 1) {
				// Power struggle for sure
				if (slave.boobs < 500) {
					r.push(`The powerful lactation drugs ${he}'s implanted with <span class="change positive">slowly swell ${his} petite breasts.</span>`);
					slave.boobs += 10;
				}
			} else if (slave.boobs < 800) {
				r.push(`The powerful lactation drugs ${he}'s implanted with <span class="change positive">rapidly swell ${his} small breasts.</span>`);
				slave.boobs += 100;
			} else if (slave.boobs < 1600) {
				r.push(`The powerful lactation drugs ${he}'s implanted with <span class="change positive">slowly swell ${his} big breasts.</span>`);
				slave.boobs += 50;
			} else if (slave.boobs < 3000 * gigantomastiaMod) {
				r.push(`The powerful lactation drugs ${he}'s implanted with <span class="change positive">gradually swell ${his} enormous breasts.</span>`);
				slave.boobs += 25;
			}
			slave.lactationDuration = 2;
		}
		if (slave.lactation === 1) {
			if (slave.boobsMilk > 0) {
				/*
				r.push(`Without release, ${his} breasts have become <span class="change positive">`);
				if (slave.lactationAdaptation > 50) {
					r.push(`massively`);
				}
				r.push(`engorged</span> with pent-up milk.`);
				*/
				/* I don't know where to put this since it happens at the tail end of endWeek now */
				const milkToFleshRatio = slave.boobsMilk / App.Medicine.fleshSize(slave, 'boobs');
				if (milkToFleshRatio > 2) {
					r.push(`乳房膨胀到即将爆裂的程度对<span class="health dec">来说是极其痛苦的。</span>像这样度过一周是难以忍受的，`);
					healthDamage(slave, 20);
				} else if (milkToFleshRatio > .5) {
					r.push(`乳房因充满乳汁而肿胀得每次动作都疼痛，这真是<span class="health dec">非常不舒服。</span>像这样度过一周只会让情况更糟，`);
					healthDamage(slave, 5);
				} else {
					r.push(`${He}整周都伴随着乳房渴望释放的疼痛，`);
				}
			}
			if (slave.lactationDuration === 0) {
				if (S.Wardeness && slave.assignment === Job.CELLBLOCK && ([SexualFlaw.MALICIOUS, SexualFlaw.ABUSIVE, SexualFlaw.BREASTEXP].includes(S.Wardeness.sexualFlaw))) {
					slave.boobs -= slave.boobsMilk;
					slave.boobsMilk = 0;
					slave.lactationDuration = 2;
				} else if (slave.drugs === Drug.FERTILITY || slave.drugs === Drug.SUPERFERTILITY) {
					if (slave.boobsMilk > 0) {
						r.push(`而且，由于 ${he} 正在服用催乳药物，却没有被挤奶，所以 ${he} 最终无法再忍住乳汁的流出，释放出 ${his} 的乳汁供应。`);
					} else {
						r.push(`并且，由于 ${he} 正在服用催乳药物， ${he} 最终无法再忍耐乳汁的流出，释放出 ${his} 的乳汁供应。`);
					}
					if (slave.fetish === Fetish.BOOBS) {
						r.push(`在 <span class="devotion inc"> 肉体高潮中。</span>`);
						slave.devotion += 2;
					} else if (slave.fetish === Fetish.HUMILIATION) {
						r.push(`在一场 <span class="devotion inc">屈辱却又令人达到高潮的展示中。</span>`);
						slave.devotion += 2;
					} else if (slave.devotion > 50) {
						r.push(`以一种令人发笑的淫荡姿态展示。`);
					} else if (slave.devotion >= -20) {
						r.push(`以 <span class="devotion inc">羞辱性的方式展示。</span>`);
						slave.devotion++;
					} else {
						r.push(`以 <span class="trust dec">可耻的方式展示。</span>`);
						slave.trust--;
					}
					slave.boobsMilk = Math.round(slave.boobsMilk / 2);
					slave.boobs -= slave.boobsMilk;
					slave.lactationDuration = 1;
				} else if (slave.geneticQuirks.galactorrhea === 2 && random(1, 100) <= slave.lactationAdaptation) {
					r.push(`而${he}最终失去控制，释放出${his}的乳汁`);
					if (slave.fetish === Fetish.BOOBS) {
						r.push(`在 <span class="devotion inc"> 肉体高潮中。</span>`);
						slave.devotion += 1;
					} else if (slave.fetish === Fetish.HUMILIATION) {
						r.push(`在一场 <span class="devotion inc">屈辱却又令人达到高潮的展示中。</span>`);
						slave.devotion += 1;
					} else if (slave.devotion > 50) {
						r.push(`以一种令人发笑的淫荡姿态展示。`);
					} else if (slave.devotion >= -20) {
						r.push(`以 <span class="devotion dec">令人不安的方式展示。</span>`);
						slave.devotion--;
					} else {
						r.push(`以 <span class="trust dec">可耻的方式展示。</span>`);
						slave.trust--;
					}
					if (V.geneticMappingUpgrade > 0) {
						r.push(`${His} 溢乳症不肯让${his}的泌乳停止，尽管没有需求，仍维持${his}的分泌量。`);
					}
					slave.boobsMilk = Math.round(slave.boobsMilk / 2);
					slave.boobs -= slave.boobsMilk;
					slave.lactationDuration = 1;
				} else {
					if (slave.boobsMilk > 0) {
						r.push(`但如果没有定期使用， ${his} 的乳汁最终 <span class="change negative"> 干涸 </span>， ${he} 可以被吸干而无需鼓励它。`);
					} else {
						r.push(`没有定期使用，${his} 的泌乳自然会 <span class="change negative">结束。</span>`);
					}
					slave.boobs -= slave.boobsMilk;
					slave.boobsMilk = 0;
					slave.lactation = 0;
				}
			}
		}
		if (slave.lactation > 0 && slave.geneMods.livestock === 1 && slave.lactationAdaptation < 200) {
			slave.lactationAdaptation = Math.min(slave.lactationAdaptation + 4, 200);
		}
		if (slave.breastMesh !== 1) {
			if (slave.boobs - (slave.muscles * 30) > 5000 && slave.boobs <= 8000 && slave.boobsImplant / slave.boobs < .50) { // Check now requires breasts to be less than half implant to sag.
				if (slave.physicalAge < random(10, 200)) {
					if (slave.boobShape === BreastShape.PERKY) {
						r.push(`${His} <span class="change negative">乳房在自身巨大的重量下失去了弹性</span>。它们的乳头现在向前指向，而${his}乳房则更沉重地压在下方的胸膛上。`);
						slave.boobShape = BreastShape.TORPEDO;
					} else if (slave.boobShape !== BreastShape.SAGGY) {
						r.push(`${His} <span class="change negative">乳房在自身巨大的重量下变得</span>下垂。乳头现在朝下，${his}的胸部随着${his}每一次动作而垂坠晃动。`);
						slave.boobShape = BreastShape.SAGGY;
					}
				}
			} else if (slave.boobsImplant / slave.boobs >= .90 && slave.boobs > 2000 && ![BreastShape.SAGGY, BreastShape.DOWNWARD, BreastShape.SPHERICAL].includes(slave.boobShape) && random(1, 100) > 70) {
				r.push(`${His} <span class="change negative">乳房在${his}巨大植入物的压迫下变得坚挺圆润</span>。随着${his}双乳开始从${his}胸口坠离，乳头如今朝前，甚至略微向下偏侧。`);
				slave.boobShape = BreastShape.SPHERICAL;
			}
		}
		// Oversized breast shrinkage
		let triggerSize;
		if (V.oversizedBoobShrinkage === 2) {
			triggerSize = 50000;
		} else if (V.oversizedBoobShrinkage === 1) {
			if (slave.physicalAge <= 3) {
				triggerSize = (gigantomastiaMod >= 2 ? 25000 : 7000);
			} else if (slave.physicalAge <= 12) {
				triggerSize = (gigantomastiaMod >= 2 ? 25000 : 15000);
			} else {
				triggerSize = 30000;
			}
		} else {
			triggerSize = slave.natural.boobs * 20;
			// A well-developed cow should have udders
			triggerSize += slave.lactationAdaptation * (slave.lactation > 0 ? 20 : 10);
			if (slave.physicalAge <= 6) {
				triggerSize *= (gigantomastiaMod >= 2 ? .5 : .25);
			} else if (slave.physicalAge <= 12) {
				triggerSize *= (gigantomastiaMod >= 2 ? .75 : .5);
			}
			// Give fat girls a little extra leeway
			triggerSize += slave.weight * 2;
			triggerSize = Math.trunc(triggerSize / 10) * 10;
		}
		triggerSize = Math.max(triggerSize, 300);
		if (boobSize > triggerSize) {
			if (slave.assignment !== Job.DAIRY || V.dairyRestraintsSetting < 2 || V.arcologies[0].FSAssetExpansionistResearch === 0) {
				if (![Drug.GROWBREAST, Drug.INTENSIVEBREAST, Drug.HYPERBREAST].includes(slave.drugs) && V.arcologies[0].FSAssetExpansionistResearch === 0) {
					if (slave.bellyPreg < 300000 && slave.hormoneBalance < 300 && gigantomastiaMod < 3) {
						if (boobSize < triggerSize * 2) {
							r.push(`${His}的乳房比${his}的身体在没有工业干预的情况下所能承受的要大得多，它们<span class="change negative">自然会失去质量。</span>`);
							slave.boobs -= 25;
						} else {
							r.push(`${His} 的乳房远远超出了 ${his} 身体在没有工业干预下所能承受的范围，而且它们 <span class="change negative"> 自然地失去质量。</span>`);
							slave.boobs -= 50 / Math.floor(gigantomastiaMod);
						}
						if (slave.geneMods.NCS === 1 && random(1, 100) > 50 * gigantomastiaMod) {
							r.push(`这一效果被${his} <span class="ncs">NCS.</span>极大地放大了。`);
							slave.boobs -= Math.round(boobSize * .1);
						}
					}
				}
			}
		}
		// boobs size nipple effects
		if (slave.nipples === NippleShape.FUCKABLE && (slave.boobs - slave.boobsImplant < 500)) {
			r.push(`由于缺乏必要的组织来支撑它们，${his}的可交乳头会突出并保持突出。它们已经<span class="change negative">退化成巨大的状态。</span>`);
			slave.nipples = NippleShape.HUGE;
		} else if (slave.nipples === NippleShape.FLAT && (slave.boobsImplant / slave.boobs < 0.75)) {
			r.push(`由于植入物不再拉伸${his}的乳房，${his}的乳头恢复了更正常的形状。现在它们<span class="change positive">突出得非常大。</span>`);
			slave.nipples = NippleShape.HUGE;
		} else if (slave.boobShape === BreastShape.SPHERICAL && slave.nipples !== NippleShape.FLAT && slave.lactation === 0 && slave.piercing.nipple.weight === 0) { // Lactation and piercings discourage flattening and convert flat nipples to huge ones.
			r.push(`由于${his}乳房的皮肤被${his}植入物撑得如此之薄，${his}乳头很快也被<span class="change negative">拉平</span>，这再自然不过。`);
			slave.nipples = NippleShape.FLAT;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function bellyEffects(slave) {
		if (slave.pregAdaptation > 40 && (slave.belly < 5000 && slave.preg < 1 && slave.pregWeek === 0) && slave.geneticQuirks.uterineHypersensitivity !== 2 && slave.geneMods.livestock !== 1 && slave.geneMods.progenitor !== 1) {
			if (slave.pregAdaptation > 1001) { // TODO: Compact, or expand useless branches below
				slave.pregAdaptation--;
			} else if (slave.pregAdaptation >= 751 && slave.pregAdaptation < 1000) {
				slave.pregAdaptation--;
			} else if (slave.pregAdaptation >= 501 && slave.pregAdaptation < 750) {
				slave.pregAdaptation--;
			} else if (slave.pregAdaptation >= 251 && slave.pregAdaptation < 500) {
				slave.pregAdaptation--;
			} else if (slave.pregAdaptation >= 101 && slave.pregAdaptation < 250) {
				slave.pregAdaptation--;
			} else if (slave.pregAdaptation >= 51 && slave.pregAdaptation < 100) {
				slave.pregAdaptation--;
			}
		}
		if (slave.cervixImplant >= 1) {
			if (slave.bellyImplant >= 800000 || (slave.bellyImplant > 130000 && V.arcologies[0].FSTransformationFetishistResearch !== 1)) {
				r.push(`${His}宫颈植入物检测到${slave.slaveName}腹部的填充物容量已达到${His}植入物的阈值，并在这一周内数次<span class="change negative">开启回流</span>。`);
				if (V.arcologies[0].FSTransformationFetishistResearch !== 1) {
					slave.bellyImplant = 120000;
				} else {
					slave.bellyImplant = 750000;
				}
			}
			if (slave.cervixImplantTubing) {
				if (slave.boobsImplantType === "hyper fillable" && slave.boobsImplant >= 50500) {
					r.push(`${His} 宫颈植入物检测到 ${his} 乳房植入物已超出容量，且 <span class="change negative"> 在一周内多次泵出填充物 </span> 以维持其完整性。`);
					slave.boobsImplant -= 1000;
					slave.boobs -= 1000;
				} else if (slave.boobsImplantType === "advanced fillable" && slave.boobsImplant >= 10500) {
					r.push(`${His}的子宫颈植入物检测到${his}的乳房植入物有破裂的风险，因此<span class="change negative">每周会多次将填充物抽出</span>，以减轻压力。`);
					slave.boobsImplant -= 1000;
					slave.boobs -= 1000;
				} else if (slave.boobsImplantType === "fillable" && slave.boobsImplant >= 2050) {
					r.push(`${His}的子宫颈植入物检测到${his}的乳房植入物有破裂的风险，因此<span class="change negative">每周会多次将填充物抽出</span>，以减轻压力。`);
					slave.boobsImplant -= 100;
					slave.boobs -= 100;
				}
				// butt implants require conversion prior to application
			}
		}
		/*
		if (V.masterSuitePregnancySlaveLuxuries === 1 && slave.broodmother === 2 && (slave.assignment === Job.MASTERSUITE || slave.assignment === Job.CONCUBINE)) {
			if (slave.diet !== Diet.CALORIC) {
				if (slave.preg > slave.pregData.normalBirth / 2) {
					r.push(`妊娠发生器给${him}带来了沉重负担，因为${his}的身体<span class="health dec">自我消耗</span>以持续排卵并维持${his}许多正在发育的胎儿。`);
					healthDamage(slave, 5);
					if (slave.weight < -50) {
						healthDamage(slave, 10);
					}
					slave.chem += 2;
					if (slave.weight < -50) {
						r.push(`${He} 对 ${his} 枯萎的身体 <span class="devotion dec"> 深感担忧 </span>，并且 <span class="trust dec"> 害怕 </span> 接下来会发生什么。`);
						slave.devotion -= 20;
						slave.trust -= 20;
					} else {
						r.push(`${He} 对 ${his} 正在枯萎的身体 <span class="devotion dec"> 感到担忧 </span>，并且 <span class="trust dec"> 害怕 </span> ${his} 的未来。`);
						slave.devotion -= 5;
						slave.trust -= 5;
					}
					if (slave.physicalAge < 12) {
						r.push(`${His}非常年轻的身体被它摧毁了。`);
						if (random(20, 100) > slave.health.condition && slave.weight > -95) {
							r.push(`${He}<span class="health dec">瘦了。</span>`);
							slave.weight -= 5;
						}
						if (random(20, 100) > slave.health.condition && slave.muscles > -95) {
							r.push(`${He} <span class="health dec">流失了肌肉量。</span>`);
							slave.muscles -= 5;
						}
						if (random(20, 100) > slave.health.condition and slave.boobs > 0) {
							if (slave.weight <= -95) {
								r.push(`在没有其他来源的情况下，${his}的身体 <span class="health dec">迅速消耗了${his}的乳房。</span>`);
								slave.boobs -= 5000;
							} else {
								r.push(`${He} 丢失了 <span class="health dec"> 的乳腺组织。</span>`);
								slave.boobs -= 300;
							}
							Math.max(slave.boobs, 0);
						}
						if (random(20, 100) > slave.health.condition && slave.butt > 0) {
							if (slave.weight <= -95) {
								r.push(`由于没有其他可消耗的东西，${his}的身体<span class="health dec">迅速消耗${his}的臀部脂肪。</span>`);
								slave.butt -= 4;
							} else {
								r.push(`${He} <span class="health dec">失去了一些臀部脂肪。</span>`);
								slave.butt -= 3;
							}
							Math.max(slave.butt, 0);
						}
					} else if (slave.physicalAge < 18) {
						r.push(`${His} 年轻的身体因此遭受了极大的痛苦。`);
						if (random(10, 80) > slave.health.condition && slave.weight > -95) {
							r.push(`${He}<span class="health dec">瘦了。</span>`);
							slave.weight -= 5;
						}
						if (random(10, 80) > slave.health.condition && slave.muscles > -95) {
							r.push(`${He} <span class="health dec">流失了肌肉量。</span>`);
							slave.muscles -= 5;
						}
						if (random(10, 80) > slave.health.condition && slave.boobs > 0) {
							if (slave.weight <= -95) {
								r.push(`在没有其他来源的情况下，${his}的身体 <span class="health dec">迅速消耗了${his}的乳房。</span>`);
								slave.boobs -= 2000;
							} else {
								r.push(`${He} 丢失了 <span class="health dec"> 的乳腺组织。</span>`);
								slave.boobs -= 200;
							}
							Math.max(slave.boobs, 0);
						}
						if (random(10, 80) > slave.health.condition && slave.butt > 0) {
							if (slave.weight <= -95) {
								r.push(`由于没有其他可消耗的东西，${his}的身体<span class="health dec">迅速消耗${his}的臀部脂肪。</span>`);
								slave.butt -= 3;
							} else {
								r.push(`${He} <span class="health dec">失去了一些臀部脂肪。</span>`);
								slave.butt -= 2;
							}
							Math.max(slave.butt, 0);
						}
					} else if (slave.physicalAge > 32) {
						r.push(`${His} 成熟的身体应付得很好。`);
						if (random(10, 60) > slave.health.condition && slave.weight > -95) {
							r.push(`${He}<span class="health dec">瘦了。</span>`);
							slave.weight -= 5;
						}
						if (random(10, 60) > slave.health.condition && slave.muscles > -95) {
							r.push(`${He} <span class="health dec">流失了肌肉量。</span>`);
							slave.muscles -= 5;
						}
						if (random(10, 60) > slave.health.condition && slave.boobs > 0) {
							if (slave.weight <= -95) {
								r.push(`在没有其他来源的情况下，${his}的身体 <span class="health dec">迅速消耗了${his}的乳房。</span>`);
								slave.boobs -= 1000;
							} else {
								r.push(`${He} 丢失了 <span class="health dec"> 的乳腺组织。</span>`);
								slave.boobs -= 50;
							}
							Math.max(slave.boobs, 0);
						}
						if (random(10, 60) > slave.health.condition && slave.butt > 0) {
							if (slave.weight <= -95) {
								r.push(`由于没有其他可消耗的东西，${his}的身体<span class="health dec">迅速消耗${his}的臀部脂肪。</span>`);
								slave.butt -= 2;
							} else {
								r.push(`${He} <span class="health dec">失去了一些臀部脂肪。</span>`);
								slave.butt -= 1;
							}
							Math.max(slave.butt, 0);
						}
					} else {
						if (random(10, 80) > slave.health.condition && slave.weight > -95) {
							r.push(`${He}<span class="health dec">瘦了。</span>`);
							slave.weight -= 5;
						}
						if (random(10, 80) > slave.health.condition && slave.muscles > -95) {
							r.push(`${He} <span class="health dec">流失了肌肉量。</span>`);
							slave.muscles -= 5;
						}
						if (random(10, 80) > slave.health.condition && slave.boobs > 0) {
							if (slave.weight <= -95) {
								r.push(`在没有其他来源的情况下，${his}的身体 <span class="health dec">迅速消耗了${his}的乳房。</span>`);
								slave.boobs -= 1000;
							} else {
								r.push(`${He} 丢失了 <span class="health dec"> 的乳腺组织。</span>`);
								slave.boobs -= 100;
							}
							Math.max(slave.boobs, 0);
						}
						if (random(10, 80) > slave.health.condition && slave.butt > 0) {
							if (slave.weight <= -95) {
								r.push(`由于没有其他可消耗的东西，${his}的身体<span class="health dec">迅速消耗${his}的臀部脂肪。</span>`);
								slave.butt -= 2;
							} else {
								r.push(`${He} <span class="health dec">失去了一些臀部脂肪。</span>`);
								slave.butt -= 1;
							}
							Math.max(slave.butt, 0);
						}
					}
				}
				if (slave.preg > 30) {
					if (slave.fetish !== Fetish.MINDBROKEN && slave.fuckdoll === 0) {
						if (hasAnyArms(slave)) {
							if (slave.devotion < -20) {
								r.push(`当${he}不劳作或履行${his}职责时，可以看到${he}按压着${his}怪异的大肚子，拼命试图把这个装置从${his}的身体里弄出来。${He} <span class="trust dec"> 对 ${his} 的身体感到羞耻 </span>，并 <span class="devotion dec"> 憎恨你 </span>，因为你对 ${him} 做出了这种事。`);
								slave.devotion -= 20;
								slave.trust -= 20;
							} else if (slave.devotion <= 20) {
								r.push(`${He} runs ${his}`);
								if (hasBothArms(slave)) {
									r.push(`hands`);
								} else {
									r.push(`hand`);
								}
								r.push(`抚过${his}隆起的大肚子，感受着其中的生命仿佛要撑破${him}。${He} <span class="trust dec"> 对 ${his} 的身体感到厌恶 </span>，并 <span class="devotion dec"> 憎恨你 </span>，因为你对 ${him} 做出了这种事。`);
								slave.devotion -= 15;
								slave.trust -= 15;
							} else if (slave.devotion <= 95) {
								r.push(`${He} runs ${his}`);
								if (hasBothArms(slave)) {
									r.push(`hands`);
								} else {
									r.push(`hand`);
								}
								r.push(`抚摸着${his}隆起的小腹，感受着其中的生命日渐长大。${He}对${his}的身体感到<span class="trust dec">担忧</span>，并<span class="devotion dec">对${his}的处境感到不确定</span>。`);
								slave.devotion -= 10;
								slave.trust -= 10;
							}
						} else {
							if (slave.devotion < -20) {
								r.push(`当${he}不在分娩或履行${his}职责时，可以看到${he}拼命挣扎，试图把装置从${his}体内弄出来。${He}对${his}的身体感到<span class="trust dec">羞耻</span>，并<span class="devotion dec">憎恨你</span>，因为你对${him}做了这种事。`);
								slave.devotion -= 20;
								slave.trust -= 20;
							} else if (slave.devotion <= 20) {
								r.push(`${He}试图在${his}隆起的小腹下挪动身体，感觉里面的生命快要撑破${him}。${He}对${his}的身体感到<span class="trust dec">厌恶</span>，并<span class="devotion dec">憎恨你</span>，因为你对${him}做了这种事。`);
								slave.devotion -= 15;
								slave.trust -= 15;
							} else if (slave.devotion <= 95) {
								r.push(`${He}挺出${his}隆起的小腹，感受着里面的生命日渐长大。${He}对${his}的身体感到<span class="trust dec">担忧</span>，并<span class="devotion dec">对${his}的处境感到不确定</span>。`);
								slave.devotion -= 10;
								slave.trust -= 10;
							}
						}
						if (slave.counter.births > 100 && slave.devotion <= 20 && slave.trust <= 20) {
							r.push(`持续怀孕并生下上百个后代，已经对 ${slave.slaveName} 的精神造成了损耗。觉得 ${he} 不过是个生育工具，摧毁了 ${he} 曾有的任何希望。${slave.slaveName} 已经变得 <span class="mindbreak">彻底崩溃，</span> 使 ${him} 不过沦为一个装满婴儿的袋子。`);
							slave.fetish = Fetish.MINDBROKEN;
							slave.sexualFlaw = SexualFlaw.NONE;
							slave.behavioralFlaw = BehavioralFlaw.NONE;
						} else if (slave.weight <= -95 && slave.boobs < 100 && slave.butt < 1 && slave.muscles < -95) {
							r.push(`看着 ${his} 的身体为了 ${he} 所憎恨的怀孕而牺牲自己，对 ${slave.slaveName} 的精神造成了损耗。觉得 ${he} 不过是 ${his} 后代的宿主，摧毁了 ${he} 仅存的希望。${slave.slaveName} 已经变得 <span class="mindbreak">彻底崩溃。</span>`);
							slave.fetish = Fetish.MINDBROKEN;
							slave.sexualFlaw = SexualFlaw.NONE;
							slave.behavioralFlaw = BehavioralFlaw.NONE;
						}
					}
					if (slave.fetish === Fetish.MINDBROKEN && slave.weight <= -95 && slave.butt < 1 && slave.boobs < 100 && slave.muscles < -95 && ((slave.physicalAge < 18 && slave.counter.births > 50) || (slave.physicalAge <= 32 && slave.counter.births > 100) || (slave.physicalAge > 32 && slave.counter.births > 150))) {
						slave.counter.births += 50;
						slave.counter.birthsTotal += 50;
						V.birthsTotal += 50;
						slave.vagina = 10;
						WombFlush(slave);
						V.slaveDead = 2;
					}
				}
			} else {
				r.push(`${His} 的高热量、营养丰富的饮食让 ${his} 的身体能够承受其严苛的孕期，不过被塞满只会加剧 ${his} 腹腔内的压力。${He} <span class="devotion dec">怨恨</span> 不得不让 ${his} 的胃时刻被食物撑得鼓胀，但 <span class="trust inc">感激</span> 你为保持 ${him} 健康而付出的努力。`);
				slave.devotion -= 1;
				slave.trust += 2;
			}
		} else {
			r.push(`被允许在主卧套房的奢华环境中放松，使${his}的身体能够应对这要求苛刻的孕期。`);
		}
		*/
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function mobility(slave) {
		if (!canWalk(slave) || !canMove(slave)) {
			let mobility = 1;
			let hindrances = [];
			let likesImmobility = 0;
			if (!canMove(slave)) {
				mobility = 0;
				if (tooFatSlave(slave)) {
					hindrances.push("fat body");
				}
				if (slave.physicalAge <= 3) {
					if (slave.boobs > 25000 + (slave.muscles * 20)) {
						hindrances.push("tits");
					}
					if (slave.belly >= 150000) {
						hindrances.push("belly");
					}
					if (slave.balls >= 30 + (slave.muscles * 0.3)) {
						hindrances.push("balls");
					}
				} else if (slave.physicalAge <= 12) {
					if (slave.boobs > 100000 + (slave.muscles * 50)) {
						hindrances.push("tits");
					}
					if (slave.belly >= 300000) {
						hindrances.push("belly");
					}
					if (slave.balls >= 60 + (slave.muscles * 0.5)) {
						hindrances.push("balls");
					}
				} else if (slave.physicalAge < 18) {
					if (slave.boobs > 250000 + (slave.muscles * 100)) {
						hindrances.push("tits");
					}
					if (slave.belly >= 600000) {
						hindrances.push("belly");
					}
					if (slave.balls >= 90 + (slave.muscles * 0.7)) {
						hindrances.push("balls");
					}
				} else {
					if (slave.boobs > 500000 + (slave.muscles * 200)) {
						hindrances.push("tits");
					}
					if (slave.belly >= 1000000) {
						hindrances.push("belly");
					}
					if (slave.balls >= 90 + (slave.muscles * 0.7)) {
						hindrances.push("balls");
					}
				}
			} else {
				if (tooBigBreasts(slave)) {
					hindrances.push("tits");
				}
				if (tooBigBelly(slave)) {
					hindrances.push("belly");
				}
				if (tooBigDick(slave)) {
					hindrances.push("dick");
				}
				if (tooBigButt(slave)) {
					hindrances.push("butt");
				}
				if (tooBigBalls(slave)) {
					hindrances.push("balls");
				}
				if (tooFatSlave(slave)) {
					hindrances.push("fat body");
				}
			}
			if (mobility) {
				r.push(`${His}`);
				if (hindrances.length > 0) {
					r.push(toSentence(hindrances));
					if (isAmputee(slave)) {
						if (hindrances.length > 1) {
							r.push(`但最终${his}无肢，`);
						} else {
							r.push(`或者如果${he}有四肢的话本会如此，`);
						}
					} else if (!hasAnyLegs(slave)) {
						if (hindrances.length > 1) {
							r.push(`但最终${his}无腿，`);
						} else {
							r.push(`或者如果${he}有腿的话本会如此，`);
						}
					} else if (!hasBothLegs(slave)) {
						if (hindrances.length > 1) {
							r.push(`但最终${his}缺失的腿，`);
						} else {
							r.push(`或者说本该如此，如果${he}双腿健全的话，`);
						}
					} else if (slave.heels === 1 && shoeHeelCategory(slave) === 0) {
						if (hindrances.length > 1) {
							r.push(`但最终${his}的脚后跟被削掉了，`);
						} else {
							r.push(`或者说，如果 ${his} 的鞋跟没有被削去的话，`);
						}
					}
					if (hindrances.length === 1) {
						r.push(`renders`);
					} else {
						r.push(`render`);
					}
				} else {
					if (isAmputee(slave)) {
						r.push(`limblessness renders`);
					} else if (!hasAnyLegs(slave)) {
						r.push(`leglessness renders`);
					} else if (!hasBothLegs(slave)) {
						r.push(`missing leg renders`);
					} else if (slave.heels === 1 && shoeHeelCategory(slave) === 0) {
						r.push(`clipped heels render`);
					}
				}
				r.push(`${him} 无法行走，`);
			} else {
				r.push(`${He} 被 ${his} 束缚得无法动弹`);
				if (hindrances.length > 0) {
					r.push(toSentence(hindrances));
					if (isAmputee(slave)) {
						if (hindrances.length > 1) {
							r.push(`但最终${his}无肢，`);
						} else {
							r.push(`或者如果${he}有四肢的话本会如此，`);
						}
					} else if (!hasAnyLegs(slave)) {
						if (hindrances.length > 1) {
							r.push(`但最终${his}无腿，`);
						} else {
							r.push(`或者如果${he}有腿的话本会如此，`);
						}
					}
				} else {
					if (isAmputee(slave)) {
						r.push(`limblessness,`);
					} else if (!hasAnyLegs(slave)) {
						r.push(`leglessness,`);
					}
				}
			}
			r.push(`让 ${his} 的生活更加艰难。`);
			if (slave.fetish !== Fetish.MINDBROKEN) {
				if (mobility) {
					if (slave.rules.mobility === "restrictive") {
						if (slave.devotion < -20) {
							r.push(`${He} <span class="devotion dec">憎恨被迫</span>像某种动物一样爬来爬去，但这能让 ${him} 保持适当的 <span class="trust dec">畏惧。</span>`);
							slave.devotion -= 2;
							slave.trust -= 4;
						} else if (slave.devotion >= -20) {
							if (slave.fetish === Fetish.SUBMISSIVE) {
								if (slave.fetishKnown === 1) {
									r.push(`${He} <span class="devotion inc">喜欢被强迫</span>像某种动物一样爬来爬去。`);
									slave.devotion += 1;
								} else {
									r.push(`${He} 似乎很享受 ${his} 被迫向任何来到 ${his} 面前的人跪拜。<span class="fetish gain">${He} 天生就是个顺从者！</span>`);
									slave.fetishKnown = 1;
								}
								likesImmobility = 1;
							} else if (slave.fetish === Fetish.HUMILIATION) {
								if (slave.fetishKnown === 1) {
									r.push(`${He} <span class="devotion inc">沉醉于被迫在泥地里爬行的屈辱</span>。`);
									slave.devotion += 1;
								} else {
									r.push(`${He} 似乎因无法行走带来的羞辱而兴奋。<span class="fetish gain">${He}'s 很享受被贬低！</span>`);
									slave.fetishKnown = 1;
								}
								likesImmobility = 1;
							} else if (slave.devotion > 50) {
								r.push(`你希望${he}在……上爬来爬去`);
								if (hasAllLimbs(slave)) {
									r.push(`all fours,`);
								} else {
									r.push(`the ground,`);
								}
								r.push(`于是${he}将其当作常态接受。`);
							} else if (slave.devotion > 20) {
								r.push(`${He} 接受被迫爬行于`);
								if (hasAllLimbs(slave)) {
									r.push(`all fours`);
								} else {
									r.push(`the ground`);
								}
								r.push(`作为奴隶生活的一部分。`);
							} else {
								r.push(`被迫趴着四处爬行`);
								if (hasAllLimbs(slave)) {
									r.push(`all fours`);
								} else {
									r.push(`the ground`);
								}
								r.push(`<span class="devotion inc"> 摧毁了 </span> ${he} 可能仅存的任何尊严，并让 ${him} <span class="trust dec"> 清楚意识到 ${his} 面对惩罚时完全脆弱</span>。`);
								slave.devotion += 2;
								slave.trust -= 1;
							}
						}
					} else {
						if (slave.devotion > 50) {
							r.push(`<span class="trust inc">${He} 很感激</span>，因为 ${he} 所侍奉的 ${getWrittenTitle(slave)} 如此仁慈，竟允许 ${him} 获得 ${he} 所需的工具，以免沦落到只能爬行。`);
							slave.trust += 1;
						} else if (slave.devotion > 20) {
							r.push(`<span class="trust inc">${He}很感激</span>获得了维持些许行动能力的手段。`);
							slave.trust += 2;
						} else if (slave.devotion >= -20) {
							r.push(`<span class="trust inc">${He}充分利用</span>所提供的行动辅助器具，避免被迫四处爬行。`);
							slave.trust += 3;
						} else {
							r.push(`什么都比在地上爬强，所以${he}充分利用提供的行动辅助工具<span class="trust inc">来避免这种屈辱。</span>`);
							slave.trust += 4;
						}
					}
				} else {
					if (slave.devotion < -20) {
						r.push(`${He} 无法逃脱那些想要猎食 ${him} 的人，<span class="trust dec">可怕的 ${him}。</span>`);
						slave.trust -= 4;
					} else if (slave.devotion >= -20) {
						if (slave.fetish === Fetish.SUBMISSIVE) {
							if (slave.fetishKnown === 1) {
								r.push(`${He} <span class="devotion inc">喜欢</span>如果${he}想要帮助，自己别无选择只能顺从。`);
								slave.devotion += 1;
							} else {
								r.push(`${He} 似乎很享受受制于你和你的奴隶。<span class="fetish gain">${He} 天生就是个顺从的人！</span>`);
								slave.fetishKnown = 1;
							}
							likesImmobility = 1;
						} else if (slave.fetish === Fetish.HUMILIATION) {
							if (slave.fetishKnown === 1) {
								r.push(`${He} <span class="devotion inc">沉醉于</span>被完全剥夺${his}自己做事能力的羞辱之中。`);
								slave.devotion += 1;
							} else {
								r.push(`${He}似乎因完全无法动弹带来的羞辱而兴奋。<span class="fetish gain">${He}喜欢被羞辱！</span>`);
								slave.fetishKnown = 1;
							}
							likesImmobility = 1;
						} else if (slave.devotion > 50) {
							r.push(`既然你想让${him}不动，${he}很乐意坐着等待你的关注。`);
						} else if (slave.devotion > 20) {
							r.push(`${He}接受${his}无法行动，将其视为奴隶生活的一部分。`);
						} else {
							r.push(`完全无法动弹使 ${him} 任人摆布，<span class="devotion inc">摧毁了 ${he} 仅存的自立能力</span>，并让 ${him} <span class="trust dec">清楚意识到${his} 自己面对惩罚时的彻底脆弱</span>。`);
							slave.devotion += 3;
							slave.trust -= 1;
						}
					}
				}
			}
			if (mobility) {
				r.push(`其他奴隶有时不得不帮助 ${him}，这`);
			} else {
				r.push(`${He}几乎做任何事都需要帮助，这`);
			}
			if (slave.fetish !== Fetish.MINDBROKEN) {
				if (likesImmobility) {
					r.push(`很符合${his}的恋物癖。`);
				} else if (slave.devotion > 50) {
					r.push(`忠诚的奴隶泰然承受这一切。`);
				} else if (slave.devotion > 20) {
					r.push(`${he} 忍不住有点<span class="devotion dec">怨恨</span>。`);
					slave.devotion -= 1;
				} else if (slave.devotion >= -20) {
					if (slave.trust >= -20) {
						r.push(`${he} <span class="devotion dec">强烈地憎恨。</span>`);
						slave.devotion -= 2;
					} else {
						r.push(`${he}在${his}可怕的生命中感受到珍贵。`);
						slave.trust += 1;
					}
				} else {
					if (slave.trust >= -20) {
						r.push(`${he} <span class="devotion dec">极其厌恶。</span>`);
						slave.devotion -= 2;
					} else {
						r.push(`${he}在这黑暗时期所需要的。`);
						slave.trust += 2;
					}
				}
			} else {
				r.push(`基本上没有被那个无意识的奴隶注意到。`);
			}
			if (isAmputee(slave)) {
				if (slave.muscles > -80) {
					r.push(`作为四肢截肢者`);
					if (slave.muscles > 5) {
						r.push(`${he} <span class="change negative"> 失去了一些肌肉线条。</span>`);
					} else {
						r.push(`${his} <span class="change negative"> 的肌肉逐渐萎缩。</span>`);
					}
					slave.muscles -= 3;
				}
			} else if (!canMove(slave) && slave.diet !== Diet.MUSCLE) {
				if (slave.muscles > -80) {
					r.push(`由于 ${he} 实际上无法移动 ${himself}，`);
					if (V.universalRulesImmobileSlavesMaintainMuscles === 1 && slave.muscles >= 0) {
						r.push(`并且为了保持${his}的肌肉量，${he}定期举重`);
						if (!hasAnyArms(slave)) {
							r.push(`with ${his}`);
							if (hasBothLegs(slave)) {
								r.push(`legs`);
							} else {
								r.push(`leg`);
							}
						}
						r.push(`以防止肌肉萎缩。`);
					} else if (slave.muscles >= -5) {
						r.push(`${he} 逐渐<span class="change negative">失去肌肉线条。</span>`);
						slave.muscles--;
					} else {
						r.push(`${his} <span class="change negative"> 的肌肉逐渐萎缩。</span>`);
						slave.muscles--;
					}
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function hugeBreasts(slave) {
		if (slave.physicalAge >= 18) {
			if (isSlaveAvailable(slave)) {
				if (slave.boobs > 40000 + (slave.muscles * 200)) {
					r.push(`${His}巨大的乳房大到将${him}压在地板上，使${his}的身体失去了支撑`);
					if (slave.sexualFlaw === SexualFlaw.BREASTEXP) {
						r.push(`${He}完全不介意把它们拖在身边，作为${he}成长了多少的证明。`);
					} else if (slave.devotion <= 50) {
						r.push(`${He}觉得拉着它们走<span class="devotion dec">有些烦人。</span>`);
						slave.devotion -= 1;
					} else {
						r.push(`${He}觉得拖着它们有些烦人，但只要能使你高兴，${he}就很乐意这么做。`);
					}
				} else if (slave.boobs > 25000) {
					if (canWalk(slave)) {
						if (slave.sexualFlaw === SexualFlaw.BREASTEXP) {
							r.push(`${His} 巨大的乳房大得令人难以承受，是 ${his} 进步的持续提醒。无论有多少不适或痛苦，都无法阻止 ${him} 去追求更大的尺寸。`);
						} else if (FutureSocieties.isActive('FSAssetExpansionist') && (slave.behavioralFlaw === BehavioralFlaw.ARROGANT || slave.behavioralQuirk === BehavioralQuirk.CONFIDENT)) {
							if (slave.behavioralFlaw === BehavioralFlaw.ARROGANT) {
								r.push(`${His} 那对大到令人衰弱的巨乳或许让 ${his} 的背部 <span class="health dec">痛苦不堪</span>，但 ${he} 很清楚 <span class="trust inc">这对乳房让 ${him} 在您的弧城中有多宝贵</span>。`);
								healthDamage(slave, 5);
								slave.trust += 1;
							} else if (slave.behavioralQuirk === BehavioralQuirk.CONFIDENT) {
								r.push(`${His} 的巨乳大得令人难以承受，但 ${he} 知道它们对社会的价值，因此采取额外措施来照顾它们。`);
							}
						} else if (slave.devotion <= 50) {
							r.push(`${His} 的巨乳大得令人衰弱。它们对 ${his} 的身体来说 <span class="devotion dec">非常不适</span>，而且 <span class="health dec">疼痛难忍</span>。`);
							slave.devotion -= 3;
							healthDamage(slave, 5);
						} else {
							r.push(`${His} 巨大的乳房令人难以承受，但 ${he} 采取了措施以保持舒适和无痛，以免让你担心 ${his} 的困扰。`);
						}
					}
				} else if (slave.boobs > 10000) {
					if (slave.muscles <= 30) {
						if (canWalk(slave)) {
							if (slave.sexualFlaw === SexualFlaw.BREASTEXP) {
								r.push(`${His}巨大的乳房对 ${his}纤细的身材来说变得有些麻烦，但这只会进一步激发 ${his}想要变得更大的欲望。`);
							} else if (FutureSocieties.isActive('FSAssetExpansionist') && (slave.behavioralFlaw === BehavioralFlaw.ARROGANT || slave.behavioralQuirk === BehavioralQuirk.CONFIDENT)) {
								if (slave.behavioralFlaw === BehavioralFlaw.ARROGANT) {
									r.push(`${His} 的巨大乳房或许会让 ${him} 落得 <span class="health dec">背部酸痛</span>，但 ${he} 很清楚 <span class="trust inc">它们让 ${him} 在您的弧城中有多宝贵</span>。`);
									healthDamage(slave, 2);
									slave.trust += 1;
								} else if (slave.behavioralQuirk === BehavioralQuirk.CONFIDENT) {
									r.push(`${His}的胸部过于丰满，但${he}知道它们对社会的价值，并尽${his}最大努力去管理它们。`);
								}
							} else if (slave.devotion <= 50) {
								r.push(`拖着${his}巨大的胸部四处走动，对${his}娇小的身形来说既<span class="devotion dec">不舒服</span>又<span class="health dec">痛苦</span>。`);
								slave.devotion -= 2;
								healthDamage(slave, 2);
							} else {
								r.push(`${He}发现${his}的乳房过于庞大，但${he}为了你而忍耐着微笑。`);
							}
						}
					}
				} else if (slave.boobs > 4000) {
					if (slave.muscles <= 30) {
						if (canWalk(slave)) {
							if (slave.sexualFlaw === SexualFlaw.BREASTEXP) {
								r.push(`${his}的大乳房的重量提醒着${he}需要变得更大。`);
							} else if (FutureSocieties.isActive('FSAssetExpansionist') && (slave.behavioralFlaw === BehavioralFlaw.ARROGANT || slave.behavioralQuirk === BehavioralQuirk.CONFIDENT)) {
								if (slave.behavioralFlaw === BehavioralFlaw.ARROGANT) {
									r.push(`${His}的大胸部对${his}娇小的身形来说可能有点重，但${he}很清楚它们在您的理想城中让${him}显得<span class="trust inc">多么性感</span>。`);
									slave.trust += 1;
								} else if (slave.behavioralQuirk === BehavioralQuirk.CONFIDENT) {
									r.push(`${His}的胸部对${his}娇小的身形来说大得令人不适，但${he}觉得这使${him}对社会很有价值，并尽${his}最大努力来应对。`);
								}
							} else if (slave.devotion <= 50) {
								r.push(`${his}大胸部的重量对${his}纤细的身材来说<span class="devotion dec">很不舒服</span>。`);
								slave.devotion -= 2;
							} else {
								r.push(`${his}巨大的乳房重量对${his}纤细的身材来说很不舒服，但${he}出于对你虔诚的奉献而承受着。`);
							}
						}
					}
				}
			}
		} else if (slave.physicalAge <= 3) {
			if (isSlaveAvailable(slave)) {
				if (slave.boobs > 40000) {
					r.push(`${His} 的巨大乳房如此庞大，以至于使 ${his} 的身体显得微不足道。 ${He}`);
					if (slave.sexualFlaw === SexualFlaw.BREASTEXP) {
						r.push(`happily embraces`);
					} else {
						r.push(`别无选择，只能接受`);
					}
					r.push(`immobility.`);
				} else if (slave.boobs > 20000) {
					r.push(`${His} 巨大的乳房如此庞大，以至于即使 ${he} 尽力站立，它们也会落在地上，减轻了 ${his} 小小身体的负担。`);
					if (canMove(slave)) {
						if (slave.sexualFlaw === SexualFlaw.BREASTEXP) {
							r.push(`${He}完全不介意把它们拖在身边，作为${he}成长了多少的证明。`);
						} else if (slave.devotion <= 50) {
							r.push(`${He}觉得拉着它们走<span class="devotion dec">有些烦人。</span>`);
							slave.devotion -= 1;
						} else {
							r.push(`${He} 觉得拖着它们走是很大的负担，但 ${his} 对你的忠诚远强于 ${his} 的不适。`);
						}
					}
				} else if (slave.boobs > 4700 + (slave.muscles * 20)) {
					if (canWalk(slave)) {
						if (slave.sexualFlaw === SexualFlaw.BREASTEXP) {
							r.push(`${His} 巨大的乳房大得令人难以承受，是 ${his} 进步的持续提醒。无论有多少不适或痛苦，都无法阻止 ${him} 去追求更大的尺寸。`);
						} else if (FutureSocieties.isActive('FSAssetExpansionist') && (slave.behavioralFlaw === BehavioralFlaw.ARROGANT || slave.behavioralQuirk === BehavioralQuirk.CONFIDENT)) {
							if (slave.behavioralFlaw === BehavioralFlaw.ARROGANT) {
								r.push(`${His} 那对大到令人衰弱的巨乳或许让 ${his} 的背部 <span class="health dec">痛苦不堪</span>，但 ${he} 很清楚 <span class="trust inc">这对乳房让 ${him} 在您的弧城中有多宝贵</span>。`);
								healthDamage(slave, 4);
								slave.trust += 1;
							} else if (slave.behavioralQuirk === BehavioralQuirk.CONFIDENT) {
								r.push(`${His}巨大的胸部对${his}稚嫩的身材来说过于庞大，但${he}知道这对社会的价值，因此采取了额外的措施来管理它们。`);
							}
						} else if (slave.devotion <= 50) {
							r.push(`${His}的巨型胸部大得令人难以承受。对${his}稚嫩的身形来说，它们<span class="devotion dec">非常不舒服</span>，而且<span class="health dec">很痛苦</span>。`);
							slave.devotion -= 3;
							healthDamage(slave, 4);
						} else {
							r.push(`${His} 的巨大乳房大到令人难以承受。${He} 不遗余力地让 ${he} 尽可能舒适且无痛，以免打扰到你。`);
						}
					} else if (canMove(slave)) {
						r.push(`${His}巨乳大得将${him}压在地板上，减轻了${his}娇小身体的负担。`);
						if (slave.sexualFlaw === SexualFlaw.BREASTEXP) {
							r.push(`${He}完全不介意把它们拖在身边，作为${he}成长了多少的证明。`);
						} else if (slave.devotion <= 50) {
							r.push(`${He}觉得拉着它们走<span class="devotion dec">有些烦人。</span>`);
							slave.devotion -= 1;
						} else {
							r.push(`${He}觉得拉着他们有点烦，但你的意愿对${him}来说重要得多。`);
						}
					}
				} else if (slave.boobs > 2500) {
					if (slave.muscles <= 80) {
						if (canWalk(slave)) {
							if (slave.sexualFlaw === SexualFlaw.BREASTEXP) {
								r.push(`${His} 巨大的胸部对 ${his} 幼稚的身躯来说是个麻烦，但这只会激发 ${his} 更加想要变得更大的欲望。`);
							} else if (FutureSocieties.isActive('FSAssetExpansionist') && (slave.behavioralFlaw === BehavioralFlaw.ARROGANT || slave.behavioralQuirk === BehavioralQuirk.CONFIDENT)) {
								if (slave.behavioralFlaw === BehavioralFlaw.ARROGANT) {
									r.push(`${His} 巨大的胸部可能令人烦恼，但 ${he} 很清楚 <span class="trust inc">它们有多么珍贵</span>，这让 ${him} 在你的生态建筑中变得有价值。`);
									slave.trust += 1;
								} else if (slave.behavioralQuirk === BehavioralQuirk.CONFIDENT) {
									r.push(`${His} 的胸部对 ${his} 来说过于庞大，但 ${he} 知道它们对社会的价值，并尽 ${his} 最大努力去管理它们。`);
								}
							} else if (slave.devotion <= 50) {
								r.push(`拖着${his}巨大的乳房对${his}幼稚的身体来说是<span class="devotion dec">不舒服的</span>。`);
								slave.devotion -= 2;
							} else {
								r.push(`${He} 发现 ${his} 的乳房对 ${his} 脆弱的身体来说太大了，但 ${he} 为了你只能忍着。`);
							}
						}
					}
				} else if (slave.boobs > 1000) {
					if (slave.muscles <= 30) {
						if (canWalk(slave)) {
							if (slave.sexualFlaw === SexualFlaw.BREASTEXP) {
								r.push(`${his}的大乳房的重量提醒着${he}需要变得更大。`);
							} else if (FutureSocieties.isActive('FSAssetExpansionist') && (slave.behavioralFlaw === BehavioralFlaw.ARROGANT || slave.behavioralQuirk === BehavioralQuirk.CONFIDENT)) {
								if (slave.behavioralFlaw === BehavioralFlaw.ARROGANT) {
									r.push(`${His} 大胸部可能令人不适，但 ${he} 很清楚 <span class="trust inc">它们有多么性感</span>，这让 ${him} 在你的生态建筑中变得性感。`);
									slave.trust += 1;
								} else if (slave.behavioralQuirk === BehavioralQuirk.CONFIDENT) {
									r.push(`${His}的胸部对于${his}纤细的身材来说过于庞大，但${he}知道它们对社会的价值，并尽${his}最大努力去应对。`);
								}
							} else if (slave.devotion <= 50) {
								r.push(`${his}大胸部的重量对${his}纤细的身材来说<span class="devotion dec">很不舒服</span>。`);
								slave.devotion -= 2;
							} else {
								r.push(`${his}巨大的乳房重量对${his}纤细的身材来说很不舒服，但${he}出于对你虔诚的奉献而承受着。`);
							}
						}
					}
				}
			}
		} else if (slave.physicalAge <= 12) {
			if (isSlaveAvailable(slave)) {
				if (slave.boobs > 40000) {
					r.push(`${His} 巨大的乳房如此庞大，以至于即使 ${he} 尽力站立，它们也会落在地上，减轻了 ${his} 小身体的负担。`);
					if (canMove(slave)) {
						if (slave.sexualFlaw === SexualFlaw.BREASTEXP) {
							r.push(`${He}完全不介意把它们拖在身边，作为${he}成长了多少的证明。`);
						} else if (slave.devotion <= 50) {
							r.push(`${He}觉得拉着它们走<span class="devotion dec">有些烦人。</span>`);
							slave.devotion -= 1;
						} else {
							r.push(`${He}觉得拖着它们很累赘，但${his}对你的忠诚远远胜过${his}的不适。`);
						}
					}
				} else if (slave.boobs > 9500 + (slave.muscles * 50)) {
					if (canWalk(slave)) {
						r.push(`${His}巨乳大得令人难以承受。`);
						if (slave.sexualFlaw === SexualFlaw.BREASTEXP) {
							r.push(`再多的不适或疼痛也无法阻止 ${him} 变得更大。`);
						} else if (FutureSocieties.isActive('FSAssetExpansionist') && (slave.behavioralFlaw === BehavioralFlaw.ARROGANT || slave.behavioralQuirk === BehavioralQuirk.CONFIDENT)) {
							if (slave.behavioralFlaw === BehavioralFlaw.ARROGANT) {
								r.push(`对于 ${his} 的孩童体型来说，带着它们 <span class="health dec">疼痛难忍</span>，但 ${he} 很清楚 <span class="trust inc">它们对你的市民有多大影响</span>。`);
								healthDamage(slave, 5);
								slave.trust += 1;
							} else if (slave.behavioralQuirk === BehavioralQuirk.CONFIDENT) {
								r.push(`它们穿在${his}稚嫩的身体上显得很滑稽，但${he}知道它们对社会有多宝贵，并采取额外措施来管理它们。`);
							}
						} else if (slave.devotion <= 50) {
							r.push(`对于 ${his} 的孩童体型来说，它们 <span class="devotion dec">非常不适</span>，而且 <span class="health dec">疼痛</span>。`);
							slave.devotion -= 3;
							healthDamage(slave, 5);
						} else {
							r.push(`${He}尽${his}最大努力，不让它们占了${his}年轻身体的便宜。`);
						}
					} else {
						r.push(`${His}巨乳大得将${him}压在地板上，减轻了${his}年轻身体的重量。`);
						if (canMove(slave)) {
							if (slave.sexualFlaw === SexualFlaw.BREASTEXP) {
								r.push(`${He}完全不介意把它们拖在身边，作为${he}成长了多少的证明。`);
							} else if (slave.devotion <= 50) {
								r.push(`${He}觉得拉着它们走<span class="devotion dec">有些烦人。</span>`);
								slave.devotion -= 1;
							} else {
								r.push(`${He}觉得拉着他们有点烦，但你的意愿对${him}来说重要得多。`);
							}
						}
					}
				} else if (slave.boobs > 5000) {
					if (slave.muscles <= 80) {
						if (canWalk(slave)) {
							if (slave.sexualFlaw === SexualFlaw.BREASTEXP) {
								r.push(`${His} 巨大的胸部对 ${his} 幼稚的身躯来说是个麻烦，但这只会激发 ${his} 更加想要变得更大的欲望。`);
							} else if (FutureSocieties.isActive('FSAssetExpansionist') && (slave.behavioralFlaw === BehavioralFlaw.ARROGANT || slave.behavioralQuirk === BehavioralQuirk.CONFIDENT)) {
								if (slave.behavioralFlaw === BehavioralFlaw.ARROGANT) {
									r.push(`${His}的巨乳对${his}稚嫩的身形来说可能令人烦恼且<span class="health dec">痛苦</span>，但${he}很清楚，它们让${him}在你的生态建筑中<span class="trust inc">多么有价值</span>。`);
									healthDamage(slave, 4);
									slave.trust += 1;
								} else if (slave.behavioralQuirk === BehavioralQuirk.CONFIDENT) {
									r.push(`${His}的胸部对${his}孩童般的身体来说过于庞大，但${he}知道它们对社会的价值，并尽${his}最大努力去应对。`);
								}
							} else if (slave.devotion <= 50) {
								r.push(`对${his}稚嫩的身形来说，拖着${his}的巨乳四处走动<span class="devotion dec">很不舒服</span>，而且<span class="health dec">很痛</span>。`);
								slave.devotion -= 2;
								healthDamage(slave, 4);
							} else {
								r.push(`${His}巨乳对${his}幼稚的身躯来说过于庞大，但${he}为了对你忠诚，仍然坚持保持到${himself}。`);
							}
						}
					}
				} else if (slave.boobs > 2000) {
					if (slave.muscles <= 30) {
						if (canWalk(slave)) {
							if (slave.sexualFlaw === SexualFlaw.BREASTEXP) {
								r.push(`${his}的大乳房的重量提醒着${he}需要变得更大。`);
							} else if (FutureSocieties.isActive('FSAssetExpansionist') && (slave.behavioralFlaw === BehavioralFlaw.ARROGANT || slave.behavioralQuirk === BehavioralQuirk.CONFIDENT)) {
								if (slave.behavioralFlaw === BehavioralFlaw.ARROGANT) {
									r.push(`${His}的大胸可能很沉重，但${he}很清楚，它们让${him}在你的生态建筑中<span class="trust inc">多么性感</span>。`);
									slave.trust += 1;
								} else if (slave.behavioralQuirk === BehavioralQuirk.CONFIDENT) {
									r.push(`${His}的大乳房对${his}纤细的身材来说太沉重了，但${he}知道它们对社会的价值，尽${his}最大的努力去应对。`);
								}
							} else if (slave.devotion <= 50) {
								r.push(`${his}大胸部的重量对${his}纤细的身材来说<span class="devotion dec">很不舒服</span>。`);
								slave.devotion -= 1;
							} else {
								r.push(`${his}巨大的乳房重量对${his}纤细的身材来说很不舒服，但${he}出于对你虔诚的奉献而承受着。`);
							}
						}
					}
				}
			}
		} else {
			if (isSlaveAvailable(slave)) {
				if (slave.boobs > 25000 + (slave.muscles * 100)) {
					r.push(`${His} 巨大的胸部大得将 ${him} 压在地板上，减轻了 ${his} 年轻身体的负担。`);
					if (canMove(slave)) {
						if (slave.sexualFlaw === SexualFlaw.BREASTEXP) {
							r.push(`${He}完全不介意把它们拖在身边，作为${he}成长了多少的证明。`);
						} else if (slave.devotion <= 50) {
							r.push(`${He}觉得拉着它们走<span class="devotion dec">有些烦人。</span>`);
							slave.devotion -= 1;
						} else {
							r.push(`${He}觉得拉着他们有点烦，但你的意愿对${him}来说重要得多。`);
						}
					}
				} else if (slave.boobs > 17000) {
					r.push(`${His}巨乳大得令人难以承受。`);
					if (canMove(slave)) {
						if (slave.sexualFlaw === SexualFlaw.BREASTEXP) {
							r.push(`再多的不适或疼痛也无法阻止 ${him} 变得更大。`);
						} else if (slave.devotion <= 50) {
							r.push(`它们对${his}年轻的身体来说<span class="devotion dec">非常不适</span>，而且<span class="health dec">痛苦</span>。`);
							slave.devotion -= 3;
							healthDamage(slave, 10);
						} else {
							r.push(`${He}觉得它们令人痛苦地不适，但会设法缓解，以免${his}的忧虑让你分心。`);
						}
					}
				} else if (slave.boobs > 10000) {
					if (slave.muscles <= 30) {
						if (canWalk(slave)) {
							if (slave.sexualFlaw === SexualFlaw.BREASTEXP) {
								r.push(`${His}巨乳对${his}纤细的身材来说是个麻烦，但这只会激发${his}想要变得更大的欲望。`);
							} else if (FutureSocieties.isActive('FSAssetExpansionist') && (slave.behavioralFlaw === BehavioralFlaw.ARROGANT || slave.behavioralQuirk === BehavioralQuirk.CONFIDENT)) {
								if (slave.behavioralFlaw === BehavioralFlaw.ARROGANT) {
									r.push(`${His}巨大的乳房对${his}纤弱的身形来说可能既恼人又<span class="health dec">疼痛</span>，但${he}很清楚它们在您的生态建筑中让${him}变得<span class="trust inc">多么有价值</span>。`);
									healthDamage(slave, 3);
									slave.trust += 1;
								} else if (slave.behavioralQuirk === BehavioralQuirk.CONFIDENT) {
									r.push(`${His}的胸部对${his}纤细的身材来说过于庞大，但${he}知道这对社会的价值，因此尽${his}所能去适应它们。`);
								}
							} else if (slave.devotion <= 50) {
								r.push(`拖着${his}巨大的胸部四处走动，对${his}娇小的身形来说既<span class="devotion dec">不舒服</span>又<span class="health dec">痛苦</span>。`);
								slave.devotion -= 2;
								healthDamage(slave, 3);
							} else {
								r.push(`${His}巨乳对${his}纤细的身材来说过于庞大，但${he}为了对你表示忠诚，还是忍耐着承受着${himself}的负担。`);
							}
						}
					}
				} else if (slave.boobs > 2000) {
					if (slave.muscles <= 5) {
						if (canWalk(slave)) {
							if (slave.sexualFlaw === SexualFlaw.BREASTEXP) {
								r.push(`${his}的大乳房的重量提醒着${he}需要变得更大。`);
							} else if (FutureSocieties.isActive('FSAssetExpansionist') && (slave.behavioralFlaw === BehavioralFlaw.ARROGANT || slave.behavioralQuirk === BehavioralQuirk.CONFIDENT)) {
								if (slave.behavioralFlaw === BehavioralFlaw.ARROGANT) {
									r.push(`${His}的大胸可能很沉重，但${he}很清楚，它们让${him}在你的生态建筑中<span class="trust inc">多么性感</span>。`);
									slave.trust += 1;
								} else if (slave.behavioralQuirk === BehavioralQuirk.CONFIDENT) {
									r.push(`${His}的大乳房对${his}纤细的身材来说太沉重了，但${he}知道它们对社会的价值，尽${his}最大的努力去应对。`);
								}
							} else if (slave.devotion <= 50) {
								r.push(`${his}大胸部的重量对${his}纤细的身材来说<span class="devotion dec">很不舒服</span>。`);
								slave.devotion -= 1;
							} else {
								r.push(`${his}巨大的乳房重量对${his}纤细的身材来说很不舒服，但${he}出于对你虔诚的奉献而承受着。`);
							}
						}
					}
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function boobAccessibility(slave) {
		if (slave.boobs > 20000) {
			if (V.boobAccessibility === 1) {
				if (slave.devotion > 20) {
					r.push(`${He} 的 <span class="trust inc"> 感激你为他们提供了适应巨大胸部生活的居住空间。</span>`);
					slave.trust += 1;
				}
			} else {
				r.push(`${His}巨大的乳房让生活变得艰难：`);
				if (V.buttAccessibility === 1 || V.pregAccessibility === 1 || V.ballsAccessibility === 1) {
					r.push(`${he} 使用电器和家具时有困难，还总是撞到东西，但至少门已经为你的其他奴隶拓宽过了。`);
				} else {
					r.push(`${he}勉强能挤过门，使用电器和家具都很困难，还经常撞到东西。`);
				}
				if (slave.sexualFlaw === SexualFlaw.BREASTEXP) {
					r.push(`每一个小小的不便都助长了${his}对胸部增长的痴迷，所以${he}更烦恼的是他们并没有给${his}的日常生活带来更大的困扰。`);
				} else if (slave.devotion > 50) {
					r.push(`由于${he}忠于你，${he}只会尽力做好${his}。`);
				} else if (slave.trust >= -20) {
					r.push(`这种折磨使${him} <span class="trust dec">更不信任</span>你愿意照顾${him}。`);
					slave.trust -= 2;
				} else {
					r.push(`${He}已经相信您有能力折磨${him}，因此这份证明您漠不关心的证据<span class="devotion dec">每天都令${him}</span>愤怒。`);
					slave.devotion -= 2;
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function hugeBelly(slave) {
		let bellyBand = (slave.bellyAccessory === "a support band" || slave.clothes === "a Fuckdoll suit") ? 2 : 1;
		if (slave.belly > (slave.pregAdaptation * 4500)) {
			r.push(`${His} bloated`);
			if (slave.mpreg === 0 && slave.ovaries === 0) {
				r.push(`implant-filled middle`);
			} else {
				r.push(`womb`);
			}
			r.push(`不断绷紧着勉强维持，并给 ${his} 的皮肤和器官带来 <span class="health dec"> 难以承受的压力。</span> ${His} 的肚子上布满深深的妊娠纹，还因紧绷而青一块紫一块。`);
			if (isSlaveAvailable(slave) && slave.fuckdoll === 0) {
				if ((slave.sexualFlaw === SexualFlaw.BREEDER || slave.sexualFlaw === SexualFlaw.SELFHATING) && slave.preg > 0) {
					r.push(`${He}在每一个痛苦的瞬间都沉浸在纯粹的欢愉中，每一次痛苦的动作都让情欲的颤栗传遍${his}逐渐崩溃的身体。`);
					if (slave.sexualFlaw === SexualFlaw.BREEDER) {
						r.push(`${He}已经完全实现了${his}仅仅想当一个生育工厂的愿望。`);
					} else {
						r.push(`${He} 即将牺牲 ${his} 毫无价值的生命来换取 ${his} 孩子们的生命，而 ${he} 再高兴不过了。`);
					}
				} else if (slave.geneticQuirks.uterineHypersensitivity === 2 && slave.preg > 0) {
					r.push(`${He} 每时每刻都困在快感与`);
					if (V.geneticMappingUpgrade > 0) {
						r.push(`因 ${his} 子宫过度敏感而产生的疼痛；`);
					} else {
						r.push(`pain;`);
					}
					r.push(`至少它能让人不再总想着那些可能性。`);
				} else if (slave.devotion > 90) {
					r.push(`${He}如此绝对地信任你，以至于即使${he}未能成功，${he}也会将其视为你的意志。`);
				} else if (slave.fetish === Fetish.MINDBROKEN) {
					r.push(`${He} 勉强应付着 ${his} 的日常事务，仿佛一切如常。`);
				} else {
					r.push(`这对${him}而言<span class="devotion dec">极其恐怖</span>。${He}正承受着剧烈的痛苦，每一次`);
					if (slave.bellyPreg > 100) {
						r.push(`在${his}内的动作撕裂子宫`);
					} else {
						r.push(`breath`);
					}
					r.push(`感觉这可能是${his}最后一次。${He}<span class="trust dec">恐惧</span>，生怕${his}的身体随时可能衰竭，导致${him}爆裂。`);
					if (slave.pregControl === GestationDrug.SLOW && totalInt >= -50) {
						r.push(`${His}减缓的妊娠速度让${his}的身体有更多时间适应${his}的怀孕状态，但考虑到${his}的处境，这只意味着更多痛苦。`);
						slave.devotion -= 15;
						slave.trust -= 20;
					} else {
						slave.devotion -= 20;
						slave.trust -= 20;
					}
				}
			}
			healthDamage(slave, 30);
			if (slave.geneticQuirks.uterineHypersensitivity === 2) {
				if (V.geneticMappingUpgrade > 0) {
					r.push(`${His} 的天赋基因帮助 ${his} 的身体迅速适应这种惊人的压力。`);
				}
				slave.pregAdaptation += 5;
			} else {
				slave.pregAdaptation += 1;
			}
		} else if (slave.belly > (slave.pregAdaptation * 3200)) {
			r.push(`${His}`);
			if (slave.mpreg === 0 && slave.ovaries === 0) {
				r.push(`塞满植入物的腹腔`);
			} else {
				r.push(`straining womb`);
			}
			r.push(`占据了${his}身体的大部分，并对${his}的皮肤和器官施加<span class="health dec">巨大压力。</span>`);
			if (isSlaveAvailable(slave) && slave.fuckdoll === 0) {
				if (slave.sexualFlaw === SexualFlaw.BREEDER && slave.preg > 0) {
					r.push(`${He} 尽 ${his} 所能忽略疼痛；毕竟 ${his} 想大腹便便的愿望已经实现了。`);
				} else if (slave.geneticQuirks.uterineHypersensitivity === 2 && slave.preg > 0) {
					if (V.geneticMappingUpgrade > 0) {
						r.push(`${His} 的子宫超敏反应使其更多是快感而非疼痛，让${his}转移了注意力。`);
					} else {
						r.push(`${He} 令人不安地享受着这种处境。`);
					}
				} else if (slave.devotion > 70) {
					r.push(`尽管`);
					if (slave.bellyPreg > 100) {
						r.push(`${him} 内的每一次动作`);
					} else {
						r.push(`every breath`);
					}
					r.push(`尽管感觉像有把刀刺入${his}的身体，${he}仍相信你对${him}的计划。`);
				} else if (slave.fetish === Fetish.MINDBROKEN) {
					r.push(`${He}照常进行${his}的日常事务，仿佛没有任何事困扰${him}。`);
				} else {
					r.push(`这对${him}来说<span class="devotion dec">非常令人担忧</span>。${He}处于持续的疼痛之中，并且`);
					if (slave.bellyPreg > 100) {
						r.push(`${his}体内每一次动作都让子宫绷紧`);
					} else {
						r.push(`${he} 的每一次呼吸，`);
					}
					r.push(`造成额外的痛苦。${He}对什么<span class="trust dec">恐惧万分</span>`);
					if (slave.bellyPreg > 100) {
						r.push(`在此次怀孕结束时等待着${him}。`);
					} else {
						r.push(`${him} 会怎样。`);
					}
					if (slave.pregControl === GestationDrug.SLOW && totalInt >= -50) {
						r.push(`${His}减缓的妊娠速度让${his}的身体有更多时间适应${his}的怀孕状态，但考虑到${his}的处境，这并不怎么令人安心。`);
						slave.devotion -= 7;
						slave.trust -= 10;
					} else {
						slave.devotion -= 10;
						slave.trust -= 10;
					}
				}
			}
			healthDamage(slave, 20);
			if (slave.geneticQuirks.uterineHypersensitivity === 2) {
				if (V.geneticMappingUpgrade > 0) {
					r.push(`${His} 的天赋基因帮助 ${his} 的身体迅速适应这种极端压力。`);
				}
				slave.pregAdaptation += 4;
			} else {
				slave.pregAdaptation += .4;
			}
		} else if (slave.belly > (slave.pregAdaptation * 2000)) {
			r.push(`${His}`);
			if (slave.mpreg === 0 && slave.ovaries === 0) {
				r.push(`belly implant`);
			} else {
				r.push(`womb`);
			}
			r.push(`占据了${his}身体的大部分，并<span class="health dec">对${his}的皮肤和器官施加巨大压力。</span>`);
			if (isSlaveAvailable(slave) && slave.fuckdoll === 0) {
				if (slave.sexualFlaw === SexualFlaw.BREEDER && slave.preg > 0) {
					r.push(`每一次痛苦的踢动都提醒着 ${he} 究竟怀孕得有多重，但这只会让 ${his} 的状况对 ${him} 来说更火辣。`);
				} else if (slave.geneticQuirks.uterineHypersensitivity === 2 && slave.preg > 0) {
					if (V.geneticMappingUpgrade > 0) {
						r.push(`${His} 子宫过度敏感，让这件事完全变成了享受。`);
					} else {
						r.push(`${He} 应付得很好，虽然有点令人不安。`);
					}
				} else if (slave.devotion > 50) {
					r.push(`而`);
					if (slave.bellyPreg > 100) {
						r.push(`${him}体内生命的每一次动静都令人不适，`);
					} else {
						r.push(`${he}每动一下都很不舒服，`);
					}
					r.push(`${he}尽${his}所能，不让${his}的担忧打扰你。`);
				} else if (slave.fetish === Fetish.MINDBROKEN) {
					r.push(`${He}尽${his}所能保持不动，以尽量减少${he}的不适。`);
				} else {
					r.push(`这让 ${him} <span class="devotion dec">非常担忧</span>。${He} 不适地呻吟着`);
					if (slave.bellyPreg > 100) {
						r.push(`随着${him}内的每一次动作。`);
					} else {
						r.push(`每当${he}被迫移动时。`);
					}
					if (slave.pregControl === GestationDrug.SLOW && totalInt >= -50) {
						r.push(`${His}减缓的妊娠速度让${his}的身体有更多时间适应${his}的孕态，缓解了${his}的一些担忧。`);
						slave.devotion -= 3;
					} else {
						slave.devotion -= 5;
					}
				}
			}
			healthDamage(slave, (10 / bellyBand));
			if (slave.geneticQuirks.uterineHypersensitivity === 2) {
				if (V.geneticMappingUpgrade > 0) {
					r.push(`${His} 的天赋基因帮助 ${his} 的身体迅速适应这种巨大压力。`);
				}
				slave.pregAdaptation += 3;
			} else {
				slave.pregAdaptation += .3;
			}
		} else if (slave.belly > (slave.pregAdaptation * 1000)) {
			r.push(`${His}`);
			if (slave.mpreg === 0 && slave.ovaries === 0) {
				r.push(`belly implant`);
			} else {
				r.push(`womb`);
			}
			r.push(`填满${his}的身体，并<span class="health dec">压迫${his}的内脏。</span>`);
			if (isSlaveAvailable(slave) && slave.fuckdoll === 0) {
				if (slave.sexualFlaw === SexualFlaw.BREEDER && slave.preg > 0) {
					r.push(`尽管 ${he} 可能会感到不适，但这只会提醒 ${him}，${he} 能够容纳更大的东西。`);
				} else if (slave.geneticQuirks.uterineHypersensitivity === 2 && slave.preg > 0) {
					if (V.geneticMappingUpgrade > 0) {
						r.push(`${His} 子宫过度敏感，让这件事颇为愉快。`);
					} else {
						r.push(`${He}应对得意外地好，虽然有点令人不安。`);
					}
				} else if (slave.devotion > 50) {
					r.push(`${He}一直很不舒服，但${he}为了你强颜欢笑地忍着。`);
				} else if (slave.fetish === Fetish.MINDBROKEN) {
					r.push(`这种不适对${his}破碎的心灵来说毫无意义。`);
				} else {
					r.push(`${He} 一直处于<span class="devotion dec">不适</span>中，并且`);
					if (slave.bellyPreg > 100) {
						r.push(`等不及${slave.pregType > 1 ? "these children" : "this child"}出生了。`);
					} else {
						r.push(`害怕不得不用它干活。`);
					}
					if (slave.pregControl === GestationDrug.SLOW && totalInt >= -50) {
						r.push(`${His}减缓的妊娠速度让${his}的身体有更多时间适应${his}的孕态，缓解了${his}的一些担忧。`);
						slave.devotion -= 1;
					} else {
						slave.devotion -= 2;
					}
				}
			}
			healthDamage(slave, (2 / bellyBand));
			if (slave.geneticQuirks.uterineHypersensitivity === 2) {
				if (V.geneticMappingUpgrade > 0) {
					r.push(`${His}的基因天赋帮助${his}的身体迅速适应这种压力。`);
				}
				slave.pregAdaptation += 2;
			} else {
				slave.pregAdaptation += .2;
			}
		} else if (slave.belly > (slave.pregAdaptation * 750)) {
			if (slave.geneticQuirks.uterineHypersensitivity === 2) {
				if (V.geneticMappingUpgrade > 0) {
					r.push(`${His}的基因天赋帮助${his}的身体迅速适应${his}的妊娠。`);
				}
				slave.pregAdaptation += 1;
			} else {
				slave.pregAdaptation += .1;
			}
		}
		if (slave.geneMods.progenitor === 1 && slave.belly > (slave.pregAdaptation * 750)) {
			r.push(`${His}经过基因改造的身体迅速适应了${his}加重的身孕。`);
			slave.pregAdaptation += 1;
		}
		if (slave.wombImplant === "restraint" && slave.belly >= 400000) {
			r.push(`植入${his}子宫壁的网片已接近极限，<span class="health dec">开始勒住</span>它本应支撑的器官。虽然它目前结构仍然完好，但它的扩张能力有限，再扩张就会失效。`);
			healthDamage(slave, 15);
		}

		if (V.seeExtreme === 1 && V.dangerousPregnancy === 1 && slave.geneMods.rapidCellGrowth !== 1 && slave.bellyPreg >= 100000 && slave.belly > (slave.pregAdaptation * 3200) && (slave.bellyPreg >= 500000 || slave.wombImplant !== "restraint")) {
			if (slave.assignment === Job.CLINIC) {
				if (S.Nurse) {
					r.push(`${V.clinicName}的护士${S.Nurse.slaveName}反应迅速，曾多次救下${his}的性命。<span class="health dec">${His}的子宫正在破裂！</span>`);
				} else {
					r.push(`Automatic monitors in ${V.clinicName} detected critical pressure and called junior medical staff. They managed to hold ${him} together, for now; <span class="health dec">${his} womb is breaking!</span>`);
				}
			} else if (slave.assignment === Job.DAIRY && V.dairyPregSetting === 3) {
				r.push(`Automatic monitors in ${his} harness detected ${his} 子宫已达到临界质量，并应用了特殊的自适应腹部束带来支撑 <span class="health dec">${his} breaking womb</span> together.`);
			}
		}

		/* body inconvenience */
		if (slave.fuckdoll !== 0 && slave.fetish !== Fetish.MINDBROKEN && isSlaveAvailable(slave)) {
			const belly = bellyAdjective(slave);
			if (slave.physicalAge < 4) {
				if (slave.belly >= 150000) {
					r.push(`${His} ${belly} 的肚子大到让 ${his} 的身体显得渺小。${He}`);
					if (slave.sexualFlaw === SexualFlaw.BREEDER && slave.preg > 0) {
						r.push(`enjoys`);
					} else {
						r.push(`别无选择，只能接受`);
					}
					r.push(`成为${his}腹部的陪衬。`);
				} else if (slave.belly >= 100000) {
					r.push(`${His} ${belly}的肚子大得垂到了地面`);
					if (hasAnyLegs(slave)) {
						r.push(`即使 ${he} 站着，`);
					} else {
						r.push(`无论${he}如何休息，`);
					}
					r.push(`为${his}娇小的身体减轻负担。`);
					if (canMove(slave)) {
						if (slave.sexualFlaw === SexualFlaw.BREEDER && slave.preg > 0) {
							r.push(`当你正过着孕育满腹婴儿的生育者之梦时，这种不便微不足道。`);
						} else if (slave.devotion <= 50) {
							r.push(`${He}觉得拖着它走<span class="devotion dec">有些烦人。</span>`);
							slave.devotion -= 1;
						} else {
							r.push(`${He}倒不介意，因为这比试着摇摇摆摆地走要轻松得多。`);
						}
					}
				} else if (slave.belly >= 30000) {
					if (canWalk(slave)) {
						r.push(`${His} ${belly}的肚子大得令人衰弱。${He}几乎只能摇摇晃晃地走，即便如此，也免不了撞到`);
						if (slave.sexualFlaw === SexualFlaw.BREEDER && slave.preg > 0) {
							r.push(`事情。当你正实现着成为怀满婴儿的繁育者的梦想时，这些烦恼微不足道。`);
						} else if (slave.devotion <= 50) {
							r.push(`东西，让${him} <span class="devotion dec">极其恼火</span>，因为${he}就这样度过${his}一天。`);
							slave.devotion -= 4;
						} else {
							r.push(`事情，但很快就努力补救以让你开心。`);
						}
					}
				} else if (slave.belly >= 10000) {
					if (canWalk(slave)) {
						r.push(`${His} ${belly} 的腹部从${his}纤细的身躯上极其明显地凸出`);
						if (slave.sexualFlaw === SexualFlaw.BREEDER && slave.preg > 0) {
							r.push(`体型，但体内孕育的生命让这对${him}来说也还可以接受。`);
						} else if (slave.devotion <= 50) {
							r.push(`体型使 ${him} <span class="devotion dec">沮丧</span>，因为 ${he} 正尽 ${his} 最大努力不去撞到东西。`);
							slave.devotion -= 2;
						} else {
							r.push(`形态，但${he}出于对你的忠诚而承受着。`);
						}
					}
				}
			} else if (slave.physicalAge < 13) {
				if (slave.belly >= 300000) {
					r.push(`${His} ${belly} 的肚子大到让 ${his} 的身体显得渺小。${He}`);
					if (slave.sexualFlaw === SexualFlaw.BREEDER && slave.preg > 0) {
						r.push(`enjoys`);
					} else {
						r.push(`别无选择，只能接受`);
					}
					r.push(`成为${his}腹部的陪衬。`);
				} else if (slave.belly >= 200000) {
					r.push(`${His} ${belly}的肚子大得垂到了地面`);
					if (hasAnyLegs(slave)) {
						r.push(`即使 ${he} 站着，`);
					} else {
						r.push(`无论${he}如何休息，`);
					}
					r.push(`减轻${his}年轻身材的负担。`);
					if (canMove(slave)) {
						if (slave.sexualFlaw === SexualFlaw.BREEDER && slave.preg > 0) {
							r.push(`当你正过着孕育满腹婴儿的生育者之梦时，这种不便微不足道。`);
						} else if (slave.devotion <= 50) {
							r.push(`${He}觉得拖着它走<span class="devotion dec">有些烦人。</span>`);
							slave.devotion -= 1;
						} else {
							r.push(`虽然这很烦人，但你的意志压过了${his}的意见。`);
						}
					}
				} else if (slave.belly >= 120000) {
					if (canWalk(slave)) {
						r.push(`${His} ${belly}的肚子大得令人衰弱。${He}几乎只能摇摇晃晃地走，即便如此，也免不了撞到`);
						if (slave.sexualFlaw === SexualFlaw.BREEDER && slave.preg > 0) {
							r.push(`事情。当你正实现着成为怀满婴儿的繁育者的梦想时，这些烦恼微不足道。`);
						} else if (slave.devotion <= 50) {
							r.push(`这些事情，让${him}在一天结束时<span class="devotion dec">过度沮丧</span>且闷闷不乐。`);
							slave.devotion -= 4;
						} else {
							r.push(`事情，但接受了这是你为${him}选择的生活。`);
						}
					}
				} else if (slave.belly >= 60000) {
					if (canWalk(slave)) {
						r.push(`${His} ${belly}的肚子对${his}年轻的身材来说很麻烦。每走一步都缓慢沉重，${he}还得小心不要撞到任何东西。`);
						if (slave.sexualFlaw === SexualFlaw.BREEDER && slave.preg > 0) {
							r.push(`然而，当你正实现成为腹中满是婴儿的繁殖者的梦想时，这些不便根本不算什么。`);
						} else if (slave.devotion <= 50) {
							r.push(`${His}的日常生活<span class="devotion dec">充满烦恼</span>，${he}只能艰难地熬着。`);
							slave.devotion -= 4;
						} else {
							r.push(`然而，${he}为被您养成这般圆润而感到自豪，所以${he}将${his}想法留给了${himself}。`);
						}
					}
				} else if (slave.belly >= 12000) {
					if (canWalk(slave)) {
						r.push(`${His} ${belly} 的腹部从${his}年轻的身躯上沉重地凸出`);
						if (slave.sexualFlaw === SexualFlaw.BREEDER && slave.preg > 0) {
							r.push(`体型，但体内孕育的生命让这对${him}来说也还可以接受。`);
						} else if (slave.devotion <= 50) {
							r.push(`这副身躯让 ${him} 感到 <span class="devotion dec">沮丧</span>，因为 ${he} 竭尽${his}全力想带着它移动。`);
							slave.devotion -= 2;
						} else {
							r.push(`身形，但${he}出于对你的忠诚而承受着。`);
						}
					}
				}
			} else if (slave.physicalAge < 18) {
				if (slave.belly >= 600000) {
					r.push(`${His} ${belly} 的肚子大到让 ${his} 的身体显得渺小。${He}`);
					if (slave.sexualFlaw === SexualFlaw.BREEDER && slave.preg > 0) {
						r.push(`enjoys`);
					} else {
						r.push(`别无选择，只能接受`);
					}
					r.push(`成为${his}腹部的陪衬。`);
				} else if (slave.belly >= 300000) {
					r.push(`${His} ${belly}的肚子大得垂到了地面`);
					if (hasAnyLegs(slave)) {
						r.push(`即使 ${he} 站着，`);
					} else {
						r.push(`无论${he}如何休息，`);
					}
					r.push(`减轻${his}身体的负担。`);
					if (canMove(slave)) {
						if (slave.sexualFlaw === SexualFlaw.BREEDER && slave.preg > 0) {
							r.push(`当你正过着孕育满腹婴儿的生育者之梦时，这种不便微不足道。`);
						} else if (slave.devotion <= 50) {
							r.push(`${He} 觉得一路拖着它 <span class="devotion dec">是个痛苦的问题。</span>`);
							slave.devotion -= 5;
						} else {
							r.push(`虽然移动它是个问题，${he}还是为你努力克服了。`);
						}
					}
				} else if (slave.belly >= 200000) {
					if (canWalk(slave)) {
						r.push(`${His}${belly}的肚子大得令人衰弱。${He}几乎只能摇摇晃晃地走，即便这样，也几乎不可能避免`);
						if (slave.sexualFlaw === SexualFlaw.BREEDER && slave.preg > 0) {
							r.push(`但这不重要，当你怀着这么沉的孩子时，你自豪地承受着这些。`);
						} else if (slave.devotion <= 50) {
							r.push(`事情，让${him}到一天结束时<span class="devotion dec">过度挫败</span>，还有点被粗暴对待。`);
							slave.devotion -= 4;
						} else {
							r.push(`但这不重要，如果你喜欢挂在 ${his} 身上的巨大圆球，那 ${he} 也喜欢。`);
						}
					}
				} else if (slave.belly >= 80000) {
					if (canWalk(slave)) {
						r.push(`${His} ${belly}的肚子对${him}来说很麻烦。每走一步都缓慢而沉重，${he}还得小心不要撞到任何东西。`);
						if (slave.sexualFlaw === SexualFlaw.BREEDER && slave.preg > 0) {
							r.push(`然而，当你怀孕的程度超过旧世界任何女人时，这些不便都不算什么。`);
						} else if (slave.devotion <= 50) {
							r.push(`${His}的日常生活<span class="devotion dec">十分悲惨</span>，因为${he}连最简单的任务都做得很吃力。`);
							slave.devotion -= 4;
						} else {
							r.push(`然而，${he}为自己被你养得如此又大又圆而感到自豪，所以${he}把${his}想法藏在${himself}心里。`);
						}
					}
				} else if (slave.belly >= 30000) {
					if (canWalk(slave)) {
						r.push(`${His} ${belly} 的腹部因${his}而沉重前凸`);
						if (slave.sexualFlaw === SexualFlaw.BREEDER && slave.preg > 0) {
							r.push(`体型，但如此充满生机对${him}来说真是奇妙。`);
						} else if (slave.devotion <= 50) {
							r.push(`框架让${him}<span class="devotion dec">沮丧</span>，因为${he}经常用它撞到东西。`);
							slave.devotion -= 2;
						} else {
							r.push(`身形，但${he}出于对你的忠诚而承受着。`);
						}
					}
				}
			} else {
				if (slave.belly >= 1500000) {
					r.push(`${His} ${belly} 的肚子大到让 ${his} 的身体显得渺小。${He}`);
					if (slave.sexualFlaw === SexualFlaw.BREEDER && slave.preg > 0) {
						r.push(`enjoys`);
					} else {
						r.push(`别无选择，只能接受`);
					}
					r.push(`成为${his}腹部的陪衬。`);
				} else if (slave.belly >= 1000000) {
					r.push(`${His} ${belly}的肚子大得垂到了地面`);
					if (hasAnyLegs(slave)) {
						r.push(`即使 ${he} 站着，`);
					} else {
						r.push(`无论${he}如何休息，`);
					}
					r.push(`减轻${his}身体的负担。`);
					if (canMove(slave)) {
						if (slave.sexualFlaw === SexualFlaw.BREEDER && slave.preg > 0) {
							r.push(`当你正过着孕育满腹婴儿的生育者之梦时，这种不便微不足道。`);
						} else if (slave.devotion <= 50) {
							r.push(`${He} 觉得一路拖着它 <span class="devotion dec">是个痛苦的问题。</span>`);
							slave.devotion -= 5;
						} else {
							r.push(`虽然移动它是个问题，${he}还是为你努力克服了。`);
						}
					}
				} else if (slave.belly >= 300000) {
					if (canWalk(slave)) {
						r.push(`${His}${belly}的肚子大得令人衰弱。${He}几乎只能摇摇晃晃地走，即便这样，也几乎不可能避免`);
						if (slave.sexualFlaw === SexualFlaw.BREEDER && slave.preg > 0) {
							r.push(`但这不重要，当你怀着这么沉的孩子时，你自豪地承受着这些。`);
						} else if (slave.devotion <= 50) {
							r.push(`事情，让${him}到一天结束时<span class="devotion dec">过度挫败</span>，还有点被粗暴对待。`);
							slave.devotion -= 4;
						} else {
							r.push(`但这不重要，如果你喜欢挂在 ${his} 身上的巨大圆球，那 ${he} 也喜欢。`);
						}
					}
				} else if (slave.belly >= 150000) {
					if (canWalk(slave)) {
						r.push(`${His} ${belly}的肚子对${him}来说很麻烦。每走一步都缓慢而沉重，${he}还得小心不要撞到任何东西。`);
						if (slave.sexualFlaw === SexualFlaw.BREEDER && slave.preg > 0) {
							r.push(`然而，当你怀孕的程度超过旧世界任何女人时，这些不便都不算什么。`);
						} else if (slave.devotion <= 50) {
							r.push(`${His}的日常生活<span class="devotion dec">十分悲惨</span>，因为${he}连最简单的任务都做得很吃力。`);
							slave.devotion -= 4;
						} else {
							r.push(`然而，${he}为自己被你养得如此又大又圆而感到自豪，所以${he}把${his}想法藏在${himself}心里。`);
						}
					}
				} else if (slave.belly >= 75000) {
					if (canWalk(slave)) {
						r.push(`${His} ${belly} 的腹部因${his}而沉重前凸`);
						if (slave.sexualFlaw === SexualFlaw.BREEDER && slave.preg > 0) {
							r.push(`体型，但如此充满生机对${him}来说真是奇妙。`);
						} else if (slave.devotion <= 50) {
							r.push(`框架让${him}<span class="devotion dec">沮丧</span>，因为${he}经常用它撞到东西。`);
							slave.devotion -= 2;
						} else {
							r.push(`身形，但${he}出于对你的忠诚而承受着。`);
						}
					}
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function bellyAccessibility(slave) {
		if (slave.bellyPreg >= 100000) {
			if (V.pregAccessibility === 1) {
				if (slave.devotion > 20) {
					r.push(`${He}<span class="trust inc">感激</span>你提供适合重度怀孕生活的居住空间。`);
					slave.trust += 1;
				}
			} else {
				r.push(`${His}的巨腹怀孕让生活成了一种挣扎：`);
				if (V.buttAccessibility === 1 || V.boobAccessibility === 1 || V.ballsAccessibility === 1) {
					r.push(`${he} 使用电器和家具时有困难，还总是撞到东西，但至少门已经为你的其他奴隶拓宽过了。`);
				} else {
					r.push(`${he}勉强能挤过门，使用电器和家具都很困难，还经常撞到东西。`);
				}
				if (slave.sexualFlaw === SexualFlaw.BREEDER) {
					r.push(`但这一切只会助长${his}成为繁殖者的执念。`);
				} else if (slave.devotion > 50) {
					r.push(`由于${he}忠于你，${he}只会尽力做好${his}。`);
				} else if (slave.trust >= -20) {
					r.push(`这种折磨使${him} <span class="trust dec">更不信任</span>你愿意照顾${him}。`);
					slave.trust -= 2;
				} else {
					r.push(`${He}已经相信您有能力折磨${him}，因此这份证明您漠不关心的证据<span class="devotion dec">每天都令${him}</span>愤怒。`);
					slave.devotion -= 2;
				}
			}
		}
		if (slave.bellyImplant >= 100000) {
			if (V.pregAccessibility === 1) {
				if (slave.devotion > 20) {
					r.push(`${He}对你<span class="trust inc">心存感激</span>，因为你提供了适合大肚子生活的居住空间。`);
					slave.trust += 1;
				}
			} else {
				r.push(`${His} 巨大的肚子让生活变得艰难：`);
				if (V.buttAccessibility === 1 || V.boobAccessibility === 1 || V.ballsAccessibility === 1) {
					r.push(`${he} 使用电器和家具时有困难，还总是撞到东西，但至少门已经为你的其他奴隶拓宽过了。`);
				} else {
					r.push(`${he}勉强能挤过门，使用电器和家具都很困难，还经常撞到东西。`);
				}
				if (slave.devotion > 40) {
					r.push(`由于${he}忠于你，${he}只会尽力做好${his}。`);
				} else if (slave.trust >= -20) {
					r.push(`这种折磨使${him} <span class="trust dec">更不信任</span>你愿意照顾${him}。`);
					slave.trust -= 2;
				} else {
					r.push(`${He}已经相信您有能力折磨${him}，因此这份证明您漠不关心的证据<span class="devotion dec">每天都令${him}</span>愤怒。`);
					slave.devotion -= 2;
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function hugeDick(slave) {
		if (canMove(slave)) {
			if (slave.dick >= 30) {
				if (slave.devotion <= 50) {
					r.push(`${His} 硕大的阴茎即使在 ${he} 站立时也搁在地板上。${He} 觉得移动起来 <span class="devotion dec">很可怕</span>，因为 ${he} 会一路拖着 ${his} 阴茎。`);
					slave.devotion -= 3;
				} else {
					r.push(`${His} 巨大的阴茎即使在 ${he} 站立时也会落在地上。 ${He} 仔细关注着 ${he} 的动作，以保持它对你的完美状态。`);
				}
			} else if (slave.dick > 20) {
				if (slave.devotion <= 50) {
					r.push(`${His}巨大的阴茎对${him}来说<span class="devotion dec">非常不舒服</span>，难以拖动。`);
					slave.devotion -= 2;
				} else {
					r.push(`${His}巨大的阴茎对 ${him}来说移动起来很不舒服，但 ${he}出于对你的奉献，承受着它的重量。`);
				}
			} else if (slave.dick >= 10) {
				if (canWalk(slave)) {
					if (slave.devotion <= 50) {
						r.push(`${His} 巨大的阴茎让 ${his} 的身体<span class="devotion dec">很不舒服</span>。`);
						slave.devotion -= 1;
					} else {
						r.push(`${He}似乎无法适应${his}巨大的阴茎，但${he}出于忠诚一直将它保持在${himself}。`);
					}
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function dickAccessibility(slave) {
		if (slave.dick >= 20) {
			if (V.dickAccessibility === 1) {
				if (slave.devotion > 20) {
					r.push(`${He}对你<span class="trust inc">心存感激</span>，因为你提供了适合巨大阴茎生活的居住空间。`);
					slave.trust += 1;
				}
			} else if (canMove(slave)) {
				r.push(`${His} 巨大的阴茎让生活变得艰难：${he} 必须拖着它移动，当 ${he} 移动时，难以适应床铺和坐在椅子上，而且必须不断确保 ${his} 的阴茎不会卡在门里。`);
				if (slave.devotion > 50) {
					r.push(`由于${he}忠于你，${he}只会尽力做好${his}。`);
				} else if (slave.trust >= -20) {
					r.push(`这种折磨使${him} <span class="trust dec">更不信任</span>你愿意照顾${him}。`);
					slave.trust -= 2;
				} else {
					r.push(`${He}已经相信您有能力折磨${him}，因此这份证明您漠不关心的证据<span class="devotion dec">每天都令${him}</span>愤怒。`);
					slave.devotion -= 3;
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function hugeBalls(slave) {
		if (canMove(slave) && slave.scrotum > 0) {
			if (slave.balls > 90) {
				r.push(`${His} 巨大的睾丸在 ${he} 站立时仍垂在地面上。`);
				if (slave.devotion <= 50) {
					r.push(`${He}觉得带着它们<span class="devotion dec">很烦人</span>。`);
					slave.devotion -= 1;
				} else {
					r.push(`它们有时有些烦人，但${he}自豪地承载着它们。`);
				}
			} else if (slave.balls > 50) {
				if (slave.devotion <= 50) {
					r.push(`${His}巨大的睾丸对${him}来说搬运起来<span class="devotion dec">非常不舒服</span>。`);
					slave.devotion -= 2;
				} else {
					r.push(`${He}觉得${his}巨大的睾丸有点不舒服，但${he}出于对你的忠诚承受着它们的重量。`);
				}
			} else if (slave.balls > 25) {
				if (slave.devotion <= 50) {
					r.push(`${His}巨大的睾丸<span class="devotion dec">令人不适</span>，对${his}的身体来说。`);
					slave.devotion -= 1;
				} else {
					r.push(`${He}似乎无法适应${his}巨大的睾丸，但${he}出于忠诚只保留了${himself}。`);
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function ballsAccessibility(slave) {
		if (slave.balls > 90 && slave.scrotum > 0) {
			if (V.ballsAccessibility === 1) {
				if (slave.devotion > 20) {
					r.push(`${He}对你<span class="trust inc">心怀感激</span>，因为你提供了适应巨大睾丸生活的居住空间。`);
					slave.trust += 1;
				}
			} else if (canMove(slave)) {
				r.push(`${His} 巨大的睾丸让生活变得艰难：`);
				if (V.buttAccessibility === 1 || V.pregAccessibility === 1 || V.boobAccessibility === 1) {
					r.push(`${he}使用器具和家具都很困难，还得时刻留意别让东西撞到${his}过于敏感的睾丸，不过至少门已经为你的其他奴隶拓宽过了。`);
				} else {
					r.push(`${he}勉强能穿过门，使用家电和家具都很困难，而且必须时刻注意不要让东西撞到${his}过度敏感的睾丸。`);
				}
				if (slave.devotion > 50) {
					r.push(`由于${he}忠于你，${he}只会尽力做好${his}。`);
				} else if (slave.trust >= -20) {
					r.push(`这种折磨使${him} <span class="trust dec">更不信任</span>你愿意照顾${him}。`);
					slave.trust -= 2;
				} else {
					r.push(`${He}已经相信您有能力折磨${him}，因此这份证明您漠不关心的证据<span class="devotion dec">每天都令${him}</span>愤怒。`);
					slave.devotion -= 3;
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function hugeHips(slave) {
		if (canWalk(slave)) {
			if (slave.hips > 2) {
				r.push(`${His}宽得异乎寻常的臀部让走路变得困难。${He}几乎每走一步都得诱惑地左右摆动臀部，而${he}还不断用臀部撞到东西。`);
				if (slave.sexualFlaw === SexualFlaw.BREEDER) {
					r.push(`${He}<span class="devotion inc">很喜欢</span>${his}那宽大的身体几乎就是在宣告“生育女神”。`);
					slave.devotion += 1;
				} else if (slave.devotion > 50) {
					r.push(`既然${he}忠于你，${he}便拥抱${his}宽阔的身体，并竭尽${he}所能向你展示。`);
				} else if (slave.devotion >= -20) {
					r.push(`这种步态让${him}感觉像一个巨大的妓女，<span class="devotion inc">增加了${his}的顺从性。</span>`);
					slave.devotion += 2;
				} else {
					r.push(`${He}讨厌${he}被迫承受如此怪异的臀部，并且<span class="devotion dec">把每一次绊倒、撞到东西和用臀部撞到奴隶都归咎于你</span>`);
					slave.devotion -= 3;
				}
			}
		} else if (slave.sexualFlaw === SexualFlaw.BREEDER && slave.hips > 2) {
			r.push(`${He}<span class="devotion inc">很喜欢</span>${his}那宽大的身体几乎就是在宣告“生育女神”。`);
			slave.devotion += 1;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function hugeButt(slave) {
		if (canWalk(slave)) {
			if (slave.butt > 15) {
				r.push(`${His}的屁股对${him}来说是巨大的负担。${He}害怕走过狭窄的走廊，也害怕早上穿衣服。`);
				if (FutureSocieties.isActive('FSAssetExpansionist') && (slave.behavioralFlaw === BehavioralFlaw.ARROGANT || slave.behavioralQuirk === BehavioralQuirk.CONFIDENT)) {
					if (slave.behavioralFlaw === BehavioralFlaw.ARROGANT) {
						r.push(`然而，你的生态建筑忍不住崇拜像 ${hers} 这样宽阔的屁股，<span class="trust inc">让 ${him} 的自负</span> 足以与 ${his} 臀部匹敌。`);
						slave.trust += 3;
					} else if (slave.behavioralQuirk === BehavioralQuirk.CONFIDENT) {
						r.push(`不过，你的生态建筑群忍不住崇拜像${hers}这样宽大的屁股，所以大体上算是扯平了。`);
					}
				} else if (slave.devotion <= 50) {
					r.push(`${He} 过着一种 <span class="devotion dec">苦恼</span> 的生活，总因为 ${his} 神级的屁股而撞翻东西、撞到人、卡在椅子里。`);
					slave.devotion -= 2;
				} else {
					r.push(`${He}过着充满小烦恼的生活：撞翻东西、撞到人，还因为${his}那神级的屁股而卡在椅子里，但出于忠诚，${He}自豪地忍受着这一切。`);
				}
			} else if (slave.butt > 10) {
				r.push(`${His}臀部已经变得极其巨大。`);
				if (FutureSocieties.isActive('FSAssetExpansionist') && (slave.behavioralFlaw === BehavioralFlaw.ARROGANT || slave.behavioralQuirk === BehavioralQuirk.CONFIDENT)) {
					if (slave.behavioralFlaw === BehavioralFlaw.ARROGANT) {
						r.push(`你的生态建筑颂扬像 ${hers} 一样巨大的屁股，<span class="trust inc">使 ${his} 的自负</span> 膨胀得几乎与 ${his} 臀部一样大。`);
						slave.trust += 2;
					} else if (slave.behavioralQuirk === BehavioralQuirk.CONFIDENT) {
						r.push(`你的生态建筑崇尚像${hers}那么大的屁股，所以那些小烦恼似乎也没那么糟了。`);
					}
				} else if (slave.devotion <= 50) {
					r.push(`${He} 觉得与之共同生活是 <span class="devotion dec">巨大的麻烦</span>。`);
					slave.devotion -= 1;
				} else {
					r.push(`${He}觉得和它一起生活极其麻烦，但出于对你的忠诚还是照做了。`);
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function buttAccessibility(slave) {
		if (slave.butt > 15) {
			if (V.buttAccessibility === 1) {
				if (slave.devotion > 20) {
					r.push(`${He} 对你 <span class="trust inc">心怀感激</span>，因为你提供了适合臀部赘肉过多者生活的居住空间。`);
					slave.trust += 1;
				}
			} else {
				r.push(`${His}的巨臀让生活成了一种挣扎：`);
				if (V.ballsAccessibility === 1 || V.pregAccessibility === 1 || V.boobAccessibility === 1) {
					r.push(`${he}使用家具很困难，还总是撞到东西，但至少门已经为你的其他奴隶加宽过了。`);
				} else {
					r.push(`${he} 勉强能挤过门，使用家具很困难，还总是撞到东西。`);
				}
				if (slave.devotion > 50) {
					r.push(`由于${he}忠于你，${he}只会尽力做好${his}。`);
				} else if (slave.trust >= -20) {
					r.push(`这种折磨使${him} <span class="trust dec">更不信任</span>你愿意照顾${him}。`);
					slave.trust -= 1;
				} else {
					r.push(`${He}已经相信您有能力折磨${him}，因此这份证明您漠不关心的证据<span class="devotion dec">每天都令${him}</span>愤怒。`);
					slave.devotion -= 2;
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function healthBlips(slave) {
		if (V.curativeSideEffects !== 0) {
			if (slave.chem > 10) {
				if (random(1, 200) < slave.chem + slave.physicalAge - slave.health.condition - (5 * slave.curatives)) {
					const effect = random(1, 10);
					healthDamage(slave, 10);
					switch (effect) {
						case 1:
							r.push(`常规的医学扫描检测到 ${his} 乳房中有一个小的良性肿块。自动手术将其移除，仅造成 <span class="health dec">轻微的健康影响，</span>`);
							break;
						case 2:
							r.push(`常规医学扫描发现了一个小型的良性增生`);
							if (slave.ovaries === 1) {
								r.push(`在${his}的一个卵巢上。`);
							} else if (slave.balls > 0) {
								r.push(`${his}的一颗睾丸里。`);
							} else {
								r.push(`in ${his} abdomen.`);
							}
							r.push(`自动手术将其移除，仅带来<span class="health dec">轻微的健康影响，</span>`);
							break;
						case 3:
							r.push(`${He}某天早上经历了一次严重得令人不安的恐慌发作。在<span class="health dec">少量药物</span>的作用下缓解了，`);
							break;
						case 4:
							r.push(`${He}遭受一连串剧烈头痛。服用<span class="health dec">少量药物</span>后便缓解了`);
							break;
						case 5:
							r.push(`${He} 本周反复恶心。用<span class="health dec">少量药物</span>后便缓解了。`);
							break;
						case 6:
							r.push(`${He}本周数次经历严重得令人不安的夜惊。<span class="health dec">少量药物</span>缓解了它们，`);
							break;
						case 7:
							r.push(`一次常规医疗扫描检测到 ${his} 的心脏有轻微心律失常。<span class="health dec">小剂量的药物</span> 解决了这个问题，`);
							break;
						case 8:
							r.push(`当${his}的血液凝结时间异常地长时，一处微不足道的伤口变得严重起来。自动手术机把${him}修补好，只留下<span class="health dec">轻微的健康后果，</span>`);
							break;
						case 9:
							r.push(`一条难看的新血管在${his} ${slave.skin}的皮肤下显现出来。自动手术将其切除，仅造成<span class="health dec">轻微的健康后果，</span>`);
							break;
						default:
							r.push(`${He}这周似乎<span class="health dec">有点不舒服</span>。${He}很快恢复了，`);
					}
					r.push(`但这很可能是${he}接受的重度药物治疗的副作用。`);
					if (V.arcologies[0].FSBodyPuristLaw === 1) {
						r.push(`你的社会对预防此类事情的关注开始见效，但像${he}遭受的这种长期损伤需要时间才能自行恢复。`);
					} else if (V.healthyDrugsUpgrade === 1) {
						r.push(`你提供无负面副作用药物治疗的努力开始见效，但像${he}所受的那种长期损伤需要时间才能自行恢复。`);
					}
				}
			}
		}

		if (slave.weight > 190) {
			if (slave.curatives !== 1) {
				r.push(`${His} 极度肥胖<span class="health dec">直接影响</span> ${his}的健康。`);
				healthDamage(slave, 2);
			}
			if (random(1, 200) < 5) {
				r.push(`${He}本周因${his}体重出现了<span class="health dec">严重的健康并发症</span>。经过大范围手术后，${his}的健康状况稳定了下来，但${his}能否存活尚不确定。`);
				healthDamage(slave, 80);
			}
		} else if (slave.weight > 160) {
			if (slave.curatives !== 1) {
				r.push(`${His} 的肥胖 <span class="health dec">直接影响</span> ${his} 的健康。`);
				healthDamage(slave, 1);
			}
			if (random(1, 200) < 5) {
				r.push(`${He}本周因${his}体重出现了<span class="health dec">严重的健康并发症</span>。经过大范围手术后，${his}的健康状况稳定了下来。`);
				healthDamage(slave, 40);
			}
		} else if (slave.weight > 130) {
			if (random(1, 200) < 5) {
				r.push(`${He}本周因${his}体重出现了<span class="health dec">严重的健康并发症</span>。经过一段时间的休息，${he}康复了。`);
				healthDamage(slave, 20);
			}
		} else if (slave.weight > 95) {
			if (random(1, 200) < 5) {
				r.push(`${He}本周因${his}体重出现了<span class="health dec">轻微的健康并发症</span>。经过一段时间的休息，${he}康复了。`);
				healthDamage(slave, 5);
			}
		}
	}
};
