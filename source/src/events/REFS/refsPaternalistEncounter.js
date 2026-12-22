App.Events.refsPaternalistEncounter = class refsPaternalistEncounter extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.arcologies[0].FSPaternalist > random(25, 100) || (V.debugMode > 0 && V.debugModeEventSelection > 0),
		];
	}

	execute(node) {
		const cost = 2000;
		const slave = GenerateNewSlave(null, {maxAge: 22, disableDisability: 1});
		slave.origin = "$He是从一名虐待成性的主人手中被收归你监护的。";
		slave.devotion = random(0, 25);
		slave.trust = random(0, 25);
		slave.boobs = random(6, 9) * 50;
		slave.hips = random(-2, -1);
		slave.butt = random(0, 2);
		setHealth(slave, jsRandom(-30, -10), normalRandInt(10, 3), normalRandInt(10, 3));
		slave.clothes = "uncomfortable straps";
		slave.collar = "uncomfortable leather";
		const {
			he, his, him, girl
		} = getPronouns(slave);

		App.Events.drawEventArt(node, slave);

		App.Events.addParagraph(node, [`由于${V.arcologies[0].name}采纳了家长主义，奴隶与主人之间的关系发生了显著变化，双方之间相互尊重的情绪愈发高涨，甚至在生态建筑中形成了以这种关系为基础的社会生活。然而，并非所有公民都愿意接受这种家长主义的教义，有些人出于偏见、旧习惯，或者坚持使用更加残暴的奴隶管理方式，对这种理念嗤之以鼻。`]);

		App.Events.addParagraph(node, [`在一次外出中，你看到一位年长男性市民在某个显眼公寓楼外的街道上狠狠鞭打他年轻的奴隶。从可怜的${girl}擦破皮的膝盖和${his}脖子上残忍的带刺项圈来看，很明显${his}主人一直拖着${him}在生态建筑里四处走动，仿佛${he}是一条狗。且不说这种有辱人格的待遇，在公共场合殴打奴隶本身就是可罚款的违法行为。`]);

		const choices = [];
		choices.push(new App.Events.Result(`警告你的无人机并继续前行`, ignore));
		if (V.cash >= cost) {
			choices.push(new App.Events.Result(`将可怜的奴隶${girl}收归你的监管`, enslave, `将花费${cashFormat(cost)}`));
		} else {
			choices.push(new App.Events.Result(null, null, `你缺乏奴役${him}所需的资金。`));
		}
		choices.push(new App.Events.Result(`公开与这名公民对质`, confront));
		App.Events.addResponses(node, choices);

		function ignore() {
			return `你告知${V.assistant.name}，你有一名毒打奴隶者需要由安保无人机拘留，然后继续前行，确信这名公民很快就会被关押。`;
		}

		function enslave() {
			slave.clothes = "no clothing";
			App.Events.refreshEventArt(slave);
			cashX(-cost, "slaveTransfer", slave);
			return [
				`当面质问这位市民简直轻而易举; 他不会在你的安保无人机威胁下敢于违抗你，也不太可能从公众那里获得任何同情，因为他的退化主义行为。因此，你能够对这个可怜的奴隶 ${girl} 取得民事所有权，并以最少的补偿将 ${him} 接入你的照顾。当你带着 ${girl} 走开，离开 ${his} 前任主人时，${he} 俯身在你脸颊上印下一个纯洁的感谢之吻。`,
				App.UI.newSlaveIntro(slave)
			];
		}

		function confront() {
			repX(2500, "event");
			return `你走向那名公民时，并没有地动山摇或喧闹的号角，但那名公民看起来仿佛死亡本身已降临在他面前。你并没有对他造成身体伤害，而是在他的同侪面前公开斥责他，他们开始欢呼表示赞同。你以一连串言语辱骂结束，并提醒他：尽管此人是你的生态建筑公民，但这并不赋予他逃避法律的豁免权。为明确他的下一次冒犯将是最后一次，一队安保无人机威胁性地悬停在你身后。聚集起来的人群 <span class="reputation inc">赞同你对这名公民的斥责。</span>`;
		}
	}
};
