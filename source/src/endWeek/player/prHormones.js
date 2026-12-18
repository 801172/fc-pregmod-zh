App.EndWeek.Player.hormones = function(PC, selfManufactured, hormonePower) {
	const r = [];

	const gigantomastiaMod = getMastiaMod(PC);
	const rearLipedemaMod = PC.geneticQuirks.rearLipedema === 2 ? 1 : 0;
	const boobSize = App.Medicine.fleshSize(PC, 'boobs');
	const buttSize = App.Medicine.fleshSize(PC, 'butt');
	let normBreasts;
	let normButt;
	const faceValue = PC.face - PC.faceImplant;
	const effects = [];
	/** @type {FC.Zeroable<string>} */
	let faceShape = 0;
	let faceInc = 0;

	hormoneBalance();
	if (V.hormoneUpgradeMood === 0 || !selfManufactured) {
		moodConflict();
	}
	if (PC.physicalAge >= 18 || V.loliGrow === 0 || PC.geneMods.NCS === 1 || V.playerAging < 2) {
		hormonesEffects();
	}

	return r.join(" ");

	function hormoneBalance() {
		if (PC.hormoneBalance <= -400) {
			r.push(`你体内充满了男性荷尔蒙`);
			if (PC.hormones === 1) {
				r.push(`并服用女性激素以试图平衡。`);
			} else if (PC.hormones === -1) {
				r.push(r.pop() + `，这要归功于你持续使用人造肢体。`);
			} else {
				r.push(r.pop() + `，但缺乏维持这种状态的手段，随着时间推移会慢慢退化到更正常的平衡状态。`);
			}
		} else if (PC.hormoneBalance <= -300) {
			r.push(`你的身体里充满了男性激素`);
		} else if (PC.hormoneBalance <= -200) {
			r.push(`你的身体充斥着男性荷尔蒙`);
		} else if (PC.hormoneBalance <= -100) {
			r.push(`你的激素平衡过于男性化`);
		} else if (PC.hormoneBalance < -20) {
			if (PC.hormones === 0 && PC.genes === GenderGenes.MALE) {
				r.push(`你的激素平衡正常。`);
			} else {
				r.push(`你的激素平衡偏男性化`);
				if (PC.hormones === 1) {
					r.push(r.pop() + `，但正在服用雌性激素，试图变得更具女性气质。`);
				} else if (PC.hormones === -1) {
					r.push(`并因你使用人工激素而得到补充。`);
				} else {
					r.push(r.pop() + `.`);
				}
			}
		} else if (PC.hormoneBalance >= 400) {
			r.push(`你体内充满了女性荷尔蒙`);
			if (PC.hormones === -1) {
				r.push(`并服用男性激素以试图平衡。`);
			} else if (PC.hormones === 1) {
				r.push(r.pop() + `，这要归功于你持续使用人造肢体。`);
			} else {
				r.push(r.pop() + `，但缺乏维持这种状态的手段，随着时间推移会慢慢退化到更正常的平衡状态。`);
			}
		} else if (PC.hormoneBalance >= 300) {
			r.push(`你的身体里充满了女性激素`);
		} else if (PC.hormoneBalance >= 200) {
			r.push(`你的身体充斥着女性荷尔蒙`);
		} else if (PC.hormoneBalance >= 100) {
			r.push(`你的激素平衡过于女性化`);
		} else if (PC.hormoneBalance > 20) {
			if (PC.hormones === 0 && PC.genes === GenderGenes.FEMALE) {
				r.push(`你的激素平衡正常。`);
			} else {
				r.push(`你的激素平衡偏女性化`);
				if (PC.hormones === -1) {
					r.push(r.pop() + `，但正在服用雄性激素，试图变得更具男性气质。`);
				} else if (PC.hormones === 1) {
					r.push(`并因你使用人工激素而得到补充。`);
				} else {
					r.push(r.pop() + `.`);
				}
			}
		} else {
			r.push(`你的激素平衡非常雌雄莫辨`);
			if (PC.hormones === -1) {
				r.push(r.pop() + `，但你正在服用雄性激素，试图变得更具男性气质。`);
			} else if (PC.hormones === 1) {
				r.push(r.pop() + `, 但你正在服用雌性激素，试图让自己更加女性化。`);
			} else {
				r.push(r.pop() + `.`);
			}
		}
		if (PC.hormoneBalance > -400 && PC.hormoneBalance <= -100) {
			if (PC.hormones === 1) {
				r.push(r.pop() + `, 但你正在服用雌性激素，试图让身体达到平衡。`);
			} else if (PC.hormones === -1) {
				r.push(`并且因你使用人造的而进一步增强。`);
			} else {
				r.push(r.pop() + `, 但若不加以补充，会慢慢退化回更正常的平衡状态。`);
			}
		} else if (PC.hormoneBalance < 400 && PC.hormoneBalance >= 100) {
			if (PC.hormones === -1) {
				r.push(r.pop() + `, 但你正在服用雄性激素，试图让身体达到平衡。`);
			} else if (PC.hormones === 1) {
				r.push(`并且因你使用人造的而进一步增强。`);
			} else {
				r.push(r.pop() + `, 但若不加以补充，会慢慢退化回更正常的平衡状态。`);
			}
		}
	}

	function moodConflict() {
		if ((PC.hormoneBalance > 20 && PC.genes === GenderGenes.MALE && PC.balls !== 0 && PC.ballType !== "sterile") || (PC.hormoneBalance < -20 && PC.genes === GenderGenes.FEMALE && (PC.ovaries !== 0 || PC.mpreg !== 0))) {
			r.push(`你改变的荷尔蒙平衡与你天然的荷尔蒙相冲突，导致偶尔情绪不稳。`);
			if (PC.energy > 10) {
				r.push(`这些冲突的激素还产生了令人沮丧的效果：<span class="libido dec">扰乱你的性欲。</span>`);
				PC.energy--;
			}
		}
	}

	function hormonesEffects() {
		if (Math.abs(PC.hormoneBalance) >= 50) {
			if (PC.hormoneBalance > 30 && PC.geneMods.NCS !== 1) {
				const slimModBreasts = (V.arcologies[0].FSSlimnessEnthusiastFoodLaw === 1 && !canEatFood(PC)) ? 0.45 : 1; // 600 average breast target, 270 target, 475 @ 350 hormone
				const slimModButts = (V.arcologies[0].FSSlimnessEnthusiastFoodLaw === 1 && !canEatFood(PC)) ? 0.6 : 1; // 2.5 average butt, 1.5 target
				/* 'Expected' breast size based on weight for feminine-bodied player. Masculine-bodied takes a small hit. */
				normBreasts = Math.trunc((100 + (PC.weight + 100) * 5 + 2 * PC.lactationAdaptation) * (0.85 + PC.hormoneBalance / 400) * gigantomastiaMod * slimModBreasts / Math.max(PC.title * 1.25, 1));
				normButt = ((PC.weight + 100) * 0.025 * (0.9 + PC.hormoneBalance / 600) * (rearLipedemaMod / 2 + 1) * slimModButts / Math.max(PC.title * 1.10, 1));
			}

			if (PC.hormoneBalance >= 350) {
				if (PC.geneMods.NCS === 1) {
					if ((PC.shoulders + Math.abs(PC.shouldersImplant)) > -1 && PC.shoulders > -2 && random(1, 100) < (40 + (20 * hormonePower))) {
						effects.push(`<span class="change positive">肩膀变窄`);
						PC.shoulders--;
					}
				} else if (PC.physicalAge < 25) {
					if (PC.shoulders + Math.abs(PC.shouldersImplant) > -1 && PC.shoulders > -2 && random(1, 100) < 20 + (10 * hormonePower)) {
						effects.push(`<span class="change positive">肩膀变窄`);
						PC.shoulders--;
					}
					if (PC.geneMods.NCS === 0 && PC.hips - (Math.abs(PC.hipsImplant)) < 1 && PC.hips < 2 && random(1, 100) <= 20 + (10 * hormonePower)) {
						effects.push(`<span class="change positive">髋部变宽`);
						PC.hips++;
					}
				}

				if (PC.faceImplant < 5) {
					if (PC.faceShape === FaceShape.MASC) {
						faceShape = FaceShape.ANDRO;
					} else if (PC.faceShape === FaceShape.ANDRO && PC.geneticQuirks.androgyny !== 2) {
						faceShape = FaceShape.NORMAL;
					} else if (PC.geneMods.NCS === 1 && random(1, 100) > 50 && PC.faceShape === FaceShape.NORMAL) {
						faceShape = FaceShape.CUTE;
					}
				}
				if (faceValue < 50 && PC.face < 75) {
					effects.push(`<span class="change positive">面部结构变柔和`);
					faceInc = 1 + hormonePower;
					if (PC.geneMods.NCS === 1 && random(1, 100) > 50) {
						faceInc *= 2;
					}
					faceIncreaseAction(PC, faceInc);
				}

				if (PC.voice.isBetween(0, 3)) {
					effects.push(`<span class="change positive">音调变高`);
					PC.voice++;
				}

				if (PC.muscles > 10 && PC.diet !== PCDiet.MUSCLE && PC.drugs !== Drug.STEROID && (PC.geneticQuirks.mGain !== 2 || PC.geneticQuirks.mLoss === 2)) {
					effects.push(`<span class="change negative">肌肉减少`);
					PC.muscles -= 2 + hormonePower + PC.geneticQuirks.mLoss;
					if (PC.geneMods.NCS === 1 && random(1, 100) > 50) {
						PC.muscles -= 2 + hormonePower + PC.geneticQuirks.mLoss;
					}
				}
				if (PC.waist > -30) {
					effects.push(`<span class="change positive">腰部变窄`);
					PC.waist = Math.clamp(PC.waist - (2 + hormonePower), -30, 100);
				}

				if (PC.geneMods.NCS === 0) {
					if (boobSize < 0.9 * normBreasts) {
						/* Grow to 90% of normBreasts */
						effects.push(`<span class="change positive">乳房略微增大`);
						PC.boobs += 25;
					}
					if (PC.nipples === NippleShape.TINY) {
						effects.push(`<span class="change positive">小乳头增大`);
						PC.nipples = NippleShape.CUTE;
					}
					if (buttSize < Math.trunc(4.5 * normButt) / 5) {
						/* 90% of normButt, rounded down to the next increment of .2 */
						effects.push(`<span class="change positive">臀部变大`);
						PC.butt += 0.2;
					}
				}
				if (PC.vagina !== -1 && PC.ovaries !== 0 && PC.vaginaLube < 2) {
					effects.push(`<span class="change positive"> 阴道分泌更多润滑液`);
					PC.vaginaLube++;
				}

				if (V.hormoneUpgradeShrinkage === 0 || !selfManufactured) {
					if (PC.dick > 1) {
						if (PC.geneMods.NCS === 1 && random(1, 100) > 50 && PC.dick > 2) {
							effects.push(`<span class="change negative">阴茎大幅缩小`);
							PC.dick -= 1;
						} else {
							effects.push(`<span class="change negative">阴茎缩小`);
						}
						PC.dick--;
					}
					if (PC.balls > 1) {
						if (PC.geneMods.NCS === 1 && random(1, 100) > 50 && PC.balls > 2) {
							effects.push(`<span class="change negative">睾丸严重萎缩`);
							PC.balls -= 1;
						} else {
							effects.push(`<span class="change negative">睾丸萎缩`);
						}
						PC.balls--;
					}
					if (PC.clit > 0) {
						if (PC.geneMods.NCS === 1 && random(1, 100) > 50 && PC.clit > 1) {
							effects.push(`<span class="change negative">阴蒂大幅缩小`);
							PC.clit -= 1;
						} else {
							effects.push(`<span class="change negative">缩小`);
						}
						PC.clit--;
					}
				}
			} else if (PC.hormoneBalance >= 300) {
				if (PC.faceImplant < 5) {
					if (PC.faceShape === FaceShape.MASC) {
						faceShape = FaceShape.ANDRO;
					} else if (PC.faceShape === FaceShape.ANDRO && PC.geneticQuirks.androgyny !== 2) {
						faceShape = FaceShape.NORMAL;
					} else if (PC.geneMods.NCS === 1 && random(1, 100) > 50 && PC.faceShape === FaceShape.NORMAL) {
						faceShape = FaceShape.CUTE;
					}
				}
				if (faceValue < 30 && PC.face < 60) {
					effects.push(`<span class="change positive">面部结构变柔和`);
					faceInc = 1 + hormonePower;
					if (PC.geneMods.NCS === 1 && random(1, 100) > 50) {
						faceInc *= 2;
					}
					faceIncreaseAction(PC, faceInc);
				}

				if (PC.voice.isBetween(0, 3)) {
					effects.push(`<span class="change positive">音调变高`);
					PC.voice++;
				}

				if (PC.muscles > 30 && PC.diet !== PCDiet.MUSCLE && PC.drugs !== Drug.STEROID && (PC.geneticQuirks.mGain !== 2 || PC.geneticQuirks.mLoss === 2)) {
					effects.push(`<span class="change negative">肌肉减少`);
					PC.muscles -= 2 + hormonePower + PC.geneticQuirks.mLoss;
					if (PC.geneMods.NCS === 1 && random(1, 100) > 50) {
						PC.muscles -= 2 + hormonePower + PC.geneticQuirks.mLoss;
					}
				}
				if (PC.waist > -10) {
					effects.push(`<span class="change positive">腰部变窄`);
					PC.waist = Math.clamp(PC.waist - (2 + hormonePower), -10, 100);
				}

				if (PC.geneMods.NCS === 0) {
					if (boobSize < 0.8 * normBreasts) {
						/* Grow to 80% of expected */
						effects.push(`<span class="change positive">乳房略微增大`);
						PC.boobs += 25;
					}
					if (PC.nipples === NippleShape.TINY) {
						effects.push(`<span class="change positive">小乳头增大`);
						PC.nipples = NippleShape.CUTE;
					}
					if (buttSize < Math.trunc(4 * normButt) / 5) {
						/* 80% of normButt, rounded down to the next increment of .2 */
						effects.push(`<span class="change positive">臀部变大`);
						PC.butt += 0.2;
					}
				}
				if (PC.vagina !== -1 && PC.ovaries !== 0 && PC.vaginaLube < 2) {
					effects.push(`<span class="change positive"> 阴道分泌更多润滑液`);
					PC.vaginaLube++;
				}

				if (V.hormoneUpgradeShrinkage === 0) {
					if (PC.dick > 1) {
						if (PC.geneMods.NCS === 1 && random(1, 100) > 50 && PC.dick > 2) {
							effects.push(`<span class="change negative">阴茎大幅缩小`);
							PC.dick -= 1;
						} else {
							effects.push(`<span class="change negative">阴茎缩小`);
						}
						PC.dick--;
					}
					if (PC.balls > 1) {
						if (PC.geneMods.NCS === 1 && random(1, 100) > 50 && PC.balls > 2) {
							effects.push(`<span class="change negative">睾丸严重萎缩`);
							PC.balls -= 1;
						} else {
							effects.push(`<span class="change negative">睾丸萎缩`);
						}
						PC.balls--;
					}
					if (PC.clit > 0) {
						if (PC.geneMods.NCS === 1 && random(1, 100) > 50 && PC.clit > 1) {
							effects.push(`<span class="change negative">阴蒂大幅缩小`);
							PC.clit -= 1;
						} else {
							effects.push(`<span class="change negative">缩小`);
						}
						PC.clit--;
					}
				}
			} else if (PC.hormoneBalance >= 250) {
				if (PC.faceImplant < 5) {
					if (PC.faceShape === FaceShape.MASC) {
						faceShape = FaceShape.ANDRO;
					} else if (PC.faceShape === FaceShape.ANDRO && PC.geneticQuirks.androgyny !== 2) {
						faceShape = FaceShape.NORMAL;
					} else if (PC.geneMods.NCS === 1 && random(1, 100) > 50 && PC.faceShape === FaceShape.NORMAL) {
						faceShape = FaceShape.CUTE;
					}
				}
				if (faceValue < 10 && PC.face < 30) {
					effects.push(`<span class="change positive">面部结构变柔和`);
					faceInc = 1 + hormonePower;
					if (PC.geneMods.NCS === 1 && random(1, 100) > 50) {
						faceInc *= 2;
					}
					faceIncreaseAction(PC, faceInc);
				}

				if (PC.voice.isBetween(0, 2)) {
					effects.push(`<span class="change positive">音调变高`);
					PC.voice++;
				}

				if (PC.muscles > 30 && PC.diet !== PCDiet.MUSCLE && PC.drugs !== Drug.STEROID && (PC.geneticQuirks.mGain !== 2 || PC.geneticQuirks.mLoss === 2)) {
					effects.push(`<span class="change negative">肌肉减少`);
					PC.muscles -= 2 + hormonePower + PC.geneticQuirks.mLoss;
					if (PC.geneMods.NCS === 1 && random(1, 100) > 50) {
						PC.muscles -= 2 + hormonePower + PC.geneticQuirks.mLoss;
					}
				}
				if (PC.waist > 0) {
					effects.push(`<span class="change positive">腰部变窄`);
					PC.waist = Math.clamp(PC.waist - (2 + hormonePower), 0, 100);
				}

				if (PC.geneMods.NCS === 0) {
					if (boobSize < 0.7 * normBreasts) {
						/* Grow to 70% of expected */
						effects.push(`<span class="change positive">乳房略微增大`);
						PC.boobs += 25;
					}
					if (PC.nipples === NippleShape.TINY) {
						effects.push(`<span class="change positive">小乳头增大`);
						PC.nipples = NippleShape.CUTE;
					}
					if (buttSize < Math.trunc(3.5 * normButt) / 5) {
						/* 70% of normButt, rounded down to the next increment of .2 */
						effects.push(`<span class="change positive">臀部变大`);
						PC.butt += 0.2;
					}
				}
				if (PC.vagina !== -1 && PC.ovaries !== 0 && PC.vaginaLube < 1) {
					effects.push(`<span class="change positive"> 阴道分泌更多润滑液`);
					PC.vaginaLube++;
				}

				if (V.hormoneUpgradeShrinkage === 0 || !selfManufactured) {
					if (PC.dick > 2) {
						if (PC.geneMods.NCS === 1 && random(1, 100) > 50) {
							effects.push(`<span class="change negative">阴茎大幅缩小`);
							PC.dick -= 1;
						} else {
							effects.push(`<span class="change negative">阴茎缩小`);
						}
						PC.dick--;
					}
					if (PC.balls > 2) {
						if (PC.geneMods.NCS === 1 && random(1, 100) > 50) {
							effects.push(`<span class="change negative">睾丸严重萎缩`);
							PC.balls -= 1;
						} else {
							effects.push(`<span class="change negative">睾丸萎缩`);
						}
						PC.balls--;
					}
					if (PC.clit > 1) {
						if (PC.geneMods.NCS === 1 && random(1, 100) > 50) {
							effects.push(`<span class="change negative">阴蒂大幅缩小`);
							PC.clit -= 1;
						} else {
							effects.push(`<span class="change negative">缩小`);
						}
						PC.clit--;
					}
				}
			} else if (PC.hormoneBalance >= 200) {
				if (PC.faceImplant < 5) {
					if (PC.faceShape === FaceShape.MASC) {
						faceShape = FaceShape.ANDRO;
					} else if (PC.geneMods.NCS === 1 && random(1, 100) > 50 && PC.faceShape === FaceShape.ANDRO && PC.geneticQuirks.androgyny !== 2) {
						faceShape = FaceShape.NORMAL;
					}
				}
				if (faceValue < 0 && PC.face < 0) {
					effects.push(`<span class="change positive">面部结构变柔和`);
					faceInc = 1 + hormonePower;
					if (PC.geneMods.NCS === 1 && random(1, 100) > 50) {
						faceInc *= 2;
					}
					faceIncreaseAction(PC, faceInc);
				}

				if (PC.voice.isBetween(0, 2)) {
					effects.push(`<span class="change positive">音调变高`);
					PC.voice++;
				}

				if (PC.muscles > 30 && PC.diet !== PCDiet.MUSCLE && PC.drugs !== Drug.STEROID && (PC.geneticQuirks.mGain !== 2 || PC.geneticQuirks.mLoss === 2)) {
					effects.push(`<span class="change negative">肌肉减少`);
					PC.muscles -= 2 + hormonePower + PC.geneticQuirks.mLoss;
					if (PC.geneMods.NCS === 1 && random(1, 100) > 50) {
						PC.muscles -= 2 + hormonePower + PC.geneticQuirks.mLoss;
					}
				}
				if (PC.waist > 10) {
					effects.push(`<span class="change positive">腰部变窄`);
					PC.waist = Math.clamp(PC.waist - (2 + hormonePower), 10, 100);
				}

				if (PC.geneMods.NCS === 0) {
					if (boobSize < 0.6 * normBreasts) {
						/* Grow to 60% of expected */
						effects.push(`<span class="change positive">乳房略微增大`);
						PC.boobs += 25;
					}
					if (PC.nipples === NippleShape.TINY) {
						effects.push(`<span class="change positive">小乳头增大`);
						PC.nipples = NippleShape.CUTE;
					}
					if (buttSize < Math.trunc(3 * normButt) / 5) {
						/* 60% of normButt, rounded down to the next increment of .2 */
						effects.push(`<span class="change positive">臀部变大`);
						PC.butt += 0.2;
					}
				}
				if (PC.vagina !== -1 && PC.ovaries !== 0 && PC.vaginaLube < 1) {
					effects.push(`<span class="change positive"> 阴道分泌更多润滑液`);
					PC.vaginaLube++;
				}

				if (V.hormoneUpgradeShrinkage === 0 || !selfManufactured) {
					if (PC.dick > 3) {
						if (PC.geneMods.NCS === 1 && random(1, 100) > 50) {
							effects.push(`<span class="change negative">阴茎大幅缩小`);
							PC.dick -= 1;
						} else {
							effects.push(`<span class="change negative">阴茎缩小`);
							PC.dick--;
						}
					}
					if (PC.balls > 3) {
						if (PC.geneMods.NCS === 1 && random(1, 100) > 50) {
							effects.push(`<span class="change negative">睾丸严重萎缩`);
							PC.balls -= 1;
						} else {
							effects.push(`<span class="change negative">睾丸萎缩`);
						}
						PC.balls--;
					}
					if (PC.clit > 2) {
						if (PC.geneMods.NCS === 1 && random(1, 100) > 50) {
							effects.push(`<span class="change negative">阴蒂大幅缩小`);
							PC.clit -= 1;
						} else {
							effects.push(`<span class="change negative">缩小`);
						}
						PC.clit--;
					}
				}
			} else if (PC.hormoneBalance >= 100) {
				if (PC.faceImplant < 5) {
					if (PC.geneMods.NCS === 1 && random(1, 100) > 50 && PC.faceShape === FaceShape.MASC) {
						faceShape = FaceShape.ANDRO;
					}
				}

				if (PC.geneMods.NCS === 0) {
					if (boobSize < 0.5 * normBreasts) {
						/* Grow to 50% of expected */
						effects.push(`<span class="change positive">乳房略微增大`);
						PC.boobs += 25;
					}
				}
			} else if (PC.hormoneBalance >= 50) {
				// possible attraction stuff here
			} else if (PC.hormoneBalance <= -350) {
				if (PC.geneMods.NCS === 1) {
					if (PC.hips + Math.abs(PC.hipsImplant) > -1 && PC.hips > -2 && (random(1, 100) <= 20 + (10 * hormonePower))) {
						effects.push(`<span class="change positive">髋部变窄`);
						PC.hips--;
					}
				} else if (PC.physicalAge < 25) {
					if ((PC.shoulders - (Math.abs(PC.shouldersImplant)) < 1) && (PC.shoulders < 2) && (random(1, 100) < 20 + (10 * hormonePower))) {
						effects.push(`<span class="change positive">肩膀变宽`);
						PC.shoulders++;
					}
					if ((PC.hips + (Math.abs(PC.hipsImplant)) > -1) && (PC.hips > -2) && (random(1, 100) <= 20 + (10 * hormonePower))) {
						effects.push(`<span class="change positive">髋部变窄`);
						PC.hips--;
					}
				}

				if (PC.geneMods.NCS === 0) {
					if (PC.faceImplant < 5) {
						if (PC.geneticQuirks.androgyny !== 2) {
							if (PC.faceShape === FaceShape.ANDRO) {
								faceShape = FaceShape.MASC;
							} else if (PC.faceShape !== FaceShape.MASC) {
								faceShape = FaceShape.ANDRO;
							}
						}
					}
					if (faceValue.isBetween(0, 100)) {
						effects.push(`<span class="change positive">面部结构变硬`);
						const faceDec = 1 + hormonePower;
						PC.face = Math.clamp(PC.face - faceDec, -100, 100);
					}
					if (PC.voice > 1) {
						effects.push(`<span class="change positive">声音变低沉`);
						PC.voice--;
					}
				}

				if (V.hormoneUpgradeShrinkage === 0 || !selfManufactured) {
					if (buttSize > 1 && rearLipedemaMod === 0) {
						if (PC.geneMods.NCS === 1 && random(1, 100) > 50 && buttSize > 2) {
							effects.push(`<span class="change negative">臀部大幅缩小`);
							PC.butt--;
						} else {
							effects.push(`<span class="change negative">臀部缩小`);
						}
						PC.butt--;
					}
					if (boobSize > 100 * gigantomastiaMod && gigantomastiaMod < 3) {
						if (PC.geneMods.NCS === 1 && random(1, 100) > 50 && boobSize > 200) {
							effects.push(`<span class="change negative">乳房缩小`);
							PC.boobs -= 10 + (15 * hormonePower);
						} else {
							effects.push(`<span class="change negative">乳房略微缩小`);
						}
						PC.boobs -= 10 + (15 * hormonePower);
					}
				}
				if (PC.geneMods.NCS === 1 && PC.nipples === NippleShape.TINY) {
					/* nothing, just don't advance to cute */
				} else if (PC.nipples !== NippleShape.TINY && PC.nipples !== NippleShape.FUCKABLE && PC.nipples !== NippleShape.FLAT) {
					effects.push(`<span class="change positive">nipples to become more masculine`);
					PC.nipples = NippleShape.TINY;
				}

				if (PC.geneMods.NCS === 0) {
					if (PC.dick.isBetween(0, 5)) {
						effects.push(`<span class="change positive">dick to swell`);
						PC.dick++;
					}
					if (PC.balls.isBetween(0, 5)) {
						effects.push(`<span class="change positive">balls to grow`);
						PC.balls++;
					}

					if (PC.clit < 5 && PC.dick === 0 && PC.vagina !== -1) {
						effects.push(`<span class="change positive">clit to swell`);
						PC.clit++;
					}
					if (PC.vagina > -1 && PC.vaginaLube > 0) {
						effects.push(`<span class="change negative">vagina to dry out`);
						PC.vaginaLube--;
					}

					if (PC.muscles <= 50 && PC.diet !== PCDiet.SLIM) {
						effects.push(`<span class="change negative">muscles to gain mass`);
						PC.muscles += 2 + hormonePower + PC.geneticQuirks.mGain;
					}
					if (PC.waist < 80) {
						effects.push(`<span class="change positive">waist to broaden`);
						PC.waist = Math.clamp(PC.waist + 2 + hormonePower, -100, 80);
					}
				}
			} else if (PC.hormoneBalance <= -300) {
				if (PC.geneMods.NCS === 0) {
					if (PC.faceImplant < 5) {
						if (PC.geneticQuirks.androgyny !== 2) {
							if (PC.faceShape === FaceShape.ANDRO) {
								faceShape = FaceShape.MASC;
							} else if (PC.faceShape !== FaceShape.MASC) {
								faceShape = FaceShape.ANDRO;
							}
						}
					}

					if (PC.voice > 1) {
						effects.push(`<span class="change positive">voice to deepen`);
						PC.voice--;
					}
				}

				if (V.hormoneUpgradeShrinkage === 0 || !selfManufactured) {
					if (buttSize > 1 && rearLipedemaMod === 0) {
						if (PC.geneMods.NCS === 1 && random(1, 100) > 50 && buttSize > 2) {
							effects.push(`<span class="change negative">butt to greatly diminish`);
							PC.butt--;
						} else {
							effects.push(`<span class="change negative">butt to diminish`);
						}
						PC.butt--;
					}
					if (boobSize > 300 * gigantomastiaMod && gigantomastiaMod < 3) {
						if (PC.geneMods.NCS === 1 && random(1, 100) > 50) {
							effects.push(`<span class="change negative">breasts to shrink`);
							PC.boobs -= 10 + (15 * hormonePower);
						} else {
							effects.push(`<span class="change negative">breasts to slightly shrink`);
						}
						PC.boobs -= 10 + (15 * hormonePower);
					}
				}
				if (PC.geneMods.NCS === 1 && PC.nipples === NippleShape.TINY) {
					/* nothing, just don't advance to cute */
				} else if (PC.nipples !== NippleShape.TINY && PC.nipples !== NippleShape.FUCKABLE && PC.nipples !== NippleShape.FLAT) {
					effects.push(`<span class="change positive"> 乳头变得更具男性特征`);
					PC.nipples = NippleShape.TINY;
				}

				if (PC.geneMods.NCS === 0) {
					if (PC.dick.isBetween(0, 5)) {
						effects.push(`<span class="change positive">阴茎变大`);
						PC.dick++;
					}
					if (PC.balls.isBetween(0, 5) && PC.ballType !== "sterile") {
						effects.push(`<span class="change positive">睾丸增大`);
						PC.balls++;
					}

					if (PC.clit < 4 && PC.dick === 0 && PC.vagina !== -1) {
						effects.push(`<span class="change positive">肿胀的阴茎`);
						PC.clit++;
					}
					if (PC.vagina > -1 && PC.vaginaLube > 0) {
						effects.push(`<span class="change negative">阴道变得干燥`);
						PC.vaginaLube--;
					}

					if (PC.muscles <= 50 && PC.diet !== PCDiet.SLIM) {
						effects.push(`<span class="change negative">肌肉增加`);
						PC.muscles += 2 + hormonePower + PC.geneticQuirks.mGain;
					}
					if (PC.waist < 40) {
						effects.push(`<span class="change positive">腰部变宽`);
						PC.waist = Math.clamp(PC.waist + 2 + hormonePower, -100, 40);
					}
				}
			} else if (PC.hormoneBalance <= -250) {
				if (PC.geneMods.NCS === 0) {
					if (PC.faceImplant < 5) {
						if (PC.faceShape !== FaceShape.MASC && PC.faceShape !== FaceShape.ANDRO) {
							faceShape = FaceShape.ANDRO;
						}
					}

					if (PC.voice > 1) {
						effects.push(`<span class="change positive">声音变低沉`);
						PC.voice--;
					}
				}

				if (V.hormoneUpgradeShrinkage === 0 || !selfManufactured) {
					if (buttSize > 2 && rearLipedemaMod === 0) {
						if (PC.geneMods.NCS === 1 && random(1, 100) > 50) {
							effects.push(`<span class="change negative">臀部大幅缩小`);
							PC.butt--;
						} else {
							effects.push(`<span class="change negative">臀部缩小`);
						}
						PC.butt--;
					}
					if (boobSize > 400 * gigantomastiaMod && gigantomastiaMod < 3) {
						if (PC.geneMods.NCS === 1 && random(1, 100) > 50) {
							effects.push(`<span class="change negative">乳房缩小`);
							PC.boobs -= 10 + (15 * hormonePower);
						} else {
							effects.push(`<span class="change negative">乳房略微缩小`);
						}
						PC.boobs -= 10 + (15 * hormonePower);
					}
				}
				if (PC.geneMods.NCS === 1 && PC.nipples === NippleShape.TINY) {
					/* nothing, just don't advance to cute */
				} else if (PC.nipples !== NippleShape.TINY && PC.nipples !== NippleShape.FUCKABLE && PC.nipples !== NippleShape.FLAT) {
					effects.push(`<span class="change positive">nipples to become more masculine`);
					PC.nipples = NippleShape.TINY;
				}

				if (PC.geneMods.NCS === 0) {
					if (PC.dick.isBetween(0, 4)) {
						effects.push(`<span class="change positive">dick to swell`);
						PC.dick++;
					}
					if (PC.balls.isBetween(0, 4) && PC.ballType !== "sterile") {
						effects.push(`<span class="change positive">balls to grow`);
						PC.balls++;
					}

					if (PC.clit < 3 && PC.dick === 0 && PC.vagina !== -1) {
						effects.push(`<span class="change positive">clit to swell`);
						PC.clit++;
					}
					if (PC.vagina > -1 && PC.vaginaLube > 0) {
						effects.push(`<span class="change negative">vagina to dry out`);
						PC.vaginaLube--;
					}

					if (PC.muscles <= 35 && PC.diet !== PCDiet.SLIM) {
						effects.push(`<span class="change negative">muscles to gain mass`);
						PC.muscles += 2 + hormonePower + PC.geneticQuirks.mGain;
					}
					if (PC.waist < 25) {
						effects.push(`<span class="change positive">waist to broaden`);
						PC.waist = Math.clamp(PC.waist + 2 + hormonePower, -100, 25);
					}
				}
			} else if (PC.hormoneBalance <= -200) {
				if (PC.geneMods.NCS === 0) {
					if (PC.faceImplant < 5) {
						if (PC.faceShape !== FaceShape.MASC && PC.faceShape !== FaceShape.ANDRO) {
							faceShape = FaceShape.ANDRO;
						}
					}

					if (PC.voice > 2) {
						effects.push(`<span class="change positive">voice to deepen`);
						PC.voice--;
					}
				}

				if (V.hormoneUpgradeShrinkage === 0 || !selfManufactured) {
					if (buttSize > 3 && rearLipedemaMod === 0) {
						if (PC.geneMods.NCS === 1 && random(1, 100) > 50) {
							effects.push(`<span class="change negative">butt to greatly diminish`);
							PC.butt--;
						} else {
							effects.push(`<span class="change negative">butt to diminish`);
						}
						PC.butt--;
					}
					if (boobSize > 600 * gigantomastiaMod && gigantomastiaMod < 3) {
						if (PC.geneMods.NCS === 1 && random(1, 100) > 50) {
							effects.push(`<span class="change negative">breasts to shrink`);
							PC.boobs -= 10 + (15 * hormonePower);
						} else {
							effects.push(`<span class="change negative">breasts to slightly shrink`);
						}
						PC.boobs -= 10 + (15 * hormonePower);
					}
				}
				if (PC.nipples === NippleShape.HUGE || PC.nipples === NippleShape.PUFFY) {
					effects.push(`<span class="change positive">nipples to become more masculine`);
					PC.nipples = NippleShape.CUTE;
				}

				if (PC.geneMods.NCS === 0) {
					if (PC.dick.isBetween(0, 3)) {
						effects.push(`<span class="change positive">dick to swell`);
						PC.dick++;
					}
					if (PC.balls.isBetween(0, 3) && PC.ballType !== "sterile") {
						effects.push(`<span class="change positive">balls to grow`);
						PC.balls++;
					}

					if (PC.clit < 2 && PC.dick === 0 && PC.vagina !== -1) {
						effects.push(`<span class="change positive">clit to swell`);
						PC.clit++;
					}
					if (PC.vagina > -1 && PC.vaginaLube > 0) {
						effects.push(`<span class="change negative">vagina to dry out`);
						PC.vaginaLube--;
					}

					if (PC.muscles <= 15 && PC.diet !== PCDiet.SLIM) {
						effects.push(`<span class="change negative">muscles to gain mass`);
						PC.muscles += 2 + hormonePower + PC.geneticQuirks.mGain;
					}
					if (PC.waist < 9) {
						effects.push(`<span class="change positive">waist to broaden`);
						PC.waist = Math.clamp(PC.waist + 2 + hormonePower, -100, 9);
					}
				}
			} else if (PC.hormoneBalance <= -100) {
				if (PC.geneMods.NCS === 0) {
					if (PC.voice > 2) {
						effects.push(`<span class="change positive">voice to deepen`);
						PC.voice--;
					}
				}

				if (V.hormoneUpgradeShrinkage === 0 || !selfManufactured) {
					if (buttSize > 4 && rearLipedemaMod === 0) {
						if (PC.geneMods.NCS === 1 && random(1, 100) > 50) {
							effects.push(`<span class="change negative">butt to greatly diminish`);
							PC.butt--;
						} else {
							effects.push(`<span class="change negative">butt to diminish`);
						}
						PC.butt--;
					}
					if (boobSize > 800 * gigantomastiaMod && gigantomastiaMod < 3) {
						if (PC.geneMods.NCS === 1 && random(1, 100) > 50) {
							effects.push(`<span class="change negative">breasts to shrink`);
							PC.boobs -= 10 + (15 * hormonePower);
						} else {
							effects.push(`<span class="change negative">breasts to slightly shrink`);
						}
						PC.boobs -= 10 + (15 * hormonePower);
					}
				}

				if (PC.geneMods.NCS === 0) {
					if (PC.muscles < 0 && PC.diet !== PCDiet.SLIM) {
						effects.push(`<span class="change negative">muscles to gain mass`);
						PC.muscles += 2 + hormonePower + PC.geneticQuirks.mGain;
					}

					if (PC.waist < 0) {
						effects.push(`<span class="change positive">waist to broaden`);
						PC.waist = Math.clamp(PC.waist + 2 + hormonePower, -100, 0);
					}

					if (PC.dick.isBetween(0, 2)) {
						effects.push(`<span class="change positive">dick to grow`);
						PC.dick++;
					}
					if (PC.balls.isBetween(0, 2)) {
						effects.push(`<span class="change positive">balls to drop`);
						PC.balls++;
					}

					if (PC.clit < 1 && PC.dick === 0 && PC.vagina >= 0) {
						effects.push(`<span class="change positive">clit to swell`);
						PC.clit++;
					}
					if (PC.vagina > -1 && PC.vaginaLube > 1) {
						effects.push(`<span class="change negative">vagina to dry out`);
						PC.vaginaLube--;
					}
				}
			} else if (PC.hormoneBalance <= -50) {
				// possible attraction stuff here
			}
		}

		if (effects.length > 0) {
			r.push(`Hormonal effects cause your`);
			r.push(effectsListToText(effects));
			r.push(`${r.pop()}.</span>`);
		}
		if (faceShape !== 0) {
			if (effects.length > 0) {
				r.push(`More importantly, they cause`);
			} else {
				r.push(`Hormonal effects cause`);
			}
			if (PC.faceShape === FaceShape.MASC && faceShape === FaceShape.ANDRO) {
				r.push(`<span class="change positive">你的面容柔化成一种`);
				if (PC.geneMods.NCS === 1) {
					r.push(`childlike`);
				}
				r.push(`androgyny.</span>`);
			} else if (PC.faceShape === FaceShape.ANDRO && faceShape === FaceShape.NORMAL) {
				r.push(`<span class="change positive">your face to soften into`);
				if (PC.geneMods.NCS === 1) {
					r.push(`childlike normalcy.</span>`);
				} else {
					r.push(`femininity.</span>`);
				}
			} else if (PC.faceShape === FaceShape.ANDRO && faceShape === FaceShape.MASC) {
				r.push(`<span class="change negative">你的面容硬朗起来，显出男性气质。</span>`);
			} else if (PC.faceShape === FaceShape.NORMAL && faceShape === FaceShape.CUTE) {
				r.push(`<span class="change positive">你的面容柔化成一种纯粹的可爱状态。</span>`);
			} else if (PC.faceShape !== FaceShape.MASC && PC.faceShape !== FaceShape.ANDRO && faceShape === FaceShape.ANDRO) {
				r.push(`<span class="change negative">你的面容硬朗起来，呈现出中性状态。</span>`);
			}
			PC.faceShape = faceShape;
		}
		if ((faceValue >= 50 || PC.face >= 75) && faceInc !== 0) {
			r.push(`你的脸已经变得相当漂亮了，不过激素治疗 <span class="noteworthy">不太可能进一步改善它。</span>`);
		}
	}

	function effectsListToText(effectsList) {
		return effectsList.reduce((res, ch, i, arr) => res + (i === arr.length - 1 ? '</span> and ' : ',</span> ') + ch);
	}
};
