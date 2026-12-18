App.Events.recFSPastoralistTwo = class recFSPastoralistTwo extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.FSAnnounced === 1,
		];
	}

	actorPrerequisites() {
		return [];
	}

	get weight() {
		return V.arcologies[0].FSPastoralist > random(1, 100) ? 1 : 0;
	}

	execute(node) {
		let r = [];
		const contractCost = sexSlaveContractCost();
		const slave = GenerateNewSlave("XX", {
			minAge: 32, maxAge: Math.max(42, V.retirementAge - 3), ageOverridesPedoMode: 1, disableDisability: 1
		});
		slave.origin = "$He 自愿献出 $himself 接受奴役，希望成为你有价值的奶源。";
		setHealth(slave, jsRandom(-20, 20), undefined, undefined, 0, 0);
		slave.devotion = random(-15, 15);
		slave.trust = random(5, 15);
		slave.lactation = 1;
		slave.lactationDuration = 2;
		slave.vagina = 1;
		slave.boobs = Math.max(slave.boobs, 250);
		slave.boobs += 200 * random(2, 5);
		slave.counter.birthsTotal = random(3, 5);
		const cost = slaveCost(slave) - contractCost;
		const {
			His, He,
			his, he, him, woman, hers
		} = getPronouns(slave);
		const {say} = getEnunciation(slave);
		const {HeA} = getPronouns(assistant.pronouns().main).appendSuffix("一个");
		r.push(`作为新自由城市世界的一位知名巨头，你收到的信息如此之多，以至于${V.assistant.name}不得不相当严厉地筛选它们。${HeA}只让最重要的信息传到你这里。不过，有一类信息无论内容如何总能通过，那就是自愿为奴的请求。随着新世界逐渐成形，这类请求已不像从前那般罕见。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(
			`这通电话来自一个公共信息亭，这通常表明电话另一端的人是一名决定选择奴役而非无家可归的流浪者。当情况并非如此时，你的惊讶是可以理解的；视频通话中的${woman}衣着端庄，所以${his}新近的处境一定发生得非常近。尽管如此，${he}请求被奴役，带着大多数人在最后自由时光中所经历的那种令人心酸的悲伤。`,
			Spoken(slave, `"我的孩子们都不在了，丈夫也离开了我，"`),
			`${he}含泪${say}。`,
			Spoken(slave, `"我知道我比大多数人年纪大，${(V.PC.title !== 0) ? "sir" : "ma'am"}。但是，"`),
			`${he} ${say}s，同时${he}将${his}母亲般的胸部展露出来，`,
			Spoken(slave, `我还有很大的乳房，而且仍然会分泌乳汁。我的一个朋友告诉我，你给女人挤奶，${(V.PC.title !== 0) ? "sir" : "ma'am"}。我没办法做其他事情来养活自己。`)
		);

		App.Events.addParagraph(node, r);

		node.append(App.Desc.longSlave(slave, {market: "generic"}));

		const choices = [];

		if (V.cash >= contractCost) {
			choices.push(new App.Events.Result(`Enslave ${him}`, enslave, `这将花费${cashFormat(contractCost)}`));
			choices.push(new App.Events.Result(`Sell ${him} immediately`, sell, `这将带来${cashFormat(cost)}`));
		} else {
			choices.push(new App.Events.Result(null, null, `你缺乏奴役${him}所需的资金。`));
		}
		App.Events.addResponses(node, choices);

		function enslave() {
			const frag = new DocumentFragment();
			r = [];
			r.push(`${He}在奴化过程中以自由${woman}的身份对你说话，也许${he}还没完全领会${his}的新角色。尽管如此，仿佛一副巨大的重担从${his}肩上卸下了。你以前见过这种情形——那种扭曲的内在自由：当${his}知道自己的性命如今掌握在别人手中，而${he}所能做、也只需做的就是服从时，这种自由便随之而来。${His}作为自由${woman}对你说的最后的话是一句讽刺的陈述：人们总是称赞${his}那充满乳汁的乳房是生命的给予者，但${he}从没想到它们有一天会救了${hers}。`);
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function sell() {
			cashX(cost, "slaveTransfer");
			return `${He} speaks to you as a free ${woman} while working through the enslavement process; perhaps ${he} hasn't quite grasped ${his} new role. Nonetheless, it seems as if a vast weight has been lifted from ${his} shoulders. It threatens to descend again when a purchaser's agent comes in to take ${him} away. ${He} begs to know where ${he}'s going, so you tell ${him} ${he}'……同意在奴隶奶牛场当一头奶牛。 ${He} 听到这个词时畏缩了一下，但你注意到 ${he}'会受到善待，即便被使用也很轻微，而且 ${he} 似乎为此振作了起来。`;
		}
	}
};
