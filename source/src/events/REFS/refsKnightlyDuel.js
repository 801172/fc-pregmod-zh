App.Events.refsKnightlyDuel = class refsKnightlyDuel extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.arcologies[0].FSNeoImperialist > random(25, 100) || (V.debugMode > 0 && V.debugModeEventSelection > 0),
			() => V.arcologies[0].FSNeoImperialistLaw1 === 1,
		];
	}

	execute(node) {
		const slave = GenerateNewSlave("XY", {minAge: 22, maxAge: 34, race: "nonslave"});
		slave.origin = "$He是一名骑士。如果你获得了这名奴隶，那一定是出了什么问题。";
		slave.career = "spec ops";
		slave.devotion = random(-80, -60);
		slave.muscles = random(50, 75);
		slave.skill.combat = 70;
		slave.sexualFlaw = "malicious";
		slave.behavioralQuirk = "none";
		slave.trust = random(-30, -20);
		slave.boobs = 150;
		slave.butt = random(0, 1);
		slave.vagina = -1;
		slave.clit = 0;
		slave.labia = 0;
		slave.ovaries = 0;
		slave.preg = 0;
		slave.dick = random(3, 5);
		slave.balls = random(2, 4);
		slave.scrotum = slave.balls;
		slave.prostate = 1;
		slave.clothes = "Imperial Plate";

		App.Events.drawEventArt(node, [slave, slave]); // Draw the same slave twice since there are two knights (and neither is enslavable)

		App.Events.addParagraph(node, [`在${V.arcologies[0].name}的新帝国社会崛起之后，骑士已成为新社会秩序的基石。他们骄傲、高贵、富有骑士精神，在公众眼中是英雄甚至传奇人物，并以他们超凡脱俗的个性在保卫你的生态建筑免受暴力威胁方面发挥重要作用。然而，你的骑士骄傲且个人主义的本性偶尔会引发问题。`]);

		App.Events.addParagraph(node, [`最近，你的两名骑士开始彼此争斗。起因是一些如今两人都记不清的小摩擦，过去几周里他们一直公开互相辱骂，而最近他们各自的手下卫兵也卷入了数场街头斗殴。厌倦了这种帮派般的行为，两名骑士都来找你，请求你允许他们进行一场正式的生死决斗，以彻底解决彼此的分歧。`]);

		App.Events.addResponses(node, [
			new App.Events.Result(`Allow the duel`, allow),
			new App.Events.Result(`电视转播这场决斗，并作为按次付费的现场娱乐节目出售`, televise),
			new App.Events.Result(`惩罚双方并强迫他们和解`, nowKiss),
		]);

		function allow() {
			repX(-1000, "event");
			return `你只是挥了挥手，允许了这场决斗，然后继续你的一天。骑士们彼此交换了一个憎恨的眼神后离开，他们的手已经紧紧握住了腰间全息长剑。几小时后，你收到通知，其中一人杀死了另一人——他们的宿怨就此彻底了结。不过，关于浪漫化的骑士像野蛮人一样互相撕咬的谣言<span class="reputation dec">令</span>一些市民感到恐惧。`;
		}

		function televise() {
			cashX(3000, "event");
			repX(-2500, "event");
			return `当你告知骑士们你允许这场决斗时，他们立刻挺直身子；而当你解释决斗将在你的监督下进行电视转播时，他们几乎没在听。要说有什么的话，他们似乎更为自己的战斗能有观众而兴奋。几天后，你主办了两名勇士之间的赛事，给每人一把长剑和一件印有各自纹章的罩袍，作为他们对抗对方的唯一防护。摄像机运转起来，你宣布决斗开始，两名魁梧男子立刻扑向对方，钢刃相撞发出清脆的铿锵声。人群狂热欢呼，两名骑士扭打搏斗，只要敌人露出丝毫破绽便猛烈劈砍。经过几分钟激烈而血腥的近身搏斗，其中一名骑士在一小片松沙上滑了一下，另一名骑士立刻将长剑刺入他的脖颈，几乎一击之下将他斩首。胜利的骑士将长剑余下的部分向旁一拉，彻底把敌人的头颅从肩上割下，人群疯狂欢呼。当你祝贺胜利者取得成功时，${V.assistant.name}向你发送了一系列统计数据，表明这场简短的电视转播暴行已为你赚得<span class="cash inc">数千信用点，</span>但许多公众看到备受崇拜的骑士在如此毫无意义的残暴展示中互相残杀，感到绝对<span class="reputation dec">惊恐</span>。`;
		}

		function nowKiss() {
			repX(1500, "event");
			return `你向两位不和的骑士大发雷霆，痛斥他们的公众形象以及这场小肚鸡肠的争斗有多么幼稚; after only a few minutes of yelling into their faces, both enormous men shirk like disciplined schoolboys under your gaze, their scarred faces pushing back into their heavy Imperial plate as if for protection. Even as you announce you'll be having both of them flogged for daring to request a duel to the death for such a trivial matter, they simply mutter apologies, red-faced at the humiliation. Some days later, after having beaten both of their hides raw in the marketplace, you see the two Knights, out of armor, sharing beers at a local bar and laughing with one another. It seems they've forgotten their blood feud as soon as they started it, and both they and the arcology are <span class="reputation inc">pleased</span> 为能摆脱这么一桩丑事而松了口气。`;
		}
	}
};
