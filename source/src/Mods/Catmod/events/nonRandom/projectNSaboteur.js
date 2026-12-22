App.Events.SEProjectNSaboteur = class SEProjectNSaboteur extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.projectN.status === 4,
			() => (V.projectN.poorlyFunded !== 1) && (App.Events.effectiveWeek() >= V.projectN.phase3 + 4) ||
				((V.projectN.public === 1) && (V.projectN.poorlyFunded === 1) && (App.Events.effectiveWeek() >= V.projectN.phase3 + 6))
		];
	}

	execute(node) {
		App.UI.StoryCaption.encyclopedia = "塞赫迈特之子";
		V.projectN.status = 9;
		V.projectN.phase4 = App.Events.effectiveWeek();

		App.Events.addParagraph(node, [`半夜，你的虚拟助手把你从睡梦中粗暴地拽醒，声音冰冷而充满威胁地告诉你，基因实验室发生了严重安全入侵。一支训练有素的破坏者小队正潜入N项目设备区域，试图在关键设备上安装爆炸物。AI通过例行扫描整个生态建筑的摄像头系统，捕捉到了基因实验室内的异常——那些与外部干扰相符的错误，仿佛有某种肮脏的双手正在暗中操控，试图毁掉一切。`]);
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
			return `你立刻命令你的 ${V.mercenariesTitle} 派拆弹小组前往实验室，并准备在他们抵达时与破坏者正面交锋。就在他们匆忙组建快速反应部队，并将它用火箭送至你的实验室的那几分钟里，破坏者已悄然在基因实验室中安放好炸弹，随后从实验室的门溜出，消失于夜色之中。雇佣兵小队随即赶到，破门而入，在炸弹倒计时仅剩不到一分钟时迅速拆除了那枚滴答作响的炸弹。他们喘着粗气，汗水顺着额头滑落，显然并非因疲惫，而是因极度紧张；其中一人对着监控摄像头，用颤抖的手指向你比了个大拇指。危机被勉强化解，但空气中仍弥漫着紧张与死亡的气息。`;
		}

		function yourself() {
			V.projectN.status = 9;
			return `当你狂奔向实验室时，一声震耳欲聋的爆炸将你钉在原地，仿佛整个世界都被撕裂。碎石与玻璃如暴雨般倾泻而下，在你周围炸开，飞溅的碎片划破你的皮肤，鲜血顺着伤口滴落。你呆立着，眼睁睁看着火舌吞噬了整个基因实验室，炽热的火焰像野兽般咆哮，将你视网膜上的一切染成刺眼的鲜红与橙黄。N 项目的大多数科学家都睡在与实验室相连的房间里——你甚至不必查看人工智能的报告，就能确定涅斯科维茨和核心团队早已化作灰烬。若他们没有与他们倾尽心血建造的项目一同毁灭，你才真的会感到震惊。`;
		}
	}
};
