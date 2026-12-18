App.Medicine.Surgery.Reactions.RestoreHairBrow = class extends App.Medicine.Surgery.SimpleReaction {
	intro(slave) {
		return [`随着远程手术漫长的恢复周期结束，${slave.slaveName}开始苏醒。`];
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

		r.push(`${He}从手术中醒来，感到${his}眼睛上方有一种陌生且相当恼人的瘙痒。`);
		if (hasAnyArms(slave)) {
			r.push(`当 ${he} 伸手去挠它时，`);
		} else if (canSee(slave)) {
			r.push(`When ${he} investigates,`);
		} else {
			r.push(`当 ${he} 挣扎着想要把它蹭向什么东西时，`);
		}
		if (slave.fetish === Fetish.MINDBROKEN) {
			r.push(`${he} 没意识到${he}现在有眉毛了。`);
		} else {
			r.push(`${he} <span class="devotion inc">欣喜地</span>发现 ${he} 现在有眉毛了。`);
			reaction.devotion += 2;
		}
		r.push(`与所有手术一样，<span class="health dec">${his}的健康受到了轻微影响。</span>`);

		reaction.longReaction.push(r);
		return reaction;
	}
};

App.Medicine.Surgery.Procedures.OFRestoreHairBrow = class extends App.Medicine.Surgery.Procedure {
	get name() {
		return "Brow";
	}

	get healthCost() {
		return 5;
	}

	apply(cheat) {
		this._slave.eyebrowHStyle = "natural";
		this._slave.eyebrowFullness = "natural";
		this._slave.eyebrowHColor = getGeneticHairColor(this._slave);
		return this._assemble(new App.Medicine.Surgery.Reactions.RestoreHairBrow());
	}
};
