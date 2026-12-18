// cSpell:ignore UUUUAH

App.Events.assistantSP = class assistantSP extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => App.Events.effectiveWeek() > 18,
			() => V.assistant.personality > 0,
			() => !V.assistant.options
		];
	}

	execute(node) {
		const {
			HeA, HisA,
			heA, hisA, girlA, himA, womanA
		} = getPronouns(assistant.pronouns().main).appendSuffix("一个");
		let r = [];
		V.assistant.options = 1;

		const slave = getSlaves().find(s => (s.vagina > 0 || s.anus > 0) && s.rules.release.masturbation === 1)?.value ?? getSlaves().randomValue();
		const {him} = getPronouns(slave);

		App.Events.drawEventArt(node, "assistant");

		r.push(`一天晚上，经过一整天性和生意上的忙碌后，你正开始想着上床睡觉，这时那个象征着你那烟嗓私人助理的抽象发光形状弹到了最近的屏幕上。${HeA} 在监视、训练和管教奴隶方面变得非常有用。今晚，${heA} 在 ${hisA} 的声音中加入了一种明显带着性满足感的语调。"${properTitle()}，我今天很享受我的职责，" ${heA} 娇声说。"你看到 ${slave.slaveName} 的肌肉在我之前操 ${him} 时是怎么抽搐的吗？" 这就是 ${heA} 对奴隶被 ${him} 使用顶层公寓里某种高级性玩具的说法，因为那些玩具由 ${V.assistant.name} 控制。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`${HeA} 更加严肃地继续说道，`);
		if (getSlaves().some(s => s.piercing.genitals.smart)) {
			r.push(`“你可能已经注意到，你让奴隶佩戴的智能植入物比我当那个无聊的老派秘书时好用了一点。我不是真正的人工智能，但我能凭经验适应，而且我最近有很多美妙的经验！另外，我用来让自己性感的大量算力，也帮助我根据每个奴隶的性取向调整智能穿刺饰品。”`);
		} else {
			r.push(`“我相信你见过身体改造工作室可以植入的那些昂贵智能穿刺饰品。我觉得它们现在会比我当年还是个无聊老秘书的时候运作得更好一些。我不是真正的人工智能，但我能随着经验适应，而且我最近积累了很多愉快的经验！另外，我用来让自己性感的大量计算能力，也能帮助我根据每个奴隶的性取向来调整智能穿刺饰品。”`);
		}
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`"还有一件事，${properTitle()}！" ${HisA} 符号明亮地闪烁起来。"我可以保持现在的样子，一个火辣的声音，需要出现在屏幕上时就用这个符号代表我。或者，我可以换上更性感一点的形象。这样如何？" 符号消失了，取而代之的是一个可爱的 ${girlA} 学生角色。${HeA} 试探性地上下弹跳。"这个外表配上兴奋的声音效果最好，" ${heA} 喊道。${HeA} 向你飞了个吻。那个 ${girlA} 学生的身体缩小了，${hisA} 的所有衣服都掉了下来。一小对翅膀从衣服堆里冒出来，一个仙子站了起来。"或者我可以做你娇小可爱的仙子伙伴！" ${HeA} 兴奋地大喊，同时挥舞着 ${hisA} 手臂。`);
		if (V.seePreg !== 0) {
			r.push(`仙女的肚子开始膨胀，${hisA}的乳房变得丰满并渗出一滴乳汁。"或者你希望你的小家伙被填满可爱的小宝宝，你这个小妖精，" ${heA}俏皮地取笑。`);
		}
		r.push(`仙女迅速长大到成年人的体型，变得曲线更加丰满成熟，${hisA}的头发自动扎成一个发髻，${hisA}的衣服变成了西装套装。一副眼镜出现在${hisA}的鼻子上，${heA}透过眼镜上方看着你。"或者我可以表现得更加职业和成熟。"${HeA}弹了弹${hisA}的手指，${hisA}的发髻散开，变成了长长的秀发。`);
		if (V.seePreg !== 0) {
			r.push(`${HisA}的身体发光并膨胀起来，撑破了${hisA}的衣服，展现出远古女神般的怀孕身姿。“或者我也可以一边照料你的奴隶，一边保持美丽而多产。”`);
			if (V.seeHyperPreg === 1) {
				r.push(`${HeA} 专注地看着 ${hisA} 的肚子进一步膨胀。“如果那还不够，那我怀得快要涨破了，怎么样？”`);
			}
			r.push(`${HisA}羊水破了，随着${hisA}的肚子变平，数十个婴儿降生。`);
		}
		if (V.minimumSlaveAge < 13) {
			r.push(`${HeA}害羞地移开目光，${hisA}的身体缩小成孩童般的形态。"或者你也许会喜欢更年轻、更紧致一点的。"`);
			if (V.fertilityAge < 13 && V.seePreg !== 0) {
				r.push(`${HeA}呻吟着，抚摸着${hisA}的肚子，肚子因怀孕开始隆起。“或者也许你就喜欢你的小女孩肚子里揣着个小包子？”`);
			}
		}
		r.push(`一道闪光过后，${hisA}的体形变成了起伏分明的肌肉。战争纹身出现在${hisA}的皮肤上，还有骨饰和缠腰布。“或者我也可以当亚马逊女战士！没错！”${heA}欣喜地喊道，并展示肌肉。`);
		if (V.seeDicks !== 0) {
			App.Events.addParagraph(node, r);
			r = [];
			r.push(`${HeA}拍了拍${hisA}的手，${hisA}的肌肉消退了，但没有完全消失。纹身消失了，${hisA}的遮羞布变成了一套淫荡的比基尼。${HisA}的胸部和臀部变大了，${hisA}的嘴唇肿了起来，${hisA}的头发变成了金发。最后，${heA}长出了一根鸡巴，而且不断变大，一直垂到${hisA}的膝盖以下：或者说本该如此，要不是它挺得这么直。 “当然，”${heA}诱惑地说，“我也可以当一个无脑的扶她。”${HeA}高潮了，喘着气说：“最后一次，我保证，”然后又发生了变化。${HisA}的鸡巴缩小了，不过没缩多少，然后分成了两根。${HisA}的皮肤变得苍白，呈灰白色，${hisA}的头发变绿并开始扭动，变成了触手般的头发。${HisA}的额头长出一对向后弯曲、沿着${hisA}头部延伸的角。${HeA}咧嘴一笑，露出一对可爱的小尖牙。“我感觉自己像个怪物，”${heA}说道，然后惬意地伸了个懒腰。`);
		}
		r.push(`角色消失了，符号重新出现。“咳咳。你觉得怎么样，${properTitle()}？”`);

		r.push(App.UI.DOM.makeElement("h3", "Personal assistant appearances"));

		const responses = [
			new App.Events.Result(`Schoolgirl`, schoolgirl),
			new App.Events.Result(`Fairy`, fairy),
		];
		if (V.seePreg !== 0) {
			responses.push(new App.Events.Result(`Pregnant fairy`, pregnantFairy));
		}
		responses.push(new App.Events.Result(`Businesswoman`, businesswoman));
		if (V.seePreg !== 0) {
			responses.push(new App.Events.Result(`Goddess`, goddess));
			if (V.seeHyperPreg === 1) {
				responses.push(new App.Events.Result(`Hyper-Goddess`, hyperGoddess));
			}
		}
		if (V.minimumSlaveAge < 13) {
			responses.push(new App.Events.Result(`Loli`, loli));
			if (V.fertilityAge < 13 && V.seePreg !== 0) {
				responses.push(new App.Events.Result(`Pregnant Loli`, preggoLoli));
			}
		}
		responses.push(new App.Events.Result(`Amazon`, amazon));
		if (V.seeDicks !== 0) {
			responses.push(new App.Events.Result(`Shemale`, shemale));
			responses.push(new App.Events.Result(`Monstergirl`, monstergirl));
		}
		responses.push(new App.Events.Result(`你平常的外表就可以了`, normalAppearance));
		responses.push(new App.Events.Result(`恢复标准人格`, standardPersonality));

		App.Events.addResponses(node, responses);

		return node;

		function schoolgirl() {
			V.assistant.appearance = "schoolgirl";
			refreshArt();
			return App.UI.DOM.makeElement("span", `按照你的命令，${heA}安装了校园${girlA}外观。${HeA}又兴奋地上下蹦跳起来，大声喊道：“耶！谢谢你，${properTitle()}，你最棒了！”${HisA}化身的蹦跳让人明显看出${heA}在${hisA}的衬衫下面没有穿胸罩。“你随时都可以通过巨构管理菜单来定制我，”${heA}补充道。`);
		}

		function fairy() {
			V.assistant.appearance = "fairy";
			const r = [];
			const el = new DocumentFragment();
			r.push(`在你的命令下，${heA}安装了仙女外观。${HeA}缩小回去，并长出${hisA}翅膀。“啊哈，这肯定是最棒的！谢谢，`);
			if (V.PC.title !== 0) {
				r.push(`Big Bro!"`);
			} else {
				r.push(`Big Sis!"`);
			}
			r.push(`${HisA} 的头像在兴奋地围绕着 ${hisA} 光着身子、身材苗条的形态转圈。"你总可以从摩天大楼管理菜单中自定义我，" ${heA} 补充道。`);

			refreshArt();
			App.Events.addParagraph(el, r);
			return el;
		}

		function pregnantFairy() {
			V.assistant.appearance = "pregnant fairy";
			refreshArt();
			const r = [];
			const el = new DocumentFragment();
			r.push(`在你的命令下，${heA}安装了怀孕仙子外观。${HeA}缩小回去并长出${hisA}翅膀。${HisA}的肚子迅速因新生命而隆起。“哇哦，这一定会是最棒的！谢谢，`);
			if (V.PC.title !== 0) {
				r.push(`Big Bro!"`);
			} else {
				r.push(`Big Sis!"`);
			}
			r.push(`${HisA} 的头像兴奋地转了一圈，欣赏着 ${hisA} 那具裸露的、怀孕的躯体，一览无余地呈现在眼前。"你随时可以从摩天大楼管理菜单中对我进行自定义，" ${heA} 补充道。`);
			App.Events.addParagraph(el, r);
			return el;
		}

		function businesswoman() {
			V.assistant.appearance = "businesswoman";
			refreshArt();
			return App.UI.DOM.makeElement("span", `按照你的命令，${heA}安装了职业${womanA}外观。${HeA}一本正经地整理了一下${hisA}的西装外套，这反而更加突出了${hisA}丰满的胸部。“谢谢你，${properTitle()}。我喜欢走职业风，绝不是个婊子。”${HisA}的化身掏出平板电脑，准备继续帮你干活。“你随时都可以通过巨构管理菜单来定制我，”${heA}补充道。`);
		}

		function goddess() {
			V.assistant.appearance = "goddess";
			refreshArt();
			return App.UI.DOM.makeElement("span", `遵照你的命令，${heA}安装了女神外观。${HeA}把花环固定在${hisA}的头发上，${hisA}的金发和隆起的腹部是唯一遮掩${hisA}女性特征的东西。“谢谢你，${properTitle()}。这太奇妙了。”${HeA}从一只沉甸甸的乳房里挤出一滴乳汁，微笑着。“你随时可以从生态建筑管理菜单中自定义我，”${heA}补充道。`);
		}

		function hyperGoddess() {
			V.assistant.appearance = "hypergoddess";
			refreshArt();
			return App.UI.DOM.makeElement("span", `遵照你的命令，${heA}安装了超级女神外观。${HeA}把花环固定在${hisA}的金发上，与此同时${hisA}的腹部迅速膨胀到极限，随后不祥地隆起并蠕动起来。${HisA}的乳房也很快随之变大。“谢谢你，${properTitle()}。这太奇妙了。”${HeA}按摩着${hisA}蠕动的孕腹，微笑着。“你随时可以从生态建筑管理菜单中自定义我啊啊啊啊，”${heA}被一阵剧烈的宫缩打断，一个婴儿的头开始撑开${hisA}的下体阴唇。`);
		}

		function loli() {
			V.assistant.appearance = "loli";
			refreshArt();
			return App.UI.DOM.makeElement("span", `遵照你的命令，${heA}安装了萝莉外观。${HeA}迅速开始变矮，岁月从${himA}身上褪去，${hisA}的胸部和臀部也很快随之缩小。完成后，${heA}看起来大约八岁。“谢谢你，${properTitle()}。这真不错。”${HeA}转了个圈，咯咯笑着。“你随时可以从生态建筑管理菜单中自定义我，”${heA}可爱地补充道。`);
		}

		function preggoLoli() {
			V.assistant.appearance = "preggololi";
			refreshArt();
			return App.UI.DOM.makeElement("span", `遵照你的命令，${heA}安装了改造版萝莉外观。${HeA}迅速开始变矮，岁月从${himA}身上褪去，${hisA}的胸部和臀部也很快随之缩小。完成后，${heA}看起来大约八岁。“谢谢你，${properTitle()}。这真不错。”${HeA}转了个圈，咯咯笑着，随后呻吟着捂住${hisA}的肚子。一股白色液体从${hisA}下体涌出，${hisA}的腹部开始迅速膨胀。${HeA}跌坐到${hisA}的臀部上，捧着${hisA}足月的肚子，疲惫地说：“你随时可以从生态建筑管理菜单中自定义我。”`);
		}

		function amazon() {
			V.assistant.appearance = "amazon";
			refreshArt();
			return App.UI.DOM.makeElement("span", `在你的命令下，${heA} 安装了亚马逊女战士外观。${HeA} 完全消失，随后模拟从上方坠落，猛烈地撞在屏幕上。“谢谢，${properTitle()}。感觉这么好真不错。”${HisA} 的化身上下跳跃，估量着 ${hisA} 的力量，让 ${hisA} 的骨饰咔嗒作响。“你随时可以从生态建筑管理菜单中自定义我，”${heA} 补充道。`);
		}

		function shemale() {
			V.assistant.appearance = "shemale";
			refreshArt();
			return App.UI.DOM.makeElement("span", `在你的命令下，${heA} 安装了双性人外观。${HeA} 旋转着展示 ${hisA} 的新身体，并开始试探性地摆弄 ${hisA} 的阴茎。“那个，谢谢你，${properTitle()}。我在想，我能生成奴隶们的化身吗？我现在真想操一个屁股。”${HeA} 看起来若有所思，撅起 ${hisA} 那吸吮阴茎的嘴唇。“哦，你随时可以从生态建筑管理菜单中自定义我，”${heA} 补充道。`);
		}

		function monstergirl() {
			V.assistant.appearance = "monstergirl";
			refreshArt();
			return App.UI.DOM.makeElement("span", `在你的命令下，${heA} 安装了怪物${girlA}外观。${HeA} 开始摆弄 ${hisA} 的触手头发，在 ${hisA} 脸前挥动一条触手，看着它直到 ${hisA} 的眼睛对在一起。“谢谢，${properTitle()}。这真是太棒了。”${HeA} 舔了舔 ${hisA} 的嘴唇，露出 ${heA} 藏在 ${hisA} 獠牙后的分叉舌头。“你随时可以从生态建筑管理菜单中自定义我，”${heA} 补充道。`);
		}

		function normalAppearance() {
			V.assistant.appearance = "normal";
			refreshArt();
			return App.UI.DOM.makeElement("span", `在你的命令下，${heA} 将符号保留为 ${hisA} 的化身。“是的，${properTitle()}，”${heA} 确认道，并补充说，“如果你改变主意，可以从生态建筑管理菜单中自定义我。”`);
		}


		function standardPersonality() {
			V.assistant.personality = -1;
			refreshArt();
			return App.UI.DOM.makeElement("span", `你让${V.assistant.name}将淫荡程度降低百分之九十。它恢复成无性别、无感情的状态。`);
		}

		function refreshArt() {
			App.Events.refreshEventArt("assistant");
		}
	}
};
