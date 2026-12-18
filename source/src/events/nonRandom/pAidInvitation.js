App.Events.pAidInvitation = class pAidInvitation extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	actorPrerequisites() {
		return [];
	}

	eventPrerequisites() {
		return [
			() => V.plot === 1,
			() => V.week >= 29,
			() => !V.eventResults.aid
		];
	}

	execute(node) {
		const trapped = [];
		let r = [];
		V.eventResults.aid = -2; // Mark event as seen.
		if (V.seeDicks <= 75) {
			trapped.push("convent");
			trapped.push("school");
			trapped.push("housewives");
			trapped.push("volleyballTeam");
			if (V.seePreg !== 0) {
				trapped.push("maternity");
				if (V.continent === "Africa") {
					trapped.push("seizedMission");
				}
			}
		}
		if (V.seeDicks >= 25) {
			trapped.push("conversion");
		}
		trapped.push("gradeSchool");
		V.eventResults.aidTarget = trapped.random();

		r.push(`穹顶城市附近的一个旧世界小国正经历严重动乱。其腐败政府在解决长期失业和普遍萎靡方面做得比大多数政府还要糟糕。迄今为止，它一直是奴隶贩子瞄准贫困人口的肥沃来源，除此之外别无他用。不过最近，它显示出更糟情况可能即将到来的迹象。你已经指示 ${V.assistant.name} 标记来自该地区的通讯；这个蒙昧国家总有可能出现商业机会，而且局势正变得如此不稳定，无论如何都应亲自留意。你正好接到了来自那里的一通此类电话。`);
		if (V.eventResults.aidTarget === "convent") {
			r.push(`一个面向女性的宗教静修会的领袖`);
		} else if (V.eventResults.aidTarget === "school") {
			r.push(`一所女子预备学校的校长`);
		} else if (V.eventResults.aidTarget === "housewives") {
			r.push(`一小群郊区家庭主妇中的女王蜂`);
		} else if (V.eventResults.aidTarget === "maternity") {
			r.push(`医院的产房`);
		} else if (V.eventResults.aidTarget === "conversion") {
			r.push(`一个宗教性取向治疗营地的所有者`);
		} else if (V.eventResults.aidTarget === "gradeSchool") {
			r.push(`a student stranded`);
		} else if (V.eventResults.aidTarget === "volleyballTeam") {
			r.push(`a student athlete`);
		} else if (V.eventResults.aidTarget === "seizedMission") {
			r.push(`一群传教士的首领`);
		}
		r.push(`在首都。`);
		App.Events.addParagraph(node, r);
		r = [];
		if (V.eventResults.aidTarget !== "seizedMission") {
			r.push(`他们对局势深感担忧。过去一周发生了大规模骚乱，昨天骚乱变得非常暴力。动乱针对的是`);
			if (V.eventResults.aidTarget === "convent") {
				r.push(`较富裕的公民，包括来电者。尽管大多数修女已经离开，但领导者和她手下的几名女子现在被困在该地区，随着骚乱封锁交通，她们的选择越来越少。`);
			} else if (V.eventResults.aidTarget === "school") {
				r.push(`包括来电者在内的较富裕市民。尽管大多数学生和教职员工已经撤离，但校长和几名学生现在被困在该地区，随着暴乱导致交通封锁，他们的选择越来越少。`);
			} else if (V.eventResults.aidTarget === "housewives") {
				r.push(`较富裕的市民，包括打电话的人。尽管他们中大多数人已经乘飞机离开，但首领和少数几人现在被困在该地区，随着骚乱封锁交通，他们的选择越来越少。`);
			} else if (V.eventResults.aidTarget === "maternity") {
				r.push(`包括来电者在内的较富裕公民。尽管大多数病人已经离开，但几名怀孕最重的病人现在被困在该地区，随着骚乱封锁交通，她们的选择越来越少。`);
			} else if (V.eventResults.aidTarget === "conversion") {
				r.push(`境况较好的市民，包括致电者本人。尽管营地的大部分人员已经离开，但其中少数人和营主如今被困在该地区，随着暴乱导致交通封锁，他们的选择越来越少。`);
			} else if (V.eventResults.aidTarget === "gradeSchool") {
				r.push(`境况较好的市民，包括致电者本人。尽管其他大部分师生已经逃脱，但仍有少数学生被困在学校里，随着暴乱逐渐逼近校园，他们的选择越来越少。`);
			} else if (V.eventResults.aidTarget === "volleyballTeam") {
				r.push(`包括来电者在内的弱势市民。他们的大巴在前往冠军赛的路上抛锚了，所有出去求助的人都没回来。她和几名留下的队友正无计可施，而那些寻找容易下手目标的人正越逼越近。`);
			}
		} else {
			r.push(`在经历了多年的持续强奸和虐待后，一个逃脱的机会终于出现，当一个敌对派系突袭了他们被关押在其中的破败教堂时。然而，外面的情况并不好多少。暴力的暴动正在发生，暴民们急切地抢夺他们能拿到的任何战利品和女人。她和剩下的女人被困住，身体状况也不允许她们逃跑；特别是这个群体中最年轻的女孩，她怀孕了，而她自己和另一个女人也怀有强奸犯的孩子。他们完全没有选择，因为掠夺者正在沿着城市街道逐步推进。`);
		}
		r.push(`他们恳求你帮助他们撤离，并承诺一旦脱身就会付钱给你。`);
		App.Events.addParagraph(node, r);
		const price = 10000;

		App.Events.addResponses(node, [
			new App.Events.Result(`Agree`, agree),
			new App.Events.Result(`Do it for free`, free),
			new App.Events.Result(`将他们空运去当奴隶`, enslave, `这将花费 ${cashFormat(price)}`),
		]);

		function agree() {
			const r = [];
			const el = new DocumentFragment();
			cashX(2000, "event");
			repX(1000, "event");
			r.push(`你立即派出你的私人垂直起降飞行器。它降落在`);
			if (V.eventResults.aidTarget === "volleyballTeam") {
				r.push(`beside the bus`);
			} else {
				r.push(`在建筑物的屋顶上`);
			}
			r.push(`他们避难的所在，并把他们带过最近的边境，进入一个运转更正常的国家。你接到一通电话，他们衷心感谢你，并承诺<span class="reputation inc">传扬这件事</span>，讲述你如何帮助他们逃脱，同时你还收到一笔电汇，作为他们为这次空运支付的<span class="cash inc">报酬</span>。`);
			V.eventResults.aid = -1;
			App.Events.addParagraph(el, r);
			return el;
		}

		function free() {
			const r = [];
			const el = new DocumentFragment();
			repX(2500, "event");
			r.push(`你立即派出你的私人垂直起降飞行器。它降落在`);
			if (V.eventResults.aidTarget === "volleyballTeam") {
				r.push(`beside the bus`);
			} else {
				r.push(`在建筑物的屋顶上`);
			}
			r.push(`他们避难的地方，并把他们带过最近的边境，送入一个运转更正常的国家。你接到一通电话，表达他们由衷的感谢；当你拒绝他们为这次空运支付报酬时，他们含泪承诺要讲述你如何<span class="reputation inc">向有需要的人施以慈善</span>的故事，从而驳斥关于奴隶主的谣言。`);
			V.eventResults.aid = -1;
			App.Events.addParagraph(el, r);
			return el;
		}

		function enslave() {
			const r = [];
			const el = new DocumentFragment();
			r.push(`你把你私人的垂直起降飞行器送到工坊，立即对其货舱和乘客区进行一些非常昂贵的改装。由于这需要几天时间，你先拖住那些恳求者。`);
			if (V.eventResults.aidTarget === "volleyballTeam") {
				r.push(`有几个女孩决定离开，但她们被推到附近建筑物墙壁上，精瘦的身躯布满汗水和精液，俘虏者将她们强奸至屈服，这一幕让剩下的女孩们心甘情愿地留在了巴士上。那些留下的`);
			} else {
				r.push(`她们的处境还不算真正危急，她们可以等。她们`);
			}
			r.push(`都非常感激，不过要是他们知道前来接应他们的飞行器的真实性质，恐怕就不会这么抱有希望了。`);
			V.eventResults.aid = 1;
			App.Events.queueEvent(1, new App.Events.pAidResult());
			cashX(forceNeg(price), "event");
			App.Events.addParagraph(el, r);
			return el;
		}
		return node;
	}
};
