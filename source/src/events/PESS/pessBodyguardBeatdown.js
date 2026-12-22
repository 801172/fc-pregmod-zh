App.Events.pessBodyguardBeatdown = class pessBodyguardBeatdown extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => !!S.Bodyguard,
			() => S.Bodyguard.devotion > 45
		];
	}

	execute(node) {
		const {
			He,
			he, his, him, woman
		} = getPronouns(S.Bodyguard);
		App.Events.drawEventArt(node, S.Bodyguard);

		App.Events.addParagraph(node, [
			App.UI.DOM.slaveDescriptionDialog(S.Bodyguard),
			`在你离开顶层公寓外出时，他始终如影随形地跟在你身边，这符合${his}作为你私人保镖的身份。这个职位很大程度上是礼仪性的；很少有公民的生存本能会低到冒险在拱顶城市中央袭击城市所有者。然而今晚，你遇到了那少数公民中的一个——一个醉得似乎不明白侵犯你的私人空间有多危险的酒鬼，他的呼吸带着浓重的酒精味，污秽的嘴角流着口水，几乎要扑到你身上，粗糙的手掌伸向你的大腿。在你的个人安全受到进一步威胁之前，你的保镖迅速介入，一把抓住那醉汉的衣领，将他狠狠地摔在地上，发出一阵令人牙酸的闷响。`
		]);

		const choices = [];
		if (S.Bodyguard.muscles < 30) {
			choices.push(new App.Events.Result(null, null, "你的保镖肌肉不够发达，无法将他粗暴制服。"));
		} else {
			choices.push(new App.Events.Result(`${He}用${his}的肌肉对他动粗`, manhandle));
		}

		if (S.Bodyguard.height < 170) {
			choices.push(new App.Events.Result(null, null, "你的保镖身高不够，无法居高临下地威慑他。"));
		} else {
			choices.push(new App.Events.Result(`${He}以${his}高耸的身高威慑他`, height));
		}

		if (S.Bodyguard.face < 95) {
			choices.push(new App.Events.Result(null, null, `你的保镖不够美貌，无法用${his}魅力分散他的注意力。`));
		} else {
			choices.push(new App.Events.Result(`${He} 用${his}美丽的脸分散了他的注意力`, face));
		}

		if (S.Bodyguard.intelligence + S.Bodyguard.intelligenceImplant < -15) {
			choices.push(new App.Events.Result(null, null, `你的保镖缺乏以圆滑手段缓和局势所需的才智。`));
		} else {
			choices.push(new App.Events.Result(`${He} 圆滑地缓和了局势`, persuade));
		}

		if (S.Bodyguard.skill.combat > 30) {
			choices.push(new App.Events.Result(`${He} 与他近身肉搏`, fight));
		} else {
			choices.push(new App.Events.Result(null, null, `你的保镖缺乏与他近身搏斗所需的战斗技能。`));
		}

		choices.push(new App.Events.Result(`${He} 开了几十发警告射击`, warn));

		App.Events.addResponses(node, choices);

		function manhandle() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`${S.Bodyguard.slaveName}大步跺向那个醉酒的混混，随着肌肉发达的${woman}朝他迈出的每一步，他发现自己逐渐清醒过来。很快他发现自己`);
			if (S.Bodyguard.height > 170) {
				r.push(`抬头凝视着 ${his} ${S.Bodyguard.faceShape} 的脸`);
			} else if (S.Bodyguard.height > 150) {
				r.push(`与${his}的${S.Bodyguard.faceShape}脸四目相对`);
			} else {
				r.push(`低头看着${his} ${S.Bodyguard.faceShape}的脸`);
			}
			r.push(`${he} 抓住他的肩膀，将他整个人提离地面。那人惊恐地尖叫，为冒犯你而求饶，但 ${S.Bodyguard.slaveName} 只是像把他赶出酒吧一样，将他从你面前扔开。关于你那位力大无穷的保护者的传闻很快 <span class="reputation inc">成为 ${V.arcologies[0].name} 及更远地区</span> 的谈资，旧世界的许多人误以为你有一位强壮到 ${he} 能一使劲就把任何男人扔过整个房间的战士守护。`);
			repX(2500, "event", S.Bodyguard);
			if (S.Bodyguard.prestige < 1) {
				S.Bodyguard.prestige = 1;
				S.Bodyguard.prestigeDesc = "生态建筑里传言，$he能一下子把一个人扔出一间房那么远。";
			}
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function height() {
			repX(2500, "event", S.Bodyguard);
			if (S.Bodyguard.prestige < 1) {
				S.Bodyguard.prestige = 1;
				S.Bodyguard.prestigeDesc = "生态建筑里传言说，$he的身高是任何男子的两倍。";
			}
			return `${S.Bodyguard.slaveName} 平静地大步走到那个醉酒的混混面前，${his} ${S.Bodyguard.faceShape} 脸上带着怒容，居高临下地俯视着他。那人很快清醒过来，带着醉汉所能使出的全部匆忙想要逃离现场。不幸的是，${S.Bodyguard.slaveName} 以轻快的健步走跟上他的步伐，这名市民后脑挨了一记迅捷的打击后，很快发现自己面朝下趴在人行道上。关于你那位巨人般的保护者的传闻很快 <span class="reputation inc">成为 ${V.arcologies[0].name} 及更远地区</span> 的谈资，旧世界的许多人误以为你有一位身高是常人两倍的战士守护。`;
		}

		function face() {
			repX(2500, "event", S.Bodyguard);
			if (S.Bodyguard.prestige < 1) {
				S.Bodyguard.prestige = 1;
				S.Bodyguard.prestigeDesc = "生态建筑中有传言说，$his的美貌是世界上任何$woman都无法比拟的。";
			}
			return `${S.Bodyguard.slaveName} 婀娜地走向那名醉醺醺的混混，在近旁摆出诱人的姿态。那男人不由自主地被${his}绝美的${S.Bodyguard.faceShape}面容迷住，像只迷路的小狗一样跟着${him}，而${he}伸出一根手指朝他勾了勾。${S.Bodyguard.slaveName}将${his}的猎物引到附近的小巷，随后抡起${his}拳头砸在毫无防备的醉汉脸上，把他打昏在地，然后回到你身边继续守卫。你那位美丽护卫的名声很快<span class="reputation inc">成为${V.arcologies[0].name}乃至更远地方的话题，</span>旧世界里许多人误以为，守护你的是一位世上任何${woman}在${his}容貌上都无可比拟的战士。`;
		}

		function persuade() {
			repX(2500, "event", S.Bodyguard);
			if (S.Bodyguard.prestige < 1) {
				S.Bodyguard.prestige = 1;
				S.Bodyguard.prestigeDesc = "$His的伶牙俐齿令生态城市中许多人羡慕不已。";
			}
			return `${S.Bodyguard.slaveName}走到那男人身边，搂住他的肩膀，向他说明${canTalk(S.Bodyguard) ? "in hushed whispers" : "with rapid sign language"}事态的严重性。随着自己行为的后果变得清晰，那男人很快清醒过来，并在${S.Bodyguard.slaveName}回到你身边护卫时匆忙逃离现场。你这位处事圆融的护卫的事迹很快<span class="reputation inc">成了${V.arcologies[0].name}乃至更远之地的谈资，</span>旧世界许多人误以为你有一位唇舌伶俐得令众多政客艳羡的战士守护。`;
		}

		function fight() {
			repX(2500, "event", S.Bodyguard);
			if (S.Bodyguard.prestige < 1) {
				S.Bodyguard.prestige = 1;
				S.Bodyguard.prestigeDesc = "生态建筑里传言，$his的手比许多武器都更致命。";
			}
			return `${S.Bodyguard.slaveName}迅速移动到那男人身边，朝他的下腹猛击一拳，一击便打得他喘不上气。那男人稍微清醒了些，举起双臂自卫，却发现自己完全不是${S.Bodyguard.slaveName}凌厉攻势的对手。${S.Bodyguard.slaveName}仅凭${his}双手便将那男人打成瘫倒在地的一团，没过多久，${he}便回到你身边继续护卫。你这位武艺高强的护卫的事迹很快<span class="reputation inc">成了${V.arcologies[0].name}乃至更远之地的谈资，</span>旧世界许多人误以为你有一位双手比许多武器都更致命的战士守护。`;
		}

		function warn() {
			repX(500, "event", S.Bodyguard);
			return `${S.Bodyguard.slaveName}拔出${his}枪械，朝你和那混混之间的路面倾泻出一阵弹雨。那男人被这过度的火力吓得立刻清醒，因害怕${S.Bodyguard.slaveName}把${his}武器转向自己而逃离现场。${S.Bodyguard.slaveName}收起${his}武器，回到你身旁继续护卫。你这位动辄开火的护卫的事迹很快<span class="reputation inc">成了${V.arcologies[0].name}</span>的谈资，你发现大多数市民都因${S.Bodyguard.slaveName}在旁而急于避免冒犯你。`;
		}
	}
};
