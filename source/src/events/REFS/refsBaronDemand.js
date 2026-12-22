// cSpell:ignore half-assedly

App.Events.refsBaronDemand = class refsBaronDemand extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.arcologies[0].FSNeoImperialist > random(25, 100) || (V.debugMode > 0 && V.debugModeEventSelection > 0),
			() => V.arcologies[0].FSNeoImperialistLaw2 === 1,
		];
	}

	execute(node) {
		const costYes = 8500;
		const costGifts = 2000;

		App.Events.addParagraph(node, [`你的一位男爵向你递来一封措辞优雅却颇为自恃的信，要求你提高他本已极其丰厚的津贴，并允许他在管理自己的生态建筑区时享有更多个人自由。这份请愿似乎得到了其他几位有权势的男爵支持，他们也在上面联名，要求获得类似的好处。`]);

		App.Events.addParagraph(node, [`“我们掌控着这座生态城的每一分每一秒的日常运作，”信中写道，“若没有我们，它将在短短数周内彻底崩塌。因此，你不会觉得我们随信附上的要求有任何不合理之处——为了以您那永生不朽之名，承担这令人战栗的管理与统治重任，我们渴望获得更为广阔的权力与特权，伟大的皇帝……”`]);

		const choices = [];
		if (V.cash >= costYes) {
			choices.push(new App.Events.Result(`接受他们的条件，以示诚意`, accept, `将花费${cashFormat(costYes)}`));
		}
		choices.push(new App.Events.Result(`断然拒绝他们`, refuse));
		if (V.cash >= costGifts) {
			choices.push(new App.Events.Result(`拒绝他们的要求，但用礼物和仪式安抚他们`, gifts, `将花费${cashFormat(costGifts)}`));
		}
		App.Events.addResponses(node, choices);

		function accept() {
			repX(2000, "event");
			cashX(-costYes, "event");
			return `你优雅地接受了男爵们的要求，授予他们若干新的小权利，并进一步提高他们奢华的帝国津贴。不出所料，男爵们对你干脆的接受<span class="reputation inc">欣喜若狂</span>，连续几天对你赞不绝口，然后回去管理他们如今更富裕的辖区——这些财富是以<span class="cash dec">你的国库为代价</span>充实起来的。`;
		}

		function refuse() {
			V.arcologies[0].prosperity -= 3;
			repX(-2000, "event");
			return `你对男爵的请愿一笑置之，并告知他们一切都不会改变，以后若再拿类似的胡言乱语来找你，最好三思。接下来的一个月里，男爵们闷闷不乐、牢骚不断，<span class="prosperity dec">敷衍了事地管理</span>他们的辖区，并<span class="reputation dec">散布恶毒谣言</span>，说你如何“暴虐”地对待你那些无比忠诚的封臣。`;
		}

		function gifts() {
			cashX(-costGifts, "event");
			return `你邀请男爵们到你的顶层公寓参加聚会，在昂贵的葡萄酒和为当晚助兴而带来的外国女奴的陪伴下，当着她们赤裸身体和被鞭打时发出的哀鸣，你冷冷地告诉他们你拒绝了他们的请愿。尽管这些自命不凡的男爵对你的拒绝表现出明显的不满与愤怒，但眼前免费的美酒、肆意享用的女奴，以及她们被撕裂的皮肉与流淌的体液，足以让这些富有的知识分子暂时忘却一切。他们在醉意与欲望中沉沦，尽情地玩弄着那些被锁链束缚的女奴，而“增加男爵特权”的念头，早已在一场醉酒而<span class="cash dec">昂贵</span>的庆祝活动中，被彻底遗忘在血与肉的狂欢中。`;
		}
	}
};
