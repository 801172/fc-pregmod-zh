App.Events.PCoupAftermath = class PCoupAftermath extends App.Events.BaseEvent {
	execute(node) {
		let r = [];

		V.nextButton = " "; // hide button until user makes a selection
		V.rival.gender = random(0, 99) <= V.seeDicks ? 2 : 1;
		const {
			HeR,
			heR, himR,
		} = getPronouns({pronoun: (V.rival.gender === 2) ? App.Data.Pronouns.Kind.male : App.Data.Pronouns.Kind.female}).appendSuffix("R");
		const {heA} = getPronouns(assistant.pronouns().main).appendSuffix("A");

		const rivalArc = V.rival.state === 2 ? V.arcologies.find(arc => arc.rival === 1) : null;
		V.fcnn.push("...证据还表明，自由之女组织也曾计划对……发动恐怖袭击...");

		if (V.mercenaries > 3) {
			r.push(`你的 ${V.mercenariesTitle}`);
		} else if (V.mercenaries > 0) {
			r.push(`你的雇佣兵`);
		} else if (V.arcologyUpgrade.drones > 0) {
			r.push(`你的安保无人机`);
		} else {
			r.push(`私人安保团队`);
		}
		r.push(`执行处理袭击中丧生的‘女儿’组织成员尸体的可怕任务。他们撕开尸体，剥下任何可能有助于清理未遂政变后局面的东西——通讯设备、掌上电脑、计算机，甚至手写笔记。他们用沾满血污的手指翻动尸体的内脏，将那些残破的器官从腹腔中扯出，丢进焚化炉中。原始情报被扫描并转交给${V.assistant.name}。其中大部分都是垃圾。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`其中一些并非如此。有证据表明来自${V.rival.state < 2 ? "nearby Free City" : "neighboring arcology"}的付款流向“女儿们”的领导层。${capFirstChar(V.assistant.name)}沉默了很长时间，交叉核对记录，拼凑出完整的画面，尽管你的敌人试图掩盖这些交易。最终，${V.assistant.name}完成了核对，展示出一张图片，几乎占满了你桌面的整个表面，以增强视觉冲击力。`);
		if (V.assistant.personality > 0) {
			r.push(`"这个，"${heA}满意地说，"就是`);
			if (V.rival.gender === 2) {
				r.push(`bastard`);
			} else if (V.rival.gender === 1) {
				r.push(`bitch`);
			} else {
				r.push(`cunt`);
			}
			r.push(`你想要，${properTitle()}。"`);
		} else {
			r.push(`"这个，"${heA} 不带感情地说，"就是罪魁祸首，${properTitle()}。"`);
		}

		r.push(`这张脸充满活力、坚定，且`);
		if (V.rival.gender === 2) {
			r.push(`男性化。正是男性弧城主的典型刻板印象。`);
		} else if (V.rival.gender === 1) {
			r.push(`女性化。正是女性生态建筑所有者的典型刻板印象。`);
		} else {
			r.push(`雌雄莫辨。正是那种放荡的生态建筑所有者的典型形象。`);
		}
		if (rivalArc) {
			r.push(
				`而且，正如你所怀疑的，那是你的邻居之一。正是那个拥有`,
				App.UI.DOM.makeElement("span", `${rivalArc.name}.`, ["bold"])
			);
			App.Events.addParagraph(node, r);
			r = [];
		}

		r.push(`你的助手继续说道：“${HeR}大约和你同一时间进入方舟城，${properTitle()}。看来‘女儿们’原本计划袭击${himR}，但${heR}收买了她们，让她们转而对付你。”`);
		if (V.assistant.personality > 0) {
			r.push(`"我在想，"${heA}打趣道，"${heR}是不是觉得你很可爱，还是怎样？"`);
		}
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`你询问这种明显的厌恶是否有任何可查明的原因。`);
		if (V.rival.FS.name !== "") {
			r.push(`“绝对没错，”你的助手说。“只要最粗略地回顾一下这座自由城市近期的历史，就会发现分歧始于你选择 ${V.rival.FS.name} 作为未来的社会模式。他们立刻朝相反方向走了。”`);
		} else {
			r.push(`“不，”你的助手说。“给女儿们一个替代目标也许是必要的，而你只是运气不好。另一种可能是，这是对你成功的嫉妒；在崛起的生态建筑所有者中，你走得最远、最快。”`);
		}

		App.Events.addParagraph(node, r);

		const cashTrace = 20000;
		App.Events.addResponses(node, [
			new App.Events.Result(`私下联系罪魁祸首并商讨此事`, privately),
			new App.Events.Result(`公开揭示证据`, publicly),
			new App.Events.Result(`拨款追查证据`, trace, `这将花费 ${cashFormat(cashTrace)}`)
		]);

		function privately() {
			const frag = new DocumentFragment();
			let r = [];
			unlock();
			r.push(`你的拱城所有者同僚对你的信函非常乐意接受，这也在情理之中。你击败“女儿们”一事，使得奴隶主们在公开场合讨论奴隶起义的意愿大受打击。任何被证实资助反奴隶制暴力的拱城所有者，哪怕只是被迫的，也会遭到彻底的羞辱与排斥。几乎不需要任何催促，${heR}就主动转来了一个<span class="cash inc">庞大的赔偿金。</span>这笔钱虽不足以让他们破产，但在你们再次发生冲突时，却足以让你占据压倒性的优势。`);
			cashX(100000, "war");
			V.maximumRep += 7500;
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function publicly() {
			const frag = new DocumentFragment();
			let r = [];
			unlock();
			r.push(`自由城市社会自然不愿谴责生态建筑所有者，更不用说废黜他们了。罢免一个所有者的先例会很糟糕，即使公众联合了足够的力量来做到这一点。你的证据看起来相当不利，但并非铁证如山到足以让你的贵族同僚采取如此激烈的措施。尽管如此，公众看到生态建筑所有者资助袭击另一个生态建筑所有者的景象，仍感到震惊。舆论<span class="reputation inc">汇聚</span>在你周围，你甚至收到一些谨慎的<span class="cash inc">捐款，</span>并暗示这些钱要用于对付你的敌人。女儿们的支持者则保持冷冰冰的沉默；今天，你开启了一场真正的生态建筑间战争。`);
			repX(1000, "war");
			cashX(10000, "war");
			V.maximumRep += 7500;
			V.rival.power = 1;
			if (rivalArc) {
				rivalArc.embargo = 2;
				rivalArc.embargoTarget = 0;
				rivalArc.influenceTarget = 0;
				V.rival.prosperity = rivalArc.prosperity;
			} else {
				V.rival.prosperity = V.arcologies[0].prosperity;
			}
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function trace() {
			const frag = new DocumentFragment();
			let r = [];
			unlock();
			r.push(`钱流了出去，情报流了进来。你得到了关于对手运作的相当完整的图景。这些情报今后将极其有用，因为通过收集它，你发出了一个明确无误的信号：你不认为此事已经了结。“女儿们”的靠山那边一片冷漠的沉默；今天，你开启了一场真正的拱城间战争。但凭借这些情报，你可以从优势地位维持这场战争。`);
			cashX(-cashTrace, "war");
			V.maximumRep += 7500;
			V.rival.power = 5;
			if (rivalArc) {
				rivalArc.embargo = 3;
				rivalArc.embargoTarget = 0;
				rivalArc.influenceTarget = 0;
				V.rival.prosperity = rivalArc.prosperity;
			} else {
				V.rival.prosperity = V.arcologies[0].prosperity;
			}
			App.Events.addParagraph(frag, r);
			return frag;
		}

		/** unlock Continue button */
		function unlock() {
			V.nextButton = "Continue";
			App.Utils.updateUserButton();
		}
	}
};
