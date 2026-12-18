App.Events.RESSDiet = class RESSDiet extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				hasAnyLegs,
				s => s.devotion <= 50,
				s => s.trust >= -50,
				s => (s.behavioralFlaw === "gluttonous" || s.geneMods.livestock === 1),
				s => s.diet === "restricted",
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, his, him
		} = getPronouns(eventSlave);
		const belly = bellyAdjective(eventSlave);

		App.Events.drawEventArt(node, eventSlave);

		let r = [];
		r.push(
			App.UI.DOM.slaveDescriptionDialog(eventSlave),
			`正在节食，而${he}也确实需要节食。但这并不会让${him}的日子好过一些。你的奴隶没有时间在吃饭上浪费。她们走进简陋的厨房，从杯子里喝下配给的那份奴隶食物，然后继续干活。`
		);


		if (eventSlave.preg > eventSlave.pregData.normalBirth/1.33) {
			r.push(`Despite eating for`);
			if (eventSlave.pregType <= 1) {
				r.push(`two,`);
			} else if (eventSlave.pregType >= 10) {
				r.push(`far too many,`);
			} else {
				r.push(num(eventSlave.pregType + 1),);
			}
			r.push(`${his} 的饮食控制仍在全面生效。`);
		}
		r.push(`${capFirstChar(V.assistant.name)}逮住了${eventSlave.slaveName}，其杯子总是装不到一半；${eventSlave.slaveName}鬼鬼祟祟地徘徊，希望其他人中有人会把${his}的目光从${his}的杯子上移开，甚至留下剩菜。`);

		App.Events.addParagraph(node, r);
		App.Events.addResponses(node, [
			new App.Events.Result(`抓住${him}并惩罚${him}`, punish),
			(canDoAnal(eventSlave) || canDoVaginal(eventSlave))
				? new App.Events.Result(`让${him}在你的办公室吃饭，并在${he}做的时候让${him}忙着`, busy, ((eventSlave.anus === 0 && canDoAnal(eventSlave)) || (eventSlave.vagina === 0 && canDoVaginal(eventSlave))) ? `此选项将夺走${his}的童贞` : null)
				: new App.Events.Result(),
			new App.Events.Result(`将 ${him} 注满水作为惩罚`, water),
			new App.Events.Result(`让${him}吃，直到${he}后悔`, regret),
			((cumSlaves().length >= 5) && ((eventSlave.fetish !== "cumslut") || (eventSlave.fetishKnown === 0)))
				? new App.Events.Result(`限制 ${him} 只能使用 Dairy 提供的新鲜精液`, restrict)
				: new App.Events.Result(),
		]);

		function punish() {
			r = [];
			r.push(`要当场抓住${him}在做这事简直易如反掌。你只需通过生态建筑的音频系统把一个正在吃${his}早餐的奴隶叫走，然后从另一扇门进入厨房。当${he}被当场抓住时，${eventSlave.slaveName}正把那个离开奴隶的杯子拿在${his}手里，已经送到${his}嘴边一半。你从${him}手中夺走${his}战利品，发现${he}还没开始吃${his}自己应得的那份，就把它倒在地上。你命令${him}不许用${his}手，把它舔干净，并开始从十倒数。${He}服从了，`);
			if (eventSlave.belly >= 300000) {
				r.push(`结果却发现${his} ${belly}肚子使${him}够不到那滩东西。数到零时，你把${him}按过${his}腰部，脸朝下按进那滩奴隶食物里，并对着${his}偷东西的抽了一记火辣辣的耳光`);
				if (V.seeRace === 1) {
					r.push(eventSlave.race);
				}
				r.push(`臀部。`);
			} else {
				r.push(`但缓慢而犹豫。当你数到零时，你命令${him}去`);
				if (hasAllLimbs(eventSlave)) {
					r.push(`to all fours`);
				} else {
					r.push(`on the ground`);
				}
				r.push(`并狠狠扇了${his}那偷东西的一记耳光`);
				if (V.seeRace === 1) {
					r.push(eventSlave.race);
				}
				r.push(`臀部。`);
			}
			r.push(`${He}在拼命舔食十秒和挨打屁股之间交替，直到${he}完成为止；到那时${he}已经<span class="trust dec">急切地想要服从并避免进一步惩罚。</span>`);
			eventSlave.trust -= 5;
			return r;
		}

		function busy() {
			r = [];
			r.push(`${He}知道，当${he}被告知${him}的餐食今后只会在你的办公室提供时，这意味着什么。你不仅严格监督${him}的进食量，还为${him}在小架子上放了一只碗，好让这个胖婊子舔食${his}的食物`);
			if (hasBothArms(eventSlave)) {
				r.push(`hands-free`);
			}
			r.push(`on`);
			if (eventSlave.belly >= 300000) {
				r.push(`${his} ${belly} belly,`);
			} else if (hasAllLimbs(eventSlave)) {
				r.push(`all fours,`);
			} else {
				r.push(`the ground,`);
			}
			r.push(`让${him}敞开，可供从后方使用。`);
			if (canDoVaginal(eventSlave) && canDoAnal(eventSlave)) {
				r.push(VCheck.Both(eventSlave, 3, 3));
			} else if (canDoVaginal(eventSlave)) {
				r.push(VCheck.Vaginal(eventSlave, 6));
			} else if (canDoAnal(eventSlave)) {
				r.push(VCheck.Anal(eventSlave, 6));
			}
			r.push(`你小心避免将愉悦与不良行为联系起来，每次${he}进食时都残酷地对待${his}，捏挤${his}的乳头，并抽打${his}`);
			if (V.seeRace === 1) {
				r.push(eventSlave.race);
			}
			r.push(`当你骑乘${him}时的屁股。这非常有效，<span class="trust dec">${he}学会了服从</span>，而<span class="orange">也减轻了体重</span>，两者都见效了。`);
			eventSlave.trust -= 5;
			eventSlave.weight -= 10;
			eventSlave.diet = "healthy";
			return r;
		}

		function water() {
			r = [];
			r.push(`你与${him}见面，正好赶上${his}的下一顿饭，并告诉${him}你知道${his}在偷吃。你指了指一张摆满杯子的桌子，告诉${him}，只要${he}说出真相，${he}就可以从这些杯子里喝${he}想喝的那么多。${He}承认了，并惊恐地发现杯子里装的是水，不是食物。你随口补充说，${he}可以选择不“吃”里面的东西……但${he}将得不到真正的食物，直到${he}吃完每一杯。在饥饿与不情愿之间挣扎，${he}接下来一个小时都在艰难地应付这么多水，以至于你不得不检查${him}是否水中毒。${He}最后以`);
			if (eventSlave.belly >= 1500) {
				r.push(`更加圆鼓鼓的`);
			} else {
				r.push(`a bulging`);
			}
			r.push(`胃和一个 <span class="trust dec">真诚避免进一步惩罚的欲望。</span>`);
			eventSlave.trust -= 5;
			return r;
		}

		function regret() {
			r = [];
			r.push(`You meet ${him} in time for ${his} next meal and tell ${him} that you're aware of ${his} stealing. You indicate a table full of cups, and tell ${him} that ${he} 会把每一个杯子里的内容都吃掉; every day, until ${he} regrets being a glutton. ${He} gulps at the sight, but eagerly digs in. As ${his} 胃逐渐鼓胀，杯子迅速变空，你意识到自己可能犯了个错误。 ${He} finishes with`);
			if (eventSlave.belly >= 1500) {
				r.push(`更加圆鼓鼓的`);
			} else {
				r.push(`a hugely bulging`);
			}
			r.push(`肚子上，以及对你的所谓惩罚露出<span class="devotion dec">的微笑。</span>`);
			eventSlave.devotion -= 5;
			eventSlave.inflationType = "food";
			eventSlave.inflationMethod = 1;
			if (eventSlave.bellyPreg > 0 || eventSlave.bellyImplant > 0) {
				eventSlave.inflation = 1;
			} else {
				eventSlave.inflation = 3;
			}
			SetBellySize(eventSlave);
			return r;
		}

		function restrict() {
			r = [];
			r.push(`你与${him}见面，正好赶上${his}的下一顿饭，并告诉${him}你知道${his}在偷吃。你告诉${him}，你理解${his}需要吃东西，而且在本周剩下的时间里，你会仁慈地允许${him}尝试一种新饮食，${he}在这种饮食下可以吃${he}想吃的那么多。${He}欣喜若狂`);
			if (canHear(eventSlave)) {
				r.push(`to hear it,`);
			} else if (canSee(eventSlave)) {
				r.push(`当 ${he} 在附近的屏幕显示上读到它时，`);
			} else {
				r.push(`当${he}明白过来时，`);
			}
			r.push(`不过当 ${he} 得知 ${his} 仅有的食物选择只有精液时，这份快感便化作了极度的厌恶。它只是营养强化到刚好足以防止饥饿的程度。饥饿感最终战胜了厌恶，${he} 这一周大半时间都带着 <span class="devotion inc">心事重重</span> 的神情在 ${his}脸上四处走动，并且`);
			if (eventSlave.belly >= 1500) {
				r.push(`an even more`);
			} else {
				r.push(`a slightly`);
			}
			r.push(`鼓胀的肚子。到最后，${he}光是……就<span class="fetish gain">流口水</span>`);
			if (canSmell(eventSlave)) {
				r.push(`scent`);
			} else {
				r.push(`thought`);
			}
			r.push(`of ejaculate.`);
			eventSlave.devotion += 4;
			eventSlave.fetish = "cumslut";
			eventSlave.fetishKnown = 1;
			eventSlave.fetishStrength = 65;
			eventSlave.inflation = 1;
			eventSlave.inflationType = "cum";
			eventSlave.inflationMethod = 1;
			SetBellySize(eventSlave);
			return r;
		}
	}
};
