App.Medicine.Surgery.Reactions.Preg = class extends App.Medicine.Surgery.SimpleReaction {
	/**
	 * @param {FC.SlaveState} slave
	 * @param {Partial<FC.SlaveState>} diff
	 * @returns {reactionResult}
	 */
	reaction(slave, diff) {
		const reaction = super.reaction(slave, diff);
		const {He, he, his, him} = getPronouns(slave);
		let r = [];

		r.push(`${He} 离开手术室时 ${his} 下腹带着某种温热，${he} 知道 ${he} 已经被受孕。`);
		if (slave.fetish === Fetish.MINDBROKEN) {
			r.push(`与所有手术一样，<span class="health dec">${his}的健康受到了轻微影响。</span>`);
		} else if (this._strongKnownFetish(slave, Fetish.PREGNANCY)) {
			r.push(`${He} is <span class="devotion inc"> filled with joy</span> about being swollen with life and gleefully rubs ${his} soon to be huge belly. ${He}'s so pleased that ${he} now <span class="trust inc">trusts</span> your plans for ${his} body. As with all surgery <span class="health dec">${his} health has been slightly affected.</span>`);
			reaction.trust += 4;
			reaction.devotion += 10;
		} else if (slave.devotion > 50) {
			r.push(`${He}'s <span class="devotion inc">grateful</span> that you think ${his} offspring are valuable, and a little nervous about how ${he}'ll perform as a breeder. As with all surgery <span class="health dec">${his} health has been slightly affected.</span>`);
			reaction.devotion += 4;
		} else if (slave.devotion >= -20) {
			r.push(`${He} understands the realities of ${his} life as a slave, so it isn't much of a shock. As with all surgery <span class="health dec">${his} health has been slightly affected.</span> ${He} is <span class="trust dec">sensibly fearful</span> of your total power over ${his} body and how big ${he} will get.`);
			reaction.trust -= 10;
		} else {
			r.push(`${He} does not understand the realities of ${his} life as a slave at a core level, so ${he}'s <span class="devotion dec">terrified and angry</span> that you have forced ${him} to be a broodmother. As with all surgery <span class="health dec">${his} health has been slightly affected.</span> ${He} is <span class="trust dec">sensibly fearful</span> of your total power over ${his} body and ${his} rapidly filling womb.`);
			reaction.trust -= 15;
			reaction.devotion -= 15;
		}
		if (V.PC.dick !== 0) {
			reaction.longReaction.push(r);
			r = [];
			const seed = App.UI.DOM.makeElement("span", `这个植入物现在对新鲜的精子非常敏感；用你的精子来播种它并强迫 ${him} 生育数百个你的孩子是轻而易举的事。`);
			r.push(seed);
			App.UI.DOM.appendNewElement("div", seed, App.UI.DOM.link(
				`用你的遗传物质为 ${his} 的妊娠植入物播种`,
				() => {
					const r = [];
					r.push(`You simply take ${him} on the spot, using ${him} to your liking and shooting a load deep into ${his} receptive pussy. The implant rewards ${him} upon successful fertilization, so ${his} moans of pleasure as you pull out of ${him} inform you ${he}'ll soon`);
					if (slave.broodmother === 2) {
						r.push(`be greatly swollen`);
					} else {
						r.push(`grow heavy`);
					}
					r.push(`与 <span class="pregnant">你的后代。</span>`);
					slave.pregSource = SID.PC;
					WombImpregnate(slave, 1, SID.PC, 1);
					/* to ensure player paternity we need actual fetus here */
					r.push(VCheck.Vaginal(slave, 1));
					discoverPregnancy(slave, true);
					const div = document.createElement("div");
					App.Events.addNode(div, r);
					App.UI.DOM.replace(seed, div);
				}
			));
		}

		reaction.longReaction.push(r);
		return reaction;
	}
};

App.Medicine.Surgery.Procedures.ImplantPregGenerator = class extends App.Medicine.Surgery.Procedure {
	get name() {
		return "植入妊娠发生器";
	}

	get description() {
		const {his} = getPronouns(this.originalSlave);
		return `这将对${his}的健康和精神造成严重影响`;
	}

	get healthCost() {
		return 10;
	}

	get affectsPregnancy() {
		return true;
	}

	apply(cheat) {
		this._slave.preg = 1;
		this._slave.pregWeek = 1;
		discoverPregnancy(this._slave, true);
		this._slave.pregType = 1;
		this._slave.broodmother = 1;
		this._slave.broodmotherFetuses = 1;
		this._slave.pregControl = "none";
		if (V.menstruation === 1) {
			this._slave.fertPeak = 0;
		}
		return this._assemble(new App.Medicine.Surgery.Reactions.Preg());
	}
};
