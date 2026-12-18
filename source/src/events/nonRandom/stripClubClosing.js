App.Events.PStripClubClosing = class PStripClubClosing extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	get eventName() {
		return "Strip Club Closing";
	}

	execute(node) {
		let r = [];
		V.eventResults.strip = 1;
		r.push(`作为${V.arcologies[0].name}的所有者安顿下来，已经过去了好几周。成为这座宏伟建筑及其所有人的霸主，那种权力感令人难以置信，但责任也同样巨大。幸好你有充足的机会缓解压力。今天过后你会需要它们的。拱城的商业层发生了一起棘手的骚乱。通常情况下，拱城的公共安全无人机可以压制这类胡闹，但${V.assistant.name}程序建议由你来解决这场纠纷。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`当你走出电梯时，你听到几个`);
		if (V.seeDicks !== 100) {
			r.push(`female`);
		}
		r.push(`声音嘈杂。显然，${V.arcologies[0].name}仅存的几家脱衣舞俱乐部之一已经关闭了。它曾是一家集脱衣酒吧和脱衣舞俱乐部于一体的场所，但老板正在收拾他的东西。他向一群愤怒的前员工解释，他无法维持收支平衡。由于奴隶妓女的价格仅比自由脱衣舞者的臀部按摩稍高，这并不令人意外。看起来，这些前舞者正准备砸毁这个地方。`);

		App.Events.addParagraph(node, r);

		App.Events.addResponses(node, [
			new App.Events.Result(`主动收留他们`, takeIn),
			new App.Events.Result(`提供遣散费`, pay, `这将花费 ${cashFormat(1000)}`),
			new App.Events.Result(`提出让他们独立经营`, setUp, `这将花费 ${cashFormat(500)}`),
		]);

		function takeIn() {
			V.nextButton = "Continue";
			App.Utils.scheduleSidebarRefresh();
			return `现在失业的脱衣舞者对你的提议并不满意。"什么，"其中一个说道，"成为你颤抖的小贱货之一？你打算让我们在两周内就签下奴隶契约。滚开吧，我们宁愿去街头。"在安保无人机的非致命性催泪弹下，他们愤愤地离开了。不幸的是，你没有理由去奴役或监禁他们。`;
		}

		function pay() {
			V.nextButton = "Continue";
			App.Utils.scheduleSidebarRefresh();
			const el = new DocumentFragment();
			let r = [];
			r.push(`你上前一步，压低声音与他们交谈，以缓和局面。你告诉他们，你明白他们处境艰难，但也解释说自由城市是一个全新且不断变化的地方。再没有人能依赖旧有的行事方式了。你提出给每人支付一小笔津贴，帮助他们渡过难关，直到找到其他工作。他们对你的慷慨感到惊讶，但<span class="green">仍感激地接受了。</span>`);
			App.Events.addNode(el, r);
			repX(2000, "event");
			cashX(-1000, "event");
			V.eventResults.strip = 2;
			return el;
		}

		function setUp() {
			V.nextButton = "Continue";
			App.Utils.scheduleSidebarRefresh();
			const el = new DocumentFragment();
			let r = [];
			r.push(`你为他们提供了一条出路。你建议，如果他们一起努力支付租金，就可以继续在现在空置的店铺里工作。他们可以搬进附近几间空置的房间，你很容易就能把它们布置成宿舍。你将收取更多的租金，他们将获得第二次机会。他们<span class="green">感激地接受了这个提议。</span> 他们很可能要么失败，要么不得不接受成为妓女而不是脱衣舞者，但这不是你的责任。<span class="green">你的弧形都市的繁荣增加了。</span>`);
			App.Events.addNode(el, r);
			V.arcologies[0].prosperity++;
			repX(500, "event");
			cashX(-500, "event");
			V.eventResults.strip = 3;
			return el;
		}
	}
};
