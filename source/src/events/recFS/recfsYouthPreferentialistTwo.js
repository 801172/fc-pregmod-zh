App.Events.recFSYouthPreferentialistTwo = class recFSYouthPreferentialistTwo extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.FSAnnounced === 1,
			() => V.arcologies[0].FSYouthPreferentialist > random(1, 100) || (V.debugMode > 0 && V.debugModeEventSelection > 0)
		];
	}

	execute(node) {
		let r = [];
		const slave = GenerateNewSlave(null, {
			minAge: 18, maxAge: 18, ageOverridesPedoMode: 1, disableDisability: 1
		});
		generateSalonModifications(slave);
		slave.origin = "$He在绝望中前来求你将其奴役，因为$he害怕$his家族即将要求$he对$his的人生做些什么。";
		setHealth(slave, jsRandom(-40, 30), 0, 0, 0, jsRandom(20, 40));
		slave.devotion = random(10, 15);
		slave.trust = random(-55, -75);
		slave.intelligence = random(-95, -51);
		slave.anus = random(2, 3);
		slave.weight = random(-80, -20);
		slave.boobs -= 50*random(1, 2);
		slave.butt -= random(0, 1);
		slave.behavioralFlaw = either("anorexic", "gluttonous", "odd");
		slave.sexualFlaw = either("apathetic", "repressed");
		const {
			He,
			his, he, him, girl
		} = getPronouns(slave);
		const {HeA} = getPronouns(assistant.pronouns().main).appendSuffix("一个");
		const contractCost = sexSlaveContractCost();
		const cost = slaveCost(slave) - contractCost;
		r.push(`作为新自由城市世界的一位知名巨头，你收到的信息如此之多，以至于${V.assistant.name}不得不相当严厉地筛选它们。${HeA}只让最重要的信息传到你这里。不过，有一类信息无论内容如何总能通过，那就是自愿为奴的请求。随着新世界逐渐成形，这类请求已不像从前那般罕见。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`这一通不同寻常，只有语音。来电者用异常轻快的语气解释了原因：${he}几天前刚满18岁，而且${he}相当确定${his}的家人正指望${him}在${his}的人生中有所作为，好帮补家用。对${his}家人意愿的漠然，在${his}的语气中显而易见。${He}恳求你做好必要的安排，把${him}变为奴隶。${He}听说过你，也听说过你喜欢更年轻的${girl}，还听说你会为你的奴隶包办所有决定。${his}的语气中充满希望，${he}显然想逃避责任——哪怕这意味着成为奴隶。`);

		App.Events.addParagraph(node, r);

		node.append(App.Desc.longSlave(slave, {market: "generic"}));

		const choices = [];

		if (V.cash >= contractCost) {
			choices.push(new App.Events.Result(`Enslave ${him}`, enslave, `这将花费${cashFormat(contractCost)}`));
			choices.push(new App.Events.Result(`Sell ${him} immediately`, sell, `这将带来${cashFormat(cost)}`));
		} else {
			choices.push(new App.Events.Result(null, null, `你缺乏奴役${him}所需的资金。`));
		}
		App.Events.addResponses(node, choices);

		function enslave() {
			const frag = new DocumentFragment();
			r = [];
			r.push(`Your slaving network extracts ${him} from ${his} family's grasp easily, forwarding ${him} the necessary travel documents. When ${he} arrives, ${he} 显露出从未需要自己思考的人那种明显的迹象: ${he} 不主动，没有指令就什么也不做，只是呆呆地站着直到被命令; when told what to do, ${he} does it quickly and carefully. Though ${his} mind is not broken, there's clearly not a lot in there. Being a slave may actually be ${his} 最合适的职业。`);
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function sell() {
			cashX(cost, "slaveTransfer");
			return `Your slaving network extracts ${him} from ${his} family's grasp easily, forwarding ${him} the necessary travel documents. When ${he} arrives, ${he} 显露出从未需要自己思考的人那种明显的迹象: ${he} 不主动，没有指令就什么也不做，只是呆呆地站着直到被命令; when told what to do, ${he} does it quickly and carefully. Though ${his} mind is not broken, there's clearly not a lot in there. Being a slave may actually be ${his} most fitting vocation. When a buyer's agent arrives to take ${him} away, ${he} 头也不回地跟着他走了，显然不知道他是谁。`;
		}
	}
};
