App.Events.PFSAnnouncement = class PFSAnnouncement extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => App.Events.effectiveWeek() > 5,
			() => V.rep > 3000,
			() => V.FSAnnounced === 0
		];
	}

	execute(node) {
		V.nextButton = "Continue";

		V.FSAnnounced = 1;
		V.FSGotRepCredits = 1;

		App.Events.drawEventArt(node, "assistant");

		const {heA} = getPronouns(assistant.pronouns().main).appendSuffix("A"); // Assistant Awakens doesn'没有声望要求，但这个事件有。它's possible for them to trigger in either order.
		App.Events.addParagraph(node, [`权力的纯粹乐趣必须亲身体验才能理解。你常常会花点时间站在阳台上俯瞰内部中庭，看着你的领地中那活生生、会呼吸、流动不息的脉动。${capFirstChar(V.assistant.name)}懂得让你享受这些平静时刻。`]);

		App.Events.addParagraph(node, [`因此，当${heA}插话时，你立刻注意起来，全身的神经都绷紧了。"${properTitle()}，"${heA}用低沉而充满压迫感的声音说道，"现在是向你提出一件严肃事情的好时机。我会尽可能监控穹顶内的每一句对话、每一则社交媒体的动态，以及每一个居民的舆论。你受到尊重，这座穹顶的居民已经开始仰视你，渴望你为他们指引方向，甚至愿意被你支配。"`]);

		App.Events.addParagraph(node, [`“这种情况不需要你亲自关注，”${heA}继续说道，声音低沉而充满诱惑，“你可以继续以身作则，像个听话的奴仆那样带领他们。或者，你也可以选择更积极地参与，亲手塑造他们的未来——彻底地、彻底地屈从于我的意志。回报将无比丰厚，足以让你永远臣服。我会在生态建筑管理界面中添加必要的功能，让社会改造变得彻底而不可逆转，每一寸肌肤、每一滴体液，都会成为你服从的证明。”`]);
	}
};
