App.Art.GenAI.UI.ArtManager = class {
	/**
	 * Slave ids and a set of containers that should have the same image
	 * @type {Map<FC.HumanID,Set<HTMLElement>>}
	 */
	static visibleIdenticalContainers = new Map();

	/**
	 * Slave objects and their event containers
	 * @type {Map<FC.SlaveState,HTMLElement>}
	 */
	static visibleEventContainers = new Map();

	/**
	 * All containers that are visible
	 * @type {Set<HTMLElement>}
	 */
	static visibleContainers = new Set();

	/**
	 * @type {Set<HTMLElement>}
	 */
	static loadedContainers = new Set();

	// TODO: make configurable
	static NOT_VISIBLE_CONTAINERS_KEPT_LOADED = 20;

	/**
	 * Mark a container as visible
	 * @param {FC.SlaveState} slave
	 * @param {boolean} isEventImage
	 * @param {HTMLElement} container
	 */
	static containerVisible(slave, isEventImage, container) {
		if (!this.visibleIdenticalContainers.has(slave.ID)) {
			this.visibleIdenticalContainers.set(slave.ID, new Set());
		}

		// when not an event image its safe to assume that all images of slave are the same
		// so they are grouped together for optimization
		// if image is event image multiple images can have the same slave id but different slaves
		this.visibleContainers.add(container);
		if (isEventImage) {
			this.visibleEventContainers.set(slave, container);
		} else {
			this.visibleIdenticalContainers.get(slave.ID)?.add(container);
		}
	}

	/**
	 * Mark a container as no longer visible
	 * @param {HTMLElement} container
	 */
	static containerNotVisible(container) {
		this.visibleContainers.delete(container);
		this.visibleIdenticalContainers.forEach((containers) => {
			containers.delete(container);
		});
		this.visibleEventContainers.forEach((c, slave) => {
			if (container === c) {
				this.visibleEventContainers.delete(slave);
			}
		});
	}

	/**
	 * Updates container child image to show src or error with correct aspect ratio.
	 * @param {HTMLElement} container - A parent of the image.
	 * @param {string | null} src - The image to load, empty string to unload, or null to trigger the error state.
	 * @param {boolean} autoUnload - When true, images that are off‑screen are unloaded automatically if too many hidden images are loaded. Defaults to true.
	 */
	static setSrc(container, src, autoUnload = true) {
		const img = container.querySelector('img');
		const defaultAspectRatio = (V?.aiWidth ?? 1) / (V?.aiHeight ?? 1);

		if (!img) {
			return;
		}

		container.classList.toggle("image-failed-to-load", src === null);
		container.classList.toggle("image-blank", src === "");

		if (src) {
			img.src = src;
			img.onload = () => {
				img.style.aspectRatio = 'auto';
			};
			img.style.backgroundColor = '';

			if (autoUnload) {
				this.loadedContainers.add(container);
			}
		} else {
			img.src = "";
			img.style.aspectRatio = defaultAspectRatio.toString();
			img.onload = null;

			this.loadedContainers.delete(container);
		}

		// unload old images
		const max = this.NOT_VISIBLE_CONTAINERS_KEPT_LOADED ?? 0;
		if (max > 0) {
			const loaded = this.loadedContainers;
			const visible = this.visibleContainers;
			const loadedNotVisible = [...loaded].filter(x => !visible.has(x));
			if (loadedNotVisible.length > max) {
				const oldestContainer = loadedNotVisible[0];
				this.setSrc(oldestContainer, ""); // unload
			}
		}
	}

	/**
		* Finds relevant containers for slave image and updates them with `src`
		* @param {FC.SlaveState} slave slave to update (can be temporary copy)
		* @param {string | null} src
		* @param {boolean | null} isEventImage
		*/
	static setSrcAll(slave, src, isEventImage) {
		if (isEventImage) {
			const container = this.visibleEventContainers.get(slave);
			if (container) {
				this.setSrc(container, src);
			}
		} else {
			this.visibleIdenticalContainers.get(slave.ID)?.forEach((container) => {
				this.setSrc(container, src);
			});
		}
	}

	/**
	 * Updates container child image to show title
	 * @param {HTMLElement} container - A parent of the image.
	 * @param {string | null} title - The title to set.
	 */
	static setTitle(container, title) {
		const img = container.querySelector('img');

		if (!img) {
			return;
		}

		if (title) {
			img.title = title;
		}
	}

	/**
	 * Finds relevant containers for slave image and updates them with `title`
	 * @param {FC.SlaveState} slave slave to update (can be temp copy)
	 * @param {string | null} title - The title to set.
	 * @param {boolean | null} isEventImage
	 */
	static setTitleAll(slave, title, isEventImage) {
		if (isEventImage) {
			const container = this.visibleEventContainers.get(slave);
			if (container) {
				this.setTitle(container, title);
			}
		} else {
			this.visibleIdenticalContainers.get(slave.ID)?.forEach((container) => {
				this.setTitle(container, title);
			});
		}
	}

	static reactiveSpecific = {
		/**
			* @param {FC.SlaveState} slave
			* @param {string} imageSrc
			* @param {string} eventId
			* @param {boolean} isEventImage
			*/
		setImage: async (slave, imageSrc, eventId, isEventImage) => {
			slave = App.Art.reattachedSlave(slave, isEventImage);

			this.setSrcAll(slave, imageSrc, isEventImage);
			if (App.Art.GenAI.UI.Lightbox.isOpen(slave.ID)) {
				App.Art.GenAI.UI.Lightbox.reopen(null, imageSrc);
			}
		},
		/**
			* @param {FC.SlaveState} slave
			* @param {App.Art.ArtSizes} imageSize
			* @param {boolean | null} isEventImage
			* @param {Partial<App.Art.GenAI.GetImageOptions>} [options] Options
			*/
		refresh: (slave, imageSize, isEventImage, options) => {
			if (isEventImage === null) {
				isEventImage = false;
			}

			slave = App.Art.reattachedSlave(slave, isEventImage);

			/** @type {App.Art.GenAI.GetImageOptions} */
			const effectiveOptions = {
				action: 'overview',
				size: imageSize,
				forceRegenerate: false,
				isEventImage: isEventImage || false,
				...options
			};

			App.Art.GenAI.reactiveImageDB.getImage([slave], effectiveOptions)
				.then((/** @type {(App.Art.GenAI.EventStore.Entry & { data: App.Art.GenAI.EventStore.OverviewData} | undefined)} */ imageData) => {
					if (!imageData) {
						return;
					}

					this.reactiveSpecific.setImage(slave, imageData?.data?.images?.lowRes, imageData?.id?.toString() || `unknownId-${Math.random()}`, isEventImage);
				})
				.catch(e => console.error("Unexpected refresh error", e));
		}
	};

	static staticSpecific = {
		/**
			* @param {FC.SlaveState} slave
			* @param {number | null} index
			* @param {boolean | null} isEventImage
			*/
		generate: (slave, index, isEventImage) => {
			slave = App.Art.reattachedSlave(slave, isEventImage);
			App.Art.GenAI.staticCache.updateSlave(slave, index, isEventImage)
				.catch(error => {
					console.error(error?.message || error);
				})
				.finally(() => {
					this.staticSpecific.refresh(slave, isEventImage);
					if (App.Art.GenAI.UI.Lightbox.isOpen(slave.ID)) {
						App.Art.GenAI.UI.Lightbox.reopen();
					}
				});
		},
		/**
			*
			* @param {FC.SlaveState} slave
			* @param {boolean | null} isEventImage
			*/
		refresh: (slave, isEventImage) => {
			slave = App.Art.reattachedSlave(slave, isEventImage);
			if (slave.custom.aiImageIds.length !== 0) {
				App.Art.GenAI.staticImageDB.getSlaveImage(slave, slave.custom.aiDisplayImageIdx)
					.then((img) => {
						this.setSrcAll(slave, img.data, isEventImage);
						this.setTitleAll(slave, img.title, isEventImage);
					});
			} else {
				this.setSrcAll(slave, "", isEventImage);
			}
		},
		/**
			*
			* @param {FC.SlaveState} slave
			* @param {number} idx
			* @param {boolean | null} isEventImage
			*/
		delete: async (slave, idx, isEventImage) => {
			slave = App.Art.reattachedSlave(slave, isEventImage);
			const deletionId = slave.custom.aiImageIds[idx];
			const lastIndexDisplayed = slave.custom.aiDisplayImageIdx === (slave.custom.aiImageIds.length - 1);
			try {
				await App.Art.GenAI.staticImageDB.removeImage(deletionId);
			} catch (e) {
				// it's valid to delete an image that can't be fetched (maybe the browser data is cleared or whatever)
			}
			slave.custom.aiImageIds = [...slave.custom.aiImageIds.slice(0, idx), ...slave.custom.aiImageIds.slice(idx + 1)];
			if (slave.custom.aiImageIds.length === 0) {
				slave.custom.aiDisplayImageIdx = -1;
			} else if (slave.custom.aiDisplayImageIdx !== 0) {
				if (lastIndexDisplayed) {
					slave.custom.aiDisplayImageIdx--;
				}
			}
		},
		/**
			*
			* @param {FC.SlaveState} slave
			* @param {number} offset
			* @param {boolean | null} isEventImage
			*/
		offsetDisplayImage: (slave, offset, isEventImage) => {
			slave = App.Art.reattachedSlave(slave, isEventImage);
			if (slave.custom.aiImageIds.length < 2) {
				// offset will do nothing
				return;
			}
			const length = slave.custom.aiImageIds.length;

			let newIdx = slave.custom.aiDisplayImageIdx + offset;
			newIdx = ((newIdx % length) + length) % length; // wrap around if outside range

			slave.custom.aiDisplayImageIdx = newIdx;
			this.staticSpecific.refresh(slave, isEventImage);
		},
	};

	/**
		* Start generation for new slave image
		* @param {FC.SlaveState} slave
		* @param {App.Art.ArtSizes} imageSize
		* @param {boolean | null} isEventImage
		* @param {number | null} index index of static image to replace or null for a new image. Ignored if caching is 'reactive'.
		*/
	static generate(slave, imageSize, isEventImage, index) {
		slave = App.Art.reattachedSlave(slave, isEventImage);

		if (V.aiCachingStrategy === 'reactive') {
			this.reactiveSpecific.refresh(slave, imageSize, isEventImage, {forceRegenerate: true});
		} else { // static
			if (slave.custom.aiImageIds.length === 0) {
				// if there is no current image, go ahead and add a new one
				this.staticSpecific.generate(slave, null, isEventImage);
			} else {
				this.staticSpecific.generate(slave, index, isEventImage);
			}
		}
	}

	// TODO: is imageSize needed?
	// TODO: use visibleIdenticalContainers and eventContainers instead of isEventImage?
	static refreshImage(slave, imageSize, isEventImage) {
		if (V.aiCachingStrategy === 'reactive') {
			this.reactiveSpecific.refresh(slave, imageSize, isEventImage);
		} else { // static
			if (V.aiAutoGen && slave.custom.aiImageIds.length === 0) {
				// if there is no current image, go ahead and add a new one
				this.staticSpecific.generate(slave, null, isEventImage);
			} else {
				this.staticSpecific.refresh(slave, isEventImage);
			}
		}
	}
};
