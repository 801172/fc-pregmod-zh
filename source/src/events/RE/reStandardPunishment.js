App.Events.REStandardPunishment = class REStandardPunishment extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [[
			(s) => s.devotion >= -50,
			(s) => s.devotion <= 50,
			hasAnyArms,
			canMove
		]];
	}

	execute(node) {
		let cellblock = App.Entity.facilities.cellblock;
		const slave = getSlave(this.actors[0]);
		const {
			He, His,
			he, his, him, himself
		} = getPronouns(slave);
		const {He2} = getPronouns(S.HeadGirl || {pronoun: 0}).appendSuffix("2");
		const {HeA} = getPronouns(assistant.pronouns().main).appendSuffix("A");

		/** @type {EventArtObject[]} */
		const artArray = [slave];
		if (V.HeadGirlID !== 0) {
			artArray.push(S.HeadGirl);
		} else {
			artArray.push("assistant");
		}
		App.Events.drawEventArt(node, artArray);

		const desc = SlaveTitle(slave);
		let r = [];

		const sinsArray = [];
		sinsArray.push("dawdling");
		if (canDoAnal(slave)) {
			if (slave.fetish !== "buttslut") {
				if (slave.anus !== 0) {
					sinsArray.push("肛门抗拒");
				}
			}
		}
		if (canDoVaginal(slave)) {
			if (slave.vagina !== 0) {
				if (slave.fetish !== "pregnancy") {
					sinsArray.push("阴道抗拒");
				}
			}
		}
		if (canTalk(slave)) {
			sinsArray.push("chatting");
		}
		if (V.universalRulesConsent === 0) {
			if (slave.energy <= 60) {
				sinsArray.push("奴隶拒绝");
			}
		} else {
			if (slave.energy > 40) {
				if (slave.rules.release.slaves === 1 || App.Utils.hasFamilySex(slave)) {
					sinsArray.push("奴隶被猥亵");
				}
			}
		}

		r.push(App.UI.DOM.slaveDescriptionDialog(slave));

		const sin = sinsArray.random();
		switch (sin) {
			case "anal reluctance":
				r.push(`有时会因为不愿意接受肛交而受到惩罚。你偶然发现了这样一次惩罚的后果，`);
				break;
			case "vaginal reluctance":
				r.push(`有时会因为不愿交出${his}的阴道而受到惩罚。你偶然撞见了这样一次事件的后果，`);
				break;
			case "chatting":
				r.push(`可能会和其他奴隶聊得过多，还常常因为在闲聊中让${himself}忘了时间，而使${himself}赶不上${his}的下一项任务。你恰好出现在${he}迟到之后，当时`);
				break;
			case "dawdling":
				r.push(`有时会耽误${his}的下一个任务。这大概是奴隶中最常见的轻微违规，尤其是当他们被指派去做不喜欢的事情时。你碰巧在${he}迟到之后出现，当时`);
				break;
			case "slave refusal":
				r.push(`缺乏足够的性精力，无法在你的奴隶中自在相处，因为${his}的同侪可以随时向${him}要求性。${He}有时会试图躲避他们，甚至直接拒绝。你撞见了这种场面的余波，当`);
				break;
			case "slave molestation":
				r.push(`与你在奴隶之间发生性行为前所要求的同意作斗争。${His}对释放的需求促使${him}越过${his}界限。你偶然撞见了一起${his}性攻击行为的后果，当时`);
				break;
			default:
				r.push(`错误：坏罪`);
		}

		if (V.HeadGirlID !== 0) {
			r.push(`${S.HeadGirl.slaveName} 是`);
			if (slave.rules.punishment === "situational") {
				r.push(`评估适当的惩罚。`);
			} else {
				r.push(`判处${him}接受${his}标准惩罚，`);
				switch (slave.rules.punishment) {
					case "confinement":
						r.push(`被禁闭了几个小时。`);
						break;
					case "whipping":
						r.push(`a whipping.`);
						break;
					case "chastity":
						r.push(`被贞操锁禁锢了几个小时。`);
				}
			}
			r.push(`${He2}会立刻听命于你，如果你希望接管的话。`);
		} else {
			r.push(`${V.assistant.name} 是`);
			if (slave.rules.punishment === "situational") {
				r.push(`评估适当的惩罚。`);
			} else {
				r.push(`判处${him}接受${his}标准惩罚，`);
				switch (slave.rules.punishment) {
					case "confinement":
						r.push(`被禁闭了几个小时。`);
						break;
					case "whipping":
						r.push(`a whipping.`);
						break;
					case "chastity":
						r.push(`被贞操锁禁锢了几个小时。`);
				}
			}
			r.push(`${HeA}会立刻听命于你，如果你希望接管的话。`);
		}


					try {
				if (typeof App !== "undefined" && App.Religion && typeof App.Religion.actSceneMixedText === "function") {
				const _actPunishLine = App.Religion.actSceneMixedText(slave, "pain");
				if (_actPunishLine) { r.push(_actPunishLine); }
			}
			} catch (e) { /* 宗教 mod 文本失败不能拖垮惩罚事件 */ }
			App.Events.addParagraph(node, r);

		const choices = [];

		/* STANDARD PUNISHMENTS */
		switch (slave.rules.punishment) {
			case "confinement":
				choices.push(new App.Events.Result(`严格而公正地关押${him}`, confine));
				choices.push(new App.Events.Result(`残忍地囚禁 ${him}`, confineCruelly));
				break;
			case "whipping":
				choices.push(new App.Events.Result(`给${him}一顿痛打`, whip));
				choices.push(new App.Events.Result(`残忍地鞭打 ${him}`, whipCruelly));
				break;
			case "chastity":
				choices.push(new App.Events.Result(`在办公室约束 ${him}`, chastity));
				choices.push(new App.Events.Result(`用振动折磨 ${him}`, chastityCruelly));
				break;
		}

		/* SITUATIONAL PUNISHMENTS */
		switch (sin) {
			case "anal reluctance":
				choices.push(new App.Events.Result(`惩罚${his}的屁股`, ass));
				break;
			case "vaginal reluctance":
				choices.push(new App.Events.Result(`惩罚${his}的小穴`, pussy));
				break;
			case "chatting":
				choices.push(new App.Events.Result(`让${his}的嘴得到更好的利用`, mouth));
				break;
			case "dawdling":
				choices.push(new App.Events.Result(`让${him}跑步`, run));
				break;
			case "slave refusal":
				choices.push(new App.Events.Result(`确保${he}知道${he}是供使用的`, use));
				break;
			case "slave molestation":
				choices.push(new App.Events.Result(`让${him}道歉，然后支配${him}`, dominate));
				break;
			default:
				r.push(`错误：坏罪`);
		}

		App.Events.addResponses(node, choices);

		function confine() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`由于你将禁闭作为标准的奴隶惩罚`);
			if (cellblock.established) {
				r.push(`除了${cellblock.name}之外，`);
			}
			r.push(`你的顶层公寓里散布着专为此用途设计的小隔间。你命令 ${slave.slaveName} 进入其中一间。${He} 服从了，`);
			if (slave.devotion > 20) {
				r.push(`知道 ${he} 应该受到惩罚并且渴望尽快结束。`);
			} else if (slave.trust < -20) {
				r.push(`哪怕只是出于恐惧，也知道如果${he}不这么做，${he}会让${his}的处境糟糕得多。`);
			} else {
				r.push(`警惕地，愿意配合，直到出现真正值得抵抗的事情。`);
			}
			r.push(`牢房内衬有软垫，并配有皮革束缚带；你用这些将 ${him} 固定在墙上，防止 ${him} 在狭小的空间里做任何事情来缓解无聊。你重申 ${he} 违反的规则，说明 ${his} 惩罚的时长，并在关门之前严厉地训斥 ${him}。当门关上 ${him}，将 ${him} 抛入黑暗时，你听到`);
			if (canTalk(slave)) {
				r.push(`${him} 用细小的声音试着道歉`);
			} else if (slave.voice !== 0) {
				r.push(`一声微弱的歉意呻吟。`);
			} else {
				r.push(`一声悲伤的小小吸气。`);
			}
			r.push(`你在合理的时间之后把${him}放出来，${he}如释重负地走出了这个柔软的小隔间<span class="trust inc"></span>`);
			slave.trust += 4;
						try {
				if (typeof App !== "undefined" && App.Religion && typeof App.Religion.actSceneMixedText === "function") {
				const _actPunishLine = App.Religion.actSceneMixedText(slave, "pain");
				if (_actPunishLine) { r.push(_actPunishLine); }
			}
			} catch (e) { /* 宗教 mod 文本失败不能拖垮惩罚事件 */ }
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function confineCruelly() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`由于你将禁闭作为标准的奴隶惩罚`);
			if (cellblock.established) {
				r.push(`除了${cellblock.name}之外，`);
			}
			r.push(`你在方便的位置备有几个专为此用途设计的箱子。你命令${slave.slaveName}到你办公室，并让人把一个箱子送到那里。当${he}看到它时，${He}开始哭了起来，`);
			if (slave.devotion > 20) {
				r.push(`但服从地进入，不想让${his}的惩罚被延长。${His}的服从不言而喻，`);
			} else if (slave.trust < -20) {
				r.push(`但还是拼命赶着进去，害怕你会延长 ${his} 的刑期。尽管 ${His} 很顺从，`);
			} else {
				r.push(`没有向它移动。${He}知道主动抵抗只会延长${his}的刑期，于是任由你把${his}抽泣的身体塞进去。一旦${he}进去，`);
			}
			if (canTalk(slave)) {
				r.push(`${he} 感到痛苦地恳求`);
			} else if (slave.voice !== 0) {
				r.push(`${he} 拼命地试图乞求`);
			} else if (hasAnyArms(slave)) {
				r.push(`${he} 用 ${his} 的 ${hasBothArms(slave) ? "hands" : "hand"} 向你哀求`);
			} else {
				r.push(`${he}试图用${he}能装出的最可怜的方式乞求`);
			}
			r.push(`而你则以极其缓慢的动作合上盖子。你所做的最严酷的事就是保持沉默，不让${him}知道${he}何时会被放出来。当你最终把${him}放出来时，${he}因害怕再次被关进箱子而<span class="trust dec">几乎吓得发疯</span>，并且此刻<span class="devotion inc">愿意做几乎任何事</span>来避免再进去。`);
			slave.devotion += 4;
			slave.trust -= 4;
						try {
				if (typeof App !== "undefined" && App.Religion && typeof App.Religion.actSceneMixedText === "function") {
				const _actPunishLine = App.Religion.actSceneMixedText(slave, "pain");
				if (_actPunishLine) { r.push(_actPunishLine); }
			}
			} catch (e) { /* 宗教 mod 文本失败不能拖垮惩罚事件 */ }
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function whip() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`由于你将鞭打作为标准的奴隶惩罚，墙上高处有许多固定装置用于此目的。你命令${him}将${his}${hasBothArms(slave) ? "hands" : "hand"}放入其中一个装置中，并让${he}`);
			if (slave.devotion > 20) {
				r.push(`害怕地抽泣着，但还是服从了，显然希望你能通情达理。`);
			} else if (slave.trust < -20) {
				r.push(`开始哭了起来，但并没有让这妨碍${him}急忙服从。${He}知道反抗会给${him}招来更多抽打。`);
			} else {
				r.push(`崩溃了，没有任何服从的举动，但当你用双手抓住 ${his} ${hasBothArms(slave) ? "wrists" : "wrist"} 并把她们抬进束缚装置时，并没有反抗。`);
			}
			r.push(`镣铐可以上下移动，你把它往上移，让颤抖而恐惧的${desc}踮起${his}脚尖。${He}稍稍挣扎着寻找${his}平衡，当第一下落在${his} ${slave.skin}臀部时，${He}被分散了注意力。你的皮革器具设计精巧、配重均衡，能制造疼痛而不破皮或留下永久痕迹。你让${him}数数，而${he}`);
			if (canTalk(slave)) {
				r.push(`在${his}的痛苦中喘息着说出“一”。`);
			} else if (slave.voice !== 0) {
				r.push(`咕哝了一声，尽${his}最大努力。`);
			} else {
				r.push(`尽管 ${his} 被束缚着 ${hasBothArms(slave) ? "hands" : "hand"}，还是竖起一根手指。`);
			}
			r.push(`你鞭打${his}的臀部，直到摸上去暖得舒服，然后让${him}下来。${He}对你的节制感到<span class="trust inc">宽慰</span>。`);
			slave.trust += 4;
						try {
				if (typeof App !== "undefined" && App.Religion && typeof App.Religion.actSceneMixedText === "function") {
				const _actPunishLine = App.Religion.actSceneMixedText(slave, "pain");
				if (_actPunishLine) { r.push(_actPunishLine); }
			}
			} catch (e) { /* 宗教 mod 文本失败不能拖垮惩罚事件 */ }
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function whipCruelly() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`由于你将鞭打作为标准的奴隶惩罚，墙上高处有许多固定装置用于此目的。你命令${him}将${his}${hasBothArms(slave) ? "hands" : "hand"}放入其中一个装置中，并让${he}`);
			if (slave.devotion > 20) {
				r.push(`尽管你语气中的某种东西让 ${his} 双膝因恐惧而发软，其仍恐惧地抽泣着服从了。`);
			} else if (slave.trust < -20) {
				r.push(`开始哭了起来，但没有让这阻止${him}急忙服从。${He}踉跄了一下，你语气中的某种东西让${his}因恐惧而双膝发软。`);
			} else {
				r.push(`崩溃了，没有任何服从的举动，但当你用双手抓住 ${his} ${hasBothArms(slave) ? "wrists" : "wrist"} 并把 ${him} 抬进束缚装置时，并没有反抗。`);
			}
			r.push(`镣铐可以上下移动，你将它向下移，迫使哭泣的奴隶分开${his}双腿。你让${him}长时间预想着疼痛，然后才开始鞭打${his}的臀部。你的皮革器具设计精巧、配重均衡，能制造疼痛而不破皮或留下永久痕迹，而你残忍地利用了它。在短暂地初步抽打臀部之后，你变换落鞭的位置，让${him}感受到鞭子落在${his} ${hasBothLegs(slave) ? "thighs" : "thigh"}、${hasBothLegs(slave) ? "calves" : "calf"}和${hasBothLegs(slave) ? "flanks" : "flank"}上，然后再抽向${his}`);
			if (slave.scrotum > 0) {
				r.push(`可怜的家伙。`);
			} else if (slave.dick > 0) {
				r.push(`可怜的家伙。`);
			} else {
				r.push(`可怜的家伙。`);
			}
			r.push(`${He} 完全失控，`);
			if (canTalk(slave)) {
				r.push(`不知羞耻地求饶。`);
			} else if (slave.voice !== 0) {
				r.push(`语无伦次地抽泣呻吟着。`);
			} else {
				r.push(`${his}无法出声的喉咙里挤出嘶哑可怜的细小抽泣。`);
			}
			r.push(`当你结束时，${he}的<span class="trust dec">几乎因对未来鞭打的恐惧而发疯</span>。`);
			slave.trust -= 6;
						try {
				if (typeof App !== "undefined" && App.Religion && typeof App.Religion.actSceneMixedText === "function") {
				const _actPunishLine = App.Religion.actSceneMixedText(slave, "pain");
				if (_actPunishLine) { r.push(_actPunishLine); }
			}
			} catch (e) { /* 宗教 mod 文本失败不能拖垮惩罚事件 */ }
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function chastity() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`既然你把贞操当作惩罚，你已经习惯于利用自己的职权来监督性剥夺。你把${him}带上来，将${him}束缚成站立姿势，${hasBothArms(slave) ? "hands" : "hand"}举过${his}头顶，锁在墙上高处的一套镣铐中，面朝外，好让${he}能`);
			if (canSee(slave)) {
				r.push(`see`);
			} else {
				r.push(`face`);
			}
			r.push(`你办公室里发生的一切。你牢牢堵住 ${him} 的嘴，`);
			if (slave.voice === 0) {
				r.push(`尽管${his}无法言语，仍是一副悲伤的嘲弄。`);
			} else {
				r.push(`不想让你的工作被不雅的声响打扰。`);
			}
			r.push(`随后你无视了${him}。你办公室里的日常运作充满了强烈的性意味。`);
			if (slave.energy > 60) {
				r.push(`${His} 健康的性欲让 ${him} 受到折磨； ${he}`);
				if (canSee(slave)) {
					r.push(`watches`);
				} else if (canHear(slave)) {
					r.push(`聆听`);
				} else {
					r.push(`意识到`);
				}
				r.push(`怀着绝望的渴望关注办公室里发生的一切。不久之后，`);
			} else if (slave.devotion > 20) {
				r.push(`${He} 已经习惯了性奴隶这个想法，并且不可避免地`);
				if (canSee(slave)) {
					r.push(`sees`);
				} else if (canHear(slave)) {
					r.push(`hears`);
				} else {
					r.push(`被...包围`);
				}
				r.push(`${he}觉得有吸引力的人在办公室里做${he}认为性感的事情。不久之后，`);
			} else if (slave.devotion >= -50) {
				r.push(`${He}对性奴役感到不适，但办公室浓厚的性氛围连${him}也受到了影响。几个小时后，`);
			} else {
				r.push(`职位如此，${he}`);
				if (canSee(slave)) {
					r.push(`sees`);
				} else if (canHear(slave)) {
					r.push(`hears`);
				} else {
					r.push(`被...包围`);
				}
				r.push(`整天都有许多赤裸且有吸引力的人做着性感的事情。尽管${his}有抵抗，但几个小时后，`);
			}
			r.push(`${he} 相当好色。尽管 ${he} 被束缚着，${he}`);
			if (slave.devotion > 20) {
				r.push(`couldn't`);
			} else {
				r.push(`can't`);
			}
			r.push(`hide`);
			if (slave.dick > 0) {
				if (canAchieveErection(slave)) {
					r.push(`${his}`);
					if (slave.dick > 2) {
						r.push(`prominent`);
					} else {
						r.push(`pathetic`);
					}
					r.push(`erection,`);
				} else {
					r.push(`从${his}疲软的阴茎上垂下的前列腺液丝，`);
				}
			} else {
				if (slave.vaginaLube > 0) {
					r.push(`可爱的淫水润滑着 ${his} 的大腿，`);
				} else {
					r.push(`how flushed and eager ${his} 老婆 is,`);
				}
			}
			if (slave.devotion > 20) {
				r.push(`即使${he}想这么做。`);
			} else {
				r.push(`尽管 ${he} 似乎想这么做。`);
			}
			r.push(`确信${he}今天已经被折磨得够多了，你放下${him}，让${him}踏上${his}的路。${He}显然比平时<span class="devotion inc">更愿意</span>把${himself}用到${his}的下一个性任务上，不管那是什么。`);
			slave.devotion += 4;

						try {
				if (typeof App !== "undefined" && App.Religion && typeof App.Religion.actSceneMixedText === "function") {
				const _actPunishLine = App.Religion.actSceneMixedText(slave, "pain");
				if (_actPunishLine) { r.push(_actPunishLine); }
			}
			} catch (e) { /* 宗教 mod 文本失败不能拖垮惩罚事件 */ }
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function chastityCruelly() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`由于你使用贞洁作为惩罚，你习惯于使用办公室来监督性禁欲。你命令${him}将${his} ${hasBothArms(slave) ? "hands" : "hand"}放在办公室墙上许多套高处的束缚装置中，这些装置就是为了这个目的而设置的。`);
			if (!slave.piercing.genitals.smart) {
				r.push(`你给${him}装备了一套智能振动器。第一个固定在`);
				if (slave.dick > 0) {
					r.push(`对${his}混蛋，`);
				} else {
					r.push(`对抗${his}阴蒂，`);
				}
			} else {
				r.push(`${His}智能穿刺让下一步变得轻松。${He}总共得到三根振动棒：`);
			}
			r.push(`第二`);
			if (slave.vagina > 0) {
				r.push(`舒适地填满了${his}的阴道,`);
			} else if (slave.vagina === 0) {
				r.push(`倚靠在 ${his} 处女的阴蒂上，却没有破坏 ${his} 的贞洁，`);
			} else {
				r.push(`是 ${his} 软嫩的肛门的一种不错的子弹感觉，`);
			}
			r.push(`以及第三`);
			if (slave.anus > 0) {
				r.push(`当然是给${his}屁眼骚穴用的振动塞。`);
			} else {
				r.push(`抵在${his}尚未被插入的菊蕾上，却没有刺入。`);
			}
			r.push(`然后你走开，将振动器调至让${him}接近高潮并保持${him}在那个状态。效果几乎立刻显现，当你离开后，${he}开始扭动，`);
			if (canTalk(slave)) {
				r.push(`在你身后拼命呼喊，乞求怜悯`);
			} else if (slave.voice !== 0) {
				r.push(`绝望地呻吟着。`);
			} else {
				r.push(`无声地喘息着。`);
			}
			r.push(`当你终于回来并放下${him}时，${he}的`);
			if (canStand(slave)) {
				r.push(`${his}双脚站立不稳`);
			} else {
				r.push(`无法纠正${himself}`);
			}
			r.push(`而且<span class="devotion inc">非常顺从，</span>不过对刺激有点<span class="libido dec">厌倦</span>。`);
			slave.devotion += 6;
			slave.energy -= 1;
						try {
				if (typeof App !== "undefined" && App.Religion && typeof App.Religion.actSceneMixedText === "function") {
				const _actPunishLine = App.Religion.actSceneMixedText(slave, "pain");
				if (_actPunishLine) { r.push(_actPunishLine); }
			}
			} catch (e) { /* 宗教 mod 文本失败不能拖垮惩罚事件 */ }
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function ass() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`决定最合适的惩罚是一些矫正性的肛交，你把奴隶推到`);
			if (hasBothLegs(slave)) {
				r.push(`${his} knees`);
			} else {
				r.push(`地板`);
			}
			r.push(`以及一些东西`);
			if (V.PC.dick !== 0) {
				r.push(`你的阴茎`);
			} else {
				r.push(`一个强大的假阴茎`);
			}
			r.push(`up ${his}`);
			if (slave.anus > 2) {
				r.push(`大肛门。它径直滑了进去，奴隶松弛的括约肌毫无抵抗。你宣布要找出${his}的极限，无论它们在哪里，然后插入手指，直到${he}被残酷地撑开，而你几乎是在猛抽`);
				if (V.PC.dick !== 0) {
					r.push(`yourself`);
				} else {
					r.push(`阴茎`);
				}
				r.push(`插入${him}内部。`);
			} else if (slave.anus > 1) {
				r.push(`毫无防备的混蛋。你遇到些美妙的阻力，并强行顶了进去，享受着奴隶的括约肌随之痉挛的感觉。你狠狠地操着${him}，远比${he}的后庭能舒服承受的力度大得多。`);
			} else {
				r.push(`紧致小穴。${His}可怜的小肛门不想让你进去，但你还是强行插入，让奴隶在你身下拼命扭动，因为${he}感觉到入侵的阴茎迫使${his}的肛门环撑开以容纳它的粗细。`);
			}
			r.push(`你告诉${him}，许多奴隶都享受肛交，如果${he}是个乖${desc}，${he}也能享受，但${him}表现出不情愿被肛交是违反规则的。你身下的奴隶因肛门的疼痛而太过不适，无法连贯回应，但${he}明白了意思。${He}今后会<span class="devotion inc">更好地服从</span>，但由于性与惩罚之间的联系，${he}会<span class="libido dec">对性稍微不那么热衷，</span>尤其是肛交。`);
			r.push(VCheck.Anal(slave, 1));
			slave.devotion += 4;
			slave.energy -= 2;
						try {
				if (typeof App !== "undefined" && App.Religion && typeof App.Religion.actSceneMixedText === "function") {
				const _actPunishLine = App.Religion.actSceneMixedText(slave, "pain");
				if (_actPunishLine) { r.push(_actPunishLine); }
			}
			} catch (e) { /* 宗教 mod 文本失败不能拖垮惩罚事件 */ }
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function pussy() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`决定最合适的惩罚是进行一些矫正性强奸，你将奴隶压在${his}背上并推搡`);
			if (V.PC.dick !== 0) {
				r.push(`你的阴茎`);
			} else {
				r.push(`一个强大的假阴茎`);
			}
			r.push(`inside ${his}`);
			if (slave.vagina > 2) {
				r.push(`宽敞的阴道，可以轻松容纳。宣布你将找到 ${his} 的极限，无论它们在哪里，你插入手指直到 ${he} 被残酷地拉伸，你几乎要开始手淫`);
				if (V.PC.dick !== 0) {
					r.push(`yourself`);
				} else {
					r.push(`阴茎`);
				}
				r.push(`插入${him}内部。`);
			} else if (slave.vagina > 1) {
				r.push(`贫穷的女性。你狠狠地fuck ${him}，故意拉出足够远，让你必须再次刺入${him}。你利用${his}贫穷的乳房作为杠杆，向后拉扯以更猛烈地撞击${him}。`);
			} else {
				r.push(`可怜紧致的小穴。${He}很紧，最初的插入让${him}很不舒服，但你像对待老练的妓女一样对待${his}的屄，让情况更糟。当你猛干${him}时，${He}开始有些挣扎。`);
			}
			r.push(`你告诉${him}，许多奴隶都享受被操，如果${he}是个好${desc}，${he}也能享受，但${him}表现出不愿被插入是违反规矩的。你身下的奴隶窘迫得无法做出连贯的回应，但${he}明白了意思。${He}将来<span class="devotion inc">会更顺从</span>，但由于性与惩罚之间的关联，${he}会<span class="libido dec">对性事稍微不那么热衷，</span>尤其是阴道性交。`);
			r.push(VCheck.Vaginal(slave, 1));
			slave.devotion += 4;
			slave.energy -= 2;
						try {
				if (typeof App !== "undefined" && App.Religion && typeof App.Religion.actSceneMixedText === "function") {
				const _actPunishLine = App.Religion.actSceneMixedText(slave, "pain");
				if (_actPunishLine) { r.push(_actPunishLine); }
			}
			} catch (e) { /* 宗教 mod 文本失败不能拖垮惩罚事件 */ }
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function mouth() {
			const frag = new DocumentFragment();
			const useDildo = !canPenetrateThroat(V.PC);
			let r = [];
			r.push(`你宣称，如果${his}的嘴被弄得又舒服又疲惫，${he}就会少些闲聊，而更能及时办事。就在你……之前的一刻，${his}的脸上浮现出理解与担忧`);
			if (slave.collar !== "none") {
				r.push(`抓住 ${him} 的衣领并拉`);
			} else {
				r.push(`将一只手按在${his}肩头，用力推`);
			}
			r.push(`${him} 到地上。${He} 毫无抵抗地倒下，`);
			if (V.PC.dick !== 0) {
				if (useDildo) {
					r.push(`${his} 不安的表情在 ${he} 看到你拿出一个巨大的 dildo 时消失了。${He} 今天不会吸你的小鸡鸡；今天 ${he} 将会被灌满喉咙。`);
				} else {
					r.push(`已经为你的硬挺阴茎张得大开。`);
				}
			} else {
				r.push(`${his} 面无表情的样子在 ${he} 看到你拿出 strapon 时消失了。今天 ${He} 不能享受阴蒂，今天 ${he} 将被从脸上插入。`);
			}
			r.push(`你把它硬塞给${his}`);
			if (slave.sexualQuirk ==="gagfuck queen") {
				r.push(`的喉咙令人难以置信地顺从。这个被 gag 的女王完全没有 gag 反射，但即使 ${he} 也有 ${his} 的极限。你毫不留情地强奸 ${his} 的脸，故意破坏 ${his} 练习过的呼吸能力，以给阴茎做深度的口交。`);
			} else if (slave.fetish === "cumslut") {
				r.push(`急切的喉咙。${slave.fetishKnown === 1 ? '精液婊子' : '母狗'}喜欢做口交，但很快意识到你没有让${him}享受这个的打算。你毫不留情地强奸了${his}的脸，将${his}的嘴唇紧紧抵住`);
				if (V.PC.dick !== 0) {
					if (useDildo) {
						r.push(`你的根部。`);
					} else {
						r.push(`你的手。`);
					}
				} else {
					r.push(`束缚具。`);
				}
			} else {
				r.push(`喉咙被堵住，享受着 ${his} 的嘴唇和舌头缠绕着你的感觉，而 ${he} 正拼命试图容纳入侵者。`);
			}
			r.push(`${He}开始微微挣扎，于是你把手悄悄伸到${his}脑后，把${him}按住。结束时，${he}已是一副狼狈不堪的模样，咳嗽着大口喘气。`);
			if (canTalk(slave)) {
				r.push(`等${he}缓过${his}的呼吸后，${he}泪流满面地`);
			} else {
				r.push(`即便 ${he} 喘息着，${he} 仍用颤抖的手势恳求原谅，而 ${he} 甚至`);
			}
			r.push(`答应少说废话。${He}将来<span class="devotion inc">会更守时</span>，但由于性与惩罚之间的关联，${he}会<span class="libido dec">对性事稍微不那么热衷，</span>尤其是口交。`);
			seX(slave, "oral", V.PC, "penetrative", 1);
			slave.devotion += 4;
			slave.energy -= 2;
						try {
				if (typeof App !== "undefined" && App.Religion && typeof App.Religion.actSceneMixedText === "function") {
				const _actPunishLine = App.Religion.actSceneMixedText(slave, "pain");
				if (_actPunishLine) { r.push(_actPunishLine); }
			}
			} catch (e) { /* 宗教 mod 文本失败不能拖垮惩罚事件 */ }
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function run() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你告诉${him}，${he}显然需要练习及时回应。`);
			if (canHear(slave)) {
				r.push(`你的语气很随意，但${he}不会把这误认为善意。这是你用来和`);
			} else {
				r.push(`你的手势很柔和，但${he}不会把这误认为善意。这是你用来和聋人`);
			}
			r.push(`奴隶们，在传达必须接受并遵从、违者将受严惩的指导时。你让${him}解释${he}之前在哪、${he}此前在做什么，并要求${him}带你走过去。${He}照做了，`);
			if (slave.trust > 20) {
				r.push(`trustingly`);
			} else if (slave.trust >= -20) {
				r.push(`相当害怕地，`);
			} else {
				r.push(`因恐惧而颤抖地，`);
			}
			r.push(`当你们到达那里时，你让${him}跑去执行${his}下一项任务。${He}犹豫了一瞬，直到你`);
			if (V.PC.title === 1) {
				r.push(`bellow`);
			} else {
				r.push(`shriek`);
			}
			r.push(`at ${him} to <b><i>RUN!</i></b> ${He} takes off,`);
			if (!canWalk(slave)) {
				r.push(`${him}以${his}身体所能允许的最快速度爬行。当然${he}不是在跑，因为${he}做不到，但${he}正以惊人的速度艰难前行。`);
			} else if (shoeHeelCategory(slave) === 3) {
				r.push(`${his}穿着超高跟鞋痛苦地踉跄前行。${He}并不是在跑，真的不是，但${his}那双骚气的鞋子太离谱了，${he}根本做不到。${He}正以${he}所能达到的最快速度前进。`);
			} else if (shoeHeelCategory(slave) > 1) {
				r.push(`穿着${his} ${slave.shoes}笨拙地奔跑。`);
			} else {
				r.push(`以${his}条腿所能承载的最快速度带着${him}奔跑。`);
			}
			r.push(`随着 ${he} goes,`);
			if (slave.dick > 3) {
				r.push(`${his}`);
				if (slave.dick > 5) {
					r.push(`荒谬的阴茎`);
				} else {
					r.push(`大阴茎`);
				}
				r.push(`痛苦地甩来甩去，拍打着${his}的大腿，但${he}尽量不去理会。`);
			} else if (slave.scrotum > 3) {
				r.push(`${his}`);
				if (slave.scrotum > 5) {
					r.push(`巨大的睾丸`);
				} else {
					r.push(`宽大的阴囊`);
				}
				r.push(`被${his}的大腿夹得生疼，但${he}试图忽略它。`);
			} else if (slave.belly >= 10000) {
				r.push(`${his} huge`);
				if (slave.pregKnown === 1) {
					r.push(`pregnancy`);
				} else {
					r.push(`belly`);
				}
				r.push(`严重妨碍了${him}，但${he}会尽${he}所能试着${canWalk(slave) ? "waddle" : "push"}。`);
			} else if (slave.boobsImplant > 600) {
				r.push(`${his}的植入假体痛苦地来回晃动，于是${he}把${his}的假胸揽在${his}手臂${hasBothArms(slave) ? "s" : ""}里，尽量支撑它们。`);
			} else if (slave.boobs > 2000) {
				r.push(`${his}的巨乳痛苦地来回晃动，于是${he}把${his}那对大奶子揽在${his}手臂${hasBothArms(slave) ? "s" : ""}里，尽量托住它们。`);
			} else if (slave.butt > 2) {
				r.push(`${his}的大臀部给${him}造成了一点阻碍，但${he}尽了${his}的最大努力，让它们绕得令人愉悦。`);
			} else {
				r.push(`${his} 可爱的臀部构成一幅美丽的画面。`);
			}
			r.push(`你让${him}反复做这项练习，直到${he}相当疲惫，毫不留情地催逼${him}，然后打发${him}去冲掉${he}忙出的汗水，再回去干活。${He}今后会<span class="devotion inc">更守时</span>。`);
			slave.devotion += 4;
						try {
				if (typeof App !== "undefined" && App.Religion && typeof App.Religion.actSceneMixedText === "function") {
				const _actPunishLine = App.Religion.actSceneMixedText(slave, "pain");
				if (_actPunishLine) { r.push(_actPunishLine); }
			}
			} catch (e) { /* 宗教 mod 文本失败不能拖垮惩罚事件 */ }
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function use() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你决定确保${desc}真正明白${he}是性奴，谁都可以使用${he}，甚至其他奴隶也行，于是你命令${him}让${his}用嘴去伺候那个向${him}索要性服务的奴隶。`);
			actX(slave, "oral");
			if (slave.devotion > 20) {
				r.push(`${He}赶紧照做，知道${he}有麻烦了，不想让情况更糟。`);
			} else if (slave.trust < -20) {
				r.push(`${He} 急忙服从，害怕反抗会让情况更糟。`);
			} else {
				r.push(`${He}一时显得有些叛逆，但决定不反抗，开始动手。`);
			}
			r.push(`${he}正忙着的时候，你把${his}的臀部抬起，并`);
			if (canDoVaginal(slave) && (slave.vagina !== 0)) {
				r.push(`push ${his}`);
				if (hasBothLegs(slave)) {
					r.push(`legs`);
				} else {
					r.push(`cheeks`);
				}
				r.push(`分开，留下${his}`);
				if (slave.vagina > 2) {
					r.push(`loose`);
				} else if (slave.vagina > 1) {
					r.push(`poor`);
				} else {
					r.push(`紧贴的小`);
				}
				r.push(`阴道脆弱。你狠狠地 fuck ${him}，使其成为一种惩罚。`);
				r.push(VCheck.Vaginal(slave, 1));
			} else if (canDoAnal(slave) && (slave.anus !== 0)) {
				r.push(`抚摸${his}的屁股，用几根手指挑逗${his}`);
				if (slave.anus > 2) {
					r.push(`relaxed`);
				} else if (slave.anus > 1) {
					r.push(`slutty`);
				} else {
					r.push(`紧贴的小`);
				}
				r.push(`在插入之前，这是一个混蛋。你狠狠地操 ${him}，让它成为一种惩罚。`);
				r.push(VCheck.Anal(slave, 1));
			} else {
				r.push(`push ${his}`);
				if (hasBothLegs(slave)) {
					r.push(`legs`);
				} else {
					r.push(`cheeks`);
				}
				r.push(`一起，满足于一些`);
				if (V.PC.dick !== 0) {
					r.push(`frottage`);
					seX(slave, "anal", V.PC, "penetrative", 1);
				} else {
					r.push(`tribbing`);
					seX(slave, "anal", V.PC, "vaginal", 1);
				}
				r.push(`为了保留${his}`);
				if (slave.vagina === -1) {
					r.push(`virginity.`);
				} else {
					r.push(`virginities.`);
				}
				r.push(`既然你不是 fucking ${him}，你就无情地打 ${his} 的屁股，使其成为有效的惩罚。`);
			}
			r.push(`那个发情的奴隶在接受口交时很享受这种口舌侍奉，尤其是当${slave.slaveName}开始因不适而呻吟时。等除了${him}以外的所有人都高潮后，你便丢下${him}。${He}今后对性要求会<span class="devotion inc">更加顺从</span>，不过${he}会<span class="libido dec">对性的兴趣略微降低</span>，就${his}自己的快感而言。`);
			slave.devotion += 4;
			slave.energy -= 2;
						try {
				if (typeof App !== "undefined" && App.Religion && typeof App.Religion.actSceneMixedText === "function") {
				const _actPunishLine = App.Religion.actSceneMixedText(slave, "pain");
				if (_actPunishLine) { r.push(_actPunishLine); }
			}
			} catch (e) { /* 宗教 mod 文本失败不能拖垮惩罚事件 */ }
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function dominate() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你命令发情的${desc}向被${he}抓住的奴隶道歉，${he}照做了，`);
			if (canTalk(slave)) {
				r.push(`听起来确实很抱歉。`);
			} else {
				r.push(`明显十分真诚地对${his}做出遗憾的手势。`);
			}
			r.push(`看起来${he}在猥亵一名同伴奴隶时可能真的感到有些内疚，但${he}马上就要感到更难受了。等另一名奴隶被打发走后，你抓住${him}的脖子，然后`);
			if (canDoVaginal(slave) && (slave.vagina !== 0)) {
				r.push(`把${him}推向最近的墙，用手指对${his}的喉咙施加一点警告的压力，警告${him}接受${his}的惩罚。然后你`);
				if (V.PC.dick !== 0) {
					r.push(`把你的阴茎插入${him}，让${him}因不舒服的角度而扭动。`);
				} else {
					r.push(`将你的阴道摩擦在${him}上，尽管没有插入，但仍猛烈地操着${him}。`);
				}
				r.push(VCheck.Vaginal(slave, 1));
			} else if (canDoAnal(slave) && (slave.anus !== 0)) {
				r.push(`把 ${his} 的脸抵到最近的墙上，用手指轻轻按住 ${his} 的喉咙，警告 ${him} 接受 ${his} 的惩罚。然后你`);
				if (V.PC.dick !== 0) {
					r.push(`把你的阴茎插入${his}的屁股，让${his}的肛门因粗暴的插入而痉挛。`);
				} else {
					r.push(`用一只手去fuck ${his}的屁股，另一只手则照顾自己。`);
				}
				r.push(VCheck.Anal(slave, 1));
			} else {
				r.push(`把 ${him} 拉到 ${his} ${hasBothLegs(slave) ? "knees" : "knee"}，`);
				if (V.PC.dick !== 0) {
					r.push(`把你的阴茎推入${canPenetrateThroat(V.PC) ? `down ${his} throat` : `into ${his} mouth`}.`);
					seX(slave, "oral", V.PC, "penetrative", 1);
				} else {
					r.push(`跨坐在${his}脸上，用身体摩擦${his}的嘴。`);
					seX(slave, "oral", V.PC, "vaginal", 1);
				}
			}
			r.push(`这个荡妇太需要了，以至于${he}差点高潮，但每当你察觉到${his}的高潮正在积聚，就立刻打断。等你得到满足后，你丢下${him}走开，留下${him}觉得自己被彻底干了个透，却还是一样欲火难耐。${He}会<span class="devotion inc">非常愿意</span>去做任何能换来${his}释放的事。`);
			slave.devotion += 4;
						try {
				if (typeof App !== "undefined" && App.Religion && typeof App.Religion.actSceneMixedText === "function") {
				const _actPunishLine = App.Religion.actSceneMixedText(slave, "pain");
				if (_actPunishLine) { r.push(_actPunishLine); }
			}
			} catch (e) { /* 宗教 mod 文本失败不能拖垮惩罚事件 */ }
			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
