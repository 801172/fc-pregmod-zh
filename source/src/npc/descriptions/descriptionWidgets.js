// cSpell:ignore neotenous, Immob

/**
 * @param {FC.SlaveState} slave
 * @returns {string} Slave's nails
 */
App.Desc.nails = function(slave) {
	const {He, His, his} = getPronouns(slave);
	if (!hasAnyArms(slave)) {
		return `${He} 没有手，因此也没有指甲。`;
	} else if (slave.nails === 1) {
		return `${His} nails are long and elegant.`;
	} else if (slave.nails === 2) {
		return `${His} nails are color-coordinated with ${his} ${slave.hColor} hair.`;
	} else if (slave.nails === 3) {
		return `${His} 指甲尖锐，呈爪状。`;
	} else if (slave.nails === 4) {
		return `${His} 指甲明亮闪耀。`;
	} else if (slave.nails === 5) {
		return `${His} 指甲又长又俗艳，是站街女式的风格。`;
	} else if (slave.nails === 6) {
		return `${His} 指甲鲜艳夺目。`;
	} else if (slave.nails === 7) {
		return `${His} 指甲鲜艳夺目，颜色与 ${his} ${slave.hColor} hair.`;
	} else if (slave.nails === 8) {
		return `${His} 指甲闪亮，呈金属质感。`;
	} else if (slave.nails === 9) {
		return `${His} 指甲闪亮、呈金属质感，并且与……颜色相配 ${his} ${slave.hColor} hair.`;
	} else {
		return `${His} nails are neatly clipped.`;
	}
};

/**
 * @param {FC.SlaveState} slave
 * @returns {string} Slave's makeup
 */
App.Desc.makeup = function(slave) {
	const {He, His, his} = getPronouns(slave);
	if (slave.makeup === 1) {
		return `${He}化着淡妆。`;
	} else if (slave.makeup === 2) {
		return `${He}化着昂贵奢华的妆容。`;
	} else if (slave.makeup === 3) {
		return `${His}的妆容与${his}的${slave.hColor}色头发色调相配。`;
	} else if (slave.makeup === 4) {
		return `${He}化着典型而俗艳的站街女妆容。`;
	} else if (slave.makeup === 5) {
		return `${He}化着惹眼的霓虹妆。`;
	} else if (slave.makeup === 6) {
		return `${His} 的霓虹妆容与 ${his} ${slave.hColor} 头发颜色相协调。`;
	} else if (slave.makeup === 7) {
		return `${He}化着昂贵、带金属光泽的妆容。`;
	} else if (slave.makeup === 8) {
		return `${His}金属妆容与${his}的${slave.hColor}头发色彩相配。`;
	} else if (slave.lipsTat === "permanent makeup") {
		return `${His} 的脸看起来涂着非常厚重、性感的妆容，但仔细一看，这些妆容实际上是纹在脸上的。`;
	} else {
		return `${His} 面部未施粉黛。`;
	}
};

/**
 * @param {FC.SlaveState} slave
 * @param {DescType} descType
 * @returns {string} Slave's eyes
 */
App.Desc.eyes = function(slave, descType = DescType.NORMAL) {
	let r = ``;
	const {
		he, him, his, He, His
	} = getPronouns(slave);

	if (getBestVision(slave) === 0) {
		if (!hasAnyEyes(slave)) {
			r += `${His} gaze is empty`;
		} else if (getLeftEyeType(slave) === 2 && getRightEyeType(slave) === 2) {
			r += `${He} has ${App.Desc.eyesColor(slave, "colored glass")}`;
		} else {
			const HC = hasVisibleHeterochromia(slave) ? 1 : 0;
			if (hasBothEyes(slave)) {
				r += `${His} eyes are dull`;
			} else {
				r += `${His} eye is dull`;
			}
			if (descType === DescType.MARKET && V.PC.skill.medicine >= 50 || V.PC.skill.slaving >= 50) {
				r += `, unfocused`;
				if (HC) {
					r += `, heterochromatic,`;
				}
				r += ` and clearly nonfunctional`;
			} else {
				if (HC) {
					r += `, heterochromatic,`;
				}
				r += ` and unfocused`;
			}
		}
		r += `, `;
		if (slave.fetish === Fetish.MINDBROKEN) {
			r += `fitting for vacant expression constantly adorning ${his} face; ${he} 缺乏形成高阶思维的能力，完全依赖他人代为思考 ${him}.`;
		} else if (slave.intelligence > 95) {
			r += `but ${his} facial expressions reveal ${he} is incisive, quick, cunning; `;
			if (slave.intelligence + slave.intelligenceImplant >= 130) {
				r += `with ${his} education, ${he} is so far <span class="deepskyblue">beyond brilliant</span> that ${he} is nearly peerless. `;
			} else if (slave.intelligence + slave.intelligenceImplant <= 95) {
				r += `with ${his} miseducation, however, ${he} is merely <span class="orangered">highly intelligent.</span> `;
			} else if (slave.intelligenceImplant >= 15) {
				r += `${he} is both <span class="deepskyblue">brilliant</span> and `;
				if (slave.intelligenceImplant >= 30) {
					r += `well `;
				}
				r += `educated. `;
			} else if (slave.intelligenceImplant <= -15) {
				// placeholder as this is a technical impossibility for now
			} else {
				r += `${he} is so <span class="deepskyblue">brilliant</span> that ${his} `;
				if (slave.intelligenceImplant > 0) {
					r += `meager`;
				} else {
					r += `lack of`;
				}
				r += ` education is unimportant. `;
			}
		} else if (slave.intelligence > 50) {
			if (slave.intelligence + slave.intelligenceImplant > 95) {
				r += `but ${his} facial expressions reveal ${he} is incisive, quick, cunning; with ${his} education, ${he} can be considered <span class="deepskyblue">brilliant.</span> `;
			} else if (slave.intelligence + slave.intelligenceImplant <= 50) {
				r += `but ${his} face is alive with intelligence; with ${his} miseducation, however, ${he} performs merely <span class="orangered">above average.</span> `;
			} else if (slave.intelligenceImplant >= 15) {
				r += `but ${his} face is alive with intelligence; ${he} is both <span class="deepskyblue">highly intelligent</span> and `;
				if (slave.intelligenceImplant >= 30) {
					r += `well `;
				}
				r += `educated. `;
			} else {
				r += `but ${his} face is alive with intelligence; ${he} is so <span class="deepskyblue">highly intelligent</span> that ${his} `;
				if (slave.intelligenceImplant > 0) {
					r += `meager`;
				} else if (slave.intelligenceImplant <= -15) {
					r += `miseducation`;
				} else {
					r += `lack of`;
				}
				r += ` education is unimportant. `;
			}
		} else if (slave.intelligence > 15) {
			if (slave.intelligence + slave.intelligenceImplant > 50) {
				r += `but ${his} face is alive with intelligence; with ${his} education, ${he} can be considered <span class="deepskyblue">highly intelligent.</span> `;
			} else if (slave.intelligence + slave.intelligenceImplant <= 15) {
				r += `but ${his} facial expressions reveal ${his} cleverness; with ${his} miseducation, however, ${he} performs merely <span class="orangered">averagely.</span> `;
			} else if (slave.intelligenceImplant >= 15) {
				r += `but ${his} facial expressions reveal ${his} cleverness; ${he} is of <span class="deepskyblue">above average intelligence</span> and `;
				if (slave.intelligenceImplant >= 30) {
					r += `well `;
				}
				r += `educated. `;
			} else if (slave.intelligenceImplant <= -15) {
				r += `but ${his} facial expressions reveal ${his} cleverness; ${he} is of <span class="deepskyblue">above average intelligence</span> despite ${his} miseducation. `;
			} else {
				r += `but ${his} facial expressions reveal ${his} cleverness; ${he} is of <span class="deepskyblue">above average intelligence</span> despite being undereducated. `;
			}
		} else if (slave.intelligence >= -15) {
			if (slave.intelligence + slave.intelligenceImplant > 15) {
				r += `but ${his} facial expressions reveal ${his} cleverness; with ${his} education, ${he} can be considered of <span class="deepskyblue">above average intelligence.</span> `;
			} else if (slave.intelligence + slave.intelligenceImplant < -15) {
				r += `but ${his} facial expressions reveal ${his} alertness; with ${his} miseducation, however, ${he} exhibits <span class="orangered">below average intelligence.</span> `;
			} else if (slave.intelligenceImplant >= 15) {
				r += `but ${his} facial expressions reveal ${his} alertness; ${he} 智力中等，因为身为 `;
				if (slave.intelligenceImplant >= 30) {
					r += `well `;
				}
				r += `educated. `;
			} else if (slave.intelligenceImplant <= -15) {
				r += `but ${his} facial expressions reveal ${his} alertness; ${he} is of average intelligence even with ${his} miseducation. `;
			} else {
				r += `but ${his} facial expressions reveal ${his} alertness; ${he} 智力平平，且受教育不足。 `;
			}
		} else if (slave.intelligence >= -50) {
			if (slave.intelligence + slave.intelligenceImplant >= -15) {
				r += `but ${his} facial expressions reveal ${his} alertness; with ${his} education, ${he} 可被视为智力中等。 `;
			} else if (slave.intelligence + slave.intelligenceImplant < -50) {
				r += `but ${his} facial expressions reveal ${he} is rather dim; with ${his} miseducation, however, ${he} may as well be <span class="orangered">an idiot.</span> `;
			} else if (slave.intelligenceImplant >= 15) {
				r += `but ${his} facial expressions reveal ${he} is rather dim; ${he} is of <span class="orangered">below average intelligence</span> despite having been `;
				if (slave.intelligenceImplant >= 30) {
					r += `thoroughly `;
				}
				r += `educated. `;
			} else if (slave.intelligenceImplant <= -15) {
				r += `but ${his} facial expressions reveal ${he} is rather dim; ${he} is <span class="orangered">below average intelligence</span> before taking ${his} miseducation into account. `;
			} else {
				r += `but ${his} facial expressions reveal ${he} is rather dim; ${he} is of <span class="orangered">below average intelligence</span> and is poorly educated. `;
			}
		} else if (slave.intelligence >= -95) {
			if (slave.intelligence + slave.intelligenceImplant >= -50) {
				r += `but ${his} facial expressions reveal ${he} is rather dim; even with ${his} education, ${he} can only be considered of <span class="orangered">below average intelligence.</span> `;
			} else if (slave.intelligence + slave.intelligenceImplant < -95) {
				r += `but ${his} facial expressions reveal ${he} is as dull as ${his} eyes; with ${his} miseducation, however, ${he} may as well be <span class="orangered">a complete moron.</span> `;
			} else if (slave.intelligenceImplant >= 15) {
				r += `but ${his} facial expressions reveal ${he} is as dull as ${his} eyes; ${he} is <span class="orangered">quite stupid</span> despite having `;
				if (slave.intelligenceImplant >= 30) {
					r += `an advanced`;
				} else {
					r += `some`;
				}
				r += ` education. `;
			} else if (slave.intelligenceImplant <= -15) {
				r += `but ${his} facial expressions reveal ${he} is as dull as ${his} eyes; ${he} is <span class="orangered">so stupid</span> ${his} miseducation had little effect. `;
			} else {
				r += `but ${his} facial expressions reveal ${he} is as dull as ${his} eyes; ${he} is <span class="orangered">quite stupid</span> and ignorant. `;
			}
		} else {
			r += `不过你怀疑即便这样也不会有太大差别 ${he} could see; `;
			if (slave.intelligence + slave.intelligenceImplant >= -95) {
				r += `even with ${his} education, ${he} is still <span class="orangered">really stupid.</span>`;
			} else if (slave.intelligence + slave.intelligenceImplant < -115) {
				r += `with ${his} miseducation, ${he} may as well be <span class="orangered">brain dead</span> given how long it takes for ${him} to form a coherent thought. `;
			} else if (slave.intelligenceImplant > 0) {
				r += `${he} is <span class="orangered">a moron,</span> 但不知怎的仍记得所受教育的基础内容。 `;
			} else if (slave.intelligenceImplant <= -15) {
				r += `${he} is such <span class="orangered">a moron</span> that ${his} miseducation is completely unapparent. `;
			} else {
				r += `${he} is <span class="orangered">a moron,</span> and ignorant to boot. `;
			}
		}
	} else {
		if (slave.fetish === Fetish.MINDBROKEN) {
			r += `${His} ${App.Desc.eyesColor(slave, "", "eye", "eyes", false)} ${hasBothEyes(slave) ? "are" : "is"} dull and vacant; ${he} 缺乏进行高阶思维的能力。`;
		} else if (slave.intelligence > 95) {
			r += `${His} ${App.Desc.eyeColor(slave)}-eyed gaze is incisive, quick, cunning; `;
			if (slave.intelligence + slave.intelligenceImplant >= 130) {
				r += `with ${his} education, ${he} is so far <span class="deepskyblue">beyond brilliant</span> that ${he} is nearly peerless. `;
			} else if (slave.intelligence + slave.intelligenceImplant <= 95) {
				r += `with ${his} miseducation, however, ${he} is merely <span class="orangered">highly intelligent.</span> `;
			} else if (slave.intelligenceImplant >= 15) {
				r += `${he} is both <span class="deepskyblue">brilliant</span> and `;
				if (slave.intelligenceImplant >= 30) {
					r += `well `;
				}
				r += `educated. `;
			} else if (slave.intelligenceImplant <= -15) {
				// placeholder as this is a technical impossibility for now
			} else {
				r += `${he} is so <span class="deepskyblue">brilliant</span> that ${his} `;
				if (slave.intelligenceImplant > 0) {
					r += `meager`;
				} else {
					r += `lack of`;
				}
				r += ` education is unimportant. `;
			}
		} else if (slave.intelligence > 50) {
			if (slave.intelligence + slave.intelligenceImplant > 95) {
				r += `${His} ${App.Desc.eyeColor(slave)}-eyed gaze is incisive, quick, cunning; with ${his} education, ${he} can be considered <span class="deepskyblue">brilliant.</span> `;
			} else if (slave.intelligence + slave.intelligenceImplant <= 50) {
				r += `${His} ${App.Desc.eyesColor(slave, "", "eye", "eyes", false)} ${hasBothEyes(slave) ? "are" : "is"} alive with intelligence; with ${his} miseducation, however, ${he} performs merely <span class="orangered">above average.</span> `;
			} else if (slave.intelligenceImplant >= 15) {
				r += `${His} ${App.Desc.eyesColor(slave, "", "eye", "eyes", false)} ${hasBothEyes(slave) ? "are" : "is"} alive with intelligence; ${he} is both <span class="deepskyblue">highly intelligent</span> and `;
				if (slave.intelligenceImplant >= 30) {
					r += `well `;
				}
				r += `educated. `;
			} else {
				r += `${His} ${App.Desc.eyesColor(slave, "", "eye", "eyes", false)} ${hasBothEyes(slave) ? "are" : "is"} alive with intelligence; ${he} is so <span class="deepskyblue">highly intelligent</span> that ${his} `;
				if (slave.intelligenceImplant > 0) {
					r += `meager`;
				} else if (slave.intelligenceImplant <= -15) {
					r += `miseducation`;
				} else {
					r += `lack of`;
				}
				r += ` education is unimportant. `;
			}
		} else if (slave.intelligence > 15) {
			r += `${His} ${App.Desc.eyesColor(slave, "", "eye", "eyes", false)} ${hasBothEyes(slave) ? "are" : "is"} `;
			if (slave.intelligence + slave.intelligenceImplant > 50) {
				r += `alive with intelligence; with ${his} education, ${he} can be considered <span class="deepskyblue">highly intelligent.</span> `;
			} else if (slave.intelligence + slave.intelligenceImplant <= 15) {
				r += `clever; with ${his} miseducation, however, ${he} performs merely <span class="orangered">averagely.</span> `;
			} else if (slave.intelligenceImplant >= 15) {
				r += `clever; ${he} is of <span class="deepskyblue">above average intelligence</span> and `;
				if (slave.intelligenceImplant >= 30) {
					r += `well `;
				}
				r += `educated. `;
			} else if (slave.intelligenceImplant <= -15) {
				r += `clever; ${he} is of <span class="deepskyblue">above average intelligence</span> despite ${his} miseducation. `;
			} else {
				r += `clever; ${he} is of <span class="deepskyblue">above average intelligence</span> despite being undereducated. `;
			}
		} else if (slave.intelligence >= -15) {
			r += `${His} ${App.Desc.eyesColor(slave, "", "eye", "eyes", false)} ${hasBothEyes(slave) ? "are" : "is"} `;
			if (slave.intelligence + slave.intelligenceImplant > 15) {
				r += `clever; with ${his} education, ${he} can be considered of <span class="deepskyblue">above average intelligence.</span> `;
			} else if (slave.intelligence + slave.intelligenceImplant < -15) {
				r += `alert; with ${his} miseducation, however, ${he} exhibits <span class="orangered">below average intelligence.</span> `;
			} else if (slave.intelligenceImplant >= 15) {
				r += `alert; ${he} 智力中等，因为身为 `;
				if (slave.intelligenceImplant >= 30) {
					r += `well `;
				}
				r += `educated. `;
			} else if (slave.intelligenceImplant <= -15) {
				r += `alert; ${he} is of average intelligence even with ${his} miseducation. `;
			} else {
				r += `alert; ${he} 智力平平，且受教育不足。 `;
			}
		} else if (slave.intelligence >= -50) {
			r += `${His} ${App.Desc.eyesColor(slave, "", "eye", "eyes", false)} ${hasBothEyes(slave) ? "are" : "is"} `;
			if (slave.intelligence + slave.intelligenceImplant >= -15) {
				r += `alert; with ${his} education, ${he} 可被视为智力中等。 `;
			} else if (slave.intelligence + slave.intelligenceImplant < -50) {
				r += `dim; with ${his} miseducation, however, ${he} may as well be <span class="orangered">an idiot.</span> `;
			} else if (slave.intelligenceImplant >= 15) {
				r += `dim; ${he} is of <span class="orangered">below average intelligence</span> despite having been `;
				if (slave.intelligenceImplant >= 30) {
					r += `thoroughly `;
				}
				r += `educated. `;
			} else if (slave.intelligenceImplant <= -15) {
				r += `dim; ${he} is <span class="orangered">below average intelligence</span> before taking ${his} miseducation into account. `;
			} else {
				r += `dim; ${he} is of <span class="orangered">below average intelligence</span> and is poorly educated. `;
			}
		} else if (slave.intelligence >= -95) {
			r += `${His} ${App.Desc.eyesColor(slave, "", "eye", "eyes", false)} ${hasBothEyes(slave) ? "are" : "is"} `;
			if (slave.intelligence + slave.intelligenceImplant >= -50) {
				r += `dim; even with ${his} education, ${he} can only be considered of <span class="orangered">below average intelligence.</span> `;
			} else if (slave.intelligence + slave.intelligenceImplant < -95) {
				r += `dull; with ${his} miseducation, however, ${he} may as well be <span class="orangered">a complete moron.</span> `;
			} else if (slave.intelligenceImplant >= 15) {
				r += `dull; ${he} is <span class="orangered">quite stupid</span> despite having `;
				if (slave.intelligenceImplant >= 30) {
					r += `an advanced`;
				} else {
					r += `some`;
				}
				r += ` education. `;
			} else if (slave.intelligenceImplant <= -15) {
				r += `dull; ${he} is <span class="orangered">so stupid</span> ${his} miseducation had little effect. `;
			} else {
				r += `dull; ${he} is <span class="orangered">quite stupid</span> and ignorant. `;
			}
		} else {
			r += `${His} ${App.Desc.eyeColor(slave)}-eyed gaze betrays near-total insensibility; `;
			if (slave.intelligence + slave.intelligenceImplant >= -95) {
				r += `even with ${his} education, ${he} is still <span class="orangered">really stupid.</span> `;
			} else if (slave.intelligence + slave.intelligenceImplant < -115) {
				r += `with ${his} miseducation, ${he} may as well be <span class="orangered">brain dead</span> given how long it takes for ${him} to form a coherent thought. `;
			} else if (slave.intelligenceImplant > 0) {
				r += `${he} is <span class="orangered">a moron,</span> 但不知怎的仍记得所受教育的基础内容。 `;
			} else if (slave.intelligenceImplant <= -15) {
				r += `${he} is such <span class="orangered">a moron</span> that ${his} miseducation is completely unapparent. `;
			} else {
				r += `${he} is <span class="orangered">a moron,</span> and ignorant to boot. `;
			}
		}
	}
	return r;
};

/**
 * @param {FC.SlaveState} slave
 * @returns {string} Slave's age and health
 */
App.Desc.ageAndHealth = function(slave) {
	"use strict";
	const H = slave.health;
	const {
		he, him, his, He, boy, woman
	} = getPronouns(slave);

	let r = ``;
	let array;
	let age;
	let birthday = "";
	if (V.seeAge !== 0) {
		if (slave.birthWeek === 51) {
			birthday = `; ${his} birthday is next week`;
		} else if (slave.birthWeek === 0) {
			birthday = `; ${his} birthday was this past week`;
		} else {
			birthday = `; ${his} birthday is in ${52 - slave.birthWeek} weeks`;
		}
	}

	if (!slave.fuckdoll) {
		if (H.health < -90) {
			r += `${He} 几乎毫无反应，显然<span class="red">健康状况极其危险。</span>`;
		} else if (H.condition < -50) {
			r += `${He}是<span class="red">非常不健康的。</span>`;
		} else if (H.condition < -20) {
			r += `${He}是<span class="red">不健康的。</span>`;
		} else if (H.condition <= 20) {
			r += `${He}处于<span class="yellow">健康状况良好。</span>`;
		} else if (H.condition <= 50) {
			r += `${He} 似乎处于<span class="green">良好的健康状态。</span>`;
		} else if (H.condition <= 90) {
			r += `${He} 似乎处于<span class="green">极佳的健康状态。</span>`;
		} else {
			r += `${He}几乎容光焕发；${he}的健康正处于绝对<span class="green">最佳状态。</span>`;
		}

		if (H.shortDamage > 5 || H.longDamage > 5 || H.condition < 0) {
			const ldc = H.longDamage > 5 || H.condition < 0 ? `,` : `.`;
			const c = H.condition < 0 ? `,` : `.`;

			let and = '';

			r += ` 仔细检查后，你注意到${he}`;

			array = [];
			if (H.shortDamage >= 100) {
				array.push(`看起来 <span class="red">惨遭蹂躏</span>，再也无法完全像 ${he} 以前那样${ldc}`);
			} else if (H.shortDamage >= 70) {
				array.push(`是<span class="red">重伤</span>，且肯定会有持久影响${ldc}`);
			} else if (H.shortDamage >= 40) {
				array.push(`是<span class="red">严重受伤</span>，且会有一些持久影响${ldc}`);
			} else if (H.shortDamage >= 20) {
				array.push(`是<span class="orange">受伤${ldc}</span>`);
			} else if (H.shortDamage > 5) {
				array.push(`似乎最近受了 <span class="yellow">轻伤</span>${ldc}`);
			}

			if (H.longDamage > 5) {
				if (H.shortDamage > 5 && H.condition >= 0) {
					and = `and `;
				}

				if (H.longDamage >= 70) {
					array.push(`${and} 正深受累积的 <span class="red">永久健康问题${c}</span> 的折磨`);
				} else if (H.longDamage >= 40) {
					array.push(`${and}有一些明显的<span class="red">永久性健康问题${c}</span>`);
				} else if (H.longDamage >= 20) {
					array.push(`${and}显现出<span class="orange">持久性健康问题${c}的迹象</span>`);
				} else {
					array.push(`${and}有一些<span class="yellow">小毛病${c}</span>`);
				}
			}

			if (H.condition < 0) {
				if (H.shortDamage > 5 || H.longDamage > 5) {
					and = `and `;
				}

				if (H.condition < -80 && H.shortDamage !== 0 && H.longDamage !== 0) {
					array.push(`${and}受到了如此恶劣的对待，${he} <span class="red">已濒临崩溃。</span>`);
				} else if (H.condition < -50) {
					array.push(`${and}看起来<span class="red">状况极差。</span>`);
				} else if (H.condition < -20) {
					array.push(`${and}看起来<span class="orange">状况不佳。</span>`);
				} else {
					array.push(`${and}的<span class="yellow">状况可以更好。</span>`);
				}
			}

			r += ` ${array.join(' ')}`;
		}

		if (H.tired > 30) {
			r += ` 此外，${he} 也 `;
			if (H.tired > 90) {
				r += ` <span class="red">精疲力竭。</span>`;
			} else if (H.tired > 60) {
				r += ` <span class="orange">疲劳。</span>`;
			} else {
				r += ` <span class="yellow">疲倦。</span>`;
			}
		}
		age = slave.actualAge + 1;
		r += ` ${He} `;
		if (slave.actualAge === V.idealAge || (slave.actualAge === V.idealAge - 1 && slave.birthWeek >= 52 && V.seeAge)) {
			if (slave.birthWeek >= 52 && V.seeAge) {
				r += `本周就要满${age}岁了`;
				if (V.showAgeDetail && V.seeAge !== 0 && slave.actualAge !== V.idealAge) {
					r += `, 人们已经开始留意${him}。`;
				} else {
					r += `.`;
				}
			} else if (slave.birthWeek === 0 && V.seeAge) {
				r += `本周刚满${num(slave.actualAge)}，许多市民觉得这尤其有吸引力。`;
			} else if (slave.birthWeek < 4 && V.seeAge) {
				r += `这个月才把${num(slave.actualAge)}转过来。 `;
			} else {
				r += `今年${num(slave.actualAge)}岁${birthday}。 `;
			}
		} else if (slave.birthWeek >= 52 && V.seeAge) {
			r += `本周就要满${age}岁了，`;
		} else if (slave.actualAge < 3) {
			r += `is an infant, only `;
			if (V.showAgeDetail) {
				if (slave.actualAge === 0) {
					r += `${0 + V.week - slave.weekAcquired} 周大${birthday}。 `;
				} else if (slave.actualAge === 1) {
					r += `${num(slave.actualAge)}岁${birthday}。 `;
				} else {
					r += `${num(slave.actualAge)}岁${birthday}。 `;
				}
			} else {
				if (slave.actualAge === 0) {
					r += `${0 + V.week - slave.weekAcquired} 周大。 `;
				} else if (slave.actualAge === 1) {
					r += `${num(slave.actualAge)} 岁。 `;
				} else {
					r += `${num(slave.actualAge)} 岁。 `;
				}
			}
		} else if (slave.actualAge < 5) {
			r += `is a toddler, `;
			if (V.showAgeDetail) {
				r += `${num(slave.actualAge)}岁${birthday}。 `;
			} else {
				r += `只有${num(slave.actualAge)}岁。`;
			}
		} else if (slave.actualAge < 13) {
			r += `是一个有点${boy}，`;
			if (V.showAgeDetail) {
				r += `${num(slave.actualAge)}岁${birthday}。 `;
			} else {
				r += `只有${num(slave.actualAge)}岁。`;
			}
		} else if (slave.actualAge < 16) {
			r += `is almost a child, `;
			if (V.showAgeDetail) {
				r += `${num(slave.actualAge)}岁${birthday}。 `;
			} else {
				r += `未满17岁。`;
			}
		} else if (slave.actualAge < 17) {
			r += `在${num(slave.actualAge)}${birthday}时年轻又鲜嫩。 `;
		} else if (slave.actualAge < 18) {
			r += `年轻、清新，快满18${birthday}岁了。`;
		} else if (slave.actualAge < 19) {
			r += `今年${num(slave.actualAge)}岁${birthday}。 `;
		} else if (slave.actualAge < 20) {
			r += `正处于${his}作为青少年的最后一年，时年19岁${birthday}。`;
		} else if (slave.actualAge < 26) {
			r += `是一个年轻的${woman}，`;
			if (V.showAgeDetail) {
				r += `${num(slave.actualAge)}岁${birthday}。 `;
			} else {
				r += `二十出头，在${his}。`;
			}
		} else if (slave.actualAge < 30) {
			r += `是一个更年轻的${woman}，`;
			if (V.showAgeDetail) {
				r += `${num(slave.actualAge)}岁${birthday}。 `;
			} else {
				r += `在${his}二十多岁末期。`;
			}
		} else if (slave.actualAge < 36) {
			if (V.showAgeDetail) {
				r += `今年${num(slave.actualAge)}岁${birthday}。 `;
			} else {
				r += `正值 ${his} 三十出头。 `;
			}
		} else if (slave.actualAge < 40) {
			r += `作为奴隶而言已到中年，`;
			if (V.showAgeDetail) {
				r += `在 ${num(slave.actualAge)} 岁时${birthday}。`;
			} else {
				r += `在${his}三十多岁后期。`;
			}
		} else {
			r += `作为奴隶年纪偏大， `;
			if (V.showAgeDetail) {
				r += `在 ${num(slave.actualAge)} 岁时${birthday}。`;
			} else {
				if (slave.actualAge < 50) {
					r += `in ${his} forties. `;
				} else if (slave.actualAge < 60) {
					r += `in ${his} fifties. `;
				} else if (slave.actualAge < 70) {
					r += `对奴隶而言极其年老，已是 ${his} 六十多岁。`;
				} else if (slave.actualAge < 80) {
					r += `作为奴隶而言极其年迈，已是${his}七十多岁。`;
				} else if (slave.actualAge < 90) {
					r += `对奴隶来说年纪极大，已${his}八十多岁。`;
				} else if (slave.actualAge < 100) {
					r += `作为奴隶而言极其年老，已是${his}九十多岁的高龄。`;
				} else if (slave.actualAge >= 100) {
					r += `无论以何种标准衡量都堪称古老，已有一个多世纪的历史。 `;
				}
			}
		}

		if (slave.actualAge !== slave.physicalAge) {
			r += ` 然而，${he}拥有一个${num(slave.physicalAge)}岁人的身体； `;
			if (slave.geneticQuirks.progeria === 2 && slave.physicalAge > slave.actualAge && (V.geneticMappingUpgrade >= 1 || (slave.physicalAge >= slave.actualAge + 20 && slave.tankBaby === 0))) {
				if (V.geneticMappingUpgrade > 0) {
					r += `考虑到${his}的遗传状况，一点也不奇怪。`;
				} else {
					r += `一种令人不安的反差，暗示着深层的医学问题。`;
				}
			} else if (slave.physicalAge < 18 && slave.actualAge >= 18) {
				r += `考虑到${his}的成熟，这形成了鲜明对比。 `;
			} else if (slave.physicalAge >= 18 && slave.actualAge < 18) {
				r += `由于 ${his} 的不成熟，存在明显差距。 `;
			} else if (slave.physicalAge <= slave.actualAge - 20 || slave.physicalAge >= slave.actualAge + 20) {
				r += `与${his}的实际年龄有着惊人的差距。`;
			} else if (slave.physicalAge <= slave.actualAge - 10 || slave.physicalAge >= slave.actualAge + 10) {
				r += `与 ${his} 的实际年龄有明显差距。 `;
			} else if (slave.physicalAge <= slave.actualAge - 5 || slave.physicalAge >= slave.actualAge + 5) {
				r += `与${his}实际年龄几乎看不出差别。`;
			} else {
				r += `不过很难与${his}的实际年龄区分开来。 `;
			}
		}
		/*
		 ** This section replaces the age/therapy texts, giving more details for the NCS condition.
		 */
		if (slave.geneMods.NCS) {
			let bodyNCS;
			if (slave.vagina < 0 && slave.dick <= 0) {
				bodyNCS = "childlike";
			} else if (slave.vagina < 0 && slave.dick > 0) {
				bodyNCS = "shota";
			} else if (slave.vagina > 0 && slave.dick <= 0) {
				bodyNCS = "loli";
			} else {
				bodyNCS = "loli/shota";
			}
			r += ` ${He} 看起来 ${slave.visualAge} 岁，而且 ${he} `;
			if (slave.visualAge <= 8) {
				r += `已诱发<span class="orange">NCS</span>，无论${he}活多久，都将永远拥有${bodyNCS}的身体。`;
			} else if (slave.visualAge < 13) {
				r += `已诱导<span class="orange">NCS</span>，并将在${his}的余生中拥有${bodyNCS}的身体。`;
			} else if (slave.visualAge < 20) {
				r += `目前${his}仍然拥有青少年的身体，但随着${his} <span class="orange">NCS,</span> ${he}，${boy}的年龄最终会退化，看起来又像一个小${boy}。`;
			} else {
				r += `仍有着成年人的身体，但 ${his} <span class="orange">NCS</span> 有 `;
				if (slave.physicalAge - slave.visualAge <= 5) {
					r += `尚未真正开始让${his}的外表年轻化。`;
				} else if (slave.physicalAge - slave.visualAge <= 10) {
					r += `显然在${him}身上下了功夫，使${him}看起来更年轻。 `;
				} else if (slave.physicalAge - slave.visualAge <= 20) {
					r += `显然帮助${his}减去了十多岁的年龄。 `;
				} else {
					r += `intensely youthened ${him}. `;
				}
			}
		} else if (slave.physicalAge !== slave.visualAge) {
			let neoteny;
			if (slave.geneticQuirks.neoteny === 2 && slave.physicalAge > slave.visualAge && (V.geneticMappingUpgrade >= 1 || slave.physicalAge >= slave.visualAge + 5)) {
				if (V.geneticMappingUpgrade > 0) {
					r += `由于${his}的幼态特征，`;
				} else {
					r += `Oddly enough, `;
				}
				r += `${he} 仍然像一位大约 ${slave.visualAge} 岁的年轻 ${boy}。`;
				neoteny = true;
			} else if (slave.ageImplant > 0 || slave.visualAge >= slave.physicalAge + 5) {
				if (slave.visualAge <= slave.physicalAge - 20 || slave.visualAge >= slave.physicalAge + 20) {
					r += ` ${He}接受了彻底的年龄治疗，使${him}看起来 `;
				} else if (slave.visualAge <= slave.physicalAge - 10 || slave.visualAge >= slave.physicalAge + 10) {
					r += ` ${He}接受了剧烈的年龄治疗，使${him}看起来 `;
				} else if (slave.visualAge <= slave.physicalAge - 5 || slave.visualAge >= slave.physicalAge + 5) {
					r += ` ${He}接受了明显的年龄治疗，使${him}看起来 `;
				} else {
					r += ` ${He}接受了细微的年龄治疗，使${him}看起来 `;
				}
			} else {
				r += ` 由于种种原因，${he} 看起来 `;
			}
			if (!neoteny) {
				if (slave.physicalAge > slave.visualAge) {
					if (slave.physicalAge < slave.visualAge + 5) {
						r += `一位稍年轻的${slave.visualAge}。`;
					} else if (slave.visualAge < 20) {
						r += `仿佛 ${he} 才刚成年。 `;
					} else if (slave.visualAge < 25) {
						r += `才刚满${his}二十出头。`;
					} else if (slave.visualAge < 30) {
						r += `就像${he}还在${his}二十几岁的时候一样。`;
					} else if (slave.visualAge < 35) {
						r += `barely thirty. `;
					} else if (slave.visualAge < 40) {
						r += `仍处于${his}三十多岁。`;
					} else if (slave.visualAge < 45) {
						r += `barely forty. `;
					} else if (slave.visualAge < 50) {
						r += `仍然停留在${his}四十多岁。`;
					} else if (slave.visualAge < 55) {
						r += `barely fifty. `;
					} else if (slave.visualAge < 60) {
						r += `仍然停留在${his}五十多岁。`;
					} else if (slave.visualAge < 65) {
						r += `barely sixty. `;
					} else if (slave.visualAge < 70) {
						r += `仍处于${his}六十多岁。 `;
					} else if (slave.visualAge < 75) {
						r += `barely seventy. `;
					} else if (slave.visualAge < 80) {
						r += `仍处于${his}七十多岁。 `;
					} else if (slave.visualAge < 85) {
						r += `barely eighty. `;
					} else if (slave.visualAge < 90) {
						r += `仍然停留在${his}八十多岁。`;
					} else if (slave.visualAge < 95) {
						r += `barely ninety. `;
					} else if (slave.visualAge < 100) {
						r += `仍然停留在${his}九十多岁。`;
					} else {
						r += `更年轻的${slave.visualAge}。 `;
					}
				} else {
					if (slave.physicalAge > slave.visualAge - 5) {
						r += `一位稍年长的${slave.visualAge}。`;
					} else if (slave.visualAge < 20) {
						r += `像个刚成年的成年人。`;
					} else if (slave.visualAge < 25) {
						r += `just over twenty. `;
					} else if (slave.visualAge < 30) {
						r += `nearly thirty. `;
					} else if (slave.visualAge < 35) {
						r += `just over thirty. `;
					} else if (slave.visualAge < 40) {
						r += `nearly forty. `;
					} else if (slave.visualAge < 45) {
						r += `just over forty. `;
					} else if (slave.visualAge < 50) {
						r += `nearly fifty. `;
					} else if (slave.visualAge < 55) {
						r += `just over fifty. `;
					} else if (slave.visualAge < 60) {
						r += `nearly sixty. `;
					} else if (slave.visualAge < 65) {
						r += `just over sixty. `;
					} else if (slave.visualAge < 70) {
						r += `nearly seventy. `;
					} else if (slave.visualAge < 75) {
						r += `just over seventy. `;
					} else if (slave.visualAge < 80) {
						r += `nearly eighty. `;
					} else if (slave.visualAge < 85) {
						r += `just over eighty. `;
					} else if (slave.visualAge < 90) {
						r += `nearly ninety. `;
					} else if (slave.visualAge < 95) {
						r += `just over ninety. `;
					} else {
						r += `一个古老的${slave.visualAge}。 `;
					}
				}
			}
			if (slave.geneMods.immortality === 1) {
				r += `由于大量基因改造，${he}基本上是不朽的，不会因年老而死。`;
			}
		}
	} else {
		r += `Fuckdoll没有外部迹象显示${his}的健康状况或年龄，但当查询时，${his}的系统报告说${he}是`;
		if (H.health < -90) {
			r += `<span class="red">健康状况极其糟糕，</span>`;
		} else if (H.health < -50) {
			r += `<span class="red">身体欠佳，</span>`;
		} else if (H.health < -20) {
			r += `<span class="red">不健康,</span>`;
		} else if (H.health <= 20) {
			r += `<span class="yellow">健康，</span>`;
		} else if (H.health <= 50) {
			r += `<span class="green">非常健康，</span>`;
		} else {
			r += `<span class="green">极其健康，</span>`;
		}
		r += ` 以及 ${slave.physicalAge} 岁。`;

		if (H.shortDamage !== 0 || H.longDamage !== 0 || H.illness > 1) {
			r += ` 诊断还报告称`;

			if (H.shortDamage > 0) {
				r += ` ${he} is`;
			}
			if (H.shortDamage >= 100) {
				r += ` <span class="red">严重损坏</span>`;
			} else if (H.shortDamage >= 70) {
				r += ` <span class="red">重度损坏</span>`;
			} else if (H.shortDamage >= 40) {
				r += ` <span class="red">严重受损</span>`;
			} else if (H.shortDamage >= 20) {
				r += ` <span class="red">受损</span>`;
			} else if (H.shortDamage > 0) {
				r += ` <span class="yellow">轻微损坏</span>`;
			}

			if (H.shortDamage !== 0 && H.longDamage !== 0 && H.illness > 1) {
				r += `,`;
			} else if (H.shortDamage !== 0 && H.longDamage !== 0) {
				r += ` and`;
			}
			if (H.longDamage > 0) {
				r += ` 预计身体机能下降`;
			}
			if (H.longDamage >= 50) {
				r += ` <span class="red">远低于基准范围</span>`;
			} else if (H.longDamage >= 30) {
				r += ` <span class="red">低于基准利润率</span>`;
			} else if (H.longDamage >= 10) {
				r += ` <span class="red">勉强处于基准范围内</span>`;
			} else if (H.longDamage > 0) {
				r += ` <span class="yellow">略低于最佳基准</span>`;
			}

			if ((H.shortDamage !== 0 || H.longDamage !== 0) && H.illness > 1) {
				r += ` and`;
			}
			if (H.illness > 1) {
				r += ` ${he} is`;
			}
			if (slave.health.illness === 2) {
				r += ` <span class="yellow">受轻微疾病影响</span>`;
			} else if (slave.health.illness === 3) {
				r += ` <span class="red">受疾病影响</span>`;
			} else if (slave.health.illness === 4) {
				r += ` <span class="red">受疾病严重影响</span>`;
			} else if (slave.health.illness === 5) {
				r += ` <span class="red">受疾病影响，情况危险</span>`;
			}
		}
		r += `.`;
	}
	return r;
};

/**
 * @param {FC.SlaveState} slave
 * @returns {string} Slave's mods.
 * @param {string|undefined} surface
 */
App.Desc.mods = function(slave, surface) {
	if (V.showBodyMods !== 1) {
		return undefined;
	}
	if (slave.fuckdoll !== 0 && !["anus", "lips", "vagina"].includes(surface)) { /* Fuckdoll vulva and anus alone are visible, plus enormous lips */
		return App.Desc.piercing(slave, surface); // Most piercings are part of the suit and have appropriate descriptions
	}
	return [
		App.Desc.piercing(slave, surface),
		App.Desc.tattoo(slave, surface),
		App.Desc.brand(slave, surface),
		App.Desc.scar(slave, surface)
	].join(' ');
};

/**
 * @param {FC.SlaveState} slave
 * @returns {string} Description of slave's limbs
 */
App.Desc.limbs = function(slave) {
	"use strict";
	let r = ``;
	const {
		he, his, He, him
	} = getPronouns(slave);

	/* TODO: @Arkerthan
	description similar in style to the commented out one instead of this simple version.
	*/

	if (isAmputee(slave)) {
		r += `${He} 是四肢截肢者，尚未装配假肢。`;
	} else if (getLeftArmID(slave) === getRightArmID(slave) &&
		getLeftArmID(slave) === getLeftLegID(slave) &&
		getLeftArmID(slave) === getRightLegID(slave)) {
		if (getLeftArmID(slave) !== 1 && getLeftArmID(slave) < 6) {
			r += `${He}有${idToDescription(getLeftArmID(slave))}条肢体。`;
		} else if (getLeftArmID(slave) > 6) {
			r += `${He}长着${idToDescription(getLeftArmID(slave))}条肢体，使${him}只能四足行走。`;
		}
	} else {
		if (!hasAnyArms(slave)) {
			r += `${his}的双臂已被截肢`;
		} else if (!hasBothArms(slave) && !hasAnyQuadrupedArms(slave)) {
			if (hasLeftArm(slave)) {
				r += `${He} 有 ${addA(idToDescription(getLeftArmID(slave)))} 左臂，但 ${his} 右臂已被截肢，`;
			} else {
				r += `${He} 有 ${addA(idToDescription(getRightArmID(slave)))} 右臂，但 ${his} 左臂已被截肢，`;
			}
		} else if (!hasBothArms(slave) && hasAnyQuadrupedArms(slave)) {
			if (hasLeftArm(slave)) {
				r += `${He} 有 ${addA(idToDescription(getLeftArmID(slave)))} 左前腿，但 ${his} 右前腿已被截肢，`;
			} else {
				r += `${He}有${addA(idToDescription(getRightArmID(slave)))}右前腿，但${his}左前腿已被截肢，`;
			}
		} else if (hasBothQuadrupedArms(slave) && isQuadrupedal(slave) && getLeftArmID(slave) !== getRightArmID(slave)) {
			r += `${He} 有 ${addA(idToDescription(getLeftArmID(slave)))} 左前腿、${addA(idToDescription(getRightArmID(slave)))} 右前腿，`;
		} else if (hasBothQuadrupedArms(slave) && isQuadrupedal(slave) && (getLeftArmID(slave) === getRightArmID(slave))) {
			r += `${He} 有 ${idToDescription(getLeftLegID(slave))} 前腿，她无法用它们抓取或握住任何东西，`;
		} else {
			if (getLeftArmID(slave) === getRightArmID(slave) && !hasAnyQuadrupedArms(slave)) {
				r += `${He}有${idToDescription(getLeftArmID(slave))}条手臂`;
			} else {
				r += `${He} 有 ${addA(idToDescription(getRightArmID(slave)))} 右臂，但 ${addA(idToDescription(getLeftArmID(slave)))} 左臂`;
			}
		}
		r += ` and `;
		if (!hasAnyLegs(slave)) {
			r += `${his}的双腿都已被截肢。`;
		} else if (!hasBothLegs(slave) && !hasAnyQuadrupedLegs(slave)) {
			if (hasLeftLeg(slave)) {
				r += `${he} 有 ${addA(idToDescription(getLeftLegID(slave)))} 左腿，但 ${his} 右腿已被截肢。`;
			} else {
				r += `${he} 有 ${addA(idToDescription(getRightLegID(slave)))} 右腿，但 ${his} 左腿已被截肢。`;
			}
		} else if (!hasBothLegs(slave) && hasAnyQuadrupedLegs(slave)) {
			if (hasLeftLeg(slave)) {
				r += `${he} 有${addA(idToDescription(getLeftLegID(slave)))}左后腿，但${his}右后腿已被截肢。`;
			} else {
				r += `${he} 有${addA(idToDescription(getRightLegID(slave)))}右后腿，但${his}左后腿已被截肢。`;
			}
		} else if (hasBothQuadrupedLegs(slave) && isQuadrupedal(slave) && getLeftLegID(slave) !== getRightLegID(slave)) {
			r += ` ${addA(idToDescription(getLeftLegID(slave)))}左后腿，${addA(idToDescription(getRightLegID(slave)))}右后腿。`;
		} else if (hasBothQuadrupedLegs(slave) && isQuadrupedal(slave) && (getLeftLegID(slave) === getRightLegID(slave))) {
			r += `${he}有${idToDescription(getLeftLegID(slave))}条后腿。`;
		} else {
			if (getLeftLegID(slave) === getRightLegID(slave) && !hasAnyQuadrupedLegs(slave)) {
				r += `${he}有${idToDescription(getLeftLegID(slave))}条腿。`;
			} else {
				r += `${he} 有${addA(idToDescription(getRightLegID(slave)))}右腿，但${addA(idToDescription(getLeftLegID(slave)))}左腿。`;
			}
		}
	}
	if (hasAnyQuadrupedLimbs(slave) && !(getLeftArmID(slave) === getRightArmID(slave) &&
	getLeftArmID(slave) === getLeftLegID(slave) &&
	getLeftArmID(slave) === getRightLegID(slave))){
		r += `${his}假肢的特性迫使${him}像四足动物一样行走。`;
	}
	return r;
	/*
	if (slave.am p) {
		if (slave.am p === -1) {
			r += `${slave.slaveName}是一名<span class="pink">四肢截肢者,</span>但${he}配备了现代义肢，使${him}能够过上相对正常的生活。`;
		} else if (slave.am p === -2) {
			r += `${slave.slaveName} 是一名 <span class="pink">四肢截肢者，</span> 但 ${he} 装备了为性行为定制的 P-Limbs。${His} 的指尖可以振动，${his} 的手指关节经过设计以防止夹伤，而 ${his} 的手可以释放润滑剂。`;
		} else if (slave.am p === -3) {
			r += `${slave.slaveName} 是一名 <span class="pink">四肢截肢者，</span> 但 ${he} 装备了外观自然的 P-Limbs。它们覆盖着一种非常接近真实 ${slave.skin} 皮肤的材料，伺服系统也进行了降噪处理。`;
		} else if (slave.am p === -4) {
			r += `${slave.slaveName}是一名<span class="pink">四肢截肢者，</span>但${he}装备了为战斗定制的P肢。它们经过硬化、强化，反应更灵敏，并且暗藏电击指节和可伸展的前臂刀刃。`;
		} else if (slave.am p === -5) {
			r += `${slave.slaveName} 是一名 <span class="pink">四肢截肢者，</span> 但 ${he} 装备了先进的赛博义肢 P-Limbs。这是战斗效能与愉悦工具的终极融合，能够执行多种功能。它们可以通过 ${his} 振动的手增强性体验，并通过坚硬而灵活的人造肌肉提高 ${his} 的战斗技能。它们还拥有先进的仿生皮肤，能够发送电脉冲，从而产生刺激或极端疼痛。`;
		} else if (slave.am p > 0) {
			r += `${slave.slaveName} 是 <span class="pink"> 四肢截肢者，</span> 这让 ${him} 成了一个方便的仅躯干性玩具。`;
		} else {
			r += `${slave.slaveName}最明显的特点是${he}是一名<span class="pink">四肢截肢者：</span> ${he}既没有手臂也没有腿。`;
		}
	} else if ((!hasBothArms(slave)) || (!hasBothLegs(slave))) {
		r += `${slave.slaveName}最明显的地方是，${he}是 `;
		if (((!hasAnyArms(slave)) && (!hasBothLegs(slave))) || ((!hasBothArms(slave)) && (!hasAnyLegs(slave)))) {
			r += `a triple `;
		} else if (((hasAnyArms(slave)) && (hasBothLegs(slave))) || ((hasBothArms(slave)) && (hasAnyLegs(slave)))) {
			r += `an `;
		} else {
			r += `a double `;
		}
		r += `amputee: `;
		if (!hasAnyArms(slave)) {
			r += `${his} 的双臂 `;
		} else if (!hasLeftArm(slave)) {
			r += `${his} left arm `;
		} else if (!hasRightArm(slave)) {
			r += `${his} right arm `;
		}
		if ((!hasBothArms(slave)) && (!hasBothLegs(slave))) {
			r += `and `;
		}
		if (!hasAnyLegs(slave)) {
			r += `${his} 的双腿 `;
		} else if (!hasLeftLeg(slave)) {
			r += `${his} left leg `;
		} else if (!hasRightLeg(slave)) {
			r += `${his} right leg `;
		}
		if (((hasAnyArms(slave)) && (hasBothLegs(slave))) || ((hasBothArms(slave)) && (hasAnyLegs(slave)))) {
			r += `已经变成了一截残肢。`;
		} else {
			r += `已被截成残桩。`;
		}
	}
	return r;
	}*/
};

/**
 * @param {FC.SlaveState} slave
 * @returns {string}
 */
App.Desc.inscrip = function(slave) {
		/**
	 * Returns a short fetish label for inscription text, or null if none.
	 * @returns {string|null}
	 */
	function fetishToObject() {
		switch (slave.fetish) {
			case "buttslut":
				return "Buttsex!";
			case "cumslut":
				return "Cum!";
			case "masochist":
			case "sadist":
				return "Rape!";
			case "dom":
				return "Topping!";
			case "submissive":
				return "Subbing!";
			case "boobs":
				return "Tits!";
			case "pregnancy":
				return "Sperm!";
		}
		if (slave.energy > 95) {
			return "Cock!";
		}
		return null;
	}

	let object = slave.fetishKnown === 1 ? fetishToObject() : null;
	if (!object) {
		object = V.PC.title === 0 ? "Mistress!" : "Master!";
	}
	return `"我 <3 ${object}"`;
};

/**
 * @param {string} surface
 * @returns {object} Checks if body part has an opposite side. Returns an object with the appropriate part as center if it has no mirror, or left/right/both if it does.
 */
App.Desc.oppositeSides = function(surface) {
	let parts = {};
	if (["ear", "cheek", "shoulder", "breast", "upper arm", "lower arm", "hand", "wrist", "testicle", "buttock", "thigh", "calf", "ankle", "foot"].includes(surface) || surface.startsWith("left ") || surface.startsWith("right ")) {
		// set up a left part and a right to check for a mirror brand or marking
		if (surface.startsWith("left ") || surface.startsWith("right ")) {
			// find root word
			if (surface.startsWith("left ")) {
				surface = surface.replace("left ", "");
			} else if (surface.startsWith("right ")) {
				surface = surface.replace("right ", "");
			}
		} else if (surface === "feet") {
			parts.both = surface;
			surface = "foot";
		} else if (surface === "calves") {
			parts.both = surface;
			surface = "calf";
		}
		parts.left = "left " + surface;
		parts.right = "right " + surface;
		if (!parts.both) {
			parts.both = surface + "s";
		}
	} else {
		parts.center = surface;
	}
	return parts;
};

/**
 * @param {FC.SlaveState} slave
 * @param {string} markType
 * @returns {object} Returns an object containing marks that are not explicitly described elsewhere, so they can be placed in a single sentence.
 */
App.Desc.extraMarks = function(slave, markType) {
	let extras = {};
	let slaveMarks = Object.keys(slave[markType]);
	if (["brand", "scar"].includes(markType)) {
		for (const bodyPart of slaveMarks) {
			if (![
				"left ear", "right ear",
				"left cheek", "right cheek",
				"lips", "neck",
				"left shoulder", "right shoulder",
				"left breast", "right breast",
				"left upper arm", "right upper arm",
				"left lower arm", "right lower arm",
				"left hand", "right hand",
				"left wrist", "right wrist",
				"back", "lower back",
				"penis",
				"left testicle", "right testicle",
				"pubic mound",
				"belly",
				"left buttock", "right buttock",
				"anus", "asshole",
				"left thigh", "right thigh",
				"left calf", "right calf",
				"left ankle", "right ankle",
				"left foot", "right foot"
			].includes(bodyPart)) {
				extras[bodyPart] = slave[markType][bodyPart];
			}
		}
	}
	return extras;
};

/**
 * @param {FC.SlaveState} slave
 * @returns {string} short description of the slaves limbs.
 */
App.Desc.shortLimbs = function(slave) {
	let r = "";

	/**
	 * Returns a short limb-state prefix for description (e.g. "Amp ", "P-Limb ").
	 * @param {number} id - limb state
	 * @param {string} limb - limb name prefix
	 * @returns {string}
	 */

	function desc(id, limb) {
		switch (id) {
			case 0:
				return limb + "Amp ";
			case 1:
				return "";
			case 2:
				return limb + "P-Limb ";
			case 3:
				return limb + "Sex P-Limb ";
			case 4:
				return limb + "Beauty P-Limb ";
			case 5:
				return limb + "Combat P-Limb ";
			case 6:
				return limb + "Cyber P-Limb ";
			case 7:
				return limb + "Quad-Feline ";
			case 8:
				return limb + "Quad-Canine ";
			case 9:
				return limb + "Combat Feline ";
			case 10:
				return limb + "Combat Canine ";
			default:
				return "unknown ID: " + id;
		}
	}

	if (getLeftArmID(slave) === getRightArmID(slave) &&
		getLeftArmID(slave) === getLeftLegID(slave) &&
		getLeftArmID(slave) === getRightLegID(slave)) {
		r += desc(getLeftArmID(slave), "");
	} else {
		if (getLeftArmID(slave) === getRightArmID(slave)) {
			r += desc(getLeftArmID(slave), "Arms:");
		} else {
			r += desc(getLeftArmID(slave), "LArm:");
			r += desc(getRightArmID(slave), "RArm:");
		}

		if (getLeftLegID(slave) === getRightLegID(slave)) {
			r += desc(getLeftLegID(slave), "Legs:");
		} else {
			r += desc(getLeftLegID(slave), "LLeg:");
			r += desc(getRightLegID(slave), "RLeg:");
		}
	}

	r += " ";
	if (!canMove(slave)) {
		r += " Immob ";
	} else if (!canWalk(slave)) {
		r += " Hindered ";
	}
	if (slave.heels === 1) {
		r += " Heel ";
	}

	return r;
};

/**
 * @param {FC.SlaveState} slave
 * @returns {string} long description of the slaves limbs.
 */
App.Desc.longLimbs = function(slave) {
	let r = "";
	switch (getLimbCount(slave, 0)) {
		case 1:
			r += "Amputee. ";
			break;
		case 2:
			r += "Double Amputee. ";
			break;
		case 3:
			r += "Triple Amputee. ";
			break;
		case 4:
			r += "Quadruple Amputee. ";
			break;
	}

	if (hasAnyProstheticLimbs(slave)) {
		// count limbs
		switch (getLimbCount(slave, 102)) {
			case 1:
				r = "One ";
				break;
			case 2:
				r = "Two ";
				break;
			case 3:
				r = "Three ";
				break;
			case 4:
				r = "Four ";
				break;
		}

		// find out if all prosthetics are the same:
		let id;
		let count = 0;

		if (getLeftArmID(slave) >= 2) {
			id = getLeftArmID(slave);
			count++;
		}
		if (getRightArmID(slave) >= 2) {
			if (id) {
				if (id === getRightArmID(slave)) {
					count++;
				}
			} else {
				id = getRightArmID(slave);
				count++;
			}
		}
		if (getLeftLegID(slave) >= 2) {
			if (id) {
				if (id === getLeftLegID(slave)) {
					count++;
				}
			} else {
				id = getLeftLegID(slave);
				count++;
			}
		}
		if (getRightLegID(slave) >= 2) {
			if (id) {
				if (id === getRightLegID(slave)) {
					count++;
				}
			} else {
				id = getRightLegID(slave);
				count++;
			}
		}

		if (count === getLimbCount(slave, 102)) { // all prosthetics are the same
			switch (id) {
				case 3:
					r += "sexy ";
					break;
				case 4:
					r += "beautiful ";
					break;
				case 5:
					r += "deadly ";
					break;
				case 6:
					r += "cyber ";
					break;
				case 7:
					r += "quadruped feline ";
					break;
				case 8:
					r += "quadruped canine ";
					break;
				case 9:
					r += "feline combat ";
					break;
				case 10:
					r += "canine combat ";
					break;
				case 11:
					r += "quadruped bovine ";
					break;
				case 12:
					r += "quadruped vulpine ";
					break;
				case 13:
					r += "quadruped equine ";
					break;
			}
			if (count > 1) {
				r += "prosthetic limbs. ";
			} else {
				r += "prosthetic limb. ";
			}
		} else {
			// only reachable with count > 1
			r += "mixed prosthetic limbs. ";
		}
	}

	if (!canMove(slave)) {
		r += "Immobile. ";
	} else if (!canWalk(slave)) {
		r += "Hindered. ";
	}
	if (slave.heels === 1) {
		r += "Heeled. ";
	}

	return r;
};

/**
 * @param {FC.SlaveState} slave
 * @returns {string} long description of the slave's sexual history.
 */
App.Desc.sexualHistory = function(slave) {
	const {He, he, His, his} = getPronouns(slave);
	const weeksOwned = V.week - slave.weekAcquired;

	let r = `${He} has been with you `;
	if (slave.weekAcquired <= 0) {
		r += `since before you owned the arcology, `;
	} else if (slave.weekAcquired === 1) {
		r += `自从你首次控制这座生态建筑以来, `;
	} else {
		r += `for ${years(Math.max(weeksOwned, 1))}, `;
	}

	const sexTypes = ["mammary", "vaginal", "anal", "penetrative", "oral", "bestiality", "publicUse"];
	const totalSex = sexTypes.reduce((res, el) => res += slave.counter[el], 0);
	if (totalSex > 0) {
		r += `and has been fucked about ${num(totalSex)} times, including `;
		const sexNames = {
			mammary: "mammary",
			vaginal: "vanilla",
			anal: "anal",
			penetrative: "penetrating",
			oral: "oral",
			bestiality: "bestial",
			publicUse: "citizen",
		};
		r += sexTypes.filter((t) => slave.counter[t] > 0)
			.map((t) => `${num(slave.counter[t])} ${sexNames[t]}`)
			.reduce((res, ch, i, arr) => res + (i === arr.length - 1 ? ' and ' : ', ') + ch);
		r += ` sexual encounters. `;
	} else {
		r += `且几乎没有或完全没有性经验 ${slave.weekAcquired > 0 ? "as your slave" : "in your new arcology"} yet. `;
	}

	if (weeksOwned > 0) {
		const sexDescriptions = {
			mammary: `${he}'s put ${his} tits to work`,
			vaginal: `${his} pussy has been fucked`,
			anal: `${he}'s been buttfucked`,
			penetrative: `${he}'s pounded a hole`,
			oral: `${he}'s sucked something off`,
			bestiality: `${he}'s fucked an animal`,
			publicUse: `${he}'s fucked one of your citizens`,
		};
		const getSexTypeScaled = (t) => slave.counter[t] * ((t === "oral") ? 0.5 : 1.0);
		const biggestSexType = sexTypes.reduce((res, el) => (getSexTypeScaled(el) > getSexTypeScaled(res)) ? el : res);
		const frequency = (weeksOwned * 112) / slave.counter[biggestSexType];
		if (frequency < 4.5) {
			r += `Remarkably, this means ${sexDescriptions[biggestSexType]} `;
			if (frequency < 1) {
				r += `more than once every hour `;
			} else if (frequency < 1.5) {
				r += `about once every hour `;
			} else {
				r += `about once every ${num(Math.round(frequency), true)} hours `;
			}
			r += `${he}'s spent awake. `;
		}
	}

	if (slave.counter.reHymen > 0) {
		r += `${His} hymen has been regenerated ${numberWithPluralOne(slave.counter.reHymen, "time")}. `;
	}

	if (slave.lactation > 0 && slave.counter.milk < 20) {
		r += `${He} 已产出少量乳汁`;
		if (slave.counter.cum > 0) {
			r += ` and about ${num(slave.counter.cum)} deciliters of cum`;
		}
		r += `. `;
	} else if (slave.counter.milk > 1) {
		r += `${He} has given about ${num(slave.counter.milk)} liters of milk`;
		if (slave.counter.cum > 0) {
			r += ` and about ${num(slave.counter.cum)} deciliters of cum`;
		}
		r += `. `;
	}

	if (slave.counter.birthsTotal > 0) {
		r += `${He} has given birth a total of ${numberWithPluralOne(slave.counter.birthsTotal, "time")}; `;
		if (slave.counter.birthsTotal === slave.counter.births) {
			if (slave.counter.births === 1) {
				r += `it happened `;
			} else if (slave.counter.births === 2) {
				r += `both of them happened `;
			} else {
				r += `all of them happened `;
			}
		} else if (slave.counter.births === 1) {
			r += `one of them happened `;
		} else if (slave.counter.births > 1) {
			r += `${num(slave.counter.births)} of them happened `;
		} else if (slave.counter.birthsTotal === 1) {
			r += `it did not happen `;
		} else {
			r += `none of them happened `;
		}
		r += `within the walls of ${V.arcologies[0].name}. `;
	}

	if (slave.counter.abortions > 0) {
		r += `${He} has had a total of ${numberWithPluralOne(slave.counter.abortions, "abortion")}. `;
	}

	if (slave.counter.miscarriages > 0) {
		r += `${He} has had a total of ${numberWithPluralOne(slave.counter.miscarriages, "miscarriage")}. `;
	}

	if (slave.counter.slavesKnockedUp > 0 || slave.counter.slavesFathered > 0 || slave.counter.PCKnockedUp > 0) {
		let PCChildrenFatheredCount = getSlaves().filter(s => s.father === slave.ID && s.mother === SID.PC).size; // The slave is also the father of the children transferred from the PC's womb to other slave's one.
		r += `<span class="relationship">`;
		if (slave.counter.slavesKnockedUp > 0) {
			r += `${He}'s knocked up ${numberWithPluralOne(slave.counter.slavesKnockedUp, "other slave girl")} `;
			if (slave.counter.slavesFathered > 0) {
				r += `and fathered ${numberWithPluralOne(slave.counter.slavesKnockedUp, "new slave")} `;
			}
			r += `for you. `;
		} else if (slave.counter.slavesFathered > 0) {
			r += `${He}'s fathered ${numberWithPluralOne(slave.counter.slavesFathered, "new slave")} for you. `;
		}
		if (slave.counter.PCKnockedUp > 0) {
			r += `${He}'s managed to knock you up ${numberWithPluralOne(slave.counter.PCKnockedUp, "time")}`;
			if (slave.counter.PCChildrenFathered > 0) {
				r += ` and is the father of ${slave.counter.PCChildrenFathered} of your children`;
			}
			r += `. `;
		} else if (PCChildrenFatheredCount > 0) {
			r += `${He}'s the father of ${PCChildrenFatheredCount} of your children.`;
		}
		r += `</span>`;
	}

	return r;
};

/**
 * @param {FC.HumanState} slave
 */
App.Desc.recentSexualHistory = function(slave) {
	const text = [];
	if (slave.weeklyCounter && !_.isEmpty(slave.weeklyCounter)) {
		for (const [partner, records] of Object.entries(slave.weeklyCounter)) {
			// Object.entries turns all keys into strings
			if (getSlave(Number(partner))) {
				const partnerSlave = getSlave(Number(partner));
				if (partnerSlave) {
					text.push(contextualIntro(slave, partnerSlave, true));
				} else {
					text.push(`Slave Not Found ${partner}:`);
				}
			} else if (Number(partner) === V.PC.ID) {
				text.push(`你:`);
			} else {
				text.push(`${partner}:`);
			}

			for (const [act, count] of Object.entries(records)) {
				text.push(`<strong>${act}</strong> ${count},`);
			}
		}
	} else {
		text.push(`No recent sexual history.`);
	}
	return text;
};

/**
 * @param {FC.SlaveState} slave
 * @returns {string}
 */
App.Desc.faceAccessory = function(slave) {
	const {He, his} = getPronouns(slave);
	switch (slave.faceAccessory) {
		case "porcelain mask":
			return `${He} 戴着精美的瓷面具，以遮掩⟦0⟧。 ${his} unsightly facial features.`;
		case "cat ears":
			return `${He} 戴着一对可爱的猫耳。`;
	}
};

/**
 * @param {FC.SlaveState} slave
 * @returns {string}
 */
App.Desc.mouthAccessory = function(slave) {
	const {He, His, him, he, his, himself, girl} = getPronouns(slave);
	let r = ``;
	switch (slave.mouthAccessory) {
		case "ball gag":
			r += `${He} is wearing a mouth filling, `;
			if (slave.makeup === 3 || slave.makeup === 6 || slave.makeup === 8) {
				r += `${slave.hColor} `;
			} else {
				r += `red `;
			}
			r += `ball-shaped gag that prevents ${him} from uttering a word while keeping ${him} uncomfortably aware of ${his} status.`;
			break;
		case "bit gag":
			r += `${He} 戴着一个撑开下颌的棒状口塞，同样阻止⟦0⟧合上⟦1⟧的下颌。它还在⟦2⟧中固定着一个环形口塞。 ${him} from speaking while keeping ${him} uncomfortably aware of ${his} status.`;
			break;
		case "dildo gag":
			r += `${He} 戴着一条结实的皮革项圈，向上延伸以限制 ${his} jaw as well. It holds a ring gag in ${his} 口中，其中插入一根朝向内侧、前端深入下方的巨大假阳具 ${his} throat. It can be removed to facefuck ${him}.`;
			break;
		case "massive dildo gag":
			r += `${He} 戴着一条结实的皮革项圈，向上延伸以限制 ${his} jaw as well. It acts as an anchor for an enormous inward-facing dildo that reaches deep down ${his} throat. The sheer size of the phallus forces ${his} 嘴巴张到最大，而且明显鼓出 ${his} throat. Fortunately for ${him}, it is designed to allow ${him} to be able to breathe through ${his} nose; though when removed, the poor ${girl} finds ${himself} incapable of closing ${his} mouth for some time.`;
			break;
		case "ring gag":
			r += `${His} ring gag uncomfortably keeps ${him} from closing ${his} mouth; drool visibly pools around ${his} tongue, and trickles down ${his} chin unless ${he} can keep ${his} head back.`;
			break;
	}
	return r;
};

/**
 * @param {FC.SlaveState} slave
 * @returns {ContainerT} Description of slave's genetic quirks
 */
App.Desc.geneticQuirkAssessment = function(slave) {
	const r = new SpacedTextAccumulator();
	const {
		he, him, his, He, His
	} = getPronouns(slave);

	/**
	 * colors the text dodgerblue if the slave has the quirk
	 * colors the text deepskyblue if the slave carries the quirk
	 * adds a tooltip showing the quirk's title and description from App.Data.geneticQuirks
	 * @param {string} text the text to be changed
	 * @param {keyof FC.GeneticQuirks} quirk must be a valid key in App.Data.geneticQuirks
	 * @param {boolean} [carrier=false] if true then we color text to show that the slave carries that quirk, otherwise we color it to show that the slave has that quirk
	 * @returns {HTMLSpanElement}
	 */
	function showQuirk(text, quirk, carrier=false) {
		if (App.Data.geneticQuirks.get(quirk) === undefined) {
			throw new Error(`Unknown quirk "${quirk}"! The quirk must exist in App.Data.geneticQuirks to be valid`);
		}
		let span = App.UI.DOM.makeElement("span", text);

		// color the text
		if (carrier) {
			span.classList.add("deepskyblue");
		} else {
			span.classList.add("dodgerblue");
		}

		// add tooltip
		span.tabIndex = 0;
		span.classList.add("has-tooltip");
		tippy(span, {
			content: App.UI.DOM.makeElement(
				"span",
				App.Data.geneticQuirks.get(quirk).title + "; " + App.Data.geneticQuirks.get(quirk).description
			),
		});

		return span;
	}

	if (V.geneticMappingUpgrade >= 1) {
		if (slave.geneticQuirks.albinism === 2) {
			r.push(`${He} is an`, showQuirk("albino", "albinism"));
			r.addToLast(`.`);
		} else if (slave.geneticQuirks.albinism === 1 && V.geneticMappingUpgrade >= 3) {
			r.push(`${He} is a carrier of the`, showQuirk("albinism", "albinism", true), `gene.`);
		}
		if (slave.geneticQuirks.dwarfism === 2 && slave.geneticQuirks.gigantism === 2) {
			r.push(`${He} has both`, showQuirk("dwarfism", "dwarfism"), `and`, showQuirk("gigantism", "gigantism"));
			r.addToLast(`.`);
		} else if (slave.geneticQuirks.dwarfism === 2) {
			r.push(`${He} has`, showQuirk("dwarfism", "dwarfism"));
			r.addToLast(`.`);
		} else if (slave.geneticQuirks.gigantism === 2) {
			r.push(`${He} has`, showQuirk("gigantism", "gigantism"));
			r.addToLast(`.`);
		}
		if (slave.geneticQuirks.dwarfism === 1 && V.geneticMappingUpgrade >= 3) {
			r.push(`${He} is a carrier of the`, showQuirk("dwarfism", "dwarfism", true), `gene.`);
		}
		if (slave.geneticQuirks.gigantism === 1 && V.geneticMappingUpgrade >= 3) {
			r.push(`${He} is a carrier of the`, showQuirk("gigantism", "gigantism", true), `gene.`);
		}
		if (slave.geneticQuirks.progeria >= 2) {
			r.push(`${He} has`, showQuirk("progeria", "progeria"));
			r.addToLast(`${slave.geneticQuirks.neoteny === 3 ? ", 但尚未成为问题" : ""}.`);
			if (slave.geneticQuirks.neoteny >= 2) {
				r.push(`Oddly enough, ${he} also possesses`, showQuirk("neotenic", "neoteny"), `特质，但它们不会有机会表达。`);
			}
		} else if (slave.geneticQuirks.neoteny >= 2) {
			r.push(`${He} has a genetic makeup that ${slave.geneticQuirks.neoteny === 2 ? "renders" : "will render"} ${him}`, showQuirk("neotenic", "neoteny"));
			r.addToLast(`.`);
		}
		if (slave.geneticQuirks.progeria === 1 && V.geneticMappingUpgrade >= 3) {
			r.push(`${He} is a carrier of the`, showQuirk("progeria", "progeria", true), `gene.`);
		}
		if (slave.geneticQuirks.neoteny === 1 && V.geneticMappingUpgrade >= 3) {
			r.push(`${He} 是可能产生……的特质的携带者`, showQuirk("neotenous", "neoteny", true), `development if expressed.`);
		}
		if (typeof slave.geneticQuirks.heterochromia === "string") {
			r.push(`${He} has a gene that makes ${his}`, showQuirk("eyes two different colors", "heterochromia"));
			r.addToLast(`.`);
		} else if (slave.geneticQuirks.heterochromia === 1 && V.geneticMappingUpgrade >= 3) {
			r.push(`${He} is a carrier of the`, showQuirk("heterochromia", "heterochromia", true), `gene.`);
		}
		if (slave.geneticQuirks.androgyny === 2) {
			r.push(`${He} has a hormonal condition resulting in`, showQuirk("androgyny", "androgyny"));
			r.addToLast(`.`);
		} else if (slave.geneticQuirks.androgyny === 1 && V.geneticMappingUpgrade >= 3) {
			r.push(`${He} 是导致……的基因的携带者`, showQuirk("androgyny", "androgyny", true));
			r.addToLast(`.`);
		}
		if (slave.geneticQuirks.pFace === 2) {
			r.push(`${He} 具有一种与……相关的极其罕见的特质`, showQuirk("perfect facial beauty", "pFace"));
			r.addToLast(`.`);
			if (slave.geneticQuirks.uFace === 2) {
				r.push(`Oddly enough, ${he} also possesses a conflicting trait for`, showQuirk("raw facial ugliness", "uFace"));
				r.addToLast(`; 两者相互抵消，趋于平均。`);
			}
		} else if (slave.geneticQuirks.uFace === 2) {
			r.push(`${He} 拥有一种极其罕见的特质，该特质与某些`, showQuirk("ugliest mugs", "uFace"), `in history.`);
		}
		if (slave.geneticQuirks.pFace === 1 && slave.geneticQuirks.uFace === 1 && V.geneticMappingUpgrade >= 3) {
			r.push(`${He} 是一种自相矛盾的特质组合的携带者，这种组合可能导致两种结果中的任意一种`, showQuirk("perfect facial beauty", "pFace", true), ` or `, showQuirk("raw facial ugliness", "uFace", true));
			r.addToLast(`.`);
		} else if (slave.geneticQuirks.pFace === 1 && V.geneticMappingUpgrade >= 3) {
			r.push(`${He} 是某种特质组合的携带者，这种组合可能导致`, showQuirk("perfect facial beauty", "pFace", true));
			r.addToLast(`.`);
		} else if (slave.geneticQuirks.uFace === 1 && V.geneticMappingUpgrade >= 3) {
			r.push(`${He} 是某种特质组合的携带者，这种组合可能导致`, showQuirk("raw facial ugliness", "uFace", true));
			r.addToLast(`.`);
		}
		if (slave.geneticQuirks.potent === 2) {
			r.push(`${He} is naturally`, showQuirk("potent", "potent"));
			r.addToLast(`${isVirile(slave) ? " and excels at impregnation" : ""}.`);
		} else if (slave.geneticQuirks.potent === 1 && V.geneticMappingUpgrade >= 3) {
			r.push(`${He} 是某种遗传状况的携带者，该状况会导致……增加`, showQuirk("potency", "potent", true));
			r.addToLast(`.`);
		}
		if (slave.geneticQuirks.fertility === 2 && slave.geneticQuirks.hyperFertility === 2) {
			r.push(`${He} 具有一种独特的遗传状况，会导致`, showQuirk("inhumanly high", "hyperFertility"), showQuirk("fertility", "fertility"));
			if (slave.ovaries === 1 || slave.mpreg === 1) {
				r.addToLast(`; 高风险性交会导致多胎妊娠。`);
			} else {
				r.addToLast(`.`);
			}
		} else if (slave.geneticQuirks.hyperFertility === 2) {
			r.push(`${He} is prone to`, showQuirk("extreme fertility", "hyperFertility"));
			if (slave.ovaries === 1 || slave.mpreg === 1) {
				r.push(`并且很可能会经历多胎妊娠。`);
			} else {
				r.addToLast(`.`);
			}
		} else if (slave.geneticQuirks.fertility === 2) {
			r.push(`${He} is naturally`, showQuirk("fertile", "fertility"));
			if (slave.ovaries === 1 || slave.mpreg === 1) {
				r.push(`and prone to having twins.`);
			} else {
				r.addToLast(`.`);
			}
		}
		if (slave.geneticQuirks.hyperFertility === 1 && V.geneticMappingUpgrade >= 3) {
			r.push(`${He} 是一种遗传状况的携带者，会导致`, showQuirk("hyper-fertility", "hyperFertility", true));
			r.addToLast(`.`);
		}
		if (slave.geneticQuirks.fertility === 1 && V.geneticMappingUpgrade >= 3) {
			r.push(`${He} 是某种遗传状况的携带者，该状况会导致……增加`, showQuirk("fertility", "fertility", true));
			r.addToLast(`.`);
		}
		if (slave.geneticQuirks.superfetation === 2) {
			r.push(`${He} 具有一种罕见的遗传缺陷，会导致`, showQuirk("pregnancy to not block ovulation", "superfetation"));
			if (slave.broodmother !== 0) {
				r.addToLast(`; not that it matters with ${his} broodmother implant superseding it.`);
			} else if (isFertile(slave, true)) {
				r.addToLast(`; ${he} 完全有可能在已经怀孕的情况下再次受孕。`);
			} else {
				r.addToLast(`; not that it matters when ${he} can't get pregnant.`);
			}
		} else if (slave.geneticQuirks.superfetation === 1 && V.geneticMappingUpgrade >= 3) {
			r.push(`${He} 是一种会导致以下问题的基因缺陷携带者：`, showQuirk("superfetation", "superfetation", true));
			r.addToLast(`.`);
		}
		if (slave.geneticQuirks.polyhydramnios === 2 || (slave.geneticQuirks.polyhydramnios === 1 && V.geneticMappingUpgrade >= 3)) {
			r.push(showQuirk("Polyhydramnios", "polyhydramnios", true), `runs in ${his} family.`);
		}
		if (slave.geneticQuirks.uterineHypersensitivity === 2) {
			r.push(`${He} 拥有一种罕见的遗传特征，会导致`, showQuirk("uterine hypersensitivity", "uterineHypersensitivity"));
			if (slave.ovaries === 1 || slave.mpreg === 1) {
				r.addToLast(`; 怀孕和分娩对其而言将极其愉悦 ${him}.`);
			} else {
				r.addToLast(`; it has little effect on those unable to bear children.`);
			}
		} else if (slave.geneticQuirks.uterineHypersensitivity === 1 && V.geneticMappingUpgrade >= 3) {
			r.push(`${He} 是一种遗传性状的携带者，该性状会导致`, showQuirk("uterine hypersensitivity", "uterineHypersensitivity", true));
			r.addToLast(`.`);
		}
		if (slave.geneticQuirks.macromastia === 3 && slave.geneticQuirks.gigantomastia === 3) {
			r.push(`${He} has dormant`, showQuirk("extreme", "macromastia"), showQuirk("gigantomastia", "gigantomastia"));
			r.addToLast(`; 激素影响可能使其活化。`);
		} else if (slave.geneticQuirks.macromastia === 2 && slave.geneticQuirks.gigantomastia === 2) {
			r.push(`${He} has an abnormal strain of`, showQuirk("gigantomastia", "gigantomastia"), `and will experience constant`, showQuirk("excessive breast growth", "macromastia"));
			r.addToLast(`.`);
		} else if (slave.geneticQuirks.gigantomastia >= 2) {
			r.push(`${He} has`);
			if (slave.geneticQuirks.gigantomastia === 3) {
				r.push(`dormant`, showQuirk("gigantomastia", "gigantomastia"));
				r.addToLast(`; 激素影响可能使其活化。`);
			} else {
				r.push(showQuirk("gigantomastia", "gigantomastia"), `并会出现乳房过度发育。`);
			}
		} else if (slave.geneticQuirks.macromastia >= 2) {
			r.push(`${He} has`);
			if (slave.geneticQuirks.macromastia === 3) {
				r.push(`dormant`, showQuirk("macromastia", "macromastia"));
				r.addToLast(`; 激素影响可能使其活化。`);
			} else {
				r.push(showQuirk("macromastia", "macromastia"), `并会出现乳腺组织过度发育。`);
			}
		}
		if (slave.geneticQuirks.gigantomastia === 1 && V.geneticMappingUpgrade >= 3) {
			r.push(`${He} 是一种会导致以下问题的基因缺陷携带者：`, showQuirk("gigantomastia", "gigantomastia", true));
			r.addToLast(`.`);
		}
		if (slave.geneticQuirks.macromastia === 1 && V.geneticMappingUpgrade >= 3) {
			r.push(`${He} 是一种会导致以下问题的基因缺陷携带者：`, showQuirk("macromastia", "macromastia", true));
			r.addToLast(`.`);
		}
		if (slave.geneticQuirks.galactorrhea >= 2) {
			r.push(`${He} is predisposed to`, showQuirk("galactorrhea", "galactorrhea"));
			if (slave.geneticQuirks.galactorrhea === 2 && slave.lactation > 0) {
				r.addToLast(`, not that it matters when ${he} is already lactating.`);
			} else {
				r.push(`and will likely begin lactating inappropriately ${slave.geneticQuirks.galactorrhea === 2 ? "sooner or later" : "later in life"}.`);
			}
		} else if (slave.geneticQuirks.galactorrhea === 1 && V.geneticMappingUpgrade >= 3) {
			r.push(`${He} 是一种携带可导致以下情况的基因的携带者`, showQuirk("galactorrhea", "galactorrhea", true));
			r.addToLast(`.`);
		}
		if (slave.geneticQuirks.wellHung === 2) {
			if (slave.physicalAge <= 16 && slave.hormoneBalance < 100 && slave.dick > 0) {
				r.push(`${He} is likely to experience an`, showQuirk("inordinate amount of penile growth", "wellHung"), `during ${his} physical development.`);
			} else if (slave.dick > 0) {
				r.push(`${He} is`, showQuirk("predisposed to having an enormous dick", "wellHung"));
				r.addToLast(`, 尽管它不太可能自然生长得比现在更大。`);
			} else {
				r.push(`${He} is`, showQuirk("predisposed to having an enormous dick", "wellHung"));
				r.addToLast(`, or would be, if ${he} had one.`);
			}
		} else if (slave.geneticQuirks.wellHung === 1 && V.geneticMappingUpgrade >= 3) {
			r.push(`${He} 是一种会导致以下疾病的基因携带者：`, showQuirk("enhanced penile development", "wellHung", true));
			r.addToLast(`.`);
		}
		if (slave.geneticQuirks.rearLipedema === 2) {
			r.push(`${His} body uncontrollably`, showQuirk(`builds fat on ${his} rear`, "rearLipedema"));
			r.addToLast(`, resulting in constant growth.`);
		} else if (slave.geneticQuirks.rearLipedema === 1 && V.geneticMappingUpgrade >= 3) {
			r.push(`${He} 是一种会导致以下问题的基因缺陷携带者：`, showQuirk(`lipedema`, "rearLipedema", true));
			r.addToLast(`.`);
		}
		if (slave.geneticQuirks.wGain === 2 && slave.geneticQuirks.wLoss === 2) {
			r.push(`${He} has irregular`, showQuirk("leptin", "wGain"), showQuirk("production", "wLoss"), `并且体重会发生变化。`);
		} else if (slave.geneticQuirks.wGain === 2) {
			r.push(`${He} has`, showQuirk("hyperleptinemia", "wGain"), `并且很容易增重。`);
		} else if (slave.geneticQuirks.wLoss === 2) {
			r.push(`${He} has`, showQuirk("hypoleptinemia", "wLoss"), `并且很容易减重。`);
		}
		if (slave.geneticQuirks.wGain === 1 && V.geneticMappingUpgrade >= 3) {
			r.push(`${He} is a`, showQuirk("hyperleptinemia", "wGain", true), `carrier.`);
		}
		if (slave.geneticQuirks.wLoss === 1 && V.geneticMappingUpgrade >= 3) {
			r.push(`${He} is a`, showQuirk("hypoleptinemia", "wLoss", true), `carrier.`);
		}
		if (slave.geneticQuirks.mGain === 2 && slave.geneticQuirks.mLoss === 2) {
			r.push(`${He} 存在严重的基因缺陷，导致`, showQuirk("easily developed", "mGain"), `but`, showQuirk("constantly dwindling", "mLoss"), `muscle mass.`);
		} else if (slave.geneticQuirks.mGain === 2) {
			r.push(`${He} has`, showQuirk("myotonic hypertrophy", "mGain"), `并且很容易增长肌肉量。`);
		} else if (slave.geneticQuirks.mLoss === 2) {
			r.push(`${He} has`, showQuirk("myotonic dystrophy", "mLoss"), `并且会迅速流失肌肉量。`);
		}
		if (slave.geneticQuirks.mGain === 1 && V.geneticMappingUpgrade >= 3) {
			r.push(`${He} is a`, showQuirk("myotonic hypertrophy", "mGain", true), `carrier.`);
		}
		if (slave.geneticQuirks.mLoss === 1 && V.geneticMappingUpgrade >= 3) {
			r.push(`${He} is a`, showQuirk("myotonic dystrophy", "mLoss", true), `carrier.`);
		}
		if (slave.genes === "XY" && !V.seeDicksAffectsPregnancy) {
			r.push(`Analysis of ${his} sperm shows that ${he} has a ${slave.spermY}% chance of fathering a son.`);
		}
	}
	r.toParagraph();
	return r.container();
};

/**
 * @param {FC.SlaveState} slave
 * @returns {string} Description of slave's flower
 */
App.Desc.flower = function(slave) {
	if (slave.dick > 0 && slave.balls === 0) {
		return `一朵白兰花，黑色的花蕊僵硬地挺立着。`;
	} else if (slave.dick > 0) {
		return `一朵牵牛花，边缘浅淡，中央是褶皱的粉色花心。`;
	} else if (slave.addict > 5) {
		return `一朵硕大的罂粟，花茎上的蒴果闪烁着黑色的鸦片汁液。`;
	} else if (slave.vagina === 0) {
		return `一朵白百合，纯洁无瑕。`;
	} else if (slave.pregType > 3 && slave.pregKnown === 1) {
		return `一朵粉红的莲花，美丽而丰饶。`;
	} else if (slave.energy > 95) {
		return `a flamboyant tiger lily.`;
	} else if (slave.actualAge > 40) {
		return `an elegant, mature orchid.`;
	} else if (slave.actualAge < 20) {
		return `an innocent little peony.`;
	} else if (slave.boobs > 2000) {
		return `a huge round sunflower.`;
	} else {
		return `a nice red rose.`;
	}
};

/**
 * @param {FC.SlaveState} slave
 * @returns {string} Image associated with slave
 */
App.Desc.image = function(slave) {
	if (slave.dick > 0 && slave.balls === 0) {
		return `sodomy.`;
	} else if (slave.dick > 0) {
		return `stiff pricks.`;
	} else if (slave.skill.oral >= 100) {
		return `oral sex.`;
	} else if (slave.boobs > 1000) {
		return `boobs.`;
	} else if (slave.vagina === -1) {
		return `sodomy.`;
	} else {
		return `阴户。`;
	}
};
