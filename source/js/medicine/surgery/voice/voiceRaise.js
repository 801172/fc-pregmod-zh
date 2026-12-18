App.Medicine.Surgery.Reactions.VoiceRaise = class extends App.Medicine.Surgery.SimpleReaction {
	/**
	 * @param {FC.SlaveState} slave
	 * @param {Partial<FC.SlaveState>} diff
	 * @returns {reactionResult}
	 */
	reaction(slave, diff) {
		const reaction = super.reaction(slave, diff);
		const {He, he, his, him, himself, hers} = getPronouns(slave);
		const r = [];

		if (slave.fetish === Fetish.MINDBROKEN) {
			r.push(`The autosurgery instructed ${him} in no uncertain terms not to speak during recovery, but ${he} fails to recall that. ${He} doesn't notice anything different. As with all surgery <span class="health dec">${his} health has been slightly affected.</span>`);
		} else if (slave.devotion > 50) {
			r.push(`手术前，${he} 被反复警告暂时不要尝试说话，${he} 照做了。当 ${he} 终于开口时，${his} 的声音沙哑而微弱，但逐渐变得有力。说出口的是`);
			if (diff.voice === 3) {
				r.push(`far`);
			}
			r.push(`higher and more girly than it was before, and ${he} laughs at ${himself} as ${he} gets used to it. <span class="devotion inc">${He} has become more submissive,</span> since this helps ${him} to think of ${himself} as a`);
			if (diff.voice === 3) {
				r.push(`bimbo slut.`);
			} else {
				r.push(`real woman.`);
			}
			r.push(`与所有手术一样，<span class="health dec">${his}的健康受到了轻微影响。</span>`);
			reaction.devotion += 4;
		} else if (slave.devotion > 20) {
			r.push(`手术前，${he} 被反复警告暂时不要尝试说话，${he} 照做了。当 ${he} 终于开口时，${his} 的声音沙哑而微弱，但逐渐变得有力。说出口的是`);
			if (diff.voice === 3) {
				r.push(`far`);
			}
			r.push(`higher and more girly than it was before, and ${he} laughs grimly at ${himself} as ${he} gets used to it. ${He} carries on regardless, accepting it as one more thing to learn to accept. As with all surgery <span class="health dec">${his} health has been slightly affected.</span>`);
		} else {
			r.push(`手术前，${he} 被反复警告暂时不要尝试说话，${he} 照做了。当 ${he} 终于开口时，${his} 的声音沙哑而微弱，但逐渐变得有力。说出口的是`);
			if (diff.voice === 3) {
				r.push(`far`);
			}
			r.push(`比以前更高、更有女人味。目前，<span class="devotion dec">${he}觉得这样`);
			if (diff.voice === 3) {
				r.push(`bimbo`);
			} else {
				r.push(`feminine`);
			}
			r.push(`voice is not ${hers}, a cruel mockery.</span> As with all surgery <span class="health dec">${his} health has been slightly affected.</span> ${He} is now <span class="trust dec">terribly afraid</span> of your total power over ${his} body.`);
			reaction.trust -= 10;
			reaction.devotion -= 5;
		}

		reaction.longReaction.push(r);
		return reaction;
	}
};

App.Medicine.Surgery.Procedures.VoiceRaise = class extends App.Medicine.Surgery.Procedure {
	get name() {
		return "进行提高音调的手术";
	}

	get healthCost() {
		return 10;
	}

	apply(cheat) {
		this._slave.voice += 1;
		this._slave.voiceImplant += 1;
		return this._assemble(new App.Medicine.Surgery.Reactions.VoiceRaise());
	}
};
