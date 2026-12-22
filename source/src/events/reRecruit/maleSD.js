App.Events.recMaleSD = class recMaleSD extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.seeDicks !== 0,
		];
	}

	get eventName() {
		return "男性债务出售";
	}

	execute(node) {
		const slave = makeSlave();
		const {
			He, His,
			he, his, him
		} = getPronouns(slave);
		let r = [];

		r.push(`你的办公桌提示有一份拱顶城市安全局的报告需要你立即关注。事实证明，一些相当自由派的学生来自`);
		if (slave.actualAge >= 18) {
			r.push(`a college`);
		} else if (slave.actualAge >= 14) {
			r.push(`一所高中`);
		} else if (slave.actualAge >= 11) {
			r.push(`一所初中`);
		} else {
			r.push(`一所小学`);
		}
		r.push(`在你的拱顶城市里，他们今天早些时候在距其机构往上数层的金融区领导了一场声势浩大的抗议。似乎是为了反对奴隶制、支持环保主义，或者你略过没读的某些其他废话。真正有趣的是抗议期间发生的事。抗议者与一些反抗议者之间变得极端失控——而且在某个时刻，石头开始飞来飞去，砸在脸上、身上，血肉模糊，惨叫此起彼伏……如果不是一位显赫居民的复古跑车恰好停在同一条街上，这一切几乎不值一提。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`一辆引擎盖凹陷、挡风玻璃碎裂的车之后，有人可摊上大麻烦了。你的生态建筑中无处不在的摄像头监控，轻易就追踪到那块石头，并锁定扔石头的人——一个相貌英俊、肌肉结实的年轻男子，他立刻被捕，如今正关在拘留所里等待判决。${him}被登记收押的视频——包括一次彻底的脱衣搜查（因为所有警官都一致认为${he}“肯定藏了什么东西”）——确实让你不禁想到，这家伙若经过一些训练，再或许动点手术，彻底重塑${his}的女性特征，作为奴隶会有多大的潜力。你想象着那具被剥得一丝不挂的身体，肌肤在灯光下泛着光泽，被警官们粗暴地翻来覆去检查，仿佛那是一块等待被驯服的肉。你甚至可以看见手术刀划过那具身体，将那些坚硬的线条一点点软化，让那张脸变得柔美，让那双眼睛更加温顺，而那具身体，最终彻底沦为你的玩物。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`考虑到对一辆昂贵经典车造成的损坏以及${his}银行账户里微薄的余额，这名学生肯定要被奴役了。${he}或任何与${him}有关的人都拿不出这笔钱。这一切都给你留下了机会……车主还没见过被捕的学生，所以你可以设想去找他，把这个年轻人的债务从他手里买下来。最好快点，否则车主可能干脆选择自己留下这个很有前途的奴隶。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(App.UI.DOM.makeElement("span", `${His} 的债务需要花费 ${cashFormat(5000)} 来还清，加上通常的 ${cashFormat(1000)} 登记费，之后还可以选择把 ${him} 培养成令人满意的鸡巴女孩。或者，你也可以买下 ${him}，稍加遥控手术就能卖出一个新造的鸡巴女孩。`, "note"));

		App.Events.addParagraph(node, r);
		const contractCost = 6000;
		const cost = slaveCost(slave) - contractCost;
		const responses = [];
		if (V.cash >= contractCost) {
			responses.push(new App.Events.Result(`奴役 ${him}`, enslave));
			responses.push(new App.Events.Result(`奴役${him}并安排立即进行女性化手术`, feminize));
		} else {
			responses.push(new App.Events.Result(null, null, `你缺乏奴役${him}所需的资金`));
		}
		responses.push(new App.Events.Result(`立即卖掉${him}`, sell, `这将带来${cashFormat(cost)}`));

		node.append(App.Desc.longSlave(slave, {market: "generic"}));

		App.Events.addResponses(node, responses);

		function enslave() {
			const el = new DocumentFragment();
			let r = [];
			cashX(forceNeg(contractCost), "slaveTransfer", slave);
			r.push(`你联系那位富有的居民，为给他带来的不便致歉，并提出由你亲自“处理”此事。他乐于省去麻烦，几乎没多想就同意了，于是那位不幸学生的债务转到了你名下。你前往关押${he}的警卫站，告诉那个年轻人${he}马上就能出狱。${He}配合采集并登记了${his}的生物识别信息，直到后来才意识到这不是为了释放，而是要把${him}登记为奴隶。${his}震惊且眼中含泪，${he}愤怒地试图反抗，却被你的守卫制服，拖去了奴隶住所。`);
			App.Events.addNode(el, r);
			el.appendChild(App.UI.newSlaveIntro(slave));
			return el;
		}

		function feminize() {
			const node = new DocumentFragment();
			let r = [];
			cashX(forceNeg(contractCost), "slaveTransfer", slave);
			r.push(`你联系那位富有的居民，为给他带来的不便致歉，并提出由你亲自“处理”此事。他乐于省去麻烦，几乎没多想就同意了，于是那位不幸学生的债务转到了你名下。你前往关押他的警卫站，告诉那个年轻人${he}马上就能出狱。${He}配合采集并登记了他的生物识别信息，直到后来才意识到这不是为了释放，而是要把${him}登记为奴隶。${his}震惊且眼中含泪，${he}愤怒地试图反抗，却被你的守卫制服，拖去了偏僻的手术室。在那之后，没过多久，你的奴隶区里就多了一个漂亮的扶她。`);
			App.Events.addNode(node, r);
			slave.faceImplant = 15;
			slave.face = Math.clamp(slave.face + slave.faceImplant, -100, 100);
			slave.faceShape = "normal";
			surgeryDamage(slave, 10);
			slave.devotion = Math.clamp(slave.devotion - 5, -100, 100);
			slave.trust = Math.clamp(slave.trust - 10, -100, 100);
			node.appendChild(App.UI.newSlaveIntro(slave));
			return node;
		}

		function sell() {
			const el = new DocumentFragment();
			let r = [];
			cashX(cost, "slaveTransfer");
			r.push(`你联系那位富有的居民，为给他带来的不便致歉，并提出由你亲自“处理”此事。他乐于省去麻烦，几乎没多想就同意了，于是那位不幸学生的债务转到了你名下。你前往关押他的警卫站，告诉那个年轻人${he}马上就能出狱。${He}配合采集并登记了${his}的生物识别信息，直到后来才意识到这不是为了释放，而是要把${him}登记为奴隶。${his}震惊且眼中含泪，${he}愤怒地试图反抗，却被你的守卫制服，拖去了偏僻的手术室。没过多久，这名学生就被送到了你卖${him}给的那位奴隶经纪人的办公室。`);
			App.Events.addNode(el, r);
			return el;
		}

		function makeSlave() {
			const slave = GenerateNewSlave("XY", {
				minAge: 13, maxAge: 20, disableDisability: 1, race: "nonslave"
			});
			generateSalonModifications(slave);
			slave.origin = "$He在一次学生抗议中损坏他人财物而欠了债，你买断了$his的债务。";
			slave.devotion = random(-30, -5);
			slave.trust = random(-25, -5);
			setHealth(slave, jsRandom(20, 40), undefined, undefined, undefined, 10);
			slave.face = random(5, 45);
			slave.skill.vaginal = 0;
			slave.skill.anal = random(0, 40);
			slave.skill.oral = random(0, 40);
			slave.skill.penetrative = jsRandom(0, 65);
			slave.skill.whoring = 0;
			slave.boobs = 150;
			slave.vagina = -1;
			slave.labia = 0;
			slave.ovaries = 0;
			slave.preg = 0;
			slave.anus = random(0, 1);
			slave.dick = random(3, 5);
			slave.balls = random(2, 4);
			slave.scrotum = slave.balls;
			slave.weight = 0;
			slave.muscles = 50;
			slave.intelligence = random(15, 90);
			slave.intelligenceImplant = 15;
			slave.teeth = "normal";
			slave.career = "a student";
			slave.behavioralFlaw = "liberated";
			return slave;
		}
	}
};
