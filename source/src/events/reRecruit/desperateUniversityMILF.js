App.Events.recDesperateUniversityMILF = class recDesperateUniversityMILF extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.seeDicks !== 100
		];
	}

	get eventName() {
		return "Desperate University MILF";
	}

	execute(node) {
		const slave = makeSlave();
		const {
			He,
			he, his, him, woman, mother,
		} = getPronouns(slave);
		const title = (V.PC.title !== 0) ? `Sir` : `Ma'am`;
		let r = [];

		r.push(`一通来自旧世界家庭的电话打了进来。通话者出现在你的屏幕上：一位饱经风霜、仪态端庄的 ${woman}，身旁是 ${his} 两个女儿。这位中年 ${mother} 用正式却断断续续的语气对你说话，仿佛在排练一段不熟悉的演讲。`);
		r.push(Spoken(slave, `"我不知道你从你那儿对旧世界关注得有多紧，但没有学历想找份稳定工作正变得越来越难。"`));
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`${mother} 停下来瞥了一眼 ${his} 的女儿们，然后继续。`);
		r.push(Spoken(slave, `“我希望我的女儿们有机会为自己闯出一番生活。我知道，如果我能供她们上大学，那我作为父母就算成功了。”`));
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`${He}开始默默哭泣，但在${his}的女儿们把手搭在${his}肩上表示支持后，仍然继续了下去。`);
		r.push(Spoken(slave, `"你能把我变成奴隶吗，${title.toLowerCase()}？这是我为他们付学费的唯一办法。"`));

		App.Events.addParagraph(node, r);
		const contractCost = 1000;
		const cost = slaveCost(slave) - contractCost;
		const responses = [];
		if (V.cash >= contractCost) {
			responses.push(new App.Events.Result(`Enslave ${him}`, enslave));
		} else {
			responses.push(new App.Events.Result(null, null, `你缺乏奴役${him}所需的资金`));
		}
		responses.push(new App.Events.Result(`Sell ${him} immediately`, sell, `这将带来${cashFormat(cost)}`));

		node.append(App.Desc.longSlave(slave, {market: "generic"}));

		App.Events.addResponses(node, responses);

		function enslave() {
			const el = new DocumentFragment();
			let r = [];
			cashX(forceNeg(contractCost), "slaveTransfer", slave);
			r.push(`${He}配合着，生物识别扫描仪一丝不苟地记录下${his}的每一个细节，将其归为一件人类财产，而非一个人。${He}自愿留下${his}生物识别签名，以证明${his}自愿为奴属实。整个过程以一种明显的虎头蛇尾告终：${he}现在已是你的奴隶之一。${He}看上去几乎很放松，得知${his}女儿们的教育费用已全额付清，${He}心满意足。`);
			App.Events.addNode(el, r);
			el.appendChild(App.UI.newSlaveIntro(slave));
			return el;
		}

		function sell() {
			const el = new DocumentFragment();
			let r = [];
			cashX(cost, "slaveTransfer");
			r.push(`${He}配合着，生物识别扫描仪一丝不苟地记录下${his}的每一个细节，将其归为一件人类财产，而非一个人。${He}自愿留下${his}生物识别签名，以证明${his}自愿为奴属实。一名采购代理人出现，将${him}带走；${he}无奈地接受了，不过${he}确实问了你，是谁买下了${him}。你觉得好笑，告诉${him}，是${his}对教育的崇敬说服你把${him}卖给了一家专门招待没有经验的男人的妓院。`);
			r.push(Spoken(slave, `"我会有点像老师吗？"`));
			r.push(`${He} 思索着这意想不到的变故。`);
			r.push(Spoken(slave, `"嗯，你真体贴。谢谢你。"`));
			App.Events.addNode(el, r);
			return el;
		}

		function makeSlave() {
			const slave = GenerateNewSlave("XX", {
				minAge: 30, maxAge: 43,
				ageOverridesPedoMode: 1, disableDisability: 1
			});
			slave.origin = "$He把$himself卖为奴隶，以支付$his子女的学费。";
			slave.devotion = random(0, 15);
			slave.trust = random(0, 15);
			slave.boobs += 650;
			slave.butt++;
			slave.anus++;
			slave.face = 20;
			slave.fetish = "none";
			slave.fetishKnown = 0;
			setHealth(slave, jsRandom(-70, -60), undefined, undefined, undefined, 0);
			slave.intelligence = random(-50, 0);
			slave.intelligenceImplant = 0;
			slave.career = App.Data.Careers.General.uneducated.random();
			slave.counter.birthsTotal = 2;
			return slave;
		}
	}
};
