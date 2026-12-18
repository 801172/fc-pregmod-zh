App.Medicine.Surgery.Reactions.BodyHairRemoval = class extends App.Medicine.Surgery.SimpleReaction {
	get invasive() { return false; }

	/**
	 * @param {FC.SlaveState} slave
	 * @param {Partial<FC.SlaveState>} diff
	 * @returns {reactionResult}
	 */
	reaction(slave, diff) {
		const reaction = super.reaction(slave, diff);
		const {He, he, His, his, him} = getPronouns(slave);
		let r = [];

		r.push(`When ${he}`);
		if (!hasAnyLegs(slave)) {
			r.push(`is carried`);
		} else if (canWalk(slave)) {
			r.push(`walks`);
		} else {
			r.push(`is escorted`);
		}
		r.push(`手术后，${he}感觉到微风拂过${his}的皮肤，并意识到`);
		if (slave.hStyle !== "bald" && slave.eyebrowHStyle !== "bald") {
			r.push(`${his}颈部以下的所有毛发都消失了。`);
		} else {
			r.push(`${he} 现在全身无毛。`);
		}
		if (this._hasEmotion(slave)) {
			reaction.longReaction.push(r);
			r = [];
			if (slave.devotion > 50) {
				r.push(`${He} is <span class="devotion inc">happy</span> with how smooth ${his} body has become and is already <span class="trust inc">wondering</span> what new kinky things you have planned for ${him}.`);
				reaction.trust += 5;
				reaction.devotion += 5;
			} else if (slave.devotion >= -20) {
				r.push(`${His}新近无毛的身体不太困扰${him}，因为这只意味着${he}需要花更少时间去除那些不雅的毛发。`);
				reaction.trust += 5;
			} else {
				r.push(`${He} is <span class="devotion dec">sad</span> and <span class="trust dec">frightened</span> that you would force this on ${him}.`);
				reaction.trust -= 5;
				reaction.devotion -= 5;
			}
		}
		reaction.longReaction.push(r);
		r = [];
		r.push(`由于这是一项无创手术，${his}的健康未受影响。`);

		reaction.longReaction.push(r);
		return reaction;
	}
};

App.Medicine.Surgery.Procedures.BodyHairRemoval = class extends App.Medicine.Surgery.Procedure {
	get name() {
		const {his} = getPronouns(this._slave);
		return `通过手术去除${his}生长体毛的能力`;
	}

	get healthCost() { return 0; }

	apply(cheat) {
		if (this._slave.underArmHStyle !== "hairless") {
			this._slave.underArmHStyle = "bald";
		}
		if (this._slave.pubicHStyle !== "hairless") {
			this._slave.pubicHStyle = "bald";
		}
		return this._assemble(new App.Medicine.Surgery.Reactions.BodyHairRemoval());
	}
};
