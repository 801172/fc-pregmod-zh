App.Markets["low tier criminals"] = function() {
	const el = new DocumentFragment();
	let r = [];
	// mixed prisoners
	r.push(`你登上运输工具，前往城市边缘的一座小监狱；它从你的生态建筑脚下延伸出去，外观像旧世界的警察局。你抵达里面，一位可爱的接待员迎接你，问你这样的人为什么会来这种地方。寒暄过后，站长被叫来，很快就到了。“哟，没想到会在这儿见到你。来挑个罪犯，给他们一个不用当苦力的机会？”随后你被领进监狱更深处，来到囚犯区；大多数人看起来沮丧阴沉，但有些人抬头看发生了什么事。“你！过来！这个不错的`);
	r.push(`${V.PC.title === 1 ? 'gentleman' : 'lady'}`);
	r.push(`“想来看看，所以最好表现得规矩点！”站长喊道，把其中一名罪犯带到足够近、方便检查的位置。`);
	el.append(r.join(" "));
	el.append(App.Markets.purchaseFramework("low tier criminals", {sTitleSingular: "prisoner", sTitlePlural: "prisoners"}));
	return el;
};

App.Markets["gangs and smugglers"] = function() {
	const el = new DocumentFragment();
	let r = [];
	/* males only, or females only if ${V.seeDicks} === 0 */
	App.UI.DOM.appendNewElement("p", el, `你登上运输车，前往自由城市边缘的一座大型灰色监狱，关于你到来的消息已先行送达。监狱本身的外貌阴森可怖，四周环绕着巨大的灰色混凝土围墙，墙顶盘绕着通电铁丝网。车辆在一扇大门前停下，控制大门的警卫操作一块布满按钮和拉杆的面板，迅速打开大门，让车辆继续前行。“待在道路上，”他恭敬地告诫道，这是让司机继续前进前的最后一句提醒。围墙之外是一排由无人机值守的警卫塔，进行全天候监视，这让你清楚地知道，如果你不听从警卫的话、擅自离开队伍，会发生什么。`);
	App.UI.DOM.appendNewElement("p", el, `道路尽头的目的地是一间车库。你下车后，不少于4名身着厚重装甲、腰侧挂着电棍的守卫前来迎接你。要不是他们开口说话，你几乎会把他们当成无人驾驶无人机。“我们一直在等你；请跟我们来。我们这里收容着一些危险人物，需要确保你的安全。”你接受了他们的建议，走进场所内。`);

	r.push(`你进入时，映入眼帘的是一条灯光昏暗的混凝土走廊，随后它通向一座多层监狱，这座监狱把囚犯关在地下，以便最大程度地`);
	if ((V.PC.title === 0 || V.PC.boobs >= 1000 || V.PC.butt >= 3) && V.seeDicks > 0) {
		r.push(`部分，迎接你的是一阵冰雹般的口哨声、欢呼声和其他起哄声。`);
	} else {
		r.push(`part.`);
	}
	r.push(`你来到一座桥上，向下望去，看到其中的居民——那些正在聚在一起吃饭的重刑犯。某一刻，你看到一场斗殴爆发；一名装甲警卫迅速上前，用警棍招呼闹事者，伴随着一声响亮的电击声，让整个区域安静下来。在你这一层附近，你看到了更好的货色：那些会展示给有兴趣顾客的迷人囚犯。`);
	App.UI.DOM.appendNewElement("p", el, r.join(" "));
	r = [];
	r.push(`你终于到达了典狱长的办公室。“欢迎，`);
	r.push(`${V.PC.title === 1 ? 'Mister' : 'Miss'}`);
	r.push(`${V.PC.slaveSurname}。我从没想过我的监狱会变成做这种买卖的地方，但时道艰难。”他示意你坐到他对面的座位上。“不过，机会找上门时，我可不是会抱怨的人。”他示意守卫带一批精选的货色来供你挑选。“我们这里关着些难缠的家伙，但如果你觉得能靠这些罪犯赚到钱，我们很乐意让你把他们从我们手上接走。”守卫带着一名准备出售的囚犯回来了。`);

	el.append(r.join(" "));
	el.append(App.Markets.purchaseFramework("gangs and smugglers", {sTitleSingular: "prisoner", sTitlePlural: "prisoners"}));
	return el;
};

App.Markets["white collar"] = function() {
	const el = new DocumentFragment();
	// mixed prisoners
	App.UI.DOM.appendNewElement("p", el, `你登上运输工具，前往一处看起来更像超大号度假屋、而非犯罪场所的地方。你进入建筑，来到一个小房间，旁边有一个岗亭，立刻受到热情问候。"啊！我们一直在等你。请进。我们马上叫人引导你。"`);
	App.UI.DOM.appendNewElement("p", el, `你朝提示点了点头，进一步走入这座豪华建筑，看到一位衣着正式的向导，以及看起来像是监狱羁押区的地方。牢房——如果还能这么叫的话——宽敞而舒适，每间都配有电脑和电视。空气也经过调节以让他们舒适，旧世界古典音乐正在播放，以增添氛围。走过时，你看到囚犯们本身，有的懒洋洋地躺在床上，有的坐在电脑前，有的只是互相交谈。如果真有哪座监狱是你更愿意待的，那就是这里了。`);
	App.UI.DOM.appendNewElement("p", el, `你走进看守长的办公室，受到了应有的正式礼遇。"很高兴在我们的场所见到你。听说像你这样有名望的人要来，我做了适当的准备。"她端来一杯茶，同时带来了选好的货品供你随意观察。`);

	el.append(App.Markets.purchaseFramework("white collar", {sTitleSingular: "prisoner", sTitlePlural: "prisoners"}));
	return el;
};

App.Markets["military prison"] = function() {
	const el = new DocumentFragment();
	let r = [];
	r.push(`你登上前往自由城郊外一处战俘拘留设施的运输车；鉴于此类设施关押的罪犯本身具有危险，这安排也算合理。司机提前用无线电通知说，你和另外几位有意向的人很快就会到达。你在场地边缘下车后，被驻守的警卫认出，并被引上一辆重装甲车辆。`);
	if (V.PC.career === "mercenary" || V.PC.career === "recruit") {
		r.push(`室内的景象勾起回忆，你完全`);
	} else {
		r.push(`尽管内部让你觉得自己像个囚犯，但你`);
	}
	r.push(`理解这种设计选择背后的理由。`);
	App.UI.DOM.appendNewElement("p", el, r.join(" "));
	App.UI.DOM.appendNewElement("p", el, `你到达监狱后，门打开，通向一个车库和另一扇门，明亮的灯光欢迎你来到此地。穿过那扇门，你会看到囚犯的住处，每间都被电网围栏围住，以确保你在查看这些囚犯时的人身安全。一名警卫走进来，请你跟着他，他带你穿过大厅去见监狱长。`);
	App.UI.DOM.appendNewElement("p", el, `你走进典狱长的住所，在他对面坐下，他先开了口。“啊，没想到会在这里遇到你这样的人。虽然我们关押着一些你能找到的最难对付的罪犯，但我相信以你的能力，一定能让他们派上大用场。”他得意地笑了笑。“……或者通过角斗坑获得极大的娱乐，”他说着向手下示意，让他们把选好的货色带进来。`);

	el.append(App.Markets.purchaseFramework("military prison", {sTitleSingular: "prisoner", sTitlePlural: "prisoners"}));
	return el;
};

App.Markets["juvenile detention"] = function() {
	const r = new SpacedTextAccumulator();
	// mixed prisoners
	r.push(`你登上交通工具，前往自由城郊外一座砖砌的小型少年拘留所。要不是围栏顶上装着刀片刺网的双层围栏，你可能会把这座建筑误认为一所高中。尽管该设施的所有者曾将其视为康复中心，但资金短缺和严重拥挤使他们愿意把奴役视为实现这一目标的途径。`);
	if (V.PC.career === "hoodlum" || V.PC.career === "street urchin" || V.PC.career === "child prostitute") {
		r.push(`你暗自做好心理准备；你的一些街头朋友最终落到了这样的地方，要不是你的时来运转，你也很容易落到同样的境地。`);
	}
	r.toParagraph();
	r.push(`你走进设施的大厅，一位身穿狱警制服、神情严厉的壮硕女人迎接你。“很高兴你总能来探望，`);
	r.push(`${V.PC.title === 1 ? 'Mister' : 'Miss'}`);
	r.push(`${V.PC.slaveSurname}。感谢您的光临。我已经安排了几名需要额外管教的被拘留者在庭院里等候，这边请。"`);
	r.toParagraph();
	r.push(`走进庭院，你看到沥青地上画着用于体育活动的线条，因时间和磨损而褪色。一对破旧的篮球架和打着补丁的足球门框定了整个场景，而一群青少年${V.minimumSlaveAge < 13 ? " and preteens" : ""}在角落里转悠。看守吹了一声短促的哨子，让他们警觉起来，随后典狱长开始把他们一个接一个叫上前来，命令他们脱衣接受检查。`);
	r.toParagraph();

	const el = r.container();
	el.append(App.Markets.purchaseFramework("juvenile detention", {sTitleSingular: "detainee", sTitlePlural: "detainees"}));
	return el;
};
