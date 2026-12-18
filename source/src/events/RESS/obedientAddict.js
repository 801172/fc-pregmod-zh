// cSpell:ignore splurts

App.Events.RESSObedientAddict = class RESSObedientAddict extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.suppository === 0
		];
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				hasAnyLegs,
				s => s.aphrodisiacs > 0 || s.inflationType === "aphrodisiac",
				s => s.addict > 20,
				s => s.devotion > 20 || s.trust < -20
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, His, his, him, girl
		} = getPronouns(eventSlave);
		const {title: Master} = getEnunciation(eventSlave);
		const PC = V.PC;

		App.Events.drawEventArt(node, eventSlave);

		let t = [];

		t.push(App.UI.DOM.slaveDescriptionDialog(eventSlave));
		t.push(`服用${his}药丸形式的催情药，随${his}食物一起。这些药与${his}营养品一起在厨房发放。你碰巧路过，${he}正被发放${his}药物，你看见${him}正${canSee(eventSlave) ? "staring" : "gazing"}那颗不起眼的小药丸，只是把它握在${his}手里，久久思量。当${he}意识到你在看着时，${he}转向你，你发现${his}眼睛湿润了。`);
		if (canTalk(eventSlave)) {
			t.push(`${He} ${SlaveStatsChecker.checkForLisp(eventSlave) ? "lisps through huge, quivering lips" : "mutters"}, "${Master}, ${Spoken(eventSlave, "I hate this shit. I come and come and come but it's just physical. I haven't felt close to anyone ever since I've been on these fucking aphrodisiacs.")}" ${He} shrugs bitterly. ${Spoken(eventSlave, `"不过仍然渴求它们。"`)}`);
		} else {
			t.push(`${He} 用颤抖的手势倾诉作为春药成瘾者对生活的不满。${He} 对${he} 在服药后获得的机械式快感感到情感上的不满，但又极度渴望它们。`);
		}
		App.Events.addParagraph(node, t);
		t = [];

		App.Events.addResponses(node, [
			new App.Events.Result(`强迫${him}服用超大剂量以儆效尤`, forceful),
			canDoVaginal(eventSlave) || canDoAnal(eventSlave)
				? new App.Events.Result(`在${he}服用催情剂之前，与${him}进行温存的性爱`, caring, virginityCheck())
				: new App.Events.Result()
		]);

		function forceful() {
			t = [];

			if (hasAnyEyes(eventSlave)) {
				t.push(`你扶住 ${him} 的肩膀，望进 ${his} ${hasBothEyes(eventSlave) ? "eyes" : "eye"}，`);
			} else {
				t.push(`你抓住${him}的肩膀`);
			}
			t.push(`并告诉${him}你会处理好，让${he}不至于太介意。${He}看起来充满希望，即使你叫${him}服下${his}药丸。${He}照做了，你又递给${him}一颗。又一颗。到第四颗药丸时，${He}已因恐惧而哭泣，知道这是${his}对抱怨的惩罚。${His}瞳孔放大，${he}开始急促呼吸，${his} ${eventSlave.skin}皮肤泛起严重的潮红。${He}试图求你操${him}，却似乎找不到话说。${He}开始不由自主地自慰，动作猛烈到${he}随着${his}第一次痉挛性高潮瘫倒在厨房地板上。`);
			if (eventSlave.chastityPenis === 1) {
				t.push(`${His}的阴茎被 ${his}的贞操笼痛苦地压缩着，但它无法阻止 ${his}疯狂地努力射精。`);
			} else if (canAchieveErection(eventSlave)) {
				if (eventSlave.dick > 9) {
					t.push(`${His} 不人道的阴茎已经膨胀到其大小所能允许的最大程度，几乎会因为流入其中的大量血液而让 ${him} 昏过去，而且当它从尖端虚弱地喷射出精液时，它根本没有缩小。`);
				} else if (eventSlave.dick > maxErectionSize(eventSlave)) {
					t.push(`${His}硕大的阴茎痛苦地勃起着，光是为了让${him}硬起来所需的血液量就几乎要把${him}弄得昏厥，而当${he}把精液溅到${his}自己的胸口时，它也丝毫没有软下来。`);
				} else if (eventSlave.dick > 4) {
					t.push(`${His}巨大的阴茎痛苦地勃起，当 ${he}将精液洒在 ${his}自己的胸部时，它完全不会软化。`);
				} else if (eventSlave.dick > 3) {
					t.push(`${His} 的大阴茎痛苦地勃起，当 ${he} 把精液洒在 ${his} 自己的胸部时，它完全没有任何软化的迹象。`);
				} else if (eventSlave.dick > 1) {
					t.push(`${His} 的鸡鸡痛苦地勃起，当 ${he} 把精液洒在 ${his} 自己的胸膛上时，它完全没有软下来。`);
				} else if (eventSlave.dick > 0) {
					t.push(`${His} 脏话是痛苦的，勃起得令人难以忍受，当 ${he} 软弱地射精时，它完全不会变软。`);
				}
			} else if (canDoVaginal(eventSlave)) {
				t.push(`${His} 的阴户湿润无比，而 ${his} 的阴蒂异常坚硬，当 ${he} 走近时，它丝毫没有软化的迹象。`);
			} else if (canDoAnal(eventSlave)) {
				t.push(`${His}饥饿的肛门因高潮而痉挛，但${he}甚至没有暂停${his}的肛交自慰。`);
			} else {
				t.push(`${His} 的全身因高潮而痉挛，但 ${he} 甚至没有暂停 ${his} 的努力，以任何可能的方式延长高潮。`);
			}
			t.push(`在${him}昏过去所需的大约一个小时里，使用厨房的奴隶们不得不跨过${his}俯卧、高潮中的身体，躺在${his}自己的口水、眼泪、汗水和体液汇成的水洼里。下次你在厨房看到${him}时，${he}会服下${his}药，像<span class="gold">乖巧的${girl}一样。</span>你所有对催情药上瘾的奴隶都认得这些症状和这种惩罚，并且<span class="gold">连想都不敢想</span>抗拒这套制度。`);

			getSlaves().forEach(function(s) { if (s.aphrodisiacs > 0 || s.inflationType === "aphrodisiac") { s.trust -= 5; } });
			return t;
		}

		function caring() {
			t = [];

			t.push(`You back ${him} 靠在厨房的墙上，亲吻着 ${him}, touching ${his} body with care, and quietly shushing ${his} attempts to ask questions. You deftly extract the pill form ${his} hand and put it on the counter for later. With time and skill you bring ${him} 达到极佳的兴奋状态，更不用说 <span class="hotpink">emotional need;</span> ${he} begins to kiss you back with almost frantic enthusiasm. When ${he}'s clearly ready, you lay ${him} across the kitchen table and ${PC.dick === 0 ? `work your groin up between ${his} legs` : `enter ${him}`}, 拖长了声充满欲望的呻吟。然而，随着性爱的继续，${he}开始显得犹豫，然后心不在焉，偶尔还会抽搐一下。最后，${he}突然哭了起来。`);
			if (canTalk(eventSlave)) {
				t.push(`“我——我——他妈的需要我的药快点来，${Master}，”${he}抽泣着。`);
			} else {
				t.push(`${He}通过${his}哭泣表明${he}在没有药物的情况下无法达到高潮。`);
			}
			t.push(`你把药片递给${him}，而${he}继续 inconsolably 哭泣，一边道歉，直到药物夺走了${his}对任何事情的关心，只剩下被操的欲望。当你完成并抽出${PC.dick === 0 ? `yourself from between ${his} legs` : `your cock from ${his} well-used hole`}, 虽然如此，你似乎能察觉到${his}眼中深藏的悲伤，那是它无法触及的。`);
			if (canDoVaginal(eventSlave)) {
				t.push(VCheck.Vaginal(eventSlave, 1));
			} else {
				t.push(VCheck.Anal(eventSlave, 1));
			}

			eventSlave.devotion += 4;
			return t;
		}

		function virginityCheck() {
			if (canDoVaginal(eventSlave) && eventSlave.vagina === 0) {
				return `此选项将夺走${his}的童贞`;
			} else if (!canDoVaginal(eventSlave) && eventSlave.anus === 0) {
				return `此选项将剥夺 ${his} 的肛门处女膜`;
			}
		}
	}
};
