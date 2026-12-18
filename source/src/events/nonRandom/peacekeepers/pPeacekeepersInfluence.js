App.Events.PPeacekeepersInfluence = class PPeacekeepersInfluence extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.peacekeepers.state === 3 && V.peacekeepers.strength >= 50,
			() => V.peacekeepers.influenceAnnounced === 0,
		];
	}

	execute(node) {
		V.nextButton = "Continue";

		V.peacekeepers.influenceAnnounced = 1;

		App.Events.addParagraph(node, [`${V.peacekeepers.generalName} 将军已成功宣布脱离其母国独立。那个国家招募、训练并指挥了他以及他麾下所有的男女军人，但随后却派他去一个饱受战争蹂躏的地区维持和平，未能给予他所需的支持；而当他们愿意提供的支持所付出的代价超过了旧世界尚存的微弱政治意愿所能承受的限度时，又试图将他撤回。事实上，对 ${V.peacekeepers.generalName} 将军和他的部队来说，从维和部队到政府只有半步之遥。他们已经是该地区唯一的公共秩序来源。`]);
		let r = [];
		r.push(`You provided money to General ${V.peacekeepers.generalName} to help him through this difficult time of transition, making him an investment of yours. That investment has already shown a small return; the first regular tribute of slaves arrived this week, free of charge. General ${V.peacekeepers.generalName} 似乎决心妥善偿还他的债务，他给你送来了上好的货色——健康的仆役，随时可以`);
		if (V.menials) {
			r.push(`work${(sweatshopCount() > 0) ? `. 他们'已经在${V.arcologies[0].name}里辛勤劳作's sweatshops` : ``}.`);
		} else {
			r.push(`resale.`);
		}
		r.push(`更妙的是，看来你可以永远持续收到类似的货船。生活在一个小国废墟中的受压迫者人数，甚至让自由城对奴隶的胃口都相形见绌。`);

		App.Events.addParagraph(node, r);
		r = [];

		r.push(`当你在桌前审阅来自该地区的情报时，`);
		if (V.assistant.personality > 0) {
			const {
				HeA, HisA,
				heA, hisA, himA, girlA, himselfA, womanA, loliA
			} = getPronouns(assistant.pronouns().main).appendSuffix("一个");
			r.push(`${V.assistant.name} 的头像弹了出来。`);
			switch (V.assistant.appearance) {
				case "monstergirl":
					r.push(`小怪物 ${girlA} 摆弄着 ${hisA} 的触手头发，直到你把注意力放到 ${himA} 身上。当 ${heA} 看到 ${heA} 吸引了你的注意时，${heA} 朝你扭动 ${hisA} 的臀部，并冲你眨了眨眼。`);
					break;
				case "shemale":
					r.push(`那个性感的小跨性别者跳了出来，字面上就是如此，他向上弹起，以一种让${hisA}的乳房荒谬地晃动，同时让${hisA}的阴茎湿漉漉地拍打在${hisA}的肚子上的方式弹跳。`);
					break;
				case "schoolgirl":
					r.push(`那个风骚的小学校 ${girlA} 突然出现，字面上地跳起来，剧烈地向上弹动，以至于 ${hisA} 的裙子飞起，暴露了一切。${HeA} 嘻嘻地把它翻回去。`);
					break;
				case "goddess":
					r.push(`美丽而身怀六甲的女神伴随着${hisA}惯常的灿烂金光现身，并用柔软的手轻轻抚平${hisA}的一缕长发，直到${heA}引起你的注意。`);
					break;
				case "businesswoman":
					r.push(`堆叠的商人在${womanA}处紧贴着一个平板，依偎在${hisA}宽大的胸脯上，挤压出${hisA}的凹陷，表明${heA}有重要的信息要告诉你。`);
					break;
				case "amazon":
					r.push(`凶猛的小战士${womanA}挺直身子站着，肌肉发达得很可爱，还满是自命不凡的样子，仿佛${heA}有什么${heA}想分享的。`);
					break;
				case "fairy":
					r.push(`小仙女出现在你的桌子上，一边乱挥乱舞，一边让 ${hisA} 的身体亮起来。${HeA} 弯下腰，开始朝你拍打 ${hisA} 的屁股并咯咯发笑。${HisA} 的拍打变成了揉捏，${heA} 渐渐沉迷于猥亵 ${hisA} 自己的屁股。你清了清嗓子，${heA} 从 ${hisA} 双腿之间倒着看过去，发现 ${heA} 终于引起了你的注意。`);
					break;
				case "pregnant fairy":
					r.push(`小仙女出现在你的桌子上，朝你倾身，把 ${hisA} 的双乳挤在一起，炫耀 ${hisA} 的乳沟。你完全没有注意到 ${himA}。${HeA} 又试了一次，转过身弯下腰，一边回头看你一边摇晃 ${hisA} 的屁股。然而 ${heA} 还是没能引起你的注意。${heA} 有些挫败，坐到桌上，张开 ${hisA} 的双腿，展示 ${hisA} 的阴部。${heA} 从 ${hisA} 隆起的肚子上方探出头，发现你甚至没有在看 ${himA}。${HisA} 娇小的身体实在太小，无法引起你的注意。过了好几分钟你才注意到 ${himA} 正坐在书桌上，交叉着 ${hisA} 的双臂，别过头撅着嘴。`);
					break;
				case "hypergoddess":
					r.push(`美丽而腹部硕大隆起的女神在${hisA}惯常的灿烂金光中出现，温柔地安抚${hisA}躁动不安的腹中生命，直到${heA}吸引了你的注意。`);
					break;
				case "loli":
					r.push(`可爱的小${loliA}冒了出来——真的是蹦跳着一次次向上弹起，直到${heA}完全确定${heA}已经引起了你的注意。`);
					break;
				case "preggololi":
					r.push(`淫荡的小 ${loliA} 弯着腰出现，朝你露出 ${hisA} 怀孕的阴部。${HeA} 咯咯笑着直起身来，因为 ${heA} 已经十分确定你给了 ${hisA} 湿润的阴缝足够的关注。`);
					break;
				case "angel":
					r.push(`美丽的天使在${hisA}惯常的明亮白光中现身，轻轻将${hisA}翅膀收拢在${himA}身后，同时${heA}耐心地等待你的关注。`);
					break;
				case "cherub":
					r.push(`可爱的小天使出现在${hisA}惯常的耀眼白光中，扑扇着翅膀盘旋，直到${heA}成功引起你的注意。`);
					break;
				case "incubus":
					r.push(`那个阴茎巨大的性恶魔出现了，向上弹跳着，使${hisA}的勃起阴茎沿着${hisA}的腹部滑动。刺激刚刚好，${heA}在你桌前发出淫秽的呻吟，射出一大团精液；${heA}知道如何引起你的注意。`);
					break;
				case "succubus":
					r.push(`这个 slutty 的小性恶魔出现了。`);
					switch (V.assistant.fsAppearance) {
						case "paternalist":
							r.push(`"${V.PC.slaveName}，你能帮我拉一下这条拉链吗？"`);
							break;
						case "degradationist":
							r.push(`"${V.PC.slaveName}，你觉得这些穿孔怎么样？"`);
							break;
						case "physical idealist":
							r.push(`“${V.PC.slaveName}，我打赌我能举起这个！”`);
							break;
						case "hedonistic decadence":
							r.push(`“${V.PC.slaveName}，我脸上有食物吗？”`);
							break;
						case "repopulation focus":
							r.push(`“${V.PC.slaveName}，我破水了。”`);
							break;
						case "gender radicalist":
							r.push(`“${V.PC.slaveName}，你觉得`);
							if (V.arcologies[0].FSGenderRadicalistLawFuta === 3) {
								r.push(`我的屁股还能更大吗？"`);
							} else {
								r.push(`这套衣服让我看起来太女孩子气了吗？"`);
							}
							break;
						case "gender fundamentalist":
							r.push(`“${V.PC.slaveName}，我会是个好母亲吗？”`);
							break;
						case "asset expansionist":
							r.push(`"${V.PC.slaveName}，我觉得我的乳房变小了，你觉得呢？"`);
							break;
						case "transformation fetishist":
							r.push(`"${V.PC.slaveName}，你觉得这些植入物装在我身上会是什么样子？"`);
							break;
						case "pastoralist":
							r.push(`“哦，${V.PC.slaveName}，我积了好多。你能帮我一把吗？”`);
							break;
						case "slimness enthusiast":
							r.push(`"${V.PC.slaveName}，做`);
							if (V.arcologies[0].FSSlimnessEnthusiastLaw === 1) {
								r.push(`这些在你看来更大？"`);
							} else {
								r.push(`你觉得它们变大了？"`);
							}
							break;
						case "slave professionalism":
							r.push(`"嘿 ${V.PC.slaveName}，什么东西又长又硬时最有用？当然是教育啦！"`);
							break;
						case "petite admiration":
							r.push(`“${V.PC.slaveName}，我觉得我长高了一点。”`);
							break;
						case "statuesque glorification":
							r.push(`"${V.PC.slaveName}，这双高跟鞋够高吗？"`);
							break;
						default: r.push(`${HeA} 因强烈的高潮痉挛，并大声淫秽地呻吟。`);
					}
					r.push(`${HeA} 深谙如何引起你的注意。`);
					break;
				case "imp":
					r.push(`那个伤风败俗的小鬼飞入视野，急切地盯着你，仿佛${heA}有什么劲爆的八卦要告诉你。`);
					break;
				case "witch":
					r.push(`可爱的小女巫冒了出来，随后红着脸脱下衣服。一条给你的重要信息潦草地写在${hisA}的皮肤上。`);
					break;
				case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
					r.push(`你的变形助理从你桌子上的裂缝里冒出来，${hisA}肚子被什么东西撑得鼓鼓的。${HeA}弯下腰为你推出信息，尽管你不确定是怎么做到的。`);
					break;
				default:
					r.push(`圆形标志明亮地脉动着，这是 ${hisA} 用来表示 ${heA} 有重要信息要告知你的方式。`);
			}
			r.push(`“${V.peacekeepers.generalName}将军的男男女女都在使用性奴隶，” ${heA} 报告说，并调出大量监控数据来支持 ${hisA} 的说法。“起初这并非官方行为，”`);
			switch (V.assistant.appearance) {
				case "monstergirl":
					r.push(`不过是手里有武器的人在干那些掌权者对他人干的事，"${heA}赞许地解释道，露出${hisA}的獠牙。`);
					break;
				case "shemale":
					r.push(`“只是些热衷的男生把他们的阴茎插进本地女孩的体内，”${heA}解释道，一边公开地手淫。`);
					break;
				case "schoolgirl":
					r.push(`只是男孩们和当地女孩们发泄发泄，" ${heA}恶狠狠地说。`);
					break;
				case "goddess":
					r.push(`正是几千年来手握武器的男人对当地人所做的事，"${heA}解释道。`);
					break;
				case "businesswoman":
					r.push(`“在平民区域承受巨大压力的士兵出现这种行为很正常，”${heA} 解释道，语气隐约对这种如此不文明的事表示不赞成。`);
					break;
				case "amazon":
					r.push(`只是战士们和当地姑娘们放松发泄而已，”${heA}解释道，听起来像世界上最自然不过的事。`);
					break;
				case "fairy":
					r.push(`只是一些男孩女孩在做室内运动——床上的那种，" ${heA}解释道。`);
					break;
				case "pregnant fairy":
					r.push(`“只是几个家伙在跟那些大姑娘玩罢了，”${heA}解释道，不知为何听起来有些恼火。`);
					break;
				case "hypergoddess":
					r.push(`我敢说，只是那些男孩想确保有人继承他们的衣钵，"${heA}满怀希望地说。`);
					break;
				case "loli":
					r.push(`只是摔跤和跳舞，” ${hisA} 的天真透过 ${hisA} 的解释流露出来。`);
					break;
				case "preggololi":
					r.push(`只是那些家伙在享用一些水灵的年轻姑娘，" ${heA}带着一丝嫉妒说道。`);
					break;
				case "angel":
					r.push(`“不过是强者毫不顾及地拿走自己想要的东西，” ${heA} 叹了口气，语气中对这种粗野行径颇为不满。`);
					break;
				case "cherub":
					r.push(`“仅仅是满足一己欲望罢了，”${heA}失望地说道。`);
					break;
				case "incubus":
					r.push(`“只是男人享受新的洞穴，” ${heA} 解释道，公开地自慰。`);
					break;
				case "succubus":
					r.push(`"只是些诱惑者在做她们该做的事，" ${heA} 解释道，公开地自慰。`);
					break;
				case "imp":
					r.push(`只是胜利者在享用战利品，" ${heA}说道，${hisA}的声音里带着一丝兴奋。`);
					break;
				case "witch":
					r.push(`只是士兵们在辛苦一天后放松，" ${heA} 解释道。`);
					break;
				case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
					r.push(`不过是征服者在享用属于他们的东西，" ${heA} 解释道，说得仿佛这是天经地义的事。`);
					break;
				default:
					r.push(`这只是平民区里极度紧张的部队的常见行为，" ${heA}解释道。`);
			}
			r.push(`“但这种事已经蔓延开来，随着他们获得独立，${V.peacekeepers.generalName}将军决定通过为他的部队设立官方奴隶妓院来加以控制。<span class="yellow">负责为这些妓院安排人员的军官没有足够的钱支付自由城市的价格，但我已经把他加入了标准奴隶销售界面。</span>以${V.peacekeepers.generalName}将军的人负担得起的价格向他出售性奴隶，会让他们更接近${V.arcologies[0].name}。”`);
			switch (V.assistant.appearance) {
				case "monstergirl":
					r.push(`${HeA} 挥舞着 ${hisA} 的阴茎，意味深长地说道："卖给他们一个特别明显、有价值的女孩，甚至可能影响他们的品味。想象一下，通过提供技艺高超的妓女，来操控整个军队。" ${HeA} �顫抖着。`);
					break;
				case "shemale":
					r.push(`${HeA} 意味深长地撸动着 ${hisA} 的鸡巴。“哦，而且如果向他们出售独特又有价值的女孩，这甚至能发展成一个固定的市场。我们完全应该让他们对肛交婊子上瘾。” 为了让 ${hisA} 的意思一清二楚，${heA} 撅起 ${hisA} 屁股，眨动着 ${hisA} 淫荡的小肛门。`);
					break;
				case "schoolgirl":
					r.push(`${HeA}展示${hisA}的乳房，仿佛是在一个欣赏的观众面前。"如果我们卖掉这些 hotties，他们会更加习惯我们，" ${heA}调皮地说。"让他们习惯于Free Cities的女孩经常吸他们的阴茎！"`);
					break;
				case "goddess":
					r.push(`${HeA}抚摸着${hisA}的孕肚。"如果我们卖给他们一些我们最好的奴隶，我相信她们的品德会赢得${V.peacekeepers.generalName}将军手下的男女们的心，"${heA}自信地说。"这就像把我自己的一些人送出去爱他们每一个人。"`);
					break;
				case "businesswoman":
					r.push(`${HeA} 为 ${himselfA} 扇着风，想到这些可能性不禁脸红了。“想想看，如果一开始就给她们送去最优质的货品来树立品牌，她们可能会发展成一个稳定且有利可图的性奴隶市场，” ${heA} 声音沙哑地说道，随后达到了高潮。`);
					break;
				case "amazon":
					r.push(`${HeA} 展现 ${hisA} 的肌肉，将 ${hisA} 的手臂交叉在 ${hisA} 宽大的胸部下方，认真地感受着 ${hisA} 自己的二头肌。"卖给他们优质的货物，一定会让他们更加喜欢我们，我敢打赌，"${heA} 说道。"在篝火旁分享一个漂亮的妓女，是交朋友的好方法！"`);
					break;
				case "fairy":
					r.push(`${HeA} 又把手伸到 ${himselfA} 身后，开始摸 ${hisA} 的屁股。“要是卖给他们几个超级可爱的姑娘，他们肯定会爱死我们的！”${heA} 咯咯笑着，${heA} 则玩笑般地拍了 ${himselfA} 一下。`);
					break;
				case "pregnant fairy":
					r.push(`既然 ${heA} 现在吸引了你的注意，${heA} 慢慢张开 ${hisA} 的双腿，又一次亮出了 ${hisA} 的阴部。看到你这次饶有兴致地注视着，${hisA} 的脸上悄悄浮现出一丝微笑。“要是卖给他们一些我们更漂亮的姑娘，他们肯定会对我们热络起来的。”`);
					break;
				case "hypergoddess":
					r.push(`${HeA}抚摸着${hisA}的孕肚。“如果我们卖给他们一些有生育能力的奴隶，我相信她们日渐隆起的肚子会让他们逐渐依赖我们，”${heA}自信地说，“或者至少以后会带来更多奴隶。”`);
					break;
				case "loli":
					r.push(`${HeA} 兴奋地拍手。“如果我们把新朋友卖给他们，他们就会从新朋友那里听说自由城市有多好，也想成为我们的朋友！”${heA} 满怀希望地说，渴望见到所有来到生态建筑的新来者。`);
					break;
				case "preggololi":
					r.push(`${HeA}兴奋地拍手。“我不知道他们对萝莉怎么看，但卖给他们几个可爱的小女奴肯定能让他们对我们热络起来，”${heA}说着，拍了拍${hisA}的肚子。“而且，我敢肯定，一旦你把她们驯服，他们会喜欢她们有多紧、多有活力！”`);
					break;
				case "angel":
					r.push(`${HeA} 紧张地绞着一只翅膀。“如果我们把好女孩送给她们，把她们送走反而会害了她们。但如果不送，我们又怎么能确定她们现有的女孩会得到妥善照料？我们确实需要把我们的方式教给她们，”${heA} 总结道。`);
					break;
				case "cherub":
					r.push(`${HeA}着陆后陷入深思。“我们得在他们被误导之前向他们展示正确的道路。我们最优秀的一些女孩应该帮助把他们转化到我们的方式上来！”`);
					break;
				case "incubus":
					r.push(`${HeA}意味深长地抚摸着${hisA}的阴茎。"哦，而且如果她们被卖为性感独特的女孩，甚至可能发展成一个常规市场。我们一定要让她们沉迷于强奸。" ${HeA}做出几次推挤的动作。`);
					break;
				case "succubus":
					r.push(`${HeA} 指着 ${hisA} 的阴部意味深长地说。"哦，而且如果她们是独特而性感的姑娘，甚至可能发展成一个常规市场。这意味着你赚更多的钱，而我面临的竞争也更少。" ${HeA} 挑了挑眉。`);
					break;
				case "imp":
					r.push(`${HeA}将${hisA}的拳头插入${hisA}的掌心。"我们应该卖那些性感但未被打破的女孩。这样她们就能学会如何将奴隶打造成合适的性玩具！" ${HeA}一想到这个就因高潮而颤抖。`);
					break;
				case "witch":
					r.push(`${HeA} runs ${hisA} hat through ${hisA} hands. "If we sell them skilled girls, they'll grow closer to us. But we have to be careful not to send them klutzes like me; 并非人人都觉得那很可爱。" ${HeA} 花时间修补裂口 ${heA} accidentally tore in ${hisA} hat's brim.`);
					break;
				case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
					r.push(`${HeA} 深深地思索着。“我们可以把最忠诚的女孩卖给他们。她们自然会把他们引回我们这里。然后他们就是我们的人了，随我们处置，”${heA} 狡黠地笑着说。`);
					break;
				default:
					r.push(`${HisA}符号快速连续地变换成脉动的淫秽形状，表示着弧光城一些较好的性奴品种。“如果能卖给他们好货，他们可能会成为可靠的市场，”${heA}断言道。`);
			}
		} else {
			r.push(`你的私人助理出现，似乎要提出建议。“我已整理好${V.peacekeepers.generalName}将军部队使用非官方性奴的数据，”它汇报道。“尽管他的部队战备程度很高，但慰安妇的使用似乎已变得普遍。将军一如既往地以接受新现状来应对，并正在设立娱乐中心，以确保这种做法不会造成混乱。他的一名军官被指派获取合适的性奴，但没有足够资源支付自由城市的价格。<span class="yellow">这名采购军官可能会通过标准奴隶交易界面显示为奴隶买家。</span>通过向他们出售高品质奴隶，或许有可能影响他们。”`);
		}
		App.Events.addParagraph(node, r);
	}
};
