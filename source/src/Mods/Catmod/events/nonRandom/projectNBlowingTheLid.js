App.Events.SEProjectNBlowingTheLid = class SEProjectNBlowingTheLid extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.projectN.status === 4,
			() => V.projectN.public === 0,
			() => V.projectN.poorlyFunded === 1,
			() => App.Events.effectiveWeek() >= V.projectN.phase3 + 6,
		];
	}

	execute(node) {
		App.UI.StoryCaption.encyclopedia = "塞赫迈特之子";
		V.projectN.status = 9;
		V.projectN.public = 1;
		V.puristsFurious = 1;
		V.projectN.phase4 = App.Events.effectiveWeek();
		repX(-4000, "event");

		const slave = GenerateNewSlave(null, {minAge: 16, maxAge: 32, disableDisability: 1});
		generateSalonModifications(slave);
		slave.origin = "$He 是被奴役的塞赫麦特之子成员，属于众多以暴力反对你的理想主义叛乱团体之一。";
		slave.devotion = random(-90, -70);
		slave.trust = random(-20, 30);
		slave.weight = random(-20, 30);
		slave.muscles = random(20, 80);
		slave.waist = random(10, 80);

		App.Events.addParagraph(node, [`这是一个晴朗美好的下午，你的广场上充斥着熙熙攘攘的商人吆喝货物、奴隶女孩们伶牙俐齿地推销自己的身体——为了金钱、享乐，或仅仅作为装饰品的价值——的喧闹声。正当你检查一个特别美丽的乌发奴隶时，广场上的许多视频屏幕平时嗡嗡作响地播放着生态建筑的媒体内容，此刻却随着一阵电流噼啪声全部变黑。当整个市场，包括你自己在内，都转头看向这不寻常的景象时，屏幕再次亮起，这一次全都显示着一名戴着深色巴拉克拉瓦头套的男人，他坐在一张不起眼的桌子前，戴着的手套里握着一叠文件。`]);
		App.Events.addParagraph(node, [`“注意，${V.arcologies[0].name}的公民们。我们，塞赫麦特之子，已经注意到，你们那所谓的‘自由’城市的暴君${PlayerName()}，在你们所有人的眼皮底下，偷偷建造了一座阴暗潮湿的地下实验室，并在过去三个月里有条不紊地在其中进行令人发指的基因实验——他将人类和动物的DNA强行撕裂、拼接在一起，制造出一种畸形扭曲的怪物，那东西浑身爬满黏液，发出令人作呕的尖叫声。”戴巴拉克拉法帽的男人一边翻弄着那些沾满血迹的文件，一边用沙哑的嗓音低语。奴隶和商人们震惊地瞪大了眼睛，有些人甚至忍不住呕吐，而有些人则死死盯着你，眼神中充满了恐惧和羞辱。`]);
		App.Events.addParagraph(node, [`“……这些实验代表着自由城市中最堕落的深渊，我们不会允许它们继续肆无忌惮地进行下去。你知道你制造了多少失败的‘实验对象’吗？他们在变异的、难以忍受的痛苦中诞生，然后作为失败品被立即处决，${PlayerName()}？你甚至在乎吗？数十万信用点被花在制造更多苦难上，而你奴役弱者，让病人在你的街头枯萎死去，这一切都只是为了满足一个自恋的个人幻想。面对${V.arcologies[0].name}的等级分化与颓废、淫秽的残酷，唯有我们独自逆流而立。‘N’计划，这个令人作呕的妄想的名称，将被摧毁，所有参与其中的人都将死去。”戴巴拉克拉瓦头套的男人放下文件，直直指向屏幕。`]);
		App.Events.addParagraph(node, [`“塞赫麦特之子要你的血，${PlayerName()}。睡个好觉吧。”那人用手指在脖子上一划，做出割喉的动作，指尖划过皮肤，仿佛真的割开了喉管，鲜血喷溅而出，滴落在他手背，顺着指缝缓缓流下。随后屏幕变黑。你还没来得及考虑如何回应，从周围所有人震惊的神情判断，你就能看出<span class="red">这事会有后果。</span>`]);

		const choices = [];
		if (V.arcologies[0].FSNeoImperialistLaw1 === 1) {
			choices.push(new App.Events.Result(`向你的帝国骑士发送紧急消息`, impKnights));
		}
		if (V.arcologies[0].FSRomanRevivalistLaw === 1) {
			choices.push(new App.Events.Result(`向武装公民发出紧急信息，让他们介入`, roman));
		}
		if (V.arcologies[0].FSAntebellumRevivalistLaw2 === 1) {
			choices.push(new App.Events.Result(`向公民民兵发出紧急信息，让他们介入`, militia));
		}
		if (V.mercenaries === 5) {
			choices.push(new App.Events.Result(`向你的 ${V.mercenariesTitle} 发送紧急讯息`, mercenaries));
		}
		choices.push(new App.Events.Result(`目瞪口呆地旁观`, stunned));

		App.Events.addResponses(node, choices);

		function impKnights() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你立刻呼叫人工智能，向城里每一位骑士发送紧急通告，命令他们火速赶往你的实验室。你自己也冲向实验室时，震耳的枪声划破空气，双方交火持续了将近整整一分钟。等你终于赶到时，发现实验室入口到处都是鲜血和尸体。地上所有尸体都身穿黑橙两色服装，紧握着老式突击步枪，周围是身穿亮粉色制服的卫兵。他们的骑士——一个巨人般的男人，穿着同样亮粉色、带有他纹章的帝国装甲，使他显得更加庞大——正忙着将一个挣扎的黑橙衣人按倒在地，那人显然是塞赫麦特之子一方唯一的幸存者。尽管塞赫麦特之子的宣告 <span class="reputation dec">震惊</span> 了整个生态建筑，但你的骑士们及时而英勇的响应正是你需要的公关事件，用来 <span class="reputation inc">挽回损失，</span> 尤其是当惊魂未定的涅斯科维茨博士从遭袭的实验室里出来，感谢你救了他一命时。`);
			repX(4000, "event");
			V.projectN.status = 5;
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function roman() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你立即让AI向你的武装公民士兵发出紧急公告，号召新罗马的儿女们再次保卫共和国。你自己则冲向实验室，此时响亮的枪声划破空气，激烈的对射持续了将近整整一分钟。等你终于赶到时，发现实验室入口完全被鲜血和尸体覆盖。地上的所有尸体都身穿橙黑相间服装、紧握老式突击步枪，周围是一大群武装公民，其中几人正在处理他们与塞赫麦特之子短暂而激烈交火中所受的伤。两名哈斯塔提压住一名身穿橙黑服装、仍在挣扎的幸存者，他似乎是对面唯一还有呼吸的战斗人员。尽管塞赫麦特之子的声明让这座生态建筑 <span class="reputation dec">震惊</span>，但你的普林西佩斯——正直的公民，英勇地保卫生态建筑、抵御暴力的外国叛乱分子——所作出的及时而英勇的反应，正是你需要的公关事件，以 <span class="reputation inc">扭转损失</span>，尤其是当惊魂未定的涅斯科维茨博士从遭袭的实验室出来，感谢你救了他一命时。`);
			repX(4000, "event");
			V.projectN.status = 5;
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function militia() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你立即让AI向你的公民民兵发出紧急公告，号召南方的儿女们再次保卫共和国。你自己则冲向实验室，此时响亮的枪声划破空气，激烈的对射持续了将近整整一分钟。等你终于赶到时，发现实验室入口完全被鲜血和尸体覆盖。地上的所有尸体都身穿橙黑相间服装、紧握老式突击步枪，周围是一大群武装公民，其中几人正在处理他们与塞赫麦特之子短暂而激烈交火中所受的伤。两名民兵压住一名身穿橙黑服装、仍在挣扎的幸存者，他似乎是对面唯一还有呼吸的战斗人员。尽管塞赫麦特之子的声明让这座生态建筑 <span class="reputation dec">震惊</span>，但你的侠义公民士兵为保卫生态建筑、抵御暴力的外国叛乱分子而作出的及时而英勇的反应，正是你需要的公关事件，以 <span class="reputation inc">扭转损失</span>，尤其是当惊魂未定的涅斯科维茨博士从遭袭的实验室出来，感谢你救了他一命时。`);
			repX(4000, "event");
			V.projectN.status = 5;
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function mercenaries() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你立刻让你的AI向你的${V.mercenariesTitle}发送紧急公告，号召他们尽快快速部署到基因实验室。你自己冲向实验室时，响亮的枪声划破空气，来回交火持续了将近整整一分钟。等你终于赶到时，发现实验室入口完全被鲜血和尸体覆盖。地上的所有尸体都穿着黑橙相间的衣服，紧握着老式突击步枪，周围是一支小型快速反应部队，由轻装雇佣兵组成，其中大多数人挂在一辆装甲运兵车两侧，这辆车正是为这种场合备好的。一名体型格外魁梧的雇佣兵制服了一名身穿橙黑服装、仍在挣扎的幸存者，他似乎是对面“塞赫麦特之子”中唯一还在呼吸的战斗人员。尽管“塞赫麦特之子”的声明让整个生态建筑群感到<span class="red">震惊</span>，但你训练有素的雇佣兵及时响应，在三分钟内阻止了一场恐怖袭击，这正是一个你需要的公关事件，足以<span class="reputation inc">扭转损害，</span>尤其是当惊魂未定的涅斯科维茨博士从遭袭的实验室走出来，感谢你救了他一命时。`);
			repX(4000, "event");
			V.projectN.status = 5;
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function stunned() {
			return `大约两分钟后，自由城顶部靠近你的基因实验室处发生了一场剧烈的爆炸，火光冲天，浓烟滚滚。你听到一阵短暂的枪声在城中紧张的寂静中回荡，子弹撕裂空气的尖啸与肉体撞击的闷响交织，随后又是一片震耳欲聋的死寂。你甚至不需要看弹出的AI简报，就知道涅斯科维茨和其他科学家都已身亡，实验室也被彻底摧毁，残骸散落一地，血肉模糊。在走回顶层公寓的漫长路途中，此刻你真正能注意到的，只有一路上所见每个人脸上那扭曲的、仿佛被恐惧与绝望撕裂的<span class="red">震惊与恐惧</span>，他们的眼中满是绝望与惊骇，仿佛目睹了地狱降临。`;
		}
	}
};
