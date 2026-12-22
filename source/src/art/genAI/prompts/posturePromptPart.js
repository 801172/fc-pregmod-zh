App.Art.GenAI.PosturePromptPart = class PosturePromptPart extends App.Art.GenAI.PromptPart {
	/**
	 * @override
	 */
	positive() {
		const slave = asSlave(this.slave);
		const customPrompt = slave?.custom?.aiPrompts?.pose;
		if (customPrompt) {
			return [customPrompt];
		}

		const parts = [];

		if (isAmputee(this.slave)) {
			parts.push(`坐在椅子上`); // posture change prevents genning arms/legs, looks more natural
		} else if (slave?.fuckdoll !== 0) {
			if (this.helper.hasLora("Standing Straight v1 - locon 32dim") && !V.aiOpenPose) { // always prefer OpenPose over lora; less side effects
				parts.push(this.helper.lora("Standing Straight v1 - locon 32dim", 1));
			}
			parts.push(`站直`);
		} else if (isQuadrupedal(this.slave)) {
			parts.push(`四肢着地`);
		} else if (!hasAnyLegs(this.slave)) {
			parts.push(`坐在椅子上`); // no knees to kneel on
		} else if (canStand(this.slave)) {
			parts.push(`standing`);
		} else {
			parts.push(`kneeling`);
		}

		if (hasAnyArms(this.slave) && !isQuadrupedal(this.slave)) { // no arms pose for armless amputees and quadrupeds
			if (this.slave.devotion < -50) {
				parts.push(`侧面，双臂交叉`);
			} else if (this.slave.devotion < -20) {
				parts.push(`双臂交叉`);
			} else if (this.slave.devotion < 21) {
				// parts.push(`standing`);
			} else {
				parts.push(`背后双臂，正面视角`);
			}
		}

		if (slave?.fuckdoll !== 0) {
			// trustPart = ``;
		} else if (slave?.trust < -50) {
			parts.push(`颤抖，低头`);
		} else if (slave?.trust < -20) {
			parts.push(`trembling`);
		}

		return parts;
	}

	/**
	 * @override
	 */
	negative() {
		if (asSlave(this.slave)?.custom?.aiPrompts?.pose) {
			return [];
		}

		if (isAmputee(this.slave) || !canWalk(this.slave)) {
			return [];
		} else {
			return ["from above"];
		}
	}
};
