// cSpell:ignore hotnhorny

/**
 * @param {FC.PlayerState} [PC=V.PC]
 * @returns {string}
 */
App.EndWeek.Player.pregnancy = function(PC = V.PC) {
	const r = [];

	const gigantomastiaMod = getMastiaMod(PC);
	const rearQuirk = PC.geneticQuirks.rearLipedema === 2 ? 2 : 0;
	const uterineHypersensitivityMod = PC.geneticQuirks.uterineHypersensitivity === 2 ? 2 : 1;
	const boobSize = App.Medicine.fleshSize(PC, 'boobs');
	const oldBoobs = PC.boobs;
	const buttSize = App.Medicine.fleshSize(PC, 'butt');
	const hipSize = PC.hips - PC.hipsImplant;
	const child = (PC.pregType > 1 ? "children" : "child");

	if (PC.preg > 0) {
		pregnancyEffects();
	}
	if (V.seePreg !== 0) {
		preconception();
		pregnancySanityCheck();
	}

	return r.join(" ");

	function pregnancyEffects() {
		pregnancyDiscovery();
		pregnancyLibido();
		fetalAdjustment();
		if (PC.preg >= PC.pregData.normalBirth / 4) {
			pregnancyAdjustments();
			laborText();
			pregnancyPhysicalEffects();
		}
		if (PC.pregType === 0) { // Catch for strange cases - now with checking.
			failSafe();
		}
	}

	function pregnancyDiscovery() {
		// Add passive discovery to this once periods are added
		if (PC.preg === PC.pregData.normalBirth / 8 && PC.pregSource > 0) {
			actX(findFather(V.PC.pregSource), "PCKnockedUp");
		}
		if (PC.bellyFluid > 2000) {
			if (PC.inflation > 1) {
				r.push(`当你试图用${PC.inflationType}灌满自己时，你发现若不想严重不适，就无法容纳超过<span class="noteworthy">两升</span>。`);
				PC.inflation = 1;
			} else {
				r.push(`当你用 ${PC.inflationType} 充气自娱时，一阵突如其来的剧烈恶心迫使你停了下来。`);
				PC.bellyFluid = 2000;
			}
			SetBellySize(PC);
			if (PC.pregKnown === 0) {
				r.push(`原来<span class="pregnancy">你是`);
				if (PC.preg > PC.pregData.normalBirth / 4) {
					r.push(`怀孕了，而且已经有一段时间了。</span>`);
				} else {
					r.push(`pregnant.</span>`);
				}
			} else {
				r.push(`不幸的是，在整个怀孕期间情况很可能都是如此；至少你的肚子仍会持续隆起，尽管对你而言可能慢了点。`);
			}
		}
	}

	function pregnancyLibido() {
		// drop .energy on birth for uterine hypersensitivity
		if (PC.geneticQuirks.uterineHypersensitivity === 2 && V.geneticMappingUpgrade >= 1) {
			if (PC.preg >= PC.pregData.normalBirth) {
				r.push(`你的怀孕即将结束，你感到极度兴奋。子宫的高度敏感性，加上子宫完全充盈和即将到来的分娩，使你的性欲有了<span class="libido inc">巨大的提升。</span>`);
				PC.energy += 7;
			} else if (PC.preg > PC.pregData.normalBirth / 1.33) {
				r.push(`怀着巨大孕肚并伴有子宫过敏，随着子宫不断被撑大，会<span class="libido inc">提升你的性欲</span>。`);
				PC.energy += 5;
			} else if (PC.preg > PC.pregData.normalBirth / 2) {
				r.push(`怀孕并伴有子宫超敏反应会带来<span class="libido inc">性欲的缓慢提升</span>，随着你的子宫变得越来越充盈。`);
				PC.energy += 3;
			} else if (PC.preg > PC.pregData.normalBirth / 4) {
				r.push(`你热切地期待着孕情的发展，这会<span class="libido inc">非常缓慢地提升你的性欲。</span>`);
				PC.energy += 1;
			} else if (PC.preg <= PC.pregData.normalBirth / 4 && PC.preg > PC.pregData.normalBirth / 13.33) {
				if (PC.counter.birthsTotal > 0) {
					r.push(`当你只能因期待即将到来的一切而颤抖时，孕初期的艰辛便不难忍受。`);
				} else {
					r.push(`怀孕初期的辛劳<span class="libido dec">略微降低了你的性欲。</span>`);
					PC.energy -= 1;
				}
			}
		} else if (PC.geneticQuirks.uterineHypersensitivity === 2) {
			if (PC.preg >= PC.pregData.normalBirth) {
				r.push(`你的怀孕即将结束，你感到极度兴奋。子宫被拉伸得如此之满，${PC.counter.birthsTotal > 0 ? "以及对又一次高潮分娩的期待 " : ""}<span class="libido inc">使你的性欲飙升。</span>`);
				PC.energy += 7;
			} else if (PC.preg > PC.pregData.normalBirth / 1.33) {
				r.push(`子宫不断膨胀的感觉让你发狂，<span class="libido inc">提高了你的性欲。</span>`);
				PC.energy += 5;
			} else if (PC.preg > PC.pregData.normalBirth / 2) {
				r.push(`在你子宫中生长的生命让你感到格外精力充沛，使你的性欲<span class="libido inc">缓慢提升。</span>`);
				PC.energy += 3;
			} else if (PC.preg > PC.pregData.normalBirth / 4) {
				r.push(`不断发展的孕期让你感到一阵悸动，带来<span class="libido inc">非常缓慢的性欲提升。</span>`);
				PC.energy += 1;
			} else if (PC.preg <= PC.pregData.normalBirth / 4 && PC.preg > PC.pregData.normalBirth / 13.33) {
				if (PC.counter.birthsTotal > 0) {
					r.push(`当你只能因期待即将到来的一切而颤抖时，孕初期的艰辛便不难忍受。`);
				} else {
					r.push(`怀孕初期的辛劳<span class="libido dec">略微降低了你的性欲。</span>`);
					PC.energy -= 1;
				}
			}
		} else if (PC.pregMood === 2) {
			if (PC.preg <= PC.pregData.normalBirth / 4 && PC.preg > PC.pregData.normalBirth / 13.33) {
				r.push(`孕早期的艰辛 <span class="libido dec"> 影响了你的性欲。</span>`);
				PC.energy -= 3;
			} else if (PC.preg >= PC.pregData.normalBirth) {
				r.push(`你的怀孕已经接近尾声，你<span class="libido inc">非常渴望性交。</span>你的荷尔蒙失控，驱使你像发情的野兽一样性交，尽管你现在的状况。`);
				PC.energy += 4;
			} else if (PC.preg > PC.pregData.normalBirth * .66) {
				r.push(`随着孕期激素汹涌，你<span class="libido inc">发现自己的思绪比平时更集中在性上</span>。`);
				PC.energy += 2;
			} else if (PC.preg > PC.pregData.normalBirth / 2) {
				r.push(`随着孕期增长，你对性的渴望也日益强烈。`);
			}
		// } else if (PC.pregMood === 4) { unattractive
		} else if (PC.energy >= 90) {
			if (PC.preg <= PC.pregData.normalBirth / 4 && PC.preg > PC.pregData.normalBirth / 13.33) {
				r.push(`孕早期的艰辛 <span class="libido dec"> 影响了你的性欲。</span>`);
				PC.energy -= 3;
			} else if (PC.preg >= PC.pregData.normalBirth) {
				r.push(`你的怀孕即将结束，你简直 <span class="libido inc">欲火焚身</span>。在荷尔蒙和原本就很高的性欲的双重作用下，你表现得就像九个月来都没好好享受过一次性生活一样。`);
				PC.energy += 2;
			} else if (PC.preg > PC.pregData.normalBirth / 1.33) {
				r.push(`你进入孕晚期，加上本就旺盛的性欲，让你一整天都渴望着被填满。`);
			} else if (PC.preg > PC.pregData.normalBirth / 2) {
				r.push(`日益隆起的孕肚，再加上你本就旺盛的性欲，让你总是心痒难耐地想要做爱。`);
			}
		// } else if (PC.pregMood === 3) { frigid
		// } else if (PC.pregMood === 5) { hotnhorny
		} else if (PC.energy > 60) {
			if (PC.preg <= PC.pregData.normalBirth / 4 && PC.preg > PC.pregData.normalBirth / 13.33) {
				r.push(`孕早期的艰辛 <span class="libido dec"> 影响了你的性欲。</span>`);
				PC.energy -= 3;
			} else if (PC.preg >= PC.pregData.normalBirth) {
				r.push(`你的孕期即将结束，你正饱受<span class="libido inc">无法遏制的被填满的渴望</span>。`);
				PC.energy += 4;
			} else if (PC.preg > PC.pregData.normalBirth / 1.33) {
				r.push(`你孕晚期伴随着大幅增强的性欲，<span class="libido inc">大大提高了你的性冲动。</span>`);
				PC.energy += 3;
			} else if (PC.preg > PC.pregData.normalBirth / 2) {
				r.push(`你日益隆起的孕肚伴随着性欲增强，<span class="libido inc">刺激着你的性欲。</span>`);
				PC.energy += 2;
			}
		} else if (PC.energy > 40) {
			if (PC.preg <= PC.pregData.normalBirth / 4 && PC.preg > PC.pregData.normalBirth / 13.33) {
				r.push(`怀孕初期的辛劳<span class="libido dec">略微降低了你的性欲。</span>`);
				PC.energy -= 1;
			} else if (PC.preg >= PC.pregData.normalBirth) {
				r.push(`你的孕期接近尾声，你<span class="libido inc">感觉相当性致勃勃。</span>`);
				PC.energy += 2;
			} else if (PC.preg > PC.pregData.normalBirth / 1.33) {
				r.push(`随着孕期渐长，你胯下那种<span class="libido inc">刺痒感</span>也日益强烈。`);
				PC.energy += 1;
			}
		} else {
			if (PC.preg <= PC.pregData.normalBirth / 4 && PC.preg > PC.pregData.normalBirth / 13.33) {
				r.push(`孕早期的艰辛 <span class="libido dec"> 影响了你的性欲。</span>`);
				PC.energy -= 3;
			} else if (PC.preg >= PC.pregData.normalBirth) {
				r.push(`你的孕期接近尾声，你感觉太饱胀而不想性交，<span class="libido dec">极大地抑制了你的性欲。</span>`);
				PC.energy -= 3;
			} else if (PC.preg > PC.pregData.normalBirth / 1.33) {
				r.push(`你的孕晚期 <span class="libido dec"> 大大妨碍了你的性欲。</span>`);
				PC.energy -= 2;
			} else if (PC.preg > PC.pregData.normalBirth / 2) {
				r.push(`你日益隆起的孕肚 <span class="libido dec">略微抑制了你的性欲。</span>`);
				PC.energy -= 1;
			}
		}
	}

	function fetalAdjustment() {
		const oldCount = PC.pregType;
		if (PC.preg <= 2 && PC.broodmother === 0) {
			fetalSplit(PC, 1000);
			WombCleanYYFetuses(PC);
		}
		if (V.pregnancyMonitoringUpgrade === 1 && PC.pregKnown) {
			if (oldCount < PC.pregType) {
				r.push(`在用监测工具探查你的新孕期时，你得到了一个相当大的惊喜；<span class="pregnancy">你怀孕的时间比之前以为的更长！</span>`);
			} else if (oldCount > PC.pregType) {
				r.push(`在用监测工具查看你的新妊娠情况时，你有了一个不幸的发现；<span class="change negative">你的一些受精卵没有存活下来。</span>`);
				if (PC.pregType === 0) {
					r.push(`由于你的子宫里现在已经没有胎儿，<span class="noteworthy">严格来说你不再怀孕了。</span>`);
					TerminatePregnancy(PC);
				}
			}
		} else if (oldCount > PC.pregType && PC.pregType === 0) {
			TerminatePregnancy(PC);
		}
	}

	function pregnancyAdjustments() {
		if (PC.geneticQuirks.gigantomastia === 3 && random(1, 200) < PC.hormoneBalance) {
			PC.geneticQuirks.gigantomastia = 2;
		}
		if (PC.geneticQuirks.macromastia === 3 && random(1, 200) < PC.hormoneBalance) {
			PC.geneticQuirks.macromastia = 2;
		}
		if (PC.geneticQuirks.galactorrhea === 2 && random(1, 100) < PC.hormoneBalance && PC.lactation === 0) {
			PC.inappropriateLactation = 1;
		}
	}

	function laborText() {
		const childIs = (PC.pregType > 1 ? "children are" : "child is");
		if (isInduced(PC)) {
			r.push(`你的孩子${PC.pregType > 1 ? "ren stir" : "stirs"}焦躁不安，${PC.pregType > 1 ? "they prepare" : "it prepares"}即将进入这个世界。你经历了数次`);
			if (PC.geneticQuirks.uterineHypersensitivity === 2) {
				r.push(`${PC.counter.birthsTotal > 0 ? "overwhelmingly" : "unexpectedly"}达到高潮的`);
			}
			r.push(`有宫缩，所以最好原地不动，等到时候。`);
		} else if (PC.pregControl === GestationDrug.LABOR) {
			r.push(`你的 ${childIs} 比处于这一发育阶段通常预期的要平静得多；尽管已经过了预产期，你不太可能很快分娩。`);
		} else {
			if (PC.preg > PC.pregData.normalBirth + 1) {
				r.push(`你不断被你那扭动着的`);
				if (PC.geneticQuirks.uterineHypersensitivity === 2) {
					r.push(`${child} 和无法控制的高潮。`);
				} else {
					r.push(`${child}.`);
				}
				r.push(`胎儿已经超过预产期，你的羊水随时可能破，但目前他们还没准备好离开自己的家。`);
			} else if (PC.preg > PC.pregData.normalBirth - 1 && PC.preg > PC.pregData.minLiveBirth) {
				r.push(`你不断被你那扭动着的`);
				if (PC.geneticQuirks.uterineHypersensitivity === 2) {
					r.push(`${child} 和无法控制的高潮。`);
				} else {
					r.push(`${child}.`);
				}
				r.push(`考虑到胎儿如此活跃，而你已经到了这个阶段，很可能你随时都会临产。`);
			} else if (PC.preg > PC.pregData.normalBirth - 2 && PC.preg > PC.pregData.minLiveBirth) {
				r.push(`你常常不得不停下来安抚你踢动的`);
				if (PC.geneticQuirks.uterineHypersensitivity === 2) {
					r.push(`${child}, 情不自禁地达到高潮，`);
				} else {
					r.push(`${child}`);
				}
				r.push(`或者喘口气。以你现在的孕期，随时都可能临产。`);
			} else if (PC.preg > PC.pregData.normalBirth - 3 && PC.preg > PC.pregData.minLiveBirth) {
				r.push(`你常常不得不停下来安抚你踢动的`);
				if (PC.geneticQuirks.uterineHypersensitivity === 2) {
					r.push(`${child} 或自发地达到高潮。`);
				} else {
					r.push(`${child}.`);
				}
				r.push(`你的孕期已经足够长，可能会提前分娩。`);
			}
		}
	}

	function pregnancyPhysicalEffects() {
		let boobTarget;
		const slimnessFoodMod = (V.arcologies[0].FSSlimnessEnthusiastFoodLaw === 1 && !canEatFood(PC)) ? 0.5 : 1;
		if (PC.geneMods.NCS === 1) {
			// NCS: always working against secondary sexual characteristics even in pregnancies.
			boobTarget = 0;
		} else if (PC.geneticQuirks.androgyny === 2) {
			boobTarget = 400;
		} else if (PC.physicalAge >= 18) {
			if (PC.pregType >= 50) {
				boobTarget = 10000;
			} else if (PC.pregType >= 30) {
				boobTarget = 5000;
			} else if (PC.pregType >= 10) {
				boobTarget = 2000;
			} else if (PC.pregType >= 2) {
				boobTarget = 1000;
			} else {
				boobTarget = 800;
			}
		} else if (PC.physicalAge >= 13) {
			if (PC.pregType >= 50) {
				boobTarget = 5000;
			} else if (PC.pregType >= 30) {
				boobTarget = 3200;
			} else if (PC.pregType >= 10) {
				boobTarget = 1800;
			} else if (PC.pregType >= 2) {
				boobTarget = 1000;
			} else {
				boobTarget = 700;
			}
		} else if (PC.physicalAge >= 8) {
			if (PC.pregType >= 50) {
				boobTarget = 1800;
			} else if (PC.pregType >= 30) {
				boobTarget = 1400;
			} else if (PC.pregType >= 10) {
				boobTarget = 1000;
			} else if (PC.pregType >= 2) {
				boobTarget = 800;
			} else {
				boobTarget = 600;
			}
		} else {
			if (PC.pregType >= 50) {
				boobTarget = 1000;
			} else if (PC.pregType >= 30) {
				boobTarget = 800;
			} else if (PC.pregType >= 10) {
				boobTarget = 600;
			} else {
				boobTarget = 400;
			}
		}
		boobTarget *= gigantomastiaMod;
		boobTarget *= slimnessFoodMod;
		if (PC.geneMods.NCS === 0) {
			if (PC.pregType >= 30) {
				if (PC.weight <= 100) {
					r.push(`以你为了维持子嗣而吃下的食物量，<span class="change negative">你长了一点孕期体重。</span>`);
					PC.weight += 1;
				}
				if (random(1, 100) > 60) {
					if (boobSize < boobTarget) {
						boobsUpText(100);
						if (PC.boobShape !== BreastShape.SAGGY && PC.preg > PC.pregData.normalBirth / 1.25 && (PC.boobsImplant / PC.boobs < 0.5) && PC.breastMesh !== 1 && PC.drugs !== Drug.SAGBGONE) {
							r.push(`你极度充血的<span class="change negative">乳房开始下垂</span>，因为你的身体继续进行母性的转变，以期待哺乳。`);
							PC.boobShape = BreastShape.SAGGY;
						}
					}
					if (PC.geneticQuirks.androgyny !== 2) {
						if (hipSize < 2) {
							r.push(`你的臀部<span class="change positive">变宽</span>，为即将到来的分娩做准备。`);
							PC.hips += 1;
						}
						if (buttSize < 14 + (rearQuirk * 3)) {
							r.push(`你的臀部因成熟的身体而<span class="change positive">脂肪增加、渐渐隆起</span>。`);
							PC.butt += 1;
						}
					}
				}
			} else if (PC.pregType >= 10) {
				if (PC.weight <= 65) {
					r.push(`考虑到你的后代多么饥饿，<span class="change negative">你因为喂养他们成长而增加了一点孕期体重</span>也就不足为奇了。`);
					PC.weight += 1;
				}
				if (random(1, 100) > 80 && boobSize < boobTarget) {
					boobsUpText(50);
					if (PC.boobShape !== BreastShape.SAGGY && (PC.boobsImplant / PC.boobs < 0.5) && PC.breastMesh !== 1 && PC.drugs !== Drug.SAGBGONE) {
						if (PC.preg > random(PC.pregData.normalBirth / 1.25, PC.pregData.normalBirth * 2.05)) {
							r.push(`你肿胀的<span class="change negative">乳房开始下垂</span>，因为你的身体继续进行母性转变，以期待哺乳。`);
							PC.boobShape = BreastShape.SAGGY;
						}
					}
				}
			} else if (boobSize < boobTarget) {
				if (PC.weight <= 35 && random(1, 100) > 50) {
					r.push(`由于食欲增加，你忍不住<span class="change negative">长了一点孕期体重</span>。`);
					PC.weight += 1;
				}
				if (random(1, 100) > 80) {
					boobsUpText(25);
					if (PC.boobShape !== BreastShape.SAGGY && PC.preg > random(PC.pregData.normalBirth / 1.25, PC.pregData.normalBirth * 2.5) && (PC.boobsImplant / PC.boobs < 0.5) && PC.breastMesh !== 1 && PC.drugs !== Drug.SAGBGONE) {
						r.push(`你的 <span class="change negative">乳房开始下垂</span>，因为你的身体继续进行母性转变，以期待哺乳。`);
						PC.boobShape = BreastShape.SAGGY;
					}
				}
			}
			if (PC.preg > PC.pregData.normalBirth / 1.25 && PC.physicalAge >= 18 && PC.hips === 1 && PC.hipsImplant === 0 && random(1, 100) > 90 / uterineHypersensitivityMod) {
				r.push(`你的髋部 <span class="change positive">变宽</span>，以更好地承托你的孕体。`);
				PC.hips += 1;
			} else if (PC.preg > PC.pregData.normalBirth / 1.42 && PC.physicalAge >= 16 && PC.hips === 0 && PC.hipsImplant === 0 && random(1, 100) > 70 / uterineHypersensitivityMod) {
				r.push(`你的髋部 <span class="change positive">变宽</span>，以更好地承托你的孕体。`);
				PC.hips += 1;
			} else if (PC.drugs === ConsumerDrug.GROW_HIP && PC.preg > PC.pregData.normalBirth / 1.42 && PC.hips === -2 && PC.hipsImplant === 0 && random(1, 100) > 70 / uterineHypersensitivityMod) {
				r.push(`你的髋部 <span class="change positive">变宽</span>，以更好地承托你的孕体。`);
				PC.hips += 1;
			}
			if (PC.preg > PC.pregData.normalBirth / 1.42 && PC.physicalAge >= 12 && buttSize < (4 + (rearQuirk * 3)) && PC.weight >= -30 && random(1, 100) > 70) {
				r.push(`随着你的身体成熟，你的臀部<span class="change positive">变大了一点</span>。`);
				PC.butt += 1;
			}
		}
		if (PC.preg > PC.pregData.normalBirth / 1.42 && PC.vagina >= 0 && PC.vaginaLube < 1 && PC.energy > 20 && random(1, 100) > 80) {
			r.push(`你听说过怀孕期间做爱总会有点湿，现在你知道原因了；`);
			if (random(1, 100) > 75) {
				r.push(`你的<span class="change positive">pussy变得非常湿润。</span>`);
				PC.vaginaLube += 1;
			} else {
				r.push(`你的阴道 <span class="change positive"> 淋漓地浸透了你、你的伴侣以及你周围的环境 </span> 在任何亲密行为中。`);
				PC.vaginaLube += 2;
			}
		}
		if (PC.preg === PC.pregData.normalBirth / 2.66) { // change me when nipple color gets hardset
			if (PC.pregKnown === 0) {
				r.push(`你的乳晕变黑了。一些粗略检查显示<span class="pregnant">你大约怀孕十五周了。</span>这怎么会被你忽略的？`);
				discoverPregnancy(PC, true);
			} else {
				r.push(`你的乳晕变黑了。这只是你怀孕过程中的又一步。`);
			}
		} else if (PC.bellyPreg >= 1500) {
			if (PC.preg > PC.pregData.normalBirth / 2 && PC.lactation === 0) {
				if (PC.preg > random(PC.pregData.normalBirth / 2.22, PC.pregData.normalBirth / 1.33) && PC.health.condition >= -20 && PC.weight > -30) {
					r.push(`乳房上湿润的感觉吸引了你的注意；<span class="change positive">你的乳汁已经分泌出来了。</span>`);
					PC.lactation = 1;
				}
			}
			if (PC.lactation === 1) { // If natural lactation, constantly refresh it.
				PC.lactationDuration = 2;
			}
		}
	}

	/** @param {number} bustUp */
	function boobsUpText(bustUp) {
		if (PC.boobs >= 90000) {
			r.push(`很难判断你的非人类乳房是否因怀孕而变大了，但你的乳头现在比以往任何时候都 <span class="change positive">更难以触及</span>，这确实证明了这一点。`);
		} else if (PC.boobs >= 25000) {
			r.push(`几乎难以判断你的淫秽胸部是否因怀孕而变大，但随着你的乳头 <span class="change positive"> 逐渐变得难以触及，你无法否认它们的增长。</span>`);
		} else if (PC.boobs >= 15000) {
			r.push(`你可能很难判断像你这样巨大的胸部的增长情况，但你的背部肯定能感受到怀孕给你胸部带来的<span class="change positive">额外重量</span>。`);
		} else if (PC.boobs >= 7500) {
			r.push(`虽然你的乳房非常巨大，难以判断其增长情况，但你仍然能感觉到由于怀孕，你的胸部上<span class="change positive">额外的重量</span>。`);
		} else if (PC.boobs >= 3950) {
			r.push(`就像你这头奶牛一样，你的乳房 <span class="change positive">因为怀孕已经变得更大了</span>。`);
		} else if (PC.boobs >= 1400) {
			r.push(`不出所料，你的牛乳头 <span class="change positive">已经因为怀孕而肿胀得更大了</span>。`);
		} else if (PC.boobs >= 1200) {
			r.push(`你原本就很大的乳房因为怀孕而 <span class="change positive">grown even heavier</span>。`);
		} else if (PC.boobs >= 1000) {
			r.push(`你原本就很大的乳房因为怀孕而 <span class="change positive">grown even larger</span>。`);
		} else if (PC.boobs >= 800) {
			r.push(`你的乳房已经<span class="change positive">稍微变大了一些</span>，以满足即将到来的${child}的需要。`);
		} else if (PC.boobs >= 650) {
			r.push(`你的乳房已经<span class="change positive">稍微变大了一些</span>，以满足即将到来的${child}的需要。`);
		} else if (PC.boobs >= 500) {
			r.push(`你的乳房已经<span class="change positive">稍微变大了一些</span>，以满足即将到来的${child}的需要。`);
		} else if (PC.boobs >= 400) {
			r.push(`你的乳房随着怀孕一起变得<span class="change positive">更重了</span>。`);
		} else if (PC.boobs >= 300) {
			r.push(`你的乳房有<span class="change positive">肿胀</span>，伴随着你的怀孕。`);
		} else {
			r.push(`你的胸部<span class="change positive">因怀孕而略微丰满了一些</span>。`);
		}
		PC.boobs += bustUp;
		r.push(App.EndWeek.Player.bustUp(PC, oldBoobs));
	}

	function failSafe() {
		PC.pregType = setPregType(PC);
		WombImpregnate(PC, PC.pregType, PC.pregSource, PC.preg);
	}

	// PC will always know their own ovulation cycle
	function preconception() {
		if (isFertile(PC)) { // && PC.pregMood === 5
			needToBreed();
		}
		if (canGetPregnant(PC)) {
			impregnation();
		}
		if (PC.ovaImplant === OvaryImplantType.ASEXUAL && isFertile(PC) && PC.contraceptives === 0 && (PC.preg === 0 || (PC.preg >= 0 && PC.geneticQuirks.superfetation === 2))) {
			autoImpregnation();
		}
	}

	function needToBreed() {
		// Empty for now. Will be used for "breeder" .pregMood.
	}

	function impregnation() {
		if (PC.vagina === 0 || (PC.anus === 0 && PC.mpreg > 0)) {
			// You aren't putting out.
			if (PC.geneMods.aggressiveSperm === 1) {
				// But ejaculating with the sperm mod can result in splashback. More sex, more chances.
				if (random(1, 100) > (99 - (PC.energy / 2))) {
					tryKnockMeUp(PC, 0, 2, PC); // 0% chance is correct. Gene mod adds 75% in tryKnockMeUp().
				}
			}
		} else if (random(1, 100) > (70 - (V.reproductionFormula * 10))) {
			/** @type {Map<FC.Assignment, number>} */
			const assignmentWeight = new Map([
				[Job.CONCUBINE, 7],
				[Job.MASTERSUITE, 4],
				[Job.FUCKTOY, 3],
				[Job.HOUSE, 1],
				[Job.QUARTER, 1],
				[Job.MILKED, 1],
				[Job.BODYGUARD, 1],
				[Job.HEADGIRL, 1],
				[Job.RECRUITER, 1],
				[Job.MATRON, 1],
				[Job.NURSERY, 1],
				[Job.ATTENDANT, 1],
				[Job.STEWARD, 1],
				[Job.TEACHER, 1]
			]);
			const undesirableRace = (s) => (FutureSocieties.isActive('FSSupremacist') && (s.race !== V.arcologies[0].FSSupremacistRace)) ||
				(FutureSocieties.isActive('FSSubjugationist') && (s.race === V.arcologies[0].FSSubjugationistRace));
			const raceIsAcceptable = (s) => !undesirableRace(s) ||
				(s.relationship === -3) ||
				[Job.CONCUBINE, Job.MASTERSUITE, Job.FUCKTOY].includes(s.assignment);
			const score = (/** @type {FC.SlaveState} */s) => {
				let weight = (assignmentWeight.get(s.assignment) || 0);
				if (s.relationship === -3 && isSlaveAvailable(s)) { // assumes player will seek relations with slavewife if available
					weight += 3;
				}
				if (onBedRest(PC) && weight < 3) {
					weight = 0;
				}
				if (s.geneMods.aggressiveSperm === 1) { // Doing it with someone with the sperm mod is pretty much going to have them knock you up.
					weight *= 20;
				}

				return weight;
			};

			/** @type {FC.SlaveState[]} */
			let eligibleSlaves;
			if (V.policies.sexualOpenness === 1) {
				eligibleSlaves = getSlaves().filter(s => canImpreg(V.PC, s) && App.Utils.sexAllowed(V.PC, s) && isSlaveAvailable(s) && canAchieveErection(s) && s.devotion > 20 && raceIsAcceptable).asArray();
			} else {
				eligibleSlaves = getSlaves().filter(s => canImpreg(V.PC, s) && isSlaveAvailable(s) && s.toyHole === ToyHole.DICK).asArray();
			}
			const dadHash = eligibleSlaves.reduce((acc, cur, i) => Object.assign(acc, {[i]: score(cur)}), {});
			const chosenDadIndex = hashChoice(dadHash);
			if (chosenDadIndex) {
				tryKnockMeUp(PC, 100, 2, eligibleSlaves[chosenDadIndex]);
			}
		}
		if (canGetPregnant(PC) && !onBedRest(PC, true) && !isPCCareerInCategory("servant")) {
			// Sperm mod leavings around the penthouse. Gives servants more of a point too.
			let slobs = getSlaves().filter(s => isSlaveAvailable(s) && s.geneMods.aggressiveSperm === 1 && (s.fetish === Fetish.MINDBROKEN || s.energy > 95 || (s.devotion < -20 && s.trust > 20) || (s.intelligence + s.intelligenceImplant < -10)));
			if (slobs.size > (totalServantCapacity() / 5)) {
				tryKnockMeUp(PC, -50, 2, slobs.randomValue());
			}
		}
	}

	function autoImpregnation() {
		const pregConfirmed = tryKnockMeUp(PC, 100, 2, PC);
		if (PC.geneticQuirks.superfetation === 2 && PC.pregKnown === 1) {
			if ((V.geneticMappingUpgrade === 0 && PC.counter.birthsTotal === 0) || !pregConfirmed) {
				r.push(`尽管你已经怀孕，但无性繁殖改造仍让你频繁遭受自发性高潮的折磨。`);
			} else {
				r.push(`你的无性繁殖改造才不在乎你肚子里已经有了一个，而当它们迫使你再往里面添上 <span class="pregnant">又一个孩子、塞进你日益拥挤的子宫时，这一点就再清楚不过了。</span> 照这个速度，你余下的生育岁月都将在不断怀孕、充当繁殖母体中度过。`);
			}
		} else {
			r.push(`你的无性繁殖改造会让你在短时间内因持续高潮而扭动不止。`);
			if (pregConfirmed) {
				r.push(`You are only released once you've <span class="pregnant">thoroughly impregnated yourself.</span>`);
			}
		}
	}

	function pregnancySanityCheck() { // PREGNANCY TYPE SANITY CHECK (not for pregnancies started above)
		if (PC.preg <= 0) {
			if (PC.pregType !== 0) {
				WombFlush(PC);
			}
		} else if (PC.preg > 0 && PC.pregType === 0) {
			PC.pregType = setPregType(PC);
			WombImpregnate(PC, PC.pregType, PC.pregSource, 1);
		}
		if (PC.readyOva !== 0) {
			PC.readyOva = 0;
		}
	}
};
