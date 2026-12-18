App.Art.GenAI.Ill.AmputationPromptPart = class AmputationPromptPart extends App.Art.GenAI.PromptPart {
	/**
	 * @override
	 */
	positive() {
		const armsGone = !this.slave.arm.left && !this.slave.arm.right;
		const legsGone = !this.slave.leg.left && !this.slave.leg.right;
		const missing = (this.slave.arm.left ? 0 : 1) + (this.slave.arm.right ? 0 : 1) +
			(this.slave.leg.left ? 0 : 1) + (this.slave.leg.right ? 0 : 1);

		if (missing === 0) {
			return [];
		}
		if (missing === 4) {
			return ["quadruple amputee"];
		}

		const parts = [];
		if (missing === 3) {
			parts.push("triple amputee");
		} else if (missing === 2) {
			parts.push("double amputee");
		} else {
			parts.push("single amputee");
		}
		// armless amputee/legless amputee are Danbooru sub-tags for when an entire pair is gone, stacking with the missing-count tag above
		if (armsGone) {
			parts.push("armless amputee");
		}
		if (legsGone) {
			parts.push("legless amputee");
		}
		return parts;
	}

	/**
	 * @override
	 */
	negative() {
		const armsGone = !this.slave.arm.left && !this.slave.arm.right;
		const legsGone = !this.slave.leg.left && !this.slave.leg.right;
		const missing = (this.slave.arm.left ? 0 : 1) + (this.slave.arm.right ? 0 : 1) +
			(this.slave.leg.left ? 0 : 1) + (this.slave.leg.right ? 0 : 1);

		const parts = [];

		// suppress the actual missing body part; no Danbooru equivalent exists for arms/hands
		// ("legs"/"feet" are real, well-used tags, "arms"/"hands" are not tags at all)
		if (legsGone) {
			parts.push("feet, legs");
		}

		// "double"/"triple amputee" alone don't say *which* limbs are gone, so steer away from the
		// armless/legless reading whenever that pair is still (at least partly) intact
		if (!legsGone) {
			parts.push("legless amputee");
		}
		if (!armsGone) {
			parts.push("armless amputee");
		}

		// the missing-count tags are mutually exclusive; rule out the ones that don't apply
		if (missing !== 1) {
			parts.push("single amputee");
		}
		if (missing !== 2) {
			parts.push("double amputee");
		}
		if (missing !== 3) {
			parts.push("triple amputee");
		}
		if (missing !== 4) {
			parts.push("quadruple amputee");
		}
		if (missing === 0) {
			parts.push("amputee");
		}

		return parts;
	}
};
