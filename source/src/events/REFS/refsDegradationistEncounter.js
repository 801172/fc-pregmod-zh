App.Events.refsDegradationistEncounter = class refsDegradationistEncounter extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.arcologies[0].FSDegradationist > random(25, 100) || (V.debugMode > 0 && V.debugModeEventSelection > 0),
		];
	}

	execute(node) {
		const cost = 2000;
		const slave = GenerateNewSlave(null, {maxAge: 22, disableDisability: 1});
		slave.origin = "$He是从一位平等对待$him的主人那里被收归你监护的。";
		slave.devotion = random(0, 50);
		slave.trust = random(25, 70);
		slave.boobs = random(6, 9) * 50;
		slave.natural.boobs = slave.boobs;
		slave.hips = random(-2, -1);
		slave.butt = random(0, 2);
		setHealth(slave, jsRandom(70, 80), 0, undefined, 0, 0);
		slave.clothes = "conservative clothing";
		const {
			he, his, him, girl, wife
		} = getPronouns(slave);

		App.Events.drawEventArt(node, slave);

		App.Events.addParagraph(node, [`由于${V.arcologies[0].name}采纳了堕落主义，奴隶的社会地位产生了显著影响，持续削减奴隶权利成为核心。然而，并非所有公民都热衷于内化堕落主义的信条，无论是出于错位的同情、旧习惯，还是坚持旧世界式的人际关系。`]);

		App.Events.addParagraph(node, [`某次外出时，你遇到一位年长的男性公民牵着他年轻奴隶的手，似乎正在生态建筑的一条著名步道上约会。从${girl}手指上的戒指和${his}衣物端庄的领口来看，很明显，${his}主人对待${him}，仿佛${he}就是他的${wife}。他对奴隶的淫猥对待已经引来了大批震惊的围观者。`]);

		const choices = [];
		choices.push(new App.Events.Result(`警告你的无人机并继续前行`, ignore));
		if (V.cash >= cost) {
			choices.push(new App.Events.Result(`将娇生惯养的奴隶${girl}收归你的监管`, enslave, `将花费${cashFormat(cost)}`));
		} else {
			choices.push(new App.Events.Result(null, null, `你缺乏奴役${him}所需的资金。`));
		}
		choices.push(new App.Events.Result(`公开与这名公民对质`, confront));
		App.Events.addResponses(node, choices);

		function ignore() {
			return `你告诉${V.assistant.name}，你有一个需要你的安保无人机骚扰的奴隶恋人，然后继续你的行程。你并没有指示你的无人机攻击那对令人作呕的组合，因为让无人机护送在弧形建筑中游荡所带来的审视和公众羞辱，对于一个市民来说是更合适的惩罚，也许还会让他三思而后行，不再把他的奴隶当作平等的人对待。`;
		}

		function enslave() {
			slave.clothes = "no clothing";
			App.Events.refreshEventArt(slave);
			cashX(-cost, "slaveTransfer", slave);
			return [
				`当面质问这位市民简直轻而易举; he would not dare defy you directly under threat of arrest by your security drones and is unlikely to garner any sympathy from the public for his disturbing actions. As such, you are able to take civil ownership over the slave ${girl} and claim ${him} for yourself with only token compensation to the citizen. As you stride away from ${his} former owner with the ${girl} in your arms, ${he} clings to you with obvious naïveté for how you will treat ${him}. It's time ${he} learnt how slaves are treated in ${V.arcologies[0].name}.`,
				App.UI.newSlaveIntro(slave)
			];
		}

		function confront() {
			repX(2500, "event");
			return `你走向那名市民时，既没有地动山摇，也没有喧天的号角，但那名市民看起来仿佛死神亲临面前。你没有对他动粗，而是当众斥责他，他身边的同僚开始欢呼表示赞同。你以一番痛骂收尾，并提醒他：尽管他是你生态建筑中的市民，但这并不赋予他特权，可以带着奴隶在生态建筑里招摇过市，仿佛${he}是他的${wife}。为了明确表示下次再犯你不会如此宽容，一对安保无人机威胁性地悬停在你身后。聚集起来的人群<span class="reputation inc">赞同你对这名市民的斥责。</span>`;
		}
	}
};
