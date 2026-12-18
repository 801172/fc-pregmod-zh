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

		const {heA} = getPronouns(assistant.pronouns().main).appendSuffix("一个"); // Assistant Awakens doesn'没有声望要求，但这个事件有。它's possible for them to trigger in either order.
		App.Events.addParagraph(node, [`权力的纯粹乐趣必须亲身体验才能理解。你常常会花点时间站在阳台上俯瞰内部中庭，看着你的领地中那活生生、会呼吸、流动不息的脉动。${capFirstChar(V.assistant.name)}懂得让你享受这些平静时刻。`]);

		App.Events.addParagraph(node, [`因此，当${heA}插话时，你立刻注意起来。"${properTitle()}，"${heA}说道，"现在是向你提出一件严肃事情的好时机。我会尽可能监控穹顶内的对话、社交媒体和舆论。你受到尊重，这座穹顶的居民开始指望你来为社会指明方向。"`]);

		App.Events.addParagraph(node, [`“这种情况不需要你亲自关注，”${heA}继续说道，“你可以继续以身作则来领导他们。或者，你可以在塑造未来方面扮演更积极的角色。回报可能相当可观。我会在生态建筑管理界面中添加必要的功能，以支持社会改造。”`]);
	}
};
