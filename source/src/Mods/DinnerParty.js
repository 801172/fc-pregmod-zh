// cSpell:ignore quoi

App.Mods.DinnerParty.Prep = function() {
	const t = new DocumentFragment();
	let r = [];

	r.push("举办上流社会晚宴将显著提升你的威望，而对于你这种身份的人来说，这也是理所应当的。");
	r.push("由于缺乏动物肉，这些活动上会供应人肉，以彰显主办者的财富与权势。");
	r.push("今晚是否成功，取决于人类祭品准备得如何。");
	r.push("鼓励这些活动的客人给菜肴评分，并且会准备特色菜。");
	r.push(`如果主人所有菜肴都获得5星，他们将获得令人垂涎的称号"${V.PC.title ? 'Master' : 'Mistress'}·烹饪艺术大师"。`);
	r.push(`你让 ${V.assistant.name} 给你看一份那些菜肴的烹饪说明清单。`);
	App.Events.addNode(t, r, "div");

	App.Events.addNode(t, ["Cooking Instructions and Recipes:"], "h1");

	r = [];
	r.push(App.UI.DOM.makeElement("span", "Roast Long Pig", ["bold"]));
	r.push("——用串在烤叉上烤制的人肉制成。年轻的肉比老肉更好。");
	r.push("应该有一定量的脂肪让肉多汁，但脂肪不能太多，否则肉会油腻。");
	r.push("肌肉会影响肉的口感。没有肌肉的肉缺乏质感，而过多的肌肉则会又韧又难嚼。记住，硅胶是不能吃的，而处女肉非常抢手。");
	if (V.seePreg !== 0) {
		r.push("如果人类怀孕了，也可以用胎儿做一道小牛肉菜肴。");
	}
	App.Events.addNode(t, r, "div");

	r = [];
	r.push(App.UI.DOM.makeElement("span", "Dicky Roll", ["bold"]));
	r.push("– 一个直立的阴茎被做成春卷。为了达到最佳效果，请在射精的瞬间采摘阴茎。");
	r.push("阴茎的大小和积累的精液量都会影响菜肴的质量。阴茎太大或精液太稀都可能毁掉一道菜。");
	App.Events.addNode(t, r, "p");

	App.Events.addNode(t, [App.UI.DOM.makeElement("span", "Testy Meat Balls", ["bold"]), "——睾丸制成的肉丸，配酱汁食用。大小很重要。"], "p");

	r = [];
	r.push(App.UI.DOM.makeElement("span", "Titty Tartare", ["bold"]));
	r.push("——由切碎的乳房制成，拌入洋葱、刺山柑和调味料，生食上桌。");
	r.push("大乳房是这道菜的最佳肉质。为了增加一丝奶油味，确保乳房正在泌乳。记住你不能吃硅胶。");
	App.Events.addNode(t, r, "p");

	App.Events.addNode(t, [App.UI.DOM.makeElement("span", "Camel Toe à l'Orange", ["bold"]), "– 像牛排一样煎烤的阴道。一个大阴蒂和大阴唇将提高这道菜的质量。"], "p");

	App.Events.addNode(t, ["你的助手会负责邀请和所有安排；你只需要挑选肉。"], "p");

	App.Events.addNode(t, ["Select Your Meat:"], "div", ["underline"]);

	t.append(App.UI.SlaveList.slaveSelectionList(
		s => assignmentVisible(s) && s.fuckdoll === 0,
		App.UI.SlaveList.SlaveInteract.stdInteract,
		null,
		(s) => {
			const p = getPronouns(s);
			return App.UI.DOM.passageLink(`让 ${p.him} 成为主菜`, "Dinner Party Execution",
				() => { V.temp.AS = s.ID; });
		}
	));
	return t;
};

App.Mods.DinnerParty.Execution = function() {
	// To MOD: insert the following code into the passage PC Name and Title
	// <<if $MOD_DinnerPartyTitleAchievement == 1>><<if $PC.title > 0>><<set $titles.push("Master of the Culinary Arts")>><<else>><<set $titles.push("Mistress of the Culinary Arts")>><</if>><</if>>
	const t = new DocumentFragment();
	const slave = getSlave(V.temp.AS);
	const {His, He, his, he, him} = getPronouns(slave);
	App.Events.drawEventArt(t, slave);
	const appetizers = new Map([
		["Dicky Roll", slave.dick > 0],
		["Testy Meat Balls", slave.balls > 0],
		["Camel Toe steak", slave.vagina !== -1],
		["Baby Veal Ragout", slave.preg >= slave.pregData.normalBirth/4],
		["Titty Tartare", true],
		["Roast Long Pig", true],
	]);

	let r;
	let dinnerRating = 0;
	cashX(-1000, "event");

	r = [];
	r.push(`${slave.slaveName} 被四名奴隶用巨大的托盘抬出来，放在餐桌上。`);
	if (slave.fetish === Fetish.MINDBROKEN) {
		r.push(`${His}精神已经崩溃。${He}不明白即将发生什么，所以没什么必要束缚${him}。`);
	} else if (slave.devotion > 90) {
		r.push(`${He}崇拜你，并认为被选中献祭是一种荣幸。没有必要束缚${him}。`);
	} else {
		r.push(`${He}明白${he}即将像动物一样被宰杀。泪水顺着${his}的脸庞流下，${he}挣扎着对抗${his}的束缚。`);
	}

	// This needs to be rewritten. Take into account FS tastes and the fact that the player might not have a dick
	r.push(`${He}仰面躺在${his}背上，${his}嘴里含着一个苹果。你把${his} ${hasBothLegs(slave) ? 'legs' : 'waist'}举到空中，露出${his}下体。`);
	r.push(`你用你的 ${V.PC.dick !== 0 ? 'throbbing dick' : 'strap-on'} 穿透 ${him}，粗暴地与 ${him} 发生关系并迅速射精。`);
	r.push(`你的客人们在你身后排成一列，对${his}的屁股做同样的事。有些客人尤其喜欢粗暴地对待${slave.slaveName}。`);
	r.push(`他们喜欢让${him}像猪一样尖叫，因为他们知道自己不久后就能享用${his}的肉体。`);
	r.push(`在所有客人都与小猪玩过之后，${his}的屁股上满是精液，还带着一丝血迹。`);
	r.push(`看来你的客人非常`, App.UI.DOM.makeElement("span", "enjoy", ["green"]), `自己。你手持仪式匕首站在${him}上方，`);
	repX(5000, "event");

	r.push(`looking into ${his}`);
	if (slave.fetish === Fetish.MINDBROKEN) {
		r.push(`dull eyes.`);
	} else if (slave.devotion > 90) {
		r.push(`proud eyes.`);
	} else {
		r.push(`惊恐的眼睛乞求着怜悯。`);
	}

	r.push(`你发出信号，让奴隶们开始仪式。四名奴隶将${slave.slaveName}按在托盘上。第五名奴隶开始为${him}口交。`);
	r.push(`${slave.slaveName}嘴里塞着苹果，发出了呻吟。当${he}临近高潮时，你将仪式匕首刺进了${his}的胸膛。`);
	r.push(`剧痛让${him}狠狠咬进苹果里。泪水混着苹果汁顺着${his}的脸流下。你手腕一拧，剜出了${his}仍在跳动的心脏。`);
	if (slave.fetish === Fetish.MINDBROKEN || slave.devotion > 90) {
		r.push(`Your guests`, App.UI.DOM.makeElement("span", "applaud", ["green"]), `你的奴隶愿意为${his}去死，${getWrittenTitle(slave)}，这归功于你的训练。`);
	} else {
		r.push(`Your guests`, App.UI.DOM.makeElement("span", "snicker", ["red"]), `对你无法提供自愿的祭品`);
	}
	repX((slave.fetish === Fetish.MINDBROKEN || slave.devotion > 90 ? 2500 : -100), "event");
	r.push(`你的奴隶把胴体抬到厨房准备烹饪。特殊菜肴所需的所有食材都已采集完毕，胴体被穿在烤叉上，在明火上缓缓转动。`);
	r.push(`你在宾客间应酬，而${slave.slaveName}正被慢慢烹煮。`);
	App.Events.addNode(t, r, "p");

	App.Events.addNode(t, [`你的奴隶开始端上前菜……`], "p");
	for (const [name] of Array.from(appetizers).filter(s => s[1] === true)) {
		t.append(getDish(name));
	}

	// End of Dinner. Total of main dishes each can earn 5 stars total 25, getting 12 stars means a successful evening
	r = [];
	if (dinnerRating >= 12) { // successful evening
		r.push(`派对正进行得热火朝天。你的客人们享用着${slave.slaveName}，并充分利用你提供给他们取乐的奴隶。`);
		r.push(`宴会厅里回荡着食物、饮料和性爱的 orgy 声音。你的客人尽情地吃、喝和做爱。`);
		r.push(`随着夜色渐渐降临，连一丝一毫的 ${slave.slaveName} 都消失得无影无踪。一些奴隶的肌肤上布满了深深的齿痕，鲜血缓缓渗出，染红了他们的身体。也许有些客人已经分不清，什么是可以被吞食的美味，什么才是应该被撕咬、被虐待、被玷污的肉体？`);
		r.push(`The evening was a`, App.UI.DOM.makeElement("span", "success.", ["green"]));
		App.Events.addNode(t, r, "div");
		repX((dinnerRating * 500), "event");

		if (dinnerRating >= 20) {
			App.Events.addNode(t, [`你已获得该头衔所需的 20 颗星`, App.UI.DOM.makeElement("span", `${V.PC.title > 0 ? 'Master' : 'Mistress'} 烹饪艺术。`, ["yellow"])], "p");
			// V.MOD_DinnerPartyTitleAchievement = 1;
		}

		App.Events.addNode(t, [], "p");
		// Clean up and slaves reactions
		App.Events.addNode(t, ["当最后一位客人醉醺醺地踉跄着走出你的门后，你的奴隶们便开始了艰巨的清理工作。"], "div");
		for (const aliveSlave of getSlaves().filter(s => s.fetish !== Fetish.MINDBROKEN && s.devotion < 50).values()) {
			let relation;
			let feeling;
			const {his3, sister3, daughter3} = getPronouns(aliveSlave).appendSuffix("3");
			if (slave.mother === aliveSlave.ID || slave.father === aliveSlave.ID) {
				relation = `${daughter3}`;
				feeling = "distraught";
				aliveSlave.devotion -= (slave.mother === aliveSlave.ID ? 20 : 10);
				aliveSlave.trust -= (slave.mother === aliveSlave.ID ? 20 : 10);
			}
			if (slave.ID === aliveSlave.father || slave.ID === aliveSlave.mother) {
				relation = (slave.ID === aliveSlave.father ? "father" : "mother");
				feeling = "grieved";
				aliveSlave.devotion -= (slave.ID === aliveSlave.father ? 10 : 20);
				aliveSlave.trust -= (slave.ID === aliveSlave.father ? 10 : 20);
			}
			switch (areSisters(slave, aliveSlave)) {
				case 1:
					relation = "twin";
					feeling = "devastated";
					aliveSlave.devotion -= 30;
					aliveSlave.trust -= 30;
					break;
				case 2:
					relation = `${sister3}`;
					feeling = "grieved";
					aliveSlave.devotion -= 20;
					aliveSlave.trust -= 20;
					break;
				case 3:
					relation = `half-${sister3}`;
					feeling = "disheartened";
					aliveSlave.devotion -= 10;
					aliveSlave.trust -= 10;
					break;
			}
			if (relation) {
				App.Events.addNode(t, [`${aliveSlave.slaveName} is`, App.UI.DOM.makeElement("span", feeling, ["mediumorchid"]), `你吃了${his3} ${relation}，还`, App.UI.DOM.makeElement("span", "fears", ["gold"]), `下一个就轮到${his3}了。`], "div");
			}
		}

		for (const aliveSlave of getSlaves().filter(s => s.fetish !== Fetish.MINDBROKEN && s.devotion >= 85).values()) {
			let relation;
			let feeling;
			const {his3, sister3, daughter3} = getPronouns(aliveSlave).appendSuffix("3");
			if (slave.mother === aliveSlave.ID || slave.father === aliveSlave.ID) {
				relation = `${daughter3}`;
				feeling = "honored";
				aliveSlave.devotion += (slave.mother === aliveSlave.ID ? 20 : 10);
				aliveSlave.trust += (slave.mother === aliveSlave.ID ? 20 : 10);
			}
			if (slave.ID === aliveSlave.father || slave.ID === aliveSlave.mother) {
				relation = (slave.ID === aliveSlave.father ? "father" : "mother");
				feeling = "honored";
				aliveSlave.devotion += (slave.ID === aliveSlave.father ? 10 : 20);
				aliveSlave.trust += (slave.ID === aliveSlave.father ? 10 : 20);
			}
			switch (areSisters(slave, aliveSlave)) {
				case 1:
					relation = "twin";
					feeling = "honored";
					aliveSlave.devotion += 30;
					aliveSlave.trust += 30;
					break;
				case 2:
					relation = `${sister3}`;
					feeling = "honored";
					aliveSlave.devotion += 20;
					aliveSlave.trust += 20;
					break;
				case 3:
					relation = `half-${sister3}`;
					feeling = "honored";
					aliveSlave.devotion += 10;
					aliveSlave.trust += 10;
					break;
			}
			if (relation) {
				App.Events.addNode(t, [`${aliveSlave.slaveName} 是你忠实的妓女，她`, App.UI.DOM.makeElement("span", feeling, ["hotpink"]), `你吃了${his3} ${relation}，还`, App.UI.DOM.makeElement("span", "pray", ["mediumaquamarine"]), `接下来轮到 ${his3} 证明她的忠诚了。`], "div");
			}
		}

		let aliveSlave = getSlaves().find(s => s.ID === slave.relationshipTarget && s.fetish !== Fetish.MINDBROKEN)?.value;
		if (slave.relationship !== 0 && aliveSlave) {
			const {his3} = getPronouns(aliveSlave).appendSuffix("3");
			App.Events.addNode(t, [`${aliveSlave.slaveName} is`, App.UI.DOM.makeElement("span", "distraught", ["mediumorchid"]), `那你吃掉了${his3}最好的安慰和陪伴，在一生的束缚中。`], "div");
			aliveSlave.devotion -= aliveSlave.relationship * 5;
			aliveSlave.devotion -= 20;
		}

		aliveSlave = getSlaves().find(s => s.ID === slave.rivalryTarget && s.fetish !== Fetish.MINDBROKEN)?.value;
		if (slave.rivalry !== 0 && aliveSlave) {
			const {his3, He3} = getPronouns(aliveSlave).appendSuffix("3");
			App.Events.addNode(t, [`${aliveSlave.slaveName} is`, App.UI.DOM.makeElement("span", "pleased", ["hotpink"]), `这样${He3}就不必再见到${his3}的情敌了。`], "div");
			aliveSlave.devotion += aliveSlave.rivalry * 5;
		}

		r = [];
		r.push(`尚未崇拜你的那些奴隶`, App.UI.DOM.makeElement("span", "resent", ["mediumorchid"]), "你巨大的胃口和", App.UI.DOM.makeElement("span", "fear", ["mediumaquamarine"]), "类似的命运也在等着他们。");
		r.push(`The fat slaves are`, App.UI.DOM.makeElement("span", "worried", ["gold"]), "它们正被养肥以供食用。");
		r.push(`但你那些虔诚的奴仆是`, App.UI.DOM.makeElement("span", "pleased", ["hotpink"]), "说你甚至能在它们死后为它们找到用处，而且", App.UI.DOM.makeElement("span", "hope", ["mediumaquamarine"]), "类似的命运也在等着他们。");
		App.Events.addNode(t, r, "p");
		for (const aliveSlave of getSlaves().filter(s => s.fetish !== Fetish.MINDBROKEN && s.devotion < 50).values()) {
			aliveSlave.devotion -= 5;
			aliveSlave.trust -= (aliveSlave.diet === "fattening" || aliveSlave.weight > 10 ? 10 : 5);
		}

		for (const aliveSlave of getSlaves().filter(s => s.fetish !== Fetish.MINDBROKEN && s.devotion >= 85).values()) {
			aliveSlave.devotion += 5;
			aliveSlave.trust += 5;
		}

		if (isShelterSlave(slave)) {
			V.shelterAbuse++;
		}
		removeSlave(slave, {dead: true});
		/*
		if (generateEnemies === 1) {
			V.MOD_enemyList = V.MOD_enemyList || [];
			for (let i = 0; i < 6; i++) {
					const pram = {minAge: 38, maxAge: 44, ageOverridesPedoMode: 1, disableDisability: 1};
					slave = GenerateNewSlave(V.seeDicks === 0 ? "XX" : "XY", pram);
					slave.devotion = -20;
					slave.trust = -2;
					slave.oldDevotion = -20;
					slave.origin = "$He曾和你一样是生态建筑的所有者，但犯下了侮辱你的错误。";
					slave.career = "a slave";
					slave.prestige = 3;
					slave.prestigeDesc = "你突袭了 $his 的生态城市，杀死了 $his 的守卫，并奴役了 $him，以报复其在晚宴上对你的侮辱。";
					setHealth(_slave, 20, random(5, 15), 0, 0, 0);
					slave.dick = 5;
					slave.balls = 5;
					slave.intelligenceImplant = 1;
					V.MOD_enemy = {leader: 0, numSlave: 0, slaveTotalHP: 0, numDrone: 0, droneTotalHP: 0, numMerc: 0, mercTotalHP: 0, weekCreated: 0, enemyIndex: -1, hostility: 0};
					V.MOD_enemy.leader = _slave;
					V.MOD_enemy.weekCreated = V.week;
					V.MOD_enemy.numSlave = random(Math.trunc(getSlaves().length * 0.7), Math.trunc(getSlaves().length * 1.3));
					V.MOD_enemy.numDrone = random(25, 75);
					V.MOD_enemy.numMerc = random(10, 60);
					V.MOD_enemyList.push(V.MOD_enemy);
			}
		}
		*/
	} else { // failed evening
		r.push(`由于你的大多数菜肴评价不佳，你的客人们`, App.UI.DOM.makeElement("span", "dissatisfied.", ["red"]));
		r.push(`他们把愤怒发泄在你的奴隶身上。你的奴隶被粗暴地性交和虐待。痛苦的哭喊和恳求怜悯的声音在你的餐厅里回荡。你决定让虐待继续下去，因为你不想进一步激怒你的客人。你强迫地微笑着看着你最喜欢的奴隶被抽打、鞭打、勒颈和用香烟烧伤。`);
		r.push(`你的一些倒霉奴隶的健康`, App.UI.DOM.makeElement("span", "reduced.", ["red"]));
		r.push(`All of your slaves`, App.UI.DOM.makeElement("span", "respect you less", ["mediumorchid"]), "and", App.UI.DOM.makeElement("span", "fear", ["gold"]), "你更多地这样做，因为你把声誉置于他们的福祉之上。");
		App.Events.addNode(t, r, "p");

		repX(forceNeg(dinnerRating * 100), "event");
		for (const aliveSlave of getSlaves().values()) {
			if (random(0, 1) > 0) {
				healthDamage(aliveSlave, 10);
			}
			aliveSlave.devotion -= 5;
			aliveSlave.trust -= 5;
		}

		if (V.HeadGirlID !== 0 && slave.assignment !== "be your Head Girl") {
			const {His2, He2, his2, he2, him2, girl2, himself2} = getPronouns(S.HeadGirl).appendSuffix("2");
			r = [];
			r.push(`你注意到一群客人把你的女管事堵在角落。这群人中有一些非常有权势的人。他们大多是方舟城的所有者，其中一些人的方舟城比你的更强大。`);
			r.push(`${S.HeadGirl.slaveName}试图溜走，但${he2}被这群人的头目掐住了脖子。他用力把${him2}拽倒在地。`);
			r.push(`${S.HeadGirl.slaveName}知道不该反抗，尽管${his2}身为你的首席女孩，${he2}仍然是个奴隶。奴隶不会对主人动手，即使那不是${his2}自己的主人。`);
			r.push(`首领撕下 ${his2} 的裙子，露出 ${his2} 赤裸的胸膛。当 ${he2} 被几个男人抬到匆忙清空的餐厅桌子上时，你的女管家吓得呆住了。${His2} 的目光绝望地寻找着你。`);
			r.push(`你是唯一能阻止这件事的人。只需要你一句话。`);
			r.push(`${S.HeadGirl.slaveName}的目光与你相遇；${his2}脸上如释重负的神情很快被悲哀的领悟取代——你不会插手。`);
			r.push(`${His2} 的嘴勉强做出“${getWrittenTitle(S.HeadGirl)}”的口型，你摇了摇头，于是 ${He2} 闭上 ${his2} 的嘴，听任 ${himself2} 接受 ${his2} 的命运。`);
			App.Events.addNode(t, r, "div");

			r = [];
			r.push(`你的首席女奴被面朝下放在餐厅桌角上，${his2} 的胳膊${hasBothArms(S.HeadGirl) ? 's' : ''}和腿${hasBothLegs(S.HeadGirl) ? 's' : ''}被四个男人按住。${He2} 感到有一只手按在 ${his2} 的屁股上粗鲁地揉捏，接着另一只手按住另一侧臀瓣，粗暴地掰开 ${his2} 的两瓣臀肉，以便更好地进入。`);
			if (S.HeadGirl.vagina >= 0 && canDoVaginal(S.HeadGirl)) {
				r.push(`一根手指沿着${his2}的裂缝滑动，找到那处湿润的来源，用力地探入。又添上一根手指，手开始粗暴地揉弄${him2}。几秒钟后，又加入第三根、第四根手指，将${his2}的阴道撑开。`);
				r.push(`${S.HeadGirl.slaveName} 高声尖叫，整个手突然被塞进 ${his2} 的阴道里，毫无预警。`);
				r.push(`${his2} pussy has`, App.UI.DOM.makeElement("span", "loosened", ["lime"]));
				S.HeadGirl.vagina++;
			}
			r.push(`一个人走到${S.HeadGirl.slaveName}的头部，将他的阴茎插入到${his2}的口中，粗暴地fuck着${his2}的喉咙。他将阴茎深深插入到${his2}的喉咙中，一直到他的睾丸。`);
			r.push(`他双手环住 ${his2} 的脖子，每次抽送都用力掐紧。你的首席女奴脸涨得通红，${He2} 无法自控地干呕。${his2} 双眼翻白，另一个男人将硬挺的阴茎捅进 ${his2} 的肛门，毫不留情地鸡奸 ${him2}。`);
			r.push(`当你的首席女奴痛得发出凄厉的吱吱声时，几名客人纷纷拿起叉子，狠狠地捅进${his2}的屁股和${his2}的背，一边用叉子戳得鲜血四溅，一边疯狂地高喊着“更多肉……更多肉……”和“叫吧，小猪，叫吧，再叫大声点。”你无力地瘫坐在长桌首座的椅子上，身体因羞辱与痛苦而颤抖。你拼命咽下一大口酒，努力压制住内心翻涌的怒火，强忍着不去下令让安保无人机向那些男人开火，尽管他们正用沾满血污的叉子在你的女奴身上肆意践踏。`);
			r.push(`你知道他们绝不敢伤害你的首席女孩，至少不会造成永久伤害，也不会是远程手术无法修复的程度。倒不是说你对奴隶没做过更糟的事，但信息很明确：对你首席女孩的袭击是对你的不敬和侮辱。强奸你的首席女孩就等于强奸你。`);
			r.push(`你盯着那群男人在你自己的餐桌尽头轮奸你的首席女孩，怒火燃烧着他们的`, App.UI.DOM.makeElement("span", "姓名与面容", ["yellow"]), `将它们轮流插入你的记忆中 ${him2}。它们利用 ${his2} 每个洞。当它们完成时，${He2} 被留在地板上，伤痕累累，身上沾满了精液和血液，来自表面的伤口。`);
			r.push(`狼群的首领掏出他半硬的阴茎，`);
			if (V.seePee === 1) {
				r.push(`把尿撒在你的女奴长身上，作为对你的最后羞辱。可怜的${girl2}已经精疲力竭，${He2}甚至没有因为尿液打在${his2}脸上而退缩。他朝你的女奴长撒完尿，然后`);
			} else {
				r.push(`射得你首席女孩满脸都是，明显是故意对准${his2}的眼睛。可怜的${girl2}已经精疲力竭，面对这针对你的最后羞辱，${He2}甚至连躲都没躲一下。完事后，他`);
			}
			r.push(`转向你，微笑着说道：`);
			App.Events.addNode(t, r, "div");

			r = [];
			r.push(App.UI.DOM.makeElement("span", `"我必须恭喜你，${V.PC.title > 0 ? 'sir' : 'madam'}，`, ["note"]));
			r.push(App.UI.DOM.makeElement("span", `你训练出了一个优秀顺从的奴隶。${He2}显然很清楚${his2}的处境。”`, ['note']));
			r.push(`你咬紧牙关强装笑容，心里默念着那句老话：`, App.UI.DOM.makeElement("span", "复仇是一道最好冷着吃的菜。", ["yellow"]), `你今晚树了一些敌人；你开始计划对他们所有人发动军事征服。你会很享受攻入他们的生态建筑，让他们为这次侮辱付出代价。`);
			App.Events.addNode(t, r, "p");

			App.Events.addNode(t, [`你的首席女孩遭受的虐待已经`, App.UI.DOM.makeElement("span", `decreased ${his2} health`, ["health", "dec"]), `${his2} 和 ${He2} 是`, App.UI.DOM.makeElement("span", "less devoted", ["mediumorchid"]), `对你，因为你允许${him2}被虐待。`], "div");
			healthDamage(S.HeadGirl, 20);
			S.HeadGirl.devotion -= 20;
		}

		App.Events.addNode(t, [], "p");
		// Clean up and slaves reactions
		App.Events.addNode(t, ["当最后一位客人醉醺醺地踉跄着走出你的门后，你的奴隶们便开始了艰巨的清理工作。"], "div");
		for (const aliveSlave of getSlaves().filter(s => s.fetish !== Fetish.MINDBROKEN && s.devotion < 50).values()) {
			let relation;
			let feeling;
			const {his3, sister3, daughter3} = getPronouns(aliveSlave).appendSuffix("3");
			if (slave.mother === aliveSlave.ID || slave.father === aliveSlave.ID) {
				relation = `${daughter3}`;
				feeling = "distraught";
				aliveSlave.devotion -= (slave.mother === aliveSlave.ID ? 20 : 10);
				aliveSlave.trust -= (slave.mother === aliveSlave.ID ? 20 : 10);
			}
			if (slave.ID === aliveSlave.father || slave.ID === aliveSlave.mother) {
				relation = (slave.ID === aliveSlave.father ? "father" : "mother");
				feeling = "grieved";
				aliveSlave.devotion -= (slave.ID === aliveSlave.father ? 10 : 20);
				aliveSlave.trust -= (slave.ID === aliveSlave.father ? 10 : 20);
			}
			switch (areSisters(slave, aliveSlave)) {
				case 1:
					relation = "twin";
					feeling = "devastated";
					aliveSlave.devotion -= 30;
					aliveSlave.trust -= 30;
					break;
				case 2:
					relation = `${sister3}`;
					feeling = "grieved";
					aliveSlave.devotion -= 20;
					aliveSlave.trust -= 20;
					break;
				case 3:
					relation = `half-${sister3}`;
					feeling = "disheartened";
					aliveSlave.devotion -= 10;
					aliveSlave.trust -= 10;
					break;
			}
			if (relation) {
				App.Events.addNode(t, [`${aliveSlave.slaveName} is`, App.UI.DOM.makeElement("span", feeling, ["mediumorchid"]), `你吃了${his3} ${relation}，还`, App.UI.DOM.makeElement("span", "fears", ["gold"]), `下一个就轮到${his3}了。`], "div");
			}
		}

		for (const aliveSlave of getSlaves().filter(s => s.fetish !== Fetish.MINDBROKEN && s.devotion >= 85).values()) {
			let relation;
			let feeling;
			const {his3, sister3, daughter3} = getPronouns(aliveSlave).appendSuffix("3");
			if (slave.mother === aliveSlave.ID || slave.father === aliveSlave.ID) {
				relation = `${daughter3}`;
				feeling = "honored";
				aliveSlave.devotion += (slave.mother === aliveSlave.ID ? 20 : 10);
				aliveSlave.trust += (slave.mother === aliveSlave.ID ? 20 : 10);
			}
			if (slave.ID === aliveSlave.father || slave.ID === aliveSlave.mother) {
				relation = (slave.ID === aliveSlave.father ? "father" : "mother");
				feeling = "honored";
				aliveSlave.devotion += (slave.ID === aliveSlave.father ? 10 : 20);
				aliveSlave.trust += (slave.ID === aliveSlave.father ? 10 : 20);
			}
			switch (areSisters(slave, aliveSlave)) {
				case 1:
					relation = "twin";
					feeling = "honored";
					aliveSlave.devotion += 30;
					aliveSlave.trust += 30;
					break;
				case 2:
					relation = `${sister3}`;
					feeling = "honored";
					aliveSlave.devotion += 20;
					aliveSlave.trust += 20;
					break;
				case 3:
					relation = `half-${sister3}`;
					feeling = "honored";
					aliveSlave.devotion += 10;
					aliveSlave.trust += 10;
					break;
			}
			if (relation) {
				App.Events.addNode(t, [`${aliveSlave.slaveName} 是你忠实的妓女，她`, App.UI.DOM.makeElement("span", feeling, ["hotpink"]), `你吃了${his3} ${relation}，还`, App.UI.DOM.makeElement("span", "pray", ["mediumaquamarine"]), `接下来轮到 ${his3} 证明她的忠诚了。`], "div");
			}
		}

		let aliveSlave = getSlaves().find(s => s.ID === slave.relationshipTarget && s.fetish !== Fetish.MINDBROKEN)?.value;
		if (slave.relationship !== 0 && aliveSlave) {
			const {his3} = getPronouns(aliveSlave).appendSuffix("3");
			App.Events.addNode(t, [`${aliveSlave.slaveName} is`, App.UI.DOM.makeElement("span", "distraught", ["mediumorchid"]), `那你吃掉了${his3}最好的安慰和陪伴，在一生的束缚中。`], "div");
			aliveSlave.devotion -= aliveSlave.relationship * 5;
			aliveSlave.devotion -= 20;
		}

		aliveSlave = getSlaves().find(s => s.ID === slave.rivalryTarget && s.fetish !== Fetish.MINDBROKEN)?.value;
		if (slave.rivalry !== 0 && aliveSlave) {
			const {his3, He3} = getPronouns(aliveSlave).appendSuffix("3");
			App.Events.addNode(t, [`${aliveSlave.slaveName} is`, App.UI.DOM.makeElement("span", "pleased", ["hotpink"]), `这样${He3}就不必再见到${his3}的情敌了。`], "div");
			aliveSlave.devotion += aliveSlave.rivalry * 5;
		}

		r = [];
		r.push(`尚未崇拜你的那些奴隶`, App.UI.DOM.makeElement("span", "resent", ["mediumorchid"]), "你巨大的胃口和", App.UI.DOM.makeElement("span", "fear", ["mediumaquamarine"]), "类似的命运也在等着他们。");
		r.push(`The fat slaves are`, App.UI.DOM.makeElement("span", "worried", ["gold"]), "它们正被养肥以供食用。");
		r.push(`但你那些虔诚的奴仆是`, App.UI.DOM.makeElement("span", "pleased", ["hotpink"]), "说你甚至能在它们死后为它们找到用处，而且", App.UI.DOM.makeElement("span", "hope", ["mediumaquamarine"]), "类似的命运也在等着他们。");
		App.Events.addNode(t, r, "p");
		for (const aliveSlave of getSlaves().filter(s => s.fetish !== Fetish.MINDBROKEN && s.devotion < 50).values()) {
			aliveSlave.devotion -= 5;
			aliveSlave.trust -= (aliveSlave.diet === "fattening" || aliveSlave.weight > 10 ? 10 : 5);
		}

		for (const aliveSlave of getSlaves().filter(s => s.fetish !== Fetish.MINDBROKEN && s.devotion >= 85).values()) {
			aliveSlave.devotion += 5;
			aliveSlave.trust += 5;
		}

		if (isShelterSlave(slave)) {
			V.shelterAbuse++;
		}
		removeSlave(slave, {dead: true});
		/*
		if (generateEnemies === 1) {
			V.MOD_enemyList = V.MOD_enemyList || [];
			for (let i = 0; i < 6; i++) {
					const pram = {minAge: 38, maxAge: 44, ageOverridesPedoMode: 1, disableDisability: 1};
					slave = GenerateNewSlave(V.seeDicks === 0 ? "XX" : "XY", pram);
					slave.devotion = -20;
					slave.trust = -2;
					slave.oldDevotion = -20;
					slave.origin = "$He曾和你一样是生态建筑的所有者，但犯下了侮辱你的错误。";
					slave.career = "a slave";
					slave.prestige = 3;
					slave.prestigeDesc = "你突袭了 $his 的生态城市，杀死了 $his 的守卫，并奴役了 $him，以报复其在晚宴上对你的侮辱。";
					setHealth(_slave, 20, random(5, 15), 0, 0, 0);
					slave.dick = 5;
					slave.balls = 5;
					slave.intelligenceImplant = 1;
					V.MOD_enemy = {leader: 0, numSlave: 0, slaveTotalHP: 0, numDrone: 0, droneTotalHP: 0, numMerc: 0, mercTotalHP: 0, weekCreated: 0, enemyIndex: -1, hostility: 0};
					V.MOD_enemy.leader = _slave;
					V.MOD_enemy.weekCreated = V.week;
					V.MOD_enemy.numSlave = random(Math.trunc(getSlaves().length * 0.7), Math.trunc(getSlaves().length * 1.3));
					V.MOD_enemy.numDrone = random(25, 75);
					V.MOD_enemy.numMerc = random(10, 60);
					V.MOD_enemyList.push(V.MOD_enemy);
			}
		}
		*/
	}

	return t;
	/**
	 * @param {string} name title of dish
	 */
	function getDish(name) {
		const t = new DocumentFragment();
		let r = [];
		let dishRating = 5;
		let override;

		if (name !== "Roast Long Pig") {
			r.push(`下一道菜是 ${name === "Baby Veal Ragout" ? `a bonus dish` : ``}`);
		} else {
			r.push('你的奴隶们开始端上主菜，');
		}
		r.push(App.UI.DOM.makeElement("span", `${name}:`, ["bold", "note"]));

		switch (name) {
			case "Dicky Roll":
				dishRating = slave.dick; // the dick is numbered from 0 to 5 - this isn't a problem at all
				r.push(`${slave.slaveName}'s penis is wrapped in a spring roll wrapper, deep fried and placed on a plate. Green lettuce decorates the plate along with a side of dipping sauce.`);
				if (slave.dick >= 5) {
					r.push(`阴茎巨大的长度与粗细令宾客们大为惊叹，看到这道菜时全都垂涎欲滴。`);
				} else if (slave.dick >= 4) {
					r.push(`阴茎的巨大尺寸令客人们印象深刻，看到这道菜时不禁垂涎欲滴。`);
				} else if (slave.dick >= 3) {
					r.push(`The regular size of the penis did not impress your guests much. Nevertheless they are looking forward to tasting the delicacy.`);
				} else if (slave.dick >= 2) {
					r.push(`阴茎的娇小尺寸让客人们对这道菜的分量感到失望。`);
				} else {
					r.push(`阴茎的微小尺寸让客人们对这道令人失望的菜大笑不止。`);
				}
				if (slave.balls >= 5) {
					r.push(`As you bite into the dick your palate is treated with a rich salty taste at the center of your dicky roll. You smile as you know this is the taste of cum trapped in the shaft of the penis at the moment of death. Your guests also greatly enjoy this exotic taste.`);
				} else if (slave.balls >= 4) {
					r.push(`As you bite into the dick your palate is treated with a distinct salty taste at the center of your dicky roll. You smile as you know this is the taste of cum trapped in the shaft of the penis at the moment of death. Your guests also enjoy this exotic taste.`);
					dishRating -= 0.5;
				} else if (slave.balls >= 3) {
					r.push(`As you bite into the dick your palate is treated with a faint salty taste at the center of your dicky roll. You smile as you know this is the taste of cum trapped in the shaft of the penis at the moment of death. Your guests also enjoy this exotic taste.`);
					dishRating--;
				} else if (slave.balls >= 2) {
					r.push(`As you bite into the dick your palate is treated with a hint of salty taste at the center of your dicky roll. You smile as you know this is the taste of cum trapped in the shaft of the penis at the moment of death. Your guests also enjoy this exotic taste.`);
					dishRating -= 1.5;
				} else if (slave.balls >= 1) {
					r.push(`As you bite into the dick your palate is treated with barely a hint of salty taste at the center of your dicky roll. You smile as you know this is the taste of cum trapped in the shaft of the penis at the moment of death. Your guests also enjoy this exotic taste.`);
					dishRating -= 2;
				} else {
					r.push(`As you bite into the dick you feel as if this dish is missing something. A certain 'je ne sais quoi'.`);
					dishRating -= 2.5;
				}
				break;
			case "Testy Meat Balls":
				dishRating = slave.balls; // I give up. Each and every dish will need a rework and score redesign. Definitely some crazy potential with FSs to do some interesting things.
				App.Events.addNode(t, [`${slave.slaveName}'s 的睾丸裹上橄榄油并翻炒éed.`]);
				break;
			case "Camel Toe steak":
				r.push(`${slave.slaveName}'s 的小穴像牛排一样烤制。`);
				if (slave.clit >= 2) { // These would all need to take into account clitoral hoods
					r.push(`${His} 巨大的阴蒂从骆驼趾中凸出，是这道菜的点睛之笔。`);
				} else if (slave.clit >= 1) {
					r.push(`${His} 硕大的阴蒂从骆驼趾中凸出，让这道菜赏心悦目。`);
					dishRating -= 0.5;
				} else if (slave.dick >= 5) {
					r.push(`${His} 巨大的龟头被切成两半，分别摆放在骆驼趾两侧，使这道菜锦上添花。`);
				} else if (slave.dick < 5) {
					r.push(`${His} 微小的龟头被切成两半，分别摆放在骆驼趾两侧，让这道菜赏心悦目。`);
					dishRating -= 0.5;
				} else {
					r.push(`${His} 小小的阴蒂藏在骆驼趾内，对这道菜的摆盘毫无助益。`);
					dishRating -= 2;
				}
				if (slave.labia >= 2) {
					r.push(`${His} huge labia taste delicious.`);
				} else if (slave.labia >= 1) {
					r.push(`${His} large labia is tasty.`);
					dishRating -= 0.5;
				} else {
					r.push(`${His} 小巧的阴唇让你和宾客意犹未尽。`);
					dishRating -= 2;
				}
				break;
			case "Baby Veal Ragout":
				override = true;
				r.push(`${slave.slaveName} was pregnant so ${he} 有一道特别的附加菜可以招待宾客。 ${His} 胎儿在醋汁中煮沸，再用黄油炖煮。`);
				if (slave.preg >= slave.pregData.normalBirth/1.6) {
					r.push(`客人们对这道菜超大的分量感到满意。`);
				} else if (slave.preg >= slave.pregData.normalBirth/2) {
					r.push(`客人们对这道菜丰盛的分量感到满意。`);
					dishRating--;
				} else if (slave.preg >= slave.pregData.normalBirth/2.66) {
					r.push(`客人们对这道菜适中的分量感到满意。`);
					dishRating -= 2;
				} else {
					r.push(`客人们对这道菜偏小的分量有些失望。`);
					dishRating -= 3;
				}
				break;
			case "Titty Tartare":
				r.push(`${slave.slaveName}'s tits are chopped into tiny cube size pieces mixed with onions, capers and seasoning. It is served raw with an egg yolk on top and a side of French fries.`);
				if (slave.boobsImplant > 0) {
					r.push(`As you and your guests take your first bite of the tartare you immediately spit out the meat. Who would have thought silicone is not edible.`);
					r.push(`You have neglected to remove ${his} breast implants before serving the titty tartare. The dish is now ruined. Your guests are`, App.UI.DOM.makeElement("span", "displeased", ["red"]), `因为你不够注重细节。`);
					dishRating = 0;
					repX(-500, "event");
				} else {
					if (slave.boobs >= 4800) {
						r.push(`${His} monstrous boobs are very tender and juicy. There are also enough servings to keep all of your guests satisfied.`);
					} else if (slave.boobs >= 2400) {
						r.push(`${His} massive boobs are tender and juicy. Your guests are satisfied with the generous portions.`);
						dishRating--;
					} else if (slave.boobs >= 1600) {
						r.push(`${His} huge boobs are tender. Your guests are satisfied with the portions.`);
						dishRating -= 2;
					} else if (slave.boobs >= 800) {
						r.push(`${His} big boobs are tender and tasty. Your guests are satisfied with the portions, but wished for more.`);
						dishRating -= 3;
					} else if (slave.boobs >= 500) {
						r.push(`${His} small boobs are tender. Your guests are disappointed with their portions.`);
						dishRating -= 4;
					} else {
						r.push(`${His} 不存在的胸部让客人们很失望。`);
						dishRating -= 5;
					}
					if (slave.lactation >= 2) {
						r.push(`当你和客人们享用鞑靼肉时，突然听到坐在你旁边的客人发出一声巨响的嘎吱声。`);
						r.push(`你看到鲜血从他口中喷涌而出，他吐出了崩裂的牙齿，还有一枚泌乳植入物。`);
						r.push(`你连连道歉，并付给那人 ${num(10000)} as compensation.`);
						r.push(`The rest of your guests are`, App.UI.DOM.makeElement("span", "not happy", ["red"]), `你给他们端上了掺药的肉。`);
						dishRating = 0;
						repX(-1000, "event");
						cashX(-10000, "event");
					} else if (slave.lactation > 0) {
						r.push(`You detect a hint of creamy taste to your tartare. The clearly lactating breast earns the dish an extra star.`);
						dishRating++;
					}
				}
				break;
			case "Roast Long Pig":
				r.push(`${slave.slaveName} is carried out with ${his} 烤至完美的金棕色。 ${He} 裹上了烧烤酱，滴着 ${his} own juices. The apple is still in ${his} 嘴。`);
				if (slave.vagina === 0) {
					r.push(`${slave.slaveName} was a virgin. Eating of maiden meat is thought to be highly prestigious. It earns you an extra star for this dish.`);
					dishRating++;
				}
				if (slave.physicalAge >= 60) {
					r.push(`${slave.slaveName} was old. ${His} meat is tough and leathery.`);
					dishRating -= 2;
				} else if (slave.physicalAge >= 40) {
					r.push(`${slave.slaveName} was middle aged. ${His} meat is stringy.`);
					dishRating--;
				} else if (slave.physicalAge >= 20) {
					r.push(`${slave.slaveName} was young. ${His} meat is tender.`);
				} else {
					r.push(`${slave.slaveName} was very young. ${His} meat is very tender.`);
					dishRating++;
				}
				if (slave.weight > 95) {
					r.push(`${slave.slaveName} 太肥了，让这道菜吃起来非常油腻。`);
					dishRating -= 2;
				} else if (slave.weight > 30) {
					r.push(`${slave.slaveName} 太肥了，让这道菜吃起来很油腻。`);
					dishRating--;
				} else if (slave.weight > 10) {
					r.push(`${slave.slaveName} 多汁却不油腻。 ${He} is a prime piece of meat.`);
					dishRating += 0.5;
				} else if (slave.weight >= -10) {
					r.push(`${slave.slaveName} was lean. ${He} is a good piece of meat.`);
				} else if (slave.weight >= -30) {
					r.push(`${slave.slaveName} was thin. ${He} 肉不够你和客人们吃。`);
					dishRating -= 0.5;
				} else if (slave.weight >= -95) {
					r.push(`${slave.slaveName} was too skinny. ${He} 骨头上几乎没什么肉。`);
					dishRating--;
				} else {
					r.push(`${slave.slaveName} was emaciated. ${He} has only bones and skin.`);
					dishRating -= 2;
				}
				if (slave.muscles > 95) {
					r.push(`${slave.slaveName} 肌肉和筋腱太多。 ${His} meat is too chewy.`);
					dishRating -= 0.5;
				} else if (slave.muscles > 50) {
					r.push(`${slave.slaveName} has strong muscles. It gives ${his} meat a very tasty texture.`);
					dishRating += 0.5;
				} else if (slave.muscles > 5) {
					r.push(`${slave.slaveName} has toned muscles. It gives ${his} meat a tasty texture.`);
				} else {
					r.push(`${slave.slaveName} has no muscles. It gives ${his} meat a plain texture.`);
					dishRating--;
				}
				if (slave.lipsImplant > 0) {
					r.push(`All of sudden one of your guests' face turns red, then purple. It is clear he is choking on something.`);
					r.push(`你从座位上跳起来，冲到他身边，开始施行海姆立克急救法。`);
					r.push(`在你第三次冲击他的腹部时，一块唇部植入物从他嘴里飞了出来，正中另一位客人的脸。`);
					r.push(`You apologize profusely for your carelessness in selecting the meat. The rest of your guests had a great laugh at your`, App.UI.DOM.makeElement("span", "expense.", ["red"]));
					dishRating -= 5;
					repX(-500, "event");
				} else if (slave.buttImplant > 0) {
					r.push(`All of sudden one of your guests clutches his chest. His face turns pale as a ghost, foaming at the mouth falls over onto the table.`);
					r.push(`You rush over to him, it is clear he is not breathing. You don't know what's wrong with him.`);
					r.push(`It could not have been poison, since any toxins in the food would have been detected by your personal assistant. You order your slave to rush the man to the nearest emergency clinic.`);
					r.push(`You were informed later that he had died from ingesting a silicone butt implant. Your reputation`, App.UI.DOM.makeElement("span", "suffers", ["red"]), `因这起事件而大幅受损。`);
					dishRating -= 10;
					repX(-5000, "event");
				}
				break;
		}
		App.Events.addNode(t, r, "div");

		dishRating = Math.clamp(dishRating, 0, 5);
		dinnerRating += dishRating;

		r = [];
		r.push(`This dish earned a score of ${dishRating} out of 5 stars. Your reputation has`);
		r.push(App.UI.DOM.makeElement("span", (dishRating >= 2 || override ? "increased." : "decreased."), [dishRating >= 2 || override ? "green" : "red"]));
		if (dishRating >= 2 || override) {
			repX(dishRating * 100, "event");
		} else {
			repX(forceNeg(dishRating >= 0 ? (dishRating * 20) : 100), "event");
		}
		App.Events.addNode(t, r, "div");

		return App.UI.DOM.makeElement("p", t);
	}
};
