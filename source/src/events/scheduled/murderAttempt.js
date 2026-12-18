App.Events.MurderAttempt = class MurderAttempt extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.plot === 1,
			() => App.Events.effectiveWeek() >= V.murderAttemptWeek
		];
	}

	execute(node) {
		// setup next time, 2-4 months
		V.murderAttemptWeek = V.week + 26 + Math.floor(Math.random() * 26);
		// disable Continue
		V.nextButton = " ";
		const perceptiveCareers = ["escort", "gang", "hoodlum", "mercenary", "prostitute", "street urchin"];
		// event unique
		const variation = jsEither(["trade", "slave", "drug", "military"]);
		let isSincere = Math.random() > 0.6;
		// actual deals can only trigger once
		if (isSincere) {
			switch (variation) {
				case "trade":
					isSincere = V.illegalDeals.trade === 0;
					break;
				case "slave":
					isSincere = V.illegalDeals.slave === 0;
					break;
				case "drug":
					isSincere = V.illegalDeals.menialDrug === 0;
					break;
				case "military":
					isSincere = V.illegalDeals.military === 0;
					break;
			}
		}
		const companyName = ["RealTec", "Horizons Unlimited", "Dix Trade", "TA Technology"].random() + ["", " Inc."].random();
		const {he, He, his, him, woman, himself} = getPronouns((FutureSocieties.isActive('FSGenderFundamentalist') || V.seeDicks > random(0, 99))
			? {pronoun: App.Data.Pronouns.Kind.male} : {pronoun: App.Data.Pronouns.Kind.female});
		const {womanPC} = getPronouns(V.PC).appendSuffix("PC");

		intro(node);

		function perceptionChance() {
			return (perceptiveCareers.includes(V.PC.career) || V.PC.skill.warfare >= 60 || V.PC.skill.slaving >= 60 || V.PC.skill.medicine >= 60);
		}

		function intro(fragment) {
			const r = [];
			r.push(`按照惯例，你正在从每天塞满收件箱的大量信息中筛选${V.assistant.name}标记为相关的消息。`);
			r.push(`其中一项是来自一家名为${companyName}的公司的请求，希望进行私人会面，以提出某种`);
			switch (variation) {
				case "trade":
					r.push("business venture.");
					break;
				case "slave":
					r.push("unique slave trade.");
					break;
				case "drug":
					r.push("新药的交易。");
					break;
				case "military":
					r.push("military endeavor.");
					break;
			}
			r.push("尽管他们对这一商业机会的细节说得极为含糊，但他们拥有来自多家信誉良好的企业的推荐，这些企业位于");
			switch (variation) {
				case "trade":
					r.push("trading");
					break;
				case "slave":
					r.push("arcology");
					break;
				case "drug":
					r.push("medical");
					break;
				case "military":
					r.push("military");
					break;
			}
			r.push("以及奴隶产业。其中一些以经常经营不太合法的生意而闻名，因此信息缺失可能只是他们想与不光彩的交易撇清关系，也可能意味着某种虽有些肮脏却真正有利可图的东西。");
			App.Events.addParagraph(fragment, r);

			let yesText;
			let noText;
			switch (variation) {
				case "trade":
					yesText = "新生意总是好的";
					noText = "profitable business venture";
					break;
				case "slave":
					yesText = "独特的奴隶总是很有趣";
					noText = "special slave";
					break;
				case "drug":
					yesText = "公众无法获得的特殊药物总是很有趣";
					noText = "new drug";
					break;
				case "military":
					yesText = "能为你的雇佣兵找到有利可图的用途总是好事";
					noText = "profitable military venture";
					break;
			}
			App.Events.addResponses(fragment, [
				new App.Events.Result(`${yesText}；邀请他们参加私人会面`, invite),
				new App.Events.Result(`你不会把时间浪费在像“${noText}”这样含糊的事情上`, endEvent)
			]);
		}

		function invite() {
			const fragment = document.createDocumentFragment();

			let r = [];
			r.push(`${capFirstChar(V.assistant.name)}安排几天后在您的私人办公室会面；这有些反常，因为这类会面通常在更中立但安全性较低的地点进行，不过${companyName}坚持如此。`);
			if (["capitalist", "engineer", "escort", "mercenary", "recruit", "slave overseer", "slaver"].includes(V.PC.career)) {
				r.push("你应该为任何情况做好准备；以防万一出岔子，有备无患。");
			} else {
				r.push("你其实没什么可抱怨的；这对你来说更轻松，而且如果什么也没成，也更便宜。");
			}
			App.Events.addParagraph(fragment, r);

			r = [];
			r.push(`到了会面的时候，一名${woman}来到顶层公寓的入口处，在你通过显示器观看${him}时，你的一名奴隶将其护送至你的办公室。这位${woman}相貌明显平平无奇，仿佛你把所有本职工作做得不错、却并未出类拔萃的商人凑在一起，取出了完美的平均值。如此竭力显得平庸的人，必定绝非平庸之辈。`);
			App.Events.addParagraph(fragment, r);

			// determines type of deal
			r = [];
			r.push(`一旦${he}到达你的办公室，简短问候后你便安顿下来，让${him}开始`);
			switch (variation) {
				case "trade":
				case "military":
					r.push("向你展示他们的计划。");
					break;
				case "slave":
					r.push("解释他们奴隶的独特之处。");
					break;
				case "drug":
					r.push("向你展示他们新药的效力。");
					break;
			}

			// Determines if the guard will stay in room
			if (S.Bodyguard) {
				const {HeBG} = getPronouns(S.Bodyguard).appendSuffix("BG");
				r.push(`不过在取得任何进展之前，${he}打断了${himself}，朝你的保镖示意。`);
				r.push(`"抱歉，这话只该让你听到，能请你的保镖出去一下吗？"`);
				App.Events.addParagraph(fragment, r);

				App.Events.addResponses(fragment, [
					new App.Events.Result(`因提出这样的要求而下令 ${him} 离开`, sentOutRoute),
					new App.Events.Result(`${S.Bodyguard.slaveName} 与你形影不离，事事相伴。${HeBG} 留下`, bgStaysRoute),
					new App.Events.Result(`这最好值得。命令 ${S.Bodyguard.slaveName} 离开`, bgLeavesRoute)
				]);
			} else {
				noSlaveRoute(fragment, r, false);
			}

			return fragment;
		}

		function LocalGameOverCall(fragment, paragraphStart) {
			App.Events.addParagraph(fragment, paragraphStart);
			App.Events.LocalGameOver(fragment);
		}

		/**
		 * @param {DocumentFragment} fragment
		 * @param {Array<string>} paragraphStart
		 * @param {boolean} slaveLeft only relevant for murder attempt
		 */
		function noSlaveRoute(fragment, paragraphStart, slaveLeft) {
			if (isSincere) {
				sincereProposal(fragment, paragraphStart);
			} else {
				notSincere(fragment, paragraphStart, slaveLeft);
			}
		}

		//  They were not sincere and try to kill the player
		function notSincere(fragment, paragraphStart, slaveLeft){
			paragraphStart.push(`接下来的几个小时里，${he}一直绕圈子说话，时不时做出夸张的手势，却没什么实质内容，以至于开始让你感到无聊。`);
			if (perceptionChance()) {
				paragraphStart.push(`也就是说，直到${his}的一个大幅动作把什么东西掉进了你的饮料里。当你为此质问${him}时，${he}拔出武器，在你反应过来之前射中了你。`);
				if (V.PC.physicalImpairment > 1) { // If you're this fucked, you're already dead.
					paragraphStart.push(`你的死亡瞬间来临；你的身体渴望终于屈服。`);
				} else if (V.PC.career === "gang") {
					paragraphStart.push(`不过你还是笑到了最后，因为你拔出自己的武器，将${him}击倒在地。`);
				} else if (slaveLeft) { // BG must be able to walk, so we should assume that if this is true, she is actually lurking
					paragraphStart.push(`尽管${S.Bodyguard.slaveName}可能会冲进来砍倒${him}，但这不会让你起死回生。`);
				} else {
					paragraphStart.push(`在${he}离开大楼之前，你的安保人员拘留了${him}，但这救不了一个已死的${womanPC}。`);
				}
				desperateLastSurvivalAttempt(fragment, paragraphStart);
			} else {
				poisoned(fragment, paragraphStart);
			}
		}

		/**
		 * This is the PC's last attempt at surviving the violent non posioning assassination attempt.
		 * @param {DocumentFragment} fragment
		 * @param {Array<string>} paragraphStart
		 */
		function desperateLastSurvivalAttempt(fragment, paragraphStart){
			// Determines if assassin kills PC or not. Added it as value because its used in the check and if the pc survives, is deducted from health.
			const assassindamage = random(40, 50);

			if (V.PC.physicalImpairment > 1) {
				LocalGameOverCall(fragment, paragraphStart);
			} else if (random(-20, 0) + V.PC.skill.medicine >= 80) { // Medical skill will allow you to stabilize yourself.
				App.Events.addParagraph(fragment, paragraphStart);
				paragraphStart = [];
				if (healthCheck(V.PC) > -(assassindamage / 2)) {
					paragraphStart.push(`No! You're not going out like this! 你凝聚起最后的力量，把你的医学知识付诸实践，在昏过去之前成功止住了血。`);
					App.Events.addParagraph(fragment, paragraphStart);
					pcSurvivesAssassinationAttempt(fragment, assassindamage);
				} else {
					paragraphStart.push(`No! 你'不能就这样出去！你鼓起最后的力量，考验自己的医学知识，但出血就是止不't stop. If you were in better health, maybe it would have made a difference, but that doesn't matter any more. All you can do is let death take you into its cold embrace.`);
					LocalGameOverCall(fragment, paragraphStart);
				}
			} else if (S.Bodyguard) { // A BG with medical knowledge or smart enough to comprehend yours can also save you.
				const {HeBG, heBG, hisBG, himBG} = getPronouns(S.Bodyguard).appendSuffix("BG");
				const {title: Master} = getEnunciation(S.Bodyguard);
				if (S.Bodyguard.skill.nurse >= 150 || App.Data.Careers.Leader.nurse.includes(S.Bodyguard.career) || S.Bodyguard.intelligence + S.Bodyguard.intelligenceImplant >= 95) {
					App.Events.addParagraph(fragment, paragraphStart);
					paragraphStart = [];
					if (canTalk(S.Bodyguard)) {
						paragraphStart.push(`${Spoken(S.Bodyguard, `"No! ${Master}! Hold on! I know how to fix this!"`)} ${S.Bodyguard.slaveName}`);
					} else {
						paragraphStart.push(`${S.Bodyguard.slaveName} is quick to act; ${heBG}`);
					}
					if (App.Data.Careers.Leader.nurse.includes(S.Bodyguard.career)) {
						paragraphStart.push(`是一名训练有素的医疗专业人员，并管理着`);
					} else if (S.Bodyguard.skill.nurse >= 150) {
						paragraphStart.push(`uses the skills ${heBG} picked up as a Nurse`);
					} else {
						paragraphStart.push(`puts ${hisBG} brilliant mind to work and manages`);
					}
					if (healthCheck(V.PC) > -(assassindamage / 2)) {
						paragraphStart.push(`to stop the bleeding before it's too late. The last thing you see before you black out is ${hisBG} smiling face.`);
						App.Events.addParagraph(fragment, paragraphStart);
						pcSurvivesAssassinationAttempt(fragment, assassindamage);
					} else {
						paragraphStart.push(`to stop the bleeding, but it's too late for you. You were just too worn down to put up the fight needed to survive and you pass on as ${heBG} 拼命地试图让你复苏时，你离世了。`);
						LocalGameOverCall(fragment, paragraphStart);
					}
				} else if (V.PC.skill.medicine >= 60 && (S.Bodyguard.skill.nurse >= 50 || S.Bodyguard.intelligence + S.Bodyguard.intelligenceImplant >= 15)) {
					App.Events.addParagraph(fragment, paragraphStart);
					paragraphStart = [];
					paragraphStart.push(`No! You're not going out like this! 你鼓起最后的力量指示 ${S.Bodyguard.slaveName} how to stop the bleeding.`);
					if (healthCheck(V.PC) > -(assassindamage / 2)) {
						paragraphStart.push(`${HeBG} 明白该怎么做，并在你失去意识之前设法稳住了你的情况。`);
						App.Events.addParagraph(fragment, paragraphStart);
						pcSurvivesAssassinationAttempt(fragment, assassindamage);
					} else {
						paragraphStart.push(`${HeBG} 明白该怎么做，但你糟糕的健康状况和逐渐模糊的意识引发了并发症，这 ${heBG} just can't handle. You pass on as ${heBG} begins to panic and breakdown over ${hisBG} failure.`);
						LocalGameOverCall(fragment, paragraphStart);
					}
				} else if (V.PC.skill.medicine >= 60 && canTalk(V.PC)) {
					paragraphStart.push(`你用尽最后一丝力气呼唤 ${S.Bodyguard.slaveName}, telling ${himBG} how to stabilize you.`);
					if (canHear(S.Bodyguard)) {
						paragraphStart.push(`你无从得知 ${heBG} 最终做成了这件事，不过这对你肯定没什么帮助。`);
					} else {
						paragraphStart.push(`这没什么用，因为根本没人听进去。`);
					}
					LocalGameOverCall(fragment, paragraphStart);
				} else {
					paragraphStart.push(`${S.Bodyguard.slaveName} is forced to watch you bleed out, incapable of doing anything to save you. The last sound you hear is the discharge of ${hisBG} weapon.`);
					LocalGameOverCall(fragment, paragraphStart);
				}
			} else {
				paragraphStart.push(`You weakly try to stop the bleeding, but as your strength fades, you realize there's no hope. All you can do is let death take you into its cold embrace.`);
				LocalGameOverCall(fragment, paragraphStart);
			}
		}

		/**
		 * If the PC had high enough health to survive assassindamage and didn't bleed out.
		 * @param {DocumentFragment} fragment
		 * @param {number} assassindamage
		 */
		function pcSurvivesAssassinationAttempt(fragment, assassindamage){
			App.Events.addParagraph(fragment, [`你的努力为你争取到了足够的时间赶到医院。你保住了性命，但仍遭受了<span class="health dec">重伤。</span>在恢复正常职责之前，你需要<span class="health dec">休养一段时间</span>。有消息说，企图刺杀你的人在被捕后${his}了自己的生命。看来派${him}来的人非常在意不被追查到。事实上，关于${companyName}本已寥寥无几的信息都已消失，你掌握的线索也全都无用了。你指派${V.assistant.name}继续追查幕后黑手，但你并不指望能查出什么。有人想要你的命并不奇怪，而且不知道为什么，有成千上万的小团体和个人想让生态建筑的所有者、像你这样的所有者，或者也许只是你个人死掉。`]);
			healthDamage(V.PC, assassindamage);
			V.PC.majorInjury += random(3, 6);
			V.PC.physicalImpairment++;
			V.PC.health.longDamage += 100;
			continueButton(fragment);
		}

		function sentOutRoute() {
			const fragment = document.createDocumentFragment();
			const r = [`${his}低声嘟囔着${he}，很快就离开了。`];
			App.Events.addParagraph(fragment, r);
			continueButton(fragment);
			return fragment;
		}

		function bgStaysRoute() {
			const fragment = document.createDocumentFragment();

			if (isSincere) {
				let r = [];
				r.push(`“很好，”${he}看到你困惑的表情，微笑着说，“我们没兴趣和连自己的事都做不了主的人打交道。”看来你刚通过了某种测试。`);
				App.Events.addParagraph(fragment, r);
				r = [];
				r.push(`满意地，${he}开始解释：`);
				sincereProposal(fragment, r);
			} else {
				let r = [];
				r.push(`“既然你这么说……”${He}继续说道，又开始${his}的解释，有时还配上夸张的手势，但始终没有说到点子上。你开始对${his}的废话感到厌烦`);
				if (S.Bodyguard.intelligence + S.Bodyguard.intelligenceImplant + (S.Bodyguard.skill.combat/2) > 60) {
					r.push(`直到${he}再次做出${his}的宏大动作之一，${S.Bodyguard.slaveName}向前跃出，`);
					if (perceptionChance()) {
						r.push("只比你快了一点，");
					}
					if (canTalk(S.Bodyguard)) {
						r.push(`要求知道${he}刚刚在你的饮料里放了什么。`);
					} else {
						r.push(`一把夺过酒杯，摆出攻击姿态。`);
					}
					bgDefense(fragment, r);
				} else if (perceptionChance()) {
					r.push(`直到在${his}的某次盛大举动中，你注意到${he}往你的饮料里偷偷放了什么东西，于是你质问${him}，问${he}刚才到底做了什么。`);
					bgDefense(fragment, r);
				} else {
					r.push(r.pop() + ".");
					poisoned(fragment, r);
				}
			}
			return fragment;
		}

		function bgDefense(fragment, paragraphStart) {
			paragraphStart.push(`你还没来得及反应，${woman} 就拔出武器并`);
			const {HeBG, heBG, hisBG, himBG} = getPronouns(S.Bodyguard).appendSuffix("BG");
			if ((S.Bodyguard.muscles > 95 && S.Bodyguard.height < 185) || S.Bodyguard.muscles < -30 || S.Bodyguard.boobs > 4000 || S.Bodyguard.weight > 130 || S.Bodyguard.health.tired > 30 || S.Bodyguard.belly >= 100000) { // BG is too big or weak to draw fast enough to matter
				paragraphStart.push("一枪射穿你的心脏；事后看来，雇一个实际上无法保护你的保镖或许是个糟糕的选择。");
				paragraphStart.push(`你死了，${S.Bodyguard.slaveName}知道${heBG}必须了结此事。`);
				if (deadliness(S.Bodyguard).value > 1) {
					paragraphStart.push(`弹药耗尽后，你的凶手抓住${himBG}的头，把${hisBG}的脑袋往你桌子的角上撞。${S.Bodyguard.slaveName}拔枪或许慢了一步，但并非无能之辈。${HeBG}制服了${him}，将${him}按倒在地，直到保安前来收押${him}，但这一切都是徒劳，因为${he}开始抽搐，很快便因假牙里的毒物而毙命。${S.Bodyguard.slaveName}已无退路，${hisBG}举起武器，抵在${hisBG}下巴下，扣动了扳机。`);
				} else {
					paragraphStart.push(`唉，${heBG}实在太无能，连这都做不到。等${heBG}好不容易握稳${hisBG}武器时，凶手已经把${hisBG}的头骨撞上了你桌子的边角。没错，${he}在${he}逃出大楼前就被制服了，可你都死了，这还重要吗？`);
				}
				LocalGameOverCall(fragment, paragraphStart);
			} else {
				paragraphStart.push(paragraphStart.pop() + ",");
				if (deadliness(S.Bodyguard).value > 1 || (S.Bodyguard.muscles > 95 && S.Bodyguard.height >= 185)) {
					if (deadliness(S.Bodyguard).value > 1) {
						paragraphStart.push(`快了那么一点，${S.Bodyguard.slaveName}拔出${hisBG}自己的武器，一枪击中${him}的肩膀。${he}痛得尖叫，丢下${his}武器，${S.Bodyguard.slaveName}迅速上前制住${him}。`);
					} else {
						paragraphStart.push(`令你惊讶且随后恼怒的是，你发现${S.Bodyguard.slaveName}用${hisBG}惊人的力量把桌子掀向${him}。${he}被沉重的家具压在下面，痛苦地扭动，根本无法再对你采取任何行动。`);
					}
					App.Events.addParagraph(fragment, paragraphStart);
					let r = [];
					r.push(`最初的震惊消退后，你正准备开始审问${him}，${he}却猛地咬紧${his}牙关，口吐白沫几秒钟后便死了。看来派${him}来的人非常在意不被追查到。确实，关于${companyName}本就寥寥无几的信息全都断了，你手头可能有的任何线索也都变得毫无用处。你指派${V.assistant.name}继续追查幕后黑手，但你并不指望能查出什么。有人想要你的命并不算太意外，而且在不知道原因的情况下，有成千上万的小团体和个人希望生态建筑的所有者、像你这样的所有者，或者也许只是你本人死掉。`);
					App.Events.addParagraph(fragment, r);
					continueButton(fragment);
				} else {
					paragraphStart.push(`慢了那么一拍，${S.Bodyguard.slaveName}拔出${hisBG}自己的武器，一枪击中${him}的胸口，但在此之前，一颗子弹已经射穿了你的心脏。${heBG}见你倒下，把${hisBG}武器调到全自动模式，抵住${hisBG}的下巴，扣动了扳机。`);
					LocalGameOverCall(fragment, paragraphStart);
				}
			}
		}

		function bgLeavesRoute() {
			const fragment = document.createDocumentFragment();
			if (isSincere) {
				let r = [];
				r.push(`你的保镖离开后，${he}盯着你看了一会儿，然后说：“我认为你还没准备好和我们做生意。”当被问及原因时，${he}答道：“如果你连敏感信息都不能信任你的保镖，那你显然有比我们这个小提案更严重的问题要操心。”${He}没等任何人送${him}，就离开了你的办公室。`);
				App.Events.addParagraph(fragment, r);
				continueButton(fragment);
			} else {
				let r = [];
				r.push(`“谢谢你，”${he}说道，然后继续。`);
				noSlaveRoute(fragment, r, true);
			}
			return fragment;
		}

		function poisoned(fragment, paragraphStart) {
			let r = paragraphStart;
			r.push(`过了一会儿，${he} 结束了 ${his} 那看似没完没了的推销，开始收拾东西，并告诉你如果有兴趣就给 ${him} 打电话。你当然不会；如果你想听某人滔滔不绝几个小时却什么也没说，你大可以去听听附近某个旧世界县的一场政治辩论。`);
			App.Events.addParagraph(fragment, r);
			r = [];
			r.push("几个小时后，你开始感到不对劲。又过了几分钟，你倒下了。在救援到达之前很久，你就已经死了。后来的尸检表明你的死因是中毒。");
			LocalGameOverCall(fragment, r);
		}

		function sincereProposal(fragment, paragraphStart) {
			const options = [];
			switch (variation) {
				case "trade":
					paragraphStart.push(`${companyName}正在策划与一家老世界公司达成一项贸易协议，该公司希望扩张到自由城市，但附加了一个转折：在此过程中实际上把他们抢劫一空。他们的问题是需要拿点东西给他们看，而你的生态建筑将非常理想。你的角色很简单，只需在让双方自行谈判之前照着一段简短的脚本念完即可。如果一切顺利，你的分成可能达到六位数，但如果出了问题，你的名声将受到严重损害。`);
					options.push(
						new App.Events.Result("这样的意外之财可不是天天都有。你当然会抓住这个机会。", accept()),
						new App.Events.Result("潜在的收益不值得冒这个风险。你不会参与他们的计划。", refused)
					);
					break;
				case "slave":
					paragraphStart.push(`${companyName} 从事一种特殊的奴役生意。他们不是为已有的奴隶寻找买家，而是寻找潜在买家，然后获取那些买家想要的人。虽然可以通过某些方式订购具有特定特征的奴隶，但 ${companyName} 会通过伪造债务、绑架或任何必要手段，奴役你想要的特定个体。`);
					if (V.cash >= 50000 && V.PC.actualAge >= 12) {
						options.push(new App.Events.Result(
							`把${V.PC.actualAge >= 18 ? "high" : "elementary"}学校里那个总让你心烦的眼中钉奴役起来或许有些小气，但无论如何都是值得的。`,
							accept("school"), `Costs ${cashFormat(50000)}`));
					}
					if (V.cash >= 250000) {
						options.push(new App.Events.Result(
							"音乐界有一颗冉冉升起的新星，非常适合纳入你的后宫。",
							accept("star"), `Costs ${cashFormat(250000)}`));
					}
					if (V.cash < 50000) {
						options.push(new App.Events.Result("就算你想奴役别人，你也负担不起。", refused));
					} else {
						options.push(new App.Events.Result(`你会拒绝这个提议。`, refused));
					}
					break;
				case "drug":
					paragraphStart.push(`${companyName}研发出一种新型增效药物，能大幅提高工作效率。不过它也有严重副作用，因此不适合性奴隶使用，但能极大提升你的苦役奴隶的效率。`);
					if (V.cash >= 100000) {
						options.push(new App.Events.Result("从你的仆役身上赚更多钱总是好事。买下那种药。", accept(), `Costs ${cashFormat(100000)}`));
					} else {
						options.push(new App.Events.Result(null, null, "你没有购买这种药物所需的现金。"));
					}
					options.push(
						new App.Events.Result("弊端不值得。", refused)
					);
					break;
				case "military":
					paragraphStart.push(`${companyName}是致力于在旧世界开辟一座新自由城市的一项行动的一部分。虽然距离太远，无法影响你当地的政治气候，但这无疑是他们日益主导旧世界的一个新里程碑。你的雇佣兵以擅长在这种地区作战而闻名，而且你为他们提供最先进的装备，因此公司自然会邀请你参与这次行动。把你的雇佣兵运送到世界各地会是一笔巨大的开销，但所有未能分得殖民地本身份额的参与者都会获得丰厚补偿。`);
					options.push(
						new App.Events.Result("这是一项值得的事业。你当然会帮忙。", accept()),
						new App.Events.Result("军事行动大多数时候往往是净亏损。你会饶有兴趣地旁观，但并无切身利益。", refused)
					);
					break;
			}
			App.Events.addParagraph(fragment, paragraphStart);
			App.Events.addResponses(fragment, options);
		}

		/**
		 * @param {string} [argument]
		 * @returns {function(): DocumentFragment}
		 */
		function accept(argument) {
			return function() {
				const r = [];
				switch (variation) {
					case "trade":
						r.push(`在 ${he} 离开前，你讨论了行动的细节。你很快就会有一位客人。`);
						V.illegalDeals.trade = {week: V.week + 2, company: companyName};
						break;
					case "slave":
						r.push(`你告诉${him}你的目标，他点了点头。“好主意。应该不超过几周。”`);
						V.illegalDeals.slave = {week: V.week + 1, type: argument, company: companyName};
						break;
					case "drug":
						r.push("药物将在一周内送达。");
						cashX(-100000, "event");
						V.illegalDeals.menialDrug = 1;
						break;
					case "military":
						r.push("你命令你的雇佣兵做好准备，几天后他们出发了，留下足够的人手保障你的生态建筑安全。你会与雇佣兵队长保持联系，但预计未来几个月不会听到什么实质性结果；这种规模的军事行动就是需要时间。");
						V.illegalDeals.military = {week: V.week + 16, company: companyName};
						break;
				}
				const fragment = document.createDocumentFragment();
				App.Events.addParagraph(fragment, r);
				continueButton(fragment);
				return fragment;
			};
		}

		function refused() {
			// TODO: flavor text
			return endEvent();
		}

		/* End event functions */

		function endEvent() {
			Engine.play(V.nextLink);
			return [];
		}

		function continueButton(fragment) {
			fragment.append(App.UI.DOM.passageLink("继续", V.nextLink));
			V.nextButton = "继续";
			App.Utils.scheduleSidebarRefresh();
		}
	}
};

App.Events.MurderAttemptFollowup = class MurderAttemptFollowup extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.plot === 1,
			() => this.trySetup()
		];
	}

	trySetup() {
		const effectiveWeek = App.Events.effectiveWeek();
		if (V.illegalDeals.slave !== 0 && V.illegalDeals.slave !== -1 && effectiveWeek >= V.illegalDeals.slave.week) {
			this.params.variation = "slave";
			this.params.company = V.illegalDeals.slave.company;
			this.params.slaveType = V.illegalDeals.slave.type;
			return true;
		} else if (V.illegalDeals.trade !== 0 && V.illegalDeals.trade !== -1 && effectiveWeek >= V.illegalDeals.trade.week) {
			this.params.variation = "trade";
			this.params.company = V.illegalDeals.trade.company;
			return true;
		} else if (V.illegalDeals.military !== 0 && V.illegalDeals.military !== -1 && effectiveWeek >= V.illegalDeals.military.week) {
			this.params.variation = "military";
			this.params.company = V.illegalDeals.military.company;
			return true;
		}
		return false;
	}

	execute(node) {
		const that = this;
		switch (this.params.variation) {
			case "trade":
				App.Events.addParagraph(node, tradeDeal());
				break;
			case "slave":
				App.Events.addParagraph(node, slaveDeal(this.params.slaveType));
				break;
			case "military":
				App.Events.addParagraph(node, militaryDeal());
				break;
		}

		function tradeDeal() {
			V.illegalDeals.trade = -1;
			let r = [];
			r.push(`今天你接待了来自旧世界公司的代表团，他们想买进利润丰厚的自由城市市场。在带他们参观了你的物流中心和较整洁的工业区之后，你便留下他们与来自${that.params.company}的代表们单独洽谈。`);
			const failChance = 20 - (V.PC.skill.trading / 10);
			if (random(1, 100) > failChance) {
				r.push(`第二天，你收到一笔 ${cashFormatColor(270000)} 的交易。`);
				cashX(270000, "event");
			} else {
				r.push("几小时后，你收到消息称，骗旧世界公司白白掏钱给你们的计划并没有像希望的那样顺利。果然，第二天你的不正当竞争行为就登上了各大媒体。这<span class='reputation dec'>对你的声誉造成持久伤害</span>，并<span class='red'>严重损害你的经济</span>，因为你的生态建筑如今被视为一个可以去受骗的地方。");
				repX(-20000, "event");
				V.enduringRep *= 0.5;
				V.arcologies[0].prosperity *= 0.7;
			}
			return r;
		}

		function slaveDeal(type) {
			V.illegalDeals.slave = -1;
			let slave;
			let relation;
			let contractCost;
			if (type === "school") {
				/** @type {FC.Zeroable<string>} */
				let race = 0;
				// Normally schoolmate race would be based on the shared nationality, if that is not possible because PC
				// is "Stateless" let them share race as well. But not if player chose "catgirl" as race since that
				// shouldn't be available outside the mod.
				if (V.PC.nationality === "Stateless" &&
					V.PC.race !== "catgirl") {
					race = V.PC.race;
				}
				slave = GenerateNewSlave(null, {
					minAge: V.PC.actualAge - 1,
					maxAge: V.PC.actualAge + 1,
					mature: 0,
					ageOverridesPedoMode: 1,
					nationality: V.PC.nationality,
					race: race
				});
				slave.origin = "你们曾在同一个班，而且在交往 $他成为你的奴隶，让你感到无尽的满足。";
				slave.behavioralFlaw = "arrogant";
				relation = "your former schoolmate";
				contractCost = 50000;
			} else if (type === "star") {
				slave = GenerateNewSlave('XX');
				slave.origin = "You bought $他在一场非法交易中被奴役。";
				slave.voice = 3;
				slave.skill.entertainment = 60;
				slave.face = 96 + Math.floor(Math.random() * 5); // Math.random() is always < 1, so range is 0<=x<=4
				slave.intelligence = Math.abs(slave.intelligence); // never dumb, but no guarantee on smart
				slave.weight = Math.clamp(slave.weight, -30, 30);
				slave.waist = Math.clamp(slave.waist, -50, 10);
				slave.career = "an actress";
				slave.prestige = 2;
				slave.prestigeDesc = "$他曾是音乐界的一颗新星，却因你的命令而被非法奴役。";
				relation = "the former rising star";
				contractCost = 250000;
			}
			let r = [];
			r.push(`Today ${relation}, whose enslavement you purchased, arrives at your penthouse complete with forged documents and no connections to their past life. You promptly send the agreed-upon ${cashFormat(contractCost)} 交给专业奴隶公司。`);
			cashX(forceNeg(contractCost), "slaveTransfer", slave);
			r.push(App.UI.newSlaveIntro(slave));
			return r;
		}

		function militaryDeal() {
			V.illegalDeals.military = -1;
			let r = [];
			const failChance = 10 - (V.PC.skill.warfare / 20);
			if (random(1, 100) > failChance) {
				r.push(`After several months of fighting, the new Free City in the old world is finally established. While small scale conflicts will likely continue for years to come, local forces can easily manage them, leaving external forces, like your own mercenaries, to withdraw with their spoils. For your participation you get ${cashFormatColor(1000000)} 以及数百名新的奴隶，可充实你的苦力储备。`);
				cashX(1000000, "event");
				V.menials += 500;
			} else {
				r.push(`The coalition of forces you'd joined to establish a new Free City in the old world admitted defeat this week. The target nation-state'的军队证明并不像你的盟友以为的那样老朽，而且他们've fended off the Free Cities' 暂时是雇佣军。当然，你的盟友们都把联军的失策归咎于彼此's resources, a debate you have no interest and no stakes in. In the end, this war proved to be a waste of your time. Luckily you didn'没在战争上投入太多，所以只花了你${cashFormatColor(40000, true)}和一些<span class='reputation dec'>reputation.</span>`);
				cashX(-40000, "event");
				repX(forceNeg(V.rep / 8), "event");
			}
			return r;
		}
	}
};
