App.Markets.TFS = function() {
	const el = new DocumentFragment();
	let r = [];

	if (V.TFS.schoolPresent === 1) {
		App.UI.DOM.appendNewElement("p", el, `你拜访了扶她姐妹会。她们占据着一套为她们非常特殊的需求而改建的套房；尽管住着这么多女孩，套房却出奇地小，因为她们共同生活，不相信隐私。你是唯一被允许进入外门的局外人。当你向套房中心走去时，你穿过环绕着内殿的外圈区域——睡眠区、厨房、医疗室和锻炼站。`);

		r.push(`这是一个宽敞的圆形房间，地面有一个浅浅的凹陷，里面铺满了枕头，裸体的futa（双性人）正在那里进行性行为。嘴巴、乳头、乳房、阴茎、阴道和肛门之间的所有可能互动都在发生，大多数参与者同时进行多项互动。他们都非常、非常漂亮，通过较大的胸部、臀部和阴茎更容易区分年长的futa，而不是通过他们看起来的年龄。年长的futa通常在上位，但这绝不是规则，他们经常喜欢交换位置。`);
		if (V.TFS.schoolUpgrade !== 0) {
			if (V.TFS.schoolUpgrade === 1) {
				r.push(`当他们移动时，他们明显没有睾丸的样子引起了你的注意；这是你慷慨赠予的最终结果。`);
			} else if (V.TFS.schoolUpgrade === 2) {
				r.push(`当他们走动时，他们肿胀的睾丸吸引了你的目光；这是你慷慨馈赠的最终成果。`);
			} else if (V.TFS.schoolUpgrade === 3 && V.TFS.compromiseWeek + 15 <= V.week) {
				r.push(`你笑逐颜开地看着眼前摊开的各种扶她，为自己的天赋能促成这一切而自豪。`);
			}
		}
		App.UI.DOM.appendNewElement("p", el, r.join(" "));

		if (V.TFS.farmUpgrade === 2) {
			if (V.TFS.farmUpgradeAsked < V.week - 10) {
				App.UI.DOM.appendNewElement("p", el, `自从你允许他们使用你的器官农场给自己添加卵巢，并且指示他们不要使用避孕措施后，已经过去很久了，大多数人都明显怀孕了。但这并没有减缓他们的性行为，反而他们变得更加专注于阴道性交，并且很明显地渴望在那些没有明显怀孕的姐妹体内射精。`);
			} else {
				App.UI.DOM.appendNewElement("p", el, `你允许他们使用你的器官农场为自己添加卵巢的时间还不够长，效果还不是很明显。不过，大多数人都无疑已经怀孕了。此外，他们的性行为也发生了微妙的变化：他们现在更倾向于专注于阴道性行为，以至于他们经常互相双插对方的阴道。当没有阴道可用时，他们会尽力延迟自己的高潮，直到有一个人打开自己，这么说。`);
			}
		} else if (V.TFS.farmUpgrade === 3) {
			if (V.TFS.farmUpgradeAsked < V.week - 20) {
				App.UI.DOM.appendNewElement("p", el, `自从你允许他们使用你的器官农场为自己移植卵巢，并指示他们不要使用避孕措施以来，已经过去很久了，大多数人都已经非常怀孕了。这并没有减缓他们的性行为，不过他们不得不在姿势上发挥创意。他们变得更加专注于阴道性交，并且明显渴望在那些显然没有怀孕的姐妹体内射精。`);
			} else if (V.TFS.farmUpgradeAsked < V.week - 10) {
				App.UI.DOM.appendNewElement("p", el, `自从你允许他们使用你的器官农场给自己添加卵巢，并且指示他们不要使用避孕措施后，已经过去很久了，大多数人都明显怀孕了。但这并没有减缓他们的性行为，反而他们变得更加专注于阴道性交，并且很明显地渴望在那些没有明显怀孕的姐妹体内射精。`);
			} else {
				App.UI.DOM.appendNewElement("p", el, `你允许他们使用你的器官农场为自己添加卵巢的时间还不够长，效果还不是很明显。不过，大多数人都无疑已经怀孕了。此外，他们的性行为也发生了微妙的变化：他们现在更倾向于专注于阴道性行为，以至于他们经常互相双插对方的阴道。当没有阴道可用时，他们会尽力延迟自己的高潮，直到有一个人打开自己，这么说。`);
			}
		}
		App.UI.DOM.appendNewElement("p", el, `访客并不常见：事实上，访客的出现频率完全取决于你自己的意愿。在他们注意到你之前，需要一段时间。当一个眼神迷离的年轻双性人终于注意到你时，她懒洋洋地伸出手，拉了拉在场最年长的双性人的乳头，并指向你的方向。年长的双性人朝你看了一眼，友好地向你挥手，然后做出一个稍等片刻的手势。她正仰面躺着，将阴茎头含在嘴里，双手则用来给自己的阴茎做胸部按摩，而一个年轻的双性人正在舔她的臀部并用手指刺激她的阴道。这位双性人老妇随即达到高潮，吸吮着自己的精液。她慵懒地起身，丰满的身躯、逐渐变软的粗壮手臂般大小的阴茎，以及巨大的天然乳房，构成了一幅美妙的景象。`);

		r = [];
		if (V.PC.title === 1) {
			r.push(`"Protector,`);
		} else {
			r.push(`"Protectrix,`);
		}
		r.push(`非常感谢你来看我们。我们自己选拔一位姐妹去服奴役的仪式还要过一段时间才会举行，但那边房间里的通信接口，"她指了指，"可以让你访问一份被选姐妹的地区名单${(V.TFS.farmUpgrade > 0) ? `, 多亏了你，所有这些都完全具备生育能力，并能自行产生天然的雌性激素` : ``}." 她一反常态地显得犹豫不决。"你愿意允许我`);
		if (V.PC.dick !== 0) {
			if (V.PC.vagina !== -1) {
				r.push(`崇拜你完美的生殖器`);
			} else {
				r.push(`serve your cock`);
			}
		} else {
			r.push(`adore your pussy`);
		}
		r.push(`在你使用它的时候？我想我的姐妹们会原谅我这次不忠。"`);
		if (V.PC.dick !== 0 && V.PC.vagina !== -1 && V.PC.boobs >= 300) {
			r.push(`她若有所思地看着你。“或者你也可以加入我们一段时间。”`);
		}
		App.UI.DOM.appendNewElement("p", el, r.join(" "));

		const result = App.UI.DOM.appendNewElement("p", el);
		App.UI.DOM.appendNewElement(
			"div",
			result,
			App.UI.DOM.link(
				"让她在你浏览时给你口交",
				() => {
					r = [];
					r.push(`你接受了她的提议，她诱惑地走向显示可用修女列表的界面，跪在它下方。当你走近查看列表时，她将丰满柔软的胸部压在你的膝盖上`);
					if (V.PC.dick !== 0) {
						if (V.PC.vagina !== -1) {
							r.push(`并用她柔软的嘴唇和热舌亲吻你的女性部位，用一只手缓慢地按摩你的阴茎。仅仅浏览这里出售的漂亮双性人非常详尽的照片和视频就足以令人兴奋，而一位真正技艺高超的口交女王同时取悦你的阴茎和阴道，让你迅速射精。她贪婪地喝下你的精液，然后将嘴重新放回你湿润的阴道，努力引出更多精液。`);
						} else {
							r.push(`并把脸埋进你的大腿之间，把鼻子蹭向你的阴囊，然后贪婪地舔舐，再轻轻地逐个吮吸你的睾丸。与此同时，她一只灵巧的手慵懒地按摩着你的阴茎，带出一滴前液，她贪婪地舔掉。她愉悦地哼着，${canPenetrateThroat(V.PC) ? `deepthroats you without apparent effort` : `takes you deep into her mouth`}，她调皮的舌头向前舔弄着你的阴囊。${canPenetrateThroat(V.PC) ? `你把精液射进她的喉咙深处，然后她开始` : `当你射出来时，她会确保把每一滴都咽下去，然后才开始`} to suck you hard again.`);
						}
					} else {
						r.push(`沿着你的大腿内侧轻吻并亲吻，然后将她柔软的嘴唇和热热的舌头贴在你的女性生殖器上。在这里仔细浏览这些非常详尽的漂亮人妖出售图片和视频已经足够令人兴奋，而一个真正技艺高超的阴道愉悦者在你双腿之间施展她的魔法，让你在看完一个列表之前就已经达到了高潮。她巧妙地延长了高潮，然后开始引导你进入另一次高潮。`);
					}

					jQuery(result).empty().append(r.join(" "));
				}
			)
		);

		if (V.PC.dick !== 0 && V.PC.vagina >= 0 && V.PC.boobs >= 300) {
			App.UI.DOM.appendNewElement("div", result,
				App.UI.DOM.link(
					"加入修女会的乱交",
					() => {
						r = [];
						V.futaAddiction += 1;
						switch (V.futaAddiction) {
							case 1:
								r.push(`你同意花些时间参加修女们的狂欢。那个双性人女主人看起来有些怀疑。"你得同意作为我们的一员，"她说，"没有任何不同，也不会给予你特殊的性待遇。"她说到最后一个音节时声音变得可爱起来，而你用一只手握住了她巨大的阴茎并开始用力地抚摸它。"非常、非常好，"她喘息着，用双手分别捧住了你的乳房。`);
								if (V.PC.vagina === 0) {
									r.push(`几个小时后你离开姐妹们的套房，<span class="green">把你的童贞留在了身后。</span>你疲惫不堪，身上有些酸痛，但很满足。`);
									V.PC.vagina = 1;
								} else {
									r.push(`你离开修女们的套房，经过几个小时的性交和被性交后，感到疲惫但满足。`);
								}
								if (canGetPregnant(V.PC)) {
									knockMeUp(V.PC, 5, 0, -9);
								}
								break;
							case 2:
								r.push(`这次她不需要解释修女们的性平等，或你必须接受这一点。你记得这些，并通过一个友好的拥抱告诉她你愿意，这个拥抱让你们的乳房相互挤压，坚硬的阴茎也相互摩擦。她绕到你身后，抓住你的臀部，已经开始把你拉向那堆futa。在经历了几个小时的性交和被性交后，你离开了修女们的套房，`);
								if (V.PC.vagina === 0) {
									r.push(`伴随着<span class="green">你的童贞被破${V.PC.counter.reHymen ? " again" : ""}，</span>`);
									V.PC.vagina = 1;
								}
								r.push(`处于完全性满足的状态。`);
								if (canGetPregnant(V.PC)) {
									knockMeUp(V.PC, 10, 0, -9);
								}
								break;
							case 3:
								r.push(`她带着明显挑逗的语气问你这个问题，显然希望你再次同意，而她并没有失望。你牵起她的手，蹦蹦跳跳地走向一堆双性人，其中大多数现在都与你非常亲密。他们看到自己的姐妹和你走来，那些嘴里没东西的人便热情地向你打招呼。其中三个人迅速调整位置，为你准备了两个可以坐上去的阴茎和一个可以插入的阴道，同时进行。你离开姐妹们的套房时，已经经历了数小时的性交和被性交。`);
								if (V.PC.vagina === 0) {
									r.push(`伴随着<span class="green">你的童贞被破${V.PC.counter.reHymen ? " again" : ""}，</span>`);
									V.PC.vagina = 1;
								}
								r.push(`tired but satisfied.`);
								if (canGetPregnant(V.PC)) {
									knockMeUp(V.PC, 20, 0, -9);
								}
								break;
							case 4:
								r.push(`她用一种意味深长的声音这样说，自信你会同意，而当你点头时，她已经靠近你准备亲吻你了。今天她似乎比平时更想要你，把你拉到坑边，引导着你的阴茎进入她的阴道。当然，她并不自私，她绕到后面张开你的臀部，让你在被她强奸的同时也能强奸她。在经历了数小时的这种亲密之后，你离开了修女们的套房，`);
								if (V.PC.vagina === 0) {
									r.push(`伴随着<span class="green">你的童贞被破${V.PC.counter.reHymen ? " again" : ""}，</span>`);
									V.PC.vagina = 1;
								}
								r.push(`非常疲惫。你想知道什么时候能抽出时间再去拜访修女们。`);
								if (canGetPregnant(V.PC)) {
									knockMeUp(V.PC, 40, 0, -9);
								}
								break;
							case 5:
								r.push(`她舔着嘴唇问道，让你在坑边坐下，接着 ${canPenetrateThroat(V.PC) ? `deepthroats` : `takes you deep into her mouth`}只要你答应就会立刻扑向你。她想要你的精液，还用两根手指挑逗你的前列腺，好让它来得更快。你因高潮而抽搐，她把湿漉漉的阴茎向上压在你的腹部，这样她就能`);
								if (V.PC.vagina === 0) {
									r.push(`<span class="green">夺走你的${V.PC.counter.reHymen ? " restored" : ""}童贞</span>并`);
									V.PC.vagina = 1;
								}
								r.push(`操你的小穴。她停了一会儿，让一位年轻的修女先进了她的后穴。经过这样整整一天，你离开修女们的套间，筋疲力尽，却迫不及待想再来。`);
								if (canGetPregnant(V.PC)) {
									knockMeUp(V.PC, 60, 0, -9);
								}
								break;
							case 6:
								r.push(`You nod, and she turns back towards the orgy, not seeing any reason to lead you, since you know the way. You both sink back into the pile of cocks, pussies, mouths, asses, boobs; the hours go by without you noticing. You leave the Sisters' suite`);
								if (V.PC.vagina === 0) {
									r.push(`带着<span class="green">你的处女膜被破${V.PC.counter.reHymen ? " again" : ""}</span>，并且`);
									V.PC.vagina = 1;
								}
								r.push(`无法记住具体细节，但你显然和那里每个futa都发生过性关系，而且至少一次被他们fuck过。当你得知自己在那里待了多久时，你感到惊讶，但作为arcology所有者的担忧似乎不再像以前那样紧迫了。`);
								if (canGetPregnant(V.PC)) {
									knockMeUp(V.PC, 80, 0, -9);
								}
								break;
							case 7:
								r.push(`你甚至懒得回应，径直走向狂欢的人群。你把自己送进一张急切的嘴里，弯下腰，让跟在身后的女主人从后面占有你。作为生态建筑主人的生活烦恼似乎变得非常遥远，当她`);
								if (V.PC.vagina === 0) {
									r.push(`<span class="green">夺走你的${V.PC.counter.reHymen ? " restored" : ""}童贞</span>并`);
									V.PC.vagina = 1;
								}
								r.push(`滑入了你的体内。你只在${V.assistant.name}反复通过弧形建筑的公共广播系统向你发消息后才离开。在前往办公室的路上，你注意到自己的胃里充满了精液，阴道和肛门都感到非常放松，而且你感到非常开心。`);
								if (canGetPregnant(V.PC)) {
									knockMeUp(V.PC, 100, 0, -9);
								}
								break;
							case 8:
								V.temp.gameover = "sisters";
								SugarCube.Engine.play("Gameover");
								break;
							default:
								V.futaAddiction = 0;
						}
						jQuery(result).empty().append(r.join(" "));
					}
				)
			);
		}
	} else {
		App.UI.DOM.appendNewElement("p", el, `扶她姐妹会使用与其他奴隶学校相同的法律结构，但实际上非常不同。她们相当神秘，礼貌地劝阻外界探究她们类似邪教的手段。所有姐妹共同拥有该机构，似乎都怀有同一个目标：追求将自身改造为符合经典扶她癖好的样子——也就是把自己变成拥有大屌的美丽曲线女人。所有姐妹至少在封闭团体中待满七年。姐妹会通过将成员卖为奴隶来资助自己：有趣的是，成员越出众，被卖出时似乎年龄越大；可能存在某种筛选机制，失败者立即被卖掉，胜出者留下领导姐妹会。这并不意味着前姐妹会对被奴役感到不满。相反，这似乎是她们人生中预期的一个阶段，并不羞耻。`, "scene-intro");
		if (V.TFS.schoolUpgrade !== 0) {
			r.push(`由于你支持了修女会中主张`);
			if (V.TFS.schoolUpgrade === 3) {
				r.push(`由有睾丸和无睾丸的扶她组成；女性成员不显示睾丸，而男性成员会显示极其巨大的睾丸。`);
				if (V.TFS.compromiseWeek + 15 > V.week) {
					r.push(`否则它们会在约${(V.TFS.compromiseWeek + 15) - V.week}周后如此。`);
				}
			} else if (V.TFS.schoolUpgrade === 1) {
				r.push(`无睾丸扶她，其成员现在将不显示可见睾丸，且顺从度提高。`);
			} else {
				r.push(`扶她蛋蛋，其成员现在会以极其巨大的睾丸和增强的性欲出现。`);
			}
			r.push(`As a major`);
			if (V.PC.title === 0) {
				r.push(`benefactrix`);
			} else {
				r.push(`benefactor`);
			}
			r.push(`关于该机构，你还能在它们上面享受折扣。`);
		}
		App.UI.DOM.appendNewElement("p", el, r.join(" "), "scene-intro");
		App.UI.DOM.appendNewElement("p", el, `姐妹们会通过视频通话，让一名被选中卖为奴隶的成员接受检查。画面中是一个筋疲力尽的扶她，正熟睡着。无论姐妹们在将成员卖为奴隶前举行什么仪式，似乎都把她累坏了。背景中能听到模糊但明显带有性意味的声音；听起来附近正在举行一场参与者众多的群交。`);
	}
	const modifiers = [];
	modifiers.push({factor: -0.2, reason: "TFS base discount"});
	if (V.TFS.schoolSale !== 0) {
		modifiers.push({factor: -0.5, reason: "TFS sale"});
	} else if (V.TFS.schoolUpgrade !== 0) {
		modifiers.push({factor: -0.2, reason: "TFS endowment discount"});
	}
	el.append(
		App.Markets.purchaseFramework("TFS", {modifiers})
	);

	return el;
};
