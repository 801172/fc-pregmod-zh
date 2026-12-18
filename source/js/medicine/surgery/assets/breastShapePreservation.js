App.Medicine.Surgery.Reactions.BreastShapePreservation = class extends App.Medicine.Surgery.SimpleReaction {
	/**
	 * @param {FC.SlaveState} slave
	 * @param {Partial<FC.SlaveState>} diff
	 * @returns {reactionResult}
	 */
	reaction(slave, diff) {
		const reaction = super.reaction(slave, diff);
		const {He, he, his} = getPronouns(slave);
		const r = [];

		r.push(`${He} notices almost immediately the immense soreness in ${his} breasts. ${He} can't find anything off about them, but ${he} knows you did something to them. As with all surgery <span class="health dec">${his} health has been slightly affected.</span>`);

		reaction.longReaction.push(r);
		return reaction;
	}
};

App.Medicine.Surgery.Reactions.BreastShapePreservationFailure = class extends App.Medicine.Surgery.SimpleReaction {
	intro(slave) {
		return [];
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {Partial<FC.SlaveState>} diff
	 * @returns {reactionResult}
	 */
	reaction(slave, diff) {
		const reaction = super.reaction(slave, diff);
		const {He, he, His, his, him, himself} = getPronouns(slave);
		const r = [];
		const heGlaresDaggers = (canSee(slave)) ? `${he} glares daggers` : `${his}的脸因厌恶而扭曲`;

		function areolaeAndNipples() {
			if (slave.areolae > 2) {
				r.push(`紧急乳房切除术也<span class="change negative">略微缩小了${his}巨大的乳晕。</span>`);
			}
			if (slave.nipples === NippleShape.HUGE) {
				r.push(`紧急乳房切除术也 <span class="change negative">略微减少 ${his}巨大的乳头。</span>`);
			} else if (slave.nipples === NippleShape.FUCKABLE) {
				r.push(`由于缺乏支持其不寻常形状所需的组织，${his} 可以被插入的乳头已经退化为 <span class="change negative"> 巨大且突出的形状。</span>`);
			} else if (slave.nipples === NippleShape.FLAT) {
				r.push(`没有 ${his} 那些巨大的植入物迫使它们变平， ${his} 的乳头已经退化回 <span class="change positive"> 巨大且突出的状态。</span>`);
			}
		}

		function movement() {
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
		}

		reaction.shortReaction.push(`网状植入物<span class="health dec">出了差错，导致乳房切除术！</span>`);

		r.push(`${slave.slaveName}的网片植入<span class="health dec">出了问题，导致乳房切除术！</span>`);
		if (slave.boobs >= 7000) {
			areolaeAndNipples();
			if (slave.fetish === Fetish.MINDBROKEN) {
				r.push(`与所有侵入性手术一样，<span class="health dec">${his}的健康受到了影响。</span>`);
			} else if (slave.sexualFlaw === SexualFlaw.BREASTEXP) {
				if (canSee(slave)) {
					r.push(`${He} can hardly believe what ${he} is seeing. The immense bust ${he} managed to grow has been all but stripped from ${him}. ${His} face fills with disbelief as ${his} flatness dawns on ${him}.`);
				} else {
					r.push(`${He} immediately notices the lack of an immense weight hanging off ${his} chest. ${His} face fills with disbelief as ${his} flatness dawns on ${him}.`);
				}
				movement();
				r.push(`${He} loved ${his} enormous breasts, and now that they are gone, ${he} has nothing to live for. <span class="mindbreak">Your apparent theft of ${his} obsession has broken ${his} mind.</span> As with all invasive surgery <span class="health dec">${his} health has been affected.</span>`);
				applyMindbroken(slave);
				reaction.shortReaction.push(`它击垮了${his}的心智。`);
			} else if (this._strongKnownFetish(slave, Fetish.BOOBS) && slave.devotion <= 20) {
				if (canSee(slave)) {
					r.push(`${He} can hardly believe what ${he} is seeing. ${His} once magnificent, immense bust has been all but stripped from ${him}. ${His} face fills with resentment as ${his} flatness dawns on ${him}.`);
				} else {
					r.push(`${He} immediately notices the lack of an immense weight hanging off ${his} chest. ${His} face fills with resentment as ${his} flatness dawns on ${him}.`);
				}
				if (hasAnyArms(slave)) {
					r.push(`${He}还有些酸痛，所以${he}不去碰它们，但${heGlaresDaggers}。`);
				} else {
					r.push(`${He}还有些酸痛，所以${he}让${his}躯干保持不动，但${heGlaresDaggers}。`);
				}
				r.push(`${He} loved ${his} enormous breasts, and they were apparently swiped from off ${his} chest by the person ${he} was just beginning to entrust ${himself} to. <span class="devotion dec">${He} sees this as a betrayal by you.</span> As with all invasive surgery <span class="health dec">${his} health has been affected.</span> ${He} is now <span class="trust dec">terribly afraid</span> that you may chose to steal something else ${he} loves, even though it was your intent to preserve them.`);
				reaction.trust -= 40;
				reaction.devotion -= 20;
			} else if (slave.devotion > 50) {
				if (hasAnyArms(slave)) {
					r.push(`${He} hefts ${his} new, tiny breasts experimentally and turns to you with a smile to show off ${his} new, slimmer form, completely unaware this wasn't your intent. ${He}'s still sore, so ${he} doesn't bounce or squeeze, but ${he} turns from side to side to let you see them from all angles.`);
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
				r.push(`${He}'s come to terms with the fact that ${he}'s a slave, but both you and ${him} expected something other than this when ${he} was sent to the surgery. ${He} isn't much affected mentally. As with all invasive surgery <span class="health dec">${his} health has been affected.</span> ${He} is <span class="trust inc">thankful</span> that you removed the literal weight off ${his} chest.`);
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
				r.push(`${He} still thinks of ${himself} as a person, so ${he} isn't used to the idea of being surgically altered to suit your every supposed whim. For now, <span class="devotion inc">${he} seems appreciative of this literal weight lifted from ${his} chest</span> and <span class="trust inc">is thankful for your consideration of ${his} health,</span> though it may be short lived. As with all invasive surgery <span class="health dec">${his} health has been affected.</span>`);
				reaction.trust += 10;
				reaction.devotion += 5;
			}
		} else {
			areolaeAndNipples();
			if (slave.fetish === Fetish.MINDBROKEN) {
				r.push(`与所有侵入性手术一样，<span class="health dec">${his}的健康受到了影响。</span>`);
			} else if (slave.sexualFlaw === SexualFlaw.BREASTEXP) {
				if (canSee(slave)) {
					r.push(`${He} can hardly believe what ${he} is seeing. ${His} once glorious bust has been all but stripped from ${him}. ${His} face fills with disbelief as ${his} flatness dawns on ${him}.`);
				} else {
					r.push(`${He} immediately notices the lack of an immense weight hanging off ${his} chest. ${His} face fills with disbelief as ${his} flatness dawns on ${him}.`);
				}
				movement();
				r.push(`${He} loved ${his} huge breasts, and now that they are gone, ${he} has nothing to live for. <span class="mindbreak">Your theft of ${his} obsession has broken ${his} mind.</span> As with all invasive surgery <span class="health dec">${his} health has been affected.</span>`);
				applyMindbroken(slave);
				reaction.shortReaction.push(`它击垮了${his}的心智。`);
			} else if (this._strongKnownFetish(slave, Fetish.BOOBS) && slave.devotion <= 20) {
				if (canSee(slave)) {
					r.push(`${He} can hardly believe what ${he} is seeing. ${His} once magnificent bust has been all but stripped from ${him}. ${His} face fills with resentment as ${his} flatness dawns on ${him}.`);
				} else {
					r.push(`${He} immediately notices the lack of an immense weight hanging off ${his} chest. ${His} face fills with resentment as ${his} flatness dawns on ${him}.`);
				}
				if (hasAnyArms(slave)) {
					r.push(`${He}还有些酸痛，所以${he}不去碰它们，但${heGlaresDaggers}。`);
				} else {
					r.push(`${He}还有些酸痛，所以${he}让${his}躯干保持不动，但${heGlaresDaggers}。`);
				}
				r.push(`${He} loved ${his} huge breasts, and they were apparently swiped from off ${his} chest by the person ${he} was just beginning to entrust ${himself} to. <span class="devotion dec">${He} sees this as a betrayal by you.</span> As with all invasive surgery <span class="health dec">${his} health has been affected.</span> ${He} is now <span class="trust dec">terribly afraid</span> that you may chose to steal something else ${he} loves, even though it was your intent to preserve them.`);
				reaction.trust -= 40;
				reaction.devotion -= 20;
			} else if (slave.devotion > 50) {
				if (hasAnyArms(slave)) {
					r.push(`${He} hefts ${his} new, tiny breasts experimentally and turns to you with a smile to show off ${his} new, slimmer form, completely unaware this wasn't your intent. ${He}'s still sore, so ${he} doesn't bounce or squeeze, but ${he} turns from side to side to let you see them from all angles.`);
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
				r.push(`${He}'s come to terms with the fact that ${he}'s a slave, but both your and ${him} expected something other than this when ${he} was sent to the surgery. ${He} isn't much affected mentally. As with all invasive surgery <span class="health dec">${his} health has been affected.</span> ${He} is <span class="trust dec">sensibly fearful</span> of your total power over ${his} body.`);
				reaction.trust -= 5;
			} else {
				if (canSee(slave)) {
					r.push(`${He} 带着怨恨看着 ${his} 突然缺少的前乳房。`);
				} else {
					r.push(`${his}胸口突然失去重量，让${him}心生怨恨。`);
				}
				if (hasAnyArms(slave)) {
					r.push(`${He}还有些酸痛，所以${he}不去碰它们，但${heGlaresDaggers}。`);
				} else {
					r.push(`${He}还有些酸痛，所以${he}让${his}躯干保持不动，但${heGlaresDaggers}。`);
				}
				r.push(`${He} still thinks of ${himself} as a person, so ${he} isn't used to the idea of being surgically altered to suit your every whim. For now, <span class="devotion dec">${he} seems to view this apparent surgical theft as a cruel imposition.</span> As with all invasive surgery <span class="health dec">${his} health has been affected.</span> ${He} is now <span class="trust dec">terribly afraid</span> of your total power over ${his} body.`);
				reaction.trust -= 10;
				reaction.devotion -= 5;
			}
		}
		reaction.longReaction.push(r);

		return reaction;
	}

	outro(slave, previousReaction) {
		return this._createReactionResult();
	}
};


App.Medicine.Surgery.Procedures.BreastShapePreservation = class extends App.Medicine.Surgery.Procedure {
	get name() {
		return "植入支撑网以保持其形状";
	}

	get _workCost() {
		return this.originalSlave.boobs / 100;
	}

	get healthCost() {
		return 10;
	}

	apply(cheat) {
		// if health - boobs/1000 < random(-100, -70)
		if (this._slave.health.condition - this._slave.boobs / 1000 < (Math.random() * 30 - 100)) {
			// failure
			this._slave.breastMesh = 0;
			// additional unexpected damage
			surgeryDamage(this._slave, 30);
			cashX(V.surgeryCost, "slaveSurgery", this._slave);
			// breasts are gone
			this._slave.boobs = 300;
			if (this._slave.areolae > 2) {
				this._slave.areolae -= 1;
			}
			if (this._slave.nipples === NippleShape.HUGE) {
				this._slave.nipples = NippleShape.PUFFY;
			} else if (this._slave.nipples === NippleShape.FUCKABLE) {
				this._slave.nipples = NippleShape.HUGE;
			} else if (this._slave.nipples === NippleShape.FLAT) {
				this._slave.nipples = NippleShape.HUGE;
			}
			return this._assemble(new App.Medicine.Surgery.Reactions.BreastShapePreservationFailure());
		} else {
			// success
			this._slave.breastMesh = 1;
			return this._assemble(new App.Medicine.Surgery.Reactions.BreastShapePreservation());
		}
	}
};
