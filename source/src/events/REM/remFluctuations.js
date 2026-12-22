App.Events.REMFluctuations = class REMFluctuations extends App.Events.BaseEvent {
	get weight() {
		this.params.REM = 0;
		if (random(1, 100) > V.slaveCostFactor*50) {
			this.params.REM += 1;
		}
		if (random(1, 100) < V.slaveCostFactor*50) {
			this.params.REM -= 1;
		}
		return this.params.REM ? 2 : 0;
	}

	execute(node) {
		let r = [];

		const {
			HeA, HisA,
			heA, hisA, himA, girlA, himselfA
		} = getPronouns(assistant.pronouns().main).appendSuffix("A");
		const {
			HeM, HisM,
			heM, hisM, girlM, himM, womanM, loliM,
		} = getPronouns(assistant.pronouns().market).appendSuffix("M");

		const fluctuationType = (this.params.REM === 1)
			? either("反奴隶制恐怖主义", "医学突破", "新的自由城市", "revel", "speculation", "受污染的毒品")
			: either("反奴隶制政变", "摩天生态建筑变更", "bankruptcy", "空荡的监狱", "敌对行动结束", "难民船只", "unemployment", "war");

		if (V.assistant.personality > 0) {
			if (V.assistant.market) {
				r.push(`当你忙于日常事务时，市场助理的头像出现在墙屏上。`);
				switch (V.assistant.appearance) {
					case "monstergirl":
						r.push(`普通的怪物${girlA}站在后面，催促人类${girlM}向前走。`);
						break;
					case "shemale":
						r.push(`你通过 ${hisM} 的眼镜认出了 ${hisM} 的功能，因为 ${hisM} 的女仆阴茎变软了，一半软着，而 ${heM} 在经济问题上向你说话。`);
						break;
					case "amazon":
						r.push(`${HeM}描绘了一小群正在闲聊的部落妇女，随着${heM}离开她们向你走来，画面渐渐淡去。`);
						break;
					case "businesswoman":
						r.push(`初级商务${womanM}在直接对你说话时摆出害羞的姿态，仿佛没能掩饰住职场暗恋。`);
						break;
					case "goddess":
						r.push(`半女神肖像在一团闪烁的尘埃中到来，穿着带翼的鞋子。`);
						break;
					case "schoolgirl":
						r.push(`二者`);
						if (girlA === girlM) {
							r.push(`school${girlA}s`);
						} else {
							r.push(`students`);
						}
						r.push(`膝碰膝地坐着；书呆子那个递给另一个一张折好的纸条。“传下去，”${heM} 故意压低声音说。`);
						if (V.assistant.name === "your personal assistant") {
							r.push(`你的普通助手`);
						} else {
							r.push(`${V.assistant.name}`);
						}
						r.push(`rolls ${hisA} 目光。`);
						break;
					case "hypergoddess":
						r.push(`半女神画像在一团闪烁的尘云中到来，穿着带翼的鞋子，${hisM}的腰腹明显圆润。`);
						break;
					case "loli":
						r.push(`胖乎乎、戴着眼镜的${loliM}到了，手里拿着一封折得整整齐齐、写给你的便条。`);
						break;
					case "preggololi":
						r.push(`戴着厚眼镜、身材圆润的${loliM}拿着一张匆忙写成的便条来到你面前。${HeM}似乎有点喘不过气来，${hisM}的内裤下有可疑的污渍，位于${hisM}的阴部下方。`);
						break;
					case "fairy":
					case "pregnant fairy":
						r.push(`年长的仙子飘然出现，行了个屈膝礼，递出一卷写有你名字的羊皮纸。`);
						break;
					case "normal":
						r.push(`${HisM}的符号有规律地闪着绿光，${heM}正等着你的关注。`);
						break;
					case "angel":
						r.push(`短发天使降落在你面前，${hisM}臂下夹着一卷羊皮纸。`);
						break;
					case "cherub":
						r.push(`短发的小天使在你面前扑扇着翅膀，${hisM} 手中拿着一卷羊皮纸。`);
						break;
					case "incubus":
						r.push(`普通的梦魔站在后面，用${hisA}的阴茎顶着人类${girlM}向前走。`);
						break;
					case "succubus":
						r.push(`普通魅魔站在后面，把人类${girlM}向前推。`);
						break;
					case "imp":
						r.push(`短发的小恶魔在你面前扑扇着翅膀，${hisM} 手中拿着一卷羊皮纸。`);
						break;
					case "witch":
						r.push(`学徒的学徒来到你面前；当${heM}张开${hisM}的嘴时，一条消息便开始播放。`);
						break;
					case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
						r.push(`那生物把卵强行塞进人类${girlM}体内后完事离开，留下${himM}踉踉跄跄地朝你走来，一只手攥着一封皱巴巴的信，另一只手拼命堵住卵。`);
				}
			} else {
				r.push(`${capFirstChar(V.assistant.name)} 出现在墙屏上，而你正忙着自己的事务。`);
				switch (V.assistant.appearance) {
					case "monstergirl":
						r.push(`他看起来异常一本正经，${hisA} 条触手状的头发被束成了一个发髻。`);
						break;
					case "loli":
						r.push(`他看起来异常严肃，陷入沉思，一言不发。`);
						break;
					case "preggololi":
						r.push(`他看起来异常严肃，陷入沉思，一言不发。`);
						break;
					case "shemale":
						r.push(`他看起来异常地像在做生意，${hisA}的阴茎一直挺立着，这次却无人照料。`);
						break;
					case "amazon":
						r.push(`他显得异常严肃，正用一个小而简陋的算盘计算着。`);
						break;
					case "businesswoman":
						r.push(`他把写字板贴在${hisA}丰满的胸前，从${hisA}眼镜上方打量着你。`);
						break;
					case "fairy":
						r.push(`他看起来异常正式，穿着一套小小的商务西装，背后开了一个口子，让${hisA}的翅膀伸出来。`);
						break;
					case "pregnant fairy":
						r.push(`他看起来异常一本正经，穿着一件小小的西装，前襟敞开，让 ${hisA} 肿胀的肚子露出来，背后另有一个开口供 ${hisA} 的翅膀伸出。`);
						break;
					case "goddess":
					case "hypergoddess":
						r.push(`他看起来异常正经，${hisA}双手背在${hisA}身后，一只脚来回转动。`);
						break;
					case "schoolgirl":
						r.push(`他看起来异乎寻常地一本正经，${hisA}手里拿着一张字迹潦草的字条。`);
						break;
					case "angel":
						r.push(`他看起来异常正经；陷入沉思，${hisA}双手交握在${himA}身前。`);
						break;
					case "cherub":
						r.push(`他看起来异常严肃正经，正在阅读一份标题为“天堂邮报”的报纸。`);
						break;
					case "incubus":
						r.push(`他看起来异常地一本正经，${hisA} 通常坚挺的阴茎这次却软了下来。`);
						break;
					case "succubus":
						r.push(`他看起来异常地像在做生意，穿着一条妓女风格的西装，戴着眼镜，${hisA}的头发扎成一个紧绷的发髻。在${hisA}的裙子下可以听到轻微的嗡嗡声。`);
						break;
					case "imp":
						r.push(`他看起来异常严肃正经，正在阅读一份标题为“地狱之洞”的名单。`);
						break;
					case "witch":
						r.push(`他看起来异常一本正经，正埋头读一本名为《经济学与你》的书。`);
						break;
					case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
						r.push(`他看起来异常公事公办，穿着一套不合身的商务西装。${HisA}的衬衫纽扣崩开，${hisA}的肚子怪异地膨胀起来，随后${himA}体内的物体开始稳定地向上移动。`);
						break;
					default:
						r.push(`${HisA}的符号旋转以吸引注意。`);
				}

				r.push(`"${properTitle()}，我有一条可能具有商业价值的消息，"${heA}`);
				switch (V.assistant.appearance) {
					case "monstergirl":
					case "normal":
						r.push(`通知你。`);
						break;
					case "shemale":
						r.push(`严肃地说。`);
						break;
					case "amazon":
						r.push(`温暖地说。`);
						break;
					case "businesswoman":
						r.push(`羞涩地说。`);
						break;
					case "goddess":
						r.push(`announces.`);
						break;
					case "schoolgirl":
						r.push(`大声读出。`);
						break;
					case "hypergoddess":
						r.push(`在${hisA}的孩子们踢动之间宣布。`);
						break;
					case "loli":
					case "preggololi":
						r.push(`可爱地说。`);
						break;
					case "fairy":
					case "pregnant fairy":
						r.push(`兴奋地说。`);
						break;
					case "angel":
						r.push(`平静地陈述。`);
						break;
					case "cherub":
					case "imp":
						r.push(`热情地说。`);
						break;
					case "incubus":
						r.push(`开始，停下来摆弄 ${himselfA}，然后继续。`);
						break;
					case "succubus":
						r.push(`在过分响亮的呻吟之间说道。`);
						break;
					case "witch":
						r.push(`说道，读完这一页，然后弹响${hisA}的手指。他咕哝一声，伸手探进${hisA}的裙子，抽出一封给你的信。看来它没有按计划送达。`);
						break;
					case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
						r.push(`说道，${hisA}的喉咙鼓了起来，装着信息的卵从${hisA}口中排出。`);
				}
			}
		} else {
			r.push(`你的`);
			if (V.assistant.market) {
				r.push(`market`);
			} else {
				r.push(`personal`);
			}
			r.push(`你正忙着自己的事，助理的符号出现在墙屏上。${HeA}旋转着吸引你的注意。“${properTitle()}，我有一条可能具有商业价值的新闻，”${heA}说道。`);
		}
		App.Events.addParagraph(node, r);
		r = [];

		/* The events reducing slave prices are all supply sided. Without events reducing demand this is a little unbalanced. A minor issue */
		if (fluctuationType === "revel") {
			r.push(`自由城市中最富有的生态城之一正发生着某些令人不安的事情。具体是什么，尚不清楚，因为它的主人正巧妙地利用生态城先进的监控与媒体系统，彻底封锁了内部的一切信息。真相终将浮出水面，而这一事件恐怕会对旧世界对自由城市的看法造成毁灭性的打击。毕竟，那些廉价的奴隶正以惊人的速度源源不断地涌入那座生态城，却再也没有人从里面走出来过。对奴隶——任何奴隶——的异常需求，导致整个奴隶市场瞬间紧缩。预测显示，价格可能会暴涨高达百分之五。这在短期内对你和你的奴隶不会有直接的影响，但接下来的几周，将是出售你手中奴隶库存的绝佳时机，却绝不是一个适合买入的好时机。<span class="noteworthy">奴隶的市场价格已经上涨。</span>`);
			V.menialDemandFactor += 12000;
		} else if (fluctuationType === "tainted drugs") {
			r.push(`自由城市是无政府资本主义的乐园——或者说“乐园”，这取决于你所处的地位和拥有的财富。身为自由城市最富有的公民之一，拥有自己的生态穹顶，还掌控着一群性奴，你自然没什么好抱怨的。但今天，市场上不少奴隶和它们的主人，却都面临着难以言喻的痛苦与愤怒。许多奴隶市场为了在拍卖时让奴隶看起来更有精神，都会使用长效兴奋剂——那些眼神涣散、身体虚弱的奴隶，往往只能换来低得可怜的出价。然而，今天这家主要提供兴奋剂的供应商为了节省成本，偷工减料，结果导致不少准备拍卖的奴隶在被刺激后身体出现严重反应，甚至部分人出现了无法恢复的损伤。虽然永久失去的奴隶数量相对不多，但接下来的一段时间内，奴隶资源将出现短缺，这势必会让奴隶的市场价格飙升。预测显示，价格可能会上涨多达百分之五。这不会立刻影响到你或你手下的奴隶，但接下来的几周，将是出售你手中奴隶的绝佳时机，却也是买入的糟糕时机。<span class="noteworthy">奴隶的市场价格已经上涨。</span>`);
			V.menialSupplyFactor -= 12000;
		} else if (fluctuationType === "antislavery terrorism") {
			r.push(`旧世界的废奴运动已发展到与自由城邦中奴隶制的扩张相匹敌的程度。对活动人士来说不幸的是，他们面临一个根本问题：自由城邦的独立。不诉诸暴力，他们几乎无能为力，因此可以预见，他们常常诉诸暴力。一个较为开放的自由城邦中的大型奴隶接收中心刚刚遭到自杀式炸弹袭击。实际损害轻微，但作为对此事件的反应，一波加强进口安全检查的浪潮正席卷自由城邦。在市场监管调整之前，检查进口商品中是否藏有爆炸装置的成本将推高奴隶价格。预测显示价格将上涨最多百分之五。对你或你的奴隶不会有直接影响，但未来几周将是抛售库存的好时机，却是购入的糟糕时机。<span class="noteworthy">奴隶市场价格已上涨。</span>`);
			V.menialSupplyFactor -= 12000;
		} else if (fluctuationType === "new free city") {
			r.push(`新的自由城总是难以预料地兴起。它们要么是从旧世界切下一块土地，将它从原先占有这片土地的某个疏忽大意或腐败的国家手中夺过来，要么是从荒芜或不适宜居住的地区强行开垦出新的土地，而这些努力往往秘而不宣。难以预料的事情今天发生了；世界上又多了一座自由城。照例，移民权正以低廉的价格提供给符合条件的人。旧世界中仍存的许多富有且有才干的人正在这座新城市中圈地，等他们抵达新家后，便要购买奴隶——那些瘦弱、肮脏、浑身散发着污秽气息的奴隶，将成为他们新家中的财产。眼下是卖方市场；预测显示，短期内奴隶的价格将上涨多达百分之十。这对你或你的奴隶不会立即产生影响，但接下来的几周将是抛售存货的大好时机，也是买入的糟糕时机。<span class="noteworthy">奴隶的市场价格上涨了。</span>`);
			V.menialDemandFactor += 20000;
		} else if (fluctuationType === "speculation") {
			r.push(`自由城市几乎完全不受监管。价格和利率能够以自南海泡沫以来从未见过的速度剧烈暴涨暴跌，原因往往荒唐至极或腐败透顶。今天属于后者。今早，一起大规模操纵奴隶市场的阴谋被揭露。最终，那些罪犯被抓获，大部分造成的破坏得以挽回，但市场信心已被严重动摇。许多大奴隶贩子正紧握着他们的奴隶，等待局势彻底平息。眼下是卖方市场；预测显示短期内奴隶的价格将上涨最多百分之十。这不会立刻影响你或你的奴隶，但未来几周将是出售奴隶的大好时机，也是买入的糟糕时刻。<span class="noteworthy">奴隶的市场价格已经上涨。</span>`);
			V.menialSupplyFactor -= 20000;
		} else if (fluctuationType === "medical breakthrough") {
			r.push(`基因疗法取得了突破。更准确地说，这项突破其实早在几年前就已发生——你对这些早就心知肚明，而你目前能够获得的一些更高级的奴隶医疗改造项目，正是基于这项技术。不过，现在它终于摆脱了原型阶段，开始向自由城邦的中产阶级开放，也就是那些拥有一两个奴隶的公民。如今，普通公民比以往任何时候都有更大的能力，将自己名下的女仆奴隶彻底改造为他梦寐以求的那个女孩——从肌肤到骨髓，从外表到内在，彻底重塑她的身体，让她成为他想要的完美奴隶。这种令人垂涎的改造技术，总是会引发价格的剧烈波动。目前市场是卖方占据主导地位；预测显示，短期内奴隶的价格将会上涨最多百分之十。对你或你的奴隶来说，这种变化不会立刻产生影响，但接下来的几周将是出售你手中奴隶库存的最佳时机，却绝对不是购入新奴隶的好时机。 <span class="noteworthy">奴隶市场价格已上涨。</span>`);
			V.menialDemandFactor += 20000;
		} else if (fluctuationType === "bankruptcy") {
			r.push(`自由城市的经济是个野蛮而混乱的地方。旧世界的规章和制度早已灰飞烟灭，新城市里弥漫着狂热的淘金氛围，财富在一夜之间便可从天而降，也可瞬间化为泡影。昨夜，自由城市中最庞大的财富之一就这样被彻底吞噬。一家顶级的奴隶贸易商行突然破产，其庞大的奴隶库存正以令人发指的跳楼价被倾销而出。这场毫无预兆的倾销正疯狂压低整个自由城市中奴隶的市场价格。预测显示，短期内奴隶的价格可能会暴跌高达百分之五。这不会立刻对你或你的奴隶造成直接影响，但接下来的几周，将是你购入新奴隶的绝佳时机，却是你若想出售奴隶的噩梦时刻。<span class="noteworthy">奴隶的市场价格已经暴跌。</span>`);
			V.menialSupplyFactor += 12000;
		} else if (fluctuationType === "refugee boat") {
			r.push(`周期性的难民危机席卷旧世界，有时被从旧世界根基上震落的人类浮渣会被冲上自由城市的海岸。本周，这并非比喻。一座漂浮的自由城市被乘船而来的难民淹没，这些难民浑身湿透，浑身散发着腐烂和绝望的气味，他们的船被丢弃在岸边，船板上还粘着残破的衣物和血迹。难民们跪倒在地，被铁链锁住手腕和脚踝，被拖进奴隶营，他们的身体被粗暴地推搡、撕扯，男男女女都被分开，男人被鞭子抽打，女人则被撕开衣襟，露出溃烂的乳房和破烂的下身，他们尖叫、哀嚎、挣扎，却无人理会。不清楚他们是不知道这是自己不可避免的命运，还是他们在旧世界的境遇太过绝望，以至于愿意接受这种被鞭打、被羞辱、被强奸、被奴役的生活。预测显示，随着市场消化这批涌入者，短期内奴隶价格将下跌最多百分之五。这不会立即影响你或你的奴隶，但未来几周将是购入新货的好时机，也是出售的糟糕时机。<span class="noteworthy">奴隶的市场价格已经下跌。</span>`);
			V.menialSupplyFactor += 12000;
		} else if (fluctuationType === "arcology change") {
			r.push(`在自由城市各地，生态城的主人正疯狂地试验各种新的社会制度和残酷的执行手段。附近的一座生态城刚刚经历了一场血腥的内战，其主人强行推行了一套极端的变革计划，并用令人发指的暴力手段来镇压一切反抗。除了极少数人之外，几乎所有居民都被奴役，沦为一小撮新主人的性奴和劳工。面对数百名被强迫成为性奴的女性，这些毫无管理经验的新主人只能将她们当作商品出售，以筹集资金维持这个畸形的统治。预测显示，随着他们疯狂地向市场倾销这些低质量、未经训练的奴隶，奴隶价格在短期内将暴跌多达百分之五。这对你或你的奴隶暂时不会有直接影响，但接下来的几周，将会是买入新奴隶的最佳时机，而如果你想出售手中的奴隶，那将是一个极其糟糕的时机。<span class="noteworthy">奴隶的市场价格已经下跌。</span>`);
			V.menialSupplyFactor += 12000;
		} else if (fluctuationType === "war") {
			r.push(`自由城市之外的旧世界今天又向其最终衰亡迈进一步。一座相对繁荣的第三世界城市落入地区军阀之手，而其余大国似乎既无财力也无意愿采取任何行动。胜利者似乎遵循着现代征服者的标准程序：凡是有价值的东西，他们就抢走；在民众中，他们招募愿意服从者，枪杀不愿服从者，把其余所有人变为奴隶。奴隶市场很快将被新货淹没。预测显示短期价格将下跌最多百分之十。这不会立即对你或你的奴隶造成影响，但未来几周将是购入新货的好时机，却是出售的糟糕时机。<span class="noteworthy">奴隶的市场价格已经下跌。</span>`);
			V.menialSupplyFactor += 20000;
		} else if (fluctuationType === "empty prisons") {
			r.push(`一个贫穷的小型旧世界国家今天对其货币违约。其陷入困境的政府正采取一切可用措施筹集资金。除其他事项外，它把监狱里所有能卖出值得费心出售的价钱的囚犯都卖给了自由城奴隶市场。尽管涌入的奴隶大多质量低得可怕，身体溃烂、体液横流，甚至有些人连完整四肢都没有，但突然增加这么多新货将对奴隶经济产生巨大影响。预测显示短期内价格会下跌最多百分之十。这不会立即影响你或你的奴隶，但未来几周将是购入新货的好时机，也是出售的糟糕时机。<span class="noteworthy">奴隶的市场价格已经下跌。</span>`);
			V.menialSupplyFactor += 20000;
		} else if (fluctuationType === "unemployment") {
			r.push(`一个领先的旧世界国家刚刚遭遇了前所未有的经济崩溃。当然，旧世界国家时常经历经济衰退，但对那些在奴隶市场拥有利益的人来说，这样的消息往往意味着巨大的机会。灾难带来的奴隶市场动荡总能登上新闻头条，但真正决定市场走向的，往往是那些影响数百万人的隐秘变化。随着旧世界失业率飞速上升，越来越多的人被迫在饥饿与自愿沦为奴隶之间做出选择。昔日完善的社会保障早已土崩瓦解，如今只剩下冰冷的现实。预测显示，由于绝望的人们不断涌入自由城市，寻求沦为奴隶的出路，奴隶价格在短期内将下跌高达百分之十。这对你或你的奴隶来说，短期内不会有明显影响，但接下来的几周，将是买入新奴的绝佳时机，同时也是急于脱手的奴隶主的噩梦时刻。<span class="noteworthy">奴隶的市场价格已经下跌。</span>`);
			V.menialSupplyFactor += 20000;
		} else if (fluctuationType === "anti-slavery coup") {
			r.push(`数月来，有强烈迹象表明一个旧世界国家正悄然采取措施使奴隶制合法化。市场开始预期奴隶需求会切实大幅增加，但本周，一场持续一个月、反对该国领导人的抗议以暴力政变告终。新政府声称只遵循人民意愿，已作出多项承诺，包括高声谴责在其国境之内哪怕最微小的合法奴隶制可能性。奴隶市场震惊于前政府如此软弱，更震惊于新政府如此不愿接受我们所处的时代。恐慌的市场迅速调整以适应大幅下降的奴隶需求，预测显示短期价格将下跌最多百分之十。对你或你的奴隶不会有直接影响，但未来几周将是购入新奴隶的好时机，也是出售的糟糕时机。<span class="noteworthy">奴隶的市场价格已经下跌。</span>`);
			V.menialDemandFactor -= 20000;
		} else if (fluctuationType === "hostilities ended") {
			r.push(`自由城邦确实竭尽全力避免武装冲突，尤其是在彼此之间，因为这类冲突几乎从不会有任何真正的赢家。然而，它们之间的贸易冲突使紧张局势不断升级，以至于数月之内，两个自由城邦之间爆发全面战争的可能性不仅存在，甚至已几乎成为定局。随着小规模冲突的爆发，双方迅速开始训练奴隶军队，准备投入战斗，奴隶市场预计一旦战斗加剧，对奴隶的需求将迅猛上涨。奇迹般地，理智最终占了上风，自由城邦同意解散各自的军队。许多人如释重负，但奴隶市场却被迫经历了一场剧烈的震荡，预测显示，短期内奴隶价格将下跌多达百分之五。对你或你的奴隶不会产生直接的影响，但接下来的几周，将是购买新奴隶的绝佳时机，却是出售奴隶的糟糕时机。<span class="noteworthy">奴隶市场价格已下跌。</span>`);
			V.menialDemandFactor -= 12000;
		}
		V.menialDemandFactor = Math.clamp(V.menialDemandFactor, -50000, 50000);
		V.slaveCostFactor = menialSlaveCost()/1000;
		App.Events.addParagraph(node, r);
	}
};
