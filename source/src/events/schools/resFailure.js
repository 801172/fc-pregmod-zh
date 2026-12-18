App.Events.RESFailure = class RESFailure extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => !!Array.from(App.Data.misc.schools.keys()).some(s => V[s].schoolPresent && V[s].schoolProsperity <= -10)
		];
	}

	actorPrerequisites() {
		return [];
	}

	execute(node) {
		let r = [];

		const failedSchool = Array.from(App.Data.misc.schools.keys()).find(s => V[s].schoolPresent && V[s].schoolProsperity <= -10);
		const SCH = App.Data.misc.schools.get(failedSchool);

		repX(-200, "event");
		V.arcologies[0].prosperity -= 2;
		const slavesToAdd = 5;
		V[failedSchool].schoolPresent = 0;
		V[failedSchool].subsidize = 0;
		V[failedSchool].schoolProsperity = 0;
		V[failedSchool].schoolAnnexed = 1;
		/** @type {FC.SlaveState[]} */
		const slaveArray = [];
		if (failedSchool === "TSS") {
			for (let i = 0; i < slavesToAdd; i++) {
				const {slave} = generateMarketSlave("TSS");
				if (V.TSS.schoolUpgrade === 1) {
					slave.origin = "$He是由奴隶女孩学校一个失败的分校交给你的，此前$he被重新训练成了奴隶$女孩。。";
				} else {
					slave.origin = "$He 是在 $his 刚成年后不久，由奴隶女孩学校一个失败的分校交给你的。";
				}
				slaveArray.push(slave);
			}
		} else if (failedSchool === "TUO") {
			for (let i = 0; i < slavesToAdd; i++) {
				const {slave} = generateMarketSlave("TUO");
				slave.origin = "$He 是在 $his 毕业后不久，由乌托邦孤儿院一个失败的分院交给你的。";
				slaveArray.push(slave);
			}
		} else if (failedSchool === "TCR") {
			for (let i = 0; i < slavesToAdd; i++) {
				const {slave} = generateMarketSlave("TCR");
				if (slave.career === "a breeding bull") {
					slave.geneticQuirks.wellHung = 2;
					slave.origin = "$He 是 The Cattle Ranch 一家失败的地方牧场赠送给你的珍贵 breeding bull。";
				} else {
					slave.geneticQuirks.hyperFertility = 2;
					slave.counter.birthsTotal *= 2;
					slave.hips += 1;
					slave.butt += 1;
					slave.boobs += 200;
					slave.vaginaLube = 2;
					slave.origin = "$He 是当地一个经营失败的养牛场赠予你的一头珍贵奶牛。";
				}
				slave.boobsTat = "bovine patterns";
				slave.buttTat = "bovine patterns";
				slave.vaginaTat = "bovine patterns";
				slave.lipsTat = "bovine patterns";
				slave.anusTat = "bovine patterns";
				slave.shouldersTat = "bovine patterns";
				slave.backTat = "bovine patterns";
				slave.armsTat = "bovine patterns";
				slave.legsTat = "bovine patterns";
				slave.stampTat = "bovine patterns";
				slaveArray.push(slave);
			}
		} else if (failedSchool === "GRI") {
			for (let i = 0; i < slavesToAdd; i++) {
				const {slave} = generateMarketSlave("GRI");
				slave.origin = "$He是在$his作为测试对象的使用结束后，由生长研究所一家失败的附属实验室交给你的。";
				slaveArray.push(slave);
			}
		} else if (failedSchool === "SCP") {
			for (let i = 0; i < slavesToAdd; i++) {
				const {slave} = generateMarketSlave("SCP");
				slave.origin = "$He 是由圣克莱弗预备学校一所失败的分校交给您的，此前 $he 被用作一名整形外科医生的及格毕业考试对象。";
				slaveArray.push(slave);
			}
		} else if (failedSchool === "LDE") {
			for (let i = 0; i < slavesToAdd; i++) {
				const {slave} = generateMarketSlave("LDE");
				slave.origin = "$He是在$his毕业后，由富有创新精神的École des Enculées的一所失败分校交给你的。";
				if (random(1, 100) > 75) {
					slave.geneticQuirks.rearLipedema = 2;
					slave.butt = random(6, 16);
				}
				slaveArray.push(slave);
			}
		} else if (failedSchool === "NUL") {
			for (let i = 0; i < slavesToAdd; i++) {
				const {slave} = generateMarketSlave("NUL");
				slave.origin = "$He是由新自由大学一个失败的分校在$his毕业后送给你的。";
				slaveArray.push(slave);
			}
		} else if (failedSchool === "TGA") {
			for (let i = 0; i < slavesToAdd; i++) {
				const {slave} = generateMarketSlave("TGA");
				slave.origin = "$He是由严格的文理中学—学院一个失败的分校在$his成年后送给你的。";
				slaveArray.push(slave);
			}
		} else if (failedSchool === "HA") {
			for (let i = 0; i < slavesToAdd; i++) {
				const {slave} = generateMarketSlave("HA");
				slave.origin = "$He是由希波吕忒学院一所失败的分校送给你的。";
				slaveArray.push(slave);
			}
		} else if (failedSchool === "TFS") {
			// normal slaves
			for (let i = 0; i < slavesToAdd-1; i++) {
				const {slave} = generateMarketSlave("TFS");
				slave.origin = "$He曾是一名扶她修女，直到你策划让$his被提前奴役。";
				slaveArray.push(slave);
			}
			// Matron
			const SGProp = new GenerateNewSlavePram();
			SGProp.disableDisability = 1;
			SGProp.minAge = 40;
			SGProp.maxAge = 42;
			const slave = GenerateNewSlave("XY", SGProp);
			slave.origin = "$He曾是你生态建筑中“扶她姐妹会”的领袖，直到你策划让$his的社群失败并被奴役。";
			slave.career = "a Futanari Sister";
			slave.intelligence = random(51, 95);
			slave.chem = 300;
			slave.butt = either(8, 9);
			slave.hips = 2;
			slave.face = 100;
			slave.boobs = 100 * random(44, 60);
			slave.dick = random(5, 6);
			if (slave.foreskin > 0) {
				slave.foreskin = slave.dick;
			}
			if (V.TFS.schoolUpgrade === 3 && V.TFS.compromiseWeek+15 <= V.week) {
				slave.balls = slave.scrotum = 10;
			} else {
				slave.balls = slave.scrotum = (V.TFS.schoolUpgrade === 1 ? 0 : random(5, 6));
			}
			slave.skill.penetrative = 100;
			slave.lips = random(25, 55);
			slave.weight = 50;
			slave.vagina = 3;
			slave.anus = 3;
			slave.fetish = "dom";
			slave.preg = -3;
			if (V.TFS.farmUpgrade > 0) {
				slave.ovaries = 1;
				slave.preg = 0;
				slave.contraceptives = 1;
				if (V.TFS.farmUpgrade >= 2) {
					slave.preg = random(1, 41);
					if (V.TFS.farmUpgrade === 3) {
						slave.pregType = random(20, 40);
						slave.pregAdaptation = 500;
					} else {
						slave.pregType = 1;
					}
					slave.pregWeek = slave.preg;
					SetBellySize(slave);
					discoverPregnancy(slave);
				}
			}
			slave.intelligenceImplant = 30;
			slave.teeth = "normal";
			slave.energy = (V.TFS.schoolUpgrade === 2 ? 100 : slave.physicalAge + random(20, 30));
			slave.devotion = random(25, 30);
			slave.trust = random(10, 15);
			setHealth(slave, jsRandom(60, 80), 0, 0, 0);
			slave.muscles = 20;
			slave.waist = -15;
			slave.shoulders = 1;
			slave.skill.vaginal = 100;
			slave.skill.oral = 100;
			slave.skill.anal = 100;
			slave.skill.whoring = 15;
			slave.skill.entertainment = 100;
			slave.skill.combat = 0;
			slave.pubicHStyle = "waxed";
			slave.underArmHStyle = "waxed";
			if (V.TFS.schoolUpgrade === 1) {
				slave.sexualQuirk = "caring";
			}
			slave.sexualFlaw = either("judgemental", "none");
			slave.behavioralFlaw = either("arrogant", "none");
			slave.fetishStrength = 100;
			slave.fetishKnown = 0;
			slave.attrKnown = 0;
			slave.hStyle = "neat";
			slave.hLength = 150;
			slave.custom.tattoo = "$He在$his右侧太阳穴上纹着一个简单的粉色心形纹身。";
			slaveArray.push(slave);
		} else {
			r.push(`错误：未找到学校“${failedSchool}”。`);
		}

		const {
			He, His,
			he, his, him, himself, girl
		} = getPronouns(slaveArray[0]);
		const he2 = (failedSchool !== "NUL" ? "he" : "they");
		const He2 = capFirstChar(he2);
		const {title: Master} = getEnunciation(slaveArray[0]);

		if (failedSchool === "TFS") {
			r.push(`The senior Sister of the community of Futanari Sisters in your arcology appears at your penthouse, as you've been expecting since their second missed rent payment. This is quite the occasion, since they never leave their little nest. ${He}'她愉悦地赤身裸体，你忽然意识到这些姐妹可能根本没有衣服。 ${He} has obviously been crying; 红肿的双眼和抽着鼻子的鼻子破坏了 ${his} gorgeous face. ${He} 一定引起了不小的轰动，当 ${he} made ${his} way here, in tears, gigantic tits and huge cock bouncing around. To your surprise, ${he} flings ${himself} at your feet, ${his} 鸡巴啪的一声拍在地板上，听起来就很疼，而 ${his} 乳房被挤压得向两侧摊开，贴在 ${him}.`);
			App.Events.addParagraph(node, r);
			r = [];
			r.push(`“求求你们，”${he} 哭倒在你的脚边，“求你们把我们收作奴隶吧。我们欠了债，我们全都会被奴役的。你是我们的朋友，你会比任何人都待我们好。”随后 ${he} 低声说：“求求你，`);
			if (V.PC.slaveSurname) {
				if (V.PC.title) {
					r.push(`Mr.`);
				} else {
					r.push(`Ms.`);
				}
				r.push(`${V.PC.slaveSurname},`);
			} else {
				r.push(`${V.PC.slaveName},`);
			}
			r.push(`"别让我求你。" 你对伏在地上的扶她说你接受。${His}的情绪并未好转：${he}手忙脚乱地转过身背对你，丰满的身体顺从地颤动着，撅起${his}臀部，为你分开${his}的阴户和肛门。"谢谢你，"${he}哭着说，"现在请强奸我吧，${Master}。我活该。我的管理不善夺走了姐妹们多年的恬静生活。求你了，强奸我吧。"`);
			App.Events.addParagraph(node, r);
			r = [];
			App.Events.addResponses(node, [
				new App.Events.Result(`Rape ${him}`, TFSRape)
			]);
		} else {
			r.push(`你接到了${SCH.title}高级代表的私人电话，自从他们第二次拖欠租金以来你一直在等这个电话。“我很抱歉，”${he2}有些尴尬地说，“但看来我们向你的生态建筑扩张是个错误。很奇怪——商业环境看起来很好，其他公司也经营得不错。”`);
			r.push(`${He2}叹了口气：“不过，事情似乎从来没有按计划进行过。我们会立即关闭我们的${SCH.branchName}。事实上，它应该会在一小时内关闭。”`);
			if (failedSchool === "TCR") {
				r.push(`不过，我们缺少资金来撤走我们最优秀的一些${SCH.slaveNoun}，而且既然我们还欠你一点……我们想把他们交给你；我们甚至会用最后一点信用点把他们送到你的顶层公寓。"`);
			} else {
				r.push(`"我很遗憾地补充一句，"${he2}紧张地说，"我们一直难以找到足够的流动资金来偿还欠你的钱。`);
				if (failedSchool === "GRI") {
					r.push(`我们要关闭的实验室里有五个结实的${SCH.slaveNoun}。`);
				} else {
					r.push(`我们即将关闭的分校区最近有五个${SCH.slaveNoun}。`);
				}
				r.push(`我们想把他们转让给你，以代替付款。"`);
				r.push(`${He2} 匆匆挂断了电话。`);
			}
			App.Events.addParagraph(node, r);
			r = [];
		}

		r.push(`你弧光城内一个显赫组织的倒台<span class="red">略微影响了你的声誉</span>，并<span class="red">略微影响了你弧光城的繁荣</span>，但你从中获得的收益远超于此。你只需付出它们合理价格中可怜的一小部分，就能得到这些优秀的${SCH.slaveNoun}。`);
		App.Events.addParagraph(node, r);

		App.Events.addResponses(node, [
			new App.Events.Result(`免费奴役${SCH.slaveNoun}`, enslave),
			new App.Events.Result(`立即出售你的战利品`, sell)
		]);

		/** @returns {string} */
		function enslave() {
			for (const slave of slaveArray) {
				newSlave(slave);
				if (failedSchool === "TFS") {
					V.RECheckInIDs.push({ID: slave.ID, type: "futa"});
				}
			}
			return `${capFirstChar(SCH.slaveNoun)} 已获得。`;
		}

		/** @returns {string} */
		function sell() {
			slaveArray.forEach(s => cashX(slaveCost(s), "slaveTransfer"));
			return `Prizes sold.`;
		}

		/** @returns {DocumentFragment} */
		function TFSRape() {
			const frag = new DocumentFragment();
			let r = [];
			const isMatron = (s) => (s.origin === "$He曾是你生态建筑中“扶她姐妹会”的领袖，直到你策划让$his的社群失败并被奴役。") && (s.newGamePlus !== 1);
			// player can choose "Rape her" before or after the other choices...if she's not been enslaved yet, alter her template instead
			const matron = getSlaves().find(isMatron)?.value || slaveArray.find(isMatron);
			matron.devotion += 10;
			seX(matron, "anal", V.PC, "penetrative");
			seX(matron, "vaginal", V.PC, "penetrative");
			r.push(`你`);
			if (V.PC.dick !== 0) {
				r.push(`whip out your dick`);
			} else {
				r.push(`戴上假阳具，就是你用来对付不听话奴隶的那根,`);
			}
			r.push(`and kneel down behind the sobbing futa matron. When ${he} feels it touching ${his} pussylips, ${he} whispers "Thank you, ${Master}," through ${his} tears. ${He}'非常有、非常有性经验，所以这'要让${him}体会到这种感觉，比对一个孔穴更紧的${girl}来说要难得多。但你're an expert. You calibrate your pounding to pull just barely too far out, so that ${he} feels you ramming mercilessly into ${him} 每一次抽送都如此，而且以至于稍有差池便会 ${him} sends`);
			if (V.PC.dick !== 0) {
				r.push(`your cock`);
			} else {
				r.push(`the phallus`);
			}
			r.push(`right up the other hole. Despite ${his} 痛苦与粗暴的抽插，又或许正是因为这些, ${he} 慢慢勉强硬了起来，而当你这样做时，他痛苦地高潮了。 ${He} <span class="hotpink">can't seem to stop thanking you,</span> but is quiet when you tell ${him} to be.`);
			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
