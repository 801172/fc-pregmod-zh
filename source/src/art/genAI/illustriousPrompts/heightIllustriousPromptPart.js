App.Art.GenAI.Ill.HeightPromptPart = class HeightPromptPart extends App.Art.GenAI.PromptPart {
	/**
	 * @override
	 */
	positive() {
		if (this.slave.height < 150) {
			if (this.slave.boobs >= 800) {
				if (V.aiAgeFilter) {
					return ["shortstack"];
				} else {
					return ["oppai loli"];
				}
			} else {
				if (V.aiAgeFilter) {
					return ["petite"];
				} else {
					return ["petite, loli"];
				}
			}
		} else if (this.slave.height > 180) {
			if (this.isFeminine) {
				return ["tall female"];
			} else {
				return ["tall male"];
			}
		}

		return [];
	}
};
