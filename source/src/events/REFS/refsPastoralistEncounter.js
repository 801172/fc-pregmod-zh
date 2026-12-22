App.Events.refsPastoralistEncounter = class refsPastoralistEncounter extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.arcologies[0].FSPastoralist > random(25, 100) || (V.debugMode > 0 && V.debugModeEventSelection > 0),
		];
	}

	execute(node) {
		const cost = 1000;
		const slave = GenerateNewSlave("XX", {maxAge: 65, disableDisability: 1, race: "nonslave"});
		if (slave.weight < 50) {
			slave.weight += 50;
		}
		slave.devotion = 100;
		slave.trust = 100;
		setHealth(slave, 100, 0);
		slave.hColor = "grey";
		slave.hStyle = "bun";
		slave.clothes = "conservative clothing";

		const {
			he, his, him, himself, woman
		} = getPronouns(slave);

		App.Events.drawEventArt(node, slave);

		App.Events.addParagraph(node, [`田园主义在 ${V.arcologies[0].name} 狂热蔓延，许多野心勃勃的市民迅速抓住机会，推出各种新兴服务与生意。其中一项大胆的创新，便是几家实验性餐厅，它们将人乳直接融入菜肴之中，令市民们兴奋不已。这些场所已深深嵌入 ${V.arcologies[0].name} 的味觉体系，成为其时尚饮食文化的一部分，各种对这一原始概念的极端演绎层出不穷，令人目不暇接。`]);

		App.Events.addParagraph(node, [`在外出途中穿行于你的生态建筑时，你偶然发现其中最新开的一家餐厅——一家以所有乳制品均来自人类来源为傲的奶昔店。`]);

		const choices = [];
		choices.push(new App.Events.Result(`继续走`, ignore));
		if (V.cash >= cost) {
			choices.push(new App.Events.Result(`提出赞助 ${him} 拍摄宣传视频`, sponsor, `这将花费 ${cashFormat(cost)}。`));
		} else {
			choices.push(new App.Events.Result(null, null, `你缺乏晋升${him}所需的资金。`));
		}
		choices.push(new App.Events.Result(`喝杯奶昔`, workout));
		App.Events.addResponses(node, choices);

		function ignore() {
			return `这家场所并非生态建筑中的第一家同类场所，但这一理念似乎颇受市民欢迎，足以容纳竞争。你翻看门边的服务菜单满足了好奇心后，便继续前往下一个预约。`;
		}

		function sponsor() {
			repX(5000, "event");
			cashX(-cost, "event");
			return `你很快发现，这家店的店主是一位慈母般的${woman}，${his}从生态建筑里的其他母亲那里获取奶源，因为${his}发现新妈妈或准妈妈常常需要一份收入来源。你们俩在柜台旁坐了一会儿，不过店主时常借故${himself}到后室挤奶，你们一起策划了一场带有简单口号的简单促销广告活动。印有“Got MILF?”字样的海报很快装点起${V.arcologies[0].name}的墙壁，你的市民们接受了母亲奶昔这一创意，并钦佩你的<span class="reputation inc">营销才能。</span>`;
		}

		function workout() {
			const frag = new DocumentFragment();
			App.Events.addParagraph(frag, [`冷饮店老板对你光顾${his}这家不起眼的小店受宠若惊，${he}不仅免费请你喝饮料，甚至在柜台前粗暴地将${himself}按在台面上，强行挤出温热的乳汁，亲自为你制作奶昔。那乳汁混着奶泡缓缓注入杯中，滑腻的质地在舌尖化开，甜腻中夹杂着一丝坚果的焦香，仿佛能尝到被揉碎的肉体与汗液的混合气息。奶昔在喉间翻滚，带着令人战栗的黏稠感，仿佛每一次吞咽都在亵渎着你的喉咙。`]);

			App.Events.addParagraph(frag, [`尽管你没有正式赞助这家奶昔店就离开了，但对许多市民来说，你的到场本身就是足够的认可，而另一些人则只是<span class="reputation inc">感激你能在他们中间喝酒。</span>`]);
			repX(1500, "event");
			return frag;
		}
	}
};
