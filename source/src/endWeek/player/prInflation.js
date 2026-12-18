
/**
 * @param {FC.PlayerState} [PC=V.PC]
 * @returns {string}
 */
App.EndWeek.Player.inflation = function(PC = V.PC) {
	const r = [];

	const gigantomastiaMod = getMastiaMod(PC);
	const boobSize = PC.boobs - PC.boobsImplant - PC.boobsMilk;
	const buttSize = PC.butt - PC.buttImplant;
	const rearLipedemaMod = PC.geneticQuirks.rearLipedema === 2 ? 2 : 0;
	const rearQuirkDivider = rearLipedemaMod === 0 ? 1 : rearLipedemaMod;
	const dairyL = App.Entity.facilities.dairy.employeesIDs().size;
	let distensionTerm;
	let quantityTerm;
	let stateTerm;
	let cow;
	let harvest;

	if (PC.inflationMethod === 3) {
		cow = PC.inflationType === InflationLiquid.MILK ? getSlave(PC.milkSource) : getSlave(PC.cumSource);
	}

	inflationCancellation();
	if (PC.inflation > 0) {
		fillUp();
	}
	if (PC.inflationType === InflationLiquid.MILK || PC.inflationType === InflationLiquid.FOOD) {
		foodMeansFat();
	}
	if (PC.cervixImplant >= 2) {
		cervixImplantFluidConversion();
	}
	// Temp inflation, IE binging in an event, cumflation, etc.
	if (PC.inflation === 0 && PC.inflationType !== InflationLiquid.NONE) {
		bloating();
	}

	return r.join(" ");

	function inflationCancellation() {
		if (PC.inflationType === InflationLiquid.MILK && (PC.inflationMethod === 1 || PC.inflationMethod === 2) && (dairyL === 0 || V.dairy === 0) && V.arcologies[0].FSPastoralistLaw !== 1) {
			r.push(`你不再拥有可用的产奶设施。<span class="yellow">你无法再通过这种方式让自己膨胀。</span>`);
			deflate(PC);
		} else if (PC.inflationType === InflationLiquid.MILK && PC.inflationMethod === 3 && cow.lactation === 0) {
			r.push(`${cow.slaveName}不再泌乳，因此无法再满足你的偏好。<span class="yellow">你无法继续通过这种方式让自己膨胀。</span>`);
			deflate(PC);
		} else if (PC.inflationType === InflationLiquid.CUM && (PC.inflationMethod === 1 || PC.inflationMethod === 2) && (dairyL === 0 || cumSlaves().length === 0 || V.dairy === 0) && V.arcologies[0].FSPastoralistLaw !== 1) {
			r.push(`你不再拥有功能正常的精液乳制品。 <span class="yellow"> 你无法通过这种方式继续让自己膨胀。</span>`);
			deflate(PC);
		} else if (PC.inflationType === InflationLiquid.CUM && PC.inflationMethod === 3 && cow.balls === 0) {
			r.push(`${cow.slaveName}不再有睾丸，因此无法再满足你的癖好。<span class="yellow">你无法继续通过这种方式让自己膨胀。</span>`);
			deflate(PC);
		} else if (PC.bellyImplant >= 1500 || PC.bellyPreg >= 1500) {
			if (PC.inflationType === "undigested food") {
				if (PC.diet !== PCDiet.WEANING) {
					deflate(PC);
				} else {
					r.push(`在你的饮食开始在你体内积压之前，你就已经觉得饱了；<span class="health dec">现在简直痛苦不堪。</span>`);
					healthDamage(PC, 5);
				}
			} else if (PC.inflation > 1) {
				r.push(`你已经觉得有点太满了，无法把自己膨胀到想要的那么大，所以<span class="yellow">你只好将就着少填充一些。</span>`);
				PC.inflation = 1;
				SetBellySize(PC);
			} else if (PC.inflation > 0) {
				PC.bellyFluid = 2000;
				SetBellySize(PC);
			}
		} else if ((PC.inflationType === InflationLiquid.MILK || PC.inflationType === InflationLiquid.CUM) && PC.inflationMethod === 3) {
			harvest = (PC.inflationType === InflationLiquid.MILK) ? Math.trunc(milkAmount(cow) / 14) : Math.trunc(cumAmount(cow) / 70);
			if (PC.inflation === 3 && harvest < 8) {
				r.push(`${cow.slaveName}难以产出足够的${PC.inflationType}来满足需求`);
				if (harvest < 2) {
					r.push(`根本不是你。<span class="yellow">你无法继续通过这种方式膨胀自己。</span>`);
					deflate(PC);
				} else if (harvest < 4) {
					r.push(`你，所以<span class="yellow">你只能将就着得到区区两升这种东西。</span>`);
					PC.inflation = 1;
					SetBellySize(PC);
				} else {
					r.push(`你，所以<span class="yellow">你只能将就着得到区区四升这种东西。</span>`);
					PC.inflation = 2;
					SetBellySize(PC);
				}
			} else if (PC.inflation === 2 && harvest < 4) {
				r.push(`${cow.slaveName}难以产出足够的${PC.inflationType}来满足需求`);
				if (harvest < 2) {
					r.push(`根本不是你。<span class="yellow">你无法继续通过这种方式膨胀自己。</span>`);
					deflate(PC);
				} else {
					r.push(`你，所以<span class="yellow">你只能将就着得到区区两升这种东西。</span>`);
					PC.inflation = 1;
					SetBellySize(PC);
				}
			} else if (PC.inflation === 1 && harvest < 2) {
				r.push(`${cow.slaveName}难以产出足够的${PC.inflationType}来满足你。<span class="yellow">你无法继续通过这种方式让自己膨胀。</span>`);
				deflate(PC);
			}
		} else if (PC.inflationType === "undigested food" && PC.diet !== PCDiet.WEANING) {
			if (PC.digestiveSystem === "normal") { // successfully weaned - backup in case cheating player skips weaningDuration 10-13 period
				r.push(`自从戒掉奴隶食物后，你强健起来的消化系统终于能够分解体内那团未消化的食物，<span class="yellow">让你的肚子变平了。</span>`);
			} else { // gave up on weaning
				r.push(`自从你重新开始吃奴隶食物以来，体内积压的食物已经分解，<span class="yellow">再次让你拥有了平坦的小腹。</span>`);
			}
			PC.bellyFluid = 0; // necessary because deflate() and SetBellySize() don't handle undigested food
			deflate(PC);
			PC.weaningDuration = 0;
		}
	}

	function fillUp() { // weaning food is not handled here!
		if (PC.inflation === 3) {
			distensionTerm = `leaving you looking ready to burst`;
			quantityTerm = `two gallons`;
			stateTerm = `<span class="health dec">It's painful,</span> 却又令人满足，能如此饱胀。`;
		} else if (PC.inflation === 2) {
			distensionTerm = `leaving you looking pregnant`;
			quantityTerm = `four liters`;
			stateTerm = `你吃得实在太饱了，胀鼓鼓的肚子里装着的东西随着你的每一个动作沉重地晃荡。`;
		} else {
			distensionTerm = `leaving your belly noticeably distended`;
			quantityTerm = `two liters`;
			stateTerm = `你感到身体胀满沉重，但旁人不太看得出来。`;
		}

		switch (PC.inflationType) {
			case InflationLiquid.WATER:
			case InflationLiquid.URINE:
				r.push(`You fill your rear with nearly ${quantityTerm} of ${PC.inflationType} to sate your predilections, ${distensionTerm}, 只要有机会。 ${stateTerm}`);
				if (PC.inflation === 3) {
					healthDamage(PC, 10);
				}
				break;
			case InflationLiquid.APHRO:
				r.push(`You fill your rear with nearly ${quantityTerm} of an aphrodisiac solution, ${distensionTerm},`);
				if (PC.addict > 0) {
					r.push(`暂时满足了你那成瘾的渴望。`);
				} else {
					r.push(`只要有机会。`);
				}
				r.push(stateTerm);
				if (PC.inflation === 3) {
					r.push(`体内塞满催情药会加快你对它们的吸收,`);
					healthDamage(PC, 10);
				} else if (PC.inflation === 2) {
					r.push(`体内因催情药而膨胀有助于放大其效果,`);
				} else if (PC.inflation === 1) {
					r.push(`让身体直接吸收催情药会增强其效果,`);
				}
				if (PC.energy <= 95) {
					r.push(`<span class="libido inc">让你的性欲飙升至极限。</span>`);
					PC.energy += 5 * PC.inflation;
				} else if (canAchieveErection(PC)) {
					r.push(`令你勃起不止、难以满足，满脑子只想着做爱。`);
				} else {
					r.push(`让你欲火焚身、难以自持，除了性什么都想不了。`);
				}
				if (V.arcologies[0].FSBodyPuristLaw === 0 && V.healthyDrugsUpgrade === 0) {
					r.push(`Maintaining such a high dosage <span class="health dec">isn't healthy for you.</span>`);
					healthDamage(PC, 5);
				}
				PC.chem += 2 * PC.inflation;
				if (PC.geneticQuirks.galactorrhea === 2 && random(1, 100) < PC.hormoneBalance && PC.lactation === 0) {
					PC.inappropriateLactation = 1;
				}
				if (PC.addict > 0) {
					PC.addict += PC.inflation * 3;
				} else if (jsRandom(1, 100) < 40 + (20 * PC.inflation)) {
					r.push(`One thing is clear now; 你需要继续这样做。 <span class="cyan">你现在成了催情药成瘾者！</span>`);
					PC.addict = 1;
				}
				break;
			case InflationLiquid.MILK:
				if (PC.inflationMethod === 1) {
					r.push(`You chug nearly`);
				} else if (PC.inflationMethod === 2) {
					r.push(`You fill your rear with nearly`);
				} else if (PC.inflationMethod === 3) {
					r.push(`You suckle from ${cow.slaveName} until you've drunk nearly`);
					cow.lactationDuration = 2;
					cow.boobs -= cow.boobsMilk;
					cow.boobsMilk = 0;
				}
				r.push(`${quantityTerm} of ${PC.inflationType} to sate your predilections, ${distensionTerm}, 一有机会就这样做。 ${stateTerm}`);
				if (PC.inflation === 3) {
					healthDamage(PC, 10);
				}
				break;
			case InflationLiquid.CUM:
				if (PC.inflationMethod === 1) {
					r.push(`You guzzle nearly`);
				} else if (PC.inflationMethod === 2) {
					r.push(`你把后穴灌满了将近`);
				} else if (PC.inflationMethod === 3) {
					r.push(`You suck ${cow.slaveName} off until you've guzzled nearly`);
				}
				r.push(`${quantityTerm} of ${PC.inflationType} to sate your predilections, ${distensionTerm}, 一有机会就这样做。 ${stateTerm}`);
				if (PC.inflation === 3) {
					healthDamage(PC, 10);
				}
				break;
			case InflationLiquid.FOOD:
				r.push(`每当你觉得自己的肚子`);
				if (PC.inflation === 3) {
					r.push(`没有被足以满足你偏好的食物撑到快要炸开时，你就会大吃特吃。 ${stateTerm}`);
					healthDamage(PC, 10);
				} else if (PC.inflation === 2) {
					r.push(`isn't stuffed with enough food`);
					// gender overhaul stuff
					if (PC.vagina >= 0) { // female appearance
						r.push(`让你挺出一个显眼的食物肚，以满足你的偏好。`);
					} else {
						r.push(`在你的身前明显鼓出，以满足你的偏好。`);
					}
					r.push(`你吃得太饱了，胀大的肚子在努力消化你吃下的一切时，愤怒地咕咕作响。`);
				} else if (PC.inflation === 1) {
					r.push(`没有被塞满足够的食物，以致明显膨胀以满足你的癖好。 ${stateTerm}`);
				}
				break;
		}
	}

	function foodMeansFat() {
		if (PC.inflationType === InflationLiquid.MILK) {
			if (PC.weight < 200) {
				r.push(`Your body <span class="lime">grows a little softer</span> 因为它吸收了你消化道中所含的乳汁。`);
				PC.weight += 2;
				if (PC.weightDirection === 1) {
					PC.weight += 2;
				}
			}
			if (jsRandom(1, 100) > 50 / gigantomastiaMod && boobSize < 3000 * gigantomastiaMod) {
				r.push(`Your breasts <span class="lime">swell</span> 随着你消化掉摄入的乳汁，还会增添脂肪。`);
				PC.boobs += 200;
			}
			if (jsRandom(1, 100) > (50 / rearQuirkDivider) && buttSize < 7 + ((7 / 2) * rearLipedemaMod)) {
				r.push(`Your butt <span class="lime">swells</span> 随着你消化掉摄入的乳汁，还会增添脂肪。`);
				PC.butt += 1;
			}
		} else if (PC.inflationType === InflationLiquid.FOOD) {
			if (PC.weight < 200) {
				r.push(`It should surprise nobody that you <span class="lime">rapidly gain weight</span> with all the binge eating.`);
				PC.weight += 4;
				if (PC.weightDirection === 1) {
					PC.weight += 2;
				}
			}
			if (jsRandom(1, 100) > 50 / gigantomastiaMod && boobSize < 3000 * gigantomastiaMod) {
				r.push(`Your breasts <span class="lime">swell</span> 随着你的身体试图处理体内的所有食物，还会增添脂肪。`);
				PC.boobs += 200;
			}
			if (jsRandom(1, 100) > (50 / rearQuirkDivider) && buttSize < 7 + ((7 / 2) * rearLipedemaMod)) {
				r.push(`Your butt <span class="lime">swells</span> 随着你的身体试图处理体内的所有食物，还会增添脂肪。`);
				PC.butt += 1;
			}
		}
	}

	function cervixImplantFluidConversion() {
		if (PC.inflationMethod === 2 && PC.cervixImplantTarget !== "none") {
			r.push(`你的直肠微型泵植入物会从……中过滤出一些液体 ${PC.inflationType} 本周你体内储存的,`);
			if (PC.cervixImplantTarget === "all") {
				r.push(`<span class="change positive">将其添加到你的可填充植入物中。</span>`);
			} else if (PC.cervixImplantTarget === "TnA") {
				r.push(`<span class="change positive">将其添加到你的胸部与臀部植入物中。</span>`);
			} else if (PC.cervixImplantTarget === "mombod") {
				r.push(`<span class="change positive">将其中大部分添加到你的腹部植入物中，其余部分添加到你的胸部植入物中。</span>`);
			} else if (PC.cervixImplantTarget === "bottomHeavy") {
				r.push(`<span class="change positive">将其添加到你的臀部与腹部植入物中。</span>`);
			} else if (PC.cervixImplantTarget === "boobsImplant") {
				r.push(`<span class="change positive">将其加入你的胸部植入物。</span>`);
			} else if (PC.cervixImplantTarget === "buttImplant") {
				r.push(`<span class="change positive">将其加入你的臀部植入物。</span>`);
			} else {
				r.push(`<span class="change positive">将其加入你的腹部植入物。</span>`);
			}
			cervixPumpFillsImplant(PC, 200);
		}
	}

	function bloating() {
		deflate(PC);
	}
};
