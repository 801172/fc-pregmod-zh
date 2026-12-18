/**
 * @param {FC.SlaveState} slave
 * @returns {string}
 */

// TODO: redo this
/**
 * @param {FC.SlaveState} slave
 * @returns {string}
 */
App.SlaveAssignment.nanny = function(slave) {
	const {he, him, his, He, His} = getPronouns(slave);
	const child = `child${V.nurseryChildren > 0 ? `ren` : ``}`;

	let t = `works as a nanny. ${He} ${V.nurseryChildren
		? `looks after the ${child} in ${V.nurseryName}, 确保他们的需求得到满足，并且他们被培养成 ${V.nurseryChildren === 1
			? `a good future slave`
			: `good future slaves`}`
		: `keeps ${V.nurseryName} 整洁有序，以备有朝一日为孩子们提供支撑`}. `;

	t += nannyEffort(slave);
	t += nannyRelationship(slave);
	t += nannyCareer(slave);
	t += nannyFetish(slave);
	t += nannyEnergy(slave);
	t += nannyVision(slave);
	t += nannyVignettes(slave);
	t += matronEffects(slave);

	return t;

	/**
	 * @param {FC.SlaveState} slave
	 * @returns {string}
	 */
	function nannyEffort(slave) {
		let t = '';

		t += ` ${He} is `;
		if (slave.trust < -20) {
			t += `害怕惩罚，工作非常努力, <span class="cash inc">reducing the upkeep</span> of ${V.nurseryName}${V.nurseryChildren ? ` and the children within` : ``}.`;
		} else if (slave.devotion <= 20) {
			t += `犹豫不决，需要你的其他奴隶主动要求${his}服务，且仅略微<span class="cash inc">降低你奴隶的维护费</span>。`;
		} else if (slave.devotion <= 50) {
			t += `顺从，为你的其他奴隶提供 ${his} 服务，并适度地 <span class="cash inc">降低你奴隶的维护费</span>。`;
		} else if (slave.devotion <= 95) {
			t += `忠诚，乐于为你的其他奴隶提供 ${his} 服务，并且 <span class="cash inc">降低你奴隶的维护费</span>。`;
		} else {
			t += `如此乐于服务你的其他奴隶，以至于${he}常常在他们意识到自己有需求之前就满足了他们，并大大<span class="cash inc">降低</span>你奴隶的维护成本。`;
		}

		return t;
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @returns {string}
	 */
	function nannyRelationship(slave) {
		let t = '';

		// TODO:
		if (slave.relationship === -2) {
			t += `由于对你有${his}的情感羁绊，${He}尽${his}最大努力照看处于${his}照料下的${child}。`;
		} else if (slave.relationship === -3 && slave.devotion > 50) {
			t += ` ${He} 尽 ${his} 最大努力成为完美的照料者，使 ${him} 成为出色的保姆。`;
		}

		return t;
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @returns {string}
	 */
	function nannyCareer(slave) {
		let t = '';

		// TODO:
		if (App.Data.Careers.General.servant.includes(slave.career)) {
			t += ` ${He}在${he}成为奴隶之前，从${his}的生活中获得了照看孩子的经验，使${him}更有效。`;
		} else if (slave.skill.servant >= Constant.MASTERED_XP) {
			t += ` ${He} 在为你工作期间积累了保姆经验，使 ${him} 更加称职。`;
		} else {
			if (slave.fetish !== Fetish.MINDBROKEN) {
				slave.skill.servant += jsRandom(1, 3 + Math.floor(slave.devotion / 15) + Math.floor((slave.intelligence + slave.intelligenceImplant) / 15));
			}
		}

		return t;
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @returns {string}
	 */
	function nannyFetish(slave) {
		let t = '';

		// TODO:
		if (slave.fetishStrength > 60) {
			if (slave.fetish === Fetish.SUBMISSIVE && slave.fetishKnown === 1) {
				t += ` ${His}天生的顺从倾向提高了${his}的效果。`;
			} else if (slave.fetishKnown === 1 && slave.fetish === Fetish.DOM) {
				t += ` ${His}对支配的性欲降低了${his}的效果。`;
			}
		}

		return t;
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @returns {string}
	 */
	function nannyEnergy(slave) {
		let t = '';

		// TODO:
		if (slave.energy < 20) {
			t += ` ${His} 的冷漠让 ${him} 能无视 ${him} 周围的所有性交，使 ${him} 非常高效。`;
		} else if (slave.energy < 40) {
			t += ` ${His}的低性欲使${him}不会因${him}周围到处发生的性交而过于分心，从而使${him}更有效率。`;
		}

		return t;
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @returns {string}
	 */
	function nannyVision(slave) {
		let t = '';

		// TODO:
		if (!canSeePerfectly(slave)) {
			t += ` ${His}视力不好，使${him}成为更差的保姆。`;
		}

		return t;
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @returns {string}
	 */
	function nannyVignettes(slave) {
		let t = '';
		if (V.showVignettes === 1 && (slave.assignment === window.Job.NURSERY)) {
			const vignette = GetVignette(slave);
			t += ` <u>本周</u> ${vignette.text} `;
			if (vignette.type === "cash") {
				let modifier = FResult(slave);
				if (vignette.effect > 0) {
					t += `<span class="cash inc">让你额外多出${cashFormat(Math.trunc(modifier * vignette.effect))}。</span>`;
					cashX(Math.trunc(modifier * vignette.effect), "slaveAssignmentNurseryVign", slave);
				} else if (vignette.effect < 0) {
					t += `<span class="cash dec">失去你${cashFormat(Math.abs(Math.trunc(modifier * vignette.effect)))}。</span>`;
					cashX(forceNeg(Math.trunc(modifier * vignette.effect)), "slaveAssignmentNurseryVign", slave);
				} else {
					t += `一次没有持久影响的事件。`;
				}
			} else if (vignette.type === "devotion") {
				if (vignette.effect > 0) {
					if (slave.devotion > 50) {
						t += `<span class="devotion inc">增加${his}对你的忠诚。</span>`;
					} else if (slave.devotion >= -20) {
						t += `<span class="devotion inc">增加${his}对你的接纳。</span>`;
					} else if (slave.devotion > -10) {
						t += `<span class="devotion inc">减少${his}对你的厌恶。</span>`;
					} else {
						t += `<span class="devotion inc">减少${his}对你的仇恨。</span>`;
					}
				} else if (vignette.effect < 0) {
					if (slave.devotion > 50) {
						t += `<span class="devotion dec">降低${his}对你的忠诚。</span>`;
					} else if (slave.devotion >= -20) {
						t += `<span class="devotion dec">降低${his}对你的接纳。</span>`;
					} else if (slave.devotion > -10) {
						t += `<span class="devotion dec">加深${his}对你的厌恶。</span>`;
					} else {
						t += `<span class="devotion dec">加深${his}对你的仇恨。</span>`;
					}
				} else {
					t += `一次没有持久影响的事件。`;
				}
				slave.devotion += (1 * vignette.effect);
			} else if (vignette.type === "trust") {
				if (vignette.effect > 0) {
					if (slave.trust > 20) {
						t += `<span class="trust inc">增加了${his}对你的信任。</span>`;
					} else if (slave.trust > -10) {
						t += `<span class="trust inc">减轻了${his}对你的恐惧。</span>`;
					} else {
						t += `<span class="trust inc">减轻了${his}对你的惊惧。</span>`;
					}
				} else if (vignette.effect < 0) {
					if (slave.trust > 20) {
						t += `<span class="trust dec">降低了${his}对你的信任。</span>`;
					} else if (slave.trust >= -20) {
						t += `<span class="trust dec">增加了${his}对你的恐惧。</span>`;
					} else {
						t += `<span class="trust dec">增加了${his}对你的惊惧。</span>`;
					}
				} else {
					t += `一次没有持久影响的事件。`;
				}
				slave.trust += (1 * vignette.effect);
			} else if (vignette.type === "health") {
				if (vignette.effect > 0) {
					t += `<span class="health inc">改善${his}的健康。</span>`;
				} else if (vignette.effect < 0) {
					t += `<span class="health dec">影响${his}的健康。</span>`;
				} else {
					t += `一次没有持久影响的事件。`;
				}
				improveCondition(slave, 2 * vignette.effect);
			} else if (vignette.type === "rep") {
				let modifier = FResult(slave);
				if (vignette.effect > 0) {
					t += `<span class="reputation inc">让你赢得了一点声望。</span>`;
				} else if (vignette.effect < 0) {
					t += `<span class="reputation dec">让你失去一点声望。</span>`;
				} else {
					t += `一次没有持久影响的事件。`;
				}
				repX((modifier * vignette.effect * 0.1), "vignette", slave);
			}
		}
		return t;
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @returns {string}
	 */
	function matronEffects(slave) {
		let t = '';

		if (V.MatronID) {
			t += `在那里，${he}受益于${S.Matron.slaveName}的`;
			if (S.Matron.physicalAge < 21) {
				t += `youthful energy`;
			} else {
				t += `care`;
			}
			if (S.Matron.skill.oral) { // TODO: keep this? replace with something else?
				t += ` and talented tongue`;
			}
			t += `. `;
		}

		return t;
	}
};
