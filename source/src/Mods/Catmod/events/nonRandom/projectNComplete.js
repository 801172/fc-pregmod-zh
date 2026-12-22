App.Events.SEProjectNComplete = class SEProjectNComplete extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.projectN.status === 5,
			() => App.Events.effectiveWeek() >= V.projectN.phase4 + 4
		];
	}

	execute(node) {
		V.bodyPuristRiot = 1;
		V.projectN.public = 1;

		const slave = growCatgirl("XX", {minAge: 16, maxAge: 16});
		slave.origin = "$He是培育槽中长大的猫娘，世界上第一个。你耗费数月，在昂贵的N计划中亲手精心培育了$him；该计划是由涅斯科维茨博士领导的前沿生物技术实验。";
		slave.face = random(75, 100);
		slave.slaveName = V.subjectDeltaName;
		slave.birthName = V.subjectDeltaName;
		slave.hColor = "white";
		slave.overrideHColor = 1;
		slave.origHColor = "white";
		slave.skin = "pure white";
		slave.origSkin = "pure white";
		slave.overrideSkin = 1;
		slave.boobs = 300;
		slave.natural.boobs = 300;
		slave.earTColor = slave.hColor;
		slave.tailColor = slave.hColor;

		App.Events.addParagraph(node, [`终于到了这一刻。当你踏入基因实验室时，尼斯科维茨露出罕见的微笑迎接你，带你走向那根培养管，其中 ${V.subjectDeltaName} 正无意识地漂浮着。她早已不是曾经那团粉红色的肉块，如今 ${V.subjectDeltaName} 已经完全成形，是一具人形生物，全身覆盖着一层美丽而雪白的毛发，头顶着一双不停抽搐、尖锐的猫耳，仿佛在躁动不安。你甚至能听到媒体的喧嚣，记者们不知通过什么途径得知了 ${V.subjectDeltaName} 已经接近完成，正疯狂地撞向实验室的大门，想要窥视那具刚刚诞生、浑身毛发闪耀、猫耳不停抖动的生物。`]);
		App.Events.addParagraph(node, [`“请注意，她对我们的语言完全一无所知。坦白说，我甚至怀疑她能不能发出真正的人类语言，说实话，我也是第一次遇到这种情况。尽量别让任何相机靠近她的脸，否则她可能会被吓到。不管怎样，我想她已经准备好了。你呢？”`]);

		App.Events.addResponses(node, [
			new App.Events.Result(`领着${V.subjectDeltaName}走出实验室，替她向媒体讲话`, talkMedia),
			new App.Events.Result(`在带${V.subjectDeltaName}离开前强行驱散媒体`, noMedia),
			new App.Events.Result(`离开时让媒体好好看看${V.subjectDeltaName}`, lookMedia)
		]);

		function talkMedia() {
			repX(2000, "event");
			V.projectN.status = 6;
			slave.prestige = 1;
			slave.prestigeDesc = "$He是世界上第一个猫娘，在$his“出生”后的几天内就被铺天盖地地宣传到全世界，作为你的生态建筑科学优越性的证明。";
			slave.devotion += 5;
			slave.trust += 5;
			newSlave(slave);
			return `旁观的科学家们屏住呼吸，看着绿色液体从管中排尽，${V.subjectDeltaName}随着一声不怎么体面的闷响撞上玻璃壁。当管子升起时，你小心地接住那名白色猫娘，在感受她全身如丝绸般柔软的同时，这名在培养槽中长大的年轻女孩第一次睁开了眼睛。她眨了几下猫般的大眼睛，然后大声朝你喵喵叫，这大概是她能发出的最接近提问的声音了。作为回应，你把她放在摇摇晃晃的脚上站稳，牵起她的手，领她走出基因实验室的大门，迎面而来的是一大群记者，相机和明亮闪光灯闪个不停，麦克风和录音机被塞到你们两人面前。当惊恐的裸体猫娘被混乱的声响吓得往后缩时，你立刻把录音设备引向自己的脸，解释说她现在没法自己发言，但你很乐意回答问题。在如此重大的科学场合与媒体交谈<span class="green">提升了你的声望</span>，而${V.subjectDeltaName}把你的转移解读为保护她免受强光和可怕噪音的惊吓，立刻对你更加<span class="hotpink">喜爱</span>并<span class="mediumaquamarine">信任</span>。`;
		}

		function noMedia() {
			V.projectN.status = 6;
			slave.devotion += 20;
			slave.trust += 20;
			newSlave(slave);
			return `旁观的科学家们屏住呼吸，看着绿色液体从管中排尽，${V.subjectDeltaName}随着一声不怎么体面的闷响撞上玻璃壁。当管子升起时，你小心地接住那名白色猫娘，在感受她全身如丝绸般柔软的同时，这名在培养槽中长大的年轻女孩第一次睁开了眼睛。她眨了几下猫般的大眼睛，然后大声朝你喵喵叫，这大概是她能发出的最接近提问的声音了。作为回应，你把她放在摇摇晃晃的脚上站稳，牵起她的手，领她走出基因实验室的大门，迎面而来的是一大群记者，相机和明亮闪光灯闪个不停，麦克风和录音机被塞到你们两人面前。当惊恐的裸体猫娘被混乱的声响吓得往后缩时，你告诉媒体，涅斯科维茨博士将负责回答他们的问题，任何试图在你们返回顶层公寓途中打断或吓唬你们两人的人都会被你逮捕。尽管你错过了提升声望或利用${V.subjectDeltaName}进行宣传的机会，但当你领她离开人群时，她用猫般的大眼睛凝视着你，眼中满是显而易见、立刻涌现的<span class="hotpink">喜爱</span>与<span class="mediumaquamarine">钦佩。</span>`;
		}

		function lookMedia() {
			V.projectN.status = 6;
			repX(5000, "event");
			slave.prestige = 2;
			slave.prestigeDesc = "$He是世界上第一个猫娘，在$his“出生”后的几天内就被铺天盖地地宣传到全世界，作为你的生态建筑科学优越性的证明。";
			slave.devotion -= 30;
			slave.trust -= 30;
			newSlave(slave);
			return `旁观的科学家们屏住呼吸，绿色液体从管中排尽，${V.subjectDeltaName} 随着一声不怎么体面的闷响撞上玻璃壁。管子升起时，你小心地接住那只白色猫娘，感受到她全身如丝绸般的柔软，这个培养槽出生的年轻女孩第一次睁开了眼睛。她眨了几下大大的猫眼，然后冲你大声喵了一声，这大概是她能表达出的最接近提问的声音了。作为回应，你把她放到摇摇晃晃的脚上，牵起她的手，领她走出基因实验室的门，迎面是一大群记者，相机和明亮的闪光灯此起彼伏，麦克风和录音机戳到你们俩脸上。惊恐的裸体猫娘被这些混乱的声音和噪音吓得往后缩，你却立刻把她往前推，让媒体把她赤裸身体的每一寸都看个遍，自己则回答提问。她显然对怼到脸和胯部的相机感到<span class="red">惊恐万分</span>，可记者们似乎并不在意；尽管在你无视 ${V.subjectDeltaName} 大声而绝望的喵叫时，他们拍到了<span class="green">一整套完美的素材</span>，但当 ${V.subjectDeltaName} 因为照片在面前闪烁而开始<span class="gold">哭起来</span>时，你被迫提前中断这场临时采访。旁观的记者们尴尬地挪动脚步，你试图让她停止大哭，她却完全不予回应；直到你把她带离聚集的人群，她才不再大声抽泣。你领着 ${V.subjectDeltaName} 回到顶层公寓时，她仍时不时抽着鼻子、发出呜咽声，用大大的猫眼阴沉地盯着你，那眼神只明白一件事：你<span class="red">不知怎么背叛了她。</span>`;
		}
	}
};
