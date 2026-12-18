App.Art.GenAI.UI.QueueOverlay = class {
	static toggleVisible = true;
	static generating = false;
	/** @type {Array<number>} */
	static generationHistory = [];
	static MAX_HISTORY = 20;
	static lastProgress = 0;
	/** @type {number | null} */
	static lastProgressTime = null;
	static progressSpeed = 0;
	/** @type {string | null} */
	static imagePreview = null;
	/** @type {number | null} */
	static startTime = null;
	static mainQueueCount = 0;
	static backlogQueueCount = 0;

	static init() {
		// should never happen but remove previous just in case
		const oldQueueOverlay = document.querySelector('.ai-queue-overlay');
		if (oldQueueOverlay) {
			oldQueueOverlay?.remove();
			App.Art.GenAI.sdQueue.unregisterStatusChangeCallback(this.queueChangeCallback);
			App.Art.GenAI.sdQueue.unregisterProgressChangeCallback(this.progressChangeCallback);
			console.warn("QueueOverlay initialized multiple times");
		}

		// Queue container
		this.container = document.createElement("div");
		this.container.classList.add("ai-queue-overlay");
		this.container.innerHTML = `
			<div class="ai-queue-overlay-preview">
				<img class="ai-queue-overlay-preview-img"/>
			</div>
			<div class="ai-queue-overlay-row">
				<div class="ai-queue-overlay-content">
					<div class="ai-queue-overlay-info">
						Queue: <span class="ai-queue-main"></span> | Backlog: <span class="ai-queue-backlog"></span> | ETA: <span class="ai-queue-eta"></span>
					</div>
					<span class="ai-queue-overlay-name"></span>
				</div>
				<button class="ai-queue-interrupt" title="Interrupt generation">\uf410</button>
			</div>
		`;

		document.body.append(this.container);

		// Interrupt button
		this.container.querySelector('.ai-queue-interrupt')?.addEventListener("click", () => {
			App.Art.GenAI.sdQueue.interrupt();
		});

		// Callbacks
		App.Art.GenAI.sdQueue.registerStatusChangeCallback(this.queueChangeCallback);
		App.Art.GenAI.sdQueue.registerProgressChangeCallback(this.progressChangeCallback);
	}

	static updateVisible() {
		const visible = V.aiQueueOverlay === 1 && this.toggleVisible && this.generating;
		this.container?.classList.toggle("visible", visible);
	}

	static toggle(visible) {
		this.toggleVisible = visible;
		this.updateVisible();
	}

	/**
		* @param {ArtQueueState} status
		*/
	// arrow function to keep `this` binding
	static queueChangeCallback = (status) => {
		if (status === null) {
			return;
		}

		this.mainQueueCount = status.mainQueueCount;
		this.backlogQueueCount = status.backlogCount;

		const mainQueueSpan = this.container?.querySelector('.ai-queue-main');
		const backlogSpan = this.container?.querySelector('.ai-queue-backlog');

		if (mainQueueSpan) {
			mainQueueSpan.textContent = String(status.mainQueueCount);
		}

		if (backlogSpan) {
			backlogSpan.textContent = String(status.backlogCount);
		}

		if (status.active && !this.generating) {
			// generation start
			this.startTime = Date.now();
		} else if (!status.active && this.generating) {
			// generation end
			if (this.startTime) {
				// save duration
				const generationTime = Date.now() - this.startTime;
				this.generationHistory.push(generationTime);
				if (this.generationHistory.length > this.MAX_HISTORY) {
					this.generationHistory.shift();
				}
				this.startTime = null;
			}

			this.imagePreview = null;
		}
		this.generating = status.active;

		this.lastProgress = 0;
		this.lastProgressTime = Date.now();

		this.updateSlaveName(App.Art.GenAI.sdQueue.workingOnID);
		this.updatePreview();
		this.updateETA();
		this.updateVisible();
	};

	// arrow function to keep `this` binding
	static progressChangeCallback = (slaveID, progress, imagePreview) => {
		if (slaveID === null) {
			return;
		}

		const now = Date.now();

		if (this.lastProgress !== null && this.lastProgressTime !== null && (this.lastProgress < progress)) {
			this.progressSpeed = (progress - this.lastProgress) / (now - this.lastProgressTime);
			this.lastProgress = progress;
			this.lastProgressTime = now;
		}
		this.imagePreview = imagePreview;

		// Update progress bar
		const percentage = Math.round(this.lastProgress * 100);
		this.container?.style.setProperty("--ai-queue-progress", percentage + "%");

		this.updateSlaveName(slaveID);
		this.updatePreview();
		this.updateETA();
	};

	/**
		* @param {FC.HumanID | null} slaveID
		*/
	static updateSlaveName(slaveID) {
		const generationNameSpan = this.container?.querySelector('.ai-queue-overlay-name');

		if (!generationNameSpan) {
			return;
		}

		if (slaveID === null) {
			generationNameSpan.textContent = "";
			return;
		}

		/** @type {FC.SlaveState | undefined} */
		const slave = getSlave(slaveID);

		const name = slave !== undefined ? SlaveFullName(slave) : `Slave ID: ${slaveID}`;

		// if possible show link
		if (slave && document.body.classList.contains("jump-from-safe")) {
			const link = App.UI.DOM.referenceSlaveWithPreview(slave, name);
			generationNameSpan.replaceChildren(link);
		} else {
			generationNameSpan.textContent = name;
		}
	}

	static updatePreview() {
		const img = this.container?.querySelector(".ai-queue-overlay-preview-img");
		if (img instanceof HTMLImageElement) {
			if (this.imagePreview) {
				img.src = this.imagePreview;
			} else {
				img.src = "";
			}
		}
		this.container?.classList.toggle("preview-available", !!this.imagePreview);
	}

	static updateETA() {
		const totalQueuedItems = this.mainQueueCount + this.backlogQueueCount;
		const totalHistoryTime = this.generationHistory.reduce((sum, time) => sum + time, 0);

		const etaSpan = this.container?.querySelector('.ai-queue-eta');
		if (!etaSpan) {
			return; // should never happen
		}

		if (this.startTime === null) {
			etaSpan.textContent = "Starting...";
			return;
		}

		let etaCurrent = 0;
		if (this.progressSpeed > 0) {
			etaCurrent = (1 - this.lastProgress) / this.progressSpeed;
		}

		let avgTimePerItem = 0;
		if (this.generationHistory.length > 0) {
			avgTimePerItem = totalHistoryTime / this.generationHistory.length;
		}

		const etaQueued = avgTimePerItem * totalQueuedItems;

		etaSpan.textContent = this.formatTime(etaQueued + etaCurrent);
	}

	static formatTime(ms) {
		if (ms < 0) {
			return "???";
		}

		const seconds = Math.floor(ms / 1000);
		const minutes = Math.floor(seconds / 60);
		const hours = Math.floor(minutes / 60);

		if (hours > 0) {
			return `${hours}h ${minutes % 60}m`;
		} else if (minutes > 0) {
			return `${minutes}m ${seconds % 60}s`;
		} else {
			return `${seconds}s`;
		}
	}
};
