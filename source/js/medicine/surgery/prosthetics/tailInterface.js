App.Medicine.Surgery.Reactions.TailInterface = class extends App.Medicine.Surgery.SimpleReaction {
	/**
	 * @param {FC.SlaveState} slave
	 * @param {Partial<FC.SlaveState>} diff
	 * @returns {reactionResult}
	 */
	reaction(slave, diff) {
		const reaction = super.reaction(slave, diff);
		const {his} = getPronouns(slave);
		const r = [];

		r.push(`植入尾插座并将其与${his}脊柱连接是一项精细且具侵入性的手术 <span class="health dec">${his}的健康受到了极大影响。</span>`);

		reaction.longReaction.push(r);
		return reaction;
	}
};

App.Medicine.Surgery.Procedures.TailInterface = class extends App.Medicine.Surgery.Procedure {
	get name() {
		return "Implant interface";
	}

	get healthCost() {
		return 10;
	}

	apply(cheat) {
		this._slave.PTail = 1;
		this._slave.tail = "none";
		this._slave.tailColor = "none";
		return this._assemble(new App.Medicine.Surgery.Reactions.TailInterface());
	}
};
