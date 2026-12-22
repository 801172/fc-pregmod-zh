// cSpell:ignore REAWOL

App.Events.REAWOL = class REAWOL extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.mercenaries > 0
		];
	}

	get weight() {
		return either(0, 1); // Originally rolled opposed to "RE 赌博之夜"
	}

	execute(node) {
		const bountyFee = 5000;
		const minAge = (V.pedoMode === 1) ? 21 : 38;
		const genParam = {
			minAge: minAge, maxAge: 43, ageOverridesPedoMode: 1, race: "nonslave", disableDisability: 1
		};
		const slave = GenerateNewSlave(V.seeDicks !== 100 ? "XX" : "XY", genParam);
		slave.origin = "你判处 $him 为奴，作为对其作为雇佣兵时对 $his 职责的疏忽以及盗窃行为的惩罚。";
		slave.career = "a soldier";
		slave.devotion = random(-75, -60);
		slave.trust = random(-15, 0);
		setHealth(slave, jsRandom(60, 80));
		slave.muscles = 50;
		slave.weight = random(-10, 10);
		eyeSurgery(slave, "both", "normal");
		slave.hears = 0;
		slave.anus = 0;
		slave.skill.anal = 0;
		slave.skill.whoring = 0;
		slave.skill.combat = 70;
		slave.behavioralFlaw = "arrogant";
		slave.sexualFlaw = "crude";
		slave.hStyle = "strip";
		slave.hLength = 5;
		slave.custom.tattoo = "$He身上有许多来自不同雇佣兵公司的纹身。";
		slave.clothes = "a military uniform";

		const {
			He,
			he, him, his, woman
		} = getPronouns(slave);
		const {
			HeA
		} = getPronouns(assistant.pronouns().main).appendSuffix("A");
		App.Events.drawEventArt(node, slave);

		App.Events.addParagraph(node, [`人类士兵在许多方面都胜过无人机——他们不仅拥有怀疑与判断的能力，能够深刻理解复杂的人际互动，而且对无处不在的网络战威胁免疫。然而，任何具有意识的战士都存在着一个致命的缺陷：他们拥有自主意识，这种不可控的意志使他们成为战场上最难以预测的变量。`]);
		let r = [];
		r.push(`就在这个晚上，你的工作被来自${V.assistant.name}${(V.seeImages === 1) ? ", accompanied by a recent picture" : ""}的紧急警报打断。`);
		if (V.assistant.personality > 0) {
			r.push(`"${properMaster()}，其中一个 ${V.mercenariesTitle} 擅离职守了。" ${HeA} 停顿了一下才继续说道。"${He} 还带走了不少武器，连同 ${him}。"`);
		} else {
			r.push(`${HeA} 通知你，${V.mercenariesTitle}中的一员失踪了，似乎还带着${him}以及一小批武器。`);
		}

		App.Events.addParagraph(node, r);

		App.Events.addParagraph(node, [`你行动的机会窗口正在关闭。如果你有计划惩罚这种对你权威的疏忽，现在就必须开始行动。`]);

		const choices = [];
		choices.push(new App.Events.Result(`放她们走`, release));
		choices.push(new App.Events.Result(`让你的佣兵处理${him}`, merc));
		if (V.SF.Toggle && V.SF.Active >= 1) {
			choices.push(new App.Events.Result(`让你的${V.SF.Lower}来处理${him}`, SF));
		}
		if (V.cash < 5000) {
			choices.push(new App.Events.Result(null, null, "你缺乏足够的资金来发布悬赏。"));
		} else {
			choices.push(new App.Events.Result(`悬赏${his}的人头`, bounty, `悬赏 ${him} 将花费 ${cashFormat(bountyFee)}。`));
		}
		App.Events.addResponses(node, choices);

		function release() {
			repX(-1000, "event", slave);
			newRumor.weakness();
			return `你告诉你的私人助理你不会采取任何行动。到了第二天早上，消息已经传遍了你所在的穹顶城市：冒犯你似乎是可以接受的，而你的 <span class="reputation dec">声誉也因此受到了严重的损害</span>。`;
		}

		function merc() {
			if (random(1, 100) > 50) {
				return `尽管${he}给你带来了麻烦，但这位雇佣兵肆意逃离其余的${V.mercenariesTitle}所带来的结果却明显是令人失望的。你最后一次听到这件事的消息是，你的雇佣兵们在返回弧形建筑时发出的一阵低沉的咕哝声和点头声，他们的身体还沾着泥浆和血迹，某些人甚至在裤裆处留有暗红的痕迹。这件事已经结束了。`;
			} else {
				return `你的雇佣兵回来告诉你，他们没能找到那个叛徒。可能是${he}成功逃出了他们的追捕范围，或者你那些‘忠诚’的随从之一让${him}逃过了你的审判，但遗憾的是，现在已很难弥补这个问题。不过，除了弧形建筑内的一些轻微抱怨外，很少有人会因为你允许${V.mercenariesTitle}重新夺回他们的一员而责怪你——即使他们未能成功做到这一点。`;
			}
		}

		function SF() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你拿起一片石板，给${App.Mods.SF.SFC()}发送了一条关于叛乱雇佣兵的通知。当你把大部分相关细节写成文字后，唯一剩下的就是决定你的目标的命运。`);
			App.Events.addParagraph(frag, r);

			const choices = [];
			choices.push(new App.Events.Result(`你想让${him}死`, dead));
			choices.push(new App.Events.Result(`你想让${him}活着`, alive));
			App.Events.addResponses(frag, choices);
			return frag;

			function dead() {
				repX(5000, "event", slave);
				V.arcologies[0].prosperity = Math.min(V.arcologies[0].prosperity+2, V.AProsperityCap);
				return `尽管${he}给你带来了麻烦，这名雇佣兵擅自逃离其余${V.mercenariesTitle}的结局却实在虎头蛇尾。你最后一次听到关于${him}的消息，是在某份日常报告的脚注里，还附有几张细小却足够血腥的照片。当被盗武器被送回你的生态建筑中应有的位置时，这件不幸的事便彻底了结了。<span class="prosperity inc">你的声望和${V.arcologies[0].name}的繁荣有所提升，</span>这是由于人们畏惧与你作对，同时也向你的公民表明，你愿意且有能力在内部处理此类事务。`;
			}

			function alive() {
				const frag = new DocumentFragment();
				let r = [];
				slave.clothes = "chains";
				App.Events.refreshEventArt(slave);
				r.push(`${V.SF.Lower}小队没花多久就追踪到了${him}。很快，那个麻烦的叛徒就戴着锁链被带到你面前。`);
				App.Events.addParagraph(frag, r);

				const choices = [];
				choices.push(new App.Events.Result(`奴役 ${him}`, enslave));
				choices.push(new App.Events.Result(`公开鞭打${him}，然后将${him}逐出生态建筑`, () => flog(true)));
				App.Events.addResponses(frag, choices);

				return frag;
			}
		}

		function bounty() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你拿起一片平板，为那个叛变的佣兵起草了一张悬赏通告。当你把大部分相关细节都写入文本后，唯一剩下的就是决定你目标的结局。`);
			App.Events.addParagraph(frag, r);

			const choices = [];
			choices.push(new App.Events.Result(`你想让${him}死`, dead));
			choices.push(new App.Events.Result(`你想让${him}活着`, alive));
			App.Events.addResponses(frag, choices);
			return frag;

			function dead() {
				repX(5000, "event", slave);
				cashX(-bountyFee, "capEx");
				return `尽管${he}给你带来了麻烦，这名雇佣兵擅自逃离其余${V.mercenariesTitle}的结局却实在平淡收场。你最后一次听到关于${him}的消息，是在某份日常报告的脚注里，还附有几张细小却足够血腥的照片。当被盗武器被送回你的生态建筑中应有的位置时，这件不幸的事便彻底了结了。<span class="reputation inc">你的声望有所提升，</span>这是由于你的不悦所激起的、人们对与你作对的恐惧。`;
			}

			function alive() {
				const frag = new DocumentFragment();
				let r = [];
				slave.clothes = "chains";
				App.Events.refreshEventArt(slave);
				r.push(`没过多久，一些被赏金驱使的雇佣兵就追踪到了${him}。很快，那个麻烦的叛徒就被铁链锁着带到了你面前。`);
				cashX(-bountyFee, "event", slave);
				App.Events.addParagraph(frag, r);
				const choices = [];
				choices.push(new App.Events.Result(`奴役 ${him}`, enslave));
				choices.push(new App.Events.Result(`公开鞭打${him}，然后将${him}逐出生态建筑`, () => flog(false)));
				App.Events.addResponses(frag, choices);
				return frag;
			}
		}

		function flog(inHouse) {
			let r = [];
			r.push(`必须杀一儆百。你与你的${V.mercenariesTitle}之间有一份有约束力的契约，而这个${woman}为了${his}自己的私利企图破坏它。那个抗议的婊子被剥光衣服，在步道上遭受鞭打，随后流着血被押送出生态建筑。公众<span class="reputation inc">赞同这种严厉手段。</span>`);
			repX(5000, "event", slave);
			if (inHouse) {
				r.push(`此外，<span class="prosperity inc">生态建筑繁荣度会提升，</span>这是向公民展示你愿意且能够在内部处理此类事务的结果。`);
				V.arcologies[0].prosperity = Math.min(V.arcologies[0].prosperity+2, V.AProsperityCap);
			}
			return r;
		}

		function enslave() {
			let r = [];
			r.push(`尽管${he}给你添了不少麻烦，你还是迅速且平安无事地办完了法律手续和生物识别扫描。当然，这在很大程度上是因为这个准叛乱者被严加束缚着。根据${his}的看守们的说法以及他们身上明显的多处伤痕来看，当${he}最终获释时，${he}很可能会施暴。`);
			r.push(App.UI.newSlaveIntro(slave));
			return r;
		}
	}
};
