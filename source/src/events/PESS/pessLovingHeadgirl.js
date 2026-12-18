App.Events.pessLovingHeadgirl = class pessLovingHeadgirl extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => !!S.HeadGirl,
			() => S.HeadGirl.devotion > 95,
			() => slaveCount() > 4
		];
	}

	execute(node) {
		const {
			He, His,
			he, his, him, himself, wife
		} = getPronouns(S.HeadGirl);
		const {title: Master} = getEnunciation(S.HeadGirl);
		const art = App.UI.DOM.appendNewElement("span", node);
		App.Events.drawEventArt(art, S.HeadGirl);
		const subSlave = getSlaves().find((s) => s.ID !== V.HeadGirlID && s.devotion <= 20)?.value;

		App.Events.addParagraph(node, [
			`你和`,
			App.UI.DOM.slaveDescriptionDialog(S.HeadGirl),
			`对于一个奴隶主和其首席女奴来说，你们见面的次数比人们预想的要少。首先，你们两人都过着非常忙碌的生活。此外，${S.HeadGirl.slaveName}常常充当你的第二双眼睛、耳朵和惩戒之手，所以你们两人同时待在同一地方反而是浪费。今天，你们两人几乎没怎么见面，因此${he}来到你的办公室，在${he}就寝前快速回顾一下当天的事务。`
		]);
		const r = [];
		r.push(`事情简短而不重要，但能和${him}交谈总是好的。完事后，${he}走到门口一半又迅速回来，在你脸颊上轻轻一吻。`);
		if (S.HeadGirl.lips > 70) {
			r.push(`“啊，爱你，${Master}，”${he}含糊不清地说，厚厚的嘴唇蹭过你的耳朵，`);
		} else if (S.HeadGirl.piercing.lips.weight + S.HeadGirl.piercing.tongue.weight > 2) {
			r.push(`"啊，我爱你，${Master}，"${he}口齿不清地说，口腔穿饰擦过你的耳朵，`);
		} else {
			r.push(`"我爱你，${Master}，"${he}在你耳边低语，`);
		}
		r.push(`${his} 的乳房蹭着你的肩膀，而 ${he} 正在做着。`);
		App.Events.addParagraph(node, r);

		const choices = [];
		choices.push(new App.Events.Result(`以平等身份共度一夜`, equals));
		choices.push(new App.Events.Result(`把${him}拉过来陪你工作`, company, (S.HeadGirl.anus === 0) ? `这将带走肛交处女膜` : null));
		if (subSlave && canDoAnal(subSlave)) {
			choices.push(new App.Events.Result(`Victimize something together`, victimize, subSlave.anus === 0 ? "这将带走肛交处女膜" : null));
		}

		App.Events.addResponses(node, choices);

		function equals() {
			if (V.seeImages) {
				$(art).empty();
				App.Events.drawEventArt(art, S.HeadGirl, "no clothing");
			}

			S.HeadGirl.devotion += 4;
			seX(S.HeadGirl, "oral", V.PC, "penetrative");
			seX(S.HeadGirl, "anal", V.PC, "penetrative");
			if (V.policies.mixedMarriage === 1 && S.HeadGirl.relationship === -3 && V.arcologies[0].FSPaternalist >= 60) {
				repX(500, "event", S.HeadGirl);
				return `你吩咐你的奴隶-${wife} ${S.HeadGirl.slaveName}穿上${his}最漂亮的裙子，到门口见你。你和${him}共度了一个美好的夜晚，先欣赏了风景，然后前往一家不错的餐厅；在那里，你偶尔会收到你那些家长作风的市民投来的<span class="reputation inc">爱慕目光</span>。之后，你去一个以由才华横溢的奴隶出演的正派戏剧而闻名的场所观看演出，最后回到你的顶层公寓，在主卧的床上充满爱意地做爱，为这个夜晚画上句号。第二天早上醒来时，迎接你的是一个长吻和<span class="devotion inc">爱慕的眼神，</span>随后${S.HeadGirl.slaveName}滑下床，开始${his}晨间事务。`;
			} else {
				repX(-100, "event", S.HeadGirl);
				return `你吩咐 ${S.HeadGirl.slaveName} 穿上 ${his} 最漂亮的裙子，到门口见你。你与 ${him} 度过了一个美好的夜晚，从俱乐部一路走到一家不错的餐厅，然后看了一场演出，之后回家在主卧的大床上深情做爱。${He} 依偎在你的臂弯里，比你早很多就睡着了，${his} 脸上带着 <span class="devotion inc">满足</span> 的微笑。${he} 比你睡得快得多，这是有原因的。你清醒地躺了一会儿，回想起今晚其他富裕市民每当意识到你把一个奴隶当作平等的人对待时，那些 <span class="reputation dec">怀疑与不赞同</span> 的面孔。`;
			}
		}

		function company() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`${He}开心地咯咯笑着，你抓住${his} ${S.HeadGirl.skin}的手腕，把${him}拉到地板上。${He}依偎在你的书桌下，在你两腿之间用${his}的嘴侍奉你一会儿，同时轻轻玩弄${his}`);
			if (canDoVaginal(S.HeadGirl) && canPenetrate(S.HeadGirl)) {
				r.push(`wonderfully strange bits`);
			} else if (canDoAnal(S.HeadGirl)) {
				r.push(`anus`);
			} else if ((S.HeadGirl.dick > 0) && !canAchieveErection(S.HeadGirl)) {
				r.push(`limp cock`);
			} else if (S.HeadGirl.dick > 0) {
				r.push(`hard cock`);
			} else if (S.HeadGirl.clit > 0) {
				r.push(`huge, hard clit`);
			} else if (S.HeadGirl.vagina > -1) {
				r.push(`soaking-wet cunt`);
			} else {
				r.push(`nipples`);
			}
			r.push(`并呻吟着进入你。${He}在那里待了很长时间，长到你高潮了两次。第三次时，${he}轻轻地吸吮你`);
			if (V.PC.dick === 0) {
				r.push(`to full arousal,`);
			} else {
				r.push(`hard,`);
			}
			r.push(`自然要花更长时间。完成后，${he}滑上你的大腿，却不遮挡你的工作，同时一直用手轻轻抚摸你——简直是灵巧的奇迹。${He}轻轻地将${his}的臀部在你的胯部蹭了几下，给予`);
			if (V.PC.dick === 0) {
				r.push(`you`);
			} else {
				r.push(`your dickhead`);
			}
			r.push(`一次愉快的触觉之旅，遍览${he}所能提供的一切，`);
			if (V.PC.dick === 0) {
				r.push(`在温柔地转身，将${his}的腿缠绕在你身上，并用${himself}摩擦你，直到你第三次高潮。`);
			} else {
				r.push(`随后轻叹一声，缓缓将${his}的臀部放到你的阴茎上。${His}那忠诚的臀部第三次将你带到高潮，而${he}没有起身离开你渐渐软下的阴茎，只是放松地依偎在你身上，将${himself}向后弯，好让${he}轻咬你的脖子，并在你耳边低语${his}的倾慕。`);
			}
			r.push(`${him}很难再对你更加信任了，<span class="trust inc">但${he}确实如此。</span>`);
			S.HeadGirl.trust += 4;
			seX(S.HeadGirl, "oral", V.PC, "penetrative");
			r.push(VCheck.Anal(S.HeadGirl, 1));
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function victimize() {
			const frag = new DocumentFragment();
			let r = [];
			const {
				His2,
				his2, him2,
			} = getPronouns(subSlave).appendSuffix("2");

			// art
			if (V.seeImages) {
				$(art).empty();
				App.Events.drawEventArt(art, [S.HeadGirl, subSlave], [null, "no clothing"]);
			}

			r.push(`${He}开心地咯咯笑着，你抓住${his} ${S.HeadGirl.skin}的手腕，把${him}拉向你的其他奴隶大多已经睡着的地方。${He}开玩笑地指出`);
			r.push(App.UI.DOM.combineNodes(App.UI.DOM.slaveDescriptionDialog(subSlave, subSlave.slaveName), `，正熟睡着。你点了点头，${S.HeadGirl.slaveName}便扑了上去。${subSlave.slaveName}在惊恐与困惑中醒来，发现${his2}的头和脖子被腿锁钳住，使${his2}的嘴紧紧压在${S.HeadGirl.slaveName}的`));
			if (canDoAnal(S.HeadGirl)) {
				r.push(`肛门。`);
			} else if (canDoVaginal(S.HeadGirl) && canPenetrate(S.HeadGirl)) {
				r.push(`cock and cunt.`);
			} else if (S.HeadGirl.dick > 0 && !canAchieveErection(S.HeadGirl)) {
				r.push(`limp cock.`);
			} else if (S.HeadGirl.dick > 0 && S.HeadGirl.balls > 0 && S.HeadGirl.scrotum > 0) {
				r.push(`cock and balls.`);
			} else if (S.HeadGirl.clit > 0) {
				r.push(`huge, hard clit.`);
			} else if (!canDoVaginal(S.HeadGirl)) {
				r.push(`soft perineum.`);
			} else {
				r.push(`soaking-wet cunt.`);
			}
			r.push(`${subSlave.slaveName}只来得及用${his2}的腿踢出一脚，就被你压住双腿，你猛地顶进${his2}的臀部。${His2}针对${S.HeadGirl.slaveName}私处发出的抗议嚎叫，让你的首席女孩打了个寒颤。`);
			if (S.HeadGirl.lips > 70) {
				r.push(`“噢，求你了，让${him2}呻吟吧，${Master}，”${he}透过${his}巨大的嘴唇口齿不清地说。`);
			} else if (S.HeadGirl.piercing.lips.weight+S.HeadGirl.piercing.tongue.weight > 2) {
				r.push(`"哦，请让${him2}呻吟吧，${Master}，"${he}透过${his}满是穿孔的脸含糊地说。`);
			} else {
				r.push(`"我喜欢你让${him2}呻吟的样子，${Master}，" ${he}呻吟道。`);
			}
			r.push(`可怜的${subSlave.slaveName}的屁眼在你${S.HeadGirl.slaveName}终于因<span class="hotpink">淫靡的快感</span>而抽搐之前着实挨了不少折腾。与此同时，在这场夜间强暴的四周，奴隶们被${subSlave.slaveName}的挣扎吵醒了。他们意识到你的首席女奴已经多么彻底地让<span class="devotion inc">卷入了${himself}你的性事</span>，于是<span class="trust dec">尽可能一动不动地躺着。</span>`);
			App.Events.addParagraph(frag, r);

			seX(subSlave, "oral", S.HeadGirl, "penetrative");
			seX(subSlave, "anal", V.PC, "penetrative");
			if (subSlave.anus === 0) {
				subSlave.anus = 1;
			}
			for (const slave of getSlaves().values()) {
				slave.devotion += 4;
				slave.trust -= 4;
			}
			return frag;
		}
	}
};
