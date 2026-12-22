App.Events.refsAntebellumArtifact = class refsAntebellumArtifact extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.FSAnnounced === 1,
			() => V.arcologies[0].FSAntebellumRevivalist > 25,
			() => V.cash > 2 * this.cost, // flush with cash
			() => !V.eventResults.artifactsBought?.includes("antebellum") // haven't bought already
		];
	}

	get cost() { return 100000; }

	execute(node) {
		const cost = this.cost;

		App.Events.addParagraph(node, [`你被一位位于里士满以外的 arcology 拥有者联系，他的文化才刚刚开始成形。讽刺的是，尽管他的位置，他却对南北战争复兴主义毫无兴趣，而是在建立一个新的江户帝国。因此，他收购了许多邦联著名的物品并准备出售。其中一件物品尤其令人渴望：一把 Colt Model 1855 左轮手枪，罗伯特·E·李的私人佩枪，上面的定制雕刻表明了它的身份。`]);

		const choices = [];
		choices.push(new App.Events.Result(`无视这个提议。你已经有很多武器，用那个价钱可以买整整一批货。`, ignore));
		choices.push(new App.Events.Result(`买下这把左轮手枪。它应该进博物馆。你的博物馆。`, display, `Costs ${cashFormat(cost)}`));
		choices.push(new App.Events.Result(`买下这把左轮手枪，试着转手卖掉。合适的种植园多得是。`, resell, `结果可能因人而异`));
		App.Events.addResponses(node, choices);

		function ignore() {
			return `你让巨构城市的所有者知道，你无意把钱浪费在价格虚高的手枪上，即便是战前时期的也一样，然后继续过你的日子。`;
		}

		function display() {
			repX(5000, "event");
			cashX(-cost, "event");
			V.arcologies[0].FSAntebellumRevivalist = Math.clamp(V.arcologies[0].FSAntebellumRevivalist + 10, 0, 100);
			if (!V.eventResults.artifactsBought) {
				V.eventResults.artifactsBought = ["antebellum"];
			} else {
				V.eventResults.artifactsBought.push("antebellum");
			}
			const frag = new DocumentFragment();
			App.Events.addParagraph(frag, [`你购买了这把古董左轮手枪，并将其作为你博物馆的中心展品，醒目地展示出来。游客和市民们<span class="reputation inc">wowed</span> 置身于一件真正的文物面前，你发现自己关于新迪克西兰的愿景获得了越来越多的支持。`]);
			App.Events.addParagraph(frag, [`你还让人制作了一件一模一样的复制品，放在你办公桌后的展示柜里，作为你传承的恒定提醒。`]);
			addTrinket("a Colt Model 1855 曾属于罗伯特·E·李的左轮手枪");
			return frag;
		}

		function resell() {
			const r = [`你买下了这把古董左轮手枪，并开始联系你在“邦联儿女”中的众多熟人，希望能迅速转手获利。`];
			r.push(App.Events.auctionREFSArtifact(cost));
			return r;
		}
	}
};
