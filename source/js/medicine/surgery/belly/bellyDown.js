App.Medicine.Surgery.Reactions.BellyDown = class extends App.Medicine.Surgery.SimpleReaction {
	/**
	 * @param {FC.SlaveState} slave
	 * @param {Partial<FC.SlaveState>} diff
	 * @returns {reactionResult}
	 */
	reaction(slave, diff) {
		const reaction = super.reaction(slave, diff);
		const {He, he, his, him, himself} = getPronouns(slave);
		const r = [];

		if (slave.fetish === Fetish.MINDBROKEN) {
			if (canSee(slave)) {
				r.push(`${He} 赞赏地打量着${his}更轻盈的腹部。`);
			} else {
				r.push(`${He}试图挪动${himself}，却发现${his}的中间不再像以前那么沉重。`);
			}
			if (hasAnyArms(slave)) {
				r.push(`${He}仍很酸痛，所以${he}不去碰它。`);
			} else {
				r.push(`${He}仍很酸痛，所以${he}让${his}的躯干保持不动。`);
			}
			r.push(`${He}不明白为什么现在变小了。就像所有手术一样，<span class="health dec">${his}的健康受到了轻微影响。</span>`);
		} else if (slave.devotion > 50) {
			if (hasAnyArms(slave)) {
				r.push(`${He} hefts ${his} lighter belly experimentally and turns to you with a smile to show off ${his} new, slimmer form. ${He}'s still sore, so ${he} doesn't bounce or stretch, but ${he} turns from side to side to let you see it from all angles.`);
			} else {
				r.push(`${He} bounces a little to feel the change in weight within ${his} middle and turns ${his} torso to you with a smile to show is off. ${He}'s still sore, so ${he} doesn't bounce too much.`);
			}
			r.push(`<span class="devotion inc">${He}'s happy with your changes to ${his} body</span> and <span class="trust inc">trusts</span> that your looking out for ${his} ability to serve you. As with all surgery <span class="health dec">${his} health has been slightly affected.</span>`);
			reaction.devotion += 3;
			reaction.trust += 3;
		} else if (slave.devotion >= -20) {
			if (canSee(slave)) {
				r.push(`${He} 赞赏地打量着${his}更轻盈的腹部。`);
			} else {
				r.push(`${He}试图挪动${himself}，却发现${his}的中间不再像以前那么沉重。`);
			}
			if (hasAnyArms(slave)) {
				r.push(`${He}仍很酸痛，所以${he}不去碰它。`);
			} else {
				r.push(`${He}仍很酸痛，所以${he}让${his}的躯干保持不动。`);
			}
			r.push(`${He}'s come to terms with the fact that ${he}'s a slave, but ${he} expected something other than this when ${he} was sent to the surgery. ${He} isn't much affected mentally. As with all surgery <span class="health dec">${his} health has been slightly affected.</span> ${He} is <span class="trust inc">thankful</span> that you removed some weight off ${his} body.`);
			reaction.trust += 2;
		} else {
			if (canSee(slave)) {
				r.push(`${He} 松了口气，打量着${his}更轻盈的腹部。`);
			} else {
				r.push(`${He}试图挪动${himself}，却发现${his}的中间不再像以前那么沉重。`);
			}
			if (hasAnyArms(slave)) {
				r.push(`${He}还疼，所以${he}没有碰它，但${he}在少了${him}里的那份额外重量后，呼吸顺畅了些。`);
			} else {
				r.push(`${He}'s still sore, so ${he} keeps ${his} torso still, but ${he} breathes easier without the extra weight in ${him}.`);
			}
			r.push(`${He} still thinks of ${himself} as a person, so ${he} isn't used to the idea of being surgically altered to suit your every whim. For now, <span class="devotion inc">${he} seems appreciative of this literal weight lifted from ${him}.</span> As with all surgery <span class="health dec">${his} health has been slightly affected.</span> ${He} is now <span class="trust dec">terribly afraid</span> of your total power over ${his} body.`);
			reaction.devotion += 1;
			reaction.trust -= 10;
		}

		reaction.longReaction.push(r);
		return reaction;
	}
};

App.Medicine.Surgery.Procedures.BellyDown = class extends App.Medicine.Surgery.Procedure {
	get name() {
		return "Drain implant";
	}

	get healthCost() {
		return 5;
	}

	apply(cheat) {
		this._slave.bellyImplant = Math.max(this._slave.bellyImplant - 200, 0);
		SetBellySize(this._slave);
		return this._assemble(new App.Medicine.Surgery.Reactions.BellyDown());
	}
};

App.Medicine.Surgery.Procedures.BellyDownLarge = class extends App.Medicine.Surgery.Procedure {
	get name() {
		return "Greatly drain implant";
	}

	get healthCost() {
		return 5;
	}

	apply(cheat) {
		this._slave.bellyImplant -= 500;
		SetBellySize(this._slave);
		return this._assemble(new App.Medicine.Surgery.Reactions.BellyDown());
	}
};
