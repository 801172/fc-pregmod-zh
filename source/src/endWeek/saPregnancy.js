// cSpell:ignore tribs

/**
 * @param {FC.ReportSlave} slave
 * @returns {string}
 */
App.SlaveAssignment.pregnancy = function saPregnancy(slave) {
	/** @type {string[]} */
	const r = [];

	const gigantomastiaMod = getMastiaMod(slave);
	const rearQuirk = slave.geneticQuirks.rearLipedema === 2 ? 2 : 0;
	const uterineHypersensitivityMod = slave.geneticQuirks.uterineHypersensitivity === 2 ? 2 : 1;

	const {
		he, him, his, himself, girl, He, His, wife
	} = getPronouns(slave);

	if (slave.preg > 0) {
		pregnancyEffects(slave);
	}
	if (V.seePreg !== 0) {
		preconception(slave);
		pregnancySanityCheck(slave);
	}

	return r.join(" ");

	/**
	 * @param {FC.ReportSlave} slave
	 *
	 */
	function pregnancyEffects(slave) {
		pregnancyDiscovery(slave);
		if (slave.fuckdoll === 0 && slave.fetish !== Fetish.MINDBROKEN) {
			pregnancyLibido(slave);
		}
		fetalAdjustment(slave);
		if (slave.preg >= slave.pregData.normalBirth / 4) {
			pregnancyAdjustments(slave);
			if (slave.fuckdoll === 0 && slave.fetish !== Fetish.MINDBROKEN) {
				pregnancyMentalEffects(slave);
			}
			pregnancyPhysicalEffects(slave);
		}
		if (slave.pregType === 0) { // Catch for strange cases - now with checking.
			failSafe(slave);
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function pregnancyDiscovery(slave) {
		// TODO: Handle when preg unknown
		if (slave.preg === slave.pregData.normalBirth / 8) { /* BAD design - with speed control drugs and animal pregnancy 5th week can be not integer value, and block will be skipped as it's will be not strict == */
			// Perhaps a specific value assigned to the pregData? Only human will need to do it.
			if (slave.womb[slave.womb.length - 1].motherID === SID.PC) { // if the PC is the real mother (transferred the ova)
				if (slave.womb[slave.womb.length - 1].fatherID > 0) {
					actX(findFather(slave.womb[slave.womb.length - 1].fatherID), "PCKnockedUp");
				}
			} else if (slave.womb[slave.womb.length - 1].motherID !== slave.ID) { // if another slave is the real mother (transferred the ova)
				if (slave.womb[slave.womb.length - 1].fatherID === SID.PC) { // if PC is the father
					V.PC.counter.slavesKnockedUp++;
					let realMommy = findFather(slave.womb[slave.womb.length - 1].motherID);
					if (realMommy) {
						realMommy.counter.timesBred++;
					}
				} else if (slave.womb[slave.womb.length - 1].fatherID > 0) {
					let babyDaddy = findFather(slave.womb[slave.womb.length - 1].fatherID);
					if (babyDaddy) {
						babyDaddy.counter.slavesKnockedUp++;
					}
				}
			} else if (slave.pregSource === SID.PC) {
				V.PC.counter.slavesKnockedUp++;
				slave.counter.timesBred++;
			} else if (slave.pregSource > 0) {
				let babyDaddy = findFather(slave.pregSource);
				if (babyDaddy) {
					babyDaddy.counter.slavesKnockedUp++;
				}
			}
		}
		if (slave.bellyPreg >= 1500 && slave.bellyFluid > 2000) {
			if (slave.inflation > 1) {
				r.push(`${He}发现${himself}一次只能让${his}体内容纳<span class="noteworthy">两升${slave.inflationType}，</span>远少于${his}达到胀满所需。`);
			} else {
				r.push(`${His}的身体无法承受体内有这么多${slave.inflationType}，迫使${him}释放${his}的内容物，直到${he}感觉好些。`);
			}
			if (slave.pregKnown === 0) {
				if (V.pregnancyKnown === 0) {
					r.push(`原因？<span class="pregnancy">${He}'s`);
					if (slave.preg > slave.pregData.normalBirth / 4) {
						r.push(`怀孕了，而且已经相当晚期。</span>`);
					} else {
						r.push(`pregnant.</span>`);
					}
					discoverPregnancy(slave, true);
				}
			} else {
				r.push(`这种情况很可能会在……期间一直如此 ${his}怀孕。`);
			}
		}
	}


	/**
	 * @param {FC.SlaveState} slave
	 */
	function slowLibidoIncrease(slave) {
		if (slave.preg > slave.pregData.normalBirth / 4) {
			r.push(`${His}新近怀孕令${him}兴奋，并<span class="libido inc">使${his}的性欲非常缓慢地改善。</span>`);
			slave.energy += 1;
		} else if (slave.preg <= slave.pregData.normalBirth / 4 && slave.preg > slave.pregData.normalBirth / 13.33) {
			r.push(`早孕期的种种艰辛似乎并不会降低 ${his}性欲。如果有什么不同的话，似乎反而更加兴奋 ${him}.`);
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function pregnancyLibido(slave) {
		if (slave.geneticQuirks.uterineHypersensitivity === 2 && V.geneticMappingUpgrade > 0) {
			if (slave.preg >= slave.pregData.normalBirth) {
				r.push(`${He}'已足月，而且从未如此欲火中烧。 ${His}子宫高敏感性合并 ${his} 饱满的子宫与即将到来的分娩赋予了一种 <span class="libido inc">huge improvement in ${his} 性欲.</span>`);
				slave.energy += 7;
			} else if (slave.preg > slave.pregData.normalBirth / 1.33) {
				r.push(`怀着大肚子且子宫高度敏感会带来一种 <span class="libido inc">improvement in ${his} 性欲.</span>`);
				slave.energy += 5;
			} else if (slave.preg > slave.pregData.normalBirth / 2) {
				r.push(`怀孕且子宫高度敏感会带来一种 <span class="libido inc">slow improvement in ${his} 性欲.</span>`);
				slave.energy += 3;
			} else {
				slowLibidoIncrease(slave);
			}
		} else if (slave.fetish === Fetish.PREGNANCY && slave.fetishKnown === 1) {
			if (slave.preg >= slave.pregData.normalBirth) {
				r.push(`${He}'已足月，而且从未如此欲火中烧。 ${His} 怀孕癖结合 ${his} 饱满的肚子赋予了一种 <span class="libido inc">huge improvement in ${his} 性欲.</span>`);
				slave.energy += 5;
			} else if (slave.preg > slave.pregData.normalBirth / 1.33) {
				r.push(`身为怀孕癖者且怀着大肚子会带来一种 <span class="libido inc">improvement in ${his} 性欲.</span>`);
				slave.energy += 3;
			} else if (slave.preg > slave.pregData.normalBirth / 2) {
				r.push(`身为怀孕癖者且怀孕会带来一种 <span class="libido inc">slow improvement in ${his} 性欲.</span>`);
				slave.energy += 2;
			} else {
				slowLibidoIncrease(slave);
			}
		} else if (slave.fetish === Fetish.PREGNANCY) {
			if (slave.preg >= slave.pregData.normalBirth) {
				r.push(`${He}'已足月，而且从未如此欲火中烧。 ${His} 进入晚期妊娠会带来 <span class="libido inc">巨大的提升在 ${his} 性欲.</span>`);
				slave.energy += 5;
			} else if (slave.preg > slave.pregData.normalBirth / 1.33) {
				r.push(`怀孕肚子很大，会让 ${his} 的性欲得到 <span class="libido inc">提升。</span>`);
				slave.energy += 3;
			} else if (slave.preg > slave.pregData.normalBirth / 2) {
				r.push(`怀孕会让 ${his} 的性欲 <span class="libido inc">缓慢提升。</span>`);
				slave.energy += 2;
			} else {
				slowLibidoIncrease(slave);
			}
			if (slave.preg > slave.pregData.normalBirth / 13.33) {
				if (slave.fetish === Fetish.PREGNANCY) {
					r.push(`鉴于 ${his} 的热情，${he} 似乎有 <span class="fetish gain">恋孕癖。</span>`);
					slave.fetishKnown = 1;
				}
			}
		} else if (slave.geneticQuirks.uterineHypersensitivity === 2) {
			if (slave.preg >= slave.pregData.normalBirth) {
				r.push(`${He}'s 已足月且从未如此饥渴难耐，带来一种 <span class="libido inc">巨大的提升在 ${his} 性欲.</span>`);
				slave.energy += 7;
			} else if (slave.preg > slave.pregData.normalBirth / 1.33) {
				r.push(`怀孕肚子很大，会让 ${his} 的性欲得到 <span class="libido inc">提升。</span>`);
				slave.energy += 5;
			} else if (slave.preg > slave.pregData.normalBirth / 2) {
				r.push(`怀孕会让 ${his} 的性欲 <span class="libido inc">缓慢提升。</span>`);
				slave.energy += 3;
			} else {
				slowLibidoIncrease(slave);
			}
		} else { // not pregnancy fetish
			if (slave.energy < 41) {
				if (slave.preg <= slave.pregData.normalBirth / 4 && slave.preg > slave.pregData.normalBirth / 13.33) {
					r.push(`怀孕初期的辛苦会让 ${his} 的性欲 <span class="libido dec">下降。</span>`);
					slave.energy -= 3;
				} else if (slave.preg >= slave.pregData.normalBirth) {
					r.push(`${He} 已足月，觉得自己非常缺乏吸引力，<span class="libido dec">大大抑制了 ${his} 的性欲。</span>`);
					slave.energy -= 4;
				} else if (slave.preg > slave.pregData.normalBirth / 1.33) {
					r.push(`${His} 的怀孕已进入晚期，<span class="libido dec">大大抑制了 ${his} 的性欲。</span>`);
					slave.energy -= 3;
				} else if (slave.preg > slave.pregData.normalBirth / 2) {
					r.push(`${His} 日渐明显的怀孕 <span class="libido dec">抑制了 ${his} 的性欲。</span>`);
					slave.energy -= 2;
				} else if (slave.bellyPreg >= 1500) {
					r.push(`${His} 可见的怀孕导致 ${him} 感到不吸引人，<span class="libido dec">减少了 ${his} 性欲。</span>`);
					slave.energy -= 1;
				}
			} else if (slave.energy < 61) {
				if (slave.preg <= slave.pregData.normalBirth / 4 && slave.preg > slave.pregData.normalBirth / 13.33) {
					r.push(` 怀孕初期的辛苦会 <span class="libido dec">略微降低 ${his} 的性欲。</span>`);
					slave.energy -= 1;
				} else if (slave.preg >= slave.pregData.normalBirth) {
					r.push(`${He} 已足月，<span class="libido inc">比以往任何时候都更饥渴。</span>`);
					slave.energy += 2;
				} else if (slave.preg > slave.pregData.normalBirth / 1.33) {
					r.push(`${His} 发达的怀孕 <span class="libido inc">增加了 ${his} 性欲.</span>`);
					slave.energy += 1;
				}
			} else if (slave.energy < 90) {
				if (slave.preg <= slave.pregData.normalBirth / 4 && slave.preg > slave.pregData.normalBirth / 13.33) {
					r.push(`怀孕初期的辛苦会让 ${his} 的性欲 <span class="libido dec">下降。</span>`);
					slave.energy -= 3;
				} else if (slave.preg >= slave.pregData.normalBirth) {
					r.push(`${He} 已足月，正被 <span class="libido inc">无法满足的性欲所折磨。</span>`);
					slave.energy += 4;
				} else if (slave.preg > slave.pregData.normalBirth / 1.33) {
					r.push(`${His} 晚期妊娠伴随着大幅提升的性欲, <span class="libido inc">大幅增加 ${his} 性欲.</span>`);
					slave.energy += 3;
				} else if (slave.preg > slave.pregData.normalBirth / 2) {
					r.push(`${His} 妊娠进程伴随着性欲的提升, <span class="libido inc">促使 ${his} 性欲.</span>`);
					slave.energy += 2;
				}
			} else {
				if (slave.preg <= slave.pregData.normalBirth / 4 && slave.preg > slave.pregData.normalBirth / 13.33) {
					r.push(`怀孕初期的辛苦会让 ${his} 的性欲 <span class="libido dec">下降。</span>`);
					slave.energy -= 3;
				} else if (slave.preg >= slave.pregData.normalBirth) {
					r.push(`${He} 已足月且 <span class="libido inc">极度亢奋。</span> ${His} 激素和强烈的性欲已经 ${him} 起作用 ${he} 已经九个月没好好做过爱了。`);
					slave.energy += 2;
				} else if (slave.preg > slave.pregData.normalBirth / 1.33) {
					r.push(`${His} 处于怀孕晚期，再加上 ${his} 本就旺盛的性欲，使得 ${him} 每当 ${he} 有空闲就几乎都在乞求做爱。`);
				} else if (slave.preg > slave.pregData.normalBirth / 2) {
					r.push(`${His}怀孕的进展，加上 ${his}已经很高的性欲，使 ${him} 总是渴望做爱。`);
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function fetalAdjustment(slave) {
		const oldCount = slave.pregType;
		if (slave.preg <= 2 && slave.broodmother === 0) {
			fetalSplit(slave, 1000);
			WombCleanYYFetuses(slave);
		}
		if (V.pregnancyMonitoringUpgrade === 1) {
			if (oldCount < slave.pregType) {
				r.push(`在 ${his} 每周检查中，发现 ${his}的子宫里现在比上次检查时多了 <span class="pregnancy"> 枚卵子。</span>`);
			} else if (oldCount > slave.pregType) {
				r.push(`在 ${his} 每周检查中，发现 ${his}的子宫里现在比上次检查时少了 <span class="change negative"> 枚卵子。</span>`);
				if (slave.pregType === 0) {
					r.push(`基本上，<span class="noteworthy">${he}已经不再怀孕了。</span>`);
					TerminatePregnancy(slave);
				}
			}
		} else if (oldCount > slave.pregType && slave.pregType === 0) {
			TerminatePregnancy(slave);
		}
	}

	/**
	 * @param {FC.ReportSlave} slave
	 *
	 */
	function pregnancyAdjustments(slave) {
		if (slave.geneticQuirks.gigantomastia === 3 && random(1, 200) < slave.hormoneBalance) {
			slave.geneticQuirks.gigantomastia = 2;
		}
		if (slave.geneticQuirks.macromastia === 3 && random(1, 200) < slave.hormoneBalance) {
			slave.geneticQuirks.macromastia = 2;
		}
		if (slave.geneticQuirks.galactorrhea === 2 && random(1, 100) < slave.hormoneBalance && slave.lactation === 0) {
			slave.inappropriateLactation = 1;
		}
		if (slave.preg > slave.pregData.normalBirth / 2) {
			if (slave.belly >= 300000) {
				slave.need *= 0.5;
			} else if (slave.belly >= 120000) {
				slave.need *= 0.7;
			} else if (slave.belly >= 60000) {
				slave.need *= 0.9;
			} else {
				slave.need *= 1.5;
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function pregnancyMentalEffects(slave) {
		const child = (slave.pregType > 1 ? "children" : "child");
		const childIs = (slave.pregType > 1 ? "children are" : "child is");

		if (slave.career === "a dairy cow" && slave.devotion <= 50) {
			r.push(`${He}<span class="devotion inc">感到</span>怀孕的重量逐渐增加。${him}, 日渐长大的宝宝意味着更多的乳汁。`);
			slave.devotion += 1;
		} else if (slave.devotion <= 20 && slave.pregSource === SID.PC) {
			r.push(`${He}洋溢着一种对 <span class="devotion dec">revulsion</span> 的感觉，你的 ${childIs}正在你体内成长${his} 身体。`);
			slave.devotion -= 1;
			if (slave.relationship === -3) {
				r.push(`更糟的是，你 <span class="trust dec">被迫 ${him}to marry you</span> and <span class="devotion dec">强奸 ${him}怀孕了。</span>`);
				slave.devotion -= 5;
				slave.trust -= -5;
			}
		} else if (slave.devotion > 50 && slave.pregSource === SID.PC) {
			r.push(`${He} <span class="devotion inc">很喜欢</span>你的 ${childIs} 在 ${him} 体内成长这件事。`);
			slave.devotion += 1;
			if (slave.relationship === -3) {
				r.push(`更糟的是 ${he}是你的 <span class="devotion inc">忠诚的 ${wife}</span> and <span class="trust inc">觉得这是 ${his} 责任</span> to bear your children.`);
				slave.devotion += 5;
				slave.trust += 5;
			}
		}
		if (slave.pregSource === slave.relationshipTarget && slave.relationship > 2) {
			r.push(`${He} 不禁感到 <span class="trust inc">满足</span>，因为正怀着 ${his} 爱人的 ${child}。`);
			slave.trust += 1;
		} else if (slave.pregSource === SID.FUTA) {
			r.push(`${He} can't help but feel <span class="trust inc">proud</span> 在你帮助孕育的生命以及未来一代的扶她修女们身上。`);
			slave.devotion += 1;
		}
		// @ts-ignore
		if (slave.devotion > 20 && FutureSocieties.isActive('FSRepopulationFocus') && slave.sexualQuirk === "motherly") {
			r.push(`${His}的怀孕让${him}充满<span class="devotion inc">喜悦的自豪，</span>因为${he}身边都是与${his}在生育孩子方面价值观相同的人。`);
			slave.devotion += 1;
		}
		if (slave.pregSource === slave.ID) {
			if (slave.sexualQuirk === SexualQuirk.PERVERT) {
				r.push(`${He}'s <span class="devotion inc">aroused</span> 仅仅想到这个宝宝${slave.pregType > 1 ? "ies" : "y"} 在内部成长 ${him} ${slave.pregType > 1 ? "were" : "was"} conceived by ${his} 使用自己的精子。`);
				slave.devotion += 1;
			} else {
				r.push(`${He}常常陷入<span class="trust dec">担忧</span>，担心${his}自己怀上的${child}会生下来不健康。`);
				slave.trust -= 1;
			}
		}
		if (slave.geneticQuirks.uterineHypersensitivity === 2) {
			if (slave.pregKnown === 1) {
				if (slave.belly <= 1500) {
					r.push(`${He}感到${his}下腹传来愉悦的酥麻感。`);
				} else if (slave.preg > slave.pregData.normalBirth / 2) {
					if (slave.belly <= 10000) {
						r.push(`${He} 感受到 ${his} 子宫中令人愉悦的充实感。`);
					} else if (slave.belly <= 30000) {
						r.push(`${His} 怀孕充满了 ${him} 伴随着充盈与满足的愉悦感,`);
						if (slave.fetish !== Fetish.PREGNANCY) {
							if (slave.fetishStrength > 10) {
								r.push(`<span class="fetish loss">令人分心的 ${him} 来自 ${his} 现有的倾向。</span>`);
								slave.fetishStrength -= 1;
							} else {
								r.push(`<span class="fetish gain">给予 ${him} 对怀孕有了新的体会。</span>`);
								slave.fetish = Fetish.PREGNANCY;
								slave.fetishStrength = 60;
								slave.fetishKnown = 1;
							}
						} else {
							r.push(`<span class="fetish inc">进一步加深了${his}对怀孕的喜爱。</span>`);
							slave.fetishStrength = Math.clamp(slave.fetishStrength + 1, 0, 100);
							slave.fetishKnown = 1;
						}
					} else if (slave.belly <= 60000) {
						r.push(`${His}巨大的怀孕充满${him} 带着愉悦和成就感,`);
						if (slave.fetish !== Fetish.PREGNANCY) {
							if (slave.fetishStrength > 10) {
								r.push(`<span class="fetish loss">令人分心的 ${him} 来自 ${his} 现有的倾向。</span>`);
								slave.fetishStrength -= 2;
							} else {
								r.push(`<span class="fetish gain">给予 ${him} 对怀孕有了新的体会。</span>`);
								slave.fetish = Fetish.PREGNANCY;
								slave.fetishStrength = 60;
								slave.fetishKnown = 1;
							}
						} else {
							r.push(`<span class="fetish inc">进一步加深了${his}对怀孕的喜爱。</span>`);
							slave.fetishStrength = Math.clamp(slave.fetishStrength + 2, 0, 100);
							slave.fetishKnown = 1;
						}
					} else if (slave.belly <= 120000) {
						r.push(`${His}极大的怀孕充满${him} 带着愉悦，有时会因胎动引发轻微的高潮,`);
						if (slave.fetish !== Fetish.PREGNANCY) {
							if (slave.fetishStrength > 10) {
								r.push(`<span class="fetish loss">使${him}逐渐对${his}使当前的癖好失去兴趣。</span>`);
								slave.fetishStrength -= 3;
							} else {
								r.push(`<span class="fetish gain">专注于${his}对怀孕的欲望。</span>`);
								slave.fetish = Fetish.PREGNANCY;
								slave.fetishStrength = 60;
								slave.fetishKnown = 1;
							}
						} else {
							r.push(`<span class="fetish inc">进一步加深了${his}对怀孕的喜爱。</span>`);
							slave.fetishStrength = Math.clamp(slave.fetishStrength + 3, 0, 100);
							slave.fetishKnown = 1;
						}
					} else if (slave.belly <= 300000) {
						r.push(`${His}巨大的怀孕充满${him} 带着愉悦，常会因胎动引发轻微的高潮,`);
						if (slave.fetish !== Fetish.PREGNANCY) {
							if (slave.fetishStrength > 10) {
								r.push(`<span class="fetish loss">使${him}逐渐对${his}使当前的癖好失去兴趣。</span>`);
								slave.fetishStrength -= 5;
							} else {
								r.push(`<span class="fetish gain">专注于${his}对怀孕的欲望。</span>`);
								slave.fetish = Fetish.PREGNANCY;
								slave.fetishStrength = 60;
								slave.fetishKnown = 1;
							}
						} else {
							r.push(`<span class="fetish inc">进一步加深了${his}对怀孕的喜爱。</span>`);
							slave.fetishStrength = Math.clamp(slave.fetishStrength + 5, 0, 100);
							slave.fetishKnown = 1;
						}
					} else {
						r.push(`${His}过度怀孕充满${him} 无比高兴地继续 ${him} 仅凭胎动就几乎持续处于高潮之中,`);
						if (slave.fetish !== Fetish.PREGNANCY) {
							if (slave.fetishStrength > 10) {
								r.push(`<span class="fetish loss">使${him}迅速对${his}使当前的癖好失去兴趣。</span>`);
								slave.fetishStrength -= 10;
							} else {
								r.push(`<span class="fetish gain">专注于${his}对怀孕的欲望。</span>`);
								slave.fetish = Fetish.PREGNANCY;
								slave.fetishStrength = 60;
								slave.fetishKnown = 1;
							}
						} else {
							r.push(`<span class="fetish inc">进一步加深了${his}对怀孕的喜爱。</span>`);
							slave.fetishStrength = Math.clamp(slave.fetishStrength + 10, 0, 100);
							slave.fetishKnown = 1;
						}
					}
				}
			}
		}
		switch (slave.pregControl) {
			case GestationDrug.FAST:
				if (!S.Nurse || slave.assignment !== Job.CLINIC) {
					if (slave.pregType >= 20 && slave.devotion <= 20 && slave.trust <= 50) {
						if (slave.sexualFlaw === SexualFlaw.SELFHATING) {
							r.push(`${He} 对 <span class="devotion inc">欣喜若狂</span>， ${his} 子宫紧绷。每周 ${he} 越来越大、越来越饱满、越来越紧；在 ${his} 心中，不久之后 ${he} 就会破裂，将 ${his} 带入这个世界。`);
							slave.devotion += 10;
						} else if (slave.geneticQuirks.uterineHypersensitivity === 2) {
							r.push(`${He}因${his}子宫绷紧而<span class="libido inc">极度兴奋</span>。`);
							if (V.geneticMappingUpgrade > 0) {
								r.push(`${His} 过度敏感的子宫被压力过度刺激，使来自……的疼痛与担忧都变得模糊 ${his} 心思。`);
							} else {
								r.push(`每周${he}都变得更大、更饱满、更紧绷，而且说来奇怪，也更情欲高涨。不清楚${he}为什么会这样，但至少能让${him}转移担忧。`);
							}
							slave.energy += 3;
						} else {
							r.push(`${He} is <span class="trust dec">彻底恐惧</span> by ${his} 子宫紧绷。每周 ${he} 越来越大、越来越饱满、越来越紧；在 ${his} 心中，不久之后 ${he} 就会破裂，将 ${his} children into <span class="devotion dec">这个悲惨的世界.</span>`);
							if (slave.bellyPreg >= 600000) {
								r.push(`${He} 是绝对的巨大，${his}`);
								if (slave.geneMods.rapidCellGrowth !== 1) {
									r.push(`妊娠纹条纹`);
								} else {
									r.push(`swollen`);
								}
								r.push(`腹部的球体让 ${him} 疼痛地无法动弹。 ${He} 数着每一秒，希望 ${he} 能到达下一个。 ${His} 的头脑 <span class="mindbreak">无法承受并碎裂了,</span> 留下 ${him} 不过是一个被灌得满满的孕育母体。`);
								applyMindbroken(slave);
							}
							slave.devotion -= 10;
							slave.trust -= 10;
						}
					} else if (slave.geneticQuirks.uterineHypersensitivity === 2) {
						r.push(`${He}因${his}子宫绷紧而<span class="libido inc">极度兴奋</span>。`);
						if (V.geneticMappingUpgrade > 0) {
							r.push(`${His} 过度敏感的子宫被压力过度刺激，使来自……的疼痛与担忧都变得模糊 ${his} 心思。`);
						} else {
							r.push(`每周${he}都变得更大、更饱满、更紧绷，而且说来奇怪，也更情欲高涨。不清楚${he}为什么会这样，但至少能让${him}转移担忧。`);
						}
						slave.energy += 3;
					} else if (slave.devotion <= 20 && slave.trust <= 20) {
						r.push(`${He} is <span class="trust dec">彻底恐惧</span> by ${his} 努力的子宫并充满了 <span class="devotion dec">厌恶</span>，因为你已经变成了 ${him} 沦为不过是一个快速繁殖的容器。`);
						slave.devotion -= 10;
						slave.trust -= 10;
					} else if (slave.devotion <= 80 && slave.trust <= 80) {
						r.push(`${He}信任你，但在内心深处<span class="trust dec">${he}还是忍不住担心</span>${he}长得太快。`);
						slave.trust -= 2;
					}
				}
				break;
			case GestationDrug.LABOR:
				if (slave.geneticQuirks.uterineHypersensitivity === 2 && slave.counter.birthsTotal > 0) {
					if (V.geneticMappingUpgrade > 0) {
						r.push(`Birth is incredibly pleasurable to ${him} due to ${his} uterine hypersensitivity, filling ${him} with <span class="trust dec">恐惧</span> and <span class="devotion dec">憎恶</span> that ${he} 不会再被允许达到那么高了。`);
					} else {
						r.push(`${He}心中充满毫无根据的<span class="trust dec">偏执</span>和<span class="devotion dec">憎恨</span>，因为你拖延了${his}即将到来的分娩。`);
					}
					slave.devotion -= 10;
					slave.trust -= 10;
				} else if (slave.devotion <= 20 && slave.pregSource === SID.PC) {
					r.push(`${He}心中充满<span class="devotion dec">憎恨</span>，因为你强迫${him}继续怀着你的${child}。`);
					slave.devotion -= 5;
				}
				break;
			case GestationDrug.SLOW:
				if (slave.devotion <= 20 && slave.pregSource === SID.PC) {
					r.push(`${He}心中充满<span class="devotion dec">憎恨</span>，因为你通过延长${his}的怀孕来折磨${him}。`);
					slave.devotion -= 5;
				}
				break;
		}
		if (isInduced(slave)) {
			r.push(`${His}孩子${slave.pregType > 1 ? "ren visibly shift" : " visibly shifts"}在${his}子宫中，${slave.pregType > 1 ? "they prepare" : "it prepares"}即将进入这个世界。${He}经历了几次`);
			if (slave.geneticQuirks.uterineHypersensitivity === 2) {
				r.push(`意外的高潮，`);
			} else {
				r.push(`contractions,`);
			}
			r.push(`但不足以阻止 ${him} 来自 ${his} 工作的看法。`);
		} else if (slave.pregControl === GestationDrug.LABOR) {
			r.push(`${His} ${childIs}出奇地冷静；这不太可能 ${he} 尽管已经过了预产期，仍将很快分娩。`);
		} else if (slave.broodmother === 0) {
			if (slave.preg > slave.pregData.normalBirth + 1) {
				r.push(`${He} 不断被 ${his} 扭动着困扰`);
				if (slave.geneticQuirks.uterineHypersensitivity === 2) {
					r.push(`${child} 和无法控制的高潮。`);
				} else {
					r.push(`${child}.`);
				}
				r.push(`他们已经迟到了，所以 ${he}'很可能随时分娩，但他们不'还不太准备好离开他们的家。`);
			} else if (slave.preg > slave.pregData.normalBirth - 1 && slave.preg > slave.pregData.minLiveBirth) {
				r.push(`${He} 不断被 ${his} 扭动着困扰`);
				if (slave.geneticQuirks.uterineHypersensitivity === 2) {
					r.push(`${child} 和无法控制的高潮。`);
				} else {
					r.push(`${child}.`);
				}
				r.push(`考虑到他们的活跃程度，以及已经过去了多久 ${he} 已经怀孕了，很可能 ${he} 现在随时都可能临产。`);
			} else if (slave.preg > slave.pregData.normalBirth - 2 && slave.preg > slave.pregData.minLiveBirth) {
				r.push(`${He} 常常不得不停下来休息以安抚 ${his}踢`);
				if (slave.geneticQuirks.uterineHypersensitivity === 2) {
					r.push(`${child}，会自发地达到高潮，`);
				} else {
					r.push(`${child}`);
				}
				r.push(`并抓住 ${his} 呼吸。 ${He}已经进展到足够远的程度，${he} 随时可能分娩。`);
			} else if (slave.preg > slave.pregData.normalBirth - 3 && slave.preg > slave.pregData.minLiveBirth) {
				r.push(`${He} 常常不得不停下来休息以安抚 ${his}踢`);
				if (slave.geneticQuirks.uterineHypersensitivity === 2) {
					r.push(`${child} 并在不自主高潮后清理。`);
				} else {
					r.push(`${child}.`);
				}
				r.push(`${He}的孕期已经足够晚，${he}可能会早产。`);
			}
		} else if (slave.broodmother > 0 && slave.preg >= 37) {
			if (slave.broodmother === 2) {
				r.push(`${He} 常常不得不停下来休息以安抚 ${his}踢`);
				if (slave.geneticQuirks.uterineHypersensitivity === 2) {
					r.push(`${child}，会自发地达到高潮，`);
				} else {
					r.push(`${child}`);
				}
				r.push(`并让${his}喘口气。下一个孩子进入分娩位置只是时间问题。`);
			} else {
				r.push(`${He} 正不断受到 ${his} 扭动的孩子们，常常不得不停下来休息以安抚`);
				if (slave.geneticQuirks.uterineHypersensitivity === 2) {
					r.push(`她们，并清理她们不由自主高潮后的痕迹。`);
				} else {
					r.push(`她们。`);
				}
				r.push(`${He} 永远不太确定下一个何时会进入待产位置出生。`);
			}
		}
		if (slave.preg > slave.pregData.normalBirth / 2 && random(1, 100) === 69) {
			if (slave.behavioralFlaw === BehavioralFlaw.NONE && slave.behavioralQuirk === BehavioralQuirk.NONE) {
				switch (random(1, 4)) {
					case 1:
						slave.behavioralFlaw = BehavioralFlaw.ODD;
						r.push(`${his}怀孕不断增大的压力使${him}开始<span class="flaw gain">举止古怪。</span>`);
						break;
					case 2:
						slave.behavioralFlaw = BehavioralFlaw.HATESMEN;
						r.push(` 的压力 ${his} 逐渐增大的怀孕导致 ${him} 开始 <span class="flaw gain">不喜欢与男人为伴。</span>`);
						break;
					case 3:
						slave.behavioralFlaw = BehavioralFlaw.HATESWOMEN;
						r.push(` 的压力 ${his} 逐渐增大的怀孕导致 ${him} 开始 <span class="flaw gain">不喜欢与女人为伴。</span>`);
						break;
					case 4:
						slave.behavioralFlaw = BehavioralFlaw.GLUTTONOUS;
						r.push(`${his} 日益增大的孕肚带来的压力使 ${him} 开始 <span class="flaw gain">在暴饮暴食中寻求慰藉。</span>`);
						break;
				}
			} else if (slave.sexualFlaw === SexualFlaw.NONE && slave.sexualQuirk === SexualQuirk.NONE) {
				switch (random(1, 8)) {
					case 1:
						slave.sexualFlaw = SexualFlaw.HATESORAL;
						r.push(`${his} 日益增大的孕肚带来的压力使 ${him} 开始 <span class="flaw gain">拒绝口交。</span>`);
						break;
					case 2:
						slave.sexualFlaw = SexualFlaw.HATESANAL;
						r.push(`${his} 日益增大的孕肚带来的压力使 ${him} 开始 <span class="flaw gain">拒绝肛交。</span>`);
						break;
					case 3:
						slave.sexualFlaw = SexualFlaw.HATESPEN;
						r.push(`${his} 日益增大的孕肚带来的压力使 ${him} 开始 <span class="flaw gain">拒绝插入式性交。</span>`);
						break;
					case 4:
						slave.sexualFlaw = SexualFlaw.SHAMEFAST;
						r.push(`${his} 日益增大的孕肚带来的压力使 ${him} 变得 <span class="flaw gain">对自己 ${his} 赤裸的身体疑神疑鬼。</span>`);
						break;
					case 5:
						slave.sexualFlaw = SexualFlaw.REPRESSED;
						r.push(`${his} 日益增大的孕肚带来的压力使 ${him} 开始 <span class="flaw gain">拒绝性行为。</span>`);
						break;
					case 6:
						slave.sexualFlaw = SexualFlaw.APATHETIC;
						r.push(`${his} 日益增大的孕肚带来的压力使 ${him} 在性行为中变得 <span class="flaw gain">毫无反应。</span>`);
						break;
					case 7:
						slave.sexualFlaw = SexualFlaw.CRUDE;
						r.push(`${his} 日益增大的孕肚带来的压力使 ${him} <span class="flaw gain">变得相当粗俗。</span>`);
						break;
					case 8:
						slave.sexualFlaw = SexualFlaw.JUDGEMENT;
						r.push(`${his} 日益增大的孕肚带来的压力使 ${him} 变得对 ${his} 伴侣过于 <span class="flaw gain">挑剔。</span>`);
						break;
				}
			}
		}
		if (slave.fetishStrength <= 95 && fetishChangeChance(slave) > random(0, 100) && slave.counter.oral + slave.counter.vaginal + slave.counter.anal > 200 && slave.fetish !== Fetish.PREGNANCY) {
			r.push(`怀孕与持续不断的性爱相结合已经 <span class="fetish gain">sexualized pregnancy for ${him}.</span>`);
			slave.fetish = Fetish.PREGNANCY;
			slave.fetishKnown = 1;
			slave.fetishStrength = 65;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function pregnancyPhysicalEffects(slave) {
		let boobTarget;
		const slimnessFoodMod = V.arcologies[0].FSSlimnessEnthusiastFoodLaw === 1 ? 0.5 : 1;
		if (slave.geneMods.NCS === 1) {
			// NCS: always working against secondary sexual characteristics even in pregnancies.
			boobTarget = 0;
		} else if (slave.geneticQuirks.androgyny === 2) {
			boobTarget = 400;
		} else if (slave.physicalAge >= 18) {
			if (slave.pregType >= 50) {
				boobTarget = 10000;
			} else if (slave.pregType >= 30) {
				boobTarget = 5000;
			} else if (slave.pregType >= 10) {
				boobTarget = 2000;
			} else if (slave.pregType >= 2) {
				boobTarget = 1000;
			} else {
				boobTarget = 800;
			}
		} else if (slave.physicalAge >= 13) {
			if (slave.pregType >= 50) {
				boobTarget = 5000;
			} else if (slave.pregType >= 30) {
				boobTarget = 3200;
			} else if (slave.pregType >= 10) {
				boobTarget = 1800;
			} else if (slave.pregType >= 2) {
				boobTarget = 1000;
			} else {
				boobTarget = 700;
			}
		} else if (slave.physicalAge >= 8) {
			if (slave.pregType >= 50) {
				boobTarget = 1800;
			} else if (slave.pregType >= 30) {
				boobTarget = 1400;
			} else if (slave.pregType >= 10) {
				boobTarget = 1000;
			} else if (slave.pregType >= 2) {
				boobTarget = 800;
			} else {
				boobTarget = 600;
			}
		} else {
			if (slave.pregType >= 50) {
				boobTarget = 1000;
			} else if (slave.pregType >= 30) {
				boobTarget = 800;
			} else if (slave.pregType >= 10) {
				boobTarget = 600;
			} else {
				boobTarget = 400;
			}
		}
		boobTarget *= gigantomastiaMod;
		boobTarget *= slimnessFoodMod;
		if (slave.geneMods.NCS === 0) {
			const boobSize = App.Medicine.fleshSize(slave, 'boobs');
			const buttSize = App.Medicine.fleshSize(slave, 'butt');
			const hipSize = slave.hips - slave.hipsImplant;
			if (slave.pregType >= 30 && (((slave.assignment === Job.CONCUBINE || slave.assignment === Job.MASTERSUITE) && V.masterSuitePregnancySlaveLuxuries === 1) || slave.diet === Diet.CALORIC)) {
				if (slave.weight <= 65) {
					r.push(`${He} 为了能更好地养育 ${himself} 和 ${his} 的孩子而 <span class="change positive">增加了体重</span>。`);
					slave.weight += 1;
				}
				if (random(1, 100) > 60) {
					if (boobSize < boobTarget) {
						r.push(`${His} breasts <span class="change positive">greatly swell</span> 以满足即将到来的需求。`);
						slave.boobs += 100;
						if (slave.boobs > 250 && slave.boobShape !== BreastShape.SAGGY && slave.preg > slave.pregData.normalBirth / 1.25 && (slave.boobsImplant / slave.boobs < 0.5) && slave.breastMesh !== 1 && slave.drugs !== Drug.SAGBGONE) {
							r.push(`${His} 极度膨胀的 <span class="change negative">乳房变得下垂</span> 在最后阶段的 ${his} 妊娠作为 ${his} 身体会为临近的分娩发生变化。`);
							slave.boobShape = BreastShape.SAGGY;
						}
					}
					if (slave.geneticQuirks.androgyny !== 2) {
						if (hipSize < 2) {
							r.push(`${His} 的臀部 <span class="change positive">变宽</span>，为 ${his} 即将到来的分娩做准备。`);
							slave.hips += 1;
						}
						if (buttSize < 14 + (rearQuirk * 3)) {
							r.push(`${His} 的臀部因 ${his} 身体的变化而 <span class="change positive">长出更多脂肪，变得更加丰满</span>。`);
							slave.butt += 1;
						}
					}
				}
			} else if (slave.pregType >= 10) {
				if (random(1, 100) > 80 && boobSize < boobTarget) {
					r.push(`${His} 的乳房 <span class="change positive">胀大</span>，为 ${his} 日益壮大的后代做准备。`);
					slave.boobs += 50;
					if (slave.boobs > 250 && slave.boobShape !== BreastShape.SAGGY && (slave.boobsImplant / slave.boobs < 0.5) && slave.breastMesh !== 1 && slave.drugs !== Drug.SAGBGONE) {
						if (slave.preg > random(slave.pregData.normalBirth / 1.25, slave.pregData.normalBirth * 2.05)) {
							r.push(`${His} 肿胀 <span class="change negative">的乳房在晚期会下垂</span>于 ${his} 妊娠作为 ${his} 身体会为临近的分娩发生变化。`);
							slave.boobShape = BreastShape.SAGGY;
						}
					}
				}
			} else if (boobSize < boobTarget) {
				if (random(1, 100) > 80) {
					r.push(` 怀孕使 <span class="change positive"> 的乳房 ${his} 有所胀大</span>。`);
					slave.boobs += 25;
					if (slave.boobs > 250 && slave.boobShape !== BreastShape.SAGGY && slave.preg > random(slave.pregData.normalBirth / 1.25, slave.pregData.normalBirth * 2.5) && (slave.boobsImplant / slave.boobs < 0.5) && slave.breastMesh !== 1 && slave.drugs !== Drug.SAGBGONE) {
						r.push(`${His} <span class="change negative">的乳房在晚期会下垂</span>于 ${his} 妊娠作为 ${his} 身体会为临近的分娩发生变化。`);
						slave.boobShape = BreastShape.SAGGY;
					}
				}
			}
			if (slave.preg > slave.pregData.normalBirth / 1.25 && slave.physicalAge >= 18 && slave.hips === 1 && slave.hipsImplant === 0 && random(1, 100) > 90 / uterineHypersensitivityMod) {
				r.push(`${His} 的臀部 <span class="change positive">变宽</span>，以更好地支撑 ${his} 的孕身。`);
				slave.hips += 1;
			} else if (slave.preg > slave.pregData.normalBirth / 1.42 && slave.physicalAge >= 16 && slave.hips <= 0 && slave.hipsImplant === 0 && random(1, 100) > 70 / uterineHypersensitivityMod) {
				r.push(`${His} 的臀部 <span class="change positive">变宽</span>，以更好地支撑 ${his} 的孕身。`);
				slave.hips += 1;
			}
			if (slave.preg > slave.pregData.normalBirth / 1.42 && slave.physicalAge >= 12 && buttSize < (4 + (rearQuirk * 3)) && slave.weight >= -30 && random(1, 100) > 70) {
				r.push(`${His} 的臀部 <span class="change positive">稍微变大</span>，因为 ${his} 的身体日渐成熟。`);
				slave.butt += 1;
			}
		}
		if (slave.preg === slave.pregData.normalBirth / 2.66) { // change me when nipple color gets hardset
			if (slave.pregKnown === 0) {
				r.push(`${His} 乳晕颜色异常变深。一些初步测试显示 <span class="pregnant">${he} 怀孕约十五周。</span>`);
				discoverPregnancy(slave, true);
			} else {
				r.push(`${His} 的乳晕随 ${his} 孕期进展而变深。`);
			}
		} else if (slave.bellyPreg >= 1500) {
			if (App.Data.misc.fakeBellies.includes(slave.bellyAccessory)) {
				r.push(`${His} 日益隆起的孕肚使 ${his} 的假孕肚变得多余。`);
				slave.bellyAccessory = "none";
			}
			if (slave.preg > slave.pregData.normalBirth / 2 && slave.lactation === 0) {
				if (slave.health.condition < -20) {
					r.push(`${He}'身体太虚弱，不太可能自然泌乳。`);
				} else if (slave.weight <= -30) {
					r.push(`${He}'太瘦了，不太可能自然泌乳。`);
				} else if (slave.preg > random(slave.pregData.normalBirth / 2.22, slave.pregData.normalBirth / 1.33)) {
					r.push(`怀孕<span class="change positive">会导致 ${him}开始泌乳。</span>`);
					slave.lactation = 1;
				}
			}
			if (slave.lactation === 1) { // If natural lactation, constantly refresh it.
				slave.lactationDuration = 2;
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function failSafe(slave) {
		slave.pregType = setPregType(slave);
		WombImpregnate(slave, slave.pregType, slave.pregSource, slave.preg);
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function preconception(slave) {
		if (isFertile(slave)) {
			needToBreed(slave);
		}
		/**
		 * Prevent slaves that attempted manual impregnation via actions from running through standard impregnation events via V.temp.slaveIdsImpregnanted.
		 * Should only matter when unknown cycle is enabled as those events are 100% guarenteed to succeed otherwise.
		 *
		 * Impregnation will also be attempted if they are potentially fertile if their cycle is not known.
		 */
		if (canGetPregnant(slave, !fertKnown(slave)) && ((slave.assignment === Job.DAIRY && V.dairyPregSetting === 0) || slave.assignment !== Job.DAIRY) && !V.temp.slaveIdsImpregnanted?.has(slave.ID)) {
			impregnation(slave);
		}
		if (slave.ovaImplant === OvaryImplantType.ASEXUAL && isFertile(slave) && (slave.preg === 0 || (slave.preg >= 0 && slave.geneticQuirks.superfetation === 2))) {
			autoImpregnation(slave);
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function needToBreed(slave) {
		if (slave.geneticQuirks.uterineHypersensitivity === 2) {
			slave.need *= 2;
			if (slave.fuckdoll === 0 && slave.fetish !== Fetish.MINDBROKEN) {
				if (slave.fetish !== Fetish.PREGNANCY) {
					if (slave.fetishStrength > 10) {
						r.push(`${He}感到持续的繁殖冲动，<span class="fetish loss">不断侵蚀 ${his} 的性欲。</span>`);
						slave.fetishStrength -= 5;
					} else if (fetishChangeChance(slave) > random(0, 100)) {
						r.push(`${His}持续的繁殖欲望<span class="fetish gain">最终演变为怀孕癖。</span>`);
						slave.fetish = Fetish.PREGNANCY;
						slave.fetishStrength = 60;
						slave.fetishKnown = 1;
					}
				} else if (slave.fetishStrength <= 95) {
					r.push(`${His}的发情期<span class="fetish inc">进一步增强了 ${his}被受孕的渴望。</span>`);
					slave.fetishStrength = Math.min(slave.fetishStrength + 5, 100);
				} else {
					r.push(`${He} 正处于发情状态，极度需要性爱。`);
				}
			}
		}
		if (slave.fuckdoll === 0 && slave.contraceptives === 1 && slave.pregKnown === 0 && slave.devotion > 20 && slave.fetishStrength > 60 && slave.fetish === Fetish.PREGNANCY) {
			if (slave.fetishKnown === 0) {
				r.push(`<span class="devotion dec">${He}的不悦</span>，因为${he}正在使用避孕药，揭示了${he} has a <span class="fetish gain">强烈渴望怀孕。</span>`);
				slave.fetishKnown = 1;
			} else {
				r.push(`${He} 非常想要一个孩子，所以 <span class="devotion dec">${he}'s unhappy</span> that ${he}'s on contraceptives.`);
			}
			slave.devotion -= 4;
		}
	}

	/**
	 * @param {number} fatherId
	 * @param {string} message
	 * @param {(slave: FC.SlaveState) => void | undefined} callback
	 */
	function runPregEvent(fatherId, message, callback) {
		const father = findFather(fatherId);
		let pregKnown = false;
		if (father) {
			pregKnown = tryKnockMeUp(slave, 100, 2, father);
		} else {
			knockMeUp(slave, 100, 2, fatherId);
			pregKnown = !!slave.pregKnown;
		}

		if (pregKnown) {
			r.push(message);
		}

		if (callback) {
			callback(slave);
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function addRapeFlaw(slave) {
		if (slave.sexualFlaw === SexualFlaw.NONE) {
			r.push(`这段不愉快的插曲让 ${him}<span class="flaw gain">憎恨</span>${his}被侵犯的插入`);
			if (slave.mpreg === 1) {
				r.push(`肛门。`);
				slave.sexualFlaw = SexualFlaw.HATESANAL;
			} else {
				r.push(`小穴。`);
				slave.sexualFlaw = SexualFlaw.HATESPEN;
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @returns {boolean}
	 */
	function pcCanKnockUpSlave(slave) {
		return !isPlayerFrigid() &&
			((canImpreg(slave, V.PC) &&
				(
					(slave.toyHole === ToyHole.ALL && slave.mpreg !== 1 && slave.vagina > 0) ||
					(slave.toyHole === ToyHole.ALL && slave.mpreg === 1 && slave.anus > 0) ||
					(slave.toyHole === ToyHole.PUSSY && slave.mpreg !== 1) ||
					(slave.toyHole === ToyHole.ASS && slave.mpreg === 1)
				)
			) ||
			(canFemImpreg(slave, V.PC) &&
				(
					(slave.toyHole === ToyHole.ALL && slave.mpreg !== 1 && slave.vagina >= 0) ||
					(slave.toyHole === ToyHole.PUSSY && slave.mpreg !== 1)
				)
			));
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function pcDoKnockUpSlave(slave) {
		r.push(`你频繁利用 ${his} 的生育能力`);
		if (slave.mpreg === 1) {
			r.push(`臀部。`);
		} else {
			r.push(`小穴。`);
		}
		if (tryKnockMeUp(slave, 100, 2, V.PC)) {
			r.push(`当<span class="pregnant">时，这并不令人意外${he} 最终怀上了你的孩子。</span>`);
		}
	}

	/**
	 * Priority is universal rules -> pregEvent from SAs if present -> general preg logic
	 *
	 * @param {FC.SlaveState} slave
	 */
	function impregnation(slave) {
		const conceptionSeed = random(1, 100);
		let Stud = getSlave(V.StudID); // May be undefined!
		const studIgnoresRules = (Stud && V.universalRulesImpregnation === "Stud" && Stud.career === "a breeding bull" && Stud.fetish === Fetish.MINDBROKEN && canMove(Stud));
		const pussy = (slave.mpreg === 1 ? "asspussy" : "pussy");
		const impregEvent = App.EndWeek.saVars.getRandomPregEvent(slave);
		let satisfiedPregFetish = 0;
		let StudVaginal = 0;
		let rapeAddsFlaw = 0;
		let StudPenetrative = 0;
		let StudTakesV = 0;
		const cycleKnown = fertKnown(slave);
		const fertileText = cycleKnown ? `fertile` : `可能具有生育能力`;

		/**
		 * @param {FC.SlaveState} slave
		 * @param {FC.PlayerState} PC
		 */
		function tryImpreg(slave, PC) {
			if (!isVirile(PC)) {
				return false;
			} else if (!canBreed(slave, PC)) {
				return false;
			} else if (!canGetPregnant(slave, !cycleKnown)) {
				return false;
			} else if (PC.dick === 0 && PC.vagina < 0 && (PC.anus === 0 || PC.prostate === 0) && (PC.prostateImplant !== "stimulator")) {
				return false;
			} else {
				return true;
			}
		}

		if (V.universalRulesImpregnation === "PC" && tryImpreg(slave, V.PC) && (slave.pregKnown === 0 || (V.universalRulesSuperfetationImpregnation === 1 && slave.geneticQuirks.superfetation === 2 && (slave.pregKnown === 1 || V.geneticMappingUpgrade > 0 || slave.counter.birthsTotal > 0))) && slave.PCExclude !== 1) {
			if (isPlayerFrigid()) {
				r.push(`${slave.slaveName} 已经准备好受孕，所以每当你状态合适时，你就射精到 ${his} ${fertileText}`);
				if (slave.mpreg === 1) {
					r.push(`臀部。`);
				} else {
					r.push(`cunt.`);
				}
				if (slave.fuckdoll === 0 && slave.fetish !== Fetish.MINDBROKEN) {
					if (slave.devotion <= 20 && slave.trust >= -20) {
						r.push(`${He} 试图抵抗这种待遇，并且大部分时间都在 ${his} 天被牢固地束缚以防止 ${him} from cleaning the cum off ${his}`);
						if (slave.mpreg === 1) {
							r.push(`肛门。`);
						} else {
							r.push(`小穴。`);
						}
						r.push(`这套做法会填满 ${him} 用<span class="devotion dec">仇恨,</span> <span class="trust dec">恐惧,</span>`);
						if (cycleKnown) {
							r.push(`and eventually, <span class="pregnant">a pregnancy.</span>`);
						} else {
							r.push(`以及可能怀孕。`);
						}
						slave.devotion -= 5;
						slave.trust -= 5;
					} else if (slave.devotion <= 20) {
						r.push(`${He} 恐惧地顺从你对 ${his}<span class="pregnant">身体和子宫的使用。</span>`);
					} else if (slave.fetish === Fetish.PREGNANCY && slave.fetishStrength > 60) {
						r.push(`${He} 对这种对待<span class="devotion inc">荒唐地高兴</span>，<span class="trust inc">信任地</span>充当你的精液容器，直到 ${he}`);
						if (cycleKnown) {
							r.push(`<span class="pregnant">conceives.</span>`);
						} else {
							r.push(`希望受孕。`);
						}
						r.push(`${He}'被你灌入精液刺激得如此兴奋，以至于仅凭精液渗入 ${his} 深度通常就足以让 ${him} 达到高潮。`);
						slave.devotion += 5;
						slave.trust += 5;
						if (slave.fetishKnown === 1 && slave.fetishStrength <= 95) {
							r.push(`如此彻底地满足 ${his} 的怀孕幻想<span class="fetish inc">强化了 ${his} 的恋物癖。</span>`);
							slave.fetishStrength += 4;
						} else if (slave.fetishKnown === 0) {
							r.push(`你现在很清楚 ${his}<span class="fetish gain">潜在的怀孕恋物癖。</span>`);
							slave.fetishKnown = 1;
						}
						slave.need = 0;
					} else {
						r.push(`${He} 在此尽职地服侍你，<span class="trust inc">信任地</span>充当你的精液容器，直到 ${he}`);
						if (cycleKnown) {
							r.push(`<span class="pregnant">conceives.</span>`);
						} else {
							r.push(`希望受孕。`);
						}
						slave.trust += 5;
					}
				}
				// yes, you are NOT penetrating her. This can, and will, result in virgin pregnancies.
			} else if (V.PC.dick > 0) {
				r.push(`${slave.slaveName} 正处于适宜受孕的时期，于是你射在里面 ${him} 经常。当你对 ${his} ${fertileText}`);
				if (slave.mpreg === 1) {
					r.push(`ass,`);
				} else {
					r.push(`cunt,`);
				}
				r.push(`感到厌倦时，${him} 在操其他奴隶时抽出来，好把你的鸡巴插进 ${him}你仍然会保留 ${him}, 并将你的精液注入其中。`);
				if (slave.fuckdoll === 0 && slave.fetish !== Fetish.MINDBROKEN) {
					if (slave.devotion <= 20 && slave.trust >= -20) {
						r.push(`${He} 试图抵抗这种待遇，并且大部分时间都在 ${his} 被牢牢绑住数日，你的精液正从 ${his}`);
						if (slave.mpreg === 1) {
							r.push(`臀部。`);
						} else {
							r.push(`小穴。`);
						}
						r.push(`这套做法会填满 ${him} 用<span class="devotion dec">仇恨,</span> <span class="trust dec">恐惧,</span>`);
						if (cycleKnown) {
							r.push(`and eventually, <span class="pregnant">a pregnancy.</span>`);
						} else {
							r.push(`以及可能怀孕。`);
						}
						slave.devotion -= 5;
						slave.trust -= 5;
						if (slave.sexualFlaw === SexualFlaw.NONE) {
							r.push(`这段不愉快的插曲让 ${him}<span class="flaw gain">憎恨</span>对 ${his} 的插入${cycleKnown ? ` now-pregnant` : ``}`);
							if (slave.mpreg === 1) {
								r.push(`臀部。`);
								slave.sexualFlaw = SexualFlaw.HATESANAL;
							} else {
								r.push(`小穴。`);
								slave.sexualFlaw = SexualFlaw.HATESPEN;
							}
						}
					} else if (slave.devotion <= 20) {
						r.push(`${He} 恐惧地顺从你对 ${his}<span class="pregnant">身体和子宫的使用。</span>`);
					} else if (slave.fetish === Fetish.PREGNANCY && slave.fetishStrength > 60) {
						r.push(`${He} 对这种对待<span class="devotion inc">荒唐地高兴</span>，<span class="trust inc">信任地</span>充当你的繁殖母犬，直到 ${he}`);
						if (cycleKnown) {
							r.push(`<span class="pregnant">conceives.</span>`);
						} else {
							r.push(`希望受孕。`);
						}
						r.push(`${He}'s 因持续不断的授精而如此兴奋，以至于当你的鸡巴还沾着另一个奴隶的体液被插进 ${him} 达到高潮往往足以让 ${him} 也达到高潮。`);
						slave.devotion += 5;
						slave.trust += 5;
						if (slave.fetishKnown === 1 && slave.fetishStrength <= 95) {
							r.push(`如此彻底地满足 ${his} 的怀孕幻想<span class="fetish inc">强化了 ${his} 的恋物癖。</span>`);
							slave.fetishStrength += 4;
						} else if (slave.fetishKnown === 0) {
							r.push(`你现在很清楚 ${his}<span class="fetish gain">潜在的怀孕恋物癖。</span>`);
							slave.fetishKnown = 1;
						}
						slave.need = 0;
					} else {
						r.push(`${He} 在此尽职地服侍你，<span class="trust inc">信任地</span>充当你的繁殖母犬，直到 ${he}`);
						if (cycleKnown) {
							r.push(`<span class="pregnant">conceives.</span>`);
						} else {
							r.push(`希望受孕。`);
						}
						slave.trust += 5;
					}
				}
				if (slave.mpreg === 1) {
					r.push(VCheck.Anal(slave, 10));
				} else {
					r.push(VCheck.Vaginal(slave, 10));
				}
			} else {
				r.push(`${slave.slaveName} 正处于适合配种的时期，于是你把精液喷洒到 ${his} ${fertileText}`);
				if (slave.mpreg === 1) {
					r.push(`ass`);
				} else {
					r.push(`cunt`);
				}
				r.push(`经常。当你`);
				if (V.PC.vagina >= 0) {
					r.push(`bore of tribbing with ${him}, 你继续${him} 周围，这样你在操其他奴隶时就能把自己的屄贴上去 ${him}并填满${him}, 并将你的精液注入其中。`);
				} else {
					r.push(`厌倦了自我哺乳，你继续${him} 周围，这样当你的不应期结束时就不用跑太远。`);
				}
				if (slave.fuckdoll === 0 && slave.fetish !== Fetish.MINDBROKEN) {
					if (slave.devotion <= 20 && slave.trust >= -20) {
						r.push(`${He} 试图抵抗这种待遇，并且大部分时间都在 ${his}天被牢固地束缚着${his} 充满精液`);
						if (slave.mpreg === 1) {
							r.push(`ass`);
						} else {
							r.push(`pussy`);
						}
						r.push(`悬而未决。这种安排让 ${him} 充满<span class="devotion dec">憎恨，</span><span class="trust dec">恐惧，</span>`);
						if (cycleKnown) {
							r.push(`and <span class="pregnant">a pregnancy.</span>`);
						} else {
							r.push(`以及可能怀孕。`);
						}
						slave.devotion -= 5;
						slave.trust -= 5;
						if (slave.behavioralFlaw === BehavioralFlaw.NONE && perceivedGender(V.PC) > 0) {
							r.push(`这段不愉快的插曲让 ${him}<span class="flaw gain">不信任女性</span>及其诸多意外。`);
							slave.behavioralFlaw = BehavioralFlaw.HATESWOMEN;
						}
					} else if (slave.devotion <= 20) {
						r.push(`${He} 恐惧地顺从你对 ${his}<span class="pregnant">身体和子宫的使用。</span>`);
					} else if (slave.fetish === Fetish.PREGNANCY && slave.fetishStrength > 60) {
						r.push(`${He} 对这种对待<span class="devotion inc">荒唐地高兴</span>，<span class="trust inc">信任地</span>充当你的精液容器，直到 ${he}`);
						if (cycleKnown) {
							r.push(`<span class="pregnant">conceives.</span>`);
						} else {
							r.push(`希望受孕。`);
						}
						r.push(`${He}'因持续不断的授精而如此兴奋，以至于让你贴上去 ${him} 达到高潮往往足以让 ${him} 也达到高潮。`);
						slave.devotion += 5;
						slave.trust += 5;
						if (slave.fetishKnown === 1 && slave.fetishStrength <= 95) {
							r.push(`如此彻底地满足 ${his} 的怀孕幻想<span class="fetish inc">强化了 ${his} 的恋物癖。</span>`);
							slave.fetishStrength += 4;
						} else if (slave.fetishKnown === 0) {
							r.push(`你现在很清楚 ${his}<span class="fetish gain">潜在的怀孕恋物癖。</span>`);
							slave.fetishKnown = 1;
						}
						slave.need = 0;
					} else {
						r.push(`${He} 在此尽职地服侍你，<span class="trust inc">信任地</span>充当你的精液容器，直到 ${he}`);
						if (cycleKnown) {
							r.push(`<span class="pregnant">conceives.</span>`);
						} else {
							r.push(`希望受孕。`);
						}
						slave.trust += 5;
					}
				}
				if (V.PC.vagina >= 0) {
					if (slave.mpreg === 1) {
						seX(slave, "anal", V.PC, "vaginal", 10);
					} else {
						seX(slave, "vaginal", V.PC, "vaginal", 10);
					}
				}
			}
			tryKnockMeUp(slave, 100, 2, V.PC);
			V.PC.deferredNeed -= 2;
		} else if ((slave.vagina === 0 || (slave.anus === 0 && slave.mpreg > 0)) && !studIgnoresRules) {
			// Skip virgins.
			if (isVirile(slave) && slave.geneMods.aggressiveSperm === 1 && canFemImpreg(slave, slave)) {
				// Ejaculating with the sperm mod can result in splashback. More sex, more chances.
				if (random(1, 100) > (99 - (slave.energy / 2))) {
					tryKnockMeUp(slave, 0, 2, slave); // 0% chance is correct. Gene mod adds 75% in knockMeUp().
				}
			}
		} else if (V.HeadGirlID !== 0 && slave.ID !== V.HeadGirlID && V.universalRulesImpregnation === "HG" && canPenetrate(S.HeadGirl) && (slave.pregKnown === 0 || (V.universalRulesSuperfetationImpregnation === 1 && slave.geneticQuirks.superfetation === 2 && (slave.pregKnown === 1 || V.geneticMappingUpgrade > 0 || slave.counter.birthsTotal > 0)))) {
			const {
				he2, His2, his2, him2,
			} = getPronouns(S.HeadGirl).appendSuffix('2');
			if (slave.HGExclude === 1) {
				r.push(`它'的${S.HeadGirl.slaveName}'s responsibility to impregnate ${fertileText} 奴隶，但你的女主管被禁止使人受孕 ${slave.slaveName}.`);
			} else if (V.universalHGImpregnateMasterSuiteToggle === 1 && [Job.MASTERSUITE, Job.CONCUBINE].includes(slave.assignment)) {
				r.push(`它'的${S.HeadGirl.slaveName}'s responsibility to impregnate ${fertileText} 奴隶，但 ${slave.slaveName} is off-limits.`);
			} else if (App.EndWeek.saVars.HGCum === 0) {
				r.push(`它'的${S.HeadGirl.slaveName}'s responsibility to impregnate ${fertileText} 奴隶，但你的女主管每周只能与有限数量的奴隶交合，以确保其受孕。`);
			} else if (!canBreed(slave, S.HeadGirl)) {
				r.push(`它'的${S.HeadGirl.slaveName}'s responsibility to impregnate ${fertileText} 奴隶，但 ${S.HeadGirl.slaveName}'的精子无法使 ${slave.slaveName} 受孕's ova, so ${he2} doesn't waste ${his2} 种子尝试。`);
			} else {
				const pregKnown = tryKnockMeUp(slave, 100, 2, S.HeadGirl);
				r.push(`让${him}怀孕是${S.HeadGirl.slaveName}的责任，而这项任务你的`);
				if (S.HeadGirl.fetish === Fetish.PREGNANCY && S.HeadGirl.fetishStrength > 60) {
					if (S.HeadGirl.fetishKnown === 1) {
						r.push(`怀孕癖`);
					}
					r.push(`女主管<span class="devotion inc">非常乐意</span>承担。`);
					S.HeadGirl.devotion += 2;
					if (S.HeadGirl.fetishStrength <= 95) {
						if (S.HeadGirl.fetishKnown === 1) {
							r.push(`这个机会<span class="fetish inc">通过纵容强化了${his2}的怀孕癖</span>。`);
						}
						S.HeadGirl.fetishStrength += 4;
					}
				} else if (S.HeadGirl.career === "a breeding bull") {
					r.push(`女主管觉得<span class="devotion inc">${he2}正是为此而生。</span>`);
					S.HeadGirl.devotion += 1;
				} else if (S.HeadGirl.attrXX > 65 && S.HeadGirl.attrKnown === 1) {
					if (slave.mpreg === 1) {
						r.push(`ass-hungry`);
					} else {
						r.push(`pussy-hungry`);
					}
					r.push(`Head Girl is <span class="devotion inc">happy</span> to take on.`);
					S.HeadGirl.devotion += 1;
				} else {
					r.push(`班长恭敬地靠近。`);
				}
				if (slave.fuckdoll === 0 && slave.fetish !== Fetish.MINDBROKEN) {
					if (slave.career === "a dairy cow" && slave.devotion <= 20) {
						r.push(`${slave.slaveName} 渴望被女主管配种，并顺从了 ${himself} to ${his} 一直抚摸上级的阳具直到`);
						if (cycleKnown && pregKnown) {
							r.push(`<span class="pregnant">conception</span> is verified.`);
						} else {
							r.push(`受孕的可能性很高。`);
						}
					} else if (slave.devotion <= 20 && slave.trust >= -20) {
						if ((S.HeadGirl.fetish === Fetish.SADIST || S.HeadGirl.fetish === Fetish.DOM) && S.HeadGirl.fetishStrength > 60) {
							r.push(`然而，当${slave.slaveName}表现出抗拒时，${His2}的兴趣被勾起了。${S.HeadGirl.slaveName}<span class="devotion inc">热情地</span><span class="devotion dec">强奸了可怜的${girl}</span>，使其怀孕，`);
							r.push(`ejaculating inside ${his2} 受害者，频率远超实际所需，以至于 ${cycleKnown && pregKnown ? `<span class="pregnant">受孕。</span>` : `possible conception.`}`);
							S.HeadGirl.devotion += 2;
							slave.devotion -= 5;
						} else {
							r.push(`${slave.slaveName}试图反抗${him2}，因此${S.HeadGirl.slaveName}被迫<span class="devotion dec">强奸可怜的${girl}</span>，使其怀孕，并定期射在${him}体内，直到`);
							if (cycleKnown && pregKnown) {
								r.push(`<span class="pregnant">conception</span> is confirmed.`);
							} else {
								r.push(`受孕的可能性很高。`);
							}
							slave.devotion -= 4;
						}
						addRapeFlaw(slave);
					} else if (slave.devotion <= 20) {
						if ((S.HeadGirl.fetish === Fetish.SADIST || S.HeadGirl.fetish === Fetish.DOM) && S.HeadGirl.fetishStrength > 60) {
							r.push(`${His2} 然而，当情况变得清楚时，兴趣便被勾起： ${slave.slaveName}, 尽管恐惧地顺从，却并不乐意被配种。 ${S.HeadGirl.slaveName} <span class="devotion inc">热情地</span>确保${his2} victim <span class="devotion dec">不喜欢</span> 一周的被折磨`);
							if (cycleKnown && pregKnown) {
								r.push(`<span class="pregnant">raped pregnant.</span>`);
							} else {
								r.push(`raped.`);
							}

							S.HeadGirl.devotion += 2;
							slave.devotion -= 3;
						} else {
							r.push(`${slave.slaveName}, 尽管恐惧地顺从，却并不乐意被配种，但 ${S.HeadGirl.slaveName} <span class="devotion dec">强暴穷人 ${girl}</span>${cycleKnown && pregKnown ? ` pregnant` : ``} 无论如何，定期在...内射精 ${him} 直到。`);
							if (cycleKnown && pregKnown) {
								r.push(`<span class="pregnant">conception</span> is confirmed.`);
							} else {
								r.push(`受孕的可能性很高。`);
							}
							slave.devotion -= 2;
						}
						addRapeFlaw(slave);
					} else if (slave.devotion < 75) {
						if (slave.fetish === Fetish.PREGNANCY && slave.fetishStrength > 60) {
							if (slave.fetishKnown === 1) {
								r.push(`${slave.slaveName}，一个怀孕癖，`);
							} else {
								r.push(`${slave.slaveName}`);
							}
							r.push(`is <span class="devotion inc">非常愿意被你的女班长繁殖</span>，并急切地接受${his} 上司的阴茎无保护直到。`);
							if (cycleKnown && pregKnown) {
								r.push(`<span class="pregnant">conception</span> is verified.`);
							} else {
								r.push(`受孕的可能性很高。`);
							}
							slave.devotion += 2;
							if (slave.fetishStrength <= 95 && slave.fetishKnown === 1) {
								r.push(`如此彻底地满足 ${his} 的怀孕幻想<span class="fetish inc">强化了 ${his} 的恋物癖。</span>`);
								slave.fetishStrength += 4;
							} else {
								r.push(`${His}的热情暴露了${his} <span class="fetish gain">隐藏的怀孕癖。</span>`);
								slave.fetishKnown = 1;
							}
							slave.need = 0;
						} else {
							r.push(`${slave.slaveName} 愿意被女班长配种，并接受 ${his} 上司的阴茎无保护直到。`);
							if (cycleKnown && pregKnown) {
								r.push(`<span class="pregnant">conception</span> is verified.`);
							} else {
								r.push(`受孕的可能性很高。`);
							}
						}
					} else {
						if (slave.fetish === Fetish.PREGNANCY && slave.fetishStrength > 60) {
							if (slave.fetishKnown === 1) {
								r.push(`${slave.slaveName}，一个怀孕癖，`);
							} else {
								r.push(`${slave.slaveName}`);
							}
							r.push(`考虑让你的女班长为其配种 <span class="devotion inc">a dream come true,</span> 并且每天都被无套操弄，直到。`);
							if (cycleKnown && pregKnown) {
								r.push(`<span class="pregnant">conception</span> is verified.`);
							} else {
								r.push(`受孕的可能性很高。`);
							}
							slave.devotion += 2;
							if (slave.fetishStrength <= 95 && slave.fetishKnown === 1) {
								r.push(`如此彻底地满足 ${his} 的怀孕幻想<span class="fetish inc">强化了 ${his} 的恋物癖。</span>`);
								slave.fetishStrength += 4;
							} else {
								r.push(`${His}的热情显露出${his} <span class="fetish gain">潜在的怀孕癖。</span>`);
								slave.fetishKnown = 1;
							}
							slave.need = 0;
						} else {
							r.push(`${slave.slaveName}<span class="devotion inc">非常愿意被配种</span>，由${he}所尊敬的女主管执行，并顺从地无套承受${his}上级的鸡巴，直到。`);
							if (cycleKnown && pregKnown) {
								r.push(`<span class="pregnant">conception</span> is verified.`);
							} else {
								r.push(`受孕的可能性很高。`);
							}
							slave.devotion += 1;
						}
					}
				}
				App.EndWeek.saVars.HGCum -= 1;
				if (slave.mpreg === 1) {
					seX(slave, "anal", S.HeadGirl, "penetrative", 10);
				} else {
					seX(slave, "vaginal", S.HeadGirl, "penetrative", 10);
				}
			}
		} else if (Stud && slave.ID !== V.StudID && V.universalRulesImpregnation === "Stud" && (slave.pregKnown === 0 || (V.universalRulesSuperfetationImpregnation === 1 && slave.geneticQuirks.superfetation === 2 && (slave.pregKnown === 1 || V.geneticMappingUpgrade > 0 || slave.counter.birthsTotal > 0)))) {
			const {
				He2, he2, his2, him2, himself2,
			} = getPronouns(Stud).appendSuffix('2');
			if ((slave.StudExclude === 1 || slave.breedingMark === 1) && (Stud.career !== "a breeding bull" || Stud.fetish !== Fetish.MINDBROKEN || !canMove(Stud))) {
				r.push(`是${Stud.slaveName}提供精液给${fertileText} 奴隶，但 ${slave.slaveName} 不在名单上。`);
			} else if (V.universalHGImpregnateMasterSuiteToggle === 1 && [Job.MASTERSUITE, Job.CONCUBINE].includes(slave.assignment)) {
				r.push(`${Stud.slaveName}的职责是为${fertileText}奴隶提供精子，但${slave.slaveName}不准碰。`);
			} else if (App.EndWeek.saVars.StudCum === 0) {
				r.push(`是${Stud.slaveName}提供精液给${fertileText} 奴隶，但你的种马每周只能射出足够让有限数量奴隶受孕的精液。`);
			} else if (!canBreed(slave, Stud)) {
				r.push(`是${Stud.slaveName}'担任为${fertileText}的奴隶提供精子的角色，但${his2}的精子无法使${slave.slaveName}受孕'的卵子，所以强行结合毫无意义。`);
			} else {
				const pregKnown = tryKnockMeUp(slave, 100, 2, Stud);
				let StudRandiness = 0; // used to control the slave reaction. 1 - fucks slave, -1 - slave fucks stud, 0 - inert
				r.push(`这是${Stud.slaveName}的职责`);
				// stud's reaction to the role
				if (Stud.fuckdoll > 0) {
					r.push(`提供精液给${him}; 所有${he} 需要做的就是向套装发出信号以刺激射精。`);
				} else if (Stud.fetish === Fetish.MINDBROKEN) {
					if (Stud.career === "a breeding bull" && canMove(Stud)) {
						r.push(`受孕${fertileText} 奴隶，这项任务是这位多情的种马兴致勃勃地完成的，而且不太在意规则。`);
						StudRandiness = 1;
					} else {
						r.push(`为 ${him} 提供精子，这项任务通常需要 ${him} 来完成全部工作。`);
						StudRandiness = -1;
					}
				} else if (Stud.career === "a breeding bull") {
					if (Stud.fetish === Fetish.PREGNANCY && Stud.fetishKnown === 1 && Stud.fetishStrength > 60) {
						r.push(`受孕${him}，一项你那位怀孕恋物癖种马认为 <span class="devotion inc">简直是命中注定。</span>`);
						Stud.devotion += 3;
						if (Stud.fetishStrength <= 95) {
							r.push(`这个机会<span class="fetish inc">通过纵容强化了${his2}的怀孕癖</span>。`);
							Stud.fetishStrength += 4;
						}
					} else if (Stud.fetish === Fetish.DOM && Stud.fetishKnown === 1 && Stud.fetishStrength > 60) {
						r.push(`填充${him}怀孕，这项任务由你支配型的种马 <span class="devotion inc">执行得非常尽兴。</span>`);
						Stud.devotion += 2;
						if (Stud.fetishStrength <= 95) {
							r.push(`这个机会<span class="fetish inc">通过纵容强化了${his2}的支配倾向</span>。`);
							Stud.fetishStrength += 4;
						}
					} else {
						r.push(`让${him}怀孕，你的种马觉得<span class="devotion inc">${he2}正是为此而生。</span>`);
						Stud.devotion += 1;
					}
					StudRandiness = 1;
				} else if (Stud.devotion < -20) {
					if (Stud.trust > 20) {
						if (Stud.fetish === Fetish.PREGNANCY && Stud.fetishKnown === 1 && Stud.fetishStrength > 60) {
							r.push(`让${him}怀孕，你的怀孕癖种马<span class="trust inc">充分利用</span>来将${himself2}深深烙印在你的顶层公寓里。`);
							if (Stud.fetishStrength <= 95) {
								r.push(`这个机会<span class="fetish inc">通过纵容强化了${his2}的怀孕癖</span>。`);
								Stud.fetishStrength += 4;
							}
						} else if (Stud.fetish === Fetish.DOM && Stud.fetishKnown === 1 && Stud.fetishStrength > 60) {
							r.push(`填充${him} 怀孕，这项任务由你支配型的种马 <span class="trust inc">carries out with glee</span> as ${he2} 稳定地支配着你的奴隶。`);
							if (Stud.fetishStrength <= 95) {
								r.push(`这个机会<span class="fetish inc">通过纵容强化了${his2}的支配倾向</span>。`);
								Stud.fetishStrength += 4;
							}
						} else {
							r.push(`让${him}怀孕，你的种马<span class="trust inc">引以为傲</span>，为${he2}从你那里夺走的每一个子宫。`);
						}
						Stud.trust += 3;
						StudRandiness = 1;
					} else if (Stud.trust >= -20) {
						if (Stud.fetish === Fetish.PREGNANCY && Stud.fetishKnown === 1 && Stud.fetishStrength > 60) {
							r.push(`填充${him} 怀孕，这项任务你恋孕癖的种马 <span class="trust inc">takes unwarranted pride</span> in.`);
							Stud.trust += 3;
							if (Stud.fetishStrength <= 95) {
								r.push(`这个机会<span class="fetish inc">通过纵容强化了${his2}的怀孕癖</span>。`);
								Stud.fetishStrength += 2;
							}
						} else if (Stud.fetish === Fetish.DOM && Stud.fetishKnown === 1 && Stud.fetishStrength > 60) {
							r.push(`填充${him}怀孕，这项任务由你支配型的种马 <span class="trust inc">不加掩饰地感到自豪。</span>`);
							Stud.trust += 3;
							if (Stud.fetishStrength <= 95) {
								r.push(`这个机会<span class="fetish inc">通过纵容强化了${his2}的支配倾向</span>。`);
								Stud.fetishStrength += 2;
							}
						} else {
							r.push(`让${him}怀孕，你的种马<span class="trust inc">对此擅自越权</span>。`);
							Stud.trust += 2;
						}
						StudRandiness = 1;
					} else {
						if (Stud.fetish === Fetish.PREGNANCY && Stud.fetishKnown === 1 && Stud.fetishStrength > 60) {
							r.push(`让${him}怀孕，你的怀孕癖种马<span class="trust inc">逐渐热衷于</span>，尽管${his2}害怕你。`);
							Stud.trust += 1;
							if (Stud.fetishStrength <= 95) {
								r.push(`这个机会<span class="fetish inc">通过纵容强化了${his2}的怀孕癖</span>。`);
								Stud.fetishStrength += 1;
							}
							StudRandiness = 1;
						} else if (Stud.fetish === Fetish.MASOCHIST && Stud.fetishKnown === 1 && Stud.fetishStrength > 60) {
							r.push(`为${him}提供精子，这项任务让你的受虐狂种马<span class="trust inc">加以利用</span>，尽管${his2}害怕你。`);
							Stud.trust += 1;
							if (Stud.fetishStrength <= 95) {
								r.push(`这一机会<span class="fetish inc">通过纵容强化了${his2}的受虐倾向</span>。`);
								Stud.fetishStrength += 1;
							}
							StudRandiness = -1;
						} else if (Stud.fetish === Fetish.SUBMISSIVE && Stud.fetishKnown === 1 && Stud.fetishStrength > 60) {
							r.push(`为${him}提供精子，这项任务让你的顺从种马<span class="trust inc">逐渐接受</span>，尽管${his2}害怕你。`);
							Stud.trust += 1;
							if (Stud.fetishStrength <= 95) {
								r.push(`这一机会<span class="fetish inc">通过纵容强化了${his2}的倾向</span>。`);
								Stud.fetishStrength += 1;
							}
							StudRandiness = -1;
						} else {
							r.push(`受孕${him}, 这项任务你的种马在……之下难以应付 ${his2} 对你充满压倒性的恐惧。`);
							StudRandiness = -1;
						}
					}
				} else if (Stud.devotion <= 20) {
					if (Stud.trust >= -20) {
						if (Stud.fetish === Fetish.PREGNANCY && Stud.fetishKnown === 1 && Stud.fetishStrength > 60) {
							r.push(`受孕${him}, 这项任务你恋孕癖的种马承担 <span class="devotion inc">hesitant pleasure</span> in.`);
							Stud.devotion += 1;
							if (Stud.fetishStrength <= 95) {
								r.push(`这个机会<span class="fetish inc">通过纵容强化了${his2}的怀孕癖</span>。`);
								Stud.fetishStrength += 2;
							}
							StudRandiness = 1;
						} else if (Stud.fetish === Fetish.SUBMISSIVE && Stud.fetishKnown === 1 && Stud.fetishStrength > 60) {
							r.push(`为${him}提供精子，这项任务让你的顺从种马<span class="devotion inc">很享受</span>，远超${he2}所表露的程度。`);
							Stud.devotion += 1;
							if (Stud.fetishStrength <= 95) {
								r.push(`这一机会<span class="fetish inc">通过纵容强化了${his2}的倾向</span>。`);
								Stud.fetishStrength += 2;
							}
							StudRandiness = -1;
						} else {
							r.push(`受孕${him}, 一项你的种马会谨慎对待的任务。`);
							StudRandiness = 1;
						}
					} else {
						if (Stud.fetish === Fetish.PREGNANCY && Stud.fetishKnown === 1 && Stud.fetishStrength > 60) {
							r.push(`受孕${him}, 一项你的恋孕癖种马会带着些许 <span class="devotion inc">pleasure</span> in, despite ${his2} 对你恐惧。`);
							Stud.devotion += 1;
							if (Stud.fetishStrength <= 95) {
								r.push(`这一机会<span class="fetish inc">通过纵容强化了${his2}的倾向</span>。`);
								Stud.fetishStrength += 1;
							}
						} else if (Stud.fetish === Fetish.MASOCHIST && Stud.fetishKnown === 1 && Stud.fetishStrength > 60) {
							r.push(`提供精液给${him}, 一项任务，你的受虐 Stud <span class="devotion inc">出人意料地愿意</span>去复杂化，尽管 ${his2} 对你的恐惧，以激起 ${him}.`);
							Stud.devotion += 1;
							if (Stud.fetishStrength <= 95) {
								r.push(`这一机会<span class="fetish inc">通过纵容强化了${his2}的受虐倾向</span>。`);
								Stud.fetishStrength += 1;
							}
						} else if (Stud.fetish === Fetish.SUBMISSIVE && Stud.fetishKnown === 1 && Stud.fetishStrength > 60) {
							r.push(`为${him}提供精子，这项任务你的顺从种马<span class="devotion inc">非常乐意</span>让${him}来承担责任。`);
							Stud.devotion += 1;
							if (Stud.fetishStrength <= 95) {
								r.push(`这一机会<span class="fetish inc">通过纵容强化了${his2}的倾向</span>。`);
								Stud.fetishStrength += 1;
							}
						} else {
							r.push(`受孕${him}, 一项你的种马因担心……会怎样而认真对待的任务 ${him} 应该 ${he} 失败。`);
						}
						StudRandiness = 1;
					}
				} else {
					if (Stud.fetish === Fetish.PREGNANCY && Stud.fetishKnown === 1 && Stud.fetishStrength > 60) {
						r.push(`受孕${him}，你的恋孕癖种马 <span class="devotion inc">非常高兴</span>要接受任务。`);
						Stud.devotion += 2;
						if (Stud.fetishStrength <= 95) {
							r.push(`这个机会<span class="fetish inc">通过纵容强化了${his2}的怀孕癖</span>。`);
							Stud.fetishStrength += 4;
						}
					} else if (Stud.fetish === Fetish.DOM && Stud.fetishKnown === 1 && Stud.fetishStrength > 60) {
						r.push(`填充${him} 怀孕，这项任务由你支配型的种马 <span class="devotion inc">enjoys the perks of.</span>`);
						Stud.devotion += 2;
						if (Stud.fetishStrength <= 95) {
							r.push(`这一机会<span class="fetish inc">通过纵容强化了${his2}的倾向</span>。`);
							Stud.fetishStrength += 4;
						}
					} else {
						r.push(`受孕${him}, 你的种马尽职地着手的一项任务。`);
					}
					StudRandiness = 1;
				}
				// slave's response to the deed
				if (slave.fuckdoll === 0 && slave.fetish !== Fetish.MINDBROKEN) {
					if (Stud.fuckdoll > 0) {
						if (slave.career === "a dairy cow" && slave.devotion <= 20) {
							r.push(`${slave.slaveName} <span class="devotion dec">并不高兴</span>对于 ${he} 预计会使用注射器来`);
							if (cycleKnown && pregKnown) {
								r.push(`<span class="pregnant">受精${himself}.</span>`);
							} else {
								r.push(`授精 ${himself}.`);
							}
							slave.devotion -= 2;
						} else if (slave.devotion <= 20 && slave.trust >= -20) {
							r.push(`${slave.slaveName} <span class="trust dec">感到震惊</span>对于 的状态 ${Stud.slaveName} 和 <span class="devotion dec">十分生气</span> 对于 ${he} 被迫不仅要怀上 ${his2} 孩子，但要挤奶 ${him2} 和注入 ${his2} cum into ${his} ${pussy}直到 ${he}`);
							if (cycleKnown && pregKnown) {
								r.push(`<span class="pregnant">conceives.</span>`);
							} else {
								r.push(`有可能受孕。`);
							}
							slave.trust -= 4;
							slave.devotion -= 4;
						} else if (slave.devotion <= 20) {
							r.push(`${slave.slaveName} <span class="trust dec">极度恐慌</span>，因为${Stud.slaveName}的状况，并且<span class="devotion dec">不得不被强迫</span>去`);
							if (cycleKnown && pregKnown) {
								r.push(`<span class="pregnant">conceive ${his2}孩子。</span>`);
							} else {
								r.push(`可能让${his2}怀孕。`);
							}
							slave.trust -= 10;
							slave.devotion -= 10;
						} else if (slave.devotion <= 75) {
							if (slave.fetish === Fetish.PREGNANCY && slave.fetishKnown === 1 && slave.fetishStrength > 60) {
								r.push(`${slave.slaveName}，一名怀孕的恋物癖者，<span class="devotion inc">非常愿意</span>将${his2}股精液深深注入${his} ${pussy}，直到${he}`);
								if (cycleKnown && pregKnown) {
									r.push(`<span class="pregnant">conceives.</span>`);
								} else {
									r.push(`希望受孕。`);
								}
								slave.devotion += 1;
								satisfiedPregFetish = 1;
								slave.need -= 10;
							} else {
								r.push(`${slave.slaveName} 愿意怀上你种马的孩子并注射 ${his2}精液注入 ${his} ${pussy}直到 ${he}`);
								if (cycleKnown && pregKnown) {
									r.push(`<span class="pregnant">conceives.</span>`);
								} else {
									r.push(`希望受孕。`);
								}
							}
						} else {
							if (slave.fetish === Fetish.PREGNANCY && slave.fetishKnown === 1 && slave.fetishStrength > 60) {
								r.push(`${slave.slaveName}，一名怀孕的恋物癖者，<span class="devotion inc">急切地</span>整个星期都在将一股又一股精液注入${his}饥渴的${pussy}，`);
								if (cycleKnown && pregKnown) {
									r.push(`<span class="pregnant">guaranteeing conception.</span>`);
								} else {
									r.push(`希望能确保受孕。`);
								}
								slave.devotion += 1;
								satisfiedPregFetish = 1;
								slave.need -= 10;
							} else {
								r.push(`${slave.slaveName} 是 <span class="devotion inc">十分乐意</span> 怀上你种马的孩子并尽职地注射 ${himself} 与 ${his2} 装载直到 `);
								if (cycleKnown && pregKnown) {
									r.push(`<span class="pregnant">conception</span> is verified.`);
								} else {
									r.push(`受孕的可能性很高。`);
								}
								slave.devotion += 1;
							}
						}
					} else if (Stud.dick === 0) {
						if (slave.career === "a dairy cow" && slave.devotion <= 20) {
							r.push(`${slave.slaveName} 感到需要被你的种马配种,`);
							if (StudRandiness === 1) {
								r.push(`但<span class="devotion dec">难以接受</span>自己成为${cycleKnown ? `<span class="pregnant">受精</span>` : `inseminated`} by a mate with no dick.`);
								slave.need -= 10;
								StudVaginal = 1;
							} else {
								r.push(`但介于 ${his} 伴侣没有阴茎而不得不 ${cycleKnown ? `<span class="pregnant">inseminate ${himself}</span>` : `inseminate ${himself}`} with a syringe, the experience <span class="devotion dec">is not very pleasant.</span>`);
							}
							slave.devotion -= 1;
						} else if (slave.devotion <= 20 && slave.trust >= -20) {
							if (StudRandiness === 1) {
								r.push(`${slave.slaveName}试图反抗${him2}，于是${Stud.slaveName}教导${him2}，${he2}不需要阴茎<span class="devotion dec">也能强奸可怜的${girl}</span>怀孕者。`);
								r.push(`${He2}定期在${him}内射精直到`);
								if (cycleKnown && pregKnown) {
									r.push(`<span class="pregnant">conception</span> is confirmed,`);
								} else {
									r.push(`受孕的可能性较大，`);
								}
								r.push(`<span class="trust dec">非常需要 ${his} 恐怖.</span>`);
								slave.devotion -= 4;
								slave.trust -= 4;
								StudVaginal = 1;
							} else {
								r.push(`${slave.slaveName}发现${Stud.slaveName}与${he}处境相似，所以${he}尽量让这件事<span class="trust inc">对双方都尽可能愉快</span>，尽管其中颇为尴尬，`);
								r.push(`同时尽${his}最大努力不去在意${Stud.slaveName}正被迫${cycleKnown ? `<span class="pregnant">让${him}怀孕。</span>` : `impregnate ${him}.`}`);
								slave.trust += 4;
								slave.need = 0;
							}
						} else if (slave.devotion <= 20) {
							if (StudRandiness === 1) {
								r.push(`${slave.slaveName}, 虽然恐惧地顺从，但对被配种并不满意，所以 ${Stud.slaveName}被迫<span class="devotion dec">强奸穷人${girl}</span>${cycleKnown ? ` pregnant` : ``}, regularly squirting cum into ${his} ${pussy} until`);
								if (cycleKnown && pregKnown) {
									r.push(`<span class="pregnant">conception</span> is confirmed.`);
								} else {
									r.push(`受孕的可能性很高。`);
								}
								slave.devotion -= 4;
							} else {
								r.push(`${slave.slaveName}发现${Stud.slaveName}对操${him}并不热衷，<span class="devotion dec">这使得随之而来的强奸格外令人不快</span>，当${he2}时`);
								if (cycleKnown && pregKnown) {
									r.push(`<span class="pregnant">强行将婴儿放入${him}.</span>`);
								} else {
									r.push(`试图强行让${him}怀孕。`);
								}
								slave.devotion -= 6;
							}
						} else if (slave.devotion <= 75) {
							if (slave.fetish === Fetish.PREGNANCY && slave.fetishKnown === 1 && slave.fetishStrength > 60) {
								r.push(`${slave.slaveName}，一个对怀孕有癖好的人，`);
								if (StudRandiness === 1) {
									r.push(`<span class="devotion inc">very willing to be bred</span> 被你的种马配种，但从未料到会 ${cycleKnown ? `<span class="pregnant">通过阴部摩擦受孕。</span>` : `impregnated via tribbing.`}`);
									slave.need -= 20;
									StudVaginal = 1;
								} else {
									r.push(`<span class="devotion inc">乐于</span>为你的种马生孩子，方法是把${his2}股精液深深注入${his} ${pussy}，直到${he}`);
									if (cycleKnown && pregKnown) {
										r.push(`<span class="pregnant">conceives.</span>.`);
									} else {
										r.push(`希望受孕。`);
									}
								}
								slave.devotion += 1;
								satisfiedPregFetish = 1;
							} else {
								r.push(`${slave.slaveName} 愿意怀上你的种马的孩子并且`);
								if (StudRandiness === 1) {
									r.push(`允许${him2}`);
									if (cycleKnown && pregKnown) {
										r.push(`有效<span class="pregnant">trib ${him}怀孕了。</span>`);
									} else {
										r.push(`尝试让${him}怀孕。`);
									}
									slave.need -= 20;
									StudVaginal = 1;
								} else {
									if (slave.fetish === Fetish.SADIST || slave.fetish === Fetish.DOM) {
										r.push(`毫不耽搁地处理${his2}的问题，直接采集${his2}的精子`);
									} else {
										r.push(`向 ${himself} 注入 ${his2} 荷载`);
									}
									if (cycleKnown && pregKnown) {
										r.push(`until <span class="pregnant">conception</span> is verified.`);
									} else {
										r.push(`直到怀孕的可能性很大。`);
									}
								}
							}
						} else {
							if (slave.fetish === Fetish.PREGNANCY && slave.fetishKnown === 1 && slave.fetishStrength > 60) {
								r.push(`${slave.slaveName}, 有怀孕癖好，会考虑怀上你的种马的孩子 <span class="devotion inc">a dream come true,</span>`);
								if (StudRandiness === 1) {
									r.push(`但从未想过会是 ${cycleKnown ? `<span class="pregnant">impregnated via tribbing.</span>` : `impregnated via tribbing.`}`);
									slave.need -= 20;
									StudVaginal = 1;
								} else {
									r.push(`并每天将挤出的精液注入${his}饥饿的${pussy}，直到`);
									if (cycleKnown && pregKnown) {
										r.push(`until <span class="pregnant">conception</span> is verified.`);
									} else {
										r.push(`直到怀孕的可能性很大。`);
									}
								}
								slave.devotion += 1;
								satisfiedPregFetish = 1;
							} else {
								r.push(`${slave.slaveName}<span class="devotion inc">相当愿意</span>怀上您的种公的孩子`);
								if (StudRandiness === 1) {
									r.push(`并与${him2}磨阴，直到${he2}射入${him}足够的精子，使<span class="pregnant">怀上孩子。</span>`);
									if (cycleKnown && pregKnown) {
										r.push(`<span class="pregnant">conceive a child.</span>`);
									} else {
										r.push(`希望能怀上孩子。`);
									}
									slave.need -= 20;
									StudVaginal = 1;
								} else {
									r.push(`并尽责地将${his2}股精液注入${himself}，直到。`);
									if (cycleKnown && pregKnown) {
										r.push(`<span class="pregnant">conception</span> is verified.`);
									} else {
										r.push(`受孕的可能性很高。`);
									}
								}
								slave.devotion += 1;
							}
						}
					} else if (canAchieveErection(Stud) && Stud.dick <= 7) { // chastity is temporarily removed, so the only diff between this and canPenetrate() is if the dick actually fits
						if (slave.career === "a dairy cow" && slave.devotion <= 20) {
							r.push(`${slave.slaveName} 感到需要被你的种马配种,`);
							if (StudRandiness === 1) {
								r.push(`并让${himself}顺从地承受${his}配偶雄健的阳具`);
							} else {
								r.push(`而尽管${his}的配偶不情愿，${him}仍强行骑上${his}的阳具`);
							}
							if (cycleKnown && pregKnown) {
								r.push(`until <span class="pregnant">conception</span> is verified.`);
							} else {
								r.push(`直到怀孕的可能性很大。`);
							}
							slave.need -= 50;
						} else if (slave.devotion <= 20 && slave.trust >= -20) {
							if (StudRandiness === 1) {
								r.push(`${slave.slaveName}试图抵抗${him2}，于是${Stud.slaveName}干脆<span class="devotion dec">强奸了可怜的${girl}</span>${cycleKnown ? ` pregnant` : ``}, regularly ejaculating inside ${him} until`);
								if (cycleKnown && pregKnown) {
									r.push(`<span class="pregnant">conception</span> is confirmed.`);
								} else {
									r.push(`怀孕的可能性很高。`);
								}
								slave.devotion -= 4;
								rapeAddsFlaw = 1;
							} else {
								r.push(`${slave.slaveName}发现${Stud.slaveName}与${he}处境相似，因此${he}尽量让这一切<span class="trust inc">对双方都尽可能愉快，</span>尽管难免尴尬，同时${his}尽力不去在意${Stud.slaveName}是被强迫的`);
								if (cycleKnown && pregKnown) {
									r.push(`<span class="pregnant">受孕${him}.</span>`);
								} else {
									r.push(`尝试让 ${him} 受孕。`);
								}
								slave.trust += 4;
								slave.need = 0;
							}
						} else if (slave.devotion <= 20) {
							if (StudRandiness === 1) {
								r.push(`${slave.slaveName}, 尽管恐惧地顺从，却并不乐意被配种，但 ${Stud.slaveName} <span class="devotion dec">强暴穷人 ${girl}</span>${cycleKnown ? ` pregnant` : ``} 无论如何，定期在...内射精 ${him} until`);
								if (cycleKnown && pregKnown) {
									r.push(`<span class="pregnant">conception</span> is confirmed.`);
								} else {
									r.push(`怀孕的可能性很高。`);
								}
								slave.devotion -= 4;
								rapeAddsFlaw = 1;
							} else {
								r.push(`${slave.slaveName}发现${Stud.slaveName}对操${him}并不热衷，<span class="devotion dec">这使得随之而来的强奸格外令人不快</span>，当${he2}时`);
								if (cycleKnown && pregKnown) {
									r.push(`<span class="pregnant">forces a baby into ${him}.</span>`);
								} else {
									r.push(`试图强行让${him}怀孕。`);
								}
								slave.devotion -= 6;
							}
						} else if (slave.devotion <= 75) {
							if (slave.fetish === Fetish.PREGNANCY && slave.fetishKnown === 1 && slave.fetishStrength > 60) {
								r.push(`${slave.slaveName}是个怀孕恋物癖，<span class="devotion inc">非常愿意</span>被您的种公配种，并急切地`);
								if (StudRandiness === 1) {
									r.push(`让 ${his2} 的阴茎裸露着接受`);
								} else {
									r.push(`骑着 ${him2} 不加保护`);
								}
								if (cycleKnown && pregKnown) {
									r.push(`until <span class="pregnant">conception</span> is verified.`);
								} else {
									r.push(`直到怀孕的可能性很大。`);
								}
								slave.devotion += 2;
								satisfiedPregFetish = 1;
								slave.need = 0;
							} else {
								r.push(`${slave.slaveName} 愿意被你的种马配种，并且`);
								if (StudRandiness === 1) {
									r.push(`让 ${his2} 的阴茎裸露着接受`);
								} else {
									if (slave.fetish === Fetish.SADIST || slave.fetish === Fetish.DOM) {
										r.push(`强行接受 ${his2} 的阴茎`);
									} else {
										r.push(`主要骑着${his2}的阴茎原样`);
									}
								}
								if (cycleKnown && pregKnown) {
									r.push(`until <span class="pregnant">conception</span> is verified.`);
								} else {
									r.push(`直到怀孕的可能性很大。`);
								}
								slave.need -= 20;
							}
						} else {
							if (slave.fetish === Fetish.PREGNANCY && slave.fetishKnown === 1 && slave.fetishStrength > 60) {
								r.push(`${slave.slaveName}, 有怀孕癖好，会考虑被你的种马配种 <span class="devotion inc">a dream come true,</span>`);
								if (StudRandiness === 1) {
									r.push(`并被从后面插入`);
								} else {
									r.push(`并骑着${him2}原样`);
								}
								if (cycleKnown && pregKnown) {
									r.push(`daily until <span class="pregnant">conception</span> is verified.`);
								} else {
									r.push(`每天进行，直到很可能受孕。`);
								}
								slave.devotion += 2;
								satisfiedPregFetish = 1;
								slave.need = 0;
							} else {
								r.push(`${slave.slaveName}<span class="devotion inc">相当愿意</span>被您的种公配种，并`);
								if (StudRandiness === 1) {
									r.push(`顺从地接受${his2}的阴茎从后面插入`);
								} else {
									if (slave.fetish === Fetish.SADIST || slave.fetish === Fetish.DOM) {
										r.push(`强行接受 ${his2} 的阴茎`);
									} else {
										r.push(`主要骑着${his2}的阴茎原样`);
									}
								}
								if (cycleKnown && pregKnown) {
									r.push(`until <span class="pregnant">conception</span> is verified.`);
								} else {
									r.push(`直到怀孕的可能性很大。`);
								}
								slave.devotion += 1;
								slave.need -= 30;
							}
						}
						StudPenetrative = 1;
						StudTakesV = 1;
					} else if (canAchieveErection(Stud)) {
						if (slave.career === "a dairy cow" && slave.devotion <= 20) {
							r.push(`${slave.slaveName} 感到需要被你的种马配种，但尽管 ${he}可能，就是无法容纳${his2}巨大的阴茎${his} ${pussy}.`);
							r.push(`不得不只接受前端，直到 ${he}`);
							if (cycleKnown && pregKnown) {
								r.push(`<span class="pregnant">conceives</span>`);
							} else {
								r.push(`可能怀孕`);
							}
							r.push(`<span class="devotion dec">无法让退役奶牛</span>满足。`);
							slave.devotion -= 1;
							StudPenetrative = 1;
							StudTakesV = 1;
						} else if (slave.devotion <= 20 && slave.trust >= -20) {
							if (StudRandiness === 1) {
								r.push(`${slave.slaveName}试图抵抗${him2}，于是${Stud.slaveName}干脆<span class="devotion dec">强奸了可怜的${girl}</span>${cycleKnown ? ` pregnant` : ``}, regularly ejaculating inside ${him} until`);
								if (cycleKnown && pregKnown) {
									r.push(`<span class="pregnant">conception</span> is confirmed.`);
								} else {
									r.push(`怀孕的可能性很高。`);
								}
								slave.devotion -= 4;
								rapeAddsFlaw = 1;
								StudPenetrative = 1;
								StudTakesV = 1;
							} else {
								r.push(`${slave.slaveName}发现${Stud.slaveName}与${he}处境相似，因此${he}尽量让这一切<span class="trust inc">对双方都尽可能愉快，</span>尽管难免尴尬，同时${his}尽力不去在意${Stud.slaveName}是被强迫的`);
								if (cycleKnown && pregKnown) {
									r.push(`<span class="pregnant">impregnate ${him}.</span>`);
								} else {
									r.push(`尝试让${him}怀孕。`);
								}
								slave.trust += 4;
								slave.need = 0;
								StudPenetrative = 1;
							}
						} else if (slave.devotion <= 20) {
							if (StudRandiness === 1) {
								r.push(`${slave.slaveName}, 虽然恐惧地顺从，但对被配种并不满意，所以 ${Stud.slaveName} is forced to <span class="devotion dec">rape the poor ${girl}</span>${cycleKnown ? ` pregnant` : ``}, regularly squirting cum into ${his} ${pussy} until`);
								if (cycleKnown && pregKnown) {
									r.push(`<span class="pregnant">conception</span> is confirmed.`);
								} else {
									r.push(`怀孕的可能性很高。`);
								}
								slave.devotion -= 4;
							} else {
								r.push(`${slave.slaveName}发现${Stud.slaveName}对操${him}并不热衷，<span class="devotion dec">这使得随之而来的强奸格外令人不快</span>，当${he2}时`);
								if (cycleKnown && pregKnown) {
									r.push(`<span class="pregnant">forces a baby into ${him}.</span>`);
								} else {
									r.push(`试图强行让${him}怀孕。`);
								}
								slave.devotion -= 6;
							}
						} else if (slave.devotion <= 75) {
							if (slave.fetish === Fetish.PREGNANCY && slave.fetishKnown === 1 && slave.fetishStrength > 60) {
								r.push(`${slave.slaveName}是个怀孕恋物癖，<span class="devotion inc">非常愿意</span>被您的种公配种，并急切地`);
								if (StudRandiness === 1) {
									r.push(`接受${his2}的阴茎头`);
								} else {
									r.push(`骑着${his2}的阴茎头`);
								}
								if (cycleKnown && pregKnown) {
									r.push(`until <span class="pregnant">conception</span> is verified.`);
								} else {
									r.push(`直到怀孕的可能性很大。`);
								}
								slave.devotion += 2;
								satisfiedPregFetish = 1;
								slave.need = 0;
								StudPenetrative = 1;
								StudTakesV = 1;
							} else {
								r.push(`${slave.slaveName} 愿意被你的种马配种，并且`);
								if (StudRandiness === 1) {
									r.push(`无套吞下${his2}的阳具，尽可能达到${he}所能承受的上限`);
									slave.need -= 20;
									StudPenetrative = 1;
									StudTakesV = 1;
								} else {
									if (slave.fetish === Fetish.SADIST || slave.fetish === Fetish.DOM) {
										r.push(`差点弄伤${himself}，只为把那根庞然大物塞进${his}`);
										if (slave.mpreg === 1) {
											r.push(`ass,`);
										} else {
											r.push(`pussy,`);
										}
										r.push(`但偶尔会爆发`);
										slave.need -= 10;
									} else {
										r.push(`往${his2}的${his} ${pussy}里泵入大量精液`);
									}
								}
								if (cycleKnown && pregKnown) {
									r.push(`until <span class="pregnant">conception</span> is verified.`);
								} else {
									r.push(`直到怀孕的可能性很大。`);
								}
							}
						} else {
							if (slave.fetish === Fetish.PREGNANCY && slave.fetishKnown === 1 && slave.fetishStrength > 60) {
								r.push(`${slave.slaveName}, 有怀孕癖好，会考虑被你的种马配种 <span class="devotion inc">a dream come true,</span>`);
								if (StudRandiness === 1) {
									r.push(`并允许${him2}按${his2}的方式摆布${him}`);
								} else {
									r.push(`并骑在${his2}硕大的阴茎上`);
								}
								if (cycleKnown && pregKnown) {
									r.push(`daily until <span class="pregnant">conception</span> is verified.`);
								} else {
									r.push(`每天进行，直到很可能受孕。`);
								}
								slave.devotion += 2;
								satisfiedPregFetish = 1;
								slave.need = 0;
								StudPenetrative = 1;
								StudTakesV = 1;
							} else {
								r.push(`${slave.slaveName}<span class="devotion inc">相当愿意</span>被您的种公配种，并`);
								if (StudRandiness === 1) {
									r.push(`顺从地含住${his2}阳具的前端`);
									StudPenetrative = 1;
									StudTakesV = 1;
								} else {
									if (slave.fetish === Fetish.SADIST || slave.fetish === Fetish.DOM) {
										r.push(`强行从${his2}巨大的阳具中榨出精液`);
									} else {
										r.push(`主导地挤奶${his2}巨大的阴茎`);
									}
								}
								if (cycleKnown && pregKnown) {
									r.push(`until <span class="pregnant">conception</span> is verified.`);
								} else {
									r.push(`直到怀孕的可能性很大。`);
								}
								slave.devotion += 1;
								slave.need -= 20;
							}
						}
					} else {
						if (slave.career === "a dairy cow" && slave.devotion <= 20) {
							r.push(`${slave.slaveName} 感到需要被你的种马配种，但尽管 ${he}可能，就是无法得到${him2} 硬。`);
							r.push(`被迫给${him2}挤奶，并将${his2}精液注入${himself}，直到${he}`);
							if (cycleKnown && pregKnown) {
								r.push(`<span class="pregnant">conceives</span>`);
							} else {
								r.push(`可能怀孕`);
							}
							r.push(`<span class="devotion dec">disappoints</span> the ex-dairy cow.`);
							slave.devotion -= 1;
						} else if (slave.devotion <= 20 && slave.trust >= -20) {
							r.push(`${slave.slaveName} finds ${Stud.slaveName}处于类似的情况${he}如此，所以他们两人合作让这个过程 <span class="trust inc">尽可能不痛苦,</span>鉴于${he} is`);
							if (cycleKnown && pregKnown) {
								r.push(`<span class="pregnant">无论如何都会从这次怀孕中脱身，</span>。`);
							} else {
								r.push(`无论如何，很可能最终会怀孕。`);
							}
							slave.trust += 4;
							Stud.trust += 4;
						} else if (slave.devotion <= 20) {
							r.push(`${Stud.slaveName} 对可悲之人施以怜悯 ${slave.slaveName}, <span class="devotion dec">加深了他们对你的共同厌恶。</span> ${He2} 仍然必须`);
							if (cycleKnown && pregKnown) {
								r.push(`<span class="pregnant">强迫 ${him} 承受 ${his2} 孩子，</span>然而。`);
							} else {
								r.push(`然而，试图强迫${him}怀上${his2}的孩子。`);
							}
							slave.devotion -= 4;
							Stud.devotion -= 4;
						} else if (slave.devotion <= 75) {
							if (slave.fetish === Fetish.PREGNANCY && slave.fetishKnown === 1 && slave.fetishStrength > 60) {
								r.push(`${slave.slaveName}，一名恋孕癖者，<span class="devotion inc">非常愿意</span>给${him2}挤奶，并将${his}的收获物深深注入${his}的${pussy}，直到${he}`);
								if (cycleKnown && pregKnown) {
									r.push(`<span class="pregnant">conceives.</span>`);
								} else {
									r.push(`有可能受孕。`);
								}
								slave.devotion += 1;
								satisfiedPregFetish = 1;
							} else {
								r.push(`${slave.slaveName} 愿意怀上你的种马的孩子，并把精液灌入 ${his} ${pussy}直到 ${he}`);
								if (cycleKnown && pregKnown) {
									r.push(`<span class="pregnant">conceives.</span>`);
								} else {
									r.push(`有可能受孕。`);
								}
							}
						} else {
							if (slave.fetish === Fetish.PREGNANCY && slave.fetishKnown === 1 && slave.fetishStrength > 60) {
								r.push(`${slave.slaveName}，一名恋孕癖者，<span class="devotion inc">急切地</span>整个星期都把一发又一发的精液挤入${his}饥饿的${pussy}，`);
								if (cycleKnown && pregKnown) {
									r.push(`<span class="pregnant">guaranteeing conception.</span>`);
								} else {
									r.push(`可能会怀孕一个孩子。`);
								}
								slave.devotion += 1;
								satisfiedPregFetish = 1;
							} else {
								r.push(`${slave.slaveName} 是 <span class="devotion inc">非常乐意</span> 为你这匹种马怀上孩子，并尽职地从其身上榨取精液 ${him2} until`);
								if (cycleKnown && pregKnown) {
									r.push(`<span class="pregnant">conception</span> is verified.`);
								} else {
									r.push(`受孕的可能性很高。`);
								}
								slave.devotion += 1;
							}
						}
					}
				} else {
					slave.need -= 30;
				}
				if (satisfiedPregFetish) {
					if (slave.fetishStrength <= 95) {
						r.push(`如此彻底地满足 ${his} 的怀孕幻想<span class="fetish inc">强化了 ${his} 的恋物癖。</span>`);
						slave.fetishStrength += 4;
					}
				}
				if (rapeAddsFlaw) {
					addRapeFlaw(slave);
				}
				App.EndWeek.saVars.StudCum -= 1;
				if (StudPenetrative) {
					seX(slave, "anal", Stud, "penetrative", 10);
					seX(slave, "vaginal", Stud, "penetrative", 10);
					if (StudTakesV) { // Stud may not actually take virginity
						if (slave.mpreg === 1) {
							if (slave.anus === 0) {
								r.push(`${Stud.slaveName} <span class="virginity loss">在这段私情期间夺走了${slave.slaveName}的童贞</span>。`);
								slave.anus++;
							}
						} else {
							if (slave.vagina === 0) {
								r.push(`${Stud.slaveName} <span class="virginity loss">在这段私情期间夺走了${slave.slaveName}的童贞</span>。`);
								slave.vagina++;
							}
						}
					}
				}
				if (StudVaginal) {
					seX(Stud, "vaginal", slave, slave.mpreg === 1 ? "anal" : "vaginal", 10);
				}
			}
		} else if (V.universalRulesImpregnation === "Slaves" && slave.preg === 0 && slave.inseminationExclude !== 1 && ((![Job.CONCUBINE, Job.MASTERSUITE, Job.FUCKTOY].includes(slave.assignment) && slave.relationship !== -3 ) || V.universalHGImpregnateMasterSuiteToggle === 1)) {
			const potentialSlaveFathers = getSlaves().filter(s => s.ID !== slave.ID && isVirile(s) && canBreed(slave, s) && ![Job.AGENT, Job.AGENTPARTNER].includes(s.assignment));
			if (potentialSlaveFathers.size === 0) {
				r.push(`${slave.slaveName} 已到配种期，但你已没有其他奴隶可供采集精子用于 ${him}.`);
			} else {
				const score = (/** @type {FC.SlaveState} */s) => {
					let weight = 1;
					if (s.geneMods.aggressiveSperm === 1) {
						weight *= 20;
					}
					if (s.geneticQuirks.potent === 2) {
						weight *= 5;
					}
					return weight;
				};
				const dadHash = potentialSlaveFathers.asArray().reduce((acc, cur, i) => Object.assign(acc, {[i]: score(cur)}), {});
				const rouletteWinner = hashChoice(dadHash);
				const pregKnown = tryKnockMeUp(slave, 100, 2, potentialSlaveFathers.asArray()[rouletteWinner]);
				r.push(`${slave.slaveName} 已到配种期，于是你让人从奴仆身上榨取精子来为其授精 ${his} 肥沃的`);
				if (slave.mpreg === 1) {
					r.push(`ass`);
				} else {
					r.push(`cunt`);
				}
				r.push(`with.`);
				if (slave.fuckdoll === 0 && slave.fetish !== Fetish.MINDBROKEN) {
					if (slave.devotion <= 20 && slave.trust >= -20) {
						r.push(`${He} 试图抵抗这种待遇，并且大部分时间都在 ${his}天被牢固地束缚着${his}`);
						if (slave.mpreg === 1) {
							r.push(`anus`);
						} else {
							r.push(`pussy`);
						}
						r.push(`悬在空中，以便精液能灌入其中。这套流程让${him}心中充满<span class="devotion dec">仇恨，</span>和<span class="trust dec">恐惧，</span>，因为${he}感到它渗入${his}的子宫。`);
						slave.devotion -= 5;
						slave.trust -= 5;
					} else if (slave.devotion <= 20) {
						r.push(`${He}因恐惧而颤抖，${he} 感觉推杆将你们共同的精液注入 ${his}子宫。`);
					} else if (slave.fetish === Fetish.PREGNANCY && slave.fetishStrength > 60) {
						r.push(`${He} 是 <span class="devotion inc">异常高兴</span> 地接受这种待遇，<span class="trust inc">信任地</span> 作为你的精液储存库直到 ${he}'取走了最后一滴。${He}'被持续不断的授精弄得如此兴奋，光是感觉到推杆插入 ${him} 通常就足以带来 ${him} 达到高潮。`);
						slave.devotion += 5;
						slave.trust += 5;
						if (slave.fetishKnown === 1 && slave.fetishStrength <= 95) {
							r.push(`如此彻底地满足 ${his} 的怀孕幻想<span class="fetish inc">强化了 ${his} 的恋物癖。</span>`);
							slave.fetishStrength += 4;
						} else if (slave.fetishKnown === 0) {
							r.push(`你现在很清楚 ${his}<span class="fetish gain">潜在的怀孕恋物癖。</span>`);
							slave.fetishKnown = 1;
						}
						slave.need = 0;
					} else {
						r.push(`${He}在这方面尽职地服侍你，<span class="trust inc">信任地</span>接受你们共同的精液进入${his}的子宫。`);
						slave.trust += 5;
					}
				}
				if (potentialSlaveFathers.size > 1) {
					r.push(`你无从得知是哪个奴隶 ${he}`);
					if (cycleKnown && pregKnown) {
						r.push(`<span class="pregnant">conceives</span> 从，因此在父亲身份得到确认之前，这仍是个谜。`);
					} else {
						r.push(`会由此受孕，因此在怀孕和父亲身份得到确认之前，这仍是个谜。`);
					}
				} else {
					r.push(`你相当清楚是哪个奴隶 ${he} `);
					if (cycleKnown && pregKnown) {
						r.push(`<span class="pregnant">conceived</span> 怀上的，鉴于只有一个供体。`);
					} else {
						r.push(`可能怀上谁的，鉴于只有一个供体。`);
					}
				}
			}
		} else if (V.universalRulesImpregnation === "Citizens" && slave.eggType === "human" && slave.preg === 0 && slave.inseminationExclude !== 1 && ((![Job.CONCUBINE, Job.MASTERSUITE, Job.FUCKTOY].includes(slave.assignment) && slave.relationship !== -3) || V.universalHGImpregnateMasterSuiteToggle === 1)) {
			r.push(`${slave.slaveName} 已准备好为生态建筑生育孩子，所以 ${he} is`);
			if (slave.fuckdoll > 0) {
				r.push(`被安置在顶层公寓外广场的简易床上供市民操 ${his} ${fertileText}`);
				if (slave.mpreg === 1) {
					r.push(`rear`);
				} else {
					r.push(`pussy`);
				}
				r.push(`直到${his}的套装提醒你，那个${he}很可能已经${cycleKnown ? `<span class="pregnant">受孕了。</span>` : `conceived.`}`);
			} else if (slave.fetish === Fetish.MINDBROKEN) {
				r.push(`被安置在顶层公寓外广场的简易床上供市民操 ${his} ${fertileText}`);
				if (slave.mpreg === 1) {
					r.push(`rear`);
				} else {
					r.push(`pussy`);
				}
				r.push(`直到 ${he} is ${cycleKnown ? `<span class="pregnant">被彻底播种。</span>` : `thoroughly bred.`}`);
			} else if (slave.devotion <= 20 && slave.trust >= -20) {
				r.push(`被锁在广场上，供市民随意享用 ${his} ${fertileText}`);
				if (slave.mpreg === 1) {
					r.push(`肛门。`);
				} else {
					r.push(`小穴。`);
				}
				r.push(`被沦为公共精液容器，使 ${him}带着<span class="devotion dec">仇恨，</span>和<span class="trust dec">恐惧，</span>`);
				r.push(`and ${cycleKnown ? `<span class="pregnant">怀孕</span>` : `possibly pregnant`} 怀上某个陌生男人的种。`);
				slave.devotion -= 7;
				slave.trust -= 7;
			} else if (slave.devotion <= 20) {
				r.push(`被镣铐锁在广场上，供市民随意享用 ${his} ${fertileText}`);
				if (slave.mpreg === 1) {
					r.push(`肛门。`);
				} else {
					r.push(`小穴。`);
				}
				r.push(`${He} 因恐惧而顺从，任由一个又一个男人射在里面 ${him} until`);
				if (cycleKnown) {
					r.push(`<span class="pregnant">pregnancy is assured.</span>`);
				} else {
					r.push(`怀孕的可能性很高。`);
				}
			} else if (slave.fetish === Fetish.PREGNANCY && slave.fetishStrength > 60) {
				r.push(`<span class="trust inc"></span>被允许在顶层公寓外<span class="devotion inc">兴高采烈地</span>献上${his} ${fertileText}`);
				if (slave.mpreg === 1) {
					r.push(`rear`);
				} else {
					r.push(`pussy`);
				}
				r.push(`直到${he}觉得${he}已经彻底`);
				if (cycleKnown) {
					r.push(`<span class="pregnant">impregnated.</span>`);
				} else {
					r.push(`inseminated.`);
				}
				r.push(`${He}'s 被勃起选择撩拨得如此兴奋，以至于 ${he} 往往仅因被插入就达到高潮。`);
				slave.devotion += 5;
				slave.trust += 5;
				if (slave.fetishKnown === 1 && slave.fetishStrength <= 95) {
					r.push(`如此彻底地满足 ${his} 的怀孕幻想<span class="fetish inc">强化了 ${his} 的恋物癖。</span>`);
					slave.fetishStrength += 4;
				} else if (slave.fetishKnown === 0) {
					r.push(`你现在很清楚 ${his}<span class="fetish gain">潜在的怀孕恋物癖。</span>`);
					slave.fetishKnown = 1;
				}
				if (slave.mpreg === 1) {
					seX(slave, "anal", "public", "penetrative", 5);
				} else {
					seX(slave, "vaginal", "public", "penetrative", 5);
				}
				slave.need = 0;
			} else if ([Job.CONCUBINE, Job.MASTERSUITE, Job.FUCKTOY].includes(slave.assignment) || slave.relationship === -3) {
				r.push(`被命令离开顶层公寓并献身 ${his} ${fertileText}`);
				if (slave.mpreg === 1) {
					r.push(`rear`);
				} else {
					r.push(`pussy`);
				}
				r.push(`向市民提供，直到${he}已经承受了足够多的阴茎，足以`);
				if (cycleKnown) {
					r.push(`<span class="pregnant">conceive.</span>`);
				} else {
					r.push(`很可能怀孕。`);
				}
				if (!isVirile(V.PC)) {
					r.push(`${He} 恭敬地执行任务，即便这感觉是一种 <span class="trust dec">little wrong.</span>`);
					slave.trust -= 2;
				} else {
					r.push(`${He}不情愿地执行任务，<span class="trust dec">害怕</span>你对${him}失去兴趣。`);
					slave.trust -= 7;
				}
			} else {
				r.push(`被允许离开顶层公寓去献身 ${his} ${fertileText}`);
				if (slave.mpreg === 1) {
					r.push(`rear`);
				} else {
					r.push(`pussy`);
				}
				r.push(`向市民提供，直到${he}已经承受了足够多的阴茎，足以`);
				if (cycleKnown) {
					r.push(`<span class="pregnant">conceive.</span>`);
				} else {
					r.push(`很可能怀孕。`);
				}
				if (!isVirile(V.PC)) {
					r.push(`${He}忠实地执行任务，<span class="trust inc">信任</span>你在这件事上的判断。`);
					slave.trust += 5;
				} else {
					r.push(`${He} 尽职尽责地完成任务，但能够'忍不住 <span class="devotion dec">疑问</span> 为什么你不't doing this yourself.`);
					slave.devotion -= 5;
				}
			}
			if (FutureSocieties.isActive('FSRestart')) {
				if (slave.breedingMark === 1) {
					r.push(`The Societal Elite <span class="reputation inc">appreciate the offering</span> 并主动确保 ${his}孩子是值得的。`);
					repX(V.FSSingleSlaveRep, "publicBreeding", slave);
				} else {
					r.push(`社会认为这<span class="reputation dec">极其令人反感，</span>但他们仍然选择使用${him}。`);
					repX(V.FSSingleSlaveRep * -2, "publicBreeding", slave);
					if (V.eugenicsFullControl !== 1) {
						r.push(`The Societal Elite <span class="warning">judge you harshly</span> 以惩罚这种公然炫耀肆意生育的行为。`);
						V.failedElite += 5;
					} else {
						r.push(`其余的社会精英对你的行为视而不见，希望避免招致更多怒火。`);
					}
				}
			} else if ([Job.CONCUBINE, Job.MASTERSUITE, Job.FUCKTOY].includes(slave.assignment) || slave.relationship === -3) {
				if (FutureSocieties.isActive('FSPaternalist') && slave.relationship === -3) {
					r.push(`社会对让您的妻子经历这种事颇有微词 <span class="reputation dec">horribly distasteful,</span> 然而有些人仍决定抛开顾虑，使用 ${him}无论如何。`);
					repX(V.FSSingleSlaveRep * -2, "publicBreeding", slave);
				} else {
					r.push(`The people are <span class="reputation inc">thrilled</span> 以接触您最私人的奴隶。`);
					repX(V.FSSingleSlaveRep * 2, "publicBreeding", slave);
				}
			}
			if (slave.mpreg === 1) {
				seX(slave, "anal", "public", "penetrative", 15);
			} else {
				seX(slave, "vaginal", "public", "penetrative", 15);
			}
			if (isFertile(slave)) {
				if (FutureSocieties.isActive('FSRestart') && slave.breedingMark === 1) {
					knockMeUp(slave, 100, 2, -6);
				} else {
					knockMeUp(slave, 100, 2, -2);
				}
			}
		} else if (impregEvent && isFertile(slave)) {
			runPregEvent(impregEvent.fatherId, impregEvent.message, impregEvent.callback);
		} else if (conceptionSeed > (50 - (V.reproductionFormula * 10))) {
			switch (slave.assignment) {
				case Job.REST:
				case Job.CONFINEMENT:
				case Job.CELLBLOCK:
					/* these assignments are safe from random impregnation */
					break;
				case Job.CONCUBINE:
					if (slave.fuckdoll === 0 && slave.fetish !== Fetish.MINDBROKEN && canImpreg(slave, V.PC, !fertKnown(slave))) {
						const pregKnown = slave.pregKnown;
						r.push(`作为你的妾室，${he}会注意只分享${his} ${fertileText}`);
						if (slave.mpreg === 1) {
							r.push(`ass`);
						} else {
							r.push(`pussy`);
						}
						r.push(`与你同在。`);
						tryKnockMeUp(slave, 100, 2, V.PC);
						if (!pregKnown && slave.pregKnown) { // Discovered pregnancy
							r.push(`${His} efforts paid off; <span class="pregnant">${he}已经怀上了您的孩子。</span>`);
						}
					}
					break;
				case Job.MASTERSUITE:
					if (pcCanKnockUpSlave(slave)) {
						pcDoKnockUpSlave(slave);
					} else { // look for a random father among master suite slaves
						const msSlaves = getSlaves().filter((s) => s.assignment === Job.MASTERSUITE).asArray().shuffle();
						for (const msSlave of msSlaves) {
							if (canImpreg(slave, msSlave, !fertKnown(slave)) && App.Utils.sexAllowed(slave, msSlave)) {
								/* catch for self-impregnation */
								if (slave.ID === msSlave.ID) {
									if (conceptionSeed <= 95) {
										continue; /* 95% chance not to self-impregnate */
									}
								}
								/* found eligible father */
								const pregKnown = slave.pregKnown;
								tryKnockMeUp(slave, 100, 2, msSlave);
								if (!pregKnown && slave.pregKnown) { // discovered pregnancy
									r.push(`在所有未采取保护措施的性行为之后${he}这周已经做过了，当……时也就不足为奇了 <span class="pregnant">${he}结果怀孕了。</span>`);
								}
								break;
							}
						}
					}
					break;
				case Job.FUCKTOY:
					if (pcCanKnockUpSlave(slave)) {
						pcDoKnockUpSlave(slave);
					}
					break;
				case Job.CLUB:
				case Job.PUBLIC:
				case Job.WHORE:
				case Job.BROTHEL:
					// Handled now via preg events within their respective RAs.
					break;
				case Job.GLORYHOLE:
				case Job.ARCADE:
					if (slave.eggType === "human" && isFertile(slave)) {
						const pregKnown = slave.pregKnown;
						knockMeUp(slave, 100, 2, -2);
						if (!pregKnown && slave.pregKnown) { // Discovered pregnancy
							r.push(`由于所有顾客都射在了里面 ${his}肥沃，克制`);
							if (slave.mpreg === 1) {
								r.push(`ass,`);
							} else {
								r.push(`pussy,`);
							}
							r.push(`<span class="pregnant">${he}</span>已经怀孕了。</span>`);
						}
					}
					break;
				default: /* random impregnation chance on other assignments - consider relationships first */
					if (App.Utils.hasNonassignmentSex(slave) || slave.devotion <= 50) {
						/** @type {FC.SpecialID|FC.HumanID} */
						let pregSource = SID.GENERIC;
						if (conceptionSeed > 80 && ((slave.counter.vaginal > 0) || (slave.counter.anal > 0 && slave.mpreg > 0))) { /* TODO: compare to previous week totals? */
							const tempLover = slave.relationship > 2 ? getSlave(slave.relationshipTarget) : null;
							const tempRival = slave.rivalry > 2 ? getSlave(slave.rivalryTarget) : null;
							const tempSub = slave.assignment === Job.SUBORDINATE && slave.subTarget > 0 ? getSlave(slave.subTarget) : null;
							if (((slave.relationship === -3) || (slave.relationship === -2)) && canImpreg(slave, V.PC, fertKnown(slave)) && App.Utils.sexAllowed(slave, V.PC)) {
								pregSource = SID.PC;
							} else if (tempLover && canImpreg(slave, tempLover, !fertKnown(slave))) { /* erection not needed for impregnation via consensual sex play (FWB or better) */
								if (App.Utils.sexAllowed(slave, tempLover)) {
									pregSource = tempLover.ID;
								} else if (disobedience(slave) + disobedience(tempLover) + 5 > random(0, 100)) { /* note higher than normal disobedience chance...telling lovers they can't play is just asking for trouble */
									r.push(`尽管他们之间禁止发生性接触，${slave.slaveName} 和 ${his} ${relationshipTerm(slave)} ${tempLover.slaveName} 还是冒险 <span class="trust dec"> 无视了规则。</span>`);
									slave.trust -= 5;
									tempLover.trust -= 5;
									pregSource = tempLover.ID;
								}
							} else if (tempSub && canAchieveErection(tempSub) && canImpreg(slave, tempSub, !fertKnown(slave))) { /* subordinate must have erection to impregnate target */
								pregSource = tempSub.ID;
							} else if (random(1, 100) > 95 && tempRival && canAchieveErection(tempRival) && canImpreg(slave, tempRival, !fertKnown(slave))) { /* 5% chance to be raped and knocked up by bitter rival - erection needed */
								if (App.Utils.sexAllowed(slave, tempRival)) {
									r.push(`在彼此激烈竞争的驱使下，${tempRival.slaveName}成功制服${slave.slaveName}并强奸了${him}，在${his}深处射精${fertileText}`);
									if (slave.mpreg === 1) {
										r.push(`臀部。`);
									} else {
										r.push(`小穴。`);
									}
									r.push(`到本周结束时，随着${he}重拾信心，${slave.slaveName}发誓要报复。`);
									pregSource = tempRival.ID;
								} else if (disobedience(tempRival) > random(0, 100)) {
									r.push(`在两人之间激烈的竞争驱使下，${tempRival.slaveName} <span class="trust dec">打破了规则，</span>成功压制了${slave.slaveName}并强暴了${him}，将精液深深射入${his} ${fertileText}`);
									if (slave.mpreg === 1) {
										r.push(`臀部。`);
									} else {
										r.push(`小穴。`);
									}
									slave.trust -= 5;
									pregSource = tempRival.ID;
								}
							} else if (random(1, 100) > 60 && (canImpreg(slave, V.PC, !fertKnown(slave)) || canFemImpreg(slave, V.PC, !fertKnown(slave))) && App.Utils.sexAllowed(slave, V.PC)) { /* still 40% chance of impregnation by PC */
								pregSource = SID.PC;
							} else if (random(1, 100) > 95 && slave.eggType === "human" && slave.trust > 20 && slave.relationship.isBetween(-2, 4) && (slave.devotion <= 20 || slave.energy > 95)) { // 5% chance of impregnation by random citizen in defiant and nymphomaniac slaves.
								pregSource = SID.CITIZEN;
							} else {
								const potentialFathers = getSlaves().filter(s => canImpreg(slave, s, !fertKnown(slave))).asArray().shuffle();
								const motherDisobeys = disobedience(slave) > random(0, 100);
								for (const father of potentialFathers) {
									if (father.ID === slave.ID) { /* self-impregnation check */
										if (conceptionSeed <= 5) { /* 95% chance not to self-impregnate */
											pregSource = slave.ID;
											break;
										}
									} else if (App.Utils.sexAllowed(slave, father)) {
										pregSource = father.ID; /* this is an eligible father */
										break;
									} else if (motherDisobeys && (V.universalRulesConsent === 0 || disobedience(father) > random(0, 50))) {
										r.push(`尽管他们之间的性接触是被禁止的，${slave.slaveName} <span class="trust dec">违反了规定</span>，方式是`);
										if (V.universalRulesConsent === 0) {
											r.push(`compelling`);
										} else {
											r.push(`convincing`);
										}
										r.push(`要对${father.slaveName}干${him}。`);
										slave.trust -= 5;
										pregSource = father.ID;
										break;
									}
								}
							}
						}
						if (pregSource !== SID.GENERIC) {
							const father = findFather(pregSource);
							let pregKnown = false;
							if (father) {
								pregKnown = tryKnockMeUp(slave, 100, 2, father);
							} else if (slave.eggType === "human" && isFertile(slave)) {
								knockMeUp(slave, 100, 2, pregSource);
								pregKnown = !!slave.pregKnown;
							}
							if (pregKnown) { // Discovered pregnancy
								r.push(`一阵晨吐后进行的快速扫描显示，<span class="pregnant">${he}已经怀孕。</span>`);
							}
						}
					} /* closes random chance and non-zero sex acts check */
					if (canGetPregnant(slave) && canWalk(slave) && isSlaveAvailable(slave) && (V.personalAttention.task !== PersonalAttention.MAID || onBedRest(V.PC))) {
						// Sperm mod leavings around the penthouse. Gives servants more of a point too.
						let slobs = getSlaves().filter(s => canFemImpreg(slave, s) && isSlaveAvailable(s) && s.geneMods.aggressiveSperm === 1 && (s.fetish === Fetish.MINDBROKEN || s.energy > 95 || (s.devotion < -20 && s.trust > 20) || (s.intelligence + s.intelligenceImplant < -10)));
						if (slobs.size > (totalServantCapacity() / 5)) {
							tryKnockMeUp(slave, -50, 2, slobs.randomValue());
						}
					}
			} /* closes assignment checks */
		} /* closes all impregnation checks */
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function autoImpregnation(slave) {
		if (tryKnockMeUp(slave, 100, 2, slave)) {
			if (slave.geneticQuirks.superfetation === 2 && slave.pregKnown === 1) {
				if (V.geneticMappingUpgrade === 0) {
					r.push(`${He}即使已经怀孕，也会因为${his}的无性繁殖改造而频繁自发地达到高潮。`);
				} else {
					r.push(`由于${he}具有生育能力且已怀孕，${his}无性繁殖改造带来的频繁高潮最终迫使<span class="pregnant">又一个孩子进入${his}愈发拥挤的子宫。</span>`);
				}
			} else {
				r.push(`由于${he}具有生育能力且尚未怀孕，${his}的无性繁殖改造带来的频繁高潮最终使${him} <span class="pregnant">怀上了${his}自己的孩子。</span>`);
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function pregnancySanityCheck(slave) { // PREGNANCY TYPE SANITY CHECK (not for pregnancies started above)
		if (slave.preg <= 0) {
			if (slave.pregType !== 0) {
				WombFlush(slave);
			}
		} else if (slave.preg > 0 && slave.pregType === 0) {
			slave.pregType = setPregType(slave);
			WombImpregnate(slave, slave.pregType, slave.pregSource, 1);
		}
		if (slave.readyOva !== 0) {
			slave.readyOva = 0;
		}
	}
};
