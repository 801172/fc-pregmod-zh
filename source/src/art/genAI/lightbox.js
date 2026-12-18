App.Art.GenAI.UI.Lightbox = class {
	/**
	 * @type {FC.SlaveState | null}
	 */
	static slave = null;

	/**
	 * @type {HTMLDivElement | null}
	 */
	static overlay = null;

	static #staticDisplayIndex = -1;
	static #staticImagesCount = 0;

	/**
	 * @type {boolean | null}
	 */
	static #isEventImage = null;

	static #queued = false;

	/**
	 * @type {IntersectionObserver | null}
	 */
	static #thumbObserver = null;

	// arrow function to keep `this` binding
	static onQueueStatus = () => {
		const newQueued = this.slave !== null && App.Art.GenAI.sdQueue.isSlaveQueued(this.slave.ID);

		this.#queued = newQueued;
		this.updateDisabledButtons();
	};

	/**
	 * Returns true if the lightbox is open.
	 * Can be given a slave ID to check if opened with specific slave.
	 * @param {number | null} slaveID ID of slave to check or null to check if any slave is open
	 * @returns {boolean}
	 */
	static isOpen(slaveID = null) {
		const openAtAll = this.overlay !== null && this.overlay?.parentNode !== null;
		if (slaveID === null) {
			return openAtAll;
		} else {
			return openAtAll && this.slave?.ID === slaveID;
		}
	}

	/**
	 * Creates and displays an image lightbox with action buttons and a thumbnail carousel
	 * @param {FC.SlaveState} slave
	 * @param {number} initialStaticIndex - The initial static image index to display. Ignored if reactive caching
	 * @param {string | null} initialSrc - The initial image if known
	 * @param {boolean | null} isEventImage
	 */
	static open(slave, initialStaticIndex, initialSrc, isEventImage) {
		// close previous
		if (this.isOpen()) {
			console.warn("lightbox opened twice, closing previous");
			this.close();
		}

		slave = App.Art.reattachedSlave(slave, isEventImage);
		this.slave = slave;
		this.#isEventImage = isEventImage;

		this.#staticImagesCount = slave.custom.aiImageIds.length;
		const staticLastIndex = this.#staticImagesCount - 1;

		initialStaticIndex = Math.clamp(initialStaticIndex, 0, staticLastIndex);
		this.#staticDisplayIndex = initialStaticIndex;

		const overlay = document.createElement('div');
		overlay.className = 'lightbox-overlay';
		this.overlay = overlay;

		// delete button is disabled when generating to prevent indices from changing
		// in case generation is supposed to replace a specific index
		overlay.innerHTML = `
			<div class="lightbox-main">
				<div class="lightbox-preview-overlay">
					<img src="" alt="Live Preview" class="lightbox-preview-thumb"></img>
					<div class="lightbox-preview-progress-container">
						<div class="lightbox-preview-progress-bar" style="width: 0%;"></div>
					</div>
				</div>

				<div class="lightbox-content" id="lightbox-display">
					<img src="" alt="Image" class="ai-art-image"></img>
				</div>

				<div class="lightbox-sidebar">
					<button class="lightbox-btn" id="lightbox-btn-close" title="Close">
						${App.Art.GenAI.UI.svgs.close}
					</button>
					<button class="lightbox-btn hide-when-reactive" id="lightbox-btn-generate-add" title="Generate (Add)">
						${App.Art.GenAI.UI.svgs.generateAdd}
					</button>
					<button class="lightbox-btn" id="lightbox-btn-generate-replace" title="Generate (Replace)">
						${App.Art.GenAI.UI.svgs.generateReplace}
					</button>
					<button class="lightbox-btn hide-when-reactive" id="lightbox-btn-delete" title="Delete This Image" data-disable-when-queued>
						${App.Art.GenAI.UI.svgs.delete}
					</button>
					<button class="lightbox-btn" id="lightbox-btn-seed" title="Increment Art Seed">
						${App.Art.GenAI.UI.svgs.seed}
					</button>
					<button class="lightbox-btn" id="lightbox-btn-copy-pos" title="Copy Positive Prompt">
						${App.Art.GenAI.UI.svgs.copyPositive}
					</button>
					<button class="lightbox-btn" id="lightbox-btn-copy-neg" title="Copy Negative Prompt">
						${App.Art.GenAI.UI.svgs.copyNegative}
					</button>
					<button class="lightbox-btn hide-when-reactive" id="lightbox-btn-paste" title="Add Image From Clipboard">
						${App.Art.GenAI.UI.svgs.pasteImage}
					</button>
					<button class="lightbox-btn" id="lightbox-btn-download-workflow" title="Download Workflow JSON">
						${App.Art.GenAI.UI.svgs.download}
					</button>
				</div>
			</div>
			<div class="lightbox-carousel hide-when-reactive" id="lightbox-carousel"></div>
		`;

		document.body.appendChild(overlay);

		overlay.classList.toggle("static-caching", V.aiCachingStrategy === 'static');
		overlay.classList.toggle("reactive-caching", V.aiCachingStrategy === 'reactive');

		const displayContainer = /** @type {HTMLDivElement} */ (overlay.querySelector('#lightbox-display'));

		this.#queued = App.Art.GenAI.sdQueue.isSlaveQueued(slave.ID);

		// disable buttons if generating (cant be done with only css)
		this.updateDisabledButtons();

		App.Art.GenAI.sdQueue.registerStatusChangeCallback(this.onQueueStatus);

		// --- Build Carousel & Lazy Loading ---
		if (V.aiCachingStrategy === 'static' && this.#staticImagesCount > 1) {
			const carousel = /** @type {HTMLDivElement} */ (overlay.querySelector('#lightbox-carousel'));

			/**
			 * - key - idx
			 * - value - element
			 * @type {Map<number,HTMLElement>}
			 */
			const queue = new Map();
			/** @type {Set<number>} */
			const loadingIndices = new Set();
			const maxConcurrentLoads = 5;
			let observersInitialized = false;

			const prioritizeLoad = () => {
				// Get all visible items, sorted by distance from display index
				const sortedByDistance = Array.from(queue.entries())
					.sort((a, b) => {
						const idxA = a[0];
						const idxB = b[0];
						const distA = Math.abs(idxA - this.#staticDisplayIndex);
						const distB = Math.abs(idxB - this.#staticDisplayIndex);
						return distA - distB;
					});

				// Load up to maxConcurrentLoads items
				sortedByDistance.forEach((pair, position) => {
					const idx = pair[0];
					const wrapper = pair[1];
					if (loadingIndices.size < maxConcurrentLoads && !loadingIndices.has(idx)) {
						queue.delete(idx);
						loadingIndices.add(idx);

						App.Art.GenAI.staticImageDB.getSlaveImage(slave, idx).then((img) => {
							App.Art.GenAI.UI.ArtManager.setSrc(wrapper, img.data, false);
							App.Art.GenAI.UI.ArtManager.setTitle(wrapper, img.title);
						}).finally(() => {
							loadingIndices.delete(idx);
							prioritizeLoad();
						});
					}
				});
			};

			this.#thumbObserver = new IntersectionObserver((entries, observer) => {
				entries.forEach(entry => {
					if (entry.isIntersecting) {
						const wrapper = /** @type {HTMLElement} */ (entry.target);
						const idxStr = wrapper.dataset.index;
						if (!idxStr) {
							return;
						}
						const idx = parseInt(idxStr, 10);

						queue.set(idx, wrapper);

						observer.unobserve(wrapper);

						if (observersInitialized) {
							prioritizeLoad();
						}
					}
				});
			});

			// Populate carousel with placeholder slots
			for (let i = 0; i < this.#staticImagesCount; i++) {
				const thumbWrapper = document.createElement('div');
				thumbWrapper.classList.add('thumbnail-wrapper');
				thumbWrapper.dataset.index = i.toString();

				thumbWrapper.classList.toggle('active', i === initialStaticIndex);

				const thumbImage = document.createElement('img');
				thumbImage.classList.add("ai-art-image");
				thumbWrapper.appendChild(thumbImage);

				thumbWrapper.addEventListener('click', (e) => {
					e.stopPropagation();
					this.updateStaticCarouselIndex(i);
					const src = thumbImage.getAttribute("src");
					if (src) {
						App.Art.GenAI.UI.ArtManager.setSrc(displayContainer, src, false);
					} else {
						App.Art.GenAI.staticImageDB.getSlaveImage(slave, i).then((img) => {
							App.Art.GenAI.UI.ArtManager.setSrc(displayContainer, img.data, false);
							App.Art.GenAI.UI.ArtManager.setTitle(displayContainer, img.title);
						});
					}
				});

				App.Art.GenAI.UI.ArtManager.setSrc(thumbWrapper, "", false); // for aspect ratio

				carousel?.appendChild(thumbWrapper);
				this.#thumbObserver.observe(thumbWrapper);
			}

			// Horizontal scrolling using mouse wheel
			carousel.addEventListener('wheel', (e) => {
				if (e.deltaY !== 0) {
					e.preventDefault();
					carousel.scrollLeft += e.deltaY;
				}
			});

			// Initialize scroll position to center/show active thumbnail instantly and start loading
			setTimeout(() => {
				if (initialStaticIndex === null) {
					return;
				}

				const activeThumb = /** @type {HTMLElement} */ (carousel.children[initialStaticIndex]);
				if (activeThumb) {
					carousel.scrollLeft = activeThumb.offsetLeft - (carousel.clientWidth / 2) + (activeThumb.clientWidth / 2);
				}

				// Wait a tick to let all observers fire before loading
				requestIdleCallback(() => {
					observersInitialized = true;
					prioritizeLoad();
				}, {timeout: 100});
			}, 0);
		}

		// --- Event Listeners & Actions ---

		// Clicking background or current image closes the lightbox
		displayContainer.addEventListener('click', this.close);

		// Sidebar Action handlers
		overlay.querySelector('#lightbox-btn-close')?.addEventListener('click', this.close);

		overlay.querySelector('#lightbox-btn-generate-add')?.addEventListener('click', () => {
			// TODO: is it correct to always use ArtSizes.LARGE?
			App.Art.GenAI.UI.ArtManager.generate(slave, App.Art.ArtSizes.LARGE, isEventImage, null);
		});

		overlay.querySelector('#lightbox-btn-generate-replace')?.addEventListener('click', () => {
			// TODO: is it correct to always use ArtSizes.LARGE?
			App.Art.GenAI.UI.ArtManager.generate(slave, App.Art.ArtSizes.LARGE, isEventImage, this.#staticDisplayIndex);
		});

		overlay.querySelector('#lightbox-btn-delete')?.addEventListener('click', () => {
			// when generating indices should not change
			if (!App.Art.GenAI.sdQueue.isSlaveQueued(slave.ID)) {
				if (this.#staticImagesCount > 0) {
					App.Art.GenAI.UI.ArtManager.staticSpecific.delete(slave, this.#staticDisplayIndex, isEventImage).then(() => {
						App.Art.GenAI.UI.ArtManager.staticSpecific.refresh(slave, isEventImage);

						// if there are still images reopen lightbox
						if (V.aiCachingStrategy === 'static' && slave.custom.aiImageIds.length > 0) {
							// reload lightbox (bounds check not needed because open() clamps it)
							this.reopen(this.#staticDisplayIndex);
						} else {
							// no images to show
							this.close();
						}
					});
				}
			}
		});

		overlay.querySelector('#lightbox-btn-seed')?.addEventListener('click', () => {
			slave = App.Art.reattachedSlave(slave, isEventImage);
			slave.natural.artSeed++;
			if (slave.natural.artSeed >= (10 ** 14)) {
				slave.natural.artSeed = 0;
			}

			// TODO: if current passage shows seed somewhere it needs to be refreshed
		});

		overlay.querySelector('#lightbox-btn-copy-pos')?.addEventListener('click', () => {
			const prompt = buildPrompt(slave);
			navigator.clipboard.writeText(prompt.positive()).then(() => {
				console.log('Copied positive prompt.');
			});
		});

		overlay.querySelector('#lightbox-btn-copy-neg')?.addEventListener('click', () => {
			const prompt = buildPrompt(slave);
			navigator.clipboard.writeText(prompt.negative()).then(() => {
				console.log('Copied negative prompt.');
			});
		});

		overlay.querySelector('#lightbox-btn-paste')?.addEventListener('click', async () => {
			globalThis.getImageFromClipboard()?.then(async (imageData) => {
				const imageId = await App.Art.GenAI.staticImageDB.putImage({data: imageData, week: V.week});
				slave.custom.aiImageIds.push(imageId);
				slave.custom.aiDisplayImageIdx = slave.custom.aiImageIds.indexOf(imageId);

				// refresh
				this.reopen(slave.custom.aiImageIds.length - 1);
			});
		});

		overlay.querySelector('#lightbox-btn-download-workflow')?.addEventListener('click', async () => {
			let settings = await App.Art.GenAI.sdClient.buildStableDiffusionSettings(slave, V.aiSamplingSteps);
			if (V.aiUserInterface === 1) {
				// include only the prompt (without the client id) to allow loading straight into comfyui
				settings = settings?.prompt;
			}
			const body = JSON.stringify(settings);
			const file = new Blob([body], {type: 'application/json'});
			const link = document.createElement("a");
			link.href = URL.createObjectURL(file);
			link.download = "workflow.json";
			link.click();
			URL.revokeObjectURL(link.href);
		});

		// Load initial image status immediately
		if (V.aiCachingStrategy === 'static') {
			this.updateStaticCarouselIndex(this.#staticDisplayIndex);
			if (initialSrc) {
				App.Art.GenAI.UI.ArtManager.setSrc(displayContainer, initialSrc, false);
			} else if (initialStaticIndex !== null) {
				App.Art.GenAI.staticImageDB.getSlaveImage(this.slave, initialStaticIndex).then((img) => {
					App.Art.GenAI.UI.ArtManager.setSrc(displayContainer, img.data, false);
					App.Art.GenAI.UI.ArtManager.setTitle(displayContainer, img.title);
				});
			}
		} else {
			App.Art.GenAI.UI.ArtManager.setSrc(displayContainer, initialSrc, false);
		}
	}

	/**
		* Closes any open lightbox
		*/
	// arrow function to keep `this` binding
	static close = () => {
		this.overlay?.remove();
		this.overlay = null;
		this.#thumbObserver?.disconnect();
		this.#thumbObserver = null;
		this.slave = null;
		App.Art.GenAI.sdQueue.unregisterStatusChangeCallback(this.onQueueStatus);
	};

	/**
		* Reopens the lightbox with same slave
		* @param {number | null} staticIndex New static image index to open or null to keep same
		* @param {string | null} src The initial image if known
		*/
	static reopen(staticIndex = null, src = null) {
		if (staticIndex == null) {
			staticIndex = this.#staticDisplayIndex;
		}
		const isEventImage = this.#isEventImage;
		let slave = this.slave;

		this.close();

		if (slave) {
			slave = App.Art.reattachedSlave(slave, isEventImage);
			this.open(slave, staticIndex, src, isEventImage);
		}
	}

	/**
		* Updates the static carousel index and synchronizes the active thumbnail state.
		* @param {number} staticIndex - The index of the carousel item to set as active
		*/
	static updateStaticCarouselIndex(staticIndex) {
		this.#staticDisplayIndex = staticIndex;

		// Update thumbnail active states
		this.overlay?.querySelectorAll('.thumbnail-wrapper').forEach((thumb, idx) => {
			thumb.classList.toggle('active', idx === staticIndex);
		});
	}

	/**
		* Updates the disabled status of any element with attribute `data-disable-when-queued`
		* based on `AIArtLightbox.#queued`
		*/
	static updateDisabledButtons() {
		this.overlay?.querySelectorAll('[data-disable-when-queued]').forEach((element) => {
			if ('disabled' in element) {
				element.disabled = this.#queued;
			}
		});
	}


	/**
		* Updates progress indicator and image preview
		* @param {number} progress
		* @param {string | null} newImagePreview
		*/
	static setProgress(progress, newImagePreview) {
		const previewOverlay = this.overlay?.querySelector('.lightbox-preview-overlay');
		if (previewOverlay instanceof HTMLElement) {
			if (progress === 0) {
				previewOverlay.style.display = 'none';
			} else {
				previewOverlay.style.display = 'flex';
			}
		}

		const previewImg = this.overlay?.querySelector('.lightbox-preview-thumb');
		if (previewImg instanceof HTMLImageElement) {
			previewImg.src = newImagePreview ?? "";

			if (newImagePreview) {
				previewImg.style.display = 'flex';
			} else {
				previewImg.style.display = 'none';
			}
		}

		const previewProgress = this.overlay?.querySelector('.lightbox-preview-progress-bar');
		if (previewProgress instanceof HTMLElement) {
			previewProgress.style.width = `${progress * 100}%`;
		}
	}
};
