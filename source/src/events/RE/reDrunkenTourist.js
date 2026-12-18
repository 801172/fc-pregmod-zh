App.Events.REDrunkenTourist = class REDrunkenTourist extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.arcologies[0].prosperity >= 100,
			() => V.rep > random(1, 30000) || (V.debugMode > 0 && V.debugModeEventSelection > 0)
		];
	}

	execute(node) {
		const tourist = GenerateNewSlave("XX", {
			minAge: 21, maxAge: 29, race: "nonslave", disableDisability: 1
		});
		tourist.origin = "$He作为游客来到你的生态建筑，却发现$himself被奴役了。";
		tourist.devotion = random(-70, -55);
		tourist.trust = random(-45, -25);
		setHealth(tourist, jsRandom(10, 20), undefined, undefined, undefined, 5);
		tourist.vagina++;
		tourist.hips = 2;
		tourist.butt = random(4, 6);
		tourist.boobs = 100 * random(10, 18);
		tourist.natural.boobs = tourist.boobs;
		tourist.weight = random(60, 140);
		tourist.behavioralQuirk = "none";
		tourist.sexualQuirk = "none";
		tourist.canRecruit = 0;
		App.Events.drawEventArt(node, tourist, "nice business attire");
		App.Events.addParagraph(node, [
			"在午夜漫步于生态建筑群时，你注意到一名年轻女子沿着一条小路踉跄前行，看起来迷失了方向。",
			"从她的衣着到举止，你都能看出她是个游客，而且是个醉得极厉害的游客。",
			"一看到你，她便尽可能快地踉跄着向你走来，途中差点摔倒。",
			"她显然没有认出你是生态建筑的主人，因为她丝毫没有表现出恭敬。"
		]);
		App.Events.addParagraph(node, [`"打扰*嗝*一下……我迷路了。我不知道怎么回酒店……你能帮帮我吗？这些街道太让人晕头转向了……"`]);
		App.Events.addParagraph(node, ["她醒来后宿醉会很严重。"]);

		const choices = [];
		choices.push(new App.Events.Result(`护送她回酒店`, escort));
		if (V.cash > 20000) {
			choices.push(new App.Events.Result(`Enslave her`, enslave, `这将需要一个不盈利的${cashFormat(20000)}，因为她很富有，而掩盖她的命运需要大量花费`));
		} else {
			choices.push(new App.Events.Result(null, null, `你无法承担${cashFormat(20000)}将她奴役所需的费用，因为她很富有，而掩盖她的命运需要相当多的花费`));
		}
		choices.push(new App.Events.Result(`Ignore her`, ignore));
		App.Events.addResponses(node, choices);

		function escort() {
			const frag = new DocumentFragment();
			App.Events.addParagraph(frag, [
				"你护送醉酒女子回酒店，她问你在这座穹顶都市住了多久。",
				"当你告诉她你拥有这座生态建筑时，她连声感谢你抽空带她回套房，并紧贴在你身上，尽管状态不佳还是尽力卖弄性感。",
				`她答应<span class="reputation inc">为你美言几句，</span>并告诉你随时可以上她的房间。`
			]);
			repX(500, "event");
			return frag;
		}

		function enslave() {
			const frag = new DocumentFragment();
			App.Events.refreshEventArt(tourist, "no clothing");
			App.Events.addParagraph(frag, [
				"你借口带她回酒店，把她带到顶层公寓，让人对她进行扫描并打上标签。",
				"她醉得厉害，以为这只是一次例行安全检查，结果在你来得及向她充分解释情况之前就昏了过去。",
				"你让一个奴隶在此期间把她抱走，好等她醒来后为她举行入会仪式。",
				App.UI.newSlaveIntro(tourist)
			]);
			cashX(-20000, "event", tourist);
			return frag;
		}

		function ignore() {
			const frag = new DocumentFragment();
			App.Events.addParagraph(frag, [
				"你无视了那个女人，继续你的夜晚。",
				"你没时间卷入这种琐事。",
				"她目瞪口呆，踉跄着继续寻找自己的酒店房间。"
			]);
			return frag;
		}
	}
};
