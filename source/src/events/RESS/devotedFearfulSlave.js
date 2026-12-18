App.Events.RESSDevotedFearfulSlave = class RESSDevotedFearfulSlave extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [];
	}

	actorPrerequisites() {
		return [
			[
				s => s.fetish !== Fetish.MINDBROKEN,
				canWalk,
				canSee,
				canHear,
				hasAnyArms,
				s => s.devotion >= 50,
				s => s.trust <= 20
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		let t = [];

		const {
			He, he, him, his, himself, girl
		} = getPronouns(eventSlave);

		App.Events.drawEventArt(node, eventSlave);
		t.push(`你今晚工作到很晚，正在仔细研究一些特别棘手的商业文件——不过谢天谢地，似乎终于快到头了。太阳几乎完全沉入地平线以下，将你的办公室淹没在忧郁的暮色中。看到你漫长的一天终于接近尾声，${V.assistant.name}擅自让人端来一个`);

		if (V.PC.refreshmentType === 1) {
			t.push(`glass of`);
		} else if (V.PC.refreshmentType === 2) {
			t.push(`plate of`);
		} else if (V.PC.refreshmentType === 3) {
			t.push(`line of`);
		} else if (V.PC.refreshmentType === 4) {
			t.push(`syringe of`);
		} else if (V.PC.refreshmentType === 5) {
			t.push(`pill of`);
		} else if (V.PC.refreshmentType === 6) {
			t.push(`tab of`);
		}

		t.push(`${V.PC.refreshment} 被带到了你面前。这一次`, contextualIntro(V.PC, eventSlave, true), `已被派去将其送达。 ${He} loves you, but fears you simultaneously. Such relationships were not uncommon before the advent of modern slavery, but they are especially prevalent in its wake, as fear has proven a highly effective control method for those slaveowners with the inclination and relative lack of conscience to utilize it as such. You hurriedly put the finishing touches on your work, eager to be done, and then reach for your ${V.PC.refreshment}. ${eventSlave.slaveName} flinches at your sudden movement, taking a few frightened steps back, nearly dropping the serving tray and leaving you grasping at thin air. It was a simple fear response; ${he} 没意识到你已经准备好享用你的犒赏，本能地以为你伸手是要打 ${him}. Tears well up in ${his} eyes as ${he} apologizes profusely.`);

		App.Events.addParagraph(node, t);

		App.Events.addResponses(node, [
			new App.Events.Result(`Comfort ${him}`, comfort),
			new App.Events.Result(`Gently reassure ${him}`, reassure),
			new App.Events.Result(`Vindicate ${his} fears`, vindicate),
		]);

		function comfort() {
			t = [];

			t.push(`你暂时把${V.PC.refreshment}放到书桌上，然后轻轻牵起${him}的手。你领着${him}走出顶层公寓，来到阳台的栏杆旁。${He}顺从地为你摆好姿势，将${his}手臂${hasBothArms(eventSlave) ? 's' : ''}撑在栏杆上，弓起${his}背，把${his}屁股撅出来，将${himself}献上供你使用。令${his}大为惊讶的是，你的手引导${him}回到一个舒适的姿势，然后只是将${him}轻轻拉近怀里。你向${him}解释说，${he}是个好${girl}，总是尽${his}所能，而且你不想让${him}害怕你。稍微安抚了一会儿后，你沉默下来，只是紧紧抱着${him}，看着${V.arcologies[0].name}的街灯一盏接一盏地亮起，慢慢将这座生态建筑变成一场充满活力而优雅的灯光秀。${eventSlave.slaveName}几乎不敢相信眼前发生的事，但最终完全放松下来，像黄油落入热锅般融化在你的怀抱里。${He}深情地将${his}头靠在你的胸口，和你一起静静地欣赏景色。当${he}最终离开时，${he}的<span class="devotion inc">喜悦的泪水</span>，<span class="trust inc">而非恐惧的泪水</span>，在${his}眼眶中涌起。`);

			eventSlave.devotion += 15;
			eventSlave.trust += 15;
			return t;
		}

		function reassure() {
			t = [];

			t.push(`你暂时把${V.PC.refreshment}放到书桌上，然后轻轻扶住${him}的肩膀。你向${him}保证，${he}是个好${girl}，总是尽${his}所能，而且${he}不会受到伤害，只要${he}保持乖巧。你一边说话，一边用拇指亲昵地抚摸着${his}肩膀，进一步试图让${him}平静下来。${He}对你安抚的触碰和温柔的话语非常受用。${He}擦干${his}眼睛，给了你一个<span class="devotion inc">深情的吻</span>，并在离开前<span class="trust inc">甜甜地感谢了你</span>。`);

			eventSlave.devotion += 10;
			eventSlave.trust += 10;
			return t;
		}

		function vindicate() {
			t = [];

			t.push(`你把${V.PC.refreshment}放在书桌上，然后趁奴隶最不备时猛地转身，狠狠一巴掌反手抽在${his} ${eventSlave.face >= -10 ? 'pretty' : 'homely'}脸上，几乎把${him}打得倒地。你训斥${him}日后要更加小心，并说你不会容忍任何因任何理由而畏缩躲避你的奴隶，也不会容忍那些站着不动都能笨手笨脚到差点把托盘掉在地上的奴隶。${He}几乎是在向${hasAllLimbs(eventSlave) ? 乞求`upon ${his} hands and knees` : '并跪地求饶'} 你的宽恕。你无视 ${him}，没有再说什么，坐下来享受你的晚间饮品。那个被摧残、沮丧的奴隶悄悄溜走了，<span class="trust dec"> 咽下泪水。</span> ${He} 在未来将会 <span class="devotion inc">更加小心</span>。`);

			eventSlave.devotion += 10;
			eventSlave.trust -= 10;
			return t;
		}
	}
};
