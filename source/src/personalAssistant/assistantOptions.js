App.UI.personalAssistantOptions = function() {
	const node = new DocumentFragment();

	// App.UI.DOM.appendNewElement("h1", node, `个人助手`);

	assistant.object();

	App.Events.drawEventArt(node, "assistant");

	const {
		He: HeA, His: HisA,
		he: heA, his: hisA, him: himA, himself: himselfA,
	} = getPronouns(assistant.pronouns().main);

	const r = [];

	r.push(`坐在桌前，你瞥了一眼……的视觉呈现`);
	if (V.assistant.announcedName) {
		r.push(App.UI.DOM.makeTextBox(V.assistant.name, (v) => V.assistant.name = v));
	} else {
		r.push(`${V.assistant.name}`);
	}
	r.push(`在你办公桌玻璃桌面的一个角落里。`);

	if (V.assistant.name !== "your personal assistant") {
		r.push(App.UI.DOM.makeElement("div", App.UI.DOM.link(
			`停止使用自定义名字`,
			() => {
				V.assistant.name = "你的个人助理";
				App.UI.reload();
			}
		), ['indent']));
	}

	App.Events.addParagraph(node, r);

	App.UI.DOM.appendNewElement("p", node, PersonalAssistantAppearance());

	if (V.assistant.power > 0) {
		App.UI.DOM.appendNewElement("p", node, `尽管${heA}仍算不上真正的人工智能，但拱城升级后的计算机核心让${himA}能够通过蛮力相当好地模拟有感知能力的行为。${HeA}并非真正具备自我意识，但${heA}能够预测具有某种性格的有感知存在在常见情境下可能会说什么或做什么。增强的算力还有其他用途；例如，它提高了你对自由城经济活动的估算准确度。`);
	} else {
		App.UI.DOM.appendNewElement("p", node, `${HeA}远算不上真正的人工智能，但凭借对过往人类行为信息的大量访问权限，以及快速查询这些信息的处理能力，${heA}通过模仿他人过去的行为来塑造${himselfA}，常常显得颇有自我意识。`);
	}

	const tabBar = new App.UI.Tabs.TabBar("Personalassistantoptions");
	tabBar.addTab("计算机核心升级", "upgrades", upgrades());
	if (V.week >= 11) {
		tabBar.addTab("设置", "settings", settings());
	}
	if (V.assistant.personality !== 0 && V.assistant.options) {
		tabBar.addTab("外貌", "appearance", appearance());
	}
	node.append(tabBar.render());

	return node;

	/**
	 * @returns {DocumentFragment} a DocumentFragment that lets the player upgrade the assistant's computer
	 */
	function upgrades() {
		const frag = new DocumentFragment();

		if (V.assistant.power === 0) {
			const memoryCost = Math.trunc(20000 * V.upgradeMultiplierArcology * V.HackingSkillMultiplier);
			App.Events.addParagraph(frag, [
				`所需的第一项升级是改用全息存储核心，以存储海量数据 ${V.assistant.name} gathers.`,
				makePurchase(`安装全息记忆核心`, memoryCost, "capEx", {
					handler: () => {
						V.assistant.power++;
						V.PC.skill.engineering += 1;
						V.PC.skill.hacking += 1;
						App.UI.reload();
					}
				}),
			]);
		} else if (V.assistant.power === 1) {
			const coolingCost = Math.trunc(35000 * V.upgradeMultiplierArcology * V.HackingSkillMultiplier);
			App.Events.addParagraph(frag, [
				`下一个需要进行的升级是液氮冷却系统，以支持大幅超频。`,
				makePurchase(`安装升级冷却系统`, coolingCost, "capEx", {
					notes: [`将允许你升级智能穿刺装置，位于 ${V.arcologies[0].name}`],
					handler: () => {
						V.assistant.power++;
						V.PC.skill.engineering += 1;
						V.PC.skill.hacking += 1;
						App.UI.reload();
					}
				}),
			]);
		} else if (V.assistant.power === 2) {
			const opticalCost = Math.trunc(50000 * V.upgradeMultiplierArcology * V.HackingSkillMultiplier);
			App.Events.addParagraph(frag, [
				`最后一个需要进行的升级是过渡到光学内存。`,
				makePurchase(`安装光学RAM`, opticalCost, "capEx", {
					handler: () => {
						V.assistant.power++;
						V.PC.skill.engineering += 1;
						V.PC.skill.hacking += 1;
						App.UI.reload();
					}
				}),
			]);
		} else {
			App.Events.addParagraph(frag, [`生态建筑群的计算机核心已全部升级完成。`]);
		}
		return frag;
	}

	/**
	 * @returns {DocumentFragment} a DocumentFragment that lets the player change the assistant's settings
	 */
	function settings() {
		const frag = new DocumentFragment();

		App.UI.DOM.appendNewElement("h3", frag, "行为：");
		if (V.assistant.personality <= 0) {
			App.Events.addParagraph(frag, [
				`Your assistant is using ${hisA} 默认设置，且表现得不像是 ${heA} has a libido.`,
				App.UI.DOM.makeElement("div", App.UI.DOM.link(
					`指示${himA}模拟性欲`,
					() => {
						V.assistant.personality = 1;
						App.UI.reload();
					},
				), ["indent"]),
			]);
		} else {
			App.Events.addParagraph(frag, [
				`你的助手正在模拟偏好和性欲。`,
				App.UI.DOM.makeElement("div", App.UI.DOM.link(
					`将 ${himA} 恢复为正常设置`,
					() => {
						V.assistant.personality = 0;
						V.assistant.appearance = "normal";
						App.UI.reload();
					},
				), ["indent"]),
			]);
		}

		if (V.assistant.market) {
			const options = new App.UI.OptionsGroup();
			App.UI.DOM.appendNewElement("h3", frag, "商业助理：");
			const textStart = `生态建筑的升级计算机支持高级商业分析。`;
			if (V.assistant.appearance !== "normal") {
				App.Events.addParagraph(frag, [
					textStart,
					`这些能力由一个风格仿照以下形象的化身来体现 ${V.assistant.name}'s.`,
				]);
				options.addOption(`模拟与 ${V.assistant.name} 的关系，其状态为`, "relationship", V.assistant.market)
					.addValueList([
						["可爱", "cute"],
						["浪漫", "romantic"],
						["非自愿", "nonconsensual"],
						["乱伦", "incestuous"],
					]);
			} else {
				App.UI.DOM.appendNewElement("p", frag, `${textStart} 尽管从技术上讲，它是同一应用内扩展的子程序, ${V.assistant.name} 使用独特的图标来标识这些提醒并改善你的工作流程。`);
			}
			V.assistant.market.limit = Math.clamp(V.assistant.market.limit, 0, 10000000);
			options.addOption("使用多余的流动资产来参与低等奴隶市场。", "limit", V.assistant.market)
				.addValueList([
					["禁止", 0],
					["允许", 10000],
				]).showTextBox();
			if (V.assistant.market.limit) {
				options.addOption(`${HisA} 的投资策略将是`, "aggressiveness", V.assistant.market)
					.addValueList([
						["保守", 0],
						["好斗", 100],
					]);
			}
			frag.append(options.render());
		}
		return frag;
	}

	/**
	 * @returns {DocumentFragment} a DocumentFragment that lets the player change the assistants appearace
	 */
	function appearance() {
		const frag = new DocumentFragment();

		const linkArray = [];
		frag.append(availableAssistantAppearances());

		if (V.policies.publicPA === 1) {
			App.UI.DOM.appendNewElement("span", frag, `${HeA} 目前是你公众形象的一部分，因此你可能希望选择一种与你的未来社会相辅相成的外观:`, ["note"]);
			frag.append(assistantFS());
		}
		App.UI.DOM.appendNewElement("h3", frag, "可下载内容（DLC）：");
		/*
		if (!V.assistant.Extra1) {
			const monsterCost = Math.trunc(10000 * V.upgradeMultiplier);
			App.UI.DOM.appendNewElement("div", frag, App.UI.DOM.link(
				"购买一套怪物娘外观",
				() => {
					V.event = "";
					cashX(forceNeg(monsterCost), "capEx");
					V.assistant.Extra1 = 1;
					App.UI.reload();
				},
				[],
				"",
				`Costs${cashFormat(monsterCost)}`
			));
		} else {
			App.UI.DOM.appendNewElement("div", frag, `你已为你的化身下载了一套怪物娘外观。`);
		}
		*/
		if (!V.assistant.Extra2) {
			const price = (V.PC.skill.hacking < 75) ? Math.trunc(10000 * V.upgradeMultiplierArcology) : 0;
			const div = document.createElement("div");
			div.append(App.UI.DOM.link(
				`${price ? "Purchase" : "Acquire"} 一套天堂与地狱主题的外观`,
				() => {
					V.assistant.Extra2 = 1;
					cashX(-price, "capEx");
				},
				[],
				"Assistant Appearance Pack Two",
			));
			App.Events.addNode(div, [price ? ` Costs ${cashFormatColor(price)}` : ` 未加密的文件，唾手可得`], "span", "note");
			frag.append(div);
		} else {
			App.UI.DOM.appendNewElement("div", frag, `你已为你的头像下载了一套天堂与地狱风格的外观。`);
		}

		if (V.seeImages && V.seeAvatar && !!V.assistant.options) {
			App.UI.DOM.appendNewElement("h3", node, "自定义图像");
			node.append(customAssistantImage());
		}

		/* Choose his FS appearance */
		if (V.assistant.fsOptions && V.assistant.appearance !== "normal") {
			App.UI.DOM.appendNewElement("h3", frag, "社会特定设置：");
			let r = [];
			r.push(`${HeA} 可以进一步优化 ${hisA} 的形象，使其符合弧域的社会`);
			if (V.assistant.fsAppearance !== "default") {
				r.push(
					`profile; ${hisA} current variation shows`,
					App.UI.DOM.makeElement("span", V.assistant.fsAppearance, ["bold"]),
					`touches.`
				);
			} else {
				r.push(`个人资料，不过目前没有特别突出的细节。`);
			}
			App.Events.addNode(frag, r, "div");

			/** @type {Map<fsAssistantAppearance, string>} */
			const appearanceWithFS = new Map([
				["性别激进分子", "FSGenderRadicalistDecoration"],
				["性别原教旨主义者", "FSGenderFundamentalistDecoration"],
				["paternalist", "FSPaternalistDecoration"],
				["degradationist", "FSDegradationistDecoration"],
				["人口增长重点", "FSRepopulationFocusDecoration"],
				["eugenics", "FSRestartDecoration"],
				["智识依赖者", "FSIntellectualDependencyDecoration"],
				["奴隶专业性", "FSSlaveProfessionalismDecoration"],
				["身体纯粹主义者", "FSBodyPuristDecoration"],
				["变形癖好者", "FSTransformationFetishistDecoration"],
				["青年优先主义者", "FSYouthPreferentialistDecoration"],
				["成熟优先主义者", "FSMaturityPreferentialistDecoration"],
				["苗条爱好者", "FSSlimnessEnthusiastDecoration"],
				["小人物崇拜者", "FSPetiteAdmirationDecoration"],
				["雕像式崇拜者", "FSStatuesqueGlorificationDecoration"],
				["资产扩张主义者", "FSAssetExpansionistDecoration"],
				["pastoralist", "FSPastoralistDecoration"],
				["身体理想主义者", "FSPhysicalIdealistDecoration"],
				["享乐主义的堕落", "FSHedonisticDecadenceDecoration"],
				["supremacist", "FSSupremacistDecoration"],
				["subjugationist", "FSSubjugationistDecoration"],
				["财产宗教信徒", "FSChattelReligionistDecoration"],
				["罗马复兴者", "FSRomanRevivalistDecoration"],
				["neoimperialist", "FSNeoImperialistDecoration"],
				["阿兹特克复兴者", "FSAztecRevivalistDecoration"],
				["埃及复兴者", "FSEgyptianRevivalistDecoration"],
				["江户复兴派", "FSEdoRevivalistDecoration"],
				["阿拉伯复兴者", "FSArabianRevivalistDecoration"],
				["中国复兴派", "FSChineseRevivalistDecoration"],
				["战前复兴派", "FSAntebellumRevivalistDecoration"],
			]);

			makeFSlink("default");
			for (const [selection, decoration] of appearanceWithFS) {
				if (V.assistant.fsAppearance !== selection && V.arcologies[0][decoration] > 20) {
					makeFSlink(selection);
				}
			}
			App.UI.DOM.appendNewElement("div", frag, App.UI.DOM.generateLinksStrip(linkArray));
		}

		return frag;

		function makeFSlink(selection) {
			const link = App.UI.DOM.link(
				selection,
				() => {
					V.assistant.fsAppearance = selection;
					App.UI.reload();
				}
			);
			link.style.textTransform = "capitalize";
			linkArray.push(link);
		}
	}
};
