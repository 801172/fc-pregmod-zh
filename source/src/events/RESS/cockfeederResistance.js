App.Events.RESSCockFeederResistance = class RESSCockFeederResistance extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.cockFeeder !== 0
		];
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				canStand,
				hasAnyArms,
				s => s.devotion <= 20 && s.devotion >= -50,
				s => s.trust >= -20,
				s => s.fetish !== "cumslut"
			]
		];
	}

	execute(node) {
		let [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, His, his, him, himself
		} = getPronouns(eventSlave);
		const {hisA} = getPronouns(assistant.pronouns().main).appendSuffix('A');
		const {title: Master} = getEnunciation(eventSlave);
		const desc = SlaveTitle(eventSlave);
		const PC = V.PC;

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		let t = [];

		t.push(`当你开始新的一天时，${V.assistant.name}暂停了${hisA}对业务事务的审阅，汇报道`);
		t.push(App.UI.DOM.slaveDescriptionDialog(eventSlave));
		t.push(`不肯从厨房的阴茎式喂食器那里接受${his}的早餐。既然没有其他急事，你便下去处理情况。${eventSlave.slaveName}正以正确的喂食姿势，在${hasBothLegs(eventSlave) ? `${his} knees` : "地面"}在一台喂食机器前。${He}今天早上不会为${his}吸吮它。${He}似乎还没完全醒来，正${canSee(eventSlave) ? "regarding" : "touching"}用一种模糊的厌恶情绪去吸吮那根${he}应该用来换取食物的大阴茎。${His} ${eventSlave.faceShape}的脸皱成了疲惫和厌恶的表情。`);

		App.Events.addParagraph(node, t);
		t = [];

		t.push(`当你进来时，${He}转向你，并${canSee(eventSlave) ? "seeing" : "realizing"}那是你，${he}`);
		if (canTalk(eventSlave)) {
			t.push(`mumbles unhappily, "${Spoken(eventSlave, `请, ${Master}, 求你了，我能就正常吃一天饭吗？ This is, um, kind of gross.`)}"`);
		} else {
			t.push(`用犹豫的手势恳求你今天让${him}正常吃饭。${His}的手${hasBothArms(eventSlave) ? "s become" : " becomes"}对${his}脸上的阴茎反应激烈，而${he}显然觉得那很恶心。`);
		}

		App.Events.addParagraph(node, t);

		App.Events.addResponses(node, [
			new App.Events.Result(`开导${him}`, talk),
			new App.Events.Result(`用更大的喂奶器惩罚${him}`, bigFeeder),
			new App.Events.Result(`因无礼而双插 ${his} 的嘴`, penetrate),
			PC.balls >= 14
				? new App.Events.Result(`强行让${him}吞下你的阴茎`, forceFeed)
				: new App.Events.Result()
		]);

		function talk() {
			t = [];

			t.push(`你把尽可能多的平静威严注入你的 ${canHear(eventSlave) ? "voice" : "words"} 尽可能详细地解释给 ${him} that ${he} 必须吃 ${his} 以这种方式吃早餐。你没有解释为什么需要奴隶从鸡鸡上吃东西的真正原因，而是用……的方式来委婉地解释${his} 作为奴隶的生活。你告诉${him} 从鸡巴上吃早餐是你已经下令做的事 ${him} to do. ${He} 必须这么做。如果${he} does, ${he}'ll be treated well; if ${he} 不这样做，那就会迫使你惩罚 ${him}. 你告诉 ${him} 你希望${him} 做一个好奴隶，而且如果你不得不惩罚，那会很令人失望 ${him}. 你在最后一句里只加入了一丝强硬，而 ${he} 稍微硬了一些。犹豫地，${he} 向前挪了挪，弯下腰，把大喂食器鸡巴的尖端含进 ${his} 嘴巴。感觉到被吸吮，它轻轻地压入${his} 嘴巴， fucking ${his} ${eventSlave.lips > 95 ? "big-lipped facepussy" : "face"}. 它的抽送变得更长、更快，直到 ${he} 正在吞咽${his}早餐随着它被击落${his}喉咙像巨大的负担。`);

			if (V.suppository !== 0 && eventSlave.drugs !== "no drugs") {
				t.push(`到这个时候，厨房也在通过用一个会喷射药物的阴茎插入 ${his}的屁股来给 ${him}注射药物。 ${He}正在被厨房用喷火的方式烹饪。`);
			}

			t.push(`等${he}完全清醒过来，${he}多半<span class="mediumaquamarine">感到宽慰</span>，因为你没有追究${him}在服从上的迟疑，还花时间跟${him}把话说通。`);

			eventSlave.trust += 4;
			return t;
		}

		function bigFeeder() {
			t = [];

			t.push(`你通过语音命令给厨房下达指令。${canHear(eventSlave) ? "这是技术性的" : `${He} can't hear it`}, so ${he}不理解它，但很快意义就变得清晰了。阴茎悬挂在${his}脸被收回，${he}'正说到一半震惊的“谢谢”时，它'被另一根明显更大的取代了。`);
			if (!canSee(eventSlave)) {
				t.push(`${He} 直到它撞上来之前都没注意到它尺寸更大 ${his}脸颊，导致${him}往后缩。`);
			}
			t.push(`你告诉 ${him}看似温和${canHear(eventSlave) ? "tones" : "words"} 你会不断增加它的尺寸 ${his} 一直喂到 ${he} 决定像个乖巧的小家伙一样把它吮吸干净 ${desc}, 或者你用完了尺寸选项，被迫绑上 ${him} 把它们拿下来并推下去 ${his} 喉咙里。到了那时， ${he} might be able to breathe; then again, ${he} 可能不会。 ${He} 开始哭泣， ${his}`);
			if (eventSlave.face > 95) {
				t.push("heartbreakingly beautiful");
			} else if (eventSlave.face > 10) {
				t.push("pretty");
			} else {
				t.push("homely");
			}
			t.push(`脸上因痛苦而阴沉，但如此 <span class="gold">frightened</span> by the threat that ${he} doesn't let ${him} 泪水分散了 ${him} 从向前挪动去吮吸一根巨大的假阳具，为了 ${his} 早餐。`);
			if (V.suppository !== 0 && eventSlave.drugs !== "no drugs") {
				t.push(`一旦它感知到 ${he}正在服从，厨房开始用一个会射出药物的阴茎通过 fucking ${him}的屁股来给${his}下药，以便吸收。幸运的是，${he}没有试图拒绝这个肛门fuckmachine，从而避免了${his} 屁眼也被更大的阳具填满了。`);
			}
			t.push(`${He}将威胁记在心中，并为此喉咙微微发痛 <span class="hotpink">help ${him}记住要无条件服从。</span>`);

			eventSlave.trust -= 2;
			eventSlave.devotion += 2;
			return t;
		}

		function penetrate() {
			t = [];

			t.push(`你走上前，抚摸着奴隶的喉咙，说道 ${him}像一个乖巧的小孩一样吸${desc}. 你并未构成威胁，但给了 ${him} 一个 ${canHear(eventSlave) ? "voice of brass" : "威严的举止"}. ${He} 知道你能对 ${him} 做什么，慌忙向前去服从，<span class="gold">极度害怕.</span> ${His} 的恐惧是合理的。你宣布 ${he}'s 避免了严重的惩罚，但 ${he} 仍需纠正 ${his} 的犹豫和傲慢。${He} 可不能乞求，甚至不能哀求，因为 ${he}'现在正被喂食器假阳具操嘴，但 ${his} ${App.Desc.eyesColor(eventSlave)} 恐惧地睁大了眼睛。 ${He} ${canSee(eventSlave) ? `can't watch you, since ${he} can't turn ${his} head,` : "can't see what you are doing,"} so ${he} 几乎没有时间准备，当你将 ${his} 头部从喂食器上拽下大半，然后塞 ${PC.dick !== 0 ? "your own phallus" : "a strap-on"} into ${his} 嘴巴，也是。 ${He} 立即干呕，但强行 ${himself} 放松下来，当你开始插入 ${his} ${canPenetrateThroat(V.PC) ? `throat` : `mouth`}, alternately with the feeder. The liquid food provides plenty of lubrication, and a lot of liquid for ${him} 让其干呕，不久之后 ${he}'成了一副堕落而屈辱的狼狈模样。 ${He} 经常紧紧夹住 ${his} 眼睛紧闭，因为 ${he} 拼命专注于呼吸，挤出泪水顺着脸颊流下 ${his} ${eventSlave.skin} cheeks.`);
			if (V.suppository !== 0 && eventSlave.drugs !== "no drugs") {
				t.push(`你留下这个可怜的奴隶，任由其承受 ${his} 会从肛门给药，因为厨房也用阴茎来给药。幸运的是， ${him}, ${he} 并不反对这种方式。`);
			}

			eventSlave.trust -= 4;
			seX(eventSlave, "oral", PC, "penetrative");
			return t;
		}

		function forceFeed() {
			t = [];

			t.push(` 你向前走，把 ${him} 从喂食器那里拉开，告诉 ${him}那，既然 ${he} 不喜欢那个喂鸡的人， ${he} 能像个乖巧的小 ${desc}。你没有威胁，但命令 ${him} ${canHear(eventSlave) ? "in a steely voice" : "authoritatively"} 一直吸你直到 ${he}'挣得了一顿你的精液。 ${He} knows what you can do to ${him}, 并赶紧上前服从。 ${He} 急忙解开你的衣服开始干活，但停顿了一下，当 ${canSee(eventSlave) ? `${his} ${App.Desc.eyesColor(eventSlave)} 容纳你巨大的睾丸。` : `${his} 摸索的手摸到了你硕大的睾丸。`} Realizing just how big ${his} 餐会是， ${he} 显然<span class="gold">害怕了.</span> 你一把 ${his} 头，折断 ${him} out of ${his} shocked stillness, and explain that you can't let ${him} 饿死。如果 ${he} 不肯用喂食器进食，只能由你亲自喂 ${him} 用其他方式。这样一来，你便将阴茎向前顶入并开始 fucking ${his}`);
			if (eventSlave.face > 95) {
				t.push("heartbreakingly beautiful");
			} else if (eventSlave.face > 10) {
				t.push("pretty");
			} else {
				t.push("homely");
			}
			t.push(`face. After a few minutes of gagging oral, you start to approach your climax. Your thorough facefucking leaves ${him} 无法乞求甚至呻吟，但 ${his} 眼睛因恐惧而睁大当 ${he} realizes you'你即将射精。你't give ${him} 没有任何准备时间，反而直接握紧剑柄，并让 ${his}喉部绝望的吞咽动作让你达到了顶点。你开始释放积压已久的精液，一升接一升地喷射而出${his} throat and into ${his} 肚子。等你做完的时候，你能感觉到 ${he}'正挣扎着喘息，并因大量黏稠液体在 ${his} 胃。你给了 ${him} 发布前的一个有用提示 ${him}: "如果你把它整根吞进喉咙，你就不'甚至不必 ${canTaste(eventSlave) ? "taste" : "feel"} 它是什么在喂养你。" 你从 ${his} mouth and let ${him} 离开。 ${He} 喘着气，几乎立刻把一些你的精液吐得满 ${himself}, 转向 ${him} 沦为一个卑贱、屈辱的狼狈模样。 ${He} 躺在地板上，拼命集中精力呼吸，把眼泪挤出来 ${his} 眼睛向下看 ${his} ${eventSlave.skin} cheeks.`);
			if (V.suppository !== 0 && eventSlave.drugs !== "no drugs") {
				t.push(`你留下这个可怜的奴隶，任由其承受 ${his} drugs up the ass, since the kitchen administers those by phallus, too. Fortunately for ${him}, ${he} doesn't object to that.`);
			}

			eventSlave.trust -= 2;
			seX(eventSlave, "oral", PC, "penetrative");
			return t;
		}
	}
};
