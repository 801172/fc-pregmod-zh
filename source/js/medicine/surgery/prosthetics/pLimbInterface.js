App.Medicine.Surgery.Reactions.PLimbInterface1 = class extends App.Medicine.Surgery.SimpleReaction {
	/**
	 * @param {FC.SlaveState} slave
	 * @param {Partial<FC.SlaveState>} diff
	 * @returns {reactionResult}
	 */
	reaction(slave, diff) {
		const reaction = super.reaction(slave, diff);
		const {He, he, his, him, hers} = getPronouns(slave);
		const r = [];

		r.push(`当 ${he} 被推出手术室时，${he}`);
		if (canSee(slave)) {
			r.push(`伸长${his}的脖子，以便更好地看清港口`);
		} else {
			r.push(`扭动${his}的残肢，试图感受那些接口`);
		}
		r.push(`安装在 ${his} 残肢上。恢复过程将 <span class="health dec"> 显著，</span>，因为手术植入肢体本身的锚点以及安装神经冲动探测器属于大手术。`);
		if (this._hasEmotion(slave)) {
			if (slave.devotion > 20) {
				r.push(`Nevertheless, ${he}'s <span class="devotion inc">overwhelmed with gratitude,</span> and thanks you profusely the first chance ${he} gets. ${He} follows the acclimation program diligently, doing ${his} best to learn how to be a good slave despite, or sometimes even because of, ${his} disability. ${He} <span class="trust inc">places more trust in you,</span> too, since you obviously have ${his} best interests at heart.`);
				reaction.devotion += 5;
				reaction.trust += 5;
			} else if (slave.devotion >= -20) {
				r.push(`${He}'s <span class="devotion inc">overwhelmed with gratitude,</span> in part because ${he} didn't think you'd do something like this for ${him}. ${He} thanks you profusely the first chance ${he} gets, and follows the acclimation program diligently, trying to deserve the expense you went to. ${He} <span class="trust inc">places more trust in you,</span> too, since you seem to have a plan for ${him}.`);
				reaction.devotion += 5;
				reaction.trust += 5;
			} else {
				r.push(`Despite ${his} hatred of you, ${he} can't help but <span class="trust inc">trust you a bit more,</span> since you clearly have a plan that involves putting a good deal of value into ${him}. Your goals might not be ${hers}, but at least ${he} has an indication that you're not toying with ${him}.`);
				reaction.trust += 5;
			}
		}

		reaction.longReaction.push(r);
		return reaction;
	}
};

App.Medicine.Surgery.Reactions.PLimbInterface2 = class extends App.Medicine.Surgery.SimpleReaction {
	/**
	 * @param {FC.SlaveState} slave
	 * @param {Partial<FC.SlaveState>} diff
	 * @returns {reactionResult}
	 */
	reaction(slave, diff) {
		const reaction = super.reaction(slave, diff);
		const {He, he, His, his, him, hers} = getPronouns(slave);
		const r = [];

		r.push(`当 ${he} 被推出手术室时，${he}`);
		if (canSee(slave)) {
			r.push(`伸长${his}的脖子，以便更好地看清港口`);
		} else {
			r.push(`扭动${his}的残肢，试图感受那些接口`);
		}
		r.push(`安装在${his}残肢中。随着软件开始配置，${His}残肢微微抽动。恢复将会<span class="health dec">相当显著，</span>因为手术植入肢体本身的锚点和安装神经桥属于大手术。`);
		if (this._hasEmotion(slave)) {
			if (slave.devotion > 20) {
				r.push(`Nevertheless, ${he}'s <span class="devotion inc">overwhelmed with gratitude,</span> and thanks you profusely the first chance ${he} gets. ${He} follows the acclimation program diligently, doing ${his} best to learn how to be a good slave despite, or sometimes even because of, ${his} disability. ${He} <span class="trust inc">places more trust in you,</span> too, since you obviously have ${his} best interests at heart.`);
				reaction.devotion += 5;
				reaction.trust += 5;
			} else if (slave.devotion >= -20) {
				r.push(`${He}'s <span class="devotion inc">overwhelmed with gratitude,</span> in part because ${he} didn't think you'd do something like this for ${him}. ${He} thanks you profusely the first chance ${he} gets, and follows the acclimation program diligently, trying to deserve the expense you went to. ${He} <span class="trust inc">places more trust in you,</span> too, since you seem to have a plan for ${him}.`);
				reaction.devotion += 5;
				reaction.trust += 5;
			} else {
				r.push(`Despite ${his} hatred of you, ${he} can't help but <span class="trust inc">trust you a bit more,</span> since you clearly have a plan that involves putting a good deal of value into ${him}. Your goals might not be ${hers}, but at least ${he} has an indication that you're not toying with ${him}.`);
				reaction.trust += 5;
			}
		}

		reaction.longReaction.push(r);
		return reaction;
	}
};

App.Medicine.Surgery.Reactions.PLimbInterface3 = class extends App.Medicine.Surgery.SimpleReaction {
	/**
	 * @param {FC.SlaveState} slave
	 * @param {Partial<FC.SlaveState>} diff
	 * @returns {reactionResult}
	 */
	reaction(slave, diff) {
		const reaction = super.reaction(slave, diff);
		const {He, he, His, his, him, hers, himself} = getPronouns(slave);
		const r = [];

		r.push(`当 ${he} 被推出手术室时，${he}`);
		if (canSee(slave)) {
			r.push(`伸长${his}的脖子，以便更好地看清港口`);
		} else {
			r.push(`扭动${his}的残肢，试图感受那些接口`);
		}
		r.push(`installed in ${his} stumps. ${His} stumps twitch slightly as the software begins configuring. Since ${he} already had anchors installed in previous surgery this procedure was less invasive and thus <span class="health dec">${his} health has been only slightly affected.</span>`);
		if (slave.fetish !== Fetish.MINDBROKEN && slave.fuckdoll === 0) {
			if (slave.devotion > 20) {
				r.push(`${He} is <span class="devotion inc">overjoyed</span> when ${he} finds out this upgrade will allow ${him} to <i>feel</i> with ${his} limbs again and thanks you profusely the first chance ${he} gets. ${He} <span class="trust inc">places more trust in you,</span> too, since you obviously have ${his} best interests at heart.`);
			} else if (slave.devotion >= -20) {
				r.push(`${He}'s <span class="devotion inc">overwhelmed with joy and gratitude,</span> when ${he} finds out this upgrade will allow ${him} to <i>feel</i> with ${his} limbs again, in part because ${he} didn't think you'd do something like this for ${him}. ${He} thanks you profusely the first chance ${he} gets and is determined to prove ${himself} worthy of the expense you went to for ${him}. ${He} <span class="trust inc">places more trust in you,</span> too, since you seem to have a plan for ${him}.`);
			} else {
				r.push(`Despite ${his} hatred of you, ${he} can't help but feel some <span class="trust inc">trust</span> and <span class="devotion inc">gratitude,</span> towards you, since you clearly have a plan that involves putting a good deal of value into ${him}. Your goals might not be ${hers}, but at least ${he} has an indication that you're not toying with ${him}.`);
			}
			reaction.devotion += 5;
			reaction.trust += 5;
		}

		reaction.longReaction.push(r);
		return reaction;
	}
};

App.Medicine.Surgery.Reactions.PLimbInterface4 = class extends App.Medicine.Surgery.SimpleReaction {
	/**
	 * @param {FC.SlaveState} slave
	 * @param {Partial<FC.SlaveState>} diff
	 * @returns {reactionResult}
	 */
	reaction(slave, diff) {
		const reaction = super.reaction(slave, diff);
		const {He, he, His, his, him} = getPronouns(slave);
		const r = [];

		r.push(`当 ${he} 被推出手术室时，${he}`);
		if (canSee(slave)) {
			r.push(`伸长${his}的脖子，以便更好地看清港口`);
		} else {
			r.push(`扭动${his}的残肢，试图感受那些接口`);
		}
		r.push(`installed in ${his} stumps. ${His} stumps twitch slightly as the software begins configuring. Since ${he} already had anchors installed in previous surgery this procedure was less invasive and thus <span class="health dec">${his} health has been only slightly affected.</span>`);
		if (slave.fetish !== Fetish.MINDBROKEN && slave.fuckdoll === 0) {
			if (slave.devotion > 20) {
				r.push(`${He} <span class="devotion inc">信任</span>你到足以不因你解释什么样的假肢能适配${his}的新接口而退缩。心想也许当宠物也没那么糟。`);
			} else if (slave.devotion >= -20) {
				r.push(`${He}'s <span class="devotion inc">apprehensive</span> when ${he} finds out this interface will make ${him} quadrupedal like a animal.`);
				reaction.devotion -= 5;
				reaction.trust -= 5;
			} else {
				r.push(`当${he}发现这个新接口会迫使她像动物一样行走时，那一闪而过的对你的感激迅速变成了憎恨。如今${he}知道你打算把${him}变成宠物，${His}对你的印象变得更差了。`);
				reaction.devotion -= 25;
				reaction.trust -= 25;
			}
		}

		reaction.longReaction.push(r);
		return reaction;
	}
};

App.Medicine.Surgery.Reactions.PLimbInterface5 = class extends App.Medicine.Surgery.SimpleReaction {
	/**
	 * @param {FC.SlaveState} slave
	 * @param {Partial<FC.SlaveState>} diff
	 * @returns {reactionResult}
	 */
	reaction(slave, diff) {
		const reaction = super.reaction(slave, diff);
		const {He, he, his, him} = getPronouns(slave);
		const r = [];

		r.push(`当 ${he} 被推出手术室时，${he}`);
		if (canSee(slave)) {
			r.push(`伸长${his}的脖子，以便更好地看清港口`);
		} else {
			r.push(`扭动${his}的残肢，试图感受那些接口`);
		}
		r.push(`安装在 ${his} 残肢上。恢复过程将 <span class="health dec"> 显著，</span>，因为手术植入肢体本身的锚点以及安装神经冲动探测器属于大手术。`);
		if (this._hasEmotion(slave)) {
			if (slave.devotion > 20) {
				r.push(`Even after learning what kind of prosthetics will fit ${him}, ${he}'s still <span class="devotion inc">filled with gratitude,</span> and thanks you the first chance ${he} gets. ${He} follows the acclimation program diligently, doing ${his} best to learn how to be a good pet for you. ${He} <span class="trust inc">places more trust in you,</span> too, since you gave ${him} the ability to move on ${his} own again.`);
				reaction.devotion += 5;
				reaction.trust += 5;
			} else if (slave.devotion >= -20) {
				r.push(`After learning what kind of prosthetics are awaiting ${him}, ${he}'s still relatively grateful to you, because ${he} didn't think ${he}'d ever move on ${his} own again. ${He} thanks you sincerely, and follows the acclimation program diligently, looking forward to being able to move on ${his} own again. ${He} <span class="trust inc">places more trust in you,</span> since you don't seem to have bad things planned for ${him}.`);
				reaction.trust += 5;
			} else {
				r.push(`The slight joy of being able to have limbs again is greatly dampened when ${he} learns what kind of limbs are awaiting ${him}, ${he}'s only comforted by the thought of being able to walk on ${his} own again. The already bad impression of you worsens, now that ${he} has feels like you're toying with ${him}.`);
				reaction.devotion -= 5;
				reaction.trust -= 5;
			}
		}

		reaction.longReaction.push(r);
		return reaction;
	}
};

App.Medicine.Surgery.Procedures.BasicPLimbInterface = class extends App.Medicine.Surgery.Procedure {
	get name() {
		return "安装基础义肢接口";
	}

	get healthCost() {
		return 20;
	}

	apply(cheat) {
		this._slave.PLimb = 1;
		return this._assemble(new App.Medicine.Surgery.Reactions.PLimbInterface1());
	}
};

App.Medicine.Surgery.Procedures.AdvancedPLimbInterface = class extends App.Medicine.Surgery.Procedure {
	get name() {
		if (this.originalSlave.PLimb === 0) {
			return "安装高级义肢接口";
		} else if (this.originalSlave.PLimb === 1) {
			return "升级为高级义肢接口";
		} else {
			return "降级为高级义体接口";
		}
	}

	disabledReasons(facilityControlledAspects) {
		const r = super.disabledReasons(facilityControlledAspects);
		const {He} = getPronouns(this.originalSlave);
		if (this.originalSlave.PLimb === 3 && hasAnyProstheticLimbs(this.originalSlave)) {
			r.push(`${He}的四肢还连着。降级前请移除所有四肢。`);
		}
		return r;
	}

	get healthCost() {
		return this.originalSlave.PLimb === 0 ? 20 : 10;
	}

	apply(cheat) {
		this._slave.PLimb = 2;

		if (this.originalSlave.PLimb === 0) {
			return this._assemble(new App.Medicine.Surgery.Reactions.PLimbInterface2());
		} else {
			return this._assemble(new App.Medicine.Surgery.Reactions.PLimbInterface3());
		}
	}
};

App.Medicine.Surgery.Procedures.QuadrupedalPLimbInterface = class extends App.Medicine.Surgery.Procedure {
	get name() {
		if (this.originalSlave.PLimb === 0) {
			return "安装四足义肢接口";
		} else {
			return "升级为四足义肢接口";
		}
	}

	disabledReasons(facilityControlledAspects) {
		const r = super.disabledReasons(facilityControlledAspects);
		const {He} = getPronouns(this.originalSlave);
		if ((this.originalSlave.PLimb === 1 || this.originalSlave.PLimb === 2) && hasAnyProstheticLimbs(this.originalSlave)) {
			r.push(`${He} 还连着肢体。升级前请移除所有肢体。`);
		}
		return r;
	}

	get healthCost() {
		return this.originalSlave.PLimb === 0 ? 20 : 10;
	}

	apply(cheat) {
		this._slave.PLimb = 3;
		if (this.originalSlave.PLimb === 0) {
			return this._assemble(new App.Medicine.Surgery.Reactions.PLimbInterface5());
		} else {
			return this._assemble(new App.Medicine.Surgery.Reactions.PLimbInterface4());
		}
	}
};
