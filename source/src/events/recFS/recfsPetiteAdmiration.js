App.Events.recFSPetiteAdmiration = class recFSPetiteAdmiration extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.FSAnnounced === 1,
			() => V.arcologies[0].FSPetiteAdmiration > random(1, 100) || (V.debugMode > 0 && V.debugModeEventSelection > 0)
		];
	}

	execute(node) {
		let r = [];
		const slave = GenerateNewSlave(null, {minAge: 13, maxAge: 22, disableDisability: 1});
		generateSalonModifications(slave);
		slave.origin = "$He主动献上$himself并自愿为奴，以免被冷酷的奴隶贩子单独盯上。";
		if (slave.natural.height >= 150) {
			slave.natural.height = Height.randomAdult(slave, {limitMult: [-2, 0]});
			if (slave.natural.height >= 150) {
				slave.natural.height = Height.randomAdult(slave, {limitMult: [-3, -1]});
				if (slave.natural.height >= 150) {
					slave.natural.height = random(90, 130);
					slave.geneticQuirks.dwarfism = 2;
				}
			}
			slave.height = Height.forAge(slave.natural.height, slave);
		}
		setHealth(slave, jsRandom(20, 40), undefined, undefined, 0, 0);
		slave.face = Math.clamp(slave.face+80, -100, 100);
		slave.faceShape = "cute";
		slave.weight = 0;
		slave.waist = -10;
		slave.devotion = random(15, 20);
		slave.trust = random(0, 10);

		const {
			He,
			his, he, him, girl
		} = getPronouns(slave);
		const {HeA} = getPronouns(assistant.pronouns().main).appendSuffix("A");
		const contractCost = sexSlaveContractCost();
		const cost = slaveCost(slave) - contractCost;
		r.push(`作为新自由城市世界的一位知名巨头，你收到的信息如此之多，以至于${V.assistant.name}不得不相当严厉地筛选它们。${HeA}只让最重要的信息传到你这里。不过，有一类信息无论内容如何总能通过，那就是自愿为奴的请求。随着新世界逐渐成形，这类请求已不像从前那般罕见，反而越来越多，几乎每天都有成百上千的奴隶主向你提交申请，渴望成为你的奴仆，甘愿被你鞭打、凌辱、羞辱，甚至在你面前跪下舔舐自己的汗水和泪水。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`这一条不同寻常，只有语音。来电者用痛苦般极轻的声音解释原因：奴隶贩子一直在该地区物色优质猎物，${he}觉得${he}可能在他们名单上，尤其因为${his}身材矮小且相对难以逃跑。${his}声音中绝望、冷漠和恐惧交织的语调令人心碎，连你也不例外。${He}恳求你做出必要安排来奴役${him}。${He}听说过你，以及你喜欢娇小的${girl}，${he}也听说过妓院和游乐场。从${his}的语气或${he}发给你的照片中，几乎看不出什么希望。`);

		App.Events.addParagraph(node, r);

		node.append(App.Desc.longSlave(slave, {market: "generic"}));

		const choices = [];

		if (V.cash >= contractCost) {
			choices.push(new App.Events.Result(`奴役 ${him}`, enslave, `这将花费${cashFormat(contractCost)}`));
			choices.push(new App.Events.Result(`立即卖掉${him}`, sell, `这将带来${cashFormat(cost)}`));
		} else {
			choices.push(new App.Events.Result(null, null, `你缺乏奴役${him}所需的资金。`));
		}
		App.Events.addResponses(node, choices);

		function enslave() {
			const frag = new DocumentFragment();
			r = [];
			r.push(`你的奴隶网络将 ${him} 从 ${his} 困难的处境中解救出来，没有麻烦地将 ${him} 所需的旅行文件递交给 ${him}。当 ${he} 到达时，${he} 显露出一个学会了避免引人注意的人所具有的明显迹象：${he} 不主动，没有指令就什么也不做，只是呆呆地站着直到被命令；当被告知要做什么时，${he} 会迅速而小心地完成。当 ${he} 看着你时，带着被猎捕的动物那种警觉的谨慎。`);
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function sell() {
			cashX(cost, "slaveTransfer");
			return `你的奴隶网络将 ${him} 从 ${his} 困难的处境中解救出来，没有麻烦地将 ${him} 所需的旅行文件递交给 ${him}。当 ${he} 到达时，${he} 显露出一个学会了避免引人注意的人所具有的明显迹象：${he} 不主动，没有指令就什么也不做，只是呆呆地站着直到被命令；当被告知要做什么时，${he} 会迅速而小心地完成。当买家的代理人到达来带走 ${him} 时，恐惧的神色闪过 ${his} 的脸。你诚实地告诉 ${him}，一位富有的公民买了 ${him} 作为床奴；你没有提到他们鼓励在后宫中竞争的行为。像 ${him} 这样温顺的女孩很可能会处在等级秩序的最底层。`;
		}
	}
};
