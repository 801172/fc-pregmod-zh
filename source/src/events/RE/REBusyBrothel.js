App.Events.REBusyBrothel = class REBusyBrothel extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => App.Entity.facilities.brothel.employeesIDs().size > 3
		];
	}

	execute(node) {
		App.Events.addParagraph(node, [`${capFirstChar(V.brothelName)}人员充足，全天24小时进行繁忙的皮肉生意。自由城市里有如此多的性奴隶，妓院在性景观中占据着一个功能性的、近乎机械的部分。自由公民，有时甚至受宠的奴隶，会光顾妓院，从可选的“货品”中挑选，纾解性需求，然后离开。情感、陪伴和情绪需求则可在别处获得。`]);
		App.Events.addParagraph(node, [`当然，${V.brothelName} 是生态建筑中同类场所里最好的一家。光顾它的市民可以期待得到技艺娴熟的奴隶的悉心照料。商品的品质、交付的效率，以及场所的清洁与声誉 <span class="reputation inc">都为你增光不少，</span>以至于你可以通过多种方式利用这繁荣的性交易。`]);

		repX(500, "event");

		App.Events.addResponses(node, [
			new App.Events.Result("给这些勤劳的妓女一个休息日作为惊喜", rest, `这将花费 ${cashFormat(1000)}`),
			new App.Events.Result("雇一名专业妓女来传授技巧", lessons, `这将花费 ${cashFormat(2000)}`),
			new App.Events.Result("取消一上午的价格以推广妓院", promote, `这将花费 ${cashFormat(2000)}`),
		]);

		/** @returns {string} */
		function rest() {
			cashX(-1000, "event");
			for (const slave of getSlaves().filter(s => s.assignment === Job.BROTHEL).values()) {
				slave.devotion += 4;
				slave.health.tired = 0;
			}
			return `流水线式性交易的问题在于，它往往会摧毁任何亲密感或乐趣。因此，你做一些简单的准备，关闭妓院一天，雇佣一些自由职业者来顶替。所有你的奴隶妓女都被允许睡懒觉，然后和你一起玩游戏，享受一些轻松的娱乐。奴隶们对你的慷慨感到惊讶，但她们玩得很开心。许多游戏都带有性主题。一天的嬉笑打闹无法完全扭转她们对性交易的功利看法，但她们<span class="devotion inc">感激你的努力。</span>`;
		}

		/** @returns {string} */
		function lessons() {
			cashX(-2000, "event");
			for (const slave of getSlaves().filter(s => s.assignment === Job.BROTHEL).values()) {
				slave.lastWeeksCashIncome += 250;
				slave.lifetimeCashIncome += 250;
				if (slave.skill.whoring < 100) {
					slave.skill.whoring += 10;
				} else {
					slave.devotion += 4;
				}
			}
			return `公民站街女的风光已经过去。少数最聪明的人避免了陷入贫困，要么成了老鸨，要么找到了在为奴隶妓院行业服务的新职业。其中一位正在城里巡回，为奴隶妓女举办讲座，传授她多年的性经验。她的服务不便宜，但很快就明显物有所值。她是一位头发灰白却依然优雅的女人，眼角有深深的鱼尾纹，嗓音带着烟嗓。她不仅是性爱大师，也是一位坚韧老练、经验丰富的女商人。你妓院里所有卖淫技巧还有提升空间的奴隶都<span class="reputation inc">从她的课程中学习，</span>而那些没什么可学的人则<span class="devotion inc">从她的赞扬中获得信心</span>。`;
		}

		/** @returns {string} */
		function promote() {
			repX(1000, "event");
			cashX(-2000, "event");
			for (const slave of getSlaves().filter(s => s.assignment === Job.BROTHEL).values()) {
				healthDamage(slave, 10);
				if (canDoVaginal(slave)) {
					seX(slave, "vaginal", "public", "penetrative", 5);
					if (canDoAnal(slave)) {
						seX(slave, "anal", "public", "penetrative", 5);
					} else {
						seX(slave, "vaginal", "public", "penetrative", 5);
					}
				} else if (canDoAnal(slave)) {
					seX(slave, "anal", "public", "penetrative", 10);
				}
				seX(slave, "oral", "public", "penetrative", 10);
			}
			return `妓院里性交易将免费的消息像野火一样传播开来。为了控制整天进出妓院的人群，必须采取安全措施，尽管随着时间的推移，人群逐渐减少。到上午中旬，所有提供的孔洞都被彻底地fuck过，只有那些热衷于这种事物的人才会留下来。到中午，妓院已经变成了真正的精液污水池，而且味道也像这样。尽管如此，免费的性交易是通往 <span class="reputation inc">公众认可,</span> 的捷径，尽管你确实错过了一个早上的费用。那些可怜的奴隶妓女在如此短的时间内经历了如此多的磨损，已经 <span class="health dec">相当疲惫,</span>。`;
		}
	}
};
