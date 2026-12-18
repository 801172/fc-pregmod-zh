/**
 * Emits the Anima custom artist tag when enabled under Custom style.
 * Standalone class so it can be dropped into both the slave chain (buildPrompt.js)
 * and the PA chain (buildPAPrompt.js), neither of which should have to supply a slave.
 */
App.Art.GenAI.Anima.ArtistPromptPart = class ArtistPromptPart {
	/** @returns {string[]} */
	positive() {
		if (V.aiStyle === 0 && V.aiCustomArtist && V.aiCustomArtistValue) {
			return [V.aiCustomArtistValue];
		}
		return [];
	}
	/** @returns {string[]} */
	negative() { return []; }
	/** @returns {string[]} */
	face() { return []; }
	/** @returns {string[]} */
	detailer() { return []; }
};
