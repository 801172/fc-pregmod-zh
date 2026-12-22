/**
 * Emits only the Anima Turbo LoRA tag when enabled; a dedicated prompt part so it can be
 * dropped into any chain (slave images, PA images, etc.) without duplicating the toggle check.
 * Standalone class — matches the duck-typed shape consumed by {@link App.Art.GenAI.Prompt}.
 */
App.Art.GenAI.Anima.TurboLoraPromptPart = class TurboLoraPromptPart {
	/** @returns {string[]} */
	positive() {
		// Emit the LoRA tag directly: aiAnimaTurbo is an explicit user opt-in,
		// so bypass the hasLora() gate (which requires an exact "Anima Turbo" filename match
		// and V.aiLoraPack to be on — both common failure modes for users who installed the file under a different name).
		return V.aiAnimaTurbo ? ["<lora:Anima Turbo:1>"] : [];
	}
	/** @returns {string[]} */
	negative() { return []; }
	/** @returns {string[]} */
	face() { return []; }
	/** @returns {string[]} */
	detailer() { return []; }
};

App.Art.GenAI.Anima.StylePromptPart = class StylePromptPart extends App.Art.GenAI.PromptPart {
	/**
	 * @override
	 */
	positive() {
		// Turbo LoRA is emitted by App.Art.GenAI.Anima.TurboLoraPromptPart, inserted separately in the chain.
		const parts = [];

		switch (V.aiStyle) {
			case 0: // Custom — follow Anima tag order: [quality/meta/year/safety] then general tags
				if (V.aiCustomStylePos) {
					parts.push(V.aiCustomStylePos);
				}
				return parts;
			case 1: { // Photorealistic — quality/safety tags only; the descriptive natural-language sentence
				// is contributed by App.Art.GenAI.Anima.NaturalLanguageDescriptionPromptPart in the prompt chain.
				const safety = this.censored ? "safe" : "nsfw";
				parts.push(`masterpiece, best quality, score_7, ${safety}`);
				return parts;
			}
			case 2: { // Anime/Hentai — Anima's documented recommended prefix; safety alternates with censored state
				const safety = this.censored ? "safe" : "nsfw";
				parts.push(`masterpiece, best quality, score_7, ${safety}`);
				if (this.censored) {
					parts.push("cowboy shot, face focus");
				} else {
					parts.push("full body");
				}
				return parts;
			}
			case 3: // None — no style tags
			default:
				return parts;
		}
	}

	/**
	 * @override
	 */
	negative() {
		const parts = [];
		if (V.aiStyle === 0) {
			if (V.aiCustomStyleNeg) {
				parts.push(V.aiCustomStyleNeg);
			}
			return parts;
		}
		if (V.aiStyle === 3) {
			return parts;
		}
		// Anime/Hentai and Photorealistic share the documented negative
		parts.push("worst quality, low quality, score_1, score_2, score_3, artist name");
		if (this.censored) {
			parts.push("nsfw, nude");
		} else {
			parts.push("censored, mosaic_censoring, bar_censor");
		}
		return parts;
	}

	/**
	 * @override
	 */
	face() {
		switch (V.aiStyle) {
			case 0:
				return V.aiCustomStylePos ? [V.aiCustomStylePos] : [];
			case 1: {
				// Photorealistic face pass: keep only the quality/safety tags. The descriptive face
				// sentence is supplied by App.Art.GenAI.Anima.NaturalLanguageDescriptionPromptPart.face().
				const safety = this.censored ? "safe" : "nsfw";
				return [`masterpiece, best quality, score_7, ${safety}`];
			}
			case 2: {
				const safety = this.censored ? "safe" : "nsfw";
				return [`masterpiece, best quality, score_7, ${safety}`];
			}
			case 3:
			default:
				return [];
		}
	}
};
