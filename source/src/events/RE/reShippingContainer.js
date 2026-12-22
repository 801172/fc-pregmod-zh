App.Events.REShippingContainer = class REShippingContainer extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => minimumSlaveCost(true) > minimumSlaveCost(false),
		];
	}

	get weight() {
		return (V.debugMode && V.debugModeEventSelection) ? 1 : random(0, 1);
	}

	execute(node) {
		let r = [];

		let bonusCash = Math.trunc((V.slaveCostFactor*1000)/100)*100;
		bonusCash = Math.clamp(bonusCash, 500, 1500);

		const newSlaves = [];
		for (let reShip = 0; reShip < 5; reShip++) {
			const slave = GenerateNewSlave((V.seeDicks !== 100) ? "XX" : "XY");
			slave.origin = "$He被人装在一个没有申报的货运集装箱里送到了你的生态建筑。";
			slave.devotion = random(-90, -75);
			slave.trust = -20;
			setHealth(slave, -10, undefined, undefined, undefined, random(50, 100));
			newSlaves.push(slave);
		}
		V.menials += 25;

		r.push(`你收到${V.assistant.name}的警报，说生态建筑底部的货运区正在发生状况。一个货运集装箱抵达了`);
		if (V.terrain === "urban") {
			r.push(`穿过连接弧城与周边城市的交通动脉，`);
		} else if (V.terrain === "rural") {
			r.push(`经由一条穿越自由城周边荒野的交通线路，`);
		} else if (V.terrain === "ravine") {
			r.push(`经由少数几条通往自由城的悬崖道路之一，`);
		} else {
			r.push(`今天早上在码头，`);
		}
		r.push(`没有适当的文件，甚至根本没有任何文件。这在自由城市商业的混乱世界中并不罕见；自动处理系统会扫描此类集装箱以查找危险材料，然后将其放入暂存区，直到事情得以理清。它们在那里会累积费用，而当费用累积到足够多时，你常常能够没收其中的物品。不过，关于这个集装箱有一些不寻常的报告：位于`);
		if (V.terrain === "urban") {
			r.push(`运输区`);
		} else if (V.terrain === "rural") {
			r.push(`转运中心`);
		} else if (V.terrain === "ravine") {
			r.push(`装卸港`);
		} else {
			r.push(`docks`);
		}
		r.push(`有报告称这个特定的容器正在大喊大叫。没有其他紧急事务，你决定亲自处理这种情况。`);

		App.Events.addParagraph(node, r);
		r = [];

		r.push(`路上，${V.assistant.name}向你汇报：一群好奇的人被骚动吸引，正在聚集。你走出电梯时，发现确实如此。人群友善地为你让路，带着人类共有的那种想知道锁着的箱子里有什么的急切，也知道你大概会满足他们的好奇心。你手边就有扫描记录，而且就算之前还不明显，现在也清楚了：集装箱里装满了奴隶。用集装箱把新到的奴隶运到生态建筑完全正常。但当你命令集装箱处理系统强行打开它时，显然这活儿干得很粗劣。集装箱里杂七杂八的奴隶只是被塞在里面，完全没有安全措施。他们的身体被粗暴地塞进狭小的空间，身上布满血迹与伤痕，有些甚至已经奄奄一息，口中不断发出微弱的呻吟。大约有三十人，不过其中大多数，说得客气点，只是做粗活的料。你向${V.assistant.name}确认了你的怀疑：这是企图绕过你的奴隶市场法规偷运奴隶，不过手法差得可笑，根本不可能成功。大概有人指望稍后把他们从扣押区弄出来，然后在黑市上高价卖出。`);

		App.Events.addParagraph(node, r);
		r = [];

		r.push(`眼下，你周围的人群正看着这些无助的人类货物，带着`);
		if (FutureSocieties.isActive('FSDegradationist')) {
			r.push(`毫不掩饰的欲望。`);
		} else if (FutureSocieties.isActive('FSPaternalist')) {
			r.push(`关切，想知道她们中是否有人需要医疗救助，并想让她们对进入的这座生态建筑放心。`);
		} else {
			r.push(`cupidity.`);
		}

		const choices = [];
		choices.push(new App.Events.Result(`举行临时拍卖`, auction));
		choices.push(new App.Events.Result(`留下他们`, keep));
		if (FutureSocieties.isActive('FSDegradationist')) {
			choices.push(new App.Events.Result(`纵容群众的堕落主义`, degradationism));
		} else if (FutureSocieties.isActive('FSPaternalist')) {
			choices.push(new App.Events.Result(`纵容群众的家长主义`, paternalism));
		}
		App.Events.addResponses(node, choices);

		function auction() {
			const frag = new DocumentFragment();
			let r = [];
			for (const slave of newSlaves) {
				cashX(slaveCost(slave), "slaveTransfer");
			}
			r.push(`你让声音里带上几分幽默，宣布立即举行一场拍卖。人群很欣赏这份机智，而当你亲自主持拍卖时，<span class="reputation inc">甚至更加欣赏</span>。抓住机会在公众面前展示你对奴隶市场的了解总是好事。你<span class="cash inc">把他们全都卖掉，</span>无论性奴隶还是仆役都一样。欢迎来到自由城市。`);
			V.menials -= 25;
			cashX((25*bonusCash), "slaveTransfer");
			repX(500, "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function keep() {
			const frag = new DocumentFragment();
			let r = [];
			for (const slave of newSlaves) {
				newSlave(slave); /* skip New Slave Intro */
			}
			r.push(`你宣布这批货物违反了运输和奴隶市场规定，予以没收。人群中流露出某种<span class="reputation dec">失望</span>，因为事情没有出现更有趣的转折，但与你刚刚查获的奴隶相比，这微不足道。`);
			repX(forceNeg(50), "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function degradationism() {
			const frag = new DocumentFragment();
			let r = [];
			for (const slave of newSlaves) {
				seX(slave, "anal", "public", "penetrative", random(20, 25));
				slave.anus = 3;
				seX(slave, "oral", "public", "penetrative", random(25, 30));
				if (slave.vagina > -1) {
					seX(slave, "vaginal", "public", "penetrative", random(25, 30));
					slave.vagina = 3;
				}
				if (slave.boobs > 300) {
					seX(slave, "mammary", "public", "penetrative", random(10, 15));
				}
				setHealth(slave, -20, undefined, undefined, undefined, random(60, 100));
				newSlave(slave); /* skip New Slave Intro */
			}
			r.push(`你使用容器处理系统，将那些明显只是杂役的家伙与那些有潜力成为性奴隶的人分离开来。杂役们被送进另一个容器，随即被迅速带走，留下一群瑟瑟发抖、惊恐万分的裸体身体，显得脆弱无助，皮肤在冷风中泛着青白，浑身肌肉因恐惧而颤抖。人群对此情景都抱有良好的幽默感，现场安静得可怕，以至于每个人都听到了你那低沉、几乎轻蔑的宣布。你宣布这趟货物违反了运输和奴隶市场法规，将被没收；不过，你并不指望这些特定的奴隶会在几个小时内被送到你的顶层公寓。然后你转过身，背对着他们缓缓走开，皮鞋踩在地面上发出一声声冰冷的回响。人群发出了一种 <span class="reputation inc">赞赏的嚎叫</span>，那声音像是野兽在兴奋地咆哮，这自然引发了奴隶们一阵阵撕心裂肺的惊恐尖叫，他们的喉咙因为恐惧而干涩，声音在空旷的场地中回荡，像是受伤的野兽在哀嚎。当你离开时，哭泣声逐渐变成了尖叫声，带着撕裂般的痛苦。听起来，你的新奴隶们似乎在某些地方被拉伸得有些过度，肌肉和皮肉在被强行扭曲时发出令人作呕的摩擦声，一些人甚至已经出现了血迹，沿着被强行拉长的四肢缓缓滑落。`);
			repX(1000, "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function paternalism() {
			const frag = new DocumentFragment();
			let r = [];
			for (const slave of newSlaves) {
				cashX(slaveCost(slave), "slaveTransfer");
			}
			r.push(`你快步上前，示意人群跟随你。那些可怜的奴隶畏缩着，满心恐惧，但很快便有人安抚他们，递上水，检查伤势。最紧迫的需求得到照料后，你唤起众人的注意。你一向以熟知自己的公民为傲，能随意从人群中挑出优秀的父权主义者。你直呼其名，问他们是否愿意接纳这些可怜奴隶中的一人。你逐一将奴隶与主人或女主人配对，以公开的赞许奖赏你最出色的人们，更不用说还赠予他们一名免费的奴隶。起初的惊讶抽气声很快化作<span class="reputation inc">雷鸣般的掌声。</span>你的子民爱戴你。有几名奴隶开始哭泣，多半是出于困惑或纯粹的疲惫；他们还不知道自己有多幸运。`);
			V.menials -= 25;
			repX(12500, "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
