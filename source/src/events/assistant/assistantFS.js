App.Events.assistantFS = class assistantFS extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.assistant.fsOptions !== 1,
			() => V.assistant.personality > 0,
			() => V.assistant.appearance !== "normal",
			() => FutureSocieties.HighestDecoration() >= 40
		];
	}

	execute(node) {
		const {
			HeA, HisA,
			heA, hisA, girlA, himA, womanA, himselfA, loliA
		} = getPronouns(assistant.pronouns().main).appendSuffix("一个");
		const arcInfo = new App.Utils.Arcology(V.arcologies[0]);
		let r = [];
		App.Events.drawEventArt(node, "assistant");
		V.assistant.fsOptions = 1;
		r.push(`一天晚上，在漫长的一天性事和生意之后，你正开始想着上床睡觉，这时`);
		switch (V.assistant.appearance) {
			case "monstergirl":
				r.push(`monstrous appearance`);
				break;
			case "shemale":
				r.push(`bimboish appearance`);
				break;
			case "amazon":
				r.push(`muscular appearance`);
				break;
			case "businesswoman":
				r.push(`professional appearance`);
				break;
			case "fairy":
			case "pregnant fairy":
				r.push(`tiny appearance`);
				break;
			case "goddess":
				r.push(`gravid appearance`);
				break;
			case "hypergoddess":
				r.push(`massive appearance`);
				break;
			case "loli":
				r.push(`thin appearance`);
				break;
			case "preggololi":
				r.push(`short, gravid appearance`);
				break;
			case "angel":
				r.push(`angelic appearance`);
				break;
			case "cherub":
				r.push(`fluttering appearance`);
				break;
			case "incubus":
				r.push(`hung appearance`);
				break;
			case "succubus":
				r.push(`sultry appearance`);
				break;
			case "imp":
				r.push(`mischievous appearance`);
				break;
			case "witch":
				r.push(`hatted appearance`);
				break;
			case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
				r.push(`pulsating appearance`);
				break;
			case "schoolgirl":
				r.push(`studently appearance`);
		}
		r.push(`你的个人助理在最近的屏幕上弹了出来。"${properTitle()}！"${HeA} 兴奋地说道，"我想，既然您正在塑造社会本身，我也应该尽自己的一份力，跟随您的步伐！"你依旧睡眼惺忪地盯着，促使 ${himA} 直接说到 ${hisA} 的要点。"我可以调整自己的外表，以便更好地融入您的社会，${properTitle()}——让我来演示一下。"${HeA} 专注地集中了一会儿，然后`);
		switch (V.assistant.appearance) {
			case "monstergirl":
				if (arcInfo.fsActive('FSPaternalist')) {
					r.push(`调整${hisA}的外貌，使其更保守，以符合你关于培育一个教养良好的奴隶种族的愿景。`);
				} else if (arcInfo.fsActive('FSRepopulationFocus')) {
					r.push(`调整${hisA}的外表使其怀孕，以符合你关于所有女性都应怀孕的愿景。`);
				} else if (arcInfo.fsActive('FSRestart')) {
					r.push(`调整${hisA}的外表以体现贞洁。`);
				} else if (arcInfo.fsActive('FSGenderRadicalist')) {
					r.push(`调整${hisA}的外貌，使其更加中性，以符合你认为性别由权力定义的愿景。`);
				} else if (arcInfo.fsActive('FSGenderFundamentalist')) {
					r.push(`调整${hisA}的外表使其相当可爱，以符合你关于保留传统性别角色的愿景。`);
				} else if (arcInfo.fsActive('FSDegradationist')) {
					r.push(`调整${hisA}的外貌，使其相当骇人，以符合你关于奴隶不是人、应被彻底贬低的愿景。`);
				} else if (arcInfo.fsActive('FSBodyPurist')) {
					r.push(`调整${hisA}的外表使其完美无瑕，以符合你关于一个无植入物社会的愿景。`);
				} else if (arcInfo.fsActive('FSTransformationFetishist')) {
					r.push(`${hisA}的乳头开始延伸并变成阴茎状，而蹄子从${hisA}的脚后跟上生长出来，随着${heA}的调整，${himselfA}逐渐适应你所设想的以植入物、改造和修改为中心的社会。`);
				} else if (arcInfo.fsActive('FSYouthPreferentialist')) {
					r.push(`呈现出更年轻的外表，以符合你推崇年轻女性的社会愿景。`);
				} else if (arcInfo.fsActive('FSMaturityPreferentialist')) {
					r.push(`呈现出更成熟的外表，以符合你推崇年长女性的社会愿景。`);
				} else if (arcInfo.fsActive('FSSlimnessEnthusiast')) {
					r.push(`呈现出更纤细、更健美的外表，以符合你对崇尚苗条女性的社会的构想。`);
				} else if (arcInfo.fsActive('FSAssetExpansionist')) {
					r.push(`调整${hisA}的乳房和阴茎的大小，以符合你认为越大越好的愿景。`);
				} else if (arcInfo.fsActive('FSPastoralist')) {
					r.push(`开始从${hisA}的乳头渗出可疑厚实的乳汁，以符合你对奴隶应该被挤奶的愿景。`);
				} else if (arcInfo.fsActive('FSPhysicalIdealist')) {
					r.push(`调整${hisA}的外貌，使其更加肌肉发达，以符合你关于所有奴隶都应高大强壮的愿景。`);
				} else if (arcInfo.fsActive('FSHedonisticDecadence')) {
					r.push(`调整${hisA}的外貌，使其更加圆润松弛，以符合你关于人人都应尽情享受生活的愿景。`);
				} else if (arcInfo.fsActive('FSIntellectualDependency')) {
					r.push(`调整${hisA}的外貌，使其更活泼俏皮，以符合你关于奴隶不应把时间浪费在思考上的构想。`);
				} else if (arcInfo.fsActive('FSSlaveProfessionalism')) {
					r.push(`调整${hisA}的外貌，使其更精致，以符合你关于奴隶应当聪慧而专业的愿景。`);
				} else if (arcInfo.fsActive('FSPetiteAdmiration')) {
					r.push(`调整${hisA}的身高，以符合你认为娇小才性感的审美。`);
				} else if (arcInfo.fsActive('FSStatuesqueGlorification')) {
					r.push(`调整${hisA}的身高，以符合你那个崇尚高个子的社会愿景。`);
				} else if (arcInfo.fsActive('FSChattelReligionist')) {
					r.push(`调整 ${hisA} 的服装，使其看起来像你新宗教的女祭司。`);
				} else if (arcInfo.fsActive('FSRomanRevivalist')) {
					r.push(`调整${hisA}的外貌，使其形似希腊半神女神，以符合你建设新罗马的愿景。`);
				} else if (arcInfo.fsActive('FSNeoImperialist')) {
					r.push(`调整${hisA}的外貌，使其形似异教女皇，以符合你建设新帝国社会的愿景。`);
				} else if (arcInfo.fsActive('FSAztecRevivalist')) {
					r.push(`调整${hisA}的外貌，使其形似阿兹特克女神，以符合你建立新阿兹特克帝国的愿景。`);
				} else if (arcInfo.fsActive('FSEgyptianRevivalist')) {
					r.push(`调整${hisA}的外貌，使其像一位埃及神明，以符合你建立法老新国度的构想。`);
				} else if (arcInfo.fsActive('FSEdoRevivalist')) {
					r.push(`将${hisA}的外貌调整为恶魔模样，以符合你建设新江户日本的愿景。`);
				} else if (arcInfo.fsActive('FSArabianRevivalist')) {
					r.push(`调整${hisA}的外表使其像神灯精灵，以符合你关于建立新苏丹国的愿景。`);
				} else if (arcInfo.fsActive('FSChineseRevivalist')) {
					r.push(`将${hisA}的外貌调整为恶魔模样，以符合你追求天命的愿景。`);
				} else if (arcInfo.fsActive('FSAntebellumRevivalist')) {
					r.push(`调整了 ${hisA} 的外貌，使其形似美国民间传说中各种生物的杂糅，以符合你关于建立一个新南北战争前南方的愿景。`);
				}
				break;
			case "shemale":
				if (arcInfo.fsActive('FSPaternalist')) {
					r.push(`调整${hisA}的外貌，使其更有格调，以符合你关于培育一个教养良好的奴隶种族的愿景。`);
				} else if (arcInfo.fsActive('FSGenderRadicalist')) {
					r.push(`调整 ${hisA} 的阴茎，使其极度详细，以符合你对性别由权力定义的愿景。`);
				} else if (arcInfo.fsActive('FSGenderFundamentalist')) {
					r.push(`开始努力${hisA}，以最佳方式隐藏${hisA}的阴茎，以符合你对维护传统性别角色的愿景。`);
				} else if (arcInfo.fsActive('FSDegradationist')) {
					r.push(`调整${hisA}的外貌，使其看起来滑稽地邪恶，以符合你关于奴隶不是人、应被彻底贬低的愿景。`);
				} else if (arcInfo.fsActive('FSBodyPurist')) {
					r.push(`调整${hisA}的外表使其更自然，以符合你关于一个无植入物社会的愿景。`);
				} else if (arcInfo.fsActive('FSRepopulationFocus')) {
					r.push(`调整${hisA}的外表使其怀孕，以符合你关于所有女性都应怀孕的愿景。`);
				} else if (arcInfo.fsActive('FSRestart')) {
					r.push(`调整${hisA}的外表以体现贞洁。`);
				} else if (arcInfo.fsActive('FSTransformationFetishist')) {
					r.push(`调整 ${himselfA} 使其显得更虚假，以符合你对一个专注于植入物、改造和修饰的社会的愿景。`);
				} else if (arcInfo.fsActive('FSYouthPreferentialist')) {
					r.push(`呈现更加年轻纯真的外貌，以符合你理想中颂扬年轻女士的社会。`);
				} else if (arcInfo.fsActive('FSMaturityPreferentialist')) {
					r.push(`呈现出更成熟的外表，以符合你推崇年长女性的社会愿景。`);
				} else if (arcInfo.fsActive('FSSlimnessEnthusiast')) {
					r.push(`呈现出更纤细、更健美的外表，以符合你对崇尚苗条女性的社会的构想。`);
				} else if (arcInfo.fsActive('FSAssetExpansionist')) {
					r.push(`调整${hisA}的乳房和阴茎的大小，以符合你认为越大越好的愿景。`);
				} else if (arcInfo.fsActive('FSPastoralist')) {
					r.push(`开始分泌乳汁并滴出精液，以符合你对奴隶应该被挤奶的愿景。`);
				} else if (arcInfo.fsActive('FSPhysicalIdealist')) {
					r.push(`调整${hisA}的外貌，使其极其肌肉发达，以符合你关于所有奴隶都应高大强壮的愿景。`);
				} else if (arcInfo.fsActive('FSHedonisticDecadence')) {
					r.push(`调整${hisA}的外貌，使其更加圆润松弛，以符合你关于人人都应尽情享受生活的愿景。`);
				} else if (arcInfo.fsActive('FSIntellectualDependency')) {
					r.push(`调整${hisA}的外貌，使其更活泼俏皮，以符合你关于奴隶不应把时间浪费在思考上的构想。`);
				} else if (arcInfo.fsActive('FSSlaveProfessionalism')) {
					r.push(`调整${hisA}的外貌，使其更精致，以符合你关于奴隶应当聪慧而专业的愿景。`);
				} else if (arcInfo.fsActive('FSPetiteAdmiration')) {
					r.push(`调整${hisA}的身高，以符合你认为娇小才性感的审美。`);
				} else if (arcInfo.fsActive('FSStatuesqueGlorification')) {
					r.push(`调整${hisA}的身高，以符合你那个崇尚高个子的社会愿景。`);
				} else if (arcInfo.fsActive('FSChattelReligionist')) {
					r.push(`调整 ${hisA} 的服装，使其看起来像你新宗教的女祭司。`);
				} else if (arcInfo.fsActive('FSRomanRevivalist')) {
					r.push(`采取罗马式生活方式，以符合你建设新罗马的愿景。`);
				} else if (arcInfo.fsActive('FSNeoImperialist')) {
					r.push(`将${hisA}的服装调整为紧身连体衣，以符合你对新帝国社会的愿景。`);
				} else if (arcInfo.fsActive('FSAztecRevivalist')) {
					r.push(`把${hisA}的服装换成皇家阿兹特克布料，以符合你建立新阿兹特克帝国的愿景。`);
				} else if (arcInfo.fsActive('FSEgyptianRevivalist')) {
					r.push(`将${hisA}的服装调整为埃及服饰，以符合你建立法老新国度的愿景。`);
				} else if (arcInfo.fsActive('FSEdoRevivalist')) {
					r.push(`将${hisA}的服装调整为简短的日式浴袍，以符合你建立新江户日本的愿景。`);
				} else if (arcInfo.fsActive('FSArabianRevivalist')) {
					r.push(`将${hisA}的服装调整得像石油大亨，以符合你建设新苏丹国的愿景。`);
				} else if (arcInfo.fsActive('FSChineseRevivalist')) {
					r.push(`调整${hisA}的外貌，使其身上纹有粗俗的汉字，以符合你追求天命的构想。`);
				} else if (arcInfo.fsActive('FSAntebellumRevivalist')) {
					r.push(`将${hisA}的服装调整为老式贵族服饰，以符合你建立新战前南方社会的愿景。`);
				} else if (arcInfo.fsActive('FSSupremacist')) {
					r.push(`调整${hisA}的外貌，使其看起来更${V.arcologies[0].FSSupremacistRace}，以符合你颂扬优等种族的愿景。`);
				} else if (arcInfo.fsActive('FSSubjugationist')) {
					r.push(`调整${hisA}的外貌，使其看起来更${V.arcologies[0].FSSubjugationistRace}，以符合你征服劣等种族的愿景。`);
				}
				break;
			case "amazon":
				if (arcInfo.fsActive('FSPaternalist')) {
					r.push(`调整${hisA}的外貌，使其更保守，以符合你关于培育一个教养良好的奴隶种族的愿景。`);
				} else if (arcInfo.fsActive('FSGenderRadicalist')) {
					r.push(`调整${hisA}的外貌，使其更加中性，以符合你认为性别由权力定义的愿景。`);
				} else if (arcInfo.fsActive('FSGenderFundamentalist')) {
					r.push(`调整${hisA}的外表使其更具女性气质，以符合你关于保留传统性别角色的愿景。`);
				} else if (arcInfo.fsActive('FSDegradationist')) {
					r.push(`调整${hisA}的外貌，使其看起来充满威胁，以符合你关于奴隶非人且应被彻底贬低的构想。`);
				} else if (arcInfo.fsActive('FSBodyPurist')) {
					r.push(`调整${hisA}的服装，使其更贴近现实，以符合你所设想的无植入体社会。`);
				} else if (arcInfo.fsActive('FSTransformationFetishist')) {
					r.push(`调整 ${himselfA} 使其显得更虚假，以符合你对一个专注于植入物、改造和修饰的社会的愿景。`);
				} else if (arcInfo.fsActive('FSRepopulationFocus')) {
					r.push(`调整${hisA}的外表使其怀孕，以符合你关于所有女性都应怀孕的愿景。`);
				} else if (arcInfo.fsActive('FSRestart')) {
					r.push(`调整${hisA}的外表以体现贞洁。`);
				} else if (arcInfo.fsActive('FSYouthPreferentialist')) {
					r.push(`呈现更加年轻纯真的外貌，以符合你理想中颂扬年轻女士的社会。`);
				} else if (arcInfo.fsActive('FSMaturityPreferentialist')) {
					r.push(`呈现出更成熟的外表，以符合你推崇年长女性的社会愿景。`);
				} else if (arcInfo.fsActive('FSSlimnessEnthusiast')) {
					r.push(`呈现出更纤细但肌肉毫不逊色的外表，以符合你对于一个崇尚婀娜女性的社会的愿景。`);
				} else if (arcInfo.fsActive('FSAssetExpansionist')) {
					r.push(`调整${hisA}的肌肉大小，以符合您越大越好的构想。`);
				} else if (arcInfo.fsActive('FSPastoralist')) {
					r.push(`将${hisA}的服装调整得像奶牛${girlA}，以符合你让奴隶被挤奶的愿景。`);
				} else if (arcInfo.fsActive('FSPhysicalIdealist')) {
					r.push(`调整了 ${hisA} 肌肉的外观，使其线条格外分明，以符合你关于所有奴隶都应高大强壮的愿景。`);
				} else if (arcInfo.fsActive('FSHedonisticDecadence')) {
					r.push(`调整${hisA}的外貌，使其更加圆润松弛，以符合你关于人人都应尽情享受生活的愿景。`);
				} else if (arcInfo.fsActive('FSIntellectualDependency')) {
					r.push(`调整${hisA}的外貌，使其更加直截了当，以符合你关于奴隶不应把时间浪费在思考上的愿景。`);
				} else if (arcInfo.fsActive('FSSlaveProfessionalism')) {
					r.push(`调整${hisA}的外貌，使其更精致，以符合你关于奴隶应当聪慧而专业的愿景。`);
				} else if (arcInfo.fsActive('FSPetiteAdmiration')) {
					r.push(`调整${hisA}的身高，以符合你认为娇小才性感的审美。`);
				} else if (arcInfo.fsActive('FSStatuesqueGlorification')) {
					r.push(`调整${hisA}的身高，以符合你那个崇尚高个子的社会愿景。`);
				} else if (arcInfo.fsActive('FSChattelReligionist')) {
					if (V.arcologies[0].FSChattelReligionistLaw2 === 1) {
						r.push(`调整 ${hisA} 的外表，包括在 ${hisA} 裸体上画上一个神圣的符号。`);
					} else {
						r.push(`调整 ${hisA} 的服装，使其看起来像你新宗教的十字军。`);
					}
				} else if (arcInfo.fsActive('FSRomanRevivalist')) {
					r.push(`将${hisA}的服装调整得像罗马战士，以符合你建设新罗马的愿景。`);
				} else if (arcInfo.fsActive('FSNeoImperialist')) {
					r.push(`将${hisA}的服装调整为一套带有你家族纹章的先进战斗装甲，以符合你对新帝国社会的设想。`);
				} else if (arcInfo.fsActive('FSAztecRevivalist')) {
					r.push(`将${hisA}的装束调整得宛如一名阿兹特克勇士，以契合你重建阿兹特克帝国的愿景。`);
				} else if (arcInfo.fsActive('FSEgyptianRevivalist')) {
					r.push(`调整${hisA}的外貌，使其像埃及人，以符合你建立法老新国度的愿景。`);
				} else if (arcInfo.fsActive('FSEdoRevivalist')) {
					r.push(`将${hisA}的装束调整得宛如一名日本武士，以契合你重建江户时代日本的愿景。`);
				} else if (arcInfo.fsActive('FSArabianRevivalist')) {
					r.push(`将${hisA}的服装调整得像阿拉伯战士，以符合你建设新苏丹国的愿景。`);
				} else if (arcInfo.fsActive('FSChineseRevivalist')) {
					r.push(`将${hisA}的装束调整得宛如一名武僧，以契合你追求天命的愿景。`);
				} else if (arcInfo.fsActive('FSAntebellumRevivalist')) {
					r.push(`将${hisA}的装束调整得宛如一名邦联士兵，以契合你重建战前南方的愿景。`);
				}
				break;
			case "businesswoman":
				if (arcInfo.fsActive('FSPaternalist')) {
					r.push(`调整${hisA}的外貌，使其更保守，以符合你关于培育一个教养良好的奴隶种族的愿景。`);
				} else if (arcInfo.fsActive('FSGenderRadicalist')) {
					r.push(`调整${hisA}的外貌，使其更加中性，以符合你认为性别由权力定义的愿景。`);
				} else if (arcInfo.fsActive('FSGenderFundamentalist')) {
					r.push(`调整${hisA}的外表使其更具女性气质，以符合你关于保留传统性别角色的愿景。`);
				} else if (arcInfo.fsActive('FSDegradationist')) {
					r.push(`调整${hisA}的外貌，使其看起来威仪逼人，以符合你关于奴隶非人且应被彻底贬低的构想。`);
				} else if (arcInfo.fsActive('FSRepopulationFocus')) {
					r.push(`调整${hisA}的外表使其怀孕，以符合你关于所有女性都应怀孕的愿景。`);
				} else if (arcInfo.fsActive('FSRestart')) {
					r.push(`调整${hisA}的外表以体现贞洁。`);
				} else if (arcInfo.fsActive('FSBodyPurist')) {
					r.push(`调整${hisA}的外表使其看起来更自然，以符合你关于一个无植入物社会的愿景。`);
				} else if (arcInfo.fsActive('FSTransformationFetishist')) {
					r.push(`调整${hisA}的乳房，使其成为植入物，以符合你对一个以植入物、改造和修饰为中心的社会的愿景。`);
				} else if (arcInfo.fsActive('FSYouthPreferentialist')) {
					r.push(`呈现出更年轻的外表，以符合你推崇年轻女性的社会愿景。`);
				} else if (arcInfo.fsActive('FSMaturityPreferentialist')) {
					r.push(`呈现出更成熟的外表，以符合你推崇年长女性的社会愿景。`);
				} else if (arcInfo.fsActive('FSSlimnessEnthusiast')) {
					r.push(`呈现出更纤细的外貌，以符合您对崇尚苗条女性的社会的构想。`);
				} else if (arcInfo.fsActive('FSAssetExpansionist')) {
					r.push(`调整${hisA}的乳房大小，直到它们几乎和${heA}一样大，以符合你对更大的更好的愿景。`);
				} else if (arcInfo.fsActive('FSPastoralist')) {
					r.push(`将${hisA}的服装调整为农${girlA}出身的商${womanA}装扮，以符合你关于奴隶应当被挤奶的愿景。`);
				} else if (arcInfo.fsActive('FSPhysicalIdealist')) {
					r.push(`调整了 ${hisA} 的外貌，以展现 ${heA} 锻炼有素，符合你关于所有奴隶都应高大强壮的愿景。`);
				} else if (arcInfo.fsActive('FSHedonisticDecadence')) {
					r.push(`调整${hisA}的外貌，使其更加丰腴但依旧紧绷，以符合你希望人人都能尽情享受生活的愿景。`);
				} else if (arcInfo.fsActive('FSIntellectualDependency')) {
					r.push(`调整${hisA}的外貌，使其更活泼俏皮，以符合你关于奴隶不应把时间浪费在思考上的构想。`);
				} else if (arcInfo.fsActive('FSSlaveProfessionalism')) {
					r.push(`调整${hisA}的外貌，使其更精致，以符合你关于奴隶应当聪慧而专业的愿景。`);
				} else if (arcInfo.fsActive('FSPetiteAdmiration')) {
					r.push(`调整${hisA}的身高，以符合你认为娇小才性感的审美。`);
				} else if (arcInfo.fsActive('FSStatuesqueGlorification')) {
					r.push(`调整${hisA}的身高，以符合你那个崇尚高个子的社会愿景。`);
				} else if (arcInfo.fsActive('FSChattelReligionist')) {
					r.push(`整理${hisA}的服装，以醒目地展示你的新宗教的宗教符号。`);
				} else if (arcInfo.fsActive('FSRomanRevivalist')) {
					r.push(`将${hisA}的装束调整得宛如一位体面的罗马淑女，以契合你重建新罗马的愿景。`);
				} else if (arcInfo.fsActive('FSNeoImperialist')) {
					r.push(`调整${hisA}的服装，使其看起来像旧世界的高级商务${womanA}，以符合你对新帝国社会的愿景。`);
				} else if (arcInfo.fsActive('FSAztecRevivalist')) {
					r.push(`将${hisA}的装束调整得宛如一位阿兹特克女祭司，以契合你重建阿兹特克帝国的愿景。`);
				} else if (arcInfo.fsActive('FSEgyptianRevivalist')) {
					r.push(`调整${hisA}的服装，使其像一位埃及女士，以符合你建立法老新国度的构想。`);
				} else if (arcInfo.fsActive('FSEdoRevivalist')) {
					r.push(`将${hisA}的装束调整得宛如一位日本淑女，以契合你重建江户时代日本的愿景。`);
				} else if (arcInfo.fsActive('FSArabianRevivalist')) {
					r.push(`将${hisA}的装束调整得宛如一位阿拉伯石油女继承人，以契合你建立新苏丹国的愿景。`);
				} else if (arcInfo.fsActive('FSChineseRevivalist')) {
					r.push(`将${hisA}的装束调整得宛如一位中国淑女，以契合你追求天命的愿景。`);
				} else if (arcInfo.fsActive('FSAntebellumRevivalist')) {
					r.push(`将${hisA}的装束调整得宛如一位南方淑女，以契合你重建战前南方的愿景。`);
				} else if (arcInfo.fsActive('FSSupremacist')) {
					r.push(`调整${hisA}的外貌，使其看起来更${V.arcologies[0].FSSupremacistRace}，以符合你颂扬优等种族的愿景。`);
				} else if (arcInfo.fsActive('FSSubjugationist')) {
					r.push(`调整${hisA}的外貌，使其看起来更${V.arcologies[0].FSSubjugationistRace}，以符合你征服劣等种族的愿景。`);
				}
				break;
			case "fairy":
				if (arcInfo.fsActive('FSPaternalist')) {
					r.push(`调整${hisA}的外貌，使其更保守，以符合你关于培育一个教养良好的奴隶种族的愿景。`);
				} else if (arcInfo.fsActive('FSGenderRadicalist')) {
					r.push(`调整${hisA}的外貌，使其更加中性，以符合你认为性别由权力定义的愿景。`);
				} else if (arcInfo.fsActive('FSGenderFundamentalist')) {
					r.push(`调整${hisA}的外表使其更具女性气质，以符合你关于保留传统性别角色的愿景。`);
				} else if (arcInfo.fsActive('FSDegradationist')) {
					r.push(`调整了 ${hisA} 的外貌，使其看起来像个小混混，以符合你关于奴隶不是人、应当被彻底贬低的愿景。`);
				} else if (arcInfo.fsActive('FSRepopulationFocus')) {
					r.push(`把一颗葡萄塞进${hisA}的连衣裙里。`);
				} else if (arcInfo.fsActive('FSBodyPurist')) {
					r.push(`脱光衣服并调低${hisA}的光芒。`);
				} else if (arcInfo.fsActive('FSTransformationFetishist')) {
					r.push(`跳进一罐果冻里。`);
				} else if (arcInfo.fsActive('FSYouthPreferentialist')) {
					r.push(`呈现出更年轻的外表，以符合你推崇年轻女性的社会愿景。`);
				} else if (arcInfo.fsActive('FSMaturityPreferentialist')) {
					r.push(`呈现出更受欺负的外表，以符合你推崇年长女性的社会愿景。`);
				} else if (arcInfo.fsActive('FSSlimnessEnthusiast')) {
					r.push(`呈现出更纤细的外貌，以符合您对崇尚苗条女性的社会的构想。`);
				} else if (arcInfo.fsActive('FSAssetExpansionist')) {
					r.push(`把几颗蓝莓塞进${hisA}的衬衫里。`);
				} else if (arcInfo.fsActive('FSPastoralist')) {
					r.push(`开始泌乳，以符合你对奴隶应该被挤奶的愿景。`);
				} else if (arcInfo.fsActive('FSPhysicalIdealist')) {
					r.push(`调整了 ${hisA} 的外貌，以展现 ${heA} 锻炼有素，符合你关于所有奴隶都应高大强壮的愿景。`);
				} else if (arcInfo.fsActive('FSHedonisticDecadence')) {
					r.push(`调整${hisA}的外貌，使其更加圆润松弛，以符合你关于人人都应尽情享受生活的愿景。`);
				} else if (arcInfo.fsActive('FSIntellectualDependency')) {
					r.push(`调整${hisA}的外貌，使其更活泼俏皮，以符合你关于奴隶不应把时间浪费在思考上的构想。`);
				} else if (arcInfo.fsActive('FSSlaveProfessionalism')) {
					r.push(`调整${hisA}的外貌，使其更精致，以符合你关于奴隶应当聪慧而专业的愿景。`);
				} else if (arcInfo.fsActive('FSPetiteAdmiration')) {
					r.push(`调整${hisA}的身高，以符合你关于矮小也很性感的愿景。${HeA}停顿片刻，重新考虑了一下。`);
				} else if (arcInfo.fsActive('FSStatuesqueGlorification')) {
					r.push(`调整${hisA}的身高，以符合你那个崇尚高个子的社会愿景。`);
				} else if (arcInfo.fsActive('FSChattelReligionist')) {
					r.push(`将${hisA}的服装调整为你的新宗教中暴露的会服，采用美丽的金白配色。`);
				} else if (arcInfo.fsActive('FSRomanRevivalist')) {
					r.push(`将${hisA}的装束调整得宛如一位体面的罗马${girlA}，以契合你重建新罗马的愿景。`);
				} else if (arcInfo.fsActive('FSNeoImperialist')) {
					r.push(`将${hisA}的服装调整为天真无邪的旧世界${girlA}，以符合你建立新帝国社会的愿景。`);
				} else if (arcInfo.fsActive('FSAztecRevivalist')) {
					r.push(`将${hisA}的装束调整得宛如一位阿兹特克${womanA}，以契合你重建阿兹特克帝国的愿景。`);
				} else if (arcInfo.fsActive('FSEgyptianRevivalist')) {
					r.push(`调整${hisA}的服装，使其像一位埃及${girlA}，以符合你建立法老新国度的构想。`);
				} else if (arcInfo.fsActive('FSEdoRevivalist')) {
					r.push(`将${hisA}的装束调整得宛如一位日本${girlA}，以契合你重建江户时代日本的愿景。`);
				} else if (arcInfo.fsActive('FSArabianRevivalist')) {
					r.push(`将${hisA}的服装调整得像阿拉伯${girlA}，以符合你建设新苏丹国的愿景。`);
				} else if (arcInfo.fsActive('FSChineseRevivalist')) {
					r.push(`将${hisA}的装束调整得宛如一位中国${girlA}，以契合你追求天命的愿景。`);
				} else if (arcInfo.fsActive('FSAntebellumRevivalist')) {
					r.push(`将${hisA}的装束调整得宛如一位南方${girlA}，以契合你重建战前南方的愿景。`);
				} else if (arcInfo.fsActive('FSSupremacist')) {
					r.push(`调整${hisA}的外貌，使其看起来更${V.arcologies[0].FSSupremacistRace}，以符合你颂扬优等种族的愿景。`);
				} else if (arcInfo.fsActive('FSSubjugationist')) {
					r.push(`调整${hisA}的外貌，使其看起来更${V.arcologies[0].FSSubjugationistRace}，以符合你征服劣等种族的愿景。`);
				}
				break;
			case "pregnant fairy":
				if (arcInfo.fsActive('FSPaternalist')) {
					r.push(`调整${hisA}的外貌，使其更加保守，尽管${hisA}怀孕，以符合你对培育优良奴隶种族的愿景。`);
				} else if (arcInfo.fsActive('FSGenderRadicalist')) {
					r.push(`尽管${hisA}怀孕，仍调整${hisA}的外貌使其更加中性化，以符合你关于性别由权力定义的构想。`);
				} else if (arcInfo.fsActive('FSGenderFundamentalist')) {
					r.push(`调整${hisA}的外貌，使其更加女性化，以符合你维护传统性别角色的愿景。`);
				} else if (arcInfo.fsActive('FSDegradationist')) {
					r.push(`调整了 ${hisA} 的外貌，使其看起来像个小混混，以符合你关于奴隶不是人、应当被彻底贬低的愿景。`);
				} else if (arcInfo.fsActive('FSRepopulationFocus')) {
					r.push(`进一步撑大${hisA}的孕肚，以符合你认为所有女性都应该怀孕的愿景。`);
				} else if (arcInfo.fsActive('FSRestart')) {
					r.push(`调整${hisA}的外貌以加入贞操约束，然后将${hisA}的手抚过${hisA}的腹部，思索着该如何处理。`);
				} else if (arcInfo.fsActive('FSBodyPurist')) {
					r.push(`脱光衣服并调低${hisA}的光芒。`);
				} else if (arcInfo.fsActive('FSTransformationFetishist')) {
					r.push(`跳进一罐果冻里。`);
				} else if (arcInfo.fsActive('FSYouthPreferentialist')) {
					r.push(`呈现出更年轻的外表，以符合你推崇年轻女性的社会愿景。`);
				} else if (arcInfo.fsActive('FSMaturityPreferentialist')) {
					r.push(`呈现出更受欺负的外表，以符合你推崇年长女性的社会愿景。`);
				} else if (arcInfo.fsActive('FSSlimnessEnthusiast')) {
					r.push(`尽管${hisA}怀孕，仍呈现更苗条的外貌，以符合你理想中颂扬身姿轻盈女士的社会。`);
				} else if (arcInfo.fsActive('FSAssetExpansionist')) {
					r.push(`把几颗蓝莓塞进${hisA}的衬衫里。`);
				} else if (arcInfo.fsActive('FSPastoralist')) {
					r.push(`用额外的乳汁让${hisA}的乳房膨胀，以符合你对奴隶应该被挤奶的想象。`);
				} else if (arcInfo.fsActive('FSPhysicalIdealist')) {
					r.push(`试图伸展，但没能变得更大。`);
				} else if (arcInfo.fsActive('FSHedonisticDecadence')) {
					r.push(`调整${hisA}的外貌，使其更加圆润松弛，以符合你关于人人都应尽情享受生活的愿景。`);
				} else if (arcInfo.fsActive('FSIntellectualDependency')) {
					r.push(`调整${hisA}的外貌，使其更活泼俏皮，以符合你关于奴隶不应把时间浪费在思考上的构想。`);
				} else if (arcInfo.fsActive('FSSlaveProfessionalism')) {
					r.push(`调整${hisA}的外貌，使其更精致，以符合你关于奴隶应当聪慧而专业的愿景。`);
				} else if (arcInfo.fsActive('FSPetiteAdmiration')) {
					r.push(`调整${hisA}的身高，以符合你关于矮小也很性感的愿景。${HeA}停顿片刻，重新考虑了一下。`);
				} else if (arcInfo.fsActive('FSStatuesqueGlorification')) {
					r.push(`调整${hisA}的身高，以符合你那个崇尚高个子的社会愿景。`);
				} else if (arcInfo.fsActive('FSChattelReligionist')) {
					r.push(`将${hisA}的服装调整为你的新宗教中暴露的会服，采用美丽的金白配色。`);
				} else if (arcInfo.fsActive('FSRomanRevivalist')) {
					r.push(`将${hisA}的服装调整得像罗马${girlA}，以符合你建设新罗马的愿景。`);
				} else if (arcInfo.fsActive('FSNeoImperialist')) {
					r.push(`将${hisA}的装束调整得宛如一位旧世界的${girlA}，以契合你对新帝国社会的愿景。`);
				} else if (arcInfo.fsActive('FSAztecRevivalist')) {
					r.push(`将${hisA}的装束调整得宛如一位阿兹特克${womanA}，以契合你重建阿兹特克帝国的愿景。`);
				} else if (arcInfo.fsActive('FSEgyptianRevivalist')) {
					r.push(`调整${hisA}的服装，使其像一位埃及${girlA}，以符合你建立法老新国度的构想。`);
				} else if (arcInfo.fsActive('FSEdoRevivalist')) {
					r.push(`将${hisA}的装束调整得宛如一位日本${girlA}，以契合你重建江户时代日本的愿景。`);
				} else if (arcInfo.fsActive('FSArabianRevivalist')) {
					r.push(`将${hisA}的服装调整得像阿拉伯${girlA}，以符合你建设新苏丹国的愿景。`);
				} else if (arcInfo.fsActive('FSChineseRevivalist')) {
					r.push(`将${hisA}的装束调整得宛如一位中国${girlA}，以契合你追求天命的愿景。`);
				} else if (arcInfo.fsActive('FSAntebellumRevivalist')) {
					r.push(`将${hisA}的装束调整得宛如一位南方${girlA}，以契合你重建战前南方的愿景。`);
				} else if (arcInfo.fsActive('FSSupremacist')) {
					r.push(`调整${hisA}的外貌，使其看起来更${V.arcologies[0].FSSupremacistRace}，以符合你颂扬优等种族的愿景。`);
				} else if (arcInfo.fsActive('FSSubjugationist')) {
					r.push(`调整${hisA}的外貌，使其看起来更${V.arcologies[0].FSSubjugationistRace}，以符合你征服劣等种族的愿景。`);
				}
				break;
			case "goddess":
				if (arcInfo.fsActive('FSPaternalist')) {
					r.push(`调整${hisA}的外貌，使其略微保守，以符合你关于培育一个教养良好的奴隶种族的愿景。`);
				} else if (arcInfo.fsActive('FSGenderRadicalist')) {
					r.push(`调整${hisA}的外貌，使其更加中性化，尽管${hisA}有着孕肚，以符合你将性别定义为权力的愿景。`);
				} else if (arcInfo.fsActive('FSGenderFundamentalist')) {
					r.push(`调整${hisA}的外表使其光彩照人，以符合你关于保留传统性别角色的愿景。`);
				} else if (arcInfo.fsActive('FSDegradationist')) {
					r.push(`调整 ${hisA} 的外观，使其在 ${hisA} 阴蒂、乳头和肚脐处有穿刺，以符合你对奴隶非人类且应被彻底贬低的愿景。`);
				} else if (arcInfo.fsActive('FSBodyPurist')) {
					r.push(`调整${hisA}的外表使其看起来更自然，以符合你关于一个无植入物社会的愿景。`);
				} else if (arcInfo.fsActive('FSRepopulationFocus')) {
					r.push(`调整${hisA}的外貌，使其看起来更有孕相，以符合你关于所有女性都应怀孕的愿景。`);
				} else if (arcInfo.fsActive('FSRestart')) {
					r.push(`调整${hisA}的外貌，加入贞操元素，随后托起${hisA}巨大的肚子，思索该如何处理。`);
				} else if (arcInfo.fsActive('FSTransformationFetishist')) {
					r.push(`调整 ${hisA} 的乳房和臀部的硬度和大小，使其看起来像植入物，以符合你对一个以植入物、改造和修饰为中心的社会的设想。`);
				} else if (arcInfo.fsActive('FSYouthPreferentialist')) {
					r.push(`呈现出更年轻的外表，以符合你推崇年轻女性的社会愿景。`);
				} else if (arcInfo.fsActive('FSMaturityPreferentialist')) {
					r.push(`呈现出更成熟的外表，以符合你推崇年长女性的社会愿景。`);
				} else if (arcInfo.fsActive('FSSlimnessEnthusiast')) {
					r.push(`尽管${hisA}已有身孕，仍摆出轻盈柔美的姿态，以契合你推崇纤柔淑女的社会愿景。`);
				} else if (arcInfo.fsActive('FSAssetExpansionist')) {
					r.push(`调整${hisA}乳房的大小，直到它们几乎遮住了${hisA}怀孕的腹部，以符合你认为越大越好的愿景。`);
				} else if (arcInfo.fsActive('FSPastoralist')) {
					r.push(`从${hisA}膨胀的乳房中喷涌出大量牛奶，以符合你对奴隶应当被挤奶的愿景。`);
				} else if (arcInfo.fsActive('FSPhysicalIdealist')) {
					r.push(`调整${hisA}的外貌，使其尽管有${hisA}的体格，仍显得匀称而健壮，以符合你关于所有奴隶都应高大强壮的设想。`);
				} else if (arcInfo.fsActive('FSHedonisticDecadence')) {
					r.push(`调整了 ${hisA} 的外貌，为其添上一层厚厚的柔软质感，以符合你关于人人都应尽情享受生活的愿景。`);
				} else if (arcInfo.fsActive('FSIntellectualDependency')) {
					r.push(`调整${hisA}的外貌，使其更活泼俏皮，以符合你关于奴隶不应把时间浪费在思考上的构想。`);
				} else if (arcInfo.fsActive('FSSlaveProfessionalism')) {
					r.push(`调整${hisA}的外貌，使其更加精致，以符合你关于奴隶应当聪明且专业的愿景。`);
				} else if (arcInfo.fsActive('FSPetiteAdmiration')) {
					r.push(`调整${hisA}的身高，以符合你认为娇小才性感的审美。`);
				} else if (arcInfo.fsActive('FSStatuesqueGlorification')) {
					r.push(`调整${hisA}的身高，以符合你那个崇尚高个子的社会愿景。`);
				} else if (arcInfo.fsActive('FSChattelReligionist')) {
					r.push(`调整外貌，使之像你所信奉的新宗教中的天使。`);
				} else if (arcInfo.fsActive('FSRomanRevivalist')) {
					r.push(`将${hisA}的服装调整得像罗马女士，以符合你建设新罗马的愿景。`);
				} else if (arcInfo.fsActive('FSNeoImperialist')) {
					r.push(`调整${hisA}的服装，使其看起来像带有你徽记的高科技${womanA}，以符合你对新帝国社会的愿景。`);
				} else if (arcInfo.fsActive('FSAztecRevivalist')) {
					r.push(`将${hisA}的装束调整得宛如一位阿兹特克${womanA}，以契合你重建阿兹特克帝国的愿景。`);
				} else if (arcInfo.fsActive('FSEgyptianRevivalist')) {
					r.push(`调整${hisA}的服装，使其像一位埃及女士，以符合你建立法老新国度的构想。`);
				} else if (arcInfo.fsActive('FSEdoRevivalist')) {
					r.push(`将${hisA}的装束调整得宛如一位日本淑女，以契合你重建江户时代日本的愿景。`);
				} else if (arcInfo.fsActive('FSArabianRevivalist')) {
					r.push(`将${hisA}的服装调整得像阿拉伯女士，以符合你建设新苏丹国的愿景。`);
				} else if (arcInfo.fsActive('FSChineseRevivalist')) {
					r.push(`将${hisA}的装束调整得宛如一位中国淑女，以契合你追求天命的愿景。`);
				} else if (arcInfo.fsActive('FSAntebellumRevivalist')) {
					r.push(`将${hisA}的服装调整为形似美洲女神哥伦比亚，以符合你建立一个南北战争前南方社会的愿景。`);
				} else if (arcInfo.fsActive('FSSupremacist')) {
					r.push(`调整${hisA}的外貌，使其看起来更${V.arcologies[0].FSSupremacistRace}，以符合你颂扬优等种族的愿景。`);
				} else if (arcInfo.fsActive('FSSubjugationist')) {
					r.push(`调整${hisA}的外貌，使其看起来更${V.arcologies[0].FSSubjugationistRace}，以符合你征服劣等种族的愿景。`);
				}
				break;
			case "hypergoddess":
				if (arcInfo.fsActive('FSPaternalist')) {
					r.push(`调整${hisA}的外貌，使其更有格调，以符合你关于培育一个教养良好的奴隶种族的愿景。`);
				} else if (arcInfo.fsActive('FSGenderRadicalist')) {
					r.push(`长出巨大的阴茎和睾丸以配合${hisA}怀孕，以符合你对性别由权力定义的愿景。`);
				} else if (arcInfo.fsActive('FSGenderFundamentalist')) {
					r.push(`调整${hisA}的外貌，使其成为一位母性偶像，以符合你维护传统性别角色的愿景。`);
				} else if (arcInfo.fsActive('FSRepopulationFocus')) {
					r.push(`调整${hisA}的外貌，使其看起来更有孕相，以符合你关于所有女性都应怀孕的愿景。`);
				} else if (arcInfo.fsActive('FSRestart')) {
					r.push(`调整${hisA}的外貌，加入贞操元素，随后托起${hisA}硕大的肚子，思索该如何处理。`);
				} else if (arcInfo.fsActive('FSDegradationist')) {
					r.push(`调整 ${hisA} 的外表，让 ${hisA} 的阴蒂、乳头和肚脐都有穿刺，并在 ${hisA} 的腹部上装满各种铆钉，以符合你对奴隶不是人类，应该彻底被贬低的设想。`);
				} else if (arcInfo.fsActive('FSBodyPurist')) {
					r.push(`调整${hisA}的外表使其看起来更自然，以符合你关于一个无植入物社会的愿景。`);
				} else if (arcInfo.fsActive('FSTransformationFetishist')) {
					r.push(`调整 ${hisA} 的乳房和臀部的硬度和大小，使其看起来像植入物，以符合你对一个以植入物、改造和修饰为中心的社会的设想。`);
				} else if (arcInfo.fsActive('FSYouthPreferentialist')) {
					r.push(`呈现出更年轻的外表，以符合你推崇年轻女性的社会愿景。`);
				} else if (arcInfo.fsActive('FSMaturityPreferentialist')) {
					r.push(`呈现出更成熟的外表，以符合你推崇年长女性的社会愿景。`);
				} else if (arcInfo.fsActive('FSSlimnessEnthusiast')) {
					r.push(`尽管${hisA}已有身孕，仍摆出轻盈柔美的姿态，以契合你推崇纤柔淑女的社会愿景。`);
				} else if (arcInfo.fsActive('FSAssetExpansionist')) {
					r.push(`调整${hisA}乳房的大小，直到它们几乎遮住了${hisA}怀孕的腹部，以符合你认为越大越好的愿景。`);
				} else if (arcInfo.fsActive('FSPastoralist')) {
					r.push(`从${hisA}膨胀的乳房中喷涌出大量牛奶，以符合你对奴隶应当被挤奶的愿景。`);
				} else if (arcInfo.fsActive('FSPhysicalIdealist')) {
					r.push(`调整${hisA}的外貌，使其变得魁梧而肌肉发达，以符合你关于所有奴隶都应高大强壮的构想。`);
				} else if (arcInfo.fsActive('FSHedonisticDecadence')) {
					r.push(`调整了 ${hisA} 的外貌，为其添上一层厚厚的柔软质感，以符合你关于人人都应尽情享受生活的愿景。`);
				} else if (arcInfo.fsActive('FSIntellectualDependency')) {
					r.push(`调整${hisA}的外貌，使其更活泼俏皮，以符合你关于奴隶不应把时间浪费在思考上的构想。`);
				} else if (arcInfo.fsActive('FSSlaveProfessionalism')) {
					r.push(`调整${hisA}的外貌，使其更精致，以符合你关于奴隶应当聪慧而专业的愿景。`);
				} else if (arcInfo.fsActive('FSPetiteAdmiration')) {
					r.push(`调整${hisA}的身高，以符合你认为娇小才性感的审美。`);
				} else if (arcInfo.fsActive('FSStatuesqueGlorification')) {
					r.push(`调整${hisA}的身高，以符合你那个崇尚高个子的社会愿景。`);
				} else if (arcInfo.fsActive('FSChattelReligionist')) {
					r.push(`调整外貌，使之像你所信奉的新宗教中的天使。`);
				} else if (arcInfo.fsActive('FSRomanRevivalist')) {
					r.push(`将${hisA}的服装调整得像罗马女士，以符合你建设新罗马的愿景。`);
				} else if (arcInfo.fsActive('FSNeoImperialist')) {
					r.push(`调整${hisA}的服装，使其看起来像带有你徽记的高科技${womanA}，以符合你对新帝国社会的愿景。`);
				} else if (arcInfo.fsActive('FSAztecRevivalist')) {
					r.push(`将${hisA}的装束调整得宛如一位阿兹特克${womanA}，以契合你重建阿兹特克帝国的愿景。`);
				} else if (arcInfo.fsActive('FSEgyptianRevivalist')) {
					r.push(`调整${hisA}的服装，使其像一位埃及女士，以符合你建立法老新国度的构想。`);
				} else if (arcInfo.fsActive('FSEdoRevivalist')) {
					r.push(`将${hisA}的装束调整得宛如一位日本淑女，以契合你重建江户时代日本的愿景。`);
				} else if (arcInfo.fsActive('FSArabianRevivalist')) {
					r.push(`将${hisA}的服装调整得像阿拉伯女士，以符合你建设新苏丹国的愿景。`);
				} else if (arcInfo.fsActive('FSChineseRevivalist')) {
					r.push(`将${hisA}的装束调整得宛如一位中国淑女，以契合你追求天命的愿景。`);
				} else if (arcInfo.fsActive('FSAntebellumRevivalist')) {
					r.push(`将${hisA}的服装调整得像美洲女神哥伦比亚，以符合你建立新战前南方社会的愿景。`);
				} else if (arcInfo.fsActive('FSSupremacist')) {
					r.push(`调整${hisA}的外貌，使其看起来更${V.arcologies[0].FSSupremacistRace}，以符合你颂扬优等种族的愿景。`);
				} else if (arcInfo.fsActive('FSSubjugationist')) {
					r.push(`调整${hisA}的外貌，使其看起来更${V.arcologies[0].FSSubjugationistRace}，以符合你征服劣等种族的愿景。`);
				}
				break;
			case "loli":
				if (arcInfo.fsActive('FSPaternalist')) {
					r.push(`调整${hisA}的外貌，使其更保守，以符合你关于培育一个教养良好的奴隶种族的愿景。`);
				} else if (arcInfo.fsActive('FSGenderRadicalist')) {
					r.push(`调整${hisA}的外貌，使其更加中性，以符合你认为性别由权力定义的愿景。`);
				} else if (arcInfo.fsActive('FSGenderFundamentalist')) {
					r.push(`调整${hisA}的外表使其更具女性气质，以符合你关于保留传统性别角色的愿景。`);
				} else if (arcInfo.fsActive('FSDegradationist')) {
					r.push(`调整了 ${hisA} 的外貌，使其看起来像个小混混，以符合你关于奴隶不是人、应当被彻底贬低的愿景。`);
				} else if (arcInfo.fsActive('FSRepopulationFocus')) {
					r.push(`调整${hisA}的外表使其怀孕，以符合你关于所有女性都应怀孕的愿景。`);
				} else if (arcInfo.fsActive('FSRestart')) {
					r.push(`调整${hisA}的外表以体现贞洁。`);
				} else if (arcInfo.fsActive('FSBodyPurist')) {
					r.push(`调整${hisA}的外表使其看起来更自然，以符合你关于一个无植入物社会的愿景。`);
				} else if (arcInfo.fsActive('FSTransformationFetishist')) {
					r.push(`将${hisA}的胸部膨胀到滑稽地巨大和圆润，以符合你对一个专注于植入物、改造和修饰的社会的设想。`);
				} else if (arcInfo.fsActive('FSYouthPreferentialist')) {
					r.push(`呈现出更年轻的外表，以符合你推崇年轻女性的社会愿景。`);
				} else if (arcInfo.fsActive('FSMaturityPreferentialist')) {
					r.push(`呈现出更受欺负的外表，以符合你推崇年长女性的社会愿景。`);
				} else if (arcInfo.fsActive('FSSlimnessEnthusiast')) {
					r.push(`呈现出更纤细的外貌，以符合您对崇尚苗条女性的社会的构想。`);
				} else if (arcInfo.fsActive('FSAssetExpansionist')) {
					r.push(`调整${hisA}乳房的大小，直到它们比${hisA}的头还大，以符合你认为越大越好的愿景。`);
				} else if (arcInfo.fsActive('FSPastoralist')) {
					r.push(`开始泌乳，以符合你对奴隶应该被挤奶的愿景。`);
				} else if (arcInfo.fsActive('FSPhysicalIdealist')) {
					r.push(`调整了 ${hisA} 的外貌，以展现 ${heA} 锻炼有素，符合你关于所有奴隶都应高大强壮的愿景。`);
				} else if (arcInfo.fsActive('FSHedonisticDecadence')) {
					r.push(`调整${hisA}的外貌，使其更加圆润松弛，以符合你关于人人都应尽情享受生活的愿景。`);
				} else if (arcInfo.fsActive('FSIntellectualDependency')) {
					r.push(`调整${hisA}的外貌，使其更活泼俏皮，以符合你关于奴隶不应把时间浪费在思考上的构想。`);
				} else if (arcInfo.fsActive('FSSlaveProfessionalism')) {
					r.push(`调整${hisA}的外貌，使其更精致，以符合你关于奴隶应当聪慧而专业的愿景。`);
				} else if (arcInfo.fsActive('FSPetiteAdmiration')) {
					r.push(`调整${hisA}的身高，以符合你认为娇小才性感的审美。`);
				} else if (arcInfo.fsActive('FSStatuesqueGlorification')) {
					r.push(`调整${hisA}的身高，以符合你那个崇尚高个子的社会愿景。`);
				} else if (arcInfo.fsActive('FSChattelReligionist')) {
					r.push(`整理${hisA}的服装，以醒目地展示你的新宗教的宗教符号。`);
				} else if (arcInfo.fsActive('FSRomanRevivalist')) {
					r.push(`将${hisA}的装束调整得宛如一位体面的罗马${girlA}，以契合你重建新罗马的愿景。`);
				} else if (arcInfo.fsActive('FSNeoImperialist')) {
					r.push(`将${hisA}的服装调整为天真无邪的旧世界${girlA}，以符合你建立新帝国社会的愿景。`);
				} else if (arcInfo.fsActive('FSAztecRevivalist')) {
					r.push(`将${hisA}的装束调整得宛如一位阿兹特克${girlA}，以契合你重建阿兹特克帝国的愿景。`);
				} else if (arcInfo.fsActive('FSEgyptianRevivalist')) {
					r.push(`调整${hisA}的服装，使其像一位埃及${girlA}，以符合你建立法老新国度的构想。`);
				} else if (arcInfo.fsActive('FSEdoRevivalist')) {
					r.push(`将${hisA}的装束调整得宛如一位日本${girlA}，以契合你重建江户时代日本的愿景。`);
				} else if (arcInfo.fsActive('FSArabianRevivalist')) {
					r.push(`将${hisA}的服装调整得像阿拉伯${girlA}，以符合你建设新苏丹国的愿景。`);
				} else if (arcInfo.fsActive('FSChineseRevivalist')) {
					r.push(`将${hisA}的装束调整得宛如一位中国${girlA}，以契合你追求天命的愿景。`);
				} else if (arcInfo.fsActive('FSAntebellumRevivalist')) {
					r.push(`将${hisA}的装束调整得宛如一位南方${girlA}，以契合你重建战前南方的愿景。`);
				} else if (arcInfo.fsActive('FSSupremacist')) {
					r.push(`调整${hisA}的外貌，使其看起来更${V.arcologies[0].FSSupremacistRace}，以符合你颂扬优等种族的愿景。`);
				} else if (arcInfo.fsActive('FSSubjugationist')) {
					r.push(`调整${hisA}的外貌，使其看起来更${V.arcologies[0].FSSubjugationistRace}，以符合你征服劣等种族的愿景。`);
				}
				break;
			case "preggololi":
				if (arcInfo.fsActive('FSPaternalist')) {
					r.push(`调整${hisA}的外貌，使其更加保守，尽管${hisA}怀孕，以符合你对培育优良奴隶种族的愿景。`);
				} else if (arcInfo.fsActive('FSGenderRadicalist')) {
					r.push(`尽管${hisA}怀孕，仍调整${hisA}的外貌使其更加中性化，以符合你关于性别由权力定义的构想。`);
				} else if (arcInfo.fsActive('FSGenderFundamentalist')) {
					r.push(`调整${hisA}的外貌，使其更加女性化，以符合你维护传统性别角色的愿景。`);
				} else if (arcInfo.fsActive('FSDegradationist')) {
					r.push(`调整了 ${hisA} 的外貌，使其看起来像个小混混，以符合你关于奴隶不是人、应当被彻底贬低的愿景。`);
				} else if (arcInfo.fsActive('FSRepopulationFocus')) {
					r.push(`进一步撑大${hisA}的孕肚，以符合你认为所有女性都应该怀孕的愿景。`);
				} else if (arcInfo.fsActive('FSRestart')) {
					r.push(`调整${hisA}的外貌以加入贞操约束，然后将${hisA}的手抚过${hisA}的腹部，思索着该如何处理。`);
				} else if (arcInfo.fsActive('FSBodyPurist')) {
					r.push(`调整${hisA}的外表使其看起来更自然，以符合你关于一个无植入物社会的愿景。`);
				} else if (arcInfo.fsActive('FSTransformationFetishist')) {
					r.push(`将${hisA}的胸部膨胀到滑稽地巨大和圆润，以符合你对一个专注于植入物、改造和修饰的社会的设想。`);
				} else if (arcInfo.fsActive('FSYouthPreferentialist')) {
					r.push(`呈现出更年轻的外表，以符合你推崇年轻女性的社会愿景。`);
				} else if (arcInfo.fsActive('FSMaturityPreferentialist')) {
					r.push(`呈现出更受欺负的外表，以符合你推崇年长女性的社会愿景。`);
				} else if (arcInfo.fsActive('FSSlimnessEnthusiast')) {
					r.push(`尽管${hisA}怀孕，仍呈现更苗条的外貌，以符合你理想中颂扬身姿轻盈女士的社会。`);
				} else if (arcInfo.fsActive('FSAssetExpansionist')) {
					r.push(`调整${hisA}乳房的大小，直到它们比${hisA}的头还大，以符合你认为越大越好的愿景。`);
				} else if (arcInfo.fsActive('FSPastoralist')) {
					r.push(`用额外的乳汁让${hisA}的乳房膨胀，以符合你对奴隶应该被挤奶的想象。`);
				} else if (arcInfo.fsActive('FSPhysicalIdealist')) {
					r.push(`调整了 ${hisA} 的外貌，以展现 ${heA} 锻炼有素，符合你关于所有奴隶都应高大强壮的愿景。`);
				} else if (arcInfo.fsActive('FSHedonisticDecadence')) {
					r.push(`调整${hisA}的外貌，使其更加圆润松弛，以符合你关于人人都应尽情享受生活的愿景。`);
				} else if (arcInfo.fsActive('FSIntellectualDependency')) {
					r.push(`调整${hisA}的外貌，使其更活泼俏皮，以符合你关于奴隶不应把时间浪费在思考上的构想。`);
				} else if (arcInfo.fsActive('FSSlaveProfessionalism')) {
					r.push(`调整${hisA}的外貌，使其更精致，以符合你关于奴隶应当聪慧而专业的愿景。`);
				} else if (arcInfo.fsActive('FSPetiteAdmiration')) {
					r.push(`调整${hisA}的身高，以符合你认为娇小才性感的审美。`);
				} else if (arcInfo.fsActive('FSStatuesqueGlorification')) {
					r.push(`调整${hisA}的身高，以符合你那个崇尚高个子的社会愿景。`);
				} else if (arcInfo.fsActive('FSChattelReligionist')) {
					r.push(`整理${hisA}的服装，以醒目地展示你的新宗教的宗教符号。`);
				} else if (arcInfo.fsActive('FSRomanRevivalist')) {
					r.push(`将${hisA}的服装调整得像罗马${girlA}，以符合你建设新罗马的愿景。`);
				} else if (arcInfo.fsActive('FSNeoImperialist')) {
					r.push(`将${hisA}的装束调整得宛如一位旧世界的${girlA}，以契合你对新帝国社会的愿景。`);
				} else if (arcInfo.fsActive('FSAztecRevivalist')) {
					r.push(`将${hisA}的装束调整得宛如一位阿兹特克${girlA}，以契合你重建阿兹特克帝国的愿景。`);
				} else if (arcInfo.fsActive('FSEgyptianRevivalist')) {
					r.push(`调整${hisA}的服装，使其像一位埃及${girlA}，以符合你建立法老新国度的构想。`);
				} else if (arcInfo.fsActive('FSEdoRevivalist')) {
					r.push(`将${hisA}的装束调整得宛如一位日本${girlA}，以契合你重建江户时代日本的愿景。`);
				} else if (arcInfo.fsActive('FSArabianRevivalist')) {
					r.push(`将${hisA}的服装调整得像阿拉伯${girlA}，以符合你建设新苏丹国的愿景。`);
				} else if (arcInfo.fsActive('FSChineseRevivalist')) {
					r.push(`将${hisA}的装束调整得宛如一位中国${girlA}，以契合你追求天命的愿景。`);
				} else if (arcInfo.fsActive('FSAntebellumRevivalist')) {
					r.push(`将${hisA}的装束调整得宛如一位南方${girlA}，以契合你重建战前南方的愿景。`);
				} else if (arcInfo.fsActive('FSSupremacist')) {
					r.push(`调整${hisA}的外貌，使其看起来更${V.arcologies[0].FSSupremacistRace}，以符合你颂扬优等种族的愿景。`);
				} else if (arcInfo.fsActive('FSSubjugationist')) {
					r.push(`调整${hisA}的外貌，使其看起来更${V.arcologies[0].FSSubjugationistRace}，以符合你征服劣等种族的愿景。`);
				}
				break;
			case "angel":
				if (arcInfo.fsActive('FSPaternalist')) {
					r.push(`调整${hisA}的外表，使其包括一条保守的裙子和一件精致衬衫，并为${hisA}的翅膀留出开口，以符合你心中对有教养奴隶族群的设想。`);
				} else if (arcInfo.fsActive('FSGenderRadicalist')) {
					r.push(`调整${hisA}的外貌，使其更加中性，以符合你认为性别由权力定义的愿景。`);
				} else if (arcInfo.fsActive('FSGenderFundamentalist')) {
					r.push(`调整${hisA}的外貌，使其更加女性化，以符合你维护传统性别角色的愿景。`);
				} else if (arcInfo.fsActive('FSDegradationist')) {
					r.push(`调整${hisA}的外貌，加入黑色羽毛、口红和眼线，以符合你关于奴隶不是人、应当被彻底贬低的设想。`);
				} else if (arcInfo.fsActive('FSRepopulationFocus')) {
					r.push(`使 ${hisA} 的腹部鼓成足月妊娠。${HeA} 对 ${heA} 刚才做的事脸红喘息，并迅速将其复原。`);
				} else if (arcInfo.fsActive('FSRestart')) {
					r.push(`调整 ${hisA} 的外貌，使其更加完美无瑕。`);
				} else if (arcInfo.fsActive('FSBodyPurist')) {
					r.push(`调整${hisA}的外貌，使其看起来更加自然，以符合你建设无植入物社会的愿景。`);
				} else if (arcInfo.fsActive('FSTransformationFetishist')) {
					r.push(`将${hisA}的胸部膨胀到滑稽地巨大和圆润，以符合你对一个专注于植入物、改造和修饰的社会的设想。`);
				} else if (arcInfo.fsActive('FSYouthPreferentialist')) {
					r.push(`呈现出更年轻的外表，以符合你推崇年轻女性的社会愿景。`);
				} else if (arcInfo.fsActive('FSMaturityPreferentialist')) {
					r.push(`呈现出更成熟的外表，以符合你推崇年长女性的社会愿景。`);
				} else if (arcInfo.fsActive('FSSlimnessEnthusiast')) {
					r.push(`呈现出更纤细的外貌，以符合您对崇尚苗条女性的社会的构想。`);
				} else if (arcInfo.fsActive('FSAssetExpansionist')) {
					r.push(`调整 ${hisA} 的乳房大小，直到它们比 ${hisA} 的头还大，以符合你“越大越好”的观念。${HeA} 尝试起飞但最终放弃了。`);
				} else if (arcInfo.fsActive('FSPastoralist')) {
					r.push(`让${hisA}的乳房充满乳汁，以符合你对奴隶应该被挤奶的想象。`);
				} else if (arcInfo.fsActive('FSPhysicalIdealist')) {
					r.push(`调整${hisA}的外貌，使其略微结实，以符合你关于所有奴隶都应高大强壮的愿景。`);
				} else if (arcInfo.fsActive('FSHedonisticDecadence')) {
					r.push(`调整${hisA}的外貌，使其略微丰满一些，以符合你关于每个人都应尽情享受生活的构想。`);
				} else if (arcInfo.fsActive('FSIntellectualDependency')) {
					r.push(`调整${hisA}的外貌，使其更活泼俏皮，以符合你关于奴隶不应把时间浪费在思考上的构想。`);
				} else if (arcInfo.fsActive('FSSlaveProfessionalism')) {
					r.push(`调整${hisA}的外貌，使其更加精致，以符合你关于奴隶应当聪明且专业的愿景。`);
				} else if (arcInfo.fsActive('FSPetiteAdmiration')) {
					r.push(`调整${hisA}的身高，以符合你认为娇小才性感的审美。`);
				} else if (arcInfo.fsActive('FSStatuesqueGlorification')) {
					r.push(`调整${hisA}的身高，以符合你那个崇尚高个子的社会愿景。`);
				} else if (arcInfo.fsActive('FSChattelReligionist')) {
					r.push(`整理${hisA}的服装，以醒目地展示你的新宗教的宗教符号。`);
				} else if (arcInfo.fsActive('FSRomanRevivalist')) {
					r.push(`将${hisA}的服装调整得像罗马${womanA}，以符合你建设新罗马的愿景。`);
				} else if (arcInfo.fsActive('FSNeoImperialist')) {
					r.push(`调整${hisA}的服装，使其看起来像带有你徽记的高科技${womanA}，以符合你对新帝国社会的愿景。`);
				} else if (arcInfo.fsActive('FSAztecRevivalist')) {
					r.push(`将${hisA}的装束调整得宛如一位阿兹特克女祭司，以契合你重建阿兹特克帝国的愿景。`);
				} else if (arcInfo.fsActive('FSEgyptianRevivalist')) {
					r.push(`调整${hisA}的服装，使其像一位埃及${womanA}，以符合你建立法老新国度的构想。`);
				} else if (arcInfo.fsActive('FSEdoRevivalist')) {
					r.push(`将${hisA}的装束调整得宛如一位日本${womanA}，以契合你重建江户时代日本的愿景。`);
				} else if (arcInfo.fsActive('FSArabianRevivalist')) {
					r.push(`将${hisA}的服装调整得像阿拉伯${womanA}，以符合你建设新苏丹国的愿景。`);
				} else if (arcInfo.fsActive('FSChineseRevivalist')) {
					r.push(`将${hisA}的装束调整得宛如一位中国${womanA}，以契合你追求天命的愿景。`);
				} else if (arcInfo.fsActive('FSAntebellumRevivalist')) {
					r.push(`将${hisA}的装束调整得宛如一位南方${womanA}，以契合你重建战前南方的愿景。`);
				} else if (arcInfo.fsActive('FSSupremacist')) {
					r.push(`调整${hisA}的外貌，使其看起来更${V.arcologies[0].FSSupremacistRace}，以符合你颂扬优等种族的愿景。`);
				} else if (arcInfo.fsActive('FSSubjugationist')) {
					r.push(`调整${hisA}的外貌，使其看起来更${V.arcologies[0].FSSubjugationistRace}，以符合你征服劣等种族的愿景。`);
				}
				break;
			case "cherub":
				if (arcInfo.fsActive('FSPaternalist')) {
					r.push(`调整${hisA}的外貌，使其更加端庄得体，以符合你关于培育教养良好的奴隶种族的构想。`);
				} else if (arcInfo.fsActive('FSGenderRadicalist')) {
					r.push(`调整${hisA}的外貌，使其更加中性，以符合你认为性别由权力定义的愿景。`);
				} else if (arcInfo.fsActive('FSGenderFundamentalist')) {
					r.push(`调整${hisA}的外貌，使其更女性化、更可爱，以符合你维护传统性别角色的愿景。`);
				} else if (arcInfo.fsActive('FSDegradationist')) {
					r.push(`把${hisA}的羽毛染黑，以符合你的观念：奴隶不是人，应该被彻底贬低。`);
				} else if (arcInfo.fsActive('FSRepopulationFocus')) {
					r.push(`调整${hisA}的外表使其怀孕，以符合你关于所有女性都应怀孕的愿景。`);
				} else if (arcInfo.fsActive('FSRestart')) {
					r.push(`调整${hisA}的外表以体现贞洁。`);
				} else if (arcInfo.fsActive('FSBodyPurist')) {
					r.push(`调整了 ${hisA} 的外貌，使其看起来更自然，配上雀斑和完美的牙齿，以符合你关于无植入物社会的愿景。`);
				} else if (arcInfo.fsActive('FSTransformationFetishist')) {
					r.push(`调整${hisA}的乳房，使其看起来像植入物，以符合你对一个以植入物、改造和修饰为中心的社会的愿景。`);
				} else if (arcInfo.fsActive('FSYouthPreferentialist')) {
					r.push(`采取更可爱、更加天真的态度，以契合你所设想的颂扬年轻女士的社会愿景。`);
				} else if (arcInfo.fsActive('FSMaturityPreferentialist')) {
					r.push(`调整${hisA}的外表使其看起来更年长，以符合你关于一个颂扬年长女性的社会的愿景。`);
				} else if (arcInfo.fsActive('FSSlimnessEnthusiast')) {
					r.push(`采取更苗条的外貌，以符合你关于社会崇尚轻盈女性的愿景。${HeA}四处飘动，享受着${hisA}更轻的体重。`);
				} else if (arcInfo.fsActive('FSAssetExpansionist')) {
					r.push(`调整${hisA}的乳房大小，直到${heA}因它们的重量而摔倒在地，以符合你对更大的更好的愿景。`);
				} else if (arcInfo.fsActive('FSPastoralist')) {
					r.push(`开始泌乳，以符合你对奴隶应该被挤奶的愿景。`);
				} else if (arcInfo.fsActive('FSPhysicalIdealist')) {
					r.push(`调整${hisA}的外貌，使其看起来肌肉发达，以符合你关于所有奴隶都应高大强壮的愿景。`);
				} else if (arcInfo.fsActive('FSHedonisticDecadence')) {
					r.push(`调整${hisA}的外貌，使其更加圆润松弛，以符合你关于人人都应尽情享受生活的愿景。`);
				} else if (arcInfo.fsActive('FSIntellectualDependency')) {
					r.push(`调整${hisA}的外貌，使其更活泼俏皮，以符合你关于奴隶不应把时间浪费在思考上的构想。`);
				} else if (arcInfo.fsActive('FSSlaveProfessionalism')) {
					r.push(`调整${hisA}的外貌，使其更精致，以符合你关于奴隶应当聪慧而专业的愿景。`);
				} else if (arcInfo.fsActive('FSPetiteAdmiration')) {
					r.push(`调整${hisA}的身高，以符合你认为娇小才性感的审美。`);
				} else if (arcInfo.fsActive('FSStatuesqueGlorification')) {
					r.push(`调整${hisA}的身高，以符合你那个崇尚高个子的社会愿景。`);
				} else if (arcInfo.fsActive('FSChattelReligionist')) {
					r.push(`整理${hisA}的服装，以醒目地展示你的新宗教的宗教符号。`);
				} else if (arcInfo.fsActive('FSRomanRevivalist')) {
					r.push(`将${hisA}的服装调整得像罗马${womanA}，以符合你建设新罗马的愿景。`);
				} else if (arcInfo.fsActive('FSNeoImperialist')) {
					r.push(`调整${hisA}的服装，使其看起来像带有你徽记的高科技${womanA}，以符合你对新帝国社会的愿景。`);
				} else if (arcInfo.fsActive('FSAztecRevivalist')) {
					r.push(`将${hisA}的装束调整得宛如一位阿兹特克女祭司，以契合你重建阿兹特克帝国的愿景。`);
				} else if (arcInfo.fsActive('FSEgyptianRevivalist')) {
					r.push(`调整${hisA}的服装，使其像一位埃及${womanA}，以符合你建立法老新国度的构想。`);
				} else if (arcInfo.fsActive('FSEdoRevivalist')) {
					r.push(`将${hisA}的装束调整得宛如一位日本${womanA}，以契合你重建江户时代日本的愿景。`);
				} else if (arcInfo.fsActive('FSArabianRevivalist')) {
					r.push(`将${hisA}的服装调整得像阿拉伯${womanA}，以符合你建设新苏丹国的愿景。`);
				} else if (arcInfo.fsActive('FSChineseRevivalist')) {
					r.push(`将${hisA}的装束调整得宛如一位中国${womanA}，以契合你追求天命的愿景。`);
				} else if (arcInfo.fsActive('FSAntebellumRevivalist')) {
					r.push(`将${hisA}的装束调整得宛如一位南方${womanA}，以契合你重建战前南方的愿景。`);
				} else if (arcInfo.fsActive('FSSupremacist')) {
					r.push(`调整${hisA}的外貌，使其看起来更${V.arcologies[0].FSSupremacistRace}，以符合你颂扬优等种族的愿景。`);
				} else if (arcInfo.fsActive('FSSubjugationist')) {
					r.push(`调整${hisA}的外貌，使其看起来更${V.arcologies[0].FSSubjugationistRace}，以符合你征服劣等种族的愿景。`);
				}
				break;
			case "incubus":
				if (arcInfo.fsActive('FSPaternalist')) {
					r.push(`调整 ${hisA} 的外表，使其更加端庄得体，以符合你心中关于教养良好的奴隶种族的愿景。${HisA} 的裤子裆部鼓得相当明显。`);
				} else if (arcInfo.fsActive('FSGenderRadicalist')) {
					r.push(`增大 ${hisA} 的阴茎和睾丸，以符合你对性别由权力定义的想象。`);
				} else if (arcInfo.fsActive('FSGenderFundamentalist')) {
					r.push(`尽管${hisA}有着巨大的阳具，仍调整${hisA}的外貌使其更具女性气质，以符合你维护传统性别角色的构想。`);
				} else if (arcInfo.fsActive('FSDegradationist')) {
					r.push(`调整${hisA}的阴茎，让一条雅各布的梯子穿刺沿着其长度延伸，以符合你对奴隶不是人类、应被彻底贬低的愿景。`);
				} else if (arcInfo.fsActive('FSRepopulationFocus')) {
					r.push(`将 ${hisA} 的外表调整为怀孕状态，以符合您认为所有女性都应该怀孕的愿景。${HeA} 挠了挠 ${hisA} 的头发，而 ${hisA} 勃起的阴茎顶在 ${hisA} 的腹部下方。`);
				} else if (arcInfo.fsActive('FSRestart')) {
					r.push(`调整 ${hisA} 的外貌，使其更加英俊。`);
				} else if (arcInfo.fsActive('FSBodyPurist')) {
					r.push(`调整 ${hisA} 的外观，使其看起来更自然，甚至将 ${hisA} 的阴茎缩小到更合理的长度，以符合你对无植入物社会的愿景。`);
				} else if (arcInfo.fsActive('FSTransformationFetishist')) {
					r.push(`调整 ${hisA} 的阴茎，使其异常地长，以符合你对一个专注于植入物、改造和修改的社会的愿景。`);
				} else if (arcInfo.fsActive('FSYouthPreferentialist')) {
					r.push(`调整${hisA}的外表使其看起来更年轻，以符合你关于一个颂扬年轻女性的社会的愿景。`);
				} else if (arcInfo.fsActive('FSMaturityPreferentialist')) {
					r.push(`调整${hisA}的外表使其看起来更年长，以符合你关于一个颂扬年长女性的社会的愿景。`);
				} else if (arcInfo.fsActive('FSSlimnessEnthusiast')) {
					r.push(`呈现出更纤细的外貌，以符合您对崇尚苗条女性的社会的构想。`);
				} else if (arcInfo.fsActive('FSAssetExpansionist')) {
					r.push(`调整 ${hisA} 的阴茎和睾丸的大小，直到它们接触到地面，以符合你“越大越好”的愿景。`);
				} else if (arcInfo.fsActive('FSPastoralist')) {
					r.push(`增大${hisA}的睾丸和${hisA}的精液产量，以符合你对奴隶应被榨取的愿景。`);
				} else if (arcInfo.fsActive('FSPhysicalIdealist')) {
					r.push(`调整${hisA}的外貌，使其看起来肌肉发达，以符合你关于所有奴隶都应高大强壮的愿景。`);
				} else if (arcInfo.fsActive('FSHedonisticDecadence')) {
					r.push(`调整${hisA}的外貌，使其更加圆润松弛，以符合你关于人人都应尽情享受生活的愿景。`);
				} else if (arcInfo.fsActive('FSIntellectualDependency')) {
					r.push(`调整${hisA}的外貌，使其更活泼俏皮，以符合你关于奴隶不应把时间浪费在思考上的构想。`);
				} else if (arcInfo.fsActive('FSSlaveProfessionalism')) {
					r.push(`调整${hisA}的外貌，使其更精致，以符合你关于奴隶应当聪慧而专业的愿景。`);
				} else if (arcInfo.fsActive('FSPetiteAdmiration')) {
					r.push(`调整${hisA}的身高，以符合你认为娇小才性感的审美。`);
				} else if (arcInfo.fsActive('FSStatuesqueGlorification')) {
					r.push(`调整${hisA}的身高，以符合你那个崇尚高个子的社会愿景。`);
				} else if (arcInfo.fsActive('FSChattelReligionist')) {
					r.push(`整理${hisA}的服装，以醒目地展示你的新宗教的宗教符号。`);
				} else if (arcInfo.fsActive('FSRomanRevivalist')) {
					r.push(`调整 ${hisA} 的服装，使其看起来像一个罗马 ${womanA}，尽管 ${hisA} 的阴茎，以符合你对重建新罗马的愿景。`);
				} else if (arcInfo.fsActive('FSNeoImperialist')) {
					r.push(`调整${hisA}的服装，使其看起来像一个高科技的旧世界${womanA}，尽管有${hisA}的阴茎，以符合你对新帝国社会的愿景。`);
				} else if (arcInfo.fsActive('FSAztecRevivalist')) {
					r.push(`调整${hisA}的服装，使其看起来像一个阿兹特克 ${womanA}，尽管有${hisA}的阴茎，以符合你建设新阿兹特克帝国的愿景。`);
				} else if (arcInfo.fsActive('FSEgyptianRevivalist')) {
					r.push(`调整${hisA}的服装，使其看起来像一个埃及的${womanA}，尽管有${hisA}的阴茎，以符合你对建立一个新法老之地的愿景。`);
				} else if (arcInfo.fsActive('FSEdoRevivalist')) {
					r.push(`调整${hisA}的服装，使其看起来像一个日本 ${womanA}，尽管有${hisA}的阴茎，以符合你建设新江户日本的愿景。`);
				} else if (arcInfo.fsActive('FSArabianRevivalist')) {
					r.push(`调整 ${hisA} 的服装，使其看起来像一个阿拉伯 ${womanA}，尽管 ${hisA} 的阴茎，以符合你对重建新苏丹国的愿景。`);
				} else if (arcInfo.fsActive('FSChineseRevivalist')) {
					r.push(`调整${hisA}的服装，使其看起来像一个中国 ${womanA}，尽管有${hisA}的阴茎，以符合你追求天命的愿景。`);
				} else if (arcInfo.fsActive('FSAntebellumRevivalist')) {
					r.push(`调整${hisA}的服装，使其看起来像一个南方 ${womanA}，尽管有${hisA}的阴茎，以符合你建设新南北战争前南方的愿景。`);
				} else if (arcInfo.fsActive('FSSupremacist')) {
					r.push(`调整${hisA}的外貌，使其看起来更${V.arcologies[0].FSSupremacistRace}，以符合你颂扬优等种族的愿景。`);
				} else if (arcInfo.fsActive('FSSubjugationist')) {
					r.push(`调整${hisA}的外貌，使其看起来更${V.arcologies[0].FSSubjugationistRace}，以符合你征服劣等种族的愿景。`);
				}
				break;
			case "succubus":
				if (arcInfo.fsActive('FSPaternalist')) {
					r.push(`调整${hisA}的外貌，使其更端庄，以符合你的品味。`);
				} else if (arcInfo.fsActive('FSGenderRadicalist')) {
					r.push(`调整 ${hisA}的外表以专注于肛门，以符合你的品味`);
				} else if (arcInfo.fsActive('FSGenderFundamentalist')) {
					r.push(`调整${hisA}的外貌，使其更加女性化，以迎合你的品味。`);
				} else if (arcInfo.fsActive('FSDegradationist')) {
					r.push(`一无所获。“这件事我需要再想想。”`);
				} else if (arcInfo.fsActive('FSRepopulationFocus')) {
					r.push(`让 ${hisA} 的腹部因怀孕而隆起，以符合你的口味。`);
				} else if (arcInfo.fsActive('FSRestart')) {
					r.push(`调整${hisA}的外貌，使其美艳动人，以符合你的品味。`);
				} else if (arcInfo.fsActive('FSBodyPurist')) {
					r.push(`调整${hisA}的外貌，使其看起来更自然，以符合你的品味。`);
				} else if (arcInfo.fsActive('FSTransformationFetishist')) {
					r.push(`用明显的植入物填满${hisA}的乳房、臀部和嘴唇，以符合你的喜好。`);
				} else if (arcInfo.fsActive('FSYouthPreferentialist')) {
					r.push(`展现出更年轻、更有活力的外貌，以符合你的品味。`);
				} else if (arcInfo.fsActive('FSMaturityPreferentialist')) {
					r.push(`展现出更成熟、更有经验的外貌，以符合你的品味。`);
				} else if (arcInfo.fsActive('FSSlimnessEnthusiast')) {
					r.push(`采用更苗条的外表来迎合你的品味。`);
				} else if (arcInfo.fsActive('FSAssetExpansionist')) {
					r.push(`将 ${hisA} 的乳房和臀部膨胀成符合你口味的形状。`);
				} else if (arcInfo.fsActive('FSPastoralist')) {
					r.push(`开始泌乳，然后长出一对额外的乳房以符合你的喜好。`);
				} else if (arcInfo.fsActive('FSPhysicalIdealist')) {
					r.push(`因增加的肌肉而膨胀，以符合你的口味。`);
				} else if (arcInfo.fsActive('FSHedonisticDecadence')) {
					r.push(`变得柔软而曲线优美，恰到好处地符合你关于每个人都应尽情享受生活的愿景。`);
				} else if (arcInfo.fsActive('FSIntellectualDependency')) {
					r.push(`调整${hisA}的外貌，使其更活泼俏皮，以符合你关于奴隶不应把时间浪费在思考上的构想。`);
				} else if (arcInfo.fsActive('FSSlaveProfessionalism')) {
					r.push(`调整${hisA}的外貌，使其更精致，以符合你关于奴隶应当聪慧而专业的愿景。`);
				} else if (arcInfo.fsActive('FSPetiteAdmiration')) {
					r.push(`调整${hisA}的身高，以符合你认为娇小才性感的审美。`);
				} else if (arcInfo.fsActive('FSStatuesqueGlorification')) {
					r.push(`调整${hisA}的身高，以符合你那个崇尚高个子的社会愿景。`);
				} else if (arcInfo.fsActive('FSChattelReligionist')) {
					r.push(`整理${hisA}的服装，以醒目地展示你的新宗教的宗教符号。`);
				} else if (arcInfo.fsActive('FSRomanRevivalist')) {
					r.push(`调整${hisA}的服装，使其像一位得体的罗马上层贵妇，以符合你建立新罗马的构想。`);
				} else if (arcInfo.fsActive('FSNeoImperialist')) {
					r.push(`将${hisA}的服装调整为类似旧世界高级${womanA}的样式，并饰有你的纹章，以符合你对新帝国社会的构想。`);
				} else if (arcInfo.fsActive('FSAztecRevivalist')) {
					r.push(`将${hisA}的装束调整得宛如一位阿兹特克${womanA}，以契合你重建阿兹特克帝国的愿景。`);
				} else if (arcInfo.fsActive('FSEgyptianRevivalist')) {
					r.push(`调整${hisA}的服装，使其看起来像一位上身赤裸的埃及女士，以符合你建立法老新国度的愿景。`);
				} else if (arcInfo.fsActive('FSEdoRevivalist')) {
					r.push(`将${hisA}的服装调整成传统日本女性的样式，以符合你建立新江户日本的愿景。`);
				} else if (arcInfo.fsActive('FSArabianRevivalist')) {
					r.push(`将${hisA}的服装调整得像阿拉伯女士，以符合你建设新苏丹国的愿景。`);
				} else if (arcInfo.fsActive('FSChineseRevivalist')) {
					r.push(`将${hisA}的装束调整得宛如一位中国淑女，以契合你追求天命的愿景。`);
				} else if (arcInfo.fsActive('FSAntebellumRevivalist')) {
					r.push(`将${hisA}的装束调整得宛如一位南方淑女，以契合你重建战前南方的愿景。`);
				} else if (arcInfo.fsActive('FSSupremacist')) {
					r.push(`调整${hisA}的外貌，使其看起来更${V.arcologies[0].FSSupremacistRace}，以符合你颂扬优等种族的愿景。`);
				} else if (arcInfo.fsActive('FSSubjugationist')) {
					r.push(`调整${hisA}的外貌，使其看起来更${V.arcologies[0].FSSubjugationistRace}，以符合你征服劣等种族的愿景。`);
				}
				break;
			case "imp":
				if (arcInfo.fsActive('FSPaternalist')) {
					r.push(`调整${hisA}的外貌，使其更加端庄得体，以符合你关于培育教养良好的奴隶种族的构想。`);
				} else if (arcInfo.fsActive('FSGenderRadicalist')) {
					r.push(`调整${hisA}的外貌，使其更加中性，以符合你认为性别由权力定义的愿景。`);
				} else if (arcInfo.fsActive('FSGenderFundamentalist')) {
					r.push(`调整${hisA}的外貌，使其更女性化、更可爱，以符合你维护传统性别角色的愿景。`);
				} else if (arcInfo.fsActive('FSDegradationist')) {
					r.push(`停顿片刻，随后在${hisA}的身体各处添上穿孔，以符合你关于奴隶不是人、应当被彻底贬低的观念。`);
				} else if (arcInfo.fsActive('FSRepopulationFocus')) {
					r.push(`调整${hisA}的外表使其怀孕，以符合你关于所有女性都应怀孕的愿景。`);
				} else if (arcInfo.fsActive('FSRestart')) {
					r.push(`调整${hisA}的外表以体现贞洁。`);
				} else if (arcInfo.fsActive('FSBodyPurist')) {
					r.push(`调整${hisA}的外表使其看起来更自然，以符合你关于一个无植入物社会的愿景。`);
				} else if (arcInfo.fsActive('FSTransformationFetishist')) {
					r.push(`调整${hisA}的乳房，使其看起来像植入物，以符合你对一个以植入物、改造和修饰为中心的社会的愿景。`);
				} else if (arcInfo.fsActive('FSYouthPreferentialist')) {
					r.push(`调整${hisA}的外表使其看起来更年轻，以符合你关于一个颂扬年轻女性的社会的愿景。`);
				} else if (arcInfo.fsActive('FSMaturityPreferentialist')) {
					r.push(`调整${hisA}的外表使其看起来更年长，以符合你关于一个颂扬年长女性的社会的愿景。`);
				} else if (arcInfo.fsActive('FSSlimnessEnthusiast')) {
					r.push(`采取更苗条的外貌，以符合你关于社会崇尚轻盈女性的愿景。${HeA}四处飘动，享受着${hisA}更轻的体重。`);
				} else if (arcInfo.fsActive('FSAssetExpansionist')) {
					r.push(`调整${hisA}的乳房大小，直到${heA}因它们的重量而摔倒在地，以符合你对更大的更好的愿景。`);
				} else if (arcInfo.fsActive('FSPastoralist')) {
					r.push(`开始泌乳，以符合你对奴隶应该被挤奶的愿景。`);
				} else if (arcInfo.fsActive('FSPhysicalIdealist')) {
					r.push(`调整${hisA}的外貌，使其看起来肌肉发达，以符合你关于所有奴隶都应高大强壮的愿景。`);
				} else if (arcInfo.fsActive('FSHedonisticDecadence')) {
					r.push(`调整${hisA}的外貌，使其更加圆润松弛，以符合你关于人人都应尽情享受生活的愿景。`);
				} else if (arcInfo.fsActive('FSIntellectualDependency')) {
					r.push(`调整${hisA}的外貌，使其更活泼俏皮，以符合你关于奴隶不应把时间浪费在思考上的构想。`);
				} else if (arcInfo.fsActive('FSSlaveProfessionalism')) {
					r.push(`调整${hisA}的外貌，使其更精致，以符合你关于奴隶应当聪慧而专业的愿景。`);
				} else if (arcInfo.fsActive('FSPetiteAdmiration')) {
					r.push(`调整${hisA}的身高，以符合你认为娇小才性感的审美。`);
				} else if (arcInfo.fsActive('FSStatuesqueGlorification')) {
					r.push(`调整${hisA}的身高，以符合你那个崇尚高个子的社会愿景。`);
				} else if (arcInfo.fsActive('FSChattelReligionist')) {
					r.push(`整理${hisA}的服装，以醒目地展示你的新宗教的宗教符号。`);
				} else if (arcInfo.fsActive('FSRomanRevivalist')) {
					r.push(`将${hisA}的服装调整得像罗马${womanA}，以符合你建设新罗马的愿景。`);
				} else if (arcInfo.fsActive('FSNeoImperialist')) {
					r.push(`调整${hisA}的服装，使其看起来像带有你徽记的高科技${womanA}，以符合你对新帝国社会的愿景。`);
				} else if (arcInfo.fsActive('FSAztecRevivalist')) {
					r.push(`将${hisA}的装束调整得宛如一位阿兹特克${womanA}，以契合你重建阿兹特克帝国的愿景。`);
				} else if (arcInfo.fsActive('FSEgyptianRevivalist')) {
					r.push(`调整${hisA}的服装，使其像一位埃及${womanA}，以符合你建立法老新国度的构想。`);
				} else if (arcInfo.fsActive('FSEdoRevivalist')) {
					r.push(`将${hisA}的装束调整得宛如一位日本${womanA}，以契合你重建江户时代日本的愿景。`);
				} else if (arcInfo.fsActive('FSArabianRevivalist')) {
					r.push(`将${hisA}的服装调整得像阿拉伯${womanA}，以符合你建设新苏丹国的愿景。`);
				} else if (arcInfo.fsActive('FSChineseRevivalist')) {
					r.push(`将${hisA}的装束调整得宛如一位中国${womanA}，以契合你追求天命的愿景。`);
				} else if (arcInfo.fsActive('FSAntebellumRevivalist')) {
					r.push(`将${hisA}的装束调整得宛如一位南方${womanA}，以契合你重建战前南方的愿景。`);
				} else if (arcInfo.fsActive('FSSupremacist')) {
					r.push(`调整${hisA}的外貌，使其看起来更${V.arcologies[0].FSSupremacistRace}，以符合你颂扬优等种族的愿景。`);
				} else if (arcInfo.fsActive('FSSubjugationist')) {
					r.push(`调整${hisA}的外貌，使其看起来更${V.arcologies[0].FSSubjugationistRace}，以符合你征服劣等种族的愿景。`);
				}
				break;
			case "witch":
				if (arcInfo.fsActive('FSPaternalist')) {
					r.push(`施放了一个咒语，让自己看起来更加端庄得体；${hisA}的乳头、阴蒂和肛门都消失了。如果你看起来光滑，就无法显得粗俗了。`);
				} else if (arcInfo.fsActive('FSGenderRadicalist')) {
					r.push(`施放了一个咒语，让自己看起来更加中性；${hisA}下体的剧烈疼痛引起了${hisA}对${hisA}新出现的勃起阴茎的注意。`);
				} else if (arcInfo.fsActive('FSGenderFundamentalist')) {
					r.push(`施放一个咒语以显得更女性化；${hisA}的臀部变宽，${hisA}的乳房膨胀，而${hisA}的子宫则充满着成熟的卵子。`);
				} else if (arcInfo.fsActive('FSDegradationist')) {
					r.push(`施咒让自己显得更加离经叛道；${hisA}身体的每一寸表面都布满纹身。`);
				} else if (arcInfo.fsActive('FSRepopulationFocus')) {
					r.push(`施法召唤孩子；${hisA}的子宫膨胀到极限，`);
					if (V.seeHyperPreg === 1) {
						r.push(`使${hisA}的身体显得渺小，并因蠕动的幼体而不祥地鼓胀。`);
					} else {
						r.push(`撞得 ${himA} 失去平衡，并把 ${himA} 压在地板上，承受着 ${hisA} 八个婴儿的重量。`);
					}
				} else if (arcInfo.fsActive('FSRestart')) {
					r.push(`施放避孕咒语； ${hisA} 的阴道消失了。`);
				} else if (arcInfo.fsActive('FSBodyPurist')) {
					r.push(`casts a purifying spell; 起初什么也没发生。 ${hisA} robes, above ${hisA} lower belly, steadily becomes transparent. Moments later, ${hisA} 皮肤也加入其中，露出藏在里面的一个未启动的震动蛋 ${hisA} 小穴。 ${V.assistant.name} 尴尬地尖叫一声，匆匆跑出画面。`);
				} else if (arcInfo.fsActive('FSTransformationFetishist')) {
					r.push(`casts a spell to inflate ${hisA} breasts; they rapidly swell, along with ${hisA} ass, belly, thighs and lips until ${heA} 看起来像个充气过度的充气娃娃。 ${HeA} 费力地抬起一条橡胶般的手臂去 ${hisA} O形嘴唇，然后放弃并弹回原位; ${heA} 真的是个充气性爱娃娃！`);
				} else if (arcInfo.fsActive('FSYouthPreferentialist')) {
					r.push(`施放法术让自己显得更年轻；`);
					if (V.minimumSlaveAge === 3) {
						r.push(`${heA} 迅速缩小，直到${heA}难以站立。${HeA} 已经退化成了一个幼儿！`);
					} else if (V.minimumSlaveAge <= 7) {
						r.push(`${heA} 迅速缩小，直到 ${heA} 仅仅只有 ${heightToEitherUnit(120)} 那么高。${HeA} 已经变成了一个 ${loliA}！`);
					} else if (V.minimumSlaveAge <= 13) {
						r.push(`${heA}迅速缩小，直到${heA}只有${heightToEitherUnit(150)}那么高。${HeA}已经变回了一个稚嫩少年！`);
					} else {
						r.push(`岁月从${himA}身上褪去，直到${heA}看起来又像刚成年般青春焕发。法术竟然真的生效了？`);
					}
				} else if (arcInfo.fsActive('FSMaturityPreferentialist')) {
					r.push(`施了一个让自己显得更年长的法术；${hisA}手中出现一根手杖，${hisA}的背弯了下去，迫使${himA}向前驼背。${HeA}变成了一个性感老奶奶！`);
				} else if (arcInfo.fsActive('FSSlimnessEnthusiast')) {
					r.push(`施放法术以减轻${himselfA}的体重；${hisA}腰间的赘肉依然还在，但${hisA}双脚已离开地面，${heA}开始向上飘起。`);
				} else if (arcInfo.fsActive('FSAssetExpansionist')) {
					r.push(`施法让${hisA}的乳房和臀部变大；它们迅速膨胀成巨大的一团，继续增长直到${heA}被${hisA}自己的体重压在下面。`);
				} else if (arcInfo.fsActive('FSPastoralist')) {
					r.push(`对${hisA}施展法术，使其拥有巨大的乳白色乳房；它们开始生长并渗出乳汁，但很快被一群七胞胎姐妹加入，使${himA}难以支撑${hisA}共九个巨大的乳房。`);
				} else if (arcInfo.fsActive('FSPhysicalIdealist')) {
					r.push(`施法让${himA}变强；${hisA}的肌肉不断生长，直到${heA}肌肉紧绷到${heA}几乎无法动弹。`);
				} else if (arcInfo.fsActive('FSHedonisticDecadence')) {
					r.push(`施放法术让${himA}变得柔软可人；${hisA}的身体因脂肪增加而膨胀，直到${heA}几乎无法动弹。`);
				} else if (arcInfo.fsActive('FSIntellectualDependency')) {
					r.push(`施咒把${himA}变成无脑辣妹；${heA}没有进一步反应。`);
				} else if (arcInfo.fsActive('FSSlaveProfessionalism')) {
					r.push(`施放法术提高${hisA}的智力；${hisA}的脸涨得通红，蒸汽从${hisA}的耳朵里喷出。`);
				} else if (arcInfo.fsActive('FSPetiteAdmiration')) {
					r.push(`施放一个咒语让身体变小；大部分 ${hisA} 的身体都缩小了，只剩下一对乳房可见。`);
				} else if (arcInfo.fsActive('FSStatuesqueGlorification')) {
					r.push(`施放法术长高；${hisA}的胳膊和腿不断伸展、伸展。`);
				} else if (arcInfo.fsActive('FSChattelReligionist')) {
					r.push(`施法用您新宗教的宗教符号装饰${hisA}的服装。${HeA}成功召出了这些符号，但代价是${hisA}的其他衣服。`);
				} else if (arcInfo.fsActive('FSRomanRevivalist')) {
					r.push(`施咒让${himselfA}看起来像罗马人；可在你看来，${heA}更像希腊人。`);
				} else if (arcInfo.fsActive('FSNeoImperialist')) {
					r.push(`施法让${himselfA}看起来像上层帝国人；不过说实话，${heA}看起来更像街头兜售的萨满。`);
				} else if (arcInfo.fsActive('FSAztecRevivalist')) {
					r.push(`施咒让${himselfA}看起来像阿兹特克人；${heA}则呈现出完美的征服者外貌。`);
				} else if (arcInfo.fsActive('FSEgyptianRevivalist')) {
					r.push(`施放法术让${himselfA}看起来像埃及人；绷带迅速缠上${himA}，同时一具石棺出现在${himA}周围。`);
				} else if (arcInfo.fsActive('FSEdoRevivalist')) {
					r.push(`施法让 ${himselfA} 看起来像日本人；${heA} 则成功变成了一个笨蛋外国人。`);
				} else if (arcInfo.fsActive('FSArabianRevivalist')) {
					r.push(`施放法术让${himselfA}看起来像阿拉伯人；${heA}成功让${himselfA}看起来像个想当阿拉伯公主的人。`);
				} else if (arcInfo.fsActive('FSChineseRevivalist')) {
					r.push(`施法让${himselfA}看起来像中国人；${heA}成功将${hisA}长袍的材质换成上等丝绸。`);
				} else if (arcInfo.fsActive('FSAntebellumRevivalist')) {
					r.push(`施放法术让${himselfA}显得像南方人；${heA}成功变成了战前南方贵族的夸张漫画形象。`);
				} else if (arcInfo.fsActive('FSSupremacist')) {
					r.push(`casts a spell to look more ${V.arcologies[0].FSSupremacistRace}; ${heA} 做得太过头了，结果看起来像夸张过度的 ${V.arcologies[0].FSSupremacistRace} stereotype.`);
				} else if (arcInfo.fsActive('FSSubjugationist')) {
					r.push(`casts a spell to look more ${V.arcologies[0].FSSubjugationistRace}; ${heA} 做得太过火了，结果看起来像是过度夸张的 ${V.arcologies[0].FSSubjugationistRace} stereotype.`);
				}
				break;
			case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
				if (arcInfo.fsActive('FSPaternalist')) {
					r.push(`调整${hisA}的外貌，使其显得保守，以符合你培养一个教养良好的奴隶种族的愿景。`);
				} else if (arcInfo.fsActive('FSGenderRadicalist')) {
					r.push(`调整${hisA}的外表使其变得中性化，以符合你关于性别由权力定义的愿景。`);
				} else if (arcInfo.fsActive('FSGenderFundamentalist')) {
					r.push(`调整${hisA}的外表使其更具女性气质，以符合你维护传统性别角色的愿景。`);
				} else if (arcInfo.fsActive('FSDegradationist')) {
					r.push(`调整了 ${hisA} 的外貌，加上形状怪异的肉质感穿孔，以符合你关于奴隶不是人、应当被彻底贬低的愿景。`);
				} else if (arcInfo.fsActive('FSRepopulationFocus')) {
					r.push(`让${hisA}的腹部隆起，看起来像怀孕一样，以符合你认为所有子宫都应被填满的愿景。`);
				} else if (arcInfo.fsActive('FSRestart')) {
					r.push(`将${hisA}的外貌调整得异常完美无瑕。`);
				} else if (arcInfo.fsActive('FSBodyPurist')) {
					r.push(`调整${hisA}的外表使其看起来有几分自然，以符合你关于一个无植入物社会的愿景。`);
				} else if (arcInfo.fsActive('FSTransformationFetishist')) {
					r.push(`将${hisA}的乳房膨胀到滑稽地巨大，圆润且不安地晃动着，以符合你对一个专注于植入、改造和修改的社会的设想。`);
				} else if (arcInfo.fsActive('FSYouthPreferentialist')) {
					r.push(`呈现出年轻的外貌，以符合您对崇尚年轻女性的社会的构想。`);
				} else if (arcInfo.fsActive('FSMaturityPreferentialist')) {
					r.push(`呈现出成熟的外貌，以符合您对崇尚年长女性的社会的构想。`);
				} else if (arcInfo.fsActive('FSSlimnessEnthusiast')) {
					r.push(`呈现出更纤细的外貌，以符合您对崇尚苗条女性的社会的构想。`);
				} else if (arcInfo.fsActive('FSAssetExpansionist')) {
					r.push(`隆起 ${hisA} 胸部，直到它们比 ${hisA} 头还要大，并且以一种奇怪的方式移动，以符合你“越大越好”的愿景。`);
				} else if (arcInfo.fsActive('FSPastoralist')) {
					r.push(`开始分泌一种奇怪的液体，以符合你对奴隶应该被挤奶的想象。`);
				} else if (arcInfo.fsActive('FSPhysicalIdealist')) {
					r.push(`调整${hisA}的外貌，使其壮硕得离谱，以符合你关于所有奴隶都应高大强壮的愿景。`);
				} else if (arcInfo.fsActive('FSHedonisticDecadence')) {
					r.push(`调整${hisA}的外貌，使其异常肥胖，以符合你关于每个人都应尽情享受生活的愿景。`);
				} else if (arcInfo.fsActive('FSIntellectualDependency')) {
					r.push(`采用更加放荡的外表，以符合你认为奴隶不应该浪费时间思考的愿景。`);
				} else if (arcInfo.fsActive('FSSlaveProfessionalism')) {
					r.push(`调整${hisA}的外貌，使其更精致，以符合你关于奴隶应当聪慧而专业的愿景。`);
				} else if (arcInfo.fsActive('FSPetiteAdmiration')) {
					r.push(`调整${hisA}的身高，以符合你认为娇小才性感的审美。`);
				} else if (arcInfo.fsActive('FSStatuesqueGlorification')) {
					r.push(`调整${hisA}的身高，以符合你那个崇尚高个子的社会愿景。`);
				} else if (arcInfo.fsActive('FSChattelReligionist')) {
					r.push(`整理${hisA}的服装，以醒目地展示你的新宗教的宗教符号。`);
				} else if (arcInfo.fsActive('FSRomanRevivalist')) {
					r.push(`将${hisA}的体型调整为罗马式${womanA}，以符合你关于建立新罗马的愿景。`);
				} else if (arcInfo.fsActive('FSNeoImperialist')) {
					r.push(`调整${hisA}的服装，使其看起来像带有你徽记的高科技${womanA}，以符合你对新帝国社会的愿景。`);
				} else if (arcInfo.fsActive('FSAztecRevivalist')) {
					r.push(`将${hisA}的装束调整得宛如一位阿兹特克${womanA}，以契合你重建阿兹特克帝国的愿景。`);
				} else if (arcInfo.fsActive('FSEgyptianRevivalist')) {
					r.push(`将${hisA}的形态调整为埃及${womanA}，以符合你建立法老新国度的愿景。`);
				} else if (arcInfo.fsActive('FSEdoRevivalist')) {
					r.push(`将${hisA}的形态调整为日本${womanA}，以符合你建设新江户日本的愿景。`);
				} else if (arcInfo.fsActive('FSArabianRevivalist')) {
					r.push(`将${hisA}的体型调整为阿拉伯式${womanA}，以符合你关于建立新苏丹国的愿景。`);
				} else if (arcInfo.fsActive('FSChineseRevivalist')) {
					r.push(`将${hisA}的形态调整为中国${womanA}，以符合你追求天命的愿景。`);
				} else if (arcInfo.fsActive('FSAntebellumRevivalist')) {
					r.push(`将${hisA}的形态调整为南方${womanA}，以符合你建设新战前南方的愿景。`);
				} else if (arcInfo.fsActive('FSSupremacist')) {
					r.push(`调整${hisA}的外貌，使其看起来更${V.arcologies[0].FSSupremacistRace}，以符合你颂扬优等种族的愿景。`);
				} else if (arcInfo.fsActive('FSSubjugationist')) {
					r.push(`调整${hisA}的外貌，使其看起来更${V.arcologies[0].FSSubjugationistRace}，以符合你征服劣等种族的愿景。`);
				}
				break;
			case "schoolgirl":
				if (arcInfo.fsActive('FSPaternalist')) {
					r.push(`调整${hisA}的外貌，使其更加端庄得体，以符合你关于培育教养良好的奴隶种族的构想。`);
				} else if (arcInfo.fsActive('FSGenderRadicalist')) {
					r.push(`调整${hisA}的外貌，使其更加中性，以符合你认为性别由权力定义的愿景。`);
				} else if (arcInfo.fsActive('FSGenderFundamentalist')) {
					r.push(`调整${hisA}的外貌，使其更女性化、更可爱，以符合你维护传统性别角色的愿景。`);
				} else if (arcInfo.fsActive('FSDegradationist')) {
					r.push(`调整${hisA}的服装，以展示${hisA}的胸部和阴部，以符合你对奴隶不是人类，应被彻底贬低的愿景。`);
				} else if (arcInfo.fsActive('FSRepopulationFocus')) {
					r.push(`调整${hisA}的外表使其怀孕，以符合你关于所有女性都应怀孕的愿景。`);
				} else if (arcInfo.fsActive('FSRestart')) {
					r.push(`调整${hisA}的外表以体现贞洁。`);
				} else if (arcInfo.fsActive('FSBodyPurist')) {
					r.push(`调整了 ${hisA} 的外貌，使其看起来更自然，配上雀斑和完美的牙齿，以符合你关于无植入物社会的愿景。`);
				} else if (arcInfo.fsActive('FSTransformationFetishist')) {
					r.push(`调整${hisA}的乳房，使其看起来像植入物，以符合你对一个以植入物、改造和修饰为中心的社会的愿景。`);
				} else if (arcInfo.fsActive('FSYouthPreferentialist')) {
					r.push(`采取更加害羞纯真的态度，以符合你理想中颂扬年轻女士的社会。`);
				} else if (arcInfo.fsActive('FSMaturityPreferentialist')) {
					r.push(`调整${hisA}的外貌，使其臀部带有被拍打过的痕迹，以符合你关于尊崇年长女性的社会愿景。`);
				} else if (arcInfo.fsActive('FSSlimnessEnthusiast')) {
					r.push(`呈现出更纤细的外貌，以符合您对崇尚苗条女性的社会的构想。`);
				} else if (arcInfo.fsActive('FSAssetExpansionist')) {
					r.push(`调整了${hisA}的乳房大小，直到它们使${hisA}衬衫上的纽扣紧绷，以符合你认为越大越好的愿景。`);
				} else if (arcInfo.fsActive('FSPastoralist')) {
					r.push(`开始泌乳，以符合你对奴隶应该被挤奶的愿景。`);
				} else if (arcInfo.fsActive('FSPhysicalIdealist')) {
					r.push(`调整${hisA}的外貌，使其看起来像${heA}刚上完体育课，以符合你让所有奴隶都高大强壮的设想。`);
				} else if (arcInfo.fsActive('FSHedonisticDecadence')) {
					r.push(`调整${hisA}的外貌，使其丰腴得恰到好处，以符合你关于人人都应尽情享受生活的愿景。`);
				} else if (arcInfo.fsActive('FSIntellectualDependency')) {
					r.push(`调整${hisA}的外貌，使其更活泼俏皮，以符合你关于奴隶不应把时间浪费在思考上的构想。`);
				} else if (arcInfo.fsActive('FSSlaveProfessionalism')) {
					r.push(`调整${hisA}的外貌，使其更精致，以符合你关于奴隶应当聪慧而专业的愿景。`);
				} else if (arcInfo.fsActive('FSPetiteAdmiration')) {
					r.push(`调整${hisA}的身高，以符合你认为娇小才性感的审美。`);
				} else if (arcInfo.fsActive('FSStatuesqueGlorification')) {
					r.push(`调整${hisA}的身高，以符合你那个崇尚高个子的社会愿景。`);
				} else if (arcInfo.fsActive('FSChattelReligionist')) {
					r.push(`整理${hisA}的服装，以醒目地展示你的新宗教的宗教符号。`);
				} else if (arcInfo.fsActive('FSRomanRevivalist')) {
					r.push(`调整${hisA}的服装，使其像一位得体的罗马上层贵妇，以符合你建立新罗马的构想。`);
				} else if (arcInfo.fsActive('FSNeoImperialist')) {
					r.push(`调整${hisA}的服装，使其看起来像带有你徽记的高科技${womanA}，以符合你对新帝国社会的愿景。`);
				} else if (arcInfo.fsActive('FSAztecRevivalist')) {
					r.push(`调整${hisA}的服装，使其像一位地位崇高的阿兹特克女祭司，以符合你建立新阿兹特克帝国的构想。`);
				} else if (arcInfo.fsActive('FSEgyptianRevivalist')) {
					r.push(`调整${hisA}的服装，使其看起来像一位上身赤裸的埃及女士，以符合你建立法老新国度的愿景。`);
				} else if (arcInfo.fsActive('FSEdoRevivalist')) {
					r.push(`将${hisA}的服装调整成传统日本女性的样式，以符合你建立新江户日本的愿景。`);
				} else if (arcInfo.fsActive('FSArabianRevivalist')) {
					r.push(`调整${hisA}的服装，使其看起来像一名就读于西方学校的阿拉伯${girlA}，以符合你建立新苏丹国的愿景。`);
				} else if (arcInfo.fsActive('FSChineseRevivalist')) {
					r.push(`将${hisA}的装束调整得宛如一位中国淑女，以契合你追求天命的愿景。`);
				} else if (arcInfo.fsActive('FSAntebellumRevivalist')) {
					r.push(`将${hisA}的装束调整得宛如一位南方淑女，以契合你重建战前南方的愿景。`);
				} else if (arcInfo.fsActive('FSSupremacist')) {
					r.push(`调整${hisA}的外貌，使其像一名模范${V.arcologies[0].FSSupremacistRace}学生，以符合你颂扬优等种族的构想。`);
				} else if (arcInfo.fsActive('FSSubjugationist')) {
					r.push(`调整${hisA}的外貌，使其看起来像${addA(V.arcologies[0].FSSubjugationistRace)}的外国交换生，以符合你征服劣等种族的愿景。`);
				}
		}

		App.Events.addParagraph(node, r);

		const responses = [
			new App.Events.Result(`保留你的新外貌`, keep),
			new App.Events.Result(`你平常的外表就可以了`, usual),
			new App.Events.Result(`恢复标准人格`, standardPersonality),
		];

		App.Events.addResponses(node, responses);

		return node;

		function keep() {
			if (arcInfo.fsActive('FSPaternalist')) {
				V.assistant.fsAppearance = "paternalist";
			} else if (arcInfo.fsActive('FSRepopulationFocus')) {
				V.assistant.fsAppearance = "repopulation focus";
			} else if (arcInfo.fsActive('FSRestart')) {
				V.assistant.fsAppearance = "eugenics";
			} else if (arcInfo.fsActive('FSGenderRadicalist')) {
				V.assistant.fsAppearance = "gender radicalist";
			} else if (arcInfo.fsActive('FSGenderFundamentalist')) {
				V.assistant.fsAppearance = "gender fundamentalist";
			} else if (arcInfo.fsActive('FSDegradationist')) {
				V.assistant.fsAppearance = "degradationist";
			} else if (arcInfo.fsActive('FSBodyPurist')) {
				V.assistant.fsAppearance = "body purist";
			} else if (arcInfo.fsActive('FSTransformationFetishist')) {
				V.assistant.fsAppearance = "transformation fetishist";
			} else if (arcInfo.fsActive('FSYouthPreferentialist')) {
				V.assistant.fsAppearance = "youth preferentialist";
			} else if (arcInfo.fsActive('FSMaturityPreferentialist')) {
				V.assistant.fsAppearance = "maturity preferentialist";
			} else if (arcInfo.fsActive('FSSlimnessEnthusiast')) {
				V.assistant.fsAppearance = "slimness enthusiast";
			} else if (arcInfo.fsActive('FSAssetExpansionist')) {
				V.assistant.fsAppearance = "asset expansionist";
			} else if (arcInfo.fsActive('FSHedonisticDecadence')) {
				V.assistant.fsAppearance = "hedonistic decadence";
			} else if (arcInfo.fsActive('FSPastoralist')) {
				V.assistant.fsAppearance = "pastoralist";
			} else if (arcInfo.fsActive('FSPhysicalIdealist')) {
				V.assistant.fsAppearance = "physical idealist";
			} else if (arcInfo.fsActive('FSIntellectualDependency')) {
				V.assistant.fsAppearance = "intellectual dependency";
			} else if (arcInfo.fsActive('FSSlaveProfessionalism')) {
				V.assistant.fsAppearance = "slave professionalism";
			} else if (arcInfo.fsActive('FSPetiteAdmiration')) {
				V.assistant.fsAppearance = "petite admiration";
			} else if (arcInfo.fsActive('FSStatuesqueGlorification')) {
				V.assistant.fsAppearance = "statuesque glorification";
			} else if (arcInfo.fsActive('FSChattelReligionist')) {
				V.assistant.fsAppearance = "chattel religionist";
			} else if (arcInfo.fsActive('FSRomanRevivalist')) {
				V.assistant.fsAppearance = "roman revivalist";
			} else if (arcInfo.fsActive('FSNeoImperialist')) {
				V.assistant.fsAppearance = "neoimperialist";
			} else if (arcInfo.fsActive('FSAztecRevivalist')) {
				V.assistant.fsAppearance = "aztec revivalist";
			} else if (arcInfo.fsActive('FSEgyptianRevivalist')) {
				V.assistant.fsAppearance = "egyptian revivalist";
			} else if (arcInfo.fsActive('FSEdoRevivalist')) {
				V.assistant.fsAppearance = "edo revivalist";
			} else if (arcInfo.fsActive('FSArabianRevivalist')) {
				V.assistant.fsAppearance = "arabian revivalist";
			} else if (arcInfo.fsActive('FSChineseRevivalist')) {
				V.assistant.fsAppearance = "chinese revivalist";
			} else if (arcInfo.fsActive('FSAntebellumRevivalist')) {
				V.assistant.fsAppearance = "antebellum revivalist";
			} else if (arcInfo.fsActive('FSSupremacist')) {
				V.assistant.fsAppearance = "supremacist";
			} else if (arcInfo.fsActive('FSSubjugationist')) {
				V.assistant.fsAppearance = "subjugationist";
			}
			refreshArt();
			return App.UI.DOM.makeElement("span", `在你的命令下，${heA} 热情地探索起 ${hisA} 的新身体，完善其外观。“谢谢你，${properTitle()}。这很有趣。和往常一样，你可以通过生态建筑管理菜单来定制我，”${heA} 说道。“哦！如果你选择引导社会走向另一个方向，我会立刻准备好一副新外观供你享用，”${heA} 匆忙补充道。`);
		}

		function usual() {
			V.assistant.fsAppearance = "default";
			refreshArt();
			return App.UI.DOM.makeElement("span", `在你的命令下，${heA} 恢复为 ${hisA} 惯常的化身。“好的，${properTitle()}，”${heA} 确认道，并补充说，“如果你重新考虑，可以通过生态建筑管理菜单来定制我。”`);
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
