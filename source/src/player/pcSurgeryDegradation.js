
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
			if (!["pure white", "ivory", "white", "extremely pale", "very pale", "pale", "extremely fair", "very fair", "fair", "light", "light olive", "tan", "olive", "bronze", "dark olive", "dark", "light beige", "beige", "dark beige", "light brown", "brown", "dark brown", "black", "ebony", "pure black"].includes(V.PC.skin)) {
				r.push(`The surgeon's assistant immediately covers ${hisU} mouth to hide ${hisU} giggle at the sight of you.`);
			} else {
				r.push(`The surgeon's assistant carefully seats ${himselfU} 在你身旁有一大桶药膏。`);
			}
			r.push(`"这种药膏是专门配制来缓解这类烧伤的，涂抹几次后你应该会感觉好多了。${(V.PC.dick !== 0) ? ` Now please, try not to get hard while I apply this. It will hurt like hell.` : ``}" ${HeU} 接下来的半小时里，小心翼翼地涂抹药膏，涂遍每一`);
			if (V.showInches === 2) {
				r.push(`inch`);
			} else {
				r.push(`centimeter`);
			}
			r.push(`of your body. ${HisU} 触碰如此轻柔，很难不起反应，而随着你身体绷紧，一阵疼痛席卷而来。 "Calm down, and take a few applications first. Though I forgot to tell you, your erogenous zones were especially affected and will need plenty of extra attention." ${HeU} winks at you. You doubt the validity of that claim but understand exactly what ${heU} means by it. The next few days will be very enjoyable, but for now, you opt to stay perfectly still and will the cream to work faster.`);
			break;
		case "restoreFace":
			r.push(`几个小时后，你在康复区醒来，脸又痛又有些麻木。`);
			if (V.PC.belly >= 10000 || V.PC.boobs >= 1400) {
				r.push(`Struggling to sit`);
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
			r.push(`You have surgery. This is a WIP, needed for clamping values.`);
			V.PC.lips = Math.min(100, V.PC.lips);
			V.PC.lipsImplant = Math.min(100, V.PC.lipsImplant);
			break;
		case "lipReduction":
			r.push(`You have surgery. This is a WIP, needed for clamping values.`);
			V.PC.lips = Math.max(0, V.PC.lips);
			V.PC.lipsImplant = Math.max(0, V.PC.lipsImplant);
			break;
		case "breastReductionImplant":
			r.push(`几个小时后，你在康复区醒来，胸口隐隐作痛。`);
			if (V.PC.belly >= 10000) {
				r.push(`Struggling to sit`);
			} else {
				r.push(`Sitting`);
			}
			r.push(`up, you immediately notice how much lighter your breasts are. Pulling the covers off yourself, you observe your implant free boobs in the mirror-covered wall across from your bed. "那么你喜欢它们吗？", asks the surgeon'的助理，将${himselfU}安置在你身后，并用${hisU}的手环绕住你的天然乳房。"我们确保稍微收紧了一些，去除了没有硅胶袋时的下垂。" ${HeU}开始抚摸你的乳房，寻找任何异常之处。"我知道你'还有点酸痛，但忍一忍吧。" ${HeU} 接着移到你的乳头，开始挑逗它们。`);
			if (V.PC.lactation > 0) {
				r.push(`${HeU} 当一股乳汁从你的乳房涌出、一声呻吟从你唇间逸出时，她发出一声惊讶的轻叫。`);
				if (V.PC.pregKnown === 1) {
					r.push(`"怀孕了嘛，早该料到会这样的。`);
				} else {
					r.push(`"你最近不是刚生过孩子吗？ 还是说，你只是太享受你的乳头了？`);
				}
				r.push(`Either way, this is a good thing. Your breasts work."`);
			}
			r.push(`随着欲火渐起，你不禁呻吟出声， ${heU} 按摩并挑逗着你的乳房。 "Enjoying yourself are we? Let me finish you off." ${HeU} sneaks a hand down to your`);
			if (V.PC.dick !== 0) {
				r.push(`硬挺的阴茎，开始上下套弄，很快让你达到高潮，释放了积压已久的紧张。`);
			} else {
				r.push(`硬挺的阴蒂，也开始挑逗它，很快让你达到高潮，释放了积压已久的紧张。`);
			}
			r.push(`${HeU} states, while licking ${hisU} fingers, "I always did enjoy the way you taste. Feel free to rest as long as you need before departing. If you need, or want, me, I'll be around." 心满意足地，你重新躺下，睡到麻醉的余效消退，然后再返回你的生态建筑。`);
			break;
		case "breastShrinkage":
			r.push(`几个小时后，你在康复区醒来，胸口隐隐作痛。`);
			if (V.PC.belly >= 10000) {
				r.push(`Struggling to sit`);
			} else {
				r.push(`Sitting`);
			}
			r.push(`up, you immediately notice how much lighter your breasts are. Pulling the covers off yourself, you observe your`);
			if (V.PC.boobs >= 1400) {
				r.push(`smaller, but still ridiculously huge,`);
			} else if (V.PC.boobs >= 1200) {
				r.push(`smaller G-cup`);
			} else if (V.PC.boobs >= 1000) {
				r.push(`smaller F-cup`);
			} else if (V.PC.boobs >= 800) {
				r.push(`smaller DD-cup`);
			} else if (V.PC.boobs >= 650) {
				r.push(`smaller D-cup`);
			} else if (V.PC.boobs >= 500) {
				r.push(`smaller C-cup`);
			} else if (V.PC.boobs >= 400) {
				r.push(`smaller B-cup`);
			} else {
				r.push(`downright tiny`);
			}
			r.push(`床对面覆满镜子的墙上映出的乳房。 "So do you like them?", asks the surgeon's assistant, seating ${himselfU} behind you and wrapping ${hisU} 双手环到已缩小的乳房上。 "我们确保把它们稍微收紧了一些，消除了因重量和切除组织导致的下垂。" ${HeU} 开始抚摸你的胸部，寻找任何异常之处。 "我知道你还有点酸痛，但忍一忍。" ${HeU} 接着移到你的乳头，开始挑逗它们。`);
			if (V.PC.lactation > 0) {
				r.push(`${HeU} 当一股乳汁从你的乳房涌出、一声呻吟从你唇间逸出时，她发出一声惊讶的轻叫。 "`);
				if (V.PC.pregKnown === 1) {
					r.push(`怀孕了嘛，早该料到会这样的。`);
				} else {
					r.push(`你最近不是刚生过孩子吗？ 还是说，你只是太享受你的乳头了？`);
				}
				r.push(`Either way, this is a good thing. Your breasts work."`);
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
				r.push(`Struggling to sit`);
			} else {
				r.push(`Sitting`);
			}
			r.push(`up, you immediately notice how much heavier your breasts are. Pulling the covers off yourself, you observe your new, round`);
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
				r.push(`Either way, this is a good thing. Your breasts work."`);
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
				r.push(`Struggling to sit`);
			} else {
				r.push(`Sitting`);
			}
			r.push(`up, you immediately notice how much heavier your breasts are. Pulling the covers off yourself, you observe your new, soft`);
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
				r.push(`Either way, this is a good thing. Your breasts work."`);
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
				r.push(`Struggling to sit`);
			} else {
				r.push(`Sitting`);
			}
			r.push(`up, you immediately notice the absence of the usual weight on your chest. Pulling the covers off yourself, you observe your flat chest in the mirror-covered wall across from your bed. "So do you like it?", asks the surgeon's assistant, seating ${himselfU} behind you and wrapping ${hisU} hands around to your chest. "I honestly couldn'不能没有我的一对。" ${HeU} 开始摸索你的胸口，寻找任何异常。"我知道你'还有点酸痛，但忍一忍吧。" ${HeU} 接着移到你的乳头，开始挑逗它们。`);
			if (V.PC.lactation > 0) {
				r.push(`${HeU} 当一股乳汁从你的乳房溢出、一声呻吟从你唇间逸出时，她惊讶地轻叫了一声。 "`);
				if (V.PC.pregKnown === 1) {
					r.push(`怀孕了嘛，早该料到会这样的。`);
				} else {
					r.push(`你最近不是刚生过孩子吗？ 还是说，你只是太享受你的乳头了？`);
				}
				r.push(`Either way, this is a good thing. Your breasts still work, but it's still strange coming from such a flat chest."`);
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
				r.push(`Struggling to sit`);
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
				r.push(`Either way, this is a good thing. Your breasts work."`);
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
			r.push(`After a few hours, you awaken in the recovery wing with a lingering soreness to your stomach. You pull the covers off of yourself to catch sight of the result of the surgery and`);
			if (V.PC.boobs >= 1400) {
				r.push(`find that your enormous breasts make it difficult to get a good look. Spreading them apart, you find your belly has been restored almost perfectly to the way it was prior to your pregnancy.`);
			} else {
				r.push(`发现自己的腹部几乎完美地恢复到了怀孕前的样子。`);
			}
			r.push(`"那么，够格炫耀一下了吗？", asks the surgeon's assistant, seating ${himselfU} 在你身旁，用手指描画着你的肚脐。 "这是个非常简单的手术，所以你随时都可以走," ${heU} says, a crestfallen tone in ${hisU} voice.`);
			break;
		case "waistUp":
			r.push(`You have surgery. This is a WIP, needed for clamping values.`);
			if (V.PC.waist > 95) {
				V.PC.waist = 100;
			}
			break;
		case "waistDown":
			r.push(`You have surgery. This is a WIP, needed for clamping values.`);
			if (V.PC.waist < -75) {
				V.PC.waist = -75;
			}
			break;
		case "buttReductionImplant":
			r.push(`After a few hours, you awaken in the recovery wing, face-down in a bed made to accommodate a person with your body type, with a sore ass. You push yourself up and look at the mass under the cover behind you that is your rear, taking note of how much smaller it is now than when you arrived. "So do you like it?", asks the surgeon's assistant, seating ${himselfU} beside you and bringing ${hisU} hands to your butt. "屁股不是越大越好，形状也很重要。" ${HeU} 开始摸索你的臀部，四处查探有无异常。 "我知道你还有点疼，但忍一忍。好了，现在一切都感觉不错，休息一下你就没事了！离开前你想休息多久都可以。如果你需要我，或者想找我，我就在附近。" 你昏昏沉沉的，重新躺下睡去，让剩余的麻醉药效消退，之后再返回你的生态建筑。`);
			break;
		case "buttShrinkage":
			r.push(`After a few hours, you awaken in the recovery wing, face-down in a bed made to accommodate a person with your body type, with a sore ass. You push yourself up and look at the mass under the cover behind you that is your rear, taking note of how much smaller it is now than when you arrived. "So do you like it?", asks the surgeon'的助手，让 ${himselfU} 坐在你身旁，并把 ${hisU} 的手放到你的屁股上。"尺寸并不'……屁股里的一切，形状也很重要，不过我觉得你'平衡感很好。我们没'不需要做太多重塑。" ${HeU} 开始抚摸你的臀部，摸索着寻找任何异常。 "I know you'还有点酸痛，但忍耐一下。好了，一切感觉都很好，现在休息吧，你'll be set! Feel free to rest as long as you need before departing. If you need, or want, me, I'll be around." 你昏昏沉沉的，重新躺下睡去，让剩余的麻醉药效消退，之后再返回你的生态建筑。`);
			break;
		case "buttEnlargementImplant":
			r.push(`After a few hours, you awaken in the recovery wing, face-down in a bed made to accommodate a person with your body type, with a sore ass. You push yourself up and look at the mass under the cover behind you that is your rear, taking note of how much bigger it is now than when you arrived. "So do you like it?", asks the surgeon's assistant, seating ${himselfU} beside you and bringing ${hisU} hands to your`);
			if (V.PC.butt >= 5) {
				r.push(`enormous`);
			} else if (V.PC.butt >= 4) {
				r.push(`huge`);
			} else {
				r.push(`big`);
			}
			r.push(`rounded butt. "屁股不是越大越好，形状也很重要，不过我觉得你的比例很均衡。我们植入假体时不需要做太多重塑。" ${HeU} 开始摸索你的臀部，检查硅胶填充植入物有无异常。 "我知道你还有点酸痛，但忍一忍。好了，感觉都不错吧，现在休息一下，你就准备好了！不过在你习惯它增加的重量之前，可能还需要有人帮你站起来。出发前想休息多久都可以。如果你需要我，或者想找我，我就在附近。" 你昏昏沉沉的，重新躺下睡去，让剩余的麻醉药效消退，之后再返回你的生态建筑。`);
			break;
		case "buttEnlargement":
			r.push(`After a few hours, you awaken in the recovery wing, face-down in a bed made to accommodate a person with your body type, with a sore ass. You push yourself up and look at the mass under the cover behind you that is your rear, taking note of how much bigger it is now than when you arrived. "So do you like it?", asks the surgeon's assistant, seating ${himselfU} beside you and bringing ${hisU} hands to your`);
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
				r.push(`between your legs.`);
			}
			r.push(`你掀开身上的被子，想看看手术的结果，然后`);
			if (V.PC.boobs >= 1400 && V.PC.belly >= 10000) {
				r.push(`find that not only can you barely see around your breasts, but any attempts to do so are immediately thwarted by your big, pregnant belly. You settle for a position peeking over your tits but around your middle to view the mirror-covered wall across from your bed. Your balls are much bigger than you expected them to be after the surgery.`);
			} else if (V.PC.boobs >= 1400) {
				r.push(`find that your enormous breasts make it difficult to get a good look so you settle for the mirror-covered wall across from your bed. Your balls are much bigger than you expected them to be after the surgery.`);
			} else if (V.PC.belly >= 10000) {
				r.push(`find that your big, pregnant belly makes it impossible to get a good look at your crotch so you settle for peeking around it at the mirror-covered wall across from your bed. Your balls are much bigger than you expected them to be after the surgery.`);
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
			r.push(`testicles. "又大又沉，你每动一下都应该能感觉到它们。" ${HeU} 开始摸索你的阴囊，探查凝胶中是否有任何异常。 "我知道你还有点酸痛，但忍一忍吧。按摩还享受吗？" ${heU} 问道，用……戳着你勃起的顶端 ${hisU} free hand. "我们何不检验一下它们是否正常运作？" ${HeU} leans over your dick${(V.PC.belly >= 5000) ? `, ${hisU} 脸蹭着你怀孕的下腹部，` : ``}`);
			if (V.PC.balls >= 10) {
				r.push(`然后舔去顺着它柱身流下的前液细流。 "As good as always." Taking your dick to the hilt, ${heU} begins earnestly sucking you off while fondling your overfilled balls. The new sensation quickly overwhelms your control and you release your massive load deep in ${hisU} throat. Like a good assistant, ${heU} gulps down the gushing fluid until ${heU} 将你深深含入，足以让精液顺流而下 ${hisU} throat directly. "羞耻的是，仅仅添加凝胶并不意味着更多的精液。" 心满意足地，你重新躺下，睡到麻醉的余效消退，然后再返回你的生态建筑。`);
			} else {
				r.push(`并舔去顶端渗出的那滴前列腺液。 "As good as always." Taking your dick to the hilt, ${heU} begins earnestly sucking you off while fondling your overfilled balls. The new sensation quickly overwhelms your control and you release your load deep in ${hisU} ${canPenetrateThroat(V.PC) ? `throat` : `mouth`}. 像个好助手一样, ${heU} 起劲地咽了下去，确保一滴都不漏。 "羞耻的是，仅仅添加凝胶并不意味着更多的精液。" 心满意足地，你重新躺下，睡到麻醉的余效消退，然后再返回你的生态建筑。`);
			}
			V.PC.scrotum = V.PC.balls-2;
			break;
		case "ballShrinkage":
			r.push(`几个小时后，你在康复区醒来，感到明显的酸痛`);
			if (V.PC.ballsImplant >= 9) {
				r.push(`以及两腿之间紧绷的感觉。`);
			} else {
				r.push(`between your legs.`);
			}
			r.push(`你掀开身上的被子，想看看手术的结果，然后`);
			if (V.PC.boobs >= 1400 && V.PC.belly >= 10000) {
				r.push(`find that not only can you barely see around your breasts, but any attempts to do so are immediately thwarted by your big, pregnant belly. You settle for a position peeking over your tits but around your middle to view the mirror-covered wall across from your bed. Your balls are now closer to the typical size one would expect.`);
			} else if (V.PC.boobs >= 1400) {
				r.push(`find that your enormous breasts make it difficult to get a good look so you settle for the mirror-covered wall across from your bed. Your balls are now closer to the typical size one would expect.`);
			} else if (V.PC.belly >= 10000) {
				r.push(`find that your big, pregnant belly makes it impossible to get a good look at your crotch so you settle for peeking around it at the mirror-covered wall across from your bed. Your balls are now closer to the typical size one would expect.`);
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
			r.push(`testicles. "Starting to feel lighter?" ${HeU} 开始摸索你的阴囊，四处探寻有没有什么异常。 "I know you're still a little sore, but bear with it. Enjoying the massage are you?" ${heU} 问，用 ${hisU} 的空闲手戳着你 erection 的尖端。 "不如我们来验证一下它们是否还能正常运作？" ${HeU} leans over your dick${(V.PC.belly >= 5000) ? `, ${hisU} 脸蹭着你孕肚的下侧,` : ``} 并舔去顶端渗出的那滴前列腺液。 "As good as always." Taking your dick to the hilt, ${heU} begins earnestly sucking you off while fondling your loosened balls. The new sensation quickly overwhelms your control and you release your load deep in ${hisU} ${canPenetrateThroat(V.PC) ? `throat` : `mouth`}. 像个好助手一样, ${heU} 起劲地咽了下去，确保一滴都不漏。 "Shame just can't just suck the gel out of them. That would be too much fun!" 心满意足地，你重新躺下，睡到麻醉的余效消退，然后再返回你的生态建筑。`);
			V.PC.scrotum = V.PC.balls+3;
			break;
		case "ballEnlargementHorm":
			r.push(`几个小时后，你在康复区醒来，感到明显的酸痛`);
			if (V.PC.balls >= 14) {
				r.push(`还有一种有什么庞大的东西正把双腿撑开的感觉。`);
			} else if (V.PC.balls >= 9) {
				r.push(`以及两腿之间紧绷的感觉。`);
			} else {
				r.push(`between your legs.`);
			}
			r.push(`你掀开身上的被子，想看看手术的结果，然后`);
			if (V.PC.boobs >= 1400 && V.PC.belly >= 10000) {
				r.push(`find that not only can you barely see around your breasts, but any attempts to do so are immediately thwarted by your big, pregnant belly. You settle for a position peeking over your tits but around your middle to view the mirror-covered wall across from your bed. Your balls are much bigger than you expected them to be after the surgery.`);
			} else if (V.PC.boobs >= 1400) {
				r.push(`find that your enormous breasts make it difficult to get a good look so you settle for the mirror-covered wall across from your bed. Your balls are much bigger than you expected them to be after the surgery.`);
			} else if (V.PC.belly >= 10000) {
				r.push(`find that your big, pregnant belly makes it impossible to get a good look at your crotch so you settle for peeking around it at the mirror-covered wall across from your bed. Your balls are much bigger than you expected them to be after the surgery.`);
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
			r.push(`testicles. "Nice and heavy, they'将会产出比以往更多的精液。" ${HeU} 开始摸索你的睾丸，感觉着是否有任何异常之处。"我知道你'……因为那些生长还有点酸痛，但请忍耐一下。" 经过几分钟的轻柔按摩，${heU}抬头看着你。"很享受按摩，是吧？" ${heU} 问，用 ${hisU} 的空闲手戳着你 erection 的尖端。 "Why don't we find out if they are working properly?" ${HeU} leans over your dick${(V.PC.belly >= 5000) ? `, ${hisU} 脸蹭着你孕肚的下侧,` : ``}`);
			if (V.PC.balls >= 10) {
				r.push(`然后舔去顺着它柱身流下的前液细流。 "As good as always." Taking your dick to the hilt, ${heU} begins earnestly sucking you off while fondling your overfilled balls. The new sensation quickly overwhelms your control and you release your massive load deep in ${hisU} throat. Like a good assistant, ${heU} 艰难地咽下如洪流般的液体，直到 ${heU} 将你深深含入，足以让精液顺流而下 ${hisU} throat directly. "Now this is the kind of size enhancement I can get behind, not that gel that does nothing for making juicy cum." 心满意足地，你重新躺下，睡到麻醉的余效消退，然后再返回你的生态建筑。`);
			} else {
				r.push(`舔去顺着柱身流下的前列腺液滴。 "As good as always." Taking your dick to the hilt, ${heU} begins earnestly sucking you off while fondling your overfilled balls. The new sensation quickly overwhelms your control and you release a surprisingly large load deep in ${hisU} ${canPenetrateThroat(V.PC) ? `throat` : `mouth`}. 像个好助手一样, ${heU} 大口咽下喷涌而出的液体，确保 ${heU} doesn't spill a drop. "现在这种尺寸增强是我可以支持的，而不是那种对制造多汁的 cum 毫无作用的凝胶。" 心满意足地，你重新躺下，睡到麻醉的余效消退，然后再返回你的生态建筑。`);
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
				r.push(`between your legs.`);
			}
			r.push(`你掀开身上的被子，想看看手术的结果，然后`);
			if (V.PC.boobs >= 1400 && V.PC.belly >= 10000) {
				r.push(`find that not only can you barely see around your breasts, but any attempts to do so are immediately thwarted by your big, pregnant belly. You settle for a position peeking over your tits but around your middle to view the mirror-covered wall across from your bed. Your balls are now closer to the typical size one would expect.`);
			} else if (V.PC.boobs >= 1400) {
				r.push(`find that your enormous breasts make it difficult to get a good look so you settle for the mirror-covered wall across from your bed. Your balls are now closer to the typical size one would expect.`);
			} else if (V.PC.belly >= 10000) {
				r.push(`find that your big, pregnant belly makes it impossible to get a good look at your crotch so you settle for peeking around it at the mirror-covered wall across from your bed. Your balls are now closer to the typical size one would expect.`);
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
			r.push(`testicles. "依然沉甸甸的，我在想，如果没有那些凝胶挡着，它们会不会开始产生更多精液？" ${HeU} 开始摸索你的阴囊，四处探寻睾丸是否有任何异常。 "I know you'你仍然因为移除那凝胶而感到一些疼痛，但请忍受一下。"几分钟的轻柔按摩后，${heU}抬头看着你。"享受按摩吗？" ${heU}问着，用${hisU}只空闲的手戳着你阴茎的尖端。"为什么'我们怎样才能知道它们是否正常运作？" ${HeU} leans over your dick${(V.PC.belly >= 5000) ? `, ${hisU} 脸蹭着你孕肚的下侧,` : ``}`);
			if (V.PC.balls >= 10) {
				r.push(`然后舔去顺着它柱身流下的前液细流。 "As good as always." Taking your dick to the hilt, ${heU} begins earnestly sucking you off while fondling your slightly emptier sack. The new sensation quickly overwhelms your control and you release your massive load deep in ${hisU} throat. Like a good assistant, ${heU} 艰难地咽下如洪流般的液体，直到 ${heU} 将你深深含入，足以让精液顺流而下 ${hisU} throat directly. "你知道，我觉得弄掉那管凝胶确实让你的产量提高了一点。" 心满意足地，你重新躺下，睡到麻醉的余效消退，然后再返回你的生态建筑。`);
			} else {
				r.push(`舔去顺着柱身流下的前列腺液滴。 "As good as always." Taking your dick to the hilt, ${heU} begins earnestly sucking you off while fondling your slightly emptier sack. The new sensation quickly overwhelms your control and you release a large load deep in ${hisU} ${canPenetrateThroat(V.PC) ? `throat` : `mouth`}. 像个好助手一样, ${heU} 大口咽下喷涌而出的液体，确保 ${heU} doesn't spill a drop. "你知道，我觉得弄掉那管凝胶确实让你的产量提高了一点。" 心满意足地，你重新躺下，睡到麻醉的余效消退，然后再返回你的生态建筑。`);
			}
			V.PC.scrotum = V.PC.balls+3;
			break;
		case "ballBigShrinkage":
			r.push(`After a few hours, you awaken in the recovery wing with a distinct soreness and tight feeling between your legs. You pull the covers off of yourself to catch sight of the result of the surgery and`);
			if (V.PC.boobs >= 1400 && V.PC.belly >= 10000) {
				r.push(`find that not only can you barely see around your breasts, but any attempts to do so are immediately thwarted by your big, pregnant belly. You settle for a position peeking over your tits but around your middle to view the mirror-covered wall across from your bed. Your balls are now closer to the typical size one would expect.`);
			} else if (V.PC.boobs >= 1400) {
				r.push(`find that your enormous breasts make it difficult to get a good look so you settle for the mirror-covered wall across from your bed. Your balls are now closer to the typical size one would expect.`);
			} else if (V.PC.belly >= 10000) {
				r.push(`find that your big, pregnant belly makes it impossible to get a good look at your crotch so you settle for peeking around it at the mirror-covered wall across from your bed. Your balls are now closer to the typical size one would expect.`);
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
			r.push(`After a few hours, you awaken in the recovery wing with a distinct soreness between your legs. You pull the covers off of yourself to catch sight of the result of the surgery and`);
			if (V.PC.boobs >= 1400 && V.PC.belly >= 10000) {
				r.push(`find that not only can you barely see around your breasts, but any attempts to do so are immediately thwarted by your big, pregnant belly. You settle for a position peeking over your tits but around your middle to view the mirror-covered wall across from your bed. Your pussy isn't gaping, so that'是个好迹象。你可以'无法进一步判断，直到你好好摸一摸它。`);
			} else if (V.PC.boobs >= 1400) {
				r.push(`find that your enormous breasts make it difficult to get a good look so you settle for the mirror-covered wall across from your bed. Your pussy isn't gaping, so that's a good sign. You can't tell much more until you get a good feel of it.`);
			} else if (V.PC.belly >= 10000) {
				r.push(`find that your big, pregnant belly makes it impossible to get a good look at your crotch so you settle for peeking around it at the mirror-covered wall across from your bed. Your pussy isn't gaping, so that'是个好迹象。你可以'无法进一步判断，直到你好好摸一摸它。`);
			} else {
				r.push(`发现你的小穴比以前紧致了许多。${V.PC.vagina > 0 ? " 但没有处女膜，所以无法冒充处女。" : ""}`);
			}
			if (V.PC.vagina === 0) {
				r.push(` You carefully put a finger into your pussy and notice a barrier before you manage to insert the second knuckle. You try to push a little further and you feel a pressure inside you. Indeed, you are a virgin again and you have a tight vagina, like new.`);
			}
			r.push(`"那么，你喜欢吗？感觉更紧了吗？", asks the surgeon'的助手，将${himselfU}安排在你身边，并用手指轻抚你的阴唇。"感觉到了吗？还是我们需要更进一步？" ${HeU}开始${V.PC.vagina > 0 ?"fingering your new pussy" : "用手指尖拨弄着外阴前庭"}，一边摸索着寻找任何异常，一边同时逗弄你。"我知道你're still a little sore, but bear with it. Plus, I know it must feel good.`);
			if (V.PC.dick !== 0) {
				r.push(`See? He agrees with me," ${heU} 说，用 ${hisU} 的空闲手戳着你 erection 的尖端。 "Shall we see if it's working right?" ${HeU} circles around till ${heU} is between your legs and`);
				if (V.PC.belly >= 10000) {
					r.push(`消失在你孕肚的弧度后面。`);
				} else {
					r.push(`disappears between your thighs.`);
				}
				r.push(`你感到`);
				if (V.PC.balls >= 9) {
					r.push(`${himU} 抬起你胀满的囊袋，让它搁在上面 ${hisU} head`);
				} else {
					r.push(`${hisU} head brush against your sack`);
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
					r.push(`disappears between your thighs.`);
				}
				r.push(`你感到 ${hisU} face brush your inner legs as ${heU} brings ${hisU} 把嘴贴上你的阴部，开始热情地舔弄你。`);
				if (V.PC.vagina === 0) {
					r.push(`${HisU} 长舌探入你的阴道，你感到 ${heU} 有节奏地顶压你新生的处女膜，力度刚好让你能感觉到。`);
				}
				r.push(`${HeU} is quite good at ${hisU} 口交，并迅速让你达到高潮; your new${V.PC.vagina === 0 ? " virgin" : ""} pussy squirting girlcum across ${hisU} 脸上。 ${HeU} rises from your crotch and licks ${hisU} 嘴唇上。 "I always did like the taste of you. Feel free to rest as long as you need before departing.`);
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
		case "reVirgin":
			r.push(`After a few hours, you awaken in the recovery wing with a distinct soreness between your legs. You pull the covers off of yourself to catch sight of the result of the surgery. You spread your legs and push your labia apart to try to see your insides in the ceiling mirror, but your vaginal opening is now too small and the mirror is far away. You carefully put a finger into your pussy and notice a barrier before you manage to insert the second knuckle. You try to push a little further and you feel a pressure inside you. Indeed, you are a virgin again and you have a tight vagina, like new.`);
			r.push(`"那么，你感觉到了吗？感觉很紧吗？", asks the surgeon'的助手，将 ${himselfU} 席地而坐，并用手指轻抚你的阴唇。"可以吗？" ${HeU} 问你，挑逗着你的阴道入口。${HeU} 不'不等你回答，就把 ${hisU} 手指的指尖插了进去，四处摸索着寻找任何异样，同时挑逗着你。 "I know you're still a little sore, but bear with it. Plus, I know it must feel good.`);
			if (V.PC.dick !== 0) {
				r.push(`See? He agrees with me," ${heU} 说着，用……戳了戳你勃起的顶端 ${hisU} free hand. "我们看看它是否正常工作？" ${HeU} circles around till ${heU} is between your legs and`);
				if (V.PC.belly >= 10000) {
					r.push(`消失在你孕肚的弧度后面。`);
				} else {
					r.push(`disappears between your thighs.`);
				}
				r.push(`你感到`);
				if (V.PC.balls >= 9) {
					r.push(`${himU} 抬起你胀满的囊袋，让它搁在上面 ${hisU} head`);
				} else {
					r.push(`${hisU} head brush against your sack`);
				}
				r.push(`as ${heU} brings ${hisU} 把嘴贴上你的阴部，开始热情地舔弄你。 ${HisU} 长舌探入你的阴道，你感到 ${heU} 有节奏地顶压你新生的处女膜，力度刚好让你能感觉到。 ${HeU} is quite good at ${hisU} 口交，并迅速让你达到高潮; 你被冷落已久的阴茎将精液喷洒在你的腹部。 ${HeU} 从你的胯间起身，舔舐你乱喷的精液。 "我一直很喜欢你的味道。离开前尽管休息，想休息多久都行。如果你需要我，或者想要我，我就在附近。" 心满意足之下，你重新躺下，借着麻醉的余效睡去，然后再返回你的生态建筑。`);
			} else {
				r.push(`See? 你那可爱的小阴蒂也同意我的看法," ${heU} 说，用 ${hisU} 空闲的手戳着你偷偷露出的阴蒂尖端。 "Shall we see if it's working right?" ${HeU} circles around till ${heU} is between your legs and`);
				if (V.PC.belly >= 10000) {
					r.push(`消失在你孕肚的弧度后面。`);
				} else {
					r.push(`disappears between your thighs.`);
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
			r.push(`After a few hours, you awaken in the recovery wing with a distinct soreness between your legs. You pull the covers off of yourself to catch sight of the result of the surgery and`);
			if (V.PC.boobs >= 1400) {
				r.push(`find that your enormous breasts make it difficult to get a good look so you settle for the mirror-covered wall across from your bed. Your penis is gone, leaving you with just a vagina. Given the soreness in your lower belly, your prostate and other male reproductive organs have been removed as well. You can't tell much more until you get a good feel of it.`);
			} else {
				r.push(`find your penis and testicles removed, leaving you with just a vagina. Given the soreness in your lower belly, your prostate and other male reproductive organs have been removed as well.`);
			}
			r.push(`"So, how do you feel?", asks the surgeon's assistant, seating ${himselfU} 在你身旁，一只手搭在你的耻骨丘上，让你不适地缩了一下。 "我'你得轻松几天，你的身体需要一些时间来适应没有阴茎的感觉并恢复。在出发前，你可以随意休息，直到你感觉好些。如果你需要，或者想要我，我'll be around." 手术让你筋疲力尽，你重新躺下，趁麻醉的余效睡去，之后再返回你的生态建筑。`);
			break;
		case "herm2male":
			r.push(`After a few hours, you awaken in the recovery wing with a distinct soreness between your legs. You pull the covers off of yourself to catch sight of the result of the surgery and`);
			if (V.PC.boobs >= 1400) {
				r.push(`find that your enormous breasts make it difficult to get a good look so you settle for the mirror-covered wall across from your bed. Your pussy is gone, leaving you with just a cock and balls. Given the soreness in your lower belly, your womb and ovaries are gone too. You can't tell much more until you get a good feel of it.`);
			} else {
				r.push(`find your pussy is gone, leaving you with just a cock and balls. Given the soreness in your lower belly, your womb and ovaries are gone too.`);
			}
			r.push(`"So, how do you feel?", asks the surgeon's assistant, seating ${himselfU} 在你身旁，一只手搭在你的耻骨丘上，让你不适地缩了一下。 "I'd 这几天放轻松些，你的身体需要一段时间才能从手术中恢复。离开前你想休息多久都可以。如果你需要我，或者想要我，我'll be around." 手术让你筋疲力尽，你重新躺下，趁麻醉的余效睡去，之后再返回你的生态建筑。`);
			break;
		case "herm2truefemale":
			r.push(`After a few hours, you awaken in the recovery wing with a distinct soreness between your legs and pain practically all over your body. You pull the covers off of yourself to catch sight of the result of the surgery and`);
			if (V.PC.boobs >= 1400) {
				r.push(`find that your enormous breasts make it difficult to get a good look so you settle for the mirror-covered wall across from your bed. Your penis is gone, leaving you with just a vagina. Given the soreness in your lower belly, your prostate and other male reproductive organs have been removed as well. You can't tell much more until you get a good feel of it. Your body has also undergone large-scale reconstructive surgery; 已经不太可能有人会再把你认作男人了。`);
			} else {
				r.push(`find your penis and testicles removed, leaving you with just a vagina. Given the soreness in your lower belly, your prostate and other male reproductive organs have been removed as well. You can't tell much more until you get a good feel of it, but you're too sore to try. Your body has also undergone large-scale reconstructive surgery; 已经不太可能有人会再把你认作男人了。`);
			}
			r.push(`"So, how do you feel?", asks the surgeon's assistant, seating ${himselfU} beside you. "我'在接下来的一周里，你得悠着点，你的身体需要一些时间来适应没有阴茎的状态，并从所有变化中恢复过来。但如果你觉得这样会让你感觉好一些，你确实是个可爱的女性。在离开之前，如果你想休息，可以休息多久都行。如果你需要我，或者想要我，我'll be around." 手术让你精疲力竭，你躺回去，在剩余的停留期间休养恢复。`);
			break;
		case "herm2truemale":
			r.push(`After a few hours, you awaken in the recovery wing with a distinct soreness between your legs and pain practically all over your body. You pull the covers off of yourself to catch sight of the result of the surgery and find your pussy is gone, leaving you with just a cock and balls. Given the soreness in your lower belly, your womb and ovaries are gone too. You can't tell much more until you get a good feel of it, but you're too sore to try. Your body has also undergone large-scale reconstructive surgery; 已经不太可能有人会再把你认作女人了。 "So, how do you feel?", asks the surgeon's assistant, seating ${himselfU} beside you. "我'本周剩下的时间你最好放松休息，你的身体需要一些时间从所有这些变化中恢复。但如果这能让你好受些，你确实是个英俊的男人。出发前需要休息多久就休息多久。如果你需要我，或者想要我，我'll be around." 手术让你精疲力竭，你躺回去，在剩余的停留期间休养恢复。`);
			break;
		case "male2female":
			r.push(`After a few hours, you awaken in the recovery wing with a distinct soreness between your legs and in your lower belly. You pull the covers off of yourself to catch sight of the result of the surgery and find`);
			if (V.PC.boobs >= 1400) {
				r.push(`that your enormous breasts make it difficult to get a good look, so you settle for the mirror-covered wall across from your bed. Your dick is gone, along with the rest of your male reproductive organs, leaving you with a pussy, a new fertile set of ovaries, and a fresh womb. You can't tell much more until you get a good feel of it, but you're too sore to try.`);
			} else {
				r.push(`your dick is gone, along with the rest of your male reproductive organs, leaving you with a pussy, a new fertile set of ovaries, and a fresh womb. You can't tell much more until you get a good feel of it, but you're too sore to try.`);
			}
			r.push(`"So, how do you feel?", asks the surgeon's assistant, seating ${himselfU} 在你身旁，一只手放在你的肚子上。 "I'd take it easy for the rest of the week, your body is going to take some time to recover from all the changes. Now, this might be uncomfortable, but it would be best to check if your new parts are functioning correctly." ${HeU} circles around until ${heU} is between your legs and disappears between your thighs. You feel face brush your inner legs as ${heU} brings ${hisU} 嘴凑向你新生的阴道，开始热情地舔弄你。 ${HeU} is quite good at ${hisU} 工作，并迅速让你达到高潮，你的新阴道喷出的淫水洒满 ${hisU} 脸上。 ${HeU} rises from your crotch and licks ${hisU} 嘴唇上。 "Your new taste is good too. Feel free to rest as long as you need before departing. If you need, or want, me, I'll be around. Oh! And before you leave, we'会给你开一些避孕药的处方。你不'你不必使用它，但它会为你准备好。" 手术让你精疲力竭，你躺回去，在剩余的停留期间休养恢复。`);
			break;
		case "male2herm":
			r.push(`After a few hours, you awaken in the recovery wing with a distinct soreness between your legs and in your lower belly. You pull the covers off of yourself to catch sight of the result of the surgery and find`);
			if (V.PC.boobs >= 1400) {
				r.push(`that your enormous breasts make it difficult to get a good look so you settle for the mirror-covered wall across from your bed. You see`);
				if (V.PC.balls < 5) {
					r.push(`你的新阴户从睾丸下方探出来。`);
				} else {
					r.push(`你的睾丸大得足以完全遮住你的新阴户。`);
				}
				r.push(`Your lower belly is slightly larger too, likely from your new womb. You can't tell much more until you get a good feel of it, but you're too sore to try.`);
			} else {
				if (V.PC.balls < 5) {
					r.push(`你的新阴户从睾丸下方探出来。`);
				} else {
					r.push(`你的睾丸大得足以完全遮住你的新阴户。`);
				}
				r.push(`Your lower belly is slightly larger too, likely from your new womb. You can't tell much more until you get a good feel of it, but you're too sore to try.`);
			}
			r.push(`"So, how do you feel?", asks the surgeon's assistant, seating ${himselfU} 在你身旁，一只手放在你的肚子上。 "这周剩下的时间我建议你轻松一点，你的身体需要一些时间从所有这些变化中恢复。现在，这可能有点不舒服，但最好检查一下你的新部件是否运作正常。" ${HeU} circles around until ${heU} is between your legs and disappears between your thighs. You feel`);
			if (V.PC.balls >= 9) {
				r.push(`${himU} 抬起你胀满的囊袋，让它搁在上面 ${hisU} head`);
			} else {
				r.push(`${hisU} head brush against your sack`);
			}
			r.push(`as ${heU} brings ${hisU} 嘴凑向你新生的阴道，开始热情地舔弄你。 ${HeU} is quite good at ${hisU} 口交，并迅速让你达到高潮; your new vagina squirting girlcum across ${hisU} 脸，而你被冷落已久的鸡巴把精液喷得满肚子都是。 ${HeU} 从你的胯间起身，舔舐你乱喷的精液。 "我一直很喜欢你的味道，而你的新口味也不错。离开前想休息多久都可以。如果你需要我，或者想要我，我就在附近。哦！还有，在你离开之前，我们会给你开一份避孕药的处方。你不一定要用，但我们会为你准备好。只是尽量不要把你的两半混在一起，除非你想看着自己的肚子一天天大起来，怀上你自己的孩子。" 手术让你精疲力竭，你躺回去，在剩余的停留期间休养恢复。`);
			break;
		case "male2truefemale":
			r.push(`After a few hours, you awaken in the recovery wing with a distinct soreness between your legs and pain practically all over your body. You pull the covers off of yourself to catch sight of the result of the surgery and find`);
			if (V.PC.boobs >= 1400) {
				r.push(`that your enormous breasts make it difficult to get a good look so you settle for the mirror-covered wall across from your bed. Your dick is gone, along with the rest of your male reproductive organs, leaving you with a pussy, a new fertile set of ovaries and a fresh womb. You can'在真正摸清它之前，还说不上更多，但你're too sore to try. Your body has also undergone large-scale reconstructive surgery; 已经不太可能有人会再把你认作男人了。`);
			} else {
				r.push(`your dick is gone, along with the rest of your male reproductive organs, leaving you with a pussy, a new fertile set of ovaries and a fresh womb. You can'在真正摸清它之前，还说不上更多，但你'太酸痛了，没法尝试。`);
				if (V.PC.boobs < 300) {
					r.push(`不过你还是花了一点时间抚摸你那对新长出的C罩杯乳房; they feel nice.`);
				}
				r.push(`你的身体也经历了大规模重建手术; 已经不太可能有人会再把你认作男人了。`);
			}
			r.push(`"那么，你感觉如何？", asks the surgeon'助手，让${himselfU}坐在你身旁，并把手放在你的肚子上。“我'd take it easy for the rest of the week, your body is going to take some time to recover from all the changes. Now, this might be uncomfortable, but it would be best to check if your new parts are functioning correctly." ${HeU} circles around until ${heU} is between your legs and disappears between your thighs. You feel face brush your inner legs as ${heU} brings ${hisU} 嘴凑向你新生的阴道，开始热情地舔弄你。 ${HeU} is quite good at ${hisU} 口交，并迅速让你达到高潮; your new vagina squirting girlcum across ${hisU} 脸上。 ${HeU} rises from your crotch and licks ${hisU} 嘴唇上。 "Your new taste is good too. Feel free to rest as long as you need before departing. If you need, or want, me, I'会在我身边。哦！还有在你离开之前，我们'll write a prescription for some birth control for you. You don'不必使用它，但它'll be there for you." 手术让你精疲力尽，你重新躺下，玩弄着自己的乳房，在余下的停留时间里恢复。`);
			if (V.PC.boobs < 300) {
				V.PC.boobs = 500;
			}
			break;
		case "male2hermfemale":
			r.push(`After a few hours, you awaken in the recovery wing with a distinct soreness between your legs and in your lower belly. You pull the covers off of yourself to catch sight of the result of the surgery and find`);
			if (V.PC.boobs >= 1400) {
				r.push(`that your enormous breasts make it difficult to get a good look so you settle for the mirror-covered wall across from your bed. You see`);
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
				r.push(`Your lower belly is slightly larger too, likely from your new womb. You can't tell much more until you get a good feel of it, but you're too sore to try.`);
				if (V.PC.boobs < 300) {
					r.push(`不过你还是花了一点时间抚摸你那对新长出的C罩杯乳房; they feel nice.`);
				}
				r.push(`你的身体也经历了大规模重建手术; 已经不太可能有人会再把你认作男人了。`);
			}
			r.push(`"So, how do you feel?", asks the surgeon's assistant, seating ${himselfU} 在你身旁，一只手放在你的肚子上。 "I'd take it easy for the rest of the week, your body is going to take some time to recover from all the changes. Now, this might be uncomfortable, but it would be best to check if your new parts are functioning correctly." ${HeU} circles around until ${heU} is between your legs and disappears between your thighs. You feel`);
			if (V.PC.balls >= 9) {
				// FIXME: review this
			} else {
				r.push(`${hisU} head brush against your sack`);
			}
			r.push(`as ${heU} brings ${hisU} 嘴凑向你新生的阴道，开始热情地舔弄你。 ${HeU} is quite good at ${hisU} 口交，并迅速让你达到高潮; your new vagina squirting girlcum across ${hisU} 脸，而你被冷落已久的鸡巴把精液喷得满肚子都是。 ${HeU} 从你的胯间起身，舔舐你乱喷的精液。 "I always did like the taste of you and your new flavor is good too. Feel free to rest as long as you need before departing. If you need, or want, me, I'll be around. Oh! And before you leave, we'会给你开一些避孕药的处方。你不't have to use it, but it'll be there for you. Just try not to mix your two halves, unless you want to watch your middle steadily swell with your own child." 手术让你精疲力尽，你重新躺下，玩弄着自己的乳房，在余下的停留时间里恢复。`);
			if (V.PC.boobs < 300) {
				V.PC.boobs = 500;
			}
			break;
		case "female2male":
			r.push(`After a few hours, you awaken in the recovery wing with a distinct soreness between your legs and in your lower belly. You pull the covers off of yourself to catch sight of the result of the surgery and find`);
			if (V.PC.boobs >= 1400) {
				r.push(`that your enormous breasts make it difficult to get a good look so you settle for the mirror-covered wall across from your bed. Your pussy is gone, replaced with a cock and balls. Given the soreness in your lower belly, your womb and ovaries are gone too. You can't tell much more until you get a good feel of it, but you're too sore to try.`);
			} else {
				r.push(`your pussy is gone, replaced with a cock and balls. Given the soreness in your lower belly, your womb and ovaries are gone too. You can't tell much more until you get a good feel of it, but you're too sore to try.`);
			}
			r.push(`"So, how do you feel?", asks the surgeon's assistant, seating ${himselfU} 在你身旁，一只手放在你的肚子上。 "我这周剩下的时间会轻松一点，你的身体需要一些时间来适应所有这些变化。现在，这可能会有点不舒服，但最好检查一下你的新部件是否正常运作，" ${heU} states, teasing your penis. A lewd moan escapes your lips as you are overcome by the sensation. ${HeU} 他俯身凑向你的阴茎，舔去顶端积聚的那滴前列腺液。 "Tasty." Taking your dick to the hilt, ${heU} begins earnestly sucking you off while fondling your sensitive balls. Within moments you release your first load deep in ${hisU} ${canPenetrateThroat(V.PC) ? `throat` : `mouth`}. 像个好助手一样, ${heU} 起劲地咽了下去，确保一滴都不漏。 "虽然我喜欢你阴道的味道，但这个也不错。在离开之前，你可以随意休息，直到你准备好。如果你需要我，或者想要我，我会在附近。" 手术让你精疲力竭，你躺回去，在剩余的停留期间休养恢复。`);
			break;
		case "female2herm":
			r.push(`After a few hours, you awaken in the recovery wing with a distinct soreness between your legs and in your lower belly. You pull the covers off of yourself to catch sight of the result of the surgery and find`);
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
			r.push(`After a few hours, you awaken in the recovery wing with a distinct soreness in your lower belly. You pull the covers off of yourself to catch sight of the result of the surgery and find`);
			if (V.PC.boobs >= 1400) {
				r.push(`find that your enormous breasts make it difficult to get a good look. Spreading them apart, you find nothing but a pair of small, stitched incisions over your ovaries.`);
			} else {
				r.push(`发现卵巢上方只有一对小小的、缝合过的切口。`);
			}
			r.push(`"Everything went well", says the surgeon's assistant, seating ${himselfU} 在你身旁，用手指描摹着你的阴唇。 "现在要等你第一次来月经，我们才能知道它们是否正常运作。又听到这句话很有趣，对吧？总之，一切都接好了，我相信几周内你就会知道。那么，先来点热身，让你准备好如何？" ${HeU} circles around till ${heU} is between your legs and disappears between your thighs. You feel face brush your inner legs as ${heU} brings ${hisU} 把嘴贴上你的阴部，开始热情地舔弄你。 ${HeU} is quite good at ${hisU} 口交，并迅速让你达到高潮; your pussy squirting girlcum across ${hisU} 脸上。 ${HeU} rises from your crotch and licks ${hisU} 嘴唇上。 "尽管我很想真正检查一下你的生育能力，但我缺少合适的“工具”来做这件事，而且，嗯，我怀疑你不会想让我成为你下一个孩子的父亲……" ${HeU} 面朝地板，随后又转过身来面向你。 "出发前尽管休息，想休息多久都可以。如果你需要我，或者想要我，我就在附近。" 心满意足之下，你重新躺下，借着麻醉的余效睡去，然后再返回你的生态建筑。`);
			break;
		default:
			r.push(`You have surgery. This is a WIP, if you can't tell.`);
	}
	App.Events.addParagraph(frag, r);
	return frag;
};
