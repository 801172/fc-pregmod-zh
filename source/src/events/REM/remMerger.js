App.Events.REMMerger = class REMMerger extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.corp.Cash > 50000
		];
	}

	execute(node) {
		const slaveCompany = App.Corporate.divisionList
			.filter	(div => div.founded && div.hasMergers)
			.map	(div => div.mergerChoices.map((merger, index) => ({merger, index, division:div})))
			.flat	();
		const maxCompanies = Math.trunc(Math.log2(App.Corporate.divisionList.filter(div => div.founded).length)) + 1;
		const numCompanies = random(1, maxCompanies);

		const companies = [];
		for (let index = 0; index < numCompanies; ++index) {
			companies.push(slaveCompany.pluck());
		}
		const assistant = V.assistant.market ? "your market assistant" : V.assistant.name;

		App.UI.DOM.appendNewElement("p", node, `${capFirstChar(assistant)}不断梳理商业记录、税务收据和媒体，为你的公司寻找可利用的机会线索。小企业一直都有倒闭的，而手头拥有大量现金，你的公司有能力介入并收购它们。本周，${assistant}发现了${numberWithPlural(numCompanies, "troubled organization")}，你可以轻松将其并入你的公司。`);

		if (companies.length === 1) {
			const company = companies[0];
			App.UI.DOM.appendNewElement("div", node, `本周，你遇到了${company.merger.text.trouble}`, "majorText");
		} else {
			for (const [index, company] of companies.entries()) {
				App.UI.DOM.appendNewElement("div", node, `${ordinalSuffixWords(index + 1)}是${company.merger.text.trouble}`, "majorText");
			}
		}

		const choices = [];

		for (const company of companies) {
			choices.push(new App.Events.Result(`吸收${company.merger.name}`, () => absorb(company)));
		}
		App.Events.addResponses(node, choices);

		function absorb(company) {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你迅速获得了 ${company.merger.name} ${company.merger.text.acquire}`);

			const devCount = company.merger.result.development;
			const slaveCount = company.merger.result.slaves;
			if (devCount) {
				company.division.developmentCount += devCount;
			}
			if (slaveCount) {
				company.division.activeSlaves += slaveCount;
			}
			const cost = (company.merger.cost || 50) * 1000;
			if (devCount && slaveCount) {
				App.Corporate.chargeAsset(cost / 2, "development");
				App.Corporate.chargeAsset(cost / 2, "slaves");
			} else if (devCount) {
				App.Corporate.chargeAsset(cost, "development");
			} else if (slaveCount) {
				App.Corporate.chargeAsset(cost, "slaves");
			} else {
				r.push(`<span class="red">错误！公司没有任何变更！</span>`);
			}
			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
