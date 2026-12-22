App.Events.RESSObedientIdiot = class RESSObedientIdiot extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.cockFeeder === 0
		];
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				canMove,
				hasAnyArms,
				s => s.intelligence + s.intelligenceImplant < -50,
				s => s.devotion <= 50,
				s => s.devotion > -20 || s.trust < -20
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, His, his, him, himself, girl
		} = getPronouns(eventSlave);
		const {HeA, heA} = getPronouns(assistant.pronouns().main).appendSuffix('A');
		const {say, title: Master} = getEnunciation(eventSlave);
		const belly = bellyAdjective(eventSlave);
		const PC = V.PC;

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		let t = [];

		t.push(`${capFirstChar(V.assistant.name)}打断了你在办公桌前的工作。`);
		t.push(App.UI.DOM.combineNodes(`"${V.assistant.personality <= 0 ? properTitle() : "Sweetheart"}，" ${heA} 说，"`, App.UI.DOM.slaveDescriptionDialog(eventSlave)));
		t.push("又在为弄明白食物分配器而犯难了。\"");
		if (V.assistant.personality <= 0) {
			t.push(`报告的语气平淡，但${heA}调出了一段视频画面。`);
		} else {
			t.push(`${HeA} 调出了画面直播。“可怜的小宝贝！”${heA} 惊呼道。`);
		}
		App.Events.addParagraph(node, t);
		t = [];

		t.push(`奴隶们应该把杯子放在龙头下面，龙头会检测杯子的存在，并为${girl}分配适当的营养。不幸的是，这个概念对${eventSlave.slaveName}来说似乎有点难懂。由于周围没人可以求助，${he}只好尝试用${his}的嘴从龙头里吸食物。由于没有杯子可供检测，${he}进展不大，并且感到非常沮丧。`);
		App.Events.addParagraph(node, t);
		t = [];

		App.Events.addResponses(node, [
			new App.Events.Result(`给${him}更适合吮吸的东西`, suck),
			new App.Events.Result(`安抚${him}，并让${him}慢下来`, reassure),
			new App.Events.Result(`把${him}的愚蠢打掉`, spank),
			V.arcade > 0
				? new App.Events.Result(`判处 ${him} 在拱廊一个月`, arcade)
				: new App.Events.Result()
		]);

		function suck() {
			t = [];

			t.push(`如往常一样，${capFirstChar(V.assistant.name)} 必须对这个愚蠢的妓女进行大量指导，才能让 ${him} 来到你的办公室而不迷路。这几乎是一个奇迹般的愚昧，因为顶层公寓特意设计成几乎不可能从任何地方不经过办公室门到达任何地方。那扇门后是漆黑的走廊，墙壁上布满尖锐的金属凸起，每一步都伴随着皮肉撕裂的疼痛。你甚至能听见她因恐惧而发出的低泣，混合着汗水与唾液的气味在空气中弥漫。${He} 理解命令。`);
			if (PC.dick === 0) {
				t.push(`将你无尽的精液泵入${he}的喉咙，稳步填满${he}的胃。${his}缓缓睁开眼睛，腹部被塞满精液，达到容量极限`);
			} else {
				t.push(`不过吸起鸡巴来倒是相当急切。当${he}完事后，${he}忙着吞下你射出的每一滴，然后怀疑地抬头看着你。`);
			}
			if (!canTalk(eventSlave)) {
				t.push(`${He}用${his} ${hasBothArms(eventSlave) ? "hands" : "hand"}慢慢拼出一个问题，问${he}是不是个好奴隶。`);
			} else {
				t.push(`${He} 犹豫地嘟囔着问：`);
				t.push(Spoken(eventSlave, `"${eventSlave.rudeTitle === 1 ? PoliteRudeTitle(eventSlave) : Master}，我是个乖奴隶吗？"`));
			}
			t.push(`你告诉 ${him}，${he} 是，同时用手抚过 ${eventSlave.hStyle.includes("bald") ? `across ${his} bald scalp` : `through ${his} hair`}. 当你亲手递给 ${him} 一杯 ${his} 正规口粮时，${He} 看起来 <span class="devotion inc"> 更加安心了，</span> 也显得 <span class="trust inc"> 感激 </span>。`);

			eventSlave.devotion += 2;
			eventSlave.trust += 2;
			seX(eventSlave, "oral", PC, "penetrative");
			return t;
		}

		function reassure() {
			t = [];

			t.push(`${He}太专注于试图吸吮食物分配器，以至于${he}没有${canHear(eventSlave) ? "hear" : "notice"}你走进房间。当你搂住${his}时，${He}惊讶地一颤`);
			if (eventSlave.belly >= 1500) {
				t.push(`${belly} ${eventSlave.bellyPreg >= 1500 ? "pregnant" : ""} 肚子`);
			} else {
				t.push("waist");
			}
			t.push(`用你的双臂和 ${canHear(eventSlave) ? `murmur reassuringly in ${his} ear` : `give ${him} a reassuring squeeze`}.`);
			if (canTalk(eventSlave)) {
				t.push(`${He} ${say} 悲伤地，`);
				t.push(Spoken(eventSlave, `"对不起，${eventSlave.rudeTitle === 1 ? PoliteRudeTitle(eventSlave) : Master}。我在努力当个好奴隶，但这很难。"`));
			} else {
				t.push(`${He}悲伤地指了指水龙头，然后敲了敲${his}自己的头。`);
			}
			t.push(`你善意地告诉${him}，你知道${he}正在努力，而这才是真正重要的。`);
			if (canTalk(eventSlave)) {
				t.push(Spoken(eventSlave, `“真的吗，${eventSlave.rudeTitle === 1 ? PoliteRudeTitle(eventSlave) : Master}？”`));
				t.push(`${he} 希望地问道。`);
			} else {
				if (hasBothArms(eventSlave)) {
					t.push(`${His} 的双手尴尬地问：“真的吗？”`);
				} else {
					t.push(`${His} 的手尴尬地问：“真的吗？”`);
				}
			}
			t.push(`你对着${his}的耳朵低语说，是的，只要${he}尽${his}最大努力，${he}就会没事的。${He}将${his}的屁股贴着你轻轻扭动了一下，咯咯笑了`);
			if (PC.dick !== 0) {
				t.push(`作为回应，${he}感觉到${his}臀瓣间的硬挺。${He}向下扭动身子，把你含进${his}嘴里${PC.vagina > -1 ? ` and does ${his} 最好用……的尖端触及你小穴的最深处， ${his} tongue` : ""},`);
			} else {
				t.push(`当你把 ${him} 按到 ${his} 膝盖上时。${He} 顺势滑下身来，为你口交，`);
			}
			t.push(`${canSee(eventSlave) ? "looking you in the eyes the whole time and" : ""} <span class="hotpink">微笑着</span>，${he}带着${PC.dick !== 0 ? 也只能勉强做到这样`a dick in ${his} mouth` : `${his} tongue working your clit`}.`);

			eventSlave.devotion += 4;
			seX(eventSlave, "oral", PC, "penetrative");
			return t;
		}

		function spank() {
			t = [];

			t.push(`${He} 太专注于试图从食物分配器里吸食，以至于 ${he} 没有 ${canHear(eventSlave) ? "hear" : "notice"} 你进入房间。当你抓住 ${him} 并推 ${him} 时，${He} 惊讶地一震。`);
			if (eventSlave.belly >= 300000) {
				t.push(`俯在 ${his} ${belly} 的肚子上，脸朝下趴在柜台里。`);
			} else {
				t.push(`面朝下趴在柜台上。`);
			}
			t.push(`在让 ${him} 确认 ${canHear(eventSlave) ? `${he} can hear you` : `${he}'s paying attention`}, 你耐心地重复着从厨房取餐的简单步骤。然后，你让${him}重复这些步骤。${He}顺利完成了第一步，却完全忘记了第二步。就在${he}犹豫的瞬间，${he}立刻有机会${canHear(eventSlave) ? "hear" : "feel"}空气慌忙退避，试图在你飞速落下的手掌碰到之前让开${eventSlave.skin}皮肤的${his}臀部。${He}扭动着身子哭喊起来，保证会更加努力，但${his}可怜的屁股几乎已经红肿破皮，在${he}正确完成所有步骤之前。${He}离开厨房，伤心地走向${himself}，但在接下来的日子里，${he}真的似乎<span class="gold">尽了${his}最大</span>努力避免再次挨打。`);

			eventSlave.trust -= 5;
			return t;
		}

		function arcade() {
			t = [];

			t.push(`${eventSlave.slaveName}尖叫并恳求，当${he}意识到${his}愚蠢的惩罚便是如此，但你顽固不化。`);
			if (eventSlave.muscles > 30) {
				t.push(`${His} 强壮的身躯必须被镇静下来，才能幽禁在拱廊中。`);
			} else if (eventSlave.weight >= 190) {
				t.push(`${He}胖得如此厉害，以至于将${him}关在拱廊里是一场挣扎，即使${he}并没有试图这样做。`);
			} else if (eventSlave.belly >= 120000) {
				t.push(`${He} is so enormously gravid that immuring ${him} 在拱廊里很麻烦，尽管 ${his} ${belly} middle limits ${his} ability to struggle.`);
			} else if (eventSlave.weight >= -10) {
				t.push(`${His} 拼命的挣扎让把 ${him} 囚禁在拱廊中变得困难。`);
			} else if (eventSlave.belly >= 1500) {
				t.push(`${His} ${eventSlave.bellyPreg >= 3000 ? "pregnant" : `${belly}`} 身体使其略难装入 ${him} 妥善地进入束缚装置，以便幽禁在拱廊中。`);
			} else if (eventSlave.muscles < -15) {
				t.push(`${His}虚弱的身体使得将${him}禁锢在街机厅里简直易如反掌。`);
			} else {
				t.push(`${His}瘦弱的身躯使得将${him}禁锢在街机厅里简直易如反掌。`);
			}
			t.push(`在${he}被妥善禁锢后，唯一能表明${his}不安的是${his} ${eventSlave.skin}臀部的一点轻微移动，因为${he}正拼命地挣扎着对抗${his}的束缚。`);

			assignJob(eventSlave, "be confined in the arcade");
			eventSlave.sentence = 4;
			return t;
		}
	}
};
