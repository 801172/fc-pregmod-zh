App.Events.recPunkSissycat = class recPunkSissycat extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.seeDicks !== 0,
			() => V.seeCats !== 0,
			() => V.projectN.techReleased !== 0,
			() => ((V.rep/400) > random(1, 50) || V.cheatMode === 1)
		];
	}

	get eventName() {
		return "Punk Sissycat";
	}

	execute(node) {
		const slave = makeSlave();
		const {He, he, his, him, himself, girl, woman} = getPronouns(slave);
		let r = [];

		r.push(`After having released the Project N technologies to the public, other wealthy elites across the globe have used them to build up their own harems of cat toys, or simply to sell the rare and treasured slavegirls to those with such specific tastes. Owing to the nature of their creation, nearly all catgirls in existence are slaves, and typically only owned by the wealthy and prestigious. However, in some rare cases, catgirls have been made free, released by curious or affectionate owners, or even been born to other free catgirls, and minuscule populations of free catfolk have made their homes in some Free Cities. Unfortunately, they tend to do quite poorly as free citizens.`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`一方面，自由猫通常极其贫穷，她们小社区里的其他猫也同样一贫如洗。另一方面，她们猫科的天性使她们尖酸刻薄、地盘意识强，有时甚至公然好斗，这种作风在自由城市文化中对贫穷公民往往没有好结果。但你自己就是一座生态建筑的女头目，所以这对你来说完全没问题。今天，你的助手通知你，你自己生态建筑中的一名自由猫${girl}公民设法让${himself}惹上了当局的麻烦，这使得${his}这个朋克混蛋可以被廉价且合法地奴役。你靠在办公椅上，随意浏览着事件相关视频：那是生态建筑最贫困街区发生的一起涉及破坏公物和轻微盗窃的小事，因${he}对你的守卫态度傲慢而升级。视频播放到第五分钟时，逮捕警官正让戴着手铐的猫${girl}抬起${his}尾巴，把${his}屁股对准镜头，其中一人还用力捏着一瓣屁股，力道大到让猫${girl}的臀肉在${he}穿着的紧身黑色牛仔裤里鼓出来，挤在他的手指之间。就在你权衡${he}是否值得奴役时，这只朋克猫说了些嘴硬的话，结果第二名警官狠狠一巴掌扇在${his}另一瓣屁股上，让${him}挨了个结实。当${his}的屁股遭到粗暴对待时，${his}裤子前裆那令人难堪地抽动着的鼓起，是表明这只猫其实是“雄性”的唯一真正迹象。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(App.UI.DOM.makeElement("span", `奴役${him}简直轻而易举，真的只是填些文件、走些官僚程序，花费${cashFormat(1500)}而已。${He}长得够漂亮，虽然泼辣、吵闹，而且完全没有被驯服。`, "note"));

		App.Events.addParagraph(node, r);
		const contractCost = 1500;
		const cost = slaveCost(slave) - contractCost;
		const responses = [];
		if (V.cash >= contractCost) {
			responses.push(new App.Events.Result(`Enslave ${him}`, enslave));
		} else {
			responses.push(new App.Events.Result(null, null, `你缺乏奴役${him}所需的资金`));
		}
		responses.push(new App.Events.Result(`Sell ${him} immediately`, sell, `这将带来${cashFormat(cost)}`));

		node.append(App.Desc.longSlave(slave, {market: "generic"}));

		App.Events.addResponses(node, responses);

		function enslave() {
			const el = new DocumentFragment();
			let r = [];
			cashX(forceNeg(contractCost), "slaveTransfer", slave);
			r.push(`你迅速填好文件，将那只低地位猫${girl}'的法定所有权转给你自己，赶在别人注意到抢走这只不幸的猫${girl} up for themselves. Making your way to the local guard station where ${he} 它被关押着，你告诉那个年轻的 ${woman} you're taking ${him} out of jail. Obviously not buying it, ${he} glowers at you as you take ${his} readings and calls you a`);
			r.push(Spoken(slave, `"monkey fucker",`));
			r.push(`在让人把这个多嘴的猫堵上嘴之前，它还在喋喋不休地说着什么系统性的猫压迫和财阀统治。${his}的尖牙咬进你让一名军官塞进${his}嘴里并紧紧铐住的口球，你告诉守卫们把${him}牢牢捆住，直到你卖掉${him}的那名奴隶贩子到来。有一名守卫微笑着说过这是他的荣幸，同时瞥了一眼被捆住的猫奴隶。`);
			App.Events.addNode(el, r);
			el.appendChild(App.UI.newSlaveIntro(slave));
			return el;
		}

		function sell() {
			const el = new DocumentFragment();
			let r = [];
			cashX(cost, "slaveTransfer");
			r.push(`你迅速填好文件，将那只低地位猫${girl}'的法定所有权转给你自己，赶在别人注意到抢走这只不幸的猫${girl} up for themselves. Making your way to the local guard station where ${he} 它被关押着，你告诉那个年轻的 ${woman} you're taking ${him} out of jail. Obviously not buying it, ${he} glowers at you as you take ${his} readings and calls you a`);
			r.push(Spoken(slave, `"monkey fucker",`));
			r.push(`在让人把这个多嘴的猫堵上嘴之前，它还在喋喋不休地说着什么系统性的猫压迫和财阀统治。${his}的尖牙咬进你让一名军官塞进${his}嘴里并紧紧铐住的口球，你告诉守卫们把${him}牢牢捆住，直到你卖掉${him}的那名奴隶贩子到来。有一名守卫微笑着说过这是他的荣幸，同时瞥了一眼被捆住的猫奴隶。`);
			App.Events.addNode(el, r);
			return el;
		}

		function makeSlave() {
			const slave = GenerateNewSlave("XY", {minAge: 18, maxAge: 28, race: "catgirl"});
			slave.origin = `$He曾是一只罕见的自由猫$girl，其猫科天性驱使$him进行小偷小摸和暴力行为，最终让$his失去了自由。`;
			slave.career = "a street thug";
			slave.teeth = "fangs";
			slave.faceShape = "feline";
			slave.devotion = random(-55, -40);
			slave.trust = random(-20, 10);
			slave.earShape = "none";
			slave.earT = "cat";
			slave.earTColor = slave.hColor;
			slave.earTNatural = 1;
			slave.tailShape = "cat";
			slave.tailColor = slave.hColor;
			slave.eye.left.pupil = "catlike";
			slave.eye.right.pupil = "catlike";
			slave.behavioralFlaw = either("bitchy", "arrogant");
			slave.hStyle = "undercut";
			slave.accent = 2;
			return slave;
		}
	}
};
