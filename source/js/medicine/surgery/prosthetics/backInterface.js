App.Medicine.Surgery.Reactions.BackInterface = class extends App.Medicine.Surgery.SimpleReaction {
	/**
	 * @param {FC.SlaveState} slave
	 * @param {Partial<FC.SlaveState>} diff
	 * @returns {reactionResult}
	 */
	reaction(slave, diff) {
		const reaction = super.reaction(slave, diff);
		const {his} = getPronouns(slave);
		const r = [];

		r.push(`植入背部插座并将其与${his}脊柱对接是一项精细且具侵入性的手术 <span class="health dec">${his}的健康受到了极大影响。</span>`);

		reaction.longReaction.push(r);
		return reaction;
	}
};

App.Medicine.Surgery.Procedures.BackInterface = class extends App.Medicine.Surgery.Procedure {
	get name() {
		return "Implant back interface";
	}

	get healthCost() {
		return 20;
	}

	apply(cheat) {
		this._slave.PBack = 1;
		this._slave.appendages = "none";
		this._slave.appendagesColor = "none";
		return this._assemble(new App.Medicine.Surgery.Reactions.BackInterface());
	}
};
