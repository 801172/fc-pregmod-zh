App.Events.RESSObjectifyingVisit = class RESSObjectifyingVisit extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				hasAnyLegs,
				s => s.trust > 20,
				s => s.devotion > 50
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him, himself
		} = getPronouns(eventSlave);
		const belly = bellyAdjective(eventSlave);

		App.Events.drawEventArt(node, eventSlave);

		let r = [];
		r.push(`在一天中的适当间隔，${V.assistant.name}会指派一名空闲的奴隶前往你的办公室，以确保你当前的所有需求都得到满足。面对如此模糊的任务，以这种方式进入你领地的奴隶常常发现自己被以各种令人耳目一新的新奇方式使用。此时此刻，`);
		r.push(contextualIntro(V.PC, eventSlave, true));
		r.push(`从你办公室的门走进来，顺从地`);
		if (eventSlave.belly >= 300000) {
			r.push(`settles ${himself}`);
		} else {
			r.push(`kneels`);
		}
		r.push(`在你的书桌旁等待进一步的命令。你低头看着顺从的奴隶，忽然意识到，${he} 的存在不过是一个满足你各种需求的物品。也许你应该这样对待 ${him}。`);


		App.Events.addParagraph(node, r);
		App.Events.addResponses(node, [
			new App.Events.Result(`把 ${him} 当作脚凳`, footrest),
			eventSlave.boobs > 300
				? new App.Events.Result(`使用${his}的胸部作为减压球`, stressballs)
				: new App.Events.Result(),
			(eventSlave.balls.isBetween(2, 20) && eventSlave.scrotum > 0)
				? new App.Events.Result(`用${his}的睾丸缓解压力`, balls)
				: new App.Events.Result(),
			(canDoAnal(eventSlave) || canDoVaginal(eventSlave) || eventSlave.belly >= 300000)
				? new App.Events.Result(`把${him}当作健身球使用`, exerciseball, virginityWarning())
				: new App.Events.Result(),
		]);

		function footrest() {
			r = [];
			if (eventSlave.belly >= 300000) {
				r.push(`你命令 ${him} 趴在 ${his} ${belly} 的肚子上并稳住 ${himself}，${he} 迅速而顺从地完成了这项任务。在 ${his} 紧绷的肚子上笨拙地坐好后，${he} 尽可能地找到了舒适的姿势，`);
			} else {
				r.push(`你命令${him}钻到你的桌子底下`);
				if (hasAllLimbs(eventSlave)) {
					r.push(`on all fours,`);
				} else {
					r.push(`and bend over,`);
				}
				r.push(`一项${he}迅速而顺从地完成的任务。一旦${he}尽可能舒服地别扭地蹲坐在你的书桌下，`);
			}
			r.push(`${he} braces`);
			if (canDoVaginal(eventSlave)) {
				if (eventSlave.vagina === 0) {
					r.push(`${himself} 因失去 ${his} 的童贞`);
				} else {
					r.push(`${himself}为不可避免的粗暴性交做准备`);
				}
			} else if (!canDoAnal(eventSlave)) {
				r.push(`${himself} 等待着不可避免的侵犯`);
			} else {
				if (eventSlave.anus === 0) {
					r.push(`${himself} 的肛门破裂`);
				} else {
					r.push(`${his} 为不可避免的粗暴肛交准备的屁股`);
				}
			}
			r.push(`${he} 以为肯定要来了。对 ${him} 来说幸运的是，它始终没有发生。相反，你抬起双脚，搁在 ${his} 的后腰上。就这样物化羞辱了几个小时后，你从椅子上起身去处理顶层公寓别处的生意，并打发走了 ${eventSlave.slaveName}。虽然你没有操 ${him}，但 ${his} 作为一件供你舒适的家具的经历 <span class="devotion inc"> 增加了 ${his} 的顺从度。</span>`);
			eventSlave.devotion += 5;
			return r;
		}

		function stressballs() {
			r = [];
			r.push(`${He} 来到你的办公室，显然期待被操，但当你命令 ${him} 跪在你身旁并挺出 ${his} 的乳房时，${He} 从容应对。当你第一次伸手去抓住 ${his} 的其中一只时，${He} 同样镇定自若。`);
			if (eventSlave.boobs > 2000) {
				r.push(`massive breasts`);
			} else if (eventSlave.boobs > 1000) {
				r.push(`large breasts`);
			} else if (eventSlave.boobs > 400) {
				r.push(`breasts`);
			} else {
				r.push(`tiny breasts`);
			}
			r.push(`握在手中，缓缓捏紧。结果，当一条格外恼人的消息通过你的显示器传来时，你突然作为回应狠狠捏紧了手中握着的乳房，${eventSlave.slaveName}忍不住发出一声尖锐的惊叫，随后又让${himself}安静下来。${He}很快意识到，${his}近期与你相处的时间将成为你发泄挫败感的出口，而${his}的乳房将首当其冲承受惩罚。几小时后你让${him}离开时，${he}抱着${his}淤青的胸部匆匆溜出你的办公室，<span class="trust dec">因${his}最近被物化的经历而颤抖。</span>`);
			eventSlave.trust -= 5;
			return r;
		}

		function balls() {
			r = [];
			r.push(`${He}来到你的办公室，显然期待着被操，但当你命令${him}爬上你的办公桌、把${his}胯部对着你时，${him}还是从容接受了。当你第一次伸手去拿${his}中的一个时，${He}微微颤抖了一下。`);
			if (eventSlave.balls > 10) {
				r.push(`hypertrophied`);
			} else if (eventSlave.balls > 9) {
				r.push(`inhuman`);
			} else if (eventSlave.balls > 8) {
				r.push(`titanic`);
			} else if (eventSlave.balls > 7) {
				r.push(`gigantic`);
			} else if (eventSlave.balls > 6) {
				r.push(`monstrous`);
			} else if (eventSlave.balls > 5) {
				r.push(`huge`);
			} else if (eventSlave.balls > 4) {
				r.push(`pendulous`);
			} else if (eventSlave.balls > 3) {
				r.push(`swinging`);
			} else if (eventSlave.balls > 2) {
				r.push(`big`);
			} else if (eventSlave.balls > 1) {
				r.push(`average`);
			} else {
				r.push(`pathetic`);
			}
			r.push(`手中的睾丸，缓缓捏紧。结果，当一条特别恼人的消息通过你的显示器传来，你突然捏碎手中握着的睾丸作为回应时，${eventSlave.slaveName}忍不住发出一声尖锐的惨叫，随后又挣扎着让${himself}安静下来。${He}很快意识到，${his}在不久的将来与您共度的时光将成为您发泄挫败感的出口，而您完全打算把${his}的睾丸当作字面意义上的减压球。当您在几个小时之后打发${him}离开时，${he}踉跄着走出您的办公室，尽${his}最大努力不去碰${his}肿胀的睾丸，并因${his}最近被物化的经历而<span class="trust dec">颤抖。</span>`);
			eventSlave.trust -= 5;
			return r;
		}

		function exerciseball() {
			r = [];
			if (eventSlave.belly >= 3000000) {
				r.push(`你从书桌旁把椅子往后一拉，命令${him}让${his}仰面躺下，${his} ${belly}肚子朝向天花板。${He}不确定你想做什么，但${him}很快就明白了，当你跨坐在${his}的肚子上坐下时。${He}因${him}内部压力骤增而呻吟，但还是尽${his}最大努力撑住你的体重。`);
				if (eventSlave.preg > (eventSlave.pregData.normalBirth / 4)) {
					r.push(`你几乎没完成什么工作。那动作幅度之大`);
					if (V.PC.dick !== 0) {
						r.push(`beneath your balls`);
						if (V.PC.vagina !== -1) {
							r.push(`并迅速在你的阴户上滑动，使你的阴茎完全兴奋，阴户渗出女性精液。`);
						} else {
							r.push(`并且在你双腿之间迅速引起你阴茎的注意，并开始渗出预射精液。`);
						}
					} else {
						r.push(`在你的 pussy 和 asshole 上快速让你感到火热和激动。`);
					}
					r.push(`你忍不住在蠕动的躯体上摩擦，享受着那独特的起伏在你下身带来的快感。没过多久，${his} 的腹部就被一层液体覆盖了。就这样以物化的方式羞辱了几个小时后，你从这把令人愉悦的座椅上起身，去处理顶层公寓其他地方的业务，并打发了 ${eventSlave.slaveName}。虽然你没有插入 ${him}，但 ${his} 作为供你取乐的性玩具的经历 <span class="devotion inc"> 增加了 ${his} 的顺从度。</span>`);
				} else {
					r.push(`就这样以物化的方式羞辱了几个小时后，你从这把新奇的座椅上起身，去处理顶层公寓其他地方的业务，并打发了 ${eventSlave.slaveName}。虽然你没有操 ${him}，但 ${his} 作为供你舒适使用的家具的经历 <span class="hotpink"> 增加了 ${his} 的顺从度。</span>`);
				}
				eventSlave.devotion += 2;
			} else {
				r.push(`你命令${him}趴下到`);
				if (hasAllLimbs(eventSlave)) {
					r.push(`all fours`);
				} else {
					r.push(`the ground`);
				}
				r.push(`并让${his}把屁股翘到空中，${he}以资深性奴的熟练效率摆出这个姿势。${He}正期待着后入式，而当你`);
				if (V.PC.dick === 0) {
					r.push(`don a strap-on and`);
				}
				r.push(`从后面骑上${his}的臀部。`);
				if (canDoVaginal(eventSlave)) {
					r.push(VCheck.Vaginal(eventSlave, 1));
				} else {
					r.push(VCheck.Anal(eventSlave, 1));
				}
				r.push(`然而，当你说着一半坐在${his}的屁股上，一边 fucking 它，把它当作健身球一样上下弹跳时，${he}却猝不及防。${His}`);
				if (eventSlave.butt > 12) {
					r.push(`你猛烈地把${him}撞向地面时，那巨大的屁股完全承受住了你的冲击，`);
				} else if (eventSlave.butt > 5) {
					r.push(`巨大的臀部垫着你的大腿，你把${him}砸向地面，`);
				} else if (eventSlave.butt > 2) {
					r.push(`当你把${him}按在地上猛干时，臀部提供了一些缓冲，`);
				} else {
					r.push(`臀部几乎无法缓冲你将${him}插入地面时的冲击，`);
				}
				r.push(`但${eventSlave.slaveName}作为活体健身器材的${him}角色处境要糟糕得多。到你的力量训练结束时，你已经出了一身汗，而你的奴隶瘫软在你办公室中央，${his}大张着`);
				if (canDoVaginal(eventSlave)) {
					r.push(`阴道滑稽地被举到空中。使用${his}的阴道`);
				} else {
					r.push(`屁股滑稽地高高撅在空中。用${his}的屁股`);
				}
				r.push(`以这种方式，<span class="devotion inc"> 差点把 ${him} 操得失去知觉，</span> 但 ${he} 会记住 <span class="trust dec"> 你对 ${him} 的物化对待。</span>`);
				eventSlave.devotion += 2;
				eventSlave.trust -= 2;
			}
			return r;
		}

		function virginityWarning(){
			if (eventSlave.belly < 300000) {
				if (canDoVaginal(eventSlave) && (eventSlave.vagina === 0)) {
					return `此选项将夺走${his}的童贞`;
				} else if (!canDoVaginal(eventSlave) && (eventSlave.anus === 0)) {
					return `此选项将剥夺 ${his} 的肛门处女膜`;
				}
			}
		}
	}
};
