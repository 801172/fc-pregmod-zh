App.Events.PSnatchAndGrabResult = class PSnatchAndGrabResult extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.eventResults.snatch === 1
		];
	}

	execute(node) {
		let r = [];

		V.nextButton = "Continue";
		V.eventResults.snatch = 2;

		const snatched = GenerateNewSlave("XX", {maxAge: (V.pedoMode === 1 ? V.minimumSlaveAge : 18), disableDisability: 1});
		if (V.pedoMode === 1) {
			snatched.boobShape = "saggy";
			snatched.nipples = "partially inverted";
			snatched.areolae = 3;
			snatched.lips = 15;
			snatched.voice = 2;
			snatched.weight = 60;
			snatched.muscles = 0;
			snatched.shoulders = -2;
			snatched.hips = 0;
			snatched.waist = 10;
		} else {
			if (snatched.lips < 10) {
				snatched.lips += 5;
			}
			snatched.height = Height.random(snatched, {skew: 1, limitMult: [0, 2]});
			snatched.weight = 0;
			snatched.muscles = 20;
			snatched.waist = -75;
		}

		snatched.faceShape = (V.pedoMode === 1 ? "exotic" : "androgynous");
		snatched.anus = 0;
		if (V.seeDicks !== 100) {
			snatched.vagina = 0;
			snatched.ovaries = 1;
		}
		if (V.seeDicks === 0) {
			snatched.dick = 0;
			snatched.balls = 0;
			snatched.scrotum = 0;
		} else if (V.seeDicks > 75) {
			snatched.dick = (V.pedoMode === 1 ? 2 : 6);
			if (snatched.foreskin > 0) {
				snatched.foreskin = snatched.dick;
			}
			snatched.balls = 1;
			snatched.scrotum = snatched.balls;
		} else {
			snatched.dick = 1;
			snatched.foreskin = 1;
			snatched.balls = 1;
			snatched.scrotum = snatched.balls;
		}

		snatched.boobs += (V.pedoMode === 1 ? 6000 : 200);
		snatched.butt += (V.pedoMode === 1 ? 1 : 2);
		snatched.origin = "$He是你手下佣兵突袭非法实验室后分给你的份额。";
		snatched.career = "a slave";
		snatched.devotion = 100;
		snatched.trust = 100;
		setHealth(snatched, 250, 0, 0, 0, 0);
		snatched.face = 15;
		snatched.skill.vaginal = 0;
		snatched.skill.penetrative = 0;
		snatched.skill.oral = 0;
		snatched.skill.anal = 0;
		snatched.skill.whoring = 0;
		snatched.skill.entertainment = 0;
		snatched.birthWeek = 0;
		snatched.hStyle = "shaved";
		snatched.hLength = 0;
		snatched.custom.desc = "$His的皮肤完美得不自然，毫无瑕疵。$He散发着不自然的健康与韧性。";
		snatched.custom.tattoo = "$He在$his头顶上纹有条形码。";
		snatched.behavioralFlaw = "odd";
		snatched.fetish = "none";
		snatched.energy = 100;
		snatched.fetishKnown = 1;
		snatched.attrKnown = 1;
		if (snatched.physicalAge >= 12) {
			snatched.teeth = "normal";
		}
		snatched.pubicHStyle = "hairless";
		snatched.underArmHStyle = "hairless";

		snatched.slaveCost = -10000;

		const {
			he, himself
		} = getPronouns(snatched);

		r.push(`半夜时分，有人礼貌地敲响了你顶层公寓的门。${V.assistant.name}提醒了你，他观察到`);
		if (V.assistant.personality === 1) {
			r.push(`with some irritation`);
		}
		r.push(`敲门的雇佣兵已经离开，在门外留下了一只大箱子，并已让安保系统确认箱内没有危险物品。`);

		r.push(`箱子提示你输入掌纹密码; your hand works just fine. It contains a naked, hairless, perfectly healthy young body in the fetal position. This person awakens as the case opens, looks you confidently in the eye, and says "Are you my`);
		if (V.PC.title !== 0) {
			r.push(`Master?"`);
		} else {
			r.push(`Mistress?"`);
		}

		r.push(`当你表示自己显然正是如此时，${he}从箱子里爬出来，在大厅里${himself}俯伏在您面前，并恭敬地对着地板说：“我爱你，`);
		if (V.PC.title !== 0) {
			r.push(`Master."`);
		} else {
			r.push(`Mistress."`);
		}

		App.Events.addParagraph(node, r);
		node.append(App.Desc.longSlave(snatched));
		node.append(App.UI.newSlaveIntro(snatched));
	}
};
