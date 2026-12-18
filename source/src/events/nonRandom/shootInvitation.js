App.Events.PShootInvitation = class PShootInvitation extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	get eventName() {
		return "Shoot Invitation";
	}

	execute(node) {
		let r = [];
		r.push(`当你用自己的财产解决性需求时，${capFirstChar(V.assistant.name)}通常会延迟消息投递，但来自其他生态建筑主人的消息有特殊优先级。这一条来自你一位更加因富有而闻名的同侪，是一段简短但颇为得体的音频邀请。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`“从今天起一周后，我将为富人们举办一场新颖的体育赛事。如果它像我希望的那样有趣，这将成为一项新传统。如果你想参加一场非常排他的比赛，比拼枪法、裸露癖和压力下的风度，那就买票入场。五千。而且，相信我，你很有机会占得先机。”`);
		App.Events.addParagraph(node, r);

		const responses = [];
		responses.push(new App.Events.Result(`Buy in`, buy));
		responses.push(new App.Events.Result(`Politely decline`, decline));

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
