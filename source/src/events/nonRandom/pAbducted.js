App.Events.pAbducted = class pAbducted extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => App.Events.effectiveWeek() === 12,
			() => V.raped === -1,
			() => V.arcologyUpgrade.drones !== 1,
			() => V.BodyguardID === 0,
			() => V.PC.career !== "arcology owner",
			() => V.PC.visualAge < 14
		];
	}

	execute(node) {
		V.nextButton = " "; // disable Continue
		let r = [];
		const {
			girlP
		} = getPronouns(V.PC).appendSuffix("P");
		V.raped = 1;

		const contractCost = 1000;
		/** @type {Partial<InstanceType<typeof GenerateNewSlavePram>>} */
		const genParam = {minAge: 22, race: "nonslave", disableDisability: 1};
		const abductor = GenerateNewSlave("XY", genParam);
		abductor.boobs = 100;
		abductor.skill.oral = 0;
		abductor.skill.anal = 0;
		abductor.muscles = Math.max(abductor.muscles, 40);
		abductor.origin = `你因$him企图绑架一名儿童——确切地说，是你——而判处其奴役。`;
		abductor.devotion = -100;
		abductor.trust = -100;
		setHealth(abductor, jsRandom(-40, -20), normalRandInt(15, 3), undefined, 1, random(30, 80));
		abductor.anus = 0;
		abductor.behavioralFlaw = "arrogant";
		abductor.sexualFlaw = "judgemental";

		const {
			He,
			his, he, him,
		} = getPronouns(abductor);

		r.push(`在与一位潜在投资者会面后返回途中，一个不幸的错误转弯把你带进了你生态建筑里相当破败的区域。不知为何，你感到明显的不安。你的疑虑很快得到证实——一个袋子猛地套到了你头上。你抓住袭击者的手腕，挣扎着不让他们彻底把你罩住，`);

		if (overpowerCheck(abductor, V.PC) >= random(1, 100)) {
			r.push(`却发现你完全有能力将他们挡在外面。`);
			V.raped = 0;
		} else {
			r.push(`却发现你实力悬殊太大，根本拦不住他们。`);
		}
		if (V.raped === 0) { // fought back and got stabbed
			App.Events.addParagraph(node, r);
			r = [];
			V.fcnn.push("……在一场冲突后情况稳定，并计划在……之后加强安保措施……");

			r.push(`你迅速占了上风，从袋子里猛地挣脱出来，看清了那个企图绑架你的人。被一个孩子打败显然不在他的计划之中，他别无选择，冷笑着拔出刀，<span class="red">狠狠地将它捅进你的腹部，刀刃穿透你的肠子，温热的血顺着刀柄流淌下来。</span> 意识到自己刚刚做了什么后，他惊慌失措地惊叫着逃跑了，留下你跪倒在地，鲜血从伤口喷涌而出，他的刀还深深地插在你的腹腔里，随着你每一次抽搐，刀刃都更深地扎入你的内脏。`);
			if (V.PC.skill.medicine < 0) {
				r.push(`你从身体里拔出武器时痛叫出声，捂着喷涌的伤口，一瘸一拐地沿来路返回——回到安全之地的路。你失去意识时，世界天旋地转。`);
				App.Events.addParagraph(node, r);
				r = [];
				r.push(`你在硬邦邦的行军床上醒来，迎面盯着一个面容相当憔悴的男人。你惊得跳起来，吓得那男人骂骂咧咧，也把你的缝线扯开了。等你镇定下来、重新缝好伤口后，你意识到自己身处一家特别糟糕的诊所，这家诊所以收费高得离谱而闻名。伤口不重，本应很快愈合，但它会让你暂时无法行动。`);
				if (V.PC.preg > 2 && V.PC.pregKnown) {
					r.push(`你只庆幸它没有伤到你的子宫。情况本可能糟得多。`);
				}
				App.Events.addParagraph(node, r);
				r = [];
				r.push(`提高你摩天大楼的安全措施是个明智之举。或者，你离开公寓时最好带个保镖，否则下次被抢劫时，你的钱包被撕开、缝合得糟糕透顶的伤口，可能会比你现在这处伤更让你痛不欲生，${cashFormatColor(5000, true)} 但至少一周后你就能重新站起来走路了。`);
				App.Events.addParagraph(node, r);
				cashX(-5000, "event");
			} else {
				r.push(`尽管疼痛难忍，你还是咬紧牙关，按住武器周围伤口施压，然后一瘸一拐地沿原路慢慢往回走。没过多久就有人赶来救助你，而你也总算保持住了镇定，及时说明了自己该被送往何处接受治疗。`);
				App.Events.addParagraph(node, r);
				r = [];
				r.push(`你在一张舒适温暖的床上醒来，立刻被一位美丽丰满、胸部饱满的护士迎接，她那柔软的肌肤和诱人的曲线让人移不开眼；这两者都是你为应对严重医疗紧急情况而选择的诊所里熟悉的景象。你身上的伤口虽然不重，只是需要缝几针，很快就能愈合，但接下来的几天你将不得不卧床不起，动弹不得。至少那笔 ${cashFormatColor(1000, true)} 的账单还不算太糟糕。`);
				if (V.PC.preg > 2 && V.PC.pregKnown) {
					r.push(`你只庆幸它没有伤到你的子宫。情况本可能糟得多。`);
				}
				App.Events.addParagraph(node, r);
				r = [];
				r.push(`加强你的生态建筑内的安保是明智之举。或者，离开顶层公寓时带上一名守卫。你无疑是富有收藏家眼中的高价值目标，最好避免今后再遭袭击或刺杀。即便有袭击者的完整描述，他还是逃脱了；只是根本没人有兴趣追捕他。`);
				App.Events.addParagraph(node, r);
				cashX(-1000, "event");
			}
			node.append(App.UI.DOM.passageLink("继续", V.nextLink));
			V.nextButton = "继续";
			App.Utils.scheduleSidebarRefresh();
			V.PC.health.shortDamage = 2;
			V.PC.health.longDamage = 1;
		} else {
			r.push(`你的视线一旦被遮住，袭击者便扫倒你的双腿，把你扔进一个等候着的板条箱里。`);
			r.push(Spoken(abductor, `"乖一点，小${girlP}，保持安静。不想出什么坏事吧，嗯？我可真不想弄坏货品。"`));
			r.push(`身上没有任何束缚，你从袋子中挣脱出来并评估形势。透过透气孔偷看，你能看到自己正被装上一辆运往装卸码头的推车。`);
			App.Events.addParagraph(node, r);

			App.Events.addResponses(node, [
				new App.Events.Result("大声呼救", badEnd),
				new App.Events.Result("保持冷静", scream),
			]);
		}

		function badEnd() {
			const node = new DocumentFragment();
			let r = [];
			r.push(`你发出震耳欲聋的尖叫，迫切希望有人能听见你。`);
			r.push(Spoken(abductor, `"我说你这个小婊子给我闭嘴！"`));
			r.push(`绑匪一脚踢在箱子上，你的头撞到箱壁，箱子和你在翻滚中摔到地上。`);
			r.push(Spoken(abductor, `"Shit!"`));
			r.push(`你失去意识前听到的最后声音，是绑架者在咒骂和吐口水。`);
			App.Events.addParagraph(node, r);

			r = [];
			r.push(`一旦人们意识到你已经失踪，你的生态建筑就会陷入无法无天的状态，声名不佳之徒相互冲突，看谁能夺取建筑的控制权，至少直到新主人到来将他们清理出去。不知过了多久，有人看到一个长得很像 ${V.arcologies[0].name} 失踪主人的奴隶；不过，谁能说那就是你，还是别人呢？你新生活的故事或许值得讲述，但必须在别处讲述。`);
			App.Events.addParagraph(node, r);

			App.Events.addParagraph(node, ["<span class='bold'>游戏结束</span>"]);
			V.ui = "start";
			App.Utils.scheduleSidebarRefresh();
			return node;
		}

		function scream() {
			const node = new DocumentFragment();
			const bounty = 500 * random(3, 6);
			let r = [];
			r.push(`在只有你和绑架者两人的情况下呼救，无异于自找麻烦，所以你紧闭嘴巴，咬着牙忍耐，等待机会。进出生态城的路就那么几条，这个时辰肯定有人来来往往地办自己的事。经历了一段令人作呕的狭窄车厢旅程，还得忍受你那俘虏一边哼着歌，一边用沾满你体液的手指轻抚你的脸颊，等到抵达一处人群熙攘的装卸码头时，你的心跳几乎要从胸腔里跳出来——你突然想到：要是他们只把你当成一个尚未驯服的奴隶，根本不信你的话，那该怎么办？`);
			if (V.PC.actualAge < V.minimumSlaveAge) {
				r.push(`幸运的是，你其实还未成年，所以你凄厉的呼救声很快引来了一群工人。他们将那男人逼到角落，撬开你所在的箱子，让你从里面爬出来，重新踏上坚实的地面。那个企图绑架你的男人意识到自己的计划彻底失败，立刻试图逃跑，却撞上了一个拳头，整个人被打得鼻青脸肿。他很快被粗暴地绑住双手双脚，被拖到你面前，任你发泄愤怒。`);
				abductor.minorInjury = "黑眼圈";
			} else {
				r.push(`有时候简单反而更好，于是你大声喊叫说自己被绑架了，谁若能保证你安全返回，你就把${cashFormat(bounty)}给谁。轻松赚钱的前景很快让你的绑架者被按倒，你被解开并扶了起来。这可能让你花了${cashFormatColor(bounty, true)}，但看到那男人趴在你脚边求饶的样子，也就值了。`);
				cashX(-bounty, "event");
			}
			App.Events.addParagraph(node, r);
			r = [];
			r.push(`加强你的生态建筑中的安保会是明智之举。或者在你离开顶层公寓时带上一名守卫。你无疑是有钱收藏家眼中的高价值目标，最好避免再次被塞进箱子里受辱。`);
			App.Events.addParagraph(node, r);
			V.nextButton = "Continue";
			App.Utils.scheduleSidebarRefresh();
			V.fcnn.push("……在绑架未遂事件之后，计划加强安保措施……");

			App.UI.DOM.appendNewElement("div", node, `现在唯一剩下的问题是如何处置这个准绑架犯。你可以把 ${him} 扔出生态建筑，但反过来对付 ${him} 可能更有趣。`);
			App.UI.DOM.appendNewElement("div", node, `将奴役作为惩罚施加给${cashFormat(contractCost)}将花费${cashFormat(contractCost)}。这样做后立即出售${him}，大约可以带来${cashFormat(slaveCost(abductor) - contractCost)}的收益。`, ["note"]);

			node.append(App.Desc.longSlave(abductor, {market: "generic"}));
			const choices = [];
			if (V.cash >= contractCost) {
				choices.push(new App.Events.Result(`奴役 ${him}`, enslave));
				choices.push(new App.Events.Result(`判处${him}在枷锁中示众一天，然后奴役${him}`, stocks));
				if (V.arcade > 0) {
					choices.push(new App.Events.Result(`将 ${him} 奴役，并判处 ${him} 在街机厅待一个月`, arcade));
				}
				if (V.dairy > 0 && V.dairyRestraintsSetting > 1) {
					choices.push(new App.Events.Result(`奴役 ${him}，并将 ${him} 直接送往工业乳场`, dairy));
				}
				if (V.farmyard > 0) {
					choices.push(new App.Events.Result(`将${him}奴役，并把${him}直接送到农场`, farmyard));
				}
				if (V.seeExtreme > 0) {
					choices.push(new App.Events.Result(`惩罚性地截去${his}的肢体，然后奴役${him}`, amputate));
				}
			} else {
				choices.push(new App.Events.Result(null, null, `你缺乏奴役${him}所需的资金。`));
			}
			choices.push(new App.Events.Result(`公开鞭笞罪犯`, flog));
			App.Events.addResponses(node, choices);
			return node;

			function enslave() {
				const el = new DocumentFragment();
				cashX(forceNeg(contractCost), "slaveTransfer", abductor);
				el.append(`你迅速而利落地办完法律手续和生物识别扫描。当 ${he} 在顶层公寓醒来接受基础奴隶培训时，这个白痴就会后悔得罪了你。`);
				el.append(App.UI.newSlaveIntro(abductor));
				return el;
			}

			function stocks() {
				const el = new DocumentFragment();
				const r = [];
				healthDamage(abductor, 10);
				abductor.behavioralFlaw = "odd";
				abductor.sexualFlaw = "hates penetration";
				abductor.anus = 2;
				seX(abductor, "oral", "public", "penetrative", 23);
				seX(abductor, "anal", "public", "penetrative", 12);
				if (abductor.vagina > -1) {
					abductor.vagina = 2;
					seX(abductor, "vaginal", "public", "penetrative", 12);
					if (random(1, 100) > 60 && isFertile(abductor)) {
						knockMeUp(abductor, 100, 0, -2);
					}
				} else {
					seX(abductor, "anal", "public", "penetrative", 12);/* even more anal */
				}
				cashX(forceNeg(contractCost), "slaveTransfer", abductor);

				r.push(`你宣布 ${his} 的洞对整个生态建筑而言都是可以随意使用的。${He} 在枷锁中度过折磨人的一天，随后被拖去奴役；由于 ${his} 的磨难，${He} 有些 <span class="health dec">狼狈不堪</span>，并且 <span class="red">举止古怪</span>，${his} 全身淤青，精液从 ${his} <span class="lime">松弛的</span> 肛门${(abductor.vagina > -1) ?  流出` and <span class="lime">fucked-out</span> pussy` : ``}。公众<span class="green">享受着这份乐趣。</span>`);
				repX(500, "event");
				V.arcologies[0].prosperity += 2;
				r.push(App.UI.newSlaveIntro(abductor));
				App.Events.addParagraph(el, r);
				return el;
			}

			function arcade() {
				assignJob(abductor, "be confined in the arcade");
				abductor.sentence = 4;
				cashX(forceNeg(contractCost), "slaveTransfer", abductor);
				newSlave(abductor);/* skip New Slave Intro */
				return `你迅速而谨慎地完成了法律手续和生物识别扫描。当${he}醒来，发现${he}动弹不得，而且一根阴茎插在${his}的屁股里时，那个白痴会大吃一惊。`;
			}

			function dairy() {
				const el = new DocumentFragment();
				const r = [];
				assignJob(abductor, "在乳制品工厂工作");
				cashX(forceNeg(contractCost), "slaveTransfer", abductor);
				r.push(`你迅速而谨慎地完成了法律手续和生物特征扫描。那个白痴会醒过来`);
				if (V.dairyStimulatorsSetting > 1) {
					r.push(`痛苦不堪，因为 ${his} 的肛门接受了直肠水疗娃娃。`);
				} else {
					r.push(`发现${his}的胸部开始胀奶。`);
				}
				abductor.boobs += 300;
				newSlave(abductor); /* skip New Slave Intro */
				App.Events.addNode(el, r);
				return el;
			}

			function farmyard() {
				const el = new DocumentFragment();
				const actions = [`${V.seeBestiality ? 'getting fucked by' : 'putting on shows with'}种动物`];
				if (V.farmyardShows < 2) {
					actions.push(`在田地里劳作`);
				}
				const r = [];
				assignJob(abductor, "作为农场工人工作");
				cashX(forceNeg(contractCost), "slaveTransfer", abductor);
				r.push(`你迅速而谨慎地完成了法律手续和生物识别扫描。那个白痴会在${V.farmyardName}醒来，在那里${he}将在余下的${his}天里${toSentence(actions)}。`);
				newSlave(abductor);/* skip New Slave Intro */
				App.Events.addNode(el, r);
				return el;
			}

			function amputate() {
				const el = new DocumentFragment();
				const r = [];
				healthDamage(abductor, 20);
				removeLimbs(abductor, "all");
				abductor.behavioralFlaw = "odd";
				cashX(forceNeg(contractCost), "slaveTransfer", abductor);
				r.push(`你想让 ${him} 为 ${he} 试图对你做的事而受苦。你确保 ${he} 在 ${he} 被绑上自动手术台时完全清醒。你非常享受看着 ${him} 挣扎，同时 ${his} 的四肢被一条条取下。当然，<span class="health dec">${his} 的健康受到了影响</span>，而这段可怕的经历让 ${him} <span class="red">举止古怪。</span> 在 ${he} 稳定下来后，就被送到顶层公寓进行基础奴隶驯化。你倒想看看 ${him} 没了胳膊和腿还怎么再把你掳走。`);
				if (abductor.balls > 0) {
					const geld = function() {
						const el = new DocumentFragment();
						const r = [];
						healthDamage(abductor, 20);
						abductor.balls = 0;
						abductor.devotion -= 25;
						abductor.trust -= 25;
						cashX(forceNeg(contractCost), "slaveTransfer", abductor);
						r.push(`你想让 ${him} 为 ${he} 企图对你耍的花招而受苦。你确保 ${he} 完全清醒，同时 ${he} 被绑上自动手术台，还特意粗鲁地揉弄 ${his} 的睾丸。你很享受看着 ${him} 在 ${his} 的睾丸被摘除时挣扎。等 ${he} 能重新站起来后，就送去顶层公寓接受基础奴隶驯化。`);
						r.push(App.UI.newSlaveIntro(abductor));
						App.Events.addNode(el, r);
						return el;
					};
					App.Events.addResponses(el, [new App.Events.Result(`奴役罪犯并阉割 ${him}`, geld)]);
				}
				App.Events.addNode(el, r);
				return el;
			}

			function flog() {
				const el = new DocumentFragment();
				const r = [];
				r.push(`自然地，这个可怜虫会被扔出摩天大楼，但必须先树立一个榜样。自由的人必须明白，那些对他们犯下暴行的罪犯将受到严厉惩罚。抗议的罪犯被剥光衣服，在摩天大楼的长廊上被鞭打，然后满身流血地被护送出去。公众<span class="green">赞成这种严厉的惩罚。</span>`);
				repX(500, "event");
				App.Events.addNode(el, r);
				return el;
			}
		}
	}
};
