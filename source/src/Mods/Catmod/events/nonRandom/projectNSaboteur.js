App.Events.SEProjectNSaboteur = class SEProjectNSaboteur extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.projectN.status === 4,
			() => (V.projectN.poorlyFunded !== 1) && (App.Events.effectiveWeek() >= V.projectN.phase3 + 4) ||
				((V.projectN.public === 1) && (V.projectN.poorlyFunded === 1) && (App.Events.effectiveWeek() >= V.projectN.phase3 + 6))
		];
	}

	execute(node) {
		App.UI.StoryCaption.encyclopedia = "The Sons of Sekhmet";
		V.projectN.status = 9;
		V.projectN.phase4 = App.Events.effectiveWeek();

		App.Events.addParagraph(node, [`半夜，你的虚拟助手把你叫醒，通知你基因实验室发生了安全入侵。似乎有一支训练有素的小型破坏者队伍正在N项目设备上安放爆炸物；这是AI例行扫描整个生态建筑的摄像头系统时，发现基因实验室存在与外部干扰相符的异常而检测到的。`]);
		App.Events.addParagraph(node, [`你自己无法及时赶到下面，但你必须迅速作出反应，否则派来这些武装激进分子的人就会炸毁实验室，摧毁你在 N 项目上的全部工作，还可能害死附近的多名科学家。当你的助手让摄像头重新上线时，你从画面中看到其中一人正匆忙地在基因实验室外墙上喷涂一个旭日符号，旁边还有一行红色油漆写成的短语——“塞赫麦特之子必将取你鲜血”。`]);

		const choices = [];
		if (V.projectN.wellFunded === 1) {
			choices.push(new App.Events.Result(`激活实验室的集成安保系统`, security));
		}
		if (V.mercenaries === 5) {
			choices.push(new App.Events.Result(`派你的 ${V.mercenariesTitle} 叫来一支快速反应拆弹小组`, mercenaries));
		}
		choices.push(new App.Events.Result(`拼命亲自及时赶到实验室`, yourself));
		App.Events.addResponses(node, choices);

		function security() {
			V.projectN.status = 5;
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你短暂地庆幸自己当初在N项目上投入足够多，配备了综合安保系统，随后呼叫实验室无人机启动。你舒舒服服地躺在床上，通过摄像头得意地看着安保无人机将两名神秘破坏者撕成碎片，随后制服并抓获第三人。看来他们今天给你弄来的，不过是一个<span class="green">全新的奴隶。</span>`);
			repX(1500, "event");
			const slave = GenerateNewSlave(null, {minAge: 16, maxAge: 32, disableDisability: 1});
			generateSalonModifications(slave);
			slave.origin = "$He 是被奴役的塞赫麦特之子成员，属于众多以暴力反对你的理想主义叛乱团体之一。";
			slave.devotion = random(-90, -70);
			slave.trust = random(-20, 30);
			slave.weight = random(-20, 30);
			slave.muscles = random(20, 80);
			slave.waist = random(10, 80);
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function mercenaries() {
			V.projectN.status = 5;
			return `你立刻命令你的 ${V.mercenariesTitle} 派拆弹小组前往实验室，并准备好一到达就与破坏者交战。在他们组建快速反应部队并把它火速派往你的实验室的那几分钟里，破坏者已经安放好炸弹，从基因实验室的门溜走，消失在深夜之中。雇佣兵小队随后不久赶到，冲进门，在计时器只剩不到一分钟时拆除了滴答作响的炸弹。他们气喘吁吁、紧张得冒汗，而非因为疲惫；其中一人对着监控摄像头向你竖起大拇指。危机勉强得以避免。`;
		}

		function yourself() {
			V.projectN.status = 9;
			return `当你冲向实验室时，一声震耳欲聋的爆炸让你僵在原地。碎石和玻璃碎片如雨点般落在你身旁，持续了几秒钟；你眼睁睁看着火焰吞没了你的基因实验室的大部分，亮红色和橙色灼烧着你的视网膜。N 项目的大多数科学家都睡在与实验室相连的房间里——你甚至不需要看人工智能报告就知道涅斯科维茨和核心团队已经死了。如果他们没能与他们苦心建造的项目一同死去，反而会让你更震惊。`;
		}
	}
};
