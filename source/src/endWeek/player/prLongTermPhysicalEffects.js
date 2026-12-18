// cSpell:ignore prLTPE

/**
 * @param {FC.PlayerState} [PC=V.PC]
 * @returns {DocumentFragment}
 */
App.EndWeek.Player.longTermPhysicalEffects = function(PC = V.PC) {
	/** @type {(string|HTMLElement|DocumentFragment)[]} */
	const r = [];

	const gigantomastiaMod = getMastiaMod(PC);
	const boobSize = App.Medicine.fleshSize(PC, 'boobs');
	const buttSize = App.Medicine.fleshSize(PC, 'butt');
	const faceValue = PC.face - PC.faceImplant;
	const averageDicking = getSlaves().filter(s => canAchieveErection(s) && isSlaveAvailable(s) && ((V.policies.sexualOpenness === 1 && s.devotion > 20 && App.Utils.sexAllowed(V.PC, s)) || s.toyHole === ToyHole.DICK));
	const isNull = PC.dick === 0 && PC.vagina === -1;

	teeth();
	if (V.weightAffectsAssets !== 0) {
		weightAffectsAssets();
	}
	if (PC.anus > 0 || PC.vagina > 2) {
		holeRelaxation();
	}
	malenessAdjustments();
	if ((PC.balls === 0 || PC.ballType === "sterile") && PC.ovaries === 0 && PC.mpreg === 0) {
		noHormoneProduction();
	}
	if (isNull) {
		nullSexualFrustration();
	}
	sexualSatisfaction();
	ageEffects();
	if (PC.geneMods.NCS === 1) {
		NCSEffects();
	}
	geneticQuirkEffects();
	lactationEffects();
	boobsEffects(); // Moved up from middle of the mobility and oversized asset set of text.
	bellyEffects(); // Moved up from middle of the mobility and oversized asset set of text.

	return App.Events.makeNode(r);

	function teeth() {
		if (PC.teeth === "straightening braces") {
			r.push(`你的牙齿矫正器很烦人，但完美的笑容在生意场上大有帮助。`);
			if (random(1, 10) === 1) {
				r.push(`你的牙套<span class="improvement">终于把你的牙齿矫正整齐了</span>。现在可以安全地取下，或者如果你喜欢那种感觉，也可以留着。`);
				PC.teeth = "cosmetic braces";
			}
		} else if (PC.teeth === "baby") {
			if (V.seeAge === 1 && PC.physicalAge >= 6 && random(0, (PC.birthWeek * 2))) {
				PC.teeth = "mixed";
				r.push(`你松动的牙齿掉了。你正踏上通往成年的道路。`);
			}
		} else if (PC.teeth === "mixed") {
			if (V.seeAge === 1 && PC.physicalAge >= 12 && random(0, (PC.birthWeek * 2))) {
				r.push(`你的最后一颗乳牙本周掉了。`);
				if (PC.race === "catgirl") {
					PC.teeth = "fangs";
					r.push(`你现在有了一副漂亮但锋利得令人生畏的猫科獠牙。`);
				} else {
					const crookedTeethGen = ((faceValue + 100) / 10);
					if (random(0, crookedTeethGen) < 5) {
						r.push(`Unfortunately,`);
						if (random(0, 5) < 1) {
							PC.teeth = "gapped";
							r.push(`他们在你的门牙之间留下了一个大大的 <span class="noteworthy"> 缝隙 </span>，`);
						} else {
							PC.teeth = "crooked";
							r.push(`你的牙齿长得<span class="noteworthy">歪斜</span>，而且`);
						}
						r.push(`需要牙套矫正。`);
					} else {
						r.push(`<span class="noteworthy">可爱的笑容</span>在洽谈生意时会是极大的助力。`);
						PC.teeth = "normal";
					}
				}
			}
		}
	}

	function weightAffectsAssets() {
		if (PC.weight <= 10) {
			if (PC.diet !== PCDiet.FATTEN) {
				const rearQuirk = PC.geneticQuirks.rearLipedema === 2 ? 2 : 0;
				let normBreasts;
				let normButt;
				let adj1;
				let adj2;
				let adj3;
				if (PC.hormoneBalance > 30 && PC.geneMods.NCS !== 1) { // 'Expected' breast size based on weight for feminine-bodied slaves
					normBreasts = Math.trunc(((PC.natural.boobs / 5) + (PC.weight + 100) * 5 + 2 * PC.lactationAdaptation) * (0.85 + PC.hormoneBalance / 400) * gigantomastiaMod); // (PC.natural.boobs / 5 replaced 100, consider rebalacing?)
					normButt = ((PC.weight + 100) * .025 * ( 0.9 + PC.hormoneBalance / 600) * ( rearQuirk / 2 + 1));
				} else { // For masculine-and childish-bodied slaves
					normBreasts = ((PC.weight + 100) * 2 + PC.lactationAdaptation) * gigantomastiaMod;
					normButt = ((PC.weight + 100) * .0125 * (rearQuirk / 2 + 1));
				}
				if (PC.weight < -95) {
					adj1 = "desperately underweight";
					adj2 = "plush";
					adj3 = "healthy";
				} else if (PC.weight <= -30) {
					adj1 = "underweight";
					adj2 = "big";
					adj3 = "plush";
				} else if (PC.weight < -10) {
					adj1 = "skinny";
					adj2 = "huge";
					adj3 = "big";
				} else {
					adj1 = "thin";
					adj2 = "monstrous";
					adj3 = "huge";
				}
				if (boobSize > (4 * normBreasts + 400) && gigantomastiaMod < 3) {
					r.push(`你的 ${adj1} 身体 <span class="change negative"> 正在燃烧你 ${adj2} 乳房上的脂肪。</span>`);
					PC.boobs -= 50 / Math.floor(gigantomastiaMod);
				} else if (buttSize > (3 * normButt + 3) && rearQuirk !== 2) {
					r.push(`你的${adj1}身体<span class="change negative">燃烧掉你${adj2}臀部的脂肪。</span>`);
					PC.butt -= 0.4;
				} else if (boobSize > (3 * normBreasts + 200) && gigantomastiaMod < 3) {
					r.push(`你的 ${adj1} 身体 <span class="change negative"> 燃烧掉你 ${adj3} 乳房上的一些脂肪。</span>`);
					PC.boobs -= 25;
				} else if (buttSize > (2 * normButt + 2) && rearQuirk !== 2) {
					r.push(`你${adj1}的身体<span class="change negative">减掉了${adj3}臀部的一些脂肪。</span>`);
					PC.butt -= 0.2;
				}
			}
		}
	}

	function holeRelaxation() {
		let averageDickSize = 0;
		if (averageDicking.size > 0) {
			averageDicking.forEach(s => averageDickSize += s.dick);
			averageDickSize = averageDickSize / averageDicking.size;
		}
		if (PC.geneMods.rapidCellGrowth !== 1) {
			if (PC.vagina >= 3 && (averageDickSize < 4 || getPCPreferredHole() !== "vagina")) {
				if (averageDicking.size > 0) {
					r.push(`暂时不碰大屌`);
				} else {
					r.push(`A bit of rest`);
				}
				r.push(`让<span class="improvement">你的松弛阴道恢复一点。</span>`);
				PC.vagina -= 1;
			} else if (PC.anus >= 3 && (averageDickSize < 4 || getPCPreferredHole() !== "anus")) {
				if (averageDicking.size > 0) {
					r.push(`让后庭歇一歇，不再被大鸡巴插入`);
				} else {
					r.push(`A bit of rest`);
				}
				r.push(`让<span class="improvement">你的巨大肛门恢复一点。</span>`);
				PC.anus -= 1;
			}
		}
		if (PC.anus >= PC.analArea) {
			if (random(1, 100) > (80 - (20 * (PC.anus - PC.analArea)))) {
				PC.analArea += 1;
				r.push(`你的肛门区域已经逐渐适应了被`);
				if (PC.analArea > 3) {
					r.push(`永久性地张着，而你肛门周围起皱的皮肤现在从尾骨一直延伸到`);
					if (PC.vagina > -1) {
						r.push(`阴道底部。`);
					} else {
						r.push(`base of your dick.`);
					}
				} else if (PC.analArea > 2) {
					r.push(`非常松弛，你肛门周围起皱的皮肤现在覆盖了臀部之间更多的空间。`);
				} else if (PC.analArea > 1) {
					r.push(`被使用过，现在看起来相当淫秽。`);
				} else {
					r.push(`被插入，说得委婉些，开始显得有些淫荡。`);
				}
			}
		}
	}

	function malenessAdjustments() {
		if (PC.dick > 0) {
			if (PC.foreskin > 0) {
				if (PC.foreskin - PC.dick < -1) {
					if (canAchieveErection(PC)) {
						r.push(`你的阴茎太粗，以至于包皮无法覆盖，使得你的勃起非常不舒服，以至于 <span class="libido dec"> 你对性爱的渴望被 </span> 因为不愿承受这种不适而减少。`);
						PC.energy -= 2;
						if (random(1, 300) < PC.energy || PC.geneMods.rapidCellGrowth === 1) {
							r.push(`但你咬牙撑了过去，稳稳地<span class="change positive">拉伸你的包皮</span>，直到它贴合得恰到好处，而不再像套索一样勒着你的阴茎。`);
							PC.foreskin += 1;
						}
					}
				} else if (PC.foreskin - PC.dick < 0) {
					if (canAchieveErection(PC)) {
						r.push(`你的龟头略微太大，以至于包皮无法完全覆盖，使得勃起变得不舒服；你的<span class="libido dec">兴奋感略微受到不愿承受这种不适的阻碍。</span>`);
						PC.energy -= 1;
						if (random(1, 500) < PC.energy || PC.geneMods.rapidCellGrowth === 1) {
							r.push(`但你咬牙坚持下来，不断<span class="change positive">拉伸你的包皮</span>，直到它像本该那样紧贴你的阴茎。`);
							PC.foreskin += 1;
						}
					}
				} else if (PC.foreskin - PC.dick > 1 && PC.geneMods.rapidCellGrowth !== 1) {
					if (canAchieveErection(PC)) {
						if (random(30, 110) > PC.energy) {
							r.push(`你的阴茎太小了，即使勃起时，松弛的包皮也很少回缩。尽管你经常勃起，<span class="change negative">你的包皮却萎缩了。</span>`);
							PC.foreskin -= 1;
						}
					} else {
						if (random(40, 120) > PC.energy) {
							r.push(`<span class="change negative">你的包皮萎缩了，</span>这并不令人意外，因为你的阴茎已经缩小了，你无法勃起。`);
							PC.foreskin -= 1;
						}
					}
				}
			}
			if (PC.clit > 0) {
				r.push(`由于你阴蒂的位置被阴茎取代，你 <span class="change negative">真的不能再称自己有阴蒂了。</span>`);
				PC.clit = 0;
			}
		}
		// balls but no dick
		if (PC.balls > 0) {
			if (PC.scrotum > 0) {
				const extraScrotum = PC.scrotum - PC.balls;
				if (extraScrotum < -1) {
					r.push(`你的蛋蛋对阴囊来说太大了，是持续不适的来源。你的<span class="libido dec">性欲降低了</span>，因为抽插让你的下体疼痛难忍。`);
					PC.energy -= 2;
					if (random(0, 2) === 0 || PC.geneMods.rapidCellGrowth === 1) {
						r.push(`你的阴囊<span class="change positive">自然地拉伸</span>，因为你的睾丸迫使它接受其尺寸。`);
						PC.scrotum += 1;
					}
				} else if (extraScrotum < 0 && PC.balls > 5) {
					if (random(0, 4) === 0 || PC.geneMods.rapidCellGrowth === 1) {
						r.push(`你沉重的睾丸把阴囊向下拽，而阴囊<span class="change positive">在它们的重量下自然地拉伸开</span>。`);
						PC.scrotum += 1;
					}
				} else if (extraScrotum === -1) {
					if (random(0, 5) === 0 || PC.geneMods.rapidCellGrowth === 1) {
						r.push(`你的阴囊<span class="change positive">自然伸展</span>，以适应你新近变大的睾丸。`);
						PC.scrotum += 1;
					}
				} else if (extraScrotum > 1 && PC.geneMods.rapidCellGrowth !== 1) {
					if (PC.hormoneBalance >= 100) {
						if (random(0, 2) === 0) {
							r.push(`<span class="change negative">你的阴囊萎缩了，</span>这并不奇怪，因为你在服用女性激素，你的睾丸已经变得那么小。`);
							PC.scrotum -= 1;
						}
					}
				}
			} else {
				if (PC.balls > 2 && PC.diet !== PCDiet.CUM) {
					r.push(`你的睾丸位于腹腔内，虽然它们在那里仍能发挥作用，但那并不是它们本该待的位置。常规扫描显示<span class="change negative">它们已经萎缩，</span>`);
					if (PC.balls > 3) {
						r.push(`而且可能还会继续下去，直到它们稳定在低于平均的尺寸。`);
					} else {
						r.push(`但不太可能再变小了。`);
					}
					PC.balls -= 1;
				}
			}
		}
	}

	function noHormoneProduction() {
		if (PC.energy > 5) {
			if (PC.energy <= 95) {
				r.push(`由于你缺乏产生天然性激素的手段，<span class="change negative">你的性欲会相应受损</span>。`);
				PC.energy -= 1;
			} else {
				r.push(`你是个如此严重的色情狂，以至于天然性激素的缺乏并不怎么困扰你。`);
			}
		}
	}

	function nullSexualFrustration() {
		let frustration = 0;
		if (PC.energy > 20) {
			r.push(`你`);
			if (averageDicking.size > 0 && PC.anus > 0) {
				if (PC.prostate !== 0) {
					r.push(`lack`);
					if (V.seeDicks > 0) {
						r.push(`a dick or`);
					}
					r.push(`一个阴蒂，但你确实有一个前列腺和${averageDicking.size > 1 ? "slaves" : "a slave"}可以用来刺激它，至少给你提供了一个性出口。`);
					frustration = 1;
				} else {
					r.push(`have no`);
					if (V.seeDicks > 0) {
						r.push(`阴茎、阴道或前列腺`);
					} else {
						r.push(`pussy`);
					}
					r.push(`而且没有容易脱身的办法。`);
					frustration = 2;
				}
			} else {
				r.push(`have no`);
				if (V.seeDicks > 0) {
					r.push(`dick, no`);
				}
				r.push(`阴道来看，你似乎并不想把东西插进肛门，这让你很难找到释放的方式。`);
				frustration = 2;
			}
		}
		if (frustration > 0) {
			r.push(`这会<span class="change negative">影响你的性欲</span>，而且真的很烦人。`);
			PC.energy -= frustration * 3;
		}
	}

	function sexualSatisfaction() {
		const sexPartners = getSlaves().filter(s => App.Utils.sexAllowed(V.PC, s) && isSlaveAvailable(s) && s.assignment !== Job.FUCKTOY).asArray().shuffle();
		const wives = sexPartners.filter(s => s.relationship === -3);
		if (V.debugMode) {
			r.push(`Need: ${PC.need}.`);
			r.push(`需要移除：${PC.deferredNeed}。`);
		}
		// Fuck wives every week
		wives.forEach(s => {
			if (averageDicking.has(s.ID)) {
				if (getPCPreferredHole() === "vagina" && PC.vagina > 0) {
					seX(PC, "vaginal", s, "penetrative");
					PC.need -= 3;
				} else if (PC.anus > 0) {
					seX(PC, "anal", s, "penetrative");
					if (PC.prostate > 0) {
						PC.need -= 2;
					}
				} else {
					seX(PC, "oral", s, "penetrative");
				}
			} else if (!isNull) {
				SimpleSexAct.Player(s, 2);
				PC.need -= 2;
			}
		});
		// apply slave report need changes
		PC.need += PC.deferredNeed;
		// Still horny? Fuck your chattel. Or just masturbate.
		if (isPlayerFrigid()) {
			if (!isNull && PC.need > 0) {
				if (PC.belly >= 15000) {
					r.push(`尽管你很想`);
					if (canAchieveErection(PC)) {
						r.push(`jerk off,`);
					} else if (PC.vagina > 0) {
						r.push(`use your dildo,`);
					} else if (PC.clit >= 3) {
						r.push(`jerk your clit,`);
					} else if (PC.dick > 0) {
						r.push(`玩弄你的鸡巴，`);
					} else {
						r.push(`finger yourself,`);
					}
					r.push(`你根本没法舒服地绕过自己鼓胀的腰腹做到这一点。`);
					if (canMove(PC)) {
						r.push(`至少你仍然可以调整姿势，通过其他方式获得缓解，比如`);
						if (canAchieveErection(PC) || PC.clit >= 3) {
							r.push(`humping`);
						} else {
							r.push(`grinding against`);
						}
						r.push(`a pillow.`);
						PC.need -= 10;
					} else {
						r.push(`更糟的是，你太重了，无法调整姿势以通过其他方式取悦自己。`);
					}
				} else {
					r.push(`你`);
					if (canAchieveErection(PC)) {
						r.push(`jerk off`);
					} else if (PC.vagina > 0) {
						r.push(`骑上你最爱的玩具`);
					} else if (PC.clit >= 3) {
						r.push(`jerk your clit`);
					} else if (PC.dick > 0) {
						r.push(`play with your dick`);
					} else {
						r.push(`finger yourself`);
					}
					r.push(`当你感到有自慰的欲望，并成功找到一个私密的时刻来这么做时。`);
					PC.need -= 14;
				}
			}
		} else {
			let partner = sexPartners.pop();
			while (PC.need > 0 && partner) {
				if (averageDicking.has(partner.ID)) {
					if (getPCPreferredHole() === "vagina" && PC.vagina > 0) {
						seX(PC, "vaginal", partner, "penetrative");
						PC.need -= 2;
					} else if (PC.anus > 0) {
						seX(PC, "anal", partner, "penetrative");
						if (PC.prostate > 0) {
							PC.need--;
						}
					} else {
						seX(PC, "oral", partner, "penetrative");
					}
				} else if (!isNull) {
					SimpleSexAct.Player(partner);
					PC.need--;
				}
				partner = sexPartners.pop();
			}
		}
		// Needs more holes to fuck, or more dedicated fucktoys.
		const fuckpitSlaves = getSlaves().filter(s => s.assignment === Job.MASTERSUITE || s.assignment === Job.CONCUBINE || (s.assignment === Job.FUCKTOY && (canWalk(s) || (canMove(s) && s.rules.mobility === "permissive"))) && s.rules.release.master !== 0);
		if (V.masterSuiteUpgradeLuxury === 2 && fuckpitSlaves.size > 1 && !isPlayerFrigid()) {
			let fuckpitSex = Math.ceil(V.PC.energy / 2);
			r.push(`每当你想释放性欲并有时间溜走时，你都会回到${V.masterSuiteName}，滑入那个性交坑的 orgy 中来满足你的欲望。`);
			while (fuckpitSex > 0) {
				SimpleSexAct.Player(fuckpitSlaves.randomValue());
				fuckpitSex--;
			}
			PC.need = 0;
			PC.lusty = 0;
		} else if (PC.need > 0) {
			if (PC.need > PC.energy / 2) {
				const decay = 1 + Math.trunc(PC.need / 20);
				r.push(`你无论如何也无法高潮到满足你的`);
				if (PC.aphrodisiacs > 0 || PC.inflationType === InflationLiquid.APHRO) {
					r.push(`催情剂激发的性欲需求，以及持续不断、令人分心的挫败感`);
					if (PC.balls > 0) {
						r.push(`让你<span class="health dec">因欲火未消而胀痛不已。</span>`);
					} else {
						r.push(`<span class="health dec">对你的身体造成相当大的压力。</span>`);
					}
					healthDamage(PC, decay);
				} else if (PC.need > PC.energy && PC.energy >= 70) {
					r.push(`强大性欲的要求，以及不断分散注意力的挫败感`);
					if (PC.balls > 0) {
						r.push(`让你<span class="health dec">因欲火未消而胀痛不已。</span>`);
					} else {
						r.push(`<span class="health dec">对你的身体造成相当大的压力。</span>`);
					}
					r.push(`由于无法获得所需的释放，你的<span class="libido dec">失控性欲受到了损害。</span>`);
					healthDamage(PC, decay);
					PC.energy -= decay;
				} else {
					r.push(`${PC.energy > 40 ? "healthy " : ""} 性欲的需求，以及 <span class="libido dec"> 持续不断、令人分心的挫败感，正在消磨你的性欲。</span>`);
					PC.energy -= decay;
				}
				PC.lusty++;
			} else if (PC.need > PC.energy / 4) {
				r.push(`你达到的高潮足以满足你的`);
				if (PC.aphrodisiacs > 0 || PC.inflationType === InflationLiquid.APHRO) {
					r.push(`aphrodisiac fueled`);
				}
				r.push(`性欲的要求，但不足以完全满足它。你忍不住感到比本该有的更动情一些。`);
				PC.lusty = 0;
			} else {
				r.push(`你发泄得足够多，满足了性欲，但仍发现自己渴望一点甜点。`);
				PC.lusty = 0;
			}
		} else if (PC.energy > 20) {
			r.push(`你的性欲被你的奴隶完全满足了。`);
			PC.lusty = 0;
		} else {
			PC.lusty = 0;
		}
		if (PC.lusty === 0) {
			if (PC.energy > 20 && PC.energy < 70 && PC.diet !== PCDiet.WEANING) {
				r.push(`拱顶都市充满情欲的气氛感染了你，<span class="libido inc">不断增强你的性欲。</span>`);
				PC.energy++;
			}
		}
		if (PC.oldEnergy <= 95 && PC.energy > 95) {
			r.push(`通常快速的性交有助于缓解紧张，但你仍然`);
			if (canAchieveErection(PC)) {
				r.push(`硬了起来，又跃跃欲试；`);
			} else if (PC.dick > 0) {
				r.push(`充血肿胀，前液四处渗漏；`);
			} else {
				r.push(`燥热、烦扰，浑身湿透；`);
			}
			r.push(`你已经陷入了<span class="change negative">慕男狂！</span>`);
		}
		if (PC.pubertyXX === 1 && PC.vagina !== -1) {
			if (PC.energy > 60 && PC.vaginaLube === 0 && (V.policies.sexualOpenness === 1 || averageDicking.size > 0) && random(1, 100) > 95) {
				r.push(`在你充满激情的生活中，你原本干燥的阴道<span class="change positive">开始湿润起来。</span>`);
				PC.vaginaLube++;
			} else if (PC.energy <= 20 && PC.vaginaLube > 0 && V.policies.sexualOpenness === 0 && averageDicking.size === 0 && random(1, 100) <= 5) {
				r.push(`由于你没有得到任何性满足，也没有兴趣这样做，你自然湿润的阴道<span class="change negative">减少了分泌物的产生。</span>`);
				PC.vaginaLube--;
			}
		}
		PC.energy = Math.clamp(PC.energy, 0, 100);
	}

	function ageEffects() {
		if (PC.geneMods.immortality !== 1) {
			if (PC.physicalAge >= 45) {
				if (PC.physicalAge >= 70) {
					if (PC.health.condition >= -90) {
						if (PC.diet !== PCDiet.MEDICINAL) {
							if (PC.diet !== PCDiet.HEALTHY || !canEatFood(PC) || PC.chem > 0) {
								if (PC.physicalAge - 30 > random(1, 100)) {
									r.push(`你的高龄伴随着越来越多的健康并发症。<span class="health dec">对你来说，这不是个好的一周。</span>`);
									healthDamage(PC, 10);
								}
							}
						}
					}
				} else {
					if (PC.health.condition > 20) {
						if (PC.diet !== PCDiet.MEDICINAL) {
							if (PC.diet !== PCDiet.HEALTHY || !canEatFood(PC) || PC.chem > 0) {
								if (PC.physicalAge - 30 > random(1, 100)) {
									r.push(`对你来说这是艰难的一周。看来你的<span class="health dec">年龄</span>正在追上你。`);
									healthDamage(PC, 10);
								}
							}
						}
					}
				}
				if (PC.geneticQuirks.neoteny !== 2) {
					if (PC.health.condition < random(1, 100) || PC.chem > 0) {
						if (PC.physicalAge - 30 > random(1, 100)) {
							r.push(`你的脸看起来比上周<span class="change negative">稍微老了一点</span>。压力开始对你造成影响。`);
							PC.face -= 2;
						}
					}
				}
			}
			if (V.seeAge === 1) {
				if (PC.visualAge > 15 && PC.physicalAge > 15 && PC.geneticQuirks.neoteny !== 2) {
					if (PC.health.condition < random(-50, 0) || PC.chem > 0 || PC.health.tired > 90) {
						if (PC.ageAdjust === -40) {
							r.push(`最近生活对你颇为艰难，让你<span class="change negative">看起来比实际年龄老了一些</span>。`);
							PC.visualAge++;
							PC.ageAdjust = 0;
						} else if (random(1, 100) > 40) {
							PC.ageAdjust--;
						}
					}
				}
			}
		} else {
			if (PC.physicalAge > 26 || PC.visualAge > 26) {
				r.push(`永生治疗的一个副作用是持续逆转衰老；<span class="change positive">你看起来比上周年轻了一点</span>。`);
			}
			if (PC.physicalAge > 26) {
				PC.physicalAge--;
			}
			if (PC.visualAge > 26) {
				PC.visualAge--;
			}
		}
		if (PC.geneticQuirks.progeria === 2 && PC.birthWeek > 2) {
			if (((PC.birthWeek - 2) % 5) === 0) { // progeria should increase age on every fifth week but not zeroth week as the birthday age up has already handled that.
				if (V.geneticMappingUpgrade > 0 || (PC.physicalAge >= PC.actualAge + 5)) {
					r.push(`你看着自己的身体因早衰症迅速衰败。<span class="change negative">死亡不会等你太久。</span>`);
				} else {
					r.push(`你这周似乎比上周<span class="change negative">年长了一点</span>，而且不是你预料的那种；你似乎是在按年变老，而不是按周。`);
				}
				PC.physicalAge++;
				PC.visualAge++;
				if (PC.ovaryAge >= 0) { // immortal ovaries counteract progeria's effect on ovaryAge
					PC.ovaryAge += 5; // Since we are using .physicalAge, we need to manipulate things to prevent the possibility of pregnancy.
				}
			}
		}
	}

	function NCSEffects() {
		// NCS youthening and shrinkage of giant organs and regular shrinking for regular organs happening when not youthening
		let countNCS = 0;
		let youthening = 0;
		const youtheningLevel = Math.round(Math.clamp(((PC.physicalAge - 8) / 4) + .25, 0, 10));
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
		PC.NCSyouthening++;
		if (PC.visualAge > 8 && PC.NCSyouthening >= (11 - youtheningLevel)) {
			// NCS: youthening fires!
			if (V.seeAge === 1) {
				r.push(`The accumulated effects of your <span class="ncs">NCS</span> grant you a <span class="change positive">slightly more youthful appearance.</span>`);
			}
			PC.visualAge--;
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
		const nonsurgicalHeight = PC.height - 10 * PC.heightImplant;
		const heightDelta = PC.height - PC.natural.height;
		let shrinkage;
		if ((nonsurgicalHeight > 176) || (heightDelta > 5) || ((PC.NCSyouthening >= 6) && ((nonsurgicalHeight > 126) || (heightDelta > 0)) && (random(1, 100) < 30))) {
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
			r.push(`你的 <span class="ncs">NCS</span> gradually <span class="ncs">降低你的身高，让你稍微矮一些。</span>`);
			PC.height -= shrinkage;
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
			r.push(`你的 <span class="ncs">NCS</span> <span class="change negative"> 减小了你胸部的尺寸。</span>`);
			PC.boobs -= Math.round(boobSize * .11);
			countNCS++;
		} else if ((boobSize <= 5000) && (![NippleShape.CUTE, NippleShape.FUCKABLE, NippleShape.TINY, NippleShape.FLAT].includes(PC.nipples)) && (random(1, 100) < 30)) {
			if (PC.nipples === NippleShape.INVERTED) {
				nipplesString = NippleShape.PARTIAL;
			} else if (PC.nipples === NippleShape.PARTIAL) {
				nipplesString = NippleShape.PUFFY;
			} else {
				nipplesString = either(NippleShape.CUTE, NippleShape.TINY);
			}
			r.push(`你的<span class="ncs">NCS</span><span class="change positive">使你的乳头变得${nipplesString}了。</span>`);
			PC.nipples = nipplesString;
			if (PC.areolae > 1) {
				r.push(`你的乳晕也已缩小到更正常的`);
				if (PC.areolaeShape !== "circle") {
					r.push(`尺寸，同时保留其独特的${PC.areolaeShape}形状。`);
				} else {
					r.push(`size.`);
				}
				PC.areolae = 1;
				countNCS++;
			}
		} else if ((boobSize >= 300) && ((PC.NCSyouthening >= 6) || (random(1, 100) < 50)) && gigantomastiaMod < 3) {
			r.push(`你的<span class="ncs">NCS</span><span class="change negative">缩减了你的胸部。</span>`);
			PC.boobs -= Math.round(boobSize * .09);
			countNCS++;
		}
		/*
		**	Hips and Shoulders reshaping
		**	One or the other can happen per week as long as the hips and shoulders are bigger than the smallest
		**	level, though the chances get much more likely for the widest sizes.
		*/
		if (((PC.hips - Math.abs(PC.hipsImplant)) > -2) && (random(1, 100) < ((PC.hips + 3) * 18))) {
			r.push(`你的<span class="ncs">NCS</span>努力<span class="change negative">缩小你的`);
			if (PC.hips >= 2) {
				r.push(`freakish`);
			} else if (PC.hips >= 0) {
				r.push(`wide`);
			} else if (PC.hips >= -2) {
				r.push(`already slender`);
			}
			r.push(`hips.</span>`);
			PC.hips -= 1;
			countNCS++;
		} else if (((PC.shoulders - Math.abs(PC.shouldersImplant)) > -2) && (random(1, 100) < ((PC.shoulders + 3) * 18))) {
			r.push(`你的<span class="ncs">NCS</span>努力<span class="change negative">缩小你的`);
			if (PC.shoulders >= 2) {
				r.push(`domineering`);
			} else if (PC.shoulders >= -2 && PC.shoulders < 0) {
				r.push(`already slender`);
			}
			r.push(`肩头卸下。</span>`);
			PC.shoulders -= 1;
			countNCS++;
		}
		/*
		**	Dick and clit shrinkage
		**	Massive 10+ Dicks or 5+ Clits always fire, and at double power.
		**	Below that by chance, (reducing chances by current size). In general clits shrink faster.
		*/
		if (PC.dick >= 10) {
			r.push(`你的<span class="ncs">NCS</span>竭尽全力<span class="change negative">缩小你巨大阴茎的尺寸</span>，使其更符合孩童的尺寸。`);
			PC.dick -= 2;
			countNCS++;
		} else if (PC.clit >= 5) {
			r.push(`你的<span class="ncs">NCS</span>尽其所能地<span class="change negative">缩小你巨大的阴蒂阴茎</span>，使其更适合一个孩子。`);
			PC.clit -= 2;
			countNCS++;
		} else if ((countNCS < 3) && (PC.dick > 2) && (random(1, 100) < ((PC.dick + 1) * 9))) {
			r.push(`你的<span class="ncs">NCS</span>尽力<span class="change negative">缩小你的阴茎尺寸</span>，使其更适合孩子。`);
			PC.dick -= 1;
			countNCS++;
		} else if ((countNCS < 3) && (PC.clit >= 1) && (random(1, 100) < ((PC.clit + 2) * 16))) {
			r.push(`你的 <span class="ncs">NCS</span> 已经 <span class="change negative"> 减小了你的阴蒂尺寸。</span>`);
			PC.clit -= 1;
			countNCS++;
		}
		/*
		**	Balls.
		**	Massive testicles (10+) drop by 2 levels,
		**	Others decrease by chance based on current size.
		*/
		if (PC.balls >= 10) {
			r.push(`你的<span class="ncs">NCS</span>正忙着<span class="change negative">缩小你巨大的睾丸。</span>`);
			PC.balls -= 2;
			countNCS++;
		} else if ((countNCS < 3) && (PC.balls > 2) && (random(1, 100) < ((PC.balls + 1) * 8))) {
			r.push(`你的 <span class="ncs">NCS</span> 忙着 <span class="change negative">缩小你的睾丸尺寸。</span>`);
			PC.balls -= 1;
			countNCS++;
		}
		/*
		**	Butt.
		**	Tremendous butts burn of by 2 points.
		**	Regular butts based on chances, decrease as the size does.
		*/
		if (buttSize >= 10) {
			r.push(`你的<span class="ncs">NCS</span> <span class="change negative">将你鼓胀的臀部</span>缩小到更合理的大小。`);
			PC.butt -= 2;
			countNCS++;
		} else if ((countNCS < 3) && (buttSize >= 1) && (random(1, 100) < (PC.butt * 9))) {
			r.push(`你的 <span class="ncs">NCS</span> <span class="change negative">让你的臀部尺寸缩小了一点。</span>`);
			PC.butt -= 1;
			countNCS++;
		}
		/*
		**	Scrotum and Labia
		**	One or the other can fire per week.
		**	Pendulous ballsacks or sagging labia will always fire.
		**	Otherwise by reducing chance based on current sizes, but labia are a little more likely.
		*/
		if (PC.geneMods.rapidCellGrowth !== 1) {
			if (PC.scrotum >= 5) {
				r.push(`你的 <span class="ncs">NCS</span> 帮助 <span class="change negative">收紧你下垂的阴囊。</span>`);
				PC.scrotum -= 2;
				countNCS++;
			} else if (PC.labia >= 5) {
				r.push(`你的<span class="ncs">NCS</span>开始起作用，<span class="change negative">缩小了你下垂的阴唇。</span>`);
				PC.labia -= 2;
				countNCS++;
			} else if ((countNCS < 3) && (PC.labia >= 1) && (random(1, 100) < (PC.labia * 11))) {
				r.push(`你的<span class="ncs">NCS</span>起效了，并<span class="change negative">缩小了你的阴唇。</span>`);
				PC.labia -= 1;
				countNCS++;
			} else if ((countNCS < 3) && (PC.scrotum > 1) && (random(1, 100) < (PC.scrotum * 8.5))) {
				r.push(`你的 <span class="ncs">NCS</span> 帮助 <span class="change negative">收紧你的阴囊。</span>`);
				PC.scrotum -= 1;
				countNCS++;
			}
		}
		/*
		**	Voice.
		**	Small chance for any non-childlike voice.
		*/
		if ((countNCS < 3) && (PC.voice < 3) && PC.voice !== 0 && (random(1, 100) > (PC.voice * 15))) {
			r.push(`你的 <span class="ncs">NCS</span> 已经<span class="change positive">提高了你的音调；你现在听起来更孩子气了。</span>`);
			PC.voice += 1;
			countNCS++;
		}
		/*
		**	Pussy/Ass-Pussy rejuvenation.
		**	10% chance of either one rejuvenating per week. (The Child Whore's delight!)
		*/
		if (PC.geneMods.rapidCellGrowth !== 1) {
			if ((countNCS < 2) && (PC.vagina > 1) && (random(1, 100) < (PC.vagina * 10))) {
				r.push(`你的 <span class="ncs">NCS</span> manages to <span class="change positive">逆转阴道的拉伸，使其更接近未生育时的状态。</span>`);
				PC.vagina -= 1;
				countNCS++; // These are in case anything is ever added after.
			} else if ((countNCS < 2) && (PC.anus > 1) && (random(1, 100) < (PC.anus * 10))) {
				r.push(`你的 <span class="ncs">NCS</span> effectively <span class="change positive">逆转肛门的拉伸，让你的后庭更显年轻一些。</span>`);
				PC.anus -= 1;
				countNCS++;
			}
		}
		/*
		**	reset youthening for those that just got younger (see age above) or for already lolified slaves.
		*/
		if (youthening > 0 || PC.NCSyouthening > 9) {
			PC.NCSyouthening = 0;
		}
	}

	function geneticQuirkEffects() {
		/* progeria and neoteny triggers */
		if (PC.geneticQuirks.neoteny === 3 && PC.physicalAge >= 12) {
			PC.geneticQuirks.neoteny = 2;
		}
		if (PC.geneticQuirks.progeria === 3 && PC.physicalAge >= 3) {
			PC.geneticQuirks.progeria = 2;
		}
		/* macromastia random trigger + growth */
		if (PC.geneticQuirks.gigantomastia === 3 && random(70 - PC.physicalAge, 300) < PC.hormoneBalance) {
			PC.geneticQuirks.gigantomastia = 2;
		}
		if (PC.geneticQuirks.macromastia === 3 && random(70 - PC.physicalAge, 300) < PC.hormoneBalance) {
			PC.geneticQuirks.macromastia = 2;
		}
		if (PC.geneticQuirks.macromastia === 2 && PC.geneticQuirks.gigantomastia === 2) {
			if (boobSize < 100000 && PC.weight >= -95) {
				if (V.geneticMappingUpgrade > 0) {
					r.push(`你的 <span class="change positive">breasts grow ever larger</span> 由于你患有的异常巨乳症类型。`);
				} else {
					r.push(`你的 <span class="change positive">乳房从你的胸罩里溢了出来</span> 而你上周才刚买下它; 你出现这样的增长，并没有明确的原因。`);
				}
				PC.boobs += 30;
			}
		} else if (PC.geneticQuirks.gigantomastia === 2) {
			if (boobSize < 25000 && PC.weight >= -95) {
				if (V.geneticMappingUpgrade > 0) {
					r.push(`你的 <span class="change positive">breasts have grown larger</span> due to your gigantomastia.`);
				} else {
					r.push(`Your new bra is tight around your chest. It seems your <span class="change positive">breasts have grown slightly</span> since last week, but you cannot account for why.`);
				}
				PC.boobs += 20;
			}
		} else if (PC.geneticQuirks.macromastia === 2) {
			if (boobSize < 5000 && PC.weight >= -95) {
				if (V.geneticMappingUpgrade > 0) {
					r.push(`你 <span class="change positive">experience slight breast growth</span> from your macromastia.`);
				}
				PC.boobs += 10;
			}
		}
		if (PC.geneticQuirks.galactorrhea === 2 && PC.inappropriateLactation === 1) {
			if (V.geneticMappingUpgrade > 0) {
				r.push(`You have galactorrhea, and now <span class="change positive">your breasts produce milk.</span> It was inevitable, really.`);
			} else {
				r.push(`你有 <span class="change positive">spontaneously begun lactating.</span> 你得对食物和饮料做检测，肯定有什么激素被混进去了。`);
			}
			PC.lactation = 1;
			PC.lactationDuration = 2;
		}
		if (PC.geneticQuirks.rearLipedema === 2 && PC.butt < 20 && PC.weight >= -95) {
			if (V.geneticMappingUpgrade > 0) {
				r.push(`用不了多久，你的脂肪水肿就会 <span class="change positive">expands your ass</span> 到了什么都再也穿不下的地步。`);
			} else {
				r.push(`Every week <span class="change positive">your underwear feels a little smaller;</span> 负责清洗衣物的仆役显然需要学会如何做好本职工作。`);
			}
			PC.butt += .1;
		}

		if (PC.geneticQuirks.uterineHypersensitivity === 2) {
			if (PC.vaginaLube < 2 && PC.vagina !== -1 && PC.preg >= PC.pregData.normalBirth * .75) {
				r.push(`You're so pregnant and so horny${V.geneticMappingUpgrade > 0 ? "，多亏了你那高度敏感的子宫，" : ""} 当你那骚穴 <span class="change positive">开始分泌更多性液时，也就不足为奇了。</span>`);
				PC.vaginaLube += 1;
			}
		}
	}

	function lactationEffects() {
		if (PC.lactation > 1) {
			if (PC.geneMods.NCS === 1) {
				// Power struggle for sure
				if (PC.boobs < 500) {
					r.push(`植入你胸部的强效泌乳药物 <span class="change positive">正缓缓撑胀你娇小的乳房。</span>`);
					PC.boobs += 10;
				}
			} else if (PC.boobs < 800) {
				r.push(`你的 <span class="change positive">small breasts rapidly swell</span> 以满足您的泌乳植入物所要求的生产量。`);
				PC.boobs += 100;
			} else if (PC.boobs < 1600) {
				r.push(`你的 <span class="change positive">big breasts slowly swell</span> 在您的泌乳植入物的压力下，产出更多的乳汁。`);
				PC.boobs += 50;
			} else if (PC.boobs < 3000 * gigantomastiaMod) {
				r.push(`你的 <span class="change positive">enormous breasts grow little by little</span> 因为您的泌乳植入物促使它们产出更多的乳汁。`);
				PC.boobs += 25;
			}
			PC.lactationDuration = 2;
		}
		if (PC.rules.lactation === "induce") {
			if (PC.lactation > 0) {
				PC.rules.lactation = "maintain";
			} else {
				r.push(`您非常关注自己的乳房，并要求您的奴隶在性爱时也同样关注。`);
				r.push(induceLactation(PC, 3));
				if (PC.lactation === 1) {
					r.push(`Now it is just a matter of <span class="noteworthy">maintaining production.</span>`);
					PC.rules.lactation = "maintain";
				}
			}
		} else if (PC.lactation === 0) {
			PC.rules.lactation = "none";
		} else if (PC.rules.lactation === "maintain") {
			r.push(`您定期护理自己的乳房，以确保乳汁分泌不会枯竭。; 无论用手、挤奶器还是嘴，你都让自己舒服地排空着。`);
			PC.lactationDuration = 2;
		} else if (PC.rules.lactation === "sell") {
			const milk = milkAmount(PC);
			let milkSale;
			r.push(`Whenever you have a free moment and a chest swollen with milk, you spend your time attached to the nearest milker. As a result, you produce ${milk} 升可出售的乳汁，在这周里。`);
			if (FutureSocieties.isActive('FSPastoralist')) {
				if (V.arcologies[0].FSPastoralistLaw === 1) {
					milkSale = Math.round(milk * ((28 * (V.rep/1000)) + Math.trunc(V.arcologies[0].FSPastoralist / 30)));
					r.push(`Since breast milk is ${V.arcologies[0].name}'是唯一合法的乳制品，而你的自成一档，社会可以'对此乐此不疲，你赚取了 <span class="yellowgreen">${cashFormat(milkSale)}.</span>`);
				} else {
					milkSale = Math.round(milk * ((12 * (V.rep/1000)) + Math.trunc(V.arcologies[0].FSPastoralist / 30)));
					r.push(`由于乳汁正迅速成为……的重要部分 ${V.arcologies[0].name}'的饮食文化，而你的独树一帜，你让 <span class="yellowgreen">${cashFormat(milkSale)}.</span>`);
				}
			} else {
				milkSale = milk * 8;
				r.push(`Your milk is sold for <span class="yellowgreen">${cashFormat(milkSale)}.</span>`);
			}
			PC.lactationDuration = 2;
			cashX(milkSale, "personalBusiness");
		}
		if (PC.lactation === 1) {
			if (PC.boobsMilk > 0) {
				const milkToFleshRatio = PC.boobsMilk / App.Medicine.fleshSize(PC, 'boobs');
				if (milkToFleshRatio > 2) {
					r.push(`Your breasts <span class="health dec">感觉它们胀奶胀得快要爆开了。</span> 这样度过一周真是痛苦不堪,`);
					healthDamage(PC, 20);
				} else if (milkToFleshRatio > 0.5) {
					r.push(`乳房胀满乳汁，每一个动作都疼，这真是 <span class="health dec">very unpleasant.</span> 这样度过一周只会让情况更糟,`);
					healthDamage(PC, 5);
				} else {
					r.push(`你这一周都在忍受乳房胀痛，渴望释放,`);
				}
			}
			if (PC.lactationDuration === 0) {
				if (PC.geneticQuirks.galactorrhea === 2 && random(1, 100) <= PC.lactationAdaptation) {
					r.push(`最终你失去了控制，彻底把自己浸湿，展现出一副滑稽又淫靡的模样。`);
					if (V.geneticMappingUpgrade > 0) {
						r.push(`通常情况下，这会意味着泌乳的终结，但你的溢乳症不会让它就此结束，即便没有需求，也仍会维持乳汁分泌。`);
					}
					PC.boobsMilk = Math.round(PC.boobsMilk / 2);
					PC.boobs -= PC.boobsMilk;
					PC.lactationDuration = 1;
				} else {
					if (PC.boobsMilk > 0) {
						r.push(`but without regular use, your <span class="change negative">lactation finally ends</span> 而且你可以排空剩余的乳汁，而不会刺激分泌。`);
					} else {
						r.push(`既然没有理由继续泌乳，你的 <span class="yellow">lactation has stopped.</span>`);
					}
					PC.boobs -= PC.boobsMilk;
					PC.boobsMilk = 0;
					PC.lactation = 0;
				}
			}
		}
		if (PC.lactation > 0 && PC.geneMods.livestock === 1 && PC.lactationAdaptation < 200) {
			PC.lactationAdaptation = Math.min(PC.lactationAdaptation + 4, 200);
		}
	}

	function boobsEffects() {
		if (PC.breastMesh !== 1) {
			if (PC.boobs - (PC.muscles * 30) > 5000 && PC.boobs <= 8000 && PC.boobsImplant / PC.boobs < .50) { // Check now requires breasts to be less than half implant to sag.
				if (PC.physicalAge < random(10, 200)) {
					if (PC.boobShape === BreastShape.PERKY) {
						r.push(`像你这样大小和重量的乳房简直 <span class="change negative">cannot remain perky;</span> 你的乳头现在朝前，双乳沉重地压在胸前的部位。`);
						PC.boobShape = BreastShape.TORPEDO;
					} else if (PC.boobShape !== BreastShape.SAGGY) {
						r.push(`你的乳房太重，重力 <span class="change negative">迫使它们下垂。</span> 你的乳头现在朝下，除非加以约束，否则每次动作时你的胸部都会沉甸甸地晃动。`);
						PC.boobShape = BreastShape.SAGGY;
					}
				}
			} else if (PC.boobsImplant / PC.boobs >= .90 && PC.boobs > 2000 && ![BreastShape.SAGGY, BreastShape.DOWNWARD, BreastShape.SPHERICAL].includes(PC.boobShape) && random(1, 100) > 70) {
				r.push(`你巨大的植入物占据了你乳房那么大空间，以至于 <span class="change negative">they become firm and round.</span> 你的乳头现在朝前指了，虽说或许还略微朝下、偏向两侧，因为你的乳房已经开始在自身重量的作用下从胸前垂落。`);
				PC.boobShape = BreastShape.SPHERICAL;
			}
		}
		// Oversized breast shrinkage
		let triggerSize;
		if (V.oversizedBoobShrinkage === 2) {
			triggerSize = 50000;
		} else if (V.oversizedBoobShrinkage === 1) {
			if (PC.physicalAge <= 12) {
				triggerSize = (gigantomastiaMod >= 2 ? 25000 : 15000);
			} else {
				triggerSize = 30000;
			}
		} else {
			triggerSize = PC.natural.boobs * 20;
			// A well-developed cow should have udders
			triggerSize += PC.lactationAdaptation * (PC.lactation > 0 ? 20 : 10);
			if (PC.physicalAge <= 12) {
				triggerSize *= (gigantomastiaMod >= 2 ? .75 : .5);
			}
			// Give fat girls a little extra leeway
			triggerSize += PC.weight * 2;
			triggerSize = Math.trunc(triggerSize / 10) * 10;
		}
		if (boobSize > triggerSize) {
			if (V.arcologies[0].FSAssetExpansionistResearch === 0) {
				if (![Drug.GROWBREAST, Drug.INTENSIVEBREAST, Drug.HYPERBREAST, ConsumerDrug.GROW_BREAST].includes(PC.drugs)) {
					if (PC.bellyPreg < 300000 && PC.hormoneBalance < 300 && gigantomastiaMod < 3) {
						if (boobSize < triggerSize * 2) {
							r.push(`你的胸部大得超出了身体在没有药物干预的情况下所能维持的程度，而且它们 <span class="change negative">naturally lose mass.</span>`);
							PC.boobs -= 25;
						} else {
							r.push(`你的乳房远远超出了 ${V.oversizedBoobShrinkage !== 0 ? "a human" : "your"} 身体无需药物干预即可维持，而且它们 <span class="change negative">naturally lose mass.</span>`);
							PC.boobs -= 50 / Math.floor(gigantomastiaMod);
						}
						if (PC.geneMods.NCS === 1 && random(1, 100) > 50 * gigantomastiaMod) {
							r.push(`这一效果会被你的 <span class="ncs">NCS.</span>`);
							PC.boobs -= Math.round(boobSize * .1);
						}
					}
				}
			}
		}
		// boobs size nipple effects
		if (PC.nipples === NippleShape.FUCKABLE && (PC.boobs - PC.boobsImplant < 500)) {
			r.push(`Without the necessary flesh to support them, your fuckable nipples pop out and stay out. They have <span class="change negative">reverted to being huge.</span>`);
			PC.nipples = NippleShape.HUGE;
		} else if (PC.nipples === NippleShape.FLAT && (PC.boobsImplant / PC.boobs < 0.75)) {
			r.push(`With your breasts no longer being overstretched by implants, your flat nipples have a chance to relax and adopt a more natural shape. They now <span class="change positive">protrude hugely.</span>`);
			PC.nipples = NippleShape.HUGE;
		} else if (PC.boobShape === BreastShape.SPHERICAL && PC.nipples !== NippleShape.FLAT && PC.lactation === 0 && PC.piercing.nipple.weight === 0) { // Lactation and piercings discourage flattening and convert flat nipples to huge ones.
			r.push(`由于植入物把你的乳房皮肤撑得很薄，你的乳头自然也就 <span class="change negative">pulled flat</span> by the tension.`);
			PC.nipples = NippleShape.FLAT;
		}
	}

	function bellyEffects() {
		if (PC.pregAdaptation > 40 && (PC.belly < 5000 && PC.preg < 1 && PC.pregWeek === 0) && PC.geneticQuirks.uterineHypersensitivity !== 2 && PC.geneMods.livestock !== 1 && PC.geneMods.progenitor !== 1) {
			if (PC.pregAdaptation > 1001) { // TODO: Compact, or expand useless branches below
				PC.pregAdaptation--;
			} else if (PC.pregAdaptation >= 751 && PC.pregAdaptation < 1000) {
				PC.pregAdaptation--;
			} else if (PC.pregAdaptation >= 501 && PC.pregAdaptation < 750) {
				PC.pregAdaptation--;
			} else if (PC.pregAdaptation >= 251 && PC.pregAdaptation < 500) {
				PC.pregAdaptation--;
			} else if (PC.pregAdaptation >= 101 && PC.pregAdaptation < 250) {
				PC.pregAdaptation--;
			} else if (PC.pregAdaptation >= 51 && PC.pregAdaptation < 100) {
				PC.pregAdaptation--;
			}
		}
		if (PC.cervixImplant >= 1) {
			if (PC.bellyImplant >= 800000 || (PC.bellyImplant > 130000 && V.arcologies[0].FSTransformationFetishistResearch !== 1)) {
				r.push(`你的宫颈植入物检测到腹部的填充物容量已达到植入物的阈值，并且 <span class="change negative">opens backflow</span> several times throughout week.`);
				if (V.arcologies[0].FSTransformationFetishistResearch !== 1) {
					PC.bellyImplant = 120000;
				} else {
					PC.bellyImplant = 750000;
				}
			}
			if (PC.cervixImplantTubing) {
				if (PC.boobsImplantType === "hyper fillable" && PC.boobsImplant >= 50500) {
					r.push(`你的子宫颈植入物检测到你的乳房植入物超出容量，并且 <span class="change negative">pumps filler out</span> 在一周中数次尝试维持她们的贞洁。`);
					PC.boobsImplant -= 1000;
					PC.boobs -= 1000;
				} else if (PC.boobsImplantType === "advanced fillable" && PC.boobsImplant >= 10500) {
					r.push(`你的子宫颈植入物检测到你的隆胸植入物有破裂风险，并且 <span class="change negative">pumps filler out</span> 一周内数次，以减轻压力。`);
					PC.boobsImplant -= 1000;
					PC.boobs -= 1000;
				} else if (PC.boobsImplantType === "fillable" && PC.boobsImplant >= 2050) {
					r.push(`你的子宫颈植入物检测到你的隆胸植入物有破裂风险，并且 <span class="change negative">pumps filler out</span> 一周内数次，以减轻压力。`);
					PC.boobsImplant -= 100;
					PC.boobs -= 100;
				}
				// butt implants require conversion prior to application
			}
		}
	}
};
