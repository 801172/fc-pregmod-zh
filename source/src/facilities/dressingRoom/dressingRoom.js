App.UI.DressingRoom = {};

App.UI.DressingRoom.modelDevotion = 0;
App.UI.DressingRoom.modelTrust = 0;
App.UI.DressingRoom.modelId = App.UI.DressingRoom.modelId || false;

App.UI.DressingRoom.render = function() {
	// If modelId isn't set or the model no longer exists, set it from existing slaves
	if (!App.UI.DressingRoom.modelId || !getSlave(App.UI.DressingRoom.modelId)) {
		// If favorites exist, choose from them, otherwise choose from all slaves
		const defaultModelChoices = V.favorites?.length ? V.favorites.map(slaveId => getSlave(slaveId)) : getSlaves().asArray();
		const defaultModel = defaultModelChoices.sort((a, b) => Beauty(b) - Beauty(a))[0];
		App.UI.DressingRoom.modelId = defaultModel?.ID;
	}

	let customClothesPrompts = V.customClothesPrompts;

	const el = document.createElement("p");
	el.id = "dressing-room";

	App.UI.DOM.appendNewElement("h1", el, `奴隶更衣室`);

	App.UI.DOM.appendNewElement('h2', el, "选择你的奴隶");

	if (!App.UI.DressingRoom.modelId) {
		App.UI.DOM.appendNewElement('h2', el, "没有可供展示的奴隶");
		return el;
	}

	const model = structuredClone(getSlave(App.UI.DressingRoom.modelId));
	App.UI.DOM.appendNewElement('p', el, `${SlaveFullName(model)}是模特。`);

	for (const slave of getSlaves().values()) {
		const div = App.UI.DOM.appendNewElement("div", el, App.UI.DOM.referenceSlaveWithPreview(slave, SlaveFullName(slave)));
		div.append(" ", App.UI.DOM.link(
			"选择",
			() => {
				App.UI.DressingRoom.modelId = slave.ID;
				App.UI.reload();
			}
		));
	}

	// App.UI.DOM.appendNewElement('h2', el, "设置奴隶配饰");
	// App.UI.DOM.appendNewElement('p', el, "[待办：在此放置界面]");

	App.UI.DOM.appendNewElement('h2', el, "设置奴隶性情");
	App.UI.DOM.appendNewElement('p', el, "设置奉献度、信任度等数值");
	let options = new App.UI.OptionsGroup();
	options.addOption("忠诚", "modelDevotion", App.UI.DressingRoom).showTextBox()
		.addComment("模特的虔诚");
	options.addOption("信任", "modelTrust", App.UI.DressingRoom).showTextBox()
		.addComment("模特的信任");
	model.devotion = App.UI.DressingRoom.modelDevotion;
	model.trust = App.UI.DressingRoom.modelTrust;

	el.append(options.render());

	App.UI.DOM.appendNewElement("h2", el, `服装`);

	el.append(clothesSearch());

	if (V.imageChoice === 6 || V.seeCustomImagesOnly && V.aiCustomImagePrompts) {
		el.append(aiImageExtras());
	}
	el.append(clothesBlock());

	return el;

	function clothesBlock() {
		const data = App.Data.clothes;

		const el = document.createElement("p");
		el.classList.add("dressing-room-square");
		el.id = `id-dressing-room`;

		for (const [k, v] of data.entries()) {
			const cell = document.createElement("span");
			cell.id = k;
			cell.append(createCell(k, v));
			el.append(cell);
		}
		return el;




		/**
		 * Create individual cell for a piece of clothing, including the display model
		 * @param {FC.Clothes} clothingName
		 * @param {clothes} clothesProperties The outfit last worn by the slave. This means that on cycling outfits, we won't immediately repeat
		 */
		function createCell(clothingName, clothesProperties) {
			const el = document.createElement("div");
			el.classList.add("dressing-room-cell");

			// TODO: randomize seeds maybe?
			// Also paritally randomize devotion and trust?



			// Get a randomly chosen piece of clothing from the set to display
			// This piece will also later be checked to see if we can purchase it or not.
			model.clothes = clothingName;
			if (V.seeImages === 1) {
				el.appendChild(createImage());
			}

			el.appendChild(createLabel());

			return el;

			/** Retrieves an image for this clothing set*/
			function createImage() {
				const cellModel = structuredClone(model);
				const aiArtElem = App.UI.DOM.makeElement("div", App.Art.SlaveArtElement(cellModel, App.Art.ArtSizes.SMALL, 0, true), ["imageRef", "smlImg"]);

				// AI dressing room images are bigger
				if (V.imageChoice === 6) {
					aiArtElem.classList.remove("smlImg");
				}

				return aiArtElem;
			}

			/** @returns {HTMLDivElement} The name and custom prompt options of the cell */
			function createLabel() {
				const label = document.createElement('div');
				label.className = 'dressing-room-label';

				label.append(createTitle());

				if (customClothesPrompts[clothingName] && (V.imageChoice === 6 || (V.seeCustomImagesOnly && V.aiCustomImagePrompts))) {
					jQuery(label).append(createOptions());
				}

				return label;

				/**
				 * Container for clothing name and links
				 * @returns {HTMLDivElement} The created title element
				 */
				function createTitle() {
					const title = document.createElement('div');
					title.className = 'dressing-room-title';
					title.textContent = clothesProperties.name;

					if (V.imageChoice === 6 || (V.seeCustomImagesOnly && V.aiCustomImagePrompts)) {
						let hidden = !customClothesPrompts[clothingName];
						let optElem;

						const links = [
							App.UI.DOM.link(
								` 高级`,
								() => {
									if (hidden) {
										if (!customClothesPrompts[clothingName]) {
											optElem = createOptions();
											jQuery(label).append(optElem);
										}
										jQuery(label).children(".options-group").show();
										hidden = false;
									} else {
										jQuery(label).children(".options-group").hide();
										hidden = true;
									}
								}
							),
							App.UI.DOM.link(
								` 重置`,
								() => {
									if (customClothesPrompts[clothingName]) {
										delete customClothesPrompts[clothingName];
										jQuery(label).children(".options-group").remove();
										hidden = true;
									}
								}
							)
						];

						const linkStrip = App.UI.DOM.generateLinksStrip(links);

						title.append(linkStrip);
					}

					return title;
				}

				/**
				 * Create prompt changing options
				 * @returns {HTMLDivElement} The created option element
				 */
				function createOptions() {
					const optGroup = new App.UI.OptionsGroup();
					optGroup.customRefresh(() => {
						jQuery(label).children(".options-group").remove();
						jQuery(label).append(createOptions());
					});

					optGroup.addOption(
						"正面提示词", 'positive',
						promptPart()).showTextBox()
						.addComment(createComment('positive'));

					optGroup.addOption(
						"负面提示词", 'negative',
						promptPart()).showTextBox()
						.addComment(createComment('negative'));


					let optElem = optGroup.render();

					optElem.id = clothesProperties.name + " options";

					return optElem;

					/** If a customClothingPrompt doesn't exist creates a new empty one*/
					function promptPart() {
						if (!customClothesPrompts[clothingName]) {
							customClothesPrompts[clothingName] = {
								"positive": "",
								"negative": "",
							};
						}
						return customClothesPrompts[clothingName];
					}
				}

				/**
				 * @param {string} type positive | negative
				 * @returns {string} prompts
				 */
				function createComment(type) {
					let comment = '没有提示';
					if (customClothesPrompts[clothingName] && customClothesPrompts[clothingName][type] !== '') {
						comment = customClothesPrompts[clothingName][type];
					} else if (customClothesPrompts[clothingName]) {
						comment = customClothesPrompts[clothingName][type];
					}
					comment = comment.replace(/</g, '&lt;');
					return comment;
				}
			}
		}
	}

	/**
	 * @returns {HTMLDivElement} A textbox and link strip to filter the clothes list
	 */
	function clothesSearch() {
		const el = document.createElement("div");
		App.UI.DOM.appendNewElement("h4", el, "搜索服装： ");

		const searchBar = document.createElement("input");
		searchBar.type = "text";
		searchBar.addEventListener("change", updateSearch);
		searchBar.addEventListener("submit", updateSearch);

		el.appendChild(searchBar);

		let searchMode;

		el.appendChild(createModesStrip());

		return el;

		/**
		 * @param {Event} [ev] Search bar event
		 */
		function updateSearch(ev) {
			// @ts-ignore
			const query = ev?.target.value.toLowerCase() ? ev.target.value.toLowerCase() : searchBar.value.toLowerCase();

			jQuery('#id-dressing-room').children().show().not((i, elem) => {
				return ifClothesMatch(elem);
			}).hide();

			/**
			 * will match for:
			 * clothing name, presence in prompts
			 * FS Conformance, purchase status
			 * Returns true if the element matches the search query
			 * @param {any} elem The clothing cell to be matched
			 */
			function ifClothesMatch(elem) {
				let match = false;
				switch (searchMode) {
					case 'names':
						match = !!elem.id.toLowerCase().match(query);
						break;
					case '正向提示':
						match = !!customClothesPrompts[elem.id]?.positive.toLowerCase().match(query) || !!customClothesPrompts[elem.id]?.positive.toLowerCase().match(query);
						break;
					case '负向提示':
						match = !!customClothesPrompts[elem.id]?.negative.toLowerCase().match(query) || !!customClothesPrompts[elem.id]?.negative.toLowerCase().match(query);
						break;
					case 'fs 喜欢':
						App.Data.clothes.get(elem.id)?.fs?.loves?.forEach((fs) => {
							match = FutureSocieties.activeFSes(V.arcologies[0]).some((afs) => {
								return fs === afs;
							});
							if (match) {
								return match = !!elem.id.toLowerCase().match(query);
							}
						});
						break;
					case 'fs 容忍':
						App.Data.clothes.get(elem.id)?.fs?.tolerates?.forEach((fs) => {
							match = FutureSocieties.activeFSes(V.arcologies[0]).some((afs) => {
								return fs === afs;
							});
							if (match) {
								return match = !!elem.id.toLowerCase().match(query);
							}
						});
						break;
					/* case 'fs 搜索': old fs loves/tolerates
						App.Data.clothes.get(elem.id)?.fs?.loves?.forEach((fs) => {
							return match = !!fs.toLowerCase().match(query);
						});
						App.Data.clothes.get(elem.id)?.fs?.tolerates?.forEach((fs) => {
							return match = !!fs.toLowerCase().match(query);
						});
						break; */
					case 'unlocked':
						match = (!!V.arcologies[0][App.Data.clothes.get(elem.id)?.fs?.unlocks] || !!App.Data.clothes.get(elem.id).requirements || !App.Data.clothes.get(elem.id).hasOwnProperty('requirements')) && !!elem.id.toLowerCase().match(query);
						break;
					case 'locked':
						match = (!V.cheatMode && !App.Data.clothes.get(elem.id).requirements && App.Data.clothes.get(elem.id).hasOwnProperty('requirements')) && !!elem.id.toLowerCase().match(query);
						break;
					case 'customized':
						match = customClothesPrompts[elem.id] && !!elem.id.toLowerCase().match(query);
						break;
					default:
						match = false;
						break;
				}

				return match;
			}
		}
		/**
		 * @returns {HTMLUListElement} linkStrip element populated with searchModes
		 */
		function createModesStrip() {
			const searchModes = ['unlocked', 'locked', 'names'];
			let linkStrip;

			if (!searchMode) {
				searchMode = searchModes[1];
			}

			if (V.imageChoice === 6 || (V.seeCustomImagesOnly && V.aiCustomImagePrompts)) {
				searchModes.push('正向提示', '负向提示', 'customized');
			}

			if (FutureSocieties.activeCount(V.arcologies[0]) > 0) {
				searchModes.push('fs 喜欢', 'fs 容忍');
			}

			return createLinks();

			/**
			 * @returns {HTMLUListElement} A linkstrip containing search filters/ prompt exporting/importing
			 */
			function createLinks() {
				const links = [
					App.UI.DOM.disabledLink(
						searchMode.toUpperFirst(),
						['已选中']
					)
				];

				searchModes.filter((v) => {
					return v !== searchMode;
				}).forEach((v) => {
					links.push(
						App.UI.DOM.link(
							v.toUpperFirst(),
							() => {
								searchMode = v;
								jQuery('#search-modes').empty().append(createLinks());
								updateSearch();
							}
						));
				});

				linkStrip = App.UI.DOM.generateLinksStrip(links);
				linkStrip.id = 'search-modes';
				return linkStrip;
			}
		}
	}

	/**
	 * @returns {HTMLDivElement} Contains a few extra features for ai image users
	 */
	function aiImageExtras() {
		const cont = document.createElement('div');
		let links = [
			App.UI.DOM.link(
				'导出提示词',
				() => {
					let element = document.getElementById("exportfield");
					if (element === null) {
						element = document.createElement("textarea");
						element.id = "exportfield";
						cont.appendChild(element);
					}
					// @ts-ignore
					element.value = Serial.stringify(V.customClothesPrompts, null, 2);
				}
			),
			App.UI.DOM.link(
				'导入提示词',
				() => {
					let element = document.getElementById("importfield");
					if (element === null) {
						element = document.createElement("textarea");
						element.id = "importfield";

						let submitBtn;

						submitBtn = document.createElement("input");
						submitBtn.id = "import-submit";
						submitBtn.value = "Import";
						submitBtn.type = "submit";
						submitBtn.onclick = () => {
							try {
								// @ts-ignore
								V.customClothesPrompts = Serial.parse(element.value);
								options.refresh();
							} catch (e) {
								alert(`无法导入提示：\\n${e.message}`);
							}
						};

						cont.appendChild(element);
						cont.appendChild(document.createElement("br"));
						cont.appendChild(submitBtn);
					}
				}
			)
		];

		if (V.aiCachingStrategy === 'reactive') {
			links.push(
				App.UI.DOM.link(
					'中断图像队列',
					() => {
						App.Art.GenAI.sdQueue.interrupt();
					}
				),
				App.UI.DOM.link(
					'取回显示的服装',
					() => {
						jQuery('#id-dressing-room').children(':visible').each((i, elem) => {
							let cellModel = structuredClone(model);
							// @ts-ignore
							cellModel.clothes = elem.id;
							jQuery(elem).find('.imageRef').empty().append(App.Art.aiArtElement(cellModel, App.Art.ArtSizes.LARGE, false));
						});
					}
				)
			);
		}

		cont.append(App.UI.DOM.generateLinksStrip(links));
		App.UI.DOM.appendNewElement('br', cont);

		App.UI.DOM.appendNewElement(
			'span',
			cont,
			`服装提示词也负责提示生殖器和乳头，如果服装没有遮盖它们。生殖器应该始终提示为“阴户”，因为系统会根据奴隶实际的生殖器配置，自动将该特定关键词替换为合适的阴茎或扶她 LoRA。`
		);

		App.UI.DOM.appendNewElement('br', cont);

		return cont;
	}
};
