/** <<SlaveArt>> SugarCube macro. For parameter details see {@link App.Art.SlaveArtElement} */
Macro.add("SlaveArt", {
	handler() {
		if (typeof (this.args[0]) === "string") {
			// reparse first argument if it still contains Sugarcube code
			this.args[0] = Scripting.evalTwineScript(this.args[0]);
		}
		// @ts-ignore - macro argument forwarding breaks typechecking
		this.output.append(App.Art.SlaveArtElement(...this.args));
	}
});

/**
 * @enum {number}
 */
App.Art.ArtSizes = {
	/** Tiny, left. Example: facilities */
	TINY: 0,
	/** Small, left. Example: lists. */
	SMALL: 1,
	/** Medium, right. Example: random events. */
	MEDIUM: 2,
	/** Large, right. Example: long slave description. */
	LARGE: 3,
	/** Jank stuff, todo replace with proper enum system */
	0: 0,
	1: 1,
	2: 2,
	3: 3
};

/**
 * If the actor is the PC then we convert them into a slave and change any variables that are needed.
 * The returned object is potentially a clone. Do not attempt to change the returned object, doing so may lose changes!
 * @param {FC.HumanState} actor
 * @returns {FC.SlaveState}
 */
App.Art.humanToArtSlave = (actor) => {
	if (actor.ID === SID.PC) {
		let slave = App.Entity.HumanState.ConvertToSlaveState(actor);
		slave.devotion = 100;
		slave.trust = 100;
		slave.ID = -111111; // ID of -1 makes AI art gen fail
		slave.custom = V.PC.custom; // makes sure image caching happens
		return slave;
	} else {
		return /** @type {FC.SlaveState} */ (actor);
	}
};

App.Art.SlaveArtBatch = class {
	/** Prepare to render art in the same format for multiple slaves within a single passage context.
	 * Do not persist this object across passage contexts.
	 * @param {Iterable<number>} artSlaveIDs
	 * @param {number} artSize Image size/center:
	 * * 3: Large, right. Example: long slave description.
	 * * 2: Medium, right. Example: random events.
	 * * 1: Small, left. Example: lists.
	 * * 0: Tiny, left. Example: facilities
	 * @param {number} [UIDisplay] (optional, only used by legacy art): icon UI Display for vector art, 1 for on
	 */
	constructor(artSlaveIDs, artSize, UIDisplay) {
		// store parameters we'll potentially need for every slave
		this._artSize = artSize;
		this._UIDisplay = UIDisplay;
		// initialize the batch map for use by the renderers
		this._slaveArtBatch = new Map();
		for (const id of artSlaveIDs) {
			this._slaveArtBatch.set(id, {});
		}
	}

	/** Write preamble for batch render (must be done before rendering any slave).
	 * This should include at minimum a single large <style> block containing the styles for all the slaves, since spreading those out stalls the styler multiple times.
	 * It might also include a set of reusable image components shared between multiple slaves, to reference later via href.
	 * @returns {DocumentFragment|HTMLElement}
	 */
	writePreamble() {
		let frag = document.createDocumentFragment();

		let preambleFunc = null;
		const batchImageChoice = App.Art.effectiveImageChoice();
		if (batchImageChoice === 1) {
			preambleFunc = (slave) => App.Art.makeVectorArtStyle(slave, this._artSize);
		} else if (batchImageChoice === 3) {
			preambleFunc = (slave) => App.Art.revampedVectorArtStyles(slave);
		}

		if (preambleFunc && this._slaveArtBatch.size > 0) {
			let styles = [];
			// collect style information for all slaves
			for (const [slaveID, params] of this._slaveArtBatch) {
				const slave = App.Art.humanToArtSlave(getHuman(slaveID));
				if (slave) {
					const {styleClass, styleCSS} = preambleFunc(slave);
					params.displayClass = styleClass;
					styles.push(styleCSS);
				}
			}
			// output one bloody giant style tag with all the style information
			let st = document.createElement("style");
			st.innerHTML = styles.join('\n');
			frag.appendChild(st);
		}

		// otherwise write nothing, an empty fragment is fine
		return frag;
	}

	/** Render art for a single slave after having called prepareBatchRender.
	 * For built-in vector art, this can offer very large performance benefits over calling SlaveArtElement for every slave.
	 * @param {FC.HumanState} slave
	 * @returns {DocumentFragment|HTMLElement}
	 */
	render(slave) {
		const artSlave = App.Art.humanToArtSlave(slave);
		// always render custom art as-is
		if (artSlave.custom.image !== null && artSlave.custom.image.filename !== "") {
			return App.Art.customArtElement(artSlave.custom.image, this._artSize);
		}

		if (!V.seeCustomImagesOnly) {
			const slaveData = this._slaveArtBatch.get(artSlave.ID);

			if (slaveData) {
				// perform "one of batch" rendering for supported formats
				const renderImageChoice = App.Art.effectiveImageChoice();
				if (renderImageChoice === 1) { /* VECTOR ART BY NOX/DEEPMURK */
					if (slaveData.displayClass) {
						return App.Art.vectorArtElement(artSlave, this._artSize, slaveData.displayClass);
					} else {
						console.error(`Batch data unavailable for slave ID ${artSlave.ID}; ensure the slave ID is valid and preamble was written. Falling back to single-slave renderer.`);
					}
				} else if (renderImageChoice === 3) { /* VECTOR ART REVAMP*/
					if (slaveData.displayClass) {
						return App.Art.revampedVectorArtElement(artSlave, slaveData.displayClass);
					} else {
						console.error(`Batch data unavailable for slave ID ${artSlave.ID}; ensure the slave ID is valid and preamble was written. Falling back to single-slave renderer.`);
					}
				}

				// or render directly for unsupported formats
				return App.Art.SlaveArtElement(artSlave, this._artSize, this._UIDisplay);
			}
			// definitely an error, but we can handle this...just redirect to the standard single-slave renderer
			console.error(`Requested batch render of slave ID ${artSlave.ID} which was not present in the initialization vector. Falling back to single-slave renderer.`);
			return App.Art.SlaveArtElement(artSlave, this._artSize, this._UIDisplay);
		}

		return new DocumentFragment();
	}
};

/**
 * @param {FC.HumanState} slave Slave
 * @param {number} artSize Image size/center:
 * * 3: Large, right. Example: long slave description.
 * * 2: Medium, right. Example: random events.
 * * 1: Small, left. Example: lists.
 * * 0: Tiny, left. Example: facilities
 * @param {number} [UIDisplay] (optional, only used by legacy art): icon UI Display for vector art, 1 for on
 * @param {boolean | null} isEventImage Whether the image will be used again in the future (only used for V.imageChoice 6)
 * @returns {DocumentFragment|HTMLElement}
 */
/**
 * The NoX/Deepmurk packs, the rendered image pack and the AI pack all load their assets from an external
 * resources folder, which is not shipped with the standalone build. The revamped embedded vector pack is
 * the only pack whose every layer is baked into the html, so use it unless the player explicitly opts into
 * the external packs.
 * @returns {number} the imageChoice value to actually render with
 */
App.Art.effectiveImageChoice = function() {
	return V.imageChoice;
};

App.Art.SlaveArtElement = function(slave, artSize, UIDisplay, isEventImage = null) {
	const artSlave = App.Art.humanToArtSlave(slave);
	const imageChoice = App.Art.effectiveImageChoice();
	if (artSlave.custom.image !== null && artSlave.custom.image.filename !== "") {
		return App.Art.customArtElement(artSlave.custom.image, artSize);
	} else if (imageChoice === 1) { /* VECTOR ART BY NOX/DEEPMURK */
		return App.Art.vectorArtElement(artSlave, artSize);
	} else if (imageChoice === 2) { /* VECTOR ART BY NOX - Pregmod Legacy Version */
		return App.Art.legacyVectorArtElement(artSlave, UIDisplay);
	} else if (imageChoice === 3) { /* VECTOR ART REVAMP*/
		return App.Art.revampedVectorArtElement(artSlave);
	} else if (imageChoice === 4) { /* Elohiem's Webgl */
		return App.Art.webglArtElement(artSlave, artSize);
	} else if (imageChoice === 5) { /* RENDERED IMAGES BY SHOKUSHU */
		return App.Art.renderedArtElement(artSlave, artSize);
	} else if (imageChoice === 6) { /* AI GENERATED IMAGES */
		return App.Art.aiArtElement(artSlave, artSize, isEventImage);
	}
	throw new Error(`imageChoice ${imageChoice} 超出范围`);
};

/**
 * Add art-pack specific css, needs to be updated when options change
 * @param newState
 */
App.Art.setDynamicCSS = function(newState) {
	if (newState.imageChoice === 4) { /* Elohiem's Webgl */
		const width = 300 * newState.setImageSize;
		const height = 530 * newState.setImageSize;

		App.Art.dynamicCSS.innerHTML = '.tinyImg { height: 120px; width: 120px }\n';
		App.Art.dynamicCSS.innerHTML += '.smlImg { height: 150px; width: 150px }\n';
		App.Art.dynamicCSS.innerHTML += '.medImg { height: 300px; width: 300px }\n';

		App.Art.dynamicCSS.innerHTML += '.lrgRender:not(.custom) { height: ' + height + 'px; width: ' + width + 'px;}\n';
		App.Art.dynamicCSS.innerHTML += '.lrgRender > img { margin-left: auto; height: 530px; width: auto }\n';
	} else {
		App.Art.dynamicCSS.innerHTML = '';
	}
};

/**
 * Add empty style sheet for art-pack specific css
 */
(function() {
	App.Art.dynamicCSS = document.createElement('style');
	App.Art.dynamicCSS.type = 'text/css';
	document.head.appendChild(App.Art.dynamicCSS);
})();

/**
 * @param {string} event
 * @param {number} message
 * @returns {void}
 */
App.Art.errorHandler = function(event, message) {
	switch (message) {
		case 0:
			App.Art.webglErrorMessage = "Success";
			break;
		case 1:
			App.Art.webglErrorMessage = "启动 WebGL 引擎失败。";
			break;
		case 2:
			App.Art.webglErrorMessage = "Could not find art assets.";
			break;
		case 3:
			App.Art.webglErrorMessage = "Version mismatch.\n使用游戏选项中的链接更新资源。";
			break;
	}

	// fire event to art elements
	let containers = document.getElementsByClassName("artContainer");
	for (let i = 0; i < containers.length; i++) {
		containers[i].dispatchEvent(new Event(event));
	}
};

App.Art.isWebglArtDisplayed = function() {
	return (V.seeImages > 0 && !V.seeCustomImagesOnly && V.imageChoice === 4 && App.Art.webglErrorMessage == "Success")
}

App.Art.webglInitialize = function() {
	let loadLockID = LoadScreen.lock();

	let script = document.createElement("script");
	script.onload = function() {
		try {
			// load model/morphs/textures assets
			let sceneData = App.Art.sceneGetData();
			App.Art.sceneGetData = function() { };
			// load default dictionary containing camera/light/morph/material values
			let scene = App.Art.sceneGetParams();
			scene.lockView = false;
			scene.resetView = false;
			scene.faceView = false;
			scene.inspectView = false;

			App.Art.defaultScene = JSON.parse(JSON.stringify(scene));

			// start Webgl engine, textures are streamed asynchronously
			App.Art.engine = new App.Art.Engine();
			App.Art.engine.bind(sceneData, scene, "resources/webgl/");
			App.Art.engineReady = true;

			// when ready, fire event to art elements to start rendering
			App.Art.errorHandler("engineLoaded", 0);
			LoadScreen.unlock(loadLockID);
		} catch (e) {
			App.Art.errorHandler("engineFailed", 1);
			LoadScreen.unlock(loadLockID);
		}
	};
	script.onerror = function() {
		App.Art.errorHandler("engineFailed", 2);
		LoadScreen.unlock(loadLockID);
	};
	script.src = "resources/webgl/scene1/scene1.js";

	let settings = document.createElement("script");
	settings.onload = function() {
		try {
			document.head.appendChild(script);
		} catch (e) {
			App.Art.errorHandler("engineFailed", 1);
			LoadScreen.unlock(loadLockID);
		}
	};
	settings.onerror = function() {
		App.Art.errorHandler("engineFailed", 2);
		LoadScreen.unlock(loadLockID);
	};
	settings.src = "resources/webgl/scene1/settings.json";

	// asynchronously load webgl assets if present
	let load = document.createElement("script");
	load.onload = function() {
		App.Art.outfitBundles = App.Art.getOutfitBundlesData();

		// but only if version is correct
		if (App.Art.version === "2.1.1") {
			document.head.appendChild(settings);
		} else {
			App.Art.errorHandler("engineFailed", 3);
			LoadScreen.unlock(loadLockID);
		}
	};
	load.onerror = function() {
		App.Art.errorHandler("engineFailed", 2);
		LoadScreen.unlock(loadLockID);
	};
	load.src = "resources/webgl/load.js";
	document.head.appendChild(load);
}();

/**
 * @param {FC.SlaveState} inSlave
 * @param {number} artSize
 * @returns {HTMLElement}
 */
App.Art.webglArtElement = function(inSlave, artSize) {
	let container = document.createElement("div");
	container.setAttribute("class", "artContainer");
	container.style.fontSize = "large";
	container.style.position = "relative";
	let sz = App.Art.GetCanvasResolution(artSize);
	container.style.setProperty("--progress", sz[0] + "px");
	container.style.height = sz[1] + "px";
	// container.innerText = "Loading...";

	// we're being asked to render this slave at this snapshot in time, but we're doing so asynchronously, so clone her first
	// it's common for e.g. events to make alterations to a slave just before rendering and revert them afterwards
	const slave = clone(inSlave);
	container.addEventListener("engineLoaded", function() {
		new IntersectionObserver(function(entries) { // when visible in viewport
			if (entries.some(e => e.isIntersecting)) {
				this.unobserve(container); // render only once

				// when engine is ready, attach default scene
				let scene = JSON.parse(JSON.stringify(App.Art.defaultScene));

				// apply the model transforms
				let p = App.Art.getArtParams(slave);
				App.Art.applyFigures(slave, scene, p);
				App.Art.applySurfaces(slave, scene, p);
				App.Art.applyMaterials(slave, scene, p);
				App.Art.applyMorphs(slave, scene, p, false);

				// console.log(scene);

				// create UI and render based on active view
				container.innerText = "";
				App.Art.createWebglUI(container, slave, artSize, scene, p);
			}
		}, {threshold: [0, 1], rootMargin: '25% 0px 25% 0px'}).observe(container);
	});

	container.addEventListener("engineFailed", function() {
		container.style.fontSize = "small";
		container.style.color = "#BB2027";
		container.innerText = App.Art.webglErrorMessage;
	});

	// incase engine is loaded, trigger listeners manually
	if (App.Art.engineReady === true) {
		container.dispatchEvent(new Event("engineLoaded"));
	} else {
		container.dispatchEvent(new Event("engineFailed"));
	}

	return container;
};

/**
 * @param {FC.SlaveState} slave
 * @param {number} artSize
 * @returns {HTMLElement}
 */
App.Art.renderedArtElement = function(slave, artSize) {
	let fileName = "resources/renders/";

	if (slave.belly > 1500) {
		fileName += "preg ";
	}
	if (slave.vagina > -1) {
		if (slave.dick > 0) {
			if (slave.balls > 0) {
				fileName += "futanari";
			} else {
				fileName += "herm";
			}
		} else {
			fileName += "female";
		}
	} else {
		if (slave.balls > 0) {
			fileName += "shemale";
		} else {
			fileName += "gelding";
		}
	}
	if (slave.boobs < 400) {
		fileName = `${fileName} small`;
	} else if (slave.boobs < 800) {
		fileName = `${fileName} big`;
	} else if (slave.boobs < 6000) {
		fileName = `${fileName} huge`;
	} else {
		fileName = `${fileName} hyper`;
	}
	if (slave.muscles > 30) {
		fileName = `${fileName} muscle`;
	} else {
		fileName = `${fileName} soft`;
	}
	if (slave.fuckdoll > 0) {
		fileName = `${fileName} rebellious`;
	} else if (slave.devotion <= 20) {
		if (slave.trust < -20) {
			fileName = `${fileName} reluctant`;
		} else {
			fileName = `${fileName} rebellious`;
		}
	} else if (slave.fetish === Fetish.MINDBROKEN) {
		fileName = `${fileName} reluctant`;
	} else if (slave.devotion <= 50 || slave.fetishKnown !== 1 || (V.seeMainFetishes === 0 && artSize < 2)) {
		fileName = `${fileName} obedient`;
	} else {
		if (slave.fetish === Fetish.NONE) {
			fileName = `${fileName} obedient`;
		} else {
			fileName = `${fileName} ${slave.fetish}`;
		}
	}
	fileName += ".png";

	const res = document.createElement("img");
	res.setAttribute("src", fileName);
	const sz = this.artSizeToPx(artSize);
	if (sz) {
		res.setAttribute("width", sz);
		res.setAttribute("height", sz);
	}
	return res;
};

/** Render a custom image block into an image or video container as appropriate for the requested size
 * @param {FC.CustomImage} imageInfo
 * @param {number} imageSize
 * @returns {HTMLElement}
 */
App.Art.customArtElement = function(imageInfo, imageSize) {
	const fileType = imageInfo.format || "png";
	const fileName = `资源/${imageInfo.filename}.${fileType}`;
	let elementType = "img";
	let attributes = [];
	if (fileType === "webm" || fileType === "mp4") {
		elementType = "video";
		attributes = ["loop", "autoplay"];
	}

	const res = document.createElement(elementType);
	attributes.forEach((an) => {
		res.setAttribute(an, "");
	});

	res.setAttribute("src", fileName);
	res.setAttribute("style", "float:right; border:3px hidden; object-fit:contain; height:100%; width:100%;");
	const sz = this.artSizeToPx(imageSize);
	if (sz) {
		res.setAttribute("width", sz);
		res.setAttribute("height", sz);
	}
	return res;
};

/**
 * Render an AI generated image
 * @param {FC.SlaveState} slave - The slave whose image to render
 * @param {number} imageSize - The size of the image to render
 * @param {number} [imageNum] - The index of the image to display
 * @returns {Promise<HTMLImageElement>} Promise object that resolves with the created img element
 */
async function renderAIArt(slave, imageSize, imageNum = null) {
	let imgElement = document.createElement("img");

	imgElement.classList.add("ai-art-image");
	imgElement.setAttribute("style", "float:right; border:3px hidden; object-fit:contain; height:100%; width:100%;");

	const sz = App.Art.artSizeToPx(imageSize);
	if (sz) {
		imgElement.setAttribute("width", sz);
		imgElement.setAttribute("height", sz);
	}

	try {
		// Initial slave state
		if (imageNum === -1) {
			return imgElement;
		}
		const imageIdx = imageNum || 0;
		const imageDbId = slave.custom.aiImageIds[imageIdx];
		const imageData = await App.Art.GenAI.staticImageDB.getImage(imageDbId);
		imgElement.setAttribute("src", imageData.data);
		imgElement.setAttribute("title", `${slave.custom.aiDisplayImageIdx + 1}/${slave.custom.aiImageIds.length}${imageData.week ? " Week " + imageData.week:""}`);
	} catch (e) {
		return Promise.reject(e);
	}

	return imgElement;
}

App.Art.GenAI.UI.svgs = Object.freeze({
	// https://www.svgrepo.com/svg/472094/x-close
	close: `
		<svg width="24px" height="24px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_iconCarrier"> <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></g></svg>
	`,

	// https://www.svgrepo.com/svg/471646/magic-wand-01
	// alternative https://www.svgrepo.com/svg/471933/star-04
	// alternative https://www.svgrepo.com/svg/471937/stars-01
	generateAdd: `
		<svg width="24px" height="24px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_iconCarrier"> <path d="M12.9998 14L9.99985 11M15.0102 3.5V2M18.9495 5.06066L20.0102 4M18.9495 13L20.0102 14.0607M11.0102 5.06066L9.94954 4M20.5102 9H22.0102M6.13122 20.8686L15.3685 11.6314C15.7645 11.2354 15.9625 11.0373 16.0367 10.809C16.1019 10.6082 16.1019 10.3918 16.0367 10.191C15.9625 9.96265 15.7645 9.76465 15.3685 9.36863L14.6312 8.63137C14.2352 8.23535 14.0372 8.03735 13.8089 7.96316C13.608 7.8979 13.3917 7.8979 13.1908 7.96316C12.9625 8.03735 12.7645 8.23535 12.3685 8.63137L3.13122 17.8686C2.7352 18.2646 2.53719 18.4627 2.46301 18.691C2.39775 18.8918 2.39775 19.1082 2.46301 19.309C2.53719 19.5373 2.7352 19.7354 3.13122 20.1314L3.86848 20.8686C4.2645 21.2646 4.4625 21.4627 4.69083 21.5368C4.89168 21.6021 5.10802 21.6021 5.30887 21.5368C5.53719 21.4627 5.7352 21.2646 6.13122 20.8686Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path> </g></svg>
	`,

	// https://www.svgrepo.com/svg/471021/arrows-triangle
	// alternative https://www.svgrepo.com/svg/471814/refresh-ccw-01
	generateReplace: `
		<svg width="24px" height="24px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_iconCarrier"> <path d="M13 19H17.2942C19.1594 19 20.092 19 20.6215 18.6092C21.0832 18.2685 21.3763 17.7459 21.4263 17.1743C21.4836 16.5187 20.9973 15.7229 20.0247 14.1313L19.0278 12.5M6.13014 10.6052L3.97528 14.1314C3.00267 15.7229 2.51637 16.5187 2.57372 17.1743C2.62372 17.7459 2.91681 18.2685 3.37846 18.6092C3.90799 19 4.84059 19 6.70578 19H8.5M16.8889 8.99999L14.7305 5.46808C13.8277 3.99079 13.3763 3.25214 12.7952 3.00033C12.2879 2.78049 11.7121 2.78049 11.2048 3.00033C10.6237 3.25214 10.1723 3.99079 9.2695 5.46809L8.24967 7.13689M18 5.00006L16.9019 9.09813L12.8038 8.00006M2 11.5981L6.09808 10.5L7.19615 14.5981M15.5 22L12.5 19L15.5 16" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path> </g></svg>
	`,

	// https://www.svgrepo.com/svg/471998/trash-01
	delete: `
		<svg width="24px" height="24px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_iconCarrier"> <path d="M16 6V5.2C16 4.0799 16 3.51984 15.782 3.09202C15.5903 2.71569 15.2843 2.40973 14.908 2.21799C14.4802 2 13.9201 2 12.8 2H11.2C10.0799 2 9.51984 2 9.09202 2.21799C8.71569 2.40973 8.40973 2.71569 8.21799 3.09202C8 3.51984 8 4.0799 8 5.2V6M10 11.5V16.5M14 11.5V16.5M3 6H21M19 6V17.2C19 18.8802 19 19.7202 18.673 20.362C18.3854 20.9265 17.9265 21.3854 17.362 21.673C16.7202 22 15.8802 22 14.2 22H9.8C8.11984 22 7.27976 22 6.63803 21.673C6.07354 21.3854 5.6146 20.9265 5.32698 20.362C5 19.7202 5 18.8802 5 17.2V6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path> </g></svg>
	`,

	// https://www.svgrepo.com/svg/471329/dice-6
	// alternative https://www.svgrepo.com/svg/471352/droplets-03
	seed: `
		<svg width="24px" height="24px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_iconCarrier"> <path d="M16.25 7.75H16.255M16.25 11.75H16.255M16.25 16.25H16.255M7.75 7.75H7.755M7.75 11.75H7.755M7.75 16.25H7.755M7.8 21H16.2C17.8802 21 18.7202 21 19.362 20.673C19.9265 20.3854 20.3854 19.9265 20.673 19.362C21 18.7202 21 17.8802 21 16.2V7.8C21 6.11984 21 5.27976 20.673 4.63803C20.3854 4.07354 19.9265 3.6146 19.362 3.32698C18.7202 3 17.8802 3 16.2 3H7.8C6.11984 3 5.27976 3 4.63803 3.32698C4.07354 3.6146 3.6146 4.07354 3.32698 4.63803C3 5.27976 3 6.11984 3 7.8V16.2C3 17.8802 3 18.7202 3.32698 19.362C3.6146 19.9265 4.07354 20.3854 4.63803 20.673C5.27976 21 6.11984 21 7.8 21ZM16.5 7.75C16.5 7.88807 16.3881 8 16.25 8C16.1119 8 16 7.88807 16 7.75C16 7.61193 16.1119 7.5 16.25 7.5C16.3881 7.5 16.5 7.61193 16.5 7.75ZM16.5 11.75C16.5 11.8881 16.3881 12 16.25 12C16.1119 12 16 11.8881 16 11.75C16 11.6119 16.1119 11.5 16.25 11.5C16.3881 11.5 16.5 11.6119 16.5 11.75ZM16.5 16.25C16.5 16.3881 16.3881 16.5 16.25 16.5C16.1119 16.5 16 16.3881 16 16.25C16 16.1119 16.1119 16 16.25 16C16.3881 16 16.5 16.1119 16.5 16.25ZM8 7.75C8 7.88807 7.88807 8 7.75 8C7.61193 8 7.5 7.88807 7.5 7.75C7.5 7.61193 7.61193 7.5 7.75 7.5C7.88807 7.5 8 7.61193 8 7.75ZM8 11.75C8 11.8881 7.88807 12 7.75 12C7.61193 12 7.5 11.8881 7.5 11.75C7.5 11.6119 7.61193 11.5 7.75 11.5C7.88807 11.5 8 11.6119 8 11.75ZM8 16.25C8 16.3881 7.88807 16.5 7.75 16.5C7.61193 16.5 7.5 16.3881 7.5 16.25C7.5 16.1119 7.61193 16 7.75 16C7.88807 16 8 16.1119 8 16.25Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path> </g></svg>
	`,

	// https://www.svgrepo.com/svg/471182/clipboard-plus
	copyPositive: `
		<svg width="24px" height="24px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" transform="rotate(0)"><g id="SVGRepo_tra#000000erCarrier" stroke-linecurrectcap="round" stroke-linejoin="round"></g><g id="SVGRepo_i#000000onCarrier"> <path d="M16 4C16.93 4 17.395 4 17.7765 4.10222C18.8117 4.37962 19.6204 5.18827 19.8978 6.22354C20 6.60504 20 7.07003 20 8V17.2C20 18.8802 20 19.7202 19.673 20.362C19.3854 20.9265 18.9265 21.3854 18.362 21.673C17.7202 22 16.8802 22 15.2 22H8.8C7.11984 22 6.27976 22 5.63803 21.673C5.07354 21.3854 4.6146 20.9265 4.32698 20.362C4 19.7202 4 18.8802 4 17.2V8C4 7.07003 4 6.60504 4.10222 6.22354C4.37962 5.18827 5.18827 4.37962 6.22354 4.10222C6.60504 4 7.07003 4 8 4M12 17V11M9 14H15M9.6 6H14.4C14.9601 6 15.2401 6 15.454 5.89101C15.6422 5.79513 15.7951 5.64215 15.891 5.45399C16 5.24008 16 4.96005 16 4.4V3.6C16 3.03995 16 2.75992 15.891 2.54601C15.7951 2.35785 15.6422 2.20487 15.454 2.10899C15.2401 2 14.9601 2 14.4 2H9.6C9.03995 2 8.75992 2 8.54601 2.10899C8.35785 2.20487 8.20487 2.35785 8.10899 2.54601C8 2.75992 8 3.03995 8 3.6V4.4C8 4.96005 8 5.24008 8.10899 5.45399C8.20487 5.64215 8.35785 5.79513 8.54601 5.89101C8.75992 6 9.03995 6 9.6 6Z" stroke="currentColor" stroke-width="2" stroke-linecurrectcap="round" stroke-linejoin="round"></path> </g></svg>
	`,

	// https://www.svgrepo.com/svg/471183/clipboard-minus
	copyNegative: `
		<svg width="24px" height="24px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_iconCarrier"> <path d="M16 4C16.93 4 17.395 4 17.7765 4.10222C18.8117 4.37962 19.6204 5.18827 19.8978 6.22354C20 6.60504 20 7.07003 20 8V17.2C20 18.8802 20 19.7202 19.673 20.362C19.3854 20.9265 18.9265 21.3854 18.362 21.673C17.7202 22 16.8802 22 15.2 22H8.8C7.11984 22 6.27976 22 5.63803 21.673C5.07354 21.3854 4.6146 20.9265 4.32698 20.362C4 19.7202 4 18.8802 4 17.2V8C4 7.07003 4 6.60504 4.10222 6.22354C4.37962 5.18827 5.18827 4.37962 6.22354 4.10222C6.60504 4 7.07003 4 8 4M9 14H15M9.6 6H14.4C14.9601 6 15.2401 6 15.454 5.89101C15.6422 5.79513 15.7951 5.64215 15.891 5.45399C16 5.24008 16 4.96005 16 4.4V3.6C16 3.03995 16 2.75992 15.891 2.54601C15.7951 2.35785 15.6422 2.20487 15.454 2.10899C15.2401 2 14.9601 2 14.4 2H9.6C9.03995 2 8.75992 2 8.54601 2.10899C8.35785 2.20487 8.20487 2.35785 8.10899 2.54601C8 2.75992 8 3.03995 8 3.6V4.4C8 4.96005 8 5.24008 8.10899 5.45399C8.20487 5.64215 8.35785 5.79513 8.54601 5.89101C8.75992 6 9.03995 6 9.6 6Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path> </g></svg>
	`,

	// https://www.svgrepo.com/svg/471544/image-up
	pasteImage: `
		<svg width="24px" height="24px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_iconCarrier"> <path d="M16 5L19 2M19 2L22 5M19 2V8M12.5 3H7.8C6.11984 3 5.27976 3 4.63803 3.32698C4.07354 3.6146 3.6146 4.07354 3.32698 4.63803C3 5.27976 3 6.11984 3 7.8V16.2C3 17.8802 3 18.7202 3.32698 19.362C3.6146 19.9265 4.07354 20.3854 4.63803 20.673C5.27976 21 6.11984 21 7.8 21H17C17.93 21 18.395 21 18.7765 20.8978C19.8117 20.6204 20.6204 19.8117 20.8978 18.7765C21 18.395 21 17.93 21 17M10.5 8.5C10.5 9.60457 9.60457 10.5 8.5 10.5C7.39543 10.5 6.5 9.60457 6.5 8.5C6.5 7.39543 7.39543 6.5 8.5 6.5C9.60457 6.5 10.5 7.39543 10.5 8.5ZM14.99 11.9181L6.53115 19.608C6.05536 20.0406 5.81747 20.2568 5.79643 20.4442C5.77819 20.6066 5.84045 20.7676 5.96319 20.8755C6.10478 21 6.42628 21 7.06929 21H16.456C17.8951 21 18.6147 21 19.1799 20.7582C19.8894 20.4547 20.4547 19.8894 20.7582 19.1799C21 18.6147 21 17.8951 21 16.456C21 15.9717 21 15.7296 20.9471 15.5042C20.8805 15.2208 20.753 14.9554 20.5733 14.7264C20.4303 14.5442 20.2412 14.3929 19.8631 14.0905L17.0658 11.8527C16.6874 11.5499 16.4982 11.3985 16.2898 11.3451C16.1061 11.298 15.9129 11.3041 15.7325 11.3627C15.5279 11.4291 15.3486 11.5921 14.99 11.9181Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path> </g></svg>
	`,

	// https://www.svgrepo.com/svg/471344/download-01
	download: `
		<svg width="24px" height="24px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_iconCarrier"> <path d="M21 15V16.2C21 17.8802 21 18.7202 20.673 19.362C20.3854 19.9265 19.9265 20.3854 19.362 20.673C18.7202 21 17.8802 21 16.2 21H7.8C6.11984 21 5.27976 21 4.63803 20.673C4.07354 20.3854 3.6146 19.9265 3.32698 19.362C3 18.7202 3 17.8802 3 16.2V15M17 10L12 15M12 15L7 10M12 15V3" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path> </g></svg>
	`,

	// https://www.svgrepo.com/svg/471002/arrow-left
	// alternative https://www.svgrepo.com/svg/471166/chevron-left
	arrowLeft: `
		<svg width="24px" height="24px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_iconCarrier"> <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path> </g></svg>
	`,

	// https://www.svgrepo.com/svg/471012/arrow-right
	// alternative https://www.svgrepo.com/svg/471168/chevron-right
	arrowRight: `
		<svg width="24px" height="24px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_iconCarrier"> <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path> </g></svg>
	`,

	// https://www.svgrepo.com/svg/471186/clock
	// alternative https://www.svgrepo.com/svg/471527/hourglass-02
	temporary: `
		<svg width="24px" height="24px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_iconCarrier"> <path d="M12 6V12L16 14M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path> </g></svg>
	`,

	// https://www.svgrepo.com/svg/471437/flag-01
	// alternative https://www.svgrepo.com/svg/471135/calendar-heart-01
	// alternative https://www.svgrepo.com/svg/471100/bookmark
	// alternative https://www.svgrepo.com/svg/471107/book-open-02
	// alternative https://www.svgrepo.com/svg/471176/clapperboard
	// alternative https://www.svgrepo.com/svg/471428/film-02
	event: `
		<svg width="24px" height="24px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_iconCarrier"> <path d="M4 15C4 15 5 14 8 14C11 14 13 16 16 16C19 16 20 15 20 15V3C20 3 19 4 16 4C13 4 11 2 8 2C5 2 4 3 4 3L4 22" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path> </g></svg>
	`,

	// https://www.svgrepo.com/svg/471820/refresh-cw-02
	// alternative https://www.svgrepo.com/svg/471819/refresh-cw-01
	refresh: `
		<svg width="24px" height="24px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_iconCarrier"> <path d="M2 14C2 14 2.12132 14.8492 5.63604 18.364C9.15076 21.8787 14.8492 21.8787 18.364 18.364C19.6092 17.1187 20.4133 15.5993 20.7762 14M2 14V20M2 14H8M22 10C22 10 21.8787 9.15076 18.364 5.63604C14.8492 2.12132 9.15076 2.12132 5.63604 5.63604C4.39076 6.88131 3.58669 8.40072 3.22383 10M22 10V4M22 10H16" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path> </g></svg>
	`,
});

/**
 * If `slave` is owned but the variable has become detached from the main slave pool, updates the slave to the main slave pool slave instead.
 * Does not do it for temporary images because they might be intentionally using a copy of a slave for temporary changes.
 * @param {FC.SlaveState} slave
 * @param {boolean | null} isEventImage
 * @returns {FC.SlaveState} updated slave
 */
App.Art.reattachedSlave = (slave, isEventImage) => {
	if (!isEventImage) {
		let vSlave = getSlave(slave.ID);
		// if `slave` is owned but the variable has become detached from the main slave pool, update the slave to the main slave pool slave instead
		// but don't do it for temporary images because they might be intentionally using a copy of a slave for temporary changes
		if (vSlave && slave !== vSlave) {
			slave = vSlave;
		}
	}
	return slave;
};

/** AI generated image that refreshes on click
 * @param {FC.SlaveState} slave
 * @param {App.Art.ArtSizes} imageSize
 * @param {boolean | null} isEventImage Which step setting to use. true => V.aiSamplingStepsEvent, false => V.aiSamplingSteps, null => chosen based on passage tags
 * @returns {HTMLDivElement}
 */
App.Art.aiArtElement = (slave, imageSize, isEventImage = false) => {
	const container = App.UI.DOM.makeElement('div', undefined, ['ai-art-container']);

	// set classes based on settings
	container.classList.toggle("static-caching", V.aiCachingStrategy === 'static');
	container.classList.toggle("reactive-caching", V.aiCachingStrategy === 'reactive');
	container.classList.toggle("event-image", !!isEventImage);
	container.addEventListener("mouseenter", () => {
		// updated in event listener because
		// isTemporaryImage() can return wrong value if called when element is just created
		container.classList.toggle("temporary-image", isTemporaryImage());
	});

	container.innerHTML = `
		<img class="ai-art-image"/>
		<progress class="ai-art-progress" value="0" max="1" style="--progress: 0%;"></progress>
		<div class="ai-toolbar">
			<button class="ai-btn-generate-add" title="Generate (Add)">
				${App.Art.GenAI.UI.svgs.generateAdd}
			</button>
			<button class="ai-btn-generate-replace" title="Generate (Replace)">
				${App.Art.GenAI.UI.svgs.generateReplace}
			</button>
			<button class="ai-btn-delete" title="Delete Image">
				${App.Art.GenAI.UI.svgs.delete}
			</button>
		</div>
		<div class="ai-icon-toolbar">
			<div class="ai-icon-event" title="Event Image">${App.Art.GenAI.UI.svgs.event}</div>
			<div class="ai-icon-temporary" title="Temporary Image">${App.Art.GenAI.UI.svgs.temporary}</div>
		</div>
		<button class="arrow arrow-left" name="leftButton" title="Previous Image">
			${App.Art.GenAI.UI.svgs.arrowLeft}
		</button>
		<button class="arrow arrow-right" name="rightButton" title="Next Image">
			${App.Art.GenAI.UI.svgs.arrowRight}
		</button>
		<div class="ai-spinner">${App.Art.GenAI.UI.svgs.refresh}</div>
	`;

	// open lightbox when clicked
	container.addEventListener("click", (e) => {
		e.stopPropagation();
		const img = container.querySelector('.ai-art-image');

		if (img instanceof HTMLImageElement) {
			const src = img?.getAttribute("src");
			if (src) {
				App.Art.GenAI.UI.Lightbox.open(slave, slave.custom.aiDisplayImageIdx, src, isEventImage);
			} else if (V.aiCachingStrategy === 'static' && slave.custom.aiImageIds.length > 0) {
				// if no src but there are definitely images for slave still allow opening lightbox
				App.Art.GenAI.UI.Lightbox.open(slave, slave.custom.aiDisplayImageIdx, null, isEventImage);
			}
		}
	});

	container.querySelector(".ai-btn-generate-add")?.addEventListener("click", (e) => {
		e.stopPropagation();
		App.Art.GenAI.UI.ArtManager.generate(slave, App.Art.ArtSizes.LARGE, isEventImage, null);
	});

	container.querySelector(".ai-btn-generate-replace")?.addEventListener("click", (e) => {
		e.stopPropagation();
		App.Art.GenAI.UI.ArtManager.generate(slave, imageSize, isEventImage, slave.custom.aiDisplayImageIdx);
	});

	container.querySelector(".ai-btn-delete")?.addEventListener("click", async (e) => {
		e.stopPropagation();
		// when generating indices should not change
		if (!App.Art.GenAI.sdQueue.isSlaveQueued(slave.ID)) {
			if (slave.custom.aiDisplayImageIdx === -1) { return; }
			await App.Art.GenAI.UI.ArtManager.staticSpecific.delete(slave, slave.custom.aiDisplayImageIdx, isEventImage);
			App.Art.GenAI.UI.ArtManager.staticSpecific.refresh(slave, isEventImage);
		}
	});

	container.querySelector(".arrow-left")?.addEventListener("click", (e) => {
		e.stopPropagation();
		App.Art.GenAI.UI.ArtManager.staticSpecific.offsetDisplayImage(slave, -1, isEventImage);
	});

	container.querySelector(".arrow-right")?.addEventListener("click", (e) => {
		e.stopPropagation();
		App.Art.GenAI.UI.ArtManager.staticSpecific.offsetDisplayImage(slave, 1, isEventImage);
	});


	const onProgress = (slaveID, progressNum, imagePreview) => {
		const progress = container.querySelector(".ai-art-progress");
		if (progress instanceof HTMLProgressElement) {
			if (slaveID === slave.ID) {
				progress.value = progressNum;
				progress.style.setProperty("--progress", progressNum * 100 + "%");
				if (App.Art.GenAI.UI.Lightbox.isOpen(slave.ID)) {
					App.Art.GenAI.UI.Lightbox.setProgress(progressNum, imagePreview);
				}
			} else {
				progress.value = 0;
				progress.style.setProperty("--progress", "0%");
			}
		}
	};

	const onQueueStatus = () => {
		const queued = App.Art.GenAI.sdQueue.isSlaveQueued(slave.ID);
		container.classList.toggle("generating", queued);
		const deleteButton = container.querySelector(".ai-btn-delete");
		if (deleteButton instanceof HTMLButtonElement) {
			deleteButton.disabled = queued;
		}
	};

	// track visibility to load when visible and update all visible
	const observer = new IntersectionObserver((entries) => {
		// container now visible
		if (entries[0].isIntersecting) {
			App.Art.GenAI.UI.ArtManager.containerVisible(slave, !!isEventImage, container);
			App.Art.GenAI.UI.ArtManager.refreshImage(slave, imageSize, isEventImage);

			App.Art.GenAI.sdQueue.registerProgressChangeCallback(onProgress);
			App.Art.GenAI.sdQueue.registerStatusChangeCallback(onQueueStatus);
		} else { // container no longer visible
			App.Art.GenAI.UI.ArtManager.containerNotVisible(container);

			App.Art.GenAI.sdQueue.unregisterProgressChangeCallback(onProgress);
			App.Art.GenAI.sdQueue.unregisterStatusChangeCallback(onQueueStatus);
		}
	});
	observer.observe(container);

	// stop observing when navigating away to prevent leaking memory
	$(document).one(":passageinit", () => {
		observer.disconnect();
		App.Art.GenAI.UI.ArtManager.containerNotVisible(container);
		App.Art.GenAI.sdQueue.unregisterProgressChangeCallback(onProgress);
		App.Art.GenAI.sdQueue.unregisterStatusChangeCallback(onQueueStatus);
	});

	return container;
};

/**
 * @param {number} artSize
 * @returns {string}
 */
App.Art.artSizeToPx = function(artSize) {
	switch (artSize) {
		case 3:
			return null;
		case 2:
			return "300";
		case 1:
			return "150";
		default:
			return "120";
	}
};

globalThis.extractColor = (function() {
	/*
	these are color names known and used in FreeCities
	attributed color names are at the front of the array
	*/
	const FCnames = new Map([
		["amber", "#ffbf00"],
		["auburn", "#a53f2a"],
		["black", "#171717"],
		["blazing red", "#E00E2B"],
		["blonde", "#F4F1A3"],
		["blue", "#4685C5"],
		["blue-violet", "#8790B7"],
		["brown", "#7e543e"],
		["burgundy", "#34000d"],
		["chestnut", "#663622"],
		["chocolate", "#402215"],
		["copper", "#e29c58"],
		["dark blue", "#000034"],
		["dark brown", "#4b3225"],
		["dark orchid", "#9932CC"],
		["deep red", "#6D1318"],
		["ginger", "#da822d"],
		["golden", "#ffd700"],
		["green", "#5FBA46"],
		["green-yellow", "#ADFF2F"],
		["grey", "#8d8d8d"],
		["hazel", "#8d6f1f"],
		["jet black", "#060606"],
		["light olive", "#806b00"],
		["neon blue", "#0e85fd"],
		["neon green", "#25d12b"],
		["neon pink", "#fc61cd"],
		["pale-grey", "#b3b3b3"],
		["pink", "#D18CBC"],
		["platinum blonde", "#fcf3c1"],
		["purple", "#800080"],
		["red", "#BB2027"],
		["sea green", "#2E8B57"],
		["silver", "#d9d9d9"],
		["strawberry-blonde", "#e5a88c"],
		["amaranth", "#E52B50"],
		["amethyst", "#9966CC"],
		["citrine", "#e4d00a"],
		["emerald", "#50C878"],
		["jade", "#00a86b"],
		["platinum", "#e5e4e2"],
		["onyx", "#0f0f0f"],
		["ruby", "#cc1057"],
		["sapphire", "#0f52ba"],
		/* these are not actually FreeCities canon, but like to appear in custom descriptions */
		["brunette", "#6d4936"],
		["dark", "#463325"],

		/* these are HTML color names supported by most browsers */
		["aliceblue", "#f0f8ff"],
		["antiquewhite", "#faebd7"],
		["aqua", "#00ffff"],
		["aquamarine", "#7fffd4"],
		["azure", "#f0ffff"],
		["beige", "#f5f5dc"],
		["bisque", "#ffe4c4"],
		["blanchedalmond", "#ffebcd"],
		["blueviolet", "#8a2be2"],
		["burlywood", "#deb887"],
		["cadetblue", "#5f9ea0"],
		["chartreuse", "#7fff00"],
		["coral", "#ff7f50"],
		["cornflowerblue", "#6495ed"],
		["cornsilk", "#fff8dc"],
		["crimson", "#dc143c"],
		["cyan", "#00ffff"],
		["darkblue", "#00008b"],
		["darkcyan", "#008b8b"],
		["darkgoldenrod", "#b8860b"],
		["darkgray", "#a9a9a9"],
		["darkgreen", "#006400"],
		["darkkhaki", "#bdb76b"],
		["darkmagenta", "#8b008b"],
		["darkolivegreen", "#556b2f"],
		["darkorange", "#ff8c00"],
		["darkorchid", "#9932cc"],
		["darkred", "#8b0000"],
		["darksalmon", "#e9967a"],
		["darkseagreen", "#8fbc8f"],
		["darkslateblue", "#483d8b"],
		["darkslategray", "#2f4f4f"],
		["darkturquoise", "#00ced1"],
		["darkviolet", "#9400d3"],
		["deeppink", "#ff1493"],
		["deepskyblue", "#00bfff"],
		["dimgray", "#696969"],
		["dodgerblue", "#1e90ff"],
		["firebrick", "#b22222"],
		["floralwhite", "#fffaf0"],
		["forestgreen", "#228b22"],
		["fuchsia", "#ff00ff"],
		["gainsboro", "#dcdcdc"],
		["ghostwhite", "#f8f8ff"],
		["gold", "#ffd700"],
		["goldenrod", "#daa520"],
		["gray", "#808080"],
		["greenyellow", "#adff2f"],
		["honeydew", "#f0fff0"],
		["hotpink", "#ff69b4"],
		["indianred ", "#cd5c5c"],
		["indigo", "#4b0082"],
		["ivory", "#fffff0"],
		["khaki", "#f0e68c"],
		["lavender", "#e6e6fa"],
		["lavenderblush", "#fff0f5"],
		["lawngreen", "#7cfc00"],
		["lemonchiffon", "#fffacd"],
		["lightblue", "#add8e6"],
		["lightcoral", "#f08080"],
		["lightcyan", "#e0ffff"],
		["lightgoldenrodyellow", "#fafad2"],
		["lightgrey", "#d3d3d3"],
		["lightgreen", "#90ee90"],
		["lightpink", "#ffb6c1"],
		["lightsalmon", "#ffa07a"],
		["lightseagreen", "#20b2aa"],
		["lightskyblue", "#87cefa"],
		["lightslategray", "#778899"],
		["lightsteelblue", "#b0c4de"],
		["lightyellow", "#ffffe0"],
		["lime", "#00ff00"],
		["limegreen", "#32cd32"],
		["linen", "#faf0e6"],
		["magenta", "#ff00ff"],
		["maroon", "#800000"],
		["mediumaquamarine", "#66cdaa"],
		["mediumblue", "#0000cd"],
		["mediumorchid", "#ba55d3"],
		["mediumpurple", "#9370d8"],
		["mediumseagreen", "#3cb371"],
		["mediumslateblue", "#7b68ee"],
		["mediumspringgreen", "#00fa9a"],
		["mediumturquoise", "#48d1cc"],
		["mediumvioletred", "#c71585"],
		["midnightblue", "#191970"],
		["mintcream", "#f5fffa"],
		["mistyrose", "#ffe4e1"],
		["moccasin", "#ffe4b5"],
		["navajowhite", "#ffdead"],
		["navy", "#000080"],
		["oldlace", "#fdf5e6"],
		["olive", "#808000"],
		["olivedrab", "#6b8e23"],
		["orange", "#ffa500"],
		["orangered", "#ff4500"],
		["orchid", "#da70d6"],
		["palegoldenrod", "#eee8aa"],
		["palegreen", "#98fb98"],
		["paleturquoise", "#afeeee"],
		["palevioletred", "#d87093"],
		["papayawhip", "#ffefd5"],
		["peachpuff", "#ffdab9"],
		["peru", "#cd853f"],
		["plum", "#dda0dd"],
		["powderblue", "#b0e0e6"],
		["rebeccapurple", "#663399"],
		["rosybrown", "#bc8f8f"],
		["royalblue", "#4169e1"],
		["saddlebrown", "#8b4513"],
		["salmon", "#fa8072"],
		["sandybrown", "#f4a460"],
		["seagreen", "#2e8b57"],
		["seashell", "#fff5ee"],
		["sienna", "#a0522d"],
		["sky-blue", "#87ceeb"],
		["slateblue", "#6a5acd"],
		["slategray", "#708090"],
		["snow", "#fffafa"],
		["springgreen", "#00ff7f"],
		["steelblue", "#4682b4"],
		["tan", "#d2b48c"],
		["teal", "#008080"],
		["thistle", "#d8bfd8"],
		["tomato", "#ff6347"],
		["turquoise", "#40e0d0"],
		["violet", "#ee82ee"],
		["wheat", "#f5deb3"],
		["white", "#ffffff"],
		["whitesmoke", "#f5f5f5"],
		["yellow", "#ffff00"],
		["yellowgreen", "#9acd32"]
	]);

	/* these are HTML color names supported by most browsers */
	const HTMLstandardColors = ["aliceblue", "antiquewhite", "aqua", "aquamarine", "azure", "beige", "bisque", "black", "blanchedalmond", "blue", "blueviolet", "brown", "burlywood", "cadetblue", "chartreuse", "chocolate", "coral", "cornflowerblue", "cornsilk", "crimson", "cyan", "darkblue", "darkcyan", "darkgoldenrod", "darkgray", "darkgrey", "darkgreen", "darkkhaki", "darkmagenta", "darkolivegreen", "darkorange", "darkorchid", "darkred", "darksalmon", "darkseagreen", "darkslateblue", "darkslategray", "darkslategrey", "darkturquoise", "darkviolet", "deeppink", "deepskyblue", "dimgray", "dimgrey", "dodgerblue", "firebrick", "floralwhite", "forestgreen", "fuchsia", "gainsboro", "ghostwhite", "gold", "goldenrod", "gray", "grey", "green", "greenyellow", "honeydew", "hotpink", "indianred", "indigo", "ivory", "khaki", "lavender", "lavenderblush", "lawngreen", "lemonchiffon", "lightblue", "lightcoral", "lightcyan", "lightgoldenrodyellow", "lightgray", "lightgrey", "lightgreen", "lightpink", "lightsalmon", "lightseagreen", "lightskyblue", "lightslategray", "lightslategrey", "lightsteelblue", "lightyellow", "lime", "limegreen", "linen", "magenta", "maroon", "mediumaquamarine", "mediumblue", "mediumorchid", "mediumpurple", "mediumseagreen", "mediumslateblue", "mediumspringgreen", "mediumturquoise", "mediumvioletred", "midnightblue", "mintcream", "mistyrose", "moccasin", "navajowhite", "navy", "oldlace", "olive", "olivedrab", "orange", "orangered", "orchid", "palegoldenrod", "palegreen", "paleturquoise", "palevioletred", "papayawhip", "peachpuff", "peru", "pink", "plum", "powderblue", "purple", "rebeccapurple", "red", "rosybrown", "royalblue", "saddlebrown", "salmon", "sandybrown", "seagreen", "seashell", "sienna", "silver", "skyblue", "slateblue", "slategray", "slategrey", "snow", "springgreen", "steelblue", "tan", "teal", "thistle", "tomato", "turquoise", "violet", "wheat", "white", "whitesmoke", "yellow", "yellowgreen"];
	const hexColor = /^#([0-9a-f]{3}){1,2}$/;

	/** This takes a textual hair color description and tries to guess the appropriate HTML compliant color code.
	 * This code's working is described to the user in the Encyclopedia, chapter "Lore", section "Dyes".
	 * @param {string} color should be a color name, but can also be a string describing hair color.
	 * @param {any} [eyes] can be nearly anything, it only indicates that the function is being used for eye color instead of hair color.
	 * @returns {string} color code - hex or html standard string suitable for use in styles
	 */
	function mapColor(color, eyes) {
		color = color.toLowerCase(); /* normalization: lowercase color name */
		let colorNoSpaces = color.replace(/\s+/g, ''); /* remove all spaces from description */
		let colorCode = FCnames.get(color); /* look up in FreeCities color names */
		if (!colorCode) { /* not a FreeCities color name*/
			colorCode = FCnames.get(colorNoSpaces); /* look up again without spaces */
		}
		if (!colorCode) { /* still not a FreeCities color name*/
			if (HTMLstandardColors.includes(color) || color.match(hexColor) !== null) {
				colorCode = color; /* is a HTML color name or value, use it directly */
			} else {
				/*
				is not even a HTML color name. color probably is a description.
				look for anything resembling a valid color name within the description.
				*/
				let FCkeys = Array.from(FCnames.keys());
				let colorCodes = [
					FCnames.get(FCkeys.find(function(e) {
						return color.startsWith(e);
					})),
					HTMLstandardColors.find(function(e) {
						return colorNoSpaces.startsWith(e);
					}),
					FCnames.get(FCkeys.find(function(e) {
						return color.includes(e);
					})),
					HTMLstandardColors.find(function(e) {
						return colorNoSpaces.includes(e);
					})
				];
				colorCode = colorCodes.find(function(e) {
					return e;
				}); /* picks the first successful guess */
			}
		}
		if (!colorCode) {
			console.log("Art Color Tools JS：无法为颜色字符串 ' 确定符合 HTML 规范的颜色代码" + color + "'.");
			if (eyes) {
				colorCode = "#89b7ff";
			} else {
				colorCode = "fuchsia"; /* use fuchsia as error marker */
			}
		}
		return colorCode;
	}

	return mapColor;
})();

globalThis.clothing2artSuffix = function(v) {
	if (v === "restrictive latex") {
		v = "latex";
	} /* universal "special case": latex art is actually "restrictive latex" TODO: align name in vector source */
	return v.replace(/^a[n]? /, "") /* remove "a" and "an" from the beginning*/
		.replace(/ ?(outfit|clothing) ?/, "") /* remove "outfit" and "clothing" (redundant) */
		.replace("-", "") /* remove minus character */
		.replace(/\w\S*/g,
			function(txt) {
				return txt.charAt(0).toUpperCase() +
					txt.substr(1).toLowerCase();
			}
		) /* CamelCase by whitespace */
		.replace(/\W/g, ""); /* remove remaining whitespace */
};

/**
 * @param {FC.SlaveState} artSlave
 * @returns { {skinColor: string, areolaColor: string, labiaColor: string, lipsColor: string} } HTML color codes for slave bits
 */
globalThis.skinColorCatcher = function(artSlave) {
	let colorSlave = {
		skinColor: "#e8b693",
		areolaColor: "#d76b93",
		labiaColor: "#d76b93",
		lipsColor: ""
	};
	switch (artSlave.skin) {
		case "camouflage patterned":
			colorSlave.skinColor = "#78875a";
			colorSlave.areolaColor = "#939F7A";
			colorSlave.labiaColor = "#F977A3";
			colorSlave.lipsColor = "#708050";
			break;
		case "dyed red":
			colorSlave.skinColor = "#bc4949";
			colorSlave.areolaColor = "#C96D6D";
			colorSlave.labiaColor = "#F977A3";
			colorSlave.lipsColor = "#b04040";
			break;
		case "dyed purple":
			colorSlave.skinColor = "#7a2391";
			colorSlave.areolaColor = "#C96D6D";
			colorSlave.labiaColor = "#F977A3";
			colorSlave.lipsColor = "#b04040";
			break;
		case "dyed green":
			colorSlave.skinColor = "#A6C373";
			colorSlave.areolaColor = "#B7CF8F";
			colorSlave.labiaColor = "#F977A3";
			colorSlave.lipsColor = "#A0C070";
			break;
		case "dyed blue":
			colorSlave.skinColor = "#5b8eb7";
			colorSlave.areolaColor = "#7BA4C5";
			colorSlave.labiaColor = "#F977A3";
			colorSlave.lipsColor = "#5080b0";
			break;
		case "dyed pink":
			colorSlave.skinColor = "#fe62b0";
			colorSlave.areolaColor = "#fc45a1";
			colorSlave.labiaColor = "#fba2c0";
			colorSlave.lipsColor = "#ff0000";
			break;
		case "dyed gray":
			colorSlave.skinColor = "#bdbdbd";
			colorSlave.areolaColor = "#666666";
			colorSlave.labiaColor = "#8C8C8C";
			colorSlave.lipsColor = "#171717";
			break;
		case "dyed white":
			colorSlave.skinColor = "#FFFFFF";
			colorSlave.areolaColor = "#CCCCCC";
			colorSlave.labiaColor = "#CCCCCC";
			break;
		case "clown":
			colorSlave.skinColor = "#FFFFFF";
			colorSlave.areolaColor = "#CCCCCC";
			colorSlave.labiaColor = "#CCCCCC";
			colorSlave.lipsColor = "#ff0000";
			break;
		case "dyed black":
			colorSlave.skinColor = "#1c1c1c";
			colorSlave.areolaColor = "#161415";
			colorSlave.labiaColor = "#161415";
			break;
		case "tiger striped":
			colorSlave.skinColor = "#e2d75d";
			colorSlave.areolaColor = "#E7DF7D";
			colorSlave.labiaColor = "#F977A3";
			colorSlave.lipsColor = "#e0d050";
			break;
		default: /* natural colors */
			switch (artSlave.race) {
				case "white":
					switch (artSlave.skin) {
						case "pure white":
						case "ivory":
						case "white":
							colorSlave.skinColor = "#F4EAF0";
							colorSlave.areolaColor = "#FCCCDC";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "extremely pale":
						case "very pale":
							colorSlave.skinColor = "#F4EAF0";
							colorSlave.areolaColor = "#FCCCDC";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#ffb9ca";
							break;
						case "pale":
							colorSlave.skinColor = "#F5E1DF";
							colorSlave.areolaColor = "#EFBFCA";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#ffb9ca";
							break;
						case "extremely fair":
							colorSlave.skinColor = "#F5E1DF";
							colorSlave.areolaColor = "#EFBFCA";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "very fair":
							colorSlave.skinColor = "#F5D5C9";
							colorSlave.areolaColor = "#E2B4B9";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "fair":
							colorSlave.skinColor = "#F5D5C9";
							colorSlave.areolaColor = "#E2B4B9";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#ce6876";
							break;
						case "light":
							colorSlave.skinColor = "#F4C9AA";
							colorSlave.areolaColor = "#F19795";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#ce6876";
							break;
						case "light olive":
							colorSlave.skinColor = "#E1B585";
							colorSlave.areolaColor = "#C39696";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "sun tanned":
						case "spray tanned":
						case "tan":
							colorSlave.skinColor = "#E1B585";
							colorSlave.areolaColor = "#C39696";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#c1a785";
							break;
						case "olive":
							colorSlave.skinColor = "#D58E5F";
							colorSlave.areolaColor = "#B17777";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#9e4c44";
							break;
						case "bronze":
							colorSlave.skinColor = "#D58E5F";
							colorSlave.areolaColor = "#B17777";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "dark olive":
							colorSlave.skinColor = "#A2805C";
							colorSlave.areolaColor = "#8E6454";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "dark":
						case "light beige":
							colorSlave.skinColor = "#825633";
							colorSlave.areolaColor = "#734B2F";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#714536";
							break;
						case "beige":
						case "dark beige":
						case "light brown":
							colorSlave.skinColor = "#784F2F";
							colorSlave.areolaColor = "#583E2F";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#5d2f1b";
							break;
						case "brown":
							colorSlave.skinColor = "#784F2F";
							colorSlave.areolaColor = "#583E2F";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#714536";
							break;
						case "dark brown":
							colorSlave.skinColor = "#65422C";
							colorSlave.areolaColor = "#4A3A33";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "black":
						case "ebony":
							colorSlave.skinColor = "#583E2F";
							colorSlave.areolaColor = "#3F3A38";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#403030";
							break;
						case "pure black":
							colorSlave.skinColor = "#583E2F";
							colorSlave.areolaColor = "#3F3A38";
							colorSlave.labiaColor = "#F977A3";
							break;
						default:
							colorSlave.skinColor = "#D58E5F";
							colorSlave.areolaColor = "#B17777";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#9e4c44";
					}
					break;

				case "catgirl":
					switch (artSlave.skin) {
						case "pure white":
						case "ivory":
						case "white":
							colorSlave.skinColor = "#F4EAF0";
							colorSlave.areolaColor = "#FCCCDC";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "extremely pale":
						case "very pale":
							colorSlave.skinColor = "#F4EAF0";
							colorSlave.areolaColor = "#FCCCDC";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#ffb9ca";
							break;
						case "pale":
							colorSlave.skinColor = "#F5E1DF";
							colorSlave.areolaColor = "#EFBFCA";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#ffb9ca";
							break;
						case "extremely fair":
							colorSlave.skinColor = "#F5E1DF";
							colorSlave.areolaColor = "#EFBFCA";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "very fair":
							colorSlave.skinColor = "#F5D5C9";
							colorSlave.areolaColor = "#E2B4B9";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "fair":
							colorSlave.skinColor = "#F5D5C9";
							colorSlave.areolaColor = "#E2B4B9";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#ce6876";
							break;
						case "light":
							colorSlave.skinColor = "#F4C9AA";
							colorSlave.areolaColor = "#F19795";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#ce6876";
							break;
						case "light olive":
							colorSlave.skinColor = "#E1B585";
							colorSlave.areolaColor = "#C39696";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "tan":
							colorSlave.skinColor = "#E1B585";
							colorSlave.areolaColor = "#C39696";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#c1a785";
							break;
						case "olive":
							colorSlave.skinColor = "#D58E5F";
							colorSlave.areolaColor = "#B17777";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#9e4c44";
							break;
						case "bronze":
							colorSlave.skinColor = "#D58E5F";
							colorSlave.areolaColor = "#B17777";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "dark olive":
							colorSlave.skinColor = "#A2805C";
							colorSlave.areolaColor = "#8E6454";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "dark":
						case "light beige":
							colorSlave.skinColor = "#825633";
							colorSlave.areolaColor = "#734B2F";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#714536";
							break;
						case "beige":
						case "dark beige":
						case "light brown":
							colorSlave.skinColor = "#784F2F";
							colorSlave.areolaColor = "#583E2F";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#5d2f1b";
							break;
						case "brown":
							colorSlave.skinColor = "#784F2F";
							colorSlave.areolaColor = "#583E2F";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#714536";
							break;
						case "dark brown":
							colorSlave.skinColor = "#65422C";
							colorSlave.areolaColor = "#4A3A33";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "black":
						case "ebony":
							colorSlave.skinColor = "#583E2F";
							colorSlave.areolaColor = "#3F3A38";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#403030";
							break;
						case "pure black":
							colorSlave.skinColor = "#583E2F";
							colorSlave.areolaColor = "#3F3A38";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "red":
							colorSlave.skinColor = "#bc4949";
							colorSlave.areolaColor = "#C96D6D";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#b04040";
							break;
						case "yellow":
							colorSlave.skinColor = "#e6e673";
							colorSlave.areolaColor = "#E7DF7D";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#e0d050";
							break;
						case "black and white striped":
							colorSlave.skinColor = "#1c1309";
							colorSlave.areolaColor = "#FCCCDC";
							colorSlave.labiaColor = "#F977A3";
							break;
						default:
							colorSlave.skinColor = "#D58E5F";
							colorSlave.areolaColor = "#B17777";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#9e4c44";
					}
					break;

				case "black":
					switch (artSlave.skin) {
						case "pure white":
						case "ivory":
						case "white":
							colorSlave.skinColor = "#FEE4CA";
							colorSlave.areolaColor = "#E0B3A2";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "extremely pale":
						case "very pale":
							colorSlave.skinColor = "#FEE4CA";
							colorSlave.areolaColor = "#E0B3A2";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#ffb9ca";
							break;
						case "pale":
							colorSlave.skinColor = "#E3C5A7";
							colorSlave.areolaColor = "#EFBDC9";
							colorSlave.labiaColor = "#CC9B88";
							colorSlave.lipsColor = "#ffb9ca";
							break;
						case "extremely fair":
							colorSlave.skinColor = "#E3C5A7";
							colorSlave.areolaColor = "#CC9B88";
							colorSlave.labiaColor = "#CC9B88";
							break;
						case "very fair":
							colorSlave.skinColor = "#DEB892";
							colorSlave.areolaColor = "#AB806F";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "fair":
							colorSlave.skinColor = "#DEB892";
							colorSlave.areolaColor = "#AB806F";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#ce6876";
							break;
						case "light":
							colorSlave.skinColor = "#D59D73";
							colorSlave.areolaColor = "#8D6859";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#ce6876";
							break;
						case "light olive":
							colorSlave.skinColor = "#AC7C4A";
							colorSlave.areolaColor = "#7C594B";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "sun tanned":
						case "spray tanned":
						case "tan":
							colorSlave.skinColor = "#AC7C4A";
							colorSlave.areolaColor = "#7C594B";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#c1a785";
							break;
						case "olive":
							colorSlave.skinColor = "#985C34";
							colorSlave.areolaColor = "#764B3A";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#9e4c44";
							break;
						case "bronze":
							colorSlave.skinColor = "#985C34";
							colorSlave.areolaColor = "#764B3A";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "dark olive":
							colorSlave.skinColor = "#745C42";
							colorSlave.areolaColor = "#63463B";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "dark":
						case "light beige":
							colorSlave.skinColor = "#65422C";
							colorSlave.areolaColor = "#4B3121";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#714536";
							break;
						case "beige":
						case "dark beige":
						case "light brown":
							colorSlave.skinColor = "#5A3C24";
							colorSlave.areolaColor = "#493326";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#5d2f1b";
							break;
						case "brown":
							colorSlave.skinColor = "#5A3C24";
							colorSlave.areolaColor = "#493326";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#714536";
							break;
						case "dark brown":
							colorSlave.skinColor = "#583E2F";
							colorSlave.areolaColor = "#46362C";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "black":
							colorSlave.skinColor = "#583D3D";
							colorSlave.areolaColor = "#3B3028";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "ebony":
							colorSlave.skinColor = "#4A3A33";
							colorSlave.areolaColor = "#332B27";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#403030";
							break;
						case "pure black":
							colorSlave.skinColor = "#312926";
							colorSlave.areolaColor = "#181616";
							colorSlave.labiaColor = "#F977A3";
							break;
						default:
							colorSlave.skinColor = "#985C34";
							colorSlave.areolaColor = "#764B3A";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#9e4c44";
					}
					break;

				case "latina":
					switch (artSlave.skin) {
						case "pure white":
						case "ivory":
						case "white":
							colorSlave.skinColor = "#FEDECE";
							colorSlave.areolaColor = "#E3BBAB";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "extremely pale":
						case "very pale":
							colorSlave.skinColor = "#FEDECE";
							colorSlave.areolaColor = "#E3BBAB";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#ffb9ca";
							break;
						case "pale":
							colorSlave.skinColor = "#E6C2B0";
							colorSlave.areolaColor = "#D1A695";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#ffb9ca";
							break;
						case "extremely fair":
							colorSlave.skinColor = "#E6C2B0";
							colorSlave.areolaColor = "#D1A695";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "very fair":
							colorSlave.skinColor = "#E1B59F";
							colorSlave.areolaColor = "#B48D7E";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "fair":
							colorSlave.skinColor = "#E1B59F";
							colorSlave.areolaColor = "#B48D7E";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#ce6876";
							break;
						case "light":
							colorSlave.skinColor = "#DAA782";
							colorSlave.areolaColor = "#9E7666";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#ce6876";
							break;
						case "light olive":
							colorSlave.skinColor = "#B27554";
							colorSlave.areolaColor = "#92684C";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "sun tanned":
						case "spray tanned":
						case "tan":
							colorSlave.skinColor = "#B27554";
							colorSlave.areolaColor = "#92684C";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#c1a785";
							break;
						case "olive":
							colorSlave.skinColor = "#B6784E";
							colorSlave.areolaColor = "#8F5A45";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#9e4c44";
							break;
						case "bronze":
							colorSlave.skinColor = "#B6784E";
							colorSlave.areolaColor = "#8F5A45";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "dark olive":
							colorSlave.skinColor = "#8B644F";
							colorSlave.areolaColor = "#7B5749";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "dark":
						case "light beige":
							colorSlave.skinColor = "#775031";
							colorSlave.areolaColor = "#69452F";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#714536";
							break;
						case "beige":
						case "dark beige":
						case "light brown":
							colorSlave.skinColor = "#774A31";
							colorSlave.areolaColor = "#614330";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#5d2f1b";
							break;
						case "brown":
							colorSlave.skinColor = "#774A31";
							colorSlave.areolaColor = "#614330";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#714536";
							break;
						case "dark brown":
							colorSlave.skinColor = "#74523E";
							colorSlave.areolaColor = "#573F30";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "black":
							colorSlave.skinColor = "#6B4B4B";
							colorSlave.areolaColor = "#473426";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "ebony":
							colorSlave.skinColor = "#634F45";
							colorSlave.areolaColor = "#4D3A2E";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#403030";
							break;
						case "pure black":
							colorSlave.skinColor = "#634F45";
							colorSlave.areolaColor = "#4D3A2E";
							colorSlave.labiaColor = "#F977A3";
							break;
						default:
							colorSlave.skinColor = "#B6784E";
							colorSlave.areolaColor = "#8F5A45";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#9e4c44";
					}
					break;

				case "asian":
					switch (artSlave.skin) {
						case "pure white":
						case "ivory":
						case "white":
							colorSlave.skinColor = "#FFF8EE";
							colorSlave.areolaColor = "#F7DBD0";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "extremely pale":
						case "very pale":
							colorSlave.skinColor = "#FFF8EE";
							colorSlave.areolaColor = "#F7DBD0";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#ffb9ca";
							break;
						case "pale":
							colorSlave.skinColor = "#F5E7DC";
							colorSlave.areolaColor = "#EABFB3";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#ffb9ca";
							break;
						case "extremely fair":
							colorSlave.skinColor = "#F5E7DC";
							colorSlave.areolaColor = "#EABFB3";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "very fair":
							colorSlave.skinColor = "#F5D4B5";
							colorSlave.areolaColor = "#CB988B";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "fair":
							colorSlave.skinColor = "#F5D4B5";
							colorSlave.areolaColor = "#CB988B";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#ce6876";
							break;
						case "light":
							colorSlave.skinColor = "#F4D1A3";
							colorSlave.areolaColor = "#BA8E83";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#ce6876";
							break;
						case "light olive":
							colorSlave.skinColor = "#CFB48D";
							colorSlave.areolaColor = "#AC8074";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "sun tanned":
						case "spray tanned":
						case "tan":
							colorSlave.skinColor = "#CFB48D";
							colorSlave.areolaColor = "#AC8074";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#c1a785";
							break;
						case "olive":
							colorSlave.skinColor = "#C38C4D";
							colorSlave.areolaColor = "#A67A6F";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#9e4c44";
							break;
						case "bronze":
							colorSlave.skinColor = "#C38C4D";
							colorSlave.areolaColor = "#A67A6F";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "dark olive":
							colorSlave.skinColor = "#9A774A";
							colorSlave.areolaColor = "#855E4E";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#9e4c44";
							break;
						case "dark":
						case "light beige":
							colorSlave.skinColor = "#855834";
							colorSlave.areolaColor = "#734B2F";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#714536";
							break;
						case "beige":
						case "dark beige":
						case "light brown":
							colorSlave.skinColor = "#83522B";
							colorSlave.areolaColor = "#68442A";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#5d2f1b";
							break;
						case "brown":
							colorSlave.skinColor = "#83522B";
							colorSlave.areolaColor = "#68442A";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#714536";
							break;
						case "dark brown":
						case "black":
							colorSlave.skinColor = "#724826";
							colorSlave.areolaColor = "#5C3D26";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "ebony":
							colorSlave.skinColor = "#583E2F";
							colorSlave.areolaColor = "#3F3A38";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#403030";
							break;
						case "pure black":
							colorSlave.skinColor = "#583E2F";
							colorSlave.areolaColor = "#3F3A38";
							colorSlave.labiaColor = "#F977A3";
							break;
						default:
							colorSlave.skinColor = "#C38C4D";
							colorSlave.areolaColor = "#A67A6F";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#9e4c44";
					}
					break;

				case "middle eastern":
					switch (artSlave.skin) {
						case "pure white":
						case "ivory":
						case "white":
							colorSlave.skinColor = "#E8CFCF";
							colorSlave.areolaColor = "#DCADBC";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "extremely pale":
						case "very pale":
							colorSlave.skinColor = "#E8CFCF";
							colorSlave.areolaColor = "#DCADBC";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#ffb9ca";
							break;
						case "pale":
							colorSlave.skinColor = "#FBCCC6";
							colorSlave.areolaColor = "#E79E8B";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#ffb9ca";
							break;
						case "extremely fair":
							colorSlave.skinColor = "#FBCCC6";
							colorSlave.areolaColor = "#E79E8B";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "very fair":
							colorSlave.skinColor = "#EAAB92";
							colorSlave.areolaColor = "#D27B64";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "fair":
							colorSlave.skinColor = "#EAAB92";
							colorSlave.areolaColor = "#D27B64";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#ce6876";
							break;
						case "light":
							colorSlave.skinColor = "#EDA571";
							colorSlave.areolaColor = "#B16854";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#ce6876";
							break;
						case "light olive":
							colorSlave.skinColor = "#CC8D53";
							colorSlave.areolaColor = "#A7624F";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "sun tanned":
						case "spray tanned":
						case "tan":
							colorSlave.skinColor = "#CC8D53";
							colorSlave.areolaColor = "#A7624F";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#c1a785";
							break;
						case "olive":
							colorSlave.skinColor = "#CA7136";
							colorSlave.areolaColor = "#9B5959";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#9e4c44";
							break;
						case "bronze":
							colorSlave.skinColor = "#CA7136";
							colorSlave.areolaColor = "#9B5959";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "dark olive":
							colorSlave.skinColor = "#84684A";
							colorSlave.areolaColor = "#735143";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "dark":
						case "light beige":
							colorSlave.skinColor = "#684528";
							colorSlave.areolaColor = "#563826";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#714536";
							break;
						case "beige":
						case "dark beige":
						case "light brown":
							colorSlave.skinColor = "#6E4730";
							colorSlave.areolaColor = "#604534";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#5d2f1b";
							break;
						case "brown":
							colorSlave.skinColor = "#6E4730";
							colorSlave.areolaColor = "#604534";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#714536";
							break;
						case "dark brown":
						case "black":
							colorSlave.skinColor = "#604534 ";
							colorSlave.areolaColor = "#514039";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "ebony":
							colorSlave.skinColor = "#583E2F";
							colorSlave.areolaColor = "#3F3A38";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#403030";
							break;
						case "pure black":
							colorSlave.skinColor = "#583E2F";
							colorSlave.areolaColor = "#3F3A38";
							colorSlave.labiaColor = "#F977A3";
							break;
						default:
							colorSlave.skinColor = "#CA7136";
							colorSlave.areolaColor = "#9B5959";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#9e4c44";
					}
					break;

				case "amerindian":
					switch (artSlave.skin) {
						case "pure white":
						case "ivory":
						case "white":
							colorSlave.skinColor = "#FDE4BF";
							colorSlave.areolaColor = "#F0BEAA";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "extremely pale":
						case "very pale":
							colorSlave.skinColor = "#FDE4BF";
							colorSlave.areolaColor = "#F0BEAA";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#ffb9ca";
							break;
						case "pale":
							colorSlave.skinColor = "#F5E7DC";
							colorSlave.areolaColor = "#CDA499";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#ffb9ca";
							break;
						case "extremely fair":
							colorSlave.skinColor = "#F5E7DC";
							colorSlave.areolaColor = "#CDA499";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "very fair":
							colorSlave.skinColor = "#F5D4B5";
							colorSlave.areolaColor = "#CB988B";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "fair":
							colorSlave.skinColor = "#F5D4B5";
							colorSlave.areolaColor = "#CB988B";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#ce6876";
							break;
						case "light":
							colorSlave.skinColor = "#F4D1A3";
							colorSlave.areolaColor = "#BA8E83";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#ce6876";
							break;
						case "light olive":
							colorSlave.skinColor = "#CFB48D";
							colorSlave.areolaColor = "#AC8074";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "sun tanned":
						case "spray tanned":
						case "tan":
							colorSlave.skinColor = "#CFB48D";
							colorSlave.areolaColor = "#AC8074";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#c1a785";
							break;
						case "olive":
							colorSlave.skinColor = "#C38C4D";
							colorSlave.areolaColor = "#A67A6F";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#9e4c44";
							break;
						case "bronze":
							colorSlave.skinColor = "#C38C4D";
							colorSlave.areolaColor = "#A67A6F";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "dark olive":
							colorSlave.skinColor = "#9A774A";
							colorSlave.areolaColor = "#855E4E";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "dark":
						case "light beige":
							colorSlave.skinColor = "#855834";
							colorSlave.areolaColor = "#734B2F";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#714536";
							break;
						case "beige":
						case "dark beige":
						case "light brown":
							colorSlave.skinColor = "#83522B";
							colorSlave.areolaColor = "#68442A";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#5d2f1b";
							break;
						case "brown":
							colorSlave.skinColor = "#83522B";
							colorSlave.areolaColor = "#68442A";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#714536";
							break;
						case "dark brown":
						case "black":
							colorSlave.skinColor = "#724826";
							colorSlave.areolaColor = "#5C3D26";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "ebony":
							colorSlave.skinColor = "#583E2F";
							colorSlave.areolaColor = "#3F3A38";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#403030";
							break;
						case "pure black":
							colorSlave.skinColor = "#583E2F";
							colorSlave.areolaColor = "#3F3A38";
							colorSlave.labiaColor = "#F977A3";
							break;
						default:
							colorSlave.skinColor = "#C38C4D";
							colorSlave.areolaColor = "#A67A6F";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#9e4c44";
					}
					break;

				case "southern european":
					switch (artSlave.skin) {
						case "pure white":
						case "ivory":
						case "white":
							colorSlave.skinColor = "#EBDBE4";
							colorSlave.areolaColor = "#FFE4E0";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "extremely pale":
						case "very pale":
							colorSlave.skinColor = "#EBDBE4";
							colorSlave.areolaColor = "#FFE4E0";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#ffb9ca";
							break;
						case "pale":
							colorSlave.skinColor = "#F0D0CC";
							colorSlave.areolaColor = "#EAACBA";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#ffb9ca";
							break;
						case "extremely fair":
							colorSlave.skinColor = "#F0D0CC";
							colorSlave.areolaColor = "#EAACBA";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "very fair":
							colorSlave.skinColor = "#F1C6B5";
							colorSlave.areolaColor = "#DCA2A9";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "fair":
							colorSlave.skinColor = "#F1C6B5";
							colorSlave.areolaColor = "#DCA2A9";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#ce6876";
							break;
						case "light":
							colorSlave.skinColor = "#F2BC94";
							colorSlave.areolaColor = "#EE8280";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#ce6876";
							break;
						case "light olive":
							colorSlave.skinColor = "#DCA972";
							colorSlave.areolaColor = "#BF7577";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "sun tanned":
						case "spray tanned":
						case "tan":
							colorSlave.skinColor = "#DCA972";
							colorSlave.areolaColor = "#BF7577";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#c1a785";
							break;
						case "olive":
							colorSlave.skinColor = "#D0814C";
							colorSlave.areolaColor = "#A96767";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#9e4c44";
							break;
						case "bronze":
							colorSlave.skinColor = "#D0814C";
							colorSlave.areolaColor = "#A96767";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "dark olive":
							colorSlave.skinColor = "#937453";
							colorSlave.areolaColor = "#7F5A4B";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "dark":
						case "light beige":
							colorSlave.skinColor = "#7F5431";
							colorSlave.areolaColor = "#734B2F";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#714536";
							break;
						case "beige":
						case "dark beige":
						case "light brown":
							colorSlave.skinColor = "#784F2F";
							colorSlave.areolaColor = "#583E2F";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#5d2f1b";
							break;
						case "brown":
							colorSlave.skinColor = "#784F2F";
							colorSlave.areolaColor = "#583E2F";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#714536";
							break;
						case "dark brown":
						case "black":
							colorSlave.skinColor = "#65422C";
							colorSlave.areolaColor = "#4A3A33";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "ebony":
							colorSlave.skinColor = "#583E2F";
							colorSlave.areolaColor = "#3F3A38";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#403030";
							break;
						case "pure black":
							colorSlave.skinColor = "#583E2F";
							colorSlave.areolaColor = "#3F3A38";
							colorSlave.labiaColor = "#F977A3";
							break;
						default:
							colorSlave.skinColor = "#D0814C";
							colorSlave.areolaColor = "#A96767";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#9e4c44";
					}
					break;

				case "semitic":
					switch (artSlave.skin) {
						case "pure white":
						case "ivory":
						case "white":
							colorSlave.skinColor = "#E8CFCF";
							colorSlave.areolaColor = "#DCADBC";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "extremely pale":
						case "very pale":
							colorSlave.skinColor = "#E8CFCF";
							colorSlave.areolaColor = "#DCADBC";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#ffb9ca";
							break;
						case "pale":
							colorSlave.skinColor = "#FBCCC6";
							colorSlave.areolaColor = "#E79E8B";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#ffb9ca";
							break;
						case "extremely fair":
							colorSlave.skinColor = "#FBCCC6";
							colorSlave.areolaColor = "#E79E8B";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "very fair":
							colorSlave.skinColor = "#EAAB92";
							colorSlave.areolaColor = "#D27B64";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "fair":
							colorSlave.skinColor = "#EAAB92";
							colorSlave.areolaColor = "#D27B64";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#ce6876";
							break;
						case "light":
							colorSlave.skinColor = "#EDA571";
							colorSlave.areolaColor = "#B16854";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#ce6876";
							break;
						case "light olive":
							colorSlave.skinColor = "#CC8D53";
							colorSlave.areolaColor = "#A7624F";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "sun tanned":
						case "spray tanned":
						case "tan":
							colorSlave.skinColor = "#CC8D53";
							colorSlave.areolaColor = "#A7624F";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#c1a785";
							break;
						case "olive":
							colorSlave.skinColor = "#CA7136";
							colorSlave.areolaColor = "#9B5959";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#9e4c44";
							break;
						case "bronze":
							colorSlave.skinColor = "#CA7136";
							colorSlave.areolaColor = "#9B5959";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "dark olive":
							colorSlave.skinColor = "#84684A";
							colorSlave.areolaColor = "#735143";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "dark":
						case "light beige":
							colorSlave.skinColor = "#684528";
							colorSlave.areolaColor = "#563826";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#714536";
							break;
						case "beige":
						case "dark beige":
						case "light brown":
							colorSlave.skinColor = "#6E4730";
							colorSlave.areolaColor = "#604534";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#5d2f1b";
							break;
						case "brown":
							colorSlave.skinColor = "#6E4730";
							colorSlave.areolaColor = "#604534";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#714536";
							break;
						case "dark brown":
						case "black":
							colorSlave.skinColor = "#604534 ";
							colorSlave.areolaColor = "#514039";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "ebony":
							colorSlave.skinColor = "#583E2F";
							colorSlave.areolaColor = "#3F3A38";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#403030";
							break;
						case "pure black":
							colorSlave.skinColor = "#583E2F";
							colorSlave.areolaColor = "#3F3A38";
							colorSlave.labiaColor = "#F977A3";
							break;
						default:
							colorSlave.skinColor = "#CA7136";
							colorSlave.areolaColor = "#9B5959";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#9e4c44";
					}
					break;

				case "malay":
					switch (artSlave.skin) {
						case "pure white":
						case "ivory":
						case "white":
							colorSlave.skinColor = "#FBD1B2";
							colorSlave.areolaColor = "#F39E7D";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "extremely pale":
						case "very pale":
							colorSlave.skinColor = "#FBD1B2";
							colorSlave.areolaColor = "#F39E7D";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#ffb9ca";
							break;
						case "pale":
							colorSlave.skinColor = "#E8B892";
							colorSlave.areolaColor = "#E2856C";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#ffb9ca";
							break;
						case "extremely fair":
							colorSlave.skinColor = "#E8B892";
							colorSlave.areolaColor = "#E2856C";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "very fair":
							colorSlave.skinColor = "#EA9870";
							colorSlave.areolaColor = "#BE6C56";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "fair":
							colorSlave.skinColor = "#EA9870";
							colorSlave.areolaColor = "#BE6C56";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#ce6876";
							break;
						case "light":
							colorSlave.skinColor = "#EA9760";
							colorSlave.areolaColor = "#AB6755";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#ce6876";
							break;
						case "light olive":
							colorSlave.skinColor = "#BA855E";
							colorSlave.areolaColor = "#976051";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "sun tanned":
						case "spray tanned":
						case "tan":
							colorSlave.skinColor = "#BA855E";
							colorSlave.areolaColor = "#976051";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#c1a785";
							break;
						case "olive":
							colorSlave.skinColor = "#A46138";
							colorSlave.areolaColor = "#8F5E51";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#9e4c44";
							break;
						case "bronze":
							colorSlave.skinColor = "#A46138";
							colorSlave.areolaColor = "#8F5E51";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "dark olive":
							colorSlave.skinColor = "#7C563C";
							colorSlave.areolaColor = "#70493A";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "dark":
						case "light beige":
							colorSlave.skinColor = "#804A28";
							colorSlave.areolaColor = "#5F3F27";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#714536";
							break;
						case "beige":
						case "dark beige":
						case "light brown":
							colorSlave.skinColor = "#6F4523";
							colorSlave.areolaColor = "#623C20";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#5d2f1b";
							break;
						case "brown":
							colorSlave.skinColor = "#6F4523";
							colorSlave.areolaColor = "#623C20";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#714536";
							break;
						case "dark brown":
						case "black":
							colorSlave.skinColor = "#6F3E27";
							colorSlave.areolaColor = "#553823";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "ebony":
							colorSlave.skinColor = "#583E2F";
							colorSlave.areolaColor = "#3F3A38";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#403030";
							break;
						case "pure black":
							colorSlave.skinColor = "#583E2F";
							colorSlave.areolaColor = "#3F3A38";
							colorSlave.labiaColor = "#F977A3";
							break;
						default:
							colorSlave.skinColor = "#A46138";
							colorSlave.areolaColor = "#8F5E51";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#9e4c44";
					}
					break;

				case "indo-aryan":
					switch (artSlave.skin) {
						case "pure white":
						case "ivory":
						case "white":
							colorSlave.skinColor = "#F8D4BE";
							colorSlave.areolaColor = "#F8B6A4";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "extremely pale":
						case "very pale":
							colorSlave.skinColor = "#F8D4BE";
							colorSlave.areolaColor = "#F8B6A4";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#ffb9ca";
							break;
						case "pale":
							colorSlave.skinColor = "#EFCCAF";
							colorSlave.areolaColor = "#EA9B86";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#ffb9ca";
							break;
						case "extremely fair":
							colorSlave.skinColor = "#EFCCAF";
							colorSlave.areolaColor = "#EA9B86";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "very fair":
							colorSlave.skinColor = "#FCC49A";
							colorSlave.areolaColor = "#D29577";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "fair":
							colorSlave.skinColor = "#FCC49A";
							colorSlave.areolaColor = "#D29577";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#ce6876";
							break;
						case "light":
							colorSlave.skinColor = "#E8B68E";
							colorSlave.areolaColor = "#D08661";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#ce6876";
							break;
						case "light olive":
							colorSlave.skinColor = "#C17848";
							colorSlave.areolaColor = "#C36E45";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "sun tanned":
						case "spray tanned":
						case "tan":
							colorSlave.skinColor = "#C17848";
							colorSlave.areolaColor = "#C36E45";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#c1a785";
							break;
						case "olive":
							colorSlave.skinColor = "#C17848";
							colorSlave.areolaColor = "#A75A34";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#9e4c44";
							break;
						case "bronze":
							colorSlave.skinColor = "#C17848";
							colorSlave.areolaColor = "#A75A34";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "dark olive":
							colorSlave.skinColor = "#83684B";
							colorSlave.areolaColor = "#715043";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "dark":
						case "light beige":
							colorSlave.skinColor = "#8A593C";
							colorSlave.areolaColor = "#714931";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#714536";
							break;
						case "beige":
						case "dark beige":
						case "light brown":
							colorSlave.skinColor = "#845834";
							colorSlave.areolaColor = "#614635";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#5d2f1b";
							break;
						case "brown":
							colorSlave.skinColor = "#845834";
							colorSlave.areolaColor = "#614635";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#714536";
							break;
						case "dark brown":
						case "black":
							colorSlave.skinColor = "#7C5842";
							colorSlave.areolaColor = "#5F4538";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "ebony":
							colorSlave.skinColor = "#6B5449";
							colorSlave.areolaColor = "#473C37";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#403030";
							break;
						case "pure black":
							colorSlave.skinColor = "#6B5449";
							colorSlave.areolaColor = "#473C37";
							colorSlave.labiaColor = "#F977A3";
							break;
						default:
							colorSlave.skinColor = "#C17848";
							colorSlave.areolaColor = "#A75A34";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#9e4c44";
					}
					break;

				case "pacific islander":
					switch (artSlave.skin) {
						case "pure white":
						case "ivory":
						case "white":
							colorSlave.skinColor = "#FBD1B2";
							colorSlave.areolaColor = "#F39E7D";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "extremely pale":
						case "very pale":
							colorSlave.skinColor = "#FBD1B2";
							colorSlave.areolaColor = "#F39E7D";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#ffb9ca";
							break;
						case "pale":
							colorSlave.skinColor = "#E8B892";
							colorSlave.areolaColor = "#E2856C";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#ffb9ca";
							break;
						case "extremely fair":
							colorSlave.skinColor = "#E8B892";
							colorSlave.areolaColor = "#E2856C";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "very fair":
							colorSlave.skinColor = "#EA9870";
							colorSlave.areolaColor = "#BE6C56";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "fair":
							colorSlave.skinColor = "#EA9870";
							colorSlave.areolaColor = "#BE6C56";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#ce6876";
							break;
						case "light":
							colorSlave.skinColor = "#EA9760";
							colorSlave.areolaColor = "#AB6755";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#ce6876";
							break;
						case "light olive":
							colorSlave.skinColor = "#BA855E";
							colorSlave.areolaColor = "#976051";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "sun tanned":
						case "spray tanned":
						case "tan":
							colorSlave.skinColor = "#BA855E";
							colorSlave.areolaColor = "#976051";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#c1a785";
							break;
						case "olive":
							colorSlave.skinColor = "#A46138";
							colorSlave.areolaColor = "#8F5E51";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#9e4c44";
							break;
						case "bronze":
							colorSlave.skinColor = "#A46138";
							colorSlave.areolaColor = "#8F5E51";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "dark olive":
							colorSlave.skinColor = "#7C563C";
							colorSlave.areolaColor = "#70493A";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "dark":
						case "light beige":
							colorSlave.skinColor = "#804A28";
							colorSlave.areolaColor = "#5F3F27";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#714536";
							break;
						case "beige":
						case "dark beige":
						case "light brown":
							colorSlave.skinColor = "#6F4523";
							colorSlave.areolaColor = "#623C20";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#5d2f1b";
							break;
						case "brown":
							colorSlave.skinColor = "#6F4523";
							colorSlave.areolaColor = "#623C20";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#714536";
							break;
						case "dark brown":
						case "black":
							colorSlave.skinColor = "#6F3E27";
							colorSlave.areolaColor = "#553823";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "ebony":
							colorSlave.skinColor = "#583E2F";
							colorSlave.areolaColor = "#3F3A38";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#403030";
							break;
						case "pure black":
							colorSlave.skinColor = "#583E2F";
							colorSlave.areolaColor = "#3F3A38";
							colorSlave.labiaColor = "#F977A3";
							break;
						default:
							colorSlave.skinColor = "#A46138";
							colorSlave.areolaColor = "#8F5E51";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#9e4c44";
					}
					break;

				case "mixed race":
					switch (artSlave.skin) {
						case "pure white":
						case "ivory":
						case "white":
							colorSlave.skinColor = "#FEE5CC";
							colorSlave.areolaColor = "#E3BBAB";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "extremely pale":
						case "very pale":
							colorSlave.skinColor = "#FEE5CC";
							colorSlave.areolaColor = "#E3BBAB";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#ffb9ca";
							break;
						case "pale":
							colorSlave.skinColor = "#E6C2B0";
							colorSlave.areolaColor = "#D1A695";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#ffb9ca";
							break;
						case "extremely fair":
							colorSlave.skinColor = "#E6C2B0";
							colorSlave.areolaColor = "#D1A695";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "very fair":
							colorSlave.skinColor = "#E1B59F";
							colorSlave.areolaColor = "#B48D7E";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "fair":
							colorSlave.skinColor = "#E1B59F";
							colorSlave.areolaColor = "#B48D7E";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#ce6876";
							break;
						case "light":
							colorSlave.skinColor = "#DAA782";
							colorSlave.areolaColor = "#9E7666";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#ce6876";
							break;
						case "light olive":
							colorSlave.skinColor = "#B27554";
							colorSlave.areolaColor = "#92684C";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "sun tanned":
						case "spray tanned":
						case "tan":
							colorSlave.skinColor = "#B27554";
							colorSlave.areolaColor = "#92684C";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#c1a785";
							break;
						case "olive":
							colorSlave.skinColor = "#B6784E";
							colorSlave.areolaColor = "#8F5A45";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#9e4c44";
							break;
						case "bronze":
							colorSlave.skinColor = "#B6784E";
							colorSlave.areolaColor = "#8F5A45";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "dark olive":
							colorSlave.skinColor = "#8B644F";
							colorSlave.areolaColor = "#7B5749";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "dark":
						case "light beige":
							colorSlave.skinColor = "#775031";
							colorSlave.areolaColor = "#69452F";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#714536";
							break;
						case "beige":
						case "dark beige":
						case "light brown":
							colorSlave.skinColor = "#774A31";
							colorSlave.areolaColor = "#5E4434";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#5d2f1b";
							break;
						case "brown":
							colorSlave.skinColor = "#774A31";
							colorSlave.areolaColor = "#5E4434";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#714536";
							break;
						case "dark brown":
							colorSlave.skinColor = "#74523E";
							colorSlave.areolaColor = "#574135";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "black":
							colorSlave.skinColor = "#6B4B4B";
							colorSlave.areolaColor = "#413228";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "ebony":
							colorSlave.skinColor = "#634F45";
							colorSlave.areolaColor = "#4E3C32";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#403030";
							break;
						case "pure black":
							colorSlave.skinColor = "#634F45";
							colorSlave.areolaColor = "#4E3C32";
							colorSlave.labiaColor = "#F977A3";
							break;
						default:
							colorSlave.skinColor = "#B6784E";
							colorSlave.areolaColor = "#8F5A45";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#9e4c44";
					}
					break;

				default:
					switch (artSlave.skin) {
						case "pure white":
						case "ivory":
						case "white":
							colorSlave.skinColor = "#FEE5CC";
							colorSlave.areolaColor = "#E3BBAB";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "extremely pale":
						case "very pale":
							colorSlave.skinColor = "#FEE5CC";
							colorSlave.areolaColor = "#E3BBAB";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#ffb9ca";
							break;
						case "pale":
							colorSlave.skinColor = "#E6C2B0";
							colorSlave.areolaColor = "#D1A695";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#ffb9ca";
							break;
						case "extremely fair":
							colorSlave.skinColor = "#E6C2B0";
							colorSlave.areolaColor = "#D1A695";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "very fair":
							colorSlave.skinColor = "#E1B59F";
							colorSlave.areolaColor = "#B48D7E";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "fair":
							colorSlave.skinColor = "#E1B59F";
							colorSlave.areolaColor = "#B48D7E";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#ce6876";
							break;
						case "light":
							colorSlave.skinColor = "#DAA782";
							colorSlave.areolaColor = "#9E7666";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#ce6876";
							break;
						case "light olive":
							colorSlave.skinColor = "#B27554";
							colorSlave.areolaColor = "#92684C";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "sun tanned":
						case "spray tanned":
						case "tan":
							colorSlave.skinColor = "#B27554";
							colorSlave.areolaColor = "#92684C";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#c1a785";
							break;
						case "olive":
							colorSlave.skinColor = "#B6784E";
							colorSlave.areolaColor = "#8F5A45";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#9e4c44";
							break;
						case "bronze":
							colorSlave.skinColor = "#B6784E";
							colorSlave.areolaColor = "#8F5A45";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "dark olive":
							colorSlave.skinColor = "#8B644F";
							colorSlave.areolaColor = "#7B5749";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "dark":
						case "light beige":
							colorSlave.skinColor = "#775031";
							colorSlave.areolaColor = "#69452F";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#714536";
							break;
						case "beige":
						case "dark beige":
						case "light brown":
							colorSlave.skinColor = "#774A31";
							colorSlave.areolaColor = "#5E4434";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#5d2f1b";
							break;
						case "brown":
							colorSlave.skinColor = "#774A31";
							colorSlave.areolaColor = "#5E4434";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#714536";
							break;
						case "dark brown":
							colorSlave.skinColor = "#74523E";
							colorSlave.areolaColor = "#574135";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "black":
							colorSlave.skinColor = "#6B4B4B";
							colorSlave.areolaColor = "#413228";
							colorSlave.labiaColor = "#F977A3";
							break;
						case "ebony":
							colorSlave.skinColor = "#634F45";
							colorSlave.areolaColor = "#4E3C32";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#403030";
							break;
						case "pure black":
							colorSlave.skinColor = "#634F45";
							colorSlave.areolaColor = "#4E3C32";
							colorSlave.labiaColor = "#F977A3";
							break;
						default:
							colorSlave.skinColor = "#B6784E";
							colorSlave.areolaColor = "#8F5A45";
							colorSlave.labiaColor = "#F977A3";
							colorSlave.lipsColor = "#9e4c44";
					}
			}
	}
	colorSlave.lipsColor = (colorSlave.lipsColor === "") ? colorSlave.areolaColor : colorSlave.lipsColor;
	return colorSlave;
};

/**
 * Generate a new unique CSS display class name for slave art.
 * Guarantees uniqueness using a passage temporary.
 * @returns {string}
 */
App.Art.generateDisplayClass = function() {
	const T = State.temporary;
	if (T.artDisplayID > 0) {
		T.artDisplayID++;
	} else {
		T.artDisplayID = 1;
	}
	return `art${T.artDisplayID}`;
};
