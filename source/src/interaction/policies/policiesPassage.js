App.UI.policies = function() {
	const node = new DocumentFragment();

	App.UI.DOM.appendNewElement("h1", node, `Policies`);

	const r = [];
	r.push(`通过任何法律都将花费 ${cashFormat(5000)} 并`);
	if (V.rep >= 1000) {
		r.push(App.UI.DOM.makeElement("span", `少量声望。`, `green`));
	} else {
		r.push(App.UI.DOM.makeElement("span", `a better reputation.`, `red`));
	}
	r.push(`随着城邦的发展，会有更多政策可供使用。`);
	App.Events.addNode(node, r, "p", "scene-intro");


	const tabBar = new App.UI.Tabs.TabBar("Policies");

	tabBar.addTab("Slave Market Regulations", "smr", smr());
	tabBar.addTab("Sexual Trendsetting", "st", st());
	tabBar.addTab("Population & Domestic", "population", population());
	tabBar.addTab("Education", "education", education());
	tabBar.addTab("Future Societies", "fs", fs());
	tabBar.addTab("Slave Retirement Planning", "srp", srp());

	node.append(tabBar.render());
	return node;

	function smr() {
		const frag = new DocumentFragment();
		App.UI.DOM.appendNewElement("div", frag, `奴隶市场法规（SMRs）将影响通过你生态建筑中官方奴隶市场流通的奴隶。市场本身将承担这些法规的成本，但最低可行奴隶价格可能因此上涨。`, "scene-intro");
		policy("SMR").forEach(p => frag.append(p));
		return frag;
	}

	function st() {
		const frag = new DocumentFragment();
		policy("SexualTrendsetting").forEach(p => frag.append(p));
		return frag;
	}

	function population() {
		const frag = new DocumentFragment();
		App.UI.DOM.appendNewElement("h1", frag, `Population`);
		policy("PopulationPolicies").forEach(p => frag.append(p));
		App.UI.DOM.appendNewElement("h1", frag, `Domestic`);
		policy("DomesticPolicies").forEach(p => frag.append(p));
		return frag;
	}

	function education() {
		const frag = new DocumentFragment();
		if (V.schoolSuggestion === 0) {
			App.UI.DOM.appendNewElement("p", frag, `你尚未联系学校商谈增设本地分校的事宜。`);
		}
		policy("EducationPolicies").forEach(p => frag.append(p));
		return frag;
	}

	function srp() {
		const frag = new DocumentFragment();
		if (V.policies.retirement.customAgePolicy === 0 && V.policies.retirement.physicalAgePolicy === 0) {
			const div = App.UI.DOM.appendNewElement("div", frag, `Default Retirement Age:`, "bold");
			div.append(` 在没有明确奴隶退休年龄的情况下，奴隶达到${V.retirementAge}岁后将不再保留性奴身份`);
			App.UI.DOM.appendNewElement("div", frag, `这是FC ${V.ver}目前的内容与机制限制，并非《Free Cities》的通用规则。`, ["indent", "note"]);
		}
		policy("RetirementPolicies").forEach(p => frag.append(p));
		App.UI.DOM.appendNewElement("h1", frag, `Menials`);
		policy("MenialRetirementPolicies").forEach(p => frag.append(p));
		return frag;
	}
	function fs() {
		const frag = new DocumentFragment();
		policy("FutureSocietiesTab").forEach(p => frag.append(p));
		for (const FS in App.Data.FutureSociety.records) {
			const policies = policy(FS);
			if (policies.length > 0) {
				App.UI.DOM.appendNewElement("h2", frag, App.Data.FutureSociety.records[FS].adj);
				policies.forEach(p => frag.append(p));
			}
		}
		return frag;
	}
};
