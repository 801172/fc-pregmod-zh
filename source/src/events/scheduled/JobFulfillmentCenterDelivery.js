App.Events.JobFulfillmentCenterDelivery = class JobFulfillmentCenterDelivery extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.JFC.order === 1,
			() => V.JFC.reorder !== 1
		];
	}

	execute(node) {
		V.JFC.order = 0;
		App.UI.StoryCaption.encyclopedia = "Enslaving People";
		const slave = generateLeadershipSlave(V.JFC.role, 'Job Fulfillment Center');
		const {
			He,
			he, him
		} = getPronouns(slave);
		const cost = slaveCost(slave) * 6;

		App.Events.addParagraph(node, [
			`一名奴隶贩子提交了一名奴隶，以满足你的`,
			App.UI.DOM.makeElement("span", V.JFC.role, "bold"),
			`给${cashFormat(cost)}的命令。`
		]);

		App.UI.DOM.appendNewElement("span", node, `和往常一样，要价相当高，以覆盖训练成本。不过，如果${he}不符合你的标准，或者该职位已经有人了，你可以自由拒绝这个奴隶。`, "note");

		node.append(App.Desc.longSlave(slave, {market: "generic"}));

		const choices = [];
		if (V.cash >= cost) {
			choices.push(new App.Events.Result(`接受提供的奴隶`, accept));
		} else {
			choices.push(new App.Events.Result(null, null, `你缺乏足够的资金来接收提供的奴隶。`));
		}
		choices.push(new App.Events.Result(`拒绝并重新发布此报价`, reject));
		App.Events.addResponses(node, choices);

		function accept() {
			V.JFC = {order: 0, reorder: 0};
			cashX(-cost, "slaveTransfer", slave);

			return [
				`${He}已被把${him}提供给你的那个商人调教得非常好。${He}也察觉到${he}是经过特别挑选的，并且有点希望这意味着${he}可能会得到善待。${He}现在正急切地等待你的指示。`,
				App.UI.newSlaveIntro(slave)
			];
		}

		function reject() {
			V.JFC.order = 1;
			V.JFC.reorder = 1;
			return `当前的奴隶不令你满意。没关系。奴隶总是有的。`;
		}
	}
};
