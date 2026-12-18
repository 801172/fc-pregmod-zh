App.Medicine.Surgery.Reactions.Race = class extends App.Medicine.Surgery.SimpleReaction {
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
				r.push(`${He} 在 ${he} 看到 ${his} 身体的变化时停顿下来，无法理解这些变化。`);
			} else {
				r.push(`${He}无法分辨${his}种族上的变化，而且很可能永远也分辨不出。`);
			}
			r.push(`与所有侵入性手术一样，<span class="health dec">${his}的健康受到了影响。</span>`);
		} else if (slave.devotion > 50) {
			r.push(`${He}`);
			if (canSee(slave)) {
				r.push(`${his}在镜中审视自己的新模样`);
			} else if (canHear(slave)) {
				r.push(`听着对${his}新自我的描述`);
			} else {
				r.push(`感受 ${his} 身体的变化`);
			}
			r.push(`with approval.`);
			if (diff.race === slave.origRace) {
				r.push(`${He}认出${himself}就是${he}，并且`);
			} else {
				r.push(`${He} 还不太认得${himself}，但`);
			}
			r.push(`${he} hopes you'll like ${his} new appearance better and use ${him} more frequently as a result. <span class="devotion inc">${He}'s happy with your changes to ${his} racial appearance.</span> As with all invasive surgery <span class="health dec">${his} health has been affected.</span>`);
			reaction.devotion += 4;
		} else if (slave.devotion >= -20) {
			r.push(`${He}`);
			if (canSee(slave)) {
				r.push(`${his}在镜中审视自己的新模样`);
			} else if (canHear(slave)) {
				r.push(`听着对${his}新自我的描述`);
			} else {
				r.push(`感受 ${his} 身体的变化`);
			}
			r.push(`with hesitation.`);
			if (diff.race === slave.origRace) {
				r.push(`${He}认出${himself}就是${he}，并且`);
			} else {
				r.push(`${He} 还不太认得${himself}，但`);
			}
			r.push(`${he} hopes you'll like ${his} new appearance better and treat ${him} more kindly as a result. As with all invasive surgery <span class="health dec">${his} health has been affected.</span> ${He} is <span class="trust dec">sensibly fearful</span> of your total power over ${his} body.`);
			reaction.trust -= 5;
		} else {
			r.push(`${He}`);
			if (canSee(slave)) {
				r.push(`${his}在镜中审视自己的新模样`);
			} else if (canHear(slave)) {
				r.push(`听着对${his}新自我的描述`);
			} else {
				r.push(`感受 ${his} 身体的变化`);
			}
			r.push(`with revulsion.`);
			if (diff.race === slave.origRace) {
				r.push(`${He}认出${himself}就是${he}过去的样子，${he}很喜欢这一点，并且`);
			} else {
				r.push(`${He}还不太认得${himself}，这让${he}很讨厌，不过`);
			}
			r.push(`${he} hopes you'll like ${his} new appearance better and punish ${him} less cruelly as a result. For now, <span class="devotion dec">${he} seems to view this`);
			if (diff.race !== slave.origRace) {
				r.push(`fake`);
			}
			r.push(`racial appearance as a cruel imposition.</span> As with all invasive surgery <span class="health dec">${his} health has been affected.</span> ${He} is <span class="trust dec">terribly afraid</span> of your total power over ${his} body.`);
			reaction.trust -= 10;
			reaction.devotion -= 5;
		}

		reaction.longReaction.push(r);
		return reaction;
	}
};

App.Medicine.Surgery.Procedures.Race = class extends App.Medicine.Surgery.Procedure {
	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.Race} race
	 */
	constructor(slave, race) {
		super(slave);
		this.race = race;
	}

	get name() {
		return App.Data.misc.filterRaces.get(this.race);
	}

	get healthCost() {
		return 20;
	}

	apply(cheat) {
		this._slave.race = this.race;
		this._slave.skin = randomRaceSkin(this.race);
		this._slave.hColor = randomRaceHair(this.race);
		setEyeColor(this._slave, randomRaceEye(this.race));
		return this._assemble(new App.Medicine.Surgery.Reactions.Race());
	}
};
