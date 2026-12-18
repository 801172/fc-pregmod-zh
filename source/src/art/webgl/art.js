
/**
 * Converts a hex color string to normalized RGB values
 * @param {string} hex
 * @returns {number[]}
 */
App.Art.hexToRgb = function(hex) {
	hex = hex.replace('#', '');
	let r = parseInt(hex.substring(0, 2), 16);
	let g = parseInt(hex.substring(2, 4), 16);
	let b = parseInt(hex.substring(4, 6), 16);
	return [r/255, g/255, b/255];
};

/**
 * Converts normalized RGB values to a hex color string
 * @param {number[]} rgb
 * @returns {string}
 */
App.Art.rgbToHex = function(rgb) {
	let r = Math.round(rgb[0] * 255).toString(16).padStart(2, '0');
	let g = Math.round(rgb[1] * 255).toString(16).padStart(2, '0');
	let b = Math.round(rgb[2] * 255).toString(16).padStart(2, '0');
	return `#${r}${g}${b}`;
};

App.Art.seed = 0;

/**
 * Sets the deterministic random seed used by art generation
 * @param {FC.SlaveState} slave
 * @param {number} offset
 * @returns {number}
 */
App.Art.setSeed = function(slave, offset) {
	App.Art.seed = slave.natural.artSeed + offset;
	return App.Art.seed;
};

/**
 * Returns a deterministic pseudo-random number in [0, 1)
 * @returns {number}
 */
App.Art.random = function() {
	App.Art.seed += 1;
	let x = Math.sin(App.Art.seed) * 10000;
	return x - Math.floor(x);
};

/**
 * Finds a material by id in a scene
 * @param {*} scene
 * @param {string} id
 * @returns {*}
 */
App.Art.getMaterialById = function(scene, id) {
	for (const material of scene.materials) {
		if (material.matId === id) {
			return material;
		}
	}
	return null;
};

/**
 * Finds a figure by id in a scene
 * @param {*} scene
 * @param {string} id
 * @returns {*}
 */
App.Art.getFigureById = function(scene, id) {
	for (const fig of scene.models[0].figures) {
		if (fig.figId === id) {
			return fig;
		}
	}
	return null;
};

/**
 * Finds a morph by id in a scene
 * @param {*} scene
 * @param {string} id
 * @returns {*}
 */
App.Art.getMorphById = function(scene, id) {
	for (const morph of scene.models[0].morphs) {
		if (morph.morphId === id) {
			return morph;
		}
	}
	return null;
};

/**
 * Finds a surface by id in a scene
 * @param {*} scene
 * @param {string} id
 * @returns {*}
 */
App.Art.getSurfaceById = function(scene, id) {
	for (const figure of scene.models[0].figures) {
		for (const surface of figure.surfaces) {
			if (surface.surfaceId === id) {
				return surface;
			}
		}
	}
	return null;
};

/**
 * Gets material ids assigned to a surface
 * @param {*} scene
 * @param {string} id
 * @returns {*}
 */
App.Art.getMatIdsBySurface = function(scene, id) {
	for (const figure of scene.models[0].figures) {
		for (const surface of figure.surfaces) {
			if (surface .surfaceId === id) {
				return surface.matIds;
			}
		}
	}
};

/**
 * Resets all morph values to their default scene values
 * @param {*} scene
 * @returns {void}
 */
App.Art.resetMorphs = function(scene) {
	for (let i =0; i < scene.models[0].morphs.length; i++) {
		scene.models[0].morphs[i].value = App.Art.defaultScene.models[0].morphs[i].value;
	}
};

/**
 * Collects runtime art parameters for a slave
 * @param {FC.SlaveState} slave
 * @returns {object}
 */
App.Art.getArtParams = function(slave) {
	let p = {};

	p.hideDick = false;
	p.hideVagina = false;
	p.hideHair = false;
	p.hideNipples = false;
	p.applyBulge = false;
	p.applyPanty = true;

	let customOutfitsCategory = V.customOutfits?.[slave.clothes];
	let customOutfit = customOutfitsCategory?.[slave.customOutfit];
	if (customOutfit) {
		customOutfit.flags.forEach(f => {
			p[f] = true;
		});
	}
	p.animVars = [[0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], ["", "", "", "", "", ""], [0, 0, 0, 0, 0, 0], jsEither([true, false])];

	p.underage = slave.age < 18 || slave.visualAge < 18;
	p.height = Math.max(slave.height, 140); // clamp underage
	p.age = Math.max(slave.visualAge, 18);

	p.outfitElements = App.Art.getSlaveOutfitElements(slave);
	p.hasExtremeHeels = (p.outfitElements.includes("extreme heels") || p.outfitElements.includes("extreme platform heels"));

	return p;
};

/**
 * Builds a flattened list of outfit-related elements
 * @param {FC.SlaveState} slave
 * @returns {string[]}
 */
App.Art.getSlaveOutfitElements = function(slave) {
	let elements = [];
	elements.push(slave.clothes);

	elements.push(slave.vaginalAccessory);
	elements.push(slave.buttplug);
	elements.push(slave.bellyAccessory);
	elements.push(slave.legAccessory);
	elements.push(slave.armAccessory);
	elements.push(slave.shoes);
	elements.push(slave.collar);
	elements.push(slave.faceAccessory);
	elements.push(slave.eyewear);
	elements.push(slave.mouthAccessory);

	const bundle = App.Art.outfitBundles?.[slave.clothes];
	if (bundle) {
		let overrides = bundle?.overrides;
		if (overrides) {
			for (let target in overrides) {
				if (elements.includes(target)) {
					let override = overrides[target];
					elements.deleteAll(target);
					elements.push(override);
				}
			}
		}
	}

	return elements;
};

/**
 * Checks whether clothing overrides include a target element
 * @param {string} clothes
 * @param {string} target
 * @returns {boolean|undefined}
 */
App.Art.outfitOverridesHasElement = function(clothes, target) {
	const bundle = App.Art.outfitBundles?.[clothes];
	if (bundle) {
		let overrides = bundle?.overrides;
		if (overrides) {
			return (target in overrides);
		}
	}
};

/**
 * Applies figure visibility configuration to the scene
 * @param {FC.SlaveState} slave
 * @param {*} scene
 * @param {object} p
 * @returns {void}
 */
App.Art.applyFigures = function(slave, scene, p) {
	App.Art.seed = App.Art.setSeed(slave, 0);
	let figures = [];

	App.Art.outfitFigures = [];
	let customOutfitsCategory = V.customOutfits?.[slave.clothes];
	let customOutfit = customOutfitsCategory?.[slave.customOutfit];

	if (customOutfit) {
		App.Art.outfitFigures = [...customOutfit.figures];
	} else {
		for (let element of p.outfitElements) {
			const bundle = App.Art.outfitBundles?.[element];
			if (bundle) {
				// push figures
				for (let figure of bundle.figures ?? []) {
					App.Art.outfitFigures.push(figure);
				}
				// set flags
				for (let flag of bundle.flags ?? []) {
					if (!p.hasOwnProperty(flag)) { continue; }
					p[flag] = true;
				}
			}
		}
	}

	if (p.underage) {
		if (p.applyPanty) {
			figures.push("Simple Panty");
		}
		p.hideDick = true;
	}

	if (slave.chastityAnus || slave.chastityVagina || slave.chastityPenis) {
		figures.push("Chastity Belt Base");
		if (slave.chastityAnus) {
			figures.push("带孔贞操带肛门帽");
		}
		if (slave.chastityVagina || slave.chastityPenis) {
			figures.push("带孔贞操带阴道盖");
			p.hideDick = true;
		}
	}

	if (slave.piercing.ear.weight === 1) { figures.push("Light Piercing Left Ear", "Light Piercing Left Ear"); }
	if (slave.piercing.nose.weight === 1) { figures.push("Light Piercing Left Nose"); }
	if (slave.piercing.nose.weight === 2) { figures.push("Heavy Piercing Nose"); }
	if (slave.piercing.eyebrow.weight === 1) { figures.push("Light Piercing Left Eyebrow"); }
	if (slave.piercing.lips.weight === 1) { figures.push("Light Piercing Right Lips"); }
	if (slave.piercing.navel.weight === 1) { figures.push("Light Piercing Belly"); }
	if (slave.piercing.areola.weight === 1) { figures.push("Light Piercing Left Areola"); }
	if (slave.piercing.nipple.weight === 1) { figures.push("Light Piercing Left Nipple", "Light Piercing Right Nipple"); }
	if (slave.piercing.nipple.weight === 2) { figures.push("Heavy Piercing Left Nipple", "Heavy Piercing Right Nipple"); }
	if (slave.piercing.corset.weight === 2) { figures.push("Heavy Piercing Corset"); }
	if (slave.piercing.dick.weight === 2 && slave.dick > 0 && !p.hideDick) { figures.push("Heavy Piercing Dick"); }

	if (!slave.arm.left && slave.PLimb > 0) {
		figures.push("Amputee Cap Arm Left");
	}
	if (!slave.arm.right && slave.PLimb > 0) {
		figures.push("Amputee Cap Arm Right");
	}

	if (!slave.arm.left && slave.PLimb > 0) { figures.push("Amputee Cap Arm Left" ); }
	if (!slave.arm.right && slave.PLimb > 0) { figures.push("Amputee Cap Arm Right" ); }

	figures.push("Genesis 8 Female");
	figures.push("Genesis 8 Female Eyelashes");

	if (!p.hideVagina) { figures.push("Victoria 8 新增生殖器 - 颜色图层" ); }
	if (!p.hideDick) { figures.push("Futalicious Shell"); }

	if (!p.hideHair) {
		const hairLengthKey = slave.hLength < 50 ? "short#" : "long#";
		const hairStyle = slave.hStyle;
		const bundleKey = hairLengthKey + hairStyle;

		const bundle = App.Art.outfitBundles?.[bundleKey];
		if (bundle) {
			for (let figure of bundle.figures ?? []) {
				figures.push(figure);
			}
		}
	}

	figures = figures.concat(App.Art.outfitFigures);

	for (let i=0; i < scene.models[0].figures.length; i++) {
		scene.models[0].figures[i].visible = false;
		for (let j =0; j < figures.length; j++) {
			if (scene.models[0].figures[i].figId === figures[j]) {
				scene.models[0].figures[i].visible = true;
			}
		}
	}
};

/**
 * Applies surface visibility and material-layer mappings to the scene
 * @param {FC.SlaveState} slave
 * @param {*} scene
 * @param {object} p
 * @returns {void}
 */
App.Art.applySurfaces = function(slave, scene, p) {
	App.Art.seed = App.Art.setSeed(slave, 1000);

	let glansFutaliciousShellLayers = ["ao_surface", "TemplateFutalicious_Genitalia_G8F_Glans_Futalicious_Shell"];
	let shaftFutaliciousShellLayers = ["ao_surface", "TemplateFutalicious_Genitalia_G8F_Glans_Futalicious_Shell"];
	let testiclesFutaliciousShellLayers = ["ao_surface", "TemplateFutalicious_Genitalia_G8F_Glans_Futalicious_Shell"];
	let torsoFrontFutaliciousShellLayers = ["ao_surface", "TemplateFutalicious_Genitalia_G8F_Glans_Futalicious_Shell"];
	let torsoMiddleFutaliciousShellLayers = ["ao_surface", "TemplateFutalicious_Genitalia_G8F_Glans_Futalicious_Shell"];
	let torsoBackFutaliciousShellLayers = ["ao_surface", "TemplateFutalicious_Genitalia_G8F_Glans_Futalicious_Shell"];
	let rectumFutaliciousShellLayers = ["ao_surface", "TemplateFutalicious_Genitalia_G8F_Glans_Futalicious_Shell"];
	let torsoFrontLayers = ["ao_surface", "TemplateTorso", "skindetail_blotches_torso", "skindetail_pores_torso", "skindetail_fine_torso", "skindetail_veins_torso"];
	let torsoMiddleLayers = ["ao_surface", "TemplateTorso", "skindetail_blotches_torso", "skindetail_pores_torso", "skindetail_fine_torso", "skindetail_veins_torso"];
	let torsoBackLayers = ["ao_surface", "TemplateTorso", "skindetail_blotches_torso", "skindetail_pores_torso", "skindetail_fine_torso", "skindetail_veins_torso"];
	let genitaliaLayers = ["ao_surface", "TemplateGenitalia", "skindetail_blotches_torso", "skindetail_pores_torso", "skindetail_fine_torso", "skindetail_veins_torso"];
	let anusLayers = ["ao_surface", "TemplateAnus", "skindetail_blotches_torso", "skindetail_pores_torso", "skindetail_fine_torso", "skindetail_veins_torso"];
	let torsoLayers = ["TemplateTorso", "skindetail_blotches_torso", "skindetail_pores_torso", "skindetail_fine_torso", "skindetail_veins_torso"];
	let faceLayers = ["TemplateFace", "skindetail_blotches_face", "skindetail_pores_face", "skindetail_fine_face", "skindetail_veins_face"];
	let lipsLayers = ["TemplateLips", "lips_mask"];
	let earsLayers = ["TemplateEars", "skindetail_blotches_face", "skindetail_pores_face", "skindetail_fine_face", "skindetail_veins_face"];
	let legsLayers = ["TemplateLegs", "skindetail_blotches_legs", "skindetail_pores_legs", "skindetail_fine_legs", "skindetail_veins_legs"];
	let armsLayers = ["TemplateArms", "skindetail_blotches_arms", "skindetail_pores_arms", "skindetail_fine_arms", "skindetail_veins_arms"];
	let eyesocketLayers = ["TemplateFace"];
	let toenailsLayers = ["TemplateToenails"];
	let fingernailsLayers = ["TemplateFingernails"];

	/** @type {[string, string, boolean|(string[])][]} */
	let surfaces = [];

	let showDick = (slave.dick !== 0 || (!(slave.scrotum <= 0 || slave.balls <= 0))) && !p.hideDick;

	surfaces.push(["Futalicious_Genitalia_G8F_Shaft_Futalicious_Shell", "visible", showDick]);
	surfaces.push(["Futalicious_Genitalia_G8F_Glans_Futalicious_Shell", "visible", showDick]);
	surfaces.push(["Futalicious_Genitalia_G8F_睾丸_Futalicious_Shell", "visible", showDick]);
	surfaces.push(["Futalicious_Genitalia_G8F_Torso_Front_Futalicious_Shell", "visible", showDick]);
	surfaces.push(["Futalicious_Genitalia_G8F_Torso_Middle_Futalicious_Shell", "visible", showDick]);
	surfaces.push(["Futalicious_Genitalia_G8F_Torso_Back_Futalicious_Shell", "visible", showDick]);
	surfaces.push(["Futalicious_Genitalia_G8F_Rectum_Futalicious_Shell", "visible", false]);
	surfaces.push(["Torso_Front", "visible", showDick]);
	surfaces.push(["Torso_Middle", "visible", showDick]);
	surfaces.push(["Torso_Back", "visible", showDick]);

	surfaces.push(["Genitalia", "visible", true]);
	surfaces.push(["Anus", "visible", true]);
	surfaces.push(["new_gens_V8_1840_Genitalia", "visible", true]);
	surfaces.push(["new_gens_V8_1840_Anus", "visible", true]);

	switch (slave.hStyle) {
		case "pixie cut":
		case "bob cut":
		case "buzzcut":
		case "trimmed":
			torsoLayers.push("shaved_torso");
			faceLayers.push("shaved_face");
			break;
		case "bald":
		case "shaved":
		default:
			break;
	}

	switch (slave.eyebrowFullness) {
		case "bald":
		case "shaved":
			break;
		case "pencil-thin":
			faceLayers.push("eyebrow_pencil");
			break;
		case "thin":
			faceLayers.push("eyebrow_thin");
			break;
		case "threaded":
			faceLayers.push("eyebrow_threaded");
			break;
		case "natural":
			faceLayers.push("eyebrow_natural");
			break;
		case "tapered":
			faceLayers.push("eyebrow_tapered");
			break;
		case "thick":
			faceLayers.push("eyebrow_thick");
			break;
		case "bushy":
			faceLayers.push("eyebrow_bushy");
			break;
	}

	switch (slave.makeup) {
		case 1:
			// Nice
			faceLayers.push("makeup_nice_eyes");
			break;
		case 2:
			// Gorgeous
			faceLayers.push("makeup_gorgeous_eyes");
			faceLayers.push("makeup_gorgeous_blush");
			break;
		case 3:
			// Hair coordinated
			faceLayers.push("makeup_nice_eyes");
			break;
		case 4:
			// Slutty
			faceLayers.push("makeup_slutty_eyes");
			faceLayers.push("makeup_slutty_blush");
			break;
		case 5:
			// Neon
			faceLayers.push("makeup_neon_eyes");
			break;
		case 6:
			// Neon hair coordinated
			faceLayers.push("makeup_neon_eyes");
			break;
		case 7:
			// Metallic
			faceLayers.push("makeup_metallic_eyes");
			break;
		case 8:
			// Metallic hair coordinated
			faceLayers.push("makeup_metallic_eyes");
			break;
	}

	let pubicStyle = "";
	if (slave.physicalAge >= Math.min(slave.pubertyAgeXX, slave.pubertyAgeXY)) {
		switch (slave.pubicHStyle) {
			case "hairless":
			case "waxed":
			case "bald":
				break;
			case "neat":
				pubicStyle = "PubicNeat";
				break;
			case "in a strip":
				pubicStyle = "PubicStrip";
				break;
			case "bushy":
				pubicStyle = "PubicBushy";
				break;
			case "very bushy":
				pubicStyle = "PubicVeryBushy";
				break;
			case "bushy in the front and neat in the rear":
				pubicStyle = "PubicBushyFront";
				break;
			default:
				break;
		}
	}

	if (pubicStyle !== "") {
		torsoLayers.push(pubicStyle);
		genitaliaLayers.push(pubicStyle);
		torsoFrontLayers.push(pubicStyle);
		torsoMiddleLayers.push(pubicStyle);
		torsoFrontFutaliciousShellLayers.push(pubicStyle);
		torsoMiddleFutaliciousShellLayers.push(pubicStyle);
	}

	switch (slave.markings) {
		case "beauty mark":
			torsoLayers.push("skindetail_beauty_marks_torso");
			genitaliaLayers.push("skindetail_beauty_marks_torso");
			faceLayers.push("skindetail_beauty_marks_face");
			armsLayers.push("skindetail_beauty_marks_arms");
			legsLayers.push("skindetail_beauty_marks_legs");
			break;
		case "freckles":
			torsoLayers.push("skindetail_freckles_torso");
			genitaliaLayers.push("skindetail_freckles_torso");
			faceLayers.push("skindetail_freckles_face");
			armsLayers.push("skindetail_freckles_arms");
			legsLayers.push("skindetail_freckles_legs");
			break;
		case "heavily freckled":
			torsoLayers.push("skindetail_heavy_freckles_torso");
			genitaliaLayers.push("skindetail_heavy_freckles_torso");
			faceLayers.push("skindetail_heavy_freckles_face");
			armsLayers.push("skindetail_heavy_freckles_arms");
			legsLayers.push("skindetail_heavy_freckles_legs");
			break;
		case "birthmark":
			torsoLayers.push("skindetail_birthmarks_torso");
	}

	torsoLayers.push("nipple_mask");

	/**
	 * Returns decal placement data for a named body location
	 * @param {string} location
	 * @returns {[(*[]|null), (*|null), (*[]|null)]}
	 */
	function getDecalArea(location) {
		switch (location) {
			case "back": return [[[-0.35, -0.15, 0.1, 0.3], [0.35, -0.15, -0.1, 0.3]], [-0.28, 0.0], torsoLayers];
			case "chest": return [[[-0.1, -0.15, 0.2, 0.08]], [0.0, -0.11], torsoLayers];
			case "left breast": return [[[0.02, -0.07, 0.1, 0.09]], [0.07, -0.05], torsoLayers];
			case "right breast": return [[[-0.12, -0.07, 0.1, 0.09]], [-0.07, -0.05], torsoLayers];
			case "left buttock": return [[[0.25, 0.25, 0.2, 0.1]], [0.32, 0.29], torsoLayers];
			case "right buttock": return [[[-0.45, 0.25, 0.2, 0.1]], [-0.32, 0.29], torsoLayers];
			case "neck": return [[[-0.4, -0.27, 0.8, 0.05]], [0.0, -0.22], torsoLayers];
			case "lower back": return [[[-0.35, 0.1, 0.1, 0.1], [0.35, 0.1, -0.1, 0.1]], [-0.27, 0.15], torsoLayers];
			case "left shoulder": return [[[0.13, -0.2, 0.1, 0.1]], [0.14, -0.17], torsoLayers];
			case "right shoulder": return [[[-0.23, -0.2, 0.1, 0.1]], [-0.14, -0.17], torsoLayers];
			case "left abdomen": return [[[0.00, 0.2, 0.1, 0.1]], [0.05, 0.22], torsoLayers];
			case "right abdomen": return [[[-0.1, 0.2, 0.1, 0.1]], [-0.05, 0.22], torsoLayers];

			case "pubic mound": return [[[-0.05, 0.33, 0.1, 0.04]], [0.0, 0.35], genitaliaLayers];

			case "left cheek": return [[[0.1, 0.1, 0.1, 0.1]], [0.15, 0.15], faceLayers];
			case "right cheek": return [[[-0.2, 0.1, 0.1, 0.1]], [-0.15, 0.15], faceLayers];

			case "left ears": return [[[0.3, -0.45, 0.15, 0.15]], [0.375, -0.375], earsLayers];
			case "right ears": return [[[-0.45, -0.45, 0.15, 0.15]], [-0.375, -0.375], earsLayers];

			case "left hand": return [[[0.28, -0.4, 0.1, 0.3]], [0.32, -0.33], armsLayers];
			case "right hand": return [[[-0.38, 0.1, 0.1, 0.3]], [-0.32, 0.16], armsLayers];
			case "left wrist": return [[[0.18, -0.35, 0.1, 0.2]], [0.22, -0.3], armsLayers];
			case "right wrist": return [[[-0.28, 0.15, 0.1, 0.2]], [-0.22, 0.19], armsLayers];
			case "left lower arm": return [[[-0.05, -0.4, 0.2, 0.25]], [0.05, -0.275], armsLayers];
			case "right lower arm": return [[[-0.15, 0.1, 0.2, 0.25]], [-0.05, 0.225], armsLayers];
			case "left upper arm": return [[[-0.4, -0.45, 0.3, 0.3]], [-0.25, -0.3], armsLayers];
			case "right upper arm": return [[[0.1, 0.05, 0.3, 0.3]], [0.25, 0.2], armsLayers];

			case "left ankle": return [[[0.2, 0.2, 0.25, 0.07]], [0.325, 0.235], legsLayers];
			case "right ankle": return [[[-0.45, 0.2, 0.25, 0.07]], [-0.325, 0.235], legsLayers];
			case "left calf": return [[[0.35, -0.12, 0.1, 0.25]], [0.38, -0.04], legsLayers];
			case "right calf": return [[[-0.45, -0.12, 0.1, 0.25]], [-0.38, -0.04], legsLayers];
			case "left thigh": return [[[0.08, -0.42, 0.32, 0.25]], [0.18, -0.4], legsLayers];
			case "right thigh": return [[[-0.4, -0.42, 0.32, 0.25]], [-0.18, -0.4], legsLayers];
			case "left foot": return [[[0.26, 0.25, 0.12, 0.1]], [0.32, 0.33], legsLayers];
			case "right foot": return [[[-0.38, 0.25, 0.12, 0.1]], [-0.32, 0.33], legsLayers];
			case "penis": return [[[-0.99, -0.99, 0.99, 0.99]], [0.0, 0.0], shaftFutaliciousShellLayers];

			default: return [null, null, null];
		}
	}

	/**
	 * Creates and places a scar decal material instance
	 * @param {string} location
	 * @param {number[][]} area
	 * @param {string} matId
	 * @param {string} kind
	 * @returns {void}
	 */
	function generateDecalScar(location, area, matId, kind) {
		let mat = App.Art.getMaterialById(scene, "scars_" + kind);
		if (mat !== null) {
			let r1 = App.Art.random();
			let r2 = App.Art.random();
			let r3 = App.Art.random();
			let r4 = App.Art.random();
			let a = area[Math.floor(area.length * r4)];

			let scale;
			switch (location) {
				case "left cheek": scale = 1; break;
				case "right cheek": scale = 1; break;
				default: scale = 0.4;
			}

			mat = JSON.parse(JSON.stringify(mat));
			mat.matId = matId;
			mat.transform = [r1 * a[2] + a[0], r2 * a[3] + a[1], r3*6.28, scale];
			scene.materials.push(mat);
		}
	}

	/**
	 * Applies recorded scars for a location to the provided layer list
	 * @param {FC.SlaveState} slave
	 * @param {string} location
	 * @param {number[][]} area
	 * @param {string[]} layers
	 * @returns {void}
	 */
	function applyScars(slave, location, area, layers) {
		const scars = App.Medicine.Modification.scarRecord(slave);
		for (let kind in scars[location]) {
			for (let i = 0; i < scars[location][kind]; i++) {
				let matId = location + kind + i;
				if (App.Art.getMaterialById(scene, matId) == null)	{
					generateDecalScar(location, area, matId, kind);
				}
				layers.push(matId);
			}
		}
	}

	/**
	 * Creates a text decal material instance at a transform
	 * @param {number[]} pos
	 * @param {string} matId
	 * @param {string} letter
	 * @param {number} scale
	 * @param {number} angle
	 * @returns {void}
	 */
	function generateDecalText(pos, matId, letter, scale, angle) {
		let mat = App.Art.getMaterialById(scene, "letters_" + letter);
		if (mat !== null) {
			mat = JSON.parse(JSON.stringify(mat));
			mat.matId = matId;
			mat.transform = [pos[0], pos[1], angle == null ? 0 : angle, scale];
			scene.materials.push(mat);
		}
	}

	/**
	 * Generates text decals and appends them to a layer list
	 * @param {string} text
	 * @param {string} location
	 * @param {number[]} center
	 * @param {string[]} layers
	 * @returns {void}
	 */
	function generateText(text, location, center, layers) {
		for (let i = 0; i < text.length; i++) {
			let letter = text.charAt(i).toLowerCase();
			let matId = "text" + location + text + i;
			let angle = 0;
			const ROT180 = Math.PI;
			if (App.Art.getMaterialById(scene, matId) == null)	{
				let scale = 0.02;
				let width = scale * text.length;
				let height = scale;
				let pos = [center[0] - (width/2) + (scale/2) + scale * i, center[1] - (height/2) + (scale/2)];
				switch (location) {
					case "penis":
						angle = ROT180;
						pos = [(center[0] + (width/2) - (scale/2)) - (scale * i), center[1] - (height/2) + (scale/2)];
						break;
				}
				generateDecalText(pos, matId, letter, scale, angle);
			}
			layers.push(matId);
		}
	}

	/**
	 * Applies brand text for a location to the given layers
	 * @param {FC.SlaveState} slave
	 * @param {string} location
	 * @param {number[]} center
	 * @param {string[]} layers
	 * @returns {void}
	 */
	function applyBrands(slave, location, center, layers) {
		const brands = App.Medicine.Modification.brandRecord(slave);
		let text = brands[location];

		switch (text) {
			case "your initials":
				text = V.PC.birthName.charAt(0).toLowerCase() + (V.PC.birthSurname + " ").charAt(0).toLowerCase(); break;
			case "the number of children $he has birthed":
				text = "" + slave.counter.birthsTotal; break;
			case "$his virginity status":
				text = slave.vagina === 0 ? "virgin": ""; break;
			case "$his current height":
				text = "" + slave.height; break;
			default:
				if (App.Medicine.Modification.Brands.personal.hasOwnProperty(text) ||
					App.Medicine.Modification.Brands.genitalSymbol.hasOwnProperty(text) ||
					App.Medicine.Modification.Brands.silhouettes.hasOwnProperty(text) ||
					App.Medicine.Modification.Brands.FS.hasOwnProperty(text)) {
					return;
				}
		}
		generateText(text, location, center, layers);
	}

	if (slave.breedingMark === 1) {
		genitaliaLayers.push("tattoo_breeding");
		torsoLayers.push("tattoo_breeding");
	}

	if (slave.birthsTat > 0 && slave.birthsTat >= 100) {
		let location = "left abdomen";
		let [, center, layer] = getDecalArea(location);
		if (layer !== null) {
			generateText(String(slave.birthsTat), location, center, layer);
		}
	}

	if (slave.birthsTat > 0 && slave.birthsTat < 100) { // let's make sure we don't generate too many materials
		let location = "left thigh";
		let [, center, layer] = getDecalArea(location);
		if (layer !== null) {
			for (let i = 0; i < slave.birthsTat; i++) {
				let matId = "birthcount" + location + i;

				if (App.Art.getMaterialById(scene, matId) == null)	{
					let scale = 0.015;
					let width = scale * 5;
					let height = scale;
					let row = Math.trunc(i / 5);
					let col = i % 5;

					let mat = App.Art.getMaterialById(scene, "tattoo_birthcount");
					if (mat !== null) {
						mat = JSON.parse(JSON.stringify(mat));
						mat.matId = matId;
						// @ts-ignore
						mat.transform = [center[0] + 0.06 - (width/2) + (scale/2) + scale * col, center[1] - scale * 2.5 + height * row + scale * 0.1 * row, 0, scale];
						scene.materials.push(mat);
					}
				}
				// @ts-ignore
				layer.push(matId);
			}
		}
	}

	if (slave.abortionTat > 0) {
		let location = "right abdomen";
		let [, center, layer] = getDecalArea("right abdomen");
		if (layer !== null) {
			generateText(String(slave.abortionTat), location, center, layer);
		}
	}


	for (let key in slave) {
		if (key.endsWith("Tat")) {
			let tatLocation = key.split("Tat")[0];
			let tatDesign = slave[key];

			switch (tatDesign) {
				case "bleached":
					if (tatLocation === "anus") {
						surfaces.push(["new_gens_V8_1840_Anus", "visible", false]);
					}
					break;
				case "permanent makeup":
					faceLayers.push("tattoo_makeup");
					lipsLayers.push("tattoo_makeup");
					break;
				case "lewd crest":
					genitaliaLayers.push("tattoo_lewdcrest");
					torsoLayers.push("tattoo_lewdcrest");
					break;

				// navel
				case "a heart": torsoLayers.push("tattoo_heart"); break;
				case "a butterfly": torsoLayers.push("tattoo_butterfly"); break;
				case "a star": torsoLayers.push("tattoo_star"); break;

				case "flowers":
					if (tatLocation === "shoulders") {
						armsLayers.push("tattoo_flowers_arm");
					} else if (tatLocation === "boobs") {
						torsoLayers.push("tattoo_flowers_body");
					} else if (tatLocation === "legs") {
						legsLayers.push("tattoo_flowers_leg");
					} break;

				case "tribal patterns":
				case "counting":
				case "advertisements":
				case "rude words":
				case "degradation":
				case "Asian art":
				case "scenes":
				case "bovine patterns":
				case "sacrilege":
				case "sacrament":
				case "possessive":
				case "paternalist":
				default:
					break;
			}
		}
	}

	for (let location in App.Medicine.Modification.scarRecord(slave)) {
		let [area,, layer] = getDecalArea(location);
		if (layer !== null) {
			applyScars(slave, location, area, layer);
		}
	}

	const brands = App.Medicine.Modification.brandRecord(slave);
	for (let location in brands) {
		let [, center, layer] = getDecalArea(location);
		if (layer !== null) {
			applyBrands(slave, location, center, layer);
		}
	}

	surfaces.push(["Futalicious_Genitalia_G8F_Shaft_Futalicious_Shell", "matIds", shaftFutaliciousShellLayers]);
	surfaces.push(["Futalicious_Genitalia_G8F_Glans_Futalicious_Shell", "matIds", glansFutaliciousShellLayers]);
	surfaces.push(["Futalicious_Genitalia_G8F_睾丸_Futalicious_Shell", "matIds", testiclesFutaliciousShellLayers]);
	surfaces.push(["Futalicious_Genitalia_G8F_Torso_Front_Futalicious_Shell", "matIds", torsoFrontFutaliciousShellLayers]);
	surfaces.push(["Futalicious_Genitalia_G8F_Torso_Middle_Futalicious_Shell", "matIds", torsoMiddleFutaliciousShellLayers]);
	surfaces.push(["Futalicious_Genitalia_G8F_Torso_Back_Futalicious_Shell", "matIds", torsoBackFutaliciousShellLayers]);
	surfaces.push(["Futalicious_Genitalia_G8F_Rectum_Futalicious_Shell", "matIds", rectumFutaliciousShellLayers]);
	surfaces.push(["Torso_Front", "matIds", torsoFrontLayers]);
	surfaces.push(["Torso_Middle", "matIds", torsoMiddleLayers]);
	surfaces.push(["Torso_Back", "matIds", torsoBackLayers]);
	surfaces.push(["Genitalia", "matIds", genitaliaLayers]);
	surfaces.push(["Anus", "matIds", anusLayers]);
	surfaces.push(["Torso", "matIds", torsoLayers]);
	surfaces.push(["Face", "matIds", faceLayers]);
	surfaces.push(["Lips", "matIds", lipsLayers]);
	surfaces.push(["Ears", "matIds", earsLayers]);
	surfaces.push(["Legs", "matIds", legsLayers]);
	surfaces.push(["Arms", "matIds", armsLayers]);
	surfaces.push(["EyeSocket", "matIds", eyesocketLayers]);
	surfaces.push(["Toenails", "matIds", toenailsLayers]);
	surfaces.push(["Fingernails", "matIds", fingernailsLayers]);

	for (let i=0, count=0; i < scene.models[0].figures.length; i++) {
		for (let j=0; j < scene.models[0].figures[i].surfaces.length; j++, count++) {
			for (let h =0; h < surfaces.length; h++) {
				if (scene.models[0].figures[i].surfaces[j].surfaceId === surfaces[h][0]) {
					scene.models[0].figures[i].surfaces[j][surfaces[h][1]] = surfaces[h][2];
				}
			}
		}
	}
};

/**
 * @param {FC.SlaveState} slave
 * @param {*} scene
 * @param {object} p
 */
App.Art.applyMaterials = function(slave, scene, p) {
	App.Art.seed = App.Art.setSeed(slave, 2000);

	let materials = [];

	let outfitMaterials = [];
	let customOutfitsCategory = V.customOutfits?.[slave.clothes];
	let customOutfit = customOutfitsCategory?.[slave.customOutfit];

	let hairColor = App.Art.hexToRgb(extractColor(slave.hColor));
	let lipsColor = App.Art.hexToRgb(skinColorCatcher(slave).areolaColor); // Nox
	let areolaColor = App.Art.hexToRgb(skinColorCatcher(slave).areolaColor);

	hairColor = [hairColor[0], hairColor[1], hairColor[2]];

	let makeupColor;
	let makeupOpacity;
	let lipsGloss = 2.0;
	let lipsRough = 0.5;
	let lipsMetal = 0;

	if (p.outfitElements.includes(slave.shoes)) { // if not slave.shoes got overriden and recoloring shouldnt happen
		let shoeBundle = App.Art.outfitBundles?.[slave.shoes];
		let clothesBundle = App.Art.outfitBundles?.[slave.clothes];
		if (shoeBundle && clothesBundle) {
			for (let mat of shoeBundle.materials ?? []) {
				materials.push([mat, "Ka", App.Art.hexToRgb(clothesBundle.shoeColor)]);
			}
		}
	}

	if (customOutfit) {
		customOutfit.materials.forEach(mat => {
			outfitMaterials.push([mat[0], "Ka", mat[1]]);
			outfitMaterials.push([mat[0], "tintStrength", mat[2]]);
		});
	}


	switch (slave.makeup) {
		case 1:
			// Nice
			makeupColor = "#ff69b4";
			makeupOpacity = 0.5;
			lipsRough = 0.35;
			break;
		case 2:
			// Gorgeous
			makeupColor = "#8b008b";
			makeupOpacity = 0.7;
			lipsRough = 0.3;
			break;
		case 3:
			// Hair coordinated
			makeupColor = extractColor(slave.hColor);
			makeupOpacity = 0.3;
			break;
		case 4:
			// Slutty
			makeupColor = "#B70000";
			makeupOpacity = 0.8;
			lipsRough = 0.2;
			break;
		case 5:
			// Neon
			makeupColor = "#DC143C";
			makeupOpacity = 1;
			lipsMetal = 0.5;
			break;
		case 6:
			// Neon hair coordinated
			makeupColor = extractColor(slave.hColor);
			makeupOpacity = 1;
			lipsMetal = 0.5;
			break;
		case 7:
			// Metallic
			makeupColor = "#b22222";
			makeupOpacity = 0.7;
			lipsMetal = 1;
			break;
		case 8:
			// Metallic hair coordinated
			makeupColor = extractColor(slave.hColor);
			makeupOpacity = 0.7;
			lipsMetal = 1;
			break;
		default:
			makeupColor = "#ffffff";
			makeupOpacity = 0;
			break;
	}

	makeupColor = App.Art.hexToRgb(makeupColor);

	let nailColor;
	switch (slave.nails) {
		case 2:
			// color-coordinated with hair
			nailColor = extractColor(slave.hColor);
			break;
		case 4:
			// bright and glittery
			nailColor = "#ff0000";
			break;
		case 5:
			// very long and garish
			nailColor = "#ff0000";
			break;
		case 6:
			// neon
			nailColor = "#DC143C";
			break;
		case 7:
			// color-coordinated neon
			nailColor = extractColor(slave.hColor);
			break;
		case 8:
			// metallic
			nailColor = "#b22222";
			break;
		case 9:
			// color-coordinated metallic
			nailColor = extractColor(slave.hColor);
			break;
		default:
			nailColor = "#ffffff";
			break;
	}

	nailColor = App.Art.hexToRgb(nailColor);

	if (!p.hideHair) {
		const hairLengthKey = slave.hLength < 50 ? "short#" : "long#";
		const hairStyle = slave.hStyle;
		const bundleKey = hairLengthKey + hairStyle;

		const bundle = App.Art.outfitBundles?.[bundleKey];
		if (bundle) {
			for (let mat of bundle.materials ?? []) {
				materials.push([mat, "Ka", hairColor]);
			}
		}
	}

	let eyebrowColor = App.Art.hexToRgb(extractColor(slave.eyebrowHColor));

	switch (slave.eyebrowFullness) {
		// @ts-ignore
		case "bald":
		// @ts-ignore
		// eslint-disable-next-line no-fallthrough
		case "shaved":
			break;
		case "pencil-thin":
			materials.push(["eyebrow_pencil", "Ka", eyebrowColor]);
			break;
		case "thin":
			materials.push(["eyebrow_thin", "Ka", eyebrowColor]);
			break;
		case "threaded":
			materials.push(["eyebrow_threaded", "Ka", eyebrowColor]);
			break;
		case "natural":
			materials.push(["eyebrow_natural", "Ka", eyebrowColor]);
			break;
		case "tapered":
			materials.push(["eyebrow_tapered", "Ka", eyebrowColor]);
			break;
		case "thick":
			materials.push(["eyebrow_thick", "Ka", eyebrowColor]);
			break;
		case "bushy":
			materials.push(["eyebrow_bushy", "Ka", eyebrowColor]);
			break;
	}

	let eyelashes = ["base2/eyelash/EyeLash_5.jpg", "base/G8FBaseEyelashes_1006.jpg"];
	if (slave.makeup > 0) {
		eyelashes = ["base2/eyelash/Genesis8Eyelashes 1.jpg", "base2/eyelash/Genesis8Eyelashes 2.jpg", "base2/eyelash/Genesis8Eyelashes 4.jpg",
			"base2/eyelash/Genesis8Eyelashes 5.jpg", "base2/eyelash/Genesis8Eyelashes 6.jpg", "base2/eyelash/Genesis8Eyelashes 7.jpg",
			"base2/eyelash/Genesis8Eyelashes 8.jpg", "base2/eyelash/Genesis8Eyelashes 9.jpg", "base2/eyelash/Genesis8Eyelashes 11.jpg",
			"base2/eyelash/Genesis8Eyelashes 12.jpg", "base2/eyelash/Genesis8Eyelashes 13.jpg", "base2/eyelash/Genesis8Eyelashes 14.jpg"];
	}
	let eyelash = Math.floor(App.Art.random() * eyelashes.length);
	materials.push(["Eyelashes", "map_D", eyelashes[eyelash]]);

	let irisColorLeft = App.Art.hexToRgb(extractColor(slave.eye.left ? slave.eye.left.iris : "black", true));
	let irisColorRight = App.Art.hexToRgb(extractColor(slave.eye.right ? slave.eye.right.iris : "black", true));
	let scleraColorLeft = App.Art.hexToRgb(extractColor(slave.eye.left ? slave.eye.left.sclera : "black", true));
	let scleraColorRight = App.Art.hexToRgb(extractColor(slave.eye.right ? slave.eye.right.sclera : "black", true));

	materials.push(["Iris_Left", "Ka", [irisColorLeft[0]*2.5, irisColorLeft[1]*2.5, irisColorLeft[2]*2.5]]);
	materials.push(["Iris_Right", "Ka", [irisColorRight[0]*2.5, irisColorRight[1]*2.5, irisColorRight[2]*2.5]]);
	materials.push(["Sclera_Left", "Ka", [scleraColorLeft[0]*1.4, scleraColorLeft[1]*1.4, scleraColorLeft[2]*1.4]]);
	materials.push(["Sclera_Right", "Ka", [scleraColorRight[0]*1.4, scleraColorRight[1]*1.4, scleraColorRight[2]*1.4]]);

	// expected skin color
	let O = App.Art.hexToRgb(skinColorCatcher(slave).skinColor);
	if (O[0]+O[1]+O[2] > 2.75) { // small hack to tune down the brightest colors
		O = [O[0]*0.94, O[1] * 0.94, O[2] * 0.94];
	}

	// calculate lips and areola color based on skin color and brightness
	let lbrf = Math.min((O[0] + O[1] + O[2])/3+0.4, 1);
	lipsColor = [O[0]*0.76*lbrf, O[1]*0.55*lbrf, O[2]*0.6*lbrf];
	areolaColor = clone(lipsColor);

	lipsColor[0] = makeupColor[0] * makeupOpacity + lipsColor[0] * (1 - makeupOpacity);
	lipsColor[1] = makeupColor[1] * makeupOpacity + lipsColor[1] * (1 - makeupOpacity);
	lipsColor[2] = makeupColor[2] * makeupOpacity + lipsColor[2] * (1 - makeupOpacity);

	// average skin texture color
	let oSkinColors = {
		"Ayumi":		[253/255, 217/255, 208/255],
		"Tara": 		[194/255, 148/255, 124/255],
		"Saffron": 		[246/255, 209/255, 193/255],
		"Reagan": 		[224/255, 180/255, 151/255],
		"Mylou": 		[212/255, 166/255, 140/255],
		"Minami": 		[191/255, 164/255, 143/255],
		"Kimmy": 		[216/255, 185/255, 167/255],
		"Kathy": 		[219/255, 154/255, 132/255],
		// "DarkSkin": 	[92/255, 68/255, 58/255],
		"Daphne": 		[199/255, 157/255, 133/255],
		"Ceridwen": 	[238/255, 216/255, 203/255],
		"Celinette": 	[223/255, 210/255, 204/255],
		"Base": 		[215/255, 181/255, 156/255],
		// "Angelica": 	[117/255, 70/255, 54/255],
		"Adaline": 		[208/255, 154/255, 126/255],
		// "Topmodel": 	[198/255, 153/255, 122/255]
		"Kelly":		[207/255, 149/255, 103/255],
		"Zalena":		[136/255, 103/255, 86/255],
		"Mowad":		[207/255, 169/255, 148/255],
	};

	let oCockColors = {
		"White": 	[180/255, 170/255, 164/255],
		"Light": 	[185/255, 160/255, 143/255],
		"Mid": 		[200/255, 155/255, 124/255],
		"Dark": 	[85/255, 56/255, 42/255],
	};

	// find nearest skin texture
	let distance = [];
	for (const [, value] of Object.entries(oSkinColors)) {
		let noise = App.Art.random()*(60/255); // add random error term to sample similar skins
		distance.push((value[0] - O[0])**2 + (value[1] - O[1])**2 + (value[2] - O[2])**2 + noise**2);
	}
	let skin = Object.keys(oSkinColors)[distance.indexOf(Math.min(...distance))];
	// find multiplication factor skin texture color -> skin color
	let Oc = oSkinColors[skin];
	let mO = [O[0]/Oc[0], O[1]/Oc[1], O[2]/Oc[2]];

	// find nearest cock texture
	distance = [];
	for (const [, value] of Object.entries(oCockColors)) {
		distance.push((value[0] - O[0])**2 + (value[1] - O[1])**2 + (value[2] - O[2])**2);
	}
	let cockSkin = Object.keys(oCockColors)[distance.indexOf(Math.min(...distance))];

	// find multiplication factor cock texture color -> skin color
	let Occ = oCockColors[cockSkin];
	let cbrf = Math.min((O[0] + O[1] + O[2])/3+0.5, 1);
	let mOc = [O[0]/Occ[0]*0.85*cbrf, O[1]/Occ[1]*0.85*cbrf, O[2]/Occ[2]*0.85*cbrf];

	// skin specularity related values
	let Ks;
	let r;
	let rN;
	let Ni;

	if (slave.clothes === "body oil") {
		r = 0.4;
		rN = 0.4;
		Ni = 1.5;
	} else {
		r = 0.65;
		rN = 0.55;
		Ni = 1.35;
	}

	let Obr = (O[0] + O[1] + O[2])/3;
	Ks = [Obr*2+0.5, Obr*2+0.5, Obr*2+0.5];

	// apply
	materials.push(["TemplateFutalicious_Genitalia_G8F_Glans_Futalicious_Shell", "map_Ka", "dick/" + cockSkin + "Cock.jpg"]);
	materials.push(["TemplateFutalicious_Genitalia_G8F_Glans_Futalicious_Shell", "Ka", mOc]);
	materials.push(["TemplateFutalicious_Genitalia_G8F_Glans_Futalicious_Shell", "Ks", Ks]);
	materials.push(["TemplateFutalicious_Genitalia_G8F_Glans_Futalicious_Shell", "Ni", Ni]);

	materials.push(["nipple_mask", "Ka", areolaColor]);
	materials.push(["nipple_mask", "Ks", Ks]);
	materials.push(["nipple_mask", "r", rN]);
	materials.push(["nipple_mask", "Ni", Ni]);
	materials.push(["nipple_mask", "d", 0.6]);

	materials.push(["lips_mask", "Ka", lipsColor]);
	materials.push(["lips_mask", "Ni", lipsGloss]);
	materials.push(["lips_mask", "m", lipsMetal]);
	materials.push(["lips_mask", "r", lipsRough]);
	materials.push(["lips_mask", "d", 1.0]);

	materials.push(["TemplateTorso", "Ka", mO]);
	materials.push(["TemplateTorso", "Ks", Ks]);
	materials.push(["TemplateTorso", "r", r]);
	materials.push(["TemplateTorso", "Ni", Ni]);
	materials.push(["TemplateTorso", "map_Ka", "base/skin/" + skin + "Torso.jpg"]);
	materials.push(["TemplateArms", "Ka", mO]);
	materials.push(["TemplateArms", "Ks", Ks]);
	materials.push(["TemplateArms", "r", r]);
	materials.push(["TemplateArms", "Ni", Ni]);
	materials.push(["TemplateArms", "map_Ka", "base/skin/" + skin + "Arms.jpg"]);
	materials.push(["TemplateLegs", "Ka", mO]);
	materials.push(["TemplateLegs", "Ks", Ks]);
	materials.push(["TemplateLegs", "r", r]);
	materials.push(["TemplateLegs", "Ni", Ni]);
	materials.push(["TemplateLegs", "map_Ka", "base/skin/" + skin + "Legs.jpg"]);
	materials.push(["TemplateFace", "Ka", mO]);
	materials.push(["TemplateFace", "Ks", Ks]);
	materials.push(["TemplateFace", "r", r]);
	materials.push(["TemplateFace", "Ni", Ni]);
	materials.push(["TemplateFace", "map_Ka", "base/skin/" + skin + "Face.jpg"]);
	materials.push(["TemplateEars", "Ka", mO]);
	materials.push(["TemplateEars", "Ks", Ks]);
	materials.push(["TemplateEars", "r", r]);
	materials.push(["TemplateEars", "Ni", Ni]);
	materials.push(["TemplateEars", "map_Ka", "base/skin/" + skin + "Face.jpg"]);
	materials.push(["TemplateLips", "Ka", mO]);
	materials.push(["TemplateLips", "Ni", lipsGloss]);
	materials.push(["TemplateLips", "m", lipsMetal]);
	materials.push(["TemplateLips", "r", lipsRough]);
	materials.push(["TemplateLips", "map_Ka", "base/skin/" + skin + "Face.jpg"]);
	materials.push(["TemplateFingernails", "Ka", nailColor]);
	materials.push(["TemplateFingernails", "map_Ka", "base/skin/" + skin + "Arms.jpg"]);
	materials.push(["TemplateToenails", "Ka", nailColor]);
	materials.push(["TemplateToenails", "map_Ka", "base/skin/" + skin + "Legs.jpg"]);
	materials.push(["TemplateAnus", "Ka", mO]);
	materials.push(["TemplateAnus", "Ks", Ks]);
	materials.push(["TemplateAnus", "r", r]);
	materials.push(["TemplateAnus", "Ni", Ni]);
	materials.push(["TemplateAnus", "map_Ka", "base/skin/" + skin + "Torso.jpg"]);
	materials.push(["TemplateGenitalia", "Ka", mO]);
	materials.push(["TemplateGenitalia", "Ks", Ks]);
	materials.push(["TemplateGenitalia", "r", r]);
	materials.push(["TemplateGenitalia", "Ni", Ni]);
	materials.push(["TemplateGenitalia", "map_Ka", "base/skin/" + skin + "Torso.jpg"]);

	if (slave.physicalAge >= Math.min(slave.pubertyAgeXX, slave.pubertyAgeXY)) {
		const pubicColor = App.Art.hexToRgb(extractColor(slave.pubicHColor));
		switch (slave.pubicHStyle) {
			case "hairless":
			case "waxed":
			case "bald":
				break;
			case "neat":
				materials.push(["PubicNeat", "Ka", pubicColor]);
				break;
			case "in a strip":
				materials.push(["PubicStrip", "Ka", pubicColor]);
				break;
			case "bushy":
				materials.push(["PubicBushy", "Ka", pubicColor]);
				break;
			case "very bushy":
				materials.push(["PubicVeryBushy", "Ka", pubicColor]);
				break;
			case "bushy in the front and neat in the rear":
				materials.push(["PubicBushyFront", "Ka", pubicColor]);
				break;
			default:
				break;
		}
	}

	switch (slave.vaginaLube) {
		case 0:
			materials.push(["new_gens_V8_1840_Genitalia", "r", 0.5]);
			materials.push(["new_gens_V8_1840_Anus", "r", 0.5]);
			break;
		case 1:
			materials.push(["new_gens_V8_1840_Genitalia", "r", 0.4]);
			materials.push(["new_gens_V8_1840_Anus", "r", 0.4]);
			break;
		case 2:
			materials.push(["new_gens_V8_1840_Genitalia", "r", 0.3]);
			materials.push(["new_gens_V8_1840_Anus", "r", 0.3]);
			break;
	}

	let blotchesDetail = 0;
	materials.push(["skindetail_blotches_torso", "d", blotchesDetail]);
	materials.push(["skindetail_blotches_face", "d", blotchesDetail]);
	materials.push(["skindetail_blotches_arms", "d", blotchesDetail]);
	materials.push(["skindetail_blotches_legs", "d", blotchesDetail]);

	let poresDetail = 0;
	materials.push(["skindetail_pores_torso", "d", poresDetail]);
	materials.push(["skindetail_pores_face", "d", poresDetail]);
	materials.push(["skindetail_pores_arms", "d", poresDetail]);
	materials.push(["skindetail_pores_legs", "d", poresDetail]);

	let fineDetail = 0;
	materials.push(["skindetail_fine_torso", "d", fineDetail]);
	materials.push(["skindetail_fine_face", "d", fineDetail]);
	materials.push(["skindetail_fine_arms", "d", fineDetail]);
	materials.push(["skindetail_fine_legs", "d", fineDetail]);

	let veins = 0;
	materials.push(["skindetail_veins_torso", "d", veins]);
	materials.push(["skindetail_veins_face", "d", veins]);
	materials.push(["skindetail_veins_arms", "d", veins]);
	materials.push(["skindetail_veins_legs", "d", veins]);

	switch (slave.markings) {
		case "beauty mark":
			materials.push(["skindetail_beauty_marks_torso", "d", 1]);
			materials.push(["skindetail_beauty_marks_face", "d", 1]);
			materials.push(["skindetail_beauty_marks_arms", "d", 1]);
			materials.push(["skindetail_beauty_marks_legs", "d", 1]);
			break;
		case "freckles":
			materials.push(["skindetail_freckles_torso", "d", 0.7]);
			materials.push(["skindetail_freckles_face", "d", 0.8]);
			materials.push(["skindetail_freckles_arms", "d", 0.7]);
			materials.push(["skindetail_freckles_legs", "d", 0.7]);
			break;
		case "heavily freckled":
			materials.push(["skindetail_heavy_freckles_torso", "d", 0.7]);
			materials.push(["skindetail_heavy_freckles_face", "d", 0.8]);
			materials.push(["skindetail_heavy_freckles_arms", "d", 0.7]);
			materials.push(["skindetail_heavy_freckles_legs", "d", 0.7]);
			break;
		case "birthmark":
			materials.push(["skindetail_birthmarks_torso", "d", 1]);
			materials.push(["skindetail_birthmarks_torso", "Ka", [O[0]+0.2, O[1]+0.2, O[2]+0.2]]);
	}

	let torso = App.Art.getMatIdsBySurface(scene, "Torso")[0];

	const scars = App.Medicine.Modification.scarRecord(slave);
	if (scars.hasOwnProperty("belly") && scars.belly["c-section"] > 0) {
		materials.push([torso, "map_Kn", "base/Victoria8_Torso_CNM_1002_3.jpg"]);
	} else {
		materials.push([torso, "map_Kn", "base/Victoria8_Torso_NM_1002_3.jpg"]);
	}

	if (slave.collar === "preg biometrics") {
		if (slave.preg > 0) {
			materials.push(["pregnancy_collar_screen", "map_Ke", "dummy1"]);
		} else {
			materials.push(["pregnancy_collar_screen", "map_Ke", "dummy0"]);
		}
	}

	if (slave.glassesColor !== undefined) {
		materials.push(["glasses_frame", "Ka", App.Art.hexToRgb(slave.glassesColor)]);
		materials.push(["porcelain_mask_mask", "Ka", App.Art.hexToRgb(slave.glassesColor)]);
	}
	if (slave.dick !== 0 || (!(slave.scrotum <= 0 || slave.balls <= 0))) {
		materials.push(["slutty_pony_outfit_suit_leather2", "d", 0]);
	}

	materials = materials.concat(outfitMaterials);

	for (let i =0; i < scene.materials.length; i++) {
		for (let j =0; j < materials.length; j++) {
			if (scene.materials[i].matId === materials[j][0]) {
				scene.materials[i][materials[j][1]] = materials[j][2];
			}
		}
	}
};

App.Art.artSize = 0; // capture the artSize variable from ui.js

/**
 * Calculates active animation morph states for the current frame
 * @param {FC.SlaveState} slave
 * @param {*} scene
 * @param {object} p
 * @param {Array} morphs
 * @param {boolean} isAnimTick
 * @returns {void}
 */
App.Art.getAnimState = function(slave, scene, p, morphs, isAnimTick) {
	// variable shortcuts (array variables) - pose || face || breathing || blink || look X || look Y
	let animLength = p.animVars[0]; // how many seconds the anim will play over
	let animPower = p.animVars[1]; // morph strength
	let animDelay = p.animVars[2];  // how long to wait until playing the next anim
	let currentAnim = p.animVars[3];
	let animFrame = p.animVars[4]; // tracking how many frames into the anim
	let eyeMoveReciprocal = p.animVars[5]; // randomly decides whether eye movements follow head movements

	const poseAnimList = ["idle1", "idle2", "idle3", "idle4"];
	const faceAnimList = [];
	if (Math.random() < (slave.trust + 100) / 200) {
		// trusting slave - happy animations
		faceAnimList.push("expressionsHappy", "expressionsHappyCheerful", "expressionsHappyDelighted", "expressionsHappyFriendly", "expressionsHappySweet");
	} else {
		// fearful slave - fear/sad animations
		faceAnimList.push("expressionsFear", "expressionsFearAlarm", "expressionsFearAnticipation", "expressionsFearFrightened", "expressionsSadConfused", "expressionsSadOffended", "expressionsSadDejected", "expressionsSadIll");
	}
	if (Math.random() < (slave.devotion + 100) / 200) {
		// devoted slave - seductive animations
		faceAnimList.push("expressionsSeductiveDesire", "expressionsSeductiveLoving");
	} else {
		// hateful slave - angry animations
		faceAnimList.push("expressionsAngerFierce", "expressionsAngerGrumpy", "expressionsAngerSnarl");
	}
	const animList = [poseAnimList, faceAnimList];

	// run animations from here
	for (let i = 0; i < animFrame.length; i++) {
		if (App.Art.artSize < 3 && !(i === 0 || i === 4 || i === 5)) {
			currentAnim[i] = "";
			continue; // skip face | blink | breath anims if small frames
		}

		// reset anim
		if (currentAnim[i] === "") {
			switch (i) {
				case 0: // pose
					currentAnim[i] = animList[i][Math.floor(Math.random() * animList[i].length)];
					if (App.Art.artSize === 1) {
						animLength[i] = (Math.random() * 0.5) + 0.5;
						animDelay[i] = (Math.floor(Math.random() * 4) + 1) * V.animFPS;
					} else {
						animLength[i] = (Math.random() * 4) + 2;
						animDelay[i] = (Math.floor(Math.random() * 25) + 5) * V.animFPS;
					}
					break;
				case 1: // facial exp
					currentAnim[i] = animList[i][Math.floor(Math.random() * animList[i].length)];
					animLength[i] = (Math.random() * 4) + 1;
					animDelay[i] = (Math.floor(Math.random() * 20) + 10) * V.animFPS;
					animPower[i] = (Math.random() * 0.75) + 0.25;
					break;
				case 2: // breathing
					currentAnim[i] = "breathAnim";
					animLength[i] = (Math.random() * 2) + 2;
					animDelay[i] = (Math.floor(Math.random() * 2) + 1) * V.animFPS;
					animPower[i] = (Math.random() * 0.025) + 0.025;
					break;
				case 3: // blink
					currentAnim[i] = "blinkAnim";
					animLength[i] = (Math.random() * 0.25) + 0.25;
					animDelay[i] = (Math.floor(Math.random() * 8) + 2) * V.animFPS;
					break;
				case 4: // look X
				case 5: // look Y
					if (currentAnim[4] === "" && currentAnim[5] === "") {
						currentAnim[4] = jsEither(["headBendLeft", "headTwistLeft", "headBendRight", "headTwistRight"]);
						animLength[4] = (Math.random() * 2) + 0.5;
						animDelay[4] = (Math.floor(Math.random() * 10) + 5) * V.animFPS;
						animPower[4] = Math.random();

						currentAnim[5] = ((Math.random() < (slave.trust + 100) / 200) ? "down" : "up");
						eyeMoveReciprocal = (Math.random() > (slave.trust + 100) / 200);
						animLength[5] = (Math.random() * 2) + 0.5;
						animDelay[5] = (Math.floor(Math.random() * 10) + 5) * V.animFPS;
						animPower[5] = Math.random();
					}
					break;
			}
			animFrame[i] = 0;
		}

		const animState = Math.sin((Math.PI / (Math.floor(animLength[i] * V.animFPS))) * animFrame[i] - (Math.PI / 2));
		const getAnimState = (morphPower) => (animState * (Math.abs(morphPower) / 2)) + (morphPower / 2);

		// animation picker
		switch (i) {
			case 0: { // pose
				// lots of things change arms down and legs closed states, so these need to be summated and pushed as one morph below
				let slaveArmsDown = 0;
				let slaveLegsClosed = 0;

				if (!scene.inspect) {
					if (slave.scrotum > 20) {
						if (slave.devotion <= 50) {
							slaveArmsDown += Math.max(Math.min(-slave.weight/300/3.5, -slave.scrotum/200), -0.5);
						}

						if (p.hasExtremeHeels) {
							slaveLegsClosed += Math.max(Math.min(-slave.weight/300/3.5 - 0.5, -slave.scrotum/20), -1.5);
						} else {
							slaveLegsClosed += Math.max(Math.min(-slave.weight/300/3.5, -slave.scrotum/20), -1.5);
						}
					} else {
						if (slave.devotion <= 50) {
							slaveArmsDown += Math.max(-slave.weight/300/3.5, -0.5);
						}

						if (p.hasExtremeHeels && !scene.inspect) {
							slaveLegsClosed += Math.max(-slave.weight/300/3.5 - 0.5, -1.5);
						} else {
							slaveLegsClosed += Math.max(-slave.weight/300/3.5, -1.5);
						}
					}
				}

				switch (currentAnim[i]) {
					case "idle1":
						if (slave.devotion > 50) {
							morphs.push(["posesHigh", 1 - getAnimState(0.5)]);
							slaveArmsDown += getAnimState(0.4);
							if (p.hasExtremeHeels) {
								slaveLegsClosed -= getAnimState(0.5);
							}
						} else if (slave.devotion > -20) {
							morphs.push(["posesMid", 1 - getAnimState(0.5)]);
						} else {
							morphs.push(["posesLow", 1 - getAnimState(0.5)]);
							slaveArmsDown += getAnimState(0.2);
						}
						morphs.push(["posesInspect2", getAnimState(0.5)]);
						break;
					case "idle2":
						if (slave.devotion > 50) {
							morphs.push(["posesHigh", 1 - getAnimState(0.4)]);
							morphs.push(["posesLow", getAnimState(0.6)]);
							slaveArmsDown += getAnimState(0.1);
							if (p.hasExtremeHeels) {
								slaveLegsClosed -= getAnimState(0.5);
							}
						} else if (slave.devotion > -20) {
							morphs.push(["posesMid", 1 - getAnimState(0.5)]);
							morphs.push(["posesHigh", getAnimState(0.3)]);
							slaveArmsDown += getAnimState(0.1);
						} else {
							morphs.push(["posesLow", 1 - getAnimState(0.6)]);
							morphs.push(["posesHigh", getAnimState(0.4)]);
							slaveArmsDown += getAnimState(0.1);
						}
						break;
					case "idle3":
						if (slave.devotion > 50) {
							morphs.push(["posesHigh", 1]);
							morphs.push(["posesInspect2", getAnimState(-0.25)]);
							slaveArmsDown += getAnimState(0.2);
							if (p.hasExtremeHeels) {
								slaveLegsClosed -= getAnimState(0.5);
							}
						} else if (slave.devotion > -20) {
							morphs.push(["posesMid", 1]);
							morphs.push(["posesInspect2", getAnimState(-0.2)]);
						} else {
							morphs.push(["posesLow", getAnimState(1.2)]);
							morphs.push(["posesInspect2", getAnimState(-0.2)]);
						}
						break;
					case "idle4":
						if (slave.devotion > 50) {
							morphs.push(["posesHigh", 1 - getAnimState(0.8)]);
							morphs.push(["posesLow", getAnimState(0.2)]);
							morphs.push(["posesMid", getAnimState(0.6)]);
							if (p.hasExtremeHeels) {
								slaveLegsClosed -= getAnimState(0.5);
							}
						} else if (slave.devotion > -20) {
							morphs.push(["posesMid", 1 - getAnimState(0.4)]);
							morphs.push(["posesLow", getAnimState(0.2)]);
							morphs.push(["posesHigh", getAnimState(0.2)]);
						} else {
							morphs.push(["posesLow", 1 - getAnimState(0.8)]);
							morphs.push(["posesMid", getAnimState(0.6)]);
							morphs.push(["posesHigh", getAnimState(0.2)]);
						}
						break;
				}

				if (slaveArmsDown > 0) {
					morphs.push(["poseArmsDown", Math.min(Math.max(slaveArmsDown, 0), 1)]);
				}
				if (slaveLegsClosed !== 0) {
					morphs.push(["posesLegsClosed", Math.min(Math.max(slaveLegsClosed, -1), 1)]);
				}
				break;
			}
			case 1: // facial exp
				morphs.push([currentAnim[i], getAnimState(animPower[i])]);
				break;
			case 2: // breathing
				morphs.push(["posesInspect", getAnimState(animPower[i]) - (animPower[i] / 2)]);
				morphs.push(["bodyShape2", getAnimState(animPower[i]) - (animPower[i] / 2)]); // note, may need to change this morph if Elohiem decides to use it for something later; see commented code ln 2321
				break;
			case 3: // blink
				morphs.push(["eyesClosed", Math.min(Math.max(getAnimState(1.0), 0), 1)]);
				break;
			case 4: // look X
				if (currentAnim[i] === "") {
					break; // little catch code if it's waiting for look Y to reset
				}
				morphs.push([currentAnim[i], getAnimState(animPower[i] * 0.5)]);
				if (currentAnim[i] === "headBendLeft" || currentAnim[i] === "headTwistLeft") {
					if (eyeMoveReciprocal) {
						morphs.push(["eyesLookRight", getAnimState(animPower[i] * 0.75)]);
					} else {
						morphs.push(["eyesLookLeft", getAnimState(animPower[i] * 0.75)]);
					}
				} else {
					if (eyeMoveReciprocal) {
						morphs.push(["eyesLookLeft", getAnimState(animPower[i] * 0.75)]);
					} else {
						morphs.push(["eyesLookRight", getAnimState(animPower[i] * 0.75)]);
					}
				}
				break;
			case 5: // look Y
				switch (currentAnim[i]) {
					case "up":
						morphs.push(["headBendBackwards", getAnimState(animPower[i] * 0.15)]);
						if (eyeMoveReciprocal) {
							morphs.push(["eyesLookDown", getAnimState(animPower[i] * 0.5)]);
						} else {
							morphs.push(["eyesLookUp", getAnimState(animPower[i] * 0.5)]);
						}
						break;
					case "down":
						morphs.push(["headBendForward", getAnimState(animPower[i] * 0.25)]);
						if (eyeMoveReciprocal) {
							morphs.push(["eyesLookUp", getAnimState(animPower[i] * 0.5)]);
						} else {
							morphs.push(["eyesLookDown", getAnimState(animPower[i] * 0.5)]);
						}
						break;
				}
				break;
		}

		// do animation tick
		if (isAnimTick) { // this is needed so that mouse movement frame updates don't break animation state
			if (animState === 1.0 || animFrame[i] === 0) { // pause during start and apogee of anim track
				animDelay[i]--;
				if (animDelay[i] <= 0) {
					switch (i) {
						case 0: // pose
							if (App.Art.artSize === 1) {
								animDelay[i] = (Math.floor(Math.random() * 4) + 1) * V.animFPS;
							} else {
								animDelay[i] = (Math.floor(Math.random() * 10) + 10) * V.animFPS;
							}
							break;
						case 1: // facial exp
							animDelay[i] = (Math.floor(Math.random() * 20) + 10) * V.animFPS;
							break;
						case 2: // breathing
							animDelay[i] = (Math.floor(Math.random() * 2) + 1) * V.animFPS;
							break;
						case 3: // blink
							animDelay[i] = 0;
							break;
						case 4: // look X
						case 5: // look Y
							animDelay[i] = (Math.floor(Math.random() * 10) + 5) * V.animFPS;
							break;
					}
					animFrame[i]++;
				}
			} else if (animState === -1.0 && animFrame[i] > 0) { // end of anim track
				currentAnim[i] = "";
			} else {
				animFrame[i]++;
			}
		}
	}
};

/**
 * Applies all morph targets to the scene model
 * @param {FC.SlaveState} slave
 * @param {*} scene
 * @param {object} p
 * @param {boolean} isAnimating
 * @returns {void}
 */
App.Art.applyMorphs = function(slave, scene, p, isAnimating) {
	App.Art.seed = App.Art.setSeed(slave, 3000);

	let morphs = [];

	/**
	 * Converts a value from one range to another
	 * @param {number} sourceMin
	 * @param {number} sourceMax
	 * @param {number} targetMin
	 * @param {number} targetMax
	 * @param {number} value
	 * @returns {number}
	 */
	function convertRange(sourceMin, sourceMax, targetMin, targetMax, value) {
		let out = (targetMax-targetMin);
		out /= (sourceMax-sourceMin);
		out *= (value-sourceMin);
		return out +targetMin;
	}

	if (slave.dick !== 0 || (!(slave.scrotum <= 0 || slave.balls <= 0))) {
		morphs.push(["futaGenFix", 1]);
	}

	// TODO: instad of storing FORCED morphs in bundles, store them in the figures
	for (let element of p.outfitElements) {
		const bundle = App.Art.outfitBundles?.[element];
		if (bundle) {
			for (let morph of bundle.morphs ?? []) {
				morphs.push([morph, 1]);
			}
		}
	}

	scene.models[0].figures.forEach(fig => {
		if (fig.visible) {
			fig.morphs.forEach(morph => {
				morphs.push([morph, 1]);
			});
		}
	});

	if (!isAnimating) { // animation code now handles these morphs directly
		if (slave.arm.right && slave.arm.left && slave.leg.right && slave.leg.left) {
			if (scene.inspect) {
				morphs.push(["posesInspect2", 1]);
				morphs.push(["posesInspectGen2", 1]);
			} else {
				if (slave.devotion > 50) {
					morphs.push(["posesHigh", 1]);
				} else if (slave.devotion > -20) {
					morphs.push(["posesMid", 1]);
				} else {
					morphs.push(["posesLow", 1]);
				}

				if (slave.scrotum > 20) {
					if (slave.devotion <= 50) {
						morphs.push(["posesArmsDown", Math.max(Math.min(-slave.weight/300/3.5, -slave.scrotum/200), -0.5)]);
					}

					if (p.hasExtremeHeels) {
						morphs.push(["posesLegsClosed", Math.max(Math.min(-slave.weight/300/3.5 - 0.5, -slave.scrotum/20), -1.5)]);
					} else {
						morphs.push(["posesLegsClosed", Math.max(Math.min(-slave.weight/300/3.5, -slave.scrotum/20), -1.5)]);
					}
				} else {
					if (slave.devotion <= 50) {
						morphs.push(["posesArmsDown", Math.max(-slave.weight/300/3.5, -0.5)]);
					}

					if (p.hasExtremeHeels) {
						morphs.push(["posesLegsClosed", Math.max(-slave.weight/300/3.5 - 0.5, -1.5)]);
					} else {
						morphs.push(["posesLegsClosed", Math.max(-slave.weight/300/3.5, -1.5)]);
					}
				}
			}
		}

		if (slave.trust < 0) {
			morphs.push(["expressionsFear", Math.abs(slave.trust)/100]);
		} else {
			morphs.push(["expressionsHappy", slave.trust/100]);
		}
	}

	let whiteRaces = [	"WhiteNaryssa", "WhiteNastja", "WhiteNiamh", "WhiteOddveig",
		"WhiteOlivia", "WhiteRanvig", "WhiteReagan",
		"WhiteSarah", "WhiteShani", "WhiteSofya", "WhiteSorrell",
		"WhiteSummer", "WhiteSybil", "WhiteTara", "WhiteVera",
		"WhiteVigdis", "WhiteYana", "WhiteAlbina", "WhiteAmber",
		"WhiteAriah", "WhiteBellatrix", "WhiteCamille", "WhiteCap1",
		"WhiteCap2", "WhiteCap3", "WhiteCap4", "WhiteCap5",
		"WhiteCarina", "WhiteCarys", "WhiteCatalea", "WhiteCecillia",
		"WhiteCharlene", "WhiteCharlotte", "WhiteCiel", "WhiteCoco",
		"WhiteDuffy", "WhiteElizabeth", "WhiteErika",
		"WhiteFiona", "WhiteGuillia", "WhiteIrene", "WhiteJane",
		"WhiteJette", "WhiteJulie", "WhiteKelsey", "WhiteKensington",
		"WhiteLida", "WhiteLuciana", "WhiteLudovica", "WhiteManon",
		"WhiteMargit", "WhiteMary", "WhiteMia", "WhiteMira",
		"WhiteMowad", "WhiteMylou", "WhiteNadezhda"];

	let blackRaces = [ "BlackKhalida", "BlackLeila", "BlackMirlande",
		"BlackNaiya", "BlackNasiche", "BlackPatricia", "BlackSaalinge",
		"BlackSadio", "BlackSahana", "BlackSamanya", "BlackShangrilla",
		"BlackSoumaya", "BlackTendai", "BlackTulinagwe", "BlackVande",
		"BlackXiluva", "BlackZalena", "BlackZara", "BlackAngelica",
		"BlackArden", "BlackFarah", "BlackFatimata",
		"BlackHabibah", "BlackJeta", "BlackKanoni"];

	let asianRaces = ["AsianKazue", "AsianKorea", "AsianKumiko", "AsianLamai",
		"AsianLexi", "AsianLi", "AsianMaekhao", "AsianMaris",
		"AsianMinami", "AsianNeha", "AsianSaloni", "AsianAoi",
		"AsianAusanat", "AsianAyumi", "AsianChiyo", "AsianDuan",
		"AsianHannMei", "AsianHarshita", "AsianHaruna", "AsianIchigo",
		"AsianJing", "AsianJiyeong", "AsianKanya", "AsianFemaleFace1", "AsianFemaleFace2",
		"AsianFemaleFace3", "AsianFemaleFace4", "AsianFemaleFace5"];

	let beautyModifier = 1;
	if (V.setBeautyModifer) { // express ugliness by using morphs excessively
		beautyModifier = Math.max(0, Math.min(3, ((100 - slave.face) / 200) * (V.beautyModifierImpact-1) + 1)); // -100->3 100->1
	}

	if (V.setFaceBlending){ // face blending
		let racePool = [];

		switch (slave.race) {
			case "white":
			case "southern european":
			case "pacific islander":
			case "latina":
			case "amerindian":
			case "indo-aryan":
				racePool = whiteRaces;
				break;

			case "asian":
			case "malay":
				racePool = asianRaces;
				break;

			case "black":
			case "semitic":
			case "middle eastern":
				racePool = blackRaces;
				break;

			case "mixed race":
				racePool = [...whiteRaces, ...asianRaces, ...blackRaces];
				break;
		}

		let morphDict = {};

		for (let i = 0; i < V.faceBlendCount; i++) {
			let choice = racePool[Math.floor(App.Art.random() * racePool.length)];
			morphDict[choice] = (morphDict[choice] || 0) + 1;
		}

		let total = Object.values(morphDict).reduce((a, b) => a + b, 0);
		for (let key in morphDict) {
			morphs.push([key,  (morphDict[key] / total) * beautyModifier]);
		}
	} else { // old face selection
		let whiteRace = Math.floor(App.Art.random() * whiteRaces.length);
		let blackRace = Math.floor(App.Art.random() * blackRaces.length);
		let asianRace = Math.floor(App.Art.random() * asianRaces.length);

		switch (slave.race) {
			case "white":
			case "southern european":
			case "pacific islander":
			case "latina":
			case "amerindian":
			case "indo-aryan":
				morphs.push([whiteRaces[whiteRace], 1 * beautyModifier]);
				break;
			case "asian":
			case "malay":
				morphs.push([asianRaces[asianRace], 1 * beautyModifier]);
				break;
			case "black":
			case "semitic":
			case "middle eastern":
				morphs.push([blackRaces[blackRace], 1 * beautyModifier]);
				break;
			case "mixed race":
				morphs.push([whiteRaces[whiteRace], 0.33 * beautyModifier]);
				morphs.push([asianRaces[asianRace], 0.33 * beautyModifier]);
				morphs.push([blackRaces[blackRace], 0.33 * beautyModifier]);
				break;
		}
	}

	if (V.setMinorFacial) { // minor facial morphs
		/*
		let eyeMorphs = ["eyeShapeWide", "eyeShapeRound", "eyeShapeSmall", "eyeShapeSlit", "eyeShapeCute", "eyeShapeAlmond", "eyeShapeOpen"]
		let eyeMorph = eyeMorphs[Math.floor(App.Art.random() * eyeMorphs.length)]
		morphs.push([eyeMorph, App.Art.random() / morphValueDivisor])

		let noseMorphs = ["noseShapeWide", "noseShapeForward", "noseShapeFlat", "noseShapeTriangular", "noseShapeSmall"]
		let noseMorph = noseMorphs[Math.floor(App.Art.random() * noseMorphs.length)]
		morphs.push([noseMorph, App.Art.random() / morphValueDivisor ])
		*/

		let eyeMorphs = ["mEyeShape1", "mEyeShape2", "mEyeShape3", "mEyeShape4", "mEyeShape5", "mEyeShape6", "mEyeShape7", "mEyeShape8"];
		let eyeMorph = eyeMorphs[Math.floor(App.Art.random() * eyeMorphs.length)];
		morphs.push([eyeMorph, App.Art.random() * V.minorFacialMaxStrength]);

		let noseMorphs = ["mNoseShape1", "mNoseShape2", "mNoseShape3", "mNoseShape4", "mNoseShape5", "mNoseShape6", "mNoseShape7", "mNoseShape8", "mNoseShape9", "mNoseShape10"];
		let noseMorph = noseMorphs[Math.floor(App.Art.random() * noseMorphs.length)];
		morphs.push([noseMorph, App.Art.random() * V.minorFacialMaxStrength]);

		let jawMorphs = ["mJawShape1", "mJawShape2", "mJawShape3", "mJawShape4", "mJawShape5", "mJawShape6"];
		let jawMorph = jawMorphs[Math.floor(App.Art.random() * jawMorphs.length)];
		morphs.push([jawMorph, App.Art.random() * V.minorFacialMaxStrength]);

		let lipsMorphs = ["mLipsShape1", "mLipsShape2", "mLipsShape3", "mLipsShape4", "mLipsShape5", "mLipsShape6", "mLipsShape7", "mLipsShape8", "mLipsShape9", "mLipsShape10", "mLipsShape11", "mLipsShape12"];
		let lipsMorph = lipsMorphs[Math.floor(App.Art.random() * lipsMorphs.length)];
		morphs.push([lipsMorph, App.Art.random() * V.minorFacialMaxStrength]);

		let cheeksMorphs = ["mCheeksShape1", "mCheeksShape2", "mCheeksShape3", "mCheeksShape4", "mCheeksShape5", "mCheeksShape6", "mCheeksShape7", "mCheeksShape8"];
		let cheeksMorph = cheeksMorphs[Math.floor(App.Art.random() * cheeksMorphs.length)];
		morphs.push([cheeksMorph, App.Art.random() * V.minorFacialMaxStrength]);

		let cheeks2Morphs = ["mCheeks2Shape1", "mCheeks2Shape2", "mCheeks2Shape3", "mCheeks2Shape4"];
		let cheeks2Morph = cheeks2Morphs[Math.floor(App.Art.random() * cheeks2Morphs.length)];
		morphs.push([cheeks2Morph, App.Art.random() * V.minorFacialMaxStrength]);

		let chinMorphs = ["mChinShape1", "mChinShape2", "mChinShape3", "mChinShape4"];
		let chinMorph = chinMorphs[Math.floor(App.Art.random() * chinMorphs.length)];
		morphs.push([chinMorph, App.Art.random() * V.minorFacialMaxStrength]);
	}

	morphs.push(["obliqueLower", App.Art.random()]);
	morphs.push(["iliacLower", App.Art.random()]);
	morphs.push(["monsPubis", App.Art.random()*2-1]);
	morphs.push(["scapulaFold", App.Art.random()]);
	morphs.push(["lumbarAngle", App.Art.random()]);
	morphs.push(["chestDepression", App.Art.random()]);
	morphs.push(["adductorGap", convertRange(-1, 1, -0.5, 1, App.Art.random()*2-1)]);
	morphs.push(["lowerShape1", App.Art.random()]);

	switch (slave.ears) {
		case "pointy" :
			morphs.push(["earShapePointy", 1]);
			break;
		default:
			break;
	}

	let ribShape = ["ribShape0", "ribShape1", "ribShape2", "ribShape3", "ribShape4", "ribShape5"];
	let rib = Math.floor(App.Art.random() * ribShape.length);
	if (rib > 0) {
		morphs.push([ribShape[rib], 1]);
	}

	/* Elohiem, if you decide to reactivate this bit, note that I'm using "bodyShape2" for breathing animations --BI
	let bodyShape = ["bodyShape0", "bodyShape1", "bodyShape2", "bodyShape3", "bodyShape4", "bodyShape5"];
	let body = Math.floor(App.Art.random() * bodyShape.length);
	if (body > 0) {
		morphs.push([bodyShape[body], 1]);
	}*/

	if (slave.lips < 15) {
		morphs.push(["lips", (slave.lips-15)/30]);
	} else {
		morphs.push(["lips", (slave.lips-15)/75]);
	}

	switch (slave.faceShape) {
		case "normal":
			break;
		case "masculine":
			morphs.push(["faceShapeMasculine", 0.5]); break;
		case "androgynous":
			morphs.push(["faceShapeAndrogynous", 0.6]); break;
		case "cute":
			morphs.push(["faceShapeCute", 0.6]); break;
		case "sensual":
			morphs.push(["faceShapeSensual", 0.6]); break;
		case "exotic":
			morphs.push(["faceShapeExotic", 0.5]); break;
	}

	// contains volumes for morphs at strengths 0.5 1.0 2.0
	const morphsVolumeData = {
		"boobShapeSmall":   {volume: [61698, 61505, 61484]},   // sm / s
		"boobShapeNormal":  {volume: [67202, 80511, 148355]},  // n
		"boobShapeSaggy":   {volume: [76360, 128628, 447701]}, // sa
		"boobShapeDownward":{volume: [66749, 79458, 145858]},  // d
		"boobShapePerky":   {volume: [67847, 84873, 176473]},  // p
		"boobShapeSpherical":{volume:[68212, 85014, 172741]},  // sp
		"boobShapeTorpedo": {volume: [64559, 69076, 86854]},   // t
		"boobShapeWide":    {volume: [63095, 64522, 69011]},   // w
	};

	// Morph volume scaling
	let volumeScalar = p.height < 175
		? Math.pow(p.height / 175, 3)
		: p.height / 175;

	const g8femaleBaseVolume = 62102;
	const scaledVolume = g8femaleBaseVolume * volumeScalar;
	const zeroVolume = 61505;
	let targetVolume = zeroVolume * volumeScalar + ((slave.boobs - 200) * 2);

	/**
	 * using bisecion solve for morph strength
	 * @param {string} morphName key from morphsVolumeData
	 * @returns {number} morphs strength
	 */
	function findBoobMorphStrength(morphName) {
		const morph = morphsVolumeData[morphName];
		if (!morph) { return null; }

		// @ts-ignore
		// volumes 0.5 1.0 and 2.0 apply height scale
		const [, v10, v20] = morph.volume.map(v => v * volumeScalar);

		let V0;
		let V1;
		let V2;
		let Vtarget;

		// invert volumes if decreasing to make it "increasing"
		if (v20 < scaledVolume) {
			V0 = -scaledVolume;
			V1 = -v10;
			V2 = -v20;
			Vtarget = -targetVolume;
		} else {
			V0 = scaledVolume;
			V1 = v10;
			V2 = v20;
			Vtarget = targetVolume;
		}

		// fit exponential model
		let A = V1 - V0;
		let B = V2 - V0;

		if (Math.abs(A) < 1e-6 || Math.abs(B) < 1e-6) {
			const change = V2 - V0;
			if (Math.abs(change) < 1e-6) { return 0; }
			return (Vtarget - V0) / change * 2.0;
		}

		A = Math.abs(A);
		B = Math.abs(B);

		// solve for k: (exp(2k) - 1) / (exp(k) - 1) = B / A
		const target = B / A;
		let lo = 1e-9;
		let hi = 10;
		for (let iter = 0; iter < 100; iter++) {
			const mid = (lo + hi) / 2;
			const v = (Math.exp(2 * mid) - 1) / (Math.exp(mid) - 1);
			if (v > target) {
				hi = mid;
			} else {
				lo = mid;
			}
		}

		let k = (lo + hi) / 2;
		const C = (V1 - V0) / (Math.exp(k) - 1);

		// model function: V(x) = V0 + C*(exp(k*x)-1)
		const V = x => V0 + C * (Math.exp(k * x) - 1);

		// solve for x
		if (Math.abs(Vtarget - V0) < 1e-6) { return 0; }

		let xLo = 0;
		let xHi = 0;
		let expansions = 0;
		const maxExpansions = 100;

		if (V(0) < Vtarget) {
			xHi = 1;
			while (V(xHi) < Vtarget && expansions < maxExpansions) {
				xHi *= 2;
				expansions++;
			}
			if (V(xHi) < Vtarget) { return xHi; }
			xLo = 0;
		} else if (V(0) > Vtarget) {
			xLo = -1;
			while (V(xLo) > Vtarget && expansions < maxExpansions) {
				xLo *= 2;
				expansions++;
			}
			if (V(xLo) > Vtarget) { return xLo; }
			xHi = 0;
		} else {
			return 0;
		}

		// bisection
		for (let i = 0; i < 80; i++) {
			const xm = (xLo + xHi) / 2;
			if (V(xm) > Vtarget) {
				xHi = xm;
			} else {
				xLo = xm;
			}
		}

		return (xLo + xHi) / 2;
	}

	// Compensate for -200 offset
	let offsetBonus = ((slave.boobs - 200)/(500-200))**2 * 400;
	offsetBonus = Math.max(0, Math.min(offsetBonus, 400));
	targetVolume += offsetBonus;

	if (targetVolume < scaledVolume) {
		const s = findBoobMorphStrength("boobShapeSmall");
		morphs.push(["boobShapeSmall", Math.min(s, 1)]);
	} else {
		switch (slave.boobShape) {
			case "normal":
				morphs.push(["boobShapeNormal", findBoobMorphStrength("boobShapeNormal")]);
				break;
			case "perky":
				morphs.push(["boobShapeTorpedo", findBoobMorphStrength("boobShapeTorpedo")]); // torpedo-perky swap in intentional
				break;
			case "saggy":
				morphs.push(["boobShapeSaggy", findBoobMorphStrength("boobShapeSaggy")]);
				break;
			case "torpedo-shaped":
				morphs.push(["boobShapePerky", findBoobMorphStrength("boobShapePerky")]);
				break;
			case "downward-facing":
				morphs.push(["boobShapeDownward", findBoobMorphStrength("boobShapeDownward")]);
				break;
			case "wide-set":
				morphs.push(["boobShapeWide", findBoobMorphStrength("boobShapeWide")]);
				break;
			case "spherical": {
				let key = (slave.nipples === "flat" || slave.nipples === "inverted" || p.hideNipples) ? "boobShapeSpherical" : "boobShapeSphericalNippleFix";
				morphs.push([key, findBoobMorphStrength("boobShapeSpherical")]);
				break;
			}
		}
	}



	let fNip = Math.min(Math.max((slave.boobs-100)/600, 0), 1); // offset factor boobs < 600
	if (!p.hideNipples) {
		switch (slave.nipples) {
			case "flat":
				break;
			case "huge":
				morphs.push(["nipplesHuge", (slave.boobs**(1/3)/10 + fNip*0.4) * (175/p.height)]); break;
			case "tiny":
				morphs.push(["nipplesHuge", (slave.boobs**(1/3)/30 + fNip*0.1) * (175/p.height)]); break;
			case "cute":
				morphs.push(["nipplesHuge", (slave.boobs**(1/3)/20 + fNip*0.25) * (175/p.height)]); break;
			case "puffy":
				morphs.push(["nipplesPuffy", (slave.boobs**(1/3)/10 + fNip*0.4) * (175/p.height)]); break;
			case "inverted":
				break;
			case "partially inverted":
				morphs.push(["nipplesPuffy", (slave.boobs**(1/3)/20 + fNip*0.25) * (175/p.height)]); break;
			case "fuckable":
				morphs.push(["nipplesHuge", (slave.boobs**(1/3)/5 + fNip*0.45) * (175/p.height)]); break;
		}
	}
	morphs.push(["areolae", convertRange(0, 4, -0.5, fNip*5, slave.areolae)]);

	let shaftShape = ["shaftShape0", "shaftShape1", "shaftShape2", "shaftShape3", "shaftShape4", "shaftShape5", "shaftShape6"];
	let shaft = Math.floor(App.Art.random() * shaftShape.length);
	if (shaft > 0) {
		morphs.push([shaftShape[shaft], 1]);
	}

	if (slave.dick === 0 && !(slave.scrotum <= 0 || slave.balls <= 0)) {
		morphs.push(["dickRemove", 1]);
	} else if (slave.dick !== 0) {
		if (slave.dick <= 8) {
			morphs.push(["dick", (slave.dick * (175/p.height) / 5.2) -1.05]);
		} else {
			morphs.push(["dick", ((slave.dick - 8) * (175/p.height) / 2.2) + 0.55]);
		}
	}
	if (slave.vagina === -1) {
		morphs.push(["vaginaRemove", 1]);
	}
	if (slave.scrotum <= 0 || slave.balls <= 1) {
		morphs.push(["ballsRemove", 1]);
	} else {
		if (slave.scrotum > 0) {
			let scr = Math.min(slave.scrotum, 40);
			morphs.push(["balls", convertRange(2, 10, 0, 0.75, scr * 2.5 * 0.6 *(175/p.height))]);
			morphs.push(["scrotum", convertRange(1, 10, 0, 2.0, scr * (175/p.height))]);
		}
	}

	morphs.push(["shoulders", slave.shoulders/1.2]);

	scene.models[0].transform.scale = p.height/175;

	if (slave.muscles > 0) {
		morphs.push(["muscles", slave.muscles/33]);
	}

	morphs.push(["belly2", slave.belly**(1/3)/24.6]);

	morphs.push(["hips", slave.hips/2]);

	if (slave.butt<=1) {
		morphs.push(["butt", convertRange(0, 1, -1.5, -0.75, slave.butt)]);
	} else {
		morphs.push(["butt", convertRange(2, 20, 0, 3.5, slave.butt)]);
	}

	if (slave.waist > 0) {
		morphs.push(["waist", -slave.waist/100]);
	} else {
		morphs.push(["waist", -slave.waist/50]);
	}

	if (slave.weight >= 0) {
		morphs.push(["weight2", slave.weight/300]);
	} else {
		morphs.push(["weightThin", -slave.weight/80]);
	}

	if (slave.visualAge < 20) {
		morphs.push(["physicalAgeYoung", -(p.age-20)/10]);
	} else {
		morphs.push(["physicalAgeOld", (slave.visualAge-20)/52]);
	}

	if (!slave.arm.left) {
		morphs.push(["amputeeLeftArm", 1]);
	}
	if (!slave.arm.right) {
		morphs.push(["amputeeRightArm", 1]);
	}
	if (!slave.leg.left) {
		morphs.push(["amputeeLeftLeg", 1]);
	}
	if (!slave.leg.right) {
		morphs.push(["amputeeRightLeg", 1]);
	}

	if (p.applyBulge) {
		if (slave.dick > 0 || slave.scrotum > 0 || slave.balls > 0) {
			morphs.push(["bulge", Math.max(slave.dick/4, 0)]);
		}
	}

	morphs.push(["eyelashLength", 0.5]);
	morphs.push(["offset", 1.5]); // only applies to clothes

	if (V.seeAnimation) {
		App.Art.getAnimState(slave, scene, p, morphs, isAnimating);
	}

	App.Art.resetMorphs(scene);

	for (let i =0; i < scene.models[0].morphs.length; i++) {
		for (let j =0; j < morphs.length; j++) {
			if (scene.models[0].morphs[i].morphId === morphs[j][0]) {
				scene.models[0].morphs[i].value = morphs[j][1];
			}
		}
	}
};
