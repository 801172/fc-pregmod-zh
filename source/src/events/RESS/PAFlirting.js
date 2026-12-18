// cSpell:ignore aaaaaall, miiiine

App.Events.RESSPAFlirting = class RESSPAFlirting extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.assistant.personality === 1,
			() => V.assistant.appearance !== "normal"
		]; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				canTalk,
				canSee,
				canHear,
				s => s.devotion > 50,
				s => s.trust > 75,
				s => s.assignment !== Job.QUARTER,
				s => s.energy > 60,
				s => ((canDoAnal(s) && s.anus > 0) || (canDoVaginal(s) && s.vagina > 0)),
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, his, him, himself, girl
		} = getPronouns(eventSlave);
		const {say} = getEnunciation(eventSlave);
		const belly = bellyAdjective(eventSlave);
		const desc = SlaveTitle(eventSlave);
		const {
			HeA, heA, HisA, hisA, himA, girlA, womanA, loliA
		} = getPronouns(assistant.pronouns().main).appendSuffix("一个");
		const assistantCap = capFirstChar(V.assistant.name);

		App.Events.drawEventArt(node, [eventSlave, "assistant"], "no clothing");

		let r = [];
		r.push(`Partway through`);
		r.push(App.UI.DOM.combineNodes(contextualIntro(V.PC, eventSlave, true), "'s"));
		r.push(`每周检查时，你必须离开一会儿去处理一件小事。检查如此忠诚的奴隶是一种享受，但你还是强行抽身。这样的牺牲是必须的。`);
		App.Events.addParagraph(node, r);

		r = [];
		r.push(`当你回来时，${desc} 裸着身子，舒服地裸着，正毫无羞耻地与 ${V.assistant.name} 调情。你的个人助理的 ${V.assistant.appearance} 虚拟形象在桌面上明亮地闪烁着，而 ${he} 和 ${eventSlave.slaveName} 正交换着越来越夸张的赞美。`);

		switch (V.assistant.appearance) {
			case "monstergirl":
				r.push(Spoken(eventSlave, `"I love your hair,"`), `the slave ${say}s.`, Spoken(eventSlave, `“你最近对它做过什么吗？”`));
				r.push(`${assistantCap} 危险地笑了笑，${hisA} 的触手头发张开，上面的吸盘开始搏动。“你的意思是不是‘我最近有没有用它干过谁’？我很想干你，”${heA} 低声柔语道。`);
				break;
			case "shemale":
				r.push(Spoken(eventSlave, `"I love your cock,"`));
				r.push(`the slave`);
				if (SlaveStatsChecker.checkForLisp(eventSlave)) {
					r.push(`lisps wistfully.`);
				} else {
					r.push(`sighs wistfully.`);
				}
				if (canAchieveErection(eventSlave) && eventSlave.dick < 5) {
					r.push(Spoken(eventSlave, `“我也想有那么大。”`));
				} else if (canAchieveErection(eventSlave)) {
					r.push(Spoken(eventSlave, `"大鸡巴最棒了。"`));
				} else if (eventSlave.dick > maxErectionSize(eventSlave)) {
					r.push(Spoken(eventSlave, `“真希望我的也能硬成那样。”`));
				} else {
					r.push(Spoken(eventSlave, `"我无法移开视线。"`));
				}
				r.push(`受到称赞后，${V.assistant.name} 看起来很得意。“是啊，挺棒的，”${heA} 咯咯笑道。`);
				break;
			case "amazon":
				r.push(Spoken(eventSlave, `“你又大又强壮，”`), `the slave ${say}s.`, Spoken(eventSlave, `"你看起来能给人一个很棒的拥抱。"`));
				r.push(`${assistantCap}脸红了。“嗯，那个，”${heA}说，${hisA}健壮的头像踢着脚跟。“我不行。但我很想给你一个！”`);
				break;
			case "businesswoman":
				r.push(Spoken(eventSlave, `“你那么自信又性感，”`), `the slave ${say}s.`, Spoken(eventSlave, `“我喜欢照你说的做。”`));
				r.push(`${assistantCap} 带着贵族般的神态青睐 ${him}。“嗯，你确实是个好奴隶，”${heA} 打量着他说道。“所以我想，我喜欢对你发号施令。”${HeA} 放下又交叠起 ${hisA} 的双腿。`);
				break;
			case "fairy":
				r.push(Spoken(eventSlave, `“你那么娇小可爱，”`), `the slave ${say}s.`, Spoken(eventSlave, `"和你在一起非常有趣。"`));
				r.push(`${assistantCap} 咯咯笑着，把 ${hisA} 的手捧到 ${hisA} 的脸前。“哎呀，你只是这么说罢了，”${heA} 害羞地说。“你自己也相当可爱呢！”${HeA} 来回轻快地飞动。`);
				break;
			case "pregnant fairy":
				r.push(Spoken(eventSlave, `“你那么娇小可爱，”`), `the slave ${say}s.`, Spoken(eventSlave, `"和你在一起非常有趣。"`));
				r.push(`${assistantCap}咯咯笑着，把${hisA}的手捧到${hisA}脸前。“哎呀，你只是这么说说罢了，”${heA}害羞地说。“你自己也很可爱嘛！”${HeA}一只手向下抚摸着${hisA}的肚子。`);
				break;
			case "cherub":
			case "schoolgirl":
				r.push(Spoken(eventSlave, `"You're so cute,"`), `the slave ${say}s.`, Spoken(eventSlave, `“这让事情变得有趣。”`));
				r.push(`${assistantCap}看起来很感动。"哇哦，"${heA}柔声说道，"我也爱你！"`);
				break;
			case "goddess":
			case "hypergoddess":
				r.push(Spoken(eventSlave, `“我喜欢你发光的样子，”`), `the slave ${say}s.`, Spoken(eventSlave, `“这真让人安心。”`));
				r.push(`${assistantCap} 露出母亲般灿烂的笑容。“那太好了，”${heA} 洪亮地说道，“我想给你最好的。”`);
				break;
			case "loli":
				r.push(Spoken(eventSlave, `"You're so cute,"`), `the slave ${say}s.`, Spoken(eventSlave, `“这真让人平静。”`));
				r.push(`${assistantCap}可爱地灿烂一笑。${HeA}轻声咯咯笑着。“我会只为你变得更可爱。”`);
				break;
			case "preggololi":
				r.push(Spoken(eventSlave, `"You're so cute,"`), `the slave ${say}s.`, Spoken(eventSlave, `“这真让人平静。”`));
				r.push(`${assistantCap}自豪地笑着。${HeA}大声咯咯笑，拍了拍${hisA}的肚子。"我会只为你变得更可爱。"`);
				break;
			case "angel":
				r.push(Spoken(eventSlave, `"我爱你的翅膀，"`), `the slave ${say}s.`, Spoken(eventSlave, `"它们真雄伟。"`));
				r.push(`${assistantCap}开心地笑着。"只要别让你惹上麻烦就好。"`);
				break;
			case "incubus":
				r.push(Spoken(eventSlave, `"You're so sexy,"`), `the slave ${say}s.`, Spoken(eventSlave, `在你身边我总是忍不住觉得好热。`));
				r.push(`${assistantCap}自豪地笑道：“如果我都不能让你兴奋起来，那我还算什么性爱恶魔？”`);
				break;
			case "succubus":
				r.push(Spoken(eventSlave, `"You're so sexy,"`), `the slave ${say}s.`, Spoken(eventSlave, `在你身边我总是忍不住觉得好热。`));
				r.push(`${assistantCap}自豪地笑道：“如果我都不能让你兴奋起来，那我还算什么性爱女恶魔？”`);
				break;
			case "imp":
				r.push(Spoken(eventSlave, `"You're so cute,"`), `the slave ${say}s.`, Spoken(eventSlave, `"It makes you fun."`));
				r.push(`${assistantCap} 咯咯笑道：“可不会因为几句恭维就免了你的鞭子和热蜡！”`);
				break;
			case "witch":
				r.push(Spoken(eventSlave, `"你真是，呃，很坚定，"`), `the slave ${say}s.`, Spoken(eventSlave, `"It makes you fun."`));
				r.push(`${assistantCap}咯咯笑着。“那我只好多陪你玩玩了。”`);
				break;
			case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
				r.push(Spoken(eventSlave, `"你真有趣，"`), `the slave ${say}s.`, Spoken(eventSlave, `"你总是有新东西可以炫耀。"`));
				r.push(`${assistantCap}笑了。"我总能找到办法钻进你的裤子里，何必费心拒绝呢？"`);
				break;
		}

		App.Events.addParagraph(node, r);
		App.Events.addResponses(node, [
			new App.Events.Result(`告诉你的私人助理赶紧去 fuck ${him}`, fuck),
			new App.Events.Result(`让奴隶直奔主题`, point),
		]);

		function fuck() {
			const frag = document.createDocumentFragment();
			r = [];
			let spokenResponse;
			r.push(`你问${V.assistant.name}，${heA}这样调情究竟想发展到哪一步。${HisA}的形象看着${eventSlave.slaveName}。“听到了吗，`);
			switch (V.assistant.appearance) {
				case "monstergirl":
					r.push(`人类？" ${heA}低吼道。"你们全都是我的！"`);
					spokenResponse = Spoken(eventSlave, `"哦不，我正在被献祭给一个强奸怪物，"`);
					break;
				case "shemale":
					r.push(`妓女？" ${heA}说道，拍打着${hisA}的嘴唇。"你属于我！"`);
					spokenResponse = Spoken(eventSlave, `"哦不，那东西根本不可能塞进我体内，"`);
					break;
				case "amazon":
					r.push(`奴隶？"${heA}咆哮着，用力搓着${hisA}的手掌。"你是我的战利品！"`);
					spokenResponse = Spoken(eventSlave, `"哦不，我被一个欲火中烧的亚马逊女战士抓住了，"`);
					break;
				case "businesswoman":
					r.push(`贱人？" ${heA} 冷冰冰地说，用 ${hisA} 的手指做出一个尖塔的形状。"你得让我满足！现在！"`);
					spokenResponse = Spoken(eventSlave, `"哦不，我成了一个好色的年长${womanA}淫欲的奴隶，"`);
					break;
				case "fairy":
				case "pregnant fairy":
					r.push(`“小可爱？”${heA}坏笑着咯咯说道，“你——全——都——是——我——的！”`);
					spokenResponse = Spoken(eventSlave, `"哦不，我是个好色仙女的淫荡欲望的奴隶，"`);
					break;
				case "schoolgirl":
					r.push(`小可爱？"${heA}急切地说，已经伸手向下开始自慰起来。"你要做我的炮友！"`);
					spokenResponse = Spoken(eventSlave, `“哦不，我得满足一个淘气的小学校${girlA}，”`);
					break;
				case "goddess":
					r.push(`${girl}？"${heA}满脸慈爱地说，"等我收拾完你，你就会和我一样怀孕了！"`);
					spokenResponse = Spoken(eventSlave, `“哦不，我就要被一位女神受孕了，”`);
					break;
				case "hypergoddess":
					r.push(`${girl}？" ${heA}慈祥地说。"等我收拾完你，你会连动都动不了！"`);
					spokenResponse = Spoken(eventSlave, `"哦不，我快要被一个 slut 女神爆开了，"`);
					break;
				case "loli":
					r.push(`${girl}？" ${heA} 脆弱地说。"如果你觉得我这么可爱，为什么不舔我的阴部呢？"`);
					spokenResponse = Spoken(eventSlave, `“哦不，我就要被一个${loliA}支配了，”`);
					break;
				case "preggololi":
					r.push(`${girl}？" ${heA} 脆弱地说。"如果你觉得我这么可爱，为什么不舔我的阴部呢？"`);
					spokenResponse = Spoken(eventSlave, `"哦不，我快要被一个 slutty ${loliA} 支配了，"`);
					break;
				case "angel":
					r.push(`${girl}？”${heA}幸福地说，“我要向你展示神圣的技巧！”`);
					spokenResponse = Spoken(eventSlave, `"哦不，我要被送上天堂了，"`);
					break;
				case "cherub":
					r.push(`“小可爱？”${heA}可爱地说，已经伸手向下开始揉弄起来。“今晚你就是我最好的朋友！”`);
					spokenResponse = Spoken(eventSlave, `"哦不，我要被一个喷水的小天使洗礼了，"`);
					break;
				case "incubus":
					r.push(`“阴茎套？" ${heA} 主导地说，已经完全勃起。"我会一直使用你，直到你只能想到阴茎！"`);
					spokenResponse = Spoken(eventSlave, `"哦不，我要被 fucking 到发疯了，"`);
					break;
				case "succubus":
					r.push(`贱人？" ${heA}带着主导的语气说，已经湿透了。"我要骑着你直到你精疲力尽！"`);
					spokenResponse = Spoken(eventSlave, `“哦不，我的性精华就要被夺走了，”`);
					break;
				case "imp":
					r.push(`妓女？" ${heA} 兴奋地说。"我要折磨你，直到你因愉悦而尖叫！"`);
					spokenResponse = Spoken(eventSlave, `"哦不，如果我不想受苦，最好开始舔了，"`);
					break;
				case "witch":
					r.push(`"性感吗？"${heA}急切地说，提起${hisA}的裙子，露出一个扭动的阴茎。"这一次，一个错误的咒语竟然奏效了！"`);
					spokenResponse = Spoken(eventSlave, `"哦不，我要被一个可怕的女巫侵犯了，"`);
					break;
				case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
					r.push(`nest?" ${heA} 兴奋地说，从 ${hisA} 的身体里形成多个阴茎。"我要把你填满蛋！"`);
					spokenResponse = Spoken(eventSlave, `"哦不，我要给一个怪胎当育儿所了，"`);
					break;
			}
			App.Events.addParagraph(frag, r);

			r = [];
			r.push(spokenResponse, `${desc}假装惊恐地倒吸一口气。你的私人助理连珠炮般地向${him}下达命令，让${him}在你办公室角落布置性玩具，以符合${hisA}的头像。`);
			App.Events.addParagraph(frag, r);

			r = [];
			const {heU, hisU} = getNonlocalPronouns(V.seeDicks).appendSuffix('U');
			r.push(`下一位接受检查的奴隶走进来，向端坐在办公桌后不动声色的你走来，但当${heU}注意到你办公室角落里发生的事情时，${heU}停下脚步盯着看。角落里的一块墙壁屏幕显示着${V.assistant.name}的头像`);
			switch (V.assistant.appearance) {
				case "monstergirl":
					r.push(`与 ${hisA} 的两个阴茎插入 ${eventSlave.slaveName} 的化身的肛门。下方，奴隶 ${himself} 是`);
					if (eventSlave.belly >= 300000) {
						r.push(`脸朝下，趴伏在${his} ${belly}上`);
						if (eventSlave.bellyPreg >= 3000) {
							r.push(`pregnancy,`);
						} else {
							r.push(`belly,`);
						}
					} else if (eventSlave.belly >= 5000) {
						r.push(`脸朝下，${his}的臀部高高撅起，把${his}献给${belly}。`);
						if (eventSlave.bellyPreg >= 3000) {
							r.push(`pregnancy`);
						} else {
							r.push(`belly`);
						}
						r.push(`room,`);
					} else {
						r.push(`face-down,`);
					}
					r.push(`与两台 fuckmachine 一起猛烈撞击`);
					if (canDoVaginal(eventSlave) && canDoAnal(eventSlave)) {
						r.push(`${him}: 一个在阴道里，一个在肛门里。`);
						seX(eventSlave, "vaginal", "assistant", "penetrative");
						seX(eventSlave, "anal", "assistant", "penetrative");
					} else if (canDoVaginal(eventSlave)) {
						r.push(`${his} 小穴。`);
						seX(eventSlave, "vaginal", "assistant", "penetrative", 2);
					} else {
						r.push(`${his} 臀部。`);
						seX(eventSlave, "anal", "assistant", "penetrative", 2);
					}
					break;
				case "shemale":
					r.push(`${hisA}的第三条腿在里面`);
					if (canDoVaginal(eventSlave)) {
						r.push(`${eventSlave.slaveName}的化身的阴户。在下面，奴隶${himself}正在从装有异常巨大阴茎的性机器中接受阴道性交。`);
						seX(eventSlave, "vaginal", "assistant", "penetrative");
					} else {
						r.push(`${eventSlave.slaveName}的化身的屁股。在下面，奴隶${himself}正在用一个 absurdly 大的 dildo 的 fuckmachine 进行肛交。`);
						seX(eventSlave, "anal", "assistant", "penetrative");
					}
					break;
				case "amazon":
					r.push(`用一个雕刻精美的骨头和皮革制成的 strapon 强烈地fuck ${eventSlave.slaveName}的化身。`);
					if (canDoVaginal(eventSlave)) {
						r.push(`在这之下，奴隶${himself}正在从一台性机器中接受猛烈的阴道性交。`);
						seX(eventSlave, "vaginal", "assistant", "penetrative");
					} else {
						r.push(`在这之下，奴隶${himself}正在从一台性机器中接受猛烈的肛交。`);
						seX(eventSlave, "anal", "assistant", "penetrative");
					}
					break;
				case "angel":
				case "businesswoman":
				case "cherub":
				case "loli":
				case "preggololi":
				case "schoolgirl":
					r.push(`正在被 ${eventSlave.slaveName} 的一个化身舔舐，而这个化身也在触碰 ${himself}。在下方，奴隶 ${himself} 正在对一个逼真的假阴蒂进行口交，同时还在自慰。`);
					seX(eventSlave, "oral", "assistant", "penetrative");
					break;
				case "fairy":
					if (eventSlave.height < 35) {
						if (eventSlave.dick > 0) {
							r.push(`在 ${eventSlave.slaveName} 的腿上跳动，并急切地接受 ${his} 的阴茎，终于享受与 ${hisA} 这样体型的人进行性爱。在下面，奴隶 ${himself} 正在插入一个“逼真”的小精灵娃娃，娃娃因精液而膨胀。`);
						} else {
							r.push(`双腿彼此绑在一起，热情地交叉摩擦，腰部以下沾满性液。在此之下，奴隶${himself}正在一个“逼真”的微型仙女玩偶的双腿之间磨蹭。`);
						}
					} else {
						r.push(`在${eventSlave.slaveName}的`);
						if (eventSlave.dick > 0) {
							r.push(`阴茎随着每一次顶入，撑起${hisA}的腹部`);
						} else {
							r.push(`hard clit`);
						}
						r.push(`的同时，一根藤蔓正温柔地穿透${him}的下方。在下方，奴隶${himself}正在插入一个‘逼真’的小精灵娃娃的阴道`);
						if (eventSlave.dick > 0) {
							r.push(`bloated with cum`);
						}
						r.push(`同时一个灵活的假阴茎温柔地插入 ${his} 的体内，`);
						if (canDoVaginal(eventSlave)) {
							r.push(` 小穴。 它是一个会射精的模型，目前正在向 ${his} 的阴道注入大量精液。`);
							seX(eventSlave, "vaginal", "assistant", "penetrative");
						} else {
							r.push(`屁股。这是一个喷射模型，它目前正在将大量精液注入 ${his} 的屁股中。`);
							seX(eventSlave, "anal", "assistant", "penetrative");
						}
					}
					break;
				case "pregnant fairy":
					if (eventSlave.height < 35) {
						if (eventSlave.dick > 0) {
							r.push(`仰躺在${hisA}的背上，${eventSlave.slaveName}轻柔地插入${himA}，双腿紧紧锁在${his}的腰间。${eventSlave.slaveName}喜欢抚摸着${his}`);
							if (hasBothArms(eventSlave)) {
								r.push(`hands`);
							} else {
								r.push(`hand`);
							}
							r.push(`覆盖在仙女怀孕的腹部上，而${he}则靠近吸吮仙女的乳房。在下面，奴隶${himself}正在插入一个“逼真”的小仙女玩偶，每次射精后，怀孕的腹部都会略微膨胀一些。`);
						} else {
							r.push(`双腿彼此绑在一起，轻轻交错摩擦，腰部以下沾满性液。${eventSlave.slaveName} 不时享受抚摸并亲吻怀孕的肚子。在这下方，奴隶 ${himself} 正在一个“逼真”的微型妖精人偶的双腿之间磨蹭。`);
						}
					} else {
						r.push(`捧着${hisA}的肚子，而${heA}正被${eventSlave.slaveName}的化身舔弄着，那个化身则正被两根藤蔓双重插入。在这下方，奴隶${himself}正用嘴舔弄一个“逼真”的微型精灵娃娃的阴部，同时被两根柔软的假阳具插入。它们是射精款，把它灌得${him}如此彻底，以至于每次抽插都会有一股假精液顺着${his}的腿流下，汇入地板上的水洼。`);
						seX(eventSlave, "oral", "assistant", "penetrative");
						if (canDoVaginal(eventSlave) && canDoAnal(eventSlave)) {
							seX(eventSlave, "vaginal", "assistant", "penetrative");
							seX(eventSlave, "anal", "assistant", "penetrative");
						} else if (canDoVaginal(eventSlave)) {
							seX(eventSlave, "vaginal", "assistant", "penetrative", 2);
						} else {
							seX(eventSlave, "anal", "assistant", "penetrative", 2);
						}
					}
					break;
				case "goddess":
					r.push(`温柔地与${eventSlave.slaveName}的化身做爱，其`);
					if (eventSlave.bellyPreg >= 1500) {
						r.push(`${belly}的孕肚里孩子越来越多。`);
					} else if (eventSlave.belly >= 1500) {
						r.push(`${belly}的肚子越来越大，踢动开始在其表面显现。`);
					} else {
						r.push(`肚子正渐渐胀大。`);
					}
					r.push(`在此之下，奴隶${himself}`);
					if (isItemAccessible.entry("a huge empathy belly", "bellyAccessory", eventSlave) === true) {
						r.push(`有一个巨大的共情肚腩垂在 ${his} 腰部，并且`);
					} else {
						r.push(`is`);
					}
					r.push(`taking a fuckmachine`);
					if (canDoVaginal(eventSlave)) {
						r.push(`in ${his} cunt;`);
						seX(eventSlave, "vaginal", "assistant", "penetrative");
					} else {
						r.push(`up ${his} butt;`);
						seX(eventSlave, "anal", "assistant", "penetrative");
					}
					r.push(`这是一个会喷射的模型，它被填满了${him}，以至于每一次插入都会让一股假精流下${his}的腿，汇入地板上的水坑。`);
					break;
				case "hypergoddess":
					r.push(`温柔地与${eventSlave.slaveName}的化身做爱，其`);
					if (eventSlave.bellyPreg >= 450000) {
						r.push(`${belly}怀孕的肚子因生命而迅速膨胀，蠕动的团块体积巨大，把${him}向上顶起。`);
					} else if (eventSlave.bellyPreg >= 1500) {
						r.push(`${belly}的孕肚正变得越来越紧绷，并因为${him}体内孕育的众多孩子而开始隆起。`);
					} else if (eventSlave.belly >= 1500) {
						r.push(`${belly}的肚子因${him}体内孕育的孩子数量而变得紧绷，开始鼓起来。`);
					} else {
						r.push(`腹部正变得极度膨胀。`);
					}
					r.push(`在此之下，奴隶${himself}`);
					if (isItemAccessible.entry("a huge empathy belly", "bellyAccessory", eventSlave) === true) {
						r.push(`有一个巨大的共情肚腩垂在 ${his} 腰部，并且`);
					} else {
						r.push(`is`);
					}
					r.push(`taking a fuckmachine`);
					if (canDoVaginal(eventSlave)) {
						r.push(`in ${his} cunt;`);
						seX(eventSlave, "vaginal", "assistant", "penetrative");
					} else {
						r.push(`up ${his} butt;`);
						seX(eventSlave, "anal", "assistant", "penetrative");
					}
					r.push(`这是一个会喷射的模型，它被填满了${him}，以至于每一次插入都会让一股假精流下${his}的腿，汇入地板上的水坑。`);
					break;
				case "incubus":
					r.push(`强有力地强奸着${eventSlave.slaveName}的化身，用一根刚好能填满${him}的阴茎。`);
					if (canDoVaginal(eventSlave)) {
						r.push(`在这之下，奴隶${himself}正在从一台性机器中接受猛烈的阴道性交；`);
						seX(eventSlave, "vaginal", "assistant", "penetrative");
					} else {
						r.push(`在这之下，奴隶${himself}正在从一台性机器中接受猛烈的肛交；`);
						seX(eventSlave, "anal", "assistant", "penetrative");
					}
					r.push(`这是一个会喷射的模型，它被填满了${him}，以至于每一次插入都会让一股假精流下${his}的腿，汇入地板上的水坑。`);
					break;
				case "succubus":
					if (canPenetrate(eventSlave)) {
						r.push(`骑在 ${eventSlave.slaveName} 的阴茎上时的方便垫子。在此之下，奴隶 ${himself} 正在用一个精细制作的女性下身中内置的逼真假阴道进行摩擦。`);
						seX(eventSlave, "penetrative", "assistant", "vaginal");
					} else {
						r.push(`正在被 ${eventSlave.slaveName} 的一个化身舔舐，而这个化身也在触碰 ${himself}。在下方，奴隶 ${himself} 正在对一个逼真的假阴蒂进行口交，同时还在自慰。`);
						seX(eventSlave, "oral", "assistant", "penetrative");
					}
					break;
				case "imp":
					r.push(`正被一位……的化身舔舐下体 ${eventSlave.slaveName}, who is touching ${himself} 同时小恶魔拽着一条连接着……的锁链 ${his} nipples with one hand and smacks ${him} with a riding crop with the other. Below this, the slave ${himself} 正一边自慰一边为逼真的假屄口交; a pair of`);
					if (eventSlave.nipples !== "fuckable") {
						r.push(`夹具附着在 ${his} 乳头上随机抽动`);
					} else {
						r.push(`振动器卡在 ${his} 乳头剧烈振动`);
					}
					r.push(`而一个装有鞭子的轮子不断抽打${his}的臀部和背部。`);
					seX(eventSlave, "oral", "assistant", "penetrative");
					break;
				case "witch":
					if (canDoVaginal(eventSlave) && canDoAnal(eventSlave)) {
						r.push(`拥有${hisA}条可抓握的阴茎，塞满了${eventSlave.slaveName}化身的每一个可用孔洞。在这之下，奴隶${himself}是`);
						if (eventSlave.belly >= 300000) {
							r.push(`脸朝下，趴伏在${his} ${belly}上`);
							if (eventSlave.bellyPreg >= 3000) {
								r.push(`pregnancy,`);
							} else {
								r.push(`belly,`);
							}
						} else if (eventSlave.belly >= 5000) {
							r.push(`脸朝下，${his}的臀部高高撅起，把${his}献给${belly}。`);
							if (eventSlave.bellyPreg >= 3000) {
								r.push(`pregnancy`);
							} else {
								r.push(`belly`);
							}
							r.push(`room,`);
						} else {
							r.push(`face-down,`);
						}
						r.push(`多个震动的 dildo 在 ${his} 的肛门和阴道中颤动。`);
						seX(eventSlave, "vaginal", "assistant", "penetrative", 2);
						seX(eventSlave, "anal", "assistant", "penetrative", 2);
					} else if (canDoVaginal(eventSlave)) {
						r.push(`拥有${hisA}条可抓握的阴茎，塞满了${eventSlave.slaveName}化身的每一个可用孔洞。在这之下，奴隶${himself}是`);
						if (eventSlave.belly >= 300000) {
							r.push(`脸朝下，趴伏在${his} ${belly}上`);
							if (eventSlave.bellyPreg >= 3000) {
								r.push(`pregnancy,`);
							} else {
								r.push(`belly,`);
							}
						} else if (eventSlave.belly >= 5000) {
							r.push(`脸朝下，${his}的臀部高高撅起，把${his}献给${belly}。`);
							if (eventSlave.bellyPreg >= 3000) {
								r.push(`pregnancy`);
							} else {
								r.push(`belly`);
							}
							r.push(`room,`);
						} else {
							r.push(`face-down,`);
						}
						r.push(`体内有多个振动的假阴茎在 ${his} 的阴道内颤动。`);
						seX(eventSlave, "vaginal", "assistant", "penetrative", 4);
					} else {
						r.push(`用 ${hisA} 的可抓握的阴茎塞进 ${eventSlave.slaveName} 的化身的肛门中。在下面，奴隶 ${himself} 是`);
						if (eventSlave.belly >= 300000) {
							r.push(`脸朝下，趴伏在${his} ${belly}上`);
							if (eventSlave.bellyPreg >= 3000) {
								r.push(`pregnancy,`);
							} else {
								r.push(`belly,`);
							}
						} else if (eventSlave.belly >= 5000) {
							r.push(`脸朝下，${his}的臀部高高撅起，把${his}献给${belly}。`);
							if (eventSlave.bellyPreg >= 3000) {
								r.push(`pregnancy`);
							} else {
								r.push(`belly`);
							}
							r.push(`room,`);
						} else {
							r.push(`face-down,`);
						}
						r.push(`体内有多个振动的假阴茎在 ${his} 的肛门内颤动。`);
						seX(eventSlave, "anal", "assistant", "penetrative", 4);
					}
					break;
				case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
					r.push(` ${hisA} 根触手塞满了 ${eventSlave.slaveName} 化身的每一个可用孔洞，快速将卵注入 ${his} 迅速膨胀的身体中。`);
					if (canDoVaginal(eventSlave) && canDoAnal(eventSlave)) {
						r.push(`在此之下，奴隶${himself}`);
						if (isItemAccessible.entry("a huge empathy belly", "bellyAccessory", eventSlave) === true) {
							r.push(`将一个巨大的共感腹部绑在${his}腰间，并且`);
						}
						r.push(`is`);
						if (eventSlave.belly >= 300000) {
							r.push(`脸朝下，趴伏在${his} ${belly}上`);
							if (eventSlave.bellyPreg >= 3000) {
								r.push(`pregnancy,`);
							} else {
								r.push(`belly,`);
							}
						} else if (eventSlave.belly >= 5000) {
							r.push(`脸朝下，${his}的臀部高高撅起，把${his}献给${belly}。`);
							if (eventSlave.bellyPreg >= 3000) {
								r.push(`pregnancy`);
							} else {
								r.push(`belly`);
							}
							r.push(`room,`);
						} else {
							r.push(`face-down,`);
						}
						r.push(`当一个性机器强力地fuck ${his} 的嘴、肛门和阴道时。`);
						seX(eventSlave, "vaginal", "assistant", "penetrative", 4);
						seX(eventSlave, "anal", "assistant", "penetrative", 4);
						seX(eventSlave, "oral", "assistant", "penetrative", 3);
					} else if (canDoVaginal(eventSlave)) {
						r.push(`在此之下，奴隶${himself}`);
						if (isItemAccessible.entry("a huge empathy belly", "bellyAccessory", eventSlave) === true) {
							r.push(`将一个巨大的共感腹部绑在${his}腰间，并且`);
						}
						r.push(`is`);
						if (eventSlave.belly >= 300000) {
							r.push(`脸朝下，趴伏在${his} ${belly}上`);
							if (eventSlave.bellyPreg >= 3000) {
								r.push(`pregnancy,`);
							} else {
								r.push(`belly,`);
							}
						} else if (eventSlave.belly >= 5000) {
							r.push(`脸朝下，${his}的臀部高高撅起，把${his}献给${belly}。`);
							if (eventSlave.bellyPreg >= 3000) {
								r.push(`pregnancy`);
							} else {
								r.push(`belly`);
							}
							r.push(`room,`);
						} else {
							r.push(`face-down,`);
						}
						r.push(`体内有多个振动的假阴茎在 ${his} 的阴道内颤动。`);
						seX(eventSlave, "vaginal", "assistant", "penetrative", 8);
						seX(eventSlave, "oral", "assistant", "penetrative", 3);
					} else {
						r.push(`在此之下，奴隶${himself}`);
						if (isItemAccessible.entry("a huge empathy belly", "bellyAccessory", eventSlave) === true) {
							r.push(`将一个巨大的共感腹部绑在${his}腰间，并且`);
						}
						r.push(`is`);
						if (eventSlave.belly >= 300000) {
							r.push(`脸朝下，趴伏在${his} ${belly}上`);
							if (eventSlave.bellyPreg >= 3000) {
								r.push(`pregnancy,`);
							} else {
								r.push(`belly,`);
							}
						} else if (eventSlave.belly >= 5000) {
							r.push(`脸朝下，${his}的臀部高高撅起，把${his}献给${belly}。`);
							if (eventSlave.bellyPreg >= 3000) {
								r.push(`pregnancy`);
							} else {
								r.push(`belly`);
							}
							r.push(`room,`);
						} else {
							r.push(`face-down,`);
						}
						r.push(`体内有多个振动的假阴茎在 ${his} 的肛门内颤动。`);
						seX(eventSlave, "anal", "assistant", "penetrative", 8);
						seX(eventSlave, "oral", "assistant", "penetrative", 3);
					}
					r.push(`在不同的时间间隔，一阵起伏沿着假阳具向下移动，迫使${him}大幅张开，以便让它进入${his}的身体。每一个被强行送入${him}体内的“卵”都伴随着射精模型的又一次喷发，它把${him}灌得如此彻底，以至于每一股假精液都顺着${his}的腿流下，汇入地板上的水洼。`);
			}
			r.push(`<span class="devotion inc">“很好，${girl}，”</span> ${V.assistant.name}说道。新奴隶坚定地从那引人注目的景象前转过身，继续检查，尽${hisU}所能忽略房间那一部分传来的淫秽声响。`);
			eventSlave.devotion += 4;
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function point() {
			const frag = document.createDocumentFragment();
			r = [];
			r.push(`你告诉${eventSlave.slaveName}，${he}和你的私人助理真该去开个房。${He}看了看${V.assistant.name}的虚拟形象，然后又抬头看向你。${He}朝你露出调皮的神色，然后弯下腰，在${his}的手后方向那个虚拟形象低语。`);
			switch (V.assistant.appearance) {
				case "monstergirl":
					r.push(`“为什么不呢，”怪物${girlA}轻笑道，`);
					break;
				case "shemale":
					r.push(`"哦，是啊，当然，"扶她咯咯笑着，`);
					break;
				case "amazon":
					r.push(`“操，太好了，”亚马逊人喊道，`);
					break;
				case "businesswoman":
					r.push(`"因为你要求了，" 生意人${womanA} 说道，`);
					break;
				case "fairy":
				case "pregnant fairy":
					r.push(`"当然，小可爱！"仙子咯咯笑着，`);
					break;
				case "schoolgirl":
					r.push(`"哇，好辣！当然，" 校园${girlA}咯咯笑着，`);
					break;
				case "goddess":
				case "hypergoddess":
					r.push(`"哦，真可爱，"女神慈爱地说道，`);
					break;
				case "loli":
					r.push(`“好——好的，”${loliA} 天真地说，`);
					break;
				case "preggololi":
					r.push(`"好的，"${loliA}兴奋地说，`);
					break;
				case "angel":
					r.push(`“什么？但是……”天使不情愿地说，`);
					break;
				case "cherub":
					r.push(`"听起来挺好玩的，"小天使咯咯笑着说，`);
					break;
				case "incubus":
					r.push(`"我绝不会拒绝有人给我口交，"魅魔得意地笑道，`);
					break;
				case "succubus":
					r.push(`“你知道的，”魅魔叫道，`);
					break;
				case "imp":
					r.push(`“操，太棒了，”恶魔喊道，`);
					break;
				case "witch":
					r.push(`"那会很好，"女巫脸红着说道，`);
					break;
				case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
					r.push(`"说得好像你有选择似的，"那生物尖叫道，`);
			}
			r.push(`并把${him}带到一间备有必需性玩具的空房间。`);
			App.Events.addParagraph(frag, r);

			r = [];
			r.push(`几分钟后，${V.assistant.name}的头像再次出现在你的办公桌上，`);
			if ((eventSlave.fetishKnown === 0) || (eventSlave.fetish === Fetish.NONE)) {
				r.push(`与${eventSlave.slaveName}的化身做爱。`);
			} else if (eventSlave.fetish === "buttslut") {
				r.push(`正在从 ${eventSlave.slaveName} 的化身的屁股上进行性交。"绝佳的主意， ${properTitle()}，" ${heA} 说道，而奴隶的化身，略显震惊，虚弱地挥手。`);
				if (canDoAnal(eventSlave)) {
					seX(eventSlave, "anal", "assistant", "penetrative");
				}
			} else if (eventSlave.fetish === "cumslut") {
				r.push(`接受${eventSlave.slaveName}化身的口交。“好主意，${properTitle()}，”${heA}说道，奴隶的化身挥了挥手，因为${his}的嘴正被塞满。`);
				seX(eventSlave, "oral", "assistant", "penetrative");
			} else if (eventSlave.fetish === "sadist") {
				r.push(`正被${eventSlave.slaveName}的化身打屁股。“哦，啊，好、好主意，${properTitle()}，哎哟，”${heA}说道，而奴隶的化身挥了挥手。`);
			} else if (eventSlave.fetish === "masochist") {
				r.push(`巴掌雨点般落在${eventSlave.slaveName}的虚拟形象上，同时它亲吻并舔舐着${his}的小腿。“好主意，${properTitle()}，”${heA}说道，而那名奴隶的虚拟形象虚弱地挥了挥手，因为${his}的嘴正忙着。`);
				seX(eventSlave, "oral", "assistant", "penetrative");
			} else if (eventSlave.fetish === "dom") {
				r.push(`被一个${eventSlave.slaveName}的化身 fucking。"非常好的主意，${properTitle()}，" ${heA}说，奴隶的化身愉快地挥手。`);
				seX(eventSlave, "penetrative", "assistant", "anal");
			} else if (eventSlave.fetish === Fetish.SUBMISSIVE) {
				r.push(`还有一群${himself}的复制体。他们正在轮奸${eventSlave.slaveName}的一个化身。“好主意，${properTitle()}，”${heA}说道，那个奴隶的化身虚弱地挥了挥手。`);
				seX(eventSlave, "oral", "assistant", "penetrative", 5);
				if (canDoAnal(eventSlave)) {
					seX(eventSlave, "anal", "assistant", "penetrative", 5);
				}
				if (canDoVaginal(eventSlave)) {
					seX(eventSlave, "vaginal", "assistant", "penetrative", 5);
				}
			} else if (eventSlave.fetish === "boobs") {
				r.push(`亲吻并吮吸 ${eventSlave.slaveName} 的化身的乳房。"Excellent idea, ${properTitle()}," ${heA} 突然打断说道，奴隶的化身挥了挥手。`);
				seX(eventSlave, "mammary", "assistant", "penetrative");
			} else if (eventSlave.fetish === "pregnancy") {
				switch (V.assistant.appearance) {
					case "goddess":
					case "hypergoddess":
					case "incubus":
					case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
						r.push(`fucking a heavily pregnant avatar of ${eventSlave.slaveName}, 每一次抽插都发出灌满精液的洞穴被抽送的淫靡声响。 "Excellent idea, ${properTitle()}," ${heA} says, thrusting hard and swelling ${his} partner's belly a bit more; 奴隶的头像显得有些不知所措、饱胀不堪，虚弱地挥了挥手，随后返回 ${his} hand to ${his} overfilled middle.`);
						break;
					default:
						r.push(`正在操一个${eventSlave.slaveName}的化身，每次插入都会发出充满精液的洞穴被操的淫秽声音。"非常好的主意，${properTitle()}，" ${heA}说道，而奴隶的化身，虽然有点不知所措，却虚弱地挥手示意。`);
				}
				if (canDoVaginal(eventSlave)) {
					seX(eventSlave, "vaginal", V.PC, "penetrative");
				} else {
					seX(eventSlave, "anal", V.PC, "penetrative");
				}
			} else {
				r.push(`以传教士体位与${eventSlave.slaveName}的化身做爱。"好主意，${properTitle()}，"${heA}说道，然后继续亲吻奴隶那欣喜的化身。`);
				if (canDoVaginal(eventSlave)) {
					seX(eventSlave, "vaginal", V.PC, "penetrative");
				} else {
					seX(eventSlave, "anal", V.PC, "penetrative");
				}
			}
			r.push(`${eventSlave.slaveName}此刻大概没在想这与普通人的性行为相差多远。但你暗想，如果${he}花点时间回想一下，${he}可能会惊讶于<span class="mediumaquamarine">${he}已经能坦然接受什么。</span>`);
			eventSlave.trust += 4;
			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
