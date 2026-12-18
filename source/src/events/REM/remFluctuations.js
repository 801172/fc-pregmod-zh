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
		} = getPronouns(assistant.pronouns().main).appendSuffix("一个");
		const {
			HeM, HisM,
			heM, hisM, girlM, himM, womanM, loliM,
		} = getPronouns(assistant.pronouns().market).appendSuffix("M");

		const fluctuationType = (this.params.REM === 1)
			? either("antislavery terrorism", "medical breakthrough", "new free city", "revel", "speculation", "tainted drugs")
			: either("anti-slavery coup", "arcology change", "bankruptcy", "empty prisons", "hostilities ended", "refugee boat", "unemployment", "war");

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
							r.push(`Your regular assistant`);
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
						r.push(`informs you.`);
						break;
					case "shemale":
						r.push(`says seriously.`);
						break;
					case "amazon":
						r.push(`says warmly.`);
						break;
					case "businesswoman":
						r.push(`says diffidently.`);
						break;
					case "goddess":
						r.push(`announces.`);
						break;
					case "schoolgirl":
						r.push(`reads aloud.`);
						break;
					case "hypergoddess":
						r.push(`在${hisA}的孩子们踢动之间宣布。`);
						break;
					case "loli":
					case "preggololi":
						r.push(`says cutely.`);
						break;
					case "fairy":
					case "pregnant fairy":
						r.push(`says excitedly.`);
						break;
					case "angel":
						r.push(`calmly states.`);
						break;
					case "cherub":
					case "imp":
						r.push(`says enthusiastically.`);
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
			r.push(`自由城市中最富有的生态城之一正在发生某些事情。具体是什么并不清楚，因为其所有者正熟练利用生态城先进的监控和媒体系统，将内部事务严格保密。真相终将曝光，而这大概不会改善旧世界对自由城市的看法。毕竟，廉价奴隶正以惊人的速度进入那座生态城，却似乎再也没出来过。对奴隶——任何奴隶——的意外需求，已导致整个奴隶市场暂时收紧。预测显示价格可能上涨最多百分之五。这不会立即影响你或你的奴隶，但接下来几周将是出售库存的好时机，却是买入的坏时机。<span class="noteworthy">奴隶的市场价格已经上涨。</span>`);
			V.menialDemandFactor += 12000;
		} else if (fluctuationType === "tainted drugs") {
			r.push(`自由城市是无政府资本主义天堂——或者说是“天堂”，取决于一个人的身份和财产。作为自由城市最富有的公民之一、自己生态建筑的主人以及性奴隶的拥有者，你个人没什么可抱怨的。不幸的是，今天市场上不少奴隶有理由抱怨，他们的主人也一样。许多奴隶市场使用长效兴奋剂让货物在拍卖时更有精神；目光呆滞的奴隶只能拍出低价。这些兴奋剂的一家主要供应商偷工减料，导致今天一些准备拍卖的奴隶受损。永久损失的数量相对较少，但奴隶在接下来一段时间会有些短缺，从而推高行情。预测显示涨幅最高可达百分之五。这不会立即对你或你的奴隶造成影响，但未来几周将是出售存货的大好时机，也是买入的糟糕时机。<span class="noteworthy">奴隶的市场价格已经上涨。</span>`);
			V.menialSupplyFactor -= 12000;
		} else if (fluctuationType === "antislavery terrorism") {
			r.push(`旧世界的废奴运动已发展到与自由城邦中奴隶制的扩张相匹敌的程度。对活动人士来说不幸的是，他们面临一个根本问题：自由城邦的独立。不诉诸暴力，他们几乎无能为力，因此可以预见，他们常常诉诸暴力。一个较为开放的自由城邦中的大型奴隶接收中心刚刚遭到自杀式炸弹袭击。实际损害轻微，但作为对此事件的反应，一波加强进口安全检查的浪潮正席卷自由城邦。在市场监管调整之前，检查进口商品中是否藏有爆炸装置的成本将推高奴隶价格。预测显示价格将上涨最多百分之五。对你或你的奴隶不会有直接影响，但未来几周将是抛售库存的好时机，却是购入的糟糕时机。<span class="noteworthy">奴隶市场价格已上涨。</span>`);
			V.menialSupplyFactor -= 12000;
		} else if (fluctuationType === "new free city") {
			r.push(`新的自由城总是难以预料地兴起。它们要么是从旧世界切下一块土地，将其从原先占有这片土地的某个疏忽大意或腐败的国家手中解放出来，要么是从荒芜或不适宜居住的地区开垦新土地，而这些努力往往秘而不宣。难以预料的事今天发生了；世界上又多了一座自由城。照例，移民权正以低廉的价格提供给符合条件的人。旧世界剩余的许多富有且有才干的人正在这座新城市中圈地，等他们抵达新家后便会购买奴隶。眼下是卖方市场；预测显示短期内奴隶价格将上涨多达百分之十。这对你或你的奴隶不会立即产生影响，但接下来的几周将是抛售存货的大好时机，也是买入的糟糕时机。<span class="noteworthy">奴隶的市场价格上涨了。</span>`);
			V.menialDemandFactor += 20000;
		} else if (fluctuationType === "speculation") {
			r.push(`自由城市几乎完全不受监管。价格和利率能以自南海泡沫以来未见的速度暴涨暴跌，原因往往荒唐至极或腐败透顶。今天属于后者。今早，一起大规模操纵奴隶市场的图谋被揭露。最终，肇事者被抓获，大部分损害得以挽回，但市场信心已受动摇。许多大奴隶商贩正囤货观望，直到确信局势恢复平静。眼下是卖方市场；预测显示短期内奴隶价格将上涨最多百分之十。这不会立即影响你或你的奴隶，但未来几周将是出售存货的大好时机，也是买入的糟糕时机。<span class="noteworthy">奴隶的市场价格已经上涨。</span>`);
			V.menialSupplyFactor -= 20000;
		} else if (fluctuationType === "medical breakthrough") {
			r.push(`基因疗法取得了突破。更准确地说，基因疗法几年前就有过突破——你早已对此了如指掌，而且你能获得的一些较先进的奴隶医疗升级就使用了这项技术。不过，它终于走出了原型阶段，开始向自由城邦的中产阶级，即拥有一两名奴隶的公民开放。如今，普通公民比昨天更有能力把自己的女仆奴隶变成他一直梦寐以求的女孩。这种令人向往的东西总会引发重大的价格冲击。现在是卖方市场；预测显示短期内奴隶价格将上涨最多百分之十。对你或你的奴隶不会有直接影响，但未来几周将是抛售库存的好时机，却是购入的糟糕时机。<span class="noteworthy">奴隶市场价格已上涨。</span>`);
			V.menialDemandFactor += 20000;
		} else if (fluctuationType === "bankruptcy") {
			r.push(`自由城市的经济是个粗犷而动荡的地方。旧世界的规章和制度荡然无存，新城市往往弥漫着淘金热般的气氛，财富一夜之间暴起暴落。昨夜，自由城市最大的财富之一化为乌有。一家大型奴隶贸易商行意外破产，其庞大的奴隶库存正以跳楼价抛售。这场始料未及的抛售正在压低整个自由城市的奴隶市场价格。预测显示短期价格将下跌最多百分之五。这不会立即对你或你的奴隶造成影响，但未来几周将是购入新货的好时机，却是出售的糟糕时机。<span class="noteworthy">奴隶的市场价格已经下跌。</span>`);
			V.menialSupplyFactor += 12000;
		} else if (fluctuationType === "refugee boat") {
			r.push(`周期性的难民危机席卷旧世界，有时被从旧世界根基上震落的人类浮渣会被冲上自由城市的海岸。本周，这并非比喻。一座漂浮的自由城市被乘船而来的难民淹没。自然，船被丢弃，难民被沦为奴隶。不清楚他们是不知道这是自己不可避免的命运，还是他们在旧世界的境遇太过绝望，以至于愿意接受它。预测显示，随着市场消化这批涌入者，短期内奴隶价格将下跌最多百分之五。这不会立即影响你或你的奴隶，但未来几周将是购入新货的好时机，也是出售的糟糕时机。<span class="noteworthy">奴隶的市场价格已经下跌。</span>`);
			V.menialSupplyFactor += 12000;
		} else if (fluctuationType === "arcology change") {
			r.push(`在自由城市各地，生态城所有者都在试验新的社会模式及执行这些模式的新方法。附近一座生态城刚刚经历了一场重大内部斗争，其所有者强行推行了一项激进的变革计划，并以严厉措施加以执行。除少数几个人外，其余居民都被奴役，置于少数被选中者的控制之下。面对数百人的后宫且缺乏管理经验或基础设施，新霸主们正在抛售奴隶库存以筹集资金完成转型。预测显示，随着他们向市场倾销平庸的奴隶，短期价格将下跌最多百分之五。对你或你的奴隶不会立即产生影响，但接下来几周将是购入新奴隶的好时机，却是出售的糟糕时机。<span class="noteworthy">奴隶市场价格已经下跌。</span>`);
			V.menialSupplyFactor += 12000;
		} else if (fluctuationType === "war") {
			r.push(`自由城市之外的旧世界今天又向其最终衰亡迈进一步。一座相对繁荣的第三世界城市落入地区军阀之手，而其余大国似乎既无财力也无意愿采取任何行动。胜利者似乎遵循着现代征服者的标准程序：凡是有价值的东西，他们就抢走；在民众中，他们招募愿意服从者，枪杀不愿服从者，把其余所有人变为奴隶。奴隶市场很快将被新货淹没。预测显示短期价格将下跌最多百分之十。这不会立即对你或你的奴隶造成影响，但未来几周将是购入新货的好时机，却是出售的糟糕时机。<span class="noteworthy">奴隶的市场价格已经下跌。</span>`);
			V.menialSupplyFactor += 20000;
		} else if (fluctuationType === "empty prisons") {
			r.push(`一个贫穷的小型旧世界国家今天对其货币违约。其陷入困境的政府正采取一切可用措施筹集资金。除其他事项外，它把监狱里所有能卖出值得费心出售的价钱的囚犯都卖给了自由城奴隶市场。尽管涌入的奴隶大多质量低得可怕，但突然增加这么多新货将对奴隶经济产生巨大影响。预测显示短期内价格会下跌最多百分之十。这不会立即影响你或你的奴隶，但未来几周将是购入新货的好时机，也是出售的糟糕时机。<span class="noteworthy">奴隶的市场价格已经下跌。</span>`);
			V.menialSupplyFactor += 20000;
		} else if (fluctuationType === "unemployment") {
			r.push(`一个领先的旧世界国家刚刚遭遇严重经济衰退。当然，旧世界国家经济衰退是常有的事，但对那些在奴隶市场有利益的人来说，这类消息可能非常重要。灾难造成的奴隶市场冲击总会占据头条，但影响数百万人的变化往往更具影响力。随着旧世界失业率上升，面临在饥饿与自愿为奴之间做选择的人数也在增加。社会保障网已大不如前。预测显示，由于绝望的人们为沦为奴隶而移民自由城市的人数急剧增加，奴隶价格短期内将下跌最多百分之十。这对你或你的奴隶不会立即产生影响，但未来几周将是购入新货的好时机，也是出售的糟糕时机。<span class="noteworthy">奴隶的市场价格已经下跌。</span>`);
			V.menialSupplyFactor += 20000;
		} else if (fluctuationType === "anti-slavery coup") {
			r.push(`数月来，有强烈迹象表明一个旧世界国家正悄然采取措施使奴隶制合法化。市场开始预期奴隶需求会切实大幅增加，但本周，一场持续一个月、反对该国领导人的抗议以暴力政变告终。新政府声称只遵循人民意愿，已作出多项承诺，包括高声谴责在其国境之内哪怕最微小的合法奴隶制可能性。奴隶市场震惊于前政府如此软弱，更震惊于新政府如此不愿接受我们所处的时代。恐慌的市场迅速调整以适应大幅下降的奴隶需求，预测显示短期价格将下跌最多百分之十。对你或你的奴隶不会有直接影响，但未来几周将是购入新奴隶的好时机，也是出售的糟糕时机。<span class="noteworthy">奴隶的市场价格已经下跌。</span>`);
			V.menialDemandFactor -= 20000;
		} else if (fluctuationType === "hostilities ended") {
			r.push(`自由城邦确实努力避免武装冲突，尤其是在彼此之间，因为这类行动几乎从不会有真正的赢家。但它们的贸易冲突令紧张局势升级到如此程度，以至于数月来，两个自由城邦之间爆发全面战争的可能性不仅存在，而且几乎已成定局。随着小规模冲突开始，双方迅速训练奴隶军队以备作战，奴隶市场预期一旦战斗加剧，需求就会上升。奇迹般地，理智占了上风，自由城邦同意解散军队。许多人松了一口气，但奴隶市场却被迫经历剧烈调整，预测显示短期内价格将下跌最多百分之五。对你或你的奴隶不会有直接影响，但未来几周将是购入新奴隶的好时机，却是抛售的糟糕时机。<span class="noteworthy">奴隶市场价格已下跌。</span>`);
			V.menialDemandFactor -= 12000;
		}
		V.menialDemandFactor = Math.clamp(V.menialDemandFactor, -50000, 50000);
		V.slaveCostFactor = menialSlaveCost()/1000;
		App.Events.addParagraph(node, r);
	}
};
