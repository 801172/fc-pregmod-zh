/**
 *
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.Interact.forceFeeding = function(slave) {
	const node = new DocumentFragment();
	let r = [];

	const {
		He, His,
		he, his, him, himself, girl
	} = getPronouns(slave);

	let doMe;

	const belly = bellyAdjective(slave);
	if (slave.bellyAccessory !== "a support band") {
		slave.bellyAccessory = "none";
	}
	let isDone = slave.inflation-1;
	let pregDiscovery = 0;
	r.push(`你把${him}叫过来，让${him}耐心等一会儿。`);
	if (slave.fetish === Fetish.MINDBROKEN) {
		r.push(`${He}毫无反应，`);
	} else {
		r.push(`${He}几乎来不及琢磨你为何叫来${him}，就在这时`);
	}
	r.push(`另一名奴隶搬进来一对`);
	if (slave.inflation === 3) {
		r.push(`one gallon`);
	} else if (slave.inflation === 2) {
		r.push(`two liter`);
	} else {
		r.push(`one liter`);
	}
	r.push(`装满奴隶食物的桶满溢而出。${He}要把它们全部吃掉，而${him}会享受${he}进食的样子。`);

	if (slave.inflation > 1 && slave.preg > 1) {
		r.push(`${He} 看起来对那东西感到恶心`);
		if (canSee(slave)) {
			r.push(`sight`);
		} else if (canSmell(slave)) {
			r.push(`smell`);
		} else {
			r.push(`very existence`);
		}
		r.push(`of the food.`);
	} else if (slave.fetish === Fetish.SUBMISSIVE && slave.devotion >= -20) {
		r.push(`${He}想到自己被迫为了取悦别人而进食，脸红了。`);
	} else if (slave.behavioralFlaw === "gluttonous" && slave.devotion >= -20) {
		r.push(`${He}对你竟然认可${his}的暴食，甚至为${him}摆出一桌盛宴，感到惊叹不已。`);
	} else if (slave.behavioralFlaw === "gluttonous") {
		r.push(`${He}对你的意图犹豫不决，但当${his}的肚子开始咕咕作响时，${he}还是让步了。`);
		if (canSee(slave)) {
			r.push(`sight`);
		} else if (canSmell(slave)) {
			r.push(`smell`);
		} else {
			r.push(`anticipation`);
		}
		r.push(`${his} 的待用餐食。`);
	} else if (slave.behavioralFlaw === "anorexic") {
		r.push(`${He} 对那……皱起眉头`);
		if (canSee(slave)) {
			r.push(`sight`);
		} else if (canSmell(slave)) {
			r.push(`smell`);
		} else {
			r.push(`thought`);
		}
		r.push(`关于即将进入${him}的食物。${He}知道你不会让它之后再回来。`);
	}

	if (canMove(slave)) {
		r.push(`你让${him}坐到你的腿上并张开`);
		if (slave.fetish === Fetish.MINDBROKEN) {
			r.push(`睁得很大，但${he}仍然一动不动、毫无反应。对破碎的心灵说话是徒劳的。`);
		} else {
			r.push(`wide.`);
		}
		if (slave.devotion < -20) {
			r.push(`一想到要被迫吃下那么多食物，${he}就试图`);
			if (canWalk(slave)) {
				r.push(`step back,`);
			} else {
				r.push(`crawl away,`);
			}
			r.push(`但你抓住${him}，把${him}拉到你的腿上，并用一只手臂环住`);
		} else if (slave.fetish === Fetish.SUBMISSIVE) {
			r.push(`${He}温顺地坐进你的腿上，当${he}感觉到你惯用的手环住`);
		} else if (slave.behavioralFlaw === "gluttonous") {
			r.push(`${He} 毫不拖延地就位，${his} 嘴张开着，当你用手环住`);
		} else if (slave.devotion <= 20) {
			r.push(`${He}毫无怨言地照做，让${himself}坐到你的腿上，当你环住手臂时微微颤抖`);
		} else if (slave.devotion <= 50) {
			r.push(`${He} 犹豫了一下，但最终还是坐到了你的腿上，同时你用手臂环住`);
		} else {
			r.push(`${He}急切地让${himself}坐到你腿上，你则环起手臂`);
		}
	} else if (isAmputee(slave)) {
		if (slave.devotion < -20) {
			r.push(`${He} 很反感被迫吃下那么多食物的念头，但身为截肢者，${He} 对此无能为力。你把 ${him} 抱到腿上，用一只手臂环住`);
		} else if (slave.fetish === Fetish.SUBMISSIVE) {
			r.push(`${He}反对被迫吃下那么多食物的想法，但身为截肢者对此无能为力；反正${he}也不会违抗你的命令。${He}因快感而颤抖，当你把${him}抱到腿上，用一只强势的手臂环住`);
		} else if (slave.behavioralFlaw === "gluttonous") {
			r.push(`${He} 迫不及待地想大快朵颐，但身为截肢者，${He} 无法自己调整姿势。你把 ${him} 抱到腿上，用一只手臂环住，${He} 因期待而颤抖`);
		} else if (slave.devotion <= 20) {
			r.push(`${He}对被迫进食感到犹豫，但身为截肢者无能为力。你把${him}抱到腿上，用手臂环住`);
		} else if (slave.devotion <= 50) {
			r.push(`${He}对被强行喂食有些犹豫，但身为截肢者对此无能为力。你把${him}抱到膝上，手臂环抱着`);
		} else {
			r.push(`${He} devotedly`);
			if (canSee(slave)) {
				r.push(`looks`);
			} else {
				r.push(`smiles`);
			}
			r.push(`在你把${him}抱上膝头、手臂环住时看着你`);
		}
	} else {
		r.push(`你告知${him}，${he}要坐到你的腿上，并为${his}的餐食张开嘴。`);
		if (slave.devotion < -20) {
			r.push(`${He}反对被迫吃下所有那些食物的想法，但既然${he}无法动弹，也逃不掉。你把${him}抱到腿上，用一只手臂环住`);
		} else if (slave.fetish === Fetish.SUBMISSIVE) {
			r.push(`${He}毫无异议地接受你的命令。当你把${him}抱上大腿、用一只强势的手臂环住时，${He}因快感而颤抖`);
		} else if (slave.behavioralFlaw === "gluttonous") {
			r.push(`${He}急切地想更快地到你腿上。当你把${him}抱到腿上时，${He}因期待而颤抖，你搂住手臂`);
		} else if (slave.devotion <= 20) {
			r.push(`${He}毫无怨言地照做了。你把${him}抱到你的腿上，伸出一只手臂环住`);
		} else if (slave.devotion <= 50) {
			r.push(`${He}犹豫了片刻，随后表示接受。你把${him}抱到腿上，用一只手臂搂住`);
		} else {
			r.push(`${He} 兴奋地扭动身体，你把 ${him} 抱到腿上，并搂住一只手臂`);
		}
	}
	if (slave.fetish === Fetish.MINDBROKEN) {
		r.push(`你伸出手，环抱住手臂`);
	}

	r.push(`around ${his}`);
	if (slave.weight > 190) {
		r.push(`immensely soft`);
	} else if (slave.belly >= 150000) {
		r.push(belly);
	} else if (slave.weight > 160) {
		r.push(`massive soft`);
	} else if (slave.weight > 130) {
		r.push(`giant soft`);
	} else if (slave.belly >= 1500) {
		r.push(belly);
	} else if (slave.weight > 95) {
		r.push(`huge soft`);
	} else if (slave.weight > 30) {
		r.push(`big soft`);
	} else if (slave.weight > 10) {
		r.push(`soft`);
	} else if (slave.muscles > 95) {
		r.push(`chiseled`);
	} else if (slave.muscles > 30) {
		r.push(`muscular`);
	} else if (slave.muscles > 5) {
		r.push(`firm, ripped`);
	} else {
		r.push(`firm, flat`);
	}
	if (slave.fetish === Fetish.MINDBROKEN) {
		r.push(`肚子，把${him}拉到你的腿上。`);
	} else {
		r.push(`腹部。`);
	}

	r.push(`你紧紧抱住${him}，把${his}的餐食拉近，舀起一杯，送到${his}的唇边。`);
	if (slave.fetish === Fetish.MINDBROKEN) {
		r.push(`让 ${him} 吞下内容物几乎不费吹灰之力`);
	} else if (slave.devotion < -20) {
		r.push(`${He}在你膝上挣扎，不肯张开${his}嘴。你把杯子扔回桶里，俯身靠近。你迅速捏住${his}的鼻子，引得${girl}惊慌地挣扎。`);
		if (hasAnyLegs(slave)) {
			r.push(`你警告${him}，如果${he}再次靠近打翻桶，${his}的惩罚将会很严厉。`);
		}
		r.push(`在${his}嘴巴被强行张开后，你现在有了一个清晰的通道，可以将奴隶的食物倒入${his}的嘴巴。${He}在${he}努力用${his}鼻子闭着的情况下挣扎着吞咽，发出咯咯的声音。喝了几杯后，${his}的脸因不适而流下了泪水。哭泣着，${he}恳求你取下夹具，让${he}可以像一个好${girl}那样喝东西。`);
	} else if (slave.fetish === Fetish.SUBMISSIVE) {
		r.push(`${He}顺从地喝下其中的东西，并让${his}的双唇准备好迎接下一次，`);
	} else if (slave.behavioralFlaw === "gluttonous") {
		r.push(`${He}匆忙咽下嘴里的东西，又为下一口张大嘴，`);
	} else if (slave.devotion <= 20) {
		r.push(`${He} 一言不发地喝下里面的东西，`);
	} else if (slave.devotion <= 50) {
		r.push(`${He} 毫不犹豫地喝下了里面的东西，`);
	} else {
		r.push(`${He} 高兴地一饮而尽，`);
	}

	if (slave.fetish !== Fetish.MINDBROKEN && slave.devotion < -20) {
		r.push(`你欣然照办，毫不耽搁地把一杯又一杯送到${his}嘴边。`);
	} else {
		r.push(`于是你继续一杯接一杯地端上来。`);
	}

	r.push(`你能感觉到${his}的${slave.skin}肚子因${slave.inflationType}而膨胀，它顶着你的手向外推。一旦${he}喝下了两升，你给了${his}那鼓胀的肚子一巴掌，引来了`);
	if (slave.fetish === Fetish.MINDBROKEN) {
		r.push(`被彻底驯服的奴隶轻轻打了个嗝`);
	} else if (slave.devotion < -20) {
		r.push(`呻吟的奴隶的一阵颤抖`);
	} else if (slave.fetish === Fetish.SUBMISSIVE) {
		r.push(`一声低沉的嗝，呻吟着的奴隶立刻为此道歉，`);
	} else if (slave.behavioralFlaw === "gluttonous") {
		r.push(`呻吟的奴隶发出一声轻微的嗝`);
	} else if (slave.devotion <= 20) {
		r.push(`臃肿的奴隶轻轻一颤`);
	} else if (slave.devotion <= 50) {
		r.push(`被灌得太满的奴隶立刻为这声小嗝道歉，`);
	} else {
		r.push(`臃肿的奴隶打了个可爱的嗝，随后${his}的舌头舔过${his}的嘴唇`);
	}
	r.push(`而且 ${his} 的肚子轻轻晃动了一下。`);

	App.Events.addParagraph(node, r);
	r = [];

	if (slave.pregKnown === 0 && slave.preg > slave.pregData.normalBirth/13.33 && isDone > 0) {
		r.push(`下一份食物一进入 ${him} 你就感觉不对劲。${He} 开始翻腾，`);
		if (slave.fetish !== Fetish.MINDBROKEN && slave.devotion > 50) {
			r.push(`挣扎着咽下奴隶食物，然而${he}很快就将${his}胃里的东西全部吐到了地板上。`);
		} else {
			r.push(`很快将${his}胃里的东西全部吐出`);
		}
		if (slave.fetish === Fetish.MINDBROKEN) {
			r.push(`洒满${himself}和你的腿上。`);
		} else if (slave.devotion < -20) {
			r.push(`洒满${himself}和你的腿上。`);
		} else if (slave.fetish === Fetish.SUBMISSIVE) {
			r.push(`onto your floor.`);
		} else if (slave.behavioralFlaw === "gluttonous") {
			r.push(`洒满${himself}和你的腿上。`);
		} else if (slave.devotion <= 20) {
			r.push(`洒满${himself}和你的腿上。`);
		} else if (slave.devotion <= 50) {
			r.push(`across the floor.`);
		}
		r.push(`这看起来并非故意，`);
		if (slave.fetish === Fetish.MINDBROKEN) {
			r.push(`${him} 身上的问题不算多，但仍不可接受。`);
		} else if (slave.devotion < -20) {
			r.push(`鉴于 ${he} 在你的怒火下可怜巴巴地畏缩着，但这完全不可接受。`);
		} else if (slave.fetish === Fetish.SUBMISSIVE) {
			r.push(`考虑到${he}正恳求用${his}的舌头把它舔干净，但这完全不可接受。`);
		} else if (slave.behavioralFlaw === "gluttonous") {
			r.push(`考虑到${he}因失去这样一顿饭而泪流满面，但这完全不可接受。`);
		} else if (slave.devotion <= 20) {
			r.push(`鉴于 ${he} 正求你再次尝试，但这完全不可接受。`);
		} else if (slave.devotion <= 50) {
			r.push(`鉴于${he}因让你失望而多么失落，但这完全不可接受。`);
		} else {
			r.push(`考虑到 ${he} 因辜负你而多么失望，但这令人担忧。这么好的奴隶不该做这种坏事。`);
		}
		pregDiscovery = 1;
	} else {
		if (isDone > 0) {
			isDone--;
			r.push(`但 ${he} 还没完`);
			if (slave.fetish === Fetish.MINDBROKEN) {
				r.push(`yet.`);
			} else if (slave.devotion < -20) {
				r.push(`yet.`);
			} else if (slave.fetish === Fetish.SUBMISSIVE) {
				r.push(`不过，${he}并不介意。`);
			} else if (slave.behavioralFlaw === "gluttonous") {
				r.push(`然而，令${his}大为高兴。`);
			} else if (slave.devotion <= 20) {
				r.push(`然而，令${his}大为沮丧。`);
			} else if (slave.devotion <= 50) {
				r.push(`不过，${he}可不敢冒险抱怨。`);
			} else {
				r.push(`不过，${he}并不会抱怨满足你的欲望。`);
			}
			r.push(`你越来越频繁地喂哺${him}；${his}的肚子越胀越大，也越来越沉，随着${he}`);
			if (slave.fetish === Fetish.MINDBROKEN) {
				r.push(`guzzles`);
			} else if (slave.devotion < -20) {
				r.push(`painstakingly drinks`);
			} else if (slave.fetish === Fetish.SUBMISSIVE) {
				r.push(`diligently drinks`);
			} else if (slave.behavioralFlaw === "gluttonous") {
				r.push(`desperately sucks down`);
			} else if (slave.devotion <= 20) {
				r.push(`diligently drinks`);
			} else if (slave.devotion <= 50) {
				r.push(`diligently drinks`);
			} else {
				r.push(`diligently drinks`);
			}
			r.push(`奴隶食物。你调整姿势，以便更好地握住${his}鼓起的食物肚。当${he}越过一加仑的标记时，你用力晃了晃那肿胀的圆球，引得`);
			if (slave.fetish === Fetish.MINDBROKEN) {
				r.push(`那个被玩坏的奴隶打了个嗝，你手臂下传来大量动静。`);
			} else if (slave.devotion < -20) {
				r.push(`哭泣的奴隶痛苦地打了个嗝，你手臂下传来大量动静。`);
			} else if (slave.fetish === Fetish.SUBMISSIVE) {
				r.push(`一声因兴奋而发出的呻吟，以及你手臂下大量运动的反应。`);
			} else if (slave.behavioralFlaw === "gluttonous") {
				r.push(`一声响亮的打嗝，你手臂下传来大量动静，还有讨要更多食物的请求。`);
			} else if (slave.devotion <= 20) {
				r.push(`吃得饱饱的奴隶勉强打了个嗝，你的手臂下传来剧烈的动静。`);
			} else if (slave.devotion <= 50) {
				r.push(`一声小小的打嗝，那个臃肿的奴隶立刻为此道歉，以及你手臂下的大量动作。`);
			} else {
				r.push(`臃肿的奴隶轻叹一声，随后请求更多，而你手臂下方传来大量动作。`);
			}
			App.Events.addParagraph(node, r);
			r = [];
		}
		if (isDone > 0) {
			if (slave.fetish === Fetish.MINDBROKEN) {
				r.push(`${He}不适地扭动了一下，但${he}还有一加仑的量要填，所以你继续把食物塞进${his}嘴里。`);
			} else if (slave.devotion < -20) {
				r.push(`${He} 不适地扭动着，但 ${he} 还有另一加仑要喝，而 ${he} 也知道这一点。你提醒 ${him} 你可以在这种状态下如何折磨 ${him}，这样你就可以继续往 ${his} 的嘴里喂食而不会遇到太多抵抗。`);
			} else if (slave.fetish === Fetish.SUBMISSIVE) {
				r.push(`${He} 逐渐适应了，因为 ${he} 还有另一加仑要喝，而 ${he} 也知道这一点。吞咽着，${he} 打开 ${his} 的嘴，准备服从 ${his} 的支配。`);
			} else if (slave.behavioralFlaw === "gluttonous") {
				r.push(`${He} 还有一加仑要完成，${he} 心知肚明，所以 ${he} 毫不拖延地让你知道 ${he} 准备好了。`);
			} else if (slave.devotion <= 20) {
				r.push(`${He} 开始挣扎，当 ${he} 意识到 ${he} 还有另一加仑要喝时。吞咽着，${he} 打开嘴，另一份食物正接近 ${his} 的嘴。`);
			} else if (slave.devotion <= 50) {
				r.push(`${He}还有整整一加仑要喝，${he}心里清楚，所以${he}尽${his}最大努力让自己舒服些，给${his}的肚子留出长大的空间。${he}大口吞咽着，认真地为下一份张开嘴。`);
			} else {
				r.push(`${He} 还有另一加仑要走，${he} 知道这一点，但如果 ${getWrittenTitle(slave)} 想让 ${him} 被塞得像火鸡一样，${he} 会很乐意配合。${He} 毫不犹豫地为你准备下一份。`);
			}
			r.push(`你能感觉到${his}中部压力渐增，因为它在你手臂下越来越鼓胀。${He}`);
			if (slave.fetish === Fetish.MINDBROKEN) {
				r.push(`机械地喝下你喂给${him}的每一口，毫不顾及${his}自己的健康。`);
			} else if (slave.devotion < -20) {
				r.push(`艰难地咽下你喂给${him}的每一口，一有机会${he}就大口喘气。`);
			} else if (slave.fetish === Fetish.SUBMISSIVE) {
				r.push(`艰难地咽下你喂给${him}的每一口，一有机会${he}就大口喘气。`);
			} else if (slave.behavioralFlaw === "gluttonous") {
				r.push(`强行咽下你给${him}的每一口，并在${his}嘴里没满时大口喘气。`);
			} else if (slave.devotion <= 20) {
				r.push(`艰难地咽下你喂给${him}的每一口，一有机会${he}就大口喘气。`);
			} else if (slave.devotion <= 50) {
				r.push(`顺从地咽下你给${him}的每一口，并在吞咽间隙粗重喘息。`);
			} else {
				r.push(`虔诚地咽下你喂给${him}的每一口，在间隙中挑逗地喘息着恢复${his}的呼吸。`);
			}
			r.push(`最后一点奴隶食物进入${his}的胃里后，你给了那紧实的球体一个`);
			if (slave.devotion > 20) {
				r.push(`gentle`);
			}
			r.push(`slap, eliciting`);
			if (slave.fetish === Fetish.MINDBROKEN) {
				r.push(`那个被击垮的奴隶打了一个响嗝。`);
			} else if (slave.devotion < -20) {
				r.push(`紧绷的奴隶打了一个响嗝，并投来一道瞪视。`);
			} else if (slave.fetish === Fetish.SUBMISSIVE) {
				r.push(`顺从的奴隶打了一个大嗝，还发出羞耻的吱声。`);
			} else if (slave.behavioralFlaw === "gluttonous") {
				r.push(`臃肿的贪吃者打了一个大大的饱嗝，满足地叹了口气。`);
			} else if (slave.devotion <= 20) {
				r.push(`被灌得太满的奴隶压抑的一声闷哼。`);
			} else if (slave.devotion <= 50) {
				r.push(`被灌得太满的奴隶打了个小嗝，${he}立刻为此道歉。`);
			} else {
				r.push(`那个被塞满的奴隶打了个大嗝，还调皮地吐了吐舌头。`);
			}
			r.push(`${His}的腹部绷得像鼓一样；你`);
			if (slave.devotion > 20) {
				r.push(`rub it some more`);
			} else {
				r.push(`又拍了几下`);
			}
			r.push(`当你欣赏它的尺寸时。`);
			doMe = 1;
			App.Events.addParagraph(node, r);
			r = [];
		}
		r.push(`踢开空桶，你帮${his}`);
		if (slave.fetish === Fetish.MINDBROKEN) {
			r.push(`hiccupping`);
		} else if (slave.devotion < -20) {
			r.push(`hiccupping`);
		} else if (slave.fetish === Fetish.SUBMISSIVE) {
			r.push(`hiccupping`);
		} else if (slave.behavioralFlaw === "gluttonous") {
			r.push(`hiccupping`);
		} else if (slave.devotion <= 20) {
			r.push(`heaving`);
		} else if (slave.devotion <= 50) {
			r.push(`hefty`);
		} else {
			r.push(`hefty`);
		}
		r.push(`庞大的身躯倒在沙发上恢复。`);
		if (slave.fetish === Fetish.MINDBROKEN) {
			r.push(`休息了几分钟，并在${his}的饭菜似乎要反上来时被你瞪了几眼后，`);
		} else if (slave.devotion < -20) {
			r.push(`${He}`);
			if (canSee(slave)) {
				r.push(`looks in your eyes,`);
			} else {
				r.push(`faces you,`);
			}
			r.push(`仿佛几乎在要求答案。${He} 看起来对你接下来会做什么感到不安。休息了几分钟后，再加上每当 ${his} 的饭菜似乎要吐出来时你投去的几道瞪视，`);
		} else if (slave.fetish === Fetish.SUBMISSIVE) {
			r.push(`${He}`);
			if (canSee(slave)) {
				r.push(`looks in your eyes;`);
			} else {
				r.push(`faces you;`);
			}
			r.push(`${his}脸上带着满足的微笑。${He}看起来几乎为这一切结束而有些难过，尽管${his}咕咕作响的肚子表明并非如此。休息几分钟后，`);
		} else if (slave.behavioralFlaw === "gluttonous") {
			r.push(`${He}`);
			if (canSee(slave)) {
				r.push(`looks in your eyes;`);
			} else {
				r.push(`faces you;`);
			}
			r.push(`${his}脸上带着满足的微笑。${He}看起来几乎为结束而难过，${his}的肚子大声咕噜着，表达对再没有食物咽下${his}喉咙的不满。休息几分钟后，`);
		} else if (slave.devotion <= 20) {
			r.push(`${He} 用疑惑的眼神看着你，不确定你接下来会做什么。${His} 的一顿饭几次试图从 ${him} 的嘴里返回，但 ${he} 为了防止 ${he} 呕吐而受到惩罚，紧紧地把它压住。休息了几分钟后，`);
		} else if (slave.devotion <= 50) {
			r.push(`${He} 满意地叹息，希望你会多关注一下 ${him}。${His} 的餐食几次试图重新回到 ${him} 的口中，但 ${he} 勤勉地将其按住。休息几分钟后，`);
		} else {
			r.push(`${He} 满意地叹息，希望你会多关注一下 ${him}。${He} 骄傲地告诉你，如果你愿意的话，${him} 里还能装下更多东西。休息几分钟后，`);
		}
		r.push(`你命令${him}继续塞满${himself}，以维持${his}当前的尺寸，直到你另有吩咐。`);
		if (slave.fetish !== Fetish.MINDBROKEN && slave.devotion >= -20 && slave.behavioralFlaw === "gluttonous") {
			r.push(`${He}听到命令后高兴地尖叫。`);
		}
		r.push(`你把剩余的 ${his} 时间用于恢复`);
		if (slave.fetish === Fetish.MINDBROKEN) {
			r.push(`挑逗${his}的肚子，直到你厌倦了${him}，便打发${him}踏上${his}的路。`);
		} else if (slave.devotion < -20) {
			r.push(`折磨${his}咕咕作响的肚子，直到你厌倦${his}的抽泣，便送${him}踏上${his}的路。`);
		} else if (slave.fetish === Fetish.SUBMISSIVE && slave.devotion <= 20) {
			r.push(`玩弄${his}的肚子，直到你厌倦${his}的呻吟，便送${him}踏上${his}的路。`);
		} else if (slave.behavioralFlaw === "gluttonous" && slave.devotion <= 20) {
			r.push(`按摩 ${his} 吃饱的肚子，直到你对 ${him} 厌倦，然后把 ${him} 送上 ${his} 路。`);
		} else if (slave.devotion <= 20) {
			r.push(`折磨${his}咕咕作响的肚子，直到你厌倦${his}的呻吟，便送${him}踏上${his}的路。`);
		} else if (slave.devotion <= 50) {
			r.push(`你尽情关注着 ${his} 鼓胀的肚子，令 ${his} 非常高兴，直到你对 ${him} 疲倦了，于是将 ${him} 送上了 ${his} 的路。`);
		} else {
			r.push(`玩弄着 ${his} 的肚子。${He} 也加入进来，为你能对……感到满意而高兴`);
			if (doMe !== 1) {
				r.push(`outcome.`);
			} else {
				r.push(`outcome, but ${his}`);
				if (canSee(slave)) {
					r.push(`eyes tell`);
				} else {
					r.push(`face tells`);
				}
				r.push(`你的${he}还想要更多。`);
			}
			// Fucks for devoted slaves.
			doMe = 1;
			let sexType;
			if (canDoVaginal(slave) && slave.vagina > 0) {
				sexType = "vaginal";
			} else if (canDoAnal(slave) && slave.anus > 0) {
				sexType = "anal";
			} else {
				sexType = "none";
			}
			if (sexType !== "none") {
				if (V.PC.belly >= 10000) {
					doMe = 0;
					r.push(`${His}`);
					if (sexType === "vaginal") {
						r.push(`pussy`);
					} else {
						r.push(`ass`);
					}
					r.push(`正承受着来自${his}隆起腹部的巨大压力，感觉一定非常美妙；它甚至`);
					if (sexType === "vaginal") {
						r.push(`sopping wet for`);
					} else {
						r.push(`eagerly winking at`);
					}
					r.push(`你。不幸的是，无论你怎么努力，都找不到一个能同时容纳${his}塞满食物的肚子和你自己怀孕的腹部的姿势。你叹了口气，只好改用${his}的嘴。`);
				} else {
					if (V.PC.dick !== 0) {
						r.push(`你已经硬如岩石，于是你`);
					} else {
						if (sexType === "vaginal") {
							r.push(`你戴上假阳具，然后`);
						} else {
							r.push(`你戴上假阳具，涂上润滑剂，`);
						}
					}
					r.push(`拉开 ${his} 的双腿，`);
					if (sexType === "vaginal") {
						r.push(`revealing ${his}`);
						if (slave.vaginaLube > 1) {
							r.push(`sopping wet,`);
						} else if (slave.vaginaLube > 0) {
							r.push(`moist,`);
						} else {
							r.push(`相对于平时干燥的状态，显得湿润，`);
						}
						if (slave.vagina >= 10) {
							r.push(`devastated`);
						} else if (slave.vagina > 3) {
							r.push(`cavernous`);
						} else if (slave.vagina > 2) {
							r.push(`loose`);
						} else if (slave.vagina > 1) {
							r.push(`used`);
						} else {
							r.push(`tight`);
						}
						r.push(`小穴。`);
					} else {
						r.push(`并托起${his}的丰腴部位，露出${his}`);
						if (slave.anus > 3) {
							r.push(`gaping asshole.`);
						} else if (slave.anus > 2) {
							r.push(`loose anus.`);
						} else if (slave.anus > 1) {
							r.push(`used asshole.`);
						} else {
							r.push(`tight asshole.`);
						}
					}
					r.push(`${His} 的肚子对它施加了如此大的压力，以至于`);
					const looseness = (sexType === "vaginal") ? slave.vagina : slave.anus;
					if (sexType === "vaginal" && looseness >= 10) {
						r.push(`现在你也许能获得不错的摩擦感了。`);
						if (V.PC.dick !== 0) {
							r.push(`当你滑入时，你实际上能感觉到${his}阴道的两侧。`);
						} else {
							r.push(`你滑了进去，仿佛这仍然不算什么。`);
						}
					} else if (looseness > 3) {
						r.push(`你应该能从中得到一次不错的操。`);
						if (V.PC.dick !== 0) {
							r.push(`当你滑入时，你忍不住惊讶于自己竟遇到了一些阻力。`);
						} else {
							r.push(`你毫不费力地滑了进去。`);
						}
					} else if (looseness > 2) {
						r.push(`it won't feel so`);
						if (sexType === "vaginal") {
							r.push(`worn out.`);
						} else {
							r.push(`stretched.`);
						}
						if (V.PC.dick !== 0) {
							r.push(`${He} 在你挤入 ${him} 时给出了不错的抵抗。`);
						} else {
							r.push(`你毫无困难地挤了进去。`);
						}
					} else if (looseness > 1) {
						r.push(`那肯定会感觉很紧。`);
						if (V.PC.dick !== 0) {
							r.push(`${His}`);
							if (sexType === "vaginal") {
								r.push(`pussy`);
							} else {
								r.push(`anus`);
							}
							r.push(`感觉很棒，你几乎是硬挤进去的。`);
						} else {
							r.push(`你稍微用力挤了进去。`);
						}
					} else {
						r.push(`你几乎塞不进去。`);
						if (V.PC.dick !== 0) {
							r.push(`${His}`);
							if (sexType === "vaginal") {
								r.push(`vagina`);
							} else {
								r.push(`rear`);
							}
							r.push(`它太紧了，你几乎进不去，但费了点劲，你还是成功挤进了它紧窄的空间。${He}比任何`);
							if (sexType === "anal") {
								r.push(`anal`);
							}
							r.push(`你曾经操过的处女。`);
						} else {
							r.push(`You have to`);
							if (sexType === "vaginal") {
								r.push(`lube up some,`);
							} else {
								r.push(`get a little rough,`);
							}
							r.push(`但最终你还是设法滑进了${his}极其紧窄的`);
							if (sexType === "vaginal") {
								r.push(`vagina.`);
							} else {
								r.push(`肛门。`);
							}
						}
					}
					r.push(`一旦你完全插入，就把手放在 ${his} 鼓胀的腹部上，渴望感受到它随着你与 ${him} 的性行为而移动。`);
					if (hasAnyArms(slave)) {
						r.push(`${His} 自己的 ${hasBothArms(slave) ? `join` : `joins`} yours atop the taut dome.`);
					}
					r.push(`每一次向塞满的${SlaveTitle(slave)}深处挺进，都会让${his}的丰满中段猛地向后跃开，随后重重地撞在你的肚子上，伴随着一声呻吟。当你加快节奏时，${he}开始激烈地反抗你，给${his}的身体增添了更多的动作。不久之后，你就达到了高潮，射精后，你看到了${his}自己的高潮。看着${his}的中段努力地收缩，试图包裹住${him}内部的大量奴隶食物，这让你精神一振，准备进行第二轮。`);
					if (V.PC.balls >= 30) {
						r.push(`等你结束时，${he}已经大得惊人；你大量的精液从${him}一阵阵涌出，而${his}的身体则拼命挣扎着，试图缓解你巨大的睾丸注入${him}的多余压力。`);
					}
					r.push(`Once you are spent,`);
					if (V.PC.balls >= 30) {
						r.push(`并迫使${he}将你的精液排出，`);
					}
					r.push(`you settle down beside ${him} and rest your head against ${his} belly; it almost feels like a water-filled pillow, albeit a little noisy. You and ${slave.slaveName} doze off together for a much needed nap. You don't get much rest; ${his} 胃里不停地咕咕作响让你睡不着，于是你打发 ${him} on ${his} 方式。 ${He} 给了你最后一个吻，并热切地期待着下一次。`);
					if (sexType === "vaginal") {
						r.push(VCheck.Vaginal(slave, 2));
					} else {
						r.push(VCheck.Anal(slave, 2));
					}
				}
			} else {
				doMe = 0;
			}
			if (doMe === 0) {
				if (V.PC.dick !== 0) {
					r.push(`你爬到${his}的头部上方的沙发上，将勃起的阴茎直接插入${his}等待着的口中。${He}热情地吸吮着你，${his}的腹部随着每一次挺动而颤动着${canPenetrateThroat(V.PC) ? `into ${his} throat` : `between ${his} lips`}. You cum fast and hard into ${him}, 这是在……期间身处临界状态的产物 ${his} feeding;`);
					if (slave.behavioralFlaw === "gluttonous") {
						r.push(`${he}若无其事地承受下来，继续吮吸，${his}的贪欲毫无界限。`);
					} else {
						r.push(`${he}立刻吞了下去，继续吸吮。这时你简直要发誓${he}是个贪吃鬼。`);
					}
				} else {
					r.push(`You crawl onto the couch above ${his} 头，把你渴望的小穴直接压到 ${his} outstretched tongue. ${He} eagerly eats you out, ${his} belly wobbling along to ${his} vigorous licking. You cum fast and hard onto ${him}, 这是在……期间身处临界状态的产物 ${his} feeding;`);
					if (slave.behavioralFlaw === "gluttonous") {
						r.push(`${he} 把这一切舔得一干二净，然后继续取悦你，${his} 的暴食毫无节制。`);
					} else {
						r.push(`${he} 立刻舔舐起来，并继续取悦你。你简直要发誓 ${he} 到了这个地步是个贪吃鬼。`);
					}
				}
				r.push(`等你筋疲力尽后，你滑下身子，靠在 ${him} and rest your head against ${his} belly; it almost feels like a water-filled pillow, albeit a little noisy. You and ${slave.slaveName} doze off together for a much needed nap. You don't get much rest; ${his} 胃里不停的咕噜声和翻腾让你睡不着，于是你派 ${him} on ${his} 方式。 ${He} 给了你最后一个吻，并热切地期待着下一次。`);

				seX(slave, "oral", V.PC, "penetrative", 2);
			}
		}
	}

	if (pregDiscovery === 1) {
		r.push(`在你设法让${his}停止呕吐并清理干净后，你决定查明这场混乱的根源。虽然大多数检测结果都正常，但有一项特别引起了你的注意；<span class="lime">${he}怀孕了${(slave.preg > slave.pregData.normalBirth/4) ? ` and surprisingly far along` : ``}.</span>`);
		deflate(slave);
		discoverPregnancy(slave, true);
	} else {
		if (slave.inflation === 3) {
			if (canWalk(slave) || (canMove(slave) && slave.rules.mobility === "permissive")) {
				r.push(`${He}小心翼翼地离开你的办公室，揉着${his}撑得鼓鼓的肚子，${he}走了出去。`);
			} else {
				r.push(`${His} 的肚子沉重地晃动着，${he} 正被搀扶着离开你的办公室。`);
			}
			r.push(`被灌得如此之满，<span class="health dec">肯定对${his}的健康产生了负面影响</span>。`);
			healthDamage(slave, 10);
		} else if (slave.inflation === 2) {
			if (canWalk(slave) || (canMove(slave) && slave.rules.mobility === "permissive")) {
				r.push(`${He}小心翼翼地离开你的办公室，${he}走时揉着${his}撑得满满的肚子。`);
			} else {
				r.push(`${His} 的肚子沉重地晃动着，${he} 正被搀扶着离开你的办公室。`);
			}
		} else if (slave.inflation === 1) {
			if (canWalk(slave) || (canMove(slave) && slave.rules.mobility === "permissive")) {
				r.push(`${He}小心翼翼地离开你的办公室，${he}走时揉着${his}鼓胀的肚子。`);
			} else {
				r.push(`${His} 的肚子晃动着，${he} 被人搀扶着走出你的办公室。`);
			}
		}
		if (slave.fetish === Fetish.MINDBROKEN) {
			r.push(`你怀疑这个被弄坏的 ${girl} 是否理解了你的命令，但若 ${he} 让你失望，你更享受强行喂食 ${him} 的念头。`);
		}
	}

	SetBellySize(slave);
	App.Events.addParagraph(node, r);
	return node;
};
