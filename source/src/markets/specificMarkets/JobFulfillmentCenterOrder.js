App.Markets.JobFulfillmentCenterOrder = function() {
	const el = document.createElement("p");
	el.id = "工作满足中心订单";
	el.append(JobFulfillmentCenterOrder());
	return el;

	function JobFulfillmentCenterOrder() {
		const el = new DocumentFragment();
		const r = [];
		const linkArray = [];
		let span = document.createElement("span");
		const {heA} = getPronouns(assistant.pronouns().main).appendSuffix('A');

		if (V.JFC.order === 0) {
			r.push(`你拟定了一份新的奴隶订单并张贴出去，奴隶商人可以据此来完成它。`);
		} else {
			r.push(`你查看你发布的奴隶订单，寻找<span class="bold">${V.JFC.role}。</span>`);
		}
		if (V.assistant.personality === 1) {
			r.push(`在你工作时，${V.assistant.name}说着下流的话，谈论${heA}期待对这个新奴隶做些什么。`);
		}
		$(el).append(r.join(" "));

		if (V.JFC.order === 0) {
			const security = [
				{title: "保镖"},
				{title: "女看守"},
			];
			const management = [
				{title: "班长"},
				{title: "老师"},
				{title: "护士"},
				{title: "侍应生（普通）", value: "Attendant"},
				{title: "侍应生（慈母型）", value: "慈母型侍应生"},
				{title: "女管事"},
				{title: "女管家"},
				{title: "挤奶女工"},
				{title: "农夫"},
			];
			const entertainment = [
				{title: "DJ"},
				{title: "老鸨"},
				{title: "侍妾"},

			];
			linkArray.push(
				App.UI.DOM.link(
					"安保",
					() => {
						jobSelection(security);
					}
				)
			);
			linkArray.push(
				App.UI.DOM.link(
					"管理",
					() => {
						jobSelection(management);
					}
				)
			);
			linkArray.push(
				App.UI.DOM.link(
					"娱乐",
					() => {
						jobSelection(entertainment);
					}
				)
			);
			App.UI.DOM.appendNewElement("div", el, App.UI.DOM.generateLinksStrip(linkArray));
			span.id = "job-type";
			el.append(span);
		} else {
			App.UI.DOM.appendNewElement("div", el,
				App.UI.DOM.link(
					"撤回奴隶订单",
					() => {
						V.JFC = {order: 0, reorder: 0};
						refresh();
					}
				)
			);
		}
		return el;

		function jobSelection(choices) {
			const el = new DocumentFragment();
			for (const choice of choices) {
				App.UI.DOM.appendNewElement("div", el,
					App.UI.DOM.link(
						choice.title,
						() => {
							V.JFC.order = 1;
							V.JFC.role = choice.value || choice.title;
							refresh();
						}
					)
				);
			}
			return jQuery("#job-type").empty().append(el);
		}
	}
	function refresh() {
		jQuery("#job-履约中心-订单").empty().append(JobFulfillmentCenterOrder());
	}
};
