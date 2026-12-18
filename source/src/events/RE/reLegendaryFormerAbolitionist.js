App.Events.RELegendaryFormerAbolitionist = class RELegendaryFormerAbolitionist extends App.Events.BaseEvent {
	actorPrerequisites() {
		return [[
			(s) => s.fetish !== Fetish.MINDBROKEN,
			hasAnyArms,
			canWalk,
			canTalk,
			(s) => s.devotion > 95,
			(s) => s.trust > 50,
			(s) => s.prestige === 0,
			(s) =>
				[
					"你判处 $him 为奴，作为对试图偷窃奴隶的惩罚。",
					"$He 是被奴役的自由之女。",
					"你在奴隶收容所得到了$him。$He是一名被奴役的自由之女，在政变失败数周后被捕。$His的前主人把$him当作沙袋和飞镖靶，之后玩腻了$him，便在$his全身刺满淫秽字样，然后把$him扔掉了。",
					"$He 是一个反奴隶制极端组织的被奴役成员。",
				].includes(s.origin) ||
				s.career === "an antislavery activist",
			(s) => s.newGamePlus === 0,
			(s) => [Job.MASTERSUITE, Job.CONCUBINE, Job.FUCKTOY].includes(s.assignment)
		]];
	}

	execute(node) {
		const slave = getSlave(this.actors[0]);

		const {
			He, His,
			he, his, him
		} = getPronouns(slave);

		App.Events.drawEventArt(node, slave);

		App.Events.addParagraph(node, [
			`在${V.arcologies[0].name}，犯罪极为罕见，有人甚至说正义更为稀有；但如果说有什么能让${V.arcologies[0].name}的公民团结一致，那就是对企图废奴者的共同愤慨。蓄奴制是保护并富裕他们的社会基石，他们视那些企图非法解放奴隶的人不仅是窃取财产的盗贼，更是试图推翻他们辛勤建设的一切的无政府主义者。残酷的鞭刑或外科致残虽能平息他们的怒火，但没有什么比看到一个前废奴主义者被彻底击垮更能温暖${V.arcologies[0].name}暴民们的集体之心了。`,
			App.UI.DOM.slaveDescriptionDialog(slave),
			`就是这样一个光辉榜样，而${his}对你近乎崇拜的态度近来对你的名声大有裨益，因为${he}成了当地名人和热议话题。这是一个难得的机会。虽然暴民们很快就会为抵御废奴主义者的攻击而沾沾自喜，但用不了多久，他们就会厌倦记住那些危险，把注意力转向别处。如果投入大量资金进行宣传，或许有可能真正让${him}在公众心目中成为你驯服奴隶本领的光辉典范。`
		]);

		const smallCash = 5000;
		const mediumCash = 10000;
		const largeCash = 25000;
		const choices = [];
		choices.push(new App.Events.Result(`只需利用 ${his} 的人气来提升你的声望`, yourRep));
		choices.push(new App.Events.Result(`只需利用${his}的人气，把${his}的嘴租出去`, rentMouth));
		if (V.cash >= smallCash) {
			choices.push(new App.Events.Result(`投入 ${cashFormat(smallCash)} 让 ${him} 在当地出名`, locallyFamous));
		} else {
			choices.push(new App.Events.Result(null, null, `你没有足够的现金让${him}在本地出名`));
		}

		if (V.cash >= mediumCash) {
			choices.push(new App.Events.Result(`大手笔花在${cashFormat(mediumCash)}身上，让${him}在当地出名`, locallyFamousLavish));
		} else {
			choices.push(new App.Events.Result(null, null, `你没有足够的现金来挥霍，让${him}在当地出名`));
		}

		if (V.cash >= largeCash) {
			choices.push(new App.Events.Result(`花费${cashFormat(largeCash)}，尝试让${him}闻名世界`, worldFamous));
		} else {
			choices.push(new App.Events.Result(null, null, `你没有足够的现金让${him}举世闻名`));
		}

		App.Events.addResponses(node, choices);

		function yourRep() {
			repX(1000, "event", slave);
			return `你花了一周时间带着 ${slave.slaveName} 在公众场合游行，让所有人都好好看看 ${his} 对你谄媚的崇拜。各种公开性行为确实在你的市民心中深深地烙下了这一点，并且 <span class="cash inc">提升了你的声望，</span> 几天之后，每当你射在 ${slave.slaveName} 身上或体内时，旁观者都会开始真诚地为你鼓掌。`;
		}

		function rentMouth() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你用镣铐锁住 ${his}，把 ${slave.slaveName} 以跪姿固定在俱乐部中央。`);
			if (hasAnyArms(slave)) {
				r.push(hasBothArms(slave) ? "wrists" : "wrist");
				if (hasAnyLegs(slave)) {
					r.push(`and`);
				}
			}
			if (hasAnyLegs(slave)) {
				r.push(hasBothLegs(slave) ? "ankles" : "ankle");
			}
			r.push(`——纯粹是装饰性的，因为${he}如此忠诚，${he}会在这件事中扮演${his}的角色，只要你稍加暗示，说${he}这样做会让你高兴。在${him}面前，你立了一块牌子：“操那张鼓吹废奴主义的嘴，${cashFormat(5)}。”片刻之后，早晨的人群就会开始到来，你毫不怀疑${slave.slaveName}会非常非常受欢迎。而${he}确实如此。即使每晚额外服用一剂治疗药物并做检查，一周的阴茎折磨和以精液为食<span class="health dec">已经损害了${his}的健康。</span>但即使你付钱让人把${slave.slaveName}工作过的区域彻底清理干净，你仍然赚了<span class="cash inc">一笔可观的利润。</span>`);
			healthDamage(slave, 10);
			seX(slave, "oral", "public", "penetrative", random(410, 440));
			cashX(2000, "event", slave);

			App.Events.addParagraph(frag, r);
			return frag;
		}

		function locallyFamous() {
			const frag = new DocumentFragment();
			let r = [];
			if (random(1, 100) > 50) {
				r.push(`你买下${him}的媒体报道，投资广告宣传，甚至安排${him}发表演讲，谴责废奴运动并赞扬你与之斗争的努力。你的努力取得了成功。${His}当前极高的人气会随时间消退，但你成功为${him}安排了一个永久的位置，作为你驯奴技巧的<span class="reputation inc">典范。</span>`);
				slave.prestige = 1;
				slave.prestigeDesc = "$He曾是一名废奴主义者，后来沦为忠实的奴隶，因而臭名昭著。";
			} else {
				r.push(`You buy media coverage of ${him}, 投入资金开展一场广告宣传，甚至安排 ${him} to give a speech denouncing the abolitionist movement and praising your efforts in fighting against them. Unfortunately, popularity remains an art, not a science; though you do your best, the public mind's fancy eludes your grasp. As ${his} owner, your reputation has <span class="reputation inc">increased,</span> but in a week ${he}'ll be forgotten.`);
			}
			cashX(-smallCash, "event", slave);
			repX(1000, "event", slave);

			App.Events.addParagraph(frag, r);
			return frag;
		}

		function locallyFamousLavish() {
			const frag = new DocumentFragment();
			let r = [];
			if (random(1, 100) > 10) {
				r.push(`你买下${him}的黄金媒体报道，投入巨资展开广告宣传，甚至安排${him}发表演讲，谴责废奴运动并赞扬你与之斗争的努力，演讲在全球播出。你的努力取得了成功。${His}当前极高的人气会随时间消退，但你成功为${him}安排了一个永久的位置，作为你驯奴技巧的<span class="reputation inc">典范。</span>`);
				slave.prestige = 1;
				slave.prestigeDesc = "$He曾是一名废奴主义者，后来沦为忠实的奴隶，因而臭名昭著。";
			} else {
				r.push(`You buy prime media coverage of ${him}, 投资一场奢华的广告宣传活动，甚至安排 ${him} to give a speech denouncing the abolitionist movement and praising your efforts in fighting against them that is broadcast around the world. Unfortunately, popularity remains an art, not a science; though you do your best, the public mind's fancy eludes your grasp. As ${his} owner, your reputation has <span class="reputation inc">increased,</span> but in a week ${he}'ll be forgotten.`);
			}
			cashX(-mediumCash, "event", slave);
			repX(2000, "event", slave);

			App.Events.addParagraph(frag, r);
			return frag;
		}

		function worldFamous() {
			const frag = new DocumentFragment();
			let r = [];
			if (random(1, 100) > 50) {
				r.push(`The world is in love with ${slave.slaveName}. ${His} 面孔登上世界各地的杂志封面，并且 ${his} passionate arguments (由金钱能买到的最优秀的公关专家代笔) 无论在哪里被听到，都会引发争论。 ${He} 被宗教领袖在关于当今道德败坏的尖锐谴责中点名提及。 ${He} 出现在互联网上，被叠加了各种试图搞笑的元素 ${his} image. ${His} loving and overblown descriptions of you spark a new trend in protagonists of badly-written romance novels. When a very popular talk show host attempts to call ${his} 虚张声势，并在直播演播室的观众面前接受口交, <span class="reputation inc">you know for sure that ${his} fame has stuck.</span>`);
				repX(3000, "event", slave);
				slave.prestige = 2;
				slave.prestigeDesc = "$He作为反废奴主义者闻名世界，并曾向全世界详尽讲述奴隶制的一般乐趣，尤其是做你奴隶的乐趣。";
			} else {
				r.push(`世界似乎暂时迷上了${slave.slaveName}，${he}出现在脱口秀和数百万观众观看的政治辩论中，但不久后${his}十五分钟的成名热度便消退殆尽，唯一找上门的邀约来自色情业大亨和地方谈话广播节目。尽管${he}因登上世界舞台而获得了<span class="reputation inc">本地名声</span>，世界其他地方似乎已经对${slave.slaveName}感到厌倦。`);
				slave.prestige = 1;
				slave.prestigeDesc = "$He曾是一名废奴主义者，后来沦为忠实的奴隶，因而臭名昭著。";
				repX(2000, "event", slave);
			}
			cashX(-largeCash, "event", slave);

			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};

