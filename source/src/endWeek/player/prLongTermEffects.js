
/**
 * @param {FC.PlayerState} [PC=V.PC]
 * @returns {DocumentFragment}
 */
App.EndWeek.Player.longTermEffects = function(PC = V.PC) {
	/** @type {(string|HTMLElement|DocumentFragment)[]} */
	const r = [];

	const gigantomastiaMod = getMastiaMod(PC);
	const rearQuirk = PC.geneticQuirks.rearLipedema === 2 ? 2 : 0;
	const uterineHypersensitivityMod = PC.geneticQuirks.uterineHypersensitivity === 2 ? 2 : 1;

	asexualOvariesBurnout();
	piercingEffects();
	if (PC.lactation >= 2 || (PC.lactation > 0 && PC.lactationAdaptation >= 100)) {
		heavyLactationEffects();
	}
	implantEffects();
	hormoneBalance();
	if (PC.pubertyXX === 0 || PC.pubertyXY === 0) {
		puberty();
	}
	if (V.menstruation) {
		period();
	}
	r.push(App.EndWeek.Player.pregnancy());
	if (PC.bellyFluid >= 100) {
		r.push(App.EndWeek.Player.inflation());
	}
	bellySagging();
	r.push(App.EndWeek.Player.longTermPhysicalEffects());
	anaphrodisiacEffects(PC, PC.oldEnergy); // must come after all .energy gains!
	if (PC.preg > PC.pregData.normalBirth / 8) {
		mainLaborTriggers();
	}
	endWeekHealthDamage(PC); // contained in healthFunctions.js
	slaveDeath(); // We can't die just yet.
	if (!["bob cut", "buzzcut", "pixie cut", "shaved", "trimmed"].includes(PC.hStyle) && PC.bald !== 1 && PC.haircuts === 0) {
		hairGrowth();
	}

	return App.Events.makeNode(r);

	function asexualOvariesBurnout() {
		if (PC.ovaImplant === OvaryImplantType.ASEXUAL && isFertile(PC) && (PC.preg === 0 || (PC.preg >= 0 && PC.geneticQuirks.superfetation === 2))) {
			r.push(`卵巢改造带来的内部射精使你频繁达到高潮，令你在性方面始终得到满足。`);
			if (PC.energy >= 10) {
				r.push(`However, the constant self-gratification <span class="libido dec">leaves sex less satisfying.</span>`);
				PC.energy -= 10;
			}
			PC.need = 0;
		}
	}

	function piercingEffects() {
		if (PC.piercing.vagina.weight > 1) {
			if (PC.vagina > -1 && PC.labia < 2 && random(1, 100) > 90) {
				r.push(`悬挂在你阴唇上的重量 <span class="change positive">把你的阴唇稍微拉开了一点。</span>`);
				PC.labia += 1;
			}
		}
		if (PC.piercing.nipple.weight === 1) {
			if (PC.nipples === NippleShape.TINY) {
				if (random(1, 100) > 95) {
					r.push(`你的乳环让你的乳头一直半硬着，而且 <span class="change positive">最终它们就一直保持那样了。</span>`);
					PC.nipples = NippleShape.CUTE;
				}
			} else if (PC.nipples === NippleShape.PARTIAL) {
				if (random(1, 100) > 70) {
					r.push(`你的乳环让你的乳头一直半硬着，这 <span class="change positive">eventually protrudes them permanently.</span>`);
					if (random(1, 2) === 1) {
						r.push(`结果它们还挺可爱的。`);
						PC.nipples = NippleShape.CUTE;
					} else {
						r.push(`原来它们真的很蓬松。`);
						PC.nipples = NippleShape.PUFFY;
					}
				}
			} else if (PC.nipples === NippleShape.INVERTED) {
				if (random(1, 100) > 90) {
					r.push(`你的乳环让你的乳头时刻保持半硬状态，最终 <span class="change positive">eventually protrudes them permanently.</span>`);
					if (random(1, 2) === 1) {
						r.push(`结果它们还挺可爱的。`);
						PC.nipples = NippleShape.CUTE;
					} else {
						r.push(`原来它们真的很蓬松。`);
						PC.nipples = NippleShape.PUFFY;
					}
				}
			} else if (PC.nipples === NippleShape.FLAT) {
				if (random(1, 100) > 90) {
					r.push(`你的乳环不断拉扯着乳头，最终 <span class="change positive">防止那些丰满的乳头再次变平。</span>`);
					PC.nipples = NippleShape.HUGE;
				}
			}
		} else if (PC.piercing.nipple.weight === 2) {
			if (PC.nipples === NippleShape.TINY) {
				if (random(1, 100) > 80) {
					r.push(`你乳头上的穿孔又多又沉，以至于那重量 <span class="change positive">stretches and lengthens them.</span>`);
					PC.nipples = NippleShape.CUTE;
				}
			} else if (PC.nipples === NippleShape.PARTIAL) {
				if (random(1, 100) > 50) {
					r.push(`你乳头上的穿孔又多又沉，以至于那重量 <span class="change positive">permanently protrudes them.</span>`);
					if (random(1, 2) === 1) {
						r.push(`结果它们还挺可爱的。`);
						PC.nipples = NippleShape.CUTE;
					} else {
						r.push(`原来它们真的很蓬松。`);
						PC.nipples = NippleShape.PUFFY;
					}
				}
			} else if (PC.nipples === NippleShape.INVERTED) {
				if (random(1, 100) > 70) {
					r.push(`你乳头上的穿刺孔如此之多，以至于它们被保持 <span class="change positive">permanently protruded.</span>`);
					if (random(1, 2) === 1) {
						r.push(`结果发现，它们和挂在它们身上的金属一样粗大。`);
						PC.nipples = NippleShape.HUGE;
					} else {
						r.push(`原来它们真的很蓬松。`);
						PC.nipples = NippleShape.PUFFY;
					}
				}
			} else if (PC.nipples === NippleShape.FLAT) {
				if (random(1, 100) > 50) {
					r.push(`你乳头上的穿刺孔如此之多，以至于它们最终 <span class="change positive">stretch out into huge nubs.</span>`);
					PC.nipples = NippleShape.HUGE;
				}
			}
		}
	}

	function heavyLactationEffects() {
		if (PC.nipples !== NippleShape.HUGE && PC.nipples !== NippleShape.FUCKABLE) {
			if (PC.nipples === NippleShape.TINY) {
				if (random(1, 100) > 70) {
					r.push(`你细小的乳头跟不上你大量泌乳所要求的产量, <span class="change positive">stretching and engorging</span> 痛苦不堪，直到乳汁能够顺畅流出。`);
					PC.nipples = NippleShape.CUTE;
				}
			} else if (PC.nipples === NippleShape.CUTE) {
				if (random(1, 100) > 80) {
					r.push(`你的乳头因大量泌乳而持续肿胀，随着它们逐渐适应乳汁的流出, <span class="change positive">grow puffy</span> and engorged.`);
					PC.nipples = NippleShape.PUFFY;
				}
			} else if (PC.nipples === NippleShape.PARTIAL || PC.nipples === NippleShape.INVERTED) {
				if (random(1, 100) > 80) {
					r.push(`You lactate so much that your nipples never get a chance to retreat back to their inverted state. Lactation has <span class="change positive">permanently protruded them,</span> 使它们充血肿胀、浮肿鼓胀。`);
					PC.nipples = NippleShape.PUFFY;
				}
			} else if (PC.nipples === NippleShape.FLAT) {
				if (random(1, 100) > 50) {
					r.push(`You lactate so much that your nipples just can't stay flattened. Lactation has <span class="change positive">permanently engorged them,</span> leaving them positively massive.`);
					PC.nipples = NippleShape.HUGE;
				}
			} else {
				if (random(1, 100) > 90) {
					r.push(`泌乳已经 <span class="change positive">swollen your nipples</span> 涨到了荒谬的大小，赐予你一对配得上你这头母牛的、乳汁充盈的乳头。`);
					PC.nipples = NippleShape.HUGE;
				}
			}
		}
	}

	function implantEffects() {
		let implantsSwellBoobs = 0;
		const rapidCellGrowthMod = PC.geneMods.rapidCellGrowth ? 60 : 0;
		let effect;
		if (PC.boobsImplantType === SizingImplantType.STRING) {
			r.push(`植入式束带会吸收液体，你的也不例外; they're <span class="change positive">slightly larger</span> than last week.`);
			PC.boobsImplant += 50;
			PC.boobs += 50;
			effect = random(1, 10);
			if (PC.boobs > 50000) {
				r.push(`Your breasts just cannot handle them growing any larger, so some serum is drained from them.`);
				PC.boobs -= 100;
				PC.boobsImplant -= 100;
			} else if (PC.boobsImplant > 25000 && effect >= 2) {
				r.push(`Their growth <span class="health dec">is painful,</span> 因为它会极大地刺激你的乳房组织，以产生大量液体来持续使其膨胀。`);
				healthDamage(PC, 20);
			} else if (PC.boobsImplant > 15000 && effect >= 3) {
				r.push(`Their growth <span class="health dec">is a bit painful,</span> 因为它们刺激你乳房的组织，以产生继续肿胀所需的大量液体。`);
				healthDamage(PC, 10);
			} else if (PC.boobsImplant > 10000 && effect >= 4) {
				r.push(`Their growth <span class="health dec">is a bit painful,</span> 因为它们刺激你乳房的组织，以产生继续肿胀所需的大量液体。`);
				healthDamage(PC, 10);
			} else if (PC.boobsImplant > 8000 && effect >= 5) {
				r.push(`Their growth <span class="health dec">is a bit painful,</span> 因为它们刺激你乳房的組織，以產生腫脹所需的液體。`);
				healthDamage(PC, 10);
			} else if (PC.boobsImplant > 6000 && effect >= 6) {
				r.push(`Their growth <span class="health dec">is a bit painful,</span> 因为它们刺激你乳房的組織，以產生腫脹所需的液體。`);
				healthDamage(PC, 10);
			} else if (PC.boobsImplant > 4500 && effect >= 7) {
				r.push(`Their growth <span class="health dec">is a bit painful,</span> 因为它们刺激你乳房的組織，以產生腫脹所需的液體。`);
				healthDamage(PC, 10);
			} else if (PC.boobsImplant > 3000 && effect >= 8) {
				r.push(`Their growth <span class="health dec">is uncomfortable,</span> 因为它们刺激你乳房的組織，以產生腫脹所需的液體。`);
				healthDamage(PC, 7);
			} else if (PC.boobsImplant > 2000 && effect >= 9) {
				r.push(`Their growth <span class="health dec">is a bit uncomfortable,</span> 因为它们刺激你乳房的組織，以產生腫脹所需的液體。`);
				healthDamage(PC, 5);
			} else if (PC.boobsImplant > 1000 && effect > 9) {
				r.push(`Their growth <span class="health dec">is a bit uncomfortable,</span> 因为它们刺激你乳房的組織，以產生腫脹所需的液體。`);
				healthDamage(PC, 3);
			}
		}
		if (PC.boobsImplant >= PC.boobs + PC.boobsMilk && PC.boobsImplant > 0) {
			/* catch in case breast implants get larger than boobs */
			r.push(`Your breast tissue has naturally <span class="change positive">stretched and grown</span> 为了更好地适应你的植入物。`);
			PC.boobs = PC.boobsImplant + PC.boobsMilk + 10;
		} else if (PC.boobsImplant > 1000) {
			if (PC.boobs - PC.boobsImplant < 1000) {
				if (random(1, 100) > 60 - rapidCellGrowthMod) {
					implantsSwellBoobs = 1;
				}
			}
		} else if (PC.boobsImplant > 600) {
			if (PC.boobs - PC.boobsImplant < 500) {
				if (random(1, 100) > 60 - rapidCellGrowthMod) {
					implantsSwellBoobs = 1;
				}
			}
		} else if (PC.boobsImplant > 0) {
			if (PC.boobs - PC.boobsImplant < 300) {
				if (random(1, 100) > 60 - rapidCellGrowthMod) {
					implantsSwellBoobs = 1;
				}
			}
		}
		if (implantsSwellBoobs === 1) {
			if (PC.geneMods.rapidCellGrowth) {
				r.push(`Your genetically modified breast tissue <span class="change positive">stretches and grows</span> around your implants.`);
			} else {
				r.push(`Your breast tissue has naturally <span class="change positive">stretched and grown</span> 为了更好地适应你的植入物。`);
			}
			PC.boobs += 50;
		}
		if (PC.buttImplantType === "string") {
			r.push(`Your string implants absorb fluid <span class="change positive">slowly swelling your ass</span> week to week.`);
			PC.buttImplant += .25;
			PC.butt += .25;
			if (PC.butt + PC.buttImplant > 10 && PC.buttImplant > 1) {
				r.push(`Your body is unable to handle them at their current size, so some serum is drained from them.`);
				PC.butt -= 1;
				PC.buttImplant -= 1;
			}
			effect = random(1, 8);
			if (PC.buttImplant > 7 && effect >= 2) {
				r.push(`Their growth <span class="health dec">is painful,</span> 因为它们会强烈刺激你脸颊的组织，以产生继续肿胀所需的大量液体。`);
				healthDamage(PC, 20);
			} else if (PC.buttImplant > 6 && effect >= 2) {
				r.push(`Their growth <span class="health dec">is painful,</span> 因为它们会强烈刺激你脸颊的组织，以产生继续肿胀所需的大量液体。`);
				healthDamage(PC, 20);
			} else if (PC.buttImplant > 5 && effect >= 3) {
				r.push(`Their growth <span class="health dec">is a bit painful,</span> 因为它们刺激你脸颊的组织，以产生继续肿胀所需的大量液体。`);
				healthDamage(PC, 10);
			} else if (PC.buttImplant > 4 && effect >= 4) {
				r.push(`Their growth <span class="health dec">is a bit painful,</span> 因为它们刺激你脸颊的组织，以产生继续肿胀所需的大量液体。`);
				healthDamage(PC, 10);
			} else if (PC.buttImplant > 3 && effect >= 5) {
				r.push(`Their growth <span class="health dec">is uncomfortable,</span> 因为它们刺激你脸颊的组织，以产生使脸颊肿胀所需的液体。`);
				healthDamage(PC, 5);
			} else if (PC.buttImplant > 2 && effect >= 6) {
				r.push(`Their growth <span class="health dec">is uncomfortable,</span> 因为它们刺激你脸颊的组织，以产生使脸颊肿胀所需的液体。`);
				healthDamage(PC, 5);
			} else if (PC.buttImplant > 1 && effect >= 7) {
				r.push(`Their growth <span class="health dec">is a bit uncomfortable,</span> 因为它们刺激你脸颊的组织，以产生使脸颊肿胀所需的液体。`);
				healthDamage(PC, 3);
			} else if (PC.buttImplant > 0 && effect > 7) {
				r.push(`Their growth <span class="health dec">is a bit uncomfortable,</span> 因为它们刺激你脸颊的组织，以产生使脸颊肿胀所需的液体。`);
				healthDamage(PC, 3);
			}
		}
	}

	function hormoneBalance() {
		const selfManufactured = V.consumerDrugs;
		const hormonePower = selfManufactured ? V.hormoneUpgradePower : 1; // Prescribed ones are better to match their base price.
		if (PC.diet === PCDiet.FEMALE) {
			PC.hormoneBalance += 4;
		} else if (PC.diet === PCDiet.FUTA) {
			if (PC.hormoneBalance > 0) {
				PC.hormoneBalance -= 8;
			} else if (PC.hormoneBalance < 0) {
				PC.hormoneBalance += 8;
			}
		} else if (PC.diet === PCDiet.MALE) {
			PC.hormoneBalance -= 4;
		}
		if (PC.drugs === Drug.FERTILITY) {
			PC.hormoneBalance += 4;
		} else if (PC.drugs === Drug.HORMONEFEMALE) {
			PC.hormoneBalance += 20;
		} else if (PC.drugs === Drug.HORMONEMALE) {
			PC.hormoneBalance -= 20;
		} else if (PC.drugs === Drug.GROWTESTICLE) {
			PC.hormoneBalance -= 4;
		} else if (PC.drugs === Drug.STEROID) {
			PC.hormoneBalance -= 4;
		} else if (PC.drugs === Drug.SUPERFERTILITY) {
			PC.hormoneBalance += 8;
		} else if (PC.drugs === Drug.HYPERTESTICLE) {
			PC.hormoneBalance -= 12;
		}
		if (PC.hormones === 1) {
			PC.hormoneBalance += 4 + (hormonePower * 2);
		} else if (PC.hormones === -1) {
			PC.hormoneBalance -= 4 + (hormonePower * 2);
		}
		if (PC.drugs === Drug.HORMONEENHANCE) {
			if (PC.hormones === 1) {
				PC.hormoneBalance += 4 + (hormonePower * 2);
			} else if (PC.hormones === -1) {
				PC.hormoneBalance -= 4 + (hormonePower * 2);
			} else {
				PC.drugs = Drug.NONE;
				r.push(`You aren'服用激素，因此'确实没什么理由服用激素增强剂，对吧？`);
			}
		}
		/* NCS helps primary sexual maturity */
		if (PC.geneMods.NCS === 1) {
			if (PC.genes === GenderGenes.FEMALE && PC.hormoneBalance > 0 && PC.pubertyXX === 0) {
				PC.hormoneBalance = Math.clamp(PC.hormoneBalance * 1.5, -400, 400);
			} else if (PC.genes === GenderGenes.MALE && PC.hormoneBalance < 0 && PC.pubertyXY === 0) {
				PC.hormoneBalance = Math.clamp(PC.hormoneBalance * 1.5, -400, 400);
			} else if ((PC.ovaries === 1 || PC.mpreg === 1) && PC.pubertyXX === 0) {
				PC.hormoneBalance += 20;
			} else if (PC.balls > 0 && PC.pubertyXY === 0) {
				PC.hormoneBalance -= 20;
			} else if (PC.genes === GenderGenes.FEMALE) {
				PC.hormoneBalance += 5;
			} else if (PC.genes === GenderGenes.MALE) {
				PC.hormoneBalance -= 5;
			}
		}
		/* androgyny really wants to sit around 0 and will fight changes to do so */
		if (PC.geneticQuirks.androgyny === 2) {
			if (PC.hormoneBalance > 6) {
				PC.hormoneBalance -= 10;
			} else if (PC.hormoneBalance < -6) {
				PC.hormoneBalance += 10;
			}
		}
		if (PC.drugs !== Drug.HORMONEBLOCK) {
			r.push(App.EndWeek.Player.hormones(PC, selfManufactured, hormonePower));
		} else if (PC.drugs === Drug.HORMONEBLOCK) {
			r.push(`你正在服用的激素阻滞剂会抑制你的激素，无论天然的与否。`);
			if (PC.energy > 20) {
				r.push(`You sex drive is similarly <span class="stat drop">suppressed.</span>`);
				PC.energy--;
			}
			if (PC.hormoneBalance > 0) {
				PC.hormoneBalance -= 5;
			} else if (PC.hormoneBalance < 0) {
				PC.hormoneBalance += 5;
			}
		}

		if (PC.genes === GenderGenes.FEMALE) {
			if ((PC.ovaries === 1 || PC.mpreg === 1) && PC.pubertyXX > 0) {
				if (PC.balls > 0 && PC.ballType !== "sterile" && PC.pubertyXY > 0) {
					if (PC.hormoneBalance > 10) {
						PC.hormoneBalance -= Math.ceil((PC.hormoneBalance - 10) / 40);
					} else if (PC.hormoneBalance < 10) {
						PC.hormoneBalance += Math.ceil((10 - PC.hormoneBalance) / 40);
					}
				} else {
					if (PC.hormoneBalance > 50) {
						PC.hormoneBalance -= Math.ceil((PC.hormoneBalance - 50) / 40);
					} else if (PC.hormoneBalance < 50) {
						PC.hormoneBalance += Math.ceil((50 - PC.hormoneBalance) / 40);
					}
				}
			} else {
				if (PC.balls > 0 && PC.ballType !== "sterile" && PC.pubertyXY > 0) {
					if (PC.hormoneBalance > -30) {
						PC.hormoneBalance -= Math.ceil((PC.hormoneBalance + 30) / 40);
					} else if (PC.hormoneBalance < -30) {
						PC.hormoneBalance += Math.ceil((-30 - PC.hormoneBalance) / 40);
					}
				} else {
					if (PC.hormoneBalance > 10) {
						PC.hormoneBalance -= Math.ceil((PC.hormoneBalance - 10) / 40);
					} else if (PC.hormoneBalance < 10) {
						PC.hormoneBalance += Math.ceil((10 - PC.hormoneBalance) / 40);
					}
				}
			}
		} else if (PC.genes === GenderGenes.MALE) {
			if ((PC.ovaries === 1 || PC.mpreg === 1) && PC.pubertyXX > 0) {
				if (PC.balls > 0 && PC.ballType !== "sterile" && PC.pubertyXY > 0) {
					if (PC.hormoneBalance > -10) {
						PC.hormoneBalance -= Math.ceil((PC.hormoneBalance + 10) / 40);
					} else if (PC.hormoneBalance < -10) {
						PC.hormoneBalance += Math.ceil((-10 - PC.hormoneBalance) / 40);
					}
				} else {
					if (PC.hormoneBalance > 30) {
						PC.hormoneBalance -= Math.ceil((PC.hormoneBalance - 30) / 40);
					} else if (PC.hormoneBalance < 30) {
						PC.hormoneBalance += Math.ceil((30 - PC.hormoneBalance) / 40);
					}
				}
			} else {
				if (PC.balls > 0 && PC.ballType !== "sterile" && PC.pubertyXY > 0) {
					if (PC.hormoneBalance > -50) {
						PC.hormoneBalance -= Math.ceil((PC.hormoneBalance + 50) / 40);
					} else if (PC.hormoneBalance < -50) {
						PC.hormoneBalance += Math.ceil((-50 - PC.hormoneBalance) / 40);
					}
				} else {
					if (PC.hormoneBalance > -10) {
						PC.hormoneBalance -= Math.ceil((PC.hormoneBalance + 10) / 40);
					} else if (PC.hormoneBalance < -10) {
						PC.hormoneBalance += Math.ceil((-10 - PC.hormoneBalance) / 40);
					}
				}
			}
		}
		PC.hormoneBalance = Math.clamp(PC.hormoneBalance, -500, 500);
		if (PC.geneticQuirks.galactorrhea === 2 && random(1, 100) < PC.hormoneBalance && PC.lactation === 0) {
			PC.inappropriateLactation = 1;
		}
	}

	function puberty() {
		if (V.precociousPuberty === 1) {
			let earlyPubertyFlag = 0;
			let precocious = 0;
			if (PC.physicalAge < PC.pubertyAgeXX && (PC.ovaries === 1 || PC.mpreg === 1) && PC.pubertyXX === 0) { // Female type
				/* Just having NCS speeds precocious Puberty, but also hormonal puberty affects are
				* increased while secondary growth is suppressed
				*/
				if (PC.geneMods.NCS === 1) {
					precocious -= 0.8;
				}
				if (PC.diet === PCDiet.FEMALE || PC.diet === PCDiet.FUTA) {
					precocious -= 0.1;
				} else if (PC.diet === PCDiet.FERTILITY) {
					precocious -= 0.1;
				}
				if (PC.drugs === Drug.FERTILITY) {
					precocious -= 0.1;
				} else if (PC.drugs === Drug.HORMONEFEMALE) {
					precocious -= 1;
				} else if (PC.drugs === Drug.HORMONEMALE) {
					precocious += 1;
				} else if (PC.drugs === Drug.GROWTESTICLE) {
					precocious += 0.1;
				} else if (PC.drugs === Drug.STEROID) {
					precocious += 0.2;
				} else if (PC.drugs === Drug.SUPERFERTILITY) {
					precocious -= 0.5;
					if (PC.geneMods.NCS === 0) {
						r.push(`You feel an <span class="change positive">unusually warm sensation</span> 在你的下腹部和胸部。`);
						if (App.Medicine.fleshSize(PC, 'boobs') < 400 * gigantomastiaMod && random(1, 100) < 30) {
							r.push(`你的 <span class="change positive">breasts are budding.</span>`);
							PC.boobs += 50;
						}
						if (PC.hips < 2 && random(1, 100) < 10 * uterineHypersensitivityMod) {
							r.push(`奇怪的是, <span class="change positive">your hips have widened.</span>`);
							PC.hips += 1;
						}
						if (PC.butt < 4 && random(1, 100) < 10 + (5 * rearQuirk)) {
							r.push(`There's no mistaking that <span class="change positive">你的臀部变大了。</span>`);
							PC.butt += 1;
						}
					}
				} else if (PC.drugs === Drug.HYPERTESTICLE) {
					precocious += .5;
				}
				if (PC.hormones === 1) {
					precocious -= 0.1;
				} else if (PC.hormones === -1) {
					precocious += 0.2;
				}
				if (PC.drugs === Drug.HORMONEENHANCE) {
					if (PC.hormones === 1) {
						precocious -= 0.1;
					} else if (PC.hormones === -1) {
						precocious += 0.1;
					}
				} else if (PC.drugs === Drug.HORMONEBLOCK) {
					precocious += 1;
				}
				if (PC.geneticQuirks.neoteny >= 2) {
					precocious += 0.1;
				}
				if (PC.geneMods.NCS === 1) {
					precocious *= 2;
				}
				if (PC.geneticQuirks.progeria === 2) {
					precocious -= 10;
				}
				PC.pubertyAgeXX += precocious;
				if (PC.physicalAge < PC.pubertyAgeXX && PC.physicalAge > PC.pubertyAgeXX - 3 && PC.pubertyAgeXX < V.fertilityAge) {
					earlyPubertyFlag = 1;
				}
			}
			if (PC.physicalAge < PC.pubertyAgeXY && PC.balls >= 1 && PC.pubertyXY === 0) { // Male type
				precocious = 0;
				/* Just having NCS speeds precocious Puberty, but also hormonal puberty affects are increased while secondary growth is suppressed */
				if (PC.geneMods.NCS === 1) {
					precocious -= 0.8;
				}
				if (PC.diet === PCDiet.MALE || PC.diet === PCDiet.FUTA) {
					precocious -= 0.1;
				}
				if (PC.drugs === Drug.FERTILITY) {
					precocious += 0.2;
				} else if (PC.drugs === Drug.HORMONEFEMALE) {
					precocious += 1;
				} else if (PC.drugs === Drug.HORMONEMALE) {
					precocious -= 1;
				} else if (PC.drugs === Drug.GROWTESTICLE) {
					precocious -= 0.1;
				} else if (PC.drugs === Drug.STEROID) {
					precocious -= 0.2;
				} else if (PC.drugs === Drug.HYPERTESTICLE) {
					precocious -= 0.5;
					if (PC.geneMods.NCS === 0) {
						r.push(`You feel an <span class="change positive">unusual heat</span> in your groin. It feels good to touch.`);
						if (PC.dick.isBetween(0, 4) && random(1, 100) < 30) {
							r.push(`You penis has grown <span class="change positive">heavy, hot and oversensitive.</span>`);
							PC.dick += 1;
						}
						if (PC.balls < 4 && random(1, 100) < 30) {
							r.push(`Not only are your balls <span class="change positive">heavy and tingling,</span> 但你感觉它似乎有点渗漏。`);
							PC.balls += 1;
						}
					}
				} else if (PC.drugs === Drug.SUPERFERTILITY) {
					precocious -= 1;
				}
				if (PC.hormones === 1) {
					precocious += 0.2;
				} else if (PC.hormones === -1) {
					precocious -= 0.1;
				}
				if (PC.drugs === Drug.HORMONEENHANCE) {
					if (PC.hormones === 1) {
						precocious += 0.1;
					} else if (PC.hormones === -1) {
						precocious -= 0.1;
					}
				} else if (PC.drugs === Drug.HORMONEBLOCK) {
					precocious += 1;
				}
				if (PC.geneticQuirks.neoteny >= 2) {
					precocious += 0.1;
				}
				if (PC.geneMods.NCS === 1) {
					precocious *= 2;
				}
				if (PC.geneticQuirks.progeria === 2) {
					precocious -= 10;
				}
				PC.pubertyAgeXY += precocious;
				if (PC.physicalAge < PC.pubertyAgeXY && PC.physicalAge > PC.pubertyAgeXY - 3 && PC.pubertyAgeXY < V.potencyAge && earlyPubertyFlag !== 1) {
					earlyPubertyFlag = 1;
				}
			}
			if (earlyPubertyFlag === 1) {
				r.push(`It looks like you are <span class="puberty">beginning to go through puberty,</span> if a bit early.`);
			}
		}
		if (PC.ovaries === 1 || PC.mpreg === 1) {
			if (PC.pubertyXX === 0) {
				if (PC.physicalAge >= PC.pubertyAgeXX) {
					PC.pubertyXX = 1;
					if (PC.energy.isBetween(0, 41)) {
						PC.energy += 10;
					}
					if (V.menstruation === 0) {
						r.push(`在腹部持续疼痛了好几天之后，你迎来了第一次月经。`);
						if (PC.genes === GenderGenes.FEMALE) {
							r.push(`<span class="puberty">You're a woman now.</span>`);
						} else {
							r.push(`<span class="puberty">Your ladyparts have matured</span> 现在已完全恢复正常功能。`);
						}
					}
					if (PC.geneticQuirks.gigantomastia === 3 && random(1, 100) < PC.hormoneBalance) {
						PC.geneticQuirks.gigantomastia = 2;
					}
					if (PC.geneticQuirks.macromastia === 3 && random(1, 100) < PC.hormoneBalance) {
						PC.geneticQuirks.macromastia = 2;
					}
					if (PC.geneticQuirks.galactorrhea === 3) {
						PC.geneticQuirks.galactorrhea = 2;
						if (random(1, 100) < PC.hormoneBalance && PC.lactation === 0) {
							PC.inappropriateLactation = 1;
						}
					}
				} else if (PC.physicalAge >= PC.pubertyAgeXX - 1 && PC.hormoneBalance > 20 && PC.energy < 30) {
					r.push(`You feel a little <span class="libido inc">tingly</span> inside whenever you notice a man'的隆起，或瞥见一名奴隶's penis.`);
					PC.energy++;
				}
			}
		}
		if (PC.balls > 0 && PC.ballType !== "sterile") {
			if (PC.pubertyXY === 0) {
				if (PC.physicalAge >= PC.pubertyAgeXY) {
					PC.pubertyXY = 1;
					if (PC.energy.isBetween(0, 41)) {
						PC.energy += 20;
					}
					r.push(`你从美梦中醒来，却发现自己尿床了。`);
					if (S.Concubine && haremLength() >= 1) {
						r.push(`你咯咯笑着的床奴们百般抚慰地爱抚你，用她们最擅长的方式让你睡意朦胧的头脑明白刚才究竟发生了什么。`);
						if (PC.genes === GenderGenes.MALE) {
							r.push(`<span class="puberty">那天夜里，你成了一个男人。</span>`);
						} else {
							r.push(`<span class="puberty">现在你知道做一个男人是什么感觉了。</span>`);
						}
					} else {
						r.push(`你最近一直情欲旺盛，而这件事只会让这种感觉更加确定 ${(PC.genes === GenderGenes.MALE) ? "你正在成为男人" : "你的男性特征已经成熟"}. 幸运的是，你正过着能满足自己这些新需求的最理想生活。`);
					}

					if (PC.geneticQuirks.galactorrhea === 3) {
						PC.geneticQuirks.galactorrhea = 2;
						if (random(1, 100) < PC.hormoneBalance && PC.lactation === 0) {
							PC.inappropriateLactation = 1;
						}
					}
				} else if (PC.physicalAge >= PC.pubertyAgeXY - 1 && PC.hormoneBalance < -20 && PC.energy < 30) {
					r.push(`You feel certain <span class="libido inc">urges</span> 每当你注意到一对乳房，或瞥见奴隶暴露在外的阴部。`);
					PC.energy++;
				}
			}
		}
	}

	function period() {
		// TODO: progenitor mod causes periods to be heavy.
		if ((V.PC.ovaries === 1 && V.PC.vagina >= 0) || V.PC.mpreg === 1) {
			if (isMenstruating(V.PC)) {
				if (!fertKnown(V.PC) && V.PC.pubertyXX === 1) {
					r.push(`在腹部持续剧痛数天之后, <span class="period">you have your first period.</span>`);
					if (PC.genes === GenderGenes.FEMALE) {
						r.push(`<span class="puberty">You're a woman now.</span>`);
					} else {
						r.push(`<span class="puberty">Your ladyparts have matured</span> 现在已完全恢复正常功能。`);
					}
					PC.fertKnown = 1;
				} else {
					r.push(`<span class="period">You had your period;</span> 夫妻有几周时间可以无忧无虑地做爱。`);
				}
			} else if (fertKnown(V.PC) && PC.fertLate < 0) {
				if (PC.fertLate === -1) {
					r.push(`You missed your period; it's probably just late.`);
				} else {
					r.push(`Your period is ${Math.abs(PC.fertLate)} weeks late; you might be pregnant...`);
				}
			}
		}
	}

	function bellySagging() {
		if (PC.belly >= 1000000) {
			if (PC.bellySag < 50) {
				PC.bellySag += 1;
				if (PC.preg > 0) {
					PC.bellySagPreg += 1;
				}
			} else if (PC.preg > 0 && PC.bellySagPreg < 50) {
				PC.bellySagPreg += 1;
			}
			if (PC.geneMods.rapidCellGrowth === 1) {
				PC.bellySag += 3;
				if (PC.preg > 0) {
					PC.bellySagPreg += 3;
				}
			}
		} else if (PC.belly >= 750000) {
			if (PC.bellySag < 30) {
				PC.bellySag += 0.7;
				if (PC.preg > 0) {
					PC.bellySagPreg += 0.7;
				}
			} else if (PC.preg > 0 && PC.bellySagPreg < 30) {
				PC.bellySagPreg += 0.7;
			}
			if (PC.geneMods.rapidCellGrowth === 1) {
				PC.bellySag += 1;
				if (PC.preg > 0) {
					PC.bellySagPreg += 1;
				}
			}
		} else if (PC.belly >= 600000) {
			if (PC.bellySag < 20) {
				PC.bellySag += 0.5;
				if (PC.preg > 0) {
					PC.bellySagPreg += 0.5;
				}
			} else if (PC.preg > 0 && PC.bellySagPreg < 20) {
				PC.bellySagPreg += 0.5;
			}
			if (PC.geneMods.rapidCellGrowth === 1) {
				PC.bellySag += 1;
				if (PC.preg > 0) {
					PC.bellySagPreg += 1;
				}
			}
		} else if (PC.belly >= 450000) {
			if (PC.bellySag < 15) {
				PC.bellySag += 0.4;
				if (PC.preg > 0) {
					PC.bellySagPreg += 0.4;
				}
			} else if (PC.preg > 0 && PC.bellySagPreg < 15) {
				PC.bellySagPreg += 0.4;
			}
			if (PC.geneMods.rapidCellGrowth === 1) {
				PC.bellySag += 0.5;
				if (PC.preg > 0) {
					PC.bellySagPreg += 0.5;
				}
			}
		} else if (PC.belly >= 300000) {
			if (PC.bellySag < 10) {
				PC.bellySag += 0.3;
				if (PC.preg > 0) {
					PC.bellySagPreg += 0.3;
				}
			} else if (PC.preg > 0 && PC.bellySagPreg < 10) {
				PC.bellySagPreg += 0.3;
			}
			if (PC.geneMods.rapidCellGrowth === 1) {
				PC.bellySag += 0.5;
				if (PC.preg > 0) {
					PC.bellySagPreg += 0.5;
				}
			}
		} else if (PC.belly >= 100000) {
			if (PC.bellySag < 10) {
				PC.bellySag += 0.2;
				if (PC.preg > 0) {
					PC.bellySagPreg += 0.2;
				}
			} else if (PC.preg > 0 && PC.bellySagPreg < 10) {
				PC.bellySagPreg += 0.2;
			}
			if (PC.geneMods.rapidCellGrowth === 1) {
				PC.bellySag += 0.3;
				if (PC.preg > 0) {
					PC.bellySagPreg += 0.3;
				}
			}
		} else if (PC.bellyPreg >= 10000 || PC.bellyImplant >= 10000) {
			if (PC.bellySag < 5) {
				PC.bellySag += 0.1;
				if (PC.preg > 0) {
					PC.bellySagPreg += 0.1;
				}
			} else if (PC.preg > 0 && PC.bellySagPreg < 5) {
				PC.bellySagPreg += 0.1;
			}
			if (PC.geneMods.rapidCellGrowth === 1) {
				PC.bellySag += 0.2;
				if (PC.preg > 0) {
					PC.bellySagPreg += 0.2;
				}
			}
		}
		if (PC.bellySagPreg > PC.bellySag) {
			PC.bellySagPreg = PC.bellySag;
		}

		if (PC.bellySag > 0 && PC.belly < 1500 && PC.geneMods.rapidCellGrowth !== 1) {
			let bellySagReduction = 0;
			if (PC.muscles > 95) {
				if (random(1, 100) > 1) {
					r.push(`Your loose, yet still visible, abdominals <span class="change positive">都急于恢复身材</span> after being`);
					if (PC.bellySagPreg > 0) {
						r.push(`worked over by pregnancy`);
					} else {
						r.push(`stretched out`);
					}
					r.push(`for so long.`);
					bellySagReduction = 0.5;
				}
			} else if (PC.muscles >= 30) {
				if (random(1, 100) > 20) {
					r.push(`Your sagging muscular belly <span class="change positive">firms up</span> readily`);
					if (PC.bellySagPreg > 0) {
						r.push(`在被怀孕撑得变形之后。`);
					} else {
						r.push(`既然你不再通过过度膨胀不断把它撑大。`);
					}
					bellySagReduction = 0.4;
				}
			} else if (PC.muscles >= 5) {
				if (random(1, 100) > 40) {
					r.push(`Your sagging belly <span class="change positive">regains some of its tone</span>`);
					if (PC.bellySagPreg > 0) {
						r.push(`在被怀孕撑得变形之后。`);
					} else {
						r.push(`既然你不再通过过度膨胀不断把它撑大。`);
					}
					bellySagReduction = 0.3;
				}
			} else {
				if (random(1, 100) > 60) {
					r.push(`Your sagging belly <span class="change positive">tightens up a little</span>`);
					if (PC.bellySagPreg > 0) {
						r.push(`after your pregnancy.`);
					} else {
						r.push(`既然你不再通过过度膨胀不断把它撑大。`);
					}
					bellySagReduction = 0.2;
				}
			}
			PC.bellySag -= bellySagReduction;
			PC.bellySagPreg -= bellySagReduction;
			PC.bellySag = Math.max(0, PC.bellySag);
			PC.bellySagPreg = Math.max(0, PC.bellySagPreg);
		}
	}

	/**
	 * @param {FC.PlayerState} PC
	 * @param {number} oldEnergy
	 */
	function anaphrodisiacEffects(PC, oldEnergy) {
		const maxEnergyGain = Math.round((75 - oldEnergy) / 9.3);
		if (PC.aphrodisiacs === -1 && PC.energy - oldEnergy > maxEnergyGain) {
			r.push(`Anaphrodisiacs help <span class="libido dec">控制好你的性欲。</span>`);
			PC.energy = oldEnergy + maxEnergyGain;
		}
	}

	function mainLaborTriggers() {
		if (PC.pregControl !== GestationDrug.LABOR) {
			if (WombBirthReady(PC, PC.pregData.normalBirth * 1.075) > 0) {
				// check for really ready fetuses - 43 weeks - max, overdue
				startLabor(PC);
			} else if (WombBirthReady(PC, PC.pregData.normalBirth) > 0 && (random(1, 100) > 50)) {
				// check for really ready fetuses - 40 weeks - normal
				startLabor(PC);
			} else if (WombBirthReady(PC, PC.pregData.normalBirth / 1.1111) > 0 && (random(1, 100) > 90) && PC.geneMods.progenitor !== 1) {
				// check for really ready fetuses - 36 weeks minimum
				startLabor(PC);
			}
		}
		if (isInLabor(PC)) {
			if (PC.counter.birthsTotal > 0) {
				r.push(`<span class="red">一阵钝痛沿着你的腹部向下蔓延。</span> 你很快就会分娩了。`);
			} else {
				r.push(`You begin to experience <span class="red">odd cramps</span> in your lower body. Contractions, more than likely.`);
			}
		}
		/*
		if (V.dangerousPregnancy === 1 && !isInLabor(PC)) {
			let miscarriage = 0;
			if ((PC.pregAdaptation < 500) || (PC.preg > slave.pregData.normalBirth / 2 && PC.womb.find((ft) => ft.genetics.geneticQuirks.polyhydramnios === 2))) {
				let miscarriageChance = -10;
				miscarriageChance += ((PC.bellyPreg / 1000) - PC.pregAdaptation);
				// this could use to not be linear
				if (PC.inflation > 0) {
					miscarriageChance += 10;
				}
				if (PC.health.health < -20) {
					miscarriageChance -= (PC.health.health);
				} else if (PC.health.health > 80) {
					miscarriageChance -= (PC.health.health / 10);
				}
				if (PC.physicalAge > 60) {
					miscarriageChance += (PC.physicalAge - 60);
				}
				if (PC.weight < -50) {
					miscarriageChance -= PC.weight;
				}
				if (onBedRest(PC)) {
					miscarriageChance -= 300;
				}
				if (PC.bellyAccessory === "a support band") {
					miscarriageChance -= 30;
				}
				if (PC.pregControl === GestationDrug.LABOR) {
					miscarriageChance -= 10000;
				}
				if (PC.preg > PC.pregData.normalBirth / 2 && PC.womb.find((ft) => ft.genetics.geneticQuirks.polyhydramnios === 2)) {
					if (PC.bellyPreg > 50000) {
						miscarriageChance = 100;
					}
				}
				if (miscarriageChance > random(0, 100) && slave.geneMods.progenitor !== 1) {
					const chance = random(1, 100);
					if (PC.preg >= PC.pregData.normalBirth / 1.33) {
						startLabor(PC);
						miscarriage = 1;
					} else if (PC.preg > PC.pregData.normalBirth / 1.48) {
						PC.prematureBirth = 1;
						startLabor(PC);
						miscarriage = 1;
					} else if (PC.preg > PC.pregData.normalBirth / 1.6 && chance > 10) {
						PC.prematureBirth = 1;
						startLabor(PC);
						miscarriage = 1;
					} else if (PC.preg > PC.pregData.normalBirth / 1.73 && chance > 40) {
						PC.prematureBirth = 1;
						startLabor(PC);
						miscarriage = 1;
					} else if (PC.preg > PC.pregData.normalBirth / 1.81 && chance > 75) {
						PC.prematureBirth = 1;
						startLabor(PC);
						miscarriage = 1;
					} else {
						// this needs to move to birth
						r.push(`Your overwhelmed body has <span class="miscarriage">forced you to miscarry,</span> possibly saving your life.`);
						TerminatePregnancy(PC);
						actX(PC, "abortions");
						if (PC.abortionTat > -1) {
							PC.abortionTat++;
							r.push(`The temporary tattoo of a child has been replaced with your ${ordinalSuffix(PC.abortionTat)} crossed out infant.`);
							cashX(forceNeg(V.modCost), "slaveMod", PC);
						}
						miscarriage = 1;
					}
				}
			}
			if (V.seeExtreme === 1) {
				if (miscarriage !== 1 && PC.bellyPreg >= 100000 && PC.geneMods.rapidCellGrowth !== 1) {
					// If she can't relieve the pressure that way, will she hold?
					if (PC.bellyPreg >= 500000 || PC.wombImplant !== "restraint") {
						if ((PC.belly > (PC.pregAdaptation * 3200)) || PC.bellyPreg >= 500000) {
							let burstChance = -80;
							burstChance += ((PC.belly / 1000) - PC.pregAdaptation);
							// this could use to not be linear
							if (PC.health.health < -20) {
								burstChance -= (PC.health.health);
							} else if (PC.health.health > 80) {
								burstChance -= (PC.health.health / 10);
							}
							if (PC.weight < 0) {
								burstChance -= PC.weight;
							}
							burstChance -= PC.bellySag;
							burstChance -= PC.muscles;
							if (PC.bellyAccessory === "a support band") {
								burstChance -= 10;
							}
							if (onBedRest(PC)) {
								burstChance -= 250;
							}
							if (burstChance > random(0, 100)) {
								burst(PC);
							} else {
								r.push(`Constant <span class="health dec">`);
								if (PC.geneticQuirks.uterineHypersensitivity === 2) {
									r.push(`painful orgasms`);
								} else {
									r.push(`sharp pains`);
								}
								r.push(`</span> emanate from your womb; <span class="health dec">it is beginning to break!</span>`);
							}
						}
					}
				}
			}
		}
		*/
	}

	function slaveDeath() {
		/*
		let deathSeed;
		if (PC.health.health <= -90) {
			deathSeed = (PC.health.health - PC.physicalAge - (PC.chem * 2) - (PC.addict * 2));
			if (PC.weight < -50 || PC.weight > 95) {
				deathSeed -= 100;
			}
			if (PC.weight > 190) {
				deathSeed -= 100;
			}
			if (PC.aphrodisiacs > 0) {
				deathSeed -= (75 * PC.aphrodisiacs);
			}
			if (PC.inflationType === InflationLiquid.APHRO) {
				deathSeed -= (100 * PC.inflation);
			}
			if (PC.diet === PCDiet.MEDICINAL) {
				deathSeed += 200;
			}
			if (random(1, 1000) > (600 + deathSeed)) {
				planDeath(PC, "lowHealth");
			}
			if ((PC.aphrodisiacs > 0 || PC.inflationType === InflationLiquid.APHRO) && random(1, 1000) > (400 + deathSeed)) {
				planDeath(PC, "overdosed");
			}
		}
		if (V.seeAge === 1) {
			deathSeed = ((PC.health.health * 2) - (PC.physicalAge * 2) - (PC.chem * 4) - (PC.addict * 3));
			if (PC.physicalAge >= Math.max((70 + (PC.health.health / 5) - (PC.addict) - (PC.chem / 20)), 50) && random(1, 1000) > 800 + deathSeed) {
				planDeath(PC, "oldAge");
			}
		}
		*/
	}

	function hairGrowth() {
		if (PC.hLength < 200) {
			PC.hLength += 1;
		}
	}
};
