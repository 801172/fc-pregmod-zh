App.Art.GenAI.SkinPromptPart = class SkinPromptPart extends App.Art.GenAI.PromptPart {
	/**
	 * @override
	 */
	positive() {
		let skinDesc = [];

		// Albinism takes full priority
		if (this.slave.geneticQuirks.albinism === 2) {
			skinDesc.push("albino");
		// Furry races override standard skin
		} else if (this.slave.race === "catgirl") {
			skinDesc.push(`covered in ${this.slave.skin} fur`);
		// Otherwise, determine based on skin tone
		} else {
			switch (this.slave.skin) {
				case "pure white":
				case "ivory":
				case "white":
				case "extremely fair":
					skinDesc.push("white skin");
					break;
				case "extremely pale":
				case "very pale":
				case "pale":
				case "light beige":
				case "very fair":
					skinDesc.push("pale skin");
					break;
				case "fair":
				case "light":
				case "beige":
					skinDesc.push("fair skin");
					break;
				case "light olive":
				case "sun tanned":
				case "spray tanned":
				case "tan":
					skinDesc.push("tan skin");
					break;
				case "olive":
				case "bronze":
				case "dark beige":
					skinDesc.push(this.helper.isXLOrPony() ? "olive skin" : "tan skin");
					break;
				case "dark olive":
				case "light brown":
				case "brown":
					skinDesc.push(this.helper.isXLBased() ? "brown skin" : "tan skin");
					break;
				case "dark":
				case "dark brown":
				case "black":
				case "ebony":
					skinDesc.push(this.helper.lora("melanin", 0.8, ", melanin, ") + "dark skin");
					break;
				case "pure black":
					skinDesc.push(this.helper.lora("melanin", 1, ", melanin, ") + "black skin");
					break;
				default:
					skinDesc.push(`${this.slave.skin} skin`);
			}
		}

		// ─── MARKINGS ───
		const marking = this.slave.markings?.toLowerCase?.();
		if (marking && marking !== "none") {
			if (marking === "beauty mark") {
				skinDesc.push("small beauty mark");
			} else if (marking === "birthmark") {
				skinDesc.push("a subtle birthmark");
			} else if (marking === "freckles") {
				skinDesc.push("light freckles across her skin");
			} else if (marking === "heavily freckled") {
				skinDesc.push("heavily freckled skin");
			} else {
				skinDesc.push(`with body markings: ${marking}`);
			}
		}

		return skinDesc;
	}

	/**
	 * @override
	 */
	negative() {
		if (this.helper.isXLBased()) {
			if (this.positive()?.includes("tan skin")) {
				return ["tan lines"];
			}
			return [];
		}
		switch (this.slave.skin) {
			case "pure white":
			case "ivory":
			case "white":
			case "extremely pale":
			case "very pale":
			case "pale":
			case "extremely fair":
			case "very fair":
			case "fair":
			case "light":
			case "light olive":
				return ["dark skin"];
			case "sun tanned":
			case "spray tanned":
			case "tan":
			case "olive":
				return ["black skin"];
			case "bronze":
			case "dark olive":
			case "dark":
			case "light beige":
			case "beige":
			case "dark beige":
			case "light brown":
			case "brown":
			case "dark brown":
			case "black":
			case "ebony":
			case "pure black":
				return ["light skin"];
		}
	}

	/**
	 * @override
	 */
	face() {
		return this.positive();
	}
};
