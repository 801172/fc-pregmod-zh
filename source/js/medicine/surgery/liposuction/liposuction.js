App.Medicine.Surgery.Reactions.Liposuction = class extends App.Medicine.Surgery.SimpleReaction {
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
			r.push(`${He} notices that ${he} is quite lighter than ${he} used to be. As with all surgeries, <span class="health dec">${his} health has been affected.</span>`);
		} else if (slave.behavioralFlaw === BehavioralFlaw.ANOREXIC) {
			if (canSee(slave)) {
				r.push(`${He}试探性地打量${his}新的清瘦身形`);
			} else {
				r.push(`${He}试探性地挪动${his}重心`);
			}
			r.push(`and turns to you with a smile to show it off. As an anorexic <span class="devotion inc">${he} thinks you have brought ${him} closer to the true ideal.</span> As with all surgeries, <span class="health dec">${his} health has been affected.</span>`);
			reaction.devotion += 4;
		} else if (slave.devotion > 50) {
			if (canSee(slave)) {
				r.push(`${He}试探性地打量${his}新的清瘦身形`);
			} else {
				r.push(`${He}试探性地挪动${his}重心`);
			}
			r.push(`and turns to you with a smile to show it off. ${He}'s still sore, so ${he} doesn't bend or flirt, but ${he} turns around to let you see it from all angles. <span class="devotion inc">${He}'s happy with your changes to ${his} body.</span> As with all surgery <span class="health dec">${his} health has been affected.</span>`);
			reaction.devotion += 4;
		} else if (slave.devotion >= -20) {
			r.push(`${He}`);
			if (canSee(slave)) {
				r.push(`眼睛${his}新的纤细身材`);
			} else {
				r.push(`shifts ${his} weight`);
			}
			r.push(`skeptically. ${He}'s still sore, so ${he} doesn't bend or touch ${himself}. ${He}'s come to terms with the fact that ${he}'s a slave, so ${he} expected something like this when ${he} was sent to the surgery. ${He} isn't much affected mentally. As with all surgery <span class="health dec">${his} health has been affected.</span> ${He} is <span class="trust dec">sensibly fearful</span> of your total power over ${his} body.`);
			reaction.trust -= 5;
		} else {
			if (canSee(slave)) {
				r.push(`${He} 打量着 ${his} 新的纤细身形`);
			} else {
				r.push(`感觉${he}有多轻，令${him}充满`);
			}
			r.push(`带着怨恨。${He} 还在疼，所以 ${he} 不弯腰也不碰 ${himself}，但 ${canSee(slave) ? `${he} glares daggers` : `${his} face contorts with distaste`}. ${He} still thinks of ${himself} as a person, so ${he} isn't used to the idea of being surgically altered to suit your every whim. For now, <span class="devotion dec">${he} seems to view this model figure as a cruel imposition.</span> As with all surgery <span class="health dec">${his} health has been affected.</span> ${He} is <span class="trust dec">terribly afraid</span> of your total power over ${his} body.`);
			reaction.trust -= 10;
			reaction.devotion -= 5;
		}
		if (slave.weight > 190 && slave.bellySag < 10) {
			r.push(`由于从${his}腹部去除了极大量脂肪，术后严重松弛下垂。`);
			slave.bellySag = 10;
		} else if (slave.weight > 130 && slave.bellySag < 5) {
			r.push(`由于从${his}腹部去除了大量脂肪，术后该部位明显下垂。`);
			slave.bellySag = 5;
		}

		reaction.longReaction.push(r);
		return reaction;
	}
};

App.Medicine.Surgery.Procedures.Liposuction = class extends App.Medicine.Surgery.Procedure {
	get name() {
		if (this.originalSlave.weight > 190) {
			return "Major liposuction";
		} else if (this.originalSlave.weight > 130) {
			return "Heavy liposuction";
		} else {
			return "Liposuction";
		}
	}

	get healthCost() {
		if (this.originalSlave.weight > 190) {
			return 40;
		} else if (this.originalSlave.weight > 130) {
			return 20;
		} else {
			return 10;
		}
	}

	apply(cheat) {
		this._slave.weight = 0;
		return this._assemble(new App.Medicine.Surgery.Reactions.Liposuction());
	}
};
