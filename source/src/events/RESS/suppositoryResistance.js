App.Events.RESSSuppositoryResistance = class RESSSuppositoryResistance extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.suppository !== 0
		];
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				canStand,
				hasAnyArms,
				s => s.drugs !== "none",
				s => s.devotion <= 20 && s.devotion >= -50,
				s => s.trust >= -20,
				s => s.fetish !== "buttslut"
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, His, his, him, himself
		} = getPronouns(eventSlave);
		const {hisA} = getPronouns(assistant.pronouns().main).appendSuffix('A');
		const {title: Master} = getEnunciation(eventSlave);
		const desc = SlaveTitle(eventSlave);
		const belly = bellyAdjective(eventSlave);
		const PC = V.PC;

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		let t = [];

		t.push(`当你开始新的一天时，${V.assistant.name}暂停了${hisA}对业务事务的审阅，汇报道`);
		t.push(App.UI.DOM.slaveDescriptionDialog(eventSlave));
		t.push(`不肯接受来自厨房阳具喂食器的 ${his} 药物。眼下没有别的急事，你便下去处理这个情况。${eventSlave.slaveName} 正站在 ${he} 本该服用 ${his} 药物的地方前面。那是地上的一小块垫子，${he} 本该跪在上面，一台操穴机已经就位，只要 ${he} 一跪下，它就会插入 ${his} 的肛门。${He} 还没完全清醒，只是站在那里，带着一丝模糊的厌恶 ${canSee(eventSlave) ? "viewing" : "feeling"} 那套装置。${He} 正对着它，而且已经 ${his}`);
		if (eventSlave.butt > 6) {
			t.push("巨大的臀部");
		} else if (eventSlave.butt > 3) {
			t.push("美丽的臀部");
		} else {
			t.push("可爱的小屁股");
		}
		t.push("指向与应该插入它的机器完全相反的方向。");

		App.Events.addParagraph(node, t);
		t = [];

		t.push(`当你进来时，${He}转向你，并${canSee(eventSlave) ? "seeing" : "realizing"}那是你，${he}`);
		if (canTalk(eventSlave)) {
			t.push(
				`不高兴地咕哝，`,
				Spoken(eventSlave, `“求你了，${Master}，我就不能只打一针吗？被、被那些人肛奸，呃，已经够糟了。”`)
			);
		} else {
			t.push(`用犹豫的手势恳求你让${him}正常服用${his}药物。${He}试图用手势解释，${he}认为${he}从人类那里得到的肛交已经够多了，不必每天早上还被机器操屁股。`);
		}

		App.Events.addParagraph(node, t);

		App.Events.addResponses(node, [
			new App.Events.Result(`开导${him}`, talk),
			new App.Events.Result(`用更大的阴茎惩罚${him}`, bigPhallus),
			new App.Events.Result(`因无礼而双插 ${his} 的屁股`, penetrate)
		]);

		function talk() {
			t = [];

			t.push(`你把尽可能多的平静威严注入你的 ${canHear(eventSlave) ? "voice" : "words"} as you can, and explain to ${him} that ${he} is required to take ${his} 使用药物 ${his} 你没有解释为什么需要奴隶每天接受机器肛交，但你用安静的解释方式来表述${his} life as a slave. You tell ${him} 清晨第一件事就是被机器狠狠地操屁股，这是你下的命令 ${him} to do. ${He} needs to do it. If ${he} does, ${he}'ll be treated well; if ${he} 不这样做，那就会迫使你惩罚 ${him}. 你告诉 ${him} that you would like ${him} 做一个好奴隶，而且如果你不得不惩罚，那会很令人失望 ${him}. 你在最后一句里只加入了一丝强硬，而 ${he} stiffens a little at it. Hesitantly, ${he}`);
			if (eventSlave.belly >= 300000) {
				t.push(`挪到${his} ${belly}的腹部上，用${his} ${hasBothArms(eventSlave) ? "hands" : "hand"}稳住${himself}以迎接即将到来的猛撞，然后朝阳具挪去。`);
			} else {
				t.push(`跪到${his} ${hasBothLegs(eventSlave) ? "knees" : "knee"}上，用${his} ${hasBothArms(eventSlave) ? "hands" : "hand"}为阳具掰开${his}的臀瓣。`);
			}
			t.push(`感觉到它正在被提供一个肛门，它温柔地推入${his}的直肠。它的动作变得越来越长、越来越快，`);
			if (eventSlave.anus > 2) {
				t.push(`直到 ${he} 在肛交下呻吟，尽管 ${his} 的肛门很松。`);
			} else if (eventSlave.anus > 1) {
				t.push(`迅速撑开${his}的大屁眼，让${him}呻吟。`);
			} else {
				t.push(`撑开${his}可怜的小屁眼，令${him}倒吸一口气。`);
			}

			if (V.cockFeeder !== 0) {
				t.push(`不过${He}没能呻吟太久，因为厨房又伸出一根阳具来给${him}喂${his}早餐。没过多久，${he}就被机器前后夹攻了。`);
			}
			t.push(`一旦 ${he}'s fully awake, ${he}'s mostly <span class="mediumaquamarine">relieved</span> that you let ${him} 在服从问题上含糊其辞蒙混过关，并花时间谈了谈 ${him}通过它。`);

			eventSlave.trust += 4;
			return t;
		}

		function bigPhallus() {
			t = [];

			t.push(`你通过语音命令给厨房下达指令。${canHear(eventSlave) ? "这是技术性的" : `${He} can't hear it`}, so ${he} doesn't understand it, but the meaning becomes clear soon enough. The phallus aiming meaningfully at the place where ${he}'s 本该跪下献上 ${his}，屁眼却缩了回去，而 ${he}'正惊讶地谢到一半时，它'被另一个明显更大的替换掉。你用看似温和的语气告诉 ${him}，你'll keep increasing the size of ${his} 阴茎直到 ${he} 决定俯下身，像个乖孩子一样承受它 ${desc}, 或者你用完了尺寸选项，被迫绑上 ${him} 下来并同时应用两个。到了那时， ${his} 屁股或许能承受得住; then again, it might not. ${He}开始哭泣，但被威胁吓得<span class="gold">frightened</span>${he} doesn't let ${his} tears distract ${him}从一顿美味的杂烩中`);
			if (eventSlave.belly >= 300000) {
				t.push(`扔出 ${himself} onto ${his} ${belly} 肚子和`);
			} else {
				t.push(`趴下在 ${his} ${hasBothLegs(eventSlave) ? "knees" : "knee"} and`);
			}
			if (eventSlave.butt > 6) {
				t.push(`用力推 ${his}巨大的臀部分开。`);
			} else if (eventSlave.butt > 3) {
				t.push(`spread ${his}宽大的臀部。`);
			} else {
				t.push(`spread ${his}可爱的小屁股张开。`);
			}

			if (V.cockFeeder !== 0) {
				t.push(`一旦它的阳具开始在其中进进出出 ${his}屁股，厨房给了 ${him} 另一个，去舔一下 ${his} 早餐。幸运的是， ${him}, ${he} 没有反对，只是被普通的假阳具操着嘴。`);
			}
			t.push(`${He} 把威胁记在心里，屁股还有点疼， <span class="hotpink">help ${him} 记住要无条件服从。</span>`);

			eventSlave.trust -= 2;
			eventSlave.devotion += 2;
			return t;
		}

		function penetrate() {
			t = [];

			t.push(`你走上前，轻轻握住奴隶的喉咙，告诉 ${him} 跪下 ${his} 好孩子， ${desc}. You make no threat, but give ${him} 用洪亮如铜钟般的声音说出命令。 ${He} knows what you can do to ${him}, 并急忙服从，<span class="gold">非常害怕.</span> ${His} fear is justified. You announce that ${he}'避免了严重的惩罚，但${he}仍需因${his}的犹豫和傲慢而接受纠正。${He}担心 ${he}`);
			if (canSee(eventSlave)) {
				t.push("sees you");
			} else if (canHear(eventSlave)) {
				t.push("hears you");
			} else {
				t.push("feels you");
			}

			if (PC.dick !== 0) {
				t.push(`弄你的 dick ${PC.vagina !== -1 ? "and pussy" : ""} 出来，`);
			} else {
				t.push("don a strap-on,");
			}
			t.push(`though ${he}'被越来越快的肛交分心 ${he}'s getting from the machine. ${He} tries to offer you ${his} 喉咙，但 ${his} 当你绕到后面时，希望破灭了 ${him}, 跨上一条腿，骑坐在那台在体内进出抽动的机器上 ${his}傻瓜，命令它停一下。然后你工作${PC.dick !== 0 ? "yourself" : "你自己的假阴茎"} up ${his} 与已经填满它的阴茎并排的肛门。药物是用润滑剂一起送入的，你确实能插入，但只有在经历了一段长时间的哭泣、痉挛，最后终于哭着认输之后。然后你命令机器回到它之前正在做的事情，认输感消失了，取而代之的是肛门的疼痛。${eventSlave.slaveName} 使双穿透提升 ${his}`);
			if (eventSlave.anus > 2) {
				t.push("gaping anus.");
			} else if (eventSlave.anus === 2) {
				t.push("big butthole.");
			} else {
				t.push("poor, abused little butt.");
			}

			if (V.cockFeeder !== 0) {
				t.push(`When you grow tired of the whining, you order the kitchen to give the bitch breakfast. It extends a feeding phallus and fills ${his} 喉咙，稍稍闷住了声音。`);
			}

			t.push(VCheck.Anal(eventSlave, 1));

			eventSlave.trust -= 4;
			return t;
		}
	}
};
