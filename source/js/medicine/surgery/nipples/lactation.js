App.Medicine.Surgery.Reactions.Lactation = class extends App.Medicine.Surgery.SimpleReaction {
	/**
	 * @param {FC.SlaveState} slave
	 * @param {Partial<FC.SlaveState>} diff
	 * @returns {reactionResult}
	 */
	reaction(slave, diff) {
		const reaction = super.reaction(slave, diff);
		const {He, he, His, his, him, himself} = getPronouns(slave);
		const r = [];

		if (slave.fetish === Fetish.MINDBROKEN) {
			r.push(`${He} notices almost immediately that ${his} breasts feel fuller, gasping as milk begins to leak from ${his} nipples. As with all surgery <span class="health dec">${his} health has been slightly affected.</span>`);
		} else if (slave.devotion > 50) {
			if (hasAnyArms(slave)) {
				r.push(`${He} 试探性地托起 ${his} 肿胀的乳房，然后带着微笑转向你，向你展示。`);
				if (slave.lactation === 1) {
					r.push(`${His}的乳汁开始流淌，${he}也是如此，但不是微微渗漏，而是源源不断。`);
				} else {
					r.push(`当${he}这样做时，一滴乳汁从乳头滴落，${he}惊讶地发出一声喘息。`);
				}
				r.push(`${He}很震惊，但之后`);
				if (canTaste(slave)) {
					r.push(`tasting`);
				} else {
					r.push(`licking up`);
				}
				r.push(`${his} 实验性地 ${he} 自己的乳汁`);
				if (canSee(slave)) {
					r.push(`looks`);
				} else {
					r.push(`smiles`);
				}
				r.push(`害羞地看向你，又轻柔地从 ${himself} 身上挤出更多乳汁。随之涌出的乳汁丰沛，${he} 开心地咯咯笑。`);
			} else {
				r.push(`当你把 ${him} 从手术室带出来时，乳汁开始从 ${his} 的乳头滴落，而 ${he} 兴奋地咯咯笑起来。`);
			}
			r.push(`<span class="devotion inc">${He}'s happy with your changes to ${his} boobs.</span> As with all surgery <span class="health dec">${his} health has been slightly affected.</span>`);
			reaction.devotion += 4;
		} else if (slave.devotion >= -20) {
			if (hasAnyArms(slave)) {
				if (canSee(slave)) {
					r.push(`${He}用${his}肿胀的乳房怀疑地看着你。`);
				} else {
					r.push(`${He} 对 ${his} 膨胀的乳房感觉表示怀疑。`);
				}
				r.push(`${He}的伤口还在疼，所以${he}没有碰他们。尽管如此，一只乳房还是滴下了一滴牛奶，${he}惊讶地 gasp 了一声。`);
				if (slave.lactation === 1) {
					r.push(`虽然${he}已经泌乳，但从未像现在这样自由地流淌。在……`);
				} else {
					r.push(`${He}很震惊，但之后`);
				}
				r.push(`对${himself} ${he}进行几次实验性的戳和抚摸，似乎让${he}明白自己现在是哺乳奴隶，事情就是这样。`);
			} else {
				r.push(`当你抱着${him}走出手术室时，奶珠开始从${his}渗出。`);
				if (slave.lactation === 1) {
					r.push(`乳头；${he}已经泌乳了，但从未像这样自然地流淌过。`);
				} else {
					r.push(`nipples.`);
				}
				r.push(`${He} 震惊不已，但 ${he} 看起来明白 ${he} 现在是哺乳奴隶了，事情就是这样。`);
			}
			r.push(`${He} isn't much affected mentally. As with all surgery <span class="health dec">${his} health has been slightly affected.</span> ${He} is <span class="trust dec">sensibly fearful</span> of your total power over ${his} body.`);
			reaction.trust -= 5;
		} else {
			if (canSee(slave)) {
				r.push(`${He} 双眼 ${his} 肿胀的乳房`);
			} else {
				r.push(`当${he}感受到${his}胸部的充实感时，${his}的脸庞充满了...`);
			}
			r.push(`带着怨恨。${He} 仍然把 ${himself} 当人看待，所以 ${he} 还不习惯为了迎合你的每一个心血来潮而被手术改造。`);
			if (slave.lactation === 1) {
				r.push(`当乳汁开始在${his}的乳头处形成水珠时，${he}因愤怒和不快而崩溃，随着流量稳步增加超过${he}所习惯的程度，苦涩的泪水不断滴落。`);
			} else {
				r.push(`当 ${he} 最终发现 ${he} 在哺乳时，${he} 气愤又伤心地崩溃，滴着乳汁和苦涩的泪水。`);
			}
			r.push(`For now, <span class="devotion dec">${he} seems to view being a lactation slave as a cruel hardship.</span> As with all surgery <span class="health dec">${his} health has been slightly affected.</span> ${He} is now <span class="trust dec">terribly afraid</span> of your total power over ${his} body.`);
			reaction.trust -= 10;
			reaction.devotion -= 5;
		}

		// Done here to allow for natural lactation into artificial lactation text
		slave.lactation = 2;

		reaction.longReaction.push(r);
		return reaction;
	}
};

App.Medicine.Surgery.Procedures.Lactation = class extends App.Medicine.Surgery.Procedure {
	get name() {
		return "植入缓慢释放的促泌乳药物";
	}

	get description() {
		const {his} = getPronouns(this.originalSlave);
		return `这可能会增加 ${his} 的自然乳房尺寸`;
	}

	get healthCost() {
		return 10;
	}

	get _blockedByFacilityControlledAspect() {
		return FacilityControlledAspect.SURGERY_LACTATION_IMPLANTS;
	}

	apply(cheat) {
		this._slave.lactationDuration = 2;
		this._slave.induceLactation = 0;
		this._slave.boobs -= this._slave.boobsMilk;
		this._slave.boobsMilk = 0;
		this._slave.rules.lactation = "none";
		return this._assemble(new App.Medicine.Surgery.Reactions.Lactation());
	}
};
