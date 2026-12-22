App.Events.SEVatCatGirl = class SEVatCatGirl extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.projectN.status === 7,
			() => V.growingNewCat === 0,
		];
	}

	execute(node) {
		const slave = growCatgirl("XX", {minAge: 16, maxAge: 16});
		slave.origin = "$He 是由 尼埃斯科维茨 博士和你基因实验室的科学团队培育出的培养槽猫女。";

		App.Events.addParagraph(node, [`随着最新的基因改造项目完成，尼斯科维茨博士自豪地向你展示一个健康、彻底失去意识的猫女，她赤裸的身体被浸泡在你用来培育她们的浓稠绿色液体管中，柔软的尾巴无力地垂落，双腿微微张开，湿润的私处不断渗出粘稠的体液，与液体混合成浑浊的漩涡。“看起来她出来得刚刚好。”这位年迈的医生用布满皱纹的手指轻轻抚摸着管壁，嘴角露出一丝令人毛骨悚然的微笑。“又一个成功的项目。${slave.slaveName} 会成为你小小收藏中一个可爱的补充。”`]);

		App.Events.addResponses(node, [new App.Events.Result(`把你新的奴隶带回家`, home)]);

		function home() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`这次没有烦人的媒体关注挡在你和你那只全新的、困惑地喵喵叫的猫女孩之间。只有你、拱顶城上升起的太阳，以及一只崭新的猫，等着你领她上顶层公寓。`);
			V.projectN.status = 6;
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}
	}
};
