App.Events.PShootInvitation = class PShootInvitation extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	get eventName() {
		return "射击邀请";
	}

	execute(node) {
		let r = [];
		r.push(`当你用那些被你占有的奴隶或财产来发泄欲望时，${capFirstChar(V.assistant.name)}通常会延迟消息的投递，但来自其他生态穹顶主人的信息却享有特殊优先权。这次的信息来自你那位更为臭名昭著的富翁同侪，是一段简短但措辞得体的音频邀请，听起来却带着几分挑衅与诱惑，仿佛在暗示你那被欲望支配的夜晚，还有其他更令人垂涎的选择。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`“从今天起一周后，我将为那些有钱有势的人举办一场前所未有的体育赛事。如果它如我所期望的那般令人兴奋，这将开启一个全新的传统。如果你想参加一项极为排他的比赛——比拼射击技巧、赤裸的表演欲，以及在极端压力下仍能保持优雅的风度——那就来买票吧。票价五千。相信我，你将有极好的机会脱颖而出，甚至可能在最后的对决中胜出，成为众人瞩目的焦点。”`);
		App.Events.addParagraph(node, r);

		const responses = [];
		responses.push(new App.Events.Result(`买入`, buy));
		responses.push(new App.Events.Result(`礼貌拒绝`, decline));

		App.Events.addResponses(node, responses);

		function buy() {
			cashX(-5000, "event");
			App.Events.queueEvent(1, new App.Events.PShootResult());
			return `你收到了一份简短而优雅的确认。看来你已经确认出席。`;
		}
		function decline() {
			return `你拒绝了邀请。`;
		}
	}
};
