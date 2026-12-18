App.Art.GenAI.AccessoryPromptPart = class AccessoryPromptPart extends App.Art.GenAI.PromptPart {
	/**
	 * @override
	 */
	positive() {
		let accessories = [];

		/* if (this.slave.armAccessory !== "none") {
			accessories.push(this.slave.armAccessory);
		}

		if (this.slave.legAccessory !== "none") {
			accessories.push(this.slave.legAccessory);
		}

		switch (this.slave.shoes) {
			case "none":
				accessories.push("bare feet");
				break;
			case "heels":
			case "extreme heels":
				accessories.push("high heels");
				break;
			case "pumps":
			case "flats":
				accessories.push("(female pumps shoes)");
				break;
			case "boots":
				accessories.push("high heeled knee boots");
				break;
			case "platform heels":
			case "extreme platform heels":
				accessories.push("platform heels");
				break;
			case "platform shoes":
				accessories.push("high heeled platform knee boots");
				break; */

		if (this.slave.bellyAccessory.includes("corset")) {
			accessories.push('corset');
		}

		if (this.slave.buttplugAttachment !== "none") {
			accessories.push(this.slave.buttplugAttachment);
		}

		if (this.slave.eyewear.includes("glasses")) {
			accessories.push('clear glasses');
		}

		if (this.slave.mouthAccessory !== "none") {
			accessories.push(this.slave.mouthAccessory);
		}
		return accessories;
	}

	/**
	 * @override
	 */
	face() {
		const parts = [];
		if (this.slave.eyewear.includes("glasses")) {
			parts.push('clear glasses');
		}

		if (this.slave.mouthAccessory !== "none") {
			parts.push(this.slave.mouthAccessory);
		}
		return parts;
	}
};
