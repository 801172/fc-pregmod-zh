App.Events.REDevotedMotherDaughter = class REDevotedMotherDaughter extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.seeIncest === 1
		];
	}

	actorPrerequisites() {
		return [
			[
				(s) => s.daughters > 0,
				(s) => s.devotion > 50,
				(s) => s.anus !== 0,
				canWalk,
			],
			[
				s => s.mother === this.actors[0],
				(s) => s.devotion > 50,
				(s) => s.anus !== 0,
				canWalk
			]
		];
	}

	execute(node) {
		let r = [];
		const mommy = getSlave(this.actors[0]);
		const daughter = getSlave(this.actors[1]);
		const {
			he, his, mother
		} = getPronouns(mommy);

		const {
			he: he2, his: his2, daughter: daughter2
		} = getPronouns(daughter);

		App.Events.drawEventArt(node, [mommy, daughter], "no clothing");

		r.push(
			App.UI.DOM.slaveDescriptionDialog(mommy, mommy.slaveName),
			`and ${his} ${daughter2}`,
			App.UI.DOM.slaveDescriptionDialog(daughter, daughter.slaveName),
			`都是好奴隶，忠诚又顺从。她们大概会做你命令她们做的任何事。碰巧她们一个接一个来到你面前接受检查。她们肯定经常看到彼此一丝不挂的样子。当你完成对 ${mommy.slaveName} 的检查时，${his} ${daughter2} 耐心地等着轮到 ${his2}。你想到，她们大概会做你命令她们做的 <i>任何事</i>，而且她们对性奴身份如此适应，很可能会乐在其中。`
		);

		App.Events.addParagraph(node, r);

		const choices = [];
		choices.push(new App.Events.Result(`与他们同床共度一夜，并让他们彼此也同床共眠`, share));
		choices.push(new App.Events.Result(`让他们开始，然后在你办公室里让他们继续做`, started));
		App.Events.addResponses(node, choices);

		function share() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`当你宣布要早点休息，并且她们会陪你一起时，她们谁也没眨一下眼。既然她们已经一丝不挂，便先你一步爬上你宽大柔软的床，面对面躺着，中间留出足够让你占据中央位置的空间。她们显然以为你会从两侧各一个开始，所以当你反而滑到 ${mommy.slaveName} �身後时，她们相当惊讶。不过 ${daughter.slaveName} 还是相当开心地依偎到 ${his2} ${mother} 身边。你把前戏延长了好几个小时，最终让两人都进入一种赤裸的兴奋状态，以至于她们开始彼此摩擦，就像摩擦你一样多。她们明白了意思，事情变成了她们之间某种心照不宣的相互较劲。一开始 ${daughter.slaveName} 显然觉得自己很大胆，因为 ${he2} 吮吸 ${his2} ${mother} 的乳头，最后却变成 ${mommy.slaveName} 躺在 ${his} 背上被你操，而 ${he} 用口取悦 ${daughter.slaveName}。你与 ${daughter.slaveName} 面对面，${he2} 开心地在你嘴里呻吟，同时 ${mommy.slaveName} 对着 ${his2} ${daughter.dick > 0 ?  呻吟`cock` : `fuckhole`}. <span class="trust inc">他们对你的信任都增加了。</span>`);

			mommy.trust += 4;
			daughter.trust += 4;
			seX(mommy, "oral", daughter, "oral");

			if (canDoAnal(mommy)) {
				actX(mommy, "anal");
			} else if (canDoVaginal(mommy)) {
				actX(mommy, "vaginal");
			}

			if (canDoAnal(daughter)) {
				actX(daughter, "anal");
			} else if (canDoVaginal(daughter)) {
				actX(daughter, "vaginal");
			}
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function started() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你向他们下达了一条简单得令人震撼的命令：到办公室的沙发上去，轮流让彼此高潮，直到你另行通知为止。他们一时愣住了，但${mommy.slaveName}率先行动，把${his}带到了沙发旁${daughter2}${(hasAnyArms(mommy) && hasAnyArms(daughter)) ? " by the hand" : ""}。两人都是训练有素的性奴，服从命令得很好，所以这场小游戏进行得相当成功，只是有点机械。接下来的一整天，来访者进进出出，都能欣赏到两人在沙发上不温不火地做爱的景象。向生意上的谈话对象炫耀自己的奴隶是自由城中常见的做法，但有不止一个敏锐的人看出了这两名奴隶之间的相似之处以及他们的年龄差距究竟意味着什么。当然，所有看穿这一点的人都对你彻头彻尾的堕落印象深刻。`);
			r.push(`<span class="reputation inc">你的声望大幅提升。</span>`);
			repX(2500, "event", mommy);
			repX(2500, "event", daughter);
			seX(mommy, "oral", daughter, "oral", 5);
			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
