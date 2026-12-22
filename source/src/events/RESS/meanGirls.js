// cSpell:ignore fugly

App.Events.RESSMeanGirls = class RESSMeanGirls extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => !FutureSocieties.isActive('FSDegradationist'),
			() => V.arcologyUpgrade.drones === 1,
		];
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				s => s.assignment === Job.PUBLIC,
				hasAnyArms,
				canStand,
				canHear,
				s => s.boobs > 600,
				s => s.fetishKnown === 1,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, His, his, him, girl, himself
		} = getPronouns(eventSlave);
		const {hisA, heA, HeA} = getPronouns(assistant.pronouns().main).appendSuffix('A');

		let artDiv = document.createElement("div"); // named container so we can replace it later
		node.appendChild(artDiv);

		function makeSlave() {
			const slave = GenerateNewSlave("XX", {
				minAge: 16,
				maxAge: 19,
				ageOverridesPedoMode: 1,
				nationality: "American",
				race: "nonslave",
				disableDisability: 1,
			});
			slave.origin = `你奴役了$him，因为其在${he}为公众服务时虐待了${eventSlave.slaveName}。`;
			slave.career = "a student";
			slave.markings = "none";
			slave.weight = -20;
			slave.devotion = random(-80, -60);
			slave.trust = random(-20, -10);
			slave.muscles = random(0, 15);
			slave.boobsImplant = 200 * random(0, 3);
			slave.boobs += slave.boobsImplant;
			slave.boobsImplantType = "normal";
			slave.buttImplant = random(0, 2);
			slave.butt += slave.buttImplant;
			slave.buttImplantType = "normal";
			slave.butt += 1;
			slave.vagina = random(1, 2);
			slave.anus = 1;
			slave.face = random(20, 60);
			setHealth(slave, jsRandom(30, 50), 0, 0, 0, 0);
			slave.attrXY = random(60, 90);
			slave.attrXX = random(10, 20);
			slave.behavioralFlaw = either("arrogant", "bitchy");
			slave.clothes = either("一条迷你裙", "一件T恤和牛仔裤", "保守服装", "穿着短裤和T恤");
			return slave;
		}
		const newSlaves = [makeSlave(), makeSlave(), makeSlave()];
		const {He2, his2, him2, he2} = getPronouns(newSlaves[0]).appendSuffix('2');
		const {He3, his3} = getPronouns(newSlaves[1]).appendSuffix('3');
		App.Events.drawEventArt(artDiv, [eventSlave, ...newSlaves]);

		let r = [];
		r.push(`一天晚上，${V.assistant.name} 打断了你的`);
		if (V.assistant.personality > 0) {
			r.push(`工作，${hisA} ${V.assistant.appearance} 头像一反常态地阴沉。`);
			r.push(`“${properMaster()}，”${heA}说，“一群游客正在给`);
			r.push(contextualIntro(V.PC, eventSlave, true));
			r.push(`一段糟糕的时光。”你还没来得及问为什么安保无人机没有处理情况，${heA}继续说道，“它们并没有在身体上虐待${him}什么的。但是，你看。”${HeA}`);
		} else {
			r.push(`工作，宣布有一群到访弧城的访客正在辱骂`);
			r.push(App.UI.DOM.combineNodes(contextualIntro(V.PC, eventSlave, true), "."));
			r.push(`你还没来得及问${heA}为什么拿这事烦你，${heA}就继续说道：“可能存在一个奴役机会，”并且`);
		}
		r.push(`调出了一段视频画面。`);
		App.Events.addParagraph(node, r);
		r = [];

		r.push(`${eventSlave.slaveName}正在干${his}的活，站在生态建筑中这个深夜时段依然繁忙的区域，`);
		if (eventSlave.energy > 95) {
			r.push(`eagerly`);
		} else if (eventSlave.devotion > 95) {
			r.push(`diligently`);
		} else if (eventSlave.devotion > 20) {
			r.push(`obediently`);
		} else {
			r.push(`reluctantly`);
		}
		r.push(`炫耀${his}`);
		if (eventSlave.bellyPreg >= 1500) {
			r.push(`pregnant`);
		} else if (eventSlave.bellyImplant >= 1500) {
			r.push(`gravid`);
		} else if (eventSlave.bellyFluid >= 1500) {
			r.push(`bloated`);
		}
		if (App.Data.clothes.get(eventSlave.clothes).exposure >= 4) {
			r.push(`裸体`);
		} else {
			r.push(`身体处于 ${his} ${App.Data.clothes.get(eventSlave.clothes).name.toLowerCase()}`);
		}
		r.push(`和路过的行人调情。或者，如果${he}没有被一群敌对的女孩包围的话，${he}本来会这么做。她们显然喝醉了，富有，肤浅，正在度假，她们快速而尖锐的抱怨清楚地表明了原因。`);
		App.Events.addParagraph(node, r);
		r = [];

		r.push(Spoken(newSlaves[2], `"你他妈为什么这么说？我们不是女同性恋，"`), `一个人说。`);
		App.Events.addParagraph(node, r);
		r = [];

		r.push(Spoken(newSlaves[1], `"你真他妈恶心，"`), `另一个人说。`, Spoken(newSlaves[1], `“噫，恶心。就算是免费的，我们他妈的凭什么让你碰我们？”`));
		App.Events.addParagraph(node, r);
		r = [];

		if (eventSlave.bellyPreg >= 750000) {
			r.push(Spoken(newSlaves[0], `"天啊，${he}要爆炸了！婊子会一直fuck直到${his}的肚子爆开，还会继续fuck。"`));
		} else if (eventSlave.belly >= 750000) {
			r.push(Spoken(newSlaves[0], `"那肚子真恶心，${he}到底做了什么？跟大象交配了？"`));
		} else if (eventSlave.boobs > 25000) {
			r.push(Spoken(newSlaves[0], `"那些乳房真恶心；看看 ${him} 挣扎的样子，"`));
		} else if (eventSlave.bellyPreg >= 450000) {
			r.push(Spoken(newSlaves[0], `"真是个荡妇！我打赌弧形建筑里的每个人都有孩子在${him}的肚子里，"`));
		} else if (eventSlave.belly >= 450000) {
			r.push(Spoken(newSlaves[0], `"那个肚子真恶心；那是什么，马吗？"`));
		} else if (eventSlave.weight > 190) {
			r.push(Spoken(newSlaves[0], `"我以前从没见过有人 <i>那么</i>胖。知道自己像头鲸鱼一样，你怎么还能心安理得？"`));
		} else if (eventSlave.butt > 10) {
			r.push(Spoken(newSlaves[0], `"那个屁股真恶心；看看有多胖，"`));
		} else if (eventSlave.bellyFluid >= 5000) {
			r.push(Spoken(newSlaves[0], `"看看那个肚子！等等，是我一个人觉得它在晃动吗？天啊！${He}一定喝下了好几加仑的精液，""`));
		} else if (eventSlave.clit >= 3) {
			r.push(Spoken(newSlaves[0], `"天啊！那不是阴茎，那是一种怪异的阴蒂。"`));
		} else if (eventSlave.boobs > 5000) {
			r.push(Spoken(newSlaves[0], `"那些乳房真恶心，"`));
		} else if (eventSlave.belly >= 150000) {
			r.push(Spoken(newSlaves[0], `“天哪，我不知道原来${girl}能让<i>那样</i>怀孕，”`));
		} else if (eventSlave.dick > 6) {
			r.push(Spoken(newSlaves[0], `"那根鸡巴真恶心，"`));
		} else if (eventSlave.weight > 130) {
			r.push(Spoken(newSlaves[0], `“真是头母牛；你怎么能为自己是这么个肥婆而这么自豪？”`));
		} else if (eventSlave.intelligence+eventSlave.intelligenceImplant < -15) {
			r.push(Spoken(newSlaves[0], `"${He}'s retarded,"`));
		} else if (eventSlave.lips > 40) {
			r.push(Spoken(newSlaves[0], `"那对嘴唇让 ${him} 看起来像卡通人物，"`));
		} else if (eventSlave.belly >= 1500) {
			r.push(Spoken(newSlaves[0], `"看看那个肚子；我敢打赌${he}甚至不知道这是谁的，"`));
		} else if (eventSlave.dick > 3) {
			r.push(Spoken(newSlaves[0], `"我敢打赌 ${he} 从来没机会把那东西插进任何人身体里，"`));
		} else if (eventSlave.anus > 2) {
			r.push(Spoken(newSlaves[0], `"我靠，我从这儿都能看到${his}的屁眼，"`));
		} else if (eventSlave.dick > 0) {
			r.push(Spoken(newSlaves[0], `"哦，看，${he}有个可怜的小鸡巴，"`));
		} else if (eventSlave.visualAge > 30) {
			r.push(Spoken(newSlaves[0], `“什么又老又丑的贱货。”`));
		} else if (eventSlave.weight > 30) {
			r.push(Spoken(newSlaves[0], `"真是头肥猪，那样炫耀 ${his} 的肚子，"`));
		} else if (eventSlave.face < 10) {
			r.push(Spoken(newSlaves[0], `"真是个丑陋的妓女，"`));
		} else {
			r.push(Spoken(newSlaves[0], `"真是个肮脏的妓女，"`));
		}
		r.push(`第三个人说。`, Spoken(newSlaves[0], `“难怪没人愿意花钱和你做爱。我敢打赌，你主人把你扔到这儿是因为他讨厌你。”`));

		App.Events.addParagraph(node, r);
		App.Events.addResponses(node, [
			new App.Events.Result(`容忍言语辱骂是公职人员工作的一部分`, verbal),
			new App.Events.Result(`把他们全部奴役`, enslave, `此选项将花费${cashFormat(25000)}`),
		]);

		function verbal() {
			r = [];

			r.push(`你告诉私人助理，你根本不想采取任何行动。如果你每次都要为那些市民对正在执行公务的奴隶辱骂、吐口水甚至动手而耿耿于怀，那你这辈子就只能整天盯着这些肮脏的场面发呆了。唯一让你觉得还有一点意思的，就是那些漂亮女孩或许能卖个好价钱——但别傻了，她们的家人肯定有钱有势，想把她们抓来当奴隶，光是收买和威胁就得花一大笔钱，还得冒被报复的风险。至于 ${eventSlave.slaveName}，${he} 根本就没怎么放在心上。`);
			if (eventSlave.energy > 95) {
				r.push(`${He}如此性欲旺盛，以至于${his}的注意力全被${his}那持续而压迫性的发泄需求占据，琐碎的侮辱根本无法与之竞争。`);
			} else if (eventSlave.trust > 95 && eventSlave.devotion >= -20) {
				r.push(`${He}确信${he}是个好奴隶，不管一些来自穹顶城外的访客怎么说。`);
			} else if (eventSlave.trust > 95) {
				r.push(`这只会给 ${him} 更多与你作对的理由。`);
			} else if (eventSlave.devotion > 20) {
				r.push(`${He} 告诉 ${himself} 他们错了，然后继续。`);
			} else {
				r.push(`这个不快乐的奴隶又不是没对${himself}说过更糟糕的事。`);
			}
			return r;
		}

		function enslave() {
			const frag = document.createDocumentFragment();
			r = [];

			$(artDiv).empty();
			App.Events.drawEventArt(artDiv, [eventSlave, ...newSlaves], [eventSlave.clothes, "no clothing", "no clothing", "no clothing"]);
			for (const slave of newSlaves) {
				newSlave(slave);
				cashX(forceNeg(8333), "slaveTransfer", slave);
			}

			r.push(`你一把抓起平板，冲出办公室，疯狂地敲击着屏幕，竭尽全力地使用${V.assistant.name}的每一个功能。这些贱人竟然敢冒犯你，你立刻在脑海中构思出一个完美的复仇计划。等你抵达那个地方时，${eventSlave.slaveName}正被一群傲慢、醉醺醺的女巫讥讽着，而原本在那个弧形建筑大厅里的人，不知为何都神秘地收到了紧急信息，一个个消失得无影无踪。${eventSlave.slaveName}`);
			if (canSee(eventSlave)) {
				r.push(`看到你走近，便盯着你，`);
			} else {
				r.push(`认出你这位支配者的脚步声正在靠近，便转身面向你，`);
			}
			r.push(`${his}突然投来锐利的目光，让你那些卑劣的小客人们注意到了你的存在。其中一人试图对这位不速之客酝酿一句辱骂，但${his2}的一位朋友戳了戳${him2}的腰侧，在${his2}耳边低语了几句，${he2}便安静下来，睁大眼睛盯着你。`);
			if (V.PC.title !== 1) {
				r.push(`${He2}随即畏缩了一下，明显意识到你很可能已经知道${he2}称呼${eventSlave.slaveName}的主人${his}为“主人”。不知为何，既然你站在这里，尽管浑身透着女性气质，却毫不费力地掌控着整个空间，这个失误对${him2}来说似乎变得重要起来。`);
			}
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`你默默地将平板电脑推到他们面前，屏幕上播放着三个人乘坐公共 VTOL 交通工具前往附近另一座弧形建筑的监控录像。时间戳清晰地显示，这是三十分钟后的事。画面切换，他们正赤裸着上身，在那座弧形建筑的夜总会里疯狂地跳舞，汗水顺着他们的胸膛滑落，酒液泼洒在彼此的脸上，混合着体液与酒精的气味在空气中弥漫。你清了清嗓子，目光冷酷地盯着他们，将他们的注意力从那伪造的录像上拉回来，语气低沉而缓慢地列举着其他证据——车票、身份检查记录、生物识别信息——这些都将成为铁证，证明他们早已离开了你的弧形建筑，并在消失之前，曾毫无顾忌地造访过另外两个地方。其中一个人试图用 ${his2} 父亲的名义威胁你，语气中带着一丝软弱与恐惧，但你只是冷冷地盯着 ${him2}，语气毫不留情地告诉他们，如果他真敢迈出那一步，他将面对的不是他的父亲，而是彻底的毁灭。`);
			App.Events.addParagraph(frag, r);
			r = [];

			r.push(Spoken(newSlaves[1], `“我们不该来这里的，”`), `其中一人麻木地说道。${He3}错在，如果他们没有得罪你，本来根本不会遇到任何麻烦；但说对了一点，就是在这里，他们彻底将自己交到你的手中，任你处置。如果这件事被广泛传播，游客绝不会踏足此地，但幸运的是，你成功地将这一切隐藏了起来。他们开始抽泣，眼泪顺着脸颊滑落，紧接着跪倒在地，颤抖着哀求宽恕，声音哽咽而绝望。最终，无人机缓缓靠近，冰冷的机械臂将他们裹入透明的袋子中，伴随着一阵令人作呕的吸力，将他们拖走，消失在空气中。`);

			App.Events.addParagraph(frag, r);
			App.Events.addResponses(frag, [
				new App.Events.Result(`让你的公仆报复他们`, revenge),
			]);
			return frag;

			function revenge() {
				const frag2 = document.createDocumentFragment();
				r = [];

				r.push(`尽管她们自己不知道，你新捕获的这三个人逃过了通常那种进入你性奴生活的入门安排。为了确保她们的命运被充分掩盖，你把她们关押了一段时间。在那之后，你的奴隶通常会经历的美化改造将彻底消除她们被认出的可能性，即使是在执行公职时也一样。不过，这并不意味着她们的日子好过。你委派${eventSlave.slaveName}去调教她们，让${him}可以在${he}想要的时候探望她们中的任何一个，并任由${he}随意对待她们。`);
				if ((eventSlave.energy > 95) || (eventSlave.devotion > 50)) {
					r.push(`${He} 着手处理任务`);
					if (eventSlave.energy > 95) {
						r.push(`急切地，视其为满足 ${his} 欲望的机会`);
					} else {
						r.push(`尽职尽责地，把这视为${his}责任——为你把他们好好调教驯服`);
					}
					r.push(`顺便也为了报点小仇。`);
					switch (eventSlave.fetish) {
						case "submissive":
							r.push(`${He}是个顺从者，但这其实意味着，只要${he}认真投入，${he}就能装出像样的支配者模样。${He}当然清楚怎样才奏效，哪怕是从被支配的那一方得来的经验。那些昔日的大小姐必须亲吻${his}的脚，字面意义上的。`);
							break;
						case "cumslut":
							r.push(`作为精液荡妇，${he}看到别人喝下精液也能获得相当大的乐趣。在这种情况下，${he}很享受强迫那些昔日的富家女咽下数升这种东西。`);
							break;
						case "humiliation":
							r.push(`${He}不能公开羞辱她们，因为那会破坏将她们隔离直到线索彻底冷却的全部目的。对她们来说不幸的是，这并不能阻止${him}让她们互相羞辱，而${he}强迫她们在其他人观看时对${him}进行各种性行为。`);
							seX(newSlaves[0], "oral", eventSlave, "penetrative", 10);
							seX(newSlaves[1], "oral", eventSlave, "penetrative", 10);
							seX(newSlaves[2], "oral", eventSlave, "penetrative", 10);
							V.oralTotal += 30;
							break;
						case "buttslut":
							r.push(`${He} 一心只想着肛交，所以 ${he} 肛交他们，享受他们抽泣着道歉，而 ${he}`);
							if (canPenetrate(eventSlave)) {
								r.push(`用 ${his} 的精液填满他们的肛门。`);
							} else {
								r.push(`在他们身上使用 strapon。`);
							}
							seX(newSlaves[0], "anal", eventSlave, "penetrative", 10);
							seX(newSlaves[1], "anal", eventSlave, "penetrative", 10);
							seX(newSlaves[2], "anal", eventSlave, "penetrative", 10);
							break;
						case "boobs":
							r.push(`${He} 强迫他们`);
							if (eventSlave.nipples === "fuckable") {
								r.push(`舔 ${his} 的乳头，`);
							} else if (eventSlave.lactation > 0) {
								r.push(`来自${him}的护士，`);
							} else {
								r.push(`吸吮${his}的乳头直到${he}达到高潮，`);
							}
							r.push(`主要是因为${he}多么享受这种感觉，但也因为它带来的厌恶感。`);
							seX(newSlaves[0], "oral", eventSlave, "mammary", 10);
							seX(newSlaves[1], "oral", eventSlave, "mammary", 10);
							seX(newSlaves[2], "oral", eventSlave, "mammary", 10);
							if (eventSlave.lactation > 0) {
								eventSlave.lactationDuration = 2;
								eventSlave.boobs -= eventSlave.boobsMilk;
								eventSlave.boobsMilk = 0;
							} else {
								r.push(induceLactation(eventSlave, 5));
							}
							break;
						case "pregnancy":
							r.push(`${He}没有让他们怀孕的许可，但他们不知道这一点，而${he}无耻地撒谎。`);
							if (canPenetrate(eventSlave)) {
								r.push(`他们恳求${him}不要在他们体内射精，但${he}还是照做了，`);
							} else {
								r.push(`${He}使用带有储精装置的 strapon 来将精液注入其中，`);
							}
							r.push(`而它们每天晚上都哭着入睡。`);
							seX(newSlaves[0], "vaginal", eventSlave, "penetrative", 10);
							seX(newSlaves[1], "vaginal", eventSlave, "penetrative", 10);
							seX(newSlaves[2], "vaginal", eventSlave, "penetrative", 10);
							break;
						case "dom":
							r.push(`${He}珍惜主导的机会，并充分利用它。与其做些普通的事情，比如强迫他们与${him}发生性关系，${he}强迫他们互相交配，用皮鞭抽打他们犹豫的屁股，直到他们一边流着口水和泪水，一边用沾满精液的舌头疯狂舔舐彼此的阴茎和肛门。`);
							seX(newSlaves[0], "oral", eventSlave, "penetrative", 20);
							seX(newSlaves[1], "oral", eventSlave, "penetrative", 20);
							seX(newSlaves[2], "oral", eventSlave, "penetrative", 20);
							break;
						case "sadist":
							r.push(`对${him}而言，眼泪不是手段，而是目的。${He}贪婪地榨取它们，享受着被`);
							if (eventSlave.dick > 0) {
								r.push(`被吸吮`);
							} else if (eventSlave.vagina === -1) {
								r.push(`rimmed`);
							} else {
								r.push(`被舔`);
							}
							r.push(`在一位哭泣的富婆的陪伴下，而 ${he} 强迫另一位去打 ${his3} 朋友的阴道。`);
							seX(newSlaves[0], "oral", eventSlave, "penetrative", 20);
							seX(newSlaves[1], "oral", eventSlave, "penetrative", 20);
							seX(newSlaves[2], "oral", eventSlave, "penetrative", 20);
							break;
						case "masochist":
							r.push(`作为一个受虐狂，${he}自然倾向于成为接受者，但在这个案例中，${he}为了正义而破例。${he}对${his}受害者的痛苦感同身受，因为${he}深知痛苦如同恋人一般，以令人难以忍受的高潮施加痛苦，却不会留下任何伤痕。`);
							break;
					}
					r.push(`这段可怕的经历对你的新奴隶来说无疑<span class="trust dec">很有教育意义</span>，而${eventSlave.slaveName} <span class="devotion inc">非常满意。</span> 忍受侮辱是公共奴隶的本分，但能有机会把${his}积压的怨气发泄在几个活该的对象身上，对${him}而言是一项<span class="trust inc">建立信任</span>的练习。看来他们的侮辱确实让${him}很不痛快。`);
					newSlaves[0].trust -= 4;
					newSlaves[1].trust -= 4;
					newSlaves[2].trust -= 4;
					eventSlave.devotion += 5;
					eventSlave.trust += 5;
				} else {
					r.push(`${He}服从了，但还没有深陷性奴役到让${he}愿意真正把${himself}投入这项任务的地步。不过，${His}的到访已经足够可怕了。仅仅看到自己很可能迎来的未来映照在${him}身上，通常就足以让你的新奴隶们哭着睡去。`);
				}
				App.Events.addParagraph(frag2, r);
				return frag2;
			}
		}
	}
};
