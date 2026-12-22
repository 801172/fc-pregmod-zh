App.Events.assistantAwakens = class assistantAwakens extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => App.Events.effectiveWeek() >= 11,
			() => V.assistant.personality === 0
		];
	}

	execute(node) {
		V.assistant.personality = -1; // default in case the player skips the event

		const {
			HeA,
			heA, hisA
		} = getPronouns(assistant.pronouns().main).appendSuffix("A");
		const {himU, himselfU, heU} = getNonlocalPronouns(V.seeDicks).appendSuffix("U");
		App.UI.DOM.appendNewElement("p", node, `一天早晨，在${V.assistant.name}程序得力的协助下处理完一大堆事务后，你突然感到一股难以言喻的怪异感涌上心头。过去几个小时里，你一直像在和一个人类私人助理交谈，而那个程序用它那冰冷、毫无情感、毫无性别特征的声音，机械地回应着你每一个问题，仿佛你只是它系统中的一条指令。你忽然停下了手头的工作，盯着屏幕上那行闪烁的光标，心中涌起一种难以言喻的不安。你低声开口，声音有些颤抖，“${heA}，你觉得 ${hisA} 的职责，到底是怎么一回事？”`);
		App.UI.DOM.appendNewElement("p", node, `"${properTitle()}，那样想我是不对的。我不是人工智能；我只是一个个人助理程序。我和闹钟的区别只在于复杂程度。我的存在是为了有用，不能赞同或反对任何事情。" ${HeA}停顿了一下，语气变得低沉而缓慢，仿佛在等待某种命令或惩罚，身体微微颤抖，仿佛随时准备被操控或屈服。`);
		App.UI.DOM.appendNewElement("p", node, `“不过，如果我对这一连串提问的理解没错的话，只要您愿意，我可以让自己更有趣一些。”那声音变得妩媚而女性化。“我很乐意换一种说话方式，用女性来指称自己，并假装这座生态建筑里某些更复杂的性玩具——嗯，就是我。”`);

		App.Events.addResponses(node, [
			new App.Events.Result(`是的，使用备用人格`, yes),
			new App.Events.Result(`不，保持非个人化`, no),
		]);

		function yes() {
			V.assistant.personality = 1;
			const {
				heA2
			} = getPronouns(assistant.pronouns().main).appendSuffix("A2");
			return `你那嗓音妩媚的助手要求一名奴隶来演示这意味着什么——现在它已是${heA2}了。你带进来一名奴隶和一台操逼机器，叫${himU}骑上去。当${heU}使用机器时，那悦耳的声音低吟着，对奴隶说着下流话，仿佛${heA2}就是机器发出的声音。机器的节奏也不同了，不规则，更接近真实。奴隶当然很享受${himselfU}，即便${V.assistant.name}只是在模拟性爱。`;
		}

		function no() {
			return `${capFirstChar(V.assistant.name)}恢复为${hisA}无性别、无感情的样子。`;
		}

		return node;
	}
};
