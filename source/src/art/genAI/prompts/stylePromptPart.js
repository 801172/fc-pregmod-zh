// cSpell: ignore derpibooru

App.Art.GenAI.StylePromptPart = class StylePromptPart extends App.Art.GenAI.PromptPart {
	/**
	 * @override
	 */
	positive() {
		let parts = [];
		if (this.helper.isPony()) {
			// this is a negative LoRA but it has to go in the positive prompt to be loaded
			parts.push(this.helper.lora("badanatomy_SDXL_negative_LORA_AutismMix_v1", -0.2, " "));
		}
		// Check if filter is on and needed, then pick model-appropriate framing tags.
		if (this.censored) {
			if (this.helper.isPony()) {
				parts.push("front view, half-length portrait");
			} else {
				parts.push("straight-on, cowboy shot");
			}
			parts.push("face focus");
		} else {
			if (this.helper.isPony()) {
				parts.push("full-length portrait");
			} else {
				parts.push("full body, portrait");
			}
		}
		switch (V.aiStyle) {
			case 0: //	Custom Style
				return [V.aiCustomStylePos];
			case 1: // Photorealistic
				if (this.helper.isPony()) {
					parts.push("score_9, score_8_up, score_7_up");
				}
				return [...parts, "photorealistic, dark theme, black background"];
			case 2: //	Anime/Hentai
				if (this.helper.isXL()) {
					return [...parts, "masterpiece, best quality"]; // SDXL gets flat when asked for 2d or anime, and gets old looking when asked for hentai
				} else if (this.helper.isPony()) {
					return [...parts, "评分_9, 评分_8_以上, 评分_7_以上, 来源_动漫, 来源_卡通"]; // Pony does better with scoring; `source_anime, source_cartoon` is much better than `2d, anime, hentai`
				}
				return [...parts, "2d, anime, hentai"];
			case 3: // No extra styling
				return parts;
		}
	}

	/**
	 * @override
	 */
	negative() {
		let parts = [];
		if (V.aiStyle !== 0) {
			parts.push("文字, 水印, 低质量, 打码, 马赛克打码, 条形打码, 低分辨率, 解剖结构错误, 手部错误");
			if (this.helper.isPony()) {
				parts.push("评分_4, 评分_5, 评分_6, 来源_小马, derpibooru_p_低");
			}
		}
		if (this.censored) {
			parts.push("NSFW, nude");
			if (this.helper.isPony()) {
				parts.push("full-length portrait");
			} else {
				parts.push("full body");
			}
		} else {
			parts.push("close-up");
			if (this.helper.isPony()) {
				parts.push("half-length portrait");
			} else {
				parts.push("cowboy shot");
			}
		}
		switch (V.aiStyle) {
			case 0: // Custom Style
				return [V.aiCustomStyleNeg, ...parts];
			case 1: // Photorealistic
				if (this.helper.isPony()) {
					parts.push("source_anime, source_cartoon");
				}
				return [...parts, "greyscale, monochrome, cg, render"];
			case 2: // Anime/Hentai
				if (this.helper.isXL()) {
					parts.push("worst quality, low quality");
				}
				return [...parts, "灰度, 单色, 摄影, 3D渲染, 对话气泡"];
			case 3: // None
				return parts;
		}
	}

	/**
	 * @override
	 */
	face() {
		switch (V.aiStyle) {
			case 0: //	Custom Style
				return [V.aiCustomStylePos];
			case 1: // Photorealistic
				return ["photorealistic, dark theme, black background"];
			case 2: //	Anime/Hentai
				if (this.helper.isXL()) {
					return ["masterpiece, best quality"];
				} else if (this.helper.isPony()) {
					return ["评分9，评分8以上，评分7以上，评分6以上，来源动画，来源卡通"];
				}
				return ["2d, anime, hentai"];
			case 3: // None
				return [];
		}
	}
};
