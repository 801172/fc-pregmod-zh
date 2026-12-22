App.Events.refsBodyPurismEncounter = class refsBodyPurismEncounter extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.arcologies[0].FSBodyPurist > random(25, 100) || (V.debugMode > 0 && V.debugModeEventSelection > 0),
		];
	}

	execute(node) {
		const cost = 1000;
		const slave = GenerateNewSlave("XX", {
			minAge: 36, maxAge: 42, ageOverridesPedoMode: 1, disableDisability: 1, race: "nonslave"
		});
		slave.devotion = 20;
		slave.trust = 20;
		setHealth(slave, -30, Math.max(normalRandInt(5, 3), 0), normalRandInt(10, 3));
		slave.boobs = random(7, 11) * 30;
		slave.hips = 0;
		slave.butt = 0;
		slave.weight = 0;
		slave.waist = random(-10, 10);
		slave.muscles = Math.min(slave.muscles, 30);
		slave.clothes = "conservative clothing";

		const {
			He,
			he, his, him, himself, woman
		} = getPronouns(slave);

		App.Events.drawEventArt(node, slave);

		App.Events.addParagraph(node, [`由于${V.arcologies[0].name}采纳了身体纯净主义，许多恢复性水疗中心、植入物移除诊所和其他净化业务开始在巨构城市各处的步道和购物区涌现。这些地方不仅提供各种身体净化服务，还常常伴随着令人作呕的体液排放和令人羞辱的检查程序。${V.arcologies[0].name}的市民已经接受了以神圣态度对待自己身体的想法——不过并非所有人都会仅仅因为这种潮流正流行就迅速跟风，有些人甚至在被强行拖入这些诊所时，还在挣扎着试图保护自己尚未被彻底清洗的皮肤和身体。`]);

		App.Events.addParagraph(node, [`在一次特别的外出中，你遇到一位市民站在一家著名健康水疗中心外，神情若有所思地盯着一张海报，海报上宣传着机构提供的各种净化程序。这位市民的表情略带惆怅，神情严肃，与上方${him}那明亮的广告内容显得格格不入，广告上展示着纯粹无瑕的身体、昂贵的健康治疗和各种天然美容程序。这位市民的衣着破旧单薄，露出${his}胸部和背部的多处植入物疤痕，这些疤痕很可能是由于一次昂贵的尝试，试图通过移除${his}之前的植入物，让${himself}变得时尚。如此明显的疤痕，使得${he}很可能不是这座摩天大楼中较为富裕的居民之一，因为${he}已经付出了代价，让${his}的身体恢复到自然、未植入的状态。`]);

		const choices = [];
		choices.push(new App.Events.Result(`继续走`, ignore));
		if (V.cash >= cost) {
			choices.push(new App.Events.Result(`为 ${him} 支付一天的治疗费用`, pay, `治疗将花费${cashFormat(cost)}。`));
		} else {
			choices.push(new App.Events.Result(null, null, `你缺乏晋升${him}所需的资金。`));
		}
		if (S.Attendant) {
			choices.push(new App.Events.Result(`让你的侍从在水疗中心为${him}提供一天的呵护`, pamper));
		}
		App.Events.addResponses(node, choices);

		function ignore() {
			return `这位公民无法实现${his}梦想，这很不幸，但自由城邦就是如此。有赢家，也有输家。`;
		}

		function pay() {
			repX(5000, "event");
			cashX(-cost, "event");
			return `你花了一会儿才让${woman}相信你不是在拿${him}开某种残忍的玩笑，但一旦你做到，${he}几乎欣喜地尖叫起来，因为你带着${him}穿过水疗中心的门，并宣布你打算支付一整天的清洁、呵护和奢华享受。当你下次看到${him}时，那是在你顶层公寓的壁挂电视上，${him}正对你赞不绝口。这位重焕青春的年轻${woman}显然已经<span class="reputation inc">在${V.arcologies[0].name}传开了你的慷慨。</span>`;
		}

		function pamper() {
			const frag = new DocumentFragment();
			repX(1500, "event");

			App.Events.addParagraph(frag, [`你向这位市民表明了身份，在惯常的震惊与难以置信消退之后，你费了一番口舌才让${him}相信，你邀请${him}到你的水疗中心接受净化体验，既不是残忍的玩笑，也不是变相奴役${him}的卑劣手段。${He}跟着你回到顶层公寓，你告知侍从，这位市民将被安排在水疗中心隔离一天，接受呵护、净化与焕活。当这位市民穿过通往水疗中心的大门时，${he}转过身，向你飞吻致谢。`]);

			App.Events.addParagraph(frag, [`当天晚些时候你顺路去水疗中心时，看到那名公民正惬意地泡在热水浴中，各种色彩鲜艳的保健品涂抹在${his}裸露皮肤的每一处可见表面。从你站的位置可以清楚看出，${his}双眼因极大的满足而闭着，而${his}身体则放松无忧地漂浮在冒泡的水中。当这名公民在漫长的一天水疗净化结束后终于离开时，${he}对你千恩万谢，并承诺会告诉${he}能告诉的所有人你的<span class="reputation inc">慷慨。</span>`]);
			return frag;
		}
	}
};
