App.Events.REFIDominant = class REFIDominant extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [];
	}

	actorPrerequisites() {
		return [
			[ // event slave /domInterestTargetID
				s => App.Events.qualifiesForREFIeventSlave(s)
			],
			[ // and subslave /subID
				s => App.Events.qualifiesForREFIsubSlave(s, "dom"),
				canMove,
			]
		];
	}

	execute(node) {
		const [eventSlave, subSlave] = this.actors.map(a => getSlave(a));
		const {He, he, his, him, himself} = getPronouns(eventSlave);
		const {He2, he2, his2, him2} = getPronouns(subSlave).appendSuffix("2");
		const {hisU, himU, girlU} = getNonlocalPronouns(V.seeDicks).appendSuffix('U');

		App.Events.drawEventArt(node, [eventSlave, subSlave], "no clothing");

		let t = [];
		if (subSlave.vagina > 0 || subSlave.anus > 0) {
			t.push(`${subSlave.slaveName} 正骑着另一名奴隶，`);
			if (hasAnyArms(subSlave)) {
				t.push(`${his2} 的手${hasBothArms(subSlave) ? "s" : ""} 将 ${himU} 按住。`);
			} else {
				t.push(`挪动${his2}的重心，把${himU}牢牢压住。`);
			}
			if (subSlave.vagina > 0 && canDoVaginal(subSlave)) {
				actX(subSlave, "vaginal");
			} else {
				actX(subSlave, "anal");
			}
		} else {
			t.push(`${subSlave.slaveName} 正跨坐在另一名奴隶身上，${his2}`);
			if (subSlave.dick > 0) {
				t.push(`把 ${hisU} 的嘴叼住。`);
				actX(subSlave, "penetrative");
			} else {
				if (subSlave.vagina > 0) {
					t.push(`pussy`);
					actX(subSlave, "vaginal");
				} else {
					t.push(`ass`);
					actX(subSlave, "anal");
				}
				t.push(`贴在${hisU}的脸上。`);
			}
		}
		t.push(`奴隶${girlU}一直不听话，${hisU}的惩罚是让`);
		t.push(contextualIntro(V.PC, subSlave, true));
		t.push(`dominate ${himU}. The truth is this is also ${his2} reward; ${he2} is such a dominant that ${he2}'容易对你的其他奴隶大发雷霆，如果 ${he2} isn't given a proper outlet. Sure enough, ${his2} 呻吟声开始音调升高、频率加快，达到高潮，当 ${he2} comes to an orgasm. Once you feel the poor ${girlU} beneath ${him2} has had enough, you give ${subSlave.slaveName} the order to dismount. ${He2}`);
		if (canMove(subSlave)) {
			t.push(`leaves`);
		} else {
			t.push(`is taken from`);
		}
		t.push(`你的办公室，${his2}脸上带着微笑，经过`);
		t.push(App.UI.DOM.combineNodes(contextualIntro(subSlave, eventSlave, true), ", who is"));
		if (isAmputee(eventSlave)) {
			t.push(`无肢地倚靠在附近。${He}已经`);
		} else if (!hasAnyLegs(eventSlave)) {
			t.push(`无助地倚靠在附近。${He}已经`);
		} else if (!canWalk(eventSlave)) {
			t.push(`跪在门口，带着`);
		} else if (canStand(eventSlave)) {
			t.push(`站在门口，带着`);
		} else {
			t.push(`坐在门口，带着`);
		}
		t.push(`${his}脸上露出不安的神情。`);
		App.Events.addParagraph(node, t);
		t = [];

		t.push(`${eventSlave.slaveName} 在解释 ${himself} 前犹豫了一下，而 ${SlaveTitle(eventSlave)} 显然被激起了兴趣：`);
		if ((eventSlave.dick > 0) && (eventSlave.chastityPenis === 1)) {
			t.push(`${he}正有一串串前列腺液从${his}的贞操笼里漏出。`);
		} else if ((eventSlave.dick > 0) && (eventSlave.hormoneBalance >= 100)) {
			t.push(`尽管${his}充满激素的身体再也无法让${his}的阴茎硬起来，但${he}的${his}器官上仍挂着一串前液。`);
		} else if (eventSlave.dick > 0 && eventSlave.balls > 0 && eventSlave.ballType === "sterile") {
			t.push(`尽管${his}无用的睾丸已经使不出力气让${his}的阴茎再硬起来，${he}却有一串前列腺液从${his}疲软的阴茎上滴落。`);
		} else if ((eventSlave.dick > 0) && (eventSlave.balls === 0)) {
			t.push(`尽管${his}被阉割的身体再也无法让${his}的阴茎硬起来，但${he}的${his}疲软器官上仍挂着一串前液。`);
		} else if (canAchieveErection(eventSlave)) {
			if (eventSlave.dick > 4) {
				t.push(`${his} 巨大的阴茎挺立着，像一根桅杆。`);
			} else if (eventSlave.dick > 2) {
				t.push(`${he}正表现出令人印象深刻的勃起。`);
			} else if (eventSlave.dick > 0) {
				t.push(`${his} 小小的阴茎坚硬如石。`);
			}
		} else if (eventSlave.dick > 7) {
			t.push(`${he}有一串前列腺液从${his}勃起的阴茎上流下。`);
		} else if (eventSlave.dick > 0) {
			t.push(`${he}有一串前列腺液从${his}疲软的阴茎上流下。`);
		} else if (eventSlave.clit > 0) {
			t.push(`${his} 大阴蒂明显充血。`);
		} else if (eventSlave.vagina > -1) {
			if (eventSlave.nipples !== "fuckable") {
				t.push(`${his} 乳头变硬且`);
			}
			t.push(`${his}的阴唇上泛着光泽。`);
		} else if (eventSlave.balls > 0) {
			if (eventSlave.nipples !== "fuckable") {
				t.push(`${his} 乳头变硬且`);
			}
			t.push(`从${his}毫无特征的裆部流出一股明显的预精液。`);
		} else {
			if (eventSlave.nipples !== "fuckable") {
				t.push(`${his} 乳头变硬且`);
			}
			t.push(`${him}周围弥漫着明显的情欲气息。`);
		}
		t.push(`看来 ${he}`);
		if (canMove(subSlave)) {
			t.push(`passed`);
		} else {
			t.push(`was carried`);
		}
		t.push(`在${subSlave.slaveName}支配另一名奴隶${girlU}的过程中，发现${canSee(eventSlave) ? "sight" : "sounds"}相当有吸引力。应该既可以鼓励这种对支配的迷恋，也可以暂时引导${him}远离它。`);

		App.Events.addParagraph(node, t);
		App.Events.addResponses(node, [
			new App.Events.Result(`让${him}也变成支配者`, turn),
			new App.Events.Result(`暂时引导${him}远离完全支配`, steer),
		]);

		/** @returns {string[]} */
		function turn() {
			t = [];

			if (canWalk(eventSlave) && canSee(eventSlave)) {
				t.push(`你命令一个路过的奴隶进来跪在你身旁，然后朝${eventSlave.slaveName}打了个响指，威严地指着${himU}。你告诉${him}，一个合格的支配者会做${he}想做的事——当然，要经过你的允许——并命令${him}开始对另一个奴隶下手。`);
			} else if (isAmputee(eventSlave)) {
				t.push(`你把${eventSlave.slaveName}无助的身体放到书桌旁的地板上，然后命令一个路过的奴隶进来服侍${him}。你告诉${him}，一个合格的支配者想做什么就做什么——当然，得经过你的允许——并命令${him}去吩咐另一个奴隶该怎么做。`);
			} else {
				t.push(`你命令一名路过的奴隶进来跪在你旁边，然后把 ${eventSlave.slaveName} 引向那个等候的奴隶。你告诉 ${him}，一个合格的支配者会做 ${he} 想要的事——当然，得经你允许——并命令 ${him} 开始对另一个奴隶动手。`);
			}
			t.push(`然后，你看着${he}开始把另一个奴隶当作${his}的玩物。在这一周余下的时间里，${eventSlave.slaveName}几乎所有的${his}性经历都用来支配其他奴隶。与${him}发生性关系的其他奴隶只是供${his}使用的，而不是让${him}去爱的。<span class="devotion inc">${He}变得更加顺从了，</span><span class="fetish gain">${his}的性欲如今集中在支配上。</span>`);
			eventSlave.devotion += 4;
			actX(eventSlave, "penetrative", 10);
			eventSlave.fetish = "dom";
			eventSlave.fetishKnown = 1;
			eventSlave.fetishStrength = 65;
			return t;
		}

		/** @returns {string[]} */
		function steer() {
			t = [];

			t.push(`好的奴隶会根据主人的意愿而兴奋，而不是他们自己的愚蠢倾向。你在 ${he}能表达 ${his}对支配的兴趣之前叫来 ${eventSlave.slaveName}，和`);
			if (canDoVaginal(eventSlave) && eventSlave.vagina > 0) {
				t.push(`make ${him} take`);
				if (V.PC.dick === 0) {
					t.push(`你戴上的假阳具，硬邦邦的。`);
				} else {
					t.push(`your dick, hard.`);
				}
				t.push(VCheck.Vaginal(eventSlave, 1));
			} else if (canDoAnal(eventSlave) && eventSlave.anus > 0) {
				t.push(`make ${him} take`);
				if (V.PC.dick === 0) {
					t.push(`你戴上的假阳具，硬邦邦的。`);
				} else {
					t.push(`your dick, hard.`);
				}
				t.push(VCheck.Anal(eventSlave, 1));
			} else {
				if (V.PC.dick !== 0) {
					t.push(`将你的鸡巴猛顶入 ${canPenetrateThroat(V.PC) ? `down ${his} throat` : `into ${his} mouth`}`);
					if (V.PC.vagina !== -1) {
						t.push(`并让${he}吞下你的精液后让${him}舔你`);
						seX(eventSlave, "oral", V.PC, "vaginal");
					}
					t.push(t.pop() + '.');
				} else {
					t.push(`揉搓你的阴蒂抵在${his}的脸上，让${him}舔你。`);
				}
				seX(eventSlave, "oral", V.PC, "penetrative");
			}
			t.push(`你确保${he}始终保持顺从的角色。你会盯着${him}，有了这次纠正，<span class="devotion inc">${he}会变得更加顺从。</span>`);
			eventSlave.devotion += 4;
			return t;
		}
	}
};
