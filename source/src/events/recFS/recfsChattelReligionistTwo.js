App.Events.recFSChattelReligionistTwo = class recFSChattelReligionistTwo extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.FSAnnounced === 1,
		];
	}

	actorPrerequisites() {
		return [];
	}

	get weight() {
		return V.arcologies[0].FSChattelReligionist > random(1, 100) ? 1 : 0;
	}

	execute(node) {
		let r = [];
		const slave = GenerateNewSlave(null, {minAge: 18, maxAge: 42, disableDisability: 1});
		slave.origin = "$He被一群急于摆脱$his亵渎旧世界信仰的畜奴宗教信徒献给了你。";
		setHealth(slave, jsRandom(-10, 10), undefined, undefined, 0, 50);
		slave.devotion = -100;
		slave.trust = -100;
		if (slave.anus > 0) {
			slave.anus = 0;
		}
		if (slave.vagina > 0) {
			slave.vagina = 0;
			slave.trueVirgin = 1;
			slave.career = "a nun";
		} else {
			slave.career = "a priest";
			slave.boobs = 100;
		}
		slave.behavioralFlaw = "devout";
		slave.sexualFlaw = "repressed";

		const {he, him, his} = getPronouns(slave);
		const contractCost = 1000;
		const cost = slaveCost(slave) - contractCost;
		r.push(`自从你引导 ${V.arcologies[0].name} 秉持畜奴宗教主义信仰以来，你不断收到志同道合团体发来的越来越有用的通讯。旧世界大部分地区陷入崩溃，许多宗教信念特别狂热的团体正不受大政府道德观念约束地扩张；而你站在畜奴宗教主义者一边，自然就让自己进入了一个由志同道合组织组成的全球网络。你收到了其中一个团体的消息。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`看来畜奴宗教主义者几乎接管了他们的城镇，驱逐或转化了当地旧世界宗教的信徒，只剩一座宗教建筑及其神职人员仍在反抗。这个团体介入，要终结这种不敬。然而，尽管他们可能是无情的义警，却不认为自己是杀人犯。他们想按固定价格把一名神职人员转卖给你，不问任何问题。消息中附有一份奴隶档案，详细说明他们提供的这件“人类动产”：`);
		if (slave.genes === "XX") {
			r.push(`一位可爱的处女修女。`);
		} else {
			r.push(`一位相当傲慢的牧师。`);
		}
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
			r.push(`你办完法律手续，一架明显是临时拼凑的垂直起降飞行器抵达${V.arcologies[0].name}，广播着一串不稳定的敌我识别代码。看来这群人还没完全掌握航空飞行的复杂门道。这架飞行器似乎无法完成降落到指定停机坪这种精细操作：它只是悬停`);
			if (V.showInches === 2) {
				r.push(`six feet`);
			} else {
				r.push(`two meters`);
			}
			r.push(`离开停机坪，只用五秒钟就把一个明显装着挣扎人形的帆布袋从侧门推了出去。这名被判罪者在整个生物特征扫描过程中不停地祈祷，对${he}在${he}进入你的拱顶城市的短短几分钟里目睹的一切感到无比震惊和厌恶。随后便被带往顶层公寓进行基础奴隶驯化。`);
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function sell() {
			const frag = new DocumentFragment();
			r = [];
			cashX(cost, "slaveTransfer");
			r.push(`你办完法律手续，一架明显是临时拼凑的垂直起降飞行器抵达${V.arcologies[0].name}，广播着一串不稳定的敌我识别代码。看来这群人还没完全掌握航空飞行的复杂门道。这架飞行器似乎无法完成降落到指定停机坪这种精细操作：它只是悬停`);
			if (V.showInches === 2) {
				r.push(`six feet`);
			} else {
				r.push(`two meters`);
			}
			r.push(`离开停机坪，只用五秒钟就把一个显然装着挣扎人形的帆布袋从侧门推了出去。被定罪者不知疲倦地祈祷着，而${he}被解开时，${he}在${he}来到你的生态建筑后的短短几分钟里目睹的一切令${he}彻底震惊和厌恶。你让${him}振作起来——${he}要去一家不错的小妓院，在那里${he}将体会到${his}新宗教的乐趣。当他们被拖走时，你辨认出一个词：“亵渎者”。看来有人希望你光顾他们的新职业。`);
			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
