App.Events.recFSSupremacist = class recFSSupremacist extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.FSAnnounced === 1,
		];
	}

	actorPrerequisites() {
		return [];
	}

	get weight() {
		return V.arcologies[0].FSSupremacist > random(1, 100) ? 1 : 0;
	}

	execute(node) {
		let r = [];
		const pram = {disableDisability: 1};
		if (V.arcologies[0].FSSubjugationistRace !== 0) {
			pram.race = V.arcologies[0].FSSubjugationistRace;
		} else {
			const races = App.Utils.getRaceArrayWithoutParamRace(V.arcologies[0].FSSupremacistRace);
			pram.race = races.random();
		}
		const slave = GenerateNewSlave(null, pram);
		generateSalonModifications(slave);
		slave.origin = "$He 在冲突区被俘并沦为奴隶，随后被一支雇佣兵团转卖给你。";
		slave.devotion -= 40;
		slave.trust = random(-45, -25);
		const contractCost = 1000;
		const cost = slaveCost(slave) - contractCost;
		const {him} = getPronouns(slave);
		r.push(`自从你一直引导${V.arcologies[0].name}相信${V.arcologies[0].FSSupremacistRace}至上主义以来，你收到的来自志同道合团体的通信越来越有用。许多活跃在冲突地区的叛乱组织、雇佣兵组织和准军事组织都抱有某种种族信仰，而你站在${V.arcologies[0].FSSupremacistRace}一方，便自动将自己纳入了全球志同道合组织的网络。你收到了一家此类私营军事公司发来的紧急通信。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`看来他们遇到了严重的现金流问题。他们可能没有流动资产，但确实拥有人力资产——那些赤裸裸、被锁链束缚着的肉体。他们缺少的是将后者转化为前者的蓄奴和贩卖基础设施。他们有兴趣以固定费用为基础，不问任何问题地把一些货物销赃给你。消息中还附有一份奴隶档案，详细说明了他们提供的那件人口商品——包括被烙印的皮肤、被撕裂的皮肉、以及被强行灌入的体液。这份档案里还附有被奴役者被鞭打时的血迹照片，以及他们被强迫进行的屈辱表演的详细描述。`);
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
			r.push(`一架破旧的垂直起降飞行器抵达${V.arcologies[0].name}，发出明显伪造的敌我识别码。看来这支雇佣兵团正铤而走险，企图东山再起。这架飞行器甚至没有降落在指引它前往的停机坪上：它只是悬停着`);
			if (V.showInches === 2) {
				r.push(`六英尺`);
			} else {
				r.push(`两米`);
			}
			r.push(`离开垫子五秒钟，足以把一个明显装着挣扎人形的帆布袋从侧门推出去。`);
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function sell() {
			const frag = new DocumentFragment();
			r = [];
			cashX(cost, "slaveTransfer");
			r.push(`一架破旧的垂直起降飞行器抵达${V.arcologies[0].name}，发出明显伪造的敌我识别码。看来这支雇佣兵团正铤而走险，企图东山再起。这架飞行器甚至没有降落在指引它前往的停机坪上：它只是悬停着`);
			if (V.showInches === 2) {
				r.push(`六英尺`);
			} else {
				r.push(`两米`);
			}
			r.push(`从停机坪上离开，用五秒钟把一个显然装着挣扎着、发出微弱呜咽声的人形的帆布袋从侧门推出去。你决定做简单的事，把袋子留在原处。买方的代理人可以处理它。`);
			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
