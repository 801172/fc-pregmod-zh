// cSpell:ignore twinner

App.Desc.Player.pNotesBelly = function(PC = V.PC) {
	const r = [];
	const fertilityRefreshment = PC.refreshment.includes("fertility") ? 1 : 0;
	const {girlP} = getPronouns(PC).appendSuffix("P");
	const children = PC.pregType > 1 ? "children" : "child";


	if (PC.career === "servant") {
		if (PC.preg > 0) {
			if (PC.belly >= 120000) {
				r.push(`你不知道自己还能承受多少。你感觉好胀，你的孩子们从不安分。你发誓他们轮流折磨你可怜的膀胱。更糟的是，你的孕肚向前凸出，悬在`);
				if (V.showInches === 2) {
					r.push(`half-yard`);
				} else {
					r.push(`half-meter`);
				}
				r.push(`从你正面而来，并彻底击溃了你那些`);
				if (PC.dick !== 0) {
					r.push(`着装。偶尔，一个下位者能够击中你的前列腺几次，虽然你并不太在意，除非他们一直打下去，让你无法抑制自己的高潮。`);
				} else {
					r.push(`dress.`);
				}
			} else if (PC.belly >= 105000) {
				r.push(`你几乎已经无法正常活动了。你又大又重，哪怕是最简单的动作也需要付出极大的努力和思考才能完成。你那件土气的连衣裙也到了极限，而让你恼火的是，你的孩子们一刻也安静不下来，让你没法整理它。`);
			} else if (PC.belly >= 90000) {
				r.push(`You may have a`);
				if (fertilityRefreshment === 1) {
					r.push(`问题，但话说回来，你确实服用了那么多生育药，所以也不能说你不想要。`);
				} else {
					r.push(`问题。你服用了生育药物，但不该变得这么大。`);
				}
				r.push(`从你怀孕的进展来看，你怀的一定是${pregNumberName(PC.pregType, 2)}。你的主人总说他想要一个大家庭；可惜他不在这里看这一幕。你的裙子也开始变紧了，但眼下这远没那么值得担心。`);
			} else if (PC.belly >= 75000) {
				r.push(`你的肚子开始令人担忧了。你确实庞大得惊人，也很疲惫。不过好的一面是，你的裙子现在相当贴身。`);
			} else if (PC.belly >= 60000) {
				r.push(`你的新服装很好地容纳了你巨大的肚子，尽管它完全遮不住你的体型。谁都能看出你会生很多孩子。`);
			} else if (PC.belly >= 45000) {
				r.push(`你们俩看起来和感觉都无比巨大，你的肚子现在凸出得厉害。你在一家商店里找到了一件颇为土气的女仆装；它不是最好看的，但几乎能容纳任何肚子。`);
			} else if (PC.belly >= 30000) {
				r.push(`你觉得自己巨大无比；你看起来就像足月怀了`);
				if (PC.pregType === 2) {
					r.push(`双胞胎（你也是其中之一）。`);
				} else {
					r.push(`twins.`);
				}
				r.push(`你重新缝补过的裙子又一次绷到了极限。`);
			} else if (PC.belly >= 15000) {
				r.push(`你花时间把裙子改大了，以便即使肚子像足月孕妇一样大，也能看起来得体。`);
			} else if (PC.belly >= 14000) {
				r.push(`你的裙子已经撑到极限；再大一点就可能接缝处撕裂，不过你已故的主人确实确保他的${girlP}们即使怀着他的孩子、肚子完全圆起来时也穿得体面。`);
			} else if (PC.belly >= 12000) {
				r.push(`你巨大的肚子总是撞到东西；不过你已经习惯了，`);
				if (PC.counter.birthMaster >= 2) {
					r.push(`你的第一次怀孕怀了双胞胎！`);
				} else {
					r.push(`你已故的主人喜欢让你腰腹间戴着一个大假肚子。`);
				}
			} else if (PC.belly >= 10000) {
				r.push(`你巨大的孕肚带着很累，但你已经很擅长挺着圆滚滚的肚子四处走动。`);
			} else if (PC.belly >= 7000) {
				r.push(`你已经懒得把围裙系在身后了，好让裙子能自由地随着你日益变大的${children}伸展。`);
			} else if (PC.belly >= 5000) {
				r.push(`你的女仆装被装满胎儿的肚子衬托得更加圆润；这不仅很明显，而且还在拖慢你日常事务的进度。`);
			} else if (PC.belly >= 3000) {
				r.push(`你开始变得相当大了；你觉得所有目光都集中在你那孕育着孩子的腹部上。`);
			} else if (PC.belly >= 1500) {
				r.push(`你的肚子现在已经大到无法隐藏了。在你把围裙松开后，裙子又变得合身了。`);
			} else if (PC.belly >= 500) {
				r.push(`你的裙子紧紧贴着你的孕早期身形，不过它、你的围裙以及你过去的经验都很好地掩饰了这一点。`);
			} else if (PC.belly >= 250) {
				r.push(`你的围裙把连衣裙紧紧束在你臃肿的腰腹上。`);
			} else if (PC.belly >= 100) {
				r.push(`你的连衣裙和围裙在腰腹处感觉有些紧绷。`);
			}
			if (PC.preg >= 41) {
				r.push(`你的`);
				if (PC.pregType > 1) {
					r.push(`babies are`);
				} else {
					r.push(`baby is`);
				}
				r.push(`已过预产期，而你的主人已经不在这里安慰你疲惫的身体。你尽力而为，`);
				if (PC.pregSource === SID.FORMERMASTER) {
					r.push(`从你承袭已故主人的遗志这一认知中汲取力量。`);
				} else {
					r.push(`但内心深处，你为你的`);
					if (PC.pregType > 1) {
						r.push(`children aren't`);
					} else {
						r.push(`child isn't`);
					}
					r.push(`his.`);
				}
				if (PC.pregMood === 1) {
					r.push(`不过，多亏了你无微不至的母性关怀，你的奴隶们非常乐意为你竭尽全力。`);
				} else if (PC.pregMood === 2) {
					if (V.seeDicks !== 0) {
						r.push(`你的奴隶们，尤其是那些有阴茎的，`);
					} else {
						r.push(`Your slaves`);
					}
					r.push(`他们害怕被你看见，因为他们很清楚，当你试图填补已故主人留下的空缺时，他们将承受你身体的全部重量。`);
				}
			} else if (PC.preg >= 39) {
				r.push(`你的每一个行动都让你筋疲力尽，尽管你的奴隶完全有能力满足你的每一种欲望，你仍拒绝放慢履行职务的脚步。`);
				if (PC.pregMood === 1) {
					r.push(`不过你确实很感激他们的援助。`);
				} else if (PC.pregMood === 2) {
					r.push(`你的荷尔蒙几乎控制了你，让你要求奴隶随时准备取悦你。你渴望的阴道饥渴难耐，而你毫不在意。`);
					if (V.seeDicks !== 0) {
						r.push(`它所附着的东西`);
					} else {
						r.push(`如果它是由塑料制成的`);
					}
					r.push(`right now.`);
				}
			} else if (PC.preg >= 36) {
				r.push(`你的`);
				if (PC.pregType > 1) {
					r.push(`children happily kick`);
				} else {
					r.push(`child happily kicks`);
				}
				r.push(`在你的子宫里长大，每一次你的裙子外面都会显出小小的隆起。`);
				if (PC.pregMood === 1) {
					r.push(`尽管荷尔蒙可能让你变得苛刻又渴求，你还是竭尽全力对待你的奴隶，仿佛他们是你的亲生孩子。`);
				} else if (PC.pregMood === 2) {
					r.push(`你知道这不符合一个穹顶城市所有者的身份，但你以前的主人喜欢在你`);
					if (PC.counter.birthMaster > 0) {
						r.push(`怀了他的`);
						if (PC.counter.birthMaster > 1) {
							r.push(`children`);
						} else {
							r.push(`child`);
						}
					} else {
						r.push(`戴着一个大假肚子`);
					}
					r.push(`而你的身体怀念他的触碰。`);
				}
			} else if (PC.preg >= 32) {
				if (PC.pregMood === 1) {
					r.push(`你禁不住享受让奴隶在你腿上一边放松一边吮吸你的感觉。`);
				} else if (PC.pregMood === 2) {
					r.push(`你知道怀孕时如何做爱，因此你的奴隶们也会。`);
				}
			} else if (PC.preg >= 28) {
				if (PC.pregMood === 1) {
					r.push(`你发现自己时不时会溺爱你的奴隶。`);
				} else if (PC.pregMood === 2) {
					r.push(`近来你的性欲变得难以满足。`);
				}
			} else if (PC.preg === 22) {
				r.push(`这周发生了件令人吃惊的事；在享用一名奴隶时，你的肚脐凸了出来！`);
			} else if (PC.preg === 8 && PC.pregSource > 0) {
				const babyDaddy = asSlave(findFather(PC.pregSource));
				if (babyDaddy) {
					babyDaddy.counter.PCKnockedUp++;
				}
				if (hasSlave(PC.pregSource)) {
					const {him} = getPronouns(babyDaddy);
					r.push(`你的奴隶中流传着谣言，说你的肚子因怀了${babyDaddy.slaveName}的孩子而隆起。不过他们没说错`);
					if (babyDaddy.devotion > 20) {
						r.push(`${babyDaddy.slaveName}已经被摧毁得足够彻底，不会试图用它来对付你。事实上，它甚至可能让${him}更靠近你。`);
					} else {
						r.push(`你本希望它能对${babyDaddy.slaveName}隐瞒，以免这个叛逆的婊子用它来保持反抗。`);
					}
				}
			}
		}
	} else if (PC.career === "escort") {
		if (PC.preg > 0) {
			if (PC.belly >= 120000) {
				r.push(`你不知道自己还能承受多少。你感觉好胀，你的孩子们从不安分。你发誓他们轮流折磨你可怜的膀胱。更糟的是，你的孕肚向前凸出，悬在`);
				if (V.showInches === 2) {
					r.push(`half-yard`);
				} else {
					r.push(`half-meter`);
				}
				r.push(`从你正面而来，并已确立主导地位，成为你的支配性特质。`);
				if (PC.dick !== 0) {
					r.push(`偶尔有一个人会成功击中你的前列腺，虽然你并不太在意。当你肮脏地射精并让屁股们沾满精液时，这对生意来说是件好事。`);
				}
			} else if (PC.belly >= 105000) {
				r.push(`你几乎已经无法正常活动了。你又大又重，哪怕是最简单的动作也需要付出极大的努力和思考才能完成。你那怀孕的身体也让你的任何姿势都行不通，你几乎要从那套最暴露的衣服里撑出来了。`);
			} else if (PC.belly >= 90000) {
				if (fertilityRefreshment === 1) {
					r.push(`你也许是有问题，但话说回来，你确实服用了那么多生育药物，所以也不能说你并不想要。`);
				} else {
					r.push(`你可能遇到麻烦了。你知道自己服用了助孕药，但不该变得这么大！`);
				}
				r.push(`你抚摸着自己，心里估摸着大约有`);
				if (PC.skill.medicine >= 45) {
					if (PC.pregType === 8) {
						r.push(`eight babies`);
					} else if (PC.pregType === 7) {
						r.push(`seven babies`);
					} else {
						r.push(`six babies`);
					}
				} else {
					if (PC.pregType === 8) {
						r.push(`a dozen babies`);
					} else if (PC.pregType === 7) {
						r.push(`ten babies`);
					} else {
						r.push(`eight babies`);
					}
				}
				r.push(`in your belly.`);
			} else if (PC.belly >= 75000) {
				r.push(`你的肚子开始让你担忧。你确实已经巨大无比，而且对此相当厌倦。`);
				if (FutureSocieties.isActive('FSRepopulationFocus')) {
					r.push(`如今人们脑海里最后一件事就是和你发生性关系。`);
				}
			} else if (PC.belly >= 60000) {
				r.push(`挺着这么大的肚子让你觉得很性感，但确实很累人。大家也都能看出你会生很多孩子——这对生意是件好事，因为大家都知道你不戴套。`);
			} else if (PC.belly >= 45000) {
				r.push(`你看起来和感觉上都无比巨大，你的肚子现在凸出得那么多。你的策略奏效了！目光总是会锁定在你或你的孕肚上，但很快又会回到你涨奶的胸部上。`);
			} else if (PC.belly >= 30000) {
				r.push(`你觉得自己巨大无比；你看起来就像足月怀了`);
				if (PC.pregType === 2) {
					r.push(`双胞胎（你也是其中之一）。`);
				} else {
					r.push(`twins.`);
				}
				r.push(`你找出能衬托你身材的最暴露的服装；既然人们不会注意到你的其他资本，那他们最好也别注意到你的穿着。`);
			} else if (PC.belly >= 14000) {
				r.push(`你甚至不再试图表现得风骚了；你那已经发育成熟的圆润腹部已经完全抢走了你其他部位的风头。`);
			} else if (PC.belly >= 12000) {
				r.push(`你巨大的孕肚遮住了你的胯部。`);
			} else if (PC.belly >= 10000) {
				r.push(`你巨大的孕肚带起来很累人，而且开始把注意力从你的其他特征上引开。`);
			} else if (PC.belly >= 7000) {
				r.push(`你换上了更加暴露的衣服，来炫耀你隆起的大孕肚。`);
			} else if (PC.belly >= 5000) {
				r.push(`你的装束因你那充满婴儿的腹部而更加突出，主要是因为它增加了你那种荡妇的外表。尽管这确实影响了你的生意。`);
			} else if (PC.belly >= 3000) {
				r.push(`你那淫荡的短裤开始被你圆润的腹部遮住。`);
			} else if (PC.belly >= 1500) {
				r.push(`你下身的 slutty 底裤性感地贴合着你肿胀的腹部。`);
			} else if (PC.belly >= 500) {
				r.push(`你裸露的腹部隆起得足以暴露你日渐明显的怀孕。`);
			} else if (PC.belly >= 250) {
				r.push(`你裸露的腹部明显胀大。`);
			} else if (PC.belly >= 100) {
				r.push(`当你低头看时，不禁注意到自己的肚子微微凸出了一些。`);
			}
			if (PC.preg >= 41) {
				r.push(`你几乎没法把自己和已经过了预产期的${children}从床上弄起来；每个动作都很费劲，你老是撞到东西，而你的${children}就是平静不下来。`);
				if (PC.pregMood === 1) {
					r.push(`不过，多亏了你无微不至的温柔体贴，你的奴隶们非常乐意为你竭尽全力。`);
				} else if (PC.pregMood === 2) {
					if (V.seeDicks !== 0) {
						r.push(`你的奴隶们，尤其是那些有阴茎的，`);
					} else {
						r.push(`Your slaves`);
					}
					r.push(`非常害怕被您看见，因为他们很清楚，在您满足欲望时，他们将承受您身体的全部重量。`);
				}
			} else if (PC.preg >= 39) {
				r.push(`您的每一个动作都让您疲惫不堪，不过您的奴隶完全有能力满足您的每一个心血来潮。`);
				if (PC.pregMood === 1) {
					r.push(`即便在怀孕的最后阶段，你也确保侍奉你的奴隶受到如同你最喜欢的客户般的对待。`);
				} else if (PC.pregMood === 2) {
					r.push(`你的荷尔蒙几乎控制了你，让你要求奴隶随时准备取悦你。你渴望的阴道饥渴难耐，而你毫不在意。`);
					if (V.seeDicks !== 0) {
						r.push(`它所附着的东西`);
					} else {
						r.push(`如果它是由塑料制成的`);
					}
					r.push(`right now.`);
				}
			} else if (PC.preg >= 36) {
				r.push(`你渴望的 ${children} 的每一次踢动，都似乎要将你的胸部从挣扎的上衣中踢出来。`);
				if (PC.pregMood === 1) {
					r.push(`尽管你可能要求多又黏人，你还是竭尽所能地对待他们，仿佛他们是初来乍到的客人。`);
				} else if (PC.pregMood === 2) {
					r.push(`你知道这对生态建筑主人来说有失体面，但你比平时更需要一根鸡巴插进来。`);
				}
			} else if (PC.preg >= 32) {
				if (PC.pregMood === 1) {
					r.push(`当奴隶或客户坐在你腿上吮吸你时，你忍不住享受这份放松。`);
				} else if (PC.pregMood === 2) {
					r.push(`在性爱方面，你不会让怀孕妨碍自己; 你确保你的奴隶和客户都清楚地知道你对性了解得有多深。`);
				}
			} else if (PC.preg >= 28) {
				if (PC.pregMood === 1) {
					r.push(`你发现自己时不时会俏皮地逗弄你的奴隶。`);
				} else if (PC.pregMood === 2) {
					r.push(`近来你的性欲变得难以满足。`);
				}
			} else if (PC.preg === 22) {
				r.push(`这周发生了件令人吃惊的事；在享用一名奴隶时，你的肚脐凸了出来！`);
			} else if (PC.preg === PC.pregData.normalBirth / 8 && PC.pregSource > 0) {
				const babyDaddy = asSlave(findFather(PC.pregSource));
				/* Should be handled in prPregnancy ln46
				if (babyDaddy) {
					babyDaddy.counter.PCKnockedUp++;
				}
				*/
				if (hasSlave(PC.pregSource)) {
					const {him} = getPronouns(babyDaddy);
					r.push(`你的奴隶中流传着谣言，说你的肚子因怀了${babyDaddy.slaveName}的孩子而隆起。不过他们没说错`);
					if (babyDaddy.devotion > 20) {
						r.push(`${babyDaddy.slaveName}已经被摧毁得足够彻底，不会试图用它来对付你。事实上，它甚至可能让${him}更靠近你。`);
					} else {
						r.push(`你本希望它能对${babyDaddy.slaveName}隐瞒，以免这个叛逆的婊子用它来保持反抗。`);
					}
				}
			}
		}
	} else {
		if (PC.preg > 0) {
			if (PC.belly >= 120000) {
				r.push(`你不知道自己还能承受多少。你感觉好胀，你的孩子们从不安分。你发誓他们轮流折磨你可怜的膀胱。更糟的是，你的孕肚向前凸出，悬在`);
				if (V.showInches === 2) {
					r.push(`half-yard`);
				} else {
					r.push(`half-meter`);
				}
				r.push(`从你的正面，并已彻底击败你的孕妇装。`);
				if (PC.dick !== 0) {
					r.push(`偶尔，其中一个bottom能够击中你的前列腺，不过你并不太在意，除非他们持续攻击，让你无法抑制自己的高潮。在会议中，你最不想做的就是突然高潮并在衣服上射精。`);
				}
			} else if (PC.belly >= 105000) {
				r.push(`你已经几乎无法正常运转了。你变得如此庞大沉重，就连最简单的动作也需要付出巨大的努力并费心思考才能完成。你西装的扣子不断崩开，而且让你恼火的是，你的 ${children} 总是不肯保持不动，让你没法重新扣好。`);
			} else if (PC.belly >= 90000) {
				if (fertilityRefreshment === 1) {
					r.push(`你也许是有问题，但话说回来，你确实服用了那么多生育药物，所以也不能说你并不想要。`);
				} else {
					r.push(`你可能遇到了问题。你服用了促生育药物，但不该变得这么大。`);
				}
				r.push(`从你怀孕的进展来看，你怀的一定是${pregNumberName(PC.pregType, 2)}。你的服装也开始变紧了，但到了这个阶段这远没那么令人担心。`);
			} else if (PC.belly >= 75000) {
				r.push(`你的肚子开始令人担忧。你确实巨大无比，而且相当疲惫。更添压力的是，你的孕妇装凸显了你的孕态。`);
			} else if (PC.belly >= 60000) {
				r.push(`你的新服装很好地容纳了你巨大的肚子，尽管它完全遮不住你的体型。所有人都能看出你会生很多孩子，并据此评判你。`);
			} else if (PC.belly >= 45000) {
				r.push(`你们俩看起来和感觉上都大得惊人，你的肚子现在凸出得那么厉害。你的裁缝终于设法给你弄来了一套更大的孕妇装，中间还留有额外的余量，但你觉得它反而把注意力直接引到了你的孕肚上。`);
			} else if (PC.belly >= 30000) {
				r.push(`你觉得自己巨大无比；你看起来就像足月怀了`);
				if (PC.pregType === 2) {
					r.push(`双胞胎（你也是其中之一）。`);
				} else {
					r.push(`twins.`);
				}
				r.push(`穿着如此寒酸却挺着这么大的肚子，在公众眼中显得格外扎眼。`);
			} else if (PC.belly >= 15000) {
				r.push(`You don't even bother to try to cover your full-term sized pregnancy, opting to just let it hang out of your old clothing. Every action you take is exhausting; 不过你的奴隶们完全有能力满足你的每一个欲望。`);
			} else if (PC.belly >= 12000) {
				r.push(`你巨大的孕肚绷紧了孕妇装上的纽扣。`);
			} else if (PC.belly >= 10000) {
				r.push(`你巨大的孕肚带在身上很累人，而且已经开始撑大你的新衣服。`);
			} else if (PC.belly >= 7000) {
				r.push(`你已经改穿只能被称作正式孕妇装的衣物来遮盖怀孕的肚子。`);
			} else if (PC.belly >= 5000) {
				r.push(`你几乎遮不住自己装满宝宝的肚子；不仅显而易见，而且还妨碍了你的生意。`);
			} else if (PC.belly >= 3000) {
				r.push(`你的肚子开始变得相当大了；你觉得现在所有人都在盯着你的孕肚看。`);
			} else if (PC.belly >= 1500) {
				r.push(`你的肚子现在已经大到无法遮掩。你的上衣紧绷着，勉强盖住它。`);
			} else if (PC.belly >= 500) {
				r.push(`你的上衣紧紧贴着你早孕的腹部，不过你还是设法把它遮掩得足够好。`);
			} else if (PC.belly >= 250) {
				r.push(`你的上衣紧紧贴在鼓胀的腰腹上。`);
			} else if (PC.belly >= 100) {
				r.push(`你的上衣在腰部感觉异常紧绷。`);
			}
			if (PC.preg >= 41) {
				r.push(`你几乎无法把自己和已经超期的${children}从床上拖起来；每个动作都是苦差事，你总是撞到东西，而你的${children}就是平静不下来。`);
				if (PC.pregMood === 1) {
					r.push(`不过，多亏了你无微不至的母性关怀，你的奴隶们非常乐意为你竭尽全力。`);
				} else if (PC.pregMood === 2) {
					if (V.seeDicks !== 0) {
						r.push(`你的奴隶们，尤其是那些有阴茎的，`);
					} else {
						r.push(`Your slaves`);
					}
					r.push(`非常害怕被您看见，因为他们很清楚，在您满足欲望时，他们将承受您身体的全部重量。`);
				}
			} else if (PC.preg >= 39) {
				if (PC.pregMood === 1) {
					r.push(`即便在怀孕的最后阶段，你也确保侍奉你的奴隶受到如同你亲生子女般的对待。`);
				} else if (PC.pregMood === 2) {
					r.push(`你的荷尔蒙几乎控制了你，让你要求奴隶随时准备取悦你。你渴望的阴道饥渴难耐，而你毫不在意。`);
					if (V.seeDicks !== 0) {
						r.push(`它所附着的东西`);
					} else {
						r.push(`如果它是由塑料制成的`);
					}
					r.push(`right now.`);
				}
			} else if (PC.preg >= 36) {
				r.push(`你急切的 ${children} 每踢一下，都可能把你的扣子踢飞。`);
				if (PC.pregMood === 1) {
					r.push(`尽管你可能要求多又黏人，你还是竭尽所能地对待他们，仿佛他们是你的亲生孩子。`);
				} else if (PC.pregMood === 2) {
					r.push(`你知道这对生态建筑所有者来说有失体统，但你需要一根阴茎插入体内，而你不在乎来自哪里。`);
				}
			} else if (PC.preg >= 32) {
				if (PC.pregMood === 1) {
					r.push(`你禁不住享受让奴隶在你腿上一边放松一边吮吸你的感觉。`);
				} else if (PC.pregMood === 2) {
					r.push(`在性爱方面，你不会让怀孕妨碍自己; 你确保你的奴隶们学会新的体位来适应你庞大的身躯。`);
				}
			} else if (PC.preg >= 28) { // PC.preg > PC.pregData.normalBirth * .66
				if (PC.pregMood === 1) {
					r.push(`你发现自己时不时会溺爱你的奴隶。`);
				} else if (PC.pregMood === 2) {
					r.push(`近来你的性欲变得难以满足。`);
				}
			} else if (PC.preg === 22) {
				r.push(`这周发生了件令人吃惊的事；在享用一名奴隶时，你的肚脐凸了出来！`);
			} else if (PC.preg === 8 && PC.pregSource > 0) {
				const babyDaddy = asSlave(findFather(PC.pregSource));
				if (babyDaddy) {
					babyDaddy.counter.PCKnockedUp++;
				}
				if (hasSlave(PC.pregSource)) {
					const {him} = getPronouns(babyDaddy);
					r.push(`你的奴隶中流传着谣言，说你的肚子因怀了${babyDaddy.slaveName}的孩子而隆起。不过他们没说错`);
					if (babyDaddy.devotion > 20) {
						r.push(`${babyDaddy.slaveName}已经被摧毁得足够彻底，不会试图用它来对付你。事实上，它甚至可能让${him}更靠近你。`);
					} else {
						r.push(`你本希望它能对${babyDaddy.slaveName}隐瞒，以免这个叛逆的婊子用它来保持反抗。`);
					}
				}
			}
		}
	}

	return r.join(" ");
};
