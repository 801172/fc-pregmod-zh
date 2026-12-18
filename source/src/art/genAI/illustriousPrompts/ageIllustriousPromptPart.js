App.Art.GenAI.Ill.AgePromptPart = class AgePromptPart extends App.Art.GenAI.PromptPart {
	/**
	 * @override
	 */
	positive() {
		let ageTags = ``;
		if (this.slave.visualAge < 5) {
			ageTags = "loli, (toddler:1.2)";
		} else if (this.slave.visualAge < 10) {
			ageTags = `loli`;
		} else if (this.slave.visualAge < 18) {
			ageTags = `loli, teen`;
		} else if (this.slave.visualAge < 25) {
			ageTags = ``;
		} else if (this.slave.visualAge < 40) {
			ageTags = ``;
		} else if (this.slave.visualAge < 60) {
			if (this.isFeminine) {
				ageTags = `mature female`;
			} else {
				ageTags = `mature male`;
			}
		} else {
			ageTags = `elderly`;
		}
		let grade = "";
		if (this.slave.visualAge < 18 && V.aiAgeFilter) {
			if (this.slave.visualAge < 5) {
				grade = "preschooler";
			} else if (this.slave.visualAge < 7) {
				grade = "kindergartner";
			} else {
				grade = ordinalSuffixWords(this.slave.visualAge - 6) + " grader";
			}
		}
		return [ageTags];
	}
};
