App.Events.pFoodCrisisLowerClass = class pFoodCrisisLowerClass extends App.Events.BaseEvent {
	actorPrerequisites() {
		return [];
	}

	eventPrerequisites() {
		return [
			() => App.Events.effectiveWeek() >= 48,
			() => !!V.mods.food.enabled,
			() => !V.eventResults.foodCrisis,
		];
	}

	execute(node) {
		const discount = V.PC.skill.trading >= 50 && ["capitalist", "entrepreneur", "商业少年"].includes(V.PC.career) || V.PC.skill.trading >= 100;
		const price = discount ? 7500 : 10000;

		App.Events.addParagraph(node, [`为自由城市供应大部分粮食的地区，近来已经与饥荒斗争了相当长一段时间——天气不断恶化，战争又仍在肆虐——但局势似乎一直在好转，你的生态建筑居民也从未真正担心过会饿着肚子睡觉。不幸的是，本周一切都变了。该地区最大的农场之一附近爆发了交火，一座主要粮食储备库被卷入交火之中，仓库里的谷物被炸得四处飞溅，一些干瘪的玉米粒和破碎的麦穗滚落在地上，被鲜血浸透，仿佛在诉说着这场战争的残酷。`]);
		App.Events.addParagraph(node, [`物资开始持续减少，不久之后，食品价格便因此开始上涨。${V.arcologyUpgrade.hydro ? `Even the hydroponics system you had installed earlier could barely put a dent in the needs of your citizens.` : ``} 现在，你生态建筑中最贫穷的人正面临饥饿。他们别无选择，只好求助于你，希望你能提供食物。<span class="bold">这是一个独特的机会。</span> 如果你选择不帮助他们，你的市民不太可能再次向你求助。`]);

		App.Events.addResponses(node, [
			new App.Events.Result(`为他们提供充足的口粮`, ample, `这将花费 ${cashFormat(price * 2.5)} 并 ${discount ? `部分维护费用，因你的贸易知识而减少` : `will incur significant upkeep costs`}.`),
			new App.Events.Result(`给他们足够维生的量`, enough, `这将花费 ${cashFormat(price * 1.5)} 并 ${discount ? `部分维护费用，因你的贸易知识而减少` : `will incur significant upkeep costs`}.`),
			new App.Events.Result(`她们能自己解决自己的问题`, refuse)
		]);

		V.eventResults.foodCrisis = 1;	// don't repeat this event

		function ample() {
			V.mods.food.rations = 2;
			cashX(forceNeg(price * 2.5), "farmyard");
			repX(3500, "event");

			App.Events.queueEvent(2, new App.Events.pFoodCrisisMiddleClass());
			return `你有足够的物资分配，于是决定帮助那些走投无路的市民。你在 ${V.arcologies[0].name} 全境设立了多个配给站，并宣布每位市民每天可以领取四顿完整的饭菜，这足以满足甚至最饥饿的市民的需求。你的市民得知他们的领袖在为他们着想，<span class="reputation inc">thrilled</span>。`;
		}

		function enough() {
			V.mods.food.rations = 1;
			cashX(forceNeg(price * 1.5), "farmyard");
			repX(2000, "event");

			App.Events.queueEvent(2, new App.Events.pFoodCrisisMiddleClass());
			return `你有自己的问题要处理，但这并不意味着你不会关心自己的人。你在${V.arcologies[0].name}各地设立了多个配给站，并宣布每个市民每天有两顿完整的饭菜，这足以让市民不至于挨饿。你的市民得知他们的领袖在为他们着想，感到<span class="reputation inc">happy</span>。`;
		}

		function refuse() {
			V.mods.food.rations = 0;
			repX(-1500, "event");
			return `你有自己的问题要处理，现在你根本无法放下一切去解决他们的问题。你不照料你的生态建筑的市民<span class="reputation dec">，这会给你带来负面影响。</span>`;
		}
	}
};
