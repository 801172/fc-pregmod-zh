App.Medicine.Surgery.Reactions.VaginaRemoval = class extends App.Medicine.Surgery.SimpleReaction {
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
			r.push(`令人惊讶的是，当${he}离开时，它已经意识到${his}的生殖器被完全重塑了。至于原因，已经遗失在${him}中了。`);
		} else if (slave.dick === 0) {
			r.push(`当然，${he}在离开时已经意识到，${him}非常珍视的某样东西被夺走了。`);
			if (slave.devotion > 50 && slave.sexualFlaw === SexualFlaw.SELFHATING) {
				r.push(`Strong emotions play out on ${his} face as ${he} experiences a watershed in ${his} life of sexual slavery, perhaps the most radical one ${he}'ll ever experience. ${He} loves you with all ${his} being, and truly hates ${himself}. ${He} finds ${himself} in an emotional place where ${he}'s willing to accept having ${his} womanhood torn out. ${He} knows ${he}'s a worthless piece of trash, and realizes that if you feel like removing the parts of ${his} body that can feel sexual pleasure, that's your prerogative. In moments, ${he}'s confirmed in <span class="devotion inc">total, final, fanatical submission to your will.</span> It's almost frightening.`);
				reaction.devotion += 50;
			} else if (slave.devotion > 20 && slave.fetishKnown === 1 && slave.fetishStrength > 95 && slave.fetish === Fetish.BUTTSLUT) {
				r.push(`${He}'s such a complete buttslut, though, that ${he} finds ${he} doesn't really care. ${He} never really paid much attention to ${his} front hole; it got wet when ${he} got buttfucked, but that was mostly useful to provide a little lube for phalli that fucked it before switching to ${his} ass. If anything, ${he}'s <span class="trust inc">reassured</span> by the implication that ${his} asshole is all that matters about ${him}, and of course is forced even further into <span class="devotion inc">submission to your will.</span>`);
				reaction.devotion += 8;
				reaction.trust += 8;
			} else if (slave.devotion > 20 && slave.fetishKnown === 1 && slave.fetishStrength > 95 && slave.fetish === Fetish.CUMSLUT) {
				r.push(`${He}'s such an oral slut, though, that ${he} finds ${he} doesn't really care. ${He} viewed ${his} pussy as a nice place for stimulation while ${he} licked, blew, and sucked; if ${he} has to learn to get off from throat stimulation ${he} will. As far as ${he}'s concerned, you've simply confirmed that ${his} most important hole is the one in ${his} face. If anything, ${he}'s <span class="trust inc">reassured</span> by the implication that ${his} real pussy has always been the one in the middle of ${his} face, and of course, ${he}'s forced even further into <span class="devotion inc">submission to your will.</span>`);
				reaction.devotion += 8;
				reaction.trust += 8;
			} else if (slave.devotion > 20 && slave.fetishKnown === 1 && slave.fetishStrength > 95 && slave.fetish === Fetish.SUBMISSIVE) {
				r.push(`${He}'s such a total submissive, though, that ${he} accepts even this. Having ${his} womanhood torn out, greatly curtailing ${his} physical ability to enjoy sex, is perhaps the final step in sexual slavery, and ${he}'s a little awed by it. If anything, ${he}'s <span class="trust inc">reassured</span> by the implicit promise that ${his} body exists for the degrading sexual gratification of others, and of course, ${he}'s forced even further into <span class="devotion inc">submission to your will.</span>`);
				reaction.devotion += 8;
				reaction.trust += 8;
			} else if (slave.devotion > 95) {
				r.push(`Doubt, fear, and even nausea play across ${his} face, but ${he}'s so worshipful of you that ${he} masters them all, accepting that this is your will. There's surprisingly little mental effect on ${him}. The horror of having ${his} womanhood torn out is so strong that it breaks through to ${him}, and the only way ${he} can find to deal with it is to think about it as little as possible. ${He} falls back on worshipful duty.`);
			} else if (slave.devotion > 50) {
				r.push(`${He}'s devoted to you, but doubt and fear play across ${his} face as ${he} comes to terms with what's happened. ${He} does not see how having ${his} womanhood torn out will improve ${his} sexual slavery. ${He} does not rage or scream, but ${he} does cry, <span class="devotion dec">sadly wondering</span> whether ${he}'s valuable to you at all, or if ${he}'s just a surgical plaything to be degraded. ${He}'s <span class="trust dec">very frightened</span> that you'll cut up more of ${him}.`);
				reaction.trust -= 10;
				reaction.devotion -= 10;
			} else if (slave.devotion > 20) {
				r.push(`${He}'s properly broken to slavery, but this is much too far. Having ${his} womanhood torn out cuts straight through ${his} conditioning, and tears roll down ${his} face as the horrible permanence of what's happened to ${him} really sinks in. <span class="devotion dec">Open anger</span> begins to become apparent through ${his} tears; ${he} thought that ${his} obedience merited better than this, and ${he}'s <span class="trust dec">extremely terrified</span> to find that despite being a decent slave, ${he} remains a surgical playground.`);
				reaction.trust -= 20;
				reaction.devotion -= 20;
			} else {
				r.push(`${He}'s horrified almost beyond the ability of ${his} mind to comprehend. ${His} face takes on a blank look as ${he} goes into shock. There's no screaming and no tears, not yet; it will take ${him} time to process what's happened to ${him}. Without a doubt, ${he}'ll be absolutely filled by <span class="devotion dec">rage</span> and <span class="trust dec">terror.</span>`);
				reaction.trust -= 40;
				reaction.devotion -= 40;
			}
		} else {
			r.push(`当然，当 ${he} 退出时已经意识到 ${his} 的生殖器已经被彻底简化了。作为 ${he} 的奴隶，你早就知道这一天可能会到来，`);
			if (slave.devotion > 50) {
				r.push(`而${his}的脸上带着希望、幸福、满足的奇异混合，以及一丝最细微的摧垮灵魂的悲伤，当${he}`);
				if (canSee(slave)) {
					r.push(`views`);
				} else {
					r.push(`feels`);
				}
				r.push(`the cock that is all that remains of ${his} once-unique hermaphroditic genitalia. <span class="devotion inc">${He} has become more submissive due to your radical reshaping of ${his} body.</span> Since the surgery was invasive, <span class="health dec">${his} health has been greatly affected.</span>`);
				reaction.devotion += 4;
			} else if (slave.devotion > 20) {
				r.push(`而${his}的脸上流露出恐惧、希望与认命交织的复杂神情，${he}`);
				if (canSee(slave)) {
					r.push(`views`);
				} else {
					r.push(`feels`);
				}
				r.push(`the cock that is all that remains of ${his} once-unique hermaphroditic genitalia. Eventually ${his} shoulders slump and ${he} tries to carry on. <span class="devotion dec">${He} will struggle with feelings of confusion and loss.</span> Since the surgery was invasive, <span class="health dec">${his} health has been greatly affected.</span> ${He} is <span class="trust dec">terribly afraid</span> of your total power over ${his} body.`);
				reaction.trust -= 10;
				reaction.devotion -= 5;
			} else {
				r.push(`但期望和现实是两回事。${He} 在 ${himself} 身旁，轻轻哭泣。`);
				if (hasAnyArms(slave)) {
					r.push(`${He} 漫不经心地将手移到 ${his} 阴部所在的位置，然后抽回手，发出一声抽泣。`);
				}
				r.push(`<span class="devotion dec">The surgical invasion has filled ${him} with horror and anger.</span> ${He} is <span class="trust dec">cripplingly afraid</span> of your total power over ${his} body.`);
				reaction.trust -= 20;
				reaction.devotion -= 20;
			}
		}
		r.push(`自然，<span class="health dec">${his}的健康因如此严重的手术而受到</span>很大影响。`);

		reaction.longReaction.push(r);
		return reaction;
	}
};

App.Medicine.Surgery.Procedures.VaginaRemoval = class extends App.Medicine.Surgery.Procedure {
	get name() {
		return "Remove pussy";
	}

	get description() {
		const {his} = getPronouns(this.originalSlave);
		return (this.originalSlave.ovaries === 1) ? `这还将移除 ${his} 个卵巢` : "";
	}

	get invasive() {
		return true;
	}

	apply(cheat) {
		surgeryAmp(this._slave, "vagina");
		return this._assemble(new App.Medicine.Surgery.Reactions.VaginaRemoval());
	}
};
