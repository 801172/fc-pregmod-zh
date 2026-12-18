App.Medicine.Surgery.Reactions.Mindbreak = class extends App.Medicine.Surgery.SimpleReaction {
	get removeJob() {
		return true;
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {Partial<FC.SlaveState>} diff
	 * @returns {reactionResult}
	 */
	reaction(slave, diff) {
		const reaction = super.reaction(slave, diff);
		const {He, His, his, him} = getPronouns(slave);
		const r = [];

		r.push(`${His} 目光平静而空洞。`);
		if (canSee(slave)) {
			r.push(`${He} looks at`);
		} else if (canHear(slave)) {
			r.push(`你咳嗽了一声，使得 ${him} 转过身来面向`);
		} else {
			r.push(`${He} 对你的触碰没有反应，于是你把 ${his} 的头转向`);
		}
		r.push(`你，但那里什么都没有：没有认出，没有恐惧，没有爱。什么都没有。<span class="mindbreak">${He}会在几小时内忘记这件事。${He}会在几小时内忘记一切。</span>`);

		reaction.shortReaction.push(`${His}的心智已经崩溃，任何标志性特征<span class="mindbreak">都已消失。</span>`);

		reaction.longReaction.push(r);
		return reaction;
	}
};

App.Medicine.Surgery.Procedures.Mindbreak = class extends App.Medicine.Surgery.Procedure {
	get name() {
		return "Chemically lobotomize";
	}

	get description() {
		const {his} = getPronouns(this.originalSlave);
		return `警告：这是永久且不可逆的。它将摧毁${his}的意志以及${his}记住除最简单技能以外任何事物的能力。`;
	}

	get healthCost() {
		return 20;
	}

	apply(cheat) {
		applyMindbroken(this._slave);
		return this._assemble(new App.Medicine.Surgery.Reactions.Mindbreak());
	}
};
