App.Events.SEProjectNTechRelease = class SEProjectNTechRelease extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.projectN.status >= 6,
			() => V.projectN.status !== 9,
			() => V.projectN.decisionMade !== 1,
			() => App.Events.effectiveWeek() >= V.projectN.phase4 + 5
		];
	}

	execute(node) {
		App.Events.addParagraph(node, [`N项目完成了。你成功改造出了世界上第一个天然猫娘${V.subjectDeltaName}，你偶尔会看到她的脸出现在某些兴奋地详述‘新科学创新’的媒体报道上。尽管该项目引来了激进分子和恐怖分子不必要的关注，但看到你的脸作为进步赞助人出现在新闻中，确实让人感觉这一切最终都是值得的。`]);
		App.Events.addParagraph(node, [`但尽管项目已经完成，你仍有最后一个决定要做。${V.subjectDeltaName}发布后引发的媒体关注，使公众对N项目所使用的技术和文档产生了浓厚兴趣。作为该技术的唯一所有者，你收到了其他生态建筑群所有者的大方报价，他们有意创造自己的猫娘；同时还有公众请愿，要求公开所有文档供公众使用。如果你现在不公开N项目技术，未来竞争对手可能会设法研发出他们自己的猫娘，所以如果你想利用这短暂的媒体热潮来赢得公众形象或赚钱，最好立即就此事做出决定。`]);

		const choices = [];
		choices.push(new App.Events.Result(`免费公开N项目的文档和技术`, free));
		choices.push(new App.Events.Result(`为N项目技术申请专利，并有选择地出售给其他富有精英`, patent));
		choices.push(new App.Events.Result(`将 Project N 的技术据为己有，以形成对猫娘生产的垄断`, secret, `（警告：此决定将永久禁用除你自己创造的猫娘之外任何自然生成的猫娘。）`));
		App.Events.addResponses(node, choices);

		function free() {
			repX(3000, "event");
			V.projectN.decisionMade = 1;
			V.projectN.techReleased = 1;
			return `你选择将项目 N 的技术免费公开供公众使用，并在第二天的简短媒体发布会上宣布了这一决定。这项出人意料的慷慨决定赢得了公众的<span class="green">赞誉</span>，不过，当然，真正有资本应用这项技术的人只会是其他独享特权的富豪。不过你确信，至少会有某个呆在地下室里的书呆子会用你的开源代码，试图在地下室里培育出一个猫娘。祝他好运。`;
		}

		function patent() {
			cashX(80000, "project N tech sale");
			V.projectN.decisionMade = 1;
			V.projectN.techReleased = 1;
			return `你为 N 项目技术申请了专利，并将其出售给少数几位穹顶都市主人，其中大多是你的朋友。虽然这让一些希望开源发布的人略感失望，但在自由城里这多少算是司空见惯，而你得以<span class="green">中饱私囊</span>，同时其他精英也在筹备自己的实验室，准备与你一道抢占新兴的猫女奴隶需求市场。富人越来越富。又是天堂里平凡的一天。`;
		}

		function secret() {
			V.projectN.decisionMade = 1;
			repX(-1500, "event");
			return `你选择完全把其他精英排除在外，拒绝出售或公开 N 项目的技术。这一决定被普通大众和其他富裕精英视为<span class="red">赤裸裸的贪婪</span>，他们特意在各大新闻网络上抨击你的选择。尽管你选择独占市场惹恼了一些人，但你现在完全垄断了猫娘的生产；只要你能让 Nieskowitz 和其他科学家不断产出猫娘，作为独家经营者你就能赚得盆满钵满……`;
		}
	}
};
