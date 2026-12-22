App.Art.GenAI.AgePromptPart = class AgePromptPart extends App.Art.GenAI.PromptPart {
	/**
	 * @override
	 */
	positive() {
		let ageTags = ``;
		if (this.slave.visualAge < 10) {
			ageTags = `child`;
		} else if (this.slave.visualAge < 13) {
			ageTags = `pre-teen`;
		} else if (this.slave.visualAge < 18) {
			ageTags = `青少年`;
		} else if (this.slave.visualAge < 25) {
			ageTags = `年轻成年人，大学年龄`;
		} else if (this.slave.visualAge < 40) {
			ageTags = `adult`;
		} else if (this.slave.visualAge < 60) {
			ageTags = `中年`;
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

		let parts = [ageTags];
		if (this.censored) {
			parts.push(grade);
		} else {
			parts.push(`${this.slave.visualAge} 岁`);
		}
		return parts;
	}

	/**
	 * @override
	 */
	negative() {
		if (this.slave.visualAge < 20) {
			let parts = [];
			if (this.censored) {
				parts.push("school", "class", "20 year old");
			}
			parts.push("elderly", "adult", "30 year old", "40 year old");
			return parts;
		} else if (this.slave.visualAge < 30) {
			/* empty */
		} else if (this.slave.visualAge < 40) {
			return [`儿童、青少年`];
		} else {
			return [`儿童、青少年、大学生`];
		}
		return [];
	}
};
