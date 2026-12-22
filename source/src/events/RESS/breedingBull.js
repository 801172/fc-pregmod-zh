App.Events.RESSBreedingBull = class RESSBreedingBull extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.PC.vagina > -1,
			() => V.PC.preg === 0,
			() => canGetPregnant(V.PC)
		]; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish === Fetish.MINDBROKEN,
				s => s.career === "a breeding bull",
				s => canImpreg(V.PC, s),
				s => s.assignment === Job.MASTERSUITE,
				canPenetrate,
				s => s.dick >= 5,
				hasAllLimbs,
				s => (s.muscles > 30 || s.weight > 30)
			]
		];
	}

	get weight() {
		let weight = 1;
		if (V.PC.drugs === ConsumerDrug.ENHANCE_FERTILITY || V.PC.diet === "fertility") {
			weight += 2;
		}
		if (V.PC.forcedFertDrugs > 0) {
			weight += 2;
		}
		return weight;
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {He, he, his, him, himself, girl} = getPronouns(eventSlave);
		const {girlP, womanP} = getPronouns(V.PC).appendSuffix("P");
		const {title: Master} = getEnunciation(eventSlave);

		App.Events.drawEventArt(node, eventSlave);

		let r = [];
		r.push(`你被一双有力的手按住肩膀，从酣睡中惊醒。你挣扎着弄清状况，迎面看到那个流着口水`);
		r.push(App.UI.DOM.combineNodes(contextualIntro(V.PC, eventSlave, true), "."));
		r.push(`你今天早上没有安排，所以得以不受打扰地睡到自然醒；可无论怎么努力，你都无法把手臂从${his}的重量下抽出来。${He}匆忙地挪动${his}的身体重心，差点让你有机会挣脱，但当某个又大又重又湿的东西拍上你的肚子时，你僵住了。`);
		App.Events.addParagraph(node, r);
		App.Events.addParagraph(node, [`${He}完全勃起并渗出前列腺液：${he}要来繁殖你了！`]);

		App.Events.addResponses(node, [
			new App.Events.Result(`把${him}从你身上推开`, push),
			new App.Events.Result(`等待逃跑的机会`, wait),
			new App.Events.Result(`呼救`, help),
			new App.Events.Result(`像个乖${girlP}一样承受`, good),
			new App.Events.Result(`尽情享受吧`, enjoy),
		]);

		/** @returns {DocumentFragment} */
		function push(){
			const frag = document.createDocumentFragment();
			r = [];
			if (overpowerCheck(eventSlave, V.PC) >= random(1, 100)) {
				r.push(`你在${his}的压制下挣扎，设法把手臂扭脱出来。你抓住这头好色的公牛，毫不费力地把${him}从你身上掀开。${He}也许很强壮，但你可是`);
				if (FutureSocieties.isActive('FSPhysicalIdealist')) {
					if (V.PC.title === 0) {
						r.push(`一位雕刻般的女神。`);
					} else {
						r.push(`一位雕刻般的男神。`);
					}
				} else {
					r.push(`强大得多。`);
				}
				App.Events.addParagraph(frag, r);
				App.Events.addResponses(frag, [
					canDoAnal(eventSlave)
						? new App.Events.Result(`让${him}知道谁才是主人`, charge, eventSlave.anus === 0 ? `此选项将剥夺 ${his} 的肛门处女膜` : null)
						: new App.Events.Result(),
					new App.Events.Result(`把 ${him} 从这里带走就行`, out),
				]);
			} else {
				r = [];
				r.push(`你在${his}的掌控下挣扎，设法挣脱出双臂。你推开那充满爱意的公牛，试图将沉重的${girl}从自己身上移开。${eventSlave.slaveName}对此反应很差，将${his}巨大的阴茎直接插入你的阴道`);
				if (V.PC.vagina === 0) {
					r.push(`<span class="virginity loss">破坏你的处女膜，</span>`);
					V.PC.vagina++;
				}
				r.push(`并穿过你的宫颈。你因疼痛昏了过去。`);
				const outcome = tryKnockMeUp(V.PC, 100, 0, eventSlave);
				App.Events.addParagraph(frag, r);
				App.Events.addParagraph(frag, [
					`你过了一段时间后醒来，下体非常疼痛，肚子也略微胀气。大部分${his}的精液已经从你体内流了出来，但你仍然能感觉到体内还残留着不少。你叹了口气，明白这一切只能怪你自己。${He}是一头配种公牛，而你是容易受孕的${womanP}。${He}只是做了${he}被训练去做的事情；错在你无视了警告信号，没有采取适当的预防措施。`,
					outcome ? `尽管如此，你心中毫无疑问，<span class="lime">你怀孕了</span>，怀的是${his}的孩子。` : `不过，你心里几乎毫无疑问，你怀的是 ${his} 的孩子`
				]);
				seX(eventSlave, "penetrative", V.PC, "vaginal", 4);
				V.rapedThisWeek = (V.rapedThisWeek || 0) + 1;
			}
			return frag;

			/** @returns {string[]} */
			function charge() {
				r = [];
				r.push(`你`);
				if (V.PC.dick === 0) {
					r.push(`拿起你最大的穿戴式假阳具`);
				} else {
					r.push(`抚摸你逐渐勃起的阴茎`);
				}
				r.push(`当${eventSlave.slaveName}挣扎着扶正${himself}时，${he}试图逃跑，你抓住了${his}的髋部。你毫不留情地强行进入${his}`);
				if (eventSlave.anus === 0) {
					r.push(`virgin`);
				}
				r.push(`用屁股狠狠地操 ${him}，就像${he}原本打算对你做的那样。你享受着每一次撞击${his}前列腺时，从${his}巨大、跳动的阴茎中喷出的预精。随着${he}达到高潮，浸湿了${him}身下的床单；${he}不会离开这里，直到你满意为止。最后，主套房里弥漫着新鲜精液的气味，而${eventSlave.slaveName}抽搐的身体……成了${his}精液水坑的中心。你注意到床单肯定需要更换了，因为${his}半硬的阴茎还在抽动，一股浓稠的精液喷射而出。`);
				r.push(VCheck.Anal(eventSlave, 5));
				return r;
			}

			/** @returns {string} */
			function out() {
				healthDamage(eventSlave, 10);
				return `你一把 ${eventSlave.slaveName} by the scruff of ${his} neck as ${he} struggles to right ${himself} and literally throw ${him} 出了你的房间，进入走廊，在那里 ${he} lands with a painful-sounding crash. You decide to deal with getting that mess cleaned up later; 眼下，你要回去睡觉了。`;
			}
		}

		/** @returns {DocumentFragment} */
		function wait(){
			const frag = document.createDocumentFragment();
			r = [];
			r.push(`${He} is far stronger than you expected and has you trapped in a compromising position. You've seen ${eventSlave.slaveName} fuck before; ${he}'是个快枪手，只是为了得到 ${his} 让配偶怀孕了。 ${He} cums so hard ${he} nearly blacks out; 那将是你逃脱的最佳机会 ${him}. You question your choice as ${his} 巨大的阴茎戳弄着你的胯部，急切地想找到隧道尽头的那颗卵。 ${He} 你意识到，对方连前戏的基本常识都不懂，而 ${he} drives ${his} cock deep into your`);
			if (V.PC.vagina === 0) {
				r.push(`处女膜，<span class="virginity loss">在途中摧毁你的处女膜。</span>`);
				V.PC.vagina++;
			} else {
				r.push(`小穴。`);
			}
			r.push(`你因那根棒子尺寸惊人、撑开你可怜的洞口而痛得呻吟，并努力忍住一次眼泪。 ${he} starts thrusting. There is no pleasure for you here as ${he} batters your cervix; should ${he} 强行顶过去，你可能没法把它甩开 ${him} off. With a loud grunt, ${he} does just that. ${He} may be deep seated now, but you aren't going to give up. You feel ${him} tense up; now's your chance! 随着 ${he} climaxes, you slip a leg around ${his} side and push ${him} with all your might. ${He} flops over, pulling out as ${he} spurts ${his} massive load and nailing you right in the face. You spit the jism out of your mouth and quickly restrain the dribbling bull.`);
			App.Events.addParagraph(frag, r);
			App.Events.addParagraph(frag, [`Panting, you look over the damage: 你的阴道大张着，到处都是精液，而且从你体内持续流出的, ${he} likely got some of that ejaculation in you. You sigh to yourself, knowing you have nobody to blame but yourself for this. ${He}'是一头种牛，而你，一个能生育的 ${womanP}. ${He} only did what ${he} was conditioned for; the blame is on you for ignoring the warning signs and not taking the proper precautions. Still, ${he} 知道你处于受孕期便直奔目标; 明智的做法是假定你已被受孕。`]);
			tryKnockMeUp(V.PC, 20, 0, eventSlave);
			seX(eventSlave, "penetrative", V.PC, "vaginal");
			V.rapedThisWeek = (V.rapedThisWeek || 0) + 1;
			return frag;
		}

		/** @returns {string[]} */
		function help(){
			r = [];
			r.push(`${He} 远比你预想的强壮，把你困在一个尴尬的姿势中；你大声呼喊`);
			if (S.Bodyguard) {
				r.push(S.Bodyguard.slaveName);
			} else if (S.Concubine && canWalk(S.Concubine)) {
				r.push(S.Concubine.slaveName);
			} else {
				r.push(`somebody`);
			}
			r.push(`为了帮助你。你之前见过${eventSlave.slaveName}fuck；${he}是个快枪手，只是为了得到${his} mate怀孕。你质疑是否有人会像${his}巨大的阴茎戳弄着你的胯部，急切地想找到隧道尽头的那颗卵。${He}你意识到，对方连前戏的基本常识都不懂，而${he} drives ${his} cock deep into your`);
			if (V.PC.vagina === 0) {
				r.push(`处女膜，<span class="virginity loss">在途中摧毁你的处女膜。</span>`);
				V.PC.vagina++;
			} else {
				r.push(`小穴。`);
			}
			V.rapedThisWeek = (V.rapedThisWeek || 0) + 1;
			r.push(`那根巨棒撑开你可怜穴口的尺寸让你痛得呻吟，${he}一开始抽插，你就竭力忍住眼泪。${he}猛撞你的宫颈时，你在这里得不到任何快感；当${he}撞穿你最后一道防线时，你几乎忍不住尖叫。`);
			if (S.Bodyguard) {
				const {his2} = getPronouns(S.Bodyguard).appendSuffix("2");
				r.push(`并被撞开，从你身上拉了下来 ${S.Bodyguard.slaveName}。After a quick tussle, the amorous cow is restrained and leaking cum on your floor。You sigh to yourself, knowing you have nobody to blame but yourself for this。${He}'是一头配种公牛，而你是易受孕的 ${womanP}。${He} only did what ${he} was conditioned for；错在你无视了警示信号，没有采取适当的预防措施。${S.Bodyguard.slaveName} 对内部正在发生的针对你的侵犯明显感到不安 ${his2} defensive perimeter and <span class="devotion inc">vows</span> 不再让这种事发生。`);
				S.Bodyguard.devotion += 2;
			} else if (S.Concubine && canWalk(S.Concubine)) {
				r.push(`并被撞开，从你身上拉了下来 ${S.Concubine.slaveName}。After a violent struggle, the amorous cow is restrained and leaking cum on your floor。You sigh to yourself, knowing you have nobody to blame but yourself for this。${He}'是一头配种公牛，而你是易受孕的 ${womanP}。${He} only did what ${he} was conditioned for；错在你无视了警示信号，没有采取适当的预防措施。${S.Concubine.slaveName} is <span class="trust dec">visibly shaken</span> by the assault and was <span class="health dec">badly beaten</span> 被那名肌肉发达的奴隶在打斗中`);
				S.Concubine.trust -= 5;
				healthDamage(S.Concubine, 40);
			} else {
				r.push(`并直接射入你裸露的子宫里。${He} backs off, possibly startled by the shouting, giving you the chance to slip away to safety。You sigh to yourself, knowing you have nobody to blame but yourself for this。${He}'是一头配种公牛，而你是易受孕的 ${womanP}。${He} only did what ${he} was conditioned for；the fault is on you for ignoring the warning signs and not taking the proper precautions。Still, ${he} 知道你处于受孕期便直奔目标；it would be wise to assume ${he}'s done ${his} job well。`);
				tryKnockMeUp(V.PC, 50, 0, eventSlave);
				seX(eventSlave, "penetrative", V.PC, "vaginal");
			}
			return r;
		}

		/** @returns {DocumentFragment} */
		function good(){
			const frag = document.createDocumentFragment();
			r = [];
			r.push(`${He} 比你预想的要强大得多，将你置于一个尴尬的境地。你以前见过 ${eventSlave.slaveName} 那么做；${he} 是个快枪手，只是为了得到 ${his} 的 mate 怀孕。你质疑自己在想什么，当 ${his} 巨大的阴茎戳弄着你的胯部，急切地想要找到隧道尽头的那颗卵。${He} 你意识到，对方甚至不懂前戏的基本常识，而 ${he} drives ${his} cock 深深地插入你的`);
			if (V.PC.vagina === 0) {
				r.push(`处女膜，<span class="virginity loss">在途中摧毁你的处女膜。</span>`);
				V.PC.vagina++;
			} else {
				r.push(`小穴。`);
			}
			r.push(`你因那根巨棒撑开你可怜穴口的尺寸而痛得呻吟，${he}一开始抽插，你就拼命忍住眼泪。${he}猛撞你的子宫颈，你在这里得不到任何快感；而当${he}撞穿你最后的防线，直接射进你裸露的子宫时，你几乎忍不住尖叫出来。`);
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`你立刻意识到自己犯了个错误；you feel full already and ${he}'s still cumming. 你惊恐地看着自己的肚子逐渐膨胀，充满了种子，由于你的阴道被堵住，无法流出。${eventSlave.slaveName} 咆哮着，${he} 推出 ${his} 最后一次的负荷后，拔出并释放了你。你试图站起来，但这次经历让你筋疲力尽，所以你只能希望 ${his} 的本能告诉 ${him} ${he}'s done ${his} job. ${He} lowers ${his}`);
			if (canSmell(eventSlave)) {
				r.push(`把鼻子贴到你被侵犯的阴道上并嗅闻`);
			} else {
				r.push(`将脸贴近你被侵犯的阴道，感受它散发出的热量`);
			}
			r.push(`仍不满足的 ${he} 重新回到位置，这次要好好给你播种。${his} 的第二股与第一股汇合时，你眼前一黑，直到一段时间后才醒来`);
			const outcome = tryKnockMeUp(V.PC, 100, 0, eventSlave);
			if (S.Concubine && S.Concubine.fetish !== Fetish.MINDBROKEN) {
				const {his2, He2, him2} = getPronouns(S.Concubine).appendSuffix("2");
				r.push(`而${S.Concubine.slaveName}正尽${his2}所能排空你肿胀的腹部。`);
				if (canTalk(S.Concubine)) {
					r.push(Spoken(S.Concubine, `"太抱歉了 ${Master}……我刚出去一会儿就发生这种事。"`));
					r.push(`你问${eventSlave.slaveName}发生了什么事。`);
					r.push(Spoken(S.Concubine, `“${He}现在被绑住并堵住了嘴，${he}不会再伤害你了。但你打算怎么处理那个肚子？我不会告诉任何人发生了什么，但我们得把它弄掉。”`));
				} else {
					r.push(`${He2}比划着表示${his2}歉意，并指了指被捆绑堵住嘴的${eventSlave.slaveName}，随后对${his2}你显而易见的状况表示担忧。`);
				}
				r.push(`你尽力安抚 ${him2}；毕竟这都是你的错。${eventSlave.slaveName}' 是一头配种公牛，而你是易受孕的 ${womanP}. ${He} 只是做了 ${he} 被训练去做的事情；责任归咎于你，因为你忽视了警示信号，且未采取适当的预防措施。`);
				if (outcome) {
					r.push(`尽管如此，你心中毫无疑问，<span class="lime">你怀孕了</span>，怀的是${his}的孩子。`);
				} else {
					r.push(`不过，你心里几乎毫无疑问，你怀的是 ${his} 的孩子。`);
				}
				r.push(`至于肚子，它很快就会消下去的，你确信。`);
			} else if (S.Bodyguard) {
				const {his2, He2, him2} = getPronouns(S.Bodyguard).appendSuffix("2");
				r.push(`${S.Bodyguard.slaveName}伏在你肿胀的腹部上抽泣。`);
				if (canTalk(S.Bodyguard)) {
					r.push(Spoken(S.Bodyguard, `"太抱歉了 ${Master}……我刚出去一会儿就发生这种事。"`));
					r.push(`你问${eventSlave.slaveName}发生了什么事。`);
					r.push(Spoken(S.Bodyguard, `“${He}已经被绑起来并堵住了嘴，${he}不会再伤害你了。”`));
					r.push(`${He2} sniffles,`);
					r.push(Spoken(S.Bodyguard, `"但请也惩罚我吧。这都是我的错。"`));
				} else {
					r.push(`${He2} 用手势表达${his2}歉意，并指向被捆绑且堵住嘴的${eventSlave.slaveName}，随后恳求你因${his2}作为你的守护者失职也惩罚${him2}。`);
				}
				r.push(`你尽力安抚 ${him2}；毕竟这都是你的错。${eventSlave.slaveName}' 是一头种牛，而你，一个能生育的 ${womanP}. ${He} 只是做了 ${he} 被训练去做的事情；责任归咎于你，因为你忽视了警示信号，且未采取适当的预防措施。`);
				if (outcome) {
					r.push(`尽管如此，你心中毫无疑问，<span class="lime">你怀孕了</span>，怀的是${his}的孩子。`);
				} else {
					r.push(`不过，你心里几乎毫无疑问，你怀的是 ${his} 的孩子。`);
				}
			} else {
				r.push(`躺在你旁边的${eventSlave.slaveName}打起了呼噜，${his}巨大的阴茎软了下来，略微流着精液。你体内的大部分${his}精液已经流回去了，但你仍然满身都是精子。你叹了口气，明白这一切只能怪你自己。${He}是一头配种公牛，而你是容易受孕的${womanP}。${He}只是做了${he}被训练去做的事；错在你无视了警告信号，没有采取适当的预防措施。`);
				if (outcome) {
					r.push(`尽管如此，你心中毫无疑问，<span class="lime">你怀孕了</span>，怀的是${his}的孩子。`);
				} else {
					r.push(`不过，你心里几乎毫无疑问，你怀的是 ${his} 的孩子。`);
				}
			}
			seX(eventSlave, "penetrative", V.PC, "vaginal", 4);
			App.Events.addParagraph(frag, r);
			V.rapedThisWeek = (V.rapedThisWeek || 0) + 1;
			return frag;
		}

		/** @returns {DocumentFragment} */
		function enjoy(){
			const frag = document.createDocumentFragment();
			r = [];
			r.push(`你知道接下来会发生什么，你的呼吸开始加快，因为你已经预见到即将获得的良好的、合适的繁殖 ${he} 会给予你什么。你将怀孕，而且你渴望如此。你双手放在身体两侧，被一头繁殖公牛压在身下，而 ${he} 拿着用来填充你并使你的每一个成熟卵子受精的工具。你是一个几乎拥有无限力量的人，但你现在渴望的只是进入你的阴茎和你将要拥有的孩子。起初，你因 ${eventSlave.slaveName} 全力将 ${his} 的阴茎插入你体内而发出痛苦的尖叫`);
			if (V.PC.vagina === 0) {
				r.push(`<span class="virginity loss">途中还破坏了你的处女膜，</span>`);
				V.PC.vagina++;
			}
			r.push(`并立即开始猛烈撞击。你迫不及待地想要尽可能多地享受这一刻，几乎立刻就开始剧烈地扭动身体，同时大声地喊出你的愉悦与痛苦。奇迹般地，你的阴道适时地湿润起来，将不适感降到最低，并给予你在此状态下尽可能多的快感。房间里充满了粗暴的肉体撞击声，公牛完全占有了${his}头母牛，直到最后，${he}终于准备好将精液注入你体内，早已穿透了你的宫颈。${He}开始注入你的子宫，你因愉悦、痛苦和期待而颤抖和呻吟。`);
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`痛苦让你的泪水从脸上滑落，身体承受着难以言喻的痛楚，你的怀孕愿望被如此突然、如此暴力地实现，而你却在其中感受到一种令人战栗的快感。${eventSlave.slaveName}仍在你的体内不断喷射着精液，你的子宫因大量精液的注入而剧烈扩张，你嘴角勾起一抹扭曲的微笑。${He}在${he}将最后一股滚烫的精液狠狠灌入你体内时，发出粗重的喘息声，每一次喷射都像是在撕裂你的身体，让你忍不住发出低沉的呻吟。`);
			r.push(`你还不想放开${him}，于是将温柔的吻印在${his}唇上，勉强积攒起足够的力气，开始用你的小穴按摩${his}的阴茎。${eventSlave.slaveName}会意地再次开始猛撞你，而你用双唇热烈地吮吻${his}的嘴，放荡地大声呻吟，用哼声表达赞许。这样持续了一阵，直到${eventSlave.slaveName}将${himself}整根没入你体内，再次顶进你的子宫颈，把又一股精液灌进你的子宫。半小时前还像一场侵犯的事，如今已变成你和你的种牛之间凶猛的交媾；要是现在有人看见你们，甚至猜不到其实是你先挑起的。当${he}再次开始射精时，你终于昏了过去，疲惫却又沉醉其中，而${he}在你失去意识时，天知道又往你体内灌了多少股浓精。`);
			App.Events.addParagraph(frag, r);
			r = [];
			const outcome =	tryKnockMeUp(V.PC, 100, 0, eventSlave);
			r.push(`当你终于醒来时，你的手臂和腿搭在${eventSlave.slaveName}身上。那头种牛正大声打着呼噜，${his}的阴茎仍卡在你的肉缝里；你们两人都躺在床上，在这场激烈的交欢后相拥着。不过没人来打扰你们，而在确认自己不在任何队列中后，你决定对${eventSlave.slaveName}来一场甜美又汁水充沛的报复，于是把臀部朝${him}挪去，以引起${his}的注意。你甚至还没来得及意识到自己可能做了什么，${eventSlave.slaveName}就再次扑到你身上，用一次流畅而有力的挺进，把${his}那根粗大的肉棒塞进你体内。这一次你开始认真地操弄${him}，过了一阵，你们俩都高潮了。又一股浓精把你的子宫灌到极限，精液从你的阴唇和${eventSlave.slaveName}的阴茎之间涌出，你因快感而长长地大声尖叫。你被彻底填满，再也容不下更多了。`);
			r.push(`你现在很清楚， ${eventSlave.slaveName} 这头繁殖公牛已经 ${his} 正确地完成了工作，察觉到你是一个肥沃的 ${womanP} 并且将你占为己有。`);
			if (outcome) {
				r.push(`你深深地、满足地叹了口气，努力接受这个事实：<span class="lime">你怀孕了</span>，怀的是${eventSlave.slaveName}的孩子。`);
			} else {
				r.push(`你深深地、满足地叹了口气，同时努力接受自己很可能怀上了${eventSlave.slaveName}的孩子这一事实。`);
			}
			r.push(`最终，睡意袭来，你休息了几个小时。`);
			r.push(`当你醒来后，你紧紧贴着那个毫无意识的畜生，脑袋还晕乎乎地残留着几小时前那场粗暴狂暴的撞击带来的眩晕，子宫里仍残留着那股黏稠的精液在来回晃荡，你努力让自己清醒过来，试图理解一个事实——你几乎被一个玩偶般的玩意儿强奸了，而且你竟然还享受了那种感觉。至少，如果有人对你的孩子和${eventSlave.slaveName}的孩子指手画脚，你可以说，最终你心甘情愿地接受了这次受孕，不管是谁在上面，你都毫不犹豫地给予了全部的同意。`);

			seX(eventSlave, "penetrative", V.PC, "vaginal", 10);
			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
