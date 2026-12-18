App.Events.SEIndependenceDay = class SEIndependenceDay extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.independenceDay === 1,
			() => (V.week-23) % 52 === 0
		];
	}

	execute(node) {
		let r = [];
		V.independenceDay = 0;

		const {
			HeP,
			heP, hisP
		} = getPronouns(V.PC).appendSuffix("P");

		const {girlU} = getNonlocalPronouns(V.seeDicks).appendSuffix("U");

		const fireworkCost = Math.trunc(10000*V.upgradeMultiplierTrade);
		const lockHigh = V.FSLockinLevel*0.9;
		const lockLow = V.FSLockinLevel*0.6;

		r.push(`本周是独立日。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`在自由城市中，独立日定在自由城实际上摆脱旧世界法律束缚的那一天。在包括你的城市在内的大多数自由城市，这都是一件不起眼的事，涉及大量签署合同，而没怎么攻占堡垒。尽管如此，这一天是这片小小土地真正获得自由、其居民可以自由地支配他人自由的纪念日。除非你采取行动让它变得特别，否则它会被忽视，无人庆祝。`);

		App.Events.addParagraph(node, r);

		App.Events.addResponses(node, [new App.Events.Result(`Give a speech`, speech)]);

		App.Events.addResponses(node, [new App.Events.Result(`支付一场盛大烟花表演的费用`, fireworks, `Costs ${cashFormat(fireworkCost)}`)]);
		if (V.SF.Toggle && V.SF.Active >= 1) {
			App.Events.addResponses(node, [new App.Events.Result(`Host a parade`, parade)]);
		}

		function speech() {
			const frag = new DocumentFragment();
			r = [];
			const arc = V.arcologies[0];
			const arcInfo = new App.Utils.Arcology(arc);
			r.push(`你发表广播讲话来纪念这一时刻，利用生态城的媒体系统触及广大受众。无需费力确保关注；`);
			if (arc.FSChattelReligionistLaw === 1) {
				r.push(`先知的话难得公开发表时，总会得到全部的关注。`);
			} else if (arc.FSRestart >= lockHigh) {
				r.push(`如此尊贵的社会精英成员，只要${heP}愿意，就能立刻得到${hisP}弧光城市的全部关注。`);
			} else if (arc.FSChattelReligionist >= lockHigh) {
				r.push(`刀与圣杯的守护者只要 ${heP} 愿意，就能立刻获得 ${hisP} 弧形城市的全部注意力。`);
			} else if (arc.FSRomanRevivalist >= lockHigh) {
				r.push(`第一执政只要${heP}愿意，随时都能让${hisP}拱城完全听从。`);
			} else if (arc.FSNeoImperialist >= lockHigh) {
				r.push(`皇帝在${hisP}巨构建筑中要求绝对服从，就连男爵们也全神贯注地转向他们无可置疑的领主。`);
			} else if (arc.FSAztecRevivalist >= lockHigh) {
				r.push(`the Head`);
				if (V.PC.title === 1) {
					r.push(`Priest`);
				} else {
					r.push(`Priestess`);
				}
				r.push(`为了众神的荣耀，可能会要求坚定不移的信仰与牺牲。`);
			} else if (arc.FSEgyptianRevivalist >= lockHigh) {
				r.push(`the Living`);
				if (V.PC.title === 1) {
					r.push(`God`);
				} else {
					r.push(`Goddess`);
				}
				r.push(`${heP}只要愿意，就能立刻获得${hisP}生态建筑群的完全关注。`);
			} else if (arc.FSEdoRevivalist >= lockHigh) {
				r.push(`the`);
				if (V.PC.title === 1) {
					r.push(`皇帝与天照大神的后裔`);
				} else {
					r.push(`Amaterasu Reborn`);
				}
				r.push(`${heP}只要愿意，就能立刻获得${hisP}生态建筑群的完全关注。`);
			} else if (arc.FSArabianRevivalist >= lockHigh) {
				r.push(`the`);
				if (V.PC.title === 1) {
					r.push(`Caliph`);
				} else {
					r.push(`Handmaiden of Allah`);
				}
				r.push(`${heP}只要愿意，就能立刻获得${hisP}生态建筑群的完全关注。`);
			} else if (arc.FSChineseRevivalist >= lockHigh) {
				r.push(`the`);
				if (V.PC.title === 1) {
					r.push(`Emperor`);
				} else {
					r.push(`Empress`);
				}
				r.push(`而天命持有者只要${heP}愿意，随时都能让${hisP}生态建筑群的注意力完全集中过来。`);
			} else if (arc.FSAntebellumRevivalist >= lockHigh) {
				r.push(`事业的收复者与`);
				if (V.PC.title === 1) {
					r.push(`${V.arcologies[0].name}之主`);
				} else {
					r.push(`${V.arcologies[0].name} 的夫人`);
				}
				r.push(`受到${hisP}公民的最高尊敬，只要${heP}愿意，就能让他们全神贯注。`);
			} else if (arc.FSStatuesqueGlorification >= lockHigh) {
				r.push(`所有人都必须仰望 ${HeP}，那位凌驾于一切之上者。`);
			} else if (arc.FSSlaveProfessionalism >= lockHigh) {
				r.push(`当幕后主脑说出${hisP}的想法时，生态建筑会全神贯注。`);
			} else if (arc.FSSupremacist >= lockHigh) {
				r.push(`只要${heP}愿意，鲜血大冠军就能立即获得${hisP}巨构城的全部关注。`);
			} else if (arc.FSSubjugationist >= lockHigh) {
				r.push(`劣等种族的大监督者只要 ${heP} 愿意，就能立刻获得 ${hisP} 弧形城市的全部注意力。`);
			} else if (arc.FSRepopulationFocus >= lockHigh) {
				r.push(`the`);
				if (V.PC.title === 1) {
					r.push(`Progenitor`);
				} else {
					r.push(`Midwife`);
				}
				r.push(`未来之人能够获得${hisP}生态建筑的完全关注，只要${heP}愿意。`);
			} else if (arc.FSGenderRadicalist >= lockHigh) {
				r.push(`全奴臀操者只要${heP}愿意，就能立刻获得${hisP}拱城的全部注意力。`);
			} else if (arc.FSGenderFundamentalist >= lockHigh) {
				r.push(`the`);
				if (V.PC.title === 1) {
					r.push(`Father`);
				} else {
					r.push(`Mother`);
				}
				r.push(`向城市，只要${heP}愿意，就能立刻获得${hisP}弧城的全部关注。`);
			} else if (arc.FSPaternalist >= lockHigh) {
				r.push(`the`);
				if (V.PC.title === 1) {
					r.push(`Protector`);
				} else {
					r.push(`Protectrix`);
				}
				r.push(`向所有奴隶，只要${heP}愿意，就能立刻获得${hisP}弧城的全部关注。`);
			} else if (arc.FSDegradationist >= lockHigh) {
				r.push(`杖鞭之主只要${heP}愿意，就能立刻得到${hisP}弧光城市的全部关注。`);
			} else if (arc.FSBodyPurist >= lockHigh) {
				r.push(`Purifier of the Breasts 可以在 ${hisP} arcology 一看到 ${heP} 就完全被吸引住。`);
			} else if (arc.FSAssetExpansionist >= lockHigh) {
				r.push(`Expander of the Breasts 可以在 ${hisP} arcology 一看到 ${heP} 就完全被吸引住。`);
			} else if (arc.FSPastoralist >= lockHigh) {
				r.push(`the`);
				if (V.PC.title === 1) {
					r.push(`Master`);
				} else {
					r.push(`Mistress`);
				}
				r.push(`of Stock 能在${heP}想要的那一刻获得${hisP} arcology 的完全关注。`);
			} else if (arc.FSPhysicalIdealist >= lockHigh) {
				r.push(`布罗丁的挚爱只需一个念头，就能让 ${hisP} 的整座生态建筑完全听从 ${heP} 的号令。`);
			} else if (arc.FSPetiteAdmiration >= lockHigh) {
				r.push(`小胸支持者只要${heP}愿意，就能立刻获得${hisP}拱城的全部注意力。`);
			} else if (arc.FSMaturityPreferentialist >= lockHigh) {
				r.push(`熟女大守护者只要${heP}愿意，就能立刻获得${hisP}拱城的全部注意力。`);
			} else if (arc.FSYouthPreferentialist >= lockHigh) {
				r.push(`华丽年轻后宫的守护者只要 ${heP} 愿意，就能立刻获得 ${hisP} 弧形城市的全部注意力。`);
			} else if (arc.FSIntellectualDependency >= lockHigh) {
				r.push(`只要${heP}愿意，荡妇之王就能立刻获得${hisP}生态建筑的全部注意力。`);
			} else if (arc.FSChattelReligionist >= lockLow) {
				r.push(`因为信仰的冠军只要${heP}愿意，就能立刻得到${hisP}整个生态建筑的完全关注。`);
			} else if (arc.FSRomanRevivalist >= lockLow) {
				r.push(`作为市政官，你拥有足够的威望，只要你不滥用这一特权，你的公民就会听你的话。`);
			} else if (arc.FSNeoImperialist >= lockLow) {
				r.push(`as the`);
				if (V.PC.title === 1) {
					r.push(`Lord and Master`);
				} else {
					r.push(`Lord and Mistress`);
				}
				r.push(`在弧光城里，你赢得了足够的尊重，市民们会专心听你讲话——只要你不滥用这份特权。`);
			} else if (arc.FSAztecRevivalist >= lockLow) {
				r.push(`作为特拉特卡尼，你拥有足够的威望，只要你不滥用这一特权，你的公民就会听你的话。`);
			} else if (arc.FSEgyptianRevivalist >= lockLow) {
				r.push(`作为法老，你拥有足够的威望，只要你不滥用这一特权，你的公民就会听你的话。`);
			} else if (arc.FSEdoRevivalist >= lockLow) {
				r.push(`作为幕府将军，你拥有足够的威望，只要你不滥用这一特权，你的公民就会听你的话。`);
			} else if (arc.FSArabianRevivalist >= lockLow) {
				r.push(`作为${(V.PC.title !== 1) ? "Sultana" : "Sultan"}，你拥有足够的威望，只要你不滥用这一特权，你的公民就会听你的。`);
			} else if (arc.FSChineseRevivalist >= lockLow) {
				r.push(`as the`);
				if (V.PC.title === 1) {
					r.push(`Emperor,`);
				} else {
					r.push(`Empress,`);
				}
				r.push(`你赢得了足够的尊重，只要你不滥用这一特权，你的市民就会听从你。`);
			} else if (arc.FSAntebellumRevivalist >= lockLow) {
				r.push(`as the`);
				if (V.PC.title === 1) {
					r.push(`Lord`);
				} else {
					r.push(`Lady`);
				}
				r.push(`在${V.arcologies[0].name}之中，你享有足够的威望，只要你不滥用这一特权，你的市民就会听从你。`);
			} else if (arc.FSSlaveProfessionalism >= lockLow) {
				r.push(`作为天才，你拥有足够的关注度，只要你不滥用这一特权，你的公民就会听你的话。`);
			} else if (arc.FSSupremacist >= lockLow) {
				r.push(`作为血之冠军，您享有足够的威望，只要不滥用这一特权，您的市民就会听从您。`);
			} else if (arc.FSSubjugationist >= lockLow) {
				r.push(`作为劣等种族的监督者，你拥有足够的威望，只要你不滥用这一特权，你的公民就会听你的。`);
			} else if (arc.FSGenderRadicalist >= lockLow) {
				r.push(`作为陷阱的所多玛化者，你拥有足够的威望，使市民们只要你不滥用这种特权，就会听从你的命令。`);
			} else if (arc.FSGenderFundamentalist >= lockLow) {
				r.push(`作为女性守护者，你拥有足够的威望，只要你不滥用这项特权，你的公民就会听从你。`);
			} else if (arc.FSPaternalist >= lockLow) {
				r.push(`as the`);
				if (V.PC.title === 1) {
					r.push(`Benefactor`);
				} else {
					r.push(`Benefactrix`);
				}
				r.push(`在奴隶方面，你拥有足够的威望，只要不滥用这一特权，你的公民就会听你的。`);
			} else if (arc.FSDegradationist >= lockLow) {
				r.push(`作为奴隶征服者，你拥有足够的威望，只要你不滥用这项特权，你的公民就会听从你。`);
			} else if (arc.FSBodyPurist >= lockLow) {
				r.push(`作为明察者，你拥有足够的威望，只要你不滥用这一特权，你的公民就会听你的话。`);
			} else if (arc.FSAssetExpansionist >= lockLow) {
				r.push(`作为扩张者，你拥有足够的威望，只要你不滥用这一特权，你的公民就会听你的话。`);
			} else if (arc.FSPastoralist >= lockLow) {
				r.push(`作为牧场主，你拥有足够的威望，只要你不滥用这一特权，你的公民就会听你的话。`);
			} else if (arc.FSPhysicalIdealist >= lockLow) {
				r.push(`作为神躯的${HeP}，您享有足够的威望，只要不滥用这一特权，您的市民就会听从您。`);
			} else if (arc.FSHedonisticDecadence >= lockLow) {
				r.push(`as the`);
				if (V.PC.title === 1) {
					r.push(`Master`);
				} else {
					r.push(`Lady`);
				}
				r.push(`在柔和方面，你拥有足够的威望，只要不滥用这一特权，你的公民就会听你的。`);
			} else if (arc.FSStatuesqueGlorification >= lockLow) {
				r.push(`作为成长代理人，你拥有足够的威望，只要你不滥用这一特权，市民们就会听从你。`);
			} else if (arc.FSMaturityPreferentialist >= lockLow) {
				r.push(`作为 MILF 的操弄者，你拥有足够的威望，只要你不滥用这种特权，你的市民们会听从你的指挥。`);
			} else if (arc.FSYouthPreferentialist >= lockLow) {
				r.push(`作为处女守护者，你拥有足够的威望，只要你不滥用这项特权，你的公民就会听从你。`);
			} else if (arc.FSPetiteAdmiration >= lockLow) {
				r.push(`作为体型爱好者，你享有足够的威望，只要不滥用这项特权，市民们就会听从你。`);
			} else if (arc.FSIntellectualDependency >= lockLow) {
				r.push(`作为迟钝者的牧羊人，你拥有足够的威望，只要你不滥用这一特权，你的公民很可能会听你的。`);
			} else {
				r.push(`作为生态建筑的主人，您享有足够的威望，只要不滥用这一特权，您的市民就会听从您。`);
			}
			r.push(`在你被通报后，你向生态建筑的市民致意，并首先回顾当前形势。你赞扬了对生态建筑当前繁荣贡献最大的人，并表示相信它会继续改善。`);
			if (V.daughtersVictory >= 1) {
				r.push(`你简短地缅怀了在女儿们袭击方舟城时逝去的人，并誓言一切敌人，无论国内外，都将同样被击败。`);
			} else if (V.invasionVictory >= 1) {
				r.push(`你提醒你的公民们，衰败的旧世界仍构成威胁，并誓言要像帮助击退最近的入侵那样，击败一切攻击。`);
			} else if (V.nationHate > 1) {
				r.push(`面对对蜂巢都市的威胁，你表达了坚定的决心，并承诺会高效地处理它们。`);
			}
			if (V.mercenaries >= 5) {
				r.push(`你提到了已成为拱城社会不可或缺一部分的雇佣兵，并称赞了他们的效率。`);
			} else if (V.mercenaries >= 3) {
				r.push(`你提到雇佣兵在生态城安保中占据重要地位，并补充说你希望他们能成为其社会中更不可或缺的一部分。`);
			}
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`当然，你不会忽视提升自身地位的机会。`);
			if (V.PC.career === "wealth" || V.PC.career === "trust fund" || (V.PC.career === "rich kid" && V.PC.actualAge >= 18)) {
				r.push(`你回想起自己富裕的出身，巧妙地把自己和最富有的公民相提并论。`);
			} else if (V.PC.career === "rich kid") {
				r.push(`对于你这个年纪的人来说，你过于炫富了，惹恼了那些本应与你同辈的人。`);
			} else if (V.PC.career === "capitalist" || V.PC.career === "entrepreneur") {
				r.push(`你向听众简短地提及自己作为一名成功的${V.PC.career}的背景。`);
			} else if (V.PC.career === "business kid") {
				if (V.PC.actualAge >= 18) {
					r.push(`你简要提醒听众，你当初不过是个带着一些投资资金的孩子，再看看你把那笔钱变成了什么。`);
				} else {
					r.push(`你简要介绍了自己的投资组合，但它和你一样年轻，所以总体并不起眼。`);
				}
			} else if (V.PC.career === "mercenary" || V.PC.career === "recruit" || (V.PC.career === "child soldier" && V.PC.actualAge >= 18)) {
				r.push(`你分享了一则你作为雇佣兵背景中的惊人轶事；故事的寓意是你懂得如何保持冷静。`);
			} else if (V.PC.career === "child soldier") {
				r.push(`你分享了一段你短暂雇佣兵生涯中令人印象深刻的轶事；故事的寓意是你懂得如何保持冷静。从低语声中，你能看出他们怀疑敌人可能因为你的年龄而犹豫过。`);
			} else if (V.PC.career === "slaver" || V.PC.career === "slave overseer") {
				r.push(`You share`);
				if (arc.FSPaternalist > 60) {
					r.push(`an amusing`);
				} else {
					r.push(`a cruelly amusing`);
				}
				r.push(`一则来自你奴隶主背景的轶事；这个故事的寓意是，在必要时你绝不会吝惜鞭子。`);
			} else if (V.PC.career === "slave tender") {
				if (V.PC.actualAge >= 18) {
					r.push(`You share`);
					if (arc.FSPaternalist > 60) {
						r.push(`an amusing`);
					} else {
						r.push(`a cruelly amusing`);
					}
					r.push(`这是你过去在奴隶牢栏干活时的一段轶事；其中的道理是，你能看出一个奴隶何时需要鞭子。`);
				} else {
					r.push(`You share some`);
					if (arc.FSPaternalist > 60) {
						r.push(`amusing`);
					} else {
						r.push(`cruelly amusing`);
					}
					r.push(`你在奴隶围栏中度过的时光里的一些轶事，表明你知道要打垮一个倔强奴隶需要什么。从低语声中你能听出，你本该更明确地表明自己站在笼子的奴隶主一边，而不是奴隶一边。`);
				}
			} else if (V.PC.career === "engineer") {
				r.push(`你提到自己作为生态建筑工程师的背景，巧妙地让人明显看出你对这座巨大建筑了如指掌，连最细微之处都一清二楚。`);
			} else if (V.PC.career === "construction" || (V.PC.career === "worksite helper" && V.PC.actualAge >= 18)) {
				r.push(`你提到自己的建筑行业背景，充分表明你清楚建造像${arc.name}这样的建筑需要什么，更重要的是，你知道如何让它保持良好运转。`);
			} else if (V.PC.career === "worksite helper") {
				r.push(`你提到自己的建筑行业背景，并说你亲眼见过建造${arc.name}这类东西需要什么。当然，很多人都看过一栋建筑拔地而起，所以你说的话一点也不令人印象深刻。`);
			} else if (V.PC.career === "medicine") {
				r.push(`你分享了一段自己作为外科医生时令人印象深刻的轶事；这个故事的寓意是你值得信赖，能胜任精细的手术。`);
			} else if (V.PC.career === "medical assistant" || (V.PC.career === "nurse" && V.PC.actualAge >= 18)) {
				r.push(`你分享了一则你医学背景中的惊人轶事；故事的寓意是你的能力远超表面。`);
			} else if (V.PC.career === "nurse") {
				r.push(`你分享了自己作为护士做过的一些更令人印象深刻的照护事迹；这个故事的寓意是你的心肠是好的。但从低语声来看，人群似乎更青睐力量而非仁慈。`);
			} else if (V.PC.career === "gang" || V.PC.career === "hoodlum" || (V.PC.career === "street urchin" && V.PC.actualAge >= 18)) {
				r.push(`你分享了一则血腥的轶事，讲述你一名前帮派成员的下场。故事的寓意是：你必须知道自己的极限。`);
			} else if (V.PC.career === "street urchin") {
				r.push(`你分享了一则令人沮丧的轶事，讲的是其他一些街头孩子为了勉强糊口不得不做到什么地步；故事的寓意是，艰难的生活把你磨炼得坚强了。虽然你略去了自己经历过的那些部分，但你能看出人群多少心知肚明。`);
			} else if (V.PC.career === "escort" || V.PC.career === "prostitute" || (V.PC.career === "child prostitute" && V.PC.actualAge >= 18)) {
				r.push(`你分享了一段自己过去作为……的相当龌龊的往事`);
				if (V.PC.career === "escort") {
					r.push(`an escort;`);
				} else {
					r.push(`a prostitute;`);
				}
				r.push(`这个故事的寓意是，只要你认识对的人，或者掌握那些人的把柄，你就能走得很远。`);
			} else if (V.PC.career === "child prostitute") {
				if (V.PC.actualAge <= V.minimumSlaveAge) {
					r.push(`你开始分享自己在妓院卖身时的一段相当不堪的轶事，但当你发现人群想到像你这么年轻的人被迫做这种事就感到震惊厌恶时，便戛然而止。`);
				} else {
					r.push(`你分享了一段自己在妓院卖身时的相当不堪的轶事；故事的寓意是，掌握关键人物不可告人的小秘密能让你在人生中走得相当远。从低语声来看，人群似乎对像你这么年轻却如此见多识广的人感到有点不自在。`);
				}
			} else if (V.PC.career === "servant" || V.PC.career === "handmaiden" || (V.PC.career === "child servant" && V.PC.actualAge >= 18)) {
				r.push(`你分享了已故主人一生中的一些精彩片段；故事的寓意是，你从一位领导者身上见识了如何领导……这对你的地位帮助不大。`);
			} else if (V.PC.career === "child servant") {
				r.push(`你分享了一些与已故主人共度时光的个人故事。虽然人群可能会觉得这些故事很可爱，但它们实际上对你作为领导者的威望弊大于利。`);
			} else if (V.PC.career === "celebrity" || V.PC.career === "rising star" || (V.PC.career === "child star" && V.PC.actualAge >= 18)) {
				r.push(`你分享了一则来自你名人背景的搞笑轶事，旧世界的小报从未得知此事，直到现在。`);
			} else if (V.PC.career === "child star") {
				r.push(`你分享了一些自己作为名人的背景轶事，但从低语声中你能看出，人群在怀疑你管理生态城是否只是一场宣传噱头。`);
			} else if (V.PC.career === "BlackHat" || V.PC.career === "hacker" || (V.PC.career === "script kiddy" && V.PC.actualAge >= 18)) {
				r.push(`你分享了一些旧世界政客的劲爆细节，充分表明你掌握的信息有多么多。`);
			} else if (V.PC.career === "script kiddy") {
				r.push(`你分享了一些旧世界知名人物的劲爆细节，但从低语声中你能听出，人群在怀疑你管理拱顶城是认真的，还是这对你来说只是又一场游戏。`);
			} else {
				r.push(`你从一开始就把自己塑造成自由城邦的领袖公民之一。`);
			}
			r.push(`在向未来过渡时，你表达出信心，认为……，从而为有关你如何获得这座生态建筑城的传闻提供了新的燃料`);
			if (V.PC.rumor === "wealth") {
				r.push(`sufficient wealth`);
			} else if (V.PC.rumor === "diligence") {
				r.push(`努力工作与勤勉`);
			} else if (V.PC.rumor === "force") {
				r.push(`充足的弹药`);
			} else if (V.PC.rumor === "social engineering") {
				r.push(`cultural development`);
			} else {
				r.push(`positivity`);
			}
			r.push(`仍将是应对生态建筑可能面临的任何新危机的答案。`);
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`有了这座桥，你转向生态建筑文化。`);
			if (FutureSocieties.isActive('FSRomanRevivalist', arc)) {
				if (arc.FSRomanRevivalist >= 90) {
					r.push(`你热情地谈到新罗马的状况，并表示希望罗马的荣誉与正义将再次延续千年。`);
				} else if (arc.FSRomanRevivalist >= 40) {
					r.push(`你要求你的公民拥护罗马价值观。`);
				}
			} else if (FutureSocieties.isActive('FSNeoImperialist', arc)) {
				if (arc.FSNeoImperialist >= 90) {
					r.push(`你热情地谈到你们共同建立的宏伟新帝国社会的状况，并宣称无论世界想向它投来什么，你强大的帝国都将屹立于灰烬之中。`);
				} else if (arc.FSNeoImperialist >= 40) {
					r.push(`你要求你的公民相信你的帝国统治权，并共同建立一个经得起时间考验的新社会。`);
				}
			} else if (FutureSocieties.isActive('FSAztecRevivalist', arc)) {
				if (arc.FSAztecRevivalist >= 90) {
					r.push(`你热情地谈起新的黄金众神之城的状况，并表示希望这一次帝国将永世长存。`);
				} else if (arc.FSAztecRevivalist >= 40) {
					r.push(`你要求市民加强对阿兹特克诸神的信仰。`);
				}
			} else if (FutureSocieties.isActive('FSEgyptianRevivalist', arc)) {
				if (arc.FSEgyptianRevivalist >= 90) {
					r.push(`你热情地谈起新的尼罗河之地的状况，并表示希望这个最持久的文明能够再度延续。`);
				} else if (arc.FSEgyptianRevivalist >= 40) {
					r.push(`你要求市民拥护古埃及之美。`);
				}
			} else if (FutureSocieties.isActive('FSEdoRevivalist', arc)) {
				if (arc.FSEdoRevivalist >= 90) {
					r.push(`你热情地谈到天照新国土的状况，并表示希望荣誉与美德永不停止迈向完美的步伐。`);
				} else if (arc.FSEdoRevivalist >= 40) {
					r.push(`你要求你的公民支持江户文化的荣誉与美丽。`);
				}
			} else if (FutureSocieties.isActive('FSArabianRevivalist', arc)) {
				if (arc.FSArabianRevivalist >= 90) {
					r.push(`你热情地谈到新哈里发国的状况，并表示希望其繁荣将日复一日地惠及更多人。`);
				} else if (arc.FSArabianRevivalist >= 40) {
					r.push(`你要求你的公民继续享受新哈里发国的善政。`);
				}
			} else if (FutureSocieties.isActive('FSChineseRevivalist', arc)) {
				if (arc.FSChineseRevivalist >= 90) {
					r.push(`你热情地谈起中央王国的状况，并表示希望它能继续配得上天命。`);
				} else if (arc.FSChineseRevivalist >= 40) {
					r.push(`你要求你的公民继续支持你追求天命。`);
				}
			} else if (FutureSocieties.isActive('FSAntebellumRevivalist', arc)) {
				if (arc.FSAntebellumRevivalist >= 90) {
					r.push(`你热情地谈起你们共同建立的宏伟新南方社会的现状，并表示希望它的力量永远不会再衰退。`);
				} else if (arc.FSAntebellumRevivalist >= 40) {
					r.push(`你要求你的公民支持美国南方的美，并维护其上帝赋予的原则。`);
				}
			}
			if (FutureSocieties.isActive('FSChattelReligionist', arc)) {
				if (arc.FSChattelReligionist >= 90) {
					r.push(`你热情地谈论生态城的精神面貌，并表示希望人们能通过性奴役这一神圣职责来享受创造的快乐，且这种快乐将永恒延续。`);
				} else if (arc.FSChattelReligionist >= 40) {
					r.push(`你要求你的市民继续通过定期与他们的性奴发生关系来支持新的信仰。`);
				}
			}
			if (FutureSocieties.isActive('FSIntellectualDependency', arc)) {
				if (arc.FSIntellectualDependency >= 90) {
					r.push(`你兴致勃勃地谈论着无脑美女和她们对性爱无穷无尽的欲望，几乎忘了时间，但你的公民们似乎从不会对这个话题感到厌倦。`);
				} else if (arc.FSIntellectualDependency >= 40) {
					r.push(`你请求市民们今晚帮一位发情的骚货缓解压力。`);
				}
			} else if (FutureSocieties.isActive('FSSlaveProfessionalism', arc)) {
				if (arc.FSSlaveProfessionalism >= 90) {
					r.push(`你深入讲述了聪慧头脑对熟练奴隶的好处，不久人群便就此话题展开了讨论。`);
				} else if (arc.FSSlaveProfessionalism >= 40) {
					r.push(`你要求你的公民偶尔停下来与奴隶交谈。他们可能会感到惊讶。`);
				}
			}
			if (FutureSocieties.isActive('FSDegradationist', arc)) {
				if (arc.FSDegradationist >= 90) {
					r.push(`你热情地谈到拱顶城市奴隶的堕落状态，并表示希望你的公民在此事上保持警惕。`);
				} else if (arc.FSDegradationist >= 40) {
					r.push(`你要求你的公民继续发挥创造力，想出新方法来贬低性奴隶。`);
				}
			} else if (FutureSocieties.isActive('FSPaternalist', arc)) {
				if (arc.FSPaternalist >= 90) {
					r.push(`你热情称赞弧区奴隶的良好状况，并表示希望他们的改善永不停歇。`);
				} else if (arc.FSPaternalist >= 40) {
					r.push(`你要求你的市民努力让至少一个奴隶今晚比今早更快乐。`);
				}
			}
			if (FutureSocieties.isActive('FSYouthPreferentialist', arc)) {
				if (arc.FSYouthPreferentialist >= 90) {
					r.push(`你滔滔不绝地赞美年轻女孩，几乎忘了时间，不过你的市民似乎永远不会对这个话题感到厌倦。`);
				} else if (arc.FSYouthPreferentialist >= 40) {
					r.push(`你热情赞颂与紧致年轻女孩做爱有多么美妙，并鼓励尚未尝试过的公民去试一试。`);
				}
			} else if (FutureSocieties.isActive('FSMaturityPreferentialist', arc)) {
				if (arc.FSMaturityPreferentialist >= 90) {
					r.push(`你滔滔不绝地赞美成熟女性，几乎忘了时间，不过你的市民似乎永远不会对这个话题感到厌倦。`);
				} else if (arc.FSMaturityPreferentialist >= 40) {
					r.push(`你热情洋溢地赞颂与成熟女性做爱是多么美妙，并鼓励尚未尝试过的市民去试一试。`);
				}
			}
			if (FutureSocieties.isActive('FSPetiteAdmiration', arc)) {
				if (arc.FSPetiteAdmiration >= 90) {
					r.push(`你滔滔不绝地赞美矮个奴隶，几乎忘了时间，不过你的市民似乎永远不会对这个话题感到厌倦。`);
				} else if (arc.FSPetiteAdmiration >= 40) {
					r.push(`你热情赞美这是多么奇妙：奴隶可以随意走上前，不用跪下就能用嘴服务；你还鼓励尚未尝试过的公民试一试。`);
				}
			} else if (FutureSocieties.isActive('FSStatuesqueGlorification', arc)) {
				if (arc.FSStatuesqueGlorification >= 90) {
					r.push(`你滔滔不绝地赞美高个女性，几乎忘了时间，不过你的市民似乎永远不会对这个话题感到厌倦。`);
				} else if (arc.FSStatuesqueGlorification >= 40) {
					r.push(`你恳求你的公民不要把时间浪费在矮个子身上，而只关注高个子。`);
				}
			}
			if (FutureSocieties.isActive('FSRepopulationFocus', arc)) {
				if (arc.FSRepopulationFocus >= 90) {
					r.push(`你热情赞颂每天都能看到的怀孕景象有多么美妙，并断言生态建筑将继续作为未来的堡垒。`);
				} else if (arc.FSRepopulationFocus >= 40) {
					r.push(`你要求你的公民今晚努力让至少一名奴隶怀上孩子。`);
				}
			} else if (FutureSocieties.isActive('FSRestart', arc)) {
				if (arc.FSRestart >= 90) {
					r.push(`你恳求你的公民停止生育，并接受社会精英作为世界的继承人。`);
				} else if (arc.FSRestart >= 40) {
					r.push(`你要求市民们努力防止奴隶怀孕。`);
				}
			}
			if (FutureSocieties.isActive('FSAssetExpansionist', arc)) {
				if (arc.FSAssetExpansionist >= 90) {
					r.push(`你对每天看到的胸部和臀部的精彩展示赞不绝口，并坚称尽管如此，没有一个胸部是足够大的，扩张应该永远不要停止。`);
				} else if (arc.FSAssetExpansionist >= 40) {
					r.push(`你要求你的市民继续努力扩大他们的奴隶的胸部。`);
				}
			} else if (FutureSocieties.isActive('FSSlimnessEnthusiast', arc)) {
				if (arc.FSSlimnessEnthusiast >= 90) {
					r.push(`你热情赞颂每天都能看到的少女般美妙身姿，并断言生态建筑将继续在奴隶时尚方面走出自己的道路。`);
				} else if (arc.FSSlimnessEnthusiast >= 40) {
					r.push(`你要求你的市民继续尽力让自己的奴隶保持健壮苗条。`);
				}
			}
			if (FutureSocieties.isActive('FSTransformationFetishist', arc)) {
				if (arc.FSTransformationFetishist >= 90) {
					r.push(`你记下在生态建筑中见过的一些最有趣的转变，并将它们作为外科创新性的范例。`);
				} else if (arc.FSTransformationFetishist >= 40) {
					r.push(`你主张继续研究开发通过手术改造奴隶的新方法。`);
				}
			} else if (FutureSocieties.isActive('FSBodyPurist', arc)) {
				if (arc.FSBodyPurist >= 90) {
					r.push(`你对生态建筑在实现奴隶之美而不污染奴隶身体方面的进展表示认可，并希望这永远不会停止。`);
				} else if (arc.FSBodyPurist >= 40) {
					r.push(`你主张继续研究并开发侵入性更小的改造奴隶身体的方法。`);
				}
			}
			if (FutureSocieties.isActive('FSGenderRadicalist', arc)) {
				if (arc.FSGenderRadicalist >= 90) {
					r.push(`你赞许地审视着你的生态城市近乎完美地热衷于把每个奴隶都当作她本该是的小女孩来对待。`);
				} else if (arc.FSGenderRadicalist >= 40) {
					r.push(`你主张继续迈向一个愿意把任何吸吮阴茎或承受肛交的人都当作女孩接纳的社会。`);
				}
			} else if (FutureSocieties.isActive('FSGenderFundamentalist', arc)) {
				if (arc.FSGenderFundamentalist >= 90) {
					r.push(`你满意地审视着你的生态建筑如何将旧世界的性别观念提炼成一个由美丽女奴构成未来的过程。`);
				} else if (arc.FSGenderFundamentalist >= 40) {
					r.push(`你主张继续推进，建立一个保留旧世界性别习俗中所有优点的社会。`);
				}
			}
			if (FutureSocieties.isActive('FSPhysicalIdealist', arc)) {
				if (arc.FSPhysicalIdealist >= 90) {
					r.push(`你诗意地赞颂了拱顶城市的实体成就，但告诫你的公民，在这方面不可能达到完美：人必须始终努力。`);
				} else if (arc.FSPhysicalIdealist >= 40) {
					r.push(`你回顾了一些著名奴隶近期的身体成就，称赞了他们的主人，并表达了对继续身体发展的期望。`);
				}
			} else if (FutureSocieties.isActive('FSHedonisticDecadence', arc)) {
				if (arc.FSHedonisticDecadence >= 90) {
					r.push(`你恳请你的公民们坐下来，享受一杯冰镇饮料、一大盘最爱的食物，以及两腿之间一个丰满柔软的奴隶${girlU}。`);
				} else if (arc.FSHedonisticDecadence >= 40) {
					r.push(`你让市民们放松下来、卸下重担，趁有机会好好享受生活。`);
				}
			}
			if (FutureSocieties.isActive('FSSupremacist', arc)) {
				if (arc.FSSupremacist >= 90) {
					r.push(`你表达了对你的方舟城中${arc.FSSupremacistRace}种族状况的信心，并表示希望它能成为全世界的典范。`);
				} else if (arc.FSSupremacist >= 40) {
					r.push(`你称赞了那些为抬高本种族、压过其他种族而付出最多努力的${arc.FSSupremacistRace}公民。`);
				}
			}
			if (FutureSocieties.isActive('FSSubjugationist', arc)) {
				if (arc.FSSubjugationist >= 90) {
					r.push(`你赞许地提到这里${arc.FSSubjugationistRace}种族的状况，但请你的公民继续在这里支持你，因为警惕永远不是多余的。`);
				} else if (arc.FSSubjugationist >= 40) {
					r.push(`你赞扬公民们对征服${arc.FSSubjugationistRace}种族的关注，并勉励他们在这方面更加努力。`);
				}
			}
			if (FutureSocieties.isActive('FSPastoralist', arc)) {
				if (arc.FSPastoralist >= 90) {
					r.push(`你表达了对生态建筑中奶牛饲养状况的自豪，并希望其优质品质的全球声誉能够继续增长。`);
				} else if (arc.FSPastoralist >= 40) {
					r.push(`你讲述了生态建筑中最有爱心的奶牛那感人的故事，并从中为奴隶主提供了一些经验教训。`);
				}
			}
			r.push(`你最后简要讲述了自由之城的建立、生态建筑的建设，以及公众所知的你获得所有权的经过，然后以响亮有力的结尾提醒公民，他们有自由决定自己在自由之城的故事接下来走向何方。你的演讲<span class="green">非常受欢迎。</span>`);
			if ((["business kid", "child prostitute", "child servant", "child soldier", "child star", "nurse", "rich kid", "script kiddy", "slave tender", "street urchin", "worksite helper"].includes(V.PC.career) && V.PC.actualAge < 18) || V.PC.career === "handmaiden" || V.PC.career === "servant") {
				repX(500, "event");
			} else {
				repX(1000, "event");
			}

			App.Events.addParagraph(frag, r);
			return frag;
		}

		function fireworks() {
			const frag = new DocumentFragment();
			r = [];
			r.push(`当生态建筑外夜幕降临时，安装在顶层公寓阳台上的迫击炮会喷射出传统烟花表演。噪音和光亮<span class="green">令</span>你的市民欣喜，吓坏生态建筑里较愚蠢的奴隶，并在防御准备中发挥有用的辅助作用。生态建筑的雷达和激光传感器追踪烟花表演，借此机会用真实目标校准点防御系统。大家普遍认为这种事应该成为这里的一年一度传统，就像旧世界某些地方那样：旧观念并非全都不好。`);
			repX(5000, "event");
			cashX(forceNeg(fireworkCost), "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function parade() {
			const frag = new DocumentFragment();
			r = [];
			let repChange = 0;
			if (V.SF.ArmySize < 100) {
				r.push(`${V.SF.Lower}的体型之小无法让你的市民产生信心。`);
				repChange -= 200;
			} else if (V.SF.ArmySize < 2000) {
				r.push(`${V.SF.Lower}几乎满额的规模令你的市民充满信心。`);
				repChange += 1250;
			} else {
				/* TODO: line for huge army */
			}

			if (V.SF.Squad.Armoury === 0) {
				r.push(`看到 ${V.SF.Lower} 的士兵配备着高质量的个人武器和轻型护甲，却几乎没有什么出色的重装备，这让人对 ${V.SF.Lower} 没什么信心。`);
				repChange -= 200;
			} else {
				r.push(`${V.arcologies[0].name}的市民看到${V.SF.Lower}的部队配备了绝对最新的装备，都松了一口气。`);
				repChange += 1250;
			}

			if (V.SF.Squad.Drugs === 0) {
				r.push(`${V.SF.Lower} 的士兵们从容的举止让人相信，他们不太可能`);
				repChange += 1250;
			} else {
				r.push(`${V.SF.Lower}部队略微神经质且高度警觉的状态让市民担心他们可能会`);
				repChange -= 200;
			}
			r.push(`吃了一肚子枪子儿。`);

			if (V.terrain !== "oceanic") {
				if (V.SF.Squad.AV < 1 && V.SF.Squad.TV < 1) {
					r.push(`${V.SF.Lower}使用简陋的、无装甲的民用车辆，并临时改装了班组武器，这并不能`);
					repChange -= 200;
				} else if (V.SF.Squad.AV < 11 && V.SF.Squad.TV < 11) {
					r.push(`${V.SF.Lower}正在使用的先进重型装甲和支援车辆`);
					repChange += 1250;
				}
				r.push(`激发市民的信心。`);
			}

			if (V.SF.Squad.AA < 1 && V.SF.Squad.TA < 1 ) {
				r.push(`看到 ${V.SF.Lower} 称之为“空军”的那支装备简陋的旧飞机中队，你的公民并不感到安心。`);
				repChange -= 200;
			} else if (V.SF.Squad.AA < 11 && V.SF.Squad.TA < 11) {
				r.push(`看到${V.SF.Lower}空军众多先进战机，你的市民确信自己不会受到来自空中的威胁。`);
				repChange += 1250;
			}

			if (V.SF.Squad.Drones === 0) {
				r.push(`看到生态建筑原有队伍中改装过的非军用无人机四处飞行，并不会让你的公民产生信心。`);
				repChange -= 200;
			} else {
				r.push(`看到最新最先进的无人机在头顶嗡嗡飞过，让市民确信它们无可匹敌。`);
				repChange += 1250;
			}

			if (V.terrain !== "oceanic" && V.SF.Squad.GiantRobot === 1) {
				r.push(`${V.SF.Lower}拼凑出的外表破败的巨型机器人，让人更担心它会散架，而不是相信它能保护生态建筑。`);
				repChange -= 200;
				/* TODO: Add a line for partially-upgraded Giant Robot? */
			} else if (V.terrain !== "oceanic" && V.SF.Squad.GiantRobot === 10) {
				r.push(`看到巨型机器人已完全升级，你的市民感到安心。`);
				repChange += 1250;
			}

			if (V.SF.ROE === "hold" && V.SF.Depravity >= 1.5) {
				r.push(`看到${V.SF.Lower}的部队强迫俘获的奴隶为他们口交，同时明显按捺不住想拔出武器，你的市民心生恐惧。`);
				repChange -= 200;
			} else if (V.SF.ROE === "limited" && V.SF.Depravity >= 1.5) {
				r.push(`看到${V.SF.Lower}的部队让俘虏来的奴隶为他们口交，同时手指发痒地搭在扳机上，你的市民陷入恐惧。`);
				repChange -= 200;
			} else if (V.SF.ROE === "free" && V.SF.Depravity >= 1.5) {
				r.push(`看到${V.SF.Lower}的部队强迫他们俘获的奴隶为他们口交，同时频频朝空中胡乱开枪，你的市民心生恐惧。`);
				repChange -= 200;
			}

			if (V.SF.ROE === "hold" && V.SF.Depravity <= 0.3) {
				r.push(`看到${V.SF.Lower}的部队专业地收起武器，你的市民会感到安全。`);
				repChange += 1250;
			} else if (V.SF.ROE === "limited" && V.SF.Depravity <= 0.3) {
				r.push(`看到${V.SF.Lower}的部队专业地让手指离开扳机，你的市民会感到安全。`);
				repChange += 1250;
			} else if (V.SF.ROE === "free" && V.SF.Depravity <= 0.3) {
				r.push(`看到${V.SF.Lower}的部队训练有素地保持警惕、随时准备行动，你的市民感到安全。`);
				repChange += 1250;
			}
			// Maybe a random chance attack by the Daughters of Liberty if they haven'、如果他们还没被击败，或者他们有一个设法存活下来的牢房。袭击的规模可能取决于距离上次遭遇的时间。造成的伤害量主要取决于黑客是否's support was acquired, V.bodyguard'的战斗技巧，玩家's combat skill, SF upgrades and finally some RNG. If a low amount of damage is inflicted then there will be a low hit to rep and some criminals can be acquired or dealt with in the usual manner. Higher amounts of damage leads to higher hits to rep and a chance that fewer attackers will survive. Without a bodyguard there is a chance that PC may die or be held hostage with a chance of being killed if the rescue attempt is botched.
			// I was thinking providing an option (potentially #result3) of giving a speech with it being a duplicate of the above speech just for completeness'然而，这样做会显得多余，除非提到攻击结果的几句话（即列出死亡或被俘的攻击者数量（可能为#result4）和死亡士兵的数量，以及几个可能的选项（可能为#result5）；竖立一座雕像或类似的东西来纪念他们，如果已经有一座雕像则将其添加上去，为他们的家庭提供支持。此外，造成的经济损失，V.保镖是否死亡或只是受伤，如果受伤，伤势有多严重。最后，一封结束信息，说明PC希望如何应对（可能为#result6）；例如，保持警惕，它's a one-off, act of war, '我们不会屈服于恐怖袭击', etc.
			repX(repChange, "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
