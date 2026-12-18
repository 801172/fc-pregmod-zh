App.Medicine.Surgery.Reactions.NewEars = class extends App.Medicine.Surgery.SimpleReaction {
	/**
	 * @param {FC.SlaveState} slave
	 * @param {Partial<FC.SlaveState>} diff
	 * @returns {reactionResult}
	 */
	reaction(slave, diff) {
		const reaction = super.reaction(slave, diff);
		const {he, his} = getPronouns(slave);
		const r = [];

		r.push(`The implant surgery is <span class="health dec">invasive</span> and ${he} spends some time in the autosurgery recovering. As soon as the bandages around ${his} ears are removed, ${he}`);
		if (slave.fetish === Fetish.MINDBROKEN) {
			r.push(`回到${his}日常活动中，依旧毫不知情。`);
		} else {
			r.push(`起初以为什么都没变，但很快发现${his}的听力不再有科技增强。`);
		}

		reaction.longReaction.push(r);
		return reaction;
	}
};

App.Medicine.Surgery.Procedures.OFNewEars = class extends App.Medicine.Surgery.Procedure {
	get name() {
		return "Replace";
	}

	get description() {
		return "在植入有机耳蜗前移除人工耳蜗";
	}

	get healthCost() {
		return 20;
	}

	apply(cheat) {
		this._slave.hears = 0;
		this._slave.earImplant = 0;
		return this._assemble(new App.Medicine.Surgery.Reactions.NewEars());
	}
};
