/**
 * UI for the Salon. Refreshes without refreshing the passage.
 * @param {FC.PlayerState} PC
 */
App.UI.playerSalon = function(PC, cheat = false) {
	const container = document.createElement("span");
	container.id = "salon";

	container.append(createPage());
	return container;

	function createPage() {
		const el = new DocumentFragment();

		if (!cheat) {
			el.append(intro());
		}
		el.append(eyewear());
		if (getBestVision(PC) > 0) {
			if (
				(["leopard", "tiger", "jaguar"].includes(PC.earT) && PC.earTColor !== "hairless") ||
				["leopard", "tiger", "jaguar", "gazelle", "tanuki", "raccoon"].includes(PC.tailShape) ||
				PC.wingsShape === "moth"
			) {
				el.append(pattern());
			}
			el.append(ears());
			if (PC.horn !== "none") {
				el.append(horns());
			}
			el.append(hair());
			/*
			el.append(makeup());
			el.append(nails());
			*/
			el.append(bodyHair());
			if (PC.tail !== "none") {
				el.append(tail());
			}
			/*
			if (PC.appendages !== "none") {
				el.append(appendages());
			}
			*/
			el.append(skin());
		}
		return el;
	}

	function intro() {
		const el = new DocumentFragment();
		App.UI.DOM.appendNewElement("h1", el, "Personal Salon");
		App.UI.DOM.appendNewElement("div", el, `你打开个人美容工具箱，以便调整自己的外貌。`, "scene-intro");
		return el;
	}

	function eyewear() {
		const el = new DocumentFragment();
		App.UI.DOM.appendNewElement("h3", el, "Eyewear");
		const r = [];
		const options = new App.UI.OptionsGroup();

		if (getBestVision(PC) === 0) {
			r.push(`你失明了；你根本不知道这些东西是什么。哦嘿！眼镜！`);
		} else if (anyVisionEquals(PC, 1)) {
			r.push(`You are nearsighted`);
		} else {
			r.push(`你的视力正常`);
		}

		const option = options.addOption(r.join(" "), "eyewear", PC)
			.addValue("None", "none")
			.addValue("Cosmetic glasses", "glasses");
		if (getBestVision(PC) !== 0 && anyVisionEquals(PC, 1)) {
			option.addValue("Corrective glasses", "corrective glasses");
			if (hasAnyEyes(PC)) {
				option.addValue("Corrective contacts", "corrective contacts");
			}
		}
		el.append(options.render());

		el.append(App.Medicine.Modification.eyeSelector(PC, cheat));
		return el;
	}

	function pattern() {
		const el = new DocumentFragment();
		App.UI.DOM.appendNewElement("h3", el, "Pattern");

		el.append(App.Medicine.Salon.pattern(PC, cheat));

		return el;
	}

	function ears() {
		const el = new DocumentFragment();
		App.UI.DOM.appendNewElement("h3", el, "Ears");
		const r = [];
		const options = new App.UI.OptionsGroup();

		if (PC.earImplant === 1) {
			r.push(`你有人工内耳植入物`);
		} else if (PC.earTNatural === 1) {
			r.push(`你有一对天生可用的头顶耳朵`);
		} else if (PC.hears < -1) {
			r.push(`You are deaf`);
		} else if (PC.hears > -1) {
			r.push(`你的听力正常`);
		} else {
			r.push(`你听力不佳`);
		}
		const option = options.addOption(r.join(" "), "earwear", PC)
			.addValue("None", "none");
		// Hard of hearing
		if (PC.hears === -1 && PC.earImplant !== 1) {
			option.addValue("Hearing aids", "hearing aids");
		}

		// Top ear Color
		if (PC.earT !== "none") {
			let title;
			let option;
			let showChoices = true;
			const filtered = App.Medicine.Modification.Color.Primary.filter(c => ![PC.earTColor].includes(c.value));

			title = `你有 ${PC.earTColor} 耳朵${PC.earTEffect === "none" ? `.` : ` with ${PC.earTEffect}.`}`;
			App.UI.DOM.appendNewElement("div", el, title);

			if (showChoices) {
				if (PC.earTEffect !== "none" || PC.earTEffectColor !== "none") {
					options.addCustomOption("")
						.addButton("Remove effect", () => {
							PC.earTEffect = "none";
							PC.earTEffectColor = "none";
							App.UI.reload();
						});
				}

				option = options.addOption("Fur Color", "earTColor", PC);
				for (const color of App.Medicine.Modification.Color.Primary) {
					option.addValue(capFirstChar(color.value), color.value);
				}
				option.pulldown();

				option = options.addOption("Effect color", "earTEffectColor", PC);
				for (const color of filtered) {
					option.addValue(capFirstChar(color.value), color.value);
				}
				option.pulldown();

				option = options.addOption("Effect", "earTEffect", PC);
				for (const color of App.Medicine.Modification.Color.Effect) {
					option.addValue(capFirstChar(color.value), `${PC.earTEffectColor} ${color.value}`);
				}
				option.pulldown();

				const choice = {
					do: (PC.earTNatural === 1) ? 2 : (PC.earImplant === 1) ? 1 : 0
				};
				const changeEarT = (value) => {
					if (value === 0) {
						PC.earImplant = 0;
						PC.earTNatural = 0;
					} else if (value === 1) {
						PC.earImplant = 1;
						PC.earTNatural = 0;
					} else if (value === 2) {
						PC.earImplant = 0;
						PC.earTNatural = 1;
					}
				};
				option = options.addOption("Top ear type", "do", choice)
					.addValue("Natural", 2)
					.addCallback(() => changeEarT(2))
					.addValue("Functional Via Implant", 1)
					.addCallback(() => changeEarT(1))
					.addValue("Non-Functional", 0)
					.addCallback(() => changeEarT(0));
			}
		}
		el.append(options.render());

		return el;
	}

	function horns() {
		const el = new DocumentFragment();
		App.UI.DOM.appendNewElement("h3", el, "Horns");
		const options = new App.UI.OptionsGroup();

		const option = options.addOption(`Dye your ${PC.horn}`, "hornColor", PC);
		for (const hornColor of App.Medicine.Modification.hornColor) {
			option.addValue(capFirstChar(hornColor), hornColor);
		}

		el.append(options.render());

		return el;
	}

	function makeup() {
		const el = new DocumentFragment();
		App.UI.DOM.appendNewElement("h3", el, "Makeup");
		const r = [];
		const options = new App.UI.OptionsGroup();

		// Needs descriptions
		options.addOption(r.join(" "), "makeup", PC)
			.addValue("Makeup free", 0)
			.addValue("Nice", 1)
			.addValue("Gorgeous", 2)
			.addValue("Slutty", 4)
			.addValue("与头发颜色协调", 3);

		options.addOption("", "makeup", PC)
			.addValue("Neon", 5)
			.addValue("霓虹色，与发色搭配", 6);

		options.addOption("", "makeup", PC)
			.addValue("Metallic", 7)
			.addValue("金属色，与发色协调", 8);

		el.append(options.render());

		return el;
	}

	function nails() {
		const el = new DocumentFragment();
		App.UI.DOM.appendNewElement("h3", el, "Nails");
		const r = [];
		const options = new App.UI.OptionsGroup();

		// Needs descriptions
		options.addOption(r.join(" "), "nails", PC)
			.addValue("Neatly clipped", 0)
			.addValue("Long and elegant", 1)
			.addValue("Sharp and claw-like", 3)
			.addValue("Bright and glittery", 4)
			.addValue("极长且俗艳", 5)
			.addValue("与头发颜色协调", 2);

		options.addOption("", "nails", PC)
			.addValue("Neon", 6)
			.addValue("霓虹色，与发色搭配", 7);

		options.addOption("", "nails", PC)
			.addValue("Metallic", 8)
			.addValue("金属色，与发色协调", 9);

		el.append(options.render());

		return el;
	}

	function hair() {
		const el = new DocumentFragment();
		let option;
		App.UI.DOM.appendNewElement("h3", el, "Hair");
		const options = new App.UI.OptionsGroup();
		let title;
		let showChoices = true;
		const hasWig = (PC.bald === 1 && PC.hStyle !== "bald");
		const filtered = App.Medicine.Modification.Color.Primary.filter(c => ![PC.hColor].includes(c.value));

		if (PC.bald === 1) {
			if (PC.hStyle === "bald") {
				title = `你完全秃顶。`;
				showChoices = false;
			} else {
				title = `你穿着${PC.hColor}${PC.hEffect === "none" ? `` : ` with ${PC.hEffect}`} wig.`;
			}
		} else {
			title = `你有${PC.hColor}头发${PC.hEffect === "none" ? `` : ` with ${PC.hEffect}`}.`;
		}
		App.UI.DOM.appendNewElement("div", el, title);

		if (PC.bald === 1) {
			options.addOption(`Use a wig`, "hStyle", PC)
				.addValue("Enable", "neat").on()
				.addValue("Disable", "bald").off();
		}

		if (showChoices || cheat) {
			if (PC.hLength > 1) {
				if (cheat) {
					option = options.addOption("Natural color", "origHColor", PC)
						.showTextBox();
					for (const color of App.Medicine.Modification.Color.Primary) {
						option.addValue(capFirstChar(color.value), color.value, billMod);
					}
					option.pulldown();

					options.addCustomOption("")
						.addButton("同步体毛颜色", () => {
							PC.eyebrowHColor = PC.origHColor;
							PC.pubicHColor = PC.origHColor;
							PC.underArmHColor = PC.origHColor;
							App.UI.reload();
						});
				}
				// Color
				if (PC.hEffectColor !== "none" || PC.hEffect !== "none") {
					options.addCustomOption("")
						.addButton("Remove effects", () => {
							PC.hEffectColor = "none";
							PC.hEffect = "none";
							App.UI.reload();
						});
				}
				option = options.addOption("Primary color", "hColor", PC);
				if (PC.origHColor !== PC.hColor) {
					option.addValue("恢复你的自然肤色", PC.origHColor);
				}
				for (const color of App.Medicine.Modification.Color.Primary) {
					option.addValue(capFirstChar(color.value), color.value);
				}
				option.pulldown();

				option = options.addOption("Effect", "hEffect", PC);
				for (const color of App.Medicine.Modification.Color.Effect) {
					option.addValue(capFirstChar(color.value), `${PC.hEffectColor} ${color.value}`);
				}
				option.pulldown();

				option = options.addOption("Effect color", "hEffectColor", PC);
				for (const color of filtered) {
					option.addValue(capFirstChar(color.value), color.value);
				}
				option.pulldown();
			}
			/*
			// Style
			if (PC.hLength > 1) {
				title = `去把你的${hasWig ? "wig" : "hair"}打理一下 `;
			} else {
				title = `你的${hasWig ? "wig" : "hair"}太短，无法做出有意义的造型`;
			}
			option = options.addOption(title, "hStyle", PC);
			if (PC.hLength > 1) {
				for (const style of App.Medicine.Modification.hairStyles.Normal) {
					option.addValue(style.title, style.value, billMod);
				}
				option.pulldown();
			}

			// Style + Cut
			if (PC.hLength > 1) {
				option = options.addOption(`${hasWig ? "Change wig style and length" : "Cut and style hair"}`, "hStyle", PC);
				if (PC.hLength > 1) {
					for (const style of App.Medicine.Modification.hairStyles.Cut) {
						option.addValue(
							style.title,
							style.value,
							() => {
								PC.hLength = style.hLength;
								billMod();
							});
					}
				}
			}
			*/

			// Length
			option = options.addOption(`${hasWig ? "Choose a longer or shorter wig" : "Cut or lengthen hair"}`, "hLength", PC);
			if (PC.hLength > 0) {
				for (const style of App.Medicine.Modification.hLength) {
					if (
						(style.hasOwnProperty("requirements") && !style.requirements(PC)) ||
						(style.hLength && style.hLength > PC.hLength)
					) {
						continue;
					}
					option.addValue(style.title, style.hLength);
				}
				if (!PC.bald && PC.hLength < 150) {
					option.addValue("Apply extensions", PC.hLength + 10);
				}
			} else {
				option.addValue("进行生发刺激治疗", 1);
			}

			option.showTextBox();

			// Maintain
			if (!hasWig) {
				options.addOption(`保持头发这个长度`, "haircuts", PC)
					.addValue("Enable", 1).on()
					.addValue("Disable", 0).off();
			}
		}

		el.append(options.render());
		return el;
	}

	function bodyHair() {
		const el = new DocumentFragment();
		const options = new App.UI.OptionsGroup();
		let option;
		let r = [];
		App.UI.DOM.appendNewElement("h3", el, "Body hair");

		// Eyebrows
		if (PC.eyebrowHStyle !== "bald" || cheat) {
			// Describe and change color
			if (PC.eyebrowHStyle === "shaved" || PC.eyebrowHStyle === "bald") {
				r.push(`如果你有眉毛的话，它们会是${PC.eyebrowHColor}的。`);
			} else {
				r.push(`你有${PC.eyebrowHColor}的眉毛。`);
			}

			option = options.addOption(r.join(" "), "eyebrowHColor", PC);
			if (PC.eyebrowHColor !== PC.hColor) {
				option.addValue("Match your hair", PC.hColor);
			}
			option.addValueList(makeAList(App.Medicine.Modification.Color.Primary.map(color => color.value)));
			option.pulldown();

			// Style
			option = options.addOption(`给你的${PC.eyebrowHStyle}眉毛做个造型`, "eyebrowHStyle", PC).showTextBox();
			for (const fullness of App.Medicine.Modification.eyebrowStyles) {
				option.addValue(capFirstChar(fullness), fullness);
			}
			if (cheat) {
				option.addValue("Bald", "bald");
			}
			option.pulldown();

			// Fullness
			option = options.addOption(`调整你${PC.eyebrowFullness}眉毛的浓密程度`, "eyebrowFullness", PC);
			for (const fullness of App.Medicine.Modification.eyebrowFullness) {
				option.addValue(capFirstChar(fullness), fullness);
			}
			option.pulldown();
		} else {
			options.addComment(`你没有眉毛。`);
		}

		// Pubic hair
		const pubertyAge = Math.min(PC.pubertyAgeXX, PC.pubertyAgeXY);
		r = [];
		const hasPubes = (PC.pubicHStyle !== "bald" && PC.pubicHStyle !== "hairless" && PC.physicalAge >= pubertyAge - 1);
		const hasPitHair = (PC.underArmHStyle !== "bald" && PC.underArmHStyle !== "hairless" && PC.physicalAge >= pubertyAge - 1);
		if (hasPubes) {
			if (PC.physicalAge < pubertyAge) {
				r.push(`你长出了一片纤细稀疏的${PC.pubicHColor}阴毛，并且还在变多。`);
			} else if (PC.pubicHStyle === "in a strip") {
				r.push(`你有一道修剪成条状的${PC.pubicHColor}阴毛。`);
			} else if (PC.pubicHStyle === "waxed") {
				r.push(`如果你停止蜜蜡脱毛，你的阴毛会是${PC.pubicHColor}。`);
			} else {
				r.push(`你的${PC.pubicHStyle}阴毛是${PC.pubicHColor}。`);
			}
		} else {
			r.push(`你的 groin ${!hasPitHair ? "and underarms are" : "is"} 完全没有毛发。`);
		}
		option = options.addOption(r.join(" "), "pubicHColor", PC);
		if (hasPubes || cheat) {
			if (PC.pubicHColor !== PC.hColor) {
				option.addValue("Match the curtains", PC.hColor);
			}
			option.addValueList(makeAList(App.Medicine.Modification.Color.Primary.map(color => color.value)))
				.pulldown();
			// Style
			option = options.addOption(`设定你的阴毛样式`, "pubicHStyle", PC);
			for (const fullness of App.Medicine.Modification.pubicStyles) {
				option.addValue(capFirstChar(fullness), fullness);
			}
			if (cheat) {
				option.addValue("Bald", "bald");
			}
			option.pulldown();
		}

		// Armpit hair
		r = [];
		if (hasPitHair) {
			r.push(`你的`);
			if (PC.physicalAge < pubertyAge) {
				r.push(`wispy underarm hair`);
			} else {
				r.push(`${PC.underArmHStyle} 腋毛`);
			}
			if (PC.underArmHStyle === "waxed") {
				r.push(`如果不打蜡就会是${PC.underArmHColor}。`);
			} else {
				r.push(`is ${PC.underArmHColor}.`);
			}
		} else if (hasPubes) {
			r.push(`你的腋下完全没有毛发。`);
		}
		option = options.addOption(r.join(" "), "underArmHColor", PC);
		if (hasPitHair || cheat) {
			if (PC.underArmHColor !== PC.hColor) {
				option.addValue("Match the hair", PC.hColor);
			}
			option.addValueList(makeAList(App.Medicine.Modification.Color.Primary.map(color => color.value)))
				.pulldown();
			// Style
			option = options.addOption(`设定你的腋毛样式`, "underArmHStyle", PC);
			for (const fullness of App.Medicine.Modification.armpitStyles) {
				option.addValue(capFirstChar(fullness), fullness);
			}
			if (cheat) {
				option.addValue("Bald", "bald");
			}
			option.pulldown();
		}

		el.append(options.render());
		return el;
	}

	function tail() {
		const el = new DocumentFragment();
		App.UI.DOM.appendNewElement("h3", el, "Tail");
		const options = new App.UI.OptionsGroup();
		let title;
		let option;
		const filtered = App.Medicine.Modification.Color.Primary.filter(c => ![PC.tailColor].includes(c.value));

		title = `你的尾巴是${PC.tailColor}${PC.tailEffect === "none" ? `` : ` with ${PC.tailEffect}`}.`;
		App.UI.DOM.appendNewElement("div", el, title);

		if (PC.earT !== "none" && (PC.earTColor !== PC.tailColor || PC.earTEffect !== PC.tailEffect)) {
			options.addCustomOption("")
				.addButton("Match your ears", () => {
					PC.tailColor = PC.earTColor;
					PC.tailEffect = PC.earTEffect;
					App.UI.reload();
				});
		} else if (PC.tailColor !== PC.hColor) {
			options.addCustomOption("")
				.addButton("Match your hair", () => {
					PC.tailColor = PC.hColor;
					PC.tailEffect = PC.hEffect;
					App.UI.reload();
				});
		}

		if (PC.tailEffect !== "none" || PC.tailEffectColor !== "none") {
			options.addCustomOption("")
				.addButton("Remove effects", () => {
					PC.tailEffect = "none";
					PC.tailEffectColor = "none";
					App.UI.reload();
				});
		}

		option = options.addOption("Fur Color", "tailColor", PC);
		for (const color of App.Medicine.Modification.Color.Primary) {
			option.addValue(capFirstChar(color.value), color.value);
		}
		option.pulldown();

		option = options.addOption("Effect", "tailEffect", PC);
		for (const color of App.Medicine.Modification.Color.Effect) {
			option.addValue(capFirstChar(color.value), `${PC.tailEffectColor} ${color.value}`);
		}
		option.pulldown();

		option = options.addOption("Effect color", "tailEffectColor", PC);
		for (const color of filtered) {
			option.addValue(capFirstChar(color.value), color.value);
		}
		option.pulldown();

		el.append(options.render());

		return el;
	}

	function appendages() {
		const el = new DocumentFragment();
		App.UI.DOM.appendNewElement("h3", el, "Appendages");
		const options = new App.UI.OptionsGroup();
		let title;
		let option;
		const filtered = App.Medicine.Modification.Color.Primary.filter(c => ![PC.appendagesColor].includes(c.value));

		title = `你的附肢是${PC.appendagesColor}${PC.appendagesEffect === "none" ? `` : ` with ${PC.appendagesEffect}`}.`;
		App.UI.DOM.appendNewElement("div", el, title);

		if (PC.appendagesEffect !== "none" || PC.appendagesEffectColor !== "none") {
			options.addCustomOption("")
				.addButton("Remove effects", () => {
					PC.appendagesEffect = "none";
					PC.appendagesEffectColor = "none";
					App.UI.reload();
				});
		}

		option = options.addOption("Fur Color", "appendagesColor", PC);
		for (const color of App.Medicine.Modification.Color.Primary) {
			option.addValue(capFirstChar(color.value), color.value);
		}
		option.pulldown();

		option = options.addOption("Effect color", "appendagesEffectColor", PC);
		for (const color of filtered) {
			option.addValue(capFirstChar(color.value), color.value);
		}
		option.pulldown();

		option = options.addOption("Effect", "appendagesEffect", PC);
		for (const color of App.Medicine.Modification.Color.Effect) {
			option.addValue(capFirstChar(color.value), `${PC.appendagesEffectColor} ${color.value}`);
		}
		option.pulldown();

		el.append(options.render());

		return el;
	}

	function skin() {
		const el = new DocumentFragment();
		let option;
		App.UI.DOM.appendNewElement("h3", el, "Skin");
		const options = new App.UI.OptionsGroup();
		let comment = [];

		if (!isMovable(PC)) {
			App.UI.DOM.appendNewElement("div", el, `你太大了，已经无法离开床，因此什么也做不了。`, "scene-intro");
		} else {
			App.UI.DOM.appendNewElement("div", el, `你可以使用自动美容院进一步改造自己。`, "skin-intro");

			option = options.addOption(`你有${PC.skin}的皮肤。`, "skin", PC);
			if (App.Medicine.Modification.dyedSkins.includes(PC.skin)) {
				option.addValue("Remove coloring", PC.origSkin, billMod);
			} else if ((PC.skin === "sun tanned") || (PC.skin === "spray tanned")) {
				option.addValue("Remove tanning", PC.origSkin, billMod);
			}

			if (!App.Medicine.Modification.dyedSkins.includes(PC.skin)) {
				if (PC.skin !== "sun tanned") {
					if (skinToneLevel(PC.skin) < 6) {
						comment.push(`你的肤色非常浅，任何自然晒黑的尝试都可能损伤你的皮肤。`);
					} else if ((skinToneLevel(PC.skin) > 20)) {
						comment.push(`你的肤色如此之深，任何自然晒黑的尝试都不太可能在你的皮肤上显现出来。`);
					} else {
						option.addValue("Sun tan", "sun tanned", billMod);
					}
				}
				if (PC.skin !== "spray tanned") {
					option.addValue("Spray tan", "sun tanned", billMod);
				}
				option.addComment(comment.join(" "));
			}

			option = options.addOption(`Dye or paint`, "skin", PC).showTextBox();
			for (const dye of App.Medicine.Modification.dyedSkins) {
				option.addValue(capFirstChar(dye), dye, billMod);
			}
			option.pulldown();

			if (PC.markings === "beauty mark") {
				option = options.addOption(`你脸上有一颗显眼的痣`, "markings", PC)
					.addValue("Remove it", "none", billMod);
				if (PC.face > 40) {
					option.addComment(`你的脸如此迷人，以至于那颗痣算得上是美人痣，更增添了你的魅力。`);
				} else if (PC.face < -10) {
					option.addComment(`它不太有吸引力。`);
				} else {
					option.addComment(`它会让你更显眼，但仅此而已。`);
				}
			}
			if (PC.markings === "birthmark") {
				option = options.addOption(`你有一块明显的大胎记`, "markings", PC)
					.addValue("Bleach it", "none", billMod);
				if (PC.prestige > 0) {
					option.addComment(`它让你在同侪中显得与众不同。`);
				}
			}
		}
		el.append(options.render());

		return el;
	}

	function billMod() {
		if (!cheat) {
			cashX(forceNeg(V.modCost), "PCcosmetics", PC);
		}
	}

	function makeAList(iterable) {
		return Array.from(iterable, (k => [capFirstChar(k), k]));
	}
};
