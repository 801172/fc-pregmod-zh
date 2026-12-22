App.Events.RESSImScared = class RESSImScared extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [];
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				canMove,
				canTalk,
				s => s.assignment !== Job.QUARTER,
				s => s.trust < -50,
				s => s.devotion <= 50,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, his, him, himself
		} = getPronouns(eventSlave);
		const {say, title: Master} = getEnunciation(eventSlave);
		const PC = V.PC;

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		let t = [];

		t.push(`在${his}每周检查中，`);
		t.push(contextualIntro(V.PC, eventSlave, true));
		t.push(`难以遵从那些要求${him}摆好姿势以便你检查${his}身体的常规命令。原因不难判断：${he}吓得极其厉害，以至于${he}已经难以正常行动。${He}似乎正试图服从你，但${he}太害怕了，以至于${his}的头脑难以把你简单的口头命令转化为身体上的服从。你问${him}，${he}究竟在害怕什么。这个问题让${him}愣住了，${he} ${canSee(eventSlave) ? "stares at" : "faces"}你，惊恐得说不出话，看起来比迄今为止的${he}还要害怕得多，而且完全不知道该如何回应。你命令${him}回答，这让${him}从${his}的恍惚中猛地回过神来。${He}开始哭泣，两次欲言又止，抽泣着，然后开始勉强挤出话语。`);
		App.Events.addParagraph(node, t);
		t = [];

		t.push(`“一——一——切，”${he}哭喊道。“${Spoken(eventSlave, "I'm s-so s-sorry b-but I c-can't help")}，”${he}被抽泣噎住，打着嗝说，“${Spoken(eventSlave, "help it. This, this place, being a sex slave")}，`);
		switch (eventSlave.rules.punishment) {
			case "confinement":
				t.push(Spoken(eventSlave, "被、被关在漆、漆黑的地方"));
				break;
			case "whipping":
				t.push(Spoken(eventSlave, "被——被鞭——鞭打"));
				break;
			case "chastity":
				t.push(Spoken(eventSlave, "把、把我的小、小东西锁在贞、贞操带里"));
				break;
			default:
				t.push(Spoken(eventSlave, "n-从未知道会受到什么惩罚"));
		}
		t.push(`${Spoken(eventSlave, `wh-when I'我坏，一——一切，${eventSlave.rudeTitle === 1 ? PoliteRudeTitle(eventSlave) : Master}。哦，哦，我'对不起，请、请原谅，对不起我、我这样，我'我在哭，求、求你了${eventSlave.rudeTitle === 1 ? PoliteRudeTitle(eventSlave) : Master}，请别't...`)}" ${He} 声音渐渐低下去，用恳求的目光看着你。`);
		App.Events.addParagraph(node, t);
		t = [];

		App.Events.addResponses(node, [
			new App.Events.Result(`惩罚${him}`, punish),
			new App.Events.Result(`安慰${him}`, comfort),
			(V.dairyRestraintsSetting === 2
				? new App.Events.Result(`用工业奶牛场威胁${him}`, industrial)
				: new App.Events.Result()),
			(V.seeExtreme === 1
				? new App.Events.Result(`威胁将 ${him} 转变为一个玩物`, fuckdoll)
				: new App.Events.Result())
		]);

		function punish() {
			t = [];

			t.push(`${He} 显然知道这样崩溃会惹你不快，但你仍耐心地解释这反正也是违反规矩的。 ${He} 哭得更厉害，在泪水中点头 ${his} 泪水。 ${He} 知道打断你开口哀求会极其愚蠢，所以 ${he} clasps ${his} ${hasBothArms(eventSlave) ? "hands" : "hand"} 无声地顺从。你告诉 ${him} that ${he}'s to keep ${himself} under control; if ${he} 失败， ${he} 将受到惩罚。由于 ${he} 失败， ${he} will now suffer ${his}标准惩罚，并被`);

			switch (eventSlave.rules.punishment) {
				case "confinement":
					t.push(`被关在箱子里。<span class="gold">${He}崩溃了，</span>跪倒在${his}膝前，苦苦乞求怜悯。`);
					if (eventSlave.belly >= 100000 || eventSlave.boobs > 25000 || eventSlave.weight > 190) {
						t.push(Spoken(eventSlave, `"那里面太挤了，"`));
					} else {
						t.push(Spoken(eventSlave, `"里面很黑，"`));
					}
					t.push(`你为${him}打开箱子时，${he}尖叫起来。${He}知道如果${he}不爬进去，${he}就要更晚才能被放出来，所以${he}照做了，手脚并用地爬进去，在你合上盖子时绝望地抽泣。`);
					break;
				case "whipping":
					t.push(`鞭打。<span class="gold">${He}崩溃了，</span>跪倒，${his}双膝着地，卑微地乞求宽恕。“会——会很——很痛的，”${he}在你把${his} ${hasBothArms(eventSlave) ? "hands" : "hand"}扣到办公室墙高处的镣铐上时虚弱地哭诉道。第一鞭抽在${his}的臀部上，令${him}发出一声长长的尖叫。`);
					break;
				case "chastity":
					t.push(`被锁上贞操带。<span class="gold">${He}崩溃了，</span>跪倒在地，${his}双膝着地，卑躬屈膝地乞求宽恕。"我、我不行，"${he}呻吟道。"我受不了。我忍受不了。"当你把贞操带锁到${him}身上时，${he}撕心裂肺地啜泣着，知道在${he}被释放之前，任何性兴奋都会是一种折磨。`);
					break;
				default:
					t.push(`被戴上口塞，因为这是对管不住${his}的嘴和举止的恰当惩罚。${He}努力想守规矩，但当你把假阳具口塞塞进${his}喉咙时，<span class="gold">崩溃了</span>，${he}被呛得喘不过气，挣扎着呼吸，试图隔着口塞哭喊。`);
			}
			t.push(`${he}最害怕的是，${he}将来无法控制${his}的恐惧，并会继续受苦。`);

			eventSlave.trust -= 5;
			return t;
		}

		function comfort() {
			t = [];

			t.push(`你从书桌后站起身，${eventSlave.slaveName}瘫倒在地，确信${he}即将遭到严厉惩罚。${He}惊讶地感觉到你的双臂环住了${him}，你跪到${him}身旁，将${his}蜷缩的身体拥入怀中。你把${his}头拉过来`);
			if (V.PC.boobs >= 1400) {
				t.push(`抵着你巨大的、${PC.boobsImplant !== 0 ? "hard" : "soft"}的乳房，`);
			} else if (V.PC.boobs >= 1200) {
				t.push(`压在你巨大的${PC.boobsImplant !== 0 ? "firm" : "soft"}乳房上，`);
			} else if (V.PC.boobs >= 1000) {
				t.push(`对着你丰满的${PC.boobsImplant !== 0 ? "firm" : "soft"}乳房，`);
			} else if (V.PC.boobs >= 300) {
				t.push(`对抗你柔软的乳房，`);
			} else if (V.PC.title === 0) {
				t.push(`贴着你平坦的胸口，`);
			} else {
				t.push(`进入你的肩膀，`);
			}
			t.push(`轻轻抚摸着以示安抚，低声说着温柔的话。${He}紧紧抱着你，多半是因为这世上再没有别的慰藉，${He}抽搐般地啜泣着，<span class="mediumaquamarine">${his}恐惧如洪流般从${him}</span>中倾泻而出，你则轻轻拍抚${his}背。等${he}把${himself}差不多都哭完了，你告诉${him}，${he}会没事的。你相信${he}总有一天会成为一个好奴隶。你明白${his}的日子很艰难。${He}会犯错，你会因此惩罚${him}，但那是奴隶训练的一部分，没关系的。只要${he}尽了${his}最大努力，${he}就会没事的。${He}抽了抽鼻子，擦去泪水。"${Spoken(eventSlave, `Th-thank you, ${eventSlave.rudeTitle === 1 ? PoliteRudeTitle(eventSlave) : Master}, I'll d-do my b-best`)}," ${he}设法 ${say}.`);

			eventSlave.trust += 5;
			return t;
		}

		function industrial() {
			t = [];
			const watchListenFreezes = canSee(eventSlave) ? "watches" : (canHear(eventSlave) ? "listens" : "freezes");

			t.push(`你一把 ${him} by the scruff of ${his} 拖拽 ${him} 下降到 ${V.dairyName}. ${He} 尝试控制 ${himself}, 但当你拖拽时，她崩溃大哭 ${him}停止，迫使 ${him}获取一个好`);
			if (canSee(eventSlave)) {
				t.push(`看看那个`);
			} else if (canHear(eventSlave)) {
				t.push(`聆听声音的`);
			} else {
				t.push(`感受无处不在的气场`);
			}
			t.push(`rows of bodies being mercilessly milked. You explain that if ${he} 继续无法控制 ${himself}, 你对 ${his} 终将到期，而你将被迫囚禁 ${him}在这里。${canSee(eventSlave) ? "Indicating" : `Facing ${him} towards`} a slave who's being`);
			if (eventSlave.balls > 0 && V.dairyStimulatorsSetting === 2) {
				t.push(`被机器玩弄着，你告诉 ${eventSlave.slaveName} 要仔细注意。${He} ${watchListenFreezes} 惊恐地看着一根阳具，其尺寸如 ${his} 前臂滑入并滑出奴隶的肛门，不断撞击，直到奴隶僵硬，其阴茎头部连接的透明管道因精液而变白。当奴隶在束缚中稍微放松时，强大的吸乳器继续毫不停歇地拉扯着 ${his} 巨大的乳房。`);
				if (!canSee(eventSlave)) {
					t.push(`当假阳具开始努力释放第二次高潮时，你抓住惊恐的奴隶'的手，把它们推向奶牛'的搏动的阴茎，正好赶上 ${him} 感受它不情愿的高潮所迫使射出的精液。`);
				}
				t.push(`你用手抚摸着 ${eventSlave.slaveName} 自己的睾丸，并轻轻挤压它们，告诉 ${him} 除非 ${he} 想让 ${his} 的屁股被机器不断强奸，否则 ${his} 的乳房会变成让人动弹不得的产奶工厂，而 ${his} 的蛋蛋会被榨干到最后一滴精液。`);
			} else if ((eventSlave.ovaries === 1 || eventSlave.mpreg === 1) && V.dairyPregSetting === 2) {
				t.push(`你告诉她们，这些是被机器用来繁殖的 ${eventSlave.slaveName} 要仔细注意。${He} ${watchListenFreezes} 惊恐地看着一根阳具，其尺寸如 ${his} 前臂抽插着奴隶那巨大的阴道，让它尽可能张开以便分娩，同时不断将预备药物喷射向 ${his} 子宫。奴隶巨大地怀孕了。你告诉 ${eventSlave.slaveName} 这是怀孕时阴道治疗 ${he} 可以期待的；当需要受孕时，这些假阳具每分钟能射出超过一升的精液。`);
				if (!canSee(eventSlave)) {
					t.push(`当假阳具从母牛体内抽出时'张开的阴户，你抓住那个惊恐的奴隶'的手，将它们推到它怀孕的腹部，正好赶上 ${him} 感受到一次剧烈的宫缩。`);
				}
				t.push(`你用手抚摸着 ${eventSlave.slaveName} 自己的腹部，轻拍着，告诉 ${him} 除非 ${he} 想让 ${his} 的子宫被转换成工业部件，`);
			} else if ((eventSlave.ovaries === 1 || eventSlave.mpreg === 1) && V.dairyPregSetting === 3) {
				t.push(`被机器用于大规模繁殖，你告诉 ${eventSlave.slaveName}以密切关注。${He} ${watchListenFreezes} 惊恐地看着一根阳具，其尺寸如 ${his} 前臂抽插着奴隶那洞穴般的屄，尽量让它保持大张以便分娩，并不断将催生准备药物射向 ${his} 被折磨的宫颈。 The slave is absolutely enormous, more a taut sphere of a belly than a person; so pregnant that the children within ${his} 明显被撑得鼓起覆盖其上的皮肤 ${his}被拉伸的子宫由其姐妹们所挤压。You tell ${eventSlave.slaveName}这是治疗方式${he} can expect when pregnant here; 当需要受孕时，这些假阳具每分钟能射出超过一升的精液。`);
				if (!canSee(eventSlave)) {
					t.push(`当那头母牛心不在焉地吞下巨大的假阳具时，你抓住那个惊恐万分的奴隶的 ${hasBothArms(eventSlave) ? "hands" : "hand"}并推动 ${hasBothArms(eventSlave) ? "them" : "it"} 到其怀孕的中部，迫使 ${him} 感受孩子们在拥挤的子宫里蠕动。 ${He} 感受到如此多的婴儿在下方蠕动，恐惧地尖叫。 ${his}手指。`);
				}
				t.push(`你将手滑向${eventSlave.slaveName} 自己的腹部，轻拍着，告诉 ${him}除非${he} 想要成为工业繁殖者，`);
			} else {
				t.push(`被排干的${his} milk, you tell ${eventSlave.slaveName} to pay close attention. ${He} ${watchListenFreezes} in horror as the slave' 巨大的乳房被按摩和挤压，而连接在 ${his} 荒谬乳头上的吸乳器以工业力量拉扯和牵引。${He} 无法 ${canSee(eventSlave) ? "look away; the orbs of jiggling flesh being manipulated are each as big as the slave's torso" : "屏蔽那些巨大晃动的肉球被如此粗暴摆弄的声音"}. 它' 偶尔将奴隶彻底榨干对产奶有益，而这台机器不会' 直到两边的乳房都被榨干最后一滴才停下。`);
				if (!canSee(eventSlave)) {
					t.push(`你强迫那个惊恐的奴隶将${hasBothArms(eventSlave) ? "hands" : "hand"}按在自己的乳房上，让${he}或许能真切感受到它们有多大、多肿胀，以及挤奶器拉拽得有多用力。`);
				}
				t.push(`你用手滑到${eventSlave.slaveName}自己的乳房上，挑逗着${his}的乳头，告诉${him}，除非${he}想要每天体验两次那种感觉,`);
			}
			t.push(`${he}最好${himself}。${He}拼命点头，<span class="gold">吓得说不出话来。</span>`);

			eventSlave.trust -= 8;
			return t;
		}

		function fuckdoll() {
			t = [];

			t.push(`你下令把一个性偶带到你的办公室。 ${eventSlave.slaveName} `);
			if (canSee(eventSlave)) {
				t.push(`看着它摇摇晃晃地进来，`);
			} else if (canHear(eventSlave)) {
				t.push(`听着它高跟鞋接近的咔哒声和乳胶外壳不祥的吱嘎声,`);
			} else {
				t.push(`当它蹭过来时，感受到它套装那令人不适的乳胶皮肤 ${him},`);
			}
			t.push(`自动跟随牵引绳的拉扯和套装传递的音调指令。 ${He} 已经明白了隐含的威胁，和 ${he}不由自主地颤抖，<span class="gold">几乎摔倒${his} 膝盖因恐惧而颤抖。</span> 不满足于此，你告诉 ${him} that ${he}'s 正用${his}的行为考验你的耐心。如果${he}不't control ${himself} 将来会更好，你会放弃 ${him} 和转化为 ${him} 一个Fuckdoll。在说出威胁时 ${eventSlave.slaveName} 倒塌了，但你命令 ${him} 回到 ${his} 脚边并 ${canSee(eventSlave) ? "watch" : "pay attention"}. ${He} 做到了，颤抖着，泪水顺着 ${his} 当你把这个性爱玩偶摆成四肢着地的姿势、仿佛它正要承欢时，它脸上的……它的`);
			if (eventSlave.vagina > -1) {
				t.push(`穴口正对着${eventSlave.slaveName}的脸，`);
				if (canSee(eventSlave)) {
					t.push(`而${he}无法避开看到它们多么松弛、被使用得多么彻底。`);
				} else {
					t.push(`所以你抓住了${his}的双手，把一根塞进它每一个被炸开的洞里。${eventSlave.slaveName}认出这种感觉后惊恐地尖叫起来。`);
				}
			} else {
				t.push(`后穴正对着${eventSlave.slaveName}的脸，`);
				if (canSee(eventSlave)) {
					t.push(`而${he}无法避开看到它多么松弛、被使用得多么彻底。`);
				} else {
					t.push(`所以你抓住了${his}的手，将它们强行塞进它被撑开的屁股里。${eventSlave.slaveName}认出这种感觉后惊恐地尖叫起来。`);
				}
			}
			t.push(`突然，你启动了性爱娃娃套装的惩罚系统。它不会也不能尖叫，但 `);
			if (canSee(eventSlave)) {
				t.push(`它姿态微微一僵，传达出极度的痛苦，括约肌明显不受控制地紧紧痉挛闭合。`);
			} else {
				t.push(`那种突然而可悲的压制企图 ${his} 手臂清楚地表明，你刚刚迫使它承受了极度的痛苦。`);
			}
			t.push(`${eventSlave.slaveName} 几乎被恐惧吓得动弹不得。`);

			eventSlave.trust -= 8;
			return t;
		}
	}
};
