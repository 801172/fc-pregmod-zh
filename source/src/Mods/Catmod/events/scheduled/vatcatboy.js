App.Events.SEVatCatBoy = class SEVatCatBoy extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.projectN.status === 8,
			() => V.growingNewCat === 0,
		];
	}

	execute(node) {
		const slave = growCatgirl("XY", {minAge: 16, maxAge: 16});
		slave.origin = "$He 是由 尼埃斯科维茨 博士和你基因实验室的科学团队培育出的培养槽猫男孩。";

		App.Events.addParagraph(node, [
			`随着最新的基因改造项目完成，尼斯科维茨博士自豪地向你展示一个健康、失去意识的猫男，他被浸泡在你用来培育他们的浓稠绿色液体中，全身肌肉松弛，阴茎软垂，肛门微微张开，仿佛随时准备接受任何粗暴的插入。 “看起来他出来得刚刚好。”这位年迈的医生用布满皱纹的手指轻轻戳了戳猫男的阴囊，发出一声黏腻的咕啾声，随即带着权威的语气说道。“又一个成功的项目。 ${slave.slaveName} 会成为你小小收藏中一个可爱的补充，他的身体、他的喉咙、他的肛门，都将成为你最完美的玩物。”`
		]);

		App.Events.addResponses(node, [new App.Events.Result(`把你新的奴隶带回家`, home)]);

		function home() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`这次没有烦人的媒体关注挡在你和你那只全新的、困惑地喵喵叫的猫男孩之间。只有你、拱顶城上升起的太阳，以及一只崭新的猫，等着你领他上顶层公寓。`);
			V.projectN.status = 6;
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}
	}
};
