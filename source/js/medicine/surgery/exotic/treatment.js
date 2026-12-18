App.Medicine.Surgery.Reactions.GeneTreatment = class extends App.Medicine.Surgery.SimpleReaction {
	/**
	 * @param {FC.SlaveState} slave
	 * @param {Partial<FC.SlaveState>} diff
	 * @returns {reactionResult}
	 */
	reaction(slave, diff) {
		const reaction = super.reaction(slave, diff);
		const {He, he, his, him} = getPronouns(slave);
		const r = [];

		r.push(`整个过程持续一周，${him}每隔一天都要去手术室接受一组注射，共四组。每次注射几小时后，${he}都会感到极度不适。${He}不太明白这是怎么回事，只知道${he}感觉很难受。这个过程涉及`);
		if (V.PC.skill.medicine >= 100) {
			r.push(`you`);
		} else {
			r.push(`the remote surgeon`);
		}
		r.push(`将血清注射遍${his}的全身，每隔几`);
		if (V.showInches === 2) {
			r.push(`inches,`);
		} else {
			r.push(`centimeters,`);
		}
		r.push(`留下会在几分钟内消退的小针痕。尽管不会留下持久证据，这个过程仍是非常侵入性的工作，并让${him} <span class="health dec">感到虚弱和疲惫。</span>`);

		reaction.longReaction.push(r);
		return reaction;
	}
};

App.Medicine.Surgery.Procedures.ElasticityTreatment = class extends App.Medicine.Surgery.Procedure {
	get name() {
		return "Increased elasticity treatment";
	}

	get description() {
		const {his} = getPronouns(this.originalSlave);
		return `这将改变${his}的遗传密码，促使${his}的身体拉伸`;
	}

	get _workCost() {
		return super._workCost * 4;
	}

	get healthCost() {
		return 40;
	}

	apply(cheat) {
		this._slave.geneMods.rapidCellGrowth = 1;
		this._slave.chem += 100;
		return this._assemble(new App.Medicine.Surgery.Reactions.GeneTreatment());
	}
};

App.Medicine.Surgery.Procedures.ImmortalityTreatment = class extends App.Medicine.Surgery.Procedure {
	get name() {
		return "Immortality";
	}

	get description() {
		const {his} = getPronouns(this.originalSlave);
		return `这会改变${his}的基因代码，逆转并防止衰老，有效抵御年老的艰辛`;
	}

	get _workCost() {
		return super._workCost * 4;
	}

	get healthCost() {
		return 40;
	}

	get note() {
		return App.UI.DOM.makeElement("span", `手术后，患者体内可能会检测出高水平的DNA毒性。强烈建议将其安置在设备齐全的现代化诊所中。`, ["warning"]);
	}

	apply(cheat) {
		this._slave.geneMods.immortality = 1;
		this._slave.chem += 1000;
		if (V.clinic) {
			assignJob(this.originalSlave, Job.CLINIC);
		}
		return this._assemble(new App.Medicine.Surgery.Reactions.GeneTreatment());
	}
};

App.Medicine.Surgery.Procedures.milkFlavoring = class extends App.Medicine.Surgery.Procedure {
	get name() {
		return "生物工程乳汁调味剂";
	}

	get description() {
		const {his} = getPronouns(this.originalSlave);
		return `这将改变${his}的基因，使其能产出调味乳汁`;
	}

	get cost() {
		return super.cost * 1.5;
	}

	get healthCost() {
		return 15;
	}

	apply(cheat) {
		this._slave.geneMods.flavoring = 1;
		this._slave.milkFlavor = "natural";
		this._slave.chem += 100;
		return this._assemble(new App.Medicine.Surgery.Reactions.GeneTreatment());
	}
};

App.Medicine.Surgery.Procedures.OptimizedSpermTreatment = class extends App.Medicine.Surgery.Procedure {
	get name() {
		return "Optimized sperm treatment";
	}

	get description() {
		const {his} = getPronouns(this.originalSlave);
		return `这将改变${his}的遗传代码，以促使${his}的身体产生更多更具攻击性的精子细胞`;
	}

	get cost() {
		return super.cost * 4;
	}

	get healthCost() {
		return 40;
	}

	apply(cheat) {
		this._slave.geneMods.aggressiveSperm = 1;
		this._slave.chem += 100;
		return this._assemble(new App.Medicine.Surgery.Reactions.GeneTreatment());
	}
};

App.Medicine.Surgery.Procedures.EnhancedProductionTreatment = class extends App.Medicine.Surgery.Procedure {
	get name() {
		return "Enhanced production treatment";
	}

	get description() {
		const {his} = getPronouns(this.originalSlave);
		return `这将改变 ${his} 的基因密码，促使 ${his} 的身体产生更多可出售的资源`;
	}

	get cost() {
		return super.cost * 4;
	}

	get healthCost() {
		return 40;
	}

	apply(cheat) {
		this._slave.geneMods.livestock = 1;
		this._slave.chem += 100;
		return this._assemble(new App.Medicine.Surgery.Reactions.GeneTreatment());
	}
};

App.Medicine.Surgery.Procedures.OptimizedBreedingTreatment = class extends App.Medicine.Surgery.Procedure {
	get name() {
		return "Optimized breeding treatment";
	}

	get description() {
		const {his} = getPronouns(this.originalSlave);
		return `这会改变${his}的基因代码，使${his}的身体在生育孩子方面效率大大提高`;
	}

	get cost() {
		return super.cost * 4;
	}

	get healthCost() {
		return 40;
	}

	apply(cheat) {
		this._slave.geneMods.progenitor = 1;
		this._slave.chem += 100;
		return this._assemble(new App.Medicine.Surgery.Reactions.GeneTreatment());
	}
};


App.Medicine.Surgery.Procedures.RemoveGene = class extends App.Medicine.Surgery.Procedure {
	/**
	 * @param {FC.SlaveState} slave
	 * @param {string} gene
	 * @param {string} title
	 */
	constructor(slave, gene, title) {
		super(slave);
		this.gene = gene;
		this.title = title;
	}

	get name() {
		return this.title;
	}

	get description() {
		return `应用逆转录病毒治疗会大幅增加致癌物积累`;
	}

	get _workCost() {
		return super._workCost * 4;
	}

	get healthCost() {
		return 40;
	}

	apply(cheat) {
		if (this.gene === "albinism") {
			induceAlbinism(this._slave, 0);
		} else {
			this._slave.geneticQuirks[this.gene] = 0;
		}
		this._slave.chem += 100;
		return this._assemble(new App.Medicine.Surgery.Reactions.GeneTreatment());
	}
};

App.Medicine.Surgery.Procedures.AddGene = class extends App.Medicine.Surgery.Procedure {
	/**
	 * @param {FC.SlaveState} slave
	 * @param {keyof FC.GeneticQuirks} gene
	 * @param {boolean} [activation=false] Activation or inducement
	 */
	constructor(slave, gene, activation = false) {
		super(slave);
		this.gene = gene;
		this.activation = activation;
		this.geneData = App.Data.geneticQuirks.get(gene);
	}

	get name() {
		if (this.activation) {
			return `${capFirstChar(this.geneData.title)}激活治疗`;
		} else {
			return `诱导${this.geneData.title}治疗`;
		}
	}

	get description() {
		const r = [];
		if (!this.activation) {
			const {his} = getPronouns(this.originalSlave);
			r.push(`这将在${his}的遗传密码中诱发${this.geneData.title}。`);
		}
		r.push(`应用逆转录病毒治疗会大幅增加致癌物积累`);
		return r.join(" ");
	}

	get _workCost() {
		return super._workCost * (this.activation ? 4 : 10);
	}

	get healthCost() {
		return 40;
	}

	apply(cheat) {
		if (this.gene === "albinism") {
			induceAlbinism(this._slave, 2);
		} else {
			this._slave.geneticQuirks[this.gene] = 2;
		}
		this._slave.chem += 100;
		return this._assemble(new App.Medicine.Surgery.Reactions.GeneTreatment());
	}
};
