App.Events.pFoodCrisisUpperClass = class pFoodCrisisUpperClass extends App.Events.BaseEvent {
	actorPrerequisites() {
		return [];
	}

	eventPrerequisites() {
		return [];
	}

	execute(node) {
		const discount = V.PC.skill.trading >= 50 && ["capitalist", "entrepreneur", "商业少年"].includes(V.PC.career) || V.PC.skill.trading >= 100;
		const price = discount ? 7500 : 10000;

		App.Events.addParagraph(node, [`自从你上次就配给问题与公民会面以来，又过去了几个星期，而情况自那以后只会进一步恶化。 ${V.arcologies[0].name}的富裕公民迟早会在某天下午来找你。虽然到目前为止，买得起食物对他们来说还不算太难，但他们早已看透了那股令人作呕的腐败气息，清楚地知道粮食价格早晚会高到连他们也不得不跪在地上，用沾满体液的双手乞求施舍，甚至被剥光衣服，任由那些饥肠辘辘的穷人用唾沫和污秽覆盖全身，羞辱他们曾经的特权与骄傲。`]);
		App.Events.addParagraph(node, [`看到你自接管生态建筑以来取得的进展，他们认定最好的办法是向你提出一个提议。他们允许你完全控制 ${V.arcologies[0].name} 的粮食供应，作为回报，你要让他们吃饱。<span class="bold">这是一个独特的机会。</span>如果你拒绝他们的提议，你的生态建筑中的居民会另寻生存之道。`]);

		App.Events.addResponses(node, [
			new App.Events.Result(`开设食品市场`, foodMarket, `这将需要一笔初始投资：${cashFormat(price * 15)}${discount ? `, reduced by your knowledge of trading` : ``}.`),
			new App.Events.Result(`礼貌地拒绝他们的提议，但继续向他们提供口粮`, enough, `这将花费 ${cashFormat(price)} 并 ${discount ? `部分维护费用，因你的贸易知识而减少` : `will incur significant upkeep costs`}.`),
			new App.Events.Result(`拒绝他们的提议并彻底结束配给`, refuse),
		]);

		function foodMarket() {
			V.mods.food.market = true;
			V.mods.food.rations = 0;
			cashX(forceNeg(price * 15), "farmyard");
			repX(5000, "event");
			return `你知道这样的提议对你的公民来说并不容易提出，你也知道没有人比你更适合承担这样的任务。你宣布你将建立一个用于买卖和储存食物的市场，并确保公民继续得到充足的食物。你的公民听到你在为他们谋取最大利益，感到<span class="reputation inc">高兴</span>。`;
		}

		function enough() {
			V.mods.food.rations = 5;
			cashX(forceNeg(price), "farmyard");
			repX(1500, "event");
			return `你的境况一直相当不错，但还没到<em>那么</em>好的程度——建立一个全新的买卖和储存食物的场所无疑是一项昂贵的工程。你告诉市民们，虽然你眼下抽不出资源来创建新市场，但你会遵守先前的协议，继续向他们免费发放口粮。人们起初似乎对你无意扩建${V.arcologies[0].name}有些失望，但最终<span class="reputation inc">很高兴</span>听到你会继续照顾他们。`;
		}

		function refuse() {
			V.mods.food.rations = 0;
			repX(-1500, "event");
			return `虽然在 ${V.arcologies[0].name} 新增一个买卖和储存粮食的地方将来很可能会非常方便，但你最终决定，你实在腾不出所需的资源。事实上，发放配给本身就是一项代价高昂的举措，而且在看不到任何投资回报之后，你决定无法再继续发放配给了。你的居民对你似乎完全不关心他们感到<span class="reputation dec">愤怒</span>，但那是他们的问题。`;
		}
	}
};
