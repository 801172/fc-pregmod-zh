App.Events.REBrothelFunction = class REBrothelFunction extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => App.Entity.facilities.brothel.employeesIDs().size > 5,
		];
	}

	execute(node) {
		const largeCash = 10000;
		const mediumCash = 2000;
		const smallCash = 1000;

		const brothelNameCaps = capFirstChar(V.brothelName);

		App.Events.addParagraph(node, [
			`${brothelNameCaps} 是 ${V.arcologies[0].name} 中一家声誉良好的场所，是你弧形都市中性生活的重要基石。鉴于其地位，你经常收到一些请求，希望租用你的妓院用于各种活动。在这一天，${V.assistant.name} 向你展示了一些潜在的客户供你选择。鉴于 ${brothelNameCaps} 在弧形都市性产业中的重要性，此时接受超过一个请求显然是不明智的。`
		]);
		App.Events.addParagraph(node, [
			`一封请求信送到了你手上，信封上印着另一位弧形都市所有者的标志。她详细描述了她丈夫对你这里妓女的偏爱——那些勤劳、顺从、肌肤白皙、身材丰腴的妓女，他每次出差到你的弧形都市时都会光顾她们，甚至在她们身上发泄自己对其他事务的不满与欲望。然而，最近这些放纵的行径已经让她的丈夫分心，影响了他的工作表现。因此，她决定亲自派遣他前往你的弧形都市执行一项任务，这项任务必须完美无缺、万无一失。为了确保任务的顺利进行，她恳求你——为了与另一位弧形都市所有者的团结，也为了她丈夫的事业——在某一天关闭你的妓院，让那些妓女暂时停止接待客人，接受特别的训练与准备。作为回报，她将支付你一笔巨大的金额：${cashFormat(largeCash)}。`
		]);
		App.Events.addParagraph(node, [
			`又一份收购你妓院的报价以一段诡异的视频通话形式出现。视频来自你穹顶都市中一位臭名昭著的风流情圣，他专门勾引有权有势的知名女性市民。事实上，这段录像是从其中一位颇具影响力的女士的卧室里偷拍的，这位卡萨诺瓦用压低的嗓音，几乎在耳语般地说明自己的请求，而他那富有的女主人则毫不知情地在背景中来回走动，赤裸的双脚踩在地毯上，发出柔软的摩擦声。他解释说，自己终于准备放下这身皮囊，结束放荡不羁、纵情声色的日子，但他希望能通过在 ${V.brothelName} 耽溺一整天——在那座地方，他渴望被彻底掏空，被彻底享用，直到他体内的每一滴精液都被榨干，直到他再也无法动弹，只余下残破的躯壳，被丢弃在那片奢华的废墟之中。`
		]);
		App.Events.addParagraph(node, [
			`这些请求中的最后一个以一封信件的形式到来，信上盖着一个显赫生态建筑家族的徽章。这个家族的长子——你一直认为他是个仗着父母势力而肆意妄为的纨绔子弟——即将年满成年。应他的要求，他的父母已经联系了你，希望预订你的妓院一整天，让他以真正自由城市的方式成为一个男人——在成堆蠕动、扭动的肉体之间，在放纵和淫秽的狂欢中，完成他人生中第一次真正的性启蒙。`
		]);

		App.Events.addResponses(node, [
			new App.Events.Result(`默许生态建筑所有者的请求`, arcOwner, `这将为你赚取${cashFormat(largeCash)}`),
			new App.Events.Result(`为这位风流成性的浪子举办一场体面的退休送别`, rake, `这将为你赚取${cashFormat(mediumCash)}`),
			new App.Events.Result(`以Free Cities的风格欢迎这个男孩步入成年`, boy, `这将为你赚取${cashFormat(smallCash)}`)
		]);

		/** @returns {DocumentFragment} */
		function arcOwner() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`虽然你关闭 ${brothelNameCaps}一天，但这对辛苦工作的妓院奴隶来说远非休息日。在没有妓院这一方便的性服务销售中心的情况下，你将她们分散到街头，以传统的方式出售她们的身体。到了一天结束时，你收到了来自其他弧形城市所有者的一条简短的感谢信息，而你的妓女们 <span class="devotion inc">则欣赏这次在街上伸展双腿的机会</span>，以改变一下节奏。`);
			for (const slave of getSlaves().filter(s => s.assignment === Job.BROTHEL).values()) {
				slave.devotion += 4;
			}
			cashX(largeCash, "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}

		/** @returns {DocumentFragment} */
		function rake() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`虽然他是一名公民，但这位连续不断的诱惑者可能在象征性的床柱上留下的刻痕，甚至比你最年长的奴隶还要多。虽然你无法亲眼目睹他掌握性技艺的高超技巧，但每天结束时，你的每一个奴隶脸上都洋溢着梦幻般的疲惫与满足神情，这已经说明了一切。的确，所有在妓院中从事卖淫工作、还有提升空间的奴隶<span class="skill inc">都从他娴熟的性交技巧中学习，</span>而即使那些从他身上学不到任何东西的奴隶<span class="devotion inc">也能从他们性交的激烈程度中获得自信。</span>`);
			for (const slave of getSlaves().filter(s => s.assignment === Job.BROTHEL).values()) {
				if (slave.skill.whoring < 100) {
					slave.skill.whoring += 10;
				} else {
					slave.devotion += 4;
				}
				if (canDoVaginal(slave) && canDoAnal(slave)) {
					actX(slave, "vaginal", 3);
					actX(slave, "anal", 3);
				} else if (canDoAnal(slave)) {
					actX(slave, "anal", 5);
				} else {
					actX(slave, "oral", 10);
				}
			}
			cashX(mediumCash, "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}

		/** @returns {DocumentFragment} */
		function boy() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`尽管他昨日还是个男孩，但没有人能说这位新晋成年的男子在步入成年时没有展现出令人钦佩的热情和阳刚之气，尽管他在一般技巧方面略显不足。然而，任何能够一路贯穿整个妓院的性奴并成功返回的男子，显然足以承担 ${V.arcologies[0].name} 公民的头衔。这位少年以如此壮观的方式步入成年，他的故事迅速传播，并在 <span class="reputation inc"> 公众舆论的法庭中赢得了良好的反响，</span> 许多市民都回忆起自己年满成年的经历。然而，他一生的放纵和娇惯使这位新公民无法理解被拒绝的概念——毕竟，你的奴隶妓女们也无法拒绝他。他粗暴的对待使你的可怜奴隶妓女 <span class="health dec"> 受伤 </span>，因他那残酷自私的爱抚。`);
			for (const slave of getSlaves().filter(s => s.assignment === Job.BROTHEL).values()) {
				healthDamage(slave, 5);
				if (canDoVaginal(slave) && canDoAnal(slave)) {
					actX(slave, "vaginal");
					actX(slave, "anal");
				} else if (canDoAnal(slave)) {
					actX(slave, "anal", 2);
				} else {
					actX(slave, "oral", 4);
				}
			}
			cashX(smallCash, "event");
			repX(2500, "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
