App.Events.PPeacekeepersDeficit = class PPeacekeepersDeficit extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.peacekeepers.state === 2,
			() => V.peacekeepers.attitude >= 0
		];
	}

	execute(node) {
		V.nextButton = "Continue";

		App.Events.addParagraph(node, [`${V.peacekeepers.generalName}将军的维和部队在一定程度上稳定了邻近地区。他信守诺言，确实专注于维和使命，没有做任何可能被解读为针对自由城或其利益的举动。来自该地区的难民有所减少，对不法分子来说也不那么是完全的避风港，但除此之外，你没什么理由特别关注。直到今天，${V.peacekeepers.generalName}将军给你打来电话。`]);
		App.Events.addParagraph(node, [`这是一条视频连线，将军正在某处前线，穿着磨损的盔甲，护颈上带着军衔标志。他看起来很疲惫，脸上刻着比单纯疲劳更沉重的压力，但他直视着你，继续谈正事。“${PlayerName()}，”他说，“首先，我想向你保证，从我这边看这是一条安全线路。你们自由城市拥有尖端计算能力，而我们更多依赖结构性安全，但它很有效。”他所在的地方看起来像野战指挥所，几乎可以肯定是一个临时搭建的安全通讯间。“情况是这样的，”他解释道，“我有两个问题，希望你能同时解决它们，而且方式对你也有利。”`]);
		App.Events.addParagraph(node, [`“首先，”他尖锐地说，“我在这里得不到所需的支持。”承认这一点显然让他很痛苦，说这话时他下颌的肌肉绷紧了，仿佛在咀嚼这些字眼。“而且我告诉你这些也不算泄密。只要把我在这里被要求做的事，跟国内那些政客愿意提供的资源比一比，就再明显不过了。”说到这里，${V.assistant.name} 简要展示了将军祖国政治局势的概况。${V.peacekeepers.generalName} 将军说得没错；这支耗资高昂的维和部队并不受欢迎，投机取巧的政客们正在削减对它的支持。“情况还不算太糟，”他说，“但要是这样下去，我就得为我的伤员们限量配给最先进的医疗物资了。这很难办。”`]);
		App.Events.addParagraph(node, [`“其次，”他接着说，“我们抓的俘虏越来越难安置。我们是这片地区唯一还在运作的执法力量，为了维持控制，从武装强盗到顺手牵羊的小偷，我都得关起来。我没有资源把他们像样地监禁。这边主营俘营的条件已经让我挨批了。”他挑起一边眉毛。“老家有些人似乎更关心让俘虏过得舒服，而不是让我那些受伤的男女兵得到尽可能好的救治。我也没法直接减少俘虏人数。人太多了。消息传出去，我在老家就有大麻烦了。”`]);
		App.Events.addParagraph(node, [`这两个问题的唯一解决办法显而易见。同样显而易见的是，${V.peacekeepers.generalName}将军不会成为提出它的人。他不傻。`]);

		const assistCash = 200 * (menialSlaveCost() / 2);
		const choices = [];
		if (V.cash >= assistCash) {
			choices.push(new App.Events.Result(`Offer to assist`, assist, `这将花费 ${cashFormat(assistCash)}，并提供一定数量的杂役奴隶`));
		} else {
			choices.push(new App.Events.Result(null, null, `你缺乏购买囚犯的资金。`));
		}
		choices.push(new App.Events.Result(`为将军联系自由城市的药品来源`, pharmaceutical));
		choices.push(new App.Events.Result(`告诉他他的处境无法维持`, decline));

		App.Events.addResponses(node, choices);

		function assist() {
			const frag = new DocumentFragment();
			App.Events.addParagraph(frag, [`你明白将军需要以一种能在公开场合为自己辩解、或许也能向自己辩解的方式来包装这一局面，于是你提出以合同方式收押这些囚犯，并立即向将军付款，以便他满足部队的燃眉之急。自然，囚犯在你关押期间会被安排忙碌；做粗活似乎很合适。局势不太可能稳定到他们能被释放的程度，所以为了安全起见，他们应该全部被无限期拘留。当然，每个囚犯的单独拘留权都可以转售。就像任何其他奴隶一样。`]);
			V.peacekeepers.attitude += 5;
			V.menials += 200;
			cashX(-assistCash, "peacekeepers");
			App.Events.addParagraph(frag, [`将军听到你完全理解并且愿意且能够提供协助时，忍不住微微笑了笑。其中有些苦涩，但不多。你们两人调整了条款。新的苦役奴隶将立即交付，有数百名；将军更希望这是一次性转移。毕竟，在他的囚犯营和自由城之间保持持续的囚犯管道可能会引来不必要的政治关注。眼下，他拥有了所需的资金，更不用说一座空荡荡的监狱营地了。`]);
			return frag;
		}

		function pharmaceutical() {
			let r = [];
			if (V.cash < 100000) {
				r.push(`不幸的是，你缺乏购买囚犯的资金。`);
			}
			r.push(`要提供给这位将军足够的资金，以显著改善一支足以维持昔日小国治安的军队的医疗供应状况，代价会非常高昂。你表示遗憾，无法直接提供帮助。你提出可以帮将军联系自由城的制药资源，这些资源或许能以更低的价格满足他野战医院的需求。“有意思，”他考虑着这个提议说道。“一旦消息传出去，国内的常规供应商会闹翻天。不过这是个好主意，”他承认道。“虽然这对拘押营没什么用。”他的不情愿，部分可能源于对直接与自由城做生意未说出口的迟疑。但他正在转变态度。`);
			V.peacekeepers.attitude += 5;
			return r;
		}
		function decline() {
			V.peacekeepers.attitude -= 10;
			repX(5000, "event");
			return `你决定借此作为旧世界力量投射极限的一个实例教训，告诉他他的处境难以为继，应当撤走。如果他缺乏获得适当支援和补给所需的政治火力，那他还不如及时止损。"这话不该由你来说，"他苦涩地回答。"而且也不该由我来说。我仍然得听从命令，去被派去的地方，做被吩咐做的事。感谢你抽出时间。"他生硬地挂断了电话。你为自由城势力范围进行口头辩护的消息传开了，<span class="reputation inc">大大提升了你的声望。</span>`;
		}
	}
};
