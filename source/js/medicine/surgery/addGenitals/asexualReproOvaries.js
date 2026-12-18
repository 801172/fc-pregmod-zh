App.Medicine.Surgery.Reactions.AsexualReproOvaries = class extends App.Medicine.Surgery.SimpleReaction {
	/**
	 * @param {FC.SlaveState} slave
	 * @param {Partial<FC.SlaveState>} diff
	 * @returns {reactionResult}
	 */
	reaction(slave, diff) {
		const reaction = super.reaction(slave, diff);
		const {He, he, his, him, girl} = getPronouns(slave);
		const r = [];

		if (slave.fetish === Fetish.MINDBROKEN) {
			r.push(`${He} leaves the surgery with nothing but a nonspecific ache in ${his} lower abdomen, but lacks the mental faculties to realize that ${he} is now self-impregnating. As with all surgery <span class="health dec">${his} health has been slightly affected.</span>`);
		} else if (slave.devotion > 50) {
			r.push(`${He} leaves the surgery with nothing but a nonspecific ache in ${his} lower abdomen, but ${he} has managed to catch enough slave rumors about what the organ farm can do to suspect that something has critically changed about ${his} reproductive system. ${He} is <span class="trust inc">pleased</span> that you would go out of your way to alter ${his} body, and is more willing than ever to <span class="devotion inc">submit to your plans</span> for ${his} future. As with all surgery <span class="health dec">${his} health has been slightly affected.</span>`);
			reaction.trust += 5;
			reaction.devotion += 5;
		} else if (slave.devotion >= -20) {
			r.push(`${He} leaves the surgery with nothing but a nonspecific ache in ${his} lower abdomen, but ${he} has managed to catch enough slave rumors about what the organ farm can do to shudder at the thought of just what could have possibly been put into ${him}. ${He} is <span class="trust dec">terrified</span> of your apparently untrammeled power over ${his} body, so much so that ${he} is now more willing to <span class="devotion inc">submit to your plans</span> for ${his} future. As with all surgery <span class="health dec">${his} health has been slightly affected.</span>`);
			reaction.trust -= 5;
			reaction.devotion += 5;
		} else {
			r.push(`${He} leaves the surgery with nothing but a nonspecific ache in ${his} lower abdomen, but ${he} has managed to catch enough slave rumors about what the organ farm can do to dread the discovery of what now resides inside ${him}. ${He} is <span class="trust dec">terrified</span> of your apparently untrammeled power over ${his} body, and <span class="devotion dec">furious</span> at ${his} lack of control over ${his} own person. As with all surgery <span class="health dec">${his} health has been slightly affected.</span>`);
			reaction.trust -= 5;
			reaction.devotion -= 5;
		}
		if (isFertile(slave) && slave.preg === 0) {
			r.push(`${He} 还没来得及到达奴隶区，${his} 新的生殖系统就检测到了 ${his} 未受保护的生育能力，并开始内部射精。`);
			if (canWalk(slave)) {
				r.push(`${He} 挣扎着站立，一波波快感从${his}自体受精的子宫深处涌出。`);
			} else {
				r.push(`携带${him}的奴隶努力保持对因高潮而颤抖的${girl}的抓握。`);
			}
			if (tryKnockMeUp(slave, 100, 2, slave)) {
				r.push(`等${he}结束时，${he}已经浑身湿透、气喘吁吁，子宫<span class="pregnant">`);
				if (slave.pregType > 50) {
					r.push(`被灌满了受精卵。`);
				} else if (slave.pregType > 20) {
					r.push(`充满了新的生命。`);
				} else if (slave.pregType > 1) {
					r.push(`容纳着数个新生命。`);
				} else {
					r.push(`被精液与新生命填满。`);
				}
				r.push(`</span>`);
			} else {
				r.push(`等 ${he} 结束时，${he} 已经浑身是汗，气喘吁吁，狼狈不堪。`);
			}
		}

		reaction.longReaction.push(r);
		return reaction;
	}
};

App.Medicine.Surgery.Procedures.OFAsexualReproOvaries = class extends App.Medicine.Surgery.Procedure {
	get name() {
		return "Implant";
	}

	get healthCost() {
		return 20;
	}

	apply(cheat) {
		if (this._slave.preg < -1) {
			this._slave.preg = 0;
			this._slave.contraceptives = rulesDemandContraceptives(this._slave, V.defaultRules) ? 1 : 0;
			if (V.menstruation === 1) {
				this._slave.fertPeak = 1;
			}
		}
		this._slave.eggType = "human";
		this._slave.pregData = _.cloneDeep(App.Data.misc.pregData.human);
		if (this._slave.pubertyXX === 0 && this._slave.physicalAge >= V.fertilityAge) {
			if (V.precociousPuberty === 1) {
				this._slave.pubertyAgeXX = this._slave.physicalAge + 1;
			} else {
				this._slave.pubertyXX = 1;
			}
		}
		this._slave.ovaImplant = OvaryImplantType.ASEXUAL;
		return this._assemble(new App.Medicine.Surgery.Reactions.AsexualReproOvaries());
	}
};
