App.Events.RELegendaryCow = class RELegendaryCow extends App.Events.BaseEvent {
	actorPrerequisites() {
		return [[
			(s) => s.fetish !== Fetish.MINDBROKEN,
			hasAnyArms,
			hasAnyLegs,
			canTalk,
			(s) => s.devotion > 50,
			(s) => s.prestige === 0,
			(s) => s.lactation > 0,
			(s) => App.Medicine.fleshSize(s, 'boobs') > 6000, // should probably have a milkAmount() check?
			(s) => [Job.DAIRY, Job.MILKED].includes(s.assignment)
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
			`是${slave.milkFlavor === "none" ? 的惊人生产者`` : `${slave.milkFlavor}-flavored `}milk. ${He}的产奶量已经达到了在药物治疗受同意限制的年代难以想象的程度。一个新兴的奴隶乳制品贸易组织明天将举办一场公开的牲畜展览会，因为他们知道你养了牛，所以他们给你寄来了一份邀请函，邀请你参加展览，让你的牛接受评判。`
		);

		App.Events.addParagraph(node, r);
		r = [];

		r.push(`这是一个难得的机会。人乳制品的概念很新，对许多人来说自然颇具吸引力，因此这场牲畜展很可能会吸引一些严肃媒体。如果${slave.slaveName}获胜，${he}很可能会作为一头特殊的奶牛被长久铭记。`);

		App.Events.addParagraph(node, r);

		const cashSmall = 5000;
		const cashLarge = 10000;
		const choices = [];
		choices.push(new App.Events.Result(`公平地让${him}参加家畜展`, enterFairly));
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
				r.push(`${slave.slaveName}被公开展示，由评审委员会仔细检查，然后当众挤奶。幕后很可能有些贿赂，但${his}巨大的乳房赢得了胜利。尽管困难重重，${he}仍被评为最佳展品，并将<span class="green">被铭记</span>为最高血统的奶牛。作为${his}的主人，你的声誉<span class="green">也提升了</span>。`);
				repX(500, "event", slave);
				slave.prestige = 1;
				slave.prestigeDesc = "$He 因作为奶牛赢得最佳展品而被人铭记。";
				addTrinket(`最佳展示奶牛`, {
					name: slave.slaveName,
					id: slave.ID
				});
			} else {
				r.push(`${slave.slaveName} is shown in public, closely inspected by the judging committee, and then publicly milked. It's likely there was some bribery behind the scenes, and it is fatal to ${his} chances of winning. Though ${his} tits are easily the most impressive on display, another stock owner who was more open-handed with the judges took best in show. The public is impressed with ${slave.slaveName}'s tits anyway; as you are ${his} owner, your reputation has <span class="green">increased</span> a little.`);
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
				r.push(`${slave.slaveName}被公开展示，由评审委员会仔细检查，然后当众挤奶。几位评委在打量${him}时忍不住朝你眨了眨眼。${slave.slaveName}毫无意外地被评为最佳展品，并将<span class="green">被铭记</span>为最高血统的奶牛。作为${his}的主人，你的声誉<span class="green">也提升了</span>。`);
				slave.prestige = 1;
				slave.prestigeDesc = "$He 因作为奶牛赢得最佳展品而被人铭记。";
				addTrinket(`最佳展示奶牛`, {
					name: slave.slaveName,
					id: slave.ID
				});
			} else {
				r.push(`${slave.slaveName} is shown in public, closely inspected by the judging committee, and then publicly milked. Several of the judges cannot resist giving you a wink as they look ${him} 时忍不住朝你眨了眨眼，但其他人则对他们投以不赞成的目光; it seems some of your competitors also forwarded money to the committee. After furious wrangling, ${slave.slaveName} loses to another cow. The public is impressed with ${slave.slaveName}'s tits anyway; as you are ${his} owner, your reputation has <span class="reputation inc">increased</span> a little.`);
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
				r.push(`${slave.slaveName}被公开展示，由评审委员会仔细检查，然后当众挤奶。在${he}被${his}百般折腾之后，一连串最不幸的意外不知怎么降临到了${his}的同伴奶牛身上。一头病倒了，另一头似乎被下了药，还有人似乎把一截生姜塞进了另一头的屁股里，弄得它不停地呜咽尖叫。${slave.slaveName}毫无意外地被评为最佳展品，并将<span class="prestigious">被铭记</span>为最高血统的奶牛。作为${his}的主人，你的声誉<span class="reputation inc">也提升了</span>。`);
				repX(500, "event", slave);
				slave.prestige = 1;
				slave.prestigeDesc = "$He 因作为奶牛赢得最佳展品而被人铭记。";
				addTrinket(`最佳展示奶牛`, {
					name: slave.slaveName,
					id: slave.ID
				});
			} else {
				r.push(`${slave.slaveName}被公开展示，由评审委员会仔细检查，然后被公开挤奶。你惊讶地发现评审委员会在最后一刻被更换了。他们选择了另一头奶牛作为最佳展品。展会结束后，<span class="reputation dec">传言</span>不断，称展会前一晚，在发现有人——普遍认为是你——一直在腐蚀评委之后，乳品组织总部发生了一场彻底的大规模解雇。`);
				repX(-100, "event", slave);
			}
			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
