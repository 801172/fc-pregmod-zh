// cSpell:ignore Annnnnd

App.Events.SEfctvRemote = class SEfctvRemote extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.FCTV.receiver > 0,
			() => V.FCTV.pcViewership.frequency !== -1,
			() => V.FCTV.pcViewership.count === 0,
			() => V.week > 50,
			() => V.FCTV.remote < 2,
		];
	}

	execute(node) {
		App.UI.StoryCaption.encyclopedia = "FCTV";
		let r = [];

		V.FCTV.remote = 2;

		const tech = GenerateNewSlave(null, {
			minAge: 25, maxAge: 35, ageOverridesPedoMode: 1, race: "nonslave", disableDisability: 1
		});

		tech.devotion = 0;
		tech.trust = 0;
		tech.muscles = 60;
		tech.lips = 35;
		tech.origin = "你因$him作为FCTV技术员时客户服务不佳而将其奴役。";
		tech.career = "an installation technician";
		tech.behavioralFlaw = "arrogant";
		tech.markings = "none";
		tech.hLength = 10;
		tech.eyewear = "glasses";
		tech.clothes = "conservative clothing";
		tech.shoes = "flats";
		setHealth(tech, jsRandom(60, 80));
		if (tech.weight > 130) {
			tech.weight -= 100;
			tech.waist = jsRandom(-10, 50);
		}
		if (tech.dick > 0) {
			tech.boobs = 100;
			tech.butt = 0;
			// slave.hStyle = "messy";
		} else {
			tech.hStyle = "ponytail";
		}

		App.Events.drawEventArt(node, tech);
		const {
			He, His,
			he, his, him, himself
		} = getPronouns(tech);
		const {
			heA
		} = getPronouns(assistant.pronouns().main).appendSuffix("一个");
		r.push(`你上午的日程有空档，决定观看一些`);
		if (S.Concubine) {
			r.push(
				`与你的妾室一起看 FCTV，`,
				App.UI.DOM.makeElement("span", `${S.Concubine.slaveName}.`, ["slave", "name", "simple"])
			);
		} else {
			r.push(`FCTV.`);
		}
		r.push(`你刚开始看一个随机的节目，就收到通知说有人来见你。看起来像是某种技术人员，还带着一台小型实用无人机。摄像头缓缓扫过，露出${his}的衬衫背面，上面用粗大、污秽的字母写着“FCTV SERVICE”。令人作呕。这些人怎么总能挑最糟糕的时间上门？`);
		if (V.assistant.personality > 0) {
			r.push(`你的助手耸了耸肩。你做了个手势，${heA}便让${him}进来了。`);
		} else {
			r.push(`你按下按钮，让${him}进来。`);
		}
		r.push(`这最好值得。`);
		App.Events.addParagraph(node, r);

		r = [];
		r.push(`不一会儿，技术员走进房间，询问你的FCTV产品运行如何。你简短地回答一切都好，`);
		if (V.FCTV.remote === 1) {
			r.push(`尽管你因为不得不自己购买遥控器而恼火，`);
		} else {
			r.push(`尽管你觉得表演的随机性有点烦人，`);
		}
		r.push(`那就请技术人员直接说重点。 ${He} shifts from one foot to the other, and then sheepishly admits that the service comes with a free remote that allows you to change the channels. Incredible! Why didn't you receive one? "It's, uh, 8HGG 公司的政策规定只有在试用期结束后才会发放遥控器。" ${capFirstChar(V.assistant.name)} quietly notifies you that "${He}'s lying. We've had no notification from 8HGG 包括一次探访。这绝对是和上次一样的技术; ${he}'s trying to cover up ${his} mistake on a big contract. <i>They don't know ${he}'s here.</i>"`);
		App.Events.addParagraph(node, r);

		r = [];
		r.push(`${He}撕开新遥控器的包装，将${his}猛地转回你面前，迫不及待地演示着你如何用它来观看任何你想看的节目。这可能是你反制FCTV、掌控局面，甚至获得专属“客户支持”的绝佳机会——那种让你彻底屈服、被彻底玩弄在股掌之间的特殊服务。`);
		App.Events.addParagraph(node, r);

		App.Events.addResponses(node, [new App.Events.Result(`"升级"科技，带来一点羞辱`, upgrade)]);

		function upgrade() {
			const frag = new DocumentFragment();
			let r = [];
			/* set up customer */
			const genParam = {
				minAge: 25, maxAge: 35, ageOverridesPedoMode: 1, race: "nonslave", disableDisability: 1
			};
			const customer = GenerateNewSlave((V.seeDicks > random(1, 99)) ? "XY" : "XX", genParam);
			customer.devotion = 0;
			customer.trust = 0;
			setHealth(customer, jsRandom(60, 80));
			customer.muscles = 60;
			if (customer.weight > 130) {
				customer.weight -= 100;
				customer.waist = random(-10, 50);
			}
			if (customer.dick > 0) {
				customer.dick = 8;
				customer.boobs = 100;
				customer.butt = 0;
				customer.hLength = 10;
				customer.clothes = "spats and a tank top";
			} else {
				customer.boobs = 1000;
				customer.natural.boobs = 1000;
				customer.butt = 3;
				customer.hLength = 30;
				customer.clothes = "sport shorts and a sports bra";
			}

			customer.behavioralFlaw = "arrogant";
			customer.markings = "none";
			customer.shoes = "flats";
			const {
				He2,
				he2, him2, his2, woman2
			} = getPronouns(customer).appendSuffix("2");

			/* set up tech */
			tech.piercing.genitals.weight = 2;
			tech.piercing.genitals.smart = true;
			let backTat;
			if (V.seeDicks === 0) {
				backTat = "clits";
			} else if (V.seeDicks === 100) {
				backTat = "dicks";
			} else {
				backTat = "clits and dicks";
			}
			tech.backTat = `“FCTV SERVICE 献给${backTat}”纹在$his的上背部。`;
			tech.stampTat = "“把那个升级配件塞这里”纹在$his臀部的上方。";
			cashX(forceNeg((V.modCost * 2) + V.SPcost), "slaveMod", tech); // two tats and a smart piercing

			App.Events.refreshEventArt([tech, customer]);

			r.push(`随着对${V.assistant.name}一个几乎察觉不到的信号，${his}无人机嗡鸣着停下并开始坠向地面。在它落地前，一支飞镖击中${him}的脖子。${He}陷入黑暗。`);
			App.Events.addParagraph(frag, r);

			r = [];
			r.push(`当技术人员醒来时，${he}发现${himself}正躺在你的沙发上，而你正看着`);
			if (hasAnyEyes(tech)) {
				r.push(`进入 ${his} ${hasBothEyes(tech) ? "eyes" : "eye"}`);
			} else {
				r.push(`at ${him}`);
			}
			r.push(`忧心忡忡地。${He} 疼痛地皱起眉头，询问发生了什么事。你严肃地告诉 ${him}，${he} 一定工作得非常辛苦，可能脱水了：${he} 昏倒了。${His} 的背部受了很严重的伤，不过除了有些恶心，你的系统报告说 ${he} 应该没事。你鼓励 ${him} 继续补充 ${his} 的水分，然后把 ${him} 的通讯器还给 ${his}，并提到看来 ${he} 要迟到了，因为 ${his} 有另一个约会。${his} 的脸上露出惊慌的表情，技术人员感谢了你，一把抓起 ${his} 的设备，然后和 ${his} 的无人机一起冲出了门。"我很久没看到有那么多债务的人了，除了奴隶之外。" ${V.assistant.name} 说道。"${He} 很幸运能有那份工作。"`);
			App.Events.addParagraph(frag, r);

			r = [];
			r.push(`技术员 ${tech.slaveName} 以 ${he} 能及的最快速度，推开挡在 ${his} 路上的人，挤过人群。在 ${him} 前方，没人太在意，但身后的人群开始窃笑，甚至指指点点。浑然不觉的 ${tech.slaveName} 到达了目的地，停下来喘口气。通过 ${his} 无人机的视角观察，你能看出 ${his} 背部僵硬，${his} 刚才跑得也很不舒服。看到 ${his} 衬衫，你忍不住笑了。${tech.slaveName} 不知道的是，${his} 衬衫的整个背面已被替换成一块手感相似但透明的材料。它清楚地显现出 ${his} ${tech.skin} 肌肤，以及 ${his} 新纹身。和它所替代的那件印字衬衫一样，它也用粗体大写字母写着“FCTV SERVICE”，但下方写着“给 ${backTat} 的”。你摸着你的新电视遥控器，以及另一个专为……<i>其他</i>设备设计的遥控器。`);
			App.Events.addParagraph(frag, r);

			r = [];
			r.push(`门开了，你的一位公民出现了。${tech.slaveName}并不知道，但你已对${his}的日历做了小小的改动。${His}的新客户有一个`);
			if (customer.dick > 0) {
				r.push(`legendarily large dick,`);
			} else {
				r.push(`对肛门的传奇热爱，`);
			}
			r.push(`即使对 ${V.arcologies[0].name} 来说也是如此。这名技师一时放下了 ${his} 的职业伪装，瞥了一眼顾客的`);
			if (customer.dick > 0) {
				r.push(`enormous bulge`);
			} else {
				r.push(`hips`);
			}
			r.push(`然后咽了口口水，把${his}的目光粘在顾客脸上。“你好，我是FCTV的${tech.slaveName}；我来检查一下你的接收器？”`);
			App.Events.addParagraph(frag, r);

			r = [];
			r.push(
				Spoken(customer, `"当然，就在卧室最底层的架子上。"`),
				`随着技术人员向前迈出一步，你按下另一个遥控器上的第一个按钮。技术人员僵住了。你根据自己做过的工作知道，${he}此时会感到一种令人困惑的抽动或嗡鸣感。${His}的智能穿孔安装时加入了一些疼痛阻滞剂，但${his}的触觉应该非常敏锐，甚至因一些局部催情剂而增强。${his}的屁股深处还有一个振动器，粘合剂需要一段时间才会失效。 `
			);
			if (tech.prostate) {
				r.push(`它的嗡鸣应该会直接作用于${his}的前列腺，尽管很轻微。`);
			}
			App.Events.addParagraph(frag, r);

			r = [];
			r.push(
				Spoken(customer, `"你还好吗，${(tech.dick > 0) ? "sir" : "ma'am"}？"`),
				`顾客看起来很担忧。`,
				Spoken(tech, `"没……没什么。"`),
				`技术员回复了。到底发生了什么？${He}走进屋子，跟着顾客往里走。通过无人机你能看到一切，技术员上楼时似乎有点吃力。顾客示意门内，`,
				Spoken(customer, `就在这里面，我说过了，最底层架子。`),
				Spoken(tech, `"Thank you!"`),
				`技术员回应道，你注意到${him}正在打量${his2} `
			);
			if (customer.dick > 0) {
				r.push(`crotch`);
			} else {
				r.push(`hips`);
			}
			r.push(
				`第二次。这一次，${he}迎向${his}位顾客的目光时动作迟缓，眼神中透出一丝犹豫。无人机镜头模糊不清，但你隐约觉得，那双眼睛里正酝酿着某种疑问，仿佛在审视、在试探。当技术人员从${him2}身旁经过，踏入房间的瞬间，你甚至能听见顾客喉间猛然发出的惊呼，像是被什么刺痛了喉咙，气息凌乱，仿佛被某种不可名状的欲望攫住了呼吸。`,
				Spoken(customer, `"Everything OK?"`),
				`${tech.slaveName} 僵硬地转过身问道。`,
				Spoken(tech, `"Uh, sure. Yeah."`),
				`顾客回应着。技师转回身去看电视，顾客则盯着${his}的背。你把无人机移入房间，巧妙地找到一个好角度，然后用遥控器把震动调高了几档。`
			);
			App.Events.addParagraph(frag, r);

			r = [];
			r.push(`${tech.slaveName} 一动不动地站了片刻，显然不清楚发生了什么。${He} 以前从未脱水过，而且脱水肯定总是让人感到发热和头晕。生态建筑的负责人提到过恶心；那是否也涵盖了下面这种奇怪的感觉？${He} 感到……性致勃勃。`);
			App.Events.addParagraph(frag, r);

			r = [];
			r.push(`顾客悄悄把手放在${his}的肩膀上，技师吓得跳了几下`);
			if (V.showInches === 2) {
				r.push(`inches.`);
			} else {
				r.push(`centimeters.`);
			}
			r.push(
				Spoken(customer, `"就像我说的，最底层架子，"`),
				`${he2}在${his}耳边轻声重复。`
			);
			App.Events.addParagraph(frag, r);

			r = [];
			r.push(
				`技师慢慢向地板弯下腰，随着${his}改造过的衬衫往上缩、${his}裤子往下滑，露出了你的第二处改造：一个写着“把那个升级过的包裹塞这里”的后腰纹身。顾客吹了声口哨，瞬间抓了一把臀部。完美！技师试图站起来反对：`,
				Spoken(tech, `"打扰一下 ${(customer.dick > 0) ? "sir" : "ma'am"}，什么……！"`),
				Spoken(customer, `"Hold on, baby,"`),
				`困惑的顾客回答道，而你挑准那一刻按下第三个按钮。`
			);
			App.Events.addParagraph(frag, r);

			r = [];
			r.push(
				`14频道曾令你着迷。多亏了这个笨手笨脚的技术员，你没能经常看到它，但一种立即生效然后迅速消失的催情剂的想法对你来说似乎极其有用。它及时赶到这一刻真是幸运。技术员会感觉到${his}的屁股里的振动器喷出一大股液体，这很难解释。同样难以解释的是如今无可否认的剧烈振动。但当${he}转过${his}的头，你能在摄像头上看到${his}的脸时，显然这一切都不重要了。`,
				Spoken(tech, `"请,"`),
				`此时脸红的技师说道。`,
				Spoken(tech, `"M...mm my ass."`)
			);
			App.Events.addParagraph(frag, r);

			r = [];
			if (customer.dick === 0) {
				r.push(
					Spoken(customer, `"嗯，我不确定我有没有合适的`),
					App.UI.DOM.makeElement("span", Spoken(customer, "'cable'."), "note"),
					`${woman2}露出淫荡的坏笑回答道。`,
					Spoken(customer, `“让我看看能做什么。”`),
					`${he2}拿出的那个超大号肛塞显然是从FCTV购物网买的，但从它还装在盒子里可以看出，${he2}还没鼓起勇气尝试${himself}，也一直没找到别的愿意尝试的人。`
				);
				App.Events.addParagraph(frag, r);

				r = [];
				r.push(
					`这名技师的内心某处显然被塞子的尺寸吓到了，但羞怯片刻之后，${he} 还是迅速褪下 ${his} 裤子并弯下腰。`,
					Spoken(customer, `“现在我想确认遥控器工作正常，所以开始测试吧。”`),
					`弯腰的技术员转过身，开始循环播放色情内容，观看一次又一次的肛交。`,
					Spoken(customer, `"Annnnnd IN!"`),
					`the ${woman2} proclaims. ${He2} slowly grinds the plug home, ridges, bumps, warts and all. The tech winds up with ${his} nose pressed into the box, and ${his} lower back pressed into the TV, ${his} butt unable to go higher (或离入侵者更远！) 然后，伴随着你已见过多次的那一滑，它滑入到位。`);
				App.Events.addParagraph(frag, r);

				r = [];
				r.push(
					Spoken(customer, `“嗯，让我看看。我想我有我自己的遥控器。”`),
					`${woman2} 说道，同时 ${he2} 向后靠在 ${his2} 床上。震动开始了，强得你从自己的套房里都能看到 ${tech.slaveName} 的屁股在颤抖。${woman2} 靠得更后，开始自慰，把 ${his2} 目光从电视上的色情片移到 ${his2} 面前的屁股上。`,
					Spoken(customer, `"Ahh,"`),
					`${he2} 带着一丝恶意说道。`,
					Spoken(customer, `"I think..."`),
					`${he2} stretches,`,
					Spoken(customer, `"我觉得你的盒子需要一个`),
					App.UI.DOM.makeElement("span", Spoken(customer, "'update'."), "note"),
					`这次你有无人机在场，可以看到 ${he2} 按下的按钮，所以你知道它是 "Fluid: All." 你不确定 "all" 是多少，但假阴茎非常巨大，你可以看到技术人员的肚子鼓起来。他们同时达到高潮。`);
			} else {
				r.push(`顾客甚至没有眨一下眼睛。瞬间，两条裤子都褪下， ${he2} 的阴茎插入了里面。起初没有润滑剂，但看着眼前的情景，似乎有某种春药正在渗出并帮助润滑。你希望这对你的市民是安全的。当然，技术员可以被插，而且 ${he} 也是。`);
				App.Events.addParagraph(frag, r);

				r = [];
				r.push(
					Spoken(customer, `"Uh, that`),
					App.UI.DOM.makeElement("span", Spoken(customer, `virgin ass!"`), ["virginity", "loss"]),
					`the customer exclaims.`,
					Spoken(customer, `"看看这个升级套餐怎么样。上次我遇到账单问题时，你们这帮人让我爱塞哪儿塞哪儿。那好。接！着！"`),
					`从他们彼此倒下的方式来看，似乎他们同时达到了高潮。`
				);
			}
			App.Events.addParagraph(frag, r);

			r = [];
			tech.anus = 1;
			seX(tech, "anal", "public", "penetrative");
			r.push(`Time passes...`);
			App.Events.addParagraph(frag, r);

			r = [];
			r.push(`催情剂的药效似乎正在消退，那位技师动了动。${he}坐起身，一脸困惑。该打个电话了。`);
			App.Events.addParagraph(frag, r);

			r = [];
			r.push(`当${he}重新站到你的办公室时，你严肃地向${him}展示了几段视频，说明${his}的行为有多么不专业，以及你对你的公民受到这种对待有多么深感不满。你告诉${him}，你知道${he}当时在上班，也知道${he}不该在这里，绝对不该在${his}背上标着对${his}雇主嘲弄标记的时候被干。${He}开始发抖，并求你帮助${him}。难得电视公司有一次求你帮<i>them</i>。`);
			App.Events.addParagraph(frag, r);

			const contractCost = sexSlaveContractCost();
			const choices = [];
			if (V.cash >= contractCost) {
				choices.push(new App.Events.Result(`Enslave ${him}`, enslave));
				choices.push(new App.Events.Result(`判处 ${him} 在带电视的墙里待一天，然后奴役 ${him}`, stocks));
			} else {
				choices.push(new App.Events.Result(null, null, `付不起奴役所需的 ${cashFormat(contractCost)}`));
			}
			choices.push(new App.Events.Result(`Let ${him} go`, release));
			choices.push(new App.Events.Result(`放${him}走，但公开录像`, releaseFootage));

			App.Events.addResponses(frag, choices);

			return frag;

			function enslave() {
				const frag = new DocumentFragment();
				let r = [];
				cashX(forceNeg(contractCost), "slaveTransfer", tech);
				r.push(`${tech.slaveName}知道${he}走投无路。${he}抽泣着服从了这一流程。`);
				r.push(App.UI.newSlaveIntro(tech));

				App.Events.addParagraph(frag, r);
				return frag;
			}

			function stocks() {
				const frag = new DocumentFragment();
				let r = [];
				cashX(forceNeg(contractCost), "slaveTransfer", tech);

				r.push(
					`对FCTV客服感到恼火的人不可能只有你一个。你很快让${him}弯下腰，把${his}上半身嵌进墙里，而${his}下半身连同${his}那个“把升级套餐塞这儿”的浪荡纹身一起暴露在整个生态建筑面前。${his}屁股上方的一块大显示器确保${his}表情的每个细节都一览无余，而催情剂确保这些表情足够有趣。在这个破败的世界里，等待技术支持很久是常事，但即便如此，消息传开后排起的队伍还是相当惊人。${He}在墙里度过了折磨人的一天，随后被拖去奴役，某种程度上`,
					App.UI.DOM.makeElement("span", "the worse for wear", ["health", "dec"]),
					`and`,
					App.UI.DOM.makeElement("span", "acting oddly", ["flaw", "gain"]),
					`由于${his}的折磨，${his}全身布满淤青，精液从${his}处渗出。`,
					App.UI.DOM.makeElement("span", "loosened", ["virginity", "loss"])
				);
				if (tech.vagina > -1) {
					r.push(
						`anus and`,
						App.UI.DOM.makeElement("span", "fucked-out", ["virginity", "loss"]),
						`小穴。`
					);
				} else {
					r.push(`肛门。`);
				}

				healthDamage(tech, 10);
				tech.behavioralFlaw = "odd";
				tech.sexualFlaw = "hates penetration";
				tech.anus = 2;
				const fuckCount = random(20, 35);
				seX(tech, "anal", "public", "penetrative", fuckCount);
				if (tech.vagina > -1) {
					if (tech.vagina < 2) {
						tech.vagina = 2;
					}
					if (isFertile(tech) && tech.eggType === "human") {
						r.push(knockMeUp(tech, 40, 2, -2));
					}
					seX(tech, "vaginal", "public", "penetrative", fuckCount * 2);
				}

				r.push(
					`The public`,
					App.UI.DOM.makeElement("span", "enjoys the fun.", ["reputation", "inc"])
				);
				if (V.FCTV.receiver < 3) {
					r.push(`挫败感得到释放后，他们似乎也更可能观看 FCTV。`);
					V.FCTV.receiver++;
				}
				repX(500, "event", tech);
				V.arcologies[0].prosperity += 2;
				r.push(App.UI.newSlaveIntro(tech));
				App.Events.addParagraph(frag, r);
				return frag;
			}

			function release() {
				return `你觉得自己今天玩得尽兴，已经值回票价，便打发走了那个技师。${He} 先是一瞬间难以置信，随后感激不尽。${He} 以 ${he} 能及的最快速度一瘸一拐地走出房间，每走一步都漏出一点液体。可 ${he} 一离开，你就立刻想起了那根振动棒。算了，它迟早会自己松脱，而且你还有的是。说到底，这买卖公平——一个被遗忘的小科技产品换另一个。`;
			}

			function releaseFootage() {
				const frag = new DocumentFragment();
				let r = [];
				r.push(`你很清楚，在`);
				if (FutureSocieties.isActive('FSRomanRevivalist')) {
					r.push(`Roman days,`);
				} else if (FutureSocieties.isActive('FSNeoImperialist')) {
					r.push(`the Dark Ages,`);
				} else if (FutureSocieties.isActive('FSAztecRevivalist')) {
					r.push(`Aztec days,`);
				} else if (FutureSocieties.isActive('FSEgyptianRevivalist')) {
					r.push(`Ancient Egypt,`);
				} else if (FutureSocieties.isActive('FSEdoRevivalist')) {
					r.push(`the Edo period,`);
				} else if (FutureSocieties.isActive('FSArabianRevivalist')) {
					r.push(`the Caliphates,`);
				} else if (FutureSocieties.isActive('FSChineseRevivalist')) {
					r.push(`imperial China,`);
				} else if (FutureSocieties.isActive('FSAntebellumRevivalist')) {
					r.push(`the Antebellum days,`);
				} else {
					r.push(`ancient times,`);
				}
				r.push(`流放是最严厉的惩罚。你让${him}知道你不打算帮助${him}。事实上，你打算在网上发布${his}丑闻行为的视频。当${his}双膝发抖时，你再次给${him}看经过轻微篡改的视频：${him}急切地接受${his}纹身；然后是未经篡改的视频：${him}正享受${his}的“客户服务”。你怀疑8HGG公司是否会乐见${his}对该品牌的热情。但这不是你的问题。那名技术人员一边求饶，一边在地板上留下一小串液体，你的无人机把${him}抬了出去。一架较小的无人机跟随其后清理污渍。门关上时，你把奴隶遥控器调到最大，然后在垃圾桶上方把它掰成两半。`);

				App.Events.addParagraph(frag, r);
				return frag;
			}
		}
	}
};
