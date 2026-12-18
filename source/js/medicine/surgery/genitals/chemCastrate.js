App.Medicine.Surgery.Reactions.ChemCastrate = class extends App.Medicine.Surgery.SimpleReaction {
	get invasive() {
		return false;
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {Partial<FC.SlaveState>} diff
	 * @returns {reactionResult}
	 */
	reaction(slave, diff) {
		const reaction = super.reaction(slave, diff);
		const {He, he, his} = getPronouns(slave);
		const r = [];

		r.push(`${He}知道${his}的睾丸被动过手脚，但${he}感觉不出有什么异样。由于手术不过是一针注射，${he}得以免受任何痛苦。`);

		reaction.longReaction.push(r);
		return reaction;
	}
};

App.Medicine.Surgery.Procedures.ChemCastrate = class extends App.Medicine.Surgery.Procedure {
	get name() {
		return "Chemically castrate";
	}

	apply(cheat) {
		this._slave.ballType = "sterile";
		return this._assemble(new App.Medicine.Surgery.Reactions.ChemCastrate());
	}
};
