App.Events.RESSLooseButtslut = class RESSLooseButtslut extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				canHold,
				canDoAnal,
				s => s.fetish === "buttslut" || (s.energy > 95 && s.fetish !== Fetish.NONE),
				s => s.anus > 2,
				s => s.belly < 300000,
				s => s.rules.release.masturbation === 1,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, his, him, himself, girl
		} = getPronouns(eventSlave);
		const pinches = eventSlave.nipples !== "fuckable" ? "pinches" : "fingers";

		App.Events.drawEventArt(node, eventSlave);

		let r = [];
		r.push(
			`由于${he}今晚有一点空闲时间，`,
			contextualIntro(V.PC, eventSlave, true),
			`找到一个安静的角落，进行${his}的肛交行为。由于${his}的肛门已经被拉伸得很开，${he}将一个巨大的假阴茎底部放在地上，`);
		if (eventSlave.belly >= 100000) {
			r.push(`费力地将 ${his} 沉重、极度孕态的身躯放低到上面，`);
		} else if (eventSlave.belly >= 10000) {
			r.push(`cautiously lowers ${his}`);
			if (eventSlave.bellyFluid >= 10000) {
				r.push(`${eventSlave.inflationType}-stuffed`);
			} else {
				r.push(`very gravid`);
			}
			r.push(`body on it,`);
		} else if (eventSlave.belly >= 5000) {
			r.push(`delicately lowers ${his}`);
			if (eventSlave.bellyFluid >= 5000) {
				r.push(`bloated`);
			} else {
				r.push(`gravid`);
			}
			r.push(`body on it,`);
		} else {
			r.push(`squats on it,`);
		}
		r.push(`随着那巨大的东西一寸寸进入 ${him}，${He} 愉快地呻吟着，开始在那东西上上下滑动`);
		if (hasBothArms(eventSlave)) {
			r.push(`hands-free,`);
		} else {
			r.push(`automatically,`);
		}
		r.push(`so ${he}`);
		if (canAchieveErection(eventSlave)) {
			if (eventSlave.dick > 5) {
				r.push(`用手淫${his}巨大的阴茎`);
				if (hasBothArms(eventSlave)) {
					r.push(`both hands.`);
				} else {
					r.push(`${his} hand.`);
				}
			} else if (eventSlave.dick > 2) {
				r.push(`jacks off with`);
				if (!hasBothArms(eventSlave)) {
					r.push(`${his} hand.`);
				} else {
					r.push(`一只手，另一只手则捏着 ${pinches} 的乳头。`);
				}
			} else {
				r.push(`用 ${his} 的小阴茎摩擦`);
				if (!hasBothArms(eventSlave)) {
					r.push(`${his} hand.`);
				} else {
					r.push(`一只手，另一只手则捏着 ${pinches} 的乳头。`);
				}
			}
		} else if (eventSlave.dick > 5) {
			r.push(`按摩${his}巨大而松弛的阴茎`);
			if (hasBothArms(eventSlave)) {
				r.push(`both hands.`);
			} else {
				r.push(`${his} hand.`);
			}
		} else if (eventSlave.dick > 2) {
			r.push(`试图撸动${his}疲软的阴茎，用`);
			if (!hasBothArms(eventSlave)) {
				r.push(`${his} hand.`);
			} else {
				r.push(`一只手，同时用另一只手挤压${eventSlave.nipples !== "fuckable" ? "pinching" : "fingering"}乳头。`);
			}
		} else if (eventSlave.dick > 0) {
			r.push(`用 ${his} 的小阴茎摩擦`);
			if (!hasBothArms(eventSlave)) {
				r.push(`${his} hand.`);
			} else {
				r.push(`一只手，另一只手则捏着 ${pinches} 的乳头。`);
			}
		} else if (eventSlave.vagina === -1) {
			r.push(`用……摩擦${his}肛门周围的敏感区域`);
			if (!hasBothArms(eventSlave)) {
				r.push(`${his} hand.`);
			} else {
				r.push(`一只手，另一只手则捏着 ${pinches} 的乳头。`);
			}
		} else {
			r.push(`用 ${his} 的阴蒂摩擦`);
			if (!hasBothArms(eventSlave)) {
				r.push(`${his} hand.`);
			} else {
				r.push(`一只手，另一只手则捏着 ${pinches} 的乳头。`);
			}
		}
		r.push(`当${he}享受${himself}时，${his}松弛的肛门进一步放松，直到几乎不再紧握着 dildo。`);

		App.Events.addParagraph(node, r);
		App.Events.addResponses(node, [
			new App.Events.Result(`添加一些东西以完全填满${him}`, completely),
			new App.Events.Result(`让 ${him} 使用机器`, machine),
			(V.HeadGirlID !== 0 && V.HeadGirlID !== eventSlave.ID)
				? new App.Events.Result(`叫你的女校长来，进行双重肛交`, double)
				: new App.Events.Result(),
		]);

		function completely() {
			r = [];
			r.push(`${He} 忙得不可开交，以至于 ${he} 没有`);
			if (canHear(eventSlave)) {
				r.push(`hear you`);
			} else {
				r.push(`sense your presence`);
			}
			r.push(`until you`);
			if (V.PC.dick === 0) {
				r.push(`don a strap-on and`);
			}
			r.push(`tip ${him} over face forward. With ${him} on ${his} knees, ${his} dildo-stuffed ass is in the air; ${he}'s still masturbating between ${his} legs. After a moment's consideration, you slide two exploratory fingers in alongside the dildo. ${He} gasps and masturbates harder. Thus encouraged, you shove`);
			if (V.PC.dick === 0) {
				r.push(`the strap-on`);
			} else {
				r.push(`your member`);
			}
			r.push(`在 alongside 的 dildo 旁边。`);
			if (eventSlave.voice !== 0) {
				r.push(`${He} 对意外的双肛插入大喊大叫，哭泣着恳求着，`);
			} else {
				r.push(`${He}在意外的双重肛交中无声地尖叫，挥舞着${his}的手表示痛苦，`);
			}
			r.push(`但${he}并没有试图阻止你，只是一味执拗地继续摩擦。等你结束时，${his}的屁眼已经变成一个比普通小穴大得多的洞。<span class="devotion inc">${He}对你变得更加顺从了。</span>`);
			eventSlave.devotion += 4;
			r.push(VCheck.Anal(eventSlave, 1));
			return r;
		}

		function machine() {
			r = [];
			r.push(`${him}没必要在安静的角落里做那种事。你打断${him}，把${him}带进办公室，将${him}安置在一台机器上，好让${he}能把那根假阳具猛顶进${his}的屁股，${he}想持续多久就持续多久。你的办公室里回荡着湿黏肛门被有节奏地猛干的声音，持续了好一阵子。`);
			if (V.assistant.personality > 0) {
				r.push(`这`);
				switch (V.assistant.appearance) {
					case "monstergirl":
						r.push(`你助理的虚拟形象那可怕的嗓音也能被听到，鼓励 ${eventSlave.slaveName} 去做 "接受我的阴茎，奴隶。"`);
						break;
					case "shemale":
						r.push(`你的助手的虚拟形象的声音也可以听到，鼓励 ${eventSlave.slaveName} 说："拿了我的 dick，bitch。"`);
						break;
					case "amazon":
						r.push(`还能听到你助手头像那咄咄逼人的声音，鼓励${eventSlave.slaveName}“成为一名战士”。`);
						break;
					case "businesswoman":
						r.push(`你的助理化身那充满支配感的声音也能被听到，它正鼓励${eventSlave.slaveName}“别再挣扎了，乖乖做个好${girl}吧。”`);
						break;
					case "goddess":
					case "hypergoddess":
						r.push(`还能听到你助手化身的平静声音，鼓励${eventSlave.slaveName}“放松并接受你应得的，${girl}。”`);
						break;
					case "loli":
						r.push(`还能听到你助手化身年轻而天真的声音，鼓励 ${eventSlave.slaveName}“放松点，会好起来的。”`);
						break;
					case "preggololi":
						r.push(`还能听到你助手化身的年轻声音，鼓励 ${eventSlave.slaveName}“放松点，你知道会很有趣的！”`);
						break;
					case "angel":
						r.push(`还能听到你助手化身那悦耳的声音，鼓励 ${eventSlave.slaveName}“放松，很快就结束了。”`);
						break;
					case "cherub":
						r.push(`还能听到你助手化身欢快的声音，鼓励${eventSlave.slaveName}“放松点，你放松的话会感觉更好！”`);
						break;
					case "incubus":
						r.push(`你助手化身那强势的声音也能听到，鼓励着 ${eventSlave.slaveName} 说：“含住我的鸡巴，肉套子，含到把你撑裂为止！”`);
						break;
					case "succubus":
						r.push(`还能听到你助手化身那撩人的声音，鼓励${eventSlave.slaveName}“趁着还能被猛干，好好享受吧”。`);
						break;
					case "imp":
						r.push(`你的助手的化身的顽皮声音也能被听到，嘲讽着${eventSlave.slaveName}，"这次之后你的屁股会变得非常松散！你将什么都不是，只是一个被用过的妓女！"`);
						break;
					case "witch":
						r.push(`还能听到你助手化身不确定的声音，鼓励${eventSlave.slaveName}“放松点，忍忍就过去了。”`);
						break;
					case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
						r.push(`还能听到你助手虚拟形象含糊不清的声音，鼓励${eventSlave.slaveName}“叫得更大声些，让它彻底填满你的身体。”`);
						break;
					case "schoolgirl":
						r.push(`还能听到你助手化身那少女般的嗓音，正鼓动着${eventSlave.slaveName}“安静点，不然老师会听见我们的。”`);
						break;
					default:
						r.push(`可怜的奴隶被你的助手逼到了极限。`);
				}
				seX(eventSlave, "anal", "assistant", "penetrative");
			} else {
				actX(eventSlave, "anal");
			}
			r.push(`等到${he}高潮过后，${he}已经疲惫又麻木，${he}没法让${himself}从上面下来或开口求助，于是${he}干脆放松下来，享受体内的按摩`);
			if (eventSlave.dick !== 0) {
				r.push(`而${his}的疲软阴茎微弱地抽动`);
			}
			r.push(r.pop() + `。<span class="trust inc">${He} 变得更加信任你，</span>，因为你知道 ${he} 究竟需要什么。`);
			eventSlave.trust += 4;
			return r;
		}

		function double() {
			App.Events.refreshEventArt([eventSlave, S.HeadGirl]);
			const {
				he2, his2, himself2, He2
			} = getPronouns(S.HeadGirl).appendSuffix("2");
			r = [];
			r.push(`当${S.HeadGirl.slaveName}应召走进你的办公室时，${he2}发现${eventSlave.slaveName}正坐在你的腿上，你的`);
			if (V.PC.dick === 0) {
				r.push(`strap-on`);
			} else {
				r.push(`dick`);
			}
			r.push(`up ${his} gaping`);
			if (V.PC.vagina !== -1 && V.PC.dick !== 0) {
				r.push(`臀部，你的裸露的阴道在你工作中的阴茎基部非常显眼`);
			} else {
				r.push(`臀部。`);
			}
			r.push(`${S.HeadGirl.slaveName}的表情柔和下来，${he2}意识到${he2}来这里是为了寻欢而非公事。当${he}时，${eventSlave.slaveName}轻声喘息了一下`);
			if (canHear(eventSlave)) {
				r.push(`听到你让${S.HeadGirl.slaveName}加入你，${his}屁股，`);
			} else {
				r.push(`感觉你掰开${his}的臀瓣，为${S.HeadGirl.slaveName}腾出空间，`);
			}
			r.push(`但${he}没有抗议。`);
			if (eventSlave.chastityPenis === 1) {
				r.push(`由于可怜的女班长无法使用 ${his2} 饲养的公鸡，${he2} 直接拿起一个假阴茎，毫不犹豫地塞进 ${eventSlave.slaveName} 已经塞满的屁股里。`);
			} else if (canAchieveErection(S.HeadGirl) && S.HeadGirl.dick > 7) {
				r.push(`虽然你的女头子坚硬无比，随时准备被操，但${his2}的阴茎实在太大，就算是最被拉伸过的奴隶的洞穴也装不下。叹了口气，${he2}拿起一个假阴茎，塞进了${eventSlave.slaveName}已经塞满的屁股里。`);
			} else if (canAchieveErection(S.HeadGirl) && S.HeadGirl.dick > 6) {
				r.push(`你狂热的女班长已经硬了，她强迫${his2}巨大的阴茎插入${eventSlave.slaveName}已经满是粪便的屁股，同时`);
				if (eventSlave.nipples !== "fuckable") {
					r.push(`tweaking`);
				} else {
					r.push(`fingering`);
				}
				r.push(`呻吟的奴隶的乳头。`);
			} else if (S.HeadGirl.dick > 0 && S.HeadGirl.hormoneBalance >= 100) {
				r.push(`由于你的可怜的女头领因为 ${his2} 的荷尔蒙治疗无法勃起，${he2} 在 ${his2} 软弱的阴茎上套上 strapon，然后毫不犹豫地将其插入 ${eventSlave.slaveName} 已经充满的臀部中。`);
			} else if (S.HeadGirl.dick > 0 && S.HeadGirl.balls > 0 && S.HeadGirl.ballType === "sterile") {
				r.push(`由于你的可怜的女头领因为 ${his2} 的化学阉割无法勃起，${he2} 在 ${his2} 软弱的阴茎上套上 strapon，然后毫不犹豫地将其插入 ${eventSlave.slaveName} 已经充满的臀部中。`);
			} else if (S.HeadGirl.dick > 0 && S.HeadGirl.balls === 0) {
				r.push(`由于你的可怜的女学生因为${his2}的睾丸切除手术而无法变硬，所以${he2}在${his2}的阴茎上戴上了一个 strapon，并毫不犹豫地将其插入到${eventSlave.slaveName}已经充满的屁股中。`);
			} else if (!canAchieveErection(S.HeadGirl) && S.HeadGirl.dick > 6) {
				r.push(`由于你的可怜的女头领太大而无法勃起，这让${eventSlave.slaveName}非常失望，${he2}在${his2}的阴茎上套上了一个 strapon，然后直接将其插入到${eventSlave.slaveName}已经塞满的屁股里。`);
			} else if (!canAchieveErection(S.HeadGirl) && S.HeadGirl.dick > 0) {
				r.push(`由于你的可怜的Head Girl出于某种原因无法勃起，${he2}便在${his2}的阴茎上套上一个 strapon，毫不犹豫地将其插入${eventSlave.slaveName}已经充满的臀部。`);
			} else if (S.HeadGirl.dick > 0) {
				r.push(`你那位好色的首席女奴已经硬了，正把${himself2}塞进${eventSlave.slaveName}早已填满的屁股里，同时`);
				if (eventSlave.nipples !== "fuckable") {
					r.push(`tweaking`);
				} else {
					r.push(`fingering`);
				}
				r.push(`扭动的奴隶的乳头。`);
			} else {
				r.push(`${He2} 戴上假阳具，二话不说就把它塞进 ${eventSlave.slaveName} 早已被填满的屁股里。`);
			}
			r.push(`你们两人在其中猛烈地来回抽插 ${eventSlave.slaveName}'s ass without mercy; the poor anal whore does ${his} 最好放松下来，但一次两根阴茎实在太多了，即使对 ${him}. ${He}'只有在……时才获准让肛门歇息 ${his} 括约肌已经被彻底操开了，从中几乎得不到什么肛门乐趣 ${him} any longer. ${He} has become <span class="devotion inc">more submissive to you,</span> and ${S.HeadGirl.slaveName} <span class="devotion inc">enjoyed</span> taking a break to fuck ${him} with you.`);
			eventSlave.devotion += 4;
			S.HeadGirl.devotion += 4;
			seX(eventSlave, "anal", V.PC, "penetrative");
			seX(eventSlave, "anal", S.HeadGirl, "penetrative");
			if (canPenetrate(V.PC)) {
				tryKnockMeUp(eventSlave, 5, 0, V.PC);
			}
			if (canPenetrate(S.HeadGirl)) {
				tryKnockMeUp(eventSlave, 5, 0, S.HeadGirl);
			}
			return r;
		}
	}
};
