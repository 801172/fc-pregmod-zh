App.Events.RERebels = class RERebels extends App.Events.BaseEvent {
	actorPrerequisites() {
		/**
		 * @type {Array<FC.Assignment>}
		 */
		const jobs = [Job.ARCADE];
		if (V.dairyRestraintsSetting >= 2) {
			jobs.push(Job.DAIRY);
		}
		const req = [
			(s) => !jobs.includes(s.assignment),
			(s) => s.devotion < -20,
			canWalk,
			hasAnyArms,
			canTalk,
			canSee,
			canHear
		];
		return [req, req];
	}

	execute(node) {
		const r = [];

		const thingOne = getSlave(this.actors[0]);
		const thingTwo = getSlave(this.actors[1]);

		const {
			He,
			he, his, him
		} = getPronouns(thingOne);

		const {
			He2,
			he2, his2, him2,
		} = getPronouns(thingTwo).appendSuffix("2");

		App.Events.drawEventArt(node, [thingOne, thingTwo], "no clothing");


		r.push(
			`你有叛逆者的问题。`,
			App.UI.DOM.slaveDescriptionDialog(thingOne),
			`and`,
			contextualIntro(thingOne, thingTwo, true),
			`两者都完好无损，而且似乎彼此之间汲取力量。他们对此很谨慎，但穹顶建筑始终警觉的系统偶尔会发现他们在其中一人被惩罚后互相点头，或在他们以为没人听到时，悄悄地互相鼓励。这是极其危险的，应立即处理。`
		);

		App.Events.addParagraph(node, r);

		const choices = [];
		choices.push(new App.Events.Result(`公开让她们互相对抗`, publicly));
		choices.push(new App.Events.Result(`私下让她们互相对抗`, privately));
		if (V.seeExtreme === 1 && thingTwo.vagina > 0 && thingOne.vagina > 0) {
			choices.push(new App.Events.Result(`让他们互相竞争，决定谁能活下来`, deathMatch));
		}
		if (V.arcade > 0) {
			choices.push(new App.Events.Result(`判处他们在拱廊一个月`, arcade));
		}

		App.Events.addResponses(node, choices);

		function publicly() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你一个接一个地把那些小叛逆带出公共场所，她们被绑着，头上套着袋子。她们发现自己被锁在低矮的位置，嘴巴公开地暴露出来。然后，你对她们每个人耳语，告诉她们，哪个妓女能为最多路过的行人提供口交，明天就可以休息——而哪个妓女提供的口交最少，就会挨打。没过多久，<span class="devotion inc">她们就忘记了彼此的友谊</span>，开始互相竞争，而她们绝望的努力，<span class="reputation inc">当然也得到了那些免费口交的市民的欣赏。</span> 当她们被绑着时，宣布比赛结束是件孩子气的事，然后宣布没有人会受到惩罚或奖励。她们对你的恨意减少了，但对彼此的恨意却增加了。`);
			for (const thing of [thingOne, thingTwo]) {
				thing.devotion += 4;
				seX(thing, "oral", "public", "penetrative", 6);
				repX(250, "event", thing);
			}

			App.Events.addParagraph(frag, r);
			return frag;
		}

		function privately() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`在旧世界，有句俗语说，以牙还牙是公平的。但在自由之城，以牙还牙往往是一场铁一般的折磨。你每周只要一有空闲，就会让他们互相竞争，进行一些降级或痛苦的比赛。你让他们互相打屁股，打的最轻的奴隶会受到你的惩罚。你让他们比赛谁先吸吮其他奴隶，输的人必须为赢家口交。如此这般，到周末时 <span class="trust dec">他们忘记了友谊</span>，为了逃避惩罚而互相较劲。`);
			for (const thing of [thingOne, thingTwo]) {
				thing.trust -= 5;
				seX(thing, "oral", "slaves", "penetrative", 6);
			}
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function deathMatch() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你将这些被绑住的小叛逆者拖进你豪宅最深处、最偏僻的房间，她们头上还蒙着袋子。当你把袋子取下时，她们看到的是一个绞架，上面挂着一对绞索。你将她们一个个拖上凳子，把绳子绕在她们的脖子上。她们一边尖叫一边恳求你重新考虑，然后开始互相攻击，试图避免自己的命运。但对她们来说，事情不会那么容易。你举起一对勺子，向她们解释游戏的规则。她们必须将勺子插入自己的阴道，谁先松手掉落勺子，谁就死。`);
			App.Events.addParagraph(frag, r);
			r = [];
			if (thingOne.vagina > 3) {
				r.push(`你先从${thingOne.slaveName}开始，刚转向${thingTwo.slaveName}，就听到勺子落地那熟悉的啪嗒声。只需轻轻一踢，那个不幸失手的${thingOne.slaveName}便在空中挣扎。${thingTwo.slaveName}惊恐地看着生命从${his2}的前同伙身上流逝。<span class="trust dec">${He2}承诺再也不与你为敌。</span>`);
				thingTwo.trust -= 20;
				removeSlave(thingOne, {dead: true});
			} else if (thingTwo.vagina > 3) {
				r.push(`You start with ${thingOne.slaveName} before moving to ${thingTwo.slaveName} as ${he} holds ${his} life between ${his} netherlips. Setting the spoon inside ${thingTwo.slaveName}, 你准备踢开他们脚下的凳子; but the telltale clatter of the spoon hitting the floor saves you the trouble. With a simple kick, the unfortunately loose ${thingTwo.slaveName} 只能在空中挣扎。 ${thingOne.slaveName} 惊恐地看着生命从 ${his} former accomplice. <span class="trust dec">${He} 承诺再也不与你作对。</span>`);
				thingOne.trust -= 20;
				removeSlave(thingTwo, {dead: true});
			} else if (random(1, 100) === 69) {
				r.push(`你先从${thingOne.slaveName}开始，再转向${thingTwo.slaveName}，此时${he}正将${his}的生命夹在${his}下体唇瓣之间。两把勺子都插入后，你靠坐着，看着他们因最敏感部位里的冰冷金属而扭动。两人都拼命想活命，尽全力夹紧，但这不可能永远持续，勺子啪嗒落地的声音响彻房间。两名奴隶都僵住了，意识到对方已经夹不住餐具，不知道接下来会发生什么。你以踢掉他们脚下凳子的方式回答了这个问题，让两人都悬吊起来。他们一同开始，也一同结束。`);
				removeSlave(thingOne, {dead: true});
				removeSlave(thingTwo, {dead: true});
			} else if (thingOne.vagina === thingTwo.vagina && random(1, 100) > 50) {
				r.push(`你先从${thingOne.slaveName}开始，然后转向${thingTwo.slaveName}，同时${he}用${his}下阴唇夹住${his}的生命。两根勺子都插入后，你靠坐着看他们在最敏感的部位被冰冷金属刺激得扭动。两人都`);
				if (thingOne.vagina === 1) {
					r.push(`相当紧，所以他们上演一出好戏也不足为奇。`);
				} else {
					r.push(`不是最紧的奴隶，所以他们能坚持这么久令人惊讶。`);
				}
				r.push(`但这不可能永远持续下去，勺子掉到地板上的叮当声充满了房间。`);
				if (random(1, 100) <= 50) {
					r.push(kickBucket(thingTwo, thingOne));
				} else {
					r.push(kickBucket(thingOne, thingTwo));
				}
			} else if (thingTwo.vagina > thingOne.vagina && random(1, 100) > 50) {
				r.push(`你先从${thingOne.slaveName}开始，然后转向${thingTwo.slaveName}，同时${he}用${his}下阴唇夹住${his}的生命。两根勺子都插入后，你靠坐着看他们在最敏感的部位被冰冷金属刺激得扭动。${thingOne.slaveName}在这场游戏中显然是热门，但更松弛的${thingTwo.slaveName}不肯认输，利用${his2}的经验，尽${he2}所能夹紧。但这一切不可能永远持续，勺子啪嗒一声掉在地板上的声音充满了房间。`);
				if (random(1, 100) <= 90) {
					r.push(kickBucket(thingTwo, thingOne));
				} else {
					r.push(kickBucket(thingOne, thingTwo));
					if (thingTwo.vagina >= 3) {
						r.push(`你不能说你预料到这个结果，但发现这个被吹胀的妓女竟然有些才华，这同样令人觉得有趣。`);
					} else {
						r.push(`幸好没人在这上面下注。`);
					}
				}
			} else {
				r.push(`你先从${thingOne.slaveName}开始，然后转向${thingTwo.slaveName}，同时${he}用${his}下阴唇夹住${his}的生命。两根勺子都插入后，你靠坐着看他们在最敏感的部位被冰冷金属刺激得扭动。${thingTwo.slaveName}使了个阴招，踢了${thingOne.slaveName}一脚，使${him}失去平衡，让${him}吊在那里。${thingTwo.slaveName}眼看着${his2}的同伙生命流逝，<span class="trust dec">对${he2}刚刚的所作所为惊恐万分。</span>这场折磨<span class="red">让${him2}举止怪异。</span>`);
				thingTwo.trust = -100;
				thingTwo.behavioralFlaw = "odd";
				removeSlave(thingOne, {dead: true});
			}

			App.Events.addParagraph(frag, r);
			return frag;

			/**
			 * @param {FC.SlaveState} dead
			 * @param {FC.SlaveState} survivor
			 * @returns {DocumentFragment}
			 */
			function kickBucket(dead, survivor) {
				const {him} = getPronouns(dead);
				const {his2, him2} = getPronouns(survivor).appendSuffix("2");
				const frag = new DocumentFragment();
				let r = [];
				r.push(`你踢开${dead.slaveName}脚下的凳子，让${him}吊在那里。${survivor.slaveName}惊恐地看着${his2}的前同伙生命流逝，<span class="trust dec">害怕你会如此冷酷地玩弄他们的性命。</span>这场折磨<span class="red">让${him2}举止怪异。</span>`);
				App.Events.addParagraph(frag, r);
				survivor.trust -= -20;
				survivor.behavioralFlaw = "odd";
				removeSlave(dead, {dead: true});
				return frag;
			}
		}

		function arcade() {
			for (const thing of [thingOne, thingTwo]) {
				assignJob(thing, "被关在拱廊里");
				thing.sentence = 4;
			}
			return `他们意识到自己将受到怎样的惩罚时，会尖叫并恳求，但你毫不动摇。每个人都试图揭发对方，以避免这样的命运，但毫无成效。在他们被妥善关押后，唯一表现出不安的迹象，就是他们拼命挣扎时，屁股略微扭动了一下。`;
		}
	}
};
