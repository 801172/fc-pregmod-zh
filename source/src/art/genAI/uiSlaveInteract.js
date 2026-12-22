App.Art.GenAI.UI.SlaveInteract = {};

/**
 * Renders the slave customization options for GenAI
 * @param {FC.SlaveState} slave
 * @param {Function} refresh
 * @returns {HTMLDivElement}
 */
App.Art.GenAI.UI.SlaveInteract.custom = (slave, refresh) => {
	const {his, him} = getPronouns(slave);

	const aiAutoRegen = () => {
		let el = document.createElement('div');
		let label = document.createElement('div');

		const links = [];
		links.push(
			App.UI.DOM.link(
				`排除`,
				() => {
					slave.custom.aiAutoRegenExclude = 1;
					refresh();
				},
			)
		);

		links.push(
			App.UI.DOM.link(
				`包含`,
				() => {
					slave.custom.aiAutoRegenExclude = 0;
					refresh();
				},
			)
		);

		label.append(`从自动图像生成中排除 ${him}： `);
		App.UI.DOM.appendNewElement("span", label, slave.custom.aiAutoRegenExclude ? "Excluded" : "Included", ["bold"]);

		el.appendChild(label);
		el.appendChild(App.UI.DOM.generateLinksStrip(links));

		return el;
	};

	/**
	 * @returns {DocumentFragment}
	 */
	function aiPrompts() {
		/**
		 * @returns {HTMLParagraphElement}
		 */
		function posePrompt() {
			let el = document.createElement('p');
			el.append(`覆盖 ${his} 的姿势提示： `);
			el.appendChild(
				App.UI.DOM.makeTextBox(
					slave.custom.aiPrompts.pose,
					v => {
						slave.custom.aiPrompts.pose = v;
						$(promptDiv).empty().append(genAIPrompt());
					}
				)
			);

			let choices = document.createElement('div');
			choices.className = "choices";
			choices.appendChild(App.UI.DOM.makeElement('span', ` 此提示词将替换默认的身体姿势提示词。示例：'kneeling, arms behind back'。如果你使用 OpenPose，请确保所选姿势与姿势提示词一致。`, 'note'));
			el.appendChild(choices);
			return el;
		}

		/** Add HTML for overriding positive expression prompt */
		function expressionPositivePrompt() {
			let el = document.createElement('p');
			el.append(`覆盖 ${his} 的正面表情提示： `);
			el.appendChild(
				App.UI.DOM.makeTextBox(
					slave.custom.aiPrompts.expressionPositive,
					v => {
						slave.custom.aiPrompts.expressionPositive = v;
						$(promptDiv).empty().append(genAIPrompt());
					}
				)
			);

			let choices = document.createElement('div');
			choices.className = "choices";
			choices.appendChild(App.UI.DOM.makeElement('span', ` 此提示词将替换默认的正面面部表情提示词。示例：'smile, grin, loving expression'。`, 'note'));
			el.appendChild(choices);
			return el;
		}

		/** Add HTML for overriding negative expression prompt */
		function expressionNegativePrompt() {
			let el = document.createElement('p');
			el.append(`覆盖 ${his} 的负面表情提示： `);
			el.appendChild(
				App.UI.DOM.makeTextBox(
					slave.custom.aiPrompts.expressionNegative,
					v => {
						slave.custom.aiPrompts.expressionNegative = v;
						$(promptDiv).empty().append(genAIPrompt());
					}
				)
			);

			let choices = document.createElement('div');
			choices.className = "choices";
			choices.appendChild(App.UI.DOM.makeElement('span', ` 此提示词将替换默认的负面面部表情提示词。示例：'angry'。`, 'note'));
			el.appendChild(choices);
			return el;
		}

		/** Add HTML for custom face prompt tags */
		function facePrompt() {
			let el = document.createElement('p');
			el.append(`添加面部提示标签： `);
			el.appendChild(
				App.UI.DOM.makeTextBox(
					slave.custom.aiPrompts.facePrompt,
					v => {
						slave.custom.aiPrompts.facePrompt = v;
						$(promptDiv).empty().append(genAIPrompt());
					}
				)
			);

			let choices = document.createElement('div');
			choices.className = "choices";
			choices.appendChild(App.UI.DOM.makeElement('span', ` 此处指定的标签将追加到面部细节处理阶段使用的面部提示词中。请使用逗号分隔的标签，例如 'freckles, rosy cheeks'。`, 'note'));
			el.appendChild(choices);
			return el;
		}

		/**
		 * @returns {HTMLParagraphElement}
		 */
		function positivePrompt() {
			let el = document.createElement('p');
			el.append(`添加正面提示：`);
			el.appendChild(
				App.UI.DOM.makeTextBox(
					slave.custom.aiPrompts.positive,
					v => {
						slave.custom.aiPrompts.positive = v;
						$(promptDiv).empty().append(genAIPrompt());
					}
				)
			);

			let choices = document.createElement('div');
			choices.className = "choices";
			choices.appendChild(App.UI.DOM.makeElement('span', ` 此处指定的提示词将附加到动态正面提示词的末尾; 指定你希望在渲染图像中看到的内容。`, 'note'));
			el.appendChild(choices);
			return el;
		}

		/**
		 * @returns {HTMLParagraphElement}
		 */
		function negativePrompt() {
			let el = document.createElement('p');
			el.append(`添加负面提示：`);
			el.appendChild(
				App.UI.DOM.makeTextBox(
					slave.custom.aiPrompts.negative,
					v => {
						slave.custom.aiPrompts.negative = v;
						$(promptDiv).empty().append(genAIPrompt());
					}
				)
			);

			let choices = document.createElement('div');
			choices.className = "choices";
			choices.appendChild(App.UI.DOM.makeElement('span', ` 此处指定的提示词将附加到动态负面提示词的末尾; 指定你不想在渲染图像中看到的内容。`, 'note'));
			el.appendChild(choices);
			return el;
		}

		/**
		 * @returns {HTMLParagraphElement}
		 */
		function overrideToggle() {
			let el = document.createElement('p');
			let options = new App.UI.OptionsGroup();
			options.addOption(`覆盖动态提示词： `, `aiPromptsOverwrite`, slave.custom)
				.addValue("真", true).on().addValue("假", false).off();
			el.appendChild(options.render());
			return el;
		}

		const frag = new DocumentFragment();

		// Debug information for AI art, or prompt suggestions for custom images
		const promptDiv = App.UI.DOM.makeElement('div');
		if ((V.imageChoice === 6 && (V.debugMode === 1 || slave.custom.aiPrompts)) || (V.seeCustomImagesOnly && V.aiCustomImagePrompts)) {
			promptDiv.append(genAIPrompt());
		} else if (V.imageChoice === 6) {
			promptDiv.append(App.UI.DOM.link("显示 AI 提示词", f => {
				$(promptDiv).empty().append(genAIPrompt());
			}));
		}
		frag.append(promptDiv);

		// Custom prompt parts
		const customDiv = App.UI.DOM.makeElement('div');
		if (V.imageChoice === 6 || (V.seeCustomImagesOnly && V.aiCustomImagePrompts)) {
			if (slave.custom.aiPrompts) {
				customDiv.append(
					posePrompt(),
					expressionPositivePrompt(),
					expressionNegativePrompt(),
					facePrompt(),
					positivePrompt(),
					negativePrompt(),
					overrideToggle(),
				);
				customDiv.append(App.UI.DOM.link("禁用提示词自定义", f => {
					delete slave.custom.aiPrompts;
					refresh();
				}));
			} else {
				customDiv.append(App.UI.DOM.link("自定义 AI 提示词", f => {
					slave.custom.aiPrompts = new App.Entity.SlaveCustomAIPrompts();
					refresh();
				}));
			}
		}
		frag.append(customDiv);
		return frag;
	}


	/**
	 * @returns {HTMLParagraphElement}
	 */
	function genAIPrompt() {
		let el = document.createElement('p');

		let prompt = buildPrompt(slave);
		el.appendChild(document.createElement('h5')).textContent = `正面提示`;
		el.appendChild(document.createElement('kbd')).textContent = prompt.positive();
		el.appendChild(document.createElement('h5')).textContent = `负面提示`;
		el.appendChild(document.createElement('kbd')).textContent = prompt.negative();
		el.appendChild(document.createElement('h5')).textContent = `面部提示`;
		el.appendChild(document.createElement('kbd')).textContent = prompt.face();

		return el;
	}

	/** @returns {DocumentFragment|HTMLDivElement} */
	function customAIPose() {
		if (V.imageChoice !== 6 || !V.aiOpenPose) {
			return new DocumentFragment();
		}

		let container = document.createElement('div');

		let el = document.createElement('p');
		el.append(`使用 OpenPose 为 ${him} 指定自定义姿势： `);

		const select = document.createElement('select');
		[
			"PNG",
			"JSON",
			"Library",
		].forEach((type) => {
			const el = document.createElement('option');
			el.value = type;
			el.text = type;
			select.add(el);
		});
		select.value = slave.custom.aiPose?.type || "Library";
		el.appendChild(select);

		if (["PNG", "JSON"].includes(slave.custom.aiPose?.type)) {
			const textbox = document.createElement("input");
			textbox.value = slave.custom.aiPose?.filename;
			el.appendChild(textbox);

			let choices = document.createElement('div');
			choices.className = "choices";
			let note = document.createElement('span');
			note.className = "note";
			note.append(`Place OpenPose file in the `);
			note.appendChild(App.UI.DOM.makeElement('kbd', '资源\\\\姿势'));
			note.append(`文件夹。在所提供的空格中输入不带扩展名的文件名并按回车键。例如，对于路径为 `);
			note.appendChild(App.UI.DOM.makeElement('kbd', `\\bin\\resources\\poses\\standing_devoted.png`));
			note.append(`, choose `);
			note.appendChild(App.UI.DOM.makeElement('kbd', 'PNG'));
			note.append(` 然后输入 `);
			note.appendChild(App.UI.DOM.makeElement('kbd', '忠诚'));
			note.append(`.`);

			choices.appendChild(note);
			el.appendChild(choices);

			let error = document.createElement('div');
			error.className = "error";
			el.append(error);

			textbox.onchange = () => {
				const c = slave.custom;
				if (textbox.value.length === 0) {
					c.aiPose = null;
				} else {
					fetch(`resources/poses/${textbox.value}.${c.aiPose.type.toLowerCase()}`)
						.then(r => {
							error.textContent = "";
						})
						.catch(r => {
							error.textContent = "无法获取所请求的资源。您的浏览器可能禁止访问本地文件，或者您可能输入错了文件名。";
						});
					if (!c.aiPose) {
						c.aiPose = new App.Entity.SlaveCustomAIPose();
						c.aiPose.type = /** @type {"PNG"|"JSON"|"Library"} */ (select.value);
						c.aiPose.filename = textbox.value;
					} else {
						c.aiPose.filename = textbox.value;
					}
					App.Events.refreshEventArt(slave);
				}
			};
		} else {
			const poseSel = document.createElement('select');
			const def = document.createElement('option');
			def.value = "";
			def.text = "(默认值)";
			poseSel.add(def);
			Object.keys(App.Data.Art.Poses).forEach((pose) => {
				const el = document.createElement('option');
				el.value = pose;
				el.text = pose;
				poseSel.add(el);
			});
			poseSel.value = slave.custom.aiPose?.name || "";
			el.appendChild(poseSel);

			poseSel.onchange = () => {
				const c = slave.custom;
				if (poseSel.value.length === 0) {
					c.aiPose = null;
				} else {
					if (!c.aiPose) {
						c.aiPose = new App.Entity.SlaveCustomAIPose();
						c.aiPose.type = /** @type {"PNG"|"JSON"|"Library"} */ (select.value);
						c.aiPose.name = poseSel.value;
					} else {
						c.aiPose.name = poseSel.value;
					}
					App.Events.refreshEventArt(slave);
				}
			};
		}
		select.onchange = () => {
			if (select.value !== "Library" && !slave.custom.aiPose) {
				slave.custom.aiPose = new App.Entity.SlaveCustomAIPose();
			}
			if (slave.custom.aiPose) {
				slave.custom.aiPose.type = /** @type {"PNG"|"JSON"|"Library"} */ (select.value);
			}
			refresh();
		};

		el.appendChild(
			App.UI.DOM.link(
				` 重置`,
				() => {
					slave.custom.aiPose = null;
					refresh();
					App.Events.refreshEventArt(slave);
				},
			)
		);

		container.append(el);
		return container;
	}

	/**
	 * For SD 1.5/SDXL 1.0 IP Adapter and ReActor
	 *
	 * @returns {HTMLDivElement}
	 */
	function aiFaceReplaceForm() {
		const replaceFormContainer = document.createElement('div');

		const header = App.UI.DOM.makeElement("div", "面部替换", ["bold"]);
		const form = document.createElement("form");
		const instructions = App.UI.DOM.makeElement("div", "仅在 Auto1111 中可用。选择 3-5 张图片以获得最佳效果。然后点击 \"upload\" 确认。所有图片都用于面部替换，如果你使用 SD 1.5 或 SDXL，主图将用于 IP-Adapter。", "note");

		const formUpload = document.createElement("input");
		formUpload.type = "file";
		formUpload.accept = "image/*";
		formUpload.id = "headshot-files";
		formUpload.name = "headshot-files";
		formUpload.multiple = true;
		const formSubmit = App.UI.DOM.makeElement("button", "上传");
		formSubmit.type = "submit";

		const deleteAllButton = App.UI.DOM.makeElement("button", "全部删除");
		deleteAllButton.addEventListener('click', async (e) => {
			e.preventDefault();
			await App.Art.GenAI.reactiveImageDB.setHeadshotImages(slave.ID, [], undefined);
			refresh();
		});

		/**
		 * @param {File | Blob} img Image file
		 * @returns {Promise<string>}
		 */
		const readImageFile = async (img) => {
			return new Promise((resolve, reject) => {
				const reader = new FileReader();

				const name = img instanceof File
					? img.name
					: "<blob>";

				reader.readAsDataURL(img);
				reader.onload = async () => {
					const b64 = reader.result;
					if (typeof b64 !== "string") {
						throw new Error(`读取 ${name ?? "blob"} 时出错。应为字符串，但得到了 ${typeof reader.result}`);
					}

					resolve(b64);
				};
				reader.onerror = () => {
					reject(`Failed to read file: ${name}`);
				};
			});
		};


		form.addEventListener("submit", async (e) => {
			e.preventDefault();

			const prevImages = await App.Art.GenAI.reactiveImageDB.getHeadshotImages(slave.ID);

			const images = formUpload.files;
			/** @type {Array<App.Art.GenAI.EventStore.HeadshotImage>} */
			const imgArr = prevImages?.images || [];

			for (const imageFile of images) {
				const b64= await readImageFile(imageFile);
				imgArr.push({
					 b64,
					 isMain: false,
				});
			}

			if (!imgArr.some((v) => v.isMain)) {
				imgArr[0].isMain = true;
			}

			// Create reactor model
			const reactorModelId = `zzz-fc--${slave.ID}`;
			const ok = await App.Art.GenAI.sdClient.makeReactorFaceModel(imgArr.map((img) => img.b64), reactorModelId);

			await App.Art.GenAI.reactiveImageDB.setHeadshotImages(slave.ID,  imgArr, ok ? reactorModelId : undefined);
			refresh();
		});

		form.append(
			formUpload,
			formSubmit,
			deleteAllButton
		);

		const facePicContainer = document.createElement('div');
		facePicContainer.id = "facePicContainer";
		facePicContainer.classList.add("aiFaceImgContainer");

		(async () => {
			const headshots = await App.Art.GenAI.reactiveImageDB.getHeadshotImages(slave.ID);
			headshots?.images?.forEach((pic, picIdx) => {
				const imgContainer = document.createElement("div");
				imgContainer.classList.add("imgContainer");

				const delImageButton = App.UI.DOM.makeElement("button", "🗑️", ["deleteButton"]);
				delImageButton.addEventListener("click", async (e) => {
					e.preventDefault();

					if (window.confirm("您确定要删除这张图像吗？")) {
						const newImages = headshots.images.filter((_, idx) => idx !== picIdx);
						if (newImages?.length > 0 ){
							if (!newImages.some((img) => img.isMain)) {
								newImages[0].isMain = true;
							}
							await App.Art.GenAI.reactiveImageDB.setHeadshotImages(slave.ID, newImages, headshots.reactorModelId);
							await App.Art.GenAI.sdClient.makeReactorFaceModel(newImages.map((img) => img.b64), headshots.reactorModelId);
						} else {
							await App.Art.GenAI.reactiveImageDB.setHeadshotImages(slave.ID, [], undefined);
						}
						refresh();
					}
				});


				const displayImage = document.createElement("img");
				displayImage.src = pic.b64;
				displayImage.classList.add("displayImg");

				const setMainButton = App.UI.DOM.makeElement("button", pic.isMain ? "🌟" : "Set");
				setMainButton.title = "设为主脸图像";

				if (pic.isMain) {
					setMainButton.disabled = pic.isMain;
					setMainButton.title = "主脸图像";
				}
				setMainButton.addEventListener("click", async () => {
					const newImages = headshots.images.map((img, idx) => {
						const isMain = idx === picIdx;
						return {...img, isMain};
					});
					await App.Art.GenAI.reactiveImageDB.setHeadshotImages(slave.ID, newImages, headshots.reactorModelId);
					refresh();
				});


				imgContainer.append(
					displayImage,
					delImageButton,
					setMainButton
				);

				facePicContainer.appendChild(imgContainer);
			});
		})();



		replaceFormContainer.append(
			header,
			instructions,
			form,
			facePicContainer
		);

		return replaceFormContainer;
	}

	let container = document.createElement('div');

	container.append(
		App.UI.DOM.makeElement('h4', `图像生成 AI（例如 Stable Diffusion）`, null),
		App.UI.DOM.generateLinksStrip([
			App.UI.DOM.link("导出所有当前图像的存档", async () => {
				if (slave.custom.aiDisplayImageIdx === -1) { return; }
				await App.Art.GenAI.Archiving.downloadCharacter(clone(slave));
			}),
			App.UI.DOM.link("导入存档并替换所有图像", async () => {
				function refresh() {
					App.UI.reload();
				}
				await App.Art.GenAI.Archiving.importCharacter(slave, refresh);
			})
		]),
		aiPrompts(),
		customAIPose(),
		V.aiAutoGen && aiAutoRegen(),
		aiFaceReplaceForm()

	);
	if (V.aiAutoGen || V.aiCachingStrategy === 'reactive') {
		container.append(aiAutoRegen());
	}

	return container;
};
