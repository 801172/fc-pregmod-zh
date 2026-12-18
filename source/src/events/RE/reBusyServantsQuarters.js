App.Events.REBusyServantsQuarters = class REBusyServantsQuarters extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => App.Entity.facilities.servantsQuarters.employeesIDs().size > 3
		];
	}

	execute(node) {
		App.Events.addParagraph(node, [`你的顶层公寓配备了非常充足的仆人。现代建筑的趋势是围绕自动清洁系统来设计。当机器能比任何人更便宜、更彻底地完成除尘、拖地和抛光时，这些工作已不再真正必要。养奴隶做清洁是一种炫耀，而来你住处的人看到一名性奴隶以老方式干活时，常常<span class="reputation inc">既惊讶又欣慰</span>。`]);
		App.Events.addParagraph(node, [`忙碌的仆役区是一座奴隶储备库，几乎可以用来满足你心血来潮的任何念头。`]);

		repX(500, "event");

		App.Events.addResponses(node, [
			new App.Events.Result("与你更受宠的奴隶共用仆役宿舍", share),
		]);

		/** @returns {string} */
		function share() {
			for (const slave of getSlaves().values()) {
				if (slave.assignment !== Job.QUARTER) {
					slave.devotion += 4;
					if (canPenetrate(slave)) {
						actX(slave, "penetrative", 2);
						if (canDoVaginal(slave)) {
							actX(slave, "vaginal", 1);
						} else {
							actX(slave, "penetrative", 1);
						}
					} else if (canDoVaginal(slave)) {
						actX(slave, "vaginal", 2);
						actX(slave, "penetrative", 1);
					} else {
						actX(slave, "penetrative", 3);
					}
				} else {
					slave.devotion -= 5;
					if (canDoVaginal(slave) && slave.vagina > 0) {
						actX(slave, "vaginal");
					} else if (canDoAnal(slave) && slave.anus > 0) {
						actX(slave, "anal");
					}
					actX(slave, "oral", 5);
				}
			}
			return `仆役住所里那些可怜的奴隶地位几乎比任何人都低，他们自己也清楚这一点。对他们来说不幸的是，他们即将度过一个漫长的周末，并且会异常清楚地体会到这一点。睡眠时间通常几乎不可侵犯；在顶层公寓里，除紧急情况外，只有你被允许叫醒正在睡觉的奴隶。现在可不是这样。你在仆役住所里游荡，随意使用和虐待他们，并鼓励你那些较好的奴隶效仿你。他们很快抓住机会，难得地比某个人优越一次，并互相攀比着对仆役进行性骚扰。她们<span class="devotion inc">很感激</span>能有<span class="devotion dec">目标</span>来发泄心中的挫败。`;
		}
	}
};
