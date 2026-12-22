App.Events.RESosBombing = class RESosBombing extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.seeCats !== 0,
			() => V.projectN.status > 4
		];
	}

	execute(node) {
		let r = [];
		const impRaid = () => raidOutcome("帝国骑士");
		const romanRaid = () => raidOutcome("Roman");
		const mercenaries = () => raidOutcome("Mercenaries");
		const standard = () => raidOutcome("Standard");
		const bombPlotHappened = either(1, 2, 3, 4) === 1;
		App.UI.StoryCaption.encyclopedia = "塞赫迈特之子";

		r.push(`你正伏案工作时，安保团队突然发来一份标有「紧急」字样的简报。随附的安全通报内容简单粗暴：安保人员认为，他们掌握了一条关于「塞赫麦特之子」可能发动恐怖袭击的「合理线索」，该计划将在未来几天内炸毁生态建筑中的几处关键地点。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`尽管他们并没有十足把握，但他们正在申请几千信用点的额外资金，用于获取彻底调查这个潜在小组并发动突袭所需的资源。尽管公开行动如果未能取得成果，无疑会在公众眼中显得难看，更不用说你会花掉的钱，但忽视潜在爆炸袭击活动的可能性可能会带来绝对灾难性的后果——其代价将是你为铲除塞赫麦特小组所花费用的许多倍。不过，最终是否批准这次突袭由你决定。`);
		App.Events.addParagraph(node, r);
		r = [];

		const choices = [];
		if (V.arcologies[0].FSNeoImperialistLaw1 === 1) {
			choices.push(new App.Events.Result(`批准突袭，但把指挥权交给你的帝国骑士`, impRaid));
		}
		if (V.arcologies[0].FSRomanRevivalistLaw === 1) {
			choices.push(new App.Events.Result(`批准突袭，但将其交给你的武装市民，而不是安保团队`, romanRaid));
		}
		if (V.mercenaries === 5) {
			choices.push(new App.Events.Result(`批准突袭，但将指挥权移交给你的 ${V.mercenariesTitle}`, mercenaries));
		}
		choices.push(new App.Events.Result(`批准使用标准无人机和警卫军官进行突袭`, standard));
		choices.push(new App.Events.Result(`拒绝授权`, refuse));
		App.Events.addResponses(node, choices);

		function refuse() {
			const frag = new DocumentFragment();
			let r = [];
			if (bombPlotHappened) {
				r.push(`你告诉安保团队别再追查幽灵，而要专注于生态建筑中的实际问题。两天后，你正在办公室工作时，一阵遥远的轰鸣声从顶层公寓外传来。你转头望向窗外，看到市场方向升起一柱浓烟，远处还有熊熊烈火的光亮。几秒钟后，又一声沉闷的爆炸从广场方向响起，接着是第三声、第四声。不久后，远处传来枪声。从这里，你除了眼睁睁看着这一连串爆炸<span class="red">重创</span>生态建筑辛苦建立的繁荣——以及它的市民——之外，什么也做不了。看来这一次不只是偶然。你甚至不需要打开电视，就能想象媒体<span class="red">已经在说</span>些什么，关于你未能在这起袭击发生前阻止它。情况不会好看。`);
				V.arcologies[0].prosperity -= 5;
				cashX(-24000, "event");
				repX(-5000, "event");
			} else {
				r.push(`你让安保团队别再捕风捉影，专注于生态建筑里的实际问题。几天后，团队里有人满脸通红、浑身发抖地给你发了一份“更新”公告，通知你那终究是一场虚惊，他们只是被社交媒体上一些吓人的帖子搞得紧张过度，甚至有人在办公室里偷偷摸摸地撸了好久的鸡，差点把裤子都给搞湿了。`);
			}
			App.Events.addParagraph(frag, r);
			return frag;
		}

		/**
		 * @param {string} operationalCommand
		 * @returns {DocumentFragment}
		 */
		function raidOutcome(operationalCommand) {
			const frag = new DocumentFragment();
			const r = ["你批准了突袭"];
			switch (operationalCommand) {
				case "Imperial Knights":
					r.push("但可以带上你的骑士来指挥这项工作。");
					break;
				case "Roman":
					r.push("而是将其执行权移交给一群忠诚的自由公民，他们全都迫不及待地想要保卫共和国。");
					break;
				case "Mercenaries":
					r.push(`但由你训练得更好的${V.mercenariesTitle}来带头。`);
					break;
				case "Standard":
					r.push("没有进一步的评论。");
			}

			r.push("第二天清晨，");
			switch (operationalCommand) {
				case "Imperial Knights":
					if (bombPlotHappened) {
						r.push(`全副武装的骑士们冲进下层区的一座破旧仓库，打断了一群塞赫麦特恐怖分子正在用一堆翻倒的板条箱制造一系列简易炸弹的行动。当炸弹制造者慌乱地去抓武器时，你的骑士们毫不留情地将他们屠杀殆尽，用重火力将整个现场轰成一片废墟，而那些恐怖分子只能用他们笨重的超重型帝国板甲做出几发无力的反击，连血都没溅出多少。尽管这些狂热的骑士们将现场彻底清空，没给你留下任何可以奴役的活口，媒体却在几分钟内赶到现场。而在一片被彻底摧毁的恐怖分子据点前，那些面带微笑、毫发无伤、身着华贵甲袍的骑士接受着采访，对你的生态建筑来说，是一次<span class="green">良好形象</span>。`);
					} else {
						r.push(`全副武装的骑士冲进下层区的一间小公寓，几乎让客厅里的老妇人当场昏厥过去。多名身披厚重帝国装甲的男子撞破墙壁冲进房间，将一名瘦弱的少年按在地上，粗暴地撕扯他的衣襟，直到他们意识到这间屋子恐怕并不是激进的塞赫麦特之子组织的据点。尽管这次突袭最终成了<span class="red">浪费钱财，</span>但你的骑士们嘴上熟练地向那个几乎被他们踩扁的叛逆少年道歉，而你的生态建筑对这些被浪漫化的骑士爱得如此盲目，以至于这次不幸的突袭根本没有造成任何声誉上的损失。`);
					}
					break;
				case "Roman":
					if (bombPlotHappened) {
						r.push(`一队全副武装的禁卫军冲进下层区的一间小公寓，打断了正在空荡荡的客厅里制造一系列简易炸弹的一小群塞赫麦特恐怖分子。炸弹制造者还没来得及抓起枪，纪律严明的公民们就在一阵爆裂的弹雨中把他们击倒，子弹撕裂他们的皮肉，血肉横飞，不分青红皂白地杀死了整群人。尽管狂热的公民们没有留下任何可供你奴役的人，但一群自豪、训练有素的自由公民自愿保卫生态建筑群免受恐怖阴谋侵害——而且毫发无伤——这是<span class="green">良好的形象。</span>`);
					} else {
						r.push(`一队全副武装的禁卫军冲进下层区域一座破败的仓库，令一小群正搬运货箱、处理一批二手货物的运输工人惊恐万分。那些运输工人赤裸的上身因紧张而肌肉紧绷，汗水顺着他们粗壮的脖颈滑落，脚边散落着沾满污垢的货物箱。尽管这些公民几乎已经举起了武器，对着这些外表粗野、满身汗水的仓库工人扣动扳机，但他们在开火前意识到，这并不是一群塞赫麦特激进分子，而是一群普通的劳工，他们因恐惧而颤抖着跪倒在地，口中喃喃说着道歉，甚至有人忍不住吐出了唾沫，以示对这场误会的羞辱。尽管这次突袭最终被证明是 <span class="red">浪费金钱，</span>，但执行突袭的自由公民及其纪律严明的罗马天性防止了任何持久的声誉损害。`);
					}
					break;
				case "Mercenaries":
					if (bombPlotHappened) {
						r.push(`那些冷酷无情的雇佣兵踹开下城区一栋小型办公楼的大门，打断了一群塞赫麦特恐怖分子正在改造后的办公空间里制造一批简易炸弹的行动。${V.mercenariesTitle}用高威力武器将整群人轰成血肉模糊的碎片，以压倒性的火力和毫无顾忌的毁灭彻底粉碎了这场精心策划的阴谋，他们甚至连一枪都没来得及开。尽管这些粗暴的雇佣兵几乎没留下任何可以奴役的活口，但从曾经是恐怖分子野战总部的焦黑废墟中走出的训练有素的佣兵，对你这座生态建筑的安全而言，是一种<span class="green">好形象</span>。`);
					} else {
						r.push(`致命的雇佣兵冲进下层区一家小店的后方，他们满脸疤痕、身披全套战斗装备，突然闯入，几乎让那些下层工人当场吓得心肺俱裂。他们粗暴地将两名可怜的工人按倒在地，撕开他们的衣衫，用靴子踩着他们的脸，但 ${V.mercenariesTitle} 很快就意识到，这里根本不是激进的塞赫麦特之子恐怖组织的据点，于是趁着媒体尚未赶到，便迅速撤离了。虽然这次突袭最终被证明是 <span class="red"> 浪费了大量金钱， </span> 但你的雇佣兵在行动中表现得还算得体，没有造成任何持久的声誉损害。`);
					}
					break;
				case "Standard":
					if (bombPlotHappened) {
						r.push(`一队安保人员冲进下层区一家小店的后屋，打断了正在那里制造一系列简易炸弹的塞赫麦特恐怖分子小组，他们已把店后的所有机器搬走腾出了空间。无人机向这些塞赫麦特之子发射电击镖，但对方武器更精良、训练更有素，不会这么轻易被制伏，你的警官们与炸弹制造者随即陷入长达十分钟的激烈枪战，像灯火吸引飞蛾一般把生态城媒体引到了现场。尽管有几名参与的警官带着枪伤和刀伤一瘸一拐地走出来，他们还是彻底铲除了这个恐怖小组，而勇敢的警官们从被摧毁的塞赫麦特总部中走出来的画面是<span class="green">很不错的形象</span>，即便他们没能给你留下任何一个可以奴役的活着的恐怖分子。`);
					} else {
						r.push(`一群安保人员踹开下层区一栋小型办公楼的门，几乎让里面那些惊恐的工人当场昏厥过去。其中一架无人机误将一名惊慌的工人掉落的文件当作攻击动作，立刻用电击枪将他狠狠电了一通，这下子不仅让其他安保队员气得咬牙切齿，也让整个场面更加混乱。生态建筑的媒体几乎在几秒钟内就赶到了现场，除了 <span class="red">浪费钱</span> 这个问题之外，你如今还面临着一场极其难堪的公关危机：那个被电得浑身抽搐的工人在直播镜头前一边喘着粗气，一边大声抱怨生态建筑的“不公正偏执”，甚至一边呻吟一边指着自己被电击枪击穿的皮肤，嘴里不断发出因灼伤而发出的尖锐哀嚎。这简直是一场彻底的灾难。`);
					}
			}

			if (operationalCommand !== "Standard" && bombPlotHappened) {
				repX(2500, "event");
			} else {
				repX((bombPlotHappened ? 1500 : -500), "event");
			}

			cashX(-5000, "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
