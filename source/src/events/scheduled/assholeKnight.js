App.Events.SEAssholeKnight = class SEAssholeKnight extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => App.Events.effectiveWeek() >= 15,
			() => V.arcologies[0].FSNeoImperialistLaw1 === 1,
			() => V.assholeKnight !== 1
		];
	}

	execute(node) {
		V.assholeKnight = 1;
		V.imperialEventWeek = App.Events.effectiveWeek();

		const assholeKnight = GenerateNewSlave(V.seeDicks > 0 ? "XY" : "XX", {minAge: 22, maxAge: 34, disableDisability: 1});
		assholeKnight.prestige = 1;
		assholeKnight.prestigeDesc = "$He曾是帝国骑士，这是一个极具声望的头衔，既代表贵族身份，也代表非凡的战斗能力。尽管$he的$his纹章已被剥夺，许多人仍能凭他昔日的骑士身份认出$him。";
		assholeKnight.origin = "$He曾是你弧光城中的一名骑士，直到你因$him残酷虐待地位低于$his的公民，而剥夺了$his的头衔并当即将其奴役。";
		assholeKnight.career = "spec ops";
		assholeKnight.devotion = random(-80, -60);
		assholeKnight.muscles = random(50, 75);
		assholeKnight.skill.combat = 100;
		assholeKnight.sexualFlaw = "malicious";
		assholeKnight.behavioralQuirk = "none";
		assholeKnight.trust = random(-30, -20);
		assholeKnight.butt = random(0, 1);
		assholeKnight.natural.height = random(175, 195);
		assholeKnight.height = assholeKnight.natural.height;
		assholeKnight.fetish = "sadist";
		assholeKnight.fetishStrength = 80;
		assholeKnight.preg = 0;
		if (assholeKnight.genes === "XY") {
			assholeKnight.faceShape = "masculine";
			assholeKnight.dick = random(3, 5);
			assholeKnight.balls = random(2, 4);
			assholeKnight.scrotum = assholeKnight.balls;
			assholeKnight.boobs = 150;
		} else {
			assholeKnight.faceShape = "androgynous";
			assholeKnight.vagina = 0;
			assholeKnight.boobs = Math.min(assholeKnight.boobs, 450);
			assholeKnight.natural.boobs = assholeKnight.boobs;
		}
		assholeKnight.accent = random(0, 1);

		const {he, his, him, woman} = getPronouns(assholeKnight);

		App.Events.drawEventArt(node, assholeKnight, "帝国板甲");

		App.Events.addParagraph(node, [`你亲手挑选的那群骑士已经迅速证明自己是生态建筑中不可或缺的支柱。他们身披沉重的帝国板甲，上面镶嵌着闪闪发光的吊坠与各自花哨的纹章，远远凌驾于普通公民之上。仅仅是他们那副威风凛凛的外表，就足以让大多数普通罪犯吓得浑身发抖，连商人们都不得不老老实实地以公道的价格出售商品。新帝国等级制度的教条与他们那日益膨胀的社会地位，早已让他们头脑发热、得意忘形。如今，许多骑士早已被普通市民一眼认出，视为英勇无畏、无所畏惧的公民士兵，仿佛他们天生就该站在高高在上的位置，俯视着那些卑微的凡人。`]);

		App.Events.addParagraph(node, [`尽管你的许多骑士享有高贵声誉，但他们作为受压迫者的捍卫者和诚实保护者的形象并非普遍认可。虽然每一位骑士都是你亲自册封的，但看来你可能对你的一位新仆人的品格做出了误判；特别是其中一位骑士的一系列轻微违法行为，已经在你的收件箱里堆积了相当长一段时间，而现在审阅整份档案，描绘出的是一幅滥用职权和不当行为的画像。他的档案里详细记录了他如何在暗巷中强暴少女，用鞭子抽打平民，甚至在酒馆里强迫女侍应生跪着服侍他，嘴里还不断辱骂她们。这些行为让他在民众中声名狼藉，也让你不得不重新审视他的忠诚与品格。`]);

		App.Events.addParagraph(node, [`这位骑士显然一直在利用 ${his} 的职位来勒索和欺压民众，向商人索取不合理地高价折扣，并经常殴打农民——很多时候只是为了短暂的娱乐，还把他们当作"连奴隶都不如"的人对待。一些沮丧的市民已经向你提交了一份请愿书，要求你谴责并惩罚 ${him} 的 ${his} 项琐碎罪行——附上了一张模糊了女人脸部的照片，以及她赤裸身体上遍布的淤青。请愿书上没有署名，显然因为他们害怕如果被发现，那位骑士会对他们做出什么。无论你决定如何处理这个 ${woman}，无疑都会为未来你如何处理滥用职权的骑士们树立一个先例。`]);

		const choices = [];
		choices.push(new App.Events.Result(`剥夺${his}的头衔并没收${his}的武器`, demTitles));
		choices.push(new App.Events.Result(`让${him}被公开鞭打，然后奴役`, flogMeat));
		choices.push(new App.Events.Result(`视而不见`, blindInjustice));
		App.Events.addResponses(node, choices);

		function demTitles() {
			repX(2500, "event");
			return `你让人没收了那个无礼骑士的板甲，${his} apartment seized and ${his} right to bear a coat of arms redacted。骑士愤怒至极，但你的卫兵夺走了${his}先进的武器，他没有反抗，因为反抗是自杀行为。当${he}发誓要报复你夺走了${his}的"贵族权利"时，你收到了一位如释重负的商人寄来的信<span class="green">thanking you</span>感谢你铲除了那个自命不凡的强盗。`;
		}

		function flogMeat() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你没收了那名无礼骑士的装备和武器，随后在广场上公开鞭打${him}，并宣布${he}因对${V.arcologies[0].name}人民犯下罪行而将被奴役。虽然围观的农民显然<span class="green">松了一口气</span>，因为那个残暴的恶霸终于从街头消失了，但其中一些人——那些未曾亲身感受过嚎叫的${woman}的拳头落在自己脖子上的人——面对这种针对他们大多数人崇拜并浪漫化的阶级的突然暴行，还是<span class="red">有些退缩</span>。`);
			repX(1000, "event");
			r.push(App.UI.newSlaveIntro(assholeKnight));
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function blindInjustice() {
			cashX(500, "event");
			repX(-2000, "event");
			return `你选择完全无视那位残忍骑士的暴行。每隔几周，你的收件箱里又会收到一封<span class="red">恳求</span>消息，内容是关于那位骑士的，直到下层阶级接受了上位者的随意虐待，这些消息便不再出现。几天后，当你与上流社会交际时，那位骑士递给你一个<span class="green">鼓鼓的信封</span>，眨了眨眼，没有再多解释。`;
		}
	}
};
