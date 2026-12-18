App.Medicine.Surgery.Reactions.RestoreVoice = class extends App.Medicine.Surgery.SimpleReaction {
	/**
	 * @param {FC.SlaveState} slave
	 * @param {Partial<FC.SlaveState>} diff
	 * @returns {reactionResult}
	 */
	reaction(slave, diff) {
		const reaction = super.reaction(slave, diff);
		const {He, he, his, him} = getPronouns(slave);
		const r = [];

		if (slave.fetish === Fetish.MINDBROKEN) {
			r.push(`自动手术明确无误地指示${him}在恢复期间不要说话，但${he}想不起来这一点。不过${He}也并未努力开口说话。`);
		} else if (slave.devotion > 50) {
			r.push(`The autosurgery instructed ${him} in no uncertain terms not to speak during recovery, so ${he} knows that ${his} voice has been restored. When you come in to check on ${him} late in the process, though, ${he} does ${his} best to communicate adoration with ${his}`);
			if (canSee(slave)) {
				r.push(`eyes`);
			} else {
				r.push(`face`);
			}
			r.push(`独自一人。终于，加速愈合过程到了${he}该测试${his}新发声器官的时候。${He}`);
			if (canSee(slave)) {
				r.push(`looks at`);
			} else {
				r.push(`turns to`);
			}
			r.push(`you shyly, and`);
			if (hasAnyArms(slave)) {
				r.push(`温顺地从${he}仍待着的地方向你招手，`);
			} else {
				r.push(`温顺地用口型请求你到${he}的那边去。`);
			}
			r.push(`${he}被自动手术装置束缚着。当你靠近时，${he}小心翼翼地清了清${his}疼痛的喉咙，然后`);
			if (slave.accent === 4) { // tank baby who hasn't developed language skills yet
				r.push(`murmurs a few inchoate syllables, ${his} face <span class="devotion inc">lighting up</span> with excitement and gratitude.`);
			} else if (slave.accent === 3 && slave.tankBaby === 0) { // slave who doesn't speak lingua franca
				r.push(`用${his}的母语低声说了些什么，其含义清楚地体现在${his}脸上写着的<span class="devotion inc">爱意</span>中。`);
			} else {
				r.push(`低声说，<span class="devotion inc">"我爱你，</span> ${getWrittenTitle(slave)}。"`);
			}
			r.push(`<span class="trust inc">${He}对您未来关于${him}的计划更加信任了。</span>`);

			reaction.trust += 5;
			reaction.devotion += 5;
		} else if (slave.devotion >= -20) {
			r.push(`The autosurgery instructed ${him} in no uncertain terms not to speak during recovery, so ${he} knows that ${his} voice has been restored. When you come in to check on ${him} late in the process, though, ${he} does ${his} best to communicate gratitude with ${his}`);
			if (canSee(slave)) {
				r.push(`eyes`);
			} else {
				r.push(`face`);
			}
			r.push(`独自一人。终于，加速愈合过程到了${he}该测试${his}新发声器官的时候。${He}`);
			if (canSee(slave)) {
				r.push(`looks at`);
			} else {
				r.push(`turns to`);
			}
			r.push(`你羞怯而犹豫地`);
			if (hasAnyArms(slave)) {
				r.push(`从${he}仍待着的地方向你招手`);
			} else {
				r.push(`用口型请求你过去到${he}的`);
			}
			r.push(`restrained by the autosurgery. When you're near, ${he} clears ${his} sore throat gingerly and then whispers, "Thank you, ${getWrittenTitle(slave)}." <span class="devotion inc">${He} has a much higher regard for you</span> due to this display of care for ${him}.`);
			reaction.devotion += 10;
		} else {
			r.push(`The autosurgery instructed ${him} in no uncertain terms not to speak during recovery, so ${he} knows that ${his} voice has been restored. When you come in to check on ${him} late in the process, though, ${he}`);
			if (canSee(slave)) {
				r.push(`stares at`);
			} else {
				r.push(`faces`);
			}
			r.push(`you for a long moment before turning away from you, towards the wall, and beginning to cry quietly. It seems ${he}'s surprised that you would do this for ${him}, and does not understand how to deal with the situation. In any case, <span class="devotion inc">${he} hates you far less</span> than ${he} once did.`);
			reaction.devotion += 10;
		}
		r.push(`与所有手术一样，<span class="health dec">${his}的健康受到了轻微影响。</span>`);

		reaction.longReaction.push(r);
		return reaction;
	}
};

App.Medicine.Surgery.Procedures.OFRestoreVoice = class extends App.Medicine.Surgery.Procedure {
	get name() {
		return "Implant";
	}

	get healthCost() {
		return 10;
	}

	apply(cheat) {
		if (this._slave.ovaries === 1 && this._slave.hormoneBalance >= 200) {
			this._slave.voice = 3;
		} else if (this._slave.balls > 0 || this._slave.hormoneBalance < -20) {
			this._slave.voice = 1;
		} else {
			this._slave.voice = 2;
		}
		return this._assemble(new App.Medicine.Surgery.Reactions.RestoreVoice());
	}
};
