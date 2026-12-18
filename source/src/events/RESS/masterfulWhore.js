App.Events.RESSMasterfulWhore = class RESSMasterfulWhore extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				canHear,
				s => s.skill.whoring >= 100,
				s => s.trust > 50,
				s => s.devotion > 20,
				s => s.assignment === Job.WHORE,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {He, he, his, him, himself} = getPronouns(eventSlave);
		const feet = hasBothLegs ? "feet" : "foot";

		let artDiv = document.createElement("div"); // named container so we can replace it later
		App.Events.drawEventArt(artDiv, eventSlave);
		node.appendChild(artDiv);

		let r = [];
		r.push(`作为妓院的女王，`);
		r.push(contextualIntro(V.PC, eventSlave, true));
		r.push(`从不惊讶，从不拘谨，总是在寻觅${his}的下一位顾客。${He}已经精通将性交易化。当${he}按洞计价售卖${himself}时，购买了${his}娴熟口交服务的顾客往往会发现自己被加价推销到更昂贵的`);
		if (canDoVaginal(eventSlave) && eventSlave.vagina > 0) {
			r.push(`vaginal experience.`);
		} else if (canDoAnal(eventSlave) && eventSlave.anus > 0) {
			r.push(`anal experience.`);
		} else {
			r.push(`${his}技能的展示。`);
		}
		r.push(`当 ${he} 通过高潮进行操作时，顾客发现自己比预期更快地达到了高潮。`);
		App.Events.addParagraph(node, r);
		App.Events.addParagraph(node, [`也许最重要的是，${he}总是耳听八方，哪怕其中一人正被按倒在床单上。顾客把自己埋进${him}时，会说些最有趣的话。今天，${he}给你带来了一条特别令人愉快的消息：你的一名商业租户在房租上少给你钱，隐瞒利润以减少你的分成。`]);

		App.Events.addResponses(node, [
			new App.Events.Result(`Require double repayment`, double),
			new App.Events.Result(`要求双倍偿还，并将其花在${him}上`, spend),
			new App.Events.Result(`利用当前局面，奖赏 ${him}`, reward, `此选项将花费${cashFormat(2000)}`),
		]);

		function double() {
			cashX(random(150, 200)*10, "event", eventSlave);
			return `你的租户明白，一旦你让他清楚他的计划已被你知晓，彻底投降就是他唯一的希望。他异常急切地遵从了你的要求：<span class="cash inc">双倍偿还他所欠的款项。</span>`;
		}

		function spend() {
			// replace slave art
			$(artDiv).empty();
			App.Events.drawEventArt(artDiv, eventSlave, "conservative clothing");

			r = [];
			r.push(`一旦你让他明白他的阴谋已被你知晓，你的租户就知道彻底投降是他唯一的希望。他极其急切地服从了你要求他双倍偿还欠款的要求。奴隶不允许保有财产，尤其是金钱，所以你直接把钱花在${eventSlave.slaveName}上。${He}度过了这一天`);
			if (eventSlave.preg > eventSlave.pregData.normalBirth / 2) {
				r.push(`为${his}怀孕的腹部保湿，`);
				if (hasAnyLegs(eventSlave)) {
					r.push(`${his} 疲惫的 ${feet} 被揉搓着，`);
				}
				r.push(`${his} 渴望得到满足，正在`);
			} else {
				r.push(`being`);
			}
			r.push(`被按摩、美容、悉心呵护。然后你带${him}出去吃一顿美餐，让${him}穿上按自由城市标准几乎算保守的衣服，并在${V.arcologies[0].name}的俱乐部周围愉快散步，聊些轻松话题。${He}的<span class="devotion inc">被一个没有性的温情夜晚深深触动</span>。`);
			eventSlave.devotion += 10;
			return r;
		}

		function reward() {
			// replace slave art
			$(artDiv).empty();
			App.Events.drawEventArt(artDiv, eventSlave, "conservative clothing");

			r = [];
			r.push(`阿基米德也许有他的杠杆，但若给你一个安放此类信息的地方，你就能撬动一座金山。还没等他明白发生了什么，你的租户就被匆匆赶出${V.arcologies[0].name}，取而代之的是一位受青睐、但愿也更诚实的竞争者，后者<span class="prosperity inc">很清楚这里的门道。</span>${eventSlave.slaveName}促成了这一切，花了一天`);
			if (eventSlave.preg > eventSlave.pregData.normalBirth / 2) {
				r.push(`为${his}怀孕的腹部保湿，`);
				if (hasAnyLegs(eventSlave)) {
					r.push(`${his} 疲惫的 ${feet} 被揉搓着，`);
				}
				r.push(`${his} 渴望得到满足，正在`);
			} else {
				r.push(`being`);
			}
			r.push(`被按摩、美容并受到百般宠爱。随后你带${him}外出享用一顿美餐，让${him}穿上以自由之城标准来看几乎算得上保守的衣服，并在${V.arcologies[0].name}的俱乐部周围惬意散步，聊些轻松话题。这个没有性的温情夜晚让${He}<span class="devotion inc">深受感动</span>，而${he} <span class="trust inc">信任你</span>，向你倾诉各种有趣的妓院传闻。`);
			eventSlave.devotion += 3;
			eventSlave.trust += 3;
			cashX(-2000, "event", eventSlave);
			V.arcologies[0].prosperity += 1;
			return r;
		}
	}
};

