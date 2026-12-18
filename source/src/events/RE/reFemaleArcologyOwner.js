App.Events.REFemaleArcologyOwner = class REFemaleArcologyOwner extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.policies.regularParties === 1,
			() => (V.rep-10000 > random(1, 10000)) || (V.debugMode > 0 && V.debugModeEventSelection > 0)
		];
	}

	execute(node) {
		let r = [];

		r.push(`你的名声越响，你的娱乐活动就变得越发高端。有名人、旧世界国家领导人和自由城市生态建筑所有者出席的派对，几乎成了你每夜的常态，也是你作为自由城市主要公民之一理所当然的日常。你可以随心所欲，选择整晚参与，或只在开始时短暂露面。重要的是他们人在这里，以亲身到场向你致敬。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`今晚有几位出席者地位显赫，你必须逐一与他们寒暄。最后一位是另一位生态建筑所有者，当然还不及你的地位，但绝对值得安抚。不同寻常的是，她是一位女性。借助极高的细高跟鞋，她几乎与你一样高，穿着你见过的最合体的西装之一。裙子短得刚好暗示出性感，双腿健美迷人；外套富有女性气质，却又清楚地显出她匀称健美的身材。她显然已步入中年，但丝毫没有掩饰这一点，淡雅的妆容和优雅的发髻衬托出她的年龄，而非加以遮掩。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`她在与你交谈时把握得恰到好处，对于一个在财富与权力仍大多由男性掌控的世界里崭露头角、颇有分量的女性而言，她足够坚定，却既不咄咄逼人，也不纠缠不休。她不会占用你太多时间，但当你转向下一位显要客人后，会收到她发来的一条简短私信。消息写道：“我已经很久没遇到一个能允许他把我当女人对待的人了。”“我的奴隶们足够有趣，但让他们中的任何一个或某个公民做我的男人，那会是致命地愚蠢。`);
		if (V.PC.title === 1) {
			r.push(`不过我觉得不会有人因为我和你上床而看不起我。`);
		} else {
			r.push(`你真幸运，你是位女士！`);
		}
		r.push(`没有任何附加条件。”你瞥了一眼她站着的地方。她正礼貌地听着一个商业提议，同时微微把头转向你，紧抿的嘴角向上翘了翘。`);
		App.Events.addParagraph(node, r);
		r = [];

		const choices = [];
		choices.push(new App.Events.Result(`上前宣示你的权威`, assertYourself));
		choices.push(new App.Events.Result(`从她身旁走过，来到一处空着的阳台`, past));
		if (V.mercenaries > 0) {
			choices.push(new App.Events.Result(`迅速为她安排一次匿名外出过夜`, anonymous));
		}

		App.Events.addResponses(node, choices);

		function assertYourself() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你走过去，插入她与那个试图说服她投资其太阳能企业的男人之间的谈话。你的存在与权势让他迅速退让，而你张扬却又一言不发地宣示自己对她陪伴与交谈的优先索取权。然而，在这样公开展示几分钟后，事情变得明显：这并不是她想要的。她很可能担心这太过公开`);
			if (V.PC.title === 1) {
				r.push(`submission`);
			} else {
				r.push(`vulnerability`);
			}
			r.push(`以便她能安全地处理。她借口离开并撤退。你回到你的${generalRefreshment()}身边，安慰自己你并不是完全没有陪伴。`);
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function past() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你从她身旁走过，来到阳台上。她礼貌地脱身跟了上来，眼中闪着光，迎上你的目光。你们开始聊些无关紧要的事，但你发现你们确实有不少可以谈论和打趣的话题，因为你的生活中有一些古怪之处，只有另一位拥有奴隶的生态建筑主人才能真正理解。你发现她非常愿意分享${V.PC.refreshment}，于是你拿出了一些自己最好的东西。派对上的人注意到了你们的私下交谈，但她的判断显然是对的。`);
			if (V.PC.title === 0) {
				r.push(`你们是一对权势女性，显然正处于幽会初期，很难说你们中哪一个更让人嫉妒。`);
			} else {
				r.push(`其他显要宾客并没有看不起她，反而似乎对她能接近你怀着敬意地感到羡慕。`);
			}
			r.push(`即使她开始软化自己的肢体语言，靠近你，轻触你，甚至更多，情况依然如此。${capFirstChar(V.assistant.name)}早已清理过你的套房，所以当她最终将臀部抵在你身上且没有移开时，你抓住她的手，带她到那里。她用一只手在套房门口拦住你，然后一件件脱下她的外套，露出一个运动员般晒成古铜色且雕塑般的身体。你用仍然穿着衣服的双臂紧紧抱住她赤裸的身体，她也软化地靠向你，轻声说道："你根本不知道这有多放松。"`);
			if (V.PC.title === 1) {
				r.push(`很明显，她已经很久没有让别人来主导了，`);
			} else {
				r.push(`她显然最多只能算是个偶尔的女同性恋，`);
			}
			r.push(`而且她有时像个小姑娘一样笨拙。几个小时后，她带着满足的神情离开，出门时在众目睽睽之下吻了你。<span class="reputation inc">你的声望大大提升了。</span>`);
			repX(5000, "event");
			addTrinket("一封带有香水的感谢便条，来自你认识的一位女性生态建筑所有者");

			App.Events.addParagraph(frag, r);
			return frag;
		}

		function anonymous() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你立刻招募 ${V.assistant.name} 来帮助你做一些仓促的准备，然后给她发消息，问她是否想和你一起出去度过一个夜晚，作为一对普通的市民。她好奇地看着你，你引导她到一个侧室。她在那儿找到你，你正在换上你的一名雇佣兵的厚重、匿名化盔甲；你也有一个女性的盔甲给她。一旦你们都穿好了，你开始教她如何激活遮脸的头盔，但你发现她已经戴上了并且已经激活了。"这，"她说，"要么是我听过的最好的约会主意，要么是最愚蠢的。让我们他妈的开始吧。" 你们在去俱乐部的路上经过一名雇佣兵，他忍不住给你比了个大拇指，幸运的是，你的另一位弧形建筑所有者没有注意到。你们巡逻了一段时间，用内部通讯开玩笑谈论作为弧形建筑所有者的生活，她显然很少有机会这样做。你也不介意这个机会。你的雇佣兵们经常在非工作时间一起度过，所以没人觉得一个`);
			if (V.PC.title === 1) {
				r.push(`male and female`);
			} else {
				r.push(`couple of ladies`);
			}
			r.push(`穿着雇佣兵盔甲，在奶吧共享一杯奶昔，甚至当她们开始进行越来越粗鲁的公开调情时，盔甲都没脱。后来，你的奴隶们不得不捡起并整理一串丢弃的盔甲部件，从顶层公寓的入口一直延伸到你的套房，那里现在传出激烈性爱的模糊声响。几个小时后，当你们一起洗澡，好让她返回自己的地盘时，她抬头看着你，认真地说：“那挺有意思的。要是哪天事情搞砸了，我不介意真的穿上那身盔甲。”你的雇佣兵们难得地管不住嘴，于是关于弧光都市主人们穿着借来的盔甲去进行一场匿名……的故事，几乎令人难以置信地劲爆，传开了。`);
			if (V.PC.title === 0) {
				r.push(`lesbian`);
			}
			r.push(`约会消息像野火般传开。<span class="reputation inc">你的声誉大大提升。</span>`);
			addTrinket("一位你认识的女性拱顶城城主写来的可爱感谢便条");
			repX(5000, "event");

			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
