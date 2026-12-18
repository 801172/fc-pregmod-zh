App.Events.RELegendaryWomb = class RELegendaryWomb extends App.Events.BaseEvent {
	actorPrerequisites() {
		return [[
			(s) => s.fetish !== Fetish.MINDBROKEN,
			hasAnyArms,
			canMove,
			canTalk,
			(s) => s.prestige === 0,
			(s) => s.devotion > 50,
			(s) => s.trust > 50,
			(s) => s.broodmother === 0,
			(s) => s.eggType === "human",
			(s) => s.counter.births > 10,
			(s) => s.preg > s.pregData.normalBirth / 1.33,
			(s) => s.bellyPreg >= 14000,
			(s) => [Job.WHORE, Job.BROTHEL, Job.PUBLIC, Job.CLUB].includes(s.assignment),
		]];
	}

	execute(node) {
		const slave = getSlave(this.actors[0]);
		let r = [];

		const {
			He,
			he, his, him
		} = getPronouns(slave);

		App.Events.drawEventArt(node, slave);

		slave.devotion += 4;


		r.push(
			App.UI.DOM.slaveDescriptionDialog(slave),
			`是一位了不起的母亲。${He} 生下的数量，在药物治疗仍受同意限制的时代会被认为荒谬。一个新兴组织明天将为怀孕奴隶举办一场选美比赛，而且他们知道你养着繁育者，所以已向你发出邀请，让你派一名身孕很重的奴隶参赛接受评判。`
		);

		App.Events.addParagraph(node, r);
		r = [];

		r.push(`这是一个难得的机会。怀孕选美比赛的想法并不新鲜，但它无疑会吸引眼球，因此这场比赛很可能会引来媒体的认真关注。如果${slave.slaveName}获胜，${he}很可能会作为一位特殊的母亲而被长久铭记。`);

		const cashSmall = 5000;
		const cashLarge = 10000;
		const choices = [];
		choices.push(new App.Events.Result(`公平地让${him}参加怀孕选美比赛`, enterFairly));
		if (V.cash > cashSmall) {
			choices.push(new App.Events.Result(`花费${cashFormat(cashSmall)}贿赂评委`, bribeLow));
		} else {
			choices.push(new App.Events.Result(null, null, `你没有足够的现金贿赂评委`));
		}
		if (V.cash > cashLarge) {
			choices.push(new App.Events.Result(`花费 ${cashFormat(cashLarge)} 贿赂评委并破坏竞争对手`, bribeHigh));
		} else {
			choices.push(new App.Events.Result(null, null, `你没有足够的现金去贿赂评委并破坏比赛`));
		}
		App.Events.addResponses(node, choices);

		/** @returns {DocumentFragment} */
		function enterFairly() {
			const frag = new DocumentFragment();
			let r = [];
			if (random(1, 100) > 90) {
				r.push(`${slave.slaveName}被公开展示，由评委会仔细检查，然后被要求演示在如此重度怀孕时如何取悦男人。幕后很可能有些贿赂，但${his}沉重的大肚子和富有创意的姿势赢得了胜利。尽管困难重重，${he}仍被评为全场最佳，并将<span class="prestigious">被铭记</span>为最高血统的繁育者。作为${his}的主人，你的名声<span class="reputation inc">也有所提升。</span>`);
				repX(500, "event", slave);
				slave.prestige = 1;
				slave.prestigeDesc = "$He 因作为繁育者赢得全场最佳而为人铭记。";
				addTrinket(`全场最佳育种者`, {
					name: slave.slaveName,
					id: slave.ID
				});
			} else {
				r.push(`${slave.slaveName} is shown in public, closely inspected by the judging committee, and then asked to demonstrate how to pleasure a man while so heavily pregnant. It's likely there was some bribery behind the scenes, and it is fatal to ${his} chances of winning. Though ${his} pregnant body is the most impressive on display, another slaveowner who was more open-handed with the judges took best in show. The public is impressed with ${slave.slaveName}'s reproductive capability anyway; as you are ${his} owner, your reputation has <span class="reputation inc">increased</span> a little.`);
				repX(500, "event", slave);
			}
			App.Events.addParagraph(frag, r);
			return frag;
		}

		/** @returns {DocumentFragment} */
		function bribeLow() {
			const frag = new DocumentFragment();
			let r = [];
			cashX(-cashSmall, "event", slave);
			repX(500, "event", slave);
			if (random(1, 100) > 50) {
				r.push(`${slave.slaveName}被公开展示，由评委会仔细检查，然后被要求演示在如此重度怀孕时如何取悦男人。几位评委在打量${him}时忍不住朝你眨了眨眼。${slave.slaveName}不出所料被评为全场最佳，并将<span class="prestigious">被铭记</span>为最高血统的繁育者。作为${his}的主人，你的名声<span class="reputation inc">也有所提升。</span>`);
				slave.prestige = 1;
				slave.prestigeDesc = "$He 因作为繁育者赢得全场最佳而为人铭记。";
				addTrinket(`全场最佳育种者`, {
					name: slave.slaveName,
					id: slave.ID
				});
			} else {
				r.push(`${slave.slaveName} is shown in public, closely inspected by the judging committee, and then asked to demonstrate how to pleasure a man while so heavily pregnant. Several of the judges cannot resist giving you a wink as they look ${him} 时忍不住朝你眨了眨眼，但其他人则对他们投以不赞成的目光; it seems some of your competitors also forwarded money to the committee. After furious wrangling, ${slave.slaveName} loses to another mother. The public is impressed with ${slave.slaveName}'s reproductive capability anyway; as you are ${his} owner, your reputation has <span class="reputation inc">increased</span> a little.`);
			}
			App.Events.addParagraph(frag, r);
			return frag;
		}

		/** @returns {DocumentFragment} */
		function bribeHigh() {
			const frag = new DocumentFragment();
			let r = [];
			cashX(-cashLarge, "event", slave);
			if (random(1, 100) > 10) {
				r.push(`${slave.slaveName}被公开展示，接受评审委员会的仔细检查，然后被要求演示在如此身怀六甲时如何取悦男人。在${he}经历${his}轮考验之后，一连串最不幸的意外不知怎么降临到了${his}位同伴母亲身上。一位病倒了，另一位似乎被下了药，还有一位临产分娩，因而被取消了资格。${slave.slaveName}毫无意外地被评为了最佳展品，并将<span class="prestigious">被铭记</span>为最高血统的繁育者。作为${his}的主人，你的声誉<span class="reputation inc">也随之提升。</span>`);
				repX(500, "event", slave);
				slave.prestige = 1;
				slave.prestigeDesc = "$He 因作为繁育者赢得全场最佳而为人铭记。";
				addTrinket(`全场最佳育种者`, {
					name: slave.slaveName,
					id: slave.ID
				});
			} else {
				r.push(`${slave.slaveName}被公开展示，由评审委员会近距离检查，然后被要求演示在如此重的身孕下如何取悦男人。你惊讶地发现评审委员会在最后一刻被更换了。他们选择了另一名繁殖者作为最佳展示。展览结束后，有持续的<span class="reputation dec">谣言</span>称，展览前一晚，乳品组织总部发生了一场绝对的解雇屠杀，因为发现有人——普遍认为是你——一直在腐蚀评委。`);
				repX(-100, "event", slave);
			}
			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
