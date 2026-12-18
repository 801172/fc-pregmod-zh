App.Events.pessBodyguardBedtime = class pessBodyguardBedtime extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => !!S.Bodyguard,
			() => S.Bodyguard.skill.combat > 30
		];
	}

	execute(node) {
		const {
			He,
			he, his, him, himself, girl
		} = getPronouns(S.Bodyguard);
		App.Events.drawEventArt(node, S.Bodyguard, "no clothing");

		const r = [];
		r.push(
			App.UI.DOM.slaveDescriptionDialog(S.Bodyguard),
			`习惯于睡在横铺于你卧室门口底部的铺盖卷上。这样，即使${he}躺着休息，任何人想进房间都必须经过你的保镖。你注视着，${his}的呼吸`
		);
		if (S.Bodyguard.muscles > 30) {
			r.push(`muscular`);
		} else if (S.Bodyguard.muscles <= 5) {
			r.push(`thin`);
		} else if (S.Bodyguard.boobs < 500 && S.Bodyguard.butt < 3) {
			r.push(`androgynous`);
		} else if (S.Bodyguard.height >= 170) {
			r.push(`tall`);
		} else if (S.Bodyguard.height < 150) {
			r.push(`short`);
		} else {
			r.push(`feminine`);
		}
		if (V.seeRace === 1) {
			r.push(`${S.Bodyguard.race}`);
		}
		r.push(`身影缓缓掀起又放下 ${him} 身上的床单。`);
		App.Events.addParagraph(node, r);

		App.Events.addResponses(node, [
			new App.Events.Result(`让${him}上床陪你`, inBed),
			new App.Events.Result(`第二天早上表扬并奖赏${him}`, morning, (S.Bodyguard.anus === 0 || S.Bodyguard.vagina === 0) ? `此选项将夺走${his}的童贞` : ``)
		]);

		function inBed() {
			S.Bodyguard.devotion -= 5;
			return `当然，${S.Bodyguard.slaveName}立刻服从了你的命令，让${he}上来与你同床。然而，你入睡后，${he}觉得${he}不能睡${himself}，因为${he}不再挡着门。${He}整夜不眠地守夜，为这种对${his}保护你人身安全的干扰而痛苦不堪。<span class="devotion dec">${He}既困惑又不快。</span>`;
		}

		function morning() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`第二天早上，你像往常一样坐在书桌前处理事务，${S.Bodyguard.slaveName}就站在你左肩后方。你感谢${him}的${his}警惕，正如${he}所做的那样。${He}因履行${his}应尽的职责而受到感谢，看起来几乎有些困惑，于是你决定用更直接的方式向${him}表达你的亲近。`);
			if (S.Bodyguard.vagina === 0 && !canDoVaginal(S.Bodyguard)) {
				r.push(`由于${he}戴着贞操装置，你把${him}带到阳台上，启动额外的安保系统好让${he}放松，解除${his}的保护，并与${him}温柔而充满爱意地做爱，直到${he}高潮两次。`);
				S.Bodyguard.chastityVagina = 0;
				r.push(VCheck.Vaginal(S.Bodyguard, 1));
			} else if ((S.Bodyguard.anus === 0) && !canDoAnal(S.Bodyguard)) {
				r.push(`由于${he}戴着贞操装置，你把${him}带到阳台上，启动额外的安保系统好让${he}放松，解除${his}的保护，并与${him}温柔而充满爱意地肛交，直到${he}高潮两次。`);
				S.Bodyguard.chastityAnus = 0;
				r.push(VCheck.Anal(S.Bodyguard, 1));
			} else if (!canDoVaginal(S.Bodyguard) && !canDoAnal(S.Bodyguard)) {
				r.push(`你把${him}带到阳台上，启用额外安保系统好让${he}放松，然后用力按摩${his}的脖子和肩膀，揉开所有紧张。`);
			} else if (S.Bodyguard.vagina === 0) {
				r.push(`你带${him}来到阳台上，启动额外的安保系统，好让${he}放松下来，然后与${him}温柔而充满爱意地做爱，直到${he}高潮两次：一次是你在操${him}时轻揉${his}的阴阜，另一次是你在热情地肛交时用力揉搓${his}的阴户。`);
				r.push(VCheck.Both(S.Bodyguard, 2, 1));
			} else if (canDoAnal(S.Bodyguard)) {
				if (S.Bodyguard.hormoneBalance >= 100) {
					r.push(`由于${he}被激素弄得昏昏沉沉的，你带${him}来到阳台上，启动额外的安保系统，好让${he}放松下来，然后与${him}温柔而充满爱意地肛交，直到${he}高潮两次。`);
				} else if (S.Bodyguard.chastityPenis === 1) {
					r.push(`由于${he}是戴着贞操笼的${girl}，你带${him}来到阳台上，启动额外的安保系统，好让${he}放松下来，然后使用${his}的肛门，直到${he}精疲力竭。`);
				} else if (S.Bodyguard.dick > 0 && S.Bodyguard.ballType === "sterile") {
					r.push(`由于${he}已被化学阉割，你带${him}来到阳台上，启动额外的安保系统，好让${he}放松下来，然后与${him}温柔而充满爱意地肛交，直到${he}高潮两次。`);
				} else if (S.Bodyguard.dick > 0 && S.Bodyguard.balls === 0) {
					r.push(`既然${he}是个阉人，你带${him}到阳台上，启用额外的安保系统让${he}能放松，然后与${him}温柔而充满爱意地肛交，直到${he}高潮两次。`);
				} else if (canAchieveErection(S.Bodyguard)) {
					r.push(`既然${he}是个阳刚的奴隶，你带${him}和另一名奴隶到阳台上，启用额外的安保系统让${he}能放松，并让另一名奴隶用口侍奉${his}勃起的阳具。与此同时，你与${him}温柔而充满爱意地肛交，直到${he}高潮两次。`);
				} else {
					r.push(`你带${him}到阳台上，设置好额外的安全系统让${he}放松，然后与${him}温柔地、充满爱意地进行肛交，直到${he}高潮了两次。`);
				}
				r.push(VCheck.Anal(S.Bodyguard, 1));
			} else {
				r.push(`你带${him}来到阳台上，启动额外的安保系统，好让${he}放松下来，然后与${him}温柔而充满爱意地做爱，直到${he}高潮两次：一次是你在操${him}时轻揉${his}的阴阜，另一次是你在热情地肛交时用力揉搓${his}的阴户。`);
				r.push(VCheck.Both(S.Bodyguard, 2, 1));
			}
			r.push(`<span class="devotion inc">${He}很感激</span>你允许${him}以这种方式放松，并且<span class="trust inc">尊重你安排此事的判断</span>。`);
			S.Bodyguard.devotion += 4;
			S.Bodyguard.trust += 4;
			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
