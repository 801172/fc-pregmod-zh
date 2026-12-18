App.Facilities.HGSuite.headGirlSuite = class HeadGirlSuite extends App.Facilities.Facility {
	constructor() {
		const headGirlSuite = App.Entity.facilities.headGirlSuite;
		const decommissionHandler = () => {
			V.HGSuite = 0;
		};

		super(
			headGirlSuite,
			decommissionHandler,
		);

		V.nextButton = "Back to Main";
		V.nextLink = "Main";
		App.UI.StoryCaption.encyclopedia = "Head Girl Suite";

		this.subSlave = this.facility.employees()[0];
	}

	/** @returns {string} */
	get intro() {
		const text = [];

		if (!S.HeadGirl) {
			text.push(`你没有任命住在${V.HGSuiteName}的女仆长。`);
		} else {
			const {him, his} = getPronouns(S.HeadGirl);

			if (this.facility.hasEmployees) {
				text.push(`你的首席女仆 ${S.HeadGirl.slaveName} 让 ${this.subSlave.slaveName} 与 ${him} 一同住在 ${V.HGSuiteName}，作为 ${his} 的仆人、助手和性工具。`);
			} else {
				text.push(`你的首席女仆${S.HeadGirl.slaveName}独自住在${his}漂亮的套房里。`);
			}

			text.push(`任何被安排与你的首席女孩同住的奴隶，实际上都会成为${his}的奴隶。`);
		}

		return text.join(' ');
	}

	/** @returns {FC.Facilities.Expand} */
	get expand() {
		return {
			maximum: 1,
			unexpandable: true,
		};
	}

	/** @returns {FC.Facilities.Rule[]} */
	get rules() {
		if (S.HeadGirl) {	// only display rules if a Headgirl is assigned
			const {He, his} = getPronouns(S.HeadGirl);

			return [
				{
					property: "HGSuiteEquality",
					prereqs: [],
					options: [
						{
							get text() { return `现任女班长将继续担任女班长。`; },
							link: `Don't alternate`,
							value: 0,
						},
						{
							get text() { return `住在${V.HGSuiteName}的两个奴隶是平等的，每周会轮流担任头女孩和头女孩的 bitch。`; },
							link: `Have them alternate`,
							value: 1,
							handler: () => {
								V.HGSuiteSurgery = 0;
								V.HGSuiteDrugs = 0;
								V.HGSuiteAbortion = 0;
								V.HGSuiteHormones = 0;
							},
							note: `仅当另一名奴隶是合适的人选时才会生效。`,
						},
					],
				},
				{
					property: "HGSuiteSurgery",
					prereqs: [
						!V.HGSuiteEquality,
					],
					options: [
						{
							get text() { return `${He} 不允许对${his}的奴隶进行手术改造。`; },
							link: `Forbid`,
							value: 0,
						},
						{
							get text() { return `${He} 被允许对 ${his} 奴隶进行手术改造。`; },
							link: `Allow`,
							value: 1,
						},
					],
				},
				{
					property: "HGSuiteAbortion",
					prereqs: [
						!V.HGSuiteEquality,
					],
					options: [
						{
							get text() { return `${He} 不允许终止${his}的奴隶身上不想要的怀孕。`; },
							link: `Forbid`,
							value: 0,
						},
						{
							get text() { return `${He} 被允许终止 ${his} 奴隶的意外怀孕。`; },
							link: `Allow`,
							value: 1,
						},
					],
				},
				{
					property: "HGSuiteDrugs",
					prereqs: [
						!V.HGSuiteEquality,
					],
					options: [
						{
							get text() { return `${He} 不允许对${his}的奴隶使用生长激素。`; },
							link: `Forbid`,
							value: 0,
						},
						{
							get text() { return `${He} 被允许对 ${his} 奴隶使用生长激素。`; },
							link: `Allow`,
							value: 1,
						},
					],
				},
				{
					property: "HGSuiteHormones",
					prereqs: [
						!V.HGSuiteEquality,
					],
					options: [
						{
							get text() { return `${He} 不允许对${his}的奴隶使用激素治疗进行定制。`; },
							link: `Forbid`,
							value: 0,
						},
						{
							get text() { return `${He} 被允许用激素治疗来定制 ${his} 奴隶。`; },
							link: `Allow`,
							value: 1,
						},
					],
				},
			];
		}

		return [];
	}
};
