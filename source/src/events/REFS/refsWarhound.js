App.Events.refsWarhound = class refsWarhound extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.arcologies[0].FSNeoImperialist > random(25, 100) || (V.debugMode > 0 && V.debugModeEventSelection > 0),
		];
	}

	execute(node) {
		const slave = GenerateNewSlave(null, {minAge: 16, maxAge: 24, disableDisability: 1});

		slave.career = "a child soldier";
		slave.muscles = random(50, 75);
		if (slave.weight > 130) {
			slave.weight -= 100;
			slave.waist = random(-10, 50);
		}
		applyMindbroken(slave, -100);
		slave.tailShape = jsEither(["dog", "wolf", "jackal", "cat", "leopard", "tiger", "jaguar", "lion"]);
		switch (slave.tailShape) {
			case "dog":
				slave.earT = "dog";
				slave.origin = "你不知道在$he被帝国商人绑架、改造成一个半机械的、精神崩溃的战争野兽并卖给你之前，$he是什么样子。现在，$he只有在对你忠诚顺从时，才会直接向$his的大脑接收正面刺激；而当你命令$him攻击时，$him会接收到一连串暴力影像。$he有一组类似犬类的先进假肢，使$him像犬类一样四足行走，而不是像普通人那样双足行走。这些犬类肢体拥有可伸缩的爪子，能够刺穿钢板，并提供惊人的速度和机动性。";
				configureLimbs(slave, "all", 10);
				break;
			case "wolf":
				slave.earT = "wolf";
				slave.origin = "你不知道在$he被帝国商人绑架、改造成一个半机械的、精神崩溃的战争野兽并卖给你之前，$he是什么样子。现在，$he只有在对你忠诚顺从时，才会直接向$his的大脑接收正面刺激；而当你命令$him攻击时，$him会接收到一连串暴力影像。$he有一组类似犬类的先进假肢，使$him像犬类一样四足行走，而不是像普通人那样双足行走。这些犬类肢体拥有可伸缩的爪子，能够刺穿钢板，并提供惊人的速度和机动性。";
				configureLimbs(slave, "all", 10);
				break;
			case "jackal":
				slave.earT = "jackal";
				slave.origin = "你不知道在$he被帝国商人绑架、改造成一个半机械的、精神崩溃的战争野兽并卖给你之前，$he是什么样子。现在，$he只有在对你忠诚顺从时，才会直接向$his的大脑接收正面刺激；而当你命令$him攻击时，$him会接收到一连串暴力影像。$he有一组类似犬类的先进假肢，使$him像犬类一样四足行走，而不是像普通人那样双足行走。这些犬类肢体拥有可伸缩的爪子，能够刺穿钢板，并提供惊人的速度和机动性。";
				configureLimbs(slave, "all", 10);
				break;
			case "cat":
				slave.earT = "cat";
				slave.origin = "你不知道 $he 在 $he 被帝国商人绑架、改造成半机械、心智崩坏的战争野兽并卖给你之前是什么。现在，$he 只有在忠于并服从你时，才会直接接收到作用于 $his 大脑的正向刺激；而当你命令 $him 攻击时，则会接收到一连串暴力影像。$he 拥有一套类似猫科动物的先进义肢，使 $him 成为四足动物，而不是像普通人那样双足行走。这些猫科肢体带有可伸缩的爪子，能够刺穿钢板，并提供惊人的速度与机动性。";
				configureLimbs(slave, "all", 9);
				break;
			case "leopard":
				slave.earT = "leopard";
				slave.origin = "你不知道 $he 在 $he 被帝国商人绑架、改造成半机械、心智崩坏的战争野兽并卖给你之前是什么。现在，$he 只有在忠于并服从你时，才会直接接收到作用于 $his 大脑的正向刺激；而当你命令 $him 攻击时，则会接收到一连串暴力影像。$he 拥有一套类似猫科动物的先进义肢，使 $him 成为四足动物，而不是像普通人那样双足行走。这些猫科肢体带有可伸缩的爪子，能够刺穿钢板，并提供惊人的速度与机动性。";
				configureLimbs(slave, "all", 9);
				break;
			case "tiger":
				slave.earT = "tiger";
				slave.origin = "你不知道 $he 在 $he 被帝国商人绑架、改造成半机械、心智崩坏的战争野兽并卖给你之前是什么。现在，$he 只有在忠于并服从你时，才会直接接收到作用于 $his 大脑的正向刺激；而当你命令 $him 攻击时，则会接收到一连串暴力影像。$he 拥有一套类似猫科动物的先进义肢，使 $him 成为四足动物，而不是像普通人那样双足行走。这些猫科肢体带有可伸缩的爪子，能够刺穿钢板，并提供惊人的速度与机动性。";
				configureLimbs(slave, "all", 9);
				break;
			case "jaguar":
				slave.earT = "jaguar";
				slave.origin = "你不知道 $he 在 $he 被帝国商人绑架、改造成半机械、心智崩坏的战争野兽并卖给你之前是什么。现在，$he 只有在忠于并服从你时，才会直接接收到作用于 $his 大脑的正向刺激；而当你命令 $him 攻击时，则会接收到一连串暴力影像。$he 拥有一套类似猫科动物的先进义肢，使 $him 成为四足动物，而不是像普通人那样双足行走。这些猫科肢体带有可伸缩的爪子，能够刺穿钢板，并提供惊人的速度与机动性。";
				configureLimbs(slave, "all", 9);
				break;
			case "lion":
				slave.earT = "lion";
				slave.origin = "你不知道 $he 在 $he 被帝国商人绑架、改造成半机械、心智崩坏的战争野兽并卖给你之前是什么。现在，$he 只有在忠于并服从你时，才会直接接收到作用于 $his 大脑的正向刺激；而当你命令 $him 攻击时，则会接收到一连串暴力影像。$he 拥有一套类似猫科动物的先进义肢，使 $him 成为四足动物，而不是像普通人那样双足行走。这些猫科肢体带有可伸缩的爪子，能够刺穿钢板，并提供惊人的速度与机动性。";
				configureLimbs(slave, "all", 9);
				break;
		}
		slave.teeth = "pointy";
		slave.earImplant = 1;
		slave.tailColor = slave.hColor;
		slave.earTColor = slave.hColor;
		slave.face = random(-25, 50);
		slave.preg = 0;
		slave.contraceptives = 1;
		slave.collar = "tight steel";
		slave.canRecruit = 0;
		slave.custom.tattoo = `$He 的 $his 脖子上有一个条形码，其上方纹着你的生态建筑的帝国徽记。`;
		setHealth(slave, jsRandom(30, 60), 0, 0, 0, 0);

		const {
			He,
			he, his, him, girl
		} = getPronouns(slave);

		App.Events.drawEventArt(node, slave);

		App.Events.addParagraph(node, [`帝国集市无论白天黑夜都喧闹而充满活力，即便在深夜也弥漫着面对面交易的不绝噪声。今天你走在集市中，十几种不同的奇物同时吸引着你的眼、鼻、耳，烤肉的香味和某家拥挤角落里商店陈列的闪亮旧世界新款时装让你分心。但一位格外不寻常的商人和他的货物立刻抓住了你的注意，在常年出售的琐碎小玩意中脱颖而出——一个胖乎乎、面带笑容的男人守着一个色彩缤纷的露天摊位，一只手攥着系在紧绷钢项圈上的牵绳，把一只明显经过赛博格强化的四足兽${girl}留在身旁。`]);

		App.Events.addParagraph(node, [`当你走近时，那个肥胖的商人深深鞠躬，仍然紧握着那条粗重的皮绳，手指因用力而泛白。“啊，您的殿下！”商人用尖锐、沙哑的声音低语，他臃肿的脸几乎贴到你的脸上，鼻尖几乎蹭到你的下巴。“我没想到会有如此尊贵的访客光临我的破旧摊位，但您一定会从我的货物中获得丰厚的回报。”你指着被拴在绳子另一端的 ${girl}，那家伙被锁链束缚着，浑身布满金属部件与机械关节，看起来像是某种被改造过的野兽——${girl}。你眯起眼睛，用脚尖踢了踢他僵硬的膝盖，低声问道：“这是什么玩意儿？你打算怎么处置 ${he}？”`]);

		App.Events.addParagraph(node, [`"${He}是一只战争兽，陛下。一个普通的罪犯，一个来自旧世界的肮脏废物，如今因我们新技术的奇迹而获得了新的生命意义。现在，曾经的街头老鼠，生活中唯一的乐趣就是服从${his}主人——你和我——的意志，这得益于植入${his}脑中的装置，它抑制了所有功能，只留下服从的愉悦感，当${he}服从时，${him}体内就会充满血清素和其他类似化学物质。" 胖胖的商人粗暴地拽了拽绳子，"战争兽"发出一声呜咽，然后翻过${his}的背，谦卑地展示出${his}干净、裸露的生殖器。"不要被${his}对你表现出的顺从所迷惑，我的陛下。只需对敌人做个手势，低声下达命令，${he}就会用牙齿和利爪撕碎千军万马来保护你。而且，${he}只需区区两万信用点，就可归你所有，专为${V.arcologies[0].name}无可争议的主人量身定做！"`]);

		const enormousCash = 20000;
		const choices = [];
		if (V.cash >= enormousCash) {
			choices.push(new App.Events.Result(`买下战兽`, buy, `Costs ${cashFormat(enormousCash)}`));
		}

		choices.push(new App.Events.Result(`拒绝商人的提议`, refuse));

		App.Events.addResponses(node, choices);

		function buy() {
			cashX(forceNeg(enormousCash), "slaveTransfer", slave);
			return [
				`你向商人点头，毫不犹豫地将钱电子转账给他。那个肥胖的男子高兴得双手合十，然后将那条冰冷的项圈递给你，嘴角挂着蛇般阴险的笑容。“哦，而且我们还没给${him}取名字，我的殿下——请随意叫${him}你想叫的任何名字。好好享受你的新宠物吧！”，`,
				App.UI.newSlaveIntro(slave)
			];
		}

		function refuse() {
			return `商人满不在乎地耸了耸肥胖的肩膀，笑容一秒也没动摇。“啊，那是您的损失，我的大人。这些畜生很受欢迎，我怀疑${he}到今晚就不会还在这里了。不过也许下次吧，嗯？总有更多阴沟垃圾可以抓……”`;
		}
	}
};
