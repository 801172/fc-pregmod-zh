App.Medicine.Surgery.Reactions.BoobsGain = class extends App.Medicine.Surgery.SimpleReaction {
	/**
	 * @param {FC.SlaveState} slave
	 * @param {Partial<FC.SlaveState>} diff
	 * @returns {reactionResult}
	 */
	reaction(slave, diff) {
		const reaction = super.reaction(slave, diff);
		const {He, he, his, him, himself} = getPronouns(slave);
		const heGlaresDaggers = canSee(slave) ? `${he} glares daggers` : `${his}的脸因厌恶而扭曲`;
		const r = [];

		if (diff.areolae > slave.areolae) {
			r.push(`乳房尺寸的增加 <span class="lime">拉伸并扩大 ${his}乳晕。</span>`);
		}
		if (diff.nipples === NippleShape.CUTE && slave.nipples === NippleShape.PUFFY) {
			r.push(`这个乳房手术是侵入性的，当${his}的乳头愈合后，<span class="orange">它们变得稍微正常一些。</span>`);
		} else if (diff.nipples === NippleShape.PUFFY && slave.nipples === NippleShape.HUGE) {
			r.push(`这项乳房手术具有侵入性，当${his}的乳头愈合后，<span class="orange">它们会变得稍微小一些。</span>`);
		} else if (diff.nipples === NippleShape.FLAT && (slave.nipples === NippleShape.CUTE || slave.nipples === NippleShape.TINY)) {
			r.push(`乳房突然增大导致 <span class="orange">stretched ${his} 本就小巧的乳头变得扁平。</span>`);
		}
		if (slave.boobShape !== BreastShape.SPHERICAL) {
			if (diff.boobShape === BreastShape.SPHERICAL) {
				r.push(`由于实际存在的肉体如此之少，${his}的胸部形状现在完全由内部的植入物所决定，<span class="lime">使它们显得滑稽地呈球形。</span>`);
			} else if (diff.boobShape === BreastShape.NORMAL && slave.boobShape !== BreastShape.NORMAL) {
				r.push(`${his}乳房的自然形状因整形手术已被消除，<span class="lime">使 ${his}的胸部变得漂亮而圆润。</span>`);
			}
		}

		if (slave.fetish === Fetish.MINDBROKEN) {
			r.push(`${He} shows little reaction to the new weight on ${his} chest. As with all surgery <span class="health dec">${his} health has been slightly affected.</span>`);
		} else if (slave.devotion > 20 && this._strongKnownFetish(slave, Fetish.BOOBS)) {
			if (hasAnyArms(slave)) {
				r.push(`${He}刚做完手术，${he}就已经在摆弄${his}的新本钱了。`);
			} else {
				r.push(`${He}刚做完手术，${he}就迫不及待地把${his}的新资本往${he}能够到的任何东西上蹭。`);
			}
			r.push(`${He}'s <span class="devotion inc">deliriously happy</span> with your changes to what ${he} thinks of as ${his} primary sexual organs, so much so that ${he} now <span class="trust inc">trusts</span> your plans for ${his} body. As with all surgery <span class="health dec">${his} health has been slightly affected.</span>`);
			reaction.trust += 4;
			reaction.devotion += 4;
		} else if (slave.devotion > 50) {
			if (hasAnyArms(slave)) {
				r.push(`${He} hefts ${his} new breasts experimentally and turns to you with a smile to show them off. ${He}'s still sore, so ${he} doesn't bounce or squeeze, but ${he} turns from side to side to let you see them from all angles.`);
			} else {
				r.push(`${He} bounces a little to feel ${his} new breasts move and turns ${his} torso to you with a smile to show them off. ${He}'s still sore, so ${he} doesn't move too much, but ${he} wiggles ${himself} a little to make them bounce for you.`);
			}
			r.push(`<span class="devotion inc">${He}'s happy with your changes to ${his} boobs.</span> As with all surgery <span class="health dec">${his} health has been slightly affected.</span>`);
			reaction.devotion += 4;
		} else if (slave.devotion >= -20) {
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
			r.push(`${He}'s come to terms with the fact that ${he}'s a slave, so ${he} expected something like this when ${he} was sent to the surgery. ${He} isn't much affected mentally. As with all surgery <span class="health dec">${his} health has been slightly affected.</span> ${He} is <span class="trust dec">sensibly fearful</span> of your total power over ${his} body.`);
			reaction.trust -= 5;
		} else {
			if (canSee(slave)) {
				r.push(`${He} 双眼 ${his} 新的胸部`);
			} else {
				r.push(`${his}胸前新增的重量填满了${him}`);
			}
			r.push(`with resentment.`);
			if (hasAnyArms(slave)) {
				r.push(`${He}还有些酸痛，所以${he}不去碰它们，但${heGlaresDaggers}。`);
			} else {
				r.push(`${He}还有些酸痛，所以${he}让${his}躯干保持不动，但${heGlaresDaggers}。`);
			}
			r.push(`${He} still thinks of ${himself} as a person, so ${he} isn't used to the idea of being surgically altered to suit your every whim. For now, <span class="devotion dec">${he} seems to view these fake breasts as a cruel imposition.</span> As with all surgery <span class="health dec">${his} health has been slightly affected.</span> ${He} is now <span class="trust dec">terribly afraid</span> of your total power over ${his} body.`);
			reaction.trust -= 10;
			reaction.devotion -= 5;
		}

		reaction.longReaction.push(r);
		return reaction;
	}
};

App.Medicine.Surgery.Reactions.BoobsLoss = class extends App.Medicine.Surgery.SimpleReaction {
	/**
	 * @param {FC.SlaveState} slave
	 * @param {Partial<FC.SlaveState>} diff
	 * @returns {reactionResult}
	 */
	reaction(slave, diff) {
		const reaction = super.reaction(slave, diff);
		const {He, he, his, him, himself} = getPronouns(slave);
		const r = [];

		if (diff.areolae < slave.areolae) {
			r.push(`乳房缩小手术也 <span class="orange">略微减小 ${his}巨大的乳晕。</span>`);
		}
		if (slave.nipples === NippleShape.HUGE) {
			r.push(`乳房缩小手术也 <span class="orange">略微减少 ${his} 巨大的乳头。</span>`);
		} else if (slave.nipples === NippleShape.FUCKABLE && diff.boobs < 500) {
			r.push(`没有必要的组织来支撑它们不寻常的形状，${his}可玩的乳头已经退化为巨大且突出的<span class="orange">。</span>`);
		} else if (slave.nipples === NippleShape.FLAT) {
			r.push(`没有 ${his} 大型植入物强行压平，${his} 乳头已经恢复到 <span class="lime"> 又大又突出的状态。</span>`);
		}
		if (slave.boobShape === BreastShape.SPHERICAL) {
			r.push(`随着移除了${his}的承重植入物，<span class="orange">${his}的乳房变得塌陷下垂。</span>`);
		}

		if (slave.fetish === Fetish.MINDBROKEN) {
			r.push(`${He} shows little awareness that ${his} breasts are smaller. As with all surgery <span class="health dec">${his} health has been slightly affected.</span>`);
		} else if (slave.devotion > 50) {
			if (hasAnyArms(slave)) {
				r.push(`${He} hefts ${his} new, sleeker breasts experimentally and turns to you with a smile to show off ${his} new, slimmer form. ${He}'s still sore, so ${he} doesn't bounce or squeeze, but ${he} turns from side to side to let you see them from all angles.`);
			} else {
				r.push(`${He} bounces a little to feel ${his} smaller breasts move and turns ${his} torso to you with a smile to show them off. ${He}'s still sore, so ${he} doesn't bounce too much.`);
			}
			r.push(`<span class="devotion inc">${He}'s happy with your changes to ${his} boobs.</span> As with all surgery <span class="health dec">${his} health has been slightly affected.</span>`);
			reaction.devotion += 4;
		} else if (slave.devotion >= -20) {
			if (canSee(slave)) {
				r.push(`${He} 的眼睛 ${his} 新的，较小的乳房怀疑地望着。`);
			} else {
				r.push(`${He} 尝试摆动 ${his} 巨大的胸部，结果发现它们的弹跳性明显减弱。`);
			}
			if (hasAnyArms(slave)) {
				r.push(`${He}仍很酸痛，所以${he}不去碰它们。`);
			} else {
				r.push(`${He}仍很酸痛，所以${he}让${his}的躯干保持不动。`);
			}
			r.push(`${He}'s come to terms with the fact that ${he}'s a slave, but ${he} expected something other than this when ${he} was sent to the surgery. ${He} isn't much affected mentally. As with all surgery <span class="health dec">${his} health has been slightly affected.</span> ${He} is <span class="trust dec">sensibly fearful</span> of your total power over ${his} body.`);
			reaction.trust -= 5;
		} else {
			if (canSee(slave)) {
				r.push(`${He} 带着怨恨看着 ${his} 突然缺少的 ${his} 前乳房。`);
			} else {
				r.push(`${his}胸口突然失去重量，让${him}心生怨恨。`);
			}
			if (hasAnyArms(slave)) {
				r.push(`${He}仍很酸痛，所以${he}不去碰它们，`);
			} else {
				r.push(`${He}仍很酸痛，所以${he}让${his}的躯干保持不动，`);
			}
			r.push(`but ${canSee(slave) ? `${he} glares daggers` : `${his} face contorts with distaste`}.`);
			r.push(`${He} still thinks of ${himself} as a person, so ${he} isn't used to the idea of being surgically altered to suit your every whim. For now, <span class="devotion dec">${he} seems to view this surgical theft as a cruel imposition.</span> As with all surgery <span class="health dec">${his} health has been slightly affected.</span> ${He} is now <span class="trust dec">terribly afraid</span> of your total power over ${his} body.`);
			reaction.trust -= 10;
			reaction.devotion -= 5;
		}

		reaction.longReaction.push(r);
		return reaction;
	}
};

/**
 * @type {FC.Medicine.AssetSizingProcedureSet}
 */
App.Medicine.Surgery.Procedures.boobImplantsProcedure = function() {
	/**
	 * @param {FC.SlaveState} slave
	 */
	const applyBoobsGain = (slave) => {
		if (slave.areolae < 2 && Math.random() > 0.7) {
			slave.areolae += 1;
		}
		if (slave.nipples === NippleShape.PUFFY) {
			if (Math.random() > 0.7) {
				slave.nipples = NippleShape.CUTE;
			}
		} else if (slave.nipples === NippleShape.HUGE) {
			if (Math.random() > 0.9) {
				slave.nipples = NippleShape.PUFFY;
			}
		} else if ((slave.nipples === NippleShape.CUTE || slave.nipples === NippleShape.TINY) && (slave.boobsImplant / slave.boobs >= 0.75)) {
			slave.nipples = NippleShape.FLAT;
		}
		if (slave.boobShape !== BreastShape.SPHERICAL) {
			if (slave.boobsImplant / slave.boobs >= 0.90) {
				slave.boobShape = BreastShape.SPHERICAL;
			} else if (slave.boobShape !== BreastShape.NORMAL && Math.random() > 0.5) {
				slave.boobShape = BreastShape.NORMAL;
			}
		}
		if (!["fillable", "advanced fillable", "hyper fillable"].includes(slave.boobsImplantType) && ["all", "TnA", "mombod", "boobsImplant"].includes(slave.cervixImplantTarget)) {
			slave.cervixImplantTarget = "none";
		}
	};

	/**
	 * @param {FC.SlaveState} slave
	 */
	const applyBoobsLoss = (slave) => {
		if (slave.areolae > 2) {
			slave.areolae -= 1;
		}
		if (slave.nipples === NippleShape.HUGE) {
			slave.nipples = NippleShape.PUFFY;
		} else if (slave.nipples === NippleShape.FUCKABLE && slave.boobs < 500) {
			slave.nipples = NippleShape.HUGE;
		} else if (slave.nipples === NippleShape.FLAT) {
			slave.nipples = NippleShape.HUGE;
		}
		if (slave.boobShape === BreastShape.SPHERICAL) {
			slave.boobShape = BreastShape.SAGGY;
		}
		if (!["fillable", "advanced fillable", "hyper fillable"].includes(slave.boobsImplantType) && ["all", "TnA", "mombod", "boobsImplant"].includes(slave.cervixImplantTarget)) {
			slave.cervixImplantTarget = "none";
		}
	};

	/**
	 * @template {FC.Medicine.SizingImplantProcedureConstructor} T
	 * @param {T} Procedure
	 * @param {ConstructorParameters<T>} args
	 */
	function makeBoobProcedure(Procedure, args) {
		return new (class extends Procedure {
			_doTargetGain() {
				applyBoobsGain(this._slave);
				return new App.Medicine.Surgery.Reactions.BoobsGain();
			}

			_doTargetLoss() {
				applyBoobsLoss(this._slave);
				return new App.Medicine.Surgery.Reactions.BoobsLoss();
			}

			/**
			 * @param {number} volume
			 * @returns {string}
			 */
			_volumeStr(volume) {
				return V.showBoobCCs ? App.Utils.expandHTML(`${volume}&thinsp;cm³`) : '';
			}

			/**
			 * @param {number} volume
			 * @returns {string}
			 */
			_fleshExcessStr(volume) {
				const percentsStr = `${Math.round(100.0 * volume / App.Medicine.fleshSize(this.originalSlave, "boobs"))}&thinsp;%`;

				return V.showBoobCCs
					? App.Utils.expandHTML(`${volume}&thinsp;cm³ (${percentsStr})`)
					: App.Utils.expandHTML(percentsStr);
			}
		})(...args);
	}

	class Reduce extends App.Medicine.Surgery.Procedure {
		/**
		 * @param {FC.SlaveState} slave
		 * @param {string} procedureName
		 * @param {number} amount
		 */
		constructor(slave, procedureName, amount) {
			super(slave);
			this._procedureName = capFirstChar(procedureName);
			this._amount = amount;
		}

		get name() {
			return `${this._procedureName} boobs`;
		}

		get description() {
			const {his} = getPronouns(this._slave);
			return `${this._procedureName} ${his} 胸`;
		}

		get healthCost() { return 5; }

		get changeValue() { return -this._amount; }

		apply(cheat) {
			this._slave.boobs -= this._amount;

			applyBoobsLoss(this._slave);

			return this._assemble(new App.Medicine.Surgery.Reactions.BoobsLoss());
		}
	}

	return {
		install: (slave, type, size, fleshExcess) =>
			makeBoobProcedure(App.Medicine.Surgery.Procedures.InstallSizingImplantProcedure, [slave, "boobs", type, size, fleshExcess]),
		replace: (slave, type, size, fleshExcess) =>
			makeBoobProcedure(App.Medicine.Surgery.Procedures.ReplaceSizingImplantProcedure, [slave, "boobs", type, size, fleshExcess]),
		remove: (slave) =>
			makeBoobProcedure(App.Medicine.Surgery.Procedures.RemoveSizingImplantProcedure, [slave, "boobs"]),

		fill: (slave, amount) =>
			makeBoobProcedure(App.Medicine.Surgery.Procedures.FillSizingImplantProcedure, [slave, "boobs", amount]),
		drain: (slave, amount) =>
			makeBoobProcedure(App.Medicine.Surgery.Procedures.DrainSizingImplantProcedure, [slave, "boobs", amount]),

		reduce: (slave, name, amount) => new Reduce(slave, name, amount)
	};
}();
