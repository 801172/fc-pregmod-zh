App.Medicine.Surgery.Reactions.RestoreHairPubes = class extends App.Medicine.Surgery.SimpleReaction {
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
		const pubertyAge = Math.min(slave.pubertyAgeXX, slave.pubertyAgeXY);
		const r = [];

		r.push(`${He}从手术中醒来，感到${his}胯部上方有一种陌生且相当恼人的瘙痒。`);
		if (hasAnyArms(slave)) {
			r.push(`当 ${he} 伸手去挠它时，`);
		} else if (canSee(slave)) {
			r.push(`当${he}照镜子时，`);
		} else {
			r.push(`当 ${he} 挣扎着想要把它蹭向什么东西时，`);
		}
		if (slave.fetish === Fetish.MINDBROKEN) {
			r.push(`${he} 没意识到 ${he} 现在有阴毛了。`);
		} else {
			if (slave.physicalAge < pubertyAge - 2) {
				r.push(`${he} 觉得没什么异常；${his} 的毛发还在生长。`);
			} else if (slave.physicalAge < pubertyAge - 1) {
				r.push(`${he} 惊讶地发现了几根新长出的毛发。`);
			} else if (slave.physicalAge < pubertyAge) {
				r.push(`${he} 惊讶地发现了一小片阴毛。`);
			} else {
				r.push(`${he}震惊地发现一丛浓密的毛发一直延伸到${his}的肚脐；也许该去自动沙龙打理一下${his}新长出的阴毛。`);
			}
		}
		r.push(`与所有手术一样，<span class="health dec">${his}的健康受到了轻微影响。</span>`);

		reaction.longReaction.push(r);
		return reaction;
	}
};

App.Medicine.Surgery.Procedures.OFRestoreHairPubes = class extends App.Medicine.Surgery.Procedure {
	get name() {
		return "Pubic";
	}

	get healthCost() {
		return 5;
	}

	apply(cheat) {
		this._slave.pubicHStyle = "very bushy";
		this._slave.pubicHColor = getGeneticHairColor(this._slave);
		return this._assemble(new App.Medicine.Surgery.Reactions.RestoreHairPubes());
	}
};
