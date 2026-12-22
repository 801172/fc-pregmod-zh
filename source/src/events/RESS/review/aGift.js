// cSpell:ignore RESSAGift

App.Events.RESSAGift = class RESSAGift extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				s => s.devotion > 50,
				s => s.trust > 50,
				hasAnyArms,
				hasAnyLegs,
				canTalk,
				s => V.HeadGirlID !== s.ID // eventSlave.ID cannot be 0(?), therefore redundant to also allow V.headGirlID === 0
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {His, He, he, his, him, himself, girl} = getPronouns(eventSlave);
		const {title: Master} = getEnunciation(eventSlave);
		const belly = bellyAdjective(eventSlave);
		const hands = hasBothArms(eventSlave) ? "hands" : "hand";

		App.Events.drawEventArt(node, eventSlave);

		const FSArray = FutureSocieties.activeFSes(V.arcologies[0]);
		const napkin = getNapkin();
		/** @returns {string} */
		function getNapkin() {
			switch (FSArray.random()) {
				case "FSGenderRadicalist":
					return "一朵雄蕊突出的百合花";
				case "FSGenderFundamentalist":
					return "一个美丽而女性化的百合";
				case "FSSupremacist":
					return "a proud rose";
				case "FSSubjugationist":
					return "a makeshift whip";
				case "FSYouthPreferentialist":
					return "可爱的小花苞";
				case "FSMaturityPreferentialist":
					return "一朵艳丽的成熟兰花";
				case "FSPaternalist":
					return "一种平滑、令人平静的设计";
				case "FSDegradationist":
					return "一种尖刺状抽象设计";
				case "FSTransformationFetishist":
					return "一对大大的假唇";
				case "FSBodyPurist":
					return "一朵简单、未经修饰的花";
				case "FSPastoralist":
					return "a sheaf of corn";
				case "FSPhysicalIdealist":
					return "a dumbbell";
				case "FSHedonisticDecadence":
					return "a hamburger";
				case "FSSlimnessEnthusiast":
					return "a lithe figure";
				case "FSAssetExpansionist":
					return "一个胸部和臀部夸张的身材";
				case "FSRepopulationFocus":
					return "a lotus flower";
				case "FSRestart":
					return "一条简易贞操带";
				case "FSIntellectualDependency":
					if (eventSlave.intelligence+eventSlave.intelligenceImplant >= -50) {
						return "a jasmine flower";
					} else {
						return "a dick";
					}
				case "FSSlaveProfessionalism":
					return "an iris";
				case "FSPetiteAdmiration":
					return "可爱的小毛茛";
				case "FSStatuesqueGlorification":
					return "a large sunflower";
				case "FSChattelReligionist":
					return "一件宗教图像物品";
				case "FSNull":
					return "a daffodil";
				case "FSRomanRevivalist":
					return "a laurel wreath";
				case "FSNeoImperialist":
					return "另一贵族家族的优雅纹章";
				case "FSAztecRevivalist":
					return "a small statuette";
				case "FSEgyptianRevivalist":
					return "a perfect pyramid";
				case "FSEdoRevivalist":
					return "a Shinto arch";
				case "FSArabianRevivalist":
					return "a complex minaret";
				case "FSChineseRevivalist":
					return "an imperial pagoda";
				case "FSAntebellumRevivalist":
					return "a fleur-de-lis";
				default:
					return "a beautiful flower";
			}
		}

		let r = [];
		r.push(`你正在桌前工作，这时`);
		r.push(contextualIntro(V.PC, eventSlave, true));
		r.push(`走过你的办公室。${He}一边查看你是否在里面，一边极力装得像${he}在忙${his}自己的事，一旦${he}就转身离开`);
		if (canSee(eventSlave)) {
			r.push(`sees`);
		} else if (canHear(eventSlave)) {
			r.push(`hears`);
		} else {
			r.push(`assumes`);
		}
		r.push(`你就在场。你`);
		if (canSee(eventSlave)) {
			r.push(`朝${him}勾了勾手指。`);
		} else if (canHear(eventSlave)) {
			r.push(`对${him}清清嗓子，示意你想让${him}到你面前来。`);
		} else {
			r.push(`从远处迅速关上${him}身后的门。`);
		}
		r.push(`${He}是个善良的${girl}，不太可能策划什么邪恶的事，但让这种胡闹蒙混过去就太愚蠢了。${He}匆忙进来，脸涨得通红，${his} ${hands}藏在${his}身后。决定先处理明显的事，你问${him}${he}拿了什么。${He}脸更红了，把${his} ${hands}转到前面，露出用来招待客人的大块布餐巾之一，被仔细折成了${napkin}的形状。做得非常漂亮。`);
		App.Events.addParagraph(node, r);

		r = [];
		r.push(Spoken(eventSlave, `“对不起，${Master}，”`), `${he} mumbles,`);
		if (canSee(eventSlave)) {
			r.push(`低头瞥了一眼${his}的双脚。`);
		} else {
			r.push(`${his} 的头朝下对着 ${his} 的脚。`);
		}
		r.push(Spoken(eventSlave, `“我们一起休息的时候，另一个女孩 ${canSee(eventSlave) ? "showed" : "taught"} 教我们怎么折东西。我想给你做点什么，而这是第一件还算拿得出手的。我本来只想偷偷把它放到你桌上，趁你没注意的时候。我——我现在觉得自己有点蠢，简直像个傻瓜。”`));

		App.Events.addParagraph(node, r);
		App.Events.addResponses(node, [
			new App.Events.Result(`That's nice`, nice),
			new App.Events.Result(`这些奴隶显然有太多空闲时间`, time),
			(eventSlave.fetishKnown === 1 && eventSlave.fetish !== Fetish.NONE)
				? new App.Events.Result(`Give ${him} something in return`, give, ((eventSlave.anus === 0 && canDoAnal(eventSlave)) || (eventSlave.vagina === 0 && canDoVaginal(eventSlave)) ? `此选项可能会夺走${his}的童贞` : null))
				: new App.Events.Result(),
			new App.Events.Result(`${He} 本身就已经是足够的礼物了`, enough),
			// @ts-ignore
			(typeof eventSlave.napkin === "undefined")
				? new App.Events.Result(`把它放进你的展示柜`, addTrinketLocal)
				: new App.Events.Result()
		]);

		/** @returns {string} */
		function nice(){
			return `这不只是一种感觉。不过，因为愚蠢的忠诚而扇奴隶耳光并不明智，因为在愚蠢的忠诚中，愚蠢的部分不如忠诚的部分重要。你温和地感谢${him}，告诉${him}把${his}的献礼放到你桌上，然后继续工作。${He}逃走了，既松了口气又觉得自己很蠢。等${he}离开后，你指示另一个奴隶把餐巾放回原处。`;
		}

		/** @returns {string[]} */
		function time(){
			r = [];
			r.push(`你亲切地感谢${him}，告诉${him}把${his}的礼物放到你桌上，然后回到工作中。${He}逃走了，等${he}离开后，你`);
			if (S.HeadGirl) {
				r.push(`让${V.assistant.name}给你女仆长递一张纸条，指示${getPronouns(S.HeadGirl).him}`);
			} else {
				r.push(`指导 ${V.assistant.name}`);
			}
			r.push(`收紧奴隶们的日程安排，因为你觉得他们空闲时间太多了。然后你指示另一个奴隶把餐巾放回原处。接下来的一周里，你的奴隶们发现自己的空闲时间都被家务琐事占满了，在顶层公寓和奴隶维护上<span class="cash inc">为你省下一些钱</span>。`);
			cashX(2000, "event", eventSlave);
			return r;
		}

		/** @returns {string[]} */
		function give(){
			const {girlU} = getNonlocalPronouns(V.seeDicks).appendSuffix('U');

			r = [];
			r.push(`你感谢${him}，并告诉${him}你正在考虑给${him}什么作为回报。${He}露出调情的神色，说道，`);
			switch (eventSlave.fetish) {
				case "submissive":
					if (canDoAnal(eventSlave) || canDoVaginal(eventSlave)) {
						r.push(Spoken(eventSlave, `"求你了，${Master}，你能把我按住然后fuck我吗？"`));
						r.push(`${He} 顺从地披上 ${himself}`);
						if (eventSlave.belly >= 300000) {
							r.push(`在${his}的${belly}中部上方，`);
						} else {
							r.push(`over the couch,`);
						}
						r.push(`以免你误解。你可以将${him}按倒在地并强奸${him}，而你确实这么做了。`);
						if (canDoAnal(eventSlave)) {
							r.push(VCheck.Anal(eventSlave, 1));
						} else {
							r.push(VCheck.Vaginal(eventSlave, 1));
						}
					} else {
						r.push(Spoken(eventSlave, `"请，你能按住我并 ${V.PC.dick !== 0 ? "fuck my throat" : "grind against my face"}，${Master} 吗？"`));
						r.push(`${He} 顺从地披上 ${himself}`);
						if (eventSlave.belly >= 300000) {
							r.push(`在${his}的${belly}中部上方，`);
						} else {
							r.push(`over the couch,`);
						}
						r.push(`以免你误解。你可以按住${him}并且`);
						if (V.PC.dick !== 0) {
							r.push(`facefuck ${him},`);
						} else {
							r.push(`让 ${him} 给你口交，`);
						}
						r.push(`and you do.`);
						seX(eventSlave, "oral", V.PC, "penetrative");
					}
					break;
				case "cumslut":
					r.push(Spoken(eventSlave, `"Please, may I`));
					if (V.PC.dick !== 0) {
						r.push(`give you a blowjob`);
						if (V.PC.vagina !== -1) {
							r.push(`and`);
						}
					}
					if (V.PC.vagina !== -1) {
						r.push(`eat you out`);
					}
					r.push(r.pop() + `, ${Master}?" ${He}`);
					if (eventSlave.belly >= 300000) {
						r.push(`倚靠在${his}${belly}的腰腹上`);
					} else if (eventSlave.belly >= 10000) {
						r.push(`gently lowers ${his}`);
						if (eventSlave.bellyPreg >= 3000) {
							r.push(`pregnant`);
						} else {
							r.push(`heavy`);
						}
						r.push(`body to its knees`);
					} else {
						r.push(`${his}双膝跪下`);
					}
					r.push(`并舔了舔${his}的嘴唇，免得你误会。你可以让${him}`);
					if (V.PC.dick !== 0) {
						r.push(`give you a blowjob`);
						if (V.PC.vagina !== -1) {
							r.push(`and`);
						}
					}
					if (V.PC.vagina !== -1) {
						r.push(`eat you out`);
					}
					r.push(r.pop() + ",");
					r.push(`and you do.`);
					seX(eventSlave, "oral", V.PC, "penetrative");
					break;
				case "humiliation":
					if (canDoAnal(eventSlave) || canDoVaginal(eventSlave)) {
						r.push(Spoken(eventSlave, `"请，可以当众和我做爱吗，${Master}？"`));
						r.push(`${He} 悄悄地朝门边移动，以免你误会。你可以在大庭广众之下fuck ${him}，而且你确实这么做了。`);
						if (canDoAnal(eventSlave)) {
							r.push(VCheck.Anal(eventSlave, 1));
						} else {
							r.push(VCheck.Vaginal(eventSlave, 1));
						}
					} else {
						r.push(Spoken(eventSlave, `"Please, may I`));
						if (V.PC.dick !== 0) {
							r.push(`give you a blowjob`);
							if (V.PC.vagina !== -1) {
								r.push(`and`);
							}
						}
						if (V.PC.vagina !== -1) {
							r.push(`eat you out`);
						}
						r.push(Spoken(eventSlave, `in public, ${Master}?"`));
						r.push(`${He} 朝门口挪去，以免你误会。你可以`);
						if (V.PC.dick !== 0) {
							r.push(`give you a blowjob`);
							if (V.PC.vagina !== -1) {
								r.push(`and`);
							}
						}
						if (V.PC.vagina !== -1) {
							r.push(`eat you out`);
						}
						r.push(`在公共场合，而你确实这么做了。`);
						seX(eventSlave, "oral", V.PC, "penetrative");
					}
					break;
				case "buttslut":
					if (canDoAnal(eventSlave)) {
						r.push(Spoken(eventSlave, `"请，${Master}，和我发生肛交好吗？"`));
						r.push(`${He} 转身一半，摇晃着 ${his} 的臀部，以免你误解。你可以和 ${his} 的屁股发生关系，而你确实这么做了。`);
						r.push(VCheck.Anal(eventSlave, 1));
					} else {
						r.push(Spoken(eventSlave, `"求你了，${Master}，能玩玩我的屁股吗？"`));
						r.push(`${He}半转过身，诱人地摇晃${his}的臀部，以免你误会。你可以玩弄${his}的屁股，而你确实这么做了，还用几种方式发生了性交，但没有插入${him}。`);
					}
					break;
				case "boobs":
					r.push(Spoken(eventSlave, `"请，可以玩弄我的乳房吗，${Master}？"`));
					r.push(`${He}挺出${his}的胸部，弹动着${his}的乳房，以免你误解。你可以玩弄${his}的乳房，你确实这么做了，以多种方式管理着乳头交合。`);
					seX(eventSlave, "mammary", V.PC, "penetrative", 3);
					break;
				case "pregnancy":
					if ((eventSlave.toyHole === "dick" || V.policies.sexualOpenness === 1) && canPenetrate(eventSlave) && V.PC.vagina !== -1) {
						if (canGetPregnant(V.PC)) {
							r.push(Spoken(eventSlave, `"求你了，我能试着让你怀孕吗，${Master}？"`));
							r.push(`${His}的眼睛紧盯着你的身体中部。你可以让${him}`);
							if (V.PC.vagina === 0) {
								r.push(`<span class="virginity loss">刺穿你的处女膜</span>并`);
								V.PC.vagina++;
							}
							r.push(`播种你，而你确实这样做了，享受着 ${his} 热烈的精液喷射进你肥沃的阴道的感觉。`);
							if (tryKnockMeUp(V.PC, 20, 0, eventSlave)) {
								r.push(`<span class="pregnant">你怀上了 ${eventSlave} 的孩子。</span>`);
							}
						} else if (V.PC.belly >= 1500) {
							r.push(Spoken(eventSlave, `求求你，我可以一边跟你做爱一边玩弄你的怀孕吗，${Master}？`));
							r.push(`${His}的目光紧盯着你隆起的腹部。你可以让${him}`);
							if (V.PC.vagina === 0) {
								r.push(`<span class="virginity loss">刺穿你的处女膜</span>并`);
								V.PC.vagina++;
							}
							r.push(`玩弄你的怀孕，你确实这么做了，享受着${his}轻柔抚摸的同时被${he}强奸了你的阴道。`);
						} else {
							r.push(Spoken(eventSlave, `“求你了，可以假装怀了我的孩子吗，${Master}？”`));
							r.push(`${His}的目光死死黏在你的腹部。你本可以和${him}假装下去，而你也确实这么做了，`);
							if (isItemAccessible.entry("a small empathy belly", "bellyAccessory")) {
								r.push(`在弯下腰之前给自己绑上一个共情肚`);
							} else {
								r.push(`套上一件吊带背心，在下面塞个枕头，然后弯下腰`);
							}
							if (V.PC.vagina === 0) {
								r.push(`而且<span class="virginity loss">将你的童贞献给${him}。</span>`);
								V.PC.vagina++;
							} else {
								r.push(`for ${him}.`);
							}
						}
						seX(eventSlave, "penetrative", V.PC, "vaginal");
					} else {
						if (canDoVaginal(eventSlave) || canDoAnal(eventSlave)) {
							r.push(Spoken(eventSlave, `"请问，你能否${V.PC.dick !== 0? `fill me with your seed` : `fuck me`}, ${Master}?"`));
							r.push(`${He}靠在沙发上，把${himself}献给你，以免你误会。你可以`);
							if (V.PC.dick !== 0) {
								r.push(`用你的精液灌满${him}，`);
							} else {
								r.push(`fuck ${him},`);
							}
							r.push(`and you do.`);
							if (canDoVaginal(eventSlave)) {
								r.push(VCheck.Vaginal(eventSlave, 1));
							} else {
								r.push(VCheck.Anal(eventSlave, 1));
							}
						} else if (eventSlave.pregKnown === 1) {
							r.push(Spoken(eventSlave, `"求你了，${Master}，能玩玩我的孕肚吗？"`));
							r.push(`${He}挺出${his}的肚子并诱人地摇晃着，以免你误会。你可以玩弄${his}的孕肚，而你确实这么做了，还用几种方式达到了高潮。`);
						} else {
							r.push(Spoken(eventSlave, `"求你了，你能假装我怀了你的孩子吗，${Master}？"`));
							r.push(`${He}挺出${his}肚子诱人地晃了晃，免得你误会。你本可以和${him}装糊涂，而你确实这么做了，`);
							if (isItemAccessible.entry("a small empathy belly", "bellyAccessory")) {
								r.push(`在${him}身上绑上共情孕肚，然后抚摸${him}。`);
							} else {
								r.push(`把一件吊带衫和一个枕头扔给${him}，然后抚摸${him}。`);
							}
						}
					}
					break;
				case "dom":
					if ((eventSlave.toyHole === "dick" || V.policies.sexualOpenness === 1) && canPenetrate(eventSlave)) {
						r.push(Spoken(eventSlave, `"请问，我能操你吗，${Master}？"`));
						r.push(`${He}在${his}的脚跟上一蹦一跳，硬邦邦的，期待地咬着${his}的嘴唇。你可以让${him}`);
						if (V.PC.vagina === 0) {
							r.push(`<span class="virginity loss">夺走你的童贞</span>并`);
							V.PC.vagina++;
						} else if (V.PC.vagina < 0 && V.PC.anus === 0) {
							r.push(`<span class="virginity loss">破入你未经开发的后庭</span>并`);
							V.PC.anus++;
						}
						r.push(`把你操得精疲力尽，而你确实如此，享受了一次当受虐者的经历。`);
						seX(eventSlave, "penetrative", V.PC, V.PC.vagina === -1 ? "anal" : "vaginal");
						if (V.PC.vagina !== -1) {
							if (tryKnockMeUp(V.PC, 20, 0, eventSlave)) {
								r.push(`<span class="pregnant">你怀上了 ${eventSlave} 的孩子。</span>`);
							}
							seX(eventSlave, "penetrative", V.PC, "vaginal");
						} else {
							if (tryKnockMeUp(V.PC, 20, 1, eventSlave)) {
								r.push(`<span class="pregnant">你怀上了 ${eventSlave} 的孩子。</span>`);
							}
							seX(eventSlave, "penetrative", V.PC, "anal");
						}
					} else {
						r.push(Spoken(eventSlave, `"请，可以把我脑子fuck出来吗，${Master}？"`));
						r.push(`${He}用${his}的高跟鞋弹跳着，带着期待咬住${his}的嘴唇。你可以把${his}的脑子搞个稀巴烂，你确实这么做了，享受着这个主导奴隶不断进行的性炫耀。`);
						if (canDoVaginal(eventSlave)) {
							r.push(VCheck.Vaginal(eventSlave, 1));
						} else if (canDoAnal(eventSlave)) {
							r.push(VCheck.Anal(eventSlave, 1));
						} else {
							seX(eventSlave, "oral", V.PC, "penetrative");
						}
					}
					break;
				case "sadist":
					if ((eventSlave.toyHole === "dick" || V.policies.sexualOpenness === 1) && canPenetrate(eventSlave)) {
						r.push(Spoken(eventSlave, `"请，可以假装强奸我吗，${Master}？"`));
						r.push(`${His} 的眼神狂乱。你可以让 ${him}`);
						if (V.PC.vagina === 0) {
							r.push(`<span class="virginity loss">撕裂你的处女膜</span>并`);
							V.PC.vagina++;
						} else if (V.PC.vagina < 0 && V.PC.anus === 0) {
							r.push(`<span class="virginity loss">撑破你的处女括约肌</span>并`);
							V.PC.anus++;
						}
						r.push(`强奸你，而你确实这样做了，假装继续过你的一天，直到${he}把你推到沙发上，粗暴地fuck你的`);
						if (V.PC.vagina !== -1) {
							r.push(`小穴。`);
							if (tryKnockMeUp(V.PC, 20, 0, eventSlave)) {
								r.push(`<span class="pregnant">你怀上了 ${eventSlave} 的孩子。</span>`);
							}
							seX(eventSlave, "penetrative", V.PC, "vaginal");
						} else {
							r.push(`臀部。`);
							if (tryKnockMeUp(V.PC, 20, 1, eventSlave)) {
								r.push(`<span class="pregnant">你怀上了 ${eventSlave} 的孩子。</span>`);
							}
							seX(eventSlave, "penetrative", V.PC, "anal");
						}
					} else {
						r.push(Spoken(eventSlave, `“求你了，${Master}，能让我强奸别人吗？”`));
						r.push(`${His}的眼神狂乱。你可以让${him}强奸别人，而你也这么做了，带进来一个合适的奴隶，任由${him}按${his}的意愿摆布那个可怜的${girlU}。`);
					}
					break;
				case "masochist":
					if ((eventSlave.toyHole === "dick" || V.policies.sexualOpenness === 1) && canPenetrate(eventSlave)) {
						r.push(Spoken(eventSlave, `"请，你愿意强奸我吗，${Master}？"`));
						r.push(`${His}的眼睛充满饥渴。你可以强奸${him}，你确实这么做了，把${him}扔到`);
						if (V.PC.vagina === 0) {
							r.push(`沙发上，<span class="virginity loss">用${his}硬挺的阴茎刺穿你的处女膜</span>`);
							V.PC.vagina++;
						} else if (V.PC.vagina < 0 && V.PC.anus === 0) {
							r.push(`沙发上，让${his}的阴茎插入<span class="virginity loss">你未经人事的后庭</span>`);
							V.PC.anus++;
						} else {
							r.push(`couch`);
						}
						r.push(`并骑着${him}经历如此多的高潮，以至于${he}恳求怜悯。`);
						seX(eventSlave, "penetrative", V.PC, V.PC.vagina === -1 ? "anal" : "vaginal");
						if (tryKnockMeUp(V.PC, 20, 2, eventSlave)) {
							r.push(`<span class="pregnant">你怀上了 ${eventSlave} 的孩子。</span>`);
						}
					} else {
						r.push(Spoken(eventSlave, `"请，你愿意强奸我吗，${Master}？"`));
						r.push(`${His}的眼神饥渴。你本可以强暴${him}，而你确实这么做了，把${him}甩到沙发上，狠狠地操${him}，${he}哀求着饶命，而${he}则高潮了。`);
						if (canDoVaginal(eventSlave)) {
							r.push(VCheck.Vaginal(eventSlave, 1));
						} else if (canDoAnal(eventSlave)) {
							r.push(VCheck.Anal(eventSlave, 1));
						} else {
							seX(eventSlave, "oral", V.PC, "penetrative");
						}
					}
					break;
				default:
					r.push(Spoken(eventSlave, `"我忘了我的癖好是什么了，但我觉得是${eventSlave.fetish}。"`));
					throw Error (`<span class="red">错误：租金超出可接受范围，请报告此问题。</span>`);
			}
			if (eventSlave.fetishStrength > 95) {
				r.push(`这非常接近${his}梦想中的理想性爱体验，而如此投入的行为能换来这种程度的快感奖励，促使${him}更倾向于<span class="trust inc">信任你。</span>`);
				eventSlave.trust += 5;
			} else {
				r.push(`这并不完全是旧世界式的浪漫，但与你分享这些<span class="fetish inc">会增进${his}的恋物癖。</span> 在自由城市，这足以算作浪漫。`);
				eventSlave.fetishStrength += 4;
			}
			r.push(`当 ${he} 离开后，你指示另一名奴隶把餐巾放回原处。`);
			return r;
		}

		/** @returns {string[]} */
		function enough(){
			r = [];
			r.push(`你对${him}温柔地微笑，让${him}把${his}礼物放到你的桌上。${He}照做了，神情有些迟疑，但你随即向${him}道谢，接着说${him}有这份心意真是太好了，不过${he}本身就已经是足够的礼物了。${He}一时显得有些困惑，但你继续说着，用狂热的言辞描绘${his}的身体，细细停留在${his}`);
			if (eventSlave.boobs > 5000) {
				r.push(`gargantuan tits`);
			} else if (eventSlave.butt > 5) {
				r.push(`massive ass`);
			} else if (eventSlave.face > 40) {
				r.push(`model's face`);
			} else if (eventSlave.bellyPreg > 1500) {
				r.push(`rounded pregnancy`);
			} else if (eventSlave.belly > 1500) {
				r.push(`${belly} belly`);
			} else if (eventSlave.muscles > 30) {
				r.push(`ripped abs`);
			} else if (eventSlave.weight > 10) {
				r.push(`plush belly`);
			} else {
				r.push(`nice butt`);
			}
			r.push(`and`);
			if (eventSlave.boobs < 500) {
				r.push(`cute chest.`);
			} else if (eventSlave.butt < 3) {
				r.push(`cute rear.`);
			} else if (eventSlave.anus > 1) {
				r.push(`wonderful butthole.`);
			} else if (eventSlave.clit > 1) {
				r.push(`cute clit.`);
			} else if (eventSlave.waist < -10) {
				r.push(`wasp waist.`);
			} else if (eventSlave.nipples === "fuckable") {
				r.push(`fuckable chest.`);
			} else {
				r.push(`nice nipples.`);
			}
			r.push(`随着你继续，${He} 的脸红得越来越厉害，交替地`);
			if (canSee(eventSlave)) {
				r.push(`低头瞥向${his}的脚，又偷偷看你，${his}眼中带着<span class="devotion inc">爱慕</span>。`);
			} else {
				r.push(`面向${his}的双脚并面向你，${his}的脸上带着<span class="devotion inc">崇拜</span>`);
			}
			r.push(`当 ${he} 离开后，你指示另一名奴隶把餐巾放回原处。`);
			eventSlave.devotion += 4;
			return r;
		}

		/** @returns {string} */
		function addTrinketLocal(){
			eventSlave.devotion += 4;
			// @ts-ignore
			eventSlave.napkin = 1;
			addTrinket(`a cloth napkin`, {name: eventSlave.slaveName, id: eventSlave.ID, napkinShape: napkin});
			return `You thank ${him} 亲切地，伸出你的手。 ${He} places ${his} creation in your hands with something like reverence. You enter a secure command on your desk, and the display case behind you slides open. You place the folded napkin in its own little place within. ${eventSlave.slaveName} watches incredulously, unable to believe what you're doing. When ${he} finally processes it, ${he} bursts into inelegant tears. Cuffing them away from ${his} eyes and sniffling, ${he} tells you <span class="devotion inc">${he} loves you.</span>`;
		}
	}
};
