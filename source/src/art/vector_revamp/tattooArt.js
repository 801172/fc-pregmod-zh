/*
Tattoo art routing for the revamped vector art.

A slave carries one text slot per tattooed area (shouldersTat, boobsTat, bellyTat,
armsTat, legsTat, lipsTat, backTat, buttTat, stampTat, vaginaTat, anusTat, dickTat)
plus slave.custom.tattoo for free text. This module turns that text into layer
names for every front-visible placement:

  shoulders -> ShoulderLeft / ShoulderRight      (torso clip)
  neck      -> Neck                              (torso clip, free-text slot)
  chest     -> ChestLeft / ChestRight            (torso clip)
  ribs      -> RibsLeft / RibsRight              (torso clip)
  belly     -> Belly                             (belly-aware clip)
  legs      -> Thigh / Calf / Ankle, left+right   (leg clip)
  arms      -> Forearm / Wrist, left+right
  lips      -> Lips

Brands (slave.brand is an object keyed by body area) reuse the same regions with
four emblem frames - Shield / Diamond / Oval / Banner - and a brand_text hook so the
owner's mark is written inside the frame by the engine.

Game style vocabulary: flowers / tribal patterns / rude words / degrading language /
lewd scenes / slutty advertisements / sacrilege. Anything else (player text) falls
back to a deterministic hash, so a string always looks the same on the same area.
Layer geometry is cut from the revamped body silhouettes and every layer also carries
its own clipPath, so ink can never leave the skin.
*/
App.Art.RevampTattooArt = (function () {
	const styles = [
		"Barbed",
		"Tribal",
		"Chevrons",
		"Flowers",
		"Script",
		"Scenes",
		"Degradation",
		"Adverts",
		"Sacrilege",
		"Geometric",
		"Dotwork",
		"Chain",
		"Script_vertical"
	];

	const named = {
		"flowers": "Flowers",
		"floral designs": "Flowers",
		"tribal patterns": "Tribal",
		"tribal": "Tribal",
		"rude words": "Script",
		"degrading language": "Degradation",
		"lewd scenes": "Scenes",
		"scenes": "Scenes",
		"slutty advertisements": "Adverts",
		"advertisements": "Adverts",
		"sacrilege": "Sacrilege",
		"barbed wire": "Barbed",
		"barbed": "Barbed",
		"geometric": "Geometric",
		"dotwork": "Dotwork",
		"chains": "Chain",
		"script": "Script",
		"angular": "Chevrons",
		"vertical": "Script_vertical"
	};

	const emblems = ["Shield", "Diamond", "Oval", "Banner"];

	/* brand location -> [part, art location, sides] */
	const brandLocations = {
		"cheeks": ["head", "Cheek", ["Left", "Right"]],
		"cheek": ["head", "Cheek", ["Left", "Right"]],
		"left cheek": ["head", "Cheek", ["Left"]],
		"right cheek": ["head", "Cheek", ["Right"]],
		"ears": ["head", "Ear", ["Left", "Right"]],
		"ear": ["head", "Ear", ["Left", "Right"]],
		"left ear": ["head", "Ear", ["Left"]],
		"right ear": ["head", "Ear", ["Right"]],
		"breasts": ["torso", "Breasts", ["Left", "Right"]],
		"breast": ["torso", "Breasts", ["Left", "Right"]],
		"left breast": ["torso", "Breasts", ["Left"]],
		"right breast": ["torso", "Breasts", ["Right"]],
		"shoulders": ["torso", "Shoulder", ["Left", "Right"]],
		"shoulder": ["torso", "Shoulder", ["Left", "Right"]],
		"left shoulder": ["torso", "Shoulder", ["Left"]],
		"right shoulder": ["torso", "Shoulder", ["Right"]],
		"upper arms": ["arm", "UpperArm", ["Left", "Right"]],
		"upper arm": ["arm", "UpperArm", ["Left", "Right"]],
		"left upper arm": ["arm", "UpperArm", ["Left"]],
		"right upper arm": ["arm", "UpperArm", ["Right"]],
		"lower arms": ["arm", "LowerArm", ["Left", "Right"]],
		"lower arm": ["arm", "LowerArm", ["Left", "Right"]],
		"left lower arm": ["arm", "LowerArm", ["Left"]],
		"right lower arm": ["arm", "LowerArm", ["Right"]],
		"wrists": ["arm", "Wrist", ["Left", "Right"]],
		"wrist": ["arm", "Wrist", ["Left", "Right"]],
		"left wrist": ["arm", "Wrist", ["Left"]],
		"right wrist": ["arm", "Wrist", ["Right"]],
		"thighs": ["leg", "Thigh", ["Left", "Right"]],
		"thigh": ["leg", "Thigh", ["Left", "Right"]],
		"left thigh": ["leg", "Thigh", ["Left"]],
		"right thigh": ["leg", "Thigh", ["Right"]],
		"calves": ["leg", "Calf", ["Left", "Right"]],
		"calf": ["leg", "Calf", ["Left", "Right"]],
		"left calf": ["leg", "Calf", ["Left"]],
		"right calf": ["leg", "Calf", ["Right"]],
		"ankles": ["leg", "Ankle", ["Left", "Right"]],
		"ankle": ["leg", "Ankle", ["Left", "Right"]],
		"left ankle": ["leg", "Ankle", ["Left"]],
		"right ankle": ["leg", "Ankle", ["Right"]],
		"feet": ["feet", "Feet", ["Left", "Right"]],
		"foot": ["feet", "Feet", ["Left", "Right"]],
		"left foot": ["feet", "Feet", ["Left"]],
		"right foot": ["feet", "Feet", ["Right"]]
	};

	function hashOf(text) {
		let h = 2166136261;
		for (let i = 0; i < String(text).length; i++) {
			h ^= String(text).charCodeAt(i);
			h = (h * 16777619) >>> 0;
		}
		return h;
	}

	function styleOf(text) {
		if (!text) {
			return null;
		}
		const key = String(text).toLowerCase().trim();
		if (named[key]) {
			return named[key];
		}
		for (const name of Object.keys(named)) {
			if (key.includes(name)) {
				return named[name];
			}
		}
		return styles[hashOf(key) % styles.length];
	}

	function names(loc, text) {
		const style = styleOf(text);
		return style ? [`Art_Vector_Revamp_Tattoo_${loc}_${style}`] : [];
	}

	function pair(base, text) {
		const style = styleOf(text);
		if (!style) {
			return [];
		}
		return [
			`Art_Vector_Revamp_Tattoo_${base}Left_${style}`,
			`Art_Vector_Revamp_Tattoo_${base}Right_${style}`
		];
	}

	function brandLayers(part, brand) {
		const out = [];
		if (!brand || typeof brand !== "object") {
			return out;
		}
		for (const key of Object.keys(brand)) {
			const mark = brand[key];
			if (!mark) {
				continue;
			}
			const spec = brandLocations[String(key).toLowerCase()];
			if (!spec || spec[0] !== part) {
				continue;
			}
			const emblem = emblems[hashOf(key + mark) % emblems.length];
			for (const side of spec[2]) {
				out.push(`Art_Vector_Revamp_Brand_${spec[1]}${side}_${emblem}`);
			}
		}
		return out;
	}


	function brandTextRules(brand) {
		const rules = [];
		if (!brand || typeof brand !== "object") {
			return rules;
		}
		for (const key of Object.keys(brand)) {
			const mark = brand[key];
			const spec = brandLocations[String(key).toLowerCase()];
			if (!spec || !mark) {
				continue;
			}
			for (const side of spec[2]) {
				rules.push({
					trigger: `brand_text_${spec[1].toLowerCase()}${side.toLowerCase()}`,
					action: "text-content",
					value: String(mark)
				});
			}
		}
		return rules;
	}

	return Object.freeze({
		styles,
		emblems,
		styleOf,
		brandLayers,
		brandTextRules,
		shoulderLayers: text => pair("Shoulder", text),
		chestLayers: text => pair("Chest", text),
		ribLayers: text => pair("Ribs", text),
		neckLayers: text => names("Neck", text),
		bellyLayers: text => names("Belly", text),
		lipLayers: text => names("Lips", text),
		legLayers: text => [...pair("Thigh", text), ...pair("Calf", text), ...pair("Ankle", text)],
		armLayers: text => [...pair("Forearm", text), ...pair("Wrist", text)]
	});
})();
