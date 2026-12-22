App.Art.GenAI.HealthPromptPart = class HealthPromptPart extends App.Art.GenAI.PromptPart {
	/**
	 * @override
	 */
	positive() {
		if (asSlave(this.slave)?.fuckdoll > 0) {
			return [];
		}
		if (this.slave.health.condition < -90) {
			return [`(非常病重，生病:1.1)`];
		} else if (this.slave.health.condition < -50) {
			return [`生病，病重`];
		} else if (this.slave.health.condition < -10) {
			return [`tired`];
		} else if (this.slave.health.condition < 90) {
			return [];
		} else {
			return [`healthy`];
		}
	}

	/**
	 * @override
	 */
	negative() {
		if (asSlave(this.slave)?.fuckdoll > 0) {
			return [];
		}
		if (this.slave.health.condition > 50) {
			return [`生病，病重`];
		}
		return [];
	}
};
