App.Art.GenAI.MusclesPromptPart = class MusclesPromptPart extends App.Art.GenAI.PromptPart {
	/**
	 * @override
	 */
	positive() {
		if (this.helper.isXLOrPony()) {
			if (this.slave.muscles > 95) {
				return ['巨大的肌肉'];
			} else if (this.slave.muscles > 50) {
				return ['muscles'];
			} else if (this.slave.muscles > 30) {
				return ['toned'];
			}
		}
		if (this.slave.muscles > 95) {
			return [`(非常健壮:1.3)，健美运动员`];
		} else if (this.slave.muscles > 50) {
			return [`(muscular:1.3)`];
		} else if (this.slave.muscles > 30) {
			return [`(muscular:1.2)`];
		} else if (this.slave.muscles > 10) {
			return [`muscular`];
		} else if (this.slave.muscles > -10) {
			return [];
		} else if (this.slave.muscles > -95) {
			return [`soft`];
		} else {
			return [`虚弱，无力`];
		}
	}

	/**
	 * @override
	 */
	negative() {
		if (this.slave.muscles < -5) {
			return [`muscular`];
		}
		return [];
	}
};
