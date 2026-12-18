App.Medicine.Surgery.Reactions.AddScrotum = class extends App.Medicine.Surgery.SimpleReaction {
	/**
	 * @param {FC.SlaveState} slave
	 * @param {Partial<FC.SlaveState>} diff
	 * @returns {reactionResult}
	 */
	reaction(slave, diff) {
		const reaction = super.reaction(slave, diff);
		const {He, he, his, him, himself} = getPronouns(slave);
		const r = [];

		r.push(`${He}小心翼翼地离开手术室，知道${he}的${his}生殖器刚做过手术。一有机会就`);
		if (canSee(slave)) {
			r.push(`在镜子里看 ${his} 的裆部，`);
		} else {
			r.push(`feel ${his} crotch,`);
		}
		r.push(`${he}'s`);
		if (slave.fetish === Fetish.MINDBROKEN) {
			r.push(`困惑地发现那里多了个摇晃的东西。`);
		} else if (slave.devotion > 50) {
			r.push(`overjoyed to find that ${he} has a ballsack. ${He} very obviously starts to think about how it will affect ${his} various functions as a sex slave. First, ${he} flexes ${his} Kegel muscles,`);
			if (canSee(slave)) {
				r.push(`watching raptly as`);
			} else {
				r.push(`咯咯笑着，${he} 感到`);
			}
			r.push(`${his} testicles move within the new pouch of soft skin beneath ${his} cock. Then ${he} starts to bounce and hump a little, this way and that, experimenting with how they move as ${he} performs fucking motions. ${He}'s <span class="trust inc">looking forward</span> to having fun with this latest alteration of ${his} body, and is more willing than ever to <span class="devotion inc">submit to your plans</span> for ${his} future.`);
			reaction.trust += 5;
			reaction.devotion += 5;
		} else if (slave.devotion >= -20) {
			r.push(`震惊地发现 ${he} 有阴囊。${He} 收缩 ${his} 的凯格尔肌肉，主要是因为想不出更好的办法，`);
			if (canSee(slave)) {
				r.push(`watching raptly as`);
			} else {
				r.push(`thinking deeply as`);
			}
			r.push(`${his} 的睾丸在 ${his} 阴茎下方新形成的柔软皮肤袋中移动。`);
			if (canSee(slave)) {
				r.push(`凝视着这一幕`);
			} else {
				r.push(`目不转睛地盯着那动作`);
			}
			r.push(`with obviously mixed feelings, ${he} struggles for a while before bursting into girlish tears from the sheer ambivalence. ${He}'s <span class="trust dec">frightened of your ability to modify ${him},</span> and is more willing than ever to <span class="devotion inc">submit to your plans</span> for ${his} future.`);
			reaction.trust -= 5;
			reaction.devotion += 5;
		} else {
			r.push(`震惊而惊骇地发现${he}长着阴囊。${He}`);
			if (canSee(slave)) {
				r.push(`凝视着新出现的${his}`);
			} else {
				r.push(`feels ${his} new`);
			}
			r.push(`balls in horror; it's obvious ${he} thought they were out of sight, and out of mind. ${He} checks ${himself} over carefully, and then bursts into tears, seemingly feeling that even if ${he} has a ballsack, ${his} cock is still a slave's bitchclit, and ${his} asshole is still a slut's asspussy. ${He}'s <span class="trust dec">frightened of your ability to modify ${him},</span> and <span class="devotion dec">resentful</span> of how you use it.`);
			reaction.trust -= 5;
			reaction.devotion -= 5;
		}
		r.push(`与所有手术一样，<span class="health dec">${his}的健康受到了轻微影响。</span>`);

		reaction.longReaction.push(r);
		return reaction;
	}
};


App.Medicine.Surgery.Procedures.OFAddScrotum = class extends App.Medicine.Surgery.Procedure {
	get name() {
		return "Graft on";
	}

	get healthCost() {
		return 10;
	}

	apply(cheat) {
		this._slave.scrotum = this._slave.balls;
		return this._assemble(new App.Medicine.Surgery.Reactions.AddScrotum());
	}
};
