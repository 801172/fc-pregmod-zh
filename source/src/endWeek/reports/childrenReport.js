/**
 * Details week-to-week changes in children in the Nursery
 * @returns {FC.EndWeek.FacilityReport}
 */
App.Facilities.Nursery.childrenReport = function childrenReport() {
	const frag = new DocumentFragment();

	const Matron = S.Matron;
	const nannies = App.Utils.sortedEmployees(App.Entity.facilities.nursery);
	const NL = App.Entity.facilities.nursery.employeesIDs().size;
	const CL = infantCount();

	const medianNannyIntelligence = NL ? findMedianNannyIntelligence() : null;
	const medianNannyIntelligenceImplant = NL ? findMedianNannyIntelligenceImplant() : null;

	for (const child of getInfants().values()) {
		const childDiv = App.UI.DOM.appendNewElement("div", frag, '', ["child-section"]);

		childDiv.append(childGrowTime(child));

		if (child.actualAge >= 3) {
			if (Matron) {
				if (Matron.fetish !== Fetish.NONE) {
					childDiv.append(matronFetishEffects(child));
				}

				childDiv.append(matronEducationEffects(child));
			}

			if (NL > 0) {
				const randomNanny = NL > 1 ? jsRandom(0, nannies.length - 1) : 0;
				const nanny = nannies[randomNanny];

				if (nanny.fetish !== Fetish.NONE) {
					childDiv.append(nannyFetishEffects(child, nanny));
				}

				childDiv.append(nannyEducationEffects(child));
			}

			if (childrenOverTargetAge() > 1) {
				childDiv.append(childFriendshipRivalries(child));
			}

			// TODO: rework these entirely
			if (Matron || NL > 0) {
				childDiv.appendChild(weightRulesEffects(child));
				childDiv.appendChild(musclesRulesEffects(child));
			}
		} else {
			// TODO:
		}
	}

	/**
	 * @param {FC.InfantState} child
	 * @returns {string}
	 */
	function matronFetishEffects(child) {
		const chance = jsRandom(1, 100);

		if ((chance > 90 && child.fetish === Fetish.NONE) || chance > 95) {
			child.fetish = Matron.fetish;

			return `${child.slaveName} 从 ${Matron.slaveName} 以及 ${newChildFetish(child.fetish)} 那里得到了一些启发。 `;
		}
		return ``;
	}

	/**
	 * @param {FC.InfantState} child
	 * @returns {string|HTMLSpanElement}
	 */
	function matronEducationEffects(child) {
		// TODO: expand this
		const {he, him, his} = getPronouns(Matron);

		const theChildren = CL > 1 ? `the children` : `${child.slaveName}`;

		if (Matron.intelligence + Matron.intelligenceImplant > 65) {
			child.intelligenceImplant += 3;

			return `${Matron.slaveName}如此聪明且受过良好教育，${he}能够非常有效地教导${theChildren}，因此 ${CL > 1 ? `they gradually grow` : `${child.slaveName} gradually grows`} smarter. `;
		} else if (Matron.intelligenceImplant > 20) {
			child.intelligenceImplant += 2;

			return `${Matron.slaveName}的学识弥补了${he}不够聪明这一点，使${him}能够相当有效地教导${theChildren}，因此${CL > 1 ? `they grow` : `${child.slaveName} grows`} a bit smarter. `;
		} else if (Matron.intelligence > 50) {
			child.intelligenceImplant += 2;

			return `尽管${Matron.slaveName}几乎没有受过正规教育，但${his}天生的才华使${him}能够相当有效地教导${theChildren}，因此${CL > 1 ? `they grow` : `${child.slaveName} grows`} a bit smarter. `;
		} else {
			const totalSpan = App.UI.DOM.makeElement("span", `${Matron.slaveName}不太聪明，也没受过良好教育，`);
			const damageSpan = App.UI.DOM.makeElement("span", `损害了 ${theChildren} 所接受的实际教育。`, ["red"]);

			child.intelligenceImplant--;

			totalSpan.appendChild(damageSpan);

			return totalSpan;
		}
	}

	/**
	 * @param {FC.InfantState} child
	 * @param {FC.SlaveState} slave
	 * @returns {string}
	 */
	function nannyFetishEffects(child, slave) {
		const {he} = getPronouns(child);
		const chance = jsRandom(1, 100);

		if (chance > 85) {
			if (child.fetish === Fetish.NONE) {
				child.fetish = slave.fetish;

				return `${slave.slaveName}给${child.slaveName}留下了相当深的印象，而且${he} ${newChildFetish(child.fetish)}。`;
			} else {
				if (chance > 90) {
					child.fetish = slave.fetish;

					return `${child.slaveName} 似乎已经效仿了${slave.slaveName}的榜样，而且${newChildFetish(child.fetish)}。`;
				}
			}
		}
		return ``;
	}

	/**
	 * @param {FC.InfantState} child
	 * @returns {string}
	 */
	function nannyEducationEffects(child) {
		// TODO: redo this entire section
		// TODO: expand this
		const firstNanny = nannies[0];
		const theNanniesAre = NL > 1 ? `保姆大多是` : `${firstNanny.slaveName} is`;
		const theChildren = CL > 1 ? `the children` : child.slaveName;

		if (medianNannyIntelligence + medianNannyIntelligenceImplant > 65) {
			child.intelligenceImplant += 3;

			return `${theNanniesAre}非常聪明且受过良好教育，能够非常有效地教导${theChildren}。`;
		} else if (medianNannyIntelligence > 50) {
			child.intelligenceImplant += 2;

			return `${theNanniesAre}非常聪明，能够相当有效地教导${theChildren}。`;
		} else if (medianNannyIntelligenceImplant > 25) {
			child.intelligenceImplant += 2;

			return `${theNanniesAre}受过良好教育，能够相当有效地教导${theChildren}。`;
		} else if (medianNannyIntelligenceImplant > 15) {
			child.intelligenceImplant++;

			return `${theNanniesAre}受过良好教育，能够相当有效地教导${theChildren}。 `;
		}
		return ``;
	}

	/**
	 * @param {FC.InfantState} child
	 * @returns {HTMLSpanElement}
	 */
	function weightRulesEffects(child) {
		// TODO: redo this entire section
		// TODO: double check these classes, make sure they make sense
		const span = document.createElement("span");
		const {he, He, His} = getPronouns(child);

		if (V.nurseryWeight) {
			const firstNanny = NL > 0 ? nannies[0] : null;
			const caretaker = Matron ? Matron.slaveName : NL > 1 ? `A nanny` : firstNanny.slaveName;

			if (V.nurseryWeightSetting === 1) {
				const weightSpan = App.UI.DOM.makeElement("span", 'rapid weight gain.', ["health", "dec"]);

				if (child.weight < 200) {
					child.weight += 5;
				}

				span.append(`${He} 被喂食了过量的食物，导致 `, weightSpan);
			} else if (V.nurseryWeightSetting === 2) {
				const weightSpan = App.UI.DOM.makeElement("span", `减少${he}吃的食物量。`, ["improvement"]);

				if (child.weight > 10) {
					child.weight--;

					span.append(`${caretaker}注意到${he}超重，并且 `, weightSpan);
				} else if (child.weight <= -10) {
					const weightSpan = App.UI.DOM.makeElement("span", `增加${he}进食的食物量。 `, ["improvement"]);

					child.weight++;

					span.append(`${caretaker}注意到${he}体重不足，并且 `, weightSpan);
				} else {
					const weightSpan = App.UI.DOM.makeElement("span", '目前体重健康；', ["change", "positive"]);

					span.append(`${He} is `, weightSpan, ` 将努力维持它。 `);
				}
			} else if (V.nurseryWeightSetting === 0) {
				if (child.weight > -20) {
					const weightSpan = App.UI.DOM.makeElement("span", '迅速减掉增加的体重。', ["health", "dec"]);

					child.weight -= 40;

					span.append(`${His} developing body `, weightSpan);
				}
			}
		} else {
			if (child.weight > -20) {
				const weightSpan = App.UI.DOM.makeElement("span", '迅速减掉增加的体重。 ', ["health", "dec"]);

				child.weight -= 40;

				span.append(`${His} developing body `, weightSpan);
			}
		}

		return span;
	}

	/**
	 * @param {FC.InfantState} child
	 * @returns {HTMLDivElement}
	 */
	function musclesRulesEffects(child) {
		const div = document.createElement("div");

		// TODO: rewrite these
		// FIXME: this entire section needs a rewrite - numbers and text don't line up at all
		if (V.nurseryMuscles) {
			const firstNanny = NL > 0 ? nannies[0] : null;
			const caretaker = Matron ? Matron.slaveName : NL > 1 ? `A nanny` : firstNanny.slaveName;
			const {His, He, he} = getPronouns(child);

			const muscleSpan = App.UI.DOM.makeElement("span", 'rapid muscle development. ', ["improvement"]);

			div.append(`${He} 正在尽可能频繁地锻炼，结果是 `, muscleSpan);

			if (V.nurseryMusclesSetting === 2) {
				const muscleSpan = App.UI.DOM.makeElement("span", `decreases the amount of exercise ${he} 获得。 `, ["improvement"]);

				if (child.muscles > 100) {
					child.muscles -= 5;
				}

				div.append(`${caretaker} notices ${he} is overly muscular and `, muscleSpan);
			} else if (V.nurseryMusclesSetting === 1) {
				if (child.muscles < -10) {
					const muscleSpan = App.UI.DOM.makeElement("span", `increases the amount of exercise ${he} 获得。 `, ["improvement"]);

					child.muscles--;

					div.append(`${caretaker} notices ${he} is weak and `, muscleSpan);
				} else if (child.muscles > 10) {
					const muscleSpan = App.UI.DOM.makeElement("span", 'a healthy musculature;', ["change", "positive"]);

					child.muscles++;

					div.append(`${He} has `, muscleSpan, ` 将努力维持它。 `);
				} else {
					const muscleSpan = App.UI.DOM.makeElement("span", '迅速失去已获得的肌肉。', ["health", "dec"]);

					div.append(`${His} developing body `, muscleSpan);
				}
			} else if (V.nurseryMusclesSetting === 0) {
				const muscleSpan = App.UI.DOM.makeElement("span", '迅速失去已获得的肌肉。', ["health", "dec"]);

				if (child.muscles > 100) {
					child.muscles -= 40;
					div.append(`${His} developing body `, muscleSpan);
				}
			}
		}

		return div;
	}

	/**
	 * @param {FC.InfantState} child
	 * @returns {DocumentFragment}
	 */
	function childFriendshipRivalries(child) {
		const el = new DocumentFragment();
		const cribsFiltered = getInfants().filter(c => c.ID !== child.ID);

		for (const target of cribsFiltered.values()) {
			const becomeFriends = () => `${child.slaveName} and ${target.slaveName} 发现彼此的共通之处比原先以为的更多，并成了朋友。 `;
			const becomeRivals = () => `${child.slaveName} and ${target.slaveName} have more differences between them than they could put aside and have become rivals. `;
			const haveSameFetish = () => child.fetish === target.fetish && child.fetish !== Fetish.NONE;
			const haveSameBehavioralQuirk = () => child.behavioralQuirk && child.behavioralQuirk === target.behavioralQuirk && child.behavioralQuirk !== BehavioralQuirk.NONE;
			const haveSameSexualQuirk = () => child.sexualQuirk && child.sexualQuirk === target.sexualQuirk && child.sexualQuirk !== SexualQuirk.NONE;

			const div = document.createElement("div");

			const {his} = getPronouns(target);
			const chance = jsRandom(1, 100);

			let friend = 0;
			let rival = 0;

			if (target.actualAge >= 3) {
				if (haveSameFetish()) {
					div.append(`${sameFetish(child, target)}, 这一共同点让她们建立了感情。 `);

					friend++;
				}

				if (haveSameBehavioralQuirk()) {	// TODO:
					div.append(`自从 ${sameBehavioralQuirk(child, target)}, 他们学会了稍微更好地相处。 `);

					friend++;
				}

				if (haveSameSexualQuirk()) {
					div.append(`Because ${sameSexualQuirk(child, target, haveSameBehavioralQuirk())}, the two grow a bit closer. `);

					friend++;
				}

				if (target.fetish === Fetish.SADIST || target.fetish === Fetish.DOM) {
					div.append(`${target.slaveName} is a ${target.fetish}, and ${child.slaveName} is often ${his} target, which ${child.slaveName} doesn't particularly like. `);

					rival++;
				} else if (child.fetish === Fetish.SADIST || child.fetish === Fetish.DOM) {
					div.append(`${child.slaveName} is a ${child.fetish}, and ${target.slaveName} is often ${his} target, which ${target.slaveName} doesn't particularly like. `);

					rival++;
				}

				if (areRelated(child, target) || areCousins(child, target)) {
					if (areRelated(child, target)) {
						if (rival) {
							div.append(`${child.slaveName} and ${target.slaveName} 是兄弟姐妹，很难真正一直生彼此的气，而且他们多少会化解分歧。 `);

							friend += 2;
						} else {
							div.append(`${child.slaveName} and ${target.slaveName} 是兄弟姐妹，这一事实让他们更加亲密。 `);

							friend += 2;
						}
					} else {
						if (rival) {
							div.append(`${child.slaveName} and ${target.slaveName} 是表亲，彼此很难真正生对方的气，而且多少会和好如初。 `);

							friend++;
						} else {
							div.append(`${child.slaveName} and ${target.slaveName} 是表亲，这一事实让他们更加亲近。 `);

							friend++;
						}
					}
				}

				if (friend) {
					if (rival) {
						if (friend > rival && child.relationshipTarget !== target.ID) {
							if (chance > 75) {
								div.append(becomeFriends());

								child.relationship = 1;
								child.relationshipTarget = target.ID;

								target.relationship = 1;
								target.relationshipTarget = child.ID;
							}
						}
					} else {
						if (chance > 60) {
							div.append(becomeRivals());

							child.relationship = 1;
							child.relationshipTarget = target.ID;

							target.relationship = 1;
							target.relationshipTarget = child.ID;
						}
					}
				}

				if (rival) {
					if (friend) {
						if (rival > friend) {
							if (chance > 75) {
								div.append(becomeRivals());
							}
						}
					} else {
						if (chance > 60) {
							div.append(becomeFriends());
						}
					}
				}
			}

			el.append(div);
		}
		return el;

		/**
		 * @param {FC.InfantState} child
		 * @param {FC.InfantState} target
		 * @returns {string}
		 */
		function sameFetish(child, target) {
			switch (child.fetish) {
				case Fetish.SUBMISSIVE:
					return `${child.slaveName} and ${target.slaveName} are both sexually submissive`;
				case Fetish.CUMSLUT:
					return `Neither ${child.slaveName} nor ${target.slaveName} can get enough cum`;
				case Fetish.HUMILIATION:
					return `二者 ${child.slaveName} and ${target.slaveName} have a fetish for humiliation`;
				case Fetish.BUTTSLUT:
					return `Neither ${child.slaveName} nor ${target.slaveName} can get enough assplay`;
				case Fetish.BOOBS:
					return `${child.slaveName} and ${target.slaveName} both love breastplay`;
				case Fetish.SADIST:
					return `二者 ${child.slaveName} are ${target.slaveName} are sadists`;
				case Fetish.MASOCHIST:
					return `${child.slaveName} and ${target.slaveName} are both masochists`;
				case Fetish.DOM:
					return `二者 ${child.slaveName} and ${target.slaveName} are sexually dominant`;
				case Fetish.PREGNANCY:
					return `The idea of pregnancy titillates both ${child.slaveName} and ${target.slaveName}`;
				default:
					throw Error(`Unexpected .fetish value of "${child.fetish}" in sameFetish(). 请报告此问题。`);
			}
		}

		/**
		 * @param {FC.InfantState} child
		 * @param {FC.InfantState} target
		 * @returns {string}
		 */
		function sameBehavioralQuirk(child, target) {
			switch (child.behavioralQuirk) {
				case BehavioralQuirk.CONFIDENT:
					return `${child.slaveName} and ${target.slaveName} are both naturally confident`;
				case BehavioralQuirk.CUTTING:
					return `both ${child.slaveName} and ${target.slaveName} have a cutting wit about them`;
				case BehavioralQuirk.FUNNY:
					return `${child.slaveName} and ${target.slaveName} can both make the other laugh`;
				case BehavioralQuirk.FITNESS:
					return `${child.slaveName} and ${target.slaveName} 都喜欢努力保持身材`;
				case BehavioralQuirk.ADORESWOMEN:
					return `${child.slaveName} and ${target.slaveName} both adore women`;
				case BehavioralQuirk.ADORESMEN:
					return `both ${child.slaveName} are ${target.slaveName} adore men`;
				case BehavioralQuirk.INSECURE:
					return `${child.slaveName} and ${target.slaveName} are both equally insecure`;
				case BehavioralQuirk.SINFUL:
					return `both ${child.slaveName} and ${target.slaveName} love breaking cultural and religious mores`;
				case BehavioralQuirk.ADVOCATE:
					return `${child.slaveName} and ${target.slaveName} 都能为奴隶制提出有力的论据`;
				default:
					throw Error(`Unexpected .behavioralQuirk value of "${child.behavioralQuirk}" in sameBehavioralQuirk(). 请报告此问题。`);
			}
		}

		// TODO: incorporate minimumSlaveAge
		/**
		 * @param {FC.InfantState} child
		 * @param {FC.InfantState} target
		 * @param {boolean} [sameQuirk=false]
		 * @returns {string}
		 */
		function sameSexualQuirk(child, target, sameQuirk = false) {
			switch (child.sexualQuirk) {
				case SexualQuirk.GAGFUCK:
					return `${sameQuirk ? `the two also` : `${child.slaveName} and ${target.slaveName} both`} love having their little throats fucked`;
				case SexualQuirk.PAINAL:
					return `${sameQuirk ? `neither` : `neither ${child.slaveName} nor ${target.slaveName}`} can get enough painal`;
				case SexualQuirk.STRUGGLE:
					return `${sameQuirk ? `the two also` : `${child.slaveName} and ${target.slaveName} both`} 喜欢在性爱中挣扎反抗`;
				case SexualQuirk.TEASE:
					return `${sameQuirk ? `the two are also both teases` : `${child.slaveName} and ${target.slaveName} are both teases`}`;
				case SexualQuirk.ROMANTIC:
					return `${sameQuirk ? `the two also` : `${child.slaveName} and ${target.slaveName} both`} 以浪漫的视角看待世界`;
				case SexualQuirk.PERVERT:
					return `${sameQuirk ? `the two are also` : `${child.slaveName} and ${target.slaveName} are both`} big-time perverts`;
				case SexualQuirk.CARING:
					return `${sameQuirk ? `the two also` : `${child.slaveName} and ${target.slaveName} both`} care about their partners`;
				case SexualQuirk.UNFLINCHING:
					return `${sameQuirk ? `the two can also` : `${child.slaveName} and ${target.slaveName} can both`} 能承受伴侣可能对他们施加的一切 `;
				case SexualQuirk.SIZEQUEEN:
					return `${sameQuirk ? `the two also` : `${child.slaveName} and ${target.slaveName} both`} have a love for huge cock`;
				default:
					throw Error(`Unexpected .sexualQuirk value of "${child.sexualQuirk}" in sameSexualQuirk(). 请报告此问题。`);
			}
		}
	}

	/**
	 * @param {FC.Fetish} [fetish="none"]
	 * @returns {string}
	 */
	function newChildFetish(fetish = "none") {
		switch (fetish) {
			case Fetish.SUBMISSIVE:
				return `is now sexually submissive`;
			case Fetish.CUMSLUT:
				return `is now a cumslut`;
			case Fetish.HUMILIATION:
				return `now has a fetish for humiliation`;
			case Fetish.BUTTSLUT:
				return `is now a buttslut`;
			case Fetish.BOOBS:
				return `现在对一切与乳房相关的事物产生了恋物癖`;
			case Fetish.SADIST:
				return `now gets off on causing pain`;
			case Fetish.MASOCHIST:
				return `now gets off on pain`;
			case Fetish.DOM:
				return `is now very sexually dominant`;
			case Fetish.PREGNANCY:
				return `对一切与怀孕相关的事物产生了迷恋`;
			case Fetish.BESTIALITY:
				return `对被动物操产生了迷恋`;
			default:
				throw Error(`Unexpected .fetish value of "${fetish}" in newChildFetish(). 请报告此问题。`);
		}
	}

	/**
	 * @param {FC.InfantState} child
	 * @returns {HTMLSpanElement}
	 */
	function childGrowTime(child) {
		const nameSpan = App.UI.DOM.makeElement("span", child.slaveName, ["pink"]);
		const limeSpan = App.UI.DOM.makeElement("span", 'ready for release.', ["lime"]);
		const mainSpan = document.createElement("span");

		const {He} = getPronouns(child);

		if (child.growTime > 0) {
			mainSpan.append(nameSpan, ` is growing steadily. ${He} 距离释放大约还需 ${years(child.growTime)}. `);
		} else {
			mainSpan.append(nameSpan, ' is ', limeSpan, ` ${He}将应您的要求从${V.nurseryName}身上移除。 `);
		}

		return mainSpan;
	}

	/** @returns {number} */
	function findMedianNannyIntelligence() {
		return median(nannies.map(n => n.intelligence));
	}

	/** @returns {number} */
	function findMedianNannyIntelligenceImplant() {
		return median(nannies.map(n => n.intelligenceImplant));
	}

	/**
	 * Returns the number of children over the target age in the Nursery.
	 * @param {number} [targetAge=3]
	 */
	function childrenOverTargetAge(targetAge = 3) {
		return getInfants().filter(c => c.actualAge >= targetAge).size;
	}

	return {
		before: frag,
		slaves: [],
		after: new DocumentFragment(),
	};
};
