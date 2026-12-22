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

		r.push(`穹顶城市附近的一个旧世界小国正陷入前所未有的混乱。腐败的政府在处理长期失业和普遍精神萎靡的问题上，比大多数政权还要失败。到目前为止，这个国家只是为奴隶贩子提供了一个源源不断、贫穷到极点的人力资源库，别无其他用途。然而，最近的迹象表明，事情可能会变得更加糟糕。你已经指示 ${V.assistant.name} 标记来自该地区的所有通讯；这个被遗忘的国家或许会带来一些商业机会，而局势的不稳定程度已经高到必须亲自关注的地步。你刚刚接到了来自那里的一个电话。`);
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
			r.push(`一名滞留的学生`);
		} else if (V.eventResults.aidTarget === "volleyballTeam") {
			r.push(`一名学生运动员`);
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
				r.push(`包括来电者在内的弱势市民。他们的大巴在前往冠军赛的路上抛锚了，所有出去求助的人都没回来。她和几名留下的队友正无计可施，而那些寻找容易下手目标的人正越逼越近，饥渴的眼神在黑暗中闪烁，仿佛野兽嗅到了猎物的血腥味，一步步逼近，随时准备撕裂他们的喉咙。`);
			}
		} else {
			r.push(`在经历了数年的持续强奸与虐待后，一个逃脱的机会终于降临，当敌对派系突袭了他们被囚禁的破败教堂时。然而，外面的情形同样糟糕。暴乱正在全市范围内爆发，暴徒们疯狂地掠夺一切能抢到的财物，甚至将手伸向任何能抓到的女人。她与其余的幸存女性被困在原地，身体早已不堪重负，根本无力逃跑；尤其是这群人中最年幼的那名女孩，她腹部隆起，怀着强奸犯的孩子，而她自己与另一名女性也同样腹中孕育着敌人的孽种。他们已彻底绝望，因为掠夺者正沿着街道步步逼近，步步紧逼，令人无处可逃。`);
		}
		r.push(`他们恳求你帮助他们撤离，并承诺一旦脱身就会付钱给你。`);
		App.Events.addParagraph(node, r);
		const price = 10000;

		App.Events.addResponses(node, [
			new App.Events.Result(`同意`, agree),
			new App.Events.Result(`免费做`, free),
			new App.Events.Result(`将他们空运去当奴隶`, enslave, `这将花费 ${cashFormat(price)}`),
		]);

		function agree() {
			const r = [];
			const el = new DocumentFragment();
			cashX(2000, "event");
			repX(1000, "event");
			r.push(`你立即派出你的私人垂直起降飞行器。它降落在`);
			if (V.eventResults.aidTarget === "volleyballTeam") {
				r.push(`在公交车旁`);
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
				r.push(`在公交车旁`);
			} else {
				r.push(`在建筑物的屋顶上`);
			}
			r.push(`他们躲进一个安全的地方，然后带你穿越最近的边境，进入一个运作更为正常的国家。你接到一通电话，对方满怀感激地向你道谢；而当你拒绝接受他们为这次空运支付的报酬时，他们泪流满面地承诺，要向所有人讲述你如何<span class="reputation inc">慷慨地向那些需要帮助的人伸出援手</span>，以此驳斥那些关于你是个奴隶主的谣言。`);
			V.eventResults.aid = -1;
			App.Events.addParagraph(el, r);
			return el;
		}

		function enslave() {
			const r = [];
			const el = new DocumentFragment();
			r.push(`你把你私人的垂直起降飞行器送到工坊，立即对其货舱和乘客区进行一些非常昂贵的改装。由于这需要几天时间，你先拖住那些恳求者。`);
			if (V.eventResults.aidTarget === "volleyballTeam") {
				r.push(`有几个女孩决定离开，但她们被粗暴地推到附近建筑物的墙壁上，精瘦的身躯在汗水和精液的混合下闪闪发亮，俘虏者一边粗暴地撕扯她们的衣衫，一边将她们轮番强奸至彻底屈服，这一幕血腥而淫秽的场景让剩下的女孩们吓得浑身发抖，只能心甘情愿地留在了巴士上。那些留下的`);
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
