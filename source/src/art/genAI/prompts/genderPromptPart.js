App.Art.GenAI.GenderPromptPart = class GenderPromptPart extends App.Art.GenAI.PromptPart {
	/**
	 * @override
	 */
	positive() {
		let prompt = undefined;
		if (this.isFeminine) {
			prompt = "1girl, ";
			if (this.slave.race === "catgirl") {
				prompt += "catgirl, catperson" + this.helper.lora("CatgirlLoraV7", .8, "", " ");
			} else if (this.slave.visualAge >= 20) {
				prompt += "woman";
			} else {
				prompt += "girl";
			}
		} else if (this.isMasculine) {
			prompt = "1boy, ";
			if (this.slave.race === "catgirl") {
				prompt += "catboy, catperson" + this.helper.lora("CatgirlLoraV7", .8, "", " ");
			} else if (this.slave.visualAge >= 20) {
				prompt += "man";
			} else {
				prompt += "boy";
			}
		} else {
			if (this.slave.race === "catgirl") {
				prompt = "catperson" + this.helper.lora("CatgirlLoraV7", .8, "", " ");
			} else {
				prompt = undefined;
			}
		}
		if (this.censored && typeof prompt !== "undefined") {
			prompt = `${this.slave.visualAge} year old ${prompt}`;
		}
		return [prompt];
	}

	/**
	 * @override
	 */
	negative() {
		let facialHair = this.slave.hormoneBalance > -20 ? "beard, mustache, " : ""; // NG make permanent part of negative prompt?
		if (this.isFeminine) {
			if (perceivedGender(this.slave) < -1) {  // Feminine hormone but Masculine appearing
				return [];
			} else { // Feminine hormone, Feminine appearing
				return [`${facialHair}man, boy`];
			}
		}
		if (this.isMasculine) {
			if (perceivedGender(this.slave) > 1) { // Masculine hormone but Feminine appearing
				return [];
			} else { // Masculine hormone, Masculine appearing
				return [`${facialHair}woman, girl`];
			}
		}
		return [];
	}
};
