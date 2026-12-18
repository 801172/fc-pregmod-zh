App.Events.PELonelyBodyguard = class PELonelyBodyguard extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => !!S.Bodyguard,
			() => S.Bodyguard.rules.relationship === "permissive",
			() => S.Bodyguard.relationship === 0,
			() => S.Bodyguard.fetish !== Fetish.MINDBROKEN,
		];
	}

	actorPrerequisites() {
		return [[
			s => s.ID !== V.BodyguardID,
			s => s.relationship === 0,
			s => s.devotion >= -20,
			s => V.seeIncest === 1 || !areRelated(s, S.Bodyguard)
		]];
	}

	execute(node) {
		let r = [];

		const BG = S.Bodyguard;
		const {
			He, His, Hers,
			he, his, him, himself, girl, wife, wives
		} = getPronouns(BG);
		const {say: say, title: Master} = getEnunciation(BG);

		const crush = getSlave(this.actors[0]);
		const {
			He2, His2,
			he2, him2, his2, wife2
		} = getPronouns(crush).appendSuffix("2");

		App.Events.drawEventArt(node, [BG, crush]);

		App.Events.addParagraph(node, [
			`你对……表现出异常浓厚的兴趣`,
			App.UI.DOM.combineNodes(App.UI.DOM.slaveDescriptionDialog(BG), `'s`),
			`健康和心理状况，因为你的健康和心理状况可能依赖于${his}的战斗力。${He}相当称职地履行${his}职责，尽管这些职责很艰难。${Hers}是一种长时间且时刻保持警惕的生活，${he}几乎没有时间${himself}。日常的磨损尚未真正影响${him}，但可能会。`
		]);

		r.push(`一时兴起，你问${him}${he}是否感到孤独。${he}措手不及，`);
		if (!canTalk(BG)) {
			r.push(`用犹豫的手势表示${he}没事，而且${his} ${getWrittenTitle(BG)}的陪伴对${him}来说已经足够。`);
		} else {
			r.push(`${say} 犹豫地说：“我没事，${Master}。我喜欢待在你身边；这对我来说就够了。”`);
		}
		r.push(`下一次，这轻微的迟疑便有了缘由`,
			App.UI.DOM.slaveDescriptionDialog(crush),
			`来到你的办公室。${BG.slaveName}当然会注意每个来见你的人，但你捕捉到${his}的目光在${he2}离开时带着欣赏上下打量着${crush.slaveName}的身体。`);

		App.Events.addParagraph(node, r);

		const choices = [];
		choices.push(new App.Events.Result(`不要提及此事`, no));
		choices.push(new App.Events.Result(`Set them up`, setUp));
		choices.push(new App.Events.Result(`Marry them`, marry));
		App.Events.addResponses(node, choices);

		/** @returns {string} */
		function no() {
			return `你心想，${BG.slaveName}是个大${girl}，能照顾${himself}。你没有采取特别行动来偏袒${his}对${crush.slaveName}的兴趣。`;
		}

		/** @returns {DocumentFragment} */
		function setUp() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你决定玩一场不动声色的牵线游戏来给自己找点乐子。你仔细调整${crush.slaveName}的日程和职责，让${he2}和${BG.slaveName}尽可能多地待在一起。与此同时，你逐步减少${crush.slaveName}获得性发泄的途径。让局面酝酿几天后，你认定时机已到，便不再多做解释，直接安排${crush.slaveName}在${BG.slaveName}的军械库里度过一天。上午才过没多久，他们就在${BG.slaveName}的健身垫上亲热起来；到了下午，${crush.slaveName}已经钻到${BG.slaveName}的工作台下面，用嘴服侍${his2}新<span class="lightgreen">炮友</span>，而${he}则在保养${his}冲锋手枪。`);
			crush.relationship = 3;
			crush.relationshipTarget = BG.ID;
			BG.relationship = 3;
			BG.relationshipTarget = crush.ID;
			V.oralTotal += 1;
			App.Events.addParagraph(frag, r);
			return frag;
		}

		/** @returns {DocumentFragment} */
		function marry() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你命令${crush.slaveName}进来，生硬地告知${him2}，${he2}将与${BG.slaveName}结婚。${crush.slaveName}惊讶得几乎反应不过来，连${BG.slaveName}也一脸震惊，但${his}眼中闪过一丝狂喜的光芒。你给他们几分钟换上你提供的特殊服装：那是仿照旧世界婚纱设计的蕾丝内衣，却什么也遮不住。`);
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`${BG.slaveName} is`);
			if (BG.vagina === 0) {
				r.push(`一名处女，所以${he}穿着白色`);
			} else if (BG.vagina < 0 && BG.dick > 0) {
				r.push(`一个娘娘腔奴隶，所以${he}穿着浅蓝色衣服`);
			} else if (BG.vagina < 0 && BG.dick < 1) {
				r.push(`一个空值，所以它穿着黑色`);
			} else {
				r.push(`是一名经验丰富的性奴隶，所以${he}染着浅粉色`);
			}
			r.push(`贴着 ${his} ${BG.skin} 的肌肤。`);
			if (canPenetrate(BG)) {
				r.push(`看到${crush.slaveName}的景象，让${him}僵直地站立着，而${he}则在${his}的鸡冠上系了一条小丝带。`);
			} else if (canAchieveErection(BG)) {
				r.push(`${He}在${his}被笼子锁住的女屌上戴了一个小蝴蝶结。`);
			} else if (BG.dick > 0) {
				r.push(`${He}阳痿，但${he}在${his}无用的龟头上系了个小蝴蝶结。`);
			} else if (BG.clit > 0) {
				r.push(`${His} 的阴蒂十分明显且肿胀，而 ${he} 的阴蒂上系着一个小小的蝴蝶结。`);
			} else if (BG.vagina >= 0) {
				r.push(`${He} 穿着一个端庄的小蝴蝶结，正好位于 ${his} 阴部上方。`);
			}
			if (BG.anus > 1) {
				r.push(`${His} 的蕾丝内裤设计得能将 ${his} 的臀部稍微分开，并展示 ${his} 的大肛门。`);
			} else if (BG.anus === 0) {
				r.push(`${His} 的蕾丝内裤这次遮住了 ${his} 的处女肛门。`);
			}
			if (BG.boobs > 1000) {
				r.push(`${His}的胸罩没有试图遮盖或支撑${his}巨大的乳房，只是让它们从蕾丝的孔中突出，骄傲地挺立出来。`);
			} else if (BG.boobs > 500) {
				r.push(`${His}的乳房支撑并展示着${his}的大胸部，让${his}的硬挺乳头裸露在外。`);
			} else {
				r.push(`${His} 的胸罩支撑并展示 ${his} 的乳房，给予 ${him} 比 ${he} 通常展示的更多的露乳。`);
			}
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`${crush.slaveName} is`);
			if (crush.vagina === 0) {
				r.push(`一名处女，所以${he2}穿着白色`);
			} else if (crush.vagina < 0 && crush.dick > 0) {
				r.push(`一个娘娘腔奴隶，所以${he2}穿着浅蓝色衣服`);
			} else if (crush.vagina < 0 && crush.dick < 1) {
				r.push(`一个空值，所以它穿着黑色`);
			} else {
				r.push(`是一名经验丰富的性奴隶，所以${he2}染着浅粉色`);
			}
			r.push(`贴着 ${his2} ${crush.skin} 的肌肤。`);
			if (canPenetrate(crush)) {
				r.push(`看到${BG.slaveName}的景象，让${him2}僵直地站立着，而${he2}则在${his2}的鸡冠上系了一条小丝带。`);
			} else if (canAchieveErection(crush)) {
				r.push(`${He2} 在 ${his2} 被笼子锁住的阳具上系了个小蝴蝶结。`);
			} else if (crush.dick > 0) {
				r.push(`${He2}阳痿，但${he2}在${his2}无用的龟头上系了个小蝴蝶结。`);
			} else if (crush.clit > 0) {
				r.push(`${His2} 的阴蒂非常肿胀，而 ${he2} 的阴蒂上系着一个小小的蝴蝶结。`);
			} else if (crush.vagina >= 0) {
				r.push(`${He2} 穿着一个端庄的小蝴蝶结，正好在 ${his2} 阴道上方。`);
			}
			if (crush.anus > 1) {
				r.push(`${His2}的蕾丝内裤设计得能稍微分开${his2}的臀部，并展示${his2}的大肛门。`);
			} else if (crush.anus === 0) {
				r.push(`${His2}的蕾丝内裤覆盖了${his2}的处女肛门，这一次。`);
			}
			if (crush.boobs > 1000) {
				r.push(`${His2}的胸罩没有试图遮盖或支撑${his2}巨大的乳房，只是让它们从蕾丝的孔中突出，骄傲地挺立出来。`);
			} else if (crush.boobs > 500) {
				r.push(`${His2}的胸罩支撑并展示着${his2}的大乳房，露出${his2}僵硬的乳头。`);
			} else {
				r.push(`${His2} 的胸罩支撑并展示 ${his2} 的乳房，给予 ${him2} 比 ${he2} 通常展示的更多的露乳。`);
			}
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`仪式很简单。两人伏地叩拜，恳求你的恩准——不过到了这一步，${crush.slaveName}已经完全是在凭本能行事了。你宣布准许，并递给他们每人一枚简朴的金戒指，戴在小指上，以示他们这段结合的低贱。接着，他们各自给对方戴上戒指，${BG.slaveName}吻了吻${his} 这位呆立的新娘。你宣布他们成为<span class="lightgreen">奴隶`);
			if (wife === wife2) {
				r.push(`${wives},</span>`);
			} else {
				r.push(`spouses,</span>`);
			}
			r.push(`然后送他们去军械库度蜜月。${BG.slaveName}如此热情，以至于在接下来的几天里，${his}那份显而易见的投入<span class="hotpink">赢得了${crush.slaveName}对这项安排的支持。</span>`);
			crush.devotion = Math.max(20, crush.devotion + 10); /* to accepting or better */
			crush.relationship = 5;
			crush.relationshipTarget = BG.ID;
			BG.relationship = 5;
			BG.relationshipTarget = crush.ID;
			V.oralTotal += 2;

			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
