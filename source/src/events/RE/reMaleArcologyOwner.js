App.Events.REMaleArcologyOwner = class REMaleArcologyOwner extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.policies.regularParties === 1,
			() => V.PC.vagina > 0,
			() => V.PC.dick === 0,
			() => V.PC.title === 0,
			() => (V.rep-10000 > random(1, 10000) && random(0, 99) < V.seeDicks) || (V.debugMode > 0 && V.debugModeEventSelection > 0)
		];
	}

	actorPrerequisites() {
		return [];
	}

	execute(node) {
		let r = [];

		r.push(`你的名声越响，你的娱乐活动就越发奢靡而低俗。名人、旧世界国家领导人，以及自由城市生态建筑的所有者，纷纷前来参加你的派对，几乎每晚都成为你生活的一部分，是你作为自由城市主要公民理所当然的日常。你可以随心所欲，选择彻夜狂欢，或是仅仅在开场时短暂露面，只要确保他们人在这里，以身体和灵魂向你卑微地献上敬意。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`今晚有几位出席者身份显赫，你必须逐一与他们寒暄。最后一位是另一位生态建筑城的业主，地位当然不及你，但绝对值得交好。和往常一样，是个男人。他站得比你略高一些，穿着一套你见过剪裁最精良的西装之一。裤子剪裁完美，将你的视线引向他的裆部，那里的轮廓清晰可见，坚硬而饱满，仿佛随时准备勃发；而且从你能看到的部分来说，他身材相当结实，肌肉线条分明，透出一股诱人的力量；上衣很有阳刚之气，凸显出他俊美的胸膛，皮肤紧贴着肌肉，如同雕刻般完美。他显然已步入中年，但丝毫没有掩饰这一点，任由花白的头发自豪地彰显着他的阅历，那缕缕银丝在灯光下闪烁，仿佛在向你展示他所经历过的每一次欢愉与屈辱。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`他在与你交谈时拿捏得恰到好处，坚定得足以不压制你，却既不咄咄逼人，也不纠缠不休。他没有占用你太多时间，但当你转向下一位显要宾客后，你收到了他发来的一条简短私信。“你肯定已经很久没遇到能让你觉得自己是个女人的人了，”信中写道。“我相信你的奴隶们足够有趣，但让他们中的某一个或某个公民做你的男人，那会是致命的愚蠢。不过，我觉得没人会因为你和我勾搭而看低你。没有附加条件。”你瞥了一眼他站的位置${(V.PC.belly >= 5000) ? ` a little surprised; 男人通常不会对像你这样孕肚明显的女人如此直白` : ``}. 他正礼貌地听着一个商业提案，头微微转向你，紧抿的嘴角微微上扬。`);
		App.Events.addParagraph(node, r);

		const responses = [];
		responses.push(new App.Events.Result("上前宣示自己的地位", assert));
		responses.push(new App.Events.Result("从他身边走过，来到一间空着的阳台", past));

		if ((V.PC.preg >= 28 && V.PC.pregMood === 2) || V.PC.boobs >= 1000 || V.PC.butt >= 4) {
			responses.push(new App.Events.Result("说服他先迈出第一步", convince));
		}

		if (V.mercenaries > 0 && V.PC.belly < 5000 && V.PC.boobs < 1200 && V.PC.butt < 4) {
			responses.push(new App.Events.Result("迅速为他安排一次匿名的夜晚外出", nightOut));
		}

		App.Events.addResponses(node, responses);

		function assert() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你走过去，插入他和试图说服他投资她太阳能项目的女人之间的对话。你的存在和力量如此强大，以至于她迅速让步，而你则高调但非言语地宣称你对他的公司和对话的优先权。然而，几分钟的公开表演之后，很明显这并不是他想要的。他很可能担心你过于强势，以至于他无法安全地管理你。他借口离开并退后。你回到你的${generalRefreshment()}，安慰自己说，你其实并不缺少陪伴。`);
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function past() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你走过去，走到他面前，然后走出房间，来到阳台上。他礼貌地脱离了当前的对话，跟随你而来，用眼睛与你对视，眼中带着一丝狡黠。你们开始谈论一些无关紧要的话题，但你发现你们其实有很多可以讨论和开玩笑的内容，因为你的生活中有一些奇特之处，只有另一个拥有奴隶的弧形城市所有者才能真正理解。你发现他非常愿意分享${V.PC.refreshment}，而你也拿出了一些最好的。聚会的其他人注意到了你们的两人独处，但他的判断显然是正确的。其他人并没有看不起你，反而对他的接近你感到尊重而嫉妒。即使他开始变得调情起来，靠近你、碰触你，甚至更多，${capFirstChar(V.assistant.name)}早已清空了你的套房，所以当他最终将他的臀部靠在你身上且没有移开时，你抓住他的手，带他去了那里。他用手在套房门口拦住你，解开衬衫，露出一个运动员般黝黑而线条分明的身体。当你开始脱衣服时，他拥抱了你，低声说：“你不知道这有多好。”很明显，自从你之后已经很久了，你让别人来主导，而他有时不得不与你争夺主导权。他几个小时后带着满足的表情离开，在众目睽睽之下给你一个深情的吻。<span class="reputation inc">你的名声大幅提升。</span>`);
			if (canGetPregnant(V.PC)) {
				r.push(knockMeUp(V.PC, 60, 0, -4));
			}
			repX(5000, "event");
			addTrinket("一封带着古龙水香气的感谢信，来自你熟识的一位男性生态建筑所有者");
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function convince() {
			const frag = new DocumentFragment();
			let r = [];
			const randomForeignFS = random(1, 100);
			if (V.PC.preg >= 28 && V.PC.pregMood === 2) {
				r.push(`你挪动身体，试图从他身边过去，故意绊倒，促使他抓住你。假装疲惫，你礼貌地问他是否能帮帮你。你并不‘他送你回房间时一点也不含蓄，暗示你的孕期有多么艰难，以及和一个男人在一起感觉有多好。${capFirstChar(V.assistant.name)}早已清空了你的套房，所以当你走进去、脱去衣物、在床上摊开身体时，房间里只有你和他。`);
				if (randomForeignFS > 90) {
					r.push(`从他脸上的表情立刻就能看出你犯了个错误。这个人显然来自一个不喜欢怀孕女性领导的社会，而你试图操纵他成为你的恋人，已经超出了他的容忍限度。他愤怒地离开了房间，回来后在聚会上公开揭露了你的卑劣手段。<span class="reputation dec">你的声望受到了重大打击。</span>`);
					repX(-1000, "event");
				} else if (randomForeignFS > 70) { // repop
					r.push(`从他脸上的表情立刻就能看出你犯了个错误。他毫不迟疑地跳上床，匆忙之中勉强脱掉衣服。你还没来得及试图掌控局面，他就插入了你渴望已久的阴道，给你了一场酣畅淋漓的性爱。几个小时后，他带着满足的表情离开，回到聚会上，为你的表现说了不少好话。<span class="reputation inc">你的声誉略微有所提升，</span>不过远没有他的那么多。`);
					repX(100, "event");
					addTrinket("一封来自你认识的男性生态建筑主人的感谢信，散发着浓烈的淫欲气息");
				} else {
					r.push(`他脱下衣服，露出一副铁人三项运动员般的身材，他那晒成古铜色、线条分明的身体随后也上床来到你身边。你让他仰面躺下，将他整根坐入自己体内。正当你品味被填满的感觉时，你注意到他似乎并不知道如何正确地取悦像你这样丰腴的女性，这一点很容易纠正。你确信在你们几个小时的亲密互动后，他已经学会了几种新的姿势，当你们跌跌撞撞地回到聚会上时，他当众给了你一个深情的吻。<span class="reputation inc">你的名声大幅提升。</span>`);
					repX(500, "event");
					addTrinket("一封来自男性生态建筑主人的调情感谢信，你把他调教得迷上了与孕妇的欢爱");
				}
			} else if (V.PC.boobs >= 1000) {
				r.push(`你调整了一下连衣裙，更好地凸显出你巨大的`);
				if (V.PC.boobsImplant > 0) {
					r.push(`假乳房`);
				} else {
					r.push(`柔软的乳房`);
				}
				r.push(`并走过去加入`);
				if (randomForeignFS > 80) { // slimness
					r.push(`他与试图说服他投资她太阳能项目的女人之间的对话。然而，几分钟后，当你晃动着自己的胸部时，很明显这并没有激起他的兴趣。他借口离开，退了出去。你回到你的${generalRefreshment()} 安慰自己说，你其实并不缺少陪伴。`);
				} else if (randomForeignFS > 60) { // transformation
					r.push(`他正与那位试图说服他投资她的太阳能企业的女士交谈。`);
					if (V.PC.boobsImplant === 0) {
						r.push(`然而，几分钟后，你摇晃着自己的胸部，很明显，尽管他经常盯着看，但显然这并不是他的口味。他借口离开，退下了。你回到自己的${generalRefreshment()}，安慰自己说，其实你并不缺少陪伴。`);
					} else {
						r.push(`几分钟后，很明显，他脑子里想的并不是可再生能源，他礼貌地借口离开，不过在离开之前，他把什么东西放进了你的胸部。女人沮丧地看着你把他的名片捞出来。你明白了暗示，扫视房间，发现他一看到你，就慢慢地离开了；这显然是一个邀请你跟随他的信号。当你沿着走廊走时，你感觉到一只手捧起你丰满的胸部，把你拉入怀中。虽然他似乎只想摸摸你，但你另有计划，开始解开他的腰带。当他那坚硬的器官出现在你手中，渴望得到一些关注时，你不禁轻声惊呼。他没有浪费时间，把你丰满的胸部向下拉，把他的渴望的阴茎塞进你的乳房之间。你抓住他的臀部以作支撑，他用力地在你的胸部抽插，努力重新掌控局面，以免你无法回到派对中。他高兴地呻吟着，把精液射进你的胸部，顺着你的裙子流下。当他扶你起身，你胸前的污渍越来越大时，你亲了他一下脸颊，然后离开去换衣服。他回到派对，据后来为你服务的奴隶告诉你的，他似乎炫耀了你做生意的能力。<span class="reputation inc">你的声誉略有提高，</span>不过远没有他的那么多。`);
						repX(100, "event");
						addTrinket("一封来自你认识的男性生态建筑主人的感谢信，信中不那么含蓄地建议你换一对更大的植入物");
					}
				} else if (randomForeignFS > 40 && V.PC.boobsImplant === 0) { // purist + expansion
					r.push(`你与这位女士之间的对话，她试图说服你投资她的太阳能项目。几分钟后，你摇晃着胸部，他明显对可再生能源的关注度远不如对那些渴望从上衣中露出来的丰满胸部。他借口离开对话，尽管故意撞了下你的胸部，然后溜进了走廊。女人用充满敌意的眼神盯着你，回到她的饮料旁，你只好也跟着离开派对。当你沿着走廊走时，一只粗糙的手试图抓住你摇晃的胸部，将你拉入怀中。虽然他似乎只想摸你，但你另有打算，开始解他的腰带。你轻轻喘息着，他的阴茎从你手中弹出，渴望着自己的关注。他毫不犹豫地将你的丰满胸部向下拉，将他渴望的阴茎夹在你的胸部之间。你抓住他的臀部以保持平衡，他用力地在你的胸部上抽插，试图在你失去平衡之前重新掌控局面。他高兴地呻吟着，将精液射入你的胸部，顺着你的裙子流下。当他扶你起身，你胸部下方的污渍越来越大时，你亲了下他的脸颊，然后离开去换衣服。他回到派对，据后来为你服务的奴隶说，他似乎炫耀了你做生意的能力。<span class="reputation inc">你的声誉略有提高，</span>但远没有他那么多。`);
					repX(100, "event");
					addTrinket("一封来自你认识的男性生态建筑主人的感谢信，附有一份能让你的乳房变得更大的天然补充剂清单");
				} else {
					r.push(`他与那位试图说服他投资她的太阳能企业的女士交谈。起初你的尝试似乎奏效，他开始结巴并无法专注于眼前话题，但他很快道歉，伸臂揽住你的肩膀，把你拉近，开始揉捏你硕大的乳房。他一边像使用解压球一样摆弄你，一边重新谈起生意，并成功敲定一笔相当有利可图的交易。他赞赏地捏了你一把，随后上路离开，留下你对刚刚发生的一切目瞪口呆。他的名声显著提升，而你的身份<span class="reputation dec">不过是解压工具</span>这一点也被明确无误地表明。`);
					repX(-500, "event");
				}
			} else { // big butt
				if (randomForeignFS > 80) { // slimness
					r.push(`You wait until he finishes his conversation with the woman trying to convince him to invest in her solar power concern and excuses himself to head for the restroom. You know the layout of the penthouse better than anyone and know that he'll likely take a narrow service hall to get back to the party quick; that is where you will spring your trap. As he makes his return, you attempt to squeeze past him, forcing your enormous`);
					if (V.PC.buttImplant !== 0) {
						r.push(`fake`);
					}
					r.push(`你挺起身体贴向他的胯部。当你贴着他扭动时，很明显他可能曾有过的任何勃起迹象都在迅速消退。他为造成的不便道歉，然后继续上路。你在拐角处停下，避开视线，安慰自己说你并非真的缺少陪伴。`);
				} else if (randomForeignFS > 60) { // transformation
					if (V.PC.buttImplant === 0) {
						r.push(`You wait until he finishes his conversation with the woman trying to convince him to invest in her solar power concern and excuses himself to head for the restroom. You know the layout of the penthouse better than anyone and know that he'll likely take a narrow service hall to get back to the party quick; that is where you will spring your trap. As he makes his return, you attempt to squeeze past him, forcing your enormous`);
						if (V.PC.buttImplant !== 0) {
							r.push(`fake`);
						}
						r.push(`你后退着靠向他的下身。当你扭动着身体靠近他时，很明显他喜欢一个包裹着自己阴茎的大屁股。你紧张起来，感觉他的手陷入你柔软的臀部，却发现他正从你身后溜走。他为欺骗你道歉，然后回到派对。你被留在那里站着，琢磨为什么它没有成功，结果才意识到他一发现你的臀部是真的，就失去了兴趣。`);
					} else {
						r.push(`You wait until he finishes his conversation with the woman trying to convince him to invest in her solar power concern and excuses himself to head for the restroom. You know the layout of the penthouse better than anyone and know that he'll likely take a narrow service hall to get back to the party quick; that is where you will spring your trap. As he makes his return, you attempt to squeeze past him, forcing your enormous`);
						if (V.PC.buttImplant !== 0) {
							r.push(`fake`);
						}
						r.push(`抵住他的下体。当你扭动身体靠近他时，你感觉到有什么坚硬的东西正缓缓地从你结实的臀部之间滑入。当你感觉到他的手抓住你的臀部，开始干摩擦你时，你的猜测得到了证实。在他毁掉这一刻，以及他的裤子之前，你迅速地把他引向别墅中隐藏的众多楼梯间之一。当你抓住扶手时，他已经解开裤子，把你裙子拉过巨大的臀部，并对准你湿润的阴唇。你向后推，咬住嘴唇，让他坚硬的阴茎滑入你的体内，让你知道你已经准备好了，而你那丰满的臀部则挡住了从上方看向你下体的视线。他用力地撞击着扶手，享受着你的植入物撞击他的感觉。他高兴地呻吟着，抽出阴茎，射精在你的臀缝和背上。当他扶你站起来时，你靠后，亲吻了他的脸颊，然后离开去换衣服。他回到派对上，据后来为你服务的奴隶们说，他似乎还夸耀了你做生意的能力。<span class="reputation inc">你的声誉略有提高，</span>不过远没有他的那么多。`);
						repX(100, "event");
						addTrinket("一位你认识的男性生态建筑业主寄来的感谢便条，其中毫不含蓄地暗示你该换一对更大的臀部植入体");
					}
				} else if (randomForeignFS > 40 && V.PC.buttImplant === 0) { // purist + expansion
					r.push(`你等到他和那个试图说服他投资她太阳能项目的女人谈完话后，借口去洗手间。你比任何人都更熟悉这间顶层公寓的布局，知道他大概率会走一条狭窄的服务走廊，以便快速回到派对现场；而你就在那里设下陷阱。当他返回时，你试图从他身边挤过去，把巨大的臀部顶在他的裆部。当你扭动着靠近他时，明显感觉到有什么坚硬的东西正缓缓地从你宽大的臀部之间滑入。当你感觉到他抓住你的臀部，开始干摩擦你时，你的怀疑得到了证实。在他毁掉这一刻，以及他的裤子之前，你迅速将他引向公寓中隐藏的众多楼梯间之一。等你抓住栏杆时，他已经解开裤子，将你的裙子拉到巨大的臀部上方，并对准了你湿润的阴唇。你向后推着他，咬住嘴唇，让他粗大的阴茎滑入你的体内，向他表明你已经准备好了，而你那宽大的臀部则挡住了从上方看向你裆部的视线。他用力地将你抵在栏杆上，享受着你的臀部不断撞击他的动作。他高兴地呻吟着，抽出阴茎，将精液射在你的臀裂和背上。当他扶你站直时，你靠后给他一个脸颊之吻，然后离开去换衣服。他回到派对，据后来为你服务的奴隶们说，他似乎还夸耀了你做生意的能力。<span class="reputation inc">你的声誉略有提升，</span>不过远没有他的那么多。`);
					repX(100, "event");
					addTrinket("一位你认识的男性生态建筑业主寄来的感谢便条，附有一份天然补充剂和饮食清单，旨在让你的臀部再增加些重量");
				} else {
					r.push(`你整理了一下连衣裙，让它更好地贴合你硕大的`);
					if (V.PC.buttImplant !== 0) {
						r.push(`假屁股`);
					} else {
						r.push(`柔软的臀部`);
					}
					r.push(`然后走过去加入他和那个女人之间的谈话，她正试图说服他投资她的太阳能公司。你的尝试起初似乎奏效，他开始结结巴巴，注意力从手头的话题上转移开，但他很快道歉，一只手臂搂住你的腰，把你拉近，开始揉捏你巨大的臀部。他一边像捏减压球一样摆弄你，一边继续谈生意，并成功敲定了一笔相当赚钱的交易。他赞赏地拍了拍你的屁股，然后继续上路，留下你对自己刚刚经历的事目瞪口呆。他的声誉显著提升，而你的地位 <span class="reputation dec">不过是减压工具</span> 也被明确无误地表明了。`);
					repX(-500, "event");
				}
			}

			App.Events.addParagraph(frag, r);
			return frag;
		}

		function nightOut() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你立刻召集${V.assistant.name}来帮你匆忙做些准备，然后给他发消息问他是否'他想和你以一对不起眼的普通公民的身份外出共度一夜。他带着好奇的表情瞥了你一眼，你把他引到一间侧室。他在那里发现正在换上你的一名雇佣兵的厚重匿名盔甲的你；你也为他准备了一套男性盔甲。一旦你'都穿好装备后，你上前示范如何启动遮脸头盔，却发现他'已经把它戴上并启动了。"这，"他说，"要么是我听过的最棒的约会点子，要么是最蠢的。让's fucking do this."你出去前往俱乐部时路过一名雇佣兵，他忍不住朝你竖起大拇指，幸好你的同僚——另一位生态城城主——没有注意到。你巡逻了一阵，通过内部通讯打趣作为生态城城主的生活，他显然很少有机会这样做。你也不介意有这样的机会。你的雇佣兵经常在休假时聚在一起，所以没人觉得一个身穿雇佣兵装甲的男性和女性在乳品店里共用一杯奶昔有什么不寻常，即使他们开始越来越粗鲁地公开调情，还穿着装甲也一样。后来，你的奴隶不得不捡起并整理一路丢弃的装甲部件，从入口到你的顶层公寓，一直延伸到你的套房，而那里现在正传出激烈性爱的模糊声响。几个小时后，你们一起淋浴，好让他返回自己的领地，他看着你，认真地说："That was pretty fun. If things ever go to shit, I wouldn't mind wearing that armor for real." 你的雇佣兵难得一次管不住嘴，穹顶城市的所有者穿着借来的盔甲去匿名约会的几乎令人难以置信的劲爆故事像野火一样传开了。<span class="reputation inc">你的名声大幅提升。</span>`);
			addTrinket("一封来自你所认识的男性生态建筑业主的调情式感谢信");
			if (canGetPregnant(V.PC)) {
				r.push(knockMeUp(V.PC, 60, 0, -4));
			}
			repX(5000, "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
