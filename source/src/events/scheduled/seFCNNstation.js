App.Events.SEFcnnStation = class SEFcnnStation extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.rival.state <= 1 || V.rival.state > 2,
			() => V.seeFCNN === 1,
			() => V.FCNNstation === 0,
			() => V.week > 95,
			() => V.cash > 200000,
			() => V.rep > 7500
		];
	}

	execute(node) {
		App.UI.StoryCaption.encyclopedia = "FCTV";
		V.FCNNstation = -1;

		const cost = 100000;
		const {girlP} = getPronouns(V.PC).appendSuffix("P");
		App.Events.addParagraph(node, [`自由城市几乎不存在媒体和通信监管，最早利用这一点的团体之一是自由城市新闻网。作为少数报道自由城市内部新闻的电台之一，也是唯一一家没有任何形式审查的电台，FCNN迅速成为世界上最受欢迎的新闻网络之一。然而目前，该网络的未来看似黯淡。它不愿播放露骨色情内容，导致观众人数骤降，尤其是与新兴的8HGG公司媒体帝国相比。此外，自由城市内外的政府日益限制新闻自由，以至于许多FCNN分支机构实际上已被噤声。`]);

		App.Events.addParagraph(node, [`这就是当你接到该网络焦头烂额的台长打来的私人视频通话时所面临的情况。前 FCNN 总部因其对所在国侵犯人权行为的报道而被彻底摧毁，他们希望搬迁到 ${V.arcologies[0].name}。"当然，我们目前的财务状况非常窘迫，"台长紧张地解释道，"所以我们需要一笔小额补贴来建立新的总部。大概，呃，我们就说……<span class="yellowgreen">${cashFormat(cost)}</span> 左右吧？"他一边强挤着笑容，一边畏缩了一下。`]);

		App.Events.addParagraph(node, [`你暗自琢磨他们的提议。${(V.seeFCNN === 1) ? `虽然你算不上是 FCNN 的粉丝${girlP},` : `尽管你可能不常听 FCNN,`} and the price certainly seems outrageous, accepting the offer would likely be a boost to your public reputation, as well as the local economy. The network is clearly at the end of their rope; the fact they would even ask for money beforehand is proof enough of that. If you don't accept their offer now, they'll probably go bankrupt or worse before you can get another chance to.`]);

		const choices = [];
		if (V.cash > cost) {
			choices.push(new App.Events.Result(`Accept`, accept));
		} else {
			choices.push(new App.Events.Result(null, null, `你付不起这个要价`));
		}

		choices.push(new App.Events.Result(`Decline`, decline));
		App.Events.addResponses(node, choices);

		function accept() {
			cashX(forceNeg(cost), "capEx");
			V.arcologies[0].prosperity += 2;
			V.FCNNstation = 1;
			return `你接受了FCNN总裁的提议。听到这话后，他看起来几乎要哭出来，尤其是你还未附加任何条件，但他仍努力保持职业化的镇定。不到一周，FCNN就在${V.arcologies[0].name}建立了新的总部。`;
		}

		function decline() {
			V.FCNNstation = -1;
			return `You decline the FCNN president's offer. There's very little change in his expression; he was probably expecting this response. He accepts your decision, thanks you for your time, and unenthusiastically claims the network will soldier on regardless.`;
		}
	}
};
