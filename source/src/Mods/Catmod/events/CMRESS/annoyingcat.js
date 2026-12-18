// cSpell:ignore squirtgasm

App.Events.CMRESSAnnoyingCat = class CMRESSAnnoyingCat extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [];
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				canMove,
				s => s.race === "catgirl",
				s => s.trust > 35,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, his, him, girl
		} = getPronouns(eventSlave);
		const {title} = getEnunciation(eventSlave);
		const PC = V.PC;

		App.Events.drawEventArt(node, eventSlave);

		let t = [];
		t.push(`尽管你的猫娘奴隶美丽、聪慧，在你顶层公寓里走动时带着近乎超自然的优雅，但她们的猫科魅力与美貌是以若干不太讨喜的猫科特性为代价的——这些特性深深编码在她们拼接的DNA中。这些恼人的基因遗留物之一，便是她们格外强烈的黏人需求；再加上她们爱玩闹的天性，她们便不幸地倾向于通过一些小小的烦扰来博取你的注意。当然，前提是她们没有对你怕得要命。`);
		App.Events.addParagraph(node, t);

		t = [];
		t.push(`有时这表现为性感的挑逗，他们会故意露出臀部或胸部，以吸引你的目光，博取关注。有时，比如当${eventSlave.slaveName}在你经过时大声发出猫叫，只是因为它们爱捣蛋。通常，这种小事根本不会引起你的注意，但${he}一整天都在你脚边烦人地发出呼噜声，用${his}的尾巴不停地轻扫你的臀部，并在你靠近时发出“喵呜”的声音。${He}似乎并没有特别想要什么，而这些微小的猫科动物的烦扰终于让你感到恼火。`);
		App.Events.addParagraph(node, t);

		App.Events.addResponses(node, [
			canDoAnal(eventSlave)
				? new App.Events.Result(`粗暴地 fuck ${his} 的屁股以让 ${him} 安静`, annoyedFuck, analVirginWarning())
				: new App.Events.Result(),
			new App.Events.Result(`告诉${him}别再这么烦人`, stopIt),
			new App.Events.Result(`Ignore ${him}`, ignore),
		]);

		function analVirginWarning() {
			if (eventSlave.anus === 0) {
				return `此选项将剥夺 ${his} 的肛门处女膜`;
			}
		}

		function annoyedFuck() {
			t = [];
			t.push(`当${eventSlave.slaveName}朝你喵喵叫时，你命令这只烦人的猫${girl}转过身去，褪下${his}的下装，抬起${his}的尾巴，掰开${his}的臀瓣。仿佛要让命令的意图更加明显，你${PC.dick !== 0 ? "把你的鸡巴从裤子里掏出来" : "拿起一根假阳具，顺着你的腿往上滑"}，而这只毛球惊讶地看了你一会儿。猫${girl}一声不吭地照做，只是转过身，把${his}的下装拉到${his}的臀肉下面，掀起${his}的尾巴给你看${his}`);
			if (eventSlave.butt > 12) {
				t.push("巨大、占据视野的毛茸茸屁股。");
			} else if (eventSlave.butt > 5) {
				t.push("巨大、圆润、毛茸茸的臀瓣。");
			} else if (eventSlave.butt > 2) {
				t.push("fat cat ass.");
			} else {
				t.push("slender kitten rear.");
			}
			App.Events.addParagraph(node, t);
			t = [];
			t.push(`${He} 扭过 ${his} 的头看向你，像是要说什么，但你没给 ${him} 机会，一把抓住 ${him} 的胯部，甚至懒得吐口唾沫来充当哪怕一丁点润滑，便将 ${PC.dick !== 0 ? "your cock" : "the strapon"} 猛地撞进猫${girl}圆润毛茸茸的屁股里，强行顶开 ${his} 括约肌的阻力。你无情地猛干 ${eventSlave.slaveName} 的 ${eventSlave.skin} 屁股，在胯部周围将 ${him} 固定住，同时`);
			if (PC.dick === 1) {
				if (eventSlave.dick > 0) {
					t.push(`你肥硕的蛋蛋把${his}那一对撞得服服帖帖，每一次极其基佬的抽送都磕得那低垂的目标和${his}的屁眼青一块紫一块。${he}不到一分钟就剧烈地喷了出来，这大概还得归功于你把自己的蛋蛋狠狠撞在${his}毛茸茸的卵蛋上，同时把${his}的后穴掏空。`);
				}
			} else {
				t.push(`${He} 尖叫着、喵呜着，在你把 ${his} 的屁股干到服服帖帖时扭动着身体，直到 ${he} 猛地一挺，朝地板爆发出一阵扭动着的喷射高潮。`);
			}
			t.push(`不久之后，你${PC.dick !== 0 ? `将整根没入 betacat 毛茸茸的屁股里，向上射出六七股浓稠滚烫的精液 ${his} colon` : "achieve a powerful, mind-fogging orgasm yourself"}, 抽身退出，放开那只烦人的猫的胯部。 ${eventSlave.slaveName} gasps like ${he}'喘不过气来，液体从……滴落 ${his} brutalized asshole, and <span class="devotion inc">短促而欢快地叫了一声，为惹人烦而道歉。</span>`);
			App.Events.addParagraph(node, t);
			t = [];

			eventSlave.devotion += 2;
			seX(eventSlave, "anal", V.PC, "penetrative");
			return t;
		}

		function stopIt() {
			let t = [];
			t.push(`你一把 ${eventSlave.slaveName} by the hand and tell ${him} 别再那么他妈的烦人了。 ${He} cocks ${his} 歪头看着你，显然是真的困惑，然后重重地呼出一口气。`);
			if (canTalk(eventSlave)) {
				t.push(Spoken(eventSlave, `"Uh, sorry, ${title}, 我没想惹你烦或者别的什么。.." ${He} mewls,`));
			} else {
				t.push(`${He} 又发出一声古怪的、带着歉意似的叫声,`);
			}
			t.push(`then scurries off when you let ${him} go with ${his} <span class="trust dec">ears flat against ${his} 头部。</span>`);
			eventSlave.trust -= 3;
			return t;
		}

		function ignore() {
			let t = [];
			t.push(`You completely ignore ${eventSlave.slaveName} as ${he} mrowls at you and go about your day. You're far too busy to deal with some needy cat nonsense. ${eventSlave.slaveName} 一整天里，它先是大了一点声，接着越来越响，无缘无故地微妙地索取你的注意，直到 ${he} finally gets that you're outright ignoring ${him} and trots off somewhere to <span class="devotion dec">sulk</span> angrily at you not playing into ${his} 幼稚的——或者至少是野兽般的——胡闹举动。`);
			eventSlave.devotion -= 3;
			return t;
		}
	}
};
