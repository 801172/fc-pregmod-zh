// cSpell:ignore Eugh, Encoolees, Eycole

App.Events.PSchoolSuggestion = class PSchoolSuggestion extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.arcologies[0].prosperity > 80,
			() => V.schoolSuggestion === 0,
			() => App.Utils.schoolCounter() === 0,
		];
	}

	execute(node) {
		const startFee = 10000;

		V.schoolSuggestion = 1;
		App.Events.addParagraph(node, [`你定期款待那些最显赫的公民；这是理所当然的，有利于生意，偶尔也颇有趣味。今晚你又一次以时髦的姿态迟到了，但这些聚会通常不拘礼节，你的那群客人已经没等你便开始享乐了，没有人觉得被冒犯，也没有人介意。他们知道你总是很忙，也因此对你心怀敬意，他们也清楚，只要你有机会，就一定会现身。无论你是否到场，酒水的质量都一如既往地好，甚至更令人沉醉。`]);

		App.Events.addParagraph(node, [`当你真的现身时，民众的欢呼声几乎震耳欲聋，比以往任何时候都要狂热。你最优秀的公民们似乎达成了一致——他们认为，如果在这座生态城市中开设一所声誉卓著的奴隶学校分校，将对整个弧形生态建筑带来巨大的好处。如今，他们正激烈地争论哪一所著名的奴隶学校最适合在此设立分校，讨论逐渐升温，甚至演变成了一场充满激情与火药味的较量，每个人都想证明自己支持的学校才是最优秀的。`]);

		App.Events.addParagraph(node, [`你到达时，一位身穿现代商务套装、年轻瘦削的“女人”似乎正结束自己的论述。她双腿交叠，指尖轻抚着大腿内侧，眼神慵懒而充满挑逗。“总而言之，我提议我们支持新自由大学，”这位“女人”说道，声音低沉而富有磁性，而你现在意识到“她”其实是一个非常有女性气质的男人，身上散发出令人难以抗拒的香气。“废除奴隶制可能显得极端，但有助于在更……传统的奴隶主中拓展潜在市场，”这个“男人”说道，嘴角勾起一抹嘲讽的笑意，手指轻轻摩挲着桌沿，而你<i>现在</i>意识到“他”其实是一个只是看起来像非常女性化男人的女人，皮肤白皙，腰肢纤细，双腿修长，仿佛每一步都带着诱人的暗示。`]);

		if (V.seeDicks !== 100) {
			App.Events.addParagraph(node, [`“我认为你所需要的奴隶，必须有一个完美的基础。因此，乌托邦孤儿院是最佳选择。他们提供的女孩从小便受到精心的照料，她们不仅貌美、聪慧、受过良好教育，而且从未被宠坏，身体纯净，毫无瑕疵。”年轻外科医生继续说道，“她们没有心理创伤，童年幸福，乖顺且容易操控。你可以随心所欲地将她们打造成你想要的模样——我对自己精湛的技艺充满信心，足以亲自完成我想要的一切。”`]);

			App.Events.addParagraph(node, [`“我选奴隶学校，”一个身材肥胖、在市场上经营着兴旺的驯奴生意的男人说道，他那肥硕的肚子随着说话一颤一颤。“他们的女孩漂亮、有技巧、天真无邪，没有其他学校搞的那些古怪玩意儿。她们的阴道、肛门、嘴唇，全是未经玷污的，没有被那些变态的玩意儿糟蹋过。再说，那些特殊东西会把价格抬上去。TSS 的女孩按你得到的来说很便宜。你可以在她们身上做任何事——鞭打、舔舐、插入，甚至撕裂她们的肉体，而她们只会低声啜泣，温顺地承受一切。玩腻了一个，再买一个就是了。”他转向他的朋友兼生意伙伴，一个瘦得多的男人，脸上露出讥讽的笑容。“不过我相信你不同意我的看法。”`]);

			App.Events.addParagraph(node, [`"当然，我们每天都在为此争论十年了。"那个瘦削的男人笑着说，声音里带着一丝阴冷的愉悦。"不过这并没有影响到我们的公司，反而让我们赚得更多。不管怎样，我是一个GRI的人。改变女孩的身体比训练她的思想要困难得多，但这正是我们的优势。成长研究研究所可能会出售那些未经训练、身体有缺陷的女孩，但你可以在短时间内让她们变得完美——比如用药物、手术和各种手段让一个瘦弱的、没受过训练的女孩的胸部迅速膨胀到 <i>这里</i>，"他一边说，一边夸张地张开双臂，指向自己胸膛正前方极远处的位置，仿佛那里有一具丰满得令人窒息的躯体在等待着被征服。`]);

			App.Events.addParagraph(node, [`站在他对面的年长女人冷笑着，鼻尖几乎贴到他的脸上。“圣克莱弗既会教，也做得出。他们把那些女孩调教得服服帖帖，要是雕琢得还不够完美，那正好——整形手术不就是为了把人改造成你想要的样子吗？”她嘴角勾起一抹讥讽的笑，眼神像刀子一样扫过在场的每一个人。“最妙的是，靠着硅胶和那套严苛得近乎残酷的训练，她们全都一个模子刻出来的。等你习惯了她们的滋味，就会明白，这些女孩永远能给你想要的——那种被彻底驯服、彻底改造后的完美快感。”`]);
		}

		if (V.seeDicks !== 0) {
			App.Events.addParagraph(node, [`“这就是我喜欢L'École的地方，”她的邻居插话道。${(V.language !== "French") ? ` "我知道这法语很烂：莱·艾科尔·德斯·恩库勒斯。"` : ``} 他不像其他人那么能说会道，在腰下做了个含糊的动作，仿佛在操什么东西，然后打住了。“总之。如果你喜欢屁股，那是最好的。你可以训练奴隶好几年，也不会让她们像那个地方调教出来的那样渴望被插屁股。她们的姑娘只要一插进去就会高潮。”`]);

			App.Events.addParagraph(node, [`“呃。”他的邻居翻了个白眼。“如果你的品味稍微高雅一点，体操学院会让他们的，哈，<i>女孩</i> 比那更全面发展。倒不是说在那方面她们不令人愉快。但她们也体格健美、训练有素，甚至擅长武术。如果你喜欢随时准备当你的保镖的火辣年轻人，她们就完美了。”`]);

			App.Events.addParagraph(node, [`站在他旁边那位异常能干的年轻女继承人窃笑起来。“如果你要谈高雅，呃，喂，扶她姐妹们。我公寓里现在有四个扶她正在互相做爱。我怎么知道？因为她们总是在互相做爱。她们从不停。”她的眼神变得悠远，停顿了一下。“呃，哈哈，我知道我待会儿要做什么了。”`]);
		}

		App.Events.addParagraph(node, [`"如果你喜欢温柔柔和的，你得去牛仔牧场，"一个健壮的男人大声说道，同时重重地放下他空的杯子。"我卧室里有一对，它们在挤奶后非常温顺。味道也不错。"他的饮酒伙伴反驳道，"它们太麻烦了，简直就像动物一样，它们的行为方式。${(V.seePreg === 0) ? " 此外，希望你喜欢怀孕的阴户，因为你得让她们保持怀孕，否则她们的奶水会干涸。" : ""}"`]);

		App.Events.addParagraph(node, [`"看来这高墙之内缺乏好品味，"先前在角落里沉默的一名年轻人突然说道，"我认为游戏就该在品质与力量上较量，没有什么比希波吕忒学院的女孩更好了。"`]);

		App.Events.addParagraph(node, [`在你进来之前似乎一直充当非正式主持人的年长绅士转向你，他的目光像蛇一样缠绕着你。“总之，${(V.PC.title === 1) ? "sir" : "madam"}，你进来之前我们已经商量好了。”他的手指轻轻划过你的脸颊，像是在抚摸一件商品，“我们想共同承担一半费用，鼓励一所奴隶学校在这里设立分校，前提是你愿意承担另一半并选择哪一所。”他舔了舔嘴唇，声音低沉而充满欲望，“我想你出${cashFormat(startFee)}就够了。”他环视众人，眼神中透出阴暗的兴奋，“在我们开始这场小辩论之前，我们大家都同意，不管你选哪所，我们都会分摊。”他的手指在桌面上敲击着，仿佛在计算着你的身体价值。`]);

		App.UI.DOM.appendNewElement("div", node, `选择一所学校将花费 ${cashFormat(startFee)}，并增加少量维护费用。${(V.pedoMode === 0 ? ` 此外，在奴隶学校当地分校、乌托邦孤儿院、l 接受教育的奴隶'École des Enculées，或体操学院将处于或接近 ${(V.minimumSlaveAge > 10 ? 'the arcology\'的法定最低年龄' : '10岁')} 毕业时，不过该学校提供的大多数奴隶将是来自校外校区的毕业生。` : ``)}`, "note");

		const choices = [];
		if (V.seeDicks !== 100) {
			choices.push(new App.Events.Result(`奴隶学校`, TSS));
			choices.push(new App.Events.Result(`乌托邦孤儿院`, TUO));
			choices.push(new App.Events.Result(`成长研究所`, GRI));
			choices.push(new App.Events.Result(`圣克莱弗预备学校`, SCP));
			if (V.seePreg !== 0) {
				choices.push(new App.Events.Result(`养牛场`, TCR));
			}
			choices.push(new App.Events.Result(`希波吕忒学院`, HA));
		}
		if (V.seeDicks !== 0) {
			choices.push(new App.Events.Result(`《被操学院》`, LDE));
			choices.push(new App.Events.Result(`体操学院`, TGA));
			choices.push(new App.Events.Result(`扶她姐妹会`, TFS));
			choices.push(new App.Events.Result(`新自由大学`, NUL));
		}
		App.Events.addResponses(node, choices);

		function TSS() {
			V.TSS.schoolPresent = 1;
			cashX(-startFee, "policies");
			return `你感谢主要市民，并宣布你的决定：你将立即联系奴隶学校，商讨在此开设分校。`;
		}

		function TUO() {
			V.TUO.schoolPresent = 1;
			cashX(-startFee, "policies");
			return `你感谢主要市民，并宣布你的决定：你将立即联系乌托邦孤儿院，商讨在此开设分校。`;
		}

		function GRI() {
			V.GRI.schoolPresent = 1;
			cashX(-startFee, "policies");
			return `你感谢了你的主要市民，并宣布你的决定：你将立即联系成长研究所，在此开设分校。`;
		}

		function SCP() {
			V.SCP.schoolPresent = 1;
			cashX(-startFee, "policies");
			return `你感谢主要市民，并宣布你的决定：你将立即联系圣克莱弗预科学校，商讨在此开设分校。`;
		}

		function TCR() {
			V.TCR.schoolPresent = 1;
			cashX(-startFee, "policies");
			return `你感谢你的主要公民，并宣布你的决定：你将立即联系牧牛场，商讨开设本地牧场的事宜。`;
		}

		function HA() {
			V.HA.schoolPresent = 1;
			cashX(-startFee, "policies");
			return `你感谢你的主要公民，并宣布你的决定：你将立即联系希波吕忒学院，商讨开设本地分院的事宜。`;
		}

		function LDE() {
			V.LDE.schoolPresent = 1;
			cashX(-startFee, "policies");
			return `你感谢了你的主要公民，并宣布你的决定：你将立即联系L'École des Enculées，商讨在此开设分校。`;
		}

		function TGA() {
			V.TGA.schoolPresent = 1;
			cashX(-startFee, "policies");
			return `你感谢主要市民，并宣布你的决定：你将立即联系体育学院，商讨在此开设分校。`;
		}

		function TFS() {
			V.TFS.schoolPresent = 1;
			cashX(-startFee, "policies");
			return `你感谢了你的主要市民，并宣布你的决定：你将立即联系扶她姐妹会，把一群扶她组成的后宫迁到这里。`;
		}

		function NUL() {
			V.NUL.schoolPresent = 1;
			cashX(-startFee, "policies");
			return `你感谢了各位主要市民，并宣布你的决定：你将立即联系新自由大学，商讨在此开设分校。`;
		}
	}
};
