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
				`Exclude`,
				() => {
					slave.custom.aiAutoRegenExclude = 1;
					refresh();
				},
			)
		);

		links.push(
			App.UI.DOM.link(
				`Include`,
				() => {
					slave.custom.aiAutoRegenExclude = 0;
					refresh();
				},
			)
		);

		label.append(`Exclude ${him} from automatic image generation: `);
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
			el.append(`Override ${his} pose prompt: `);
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
			choices.appendChild(App.UI.DOM.makeElement('span', ` This prompt will replace the default body pose prompts. Example: 'kneeling, arms behind back'. If you are using OpenPose, make sure your selected pose and pose prompt agree.`, 'note'));
			el.appendChild(choices);
			return el;
		}

		/** Add HTML for overriding positive expression prompt */
		function expressionPositivePrompt() {
			let el = document.createElement('p');
			el.append(`Override ${his} positive expression prompt: `);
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
			choices.appendChild(App.UI.DOM.makeElement('span', ` This prompt will replace the default positive facial expression prompts. Example: 'smile, grin, loving expression'.`, 'note'));
			el.appendChild(choices);
			return el;
		}

		/** Add HTML for overriding negative expression prompt */
		function expressionNegativePrompt() {
			let el = document.createElement('p');
			el.append(`Override ${his} negative expression prompt: `);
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
			choices.appendChild(App.UI.DOM.makeElement('span', ` This prompt will replace the default negative facial expression prompts. Example: 'angry'.`, 'note'));
			el.appendChild(choices);
			return el;
		}

		/** Add HTML for custom face prompt tags */
		function facePrompt() {
			let el = document.createElement('p');
			el.append(`Add face prompt tags: `);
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
			choices.appendChild(App.UI.DOM.makeElement('span', ` Tags specified here will be appended to the face prompt used by the face detailer pass. Use comma-separated tags, e.g. 'freckles, rosy cheeks'.`, 'note'));
			el.appendChild(choices);
			return el;
		}

		/**
		 * @returns {HTMLParagraphElement}
		 */
		function positivePrompt() {
			let el = document.createElement('p');
			el.append(`Add positive prompts: `);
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
			el.append(`Add negative prompts: `);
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
			options.addOption(`Override dynamic prompts: `, `aiPromptsOverwrite`, slave.custom)
				.addValue("True", true).on().addValue("False", false).off();
			el.appendChild(options.render());
			return el;
		}

		const frag = new DocumentFragment();

		// Debug information for AI art, or prompt suggestions for custom images
		const promptDiv = App.UI.DOM.makeElement('div');
		if ((V.imageChoice === 6 && (V.debugMode === 1 || slave.custom.aiPrompts)) || (V.seeCustomImagesOnly && V.aiCustomImagePrompts)) {
			promptDiv.append(genAIPrompt());
		} else if (V.imageChoice === 6) {
			promptDiv.append(App.UI.DOM.link("Show AI Prompts", f => {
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
				customDiv.append(App.UI.DOM.link("Disable Prompt Customization", f => {
					delete slave.custom.aiPrompts;
					refresh();
				}));
			} else {
				customDiv.append(App.UI.DOM.link("Customize AI Prompts", f => {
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
		el.appendChild(document.createElement('h5')).textContent = `Positive prompt`;
		el.appendChild(document.createElement('kbd')).textContent = prompt.positive();
		el.appendChild(document.createElement('h5')).textContent = `Negative prompt`;
		el.appendChild(document.createElement('kbd')).textContent = prompt.negative();
		el.appendChild(document.createElement('h5')).textContent = `Face prompt`;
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
		el.append(`Assign ${him} a custom pose using OpenPose: `);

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
			note.appendChild(App.UI.DOM.makeElement('kbd', 'resources\\poses'));
			note.append(` folder. Enter the filename without extension in the space provided and press enter. For example, for a file with the path `);
			note.appendChild(App.UI.DOM.makeElement('kbd', `\\bin\\resources\\poses\\standing_devoted.png`));
			note.append(`, choose `);
			note.appendChild(App.UI.DOM.makeElement('kbd', 'PNG'));
			note.append(` then enter `);
			note.appendChild(App.UI.DOM.makeElement('kbd', 'standing_devoted'));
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
							error.textContent = "Unable to fetch the requested resource. Your browser may prohibit local file access, or you may have mistyped the filename.";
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
				` Reset`,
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

		const header = App.UI.DOM.makeElement("div", "Face Replacer", ["bold"]);
		const form = document.createElement("form");
		const instructions = App.UI.DOM.makeElement("div", "Only in Auto1111. Select 3-5 images for best results. Then click \"upload\" to confirm. All images are used for face replacement, the main image will be used for IP-Adapter if you use SD 1.5 or SDXL.", "note");

		const formUpload = document.createElement("input");
		formUpload.type = "file";
		formUpload.accept = "image/*";
		formUpload.id = "headshot-files";
		formUpload.name = "headshot-files";
		formUpload.multiple = true;
		const formSubmit = App.UI.DOM.makeElement("button", "Upload");
		formSubmit.type = "submit";

		const deleteAllButton = App.UI.DOM.makeElement("button", "Delete All");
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
						throw new Error(`Error reading ${name ?? "blob"}. Expected string, but got ${typeof reader.result}`);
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

					if (window.confirm("Are you sure you want to delete this image?")) {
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
				setMainButton.title = "Set as main face image";

				if (pic.isMain) {
					setMainButton.disabled = pic.isMain;
					setMainButton.title = "Main face image";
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
		App.UI.DOM.makeElement('h4', `Image generation AI (eg. Stable Diffusion)`, null),
		App.UI.DOM.generateLinksStrip([
			App.UI.DOM.link("Export an archive of all the current images", async () => {
				if (slave.custom.aiDisplayImageIdx === -1) { return; }
				await App.Art.GenAI.Archiving.downloadCharacter(clone(slave));
			}),
			App.UI.DOM.link("Import an archive and replaces all images", async () => {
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
