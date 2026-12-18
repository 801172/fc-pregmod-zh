App.Medicine.Surgery.Reactions.TummyTuck = class extends App.Medicine.Surgery.SimpleReaction {
	/**
	 * @param {FC.SlaveState} slave
	 * @param {Partial<FC.SlaveState>} diff
	 * @returns {reactionResult}
	 */
	reaction(slave, diff) {
		const reaction = super.reaction(slave, diff);
		const {He, he, his} = getPronouns(slave);
		const r = [];

		r.push(`${He} 做完手术后离开，${his}下腹部有些酸痛，`);
		if (slave.fetish === Fetish.MINDBROKEN) {
			r.push(`并发现${his}的肚子不再那么松弛了。与所有手术一样，<span class="health dec">${his}的健康受到了轻微影响。</span>`);
		} else {
			r.push(`and is <span class="devotion inc">pleased</span> to find it's no longer saggy. ${He}'s happy that ${he}'ll be able to show off ${his}`);
			if (slave.weight > 95) {
				r.push(`又大又软的肚子${(slave.weight > 130) ? `, for a while at least,` : ``}`);
			} else if (slave.weight > 30) {
				r.push(`soft belly`);
			} else if (slave.muscles > 30) {
				r.push(`muscular belly`);
			} else if (slave.muscles > 5) {
				r.push(`再次紧实、肌肉分明的腹部`);
			} else {
				r.push(`再次紧实平坦的腹部`);
			}
			r.push(`对此毫不介怀。和所有手术一样，<span class="health dec">${his}的健康受到了影响。</span>`);
			reaction.devotion += 2;
		}

		reaction.longReaction.push(r);
		return reaction;
	}
};
App.Medicine.Surgery.Procedures.TummyTuck = class extends App.Medicine.Surgery.Procedure {
	get name() {
		return "Tummy tuck";
	}

	get healthCost() {
		return 20;
	}

	apply(cheat) {
		this._slave.bellySag = 0;
		this._slave.bellySagPreg = 0;
		return this._assemble(new App.Medicine.Surgery.Reactions.TummyTuck());
	}
};
