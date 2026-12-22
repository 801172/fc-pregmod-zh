App.Events.recGangLeader = class recGangLeader extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.seeDicks !== 0
		];
	}

	get eventName() {
		return "帮派首领";
	}

	execute(node) {
		const slave = makeSlave();
		const {
			He,
			he, his, him,
		} = getPronouns(slave);
		const {womanP} = getPronouns(V.PC).appendSuffix("P");
		let r = [];

		r.push(`你的办公桌弹出一条视频消息，来源极为……令人垂涎。它来自你生态建筑下层的一个小帮派——或者现在已经不再是小帮派了，因为一个弹窗告诉你，就在不到一小时前，他们刚刚发动了一场血腥的夺权。你不禁好奇，他们到底想要什么，于是接下了这通电话。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`屏幕上出现一个看起来满脸凶相的男人，全身布满狰狞的纹身，穿着一件破旧的无袖背心，满脸不屑地点头示意，似乎早已认出你。“嘿，老大-${(V.PC.customTitle) ? V.PC.customTitle : womanP}！只是打电话来表示一下敬意。那些在这片区域偷懒赖着不走的软脚虾混混，现在不会再打扰你了……我们已经把他们给收拾得服服帖帖，连骨头渣都不剩。现在这儿全是安分守己的老实人——所以你不用再派你的那些保安打手来这儿查我们了，懂吗？”你的助手冷笑着摊开一叠文件，上面密密麻麻地列出了这帮人犯下的种种罪行，以及他们刚刚接手的其他产业的估算。没什么特别出格的地方，毕竟在这个混乱的世界，你还有更严重的问题要担心。建议是保持观察，但基本上可以无视他们。你随意地抬起手指，轻轻一弹，便表示了确认。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`二十五层的新帮派头目清了清嗓子，继续说道, "But that's not all; 我们给你带了点贡品。" 他挥了挥手，让出地方给两个肌肉发达的壮汉，他们抬着另一个昏迷不醒的男人 — easily recognizable from ${his} muscled build and numerous tattoos as a hardened criminal. The face-recognition software tells you ${he} 就是那个区域如今已被推翻的黑帮老大。 "Everyone knows what fun things you do with your slaves, so we thought it'd fit for this guy. Gonna throw ${him} 待会儿塞进电梯送上去，行吧？ If you make ${him} into a proper brainless slut, you'll have quite a few guys standing in line to have a go. And well, ${he}'d make a capable gladiator in a pit fight too. Have fun with the bastard."`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`信号突然中断，仅仅片刻之后，你的助手就标记出一部正在上行的电梯，里面有一名需要医疗救治的人。远程手术的规划界面预判了你的意愿，立刻打开，并列出针对该罪犯女性化面容的可用选项，若你有此意。`);

		App.Events.addParagraph(node, r);

		node.append(App.Desc.longSlave(slave, {market: "generic"}));

		const contractCost = 1000;
		const cost = slaveCost(slave) - contractCost;
		const responses = [];
		if (V.cash >= contractCost) {
			responses.push(new App.Events.Result(`奴役 ${him}`, enslave));
			responses.push(new App.Events.Result(`奴役${him}并安排立即进行女性化手术`, feminize));
		} else {
			responses.push(new App.Events.Result(null, null, `你缺乏奴役${him}所需的资金`));
		}
		responses.push(new App.Events.Result(`立即卖掉${him}`, sell, `这将带来${cashFormat(cost)}`));

		App.Events.addResponses(node, responses);

		function enslave() {
			const el = new DocumentFragment();
			let r = [];
			cashX(forceNeg(contractCost), "slaveTransfer", slave);
			r.push(`你打开语音链路，叫来两名保安在电梯旁等候，并把你新得的财产带到`);
			if (V.clinic > 0) {
				r.push(`${V.clinicName}`);
			} else {
				r.push(`远程手术`);
			}
			r.push(`for treatment; ${his} usurpers banged ${him} up pretty effectively. By the time ${he} 在手术和快速治疗结束后醒来时，奴役的法律手续已经办完，你名下又多了一名登记为财产的奴隶。 ${He} 当然对……感到惊恐又愤怒 ${his} enslavement; when you show ${him} the feminine face ${he} could have woken up with, ${he} redoubles ${his} 咆哮着大发雷霆，但你能从……的姿态中察觉到一种被震慑的恐惧 ${his} broad shoulders and square jaw as ${he} 意识到你对……有多大的控制权 ${him} 现在。`);
			App.Events.addNode(el, r);
			el.appendChild(App.UI.newSlaveIntro(slave));
			return el;
		}

		function feminize() {
			const node = new DocumentFragment();
			let r = [];
			cashX(forceNeg(contractCost), "slaveTransfer", slave);
			r.push(`你打开语音链路，召来两名保安在电梯处等候，并让人把你的新财产押送到远程手术室。你在设置界面里摆弄各种滑块和按钮，玩弄着那些控制人体改造的选项，直到满意为止，然后让机器开始将那个男人彻底改造成一个五官讨喜的新扶她。当 ${he} 在手术和快速愈合治疗后从麻醉中苏醒时，奴役所需的法律程序也已经全部完成，你又多了一个被正式登记为你的私有财产的奴隶。当然，${he} 对你自然是又惊恐又愤怒；原本属于那个健壮年轻男子的方下巴，如今已被彻底重塑成一张明显女性化的脸，生气时那张脸红扑扑的，带着几分娇艳，甚至显得格外可爱。而 ${him} 的其余部分依然宽肩、肌肉发达，那些纹身清晰可见，阴茎也依旧尺寸可观——不过，如果你愿意，之后随时可以再动手术，将那玩意儿彻底抹去，换成你想要的任何东西。`);
			slave.origin = "$He曾是你生态建筑下层一个帮派的（男性）首领，直到$he被推翻，并被一个希望看到$him被剥夺$his男性气概的敌对帮派当作‘贡品’送给了你。";
			slave.faceImplant = 15;
			slave.face = Math.clamp(slave.face + slave.faceImplant, -100, 100);
			slave.faceShape = "normal";
			surgeryDamage(slave, 10);
			slave.devotion = Math.clamp(slave.devotion - 5, -100, 100);
			slave.trust = Math.clamp(slave.trust - 10, -100, 100);
			App.Events.addNode(node, r);
			node.appendChild(App.UI.newSlaveIntro(slave));
			return node;
		}


		function sell() {
			const el = new DocumentFragment();
			let r = [];
			cashX(cost, "slaveTransfer");
			r.push(`打开语音链接，你叫来两名保安在电梯处等候，并让你的新财产被送到远程手术室。在兴致勃勃地摆弄了其设置中的各种滑块和按钮一会儿后，你让机器开始把这个男人改造成一个拥有令人愉悦特征组合的新扶她。等 ${he} 在手术和快速治疗之后醒来时，奴役的法律手续也已完成，让你又多了一个登记为你财产的奴隶。当然，${he} 对你感到惊恐和愤怒，这是人之常情，但当一名采购代理出现，要带走 ${him} 时，真正降临的恐惧与此相比根本不算什么。`);
			App.Events.addNode(el, r);
			return el;
		}

		function makeSlave() {
			const slave = GenerateNewSlave("XY", {minAge: 17, maxAge: 25, disableDisability: 1});
			generateSalonModifications(slave);
			slave.origin = "$He曾是你生态建筑下层一个帮派的首领，直到$he被敌对帮派推翻，并作为“贡品”交给了你。";
			slave.devotion = random(-70, -40);
			slave.trust = random(-20, -5);
			setHealth(slave, jsRandom(0, 20));
			slave.faceShape = "masculine";
			slave.skill.anal = 0;
			slave.skill.oral = 0;
			slave.skill.whoring = 0;
			slave.skill.combat = 40;
			slave.hLength = random(10, 30);
			slave.boobs = 150;
			slave.vagina = -1;
			slave.clit = 0;
			slave.ovaries = 0;
			slave.preg = 0;
			slave.dick = random(3, 5);
			slave.balls = random(2, 4);
			slave.scrotum = slave.balls;
			slave.anus = 0;
			slave.weight = 0;
			slave.muscles = 50;
			slave.shoulders = Math.max(slave.shoulders, 1);
			slave.career = "a criminal";
			slave.sexualFlaw = "hates oral";
			slave.behavioralFlaw = "arrogant";
			slave.piercing.tongue.weight = 1;
			slave.piercing.eyebrow.weight = 1;
			slave.custom.tattoo = "$He在$his左眼下方纹了一滴泪。";
			return slave;
		}
	}
};
