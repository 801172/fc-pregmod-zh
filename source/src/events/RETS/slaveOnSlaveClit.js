App.Events.RETSSlaveOnSlaveClit = class RETSSlaveOnSlaveClit extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [];
	}

	actorPrerequisites() {
		return [ // two event slaves
			[
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				s => s.clit > 2,
				s => App.Utils.hasFamilySex(s) || s.rules.release.slaves === 1
			],
			[
				s => s.vagina > 0,
				hasAnyArms,
				isSlaveAvailable,
				s => App.Utils.sexAllowedByID(s, this.actors[0]),
				s => s.ID !== getSlave(this.actors[0]).rivalryTarget
			]
		];
	}

	execute(node) {
		const [eventSlave, subSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, His, his, him
		} = getPronouns(eventSlave);
		const {
			He2, he2, his2, him2, himself2
		} = getPronouns(subSlave).appendSuffix('2');
		const PC = V.PC;

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		let t = [];

		t.push(`透过办公室的玻璃墙，你看到`);
		t.push(contextualIntro(V.PC, eventSlave, true));
		t.push(`fucking`);
		t.push(App.UI.DOM.combineNodes(contextualIntro(eventSlave, subSlave, true), `.`));
		t.push(`Odd, since ${he} doesn't have a penis; it seems ${subSlave.slaveName} likes ${him} 足以尝试进行阴蒂插入。 ${eventSlave.slaveName}'s ${V.seeRace === 1 ? eventSlave.race : ""} clit is certainly big enough to make it possible. Since you gave ${him} orders that permit ${him} to fuck your other slaves, ${he}'一直和他们做爱次数一样多 ${he} 能。 ${subSlave.slaveName} is enjoying ${himself2} even though the clit in ${his2} 比起真正的阴茎，小穴有点令人失望。`);
		App.Events.addParagraph(node, t);
		t = [];

		App.Events.addResponses(node, [
			canDoAnal(subSlave)
				? new App.Events.Result(`${subSlave.slaveName}有自由的肛门，所以使用那个`, bottom, virginWarning(subSlave, "anal"))
				: new App.Events.Result(),
			canDoAnal(eventSlave)
				? new App.Events.Result(`${eventSlave.slaveName}有一个自由的肛门，所以用那个`, topAnal, virginWarning(eventSlave, "anal"))
				: new App.Events.Result(),
			canDoVaginal(eventSlave)
				? new App.Events.Result(`${eventSlave.slaveName}有一个自由的阴道，所以用那个`, topVaginal, virginWarning(eventSlave, "vaginal"))
				: new App.Events.Result(),
			new App.Events.Result("这应该出现在直播里", feed)
		]);

		/** @returns {string[]} */
		function bottom() {
			t = [];

			t.push(`既然${subSlave.slaveName}正骑着${eventSlave.slaveName}巨大的阴蒂，${PC.dick === 0 ? "don a strap-on," : ""}要想绕到正在交合的奴隶们身后、让${his2}暂停骑乘，然后把自己插入${his2}的肛门，简直轻而易举。`);
			if (subSlave.fetish === "buttslut" && subSlave.fetishKnown === 1) {
				t.push(`${He2} <span class="devotion inc">因快感而颤抖</span>，因为${he2}感到${his2}的肛环被撑开以容纳你的${PC.dick === 0 ? "strap-on" : "dick"}。`);
				subSlave.devotion += 1;
			}
			t.push(VCheck.Anal(subSlave, 1));
			t.push(`${subSlave.slaveName}喘息着，你的${PC.dick === 0 ? "strap-on" : "big dick"}与${his2}阴户中的阴蒂相得益彰。可怜的奴隶承受着这场性爱风暴，而你与${eventSlave.slaveName}一起操着${him2}。只要${he}有机会，${eventSlave.slaveName}就会越过${subSlave.slaveName}的肩膀放肆地与你调情。<span class="trust inc">${He}对你更加信任了。</span>`);

			eventSlave.trust += 4;
			seX(eventSlave, "penetrative", subSlave, "vaginal");
			seX(PC, "penetrative", subSlave, "anal");
			tryKnockMeUp(subSlave, 10, 1, PC);
			return t;
		}

		/** @returns {string[]} */
		function topAnal() {
			t = [];

			t.push(`由于 ${eventSlave.slaveName} 在上，对 ${PC.dick === 0 ? "don a strap-on," : ""} 来说，从背后靠近那些正在做爱的奴隶并暂时阻止 ${his} 的冲刺，然后插入 ${his} 的肛门是一件微不足道的事情。`);
			if (eventSlave.fetish === "buttslut" && eventSlave.fetishKnown === 1) {
				t.push(`${He} <span class="devotion inc">因快感而颤抖</span>，因为${he}感到${his}的肛环被撑开以容纳你的${PC.dick === 0 ? "strap-on" : "dick"}。`);
				eventSlave.devotion += 1;
			}
			t.push(VCheck.Anal(eventSlave, 1));
			t.push(`用你的${PC.dick === 0 ? "phallus" : "cock"}在${his}的屁股里进行${eventSlave.prostate > 0 ? "prostate" : ""}刺激来操一名奴隶，让${him}以不成体统的速度高潮。你让${him}滑下来，好让${he}用${his}的嘴让${subSlave.slaveName}结束，而你继续使用${his}的肛门。${subSlave.slaveName}肯定很享受${eventSlave.slaveName}在${his2}的阴道里呻吟，而你正使用${eventSlave.slaveName}的屁股。${eventSlave.slaveName}承受的猛烈肛交让${his}的阴蒂全程保持硬挺。<span class="devotion inc">${His}对你的顺从度提高了。</span>`);

			eventSlave.devotion += 4;
			seX(eventSlave, "penetrative", subSlave, "vaginal");
			seX(PC, "penetrative", eventSlave, "anal");
			tryKnockMeUp(eventSlave, 10, 1, PC);
			return t;
		}

		/** @returns {string[]} */
		function topVaginal() {
			t = [];

			t.push(`既然${eventSlave.slaveName}在上面，${PC.dick === 0 ? "don a strap-on," : ""}要走到正在操干的奴隶身后、让${his}暂时停止抽插、把自己插入${his}的阴道，是件轻而易举的事。${He}顺从地停下抽插，好让你调整姿势进入${him}。`);
			t.push(VCheck.Vaginal(eventSlave, 1));
			t.push(`${his}的阴道里有一根${PC.dick === 0 ? "strap-on" : "dick"}，会稍微削弱${his}把${his}充血肿胀的阴蒂当作阴茎使用的能力，因此${subSlave.slaveName}在${him}身下，尽${he2}所能帮助${his}插入。这不是最方便的操法，但当一名${properMaster()}和两名奴隶成功同时进行两场独立的阴道性交时，这也是意料之中的。${His}的高潮广泛而强烈。<span class="devotion inc">${His}对你的忠诚度提高了。</span>`);

			eventSlave.devotion += 4;
			seX(eventSlave, "penetrative", subSlave, "vaginal");
			seX(PC, "penetrative", eventSlave, "vaginal");
			tryKnockMeUp(eventSlave, 10, 0, PC);
			return t;
		}

		/** @returns {string[]} */
		function feed() {
			t = [];

			t.push(`你让他们继续操干，但用平板把广场上一块较大的屏幕接入他们这场性事的画面。他们无从得知，继续操干和抚摸，直到两人都高潮。`);
			t.push(`当他们都达到高潮后，你再次操控局势，将一面墙屏设置在奴隶附近，以显示广场上人群正在享受这一场面的直播。`);
			if (eventSlave.fetish === "humiliation" && eventSlave.fetishKnown === 1 && subSlave.fetish === "humiliation" && subSlave.fetishKnown === 1) {
				t.push(`两人意识到后都羞得满脸通红，但这对羞辱癖 <span class="devotion inc">正是为此而活</span>，还对着镜头挥手，享受着余韵。`);
				eventSlave.devotion += 2;
				subSlave.devotion += 2;
			} else if (subSlave.fetish === "humiliation" && subSlave.fetishKnown === 1) {
				t.push(`${subSlave.slaveName}，一个确认的羞辱荡妇， <span class="devotion inc"> 生活就是为了这个 </span>，并向相机挥手，享受着高潮后的余韵。`);
				subSlave.devotion += 2;
			} else if (eventSlave.fetish === "humiliation" && eventSlave.fetishKnown === 1) {
				t.push(`${eventSlave.slaveName}，一个确认的羞辱贱货，<span class="devotion inc"> 以这个为乐</span>，并向相机挥手，享受着高潮后的余韵。`);
				eventSlave.devotion += 2;
			} else if (canSee(eventSlave) || canSee(subSlave)) {
				t.push(`他们满脸通红，两人都转回身面向彼此，拼命想把目光投向别处，不去看那群刚刚目睹他们如此亲密举动的围观者。`);
			} else {
				t.push(`她们满脸通红，双双转回身面向彼此，拼命想把目光投向别处而不是人群，却又不知道摄像机究竟在哪里。`);
			}
			t.push(`这种诚实很难伪装，人群<span class="reputation inc">知道他们刚刚看到了真正的快感。</span>`);
			repX(500, "event", eventSlave);
			seX(eventSlave, "penetrative", subSlave, "vaginal");
			return t;
		}

		/**
		 * @param {FC.SlaveState} slave
		 * @param {"anal"|"vaginal"} type
		 * @returns {string|undefined}
		 */
		function virginWarning(slave, type) {
			if (type === "anal" && slave.anus === 0) {
				return `此选项将剥夺 ${his} 的肛门处女膜`;
			} else if (type === "vaginal" && slave.vagina === 0) {
				return `此选项将剥夺 ${his} 的阴道处女膜`;
			}
		}
	}
};
