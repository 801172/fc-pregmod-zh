/**
 * The footprint of an arcology: how wide it is and how many floors sit above versus below ground.
 *
 * @typedef {object} arcologyFootprint
 * @property {number} width size of the widest level, in standard cell widths
 * @property {number} floorsAbove number of floors at or above the ground level
 * @property {number} floorsBelow number of floors in the basement
 */

/**
 * The largest arcology shape a player may build for a given terrain.
 *
 * @typedef {object} arcologyEnvelope
 * @property {number} maxWidth
 * @property {number} maxFloorsAbove
 * @property {number} maxFloorsBelow
 * @property {number} minDepthAdvantage floorsBelow must exceed floorsAbove by at least this much (0 means no requirement)
 */

/**
 * Measures the footprint of a building. The first ground-level section, and everything above it, counts
 * as above ground; everything after it is in the basement, matching how the building renders.
 *
 * @param {App.Arcology.Building} building
 * @returns {arcologyFootprint}
 */
App.Arcology.measureFootprint = function(building) {
	let width = 0;
	let floorsAbove = 0;
	let floorsBelow = 0;
	let underground = false;

	for (const section of building.sections) {
		width = Math.max(width, section.width);
		if (underground) {
			floorsBelow += section.rows.length;
		} else {
			floorsAbove += section.rows.length;
			if (section.groundLevel) {
				underground = true;
			}
		}
	}

	return {width, floorsAbove, floorsBelow};
};

/**
 * Per-terrain headroom added on top of the default footprint to get the largest arcology a player may
 * build there. This is where the arcology shape guidance lives: urban arcologies stay narrow but may
 * grow tall, oceanic arcologies spread wide but stay short, and ravine arcologies are shallow above
 * ground while running deep below it. Terrains without an entry (the ones free to be any shape) use the
 * moderate default. These are first-pass values, expected to be tuned once the layout editor exists.
 */
App.Arcology._envelopeHeadroom = {
	urban: {width: 1, above: 4, below: 3},
	oceanic: {width: 4, above: 1, below: 3},
	ravine: {
		width: 1, above: 1, below: 6, minDepthAdvantage: 1
	},
	default: {width: 2, above: 2, below: 3},
};

/**
 * The maximum arcology shape allowed for a terrain, derived from the terrain's default footprint plus
 * its headroom. Because the headroom is never negative, the default arcology always fits its own envelope.
 *
 * @param {string} terrain
 * @returns {arcologyEnvelope}
 */
App.Arcology.terrainEnvelope = function(terrain) {
	const base = App.Arcology.measureFootprint(App.Arcology.defaultBuilding(terrain));
	const headroom = App.Arcology._envelopeHeadroom[terrain] || App.Arcology._envelopeHeadroom.default;

	return {
		maxWidth: base.width + headroom.width,
		maxFloorsAbove: base.floorsAbove + headroom.above,
		maxFloorsBelow: base.floorsBelow + headroom.below,
		minDepthAdvantage: headroom.minDepthAdvantage || 0,
	};
};

/**
 * Checks whether a building fits within its terrain's envelope. Returns a list of human-readable reasons
 * it does not fit; an empty list means the building is valid.
 *
 * @param {App.Arcology.Building} building
 * @param {string} terrain
 * @returns {string[]}
 */
App.Arcology.buildingFitsEnvelope = function(building, terrain) {
	const env = App.Arcology.terrainEnvelope(terrain);
	const footprint = App.Arcology.measureFootprint(building);
	const problems = [];

	if (footprint.width > env.maxWidth) {
		problems.push(`太宽（${footprint.width}/${env.maxWidth} 格）`);
	}
	if (footprint.floorsAbove > env.maxFloorsAbove) {
		problems.push(`地上部分过高（${footprint.floorsAbove}/${env.maxFloorsAbove} 层）`);
	}
	if (footprint.floorsBelow > env.maxFloorsBelow) {
		problems.push(`地下太深（${footprint.floorsBelow}/${env.maxFloorsBelow} 层）`);
	}
	if (env.minDepthAdvantage > 0 && footprint.floorsBelow < footprint.floorsAbove + env.minDepthAdvantage) {
		problems.push(`地下隐藏的空间不足（需要${footprint.floorsAbove + env.minDepthAdvantage}+层地下室）`);
	}

	return problems;
};
