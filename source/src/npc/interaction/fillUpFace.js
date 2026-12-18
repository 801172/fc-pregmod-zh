/**
 *
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.Interact.fillUpFace = function(slave) {
	const node = new DocumentFragment();
	let r = [];

	const {
		He, His,
		he, his, him, himself
	} = getPronouns(slave);

	if (slave.bellyAccessory !== "a support band") {
		slave.bellyAccessory = "none";
	}
	let pregDiscovery = 0;
	const belly = bellyAdjective(slave);
	r.push(`你将一根软管连接到${V.dairyName}的水龙头上，将管道设置为泵送${slave.inflationType}，并将其特殊的喷嘴固定在上面，这种喷嘴配有用于固定抗拒奴隶的带子，然后你叫${him}过来，这样你可以在喂${him}喝${slave.inflationType}的同时感受${him}的反应。`);

	if (slave.inflation > 1 && slave.preg > 1) {
		r.push(`${He}想到要收下那么多，显得很不安，那远远超出正常范围。`);
		pregDiscovery = 1;
	} else {
		if (slave.fetish === Fetish.SUBMISSIVE && slave.devotion >= -20) {
			r.push(`${He} 一想到被强行喂食就脸红了。`);
		} else if (slave.fetish === "cumslut" && slave.devotion >= -20 && slave.inflationType === "cum") {
			r.push(`${He}对变成一个精液气球的想法感到非常高兴。`);
		}
		if (slave.devotion >= -20 && (slave.inflationType === "cum" || slave.inflationType === "milk")) {
			if (slave.behavioralFlaw === "gluttonous") {
				r.push(`${He}很兴奋，因为你要给${him}这样一顿饱餐。`);
			} else if (slave.behavioralFlaw === "anorexic") {
				r.push(`${He}犹豫着，不知道你是不是想让${him}增重。`);
			}
		}
	}

	if (pregDiscovery === 1) {
		r.push(`不想冒这种麻烦的风险，你送${him}去接受医疗检查。虽然大多数检测结果都正常，但有一项特别引起了你的注意；<span class="lime">${He}怀孕了${(slave.preg > slave.pregData.normalBirth/4) ? `` : ` and surprisingly far along`}。不过，</span>${He}应该还能承受至少两升${slave.inflationType}。`);
		deflate(slave);
		discoverPregnancy(slave, true);
	} else if (slave.fetish === Fetish.MINDBROKEN) {
		if (canMove(slave)) {
			r.push(`你指示${him}坐到你腿上，张大${his}嘴准备含住软管，但${he}仍一动不动，毫无反应。对一颗破碎的心灵说话毫无意义。`);
		}
		r.push(`你伸出手，双臂环抱住${his}`);
		if (slave.weight > 190) {
			r.push(`immensely soft`);
		} else if (slave.belly >= 150000) {
			r.push(belly);
		} else if (slave.weight > 160) {
			r.push(`massive soft`);
		} else if (slave.weight > 130) {
			r.push(`giant soft`);
		} else if (slave.inflation === 2) {
			r.push(`晃荡作响，装满了${slave.inflationType}`);
		} else if (slave.belly >= 1500) {
			r.push(belly);
		} else if (slave.weight > 95) {
			r.push(`huge soft`);
		} else if (slave.inflation === 1) {
			r.push(`${slave.inflationType}-bloated`);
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
		r.push(`肚子，把${him}拉到你腿上。你将软管强行塞进${his}的喉咙，把它固定在${his}的头上以防滑出，然后把流量调到最低。一切就位后，你的双手又回到${his}咕噜作响的肚子上。`);
		if (slave.inflation === 2) {
			r.push(`你可以感觉到${his} ${slave.skin}的肚子随着${slave.inflationType}的填充而变得紧绷，它顶着你的手向外推。一旦你给${him} ${his}填满，你便拍了拍那颗结实的${his}肚子，引得被驯服的奴隶发出一声巨响的打嗝，而${his}的肠胃却毫无动静。你命令${him}继续将${himself}填满两加仑的${slave.inflationType}，直到你另有吩咐，然后帮助${his}将那臃肿的身躯扶到沙发上休息。休息几分钟后，当你几次投以严厉的目光，似乎${his}的餐食可能会吐出来时，那个呻吟着的${slave.slaveName}是否已经准备好被移动了？`);
		} else if (slave.inflation === 1) {
			r.push(`你可以感觉到${his} ${slave.skin}的肚子随着${slave.inflationType}的填充而变得更大，它顶着你的手向外推。一旦你给${him} ${his}填满，你便拍了拍那颗摇晃的${his}肚子，引得被驯服的奴隶发出一声打嗝，而${his}的肠胃却剧烈地蠕动。你命令${him}继续将${himself}填满四升的${slave.inflationType}，直到你另有吩咐，然后帮助${his}将那臃肿的身躯扶到沙发上休息。休息几分钟后，当你几次投以严厉的目光，似乎${his}的餐食可能会吐出来时，那个呻吟着的${slave.slaveName}是否已经准备好被移动了？`);
		} else {
			r.push(`你可以感觉到${his} ${slave.skin}的肚子随着${slave.inflationType}的填充而膨胀，它顶着你的手向外推。一旦你给${him} ${his}填满，你便拍了拍${his}那鼓胀的肚子，引得被驯服的奴隶发出一声小声的打嗝，而${his}的肠胃则微微颤动。你命令${him}继续将${himself}填满两升的${slave.inflationType}，直到你另有吩咐，然后帮助${his}将那摇晃的身躯扶到沙发上休息。休息几分钟后，当你几次投以严厉的目光，似乎${his}的餐食可能会吐出来时，那个打嗝的${slave.slaveName}是否已经准备好被移动了？`);
		}
	} else if (slave.devotion < -20) {
		if (canMove(slave)) {
			r.push(`你指示${him}坐到你的腿上，并为软管张大${his}的嘴。对被灌满的念头感到抗拒`);
			if (slave.inflation > 0) {
				r.push(`more`);
			}
			r.push(`和 ${slave.inflationType} 一起，${he} 试图`);
			if (canWalk(slave)) {
				r.push(`step back,`);
			} else {
				r.push(`crawl away,`);
			}
			r.push(`但你抓住 ${him}，把 ${him} 拉进怀里，双臂环住 ${his}`);
		} else if (hasAnyLimbs(slave)) {
			r.push(`你告诉${him} ${he}将坐在你的腿上，张开${his}的嘴接受水管，直到你告诉${him} ${he}已经喝饱为止。${He}反对被灌满的想法`);
			if (slave.inflation > 0) {
				r.push(`more`);
			}
			r.push(`${slave.inflationType}，但因为${he}无法移动，${he}无法逃脱。你将${him}抱到腿上，用双臂环住${his}`);
		} else {
			r.push(`${He} 反感被填满的念头`);
			if (slave.inflation > 0) {
				r.push(`more`);
			}
			r.push(`${slave.inflationType}，但身为截肢者对此无能为力。你把 ${him} 抱到腿上，双臂环住 ${him}`);
		}
		if (slave.weight > 190) {
			r.push(`immensely soft`);
		} else if (slave.belly >= 150000) {
			r.push(belly);
		} else if (slave.weight > 160) {
			r.push(`massive soft`);
		} else if (slave.weight > 130) {
			r.push(`giant soft`);
		} else if (slave.inflation === 2) {
			r.push(`晃荡作响，装满了${slave.inflationType}`);
		} else if (slave.belly >= 1500) {
			r.push(belly);
		} else if (slave.weight > 95) {
			r.push(`huge soft`);
		} else if (slave.inflation === 1) {
			r.push(`${slave.inflationType}-bloated`);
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
		r.push(`腹部。你强行把软管塞进${his}的喉咙，将其绑在${his}头上以防${him}把它拔出来，然后把流量调到最低。一切就绪后，你把双手放回${his}咕咕作响的胃上。`);
		if (slave.inflation === 2) {
			r.push(`你能感觉到${his} ${slave.skin}的肚子随着${slave.inflationType}的注入变得紧绷。一旦你给${him} ${his}灌满，你便拍打${his}鼓胀的肚子，让被灌得太满的奴隶发出干呕声，而${his}的胃却毫无反应。${He}`);
			if (canSee(slave)) {
				r.push(`looks in your eyes,`);
			} else {
				r.push(`faces you,`);
			}
			r.push(`仿佛几乎在逼问答案。${He} 对你接下来会做什么显得有些不安。你命令 ${him} 不管你是否说别的，都要让 ${himself} 装满两加仑的 ${slave.inflationType}，然后帮助 ${his} 把大量食物吐到沙发上以恢复体力。休息几分钟后，当你看到 ${his} 的餐食似乎又要吐出来时，朝 ${his} 投去几次严厉的目光，呻吟着的 ${slave.slaveName} 是否已经准备好被移动了。`);
		} else if (slave.inflation === 1) {
			r.push(`你能感觉到 ${his} 的 ${slave.skin} 肚子随着 ${slave.inflationType} 的推挤而变得越来越大。一旦你给 ${him} 倒满 ${his} 次，你就拍打一下这个颤动的 ${his} 肚子，让饱腹的奴隶打了个嗝，同时 ${his} 的肠道也剧烈地动了起来。${He}`);
			if (canSee(slave)) {
				r.push(`looks in your eyes,`);
			} else {
				r.push(`faces you,`);
			}
			r.push(`仿佛几乎在逼问答案。${He} 对你接下来会做什么显得有些不安。你命令 ${him} 不管你是否说别的，都要让 ${himself} 装满四升的 ${slave.inflationType}，然后帮助 ${his} 把大量食物吐到沙发上以恢复体力。休息几分钟后，当你看到 ${his} 的餐食似乎又要吐出来时，朝 ${his} 投去几次严厉的目光，呻吟着的 ${slave.slaveName} 是否已经准备好被移动了。`);
		} else {
			r.push(`你能感觉到${his} ${slave.skin}的肚子随着${slave.inflationType}的注入而膨胀，它顶着你的手往外推。一旦你给${him} ${his}填满后，你给了${his}那鼓胀的肚子一巴掌，让那个臃肿的奴隶颤抖了一下，${his}的肚子也轻轻晃动了一下。${He}`);
			if (canSee(slave)) {
				r.push(`looks in your eyes,`);
			} else {
				r.push(`faces you,`);
			}
			r.push(`仿佛几乎在催促你给出答案。${He}看起来对你接下来的行动感到不安。你命令${him}将${himself}装满两升${slave.inflationType}，直到你另有吩咐，然后帮助${his}将大量液体泼到沙发上以恢复体力。休息几分钟后，当你看到${his}的餐食似乎又要吐出来时，投去几次严厉的目光，打嗝的${slave.slaveName}是否已经准备好被移动了。`);
		}
	} else if (slave.devotion <= 20) {
		if (canMove(slave)) {
			r.push(`你指示${him}坐在你的腿上，张开${his}的嘴接受水管。${He}没有发表任何评论，顺从地坐在你的腿上，当你环抱着${his}时，${himself}微微颤抖了一下。`);
		} else if (hasAnyLimbs(slave)) {
			r.push(`你告诉${him} ${he}将坐在你的腿上，张开${his}的嘴接受水管，直到你告诉${him} ${he}已经喝饱为止。${He}默不作声地服从了。你把${him}抱到腿上，用双臂环住${his}`);
		} else {
			r.push(`${He}对被填满感到犹豫，`);
			if (slave.inflation > 0) {
				r.push(`more`);
			}
			r.push(`${slave.inflationType}，但身为截肢者对此无能为力。你把${him}抱到腿上，双臂环住${his}`);
		}
		if (slave.weight > 190) {
			r.push(`immensely soft`);
		} else if (slave.belly >= 150000) {
			r.push(belly);
		} else if (slave.weight > 160) {
			r.push(`massive soft`);
		} else if (slave.weight > 130) {
			r.push(`giant soft`);
		} else if (slave.inflation === 2) {
			r.push(`晃荡作响，装满了${slave.inflationType}`);
		} else if (slave.belly >= 1500) {
			r.push(belly);
		} else if (slave.weight > 95) {
			r.push(`huge soft`);
		} else if (slave.inflation === 1) {
			r.push(`${slave.inflationType}-bloated`);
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
		r.push(`腹部。你把软管插入${his}的喉咙，选择用手扶住而不是绑在${him}上，然后把流量调到最低。一切就绪后，你把空着的那只手放在${his}咕咕作响的胃上。`);
		if (slave.inflation === 2) {
			r.push(`你能感觉到${his} ${slave.skin}的肚子因${slave.inflationType}而变得紧绷，它顶着你的手往外推。一旦你给${him} ${his}灌满，你便拍打${his}鼓胀的肚子，让被灌得太满的奴隶发出一声克制的干呕，而${his}的肚子却毫无动静。${He}疑惑地抬头看着你，不确定你接下来会做什么。你命令${him}继续往${himself}里灌入两加仑的${slave.inflationType}，直到你另有吩咐，然后帮助${his}一边打嗝一边瘫倒在沙发上恢复。${His}的餐食几次试图从${his}嘴里反上来，但${he}将其压下去，生怕${he}呕吐会招致惩罚。休息几分钟后，呻吟着的${slave.slaveName}才准备好被移动。`);
		} else if (slave.inflation === 1) {
			r.push(`你能感觉到${his} ${slave.skin}的肚子因${slave.inflationType}而变得更大，它顶着你的手往外推。一旦你给${him} ${his}灌满，你便拍打${his}摇晃的肚子，让吃饱的奴隶发出一声吃力的打嗝，而${his}的肚子却剧烈地蠕动。${He}疑惑地抬头看着你，不确定你接下来会做什么。你命令${him}继续往${himself}里灌入四升的${slave.inflationType}，直到你另有吩咐，然后帮助${his}一边打嗝一边瘫倒在沙发上恢复。${His}的餐食几次试图从${his}嘴里反上来，但${he}将其压下去，生怕${he}呕吐会招致惩罚。休息几分钟后，呻吟着的${slave.slaveName}才准备好被移动。`);
		} else {
			r.push(`你可以感受到${his} ${slave.skin}的肚子在${slave.inflationType}的推动下逐渐膨胀，抵在你的手背上。一旦你给${him} ${his}填满后，你便给了${his}那鼓胀的肚子一巴掌，让膨胀的奴隶微微颤抖，${his}的肚子也跟着晃动了一下。${He}抬起头，好奇地望着你，不确定你接下来会做什么。你命令${him}继续将${himself}填满两升的${slave.inflationType}，直到你另有吩咐，然后帮助${his}那臃肿的身体挪到沙发上休息。${His}的餐食几次试图从${his}口中反流出来，但${he}将其压住，生怕${he}呕吐会招致惩罚。休息几分钟后，呻吟着的${slave.slaveName}才准备好被移动。`);
		}
	} else if (slave.devotion <= 50) {
		if (canMove(slave)) {
			r.push(`你命令${him}坐到你的腿上，为软管张大${his}的嘴。${He}犹豫了一下，但最终还是把${himself}安顿到你的腿上，你则用双臂环住${his}`);
		} else if (hasAnyLimbs(slave)) {
			r.push(`你告诉${him} ${he}将坐在你的腿上，张开${his}的嘴，准备接水管，一直喝到你告诉${him} ${he}已经喝得足够为止。${He}犹豫了一下，随后表现出接受的态度。你将${him}抱到腿上，环住${his}`);
		} else {
			r.push(`${He} 对体内灌满……有些犹豫`);
			if (slave.inflation > 0) {
				r.push(`more`);
			}
			r.push(`${slave.inflationType}，但身为截肢者对此无能为力。你把${him}抱到腿上，双臂环住${his}`);
		}
		if (slave.weight > 190) {
			r.push(`immensely soft`);
		} else if (slave.belly >= 150000) {
			r.push(belly);
		} else if (slave.weight > 160) {
			r.push(`massive soft`);
		} else if (slave.weight > 130) {
			r.push(`giant soft`);
		} else if (slave.inflation === 2) {
			r.push(`晃荡作响，装满了${slave.inflationType}`);
		} else if (slave.belly >= 1500) {
			r.push(belly);
		} else if (slave.weight > 95) {
			r.push(`huge soft`);
		} else if (slave.inflation === 1) {
			r.push(`${slave.inflationType}-bloated`);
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
		r.push(`belly. You`);
		if (hasAnyArms(slave)) {
			r.push(`把水管递给${him}，`);
		} else {
			r.push(`把软管放进 ${his} 嘴里，`);
		}
		r.push(`让 ${him} 按 ${his} 自己的节奏从中饮用，同时你把手放在阀门上控制流量。一切就绪后，你把空着的手放在 ${his} 咕咕作响的肚子上。`);
		if (slave.inflation === 2) {
			r.push(`你可以感觉到${his} ${slave.skin}的肚子随着${slave.inflationType}逐渐变紧，它顶着你的手向外推。一旦你给${him} ${his}填满，你就轻轻拍了拍${his}鼓胀的肚子，引发了一阵小小的打嗝，${he}立刻为此道歉，来自那个被灌得太满的奴隶，而${his}的肠道却没有任何动静。${He}满意地叹了口气，希望你会给予${him}更多的关注。你命令${him}继续将${himself}填满两加仑的${slave.inflationType}，直到你另有吩咐，然后帮助${his}沉重的身体躺到沙发上休息。${His}的餐食几次试图从${his}反上来，但${he}忠实地将其压下去。只有在休息几分钟后，呻吟的${slave.slaveName}才准备好被移动。`);
		} else if (slave.inflation === 1) {
			r.push(`你可以感觉到${his} ${slave.skin}的肚子随着${slave.inflationType}逐渐变大，它顶着你的手向外推。一旦你给${him} ${his}填满，你就轻轻拍了拍${his}摇晃的肚子，引发了一阵小小的打嗝，${he}立刻为此道歉，来自那个被灌满的奴隶，而${his}的肠道却有大量动静。${He}满意地叹了口气，希望你会给予${him}更多的关注。你命令${him}继续将${himself}填满四升的${slave.inflationType}，直到你另有吩咐，然后帮助${his}沉重的身体躺到沙发上休息。${His}的餐食几次试图从${him}反上来，但${he}忠实地将其压下去。只有在休息几分钟后，呻吟的${slave.slaveName}才准备好被移动。`);
		} else {
			r.push(`你可以感觉到${his} ${slave.skin}的肚子随着${slave.inflationType}逐渐膨胀，它顶着你的手向外推。一旦你给${him} ${his}填满，你就轻轻拍了拍${his}胀气的肚子，引发了一阵小小的打嗝，${he}立刻为此道歉，来自那个被胀气的奴隶，而${his}的肠道则轻微地晃动了一下。${He}满意地叹了口气，希望你会给予${him}更多的关注。你命令${him}继续将${himself}填满两升的${slave.inflationType}，直到你另有吩咐，然后帮助${his}摇晃的身体躺到沙发上休息。${His}的餐食几次试图从${his}反上来，但${he}忠实地将其压下去。只有在休息几分钟后，呻吟的${slave.slaveName}才准备好被移动。`);
		}
	} else {
		if (canMove(slave)) {
			r.push(`你让${him}坐在你腿上，并张开${his}的嘴接受水管。${He}迫不及待地将${himself}安置在你腿上，而你则环抱着${his}`);
		} else if (hasAnyLimbs(slave)) {
			r.push(`你告诉${him}，${he}将坐在你腿上，张开${his}的嘴接受水管，并一直喝到你告诉${him}${he}已经喝饱为止。当你把${him}抱到你腿上，环抱着${his}时，${He}兴奋地扭动着`);
		} else {
			r.push(`${He}'s devotedly`);
			if (canSee(slave)) {
				r.push(`looks`);
			} else {
				r.push(`smiles`);
			}
			r.push(`看着你，同时你把 ${him} 抱到腿上，双臂环住 ${his}`);
		}
		if (slave.weight > 190) {
			r.push(`immensely soft`);
		} else if (slave.belly >= 150000) {
			r.push(belly);
		} else if (slave.weight > 160) {
			r.push(`massive soft`);
		} else if (slave.weight > 130) {
			r.push(`giant soft`);
		} else if (slave.inflation === 2) {
			r.push(`晃荡作响，装满了${slave.inflationType}`);
		} else if (slave.belly >= 1500) {
			r.push(belly);
		} else if (slave.weight > 95) {
			r.push(`huge soft`);
		} else if (slave.inflation === 1) {
			r.push(`${slave.inflationType}-bloated`);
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
		r.push(`belly. You`);
		if (hasAnyArms(slave)) {
			r.push(`把水管递给${him}，`);
		} else {
			r.push(`把软管放进 ${his} 嘴里，`);
		}
		r.push(`让 ${him} 按 ${his} 自己的节奏从中饮用，同时你把手放在阀门上控制流量。一切就绪后，你把空着的手放在 ${his} 咕咕作响的肚子上。`);
		if (slave.inflation === 2) {
			r.push(`你能感觉到${his}${slave.skin}的肚子因为${slave.inflationType}而变得紧绷，它顶着你的手往外推。一旦你给${him}${his}灌满，你就轻轻拍打${his}肚子上那圆鼓鼓的球体，引出一声可爱的打嗝，接着${his}的舌头便在${his}的嘴唇上滑动，而${his}的胃则没有任何动静。${He}满意地叹了口气，然后迫不及待地恳求再来一次。你告诉${him}要一直喝到${himself}里装满两加仑的${slave.inflationType}，直到你另有指示，然后帮助${his}沉重的身体躺到沙发上休息。除了几声打嗝，${he}花了${his}时间来平复${his}的胃，并逗弄${his}那个几乎要爆开的肚子。休息几分钟后，呻吟着的${slave.slaveName}才准备好被移动`);
		} else if (slave.inflation === 1) {
			r.push(`你可以感觉到${his} ${slave.skin}的肚子随着${slave.inflationType}的填充而逐渐变大，它顶着你的手向外推挤。一旦你给${him} ${his}填满，你便轻轻拍打${his}那鼓胀的肚子，引出一声可爱的打嗝，接着${his}的舌头便在${his}的嘴唇上滑动，来自那个饱腹的奴隶和${his}腹部的剧烈蠕动。${He}满足地叹了口气，然后迫不及待地恳求更多。你告诉${him}要一直保持${himself}被四升${slave.inflationType}填满，直到你另有吩咐，然后帮助${his}那沉重的身体躺到沙发上休息。除了几次打嗝，${he}花了${his}的时间来平复${his}的胃部，并戏弄${his}那被填满的肚子。只有在休息几分钟后，呻吟的${slave.slaveName}才准备好被移动。`);
		} else {
			r.push(`你可以感觉到${his} ${slave.skin}的肚子随着${slave.inflationType}的填充而逐渐鼓胀，它顶着你的手向外推挤。一旦你给${him} ${his}填满，你便轻轻拍打${his}那膨胀的肚子，引出一声可爱的打嗝，接着${his}的舌头便在${his}的嘴唇上滑动，来自那个饱胀的奴隶和${his}腹部的一点轻微颤动。${He}满足地叹了口气，然后迫不及待地恳求更多。你告诉${him}要一直保持${himself}被两升${slave.inflationType}填满，直到你另有吩咐，然后帮助${his}那摇晃的身体躺到沙发上休息。除了几次打嗝，${he}花了${his}的时间来平复${his}的胃部，并戏弄${his}那膨胀的肚子。只有在休息几分钟后，呻吟的${slave.slaveName}才准备好被移动。`);
		}
	}

	if (pregDiscovery === 0) {
		slave.inflation += 1;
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
		SetBellySize(slave);
	}
	App.Events.addParagraph(node, r);
	return node;
};
