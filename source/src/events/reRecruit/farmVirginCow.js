App.Events.recFarmVirginCow = class recFarmVirginCow extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.seeDicks !== 100
		];
	}

	get eventName() {
		return "农场处女奶牛";
	}

	execute(node) {
		const slave = makeSlave();
		const {
			His,
			he, his, him, woman,
		} = getPronouns(slave);
		let r = [];

		r.push(`你正百无聊赖地处理着一堆枯燥的行政文件，突然，一名信使闯入你的办公室，将一个装满文件的公文包放在桌上。你打开它，想看看是谁这么有闲心亲自送文件过来，结果发现是自由城市农民协会（FCFA）选中了你的拱顶都市，作为他们下一届半定期大会的举办地。届时，业内重量级人物将齐聚一堂，展示最新的发展成果。听起来像是会议和贸易展的结合，但协会已经租下了你领地中层的大型会议中心，租期整整超过一周。这势必会大大刺激当地经济，让整个区域热闹非凡。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`从附上的所有宣传册和额外资料来看，该协会的主席深谙自由城邦的运作方式……这使他直接向你推销自己的团体。不仅如此——为了讨好你，他还附上了一名奴隶的档案，其中包括以低得近乎荒谬的价格从他自己的畜栏里买下那头尚未被任何男人使用过、乳头尚未被舔舐、阴户尚未被插入的处女母牛的提议。那头母牛的乳房饱满，乳汁在皮毛下涌动，随时准备被榨取，它的臀部紧绷，阴道湿润，仿佛已经等待多时，只为了成为某个主人的专属牲畜。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(App.UI.DOM.makeElement("span", `查看 ${his} 的属性和附带的视频后，你发现年轻的 ${woman} 健康且得到了妥善照料，还有一对漂亮的奶子。${His} 的记录显示，${he} 生育力很强，基因优秀，有望在 ${his} 的子宫里繁育出一批优良的奴隶。算上登记等费用，也只需 ${cashFormat(1500)} 就能买下 ${him}，并把 ${him} 加入你自己的奴隶队伍。`, "note"));

		App.Events.addParagraph(node, r);

		node.append(App.Desc.longSlave(slave, {market: "generic"}));

		const contractCost = 1500;
		const responses = [];
		if (V.cash >= contractCost) {
			responses.push(new App.Events.Result(`奴役 ${him}`, enslave));
		} else {
			responses.push(new App.Events.Result(null, null, `你缺乏奴役${him}所需的资金`));
		}
		App.Events.addResponses(node, responses);

		function enslave() {
			const el = new DocumentFragment();
			let r = [];
			cashX(forceNeg(contractCost), "slaveTransfer", slave);
			r.push(`你拨通视频电话，告诉协会主席你接受 ${slave.slaveName} 的要价，随即被卷入一场与这位能言善辩者的交谈之中，最后你还答应担任他们大会的特邀嘉宾。谁知道呢，奴隶养殖业的新发展说不定还真挺有意思，而且就算听着无聊，获得一名新奴隶的乐趣也足以让你不虚此行。没过多久，你刚买下的年轻 ${woman} 就被带到了你的顶层公寓，${he} 顺从地脱去衣物，露出那具尚未被驯服的肉体，颤抖着站定等待你的检查，双腿微微张开，仿佛在乞求你用目光和手掌来确认她的归属。`);
			App.Events.addNode(el, r);
			el.appendChild(App.UI.newSlaveIntro(slave));
			return el;
		}

		function makeSlave() {
			const slave = GenerateNewSlave("XX", {maxAge: 19, disableDisability: 1});
			slave.origin = "$He 在被卖给你之前，是某蓄奴农场主牲口棚里的一头未生育过的奶牛。";
			slave.devotion = random(25, 50);
			slave.trust = random(25, 50);
			setHealth(slave, jsRandom(30, 60), undefined, undefined, 0, 0);
			slave.face = random(-30, 30);
			slave.skill.vaginal = 0;
			slave.skill.anal = 15;
			slave.skill.oral = 15;
			slave.skill.entertainment = 0;
			slave.skill.whoring = 0;
			slave.boobs = random(6, 12) * 100;
			slave.vagina = 0;
			slave.trueVirgin = 1;
			slave.vaginaLube = 1;
			slave.labia = 2;
			slave.ovaries = 1;
			slave.fertKnown = 1;
			slave.pubicHStyle = "waxed";
			slave.underArmHStyle = "waxed";
			slave.hips = random(0, 2);
			slave.butt = random(1, 4);
			slave.anus = 1;
			slave.weight = random(-80, 20);
			slave.muscles = random(0, 40);
			slave.shoulders = random(-1, 2);
			slave.intelligence = random(-95, 50);
			slave.piercing.nose.weight = 2;
			slave.career = "a slave";
			slave.fetish = "pregnancy";
			slave.behavioralQuirk = "insecure";
			slave.sexualQuirk = "tease";
			return slave;
		}
	}
};
