App.Events.REFISubmissive = class REFISubmissive extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [];
	}

	actorPrerequisites() {
		return [
			[ // event slave
				s => App.Events.qualifiesForREFIeventSlave(s)
			],
			[ // and subslave /subID
				s => App.Events.qualifiesForREFIsubSlave(s, "submissive"),
				s => (canDoAnal(s) && s.anus > 0) || (canDoVaginal && s.vagina > 0),
				s => s.belly < 30000,
			]
		];
	}

	execute(node) {
		const [eventSlave, subSlave] = this.actors.map(a => getSlave(a));
		const {He, he, his, him, himself} = getPronouns(eventSlave);
		const {He2, he2, his2, him2} = getPronouns(subSlave).appendSuffix("2");

		App.Events.drawEventArt(node, [eventSlave, subSlave], "no clothing");

		if (canDoVaginal(subSlave) && (subSlave.vagina > 0)) {
			seX(subSlave, "vaginal", V.PC, "penetrative");
			if (canPenetrate(V.PC)) {
				tryKnockMeUp(subSlave, 5, 0, V.PC);
			}
		} else {
			seX(subSlave, "anal", V.PC, "penetrative");
			if (canPenetrate(V.PC)){
				tryKnockMeUp(subSlave, 5, 1, V.PC);
			}
		}

		let t = [];
		t.push(`你有`, contextualIntro(V.PC, subSlave, true), `躺在你桌子边缘，带着${his2}`);
		if (subSlave.belly >= 1500) {
			t.push(`bloated`);
		}
		t.push(`身体无助地在你身下，你的 `);
		if (V.PC.dick !== 0) {
			t.push(`dick`);
		} else {
			t.push(`strap-on`);
		}
		t.push(`你进入${him2}体内，双手环住${his2}的脖子。这只是呼吸控制游戏，而你足够熟练，${he2}不会有危险。${He2}在性方面如此顺从，以至于如果不加管束，${he2}有时会故意犯错。这种情况发生在${he2}感到有冲动通过不端行为来获得惩罚时，所以你亲自确保，当${he2}需要时，${he2}能够放纵${his2}的顺从。${He2}不会和你达到高潮，${his2}对你快感的完全服侍满足了比这更深层的需求。${He2}`);
		if (canMove(subSlave)) {
			t.push(`leaves`);
		} else {
			t.push(`is taken from`);
		}
		t.push(`你的办公室，${his2}脸上带着平静的神情，经过`);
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
		if (eventSlave.dick > 0 && eventSlave.chastityPenis === 1) {
			t.push(`${he}正有一串串前列腺液从${his}的贞操笼里漏出。`);
		} else if (eventSlave.dick > 0 && eventSlave.hormoneBalance >= 100) {
			t.push(`尽管${his}充满激素的身体再也无法让${his}的阴茎硬起来，但${he}的${his}器官上仍挂着一串前液。`);
		} else if (eventSlave.dick > 0 && eventSlave.balls > 0 && eventSlave.ballType === "sterile") {
			t.push(`尽管${his}无用的睾丸已经使不出力气让${his}的阴茎再硬起来，${he}却有一串前列腺液从${his}疲软的阴茎上滴落。`);
		} else if (eventSlave.dick > 0 && eventSlave.balls === 0) {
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
		t.push(`在你支配${subSlave.slaveName}的时候。`);
		if (hasAnyArms(eventSlave)) {
			t.push(`仿佛有自己的意志一般，${his}的手伸向${his}的喉咙。`);
		}
		t.push(`应该可以鼓励这种对顺从的迷恋，或者暂时引导${him}远离它。`);

		App.Events.addParagraph(node, t);
		App.Events.addResponses(node, [
			new App.Events.Result(`让${him}也变成顺从者`, turn),
			new App.Events.Result(`暂时引导${him}远离完全顺从`, steer),
		]);

		function turn() {
			t = [];

			if (canWalk(eventSlave) && canSee(eventSlave)) {
				t.push(`你朝 ${eventSlave.slaveName} 打了个响指，威严地指向书桌旁的地板。你告诉 ${him}，一个合格的顺从者总是会做 ${his} 这位支配者想要的事，然后让 ${him} 乖乖地跪在你身旁一段时间。`);
			} else if (isAmputee(eventSlave)) {
				t.push(`你把${eventSlave.slaveName}无助的身体放在你桌子旁的地板上。你告诉${him}，一个合格的顺从者总是会做${his}支配者想要的事，并让${him}顺从地躺在一旁一段时间。`);
			} else {
				t.push(`你把${eventSlave.slaveName}引到书桌旁的地板上，并把${him}推到`);
				if (hasBothLegs(eventSlave)) {
					t.push(`${his} knees.`);
				} else {
					t.push(`the floor.`);
				}
				t.push(`你告诉 ${him}，一个合格的 sub 永远会做 ${his} dom 想要的事，并让 ${him} 顺从地在你身旁等候了一段时间。`);
			}
			t.push(`然后，你毫无铺垫地再次站起身，并`);
			if (V.PC.dick === 0) {
				t.push(`ride ${his} face,`);
			} else if (canPenetrateThroat(V.PC)) {
				t.push(`throatfuck ${him},`);
			} else {
				t.push(`facefuck ${him},`);
			}
			t.push(`刻意确保${he}干呕并挣扎。在接下来的一周里，${eventSlave.slaveName}几乎所有的${his}性体验都处于顺从状态。即使是与${him}发生性关系的其他奴隶，也必须使用${him}，而不是与${him}做爱。<span class="devotion inc">${He}变得更加顺从，</span>而<span class="fetish gain">${his}的性欲现在以服从为核心。</span>`);
			eventSlave.devotion += 4;
			seX(eventSlave, "oral", V.PC, "penetrative", 2);
			actX(eventSlave, "oral", 10);
			eventSlave.fetish = "submissive";
			eventSlave.fetishKnown = 1;
			eventSlave.fetishStrength = 65;
			return t;
		}

		function steer() {
			t = [];

			t.push(`好的奴隶会根据主人的意愿而兴奋，而不是他们自己的愚蠢倾向。你在${he}有机会表达出${his}对服从的兴趣之前，叫来${eventSlave.slaveName}，并让${him}`);
			if (canDoVaginal(eventSlave) && eventSlave.vagina > 0) {
				t.push(`ride`);
				if (V.PC.dick === 0) {
					t.push(`你穿戴的假阳具。`);
				} else {
					t.push(`your dick.`);
				}
				t.push(VCheck.Vaginal(eventSlave, 1));
			} else if (canDoAnal(eventSlave) && eventSlave.anus > 0) {
				t.push(`ride`);
				if (V.PC.dick === 0) {
					t.push(`你穿戴的假阳具。`);
				} else {
					t.push(`your dick.`);
				}
				t.push(VCheck.Anal(eventSlave, 1));
			} else {
				if (V.PC.dick !== 0) {
					t.push(`suck you off`);
					if (V.PC.vagina !== -1) {
						t.push(`and eat you out`);
					}
				} else {
					t.push(`eat you out`);
				}
				t.push(`at ${his} own pace.`);
				seX(eventSlave, "oral", V.PC, "penetrative");
			}
			t.push(`你确保${he}始终扮演主动角色。你会留意${him}，经过这次纠正，<span class="devotion inc">${he}会变得更加顺从。</span>`);
			eventSlave.devotion += 4;
			return t;
		}
	}
};
