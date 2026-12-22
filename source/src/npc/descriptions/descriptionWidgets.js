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
		return `${His}的指甲修长优雅。`;
	} else if (slave.nails === 2) {
		return `${His}的指甲与${his}${hairColorCn(slave.hColor)}的头发颜色相配。`;
	} else if (slave.nails === 3) {
		return `${His} 指甲尖锐，呈爪状。`;
	} else if (slave.nails === 4) {
		return `${His} 指甲明亮闪耀。`;
	} else if (slave.nails === 5) {
		return `${His} 指甲又长又俗艳，是站街女式的风格。`;
	} else if (slave.nails === 6) {
		return `${His} 指甲鲜艳夺目。`;
	} else if (slave.nails === 7) {
		return `${His} 指甲鲜艳夺目，颜色与 ${his} ${hairColorCn(slave.hColor)} 头发。`;
	} else if (slave.nails === 8) {
		return `${His} 指甲闪亮，呈金属质感。`;
	} else if (slave.nails === 9) {
		return `${His} 指甲闪亮、呈金属质感，并且与……颜色相配 ${his} ${hairColorCn(slave.hColor)} 头发。`;
	} else {
		return `${His}的指甲被整齐地修剪过。`;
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
		return `${His}的妆容与${his}的${hairColorCn(slave.hColor)}色头发色调相配。`;
	} else if (slave.makeup === 4) {
		return `${He}化着典型而俗艳的站街女妆容。`;
	} else if (slave.makeup === 5) {
		return `${He}化着惹眼的霓虹妆。`;
	} else if (slave.makeup === 6) {
		return `${His} 的霓虹妆容与 ${his} ${hairColorCn(slave.hColor)} 头发颜色相协调。`;
	} else if (slave.makeup === 7) {
		return `${He}化着昂贵、带金属光泽的妆容。`;
	} else if (slave.makeup === 8) {
		return `${His}金属妆容与${his}的${hairColorCn(slave.hColor)}头发色彩相配。`;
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
			r += `${His} 的目光空洞`;
		} else if (getLeftEyeType(slave) === 2 && getRightEyeType(slave) === 2) {
			r += `${He}有 ${App.Desc.eyesColor(slave, "colored glass")}`;
		} else {
			const HC = hasVisibleHeterochromia(slave) ? 1 : 0;
			if (hasBothEyes(slave)) {
				r += `${His} 的眼睛黯淡无光`;
			} else {
				r += `${His} 的眼睛黯淡无光`;
			}
			if (descType === DescType.MARKET && V.PC.skill.medicine >= 50 || V.PC.skill.slaving >= 50) {
				r += `, unfocused`;
				if (HC) {
					r += `, heterochromatic,`;
				}
				r += `且显然无法运作`;
			} else {
				if (HC) {
					r += `, heterochromatic,`;
				}
				r += `且目光涣散`;
			}
		}
		r += `, `;
		if (slave.fetish === Fetish.MINDBROKEN) {
			r += `适合空洞表情的常驻装饰${his} 脸； ${he} 缺乏形成高阶思维的能力，完全依赖他人代为思考 ${him}.`;
		} else if (slave.intelligence > 95) {
			r += `但 ${his} 表情揭示 ${he} 是敏锐、迅速、狡猾的； `;
			if (slave.intelligence + slave.intelligenceImplant >= 130) {
				r += `以${his}的学历，${he}<span class="deepskyblue">才华横溢</span>得几乎无人能及，${he}近乎无与伦比。 `;
			} else if (slave.intelligence + slave.intelligenceImplant <= 95) {
				r += `然而，由于${his}所受的误人教育，${he}不过是<span class="orangered">非常聪明</span>。 `;
			} else if (slave.intelligenceImplant >= 15) {
				r += `${he} 既 <span class="deepskyblue">聪明绝顶</span> 又 `;
				if (slave.intelligenceImplant >= 30) {
					r += `well `;
				}
				r += `educated. `;
			} else if (slave.intelligenceImplant <= -15) {
				// placeholder as this is a technical impossibility for now
			} else {
				r += `${he} 是如此 <span class="deepskyblue">聪明绝顶</span> 以至于 ${his} `;
				if (slave.intelligenceImplant > 0) {
					r += `meager`;
				} else {
					r += `缺乏`;
				}
				r += `教育是不重要的。`;
			}
		} else if (slave.intelligence > 50) {
			if (slave.intelligence + slave.intelligenceImplant > 95) {
				r += `但 ${his} 表情揭示 ${he} 是敏锐、机敏、狡猾；具有 ${his} 教育， ${he} 可以被认为是 <span class="deepskyblue">聪明绝顶</span> `;
			} else if (slave.intelligence + slave.intelligenceImplant <= 50) {
				r += `但 ${his} 的面容充满智慧；具有 ${his} 错误教育，然而， ${he} 的表现仅仅是 <span class="orangered">高于平均水平</span> `;
			} else if (slave.intelligenceImplant >= 15) {
				r += `但 ${his} 的面容充满智慧； ${he} 既 <span class="deepskyblue">极其聪明</span> 又 `;
				if (slave.intelligenceImplant >= 30) {
					r += `well `;
				}
				r += `educated. `;
			} else {
				r += `但 ${his} 的面容充满智慧； ${he} 是如此 <span class="deepskyblue">高度聪明</span> 以至于 ${his} `;
				if (slave.intelligenceImplant > 0) {
					r += `meager`;
				} else if (slave.intelligenceImplant <= -15) {
					r += `miseducation`;
				} else {
					r += `缺乏`;
				}
				r += `教育是不重要的。`;
			}
		} else if (slave.intelligence > 15) {
			if (slave.intelligence + slave.intelligenceImplant > 50) {
				r += `但 ${his} 的面容充满智慧；具有 ${his} 教育， ${he}可以被认为 <span class="deepskyblue">高度聪明.</span>`;
			} else if (slave.intelligence + slave.intelligenceImplant <= 15) {
				r += `但 ${his} 表情揭示 ${his} 聪明；与 ${his} 错误教育，然而， ${he}仅仅执行 <span class="orangered">一般.</span>`;
			} else if (slave.intelligenceImplant >= 15) {
				r += `但 ${his} 表情揭示 ${his} 聪明； ${he}是高于平均水平的智力<span class="deepskyblue">高于平均水平的智力</span>和`;
				if (slave.intelligenceImplant >= 30) {
					r += `well `;
				}
				r += `educated. `;
			} else if (slave.intelligenceImplant <= -15) {
				r += `但 ${his} 表情揭示 ${his} 聪明； ${he}是高于平均水平的智力<span class="deepskyblue">高于平均水平的智力</span>尽管${his} 错误教育。 `;
			} else {
				r += `但 ${his} 表情揭示 ${his} 聪明； ${he}具有 <span class="deepskyblue">高于平均水平的智力</span> 尽管受教育程度不高。`;
			}
		} else if (slave.intelligence >= -15) {
			if (slave.intelligence + slave.intelligenceImplant > 15) {
				r += `但 ${his} 表情揭示 ${his} 聪明；与 ${his} 教育， ${he}可以被认为具有 <span class="deepskyblue">高于平均水平的智力.</span>`;
			} else if (slave.intelligence + slave.intelligenceImplant < -15) {
				r += `但 ${his} 表情揭示 ${his} 机警；带有 ${his} 错误教育，然而， ${he}表现出<span class="orangered">低于平均水平的智力。</span>`;
			} else if (slave.intelligenceImplant >= 15) {
				r += `但 ${his} 表情揭示 ${his} 机警； ${he} 智力中等，因为身为 `;
				if (slave.intelligenceImplant >= 30) {
					r += `well `;
				}
				r += `educated. `;
			} else if (slave.intelligenceImplant <= -15) {
				r += `但 ${his} 表情揭示 ${his} 机警； ${he} 的智力一般，即使有 ${his} 错误教育。 `;
			} else {
				r += `但 ${his} 表情揭示 ${his} 机警； ${he} 智力平平，且受教育不足。 `;
			}
		} else if (slave.intelligence >= -50) {
			if (slave.intelligence + slave.intelligenceImplant >= -15) {
				r += `但 ${his} 表情揭示 ${his} 机警；带有 ${his} 教育， ${he} 可被视为智力中等。 `;
			} else if (slave.intelligence + slave.intelligenceImplant < -50) {
				r += `但 ${his} 表情揭示 ${he} 的智力有些低下；有 ${his} 错误教育，然而， ${he} 与其说是 <span class="orangered"> 一个聪明人。</span> `;
			} else if (slave.intelligenceImplant >= 15) {
				r += `但 ${his} 表情揭示 ${he} 相当昏暗； ${he} 的智力在 <span class="orangered"> 低于平均水平 </span> 尽管曾经接受过 `;
				if (slave.intelligenceImplant >= 30) {
					r += `thoroughly `;
				}
				r += `educated. `;
			} else if (slave.intelligenceImplant <= -15) {
				r += `但 ${his} 表情揭示 ${he} 相当昏暗； ${he} 的智力在 <span class="orangered"> 低于平均水平 </span> 在服用 <span class="orangered"> 之前 ${his} 误教育的因素考虑在内。`;
			} else {
				r += `但 ${his} 表情揭示 ${he} 相当昏暗； ${he} 的智力在 <span class="orangered"> 低于平均水平 </span> 并且受教育程度很差。`;
			}
		} else if (slave.intelligence >= -95) {
			if (slave.intelligence + slave.intelligenceImplant >= -50) {
				r += `但 ${his} 表情揭示 ${he} 的智力有些低下；即使有 ${his} 教育， ${he}只能被认为<span class="orangered">低于平均水平的智力.</span>`;
			} else if (slave.intelligence + slave.intelligenceImplant < -95) {
				r += `但 ${his} 表情揭示 ${he} 与……一样迟钝 ${his} 眼睛；带有 ${his} 错误教育，然而， ${he}也许可以称作<span class="orangered">一个彻头彻尾的傻瓜.</span>`;
			} else if (slave.intelligenceImplant >= 15) {
				r += `但 ${his} 表情揭示 ${he} 与……一样迟钝 ${his} 眼睛； ${he}尽管拥有<span class="orangered">相当愚蠢</span>`;
				if (slave.intelligenceImplant >= 30) {
					r += `先进的`;
				} else {
					r += `some`;
				}
				r += ` education. `;
			} else if (slave.intelligenceImplant <= -15) {
				r += `但 ${his} 表情揭示 ${he} 与……一样迟钝 ${his} 眼睛； ${he}是<span class="orangered">非常愚蠢</span>${his}错误的教育影响甚微。`;
			} else {
				r += `但 ${his} 表情揭示 ${he} 与……一样迟钝 ${his} 眼睛； ${he}是<span class="orangered">相当愚蠢</span>且无知的。`;
			}
		} else {
			r += `不过你怀疑即便这样也不会有太大差别 ${he} 可以看到； `;
			if (slave.intelligence + slave.intelligenceImplant >= -95) {
				r += `即便有${his}的学历，${he}仍然<span class="orangered">非常愚蠢</span>。`;
			} else if (slave.intelligence + slave.intelligenceImplant < -115) {
				r += `由于${his}所受的误人教育，${he}简直可以算是<span class="orangered">脑死亡</span>，因为${him}要花那么久才能形成一个连贯的想法。 `;
			} else if (slave.intelligenceImplant > 0) {
				r += `${he} 是 <span class="orangered"> 个傻瓜，</span> 但不知怎的仍记得所受教育的基础内容。 `;
			} else if (slave.intelligenceImplant <= -15) {
				r += `${he}是如此的<span class="orangered">蠢货</span>，以至于${his}所受的误人教育完全看不出来。 `;
			} else {
				r += `${he}是<span class="orangered">一个傻瓜,</span>而且极其无知。`;
			}
		}
	} else {
		if (slave.fetish === Fetish.MINDBROKEN) {
			r += `${His} ${App.Desc.eyesColor(slave, "", "eye", "eyes", false)} ${hasBothEyes(slave) ? "are" : "is"}迟钝而空洞；${he} 缺乏进行高阶思维的能力。`;
		} else if (slave.intelligence > 95) {
			r += `${His} ${App.Desc.eyeColor(slave)}目光敏锐、迅速而狡猾； `;
			if (slave.intelligence + slave.intelligenceImplant >= 130) {
				r += `以${his}的学历，${he}<span class="deepskyblue">才华横溢</span>得几乎无人能及，${he}近乎无与伦比。 `;
			} else if (slave.intelligence + slave.intelligenceImplant <= 95) {
				r += `然而，由于${his}所受的误人教育，${he}不过是<span class="orangered">非常聪明</span>。 `;
			} else if (slave.intelligenceImplant >= 15) {
				r += `${he} 既 <span class="deepskyblue">聪明绝顶</span> 又 `;
				if (slave.intelligenceImplant >= 30) {
					r += `well `;
				}
				r += `educated. `;
			} else if (slave.intelligenceImplant <= -15) {
				// placeholder as this is a technical impossibility for now
			} else {
				r += `${he} 是如此 <span class="deepskyblue">聪明绝顶</span> 以至于 ${his} `;
				if (slave.intelligenceImplant > 0) {
					r += `meager`;
				} else {
					r += `缺乏`;
				}
				r += `教育是不重要的。`;
			}
		} else if (slave.intelligence > 50) {
			if (slave.intelligence + slave.intelligenceImplant > 95) {
				r += `${His} ${App.Desc.eyeColor(slave)}目光敏锐、迅速而狡猾；凭借 ${his} 教育，${he} 可以被认为是 <span class="deepskyblue">聪明绝顶</span> `;
			} else if (slave.intelligence + slave.intelligenceImplant <= 50) {
				r += `${His} ${App.Desc.eyesColor(slave, "", "eye", "eyes", false)} ${hasBothEyes(slave) ? "are" : "is"} 充满智慧；充满 ${his} 错误教育，然而， ${he} 的表现仅仅是 <span class="orangered">高于平均水平</span> `;
			} else if (slave.intelligenceImplant >= 15) {
				r += `${His} ${App.Desc.eyesColor(slave, "", "eye", "eyes", false)} ${hasBothEyes(slave) ? "are" : "is"} 充满智慧； ${he} 既 <span class="deepskyblue">极其聪明</span> 又 `;
				if (slave.intelligenceImplant >= 30) {
					r += `well `;
				}
				r += `educated. `;
			} else {
				r += `${His} ${App.Desc.eyesColor(slave, "", "eye", "eyes", false)} ${hasBothEyes(slave) ? "are" : "is"} 充满智慧； ${he} 是如此 <span class="deepskyblue">高度聪明</span> 以至于 ${his} `;
				if (slave.intelligenceImplant > 0) {
					r += `meager`;
				} else if (slave.intelligenceImplant <= -15) {
					r += `miseducation`;
				} else {
					r += `缺乏`;
				}
				r += `教育是不重要的。`;
			}
		} else if (slave.intelligence > 15) {
			r += `${His} ${App.Desc.eyesColor(slave, "", "eye", "eyes", false)} ${hasBothEyes(slave) ? "are" : "is"} `;
			if (slave.intelligence + slave.intelligenceImplant > 50) {
				r += `充满智慧；带有 ${his} 教育， ${he}可以被认为 <span class="deepskyblue">高度聪明.</span>`;
			} else if (slave.intelligence + slave.intelligenceImplant <= 15) {
				r += `聪明；带有 ${his} 错误教育，然而， ${he}仅仅执行 <span class="orangered">一般.</span>`;
			} else if (slave.intelligenceImplant >= 15) {
				r += `聪明； ${he}是高于平均水平的智力<span class="deepskyblue">高于平均水平的智力</span>和`;
				if (slave.intelligenceImplant >= 30) {
					r += `well `;
				}
				r += `educated. `;
			} else if (slave.intelligenceImplant <= -15) {
				r += `聪明； ${he}是高于平均水平的智力<span class="deepskyblue">高于平均水平的智力</span>尽管${his} 错误教育。 `;
			} else {
				r += `聪明； ${he}具有 <span class="deepskyblue">高于平均水平的智力</span> 尽管受教育程度不高。`;
			}
		} else if (slave.intelligence >= -15) {
			r += `${His} ${App.Desc.eyesColor(slave, "", "eye", "eyes", false)} ${hasBothEyes(slave) ? "are" : "is"} `;
			if (slave.intelligence + slave.intelligenceImplant > 15) {
				r += `聪明；带有 ${his} 教育， ${he}可以被认为具有 <span class="deepskyblue">高于平均水平的智力.</span>`;
			} else if (slave.intelligence + slave.intelligenceImplant < -15) {
				r += `警觉；带有 ${his} 错误教育，然而， ${he}表现出<span class="orangered">低于平均水平的智力。</span>`;
			} else if (slave.intelligenceImplant >= 15) {
				r += `警觉； ${he} 智力中等，因为身为 `;
				if (slave.intelligenceImplant >= 30) {
					r += `well `;
				}
				r += `educated. `;
			} else if (slave.intelligenceImplant <= -15) {
				r += `警觉； ${he} 的智力一般，即使有 ${his} 错误教育。 `;
			} else {
				r += `警觉； ${he} 智力平平，且受教育不足。 `;
			}
		} else if (slave.intelligence >= -50) {
			r += `${His} ${App.Desc.eyesColor(slave, "", "eye", "eyes", false)} ${hasBothEyes(slave) ? "are" : "is"} `;
			if (slave.intelligence + slave.intelligenceImplant >= -15) {
				r += `警觉；带有 ${his} 教育， ${he} 可被视为智力中等。 `;
			} else if (slave.intelligence + slave.intelligenceImplant < -50) {
				r += `昏暗；带有 ${his} 错误教育，然而， ${he} 与其说是 <span class="orangered"> 一个聪明人。</span> `;
			} else if (slave.intelligenceImplant >= 15) {
				r += `昏暗； ${he} 的智力在 <span class="orangered"> 低于平均水平 </span> 尽管曾经接受过 `;
				if (slave.intelligenceImplant >= 30) {
					r += `thoroughly `;
				}
				r += `educated. `;
			} else if (slave.intelligenceImplant <= -15) {
				r += `昏暗； ${he} 的智力在 <span class="orangered"> 低于平均水平 </span> 在服用 <span class="orangered"> 之前 ${his} 误教育的因素考虑在内。`;
			} else {
				r += `昏暗； ${he} 的智力在 <span class="orangered"> 低于平均水平 </span> 并且受教育程度很差。`;
			}
		} else if (slave.intelligence >= -95) {
			r += `${His} ${App.Desc.eyesColor(slave, "", "eye", "eyes", false)} ${hasBothEyes(slave) ? "are" : "is"} `;
			if (slave.intelligence + slave.intelligenceImplant >= -50) {
				r += `昏暗；即使有 ${his} 教育， ${he}只能被认为<span class="orangered">低于平均水平的智力.</span>`;
			} else if (slave.intelligence + slave.intelligenceImplant < -95) {
				r += `暗淡；带有 ${his} 错误教育，然而， ${he}也许可以称作<span class="orangered">一个彻头彻尾的傻瓜.</span>`;
			} else if (slave.intelligenceImplant >= 15) {
				r += `暗淡； ${he}尽管拥有<span class="orangered">相当愚蠢</span>`;
				if (slave.intelligenceImplant >= 30) {
					r += `先进的`;
				} else {
					r += `some`;
				}
				r += ` education. `;
			} else if (slave.intelligenceImplant <= -15) {
				r += `暗淡； ${he}是<span class="orangered">非常愚蠢</span>${his}错误的教育影响甚微。`;
			} else {
				r += `暗淡； ${he}是<span class="orangered">相当愚蠢</span>且无知的。`;
			}
		} else {
			r += `${His} ${App.Desc.eyeColor(slave)}目光透露出近乎完全的麻木； `;
			if (slave.intelligence + slave.intelligenceImplant >= -95) {
				r += `即便有${his}的学历，${he}仍然<span class="orangered">非常愚蠢</span>。 `;
			} else if (slave.intelligence + slave.intelligenceImplant < -115) {
				r += `由于${his}所受的误人教育，${he}简直可以算是<span class="orangered">脑死亡</span>，因为${him}要花那么久才能形成一个连贯的想法。 `;
			} else if (slave.intelligenceImplant > 0) {
				r += `${he} 是 <span class="orangered"> 个傻瓜，</span> 但不知怎的仍记得所受教育的基础内容。 `;
			} else if (slave.intelligenceImplant <= -15) {
				r += `${he}是如此的<span class="orangered">蠢货</span>，以至于${his}所受的误人教育完全看不出来。 `;
			} else {
				r += `${he}是<span class="orangered">一个傻瓜,</span>而且极其无知。`;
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
	"使用严格模式";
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
			birthday = `; ${his}生日是在下周`;
		} else if (slave.birthWeek === 0) {
			birthday = `; ${his}生日是在上周`;
		} else {
			birthday = `; ${his}生日在 ${52 - slave.birthWeek}周后`;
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
					and = `并且`;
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
					and = `并且`;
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
			r += `是一名婴儿，只有 `;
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
			r += `是一名幼儿， `;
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
			r += `几乎是个孩子， `;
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
					r += `处于${his}四十多岁。 `;
				} else if (slave.actualAge < 60) {
					r += `处于${his}五十多岁。 `;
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
				r += `已诱发<span class="orange">神经丛刺激</span>，无论${he}活多久，都将永远拥有${bodyNCS}的身体。`;
			} else if (slave.visualAge < 13) {
				r += `已诱导<span class="orange">NCS</span>，并将在${his}的余生中拥有${bodyNCS}的身体。`;
			} else if (slave.visualAge < 20) {
				r += `目前${his}仍然拥有青少年的身体，但随着${his} <span class="orange">NCS,</span> ${he}，${boy}的年龄最终会退化，看起来又像一个小${boy}。`;
			} else {
				r += `仍有着成年人的身体，但 ${his}<span class="orange">NCS</span> 有`;
				if (slave.physicalAge - slave.visualAge <= 5) {
					r += `尚未真正开始让${his}的外表年轻化。`;
				} else if (slave.physicalAge - slave.visualAge <= 10) {
					r += `显然在${him}身上下了功夫，使${him}看起来更年轻。 `;
				} else if (slave.physicalAge - slave.visualAge <= 20) {
					r += `显然帮助${his}减去了十多岁的年龄。 `;
				} else {
					r += `被强烈年轻化了${him}。 `;
				}
			}
		} else if (slave.physicalAge !== slave.visualAge) {
			let neoteny;
			if (slave.geneticQuirks.neoteny === 2 && slave.physicalAge > slave.visualAge && (V.geneticMappingUpgrade >= 1 || slave.physicalAge >= slave.visualAge + 5)) {
				if (V.geneticMappingUpgrade > 0) {
					r += `由于${his}的幼态特征，`;
				} else {
					r += `奇怪的是， `;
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
						r += `才三十出头。 `;
					} else if (slave.visualAge < 40) {
						r += `仍处于${his}三十多岁。`;
					} else if (slave.visualAge < 45) {
						r += `barely forty. `;
					} else if (slave.visualAge < 50) {
						r += `仍然停留在${his}四十多岁。`;
					} else if (slave.visualAge < 55) {
						r += `勉强五十。`;
					} else if (slave.visualAge < 60) {
						r += `仍然停留在${his}五十多岁。`;
					} else if (slave.visualAge < 65) {
						r += `勉强六十。`;
					} else if (slave.visualAge < 70) {
						r += `仍处于${his}六十多岁。 `;
					} else if (slave.visualAge < 75) {
						r += `勉强七十。`;
					} else if (slave.visualAge < 80) {
						r += `仍处于${his}七十多岁。 `;
					} else if (slave.visualAge < 85) {
						r += `勉强八十。`;
					} else if (slave.visualAge < 90) {
						r += `仍然停留在${his}八十多岁。`;
					} else if (slave.visualAge < 95) {
						r += `勉强九十。`;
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
						r += `刚刚超过二十。`;
					} else if (slave.visualAge < 30) {
						r += `将近三十。`;
					} else if (slave.visualAge < 35) {
						r += `刚过三十。 `;
					} else if (slave.visualAge < 40) {
						r += `快四十了。 `;
					} else if (slave.visualAge < 45) {
						r += `刚过四十。 `;
					} else if (slave.visualAge < 50) {
						r += `快五十了。 `;
					} else if (slave.visualAge < 55) {
						r += `刚过五十。 `;
					} else if (slave.visualAge < 60) {
						r += `快六十了。 `;
					} else if (slave.visualAge < 65) {
						r += `刚过六十。 `;
					} else if (slave.visualAge < 70) {
						r += `快七十了。 `;
					} else if (slave.visualAge < 75) {
						r += `刚刚超过七十。 `;
					} else if (slave.visualAge < 80) {
						r += `将近八十。 `;
					} else if (slave.visualAge < 85) {
						r += `刚刚超过八十。 `;
					} else if (slave.visualAge < 90) {
						r += `将近九十。 `;
					} else if (slave.visualAge < 95) {
						r += `刚刚超过九十。 `;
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
		r += `性爱玩偶没有外部迹象显示${his}的健康状况或年龄，但当查询时，${his}的系统报告说${he}是`;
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
	"使用严格模式";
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
			r += `${slave.slaveName} 是一名 <span class="pink">四肢截肢者，</span> 但 ${he}装备了为性行为定制的阴茎-阴部肢体。${His} 的指尖可以振动，${his} 的手指关节经过设计以防止夹伤，而 ${his} 的手可以释放润滑剂。`;
		} else if (slave.am p === -3) {
			r += `${slave.slaveName} 是一名 <span class="pink">四肢截肢者，</span> 但 ${he} 装备了外观自然的机械义肢。它们覆盖着一种非常接近真实 ${slave.skin} 皮肤的材料，伺服系统也进行了降噪处理。`;
		} else if (slave.am p === -4) {
			r += `${slave.slaveName}是一名<span class="pink">四肢截肢者，</span>但${he}装备了为战斗定制的P肢。它们经过硬化、强化，反应更灵敏，并且暗藏电击指节和可伸展的前臂刀刃。`;
		} else if (slave.am p === -5) {
			r += `${slave.slaveName} 是一名 <span class="pink">四肢截肢者，</span> 但 ${he} 装备了先进的赛博义肢。这是战斗效能与愉悦工具的终极融合，能够执行多种功能。它们可以通过 ${his} 振动的手增强性体验，并通过坚硬而灵活的人造肌肉提高 ${his} 的战斗技能。它们还拥有先进的仿生皮肤，能够发送电脉冲，从而产生刺激或极端疼痛。`;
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
			r += `${his} 左臂 `;
		} else if (!hasRightArm(slave)) {
			r += `${his} 右臂 `;
		}
		if ((!hasBothArms(slave)) && (!hasBothLegs(slave))) {
			r += `并且`;
		}
		if (!hasAnyLegs(slave)) {
			r += `${his} 的双腿 `;
		} else if (!hasLeftLeg(slave)) {
			r += `${his} 左腿 `;
		} else if (!hasRightLeg(slave)) {
			r += `${his} 右腿 `;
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
	if (["ear", "cheek", "shoulder", "breast", "上臂", "下臂", "hand", "wrist", "testicle", "buttock", "thigh", "calf", "ankle", "foot"].includes(surface) || surface.startsWith("left ") || surface.startsWith("right ")) {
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
				"左耳", "右耳",
				"左脸颊", "右脸颊",
				"lips", "neck",
				"左肩", "右肩",
				"左胸", "右胸",
				"左上臂", "右上臂",
				"左下臂", "右下臂",
				"左手", "右手",
				"左腕", "右腕",
				"back", "下背部",
				"penis",
				"左睾丸", "右睾丸",
				"阴阜",
				"belly",
				"左臀部", "右臀部",
				"anus", "asshole",
				"左大腿", "右大腿",
				"左小腿", "右小腿",
				"左脚踝", "右脚踝",
				"左脚", "右脚"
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
				return limb + "性能力肢体 ";
			case 4:
				return limb + "魅力肢体 ";
			case 5:
				return limb + "战斗肢体 ";
			case 6:
				return limb + "赛博 P-Limb ";
			case 7:
				return limb + "Quad-Feline ";
			case 8:
				return limb + "Quad-Canine ";
			case 9:
				return limb + "战斗猫 ";
			case 10:
				return limb + "战斗犬 ";
			default:
				return "未知 ID: " + id;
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
			r += "双截肢。 ";
			break;
		case 3:
			r += "三截肢。 ";
			break;
		case 4:
			r += "四截肢。 ";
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
					r += "四足猫 ";
					break;
				case 8:
					r += "四足犬类 ";
					break;
				case 9:
					r += "猫科战斗 ";
					break;
				case 10:
					r += "犬科战斗 ";
					break;
				case 11:
					r += "四足牛科 ";
					break;
				case 12:
					r += "四足狐类 ";
					break;
				case 13:
					r += "四足马科 ";
					break;
			}
			if (count > 1) {
				r += "义肢。 ";
			} else {
				r += "义肢。 ";
			}
		} else {
			// only reachable with count > 1
			r += "混合义肢。 ";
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

	let r = `${He} 一直和你在一起 `;
	if (slave.weekAcquired <= 0) {
		r += `自你拥有这座生态建筑之前起，`;
	} else if (slave.weekAcquired === 1) {
		r += `自从你首次控制这座生态建筑以来, `;
	} else {
		r += `为 ${years(Math.max(weeksOwned, 1))}, `;
	}

	const sexTypes = ["mammary", "vaginal", "anal", "penetrative", "oral", "bestiality", "publicUse"];
	const totalSex = sexTypes.reduce((res, el) => res += slave.counter[el], 0);
	if (totalSex > 0) {
		r += `而且已被操了${num(totalSex)}次，包括`;
		const sexNames = {
			mammary: "乳交",
			vaginal: "阴道性交",
			anal: "肛交",
			penetrative: "插入",
			oral: "口交",
			bestiality: "兽交",
			publicUse: "市民",
		};
		r += sexTypes.filter((t) => slave.counter[t] > 0)
			.map((t) => `${num(slave.counter[t])} ${sexNames[t]}`)
			.reduce((res, ch, i, arr) => res + (i === arr.length - 1 ? ' 和 ' : ', ') + ch);
		r += `性经历。 `;
	} else {
		r += `且几乎没有或完全没有性经验 ${slave.weekAcquired > 0 ? "as your slave" : "在你的新生态建筑里"} 还未。 `;
	}

	if (weeksOwned > 0) {
		const sexDescriptions = {
			mammary: `${he} 把 ${his} 的胸部派上了用场`,
			vaginal: `${his} 的阴道被操过`,
			anal: `${he} 被肛交过`,
			penetrative: `${he} 把某物捅出了一个洞`,
			oral: `${he} 吸过某物`,
			bestiality: `${he} 跟动物发生了关系`,
			publicUse: `${he} 跟你的市民发生了关系`,
		};
		const getSexTypeScaled = (t) => slave.counter[t] * ((t === "oral") ? 0.5 : 1.0);
		const biggestSexType = sexTypes.reduce((res, el) => (getSexTypeScaled(el) > getSexTypeScaled(res)) ? el : res);
		const frequency = (weeksOwned * 112) / slave.counter[biggestSexType];
		if (frequency < 4.5) {
			r += `令人惊讶的是，这意味着 ${sexDescriptions[biggestSexType]} `;
			if (frequency < 1) {
				r += `每小时不止一次 `;
			} else if (frequency < 1.5) {
				r += `大约每小时一次 `;
			} else {
				r += `大约每 ${num(Math.round(frequency), true)} 小时 `;
			}
			r += `${he} 保持清醒。 `;
		}
	}

	if (slave.counter.reHymen > 0) {
		r += `${His} 的处女膜已经再生了 ${numberWithPluralOne(slave.counter.reHymen, "time")} 次。 `;
	}

	if (slave.lactation > 0 && slave.counter.milk < 20) {
		r += `${He} 已产出少量乳汁`;
		if (slave.counter.cum > 0) {
			r += `以及大约 ${num(slave.counter.cum)} 分升的精液`;
		}
		r += `. `;
	} else if (slave.counter.milk > 1) {
		r += `${He} 已经产出了大约 ${num(slave.counter.milk)} 升乳汁`;
		if (slave.counter.cum > 0) {
			r += `以及大约 ${num(slave.counter.cum)} 分升的精液`;
		}
		r += `. `;
	}

	if (slave.counter.birthsTotal > 0) {
		r += `${He}总共已经生过孩子${numberWithPluralOne(slave.counter.birthsTotal, "time")}; `;
		if (slave.counter.birthsTotal === slave.counter.births) {
			if (slave.counter.births === 1) {
				r += `发生了`;
			} else if (slave.counter.births === 2) {
				r += `两者都发生了 `;
			} else {
				r += `全部都发生了 `;
			}
		} else if (slave.counter.births === 1) {
			r += `其中一个发生了 `;
		} else if (slave.counter.births > 1) {
			r += `${num(slave.counter.births)} 个发生了 `;
		} else if (slave.counter.birthsTotal === 1) {
			r += `它没有发生 `;
		} else {
			r += `一个都没有发生 `;
		}
		r += `在 ${V.arcologies[0].name} 的城墙内。 `;
	}

	if (slave.counter.abortions > 0) {
		r += `${He} 总共已经发生了 ${numberWithPluralOne(slave.counter.abortions, "abortion")}。 `;
	}

	if (slave.counter.miscarriages > 0) {
		r += `${He} 总共拥有 ${numberWithPluralOne(slave.counter.miscarriages, "miscarriage")}。`;
	}

	if (slave.counter.slavesKnockedUp > 0 || slave.counter.slavesFathered > 0 || slave.counter.PCKnockedUp > 0) {
		let PCChildrenFatheredCount = getSlaves().filter(s => s.father === slave.ID && s.mother === SID.PC).size; // The slave is also the father of the children transferred from the PC's womb to other slave's one.
		r += `<span class="relationship">`;
		if (slave.counter.slavesKnockedUp > 0) {
			r += `${He} 怀孕了 ${numberWithPluralOne(slave.counter.slavesKnockedUp, "other slave girl")} `;
			if (slave.counter.slavesFathered > 0) {
				r += `并生下了 ${numberWithPluralOne(slave.counter.slavesKnockedUp, "new slave")} `;
			}
			r += `为你准备的。 `;
		} else if (slave.counter.slavesFathered > 0) {
			r += `${He}的父亲为你生下了${numberWithPluralOne(slave.counter.slavesFathered, "new slave")}。`;
		}
		if (slave.counter.PCKnockedUp > 0) {
			r += `${He}居然成功让你怀孕了${numberWithPluralOne(slave.counter.PCKnockedUp, "time")}`;
			if (slave.counter.PCChildrenFathered > 0) {
				r += `并且是您 ${slave.counter.PCChildrenFathered} 个孩子的父亲`;
			}
			r += `. `;
		} else if (PCChildrenFatheredCount > 0) {
			r += `${He} 是你孩子的父亲。${PCChildrenFatheredCount} 你的孩子。`;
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
					text.push(`未找到奴隶 ${partner}:`);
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
		text.push(`没有近期的性历史记录。`);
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
			return `${He} 戴着精美的瓷面具，以遮掩。 ${his}面部特征令人难以直视。`;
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
			r += `${He} 正在佩戴口腔填充物，`;
			if (slave.makeup === 3 || slave.makeup === 6 || slave.makeup === 8) {
				r += `${hairColorCn(slave.hColor)} `;
			} else {
				r += `red `;
			}
			r += `球形口塞使 ${him} 一个字也说不出来，同时让 ${him} 一直不舒服地意识到 ${his} 的处境。`;
			break;
		case "bit gag":
			r += `${He} 戴着一个撑开下颌的棒状口塞，同样阻止合上的下颌。它还在中固定着一个环形口塞。 ${him}嘴巴闭合的同时说话${him} 不自在地意识到 ${his} 状态。`;
			break;
		case "dildo gag":
			r += `${He} 戴着一条结实的皮革项圈，向上延伸以限制 ${his}下颚处。它里面含着一个戒指项圈${his} 口中，其中插入一根朝向内侧、前端深入下方的巨大假阳具 ${his}喉咙。可以取下进行面部性交${him}.`;
			break;
		case "massive dildo gag":
			r += `${He} 戴着一条结实的皮革项圈，向上延伸以限制 ${his}下颚处。它作为巨大内向式器具的锚点，深入内部${his}喉部。这个阴茎的巨大尺寸迫使${his} 嘴巴张到最大，而且明显鼓出 ${his}喉部。幸运的是对于${him}, 它的设计是为了允许 ${him}能够通过${his}鼻子呼吸；不过当移除后，可怜的${girl} 发现 ${himself} 无法关闭 ${his}嘴巴需要一段时间才能恢复。`;
			break;
		case "ring gag":
			r += `${His}环形咬舌器不适地保持${him} 从关闭 ${his}嘴巴张开；口水明显在${his}舌头周围积聚，并沿着${his} 除非下巴 ${he} 可以保持 ${his} 头部回退。`;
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
			throw new Error(`未知特征 "${quirk}"！该特征必须存在于 App.Data.geneticQuirks 中才能生效`);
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
			r.push(`${He} 是一个`, showQuirk("albino", "albinism"));
			r.addToLast(`.`);
		} else if (slave.geneticQuirks.albinism === 1 && V.geneticMappingUpgrade >= 3) {
			r.push(`${He} 是`, showQuirk("albinism", "albinism", true), `基因的携带者。`);
		}
		if (slave.geneticQuirks.dwarfism === 2 && slave.geneticQuirks.gigantism === 2) {
			r.push(`${He} 同时具有`, showQuirk("dwarfism", "dwarfism"), `和`, showQuirk("gigantism", "gigantism"));
			r.addToLast(`.`);
		} else if (slave.geneticQuirks.dwarfism === 2) {
			r.push(`${He}有`, showQuirk("dwarfism", "dwarfism"));
			r.addToLast(`.`);
		} else if (slave.geneticQuirks.gigantism === 2) {
			r.push(`${He}有`, showQuirk("gigantism", "gigantism"));
			r.addToLast(`.`);
		}
		if (slave.geneticQuirks.dwarfism === 1 && V.geneticMappingUpgrade >= 3) {
			r.push(`${He} 是`, showQuirk("dwarfism", "dwarfism", true), `基因的携带者。`);
		}
		if (slave.geneticQuirks.gigantism === 1 && V.geneticMappingUpgrade >= 3) {
			r.push(`${He} 是`, showQuirk("gigantism", "gigantism", true), `基因的携带者。`);
		}
		if (slave.geneticQuirks.progeria >= 2) {
			r.push(`${He}有`, showQuirk("progeria", "progeria"));
			r.addToLast(`${slave.geneticQuirks.neoteny === 3 ? ", but it hasn't become a problem yet" : ""}.`);
			if (slave.geneticQuirks.neoteny >= 2) {
				r.push(`出人意料的是，${he}也拥有`, showQuirk("neotenic", "neoteny"), `特质，但它们不会有机会表达。`);
			}
		} else if (slave.geneticQuirks.neoteny >= 2) {
			r.push(`${He}拥有${["将会使", "会使"][slave.geneticQuirks.neoteny === 2 ? 1 : 0]}的基因构成${him}`, showQuirk("neotenic", "neoteny"));
			r.addToLast(`.`);
		}
		if (slave.geneticQuirks.progeria === 1 && V.geneticMappingUpgrade >= 3) {
			r.push(`${He} 是`, showQuirk("progeria", "progeria", true), `基因的携带者。`);
		}
		if (slave.geneticQuirks.neoteny === 1 && V.geneticMappingUpgrade >= 3) {
			r.push(`${He} 是可能产生……的特质的携带者`, showQuirk("neotenous", "neoteny", true), `如果表达的话，会导致发育异常。`);
		}
		if (typeof slave.geneticQuirks.heterochromia === "string") {
			r.push(`${He}拥有使${his}的基因`, showQuirk("双眼颜色不同", "heterochromia"));
			r.addToLast(`.`);
		} else if (slave.geneticQuirks.heterochromia === 1 && V.geneticMappingUpgrade >= 3) {
			r.push(`${He} 是`, showQuirk("heterochromia", "heterochromia", true), `基因的携带者。`);
		}
		if (slave.geneticQuirks.androgyny === 2) {
			r.push(`${He}有一种荷尔蒙状况导致`, showQuirk("androgyny", "androgyny"));
			r.addToLast(`.`);
		} else if (slave.geneticQuirks.androgyny === 1 && V.geneticMappingUpgrade >= 3) {
			r.push(`${He} 是导致……的基因的携带者`, showQuirk("androgyny", "androgyny", true));
			r.addToLast(`.`);
		}
		if (slave.geneticQuirks.pFace === 2) {
			r.push(`${He} 具有一种与……相关的极其罕见的特质`, showQuirk("完美的面部美貌", "pFace"));
			r.addToLast(`.`);
			if (slave.geneticQuirks.uFace === 2) {
				r.push(`奇怪的是，${he} 还拥有一个与之相冲突的特质`, showQuirk("原始的面部丑陋", "uFace"));
				r.addToLast(`; 两者相互抵消，趋于平均。`);
			}
		} else if (slave.geneticQuirks.uFace === 2) {
			r.push(`${He} 拥有一种极其罕见的特质，该特质与某些`, showQuirk("最丑的马克杯", "uFace"), `在历史上。`);
		}
		if (slave.geneticQuirks.pFace === 1 && slave.geneticQuirks.uFace === 1 && V.geneticMappingUpgrade >= 3) {
			r.push(`${He} 是一种自相矛盾的特质组合的携带者，这种组合可能导致两种结果中的任意一种`, showQuirk("完美的面部美貌", "pFace", true), ` 或 `, showQuirk("原始的面部丑陋", "uFace", true));
			r.addToLast(`.`);
		} else if (slave.geneticQuirks.pFace === 1 && V.geneticMappingUpgrade >= 3) {
			r.push(`${He} 是某种特质组合的携带者，这种组合可能导致`, showQuirk("完美的面部美貌", "pFace", true));
			r.addToLast(`.`);
		} else if (slave.geneticQuirks.uFace === 1 && V.geneticMappingUpgrade >= 3) {
			r.push(`${He} 是某种特质组合的携带者，这种组合可能导致`, showQuirk("原始的面部丑陋", "uFace", true));
			r.addToLast(`.`);
		}
		if (slave.geneticQuirks.potent === 2) {
			r.push(`${He} 是自然地`, showQuirk("potent", "potent"));
			r.addToLast(`${["", "，并且擅长让人受孕"][isVirile(slave) ? 1 : 0]}.`);
		} else if (slave.geneticQuirks.potent === 1 && V.geneticMappingUpgrade >= 3) {
			r.push(`${He} 是某种遗传状况的携带者，该状况会导致……增加`, showQuirk("potency", "potent", true));
			r.addToLast(`.`);
		}
		if (slave.geneticQuirks.fertility === 2 && slave.geneticQuirks.hyperFertility === 2) {
			r.push(`${He} 具有一种独特的遗传状况，会导致`, showQuirk("异常高", "hyperFertility"), showQuirk("fertility", "fertility"));
			if (slave.ovaries === 1 || slave.mpreg === 1) {
				r.addToLast(`; 高风险性交会导致多胎妊娠。`);
			} else {
				r.addToLast(`.`);
			}
		} else if (slave.geneticQuirks.hyperFertility === 2) {
			r.push(`${He} 容易`, showQuirk("极度多产", "hyperFertility"));
			if (slave.ovaries === 1 || slave.mpreg === 1) {
				r.push(`并且很可能会经历多胎妊娠。`);
			} else {
				r.addToLast(`.`);
			}
		} else if (slave.geneticQuirks.fertility === 2) {
			r.push(`${He} 是自然地`, showQuirk("fertile", "fertility"));
			if (slave.ovaries === 1 || slave.mpreg === 1) {
				r.push(`并且容易生双胞胎。`);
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
			r.push(`${He} 具有一种罕见的遗传缺陷，会导致`, showQuirk("怀孕不会阻止排卵", "superfetation"));
			if (slave.broodmother !== 0) {
				r.addToLast(`; 不过这并不重要，因为 ${his} 蜂后植入物取代了它。`);
			} else if (isFertile(slave, true)) {
				r.addToLast(`; ${he} 完全有可能在已经怀孕的情况下再次受孕。`);
			} else {
				r.addToLast(`; 不过这并不重要，当 ${he} 无法怀孕时。`);
			}
		} else if (slave.geneticQuirks.superfetation === 1 && V.geneticMappingUpgrade >= 3) {
			r.push(`${He} 是一种会导致以下问题的基因缺陷携带者：`, showQuirk("superfetation", "superfetation", true));
			r.addToLast(`.`);
		}
		if (slave.geneticQuirks.polyhydramnios === 2 || (slave.geneticQuirks.polyhydramnios === 1 && V.geneticMappingUpgrade >= 3)) {
			r.push(showQuirk("Polyhydramnios", "polyhydramnios", true), `在 ${his} 家族中出现。`);
		}
		if (slave.geneticQuirks.uterineHypersensitivity === 2) {
			r.push(`${He} 拥有一种罕见的遗传特征，会导致`, showQuirk("子宫高敏感性", "uterineHypersensitivity"));
			if (slave.ovaries === 1 || slave.mpreg === 1) {
				r.addToLast(`; 怀孕和分娩对其而言将极其愉悦 ${him}.`);
			} else {
				r.addToLast(`; it has little effect on those unable to bear children.`);
			}
		} else if (slave.geneticQuirks.uterineHypersensitivity === 1 && V.geneticMappingUpgrade >= 3) {
			r.push(`${He} 是一种遗传性状的携带者，该性状会导致`, showQuirk("子宫高敏感性", "uterineHypersensitivity", true));
			r.addToLast(`.`);
		}
		if (slave.geneticQuirks.macromastia === 3 && slave.geneticQuirks.gigantomastia === 3) {
			r.push(`${He} 携带潜伏的`, showQuirk("extreme", "macromastia"), showQuirk("gigantomastia", "gigantomastia"));
			r.addToLast(`; 激素影响可能使其活化。`);
		} else if (slave.geneticQuirks.macromastia === 2 && slave.geneticQuirks.gigantomastia === 2) {
			r.push(`${He} 携带异常的`, showQuirk("gigantomastia", "gigantomastia"), `并将经历持续的`, 显示特质("乳房过度发育", "macromastia"));
			r.addToLast(`.`);
		} else if (slave.geneticQuirks.gigantomastia >= 2) {
			r.push(`${He}有`);
			if (slave.geneticQuirks.gigantomastia === 3) {
				r.push(`dormant`, showQuirk("gigantomastia", "gigantomastia"));
				r.addToLast(`; 激素影响可能使其活化。`);
			} else {
				r.push(showQuirk("gigantomastia", "gigantomastia"), `并会出现乳房过度发育。`);
			}
		} else if (slave.geneticQuirks.macromastia >= 2) {
			r.push(`${He}有`);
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
			r.push(`${He} 易患`, showQuirk("galactorrhea", "galactorrhea"));
			if (slave.geneticQuirks.galactorrhea === 2 && slave.lactation > 0) {
				r.addToLast(`，不过既然 ${he} 已经在泌乳，这一点也就不重要了。`);
			} else {
				r.push(`并且很可能会开始不合时宜地泌乳 ${["在以后的人生中", "迟早"][slave.geneticQuirks.galactorrhea === 2 ? 1 : 0]}。`);
			}
		} else if (slave.geneticQuirks.galactorrhea === 1 && V.geneticMappingUpgrade >= 3) {
			r.push(`${He} 是一种携带可导致以下情况的基因的携带者`, showQuirk("galactorrhea", "galactorrhea", true));
			r.addToLast(`.`);
		}
		if (slave.geneticQuirks.wellHung === 2) {
			if (slave.physicalAge <= 16 && slave.hormoneBalance < 100 && slave.dick > 0) {
				r.push(`${He} 很可能会经历`, showQuirk("异常大量的阴茎生长", "wellHung"), `在${his}身体发育期间。`);
			} else if (slave.dick > 0) {
				r.push(`${He} 是`, showQuirk("容易拥有巨大的阴茎", "wellHung"));
				r.addToLast(`, 尽管它不太可能自然生长得比现在更大。`);
			} else {
				r.push(`${He} 是`, showQuirk("容易拥有巨大的阴茎", "wellHung"));
				r.addToLast(`, 或者会，如果${he}有阴茎的话。`);
			}
		} else if (slave.geneticQuirks.wellHung === 1 && V.geneticMappingUpgrade >= 3) {
			r.push(`${He} 是一种会导致以下疾病的基因携带者：`, showQuirk("增强的阴茎发育", "wellHung", true));
			r.addToLast(`.`);
		}
		if (slave.geneticQuirks.rearLipedema === 2) {
			r.push(`${His}身体无法控制地`, showQuirk(`在${his}臀部堆积脂肪`, "rearLipedema"));
			r.addToLast(`, 导致持续增长。`);
		} else if (slave.geneticQuirks.rearLipedema === 1 && V.geneticMappingUpgrade >= 3) {
			r.push(`${He} 是一种会导致以下问题的基因缺陷携带者：`, showQuirk(`lipedema`, "rearLipedema", true));
			r.addToLast(`.`);
		}
		if (slave.geneticQuirks.wGain === 2 && slave.geneticQuirks.wLoss === 2) {
			r.push(`${He} 有不规则的`, showQuirk("leptin", "wGain"), showQuirk("production", "wLoss"), `并且体重会发生变化。`);
		} else if (slave.geneticQuirks.wGain === 2) {
			r.push(`${He}有`, showQuirk("hyperleptinemia", "wGain"), `并且很容易增重。`);
		} else if (slave.geneticQuirks.wLoss === 2) {
			r.push(`${He}有`, showQuirk("hypoleptinemia", "wLoss"), `并且很容易减重。`);
		}
		if (slave.geneticQuirks.wGain === 1 && V.geneticMappingUpgrade >= 3) {
			r.push(`${He} 是`, showQuirk("hyperleptinemia", "wGain", true), `的携带者。`);
		}
		if (slave.geneticQuirks.wLoss === 1 && V.geneticMappingUpgrade >= 3) {
			r.push(`${He} 是`, showQuirk("hypoleptinemia", "wLoss", true), `的携带者。`);
		}
		if (slave.geneticQuirks.mGain === 2 && slave.geneticQuirks.mLoss === 2) {
			r.push(`${He} 存在严重的基因缺陷，导致`, showQuirk("容易发展", "mGain"), `但`, 显示特质("持续减少的", "mLoss"), `肌肉质量。`);
		} else if (slave.geneticQuirks.mGain === 2) {
			r.push(`${He}有`, showQuirk("肌强直性肥大", "mGain"), `并且很容易增长肌肉量。`);
		} else if (slave.geneticQuirks.mLoss === 2) {
			r.push(`${He}有`, showQuirk("肌强直性肌营养不良", "mLoss"), `并且会迅速流失肌肉量。`);
		}
		if (slave.geneticQuirks.mGain === 1 && V.geneticMappingUpgrade >= 3) {
			r.push(`${He} 是`, showQuirk("肌强直性肥大", "mGain", true), `的携带者。`);
		}
		if (slave.geneticQuirks.mLoss === 1 && V.geneticMappingUpgrade >= 3) {
			r.push(`${He} 是`, showQuirk("肌强直性肌营养不良", "mLoss", true), `的携带者。`);
		}
		if (slave.genes === "XY" && !V.seeDicksAffectsPregnancy) {
			r.push(`对 ${his} 精子显示， ${he} 的分析显示其 ${slave.spermY}% 的几率生出儿子。`);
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
		return `一株艳丽的老虎百合。`;
	} else if (slave.actualAge > 40) {
		return `一株优雅、成熟的兰花。`;
	} else if (slave.actualAge < 20) {
		return `一朵无辜的小牡丹。`;
	} else if (slave.boobs > 2000) {
		return `一朵巨大的圆形向日葵。`;
	} else {
		return `一朵漂亮的红色玫瑰。`;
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
		return `僵硬的刺。`;
	} else if (slave.skill.oral >= 100) {
		return `口交。`;
	} else if (slave.boobs > 1000) {
		return `boobs.`;
	} else if (slave.vagina === -1) {
		return `sodomy.`;
	} else {
		return `阴户。`;
	}
};
