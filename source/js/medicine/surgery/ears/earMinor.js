App.Medicine.Surgery.Reactions.EarMinor = class extends App.Medicine.Surgery.SimpleReaction {
	/**
	 * @param {FC.SlaveState} slave
	 * @param {Partial<FC.SlaveState>} diff
	 * @returns {reactionResult}
	 */
	reaction(slave, diff) {
		const reaction = super.reaction(slave, diff);
		const {He, he, his} = getPronouns(slave);
		const r = [];

		if (slave.fetish === Fetish.MINDBROKEN) {
			r.push(`${He}对${his}被改造的耳朵没什么反应。改造手术很短暂，<span class="health dec">不过是轻微的健康影响。</span>`);
		} else if (slave.devotion > 20) {
			if (canSee(slave)) {
				r.push(`${He} 照着镜子，左右转动 ${his} 头，欣赏着 ${his} 新耳朵，`);
			} else {
				r.push(`${He}看不见，但从${his}耳朵里隐隐的钝痛可以明显看出，它们已经被改造过，`);
			}
			if (hasAnyArms(slave)) {
				r.push(`它们还有点酸痛，但${he}伸出手轻轻触碰它们，`);
			}
			r.push(`${he} turns to you with a smile, tilting ${his} head at various angles to show them off. ${He} seems to think ${his} new ears are <span class="devotion inc">cute.</span> The modification surgery is brief, with <span class="health dec">nothing more than minor health effects.</span>`);
			reaction.devotion += 4;
		} else if (slave.devotion >= -20) {
			if (canSee(slave)) {
				r.push(`${He} 怀疑地打量着 ${his} 的新耳朵。`);
			} else {
				r.push(`${He}看不见，但从${his}耳朵里隐隐的钝痛可以清楚判断，它们已经被改造过了。`);
			}
			if (hasAnyArms(slave)) {
				r.push(`${He}还有点酸痛，但${he}还是抬手轻轻抚摸它们。`);
			}
			r.push(`${He}'s come to terms with the fact that ${he}'s a slave, so ${he} isn't much affected mentally despite the surprise of having ${his} ears reshaped. The modification surgery is brief, with <span class="health dec">nothing more than minor health effects.</span> ${He} is <span class="trust dec">sensibly fearful</span> of your total power over ${his} body.`);
			reaction.trust -= 5;
		} else {
			if (canSee(slave)) {
				r.push(`${He} 轻蔑地瞥着${his}的新耳朵。`);
			} else {
				r.push(`${He}看不见，但从${his}耳朵里隐隐的钝痛可以清楚判断，它们已经被改造过了。`);
			}
			if (hasAnyArms(slave)) {
				r.push(`${He}还有点疼，但${he}伸手轻轻触摸它们，仿佛要确认这不是什么花招。`);
			}
			r.push(`For now, <span class="devotion dec">${he} seems to view ${his} altered ears as a cruel imposition.</span> The modification surgery is brief, with <span class="health dec">nothing more than minor health effects.</span> ${He} is now <span class="trust dec">terribly afraid</span> of your total power over ${his} body.`);
			reaction.trust -= 10;
			reaction.devotion -= 5;
		}
		reaction.longReaction.push(r);
		return reaction;
	}
};

App.Medicine.Surgery.Procedures.EarMinorReshape = class extends App.Medicine.Surgery.Procedure {
	/**
	 * @param {FC.SlaveState} slave
	 * @param {string} shapeName
	 * @param {FC.EarShape} newShape
	 */
	constructor(slave, shapeName, newShape) {
		super(slave);
		this.shapeName = shapeName;
		this.targetShape = newShape;
	}

	get name() {
		return `重塑为 ${this.shapeName} 耳朵`;
	}

	get healthCost() {
		return 10;
	}

	apply(cheat) {
		this._slave.earShape = this.targetShape;
		return this._assemble(new App.Medicine.Surgery.Reactions.EarMinor());
	}
};


App.Medicine.Surgery.Procedures.TopEarsImplantHair = class extends App.Medicine.Surgery.Procedure {
	get name() {
		return "植入仿毛发纤维";
	}

	get healthCost() {
		return 10;
	}

	apply(cheat) {
		this._slave.earTColor = this._slave.hColor;
		return this._assemble(new App.Medicine.Surgery.Reactions.EarMinor());
	}
};

App.Medicine.Surgery.Procedures.TopEarsRemoveHair = class extends App.Medicine.Surgery.Procedure {
	get name() {
		return "Remove fibers";
	}

	get healthCost() {
		return 10;
	}

	apply(cheat) {
		this._slave.earTColor = "hairless";
		return this._assemble(new App.Medicine.Surgery.Reactions.EarMinor());
	}
};

App.Medicine.Surgery.Procedures.OFImplantEars = class extends App.Medicine.Surgery.Procedure {
	get name() {
		return this.originalSlave.earShape === "none" ? "Attach" : "Replace";
	}

	get description() {
		return this.originalSlave.earShape === "none" ? "" : "用正常人类耳朵替换当前的耳朵";
	}

	get healthCost() {
		return this.originalSlave.earShape === "none" ? 15 : 20;
	}

	apply(cheat) {
		this._slave.earShape = "normal";
		if (this.originalSlave.earShape === "none") {
			if (this._slave.hears === -1) {
				this._slave.hears = 0;
			}
		}
		return this._assemble(new App.Medicine.Surgery.Reactions.EarMinor());
	}
};

App.Medicine.Surgery.Procedures.OFImplantTopEars = class extends App.Medicine.Surgery.Procedure {
	get name() {
		return this.originalSlave.earT === "none" ? "Attach" : "Replace";
	}

	get description() {
		return this.originalSlave.earT === "none" ? "" : "用正常耳朵替换当前的顶部耳朵";
	}

	get healthCost() {
		return this.originalSlave.earT === "none" ? 10 : 20;
	}

	apply(cheat) {
		this._slave.earT = "normal";
		this._slave.earTColor = "hairless";
		return this._assemble(new App.Medicine.Surgery.Reactions.EarMinor());
	}
};
