App.Markets["自定义奴隶"] = function() {
	const el = document.createElement("p");
	const slave = V.customSlave;
	el.append(intro());
	el.append(age());
	el.append(health());
	el.append(muscles());
	el.append(lips());
	el.append(voice());
	el.append(height());
	el.append(weight());
	el.append(face());
	el.append(race());
	el.append(skin());
	el.append(hairColor());
	el.append(eyesColor());
	el.append(boobs());
	el.append(butt());
	el.append(sex());
	el.append(virgin());
	el.append(dick());
	el.append(balls());
	el.append(clit());
	el.append(labia());
	el.append(vaginaLube());
	el.append(analVirgin());
	el.append(skills());
	el.append(skillWhore());
	el.append(skillCombat());
	el.append(intelligence());
	el.append(intelligenceImplant());
	el.append(eyes());
	el.append(hears());
	el.append(smells());
	el.append(tastes());
	el.append(limbs());
	el.append(nationality());

	// Links to reset things
	el.append(reset());
	el.append(orderControls());

	return el;

	function intro() {
		const {heA} = getPronouns(assistant.pronouns().main).appendSuffix('A');
		let r = [];
		if (V.customSlaveOrdered === 0) {
			r.push(`你拟定了一份新的奴隶订单并张贴出去，奴隶商人可以据此来完成它。`);
		} else {
			r.push(`你查看你发布的奴隶订单。`);
		}
		if (V.assistant.personality === 1) {
			r.push(`在你工作时，${V.assistant.name}说着下流的话，谈论${heA}期待对这个新奴隶做些什么。`);
		}
		r.push(`您的订单要求奴隶具备以下特征：`);
		return App.UI.DOM.makeElement("p", r.join(" "));
	}

	function age() {
		const el = document.createElement("div");
		// Note that because the original code author didn't follow good coding practices, this list has to match the equivalent
		// if/else branches in seCustomSlaveDelivery.js. If you change it here, you have to change it there, too. These numbers
		// are the high ends of each band; there's potentially also a final band above the last number.
		const ages = [2, 4, 6, 9, 12, 14, 17, 19, 24, 29, 39, 49, 59, 69, 79, 89, 99, 109, 119, 129];

		createDescription(el, description, "age");

		// Choices
		const options = [];
		for (let i = 0; i < ages.length; i++) {
			const high = ages[i];
			let low = ages[i - 1] + 1 || 0; // There'主列表中第一个年龄段没有 "highIndex - 1"。\n\n\t\t\t// 如果窗口的上限与最小年龄相符，后面我们会'll add that year to the next highest window,
			// to avoid a window only a year long. Otherwise, we use a truncated range for the lowest window.
			if (high <= V.minimumSlaveAge) {
				continue;
			}

			// Lower age will normally be the previous number in the array. The exception is the first displayed window, for which the
			// min age is the minimum slave age.
			if (low <= V.minimumSlaveAge + 1) {
				low = V.minimumSlaveAge;
			}

			// If "high" equals or exceeds retirement age - 1, we display the top end of the window to the player as retirement age - 1,
			// but we store the original high age from the master list, and handle the correction later, during delivery.
			const displayedMaxAge = (high < V.retirementAge - 1) ? high : V.retirementAge - 1;
			options.push({key: high.toString(), name: `${low}-${displayedMaxAge}`});
		}

		// If the slave retirement age - 1 is above the highest value in the list, we add a final window. We use a -1 here as the value of "age",
		// but the choice is arbitrary--the delivery script will default to this age band if it doesn't find "age" in the pre-defined list.
		if (ages[ages.length - 1] < (V.retirementAge - 1)) {
			const high = 0;
			options.push({key: high.toString(), name: `${ages[ages.length - 1] + 1}+`});
		}

		el.append(App.UI.DOM.makeSelect(options, slave.age.toString(), a => {
			slave.age = Number(a);
			jQuery("#age-text").empty().append(description());
		}));
		return el;

		function description() {
			// Age is displayed as a range, but recorded as the higher of the two numbers in the range--even if the number in question
			// is higher than what's displayed to the user (which happens if the top of the range exceeds retirement age - 1).
			const highIndex = ages.indexOf(slave.age);

			// This is the typical case, where the lower age is the previous number in the array, +1.
			let lowAge = ages[highIndex - 1] + 1;

			// This is the lowest band used; if "highIndex" is 0, it's the lowest possible band, the high age is the first number in the
			// array, with no preceeding high age.
			if (highIndex === 0 || (lowAge - 1) <= V.minimumSlaveAge) {
				lowAge = V.minimumSlaveAge;
			}

			// If the top of the band is too high, substitute retirement age - 1.
			const highAge = (slave.age < V.retirementAge - 1) ? slave.age : V.retirementAge - 1;

			return `${lowAge}-${highAge}岁。 `;
		}
	}

	function health() {
		const el = document.createElement("div");
		const slaveProperty = "health";
		const choices = new Map([
			[1, "极其健康"],
			[0, "Healthy"],
		]);
		createDescription(el, description, slaveProperty);
		el.append(choicesMaker(slaveProperty, choices, description));

		function description() {
			for (const [value, text] of choices) {
				if (slave.health === value) {
					return `${text}. `;
				}
			}
		}

		return el;
	}

	function muscles() {
		const el = document.createElement("div");
		const slaveProperty = "muscles";
		const choices = new Map([
			[96, "Ripped"],
			[65, "Muscular"],
			[45, "体型健壮"],
			[20, "Toned"],
			[0, "Normal"],
			[-21, "Weak"],
			[-51, "非常虚弱"],
			[-97, "Frail"],
		]);

		createDescription(el, description, slaveProperty);
		el.append(choicesMaker(slaveProperty, choices, description));

		function description() {
			for (const [value, text] of choices) {
				if (slave.muscles >= value) {
					return `${text}. `;
				}
			}
		}

		return el;
	}

	function lips() {
		const el = document.createElement("div");
		const slaveProperty = "lips";
		const choices = new Map([
			[100, "Facepussy"],
			[85, "Enormous"],
			[65, "Big"],
			[35, "Plush"],
			[15, "Normal"],
			[5, "Thin"],
		]);

		createDescription(el, description, slaveProperty);
		el.append(choicesMaker(slaveProperty, choices, description));

		function description() {
			for (const [value, text] of choices) {
				if (slave.lips >= value) {
					if (value < 100) {
						return `嘴唇是${text.toLowerCase()}。 `;
					} else {
						return `嘴唇是${text.toLowerCase()}的。 `;
					}
				}
			}
		}

		return el;
	}

	function voice() {
		const el = document.createElement("div");
		const slaveProperty = "voice";
		const choices = new Map([
			[3, "高而娇小"],
			[2, "Feminine"],
			[1, "Deep"],
			[0, "Mute"],
			[-1, "声音不重要"],
		]);

		createDescription(el, description, slaveProperty);
		el.append(choicesMaker(slaveProperty, choices, description));

		function description() {
			for (const [value, text] of choices) {
				if (slave.voice === value) {
					if (slave.voice === -1) {
						return `${text}. `;
					} else {
						return `${text} voice. `;
					}
				}
			}
			return `声音不重要。 `;
		}

		return el;
	}

	function height() {
		const el = document.createElement("div");
		const slaveProperty = "heightMod";
		const choices = new Map([
			["远低于平均水平", "Petite"],
			["低于平均水平", "Short"],
			["normal", "Average"],
			["高于平均水平", "Tall"],
			["远高于平均水平", "非常高"],
		]);

		createDescription(el, description, slaveProperty);
		el.append(choicesMaker(slaveProperty, choices, description));

		function description() {
			for (const [value, text] of choices) {
				if (slave.heightMod === value) {
					return `${text} height. `;
				}
			}
		}

		return el;
	}

	function weight() {
		const el = document.createElement("div");
		const slaveProperty = "weight";
		const choices = new Map([
			[200, "Immobile"],
			[150, "非常胖"],
			[100, "Fat"],
			[50, "Chubby"],
			[15, "Plush"],
			[0, "Average"],
			[-15, "Thin"],
			[-50, "非常瘦"],
		]);

		createDescription(el, description, slaveProperty);
		el.append(choicesMaker(slaveProperty, choices, description));

		function description() {
			for (const [value, text] of choices) {
				if (slave.weight >= value) {
					return `${text} weight. `;
				}
			}
		}

		return el;
	}

	function face() {
		const el = document.createElement("div");
		const slaveProperty = "face";
		const choices = new Map([
			[55, "非常有吸引力"],
			[15, "Attractive"],
			[0, "Average"],
			[-15, "Unattractive"],
			[-55, "非常无吸引力"],
		]);

		createDescription(el, description, slaveProperty);
		el.append(choicesMaker(slaveProperty, choices, description));

		function description() {
			for (const [value, text] of choices) {
				if (slave.face >= value) {
					return `${text} 脸上。 `;
				}
			}
		}

		return el;
	}

	function race() {
		const el = document.createElement("div");
		const slaveProperty = "race";
		const choices = [{key: "种族不重要", name: "种族不重要"}];
		for (const [race, capRace] of App.Data.misc.filterRacesPublic) {
			choices.push({key: race, name: capRace});
		}

		createDescription(el, description, slaveProperty);

		// Choices
		el.append(App.UI.DOM.makeSelect(choices, slave.race, r => {
			slave.race = r;
			jQuery("#race-text").empty().append(description());
		}));

		function description() {
			const el = new DocumentFragment();
			el.append("Ethnicity: ");
			el.append(
				App.UI.DOM.makeTextBox(
					slave.race,
					(v) => {
						slave.race = v;
						jQuery("#race-text").empty().append(description());
					}
				)
			);
			return el;
		}

		return el;
	}

	function skin() {
		const el = document.createElement("div");
		const slaveProperty = "skin";
		const choices = [{key: "左自然", name: "左自然"}];
		for (const skin of App.Medicine.Modification.naturalSkins) {
			choices.push({key: skin, name: capFirstChar(skin)});
		}

		createDescription(el, description, slaveProperty);

		// Choices
		el.append(App.UI.DOM.makeSelect(choices, slave.skin, s => {
			slave.skin = s;
			jQuery("#skin-text").empty().append(description());
		}));

		function description() {
			const el = new DocumentFragment();
			el.append("肤色： ");
			el.append(
				App.UI.DOM.makeTextBox(
					slave.skin,
					(v) => {
						slave.skin = v;
						jQuery("#skin-text").empty().append(description());
					}
				)
			);
			return el;
		}

		return el;
	}


	function hairColor() {
		const el = document.createElement("div");
		const slaveProperty = "hairColor";
		const choices = [{key: "发色不重要", name: "发色不重要"}];
		for (const hair of App.Medicine.Modification.Color.Primary) {
			choices.push({key: hair.value, name: capFirstChar(hair.value)});
		}

		createDescription(el, description, slaveProperty);

		// Choices
		el.append(App.UI.DOM.makeSelect(choices, slave.hairColor, h => {
			slave.hairColor	= h;
			jQuery("#hairColor-text").empty().append(description());
		}));

		function description() {
			const el = new DocumentFragment();
			el.append("自然发色： ");
			el.append(
				App.UI.DOM.makeTextBox(
					slave.hairColor,
					(v) => {
						slave.hairColor = v;
						jQuery("#hairColor-text").empty().append(description());
					}
				)
			);
			return el;
		}

		return el;
	}


	function eyesColor() {
		const el = document.createElement("div");
		const slaveProperty = "eyesColor";
		const choices = [{key: "眼睛颜色不重要", name: "眼睛颜色不重要"}];
		for (const eyes of App.Medicine.Modification.eyeColor) {
			choices.push({key: eyes.value, name: capFirstChar(eyes.value)});
		}

		createDescription(el, description, slaveProperty);

		// Choices
		el.append(App.UI.DOM.makeSelect(choices, slave.eyesColor, e => {
			slave.eyesColor = e;
			jQuery("#eyesColor-text").empty().append(description());
		}));

		function description() {
			const el = new DocumentFragment();
			el.append("自然眼睛颜色： ");
			el.append(
				App.UI.DOM.makeTextBox(
					slave.eyesColor,
					(v) => {
						slave.eyesColor = v;
						jQuery("#eyesColor-text").empty().append(description());
					}
				)
			);
			return el;
		}

		return el;
	}


	function boobs() {
		const el = document.createElement("div");
		const slaveProperty = "boobs";
		// The "无偏好" option allows the game to generate the boobs size with the other body proportions, making it
		// more likely that the proportions will match.
		const choices = new Map([
			[6000, "Massive"],
			[2100, "Giant"],
			[1400, "Huge"],
			[800, "Big"],
			[500, "Healthy"],
			[200, "Flat"],
			[-1, "无偏好"],
		]);

		createDescription(el, description, slaveProperty);
		el.append(choicesMaker(slaveProperty, choices, description));

		function description() {
			for (const [value, text] of choices) {
				if (slave.boobs >= value) {
					if (slave.boobs === -1) {
						return `对胸部大小没有偏好。 `;
					} else if (slave.boobs <= 200) {
						return `${text} 胸口。 `;
					} else {
						return `${text} 乳房。 `;
					}
				}
			}
		}

		return el;
	}

	function butt() {
		const el = document.createElement("div");
		const slaveProperty = "butt";
		// The "无偏好" option allows the game to generate the butt size with the other body proportions, making it
		// more likely that the proportions will match.
		const choices = new Map([
			[8, "Massive"],
			[5, "Huge"],
			[3, "Healthy"],
			[1, "Flat"],
			[-1, "无偏好"],
		]);

		createDescription(el, description, slaveProperty);
		el.append(choicesMaker(slaveProperty, choices, description));

		function description() {
			for (const [value, text] of choices) {
				if (slave.butt === -1) {
					return `No preference for buttocks size (臀部尺寸更有可能与髋部尺寸相匹配). `;
				} else if (slave.butt >= value) {
					return `${text} buttocks. `;
				}
			}
		}

		return el;
	}

	function sex() {
		const el = document.createElement("div");
		const slaveProperty = "sex";
		const choices = new Map([
			[3, "二者"],
			[2, "Male"],
			[1, "Female"],
		]);

		createDescription(el, description, slaveProperty);
		el.append(choicesMaker(slaveProperty, choices, description));

		function description() {
			switch (slave.sex) {
				case 3:
					return `扶她（未应用阴蒂选项）。`;
				case 2:
					return `男性（未应用女穴选项）。`;
				case 1:
					return `Female (cock & balls options not applied). `;
			}
		}

		return el;
	}

	function virgin() {
		const el = document.createElement("div");
		const slaveProperty = "virgin";
		const choices = new Map([
			[1, "不重要"],
			[0, "阴道处女"],
		]);

		createDescription(el, description, slaveProperty);
		el.append(choicesMaker(slaveProperty, choices, description));

		function description() {
			for (const [value, text] of choices) {
				if (slave.virgin === value) {
					return `${text}. `;
				}
			}
			return `处女膜不重要。 `;
		}

		return el;
	}

	function dick() {
		const el = document.createElement("div");
		const slaveProperty = "dick";
		const choices = new Map([
			[4, "大阴茎"],
			[2, "小阴茎"],
			[0, "无阴茎"],
		]);

		createDescription(el, description, slaveProperty);
		el.append(choicesMaker(slaveProperty, choices, description));

		function description() {
			for (const [value, text] of choices) {
				if (slave.dick >= value) {
					return `${text}. `;
				}
			}
		}

		return el;
	}

	function balls() {
		const el = document.createElement("div");
		const slaveProperty = "balls";
		const choices = new Map([
			[6, "巨大的睾丸"],
			[4, "较大的睾丸"],
			[2, "较小的睾丸"],
			[0, "没有睾丸"],
		]);

		createDescription(el, description, slaveProperty);
		el.append(choicesMaker(slaveProperty, choices, description));

		function description() {
			for (const [value, text] of choices) {
				if (slave.balls >= value) {
					return `${text}. `;
				}
			}
		}

		return el;
	}

	function clit() {
		const el = document.createElement("div");
		const slaveProperty = "clit";
		const choices = new Map([
			[5, "阴蒂阴茎"],
			[3, "巨大的阴蒂"],
			[1, "较大的阴蒂"],
			[0, "正常的阴蒂"],
		]);

		createDescription(el, description, slaveProperty);
		el.append(choicesMaker(slaveProperty, choices, description));

		function description() {
			for (const [value, text] of choices) {
				if (slave.clit === 5) {
					return `Pseudophallus. `;
				} else {
					if (slave.clit >= value) {
						return `${text}. `;
					}
				}
			}
		}

		return el;
	}

	function labia() {
		const el = document.createElement("div");
		const slaveProperty = "labia";
		const choices = new Map([
			[3, "巨大的阴唇"],
			[2, "巨大的阴唇"],
			[1, "较大的阴唇"],
			[0, "正常的阴唇"],
		]);

		createDescription(el, description, slaveProperty);
		el.append(choicesMaker(slaveProperty, choices, description));

		function description() {
			for (const [value, text] of choices) {
				if (slave.labia === value) {
					return `${text}. `;
				}
			}
		}

		return el;
	}

	function vaginaLube() {
		const el = document.createElement("div");
		const slaveProperty = "vaginaLube";
		const choices = new Map([
			[2, "湿漉漉的阴道"],
			[1, "湿润的阴道"],
			[0, "干燥的阴道"],
		]);

		createDescription(el, description, slaveProperty);
		el.append(choicesMaker(slaveProperty, choices, description));

		function description() {
			for (const [value, text] of choices) {
				if (slave.vaginaLube === value) {
					return `${text}. `;
				}
			}
		}

		return el;
	}

	function analVirgin() {
		const el = document.createElement("div");
		const slaveProperty = "analVirgin";
		const choices = new Map([
			[1, "肛门处的处女膜并不重要"],
			[0, "肛交处女"],
		]);

		createDescription(el, description, slaveProperty);
		el.append(choicesMaker(slaveProperty, choices, description));

		function description() {
			for (const [value, text] of choices) {
				if (slave.analVirgin === value) {
					return `${text}. `;
				}
			}
		}

		return el;
	}

	function skills() {
		const el = document.createElement("div");
		const slaveProperty = "skills";
		const choices = new Map([
			[65, "Expert"],
			[35, "Skilled"],
			[0, "Unskilled"],
		]);

		createDescription(el, description, slaveProperty);
		el.append(choicesMaker(slaveProperty, choices, description));

		function description() {
			if (slave.skills < 35) {
				return `性技能生疏。 `;
			} else if (slave.skills < 65) {
				return `性技能熟练。 `;
			} else {
				return `性技能专家。 `;
			}
		}

		return el;
	}

	function skillWhore() {
		const el = document.createElement("div");
		const slaveProperty = "skill.whore";
		const choices = new Map([
			[35, "Expert"],
			[15, "Skilled"],
			[0, "Unskilled"],
		]);

		createDescription(el, description, slaveProperty);
		el.append(choicesMaker(slaveProperty, choices, description));

		function description() {
			if (slave.skill.whore <= 10) {
				return `卖淫和娱乐方面不熟练。 `;
			} else if (slave.skill.whore <= 15) {
				return `具备基本的卖淫和娱乐技能。 `;
			} else {
				return `擅长卖淫和娱乐。 `;
			}
		}

		return el;
	}

	function skillCombat() {
		const el = document.createElement("div");
		const slaveProperty = "skill.combat";
		const choices = new Map([
			[35, "Expert"],
			[15, "Skilled"],
			[0, "Unskilled"],
		]);

		createDescription(el, description, slaveProperty);
		el.append(choicesMaker(slaveProperty, choices, description));

		function description() {
			if (slave.skill.combat <= 10) {
				return `战斗技能生疏。 `;
			} else if (slave.skill.combat <= 30) {
				return `战斗技能基础。 `;
			} else {
				return `战斗技能熟练。 `;
			}
		}

		return el;
	}

	function intelligence() {
		const el = document.createElement("div");
		const slaveProperty = "intelligence";
		const choices = new Map([
			[-3, "Moronic"],
			[-2, "非常愚蠢"],
			[-1, "Stupid"],
			[0, "平均智力"],
			[1, "Smart"],
			[2, "非常聪明"],
			[3, "Brilliant"],
		]);

		createDescription(el, description, slaveProperty);
		el.append(choicesMaker(slaveProperty, choices, description));

		function description() {
			for (const [value, text] of choices) {
				if (slave.intelligence === value) {
					return `${text}. `;
				}
			}
		}

		return el;
	}

	function intelligenceImplant() {
		const el = document.createElement("div");
		const slaveProperty = "intelligenceImplant";
		const choices = new Map([
			[30, "受过良好教育"],
			[15, "Educated"],
			[0, "Uneducated"],
		]);

		createDescription(el, description, slaveProperty);
		el.append(choicesMaker(slaveProperty, choices, description));

		function description() {
			for (const [value, text] of choices) {
				if (slave.intelligenceImplant >= value) {
					return `${text}. `;
				}
			}
		}

		return el;
	}

	function eyes() {
		const el = document.createElement("div");

		// Desc setup
		const descText = document.createElement("span");
		descText.id = (`eye-text`);
		descText.append(description());
		el.append(descText);

		const linkArray = [];
		if (V.seeExtreme) {
			linkArray.push(
				App.UI.DOM.link(
					"失明",
					() => {
						eyeSurgery(slave, "both", "blind");
						jQuery(`#${descText.id}`).empty().append(description());
					}
				)
			);
		}
		linkArray.push(
			App.UI.DOM.link(
				"近视",
				() => {
					eyeSurgery(slave, "both", "blur");
					jQuery(`#${descText.id}`).empty().append(description());
				}
			)
		);
		linkArray.push(
			App.UI.DOM.link(
				"普通视力",
				() => {
					eyeSurgery(slave, "both", "fix");
					jQuery(`#${descText.id}`).empty().append(description());
				}
			)
		);
		el.append(App.UI.DOM.generateLinksStrip(linkArray));

		function description() {
			const vision = getBestVision(slave);
			switch (vision) {
				case 2:
					return "正常视力。 ";
				case 1:
					return "Nearsighted. ";
				case 0:
					return "Blind. ";
				default:
					return `Error: ${vision}. `;
			}
		}

		return el;
	}

	function hears() {
		const el = document.createElement("div");
		const slaveProperty = "hears";
		const choices = new Map([
			[0, "正常听力"],
			[-1, "听力障碍"],
		]);
		if (V.seeExtreme) {
			choices.set(-2, "Deaf");
		}

		createDescription(el, description, slaveProperty);
		el.append(choicesMaker(slaveProperty, choices, description));

		function description() {
			for (const [value, text] of choices) {
				if (slave.hears === value) {
					return `${text}. `;
				}
			}
			return `听力障碍。 `;
		}

		return el;
	}

	function smells() {
		const el = document.createElement("div");
		const slaveProperty = "smells";
		const choices = new Map([
			[0, "正常嗅觉"],
			[-1, "无嗅觉"],
		]);

		createDescription(el, description, slaveProperty);
		el.append(choicesMaker(slaveProperty, choices, description));

		function description() {
			for (const [value, text] of choices) {
				if (slave.smells === value) {
					return `${text}.`;
				}
			}
			return `正常嗅觉。 `;
		}

		return el;
	}

	function tastes() {
		const el = document.createElement("div");
		const slaveProperty = "tastes";
		const choices = new Map([
			[0, "正常味觉"],
			[-1, "无味觉"],
		]);

		createDescription(el, description, slaveProperty);
		el.append(choicesMaker(slaveProperty, choices, description));

		function description() {
			for (const [value, text] of choices) {
				if (slave.tastes === value) {
					return `${text}.`;
				}
			}
			return `正常的味觉。`;
		}

		return el;
	}

	function limbs() {
		const el = new DocumentFragment();
		const limbs = new Map([
			["arm.left", "左臂"],
			["arm.right", "右臂"],
			["leg.left", "左腿"],
			["leg.right", "右腿"],
		]);

		for (const [value, text] of limbs) {
			const div = document.createElement("div");

			// Desc setup
			const descText = document.createElement("span");
			descText.id = (`${value}-text`).replace(/\./g, "-");
			const hasLimb = (_.get(slave, value) !== null);
			descText.append(description(hasLimb, text));
			div.append(descText);

			const linkArray = [];
			linkArray.push(
				App.UI.DOM.link(
					"添加",
					() => {
						const limb = value.startsWith("leg.") ? new App.Entity.LegState() : new App.Entity.ArmState();
						_.set(slave, value, limb);
						jQuery(`#${descText.id}`).empty().append(description(true, text));
					}
				)
			);
			linkArray.push(
				App.UI.DOM.link(
					"移除",
					() => {
						_.set(slave, value, null);
						jQuery(`#${descText.id}`).empty().append(description(false, text));
					}
				)
			);
			div.append(App.UI.DOM.generateLinksStrip(linkArray));

			el.append(div);
		}

		function description(hasLimb, text) {
			return `${text}: ${(hasLimb) ? `Yes` : `不`}. `;
		}

		return el;
	}

	function nationality() {
		const el = document.createElement("div");
		const slaveProperty = "nationality";
		const choices = [{key: "slave", name: "奴隶"},
			{key: "Stateless", name: "无国籍"},
			{key: "国籍不重要", name: "国籍不重要"},
		];
		for (const nationality of App.Data.misc.baseNationalities) {
			choices.push({key: nationality, name: App.Data.misc.nationalityNames[nationality] || nationality});
		}

		createDescription(el, description, slaveProperty);

		// Choices
		el.append(App.UI.DOM.makeSelect(choices, slave.nationality, nat => {
			slave.nationality = nat;
			jQuery("#nationality-text").empty().append(description());
		}));

		function description() {
			for (const choice of choices) {
				if (slave.nationality === choice.key) {
					return `${choice.name}. `;
				}
			}
		}

		return el;
	}

	function reset() {
		return App.UI.DOM.makeElement(
			"p",
			App.UI.DOM.link(
				"重置自定义订单表单",
				() => {
					V.customSlave = new App.Entity.CustomSlaveOrder();
					V.market = new App.Markets.Global("自定义奴隶");
				},
				[],
				"Market"
			)
		);
	}

	function orderControls() {
		const linkArray = [];
		if (V.customSlaveOrdered === 1) {
			linkArray.push(
				App.UI.DOM.passageLink(
					"更新自定义奴隶订单",
					"Buy Slaves"
				)
			);
			linkArray.push(
				App.UI.DOM.link(
					"撤回自定义奴隶订单",
					() => { V.customSlaveOrdered = 0; },
					[],
					"Buy Slaves"
				)
			);
		} else {
			linkArray.push(
				App.UI.DOM.link(
					"发布自定义奴隶订单",
					() => { V.customSlaveOrdered = 1; },
					[],
					"Buy Slaves"
				)
			);
		}

		return App.UI.DOM.makeElement("p", App.UI.DOM.generateLinksStrip(linkArray));
	}

	/**
	 *
	 * @param {HTMLElement} element
	 * @param {Function} text
	 * @param {string} id
	 */
	function createDescription(element, text, id) {
		const span = document.createElement('span');
		span.id = (`${id}-text`).replace(/\./g, "-");
		span.append(text());
		element.append(span);
	}

	/**
	 *
	 * @param {string} slaveParam
	 * @param {Map} choices
	 * @param {Function} description
	 */
	function choicesMaker(slaveParam, choices, description) {
		const linkArray = [];
		for (const [value, text] of choices) {
			linkArray.push(
				App.UI.DOM.link(
					text,
					() => {
						_.set(slave, slaveParam, value);
						jQuery(`#${(slaveParam).replace(/\./g, "-")}-文本`).empty().append(description());
					}
				)
			);
		}
		return App.UI.DOM.generateLinksStrip(linkArray);
	}
};
