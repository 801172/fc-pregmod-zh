App.Events.recFSTransformationFetishist = class recFSTransformationFetishist extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.FSAnnounced === 1,
		];
	}

	actorPrerequisites() {
		return [];
	}

	get weight() {
		return V.arcologies[0].FSTransformationFetishist > random(1, 100) ? 1 : 0;
	}

	execute(node) {
		let r = [];
		const slave = GenerateNewSlave(null, {maxAge: 42, disableDisability: 1, race: "nonslave"});
		generateSalonModifications(slave);
		slave.origin = "你从一名外科医生那里得到了$him，他在$him身上搞砸了一次植入手术，需要把$him藏起来。";
		slave.boobsImplant += random(10, 20)*200;
		slave.boobs += slave.boobsImplant;
		slave.boobsImplantType = "advanced fillable";
		if (slave.boobsImplant / slave.boobs >= 0.90) {
			slave.boobShape = "spherical";
			slave.nipples = "flat";
		} else {
			slave.boobShape = "normal";
			slave.nipples = "tiny";
		}
		slave.areolae = 2;
		slave.buttImplant += random(2, 4);
		slave.buttImplantType = "fillable";
		slave.butt += slave.buttImplant;
		slave.lipsImplant += random(15, 25);
		slave.lips += slave.lipsImplant;
		slave.face = Math.clamp(slave.face+20, -100, 100);
		slave.faceImplant += 40;
		slave.devotion = random(-100, -75);
		slave.trust = random(-45, -25);
		setHealth(slave, jsRandom(-50, -20), normalRandInt(20, 4), normalRandInt(10, 3), 0, 0);
		slave.pubicHStyle = "waxed";
		slave.underArmHStyle = "waxed";
		slave.behavioralFlaw = either("anorexic", "arrogant", "bitchy", "odd");

		const {
			He,
			his, he, him, woman
		} = getPronouns(slave);
		const contractCost = 1000;
		const cost = slaveCost(slave) - contractCost;
		r.push(`你收到一条标有“紧急”字样的加密信息，来自一位你过去曾雇用过的外科医生。你正准备用友好而职业的语气开始通话，却在视频接通的瞬间看到了他那张憔悴、布满血丝、几乎扭曲的脸，你立刻将原本的问候改成了充满同情和理解的语气。他急促地倾诉着自己的麻烦，声音颤抖，仿佛随时会崩溃。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`看来他在给一名自由的${woman}做植入手术时搞砸了。${He}仍未苏醒，植入物倒是成功装好了，但${he}离死亡不远，而且会持续这种状态一段时间。他需要${him}立刻消失得无影无踪。凭你的人脉，你可以轻易操纵财务状况来奴役${him}，同时把${him}从医生的地盘弄走。这算是帮他一个忙，而且从医疗记录来看，只要你把${him}调养恢复健康，对你也是件好事。${He}可是个不折不扣的植入物女王。`);

		App.Events.addParagraph(node, r);

		node.append(App.Desc.longSlave(slave, {market: "generic"}));

		const choices = [];

		if (V.cash >= contractCost) {
			choices.push(new App.Events.Result(`奴役 ${him}`, enslave, `这将花费${cashFormat(contractCost)}`));
			choices.push(new App.Events.Result(`立即卖掉${him}`, sell, `这将带来${cashFormat(cost)}`));
		} else {
			choices.push(new App.Events.Result(null, null, `你缺乏奴役${him}所需的资金。`));
		}
		App.Events.addResponses(node, choices);

		function enslave() {
			const frag = new DocumentFragment();
			r = [];
			r.push(`${He}被送来时，${him}身上还连着各种医疗设备，裹着支撑用的病号服。尽管如此，显而易见你做了个正确的决定。让${him}落到这般境地的新乳房夸张得像卡通一样，以至于部分医疗导管只能匆忙地从两乳之间绕过去。经过几周的药物治疗和又一段时间的训练后，${he}就能在${he}挨操时把那对假奶上下晃动了。`);
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function sell() {
			cashX(cost, "slaveTransfer");
			return `${his}的状况唯一的缺点就是转卖${him}实在毫无悬念。买家的代理人到来并接管了${him}，把${him}转移到医疗运输床上。他带走了${him}，事情就这样了结了。`;
		}
	}
};
