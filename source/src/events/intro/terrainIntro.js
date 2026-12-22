/**
 * @typedef FC.ArcologyLocation
 *
 * @property {string} name
 * @property {string} value
 * @property {string} [market]
 * @property {string} [commerce]
 * @property {string} [refugees]
 * @property {string} [culture]
 * @property {string[]} [notes]
 */

App.Intro.terrainIntro = function() {
	const node = new DocumentFragment();

	App.Events.addParagraph(node, [`自由城市坐落于法治足够薄弱或足够宽松、允许一小块地区脱离的地方，也坐落于创始人买得起一片土地来建设的地方。`]);

	App.Events.addParagraph(node, [`因此，许多自由城市都坐落于偏远、荒芜的乡野之地。在这些地方建立自由城市轻而易举，通常只要原属国漠不关心，甚至暗中纵容便可实现独立。毕竟，潜在的商业利益巨大，而失去那些未被充分利用的土地，不过是在道德上略感惋惜罢了。`]);

	App.Events.addParagraph(node, [`一些自由城市位于水上。虽然大陆架上的一些浅海区域蕴藏着宝贵资源，但另一些区域则被忽视。生态建筑是如此庞大的结构，完全可以将它们设计成漂浮并锚定在海床上。`]);

	App.Events.addParagraph(node, [`最后，少数自由城市是从旧世界城市中被暴力切割出来的。城市衰败使许多城市的中心地带腐烂至极，仿佛熟透的果实般任人采摘。许多旧世界国家竭力抵制这种分离，但这种最稀有、最小、最密集的自由城市，却能为周边国家带来巨大的经济优势，就像剥开一层层腐肉，露出里面鲜嫩的血肉。`]);

	App.UI.DOM.appendNewElement("p", node, `你的生态建筑位于哪种自由城市？`, ["intro", "question"]);

	/** @type {FC.ArcologyLocation[]} */
	const locations = [
		{
			name: `城市`,
			value: "urban",
			market: `<span class="noteworthy">低</span>的奴隶最低价值，以及奴隶的初始<span class="noteworthy">熊市</span>。`,
			commerce: `<span class="positive">高</span>与旧世界通商的便利度。`,
			refugees: `<span class="positive">高</span>接触难民及其他绝望之人的机会。`,
			culture: `<span class="warning">低</span>文化独立性。`,
			notes: [
				`异常紧凑的生态建筑，制造业部门很少。`,
			],
		},
		{
			name: `乡村`,
			value: "rural",
			market: `<span class="noteworthy">高</span>的奴隶最低价值，以及奴隶的初始<span class="noteworthy">牛市</span>。`,
			commerce: `与旧世界贸易的中等便利程度。`,
			refugees: `对难民和其他绝望人群的中等接触机会。`,
			culture: `中等文化独立性。`,
			notes: [
				`广泛分布的巨型建筑群，拥有众多制造业部门。`,
			],
		},
		{
			name: `沟壑`,
			value: "ravine",
			market: `<span class="noteworthy">高</span>的奴隶最低价值，以及奴隶的初始<span class="noteworthy">牛市</span>。`,
			commerce: `<span class="warning">低</span>与旧世界通商的便利度。`,
			refugees: `<span class="warning">极低</span>获取难民和其他绝望人群的途径。`,
			culture: `<span class="positive">高度</span>文化独立。`,
			notes: [
				`生态建筑大部分隐藏在峡谷中，因此布局不同寻常。`,
			],
		},
		{
			name: `海洋`,
			value: "marine",
			market: `适中的奴隶最低价值，以及初期平衡的奴隶市场。`,
			commerce: `与旧世界贸易的中等便利程度。`,
			refugees: `<span class="warning">低</span>接触难民及其他绝望之人的机会。`,
			culture: `<span class="positive">高度</span>文化独立。`,
			notes: [
				`大量市场和一个额外的商店区。`,
			],
		},
		{
			name: `远洋`,
			value: "oceanic",
			market: `<span class="noteworthy">高</span>的奴隶最低价值，以及奴隶的初始<span class="noteworthy">牛市</span>。`,
			commerce: `与旧世界贸易的中等便利程度。`,
			refugees: `<span class="warning">极低</span>获取难民和其他绝望人群的途径。`,
			culture: `<span class="positive">非常高的</span>文化独立性。`,
			notes: [
				`这个独特的位置吸引了富人，促成了最初的豪华公寓。`,
				`确保可以从世界各地获取奴隶，并且不会使弧光城与任何特定大陆产生关联。`,
				V.showSecExp ? `海洋生态建筑不会成为攻击目标。` : ``
			],
		},
	];

	const div = document.createElement("div");

	for (const location of locations) {
		div.append(locationCard(location));
	}

	node.append(div);

	/** @param {FC.ArcologyLocation} location */
	function locationCard(location) {
		const div = App.UI.DOM.makeElement("div", null, ['card']);
		const keys = ["market", "commerce", "refugees", "culture", "notes"];

		App.UI.DOM.appendNewElement("div", div, App.UI.DOM.passageLink(
			location.name,
			"Terrain Intro",
			() => V.terrain = location.value,
		));

		keys
			.filter(key => location.hasOwnProperty(key))
			.forEach(key => {
				const innerDiv = App.UI.DOM.makeElement("div", null, ['indent']);
				const item = location[key];

				if (Array.isArray(item)) {
					item.forEach(n => {
						innerDiv.append(App.UI.DOM.makeElement("div", n, ['note']));
					});
				} else {
					innerDiv.innerHTML = item;
				}

				div.append(innerDiv);
			});

		div.append(App.UI.DOM.makeElement("div", App.Arcology.defaultBuilding(location.value).render(), ["intro"]));

		return div;
	}

	if (V.showSecExp === 1) {
		App.UI.DOM.link(
			"隐藏安全扩展模组效果",
			() => {
				V.showSecExp = 0;
				App.UI.reload();
			}
		);
	} else {
		App.UI.DOM.link(
			"显示安保扩展模组效果",
			() => {
				V.showSecExp = 1;
				App.UI.reload();
			}
		);
	}

	return node;
};
