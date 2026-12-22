// cSpell:ignore orphanloli

App.Events.REMalefactor = class REMalefactor extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.arcologyUpgrade.drones === 1
		];
	}

	actorPrerequisites() {
		return [];
	}

	get weight() {
		return (V.rep / 150) > (random(1, 100)) ? 2 : 1; // Chance to have doubled odds.
	}

	execute(node) {
		let r = [];
		/** @type {FC.Race} */
		let fakeRace;
		/** @type {FC.Race} */
		let realRace;
		App.UI.StoryCaption.encyclopedia = "Free Cities Justice";

		/** @type {Array<"addict"|"whore"|"businesswoman"|"liberator"|"anchorBaby"|"mule"|"rapist"|"orphanloli"|"escapee"|"passfail">} */
		const malefactorArray = ["addict", "whore"];
		if (V.seeDicks !== 100) {
			malefactorArray.push("businesswoman");
			malefactorArray.push("liberator");
			if (V.seePreg !== 0) {
				malefactorArray.push("anchorBaby");
				if (V.arcologies[0].FSRepopulationFocus < 50) {
					malefactorArray.push("mule");// blends right in
				}
			}
		}
		if (V.seeDicks !== 0) {
			malefactorArray.push("rapist");
		}
		if (V.minimumSlaveAge <= 12) {
			malefactorArray.push("orphanloli");
		}
		if (V.arcologies[0].FSPaternalist < 50) {
			malefactorArray.push("escapee");
		}
		if (V.arcologies[0].FSSupremacistLawME + V.arcologies[0].FSSubjugationistLawME > 0) {
			malefactorArray.push("passfail");
		}
		const malefactor = malefactorArray.random();

		/** @type {FC.SlaveState} */
		const slave = makeMalefactor();

		const {
			He, His,
			he, his, him, himself, girl, woman
		} = getPronouns(slave);

		const {hisU} = getNonlocalPronouns(V.seeDicks).appendSuffix("U");
		r.push(`${capFirstChar(V.assistant.name)}提醒你，有一个`);
		if (malefactor === "mule") {
			r.push(`potential`);
		}
		r.push(`罪犯已被你的安保系统发现并由无人机拘留。犯罪在你的生态建筑中极其罕见，`);
		if (malefactor !== "liberator") {
			r.push(`因为没有什么能逃过无处不在的监控系统的注意。`);
		}

		switch (malefactor) {
			case "addict":
				r.push(`罪犯通常要么太愤怒，要么太无知，要么太愚蠢，以至于不明白小打小闹的犯罪不可能成功。这属于最后一种情况；一名正遭受严重催情剂戒断反应的 ${girl} 试图闯进一家售卖这种东西的商店。${He} 现在正躺着`);
				if (V.seePee === 1) {
					r.push(`在${his}自己的一滩尿液中`);
				} else {
					r.push(`面朝下趴在人行道上`);
				}
				r.push(`${his}的屁股里卡着一发泰瑟弹；肇事的无人机殷勤地悬停在旁边，只要${he}稍有动弹，就给${him}再来一记电击。`);
				break;
			case "escapee":
				r.push(`这是一起简单的流浪罪案件; sleeping on the streets (due to penury rather than inebriation) breaks an implicit contract all visitors to the arcology sign by coming here. The criminal is anything but usual, however. ${He} 显示出长期极端激素操控的迹象，并且曾 ${his} Achilles tendons clipped. Camera records show ${him} 随一批货物爬了进来。 ${He}'s 身穿破烂衣衫，而你找不到任何关于 ${him} anywhere. The growing crowd is convinced ${he}'作为一名逃奴，长得越来越丑。`);
				break;
			case "anchorBaby":
				r.push(`这很可能是又一起奴隶企图逃跑的事件，或者可能是走私行动。被发现的原因是，最近被送进穹顶货运站的一个货柜里持续传出呻吟声，引来了一群好奇的围观者。视频画面显示货柜被打开，里面是一名怀孕严重的`);
				if (slave.physicalAge > 30) {
					r.push(`${woman}`);
				} else if (slave.physicalAge > 19) {
					r.push(`young ${woman}`);
				} else if (slave.physicalAge > 12) {
					r.push(`teenager`);
				} else {
					r.push(`little ${girl}`);
				}
				r.push(`踉跄走出，怀里紧抱新生儿 ${his} breast and struggling to hold back ${his} second child from being born. From what little language ${he} knows, ${he} 似乎认为仅仅在你的生态建筑里生育就足以成为正式公民; as expected, ${he} squats and pushes out the other brat as you arrive. The growing crowd is becoming unruly, and ${his} 不会说这种语言让情况雪上加霜; 局势随时可能恶化，完全取决于你的下一步行动。`);
				break;
			case "orphanloli":
				r.push(`这是一起简单的流浪罪案件; sleeping on the streets (due to penury rather than inebriation) breaks an implicit contract all visitors to the arcology sign by coming here. Several reports of petty theft were made in the area recently as well. The criminal is anything but usual, however. ${He} is very young, emaciated, and desperate. Camera records show ${him} 从通风口爬了进来。 ${He}'s 衣衫褴褛，攥着一个大概是偷来的苹果，而你找不到任何关于……的记录 ${him} anywhere. The growing crowd is convinced ${he}'s an escaped slave, and ${his} 不会说这种语言让情况雪上加霜; 局势随时可能恶化，完全取决于你的下一步行动。`);
				break;
			case "businesswoman":
				r.push(`不过，你的一名租户——一位向来颇受尊敬的商界${woman}——似乎偏离了正道。看来${his}的生意出现了决定性的恶化，于是${he}试图在无人察觉之前掏空${his}客户们的资金并离开你的生态建筑群。对${him}而言不幸的是，由${V.assistant.name}控制的安全无人机对此洞若观火。${capFirstChar(V.assistant.name)}以机器般的效率整理出了你所见过的最完整的企业渎职证据。你那可鄙的租户与你签下的合同包含禁止盗窃的条款。${He}完全任你处置。`);
				break;
			case "whore":
				r.push(`不过，你的一名租户——一名自由妓女——似乎一直在有计划地偷窃客户的钱财。${He}行事隐秘，一度得以逍遥法外，但如今被当场抓获。发现${him}的嫖客试图阻止${him}，而${he}对他动了手。和许多妓女一样，${he}在${his}手提包里带着武器，那名男子受了重伤。${capFirstChar(V.assistant.name)}以机器般的效率整理出一份惊人的档案，其中有视频记录，也有先前顾客的个人证词——他们如今明白了自己的财物去了哪里——还有今日受害者伤势的骇人影像。你那可鄙的租户与你签下的合同包含禁止此类行为的条款。${He}完全任你处置。`);
				break;
			case "rapist":
				r.push(`然而，似乎你的一位租客决定强奸了一位自由女性。不到十分钟，${V.assistant.name}就以非人般的效率收集了视频录像、物证，甚至受害者的证词，这与前两者非常一致。你那可悲的租客与你签订了一份合同，其中包含了禁止此类行为的条款。${He}完全任你处置，你可以随意折磨、羞辱，甚至将她交予最残酷的刑罚。她的身体已被玷污，她的泪水浸湿了地面，她的羞辱将永远铭刻在你的意志之下。`);
				break;
			case "mule":
				r.push(`However some individuals still make attempts to fool them. In this case, the cameras are fixed on a clearly pregnant, and hugely at that, ${woman} as ${he} works ${his} way through the crowded market sectors. You watch as ${he} 不断撞到其他顾客和摊位，停下来道歉后才继续往前走 ${his} way, as if ${he} wasn't familiar with ${his} gravid swell. ${His} 身体也明显发育不足，对于一个随时可能生下四胞胎的人来说; thin, with barely any hips to speak of and a pert bust clearly not swollen with milk. She even walks like a woman not burdened with nine months of gestating a single, let alone multiples. As ${he} stumbles under ${his} own weight, ${his} shirt rides up, giving you a clear view of the deep red stretch marks of a belly that grew far faster than it could handle. You've seen enough and order the drones to corral ${him} until security arrives. ${His} 当它们围拢过来时，她的表情从恐惧转为 ${him} to panic as a groan escapes ${his} 嘴唇上。 ${He} grabs ${his} stomach as a capsule falls to the floor. As another contraction hits ${him}, ${he} 倒在地，开始 "give birth" to ${his} illegal cargo.`);
				if (V.bellyImplants === 1) {
					r.push(`${He}很可能有一个设计用来在${his}子宫内携带异物的腹部植入物，而由于失去了${his}的镇定，现在正排出其内容物。`);
				} else {
					r.push(`你完全不知道自己在目睹什么，直到`);
					if (V.assistant.name === "your personal assistant") {
						r.push(`你的私人助理调出一则可填充子宫植入物的广告`);
					} else {
						r.push(`${V.assistant.name}向你介绍一种可填充的子宫定位植入物`);
					}
					r.push(`${he}可能已经安装的那个。`);
				}
				r.push(`${He}很容易被拘留，${his}的违禁品也被没收，只要嘲笑的围观人群被驱散到足以靠近${him}。`);
				break;
			case "liberator":
				r.push(`but this is a special case. A well-muscled, well-armed ${woman} was caught attempting to smuggle a slave owned by one of your tenants out of the arcology. Though the slave surrendered immediately (and will be dealt with by ${hisU} owner), 这名自命解放者的女子被你的安保无人机抓获。 ${He} destroyed two of them and caused <span class="red">other minor damage</span> that will require a small sum to repair, but was eventually subdued. The drones had to expend a great deal of nonlethal ordnance to bring ${him} down and keep ${him} down, but ${he} 现在完全任你处置。`);
				cashX(forceNeg(1000), "event", slave);
				break;
			case "passfail":
				r.push(`Nevertheless, it seems one of your tenants, a rather ordinary white collar worker, has been severely wounded in a freak industrial accident, to the point that a blood transfusion was needed. In the course of doing so, an arcology hospital's autosurgery noted several genetic discrepancies and alerted a few nearby drones. Simply put, while the ${woman} appears to be a normal ${fakeRace} ${woman}, 这是多次整容手术的结果; ${he} is actually ${realRace}. 你的生态建筑法律规定， ${realRace} 种族的成员只配为奴，与优越的 ${fakeRace} people. That a ${addA(realRace)} ${girl} 通过这种欺骗和欺诈手段获得相对较高的阶级和权力，被你的许多市民视为骇人听闻之事，因此 ${he} was placed under arrest before ${he} even awoke from surgery. ${He} 现在完全任你处置。`);
		}

		const contractCost = 1000;
		const cost = slaveCost(slave) - 1000;
		App.Events.addParagraph(node, r);

		App.UI.DOM.appendNewElement("p", node, `将奴役作为惩罚将花费 ${cashFormat(contractCost)}。这样做后立即出售 ${him}，大约能获得 ${cashFormat(cost)}。`, ["note"]);
		node.append(App.Desc.longSlave(slave, {market: "generic"}));

		const choices = [];
		if (V.cash >= contractCost) {
			choices.push(
				new App.Events.Result(`Enslave ${him}`, enslave),
				new App.Events.Result(`判处${him}在枷锁中示众一天，然后奴役${him}`, stocks),
			);
			if (V.arcade > 0) {
				choices.push(new App.Events.Result(`将 ${him} 奴役，并判处 ${him} 在街机厅待一个月`, arcade));
			}
			if (malefactor !== "mule") {
				if (V.dairy > 0) {
					if (V.dairyRestraintsSetting > 1) {
						choices.push(new App.Events.Result(`奴役 ${him}，并将 ${him} 直接送往工业乳场`, dairy));
					}
				}
			}
			if (V.seeExtreme > 0) {
				choices.push(new App.Events.Result(`惩罚性地截去${his}的肢体，然后奴役${him}`, amp));
				if (malefactor === "rapist" && slave.balls > 0) {
					choices.push(new App.Events.Result(`奴役罪犯并阉割 ${him}`, geld));
				}
			}
			if (malefactor === "orphanloli") {
				choices.push(new App.Events.Result(`Adopt ${him}`, adopt));
			}
		} else {
			choices.push(new App.Events.Result(null, null, `你缺乏奴役${him}所需的资金。`));
		}
		if (malefactor === "anchorBaby") {
			choices.push(new App.Events.Result(`Grant ${him} citizenship`, citizenship));
		}
		choices.push(new App.Events.Result(`公开鞭笞罪犯`, flog));
		if (malefactor === "liberator") {
			choices.push(new App.Events.Result(`允许${he}试图偷窃的奴隶主鞭打${him}`, ownerFlog));
		}

		choices.push(new App.Events.Result(`Sell ${him} immediately`, sell));

		App.Events.addResponses(node, choices);

		function enslave() {
			const frag = document.createDocumentFragment();
			r = [];

			cashX(forceNeg(contractCost), "slaveTransfer", slave);
			switch (malefactor) {
				case "addict":
					r.push(`你迅速而谨慎地完成法律程序和生物识别扫描。被定罪者在过程结束时恢复了足够的体力，开始虚弱地自慰，而 ${he} 开始恳求修复。然后你前往顶层公寓进行基本的奴隶诱导。`);
					break;
				case "escapee":
					r.push(`你迅速而干脆地完成了法律手续和生物识别扫描。整个过程中${He}一直瘫软无力，直到${he}被奴役时，才勉强恢复神智，隐约明白自己的处境。`);
					break;
				case "orphanloli":
					r.push(`你迅速而利落地办完法律手续和生物识别扫描。${He} 在整个过程中一直抽泣，不过一旦 ${he} 意识到当奴隶意味着有免费食物，就停止了哭泣。`);
					break;
				case "anchorBaby":
					r.push(`你迅速而利落地完成了法律手续和生物识别扫描。${He}一直尖叫着“公民身份”，直到${his}的孩子们被从${him}身边带走，而${he}被推去顶层公寓接受基础奴隶引导。`);
					break;
				case "businesswoman":
				case "mule":
				case "passfail":
				case "rapist":
				case "whore":
					r.push(`你迅速且毫不费力地完成了法律手续和生物识别扫描。被定罪的人在整个过程中哭泣和恳求，直到你对他们的抱怨感到厌烦并施加惩罚。然后他们被送往顶层公寓进行基本的奴隶引导。`);
					break;
				case "liberator":
					r.push(`你迅速而谨慎地完成了法律手续和生物特征扫描。尽管这位所谓的解放者当然已被束缚、解除武装，并且仍处于镇静状态，但${he}随时可能醒来。根据无人机日志，${he}醒来时，${he}很可能会变得暴力。`);
			}
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function stocks() {
			const frag = document.createDocumentFragment();
			r = [];

			healthDamage(slave, 10);
			slave.behavioralFlaw = "odd";
			slave.sexualFlaw = "hates penetration";
			slave.anus = 2;
			const fuckCount = random(20, 35);
			seX(slave, "anal", "public", "penetrative", fuckCount);
			if (slave.vagina > -1) {
				if (slave.vagina < 2) {
					slave.vagina = 2;
				}
				if (isFertile(slave) && slave.eggType === "human") {
					r.push(knockMeUp(slave, 40, 2, -2));
				}
				seX(slave, "vaginal", "public", "penetrative", fuckCount * 2);
			}
			cashX(forceNeg(contractCost), "slaveTransfer", slave);
			switch (malefactor) {
				case "addict":
					r.push(`你宣布${his}的洞对整个生态建筑群都是可以随意使用的，因为${he}总得设法偿还${his}欠社会的债。${He}在颈手枷中度过受尽折磨的一天，随后被拖去沦为奴隶，因${his}的折磨而有些<span class="health dec">狼狈不堪</span>，且<span class="red">举止古怪</span>，${his}浑身淤青，精液从${his} <span class="lime">松开的</span>肛门${(slave.vagina > -1) ? ' and <span class="lime">fucked-out</span> pussy' : ""}流出。公众<span class="reputation inc">很享受这场乐子。</span>`);
					break;
				case "escapee":
					r.push(`你宣布${his}的洞对整个生态建筑群都是可以随意使用的，这样所有自由公民只要愿意，都能短暂地拥有${him}。${He}在颈手枷中度过受尽折磨的一天，随后被拖去沦为奴隶，因${his}的折磨而有些<span class="health dec">狼狈不堪</span>，且<span class="red">举止古怪</span>，${his}浑身淤青，精液从${his} <span class="lime">松开的</span>肛门${(slave.vagina > -1) ? ' and <span class="lime">fucked-out</span> pussy' : ""}流出。公众<span class="reputation inc">很享受这场乐子。</span>`);
					break;
				case "orphanloli":
					r.push(`你宣布${his}的洞可供整个生态建筑的人随意使用，因此所有自由公民只要愿意，都能短暂地占有${him}。${He}戴着木枷度过了痛苦的一天，随后被拖去沦为奴隶；<span class="health dec">彻底崩溃</span>，这是因${his}的折磨所致，${his}浑身布满瘀伤，精液从${his} <span class="lime">松弛的</span>肛门${(slave.vagina > -1) ? ' and <span class="lime">fucked-out</span> pussy' : ""}流出。公众<span class="reputation inc">很享受这场乐子。</span>`);
					applyMindbroken(slave, slave.intelligence);
					break;
				case "anchorBaby":
					r.push(`You declare ${his} 全身的洞任整个生态建筑随意使用; since ${he} 想要孕育未来的奴隶，你的生态建筑不妨享有为它们提供父种的荣幸。 ${He} 在枷锁中度过痛苦的一天后 ${his} 孩子们先被送到奴隶孤儿院，然后多少被拉去奴役 <span class="health dec">the worse for wear</span> and <span class="red">acting oddly</span> due to ${his} ordeal, bruises all over ${his} body, cum leaking from ${his} <span class="lime">loosened</span> anus${(slave.vagina > -1) ? ' and <span class="lime">fucked-out</span> pussy' : ""}. The public <span class="reputation inc">enjoys the fun.</span>`);
					break;
				case "businesswoman":
					r.push(`你宣布${his}的洞可供整个生态建筑的人随意使用，以抵偿${his}的罪行。${He}戴着木枷度过了痛苦的一天，随后被拖去沦为奴隶；有些<span class="health dec">狼狈不堪</span>，并且<span class="red">举止古怪</span>，这是因${his}的折磨所致，${his}浑身布满瘀伤，精液从${his} <span class="lime">松弛的</span>肛门${(slave.vagina > -1) ? ' and <span class="lime">fucked-out</span> pussy' : ""}流出。公众<span class="reputation inc">很享受这场乐子。</span>`);
					break;
				case "whore":
					r.push(`你宣布${his}的洞可供整个生态建筑的人随意使用，以抵偿${his}的盗窃行为。${He}戴着木枷度过了痛苦的一天，随后被拖去沦为奴隶；有些<span class="health dec">狼狈不堪</span>，并且<span class="red">举止古怪</span>，这是因${his}的折磨所致，${his}浑身布满瘀伤，精液从${his} <span class="lime">松弛的</span>肛门${(slave.vagina > -1) ? ' and <span class="lime">fucked-out</span> pussy' : ""}流出。公众<span class="reputation inc">很享受这场乐子。</span>`);
					break;
				case "rapist":
					r.push(`你宣布${his}的洞可供整个生态建筑的人随意使用。${He}戴着木枷度过了痛苦的一天，随后被拖去沦为奴隶；有些<span class="health dec">狼狈不堪</span>，并且<span class="red">举止古怪</span>，这是因${his}的折磨所致，${his}浑身布满瘀伤，精液从${his} <span class="lime">松弛的</span>肛门${(slave.vagina > -1) ? ' and <span class="lime">fucked-out</span> pussy' : ""}流出。公众<span class="reputation inc">很享受这场乐子。</span>`);
					break;
				case "mule":
					r.push(`你宣布${his}的洞在整个生态建筑中任人取用，作为试图偷运一剂而不是直接接受的惩罚。${He}在枷锁中度过煎熬的一天，随后被拖去奴役，由于${his}的折磨，<span class="health dec">状况相当糟糕</span>，而且<span class="red">举止古怪</span>，${his}浑身是淤青，精液从${his}<span class="lime">松弛的</span>肛门${(slave.vagina > -1) ? ' and <span class="lime">fucked-out</span> pussy' : ""}中流出。公众<span class="reputation inc">很享受这场乐趣。</span>`);
					break;
				case "liberator":
					r.push(`奴隶所有权是你在生态建筑中建立的社会基石，而这个${woman}试图破坏它。因此${His}的洞在整个生态建筑中任人取用。${He}在枷锁中度过煎熬的一天，随后被拖去奴役，由于${his}的折磨，<span class="health dec">状况相当糟糕</span>，而且<span class="red">举止古怪</span>，${his}浑身是淤青，精液从${his}<span class="lime">松弛的</span>肛门${(slave.vagina > -1) ? ' and <span class="lime">fucked-out</span> pussy' : ""}中流出。公众<span class="reputation inc">很享受这场乐趣，</span>事件的传闻传开后，小奴隶主们<span class="green">受到鼓励，与你的生态建筑做生意</span>。`);
					break;
				case "passfail":
					r.push(`You declare ${his} 全身的洞任整个生态建筑随意使用; after all, ${he} 确实想待在许多 ${fakeRace} people, didn't ${he}? ${He} 在刑枷中度过痛苦的一天，随后被拖去奴役，算是吧 <span class="health dec">the worse for wear</span> and <span class="red">acting oddly</span> due to ${his} ordeal, bruises all over ${his} body, cum leaking from ${his} <span class="lime">loosened</span> anus${(slave.vagina > -1) ? ' and <span class="lime">fucked-out</span> pussy' : ""}. The public <span class="reputation inc">enjoys the fun.</span>`);
			}
			repX(500, "event", slave);
			V.arcologies[0].prosperity += 2;
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function arcade() {
			const frag = document.createDocumentFragment();
			r = [];

			r.push(assignJob(slave, "被关在拱廊里"));
			slave.choosesOwnAssignment = 0;
			slave.sentence = 4;
			cashX(forceNeg(contractCost), "slaveTransfer", slave);
			switch (malefactor) {
				case "addict":
					r.push(`你迅速而谨慎地完成了法律手续和生物特征扫描。到流程结束时，被判刑者恢复了些许力气，开始虚弱地自慰，即使${he}已经开始乞求一剂药。当${he}得知${he}要被送往拱廊时，${he}反倒稍微放松了些，因为${he}听说那里的妓女能得到毒品。公众<span class="reputation inc">期待</span>在那里见到${him}，尤其是${he}曾试图入室行窃的那家店的店主。`);
					break;
				case "escapee":
				case "orphanloli":
					r.push(`你迅速完成了法律手续和生物特征扫描，并告诉人群${his}的洞将在一小时内于拱廊开放。公众<span class="reputation inc">期待</span>在那里见到${him}，愤怒地怀疑${him}是逃犯，并且很高兴能参与对${his}的惩罚。`);
					break;
				case "anchorBaby":
					r.push(`你迅速办完法律手续和生物识别扫描，并让人把${his}个孩子带走。被判刑者在整个过程中尖声叫嚷，表达${his}不满，直到你厌倦了这哭闹，便给${him}注射镇静剂，准备将其幽禁在拱廊街。公众<span class="reputation inc">期待</span>在那里见到${him}，并争相看谁能把又一个孩子灌进${his}的子宫。`);
					break;
				case "businesswoman":
				case "mule":
				case "passfail":
				case "rapist":
				case "whore":
					r.push(`你迅速而谨慎地办完法律手续和生物识别扫描。那个死囚在整个过程中一直抽泣哀求，直到你听腻了这种哭喊，便给${him}注射镇静剂，将其砌进拱廊里。公众<span class="reputation inc">期待</span>在那里看到${him}，并讨回一点自己的公道。`);
					break;
				case "liberator":
					r.push(`你迅速而谨慎地办完法律手续和生物识别扫描。尽管这位所谓的解放者当然已被束缚、解除武装且仍处于镇静状态，${he}仍可能随时醒来。最好先把${him}束缚起来，供公众在拱廊街使用。公众<span class="reputation inc">期待</span>在那里见到${him}。`);
			}
			repX(250, "event", slave);
			newSlave(slave); /* skip New Slave Intro */

			App.Events.addParagraph(frag, r);
			return frag;
		}

		function dairy() {
			const frag = document.createDocumentFragment();
			r = [];

			r.push(assignJob(slave, "work in the dairy"));
			cashX(forceNeg(contractCost), "slaveTransfer", slave);
			switch (malefactor) {
				case "addict":
					r.push(`你迅速而谨慎地完成法律程序和生物识别扫描。被定罪者接受了一种镇静剂，以为是兴奋剂，然后 ${his} 的无意识身体被安装到 ${V.dairyName} 中。公众 <span class="reputation inc">接受</span> 这是一种适当的惩罚，特别是当你放出瘾君子的`);
					if (V.dairyStimulatorsSetting > 1) {
						r.push(`痛苦，当 ${his} 的肛门适应以容纳直肠 dildo 润滑时，`);
					} else if ((V.dairyPregSetting > 1) && (slave.vagina > 0)) {
						r.push(`不适感随着${his} pussy 适应工业生产而加剧，`);
					} else {
						r.push(`当它们被粗暴地挤奶时，乳房`);
					}
					r.push(`以及一份关于实验性排毒流程的详尽报告，该流程用于确保 ${he} 产出的乳汁不受污染。`);
					break;
				case "escapee":
					r.push(`你迅速完成法律手续和生物识别扫描。被定罪的人已经彻底崩溃，无法抵抗，当 ${he} 被安装到 ${V.dairyName} 上时，公众 <span class="reputation inc"> 接受 </span> 这种惩罚是适当的，特别是当你放出逃犯的视频时。`);
					if (V.dairyStimulatorsSetting > 1) {
						r.push(`痛苦，当 ${his} 的肛门适应以容纳直肠 dildo 润滑时，`);
					} else if ((V.dairyPregSetting > 1) && (slave.vagina > 0)) {
						r.push(`不适感随着${his} pussy 适应工业生产而加剧。`);
					} else {
						r.push(`当它们被粗暴地挤奶时，乳房。`);
					}
					break;
				case "orphanloli":
					r.push(`你迅速办完法律手续和生物识别扫描。被判刑者太虚弱，${he}被安装进${V.dairyName}时无力反抗，但${he}一直哭泣。公众<span class="reputation inc">接受</span>这是适当的惩罚，尤其是当你公布那名逃脱者的`);
					if (V.dairyStimulatorsSetting > 1) {
						r.push(`痛苦，当 ${his} 的肛门适应以容纳直肠 dildo 润滑时，`);
					} else if ((V.dairyPregSetting > 1) && (slave.vagina > 0)) {
						r.push(`痛苦，当 ${his} 一度紧致的阴道适应工业繁殖时。`);
					} else {
						r.push(`初生的乳房被粗暴地挤奶。`);
					}
					break;
				case "anchorBaby":
					r.push(`你迅速而谨慎地完成法律程序和生物识别扫描，然后让 ${his} 的孩子被带走。被定罪者以绝望带来的能量抗拒被安装到 ${V.dairyName} 中。公众 <span class="reputation inc">接受</span> 这是一种适当的惩罚，特别是当你放出罪犯的`);
					if (V.dairyPregSetting > 1 && slave.vagina > 0) {
						r.push(`不适感随着${his}的阴道适应工业生产，以及一份详细说明在十八年九个月后出售${his}下一批奴隶产品的前景说明书。`);
					} else if (V.dairyStimulatorsSetting > 1) {
						r.push(`痛苦，当 ${his} 的肛门适应以容纳直肠 dildo 润滑时，`);
					} else {
						r.push(`当它们被粗暴地挤奶时，乳房。`);
					}
					break;
				case "businesswoman":
					r.push(`你迅速而谨慎地完成法律程序和生物识别扫描。被定罪者以绝望产生的能量抗拒在 ${V.dairyName} 中的安装。公众 <span class="reputation inc">接受</span> 这是适当的惩罚，尤其是当你放出罪犯的视频时`);
					if (V.dairyPregSetting > 1 && slave.vagina > 0) {
						r.push(`不适感随着 ${his} 阴道适应工业繁殖而产生，同时还有一份文件详细说明了 ${his} 第一个奴隶产品在十八年九个月后计划出售的安排。`);
					} else if (V.dairyStimulatorsSetting > 1) {
						r.push(`痛苦，当 ${his} 的肛门适应以容纳直肠 dildo 润滑时，`);
					} else {
						r.push(`当它们被粗暴地挤奶时，乳房。`);
					}
					break;
				case "whore":
					r.push(`你迅速而谨慎地完成法律程序和生物识别扫描。被定罪者以绝望产生的能量抗拒在 ${V.dairyName} 中的安装。公众 <span class="reputation inc">接受</span> 这是适当的惩罚，尤其是当你放出罪犯的视频时`);
					if (V.dairyPregSetting > 1 && slave.vagina > 0) {
						r.push(`当${his}经常使用的阴道适应工业生产时，感到不适。`);
					} else if (V.dairyStimulatorsSetting > 1) {
						r.push(`不适感，因为${his}经常被使用的肛门正在适应以容纳肛门 dildo 的润滑。`);
					} else {
						r.push(`当它们被粗暴地挤奶时，乳房。`);
					}
					break;
				case "rapist":
					r.push(`你迅速而谨慎地完成法律程序和生物识别扫描。被定罪者以绝望产生的能量抗拒在 ${V.dairyName} 中的安装。公众 <span class="reputation inc">接受</span> 这是适当的惩罚，尤其是当你放出强奸犯的视频时`);
					if (V.dairyStimulatorsSetting > 1) {
						r.push(`痛苦，当 ${his} 的肛门适应以容纳直肠 dildo 润滑时，`);
					} else {
						r.push(`新长出的乳房被粗暴地挤奶。`);
					}
					break;
				case "liberator":
					r.push(`你迅速而谨慎地完成法律程序和生物识别扫描。被定罪者以绝望产生的能量抗拒在 ${V.dairyName} 中的安装。公众 <span class="reputation inc">接受</span> 这是适当的惩罚，尤其是当你放出罪犯的视频时`);
					if (V.dairyPregSetting > 1 && slave.vagina > 0) {
						r.push(`不适感随着${his} pussy 适应工业生产而加剧，`);
					} else if (V.dairyStimulatorsSetting > 1) {
						r.push(`当${his}的肛门适应以容纳直肠 dildo 润滑时，感到不适。`);
					} else {
						r.push(`当它们被粗暴地挤奶时，乳房`);
					}
					r.push(`以及一份关于这种能够承受高强度运作压力的健壮身体可能具备的生产力的报告。`);
					break;
				case "passfail":
					r.push(`你迅速办完法律手续和生物识别扫描。被判刑者太虚弱，${he}被安装进${V.dairyName}时无力反抗，但${he}一直哭泣。公众<span class="reputation inc">接受</span>这是适当的惩罚，尤其是当你公布那名罪犯的`);
					if (V.dairyPregSetting > 1 && slave.vagina > 0) {
						r.push(`不适感随着${his} pussy 适应工业生产而加剧。`);
					} else if (V.dairyStimulatorsSetting > 1) {
						r.push(`当${his}的肛门适应以容纳直肠 dildo 润滑时，感到不适。`);
					} else {
						r.push(`当它们被粗暴地挤奶时，乳房。`);
					}
			}
			repX(250, "event", slave);
			newSlave(slave);/* skip New Slave Intro */

			App.Events.addParagraph(frag, r);
			return frag;
		}

		function amp() {
			const frag = document.createDocumentFragment();
			r = [];

			healthDamage(slave, 20);
			removeLimbs(slave, "all");
			slave.behavioralFlaw = "odd";
			cashX(forceNeg(contractCost), "slaveTransfer", slave);
			switch (malefactor) {
				case "addict":
					r.push(`必须树立一个榜样。自由民必须明白，对他们犯下暴行的罪犯将受到严惩。抗议的罪犯被剥光衣服，在公开视频直播中被塞进你的远程手术室。${He}乞求着想要修复，直到${he}意识到即将发生什么，那时${he}转而徒劳地挣扎逃跑。当然，<span class="health dec">${his}的健康受到影响</span>，可怕的经历让${him} <span class="red">举止古怪。</span> 然后被送到顶层公寓进行基本的奴隶驯化。公众<span class="reputation inc">赞同这种严厉。</span>`);
					break;
				case "escapee":
					r.push(`必须树立一个榜样。如果${he}在${his}肌腱被割断的情况下都能逃脱一次，那${he}一定相当擅长此道。${he}在既无手臂又无腿的情况下是否还能逃脱，还有待观察，因此你向人群宣布${his}判决，并把${his}昏迷的身体送去缩减。当然，<span class="health dec">${his}的健康受到影响。</span> 公众<span class="reputation inc">赞同这种严厉，</span>相信你已经对逃脱者采取了强有力的措施。`);
					break;
				case "orphanloli":
					r.push(`必须树立一个榜样。如果${he}认为${he}能逃离囚禁并靠偷窃生存，那就让我们看看${him}在没有手臂和腿的情况下如何尝试，因此你向人群宣布${his}判决，并把${his}昏迷的身体送去缩减。当然，<span class="health dec">${his}的健康受到影响。</span> 公众<span class="reputation inc">赞同这种严厉，</span>相信你已经对逃脱者采取了强有力的措施。`);
					break;
				case "anchorBaby":
					r.push(`必须树立一个榜样。潜在移民必须明白，试图绕过程序将导致严厉罚款，而在无法支付时则按比例施加惩罚。抗议的母亲被剥光，既失去衣服也失去孩子，在公开视频直播中被塞进你的远程手术室。${He}乞求恳求，直到${he}看到${his}的厄运以手术机械的形式降临，那时${he}转而徒劳地挣扎逃跑。当然，<span class="health dec">${his}的健康受到影响</span>，可怕的经历让${him} <span class="red">举止古怪。</span> 然后被送到顶层公寓进行基本的奴隶驯化。公众<span class="reputation inc">赞同这种严厉，</span>因为${he}在无法移动的情况下几乎不可能试图将东西走私进你的生态建筑。`);
					break;
				case "businesswoman":
					r.push(`必须树立一个榜样。自由民必须明白，对他们犯下暴行的罪犯将受到严厉惩罚。抗议的罪犯被剥光衣服，在公开视频直播中被塞进你的远程手术室。${He} 苦苦哀求，直到${he}看到${his}的厄运以手术器械的形式降临，此时${he}转而徒劳地挣扎着想要逃脱。当然，<span class="health dec">${his}的健康受到影响</span>，而这段可怕的经历让${him} <span class="red">举止古怪。</span> 然后被送往顶层公寓接受基础的奴隶驯化。公众<span class="reputation inc">赞同这种严厉做法。</span>`);
					break;
				case "whore":
					r.push(`必须树立一个榜样。自由民必须明白，对他们犯下暴行的罪犯将受到严厉惩罚。抗议的罪犯被剥光衣服，在公开视频直播中被塞进你的远程手术室。${He} 苦苦哀求，直到${he}看到${his}的厄运以手术器械的形式降临，此时${he}转而徒劳地挣扎着想要逃脱。当然，<span class="health dec">${his}的健康受到影响</span>，而这段可怕的经历让${him} <span class="red">举止古怪。</span> 然后被送往顶层公寓接受基础的奴隶驯化。公众<span class="reputation inc">赞同这种严厉做法，</span>因为${he}没有手几乎不可能偷任何东西。`);
					break;
				case "rapist":
					r.push(`必须树立一个榜样。强奸在你的生态建筑中很少见，因为市民们被如此慷慨地提供了性发泄的途径。当租用一个不可能被强奸的奴隶的价格如此之低时，对自由女性的性侵犯就更加不可饶恕。抗议的罪犯被剥光衣服，在公开视频直播中被塞进你的远程手术室。${He} 苦苦哀求，直到${he}看到${his}的厄运以手术器械的形式降临，此时${he}转而徒劳地挣扎着想要逃脱。当然，<span class="health dec">${his}的健康受到影响</span>，而这段可怕的经历让${him} <span class="red">举止古怪。</span> 然后被送往顶层公寓接受基础的奴隶驯化。公众<span class="reputation inc">赞同这种严厉做法，</span>因为即使${he}振作起来并再次设法勃起，${he}没有胳膊或腿也不太可能强奸任何人。`);
					break;
				case "mule":
					r.push(`必须树立一个榜样。在生态建筑中消耗的毒品数量如此之大，质量就是一切，试图破坏这一点是不可饶恕的。抗议的罪犯被剥光衣服，在公开视频直播中被塞进你的远程手术室。${He} 苦苦哀求，直到${he}看到${his}的厄运以手术器械的形式降临，此时${he}转而徒劳地挣扎着想要逃脱。当然，<span class="health dec">${his}的健康受到影响</span>，而这段可怕的经历让${him} <span class="red">举止古怪。</span> 然后被送往顶层公寓接受基础的奴隶驯化。公众<span class="reputation inc">赞同这种严厉做法，</span>因为${he}若没有移动${himself}的能力，就几乎无法把违禁品运进你的生态建筑。`);
					break;
				case "liberator":
					r.push(`必须杀一儆百。奴隶所有权是你正在你的拱顶城市中构建的社会的基石，而这个 ${woman} 企图破坏它。抗议的罪犯被剥光衣服，在公开视频直播中被塞进你的远程手术室。${He} 苦苦哀求，直到 ${he} 看到 ${his} 注定要面对的手术机械，这时 ${he} 转而徒劳地挣扎着想要逃脱。当然，<span class="health dec">${his}的健康受到了影响</span>，这段可怕的经历让 ${him} <span class="red">行为古怪。</span> 然后就被送到顶层公寓接受基础奴隶驯化。公众 <span class="reputation inc">认可这种严酷做法，</span>因为 ${he} 没了胳膊或腿，几乎不可能再解放任何人。`);
					break;
				case "passfail":
					r.push(`必须杀一儆百。你的拱顶城市的公民必须得到保证：劣等种族无论怎样欺骗，都不会试图逾越自己的身份地位。抗议的罪犯被剥光衣服，在公开视频直播中被塞进你的远程手术室。${He} 苦苦哀求，直到 ${he} 看到 ${his} 注定要面对的手术机械，这时 ${he} 转而徒劳地挣扎着想要逃脱。当然，<span class="health dec">${his}的健康受到了影响</span>，这段可怕的经历让 ${him} <span class="red">行为古怪。</span> 然后就被送到顶层公寓接受基础奴隶驯化。公众 <span class="reputation inc">认可这种严酷做法。</span>`);
			}
			repX(500, "event", slave);
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function geld() {
			const frag = document.createDocumentFragment();
			r = [];

			healthDamage(slave, 20);
			slave.balls = 0;
			slave.scrotum = 0;
			slave.devotion -= 25;
			slave.trust -= 25;
			cashX(forceNeg(contractCost), "slaveTransfer", slave);
			r.push(`你的远程手术室的视频直播被公开，抗议的罪犯被绑住并阉割。${He} 被这一变故彻底击垮，以至于你毫不费力地完成了法律手续和生物特征扫描。这个被判罪的人在整个过程中虚弱地抽泣，直到你厌倦了这种哀嚎并施加惩罚。然后就被送到顶层公寓接受基础奴隶驯化。公众 <span class="reputation inc">认可这种严酷做法，</span>而这 <span class="green">赋予它迅速而可怕的司法之名</span>，提升了你的拱顶城市的繁荣度。`);
			repX(500, "event", slave);
			V.arcologies[0].prosperity += 10;
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function adopt() {
			const frag = document.createDocumentFragment();
			r = [];

			slave.devotion = 25;
			slave.trust = 25;
			V.RECheckInIDs.push({ID: slave.ID, type: "adoptFollowUp"});
			slave.origin = "$He 曾是孤儿，被迫在街头生活并偷窃，直到你收养了 $him.";

			cashX(forceNeg(contractCost), "slaveTransfer", slave);
			r.push(`你坐下来与筋疲力尽的 ${girl} 交谈，把一份巧妙改成收养文件样子的合同递给 ${him}。一旦 ${he} 明白 ${he} 看的是什么，${he} 就急切地签了字。直到 ${he} 到达顶层公寓并被引入奴隶生活后，${he} 才意识到 ${he} 自愿放弃了 ${his} 自由。不过 ${he} 也没什么可抱怨的。温暖的床铺和充足的食物正等着，对 ${him} 来说，这比在街头慢慢死去要好得多。公众`);
			if (FutureSocieties.isActive('FSPaternalist')) {
				r.push(`<span class="reputation inc">对你的举动印象深刻，</span>即使那只是个把戏。`);
				repX(500, "event", slave);
			} else {
				r.push(`<span class="red">觉得你太轻易放过这个罪犯了。</span>`);
				repX(forceNeg(100), "event", slave);
				newRumor.weakness();
			}
			App.Events.addParagraph(frag, r);

			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function citizenship() {
			const frag = document.createDocumentFragment();
			r = [];

			r.push(`你帮助精疲力竭的母亲用${his}双脚站起来，并把${his}的第二个新生儿递给${him}。${He}注视着你，不确定你的动机，直到你安排人把${him}护送到合适的接待设施，并美言几句，让${him}被加入你生态建筑的自由人口。你向公众宣布，如此能生育的`);
			if (slave.physicalAge > 30) {
				r.push(`MILF`);
			} else if (slave.physicalAge > 19) {
				r.push(`${woman}`);
			} else if (slave.physicalAge > 12) {
				r.push(`teen`);
			} else {
				r.push(`youth`);
			}
			r.push(`will be a boon to`);
			if (FutureSocieties.isActive('FSRepopulationFocus')) {
				r.push(`Repopulationism,`);
			} else {
				r.push(`society,`);
			}
			r.push(`并且${he}正在签署的合同规定，只要${he}没有怀孕，${he}就必须服用强效助孕剂。在${his}居住期间，无论是否自由，${he}都将为社会带来数十个未来的孩子。公众`);
			if (FutureSocieties.isActive('FSRepopulationFocus')) {
				r.push(`<span class="reputation inc">赞许繁育者，无论其是否自由，</span>并且消息传开：所有母亲都欢迎来到你的生态建筑<span class="green">，为其繁荣添砖加瓦。</span>`);
				repX(500, "event", slave);
				V.arcologies[0].prosperity += 5;
			} else if (FutureSocieties.isActive('FSPaternalist')) {
				r.push(`<span class="reputation inc">同情你的慈善事业。</span>`);
				repX(100, "event", slave);
			} else {
				r.push(`<span class="red">觉得你太轻易放过这个罪犯了。</span>`);
				repX(forceNeg(100), "event", slave);
				newRumor.weakness();
			}

			App.Events.addParagraph(frag, r);
			return frag;
		}

		function flog() {
			const frag = document.createDocumentFragment();
			r = [];

			switch (malefactor) {
				case "addict":
					r.push(`自然地，这个可怜虫将被逐出摩天大楼：但必须先树立一个榜样。自由的人必须明白，那些对他们犯下暴行的罪犯将受到严厉的惩罚。那个抽搐着、乞求宽恕的罪犯被剥光衣服，露出全身青紫的皮肤，被鞭子狠狠抽打，每一下都撕裂他的皮肉，鲜血顺着大腿流下，滴落在广场的石板路上。他的身体因痛苦而扭曲，口中不断发出嘶哑的哀嚎，仿佛在祈求怜悯。最终，他满身流血、仍因戒断而抽搐着，被两个壮汉粗暴地拖出摩天大楼，他的呻吟声在空气中回荡。公众<span class="reputation inc">赞成这种严厉的手段。</span>`);
					break;
				case "escapee":
					r.push(`自然地，这个可怜虫将被扔出摩天大楼：但必须先树立一个榜样。自由的人必须明白，那些对他们犯下暴行的罪犯将受到严厉惩罚。乞讨的罪犯被赤裸着绑在摩天大楼的长廊上，皮鞭狠狠抽打在他溃烂的皮肉上，每一次鞭击都撕裂他的皮肤，鲜血顺着大腿流下，混杂着黏液与尿液。他的呻吟声回荡在空旷的走廊中，直到他被拖着流血、半死不活地赶出摩天大楼，双腿拖在地上，发出令人作呕的摩擦声。公众 <span class="reputation inc">狂热地鼓掌，欢呼着这种严厉的惩罚。</span>`);
					break;
				case "orphanloli":
					r.push(`自然地，这个可怜虫将被扔出摩天大楼：但必须先树立一个榜样。自由的人必须明白，那些对他们犯下暴行的罪犯将受到严厉惩罚。哭泣的 ${girl} 被鞭子狠狠抽打，皮开肉绽，血肉模糊地躺在长廊上，随后被拖着拖出摩天大楼，四肢断裂，内脏外露，惨叫声回荡在空气中。公众 <span class="reputation inc"> 欢呼着，兴奋地拍手叫好，对这种严厉的惩罚表示赞同。</span>`);
					break;
				case "anchorBaby":
					r.push(`自然，这个可怜虫将被逐出弧形建筑：但必须先树立一个榜样。自由的人必须明白，那些对自由人犯下暴行的罪犯将受到严厉惩罚。尖叫的繁殖者在长廊上被鞭打，鞭子狠狠抽打着她赤裸的脊背，皮肉翻卷、血肉模糊，每一次抽打都伴随着她撕心裂肺的惨叫，直到她再也无法发出声音。随后，她被拖着流血和破碎地离开弧形建筑，没有${his}的孩子；他们注定要被送到奴隶孤儿院，那里的铁链和皮鞭将等待着他们。公众<span class="reputation inc">对这种严厉的惩罚报以狂热的欢呼，甚至有人唾沫横飞地高喊着“再打她一百下”。</span>`);
					break;
				case "businesswoman":
					r.push(`自然地，这个可怜虫将被逐出穹顶建筑：但必须先树立一个榜样。自由的人必须明白，那些对他们犯下暴行的罪犯将受到严厉惩罚。抗议的母狗被剥光衣服，在长廊上被鞭打，然后被带血地从穹顶建筑中护送出去。公众 <span class="reputation inc"> 赞成这种严厉的惩罚。</span>`);
					break;
				case "mule":
				case "rapist":
				case "whore":
					r.push(`自然地，这个可怜虫会被扔出摩天大楼：但必须先树立一个榜样。自由的人必须明白，那些对他们犯下暴行的罪犯将受到严厉惩罚。抗议的罪犯被剥光衣服，在摩天大楼的长廊上被鞭打，皮开肉绽，鲜血顺着大腿流下，溅湿了地面，然后满身流血、呻吟不止地被护送出去。公众<span class="reputation inc">热烈地赞成这种严厉的惩罚，甚至有人高声叫好，唾沫星子溅到他被鞭打得血肉模糊的背上。</span>`);
					break;
				case "passfail":
					r.push(`自然，这个可怜虫会被赶出生态建筑：但必须先杀鸡儆猴。自由民必须明白，${realRace}渣滓不会偷走他们的生计。抗议的罪犯被剥光衣服，在步道上被鞭子抽得皮开肉绽，鲜血顺着他的身体滴落在地，然后被拖着满身是血地押送出生态建筑。公众<span class="reputation inc">热烈赞成这种严厉做法，甚至有人兴奋地拍手叫好，唾沫星子溅到他被鞭打的伤口上。</span>`);
					break;
				case "liberator":
					r.push(`必须树立一个榜样。奴隶制是你在弧形城市中构建社会的基石，而这个${woman}试图削弱它。那个抗议的婊子被扒光了衣服，赤裸的身体在游廊上被鞭子狠狠抽打，皮开肉绽，血肉模糊，最终被拖着流血的身体从弧形城市中带走。公众<span class="reputation inc">对这种严厉的惩罚表示热烈的赞同。</span>`);
			}
			repX(500, "event", slave);

			App.Events.addParagraph(frag, r);
			return frag;
		}
		function ownerFlog() {
			const frag = document.createDocumentFragment();
			r = [];

			r.push(`必须立个榜样。奴隶所有制是你在生态建筑中构建的社会的基石，而这个${woman}企图破坏它。${He}被剥去衣服，而${he}曾试图解放其财产的那位奴隶主则被递上一件皮革刑具。看来那名逃奴是他不愿弄伤的宠儿，于是他转而狠狠鞭打那名罪犯。${He}被扔出生态建筑，几乎死去。公众<span class="reputation inc">对这种严厉做法表示赞同，</span>而事件传开后，小奴隶主们<span class="green">受到鼓励，与你的生态建筑做生意</span>。`);
			repX(500, "event", slave);
			V.arcologies[0].prosperity += 10;
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function sell() {
			const frag = document.createDocumentFragment();
			r = [];

			cashX(cost, "slaveTransfer");
			if (V.policies.cash4Babies === 1 && malefactor === "anchorBaby") {
				cashX(random(20, 30), "slaveTransfer");
			}
			switch (malefactor) {
				case "addict":
					r.push(`你迅速而顺利地完成了法律程序和生物识别扫描。被定罪的人在过程结束时恢复得足够多，开始虚弱地自慰，即使${he}开始恳求一个修复。然后，他们被送往奴隶市场出售。`);
					break;
				case "escapee":
					r.push(`你迅速而不动声色地完成了法律手续和生物识别扫描。整个过程里 ${He} 一直瘫软无力，直到 ${he} 被奴役并送往奴隶市场时，才勉强恢复清醒到足以明白状况。`);
					break;
				case "orphanloli":
					r.push(`你迅速而利落地办完了法律手续和生物识别扫描。${He}在整个过程中都在抽泣，不过当${he}意识到身为奴隶意味着有免费食物后便停止了哭泣。${He}在${he}意识到${he}正被送往奴隶市场后又开始哭了起来。`);
					break;
				case "anchorBaby":
					r.push(`你迅速且毫不费力地完成了法律手续和生物识别扫描。被定罪的人在整个过程中哭泣和恳求，直到你对他们的抱怨感到厌烦并施加惩罚。然后他们被送往奴隶市场出售。${His}的孩子`);
					if (V.policies.cash4Babies === 1) {
						r.push(`也被送去卖掉。`);
					} else {
						r.push(`将被送往奴隶孤儿院，以备日后出售。`);
					}
					break;
				case "businesswoman":
				case "mule":
				case "passfail":
				case "rapist":
				case "whore":
					r.push(`你迅速且毫不费力地完成了法律程序和生物识别扫描。被定罪的人在整个过程中一直哭泣恳求，直到你厌烦了他们的抱怨并施以惩罚。然后，他们被送往奴隶市场出售。`);
					break;
				case "liberator":
					r.push(`You complete the legalities and biometric scanning quickly and cautiously. Though the would-be liberator is of course restrained, disarmed, and still sedated, ${he} could awake at any time. Based on the drone logs, ${he} is likely to be violent when ${he} does. You make sure that ${he} isn't going to get loose as ${he} 被送往奴隶市场; 公众不会乐见如果 ${he} went on another rampage.`);
			}

			App.Events.addParagraph(frag, r);
			return frag;
		}

		function makeMalefactor() {
			let slave;
			let pram;
			switch (malefactor) {
				case "addict":
					slave = GenerateNewSlave(null);
					slave.origin = "你因$him试图盗窃而判处她沦为奴隶作为惩罚。";
					slave.career = "a criminal";
					slave.devotion = random(-75, -60);
					slave.trust = random(-15, 0);
					slave.oldDevotion = slave.devotion;
					setHealth(slave, jsRandom(-40, -20));
					slave.addict = 30;
					slave.anus = 3;
					if (slave.dick === 0) {
						slave.balls = 0;
						slave.vagina = 2;
						slave.skill.vaginal = 15;
						slave.skill.penetrative = 0;
					} else {
						slave.ovaries = 0;
						slave.clit = 0;
						slave.skill.vaginal = 0;
						slave.skill.penetrative = 15;
					}
					slave.skill.oral = 15;
					slave.skill.anal = 35;
					slave.skill.whoring = 15;
					slave.piercing.ear.weight = 1;
					slave.piercing.nose.weight = 1;
					slave.piercing.nipple.weight = 1;
					slave.piercing.genitals.weight = 1;
					slave.behavioralFlaw = "odd";
					break;
				case "escapee":
					slave = GenerateNewSlave(null, {disableDisability: 1});
					slave.origin = "你因怀疑$him试图逃跑而判处她沦为奴隶作为惩罚。";
					slave.devotion = random(-75, -60);
					slave.trust = random(-15, 0);
					slave.oldDevotion = slave.devotion;
					setHealth(slave, jsRandom(-80, -70), undefined, undefined, undefined, 70);
					slave.heels = 1;
					slave.boobs += 100 * random(12, 32);
					slave.butt += random(2, 4);
					slave.anus = 1;
					if (slave.dick === 0) {
						slave.balls = 0;
						slave.vagina = 2;
						slave.skill.vaginal = 15;
						slave.skill.penetrative = 0;
					} else {
						slave.dick = random(4, 5);
						slave.balls = random(0, 2);
						slave.ovaries = 0;
						slave.clit = 0;
						slave.skill.vaginal = 0;
						slave.skill.penetrative = 15;
					}
					slave.skill.oral = 0;
					slave.skill.anal = 0;
					slave.skill.whoring = 0;
					slave.sexualFlaw = "hates penetration";
					slave.behavioralFlaw = "odd";
					break;
				case "anchorBaby":
					slave = GenerateNewSlave("XX", {disableDisability: 1, minAge: V.fertilityAge, maxAge: 42});
					slave.origin = "你判处 $him 为奴，作为对在 $his 身体内走私奴隶的惩罚。";
					slave.career = App.Data.Careers.General.uneducated.random();
					slave.devotion = random(-75, -50);
					slave.trust = random(-75, -60);
					slave.oldDevotion = slave.devotion;
					setHealth(slave, jsRandom(20, 40), undefined, undefined, undefined, 60);
					slave.weight = random(40, 80);
					slave.accent = 3;
					slave.boobs += 200;
					slave.lactation = 1;
					slave.lactationDuration = 2;
					slave.ovaries = 1;
					if (slave.vagina < 2) {
						slave.vagina += 3;
					}
					slave.bellySag = 3;
					slave.bellySagPreg = 3;
					slave.preg = 0;
					slave.pregWeek = -4;
					slave.fertPeak = 2;
					slave.fertKnown = 1;
					slave.counter.birthsTotal = 2;
					slave.counter.births = 2;
					slave.skill.vaginal = 30;
					slave.skill.oral = 15;
					slave.skill.anal = 15;
					slave.skill.penetrative = 0;
					slave.sexualFlaw = "crude";
					slave.behavioralFlaw = "bitchy";
					break;
				case "orphanloli":
					slave = GenerateNewSlave(null, {minAge: V.minimumSlaveAge, maxAge: 12, disableDisability: 1});
					slave.origin = "你因怀疑$him试图逃跑而判处她沦为奴隶作为惩罚。";
					slave.career = "an orphan";
					slave.devotion = random(-15, 0);
					slave.trust = random(-75, -60);
					slave.oldDevotion = slave.devotion;
					setHealth(slave, jsRandom(-80, -70), undefined, undefined, undefined, 70);
					slave.weight = -100;
					slave.accent = 3;
					slave.boobs = 50;
					slave.butt = 0;
					slave.anus = 0;
					if (slave.dick === 0) {
						slave.balls = 0;
						slave.vagina = 0;
					} else {
						slave.dick = random(1, 2);
						slave.balls = random(1, 2);
						slave.ovaries = 0;
						slave.clit = 0;
					}
					slave.skill.vaginal = 0;
					slave.skill.penetrative = 0;
					slave.skill.oral = 0;
					slave.skill.anal = 0;
					slave.skill.whoring = 0;
					slave.sexualFlaw = "apathetic";
					slave.behavioralFlaw = "gluttonous";
					break;
				case "businesswoman":
					slave = GenerateNewSlave("XX", {
						disableDisability: 1, minAge: 35, maxAge: 45, race: "nonslave"
					});
					slave.origin = "你因欺诈和盗窃判处$him沦为奴隶作为惩罚。";
					slave.career = "a criminal businesswoman";
					slave.devotion = random(-75, -60);
					slave.trust = random(-15, 0);
					slave.oldDevotion = slave.devotion;
					slave.vagina = 2;
					slave.preg = 0;
					slave.contraceptives = 1;
					slave.skill.vaginal = 15;
					slave.anus = 0;
					slave.boobs += 400;
					slave.boobsImplant = 400;
					slave.boobsImplantType = "normal";
					slave.butt += 2;
					slave.buttImplant = 2;
					slave.buttImplantType = "normal";
					setHealth(slave, jsRandom(20, 40), undefined, undefined, undefined, 10);
					slave.sexualFlaw = "hates oral";
					slave.behavioralFlaw = "arrogant";
					// slave.hStyle = "fashionable for a Free Cities businesswoman, up in a tight bun";
					slave.hStyle = "bun";
					slave.hLength = 40;
					slave.custom.tattoo = "$He沿着$his的锁骨有一处漂亮的花卉纹身。";
					break;
				case "whore":
					slave = GenerateNewSlave(null, {disableDisability: 1, race: "nonslave"});
					slave.origin = "你因盗窃和殴打判处$him沦为奴隶作为惩罚。";
					slave.career = "a prostitute";
					slave.devotion = random(-75, -60);
					slave.trust = random(-15, 0);
					slave.oldDevotion = slave.devotion;
					setHealth(slave, jsRandom(-40, -20));
					slave.anus = 2;
					if (slave.dick === 0) {
						slave.balls = 0;
						slave.vagina = 2;
						slave.skill.vaginal = 35;
					}
					slave.skill.penetrative = 15;
					slave.skill.oral = 35;
					slave.skill.anal = 35;
					slave.skill.whoring = 35;
					slave.boobs += 400;
					slave.boobsImplant = 400;
					slave.boobsImplantType = "normal";
					slave.butt++;
					slave.buttImplant = 1;
					slave.buttImplantType = "normal";
					slave.lips += 10;
					slave.lipsImplant = 10;
					slave.piercing.lips.weight = 1;
					slave.piercing.tongue.weight = 1;
					slave.piercing.ear.weight = 1;
					slave.piercing.nose.weight = 1;
					slave.piercing.eyebrow.weight = 1;
					slave.piercing.nipple.weight = 1;
					slave.piercing.genitals.weight = 1;
					slave.sexualFlaw = "hates penetration";
					slave.hStyle = "strip";
					slave.custom.tattoo = "$He在每只眼睛下方都纹了一滴泪珠。";
					break;
				case "rapist":
					slave = GenerateNewSlave("XY", {disableDisability: 1, minAge: 16, race: "nonslave"});
					slave.origin = "你判处 $him 为奴，作为对一名自由女性被强奸的惩罚。";
					slave.devotion = random(-75, -60);
					slave.trust = random(-15, 0);
					slave.oldDevotion = slave.devotion;
					setHealth(slave, jsRandom(0, 20), undefined, undefined, 0, 5);
					slave.anus = 0;
					slave.balls = random(2, 4);
					slave.skill.penetrative = 35;
					slave.skill.oral = 0;
					slave.skill.anal = 0;
					slave.behavioralFlaw = "arrogant";
					slave.sexualFlaw = "hates penetration";
					break;
				case "mule":
					pram = new GenerateNewSlavePram();
					Object.assign(pram, {disableDisability: 1, minAge: 13, race: "nonslave"});
					if (V.pedoMode === 0) {
						pram.maxAge = 26;
					}
					slave = GenerateNewSlave("XX", pram);
					slave.origin = "你因 $him 走私毒品进入生态建筑而判处其奴役。";
					slave.career = "a drug mule";
					slave.devotion = random(-50, -20);
					slave.trust = random(-100, -75);
					slave.vagina = 2;
					slave.preg = -2;
					slave.bellyImplant = 0;
					slave.cervixImplant = 1; // 4
					slave.pubicHStyle = "shaved";
					slave.bellySag = 2;
					slave.skill.vaginal = 50;
					slave.skill.penetrative = 0;
					slave.anus = 0;
					slave.hips = 0;
					slave.weight = -60;
					slave.waist = random(-30, -10);
					slave.boobs = random(4, 5) * 100;
					slave.natural.boobs = slave.boobs;
					slave.boobShape = "perky";
					setHealth(slave, jsRandom(-20, 10), undefined, undefined, undefined, 40);
					slave.sexualFlaw = "hates penetration";
					slave.behavioralFlaw = "hates men";
					slave.accent = 0;
					break;
				case "liberator":
					slave = GenerateNewSlave("XX", {disableDisability: 1, minAge: random(12, 28), maxAge: 43});
					slave.origin = "你判处 $him 为奴，作为对试图偷窃奴隶的惩罚。";
					slave.career = "an antislavery activist";
					slave.devotion = random(-75, -60);
					slave.trust = random(-15, 0);
					slave.oldDevotion = slave.devotion;
					slave.muscles = 50;
					slave.weight = random(-20, 30);
					slave.waist = random(-10, 10);
					slave.skill.vaginal = 0;
					slave.skill.penetrative = 0;
					slave.skill.oral = 0;
					slave.skill.anal = 0;
					slave.skill.whoring = 0;
					slave.skill.combat = 40;
					slave.anus = 0;
					setHealth(slave, jsRandom(60, 80), undefined, undefined, 0, 10);
					slave.behavioralFlaw = "arrogant";
					slave.sexualFlaw = "hates penetration";
					slave.hStyle = "strip";
					slave.hLength = 5;
					slave.custom.tattoo = "$He 似乎曾有过奴隶纹身，但已经用便宜的方法去除了。";
					break;
				case "passfail":
					pram = new GenerateNewSlavePram();
					pram.disableDisability = 1;
					if (V.arcologies[0].FSSubjugationistLawME === 1) {
						pram.race = V.arcologies[0].FSSubjugationistRace;
					} else if (V.arcologies[0].FSSupremacistLawME === 1) {
						const races = App.Utils.getRaceArrayWithoutParamRace(V.arcologies[0].FSSupremacistRace);
						pram.race = races.random();
					}
					slave = GenerateNewSlave(null, pram);
					slave.origin = "你判处 $him 为奴，作为对违反当地种族隔离法律的惩罚。";
					slave.career = App.Data.Careers.General.educated.random();
					slave.devotion = random(-75, -50);
					slave.trust = random(-75, -50);
					slave.oldDevotion = slave.devotion;
					setHealth(slave, jsRandom(-40, -20), undefined, undefined, 0, 10);
					slave.intelligence = random(51, 95);
					slave.intelligenceImplant = 15;
					if (V.arcologies[0].FSSupremacistLawME === 1 && V.arcologies[0].FSSupremacistRace) {
						fakeRace = V.arcologies[0].FSSupremacistRace;
					} else if (V.arcologies[0].FSSubjugationistLawME === 1) {
						const races = App.Utils.getRaceArrayWithoutParamRace(V.arcologies[0].FSSubjugationistRace);
						fakeRace = races.random();
					}
					realRace = slave.race;
					slave.race = fakeRace;
					slave.skin = randomRaceSkin(fakeRace);
					setEyeColor(slave, randomRaceEye(fakeRace));
					slave.hColor = randomRaceHair(fakeRace);
					slave.overrideRace = 1;
					slave.overrideSkin = 1;
					slave.overrideHColor = 1;
					slave.overrideEyeColor = 1;
					break;
			}
			return slave;
		}
	}
};
