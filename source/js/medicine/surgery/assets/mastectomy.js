App.Medicine.Surgery.Reactions.Mastectomy = class extends App.Medicine.Surgery.SimpleReaction {
	/**
	 * @param {FC.SlaveState} slave
	 * @param {Partial<FC.SlaveState>} diff
	 * @returns {reactionResult}
	 */
	reaction(slave, diff) {
		const reaction = super.reaction(slave, diff);
		const {his} = getPronouns(slave);
		const r = [];

		if (slave.boobShape === BreastShape.SAGGY) {
			r.push(`在去除 ${his} 乳房上多余的皮肤和脂肪时，特别注意将 ${his} 乳房 <span class="lime"> 重塑得饱满挺拔。</span>`);
		}
		if (slave.areolae > 2) {
			r.push(`乳房缩小手术也 <span class="orange">略微减小 ${his}巨大的乳晕。</span>`);
		}
		if (slave.nipples === NippleShape.HUGE) {
			r.push(`乳房缩小手术也 <span class="orange">略微减少 ${his} 巨大的乳头。</span>`);
		} else if (slave.nipples === NippleShape.FLAT) {
			r.push(`没有 ${his} 大型植入物强行压平，${his} 乳头已经恢复到 <span class="lime"> 又大又突出的状态。</span>`);
		} else if (slave.nipples === NippleShape.FUCKABLE) {
			r.push(`没有必要的组织来支撑它们不寻常的形状，${his}可玩的乳头已经退化为巨大且突出的<span class="orange">。</span>`);
		}

		if (slave.boobs >= 7000) {
			this._largeMastectomy(slave, r, reaction);
		} else {
			this._normalMastectomy(slave, r, reaction);
		}

		return reaction;
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {string[]} r
	 * @param {reactionResult} reaction
	 * @private
	 */
	_normalMastectomy(slave, r, reaction) {
		const {He, he, His, his, him, himself} = getPronouns(slave);

		if (slave.fetish === Fetish.MINDBROKEN) {
			r.push(`${He} shows little awareness that ${his} breasts are gone. As with all invasive surgery <span class="health dec">${his} health has been affected.</span>`);
		} else if (slave.sexualFlaw === SexualFlaw.BREASTEXP) {
			if (canSee(slave)) {
				r.push(`${He} can hardly believe what ${he} is seeing. ${His} once glorious bust has been all but stripped from ${him}. ${His} face fills with disbelief as ${his} flatness dawns on ${him}.`);
			} else {
				r.push(`${He} immediately notices the lack of an immense weight hanging off ${his} chest. ${His} face fills with disbelief as ${his} flatness dawns on ${him}.`);
			}
			if (hasAnyArms(slave)) {
				r.push(`${His}`);
				if (!hasBothArms(slave)) {
					r.push(`hands immediately dart`);
				} else {
					r.push(`hand immediately darts`);
				}
				r.push(`to grope ${his} tits, but ${he} only ends up grabbing air. ${His} face twitches, ${his} mind unable to comprehend why this has happened to ${him}. ${His}`);
				if (!hasBothArms(slave)) {
					r.push(`手落到${his}身侧`);
				} else {
					r.push(`双手落到${his}两侧`);
				}
				r.push(`当 ${his} 的意志崩溃时。`);
			} else {
				r.push(`${He} tries to squirm, and finds ${he} is no longer pinned by ${his} tits. ${His} face twitches, ${his} mind unable to comprehend why this has happened to ${him}. ${He} sobs once as ${his} will to go on breaks apart.`);
			}
			r.push(`${He} loved ${his} huge breasts, and now that they are gone, ${he} has nothing to live for. <span class="red">Your theft of ${his} obsession has broken ${his} mind.</span> As with all invasive surgery <span class="health dec">${his} health has been affected.</span>`);
			applyMindbroken(slave);
			reaction.shortReaction.push(`${His}的心智<span class="mindbreak">崩溃了。</span>`);
		} else if (this._strongKnownFetish(slave, Fetish.BOOBS) && slave.devotion <= 20) {
			if (canSee(slave)) {
				r.push(`${He} can hardly believe what ${he} is seeing. ${His} once magnificent bust has been all but stripped from ${him}. ${His} face fills with resentment as ${his} flatness dawns on ${him}.`);
			} else {
				r.push(`${He} immediately notices the lack of an immense weight hanging off ${his} chest. ${His} face fills with resentment as ${his} flatness dawns on ${him}.`);
			}
			if (hasAnyArms(slave)) {
				r.push(`${He}仍很酸痛，所以${he}不去碰它们，`);
			} else {
				r.push(`${He}仍很酸痛，所以${he}让${his}的躯干保持不动，`);
			}
			r.push(`but ${canSee(slave) ? `${he} glares daggers` : `${his} face contorts with distaste`}.`);
			r.push(`${He} loved ${his} huge breasts, and they were swiped from off ${his} chest by the person ${he} was just beginning to entrust ${himself} to. <span class="devotion dec">${He} sees this as a betrayal by you.</span> As with all invasive surgery <span class="health dec">${his} health has been affected.</span> ${He} is now <span class="trust dec">terribly afraid</span> that you may chose to steal something else ${he} loves.`);
			reaction.trust -= 40;
			reaction.devotion -= 20;
		} else if (slave.devotion > 50) {
			if (hasAnyArms(slave)) {
				r.push(`${He} hefts ${his} new, tiny breasts experimentally and turns to you with a smile to show off ${his} new, slimmer form. ${He}'s still sore, so ${he} doesn't bounce or squeeze, but ${he} turns from side to side to let you see them from all angles.`);
			} else {
				r.push(`${He} bounces a little to feel ${his} tiny breasts move and turns ${his} torso to you with a smile to show them off. ${He}'s still sore, so ${he} doesn't bounce too much.`);
			}
			r.push(`<span class="devotion inc">${He}'s happy with your changes to ${his} boobs.</span> As with all invasive surgery <span class="health dec">${his} health has been affected.</span>`);
			reaction.devotion += 4;
		} else if (slave.devotion >= -20) {
			if (canSee(slave)) {
				r.push(`${He} 的眼睛 ${his} 新的，极小的乳房怀疑地望着。`);
			} else {
				r.push(`${He} 尝试用 ${his} 大乳房进行实验性地摆动，却发现 ${his} 的胸部几乎没有任何移动。`);
			}
			if (hasAnyArms(slave)) {
				r.push(`${He}仍很酸痛，所以${he}不去碰它们。`);
			} else {
				r.push(`${He}仍很酸痛，所以${he}让${his}的躯干保持不动。`);
			}
			r.push(`${He}'s come to terms with the fact that ${he}'s a slave, but ${he} expected something other than this when ${he} was sent to the surgery. ${He} isn't much affected mentally. As with all invasive surgery <span class="health dec">${his} health has been affected.</span> ${He} is <span class="trust dec">sensibly fearful</span> of your total power over ${his} body.`);
			reaction.trust -= 5;
		} else {
			if (canSee(slave)) {
				r.push(`${He} 带着怨恨看着 ${his} 突然缺少的前乳房。`);
			} else {
				r.push(`${his}胸口突然失去重量，让${him}心生怨恨。`);
			}
			if (hasAnyArms(slave)) {
				r.push(`${He}仍很酸痛，所以${he}不去碰它们，`);
			} else {
				r.push(`${He}仍很酸痛，所以${he}让${his}的躯干保持不动，`);
			}
			r.push(`but ${canSee(slave) ? `${he} glares daggers` : `${his} face contorts with distaste`}.`);
			r.push(`${He} still thinks of ${himself} as a person, so ${he} isn't used to the idea of being surgically altered to suit your every whim. For now, <span class="devotion dec">${he} seems to view this surgical theft as a cruel imposition.</span> As with all invasive surgery <span class="health dec">${his} health has been affected.</span> ${He} is now <span class="trust dec">terribly afraid</span> of your total power over ${his} body.`);
			reaction.trust -= 10;
			reaction.devotion -= 5;
		}
		reaction.longReaction.push(r);
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {string[]} r
	 * @param {reactionResult} reaction
	 * @private
	 */
	_largeMastectomy(slave, r, reaction) {
		const {He, he, His, his, him, himself} = getPronouns(slave);

		if (slave.fetish === Fetish.MINDBROKEN) {
			r.push(`${He} shows little awareness that ${his} breasts are gone, despite such a massive change. As with all invasive surgery <span class="health dec">${his} health has been affected.</span>`);
		} else if (slave.sexualFlaw === SexualFlaw.BREASTEXP) {
			if (canSee(slave)) {
				r.push(`${He} can hardly believe what ${he} is seeing. The immense bust ${he} managed to grow has been all but stripped from ${him}. ${His} face fills with disbelief as ${his} flatness dawns on ${him}.`);
			} else {
				r.push(`${He} immediately notices the lack of an immense weight hanging off ${his} chest. ${His} face fills with disbelief as ${his} flatness dawns on ${him}.`);
			}
			if (hasAnyArms(slave)) {
				r.push(`${His}`);
				if (!hasBothArms(slave)) {
					r.push(`hands immediately dart`);
				} else {
					r.push(`hand immediately darts`);
				}
				r.push(`to grope ${his} tits, but ${he} only ends up grabbing air. ${His} face twitches, ${his} mind unable to comprehend why this has happened to ${him}. ${His}`);
				if (!hasBothArms(slave)) {
					r.push(`手落到${his}身侧`);
				} else {
					r.push(`双手落到${his}两侧`);
				}
				r.push(`当 ${his} 的意志崩溃时。`);
			} else {
				r.push(`${He} tries to squirm, and finds ${he} is no longer pinned by ${his} tits. ${His} face twitches, ${his} mind unable to comprehend why this has happened to ${him}. ${He} sobs once as ${his} will to go on breaks apart.`);
			}
			r.push(`${He} loved ${his} enormous breasts, and now that they are gone, ${he} has nothing to live for. <span class="red">Your theft of ${his} obsession has broken ${his} mind.</span> As with all invasive surgery <span class="health dec">${his} health has been affected.</span>`);
			applyMindbroken(slave);
			reaction.shortReaction.push(`${His}的心智<span class="mindbreak">崩溃了。</span>`);
		} else if (this._strongKnownFetish(slave, Fetish.BOOBS) && slave.devotion <= 20) {
			if (canSee(slave)) {
				r.push(`${He} can hardly believe what ${he} is seeing. ${His} once magnificent, immense bust has been all but stripped from ${him}. ${His} face fills with resentment as ${his} flatness dawns on ${him}.`);
			} else {
				r.push(`${He} immediately notices the lack of an immense weight hanging off ${his} chest. ${His} face fills with resentment as ${his} flatness dawns on ${him}.`);
			}
			if (hasAnyArms(slave)) {
				r.push(`${He}仍很酸痛，所以${he}不去碰它们，`);
			} else {
				r.push(`${He}仍很酸痛，所以${he}让${his}的躯干保持不动，`);
			}
			r.push(`but ${canSee(slave) ? `${he} glares daggers` : `${his} face contorts with distaste`}.`);
			r.push(`${He} loved ${his} enormous breasts, and they were swiped from off ${his} chest by the person ${he} was just beginning to entrust ${himself} to. <span class="devotion dec">${He} sees this as a betrayal by you.</span> As with all invasive surgery <span class="health dec">${his} health has been affected.</span> ${He} is now <span class="trust dec">terribly afraid</span> that you may chose to steal something else ${he} loves.`);
			reaction.trust -= 40;
			reaction.devotion -= 20;
		} else if (slave.devotion > 50) {
			if (hasAnyArms(slave)) {
				r.push(`${He} hefts ${his} new, tiny breasts experimentally and turns to you with a smile to show off ${his} new, slimmer form. ${He}'s still sore, so ${he} doesn't bounce or squeeze, but ${he} turns from side to side to let you see them from all angles.`);
			} else {
				r.push(`${He} bounces a little to feel ${his} tiny breasts move and turns ${his} torso to you with a smile to show them off. ${He}'s still sore, so ${he} doesn't bounce too much.`);
			}
			r.push(`<span class="devotion inc">${He}'s happy with your changes to ${his} boobs</span> and <span class="trust inc">thankful</span> that you'd consider ${his} health, well-being, and ability to fuck. As with all invasive surgery <span class="health dec">${his} health has been affected.</span>`);
			reaction.devotion += 4;
			reaction.trust += 4;
		} else if (slave.devotion >= -20) {
			if (canSee(slave)) {
				r.push(`${He} 用欣赏的目光看着 ${his} 新的、娇小的乳房。`);
			} else {
				r.push(`${He} 尝试用 ${his} 大乳房进行实验性地摆动，却发现 ${his} 的胸部几乎没有任何移动。`);
			}
			if (hasAnyArms(slave)) {
				r.push(`${He}仍很酸痛，所以${he}不去碰它们。`);
			} else {
				r.push(`${He}仍很酸痛，所以${he}让${his}的躯干保持不动。`);
			}
			r.push(`${He}'s come to terms with the fact that ${he}'s a slave, but ${he} expected something other than this when ${he} was sent to the surgery. ${He} isn't much affected mentally. As with all invasive surgery <span class="health dec">${his} health has been affected.</span> ${He} is <span class="trust inc">thankful</span> that you removed the literal weight off ${his} chest.`);
			reaction.trust += 5;
		} else {
			if (canSee(slave)) {
				r.push(`${He} 带着宽慰看着 ${his} 突然缺少的前乳房。`);
			} else {
				r.push(`${his}胸口突然失去重量，让${him}松了一口气。`);
			}
			if (hasAnyArms(slave)) {
				r.push(`${He}仍然疼痛，所以${he}不去碰它们，但没有了挂在${him}上的巨大重量，${he}呼吸起来轻松多了。`);
			} else {
				r.push(`${He}'s still sore, so ${he} keeps ${his} torso still, but ${he} breathes easier without the immense weight hanging from ${him}.`);
			}
			r.push(`${He} still thinks of ${himself} as a person, so ${he} isn't used to the idea of being surgically altered to suit your every whim. For now, <span class="devotion inc">${he} seems appreciative of this literal weight lifted from ${his} chest</span> and <span class="trust inc">is thankful for your consideration of ${his} health.</span> As with all invasive surgery <span class="health dec">${his} health has been affected.</span>`);
			reaction.trust += 10;
			reaction.devotion += 5;
		}

		reaction.longReaction.push(r);
	}
};

App.Medicine.Surgery.Procedures.Mastectomy = class extends App.Medicine.Surgery.Procedure {
	get name() {
		return `Mastectomy`;
	}

	get description() {
		return "Perform Mastectomy";
	}

	get healthCost() { return 30; }

	get changeValue() { return 300 - this._slave.boobs; }

	apply(cheat) {
		if (this._slave.boobShape === BreastShape.SAGGY) {
			this._slave.boobShape = BreastShape.PERKY;
		}
		if (this._slave.areolae > 2) {
			this._slave.areolae -= 1;
		}
		if (this._slave.nipples === NippleShape.HUGE) {
			this._slave.nipples = NippleShape.PUFFY;
		} else if (this._slave.nipples === NippleShape.FLAT) {
			this._slave.nipples = NippleShape.HUGE;
		} else if (this._slave.nipples === NippleShape.FUCKABLE) {
			this._slave.nipples = NippleShape.HUGE;
		}
		this._slave.boobs = 300;

		return this._assemble(new App.Medicine.Surgery.Reactions.Mastectomy());
	}
};
