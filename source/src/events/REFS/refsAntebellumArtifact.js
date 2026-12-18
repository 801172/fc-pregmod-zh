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

		App.Events.addParagraph(node, [`You are contacted by an arcology owner outside of Richmond whose culture is just taking shape. Ironically, despite his location he has no interest in Antebellum Revivalism, and is building a new Edo empire. As a consequence, many items of Confederate fame have been acquired and put up for sale by him. One of these items is particularly desirable: a Colt Model 1855 一把左轮手枪，罗伯特·E·李的私人佩枪，上面的定制雕刻表明了它的身份。`]);

		const choices = [];
		choices.push(new App.Events.Result(`Ignore the offer. You have plenty of weapons already, and could buy a whole shipment for that price.`, ignore));
		choices.push(new App.Events.Result(`Buy the revolver. It belongs in a museum. Your museum.`, display, `Costs ${cashFormat(cost)}`));
		choices.push(new App.Events.Result(`Buy the revolver to try to resell it. There is no shortage of plantations that would be a good fit.`, resell, `Results may vary`));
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
			App.Events.addParagraph(frag, [`You buy the antique revolver and put it on prominent display as the centerpiece of your Museum of the Antebellum South. Visitors and citizens alike are <span class="reputation inc">wowed</span> 置身于一件真正的文物面前，你发现自己关于新迪克西兰的愿景获得了越来越多的支持。`]);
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
