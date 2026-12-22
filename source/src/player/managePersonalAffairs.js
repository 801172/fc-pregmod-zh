App.UI.managePersonalAffairs = function() {
	const frag = new DocumentFragment();

	const appearanceDiv = document.createElement("div");
	const skillsDiv = document.createElement("div");
	const reputationDiv = document.createElement("div");
	const drugsDiv = document.createElement("div");
	const dietDiv = document.createElement("div");
	const lactationDiv = document.createElement("div");
	const pervertDiv = document.createElement("div");
	const socialDiv = document.createElement("div");
	const breederExamDiv = document.createElement("div");

	const PC = V.PC;
	const arcology = V.arcologies[0];

	if (V.cheatMode) {
		if (V.cheatMode === 1) {
			App.UI.DOM.appendNewElement("div", frag,
				App.UI.DOM.passageLink("作弊编辑玩家", "Cheat Edit Actor", () => {
					App.Verify.playerState(V.PC, "PC");
					V.temp.cheatActor = clone(V.PC);
				}),
				"cheat-menu"
			);
		}
	}

	App.UI.DOM.appendNewElement("h1", frag, `私人事务`);

	App.UI.DOM.drawPCRight(frag);

	frag.append(
		appearance(),
		reputation(),
		diet(),
		drugs(),
	);

	if (PC.lactation > 0 || PC.boobs >= 300) {
		frag.append(lactation());
	}

	if (V.propOutcome === 1 && FutureSocieties.isActive('FSRestart', arcology)) {
		frag.append(breederExam());
	}

	frag.append(perversions());

	frag.append(socials());

	frag.append(skills());

	if (V.debugMode === 1) {
		App.UI.DOM.appendNewElement("h3", frag, `近期性行为`);
		const recentDiv = App.UI.DOM.appendNewElement('div', frag);
		App.Events.addNode(recentDiv, App.Desc.recentSexualHistory(V.PC));
	}

	return frag;

	/**
	 * @returns {HTMLDivElement} a constructed a div with the players appearance described
	 */
	function appearance() {
		const doctorDiv = document.createElement("div");
		const surgeonDiv = document.createElement("div");
		const salonDiv = document.createElement("div");
		const wardrobeDiv = document.createElement("div");

		let text = [];

		App.UI.DOM.appendNewElement("h2", appearanceDiv, `外貌`);

		text.push(`你从繁忙的日常生活中暂停片刻`);
		if (onBedRest(PC)) {
			if (canMove(PC)) {
				text.push(`起身稍微活动一下腿脚，同时考虑着`);
			} else {
				text.push(`撑起身体坐直，思考`);
			}
		} else {
			text.push(`返回 ${V.masterSuite ? V.masterSuiteName : `your room`} to consider`);
		}
		text.push(`关于你自己的一些事情。`);
		App.Events.addParagraph(appearanceDiv, text);
		text = [];

		text.push(App.Desc.Player.longDescription(PC));
		App.Events.addParagraph(appearanceDiv, text);
		text = [];

		if (isMovable(PC)) {
			text.push(doctor());
			text.push(surgeon());
		}
		if (hasAnyArms(PC)) {
			text.push(salon());
		}

		text.push(wardrobe());

		App.Events.addNode(appearanceDiv, text);

		appearanceDiv.append(customImageSelector(V.PC));

		if (V.seeImages && V.imageChoice === 6) {
			appearanceDiv.append(pcAIPrompts());
		}

		return appearanceDiv;

		function pcAIPrompts() {
			const aiDiv = document.createElement('div');
			App.UI.DOM.appendNewElement('h4', aiDiv, 'AI 提示词自定义');

			const promptDiv = App.UI.DOM.makeElement('div');
			if (V.debugMode === 1 || PC.custom.aiPrompts) {
				promptDiv.append(pcGenAIPrompt());
			} else {
				promptDiv.append(App.UI.DOM.link("显示 AI 提示词", () => {
					$(promptDiv).empty().append(pcGenAIPrompt());
				}));
			}
			aiDiv.append(promptDiv);

			const customDiv = App.UI.DOM.makeElement('div');
			if (PC.custom.aiPrompts) {
				let pEl = document.createElement('p');
				pEl.append('添加正面提示：');
				pEl.appendChild(App.UI.DOM.makeTextBox(
					PC.custom.aiPrompts.positive,
					v => {
						PC.custom.aiPrompts.positive = v;
						$(promptDiv).empty().append(pcGenAIPrompt());
					}
				));
				let pChoices = document.createElement('div');
				pChoices.className = 'choices';
				pChoices.appendChild(App.UI.DOM.makeElement('span',
					' 此处指定的提示词会附加到动态正向提示词末尾；请指定你希望在渲染图像中看到的内容。',
					'note'));
				pEl.appendChild(pChoices);
				customDiv.append(pEl);

				let nEl = document.createElement('p');
				nEl.append('添加负面提示：');
				nEl.appendChild(App.UI.DOM.makeTextBox(
					PC.custom.aiPrompts.negative,
					v => {
						PC.custom.aiPrompts.negative = v;
						$(promptDiv).empty().append(pcGenAIPrompt());
					}
				));
				let nChoices = document.createElement('div');
				nChoices.className = 'choices';
				nChoices.appendChild(App.UI.DOM.makeElement('span',
					' 此处指定的提示词将追加到动态负面提示词的末尾；请指定你\'不想在渲染图像中看到的内容。',
					'note'));
				nEl.appendChild(nChoices);
				customDiv.append(nEl);

				let fEl = document.createElement('p');
				fEl.append('添加面部提示标签：');
				fEl.appendChild(App.UI.DOM.makeTextBox(
					PC.custom.aiPrompts.facePrompt,
					v => {
						PC.custom.aiPrompts.facePrompt = v;
						$(promptDiv).empty().append(pcGenAIPrompt());
					}
				));
				let fChoices = document.createElement('div');
				fChoices.className = 'choices';
				fChoices.appendChild(App.UI.DOM.makeElement('span',
					'此处指定的标签将附加到面部细化处理所使用的面部提示词中。请使用以逗号分隔的标签，例如\'雀斑，红润的脸颊\'。',
					'note'));
				fEl.appendChild(fChoices);
				customDiv.append(fEl);

				customDiv.append(App.UI.DOM.link("禁用提示词自定义", () => {
					delete PC.custom.aiPrompts;
					App.UI.reload();
				}));
			} else {
				customDiv.append(App.UI.DOM.link("自定义 AI 提示词", () => {
					PC.custom.aiPrompts = new App.Entity.SlaveCustomAIPrompts();
					App.UI.reload();
				}));
			}
			aiDiv.append(customDiv);
			return aiDiv;
		}

		function pcGenAIPrompt() {
			let el = document.createElement('p');
			let prompt = buildPrompt(PC);
			el.appendChild(document.createElement('h5')).textContent = '正面提示';
			el.appendChild(document.createElement('kbd')).textContent = prompt.positive();
			el.appendChild(document.createElement('h5')).textContent = '负面提示';
			el.appendChild(document.createElement('kbd')).textContent = prompt.negative();
			el.appendChild(document.createElement('h5')).textContent = '面部提示';
			el.appendChild(document.createElement('kbd')).textContent = prompt.face();
			return el;
		}

		/**
		 * @returns {HTMLDivElement} a constructed div with links to consult a doctor
		 */
		function doctor() {
			const text = [];

			if (V.doctor.state > 0) {
				text.push(App.UI.DOM.passageLink(`咨询你的医生`, "Doctor Consultation", () => {
				}));
			} else {
				text.push(App.UI.DOM.passageLink(`寻找当地医生`, "Doctor Consultation", () => {
				}));
			}
			App.Events.addNode(doctorDiv, text);
			return doctorDiv;
		}

		/**
		 * @returns {HTMLDivElement} a constructed div with links to visit a plastic surgeon
		 */
		function surgeon() {
			const text = [];

			if (PC.health.condition < -20) {
				text.push(`你目前身体状况不佳，不适合动刀做整形手术。`);
			} else {
				if (V.pSurgery.cooldown === 0) {
					if (V.pSurgery.state > 0) {
						text.push(App.UI.DOM.passageLink(`拜访你的整形外科医生`, "Elective Surgery", () => {
							V.pSurgery.cooldown = 2;
						}));
					} else {
						text.push(App.UI.DOM.passageLink(`寻找当地的整形外科医生`, "Elective Surgery", () => {
							V.pSurgery.cooldown = 2;
						}));
					}
				} else if (V.pSurgery.cooldown === 1) {
					text.push(`你最喜欢的整形外科医生接下来一周都排满了。`);
				} else {
					text.push(`你最喜欢的整形外科医生接下来${V.pSurgery.cooldown}周的预约已经排满了。`);
				}
			}
			App.Events.addNode(surgeonDiv, text);
			return surgeonDiv;
		}

		/**
		 * @returns {HTMLDivElement} a constructed div with links to change the player's appearance
		 */
		function salon() {
			salonDiv.append(App.UI.DOM.passageLink(`更改你的外观`, "Personal Appearance",));
			return salonDiv;
		}

		/**
		 * @returns {HTMLDivElement} a constructed div with links to change the player's outfit
		 */
		function wardrobe() {
			wardrobeDiv.append(App.UI.DOM.passageLink(`更换你的服装`, "Personal Wardrobe",));
			return wardrobeDiv;
		}
	}

	/**
	 * @returns {HTMLDivElement} a constructed div that contains items related to the players reputation (title, rumors, etc)
	 */
	function reputation() {
		const customTitleDiv = document.createElement("div");
		const textBoxDiv = document.createElement("div");
		const renamePlayerDiv = document.createElement("div");
		const newNameDiv = document.createElement("div");
		const pronounsDiv = document.createElement("div");
		const rumorsDiv = document.createElement("div");
		const familyDiv = document.createElement("div");
		const pregnancyDiv = document.createElement("div");
		const birthsDiv = document.createElement("div");
		const partnersDiv = document.createElement("div");
		const knockedUpDiv = document.createElement("div");
		const fatheredDiv = document.createElement("div");
		const breedingDiv = document.createElement("div");

		App.UI.DOM.appendNewElement("h2", reputationDiv, `声望`);
		App.UI.DOM.appendNewElement("h3", reputationDiv, `名称`);

		reputationDiv.append(
			`在正式场合，你会被宣布为${PCTitle()}。不过在奴隶面前，你更愿意被称作${properMaster()}。`,
			customTitle(),
			renamePlayer(),
			// pronouns(), // TODO: waiting for 5.0 per pregmodder
			rumors(),
			family(),
		);

		if (PC.ovaries === 1 || PC.mpreg === 1) {
			reputationDiv.append(pregnancy());
		}

		const links = [];

		if (PC.preg > 0 && V.pregnancyMonitoringUpgrade) {
			links.push(App.UI.DOM.passageLink(`检查怀孕`, 'Analyze PC Pregnancy'));
		}

		if (PC.preg >= 0 && (PC.ovaries || PC.mpreg) && PC.ovaryAge < 47) {
			links.push(App.UI.DOM.passageLink(`采集并植入卵子`, 'Surrogacy Workaround', () => {
				V.donatrix = SID.PC;
				V.impregnatrix = 0;
				V.receptrix = 0;

				V.nextLink = 'Manage Personal Affairs';
			}));
		}

		reputationDiv.append(App.UI.DOM.generateLinksStrip(links));

		if (PC.counter.birthsTotal > 0) {
			reputationDiv.append(births());
		}

		if (PC.partners.size > 0) {
			reputationDiv.append(partners());
		}

		if (PC.counter.slavesKnockedUp > 0) {
			reputationDiv.append(knockedUp());
		} else if (PC.counter.slavesFathered > 0) {
			reputationDiv.append(fathered());
		}

		if (PC.vagina !== -1 && arcology.FSRestartDecoration >= 100) {
			reputationDiv.append(breeding());
		}

		return reputationDiv;

		/**
		 * Shows the player'自定义头衔（如果有的话）。允许他们在没有时设置一个。't
		 * @returns {HTMLDivElement}
		 */
		function customTitle() {
			if (!PC.customTitle) {
				textBoxDiv.append(
					`自定义标题： `,
					App.UI.DOM.makeTextBox(PC.customTitle || '', (title) => {
						if (!title) {
							title = '';
						}

						V.PC.customTitle = title;
						V.PC.customTitleLisp = lispReplace(PC.customTitle);

						App.UI.DOM.replace(reputationDiv, reputation);
					}),
				);

				customTitleDiv.append(App.UI.DOM.makeElement("div", App.UI.DOM.linkReplace(`设置奴隶称呼您的自定义头衔`, textBoxDiv)));
			} else {
				customTitleDiv.append(
					`你的自定义头衔是 `,
					App.UI.DOM.makeTextBox(PC.customTitle || '', (title) => {
						V.PC.customTitle = title;
						V.PC.customTitleLisp = lispReplace(PC.customTitle);

						App.UI.DOM.replace(reputationDiv, reputation);
					}),
					App.UI.DOM.link(`停止使用自定义头衔`, () => {
						V.PC.customTitle = undefined;
						V.PC.customTitleLisp = undefined;

						App.UI.DOM.replace(reputationDiv, reputation);
					}),
				);
			}

			return customTitleDiv;
		}

		/**
		 * Lets the player set their preferred pronouns
		 * TODO: waiting for 5.0 per pregmodder
		 * @returns {HTMLDivElement}
		 */
		// eslint-disable-next-line no-unused-vars
		function pronouns() {
			const options = new App.UI.OptionsGroup();
			const {he, him} = getPronouns(V.PC);
			options.addOption("", "pronoun", V.PC)
				.addValue("她/她的", App.Data.Pronouns.Kind.female)
				.addValue("他/他", App.Data.Pronouns.Kind.male)
				.addValue("它", App.Data.Pronouns.Kind.neutral);
			//	.addValue("他们/他们", App.Data.Pronouns.Kind.epicene) - TODO: epicene pronouns have verb tense problems ("他们...")
			//	.addValue("自定义", App.Data.Pronouns.Kind.custom) - TODO: custom pronoun mechanism is incomplete/broken right now
			pronounsDiv.append("你偏好的代词是 ", App.UI.DOM.linkReplace(`${he}/${him}.`, options.render()));
			return pronounsDiv;
		}

		/**
		 * Allows the player to rename themselves
		 * @returns {HTMLDivElement}
		 */
		function renamePlayer() {
			newNameDiv.append(
				`新名字： `,
				App.UI.DOM.makeTextBox(PC.slaveName, (name) => {
					V.PC.slaveName = name;
					repX(-500, "event");

					App.UI.DOM.replace(reputationDiv, reputation);
				}),
			);

			renamePlayerDiv.append(App.UI.DOM.linkReplace(`更改你的名字`, newNameDiv));
			App.UI.DOM.appendNewElement("span", renamePlayerDiv, ` 会消耗你一些声望`, ['note']);

			return renamePlayerDiv;
		}

		/**
		 * Let the player know if there are rumors going around about them
		 * @returns {HTMLDivElement}
		 */
		function rumors() {
			App.UI.DOM.appendNewElement("h3", rumorsDiv, `谣言`);

			App.Events.addNode(rumorsDiv, [getPlayerRumors()]);

			return rumorsDiv;

			/**
			 * @returns {string} the correct rumor flavor text for the players degeneracy level
			 */
			function getPlayerRumors() {
				const rumors = getRumors();
				if (rumors > 100) {
					return `关于你的严重且毁灭性的谣言正在整个生态建筑中传播。`;
				} else if (rumors > 75) {
					return `关于你的严重谣言正在生态城中传播。`;
				} else if (rumors > 50) {
					return `关于你的恶劣谣言正在生态城中传播。`;
				} else if (rumors > 25) {
					return `关于你的谣言正在整个生态建筑中传播。`;
				} else if (rumors > 10) {
					return `关于你的轻微谣言正在生态城中传播。`;
				} else if (rumors > 1) {
					return `整个生态建筑里偶尔能听到关于你的谣言。`;
				} else {
					return `没有关于你的传闻。`;
				}
			}
		}

		/**
		 * @returns {HTMLDivElement} a div with a link that shows the player's family tree
		 */
		function family() {
			App.UI.DOM.appendNewElement("h3", familyDiv, `家庭`);

			familyDiv.append(App.UI.DOM.linkReplace(`调出你的家谱档案`, renderFamilyTree(getSlaves().asArray(), SID.PC)));

			if (totalRelatives(PC) > 0 || (V.showMissingSlaves && (PC.mother in V.missingTable || PC.father in V.missingTable))) {
				familyDiv.append(App.Desc.family(PC, true));
			}

			return familyDiv;
		}

		/**
		 * @returns {HTMLDivElement} a div with options related to the player's pregnancy
		 */
		function pregnancy() {
			const text = [];
			const links = [];

			const miniSceneSpan = App.UI.DOM.appendNewElement("span", pregnancyDiv);
			const abortLink = App.UI.DOM.link(`终止妊娠`, () => {
				TerminatePregnancy(V.PC);

				// App.UI.DOM.linkReplace does not support handlers afaik
				App.UI.DOM.replace(miniSceneSpan, `你拿起一支装满堕胎药的注射器，让自己舒服地躺好。将药液透过腹部注入子宫后，你闭上眼睛等待即将发生的事。一旦感觉结束，你清理干净自己，继续上路，不再有孩子。`);
				App.UI.DOM.replace(appearanceDiv, appearance);
				App.UI.DOM.replace(drugsDiv, drugs);
			});

			App.UI.DOM.appendNewElement("h2", pregnancyDiv, `避孕与生育`);

			if (PC.labor === 1) {
				text.push(`你开始感到宫缩；你很快就要分娩了。`);
			} else if (PC.preg >= 39) {
				text.push(`你的预产期临近了，但你的 ${PC.pregType > 1 ? `children don't` : `child doesn't`} 似乎还不太想出来呢。`);

				text.push(miniSceneSpan, App.UI.DOM.link(`引产`, () => {
					V.PC.labor = 1;
					App.UI.DOM.replace(pregnancyDiv, pregnancy);
				}));
			} else if (PC.preg >= 8) {
				text.push(`你目前是 ${num(PC.preg)} ${PC.preg > 1 ? `weeks` : `week`} 怀孕${V.PC.pregSource !== SID.PC && V.PC.pregSource !== SID.ELITE ? ", something rather unbecoming for an arcology owner" : ""}.`);

				if (V.scenarios.contraceptivesBan === 0) {
					if (!FutureSocieties.isActive('FSRestart', arcology) || V.eugenicsFullControl === 1 || (V.PC.pregSource !== SID.PC && V.PC.pregSource !== SID.ELITE)) {
						miniSceneSpan.append(abortLink);
						text.push(miniSceneSpan);
					}
				}
			} else if (PC.preg >= 4 && PC.pregKnown) {
				text.push(`你出现了晨吐${V.PC.pregSource !== SID.PC && V.PC.pregSource !== SID.ELITE ? "; 如果愿意，现在隐藏你的怀孕还不算太晚。." : ""}。`);

				if (V.scenarios.contraceptivesBan === 0) {
					if (!FutureSocieties.isActive('FSRestart', arcology) || V.eugenicsFullControl === 1 || (V.PC.pregSource !== SID.PC && V.PC.pregSource !== SID.ELITE)) {
						miniSceneSpan.append(abortLink);
						text.push(miniSceneSpan);
					}
				}
			} else if (PC.preg >= 4) {
				miniSceneSpan.append(`你的月经推迟了，所以你做的第一件事就是检测自己是否可能怀孕。验孕结果确认`, App.UI.DOM.makeElement("span", `你怀孕了。`, ['pregnant']));

				discoverPregnancy(V.PC, true);
				if (V.scenarios.contraceptivesBan === 0) {
					if (!FutureSocieties.isActive('FSRestart', arcology) || V.eugenicsFullControl === 1 || (V.PC.pregSource !== SID.PC && V.PC.pregSource !== SID.ELITE)) {
						miniSceneSpan.append(abortLink);

						text.push(miniSceneSpan);
					}
				}
			} else if (PC.preg > 0 && PC.pregKnown) {
				text.push(`你怀有身孕。`);
				let div = App.UI.DOM.makeElement("div");
				if (V.scenarios.contraceptivesBan === 1) {
					transplantAndTerminateButtons(V.PC, div, {
						transplantAllText: "把这事推给别人",
						transplantText: `移出 #可移植 个你的胎儿`,
					});
				} else {
					transplantAndTerminateButtons(V.PC, div, {
						terminateAllText: "服用一些紧急避孕药",
						terminateText: `终止 #可终止的 个你的胎儿`,
						transplantAllText: "把这事推给别人",
						transplantText: `移出 #可移植 个你的胎儿`,
					});
				}
				text.push(div);
			} else if (PC.preg > 0) {
				text.push(`你肥沃的${PC.mpreg === 1 ? "ass" : ""}阴道已被彻底播种；你有可能怀孕。`);
				let div = App.UI.DOM.makeElement("div");
				if (V.scenarios.contraceptivesBan === 0) {
					transplantAndTerminateButtons(V.PC, div, {
						terminateText: "服用一些紧急避孕药",
						mode: "terminate",
					});
				}
				text.push(div);
			} else if (PC.pregWeek < 0) {
				text.push(`你仍在从最近一次怀孕中恢复。`);
			} else if (PC.bellyImplant > -1) {
				text.push(`你腹部的植入物位于子宫内，阻止了任何受孕的可能。`);
			} else if (PC.preg === -3) {
				text.push(`你已被绝育，永远不会有孩子。`);
			} else if (PC.preg === -2) {
				text.push(`你不育，无法怀孕。`);
			} else if (PC.pubertyXX === 0) {
				text.push(`你的卵子还没完全准备好。`);
			} else if (PC.ovaryAge >= 47) {
				text.push(`你已经绝经。你生儿育女的时光已经过去。`);
			} else if (PC.contraceptives === 1) {
				text.push(`你目前正在接受避孕。`);
				links.push(
					App.UI.DOM.disabledLink(`开始服用避孕药`, [
						`你已经在服用避孕药。`
					]),
					App.UI.DOM.link(`停止服用避孕药`, () => {
						V.PC.contraceptives = 0;

						App.UI.DOM.replace(pregnancyDiv, pregnancy);
					}),
				);
				text.push(App.UI.DOM.generateLinksStrip(links));
			} else if (PC.preg === 0) {
				// check if the player is already taking fertility drugs as refreshment
				const fertilityRefreshment = PC.refreshment.toLowerCase().indexOf("fertility") !== -1 ? 1 : 0;
				if (fertilityRefreshment) {
					text.push(`你目前正处于受孕期，还享受着${PC.refreshment}；这是个危险的组合。`);
				} else {
					text.push(`你目前处于易孕期。`);
				}
				if (PC.forcedFertDrugs > 0) {
					text.push(`每当想到无套性爱，你都会感到一种奇怪的渴望。`);
				}
				if (!V.policies.contraceptivesBan) {
					links.push(
						App.UI.DOM.link(`开始服用避孕药`, () => {
							V.PC.contraceptives = 1;
							App.UI.DOM.replace(pregnancyDiv, pregnancy);
						}),
						App.UI.DOM.disabledLink(`停止服用避孕药`, [
							`你目前没有采取避孕措施。`
						]),
					);
				} else {
					links.push(
						App.UI.DOM.disabledLink(`开始服用避孕药`, [
							`你找不到任何人出售。`
						]),
					);
				}
				text.push(App.UI.DOM.generateLinksStrip(links));
			}

			App.Events.addNode(pregnancyDiv, text);

			return pregnancyDiv;
		}

		/**
		 * @returns {HTMLDivElement} a div with a detailed count of births the player has had
		 */
		function births() {
			const babies = count => count === 1 ? `${count} 婴儿` : `${count} 婴儿`;

			if (PC.vagina !== -1) {
				App.UI.DOM.appendNewElement("div", birthsDiv, `你总共生育了：`);
			} else {
				App.UI.DOM.appendNewElement("div", birthsDiv, `在变性之前，你曾生下过：`);
			}

			const list = App.UI.DOM.appendNewElement("ul", birthsDiv);
			if (PC.counter.birthElite > 0) {
				App.UI.DOM.appendNewElement("li", list, `面向社会精英的${babies(PC.counter.birthElite)}。`);
			}
			if (PC.counter.birthMaster > 0) {
				App.UI.DOM.appendNewElement("li", list, `献给你前任主人的${babies(PC.counter.birthMaster)}。`);
			}
			if (PC.counter.birthClient > 0) {
				App.UI.DOM.appendNewElement("li", list, `${babies(PC.counter.birthClient)}来自与你睡过的客户。`);
			}
			if (PC.counter.birthFutaSis > 0) {
				App.UI.DOM.appendNewElement("li", list, `${babies(PC.counter.birthFutaSis)}来自与扶她姐妹发生的性关系。`);
			}
			if (PC.counter.birthRape > 0) {
				App.UI.DOM.appendNewElement("li", list, `${babies(PC.counter.birthRape)} 被一个陌生人强奸后。`);
			}
			if (PC.counter.birthArcOwner > 0) {
				App.UI.DOM.appendNewElement("li", list, `${babies(PC.counter.birthArcOwner)}，来自你与男性生态建筑所有者共度的时光。`);
			}
			if (PC.counter.birthCitizen > 0) {
				App.UI.DOM.appendNewElement("li", list, `${babies(PC.counter.birthCitizen)}，来自与生态建筑居民的性行为。`);
			}
			if (PC.counter.birthDegenerate > 0) {
				App.UI.DOM.appendNewElement("li", list, `${PC.counter.birthDegenerate} 私生子 ${PC.counter.birthDegenerate > 1 ? `babies` : `baby`} 被奴隶操了。`);
			}
			if (PC.counter.birthSelf > 0) {
				App.UI.DOM.appendNewElement("li", list, `${babies(PC.counter.birthSelf)}，即 ${PC.counter.birthSelf > 1 ? `are` : `is`} literally all you.`);
			}
			if (PC.counter.birthLab > 0) {
				App.UI.DOM.appendNewElement("li", list, `${babies(PC.counter.birthLab)} 在实验室中特别设计。`);
			}
			if (PC.counter.birthOther > 0) {
				App.UI.DOM.appendNewElement("li", list, `${babies(PC.counter.birthOther)}，来自你记不太清的渠道。`);
			}

			return birthsDiv;
		}

		/**
		 * @returns {HTMLDivElement} a div listing the player's sexual partners
		 */
		function partners() {
			const text = [];

			const slaves = [...PC.partners].filter(i => i > 0);
			const ownedSlaves = slaves.filter(s => getSlave(s));
			const unownedSlaves = slaves.length - ownedSlaves.length;
			const other = [];

			const ownedSlavesSpan = document.createElement("span");

			for (let i = 0; i < ownedSlaves.length; i++) {
				const innerSpan = document.createElement("span");
				const slave = getSlave(ownedSlaves[i]);

				innerSpan.style.display = 'inline-block';	// hack to prevent span breaking line and giving unusable tooltip
				innerSpan.style.marginRight = '4px';

				if (ownedSlaves.length > 1) {
					if (i === ownedSlaves.length - 1) {
						innerSpan.append(
							` and `,
							contextualIntro(PC, slave, true),
						);

						if (unownedSlaves > 0) {
							innerSpan.append(`，以及你目前尚未拥有的${numberWithPlural(unownedSlaves, 'slave')}`);
						}

						innerSpan.append(`.`);
					} else {
						innerSpan.append(contextualIntro(PC, slave, true),);

						if (ownedSlaves.length > 2) {
							innerSpan.append(`, `);
						}
					}
				} else {
					innerSpan.append(
						contextualIntro(PC, slave, true, true),
						`.`,
					);
				}

				ownedSlavesSpan.append(innerSpan);
			}

			const partners = new Map([
				[SID.PC, "you"],
				[SID.CITIZEN, `公民${arcology.name}`],
				[SID.FORMERMASTER, `你的前主人`],
				[SID.ARCOWNER, `另一位弧形生态城所有者`],
				[SID.ELITE, `社会精英成员`],
				[SID.ANIMAL, `你的动物`],
				[SID.FUTA, `人妖姐妹成员`],
				[SID.RAPIST, `rapists`],
			]);

			for (const [ID, name] of partners) {
				if (V.PC.partners.has(ID)) {
					other.push(name);
				}
			}

			const link = App.UI.DOM.link(`你的 ${num(slaves.length)} 名奴隶`, () => {
				const innerDiv = document.createElement("div");

				innerDiv.append(
					`你与 ${other.length > 0 ? `${toSentence(other)}，以及 `: ``}`,
					ownedSlavesSpan
				);

				App.UI.DOM.replace(partnersDiv, innerDiv);
			});

			if (slaves.length > 0) {
				text.push(
					`You've had sex with`,
					link,
					`到目前为止。`,
				);
			} else if (other.length > 0) {
				text.push(`你还没有和任何奴隶发生过性关系。`);
			} else {
				text.push(`你还没有和任何人发生过性关系。`);
			}

			if (other.length > 0) {
				text.push(`你有 ${slaves.length > 0 ? `also` : ``} 与...发生过关系${toSentence(other)}${slaves.length > 0 ? `` : `, though`}.`);
			}

			App.Events.addNode(partnersDiv, text);

			return partnersDiv;
		}

		/**
		 * @returns {HTMLDivElement} a div with the count of slaves the player has fathered and the amount of slaves they have knocked up
		 */
		function knockedUp() {
			const text = [];

			let fathered = '';

			if (PC.counter.slavesFathered > 0) {
				fathered = ` 并使其怀孕了 ${num(PC.counter.slavesFathered)}新的 ${PC.counter.slavesFathered > 1 ? `slaves` : `slave`}`;
			}

			if (PC.dick > 0) {
				text.push(`你让 ${num(PC.counter.slavesKnockedUp)}有生育能力的奴隶 ${PC.counter.slavesKnockedUp > 1 ? `girls` : `girl`}${fathered} 迄今为止作为生态建筑所有者。`);
			} else {
				text.push(`在你变性之前，你曾让 ${num(PC.counter.slavesKnockedUp)}有生育能力的奴隶 ${PC.counter.slavesKnockedUp > 1 ? `girls` : `girl`}${fathered}.`);
			}

			App.Events.addNode(knockedUpDiv, text);

			return knockedUpDiv;
		}

		/**
		 * @returns {HTMLDivElement} a div with the amount of slaves the player has fathered
		 */
		function fathered() {
			const text = [];

			if (PC.dick > 0) {
				text.push(`你已经当父亲了 ${num(PC.counter.slavesFathered)}新的 ${PC.counter.slavesFathered > 1 ? `slaves` : `slave`} 迄今为止作为生态建筑所有者。`);
			} else {
				text.push(`在你变性之前，你作为父亲有了${num(PC.counter.slavesFathered)}名新的${PC.counter.slavesFathered > 1 ? `slaves` : `slave`}.`);
			}

			App.Events.addNode(fatheredDiv, text);

			return fatheredDiv;
		}

		/**
		 * @returns {HTMLDivElement} a div that allows the player to provide their womb for breeding by the Societal Elite
		 */
		function breeding() {
			const text = [];

			if (!V.playerBred) {
				text.push(
					`你目前没有为社会精英孕育孩子。`,
					App.UI.DOM.generateLinksStrip([
						App.UI.DOM.link(`将你的子宫列为可用`, () => {
							V.playerBred = 1;
							App.UI.DOM.replace(breedingDiv, breeding);
						}),
						App.UI.DOM.link(`报名接受人工授精`, () => {
							V.playerBred = 2;
							App.UI.DOM.replace(breedingDiv, breeding);
						})
					]),
				);
			} else {
				text.push(`你的子宫专用于孕育社会精英的子嗣。`);

				if (PC.counter.birthElite > 0) {
					text.push(App.UI.DOM.link(`将你的子宫列为不可用`, () => {
						V.playerBred = 0;

						App.UI.DOM.replace(breedingDiv, breeding);
					}));
				} else {
					text.push(App.UI.DOM.disabledLink(`将你的子宫列为不可用`, [
						'在退出繁育计划之前，你必须为社会精英至少生育一个孩子。'
					]));
				}
			}

			App.Events.addNode(breedingDiv, text);

			return breedingDiv;
		}
	}

	/**
	 * @returns {HTMLDivElement} a div allowing the player to change their diet
	 */
	function diet() {
		App.UI.DOM.appendNewElement("h2", dietDiv, `饮食`);

		const text = [];
		const links = [];

		if (!canEatFood(PC)) {
			text.push(`你的身体依赖奴隶食物提供营养，因为你的消化道已经萎缩。`);
		}

		if (PC.diet === "healthy") {
			text.push(`你正在吃健康的食物。`);
		} else if (PC.diet === "restricted") {
			text.push(`你正在减少进食以减轻体重。`);
		} else if (PC.diet === "fattening") {
			text.push(`你正在增加进食量以增加体重。`);
		} else if (PC.diet === "muscle building" || PC.diet === "slimming") {
			text.push(`你正在吃高能量食物，并花费 ${PC.muscles > 0 ? "extra " : ""}时间在健身房里。`);
		} else if (PC.diet === "exotic") {
			text.push(`你正在食用异域食物以提升你在床上的精力。`);
		} else if (PC.diet === "medicinal") {
			text.push(`你正在食用药膳来${PC.health.condition < 90 ? "better" : "solidify"}你的健康。`);
		} else if (PC.diet === "corrective") {
			text.push(`自动喂食器正在控制你的进食份量，以矫正你的体重。`);
		} else if (PC.diet === "cum production") {
			text.push(`你正在食用一种旨在增加精液产量的调配食物。`);
		} else if (PC.diet === "XX") {
			text.push(`你正在食用掺有女性激素的混合食品。`);
		} else if (PC.diet === "XY") {
			text.push(`你正在食用掺有男性激素的混合食品。`);
		} else if (PC.diet === "XXY") {
			text.push(`你正在食用富含性激素的混合食品。`);
		} else if (PC.diet === "cleansing") {
			text.push(`你正在食用旨在清除体内致癌物的混合食品。`);
		} else if (PC.diet === "fertility") {
			text.push(`你正在食用旨在提高生育力的混合食品。`);
		} else if (PC.diet === "weaning") {
			text.push(`你正在接受一种特殊饮食，以帮助你摆脱对奴隶食物的依赖。你必须坚持到底，直到完成，才能产生任何持久的效果；中途放弃意味着你得从头再来。`);
		}

		// I hate everything about what comes after this line.
		const onDiet = "你正在节食";
		if (PC.diet === "healthy") {
			links.push(App.UI.DOM.disabledLink(`Healthy`, [
				`${onDiet}`,
			]));
		} else {
			links.push(App.UI.DOM.link(`健康`, () => {
				PC.diet = "healthy";
				App.UI.DOM.replace(dietDiv, diet);
			}));
		}
		if (!canEatFood(PC) && V.dietCleanse === 1) {
			if (PC.diet === "cleansing") {
				links.push(App.UI.DOM.disabledLink(`Cleanse`, [
					`${onDiet}`,
				]));
			} else if (PC.health.condition < 90 || PC.chem >= 10) {
				links.push(App.UI.DOM.link(`净化`, () => {
					PC.diet = "cleansing";
					App.UI.DOM.replace(dietDiv, diet);
				}));
			} else {
				links.push(App.UI.DOM.disabledLink(`Cleanse`, [
					`你已经健康了`,
				]));
			}
		}
		if (PC.diet === "restricted") {
			links.push(App.UI.DOM.disabledLink(`减肥`, [
				`${onDiet}`,
			]));
		} else if (PC.weight >= -95) {
			links.push(App.UI.DOM.link(`减肥`, () => {
				PC.diet = "restricted";
				App.UI.DOM.replace(dietDiv, diet);
			}));
		} else {
			links.push(App.UI.DOM.disabledLink(`减肥`, [
				`你已经没有什么可失去的了`,
			]));
		}
		if (!canEatFood(PC) && V.feeder === 1) {
			if (PC.diet === "corrective") {
				links.push(App.UI.DOM.disabledLink(`调整体重`, [
					`${onDiet}`,
				]));
			} else if (PC.weight > 10 || PC.weight < -10) {
				links.push(App.UI.DOM.link(`调整体重`, () => {
					PC.diet = "corrective";
					App.UI.DOM.replace(dietDiv, diet);
				}));
			} else {
				links.push(App.UI.DOM.disabledLink(`调整体重`, [
					`你的体重已经很健康了`,
				]));
			}
		}
		if (PC.diet === "fattening") {
			links.push(App.UI.DOM.disabledLink(`增重`, [
				`${onDiet}`,
			]));
		} else if (PC.weight <= 195) {
			links.push(App.UI.DOM.link(`增重`, () => {
				PC.diet = "fattening";
				App.UI.DOM.replace(dietDiv, diet);
			}));
		} else {
			links.push(App.UI.DOM.disabledLink(`增重`, [
				`你不能再冒险变胖了`,
			]));
		}
		if (PC.diet === "muscle building") {
			links.push(App.UI.DOM.disabledLink(`增肌`, [
				`${onDiet}`,
			]));
		} else if (PC.muscles < 100 && !isAmputee(PC) && !onBedRest(PC)) {
			links.push(App.UI.DOM.link(`增肌`, () => {
				PC.diet = "muscle building";
				App.UI.DOM.replace(dietDiv, diet);
			}));
		} else if (isAmputee(PC)) {
			links.push(App.UI.DOM.disabledLink(`增肌`, [
				`没有四肢你没法锻炼`,
			]));
		} else if (onBedRest(PC)) {
			links.push(App.UI.DOM.disabledLink(`增肌`, [
				`你现在的状况不适合锻炼`,
			]));
		} else {
			links.push(App.UI.DOM.disabledLink(`增肌`, [
				`你无法再变得更强壮了`,
			]));
		}
		if (PC.diet === "slimming") {
			links.push(App.UI.DOM.disabledLink(`瘦身`, [
				`${onDiet}`,
			]));
		} else if (PC.muscles > 0 && canWalk(PC) && !onBedRest(PC)) {
			links.push(App.UI.DOM.link(`瘦身`, () => {
				PC.diet = "slimming";
				App.UI.DOM.replace(dietDiv, diet);
			}));
		} else if (onBedRest(PC)) {
			links.push(App.UI.DOM.disabledLink(`增肌`, [
				`你现在的身体状况不适合做有氧运动`,
			]));
		} else if (!canWalk(PC)) {
			links.push(App.UI.DOM.disabledLink(`瘦身`, [
				`你可以'如果可以，别专注于有氧运动't walk`,
			]));
		} else {
			links.push(App.UI.DOM.disabledLink(`瘦身`, [
				`你已经没有多余的肌肉可以流失了`,
			]));
		}
		if (!canEatFood(PC)) {
			if (PC.balls > 0 && V.cumProDiet === 1) {
				if (PC.diet === "cum production") {
					links.push(App.UI.DOM.disabledLink(`精液产量`, [
						`${onDiet}`,
					]));
				} else {
					links.push(App.UI.DOM.link(`精液产量`, () => {
						PC.diet = "cum production";
						App.UI.DOM.replace(dietDiv, diet);
					}));
				}
			}
			if (V.dietFertility === 1 && (PC.ovaries === 1 || PC.mpreg === 1)) {
				const superFetKnown = (PC.geneticQuirks.superfetation === 2 && (V.geneticMappingUpgrade > 0 || PC.counter.birthsTotal > 0 || PC.pregWeek > 3));
				if (PC.diet === "fertility") {
					links.push(App.UI.DOM.disabledLink(`Fertility`, [
						`${onDiet}`,
					]));
				} else if (!isFertile(PC) || (PC.preg !== 0 && !superFetKnown)) {
					links.push(App.UI.DOM.disabledLink(`Fertility`, [
						`你无法怀孕`,
					]));
				} else {
					links.push(App.UI.DOM.link(`生育力`, () => {
						PC.diet = "fertility";
						App.UI.DOM.replace(dietDiv, diet);
					}));
				}
			}
			if (V.feeder === 1) {
				if (PC.diet === "XX") {
					links.push(App.UI.DOM.disabledLink(`富雌激素`, [
						`${onDiet}`,
					]));
				} else {
					links.push(App.UI.DOM.link(`富雌激素`, () => {
						PC.diet = "XX";
						App.UI.DOM.replace(dietDiv, diet);
					}));
				}
				if (PC.diet === "XY") {
					links.push(App.UI.DOM.disabledLink(`富睾酮`, [
						`${onDiet}`,
					]));
				} else {
					links.push(App.UI.DOM.link(`富睾酮`, () => {
						PC.diet = "XY";
						App.UI.DOM.replace(dietDiv, diet);
					}));
				}
				if (V.dietXXY === 1 && PC.balls > 0 && (PC.ovaries === 1 || PC.mpreg === 1)) {
					if (PC.diet === "XXY") {
						links.push(App.UI.DOM.disabledLink(`雌雄同体激素混合剂`, [
							`${onDiet}`,
						]));
					} else {
						links.push(App.UI.DOM.link(`雌雄同体激素混合剂`, () => {
							PC.diet = "XXY";
							App.UI.DOM.replace(dietDiv, diet);
						}));
					}
				}
			}
		} else {
			if (PC.diet === "exotic") {
				links.push(App.UI.DOM.disabledLink(`Exotic`, [
					`${onDiet}`,
				]));
			} else {
				links.push(App.UI.DOM.link(`异域风情`, () => {
					PC.diet = "exotic";
					App.UI.DOM.replace(dietDiv, diet);
				}));
			}
			if (PC.diet === "medicinal") {
				links.push(App.UI.DOM.disabledLink(`Medicinal`, [
					`${onDiet}`,
				]));
			} else {
				links.push(App.UI.DOM.link(`药用`, () => {
					PC.diet = "medicinal";
					App.UI.DOM.replace(dietDiv, diet);
				}));
			}
		}

		text.push(App.UI.DOM.generateLinksStrip(links));

		App.Events.addNode(dietDiv, text);

		return dietDiv;
	}

	/**
	 * @returns {HTMLDivElement} a div allowing the player to use drugs
	 */
	function drugs() {
		const hormonesDiv = document.createElement("div");
		const playerDrugsDiv = document.createElement("div");
		const pregDrugsDiv = document.createElement("div");
		const aphrodisiacDiv = document.createElement("div");

		App.UI.DOM.appendNewElement("h2", drugsDiv, `药物`);

		drugsDiv.append(playerDrugs());
		if (PC.hormones !== 0 || V.consumerDrugs !== 0) {
			drugsDiv.append(hormones());
		}
		if (PC.pregControl !== "none") {
			drugsDiv.append(pregDrugs());
		}
		drugsDiv.append(aphrodisiacs());

		return drugsDiv;

		/**
		 * @returns {HTMLDivElement} a div listing hormonal drugs
		 */
		function hormones() {
			App.UI.DOM.appendNewElement("h3", hormonesDiv, `激素`);
			if (PC.hormones !== 0) {
				const linkDiv = App.UI.DOM.makeElement("div", null, ['indent']);
				hormonesDiv.append(`你目前正在服用 ${PC.hormones === 1 ? "female" : "male"} 激素。`);
				if (V.consumerDrugs !== 1) {
					linkDiv.append(App.UI.DOM.link(`停止配药`, () => {
						V.PC.hormones = 0;
						App.UI.DOM.replace(drugsDiv, drugs);
					}));
					App.UI.DOM.appendNewElement("div", linkDiv, `你需要去看医生才能开始新的处方。`, ["indent", "note"]);
				} else {
					linkDiv.append(App.UI.DOM.link(`停止服用`, () => {
						V.PC.hormones = 0;
						App.UI.DOM.replace(drugsDiv, drugs);
					}));
				}
				hormonesDiv.append(linkDiv);
			} else {
				const links = [];
				hormonesDiv.append(`你目前没有服用任何激素。 `);
				links.push(App.UI.DOM.link(`男性激素`, () => {
					V.PC.hormones = -1;
					App.UI.DOM.replace(drugsDiv, drugs);
				}));
				links.push(App.UI.DOM.link(`女性激素`, () => {
					V.PC.hormones = 1;
					App.UI.DOM.replace(drugsDiv, drugs);
				}));
				hormonesDiv.append(App.UI.DOM.generateLinksStrip(links));
			}

			return hormonesDiv;
		}

		/**
		 * @returns {HTMLDivElement} a div listing drugs the player can use
		 */
		function playerDrugs() {
			const consumerDrugsDiv = document.createElement("div");
			const buyDrugsDiv = document.createElement("div");
			const slaveDrugsDiv = document.createElement("div");

			if (PC.drugs !== "no drugs") {
				playerDrugsDiv.append(`你目前正在使用 ${PC.drugs}。`);
				playerDrugsDiv.append(App.UI.DOM.link(` 停止服用`, () => {
					V.PC.drugs = "no drugs";
					App.UI.DOM.replace(drugsDiv, drugs);
				}));
				if ((V.consumerDrugs === 0 && Object.values(ConsumerDrug).includes(PC.drugs)) || ([ConsumerDrug.GROW_HIP, ConsumerDrug.DETOX].includes(PC.drugs))) {
					App.UI.DOM.appendNewElement("div", playerDrugsDiv, `你需要去看医生才能开始新的处方。`, ["indent", "note"]);
				}
			} else {
				playerDrugsDiv.append(`你没有使用任何药物。`);
			}

			App.UI.DOM.appendNewElement("h3", playerDrugsDiv, `民用级`);
			playerDrugsDiv.append(consumerDrugs());
			if (V.consumerDrugs === 0 && V.dispensary === 1 && PC.skill.medicine >= 100) {
				playerDrugsDiv.append(buyConsumerDrugs());
			}
			App.UI.DOM.appendNewElement("h3", playerDrugsDiv, `奴隶级`);
			playerDrugsDiv.append(slaveDrugs());

			return playerDrugsDiv;

			/**
			 * @returns {HTMLDivElement} a div listing consumer grade drugs the player can use
			 */
			function consumerDrugs() {
				const text = [];
				const links = [];

				/**
				 * @param {FC.PCDrug} drug
				 */
				const addApplyDrugLink = (drug) => {
					links.push(App.UI.DOM.link(capFirstChar(drug), () => {
						PC.drugs = drug;
						App.UI.DOM.replace(drugsDiv, drugs);
					}));
				};

				if (V.consumerDrugs === 1) {
					if (PC.drugs !== ConsumerDrug.GROW_BREAST) {
						if (PC.boobs < 50000) {
							addApplyDrugLink(ConsumerDrug.GROW_BREAST);
						} else {
							links.push(App.UI.DOM.disabledLink(`胸部增大剂`, [
								`乳房太大，贴片无法生效`,
							]));
						}
					}
					if (PC.drugs !== ConsumerDrug.REDUCE_BREAST) {
						if (App.Medicine.fleshSize(PC, 'boobs') > 100) {
							addApplyDrugLink(ConsumerDrug.REDUCE_BREAST);
						} else {
							links.push(App.UI.DOM.disabledLink(`乳房缩小器`, [
								`已经足够平坦`,
							]));
						}
					}
					if (PC.drugs !== ConsumerDrug.GROW_BUTT) {
						if (PC.butt < 20) {
							addApplyDrugLink(ConsumerDrug.GROW_BUTT);
						} else {
							links.push(App.UI.DOM.disabledLink(`臀部增大剂`, [
								`臀部太大，贴片无法生效`,
							]));
						}
					}
					if (PC.drugs !== ConsumerDrug.REDUCE_BUTT) {
						if (PC.butt - PC.buttImplant > 0) {
							addApplyDrugLink(ConsumerDrug.REDUCE_BUTT);
						} else {
							links.push(App.UI.DOM.disabledLink(`臀部缩小器`, [
								`没有剩余的臀部可以减掉`,
							]));
						}
					}
					if (PC.drugs !== ConsumerDrug.GROW_LIP) {
						if (PC.lips < 100 || (PC.lips <= 85 && V.seeExtreme !== 1)) {
							addApplyDrugLink(ConsumerDrug.GROW_LIP);
						} else {
							links.push(App.UI.DOM.disabledLink(`嘴唇增大剂`, [
								`嘴唇无法再变大`,
							]));
						}
					}
					if (PC.drugs !== ConsumerDrug.REDUCE_LIP) {
						if (PC.lips - PC.lipsImplant > 0) {
							addApplyDrugLink(ConsumerDrug.REDUCE_LIP);
						} else {
							links.push(App.UI.DOM.disabledLink(`唇部缩小器`, [
								`没有剩余的唇部可供给予`,
							]));
						}
					}
					if (PC.drugs !== ConsumerDrug.GROW_PENIS) {
						if (PC.dick > 0 || PC.vagina >= 0) {
							if (PC.dick > 0) {
								if (PC.dick < 30) {
									addApplyDrugLink(ConsumerDrug.GROW_PENIS);
								} else {
									links.push(App.UI.DOM.disabledLink(`阴茎增大剂`, [
										`阴茎太大，贴片无法生效`,
									]));
								}
							} else {
								if (PC.clit < 5) {
									addApplyDrugLink(ConsumerDrug.GROW_CLIT);
								} else {
									links.push(App.UI.DOM.disabledLink(`阴蒂增大器`, [
										`阴蒂无法再变大了`,
									]));
								}
							}
						}
					}
					if (PC.drugs !== ConsumerDrug.REDUCE_PENIS) {
						if (PC.dick > 0) {
							if (PC.dick > 1) {
								addApplyDrugLink(ConsumerDrug.REDUCE_PENIS);
							} else {
								links.push(App.UI.DOM.disabledLink(`阴茎缩小器`, [
									`阴茎不可能再变小了`,
								]));
							}
						} else if (PC.vagina >= 0) {
							if (PC.clit > 0) {
								addApplyDrugLink(ConsumerDrug.REDUCE_CLIT);
							} else {
								links.push(App.UI.DOM.disabledLink(`阴蒂缩小器`, [
									`阴蒂不可能再变小了`,
								]));
							}
						}
					}
					if (PC.drugs !== ConsumerDrug.GROW_TESTICLE) {
						if (PC.balls > 0 && PC.scrotum > 0) {
							if (PC.balls < 125) {
								addApplyDrugLink(ConsumerDrug.GROW_TESTICLE);
							} else {
								links.push(App.UI.DOM.disabledLink(`睾丸增大器`, [
									`球球太大，贴片无法起效`,
								]));
							}
						}
					}
					if (PC.drugs !== ConsumerDrug.REDUCE_TESTICLE) {
						if (PC.balls > 0 && PC.scrotum > 0) {
							if (PC.balls > 1) {
								addApplyDrugLink(ConsumerDrug.REDUCE_TESTICLE);
							} else {
								links.push(App.UI.DOM.disabledLink(`睾丸缩小器`, [
									`球球不可能再变小了`,
								]));
							}
						}
					}
					if (PC.drugs !== ConsumerDrug.ENHANCE_FERTILITY) {
						addApplyDrugLink(ConsumerDrug.ENHANCE_FERTILITY);
					}
				}

				if (PC.drugs !== ConsumerDrug.ENHANCE_STAMINA) {
					addApplyDrugLink(ConsumerDrug.ENHANCE_STAMINA);
				}
				if (PC.drugs !== Drug.APPETITESUPP) {
					addApplyDrugLink(Drug.APPETITESUPP);
				}

				// Modded consumer grade PC drugs
				App.Mods.Drugs.list.filter(drug => drug.isPCDrug && drug.isConsumerGrade && drug.available(PC)).forEach(drug => {
					if (PC.drugs !== drug.name) {
						if (drug.enable(PC) === true) {
							links.push(App.UI.DOM.link(drug.text, () => {
								PC.drugs = drug.name;
								App.UI.DOM.replace(drugsDiv, drugs);
							}));
						} else {
							links.push(App.UI.DOM.disabledLink(drug.text, [drug.enable(PC)]));
						}
					}
				});

				text.push(App.UI.DOM.generateLinksStrip(links));

				App.Events.addNode(consumerDrugsDiv, text);

				return consumerDrugsDiv;
			}

			/**
			 * @returns {HTMLDivElement} a div allowing the player to purchase a prescription drug license
			 */
			function buyConsumerDrugs() {
				const drugsCash = 20000;
				buyDrugsDiv.append(
					App.UI.DOM.link(`购买处方药执照`, () => {
						V.consumerDrugs = 1;
						cashX(forceNeg(drugsCash), "capEx");

						App.UI.DOM.replace(drugsDiv, drugs);
					}),
				);
				App.UI.DOM.appendNewElement("span", buyDrugsDiv, ` 将花费你 ${(cashFormat(drugsCash))}`, ['note']);

				return buyDrugsDiv;
			}

			/**
			 * @returns {HTMLDivElement} a div listing slave grade drugs the player can use
			 */
			function slaveDrugs() {
				const text = [];
				const links = [];

				/**
				 * @param {FC.Drug} drug
				 */
				const addApplyDrugLink = (drug) => {
					links.push(App.UI.DOM.link(capFirstChar(drug), () => {
						PC.drugs = drug;
						App.UI.DOM.replace(drugsDiv, drugs);
					}));
				};

				if (arcology.FSSlaveProfessionalismResearch === 1) {
					if (PC.drugs !== Drug.PSYCHOSTIM) {
						if (canImproveIntelligence(PC)) {
							addApplyDrugLink(Drug.PSYCHOSTIM);
						} else {
							links.push(App.UI.DOM.disabledLink(`Psychostimulants`, [
								`无法再用这种方式提升智力`,
							]));
						}
					}
				}

				if (arcology.FSAssetExpansionistResearch === 1) {
					if (PC.drugs !== Drug.HYPERBREAST) {
						if (PC.boobs < 50000) {
							addApplyDrugLink(Drug.HYPERBREAST);
						} else {
							links.push(App.UI.DOM.disabledLink(`超大乳房注射`, [
								`乳房太大，药物无法起效`,
							]));
						}
					}
				}
				if (PC.boobs < 50000) {
					if (PC.drugs !== Drug.GROWBREAST) {
						addApplyDrugLink(Drug.GROWBREAST);
					}
					if (PC.drugs !== Drug.INTENSIVEBREAST) {
						addApplyDrugLink(Drug.INTENSIVEBREAST);
					}
				} else {
					links.push(App.UI.DOM.disabledLink(`乳房注射`, [
						`乳房太大，药物无法起效`,
					]));
				}
				if (arcology.FSSlimnessEnthusiastResearch === 1) {
					if (PC.drugs !== Drug.REDISTBREAST) {
						if (App.Medicine.fleshSize(PC, 'boobs') > 100) {
							addApplyDrugLink(Drug.REDISTBREAST);
						} else {
							links.push(App.UI.DOM.disabledLink(`乳房再分配器`, [
								`已经足够平坦`,
							]));
						}
					}
				}

				if (V.dispensary) {
					if (PC.drugs !== Drug.GROWNIPPLE) {
						if (["inverted", "部分内陷", "cute", "tiny", "puffy", "flat"].includes(PC.nipples)) {
							addApplyDrugLink(Drug.GROWNIPPLE);
						} else if (PC.nipples === "huge") {
							links.push(App.UI.DOM.disabledLink(`乳头增强器`, [
								`乳头无法再变大了`,
							]));
						} else {
							links.push(App.UI.DOM.disabledLink(`乳头增强器`, [
								`不会影响你的乳头`,
							]));
						}
					}
				}
				if (arcology.FSSlimnessEnthusiastResearch === 1) {
					if (PC.drugs !== Drug.ATROPHYNIPPLE) {
						if (PC.nipples === "huge" || PC.nipples === "puffy" || PC.nipples === "cute") {
							addApplyDrugLink(Drug.ATROPHYNIPPLE);
						} else {
							links.push(App.UI.DOM.disabledLink(`乳头萎缩器`, [
								`不会影响你的乳头`,
							]));
						}
					}
				}

				if (arcology.FSAssetExpansionistResearch === 1) {
					if (PC.drugs !== Drug.HYPERBUTT) {
						if (PC.butt < 20) {
							addApplyDrugLink(Drug.HYPERBUTT);
						} else {
							links.push(App.UI.DOM.disabledLink(`超强臀部注射`, [
								`臀部无法增大`,
							]));
						}
					}
				}
				if (PC.butt < 9) {
					if (PC.drugs !== Drug.GROWBUTT) {
						addApplyDrugLink(Drug.GROWBUTT);
					}
					if (PC.drugs !== Drug.INTENSIVEBUTT) {
						addApplyDrugLink(Drug.INTENSIVEBUTT);
					}
				} else {
					links.push(App.UI.DOM.disabledLink(`臀部注射`, [
						`屁股太大，药物不起作用`,
					]));
				}
				if (arcology.FSSlimnessEnthusiastResearch === 1) {
					if (PC.drugs !== Drug.REDISTBUTT) {
						if (PC.butt - PC.buttImplant > 0) {
							addApplyDrugLink(Drug.REDISTBUTT);
						} else {
							links.push(App.UI.DOM.disabledLink(`臀部再分配器`, [
								`没有剩余的臀部可以减掉`,
							]));
						}
					}
				}

				if (V.dispensary) {
					if (PC.drugs !== Drug.GROWLIP) {
						if (PC.lips <= 95 || (PC.lips <= 85 && V.seeExtreme !== 1)) {
							addApplyDrugLink(Drug.GROWLIP);
						} else {
							links.push(App.UI.DOM.disabledLink(`嘴唇注射`, [
								`嘴唇无法再变大`,
							]));
						}
					}
				}
				if (arcology.FSSlimnessEnthusiastResearch === 1) {
					if (PC.drugs !== Drug.ATROPHYLIP) {
						if (PC.lips - PC.lipsImplant > 0) {
							addApplyDrugLink(Drug.ATROPHYLIP);
						} else {
							links.push(App.UI.DOM.disabledLink(`嘴唇萎缩`, [
								`没有剩余的唇部可供给予`,
							]));
						}
					}
				}

				if (arcology.FSAssetExpansionistResearch === 1) {
					if (PC.drugs !== Drug.HYPERPENIS) {
						if (PC.dick > 0) {
							if (PC.dick < 30) {
								addApplyDrugLink(Drug.HYPERPENIS);
							} else {
								links.push(App.UI.DOM.disabledLink(`阴茎过度增大增强`, [
									`阴茎无法增大`,
								]));
							}
						} /** else {
							if (PC.clit < 5) {
								links.push(App.UI.DOM.link(`超级阴蒂强化`, () => {
									PC.drugs = "hyper penis enhancement";
									App.UI.DOM.replace(drugsDiv, drugs);
								}));
							} else {
								links.push(App.UI.DOM.disabledLink(`超级阴蒂强化`, [
									`阴蒂无法增大`,
								]));
							}
						} */
					}
				}
				if (PC.dick > 0) {
					if (PC.dick < 10) {
						if (PC.drugs !== Drug.GROWPENIS) {
							addApplyDrugLink(Drug.GROWPENIS);
						}
						if (PC.drugs !== Drug.INTENSIVEPENIS) {
							addApplyDrugLink(Drug.INTENSIVEPENIS);
						}
					} else {
						links.push(App.UI.DOM.disabledLink(`阴茎增大增强`, [
							`鸡巴太大，药物不起作用`,
						]));
					}
				} else {
					if (PC.clit < 5) {
						if (PC.drugs !== Drug.GROWCLIT) {
							addApplyDrugLink(Drug.GROWCLIT);
						}
						if (PC.drugs !== Drug.INTENSIVECLIT) {
							addApplyDrugLink(Drug.INTENSIVECLIT);
						}
					} else {
						links.push(App.UI.DOM.disabledLink(`阴蒂增大增强`, [
							`阴蒂无法增大`,
						]));
					}
				}
				if (arcology.FSSlimnessEnthusiastResearch === 1) {
					if (PC.drugs !== Drug.ATROPHYPENIS) {
						if (PC.dick > 1) {
							addApplyDrugLink(Drug.ATROPHYPENIS);
						} else {
							links.push(App.UI.DOM.disabledLink(`阴茎萎缩`, [
								`阴茎不可能再变小了`,
							]));
						}
					}
					if (PC.drugs !== "clitoris atrophiers") {
						if (PC.clit > 0) {
							addApplyDrugLink(Drug.ATROPHYCLIT);
						} else {
							links.push(App.UI.DOM.disabledLink(`阴蒂萎缩`, [
								`阴蒂不可能再变小了`,
							]));
						}
					}
				}
				if (PC.drugs !== Drug.PRIAPISM) {
					if (PC.dick.isBetween(0, 11) && !canAchieveErection(PC)) {
						addApplyDrugLink(Drug.PRIAPISM);
					}
				}

				if (PC.balls > 0) {
					if (arcology.FSAssetExpansionistResearch === 1) {
						if (PC.drugs !== Drug.HYPERTESTICLE) {
							addApplyDrugLink(Drug.HYPERTESTICLE);
						}
					}
					if (PC.drugs !== Drug.GROWTESTICLE) {
						addApplyDrugLink(Drug.GROWTESTICLE);
					}
					if (PC.drugs !== Drug.INTENSIVETESTICLE) {
						addApplyDrugLink(Drug.INTENSIVETESTICLE);
					}
				}

				if (PC.drugs !== Drug.FERTILITY) {
					addApplyDrugLink(Drug.FERTILITY);
				}
				if (PC.drugs !== Drug.SUPERFERTILITY) {
					if (V.seeHyperPreg === 1 && V.superFertilityDrugs === 1) {
						addApplyDrugLink(Drug.SUPERFERTILITY);
					}
				}

				if (V.precociousPuberty === 1 && V.pubertyHormones === 1) {
					if (PC.balls > 0 && PC.pubertyXY === 0) {
						if (PC.drugs !== Drug.HORMONEMALE) {
							addApplyDrugLink(Drug.HORMONEMALE);
						}
					}
					if ((PC.ovaries === 1 || PC.mpreg === 1) && PC.pubertyXX === 0) {
						if (PC.drugs !== Drug.HORMONEFEMALE) {
							addApplyDrugLink(Drug.HORMONEFEMALE);
						}
					}
				}
				if (PC.drugs !== Drug.HORMONEBLOCK) {
					addApplyDrugLink(Drug.HORMONEBLOCK);
				}
				if (PC.drugs !== Drug.HORMONEENHANCE) {
					addApplyDrugLink(Drug.HORMONEENHANCE);
				}

				if (arcology.FSSlimnessEnthusiastResearch === 1) {
					if (PC.drugs !== Drug.ATROPHYLABIA) {
						if (PC.labia > 0) {
							addApplyDrugLink(Drug.ATROPHYLABIA);
						}
					}
				}
				if (V.growthStim === 1) {
					if (PC.drugs !== Drug.GROWTHSTIM) {
						if (canImproveHeight(PC)) {
							addApplyDrugLink(Drug.GROWTHSTIM);
						} else {
							links.push(App.UI.DOM.disabledLink(`生长刺激剂`, [
								`你的身体已经无法再生长了`,
							]));
						}
					}
				}
				addApplyDrugLink(Drug.STEROID);
				if (PC.boobs > 250 && PC.boobShape !== "saggy" && V.purchasedSagBGone === 1) {
					if (PC.drugs !== Drug.SAGBGONE) {
						addApplyDrugLink(Drug.SAGBGONE);
					}
				}
				if (arcology.FSYouthPreferentialistResearch === 1) {
					if (PC.drugs !== Drug.ANTIAGE) {
						if (PC.visualAge > 18) {
							addApplyDrugLink(Drug.ANTIAGE);
						} else {
							links.push(App.UI.DOM.disabledLink(`抗衰老乳霜`, [
								`仅靠乳霜所能达到的效果有限`,
							]));
						}
					}
				}

				// Modded slave grade PC drugs
				App.Mods.Drugs.list.filter(drug => drug.isPCDrug && !drug.isConsumerGrade && drug.available(PC)).forEach(drug => {
					if (PC.drugs !== drug.name) {
						if (drug.enable(PC) === true) {
							addApplyDrugLink(drug.name);
						} else {
							links.push(App.UI.DOM.disabledLink(drug.text, [drug.enable(PC)]));
						}
					}
				});

				text.push(App.UI.DOM.generateLinksStrip(links));

				App.Events.addNode(slaveDrugsDiv, text);

				if (canEatFood(PC)) {
					if ((arcology.FSBodyPuristLaw === 0 && V.healthyDrugsUpgrade === 0) || ([Drug.HYPERBREAST, Drug.HYPERBUTT, Drug.GROWTHSTIM, Drug.HYPERPENIS, Drug.HYPERTESTICLE, Drug.SUPERFERTILITY].includes(PC.drugs))) {
						App.UI.DOM.appendNewElement("div", slaveDrugsDiv, `大多数奴用级药物都对健康有害，应尽量少用。`, ["indent", "note"]);
					}
				}

				return slaveDrugsDiv;
			}
		}

		/**
		 * @returns {HTMLDivElement} a div that allows the player to stop taking labor suppressors
		 */
		function pregDrugs() {
			const text = [];

			App.UI.DOM.appendNewElement("h3", pregDrugsDiv, `怀孕药物`);
			pregDrugsDiv.append(`你目前正在服用分娩抑制剂以推迟分娩。`);
			text.push(
				App.UI.DOM.link(`停止服用`, () => {
					PC.pregControl = "none";
					App.UI.DOM.replace(appearanceDiv, appearance);
					App.UI.DOM.replace(drugsDiv, drugs);
				})
			);
			App.Events.addNode(pregDrugsDiv, text);

			return pregDrugsDiv;
		}

		/**
		 * @returns {HTMLDivElement} a div letting the player take aphrodisiacs
		 */
		function aphrodisiacs() {
			const text = [];

			App.UI.DOM.appendNewElement("h3", aphrodisiacDiv, `催情药`);
			if (PC.aphrodisiacs > 0) {
				if (PC.addict > 10) {
					text.push(`你很享受催情药以及使用它们的乐趣。`);
				} else if (PC.addict > 3) {
					text.push(`你目前很享受催情药以及它们为性爱带来的乐趣。`);
				} else {
					text.push(`你目前正在使用催情剂来大幅提升你的性欲。`);
				}
				if (random(1, 100) > PC.addict * 4) {
					text.push(
						App.UI.DOM.link(`停止服用`, () => {
							PC.aphrodisiacs = 0;
							App.UI.DOM.replace(appearanceDiv, appearance);
							App.UI.DOM.replace(drugsDiv, drugs);
						})
					);
				} else {
					const addicted = ["对，没错", "那就不怎么样？", "也许以后吧...", "明天似乎更好...", "是的，不", "不会发生", "宁愿不", "感觉太好了", "无法阻止它"];
					text.push(
						App.UI.DOM.disabledLink(`停止服用`, [
							`${jsEither(addicted)}`,
						])
					);
				}
			} else if (PC.aphrodisiacs < 0) {
				text.push(`你目前正在使用抑欲剂来克制你的性欲。`);
				text.push(
					App.UI.DOM.link(`停止服用`, () => {
						PC.aphrodisiacs = 0;
						App.UI.DOM.replace(appearanceDiv, appearance);
						App.UI.DOM.replace(drugsDiv, drugs);
					})
				);
			} else if (PC.addict > 10) {
				text.push(`你目前被那个该死的婊子私人助理断了催情剂。`);
				text.push(
					App.UI.DOM.link(`推翻你的决定`, () => {
						PC.aphrodisiacs = 1;
						App.UI.DOM.replace(appearanceDiv, appearance);
						App.UI.DOM.replace(drugsDiv, drugs);
					})
				);
			} else {
				text.push(`你没有服用任何催情剂。`);
				if (PC.addict > 0) {
					text.push(
						App.UI.DOM.link(`但你可能……`, () => {
							PC.aphrodisiacs = 1;
							App.UI.DOM.replace(appearanceDiv, appearance);
							App.UI.DOM.replace(drugsDiv, drugs);
						})
					);
				} else {
					text.push(
						App.UI.DOM.link(`开始服用`, () => {
							PC.aphrodisiacs = 1;
							App.UI.DOM.replace(appearanceDiv, appearance);
							App.UI.DOM.replace(drugsDiv, drugs);
						})
					);
				}
			}
			App.Events.addNode(aphrodisiacDiv, text);
			if (PC.aphrodisiacs === 0 && PC.addict === 0) {
				App.UI.DOM.appendNewElement("div", aphrodisiacDiv, `催情剂会增加你每周能进行的性行为次数，但具有危险的成瘾性。`, ["indent", "note"]);
			}

			return aphrodisiacDiv;
		}
	}

	/**
	 * @returns {HTMLDivElement} a div with options related to the players lactation or lack thereof
	 */
	function lactation() {
		App.UI.DOM.appendNewElement("h2", lactationDiv, `泌乳`);

		const text = [];

		if (PC.lactation > 1) {
			text.push(`你的乳房因乳汁而胀满。`);

			if (PC.rules.lactation === "sell") {
				text.push(
					`你正与顶层公寓的挤奶女工们共度时光，并快速 ¤ from your efforts.`,
					App.UI.DOM.generateLinksStrip([
						App.UI.DOM.disabledLink(`停止自己挤奶`, [
							`你的乳房会不受控制地漏奶。`
						]),
						App.UI.DOM.link(`停止使用挤奶器`, () => {
							V.PC.rules.lactation = "maintain";
							App.UI.DOM.replace(lactationDiv, lactation);
						}),
						App.UI.DOM.disabledLink(`使用顶层挤奶器`, [
							`你已经在出售你的母乳了。`
						])
					])
				);
			} else if (PC.rules.lactation === "maintain") {
				text.push(
					`你别无选择，只能定期排空自己。`,
					App.UI.DOM.generateLinksStrip([
						App.UI.DOM.disabledLink(`停止自己挤奶`, [
							`你的乳房会不受控制地漏奶。`
						]),
						App.UI.DOM.disabledLink(`保持挤奶状态`, [
							`你需要这样做才能保持舒适。`
						]),
						App.UI.DOM.link(`使用顶层挤奶器`, () => {
							V.PC.rules.lactation = "sell";
							App.UI.DOM.replace(lactationDiv, lactation);
						}),
					])
				);
			}
		} else if (PC.lactation > 0) {
			text.push(`你的乳房胀满了乳汁。`);

			if (PC.rules.lactation === "sell") {
				text.push(
					`你正与顶层公寓的挤奶女工们共度时光，并快速 ¤ from your efforts.`,
					App.UI.DOM.generateLinksStrip([
						App.UI.DOM.link(`停止自己挤奶`, () => {
							V.PC.rules.lactation = "none";
							App.UI.DOM.replace(lactationDiv, lactation);
						}),
						App.UI.DOM.link(`停止使用挤奶器`, () => {
							V.PC.rules.lactation = "maintain";
							App.UI.DOM.replace(lactationDiv, lactation);
						}),
						App.UI.DOM.disabledLink(`使用顶层挤奶器`, [
							`你已经在出售你的母乳了。`
						])
					])
				);
			} else if (PC.rules.lactation === "maintain") {
				text.push(
					`你正花时间维持自己的泌乳。`,
					App.UI.DOM.generateLinksStrip([
						App.UI.DOM.link(`停止自己挤奶`, () => {
							V.PC.rules.lactation = "none";
							App.UI.DOM.replace(lactationDiv, lactation);
						}),
						App.UI.DOM.disabledLink(`保持挤奶状态`, [
							`你已经在维持泌乳了。`
						]),
						App.UI.DOM.link(`使用顶层挤奶器`, () => {
							V.PC.rules.lactation = "sell";
							App.UI.DOM.replace(lactationDiv, lactation);
						}),
					])
				);
			} else {
				text.push(
					`你目前顺其自然。`,
					App.UI.DOM.generateLinksStrip([
						App.UI.DOM.disabledLink(`停止自己挤奶`, [
							`你目前没有在挤自己的奶。`
						]),
						App.UI.DOM.link(`保持挤奶状态`, () => {
							V.PC.rules.lactation = "maintain";
							App.UI.DOM.replace(lactationDiv, lactation);
						}),
						App.UI.DOM.link(`使用顶层挤奶器`, () => {
							V.PC.rules.lactation = "sell";
							App.UI.DOM.replace(lactationDiv, lactation);
						}),
					])
				);
			}
		} else {
			text.push(`你可以诱导自己开始泌乳。`);

			if (PC.rules.lactation === "induce") {
				text.push(
					`你正花时间刺激乳房和乳头以促使分泌乳汁。`,
					App.UI.DOM.link(`失去兴趣。`, () => {
						V.PC.rules.lactation = "none";
						App.UI.DOM.replace(lactationDiv, lactation);
					})
				);
			} else {
				text.push(
					App.UI.DOM.link(`听起来很有趣！`, () => {
						V.PC.rules.lactation = "induce";
						App.UI.DOM.replace(lactationDiv, lactation);
					})
				);
			}
		}

		App.Events.addNode(lactationDiv, text);

		return lactationDiv;
	}

	/**
	 * @returns {HTMLDivElement} a div with text related to `精英繁育者资格`
	 */
	function breederExam() {
		App.UI.DOM.appendNewElement("h2", breederExamDiv, `精英繁育者资格`);

		breederExamDiv.append(App.Interact.eliteBreedingExam());

		return breederExamDiv;
	}

	/**
	 * @returns {HTMLDivElement} a div listing perverted things the player can do to themselves
	 */
	function perversions() {
		const bloatingDiv = document.createElement("div");
		const cumTapDiv = document.createElement("div");
		const impregnateSelfDiv = document.createElement("div");
		const dildoSelfDiv = document.createElement("div");
		const preferredHoleDiv = document.createElement("div");
		const betterToyDiv = document.createElement("div");
		const inflateImplantsDiv = document.createElement("div");

		App.UI.DOM.appendNewElement("h2", pervertDiv, `变态性癖`);

		pervertDiv.append(
			checkOutThisStrapon(),
			preferredHole(),
			dildoSelf(),
		);

		// set these to use standard preg/inflation bars
		if (PC.preg === 0 && PC.pregWeek === 0 && PC.vagina > -1) {
			pervertDiv.append(
				cumTap(),
				impregnateSelf(),
			);
		}

		if (PC.cervixImplant > 0 && PC.cervixImplantTubing > 0) {
			pervertDiv.append(adjustCervixImplant());
		}

		/**
		 * @returns {HTMLDivElement} a div that allows the player to choose which hole they prefer being fucked in
		 */
		function preferredHole() {
			const text = [];

			if (PC.vagina > -1) {
				const links = [];
				if (PC.preferredHole === 0) {
					// anus
					if (PC.anus === 0) {
						// virgin
						text.push(`你有阴道，但总是想着阴茎插进你屁股会是什么感觉。`);
					} else {
						text.push(`你有阴道，但你更喜欢阴茎插在屁股里的感觉。`);
						if (canGetPregnant(PC, true, true)) {
							text.push(`这是最安全的选择，因为肛交不会让你怀孕。`);
						}
					}
					links.push(App.UI.DOM.disabledLink(`偏好肛交`, ["你已经更偏爱肛交了"]));
				} else {
					links.push(App.UI.DOM.link(`偏好肛交`, () => {
						PC.preferredHole = 0;
						App.UI.DOM.replace(preferredHoleDiv, preferredHole);
					}));
				}
				if (PC.preferredHole === 1) {
					// vaginal
					if (PC.vagina === 0) {
						// virgin
						text.push(`你有阴道，而且你喜欢它被触碰时的感觉。`);
					} else {
						text.push(`你有阴道，并且喜欢被填满的感觉。`);
						if (canGetPregnant(PC, true, true)) {
							text.push(`这有点冒险，因为你可能会怀孕。`);
						}
					}
					links.push(App.UI.DOM.disabledLink(`偏好阴道性交`, ["你已经更偏爱阴道性交了"]));
				} else {
					links.push(App.UI.DOM.link(`偏好阴道性交`, () => {
						PC.preferredHole = 1;
						App.UI.DOM.replace(preferredHoleDiv, preferredHole);
					}));
				}
				if (PC.preferredHole === -1) {
					// no preference
					if (PC.vagina === 0 && PC.anus === 0) {
						// total virgin
						text.push(`你喜欢自己的孔洞被玩弄的感觉。`);
					} else if (PC.vagina !== 0 && PC.anus === 0) {
						// anal virgin
						text.push(`你还没被肛交过，但你幻想那会是什么感觉。`);
						if (canGetPregnant(PC, true, true)) {
							text.push(`你有阴道性交这件事有点冒险，因为你可能会怀孕。`);
						}
					} else if (PC.vagina === 0 && PC.anus !== 0) {
						// vaginal virgin
						text.push(`你还没有失去童贞，但你幻想着那会是什么感觉。`);
						if (canGetPregnant(PC, true, true)) {
							text.push(`你确实有点担心自己会怀孕这件事。`);
						}
					} else {
						// not a virgin
						text.push(`你会使用当下有兴致的那处。`);
					}
					links.push(App.UI.DOM.disabledLink(`使用任意一个洞`, ["你已经没有任何偏好"]));
				} else {
					links.push(App.UI.DOM.link(`使用任意一个洞`, () => {
						PC.preferredHole = -1;
						App.UI.DOM.replace(preferredHoleDiv, preferredHole);
					}));
				}
				text.push(App.UI.DOM.generateLinksStrip(links));
			}

			App.Events.addNode(preferredHoleDiv, text);

			return preferredHoleDiv;
		}

		function checkOutThisStrapon() {
			const text = [];

			if (V.boughtItem.toys.smartStrapon === 0 && V.PC.dick === 0 && V.PC.lusty > 0 && V.assistant.personality > 0 && V.cash >= 8000) {
				text.push(
					`"${properTitle()}," ${V.assistant.announcedName}插话道，"我可能有一个解决你性烦恼的办法。我找到了一家可以定制生产 strapon 等产品的玩具店，我可以通过连接并控制它。利用它的多种设置，我能够让你和你的伴侣都获得最大满足' 快感，远胜任何简单的蛋形振动器所能带来的。" 这个价格有点离谱，要 ${(cashFormat(8000))}, 但至少送货会很快。`,
					App.UI.DOM.link(`订购定制的智能假阳具绑带`, () => {
						V.boughtItem.toys.smartStrapon = 1;
						cashX(forceNeg(8000), "capEx");
						App.UI.DOM.replace(betterToyDiv, checkOutThisStrapon);
					})
				);
			}

			App.Events.addNode(betterToyDiv, text);

			return betterToyDiv;
		}

		/**
		 * @returns {HTMLDivElement} a div that allows the player to take their own virginity using a dildo
		 */
		function dildoSelf() {
			const text = [];

			if (V.PC.vagina === 0) {
				App.Events.addNode(dildoSelfDiv, [
					`你的处女阴道由完整的处女膜守护着。`,
					App.UI.DOM.passageLink(`用假阳具自破处女身`, 'pDildoVagina')
				], 'div');
			}
			if (V.PC.anus === 0) {
				App.Events.addNode(dildoSelfDiv, [
					`你的处女肛门紧致而未被触碰。`,
					App.UI.DOM.passageLink(`用假阳具扩张你的肛门`, 'pDildoAss')
				], 'div');
			}

			App.Events.addNode(dildoSelfDiv, text);

			return dildoSelfDiv;
		}

		// eslint-disable-next-line no-unused-vars
		function bloating() {
			let bloating = document.createElement('div');
			if (PC.inflation > 0) {
				let intro = document.createElement('span');
				intro.textContent = "所需膨胀";
				intro.style.textDecoration = "underline";
				bloating.append(intro);

				bloating.append(": ");

				let requirement = document.createElement('span');
				requirement.style.fontWeight = "bold";
				requirement.id = "inflate";
				if (PC.inflation === 3) {
					requirement.textContent = `他必须时刻在体内保留2加仑的${PC.inflationType}`;
				} else if (PC.inflation === 2) {
					requirement.textContent = `他必须时刻在体内保留4升的${PC.inflationType}`;
				} else if (PC.inflation === 1) {
					requirement.textContent = `他必须时刻在体内保留2升的${PC.inflationType}`;
				}
				bloating.append(requirement);
				bloating.append(". ");

				let link = App.UI.DOM.link(
					`放气`,
					() => {
						deflate(PC);
					},
				);
				bloating.append(link);
			}

			return bloatingDiv;
		}

		/**
		 * @returns {HTMLDivElement} a div that lets the player impregnate themselves using the fluids from the dairy farm
		 */
		function cumTap() {
			const text = [];

			if (V.dairyPiping && (cumSlaves().length > 0 || arcology.FSPastoralistLaw === 1)) {
				if (PC.skill.cumTap === 0) {
					text.push(
						`连接${V.dairyName}的水龙头配有各种附件，其中之一是形状如阳具、极其诱人的喷嘴。如果你好奇的话，它看起来会非常适合你。`,
						App.UI.DOM.passageLink(`没人在看……`, 'FSelf'),
					);
				} else {
					text.push(
						`连接${V.dairyName}的水龙头在召唤你，恳求你让它再次用精液填满你。前提是你想尝试变得更大。`,
						App.UI.DOM.passageLink(`听起来很有趣！`, 'FSelf'),
					);
					if (canGetPregnant(V.PC)) {
						text.push(
							`|`,
							App.UI.DOM.link(`你只想怀孕`, () => {
								V.PC.preg = 1;
								V.PC.pregSource = SID.GENERIC;
								V.PC.pregType = setPregType(V.PC);

								WombImpregnate(V.PC, V.PC.pregType, SID.GENERIC, 1);
								discoverPregnancy(V.PC, true);

								App.UI.DOM.replace(cumTapDiv, cumTap);
							})
						);
					}
				}
			}
			/*
			if (V.dairyPiping && (cumSlaves().length > 0 || arcology.FSPastoralistLaw === 1)) {
				if (PC.vagina > 0 || PC.anus > 0)
				if (PC.skill.cumTap === 0) {
					text.push(
						`连接${V.dairyName}的水龙头配有各种附件，其中之一是形状如阳具、极其诱人的喷嘴。如果你好奇的话，它看起来会非常适合你。`,
						App.UI.DOM.passageLink(`没人在看……`, 'FSelf'),
					);
				} else {
					text.push(
						`连接${V.dairyName}的水龙头在召唤你，恳求你让它再次用精液填满你。前提是你想尝试变得更大。`,
						App.UI.DOM.passageLink(`听起来很有趣！`, 'FSelf');
						if (canGetPregnant(PC)) {
							App.UI.DOM.link(`你只想怀孕`, () => {
								PC.preg = 1;
								PC.pregSource = SID.GENERIC;
								PC.pregKnown = 1;
								PC.pregType = setPregType(V.PC);

								WombImpregnate(PC, PC.pregType, SID.GENERIC, 1);

								App.UI.DOM.replace(cumTapDiv, cumTap);
							});
						}
					);
				}
			}
			*/

			App.Events.addNode(cumTapDiv, text);

			return cumTapDiv;
		}

		/**
		 * @returns {HTMLDivElement} a div that lets the player impregnate themselves if they have both a vagina and a dick
		 */
		function impregnateSelf() {
			const text = [];

			if (V.PC.vagina > 0 && V.PC.dick) {
				if (V.PC.counter.birthSelf > 0) {
					text.push(
						`还有谁能比你更适合让你受孕呢？`,
						App.UI.DOM.passageLink(`让自己受孕`, 'MpregSelf'),
					);
				} else {
					text.push(
						`你有一个空着的阴道、一对能用的球球，以及对炽热内射的强烈渴望。还有谁能比你自己更适合给你这个呢？`,
						App.UI.DOM.passageLink(`多拿一支注射器`, 'MpregSelf'),
					);
				}
			}
			/*
			if ((canImpreg(PC, PC) || canFemPreg(PC, PC)) && PC.counter.birthSelf > 0) {
				text.push(
					`还有谁能比你自己更适合让你受孕呢？`,
					App.UI.DOM.passageLink(`让自己受孕`, 'MpregSelf'),
				);
			} else if (PC.balls > 0 && PC.energy > 20) {
				if (PC.vagina >= 0) {
					text.push(
						`你有一个${PC.vagina > 0 ? "n empty" : " tingling feeling in your"}阴道，一副功能正常的睾丸，还有对滚烫内射的强烈渴望。还有谁比你更适合给自己呢？`,
						App.UI.DOM.passageLink(`多拿一支注射器`, 'MpregSelf'),
					);
				} else if (PC.anus > 0) {
					text.push(
						`你有一个空着的肛门，一副功能正常的睾丸，还有对滚烫内射的强烈渴望。还有谁比你更适合给自己呢？`,
						App.UI.DOM.passageLink(`多拿一支注射器`, 'MpregSelf'),
					);
				}
			}
			*/

			App.Events.addNode(impregnateSelfDiv, text);

			return impregnateSelfDiv;
		}

		/**
		 * @returns {HTMLDivElement} a div that allows the player to direct where their cervix implant is directing filler to. In the future, will also be used in conjunction with a clinic upgrade to readily fill implants using the system.
		 */
		function adjustCervixImplant() {
			const text = [];
			const links = [];
			const hasFillableBellyImplant = PC.bellyImplant >= 0;
			const hasFillableBoobsImplant = PC.boobsImplant > 0 && ["fillable", "高级可填充", "超可填充"].includes(PC.boobsImplantType);
			const hasFillableButtImplant = PC.buttImplant > 0 && ["fillable", "高级可填充", "超可填充"].includes(PC.buttImplantType) && PC.cervixImplant === 0; // Forced impossible due to butt implants not being compatible.

			text.push(`你安装了一个宫颈微型泵，并拥有可在植入物之间输送其填充物的血管系统。`);
			if (PC.cervixImplantTarget !== "none") {
				text.push(`当前正在注入新鲜填充物`);
				if (PC.cervixImplantTarget === "all") {
					text.push(`贯穿你的全身。`);
				} else if (PC.cervixImplantTarget === "TnA") {
					text.push(`到你的胸部和臀部。`);
				} else if (PC.cervixImplantTarget === "mombod") {
					text.push(`在你的腹部与乳房之间，以模拟怀孕时的增长。`);
				} else if (PC.cervixImplantTarget === "bottomHeavy") {
					text.push(`主要输送到你的臀部，同时在腹部积聚一部分。`);
				} else if (PC.cervixImplantTarget === "boobsImplant") {
					text.push(`直奔你的胸部。`);
				} else if (PC.cervixImplantTarget === "buttImplant") {
					text.push(`直接送到你的屁股上。`);
				} else if (PC.cervixImplantTarget === "bellyImplant") {
					text.push(`直接进入你的肚子。`);
				}
			} else {
				text.push(`它目前并未为任何植入物制造新的填充物。`);
			}

			const implantTarget = "你当前的设置";
			if (PC.cervixImplantTarget === "none") {
				links.push(App.UI.DOM.disabledLink(`Offline`, [
					`${implantTarget}`,
				]));
			} else {
				links.push(App.UI.DOM.link(`离线`, () => {
					PC.cervixImplantTarget = "none";
					App.UI.DOM.replace(inflateImplantsDiv, adjustCervixImplant);
				}));
			}
			if (!hasFillableBellyImplant && !hasFillableBoobsImplant && !hasFillableButtImplant) {
				links.push(App.UI.DOM.disabledLink(`Online`, [
					`你实际上没有任何可填充的植入物需要填充。`,
				]));
			} else {
				if (hasFillableBellyImplant) {
					if (PC.cervixImplantTarget === "bellyImplant") {
						links.push(App.UI.DOM.disabledLink(`Belly`, [
							`${implantTarget}`,
						]));
					} else {
						links.push(App.UI.DOM.link(`腹部`, () => {
							PC.cervixImplantTarget = "bellyImplant";
							App.UI.DOM.replace(inflateImplantsDiv, adjustCervixImplant);
						}));
					}
				}
				if (hasFillableBoobsImplant) {
					if (PC.cervixImplantTarget === "boobsImplant") {
						links.push(App.UI.DOM.disabledLink(`Breasts`, [
							`${implantTarget}`,
						]));
					} else {
						links.push(App.UI.DOM.link(`乳房`, () => {
							PC.cervixImplantTarget = "boobsImplant";
							App.UI.DOM.replace(inflateImplantsDiv, adjustCervixImplant);
						}));
					}
				}
				if (hasFillableButtImplant) {
					if (PC.cervixImplantTarget === "buttImplant") {
						links.push(App.UI.DOM.disabledLink(`Butt`, [
							`${implantTarget}`,
						]));
					} else {
						links.push(App.UI.DOM.link(`臀部`, () => {
							PC.cervixImplantTarget = "buttImplant";
							App.UI.DOM.replace(inflateImplantsDiv, adjustCervixImplant);
						}));
					}
				}
				if (hasFillableBoobsImplant && hasFillableButtImplant) {
					if (PC.cervixImplantTarget === "TnA") {
						links.push(App.UI.DOM.disabledLink(`胸部与臀部`, [
							`${implantTarget}`,
						]));
					} else {
						links.push(App.UI.DOM.link(`胸部与臀部`, () => {
							PC.cervixImplantTarget = "TnA";
							App.UI.DOM.replace(inflateImplantsDiv, adjustCervixImplant);
						}));
					}
				}
				if (hasFillableBellyImplant && hasFillableBoobsImplant) {
					if (PC.cervixImplantTarget === "mombod") {
						links.push(App.UI.DOM.disabledLink(`腹部与乳房`, [
							`${implantTarget}`,
						]));
					} else {
						links.push(App.UI.DOM.link(`腹部与乳房`, () => {
							PC.cervixImplantTarget = "mombod";
							App.UI.DOM.replace(inflateImplantsDiv, adjustCervixImplant);
						}));
					}
				}
				if (hasFillableButtImplant && hasFillableBellyImplant) {
					if (PC.cervixImplantTarget === "bottomHeavy") {
						links.push(App.UI.DOM.disabledLink(`臀部与腹部`, [
							`${implantTarget}`,
						]));
					} else {
						links.push(App.UI.DOM.link(`臀部与腹部`, () => {
							PC.cervixImplantTarget = "bottomHeavy";
							App.UI.DOM.replace(inflateImplantsDiv, adjustCervixImplant);
						}));
					}
				}
				if (hasFillableBellyImplant && hasFillableBoobsImplant && hasFillableButtImplant) {
					if (PC.cervixImplantTarget === "all") {
						links.push(App.UI.DOM.disabledLink(`Everything`, [
							`${implantTarget}`,
						]));
					} else {
						links.push(App.UI.DOM.link(`全部`, () => {
							PC.cervixImplantTarget = "all";
							App.UI.DOM.replace(inflateImplantsDiv, adjustCervixImplant);
						}));
					}
				}
			}

			text.push(App.UI.DOM.generateLinksStrip(links));

			App.Events.addNode(inflateImplantsDiv, text);

			return inflateImplantsDiv;
		}

		return pervertDiv;
	}

	/**
	 * @returns {HTMLDivElement} a div letting the player cancel their wedding and change how often they watch FCTV
	 */
	function socials() {
		const weddingDiv = document.createElement("div");
		const FCTVDiv = document.createElement("div");
		let text = [];

		if (V.weddingPlanned) {
			text.push(wedding());
		}

		if (V.FCTV.receiver > 0) {
			text.push(FCTV());
		}

		App.Events.addNode(socialDiv, text);

		/**
		 * @returns {HTMLDivElement} a div letting the player cancel their wedding
		 */
		function wedding() {
			const text = [];

			App.UI.DOM.appendNewElement("h2", weddingDiv, `婚礼`);

			text.push(`你计划这个周末举行婚礼; you are`);

			if (V.weddingPlanned === 1) {
				text.push(`marrying`);
			} else if (V.weddingPlanned === 2) {
				text.push(`sharing`);
			} else if (V.weddingPlanned === 3) {
				text.push(`怀孕`);
			} else {
				throw new Error(`在 managePersonalAffairs() 中，V.weddingPlanned 的值 '${V.weddingPlanned}' 无效`);
			}

			text.push(
				marryingList(),
				App.UI.DOM.link(`取消`, () => {
					V.weddingPlanned = 0;
					V.marrying = [];

					App.UI.DOM.replace(appearanceDiv, appearance);
				})
			);

			App.Events.addNode(weddingDiv, text);

			return weddingDiv;

			/**
			 * @returns {HTMLSpanElement} a span listing all the slaves the player is marrying this week
			 */
			function marryingList() {
				const listSpan = document.createElement("span");

				listSpan.append(
					App.UI.DOM.toSentence(V.marrying.map(id => App.UI.DOM.passageLink(SlaveFullName(getSlave(id)), "Slave Interact"))),
					`.`,
				);

				return listSpan;
			}
		}

		/**
		 * @returns {HTMLDivElement} a div letting the player select how often they want to see FCTV
		 */
		function FCTV() {
			const text = [];
			const links = [];

			App.UI.DOM.appendNewElement("h2", FCTVDiv, `FCTV`);

			if (V.FCTV.pcViewership.frequency === 1) {
				text.push(`你确保每周至少收看一次FCTV。`);
			} else if (V.FCTV.pcViewership.frequency === 2) {
				text.push(`你确保每两周至少收看一次FCTV。`);
			} else if (V.FCTV.pcViewership.frequency === 4) {
				text.push(`你确保每月至少收看一次FCTV。`);
			} else {
				text.push(`你没有观看 FCTV。`);
			}

			if (V.FCTV.pcViewership.frequency === 1) {
				links.push(App.UI.DOM.disabledLink(`每周观看`, [
					`你已经每周都在观看了。`,
				]));
			} else {
				links.push(App.UI.DOM.link(`每周观看`, () => {
					V.FCTV.pcViewership.frequency = 1;
					App.UI.DOM.replace(FCTVDiv, FCTV);
				}));
			}
			if (V.FCTV.pcViewership.frequency === 2) {
				links.push(App.UI.DOM.disabledLink(`每两周观看`, [
					`你已经每隔一周观看一次了。`,
				]));
			} else {
				links.push(App.UI.DOM.link(`每两周观看`, () => {
					V.FCTV.pcViewership.frequency = 2;
					App.UI.DOM.replace(FCTVDiv, FCTV);
				}));
			}
			if (V.FCTV.pcViewership.frequency === 4) {
				links.push(App.UI.DOM.disabledLink(`每月观看一次`, [
					`你已经每月观看一次了。`,
				]));
			} else {
				links.push(App.UI.DOM.link(`每月观看一次`, () => {
					V.FCTV.pcViewership.frequency = 4;
					App.UI.DOM.replace(FCTVDiv, FCTV);
				}));
			}
			if (V.FCTV.pcViewership.frequency === -1) {
				links.push(App.UI.DOM.disabledLink(`忽略它`, [
					`你已经不再观看了。`,
				]));
			} else {
				links.push(App.UI.DOM.link(`忽略它`, () => {
					V.FCTV.pcViewership.frequency = -1;
					App.UI.DOM.replace(FCTVDiv, FCTV);
				}));
			}

			if (V.saveImported > 0 && !V.FCTV.remote) {
				text.push(
					`你知道电视应该配个遥控器。`,
					App.UI.DOM.link(`自己买一个`, () => {
						V.FCTV.remote = 1;

						cashX(forceNeg(100 * V.upgradeMultiplierTrade), "capEx");
						App.UI.DOM.replace(FCTVDiv, FCTV);
					})
				);
			}

			text.push(App.UI.DOM.generateLinksStrip(links));

			App.Events.addNode(FCTVDiv, text);

			return FCTVDiv;
		}

		return socialDiv;
	}

	/**
	 * @returns {HTMLDivElement} a div listing the current skill levels of the player
	 */
	function skills() {
		App.UI.DOM.appendNewElement("h2", skillsDiv, `个人技能`);

		skillsDiv.append(`你思考着哪些技能可能对管理你的生态建筑有用。`);

		App.UI.DOM.appendNewElement("div", skillsDiv, `贸易：${getPlayerTradingSkill()}`);
		App.UI.DOM.appendNewElement("div", skillsDiv, `战争：${getPlayerWarfareSkill()}`);
		App.UI.DOM.appendNewElement("div", skillsDiv, `奴役：${getPlayerSlavingSkill()}`);
		App.UI.DOM.appendNewElement("div", skillsDiv, `工程：${getPlayerEngineeringSkill()}`);
		App.UI.DOM.appendNewElement("div", skillsDiv, `医学：${getPlayerMedicineSkill()}`);
		App.UI.DOM.appendNewElement("div", skillsDiv, `黑客技术：${getPlayerHackingSkill()}`);

		return skillsDiv;

		/**
		 * @returns {string}
		 */
		function getPlayerTradingSkill() {
			if (PC.skill.trading >= 100) {
				return `你是经济学和贸易方面的大师。`;
			} else if (PC.skill.trading >= 80) {
				return `你是经济学和贸易方面的专家。`;
			} else if (PC.skill.trading >= 60) {
				return `你精通经济学和贸易。`;
			} else if (PC.skill.trading >= 40) {
				return `你对经济学和贸易略知一二。`;
			} else if (PC.skill.trading >= 20) {
				return `你是经济学的初学者。`;
			} else if (PC.skill.trading >= 0) {
				return `你只懂贸易的基础知识。`;
			} else if (PC.skill.trading >= -20) {
				return `你懂得一点讨价还价。`;
			} else if (PC.skill.trading >= -40) {
				return `你懂得货比三家。`;
			} else if (PC.skill.trading >= -60) {
				return `你知道不该按标价付钱。`;
			} else if (PC.skill.trading >= -80) {
				return `人们总是给你打折，但你从来都省不下钱。`;
			} else {
				return `他们说这是熊市，那熊在哪儿呢？`;
			}
		}

		/**
		 * @returns {string}
		 */
		function getPlayerWarfareSkill() {
			if (PC.skill.warfare >= 100) {
				return `你是战争的大师。`;
			} else if (PC.skill.warfare >= 80) {
				return `你是战术与战略方面的专家。`;
			} else if (PC.skill.warfare >= 60) {
				return `你擅长战斗。`;
			} else if (PC.skill.warfare >= 40) {
				return `你对战斗略知一二。`;
			} else if (PC.skill.warfare >= 20) {
				return `你在战术与战略方面还是个新手。`;
			} else if (PC.skill.warfare >= 0) {
				return `你只懂战斗的基础知识。`;
			} else if (PC.skill.warfare >= -20) {
				return `你知道怎么握枪。`;
			} else if (PC.skill.warfare >= -40) {
				return `你知道怎么用刀刺人。`;
			} else if (PC.skill.warfare >= -60) {
				return `直接攻击要害？`;
			} else if (PC.skill.warfare >= -80) {
				return `踢他们裆部就行，对吧？`;
			} else {
				return `像你这样的人在战争中通常最先被强奸。`;
			}
		}

		/**
		 * @returns {string}
		 */
		function getPlayerSlavingSkill() {
			if (PC.skill.slaving >= 100) {
				return `你是个精通奴隶买卖的大师。`;
			} else if (PC.skill.slaving >= 80) {
				return `你是个擅长奴役的专家。`;
			} else if (PC.skill.slaving >= 60) {
				return `你擅长奴役。`;
			} else if (PC.skill.slaving >= 40) {
				return `你对获取奴隶有些了解。`;
			} else if (PC.skill.slaving >= 20) {
				return `你是奴役的初学者。`;
			} else if (PC.skill.slaving >= 0) {
				return `你只懂奴役他人的基础知识。`;
			} else if (PC.skill.slaving >= -20) {
				return `你知道如何避免沦为奴隶。`;
			} else if (PC.skill.slaving >= -40) {
				return `你知道签合同前要先阅读。`;
			} else if (PC.skill.slaving >= -60) {
				return `你知道要小心。`;
			} else if (PC.skill.slaving >= -80) {
				return `你懂得不该信任任何人。`;
			} else {
				return `奴役你将易如反掌。`;
			}
		}

		/**
		 * @returns {string}
		 */
		function getPlayerEngineeringSkill() {
			if (PC.skill.engineering >= 100) {
				return `你是个精通工程的大师。`;
			} else if (PC.skill.engineering >= 80) {
				return `你是一名工程专家。`;
			} else if (PC.skill.engineering >= 60) {
				return `你在工程方面技艺高超。`;
			} else if (PC.skill.engineering >= 40) {
				return `你对工程学有些了解。`;
			} else if (PC.skill.engineering >= 20) {
				return `你是一名工程新手。`;
			} else if (PC.skill.engineering >= 0) {
				return `你只懂工程学的基础知识。`;
			} else if (PC.skill.engineering >= -20) {
				return `你能搭一座不会塌的姜饼屋。`;
			} else if (PC.skill.engineering >= -40) {
				return `你会打紧结，这算吗？`;
			} else if (PC.skill.engineering >= -60) {
				return `Glue is your friend; lots of it.`;
			} else if (PC.skill.engineering >= -80) {
				return `你明智到根本不会尝试建造东西。`;
			} else {
				return `You can cook; 这有点像在建造什么东西，对吧？`;
			}
		}

		/**
		 * @returns {string}
		 */
		function getPlayerMedicineSkill() {
			if (PC.skill.medicine >= 100) {
				return `你是一名外科手术大师。`;
			} else if (PC.skill.medicine >= 80) {
				return `你是医学和外科专家。`;
			} else if (PC.skill.medicine >= 60) {
				return `你在外科手术方面技艺高超。`;
			} else if (PC.skill.medicine >= 40) {
				return `你对医学有些了解。`;
			} else if (PC.skill.medicine >= 20) {
				return `你是一名医学新手。`;
			} else if (PC.skill.medicine >= 0) {
				return `你知道处理伤势的基础知识。`;
			} else if (PC.skill.medicine >= -20) {
				return `你能防止伤口感染。`;
			} else if (PC.skill.medicine >= -40) {
				return `纱布是你的好帮手，多缠几圈就行。`;
			} else if (PC.skill.medicine >= -60) {
				return `你知道怎么贴创可贴。`;
			} else if (PC.skill.medicine >= -80) {
				return `万灵药真是神奇。可为什么商店里不卖呢？`;
			} else {
				return `酒精能止痛，对吧？`;
			}
		}

		/**
		 * @returns {string}
		 */
		function getPlayerHackingSkill() {
			if (PC.skill.hacking >= 100) {
				return `你是一名黑客大师。`;
			} else if (PC.skill.hacking >= 80) {
				return `你是一名黑客专家。`;
			} else if (PC.skill.hacking >= 60) {
				return `你擅长黑客技术。`;
			} else if (PC.skill.hacking >= 40) {
				return `你对黑客技术有所了解。`;
			} else if (PC.skill.hacking >= 20) {
				return `你是黑客技术的初学者。`;
			} else if (PC.skill.hacking >= 0) {
				return `你只懂黑客技术的基础知识。`;
			} else if (PC.skill.hacking >= -20) {
				return `你知道怎么用鼠标点击。`;
			} else if (PC.skill.hacking >= -40) {
				return `按下Enter会做些什么？`;
			} else if (PC.skill.hacking >= -60) {
				return `“任意键”在哪里？`;
			} else if (PC.skill.hacking >= -80) {
				return `你会按电源键，干得不错。`;
			} else {
				return `这个叫黑盒子的东西真神奇。`;
			}
		}
	}
};
