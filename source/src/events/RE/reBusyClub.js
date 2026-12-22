App.Events.REBusyClub = class REBusyClub extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => App.Entity.facilities.club.employeesIDs().size > 3
		];
	}

	execute(node) {
		App.Events.addParagraph(node, [`现代弧形建筑的最初设计者并未意识到他们的工作会与奴隶制变得如此密不可分。在${V.arcologies[0].name}社交中心的俱乐部原本并不是为了成为友好性奴交易的中心，但如今却变成了这样。那里有最高质量的自由妓女，她们身边还有一群奴隶，他们的任务很简单：在任何地方跳舞、增添欢乐、提供性服务。`]);
		App.Events.addParagraph(node, [`如果你们的公务员工作的俱乐部对普通大众开放，提供奴隶进行免费性交易就会变得难以管理，但事实并非如此。生态穹顶已经具有选择性，只有好公民才能在 ${V.clubName} 中尽情聚会、跳舞和做爱，甚至可以肆意地将身体交由他人肆虐、鞭打、舔舐和插入。上层阶级 <span class="reputation inc">承认你对生态穹顶文化的贡献</span>，这可能可以为你带来更大的好处，比如更频繁的性奴交易、更奢华的鞭刑室使用权，甚至是被更高阶层的贵族们轮奸的机会。`]);

		repX(500, "event");

		App.Events.addResponses(node, [
			new App.Events.Result("在俱乐部赞助一场特别活动", sponsor, `这将花费 ${cashFormat(2000)}`),
			new App.Events.Result("举办商业博览会", host, `这将花费 ${cashFormat(5000)}`),
		]);

		/** @returns {string} */
		function sponsor() {
			cashX(-2000, "event");
			repX(2500, "event");
			return `自由城市是新的，它们的文化也是新的。有新的传统、新的期望，现在还有新的节日。一天早上，摩天大楼的上层阶级惊喜而满意地发现，俱乐部被特别装饰了一番，所有的俱乐部妓女都赤裸着身体，肌肤在灯光下泛着湿滑的光泽，大腿张开，阴毛丛生，阴道口微微湿润，像是早已等待着被侵犯。俱乐部的地板通常用于肮脏的舞蹈和一些轻度的性行为，而不是公开的性交。但今天不同；今天是特别的日子。庆典 <span class="reputation inc">极大地提升了你的声望；</span>你为一个富裕的摩天大楼所有者应该做的事情设定了一个高标准。`;
		}

		/** @returns {string} */
		function host() {
			cashX(-5000, "event");
			V.arcologies[0].prosperity += 2;
			repX(2500, "event");
			return `由于世界经济处于岌岌可危的状态，自由城市是少数几个仍能出现创新和新商业机会的地区之一。与奴隶贸易相关的新奇市场更是强化了这一趋势，为眼光敏锐、拥有流动资产的投资者提供了大量机会。每隔一周就有消息传出，有人通过精明投资皮革、人类生长激素或精神活性药物而发家致富。你以俱乐部为中心举办了一场奴隶服务博览会，你的奴隶们充当迎宾，热切地确保来访名流的一切细小需求都得到充分满足。这场活动展现出的乐观前景<span class="green">改善了${V.arcologies[0].name}的商业前景</span>，甚至<span class="reputation inc">也为你个人增光。</span>`;
		}
	}
};
