/**
 * @param {FC.SlaveState} slave
 * @returns {string}
 */
App.SlaveAssignment.hormonesEffects = function saHormonesEffects(slave) {
	/** @type {string[]} */
	const r = [];
	const gigantomastiaMod = getMastiaMod(slave);
	const rearLipedemaMod = slave.geneticQuirks.rearLipedema === 2 ? 1 : 0;
	const boobSize = App.Medicine.fleshSize(slave, 'boobs');
	const buttSize = App.Medicine.fleshSize(slave, 'butt');
	const faceValue = slave.face - slave.faceImplant;

	const {
		he, him, his, He, His,
	} = getPronouns(slave);

	hormoneBalance(slave);
	if (V.hormoneUpgradeMood === 0) {
		moodConflict(slave);
	}
	if (slave.physicalAge >= 18 || V.loliGrow === 0 || slave.geneMods.NCS === 1) {
		hormonesEffects(slave);
	}
	if (slave.fetish !== Fetish.MINDBROKEN && slave.fuckdoll === 0) {
		hormoneReactions(slave);
	}

	return r.join(" ");

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function hormoneBalance(slave) {
		if (slave.hormoneBalance <= -500) {
			r.push(`${His}激素平衡完全是男性化的。`);
		} else if (slave.hormoneBalance <= -400) {
			r.push(`${His}激素平衡压倒性地男性化。`);
		} else if (slave.hormoneBalance <= -300) {
			r.push(`${His}激素平衡极其男性化。`);
		} else if (slave.hormoneBalance <= -200) {
			r.push(`${His}激素平衡高度男性化。`);
		} else if (slave.hormoneBalance <= -100) {
			r.push(`${His}激素平衡非常男性化。`);
		} else if (slave.hormoneBalance < -20) {
			r.push(`${His} 的激素平衡偏男性化。`);
		} else if (slave.hormoneBalance >= 500) {
			r.push(`${His}激素平衡完全是女性化的。`);
		} else if (slave.hormoneBalance >= 400) {
			r.push(`${His}激素平衡压倒性地女性化。`);
		} else if (slave.hormoneBalance >= 300) {
			r.push(`${His}激素平衡极其女性化。`);
		} else if (slave.hormoneBalance >= 200) {
			r.push(`${His}激素平衡高度女性化。`);
		} else if (slave.hormoneBalance >= 100) {
			r.push(`${His}激素平衡非常女性化。`);
		} else if (slave.hormoneBalance > 20) {
			r.push(`${His} 的激素平衡偏女性化。`);
		} else {
			r.push(`${He}的激素水平中性。`);
		}
		if (Math.abs(slave.hormones) > 1) {
			slave.chem += 0.5;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function moodConflict(slave) {
		let conflict = false;
		if (slave.hormoneBalance > 20 && slave.genes === GenderGenes.MALE && slave.balls !== 0 && slave.ballType !== "sterile") {
			r.push(`${His}的女性荷尔蒙平衡与${his}的天然激素相冲突，`);
			conflict = true;
		} else if (slave.hormoneBalance < -20 && slave.genes === GenderGenes.FEMALE && (slave.ovaries !== 0 || slave.mpreg !== 0)) {
			r.push(`${His} 的男性激素平衡与 ${his} 的天然激素相冲突，`);
			conflict = true;
		}

		if (conflict) {
			if (slave.devotion > 50) {
				r.push(`但${he}是个足够乖巧的奴隶，能压住偶尔的小情绪。`);
			} else {
				r.push(`使<span class="mediumorchid">偶尔情绪低落。</span>`);
				slave.devotion -= 1;
			}
			if (slave.energy > 10) {
				r.push(`它还有一个不幸的后果：<span class="libido dec">损害 ${his} 的性欲。</span>`);
				slave.energy--;
			}
			if (slave.attrXX > 50 || slave.attrXY > 50) {
				r.push(`更令人担忧的是，${his}的性别困惑<span class="red">让${him}觉得他人越来越缺乏吸引力。</span>`);
				if (slave.attrXX > 50) {
					slave.attrXX--;
				}
				if (slave.attrXY > 50) {
					slave.attrXY--;
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function softenFaceShape(slave) {
		if (slave.faceImplant < 5) {
			if (slave.faceShape === FaceShape.MASC) {
				r.push(`激素影响使<span class="orange">${his}的面容变得柔和，逐渐变成`);
				if (slave.geneMods.NCS === 1) {
					r.push(`childlike`);
				}
				r.push(`androgyny.</span>`);
				slave.faceShape = FaceShape.ANDRO;
			} else if (slave.faceShape === FaceShape.ANDRO && slave.geneticQuirks.androgyny !== 2) {
				r.push(`激素影响使<span class="lime">${his}的面容变得柔和，逐渐变成`);
				if (slave.geneMods.NCS === 1) {
					r.push(`childlike normalcy.</span>`);
				} else {
					r.push(`femininity.</span>`);
				}
				slave.faceShape = FaceShape.NORMAL;
			} else if (slave.geneMods.NCS === 1 && jsRandom(1, 100) > 50 && slave.faceShape === FaceShape.NORMAL) {
				r.push(`激素影响使 <span class="lime">${his} 的脸庞变得柔和，透出孩童般的可爱。</span>`);
				slave.faceShape = FaceShape.CUTE;
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function softenFace(slave) {
		r.push(`激素作用使<span class="lime">${his}的面部结构变得柔和，并呈现出${slave.face >= 0 ? "more attractive" : "less unattractive"}。</span>`);
		let faceInc = 1 + V.hormoneUpgradePower;
		if (slave.geneMods.NCS === 1 && jsRandom(1, 100) > 50) {
			faceInc *= 2;
		}
		r.push(faceIncrease(slave, faceInc));
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {number} maxVoice
	 */
	function raiseVoice(slave, maxVoice) {
		if (slave.voice < maxVoice && slave.voice > 0) {
			r.push(`激素作用使<span class="lime">${his}的声音变得更高、更`);
			if (slave.geneMods.NCS === 1) {
				r.push(`childlike.</span>`);
			} else {
				r.push(`feminine.</span>`);
			}
			slave.voice++;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {number} minimumMuscles
	 */
	function softenMuscles(slave, minimumMuscles) {
		if (slave.muscles > minimumMuscles && slave.diet !== Diet.MUSCLE && slave.drugs !== Drug.STEROID && (slave.geneticQuirks.mGain !== 2 || slave.geneticQuirks.mLoss === 2)) {
			r.push(`激素作用<span class="orange">会减少${his}的肌肉量。</span>`);
			slave.muscles -= 2 + V.hormoneUpgradePower + slave.geneticQuirks.mLoss;
			if (slave.geneMods.NCS === 1 && jsRandom(1, 100) > 50) {
				slave.muscles -= 2 + V.hormoneUpgradePower + slave.geneticQuirks.mLoss;
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {number} maxWetness
	 */
	function increaseWetness(slave, maxWetness) {
		if (slave.vagina !== -1 && slave.ovaries !== 0 && slave.vaginaLube < maxWetness) {
			r.push(`荷尔蒙效应导致 <span class="lime">${his} 阴道产生更多自然润滑液。</span>`);
			slave.vaginaLube++;
		}
	}

	/**
	 * Atrophy genitals because of too much female hormones
	 * @param {FC.SlaveState} slave
	 */
	function atrophyGenitals(slave) {
		if (V.hormoneUpgradeShrinkage === 0) {
			if (slave.dick > 1) {
				if (slave.geneMods.NCS === 1 && jsRandom(1, 100) > 50 && slave.dick > 2) {
					r.push(`激素作用与${his} <span class="orange">NCS</span>共同作用，导致<span class="orange">${his}的阴茎严重萎缩。</span>`);
					slave.dick--;
				} else {
					r.push(`激素影响使<span class="orange">${his}的阴茎萎缩。</span>`);
				}
				slave.dick--;
			}
			if (slave.balls > 1) {
				if (slave.geneMods.NCS === 1 && jsRandom(1, 100) > 50 && slave.balls > 2) {
					r.push(`激素作用与${his} <span class="orange">NCS</span>共同作用，导致<span class="orange">${his}的睾丸严重萎缩。</span>`);
					slave.balls--;
				} else {
					r.push(`激素影响使<span class="orange">${his}的睾丸萎缩。</span>`);
				}
				slave.balls--;
			}
			if (slave.clit > 0) {
				if (slave.geneMods.NCS === 1 && jsRandom(1, 100) > 50 && slave.clit > 1) {
					r.push(`荷尔蒙效应与${his} <span class="orange">NCS</span>协同作用，导致<span class="orange">${his}的阴蒂大幅缩小。</span>`);
					slave.clit--;
				} else {
					r.push(`荷尔蒙效应使 <span class="orange">${his} 阴蒂显著缩小。</span>`);
				}
				slave.clit--;
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function mentalEffectsFemale(slave) {
		if (slave.devotion <= 20) {
			r.push(`激素效果使 ${him} 稍微更加<span class="hotpink">温顺。</span>`);
			slave.devotion++;
		}
		if (slave.trust <= 20) {
			r.push(`激素效果使 ${him} 稍微更加<span class="mediumaquamarine">信任。</span>`);
			slave.trust++;
		}
		if (slave.attrXY < 100) {
			r.push(`激素影响使 ${him} 对男性变得<span class="green">更感兴趣。</span>`);
			slave.attrXY += 2 + V.hormoneUpgradePower;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function hardenFaceShape(slave) {
		if (slave.faceImplant < 5) {
			if (slave.geneticQuirks.androgyny !== 2) {
				if (slave.faceShape === FaceShape.ANDRO) {
					r.push(`激素作用使<span class="orange">${his}的面容硬朗成男性化。</span>`);
					slave.faceShape = FaceShape.MASC;
				} else if (slave.faceShape !== FaceShape.MASC) {
					r.push(`激素作用使<span class="orange">${his}的面容硬朗成中性。</span>`);
					slave.faceShape = FaceShape.ANDRO;
				}
			}
		}
	}


	/**
	 * @param {FC.SlaveState} slave
	 */
	function hardenFace(slave) {
		if (faceValue.isBetween(0, 100)) {
			r.push(`荷尔蒙的作用使<span class="orange">${his}的面部轮廓变得硬朗，也变得更加缺乏吸引力。</span>`);
			const faceDec = 1 + V.hormoneUpgradePower;
			slave.face = Math.clamp(slave.face - faceDec, -100, 100);
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {number} minVoice
	 */
	function lowerVoice(slave, minVoice) {
		if (slave.voice > minVoice) {
			r.push(`激素影响导致<span class="orange">${his}的声音变得更低沉、更缺乏女性特质。</span>`);
			slave.voice--;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function shrinkButt(slave) {
		if (buttSize > 1 && rearLipedemaMod === 0) {
			if (slave.geneMods.NCS === 1 && jsRandom(1, 100) > 50 && buttSize > 2) {
				r.push(`荷尔蒙效应与${his} <span class="orange">NCS</span>协同作用，导致<span class="orange">${his}的臀部大幅缩小。</span>`);
				slave.butt -= 1;
			} else {
				r.push(`激素影响导致<span class="orange">${his}臀部的自然尺寸减小。</span>`);
			}
			slave.butt--;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function shrinkBoobs(slave) {
		if (slave.geneMods.NCS === 1 && jsRandom(1, 100) > 50) {
			r.push(`荷尔蒙效应与${his} <span class="orange">NCS</span>协同作用，导致<span class="orange">${his}的乳房大幅缩小。</span>`);
			slave.boobs -= 10 + (15 * V.hormoneUpgradePower);
		} else {
			r.push(`荷尔蒙效应导致 <span class="orange"> 自然尺寸的 ${his} 乳房缩小。</span>`);
		}
		slave.boobs -= 10 + (15 * V.hormoneUpgradePower);
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {number} minWetness
	 */
	function lowerWetness(slave, minWetness) {
		if (slave.vagina > -1 && slave.vaginaLube > 0) {
			r.push(`荷尔蒙效应导致<span class="orange">${his}的阴道产生更少的自然润滑液。</span>`);
			slave.vaginaLube--;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function hormonesEffects(slave) {
		if (Math.abs(slave.hormoneBalance) >= 50) {
			let normBreasts = 0;
			let normButt = 0;
			if (slave.hormoneBalance > 30 && slave.geneMods.NCS !== 1) {
				const slimModBreasts = (V.arcologies[0].FSSlimnessEnthusiastFoodLaw === 1) ? 0.45 : 1; // 600 average breast target, 270 target, 475 @ 350 hormone
				const slimModButts = (V.arcologies[0].FSSlimnessEnthusiastFoodLaw === 1) ? 0.6 : 1; // 2.5 average butt, 1.5 target
				/* 'Expected' breast size based on weight for feminine-bodied slaves */
				normBreasts = Math.trunc((100 + (slave.weight + 100) * 5 + 2 * slave.lactationAdaptation) * (0.85 + slave.hormoneBalance / 400) * gigantomastiaMod * slimModBreasts);
				normButt = ((slave.weight + 100) * 0.025 * (0.9 + slave.hormoneBalance / 600) * (rearLipedemaMod / 2 + 1) * slimModButts);
			}

			if (slave.hormoneBalance >= 350) {
				if (slave.geneMods.NCS === 1) {
					if ((slave.shoulders + Math.abs(slave.shouldersImplant)) > -1 && slave.shoulders > -2 && jsRandom(1, 100) < (40 + (20 * V.hormoneUpgradePower))) {
						r.push(`女性荷尔蒙与${his} <span class="orange">NCS</span>共同作用，使<span class="lime">${his}的肩膀缩窄成一种更稚嫩的狭窄程度</span>，较之以前更甚。`);
						slave.shoulders--;
					}
				} else if (slave.physicalAge < 25) {
					if (slave.shoulders + Math.abs(slave.shouldersImplant) > -1 && slave.shoulders > -2 && jsRandom(1, 100) < 20 + (10 * V.hormoneUpgradePower)) {
						r.push(`${His}的身体尚未定型，骨骼结构通常要到二十五岁左右才会最终稳定。激素作用使<span class="lime">${his}的肩膀发育得比自然状态下更加纤细、更具女性化</span>。`);
						slave.shoulders--;
					}
					if (slave.geneMods.NCS === 0 && slave.hips - (Math.abs(slave.hipsImplant)) < 1 && slave.hips < 2 && jsRandom(1, 100) <= 20 + (10 * V.hormoneUpgradePower)) {
						r.push(`${His}的身体尚未定型最终的骨骼结构，这通常发生在二十多岁中期。荷尔蒙作用导致<span class="lime">${his}的臀部发育得比自然情况下更宽</span>。`);
						slave.hips++;
					}
				}

				softenFaceShape(slave);
				if (faceValue < 50 && slave.face < 75) {
					softenFace(slave);
					if (faceValue >= 50 || slave.face >= 75) {
						r.push(`${His}的脸如今已相当美丽；仅靠激素治疗<span class="yellow">无法再有所改善。</span>`);
					}
				}

				raiseVoice(slave, 3);
				softenMuscles(slave, 10);

				if (slave.waist > -30) {
					r.push(`激素影响使${his} <span class="lime">腰部变细。</span>`);
					slave.waist = Math.clamp(slave.waist - (2 + V.hormoneUpgradePower), -30, 100);
				}

				if (slave.geneMods.NCS === 0) {
					if (boobSize < 0.9 * normBreasts) {
						/* Grow to 90% of normBreasts */
						r.push(`荷尔蒙效应导致<span class="lime">出现少量自然的乳房生长。</span>`);
						slave.boobs += 25;
					}
					if (slave.nipples === NippleShape.TINY) {
						r.push(`荷尔蒙效应使 ${his} 微小的 <span class="lime"> 乳头生长到更正常的尺寸。</span>`);
						slave.nipples = NippleShape.CUTE;
					}
					if (buttSize < Math.trunc(4.5 * normButt) / 5) {
						/* 90% of normButt, rounded down to the next increment of .2 */
						r.push(`激素影响导致<span class="lime">${his}臀部的自然尺寸增大。</span>`);
						slave.butt += 0.2;
					}
				} else {
					r.push(`${His}<span class="orange">NCS</span>阻断了身体发育，尽管${his}的身体正泡在激素里。`);
				}
				increaseWetness(slave, 2);

				atrophyGenitals(slave);

				mentalEffectsFemale(slave);
			} else if (slave.hormoneBalance >= 300) {
				softenFaceShape(slave);
				if (faceValue < 30 && slave.face < 60) {
					softenFace(slave);
				}

				raiseVoice(slave, 3);
				softenMuscles(slave, 30);

				if (slave.waist > -10) {
					r.push(`激素影响使${his} <span class="lime">腰部变细。</span>`);
					slave.waist = Math.clamp(slave.waist - (2 + V.hormoneUpgradePower), -10, 100);
				}

				if (slave.geneMods.NCS === 0) {
					if (boobSize < 0.8 * normBreasts) {
						/* Grow to 80% of expected */
						r.push(`荷尔蒙效应导致<span class="lime">出现少量自然的乳房生长。</span>`);
						slave.boobs += 25;
					}
					if (slave.nipples === NippleShape.TINY) {
						r.push(`荷尔蒙效应使 ${his} 微小的 <span class="lime"> 乳头生长到更正常的尺寸。</span>`);
						slave.nipples = NippleShape.CUTE;
					}
					if (buttSize < Math.trunc(4 * normButt) / 5) {
						/* 80% of normButt, rounded down to the next increment of .2 */
						r.push(`激素影响导致<span class="lime">${his}臀部的自然尺寸增大。</span>`);
						slave.butt += 0.2;
					}
				}
				increaseWetness(slave, 2);

				atrophyGenitals(slave);

				mentalEffectsFemale(slave);
			} else if (slave.hormoneBalance >= 250) {
				softenFaceShape(slave);
				if (faceValue < 10 && slave.face < 30) {
					softenFace(slave);
				}

				raiseVoice(slave, 2);
				softenMuscles(slave, 30);

				if (slave.waist > 0) {
					r.push(`激素影响使${his} <span class="lime">腰部变细。</span>`);
					slave.waist = Math.clamp(slave.waist - (2 + V.hormoneUpgradePower), 0, 100);
				}

				if (slave.geneMods.NCS === 0) {
					if (boobSize < 0.7 * normBreasts) {
						/* Grow to 70% of expected */
						r.push(`荷尔蒙效应导致<span class="lime">出现少量自然的乳房生长。</span>`);
						slave.boobs += 25;
					}
					if (slave.nipples === NippleShape.TINY) {
						r.push(`荷尔蒙效应使 ${his} 微小的 <span class="lime"> 乳头生长到更正常的尺寸。</span>`);
						slave.nipples = NippleShape.CUTE;
					}
					if (buttSize < Math.trunc(3.5 * normButt) / 5) {
						/* 70% of normButt, rounded down to the next increment of .2 */
						r.push(`激素影响导致<span class="lime">${his}臀部的自然尺寸增大。</span>`);
						slave.butt += 0.2;
					}
				}
				increaseWetness(slave, 1);

				if (V.hormoneUpgradeShrinkage === 0) {
					if (slave.dick > 2) {
						if (slave.geneMods.NCS === 1 && jsRandom(1, 100) > 50) {
							r.push(`激素作用与${his} <span class="orange">NCS</span>共同作用，导致<span class="orange">${his}的阴茎严重萎缩。</span>`);
							slave.dick -= 1;
						} else {
							r.push(`激素影响使<span class="orange">${his}的阴茎萎缩。</span>`);
						}
						slave.dick--;
					}
					if (slave.balls > 2) {
						if (slave.geneMods.NCS === 1 && jsRandom(1, 100) > 50) {
							r.push(`激素作用与${his} <span class="orange">NCS</span>共同作用，导致<span class="orange">${his}的睾丸严重萎缩。</span>`);
							slave.balls -= 1;
						} else {
							r.push(`激素影响使<span class="orange">${his}的睾丸萎缩。</span>`);
						}
						slave.balls--;
					}
					if (slave.clit > 1) {
						if (slave.geneMods.NCS === 1 && jsRandom(1, 100) > 50) {
							r.push(`荷尔蒙效应与${his} <span class="orange">NCS</span>协同作用，导致<span class="orange">${his}的阴蒂大幅缩小。</span>`);
							slave.clit -= 1;
						} else {
							r.push(`荷尔蒙效应使 <span class="orange">${his} 阴蒂显著缩小。</span>`);
						}
						slave.clit--;
					}
				}

				if (slave.devotion <= 20) {
					r.push(`激素效果使 ${him} 稍微更加<span class="hotpink">温顺。</span>`);
					slave.devotion++;
				}
				if (slave.trust <= 20) {
					r.push(`激素效果使 ${him} 稍微更加<span class="mediumaquamarine">信任。</span>`);
					slave.trust++;
				}
				if (slave.attrXY < 95) {
					r.push(`激素影响使 ${him} 对男性变得<span class="green">更感兴趣。</span>`);
					slave.attrXY += 2 + V.hormoneUpgradePower;
				}
			} else if (slave.hormoneBalance >= 200) {
				if (slave.faceImplant < 5) {
					if (slave.faceShape === FaceShape.MASC) {
						r.push(`激素影响使<span class="orange">${his}的面容变得柔和，逐渐变成`);
						if (slave.geneMods.NCS === 1) {
							r.push(`childlike`);
						}
						r.push(`androgyny.</span>`);
						slave.faceShape = FaceShape.ANDRO;
					} else if (slave.geneMods.NCS === 1 && jsRandom(1, 100) > 50 && slave.faceShape === FaceShape.ANDRO && slave.geneticQuirks.androgyny !== 2) {
						r.push(`激素影响使<span class="lime">${his}的面容变得柔和，逐渐变成`);
						if (slave.geneMods.NCS === 1) {
							r.push(`childlike normalcy.</span>`);
						} else {
							r.push(`femininity.</span>`);
						}
						slave.faceShape = FaceShape.NORMAL;
					}
				}
				if (faceValue < 0 && slave.face < 0) {
					r.push(`荷尔蒙的作用使<span class="lime">${his}的面部轮廓变得柔和，不再那么缺乏吸引力。</span>`);
					let faceInc = 1 + V.hormoneUpgradePower;
					if (slave.geneMods.NCS === 1 && jsRandom(1, 100) > 50) {
						faceInc *= 2;
					}
					r.push(faceIncrease(slave, faceInc));
				}

				raiseVoice(slave, 2);
				softenMuscles(slave, 30);

				if (slave.waist > 10) {
					r.push(`激素影响使${his} <span class="lime">腰部变细。</span>`);
					slave.waist = Math.clamp(slave.waist - (2 + V.hormoneUpgradePower), 10, 100);
				}

				if (slave.geneMods.NCS === 0) {
					if (boobSize < 0.6 * normBreasts) {
						/* Grow to 60% of expected */
						r.push(`荷尔蒙效应导致<span class="lime">出现少量自然的乳房生长。</span>`);
						slave.boobs += 25;
					}
					if (slave.nipples === NippleShape.TINY) {
						r.push(`荷尔蒙效应使 ${his} 微小的 <span class="lime"> 乳头生长到更正常的尺寸。</span>`);
						slave.nipples = NippleShape.CUTE;
					}
					if (buttSize < Math.trunc(3 * normButt) / 5) {
						/* 60% of normButt, rounded down to the next increment of .2 */
						r.push(`激素影响导致<span class="lime">${his}臀部的自然尺寸增大。</span>`);
						slave.butt += 0.2;
					}
				}
				increaseWetness(slave, 1);

				if (V.hormoneUpgradeShrinkage === 0) {
					if (slave.dick > 3) {
						if (slave.geneMods.NCS === 1 && jsRandom(1, 100) > 50) {
							r.push(`激素作用与${his} <span class="orange">NCS</span>共同作用，导致<span class="orange">${his}的阴茎严重萎缩。</span>`);
							slave.dick -= 1;
						} else {
							r.push(`激素影响使<span class="orange">${his}的阴茎萎缩。</span>`);
							slave.dick--;
						}
					}
					if (slave.balls > 3) {
						if (slave.geneMods.NCS === 1 && jsRandom(1, 100) > 50) {
							r.push(`激素作用与${his} <span class="orange">NCS</span>共同作用，导致<span class="orange">${his}的睾丸严重萎缩。</span>`);
							slave.balls -= 1;
						} else {
							r.push(`激素影响使<span class="orange">${his}的睾丸萎缩。</span>`);
						}
						slave.balls--;
					}
					if (slave.clit > 2) {
						if (slave.geneMods.NCS === 1 && jsRandom(1, 100) > 50) {
							r.push(`荷尔蒙效应与${his} <span class="orange">NCS</span>协同作用，导致<span class="orange">${his}的阴蒂大幅缩小。</span>`);
							slave.clit -= 1;
						} else {
							r.push(`荷尔蒙效应使 <span class="orange">${his} 阴蒂显著缩小。</span>`);
						}
						slave.clit--;
					}
				}

				if (slave.devotion <= 20) {
					r.push(`激素效果使 ${him} 稍微更加<span class="hotpink">温顺。</span>`);
					slave.devotion++;
				}
				if (slave.trust <= 20) {
					r.push(`激素效果使 ${him} 稍微更加<span class="mediumaquamarine">信任。</span>`);
					slave.trust++;
				}
				if (slave.attrXY < 90) {
					r.push(`激素影响使 ${him} 对男性变得<span class="green">更感兴趣。</span>`);
					slave.attrXY += 2 + V.hormoneUpgradePower;
				}
			} else if (slave.hormoneBalance >= 100) {
				if (slave.faceImplant < 5) {
					if (slave.geneMods.NCS === 1 && jsRandom(1, 100) > 50 && slave.faceShape === FaceShape.MASC) {
						r.push(`激素影响使<span class="orange">${his}的面容变得柔和，逐渐变成`);
						if (slave.geneMods.NCS === 1) {
							r.push(`childlike`);
						}
						r.push(`androgyny.</span>`);
						slave.faceShape = FaceShape.ANDRO;
					}
				}

				if (slave.geneMods.NCS === 0) {
					if (boobSize < 0.5 * normBreasts) {
						/* Grow to 50% of expected */
						r.push(`荷尔蒙效应导致<span class="lime">出现少量自然的乳房生长。</span>`);
						slave.boobs += 25;
					}
				}

				if (slave.devotion <= 20) {
					r.push(`激素效果使 ${him} 稍微更加<span class="hotpink">温顺。</span>`);
					slave.devotion++;
				}
				if (slave.trust <= 20) {
					r.push(`激素效果使 ${him} 稍微更加<span class="mediumaquamarine">信任。</span>`);
					slave.trust++;
				}
				if (slave.attrXY < 80) {
					r.push(`激素影响使 ${him} 对男性变得<span class="green">更感兴趣。</span>`);
					slave.attrXY += 2 + V.hormoneUpgradePower;
				}
			} else if (slave.hormoneBalance >= 50) {
				if (slave.attrXY < 70) {
					r.push(`激素影响使 ${him} 对男性变得<span class="green">更感兴趣。</span>`);
					slave.attrXY += 2 + V.hormoneUpgradePower;
				}
			} else if (slave.hormoneBalance <= -350) {
				if (slave.geneMods.NCS === 1) {
					if (slave.hips + Math.abs(slave.hipsImplant) > -1 && slave.hips > -2 && (jsRandom(1, 100) <= 20 + (10 * V.hormoneUpgradePower))) {
						r.push(`雄性激素与 ${his} <span class="orange">NCS</span> 共同作用，使 <span class="lime">${his} 的臀部收缩到比以前更像孩童般狭窄</span>。`);
						slave.hips -= 1;
					}
				} else if (slave.physicalAge < 25) {
					if ((slave.shoulders - (Math.abs(slave.shouldersImplant)) < 1) && (slave.shoulders < 2) && (jsRandom(1, 100) < 20 + (10 * V.hormoneUpgradePower))) {
						r.push(`${His}的身体尚未定型，骨骼结构通常要到二十多岁中期才会最终稳定。激素影响使<span class="orange">${his}的肩部发育得比自然情况下更具男性化的宽阔</span>。`);
						slave.shoulders += 1;
					}
					if ((slave.hips + (Math.abs(slave.hipsImplant)) > -1) && (slave.hips > -2) && (jsRandom(1, 100) <= 20 + (10 * V.hormoneUpgradePower))) {
						r.push(`${His}的身体尚未定型最终的骨骼结构，这通常发生在二十多岁中期。荷尔蒙作用导致<span class="orange">${his}的臀部发育得比自然情况下更窄</span>。`);
						slave.hips -= 1;
					}
				}

				if (slave.geneMods.NCS === 0) {
					hardenFaceShape(slave);
					hardenFace(slave);
					lowerVoice(slave, 1);
				}

				if (V.hormoneUpgradeShrinkage === 0) {
					shrinkButt(slave);
					if (boobSize > 100 * gigantomastiaMod && gigantomastiaMod < 3) {
						if (slave.geneMods.NCS === 1 && jsRandom(1, 100) > 50 && boobSize > 200) {
							r.push(`荷尔蒙效应与${his} <span class="orange">NCS</span>协同作用，导致<span class="orange">${his}的乳房大幅缩小。</span>`);
							slave.boobs -= 10 + (15 * V.hormoneUpgradePower);
						} else {
							r.push(`荷尔蒙效应导致 <span class="orange"> 自然尺寸的 ${his} 乳房缩小。</span>`);
						}
						slave.boobs -= 10 + (15 * V.hormoneUpgradePower);
					}
				}
				if (slave.geneMods.NCS === 1 && slave.nipples === NippleShape.TINY) {
					/* nothing, just don't advance to cute */
				} else if (slave.nipples !== NippleShape.CUTE && slave.nipples !== NippleShape.FUCKABLE && slave.nipples !== NippleShape.FLAT) {
					r.push(`Hormonal effects cause ${his} <span class="orange">乳头缩小到更男性化的尺寸。</span>`);
					slave.nipples = NippleShape.CUTE;
				}

				if (slave.geneMods.NCS === 0) {
					if (slave.dick.isBetween(0, 5)) {
						r.push(`Hormonal effects add <span class="lime">a bit more heft to ${his} penis.</span>`);
						slave.dick++;
					}
					if (slave.balls.isBetween(0, 5)) {
						r.push(`Hormonal effects cause <span class="lime">${his} 睾丸垂得稍微更沉一些。</span>`);
						slave.balls++;
					}

					if (slave.clit < 5 && slave.dick === 0 && slave.vagina >= 0) {
						r.push(`Hormonal effects cause <span class="lime">${his} clit to grow significantly.</span>`);
						slave.clit++;
					}
					lowerWetness(slave, 0);

					if (slave.muscles <= 50 && slave.diet !== Diet.SLIM) {
						r.push(`Hormonal effects <span class="lime">build up ${his} musculature.</span>`);
						slave.muscles += 2 + V.hormoneUpgradePower + slave.geneticQuirks.mGain;
					}
					if (slave.waist < 80) {
						r.push(`Hormonal effects cause ${his} <span class="orange">waist to broaden.</span>`);
						slave.waist = Math.clamp(slave.waist + 2 + V.hormoneUpgradePower, -100, 80);
					}
				}

				if (slave.attrXX < 100) {
					r.push(`Hormonal effects cause ${him} to become <span class="green">more attracted to women.</span>`);
					slave.attrXX += 2 + V.hormoneUpgradePower;
				}

				if (slave.devotion > 20 && slave.trust <= 20) {
					r.push(`Hormonal effects <span class="mediumorchid">make ${him} a bit less docile.</span>`);
					slave.devotion -= 1;
				}
			} else if (slave.hormoneBalance <= -300) {
				if (slave.geneMods.NCS === 0) {
					hardenFaceShape(slave);
					hardenFace(slave);
					lowerVoice(slave, 1);
				}

				if (V.hormoneUpgradeShrinkage === 0) {
					shrinkButt(slave);
					if (boobSize > 300 * gigantomastiaMod && gigantomastiaMod < 3) {
						shrinkBoobs(slave);
					}
				}
				if (slave.geneMods.NCS === 1 && slave.nipples === NippleShape.TINY) {
					/* nothing, just don't advance to cute */
				} else if (slave.nipples !== NippleShape.CUTE && slave.nipples !== NippleShape.FUCKABLE && slave.nipples !== NippleShape.FLAT) {
					r.push(`荷尔蒙效应导致${his}<span class="orange">乳头缩小到更男性化的尺寸。</span>`);
					slave.nipples = NippleShape.CUTE;
				}

				if (slave.geneMods.NCS === 0) {
					if (slave.dick.isBetween(0, 5)) {
						r.push(`荷尔蒙效应给${his}的阴茎<span class="lime">增加了一点分量.</span>`);
						slave.dick++;
					}
					if (slave.balls.isBetween(0, 5) && slave.ballType !== "sterile") {
						r.push(`激素影响使 <span class="lime">${his} 的睾丸下垂得稍微沉了一点。</span>`);
						slave.balls++;
					}

					if (slave.clit < 4 && slave.dick === 0 && slave.vagina >= 0) {
						r.push(`荷尔蒙效应使 <span class="lime">${his} 阴蒂显著增长。</span>`);
						slave.clit++;
					}
					lowerWetness(slave, 0);

					if (slave.muscles <= 50 && slave.diet !== Diet.SLIM) {
						r.push(`激素作用<span class="lime">增强${his}的肌肉。</span>`);
						slave.muscles += 2 + V.hormoneUpgradePower + slave.geneticQuirks.mGain;
					}
					if (slave.waist < 40) {
						r.push(`激素影响使${his} <span class="orange">腰部变宽。</span>`);
						slave.waist = Math.clamp(slave.waist + 2 + V.hormoneUpgradePower, -100, 40);
					}
				}

				if (slave.attrXX < 100) {
					r.push(`激素影响使 ${him} 对女性变得<span class="green">更感兴趣。</span>`);
					slave.attrXX += 2 + V.hormoneUpgradePower;
				}

				if (slave.devotion > 20 && slave.trust <= 20) {
					r.push(`激素效果<span class="mediumorchid">使 ${him} 稍微不那么温顺。</span>`);
					slave.devotion -= 1;
				}
			} else if (slave.hormoneBalance <= -250) {
				if (slave.geneMods.NCS === 0) {
					if (slave.faceImplant < 5) {
						if (slave.faceShape !== FaceShape.MASC && slave.faceShape !== FaceShape.ANDRO) {
							r.push(`激素作用使<span class="orange">${his}的面容硬朗成中性。</span>`);
							slave.faceShape = FaceShape.ANDRO;
						}
					}
					if (faceValue.isBetween(20, 100)) {
						r.push(`荷尔蒙的作用使<span class="orange">${his}的面部轮廓变得硬朗，也变得更加缺乏吸引力。</span>`);
						const faceDec = 1 + V.hormoneUpgradePower;
						slave.face = Math.clamp(slave.face - faceDec, -100, 100);
					}

					lowerVoice(slave, 1);
				}

				if (V.hormoneUpgradeShrinkage === 0) {
					if (buttSize > 2 && rearLipedemaMod === 0) {
						if (slave.geneMods.NCS === 1 && jsRandom(1, 100) > 50) {
							r.push(`荷尔蒙效应与${his} <span class="orange">NCS</span>协同作用，导致<span class="orange">${his}的臀部大幅缩小。</span>`);
							slave.butt -= 1;
						} else {
							r.push(`激素影响导致<span class="orange">${his}臀部的自然尺寸减小。</span>`);
						}
						slave.butt--;
					}
					if (boobSize > 400 * gigantomastiaMod && gigantomastiaMod < 3) {
						shrinkBoobs(slave);
					}
				}
				if (slave.geneMods.NCS === 1 && slave.nipples === NippleShape.TINY) {
					/* nothing, just don't advance to cute */
				} else if (slave.nipples !== NippleShape.CUTE && slave.nipples !== NippleShape.FUCKABLE && slave.nipples !== NippleShape.FLAT) {
					r.push(`Hormonal effects cause ${his} <span class="orange">乳头缩小到更男性化的尺寸。</span>`);
					slave.nipples = NippleShape.CUTE;
				}

				if (slave.geneMods.NCS === 0) {
					if (slave.dick.isBetween(0, 4)) {
						r.push(`Hormonal effects add <span class="lime">a bit more heft to ${his} penis.</span>`);
						slave.dick++;
					}
					if (slave.balls.isBetween(0, 4) && slave.ballType !== "sterile") {
						r.push(`Hormonal effects cause <span class="lime">${his} 睾丸垂得稍微更沉一些。</span>`);
						slave.balls++;
					}

					if (slave.clit < 3 && slave.dick === 0 && slave.vagina >= 0) {
						r.push(`Hormonal effects cause <span class="lime">${his} clit to grow significantly.</span>`);
						slave.clit++;
					}
					lowerWetness(slave, 0);

					if (slave.muscles <= 35 && slave.diet !== Diet.SLIM) {
						r.push(`Hormonal effects <span class="lime">build up ${his} musculature.</span>`);
						slave.muscles += 2 + V.hormoneUpgradePower + slave.geneticQuirks.mGain;
					}
					if (slave.waist < 25) {
						r.push(`Hormonal effects cause ${his} <span class="orange">waist to broaden.</span>`);
						slave.waist = Math.clamp(slave.waist + 2 + V.hormoneUpgradePower, -100, 25);
					}
				}

				if (slave.attrXX < 95) {
					r.push(`Hormonal effects cause ${him} to become <span class="green">more attracted to women.</span>`);
					slave.attrXX += 2 + V.hormoneUpgradePower;
				}

				if (slave.devotion > 20 && slave.trust <= 20) {
					r.push(`Hormonal effects <span class="mediumorchid">make ${him} a bit less docile.</span>`);
					slave.devotion -= 1;
				}
			} else if (slave.hormoneBalance <= -200) {
				if (slave.geneMods.NCS === 0) {
					if (slave.faceImplant < 5) {
						if (slave.faceShape !== FaceShape.MASC && slave.faceShape !== FaceShape.ANDRO) {
							r.push(`Hormonal effects cause <span class="orange">${his} 面部变得愈发中性化。</span>`);
							slave.faceShape = FaceShape.ANDRO;
						}
					}
					if (faceValue.isBetween(40, 100)) {
						r.push(`Hormonal effects cause <span class="orange">${his} 面部轮廓变得僵硬，魅力有所下降。</span>`);
						const faceDec = 1 + V.hormoneUpgradePower;
						slave.face = Math.clamp(slave.face - faceDec, -100, 100);
					}

					lowerVoice(slave, 2);
				}

				if (V.hormoneUpgradeShrinkage === 0) {
					if (buttSize > 3 && rearLipedemaMod === 0) {
						if (slave.geneMods.NCS === 1 && jsRandom(1, 100) > 50) {
							r.push(`Hormonal effects work with ${his} <span class="orange">NCS</span> and cause <span class="orange">${his} butt to decrease a lot.</span>`);
							slave.butt -= 1;
						} else {
							r.push(`Hormonal effects cause <span class="orange">the natural size of ${his} butt to decrease.</span>`);
						}
						slave.butt--;
					}
					if (boobSize > 600 * gigantomastiaMod && gigantomastiaMod < 3) {
						shrinkBoobs(slave);
					}
				}
				if (slave.nipples === NippleShape.HUGE || slave.nipples === NippleShape.PUFFY) {
					r.push(`Hormonal effects cause ${his} big <span class="orange">乳头缩小到更合理的尺寸。</span>`);
					slave.nipples = NippleShape.CUTE;
				}

				if (slave.geneMods.NCS === 0) {
					if (slave.dick.isBetween(0, 3)) {
						r.push(`Hormonal effects add <span class="lime">a bit more heft to ${his} penis.</span>`);
						slave.dick++;
					}
					if (slave.balls.isBetween(0, 3) && slave.ballType !== "sterile") {
						r.push(`Hormonal effects cause <span class="lime">${his} 睾丸垂得稍微更沉一些。</span>`);
						slave.balls++;
					}

					if (slave.clit < 2 && slave.dick === 0 && slave.vagina >= 0) {
						r.push(`Hormonal effects cause <span class="lime">${his} clit to grow significantly.</span>`);
						slave.clit++;
					}
					lowerWetness(slave, 0);

					if (slave.muscles <= 15 && slave.diet !== Diet.SLIM) {
						r.push(`Hormonal effects <span class="lime">build up ${his} musculature.</span>`);
						slave.muscles += 2 + V.hormoneUpgradePower + slave.geneticQuirks.mGain;
					}
					if (slave.waist < 9) {
						r.push(`Hormonal effects cause ${his} <span class="orange">waist to broaden.</span>`);
						slave.waist = Math.clamp(slave.waist + 2 + V.hormoneUpgradePower, -100, 9);
					}
				}

				if (slave.attrXX < 90) {
					r.push(`Hormonal effects cause ${him} to become <span class="green">more attracted to women.</span>`);
					slave.attrXX += 2 + V.hormoneUpgradePower;
				}

				if (slave.devotion > 20 && slave.trust <= 20) {
					r.push(`Hormonal effects <span class="mediumorchid">make ${him} a bit less docile.</span>`);
					slave.devotion -= 1;
				}
			} else if (slave.hormoneBalance <= -100) {
				if (slave.geneMods.NCS === 0) {
					if (faceValue.isBetween(60, 100)) {
						r.push(`Hormonal effects cause <span class="orange">${his} 面部轮廓变得僵硬，魅力有所下降。</span>`);
						const faceDec = 1 + V.hormoneUpgradePower;
						slave.face = Math.clamp(slave.face - faceDec, -100, 100);
					}

					lowerVoice(slave, 2);
				}

				if (V.hormoneUpgradeShrinkage === 0) {
					if (buttSize > 4 && rearLipedemaMod === 0) {
						if (slave.geneMods.NCS === 1 && jsRandom(1, 100) > 50) {
							r.push(`Hormonal effects work with ${his} <span class="orange">NCS</span> and cause <span class="orange">${his} butt to decrease a lot.</span>`);
							slave.butt -= 1;
						} else {
							r.push(`Hormonal effects cause <span class="orange">the natural size of ${his} butt to decrease.</span>`);
						}
						slave.butt--;
					}
					if (boobSize > 800 * gigantomastiaMod && gigantomastiaMod < 3) {
						shrinkBoobs(slave);
					}
				}

				if (slave.geneMods.NCS === 0) {
					if (slave.muscles < 0 && slave.diet !== Diet.SLIM) {
						r.push(`Hormonal effects <span class="lime">build up ${his} musculature.</span>`);
						slave.muscles += 2 + V.hormoneUpgradePower + slave.geneticQuirks.mGain;
					}

					if (slave.waist < 0) {
						r.push(`Hormonal effects cause ${his} <span class="orange">waist to broaden.</span>`);
						slave.waist = Math.clamp(slave.waist + 2 + V.hormoneUpgradePower, -100, 0);
					}

					if (slave.dick.isBetween(0, 2)) {
						r.push(`Hormonal effects cause <span class="lime">${his} 微小阴茎恢复到更正常的尺寸。</span>`);
						slave.dick++;
					}
					if (slave.balls.isBetween(0, 2)) {
						r.push(`Hormonal effects cause <span class="lime">${his} balls to drop.</span>`);
						slave.balls++;
					}

					if (slave.clit < 1 && slave.dick === 0 && slave.vagina >= 0) {
						r.push(`Hormonal effects cause <span class="lime">${his} clit to grow significantly.</span>`);
						slave.clit++;
					}
					lowerWetness(slave, 1);
				}

				if (slave.attrXX < 80) {
					r.push(`Hormonal effects cause ${him} to become <span class="green">more attracted to women.</span>`);
					slave.attrXX += 2 + V.hormoneUpgradePower;
				}

				if (slave.devotion > 20 && slave.trust <= 20) {
					r.push(`Hormonal effects <span class="mediumorchid">make ${him} a bit less docile.</span>`);
					slave.devotion -= 1;
				}
			} else if (slave.hormoneBalance <= -50) {
				if (slave.attrXX < 70) {
					r.push(`Hormonal effects cause ${him} to become <span class="green">more attracted to women.</span>`);
					slave.attrXX += 2 + V.hormoneUpgradePower;
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function hormoneReactions(slave) {
		if (slave.hormoneBalance <= 20 && slave.hormones < 1) {
			if (slave.dick > 0) {
				if (slave.devotion > 20) {
					if ((slave.boobs < 800 && slave.butt < 3) || (slave.faceShape === FaceShape.MASC) || (slave.shoulders > slave.hips) || (slave.balls > 4)) {
						if (slave.career === "a Futanari Sister") {
							r.push(`${He} wishes ${he} 曾更具女性气质，但停用激素后并不感到不快，因为 ${he} 喜欢当拥有硬挺肉棒的扶她。`);
						} else if (slave.fetish === Fetish.BUTTSLUT && slave.fetishStrength > 60 && slave.fetishKnown === 1) {
							r.push(`${He} wishes ${he} were more feminine, but ${he} 太喜欢被操屁股了，以至于不太介意 ${him}.`);
						} else if (slave.fetish === Fetish.SADIST && slave.fetishStrength > 60 && slave.fetishKnown === 1) {
							r.push(`女性化的奴隶日子更好过，但 ${he} 太喜欢虐待其他奴隶了，以至于 ${he} 喜欢能够勃起。`);
						} else if (slave.fetish === Fetish.DOM && slave.fetishStrength > 60 && slave.fetishKnown === 1) {
							r.push(`女性化的奴隶日子更好过，但 ${he} 太喜欢支配其他女孩了，以至于 ${he} 喜欢能够勃起。`);
						} else if (slave.energy > 95) {
							r.push(`${He} wishes ${he} were more feminine, but ${he} 太喜欢像个乖巧的小性奴一样被操了，以至于 ${he} 不太去想这件事。`);
						} else if (slave.devotion <= 30) {
							r.push(`对女性化的奴隶来说生活更容易，所以 <span class="mediumorchid">${he}'有点不高兴</span>，因为${he}不't getting hormones to make ${him} more feminine.`);
							slave.devotion -= 2;
						} else if (slave.devotion <= 50) {
							r.push(`${He} 想当个好奴隶女孩，所以 <span class="mediumorchid">${he}'有点不高兴</span>，因为${he}不't getting hormones to make ${him} look more feminine.`);
							slave.devotion -= 2;
						} else {
							r.push(`${He} wishes ${he} were more feminine, but ${he} accepts your judgment in not giving ${him} 需要激素来实现这一点。`);
						}
					}
				}
			}
		}
	}
};
