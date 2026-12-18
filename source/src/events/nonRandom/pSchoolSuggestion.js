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
		App.Events.addParagraph(node, [`你定期款待最显赫的公民；这是理所当然的，有利于生意，偶尔也颇有趣味。今晚你又以时髦的姿态迟到了，但这些聚会通常不拘礼节，你那群客人没等你就开始了，没有人觉得冒犯，也没人介意。他们知道你忙，并因此敬重你，也知道只要你能抽身就会露面。无论如何，酒水都一样好。`]);

		App.Events.addParagraph(node, [`当你真的现身时，你得到了比平时更热烈的欢呼。看来你最优秀的公民们发现，他们一致认为，如果一所声誉良好的奴隶学校在这里开设分校，会对这座生态城市大有裨益。如今他们正深入争论哪所著名学校最好，并演变成一场友好但激烈的关于各校优劣的争论。`]);

		App.Events.addParagraph(node, [`你到达时，一位身穿现代商务套装、年轻瘦削的“女人”似乎正结束自己的论述。“总而言之，我提议我们支持新自由大学，”这位“女人”说道，而你现在意识到“她”其实是一个非常有女性气质的男人。“废除奴隶制可能显得极端，但有助于在更……传统的奴隶主中拓展潜在市场，”这个“男人”说道，而你<i>现在</i>意识到“他”其实是一个只是看起来像非常女性化男人的女人。`]);

		if (V.seeDicks !== 100) {
			App.Events.addParagraph(node, [`“我认为你在奴隶身上需要的是一个好底子。因此，乌托邦孤儿院是最好的选择。他们提供的女孩从小受到悉心照料；她们漂亮、聪明、受过良好教育且未被宠坏。”年轻外科医生继续说道，“没有创伤，童年幸福，听话又信任人。之后你可以随心所欲地把她们塑造成你想要的样子；我对自己的技术有足够的信心，能亲自达到我想要的结果。”`]);

			App.Events.addParagraph(node, [`“我选奴隶学校，”一个身材肥胖、在市场上经营着兴旺的驯奴生意的男人说道。“他们的女孩漂亮、有技巧、天真无邪，没有其他学校搞的那些古怪玩意儿。再说，那些特殊东西会把价格抬上去。TSS 的女孩按你得到的来说很便宜。玩腻了一个，再买一个就是了。”他转向他的朋友兼生意伙伴，一个瘦得多的男人。“不过我相信你不同意我的看法。”`]);

			App.Events.addParagraph(node, [`"当然，我们每天都在为此争论十年了。"那个瘦削的男人笑着说。"不过这并没有影响到我们的公司。不管怎样，我是一个GRI的人。改变女孩的身体比训练她的思想要困难得多。成长研究研究所可能会出售未经训练且有一些缺陷的女孩，但你可以更快地修复这些缺陷，而不是培养一个训练有素的瘦女孩的胸部，使其达到 <i>这里</i>，"他指着自己胸部前方很远的地方做了个手势。`]);

			App.Events.addParagraph(node, [`站在他对面的年长女人嗤了一声。“圣克莱弗既能教，也能做。他们会把人调教得很到位，要是没做得十全十美，那也正好——整形手术不就是干这个的嘛。”她朝众人露出一个凌厉的笑容。“最妙的是，靠着硅胶和他们那套，咳，严格的训练，她们全都一个样。等你习惯了他家的姑娘，就总能指望她们给你更多你喜欢的。”`]);
		}

		if (V.seeDicks !== 0) {
			App.Events.addParagraph(node, [`“这就是我喜欢L'École的地方，”她的邻居插话道。${(V.language !== "French") ? ` "我知道这法语很烂：Le Eycole Dess Encoolees。"` : ``} 他不像其他人那么能说会道，在腰下做了个含糊的动作，仿佛在操什么东西，然后打住了。“总之。如果你喜欢屁股，那是最好的。你可以训练奴隶好几年，也不会让她们像那个地方调教出来的那样渴望被插屁股。她们的姑娘只要一插进去就会高潮。”`]);

			App.Events.addParagraph(node, [`“呃。”他的邻居翻了个白眼。“如果你的品味稍微高雅一点，体操学院会让他们的，哈，<i>女孩</i> 比那更全面发展。倒不是说在那方面她们不令人愉快。但她们也体格健美、训练有素，甚至擅长武术。如果你喜欢随时准备当你的保镖的火辣年轻人，她们就完美了。”`]);

			App.Events.addParagraph(node, [`站在他旁边那位异常能干的年轻女继承人窃笑起来。“如果你要谈高雅，呃，喂，扶她姐妹们。我公寓里现在有四个扶她正在互相做爱。我怎么知道？因为她们总是在互相做爱。她们从不停。”她的眼神变得悠远，停顿了一下。“呃，哈哈，我知道我待会儿要做什么了。”`]);
		}

		App.Events.addParagraph(node, [`"如果你喜欢温柔柔和的，你得去牛仔牧场，"一个健壮的男人大声说道，同时重重地放下他空的杯子。"我卧室里有一对，它们在挤奶后非常温顺。味道也不错。"他的饮酒伙伴反驳道，"它们太麻烦了，简直就像动物一样，它们的行为方式。${(V.seePreg === 0) ? " 此外，希望你喜欢怀孕的阴户，因为你得让她们保持怀孕，否则她们的奶水会干涸。" : ""}"`]);

		App.Events.addParagraph(node, [`"看来这高墙之内缺乏好品味，"先前在角落里沉默的一名年轻人突然说道，"我认为游戏就该在品质与力量上较量，没有什么比希波吕忒学院的女孩更好了。"`]);

		App.Events.addParagraph(node, [`在你进来之前似乎一直充当非正式主持人的年长绅士转向你。“总之，${(V.PC.title === 1) ? "sir" : "madam"}，你进来之前我们已经商量好了。我们想共同承担一半费用，鼓励一所奴隶学校在这里设立分校，前提是你愿意承担另一半并选择哪一所。我想你出${cashFormat(startFee)}就够了。”他环视众人。“在我们开始这场小辩论之前，我们大家都同意，不管你选哪所，我们都会分摊。”`]);

		App.UI.DOM.appendNewElement("div", node, `选择一所学校将花费 ${cashFormat(startFee)}，并增加少量维护费用。${(V.pedoMode === 0 ? ` 此外，在奴隶学校当地分校、乌托邦孤儿院、l 接受教育的奴隶'École des Enculées，或体操学院将处于或接近 ${(V.minimumSlaveAge > 10 ? 'the arcology\'s legal minimum age' : '10 years old')} 毕业时，不过该学校提供的大多数奴隶将是来自校外校区的毕业生。` : ``)}`, "note");

		const choices = [];
		if (V.seeDicks !== 100) {
			choices.push(new App.Events.Result(`The Slave School`, TSS));
			choices.push(new App.Events.Result(`The Utopian Orphanage`, TUO));
			choices.push(new App.Events.Result(`The Growth Research Institute`, GRI));
			choices.push(new App.Events.Result(`St. Claver Preparatory`, SCP));
			if (V.seePreg !== 0) {
				choices.push(new App.Events.Result(`The Cattle Ranch`, TCR));
			}
			choices.push(new App.Events.Result(`The Hippolyta Academy`, HA));
		}
		if (V.seeDicks !== 0) {
			choices.push(new App.Events.Result(`《被操学院》`, LDE));
			choices.push(new App.Events.Result(`The Gymnasium-Academy`, TGA));
			choices.push(new App.Events.Result(`The Futanari Sisters`, TFS));
			choices.push(new App.Events.Result(`Nueva Universidad de Libertad`, NUL));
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
			return `你感谢了各位主要市民，并宣布你的决定：你将立即联系 Nueva Universidad de Libertad，商讨在此开设分校。`;
		}
	}
};
