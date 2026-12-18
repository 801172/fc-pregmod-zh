/**
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.SlaveAssignment.workTheFarm = function(slave) {
	const frag = document.createDocumentFragment();

	const {he, him, his, He} = getPronouns(slave);
	const incomeStats = getSlaveStatisticData(slave, V.facility.farmyard);

	/** @type {FC.SexualQuirk[]} */
	const sexualQuirks = [SexualQuirk.PERVERT, SexualQuirk.UNFLINCHING];
	/** @type {FC.BehavioralQuirk[]} */
	const behavioralQuirks = [BehavioralQuirk.SINFUL];
	/** @type {FC.Fetish[]} */
	const fetishes = [Fetish.HUMILIATION, Fetish.MASOCHIST, Fetish.BESTIALITY];

	const slaveApproves = sexualQuirks.includes(slave.sexualQuirk) ||
		behavioralQuirks.includes(slave.behavioralQuirk) ||
		fetishes.includes(slave.fetish);

	const foodAmount = Math.trunc(App.Facilities.Farmyard.foodAmount(slave));

	const intro = `本周${He}在${V.farmyardName}干活。`;

	fullReport();

	return frag;

	function fullReport() {
		const text = new SpacedTextAccumulator(frag);

		text.push(
			intro,

			food(),
			shows(),
			longTermEffects(),
			results(),
			slaveVignettes(),
		);

		return text.toChildren();
	}

	function food() {
		if (V.farmyardShows < 2) {
			const fsGain = 0.0001 * foodAmount;

			FutureSocieties.DecorationBonus(V.farmyardDecoration, fsGain);
			incomeStats.food += foodAmount;

			if (V.farmyardShows !== 2) {
				return App.Facilities.Farmyard.produceFood(slave);
			}
		}
	}

	function shows() {
		if (V.farmyardShows > 0) {
			cashX(App.Facilities.Farmyard.farmShowsIncome(slave), "slaveAssignmentFarmyard", slave);

			return App.Facilities.Farmyard.putOnShows(slave);
		}
	}

	function longTermEffects() {
		const {canine, hooved, feline} = V.animals;
		const largeAnimals = [
			...canine
				.map(c => getAnimal(c))
				.filter(c => c.dick.size > 3),
			...hooved
				.map(h => getAnimal(h))
				.filter(h => h.dick.size > 3),
			...feline
				.map(f => getAnimal(f))
				.filter(f => f.dick.size > 3),
		];

		if (V.farmyardShows > 0) {
			if (V.seeBestiality) {
				if (slave.sexualQuirk !== SexualQuirk.SIZEQUEEN && random(100) > 95 && largeAnimals.length > 0) {
					slave.sexualQuirk = SexualQuirk.SIZEQUEEN;

					return `在经历了无数次来自那些让绝大多数顶级色情明星都感到羞愧的粗大阴茎的猛烈撞击后，对 ${slave.slaveName} 来说，普通尺寸的阴茎已经不再有同样的感觉。 <span class="flaw break">${He} 已经变成了一位对尺寸有偏好的女王。</span>`;
				}
				if (slave.fetishKnown && slaveApproves) {
					slave.devotion += 1;

					return `就${he}所知，被动物操是${him}的完美工作。<span class="devotion inc">${He}很乐意</span>花${his}天被彻底羞辱。`;
				} else if (slave.fetish === Fetish.NONE ||
					(slave.fetish !== Fetish.BESTIALITY && slave.fetishStrength < 75) &&
					slaveApproves) {
					if (random(100) < 10) {
						slave.need = 0;
						slave.devotion += 5;
						fetishChange(slave, Fetish.BESTIALITY);

						return `${He}似乎<span class="devotion inc">真的迷上了</span>被动物操<span class="fetish gain">——${he}有兽交癖！</span>`;
					}
				} else if (slave.energy > 95) {
					slave.need = 0;
					slave.devotion += 5;

					return `${He}常年欲火焚身，任何性交，甚至来自动物的，<span class="devotion inc">都能满足${him}。</span>`;
				}
			} else {
				if (slave.fetishKnown && slaveApproves) {
					slave.devotion += 2;

					return `${He}喜欢和动物一起表演，就${he}所知，这对${him}来说是最完美的工作。虽然不像${he}希望的那样羞辱，但<span class="devotion inc">${he}还是很开心。</span>`;
				}
			}
		}
	}

	function results() {
		const text = [];

		text.push(`All said and done,`);

		if (foodAmount) {
			text.push(`${he} 产出 <span class="chocolate">${massFormat(foodAmount)}</span> 食物`);
		}

		if (V.farmyardShows > 0) {
			if (foodAmount) {
				text.push(`and`);
			} else {
				text.push(`${he}`);
			}

			text.push(`在这周内赚得 <span class="cash inc">${cashFormat(Math.trunc(App.Facilities.Farmyard.farmShowsIncome(slave)))}</span>`);
		}

		text.push(text.pop() + `.`);

		return text.join(' ');
	}

	// Vignettes

	function slaveVignettes() {
		if (V.showVignettes) {
			const vignette = GetVignette(slave);

			const text = [];

			text.push(`<span class="story-label">本周</span> ${vignette.text}`);

			if (vignette.type === "cash") {
				text.push(vignetteCash(vignette));
			}

			if (vignette.type === "devotion") {
				text.push(vignetteDevotion(vignette));
			}

			if (vignette.type === "trust") {
				text.push(vignetteTrust(vignette));
			}

			if (vignette.type === "health") {
				text.push(vignetteHealth(vignette));
			}

			if (vignette.type === "rep") {
				text.push(vignetteReputation(vignette));
			}

			return text.join(' ');
		}
	}

	// TODO: move these into central vignette function
	function vignetteCash(vignette) {
		const FResultNumber = FResult(slave);
		const cash = Math.trunc(FResultNumber * vignette.effect);

		incomeStats.income += cash;

		if (vignette.effect > 0) {
			cashX(cash, "slaveAssignmentFarmyardVign", slave);

			return `<span class="yellowgreen">为你额外增加${cashFormat(cash)}。</span>`;
		} else if (vignette.effect < 0) {
			cashX(forceNeg(cash), "slaveAssignmentFarmyardVign", slave);

			return `<span class="reputation dec">失去你${cashFormat(Math.abs(cash))}。</span>`;
		} else {
			return `一次没有持久影响的事件。`;
		}
	}

	function vignetteDevotion(vignette) {
		slave.devotion += 1 * vignette.effect;

		if (vignette.effect > 0) {
			if (slave.devotion > 50) {
				return `<span class="devotion inc">增加${his}对你的忠诚。</span>`;
			} else if (slave.devotion >= 20) {
				return `<span class="devotion inc">增加${his}对你的接纳。</span>`;
			} else if (slave.devotion >= -20) {
				return `<span class="devotion inc">减少${his}对你的厌恶。</span>`;
			} else {
				return `<span class="devotion inc">减少${his}对你的仇恨。</span>`;
			}
		} else if (vignette.effect < 0) {
			if (slave.devotion > 50) {
				return `<span class="devotion dec">降低${his}对你的忠诚。</span>`;
			} else if (slave.devotion >= 20) {
				return `<span class="devotion dec">降低${his}对你的接纳。</span>`;
			} else if (slave.devotion >= -20) {
				return `<span class="devotion dec">加深${his}对你的厌恶。</span>`;
			} else {
				return `<span class="devotion dec">加深${his}对你的仇恨。</span>`;
			}
		} else {
			return `一次没有持久影响的事件。`;
		}
	}

	function vignetteTrust(vignette) {
		slave.trust += 1 * vignette.effect;

		if (vignette.effect > 0) {
			if (slave.trust > 20) {
				return `<span class="trust inc">增加了${his}对你的信任。</span>`;
			} else if (slave.trust >= -20) {
				return `<span class="trust inc">减轻了${his}对你的恐惧。</span>`;
			} else {
				return `<span class="trust inc">减轻了${his}对你的惊惧。</span>`;
			}
		} else if (vignette.effect < 0) {
			if (slave.trust > 20) {
				return `<span class="trust dec">降低了${his}对你的信任。</span>`;
			} else if (slave.trust >= -20) {
				return `<span class="trust dec">增加了${his}对你的恐惧。</span>`;
			} else {
				return `<span class="trust dec">增加了${his}对你的惊惧。</span>`;
			}
		} else {
			return `一次没有持久影响的事件。`;
		}
	}

	function vignetteHealth(vignette) {
		if (vignette.effect > 0) {
			improveCondition(slave, 2 * vignette.effect);

			return `<span class="reputation inc">改善${his}的健康。</span>`;
		} else if (vignette.effect < 0) {
			healthDamage(slave, 2 * vignette.effect);

			return `<span class="reputation dec">影响${his}的健康。</span>`;
		} else {
			return `一次没有持久影响的事件。`;
		}
	}

	function vignetteReputation(vignette) {
		const FResultNumber = FResult(slave);

		repX(Math.trunc(FResultNumber * vignette.effect * 0.1), "vignette", slave);
		incomeStats.rep += Math.trunc(FResultNumber * vignette.effect * 0.1);

		if (vignette.effect > 0) {
			return `<span class="reputation inc">让你赢得了一点声望。</span>`;
		} else if (vignette.effect < 0) {
			return `<span class="reputation dec">让你失去一点声望。</span>`;
		} else {
			return `一次没有持久影响的事件。`;
		}
	}
};
