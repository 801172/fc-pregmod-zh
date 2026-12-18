App.Events.RESSBirthdaySex = class RESSBirthdaySex extends App.Events.BaseEvent {
	actorPrerequisites() {
		return [[
			s => s.fetish !== Fetish.MINDBROKEN,
			s => s.devotion > 50,
			s => s.trust > 50,
			s => s.birthWeek >= 51,
			s => canWalk(s),
			s => canTalk(s),
			s => hasAnyArms(s),
		]];
	}

	get weight() {
		return 8;
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, His,
			he, his, him, girl,
		} = getPronouns(eventSlave);
		const {title: Master} = getEnunciation(eventSlave);
		const isVaginalVirgin = canDoVaginal(eventSlave) && eventSlave.vagina === 0;
		const isAnalVirgin = !isVaginalVirgin && eventSlave.anus === 0;
		const isVirgin = isVaginalVirgin || isAnalVirgin;
		const specialGift = isPlayerReceptive(eventSlave) && (canPenetrate(eventSlave) || eventSlave.clit >= 3);
		const playerAVirgin = V.PC.anus === 0;
		const playerVVirgin = V.PC.vagina === 0 && canDoVaginal(V.PC) && !playerAVirgin;
		const playerVirgin = playerVVirgin || playerAVirgin;

		App.Events.drawEventArt(node, eventSlave);

		App.Events.addParagraph(node, [
			`一天下午，你的助手打断你的工作，告诉你`,
			App.UI.DOM.slaveDescriptionDialog(eventSlave),
			`已经到来，进行了一次未事先安排的拜访。你能看出${he}很紧张${eventSlave.rules.speech === "restrictive" ? ` so you give ${him} permission to speak,` : ","} 在几次欲言又止之后，${he}终于鼓起勇气问出了${he}本来要问的事。`,
		]);

		App.Events.addParagraph(node, [
			Spoken(eventSlave, `"${capFirstChar(Master)},"`),
			`${he} says.`,
			Spoken(eventSlave, `"今天是我的生日。"`),
			`迅速瞥一眼你的书桌，确认今天确实是${his}生日。`,
			Spoken(eventSlave, `“在旧世界，给庆祝生日的人送礼物是一种传统，”`),
			`${he} continues,`,
			Spoken(eventSlave, `“但礼物和现金对我们奴隶毫无用处。你能帮我庆祝生日，并且${isVirgin ? `pop my ${isAnalVirgin ? `anal` : ``} cherry` : `fuck me`}?"`),
		]);

		App.Events.addResponses(node, [
			new App.Events.Result(`Oblige`, oblige, isVirgin ? `此选项将夺走${his} ${isVaginalVirgin ? `` : `anal`} virginity` : null),
			specialGift
				? new App.Events.Result(`提供你的${V.PC.anus === 0 ? "virgin sphincter" : V.PC.vagina === 0 ? "cherry" : "backdoor"}给${him}`, fuckMe, PCPenetrationWarning((V.PC.vagina === 0 ? "vaginal" : "anal")))
				: new App.Events.Result(),
			new App.Events.Result(`把${him}放到${his}的位置`, rape, isVirgin ? `此选项将夺走${his} ${isVaginalVirgin ? `` : `anal`} virginity` : null),
			new App.Events.Result(`你有更好的事情要做`, no),
		]);

		function oblige() {
			const frag = new DocumentFragment();
			const r = [];
			r.push(
				`你之前正在做的工作并不算特别紧急，而你的一名奴${girl}s throwing themselves at you begging for sex is as good a distraction as any. You stand up and extend a hand, then lead ${him} to your bedchambers. After a fair bit of foreplay focused primarily on ${him} (this is your gift, after all), you lay ${him} on ${his} back${(!canDoVaginal || isAnalVirgin) && eventSlave.chastityAnus ? `, remove ${his} anal chastity shield,` : ""} 然后慢慢将你的 ${canPenetrate(V.PC) ? "cockhead" : penetrationTool(V.PC)} 推入 ${his} ${isVirgin ? `unbelievably tight ` : ``}${canDoVaginal(eventSlave) && (isVaginalVirgin || !isAnalVirgin) ? `pussy` : `asshole`}. 起初缓慢，随后逐渐加快速度，你开始操弄 ${him}, managing to bring ${him} 在一些人的帮助下达到高潮 ${canDoVaginal(eventSlave) ? `clitoral` : `manual`}用一只手刺激。在你${canPenetrate(V.PC) ? 之后`blow your own load inside ${him}` : "have yor own orgasm"} 并抽出，${he}冲动地将${his}的双臂环住你的脖子，将${him}自己拉近，亲吻你的嘴唇。`,
				Spoken(eventSlave, `<span class="devotion inc">"我爱你，${Master}，"</span>`), `${he}压低声音说道。`,
				!canDoVaginal(eventSlave) || isAnalVirgin ? VCheck.Anal(eventSlave) : VCheck.Vaginal(eventSlave),
			);

			seX(eventSlave, !canDoVaginal(eventSlave) || isAnalVirgin ? "anal" : "vaginal", V.PC);
			if (canPenetrate(V.PC)) {
				tryKnockMeUp(eventSlave, 1, !canDoVaginal(eventSlave) || isAnalVirgin ? 1 : 0, V.PC);
			}
			eventSlave.devotion += 10;

			App.Events.addParagraph(frag, r);
			return frag;
		}

		function rape() {
			const frag = new DocumentFragment();
			const r = [];
			r.push(
				`你一直在处理一项压力特别大的任务，这时 ${he} interrupted you, and you need to blow off some steam. You grab ${him} hand and pull ${him} into your bedchambers before ${he} has time to reconsider, throwing ${him} 粗暴地把你按到床上，几秒钟内就脱掉了你的衣服。 ${He} 也跟着照做，但当你抓住 ${him} by the waist${(!canDoVaginal || isAnalVirgin) && eventSlave.chastityAnus ? `, remove ${his} anal chastity shield,` : ""} 并将你${penetrationTool(V.PC)}的整根插入${his} ${canDoVaginal(eventSlave) && (isVaginalVirgin || !isAnalVirgin) ? `cunt` : `asshole`}。${He}开始哀求你慢一点、温柔一点，但你反而因此加快了速度。在你粗暴的猛干和${him}的哭泣持续了几分钟后，你感到高潮将至，在它到来时尽可能深地埋入${him}体内。当你终于从${him}身上抽离时，${He}一动不动，只是选择<span class="trust dec">躺在那里哭泣。</span>`,
			);

			if (isVirgin) {
				r.push(`尽管你粗暴的性交可能没有造成任何永久性的身体伤害，但<span class="lime">强行进入${his} ${isVaginalVirgin ? `pussy` : `ass`}以这种方式</span>，无疑让${him}稍稍见识到了<span class="devotion dec">你的能耐究竟如何。</span>`);
			}

			if (canDoVaginal(eventSlave) && !isAnalVirgin) {
				VCheck.Vaginal(eventSlave);
			} else {
				VCheck.Anal(eventSlave);
			}

			seX(eventSlave, !canDoVaginal(eventSlave) || isAnalVirgin ? "anal" : "vaginal", V.PC);
			if (canPenetrate(V.PC)) {
				tryKnockMeUp(eventSlave, 1, !canDoVaginal(eventSlave) || isAnalVirgin ? 1 : 0, V.PC);
			}
			eventSlave.trust -= 10;
			if (isVirgin) {
				eventSlave.devotion -= 10;
			}

			App.Events.addParagraph(frag, r);
			return frag;
		}

		function no() {
			const frag = new DocumentFragment();
			const r = [];
			const amount = random(2, 7) * 1000;
			r.push(`你什么也没说，转而继续工作。${him}站在那里，看起来很不自在，沉默了一分钟后，${he}终于明白了暗示。${He}低声快速道了个歉，回到${he}在${he}打断你之前在做的事情上。<span class="cash inc">你设法完成了之前一直在处理的交易，</span>胸口涌起一丝满足感，当你`);
			if (V.PC.refreshmentType === 0) {
				r.push(`再从你的 ${V.PC.refreshment} 吸一口。`);
			} else if (V.PC.refreshmentType === 1) {
				r.push(`喝一口${V.PC.refreshment}。`);
			} else if (V.PC.refreshmentType === 3) {
				r.push(`再来一条${V.PC.refreshment}。`);
			} else if (V.PC.refreshmentType === 4) {
				r.push(`再注射一点${V.PC.refreshment}。`);
			} else {
				r.push(`再往嘴里塞一颗 ${V.PC.refreshment}。`);
			}

			cashX(amount, "event");

			App.Events.addParagraph(frag, r);
			return frag;
		}

		function fuckMe() {
			const frag = new DocumentFragment();
			let r = [];
			let intruder = eventSlave.clit > 2 ? "clit" : "cock";
			let theHole = playerVVirgin ? "cunt" : "butthole";
			r.push(`你之前在做的工作并不特别紧急，而你的一个奴隶${girl}扑向你乞求性爱，这倒是个不错的消遣。即使${he}请求你操${him}，看到${his}勃起的${penetrationTool(eventSlave)}让你觉得${!playerVirgin ? "要是能把它好好用在你体内就太好了" : `现在是摆脱你的 ${playerAVirgin ? "anal " :""}virginity`}.`);
			if (!canWalk(V.PC) || onBedRest(V.PC)) {
				r.push(`你问 ${him} 带你回卧室的好时机。`);
			} else {
				r.push(`你问 ${him} 陪你回卧室。`);
			}
			if (V.PC.boobs > 5000 || V.PC.belly > 10000) {
				r.push(`经过一番热身的前戏后，你侧身躺向左侧，这对你的 ${V.PC.belly > 10000 ? bellyDesc(V.PC, true, V.PC.pregKnown === 1) : boobsDesc(V.PC)}, 并抬起右腿以便 ${his} direct access to your ${playerVVirgin ? vaginaDesc(V.PC) : anusDesc(V.PC)}.`);
			} else {
				r.push(`经过一番前戏热身之后，你觉得自己已经准备好被插入了,`);
				if (playerVVirgin) {
					r.push(`于是你仰面躺在床上，尽量把双腿张开，掰开阴唇，露出你的 ${vaginaDesc(V.PC)} to ${him}.`);
				} else {
					r.push(`于是你四肢着地，压低肩膀，抬高臀部，分开臀瓣，放松你的 ${anusDesc(V.PC)}, exposing it for ${him}.`);
				}
			}
			if (!canSee(eventSlave)) {
				if (canHear(eventSlave)) {
					r.push(`你知道 ${eventSlave.slaveName} 看不见，所以你把自己做的每一个动作都告诉 ${him}，这让 ${him} 兴奋不已。`);
				} else {
					r.push(`You know ${eventSlave.slaveName} 看不见也听不见，于是你用 ${his} hand and guide ${his} 食指伸向你裸露的穴口。`);
				}
			}
			App.Events.addParagraph(frag, r);
			r = [];

			if (eventSlave.skill.penetrative >= 100) {
				r.push(`${He} guides the tip of his ${intruder} with ${his} 手，让它顺畅地摩擦你外侧的边缘 ${theHole}. ${He} takes ${his} time and your horniness increases to the point that you seem to feel your hole making unwitting sucking movements. Your hips move as if they had a consciousness of their own, seeking greater contact between your bodies, implicitly begging for penetration. ${eventSlave.slaveName} 注意到了这一点，轻柔而精准、自信地将 ${his} ${intruder} into your body.`);
				if (eventSlave.dick === 1 && playerVVirgin) {
					r.push(`这根小阴茎非但不是劣势，反而印证了那句俗话 "size doesn't matter"是真实的。以令人印象深刻的灵巧，奴隶移动身体，使小阴茎头触碰到你阴道内的所有敏感部位。你甚至没有意识到，<span class="virginity loss">you are no longer a virgin.</span>`);
				} else if (eventSlave.dick > 5 || eventSlave.clit > 4) {
					r.push(`Although the size of ${his} ${penetrationTool(eventSlave)} should scare you, the slave rocks ${his} hips, pressing firmly and steadily, making it penetrate you like a knife through butter. Before you realize it${playerVVirgin && V.PC.vaginaLube === 0 || playerAVirgin ? `, 尽管缺乏天然的润滑` : ""}${playerVirgin ? `, <span class="virginity loss">你不再是${playerAVirgin ? "n anal" : ""} virgin,</span> having felt no pain, and` : ""} half of ${his} cock is inside your ${theHole}. 你像发情的母狗一样呻吟，想要 ${him} 把整根都塞进你体内。`);
				} else if (playerVirgin) {
					r.push(`The slave rocks ${his} hips, pressing firmly and steadily, making ${his} ${intruder} penetrate you like a knife through butter. The sensation is indescribable, you moan like a bitch in heat because you want to feel full of ${his} ${penetrationTool(eventSlave)}, and you realize that${playerVVirgin && V.PC.vaginaLube === 0 || playerAVirgin ? `, despite the lack of natural lubrication,` : ""} <span class="virginity loss">你不再是${playerAVirgin ? "n anal" : ""} virgin</span> and you have not felt pain.`);
				}
				r.push(`${He} starts pumping ${his} ${intruder} 以你想要的节奏，无需你给予 ${him} any indication, and an orgasm hits you immediately. It is an endless orgasm that, without losing consciousness, makes your mind disconnect from reality. When you finally come to your senses, ${he} 正躺在你身旁，脸上挂着甜美的微笑， ${his} lips. You still have some sporadic spasms${intruder === "cock" ? ` 令精液从你的 ${theHole}` : ""}. Your body is bathed in sweat${isVirile(V.PC) ? `, your own cum` : ""} and the slave's ${eventSlave.vagina >= 0 ? "vaginal fluids" : "cum"}.`);
				r.push(Spoken(eventSlave, `<span class="devotion inc">"I love fucking you, ${Master},"</span>`), `${he} says in a hushed tone.`);
				eventSlave.devotion += 15;
				eventSlave.trust += 15;
			} else if (eventSlave.skill.penetrative > 60) {
				r.push(`${He} guides the tip of ${his} ${intruder} with ${his} 手，熟练地揉搓着你的……外缘 ${theHole}. ${He} takes ${his} time, until your excitement increases to the point where you can't take it anymore. Crazy with pleasure, you ask ${him} 为了取悦你，现在将它插入你体内。 ${eventSlave.slaveName} 服从，并温柔、精准而自信地引入 ${his} ${intruder} into your body.`);
				if (eventSlave.dick === 1 && playerVVirgin) {
					r.push(`这根小阴茎足以证明那句俗话 "size doesn't matter" is true. With great skill, the slave moves so that the tiny glans touches many sensitive points inside your vagina. You hardly even realize it, but <span class="virginity loss">you are no longer a virgin.</span>`);
				} else if (eventSlave.dick > 5 || eventSlave.clit > 4) {
					r.push(`Although the size of ${his} ${penetrationTool(eventSlave)} should scare you, the slave rocks ${his} hips, pressing firmly and steadily, making it penetrate you with minimal discomfort, giving you time to accept the wide girth. Before you realize it${playerVVirgin && V.PC.vaginaLube === 0 || playerAVirgin ? `, 尽管缺乏天然的润滑` : ""}${playerVirgin ? `, <span class="virginity loss">you are no longer a${playerAVirgin ? "n anal" : ""} virgin,</span> without almost having felt pain, and` : ""} half of ${his} cock is inside your ${theHole}. 你呻吟着摆动臀部，表示你需要 ${him} 把整根都塞进你体内。`);
				} else if (playerVirgin) {
					r.push(`The slave rocks ${his} hips, pressing firmly and steadily, making ${his} ${intruder} penetrate you with minimal discomfort, giving you time to accept the intrusion. The sensation is indescribable, you moan and move your hips, indicating that you want to feel full of ${his} ${penetrationTool(eventSlave)}, and without almost realizing it,${playerVVirgin && V.PC.vaginaLube === 0 || playerAVirgin ? ` despite the lack of natural lubrication,` : ""} <span class="virginity loss">you are no longer a${playerAVirgin ? "n anal" : ""} virgin</span> 而你几乎没感觉到疼痛。`);
				}
				r.push(`${He} starts pumping ${his} ${intruder} 以合适的节奏，你的呼吸表明 ${him} if ${he}'s doing it right. An orgasm hits you immediately. It is a very powerful orgasm that makes you lose consciousness. When you finally come to your senses, ${he} 正躺在你身旁，脸上挂着甜美的微笑， ${his} lips. You still have some sporadic spasms${intruder === "cock" ? ` 导致精液从你的 ${theHole} 流出的 ` : ""}. Your body is bathed in sweat${isVirile(V.PC) ? `, your own cum` : ""} and the slave's ${eventSlave.vagina >= 0 ? "vaginal fluids" : "cum"}.`);
				r.push(Spoken(eventSlave, `<span class="devotion inc">"I love fucking you, ${Master},"</span>`), `${he} says in a hushed tone.`);
				eventSlave.devotion += 15;
				eventSlave.trust += 10;
			} else {
				r.push(`${He} spits on ${his} hand and lubricates the tip of ${his} erect ${intruder} with it. ${He} 毫不客气地对准你的洞口，你感觉到 ${him} start to enter you.`);
				if (eventSlave.dick === 1) {
					r.push(`You know ${he}'s inside you but ${playerVirgin ? `<span class="virginity loss">即使在你夺走了${playerAVirgin ? " anal" : ""}的童贞后</span> ` : ""}you can't barely feel ${his} 鸡巴。`);
				} else if (eventSlave.dick > 5 || eventSlave.clit > 4) {
					r.push(`它的粗度让你痛不欲生，你知道 ${he} 甚至还没把它推进去一半。 ${playerVirgin ? `成为<span class="virginity loss">（不再是）一个${playerAVirgin ? "n anal" : ""}处女</span>对事情没有任何帮助${playerVVirgin && V.PC.vaginaLube === 0 || playerAVirgin ? `, 也没有自然润滑` : ""}. ` : ""}但你已经承诺要 ${him} 而且你不会食言。 ${His} birthday gift won't end until ${he} has ${his} orgasm while inside you.`);
				} else if (playerVirgin) {
					r.push(`${His} slave's ${intruder} <span class="virginity loss">takes your${playerAVirgin ? " anal" : ""} virginity.</span>`);
				}
				r.push(`${He} withdraws a little and enters you again, this time all the way. You are ready to start getting pumped with a good fuck, but the slave remains still, motionless, inside you. You feel ${his} labored breathing quicken. The excitement of ${playerVirgin ? "deflowering" : "sodomizing"} ${his} own ${Master} has been too much for ${him} and ${he} is cumming on the first thrust. You can feel ${his} ${penetrationTool(eventSlave)} throbbing inside you while ${eventSlave.clit > 2 ? `来自${his}的阴dao液体浸湿了你的皮肤` : `${he} 将${his}的精液排入你体内，尽可能深入到${he}所能及的地方`}.`);
				r.push(`一旦 ${he}'s finished with ${his} birthday present, ${he} pulls out, leaving you empty${playerVirgin || eventSlave.clit > 3 || eventSlave.dick > 5 ? ", sore" : ""} and horny. Disappointed, but trying to be gentle, you take ${his} 头，然后把它引向你的裆部。 ${He} understands ${he} must ${V.PC.vagina >= 0 ? `eat your pussy`: "suck your cock"}, and ${he} does. ${He} 已经来了，但你却没来，这是不可容忍的。`);
				r.push(`You cum from ${his} 口交刺激后，你心满意足地回到工作中，知道那个奴隶 <span class="devotion inc">loved the gift you gave ${him}.</span>`);
				eventSlave.devotion += 15;
				eventSlave.trust += 5;
				seX(V.PC, "penetrative", eventSlave, "oral");
			}
			if (playerVVirgin) {
				V.PC.vagina += 1;
				seX(V.PC, "vaginal", eventSlave, "penetrative");
			} else {
				if (playerAVirgin) {
					V.PC.anus += 1;
				}
				seX(V.PC, "anal", eventSlave, "penetrative");
			}
			if (canPenetrate(eventSlave)) {
				tryKnockMeUp(V.PC, 20, playerVVirgin ? 0 : 1, eventSlave);
			}
			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
