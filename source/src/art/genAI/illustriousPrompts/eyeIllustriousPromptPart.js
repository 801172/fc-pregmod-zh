App.Art.GenAI.Ill.EyePromptPart = class EyePromptPart extends App.Art.GenAI.PromptPart {
	/**
	 * @override
	 */
	positive() {
		const positive = [];
		const slave = asSlave(this.slave);
		if (slave?.fuckdoll > 0) {
			return []; // eyes are not visible behind fuckdoll mask
		} else if (hasBothEyes(this.slave)) {
			if (!canSee(this.slave)) {
				positive.push("one eye closed");
			} else if (this.slave.eye.left.iris === this.slave.eye.right.iris) {
				if (this.slave.eye.left.sclera !== "white") {
					positive.push(`${this.slave.eye.left.iris} 只眼睛，${this.slave.eye.left.sclera} 只巩膜`);
				} else {
					positive.push(`${this.slave.eye.left.iris} eyes` );
				}
				switch (this.slave.eye.left.sclera) {
					case "catlike": case "demonic": case "devilish": case "serpent-like":
						positive.push("slit pupils");
						break;
					case "goat-like":
						positive.push("horizontal pupils"); // Probably won't do anything, even on Pony;
						break;
					case "heart-shaped":
						positive.push("heart-shaped pupils");
						break;
					case "hypnotic":
						positive.push("@_@");
						break;
					case "vacant":
						positive.push("blank eyes");
						break;
				}
			} else {
				positive.push(`异色瞳，${this.slave.eye.left.iris} 左眼，${this.slave.eye.right.iris} 右眼`);
			}
		} else if (hasLeftEye(this.slave)) { // one-eyed prompts don't seem to work well regardless of wording (no/empty/missing/etc)
			positive.push(`${this.slave.eye.left.iris} 眼睛，眼罩`);
		} else if (hasRightEye(this.slave)) {
			positive.push(`${this.slave.eye.right.iris} 眼睛，眼罩`);
		} else {
			positive.push(`闭眼`);
		}
		if (this.slave.eyewear === "corrective glasses" || this.slave.eyewear === "blurring glasses" || this.slave.eyewear === "glasses"){
			positive.push(`glasses`);
		}
		return positive;
	}

	/**
	 * @override
	 */
	face() {
		return this.positive();
	}
};
