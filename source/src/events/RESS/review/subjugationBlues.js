App.Events.RESSSubjugationBlues = class RESSSubjugationBlues extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => FutureSocieties.isActive('FSSubjugationist')
		]; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				hasAnyLegs,
				canTalk,
				s => s.race !== V.arcologies[0].FSSubjugationistRace,
				s => V.week - s.weekAcquired > 1,
				s => V.week - s.weekAcquired < 10,
				s => s.devotion < -20,
				s => s.trust >= -20,
				s => s.health.condition > -20,
				s => s.race === s.origRace,
				s => s.indentureRestrictions < 1,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him, girl
		} = getPronouns(eventSlave);
		const belly = bellyAdjective(eventSlave);
		const timeEnslaved = V.week-eventSlave.weekAcquired;
		const PC = V.PC;
		const FSSubjugationistRace = V.arcologies[0].FSSubjugationistRace;

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		const r = new SpacedTextAccumulator(node);
		r.push(`已经${timeEnslaved}了`);
		if (timeEnslaved > 1) {
			r.push(`weeks`);
		} else {
			r.push(`week`);
		}
		r.push(
			`since you acquired`,
			contextualIntro(PC, eventSlave, true),
			`as your slave. Since then ${he} 一直只会惹麻烦。 ${He} 自你得到她以来，一直不知感恩、叛逆，而且对你格外憎恨 ${him}. ${He} 经常需要被关起来或被迫执行 ${his} assignments, and has little regard for your power or authority. You bring ${him} in for inspection and ${he} 在你抚摸她时，她呜咽着扭动身体抗拒 ${his} ${eventSlave.nipples} nipples,`
		);
		if (eventSlave.belly >= 5000) {
			r.push(`rub ${his} ${belly}`);
			if (eventSlave.bellyPreg >= 3000) {
				r.push(`pregnant`);
			}
			r.push(`belly,`);
		} else if (eventSlave.bellyPreg >= 150) {
			r.push(`感受着${his}新孕肚的弧度，`);
		}
		r.push(`and grope ${his}`);
		if (eventSlave.butt < 2) {
			r.push(`narrow`);
		} else if (eventSlave.butt < 5) {
			r.push(`average`);
		} else if (eventSlave.butt < 8) {
			r.push(`plump`);
		} else {
			r.push(`impressive`);
		}
		r.push(`臀部，冷冷地评估着${his}作为性服务提供者的潜在价值。`);
		if (eventSlave.actualAge < 21) {
			r.push(`${He}非常年轻，只有${eventSlave.actualAge}岁，仍然十分天真。${His}光滑的${eventSlave.skin}肌肤尚未经历${him}今后将要面对的多年无情性虐待。`);
		} else {
			r.push(`${eventSlave.actualAge}岁了，${he}现在本该知道世界是如何运转的，但有些奴隶就是固执得对自己没好处。`);
		}
		r.push(`当然，最终即使是最固执的${girl}也会屈服于你的意志，但你生态建筑独特的社会风俗与现代外科技术的奇迹，提供了一个绝佳机会，可以借此树立一个强有力的典型`);
		if (eventSlave.actualAge < 21) {
			r.push(`young`);
		} else {
			r.push(`obstinate`);
		}
		r.push(`妓女。${He}是${eventSlave.race}，因此不被视为种族上低人一等或遭受极端不公或忽视，但像大多数奴隶特征一样，这可能会改变。`);

		r.toParagraph();
		App.Events.addResponses(node, [
			new App.Events.Result(`通过手术将 ${him} 改造为低等的 ${FSSubjugationistRace} 种族，并让 ${him} 公开亮相`, surgically, (eventSlave.anus === 0 || eventSlave.vagina === 0) ? `此选项将夺走 ${his} 的童贞，并无视 ${his} 的贞洁` : null),
			new App.Events.Result(`今天不做手术，但给${him}一些值得思考的东西`, think),
			new App.Events.Result(`正常管教 ${him}。人为的种族压迫太过分了`, discipline),
		]);

		function surgically() {
			if (FSSubjugationistRace === 0) { // do not remove-- check is for typing assistance
				return;
			}
			const r = new SpacedTextAccumulator();
			r.push(`有些奴隶因不服从可能付出的代价比他们意识到的更大。${eventSlave.slaveName}是${eventSlave.race}，也就是`);
			if (eventSlave.race !== V.arcologies[0].FSSupremacistRace) {
				r.push(`not particularly noteworthy.`);
			} else {
				r.push(`对${him}有利，因为奴役优等种族的${girl}通常不受欢迎。`);
			}
			r.push(`然而，${he}即将明白，${his}的种族外貌并非不可改变，而在你的生态建筑中，这会极大地影响${he}受到的对待。你护送着挣扎的`);
			if (eventSlave.pregKnown === 1 && eventSlave.bellyPreg >= 1500) {
				r.push(`mother-to-be`);
			} else {
				r.push(`${girl}`);
			}
			r.push(`前往手术中心，并指示 ${V.assistant.name} 改变 ${his} 的外貌，使 ${he} 看起来像 ${FSSubjugationistRace}。你这番指示的全部含义`);
			if (eventSlave.intelligence+eventSlave.intelligenceImplant < -15) {
				r.push(`慢慢开始在 ${eventSlave.slaveName} 那张蠢脸上露出恍然大悟的神情`);
			} else {
				r.push(`引发快速反应`);
				if (canSee(eventSlave)) {
					r.push(`从 ${eventSlave.slaveName} 聪慧的眼睛中`);
				} else {
					r.push(`${eventSlave.slaveName}聪慧的脸上`);
				}
			}
			r.push(`而${he}呜咽着恳求你重新考虑，即便${he}已经被绑在手术台上。`);
			r.toParagraph();
			r.push(`等到${he}从麻醉中醒来时，你已经对${his}的永久记录做了必要的篡改，这些记录现在明确表明${he}出生于${FSSubjugationistRace}，因此完全可以被正当地视为如今这个种族低劣的操兽${he}。当然，你的奴隶主同僚和奴隶市场足够精明，会看穿你强加给${him}的篡改，但当你让${him}在公共广场供人使用一天时，普通公民所知道的只是，他们操的那个${girl}不过是个毫无价值的${FSSubjugationistRace}荡妇，只配落得一肚子精液。手术<span class="health dec">对${his}的健康产生了负面影响，</span>但在这个${he}很可能永远不会忘记的漫长一天结束时，${he}已经速成地体会到在你的生态建筑中成为一名${FSSubjugationistRace}奴隶意味着什么，而任何表明${he}出生于${eventSlave.race}的证据都已从${his}的记录中被高效抹去。`);
			if (eventSlave.vagina === 0 || eventSlave.anus === 0) {
				r.push(`<span class="virginity loss">${his} 童贞的一切痕迹都已被毫不客气地剥夺殆尽。</span>`);
			}
			r.push(`这次经历<span class="devotion inc">瓦解了${his}的抵抗，</span>而你为了制服${him}不惜走到如此极端的意愿，<span class="trust dec">极大地增加了${his}对你的恐惧。</span>`);
			eventSlave.devotion += 5;
			eventSlave.trust -= 10;
			eventSlave.anus++;
			seX(eventSlave, "anal", "public", "penetrative", 25);
			seX(eventSlave, "oral", "public", "penetrative", 35);
			if (eventSlave.vagina > -1) {
				eventSlave.vagina++;
				seX(eventSlave, "vaginal", "public", "penetrative", 20);
			}
			knockMeUp(eventSlave, 100, 2, -2);
			cashX(forceNeg(V.surgeryCost), "slaveSurgery", eventSlave);
			surgeryDamage(eventSlave, 20);
			eventSlave.race = FSSubjugationistRace;
			eventSlave.skin = randomRaceSkin(FSSubjugationistRace);
			setEyeColor(eventSlave, randomRaceEye(FSSubjugationistRace));
			eventSlave.hColor = randomRaceHair(FSSubjugationistRace);
			eventSlave.overrideSkin = 1;
			eventSlave.overrideEyeColor = 1;
			eventSlave.overrideHColor = 1;
			r.toParagraph();
			return r.container();
		}

		function think() {
			const r = new SpacedTextAccumulator();
			const {HeU, girlU} = getNonlocalPronouns(V.seeDicks).appendSuffix('U');
			r.push(`你抚摸着${eventSlave.slaveName}的${eventSlave.skin}脸颊，告诉${him}，${he}失去的远比${he}意识到的多。你决定带${him}参观生态建筑，向${him}展示你的意思。你确保要`);
			if (canSee(eventSlave)) {
				r.push(`point out`);
			} else {
				r.push(`explain`);
			}
			r.push(`所有让作为${FSSubjugationistRace}妓女生活在你的摩天大楼中特别的东西。`);
			if (V.dairy > 0) {
				r.push(`在 ${V.dairyName} 里有特别校准的 "${FSSubjugationistRace} 专用" 工业化人类挤奶机，这些机器被设定为最大挤奶效率，完全不顾及奴隶的舒适度。`);
			} else {
				r.push(`这里有隔离的挤奶栏，只有最肮脏和破旧的机器才被保留下来，专门用于肮脏的${FSSubjugationistRace}妓女。`);
			}
			if (V.club > 0) {
				r.push(`在 ${V.clubName} 里有"清洁"水槽，普通的奴隶可以定期去那里清理他们孔洞里的精液，然后再去为更多的市民服务——但这种奢侈对 ${FSSubjugationistRace} 动物来说是禁止的，它们只能在漫长的轮班中，忍受不断增加的精液覆盖在它们毫无价值的身体上。`);
			} else {
				r.push(`公共广场上有"动物fuckers"——一群种族纯粹主义者，他们专门寻找劣等的${FSSubjugationistRace}种族的奴隶，通过极端公开的使用方式虐待他们。`);
			}
			if (V.clinic > 0) {
				r.push(`虽然 ${V.clinicName} 对普通奴隶来说可以用来恢复伤病和一般疾病，但 ${FSSubjugationistRace} 的妓女却不会得到这样的待遇。她们必须自己承受，无论结果如何。`);
				if (eventSlave.ovaries === 1 || eventSlave.mpreg === 1) {
					r.push(`一名在劳作中挣扎的奴隶引起了${his}注意。辅助分娩是一种奢侈；怀孕的${FSSubjugationistRace}妓女在分娩时得不到任何帮助，也不会浪费避孕措施在她们身上。`);
				}
			} else {
				r.push(`当你巡视时，你经过一名筋疲力尽的${FSSubjugationistRace} ${girlU}，正挣扎着分娩。${HeU}只能独自应对这一切，因为医疗护理很少提供给${FSSubjugationistRace}杂种。`);
				if (eventSlave.ovaries === 1 || eventSlave.mpreg === 1) {
					r.push(`对怀孕的亚人来说这很常见，因为她们不值得花避孕的成本。`);
				}
			}
			r.push(`终于`);
			if (V.arcade > 0) {
				r.push(`你把${him}带到${V.arcadeName}身边，然后`);
				if (canSee(eventSlave)) {
					r.push(`让 ${him} 近距离观看`);
				} else {
					r.push(`let ${him} feel`);
				}
				r.push(`用于强行撬开${FSSubjugationistRace} sluts嘴巴的残酷戒指道具，目的是为了持续不断地进行cock-milking。`);
			} else {
				r.push(`你带${him}去到 glory hole 区域，那里有明确的标签标明为奴隶种族保留的孔洞，而${FSSubjugationistRace}的 fuck-holes 会受到 "同情" 的 arcology 公民的 "特别关注"。`);
			}
			r.toParagraph();
			r.push(`起初${eventSlave.slaveName}不明白你为什么给${him}看这些东西，但你很快表明了自己的意思。你解释说，如果${he}不开始接受${his}的角色，你可以轻易改变${his}的外貌，并迫使${him}转而接受一个截然不同的角色。你看到${his}`);
			if (eventSlave.intelligence+eventSlave.intelligenceImplant < -15) {
				r.push(`stupid`);
				if (canSee(eventSlave)) {
					r.push(`eyes`);
				} else {
					r.push(`face`);
				}
				r.push(`终于开始显出理解的迹象`);
			} else {
				r.push(`intelligent`);
				if (canSee(eventSlave)) {
					r.push(`eyes`);
				} else {
					r.push(`face`);
				}
				r.push(`很快明白你在说什么`);
			}
			r.push(`${he}开始无助地呜咽，乞求你不要把${him}变成${FSSubjugationistRace}劣等非人。参观结束时，${he}更清楚地意识到身为奴隶究竟意味着什么。${He}开始明白你对${him},</span>和<span class="trust dec">拥有的<span class="devotion inc">权力${he}，也因此更加畏惧你。</span>`);
			eventSlave.devotion += 5;
			eventSlave.trust -= 10;
			r.toParagraph();
			return r.container();
		}

		function discipline() {
			const r = new SpacedTextAccumulator();
			r.push(`你打量着${eventSlave.slaveName}，${him}身上的某些东西让你重新考虑是否要拿${his}的种族外貌来玩花样。`);
			if (eventSlave.race === V.arcologies[0].FSSupremacistRace) {
				r.push(`也许${his}天生的${eventSlave.race}优越感太过神圣，让你无法做到这种地步。`);
			}
			r.push(`你不会把${him}树立成如此极端的典型。不过，${he}是个不服从的奴隶，不能允许${he}公然违抗你的命令和检查。你`);
			if (eventSlave.belly >= 300000) {
				r.push(`把${him}推到${his}的${belly}肚子上，露出${his}光裸的屁股`);
			} else {
				r.push(`把${him}按在你的膝上，露出${his}光裸的屁股`);
			}
			r.push(`并狠狠地、毫不留情地打${him}的屁股。${He}尖叫着、哀号着、挣扎着，你叫来一个顺从的奴隶帮忙控制住${him}，同时惩罚${his}发红的臀部。你还特意告诉${him}，${he}有多幸运，因为${he}不是那种一文不值的劣等非人${FSSubjugationistRace}婊子，${he}已经算从轻发落了。但你也提醒${him}，还有更糟的主人可以归属，如果${he}继续违抗你的意志，你在把${him}卖出去时会非常挑剔买家。`);
			r.toParagraph();
			r.push(`等你处理完${his}敏感的屁股时，它已经红得发亮，${he}正疼痛地哭喊着、呜咽着。你把${him}打发走了，<span class="devotion inc">稍微削弱了${his}的反抗，</span>又<span class="trust dec">用对${him}来说生活可能糟糕得多的说法吓住了${him}</span>`);
			if (eventSlave.race === V.arcologies[0].FSSupremacistRace) {
				r.push(`如果 ${he} 不是出身于至高种族。`);
			} else {
				r.push(`在一个更不宽容的主人手下。`);
			}
			eventSlave.devotion += 5;
			eventSlave.trust -= 5;
			r.toParagraph();
			return r.container();
		}
	}
};
