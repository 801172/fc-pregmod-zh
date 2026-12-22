App.Events.PMercsHelpCorp = class PMercsHelpCorp extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.corp.Incorporated > 0,
			() => V.rival.state > 2,
			() => V.mercenaries >= 3,
			() => V.mercenariesHelpCorp === 0,
			() => V.corp.DivExtra > 0,
			() => App.Events.effectiveWeek() > 70,
		];
	}

	execute(node) {
		let r = [];
		V.nextButton = "Decline"; /* hide button until user makes a selection */
		V.mercenariesHelpCorp = -1;

		r.push(`你与${V.mercenariesTitle}指挥官每周例会比平时结束得快得多。随着指使“女儿们”对付你的生态建筑业主被奴役，其他所有眼前威胁都已化解或被粉碎，`);
		if (V.arcologies[0].FSRomanRevivalistLaw > 0) {
			r.push(`你的公民满怀热情地在城市队列中服役，`);
		}
		if (V.arcologies[0].FSNeoImperialistLaw1 > 0) {
			r.push(`你的骑士们警惕地监视街道，防备任何可能的威胁，`);
		}
		if (V.arcologies[0].FSAntebellumRevivalistLaw2 === 1) {
			r.push(`你的市民民兵仍在拱城的每个角落搜捕落单者，`);
		}
		r.push(`而${V.mercenariesTitle}状态极佳，从你们双方的角度来看，都没有足够多的关切事项来填满时间。你们隔着桌子相对而坐，就着${V.PC.refreshment}讨论全球局势。`);

		App.Events.addParagraph(node, r);
		r = [];

		r.push(`“你知道，${properTitle()}，”疤痕男若有所思地说。“威胁榜这些天挺空的。我是说，对那些可怜的混蛋来说可不是。”他`);
		if (V.PC.refreshmentType === 0) {
			r.push(`挥动他的${V.PC.refreshment}`);
		} else if (V.PC.refreshmentType === 1) {
			r.push(`用他的玻璃杯指着`);
		} else if (V.PC.refreshmentType === 2) {
			r.push(`指着一块${V.PC.refreshment}`);
		} else if (V.PC.refreshmentType === 3) {
			r.push(`排好一行后指向`);
		} else if (V.PC.refreshmentType === 4) {
			r.push(`用他的注射器指着`);
		} else if (V.PC.refreshmentType === 5) {
			r.push(`摇晃着那瓶${V.PC.refreshment}`);
		} else if (V.PC.refreshmentType === 6) {
			r.push(`用 ${V.PC.refreshment} 的薄片来指`);
		}
		r.push(`看着屏幕上播放的世界另一端战争的实时新闻。一团巨大、形状明显不祥的云——污浊的蒸汽柱顶上宽大的上升云头——高耸在一座大城市上空。`);

		App.Events.addParagraph(node, r);
		App.Events.addParagraph(node, [`“但在我们周边地区，实在没什么能威胁到我们。地平线上大多数麻烦会来自经济、补给和气候，可那些东西不会开枪还击。我觉得我们可以承受稍微分散一点军事力量。等我们有空闲人手时，为什么不把小队借调给你的公司呢？你们公司的人已经在从冲突区捞肉了。无意冒犯他们，他们挺不错，但还达不到我手下小伙子和姑娘们的水平。别担心，我会让他们远离那种鬼东西。”他又指了指屏幕上的蘑菇云。`]);
		r = [];

		r.push(
			App.UI.DOM.makeElement("span", "这是独一无二的机会", "bold"),
			`且不会再发生。`
		);
		App.Events.addParagraph(node, r);

		App.Events.addResponses(node, [
			new App.Events.Result(`拒绝`, decline),
			new App.Events.Result(`就这么办`, makeItSo)
		]);

		function decline() {
			return `最好把${V.mercenariesTitle}留作预备。你拒绝了，指挥官轻笑一声，眼神中带着一丝玩味。“好吧，${properTitle()}，如果你坚持的话，我想我们可以找些办法在生态建筑里保持忙碌。我是说，我们这里极度缺乏${V.seeDicks !== 0 ? "female" : "intimate"}的陪伴，连空气都显得那么干燥，但我们可以想办法让彼此……更充实一点。”`;
		}

		function makeItSo() {
			V.nextButton = "Continue";
			App.Utils.updateUserButton();
			const {girlU, heU} = getNonlocalPronouns(V.seeDicks).appendSuffix("U");
			V.mercenariesHelpCorp = 1;
			return `这是个好主意，你同意了。指挥官看起来兴奋得几乎要脱裤子，你忍不住提醒他不要太过冒险。他大笑着，笑声中带着一丝沙哑和粗鄙。“世上没有又老又大胆的雇佣兵，${properTitle()}，而我他妈的早就老了。在和你们签约之后，我一定会变得老得连骨头都快腐烂了。不过，现在除非还有别的事，我刚刚买了一个相当不错的${girlU}，准备放进指挥官的套房里，而那件东西，${heU}，让我感觉年轻了不少，甚至有点冲动。”`;
		}
	}
};
