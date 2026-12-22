App.Events.PMercenaryRomeo = class PMercenaryRomeo extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => App.Events.effectiveWeek() >= 44,
			() => V.mercenaries > 0,
			() => V.mercRomeo !== 1,
		];
	}

	// custom casting, in two stages
	castActors() {
		this.actors = [];
		const juliet =
			// first try - find an available sex worker
			getSlaves().filter(s => s.fetish !== Fetish.MINDBROKEN && s.fuckdoll === 0 && ["在俱乐部服役", "服务公众", "whore", "在妓院工作"].includes(s.assignment)).randomValue() ||
			// second try - find a slave who had public exposure and is hopefully not important to the PC personally
			getSlaves().filter(s => (s.counter.publicUse > 0) && (s.newGamePlus === 0) && (s.relationship > -3) && !["成为你的妾室", "serve in the master suite"].includes(s.assignment)).randomValue();
		if (juliet) {
			this.actors.push(juliet.ID);
			return true;
		}
		return false;
	}

	execute(node) {
		V.mercRomeo = 1;
		let r = [];
		V.nextButton = "Continue";
		const juliet = getSlave(this.actors[0]);

		let cost = slaveCost(juliet);
		cost = (random(60, 70) * Math.trunc(cost / 100));
		cost = 100 * Math.trunc(cost / 100);

		const {
			He, His,
			he, his, him, girl
		} = getPronouns(juliet ? juliet : {pronoun: App.Data.Pronouns.Kind.neutral});
		const {girlU} = getNonlocalPronouns(V.seeDicks).appendSuffix("U");

		r.push(`你的一名雇佣兵请求面谈。他是个饱经风霜、头发灰白的壮汉，厚重的陶瓷板甲以及大量弹药和装备让他显得更加魁梧。那把在城市战中备受青睐的致命冲锋枪在他手里看起来像个玩具。但当他应你邀请坐下，并接过一名殷勤的奴隶${girlU}递上的${generalRefreshment()}时，他看起来几乎有些腼腆，仿佛那杯液体中流淌的不是酒，而是某种令人羞耻的羞辱，奴隶的指尖轻轻触碰他布满老茧的掌心，让他不得不低头，喉结滚动，像是被驯服的野兽，连呼吸都变得沉重而迟缓。`);

		App.Events.addParagraph(node, r);
		r = [];

		r.push(`"${properTitle()}，我就直说了。我想买你的一个奴隶。`);

		if (["在俱乐部服役", "服务公众", "whore", "在妓院工作"].includes(juliet.assignment)) {
			r.push(
				`我一直在看到`,
				App.UI.DOM.slaveDescriptionDialog(juliet),
				`很多，而${he}让岁月在我身上显得轻了些。`
			);
		} else {
			r.push(
				`我看到了`,
				App.UI.DOM.slaveDescriptionDialog(juliet),
				`随处可见，我止不住地想着${him}。我觉得${he}会让岁月在我身上显得不那么沉重。`
			);
		}
		r.push(`我尽力凑了一些，我付得起 ${cashFormat(cost)}." It's a decent price, probably a little less than you could get at auction. It's a huge sum for a mercenary; it's probably his entire savings. You ask what he would do with ${him}. "Well," he says, actually blushing, "I'd free ${him}. And marry ${him}, if ${he}'d have me."`);

		App.Events.addParagraph(node, r);
		const choices = [];
		choices.push(new App.Events.Result(`拒绝，并告诉 ${him} 不要见他`, declineAndForbid));
		choices.push(new App.Events.Result(`礼貌拒绝`, declinePolitely));
		choices.push(new App.Events.Result(`接受`, accept));
		choices.push(new App.Events.Result(`把${him}当作礼物送给他`, gift));

		App.Events.addResponses(node, choices);

		App.UI.DOM.appendNewElement("h3", node, `${His} 条记录……`);
		App.UI.DOM.appendNewElement("div", node, `${His} 当前的任务是 ${juliet.assignment}${(V.assignmentRecords[juliet.ID]) ? `, and before that to ${V.assignmentRecords[juliet.ID]}` : ""}.`, "indent");
		node.append(slaveImpactLongTerm(juliet));

		function declineAndForbid() {
			repX(-1000, "event");
			return `${juliet.slaveName}服从你的命令，不去见那位老雇佣兵。尽管他和${juliet.slaveName}都对此只字未提，但他的战友们可没这么守口如瓶。很快，“雇佣兵与奴隶${girl}”的悲惨故事就在自由城的酒吧和妓院里传开了，而你自然扮演着<span class="reputation dec">恶人的角色。</span>`;
		}

		function declinePolitely() {
			let r = [];
			r.push(`“啊，好吧，”他低沉地笑了笑，眼神中闪过一丝饥渴，“我本以为你不会答应，但总得问一问，对吧？如果你能乖乖地让${him}继续待在那儿，好让我亲眼看到${him}，我会非常感激。那场胜利真是漂亮极了，${properTitle()}——快下来，到酒吧来，和我们一起坐坐。我们请你喝一杯。该死的，多亏了你，我们才有钱请得起你。”`);
			if (juliet.relationship === -3 && juliet.fetish !== Fetish.MINDBROKEN && juliet.devotion + juliet.trust > 190) {
				r.push(`${juliet.slaveName} 礼貌地感谢你没有让他把 ${him} 带走。`);
			}
			return r;
		}

		function accept() {
			let r = [];
			r.push(`雇佣兵离开去领取他的购买品。在视频画面中，你看到${juliet.slaveName}几乎无法相信这`);
			if (juliet.relationship === -3 && juliet.fetish !== Fetish.MINDBROKEN && juliet.devotion + juliet.trust > 190) {
				r.push(`事情发生了。当他拿出一枚戒指时，你听不清他说了什么，但${his}的反应已经说明了一切。${He}说：“不。”`);
				if (canWalk(juliet) && hasAnyArms(juliet)) {
					r.push(`${He} 指了指你的顶层公寓里面，然后回到${his}的家。`);
				} else {
					r.push(`${He} 朝最近的摄像头示意，他则扶着 ${him} 回到你的顶层公寓。`);
				}
				r.push(`${he} 获释后唯一想要的，就是回到你身边。“我以为我是在给 ${him} 更好的生活……但 ${he} 已经拥有了 ${he} 想要的一切。很抱歉让你陷入这样的境地。”你能听出他声音里的悲伤。“感谢你抽出时间。很抱歉打扰你了。”既然 ${he} 又回到了奴隶身份，那么退还他为 ${him} 支付的信用点才公平。他空洞地向你道谢，然后继续上路。`);
			} else {
				r.push(`happened.`);
				if (hasAnyArms(juliet) && hasBothLegs(juliet)) {
					r.push(`${He}抱住他，在他肩头抽泣。当他们手牵手朝他的住处走去时，`);
				} else {
					r.push(`当他`);
					if (!isAmputee(juliet)) {
						r.push(`gives`);
					} else {
						r.push(`抱起${his}没有四肢的身体，以便给`);
					}
					r.push(`${him} a hug,`);
				}
				r.push(`${he}朝最近的摄像机微微点头，无声地做出“谢谢你，${getWrittenTitle(juliet)}”的口型。很快，“雇佣兵与奴隶${girl}”的浪漫故事就在自由城的酒吧和妓院里传开了，而你自然扮演着<span class="reputation inc">配角。</span>`);
				repX(1000, "slaveTransfer");
				cashX(cost, "slaveTransfer");
				removeSlave(juliet);
			}
			return r;
		}

		function gift() {
			let r = [];
			r.push(`那个雇佣兵不敢相信自己的耳朵。在你重复了两遍之后，他离开去取你的礼物，笨拙地向你道谢。在视频画面中，你看到${juliet.slaveName}几乎不敢相信眼前的`);
			if (juliet.relationship === -3 && juliet.fetish !== Fetish.MINDBROKEN && juliet.devotion + juliet.trust > 190) {
				r.push(`事情发生了。当他拿出一枚戒指时，你听不清他说了什么，但${his}的反应已经说明了一切。${He}说：“不。”`);
				if (canWalk(juliet) && hasAnyArms(juliet)) {
					r.push(`${He} 指了指你的顶层公寓里面，然后回到${his}的家。`);
				} else {
					r.push(`${He} 朝最近的摄像头示意，他则扶着 ${him} 回到你的顶层公寓。`);
				}
				r.push(`${he} 获释后唯一想要的，就是回到你身边。“我以为我是在给 ${him} 更好的生活……但 ${he} 已经拥有了 ${he} 想要的一切。很抱歉让你陷入这样的境地。”你能听出他声音里的悲伤。“感谢你抽出时间。很抱歉打扰你了。”`);
			} else {
				r.push(`happened.`);
				if (hasAnyArms(juliet) && hasAnyLegs(juliet)) {
					r.push(`${He}抱住他，在他肩头抽泣。当他们手牵手朝他的住处走去时，`);
				} else {
					r.push(`当他`);
					if (!isAmputee(juliet)) {
						r.push(`gives`);
					} else {
						r.push(`抱起${his}没有四肢的身体，以便给`);
					}
					r.push(`${him} a hug,`);
				}
				r.push(`${he} 朝最近的摄像机微微点头，无声地做出口型说出这些话 "Thank you, ${getWrittenTitle(juliet)}." 你微笑着；当他们到达时，他们会发现鲜花和在弧形建筑最好餐厅的付费预订。很快，这个故事在自由城市的酒吧和妓院中被传颂，而你自然在其中扮演着<span class="reputation inc">的主角角色。</span> 几天后，你听说有人正在拍摄一部改编剧，一位年迈的动作明星扮演那名雇佣兵，一位新晋女星扮演 ${juliet.slaveName}, 而一位著名的性格演员扮演你。`);
				if (isShelterSlave(juliet)) {
					r.push(`${juliet.slaveName}被奴隶收容所解救的事在电影中被正面描绘，下次你光顾时，会有人微笑着迎接你。`);
					V.shelterAbuse -= 1;
				}
				repX(15000, "event");
				addTrinket(`一张关于你的一名雇佣兵与……之间爱情而拍摄的电影的海报`, {
					name: juliet.slaveName,
					id: juliet.ID
				});
				removeSlave(juliet);
			}
			return r;
		}
	}
};
