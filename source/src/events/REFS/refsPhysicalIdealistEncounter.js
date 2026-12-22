App.Events.refsPhysicalIdealistEncounter = class refsPhysicalIdealistEncounter extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.arcologies[0].FSPhysicalIdealist > random(25, 100) || (V.debugMode > 0 && V.debugModeEventSelection > 0),
		];
	}

	execute(node) {
		const cost = 1000;
		const slave = GenerateNewSlave("XX", {maxAge: 22, disableDisability: 1, race: "nonslave"});
		slave.devotion = 100;
		slave.trust = 100;
		setHealth(slave, 100, 0, undefined, 0);
		slave.muscles = 99;
		slave.clothes = (slave.dick > 0 && slave.vagina === -1) ? "sport shorts" : "穿着短裤和运动内衣";

		const {
			his, him, himself,
		} = getPronouns(slave);

		App.Events.drawEventArt(node, slave);

		App.Events.addParagraph(node, [`体格理想的风潮席卷了 ${V.arcologies[0].name}，许多有进取心的市民迅速响应，推出新的服务与生意。其中一项创新是露天健身房，如今在 ${V.arcologies[0].name} 的许多街道上已司空见惯。许多市民利用这类设施，在每日通勤途中挤出额外锻炼时间，或以此替代家中的私人健身设施，汗水和喘息声在阳光下交织，肌肉在汗水的浸润下紧绷，每一次深蹲和俯卧撑都伴随着沉重的喘息与身体的震颤，仿佛在用身体的每一寸肌理向世界展示自己的力量与征服欲望。`]);

		App.Events.addParagraph(node, [`在一次外出时，你穿行于自己的生态建筑中，偶然来到其中最好的露天健身房之一，这里显然是面向奔波忙碌的富裕市民营销的。镀金的健身器材固然令人印象深刻，但在深蹲架、双杠和卧推台之间，还有着整座生态建筑中最引人注目的运动体格之一。这位女性市民显然全面拥抱了 ${V.arcologies[0].name} 的身体理想主义所代表的一切，将 ${himself} 塑造成宽肩、强健肌肉与线条分明的腹肌交织起伏的身形，那肌肉在阳光下泛着油光，仿佛每一寸肌肤都在诉说着她对力量的渴望。她的身体曲线分明，胸肌饱满，臀部紧实，连旧世界体格最健壮的运动员都要自愧不如。她的每一寸肌肉都充满了力量与张力，仿佛随时准备着将你压倒在地。`]);

		const choices = [];
		choices.push(new App.Events.Result(`继续走`, ignore));
		if (V.cash >= cost) {
			choices.push(new App.Events.Result(`提出赞助 ${him} 拍摄宣传视频`, sponsor, `这将花费 ${cashFormat(cost)}。`));
		} else {
			choices.push(new App.Events.Result(null, null, `你缺乏晋升${him}所需的资金。`));
		}
		choices.push(new App.Events.Result(`花些时间和${him}一起锻炼`, workout));
		App.Events.addResponses(node, choices);

		function ignore() {
			return `这位市民无疑是一个体格独特的运动员，因此你停留片刻，欣赏着${his}那严酷的体力训练所展现出的力量与活力。当你欣赏够了，便继续前往下一个约会地点。`;
		}

		function sponsor() {
			repX(5000, "event");
			cashX(-cost, "event");
			return `尽管${his}外表魁梧、肌肉发达，这位市民还证明了自己是一位精明能干的广告主管。你们俩在沉重的哑铃架旁坐了一阵子，一起策划了一场简单的宣传广告活动，以这位市民的大力神般的体格为主角。拍摄视频很简单，市民进行${his}各种健身训练的画面本身就足够鼓舞人心，很快${his}每一块肌肉和肌腱都在向全世界播出，颂扬${V.arcologies[0].name}的身体成就。你的市民们<span class="reputation inc">充满自豪，</span>知道世界其他地方刚刚被他们对身体完美的追求所震撼。`;
		}

		function workout() {
			const frag = new DocumentFragment();
			App.Events.addParagraph(frag, [`健身房管理员几乎惊得忘了收你入场费，事实上健身房内外许多市民都停下来看你开始锻炼。那位肌肉发达的市民当然没有停下${his}自己的训练，于是你很快发现自己就在${him}旁边举铁，把肌肉绷到了极限。`]);

			App.Events.addParagraph(frag, [`在一次格外剧烈的锻炼中，你们的眼神交汇了，接下来发生的一切或许会被载入${V.arcologies[0].name}的史册，成为有史以来记录在案的最情色的力量展示。你们一个个动作较着劲，健身房里很快回荡着你们俩用力时的低吼，身体也被闪亮的汗水打湿。当最后一个哑铃归架时，这位市民只是朝你点点头，${his}表示敬意，因为你与${his}对体能理想的追求不相上下，这让围观的市民们<span class="reputation inc">欣喜不已。</span>`]);
			repX(1500, "event");
			return frag;
		}
	}
};
