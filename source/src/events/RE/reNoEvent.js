App.Events.RENoEvent = class RENoEvent extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [];
	}

	actorPrerequisites() {
		return [[]];
	}

	execute(node) {
		const slave = getSlave(this.actors[0]);
		const {he} = getPronouns(slave);

		App.Events.drawEventArt(node, slave);

		App.Events.addParagraph(node, [`这是一个占位事件。`]);
		App.Events.addParagraph(node, [App.UI.DOM.slaveDescriptionDialog(slave), `目前不符合任何事件的条件，因此 ${he} 获得了通用的 <span class="devotion inc">奉献</span> 和 <span class="trust inc">信任</span> 提升。`]);

		slave.trust += 2;
		slave.devotion += 2;
	}
};
