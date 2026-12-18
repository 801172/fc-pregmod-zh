App.Medicine.Surgery.Reactions.AddProstate = class extends App.Medicine.Surgery.SimpleReaction {
	/**
	 * @param {FC.SlaveState} slave
	 * @param {Partial<FC.SlaveState>} diff
	 * @returns {reactionResult}
	 */
	reaction(slave, diff) {
		const reaction = super.reaction(slave, diff);
		const {He, he, His, his, him, himself} = getPronouns(slave);
		const r = [];

		r.push(`It's not immediately apparent to ${him} what kind of surgery ${he} received, since all ${he}'s left with is a terrible nonspecific ache in ${his} lower parts. As with all surgery <span class="health dec">${his} health has been slightly affected.</span>`);
		if (this._hasEmotion(slave)) {
			if (slave.devotion > 50) {
				if (slave.anus === 0) {
					r.push(`由于${he}仍然是处女，${he}无法通过最明显的方式发现${him}身上添加了什么。这个发现被推迟到下一次${he}高潮时：`);
				} else if (canDoAnal(slave) || canDoVaginal(slave)) {
					r.push(`不过，下次${he}被插入时，很明显：`);
				} else if (canPenetrate(slave)) {
					r.push(`下一次${he}使用${his}的阴茎时，很明显：`);
				} else {
					r.push(`不过，下一次 ${he} 达到高潮时，很明显：`);
				}
				r.push(`${he} 对 ${his} 惊人的量感到震惊。`);
				if (slave.dick === 0) {
					r.push(`squirting female`);
				}
				r.push(`因为${his}的新器官当然连接到了${his}的尿道，并在${he}高潮时履行其职责${(slave.balls === 0) ? ` despite ${his} lack of testicles to add actual semen to ${his} copious emissions` : ``}.`);
				if (slave.fetishKnown === 1 && slave.fetish === Fetish.BUTTSLUT) {
					r.push(`${He} was already an anal slut, but ${he} can now experience anal pleasure along an entirely new dimension. ${He}'s <span class="devotion inc">extremely grateful,</span> and <span class="fetish inc">a more eager buttslut than ever.</span>`);
					reaction.devotion += 5;
					slave.fetishStrength = Math.clamp(slave.fetishStrength + 20, 0, 100);
				} else {
					r.push(`作为性奴隶，${he}`);
					if (canHear(slave)) {
						r.push(`当然听说过`);
					} else {
						r.push(`当然熟悉`);
					}
					r.push(`前列腺刺激的快感，`);
					if (slave.genes === GenderGenes.MALE) {
						r.push(`更不用说曾经有过一次${himself}，`);
					}
					r.push(`而${he}的<span class="devotion inc">由衷感激</span>，因为你改变了${him}，让性职责变得更愉快。`);
				}
				reaction.devotion += 5;
			} else if (slave.devotion > 20) {
				r.push(`下一次${he}达到高潮时，${he}会震惊于${his}惊人的体积。`);
				if (slave.dick === 0) {
					r.push(`squirting female`);
				}
				r.push(`因为${his}的新器官当然连接到了${his}的尿道，并在${he}高潮时履行其职责${(slave.balls === 0) ? ` despite ${his} lack of testicles to add actual semen to ${his} copious emissions` : ``}. ${His} main reaction is confusion; this alteration is pretty far outside any of the more conventional surgeries slaves might expect to receive, and ${his} mixed feeling tend to cancel each other out.`);
			} else {
				r.push(`${He} doesn't have to know exactly what you did, though, to be <span class="trust dec">mortified</span> and <span class="devotion dec">infuriated</span> by your messing around inside ${his} body. ${He} hasn't yet learned to accept that you control ${him} completely, down to the arrangement and even presence of ${his} internal organs.`);
				reaction.trust -= 10;
				reaction.devotion -= 10;
			}
		}

		reaction.longReaction.push(r);
		return reaction;
	}
};

App.Medicine.Surgery.Procedures.OFAddProstate = class extends App.Medicine.Surgery.Procedure {
	get name() {
		return "Prostate";
	}

	get healthCost() {
		return 20;
	}

	apply(cheat) {
		this._slave.prostate = 1;
		return this._assemble(new App.Medicine.Surgery.Reactions.AddProstate());
	}
};
