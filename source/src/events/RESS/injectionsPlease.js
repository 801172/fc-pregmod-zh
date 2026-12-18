App.Events.RESSInjectionsPlease = class RESSInjectionsPlease extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.expansionRequestsAllowed > 0,
			() => !FutureSocieties.isActive('FSSlimnessEnthusiast'),
		]; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				canTalk,
				s => s.drugs === "no drugs",
				s => s.rules.speech === "permissive",
				s => s.health.condition > 20,
				s => s.devotion >= -20,
				s => s.trust > 20,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, his, him, himself, girl
		} = getPronouns(eventSlave);
		const {title: Master} = getEnunciation(eventSlave);
		const drug = getDrug();

		App.Events.drawEventArt(node, eventSlave);

		App.Events.addParagraph(node, [
			`心情明显不错地来见你的是`,
			App.UI.DOM.combineNodes(contextualIntro(V.PC, eventSlave, true), "."),
			`既然允许${he}提问，${he}便直接说了出来。`,
			Spoken(eventSlave, `“${Master}，我感觉很健康，这周我一直是个乖${girl}。既然大家都拿到了那么多强效药物——”`),
			`${he} 深吸一口气，然后急急忙忙地问`,
			Spoken(eventSlave, `"——可以给我一剂${drug.text}吗"`)
		]);

		App.Events.addResponses(node, [
			new App.Events.Result(`给${him}注射必要的针剂`, necessary),
			eventSlave.pregKnown === 1
				? new App.Events.Result(`怀孕时不行`, pregnant)
				: new App.Events.Result(),
			new App.Events.Result("拒绝", decline),
			new App.Events.Result("不，而且奴隶不应提出此类请求", stop),
		]);

		function necessary() {
			eventSlave.devotion += 2;
			let r = [];
			r.push(`你给放在办公桌里的注射枪装好药，然后反复用它敲击那个顺从奴隶的`);
			const thankfulSentence = `${He} 离开时 <span class="devotion inc"> 对</span>你千恩万谢，${hasAnyArms(eventSlave) ? `massaging ${himself} in` : "quivering with"} anticipation`;
			switch (drug.type) {
				case "boobs":
					r.push(`乳房，每次都发出嘶嘶声，加压气体无痛地将药物驱入${his}的组织深处。${thankfulSentence}。一周还没结束，${his} <span class="change positive">的胸部就已经变大了，</span>令${him}欣喜不已。`);
					if (eventSlave.markings === "freckles" || eventSlave.markings === "heavily freckled") {
						r.push(`${He} 骄傲地向其他奴隶展示 ${his} 乳房的增长情况，通过跟踪 ${his} 乳房前面几颗选定的雀斑之间的距离变化来实现。`);
					}
					r.push(`引起如此快速组织变化所需剂量的生长激素让${him}感到<span class="health dec">相当不适，</span>但${he}正在正常恢复。`);
					if (eventSlave.geneMods.NCS === 0) {
						eventSlave.boobs += 200;
					} else {
						eventSlave.boobs += 100;
					}
					break;
				case "butt":
					r.push(`臀部，每次加压气体将药物无痛地注入${his}组织深处时，都会发出嘶嘶声。${thankfulSentence}。到本周末前，${his} <span class="change positive">臀部已经变大，</span>令${him}欣喜。`);
					eventSlave.butt++;
					r.push(`引起如此快速组织变化所需剂量的生长激素让${him}感到<span class="health dec">相当不适，</span>但${he}正在正常恢复。`);
					break;
				case "lips":
					r.push(`嘴唇，每次加压气体将药物无痛地注入${his}组织深处时，都会发出嘶嘶声。${thankfulSentence}。到本周末前，${his} <span class="change positive">嘴唇已经肿胀，</span>令${him}欣喜。`);
					r.push(`引起如此快速组织变化所需剂量的生长激素让${him}感到<span class="health dec">相当不适，</span>但${he}正在正常恢复。`);
					eventSlave.lips += 10;
					break;
				case "dick":
					r.push(`阴茎，每次加压气体将药物无痛地注入${his}组织深处时，都会发出嘶嘶声。${thankfulSentence}。到本周末前，${his} <span class="change positive">阴茎已经变大，</span>令${him}欣喜。`);
					eventSlave.dick++;
					if (eventSlave.balls.isBetween(1, 4, true) && random(1, 100) > 70) {
						r.push(`作为副作用，${his} <span class="change positive">的睾丸也肿胀了起来，</span> ${he}将其视为额外的好处。`);
						eventSlave.balls++;
					}
					r.push(`为造成如此迅速的变化所需剂量的生长激素和雄性激素治疗让${him}感到<span class="health dec">相当不适，</span>但${he}正在正常恢复。`);
					break;
				case "dickMinus":
					r.push(`女性化阴茎，每次加压气体将药物无痛地注入${his}组织深处时，都会发出嘶嘶声。${thankfulSentence}。到本周末前，${his} <span class="orange">阴茎已经缩小，</span>令${him}欣喜。`);
					eventSlave.dick--;
					if ((eventSlave.geneMods.NCS === 1) && (eventSlave.dick > 1) && (random(1, 100) > 50)) {
						eventSlave.dick--;
					}
					if (eventSlave.balls > 1 && random(1, 100) > 70) {
						r.push(`作为副作用，${his}的<span class="orange">睾丸也已经萎缩，</span>而${he}将其视为额外的好处。`);
						eventSlave.balls--;
						if ((eventSlave.geneMods.NCS === 1) && (eventSlave.balls > 1) && (random(1, 100) > 50)) {
							eventSlave.balls--;
						}
					}
					r.push(`为造成如此迅速的组织缩减所需剂量的生长激素和激素治疗让${him}感到<span class="health dec">相当不适，</span>但${he}正在正常恢复。`);
					break;
				case "balls":
					r.push(`阴囊，每次都会发出嘶嘶声，加压气体将药物无痛地送入${his}组织深处。${thankfulSentence}。不到一周，${his} <span class="change positive">睾丸变大了，</span>令${him}欣喜。导致如此迅速变化所需的生长激素和雄激素治疗剂量让${him}感到<span class="health dec">相当不适，</span>但${he}正在正常恢复。`);
					eventSlave.balls++;
					break;
				case "ballsMinus":
					r.push(`无用的阴囊，每次都会发出嘶嘶声，加压气体将药物无痛地送入${his}组织深处。${thankfulSentence}。不到一周，${his} <span class="orange">睾丸缩小了，</span>令${him}欣喜。导致如此迅速的组织缩小所需的生长激素和激素治疗剂量让${him}感到<span class="health dec">相当不适，</span>但${he}正在正常恢复。`);
					eventSlave.balls--;
					if ((eventSlave.geneMods.NCS === 1) && (eventSlave.balls > 1) && (random(1, 100) > 50)) {
						eventSlave.balls--;
					}
					break;
				case "clit":
					r.push(`阴蒂，每次都会发出嘶嘶声，加压气体将药物无痛地送入${his}组织深处。${thankfulSentence}。不到一周，${his} <span class="change positive">阴蒂变大了，</span>令${him}欣喜。导致如此迅速的组织变化所需的生长激素剂量让${him}感到<span class="health dec">相当不适，</span>但${he}正在正常恢复。`);
					eventSlave.clit++;
					break;
			}
			if (V.arcologies[0].FSBodyPuristLaw === 0 && V.healthyDrugsUpgrade === 0) {
				surgeryDamage(eventSlave, 10);
			} else {
				surgeryDamage(eventSlave, 5);
			}
			App.Events.refreshEventArt(eventSlave);
			return r;
		}

		function pregnant() {
			const child = eventSlave.pregType > 1 ? "children" : "child";
			eventSlave.trust++;
			return `你告诉${him}，你宁愿不给怀孕的奴隶注射大剂量的生长激素，而${he}必须尊重你的判断。${He}失望地离开了，但发誓会在${he}生产后回来。${He}对${his}的身体不满意，但<span class="trust inc">信任</span>，认为${his} ${getWrittenTitle(eventSlave)}关心${him}和${his}未出生的${child}的健康。`;
		}

		function decline() {
			eventSlave.devotion++;
			eventSlave.trust++;
			return `你告诉${him}，${he}保持${he}现在的样子更好，${he}必须在这方面尊重你的判断。${He}离开时显得更<span class="devotion inc">受宠若惊</span>而非失望。${He}对${his}自己的身体不那么缺乏安全感，并且<span class="trust inc">相信</span> ${his} ${getWrittenTitle(eventSlave)}对${him}已有安排。`;
		}

		function stop() {
			V.expansionRequestsAllowed = 0;
			return `你坚定地告诉${him}，目前你无意于给${him}使用生长激素，你的语气传达出，关于这个主题的进一步请求是不被允许的。${He}清楚地理解了，并显得有些沮丧，但相信${he}不会因为违反了一条你尚未颁布的规则而受到惩罚。你立即纠正了这个疏忽，指示你的个人助理通知大家，关于资产规模的决定只能由你本人做出。`;
		}

		/** @returns {{type:"boobs" | "butt" | "lips" | "dick" | "dick" | "dickMinus" | "balls" | "ballsMinus" | "clit", text: string}} */
		function getDrug() {
			let possibleDrugs = [];
			if (eventSlave.fetishKnown === 1 && eventSlave.fetishStrength > 60) {
				if (eventSlave.fetish === "dom") {
					if (eventSlave.dick.isBetween(0, 5) && canPenetrate(eventSlave)) {
						if (canSee(eventSlave)) { /* not taking chances on the condition in there */
							possibleDrugs.push({type: "dick", text: `阴茎增强？我知道我是个性奴，这是被强奸的地方，但当我真的和一个女孩做时，${Master}，我想看到她眼中的一点恐惧。`});
						} else {
							possibleDrugs.push({type: "dick", text: `增大阴茎？我知道我是个性奴，我存在的意义就是被fuck，但当我终于有机会fuck一个女孩时，${Master}，我希望她能因恐惧而紧缩她的屁股。`});
						}
					}
					if (canPenetrate(eventSlave) && eventSlave.scrotum > 0 && eventSlave.balls.isBetween(1, 9, true)) {
						possibleDrugs.push({type: "balls", text: `睾丸增强？我知道我是个性奴，我存在的意义就是被性交，但当我有机会性交${Master}时，我想${canHear(eventSlave) ? `hear her grunt` : `feel her shake`} 每一次我的睾丸重量撞击她的身体`});
					}
					if (eventSlave.dick === 0 && eventSlave.clit < 5 && eventSlave.vagina >= 0) {
						possibleDrugs.push({type: "clit", text: `阴蒂增强？我知道我是个性奴，这是被fuck的地方，但我想给那些傲慢的婊子一个她们永远忘不了的教训。`});
					}
				} else if (eventSlave.fetish === "sadist") {
					if (eventSlave.dick.isBetween(0, 5) && canPenetrate(eventSlave)) {
						possibleDrugs.push({type: "dick", text: `阴茎增强？我知道我是个性奴，这是被强奸的地方，但当我真的能和一个女孩发生关系时，${Master}，我希望她能伤害我。`});
					}
				} else if (eventSlave.fetish === "masochist") {
					if (eventSlave.dick > 1 && V.arcologies[0].FSSlimnessEnthusiastResearch === 1) {
						possibleDrugs.push({type: "dickMinus", text: `用荷尔蒙让我的阴茎变小？我是个性奴，这是让我被 fucking 的地方，当我像个小妓女一样被使用时，那种疼痛感觉真好，${Master}。`});
					}
					if (eventSlave.balls.isBetween(0, 10) && eventSlave.scrotum > 0) {
						possibleDrugs.push({type: "balls", text: `用激素让我的蛋蛋胀大？我知道我不会用它们，但能有这样一个诱人的施虐目标，${Master}……`});
					}
					if (eventSlave.butt < 9) {
						possibleDrugs.push({type: "butt", text: `丰臀药？那只会让人求着被好好打一顿屁股！`});
					}
				} else if (eventSlave.fetish === Fetish.SUBMISSIVE) {
					if (eventSlave.dick > 1 && V.arcologies[0].FSSlimnessEnthusiastResearch === 1) {
						possibleDrugs.push({type: "dickMinus", text: `让我的阴茎萎缩？我无需拥有大阴茎来被强奸，${Master}。我不想吓到那些可能使用我的人。`});
					}
					if (eventSlave.balls > 1 && V.arcologies[0].FSSlimnessEnthusiastResearch === 1) {
						possibleDrugs.push({type: "ballsMinus", text: `让我的睾丸萎缩？我无需在被强奸时射出成桶的精液，${Master}。我不想比那些可能使用我的人更胜一筹。`});
					}
					if (eventSlave.butt < 9) {
						possibleDrugs.push({type: "butt", text: `臀部增大药物？我想让 fucking 我的人有足够的缓冲空间可以深入。`});
					}
					if (eventSlave.lips <= 70) {
						possibleDrugs.push({type: "lips", text: `丰唇？我想要嘴唇大到让所有人一看就只想把鸡巴塞进去。`});
					}
					if (eventSlave.boobs < 3000) {
						possibleDrugs.push({type: "boobs", text: `胸部生长药物？我想成为年轻人的湿梦。只是一对胸部，一个大屁股和一些可供插的孔洞。`});
					}
				} else if (eventSlave.fetish === "cumslut") {
					if (eventSlave.lips <= 70) {
						possibleDrugs.push({type: "lips", text: `唇部增强？我想让每个人想象我的嘴唇包裹着他们的阴茎，${Master}。`});
					}
					if (eventSlave.balls.isBetween(0, 10) && eventSlave.scrotum > 0) {
						possibleDrugs.push({type: "balls", text: `给我一些荷尔蒙来增加我睾丸的重量？我只需要多制造一些精液，${Master}。我保证我也会自己清理干净！`});
					}
				} else if (eventSlave.fetish === "buttslut") {
					if (eventSlave.butt < 9) {
						const entry = {type: "butt", text: `肛门增大药物？如果每个人都一看到我就想 fucking 我的大屁股，我会非常高兴！`};
						possibleDrugs.push(...[entry, entry, entry]);
					}
				} else if (eventSlave.fetish === "boobs") {
					if (eventSlave.boobs < 15000) {
						const entry = {type: "boobs", text: ` boob growth drugs？如果每个人都一看到我就立刻想到触摸和吸吮和与我丰满的 bimbo 乳房交配，我会非常高兴！`};
						possibleDrugs.push(...[entry, entry, entry]);
					}
				} else if (eventSlave.fetish === "pregnancy") {
					if (canPenetrate(eventSlave) && eventSlave.scrotum > 0 && eventSlave.balls.isBetween(1, 9, true)) {
						possibleDrugs.push({type: "balls", text: `有激素让我的睾丸变得更大一些吗？当我有机会在女孩体内射精时，我想让她怀孕，真的怀孕！`});
					}
					if (eventSlave.boobs < 3000) {
						const entry = {type: "boobs", text: `胸部增长药物？我想看看，你知道的，像 ${Master} 那样显得有生育能力。`};
						possibleDrugs.push(...[entry, entry]);
					}
					if (eventSlave.butt < 6) {
						const entry = {type: "butt", text: `臀部增大药物？我想看起来，你知道，有生育力，${Master}，即使不是体现在臀部。`};
						possibleDrugs.push(...[entry, entry, entry]);
					}
				} else if (eventSlave.fetish === "humiliation") {
					if (eventSlave.dick > 1 && V.arcologies[0].FSSlimnessEnthusiastResearch === 1) {
						possibleDrugs.push({type: "dickMinus", text: `有激素让我的阴茎变小吗？拥有一个小鸡鸡会非常丢脸，${Master}，每个人都会知道我是个没用的小 slut。`});
					}
					if (eventSlave.lips <= 70) {
						possibleDrugs.push({type: "lips", text: `唇部增强？我想让嘴唇变得如此之大，让所有人都一看见我就知道我是个贱人。他们都会盯着我看。`});
					}
					if (eventSlave.boobs < 10000) {
						possibleDrugs.push({type: "boobs", text: `乳房增大药物？我想拥有巨大的 bimbo 乳房，大到我直接从上衣里溢出来。`});
					}
					if (eventSlave.butt < 9) {
						possibleDrugs.push({type: "butt", text: `臀部增长药物？我想冒险，哪怕每次弯腰都可能撑破衣服。`});
					}
				}
			}

			if (eventSlave.energy > 95 && eventSlave.dick.isBetween(1, 4, true) && eventSlave.balls > 0 && !["humiliation", "masochist", "submissive"].includes(eventSlave.fetish)) {
				possibleDrugs.push({type: "dick", text: `阴茎增强？我只是想一直 fucking，${Master}。有大鸡鸡的${capFirstChar(girl)}们玩得更开心，甚至被 fucking。特别是被 fucking。`});
			}

			if (eventSlave.attrKnown === 1) {
				if (eventSlave.attrXY > 65 && eventSlave.boobs < 3000) {
					const entry = {type: "boobs", text: `胸部增大药物？没有什么比一对大乳房更能让可爱的男孩兴奋。`};
					possibleDrugs.push(...[entry, entry]);
				}
				if (eventSlave.attrXX > 65 && canPenetrate(eventSlave) && eventSlave.dick.isBetween(1, 4, true)) {
					const entry = {type: "dick", text: `阴茎增强？没有什么比一个大而坚硬的阴茎更能让可爱的女孩湿润。`};
					possibleDrugs.push(...[entry, entry]);
				}
			}

			if (FutureSocieties.isActive('FSGenderRadicalist')) {
				if (V.arcologies[0].FSGenderRadicalistLawFuta === 2) {
					if (canPenetrate(eventSlave) && eventSlave.dick.isBetween(1, 4, true)) {
						const entry = {type: "dick", text: `阴茎增大？我想成为最完美的奴隶，${Master}。我想让他们看到我的勃起并目不转睛地盯着看。`};
						possibleDrugs.push(...[entry, entry, entry]);
					}
					if (eventSlave.scrotum > 0 && eventSlave.balls.isBetween(1, 9, true)) {
						const entry = {type: "balls", text: `激素来让我的睾丸变大一些？我的那话儿已经落后于其他所有奴隶了……`};
						possibleDrugs.push(...[entry, entry, entry]);
					}
				} else if (V.arcologies[0].FSGenderRadicalistLawFuta === 3) {
					if (eventSlave.butt < 9) {
						const entry = {type: "butt", text: `臀部增长药物？我觉得我开始落后于其他奴隶了……`};
						possibleDrugs.push(...[entry, entry, entry]);
					}
				} else {
					if (eventSlave.dick > 1 && V.arcologies[0].FSSlimnessEnthusiastResearch === 1) {
						possibleDrugs.push({type: "dickMinus", text: `通过荷尔蒙来缩小我的阴茎？而且要缩小得非常明显。我只是想成为最好的小女孩，${Master}，我不想有任何东西分散人们对我的后臀阴道的注意力。`});
					}
				}
			}

			if (eventSlave.toyHole === "dick") {
				if (eventSlave.dick.isBetween(1, 4, true)) {
					possibleDrugs.push({type: "dick", text: `阴茎增大？我知道你有多么喜欢使用它，${Master}，我想确保它对你也有好处。`});
				}
			} else if (eventSlave.toyHole === "mouth") {
				if (eventSlave.lips <= 90) {
					possibleDrugs.push({type: "lips", text: `丰唇？我知道你有多喜欢用它们，${Master}。`});
				}
			} else if (eventSlave.toyHole === "ass") {
				if (eventSlave.butt < 9) {
					possibleDrugs.push({type: "butt", text: `臀部生长药物？我知道你有多喜欢用它，${Master}。`});
				}
			} else if (eventSlave.toyHole === "boobs") {
				if (eventSlave.boobs < 25000) {
					possibleDrugs.push({type: "boobs", text: ` boob 增大药物？我知道你多喜欢使用它们，${Master}。`});
				}
			}

			if (eventSlave.boobs < eventSlave.butt * 750) {
				possibleDrugs.push({type: "boobs", text: `需要服用胸部增大药物吗？我想尽可能地让你容易受孕， ${Master}，我认为我的胸部比我的臀部更需要它。`});
			} else if (eventSlave.butt < eventSlave.boobs/500 && eventSlave.butt < 9) {
				possibleDrugs.push({type: "butt", text: `需要服用臀部增大药物吗？我想尽可能地让你容易受孕， ${Master}，我认为我的臀部比我的胸部更需要它。`});
			} else {
				possibleDrugs.push({type: "boobs", text: `胸部增大药物？当我被插入时，它们弹动的方式有点上瘾……`});
			}
			// @ts-ignore
			return possibleDrugs.random();
		}
	}
};
