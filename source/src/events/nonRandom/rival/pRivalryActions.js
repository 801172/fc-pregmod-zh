// cSpell:ignore Macrophile, Epheb, exfiltrating, EKIA

App.Events.pRivalryActions = function() {
	return execute();

	function execute() {
		const node = new DocumentFragment();
		let r = [];
		V.rival.duration++;

		const hostage = getHostage();
		const hostageActor = hostage.actor;
		const hostageWife = hostage.wife;

		const {
			HisR, HeR,
			hisR, himR
		} = getPronouns({pronoun: (V.rival.gender === 2) ? 1 : 0}).appendSuffix("R");
		const {girlU, hisU, himU, heU} = getNonlocalPronouns(V.seeDicks).appendSuffix("U");
		const {heA, hisA} = getPronouns(assistant.pronouns().main).appendSuffix("一个");
		const {woman2, he2, his2, him2, mother2, wife2} = getPronouns(hostageWife || {pronoun: 0}).appendSuffix("2");

		r.push(`你与自由之女背后的生态城领主之间的生态城间战争已经拖了 ${num(V.rival.duration)} ${(V.rival.duration > 1) ? `weeks` : `week`}。你的生态建筑气氛比平时更凝重一些。你加强了安保措施，民众也感受到了这种氛围。`);

		if (V.rival.hostageState === 1 && hostageActor) {
			App.Events.drawEventArt(node, hostageActor);
			const {
				He, His,
				he, him, himself, his, girl, woman
			} = getPronouns(hostageActor);
			const seed = random(1, 100);

			if (V.rival.duration >= 30) {
				r.push(`你的对手发来的最新消息是一条实时通讯。`);
			} else {
				r.push(`你对手的最新消息最近送到了，显示${SlaveFullName(hostageActor)}`);
			}
			if (V.rival.duration === 1) {
				switch (V.rival.FS.name) {
					case "Racial Subjugationism":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.counter.oral += 10;
						hostageActor.counter.vaginal += 10;
						hostageActor.counter.anal += 10;
						hostageActor.behavioralFlaw = "arrogant";
						hostageActor.sexualFlaw = "shamefast";
						r.push(`被捆绑着，献给了两个${V.arcologies[0].FSSubjugationistRace}女孩。`);
						break;
					case "Racial Supremacism":
						hostageActor.trust += 5;
						hostageActor.devotion += 5;
						hostageActor.counter.oral += 50;
						hostageActor.counter.vaginal += 50;
						hostageActor.counter.anal += 50;
						hostageActor.counter.mammary += 50;
						hostageActor.behavioralFlaw = "odd";
						hostageActor.sexualFlaw = "repressed";
						r.push(`被登记为${V.arcologies[0].FSSupremacistRace}的一块肉，只配被虐待。`);
						break;
					case "Repopulation Focus":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.counter.oral += 5;
						hostageActor.counter.vaginal += 5;
						hostageActor.counter.anal += 5;
						hostageActor.counter.mammary += 5;
						hostageActor.behavioralQuirk = "adores men";
						hostageActor.sexualQuirk = "caring";
						r.push(`正接受手术以去除${his}的生育能力。`);
						break;
					case "Eugenics":
						if (V.seeHyperPreg !== 1) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.preg = 4;
							hostageActor.pregType = 8;
							hostageActor.pregWeek = V.rival.duration;
							WombImpregnate(hostageActor, hostageActor.pregType, SID.GENERIC, hostageActor.preg);
							SetBellySize(hostageActor);
							discoverPregnancy(hostageActor, true);
							hostageActor.vagina = 2;
							hostageActor.counter.oral += 50;
							hostageActor.counter.vaginal += 50;
							hostageActor.counter.anal += 50;
							hostageActor.counter.mammary += 50;
							hostageActor.behavioralFlaw = "odd";
							hostageActor.sexualFlaw = "hates penetration";
							r.push(`正在接受生育筛查；视频以阳性结果结束。`);
						} else {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.preg = 4;
							hostageActor.pregType = 40;
							hostageActor.pregWeek = V.rival.duration;
							WombImpregnate(hostageActor, hostageActor.pregType, SID.GENERIC, hostageActor.preg);
							SetBellySize(hostageActor);
							discoverPregnancy(hostageActor, true);
							hostageActor.vagina = 2;
							hostageActor.counter.oral += 50;
							hostageActor.counter.vaginal += 50;
							hostageActor.counter.anal += 50;
							hostageActor.counter.mammary += 50;
							hostageActor.behavioralFlaw = "odd";
							hostageActor.sexualFlaw = "hates penetration";
							r.push(`正在接受生育筛查；视频以阳性结果结束。`);
						}
						break;
					case "Gender Radicalism":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.behavioralFlaw = "arrogant";
						hostageActor.sexualFlaw = "idealistic";
						hostageActor.fetish = "none";
						r.push(`正在为 ${his} 的新身份测量尺寸。`);
						break;
					case "Gender Fundamentalism":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.counter.anal += 10;
						hostageActor.behavioralFlaw = "hates men";
						hostageActor.sexualFlaw = "hates anal";
						r.push(`乞求不要夺走${his}的肛门处女膜。`);
						break;
					case "Paternalism":
						hostageActor.trust += 5;
						hostageActor.devotion += 5;
						hostageActor.counter.oral += 50;
						hostageActor.counter.vaginal += 50;
						hostageActor.counter.anal += 50;
						hostageActor.counter.mammary += 50;
						hostageActor.piercing.ear.weight = 1;
						hostageActor.piercing.nose.weight = 1;
						hostageActor.piercing.nipple.weight = 0;
						hostageActor.piercing.lips.weight = 0;
						hostageActor.piercing.vagina.weight = 0;
						hostageActor.piercing.anus.weight = 0;
						hostageActor.piercing.genitals.weight = 0;
						hostageActor.piercing.genitals.smart = false;
						hostageActor.piercing.eyebrow.weight = 0;
						hostageActor.piercing.navel.weight = 0;
						hostageActor.piercing.corset.weight = 0;
						hostageActor.piercing.areola.weight = 0;
						hostageActor.piercing.tongue.weight = 0;
						hostageActor.boobsTat = 0;
						hostageActor.buttTat = 0;
						hostageActor.vaginaTat = 0;
						hostageActor.lipsTat = 0;
						hostageActor.anusTat = 0;
						hostageActor.shouldersTat = 0;
						hostageActor.backTat = 0;
						hostageActor.armsTat = 0;
						hostageActor.legsTat = 0;
						hostageActor.stampTat = "degradation";
						hostageActor.behavioralFlaw = "odd";
						hostageActor.sexualFlaw = "apathetic";
						r.push(`哭着，${his}的鼻子和耳朵被穿孔，许多纹身中的第一批被刺入${his}的皮肉。`);
						break;
					case "Degradationism":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.behavioralFlaw = "liberated";
						hostageActor.sexualFlaw = "idealistic";
						r.push(`被领着参观${his}豪华的新房间，里面还有一张心形爱情床。`);
						break;
					case "Body Purism":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.boobs += 2000;
						hostageActor.boobsImplant += 2000;
						hostageActor.boobsImplantType = "advanced fillable";
						hostageActor.behavioralFlaw = "anorexic";
						hostageActor.sexualFlaw = "shamefast";
						r.push(`在手术台上挣扎着对抗${his}的束缚，一对2000cc的植入物正被强行塞进${his}的胸口。`);
						break;
					case "Transformation Fetishism":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.behavioralFlaw = "anorexic";
						hostageActor.sexualFlaw = "shamefast";
						r.push(`被仔细检查是否有任何植入物。`);
						break;
					case "Youth Preferentialism":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.counter.oral += 1;
						hostageActor.counter.vaginal += 1;
						hostageActor.counter.anal += 1;
						hostageActor.behavioralFlaw = "bitchy";
						hostageActor.sexualFlaw = "idealistic";
						r.push(`被绑住并献给一个年长的${woman2}。`);
						break;
					case "Maturity Preferentialism":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.counter.oral += 1;
						hostageActor.counter.vaginal += 1;
						hostageActor.counter.anal += 1;
						hostageActor.behavioralFlaw = "bitchy";
						hostageActor.sexualFlaw = "idealistic";
						r.push(`被绑住并献给一个年轻的${woman2}。`);
						break;
					case "Slimness Enthusiasm":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.boobs += 1500;
						hostageActor.butt = 4;
						hostageActor.behavioralFlaw = "anorexic";
						hostageActor.sexualFlaw = "crude";
						r.push(`在 ${he} 目睹 ${his} 的乳房因大量注入 A-HGH 而剧烈膨胀时发出尖叫。`);
						break;
					case "Asset Expansionism":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.behavioralFlaw = "bitchy";
						hostageActor.sexualFlaw = "shamefast";
						r.push(`正在称重和测量，以记录${his}匀称的身材。`);
						break;
					// case "Physical IdealismOLD": // FIXME: Remove duplicate case?
					// 	hostage.lactation = 2;
					// 	hostage.lactationDuration = 2;
					// 	hostage.trust -= 5;
					// 	hostage.devotion -= 5;
					// 	hostage.boobs += 1000;
					// 	hostage.weight = 0;
					// 	hostage.butt = 4;
					// 	hostage.behavioralFlaw = "anorexic";
					// 	hostage.sexualFlaw = "shamefast";
					// 	r.push(`站在镜子前哭泣，乳汁滴落在 ${his} ${hostage.nipples} 的乳头上，这是 ${his} 新植入的泌乳药物造成的。`);
					// 	break;
					case "Pastoralism":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.muscles = 0;
						hostageActor.behavioralFlaw = "gluttonous";
						hostageActor.sexualFlaw = "shamefast";
						r.push(`被称重和测量，以确定用肌肉替换${his}脂肪的最佳方式。`);
						break;
					case "Physical Idealism":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.boobs = 400;
						hostageActor.weight = 10;
						hostageActor.counter.vaginal += 28;
						hostageActor.vagina = 2;
						hostageActor.butt = 2;
						hostageActor.behavioralFlaw = "anorexic";
						hostageActor.sexualFlaw = "hates penetration";
						r.push(`struggling with a feeding tube down ${his} throat, ${his} 肚子因催肥奴隶的食物而胀得鼓鼓的, ${his} 身体已显得有些松软。 ${He} is being forcibly fucked, ${his} 紧绷的腰腹随着每次抽送微微晃动; 28 tallies are already drawn over ${his} 小穴。`);
						break;
					case "Hedonistic Decadence":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.muscles = 0;
						hostageActor.behavioralFlaw = "gluttonous";
						hostageActor.sexualFlaw = "shamefast";
						r.push(`被称重和测量，以确定用肌肉替换${his}脂肪的最佳方式。`);
						break;
					case "Chattel Religionism":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.behavioralFlaw = "arrogant";
						hostageActor.sexualFlaw = "repressed";
						r.push(`被捆绑着，并被引入${his}的新生活方式。`);
						break;
					case "Multiculturalism":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.counter.oral += 10;
						hostageActor.counter.vaginal += 10;
						hostageActor.counter.anal += 10;
						hostageActor.counter.mammary += 10;
						hostageActor.behavioralFlaw = "liberated";
						hostageActor.sexualFlaw = "repressed";
						r.push(`正被引入${his}的新宗教。`);
						break;
					case "Intellectual Dependency":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.behavioralFlaw = "bitchy";
						hostageActor.sexualFlaw = "apathetic";
						r.push(`被捆绑着，并被引入${his}的新课程。`);
						break;
					case "Slave Professionalism":
						hostageActor.trust += 5;
						hostageActor.devotion += 5;
						hostageActor.counter.vaginal += 10;
						hostageActor.energy += 5;
						hostageActor.addict += 2;
						hostageActor.hLength += 7;
						hostageActor.behavioralFlaw = "arrogant";
						hostageActor.sexualFlaw = "repressed";
						r.push(`被捆绑着，听人宣读那些将矫正${his}身体和心智的药物的详情。`);
						break;
					case "Petite Admiration":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.counter.oral += 1;
						hostageActor.counter.vaginal += 1;
						hostageActor.counter.anal += 1;
						hostageActor.behavioralFlaw = "liberated";
						hostageActor.sexualFlaw = "idealistic";
						r.push(`被绑住并献给一个高大的${woman2}。`);
						break;
					case "Statuesque Glorification":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.counter.oral += 1;
						hostageActor.counter.vaginal += 1;
						hostageActor.counter.anal += 1;
						hostageActor.behavioralFlaw = "liberated";
						hostageActor.sexualFlaw = "judgemental";
						r.push(`被绑住，献给一个娇小的 ${woman2}。`);
						break;
					default:
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.behavioralFlaw = "arrogant";
						hostageActor.sexualFlaw = "repressed";
						r.push(`被捆绑着，并被引入${his}的新生活方式。`);
				}
			} else if (V.rival.duration === 6) {
				switch (V.rival.FS.name) {
					case "Racial Subjugationism":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.counter.oral += 10;
						hostageActor.counter.vaginal += 10;
						hostageActor.counter.anal += 10;
						hostageActor.fetish = "submissive";
						hostageActor.fetishStrength = 10;
						r.push(`不再试图从${V.arcologies[0].FSSubjugationistRace}女孩们身边逃走。`);
						break;
					case "Racial Supremacism":
						hostageActor.trust += 5;
						hostageActor.devotion += 5;
						if (hostageActor.vagina < 2) {
							hostageActor.vagina = 2;
						}
						if (hostageActor.anus < 2) {
							hostageActor.anus = 2;
						}
						hostageActor.counter.oral += 50;
						hostageActor.counter.vaginal += 50;
						hostageActor.counter.anal += 50;
						hostageActor.counter.mammary += 50;
						hostageActor.fetish = "masochist";
						hostageActor.fetishStrength = 10;
						r.push(`开始不再奢望自己不止是一块${V.arcologies[0].FSSupremacistRace}肉。`);
						break;
					case "Repopulation Focus":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.counter.oral += 5;
						hostageActor.counter.vaginal += 5;
						hostageActor.counter.anal += 5;
						hostageActor.counter.mammary += 5;
						r.push(`开始慢慢接受${his}无法生育的事实。`);
						break;
					case "Eugenics":
						if (V.seeHyperPreg !== 1) {
							r.push(`抚摸着${his}圆滚滚的肚子，${he}探索${his}新曲线时羞得满脸通红。`);
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.preg = 11;
							hostageActor.pregType = 8;
							hostageActor.pregWeek = V.rival.duration;
							WombImpregnate(hostageActor, hostageActor.pregType, SID.GENERIC, hostageActor.preg);
							SetBellySize(hostageActor);
							discoverPregnancy(hostageActor, true);
							hostageActor.counter.oral += 50;
							hostageActor.counter.vaginal += 50;
							hostageActor.counter.anal += 50;
							hostageActor.counter.mammary += 50;
							hostageActor.fetish = "pregnancy";
							hostageActor.fetishStrength = 10;
						} else {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.preg = 11;
							hostageActor.pregType = 40;
							hostageActor.pregWeek = V.rival.duration;
							WombImpregnate(hostageActor, hostageActor.pregType, SID.GENERIC, hostageActor.preg);
							SetBellySize(hostageActor);
							discoverPregnancy(hostageActor, true);
							hostageActor.boobs += 100;
							hostageActor.counter.oral += 50;
							hostageActor.counter.vaginal += 50;
							hostageActor.counter.anal += 50;
							hostageActor.counter.mammary += 50;
							hostageActor.fetish = "pregnancy";
							hostageActor.fetishStrength = 10;
							r.push(`抚摸着 ${his} 极度隆起的肚子，在 ${he} 探索 ${his} 新曲线时羞得满脸通红。`);
						}
						break;
					case "Gender Radicalism":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.counter.vaginal += 1;
						hostageActor.fetish = "submissive";
						hostageActor.fetishStrength = 10;
						r.push(`在${he}以为没人看着时试穿新衣服。`);
						break;
					case "Gender Fundamentalism":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.anus = 2;
						hostageActor.counter.anal += 10;
						hostageActor.fetish = "buttslut";
						hostageActor.fetishStrength = 10;
						r.push(`不解为什么被操屁股开始变得这么舒服。`);
						break;
					case "Paternalism":
						hostageActor.trust += 5;
						hostageActor.devotion += 5;
						hostageActor.counter.oral += 50;
						hostageActor.counter.vaginal += 50;
						hostageActor.counter.anal += 50;
						hostageActor.counter.mammary += 50;
						hostageActor.heels = 1;
						hostageActor.piercing.ear.weight = 1;
						hostageActor.piercing.nose.weight = 1;
						hostageActor.piercing.nipple.weight = 1;
						hostageActor.piercing.lips.weight = 1;
						hostageActor.piercing.vagina.weight = 0;
						hostageActor.piercing.anus.weight = 0;
						hostageActor.piercing.genitals.weight = 1;
						hostageActor.piercing.eyebrow.weight = 0;
						hostageActor.piercing.navel.weight = 1;
						hostageActor.piercing.corset.weight = 0;
						hostageActor.piercing.areola.weight = 0;
						hostageActor.piercing.tongue.weight = 1;
						hostageActor.boobsTat = "degradation";
						hostageActor.backTat = "degradation";
						hostageActor.stampTat = "degradation";
						hostageActor.fetish = "masochist";
						hostageActor.fetishStrength = 10;
						App.Medicine.Modification.addScar(hostageActor, "left ankle", "surgical", 2);
						App.Medicine.Modification.addScar(hostageActor, "right ankle", "surgical", 2);
						App.Medicine.Modification.addScar(hostageActor, "left calf", "surgical", 2);
						App.Medicine.Modification.addScar(hostageActor, "right calf", "surgical", 2);
						r.push(`正在接受手术，切断${his}脚后跟的肌腱。`);
						break;
					case "Degradationism":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.counter.vaginal += 1;
						hostageActor.fetish = "submissive";
						hostageActor.fetishStrength = 10;
						r.push(`质疑成为${his}主人的玩物是否真是${he}想要的。`);
						break;
					case "Body Purism":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.boobs += 2000;
						hostageActor.boobsImplant += 2000;
						if (hostageActor.boobsImplant > 10000) {
							hostageActor.boobsImplantType = "hyper fillable";
						}
						hostageActor.boobShape = "spherical";
						hostageActor.nipples = "flat";
						hostageActor.fetish = "boobs";
						hostageActor.fetishStrength = 10;
						r.push(`脸红着，看着 ${he} 尝试穿衣服，而 ${his} 那对巨大的 ${hostageActor.boobs}cc 假乳房挡住了去路。`);
						break;
					case "Transformation Fetishism":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.counter.vaginal += 1;
						hostageActor.fetish = "submissive";
						hostageActor.fetishStrength = 10;
						r.push(`当 ${he} 回想起 ${his} 纯净的身体至今收到的所有赞美时，脸红了。`);
						break;
					case "Youth Preferentialism":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.counter.oral += 5;
						hostageActor.counter.vaginal += 5;
						hostageActor.counter.anal += 5;
						hostageActor.fetish = "submissive";
						hostageActor.fetishStrength = 10;
						r.push(`${he}想到要被那个熟女支配，脸红了。`);
						break;
					case "Maturity Preferentialism":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.counter.oral += 5;
						hostageActor.counter.vaginal += 5;
						hostageActor.counter.anal += 5;
						hostageActor.fetish = "dom";
						hostageActor.fetishStrength = 10;
						r.push(`${he}想到有可能支配${his}那个精力旺盛的骚扰者，脸红了。`);
						break;
					case "Slimness Enthusiasm":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.weight = 0;
						hostageActor.boobs += 1500;
						hostageActor.butt = 5;
						hostageActor.fetish = "boobs";
						hostageActor.fetishStrength = 10;
						r.push(`在${he}试图穿衣服时脸红，因为${his}巨大的${hostageActor.boobs}cc乳房挡住了去路。`);
						break;
					case "Asset Expansionism":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.counter.vaginal += 1;
						r.push(`当 ${he} 回想起 ${his} 纤细的身体至今收到的所有赞美时，脸红了。`);
						break;
					case "Pastoralism":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.weight = 50;
						hostageActor.muscles = 25;
						hostageActor.boobs = 1000;
						hostageActor.counter.vaginal += 1;
						hostageActor.fetish = "dom";
						hostageActor.fetishStrength = 10;
						r.push(`一头栽倒在${his}的床上，被${his}运动累得筋疲力尽。当${he}按摩${his}酸痛的躯体时，${he}不禁为${he}减掉的体重倒吸一口气。`);
						break;
					case "Cummunism":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.weight = 20;
						hostageActor.boobs += 1000;
						hostageActor.fetish = "boobs";
						hostageActor.fetishStrength = 10;
						r.push(`呻吟着，${he}将${his}日渐庞大的身体放到${his}的小床上。${He}把一只硕大的${hostageActor.boobs}cc胀奶乳房拨到一旁，好让${he}能按摩${his}极度鼓胀的肚子。${He}在${his}肠道内大量高热量液体的重压下痛苦地呻吟。`);
						break;
					case "Physical Idealism":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.weight = 50;
						hostageActor.boobs = 800;
						hostageActor.butt = 4;
						hostageActor.counter.vaginal += 28;
						hostageActor.vagina = 3;
						hostageActor.behavioralFlaw = "anorexic";
						hostageActor.sexualFlaw = "hates penetration";
						r.push(`${his} 紧绷的肚子被测量、${his} 的体重被称取时，${his} 呻吟着；140 道计数点缀在 ${his} 的下腹上。“自上次称重以来重了 15 公斤，是个不错的开始，但还远未到终点。现在说说你那个癖好……”${He} 怯生生地回应`);
						if (V.seePreg !== 0) {
							hostageActor.fetish = either("boobs", "buttslut", "cumslut", "dom", "humiliation", "masochist", "pregnancy", "sadist", "submissive");
						} else {
							hostageActor.fetish = either("boobs", "buttslut", "cumslut", "dom", "humiliation", "masochist", "sadist", "submissive");
						}
						hostageActor.fetishStrength = 10;
						switch (hostageActor.fetish) {
							case "submissive":
								r.push(Spoken(hostageActor, `"我喜欢被支配……"`));
								break;
							case "cumslut":
								r.push(Spoken(hostageActor, `"我喜欢被射在身上……"`));
								break;
							case "humiliation":
								r.push(Spoken(hostageActor, `"我喜欢被羞辱……"`));
								break;
							case "buttslut":
								r.push(Spoken(hostageActor, `"我喜欢被操屁股……"`));
								break;
							case "boobs":
								r.push(Spoken(hostageActor, `"我喜欢大乳房..."`));
								break;
							case "sadist":
								r.push(Spoken(hostageActor, `"我喜欢伤害别人……"`));
								break;
							case "masochist":
								r.push(Spoken(hostageActor, `"我喜欢挨打……"`));
								break;
							case "dom":
								r.push(Spoken(hostageActor, `"我喜欢随心所欲……"`));
								break;
							case "pregnancy":
								r.push(Spoken(hostageActor, `"我想怀孕……"`));
								break;
						}
						r.push(`"不用不好意思！我们一定会`);
						switch (hostageActor.fetish) {
							case "submissive":
								r.push(`马上找个高大强壮的男人来教你认清自己的位置。"`);
								break;
							case "cumslut":
								r.push(`准备好充足的精液等着你。`);
								break;
							case "humiliation":
								r.push(`向全世界播送你的生活。"`);
								break;
							case "buttslut":
								r.push(`好好照顾你的屁股。"`);
								break;
							case "boobs":
								r.push(`立刻给你植入一对大型可填充假体。"`);
								hostageActor.boobs += 1000;
								hostageActor.boobsImplant += 1000;
								hostageActor.boobsImplantType = "fillable";
								break;
							case "sadist":
								r.push(`身边有一个娇小的 bitch，任你随意折磨。"`);
								break;
							case "masochist":
								r.push(`马上找个高大强壮的男人来教你认清自己的位置。"`);
								break;
							case "dom":
								r.push(`有一个娇小的女仆，任你随意处置。"`);
								break;
							case "pregnancy":
								r.push(`让你停掉避孕药，之后用不了多久。"`);
								hostageActor.preg = 1;
								hostageActor.pregType = setPregType(hostageActor);
								WombImpregnate(hostageActor, hostageActor.pregType, SID.GENERIC, 1);
								hostageActor.pregWeek = 1;
								SetBellySize(hostageActor);
								discoverPregnancy(hostageActor);
								break;
						}
						break;
					case "Hedonistic Decadence":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.weight = 50;
						hostageActor.muscles = 25;
						hostageActor.boobs = 1000;
						hostageActor.counter.vaginal += 1;
						hostageActor.fetish = "dom";
						hostageActor.fetishStrength = 10;
						r.push(`一头栽倒在${his}的床上，被${his}运动累得筋疲力尽。当${he}按摩${his}酸痛的躯体时，${he}不禁为${he}减掉的体重倒吸一口气。`);
						break;
					case "Chattel Religionism":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.counter.vaginal += 1;
						hostageActor.fetish = "submissive";
						hostageActor.fetishStrength = 10;
						r.push(`质疑${he}为何渴望成为这个社会的一员。`);
						break;
					case "Multiculturalism":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.counter.oral += 10;
						hostageActor.counter.vaginal += 10;
						hostageActor.counter.anal += 10;
						hostageActor.counter.mammary += 10;
						hostageActor.fetish = "dom";
						hostageActor.fetishStrength = 10;
						r.push(`研读${his}经文，希望${he}能做点什么来帮助你。`);
						break;
					case "Intellectual Dependency":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.counter.oral += 10;
						hostageActor.counter.vaginal += 10;
						hostageActor.counter.anal += 10;
						hostageActor.intelligenceImplant = Math.clamp(hostageActor.intelligenceImplant + 1, 0, 30);
						hostageActor.skill.oral = Math.clamp(hostageActor.skill.oral + 5, 0, 100);
						hostageActor.skill.entertainment = Math.clamp(hostageActor.skill.entertainment + 5, 0, 100);
						hostageActor.skill.anal = Math.clamp(hostageActor.skill.anal + 5, 0, 100);
						hostageActor.skill.vaginal = Math.clamp(hostageActor.skill.vaginal + 5, 0, 100);
						hostageActor.skill.whoring = Math.clamp(hostageActor.skill.whoring + 5, 0, 100);
						hostageActor.fetish = "submissive";
						hostageActor.fetishStrength = 10;
						r.push(`正在读一本关于自我造型的书。`);
						break;
					case "Slave Professionalism":
						hostageActor.trust += 5;
						hostageActor.devotion += 5;
						hostageActor.intelligenceImplant = Math.clamp(hostageActor.intelligenceImplant - 5, 0, 30);
						hostageActor.counter.oral += 30;
						hostageActor.counter.vaginal += 30;
						hostageActor.counter.anal += 30;
						hostageActor.vagina = 3;
						hostageActor.anus = 3;
						hostageActor.energy += 5;
						hostageActor.addict += 2;
						hostageActor.hLength += 7;
						hostageActor.fetish = "humiliation";
						hostageActor.fetishStrength = 10;
						r.push(`无法控制地自慰，而 ${he} 努力保持清醒。`);
						r.push(Spoken(hostageActor, `"我需要它……我停不下来……需要更多……"`));
						r.push(`${He} 在镜头前达到高潮并昏了过去。`);
						break;
					case "Petite Admiration":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.counter.oral += 10;
						hostageActor.counter.vaginal += 5;
						hostageActor.counter.anal += 5;
						hostageActor.fetish = "submissive";
						hostageActor.fetishStrength = 10;
						r.push(`${he}想到被那个巨人抱起、按在墙上支配，不禁脸红。`);
						break;
					case "Statuesque Glorification":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.counter.oral += 3;
						hostageActor.counter.vaginal += 7;
						hostageActor.counter.anal += 7;
						hostageActor.fetish = "dom";
						hostageActor.fetishStrength = 10;
						r.push(`${he}想到有可能支配${his}那个身材矮小的骚扰者，脸红了。`);
						break;
					default:
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.counter.vaginal += 1;
						hostageActor.fetish = "submissive";
						hostageActor.fetishStrength = 10;
						r.push(`质疑${he}为何渴望成为这个社会的一员。`);
				}
			} else if (V.rival.duration === 11) {
				switch (V.rival.FS.name) {
					case "Racial Subjugationism":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.counter.oral += 20;
						hostageActor.counter.vaginal += 20;
						hostageActor.counter.anal += 20;
						hostageActor.fetishStrength = 65;
						hostageActor.behavioralFlaw = "none";
						hostageActor.sexualFlaw = "none";
						hostageActor.behavioralQuirk = "confident";
						hostageActor.sexualQuirk = "perverted";
						r.push(`称呼 ${his} 的 ${V.arcologies[0].FSSubjugationistRace} 女孩来发泄一下。`);
						break;
					case "Racial Supremacism":
						hostageActor.trust += 5;
						hostageActor.devotion += 5;
						if (hostageActor.preg < 1 && V.seePreg !== 0) {
							hostageActor.preg = 12;
							hostageActor.pregType = 1;
							hostageActor.pregWeek = 12;
							WombImpregnate(hostageActor, hostageActor.pregType, SID.GENERIC, hostageActor.preg);
							SetBellySize(hostageActor);
							discoverPregnancy(hostageActor);
						}
						if (hostageActor.vagina < 3) {
							hostageActor.vagina = 3;
						}
						if (hostageActor.anus < 3) {
							hostageActor.anus = 3;
						}
						hostageActor.counter.oral += 50;
						hostageActor.counter.vaginal += 50;
						hostageActor.counter.anal += 50;
						hostageActor.counter.mammary += 50;
						hostageActor.fetishStrength = 65;
						hostageActor.behavioralQuirk = "none";
						hostageActor.behavioralFlaw = "odd";
						hostageActor.sexualFlaw = "apathetic";
						App.Medicine.Modification.addScourged(hostageActor);
						App.Medicine.Modification.addScar(hostageActor, "anus", "generic");
						App.Medicine.Modification.addScar(hostageActor, "vagina", "generic");
						r.push(`瘫倒在 ${his} 发臭的窄床上，双手放在 ${his}`);
						if (V.seePreg !== 0 && (hostageActor.pregKnown === 1 || visiblyPregnant(hostageActor))) {
							r.push(`rounded middle,`);
						} else {
							r.push(`empty belly,`);
						}
						r.push(`sobbing in terror.`);
						break;
					case "Repopulation Focus":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.counter.oral += 5;
						hostageActor.counter.vaginal += 5;
						hostageActor.counter.anal += 5;
						hostageActor.counter.mammary += 5;
						hostageActor.behavioralFlaw = "hates men";
						hostageActor.sexualFlaw = "hates penetration";
						r.push(`意识到${he}不必为了幸福生活而生儿育女。`);
						break;
					case "Eugenics":
						if (V.seeHyperPreg !== 1) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.preg = 21;
							hostageActor.pregType = 8;
							hostageActor.pregWeek = V.rival.duration;
							WombImpregnate(hostageActor, hostageActor.pregType, SID.GENERIC, hostageActor.preg);
							SetBellySize(hostageActor);
							discoverPregnancy(hostageActor, true);
							hostageActor.vagina = 3;
							hostageActor.boobs += 100;
							hostageActor.lactation = 1;
							hostageActor.lactationDuration = 2;
							hostageActor.counter.oral += 100;
							hostageActor.counter.vaginal += 100;
							hostageActor.counter.anal += 100;
							hostageActor.counter.mammary += 100;
							hostageActor.vaginaTat = "lewd crest";
							hostageActor.behavioralFlaw = "none";
							hostageActor.sexualFlaw = "none";
							hostageActor.behavioralQuirk = "adores men";
							hostageActor.sexualQuirk = "caring";
							hostageActor.fetishStrength = 65;
							r.push(`意识到怀孕可能是人生中最美好的事，${he} 捧着 ${his} 渐大的肚子。`);
						} else {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.preg = 21;
							hostageActor.pregType = 40;
							hostageActor.pregWeek = V.rival.duration;
							WombImpregnate(hostageActor, hostageActor.pregType, SID.GENERIC, hostageActor.preg);
							SetBellySize(hostageActor);
							discoverPregnancy(hostageActor, true);
							hostageActor.vagina = 3;
							hostageActor.boobs += 300;
							hostageActor.lactation = 1;
							hostageActor.lactationDuration = 2;
							hostageActor.counter.oral += 100;
							hostageActor.counter.vaginal += 100;
							hostageActor.counter.anal += 100;
							hostageActor.counter.mammary += 100;
							hostageActor.vaginaTat = "lewd crest";
							hostageActor.behavioralFlaw = "none";
							hostageActor.sexualFlaw = "none";
							hostageActor.behavioralQuirk = "adores men";
							hostageActor.sexualQuirk = "caring";
							hostageActor.fetishStrength = 65;
							r.push(`意识到怀孕可能是人生中最美好的事，${he} 试着托住 ${his} 巨大的肚子。`);
						}
						break;
					case "Gender Radicalism":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.counter.vaginal += 1;
						hostageActor.fetishStrength = 65;
						hostageActor.behavioralFlaw = "none";
						hostageActor.sexualFlaw = "none";
						hostageActor.behavioralQuirk = "insecure";
						hostageActor.sexualQuirk = "romantic";
						r.push(`意识到一个 ${hostageActor.actualAge < 16 ? `${girl}` : `${woman}`}的位置是在强者身旁，而不是成为强者。`);
						break;
					case "Gender Fundamentalism":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.anus = 3;
						hostageActor.counter.anal += 10;
						if (V.seeDicks !== 0) {
							hostageActor.dick = 1;
							hostageActor.skill.penetrative = Math.clamp(hostageActor.skill.penetrative + 5, 0, 100);
							hostageActor.counter.penetrative += 10;
						}
						hostageActor.vaginaTat = "lewd crest";
						hostageActor.behavioralFlaw = "none";
						hostageActor.sexualFlaw = "none";
						hostageActor.behavioralQuirk = "adores men";
						hostageActor.sexualQuirk = "size queen";
						hostageActor.fetishStrength = 65;
						r.push(`意识到没有什么比一根巨大的鸡巴插进${his}的屁股更舒服了。`);
						if (V.seeDicks !== 0) {
							r.push(`好吧，除非你一边被灌入肛门一边触摸${his}的新阴茎。`);
						}
						break;
					case "Paternalism":
						hostageActor.trust += 5;
						hostageActor.devotion += 5;
						hostageActor.counter.oral += 50;
						hostageActor.counter.vaginal += 50;
						hostageActor.counter.anal += 50;
						hostageActor.counter.mammary += 50;
						hostageActor.voice = 0;
						hostageActor.piercing.ear.weight = 2;
						hostageActor.piercing.nose.weight = 2;
						hostageActor.piercing.nipple.weight = 1;
						hostageActor.piercing.lips.weight = 1;
						hostageActor.piercing.vagina.weight = 1;
						hostageActor.piercing.anus.weight = 0;
						hostageActor.piercing.genitals.weight = 1;
						hostageActor.piercing.eyebrow.weight = 1;
						hostageActor.piercing.navel.weight = 2;
						hostageActor.piercing.corset.weight = 0;
						hostageActor.piercing.areola.weight = 1;
						hostageActor.piercing.tongue.weight = 1;
						hostageActor.buttTat = "degradation";
						hostageActor.vaginaTat = "degradation";
						hostageActor.shouldersTat = "degradation";
						hostageActor.armsTat = "degradation";
						hostageActor.legsTat = "degradation";
						App.Medicine.Modification.addScar(hostageActor, "anus", "generic");
						App.Medicine.Modification.addScar(hostageActor, "vagina", "generic");
						hostageActor.fetishStrength = 65;
						App.Medicine.Modification.addScar(hostageActor, "neck", "surgical", 2);
						r.push(`在${his}的喉咙准备接受手术时尖叫，知道这将是${he}有生以来发出的最后声音。`);
						break;
					case "Degradationism":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.counter.vaginal += 1;
						hostageActor.behavioralFlaw = "none";
						hostageActor.sexualFlaw = "none";
						hostageActor.behavioralQuirk = "advocate";
						hostageActor.sexualQuirk = "romantic";
						hostageActor.fetishStrength = 65;
						r.push(`正在${his}爱床上等待${his}主人前来带${him}进入天堂。`);
						break;
					case "Body Purism":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.boobs += 2000;
						hostageActor.boobsImplant += 2000;
						if (hostageActor.boobsImplant > 10000) {
							hostageActor.boobsImplantType = "hyper fillable";
						}
						hostageActor.butt = 7;
						hostageActor.buttImplant = 4;
						hostageActor.buttImplantType = "fillable";
						hostageActor.behavioralFlaw = "none";
						hostageActor.behavioralQuirk = "insecure";
						hostageActor.sexualFlaw = "crude";
						hostageActor.fetishStrength = 65;
						r.push(`从手术台上下来，立刻因 ${his} 巨大的 ${hostageActor.boobs}cc 植入物的重量而摔倒在地。${He} 快速喊叫起来，不是为了寻求帮助，而是为了在 ${him} 里庆祝这个场合，想要一个阴茎。`);
						break;
					case "Transformation Fetishism":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.counter.vaginal += 1;
						hostageActor.behavioralFlaw = "none";
						hostageActor.sexualFlaw = "none";
						hostageActor.behavioralQuirk = "fitness";
						hostageActor.sexualQuirk = "romantic";
						hostageActor.fetishStrength = 65;
						r.push(`意识到${his}纯净的身体真的很美。`);
						break;
					case "Youth Preferentialism":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.counter.oral += 10;
						hostageActor.counter.vaginal += 10;
						hostageActor.counter.anal += 10;
						hostageActor.behavioralFlaw = "none";
						hostageActor.sexualFlaw = "none";
						hostageActor.behavioralQuirk = "adores women";
						hostageActor.sexualQuirk = "romantic";
						hostageActor.fetishStrength = 65;
						r.push(`开始爱上${his}喜爱${mother2}的身材。`);
						break;
					case "Maturity Preferentialism":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.counter.oral += 10;
						hostageActor.counter.vaginal += 10;
						hostageActor.counter.anal += 10;
						hostageActor.behavioralFlaw = "none";
						hostageActor.sexualFlaw = "none";
						hostageActor.behavioralQuirk = "adores women";
						hostageActor.sexualQuirk = "romantic";
						hostageActor.fetishStrength = 65;
						r.push(`开始爱上 ${his} 精力充沛的朋友。`);
						break;
					case "Slimness Enthusiasm":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.weight = 20;
						hostageActor.boobs += 1500;
						hostageActor.butt = 6;
						hostageActor.sexualFlaw = "none";
						hostageActor.behavioralFlaw = "gluttonous";
						hostageActor.sexualQuirk = "size queen";
						r.push(`起床后立刻因${his}巨大${hostageActor.boobs}cc乳房的重量而摔倒在地。${He}迅速喊叫起来，不是为了寻求帮助，而是为了在${him}中庆祝这个场合。`);
						break;
					case "Asset Expansionism":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.counter.vaginal += 1;
						hostageActor.behavioralFlaw = "none";
						hostageActor.sexualFlaw = "none";
						hostageActor.behavioralQuirk = "fitness";
						hostageActor.sexualQuirk = "tease";
						r.push(`意识到纤细的女性身姿很美。`);
						break;
					case "Pastoralism":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.weight = 20;
						hostageActor.muscles = 50;
						hostageActor.boobs = 700;
						hostageActor.counter.vaginal += 1;
						hostageActor.behavioralFlaw = "none";
						hostageActor.sexualFlaw = "none";
						hostageActor.behavioralQuirk = "fitness";
						hostageActor.sexualQuirk = "romantic";
						hostageActor.fetishStrength = 65;
						r.push(`站上体重秤，惊讶于${he}瘦了多少。${He}展示了一下肌肉，对${himself}咯咯笑着，然后拿起一只哑铃。`);
						break;
					case "Cummunism":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.weight = 50;
						hostageActor.boobs += 1000;
						hostageActor.butt = 5;
						hostageActor.fetishStrength = 65;
						hostageActor.behavioralFlaw = "gluttonous";
						hostageActor.sexualFlaw = "crude";
						r.push(`下床后立刻在……的重量下跌倒在地板上 ${his} immense ${hostageActor.boobs}cc breasts. As ${his} 丰满的肉体颤动着，一股名副其实的乳汁洪流涌出 ${his} breasts; ${he} 呼喊出声，不是求救，而是想要一根鸡巴插进来 ${him} to celebrate this occasion.`);
						break;
					case "Physical Idealism":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.weight = 75;
						hostageActor.boobs += 100;
						hostageActor.butt = 5;
						hostageActor.fetishStrength = 65;
						hostageActor.behavioralFlaw = "gluttonous";
						hostageActor.sexualFlaw = "crude";
						hostageActor.counter.vaginal += 35;
						hostageActor.vagina = 3;
						hostageActor.vaginaTat = "lewd crest";
						r.push(`一边咯咯笑着调情，一边测量 ${his} 的身体并称 ${his} 的体重；${his} 柔软的小腹上标着 280 道记号。“再长 20 公斤，就快到了。哦，别做那副表情，食物还多着呢。”`);
						switch (hostageActor.fetish) {
							case "cumslut":
								hostageActor.counter.oral += 70;
								break;
							case "buttslut":
								hostageActor.counter.anal += 21;
								hostageActor.anus = 3;
								break;
							case "boobs":
								hostageActor.boobs += 100;
								hostageActor.boobsImplant += 100;
								if (hostageActor.boobsImplant > 2000) {
									hostageActor.boobsImplantType = "advanced fillable";
								}
								break;
							case "pregnancy":
								hostageActor.preg++;
								hostageActor.pregWeek = hostageActor.preg;
								SetBellySize(hostageActor);
								discoverPregnancy(hostageActor);
								break;
						}
						break;
					case "Hedonistic Decadence":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.weight = 20;
						hostageActor.muscles = 50;
						hostageActor.boobs = 700;
						hostageActor.counter.vaginal += 1;
						hostageActor.behavioralFlaw = "none";
						hostageActor.sexualFlaw = "none";
						hostageActor.behavioralQuirk = "fitness";
						hostageActor.sexualQuirk = "romantic";
						hostageActor.fetishStrength = 65;
						r.push(`站上体重秤，惊讶于${he}瘦了多少。${He}展示了一下肌肉，对${himself}咯咯笑着，然后拿起一只哑铃。`);
						break;
					case "Chattel Religionism":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.counter.vaginal += 1;
						hostageActor.fetishStrength = 65;
						hostageActor.behavioralFlaw = "none";
						hostageActor.sexualFlaw = "none";
						hostageActor.behavioralQuirk = "cutting";
						hostageActor.sexualQuirk = "unflinching";
						r.push(`急切地准备在城里度过一段时间。`);
						break;
					case "Multiculturalism":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.counter.oral += 25;
						hostageActor.counter.vaginal += 25;
						hostageActor.counter.anal += 25;
						hostageActor.counter.mammary += 25;
						hostageActor.fetishStrength = 65;
						hostageActor.sexualFlaw = "none";
						hostageActor.behavioralFlaw = "devout";
						hostageActor.sexualQuirk = "caring";
						r.push(`练习凭记忆背诵${his}的祷文，心中仍然坚信${he}能够拯救你的生态建筑。`);
						break;
					case "Intellectual Dependency":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.counter.oral += 10;
						hostageActor.counter.vaginal += 10;
						hostageActor.counter.anal += 10;
						hostageActor.intelligenceImplant = Math.clamp(hostageActor.intelligenceImplant + 2, 0, 30);
						hostageActor.skill.oral = Math.clamp(hostageActor.skill.oral + 5, 0, 100);
						hostageActor.skill.entertainment = Math.clamp(hostageActor.skill.entertainment + 5, 0, 100);
						hostageActor.skill.anal = Math.clamp(hostageActor.skill.anal + 5, 0, 100);
						hostageActor.skill.vaginal = Math.clamp(hostageActor.skill.vaginal + 5, 0, 100);
						hostageActor.skill.whoring = Math.clamp(hostageActor.skill.whoring + 5, 0, 100);
						hostageActor.fetishStrength = 65;
						hostageActor.sexualFlaw = "none";
						hostageActor.behavioralFlaw = "none";
						hostageActor.behavioralQuirk = "cutting";
						hostageActor.sexualQuirk = "caring";
						r.push(`勤奋地阅读《爱经》并做笔记。`);
						break;
					case "Slave Professionalism":
						hostageActor.trust += 5;
						hostageActor.devotion += 5;
						hostageActor.intelligenceImplant = Math.clamp(hostageActor.intelligenceImplant - 5, 0, 30);
						hostageActor.intelligence = Math.clamp(hostageActor.intelligence - 10, -100, 100);
						hostageActor.skill.oral = 0;
						hostageActor.skill.entertainment = 0;
						hostageActor.skill.anal = 0;
						hostageActor.skill.vaginal = 0;
						hostageActor.skill.penetrative = 0;
						hostageActor.skill.whoring = 0;
						hostageActor.skill.combat = 0;
						hostageActor.makeup = 4;
						hostageActor.nails = 5;
						hostageActor.shoes = "heels";
						hostageActor.counter.oral += 50;
						hostageActor.counter.vaginal += 50;
						hostageActor.counter.anal += 50;
						hostageActor.vagina = 3;
						hostageActor.anus = 3;
						hostageActor.energy += 5;
						hostageActor.addict += 2;
						hostageActor.hLength += 7;
						hostageActor.fetishStrength = 65;
						hostageActor.sexualFlaw = "none";
						hostageActor.behavioralFlaw = "none";
						hostageActor.behavioralQuirk = "confident";
						hostageActor.sexualQuirk = "perverted";
						hostageActor.vaginaTat = "lewd crest";
						r.push(`努力解决谜题以获得进入超大阴茎杯柜的权限。`);
						break;
					case "Petite Admiration":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.counter.oral += 15;
						hostageActor.counter.vaginal += 10;
						hostageActor.counter.anal += 10;
						hostageActor.behavioralFlaw = "none";
						hostageActor.sexualFlaw = "none";
						hostageActor.behavioralQuirk = "advocate";
						hostageActor.sexualQuirk = "romantic";
						hostageActor.fetishStrength = 65;
						r.push(`开始爱上 ${his} 的大个子朋友。`);
						break;
					case "Statuesque Glorification":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.counter.oral += 5;
						hostageActor.counter.vaginal += 15;
						hostageActor.counter.anal += 15;
						hostageActor.behavioralFlaw = "none";
						hostageActor.sexualFlaw = "none";
						hostageActor.behavioralQuirk = "advocate";
						hostageActor.sexualQuirk = "caring";
						hostageActor.fetishStrength = 65;
						r.push(`开始爱上 ${his} 个子小的朋友。`);
						break;
					default:
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.counter.vaginal += 1;
						hostageActor.fetishStrength = 65;
						hostageActor.behavioralFlaw = "none";
						hostageActor.sexualFlaw = "none";
						hostageActor.behavioralQuirk = "confident";
						hostageActor.sexualQuirk = "caring";
						r.push(`急切地准备在城里度过一段时间。`);
				}
			} else if (V.rival.duration === 16) {
				switch (V.rival.FS.name) {
					case "Racial Subjugationism":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.counter.oral += 40;
						hostageActor.counter.vaginal += 40;
						hostageActor.counter.anal += 20;
						hostageActor.fetishStrength = 100;
						r.push(`走近并拉过${his} ${V.arcologies[0].FSSubjugationistRace}女友们，在性爱前拥抱她们，${his}脸上带着狂喜的神情。`);
						break;
					case "Racial Supremacism":
						hostageActor.trust += 5;
						hostageActor.devotion += 5;
						if (hostageActor.preg < 20 && V.seePreg !== 0) {
							hostageActor.preg = 25;
							hostageActor.pregType = 1;
							hostageActor.pregWeek = hostageActor.preg;
							WombImpregnate(hostageActor, hostageActor.pregType, SID.GENERIC, hostageActor.preg);
							SetBellySize(hostageActor);
							discoverPregnancy(hostageActor);
						}
						if (hostageActor.vagina < 4) {
							hostageActor.vagina = 4;
						}
						if (hostageActor.anus < 4) {
							hostageActor.anus = 4;
						}
						hostageActor.sexualFlaw = "self hating";
						hostageActor.counter.oral += 50;
						hostageActor.counter.vaginal += 50;
						hostageActor.counter.anal += 50;
						hostageActor.counter.mammary += 50;
						hostageActor.fetishStrength = 100;
						/* Make scars worse: */
						App.Medicine.Modification.addScourged(hostageActor);
						r.push(`瘫倒进${his}发臭的简易床，蜷缩成胎儿姿势${(hostageActor.pregKnown === 1) ? ` around ${his} pregnant belly` : ``}。${He}正大声哀求，希望有人，随便谁都好，来救救${him}。`);
						break;
					case "Repopulation Focus":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.counter.oral += 5;
						hostageActor.counter.vaginal += 5;
						hostageActor.counter.anal += 5;
						hostageActor.counter.mammary += 5;
						r.push(`说服一名同伴奴隶放弃${hisU}生育能力。`);
						break;
					case "Eugenics":
						if (V.seeHyperPreg !== 1) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.preg = 31;
							hostageActor.pregType = 8;
							hostageActor.pregWeek = V.rival.duration;
							WombImpregnate(hostageActor, hostageActor.pregType, SID.GENERIC, hostageActor.preg);
							SetBellySize(hostageActor);
							discoverPregnancy(hostageActor, true);
							hostageActor.vagina = 4;
							hostageActor.boobs += 100;
							hostageActor.lactation = 1;
							hostageActor.lactationDuration = 2;
							hostageActor.counter.oral += 100;
							hostageActor.counter.vaginal += 100;
							hostageActor.counter.anal += 100;
							hostageActor.counter.mammary += 100;
							hostageActor.fetishStrength = 100;
							hostageActor.sexualFlaw = "breeder";
							r.push(`在${his}的床上休息，${his}主人的头靠在${his}足月的肚子上。${He}看起来真的很幸福。`);
						} else {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.preg = 31;
							hostageActor.pregType = 40;
							hostageActor.pregWeek = V.rival.duration;
							WombImpregnate(hostageActor, hostageActor.pregType, SID.GENERIC, hostageActor.preg);
							SetBellySize(hostageActor);
							discoverPregnancy(hostageActor, true);
							hostageActor.vagina = 4;
							hostageActor.boobs += 400;
							hostageActor.lactation = 1;
							hostageActor.lactationDuration = 2;
							hostageActor.counter.oral += 100;
							hostageActor.counter.vaginal += 100;
							hostageActor.counter.anal += 100;
							hostageActor.counter.mammary += 100;
							hostageActor.fetishStrength = 100;
							hostageActor.sexualFlaw = "breeder";
							hostageActor.bellySag = 2;
							hostageActor.bellySagPreg = 2;
							r.push(`从${his}紧绷的子宫内淫秽的动作中淫荡地达到高潮。${He}看起来就像${he}希望这一切永远不会结束。`);
						}
						break;
					case "Gender Radicalism":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.counter.vaginal += 1;
						hostageActor.fetishStrength = 100;
						r.push(`拥抱着${his}的主人，${his}脸上带着颇为虔诚的神情。`);
						break;
					case "Gender Fundamentalism":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.anus = 4;
						hostageActor.counter.anal += 10;
						if (V.seeDicks !== 0) {
							hostageActor.dick = 3;
							hostageActor.balls = 2;
							hostageActor.scrotum = 1;
							hostageActor.skill.penetrative = Math.clamp(hostageActor.skill.penetrative + 5, 0, 100);
							hostageActor.counter.penetrative += 10;
						}
						hostageActor.fetishStrength = 100;
						hostageActor.sexualFlaw = "anal addict";
						r.push(`说服一名奴隶认为肛交是最好的性行为。${He} 转身展示插在 ${his} 肛门里的巨大 dildo。`);
						break;
					case "Paternalism":
						hostageActor.trust += 5;
						hostageActor.devotion += 5;
						hostageActor.counter.oral += 50;
						hostageActor.counter.vaginal += 50;
						hostageActor.counter.anal += 50;
						hostageActor.counter.mammary += 50;
						eyeSurgery(hostageActor, "both", "blind");
						hostageActor.piercing.ear.weight = 2;
						hostageActor.piercing.nose.weight = 2;
						hostageActor.piercing.nipple.weight = 2;
						hostageActor.piercing.lips.weight = 1;
						hostageActor.piercing.vagina.weight = 1;
						hostageActor.piercing.anus.weight = 1;
						hostageActor.piercing.genitals.weight = 1;
						hostageActor.piercing.eyebrow.weight = 2;
						hostageActor.piercing.navel.weight = 2;
						hostageActor.piercing.corset.weight = 1;
						hostageActor.piercing.areola.weight = 1;
						hostageActor.piercing.tongue.weight = 2;
						hostageActor.lipsTat = "degradation";
						hostageActor.anusTat = "degradation";
						if (seed < 40) {
							App.Medicine.Modification.addScar(hostageActor, "left breast", "burn", 2);
						} else if (seed < 80) {
							App.Medicine.Modification.addScar(hostageActor, "right breast", "burn", 2);
						} else {
							App.Medicine.Modification.addScar(hostageActor, "left breast", "burn", 2);
							App.Medicine.Modification.addScar(hostageActor, "right breast", "burn", 2);
							App.Medicine.Modification.addScar(hostageActor, "belly", "burn", 2);
						}
						/* Next scene will mention nasty surgical arm scars, but immediately amputate, so adding them here. */
						App.Medicine.Modification.addScar(hostageActor, "left upper arm", "surgical", 2);
						App.Medicine.Modification.addScar(hostageActor, "right upper arm", "surgical", 2);
						App.Medicine.Modification.addScar(hostageActor, "left thigh", "surgical", 2);
						App.Medicine.Modification.addScar(hostageActor, "right thigh", "surgical", 2);
						hostageActor.fetishStrength = 100;
						r.push(`被绑在手术台上，双眼因恐惧而瞪大，两支注射器正朝他们逼近。`);
						break;
					case "Degradationism":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.counter.vaginal += 1;
						hostageActor.fetishStrength = 100;
						r.push(`愉快地与 ${his} 的主人谈论未来。视频以 ${him} 请求一个`);
						if (V.seePreg !== 0) {
							r.push(`impregnation`);
						} else {
							r.push(`elaborate`);
						}
						r.push(`他们结婚时的仪式。`);
						break;
					case "Body Purism":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.boobs += 2000;
						hostageActor.boobsImplant += 2000;
						if (hostageActor.boobsImplant > 10000) {
							hostageActor.boobsImplantType = "hyper fillable";
						}
						hostageActor.fetishStrength = 100;
						hostageActor.sexualFlaw = "breast growth";
						r.push(`让一对平胸奴隶按摩${his}紧绷的${hostageActor.boobs}cc双乳。${He}滔滔不绝地说着，${he}有了${his}硕大的假体后，比${he}像她们一样平胸时快乐多了。`);
						break;
					case "Transformation Fetishism":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.counter.vaginal += 1;
						hostageActor.fetishStrength = 100;
						r.push(`公开展示${his}纯净无瑕的胴体，${his}脸上洋溢着满心欢喜。`);
						break;
					case "Youth Preferentialism":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.fetishStrength = 100;
						hostageActor.counter.oral += 10;
						hostageActor.counter.vaginal += 10;
						hostageActor.counter.anal += 10;
						r.push(`${his}的熟女情人谈论他们未来的婚姻时，${his}幸福地红了脸。`);
						break;
					case "Maturity Preferentialism":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.fetishStrength = 100;
						hostageActor.counter.oral += 10;
						hostageActor.counter.vaginal += 10;
						hostageActor.counter.anal += 10;
						r.push(`${he}幸福地红着脸，谈论${his}未来与${his}年轻情人结婚的事。`);
						break;
					case "Slimness Enthusiasm":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.weight = 50;
						hostageActor.boobs += 1500;
						hostageActor.butt = 7;
						hostageActor.fetishStrength = 100;
						hostageActor.sexualFlaw = "breast growth";
						r.push(`让一对平胸奴隶按摩${his}大到令人无法动弹的${hostageActor.boobs}cc乳房。${He}滔滔不绝地说着，${he}拥有${his}硕大的乳房和臀部后，比${he}像她们一样平胸时快乐多了。`);
						break;
					case "Asset Expansionism":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.counter.vaginal += 1;
						r.push(`公开炫耀${his}纤细光滑的身体，${his}脸上满是喜悦。`);
						break;
					case "Pastoralism":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.weight = 0;
						hostageActor.muscles = 75;
						hostageActor.boobs = 400;
						hostageActor.counter.vaginal += 1;
						hostageActor.fetishStrength = 100;
						r.push(`在一场强壮${woman}比赛中卧推一个相当大的哑铃。当${he}获得第一名时，${He}欣喜若狂。`);
						break;
					case "Cummunism":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.weight = 100;
						hostageActor.boobs += 100;
						hostageActor.butt = 6;
						hostageActor.fetishStrength = 100;
						hostageActor.sexualFlaw = "breast growth";
						r.push(`${his} 被固定住，${hostageActor.boobs}cc 的乳房、硕大的屁股和母牛般的身体被三个苗条奴隶揉捏着。${He} 喋喋不休地讲着，${he} 如今有 ${his} 这些丰厚的本钱，可比 ${he} 当年瘦得像她们那样时快乐多了。`);
						break;
					case "Physical Idealism":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.weight = 100;
						hostageActor.boobs += 100;
						hostageActor.butt = 6;
						hostageActor.fetishStrength = 100;
						hostageActor.counter.vaginal += 40;
						hostageActor.vagina = 4;
						r.push(`一边咯咯笑着调情，一边有人揉捏抚摸着${his}松弛的身体，同时称量${his}的体重；${his}的肚子大得你已经分辨不出上面画了多少道计数记号了。“自你来到这里已经涨了55公斤；现在可真够大的，对吧？”`);
						switch (hostageActor.fetish) {
							case "cumslut":
								hostageActor.counter.oral += 70;
								break;
							case "buttslut":
								hostageActor.counter.anal += 35;
								hostageActor.anus = 3;
								break;
							case "boobs":
								hostageActor.boobs += 100;
								hostageActor.boobsImplant += 100;
								if (hostageActor.boobsImplant > 2000) {
									hostageActor.boobsImplantType = "advanced fillable";
								}
								break;
							case "pregnancy":
								hostageActor.preg++;
								hostageActor.pregWeek++;
								SetBellySize(hostageActor);
								discoverPregnancy(hostageActor);
								break;
						}
						break;
					case "Hedonistic Decadence":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.weight = 0;
						hostageActor.muscles = 75;
						hostageActor.boobs = 400;
						hostageActor.counter.vaginal += 1;
						hostageActor.fetishStrength = 100;
						r.push(`在一场强壮${woman}比赛中卧推一个相当大的哑铃。当${he}获得第一名时，${He}欣喜若狂。`);
						break;
					case "Chattel Religionism":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.counter.vaginal += 1;
						hostageActor.fetishStrength = 100;
						r.push(`和一群新来的奴隶聊天，解释住在这座生态建筑里有多好。`);
						break;
					case "Multiculturalism":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.counter.oral += 50;
						hostageActor.counter.vaginal += 50;
						hostageActor.counter.anal += 50;
						hostageActor.counter.mammary += 50;
						hostageActor.fetishStrength = 100;
						hostageActor.sexualFlaw = "neglectful";
						r.push(`结束了一场关于如何获得幸福的布道。${He} 对着镜头微笑，说现在皈依还不算晚。`);
						break;
					case "Intellectual Dependency":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.counter.oral += 10;
						hostageActor.counter.vaginal += 10;
						hostageActor.counter.anal += 10;
						hostageActor.intelligenceImplant = Math.clamp(hostageActor.intelligenceImplant + 2, 0, 30);
						hostageActor.skill.oral = Math.clamp(hostageActor.skill.oral + 5, 0, 100);
						hostageActor.skill.entertainment = Math.clamp(hostageActor.skill.entertainment + 5, 0, 100);
						hostageActor.skill.anal = Math.clamp(hostageActor.skill.anal + 5, 0, 100);
						hostageActor.skill.vaginal = Math.clamp(hostageActor.skill.vaginal + 5, 0, 100);
						hostageActor.skill.whoring = Math.clamp(hostageActor.skill.whoring + 5, 0, 100);
						hostageActor.fetishStrength = 100;
						r.push(`给一群新奴隶上课，讲解在这座生态建筑里对他们有什么期望。`);
						break;
					case "Slave Professionalism":
						hostageActor.trust += 5;
						hostageActor.devotion += 5;
						hostageActor.intelligenceImplant = Math.clamp(hostageActor.intelligenceImplant - 5, 0, 30);
						hostageActor.intelligence = Math.clamp(hostageActor.intelligence - 10, -100, 100);
						hostageActor.counter.oral += 70;
						hostageActor.counter.vaginal += 40;
						hostageActor.counter.anal += 30;
						hostageActor.energy += 5;
						hostageActor.addict += 2;
						hostageActor.fetishStrength = 100;
						hostageActor.piercing.tongue.weight = 1;
						hostageActor.stampTat = "'公主' 纹在 $his 的臀部上。";
						hostageActor.hLength += 7;
						hostageActor.lips = Math.clamp(hostageActor.lips + 5, 0, 100);
						r.push(`咯咯笑着和一群女明星聊天，她们试图从路过的行人那里引诱一次快速的性交。`);
						if (V.seePreg !== 0) {
							hostageActor.preg = 8;
							hostageActor.pregType = 1;
							hostageActor.pregWeek = 8;
							WombImpregnate(hostageActor, hostageActor.pregType, SID.GENERIC, hostageActor.preg);
							SetBellySize(hostageActor);
							discoverPregnancy(hostageActor);
							r.push(`一个非常怀孕的妓女戳了戳${his}的腹部，宣称${him}怀孕了，而${he}则轻描淡写地将其视为`);
							r.push(Spoken(hostageActor, `“显然是吸了太多鸡巴。”`));
						}
						break;
					case "Petite Admiration":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.fetishStrength = 100;
						hostageActor.counter.oral += 15;
						hostageActor.counter.vaginal += 7;
						hostageActor.counter.anal += 7;
						r.push(`${his}的巨人情人谈论他们未来的婚姻时，${his}幸福地红了脸。`);
						break;
					case "Statuesque Glorification":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.fetishStrength = 100;
						hostageActor.counter.oral += 7;
						hostageActor.counter.vaginal += 15;
						hostageActor.counter.anal += 15;
						r.push(`${he}幸福地红着脸，谈论${his}未来与${his}小情人结婚的事。`);
						break;
					default:
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.counter.vaginal += 1;
						hostageActor.fetishStrength = 100;
						r.push(`和一群新来的奴隶聊天，解释住在这座生态建筑里有多好。`);
				}
			} else if (V.rival.duration === 21) {
				switch (V.rival.FS.name) {
					case "Racial Subjugationism":
						hostageActor.counter.oral += 50;
						hostageActor.counter.vaginal += 50;
						hostageActor.counter.anal += 50;
						r.push(`正在接受采访。${He}滔滔不绝地夸赞${V.arcologies[0].FSSubjugationistRace}人民多么伟大，以及有些人竟认为他们几乎不算人，是多么可怕。`);
						break;
					case "Racial Supremacism":
						if (hostageActor.preg < 35 && V.seePreg !== 0) {
							hostageActor.preg = 32;
							hostageActor.pregType = 1;
							discoverPregnancy(hostageActor);
							hostageActor.pregWeek = hostageActor.preg;
							WombImpregnate(hostageActor, hostageActor.pregType, SID.GENERIC, hostageActor.preg);
							SetBellySize(hostageActor);
						}
						hostageActor.counter.oral += 50;
						hostageActor.counter.vaginal += 50;
						hostageActor.counter.anal += 50;
						hostageActor.counter.mammary += 50;
						hostageActor.lactation = 1;
						hostageActor.lactationDuration = 2;
						/* Make scars worse: */
						App.Medicine.Modification.addScourged(hostageActor);
						App.Medicine.Modification.addScar(hostageActor, "left cheek", "generic", 3);
						App.Medicine.Modification.addScar(hostageActor, "right cheek", "generic", 3);
						App.Medicine.Modification.addScar(hostageActor, "left lower arm", "generic", 2);
						App.Medicine.Modification.addScar(hostageActor, "right lower arm", "generic", 3);
						r.push(`在一对奴隶贩子的威胁下`);
						if (V.seePreg !== 0 && (hostageActor.pregKnown === 1 || visiblyPregnant(hostageActor))) {
							r.push(`${his} ${hostageActor.pregKnown === 1 ? `possible ` : ``}pregnancy.`);
						} else {
							r.push(`${him}.`);
						}
						r.push(`${He} 一遍又一遍地挡下重击，直到 ${he} 几乎站不稳。随着最后狠狠一脚踢在头上，${he} 倒在地板上，一动不动。几秒后，${he} 挣扎着站起身，${his} 满是血迹的脸上神情茫然。`);
						break;
					case "Repopulation Focus":
						hostageActor.counter.oral += 5;
						hostageActor.counter.vaginal += 5;
						hostageActor.counter.anal += 5;
						hostageActor.counter.mammary += 5;
						r.push(`接受采访。${He} 滔滔不绝地谈论只有社会中最优秀的人才有资格繁衍有多重要，以及某些人让如此多被浪费的生命降生是多么骇人听闻。`);
						break;
					case "Eugenics":
						if (V.seeHyperPreg !== 1) {
							hostageActor.preg = 1;
							hostageActor.pregType = 8;
							hostageActor.pregWeek = 1;
							hostageActor.pregWeek = 1;
							WombImpregnate(hostageActor, hostageActor.pregType, SID.GENERIC, hostageActor.preg);
							SetBellySize(hostageActor);
							discoverPregnancy(hostageActor, true);
							hostageActor.vagina = 5;
							if (hostageActor.counter.births < 1) {
								hostageActor.counter.births = 1;
								hostageActor.counter.birthsTotal += 1;
							}
							hostageActor.counter.oral += 100;
							hostageActor.counter.vaginal += 100;
							hostageActor.counter.anal += 100;
							hostageActor.counter.mammary += 100;
							hostageActor.bellySag = 2;
							hostageActor.bellySagPreg = 2;
						} else {
							hostageActor.preg = 1;
							hostageActor.pregType = 40;
							hostageActor.pregWeek = 1;
							WombImpregnate(hostageActor, hostageActor.pregType, SID.GENERIC, hostageActor.preg);
							SetBellySize(hostageActor);
							discoverPregnancy(hostageActor, true);
							hostageActor.vagina = 5;
							if (hostageActor.counter.births < 50) {
								hostageActor.counter.births = 20;
								hostageActor.counter.birthsTotal += 20;
							}
							hostageActor.counter.oral += 100;
							hostageActor.counter.vaginal += 100;
							hostageActor.counter.anal += 100;
							hostageActor.counter.mammary += 100;
							hostageActor.bellySag = 5;
							hostageActor.bellySagPreg = 5;
						}
						r.push(`正在接受采访。${He}滔滔不绝地讲述女人怀孕并尽可能多生孩子有多么重要，以及有些人剥夺女人最重要的使命是多么可怕。${he}还没来得及继续说下去，${his}的羊水就破了，${he}瘫倒在地。你厌恶地关掉视频，不想再看接下来会发生什么。`);
						break;
					case "Gender Radicalism":
						hostageActor.counter.vaginal += 1;
						if (V.seePreg !== 0) {
							hostageActor.preg = 8;
							hostageActor.pregType = 1;
							hostageActor.pregWeek = 8;
							WombImpregnate(hostageActor, hostageActor.pregType, SID.GENERIC, hostageActor.preg);
							SetBellySize(hostageActor);
							discoverPregnancy(hostageActor);
						}
						r.push(`正在接受采访。${He}滔滔不绝地夸赞，知道有人一直关注${his}的安全和健康，这种感觉有多棒，作为一个传统的 ${hostageActor.actualAge < 16 ? `${girl}` : `${woman}`}, 以及有些人想要模糊性别界限是多么可怕。`);
						break;
					case "Gender Fundamentalism":
						hostageActor.counter.anal += 10;
						if (V.seeDicks !== 0) {
							hostageActor.dick = 4;
							hostageActor.balls = 4;
							hostageActor.scrotum = 2;
							hostageActor.skill.penetrative = Math.clamp(hostageActor.skill.penetrative + 5, 0, 100);
							hostageActor.counter.penetrative += 10;
						}
						r.push(`接受采访。${He} 对于被肛交的感觉赞不绝口，并且 ${he} 从不需要担心怀孕的问题。${He} 则继续谈论一些人想要剥夺人们这种美妙感觉是多么糟糕。`);
						break;
					case "Paternalism":
						hostageActor.trust -= 5;
						hostageActor.devotion -= 5;
						hostageActor.counter.oral += 50;
						hostageActor.counter.vaginal += 50;
						hostageActor.counter.anal += 50;
						hostageActor.counter.mammary += 50;
						removeLimbs(hostageActor, "all");
						hostageActor.piercing.ear.weight = 2;
						hostageActor.piercing.nose.weight = 2;
						hostageActor.piercing.nipple.weight = 2;
						hostageActor.piercing.lips.weight = 2;
						hostageActor.piercing.vagina.weight = 2;
						hostageActor.piercing.anus.weight = 2;
						hostageActor.piercing.genitals.weight = 2;
						hostageActor.piercing.eyebrow.weight = 2;
						hostageActor.piercing.navel.weight = 2;
						hostageActor.piercing.corset.weight = 1;
						hostageActor.piercing.areola.weight = 1;
						hostageActor.piercing.tongue.weight = 2;
						if (seed < 40) {
							App.Medicine.Modification.addScar(hostageActor, "anus", "burn", 2);
						} else if (seed < 80) {
							App.Medicine.Modification.addScar(hostageActor, "vagina", "burn", 2);
						} else {
							App.Medicine.Modification.addScar(hostageActor, "anus", "burn", 2);
							App.Medicine.Modification.addScar(hostageActor, "vagina", "burn", 2);
							App.Medicine.Modification.addScar(hostageActor, "left cheek", "burn", 2);
						}
						r.push(`被绑在手术台上，${his} 赤裸的手臂和腿上布满手术痕迹。${His} 的脸因极度恐惧而扭曲，${he} 听见运转中的锯子朝 ${his} 的右臂放下。当锯子接触时，${his} 的嘴大张，发出无声的尖叫，直到 ${his} 的手臂被完全锯断才停止。当锯子接触到 ${his} 的另一条手臂时，${his} 无声的尖叫彻底停止，${his} 的精神已经完全崩溃。你感到恶心，提前关掉了视频，对你刚才看到的一切感到厌恶。`);
						break;
					case "Degradationism":
						hostageActor.counter.vaginal += 1;
						if (V.seePreg !== 0) {
							hostageActor.preg = 14;
							hostageActor.pregType = 1;
							hostageActor.pregWeek = 14;
							WombImpregnate(hostageActor, hostageActor.pregType, SID.GENERIC, hostageActor.preg);
							SetBellySize(hostageActor);
							discoverPregnancy(hostageActor);
						}
						r.push(`以及${his}的主人在婚礼上站在圣坛前。`);
						if (hostageActor.pregKnown === 1) {
							r.push(`看来${he}等不及了，因为${his}的肚子已经显露出早期怀孕的迹象。`);
						}
						break;
					case "Body Purism":
						hostageActor.boobs = 50000;
						hostageActor.boobsImplant = 45000;
						hostageActor.boobsImplantType = "hyper fillable";
						r.push(`接受采访。${He} 滔滔不绝地讲述自己体内硅胶比 ${girl} 还多感觉有多棒，以及有些人想剥夺 ${girl}s 这种快感是多么可怕。`);
						break;
					case "Transformation Fetishism":
						hostageActor.counter.vaginal += 1;
						r.push(`接受采访。${He}滔滔不绝地讲述没有植入物是多么美妙，以及有些人强迫给奴隶植入不人道的植入物是多么可怕。`);
						break;
					case "Youth Preferentialism":
						hostageActor.counter.oral += 20;
						hostageActor.counter.vaginal += 20;
						hostageActor.counter.anal += 20;
						r.push(`与 ${his} 年长的 ${wife2} 一起接受采访。${He} 滔滔不绝地讲述恋爱感觉有多美好，还说要是某些人得逞，${he} 就永远体验不到这种幸福。`);
						break;
					case "Maturity Preferentialism":
						hostageActor.counter.oral += 20;
						hostageActor.counter.vaginal += 20;
						hostageActor.counter.anal += 20;
						r.push(`与 ${his} 年轻的 ${wife2} 一起接受采访。${He} 滔滔不绝地讲述恋爱感觉有多美好，还说要是某些人得逞，${he} 就永远体验不到这种幸福。`);
						break;
					case "Slimness Enthusiasm":
						hostageActor.boobs = 50000;
						hostageActor.weight = 100;
						hostageActor.butt = 9;
						r.push(`正在接受采访。${He} 对于成为比 ${girl} 更多的乳房感到非常兴奋，同时又对有些人想让 ${girl} 保持瘦小的牙签身材感到非常糟糕。`);
						break;
					case "Asset Expansionism":
						hostageActor.counter.vaginal += 1;
						r.push(`正在接受采访。${He}滔滔不绝地说变得更苗条、更健康感觉有多棒，又说有些人想让${girl}们永远只是臃肿的母牛，真是太可怕了。`);
						break;
					case "Pastoralism":
						hostageActor.muscles = 100;
						hostageActor.counter.vaginal += 1;
						r.push(`接受采访。${He} 滔滔不绝地讲述成为轮廓分明的女神感觉有多棒，以及有些人想把 ${girl}s 保持为肥胖${(V.seePreg !== 0) ? `, pregnant,` : ``} milky cows.`);
						break;
					case "Cummunism":
						hostageActor.boobs = 24300;
						hostageActor.weight = 100;
						r.push(`正在接受采访。${He}滔滔不绝地说着如此柔软的感觉有多好，以及${he}能喂养${his}的人有多开心。${He}接着说道，有些人希望奴隶结实精瘦，而不是像母亲一样供养他人，这有多糟糕。`);
						break;
					case "Physical Idealism":
						hostageActor.weight = 150;
						hostageActor.boobs += 100;
						hostageActor.butt = 6;
						hostageActor.fetishStrength = 100;
						hostageActor.counter.vaginal += 60;
						hostageActor.vagina = 5;
						r.push(`呻吟着，${he}用一只手把食物塞进${his}的嘴里，另一只手则抚摸着${his}恋人的身体。"对不起，这周我没有${his}的体重给你。你看，当${he}踩上秤的时候，${he}把秤弄坏了。嗯，我想这已经告诉你很多了。不过，我还有另一个惊喜要给你！${SlaveFullName(hostageActor)}，你愿意自己告诉他们吗？" ${He}喊道，同时把碎屑四处洒落，`);
						switch (hostageActor.fetish) {
							case "submissive":
								r.push(Spoken(hostageActor, `我整个星期都没高潮过，但我确保把每一个情人都带到高潮！这就是我最爱的，看着他们满脸满足地在我体内射精时的表情！`));
								hostageActor.sexualFlaw = "neglectful";
								break;
							case "cumslut":
								r.push(Spoken(hostageActor, `"我整天吸阴茎，吃饭时都有精液混在其中，但还是不够！如果可以的话，我会喝到精液直到胀死！"`));
								hostageActor.counter.oral += 70;
								hostageActor.sexualFlaw = "cum addict";
								break;
							case "humiliation":
								r.push(Spoken(hostageActor, `“我喜欢参加群交，成为众人瞩目的中心！你根本无法体会同时取悦十五个男人的感觉！”`));
								hostageActor.sexualFlaw = "attention whore";
								break;
							case "buttslut":
								r.push(Spoken(hostageActor, `“我超爱从后面插！我整天都被肛得爽，当没有 dick 插进我屁股的时候，我就用我们最大的 dildo 从后面狠狠顶进去！”`));
								hostageActor.counter.anal += 45;
								hostageActor.anus = 4;
								hostageActor.sexualFlaw = "anal addict";
								break;
							case "boobs":
								r.push(Spoken(hostageActor, `"我爱我的大乳房，看着它们变得更大时我会兴奋！"`));
								hostageActor.boobs += 100;
								hostageActor.boobsImplant += 100;
								if (hostageActor.boobsImplant > 2000) {
									hostageActor.boobsImplantType = "advanced fillable";
								}
								hostageActor.sexualFlaw = "breast growth";
								break;
							case "sadist":
								r.push(Spoken(hostageActor, `"没有什么比压碎我爱人睾丸更让我兴奋了！或者可能是鞭打、切割它们……或者任何让它们流血的事情……"`));
								hostageActor.sexualFlaw = "malicious";
								break;
							case "masochist":
								r.push(Spoken(hostageActor, `"我最喜欢把最肥腻的食物塞满嘴巴！我要心脏病发作，我迫不及待，因为我是个肮脏的妓女，我应得这样的惩罚！"`));
								hostageActor.sexualFlaw = "self hating";
								break;
							case "dom":
								r.push(Spoken(hostageActor, `“没有什么比强迫新奴隶伺候我更让我兴奋的了！我喜欢她们挣扎反抗我时的反应！”`));
								hostageActor.sexualFlaw = "abusive";
								break;
							case "pregnancy":
								r.push(Spoken(hostageActor, `“你知道我怀孕了吧！现在已经${hostageActor.preg}周了，知道吗？我一直都想怀孕！一直！”`));
								hostageActor.preg++;
								hostageActor.pregWeek++;
								SetBellySize(hostageActor);
								discoverPregnancy(hostageActor);
								hostageActor.sexualFlaw = "breeder";
								break;
						}
						break;
					case "Hedonistic Decadence":
						hostageActor.muscles = 100;
						hostageActor.counter.vaginal += 1;
						r.push(`正在接受采访。${He}滔滔不绝地说着成为轮廓分明的女神感觉有多棒，以及有些人竟想继续让${girl}们当肥胖邋遢的肉块有多糟糕。`);
						break;
					case "Chattel Religionism":
						hostageActor.counter.vaginal += 1;
						r.push(`正在接受采访。${He} 滔滔不绝地赞美着能够在肉体与精神上体验各种阶层与文化是多么美妙。`);
						break;
					case "Multiculturalism":
						hostageActor.counter.oral += 100;
						hostageActor.counter.vaginal += 100;
						hostageActor.counter.anal += 100;
						hostageActor.counter.mammary += 100;
						r.push(`正在公开布道。${He}宣称，若能拯救不信者，${he}会乐意把他们的每一根阴茎都纳入${his}体内；如果${he}能做到，同时纳入也行。`);
						break;
					case "Intellectual Dependency":
						hostageActor.counter.oral += 10;
						hostageActor.counter.vaginal += 10;
						hostageActor.counter.anal += 10;
						hostageActor.intelligenceImplant = 30;
						hostageActor.skill.oral = 100;
						hostageActor.skill.entertainment = 100;
						hostageActor.skill.anal = 100;
						hostageActor.skill.vaginal = 100;
						hostageActor.skill.whoring = 100;
						r.push(`为${his}的主人敲定一笔生意。到会议结束时，客户已被${his}娴熟的“谈判”弄得筋疲力尽，急切地想听听托付给${him}的条款。`);
						break;
					case "Slave Professionalism":
						hostageActor.intelligenceImplant = 0;
						hostageActor.intelligence = -100;
						hostageActor.counter.oral += 100;
						hostageActor.counter.vaginal += 100;
						hostageActor.counter.anal += 100;
						hostageActor.energy = 100;
						hostageActor.lips = Math.clamp(hostageActor.lips + 5, 0, 100);
						if (hostageActor.preg > 0) {
							hostageActor.preg++;
							hostageActor.pregWeek++;
							SetBellySize(hostageActor);
						}
						hostageActor.sexualFlaw = "attention whore";
						hostageActor.hLength += 7;
						hostageActor.career = "a bimbo";
						r.push(`参与一场盛大的群交。几次试图引起${his}的注意，但${his}的身体被${his}的性欲支配，${he}对周围充耳不闻。视频长达数小时。`);
						break;
					case "Petite Admiration":
						hostageActor.counter.oral += 40;
						hostageActor.counter.vaginal += 20;
						hostageActor.counter.anal += 20;
						r.push(`与 ${his} 一起接受采访，${his} 是 ${wife2} 的两倍，${He} 滔滔不绝地说恋爱感觉有多棒，还说如果遂了某些人的意，${he} 永远都体会不到这种幸福。`);
						break;
					case "Statuesque Glorification":
						hostageActor.counter.oral += 10;
						hostageActor.counter.vaginal += 30;
						hostageActor.counter.anal += 30;
						r.push(`与 ${his} 一起接受采访，${his} 是 ${wife2} 的一半，${He} 滔滔不绝地说恋爱感觉有多棒，还说如果遂了某些人的意，${he} 永远都体会不到这种幸福。`);
						break;
					default:
						hostageActor.counter.vaginal += 1;
						r.push(`正在接受采访。${He} 滔滔不绝地赞美着能够在肉体与精神上体验各种阶层与文化是多么美妙。`);
				}
			} else if (V.rival.duration >= 30) {
				V.rival.hostageState = 0;
				switch (V.rival.FS.name) {
					case "Racial Subjugationism":
						r.push(`“在找${SlaveFullName(hostageActor)}？真不巧，我一想到你那肮脏的小手可能碰到${him}就受不了，所以我把${him}和${his}的情人们送到了很远的地方。一个你永远找不到他们的地方。我敢打赌”`);
						break;
					case "Racial Supremacism":
						r.push(`"在找${SlaveFullName(hostageActor)}吗？太糟糕了，那个可怜的 bitch 死了`);
						if (V.seePreg !== 0) {
							r.push(`试图生下${his}的孩子。`);
						} else {
							r.push(`因与${his}的客人“玩”得太过了。`);
						}
						r.push(`诊所里也有很多空位，但像${him}这样的奴隶不值得花那些钱，你懂吧？我该再找些你认识的人，让咱们的小游戏继续下`);
						break;
					case "Repopulation Focus":
						r.push(`“在找${SlaveFullName(hostageActor)}？真可惜，我可不忍心想到你那肮脏的小手会碰到${him}，所以我把${him}送得远远的。送到你永远找不到${him}的地方。我敢打赌那”`);
						break;
					case "Eugenics":
						r.push(`“在找${SlaveFullName(hostageActor)}？真可惜，我可不忍心想到你那肮脏的小手会碰到${him}，所以我把${him}送得远远的。送到你永远找不到${him}的地方。我敢打赌那”`);
						break;
					case "Gender Radicalism":
						r.push(`“在找 ${SlaveFullName(hostageActor)} 吗？很遗憾，我一想到你那肮脏的小手可能碰到 ${him} 就受不了，所以我把 ${him} 送得远远的。我当然会想念 ${him}，但我绝不会让你得到 ${him}。是不是气得够呛”`);
						break;
					case "Gender Fundamentalism":
						r.push(`“在找 ${SlaveFullName(hostageActor)} 吗？很遗憾，${he} 被一根对 ${his} 屁股来说有点太大的鸡巴操坏了 ${his} 括约肌。${He} 走了，去了很远的地方休养。但我永远不会告诉你在哪，是不是气得够呛”`);
						break;
					case "Paternalism":
						r.push(`"在找${SlaveFullName(hostageActor)}？太可惜了，${he}被踢来踢去，稍微有点过头了。在${he}当然坏掉之前，我们和${him}玩得很开心……说起来，你还有别的爱的人吗，或者哪怕是认识的人？我应该把他们弄来，让咱们的小游戏继续`);
						break;
					case "Degradationism":
						r.push(`“在找${SlaveFullName(hostageActor)}？真可惜，我实在不忍心想象你那肮脏的小手会有机会碰到${him}，所以我把${him}送去了很远的地方。当然，我会想念${him}，但我绝不会让你得到${him}。我会保证${him}安全”`);
						break;
					case "Body Purism":
						r.push(`"在找${SlaveFullName(hostageActor)}吗？太糟糕了，显然植入物太大了。${His}的乳房直接爆开，不过没能救下${him}。肯定非常想念和那些气球玩耍。我应该去找到更多你认识的人，让我们的小游戏继续进行下去。"`);
						break;
					case "Transformation Fetishism":
						r.push(`“在找${SlaveFullName(hostageActor)}？真可惜，我可不忍心想到你那肮脏的小手会碰到${him}，所以我把${him}送得远远的。送到你永远找不到${him}的地方。我敢打赌那”`);
						break;
					case "Youth Preferentialism":
						r.push(`“在找${SlaveFullName(hostageActor)}？真不巧，我一想到你那肮脏的小手可能碰到${him}就受不了，所以我把${him}和${his}的情人送到了很远的地方。一个你永远找不到他们的地方。我敢打赌”`);
						break;
					case "Maturity Preferentialism":
						r.push(`“在找${SlaveFullName(hostageActor)}？真不巧，我一想到你那肮脏的小手可能碰到${him}就受不了，所以我把${him}和${his}的情人送到了很远的地方。一个你永远找不到他们的地方。我敢打赌”`);
						break;
					case "Slimness Enthusiasm":
						r.push(`“在找${SlaveFullName(hostageActor)}？太可惜了，显然那些生长药物有很大的副作用。基本上全身都长了癌症。不过肯定会怀念玩那对大奶子的。我该去找更多你认识的人，把我们的小游戏继续下去”`);
						break;
					case "Asset Expansionism":
						r.push(`“在找${SlaveFullName(hostageActor)}？真可惜，我可不忍心想到你那肮脏的小手会碰到${him}，所以我把${him}送得远远的。送到你永远找不到${him}的地方。我敢打赌那”`);
						break;
					case "Pastoralism":
						r.push(`“在找 ${SlaveFullName(hostageActor)} 吗？很遗憾，我一想到你那肮脏的小手可能碰到 ${him} 就受不了，所以我把 ${him} 送得远远的。我当然会想念 ${him}，但我绝不会让你得到 ${him}。是不是气得够呛”`);
						break;
					case "Physical Idealism":
						r.push(`"在寻找 ${SlaveFullName(hostageActor)}？太糟糕了，显然变得那么胖对心脏不好，谁会想到呢？肯定很想念玩弄那些褶皱；${he} 那么多晃动，当我与 ${him} 交配时。我应该去找到更多你认识的人，让他们变胖，继续我们的小游戏。"`);
						break;
					case "Hedonistic Decadence":
						r.push(`“在找 ${SlaveFullName(hostageActor)} 吗？很遗憾，我一想到你那肮脏的小手可能碰到 ${him} 就受不了，所以我把 ${him} 送得远远的。我当然会想念 ${him}，但我绝不会让你得到 ${him}。是不是气得够呛”`);
						break;
					case "Chattel Religionism":
						r.push(`“在找${SlaveFullName(hostageActor)}？真可惜，我可不忍心想到你那肮脏的小手会碰到${him}，所以我把${him}送得远远的。送到你永远找不到${him}的地方。我敢打赌那”`);
						break;
					case "Multiculturalism":
						r.push(`“在找${SlaveFullName(hostageActor)}？真可惜，${he}为了你的生态建筑得救，决定让${himself}殉道。被操到${his}身体垮掉。当然，我在${his}最后时刻好好享用了${him}，别担心，${he}是笑着死的。我该再去猎杀更多你认识的人，让咱们的小游戏继续下去”`);
						break;
					case "Intellectual Dependency":
						r.push(`“在找${SlaveFullName(hostageActor)}？真可惜，${he}算了算，认定我在这件事中保住${him}的几率太低，${he}应该躲起来，等安全了再回来。${He}现在是个训练有素的${girl}，所以我信任${him}，而且就算我输掉这场战争，采纳${his}的建议也依然值得，只为不让你得到你的奖品。我敢打赌那”`);
						break;
					case "Slave Professionalism":
						r.push(`“在找${SlaveFullName(hostageActor)}？真可惜，那婊子蠢得很，${he}根本看不懂那些警告信号，为了去干一炮冲下湿滑的楼梯，摔断了${his}脖子。${He}确实挺好玩，这点没法否认。死法就跟${he}活着时一样，满脑子想着吸鸡巴。跟你差不多，实际上”`);
						break;
					case "Petite Admiration":
						r.push(`“在找${SlaveFullName(hostageActor)}？真不巧，我一想到你那肮脏的小手可能碰到${him}就受不了，所以我把${him}和${his}的情人送到了很远的地方。一个你永远找不到他们的地方。我敢打赌”`);
						break;
					case "Statuesque Glorification":
						r.push(`“在找${SlaveFullName(hostageActor)}？真不巧，我一想到你那肮脏的小手可能碰到${him}就受不了，所以我把${him}和${his}的情人送到了很远的地方。一个你永远找不到他们的地方。我敢打赌”`);
						break;
					default:
						r.push(`“在找${SlaveFullName(hostageActor)}？真可惜，我可不忍心想到你那肮脏的小手会碰到${him}，所以我把${him}送得远远的。送到你永远找不到${him}的地方。我敢打赌那”`);
				}
				r.push(`- You end the call.`);
			} else {
				const hostageAction = [];
				switch (V.rival.FS.name) {
					case "Racial Subjugationism":
						if (V.rival.duration <= 5) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.counter.oral += 10;
							hostageActor.counter.vaginal += 10;
							hostageActor.counter.anal += 10;
							hostageAction.push(`挣扎着想要挣脱一双${V.arcologies[0].FSSubjugationistRace} ${girlU}的抓握。`);
							hostageAction.push(`挣扎着避免给${addA(V.arcologies[0].FSSubjugationistRace)}${girlU}口交。`);
							hostageAction.push(`边喊边被 ${he} 强行插入 ${addA(V.arcologies[0].FSSubjugationistRace)} ${girlU}。`);
						} else if (V.rival.duration <= 10) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.fetishStrength += 5;
							hostageActor.counter.oral += 10;
							hostageActor.counter.vaginal += 10;
							hostageActor.counter.anal += 10;
							hostageAction.push(`轻声哭泣，同时一对 ${V.arcologies[0].FSSubjugationistRace} ${girlU} 抚摸着 ${him}。`);
							hostageAction.push(`不情愿地给${addA(V.arcologies[0].FSSubjugationistRace)} ${girlU}口交。`);
							hostageAction.push(`哭泣着，当 ${he} 被 ${addA(V.arcologies[0].FSSubjugationistRace)} ${girlU} 操弄时。`);
						} else if (V.rival.duration <= 15) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.fetishStrength += 5;
							hostageActor.counter.oral += 20;
							hostageActor.counter.vaginal += 20;
							hostageActor.counter.anal += 20;
							hostageAction.push(`和一对${V.arcologies[0].FSSubjugationistRace} ${girlU}鬼混。`);
							hostageAction.push(`给 ${addA(V.arcologies[0].FSSubjugationistRace)} 的 ${girlU} 口交。`);
							hostageAction.push(`喘息着，因为${he}被${addA(V.arcologies[0].FSSubjugationistRace)}${girlU}强奸了。`);
						} else if (V.rival.duration <= 20) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.counter.oral += 40;
							hostageActor.counter.vaginal += 40;
							hostageActor.counter.anal += 20;
							hostageAction.push(`与一对${V.arcologies[0].FSSubjugationistRace} ${girlU}进行三人行。`);
							hostageAction.push(`急切地为${addA(V.arcologies[0].FSSubjugationistRace)}进行${girlU}口交。`);
							hostageAction.push(`呻吟着，当 ${he} 被 ${addA(V.arcologies[0].FSSubjugationistRace)} ${girlU} 操弄时。`);
						} else {
							hostageActor.counter.oral += 50;
							hostageActor.counter.vaginal += 50;
							hostageActor.counter.anal += 50;
							hostageAction.push(`与${his}最喜欢的两名${V.arcologies[0].FSSubjugationistRace} ${girlU}做爱。`);
							hostageAction.push(`热情地为${addA(V.arcologies[0].FSSubjugationistRace)}${girlU}口交。`);
							hostageAction.push(`热情地扭动着${his}的臀部，${he}正被${addA(V.arcologies[0].FSSubjugationistRace)} ${girlU}操着。`);
						}
						break;
					case "Racial Supremacism":
						if (V.rival.duration <= 5) {
							hostageActor.trust += 5;
							hostageActor.devotion += 5;
							hostageActor.weight -= 5;
							hostageActor.counter.oral += 50;
							hostageActor.counter.vaginal += 50;
							hostageActor.counter.anal += 50;
							hostageActor.counter.mammary += 50;
							hostageAction.push(`与另外几个${V.arcologies[0].FSSupremacistRace}奴隶一起在枷锁中拼命挣扎，而一个男人正试图把它插进${him}。`);
							hostageAction.push(`在一排 ${V.arcologies[0].FSSupremacistRace} 奴隶中挣扎着对抗 ${his} 的束缚，${his} 瘀伤的孔洞正被检查。`);
							hostageAction.push(`当一名冷漠的奴隶估价员沿着一排 ${V.arcologies[0].FSSupremacistRace} 奴隶走过并报出价格时，正在哭泣。`);
						} else if (V.rival.duration <= 10) {
							hostageActor.trust += 5;
							hostageActor.devotion += 5;
							hostageActor.weight -= 5;
							hostageActor.fetishStrength += 5;
							hostageActor.counter.oral += 50;
							hostageActor.counter.vaginal += 50;
							hostageActor.counter.anal += 50;
							hostageActor.counter.mammary += 50;
							hostageAction.push(`温顺地接受一个男人在妓院中用绳索绑住并与其他 ${V.arcologies[0].FSSupremacistRace} 女孩一起被关押时的阴道性交。`);
							hostageAction.push(`被绑着，一脸挫败地排在${V.arcologies[0].FSSupremacistRace}奴隶队伍中，接受${his}被撑开的洞的检查。`);
							hostageAction.push(`哭着，一名冷漠的奴隶估价员沿着一排${V.arcologies[0].FSSupremacistRace}奴隶走过，背诵着价格。`);
						} else if (V.rival.duration <= 15) {
							hostageActor.trust += 5;
							hostageActor.devotion += 5;
							hostageActor.weight -= 5;
							hostageActor.fetishStrength += 5;
							hostageActor.counter.oral += 50;
							hostageActor.counter.vaginal += 50;
							hostageActor.counter.anal += 50;
							hostageActor.counter.mammary += 50;
							if (V.seePreg !== 0) {
								hostageAction.push(`在男人猛烈撞击${his}的阴道时发出轻微的呻吟。${His}的腹部有着明显的圆润感，很可能是某个非${V.arcologies[0].FSSupremacistRace}男人的后代。`);
								hostageAction.push(`被绑着，一脸落魄地排在${V.arcologies[0].FSSupremacistRace}奴隶队伍中，接受${his}新怀孕的检查。`);
							} else {
								hostageAction.push(`当一个男人猛烈撞击 ${his} 的阴道时，发出轻微的呻吟。`);
								hostageAction.push(`被绑着，一脸落魄地排在${V.arcologies[0].FSSupremacistRace}奴隶队伍中，接受${his}过度使用的洞的检查。`);
							}
							hostageAction.push(`默默盯着 ${his} 的脚，一名冷漠的奴隶估价师沿着一排 ${V.arcologies[0].FSSupremacistRace} 奴隶走过，报着价格。`);
						} else if (V.rival.duration <= 20) {
							hostageActor.trust += 5;
							hostageActor.devotion += 5;
							hostageActor.weight -= 5;
							hostageActor.counter.oral += 50;
							hostageActor.counter.vaginal += 50;
							hostageActor.counter.anal += 50;
							hostageActor.counter.mammary += 50;
							if (V.seePreg !== 0) {
								hostageAction.push(`几乎不在意，任由一名非${V.arcologies[0].FSSupremacistRace}男人猛干${his}怀孕的骚穴。${His}的肚子因怀了非${V.arcologies[0].FSSupremacistRace}的婴儿而明显隆起。`);
								hostageAction.push(`几乎昏迷地排在一队 ${V.arcologies[0].FSSupremacistRace} 奴隶中，接受 ${his} 孕期和已被摧残的孔穴检查`);
							} else {
								hostageAction.push(`几乎不在意一个非${V.arcologies[0].FSSupremacistRace}男人猛干${his}那些被过度使用的穴。`);
								hostageAction.push(`在一排${V.arcologies[0].FSSupremacistRace}奴隶中几乎昏迷，任由${his}被毁坏的孔洞被检查`);
							}
							hostageAction.push(`静静地站着，看着一名冷漠的奴隶估价师沿着一排 ${V.arcologies[0].FSSupremacistRace} 奴隶走过，逐一报出价格。`);
						} else {
							hostageActor.counter.oral += 50;
							hostageActor.counter.vaginal += 50;
							hostageActor.counter.anal += 50;
							hostageActor.counter.mammary += 50;
							if (V.seePreg !== 0) {
								hostageAction.push(`空白地被几个非${V.arcologies[0].FSSupremacistRace}的男性殴打，他们抚摸${his}的乳房、屁股和足月妊娠。`);
								hostageAction.push(`茫然地站在一排${V.arcologies[0].FSSupremacistRace}奴隶中，让人检查${his}晚期妊娠的身体和破损的孔洞。`);
							} else {
								hostageAction.push(`空白地被几个非${V.arcologies[0].FSSupremacistRace}的男人殴打，他们抚摸着${his}的乳房和屁股。`);
								hostageAction.push(`茫然地站在一排 ${V.arcologies[0].FSSupremacistRace} 奴隶中，接受对 ${his} 破损孔洞的检查。`);
							}
							hostageAction.push(`面无表情地站在原地，一个冷漠的奴隶估价师沿着一排 ${V.arcologies[0].FSSupremacistRace} 奴隶走过，念着价格。`);
						}
						break;
					case "Repopulation Focus":
						if (V.rival.duration <= 5) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.counter.oral += 5;
							hostageActor.counter.vaginal += 5;
							hostageActor.counter.anal += 5;
							hostageActor.counter.mammary += 5;
							hostageAction.push(`拼命想避开阅读关于你方舟城中怀孕情况的报告。`);
							hostageAction.push(`一边哭泣一边轻抚${his}不孕的腹部。`);
							hostageAction.push(`一边抽泣，一边听着自动手术读出 ${his} 不孕的详情。`);
						} else if (V.rival.duration <= 10) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.counter.oral += 5;
							hostageActor.counter.vaginal += 5;
							hostageActor.counter.anal += 5;
							hostageActor.counter.mammary += 5;
							hostageAction.push(`仔细阅读你生态城中关于怀孕情况的报告。`);
							hostageAction.push(`盯着${his}的腹部，思索着为什么会有人夺走${his}的生育能力。`);
							hostageAction.push(`思索着给予 ${him} 的健康益处。`);
						} else if (V.rival.duration <= 15) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.counter.oral += 5;
							hostageActor.counter.vaginal += 5;
							hostageActor.counter.anal += 5;
							hostageActor.counter.mammary += 5;
							hostageAction.push(`一边读着关于你巨构建筑中怀孕情况的报告，一边轻轻哭泣。`);
							hostageAction.push(`放松下来，知道${he}再也不必应付月经了。`);
							hostageAction.push(`接受 ${his} 的身体永远不会因怀孕而走样。`);
						} else if (V.rival.duration <= 20) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.counter.oral += 5;
							hostageActor.counter.vaginal += 5;
							hostageActor.counter.anal += 5;
							hostageActor.counter.mammary += 5;
							hostageAction.push(`为你的生态建筑中孕妇的安康祈祷。`);
							hostageAction.push(`放心地和${his}主人玩耍，因为${he}不会怀孕。`);
							hostageAction.push(`为 ${his} 身体永远不会因怀孕而走样而高兴。`);
						} else {
							hostageActor.counter.oral += 5;
							hostageActor.counter.vaginal += 5;
							hostageActor.counter.anal += 5;
							hostageActor.counter.mammary += 5;
							hostageAction.push(`积极向人群朗读一份关于怀孕危险的报告，并以你的生态建筑为例。`);
							hostageAction.push(`${his}露出微笑，${his}的手指抚过${his}紧实的肚子，知道它永远不会被糟蹋。`);
							hostageAction.push(`庆祝${his}的身体永远不会被孩子毁掉。`);
						}
						break;
					case "Eugenics":
						if (V.rival.duration <= 5) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.counter.oral += 50;
							hostageActor.counter.vaginal += 50;
							hostageActor.counter.anal += 50;
							hostageActor.counter.mammary += 50;
							if (V.seeHyperPreg !== 1) {
								hostageAction.push(`在${his}的束缚下哭泣，一群十二名罪犯排着队去强奸${his}那肥沃的、怀孕的子宫。`);
								hostageAction.push(`对着验孕结果哭泣。`);
								hostageAction.push(`哭泣着，因为 ${he} 正试图从 ${his} 的子宫中引出精液。`);
							} else {
								hostageAction.push(`在${his}的束缚下哭泣，一群十二名罪犯排着队去强奸${his}那肥沃的、怀孕的子宫。`);
								hostageAction.push(`对着验孕结果哭泣。`);
								hostageAction.push(`哭泣着，因为 ${he} 正试图从 ${his} 的子宫中引出精液。`);
							}
						} else if (V.rival.duration <= 10) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.fetishStrength += 5;
							hostageActor.counter.oral += 50;
							hostageActor.counter.vaginal += 50;
							hostageActor.counter.anal += 50;
							hostageActor.counter.mammary += 50;
							if (V.seeHyperPreg !== 1) {
								hostageAction.push(`不情愿地和一个男人发生关系，而他正抚摸着 ${his} 肿胀的肚子。`);
								hostageAction.push(`看到${he}怀胎数量的报告，不禁瑟缩。`);
								hostageAction.push(`哭泣着，${he}抱着${his}不想要的孕肚。`);
							} else {
								hostageAction.push(`不情愿地在被${he}以狗式方式取悦时达到高潮，${his}的怀孕状态几乎触碰到地面前方的${him}。`);
								hostageAction.push(`听到报告说多得离谱的婴儿正撑大${his}的子宫，不禁瑟缩。`);
								hostageAction.push(`哭着，${he}抱着${his}足月的孕肚。`);
							}
						} else if (V.rival.duration <= 15) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.fetishStrength += 5;
							hostageActor.boobs += 50;
							hostageActor.lactation = 1;
							hostageActor.lactationDuration = 2;
							hostageActor.counter.oral += 100;
							hostageActor.counter.vaginal += 100;
							hostageActor.counter.anal += 100;
							hostageActor.counter.mammary += 100;
							if (V.seeHyperPreg !== 1) {
								hostageAction.push(`当${he}以女牛仔姿势骑在一个男人身上时轻轻呻吟，而他抚摸着${his}怀孕的肚子。`);
								hostageAction.push(`微微笑着看着${his}子宫的超声波影像。`);
								hostageAction.push(`练习瑜伽，为${his}的身体做好分娩准备。`);
							} else {
								hostageAction.push(`轻声呻吟着，${he}骑在一个被${his}巨大孕肚完全遮住的男人身上。`);
								hostageAction.push(`微微笑着通过超声波看到${his}的许多宝宝。`);
								hostageAction.push(`与助手们一起做瑜伽，为${his}膨胀的身体做好大量分娩的准备。`);
							}
						} else if (V.rival.duration <= 20) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.boobs += 50;
							hostageActor.lactation = 1;
							hostageActor.lactationDuration = 2;
							hostageActor.counter.oral += 100;
							hostageActor.counter.vaginal += 100;
							hostageActor.counter.anal += 100;
							hostageActor.counter.mammary += 100;
							if (V.seeHyperPreg !== 1) {
								hostageAction.push(`热情地参加一场以${his}巨大的孕肚为中心的群交。`);
								hostageAction.push(`欣喜地让${his}的主人抚弄${his}的大肚子。`);
								hostageAction.push(`兴高采烈地用油揉搓${his}的大孕肚，以防妊娠纹。`);
							} else {
								hostageAction.push(`被粗暴地从 ${his} 自己巨大的怀孕腹部上插入，享受着每一刻。`);
								hostageAction.push(`开心地让${his}的主人爱抚${his}巨大的肚子，每当${his}的许多孩子踢动回应时便咯咯直笑。`);
								hostageAction.push(`咯咯笑着，几名奴隶往 ${his} 的肚子上厚厚涂抹预防妊娠纹的乳霜。`);
							}
						} else {
							hostageActor.boobs += 50;
							hostageActor.lactation = 1;
							hostageActor.lactationDuration = 2;
							hostageActor.counter.oral += 100;
							hostageActor.counter.vaginal += 100;
							hostageActor.counter.anal += 100;
							hostageActor.counter.mammary += 100;
							if (V.seeHyperPreg !== 1) {
								hostageAction.push(`开心地擦拭着 ${his} 被精液填满的肚子，渴望 ${his} 下一次怀孕的到来。`);
								hostageAction.push(`急切地查看验孕棒，随后伤心地将其丢下。`);
								hostageAction.push(`将精液注入 ${his} 的阴道，希望能尽快再次怀孕。`);
							} else {
								hostageAction.push(`开心地揉着 ${his} 鼓胀的肚子，迫不及待想让 ${his} 的新孕肚变得更大。`);
								hostageAction.push(`急切地研究让${he}能一直怀孕的方法。`);
								hostageAction.push(`恳求 ${his} 主人这次让 ${him} 怀得更重。`);
							}
						}
						break;
					case "Gender Radicalism":
						if (V.rival.duration <= 5) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageAction.push(`被${his}主人拖着在生态建筑里四处巡视。`);
							hostageAction.push(`被迫穿上漂亮的裙子，以免让 ${his} 的主人难堪，尽管 ${his} 发脾气正会做到这一点。`);
							hostageAction.push(`狠狠地拍开 ${his} 主人的手。`);
						} else if (V.rival.duration <= 10) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.fetishStrength += 5;
							hostageActor.counter.vaginal += 1;
							hostageAction.push(`不情愿地跟着 ${his} 的主人巡查他们的生态建筑。`);
							hostageAction.push(`不情愿地允许${himself}被打扮起来，以便在${his}主人身旁呈现良好形象。`);
							hostageAction.push(`不情愿地牵着${his}主人的手。`);
						} else if (V.rival.duration <= 15) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.fetishStrength += 5;
							hostageActor.counter.vaginal += 1;
							hostageActor.fetishStrength = 65;
							hostageAction.push(`礼貌地陪同${his}的主人巡视他们的生态建筑。`);
							hostageAction.push(`让${himself}穿上得体的衣服，以便在${his}主人身边展现良好形象。`);
							hostageAction.push(`牵着${his}主人的手。`);
						} else if (V.rival.duration <= 20) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.counter.vaginal += 1;
							hostageAction.push(`开心地陪着 ${his} 主人在他们的生态建筑里巡视。`);
							hostageAction.push(`欣然允许 ${himself} 被盛装打扮，以便与 ${his} 主人一同展现良好形象。`);
							hostageAction.push(`开心地握着${his}主人的手。`);
						} else {
							hostageActor.counter.vaginal += 1;
							if (V.seePreg !== 0) {
								hostageAction.push(`开心地陪着${his}主人巡视${his}的生态建筑，${his}的手轻轻放在${his}微微隆起的肚子上。`);
								hostageAction.push(`仔细给${himself}穿衣打扮，好让${himself}在${his}主人身边展现出良好形象，并特别注意${his}肿胀的腹部。`);
								hostageAction.push(`对${his}主人的手臂搂着${his}的腰感到高兴。`);
							} else {
								hostageAction.push(`开心地陪着${his}主人在其生态建筑中巡视，手臂搂着${his}的腰。`);
								hostageAction.push(`仔细为${himself}穿戴打扮，使其在${his}主人身旁显得体面。`);
								hostageAction.push(`对${his}主人的手臂搂着${him}感到高兴。`);
							}
						}
						break;
					case "Gender Fundamentalism":
						if (V.rival.duration <= 5) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.counter.anal += 10;
							hostageAction.push(`努力克制自己不要因为插入${his}肛门的阴茎而高潮`);
							hostageAction.push(`当炽热的肉棒滑入${his}直肠时，惊恐地尖叫。`);
							hostageAction.push(`在淋浴中哭泣，${he}试图安抚${his}跳动的直肠。`);
						} else if (V.rival.duration <= 10) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.fetishStrength += 5;
							hostageActor.counter.anal += 10;
							hostageAction.push(`不情愿地用${his}屁股取悦一个男人。`);
							hostageAction.push(`当又一根阴茎滑入 ${his} 屁股时，因不适而呻吟。`);
							hostageAction.push(`在淋浴中呻吟，${he} 安抚着 ${his} 酸痛的屁股。`);
						} else if (V.rival.duration <= 15) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.fetishStrength += 5;
							hostageActor.counter.anal += 10;
							if (V.seeDicks !== 0) {
								hostageAction.push(`享受着猛烈的肛交，${his}的小阴茎随着每一次撞击摇晃。`);
								hostageAction.push(`发出一声呻吟，因为阴茎滑入了 ${his} 的肛门，而 ${his} 新的小阴茎正试图变硬。`);
								hostageAction.push(`在清洁 ${his} 的臀部时，抚摸着 ${his} 的肛门， ${his} 的另一只手则挑逗着 ${his} 新的小阴茎。`);
								hostageActor.skill.penetrative = Math.clamp(hostageActor.skill.penetrative + 5, 0, 100);
								hostageActor.counter.penetrative += 10;
							} else {
								hostageAction.push(`享受着猛烈的肛交。`);
								hostageAction.push(`发出一声呻吟，因为一个阴茎滑入了${his}的屁股和阴道。`);
								hostageAction.push(`一边清洁${his}的臀部，一边抚摸${his}的肛穴。`);
							}
						} else if (V.rival.duration <= 20) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.counter.anal += 10;
							if (V.seeDicks !== 0) {
								hostageAction.push(`不加掩饰地高潮，受到猛烈的肛交，${his}的勃起阴茎在${his}的腹部射精。`);
								hostageAction.push(`淫荡地呻吟着，巨大的阴茎滑入${his}的肛门，${his}坚挺的阴茎撞到${his}的腹部。`);
								hostageAction.push(`看到 ${he} 的手指能塞进 ${his} 的屁股里有多少根，就像 ${he} 在洗澡时那样，同时用另一只手逗弄 ${his} 的硬起来的 dick。`);
								hostageActor.skill.penetrative = Math.clamp(hostageActor.skill.penetrative + 5, 0, 100);
								hostageActor.counter.penetrative += 10;
							} else {
								hostageAction.push(`不加掩饰地在猛烈的肛交中达到高潮。`);
								hostageAction.push(`当巨大的阴茎滑入 ${his} 的屁眼时，淫荡地呻吟着。`);
								hostageAction.push(`看着 ${he} 能在 ${his} 的屁股里塞进几根手指，而 ${he} 在淋浴。`);
							}
						} else {
							hostageActor.counter.anal += 10;
							if (V.seeDicks !== 0) {
								hostageAction.push(`愉快地同时接受${his}爆裂的肛门里的两个阴茎，同时抚摸着${his}坚硬如石的阴茎。`);
								hostageAction.push(`在被肛交时，${his}坚硬的阴茎到处滴着前列腺液。${He}高兴地喘息着，当${he}感觉到第二根热烫的阴茎滑入${his}的肛门，紧挨着第一根。`);
								hostageAction.push(`用拳头塞住${his}自己的屁股在浴室里，同时用手淫来刺激前列腺。${He}惊喜地发出愉悦的叫声，一阵强烈的高潮席卷了${his}的身体。`);
								hostageActor.skill.penetrative = Math.clamp(hostageActor.skill.penetrative + 5, 0, 100);
								hostageActor.counter.penetrative += 10;
							} else {
								hostageAction.push(`开心地在${his}被吹胀的肛门里同时接受两个阴茎。`);
								hostageAction.push(`正被操屁股。${He} 欣喜地喘息，${he} 感觉到第二根滚烫的肉棒紧挨着第一根滑入 ${his} 的屁眼。`);
								hostageAction.push(`在浴室里用自己的手插入${his}的肛门。${He}因一阵高潮席卷${his}的身体而发出惊叹。`);
							}
						}
						break;
					case "Paternalism":
						if (V.rival.duration <= 5) {
							hostageActor.trust += 5;
							hostageActor.devotion += 5;
							hostageActor.counter.oral += 50;
							hostageActor.counter.vaginal += 50;
							hostageActor.counter.anal += 50;
							hostageActor.counter.mammary += 50;
							if (V.seePee === 1) {
								hostageAction.push(`躺在地上哭泣，一群市民朝${him}撒尿。`);
							} else {
								hostageAction.push(`在地板上哭泣，一群市民在 ${him} 上手淫。`);
							}
							hostageAction.push(`在 ${he} 把 ${his} 脚底抽打时尖叫着。`);
							hostageAction.push(`泪流满面地乞求某人不要割掉${him}。`);
						} else if (V.rival.duration <= 10) {
							hostageActor.trust += 5;
							hostageActor.devotion += 5;
							hostageActor.fetishStrength += 5;
							hostageActor.counter.oral += 50;
							hostageActor.counter.vaginal += 50;
							hostageActor.counter.anal += 50;
							hostageActor.counter.mammary += 50;
							if (V.seePee === 1) {
								hostageAction.push(`尽力${his}不崩溃，因为一群市民正在往${him}身上撒尿。`);
							} else {
								hostageAction.push(`尽管一群市民正对着${him}手淫，${his}仍尽全力不让自己崩溃。`);
							}
							hostageAction.push(`当${his}的背被鞭打时哭喊。`);
							hostageAction.push(`泪流满面地在地上哭泣，因为有人绊倒了${him}并偷走${his}的高跟鞋，纯粹是为了让${him}无法行走。`);
						} else if (V.rival.duration <= 15) {
							hostageActor.trust += 5;
							hostageActor.devotion += 5;
							hostageActor.fetishStrength += 5;
							hostageActor.counter.oral += 50;
							hostageActor.counter.vaginal += 50;
							hostageActor.counter.anal += 50;
							hostageActor.counter.mammary += 50;
							if (V.seePee === 1) {
								hostageAction.push(`温顺地接受${his}的黄金浴。`);
							} else {
								hostageAction.push(`温顺地接受${his}的颜射。`);
							}
							hostageAction.push(`${he}被无情殴打时抽泣着。`);
							hostageAction.push(`惊慌失措，因为${he}正试图用手势恳求不要被${his}施暴者割伤。`);
						} else if (V.rival.duration <= 20) {
							hostageActor.trust += 5;
							hostageActor.devotion += 5;
							hostageActor.counter.oral += 50;
							hostageActor.counter.vaginal += 50;
							hostageActor.counter.anal += 50;
							hostageActor.counter.mammary += 50;
							if (V.seePee === 1) {
								hostageAction.push(`躺在那里，对市民们尿在${him}身上无动于衷。`);
							} else {
								hostageAction.push(`躺在那里，对市民们射在${him}身上无动于衷。`);
							}
							hostageAction.push(`当${he}被踢来踢去时轻声哭泣。`);
							hostageAction.push(`当有人在 ${his} 被蒙住的眼睛下方夺走 ${his} 的积蓄时，只能发出压抑的抽泣声。`);
						} else {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.counter.oral += 50;
							hostageActor.counter.vaginal += 50;
							hostageActor.counter.anal += 50;
							hostageActor.counter.mammary += 50;
							hostageAction.push(`彻底崩溃，对公民们虐待${his}的身体无动于衷。`);
							hostageAction.push(`当 ${his} 残破的身体被踢得在地板上滚来滚去时，几乎看不出生命迹象。`);
							hostageAction.push(`被推到架子上，与几十个其他无肢、破碎的奴隶挤在一起。`);
						}
						break;
					case "Degradationism":
						if (V.rival.duration <= 5) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageAction.push(`拒绝被${his}主人触碰。`);
							hostageAction.push(`甚至拒绝看${his}主人一眼。`);
							hostageAction.push(`被问到${his}的风流韵事时会生气。`);
						} else if (V.rival.duration <= 10) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.fetishStrength += 5;
							hostageActor.counter.vaginal += 1;
							hostageAction.push(`不情愿地允许${his}的主人玩弄${his}的身体。`);
							hostageAction.push(`当他们靠近时，小心谨慎地看着${his}的主人。`);
							hostageAction.push(`被问及 ${his} 的性经历时脸红并回避问题。`);
						} else if (V.rival.duration <= 15) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.fetishStrength += 5;
							hostageActor.counter.vaginal += 1;
							hostageAction.push(`与 ${his} 的主人做爱。`);
							hostageAction.push(`好奇地注视着走近的${his}主人。`);
							hostageAction.push(`当被问及 ${his} 与 ${his} 主人的性事时，脱口而出并把 ${his} 的脸埋进 ${his} 的手里。`);
						} else if (V.rival.duration <= 20) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.counter.vaginal += 1;
							hostageAction.push(`开心地与${his}主人做爱。`);
							hostageAction.push(`热切地注视着${his}主人靠近。`);
							hostageAction.push(`和另一个奴隶一起咯咯笑着谈论她们与主人的性事迹。`);
						} else {
							hostageActor.counter.vaginal += 1;
							if (V.seePreg === 1) {
								hostageAction.push(`愉快地与 ${his} 主人做爱。${His} 的腹部明显圆润。`);
								hostageAction.push(`紧张又期待地咬着${his}的嘴唇，${his}的主人走近${he}站着的地方，${his}的双手捧着${his}圆润的腹部。`);
								hostageAction.push(`一边和另一名奴隶八卦她们与主人的性经历，一边自豪地托着${his}日渐隆起的孕肚。`);
							} else {
								hostageAction.push(`正用尽${his}全力，想与${his}的拥有者怀上孩子。`);
								hostageAction.push(`紧张又期待地咬着 ${his} 的嘴唇，因为 ${his} 的主人正走向 ${he} 站立的地方。`);
								hostageAction.push(`和另一名奴隶八卦她们是如何与主人怀上孩子的。`);
							}
						}
						break;
					case "Body Purism":
						if (V.rival.duration <= 5) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.boobs += 2000;
							hostageActor.boobsImplant += 2000;
							if (hostageActor.boobsImplant > 10000) {
								hostageActor.boobsImplantType = "hyper fillable";
							}
							hostageAction.push(`尽管 ${his} 巨大的 ${hostageActor.boobs}cc 假乳房，仍拼命试图站立`);
							hostageAction.push(`一边哭一边努力适应${his}${hostageActor.boobs}cc 的假乳房。`);
							hostageAction.push(`哭泣着，自动手术读出本周可以扩展多少 ${his} ${hostageActor.boobs}cc 植入物。`);
						} else if (V.rival.duration <= 10) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.fetishStrength += 5;
							hostageActor.boobs += 1000;
							hostageActor.boobsImplant += 1000;
							if (hostageActor.boobsImplant > 10000) {
								hostageActor.boobsImplantType = "hyper fillable";
							}
							hostageAction.push(`不情愿地探索着 ${his} 新的巨大的 ${hostageActor.boobs}cc 植入物。`);
							hostageAction.push(`由于 ${his} ${hostageActor.boobs}cc 植入物，不情愿地尝试新的休息姿势。`);
							hostageAction.push(`在自动手术读出本周可以将${his}的${hostageActor.boobs}cc植入物扩大多少时哭泣。`);
						} else if (V.rival.duration <= 15) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.fetishStrength += 5;
							hostageActor.boobs += 1000;
							hostageActor.boobsImplant += 1000;
							if (hostageActor.boobsImplant > 10000) {
								hostageActor.boobsImplantType = "hyper fillable";
							}
							hostageAction.push(`开心地玩弄 ${his} 真正巨大的 ${hostageActor.boobs}cc 乳房植入物和巨大的臀部植入物。`);
							hostageAction.push(`开心地将 ${his} 的头靠在 ${his} ${hostageActor.boobs}cc 乳房植入物上。`);
							hostageAction.push(`在自动手术读出本周可以将${his}的${hostageActor.boobs}cc植入物扩大多少时脸红。`);
						} else if (V.rival.duration <= 20) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.boobs += 1000;
							hostageActor.boobsImplant += 1000;
							if (hostageActor.boobsImplant > 10000) {
								hostageActor.boobsImplantType = "hyper fillable";
							}
							hostageAction.push(`开心地被乳房撞击着，靠着 ${his} 固定的 ${hostageActor.boobs}cc 假乳房。`);
							hostageAction.push(`满意地靠在${his} ${hostageActor.boobs}cc假乳房上。`);
							hostageAction.push(`随着自动手术读出 ${his} ${hostageActor.boobs}cc 植入物本周可以扩展多少，感到兴奋。`);
						} else {
							hostageAction.push(`躺在${his}巨大的${hostageActor.boobs}cc假乳房上，抱怨不允许她安装更大的植入物。`);
							hostageAction.push(`休息在${his}巨大的${hostageActor.boobs}cc假乳房上，幻想自己甚至更大。`);
							hostageAction.push(`因为 ${his} ${hostageActor.boobs}cc 假乳房太大了，无法再进一步扩张，而大发脾气。`);
							hostageAction.push(`因为${his}${hostageActor.boobs}cc假乳房突出来得太远，导致${him}无法挤进手术室，${his}大发脾气。`);
						}
						break;
					case "Transformation Fetishism":
						if (V.rival.duration <= 5) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageAction.push(`试图驳斥一份关于你的生态建筑中手术副作用的报告。`);
							hostageAction.push(`拒绝相信在你生态建筑中进行的手术照片是真的。`);
							hostageAction.push(`不明白这些疯子为什么在意${his}的身体是否未经改造。`);
						} else if (V.rival.duration <= 10) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.fetishStrength += 5;
							hostageActor.counter.vaginal += 1;
							hostageAction.push(`拒绝相信一份关于你生态建筑中手术副作用的报告。`);
							hostageAction.push(`惊讶地张大了嘴，看着你巨构建筑中所实施手术的照片。`);
							hostageAction.push(`赞叹${his}的身体实际上多么自然。`);
						} else if (V.rival.duration <= 15) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.fetishStrength += 5;
							hostageActor.counter.vaginal += 1;
							hostageAction.push(`倒吸一口气，看着关于你巨构建筑中手术副作用的报告。`);
							hostageAction.push(`惊恐地倒吸一口气，看着你巨构建筑中所实施手术的照片。`);
							hostageAction.push(`开始明白 ${his} 纯洁的身体有多美。`);
						} else if (V.rival.duration <= 20) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.counter.vaginal += 1;
							hostageAction.push(`为一份关于你的生态建筑中手术副作用的报告而落泪。`);
							hostageAction.push(`看到在你的生态建筑中进行的手术照片时吓得大哭。`);
							hostageAction.push(`在镜中欣赏${his}的身体有多么纯净。`);
						} else {
							hostageActor.counter.vaginal += 1;
							hostageAction.push(`在你的生态建筑中就手术副作用发表公开演讲。`);
							hostageAction.push(`真心感谢${his}的主人让${his}的身体保持纯洁而美丽。`);
							hostageAction.push(`从${he}能看到的每个角度欣赏${his}纯净的身体。`);
						}
						break;
					case "Youth Preferentialism":
						if (V.rival.duration <= 5) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.counter.oral += 1;
							hostageActor.counter.vaginal += 1;
							hostageActor.counter.anal += 1;
							hostageAction.push(`挣扎着想要挣脱慈母般的${woman2}的抓握。`);
							hostageAction.push(`躲着${his}的熟女伴侣，悄悄抽泣。`);
							hostageAction.push(`挣扎着想要摆脱${his}年长伴侣的母亲般管束。`);
						} else if (V.rival.duration <= 10) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.fetishStrength += 5;
							hostageActor.counter.oral += 5;
							hostageActor.counter.vaginal += 5;
							hostageActor.counter.anal += 5;
							hostageAction.push(`轻声哭泣着，一名${mother2}的${woman2}正抚摸${him}。`);
							hostageAction.push(`当${he}为${his}的熟女伴侣按摩背部时畏缩着。`);
							hostageAction.push(`小心翼翼地品尝${his}熟女伴侣的乳汁。`);
						} else if (V.rival.duration <= 15) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.fetishStrength += 5;
							hostageActor.counter.oral += 10;
							hostageActor.counter.vaginal += 10;
							hostageActor.counter.anal += 10;
							hostageAction.push(`依偎在${his}熟女朋友的怀里。`);
							hostageAction.push(`小心地给 ${his} 的熟女情人做背部按摩。`);
							hostageAction.push(`小心地吸吮 ${his} 的 MILF 朋友的乳头。`);
						} else if (V.rival.duration <= 20) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.counter.oral += 10;
							hostageActor.counter.vaginal += 10;
							hostageActor.counter.anal += 10;
							hostageAction.push(`开心地被${his}的熟女情人搂在怀里。`);
							hostageAction.push(`睡前开心地给 ${his} 熟女情人按摩脚。`);
							hostageAction.push(`快乐地吮吸 ${his} MILF爱人母性的乳房。`);
						} else {
							hostageActor.counter.oral += 20;
							hostageActor.counter.vaginal += 20;
							hostageActor.counter.anal += 20;
							hostageAction.push(`与${his}——世上最爱的熟女——缠绵依偎着休息。`);
							hostageAction.push(`睡前精力充沛地给 ${his} 熟女情人做全身按摩。`);
							hostageAction.push(`开心地吸吮着${his} MILF 爱人母性的乳房，同时抚摸着${his}爱人的下体。`);
						}
						break;
					case "Maturity Preferentialism":
						if (V.rival.duration <= 5) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.counter.oral += 1;
							hostageActor.counter.vaginal += 1;
							hostageActor.counter.anal += 1;
							hostageAction.push(`挣扎着摆脱一个精力充沛的年轻${woman2}的抓握。`);
							hostageAction.push(`对着${his}年轻的伴侣大声说脏话。`);
							hostageAction.push(`斥责${his}年轻伴侣的示好。`);
						} else if (V.rival.duration <= 10) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.fetishStrength += 5;
							hostageActor.counter.oral += 5;
							hostageActor.counter.vaginal += 5;
							hostageActor.counter.anal += 5;
							hostageAction.push(`轻声哭泣着，一名年轻的${woman2}正急切地抚摸${him}。`);
							hostageAction.push(`躲避${his}年轻的伴侣。`);
							hostageAction.push(`好奇地抚摸${his}年轻伴侣的阴茎。`);
						} else if (V.rival.duration <= 15) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.fetishStrength += 5;
							hostageActor.counter.oral += 10;
							hostageActor.counter.vaginal += 10;
							hostageActor.counter.anal += 10;
							hostageAction.push(`正想喘口气，${his}的年轻朋友却央求着要再玩一会儿。`);
							hostageAction.push(`在${his}年轻朋友身旁歇息。`);
							hostageAction.push(`小心地摩擦着${his}年轻活力朋友的阴茎。`);
						} else if (V.rival.duration <= 20) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.counter.oral += 10;
							hostageActor.counter.vaginal += 10;
							hostageActor.counter.anal += 10;
							hostageAction.push(`亲吻${his}年轻恋人。`);
							hostageAction.push(`与${his}年轻情人谈论事情。`);
							hostageAction.push(`正在给 ${his} 精力充沛的年轻恋人手淫。`);
						} else {
							hostageActor.counter.oral += 20;
							hostageActor.counter.vaginal += 20;
							hostageActor.counter.anal += 20;
							hostageAction.push(`沉浸在余韵中，与 ${his} 最喜爱的年轻人交缠在一起。`);
							hostageAction.push(`在${his}年轻情人的耳边低语着性感的话。`);
							hostageAction.push(`一边热烈地亲吻 ${him2}，一边给 ${his} 这位精力充沛的年轻恋人手淫。`);
						}
						break;
					case "Slimness Enthusiasm":
						if (V.rival.duration <= 5) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.weight += 5;
							hostageActor.boobs += 1500;
							hostageAction.push(`努力站起，尽管 ${his} 巨大的 ${hostageActor.boobs}cc 胸部`);
							hostageAction.push(`因${his}肿胀的乳房和臀部而哭泣。`);
							hostageAction.push(`在乳房注射使 ${his} 的乳房膨胀到 ${hostageActor.boobs}cc 时哭泣。`);
						} else if (V.rival.duration <= 10) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.fetishStrength += 5;
							hostageActor.weight += 5;
							hostageActor.boobs += 1000;
							hostageAction.push(`不情愿地探索${his}新的巨大${hostageActor.boobs}cc乳房、更大的臀部和更柔软的身体。`);
							hostageAction.push(`当${he}感到${his}巨大的柔软乳房和臀部时，感到羞愧难当。`);
							hostageAction.push(`在乳房注射时，${his}的乳房膨胀到${hostageActor.boobs}cc，同时${his}的屁股也膨胀了。`);
						} else if (V.rival.duration <= 15) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.fetishStrength += 5;
							hostageActor.weight += 5;
							hostageActor.boobs += 1000;
							hostageAction.push(`开心地和 ${his} 真正巨大的 ${hostageActor.boobs}cc 胸部和大屁股玩耍。`);
							hostageAction.push(`${he} 摸索着 ${his} 柔软的身体，咯咯地笑着。`);
							hostageAction.push(`微笑着，胸部注射使${his}的乳房胀大到${hostageActor.boobs}cc。${He}用${his}的手抚过${his}巨大的臀部和变得柔软的身体。`);
						} else if (V.rival.duration <= 20) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.weight += 5;
							hostageActor.boobs += 1000;
							hostageAction.push(`愉快地被插入到${his}的固定住的${hostageActor.boobs}cc乳房中。`);
							hostageAction.push(`愉快地揉捏${his}无比柔软的身体和丰满的胸部。`);
							hostageAction.push(`随着丰胸注射将 ${his} 的乳房胀大至 ${hostageActor.boobs}cc，几乎要高潮了。${He} 把 ${his} 双手埋入 ${his} 巨大的臀部和柔软的腹部。`);
						} else {
							hostageAction.push(`躺在${his}巨大的${hostageActor.boobs}cc乳房上，抱怨为什么不允许${his}的资产更加肿胀。`);
							hostageAction.push(`沉浸在${his}自己山峦般的柔软中。`);
							hostageAction.push(`对着一位整形外科医生大喊，让${his} ${hostageActor.boobs}cc的胸部变得更大。`);
							hostageAction.push(`试图绕过${his}的${hostageActor.boobs}cc 乳房去够药柜拿更多的注射药物。`);
						}
						break;
					case "Asset Expansionism":
						if (V.rival.duration <= 5) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageAction.push(`试图驳斥一份关于你的生态建筑中药物副作用的报告。`);
							hostageAction.push(`拒绝相信你的生态建筑中过度膨胀的奴隶的照片是真的。`);
							hostageAction.push(`拒绝展示${his}天然的躯体。`);
						} else if (V.rival.duration <= 10) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.counter.vaginal += 1;
							hostageAction.push(`拒绝相信一份关于你生态建筑中药物副作用的报告。`);
							hostageAction.push(`看到你生态建筑中过度膨胀的奴隶照片，惊讶得倒吸一口气。`);
							hostageAction.push(`不情愿地做一系列伸展运动来展示${his}的天然身体。`);
						} else if (V.rival.duration <= 15) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.counter.vaginal += 1;
							hostageAction.push(`倒吸一口气，看着关于你巨构建筑中药物副作用的报告。`);
							hostageAction.push(`惊恐地倒吸一口气，看着你拱形都市中过度膨胀的奴隶的照片。`);
							hostageAction.push(`做一系列伸展运动来展示${his}天然而成的身体。`);
						} else if (V.rival.duration <= 20) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.counter.vaginal += 1;
							hostageAction.push(`为一份关于你的生态建筑中药物副作用的报告而落泪。`);
							hostageAction.push(`看到你的生态建筑中过度膨胀的奴隶的照片时，吓得哭喊起来。`);
							hostageAction.push(`开心地做着一系列伸展运动，以展示 ${his} 天然的身体。`);
						} else {
							hostageActor.counter.vaginal += 1;
							hostageAction.push(`在你的生态建筑中就药物副作用发表公开演讲。`);
							hostageAction.push(`真诚地感谢${his}的主人，让${him}保持健康，而不是变成一堆臃肿的乳房和屁股。`);
							hostageAction.push(`在一群平民观众面前自豪地展示 ${his} 完全天然的身体。`);
						}
						break;
					case "Pastoralism":
						if (V.rival.duration <= 5) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.weight -= 5;
							hostageActor.muscles += 5;
							hostageAction.push(`愤怒地在跑步机上慢跑，${his}肥胖的身体和丰满的乳房不断晃动。`);
							hostageAction.push(`试图喘匀${his}的气，并阻止${his}肥胖的身体出汗。`);
							hostageAction.push(`挣扎着拖着${his}超重的身体绕跑道奔跑。`);
						} else if (V.rival.duration <= 10) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.weight -= 5;
							hostageActor.muscles += 5;
							hostageActor.fetishStrength += 5;
							hostageActor.counter.vaginal += 1;
							hostageAction.push(`不情愿地做着仰卧起坐，${his}软绵绵的身体吃力地应付着。`);
							hostageAction.push(`在镜前打量${himself}，对${he}瘦了这么多惊讶不已。`);
							hostageAction.push(`尽管${his}身体超重，仍试图绕跑道跑一圈。`);
						} else if (V.rival.duration <= 15) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.weight -= 5;
							hostageActor.muscles += 5;
							hostageActor.fetishStrength += 5;
							hostageActor.counter.vaginal += 1;
							hostageAction.push(`举重时，${his}柔软的身体几乎遮掩不住${his}鼓胀的肌肉。`);
							hostageAction.push(`捏着 ${his} 剩余的赘肉，露出一脸厌恶。`);
							hostageAction.push(`在跑道上跑圈，以燃烧掉${his}多余的身体脂肪。`);
						} else if (V.rival.duration <= 20) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.weight -= 5;
							hostageActor.muscles += 5;
							hostageActor.counter.vaginal += 1;
							hostageAction.push(`急切地利用${his}精瘦而强壮的身体举铁。`);
							hostageAction.push(`把身体油揉进${his}的腹肌，对着镜子打量${himself}。`);
							hostageAction.push(`热切地在跑道上跑圈，展示${his}纤细健美的身体。`);
						} else {
							hostageActor.counter.vaginal += 1;
							hostageAction.push(`完成了一次令人印象深刻的挺举，然后和${his}主人击了个掌。`);
							hostageAction.push(`把身体精油按摩进${his}的腹肌，并在镜子前摆姿势。${He}很自豪能从一头肥牛变成肌肉线条分明的女神。`);
							hostageAction.push(`在跑道上绕圈奔跑，与其他好胜心切的奴隶竞争，争做最优秀的那一个。`);
						}
						break;
					case "Cummunism":
						if (V.rival.duration <= 5) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.weight += 5;
							hostageActor.boobs += 1000;
							hostageActor.lactation = 2;
							hostageActor.lactationDuration = 2;
							hostageAction.push(`努力试图从 ${his} 巨大的 ${hostageActor.boobs}cc 胸部中挤出乳汁。${He} 看起来似乎增重了一些。`);
							hostageAction.push(`一边哭泣一边让${he}按摩${his}那疼痛的${hostageActor.boobs}cc乳房。`);
							hostageAction.push(`一边哭泣，一边被挤奶器吸出${his}的${hostageActor.boobs}cc乳房`);
						} else if (V.rival.duration <= 10) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.weight += 5;
							hostageActor.fetishStrength += 5;
							hostageActor.boobs += 1000;
							hostageActor.lactation = 2;
							hostageActor.lactationDuration = 2;
							hostageAction.push(`不情愿地请求挤出${his}个巨大的${hostageActor.boobs}cc乳房。${He}显然变软了。`);
							hostageAction.push(`一边哭一边摩擦着${his}不舒服的巨大${hostageActor.boobs}cc 乳房和柔软的腹部。`);
							hostageAction.push(`叹息着，挤奶工抽干了${his}只大${hostageActor.boobs}cc的乳房，同时${he}按摩着${his}柔软的腹部。`);
						} else if (V.rival.duration <= 15) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.weight += 5;
							hostageActor.fetishStrength += 5;
							hostageActor.boobs += 1000;
							hostageActor.lactation = 2;
							hostageActor.lactationDuration = 2;
							hostageAction.push(`愉快地要求 ${his} 那对巨大的 ${hostageActor.boobs}cc 乳房被挤奶。${His} 的身体变得明显柔软。`);
							hostageAction.push(`${he} 安抚着 ${his} 那对真正巨大而酸痛的 ${hostageActor.boobs}cc 乳房，嘴里哼着歌。${He} 满足地叹了口气，${he} 晃动着 ${his} 柔软的腹部。`);
							hostageAction.push(`在挤奶工将${his}巨大${hostageActor.boobs}cc的乳房排空时，她松了一口气，同时${he}按摩着${his}摇晃的肚子。`);
						} else if (V.rival.duration <= 20) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.weight += 5;
							hostageActor.boobs += 1000;
							hostageActor.lactation = 2;
							hostageActor.lactationDuration = 2;
							hostageAction.push(`恳求${his}将${hostageActor.boobs}cc的乳房固定住以便吸干乳汁。${He}已经变得相当肥胖了。`);
							hostageAction.push(`愉快地摆弄 ${his} ${hostageActor.boobs}cc 的乳房。${He} 挣扎着咯咯笑，而 ${his} 整个身体随之摇晃。`);
							hostageAction.push(`快乐地哼着歌，当挤奶器抽干${his}巨大的${hostageActor.boobs}cc乳房时，同时${he}玩弄着${his}的胖肚子和乳房。`);
						} else {
							hostageActor.lactation = 2;
							hostageActor.lactationDuration = 2;
							hostageAction.push(`趴在 ${his} 那对巨大的 ${hostageActor.boobs}cc 乳房上，抱怨不被允许让 ${his} 的资产再涨大些，还抱怨 ${he} 得把 ${his} 的奶挤出来 ${himself}。`);
							hostageAction.push(`呻吟着，一对奴隶按摩着${his} ${hostageActor.boobs}cc的乳房，而第三个人则从${his}沉重的身体下出现。`);
							hostageAction.push(`大声呻吟着，因为吸奶器正在抽取${his}巨大的${hostageActor.boobs}cc乳房的乳汁。`);
						}
						break;
					case "Physical Idealism":
						if (V.rival.duration <= 5) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.weight += 5;
							hostageActor.boobs += 50;
							hostageActor.counter.vaginal += 28;
							hostageAction.push(`拼命想把强行灌进 ${his} 胀鼓鼓的胃里的食物全吐出来，却被特制的口塞阻止了。${He} 看起来胖了一些。`);
							hostageAction.push(`在 ${he} 被强行强奸和摧残时哭泣`);
							hostageAction.push(`在被迫体验各种变态行径以揭示 ${his} 癖好的过程中，${he} 抽泣着。`);
						} else if (V.rival.duration <= 10) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.weight += 5;
							hostageActor.fetishStrength += 5;
							hostageActor.boobs += 100;
							hostageActor.counter.vaginal += 28;
							switch (hostageActor.fetish) {
								case "cumslut":
									hostageActor.counter.oral += 70;
									break;
								case "buttslut":
									hostageActor.counter.anal += 21;
									hostageActor.anus = 3;
									break;
								case "boobs":
									hostageActor.boobs += 100;
									hostageActor.boobsImplant += 100;
									if (hostageActor.boobsImplant > 2000) {
										hostageActor.boobsImplantType = "advanced fillable";
									}
									break;
								case "pregnancy":
									hostageActor.preg++;
									hostageActor.pregWeek++;
									SetBellySize(hostageActor);
									discoverPregnancy(hostageActor);
									break;
							}
							hostageAction.push(`在${his}舒适的床上放松，小心地探索${his}塞满食物的肚子及其独特的弧度。${He}确实变得柔软了。`);
							hostageAction.push(`一边哭着， ${he} 摩擦着 ${his} 饱满的腹部和柔软的肚子，而另一个男人正在从后面插入 ${his} 松弛的阴道。`);
							switch (hostageActor.fetish) {
								case "submissive":
									hostageAction.push(`努力抑制住${his}的喜悦，因为${he}被迫为另一名奴隶口交。`);
									break;
								case "cumslut":
									hostageAction.push(`当一股热液喷溅到${his}脸上时，努力克制住${his}的喜悦。`);
									break;
								case "humiliation":
									hostageAction.push(`努力抑制住${his}的喜悦，看着${he}赤裸裸地被游街示众。`);
									break;
								case "buttslut":
									hostageAction.push(`努力克制 ${his} 的喜悦，因为 ${his} 的屁股被粗暴地fuck着。`);
									break;
								case "boobs":
									hostageAction.push(`当${he}打量${his}新的${hostageActor.boobsImplant}cc隆胸假体时，${his}竭力按捺住喜悦。`);
									break;
								case "sadist":
									hostageAction.push(`努力压抑着${his}的喜悦，因为${he}被鼓励去殴打一名把一杯食物洒在干净地板上的奴隶。`);
									break;
								case "masochist":
									hostageAction.push(`努力抑制住${his}的喜悦，因为${his}的乳头正被残酷地捏住和扭动。`);
									break;
								case "dom":
									hostageAction.push(`当${he}被告知命令一名等候的奴隶去做${he}想要的任何事时，努力抑制${his}的喜悦。`);
									break;
								case "pregnancy":
									hostageAction.push(`努力抑制住${his}的喜悦，因为又一股巨量射进了${his}肥沃的子宫。`);
									break;
							}
						} else if (V.rival.duration <= 15) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.weight += 5;
							hostageActor.fetishStrength += 5;
							hostageActor.boobs += 100;
							hostageActor.counter.vaginal += 35;
							switch (hostageActor.fetish) {
								case "cumslut":
									hostageActor.counter.oral += 70;
									break;
								case "buttslut":
									hostageActor.counter.anal += 35;
									hostageActor.anus = 3;
									break;
								case "boobs":
									hostageActor.boobs += 100;
									hostageActor.boobsImplant += 100;
									if (hostageActor.boobsImplant > 2000) {
										hostageActor.boobsImplantType = "advanced fillable";
									}
									break;
								case "pregnancy":
									hostageActor.preg++;
									hostageActor.pregWeek++;
									SetBellySize(hostageActor);
									discoverPregnancy(hostageActor);
									break;
							}
							hostageAction.push(`在 ${his} 舒适的床上放松，吮吸着 ${his} 喂食管。一只手抚摸着 ${his} 丰满的身体，另一只手挑逗着 ${his} 阴蒂。${His} 的身体变得明显丰腴，当高潮令 ${his} 柔软的肉体泛起涟漪时，这一点更加明显。`);
							hostageAction.push(`嗡嗡作响，正如 ${he} 安抚着 ${his} 的饱腹感，正如 ${he} 享受着一顿美妙的餐食。`);
							switch (hostageActor.fetish) {
								case "submissive":
									hostageAction.push(`恳求 ${his} 主人兼奴隶准许 ${him} 服侍 ${hisU} 的鸡巴。`);
									break;
								case "cumslut":
									hostageAction.push(`开心地吸吮着阴茎，并吞下每一滴精液。`);
									break;
								case "humiliation":
									hostageAction.push(`与${his}的主人并肩行走，穿着一条紧身裤和一件管状上衣，露出身材。${his}乳头上的两个振动器和${his}阴道里的巨大 dildo 都能透过紧身的材料清晰可见。`);
									break;
								case "buttslut":
									hostageAction.push(`欣然让一根巨屌插入 ${his} 的屁股，同时还希望它更大些。`);
									break;
								case "boobs":
									hostageAction.push(`开心地在 ${his} 新的 ${hostageActor.boobsImplant}cc 假体之间挑逗阴茎。`);
									break;
								case "sadist":
									hostageAction.push(`在${he}用穿戴式假阳具猛干${himU}的同时，愉快地折磨着伪娘奴隶疲软的阴茎。`);
									break;
								case "masochist":
									hostageAction.push(`做爱时被掐住脖子，还勉强挤出笑容。`);
									break;
								case "dom":
									hostageAction.push(`强迫${his}的伪娘奴隶喂${him} ${his}最爱的食物，同时希望${heU}犯错，好让${heU}受到惩罚。`);
									break;
								case "pregnancy":
									hostageAction.push(`轻声哼着，${he} 抚摸着 ${his} 的孕早期。`);
									break;
							}
						} else if (V.rival.duration <= 20) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.weight += 5;
							hostageActor.boobs += 100;
							hostageActor.counter.vaginal += 40;
							switch (hostageActor.fetish) {
								case "cumslut":
									hostageActor.counter.oral += 70;
									break;
								case "buttslut":
									hostageActor.counter.anal += 35;
									hostageActor.anus = 4;
									break;
								case "boobs":
									hostageActor.boobs += 100;
									hostageActor.boobsImplant += 100;
									if (hostageActor.boobsImplant > 2000) {
										hostageActor.boobsImplantType = "advanced fillable";
									}
									break;
								case "pregnancy":
									hostageActor.preg++;
									hostageActor.pregWeek++;
									SetBellySize(hostageActor);
									discoverPregnancy(hostageActor);
									break;
							}
							hostageAction.push(`relaxing in ${his} 舒适的床，周围堆满成山的模压奴隶食物。 ${He} 正急切地把一把把催肥零食塞进 ${his} 小嘴，同时哀求着有人来填满 ${his} neglected pussy. ${He} has become quite fat; ${his} 身体随着每一个动作晃动。`);
							hostageAction.push(`开心地将 ${his} 的脸塞进嘴里，而另一个男人正在操弄 ${his} 肥胖的身体。`);
							switch (hostageActor.fetish) {
								case "submissive":
									hostageAction.push(`绝望地恳求${his}主人奴隶将${him}从${his}的衣服中撕出来，当场强奸${him}。`);
									break;
								case "cumslut":
									hostageAction.push(`绝望地恳求挥舞着阴茎的家伙让${his}的脸接受${him}的精液淋浴。`);
									break;
								case "humiliation":
									hostageAction.push(`站在阳台上全裸，对着路人喊叫让他们看 ${him}，迫切渴望更强烈的羞辱。`);
									break;
								case "buttslut":
									hostageAction.push(`恳求更多阴茎插入 ${his} 的肛门，因为那两个男人已经在里面努力避免彼此过于亲密。`);
									break;
								case "boobs":
									hostageAction.push(`抚摸 ${his} 已经很大的 ${hostageActor.boobsImplant}cc 乳房，并恳求它们变得更大。`);
									break;
								case "sadist":
									hostageAction.push(`当奴隶骑在${him}上时，因${hisU}的折磨而剧烈射精。`);
									break;
								case "masochist":
									hostageAction.push(`高潮时就像 ${he} 被打时一样剧烈。`);
									break;
								case "dom":
									hostageAction.push(`坐在一个惹恼了${him}的奴隶身上，强迫挣扎着的${girlU}为${him}口交。`);
									break;
								case "pregnancy":
									hostageAction.push(`挺起${his}本就很肥大的肚子，装作比${he}实际怀的更孕。`);
									break;
							}
						} else {
							hostageActor.weight += 5;
							hostageActor.boobs += 100;
							hostageActor.counter.vaginal += 60;
							switch (hostageActor.fetish) {
								case "cumslut":
									hostageActor.counter.oral += 70;
									break;
								case "buttslut":
									hostageActor.counter.anal += 45;
									break;
								case "boobs":
									hostageActor.boobs += 100;
									hostageActor.boobsImplant += 100;
									if (hostageActor.boobsImplant > 2000) {
										hostageActor.boobsImplantType = "advanced fillable";
									}
									break;
								case "pregnancy":
									hostageActor.preg++;
									hostageActor.pregWeek++;
									SetBellySize(hostageActor);
									discoverPregnancy(hostageActor);
									break;
							}
							hostageAction.push(`放松地躺在${his}舒适的床上，周围堆满了成型的奴隶食物。${He}贪婪地把增肥的美食塞进${his}的嘴里，速度之快让${he}都跟不上。${He}已经变得非常肥胖，${his}的肚子在奇怪地晃动。当${he}重新调整${himself}的位置时，你看到四个大型震动的 dildo 被塞进了${his}被拉伸的阴道里。`);
							switch (hostageActor.fetish) {
								case "submissive":
									hostageAction.push(`贪婪地将 ${his} 的脸塞进奴隶的食物中，而一对男子同时操弄着 ${his} 被毁坏的阴道。`);
									hostageAction.push(`离开${his}的方式，让${his}的伴侣达到高潮，而对${his}自己毫无兴趣。`);
									break;
								case "cumslut":
									hostageAction.push(`${his}贪婪地把奴隶食物塞满脸庞，同时两个男人轮番猛干${his}被玩坏的屄。另有几人围在${him}身边，随时准备在${he}高潮的瞬间用精液浇灌${him}。`);
									hostageAction.push(`贪婪地吸吮阴茎，渴望将精液注入 ${himself} 的体内。`);
									break;
								case "humiliation":
									hostageAction.push(`贪婪地将 ${his} 的脸塞进奴隶的食物中，而一对男子同时操弄着 ${his} 被毁坏的阴道。`);
									hostageAction.push(`在一场群交的中心，${he} 在其中一座生态建筑购物中心的中央开始了。`);
									break;
								case "buttslut":
									hostageAction.push(`贪婪地往${his}的脸上塞满奴隶食物，同时一对男子轮流操弄${his}那被毁坏的阴道。另一个人则努力支撑着${his}的体重，一边将${his}张开的肛门插得更深。`);
									hostageAction.push(`拼命试图将第五个 dildo 插入${his}的肛门，但当它无法插入时，变得非常沮丧。`);
									break;
								case "boobs":
									hostageAction.push(`${his}贪婪地把奴隶食物塞满脸庞，同时两个男人轮番猛干${his}被玩坏的屄。${He}在咬食之间还抽空饥渴地揉捏${his} ${hostageActor.boobs}cc的奶子。`);
									hostageAction.push(`在${his}的乳房毁掉了一件${he}早上刚穿进去的衬衫后，喜极而泣。`);
									break;
								case "sadist":
									hostageAction.push(`贪婪地将 ${his} 的脸塞进奴隶的食物中，而一对男子同时操弄着 ${his} 被毁坏的阴道。`);
									hostageAction.push(`狂笑着，${he}狠狠殴打一名奴隶，同时${he}骑在${himU}身上。即便那可怜的${girlU}的阴茎因以糟糕的角度插入${him}而折断，${He}仍不停手。`);
									break;
								case "masochist":
									hostageAction.push(`贪婪地将 ${his} 的脸塞进奴隶的食物中，而一对男子同时操弄着 ${his} 被毁坏的阴道。`);
									hostageAction.push(`不辞${his}辛劳，在生态建筑中寻找最不受欢迎的男人，把${himself}献给他们。`);
									break;
								case "dom":
									hostageAction.push(`贪婪地将 ${his} 的脸塞进奴隶的食物中，而一对男子同时操弄着 ${his} 被毁坏的阴道。`);
									hostageAction.push(`残忍地殴打不幸的奴隶 ${him}，作为惩罚，因为他打翻了 ${his} 盘零食。`);
									break;
								case "pregnancy":
									hostageAction.push(`贪婪地往${his}脸上塞满奴隶食物，而一对男人则合力攻击${his}那被毁坏的阴道。${He}在每次咀嚼之间都贪婪地抚摸着${his}那怀孕的肚子。`);
									hostageAction.push(`神志不清地哭喊着，要${his}现任情人往${his}怀孕的子宫里灌入更多孩子。`);
									break;
							}
						}
						break;
					case "Hedonistic Decadence":
						if (V.rival.duration <= 5) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.weight -= 5;
							hostageActor.muscles += 5;
							hostageAction.push(`愤怒地在跑步机上慢跑，${his}肥胖的身体和丰满的乳房不断晃动。`);
							hostageAction.push(`试图喘匀${his}的气，并阻止${his}肥胖的身体出汗。`);
							hostageAction.push(`挣扎着拖着${his}超重的身体绕跑道奔跑。`);
						} else if (V.rival.duration <= 10) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.weight -= 5;
							hostageActor.muscles += 5;
							hostageActor.fetishStrength += 5;
							hostageActor.counter.vaginal += 1;
							hostageAction.push(`不情愿地做着仰卧起坐，${his}软绵绵的身体吃力地应付着。`);
							hostageAction.push(`在镜前打量${himself}，对${he}瘦了这么多惊讶不已。`);
							hostageAction.push(`尽管${his}身体超重，仍试图绕跑道跑一圈。`);
						} else if (V.rival.duration <= 15) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.weight -= 5;
							hostageActor.muscles += 5;
							hostageActor.fetishStrength += 5;
							hostageActor.counter.vaginal += 1;
							hostageAction.push(`举重时，${his}柔软的身体几乎遮掩不住${his}鼓胀的肌肉。`);
							hostageAction.push(`捏着 ${his} 剩余的赘肉，露出一脸厌恶。`);
							hostageAction.push(`在跑道上跑圈，以燃烧掉${his}多余的身体脂肪。`);
						} else if (V.rival.duration <= 20) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.weight -= 5;
							hostageActor.muscles += 5;
							hostageActor.counter.vaginal += 1;
							hostageAction.push(`急切地利用${his}精瘦而强壮的身体举铁。`);
							hostageAction.push(`把身体油揉进${his}的腹肌，对着镜子打量${himself}。`);
							hostageAction.push(`热切地在跑道上跑圈，展示${his}纤细健美的身体。`);
						} else {
							hostageActor.counter.vaginal += 1;
							hostageAction.push(`完成了一次令人印象深刻的挺举，然后和${his}主人击了个掌。`);
							hostageAction.push(`把身体精油按摩进${his}的腹肌，并在镜子前摆姿势。${He}很自豪能从一头肥牛变成肌肉线条分明的女神。`);
							hostageAction.push(`在跑道上绕圈奔跑，与其他好胜心切的奴隶竞争，争做最优秀的那一个。`);
						}
						break;
					case "Chattel Religionism":
						if (V.rival.duration <= 5) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageAction.push(`试图反驳一份关于你的新宗教中奴隶应当如何表现的报告。`);
							hostageAction.push(`拒绝相信你生态城中宗教仪式的视频是真的。`);
							hostageAction.push(`拒绝与其他奴隶交往。`);
						} else if (V.rival.duration <= 10) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.fetishStrength += 5;
							hostageActor.counter.vaginal += 1;
							hostageAction.push(`拒绝相信一份关于你的新宗教对奴隶有何期待的报告。`);
							hostageAction.push(`质疑一段在你的生态建筑中举行宗教仪式的视频的真实性。`);
							hostageAction.push(`不情愿地在${his}生态建筑的国际化公共空间里消磨时间。`);
						} else if (V.rival.duration <= 15) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.fetishStrength += 5;
							hostageActor.counter.vaginal += 1;
							hostageAction.push(`对一份关于你的新宗教对奴隶有何要求的报告倒吸一口气。`);
							hostageAction.push(`看到你生态建筑中宗教仪式的视频，因其中的荒诞而倒吸一口凉气。`);
							hostageAction.push(`在${his}生态建筑的国际都市公共空间里，谨慎地同一群奴隶交谈。`);
						} else if (V.rival.duration <= 20) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.counter.vaginal += 1;
							hostageAction.push(`为一份关于新宗教对奴隶期望的报告而哭泣。`);
							hostageAction.push(`对生态城中宗教仪式的视频不解地摇着${his}的头。`);
							hostageAction.push(`在 ${his} 生态建筑的大都会公共空间里，愉快地同一群奴隶聊天。`);
						} else {
							hostageActor.counter.vaginal += 1;
							hostageAction.push(`就你的新宗教的恐怖之处发表公开演讲。`);
							hostageAction.push(`嘲笑你生态城里宗教仪式的视频有多荒唐。`);
							hostageAction.push(`和一群奴隶聊天，在${his}生态建筑的国际化公共空间里感到宾至如归。`);
						}
						break;
					case "Multiculturalism":
						if (V.rival.duration <= 5) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageAction.push(`拒绝${his}新宗教的教义。`);
							hostageAction.push(`拒绝为你生态建筑的救赎祈祷。`);
							hostageAction.push(`在几名男子靠近 ${him} 想发生性关系时惊慌失措。`);
						} else if (V.rival.duration <= 10) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.fetishStrength += 5;
							hostageActor.counter.oral += 10;
							hostageActor.counter.vaginal += 10;
							hostageActor.counter.anal += 10;
							hostageActor.counter.mammary += 10;
							hostageAction.push(`不情愿地遵循${his}新宗教的教义。`);
							hostageAction.push(`质疑为何要让${he}为你的生态建筑的救赎祈祷。`);
							hostageAction.push(`${he}被迫同时服侍三根鸡巴时痛哭流涕。`);
						} else if (V.rival.duration <= 15) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.fetishStrength += 5;
							hostageActor.counter.oral += 25;
							hostageActor.counter.vaginal += 25;
							hostageActor.counter.anal += 25;
							hostageActor.counter.mammary += 25;
							hostageAction.push(`为你的生态建筑中的公民和奴隶的灵魂祈祷。`);
							hostageAction.push(`试图为你的生态建筑祈祷救赎。`);
							hostageAction.push(`试图尽快取悦${him}里的三根阴茎。`);
						} else if (V.rival.duration <= 20) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.counter.oral += 50;
							hostageActor.counter.vaginal += 50;
							hostageActor.counter.anal += 50;
							hostageActor.counter.mammary += 50;
							hostageAction.push(`为您穹顶都市中的公民与奴隶的灵魂而哭泣。`);
							hostageAction.push(`持续为你的生态建筑得到拯救而祈祷。`);
							hostageAction.push(`享受着归属于一个如此热衷于用鸡巴填满${him}的宗教。`);
						} else {
							hostageActor.counter.oral += 100;
							hostageActor.counter.vaginal += 100;
							hostageActor.counter.anal += 100;
							hostageActor.counter.mammary += 100;
							hostageAction.push(`恳请公众为你的生态建筑中公民与奴隶的救赎祈祷。`);
							hostageAction.push(`拼命祈祷你的生态建筑得到救赎。`);
							hostageAction.push(`正用 ${his} 身体能容纳的尽可能多的屌经历一场宗教般的体验。`);
						}
						break;
					case "Intellectual Dependency":
						if (V.rival.duration <= 5) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageAction.push(`拒绝留心${his}的课程。`);
							hostageAction.push(`拒绝表现得像个得体的${girl}。`);
							hostageAction.push(`在威胁到${his}所有者的声誉后被迫参加矫正培训。`);
						} else if (V.rival.duration <= 10) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.fetishStrength += 5;
							hostageActor.counter.oral += 10;
							hostageActor.counter.vaginal += 10;
							hostageActor.counter.anal += 10;
							hostageActor.intelligenceImplant = Math.clamp(hostageActor.intelligenceImplant + 1, 0, 30);
							hostageActor.skill.oral = Math.clamp(hostageActor.skill.oral + 5, 0, 100);
							hostageActor.skill.entertainment = Math.clamp(hostageActor.skill.entertainment + 5, 0, 100);
							hostageActor.skill.anal = Math.clamp(hostageActor.skill.anal + 5, 0, 100);
							hostageActor.skill.vaginal = Math.clamp(hostageActor.skill.vaginal + 5, 0, 100);
							hostageActor.skill.whoring = Math.clamp(hostageActor.skill.whoring + 5, 0, 100);
							hostageAction.push(`在摆好姿势以妥善取悦${his}伴侣时默默哭泣。`);
							hostageAction.push(`不情愿地把一本书平衡在 ${his} 头上，以完善 ${his} 的姿势。`);
							hostageAction.push(`不情愿地练习发音，以免惹恼${his}主人。`);
						} else if (V.rival.duration <= 15) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.fetishStrength += 5;
							hostageActor.counter.oral += 10;
							hostageActor.counter.vaginal += 10;
							hostageActor.counter.anal += 10;
							hostageActor.intelligenceImplant = Math.clamp(hostageActor.intelligenceImplant + 2, 0, 30);
							hostageActor.skill.oral = Math.clamp(hostageActor.skill.oral + 5, 0, 100);
							hostageActor.skill.entertainment = Math.clamp(hostageActor.skill.entertainment + 5, 0, 100);
							hostageActor.skill.anal = Math.clamp(hostageActor.skill.anal + 5, 0, 100);
							hostageActor.skill.vaginal = Math.clamp(hostageActor.skill.vaginal + 5, 0, 100);
							hostageActor.skill.whoring = Math.clamp(hostageActor.skill.whoring + 5, 0, 100);
							hostageAction.push(`试图通过一场关于性满足的考试。`);
							hostageAction.push(`努力装作没有反应，因为${he}正被${his}主人的客人动手动脚地摸。`);
							hostageAction.push(`试图讨好${his}主人的朋友们，不要成为一个失败者。`);
						} else if (V.rival.duration <= 20) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.counter.oral += 10;
							hostageActor.counter.vaginal += 10;
							hostageActor.counter.anal += 10;
							hostageActor.intelligenceImplant = Math.clamp(hostageActor.intelligenceImplant + 2, 0, 30);
							hostageActor.skill.oral = Math.clamp(hostageActor.skill.oral + 5, 0, 100);
							hostageActor.skill.entertainment = Math.clamp(hostageActor.skill.entertainment + 5, 0, 100);
							hostageActor.skill.anal = Math.clamp(hostageActor.skill.anal + 5, 0, 100);
							hostageActor.skill.vaginal = Math.clamp(hostageActor.skill.vaginal + 5, 0, 100);
							hostageActor.skill.whoring = Math.clamp(hostageActor.skill.whoring + 5, 0, 100);
							hostageAction.push(`展现出引出强烈射精的正确技巧。`);
							hostageAction.push(`优雅地为${his}的主人招揽一位客户。`);
							hostageAction.push(`在商业谈判期间，给 ${his} 所有者的客户口交。`);
						} else {
							hostageActor.counter.oral += 10;
							hostageActor.counter.vaginal += 10;
							hostageActor.counter.anal += 10;
							hostageAction.push(`勤奋地向一群新来的${girlU}展示一系列高级性交体位。`);
							hostageAction.push(`即使一缕精液溅到了 ${his} 的脸上，你仍然举止优雅。`);
							hostageAction.push(`保持完全静止，让 ${his} 的主人和一位客户在 ${his} 赤裸的身体上吃寿司。即使他们玩弄 ${his} 脆弱的阴蒂和乳头，${he} 也毫无反应。`);
						}
						break;
					case "Slave Professionalism":
						if (V.rival.duration <= 5) {
							hostageActor.trust += 5;
							hostageActor.devotion += 5;
							hostageActor.counter.vaginal += 10;
							hostageActor.energy += 5;
							hostageActor.addict += 2;
							hostageActor.hLength += 7;
							hostageActor.intelligenceImplant = Math.clamp(hostageActor.intelligenceImplant - 5, 0, 30);
							hostageActor.intelligence = Math.clamp(hostageActor.intelligence - 5, -100, 100);
							hostageAction.push(`在服用大量春药后，${he}忍不住哭泣，努力克制自己不要手淫。`);
							hostageAction.push(`按着${his}的头，努力背诵${his}最喜欢的诗。`);
							hostageAction.push(`拒绝涂抹递给${him}的化妆品。`);
						} else if (V.rival.duration <= 10) {
							hostageActor.trust += 5;
							hostageActor.devotion += 5;
							hostageActor.fetishStrength += 5;
							hostageActor.intelligenceImplant = Math.clamp(hostageActor.intelligenceImplant - 5, 0, 30);
							hostageActor.intelligence = Math.clamp(hostageActor.intelligence - 5, -100, 100);
							hostageActor.counter.oral += 30;
							hostageActor.counter.vaginal += 30;
							hostageActor.counter.anal += 30;
							hostageActor.energy += 5;
							hostageActor.addict += 2;
							hostageActor.hLength += 7;
							hostageAction.push(`哭泣着，当${he}骑着一个阴茎达到高潮。`);
							hostageAction.push(`努力不忘记被捕获前${his}生活的记忆。`);
							hostageAction.push(`犹豫地试穿衣服，并在镜子前欣赏${his}的身材。`);
						} else if (V.rival.duration <= 15) {
							hostageActor.trust += 5;
							hostageActor.devotion += 5;
							hostageActor.fetishStrength += 5;
							hostageActor.intelligenceImplant = Math.clamp(hostageActor.intelligenceImplant - 5, 0, 30);
							hostageActor.intelligence = Math.clamp(hostageActor.intelligence - 10, -100, 100);
							hostageActor.counter.oral += 50;
							hostageActor.counter.vaginal += 50;
							hostageActor.counter.anal += 50;
							hostageActor.energy += 5;
							hostageActor.addict += 2;
							hostageActor.hLength += 7;
							hostageAction.push(`被提供了一系列娱乐选择，却选择了${hisU}两腿之间的那个。`);
							hostageAction.push(`走路时，${his}个乳房从${his}件上衣和${his}条短裙中晃动出来，显露出${his}缺乏内裤的下身。`);
							hostageAction.push(`在镜中欣赏${himself}。`);
						} else if (V.rival.duration <= 20) {
							hostageActor.trust += 5;
							hostageActor.devotion += 5;
							hostageActor.intelligenceImplant = Math.clamp(hostageActor.intelligenceImplant - 5, 0, 30);
							hostageActor.intelligence = Math.clamp(hostageActor.intelligence - 10, -100, 100);
							hostageActor.counter.oral += 70;
							hostageActor.counter.vaginal += 40;
							hostageActor.counter.anal += 30;
							hostageActor.energy += 5;
							hostageActor.addict += 2;
							hostageActor.hLength += 7;
							hostageActor.lips = Math.clamp(hostageActor.lips + 5, 0, 100);
							if (V.seePreg !== 0) {
								hostageActor.preg++;
								hostageActor.pregWeek++;
								SetBellySize(hostageActor);
							}
							hostageAction.push(`邋遢地吸吮着阴茎，同时将它插入到${his}的肛门和阴道中。`);
							hostageAction.push(`努力系上${his}的上衣，最后放弃，不穿它了。`);
							if (V.seePreg !== 0) {
								hostageAction.push(`试图吸吮${his}日益隆起的孕肚。`);
							}
							hostageAction.push(`${his} 撅起肿胀的嘴唇，对着 ${his} 自己的倒影。`);
						} else {
							hostageActor.counter.oral += 70;
							hostageActor.counter.vaginal += 40;
							hostageActor.counter.anal += 30;
							hostageActor.hLength += 7;
							hostageActor.lips = Math.clamp(hostageActor.lips + 5, 0, 100);
							if (V.seePreg !== 0) {
								hostageActor.preg++;
								hostageActor.pregWeek++;
								SetBellySize(hostageActor);
							}
							hostageAction.push(`${he}能想到多少根鸡巴就用多少：一根含在嘴里，两根在`);
							if (hostageActor.vagina > -1) {
								r.push(`each`);
							} else {
								r.push(his);
							}
							r.push(`一个洞，每只手还各有一个。`);
							hostageAction.push(`推着滑动门，乞求被放出去。`);
							hostageAction.push(`正望着窗户里${his}的倒影，完全没意识到${he}正给下方街道奉上怎样的表演。`);
						}
						break;
					case "Petite Admiration":
						if (V.rival.duration <= 5) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.counter.oral += 1;
							hostageActor.counter.vaginal += 1;
							hostageActor.counter.anal += 1;
							hostageAction.push(`${he}被${his}高大的伴侣抱来抱去，徒劳地挣扎着。`);
							hostageAction.push(`蜷缩在床下，以躲避${his}大得多的伴侣。`);
							hostageAction.push(`挣扎着把 ${his} 的头从 ${his} 大得多的伴侣的胯间拉开。`);
						} else if (V.rival.duration <= 10) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.fetishStrength += 5;
							hostageActor.counter.oral += 7;
							hostageActor.counter.vaginal += 3;
							hostageActor.counter.anal += 3;
							hostageAction.push(`${he}被${his}那位身材高大的伴侣抱在怀中，在巨构建筑的一处公共空间里四处走动，向${himself}哭诉。`);
							hostageAction.push(`畏缩着，因为 ${his} 那体型大得多的伴侣把 ${him} 坐到 ${his2} 腿上，并抚摸 ${him}。`);
							hostageAction.push(`轻声哭泣，因为 ${his} 体型大得多的伴侣将 ${his} 的脸按向 ${his2} 的胯部。`);
						} else if (V.rival.duration <= 15) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.fetishStrength += 5;
							hostageActor.counter.oral += 15;
							hostageActor.counter.vaginal += 7;
							hostageActor.counter.anal += 7;
							hostageAction.push(`平静地让 ${his} 那高耸的伴侣抱着 ${him} 在生态建筑的一处公共区域里走动。`);
							hostageAction.push(`小心翼翼地坐在 ${his} 那体型大得多的伴侣腿上，任由 ${him2} 抚摸 ${his} 的身体。`);
							hostageAction.push(`小心地让${his}用嘴伺候${his}那大得多的伴侣的胯部。`);
						} else if (V.rival.duration <= 20) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.counter.oral += 15;
							hostageActor.counter.vaginal += 7;
							hostageActor.counter.anal += 7;
							hostageAction.push(`愉快地让${his}高大的伴侣在建筑群的公共区域抱着${him}走动，而${he}则抚摸着${his2}的生殖器。`);
							hostageAction.push(`愉快地躺在 ${his} 体型大得多的伴侣腿上，同时 ${he2} 抚摸着 ${his} 的头。`);
							hostageAction.push(`快乐地将${his}的嘴用在${his}更大伴侣的生殖器上。`);
						} else {
							hostageActor.counter.oral += 30;
							hostageActor.counter.vaginal += 15;
							hostageActor.counter.anal += 15;
							hostageAction.push(`乞求着 ${his} 高大的伴侣把 ${him} 抱起来，带 ${him} 去散步并发生关系。`);
							hostageAction.push(`享受着${his}那个大得多的伴侣进入${him}体内的感觉，同时${he}坐在${his2}腿上。`);
							hostageAction.push(`愉快地将 ${his}嘴巴用在 ${his}更大的伴侣的生殖器上，而 ${he2}则回报以同样的方式。`);
						}
						break;
					case "Statuesque Glorification":
						if (V.rival.duration <= 5) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.counter.oral += 1;
							hostageActor.counter.vaginal += 1;
							hostageActor.counter.anal += 1;
							hostageAction.push(`坐在桌子上，让个子较矮的 ${woman2} 够不着，并对着 ${him2} 咒骂。`);
							hostageAction.push(`使${his}较小的伴侣无法够到${him}。`);
							hostageAction.push(`斥责${his}较小伴侣的示好。`);
						} else if (V.rival.duration <= 10) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.fetishStrength += 5;
							hostageActor.counter.oral += 3;
							hostageActor.counter.vaginal += 7;
							hostageActor.counter.anal += 7;
							hostageAction.push(`轻声哭泣着，一名较矮的${woman2}正急切地抚摸${him}。`);
							hostageAction.push(`躲避${his}较矮的伴侣。`);
							hostageAction.push(`好奇地探索${his}较矮伴侣的身体。`);
						} else if (V.rival.duration <= 15) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.fetishStrength += 5;
							hostageActor.counter.oral += 7;
							hostageActor.counter.vaginal += 13;
							hostageActor.counter.anal += 13;
							hostageAction.push(`试图从${his}较矮的伴侣的舌头在${his}的阴道中得到片刻的喘息。`);
							hostageAction.push(`侧躺搂抱${his}较矮的伴侣。`);
							hostageAction.push(`小心地给${his}较矮的伴侣做全身按摩。`);
						} else if (V.rival.duration <= 20) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.counter.oral += 7;
							hostageActor.counter.vaginal += 13;
							hostageActor.counter.anal += 13;
							hostageAction.push(`轻拍 ${his} 娇小爱人的头。`);
							hostageAction.push(`把${his}的头枕在${his}小情人的腿上休息。`);
							hostageAction.push(`帮助支持 ${his} 小可爱，让 ${he2} 能够和 ${him} 正确地进行性行为。`);
						} else {
							hostageActor.counter.oral += 15;
							hostageActor.counter.vaginal += 25;
							hostageActor.counter.anal += 25;
							hostageAction.push(`沉浸在余韵中，娇小的爱人${his}坐在${his}腿上。`);
							hostageAction.push(`在${his}的小个子情人耳边低语着性感的话。`);
							hostageAction.push(`抱着${his}，紧紧搂着这个小小的爱人，像${he2}一样，fuck${him}，深入如${he2}所能.`);
						}
						break;
					default:
						if (V.rival.duration <= 5) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageAction.push(`拒绝相信那些不符合你方舟复兴主义文化的奴隶会遭遇什么。`);
							hostageAction.push(`拒绝相信你生态城复兴派公开活动的视频是真的。`);
							hostageAction.push(`拒绝与其他奴隶交往。`);
						} else if (V.rival.duration <= 10) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.fetishStrength += 5;
							hostageActor.counter.vaginal += 1;
							hostageAction.push(`不情愿地阅读一份报告，内容是关于那些不适应你生态城复兴主义文化的奴隶会遭遇什么。`);
							hostageAction.push(`质疑一段关于你的生态建筑复兴派公开活动的视频的真实性。`);
							hostageAction.push(`不情愿地在${his}生态建筑的现代化公共空间里消磨时间。`);
						} else if (V.rival.duration <= 15) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.fetishStrength += 5;
							hostageActor.counter.vaginal += 1;
							hostageAction.push(`对一份关于不适应你生态建筑复兴主义文化的奴隶会遭遇什么的报告倒吸一口凉气。`);
							hostageAction.push(`看到你生态建筑中复兴派公开活动的视频，因其中的荒诞而倒吸一口凉气。`);
							hostageAction.push(`在${his}生态建筑的现代公共空间里，谨慎地同一群奴隶交谈。`);
						} else if (V.rival.duration <= 20) {
							hostageActor.trust -= 5;
							hostageActor.devotion -= 5;
							hostageActor.counter.vaginal += 1;
							hostageAction.push(`为一份关于不适应你生态城复兴主义文化的奴隶会遭遇什么的报告而哭泣。`);
							hostageAction.push(`对生态城复兴派公开活动的视频不解地摇着${his}的头。`);
							hostageAction.push(`在 ${his} 生态建筑的现代化公共空间里，愉快地同一群奴隶聊天。`);
						} else {
							hostageActor.counter.vaginal += 1;
							hostageAction.push(`教育公众，让他们了解不符合你生态建筑复兴主义文化的奴隶会遭遇什么。`);
							hostageAction.push(`嘲笑你生态城里复兴派公开活动的视频有多荒唐。`);
							hostageAction.push(`和一群奴隶聊天，在${his}生态建筑的现代化公共空间里感到宾至如归。`);
						}
				}
				r.push(hostageAction.random());
			}
		}

		App.Events.addParagraph(node, r);

		App.UI.DOM.appendNewElement("p", node, `你提醒自己，这场冲突的成败不会以传统的即将胜利或失败的标准来衡量。这里首要关注的是你的资产与对手资产的分量对比。提升你生态建筑的繁荣度会让你更接近胜利${V.rival.state === 2 ? `, 同样，也可以通过经济手段打击你对手邻近生态建筑区的繁荣` : ``}. 当然，你也可以采取更直接的行动。`);

		r = [];

		r.push(`${capFirstChar(V.assistant.name)} collates several options for directly attacking your rival. This is a corporate war, not a military one; 你的同僚不会容忍直接攻击 ${himR}. You must bankrupt your opponent so they are no longer able to hide within the physical and intangible fortress that is their arcology. Your rival`);
		if ((V.rival.prosperity - V.rival.power) / V.arcologies[0].prosperity < 0.6) {
			r.push(`经济上已濒临崩溃，使他们处于失败的边缘。`);
		} else if ((V.rival.prosperity - V.rival.power) / V.arcologies[0].prosperity < 0.7) {
			r.push(`财政状况糟糕，正一步步走向最终的瓦解和失败。`);
		} else if ((V.rival.prosperity - V.rival.power) / V.arcologies[0].prosperity < 0.8) {
			r.push(`经历了一些沉重的公司打击，但仍屹立不倒。`);
		} else if ((V.rival.prosperity - V.rival.power) / V.arcologies[0].prosperity < 0.9) {
			r.push(`开始感受到压力。`);
		} else {
			r.push(`is essentially undamaged; 你面前还有艰巨的工作。`);
		}
		App.Events.addParagraph(node, r);

		const result = App.UI.DOM.appendNewElement("div", node);

		App.UI.DOM.appendNewElement("div", result, App.UI.DOM.link(
			`Apply ${cashFormat(10000)} in standard corporate warfare`,
			() => {
				cashX(-10000, "war");
				if (random(1, 100) > 50) {
					V.rival.power += 2;
					jQuery(result).empty().append(`Money is your infantry, your weapon, your ammunition in one. Last century, your soldiers would have died taking the enemy's positions. Today, your ¤ die <span class="positive">taking</span> ${hisR} holdings. Once more unto the breach.`);
				} else {
					V.rival.power++;
					jQuery(result).empty().append(`Money is your infantry, your weapon, your ammunition in one. Last century, your soldiers would have died before the enemy's machine guns. Today, your ¤ die <span class="red">failing to take</span> ${hisR} holdings. Once more unto the breach.`);
				}
			}
		));

		App.UI.DOM.appendNewElement("div", result, App.UI.DOM.link(
			`Spend ${cashFormat(10000)} funding sabotage`,
			() => {
				cashX(-10000, "war");
				if (random(1, 100) > 70) {
					repX(-100, "war");
					V.rival.power += 5;
					jQuery(result).empty().append(`Since you are not so uncouth as to, for example, help fund a coup attempt, you fund traditional acts of corporate sabotage, including hacking, slander, and actual, physical thievery. There are some <span class="reputation dec">minor rumors</span> 认为你该负责，但它们被 <span class="positive">great pressure</span> 这些事件给你的敌人造成的。`);
				} else {
					repX(-500, "war");
					V.rival.power += 2;
					jQuery(result).empty().append(`Since you are not so uncouth as to, for example, help fund a coup attempt, you fund traditional acts of corporate sabotage, including hacking, slander, and actual, physical thievery. Unfortunately, you seem to be a step behind this week. Your enemy <span class="red">prevents</span> 挫败了你的许多攻击，甚至设法让几个小角色公开认罪，而这些 <span class="reputation dec">damage</span> your reputation.`);
				}
			}
		));
		App.UI.DOM.appendNewElement("div", result, App.UI.DOM.link(
			`Use ${cashFormat(25000)} creating local shortages`,
			() => {
				cashX(-25000, "war");
				V.rival.power += 3;
				jQuery(result).empty().append(`With enough money, it'完全有可能暂时压垮甚至自由城市先进的自由市场。你挑选了几样关键物品——药物原料、电子元件和其他实物——并买下原本要运给你对手的货物's 生态建筑。 ${HisR} tenants are <span class="positive">seriously inconvenienced</span> 并把他们的困难归咎于倒霉的房东。`);
			}
		));

		App.UI.DOM.appendNewElement("div", result, App.UI.DOM.link(
			`Devote ${cashFormat(50000)} 用于购买同僚的支持`,
			() => {
				cashX(-50000, "war");
				V.rival.power += 5;
				jQuery(result).empty().append(`Your fellow arcology owners have an interest in seeing the funder of the Daughters' attempt on you destroyed, but few of them are willing to spend any money or real effort on the matter. You do a few of them the favor of making the money and effort spent yours. Your rival finds ${hisR} dealings with your mutual peers becoming <span class="positive">strangely difficult.</span> 市场舆论正在向你倾斜。`);
			}
		));
		if (V.arcologies[0].FSRestartDecoration === 100) {
			if (V.rep >= 15000) {
				const link = App.UI.DOM.appendNewElement("div", result, App.UI.DOM.link(
					`利用你的人脉扼制对手的生态建筑`,
					() => {
						V.rival.power += 10;
						jQuery(result).empty().append(`随着所有外部补给线以及数条内部补给线被切断, ${hisR} 租户们面临着即将来临的毁灭，而且 <span class="positive">rise up</span> against their hapless landlord. ${HeR} will not be able to weather such a siege for long.`);
					}
				));
				App.Events.addNode(link, [` 此选项之所以可用，是因为你拥有 <span class="skill player">societal connections,</span> and will economically devastate your rival`], "span", "note");
			}
		}
		if (V.PC.career === "mercenary" || V.PC.career === "arcology owner") {
			if (V.mercenaries >= 3) {
				const link = App.UI.DOM.appendNewElement("div", result, App.UI.DOM.link(
					`如果你的同侪之间发动攻击是隐蔽进行的，他们是可以容忍的`,
					() => {
						const el = new DocumentFragment();
						const r = [];
						r.push(`一天晚上，你在办公室工作到很晚, ${V.assistant.name}'s avatar glowing companionably beside you. Without preamble, ${heA} reports to you in ${hisA} normal tones, "Team One reports ${nickname()} EKIA. Confirm, E. K. I. A. No other casualties, team exfiltrating."`);
						V.rival.prosperity = 0;
						V.rival.power = 0;
						if (V.rival.state === 2) {
							for (const arc of V.arcologies) {
								if (arc.rival === 1) {
									arc.embargo = 0;
									arc.embargoTarget = -1;
									arc.influenceTarget = -1;
									arc.rival = 0;
									arc.government = "direct democracy";
									break;
								}
							}
						}
						V.rival.state = 4;
						if (V.rival.hostageState === 1) {
							r.push(`${V.assistant.name} pauses. "同时确认货件安全。"`);
							V.rival.hostageState = 2;
						}
						r.push(`You go back to your work.`);
						App.Events.addNode(el, r, "div");
						jQuery(result).empty().append(el);
					}
				));
				App.Events.addNode(link, [` 此选项之所以可用，是因为你拥有 <span class="skill player">military background,</span> 并会立即结束冲突，而不会奴役你的对手`], "span", "note");
			}
		}

		if (V.PC.skill.hacking >= 100) {
			if (V.mercenaries >= 3) {
				const link = App.UI.DOM.appendNewElement("div", result, App.UI.DOM.link(
					`锁定你的对手，让你的雇佣兵直接闯入`,
					() => {
						const el = new DocumentFragment();
						const r = [];
						r.push(`当你完全控制了对手的生态建筑系统时, ${V.assistant.name} finally reports to you in ${hisA} normal tones, "Team One reports ${nickname()}`);
						const rivalCaptured = (random(0, 100) > 50);
						if (rivalCaptured) {
							r.push(`bagged and tagged. Confirm, bagged and tagged. No`);
						} else {
							r.push(`EKIA. Confirm, E. K. I. A. No other`);
						}
						r.push(`casualties, team exfiltrating."`);
						V.rival.prosperity = 0;
						V.rival.power = 0;
						if (V.rival.state === 2) {
							for (const arc of V.arcologies) {
								if (arc.rival === 1) {
									arc.embargo = 0;
									arc.embargoTarget = -1;
									arc.influenceTarget = -1;
									arc.rival = 0;
									arc.government = "direct democracy";
									if (rivalCaptured) {
										if (arc.FSSupremacist > 20) {
											// @ts-ignore
											V.rival.race = arc.FSSupremacistRace;
										} else if (arc.FSSubjugationist > 20) {
											V.rival.race = Array.from(App.Data.misc.filterRacesPublic.keys()).filter(race => race !== arc.FSSubjugationistRace).random();
										}
									}
									break;
								}
							}
						}
						if (rivalCaptured) {
							V.rival.state = 3;
						} else {
							V.rival.state = 4;
						}

						if (V.rival.hostageState === 1) {
							r.push(`${V.assistant.name} pauses. "同时确认货件安全。"`);
							V.rival.hostageState = 2;
						}
						r.push(`对自己干得漂亮暗自窃笑，你`);
						if (rivalCaptured) {
							r.push(`await the bastard's arrival.`);
							App.Events.addParagraph(el, r);
							App.UI.DOM.appendNewElement("div", el, pRivalryCapture("mercs"));
						} else {
							r.push(`return to your usual work.`);
							App.Events.addParagraph(el, r);
						}

						jQuery(result).empty().append(el);
					}
				));
				App.Events.addNode(link, [` 此选项之所以可用，是因为你拥有 <span class="skill player">your hacking mastery,</span> 并会立即结束冲突，有机会奴役你的对手`], "span", "note");
			}
		}
		return node;
		function nickname() {
			switch (V.rival.FS.name) {
				case "Racial Subjugationism":
					return `Racemixer`;
				case "Racial Supremacism":
					return `Miscegenator`;
				case "Repopulation Focus":
					return `Sterilizer`;
				case "Eugenics":
					return `Breeder`;
				case "Gender Radicalism":
					return `Handholder`;
				case "Gender Fundamentalism":
					return `Sodomite`;
				case "Paternalism":
					return `Lucifer`;
				case "Degradationism":
					return `Archangel Prime`;
				case "Body Purism":
					return `Plastic Surgeon`;
				case "Transformation Fetishism":
					return `Purist One`;
				case "Youth Preferentialism":
					return `Cake Eater`;
				case "Maturity Preferentialism":
					return `Epheb`;
				case "Slimness Enthusiasm":
					return `Grower`;
				case "Asset Expansionism":
					return `Flat Lover`;
				case "Pastoralism":
					return `Gym Rat`;
				case "Physical Idealism":
					return `Feeder`;
				case "Hedonistic Decadence":
					return `Gym Rat`;
				case "Chattel Religionism":
					return `Cultural Marxist`;
				case "Multiculturalism":
					return `Prophet`;
				case "Intellectual Dependency":
					return `Teacher`;
				case "Slave Professionalism":
					return `Brain Drainer`;
				case "Petite Admiration":
					return `Macrophile`;
				case "Statuesque Glorification":
					return `Midget Muncher`;
				default:
					return `Target One`;
			}
		}
	}
};
