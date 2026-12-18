App.Medicine.Surgery.Reactions.FatGraft = class extends App.Medicine.Surgery.SimpleReaction {
	/**
	 * @param {number} boobFat
	 * @param {number} buttFat
	 */
	constructor(boobFat, buttFat) {
		super();
		this.boobFat = boobFat;
		this.buttFat = buttFat;
	}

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
			r.push(`${He} notices that ${his} weight is slightly off, almost as if it were someplace else. As with all surgeries, <span class="health dec">${his} health has been affected.</span>`);
		} else if (slave.behavioralFlaw === BehavioralFlaw.ANOREXIC) {
			if (canSee(slave)) {
				r.push(`${He}试探性地打量${his}新的清瘦身形`);
			} else {
				r.push(`${He}试探性地挪动${his}重心`);
			}
			r.push(`并转身朝你微笑，炫耀着它。作为一个厌食的<span class="devotion inc">，${he}认为你把${him}带得更接近真正的理想了。</span>`);
			if (this.boobFat > 0) {
				if (slave.areolae < 2) {
					if (Math.random() > 0.7) {
						r.push(`乳房尺寸的增加 <span class="change positive">拉伸并扩大 ${his}乳晕。</span>`);
						slave.areolae += 1;
					}
				}
				if (slave.devotion > 20 && this._strongKnownFetish(slave, Fetish.BOOBS)) {
					if (hasAnyArms(slave)) {
						r.push(`${He}刚做完手术，${he}就已经在摆弄${his}的新本钱了。`);
					} else {
						r.push(`${He}刚做完手术，${he}就迫不及待地把${his}的新资本往${he}能够到的任何东西上蹭。`);
					}
					r.push(`${He}'s <span class="devotion inc">deliriously happy</span> with your changes to what ${he} thinks of as ${his} primary sexual organs, so much so that ${he} now <span class="trust inc">trusts</span> your plans for ${his} body.`);
					reaction.trust += 4;
					reaction.devotion += 4;
				} else {
					if (hasAnyArms(slave)) {
						r.push(`${He} hefts ${his} new breasts experimentally and turns to you to show them off. ${He}'s still sore, so ${he} doesn't bounce or squeeze, but ${he} turns from side to side to let you see them from all angles.`);
					} else {
						r.push(`${He} bounces a little to feel ${his} new breasts move and turns ${his} torso to you to show them off. ${He}'s still sore, so ${he} doesn't move too much, but ${he} wiggles ${himself} a little to make them bounce for you.`);
					}
					r.push(`${He} 并不怎么喜欢将 ${his} 的脂肪转移到 ${his} 的乳房上，而不是彻底去除，但为了不变成一个气球状的物体，这似乎是个微不足道的代价。`);
				}
			}
			if (this.buttFat > 0) {
				if (slave.devotion > 20 && this._strongKnownFetish(slave, Fetish.BUTTSLUT)) {
					r.push(`${He} gently flexes ${his} sore buttocks with a sigh of pleasure. ${He}'s <span class="devotion inc">deliriously happy</span> to have a bigger butt, since ${he} confidently expects that this will mean more cocks being shoved up ${his} asshole. ${He}'s so pleased that ${he} now <span class="trust inc">trusts</span> your plans for ${his} body.`);
					reaction.trust += 4;
					reaction.devotion += 4;
				} else if (slave.devotion > 50) {
					r.push(`${He} rubs ${his} new butt experimentally and turns to you to show it off. ${He}'s still sore, so ${he} doesn't bounce or squeeze, but ${he} turns from side to side to let you see it from all angles. ${He} isn't too keen on the idea of ${his} fat being moved to ${his} butt instead of removed completely, but ${he} accepts that it isn't hanging from ${his} front any longer.`);
				}
			}
			r.push(`与所有手术一样，<span class="health dec">${his}的健康受到了影响。</span>`);
			reaction.devotion += 4;
		} else if (slave.devotion > 50) {
			if (canSee(slave)) {
				r.push(`${He}试探性地打量${his}新的清瘦身形`);
			} else {
				r.push(`${He}试探性地挪动${his}重心`);
			}
			r.push(`and turns to you with a smile to show it off. ${He}'s still sore, so ${he} doesn't bend or flirt, but ${he} turns around to let you see it from all angles. <span class="devotion inc">${He}'s happy with your changes to ${his} body.</span>`);
			if (this.boobFat > 0) {
				if (slave.areolae < 2) {
					if (Math.random() > 0.7) {
						r.push(`乳房尺寸的增加 <span class="change positive">拉伸并扩大 ${his}乳晕。</span>`);
						slave.areolae += 1;
					}
				}
				if (slave.devotion > 20 && this._strongKnownFetish(slave, Fetish.BOOBS)) {
					if (hasAnyArms(slave)) {
						r.push(`${He}刚做完手术，${he}就已经在摆弄${his}的新本钱了。`);
					} else {
						r.push(`${He}刚做完手术，${he}就迫不及待地把${his}的新资本往${he}能够到的任何东西上蹭。`);
					}
					r.push(`${He}'s <span class="devotion inc">deliriously happy</span> with your changes to what ${he} thinks of as ${his} primary sexual organs, so much so that ${he} now <span class="trust inc">trusts</span> your plans for ${his} body.`);
					reaction.trust += 4;
					reaction.devotion += 4;
				} else if (slave.devotion > 50) {
					if (hasAnyArms(slave)) {
						r.push(`${He} hefts ${his} new breasts experimentally and turns to you with a smile to show them off. ${He}'s still sore, so ${he} doesn't bounce or squeeze, but ${he} turns from side to side to let you see them from all angles.`);
					} else {
						r.push(`${He} bounces a little to feel ${his} new breasts move and turns ${his} torso to you with a smile to show them off. ${He}'s still sore, so ${he} doesn't move too much, but ${he} wiggles ${himself} a little to make them bounce for you.`);
					}
				}
			}
			if (this.buttFat > 0) {
				if (slave.devotion > 20 && this._strongKnownFetish(slave, Fetish.BUTTSLUT)) {
					r.push(`${He} gently flexes ${his} sore buttocks with a sigh of pleasure. ${He}'s <span class="devotion inc">deliriously happy</span> to have a bigger butt, since ${he} confidently expects that this will mean more cocks being shoved up ${his} asshole. ${He}'s so pleased that ${he} now <span class="trust inc">trusts</span> your plans for ${his} body.`);
					reaction.trust += 4;
					reaction.devotion += 4;
				} else if (slave.devotion > 50) {
					r.push(`${He} rubs ${his} new butt experimentally and turns to you with a smile to show it off. ${He}'s still sore, so ${he} doesn't bounce or squeeze, but ${he} turns from side to side to let you see it from all angles.`);
				}
			}
			r.push(`与所有手术一样，<span class="health dec">${his}的健康受到了影响。</span>`);
			reaction.devotion += 4;
		} else if (slave.devotion >= -20) {
			if (this.boobFat > 0) {
				if (slave.areolae < 2) {
					if (Math.random() > 0.7) {
						r.push(`乳房尺寸的增加 <span class="change positive">拉伸并扩大 ${his}乳晕。</span>`);
						slave.areolae += 1;
					}
				}
				if (canSee(slave)) {
					r.push(`${He} 双眼 ${his} 新的胸部`);
				} else {
					r.push(`${He} shifts them`);
				}
				r.push(`skeptically.`);
				if (hasAnyArms(slave)) {
					r.push(`${He}仍很酸痛，所以${he}不去碰它们。`);
				} else {
					r.push(`${He}仍很酸痛，所以${he}让${his}的躯干保持不动。`);
				}
			}
			if (this.buttFat > 0) {
				if (canSee(slave)) {
					r.push(`${He} 盯着${his}的新屁股`);
				} else {
					r.push(`${He}挪动${his}新长出的屁股`);
				}
				r.push(`怀疑地。${He}还在疼，所以${he}不碰它。`);
			}
			r.push(`${He}`);
			if (canSee(slave)) {
				r.push(`眼睛${his}新的纤细身材`);
			} else {
				r.push(`shifts ${his} weight`);
			}
			r.push(`skeptically. ${He}'s still sore, so ${he} doesn't bend or touch ${himself}. ${He}'s come to terms with the fact that ${he}'s a slave, so ${he} expected something like this when ${he} was sent to the surgery. ${He} isn't much affected mentally. As with all surgery <span class="health dec">${his} health has been affected.</span> ${He} is <span class="trust dec">sensibly fearful</span> of your total power over ${his} body.`);
			reaction.trust -= 5;
		} else {
			if (this.boobFat > 0) {
				if (slave.areolae < 2) {
					if (Math.random() > 0.7) {
						r.push(`乳房尺寸的增加 <span class="change positive">拉伸并扩大 ${his}乳晕。</span>`);
						slave.areolae += 1;
					}
				}
				if (canSee(slave)) {
					r.push(`${He} 双眼 ${his} 新的胸部`);
				} else {
					r.push(`${his}胸前新增的重量填满了${him}`);
				}
				r.push(`with resentment.`);
			}
			if (this.buttFat > 0) {
				if (canSee(slave)) {
					r.push(`${He} 盯着${his}的新屁股`);
				} else {
					r.push(`${his}臀部新增的重量填满了${him}`);
				}
				r.push(`with resentment.`);
			}
			if (canSee(slave)) {
				r.push(`${He} 打量着 ${his} 新的纤细身形`);
			} else {
				r.push(`感觉${he}有多轻，令${him}充满`);
			}
			r.push(`带着怨恨。${He} 还在疼，所以 ${he} 不弯腰也不碰 ${himself}，但 ${canSee(slave) ? `${he} glares daggers` : `${his} face contorts with distaste`}. ${He} still thinks of ${himself} as a person, so ${he} isn't used to the idea of being surgically altered to suit your every whim. For now, <span class="devotion dec">${he} seems to view this model figure as a cruel imposition.</span> As with all surgery <span class="health dec">${his} health has been affected.</span> ${He} is <span class="trust dec">terribly afraid</span> of your total power over ${his} body.`);
			reaction.trust -= 15;
			reaction.devotion -= 5;
		}
		if (slave.weight > 190 && slave.bellySag < 10) {
			r.push(`由于从${his}腹部去除了极大量脂肪，术后严重松弛下垂。`);
			slave.bellySag = 10;
		} else if (slave.weight > 130 && slave.bellySag < 5) {
			r.push(`由于从${his}腹部去除了大量脂肪，术后该部位明显下垂。`);
			slave.bellySag = 5;
		}
		slave.weight = 0;

		reaction.longReaction.push(r);
		return reaction;
	}
};

App.Medicine.Surgery.Procedures.FatGraft = class extends App.Medicine.Surgery.Procedure {
	/**
	 * @param {FC.SlaveState} slave
	 * @param {number} boobFat
	 * @param {number} buttFat
	 */
	constructor(slave, boobFat, buttFat) {
		super(slave);
		this.boobFat = boobFat;
		this.buttFat = buttFat;
	}

	get name() {
		return "Finalize fat transfer";
	}

	get _workCost() {
		return super._workCost * 2;
	}

	get healthCost() {
		return 40;
	}

	apply(cheat) {
		this._slave.boobs += this.boobFat * 100;
		this._slave.butt += this.buttFat;
		this._slave.boobs = Math.clamp(this._slave.boobs, 0, 50000);
		this._slave.butt = Math.clamp(this._slave.butt, 0, 20);

		return this._assemble(new App.Medicine.Surgery.Reactions.FatGraft(this.boobFat, this.buttFat));
	}
};
