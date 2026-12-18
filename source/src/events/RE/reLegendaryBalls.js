App.Events.RELegendaryBalls = class RELegendaryBalls extends App.Events.BaseEvent {
	actorPrerequisites() {
		return [[
			(s) => s.fetish !== Fetish.MINDBROKEN,
			hasAnyArms,
			hasAnyLegs,
			canTalk,
			(s) => s.devotion > 50,
			(s) => s.prestige === 0,
			(s) => (s.balls > 5 || (s.balls > 4 && s.prostate > 1)), // should probably have a cumAmount() check?
			(s) => s.dick !== 0,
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
			`是一个不可思议的精液生产者。 ${He} 的产量达到了在禁止限制奴隶以让 ${he} 能够通过机器榨取 ${his} 每一滴精液的年代难以想象的水平。一个新兴的奴隶种群组织明天将举办一场公开的牲畜展览，因为他们知道你正在试验阴茎挤奶，所以他们给你发了一封邀请函，邀请你提交一个特别高产的奴隶来接受评判。`
		);

		App.Events.addParagraph(node, r);
		r = [];

		r.push(`这是一个难得的机会。榨精这个概念很新鲜，许多人对此着迷也不难理解，因此牲畜展很可能会吸引一些重要媒体。如果${slave.slaveName}获胜，${he}很可能会作为特殊奴隶被长久铭记。`);

		App.Events.addParagraph(node, r);

		const cashSmall = 5000;
		const cashLarge = 10000;
		const choices = [];
		choices.push(new App.Events.Result(`公平地让${him}参加牲畜展`, enterFairly));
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
				r.push(`${slave.slaveName}被公开展示，由评审委员会仔细检查，然后当众被榨精。幕后很可能有一些贿赂，但${his}巨大的家伙赢得了胜利。出乎所有人意料，${he}被评为最佳展品，并将<span class="prestigious">被铭记</span>为最高血统的种畜。作为${his}主人，你的声望<span class="reputation inc">也提高了。</span>`);
				repX(500, "event", slave);
				slave.prestige = 1;
				slave.prestigeDesc = "$He 因在榨精比赛中赢得全场最佳而被人铭记。";
				addTrinket(`best in show balls`, {
					name: slave.slaveName,
					id: slave.ID
				});
			} else {
				r.push(`${slave.slaveName} is shown in public, closely inspected by the judging committee, and then publicly cockmilked. It's likely there was some bribery behind the scenes, and it is fatal to ${his} chances of winning. Though ${his} junk is easily the most impressive on display, another stock owner who was more open-handed with the judges took best in show. The public is impressed with ${slave.slaveName}'s nuts anyway; as you are ${his} owner, your reputation has <span class="reputation inc">increased</span> a little.`);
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
				r.push(`${slave.slaveName}被公开展示，由评审委员会仔细检查，然后当众被榨精。几位评委在打量${him}时忍不住朝你眨了眨眼。${slave.slaveName}不出所料地被评为最佳展品，并将<span class="prestigious">被铭记</span>为最高血统的种畜。作为${his}主人，你的声望<span class="reputation inc">也提高了。</span>`);
				slave.prestige = 1;
				slave.prestigeDesc = "$He 因在榨精比赛中赢得全场最佳而被人铭记。";
				addTrinket(`best in show balls`, {
					name: slave.slaveName,
					id: slave.ID
				});
			} else {
				r.push(`${slave.slaveName} is shown in public, closely inspected by the judging committee, and then publicly cockmilked. Several of the judges cannot resist giving you a wink as they look ${him} 时忍不住朝你眨了眨眼，但其他人则对他们投以不赞成的目光; it seems some of your competitors also forwarded money to the committee. After furious wrangling, ${slave.slaveName} loses to another milker. The public is impressed with ${slave.slaveName}'s balls anyway; as you are ${his} owner, your reputation has <span class="reputation inc">increased</span> a little.`);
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
				r.push(`${slave.slaveName}被公开展示，由评审委员会仔细检查，然后当众被榨精。在${he}被${his}折腾一番之后，一系列最不幸的意外不知怎地降临到了${his}其他母牛身上。一头病倒了，另一头似乎被下了药，还有一头的尿道里好像被人塞进了一指生姜，让它在被榨精时又哀鸣又尖叫。${slave.slaveName}不出所料地被评为最佳展品，并将<span class="prestigious">被铭记</span>为最高血统的种畜。作为${his}主人，你的声望<span class="reputation inc">也提高了。</span>`);
				repX(500, "event", slave);
				slave.prestige = 1;
				slave.prestigeDesc = "$He 因在榨精比赛中赢得全场最佳而被人铭记。";
				addTrinket(`best in show balls`, {
					name: slave.slaveName,
					id: slave.ID
				});
			} else {
				r.push(`${slave.slaveName}被公开展示，由评审委员会仔细检查，然后被公开挤奶。你惊讶地发现评审委员会在最后一刻被更换了。他们选择了另一头奶牛作为最佳展品。展会结束后，<span class="reputation dec">传言</span>不断，称展会前一晚，在发现有人——普遍认为是你——一直在腐蚀评委之后，畜牧组织总部发生了一场彻底的大规模解雇。`);
				repX(-100, "event", slave);
			}
			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
