App.Events.PEConcubineInterview = class PEConcubineInterview extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => !!S.Concubine
		];
	}

	actorPrerequisites() {
		return [
			[
				s => s.ID === S.Concubine.ID,
				canTalk,
				canHear
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const PC = V.PC;
		const {he, his, him, girl, He, His} = getPronouns(eventSlave);
		const {he: heP, his: hisP, him: himP, woman: womanP, He: HeP} = getPronouns(PC);
		const {say, title: Master} = getEnunciation(eventSlave);
		const lisps = SlaveStatsChecker.checkForLisp(eventSlave);
		const belly = bellyAdjective(eventSlave);
		const fluid = eventSlave.inflationType;
		const arcology = V.arcologies[0];

		App.Events.drawEventArt(node, eventSlave);

		let t = [];

		t.push(`你收到一封来自旧世界某个仍然繁荣的第一世界国家的一档热门线上脱口秀节目的官方通信。你的名声甚至已经传到旧世界，他们想采访 `, App.UI.DOM.slaveDescriptionDialog(eventSlave), `关于你。他们直言不讳地告诉你，你将无权查阅采访内容，也无法控制${he}会说出什么，而且他们会问出采访者认为最能引爆话题的任何问题。这或许能为你带来巨大的声誉提升，但同样也可能带来毁灭性的后果。`);

		App.Events.addParagraph(node, t);

		App.Events.addResponses(node, [
			new App.Events.Result("接受", accept),
			new App.Events.Result("拒绝", decline)
		]);

		function accept() {
			const frag = document.createDocumentFragment();
			let repSum = 0; // just tally here...we'll run the whole sum through repX in one go to avoid rep-scaling problems
			const rep = val => repSum += val;
			const speak = string => Spoken(eventSlave, string);

			t = [];

			t.push(`节目是现场直播的；你走到阳台上，通过大屏幕观看。这已经无法隐藏，许多市民都对你的名声产生了归属感：他们也将你的成功视为自己的成功，并希望看到 ${eventSlave.slaveName} 表现良好。节目介绍开始播放，介绍主持人，一位风度翩翩、身材瘦削的绅士，穿着无可挑剔，蓄着修剪整齐的灰白胡须。他回顾了你的身份，平等地提及你的成就和旧世界废奴主义者不可避免的批评，然后叫出了 ${eventSlave.slaveName} 的名字。`);

			App.Events.addParagraph(frag, t);

			t = [];

			t.push(`${He} `);
			if (eventSlave.bellyPreg > 1000000) {
				t.push(`勉强蹒跚着走出去，${hasAnyArms(eventSlave) ? ` arm${hasBothArms(eventSlave) ? `s` : ``} resting atop ${his} ${belly} belly,` : ``}`);
			} else if (eventSlave.bellyPreg > 750000) {
				t.push(`勉强蹒跚着走出去，${hasAnyArms(eventSlave) ? ` arm${hasBothArms(eventSlave) ? `s` : ``} 正努力抬起 ${his} ${belly}，腹部被塞得鼓鼓的，${he} 威胁性地抚摸着它，` : ``}`);
			} else if (eventSlave.bellyPreg > 600000) {
				t.push(`蹒跚着走出去，${hasAnyArms(eventSlave) ? ` arm${hasBothArms(eventSlave) ? `s` : ``} 抱着 ${his} ${belly}，肚子被塞得满满的，${he} 尽力地抱着，${he} 淫荡地抚摸着它的两侧，` : ``}`);
			} else if (eventSlave.bellyPreg > 450000) {
				t.push(`蹒跚着走出去，${hasAnyArms(eventSlave)
					? ` arm${hasBothArms(eventSlave) ? `s` : ``} 抱着 ${his} ${belly}，肚子被塞得满满的，${he} 淫荡地左右摇晃着它，`
					: `淫荡地左右摇晃${his}那被孩子塞得满满的肚子，`}`);
			} else if (eventSlave.bellyPreg > 300000) {
				t.push(`大步走出去，${hasAnyArms(eventSlave)
					? ` arm${hasBothArms(eventSlave) ? `s` : ``} 抱着 ${his} ${belly}，肚子被塞得满满的，${he} 淫荡地左右摇晃着它，`
					: `淫荡地左右摇晃${his}那被孩子塞得满满的肚子，`}`);
			} else if (eventSlave.bellyPreg > 150000) {
				t.push(`以夸张的步伐大步走出，刻意扭摆着 ${his} ${belly}, 肚子因塞满孩子而左右摇晃，`);
			} else if (eventSlave.belly > 150000) {
				t.push(`大步走出，${his}${belly}肚皮淫荡地左右摇摆，`);
			} else if (eventSlave.belly > 5000) {
				t.push(`大步走出，性感地左右摇摆着${his}圆滚滚的肚子，`);
			} else {
				t.push(`大步走出`);
			}
			if (App.Data.clothes.get(eventSlave.clothes).exposure >= 4) {
				t.push(`以壮观的裸体示人。这无疑是对旧世界价值观的冲击，但那份挑逗应该能抵消这一点。`);
			} else {
				t.push(`身着${eventSlave.clothes}，光彩夺目。`);
			}
			if (eventSlave.skill.entertainment > 60) {
				t.push(`${He}的<span class="green">优雅而性感，</span>，而且完全自在。`);

				rep(500);
			} else if (eventSlave.skill.entertainment < 30) {
				t.push(`${He}的<span class="red">笨拙而紧张，</span>，但${his}已尽力振作。`);

				rep(-100);
			} else {
				t.push(`${He}处理了 ${his} 入场相当得体，并掩饰了任何紧张。`);
			}
			if (eventSlave.geneticQuirks.neoteny === 2 && eventSlave.visualAge < V.minimumSlaveAge) {
				t.push(`"亲爱的，做这种事你是不是有点太年轻了？${V.minimumSlaveAge < 16 ? ` 我知道你来自的地方有些不一样，但不管怎样，你还只是个孩子！` : ``}"`);
				if (eventSlave.intelligence + eventSlave.intelligenceImplant > 50) {
					t.push(`${He} <span class="green">轻松地化解了这个问题.</span> ${speak(`"I'm really ${eventSlave.actualAge}. Most people would never consider a ${girl} 像我这样的基因状况，但亲爱的主人能够看穿它。"`)}`);

					rep(500);
				} else if (eventSlave.intelligence + eventSlave.intelligenceImplant > 15) {
					t.push(`${He} 设法把话题从 ${his} 明显未满年龄。 ${speak(`"I'm really ${eventSlave.actualAge}, believe it or not. Wouldn't you like to know my secret?"`)}`);
				} else {
					t.push(`${He} 完全没领会其中的暗示，并且 <span class="red">把事情说得比实际情况更糟。</span> ${speak(`"主人喜欢我现在的样子，所以我才'毕竟是我最喜欢的 ${hisP}，但我'm still ${eventSlave.actualAge}-years old."`)}`);

					rep(-100);
				}
			} else if (eventSlave.face > 95) {
				t.push(`"Oh my God," 主持人虔诚地惊呼。"Honey, <span class="green">you are gorgeous.</span>" 他转向镜头。"Isn't ${he}真漂亮？"`);

				rep(500);
			} else if (eventSlave.face < 10) {
				t.push(`对方明显没有任何回应; perhaps he was <span class="red">expecting ${him}为了更漂亮.</span>`);

				rep(-100);
			} else {
				t.push(`主持人敷衍地称赞了${him}的${his}美貌。`);
			}
			t.push(`他们坐在舒适的皮椅上，面试正式开始。`);

			App.Events.addParagraph(frag, t);

			t = [];

			t.push(`主人向${him}提出一些温和、不带评判性的问题，询问${his}的生活以及${he}是如何成为你的奴隶的。然后他问${him}："那么，${eventSlave.slaveName}。告诉我们关于${PlayerName()}的事情吧。"`);
			if (eventSlave.devotion > 95) {
				t.push(`<span class="green">毫不犹豫地，</span>${he} ${lisps ? `lisps` : `proclaims`}, "我爱 ${himP}. ${HeP}'s so ${PC.title !== 0 ? `handsome` : `pretty`}, and," ${he} manages to blush prettily, "${heP}对我真好。"`);

				rep(500);
			} else if (eventSlave.devotion < 60) {
				t.push(`${He} 挣扎了一瞬，然后说道 <span class="red">unconvincingly</span> that ${he} loves you.`);

				rep(-100);
			} else {
				t.push(`${He}很快恢复过来，回答说${he}爱你。`);
			}

			App.Events.addParagraph(frag, t);

			t = [];

			t.push(`主持人瞥了一眼镜头。 "Wow." He presses on. "但你是${hisP}奴隶，${eventSlave.slaveName}。${HeP}拥有你。这对你来说不难吗？"`);

			App.Events.addParagraph(frag, t);

			t = [];

			t.push(`${He} 摇晃 ${his} 头部。`);
			if (eventSlave.trust > 95) {
				t.push(`<span class="green">${He} responds confidently,</span> "我与 ${himP} 的生活与你在旧世界能见到的任何情形都大不相同。但我对 ${himP} 很满意，而且无论 ${himP} 是不是奴隶，我都没有更想与之相伴的人。"`);

				rep(500);
			} else if (eventSlave.trust < 60) {
				t.push(`${He}解释说像你这样的人并不难信任，但这种<span class="red">显得有些平淡。</span>`);

				rep(-100);
			} else {
				t.push(`${He} 诚恳地解释说像你这样的人并不难信任，并讲述了一些作为你的奴隶生活中较为平淡的细节。`);
			}
			if (eventSlave.belly > 1500) {
				t.push(`主持人把手放在${his}的肚子上，`);
				if (eventSlave.bellyPreg > 450000) {
					t.push(`因紧绷感与那种……的感觉而喘息 ${eventSlave.pregType > 1 ? `children` : `child`} 使他手下的皮肤鼓胀起来。`);
				} else if (eventSlave.bellyPreg > 100000) {
					t.push(`因回应般的一连串踢动而倒吸一口气。`);
				} else if (eventSlave.belly > 15000) {
					t.push(`好好地摸了摸它。`);
				} else if (eventSlave.belly > 5000) {
					t.push(`好好地拍了拍它。`);
				} else {
					t.push(`让它感觉很好。`);
				}
				t.push(`"我相信观众们现在都在想，" 他说道，轻拍着那坚实的隆起。 "这是${PlayerName()}的吗？"`);
				if (eventSlave.pregSource === SID.PC) {
					if (eventSlave.bellyPreg > 450000) {
						t.push(`${speak(`“当然是啊！”`)} ${he}自豪地宣称，${he} ${hasAnyArms(eventSlave) ? `用${his}手${hasBothArms(eventSlave) ? `s` : ``} across` : `伸展身体以炫耀`} ${his}颤动的群体。"全部${eventSlave.pregType}个！"`);
					} else if (eventSlave.bellyPreg > 100000) {
						t.push(`${speak(`“当然是啊！”`)} ${he}自豪地宣称，${he} ${hasAnyArms(eventSlave) ? `用${his}手${hasBothArms(eventSlave) ? `s` : ``} across` : `伸展身体以炫耀`} ${his} 腹部。 "全部${eventSlave.pregType}个！"`);
					} else if (eventSlave.bellyImplant > 1500) {
						t.push(speak(`"这是假的。不过挺难分辨的，对吧？"`));
					} else if (eventSlave.bellyPreg > 1500) {
						t.push(speak(`"当然 ${eventSlave.pregType > 1 ? `they are` : `it is`}!"`));
					} else if (eventSlave.bellyFluid > 100) {
						t.push(speak(`"不了。我身体里全是${fluid}。"`));
					} else if (eventSlave.bellyImplant > -1) {
						t.push(speak(`"这是假的。不过挺难分辨的，对吧？"`));
					} else {
						t.push(speak(`"当然 ${eventSlave.pregType > 1 ? `they are` : `it is`}!"`));
					}
				} else {
					t.push(speak(`"那只有我和我的${Master}才能看，" ${he} 逗弄着，吐出${his}舌头。`));
				}
			}
			if (eventSlave.broodmother === 2 && eventSlave.preg >= 36) {
				t.push(`${He}咕哝着挣扎着去${hasBothLegs(eventSlave) ? `spread ${his} legs` : `get into position`}. ${speak(`对不起，现在又有一个要出来了……`)} ${he} ${say}s，变得满脸通红。主人一时语塞，只能眼睁睁看着`);
				if (App.Data.clothes.get(eventSlave.clothes).exposure >= 4) {
					t.push(`一个孩子降生到这个世界，在屏幕上现场直播。`);
				} else {
					t.push(`一个孩子诞生在${his}`);

					switch (eventSlave.clothes) {
						case "a toga":
							t.push(`toga.`);
							break;
						case "a huipil":
							t.push(`huipil.`);
							break;
						case "a slutty qipao":
							t.push(`性感的旗袍。`);
							break;
						case "a penitent nuns habit":
							t.push(`habit.`);
							break;
						case "a slave robe":
						case "a ball gown":
							t.push(`gown.`);
							break;
						case "a comfortable bodysuit":
						case "a leotard":
							t.push(`bodysuit.`);
							break;
						case "a leotard":
							t.push(`leotard.`);
							break;
						case "a bunny girl outfit":
							t.push(`兔女郎装。`);
							break;
						case "a nice nurse outfit":
							t.push(`护士装。`);
							break;
						case "sexy nurse costume":
							t.push(`性感的护士装。`);
							break;
						case "a schoolgirl outfit":
							t.push(`校服。`);
							break;
						case "a hijab and abaya":
						case "a niqab and abaya":
							t.push(`abaya.`);
							break;
						case "a klan robe":
							t.push(`robe.`);
							break;
						case "a hijab and blouse":
							t.push(`skirt.`);
							break;
						case "a burqa":
							t.push(`burqa.`);
							break;
						case "a burkini":
							t.push(`burkini.`);
							break;
						case "a kimono":
							t.push(`kimono.`);
							break;
						case "a hanbok":
							t.push(`hanbok.`);
							break;
						case "a nice maid outfit":
							t.push(`女仆装。`);
							break;
						case "sexy maid costume":
							t.push(`单薄的女仆装。`);
							break;
						case "a gothic lolita dress":
						case "a dress":
						case "a long qipao":
						case "a maternity dress":
						case "a mini dress":
						case "a Santa dress":
						case "a dirndl":
						case "evening gown":
							t.push(`dress.`);
							break;
						case "a latex catsuit":
							t.push(`乳胶猫女装。`);
							break;
						case "a military uniform":
						case "a schutzstaffel uniform":
						case "a red army uniform":
						case "a mounty outfit":
						case "a police uniform":
						case "a confederate army uniform":
							t.push(`uniform.`);
							break;
						case "a slutty schutzstaffel uniform":
							t.push(`轻浮的制服。`);
							break;
						case "spats and a tank top":
							t.push(`spats.`);
							break;
						case "a monokini":
							t.push(`monokini.`);
							break;
						case "a cybersuit":
							t.push(`cybersuit.`);
							break;
						case "a tight Imperial bodysuit":
							t.push(`bodysuit.`);
							break;
						case "battlearmor":
							t.push(`armor.`);
							break;
						case "Imperial Plate":
							t.push(`重型盔甲。`);
							break;
						// case "skirt" //FIXME: skirts are not a thing apparently
						// 	t.push(`dress.`);
						// 	break;
						case "lederhosen":
							t.push(`shorts.`);
							break;
						case "a servant's dress":
							t.push(`多层百褶裙。`);
							break;
						case "a silly outfit":
							t.push(`thong.`);
							break;
						case "slave rags":
							t.push(`rags.`);
							break;
						// WIP - sort me!
						case "a superhero outfit":
						case "a streetwear outfit":
						case "a leather outfit":
						case "a tribal outfit":
						case "a tropical outfit":
						case "a valkyrie outfit":
						case "a coat and corset":
						case "a babydoll":
						case "a baroque dress":
						case "a country outfit":
						case "a cocktail dress":
						case "an ice queen outfit":
						case "a magical girl costume":
						case "a sundress":
						case "a red priestess outfit":
						case "an eastern european outfit":
						case "a wedding dress":
						case "an armored dress":
						case "a frilly bikini":
						case "a samba outfit":
						case "a cardigan":
						case "a turtleneck and miniskirt":
							t.push(`outfit.`);
							break;
						default:
							t.push(`${eventSlave.clothes}.`);
							break;
					}
				}
			}

			App.Events.addParagraph(frag, t);

			t = [];

			t.push(`采访继续进行，话题逐渐滑向色情领域。 ${eventSlave.slaveName} 爽快地作答，让所有观众得以一窥这个纵欲的奴隶社会。`);
			if (eventSlave.intelligence + eventSlave.intelligenceImplant > 15) {
				t.push(`${He}足够聪明，能<span class="green">震惊并挑逗</span>；回应了一个试探性的问题，即${he}今晚剩下的时间有什么安排，${he} ${say}s，${speak(`"Of course my ${Master} makes the plans. But I hope I can get back to the arcology early."`)} ${He}在${his}椅子上意味深长地挪动着。"我很期待今晚被操。"`);

				rep(500);
			} else {
				t.push(`${He}在${his}回答问题时相当直白，说得有点多；不过观众们倒是不介意。`);
			}
			t.push(`主持人猝不及防，惊讶地笑了，说他羡慕你。他问了一个暗示着${his}性偏好、却没有直接问起的问题${he}喜欢它。`);
			if (eventSlave.intelligence + eventSlave.intelligenceImplant + eventSlave.skill.entertainment > 130 && !eventSlave.tankBaby) {
				t.push(`${He}对旧世界有足够的了解，能够回答得不过分，并且<span class="green">微妙地暗示</span>到${he}有多么享受`);
				if (eventSlave.fetish === Fetish.SUBMISSIVE) {
					t.push(`在床上向你臣服。`);
				} else if (eventSlave.fetish === "cumslut") {
					if (!PC.dick) {
						t.push(`吃你。`);
					} else {
						t.push(`吸吮你。`);
					}
				} else if (eventSlave.fetish === "humiliation") {
					t.push(`你在公共场合炫耀${him}时的感觉。`);
				} else if (eventSlave.fetish === "buttslut") {
					t.push(`肛交。`);
				} else if (eventSlave.fetish === "boobs") {
					t.push(`任何涉及${his}乳房的事情。`);
				} else if (eventSlave.fetish === "sadist") {
					t.push(`每当你与……分享一个不情愿的奴隶时，它 ${him}.`);
				} else if (eventSlave.fetish === "masochist") {
					t.push(`一顿好的鞭打。`);
				} else if (eventSlave.fetish === "dom") {
					t.push(`与你分享一个顺从的奴隶。`);
				} else if (eventSlave.fetish === "pregnancy") {
					if (eventSlave.pregKnown) {
						t.push(`怀孕期间的性行为。`);
					} else if (eventSlave.vagina > 0) {
						t.push(`bareback.`);
					} else {
						t.push(`与你分享一个怀孕的奴隶。`);
					}
				} else if (eventSlave.energy > 95) {
					t.push(`性行为，无论是什么类型。`);
				} else {
					t.push(`传教士体位性爱。`);
				}

				rep(500);
			} else {
				t.push(`${His}回答暴露了如何${eventSlave.tankBaby ? `little ${he} knows` : `much ${he}'s forgotten`}关于旧世界：${he}通过描述以下内容让演播室观众略感震惊`);
				if (eventSlave.fetish === Fetish.SUBMISSIVE) {
					t.push(`当你握住它时感觉有多好 ${him} down and fuck ${him}`);
				} else if (eventSlave.fetish === "cumslut") {
					if (!PC.dick) {
						t.push(`吸吮你的阴茎有多有趣`);
					} else {
						t.push(`揉弄你的珍珠有多有趣`);
					}
				} else if (eventSlave.fetish === "humiliation") {
					t.push(`在公共场合被操有多刺激`);
				} else if (eventSlave.fetish === "buttslut") {
					t.push(`${he}有多喜欢被你撑开${his}肛环的感觉`);
				} else if (eventSlave.fetish === "boobs") {
					t.push(`${he}有多喜欢被拉扯${his}乳头`);
				} else if (eventSlave.fetish === "sadist") {
					t.push(`${he}有多喜欢和你一起猥亵其他奴隶`);
				} else if (eventSlave.fetish === "masochist") {
					t.push(`被强迫的感觉有多爽`);
				} else if (eventSlave.fetish === "dom") {
					t.push(`多少 ${he} 喜欢替你按住其他奴隶`);
				} else if (eventSlave.fetish === "pregnancy") {
					if (eventSlave.pregKnown || eventSlave.counter.births > 0) {
						t.push(`怀孕时做爱的感觉有多美妙`);
					} else if (eventSlave.vagina > 0) {
						t.push(`精液射进${him}体内有多舒服`);
					} else {
						t.push(`操怀孕奴隶有多好玩`);
					}
				} else if (eventSlave.energy > 95) {
					t.push(`${he}一周平均的性交次数`);
				} else {
					t.push(`${his} 与你共度的性生活`);
				}
				t.push(`用就事论事的语气说道。`);
			}

			App.Events.addParagraph(frag, t);

			if (eventSlave.intelligence + eventSlave.intelligenceImplant > 50) {
				t = [];

				t.push(`只因为你知道 ${him} 你如此善于察觉那冰冷算计的瞬间，在此之前 ${he} makes a <span class="green">完美的战术决策</span>，然后直接转向镜头。 "Whatever you want," ${he} ${say}s confidently, ${speak(`"你可以在像我这样的自由城市巨构建筑中找到它 ${Master}'。我住的地方，那里's`)}`);
				if (arcology.FSRestart > 0) {
					t.push(speak(`最有趣的人，`));
				}

				if (arcology.FSPaternalist > 0) {
					t.push(speak(`为每个人提供绝佳的机会，`));
				}

				if (arcology.FSAssetExpansionist > 0) {
					t.push(speak(`乳房大小如同沙滩球，`));
				}

				if (arcology.FSRepopulationFocus > 0) {
					t.push(speak(`许多大小不一的肚子，`));
				}

				if (!FutureSocieties.isActive('FSBodyPurist', arcology)) {
					t.push(speak(`华丽的纹身和穿孔，`));
				} else if (arcology.FSTransformationFetishist > 0) {
					t.push(speak(`每天都有新资产，`));
				}

				if (arcology.FSPastoralist > 0) {
					t.push(speak(`直接从乳头获取的牛奶，`));
				}

				if (arcology.FSPhysicalIdealist > 0) {
					t.push(speak(`最不可思议的抹了油的肌肉，`));
				} else if (arcology.FSHedonisticDecadence > 0) {
					t.push(speak(`最柔软、最慵懒的女孩，`));
				}

				if (arcology.FSRomanRevivalist > 0) {
					t.push(speak(`罗马再次归来，`));
				} else if (arcology.FSNeoImperialist > 0) {
					t.push(speak(`一个无愧于时代的新帝国，`));
				} else if (arcology.FSAztecRevivalist > 0) {
					t.push(speak(`血色帝国重生，`));
				} else if (arcology.FSEgyptianRevivalist > 0) {
					t.push(speak(`法老之国重获新生，`));
				} else if (arcology.FSAntebellumRevivalist > 0) {
					t.push(speak(`一个新的 Dixie 重生，`));
				}

				if (arcology.FSGenderRadicalist > 0) {
					t.push(speak(`有比你想象中更多的屁股可供操弄，`));
				} else if (arcology.FSGenderFundamentalist > 0) {
					t.push(speak(`有这么多阴道简直难以置信，`));
				}

				if (arcology.FSIntellectualDependency > 0) {
					t.push(speak(`渴望钻进你裤裆的奴隶，`));
				}

				if (arcology.FSSlaveProfessionalism > 0) {
					t.push(speak(`你可以与之交谈的奴隶，`));
				}

				if (arcology.FSPetiteAdmiration > 0) {
					t.push(speak(`在那里，即使是最矮的也能挺直腰板，`));
				} else if (arcology.FSStatuesqueGlorification > 0) {
					t.push(speak(`许多嘴在裆部高度，`));
				}

				if (arcology.FSChattelReligionist > 0) {
					t.push(speak(`充实而满足的性与精神生活，`));
				}

				if (arcology.FSDegradationist > 0) {
					t.push(speak(`这些妓女你只需按住就能使用。`));
				}

				if (arcology.FSSupremacist > 0) {
					t.push(speak(`${arcology.FSSupremacistRace} 权力，`));
				}

				if (arcology.FSSubjugationist > 0) {
					t.push(speak(`${arcology.FSSubjugationistRace} 名女孩来迎合你的每一个心血来潮，`));
				}

				t.push(speak(`穿着漂亮裙子的女孩，穿着细绳比基尼的女孩，还有好几年没穿过衣服的女孩，`));
				if (V.seeDicks !== 0) {
					t.push(speak(`拥有巨大阴茎的女孩，你可以肛交直到她们喷射大量精液，还有拥有柔软阴茎和没有睾丸的女孩。`));
				}

				if (V.seeDicks !== 0 && V.seeDicks !== 100) {
					t.push(speak(`有阴茎大小如阴蒂的女生，和有阴蒂大小如阴茎的女生，`));
				}

				if (V.seeDicks !== 100) {
					t.push(speak(`初次怀孕的年轻女孩，第十次怀孕的辣妈，`));
				}

				t.push(speak(`嘴唇，舌头，`));

				if (arcology.FSEgyptianRevivalistIncestPolicy === 1) {
					t.push(speak(`incest,`));
				}

				if (!FutureSocieties.isActive('FSSlimnessEnthusiast', arcology)) {
					t.push(speak(`巨乳和丰满的臀部，`));
				} else if (!FutureSocieties.isActive('FSAssetExpansionist', arcology)) {
					t.push(speak(`丰满的胸部和可爱的小屁股，`));
				}

				t.push(speak(`等等。我绝不会拿它换任何东西。"`), ` 主持人礼貌地重新掌控了自己的节目，但在他余下的提问中带着一种谨慎的敬意。`);

				rep(1500);

				App.Events.addParagraph(frag, t);

				if (PC.title === 0) {
					t = [];

					t.push(`${eventSlave.slaveName}甚至能<span class="green">得体地回应</span>一个关于你性别的刨根问底的问题。${He} ${lisps ? `lisps` : `explains`}, ${speak(`"You have to understand that all that nonsense about men and women means less to us in the Free Cities. My ${Master} is a successful and powerful ${womanP}.`)}`);
					if (!PC.dick) {
						t.push(`${speak(`我们只是对成功和权力给予恰如其分的关注。`)} ${He} quirks a corner of ${his} 嘴。 "我知道<em>我</em>做。"`);
					} else {
						t.push(`${He} quirks a corner of ${his} 嘴。 ${speak(`"还有 ${heP} has a <em>wonderful</em> 肉棒。"`)}`);
					}

					rep(500);

					App.Events.addParagraph(frag, t);
				}
			}

			t = [];

			t.push(`活动结束时，主持人`);
			if (repSum > 200) {
				t.push(`似乎<span class="green">印象深刻</span>，并真诚地说，`);
			} else if (repSum < 0) {
				t.push(`似乎<span class="red">不为所动</span>，并嘲讽地说，`);
			} else {
				t.push(`开玩笑地说，`);
			}
			t.push(`"亲爱的，能和你共度时光真是令人愉快。如果所有自由之城的${girl}都像你这样，我可能得考虑移民了。女士们先生们，晚安！"`);
			repX(repSum, "concubine", eventSlave);

			App.Events.addParagraph(frag, t);

			return frag;
		}

		function decline() {
			t = [];

			t.push(`你拒绝了。节目组的媒体代表表示理解。"如果我们以后还有空缺，我一定会联系你，"她说。"你知道吗，你挺有意思的。"`);

			return t;
		}
	}
};
