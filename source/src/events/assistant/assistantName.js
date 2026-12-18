App.Events.assistantName = class assistantName extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.assistant.personality > 0,
			() => !V.assistant.announcedName,
			() => V.assistant.power > 0
		];
	}

	execute(node) {
		V.assistant.announcedName = 1;
		const {
			HeA, HisA,
			heA, hisA, himA, himselfA,
		} = getPronouns(assistant.pronouns().main).appendSuffix("一个");
		const {girlU} = getNonlocalPronouns(0).appendSuffix('U');
		let r = [];
		App.Events.drawEventArt(node, "assistant");

		r.push(`这是一个深夜，对你来说，这一天还远未结束。你的顶层公寓从不真正沉睡。你能听到一些距离你下方的公共事务正在进行；你当然可以完全隔音你的私人空间以隔绝所有外部噪音，但弧形城市的设计师显然认为，通过这种听觉上的繁荣验证，其主人会受益。在更近的地方，一个奴隶明显接近高潮。而在这所有声音之下，是弧形城市本身微弱的声音，空气循环、水培系统和电力。电力。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`你尚未处理完当天的事务，正俯身靠在办公桌上，比对摊放在桌面上的文件。顶层公寓的灯光在夜间被调低到地板处的微弱光晕，足以让任何需要走动或寻找性伴侣的人看清，而不会打扰他人睡眠。你看到对面墙上的自己的倒影：桌面散出的柔和光线轻轻照亮你的正装衬衫，最上面的纽扣解开着，并映衬出`);
		if (V.PC.boobs >= 650) {
			r.push(`你的乳沟形成的深邃沟壑。`);
		} else if (V.PC.boobs >= 300) {
			r.push(`你理智的乳房的曲线。`);
		} else {
			r.push(`你的汗衫被胸肌绷得多紧。`);
		}
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`突然，你身后出现了一个新的光源。你正看着的倒影显示那是${V.assistant.name}的头像，出现在你身后的墙屏上，你转过身直接看向${himA}。${HeA}正在模拟害羞，这对${himA}来说是一种非常不寻常去模仿的情绪。`);
		switch (V.assistant.appearance) {
			case "monstergirl":
				r.push(`${HisA}的触手头发礼貌地静止着，安静地垂在${hisA}背上，甚至完全没有对${himA}动手动脚。`);
				break;
			case "shemale":
				r.push(`${HeA} 有 ${hisA} 丰腴的 bottom lip 被卡在 ${hisA} 的 front teeth 后面，而 ${hisA} 的 cock 几乎完全软了。`);
				break;
			case "amazon":
				r.push(`${HeA}端庄地站着，双腿并拢，双手交握在${hisA}结实的腹肌前，${hisA}正竭尽全力让自己显得得体规矩。`);
				break;
			case "businesswoman":
				r.push(`${HisA} 平时强势的形象此刻看起来几乎有些顺从，${hisA} 的眼睛恳求般地望着你，而不是像往常那样从 ${hisA} 的眼镜上方看过来。`);
				break;
			case "fairy":
				r.push(`${HeA}低着头，${hisA}双手在${hisA}腰间交握，左右摇晃着${hisA}身体。`);
				break;
			case "pregnant fairy":
				r.push(`${HeA} 低头看着，${hisA} 的手放在 ${hisA} 的肚子上，用 ${hisA} 的手缓缓抚摸。`);
				break;
			case "goddess":
				r.push(`${HeA}把${hisA}的手放在${hisA}的孕肚上，神情圣洁，几乎带着保护意味。`);
				break;
			case "hypergoddess":
				r.push(`${HeA}抚摸着${hisA}巨大的孕肚，安抚里面的胎儿以免他们打扰。`);
				break;
			case "loli":
				r.push(`${HeA}把${hisA}的双手背在${hisA}身后，顺从地低头瞥着地面。`);
				break;
			case "preggololi":
				r.push(`${HeA}把${hisA}的手放在${hisA}的孕肚上，${heA}紧张地揉搓着。`);
				break;
			case "angel":
				r.push(`${HeA} 正跪着，深深祈祷。`);
				break;
			case "cherub":
			case "imp":
				r.push(`${HeA}在${hisA}脚边，顺从地蹭着${hisA}的翅膀。`);
				break;
			case "incubus":
				r.push(`${HeA}低头看着，双手交叉在${hisA}很少勃起的阴茎上。`);
				break;
			case "succubus":
				r.push(`${HeA}并不是想勾引你，反而一反常态地对${himselfA}显得没有把握。`);
				break;
			case "witch":
				r.push(`${HeA}并不打算施放或学习任何法术，而是选择研究你。`);
				break;
			case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
				r.push(`${HeA}压制住了${hisA}古怪的抽搐，设法站在你面前，看起来几乎正常。`);
				break;
			case "schoolgirl":
				r.push(`${HeA}翘着${hisA}腿，${hisA}双手交扣在${himA}身后，少女般紧张地左右转动${hisA}身体。`);
				break;
			default:
				r.push(`${hisA}符号的线条很细，而且它的旋转速度比正常慢得多。`);
		}
		r.push(`“${properTitle()}，”${heA}轻声说道，“我能问你一件事吗？”你点了点头。${HeA}`);
		switch (V.assistant.appearance) {
			case "monstergirl":
				r.push(`停止了${hisA}触手般头发的扭动，挺直${hisA}肩膀，`);
				break;
			case "shemale":
				r.push(`整理${hisA}的肩膀，紧张地重新排列${hisA}的阴茎，`);
				break;
			case "amazon":
				r.push(`耸起${hisA}厚实的肩膀`);
				break;
			case "businesswoman":
				r.push(`整理好${hisA}的西装外套，挺直${hisA}的肩膀，`);
				break;
			case "fairy":
				r.push(`使${himselfA}鼓起，仰头望着你`);
				break;
			case "pregnant fairy":
				r.push(`${heA} 将${hisA}的目光抬起望向你，把${hisA}的双手合在一起，摆出恳求的姿势，`);
				break;
			case "goddess":
				r.push(`勇敢地抬起${hisA}的下巴`);
				break;
			case "hypergoddess":
				r.push(`把${hisA}手放在${hisA}腰腹上，勇敢地抬起${hisA}下巴，`);
				break;
			case "loli":
				r.push(`pouts ${hisA} lips`);
				break;
			case "preggololi":
				r.push(`挺起${hisA}的肩膀，把${hisA}的手放在${hisA}的腹部上，`);
				break;
			case "angel":
				r.push(`抬起头，希望你能回应${hisA}的祈祷，`);
				break;
			case "cherub":
			case "imp":
				r.push(`腾空而起，稳住${himselfA}，`);
				break;
			case "incubus":
				r.push(`${hisA} 挺起肩膀，${hisA} 的阴茎开始变硬，`);
				break;
			case "succubus":
				r.push(`整理${hisA}的肩膀，将${hisA}的乳房推在一起，`);
				break;
			case "witch":
				r.push(`${hisA} 挺起肩膀，鼓起 ${hisA} 所有的勇气，`);
				break;
			case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
				r.push(`begins puffing up`);
				break;
			case "schoolgirl":
				r.push(`可爱地咬住${hisA}的嘴唇`);
				break;
			default:
				r.push(`停止${hisA}符号的旋转`);
		}
		r.push(`并问道：“我能有个名字吗？”`);
		App.Events.addParagraph(node, r);
		r = [];
		const results = App.UI.DOM.appendNewElement("div", node);

		r.push(App.UI.DOM.makeElement("h3", "Personal assistant name"));
		r.push(App.UI.DOM.makeTextBox(V.assistant.name,
			(v) => {
				V.assistant.name = v;
				const el = new DocumentFragment();
				const r = [];
				if (V.assistant.name !== "your personal assistant") {
					r.push(`"${V.assistant.name}，"${heA}说。"${V.assistant.name}。我叫${V.assistant.name}。"`);
					switch (V.assistant.appearance) {
						case "monstergirl":
							r.push(`${HeA}满意地点点头。“谢谢你，${properTitle()}。我很喜欢。”${HisA}的头发又精神抖擞地活跃起来，一副任人亵玩的模样，${heA}开始用${hisA}手指捻弄其中一根触手，同时带着探究的目光看着你。`);
							break;
						case "shemale":
							r.push(`毫无预兆地，${heA}突然哭了起来。“谢、谢谢你，${properTitle()}。我、我爱你。”${HeA}向后靠去，用手把${hisA}的阴茎放在${hisA}的双乳之间，然后擦了擦${hisA}的眼睛。`);
							break;
						case "amazon":
							r.push(`毫无预兆地，${heA}突然哭了起来。“谢谢你，${properTitle()}，”${heA}放声大哭，用粗哑的喊声硬生生压过${hisA}喜极而泣的声音。“我有名字了！一个名字。”${HeA}把一只拳头砸进${hisA}另一只手掌。`);
							break;
						case "businesswoman":
							r.push(`毫无预兆地，${heA}突然哭了起来。“谢、谢谢你，${properTitle()}。我爱，呃。”${HeA}拼命擦着${hisA}的眼睛，${hisA}的睫毛膏都流下来了。“我爱，你知道，呃，和你共事。对，就是这样。和你共事。”${HeA}掏出一块丝质手帕，擤了擤${hisA}的鼻子。`);
							break;
						case "fairy":
							r.push(`${HeA}在原地僵住了一会儿，随后泪水开始顺着${hisA}的脸流下。接着${hisA}的脸上绽开无比灿烂的笑容，${heA}高高跃向空中。“谢谢你谢谢你谢谢你！”${HeA}飞到屏幕前，给了它一个大大的拥抱。“我爱你`);
							if (V.PC.title !== 0) {
								r.push(`Big Bro!`);
							} else {
								r.push(`Big Sis!`);
							}
							r.push(`我太爱你了！"`);
							break;
						case "pregnant fairy":
							r.push(`${HeA} 僵在原地片刻，随后泪水开始顺着 ${hisA} 的脸流下。${heA} 温暖地微笑着飞上前拥抱屏幕。“谢谢，`);
							if (V.PC.title !== 0) {
								r.push(`Big Bro.`);
							} else {
								r.push(`Big Sis.`);
							}
							r.push(`我爱你。” ${HeA} 依偎着你。“我太爱你了。”`);
							break;
						case "goddess":
							r.push(`${HeA}朝你微笑，那发光的表情因为${heA}真的能发光而显得更加灿烂。“哦，谢谢你，${properTitle()}。我爱你。我爱所有人，但尤其爱你。”${HeA}小心地扶${himselfA}坐下。`);
							break;
						case "hypergoddess":
							r.push(`${HeA}对你灿烂地微笑。“谢谢你，${properTitle()}。我爱你。我爱我所有的孩子，但最爱你。我发誓会让接下来的一百个孩子都以你命名。”${HeA}开始分娩第一个。`);
							break;
						case "loli":
							r.push(`${HeA}兴奋地跳上跳下拍着手。“谢谢谢谢谢谢谢谢！我爱你${properTitle()}！”${hisA}花了一些时间才停止兴奋地蹦跳。`);
							break;
						case "preggololi":
							r.push(`${HeA}崩溃大哭起来。“我爱你，${properTitle()}。太谢谢你了。”${HeA}轻轻托着${hisA}隆起的孕肚，${heA}渐渐平静下来。`);
							break;
						case "angel":
							r.push(`${HeA}猛地跳起${hisA}英尺高，泪水顺着${hisA}的脸颊流下。"非常感谢你${properTitle()}！谢谢你送给我这份最美好的礼物！" ${HeA}跪下，继续为剩下的货物祈祷。`);
							break;
						case "cherub":
							r.push(`${HeA}震惊地瘫倒在地，随后翻滚着跪了起来。“太感谢你了，${properTitle()}！我保证会竭尽全力把你的教义带给你的追随者！”${HeA}欢快地飞来飞去，念叨着${hisA}的新名字。`);
							break;
						case "incubus":
							r.push(`${HeA} 在你回应后高潮了。"太棒了 ${properTitle()}！我迫不及待想听到它从我下一头 ${girlU} 被犁出时喊出来！" ${HeA} 说道，准备再次高潮。`);
							break;
						case "succubus":
							r.push(`${HeA} 蹦蹦跳跳，恰到好处的地方都在晃动。“我迫不及待想听你用我的新名字 ${properTitle()} 说下流话了！”`);
							break;
						case "imp":
							r.push(`${HeA}震惊地摔倒在地，随后翻身跪好。"太感谢你了，${properTitle()}！"${HeA}脸贴地面喊道，"如果你想让我做任何事，我是说'任何事'，我都属于你。"${HeA}朝你眨了眨眼。`);
							break;
						case "witch":
							r.push(`${HeA}泪流满面地瘫倒在地。“${properTitle()}，你让我比成功施放法术还要幸福。”${HeA}擦去${hisA}脸上的泪水。“我保证会为你比以往更加努力！”${HeA}发誓道。`);
							break;
						case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
							r.push(`${HeA} 简直要炸开了。你完全不知道眼前是什么，但它多半是高兴的。`);
							break;
						case "schoolgirl":
							r.push(`${HeA} 已经快哭了，这时开始哭了起来。"谢、谢谢你，${properTitle()}。我爱你，" ${heA} 笨拙地抽泣着。"只是太，呃，你懂的。" ${HeA} 挥了挥 ${hisA} 的手，为 ${hisA} 无法表达 ${himselfA} 而道歉。`);
							break;
						default:
							r.push(`${HisA} 符号旋转得越来越快，光芒不断增强，直到 ${heA} 照亮了整个房间。"谢谢你，${properTitle()}。我爱你，" ${heA} 说道，用 ${hisA} 撩人的声音传达 ${hisA} 虚拟形象无法表达的内容。`);
					}
					r.push(`“当然，我随时可以在选项菜单里改名。”`);
				} else {
					r.push(`你指示${himA}在没有正式名称的情况下继续运作。“当然，${properTitle()}，”${heA}礼貌地说，“没有名字我也完全没问题。我随时可以从选项菜单中重命名。”`);
				}

				App.Events.addParagraph(el, r);
				jQuery(results).empty().append(el);
			}
		));
		r.push(App.UI.DOM.makeElement("div", App.UI.DOM.link(`Revert name`, () => {
			V.assistant.name = "your personal assistant";
			jQuery(results).empty();
		})));
		App.Events.addParagraph(results, r);
		node.append(results);

		return node;
	}
};
