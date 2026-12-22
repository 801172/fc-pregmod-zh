/**
 * @typedef {object} App.Art.GenAI.StaticImage
 * @property {number} id
 * @property {number} week
 * @property {string} data
 */

/**
 * @typedef {object} App.Art.GenAI.StaticTitledImage
 * @property {number} id
 * @property {number} week
 * @property {string} data
 * @property {string} title
 */

App.Art.GenAI.staticImageDB = (function() {
	/** @type {IDBDatabase} */
	let db;

	let initialized = false;
	async function waitForInit() {
		const sleep = () => new Promise(r => setTimeout(r, 10));
		while (!initialized) {
			await sleep();
		}
	}

	/**
	 * Create an IndexedDB and initialize objectStore if it doesn't already exist.
	 * @returns {Promise<IDBDatabase>} Promise object that resolves with the opened database
	 */
	async function createDB() {
		return new Promise((resolve, reject) => {
			const request = indexedDB.open('AIImages', 1);

			request.onerror = function() {
				console.log('无法打开数据库');
				reject('无法打开数据库');
				initialized = true; // stop waiting and just fail any pending operations
			};

			request.onsuccess = function() {
				console.log('数据库已成功打开');
				db = request.result;
				initialized = true; // stop waiting and process pending operations
				resolve(db);
			};

			/**
			 * Creates or upgrades the IndexedDB object stores
			 * @param {IDBVersionChangeEvent} e
			 * @returns {void}
			 */
			request.onupgradeneeded = function(e) {
				// @ts-ignore
				let db = e.target.result;
				db.createObjectStore('images', {keyPath: 'id', autoIncrement: true});
			};
		});
	}

	/**
	 * Add an image to the IndexedDB
	 * @param {App.Art.GenAI.StaticImage} imageData - The image data to store
	 * @returns {Promise<number>} Promise object that resolves with the ID of the stored image
	 */
	async function putImage(imageData) {
		await waitForInit();
		return new Promise((resolve, reject) => {
			let transaction = db.transaction(['images'], 'readwrite');
			let objectStore = transaction.objectStore('images');

			let request = objectStore.put(imageData);

			request.onsuccess = function() {
				resolve(Number(request.result));
			};

			transaction.oncomplete = function() {
				console.log('事务完成：数据库修改已完成。');
			};

			transaction.onerror = function() {
				console.log('由于错误，交易未开启');
				reject('由于错误，交易未开启');
			};
		});
	}

	/**
	 * Get an image from the IndexedDB
	 * @param {number} id - The ID of the image to retrieve
	 * @returns {Promise<App.Art.GenAI.StaticImage>} Promise object that resolves with the retrieved image data
	 */
	async function getImage(id) {
		await waitForInit();
		return new Promise((resolve, reject) => {
			const transaction = db.transaction(['images'], 'readonly');
			const objectStore = transaction.objectStore('images');
			const request = objectStore.get(id);

			request.onsuccess = function() {
				if (request.result === undefined) {
					reject(new Error(`数据库中未找到 ID 为 ${id} 的图片。`));
				} else {
					resolve(request.result);
				}
			};

			request.onerror = function() {
				reject(new Error(`无法获取ID为${id}的图片`));
			};
		});
	}

	/**
	 * @param {FC.SlaveState} slave - The slave whose image to fetch
	 * @param {number} index - The index of the image
	 * @returns {Promise<App.Art.GenAI.StaticTitledImage | null>} Promise object that resolves with the src for image
	 */
	async function getSlaveImage(slave, index) {
		if (index < 0) {
			return null;
		}

		const imageDbId = slave.custom.aiImageIds[index];

		if (imageDbId === undefined) {
			return null;
		}

		try {
			/**
			 * @type {App.Art.GenAI.StaticImage}
			 */
			const imageData = await App.Art.GenAI.staticImageDB.getImage(imageDbId);
			return  {
				...imageData,
				title: `${index + 1}/${slave.custom.aiImageIds.length}${imageData.week ? " Week " + imageData.week: ""}`
			};
		} catch (e) {
			console.error("渲染AI艺术时出错： " + e);
			return null;
		}
	}

	/**
	 * Remove an image from the IndexedDB
	 * @param {number} id - The ID of the image to remove
	 */
	async function removeImage(id) {
		await waitForInit();
		return new Promise((resolve, reject) => {
			let transaction = db.transaction(['images'], 'readwrite');
			let objectStore = transaction.objectStore('images');

			let request = objectStore.delete(id);
			request.onsuccess = function() {
				resolve();
			};
		});
	}

	/**
	 * Purge all the images from DB
	 */
	async function clear() {
		await waitForInit();
		return new Promise((resolve, reject) => {
			let transaction = db.transaction(['images'], 'readwrite');
			let objectStore = transaction.objectStore('images');

			let request = objectStore.clear();
			request.onsuccess = function() {
				resolve();
			};
		});
	}

	/**
	 * Count the images currently in the DB
	 * @returns {Promise<string>}
	 */
	async function sizeInfo() {
		await waitForInit();
		const count = await new Promise((resolve) => {
			let transaction = db.transaction(['images'], 'readonly');
			let objectStore = transaction.objectStore('images');

			let request = objectStore.count();
			request.onsuccess = function() {
				resolve(request.result);
			};
		});

		let sizeEstimate;
		// Navigator.storage not supported in all browsers
		try {
			if ("storage" in navigator && typeof navigator.storage.estimate === "function") {
				// Total memory usage of this origin
				const estimate = await navigator.storage.estimate();
				sizeEstimate = (estimate.usage / 1024 / 1024).toFixed(2) + "MB";
			}
		} catch (e) {
			console.error(e);
		}

		return `${count} 图片 ${sizeEstimate ? ` (${sizeEstimate})` : ''}`;
	}

	/**
	 * Returns alls the indexes in the indexedDB.
	 * @returns {Promise<number[]>}
	 */
	async function getIndexesList() {
		await waitForInit();
		return new Promise((resolve, reject) => {
			const transaction = db.transaction(['images'], 'readonly');
			const objectStore = transaction.objectStore('images');
			const request = objectStore.getAllKeys();

			request.onsuccess = function() {
				if (request.result === undefined) {
					reject(new Error(`检索索引列表时出错。`));
				} else {
					resolve(request.result);
				}
			};

			request.onerror = function() {
				reject(new Error(`无法获取索引列表`));
			};
		});
	}

	return {
		createDB,
		putImage,
		getImage,
		getSlaveImage,
		removeImage,
		clear,
		sizeInfo,
		getIndexesList
	};
})();

App.Art.GenAI.staticImageDB.createDB();
