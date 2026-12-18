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
				App.UI.DOM.passageLink("Cheat Edit Player", "Cheat Edit Actor", () => {
					App.Verify.playerState(V.PC, "PC");
					V.temp.cheatActor = clone(V.PC);
				}),
				"cheat-menu"
			);
		}
	}

	App.UI.DOM.appendNewElement("h1", frag, `Personal Affairs`);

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
		App.UI.DOM.appendNewElement("h3", frag, `Recent Sex Acts`);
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

		App.UI.DOM.appendNewElement("h2", appearanceDiv, `Appearance`);

		text.push(`你从繁忙的日常生活中暂停片刻`);
		if (onBedRest(PC)) {
			if (canMove(PC)) {
				text.push(`起身稍微活动一下腿脚，同时考虑着`);
			} else {
				text.push(`撑起身体坐直，思考`);
			}
		} else {
			text.push(`to return to ${V.masterSuite ? V.masterSuiteName : `your room`} to consider`);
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
			App.UI.DOM.appendNewElement('h4', aiDiv, 'AI Prompt Customization');

			const promptDiv = App.UI.DOM.makeElement('div');
			if (V.debugMode === 1 || PC.custom.aiPrompts) {
				promptDiv.append(pcGenAIPrompt());
			} else {
				promptDiv.append(App.UI.DOM.link("Show AI Prompts", () => {
					$(promptDiv).empty().append(pcGenAIPrompt());
				}));
			}
			aiDiv.append(promptDiv);

			const customDiv = App.UI.DOM.makeElement('div');
			if (PC.custom.aiPrompts) {
				let pEl = document.createElement('p');
				pEl.append('Add positive prompts: ');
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
				nEl.append('Add negative prompts: ');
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

				customDiv.append(App.UI.DOM.link("Disable Prompt Customization", () => {
					delete PC.custom.aiPrompts;
					App.UI.reload();
				}));
			} else {
				customDiv.append(App.UI.DOM.link("Customize AI Prompts", () => {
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
			el.appendChild(document.createElement('h5')).textContent = 'Positive prompt';
			el.appendChild(document.createElement('kbd')).textContent = prompt.positive();
			el.appendChild(document.createElement('h5')).textContent = 'Negative prompt';
			el.appendChild(document.createElement('kbd')).textContent = prompt.negative();
			el.appendChild(document.createElement('h5')).textContent = 'Face prompt';
			el.appendChild(document.createElement('kbd')).textContent = prompt.face();
			return el;
		}

		/**
		 * @returns {HTMLDivElement} a constructed div with links to consult a doctor
		 */
		function doctor() {
			const text = [];

			if (V.doctor.state > 0) {
				text.push(App.UI.DOM.passageLink(`Consult your doctor`, "Doctor Consultation", () => {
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
			salonDiv.append(App.UI.DOM.passageLink(`Change your appearance`, "Personal Appearance",));
			return salonDiv;
		}

		/**
		 * @returns {HTMLDivElement} a constructed div with links to change the player's outfit
		 */
		function wardrobe() {
			wardrobeDiv.append(App.UI.DOM.passageLink(`Change your outfit`, "Personal Wardrobe",));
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

		App.UI.DOM.appendNewElement("h2", reputationDiv, `Reputation`);
		App.UI.DOM.appendNewElement("h3", reputationDiv, `Name`);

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
			links.push(App.UI.DOM.passageLink(`Inspect pregnancy`, 'Analyze PC Pregnancy'));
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
					`Custom title: `,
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
				.addValue("He/Him", App.Data.Pronouns.Kind.male)
				.addValue("它", App.Data.Pronouns.Kind.neutral);
			//	.addValue("They/Them", App.Data.Pronouns.Kind.epicene) - TODO: epicene pronouns have verb tense problems ("they is...")
			//	.addValue("Custom", App.Data.Pronouns.Kind.custom) - TODO: custom pronoun mechanism is incomplete/broken right now
			pronounsDiv.append("你偏好的代词是 ", App.UI.DOM.linkReplace(`${he}/${him}.`, options.render()));
			return pronounsDiv;
		}

		/**
		 * Allows the player to rename themselves
		 * @returns {HTMLDivElement}
		 */
		function renamePlayer() {
			newNameDiv.append(
				`New name: `,
				App.UI.DOM.makeTextBox(PC.slaveName, (name) => {
					V.PC.slaveName = name;
					repX(-500, "event");

					App.UI.DOM.replace(reputationDiv, reputation);
				}),
			);

			renamePlayerDiv.append(App.UI.DOM.linkReplace(`Rename yourself`, newNameDiv));
			App.UI.DOM.appendNewElement("span", renamePlayerDiv, ` 会消耗你一些声望`, ['note']);

			return renamePlayerDiv;
		}

		/**
		 * Let the player know if there are rumors going around about them
		 * @returns {HTMLDivElement}
		 */
		function rumors() {
			App.UI.DOM.appendNewElement("h3", rumorsDiv, `Rumors`);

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
			App.UI.DOM.appendNewElement("h3", familyDiv, `Family`);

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
			const abortLink = App.UI.DOM.link(`Abort the child`, () => {
				TerminatePregnancy(V.PC);

				// App.UI.DOM.linkReplace does not support handlers afaik
				App.UI.DOM.replace(miniSceneSpan, `你拿起一支装满堕胎药的注射器，让自己舒服地躺好。将药液透过腹部注入子宫后，你闭上眼睛等待即将发生的事。一旦感觉结束，你清理干净自己，继续上路，不再有孩子。`);
				App.UI.DOM.replace(appearanceDiv, appearance);
				App.UI.DOM.replace(drugsDiv, drugs);
			});

			App.UI.DOM.appendNewElement("h2", pregnancyDiv, `Contraceptives and Fertility`);

			if (PC.labor === 1) {
				text.push(`你开始感到宫缩；你很快就要分娩了。`);
			} else if (PC.preg >= 39) {
				text.push(`你的预产期临近了，但你的 ${PC.pregType > 1 ? `children don't` : `child doesn't`} 似乎还不太想出来呢。`);

				text.push(miniSceneSpan, App.UI.DOM.link(`Induce childbirth`, () => {
					V.PC.labor = 1;
					App.UI.DOM.replace(pregnancyDiv, pregnancy);
				}));
			} else if (PC.preg >= 8) {
				text.push(`你目前是 ${num(PC.preg)} ${PC.preg > 1 ? `weeks` : `week`} pregnant${V.PC.pregSource !== SID.PC && V.PC.pregSource !== SID.ELITE ? ", 对一位生态建筑所有者来说相当不体面的事" : ""}.`);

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
				miniSceneSpan.append(`你的月经推迟了，所以你做的第一件事就是检测自己是否可能怀孕。验孕结果确认`, App.UI.DOM.makeElement("span", `you are pregnant. `, ['pregnant']));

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
						transplantText: `移出 #transplantable 个你的胎儿`,
					});
				} else {
					transplantAndTerminateButtons(V.PC, div, {
						terminateAllText: "服用一些紧急避孕药",
						terminateText: `终止 #terminatable 个你的胎儿`,
						transplantAllText: "把这事推给别人",
						transplantText: `移出 #transplantable 个你的胎儿`,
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
			const babies = count => count === 1 ? `${count} baby` : `${count} babies`;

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
							innerSpan.append(`, as well as ${numberWithPlural(unownedSlaves, 'slave')} you don't currently own`);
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
				[SID.CITIZEN, `citizens of ${arcology.name}`],
				[SID.FORMERMASTER, `your former master`],
				[SID.ARCOWNER, `another arcology owner`],
				[SID.ELITE, `members of the Societal Elite`],
				[SID.ANIMAL, `your animals`],
				[SID.FUTA, `members of the Futanari Sisters`],
				[SID.RAPIST, `rapists`],
			]);

			for (const [ID, name] of partners) {
				if (V.PC.partners.has(ID)) {
					other.push(name);
				}
			}

			const link = App.UI.DOM.link(`${num(slaves.length)} of your slaves`, () => {
				const innerDiv = document.createElement("div");

				innerDiv.append(
					`You have slept with ${other.length > 0 ? `${toSentence(other)}，以及 `: ``}`,
					ownedSlavesSpan
				);

				App.UI.DOM.replace(partnersDiv, innerDiv);
			});

			if (slaves.length > 0) {
				text.push(
					`You've had sex with`,
					link,
					`so far.`,
				);
			} else if (other.length > 0) {
				text.push(`你还没有和任何奴隶发生过性关系。`);
			} else {
				text.push(`你还没有和任何人发生过性关系。`);
			}

			if (other.length > 0) {
				text.push(`你有 ${slaves.length > 0 ? `also` : ``} had sex with ${toSentence(other)}${slaves.length > 0 ? `` : `, though`}.`);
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
				fathered = ` and fathered ${num(PC.counter.slavesFathered)} new ${PC.counter.slavesFathered > 1 ? `slaves` : `slave`}`;
			}

			if (PC.dick > 0) {
				text.push(`You've knocked up ${num(PC.counter.slavesKnockedUp)} fertile slave ${PC.counter.slavesKnockedUp > 1 ? `girls` : `girl`}${fathered} 迄今为止作为生态建筑所有者。`);
			} else {
				text.push(`在你变性之前，你曾让 ${num(PC.counter.slavesKnockedUp)} fertile slave ${PC.counter.slavesKnockedUp > 1 ? `girls` : `girl`}${fathered}.`);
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
				text.push(`You've fathered ${num(PC.counter.slavesFathered)} new ${PC.counter.slavesFathered > 1 ? `slaves` : `slave`} 迄今为止作为生态建筑所有者。`);
			} else {
				text.push(`Before your sex change, you fathered ${num(PC.counter.slavesFathered)} new ${PC.counter.slavesFathered > 1 ? `slaves` : `slave`}.`);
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
						App.UI.DOM.link(`List your womb as available`, () => {
							V.playerBred = 1;
							App.UI.DOM.replace(breedingDiv, breeding);
						}),
						App.UI.DOM.link(`Sign up for artificial insemination`, () => {
							V.playerBred = 2;
							App.UI.DOM.replace(breedingDiv, breeding);
						})
					]),
				);
			} else {
				text.push(`你的子宫专用于孕育社会精英的子嗣。`);

				if (PC.counter.birthElite > 0) {
					text.push(App.UI.DOM.link(`List your womb as unavailable`, () => {
						V.playerBred = 0;

						App.UI.DOM.replace(breedingDiv, breeding);
					}));
				} else {
					text.push(App.UI.DOM.disabledLink(`List your womb as unavailable`, [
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
		App.UI.DOM.appendNewElement("h2", dietDiv, `Diet`);

		const text = [];
		const links = [];

		if (!canEatFood(PC)) {
			text.push(`你的身体依赖奴隶食物提供营养，因为你的消化道已经萎缩。`);
		}

		if (PC.diet === "healthy") {
			text.push(`You are eating healthy.`);
		} else if (PC.diet === "restricted") {
			text.push(`你正在减少进食以减轻体重。`);
		} else if (PC.diet === "fattening") {
			text.push(`你正在增加进食量以增加体重。`);
		} else if (PC.diet === "muscle building" || PC.diet === "slimming") {
			text.push(`你正在吃高能量食物，并花费 ${PC.muscles > 0 ? "extra " : ""}time in the gym.`);
		} else if (PC.diet === "exotic") {
			text.push(`你正在食用异域食物以提升你在床上的精力。`);
		} else if (PC.diet === "medicinal") {
			text.push(`You are eating medicinal foods to ${PC.health.condition < 90 ? "better" : "solidify"} your health.`);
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
			text.push(`You are on a special diet to wean you of your slave food dependency. You must stick with it until completion for it to have any lasting effect; 中途放弃意味着你得从头再来。`);
		}

		// I hate everything about what comes after this line.
		const onDiet = "You are on this diet";
		if (PC.diet === "healthy") {
			links.push(App.UI.DOM.disabledLink(`Healthy`, [
				`${onDiet}`,
			]));
		} else {
			links.push(App.UI.DOM.link(`Healthy`, () => {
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
				links.push(App.UI.DOM.link(`Cleanse`, () => {
					PC.diet = "cleansing";
					App.UI.DOM.replace(dietDiv, diet);
				}));
			} else {
				links.push(App.UI.DOM.disabledLink(`Cleanse`, [
					`You are already healthy`,
				]));
			}
		}
		if (PC.diet === "restricted") {
			links.push(App.UI.DOM.disabledLink(`Lose weight`, [
				`${onDiet}`,
			]));
		} else if (PC.weight >= -95) {
			links.push(App.UI.DOM.link(`Lose weight`, () => {
				PC.diet = "restricted";
				App.UI.DOM.replace(dietDiv, diet);
			}));
		} else {
			links.push(App.UI.DOM.disabledLink(`Lose weight`, [
				`You have nothing left to lose`,
			]));
		}
		if (!canEatFood(PC) && V.feeder === 1) {
			if (PC.diet === "corrective") {
				links.push(App.UI.DOM.disabledLink(`Correct weight`, [
					`${onDiet}`,
				]));
			} else if (PC.weight > 10 || PC.weight < -10) {
				links.push(App.UI.DOM.link(`Correct weight`, () => {
					PC.diet = "corrective";
					App.UI.DOM.replace(dietDiv, diet);
				}));
			} else {
				links.push(App.UI.DOM.disabledLink(`Correct weight`, [
					`You are already a healthy weight`,
				]));
			}
		}
		if (PC.diet === "fattening") {
			links.push(App.UI.DOM.disabledLink(`Gain weight`, [
				`${onDiet}`,
			]));
		} else if (PC.weight <= 195) {
			links.push(App.UI.DOM.link(`Gain weight`, () => {
				PC.diet = "fattening";
				App.UI.DOM.replace(dietDiv, diet);
			}));
		} else {
			links.push(App.UI.DOM.disabledLink(`Gain weight`, [
				`You can't risk getting any fatter`,
			]));
		}
		if (PC.diet === "muscle building") {
			links.push(App.UI.DOM.disabledLink(`Build muscle`, [
				`${onDiet}`,
			]));
		} else if (PC.muscles < 100 && !isAmputee(PC) && !onBedRest(PC)) {
			links.push(App.UI.DOM.link(`Build muscle`, () => {
				PC.diet = "muscle building";
				App.UI.DOM.replace(dietDiv, diet);
			}));
		} else if (isAmputee(PC)) {
			links.push(App.UI.DOM.disabledLink(`Build muscle`, [
				`没有四肢你没法锻炼`,
			]));
		} else if (onBedRest(PC)) {
			links.push(App.UI.DOM.disabledLink(`Build muscle`, [
				`你现在的状况不适合锻炼`,
			]));
		} else {
			links.push(App.UI.DOM.disabledLink(`Build muscle`, [
				`You can't get any stronger`,
			]));
		}
		if (PC.diet === "slimming") {
			links.push(App.UI.DOM.disabledLink(`Slim down`, [
				`${onDiet}`,
			]));
		} else if (PC.muscles > 0 && canWalk(PC) && !onBedRest(PC)) {
			links.push(App.UI.DOM.link(`Slim down`, () => {
				PC.diet = "slimming";
				App.UI.DOM.replace(dietDiv, diet);
			}));
		} else if (onBedRest(PC)) {
			links.push(App.UI.DOM.disabledLink(`Build muscle`, [
				`你现在的身体状况不适合做有氧运动`,
			]));
		} else if (!canWalk(PC)) {
			links.push(App.UI.DOM.disabledLink(`Slim down`, [
				`你可以'如果可以，别专注于有氧运动't walk`,
			]));
		} else {
			links.push(App.UI.DOM.disabledLink(`Slim down`, [
				`你已经没有多余的肌肉可以流失了`,
			]));
		}
		if (!canEatFood(PC)) {
			if (PC.balls > 0 && V.cumProDiet === 1) {
				if (PC.diet === "cum production") {
					links.push(App.UI.DOM.disabledLink(`Cum production`, [
						`${onDiet}`,
					]));
				} else {
					links.push(App.UI.DOM.link(`Cum production`, () => {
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
						`You can't get pregnant`,
					]));
				} else {
					links.push(App.UI.DOM.link(`Fertility`, () => {
						PC.diet = "fertility";
						App.UI.DOM.replace(dietDiv, diet);
					}));
				}
			}
			if (V.feeder === 1) {
				if (PC.diet === "XX") {
					links.push(App.UI.DOM.disabledLink(`Estrogen enriched`, [
						`${onDiet}`,
					]));
				} else {
					links.push(App.UI.DOM.link(`Estrogen enriched`, () => {
						PC.diet = "XX";
						App.UI.DOM.replace(dietDiv, diet);
					}));
				}
				if (PC.diet === "XY") {
					links.push(App.UI.DOM.disabledLink(`Testosterone enriched`, [
						`${onDiet}`,
					]));
				} else {
					links.push(App.UI.DOM.link(`Testosterone enriched`, () => {
						PC.diet = "XY";
						App.UI.DOM.replace(dietDiv, diet);
					}));
				}
				if (V.dietXXY === 1 && PC.balls > 0 && (PC.ovaries === 1 || PC.mpreg === 1)) {
					if (PC.diet === "XXY") {
						links.push(App.UI.DOM.disabledLink(`Herm hormone blend`, [
							`${onDiet}`,
						]));
					} else {
						links.push(App.UI.DOM.link(`Herm hormone blend`, () => {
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
				links.push(App.UI.DOM.link(`Exotic`, () => {
					PC.diet = "exotic";
					App.UI.DOM.replace(dietDiv, diet);
				}));
			}
			if (PC.diet === "medicinal") {
				links.push(App.UI.DOM.disabledLink(`Medicinal`, [
					`${onDiet}`,
				]));
			} else {
				links.push(App.UI.DOM.link(`Medicinal`, () => {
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

		App.UI.DOM.appendNewElement("h2", drugsDiv, `Drugs`);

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
			App.UI.DOM.appendNewElement("h3", hormonesDiv, `Hormones`);
			if (PC.hormones !== 0) {
				const linkDiv = App.UI.DOM.makeElement("div", null, ['indent']);
				hormonesDiv.append(`You are currently taking ${PC.hormones === 1 ? "female" : "male"} 激素。`);
				if (V.consumerDrugs !== 1) {
					linkDiv.append(App.UI.DOM.link(`Stop filling your prescription`, () => {
						V.PC.hormones = 0;
						App.UI.DOM.replace(drugsDiv, drugs);
					}));
					App.UI.DOM.appendNewElement("div", linkDiv, `你需要去看医生才能开始新的处方。`, ["indent", "note"]);
				} else {
					linkDiv.append(App.UI.DOM.link(`Stop taking them`, () => {
						V.PC.hormones = 0;
						App.UI.DOM.replace(drugsDiv, drugs);
					}));
				}
				hormonesDiv.append(linkDiv);
			} else {
				const links = [];
				hormonesDiv.append(`你目前没有服用任何激素。 `);
				links.push(App.UI.DOM.link(`Male hormones`, () => {
					V.PC.hormones = -1;
					App.UI.DOM.replace(drugsDiv, drugs);
				}));
				links.push(App.UI.DOM.link(`Female hormones`, () => {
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
				playerDrugsDiv.append(`You are currently using ${PC.drugs}.`);
				playerDrugsDiv.append(App.UI.DOM.link(` Stop taking them`, () => {
					V.PC.drugs = "no drugs";
					App.UI.DOM.replace(drugsDiv, drugs);
				}));
				if ((V.consumerDrugs === 0 && Object.values(ConsumerDrug).includes(PC.drugs)) || ([ConsumerDrug.GROW_HIP, ConsumerDrug.DETOX].includes(PC.drugs))) {
					App.UI.DOM.appendNewElement("div", playerDrugsDiv, `你需要去看医生才能开始新的处方。`, ["indent", "note"]);
				}
			} else {
				playerDrugsDiv.append(`你没有使用任何药物。`);
			}

			App.UI.DOM.appendNewElement("h3", playerDrugsDiv, `Consumer-grade`);
			playerDrugsDiv.append(consumerDrugs());
			if (V.consumerDrugs === 0 && V.dispensary === 1 && PC.skill.medicine >= 100) {
				playerDrugsDiv.append(buyConsumerDrugs());
			}
			App.UI.DOM.appendNewElement("h3", playerDrugsDiv, `Slave-grade`);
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
							links.push(App.UI.DOM.disabledLink(`Breast enhancers`, [
								`Breasts are too big for the patches to work`,
							]));
						}
					}
					if (PC.drugs !== ConsumerDrug.REDUCE_BREAST) {
						if (App.Medicine.fleshSize(PC, 'boobs') > 100) {
							addApplyDrugLink(ConsumerDrug.REDUCE_BREAST);
						} else {
							links.push(App.UI.DOM.disabledLink(`Breast reducers`, [
								`Already flat enough`,
							]));
						}
					}
					if (PC.drugs !== ConsumerDrug.GROW_BUTT) {
						if (PC.butt < 20) {
							addApplyDrugLink(ConsumerDrug.GROW_BUTT);
						} else {
							links.push(App.UI.DOM.disabledLink(`Butt enhancers`, [
								`Butt is too large for the patches to work`,
							]));
						}
					}
					if (PC.drugs !== ConsumerDrug.REDUCE_BUTT) {
						if (PC.butt - PC.buttImplant > 0) {
							addApplyDrugLink(ConsumerDrug.REDUCE_BUTT);
						} else {
							links.push(App.UI.DOM.disabledLink(`Butt reducers`, [
								`No ass left to lose`,
							]));
						}
					}
					if (PC.drugs !== ConsumerDrug.GROW_LIP) {
						if (PC.lips < 100 || (PC.lips <= 85 && V.seeExtreme !== 1)) {
							addApplyDrugLink(ConsumerDrug.GROW_LIP);
						} else {
							links.push(App.UI.DOM.disabledLink(`Lip enhancers`, [
								`Lips cannot grow larger`,
							]));
						}
					}
					if (PC.drugs !== ConsumerDrug.REDUCE_LIP) {
						if (PC.lips - PC.lipsImplant > 0) {
							addApplyDrugLink(ConsumerDrug.REDUCE_LIP);
						} else {
							links.push(App.UI.DOM.disabledLink(`Lip reducers`, [
								`No lip left to give`,
							]));
						}
					}
					if (PC.drugs !== ConsumerDrug.GROW_PENIS) {
						if (PC.dick > 0 || PC.vagina >= 0) {
							if (PC.dick > 0) {
								if (PC.dick < 30) {
									addApplyDrugLink(ConsumerDrug.GROW_PENIS);
								} else {
									links.push(App.UI.DOM.disabledLink(`Penis enlargers`, [
										`Penis is too large for the patches to work`,
									]));
								}
							} else {
								if (PC.clit < 5) {
									addApplyDrugLink(ConsumerDrug.GROW_CLIT);
								} else {
									links.push(App.UI.DOM.disabledLink(`Clit enlargers`, [
										`Clit can't get any bigger`,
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
								links.push(App.UI.DOM.disabledLink(`Penis reducers`, [
									`Dick cannot possibly get smaller`,
								]));
							}
						} else if (PC.vagina >= 0) {
							if (PC.clit > 0) {
								addApplyDrugLink(ConsumerDrug.REDUCE_CLIT);
							} else {
								links.push(App.UI.DOM.disabledLink(`Clit reducers`, [
									`Clit cannot possibly get smaller`,
								]));
							}
						}
					}
					if (PC.drugs !== ConsumerDrug.GROW_TESTICLE) {
						if (PC.balls > 0 && PC.scrotum > 0) {
							if (PC.balls < 125) {
								addApplyDrugLink(ConsumerDrug.GROW_TESTICLE);
							} else {
								links.push(App.UI.DOM.disabledLink(`Testicle enlargers`, [
									`Balls are too large for the patches to work`,
								]));
							}
						}
					}
					if (PC.drugs !== ConsumerDrug.REDUCE_TESTICLE) {
						if (PC.balls > 0 && PC.scrotum > 0) {
							if (PC.balls > 1) {
								addApplyDrugLink(ConsumerDrug.REDUCE_TESTICLE);
							} else {
								links.push(App.UI.DOM.disabledLink(`Testicle reducers`, [
									`Balls cannot possibly get smaller`,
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
					App.UI.DOM.link(`Purchase a prescription drug license`, () => {
						V.consumerDrugs = 1;
						cashX(forceNeg(drugsCash), "capEx");

						App.UI.DOM.replace(drugsDiv, drugs);
					}),
				);
				App.UI.DOM.appendNewElement("span", buyDrugsDiv, ` Will cost you ${(cashFormat(drugsCash))}`, ['note']);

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
								`Cannot improve intelligence further this way`,
							]));
						}
					}
				}

				if (arcology.FSAssetExpansionistResearch === 1) {
					if (PC.drugs !== Drug.HYPERBREAST) {
						if (PC.boobs < 50000) {
							addApplyDrugLink(Drug.HYPERBREAST);
						} else {
							links.push(App.UI.DOM.disabledLink(`Hyper breast injections`, [
								`Breasts are too big for the drugs to work`,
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
					links.push(App.UI.DOM.disabledLink(`Breast injections`, [
						`Breasts are too big for the drugs to work`,
					]));
				}
				if (arcology.FSSlimnessEnthusiastResearch === 1) {
					if (PC.drugs !== Drug.REDISTBREAST) {
						if (App.Medicine.fleshSize(PC, 'boobs') > 100) {
							addApplyDrugLink(Drug.REDISTBREAST);
						} else {
							links.push(App.UI.DOM.disabledLink(`Breast redistributors`, [
								`Already flat enough`,
							]));
						}
					}
				}

				if (V.dispensary) {
					if (PC.drugs !== Drug.GROWNIPPLE) {
						if (["inverted", "partially inverted", "cute", "tiny", "puffy", "flat"].includes(PC.nipples)) {
							addApplyDrugLink(Drug.GROWNIPPLE);
						} else if (PC.nipples === "huge") {
							links.push(App.UI.DOM.disabledLink(`Nipple enhancers`, [
								`Nipples cannot get any larger`,
							]));
						} else {
							links.push(App.UI.DOM.disabledLink(`Nipple enhancers`, [
								`Will not affect your nipples`,
							]));
						}
					}
				}
				if (arcology.FSSlimnessEnthusiastResearch === 1) {
					if (PC.drugs !== Drug.ATROPHYNIPPLE) {
						if (PC.nipples === "huge" || PC.nipples === "puffy" || PC.nipples === "cute") {
							addApplyDrugLink(Drug.ATROPHYNIPPLE);
						} else {
							links.push(App.UI.DOM.disabledLink(`Nipple atrophiers`, [
								`Will not affect your nipples`,
							]));
						}
					}
				}

				if (arcology.FSAssetExpansionistResearch === 1) {
					if (PC.drugs !== Drug.HYPERBUTT) {
						if (PC.butt < 20) {
							addApplyDrugLink(Drug.HYPERBUTT);
						} else {
							links.push(App.UI.DOM.disabledLink(`Hyper butt injections`, [
								`Ass cannot grow larger`,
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
					links.push(App.UI.DOM.disabledLink(`Butt injections`, [
						`屁股太大，药物不起作用`,
					]));
				}
				if (arcology.FSSlimnessEnthusiastResearch === 1) {
					if (PC.drugs !== Drug.REDISTBUTT) {
						if (PC.butt - PC.buttImplant > 0) {
							addApplyDrugLink(Drug.REDISTBUTT);
						} else {
							links.push(App.UI.DOM.disabledLink(`Butt redistributors`, [
								`No ass left to lose`,
							]));
						}
					}
				}

				if (V.dispensary) {
					if (PC.drugs !== Drug.GROWLIP) {
						if (PC.lips <= 95 || (PC.lips <= 85 && V.seeExtreme !== 1)) {
							addApplyDrugLink(Drug.GROWLIP);
						} else {
							links.push(App.UI.DOM.disabledLink(`Lip injections`, [
								`Lips cannot grow larger`,
							]));
						}
					}
				}
				if (arcology.FSSlimnessEnthusiastResearch === 1) {
					if (PC.drugs !== Drug.ATROPHYLIP) {
						if (PC.lips - PC.lipsImplant > 0) {
							addApplyDrugLink(Drug.ATROPHYLIP);
						} else {
							links.push(App.UI.DOM.disabledLink(`Lip atrophiers`, [
								`No lip left to give`,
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
								links.push(App.UI.DOM.disabledLink(`Hyper penis enhancement`, [
									`Dick cannot grow larger`,
								]));
							}
						} /** else {
							if (PC.clit < 5) {
								links.push(App.UI.DOM.link(`Hyper clitoris enhancement`, () => {
									PC.drugs = "hyper penis enhancement";
									App.UI.DOM.replace(drugsDiv, drugs);
								}));
							} else {
								links.push(App.UI.DOM.disabledLink(`Hyper clitoris enhancement`, [
									`Clit cannot grow larger`,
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
						links.push(App.UI.DOM.disabledLink(`Penis enhancement`, [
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
						links.push(App.UI.DOM.disabledLink(`Clitoris enhancement`, [
							`Clit cannot grow larger`,
						]));
					}
				}
				if (arcology.FSSlimnessEnthusiastResearch === 1) {
					if (PC.drugs !== Drug.ATROPHYPENIS) {
						if (PC.dick > 1) {
							addApplyDrugLink(Drug.ATROPHYPENIS);
						} else {
							links.push(App.UI.DOM.disabledLink(`Penile atrophiers`, [
								`Dick cannot possibly get smaller`,
							]));
						}
					}
					if (PC.drugs !== "clitoris atrophiers") {
						if (PC.clit > 0) {
							addApplyDrugLink(Drug.ATROPHYCLIT);
						} else {
							links.push(App.UI.DOM.disabledLink(`Clitoral atrophiers`, [
								`Clit cannot possibly get smaller`,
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
							links.push(App.UI.DOM.disabledLink(`Growth stimulants`, [
								`Your body just cannot grow any more`,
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
							links.push(App.UI.DOM.disabledLink(`Anti-aging cream`, [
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

			App.UI.DOM.appendNewElement("h3", pregDrugsDiv, `Pregnancy Drugs`);
			pregDrugsDiv.append(`你目前正在服用分娩抑制剂以推迟分娩。`);
			text.push(
				App.UI.DOM.link(`Stop taking them`, () => {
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

			App.UI.DOM.appendNewElement("h3", aphrodisiacDiv, `Aphrodisiacs`);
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
						App.UI.DOM.link(`Stop taking them`, () => {
							PC.aphrodisiacs = 0;
							App.UI.DOM.replace(appearanceDiv, appearance);
							App.UI.DOM.replace(drugsDiv, drugs);
						})
					);
				} else {
					const addicted = ["Yeah right", "How about not?", "Maybe later...", "Tomorrow seems better...", "Yeah, no", "Not happening", "Would rather not", "Feels too good", "No stopping it"];
					text.push(
						App.UI.DOM.disabledLink(`Stop taking them`, [
							`${jsEither(addicted)}`,
						])
					);
				}
			} else if (PC.aphrodisiacs < 0) {
				text.push(`你目前正在使用抑欲剂来克制你的性欲。`);
				text.push(
					App.UI.DOM.link(`Stop taking them`, () => {
						PC.aphrodisiacs = 0;
						App.UI.DOM.replace(appearanceDiv, appearance);
						App.UI.DOM.replace(drugsDiv, drugs);
					})
				);
			} else if (PC.addict > 10) {
				text.push(`你目前被那个该死的婊子私人助理断了催情剂。`);
				text.push(
					App.UI.DOM.link(`Override your decision`, () => {
						PC.aphrodisiacs = 1;
						App.UI.DOM.replace(appearanceDiv, appearance);
						App.UI.DOM.replace(drugsDiv, drugs);
					})
				);
			} else {
				text.push(`你没有服用任何催情剂。`);
				if (PC.addict > 0) {
					text.push(
						App.UI.DOM.link(`But you could be...`, () => {
							PC.aphrodisiacs = 1;
							App.UI.DOM.replace(appearanceDiv, appearance);
							App.UI.DOM.replace(drugsDiv, drugs);
						})
					);
				} else {
					text.push(
						App.UI.DOM.link(`Start taking them`, () => {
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
		App.UI.DOM.appendNewElement("h2", lactationDiv, `Lactation`);

		const text = [];

		if (PC.lactation > 1) {
			text.push(`你的乳房因乳汁而胀满。`);

			if (PC.rules.lactation === "sell") {
				text.push(
					`你正与顶层公寓的挤奶女工们共度时光，并快速 ¤ from your efforts.`,
					App.UI.DOM.generateLinksStrip([
						App.UI.DOM.disabledLink(`Stop milking yourself`, [
							`你的乳房会不受控制地漏奶。`
						]),
						App.UI.DOM.link(`Stop using the milkers`, () => {
							V.PC.rules.lactation = "maintain";
							App.UI.DOM.replace(lactationDiv, lactation);
						}),
						App.UI.DOM.disabledLink(`Use the penthouse milkers`, [
							`你已经在出售你的母乳了。`
						])
					])
				);
			} else if (PC.rules.lactation === "maintain") {
				text.push(
					`你别无选择，只能定期排空自己。`,
					App.UI.DOM.generateLinksStrip([
						App.UI.DOM.disabledLink(`Stop milking yourself`, [
							`你的乳房会不受控制地漏奶。`
						]),
						App.UI.DOM.disabledLink(`Keep yourself milked`, [
							`你需要这样做才能保持舒适。`
						]),
						App.UI.DOM.link(`Use the penthouse milkers`, () => {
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
						App.UI.DOM.link(`Stop milking yourself`, () => {
							V.PC.rules.lactation = "none";
							App.UI.DOM.replace(lactationDiv, lactation);
						}),
						App.UI.DOM.link(`Stop using the milkers`, () => {
							V.PC.rules.lactation = "maintain";
							App.UI.DOM.replace(lactationDiv, lactation);
						}),
						App.UI.DOM.disabledLink(`Use the penthouse milkers`, [
							`你已经在出售你的母乳了。`
						])
					])
				);
			} else if (PC.rules.lactation === "maintain") {
				text.push(
					`你正花时间维持自己的泌乳。`,
					App.UI.DOM.generateLinksStrip([
						App.UI.DOM.link(`Stop milking yourself`, () => {
							V.PC.rules.lactation = "none";
							App.UI.DOM.replace(lactationDiv, lactation);
						}),
						App.UI.DOM.disabledLink(`Keep yourself milked`, [
							`你已经在维持泌乳了。`
						]),
						App.UI.DOM.link(`Use the penthouse milkers`, () => {
							V.PC.rules.lactation = "sell";
							App.UI.DOM.replace(lactationDiv, lactation);
						}),
					])
				);
			} else {
				text.push(
					`你目前顺其自然。`,
					App.UI.DOM.generateLinksStrip([
						App.UI.DOM.disabledLink(`Stop milking yourself`, [
							`你目前没有在挤自己的奶。`
						]),
						App.UI.DOM.link(`Keep yourself milked`, () => {
							V.PC.rules.lactation = "maintain";
							App.UI.DOM.replace(lactationDiv, lactation);
						}),
						App.UI.DOM.link(`Use the penthouse milkers`, () => {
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
					App.UI.DOM.link(`Lose interest.`, () => {
						V.PC.rules.lactation = "none";
						App.UI.DOM.replace(lactationDiv, lactation);
					})
				);
			} else {
				text.push(
					App.UI.DOM.link(`Sounds fun!`, () => {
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
	 * @returns {HTMLDivElement} a div with text related to `Elite Breeder Qualifications`
	 */
	function breederExam() {
		App.UI.DOM.appendNewElement("h2", breederExamDiv, `Elite Breeder Qualifications`);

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

		App.UI.DOM.appendNewElement("h2", pervertDiv, `Perversions`);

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
					links.push(App.UI.DOM.disabledLink(`Prefer anal sex`, ["You already perfer anal sex"]));
				} else {
					links.push(App.UI.DOM.link(`Prefer anal`, () => {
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
					links.push(App.UI.DOM.disabledLink(`Prefer vaginal sex`, ["You already perfer vaginal sex"]));
				} else {
					links.push(App.UI.DOM.link(`Prefer vaginal sex`, () => {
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
					links.push(App.UI.DOM.disabledLink(`Use either hole`, ["You already have no preference"]));
				} else {
					links.push(App.UI.DOM.link(`Use either hole`, () => {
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
					`"${properTitle()}," ${V.assistant.announcedName} chimes in, "I may have a solution to your sexual frustrations. I've located a toy shop that custom produces strap-ons, among other things, that I can connect with and control. Using its multiple settings, I'能够让你和你的伴侣都获得最大满足' 快感，远胜任何简单的蛋形振动器所能带来的。" 这个价格有点离谱，要 ${(cashFormat(8000))}, 但至少送货会很快。`,
					App.UI.DOM.link(`Order the customized smart strap-on`, () => {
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
				intro.textContent = "Required Bloating";
				intro.style.textDecoration = "underline";
				bloating.append(intro);

				bloating.append(": ");

				let requirement = document.createElement('span');
				requirement.style.fontWeight = "bold";
				requirement.id = "inflate";
				if (PC.inflation === 3) {
					requirement.textContent = `he is required to keep 2 gallons of ${PC.inflationType} in him at all times`;
				} else if (PC.inflation === 2) {
					requirement.textContent = `he is required to keep 4 liters of ${PC.inflationType} in him at all times`;
				} else if (PC.inflation === 1) {
					requirement.textContent = `he is required to keep 2 liters of ${PC.inflationType} in him at all times`;
				}
				bloating.append(requirement);
				bloating.append(". ");

				let link = App.UI.DOM.link(
					`Deflate`,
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
						`The tap connected to ${V.dairyName} has a variety of attachments, one of which being a very tantalizing dick-shaped nozzle. It looks like it would be a perfect fit for you, if you were curious, that is.`,
						App.UI.DOM.passageLink(`No one is looking...`, 'FSelf'),
					);
				} else {
					text.push(
						`The tap connected to ${V.dairyName} is calling to you. Begging to let it fill you with cum again. If you wanted to try and go bigger, that is.`,
						App.UI.DOM.passageLink(`Sounds fun!`, 'FSelf'),
					);
					if (canGetPregnant(V.PC)) {
						text.push(
							`|`,
							App.UI.DOM.link(`You only want to get pregnant`, () => {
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
						`The tap connected to ${V.dairyName} has a variety of attachments, one of which being a very tantalizing dick-shaped nozzle. It looks like it would be a perfect fit for you, if you were curious, that is.`,
						App.UI.DOM.passageLink(`No one is looking...`, 'FSelf'),
					);
				} else {
					text.push(
						`The tap connected to ${V.dairyName} is calling to you. Begging to let it fill you with cum again. If you wanted to try and go bigger, that is.`,
						App.UI.DOM.passageLink(`Sounds fun!`, 'FSelf');
						if (canGetPregnant(PC)) {
							App.UI.DOM.link(`You only want to get pregnant`, () => {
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
						App.UI.DOM.passageLink(`Impregnate yourself`, 'MpregSelf'),
					);
				} else {
					text.push(
						`You have an empty vagina, a working set of balls, and a strong craving for a hot creampie. Who better to give it to you than you?`,
						App.UI.DOM.passageLink(`Grab an extra syringe`, 'MpregSelf'),
					);
				}
			}
			/*
			if ((canImpreg(PC, PC) || canFemPreg(PC, PC)) && PC.counter.birthSelf > 0) {
				text.push(
					`Who better to impregnate you than you?`,
					App.UI.DOM.passageLink(`Impregnate yourself`, 'MpregSelf'),
				);
			} else if (PC.balls > 0 && PC.energy > 20) {
				if (PC.vagina >= 0) {
					text.push(
						`You have a${PC.vagina > 0 ? "n empty" : " tingling feeling in your"} vagina, a working set of balls, and a strong craving for a hot creampie. Who better to give it to you than you?`,
						App.UI.DOM.passageLink(`Grab an extra syringe`, 'MpregSelf'),
					);
				} else if (PC.anus > 0) {
					text.push(
						`You have an empty anus, a working set of balls, and a strong craving for a hot creampie. Who better to give it to you than you?`,
						App.UI.DOM.passageLink(`Grab an extra syringe`, 'MpregSelf'),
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
			const hasFillableBoobsImplant = PC.boobsImplant > 0 && ["fillable", "advanced fillable", "hyper fillable"].includes(PC.boobsImplantType);
			const hasFillableButtImplant = PC.buttImplant > 0 && ["fillable", "advanced fillable", "hyper fillable"].includes(PC.buttImplantType) && PC.cervixImplant === 0; // Forced impossible due to butt implants not being compatible.

			text.push(`你安装了一个宫颈微型泵，并拥有可在植入物之间输送其填充物的血管系统。`);
			if (PC.cervixImplantTarget !== "none") {
				text.push(`It is currently pumping fresh filler`);
				if (PC.cervixImplantTarget === "all") {
					text.push(`throughout your body.`);
				} else if (PC.cervixImplantTarget === "TnA") {
					text.push(`to your tits and ass.`);
				} else if (PC.cervixImplantTarget === "mombod") {
					text.push(`在你的腹部与乳房之间，以模拟怀孕时的增长。`);
				} else if (PC.cervixImplantTarget === "bottomHeavy") {
					text.push(`主要输送到你的臀部，同时在腹部积聚一部分。`);
				} else if (PC.cervixImplantTarget === "boobsImplant") {
					text.push(`straight to your breasts.`);
				} else if (PC.cervixImplantTarget === "buttImplant") {
					text.push(`straight to your ass.`);
				} else if (PC.cervixImplantTarget === "bellyImplant") {
					text.push(`right into your belly.`);
				}
			} else {
				text.push(`它目前并未为任何植入物制造新的填充物。`);
			}

			const implantTarget = "Your current setting";
			if (PC.cervixImplantTarget === "none") {
				links.push(App.UI.DOM.disabledLink(`Offline`, [
					`${implantTarget}`,
				]));
			} else {
				links.push(App.UI.DOM.link(`Offline`, () => {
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
						links.push(App.UI.DOM.link(`Belly`, () => {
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
						links.push(App.UI.DOM.link(`Breasts`, () => {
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
						links.push(App.UI.DOM.link(`Butt`, () => {
							PC.cervixImplantTarget = "buttImplant";
							App.UI.DOM.replace(inflateImplantsDiv, adjustCervixImplant);
						}));
					}
				}
				if (hasFillableBoobsImplant && hasFillableButtImplant) {
					if (PC.cervixImplantTarget === "TnA") {
						links.push(App.UI.DOM.disabledLink(`Tits and ass`, [
							`${implantTarget}`,
						]));
					} else {
						links.push(App.UI.DOM.link(`Tits and ass`, () => {
							PC.cervixImplantTarget = "TnA";
							App.UI.DOM.replace(inflateImplantsDiv, adjustCervixImplant);
						}));
					}
				}
				if (hasFillableBellyImplant && hasFillableBoobsImplant) {
					if (PC.cervixImplantTarget === "mombod") {
						links.push(App.UI.DOM.disabledLink(`Belly and breasts`, [
							`${implantTarget}`,
						]));
					} else {
						links.push(App.UI.DOM.link(`Belly and breasts`, () => {
							PC.cervixImplantTarget = "mombod";
							App.UI.DOM.replace(inflateImplantsDiv, adjustCervixImplant);
						}));
					}
				}
				if (hasFillableButtImplant && hasFillableBellyImplant) {
					if (PC.cervixImplantTarget === "bottomHeavy") {
						links.push(App.UI.DOM.disabledLink(`Butt and belly`, [
							`${implantTarget}`,
						]));
					} else {
						links.push(App.UI.DOM.link(`Butt and belly`, () => {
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
						links.push(App.UI.DOM.link(`Everything`, () => {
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

			App.UI.DOM.appendNewElement("h2", weddingDiv, `Wedding`);

			text.push(`你计划这个周末举行婚礼; you are`);

			if (V.weddingPlanned === 1) {
				text.push(`marrying`);
			} else if (V.weddingPlanned === 2) {
				text.push(`sharing`);
			} else if (V.weddingPlanned === 3) {
				text.push(`knocking up`);
			} else {
				throw new Error(`Invalid V.weddingPlanned value of '${V.weddingPlanned}' in managePersonalAffairs()`);
			}

			text.push(
				marryingList(),
				App.UI.DOM.link(`Cancel it`, () => {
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
					App.UI.DOM.toSentence(V.marrying.map(id => App.UI.DOM.passageLink(SlaveFullName(getSlave(id)), 'Slave Interact'))),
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
				text.push(`You don't watch FCTV.`);
			}

			if (V.FCTV.pcViewership.frequency === 1) {
				links.push(App.UI.DOM.disabledLink(`Watch every week`, [
					`你已经每周都在观看了。`,
				]));
			} else {
				links.push(App.UI.DOM.link(`Watch every week`, () => {
					V.FCTV.pcViewership.frequency = 1;
					App.UI.DOM.replace(FCTVDiv, FCTV);
				}));
			}
			if (V.FCTV.pcViewership.frequency === 2) {
				links.push(App.UI.DOM.disabledLink(`Watch every other week`, [
					`你已经每隔一周观看一次了。`,
				]));
			} else {
				links.push(App.UI.DOM.link(`Watch every other week`, () => {
					V.FCTV.pcViewership.frequency = 2;
					App.UI.DOM.replace(FCTVDiv, FCTV);
				}));
			}
			if (V.FCTV.pcViewership.frequency === 4) {
				links.push(App.UI.DOM.disabledLink(`Watch once a month`, [
					`你已经每月观看一次了。`,
				]));
			} else {
				links.push(App.UI.DOM.link(`Watch once a month`, () => {
					V.FCTV.pcViewership.frequency = 4;
					App.UI.DOM.replace(FCTVDiv, FCTV);
				}));
			}
			if (V.FCTV.pcViewership.frequency === -1) {
				links.push(App.UI.DOM.disabledLink(`Ignore it`, [
					`你已经不再观看了。`,
				]));
			} else {
				links.push(App.UI.DOM.link(`Ignore it`, () => {
					V.FCTV.pcViewership.frequency = -1;
					App.UI.DOM.replace(FCTVDiv, FCTV);
				}));
			}

			if (V.saveImported > 0 && !V.FCTV.remote) {
				text.push(
					`你知道电视应该配个遥控器。`,
					App.UI.DOM.link(`Buy one yourself`, () => {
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
		App.UI.DOM.appendNewElement("h2", skillsDiv, `Personal Skills`);

		skillsDiv.append(`你思考着哪些技能可能对管理你的生态建筑有用。`);

		App.UI.DOM.appendNewElement("div", skillsDiv, `Trading: ${getPlayerTradingSkill()}`);
		App.UI.DOM.appendNewElement("div", skillsDiv, `Warfare: ${getPlayerWarfareSkill()}`);
		App.UI.DOM.appendNewElement("div", skillsDiv, `Slaving: ${getPlayerSlavingSkill()}`);
		App.UI.DOM.appendNewElement("div", skillsDiv, `Engineering: ${getPlayerEngineeringSkill()}`);
		App.UI.DOM.appendNewElement("div", skillsDiv, `Medicine: ${getPlayerMedicineSkill()}`);
		App.UI.DOM.appendNewElement("div", skillsDiv, `Hacking: ${getPlayerHackingSkill()}`);

		return skillsDiv;

		/**
		 * @returns {string}
		 */
		function getPlayerTradingSkill() {
			if (PC.skill.trading >= 100) {
				return `You are a master at economics and trading.`;
			} else if (PC.skill.trading >= 80) {
				return `You are an expert at economics and trading.`;
			} else if (PC.skill.trading >= 60) {
				return `You are skilled in economics and trading.`;
			} else if (PC.skill.trading >= 40) {
				return `You know some things about economics and trading.`;
			} else if (PC.skill.trading >= 20) {
				return `You are a beginner in economics.`;
			} else if (PC.skill.trading >= 0) {
				return `You know only the basics of trading.`;
			} else if (PC.skill.trading >= -20) {
				return `You know how to haggle a little.`;
			} else if (PC.skill.trading >= -40) {
				return `You know how to shop around.`;
			} else if (PC.skill.trading >= -60) {
				return `You know not to pay sticker price.`;
			} else if (PC.skill.trading >= -80) {
				return `People always give you discounts, but you never save any money.`;
			} else {
				return `They said it was a bear market, so where are the bears?`;
			}
		}

		/**
		 * @returns {string}
		 */
		function getPlayerWarfareSkill() {
			if (PC.skill.warfare >= 100) {
				return `You are a master of warfare.`;
			} else if (PC.skill.warfare >= 80) {
				return `You are an expert at tactics and strategy.`;
			} else if (PC.skill.warfare >= 60) {
				return `You are skilled in combat.`;
			} else if (PC.skill.warfare >= 40) {
				return `You know some things about combat.`;
			} else if (PC.skill.warfare >= 20) {
				return `You are a beginner in tactics and strategy.`;
			} else if (PC.skill.warfare >= 0) {
				return `You know only the basics of fighting.`;
			} else if (PC.skill.warfare >= -20) {
				return `You know how to hold a gun.`;
			} else if (PC.skill.warfare >= -40) {
				return `You know how to stab with a knife.`;
			} else if (PC.skill.warfare >= -60) {
				return `Go for the throat?`;
			} else if (PC.skill.warfare >= -80) {
				return `Just kick them in the balls, right?`;
			} else {
				return `People like you are usually the first raped in a war.`;
			}
		}

		/**
		 * @returns {string}
		 */
		function getPlayerSlavingSkill() {
			if (PC.skill.slaving >= 100) {
				return `You are a master slaver.`;
			} else if (PC.skill.slaving >= 80) {
				return `You are an expert at enslaving.`;
			} else if (PC.skill.slaving >= 60) {
				return `You are skilled in slaving.`;
			} else if (PC.skill.slaving >= 40) {
				return `You know some things about getting slaves.`;
			} else if (PC.skill.slaving >= 20) {
				return `You are a beginner in slaving.`;
			} else if (PC.skill.slaving >= 0) {
				return `You know only the basics of slaving.`;
			} else if (PC.skill.slaving >= -20) {
				return `You know how to avoid becoming a slave.`;
			} else if (PC.skill.slaving >= -40) {
				return `You know to read contracts before you sign them.`;
			} else if (PC.skill.slaving >= -60) {
				return `You know to be careful.`;
			} else if (PC.skill.slaving >= -80) {
				return `You know better than to trust anyone.`;
			} else {
				return `It would be easy to enslave you.`;
			}
		}

		/**
		 * @returns {string}
		 */
		function getPlayerEngineeringSkill() {
			if (PC.skill.engineering >= 100) {
				return `You are a master engineer.`;
			} else if (PC.skill.engineering >= 80) {
				return `You are an expert at engineering.`;
			} else if (PC.skill.engineering >= 60) {
				return `You are skilled in engineering.`;
			} else if (PC.skill.engineering >= 40) {
				return `You know some things about engineering.`;
			} else if (PC.skill.engineering >= 20) {
				return `You are a beginner in engineering.`;
			} else if (PC.skill.engineering >= 0) {
				return `You know only the basics of engineering.`;
			} else if (PC.skill.engineering >= -20) {
				return `You can build a gingerbread house that doesn't collapse.`;
			} else if (PC.skill.engineering >= -40) {
				return `You can tie a tight knot, does that count?`;
			} else if (PC.skill.engineering >= -60) {
				return `Glue is your friend; lots of it.`;
			} else if (PC.skill.engineering >= -80) {
				return `You know better than to even try to build something.`;
			} else {
				return `You can cook; 这有点像在建造什么东西，对吧？`;
			}
		}

		/**
		 * @returns {string}
		 */
		function getPlayerMedicineSkill() {
			if (PC.skill.medicine >= 100) {
				return `You are a master surgeon.`;
			} else if (PC.skill.medicine >= 80) {
				return `You are an expert at medicine and surgery.`;
			} else if (PC.skill.medicine >= 60) {
				return `You are skilled in surgery.`;
			} else if (PC.skill.medicine >= 40) {
				return `You know some things about medicine.`;
			} else if (PC.skill.medicine >= 20) {
				return `You are a beginner in medicine.`;
			} else if (PC.skill.medicine >= 0) {
				return `You know the basics of treating injuries.`;
			} else if (PC.skill.medicine >= -20) {
				return `You can stop a wound from getting infected.`;
			} else if (PC.skill.medicine >= -40) {
				return `Gauze is your friend. Just keep wrapping.`;
			} else if (PC.skill.medicine >= -60) {
				return `You know how to apply a band-aid.`;
			} else if (PC.skill.medicine >= -80) {
				return `Cure-alls are wonderful. Why aren't they sold in stores, though?`;
			} else {
				return `Alcohol makes pain go away, right?`;
			}
		}

		/**
		 * @returns {string}
		 */
		function getPlayerHackingSkill() {
			if (PC.skill.hacking >= 100) {
				return `You are a master of hacking.`;
			} else if (PC.skill.hacking >= 80) {
				return `You are an expert at hacking.`;
			} else if (PC.skill.hacking >= 60) {
				return `You are skilled in hacking.`;
			} else if (PC.skill.hacking >= 40) {
				return `You know some things about hacking.`;
			} else if (PC.skill.hacking >= 20) {
				return `You are a beginner in hacking.`;
			} else if (PC.skill.hacking >= 0) {
				return `You know only the basics of hacking.`;
			} else if (PC.skill.hacking >= -20) {
				return `You know how to click a mouse.`;
			} else if (PC.skill.hacking >= -40) {
				return `Enter does something?`;
			} else if (PC.skill.hacking >= -60) {
				return `Where is the "any" key?`;
			} else if (PC.skill.hacking >= -80) {
				return `You can push the power button, good job.`;
			} else {
				return `This black box thingy is magical.`;
			}
		}
	}
};
