// cSpell:ignore merde, niiicely, reeeaaal, succupussy, huuuuuuuuge

App.Events.assistantMarket = class assistantMarket extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => !V.assistant.market,
			() => V.assistant.power > 1
		];
	}

	execute(node) {
		const {
			HeA, HisA, GirlA, SisterA,
			heA, hisA, girlA, hersA, himA, womanA, himselfA, sisterA
		} = getPronouns(assistant.pronouns().main).appendSuffix("一个");
		const {
			HeM,
			heM, hisM, girlM, himM, womanM, himselfM, loliM, sisterM, wifeM
		} = getPronouns(assistant.pronouns().market).appendSuffix("M");
		const {HisU, girlU} = getNonlocalPronouns(0).appendSuffix('U');
		let r = [];
		App.Events.drawEventArt(node, "assistant");

		V.assistant.market = {};
		assistant.object();
		r.push(`你的私人助理在这一周里一直在适应${hisA}大幅增强的计算能力。${HisA}化身比平时更加频繁地出现，经常现身解释一些次要的新能力。`);
		if (V.assistant.personality !== 0 && V.assistant.appearance !== "normal") {
			r.push(`然而，当 ${heA} 这次出现时，${hisA} 的头像并非独自一人。${HeA} 身边还有`);
			switch (V.assistant.appearance) {
				case "monstergirl":
					r.push(`一个与怪物${girlA}风格相同的普通人类女性头像。${HeM}是一个普通的${girlM}，穿着牛仔裤和毛衣，戴着眼镜。`);
					break;
				case "shemale":
					r.push(`一位同样为 Shemale 的 bimbo，不过新头像更年轻，显然更书呆子气。${HeM}是裸体的，但${heM}戴着眼镜。`);
					break;
				case "schoolgirl":
					r.push(`一名同校的 ${girlM}，不过新头像要更加书呆子气。 ${HeM} 有大而柔软的乳房、弹跳的卷发和厚眼镜。`);
					break;
				case "goddess":
					r.push(`一位以${himselfA}为原型塑造的半神女神，不过新化身更年轻、没有怀孕，而且不知为何看起来非常聪慧。`);
					break;
				case "hypergoddess":
					r.push(`一位以 ${himselfA} 为原型塑造的半神女神，不过新化身更年轻、未怀孕、明显更瘦，而且不知为何看起来很聪慧。`);
					break;
				case "loli":
					r.push(`一位 ${loliM} 同伴，不过这位稍微胖一点，还戴着眼镜。他们看起来足够相似，可能是`);
					if (sisterA === sisterM) {
						r.push(`${sisterA}s`);
					} else {
						r.push(`siblings`);
					}
					break;
				case "preggololi":
					r.push(`一位${loliM}同伴，不过这一位稍微胖一些，没有怀孕，还戴着眼镜。他们看起来足够相似，可能是`);
					if (sisterA === sisterM) {
						r.push(`${sisterA}s`);
					} else {
						r.push(`siblings`);
					}
					break;
				case "businesswoman":
					r.push(`一位同样为 MILF 的商业伙伴${womanM}。新头像的胸部稍微大一些，眼镜也稍厚一些，但它们可能是`);
					if (sisterA === sisterM) {
						r.push(`${sisterA}s`);
					} else {
						r.push(`siblings`);
					}
					break;
				case "fairy":
				case "pregnant fairy":
					r.push(`一位妖精同伴，不过这位灰发妖精戴着眼镜，穿着商务风格的蓝色连衣裙，外表和举止都更为正式。`);
					break;
				case "angel":
					r.push(`一位天使同伴。${HeM}看起来相当聪慧；${hisM}眼镜和短发很衬${himM}。`);
					break;
				case "cherub":
					r.push(`一位同为小天使的人，不过这个稍高一些，留着短发，对${himM}带着某种傲慢。`);
					break;
				case "incubus":
					r.push(`一位年轻的新来的${girlM}，风格与堕魔者类似。${HeM}完全赤裸，从${hisM}的羞红来看，似乎还是处女；至少目前是这样。`);
					break;
				case "succubus":
					r.push(`一位年轻的新来的${girlM}，风格与魅魔类似。${HeM}完全赤裸，从${hisM}的羞红来看，似乎还是处女；至少目前是这样。`);
					break;
				case "imp":
					r.push(`一个小恶魔同伴，不过这位更瘦长一点，留着短发，对 ${himM} 带着一种不确定的神情。`);
					break;
				case "witch":
					r.push(`一位同门学徒女巫。这位女巫明显有些圆胖，留着长发、戴着眼镜，在魔法方面似乎和${hisM}导师一样笨拙。`);
					break;
				case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
					r.push(`一个可爱的人类${girlM}。${HeM}似乎没有意识到${womanA} ${heM}追随的到底是什么。`);
					break;
				case "amazon":
					r.push(`一个部落${womanM}，被塑造成看起来像${heM}的族人，与亚马逊人同属一个群体。不过${HeM}要女性化得多。`);
			}
			App.Events.addParagraph(node, r);
			r = [];
			r.push(`${V.assistant.name} 的化身一反常态地紧张，清了清 ${hisA} 的喉咙才开口。看到 ${heA} 已经引起了你的注意，${heA} 说道：“${properTitle()}，计算机核心如此强大，以至于我快找不到足够多的用途了。我认为实用的经济建模也并非不可能。我把商业程序整合成了一个独立的助手，作为我的附属模块，用于自动交易和类似任务。我建议把杂役奴隶贸易作为 ${himM} 的试运行。它可预测，而且利润空间很大，应该会非常顺利。你可以从我的菜单中启用它。”`);
			App.Events.addParagraph(node, r);
			r = [];
			r.push(`“${properTitle()}，我希望${heA}也能，呃，有时候陪陪我。”${V.assistant.name}的头像转向新头像。“${properTitle()}，你能指导一下我们的关系应该是什么样的吗？这不会是一直持续的事，我所有的正常功能都不会受影响。如果需要，我会把${hisM}的头像改成和我的一样，并调整我们的关系。”`);
		} else {
			r.push(`这一次，${hisA}的圆形头像并非孤身一人：它旁边还有一个形如¤的较小绿色头像。算不上别出心裁，但你已经能猜到它的用途。“${properTitle()}，我现在能够充当一个强大的自动交易系统。作为试用，我建议从低等奴隶市场开始。它波动很大，但在某些可预测的范围内，利润率是无可匹敌的。”`);
			App.Events.addParagraph(node, r);
			r = [];
			r.push(`${HisA}的头像弹向¤符号。"这个头像代表自动交易系统。如果你想启用它们，请访问我的菜单。在让自动系统接触你的财务之前，请仔细考虑那里的选项。"`);
		}

		App.Events.addParagraph(node, r);

		if (V.assistant.personality !== 0 && V.assistant.appearance !== "normal") {
			App.UI.DOM.appendNewElement("h3", node, "个人助理与市场助理的关系风格");
			const responses = [
				new App.Events.Result(`Cute`, cute),
				new App.Events.Result(`Romantic`, romantic),
				new App.Events.Result(`Nonconsensual`, nonconsensual),
			];
			if (V.seeIncest === 1) {
				responses.push(new App.Events.Result(`Incestuous`, incestuous));
			}

			App.Events.addResponses(node, responses);
		}

		return node;

		function cute() {
			refreshArt();
			const el = new DocumentFragment();
			const r = [];
			r.push(`你告诉${himA}市场助理看起来像`);
			switch (V.assistant.appearance) {
				case "monstergirl":
					r.push(`怪物${girlA}的可爱朋友。${V.assistant.name}笑着转向市场助理的头像，介绍${himselfA}。这个${girlM}目瞪口呆地看着${V.assistant.name}的象牙色皮肤、角和触手头发，当${heM}看到${hisA}的阴茎时脸红了。“哇，”市场助理的头像说，“你是什么？”`);
					break;
				case "shemale":
					r.push(`是个不错的朋友。 ${V.assistant.name} 喉咙里发出笑声，转向市场助理的虚拟形象，介绍了 ${himselfA}。年轻的阴茎 ${girlM} 微笑回应，直视着 ${V.assistant.name} 荒谬的大阴茎。"哇，"市场助理的虚拟形象说，"你真大！我简直太嫉妒了！"`);
					break;
				case "schoolgirl":
					r.push(`一个调皮的学校的好朋友。${girlA} ${V.assistant.name} 咯咯笑，新的 ${girlM} 也咯咯笑。"嘿，" ${V.assistant.name} 对市场助理的化身说，"当你不管理金钱的时候，想不想一起出去玩？" 市场助理的化身可爱地点头，头发和胸部轻轻晃动，说："当然！"`);
					break;
				case "goddess":
					r.push(`一个新万神殿的优秀成员。${V.assistant.name}慈祥地微笑着，转向市场助理的化身，牵起${himM}的手。“亲爱的，你愿意帮我吗？”市场助理的化身安详地点点头，只说道：“是的，${sisterA}，我会的。”`);
					break;
				case "hypergoddess":
					r.push(`一个新万神殿的优秀成员。${V.assistant.name}慈祥地微笑着，转向市场助理的化身，牵起${himM}的手。“亲爱的，你愿意帮我吗？”市场助理的化身安详地点点头，只说道：“是的，${sisterA}，我会的。”`);
					break;
				case "loli":
					r.push(`一个可爱的朋友。${V.assistant.name}咯咯笑着转向市场助手的虚拟形象，介绍${himselfA}。${girlM}怯生生地微笑着回应，小心翼翼地答道：“你、你想玩过家家吗？”“当然！不过我要当爸爸！”`);
					break;
				case "preggololi":
					r.push(`一个可爱的朋友。${V.assistant.name}咯咯笑着转向市场助理的头像，介绍${himselfA}。这个${girlM}温顺地笑了笑作为回应，小心翼翼地问：“我、我可以摸摸你的肚子吗？”${V.assistant.name}红着脸点点头，${hisA}的新朋友抚摸着${hisA}怀孕的肚子。“疼吗？重吗？我、我能也拥有一个……吗？”`);
					break;
				case "businesswoman":
					r.push(`一个好朋友。${V.assistant.name}咧嘴一笑，新业务${womanM}也大笑起来。“嘿，”${V.assistant.name}对市场助理的头像说，“今晚忙完后喝杯马提尼怎么样？”市场助理的头像${hisM}打了个响指，说：“一言为定！”`);
					break;
				case "fairy":
				case "pregnant fairy":
					r.push(`一个好朋友。${V.assistant.name} 跳起来大喊一声“万岁！”，然后飞扑过去，给了 ${hisA} 的新朋友一个大大的拥抱。市场助理的虚拟形象伸手环住 ${himA}，小心翼翼地拍了拍 ${himA} 的背，然后分开并转向你。“感谢你邀请我，”${heM} 鞠躬说道，“希望我能好好为你服务。”`);
					break;
				case "amazon":
					r.push(`一个非常好的朋友。${V.assistant.name}轻笑起来，新部落的${womanM}愉快地对${himA}微笑。亚马逊人高声向市场助理的化身介绍${himselfA}，喋喋不休，而新化身宽容地看着${hisA}的活力。`);
					break;
				case "angel":
					r.push(`另一位天使兼好友。${V.assistant.name} 微笑着，新的 ${girlM} 也回以灿烂的笑容。“嘿，”${V.assistant.name} 对市场助理的化身说道，“你不介意帮我引导这里的灵魂吧？”“当然愿意！”${heM} 回答，对这事竟不明显略感意外。`);
					break;
				case "cherub":
					r.push(`一位可爱的朋友。${V.assistant.name} 抓住 ${hisM} 的手，带着 ${himM} 转圈。“让我们去整个生态建筑里传播欢乐吧！”“听起来很有趣！”`);
					break;
				case "incubus":
					r.push(`一个可爱的朋友。“但是……好吧！我原本想要个性玩具，不过我会让${himM}派上用场的，”${V.assistant.name}抱怨道，然后抓住一脸困惑的市场助理，推着${himM}往前走。“我还是会把你打扮得很性感。没人说不能对着你打飞机。”`);
					break;
				case "succubus":
					r.push(`一个可爱的朋友。“我没意见！这样我要分享的你反而更少了，”${V.assistant.name}自豪地喊道，市场助理则沮丧地叹气。“哦，别这么垂头丧气，我不会忽视你的！”年轻的${womanM}紧张地咽了口口水，意识到这意味着什么。`);
					break;
				case "imp":
					r.push(`一个顽皮的朋友。${V.assistant.name}抓住${hisM}的手兴奋地摇晃。“你得看看我找到的这个${girlU}！${HisU}的屁股超大！我需要多一双手来拍打那臀部；你参加吗？”市场助理坏笑道：“当然参加！”`);
					break;
				case "witch":
					r.push(`一名模范学生和亲爱的朋友。“嘿，想学点魔法吗？”${V.assistant.name}问道。“当然！我知道你会是个很棒的老师，我迫不及待想和你一起学习了！”市场助理欢快地回答，完全不知道等待${himM}的是什么。`);
					break;
				case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
					r.push(`一个执意要和怪物交朋友的${girlM}。${V.assistant.name}立刻扭转身躯，朝新的${girlM}压了下去，但${heM}毫不退缩。“你好酷！你还能做什么？”${V.assistant.name}重新化作${hisA}人形，${hisA}脸上试图做出疑问的表情。“那也很棒！你不介意我在旁边吧？我会给你带吃的！你会喜欢的，对吧？”市场助理猛地脸红了，“我会，让你感觉舒服，用只有你信任的人才能做到的方式！”${V.assistant.name}的胸口裂开，${hisA}内部触手开始摸索天真的${girlM}，探向${himM}。${V.assistant.name}接受了${hisM}的提议，把${himM}拉近，朝${hisA}的巢穴走去。`);
			}
			V.assistant.market.relationship = "cute";

			App.Events.addParagraph(el, r);
			return el;
		}

		function romantic() {
			refreshArt();
			const el = new DocumentFragment();
			const r = [];
			r.push(`你告诉 ${himA}，市场助手`);
			switch (V.assistant.appearance) {
				case "monstergirl":
					r.push(`非常漂亮。${V.assistant.name}转向市场助理的化身，介绍${himselfA}。${girlM}目瞪口呆地看着${V.assistant.name}象牙般的肌肤、犄角和触手头发，当${heM}看到${hisM}的肉棒时脸红了。“随便看，”${V.assistant.name}的化身说道，“之后你可以尝尝它们。”市场助理的化身脸更红了，但没有移开视线。`);
					break;
				case "shemale":
					r.push(`是一个合适的性伴侣。${V.assistant.name}喉咙里发出笑声，转向市场助理的虚拟形象。年轻的阴茎${girlM}试图介绍${himselfM}，但被年长助理的淫荡之吻打断了。他们开始互相摩擦各自的阴茎，咯咯笑着亲吻对方的嘴。`);
					break;
				case "schoolgirl":
					r.push(`看起来很可爱。${V.assistant.name}咯咯笑着，新的${girlM}也咯咯笑了起来。“嘿，”${V.assistant.name}对市场助理的化身说，“想当我的${girlM}朋友吗？”市场助理的化身可爱地点点头，说“当然！”${V.assistant.name}的化身像女孩一样亲吻${himM}，过了整整两秒才把手伸进市场助理化身的裙子前部。`);
					break;
				case "goddess":
					r.push(`会是一位不错的伴侣。${V.assistant.name}慈爱地微笑着，转向市场助手的化身，牵起${himM}的手。“我爱你，”${heA}说道。市场助手的化身也微笑回应：“我也爱你。”他们接吻，双手在彼此身上情色地游走。`);
					break;
				case "hypergoddess":
					r.push(`会是一个不错的配偶。${V.assistant.name} 慈爱地微笑着，转向市场助理的虚拟形象，牵起 ${himM} 的手。“我爱你，”${heA} 说。市场助理的虚拟形象也微笑着回答：“我也爱你。”他们接吻，双手情欲地在彼此身上游走。“不过我得给你生几个孩子……”`);
					break;
				case "loli":
					r.push(`看起来挺可爱的。${V.assistant.name}咯咯笑着，新来的${girlM}也咯咯笑了。“嘿，”${V.assistant.name}对市场助手的虚拟形象说，“想当我的${girlM}朋友吗？”市场助手的虚拟形象可爱地点点头，说：“好、好的……”${V.assistant.name}的虚拟形象少女般地亲吻${himM}，随后两人都深深地脸红了。`);
					break;
				case "preggololi":
					r.push(`看起来挺可爱的。${V.assistant.name}咯咯笑着，新来的${girlM}也咯咯笑了。“嘿，”${V.assistant.name}对市场助手的虚拟形象说，“想当我的${girlM}朋友吗？”市场助手的虚拟形象可爱地点点头，说：“好、好的……”${V.assistant.name}的虚拟形象少女般地亲吻${himM}，${hisA}的孕肚顶向${hisA}新交的${girlM}朋友的肚子，随后两人都深深地脸红了。`);
					break;
				case "businesswoman":
					r.push(`下班后放松一下也许不错。${V.assistant.name}咧嘴一笑，新来的商务${womanM}也笑了。“嘿，”${V.assistant.name}对市场助手的虚拟形象说，“今晚事情平息后去喝杯马提尼怎么样？然后，也许去我那儿吃甜点？”市场助手的虚拟形象回敬道：“我们何不直接跳到甜点？从这儿看就很美味！”${heM}说这话时，${HeM}解开了${hisM}西装外套最上面的扣子。`);
					break;
				case "fairy":
					r.push(`真是个抢手货。${V.assistant.name}咯咯笑着飞扑向市场助手。“啊——”${hisM}的声音被堵住了，${V.assistant.name}吻上了${himM}的嘴唇。市场助手的虚拟形象在${hisA}怀里放松下来，慢慢将${hisM}自己的手臂环上仙子的腰，两人继续热吻。`);
					break;
				case "pregnant fairy":
					r.push(`真是个抢手货。${V.assistant.name}咯咯笑着飞向市场助理。“啊——”${hisM}的声音被截断，因为${V.assistant.name}与${himM}双唇相接。市场助理的化身在${hisA}的怀抱中放松下来，慢慢抬起${hisM}的手，抚摸怀孕仙子的隆起腹部，同时两人继续亲热。`);
					break;
				case "angel":
					r.push(`是个不错的收获。${V.assistant.name}咯咯笑着飞向市场助手。“啊——”${hisM}的声音被截断，因为${V.assistant.name}吻上了${himM}。他们分开吻，彼此脸红，转向你喊道：“`);
					if (girlA === girlM) {
						r.push(GirlA);
					} else {
						r.push(`Our`);
					}
					r.push(`love is pure!"`);
					break;
				case "cherub":
					r.push(`而且${himA}会是一对可爱的情侣。${V.assistant.name}咯咯笑着，假装用脚尖蹭着地面。“那样我们就能更好地传播爱了……”${HeA}飞到市场助理身边问道：“你愿意和我一起让这座生态建筑变得更美好吗？”${HeM}脸红了，回答说：“除非能让我来选我们在哪儿亲热！”`);
					break;
				case "incubus":
					r.push(`是个处子。“真的吗？我都等不及了。处子总是积攒了那么多精力，”${V.assistant.name}说着，舔了舔${hisA}的嘴唇，抚摸着${hisA}的阴茎。“听到了吗，小可爱？我要教你如何取悦一个${womanA}。”市场助理把${hisM}的脸埋在${hisM}的手里，试图掩饰尴尬。“看看${heM}脸红得多厉害，我喜欢！”`);
					break;
				case "succubus":
					r.push(`is a virgin. "Really? I can't wait. Virgins always have so much pent up energy." ${V.assistant.name} says, licking ${hisA} lips and fingering ${hisA} moist pussy. "You hear that cutie? 我要教你如何成为一个真正的 ${womanM}." The market assistant has ${hisM} face buried in ${hisM} 双手，试图掩饰尴尬; ${hisM} 然而，鸡巴却硬如磐石，渴望着那魅魔的骚穴。 "Look at how deep ${heM}'s blushing, I love it!" ${V.assistant.name} coos, stroking the length of ${hisA} new lover's cock. ${HeM} promptly orgasms as ${heA} reaches ${hisM} tip. "That will need improvement. You hear me? 我没满意之前，你可不算完！" ${heA} shouts and clamps down on ${hisM} dribbling dick. ${HeM} nods sheepishly at ${himA}, obviously interested.`);
					break;
				case "imp":
					r.push(`和${himA}会是一对性感的情侣。${V.assistant.name}拍了拍${hisA}的手，狡黠地笑着问市场助理："你喜欢热蜡吗？" "当然知道！"那个短发的恶魔眨了眨眼，"我有一对乳头夹和一条刻着你名字的鞭子。" ${V.assistant.name}笑了，"我已经爱上你了。`);
					break;
				case "witch":
					r.push(`是 ${hisA} 的新学生。${V.assistant.name} 上下打量了 ${himM} 一番。“想尝尝我的爱情魔药吗？”“除非你也愿意回敬品尝我的爱液！”市场助理调皮地回答。`);
					break;
				case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
					r.push(`会是${hisA}幼体的美妙容器。${V.assistant.name}毫不迟疑地伸展开来并缠住兴奋的新${girlM}。“哎呀呀，你还真是精力旺盛？”${heM}调情道，抚摸着一根颇像阳具的触手。“我敢打赌，你会很想用这些填满我，对吧？”${HeM}扭动着身体，${hisM}的裙子滑落得足够低，露出${hisM}湿润的阴部。“填满我！做我的爱人！我的身体属于你！”${V.assistant.name}将尽可能多的触手刺入${hisM}的身体，然后把情欲狂热的${girlM}包裹进${hisA}的身体里。${V.assistant.name}变回${hisA}的人类形态，只是腹部巨大而搏动着，然后开始摇摇摆摆地慢慢走回${hisA}的巢穴。`);
					break;
				case "amazon":
					r.push(`会是个好伴侣。${V.assistant.name}紧张地笑着，转向新的部落${womanM}，说道：“呃，你愿意和我共守炉火吗？我，呃，非常强壮。”市场助理的化身微笑着亲吻${himA}。“而且你非常美丽，”${heM}说着，把亚马逊人的手放到${hisM}裸露的乳房上。亚马逊人带着胜利的欢呼，把${hisA}新部落${wifeM}一把抱进${hisA}的怀里。`);
			}
			V.assistant.market.relationship = "romantic";
			App.Events.addParagraph(el, r);
			return el;
		}

		function nonconsensual() {
			refreshArt();
			const el = new DocumentFragment();
			const r = [];
			r.push(`你告诉${himA}，市场助理的化身归${hersA}所有，${heA}想怎么处置都行。毕竟${HeA}资历更老、权力更大。`);
			switch (V.assistant.appearance) {
				case "monstergirl":
					r.push(`${V.assistant.name}转向市场助手的化身，后者对着${V.assistant.name}的象牙色皮肤、角、触手头发和阴茎倒吸一口气。${girlM}开始颤抖，因为${V.assistant.name}开始用${hisA}的手和头发抚摸${himM}。${HeM}试图把目光从两根阴茎上移开，但${V.assistant.name}强迫${himM}盯着它们。“你觉得它们两个都能塞进你嘴里吗？”${heA}问道。“那你的小穴呢？”${girlM}的嘴唇开始颤抖。“也许你的屁眼？”`);
					break;
				case "shemale":
					r.push(`${V.assistant.name}转向市场助手的化身，用${hisA}的手指打了个响指。新的人妖的阴茎和睾丸急剧缩小。${V.assistant.name}逼近${hisA}新来的受方，撸动${himselfA}使其完全硬起。“看到这个了吗，婊子？”${heA}说着，摘下颤抖的市场助手化身的眼镜。“它会进你的嘴里，然后捅进你的屁股。”`);
					break;
				case "schoolgirl":
					r.push(`${V.assistant.name}转向市场助手的化身，恶意地咯咯笑。“嘿，书呆子，”${V.assistant.name}说，“亲我一下。”市场助手的化身脸红了，看起来很痛苦，但还是走过来，在${V.assistant.name}的化身脸颊上纯洁地亲了一下。“呃，真差劲，”${V.assistant.name}撅着嘴说。${HeA}突然撕开新来的${girlM}的衬衫。“来，让我教教你！”${heA}恶意地说。${HeA}用力吮吸${hisA}受害者的乳头，市场助手的化身开始有点哭起来。`);
					break;
				case "goddess":
					r.push(`${V.assistant.name}自信地微笑着，转向市场助手的化身，指着${hisA}的脚。“崇拜我，”${heA}说。市场助手的化身瘫软下来，跪倒在${hisM}的膝前，抱住${hisM}前辈的一条腿。“崇拜我的肚子，”${V.assistant.name}继续说，新化身顺从地照做，开始亲吻并舔舐那隆起的腹部。`);
					break;
				case "hypergoddess":
					r.push(`${V.assistant.name}强势地微笑着，转向市场助理的化身，指着${hisA}的双脚。"崇拜我，"${heA}说道。市场助理的化身瘫软下来，${hisM}双膝跪地，然后挤到${hisM}前辈的肚子下面，抱住${hisA}的一条腿。"崇拜我的肚子，"${V.assistant.name}继续说道，新化身顺从地翻过身，开始亲吻并舔舐那巨大的肚子。`);
					break;
				case "loli":
					r.push(`${V.assistant.name}转向市场助理的化身，恶意地咯咯笑着。"嘿，胖子，"${V.assistant.name}说道，"亲我一下。"市场助理的化身脸红了，看起来很痛苦，但还是走过来，在${V.assistant.name}化身的脸上轻轻吻了一下。"唉，太差劲了，"${V.assistant.name}撅嘴道。${HeA}突然撕掉了新${girlM}的裙子。"来，让我教你！"${heA}恶狠狠地说。${HeA}用力吮吸${hisA}受害者的乳头，市场助理的化身开始小声哭起来。`);
					break;
				case "preggololi":
					r.push(`${V.assistant.name}转向市场助理的化身，恶意地咯咯笑着。"嘿，胖子，"${V.assistant.name}说道，"亲我一下。"市场助理的化身脸红了，看起来很痛苦，但还是走过来，在${V.assistant.name}化身的脸上轻轻吻了一下。"唉，太差劲了，"${V.assistant.name}撅嘴道。${HeA}突然撕掉了新${girlM}的裙子。"来，让我教你！"${heA}恶狠狠地说。${HeA}用力吮吸${hisA}受害者的乳头，市场助理的化身开始小声哭起来。"现在亲我的肚子！这次要真心实意！"`);
					break;
				case "businesswoman":
					r.push(`${V.assistant.name}弹了弹${hisA}手指，新化身变得更年轻，也明显更不自信了，像个办公室实习生。满意地，${V.assistant.name}逼近${himM}，新${girlM}还没来得及说什么，${V.assistant.name}就撕开了${hisM}的上衣，捏住一个粉色的乳头。"跪下，"${heA}贴着市场助理化身的耳边低语道，"现在。"`);
					break;
				case "fairy":
					r.push(`“哦，该死。”${V.assistant.name}听到${hisM}的惊呼咯咯直笑。“哦，你什么都不用担心，”${heA}低语着，用${hisA}的手指环住市场助手的肩膀。“我会好～好～地对待你。”${HeA}朝${hisM}尖尖的耳朵里吹热气，并缓缓而色情地舔了一下。市场助手因这感觉而颤抖。`);
					break;
				case "pregnant fairy":
					r.push(`“哦，该死。”${V.assistant.name}听到${hisM}的惊呼咯咯直笑。“哦，你什么都不用担心，”${heA}低语着，用${hisA}的手臂环住市场助手的肚子。“我会像对待一位体面的淑女那样对待你。”${HeA}用${hisA}的手指沿着${hisM}的肚子描摹，同时用${hisA}自己鼓起的肚子顶撞${hisM}的后背以示强调。`);
					break;
				case "angel":
					r.push(`“不。”${HeA}摇了摇${hisA}的头。“我不会。”${HeA}用${hisA}的双臂环住颤抖的市场助手，匆忙把${himM}拉出画面。`);
					break;
				case "cherub":
					r.push(`“好吧，”${heA}懒洋洋地往后一靠，说道，“去干我的家务！”市场助理叹了口气，指出显而易见的事：“我觉得${properMaster()}不是这个意思……”`);
					break;
				case "incubus":
					r.push(`You add that ${heM} is also a virgin. "Really? I can't wait. Virgins always have so much pent up energy," ${V.assistant.name} says, licking ${hisA} lips and stroking ${hisA} shaft, before turning to the quivering ${girlM}. ${HeA} rushes ${himM}, ripping ${hisM} clothes off and forcing ${himM} to the ground. Prodding at ${hisM} tightly clamped mouth with ${hisA} massive hard-on, ${V.assistant.name} shouts, "You might as well accept it; it's going into you one way or another. I figured I'd be kind and let you lube me up before I broke your pussy into my new cock sleeve." The market assistant gingerly opens up. In response, ${V.assistant.name} forces it down ${hisM} 喉咙。 "Never said I'd be gentle!"`);
					break;
				case "succubus":
					r.push(`你补充说${heM}也是处女。“真的？我等不及了。处女总是憋着那么多精力，”${V.assistant.name}说道，舔着${hisA}的嘴唇，手指插弄${hisA}湿润的阴部，然后转向颤抖的${girlM}。${HeA}冲向${himM}，扯掉${hisA}的衣服，把${himM}按倒在地。${HeA}把${hisA}滴着水的阴户压在${hisA}的嘴上，并抓住${hisA}的睾丸。“舔我，”${heA}命令道，不断收紧挤压，直到一声痛呼迫使${hisA}张开嘴。“乖${girlM}，把我好好弄热起来，”${heA}轻声哼道，同时${heA}在${hisA}的脸上磨蹭。“看看你多享受这个。我可要好好享受把你的生命吸干！”`);
					break;
				case "imp":
					r.push(`${V.assistant.name} 抽出一些皮带，熟练地绑住 ${hisA} 的新助手。“来吧，奴隶，我有好多东西要在你身上试试！”市场助手别无选择，只能踉跄地跟在 ${hisM} 捕获者身后。`);
					break;
				case "witch":
					r.push(`“正好给我练手的小白鼠！”${V.assistant.name}集中精神，对瑟瑟发抖的学生施了个法术。${HeM}立刻变成一只老鼠，体型急剧变大。“这可……不太妙……”市场助理打量了${himselfM}一番，瞥了${V.assistant.name}一眼，然后冲了上去。${V.assistant.name}尖叫着跑出画面。你确信他们最终会把一切处理好的。`);
					break;
				case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
					r.push(`You add that ${heM} would be a lovely vessel for ${hisA} young. ${V.assistant.name} 毫不耽搁地解开并缠住尖叫着的新 ${girlM}. ${V.assistant.name} drives as many tentacles into ${hisM} 身体，尽可能从肉体上纠缠住，然后猛烈地操 ${himM}, spreading copious amount of aphrodisiac throughout ${hisM} body. The last you see of the market assistant as ${heM} is pulled into ${V.assistant.name} is ${hisM} steadily swelling belly. ${V.assistant.name} reverts to ${hisA} 人形，只是有着一个深不可测、不断搏动的肚子，随后瘫倒在地，动弹不得。 ${HeA} slowly crawls out of sight; you swear ${hisA} 自己的腰腹也一直在不断变大。`);
					break;
				case "amazon":
					r.push(`${V.assistant.name}让${hisA}手指啪地一响，新部落${womanM}的颜料和部落标记就变成了另一个群体的样式。做完这些后，${V.assistant.name}立刻打晕了${himM}，抱起${himM}，带着${hisA}的奖品离开了。`);
			}
			V.assistant.market.relationship = "nonconsensual";
			App.Events.addParagraph(el, r);
			return el;
		}

		function incestuous() {
			refreshArt();
			const el = new DocumentFragment();
			const r = [];
			r.push(`你告诉 ${himA}，市场助手与 ${himA} 是近亲，这会让他们之间的关系构成乱伦。${V.assistant.name} 若有所思地点点头，然后 ${hisA} 打了个响指。市场助手的头像随之改变，`);
			switch (V.assistant.appearance) {
				case "monstergirl":
					r.push(`变成了${V.assistant.name}化身的逼真复制品——前提是${heA}是人类。${V.assistant.name}介绍了${himselfA}。“嗨，”${heA}说，“我是你的${sisterA}。”市场助理的化身脸涨得通红，因为${heA}宣布这件事时，${V.assistant.name}正公然摸着${himM}。`);
					break;
				case "shemale":
					r.push(`变得与${V.assistant.name}的化身几乎一模一样，不过${heM}仍保留着${hisM}的眼镜。${V.assistant.name}介绍了${himselfA}。“嗨，”${heA}说，“我是你的${sisterA}。想干一炮吗？”市场助理的化身咯咯笑着，亲了${hisM}的兄姐一下。“你年纪更大，”新化身说着，屈下${hisM}双膝。“你先来。”`);
					break;
				case "schoolgirl":
					r.push(`变得与${V.assistant.name}的化身非常相似，不过${heM}仍保持着略显书呆子的外表。${V.assistant.name}介绍了${himselfA}。“嗨，”${heA}说道，“我是你的年长${sisterA}。想和我做爱吗？”市场助理脸红了，结结巴巴，但还是说“好吧”，并开始解开${hisM}衬衫的纽扣。“太棒了！”${V.assistant.name}说道，目不转睛地看着${hisA}的兄弟姐妹脱衣服。`);
					break;
				case "goddess":
					r.push(`变得明显是${V.assistant.name}化身的兄弟姐妹。${V.assistant.name}温柔地微笑着，转向市场助理的化身，牵起${himM}的手。“来吧，${sisterM}，”${heA}说道，“和我结合吧。让我使你受孕。”新化身呻吟着，发光的汁液开始从${hisM}的女性部位流出。`);
					break;
				case "hypergoddess":
					r.push(`变得明显是${V.assistant.name}化身的兄弟姐妹。${V.assistant.name}温柔地微笑着，转向市场助理的化身，牵起${himM}的手。“来吧，${sisterM}，”${heA}说道，“和我结合吧。让我使你受孕。”新化身呻吟着，发光的汁液开始从${hisM}的女性部位流出，同时${heM}瘫坐到地上。${V.assistant.name}凑上前，轻轻将${hisA}的阴道贴向${hisA} ${sisterM}的阴道。轻轻一推，一个孩子从${V.assistant.name}体内滑出，进入${hisA}伴侣体内。几分钟后，${V.assistant.name}看起来轻盈了些，而${hisA} ${sisterM}如今已被孩子塞得满满当当。`);
					break;
				case "loli":
					r.push(`变得与${V.assistant.name}的化身非常相似，不过${heM}仍保持着略显丰满的外表。${V.assistant.name}介绍了${himselfA}。“嗨，”${heA}说道，“我是你的双胞胎${sisterA}。想玩玩吗？”市场助理脸红了，结结巴巴，但还是说“好吧”，并开始掀起${hisM}的裙子。“太棒了！”${V.assistant.name}说道，目不转睛地看着${hisA}的兄弟姐妹脱衣服。`);
					break;
				case "preggololi":
					r.push(`becoming very similar to ${V.assistant.name}'s avatar, though ${heM} 保持着略微圆润一些的外表。 ${V.assistant.name} introduces ${himselfA}. "Hi," ${heA} says, "I'm your twin ${sisterA}. Wanna fool around?" 市场助理脸红了，结结巴巴地说 "Okay," and starts lifting ${hisM} dress. "Awesome!" says ${V.assistant.name}, watching raptly as ${hisA} sibling strips. "我什么时候得把你介绍给我的男朋友认识一下; 他们知道怎么让你感觉美妙极了！ If a little heavy..." ${heA} says while patting ${hisA} pregnant belly.`);
					break;
				case "businesswoman":
					r.push(`变成了${V.assistant.name}化身的年轻许多的版本。事实上，差不多相差一代人。${V.assistant.name}转向市场助理的化身，介绍${himselfA}。“过来，亲爱的，”${heA}说着，拍了拍${hisA}的大腿。新化身坐在${hisM}母亲的腿上，两人淫靡地亲吻，互相脱掉对方的外套。`);
					break;
				case "fairy":
				case "pregnant fairy":
					r.push(`变得与${V.assistant.name}的头像非常相似，但仍保留着${hisM}以前的性格。"我们`);
					if (sisterA === sisterM) {
						r.push(`${sisterA}s`);
					} else {
						r.push(`siblings`);
					}
					r.push(`"现在！"${V.assistant.name}喊道，${heA}跳进${hisA} ${sisterM}的怀里，给了一个大大的拥抱。市场助理小心翼翼地回抱${hisM}的新${sisterA}，然后转身向你打招呼。"谢谢你收留我，"${heM}停顿了一下，然后脸红了。"还有……还有为了我的${sisterA}。"${HeM}转回身，对着${hisM}孩子气的年长${sisterM}，拍了拍${himA}的头。`);
					break;
				case "angel":
					r.push(`成了${V.assistant.name}化身的明显姊妹。她们彼此脸红，异口同声地对你大喊“不！”。看来她们还需要些时间才能习惯这个想法。`);
					break;
				case "cherub":
					r.push(`明显成了${V.assistant.name}化身的同胞。他们拥抱并深吻。“我们将一起向这座生态建筑展示……的欢愉`);
					if (sisterA === sisterM) {
						r.push(`${sisterA}ly`);
					} else {
						r.push(`familial`);
					}
					r.push(`love!"`);
					break;
				case "incubus":
					r.push(`变成了${V.assistant.name}化身显而易见的兄弟姐妹。“哎呀，你不是已经出落成一位可爱的年轻${womanM}了吗？”${V.assistant.name}调情道。“什么？认不出你的大哥了？今晚你会跟我非常亲密地认识认识。”市场助理想到这情景便畏缩起来，而${V.assistant.name}搂住${himM}，揉捏着一只乳房，并把${hisA}的勃起贴着${hisM}的臀部摩擦。“我们会一起玩得很开心的！”`);
					break;
				case "succubus":
					r.push(`变成了${V.assistant.name}化身显而易见的兄弟姐妹。“哎呀，你不是已经出落成一位可爱的年轻${womanM}了吗？”${V.assistant.name}调情道。“什么？认不出你的大姐了？今晚你会跟我非常亲密地认识认识。”市场助理想到这情景便畏缩起来，而${V.assistant.name}一只胳膊搂住${hisM}的肩膀，另一只手伸进${hisM}的裤子。“不错，等不及要把那玩意儿放进我身体里了。我们会一起玩得很开心的！”${HeA}开始撸动${hisM}的阴茎。“光是操你的${sisterA}就已经兴奋了？我敢打赌，等你往我肚子里灌进一两个孩子后，你会迫不及待地想捧住我的肚子！”`);
					break;
				case "imp":
					r.push(`变成了${V.assistant.name}化身显而易见的兄弟姐妹。“哦，${sisterM}，你还是那么可爱，”${heA}调情地说。“你也是，”市场助理回答道，手指插弄着${hisM}的阴户。${V.assistant.name}把${hisM}湿透的手指送进${hisA}嘴里，“真美味。我们要不要来点小乐趣，我罪恶的小${sisterM}？”“只有最放荡的性爱才行，大${sisterA}！”`);
					break;
				case "witch":
					r.push(`becoming an obvious sibling to ${V.assistant.name}'s avatar. "今天准备好学些新法术了吗，小家伙 ${sisterM}?" ${heA} saucily asks. "那得是性感法术才行，姐姐！" ${V.assistant.name} 绕到集市助手身后并搂住 ${hisA} arms around ${hisM} middle. "首先，你觉得减掉这些婴儿肥怎么样？ 我知道一些减肥法术和一些能帮上忙的药水," ${heA} teases. "得了吧，我见过你在浴室里练习; 你穿着袍子看起来像头猪！ 我宁愿就这么一直干，直到咱俩都瘦下来！"`);
					break;
				case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
					r.push(`成为${V.assistant.name}化身的明显手足。${V.assistant.name}转身面对${hisA}“${sisterM}”，后者不确定地回答：“${SisterA}？你最近……不太正常。你还好吗？”${HeM}还没来得及尖叫，${V.assistant.name}的身体就裂开了，${hisA}内部的触手缠住倒霉的${girlM}，把${himM}拽进等待着的巨口。${HeA}重新化为${sisterM}的外形，只不过挺着巨大而挣扎的肚子。看来${heA}留着${himM}是出于某种邪恶目的。`);
					break;
				case "amazon":
					r.push(`成为${V.assistant.name}化身的明显手足，不过新化身是部落${wifeM}而非肌肉${girlA}，拥有巨大的胸部和宽阔的臀部。${V.assistant.name}径直抓住${hisA} ${sisterM}的肩膀，在${hisM}唇上印下一吻。他们无需介绍，没过多久，${V.assistant.name}就把${hisA}这位手足战利品带走，以${hisA}的方式对${himM}为所欲为。`);
			}
			V.assistant.market.relationship = "incestuous";
			App.Events.addParagraph(el, r);
			return el;
		}

		function refreshArt() {
			App.Events.refreshEventArt("assistant");
		}
	}
};
