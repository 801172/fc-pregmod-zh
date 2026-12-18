App.Events.RESSNightVisit = class RESSNightVisit extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
		]; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				canMove,
				s => s.rules.speech !== "restrictive",
				s => s.rules.release.master === 1,
				s => s.devotion >= -20,
				s => s.trust >= -20,
				s => s.energy > 75,
				s => ((canDoVaginal(s) && s.vagina > 0) || (canDoAnal(s) && s.anus > 0))
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him, himself
		} = getPronouns(eventSlave);
		const {title: Master} = getEnunciation(eventSlave);
		const belly = bellyAdjective(eventSlave);

		let artDiv = document.createElement("div"); // named container so we can replace it later
		App.Events.drawEventArt(artDiv, eventSlave);
		node.appendChild(artDiv);

		let r = [];
		r.push(`当你准备就寝时，`);
		r.push(contextualIntro(V.PC, eventSlave, true));
		if (!canWalk(eventSlave)) {
			if (eventSlave.rules.mobility === "permissive") {
				r.push(`hobbles`);
			} else {
				r.push(`crawls`);
			}
		} else if (shoeHeelCategory(eventSlave) > 1) {
			r.push(`totters`);
		} else if (eventSlave.belly >= 10000) {
			r.push(`waddles`);
		} else {
			r.push(`walks`);
		}
		r.push(`进入你的卧室，在您面前顺从地${canStand(eventSlave) ? "stands" : "settles"}。既然${he}被允许提问，`);
		if (!canTalk(eventSlave)) {
			r.push(`${he} 用手势恳求你和 ${him} 发生性关系。`);
		} else {
			if (eventSlave.lips > 70) {
				r.push(`${he} 用 ${his} 那对厚实、善于吮吸的嘴唇温顺地说，`);
			} else if (eventSlave.piercing.lips.weight+eventSlave.piercing.tongue.weight > 2) {
				r.push(`${he} 透过${his}碍事的口部穿孔，温顺地说着，`);
			} else {
				r.push(`${he} says meekly,`);
			}
			r.push(Spoken(eventSlave, `"${capFirstChar(Master)}，请和我发生关系好吗？"`));
		}

		App.Events.addParagraph(node, r);
		let choices = [];
		if (canDoVaginal(eventSlave) || canDoAnal(eventSlave)){
			choices.push(new App.Events.Result(`按照 ${he} 的要求与 ${him} 交配`, fuck, (eventSlave.anus === 0 && canDoAnal(eventSlave)) || (eventSlave.vagina === 0 && canDoVaginal(eventSlave)) ? `此选项将夺走${his}的童贞` : null));
			if (canDoVaginal(eventSlave)) {
				choices.push(new App.Events.Result(`Rape ${him}`, rape, (eventSlave.vagina === 0) ? `此选项将夺走${his}的童贞` : null));
			}
			if (canDoAnal(eventSlave)) {
				choices.push(new App.Events.Result(`Assrape ${him}`, assrape, (eventSlave.anus === 0) ? `此选项将剥夺 ${his} 的肛门处女膜` : null));
			}
		}
		choices.push(new App.Events.Result(`Play with ${him}`, play, (eventSlave.anus === 0 && canDoAnal(eventSlave)) || (eventSlave.vagina === 0 && canDoVaginal(eventSlave)) ? `此选项将夺走${his}的童贞` : null));
		choices.push(new App.Events.Result(`Send ${him} away`, away));
		App.Events.addResponses(node, choices);

		function fuck(){
			r = [];
			r.push(`${He} 几乎喜极而泣，`);
			if (V.PC.dick === 0) {
				r.push(`你的穿戴式假阳具进入`);
			} else {
				r.push(`you enter`);
			}
			r.push(`${him}。你们两个已经`);
			if (canDoVaginal(eventSlave) && canDoAnal(eventSlave)) {
				r.push(`充满激情的口交、普通性交，最后是肛交`);
			} else if (canDoVaginal(eventSlave)) {
				r.push(`gentle vanilla sex`);
			} else {
				r.push(`gentle anal sex`);
			}
			r.push(`for the rest of the`);
			if (V.PC.vagina !== -1 && V.PC.dick !== 0) {
				r.push(`夜晚；每当你软下来片刻，${he}只需为你口交，你就又硬如岩石`);
			} else {
				r.push(`night.`);
			}
			r.push(`当你变换姿势时，`);
			if (eventSlave.belly >= 5000) {
				r.push(`并多亏了${his} ${belly}，探索了几种不寻常的。`);
				if (eventSlave.bellyPreg >= 3000) {
					r.push(`pregnancy,`);
				} else {
					r.push(`belly,`);
				}
			}
			r.push(`${he}只要${he}做得到就会扭身面向你。当${he}成功做到时，${he}会在${he}能够到你的嘴唇时亲吻你，并且${he}`);
			if (canSee(eventSlave)) {
				r.push(`深深地凝视着你的眼睛`);
			} else {
				r.push(`用${his}自己的脸迎上你的脸`);
			}
			r.push(`在${he}做不到时。${His}对你的信任<span class="trust inc">已增加。</span>`);
			eventSlave.trust += 4;
			if (canDoVaginal(eventSlave) && canDoAnal(eventSlave)) {
				r.push(VCheck.Both(eventSlave, 6));
			} else if (canDoVaginal(eventSlave)) {
				r.push(VCheck.Vaginal(eventSlave, 4));
			} else {
				r.push(VCheck.Anal(eventSlave, 4));
			}
			seX(eventSlave, "oral", V.PC, "penetrative", 3);
			return r;
		}

		function rape() {
			r = [];
			r.push(`你命令${him}跪下。${He}满怀希望地照做了，但当你……时，${his}对欢愉性爱的期待随着一声可悲的小小抽气声消散了`);
			if (V.PC.dick === 0) {
				r.push(`don a strap-on and`);
			}
			r.push(`把${him}推到地上。除了带着 arousal ${he}，你什么也没带，就粗暴地强奸了${him}，fuck ${his}`);
			if (V.seeRace === 1) {
				r.push(eventSlave.race);
			}
			r.push(`将 pussy 推到你能做到的极限，而不会损坏${him}。`);
			if (((eventSlave.fetish === Fetish.SUBMISSIVE && (eventSlave.fetishStrength > 60 || eventSlave.energy > 95))) && (eventSlave.fetishKnown === 1)) {	// TODO: .energy should behave differently
				r.push(`${He}的顺从程度如此之高，以至于一段时间后，愉悦压倒了痛苦，以至于${he}竟然达到了<span class="devotion inc">的哭泣式高潮。</span>`);
			} else {
				r.push(`${He}明白了：${he}是你的财产，${his}的欲望完全由你的意志支配。${His}<span class="devotion inc">对你顺从</span>与<span class="trust dec">对你的恐惧</span>都加深了。`);
				eventSlave.trust -= 3;
			}
			eventSlave.devotion += 3;
			r.push(VCheck.Vaginal(eventSlave, 1));
			return r;
		}

		function assrape() {
			r = [];
			r.push(`你命令${him}跪下。${He}满怀希望地照做了，但当你……时，${his}对欢愉性爱的期待随着一声可悲的小小抽气声消散了`);
			if (V.PC.dick === 0) {
				r.push(`don a strap-on and`);
			}
			if (V.PC.vagina !== -1) {
				r.push(`用几根手指沾取一些你的淫水作为临时润滑剂。`);
			} else {
				r.push(`朝${his}的屁眼吐口水。`);
			}
			r.push(`只用一点唾液作为润滑剂，你粗暴地将${him}肛交，狠狠地插入${his}`);
			if (V.seeRace === 1) {
				r.push(eventSlave.race);
			}
			r.push(`在不会伤到 ${him} 的前提下，把 ${him} 的屁股弄到极限。`);
			if (((eventSlave.fetish === "buttslut" && eventSlave.fetishStrength > 60) || (eventSlave.energy > 95)) && (eventSlave.fetishKnown === 1)) {
				r.push(`${He} 爱肛交爱到一定程度，以至于一段时间后愉悦压倒了痛苦，以至于 ${he} 经历了一次 <span class="devotion inc"> 的哭泣式高潮。</span>`);
			} else {
				r.push(`${He}明白了：${he}是你的财产，${his}的欲望完全由你的意志支配。${His}<span class="devotion inc">对你顺从</span>与<span class="trust dec">对你的恐惧</span>都加深了。`);
				eventSlave.trust -= 3;
			}
			eventSlave.devotion += 3;
			r.push(VCheck.Anal(eventSlave, 1));
			return r;
		}

		function play() {
			// replace slave art
			$(artDiv).empty();
			App.Events.drawEventArt(artDiv, eventSlave, "no clothing");

			r = [];
			if (canSee(eventSlave)) {
				r.push(`你上床后勾了勾手指，无声地`);
			} else if (canHear(eventSlave)) {
				r.push(`你上了床，发出性感的低吼，`);
			} else {
				r.push(`你把${him}拉向你的床，然后瘫倒在上面，`);
			}
			r.push(`命令${him}加入你。${He}`);
			if (App.Data.clothes.get(eventSlave.clothes).exposure <= 3) {
				r.push(`匆匆脱下${his}的衣服，并`);
			}
			r.push(`bounces over,`);
			if (eventSlave.chastityPenis === 1) {
				r.push(`${his} 姿势传达着 ${his} 被关押的公鸡无法表达的兴奋。`);
			} else if (eventSlave.dick > 0 && eventSlave.hormoneBalance >= 100) {
				r.push(`${his} 无力的阴茎已经流着稀薄的前列腺液。`);
			} else if (eventSlave.dick > 0 && eventSlave.balls === 0) {
				r.push(`${his}的阴茎尽管有${his}明显的兴奋，却软弱无力。`);
			} else if (eventSlave.dick > maxErectionSize(eventSlave) && !canAchieveErection(eventSlave)) {
				r.push(`${his} 肿胀的阴茎因兴奋而勃起，但又太大无法完全硬起来。`);
			} else if (eventSlave.dick > 0 && !canAchieveErection(eventSlave)) {
				r.push(`${his}的阴茎尖端带着前列腺液，却无法硬起来。`);
			} else if (eventSlave.dick > 4) {
				r.push(`${his} 巨大的阴茎坚硬无比。`);
			} else if (eventSlave.dick > 2) {
				r.push(`${his} 突然挺立的 erection.`);
			} else if (eventSlave.dick > 0) {
				r.push(`${his} 小巧的阴茎硬挺地探出。`);
			} else if (eventSlave.clit > 0) {
				r.push(`${his} 大阴唇明显变硬。`);
			} else if (eventSlave.vagina === -1) {
				r.push(`已经弓起 ${his} 的背，将 ${his} 臀部迎上前。`);
			} else {
				r.push(`${his} 肉唇因兴奋而泛着光泽。`);
			}
			r.push(`随着 ${he}`);
			if (eventSlave.belly >= 10000 || eventSlave.weight > 130) {
				r.push(`hefts ${his}`);
				if (eventSlave.bellyPreg >= 3000) {
					r.push(`gravid`);
				}
				r.push(`bulk`);
			} else {
				r.push(`climbs`);
			}
			r.push(`上床后，你带上 ${his} ${eventSlave.skin} ${hasAnyArms(eventSlave) ? "hand" : "hips"}，引导 ${him}`);
			if (V.PC.belly >= 10000 || V.PC.dick.isBetween(0, 3)) {
				r.push(`抬起臀部并面朝下，好让你骑上${him}。`);
			} else {
				r.push(`到你的腿上，背对着你。`);
			}
			r.push(`${He}幸福地叹了口气，依偎着${his}`);
			if (eventSlave.weight > 160) {
				r.push(`rippling`);
			} else if (eventSlave.weight > 95) {
				r.push(`soft`);
			} else if (eventSlave.muscles > 95) {
				r.push(`ripped`);
			} else if (eventSlave.muscles > 30) {
				r.push(`muscular`);
			} else if (eventSlave.muscles > 5) {
				r.push(`toned`);
			} else {
				r.push(`soft`);
			}
			r.push(`back`);
			if (V.PC.belly >= 10000) {
				r.push(`抵着你小腹的下缘。`);
			} else {
				r.push(`into your chest.`);
			}
			r.push(`你`);
			if (eventSlave.belly >= 5000) {
				r.push(`embrace ${his} ${belly}`);
				if (eventSlave.bellyPreg >= 3000) {
					r.push(`pregnant`);
				}
				r.push(`belly before you`);
			} else if (eventSlave.weight > 95) {
				r.push(`在你面前拥抱${his}柔软丰满的身体`);
			}
			if (eventSlave.boobs > 2000) {
				r.push(`双手抚过${his}宽阔的胸膛`);
			} else if (eventSlave.boobs > 800) {
				r.push(`托起 ${his} 的丰满乳房`);
			} else {
				r.push(`按摩${his}漂亮的胸部`);
			}
			r.push(`and tease ${his}`);
			if (eventSlave.nipples === "huge") {
				r.push(`ridiculous`);
			} else if (eventSlave.nipples === "flat") {
				r.push(`fat`);
			} else if (eventSlave.nipples === "puffy") {
				r.push(`puffy`);
			} else if (eventSlave.nipples === "inverted") {
				r.push(`shy`);
			} else if (eventSlave.nipples === "partially inverted") {
				r.push(`exposed`);
			} else if (eventSlave.nipples === "fuckable") {
				r.push(`deep`);
			} else {
				r.push(`erect`);
			}
			r.push(`乳头，当${he}摇摆${himself}的背部`);
			if (V.PC.dick === 0) {
				r.push(`于是 ${his} 的温暖紧贴着你，你的双腿正 ${his} 分开`);
			} else {
				r.push(`压在你身上，使你的阴茎夹在 ${his} 之间`);
			}
			if (eventSlave.butt > 10) {
				r.push(`unfathomable`);
			} else if (eventSlave.butt > 5) {
				r.push(`incredible`);
			} else if (eventSlave.butt > 2) {
				r.push(`healthy`);
			} else {
				r.push(`pert`);
			}
			r.push(`臀部。当${he}因所有刺激接近高潮时，${he}会本能地挤压`);
			if (V.PC.dick === 0) {
				r.push(`你的身体在${his}双腿之间，`);
			} else {
				r.push(`你的阴茎在${his}臀瓣之间，`);
			}
			r.push(`将你推向高潮。在你感受到`);
			if (V.PC.dick === 0) {
				r.push(`juices`);
			} else {
				r.push(`warm cum`);
			}
			r.push(`between ${his}`);
			if (eventSlave.weight > 190) {
				r.push(`immense`);
			} else if (eventSlave.weight > 160) {
				r.push(`massive`);
			} else if (eventSlave.weight > 130) {
				r.push(`huge`);
			} else if (eventSlave.weight > 95) {
				r.push(`thick`);
			} else if (eventSlave.weight > 10) {
				r.push(`ample`);
			} else if (eventSlave.weight >= -10) {
				r.push(`trim`);
			}
			r.push(`大腿，${he}翻过边缘并`);
			if (eventSlave.chastityPenis === 1) {
				r.push(`因高潮而颤抖，精液从${his}的贞操笼中滴落。`);
			} else if (eventSlave.dick > 0 && eventSlave.hormoneBalance >= 100) {
				r.push(`无力地射了，${his} 软掉的阴茎抽动着。`);
			} else if (eventSlave.dick > 0 && (eventSlave.balls === 0 || eventSlave.ballType === "sterile")) {
				r.push(`因高潮而颤抖， ${his} 柔软的阴茎虚弱地抽动`);
			} else if (eventSlave.balls > 4) {
				r.push(`把 ${himself} 弄得一团糟。`);
			} else if (eventSlave.balls > 2) {
				r.push(`把${his}自己的精液也添进这团狼藉中。`);
			} else if (eventSlave.balls > 0) {
				r.push(`把 ${his} 自己那点可怜的精液也加进这摊狼藉里。`);
			} else if (eventSlave.clit > 0) {
				r.push(`猛地向前倾倒，因过度刺激而喘息着，感受着在${his}巨大的阴蒂上的感觉。`);
			} else {
				r.push(`在你的怀抱中颤抖、喘息，随后心满意足地瘫软回你怀里。`);
			}
			r.push(`${His} 对您的忠诚 <span class="devotion inc">有所增加。</span>`);
			eventSlave.devotion += 4;
			if (canDoVaginal(eventSlave)) {
				r.push(VCheck.Vaginal(eventSlave));
			} else {
				r.push(VCheck.Anal(eventSlave));
			}
			return r;
		}

		function away() {
			eventSlave.devotion += 4;
			return `${He}试图掩饰${his}失望，${he}转身离开时，${he}夺门而出，你听到${him}开始哭泣。然而到了第二天早上，${his}对你命令的反应已不再那么轻佻，而是专注得多。${His}对你的服从<span class="devotion inc">提高了。</span>`;
		}
	}
};
