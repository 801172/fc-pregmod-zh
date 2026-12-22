
/**
 * @param {FC.Medicine.Surgery.Type} surgeryType the type of surgery to describe
 * @returns {DocumentFragment} a DocumentFragment that shows the result of the player's surgery
 */
App.UI.PCSurgeryDegradation = function(surgeryType) {
	const frag = new DocumentFragment();
	let r = [];

	const {
		HeU, HisU,
		heU, hisU, himU, himselfU
	} = getNonlocalPronouns(V.seeDicks === 100 ? 100 : 0).appendSuffix("U");

	switch (surgeryType) {
		case "skinTone":
			r.push(`几个小时后，你在康复区醒来，发现每一`);
			if (V.showInches === 2) {
				r.push(`inch`);
			} else {
				r.push(`centimeter`);
			}
			r.push(`of your body burning; 不过从你勉强看到的情况来看，你实际上, ${V.PC.skin} 现在。`);
			if (!["纯白色", "ivory", "white", "极其苍白", "非常苍白", "pale", "极其白皙", "非常白皙", "fair", "light", "浅橄榄色", "tan", "olive", "bronze", "深橄榄色", "dark", "浅米色", "beige", "深米色", "浅棕色", "brown", "深棕色", "black", "ebony", "纯黑色"].includes(V.PC.skin)) {
				r.push(`外科医生的助手一看到你，就立刻捂住${hisU}的嘴，掩饰${hisU}的轻笑。`);
			} else {
				r.push(`外科医生的助手小心翼翼地坐在 ${himselfU} 在你身旁有一大桶药膏。`);
			}
			r.push(`"这种药膏是专门配制来缓解这类烧伤的，涂抹几次后你应该会感觉好多了。${(V.PC.dick !== 0) ? ` Now please, try not to get hard while I apply this. It will hurt like hell.` : ``}" ${HeU} 接下来的半小时里，小心翼翼地涂抹药膏，涂遍每一`);
			if (V.showInches === 2) {
				r.push(`inch`);
			} else {
				r.push(`centimeter`);
			}
			r.push(`你的身体上。 ${HisU}触碰如此轻柔，很难不起反应，而随着你身体绷紧，一阵疼痛席卷而来。 "冷静下来，先使用几次药膏。虽然我忘记告诉你了，你的性敏感区域受到了特别影响，需要额外的照顾。" ${HeU}对你眨了眨眼。你怀疑这个说法的真实性，但完全明白 ${heU}的意思。接下来的几天将会非常愉快，但此刻，你选择保持完全不动，希望药膏能更快起效。`);
			break;
		case "restoreFace":
			r.push(`几个小时后，你在康复区醒来，脸又痛又有些麻木。`);
			if (V.PC.belly >= 10000 || V.PC.boobs >= 1400) {
				r.push(`努力坐下`);
			} else {
				r.push(`Sitting`);
			}
			r.push(`up, you catch sight of yourself in the mirror-covered wall across from your bed. Your face is back to the way it was before you had it altered (不算额外增加的年岁) and looking just as good as you remember. You attempt to smile at yourself, only to find your face doesn't want to comply; guess the drugs haven't completely worn off yet. You lie back down to sleep off the rest of the anesthesia before returning to your arcology.`);
			break;
		case "ageDown":
			r.push(`After a few hours, you awaken in the recovery wing with a face both sore and somewhat numb. Sitting up, you catch sight of yourself in the mirror-covered wall across from your bed. An oddly familiar face is staring back at you; it takes you a moment to register in your groggy state that it isn't your past self but rather the result of the age reduction surgery. You attempt to smile at yourself, only to find your face doesn'不想服从；估计那些药物还没't completely worn off yet. You lie back down to sleep off the rest of the anesthesia before returning to your arcology.`);
			V.PC.ageImplant--;
			/* roughly: 25 -> 19, 35 -> 25, 50 -> 32, 80 -> 40, 130 -> 50 */
			V.PC.visualAge = Math.round(18.5 * Math.log(V.PC.visualAge) - 40);
			break;
		case "ageUp":
			r.push(`After a few hours, you awaken in the recovery wing with a face both sore and somewhat numb. Sitting up, you catch sight of yourself in the mirror-covered wall across from your bed. An oddly familiar face is staring back at you; it takes you a moment to register in your groggy state that you are in fact looking at the result of the age increasing surgery. You attempt to smile at yourself, only to find your face doesn'不想服从；估计那些药物还没't completely worn off yet. You lie back down to sleep off the rest of the anesthesia before returning to your arcology.`);
			V.PC.ageImplant++;
			/* roughly: 5 -> 20, 35 -> 45, 50 -> 56, 60 -> 64, 79 -> 80 */
			V.PC.visualAge = Math.round(0.8 * V.PC.visualAge + 16);
			break;
		case "faceUp":
			faceIncreaseAction(V.PC, 20);
			break;
		case "lipEnlargement":
		case "lipEnlargementImplant":
			r.push(`你接受了手术。这是开发中的内容，用于限制数值。`);
			V.PC.lips = Math.min(100, V.PC.lips);
			V.PC.lipsImplant = Math.min(100, V.PC.lipsImplant);
			break;
		case "lipReduction":
			r.push(`你接受了手术。这是开发中的内容，用于限制数值。`);
			V.PC.lips = Math.max(0, V.PC.lips);
			V.PC.lipsImplant = Math.max(0, V.PC.lipsImplant);
			break;
		case "breastReductionImplant":
			r.push(`几个小时后，你在康复区醒来，胸口隐隐作痛。`);
			if (V.PC.belly >= 10000) {
				r.push(`努力坐下`);
			} else {
				r.push(`Sitting`);
			}
			r.push(`起身时，你立刻注意到自己的乳房变得轻了许多。掀开被子，你看着镜面墙上的自己，发现自己的乳房已经不再有植入物。"那么你喜欢它们吗？", 外科医生的助手问道，将${himselfU}安置在你身后，并用${hisU}的手环绕住你的天然乳房。"我们确保稍微收紧了一些，去除了没有硅胶袋时的下垂。" ${HeU}开始抚摸你的乳房，寻找任何异常之处。"我知道你'还有点酸痛，但忍一忍吧。" ${HeU} 接着移到你的乳头，开始挑逗它们。`);
			if (V.PC.lactation > 0) {
				r.push(`${HeU} 当一股乳汁从你的乳房涌出、一声呻吟从你唇间逸出时，她发出一声惊讶的轻叫。`);
				if (V.PC.pregKnown === 1) {
					r.push(`"怀孕了嘛，早该料到会这样的。`);
				} else {
					r.push(`"你最近不是刚生过孩子吗？ 还是说，你只是太享受你的乳头了？`);
				}
				r.push(`不管怎样，这都是好事。你的胸部运作正常。"`);
			}
			r.push(`随着欲火渐起，你不禁呻吟出声， ${heU} 按摩并挑逗着你的乳房。 "Enjoying yourself are we? Let me finish you off." ${HeU} 悄悄地将一只手伸向你的`);
			if (V.PC.dick !== 0) {
				r.push(`硬挺的阴茎，开始上下套弄，很快让你达到高潮，释放了积压已久的紧张。`);
			} else {
				r.push(`硬挺的阴蒂，也开始挑逗它，很快让你达到高潮，释放了积压已久的紧张。`);
			}
			r.push(`${HeU} 正在舔舐，同时 ${hisU} fingers, "I always did enjoy the way you taste. Feel free to rest as long as you need before departing. If you need, or want, me, I'll be around." 心满意足地，你重新躺下，睡到麻醉的余效消退，然后再返回你的生态建筑。`);
			break;
		case "breastShrinkage":
			r.push(`几个小时后，你在康复区醒来，胸口隐隐作痛。`);
			if (V.PC.belly >= 10000) {
				r.push(`努力坐下`);
			} else {
				r.push(`Sitting`);
			}
			r.push(`醒来时，你立刻注意到自己的乳房轻了许多。你掀开被子，看到自己的`);
			if (V.PC.boobs >= 1400) {
				r.push(`变小了，但依然大得离谱，`);
			} else if (V.PC.boobs >= 1200) {
				r.push(`更小的G罩杯`);
			} else if (V.PC.boobs >= 1000) {
				r.push(`更小的F罩杯`);
			} else if (V.PC.boobs >= 800) {
				r.push(`更小的DD罩杯`);
			} else if (V.PC.boobs >= 650) {
				r.push(`更小的D罩杯`);
			} else if (V.PC.boobs >= 500) {
				r.push(`更小的C罩杯`);
			} else if (V.PC.boobs >= 400) {
				r.push(`更小的B罩杯`);
			} else {
				r.push(`非常小`);
			}
			r.push(`床对面覆满镜子的墙上映出的乳房。 "So do you like them?", asks the surgeon's assistant, seating ${himselfU} 在你身后缠绕 ${hisU} 双手环到已缩小的乳房上。 "我们确保把它们稍微收紧了一些，消除了因重量和切除组织导致的下垂。" ${HeU} 开始抚摸你的胸部，寻找任何异常之处。 "我知道你还有点酸痛，但忍一忍。" ${HeU} 接着移到你的乳头，开始挑逗它们。`);
			if (V.PC.lactation > 0) {
				r.push(`${HeU} 当一股乳汁从你的乳房涌出、一声呻吟从你唇间逸出时，她发出一声惊讶的轻叫。 "`);
				if (V.PC.pregKnown === 1) {
					r.push(`怀孕了嘛，早该料到会这样的。`);
				} else {
					r.push(`你最近不是刚生过孩子吗？ 还是说，你只是太享受你的乳头了？`);
				}
				r.push(`不管怎样，这都是好事。你的胸部运作正常。"`);
			}
			r.push(`随着欲火渐起，你不禁呻吟出声， ${heU} 按摩并挑逗着你的乳房。 "Enjoying yourself are we? Let me finish you off." ${HeU} sneaks a hand down to your`);
			if (V.PC.dick !== 0) {
				r.push(`硬挺的阴茎，开始上下套弄，很快让你达到高潮，释放了积压已久的紧张。`);
			} else {
				r.push(`硬挺的阴蒂，也开始挑逗它，很快让你达到高潮，释放了积压已久的紧张。`);
			}
			r.push(`${HeU} states, while licking ${hisU} fingers, "I always did enjoy the way you taste. Feel free to rest as long as you need before departing. If you need, or want, me, I'll be around." 心满意足地，你重新躺下，睡到麻醉的余效消退，然后再返回你的生态建筑。`);
			break;
		case "breastEnlargementImplant":
			r.push(`几个小时后，你在康复区醒来，胸口隐隐作痛。`);
			if (V.PC.belly >= 10000 || V.PC.boobs >= 1400) {
				r.push(`努力坐下`);
			} else {
				r.push(`Sitting`);
			}
			r.push(`醒来时，你立刻注意到自己的乳房重了许多。你掀开被子，看到自己新的一对圆润`);
			if (V.PC.boobs >= 1400) {
				r.push(`H-cup`);
			} else if (V.PC.boobs >= 1200) {
				r.push(`G-cup`);
			} else if (V.PC.boobs >= 1000) {
				r.push(`F-cup`);
			}
			r.push(`床对面覆满镜子的墙上映出的乳房。 "So do you like them?", asks the surgeon's assistant, seating ${himselfU} behind you and wrapping ${hisU} 双手环住你起伏的乳房。 "我们已经想尽办法让它们看起来自然，,`);
			if (V.PC.boobsImplant/V.PC.boobs >= .70) {
				r.push(`但植入物实在太大了，根本做不到。"`);
			} else if (V.PC.boobsImplant/V.PC.boobs >= .50) {
				r.push(`但你绝对看得出来。"`);
			} else {
				r.push(`而我说我们干得相当不错。"`);
			}
			r.push(`${HeU} 开始揉捏你的乳房，感受其中的植入物有无异常。 "我知道你还有点酸痛，但忍一忍吧。" ${HeU} 接着移到你的乳头，开始挑逗它们。`);
			if (V.PC.lactation > 0) {
				r.push(`${HeU} 当一股乳汁从你的乳房涌出、一声呻吟从你唇间逸出时，她发出一声惊讶的轻叫。 "`);
				if (V.PC.pregKnown === 1) {
					r.push(`怀孕了嘛，早该料到会这样的。`);
				} else {
					r.push(`你最近不是刚生过孩子吗？ 还是说，你只是太享受你的乳头了？`);
				}
				r.push(`不管怎样，这都是好事。你的胸部运作正常。"`);
			}
			r.push(`随着欲火渐起，你不禁呻吟出声， ${heU} 揉捏并挑逗你装着植入物的乳房。 "Enjoying yourself are we? Let me finish you off." ${HeU} sneaks a hand down to your`);
			if (V.PC.dick !== 0) {
				r.push(`硬挺的阴茎，开始上下套弄，很快让你达到高潮，释放了积压已久的紧张。`);
			} else {
				r.push(`硬挺的阴蒂，也开始挑逗它，很快让你达到高潮，释放了积压已久的紧张。`);
			}
			r.push(`${HeU} states, while licking ${hisU} fingers, "I always did enjoy the way you taste. Feel free to rest as long as you need before departing. If you need, or want, me, I'll be around." 心满意足地，你重新躺下，睡到麻醉的余效消退，然后再返回你的生态建筑。`);
			break;
		case "breastEnlargement":
			r.push(`几个小时后，你在康复区醒来，胸口隐隐作痛。`);
			if (V.PC.belly >= 10000 || V.PC.boobs >= 1400) {
				r.push(`努力坐下`);
			} else {
				r.push(`Sitting`);
			}
			r.push(`醒来时，你立刻注意到自己的乳房沉重了许多。你掀开被子，观察着自己新生的、柔软的`);
			if (V.PC.boobs >= 1400) {
				r.push(`H-cup`);
			} else if (V.PC.boobs >= 1200) {
				r.push(`G-cup`);
			} else if (V.PC.boobs >= 1000) {
				r.push(`F-cup`);
			} else if (V.PC.boobs >= 800) {
				r.push(`DD-cup`);
			} else if (V.PC.boobs >= 650) {
				r.push(`D-cup`);
			} else if (V.PC.boobs >= 500) {
				r.push(`C-cup`);
			} else if (V.PC.boobs >= 400) {
				r.push(`B-cup`);
			} else {
				r.push(`A-cup`);
			}
			r.push(`床对面覆满镜子的墙上映出的乳房。 "So, do you like them?", asks the surgeon's assistant, seating ${himselfU} behind you and wrapping ${hisU} 双手环住你起伏的乳房。 "我们竭尽全力让它们保持挺拔,`);
			if (V.PC.boobs >= 1400) {
				r.push(`考虑到它们的尺寸，这相当了不起。"`);
			} else {
				r.push(`考虑到你与生俱来的优势，这并不算难。"`);
			}
			r.push(`${HeU} 开始揉摸你的乳房，感受那增加的份量，检查是否有任何异常。 "我知道你还有点酸痛，但忍一忍吧。" ${HeU} 接着移到你的乳头，开始挑逗它们。`);
			if (V.PC.lactation > 0) {
				r.push(`${HeU} 当一股乳汁从你的乳房涌出、一声呻吟从你唇间逸出时，她发出一声惊讶的轻叫。 "`);
				if (V.PC.pregKnown === 1) {
					r.push(`怀孕了嘛，早该料到会这样的。`);
				} else {
					r.push(`你最近不是刚生过孩子吗？ 还是说，你只是太享受你的乳头了？`);
				}
				r.push(`不管怎样，这都是好事。你的胸部运作正常。"`);
			}
			r.push(`随着欲火渐起，你不禁呻吟出声， ${heU} 揉捏并挑逗你丰满的乳房。 "Enjoying yourself are we? Let me finish you off." ${HeU} sneaks a hand down to your`);
			if (V.PC.dick !== 0) {
				r.push(`硬挺的阴茎，开始上下套弄，很快让你达到高潮，释放了积压已久的紧张。`);
			} else {
				r.push(`硬挺的阴蒂，也开始挑逗它，很快让你达到高潮，释放了积压已久的紧张。`);
			}
			r.push(`${HeU} states, while licking ${hisU} fingers, "I always did enjoy the way you taste. Feel free to rest as long as you need before departing. If you need, or want, me, I'll be around." 心满意足地，你重新躺下，睡到麻醉的余效消退，然后再返回你的生态建筑。`);
			break;
		case "flatChest":
			r.push(`几个小时后，你在康复区醒来，胸口隐隐作痛。`);
			if (V.PC.belly >= 10000) {
				r.push(`努力坐下`);
			} else {
				r.push(`Sitting`);
			}
			r.push(`醒来，你立刻注意到胸部通常的重量不见了。掀开被子，你在床对面的镜墙中看到自己平坦的胸部。"你觉得怎么样？"，外科医生的助手问道，坐下来${himselfU} behind you and wrapping ${hisU} hands around to your chest. "我诚实地不能没有我的一对。" ${HeU} 开始摸索你的胸口，寻找任何异常。"我知道你'还有点酸痛，但忍一忍吧。" ${HeU} 接着移到你的乳头，开始挑逗它们。`);
			if (V.PC.lactation > 0) {
				r.push(`${HeU} 当一股乳汁从你的乳房溢出、一声呻吟从你唇间逸出时，她惊讶地轻叫了一声。 "`);
				if (V.PC.pregKnown === 1) {
					r.push(`怀孕了嘛，早该料到会这样的。`);
				} else {
					r.push(`你最近不是刚生过孩子吗？ 还是说，你只是太享受你的乳头了？`);
				}
				r.push(`无论如何，这都是好事。你的胸部仍然正常运作，但来自如此平坦的胸部却显得有些奇怪。"`);
			}
			r.push(`随着欲火渐起，你不禁呻吟出声， ${heU} 按摩并挑逗你的乳头。 "Enjoying yourself are we? Let me finish you off." ${HeU} sneaks a hand down to your`);
			if (V.PC.dick !== 0) {
				r.push(`硬挺的阴茎，开始上下套弄，很快让你达到高潮，释放了积压已久的紧张。`);
			} else {
				r.push(`硬挺的阴蒂，也开始挑逗它，很快让你达到高潮，释放了积压已久的紧张。`);
			}
			r.push(`${HeU} states, while licking ${hisU} fingers, "I always did enjoy the way you taste. Feel free to rest as long as you need before departing. If you need, or want, me, I'll be around." 心满意足地，你重新躺下，睡到麻醉的余效消退，然后再返回你的生态建筑。`);
			break;
		case "breasts":
			r.push(`几个小时后，你在康复区醒来，胸口隐隐作痛。`);
			if (V.PC.belly >= 10000 || V.PC.boobs >= 1400) {
				r.push(`努力坐下`);
			} else {
				r.push(`Sitting`);
			}
			r.push(`up, you immediately notice a new weight on your chest. Pulling the covers off yourself, you observe your new, soft C-cup boobs in the mirror-covered wall across from your bed. "So do you like them?", asks the surgeon's assistant, seating ${himselfU} behind you and wrapping ${hisU} 双手环住你起伏的乳房。 "有了这些，你应该能与身边的任何女孩一争高下。" ${HeU} 开始揉摸你的乳房，感受那增加的份量，检查是否有任何异常。 "我知道你还有点酸痛，但忍一忍吧。" ${HeU} 接着移到你的乳头，开始挑逗它们。`);
			if (V.PC.lactation > 0) {
				r.push(`${HeU} 当一股乳汁从你的乳房涌出、一声呻吟从你唇间逸出时，她发出一声惊讶的轻叫。 "`);
				if (V.PC.pregKnown === 1) {
					r.push(`怀孕了嘛，早该料到会这样的。`);
				} else {
					r.push(`你最近不是刚生过孩子吗？ 还是说，你只是太享受你的乳头了？`);
				}
				r.push(`不管怎样，这都是好事。你的胸部运作正常。"`);
			}
			r.push(`随着欲火渐起，你不禁呻吟出声， ${heU} 按摩并挑逗你的新乳房。 "Enjoying yourself are we? Let me finish you off." ${HeU} sneaks a hand down to your`);
			if (V.PC.dick !== 0) {
				r.push(`硬挺的阴茎，开始上下套弄，很快让你达到高潮，释放了积压已久的紧张。`);
			} else {
				r.push(`硬挺的阴蒂，也开始挑逗它，很快让你达到高潮，释放了积压已久的紧张。`);
			}
			r.push(`${HeU} states, while licking ${hisU} fingers, "I always did enjoy the way you taste. Feel free to rest as long as you need before departing. If you need, or want, me, I'll be around." 心满意足地，你重新躺下，睡到麻醉的余效消退，然后再返回你的生态建筑。`);
			break;
		case "tummyTuck":
			r.push(`几小时后，你在康复病房醒来，腹部残留着酸痛感。你掀开被子，想看看手术的结果，却`);
			if (V.PC.boobs >= 1400) {
				r.push(`发现巨大的乳房让你很难看清。将它们分开，你发现自己的小腹几乎完美地恢复到了怀孕前的样子。`);
			} else {
				r.push(`发现自己的腹部几乎完美地恢复到了怀孕前的样子。`);
			}
			r.push(`"那么，够格炫耀一下了吗？", asks the surgeon's assistant, seating ${himselfU} 在你身旁，用手指描画着你的肚脐。 "这是个非常简单的手术，所以你随时都可以走," ${heU}说道，语气低落${hisU} 语音。`);
			break;
		case "waistUp":
			r.push(`你接受了手术。这是开发中的内容，用于限制数值。`);
			if (V.PC.waist > 95) {
				V.PC.waist = 100;
			}
			break;
		case "waistDown":
			r.push(`你接受了手术。这是开发中的内容，用于限制数值。`);
			if (V.PC.waist < -75) {
				V.PC.waist = -75;
			}
			break;
		case "buttReductionImplant":
			r.push(`几个小时后，你在一个康复病房中醒来，脸朝下躺在一张专为你体型设计的床上，屁股疼得厉害。你撑起身子，看着身后的被子下那团属于你的屁股，注意到它现在比你刚来时小了许多。"你觉得怎么样？"外科医生的助手问道，坐了下来${himselfU} 在你身边并带来 ${hisU} 把手放在屁股上。"屁股不是越大越好，形状也很重要。" ${HeU} 开始摸索你的臀部，四处查探有无异常。 "我知道你体内还残留着疼痛，但忍耐一下吧。啊，现在一切都感觉那么美妙，放松下来，你很快就会恢复如初！在离开之前，你可以休息多久都行，直到你觉得自己已经彻底恢复。如果你需要我，或者渴望我，我会一直在这里，随时等待着你。" 你昏昏沉沉的，重新躺下睡去，让剩余的麻醉药效消退，之后再返回你的生态建筑。`);
			break;
		case "buttShrinkage":
			r.push(`几个小时后，你在一个恢复病房中醒来，脸朝下躺在一张专为你体型设计的床上，屁股疼得厉害。你撑起身子，看着身后的被子下那团属于你的屁股，注意到它现在比你刚来时小了许多。"你觉得怎么样？"，外科医生的助手问道，让${himselfU} 坐在你身旁，并把 ${hisU} 的手放到你的屁股上。"尺寸并不'……屁股里的一切，形状也很重要，不过我觉得你'平衡感很好。我们没'不需要做太多重塑。" ${HeU} 开始抚摸你的臀部，摸索着寻找任何异常。 "I know you'还有点酸痛，但忍耐一下。好了，一切感觉都很好，现在休息吧，你'll be set! Feel free to rest as long as you need before departing. If you need, or want, me, I'll be around." 你昏昏沉沉的，重新躺下睡去，让剩余的麻醉药效消退，之后再返回你的生态建筑。`);
			break;
		case "buttEnlargementImplant":
			r.push(`几个小时后，你苏醒在康复区，脸朝下躺在一张专为你这种体型设计的床上，臀部感到隐隐作痛。你撑起身子，看着身后的被子下那团属于你的臀部，注意到它现在比你刚来时大了许多。"你喜欢吗？"，外科医生的助手问着，坐在${himselfU}你旁边，将${hisU}双手伸向你`);
			if (V.PC.butt >= 5) {
				r.push(`enormous`);
			} else if (V.PC.butt >= 4) {
				r.push(`huge`);
			} else {
				r.push(`big`);
			}
			r.push(`圆润的臀部。"屁股不是越大越好，形状也很重要，不过我觉得你的比例很均衡。我们植入假体时不需要做太多重塑。"${HeU} 开始摸索你的臀部，检查硅胶填充植入物有无异常。 "我知道你那具身体还在隐隐作痛，但忍耐一下吧。啊，现在感觉怎么样？是不是已经舒服多了？好好躺着，放松一下，很快你就会完全恢复。不过在你适应它那额外的重量之前，恐怕得有人扶着你，才能站得稳。你可以在出发前休息多久都行，想躺多久就躺多久。如果你需要我，或者渴望我的陪伴，我会一直在这里，随时准备伺候你。" 你昏昏沉沉的，重新躺下睡去，让剩余的麻醉药效消退，之后再返回你的生态建筑。`);
			break;
		case "buttEnlargement":
			r.push(`几个小时后，你苏醒在康复区，脸朝下躺在一张专为你这种体型设计的床上，臀部感到隐隐作痛。你撑起身子，看着身后的被子下那团属于你的臀部，注意到它现在比你刚来时大了许多。"你喜欢吗？"，外科医生的助手问着，坐在${himselfU}你旁边，将${hisU}双手伸向你`);
			if (V.PC.butt >= 5) {
				r.push(`enormous`);
			} else if (V.PC.butt >= 4) {
				r.push(`huge`);
			} else {
				r.push(`big`);
			}
			r.push(`soft butt. "屁股大小不是一切，形状也很重要，不过我觉得你'平衡感很好。我们没'不需要做太多重塑，在我们添加脂肪之后。" ${HeU} 开始抚摸你的臀部，摸索着寻找任何异常。 "So soft... I know you'还有点酸痛，但忍耐一下。好了，一切感觉都很好，现在休息吧，你'll be set! Though you may need some help righting yourself until you get used to its added weight. Feel free to rest as long as you need before departing. If you need, or want, me, I'll be around." 你昏昏沉沉的，重新躺下睡去，让剩余的麻醉药效消退，之后再返回你的生态建筑。`);
			break;
		case "ballEnlargement":
			r.push(`几个小时后，你在康复区醒来，感到明显的酸痛`);
			if (V.PC.balls >= 14) {
				r.push(`还有一种有什么庞大的东西正把双腿撑开的感觉。`);
			} else if (V.PC.balls >= 9) {
				r.push(`以及两腿之间紧绷的感觉。`);
			} else {
				r.push(`双腿之间。`);
			}
			r.push(`你掀开身上的被子，想看看手术的结果，然后`);
			if (V.PC.boobs >= 1400 && V.PC.belly >= 10000) {
				r.push(`发现你不仅几乎无法绕过乳房看清下方，任何尝试也立刻被自己又大又孕的肚子挡住。你只好采取一种姿势，从胸部上方、绕过腰部中间，去看床对面那面覆盖着镜子的墙。你的睾丸比手术后你预想的要大得多。`);
			} else if (V.PC.boobs >= 1400) {
				r.push(`发现巨大的乳房让你难以看清，于是你只好看向床对面那面覆盖镜子的墙。你的睾丸比手术后你预想的要大得多。`);
			} else if (V.PC.belly >= 10000) {
				r.push(`发现又大又孕的肚子让你根本无法看清胯部，于是你只好绕过它，去看床对面那面覆盖镜子的墙。你的睾丸比手术后你预想的要大得多。`);
			} else {
				r.push(`发现你的睾丸比预想的大得多。`);
			}
			r.push(`“那么，你觉得他们怎么样？”，外科医生的助手一边问，一边就座${himselfU} 来到你身旁，将一只手放在你的`);
			if (V.PC.balls >= 30) {
				r.push(`watermelon-sized`);
			} else if (V.PC.balls >= 14) {
				r.push(`cantaloupe-sized`);
			} else if (V.PC.balls >= 9) {
				r.push(`softball-like`);
			} else {
				r.push(`large`);
			}
			r.push(`testicles. "又大又沉，你每动一下都应该能感觉到它们。" ${HeU} 开始摸索你的阴囊，探查凝胶中是否有任何异常。 "我知道你还有点酸痛，但忍一忍吧。按摩还享受吗？" ${heU} 问道，用……戳着你勃起的顶端 ${hisU} free hand. "我们何不检验一下它们是否正常运作？" ${HeU} 趴在你的 dick 上${(V.PC.belly >= 5000) ? `, ${hisU} 脸蹭着你怀孕的下腹部，` : ``}`);
			if (V.PC.balls >= 10) {
				r.push(`然后舔去顺着它柱身流下的前液细流。 "As good as always." Taking your dick to the hilt, ${heU} begins earnestly sucking you off while fondling your overfilled balls. The new sensation quickly overwhelms your control and you release your massive load deep in ${hisU}喉咙。像一个好助手，${heU} 吞下涌出的液体直到 ${heU} 将你深深含入，足以让精液顺流而下 ${hisU} 喉咙直接。"羞耻的是，仅仅添加凝胶并不意味着更多的精液。" 心满意足地，你重新躺下，睡到麻醉的余效消退，然后再返回你的生态建筑。`);
			} else {
				r.push(` 并舔去顶端渗出的那滴前列腺液。 "和往常一样好。" 把你的 dick 握得牢牢的， ${heU} 开始认真地吸吮你，同时抚摸你满溢的睾丸。这种新的感觉很快压倒了你的控制，你将精液深深射入 ${hisU} ${canPenetrateThroat(V.PC) ? `throat` : `mouth`}. 像个好助手一样, ${heU} 起劲地咽了下去，确保一滴都不漏。 "羞耻的是，仅仅添加凝胶并不意味着更多的精液。" 心满意足地，你重新躺下，睡到麻醉的余效消退，然后再返回你的生态建筑。`);
			}
			V.PC.scrotum = V.PC.balls-2;
			break;
		case "ballShrinkage":
			r.push(`几个小时后，你在康复区醒来，感到明显的酸痛`);
			if (V.PC.ballsImplant >= 9) {
				r.push(`以及两腿之间紧绷的感觉。`);
			} else {
				r.push(`双腿之间。`);
			}
			r.push(`你掀开身上的被子，想看看手术的结果，然后`);
			if (V.PC.boobs >= 1400 && V.PC.belly >= 10000) {
				r.push(`发现你不仅几乎无法绕过乳房看清下方，任何尝试也立刻被自己又大又孕的肚子挡住。你只好采取一种姿势，从胸部上方、绕过腰部中间，去看床对面那面覆盖着镜子的墙。你的睾丸现在更接近人们通常预期的大小。`);
			} else if (V.PC.boobs >= 1400) {
				r.push(`发现巨大的乳房让你难以看清，于是你只好看向床对面那面覆盖镜子的墙。你的睾丸现在更接近人们通常预期的大小。`);
			} else if (V.PC.belly >= 10000) {
				r.push(`发现又大又孕的肚子让你根本无法看清胯部，于是你只好绕过它，去看床对面那面覆盖镜子的墙。你的睾丸现在更接近人们通常预期的大小。`);
			} else {
				r.push(`发现你的睾丸现在更接近人们所预期的正常大小了。`);
			}
			r.push(`"那么，你觉得他们怎么样？", asks the surgeon's assistant, seating ${himselfU} 来到你身旁，将一只手放在你的`);
			if (V.PC.balls >= 9) {
				r.push(`softball-like`);
			} else if (V.PC.balls >= 5) {
				r.push(`large`);
			} else {
				r.push(`normal`);
			}
			r.push(`睾丸。"开始感觉轻一些了吗？" ${HeU} 开始摸索你的阴囊，四处探寻有没有什么异常。 "我知道你仍然有点疼痛，但忍一忍。享受按摩的感觉吗？"${heU} 问，用 ${hisU} 的空闲手戳着你勃起的尖端。"不如我们来验证一下它们是否还能正常运作？" ${HeU} leans over your dick${(V.PC.belly >= 5000) ? `, ${hisU} 脸蹭着你孕肚的下侧,` : ``} 并舔去顶端渗出的那滴前列腺液。 "As good as always." Taking your dick to the hilt, ${heU}开始认真地吸吮你，同时抚摸你松弛的睾丸。这种全新的感觉很快压倒了你的控制，你将精液深深射入@${hisU} ${canPenetrateThroat(V.PC) ? `throat` : `mouth`}. 像个好助手一样, ${heU}吞咽下去，确保一滴都不漏。"羞耻只是不能把凝胶吸出来。那会太有趣了！"心满意足地，你重新躺下，睡到麻醉的余效消退，然后再返回你的生态建筑。`);
			V.PC.scrotum = V.PC.balls+3;
			break;
		case "ballEnlargementHorm":
			r.push(`几个小时后，你在康复区醒来，感到明显的酸痛`);
			if (V.PC.balls >= 14) {
				r.push(`还有一种有什么庞大的东西正把双腿撑开的感觉。`);
			} else if (V.PC.balls >= 9) {
				r.push(`以及两腿之间紧绷的感觉。`);
			} else {
				r.push(`双腿之间。`);
			}
			r.push(`你掀开身上的被子，想看看手术的结果，然后`);
			if (V.PC.boobs >= 1400 && V.PC.belly >= 10000) {
				r.push(`发现你不仅几乎无法绕过乳房看清下方，任何尝试也立刻被自己又大又孕的肚子挡住。你只好采取一种姿势，从胸部上方、绕过腰部中间，去看床对面那面覆盖着镜子的墙。你的睾丸比手术后你预想的要大得多。`);
			} else if (V.PC.boobs >= 1400) {
				r.push(`发现巨大的乳房让你难以看清，于是你只好看向床对面那面覆盖镜子的墙。你的睾丸比手术后你预想的要大得多。`);
			} else if (V.PC.belly >= 10000) {
				r.push(`发现又大又孕的肚子让你根本无法看清胯部，于是你只好绕过它，去看床对面那面覆盖镜子的墙。你的睾丸比手术后你预想的要大得多。`);
			} else {
				r.push(`发现你的睾丸比预想的大得多。`);
			}
			r.push(`"So, what do you think of them?", asks the surgeon's assistant, seating ${himselfU} 来到你身旁，将一只手放在你的`);
			if (V.PC.balls >= 30) {
				r.push(`watermelon-sized`);
			} else if (V.PC.balls >= 14) {
				r.push(`cantaloupe-sized`);
			} else if (V.PC.balls >= 9) {
				r.push(`softball-like`);
			} else {
				r.push(`large`);
			}
			r.push(`睾丸。"很沉，它们将会产出比以往更多的精液。"${HeU} 开始摸索你的睾丸，感觉着是否有任何异常之处。"我知道你'……因为那些生长还有点酸痛，但请忍耐一下。" 经过几分钟的轻柔按摩，${heU}抬头看着你。"很享受按摩，是吧？"${heU} 问，用 ${hisU} 的空闲手戳着你勃起的尖端。"Why don't we find out if they are working properly?" ${HeU} leans over your dick${(V.PC.belly >= 5000) ? `, ${hisU} 脸蹭着你孕肚的下侧,` : ``}`);
			if (V.PC.balls >= 10) {
				r.push(`然后舔去顺着它柱身流下的前液细流。 "As good as always." Taking your dick to the hilt, ${heU} begins earnestly sucking you off while fondling your overfilled balls. The new sensation quickly overwhelms your control and you release your massive load deep in ${hisU} throat. Like a good assistant, ${heU} 艰难地咽下如洪流般的液体，直到 ${heU} 将你深深含入，足以让精液顺流而下 ${hisU}喉咙直接。"现在这种尺寸增强是我可以支持的，而不是那种对制造多汁的 cum 毫无作用的凝胶。"心满意足地，你重新躺下，睡到麻醉的余效消退，然后再返回你的生态建筑。`);
			} else {
				r.push(`舔去顺着柱身流下的前列腺液滴。"和往常一样好。"将你的阴茎完全含入口中，${heU}开始认真地吸吮你，同时抚摸你充满的睾丸。这种全新的感觉很快压倒了你的控制，你释放出一个出人意料的大量精液，深深射入@${hisU} ${canPenetrateThroat(V.PC) ? `throat` : `mouth`}. 像个好助手一样, ${heU} 大口咽下喷涌而出的液体，确保 ${heU}没有一滴溢出。"现在这种尺寸增强是我可以支持的，而不是那种对制造多汁的 cum 毫无作用的凝胶。"心满意足地，你重新躺下，睡到麻醉的余效消退，然后再返回你的生态建筑。`);
			}
			V.PC.scrotum = V.PC.balls-2;
			break;
		case "ballShrinkageHorm":
			r.push(`几个小时后，你在康复区醒来，感到明显的酸痛`);
			if (V.PC.balls >= 14) {
				r.push(`还有一种有什么庞大的东西正把双腿撑开的感觉。`);
			} else if (V.PC.balls >= 9) {
				r.push(`以及两腿之间紧绷的感觉。`);
			} else {
				r.push(`双腿之间。`);
			}
			r.push(`你掀开身上的被子，想看看手术的结果，然后`);
			if (V.PC.boobs >= 1400 && V.PC.belly >= 10000) {
				r.push(`发现你不仅几乎无法绕过乳房看清下方，任何尝试也立刻被自己又大又孕的肚子挡住。你只好采取一种姿势，从胸部上方、绕过腰部中间，去看床对面那面覆盖着镜子的墙。你的睾丸现在更接近人们通常预期的大小。`);
			} else if (V.PC.boobs >= 1400) {
				r.push(`发现巨大的乳房让你难以看清，于是你只好看向床对面那面覆盖镜子的墙。你的睾丸现在更接近人们通常预期的大小。`);
			} else if (V.PC.belly >= 10000) {
				r.push(`发现又大又孕的肚子让你根本无法看清胯部，于是你只好绕过它，去看床对面那面覆盖镜子的墙。你的睾丸现在更接近人们通常预期的大小。`);
			} else {
				r.push(`发现你的睾丸现在更接近人们所预期的正常大小了。`);
			}
			r.push(`"那么，你觉得他们怎么样？", asks the surgeon's assistant, seating ${himselfU} 来到你身旁，将一只手放在你的`);
			if (V.PC.balls >= 14) {
				r.push(`cantaloupe-sized`);
			} else if (V.PC.balls >= 9) {
				r.push(`softball-like`);
			} else {
				r.push(`large`);
			}
			r.push(`睾丸。"依然沉甸甸的，我在想，如果没有那些凝胶挡着，它们会不会开始产生更多精液？"${HeU} 开始摸索你的阴囊，四处探寻睾丸是否有任何异常。 "I know you'你仍然因为移除那凝胶而感到一些疼痛，但请忍受一下。"几分钟的轻柔按摩后，${heU}抬头看着你。"享受按摩吗？" ${heU}问着，用${hisU}只空闲的手戳着你阴茎的尖端。"为什么'我们怎样才能知道它们是否正常运作？" ${HeU} leans over your dick${(V.PC.belly >= 5000) ? `, ${hisU} 脸蹭着你孕肚的下侧,` : ``}`);
			if (V.PC.balls >= 10) {
				r.push(`然后舔去顺着它柱身流下的前液细流。 "As good as always." Taking your dick to the hilt, ${heU} begins earnestly sucking you off while fondling your slightly emptier sack. The new sensation quickly overwhelms your control and you release your massive load deep in ${hisU} throat. Like a good assistant, ${heU} 艰难地咽下如洪流般的液体，直到 ${heU} 将你深深含入，足以让精液顺流而下 ${hisU} throat directly. "你知道，我觉得弄掉那管凝胶确实让你的产量提高了一点。" 心满意足地，你重新躺下，睡到麻醉的余效消退，然后再返回你的生态建筑。`);
			} else {
				r.push(`舔去顺着柱身流下的前列腺液滴。 "As good as always." Taking your dick to the hilt, ${heU} begins earnestly sucking you off while fondling your slightly emptier sack. The new sensation quickly overwhelms your control and you release a large load deep in ${hisU} ${canPenetrateThroat(V.PC) ? `throat` : `mouth`}. 像个好助手一样, ${heU} 大口咽下喷涌而出的液体，确保 ${heU} doesn't spill a drop. "你知道，我觉得弄掉那管凝胶确实让你的产量提高了一点。" 心满意足地，你重新躺下，睡到麻醉的余效消退，然后再返回你的生态建筑。`);
			}
			V.PC.scrotum = V.PC.balls+3;
			break;
		case "ballBigShrinkage":
			r.push(`几小时后，你在康复病房醒来，两腿之间有着明显的酸痛和紧绷感。你掀开被子，想看看手术的结果，却`);
			if (V.PC.boobs >= 1400 && V.PC.belly >= 10000) {
				r.push(`发现你不仅几乎无法绕过乳房看清下方，任何尝试也立刻被自己又大又孕的肚子挡住。你只好采取一种姿势，从胸部上方、绕过腰部中间，去看床对面那面覆盖着镜子的墙。你的睾丸现在更接近人们通常预期的大小。`);
			} else if (V.PC.boobs >= 1400) {
				r.push(`发现巨大的乳房让你难以看清，于是你只好看向床对面那面覆盖镜子的墙。你的睾丸现在更接近人们通常预期的大小。`);
			} else if (V.PC.belly >= 10000) {
				r.push(`发现又大又孕的肚子让你根本无法看清胯部，于是你只好绕过它，去看床对面那面覆盖镜子的墙。你的睾丸现在更接近人们通常预期的大小。`);
			} else {
				r.push(`发现你的睾丸尺寸发生了剧烈的变化。`);
			}
			r.push(`"So, what do you think of them?", asks the surgeon's assistant, seating ${himselfU} 来到你身旁，将一只手放在你的`);
			if (V.PC.balls >= 9) {
				r.push(`softball-like`);
			} else {
				r.push(`large`);
			}
			r.push(`testicles. "Starting to feel lighter?" ${HeU} 开始摸索你的阴囊，寻找任何异常。 "I know you'仍然因为移除了这么多凝胶加上睾丸生长而感到有些疼痛。"几分钟的轻柔按摩后，${heU}抬头看着你。"享受按摩吗？" ${heU}问，用${hisU}空闲的手戳了戳你勃起的顶端。"为什么不'我们查查那些激素是否在正常发挥作用？" ${HeU} leans over your dick${(V.PC.belly >= 5000) ? `, ${hisU} 脸蹭着你孕肚的下侧,` : ``} 并舔去顺着它柱身流下的前液滴。 "As good as always." Taking your dick to the hilt, ${heU} begins earnestly sucking you off while fondling your loosened balls. The new sensation quickly overwhelms your control and you release a surprisingly large load deep in ${hisU} ${canPenetrateThroat(V.PC) ? `throat` : `mouth`}. 像个好助手一样, ${heU} 大口咽下喷涌而出的液体，确保 ${heU} doesn't spill a drop. "它们的新尺寸或许不是你期望的那样，但它们现在确实能产出大量美味的精液！" 心满意足地，你重新躺下，睡到麻醉的余效消退，然后再返回你的生态建筑。`);
			V.PC.scrotum = V.PC.balls+10;
			break;
		case "tightPussy":
			r.push(`几小时后，你在康复病房醒来，两腿之间有着明显的酸痛感。你掀开被子，想看看手术的结果，却`);
			if (V.PC.boobs >= 1400 && V.PC.belly >= 10000) {
				r.push(`发现不仅你的乳房周围几乎什么都看不到，任何试图看清的举动都会立刻被你那大而怀孕的肚子所阻止。你只能选择一个位置，从胸部上方窥视，但又绕过了你的……our middle to view the mirror-covered wall across from your bed. Your pussy isn't gaping, so that'是个好迹象。你可以'无法进一步判断，直到你好好摸一摸它。`);
			} else if (V.PC.boobs >= 1400) {
				r.push(`发现巨大的乳房让你难以看清，于是你只好看向床对面那面覆盖镜子的墙。你的阴道没有松弛张开，这是个好迹象。在你好好感受一下之前，你也说不出更多。`);
			} else if (V.PC.belly >= 10000) {
				r.push(`发现自己的大肚子让你无法好好查看自己的大腿根，于是你只能绕着它去窥视床对面那面满是镜子的墙。你的阴道并没有张开，o that'是个好迹象。你可以'无法进一步判断，直到你好好摸一摸它。`);
			} else {
				r.push(`发现你的小穴比以前紧致了许多。${V.PC.vagina > 0 ? " No hymen though, so you can't pass as a virgin." : ""}`);
			}
			if (V.PC.vagina === 0) {
				r.push(`你小心地把一根手指伸进阴道，在能插入第二个指节之前就感觉到了一道阻隔。你试着再往里推一点，感觉到体内有股压力。确实，你又变回了处女，拥有一个紧致的阴道，宛如新生。`);
			}
			r.push(`"那么，你喜欢吗？感觉更紧了吗？", asks the surgeon'的助手，将${himselfU}安排在你身边，并用手指轻抚你的阴唇。"感觉到了吗？还是我们需要更进一步？" ${HeU}开始${V.PC.vagina > 0 ?"fingering your new pussy" : "用手指尖拨弄着外阴前庭"}，一边摸索着寻找任何异常，一边同时逗弄你。"我知道你're still a little sore, but bear with it. Plus, I know it must feel good.`);
			if (V.PC.dick !== 0) {
				r.push(`看？他同意我，"${heU} 说，用 ${hisU} 的空闲手戳着你勃起的尖端。"Shall we see if it's working right?" ${HeU} circles around till ${heU}在你的腿之间并`);
				if (V.PC.belly >= 10000) {
					r.push(`消失在你孕肚的弧度后面。`);
				} else {
					r.push(`消失在你的大腿之间。`);
				}
				r.push(`你感到`);
				if (V.PC.balls >= 9) {
					r.push(`${himU} 抬起你胀满的囊袋，让它搁在上面 ${hisU} head`);
				} else {
					r.push(`${hisU} 头蹭着你的阴囊`);
				}
				r.push(`as ${heU} brings ${hisU} 把嘴贴上你的阴部，开始热情地舔弄你。`);
				if (V.PC.vagina === 0) {
					r.push(`${HisU} 长舌探入你的阴道，你感到 ${heU} 有节奏地顶压你新生的处女膜，力度刚好让你能感觉到。`);
				}
				r.push(`${HeU} is quite good at ${hisU} 口交，并迅速让你达到高潮; 你被冷落已久的阴茎将精液喷洒在你的腹部。 ${HeU} 从你的胯间起身，舔舐你乱喷的精液。 "I always did like the taste of you. Feel free to rest as long as you need before departing.`);
				if (V.PC.badRumors.penetrative > 0) {
					r.push(`啊，我忘了，在你被麻醉期间 ${V.doctor.state > 0 ? "your" : "a renowned "} 医生来过，做了一次检查，开具了处女证明，并公开宣布你是处女。`);
					V.PC.badRumors.penetrative = Math.max(V.PC.badRumors.penetrative, 0);
					if (V.PC.badRumors.penetrative > 0) {
						V.PC.badRumors.penetrative = Math.floor(V.PC.badRumors.penetrative / 2);
						if (V.PC.badRumors.penetrative >= 100) {
							V.PC.badRumors.penetrative = Math.min(50 + Math.floor(V.PC.badRumors.penetrative / 3), 99);
						}
					}
				}
				r.push(`如果你需要我，或者想要我，我就在附近。" 心满意足之下，你重新躺下，借着麻醉的余效睡去，然后再返回你的生态建筑。`);
			} else {
				r.push(`See? 你那可爱的小阴蒂也同意我的看法," ${heU} 说着，用……戳了戳你那探出头来的阴蒂尖端 ${hisU} free hand. "我们看看它是否正常工作？" ${HeU} circles around till ${heU} is between your legs and`);
				if (V.PC.belly >= 10000) {
					r.push(`消失在你孕肚的弧度后面。`);
				} else {
					r.push(`消失在你的大腿之间。`);
				}
				r.push(`你感到 ${hisU} 用刷子刷你的内腿 ${heU} brings ${hisU} 把嘴贴上你的阴部，开始热情地舔弄你。`);
				if (V.PC.vagina === 0) {
					r.push(`${HisU} 长舌探入你的阴道，你感到 ${heU} 有节奏地顶压你新生的处女膜，力度刚好让你能感觉到。`);
				}
				r.push(`${HeU} is quite good at ${hisU} 口交，并迅速让你达到高潮; your new${V.PC.vagina === 0 ? " virgin" : ""} 淫荡的 squirting 女孩 cum 跨越 ${hisU} 脸上。 ${HeU} 从你的裆部升起并舔舐 ${hisU} 嘴唇上。 "I always did like the taste of you. Feel free to rest as long as you need before departing.`);
				if (V.PC.badRumors.penetrative > 0 && V.PC.vagina === 0) {
					r.push(`啊，我忘了， ${V.doctor.state > 0 ? "your" : "a renowned "} 医生在你被麻醉期间来过，做了检查，签发了一份处女证明，并 <span class="reputation inc">公开声明你是处女。</span>`);
					V.PC.badRumors.penetrative = Math.max(V.PC.badRumors.penetrative - 10, 0); /** -10 points */
					if (V.PC.badRumors.penetrative > 0) {
						V.PC.badRumors.penetrative = V.PC.badRumors.penetrative - Math.max(Math.floor(V.PC.badRumors.penetrative / 2), 50); /** reduces half of the points from 11 to 60 */
						if (V.PC.badRumors.penetrative > 50) {
							V.PC.badRumors.penetrative = Math.min(50 + Math.floor((V.PC.badRumors.penetrative - 50) / 3), 99); /** reduces 2/3 of the points from 61 to 99, caps at 99 */
						}
					}
				}
				r.push(`如果你需要我，或者想要我，我就在附近。" 心满意足之下，你重新躺下，借着麻醉的余效睡去，然后再返回你的生态建筑。`);
			}
			break;
		case "reVirgin":
			r.push(`几小时后，你在康复病房醒来，两腿之间有着明显的酸痛感。你掀开被子，想看看手术的结果。你张开双腿，把阴唇分开，想从天花板上的镜子里看清自己的内部，但你的阴道口现在太小了，镜子又太远。你小心地把一根手指伸进阴道，在能插入第二个指节之前就感觉到了一道阻隔。你试着再往里推一点，感觉到体内有股压力。确实，你又变回了处女，拥有一个紧致的阴道，宛如新生。`);
			r.push(`"那么，你感觉到了吗？感觉很紧吗？", asks the surgeon'的助手， ${himselfU} 席地而坐，并用手指轻抚你的阴唇。"可以吗？" ${HeU} 问你，挑逗着你的阴道入口。${HeU} 不'不等你回答，就把 ${hisU} 手指的指尖插了进去，四处摸索着寻找任何异样，同时挑逗着你。 "I know you're still a little sore, but bear with it. Plus, I know it must feel good.`);
			if (V.PC.dick !== 0) {
				r.push(`See? He agrees with me," ${heU} 说着，用……戳了戳你勃起的顶端 ${hisU} free hand. "我们看看它是否正常工作？" ${HeU} circles around till ${heU} is between your legs and`);
				if (V.PC.belly >= 10000) {
					r.push(`消失在你孕肚的弧度后面。`);
				} else {
					r.push(`消失在你的大腿之间。`);
				}
				r.push(`你感到`);
				if (V.PC.balls >= 9) {
					r.push(`${himU} 抬起你胀满的囊袋，让它搁在上面 ${hisU} head`);
				} else {
					r.push(`${hisU} 头蹭着你的阴囊`);
				}
				r.push(`as ${heU} brings ${hisU} 把嘴贴上你的阴部，开始热情地舔弄你。 ${HisU} 长舌探入你的阴道，你感到 ${heU} 有节奏地顶压你新生的处女膜，力度刚好让你能感觉到。 ${HeU} is quite good at ${hisU} 口交，并迅速让你达到高潮; 你被冷落已久的阴茎将精液喷洒在你的腹部。 ${HeU} 从你的胯间起身，舔舐你乱喷的精液。 "我一直很喜欢你的味道。离开前尽管休息，想休息多久都行。如果你需要我，或者想要我，我就在附近。" 心满意足之下，你重新躺下，借着麻醉的余效睡去，然后再返回你的生态建筑。`);
			} else {
				r.push(`See? 你那可爱的小阴蒂也同意我的看法," ${heU} 说，用 ${hisU} 空闲的手戳着你偷偷露出的阴蒂尖端。 "Shall we see if it's working right?" ${HeU} circles around till ${heU} is between your legs and`);
				if (V.PC.belly >= 10000) {
					r.push(`消失在你孕肚的弧度后面。`);
				} else {
					r.push(`消失在你的大腿之间。`);
				}
				r.push(`你感到 ${hisU} face brush your inner legs as ${heU} brings ${hisU} 把嘴贴上你的阴部，开始热情地舔弄你。 ${HisU} 长舌探入你的阴道，你感到 ${heU} 有节奏地顶压你新生的处女膜，力度刚好让你能感觉到。 ${HeU} is quite good at ${hisU} 口交，并迅速让你达到高潮; your virgin pussy squirting girlcum across ${hisU} 脸上。 ${HeU} rises from your crotch and licks ${hisU} 嘴唇上。 "I always did like the taste of you. Feel free to rest as long as you need before departing.`);
				if (V.PC.badRumors.penetrative > 0 && V.PC.vagina === 0) {
					r.push(`Ah, I forgot, ${V.doctor.state > 0 ? "your" : "a renowned "} 医生在你被麻醉期间来过，做了检查，签发了一份处女证明，并 <span class="reputation inc">公开声明你是处女。</span>`);
					V.PC.badRumors.penetrative = Math.max(V.PC.badRumors.penetrative - 10, 0); /** -10 points */
					if (V.PC.badRumors.penetrative > 0) {
						V.PC.badRumors.penetrative = V.PC.badRumors.penetrative - Math.max(Math.floor(V.PC.badRumors.penetrative / 2), 50); /** reduces half of the points from 11 to 60 */
						if (V.PC.badRumors.penetrative > 50) {
							V.PC.badRumors.penetrative = Math.min(50 + Math.floor((V.PC.badRumors.penetrative - 50) / 3), 99); /** reduces 2/3 of the points from 61 to 99, caps at 99 */
						}
					}
				}
				r.push(`如果你需要我，或者想要我，我就在附近。" 心满意足之下，你重新躺下，借着麻醉的余效睡去，然后再返回你的生态建筑。`);
			}
			break;
		case "herm2female":
			r.push(`几小时后，你在康复病房醒来，两腿之间有着明显的酸痛感。你掀开被子，想看看手术的结果，却`);
			if (V.PC.boobs >= 1400) {
				r.push(`发现巨大的乳房让你难以看清，于是你只好看向床对面那面覆盖镜子的墙。你的阴茎不见了，只留下一个阴道。考虑到你小腹的酸痛，你的前列腺和其他男性生殖器官也已被移除。在你好好感受一下之前，你也说不出更多。`);
			} else {
				r.push(`发现你的阴茎和睾丸已被切除，只留下一个阴道。考虑到下腹部的酸痛，你的前列腺和其他男性生殖器官也已被切除。`);
			}
			r.push(`“所以，你感觉怎么样？”，外科医生助手一边问，一边就座${himselfU} 在你身旁，一只手搭在你的耻骨丘上，让你不适地缩了一下。 "我'你得好好休息几天，你的身体需要一段时间来适应没有那玩意儿的感觉，以及慢慢恢复。在出发之前，你可以随心所欲地躺平，直到你觉得自己能动为止。如果你需要我，或者更确切地说，如果你想要我，我随时都在这儿。'll be around." 手术让你筋疲力尽，你重新躺下，趁麻醉的余效睡去，之后再返回你的生态建筑。`);
			break;
		case "herm2male":
			r.push(`几小时后，你在康复病房醒来，两腿之间有着明显的酸痛感。你掀开被子，想看看手术的结果，却`);
			if (V.PC.boobs >= 1400) {
				r.push(`发现你丰满的乳房挡住了视线，难以看清，于是你只好借助床对面那面覆满镜子的墙。你的阴道不见了，只剩下阴茎和睾丸。考虑到下腹部的酸痛，你的子宫和卵巢也已被切除。在好好摸一摸之前，你无法确定更多情况。`);
			} else {
				r.push(`发现你的阴道不见了，只剩下阴茎和睾丸。考虑到下腹部的酸痛，你的子宫和卵巢也已被切除。`);
			}
			r.push(`"So, how do you feel?", asks the surgeon's assistant, seating ${himselfU} 在你身旁，一只手搭在你的耻骨丘上，让你不适地缩了一下。 "I'd 这几天放轻松些，你的身体需要一段时间才能从手术中恢复。离开前你想休息多久都可以。如果你需要我，或者想要我，我'll be around." 手术让你筋疲力尽，你重新躺下，趁麻醉的余效睡去，之后再返回你的生态建筑。`);
			break;
		case "herm2truefemale":
			r.push(`几个小时后，你在恢复区醒来，两腿之间有明显的酸痛，几乎全身都在疼痛。你掀开身上的被子，想看看手术的结果，却`);
			if (V.PC.boobs >= 1400) {
				r.push(`find that your enormous breasts make it difficult to get a good look so you settle for the mirror-covered wall across from your bed. Your penis is gone, leaving you with just a vagina. Given the soreness in your lower belly, your prostate and other male reproductive organs have been removed as well. You can't tell much more until you get a good feel of it. Your body has also undergone large-scale reconstructive surgery; 已经不太可能有人会再把你认作男人了。`);
			} else {
				r.push(`找到你的阴茎和睾丸被移除，只留下一个阴道。鉴于你下腹部的疼痛，你的前列腺和其他男性生殖器官也被移除了。你无法告诉l much more until you get a good feel of it, but you're too sore to try. Your body has also undergone large-scale reconstructive surgery; 已经不太可能有人会再把你认作男人了。`);
			}
			r.push(`"So, how do you feel?", asks the surgeon's assistant, seating ${himselfU} beside you. "我'在接下来的一周里，你得悠着点，你的身体需要一段时间来适应没有阴茎的状态，并从所有那些令人痛苦的变化中慢慢恢复。但如果你觉得这样会让你感觉好些，你确实是个非常漂亮的女性，你的身体曲线和肌肤触感都让我难以忘怀。在离开之前，如果你想休息多久都行，你可以躺在那里，让我轻轻抚摸你，让你的身心都得到放松。如果你需要我，或者更确切地说，如果你渴望我，我随时都在这里，随时愿意满足你每一个欲望。'll be around." 手术让你精疲力竭，你躺回去，在剩余的停留期间休养恢复。`);
			break;
		case "herm2truemale":
			r.push(`After a few hours, you awaken in the recovery wing with a distinct soreness between your legs and pain practically all over your body. You pull the covers off of yourself to catch sight of the result of the surgery and find your pussy is gone, leaving you with just a cock and balls. Given the soreness in your lower belly, your womb and ovaries are gone too. You can't tell much more until you get a good feel of it, but you're too sore to try. Your body has also undergone large-scale reconstructive surgery; 已经不太可能有人会再把你认作女人了。 "So, how do you feel?", asks the surgeon's assistant, seating ${himselfU} beside you. "我'本周剩下的时间你最好彻底放松，你的身体需要一段时间从这些剧烈的变化中恢复。但如果你觉得这样能好受些，你确实是个英俊的男人，而且你的身体也确实值得好好照顾。在出发前，你可以休息尽可能长的时间，直到你感觉完全恢复。如果你需要我，或者想要我，我会在你身边，随时准备满足你的每一个欲望。'll be around." 手术让你精疲力竭，你躺回去，在剩余的停留期间休养恢复。`);
			break;
		case "male2female":
			r.push(`几个小时后，你在恢复区醒来，两腿之间和下腹部有明显的酸痛。你掀开身上的被子，想看看手术的结果，却发现`);
			if (V.PC.boobs >= 1400) {
				r.push(`你丰满的乳房挡住了视线，难以看清，于是你只好借助床对面那面覆满镜子的墙。你的阴茎不见了，其余的男性生殖器官也一并消失，取而代之的是阴道、一套全新的有生育能力的卵巢，以及一个新的子宫。在好好摸一摸之前，你无法确定更多情况，但你疼得没法尝试。`);
			} else {
				r.push(`你的阴茎不见了，其余的男性生殖器官也一并消失，取而代之的是阴道、一套全新的有生育能力的卵巢，以及一个新的子宫。在好好摸一摸之前，你无法确定更多情况，但你疼得没法尝试。`);
			}
			r.push(`"So, how do you feel?", asks the surgeon's assistant, seating ${himselfU} 在你身旁，一只手放在你的肚子上。 "I'd take it easy for the rest of the week, your body is going to take some time to recover from all the changes. Now, this might be uncomfortable, but it would be best to check if your new parts are functioning correctly." ${HeU} 绕圈直到 ${heU} 在你的双腿之间，消失在你的大腿之间。你感觉到脸蹭过你的内腿 ${heU} brings ${hisU} 嘴凑向你新生的阴道，开始热情地舔弄你。 ${HeU} is quite good at ${hisU} 工作，并迅速让你达到高潮，你的新阴道喷出的淫水洒满 ${hisU} 脸上。 ${HeU} rises from your crotch and licks ${hisU} 嘴唇上。 "Your new taste is good too. Feel free to rest as long as you need before departing. If you need, or want, me, I'll be around. Oh! And before you leave, we'会给你开一些避孕药的处方。你不'你不必使用它，但它会为你准备好。" 手术让你精疲力竭，你躺回去，在剩余的停留期间休养恢复。`);
			break;
		case "male2herm":
			r.push(`几个小时后，你在恢复区醒来，两腿之间和下腹部有明显的酸痛。你掀开身上的被子，想看看手术的结果，却发现`);
			if (V.PC.boobs >= 1400) {
				r.push(`你丰满的乳房挡住了视线，难以看清，于是你只好借助床对面那面覆满镜子的墙。你看到`);
				if (V.PC.balls < 5) {
					r.push(`你的新阴户从睾丸下方探出来。`);
				} else {
					r.push(`你的睾丸大得足以完全遮住你的新阴户。`);
				}
				r.push(`你的下腹部也略微隆起，大概是新子宫的缘故。在好好摸一摸之前，你无法确定更多情况，但你疼得没法尝试。`);
			} else {
				if (V.PC.balls < 5) {
					r.push(`你的新阴户从睾丸下方探出来。`);
				} else {
					r.push(`你的睾丸大得足以完全遮住你的新阴户。`);
				}
				r.push(`你的下腹部也略微隆起，大概是新子宫的缘故。在好好摸一摸之前，你无法确定更多情况，但你疼得没法尝试。`);
			}
			r.push(`"So, how do you feel?", asks the surgeon's assistant, seating ${himselfU} 在你身旁，一只手放在你的肚子上。 "这周剩下的时间我建议你轻松一点，你的身体需要一些时间从所有这些变化中恢复。现在，这可能有点不舒服，但最好检查一下你的新部件是否运作正常。" ${HeU} circles around until ${heU}在你的双腿之间，消失在你的大腿之间。你感觉`);
			if (V.PC.balls >= 9) {
				r.push(`${himU} 抬起你胀满的囊袋，让它搁在上面 ${hisU} head`);
			} else {
				r.push(`${hisU} 头蹭着你的阴囊`);
			}
			r.push(`as ${heU} brings ${hisU} 嘴凑向你新生的阴道，开始热情地舔弄你。 ${HeU} is quite good at ${hisU} 口交，并迅速让你达到高潮; your new vagina squirting girlcum across ${hisU} 脸，而你被冷落已久的鸡巴把精液喷得满肚子都是。 ${HeU} 从你的胯间起身，舔舐你乱喷的精液。 "我一直很享受你身体的味道，而你现在的味道更让我欲罢不能。在你离开之前，想休息多久都可以，随你的便。如果你需要我，或者想要我，我随时都会在你身边，等着你。哦！对了，在你离开之前，我们会给你开一份避孕药的处方。你当然可以不用，但我会把它放在你够得到的地方，随时等着你去拿。只是，我劝你最好别把自己那两半混在一起，除非你真的想看着自己的肚子一天天鼓起来，慢慢膨胀，直到怀上你自己的孩子——那孩子会是你的血肉，而你却只能眼睁睁看着它在你体内生长，无法阻止，无法逃脱。" 手术让你精疲力竭，你躺回去，在剩余的停留期间休养恢复。`);
			break;
		case "male2truefemale":
			r.push(`几个小时后，你在恢复区醒来，两腿之间有明显的酸痛，几乎全身都在疼痛。你掀开身上的被子，想看看手术的结果，却发现`);
			if (V.PC.boobs >= 1400) {
				r.push(`that your enormous breasts make it difficult to get a good look so you settle for the mirror-covered wall across from your bed. Your dick is gone, along with the rest of your male reproductive organs, leaving you with a pussy, a new fertile set of ovaries and a fresh womb. You can'在真正摸清它之前，还说不上更多，但你're too sore to try. Your body has also undergone large-scale reconstructive surgery; 已经不太可能有人会再把你认作男人了。`);
			} else {
				r.push(`your dick is gone, along with the rest of your male reproductive organs, leaving you with a pussy, a new fertile set of ovaries and a fresh womb. You can'在真正摸清它之前，还说不上更多，但你'太酸痛了，没法尝试。`);
				if (V.PC.boobs < 300) {
					r.push(`不过你还是花了一点时间抚摸你那对新长出的C罩杯乳房; they feel nice.`);
				}
				r.push(`你的身体也经历了大规模重建手术; 已经不太可能有人会再把你认作男人了。`);
			}
			r.push(`"那么，你感觉如何？", asks the surgeon'助手，让${himselfU}坐在你身旁，并把手放在你的肚子上。“我'd take it easy for the rest of the week, your body is going to take some time to recover from all the changes. Now, this might be uncomfortable, but it would be best to check if your new parts are functioning correctly." ${HeU} circles around until ${heU} is between your legs and disappears between your thighs. You feel face brush your inner legs as ${heU} brings ${hisU} 嘴凑向你新生的阴道，开始热情地舔弄你。 ${HeU} is quite good at ${hisU} 口交，并迅速让你达到高潮; your new vagina squirting girlcum across ${hisU} 脸上。 ${HeU} rises from your crotch and licks ${hisU} 嘴唇上。 "Your new taste is good too. Feel free to rest as long as you need before departing. If you need, or want, me, I'会在我身边。哦！还有在你离开之前，我们'll write a prescription for some birth control for you. You'不必使用它，但它'll be there for you." 手术让你精疲力竭，你重新躺下，玩弄着自己的乳房，在余下的停留时间里恢复。`);
			if (V.PC.boobs < 300) {
				V.PC.boobs = 500;
			}
			break;
		case "male2hermfemale":
			r.push(`几个小时后，你在恢复区醒来，两腿之间和下腹部有明显的酸痛。你掀开身上的被子，想看看手术的结果，却发现`);
			if (V.PC.boobs >= 1400) {
				r.push(`你丰满的乳房挡住了视线，难以看清，于是你只好借助床对面那面覆满镜子的墙。你看到`);
				if (V.PC.balls < 5) {
					r.push(`你的新阴户从睾丸下方探出来。`);
				} else {
					r.push(`你的睾丸大得足以完全遮住你的新阴户。`);
				}
				r.push(`Your lower belly is slightly larger too, likely from your new womb. You can't tell much more until you get a good feel of it, but you're too sore to try. Your body has also undergone large-scale reconstructive surgery; 已经不太可能有人会再把你认作男人了。`);
			} else {
				if (V.PC.balls < 5) {
					r.push(`你的新阴户从睾丸下方探出来。`);
				} else {
					r.push(`你的睾丸大得足以完全遮住你的新阴户。`);
				}
				r.push(`你的下腹部也略微隆起，大概是新子宫的缘故。在好好摸一摸之前，你无法确定更多情况，但你疼得没法尝试。`);
				if (V.PC.boobs < 300) {
					r.push(`不过你还是花了一点时间抚摸你那对新长出的C罩杯乳房; they feel nice.`);
				}
				r.push(`你的身体也经历了大规模重建手术; 已经不太可能有人会再把你认作男人了。`);
			}
			r.push(`"So, how do you feel?", asks the surgeon's assistant, seating ${himselfU} 在你身旁，一只手放在你的肚子上。 "I'd take it easy for the rest of the week, your body is going to take some time to recover from all the changes. Now, this might be uncomfortable, but it would be best to check if your new parts are functioning correctly." ${HeU} circles around until ${heU} is between your legs and disappears between your thighs. You feel`);
			if (V.PC.balls >= 9) {
				// FIXME: review this
			} else {
				r.push(`${hisU} 头蹭着你的阴囊`);
			}
			r.push(`as ${heU} brings ${hisU} 嘴凑向你新生的阴道，开始热情地舔弄你。 ${HeU} is quite good at ${hisU} 口交，并迅速让你达到高潮; your new vagina squirting girlcum across ${hisU} 脸，而你被冷落已久的鸡巴把精液喷得满肚子都是。 ${HeU} 从你的胯间起身，舔舐你乱喷的精液。 "I always did like the taste of you and your new flavor is good too. Feel free to rest as long as you need before departing. If you need, or want, me, I'll be around. Oh! And before you leave, we'会给你开一些避孕药的处方。你不't have to use it, but it'll be there for you. Just try not to mix your two halves, unless you want to watch your middle steadily swell with your own child." 手术让你精疲力竭，你重新躺下，玩弄着自己的乳房，在余下的停留时间里恢复。`);
			if (V.PC.boobs < 300) {
				V.PC.boobs = 500;
			}
			break;
		case "female2male":
			r.push(`几个小时后，你在恢复区醒来，两腿之间和下腹部有明显的酸痛。你掀开身上的被子，想看看手术的结果，却发现`);
			if (V.PC.boobs >= 1400) {
				r.push(`你丰满的乳房挡住了视线，难以看清，于是你只好借助床对面那面覆满镜子的墙。你的阴道不见了，被阴茎和睾丸取代。考虑到下腹部的酸痛，你的子宫和卵巢也已被切除。在好好摸一摸之前，你无法确定更多情况，但你疼得没法尝试。`);
			} else {
				r.push(`你的阴道不见了，被阴茎和睾丸取代。考虑到下腹部的酸痛，你的子宫和卵巢也已被切除。在好好摸一摸之前，你无法确定更多情况，但你疼得没法尝试。`);
			}
			r.push(`"So, how do you feel?", asks the surgeon's assistant, seating ${himselfU} 在你身旁，一只手放在你的肚子上。 "我这周剩下的时间会轻松一点，你的身体需要一些时间来适应所有这些变化。现在，这可能会有点不舒服，但最好检查一下你的新部件是否正常运作，" ${heU} states, teasing your penis. A lewd moan escapes your lips as you are overcome by the sensation. ${HeU} 他俯身凑向你的阴茎，舔去顶端积聚的那滴前列腺液。 "Tasty." Taking your dick to the hilt, ${heU} begins earnestly sucking you off while fondling your sensitive balls. Within moments you release your first load deep in ${hisU} ${canPenetrateThroat(V.PC) ? `throat` : `mouth`}. 像个好助手一样, ${heU} 起劲地咽了下去，确保一滴都不漏。 "虽然我喜欢你阴道的味道，但这个也不错。在离开之前，你可以随意休息，直到你准备好。如果你需要我，或者想要我，我会在附近。" 手术让你精疲力竭，你躺回去，在剩余的停留期间休养恢复。`);
			break;
		case "female2herm":
			r.push(`几个小时后，你在恢复区醒来，两腿之间和下腹部有明显的酸痛。你掀开身上的被子，想看看手术的结果，却发现`);
			if (V.PC.boobs >= 1400) {
				r.push(`that your enormous breasts make it difficult to get a good look so you settle for the mirror-covered wall across from your bed. You see your new cock and balls, as well as the bottom of your pussy, just barely peeking out from under them. Your lower belly pain is likely caused by the addition of a prostrate and other organs. You can'在真正摸清它之前，还说不上更多，但你'太酸痛了而无法尝试，尽管你的新鸡巴并不同意，硬挺了起来。`);
			} else {
				r.push(`your new cock and balls, as well as the bottom of your pussy, just barely peeking out from under them. Your lower belly pain is likely caused by the addition of a prostrate and other organs. You can'在真正摸清它之前，还说不上更多，但你'太酸痛了而无法尝试，尽管你的新鸡巴并不同意，硬挺了起来。`);
			}
			r.push(`"那么，你感觉如何？", asks the surgeon'助手，让${himselfU}坐在你身旁，并把手放在你的肚子上。“我'd take it easy for the rest of the week, your body is going to take some time to recover from all the changes. Now, this might be uncomfortable, but it would be best to check if your new parts are functioning correctly." ${HeU}用手握住你搏动的肉棒。 "但你似乎很渴望体验射精。" ${HeU} 俯身靠近你的阴茎，舔了舔顶端渗出的前液。 "Tasty." Taking your dick to the hilt, ${heU} begins earnestly sucking you off while fondling your sensitive balls. Within moments you release your first load deep in ${hisU} ${canPenetrateThroat(V.PC) ? `throat` : `mouth`}. 像个好助手一样, ${heU} 起劲地咽了下去，确保一滴都不漏。 "Not bad, though I'm sorry I couldn't pay more attention to your moist pussy. Feel free to rest as long as you need before departing. If you need, or want, me, I'll be around." 手术让你精疲力竭，你躺回去，在剩余的停留期间休养恢复。`);
			break;
		case "female2truemale":
			r.push(`After a few hours, you awaken in the recovery wing with a distinct soreness between your legs and in your lower belly. You pull the covers off of yourself to catch sight of the result of the surgery and find your pussy is gone, replaced with a cock and balls. Given the soreness in your lower belly, your womb and ovaries are gone too. You can't tell much more until you get a good feel of it, but you'太酸痛了，试不了。你的身体还接受了大范围重建手术；恐怕再也不会有人认出你曾是女人了。“那么，你感觉如何？”外科医生问道's assistant, seating ${himselfU} 在你身旁，一只手放在你的肚子上。 "我这周剩下的时间会轻松一点，你的身体需要一些时间来适应所有这些变化。现在，这可能会有点不舒服，但最好检查一下你的新部件是否正常运作，" ${heU} states, teasing your penis. A lewd moan escapes your lips as you are overcome by the sensation. ${HeU} 他俯身凑向你的阴茎，舔去顶端积聚的那滴前列腺液。 "Tasty." Taking your dick to the hilt, ${heU} begins earnestly sucking you off while fondling your sensitive balls. Within moments you release your first load deep in ${hisU} ${canPenetrateThroat(V.PC) ? `throat` : `mouth`}. 像个好助手一样, ${heU} 起劲地咽了下去，确保一滴都不漏。 "虽然我喜欢你阴道的味道，但这个也不错。在离开之前，你可以随意休息，直到你准备好。如果你需要我，或者想要我，我会在附近。" 手术让你精疲力竭，你躺回去，在剩余的停留期间休养恢复。`);
			break;
		case "female2hermmale":
			r.push(`After a few hours, you awaken in the recovery wing with a distinct soreness between your legs and in your lower belly. You pull the covers off of yourself to catch sight of the result of the surgery and find your new cock and balls, as well as the bottom of your pussy, just barely peeking out from under them. Your lower belly pain is likely caused by the addition of a prostrate and other organs. Your body has also undergone large-scale reconstructive surgery; it is unlikely anyone will recognize you a woman anymore. You can'在真正摸清它之前，还说不上更多，但你'太酸痛了而无法尝试，尽管你的新鸡巴并不同意，硬挺了起来。 "那么，你感觉如何？", asks the surgeon'助手，让${himselfU}坐在你身旁，并把手放在你的肚子上。“我'd take it easy for the rest of the week, your body is going to take some time to recover from all the changes. Now, this might be uncomfortable, but it would be best to check if your new parts are functioning correctly." ${HeU}用手握住你搏动的肉棒。 "但你似乎很渴望体验射精。" ${HeU} 俯身靠近你的阴茎，舔了舔顶端渗出的前液。 "Tasty." Taking your dick to the hilt, ${heU} begins earnestly sucking you off while fondling your sensitive balls. Within moments you release your first load deep in ${hisU} ${canPenetrateThroat(V.PC) ? `throat` : `mouth`}. 像个好助手一样, ${heU} 起劲地咽了下去，确保一滴都不漏。 "Not bad, though I'm sorry I couldn't pay more attention to your pussy. Feel free to rest as long as you need before departing. If you need, or want, me, I'll be around." 手术让你精疲力竭，你躺回去，在剩余的停留期间休养恢复。`);
			break;
		case "ovulationRestart":
			r.push(`几个小时后，你在恢复区醒来，下腹部有明显的酸痛。你掀开身上的被子，想看看手术的结果，却发现`);
			if (V.PC.boobs >= 1400) {
				r.push(`发现你丰满的乳房挡住了视线，难以看清。你把它们拨开，却只看到卵巢位置上有两道缝合的小切口。`);
			} else {
				r.push(`发现卵巢上方只有一对小小的、缝合过的切口。`);
			}
			r.push(`“一切都很顺利”，外科医生的助手说道，坐上${himselfU} 在你身旁，用手指描摹着你的阴唇。 "现在要等你第一次来月经，我们才能知道它们是否正常运作。又听到这句话，是不是觉得很讽刺？不管怎样，所有设备都已经连接完毕，我确信几周内你就会知道结果。那么，先来点热身吧，让你的身体适应一下即将到来的体验如何？" ${HeU} circles around till ${heU} is between your legs and disappears between your thighs. You feel face brush your inner legs as ${heU} brings ${hisU} 把嘴贴上你的阴部，开始热情地舔弄你。 ${HeU} is quite good at ${hisU} 口交，并迅速让你达到高潮; your pussy squirting girlcum across ${hisU} 脸上。 ${HeU} rises from your crotch and licks ${hisU} 嘴唇上。 "尽管我很想真正检查一下你的生育能力，但我缺少合适的“工具”来做这件事，而且，嗯，我怀疑你不会想让我成为你下一个孩子的父亲……" ${HeU} 面朝地板，随后又转过身来面向你。 "出发前尽管休息，想休息多久都可以。如果你需要我，或者想要我，我就在附近。" 心满意足之下，你重新躺下，借着麻醉的余效睡去，然后再返回你的生态建筑。`);
			break;
		default:
			r.push(`你接受了手术。如果你还看不出来，这是未完成的内容。`);
	}
	App.Events.addParagraph(frag, r);
	return frag;
};
