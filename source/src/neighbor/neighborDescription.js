App.UI.neighborDescription = function(i) {
	const el = new DocumentFragment();
	const averageProsperity = _.mean(V.arcologies.map((a) => a.prosperity));
	let r = [];
	r.push(App.UI.DOM.makeElement("span", App.Neighbor.arcName(V.arcologies[i].name), "bold"));
	if (V.arcologies[i].direction !== 0) {
		r.push(`位于你的生态建筑${App.Neighbor.directionCN(V.arcologies[i].direction)}方向。它由以下者统治`);
		switch (V.arcologies[i].government) {
			case "elected officials":
				r.push(`民选官员，不时使它的发展陷入瘫痪。`);
				break;
			case "a committee":
				r.push(`一个委员会，阻碍了它的发展。`);
				break;
			case "an oligarchy":
				r.push(`一小群显要公民，使其发展极难预测。`);
				break;
			case "your trustees":
				r.push(`一小群领头公民，他们担任 <span class="mediumseagreen">你的受托人。</span>`);
				break;
			case "an individual":
				r.push(`<span class="cyan">一个个体，</span>使其发展充满活力但难以预测。`);
				break;
			case "your agent":
				r.push(`<span class="deeppink">你的代理人</span>，代你掌管这座生态建筑。`);
				break;
			case "a corporation":
				r.push(`一家公司，使其发展稳健却平淡无奇。`);
				break;
			default:
				r.push(`直接民主，使其发展变得危险地不稳定。`);
		}
	} else {
		r.push(`这是你的生态建筑。`);
	}
	let economicUncertainty = App.Utils.economicUncertainty(i);
	if (V.arcologies[i].direction === 0) {
		r.push(`你控制着<span class="lime">${V.arcologies[i].ownership}%</span>的这座生态建筑${V.arcologies[0].ownership !== 100 ? `，最大的少数股东控制着<span class="orange">${V.arcologies[i].minority}%</span>。` : `。`}`);
	} else if ((V.arcologies[i].government !== "your trustees") && (V.arcologies[i].government !== "your agent")) {
		r.push(`其领导层控制着这座生态建筑大约<span class="orange">${Math.trunc(V.arcologies[i].ownership*economicUncertainty)}%</span>${(V.arcologies[i].minority > V.arcologies[i].ownership-10) ? `，在与对手的竞争中仅以微弱的优势领先，对手握有<span class="tan">${Math.trunc(V.arcologies[i].minority*economicUncertainty)}%</span>的份额` : ``}。`);
	}
	if (V.arcologies[i].PCminority > 0) {
		r.push(`你拥有<span class="lime">${V.arcologies[i].PCminority}%</span>的这座生态建筑${(((V.arcologies[i].government === "your trustees") || (V.arcologies[i].government === "your agent")) && V.arcologies[i].minority > V.arcologies[i].PCminority-10) ? `，在与对手的竞争中仅以微弱的优势领先，对手握有<span class="red">${Math.trunc(V.arcologies[i].minority*economicUncertainty)}%</span>的份额` : ``}。`);
	}
	r.push(`这座生态建筑的估计GSP为<span class="yellowgreen">${cashFormat(Math.trunc(0.1*V.arcologies[i].prosperity*economicUncertainty))}百万，</span>`);
	if (Math.abs(V.arcologies[i].prosperity - averageProsperity) < 5) {
		r.push(`与邻近生态建筑的平均水平相当。`);
	} else if (V.arcologies[i].prosperity > averageProsperity) {
		r.push(`领先于邻近生态建筑。`);
	} else {
		r.push(`落后于邻近生态建筑。`);
	}

	let desc = "";
	const neighborDescription = [];
	/** @type {Record<FC.FutureSociety, Record<95 | 40 | 0, string>>} */
	const FSThresholds = {
		FSSubjugationist: {
			95: `一项培育顺从的${V.arcologies[i].FSSubjugationistRace}奴隶种族的先进项目的所在地`,
			40: `致力于完善${V.arcologies[i].FSSubjugationistRace}的奴役制度`,
			0: `一个丢弃劣质${V.arcologies[i].FSSubjugationistRace}奴隶的绝佳场所。`
		},
		FSSupremacist: {
			95: `吸引${V.arcologies[i].FSSupremacistRace}民族主义者的全球磁石`,
			40: `越来越摆脱 ${V.arcologies[i].FSSupremacistRace} 的奴隶`,
			0: `关于现有 ${V.arcologies[i].FSSupremacistRace} 奴隶的激烈辩论现场`
		},
		FSRepopulationFocus: {
			95: `因其人口中怀孕的规模和数量而臭名昭著`,
			40: `以容易找到怀有身孕的女奴而闻名`,
			0: `积极进口可生育的女奴`
		},
		FSRestart: {
			95: `以居住于此的强大平民数量之多而臭名昭著`,
			40: `以建立人脉的好地方而闻名`,
			0: `积极进口绝育物资`
		},
		FSGenderRadicalist: {
			95: `以公开市民在奴隶女孩的肛门操弄她们直到她们高潮而臭名昭著`,
			40: `以能找到在被肛交时会高潮的奴隶女孩而闻名`,
			0: `积极引进种类更丰富的女奴`
		},
		FSGenderFundamentalist: {
			95: `以其奴隶学校闻名，那里挤满了未来一代世界级奴隶`,
			40: `以成群身怀六甲的奴隶女子而著称`,
			0: `输入越来越多有生育能力的奴隶`
		},
		FSPaternalist: {
			95: `一个受过教育、开明的奴隶阶层的家园，比某些穹顶城的市民更有生产力`,
			40: `因其格外欢快的氛围而闻名`,
			0: `开始要求获得那些人生可以被挽回的受虐奴隶`
		},
		FSDegradationist: {
			95: `在全世界奴隶中闻名且令人恐惧，是一个血与钢之地，很少有人能离开`,
			40: `令奴隶们恐惧，因为其出口的少数奴隶都满载着难以置信的可怕故事`,
			0: `出于某种原因，输入数量迅速增加的奴隶`
		},
		FSIntellectualDependency: {
			95: `对全世界的奴隶而言既可怕又迷人，因为这个地方无人能带着丝毫理智离开，却总是炫耀自己享受过的欢愉`,
			40: `因其异常愚钝的奴隶而闻名`,
			0: `进口大量催情药和精神抑制剂`
		},
		FSSlaveProfessionalism: {
			95: `以出产世界上一些最优秀的交际花而闻名`,
			40: `被誉为知识的天堂`,
			0: `寻找高级奴隶训练师`
		},
		FSBodyPurist: {
			95: `由于制药研究突破而成为制药行业的世界领先者`,
			40: `把越来越多的钱投入到药物研究中`,
			0: `设立研究项目以开发更好的奴隶药物`,
		},
		FSTransformationFetishist: {
			95: `因是一些世上最不可思议的外科改造的源头而闻名`,
			40: `迅速从单纯的乳房扩张转向更隐秘的外科癖好`,
			0: `每天接收硅胶和手术必需品的运送`,
		},
		FSYouthPreferentialist: {
			95: `以奴隶成年时在那里受到的热烈庆祝关注而闻名`,
			40: `将童贞和夺取童贞在公众评价中不断提升`,
			0: `开始获得名声，成为能让处女卖个好价钱的好地方`,
		},
		FSMaturityPreferentialist: {
			95: `在成熟奴隶中闻名世界，她们把它视为天堂，在那里熟女是最有价值的女孩`,
			40: `那里可以看到各种保养得宜的美人，令人瞩目`,
			0: `显示出对奴隶主妇和职业女性的需求日益增长`,
		},
		FSPetiteAdmiration: {
			95: `以即便是最矮的人也能感到高大而闻名`,
			40: `向娇小尺码服装系列投入大笔资金`,
			0: `开始积累数量异常庞大的矮个奴隶`
		},
		FSStatuesqueGlorification: {
			95: `在高大奴隶中闻名世界，他们把它视为一个自身备受重视的天堂`,
			40: `不遗余力地只进口最高大的奴隶`,
			0: `开始赶走其较矮的市民`,
		},
		FSSlimnessEnthusiast: {
			95: `以在那里能看到各种各样妙龄女子的曼妙身姿而闻名遐迩`,
			40: `变得以瘦身奴隶而闻名，而不是将他们变成一堆乳房和屁股`,
			0: `开始展示关于乳房和臀部的不寻常时尚`,
		},
		FSAssetExpansionist: {
			95: `被广泛认为是室内设计的杰作，因为它对拥有五十公斤乳房的奴隶进行了适应性设计。`,
			40: `一个热门的旅游景点，仅仅是为了风景，这里有一些真正壮观的裸露乳房。`,
			0: `要求更肥胖的奴隶，因为其公民正在了解到他们能更好地吸收生长激素`,
		},
		FSPastoralist: {
			95: `世界知名的各类女牛仔奶制品生产商`,
			40: `把越来越多的奴隶派去当奶牛女，或用于服务和保养奶牛女`,
			0: `展现出公众对乳制品日益增长的需求，然而却几乎不进口真正的牛奶`,
		},
		FSCummunism: {
			95: `一位世界知名的生产各种精液制品的生产商。`,
			40: `将越来越多的奴隶投入到工作，作为精液储罐，或用于球女仆的服务、维护和挤奶`,
			0: `表现出对精液日益增长的公开需求，并开始进口越来越多的专用挤奶器`,
		},
		FSPhysicalIdealist: {
			95: `在国际体育赛事中始终表现出色，其公民和奴隶都表现优异`,
			40: `相当壮观，因为其公民和奴隶都在不断举重`,
			0: `一个肌肉女孩恋物癖社区的所在地`,
		},
		FSHedonisticDecadence: {
			95: `以能够满足任何可以想象得到的欲望与幻想之处而闻名遐迩`,
			40: `进口大量食物和酒精`,
			0: `一大群懒散之人的聚集地`,
		},
		FSIncestFetishist: {
			95: `如果你喜欢双胞胎三人行或家族群交，强烈推荐来这里看看`,
			40: `吸引了大量家庭`,
			0: `将越来越多的资源投入到谱系研究`,
		},
		FSChattelReligionist: {
			95: `推动全球畜奴宗教教条发展的一股重要力量`,
			40: `虔诚的旧世界公民从事性旅游的热门目的地`,
			0: `正处于围绕其宗教法律的公众纷争之中`,
		},
		FSNull: {
			95: `艺术、时尚和美食领域若干新颖有趣的文化融合潮流的源头`,
			40: `一个开阔眼界的热门去处`,
			0: `苦苦应对成为文化熔炉所固有的冲突`
		},
		FSRomanRevivalist: {
			95: `因其角斗比赛的转播而极其出名，甚至在旧世界也很受欢迎。`,
			40: `几乎令人反感地积极上进，市民们争相以最好的方式为国家服务`,
			0: `正从“剑与凉鞋”式时尚逐渐转向更严谨的历史真实性。`,
		},
		FSNeoImperialist: {
			95: `等级森严，科技贵族几乎完全掌控大众的生杀大权，强大的骑士身穿重型动力装甲，使他们牢牢服从秩序`,
			40: `日益融合，将最高科技与彻底且毫不悔改的农奴制结合起来，由铁腕的技术贵族统治，并有一个日益崛起的精英骑士阶层充当贵族的利剑`,
			0: `建立起极其严格的等级制度，一个技术贵族精英阶层通过一系列复杂而自发形成的封建动态巩固自身地位`,
		},
		FSAztecRevivalist: {
			95: `以其令人惊叹的建筑以及高素质的统治阶层和军队而闻名世界`,
			40: `建造宏伟的金字塔和雕像，代价同样沉重`,
			0: `难以接受其中涉及的鲜血献祭与祈祷数量`,
		},
		FSEgyptianRevivalist: {
			95: `一处世界著名的旅游胜地，因其广场上永不停歇的传统节日而闻名`,
			40: `正在进行大规模翻修，大块石料正昼夜不停地运入`,
			0: `难以适应到处是这么多白色亚麻布所带来的时尚影响`,
		},
		FSEdoRevivalist: {
			95: `明显拖着樱花，是被风从阳台上吹落的`,
			40: `成为一座显著的文化中心，即便在旧世界也是如此`,
			0: `全世界社交笨拙的青少年们争论不休的对象`,
		},
		FSArabianRevivalist: {
			95: `一个著名的阿拉伯浪漫主义中心，因为它有智慧不追求历史上的完美`,
			40: `正在梳理要采纳阿拉伯浪漫主义的哪些部分，又要舍弃哪些部分`,
			0: `热切地沉醉于肤浅的阿拉伯浪漫主义中最浪漫的部分`,
		},
		FSChineseRevivalist: {
			95: `如今对拥有天命充满自信与成熟`,
			40: `常常对自己作为中间王国的地位表现得咄咄逼人，以至于暴露了其不确定`,
			0: `正朝着能够让它得体地展示自己的完善阶段迈进`,
		},
		FSInfernal: {
			95: `把整座城往地狱那边推的地狱主义大本营`,
			40: `正在推行地狱主义`,
			0: `刚刚冒出地狱主义的苗头`
		},
		FSAscension: {
			95: `把整座城往真/堕落飞升那边推的飞升主义大本营`,
			40: `正在推行飞升主义`,
			0: `刚刚冒出飞升主义的苗头`
		},
		FSAntebellumRevivalist	: {
			95: `以其希腊复兴式建筑、彬彬有礼的市民和侠义的贵族而闻名。`,
			40: `对旧时美国南方肤浅而煽情的映照，过于沉溺于战前种植园宅邸的奢华建筑`,
			0: `努力使其社会以蓄奴贵族为中心，却面临某些族群的抵制，他们担心自己可能沦为奴隶阶层。`
		},
	};

	const _relFSList = App.Data.FutureSociety.fsNames.concat(["FSInfernal", "FSAscension"]);
	for (const fs of _relFSList) {
		const fsScore = V.arcologies[i][fs];
		if (typeof fsScore === "number" && fsScore > 0) {
			if (fsScore > 80) {
				desc = "致力于";
			} else if (fsScore > 20) {
				desc = "推行";
			} else {
				desc = "刚刚建立";
			}
			let _fsName = App.Neighbor.fsName ? App.Neighbor.fsName(fs) : FutureSocieties.displayName(fs);
			if (fs === "FSAscension") {
				if (V.arcologies[i].FSPaternalist > 0) { _fsName = "真飞升主义"; }
				else if (V.arcologies[i].FSHedonisticDecadence > 0) { _fsName = "堕落飞升主义"; }
			}
			desc += `<span class="gold">${_fsName}，</span>并且是`;
			for (const threshold of [95, 40, 0]) {
				if (fsScore >= threshold) {
					desc += FSThresholds[fs][threshold] + `.`;
					break;
				}
			}
			neighborDescription.push(desc);
		}
	}

	if (neighborDescription.length > 0) {
		if (neighborDescription.length > 2) {
			r.push(`它的文化很复杂。首先，它是${neighborDescription[0]}`);
			for (let j = 1; j < neighborDescription.length; j++) {
				if (j < neighborDescription.length-1) {
					r.push(`它`);
				} else {
					r.push(`最后，这座生态建筑是`);
				}
				r.push(neighborDescription[j]);
			}
		} else if (neighborDescription.length === 2) {
			r.push(`它的文化正沿两条路线发展。第一，${neighborDescription[0]} 第二，${neighborDescription[1]}`);
		} else {
			r.push(`它的文化正与旧世界渐行渐远：它 ${neighborDescription[0]}`);
		}
	}
	App.Events.addNode(el, r, "div");
	return el;
};
