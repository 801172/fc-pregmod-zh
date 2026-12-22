App.Events.REBusyDairy = class REBusyDairy extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => App.Entity.facilities.dairy.employeesIDs().size > 3,
			() => V.dairyRestraintsSetting < 2
		];
	}

	execute(node) {
		App.Events.addParagraph(node, [`${capFirstChar(V.dairyName)}正稳定地运转着。它出产的高品质产品<span class="reputation inc">为你增光，</span>有一天你视察场地时如此思忖。挤奶器轻柔的气动声与奶牛被挤奶时的低鸣，为这个念头构成了悦耳的陪衬。`]);
		App.Events.addParagraph(node, [`即使使用大剂量的现代药物，人奶牛产出的奶量也实在少得可怜，几乎只能挤出几滴黏稠的液体。这算不上什么经营问题，因为这只不过意味着产品能以高价出售，甚至可以当作稀有珍品来炒作。不过，一些关于如何利用牛奶的更为宏大的设想，比如用它来制作奢华的饮品、或者作为某种仪式中的祭品，不得不等到你有足够多的奶牛产出足够多的奶之后才能付诸实现。`]);

		repX(500, "event");

		const choices = [];
		choices.push(new App.Events.Result("与奶牛们共浴牛奶", share, `这将花费 ${cashFormat(1000)}`));
		if (V.club !== 0) {
			choices.push(new App.Events.Result("向俱乐部添加一天的新鲜牛奶以作宣传", advertise, `这将花费 ${cashFormat(2000)}`));
		}
		if (cumSlaves().length >= 5) {
			choices.push(new App.Events.Result("吸进去，挤出来", cumLoop, `这将花费 ${cashFormat(1000)}`));
		}
		App.Events.addResponses(node, choices);

		/** @returns {string} */
		function share() {
			const dairySlaves = getSlaves().filter(s => s.assignment === Job.DAIRY);
			cashX(-1000, "event");
			for (const slave of dairySlaves.values()) {
				slave.devotion += 4;
				SimpleSexAct.Slaves(slave, dairySlaves.filter(s => s.ID !== slave.ID).randomValue());
				if (slave.actualAge < 24) {
					SimpleSexAct.Player(slave);
				} else {
					if (canDoVaginal(slave)) {
						actX(slave, "vaginal", 1);
					}
					if (slave.dick > 0 && slave.chastityPenis === 0) {
						actX(slave, "penetrative", 1);
					}
				}
				if (slave.boobs > 300) {
					actX(slave, "mammary", 2);
				}
				slave.health.tired = 0;
			}
			return `牛奶在自由城市是一种时尚的皮肤护理方式，许多奶牛都极度迷恋自己的乳房和乳汁，甚至对它们产生病态的执念。当你将她们一一带到一个宽敞的水疗房间，房间中央是一个巨大的浴缸，里面装满了她们新鲜、温热的乳汁时，她们会兴奋地发出咯咯的笑声，眼神中闪烁着狂热的光芒。虽然销售会因此损失一部分收入，但当你沉溺在温暖、浓稠、带着坚果香气的母乳中，身边围绕着无数丰满的乳房，她们中的一些人正用颤抖的手将乳汁倒入浴缸，甚至将乳头浸入其中，激起阵阵泡沫时，你根本无暇顾及那些金钱上的损失。一些年长的奶牛则慵懒地躺在水里，用手指轻轻挤压自己的乳房，让乳汁缓缓流入口中，或是在彼此之间来回摩擦、舔舐，甚至用乳汁涂抹对方的身体，尽情地享受着羞辱与支配的快感。而年轻的奶牛则更加狂热，她们会主动爬上你的身体，用湿润的乳头摩擦你的皮肤，或是跪伏在你面前，将双腿张开，任你插入她们的身体，轮流接受你的侵犯与灌注。无论年长还是年轻，她们都 <span class="devotion inc">渴望并享受着这种充满羞辱与支配的特殊体验。</span>`;
		}

		/** @returns {string} */
		function advertise() {
			cashX(-2000, "event");
			repX(2500, "event");
			return `性爱的景象和声音在穹顶建筑中随处可见。然而，俱乐部的路人却惊讶地发现，某天早上，一个原本正常的宣传你牛奶品牌的屏幕，竟然出现了丰满的乳房，高度正好与头部齐平。广告鼓励任何人尝试免费样品。奴隶们不断轮换，将新鲜的乳房挤进屏幕的缝隙中，供公众吮吸。人们普遍认为 <span class="reputation inc">你的产品是最高品质的</span>，甚至有人询问如果能提高产量，是否可以将你的产品出口到穹顶建筑之外。`;
		}

		/** @returns {string} */
		function cumLoop() {
			repX(5000, "event");
			cashX(-1000, "event");
			return `作为一项促销噱头，你以夸张的声势宣布了一种特殊的实验性牛奶，仅在短时间内以正常价格出售。这种牛奶的独特之处在于，它来自那些几乎只以奴隶精液为食的奶牛，这些奴隶被反复取精，而他们则被强迫大量饮用牛奶，以生产出一种“纯奴隶产品”，从而形成一种残酷的递归关系。营养的残酷现实让这种牛奶难以真正成为什么，但无疑，它是一个 <span class="reputation inc">成功的</span>尝试，用来激起人们的讨论。`;
		}
	}
};
