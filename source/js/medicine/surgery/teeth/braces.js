App.Medicine.Surgery.Reactions.Braces = class extends App.Medicine.Surgery.SimpleReaction {
	get invasive() {
		return false;
	}

	get permanentChanges() {
		return false;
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

		if (slave.fetish === Fetish.MINDBROKEN) {
			r.push(`${He} 很快就意识到 ${his} 的牙齿上现在多了点东西。不过，那东西的用途 ${him} 完全不明白。`);
		} else if (diff.teeth === "straightening braces") {
			r.push(`很清楚${his}歪斜疼痛的牙齿现在已戴上牙套，`);
			if (slave.devotion > 50) {
				r.push(`${he} 试探性地对……微笑`);
				if (canSee(slave)) {
					r.push(`${himself} 在镜中。`);
				} else {
					r.push(`you.`);
				}
				r.push(`${He}'s experiencing considerable discomfort, but ${he} knows it will <span class="devotion inc">make ${him} prettier for you,</span> and resolves to do ${his} best to put up with it.`);
				reaction.devotion += 4;
			} else if (slave.devotion > 20) {
				r.push(`${he}把${his}的嘴唇向后拉，以`);
				if (canSee(slave)) {
					r.push(`check them out.`);
				} else {
					r.push(`feel them.`);
				}
				r.push(`${He}'s experiencing considerable discomfort, but ${he} knows it will <span class="devotion inc">make ${him} prettier,</span> and ${he} accepts that the pain is for ${his} own good.`);
				reaction.devotion += 2;
			} else {
				r.push(`${he}把${his}的嘴唇向后拉，以`);
				if (canSee(slave)) {
					r.push(`check them out.`);
				} else {
					r.push(`feel them.`);
				}
				r.push(`${He}'s experiencing considerable discomfort, and ${his} feelings are mixed. ${He} knows that straightening teeth is expensive, and in different circumstances ${he} would probably be glad to be given free braces. However, ${he}'s very aware that ${he}'s being beautified because ${he}'s a sex slave.`);
			}
		} else if (diff.teeth === "cosmetic braces") {
			r.push(`很清楚${his}疼痛的牙齿现已戴上牙套，`);
			if (slave.devotion > 50) {
				r.push(`${he} 试探性地对……微笑`);
				if (canSee(slave)) {
					r.push(`${himself} 在镜中。`);
				} else {
					r.push(`you.`);
				}
				r.push(`${His}的牙齿已经相当整齐，所以${he}不明白你为什么这么做。不过，${He}并不抗拒忍受你命令中那些莫名其妙的事，因此${he}决定也忍下这件事。`);
			} else if (slave.devotion > 20) {
				r.push(`${he}把${his}的嘴唇向后拉，以`);
				if (canSee(slave)) {
					r.push(`check them out.`);
				} else {
					r.push(`feel them.`);
				}
				r.push(`不适感有限，因为${his}的牙齿本来就已经很整齐。${He}不明白你为什么还是给${his}戴了牙套，所以${his}的反应仅限于含糊的困惑。`);
			} else {
				r.push(`${he}把${his}的嘴唇向后拉，以`);
				if (canSee(slave)) {
					r.push(`check them out.`);
				} else {
					r.push(`feel them.`);
				}
				r.push(`${His} teeth are already straight, limiting the discomfort but confusing ${him} greatly. ${He}'s not a little relieved that the autosurgery's attention to ${his} mouth only left ${him} with pointless braces, and is only <span class="devotion dec">mildly angered</span> by the strange intrusion.`);
				reaction.devotion -= 2;
			}
		}
		r.push(`虽然不舒服，但正畸并不特别有害；${his} 的健康不受影响。`);

		reaction.longReaction.push(r);
		return reaction;
	}
};

App.Medicine.Surgery.Reactions.RemoveBraces = class extends App.Medicine.Surgery.SimpleReaction {
	get invasive() {
		return false;
	}

	get permanentChanges() {
		return false;
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {Partial<FC.SlaveState>} diff
	 * @returns {reactionResult}
	 */
	reaction(slave, diff) {
		const reaction = super.reaction(slave, diff);
		const {He, he, his, him, himself} = getPronouns(slave);
		const r = [];

		if (slave.fetish === Fetish.MINDBROKEN) {
			r.push(`${He} 很快就意识到${his}的牙齿少了点什么。`);
		} else {
			r.push(`很清楚${his}的牙齿现已摘掉${his}的牙套，`);
			if (slave.devotion > 50) {
				r.push(`${he} smiles tentatively`);
				if (canSee(slave)) {
					r.push(`在镜中看着${himself}`);
				} else {
					r.push(`并用${his}的舌头扫过${his}的牙齿`);
				}
				r.push(`only to find they are as crooked as ever. ${He} immediately shuts ${his} mouth, <span class="devotion dec">${his} opinion of you souring,</span> and carries on as if you had never put them on ${him} in the first place.`);
				reaction.devotion -= 4;
			} else if (slave.devotion > 20) {
				r.push(`${he}把${his}的嘴唇向后拉，以`);
				if (canSee(slave)) {
					r.push(`check them out`);
				} else {
					r.push(`feel them`);
				}
				r.push(`only to find they are as crooked as ever. ${He} immediately shuts ${his} mouth, <span class="devotion dec">${his} opinion of you souring,</span> and carries on as if you had never put them on ${him} in the first place.`);
				reaction.devotion -= 2;
			} else {
				r.push(`${he}把${his}的嘴唇向后拉，以`);
				if (canSee(slave)) {
					r.push(`check them out.`);
				} else {
					r.push(`feel them.`);
				}
				r.push(`${He} knows that straightening teeth is expensive and sighs, feeling that ${he}'s <span class="devotion dec">not worth the expense.</span> No matter what ${he} thought of you, ${he} felt ${he} would at least benefit from having nice teeth, and now it's clear to ${him}: <span class="trust dec">You don't care.</span>`);
				reaction.devotion -= 5;
				reaction.trust -= 5;
			}
		}
		r.push(`虽然不舒服，但正畸并不特别有害；${his} 的健康不受影响。`);


		reaction.longReaction.push(r);
		return reaction;
	}
};

App.Medicine.Surgery.Reactions.RemoveCosmeticBraces = class extends App.Medicine.Surgery.SimpleReaction {
	get invasive() {
		return false;
	}

	get permanentChanges() {
		return false;
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {Partial<FC.SlaveState>} diff
	 * @returns {reactionResult}
	 */
	reaction(slave, diff) {
		const reaction = super.reaction(slave, diff);
		const {He, he, his} = getPronouns(slave);
		const r = [];

		if (slave.fetish === Fetish.MINDBROKEN) {
			r.push(`${He} 很快就意识到${his}的牙齿少了点什么。`);
		} else {
			r.push(`很清楚${his}的牙齿现已摘掉${his}的牙套，`);
			if (slave.devotion > 50) {
				r.push(`${he} smiles tentatively`);
			} else {
				r.push(`${he}把${his}的嘴唇向后拉，以`);
			}
			if (canSee(slave)) {
				r.push(`check them out`);
			} else {
				r.push(`feel them`);
			}
			r.push(`并发现它们现在已经恢复正常。`);
		}
		r.push(`虽然不舒服，但正畸并不特别有害；${his} 的健康不受影响。`);

		reaction.longReaction.push(r);
		return reaction;
	}
};

App.Medicine.Surgery.Procedures.ApplyBraces = class extends App.Medicine.Surgery.Procedure {
	get name() {
		return "Apply braces";
	}

	apply(cheat) {
		this._slave.teeth = "straightening braces";
		return this._assemble(new App.Medicine.Surgery.Reactions.Braces());
	}
};

App.Medicine.Surgery.Procedures.RemoveBraces = class extends App.Medicine.Surgery.Procedure {
	get name() {
		return "Remove braces";
	}

	apply(cheat) {
		this._slave.teeth = "crooked";
		return this._assemble(new App.Medicine.Surgery.Reactions.RemoveBraces());
	}
};

App.Medicine.Surgery.Procedures.AddCosmeticBraces = class extends App.Medicine.Surgery.Procedure {
	get name() {
		return "Unnecessary braces";
	}

	apply(cheat) {
		this._slave.teeth = "cosmetic braces";
		return this._assemble(new App.Medicine.Surgery.Reactions.Braces());
	}
};

App.Medicine.Surgery.Procedures.RemoveCosmeticBraces = class extends App.Medicine.Surgery.Procedure {
	get name() {
		return "Remove braces";
	}

	apply(cheat) {
		this._slave.teeth = "normal";
		return this._assemble(new App.Medicine.Surgery.Reactions.RemoveCosmeticBraces());
	}
};
