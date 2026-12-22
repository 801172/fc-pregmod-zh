// cSpell:ignore finalé, snes

/** Handles the case where this file loads before the primary pcBirthday file. */
App.Events.pcBirthday = App.Events.pcBirthday || {};

/**
 * Handles most of the descriptive rendering of the PC Birthday event.
 */
App.Events.pcBirthday.Desc = (function(bday) {
	/**
	 * Creates a DocumentFragment with optional content.
	 * @param {string|Element} content
	 */
	function fragment(content = null) {
		const frag = document.createDocumentFragment();
		if (content) { $(frag).append(content); }
		return frag;
	}

	return {
		/**
		 * Entry to the PC birthday scene.
		 * @param {App.Events.pcBirthday.EventData} data
		 */
		renderIntro: function(data) {
			switch (data.mood) {
				case "solemn":
					return this.renderMood_Solemn(data);
				default:
					return this.renderMood_Happy(data);
			}
		},
		/**
		 * Top-level scene selection for a "solemn" mood.
		 * @param {App.Events.pcBirthday.EventData} data
		 */
		renderMood_Solemn: function(data) {
			let html = `\n\t\t\t<p>\n\t\t\t\t治理一座自由城市需要相当的坚毅。这是永不停歇的工作，往往得不到感谢，而在最糟糕的时候——压力大得可怕。\n\t\t\t\t今天早晨，你站在阳台上，眺望着四周的${App.Events.pcBirthday.scapeType(V.terrain)}，不禁回想这一年来那些艰难的\n\t\t\t\t决断与令人谦卑的结果。然而你依然坚定果决。这座生态建筑，即便不是整个世界，仍由你塑造。\n\t\t\t</p>\n\t\t\t<p>\n\t\t\t\t你走进屋内，${V.assistant.name}拿着写字板，笔抵在上面，仿佛${data.assistPN.she}真写过什么东西似的。"生日快乐，"\n\t\t\t\t${data.assistPN.she}说道，试图保持公事公办的口吻，却让暖意包裹了${data.assistPN.his}话语。${data.assistPN.She}向你露出\n\t\t\t\t真诚的微笑。\n\t\t\t</p>`;

			const frag = fragment(html);

			App.Events.addResponses(
				frag,
				[
					new App.Events.Result("全神贯注、果断地处理商业事务", () => this.renderChoice_Business(data)),
					new App.Events.Result("找一个奴隶，度过一天轻松而裸露的时光", () => this.renderChoice_Relaxed_Assistant(data)),
					new App.Events.Result(`告诉 ${V.assistant.name} 做好准备：今天要举办一场派对！`, () => this.renderChoice_Party_Assistant(data))
				]
			);

			return frag;
		},
		/**
		 * Top-level scene selection for a "happy" mood (also default mood if the mood isn't supported).
		 * @param {App.Events.pcBirthday.EventData} data
		 */
		renderMood_Happy: function(data) {
			let html = '';

			if (data.planner) {
				html += `\n\t\t\t\t<p>\n\t\t\t\t\t你的顶层公寓里弥漫着一股俏皮的气氛，尽管你'我大多忽略了它，因为你'仍照常进行着日常事务。\n\t\t\t\t\t你的一些奴隶多了一丝笑容，语气也更显轻快，你的 ${data.planner.role} ${data.planner.slave.slaveName}'s evening reports,\n\t\t\t\t\tsome suspicious but inconsequential movements out the corner of your eye. Sometimes a mood drifts through ${V.arcologies[0].name} 人人都被它所着迷。\\n\\t\\t\\t\\t</p>\\n\\t\\t\\t\\t<p>\\n\\t\\t\\t\\t\\t今天早上，作为 `;

				if (V.PC.dick) {
					html += `在你周围张嘴`;
				} else {
					html += `舌头在你的阴道里`;
				}

				html += ` 向你问好，你会发现彩带和节日的闪亮装饰正从角落
					and crannies of your bedroom that you forgot were even there. The letters spelling <em>"HAPPY BIRTHDAY"</em>, 在你对面的墙上串挂着,
					explain the subdued giggling you sometimes heard behind your back. Seeing you are now awake and aware, ${data.planner.slave.slaveName} 悄悄靠近你的
					body, `;

				if (data.planner.slave.boobs > 100) {
					html += `${data.planner.pn.his} 裸露的乳头轻柔地滑过你的胸口。 `;
				} else if (data.planner.can.pen()) {
					html += `${data.planner.pn.his} 充血勃起的阴茎停靠在你的胯部。 `;
				}

				html += `${data.planner.pn.She} 带着 ${data.planner.pn.his} 嘴凑到你耳边，低声说出柔和而撩人的 <em>"Happy birthday, ${getWrittenTitle(data.planner.slave)}"</em>\n\t\t\t\t\t在你耳边，随后轻咬你的耳垂。\n\t\t\t\t</p>\n\t\t\t\t<p>\n\t\t\t\t\t${data.planner.pn.She} 坐起来。"So", ${data.planner.pn.she} 以一句简短却兴奋的啁啾声开场, "我不知道你今天会是什么心情。
					<em>So</em>... 我'你有两个选择。"
					</p>
					<p>
						你故作矜持，问她's serious.
					</p>
					<p>
						"嗯哼。如果你觉得自己特别大胆，而且" – ${data.planner.pn.she} 慢慢抚摸你的 ${App.Events.pcBirthday.pcGenitals()} – "要是心痒的话，倒是可以安排一点\\n\\t\\t\\t\\t\\t娱乐。算是某种社交活动吧。不过。要是你想休一天假，在床上\\n\\t\\t\\t\\t\\t待上一会儿……我也为此备好了娱乐活动。" 这一次 ${data.planner.pn.she} 慢慢抚摸 ${data.planner.pn.his}\n\t\t\t\t\t${data.planner.slave.vagina > -1 ? "pussy" : "cock"}.\n\n\t\t\t\t\t${data.planner.pn.She} 解释说如果你谢绝这次社交活动, ${data.planner.pn.she} 安排了你的一位生意伙伴代为出席你的\n\t\t\t\t\tstead; a favor to be repaid one day. And if you prefer to see what it's all about, there will be plenty of stiff-dicked attendees there to sate\n\t\t\t\t\t${data.planner.pn.her}, 所以没有理由觉得自己非得留在原地不可。\n\t\t\t\t</p>\n\t\t\t\t<p>\n\t\t\t\t\t"${properMaster()}会让${getPronouns(V.PC).his}如愿以偿。"\n\t\t\t\t</p>`;

				const frag = fragment(html);

				App.Events.addResponses(
					frag,
					[
						new App.Events.Result("看看这次活动上究竟会发生什么，或者谁会倒霉", () => this.renderChoice_Party_Planner(data)),
						new App.Events.Result("享用已放在你床上的礼物", () => this.renderChoice_Relaxed_Planner(data))
					]
				);

				return frag;
			} else {
				html += `
				<p>
					Running a Free City takes a certain fortitude. It's constant work, oftentimes thankless, and – in the best of times – remarkably rewarding.
					今天早上，当你站在阳台上，放眼望向 ${App.Events.pcBirthday.scapeType(V.terrain)} around you, you find
					yourself reflecting on a year of tough decisions and surprising outcomes. You remain stalwart and resolute: 这座生态建筑，即便不是整个世界，也
					yours to shape.
				</p>
				<p>
					You walk inside and ${V.assistant.name} 拿着写字板，笔抵在上面，仿佛 ${data.assistPN.she} ever wrote anything down. "Happy birthday!"\n\t\t\t\t\t${data.assistPN.she} 提议道，努力保持官方口吻，同时让一股暖意弥漫 ${data.assistPN.his} 词语。 ${data.assistPN.she}
				给</p>一个愉快的微笑。
				</p>`;

				const frag = fragment(html);

				App.Events.addResponses(
					frag,
					[
						new App.Events.Result("专注而坚定地处理你的商业事务", () => this.renderChoice_Business(data)),
						new App.Events.Result("找个奴隶，放松地裸体度过一天", () => this.renderChoice_Relaxed_Assistant(data)),
						new App.Events.Result(`告诉 ${V.assistant.name} 准备好：今天要举办一场派对！`, () => this.renderChoice_Party_Assistant(data))
					]
				);

				return frag;
			}
		},
		/**
		 * Context: PC decides on gettin'钱在你得到之前' honey.
		 * @param {App.Events.pcBirthday.EventData} data
		 */
		renderChoice_Business: function(data) {
			let html = `
			<p>
				生日有多种庆祝方式，而今天这个日子将以正面且自信地冲击你的商业利益来纪念！
				一旦你坐下来开始翻阅电子表格和市场报告, ${V.assistant.name} 注意到了你的干劲，并从你的能量中汲取动力。
				${data.assistPN.she} 以你翻阅的速度为你呈上图表和数据。`;

			if (V.assistant.personality) {
				html += `有一刻，你听到一声轻柔的低语，循声望去，只见一团玫瑰色的微光 ${data.assistPN.his}脸颊。`;
			} else {
				html += `${data.assistPN.she}评论了你的速度。"${properTitle()}，你今天似乎很坚定。我的电路正在努力地发热，试图跟上你的速度。"`;
			}

			html += `</p>`;

			if (V.assistant.personality) {
				html += `\n\t\t\t\t<p>\n\t\t\t\t\t你问你的虚拟助手这是否正在变成 ${data.assistPN.her} on.\n\t\t\t\t</p>\n\t\t\t\t<p>\n\t\t\t\t\t"不," ${data.assistPN.she} 低声说道， ${data.assistPN.his} 眼神有一瞬间躲闪开去。
				</p>
				<p>
					当你重新低头看向屏幕时，发现三名美丽而曲线玲珑的奴隶正彼此笨拙地纠缠成一堆享乐的肉山。 "...也许," you
				hear ${data.assistPN.her}澄清。\\n\\t\\t\\t\\t</p>\\n\\t\\t\\t\\t${this.renderChoice_Business_AssistantVideo(data)}\\n\\t\\t\\t\\t<p>\\n\\t\\t\\t\\t\\t你朝 ${V.assistant.name} 再次。"生日快乐， ${properTitle()}. I spent all week rendering it. Now let's make some money!"\n\t\t\t\t</p>`;
			} else {
				html += `\\n\\t\\t\\t\\t<p>\\n\\t\\t\\t\\t\\t你忍不住笑了。那不是不恰当的评论，但奇怪地富有同理心。也许 ${data.assistPN.she} is quietly running an emotion\n\t\t\t\t\tengine in the background. No matter; ${data.assistPN.she} 有空余的处理器周期。你掰开手指，重新投入工作。\\n\\t\\t\\t\\t</p>`;
			}

			html += `<p>\n\t\t\t\t第二天，随着数据的陆续进入，你对这些数字感到震惊。你转移的资金和交易的股票立刻显示出回报的迹象。\n\t\t\t\t对于这一周，你看到<span class="cash inc">由于你奇特的心情，获得了一笔不大不小的意外之财。</span>你已经准备好迎接成功的一年。\n\t\t\t</p>`;

			App.Events.pcBirthday.moneyAward();

			/* END */
			return html;
		},
		/**
		 * Helper function for a mini-scene.
		 * @param {App.Events.pcBirthday.EventData} data
		 */
		renderChoice_Business_AssistantVideo: function(data) {
			let slaveDescSing = "woman";
			let slaveDescPlural = "women";

			// once switch statements get involved, writing in SC no longer sounds fun
			switch (V.assistant.appearance) {
				case "loli":
				case "preggololi":
					slaveDescSing = "年轻女孩";
					slaveDescPlural = "年轻女孩们";
					break;
				case "fairy":
				case "pregnant fairy":
					slaveDescSing = "fairy";
					slaveDescPlural = "fairies";
					break;
				case "shemale":
					slaveDescSing = "shemale";
					slaveDescPlural = "shemales";
					break;
				case "imp":
				case "monstergirl":
				case "slimegirl":
					slaveDescSing = "monstergirl";
					slaveDescPlural = "monstergirls";
					break;
			}
			const genital1 = V.assistant.appearance === "shemale" ? "dick" : "cunt";
			const genital2 = V.assistant.appearance === "shemale" ? "cock" : "clit";

			let html =
			`<p>\n\t\t\t\t三名 ${slaveDescPlural} 彼此滑过对方的身体，浑身是汗，嘴喘着气吮吸着附近的任何皮肤，双手攻击着肿胀的 ${genital2}s,\n\t\t\t\t轻柔的呻吟与低吟，他们的胯部回应着侵略性的触碰。`;

			const market = V.assistant.market;

			if (market && market.relationship === "incestuous") {
				html += ` 仔细一看，你发现这三人 ${slaveDescPlural} 彼此有着惊人的相似之处。\n\t\t\t\t相同的发色，相同的眉毛，相同的鼻子。随着视频继续播放，你看到其中两人显然是双胞胎，而第三个人是更年轻的 ${data.marketPN.sister}。`;
			} else if (market && market.relationship === "nonconsensual") {
				html += ` 仔细一看，你意识到其中一人 ${slaveDescPlural} 并没有动得那么多。随着身体的移动和重新骑跨\n\t\t\t\t你注意到 ${data.marketPN.his} 的手腕和脚踝被皮革手铐束缚着，偶尔还能看到束缚他们的锁链。`;
			}

			html += ` 其中两个奴隶各自含住第三个的一只乳房，用嘴唇紧紧夹住乳头。\n\t\t\t\t两人各伸出一只手，探向第三个的 ${genital1}, 摩擦并用力抚摸。\n\t\t\t\t这效果对那个倒霉的 ${slaveDescSing} 只感到无休止的攻击 ${data.marketPN.his} ${genital1} 和乳房。\n\t\t\t\t${data.marketPN.His} 一声响亮的哀号脱口而出，臀部颤抖着发软 ${data.marketPN.his} 嘴。就在此时，${data.marketPN.his} 的一个同伴松开了 ${data.marketPN.his} 柔软的乳头，并将\n\t\t\t\t他们的嘴锁在一起，这两个 ${slaveDescPlural} 共享了一个与抚摸的手同样狂乱的吻 ${data.marketPN.his} ${genital2}。\n\t\t\t</p>`;
			return html;
		},
		/**
		 * Context: PC decides to relax during their birthday after given options basically presented by the assistant.
		 * @param {App.Events.pcBirthday.EventData} data
		 */
		renderChoice_Relaxed_Assistant: function(data) {
			let html = '';

			if (data.planner) {
				html += `\n\t\t\t\t<p>\n\t\t\t\t\t在感谢 ${V.assistant.name} 的 ${data.assistPN.his} 献礼后，你走出办公室，立刻被节日的陈列惊得一愣，\n\t\t\t\t\t五彩缤纷的颜色和形状。站在你面前并吹着派对号角的 ${data.planner.slave.slaveName} 穿着紧身而迷人的泰迪装。"惊喜！"\n\t\t\t\t</p>\n\t\t\t\t<p>\n\t\t\t\t\t你不知道 ${data.planner.pn.she} 是怎么做到的。肯定不是 ${data.planner.pn.his} 自己完成的，所以 ${data.planner.pn.she} 一定找了些帮手。没有任何\n\t\t\t\t\t迹象泄露了 ${data.planner.pn.his} 的计划。即使回想起来你也记不起有什么异常之处。而 ${data.planner.pn.she} 是怎么在昨晚和今天早上之间布置好这一切的，几乎是在一片寂静之中。..？你的 ${data.planner.role} 某种疯狂的\n\t\t\t\t\t${data.planner.slave.genes === "XY" ? "sorcerer" : "sorceress"}。\n\t\t\t\t</p>\n\t\t\t\t<p>\n\t\t\t\t\t${data.planner.pn.She} 扭动着身子凑到你身边，给了你一个勒得紧紧的拥抱。"生日快乐，${properMaster()}！" 没有时间回应，${data.planner.pn.his}\n\t\t\t\t\t舌头探入你的口中，并与你的舌头跳起舞来。你毫无办法；你的双臂缠绕住 ${data.planner.pn.his} 的身体，你用手抚摸\n\t\t\t\t\t${data.planner.pn.his} 的背部。\n\t\t\t\t</p>`;
				if (V.assistant.personality) {
					html += `
					<p>
						你隐约听到 ${V.assistant.name} 在你身后。"啊。真可爱。"
					</p>`;
				}
				html += `\n\t\t\t\t<p>\n\t\t\t\t\t${data.planner.slave.slaveName} 打断这个吻，牵起你的手，领你走向一张桌子。 "那么，你今天想做什么？有什么特别的安排吗？"\n\t\t\t\t\t${data.planner.pn.She} 让开，好让你看到桌面。一个小蛋糕在那里， ${App.Events.pcBirthday.eyeColors()} 就像你的眼睛，带着一支迷人的小蜡烛
				burning upon it.
				</p>
				<p>
					你几乎忘记了你原本要做什么。整理思绪后，你告诉 ${data.planner.slave.slaveName} 你正在考虑度过\\n\\t\\t\\t\\t\\t顶层公寓里平静无忧的一天。\\n\\t\\t\\t\\t</p>\\n\\t\\t\\t\\t<p>\\n\\t\\t\\t\\t\\t"那" – ${data.planner.pn.she} 俏皮地戳了戳你的侧面 – "可以安排。" ${data.planner.pn.She} turns ${data.planner.pn.his} 看向蜡烛。\\n\\t\\t\\t\\t\\t"许下你的愿望！希望它能实现！"\\n\\t\\t\\t\\t</p>`;

				const frag = fragment(html);

				App.Events.addResponses(
					frag,
					[
						new App.Events.Result("闭上眼睛许个愿", () => {
							return `\n\t\t\t\t\t\t\t<p>\n\t\t\t\t\t\t\t\t你闭上双眼，深吸一口气，吹灭了摇曳的烛火。 ${data.planner.slave.slaveName}\n\t\t\t\t\t\t\t\t${V.assistant.personality ? V.assistant.name + " applaud" : "applauds"}.\n\t\t\t\t\t\t\t\tAs if using ${data.planner.pn.his} 新获得的巫术，你还没弄清发生了什么，就发现自己回到了雅致的卧室里。\\n\\t\\t\\t\\t\\t\\t\\t\\t柔和的橙色光芒闪烁着，将墙壁染上色彩，并在附近投下慵懒的阴影。精心挑选的香气在薄雾中弥漫，\\n\\t\\t\\t\\t\\t\\t\\t\\t从一堆香料棒中散发出来。你坐在床上，双腿向前，抱着 ${data.planner.slave.slaveName}. ${data.planner.pn.His}\\n\\t\\t\\t\\t\\t\\t\\t\\t背对着你， ${data.planner.pn.his} 舒适的毛绒睡衣在背后用优雅的白色蝴蝶结系着。你慢慢地解开第一个。\\n\\t\\t\\t\\t\\t\\t\\t</p>\\n\\t\\t\\t\\t\\t\\t\\t` + this.renderPlannerScene(data);
						})
					]
				);

				return frag;
			} else {
				/* TODO: (snes): add options, randomized? or fully randomize the slave? */

				html += `\\n\\t\\t\\t\\t<p>\\n\\t\\t\\t\\t\\t在感谢 ${V.assistant.name} 因为 ${data.assistPN.his} 为了纪念这个特别的日子，你走出办公室，走进电梯。在熙熙攘攘的
				拱城中漫步，将是唤醒你的感官、接触普通民众的绝佳方式 – 透过适当的安全防护层，的
				course – 也许还能窥见一段精彩的行动。
				</p>
				<p>
					作为一般规则，生日在自由城市中并不是重大的里程碑。这在一定程度上是因为外部世界的状态，也部分是因为太阳和月亮很少能被看到以感知时间的流逝。但日子仍然是日子，年份也是年份，而今天你走路时似乎更有精神了。你拥有一座他妈的 <em>超摩天大楼</em>。人们 <em>在这里生活和工作</em>。他们'此刻就在你周围，抓起面条，急匆匆奔向一
				factory, 或者带着衣服和玩具进出购物区。你的每一位市民都应该 <em>proud</em>${V.PC.dick ? "swallow your dick" : "suckle your clit"}.\n\t\t\t\t\tEspecially that one right there. Sitting on a bench with a phone in one hand and a fashionably chic, black jacket and dark skirt hugging their body.\n\t\t\t\t</p>\n\t\t\t\t<p>\n\t\t\t\t\tMost Free Citizens don't 与你进行直接的眼神接触，出于尊重和恐惧的混合。这个，认为她的手机是她\\n\\t\\t\\t\\t\\t方向的伪装's actually looking, has her eyes locked away from its screen and on you. Her lashes are long and dark; 她的肌肤呈现出诱人而柔和的棕褐色。\n\t\t\t\t</p>`;

				const frag = fragment(html);

				App.Events.addResponses(
					frag,
					[
						new App.Events.Result("走近长椅上的女孩", () => this.renderStrangerScene(data))
					]
				);

				return frag;
			}
		},
		/**
		 * Context: PC decides to have the assistant plan a party.
		 * @param {App.Events.pcBirthday.EventData} data
		 */
		renderChoice_Party_Assistant: function(data) {
			let html = `
			<p>
				${V.assistant.personality ? `"遵命，船长！"` : `"遵从你的意愿。"`}\n\t\t\t\t你的助手非常清楚你认为什么样的 ${V.arcologies[0].name} 聚会感到自豪。你把细节留给 ${data.assistPN.her}.\\n\\t\\t\\t</p>\\n\\t\\t\\t<p>\\n\\t\\t\\t\\t不久之后 ${V.assistant.name} 给你发了一条包含详情的信息。你所要做的就是到场， ${data.assistPN.she}说道。你站在衣柜前决定穿什么。</p>`;

			const after = `
			<p>
				那天晚上，你告诉自己，要为 ${V.assistant.name}, 就在你筋疲力尽、快要在一堆杂七杂八的
				奴隶。
			</p>`;

			const frag = fragment(html);
			frag.append(this.renderPartyScene(data, after));

			return frag;
		},
		/**
		 * Context: PC decides to relax with the party planner after they give options.
		 * @param {App.Events.pcBirthday.EventData} data
		 */
		renderChoice_Relaxed_Planner: function(data) {
			let html = `\n\t\t\t<p>\n\t\t\t\t你拉 ${data.planner.slave.slaveName} down beside you. 你问这场 ${data.planner.pn.she} 所说的堕落宴会将会发生什么。\n\t\t\t</p>\n\t\t\t<p>\n\t\t\t\t"没什么。你依然是贵宾。只是你……即将被卷入一桩时机不妙的大生意。" ${data.planner.pn.She}\n\t\t\t\twaves ${data.planner.pn.his} hand in dismissal. "我在那里有个奴隶，如果咱们没出现，他知道该怎么做。最坏的情况我们也至少不亏。最好的情况是你\\n\\t\\t\\t\\t还能剩下一两个可以兑现的人情。别再为这事担心了。" ${data.planner.pn.She} sits up and turns ${data.planner.pn.his} 返回给你。"担心\\n\\t\\t\\t\\t这个。"${data.planner.pn.She} 拉扯着几个系好的雅致白色蝴蝶结中的第一个 ${data.planner.pn.his} teddy together; ${data.planner.pn.she}解开它
				解开了一个，然后一言不发地示意你解开其余的。
			</p>`;

			html += this.renderPlannerScene(data);

			return html;
		},
		/**
		 * Context: PC decides to spend time with the party planner after given options by them.
		 * This can come about through at least two paths.
		 * @param {App.Events.pcBirthday.EventData} data
		 */
		renderChoice_Party_Planner: function(data) {
			let html = `\n\t\t\t<p>\n\t\t\t\t你告诉 ${data.planner.slave.slaveName}那 you can't imagine ${data.planner.pn.she} 筹办了某种以性癖为主题的晚会，以为你只会\n\t\t\t\t把它让给某个无名的贵族。\n\t\t\t</p>\n\t\t\t<p>\n\t\t\t\t${data.planner.pn.She} shrugs. "It would still be your party. You would have just... got held up in an unfortunate meeting." ${data.planner.pn.She}抓住你的
				手把你从床上拽了起来。 "C'mon. You gotta find something to wear. Or not wear!"
			</p>`;

			const after = `\n\t\t\t<p>\n\t\t\t\t那天晚上，你告诉自己，要为 ${data.planner.slave.slaveName}, 和划 ${data.planner.pn.his}的头发就在两人
				你在筋疲力尽中睡去，身边堆着形形色色的奴隶。
			</p>`;

			const frag = fragment(html);
			frag.append(this.renderPartyScene(data, after));

			return frag;
		},
		/**
		 * Context: entry to the planner scene.
		 * @param {App.Events.pcBirthday.EventData} data
		 */
		renderPlannerScene: function(data) {
			const pn = data.planner.pn;

			let html = `\n\t\t\t<p>\n\t\t\t\t${pn.She} 滑行 ${pn.herself} 更接近你， ${pn.his}丰满的臀部轻轻擦过你的 ${App.Events.pcBirthday.pcGenitals({adj:1})}. 你解开第二个蝴蝶结，轻轻松开缎带\n\t\t\t\t穿过加固的扣眼，俯身挑逗 ${pn.his} 用嘴唇亲吻脖子。 ${pn.She}仿佛电击般的颤抖，随着他们进行
				contact with ${pn.his} 皮肤。你开始第三次拉弓。\\n\\t\\t\\t</p>\\n\\t\\t\\t<p>\\n\\t\\t\\t\\t泰迪很快松开了 ${pn.she} 不浪费时间将其套上 ${pn.his}拿起武器并把它扔到床边。拿起 ${pn.his} `;

			if (data.planner.slave.boobs < 400) {
				html += `娇小但充满热情`;
			} else if (data.planner.slave.boobs > 1000) {
				html += `异常地沉重`;
			} else {
				html += `美味地坚实`;
			}

			html += ` 双手握住双乳，拇指拂过便能察觉 ${pn.his} 专注的乳头，${pn.she} 会随时扑上来，如果 ${pn.she} 不在的话\n\t\t\t\t让你掌控节奏。 ${pn.She} 摆动着 ${pn.his} 臀部来挑逗你的 ${App.Events.pcBirthday.pcGenitals()} 。 "生日 ${getPronouns(V.PC).boy} ，" ${pn.she} 轻声说道，"你知道我还为你准备了另一份礼物。" 你向自己承认，你也同样迫不及待地想打开它。\n\t\t\t</p>`;

			if (data.planner.slave.vagina > -1) {
				html += `\n\t\t\t\t<p>\n\t\t\t\t\t你灵巧地将 ${pn.her} 放在床上。你拉扯 ${pn.his} 的内裤，${pn.his} 的臀部立刻抬了起来。你将内裤脱下，注意到 ${pn.his} 阴部散发出的迷人香气与安神熏香混合在一起。\n\t\t\t\t</p>`;

				if (V.PC.dick) {
					html += this.renderPlannerScene_PCBones(data);
				} else if (data.planner.slave.dick) {
					html += this.renderPlannerScene_PCGetsBoned(data);
				} else {
					html += this.renderPlannerScene_Boneless(data);
				}
			} else {
				html += `\n\t\t\t\t<p>\n\t\t\t\t\t你灵巧地将 ${pn.her} 放在床上。你拉扯 ${pn.his} 的短裤，${pn.his} 的臀部立刻抬了起来。你将短裤脱下，注意到 ${pn.his} 阳具散发出的迷人气味与安神的熏香交融在一起。\n\t\t\t\t</p>`;

				if (V.PC.vagina > -1) {
					html += this.renderPlannerScene_PCGetsBoned(data);
				} else {
					html += this.renderPlannerScene_PCBonesDatAss(data);
				}
			}

			return html;
		},
		/**
		 * Context: variant of the planner scene; PC has a penis, planner has a vagina.
		 * @param {App.Events.pcBirthday.EventData} data
		 */
		renderPlannerScene_PCBones: function(data) {
			const pn = data.planner.pn;

			let html = `\n\t\t\t<p>\n\t\t\t\t你滑到 ${pn.her} 身上，享受着 ${pn.his} 皮肤与你阴茎摩擦的刺激。你从 ${pn.his} 的腹部吻到 ${pn.his} 的脖子，沿着 ${pn.his} 的乳房滑行，直到抵达那分开而丰满的 ${pn.his} 唇。${pn.his} 阴道散发出的温暖光芒让你的阴茎兴奋不已。${pn.His} 的骨盆向上顶着你，恳求你进入 ${pn.her} 。你一把 ${pn.his} 手，将它带到你雄健的阴茎上，然后\n\t\t\t\t握住 ${pn.his} 的手指。你眼中发出一个无声的信号，${pn.she} 正引导着你的龟头进入那润滑的双唇之间 ${pn.his} 小穴。 `;

			if (data.planner.slave.vagina === 0) {
				html += `你开始向${pn.her}发起进攻。${pn.his}眼中闪过一丝开始的迹象，一种犹豫。但片刻后，${pn.his}的身体僵硬而静止，随后${pn.she}放松了。尽管在与${pn.her}在缠绵的激情中你早已忘却，但此刻你意识到，你已经将这一天献给了另一个意义非凡的时刻。<span class="virginity loss">${data.planner.slave.slaveName}躺在你身下，不再是处女了。</span>
					感受到你自己的犹豫，${pn.his}双手紧紧抓住你的臀部，将你向下压入${pn.her}。在柔和而羞怯的低语中，${pn.she}在你耳边说："不要停下。"`;
				App.Events.pcBirthday.takeVirginity(data.planner.slave);
			}

			html += `${data.planner.slave.slaveName} 紧紧收缩着 ${pn.his} 阴道，紧紧包裹并托住你的长度，轻轻一挺，你便完全
				inside ${pn.her}, 软绵绵的 ${pn.his} 阴唇轻贴着你的胯部肌肤。
			</p>
			<p>
				你摩擦着你漂亮的 ${data.planner.role}. 许多短促而有意识的推入激发了你敏感部位的敏锐感觉。节奏从未
				中断。你和 ${pn.she} 彼此跟随对方的动作。 ${pn.She} brings ${pn.his} 双膝上举并托住 ${pn.his} 双腿悬在空中，你挺入 ${pn.her}.
				你将注意力集中在 ${pn.his} 不时揉弄着胸部，轻咬并吮吸着 ${pn.his} 可爱的乳头。
			</p>
			<p>
				节奏变得更强。很快，每一次推入， ${pn.she} 嘴里发出一声呻吟。 ${pn.She} 不再保留……的力量 ${pn.his} pussy muscles;
				${pn.she} 正紧紧箍住你，丝毫没有让你溜走的打算，并让 ${pn.her} 都感到无比的充实。 ${pn.His} 你的腿已被抓住
				并牢牢固定住。那沉重的 ${pn.his} 颈间的呼吸，以及……不稳地一挑 ${pn.his} 舌尖沿着你的耳廓
				证明了 ${pn.she} 被掠夺的 ${pn.his} 饥饿的通道， ${pn.she} 几乎无法协调 ${pn.his} 除了核心动作之外的
				身体。
			</p>
			<p>
				呻吟声变得清晰可闻，从轻微的呜咽逐渐变成绝望的求救声。 ${pn.She}'正在努力地
				用 ${pn.his} 髋部激烈地
				行动着。 ${pn.She}'ll be damned if ${pn.she} 在没有把你那即将决堤的每一滴精液都榨干的情况下就完事了。 ${pn.She}
				won't let go now; ${pn.his} limbs have such a vice grip on your pounding body that you'd have little chance to shake loose even if you wanted. The
				${pn.girl} 是狂野的。饥饿的。强烈的。扭动的。还有–
			</p>
			<p>
				被推向高潮，你释放出 ${pn.her}. 一声野兽般的低吼脱口而出 ${pn.his} 嘴唇上。 ${pn.She} 在你脚下颤抖，一系列
				冲击波和余震扩散至 ${pn.his} 框架。通过这个， ${data.planner.slave.slaveName} hasn't let go. ${pn.His} pussy swallows your
				semen – gulps it down like a parched nomad. As the bursts subside and your own body relaxes, ${pn.his}肌肉放松下来。然而，这并不重要。
				你害怕移动，生怕刺激到已经疲惫不堪的阴茎。你瘫倒在${pn.her}, and ${pn.she} 摩挲着 ${pn.his} 用鼻子蹭了蹭你的脖子
				随后温柔地吻了你一下。
			</p>
			<p>
				"生日快乐。"
			</p>`;

			/* END */
			return html;
		},
		/**
		 * Context: variant of the planner scene; PC has a vagina, planner has a vagina.
		 * @param {App.Events.pcBirthday.EventData} data
		 */
		renderPlannerScene_Boneless: function(data) {
			const pn = data.planner.pn;

			let html = `
			<p>
				你滑行到 ${pn.her}, enjoying the friction of ${pn.his} 皮肤贴着你的阴唇。你从 ${pn.his} 肚子吻到 ${pn.his} 颈部，
				滑过 ${pn.his} 乳房，直到你抵达那分开而丰满的 ${pn.his} 嘴唇。你那充满光辉的温暖的 ${pn.his} 阴道加热了你的
				大腿。 ${pn.His} 骨盆向上推着你，恳求你的抚摸和关注。你把手伸到你们身体之间，找到了
				在 ${pn.his} 双腿。 ${pn.His} 缝隙允许一根手指进入，你发现 ${pn.his} 专注的按钮沉浸在 ${pn.his} 汁液中。 ${pn.She}
				映照着你的动作，很快两根手指跨在你的阴蒂上，抚弄它，偶尔滑下到你迫不及待的
				canal. As you lie together, your bodies slowly swaying, you position your nipples to dance together and jostle each other.
				${data.planner.slave.slaveName}'的腿轻抚你的大腿和小腿。你们终于侧过身，更方便地探索彼此的's
				nethers.
			</p>
			<p>
				You grind and rub your pretty ${data.planner.role}. 许多短促而有意识的笔触激发了你敏感部位的敏锐感觉。节奏始终没有中断。你和 ${pn.she} 彼此跟随对方的动作。 ${pn.His}手指插入你等待的阴道，${pn.his}指尖轻轻擦拭着
				墙壁。你们时不时地互相注意对方的胸部，偶尔咬舐着乳头。
			</p>
			<p>
				节奏逐渐增强。很快，每一次推入，${pn.she} 嘴唇发出一声呻吟。在绝望中 ${pn.she} 抓住你的大腿，用力拉向那湿润的
				lips of ${pn.his} 她的阴户随后紧贴着它磨蹭。 ${pn.His} 自己的腿紧抵着你的胯部，摇摆着 ${pn.his} hips stimulates your sensitive
				clit. Your hand goes to ${pn.his} 胯部和 ${pn.hers} to yours; 揉捏、拉扯，恳求着增加双腿之间的压力与摩擦
				pussies. Your bodies swivel in offset synchronicity, two pistons churning to drive a heated engine. The heft of ${pn.his} 呼气在你颈后，以及那
				不稳定的闪烁的 ${pn.his} 沿着你耳廓舔舐的舌头证明着 ${pn.she} 被……的打磨深深迷住 ${pn.his} 肿胀的阴唇， ${pn.she}
				几乎无法协调 ${pn.his} 身体处于核心动作之外。
			</p>
			<p>
				呻吟声变得可闻，从轻微的呜咽逐渐变成绝望的求解放声。 ${pn.She}'s working ${pn.his} hips with fierce
				urgency. ${pn.She}'ll be damned if ${pn.she} 得到释放，却没有因为对阴蒂的猛攻而让你在狂喜中颤抖。 ${pn.She} 打破
				那节奏持续得足够久，刚好能抬起 ${pn.his} 身体向上，将腿 ${pn.she} 正在用整个身体从你身体的一侧蹭到另一侧。现在， ${pn.his} 阴户紧紧贴着你的，两处湿意直接交融，封住了私唇之吻。
				${data.planner.slave.slaveName} 挣扎 ${pn.his} 胯部向下紧紧压住你，节奏很快又回来了。 ${pn.His} hands absently grope and
				caress your body. ${pn.His} 抽送更用力地顶入你体内，可 ${pn.his} 小腹抵着你阴蒂的黏腻摩擦从未停歇。 ${pn.girl}
				是狂野的。而且饥饿。而且激烈。而且扭动。而且–
			</p>
			<p>
				达到高潮时，你们痉挛地彼此冲撞。一阵动物般的低吼逃脱出来${pn.his} 嘴唇上。 ${pn.She} trembles between your legs, a
				一连串冲击波与余震掠过 ${pn.his} frame. Through this, ${data.planner.slave.slaveName} hasn't let go. ${pn.His} 腿部夹住你
				紧紧地并 ${pn.his} 臂部将你的腿固定在 ${pn.her}. 随着阵阵冲击平息，你自己的身体也放松下来, ${pn.his}肌肉放松下来。然而，这并不重要。你害怕移动，生怕刺激到已经疲惫不堪的阴道。你们彼此倒下，${pn.she} nuzzles ${pn.his}
				把鼻子埋进你的脖颈，然后轻轻吻了你一下。
			</p>
			<p>
				"Happy birthday."
			</p>`;

			/* END */
			return html;
		},
		/**
		 * Context: variant of the planner scene; PC has a penis, planner has a penis.
		 * @param {App.Events.pcBirthday.EventData} data
		 */
		renderPlannerScene_PCBonesDatAss: function(data) {
			const pn = data.planner.pn;

			let html = `
			<p>
				You slither on top of ${pn.her}, enjoying the friction of ${pn.his} 皮肤，随着你的阴茎拖过。你亲吻着，从 ${pn.his} tummy to ${pn.his}
				脖子，从 ${pn.his} 乳房，直到你抵达那分开而丰满的 ${pn.his} lips. The radiant warmth of ${pn.his} 阴茎加热
				你的 groin。 ${pn.His} 骨盆向上顶向你，恳求你的触碰。 ${pn.She} 把你移到床的 ${pn.his} 一边，然后背对着你。
				${pn.She} keeps ${pn.his} 头转过来，目光与你的目光锁定。 ${pn.She} 向后伸手抓住你的手，把它引向你那雄壮的
				dick，并用你的手指环绕它。来自你眼睛的一个无声信号，而 ${pn.she} 正引导你的顶端进入那褶皱且涂了油的
				entrance of ${pn.his} 臀部。 ${pn.She} 松开手，相信你能完成任务。 ${data.planner.slave.slaveName} 放松了期待的肌肉
				${pn.his} 肛门，接受你阴茎的长度。温暖的深处的 ${pn.his} 肛门一阵抽搐，紧紧包裹并托住你的阴茎，并且
				轻轻一挺，你便完全进入其中 ${pn.her}, the soft pillows of ${pn.his}臀部轻贴着你的腰际。你将手臂横跨过
				${pn.his}侧边，轻柔地握住 ${pn.his}兴奋的阴茎。你的拇指沿着其顶端的轮廓滑动。
			</p>
			<p>
				你将身体压向你漂亮的 ${data.planner.role}. Many short, deliberate thrusts engage the sharp senses of your delicate parts. The syncopation never
				breaks. You and ${pn.she} 彼此跟随对方的动作。 ${pn.She}伸出手臂到 ${pn.her}的后方，然后滑入 ${pn.his}手滑到你的臀瓣上，紧紧
				它。每一次你向 ${pn.her}, 你的手便向下抚到 ${pn.his}茎根插入，而每次后退时你的手又滑回
				其顶端。
			</p>
			<p>
				节奏逐渐增强。很快，每一次插入， ${pn.she} 嘴里发出一声呻吟。 ${pn.She} 不再保留……的力量 ${pn.his} ass muscles;
				${pn.she} 正紧紧箍住你，丝毫没有让你溜走的打算，并让 ${pn.her}都未被填满。
				${pn.His}手紧紧抓住你，将你拉近，一边揉捏着你的屁股。那沉重的${pn.his} 喷在你颈间的气息，以及那不稳的轻颤
				of ${pn.his} 沿着你耳廓舔舐的舌头证明着 ${pn.she} 被掠夺的 ${pn.his}饥渴的通道足以${pn.she} can barely coordinate ${pn.his} 身体处于核心动作之外。
			</p>
			<p>
				呻吟声变得可闻，从轻微的呜咽逐渐变成绝望的求解放声。 ${pn.She}'s working ${pn.his} hips with fierce
				urgency. ${pn.She}'ll be damned if ${pn.she} 在没有把你那即将决堤的每一滴精液都榨干的情况下就完事了。 ${pn.His}
				胯部同你一样贪得无厌地挺动。 ${pn.She} 松开你的臀部，却探手向下将你的大腿拉过来 ${pn.his}臀部。${pn.She}向前滚动${pn.his}让你更有力地顶入${pn.She}吞噬的肛门。${pn.his}弓起${pn.her}背部，恳求你更加用力地抽插。那${pn.girl} 是
				狂野。并且饥饿。并且激烈。并且扭动。并且 –
			</p>
			<p>
				被推至高潮，你释放在 ${pn.her} and ${pn.she} 落在棉质床单上。一阵野兽般的低吼从口中发出 ${pn.his} 嘴唇上。 ${pn.She}
				在你身下颤抖，一连串的冲击波与余震荡漾过 ${pn.his} frame. Through this, ${data.planner.slave.slaveName} hasn't let
				离开。 ${pn.His} ass swallows your semen; gulps it down like a parched nomad. As the bursts subside and your own body relaxes, ${pn.his} 肌肉屈服了。
				然而，这并不重要。你害怕移动，生怕刺激到你精疲力尽的阴茎。你倒在 ${pn.her} 上面，把鼻子
				埋进 ${pn.his} 的脖子，然后给 ${pn.her} 一个温柔的吻。 ${pn.She} 回头对你微笑。
			</p>
			<p>
				"生日快乐。"
			</p>`;

			/* END */
			return html;
		},
		/**
		 * Context: a one-on-one branch in which the PC has a woo-woo and the slave has a pee-pee.
		 * @param {App.Events.pcBirthday.EventData} data
		 */
		renderPlannerScene_PCGetsBoned: function(data) {
			const pn = data.planner.pn;

			let html = `\n\t\t\t<p>\n\t\t\t\t你滑行在${pn.her}的身上，享受着${pn.his}大腿的摩擦，你的阴部滑过。你从${pn.his}的腹部吻到${pn.his}的脖子，\n\t\t\t\t滑行穿过${pn.his}的乳房，直到抵达那分开而丰满的${pn.his}嘴唇。${pn.his}的阴茎散发出的温暖光芒刺激着你的阴道。\n\t\t\t\t${pn.His}的骨盆向上推挤着你，恳求进入你体内。你调皮地将${pn.her}翻转过来，交换位置，直到${pn.she}俯身在你身上。你\n\t\t\t\t伸手抚摸${pn.his}健壮的阴茎，手指紧紧地缠绕着它。一个来自${pn.his}眼睛的无声信号，你便引导着${pn.his}的顶端滑入你湿润的\n\t\t\t\t阴道唇之间。你收紧阴道的肌肉，紧紧地包裹着${pn.his}的长度，轻轻一推，${pn.she}便完全进入你体内，柔软的阴唇肉垫亲吻着……${pn.his}的胯部。\n\t\t\t</p>\n\t\t\t<p>\n\t\t\t\t你摩擦着你漂亮的${data.planner.role}。许多短促而有意识的推挤，激发了你敏感部位的敏锐感觉。节奏从未中断。\n\t\t\t\t你与${pn.she}互相跟随对方的动作。你抬起膝盖，将双脚高高举起，${pn.she}推入你体内。你将注意力集中在\n\t\t\t\t${pn.his}不时揉捏着胸部，轻咬并吮吸着${pn.his}可爱的乳头。\n\t\t\t</p>\n\t\t\t<p>\n\t\t\t\t节奏变得更强。很快，每次推挤，${pn.she}嘴里都会发出一声呻吟。${pn.She}不再保留……的力量${pn.his}的腹肌；${pn.she}是\n\t\t\t\t粗暴地深插入你体内，毫无要放开的意图${pn.himself}滑出并让你空虚。你的双腿已经抓住了${pn.her}，并锁住了\n\t\t\t\t${pn.her}的位置。${pn.his}颈间的呼吸，以及……不稳地一挑${pn.his}沿着你耳廓舔舐的舌头证明着${pn.she}是\n\t\t\t\t被如此迷醉地用${pn.his}结实的阴茎，以至于${pn.she}几乎无法协调${pn.his}的身体处于核心动作之外。\n\t\t\t</p>\n\t\t\t<p>\n\t\t\t\t呻吟声变得可闻，从轻微的呜咽逐渐变成绝望的求解放声。${pn.She}正在用猛烈的急切推动${pn.his}的臀部。\n\t\t\t\t${pn.She}宁愿被诅咒，也不愿在没有用${pn.she}肿胀的工具刺激你体内每一个敏感点的情况下达到高潮。你不会放手；你的四肢\n\t\t\t\t紧紧地钳住${pn.his}猛烈的身体，以至于${pn.his}即使……也几乎没有机会摆脱${pn.she}想要的。${pn.she}是狂野的。而且饥饿的。而且\n\t\t\t\t强烈。而且扭动。而且——\n\t\t\t${pn.girl}\n\t\t\t</p>\n\t\t\t\t达到高潮，<p>在你体内释放。一种野性的咆哮从${pn.she}的嘴唇中逃脱。${pn.his}在你上方颤抖着，一阵阵冲击波和\n\t\t\t\t余波在${pn.She}的躯体上扩散。在这一切中，${pn.his}没有放手。${data.planner.slave.slaveName}坚硬的阴茎仍然留在你体内。当\n\t\t\t\t阵痛平息，你自己的身体也放松下来，${pn.His}的肌肉松弛了。然而，这并不重要。你害怕移动，担心会过度刺激你\n\t\t\t\t疲惫的阴道。${pn.his}倒在你身上，${pn.She}把鼻子埋进你的脖颈，然后轻轻吻了你一下。\n\t\t\t${pn.she}\n\t\t\t${pn.his}\n\t\t\t\t"生日快乐。"\n\t\t\t</p>\n\t\t\t<p>\n\t\t\t\t"生日快乐。"\n\t\t\t</p>`;

			/* END */
			return html;
		},
		/**
		 * Context: PC decides to party down; this may be set up by either the assistant or the party planner.
		 * @param {App.Events.pcBirthday.EventData} data
		 */
		renderPartyScene: function(data, afterParty = null) {
			const frag = fragment();

			App.Events.addResponses(
				frag,
				[
					new App.Events.Result("正式着装，展现一位有格调与权威的领导者", () => {
						data.attire = "formal";
						return `
						<p>你花了几分钟穿上合身时尚的三件套，再配上一条得体的领结。</p>
						` + this.renderPartyScene_Arrival(data) + afterParty;
					}),
					new App.Events.Result("Something fun and spunky; 你说要办派对，可不是说着玩的", () => {
						data.attire = "casual";
						return `\n\t\t\t\t\t\t<p>你找到了一个恰好能播出这场派对中你想要的内容的频道: 一个肮脏、令人愉快的派对。</p>\n\t\t\t\t\t\t` + this.renderPartyScene_Arrival(data) + afterParty;
					}),
					new App.Events.Result(`生日主角 ${getPronouns(V.PC).boy} 将穿上生日装`, () => {
						data.attire = "naked";
						return `\n\t\t\t\t\t\t<p>没有必要浪费时间 – 以及清洁费用 – 穿上那些反正马上就要再脱掉的衣服。</p>\n\t\t\t\t\t\t` + this.renderPartyScene_Arrival(data) + afterParty;
					}),
				]
			);

			return frag;
		},
		/**
		 * Context: PC chose their attire in the "选择服装" scene.
		 * @param {App.Events.pcBirthday.EventData} data
		 */
		renderPartyScene_Arrival: function(data) {
			let html = `
			<p>
				走近多功能会议室，你能听到 `;

			switch (data.attire) {
				case "formal":
					html += `一段柔和的古典乐编曲在等候人群的低语声上回荡。`;
					break;
				case "casual":
					html += `一组舞曲喧闹响亮的节拍，几乎盖过了里面人群兴奋的嘈杂声。`;
					break;
				case "naked":
					html += `一个当代歌单，节奏轻快但肤浅；非常适合人群热闹的活动（以及他们的身体），这些才是焦点，而不是\n\t\t\t\t\t<em>氛围</em>。`;
					break;
			}

			html += ` 你对 ${V.assistant.name} 的信任再次得到加强。\n\t\t\t</p>\n\t\t\t<p>\n\t\t\t\t你正要伸手推门，门却为你自动敞开。 "女士们先生们，" ${V.assistant.name} 通过扬声器系统宣布，"${V.arcologies[0].name} 的负责人，以及我们特别的寿星贵宾，<em>${V.PC.slaveName}</em>！"\n\t\t\t</p>\n\t\t\t<p>\n\t\t\t\t你走进去，受到一群兴奋的笑脸人群的掌声欢迎。商界领袖、军火商、奴隶贩子；这些都是你生态穹顶中必不可少的人物。其中四分之一的人已经让奴隶坐在他们腿上，正在吞咽他们的阴茎或舔拭他们的阴道。其余的人则在从滑过面前的托盘上拿取饮料或兴奋剂，并在寻找合适的奴隶来满足自己的欲望。未被占用的奴隶在房间中游荡，向宾客介绍自己和自己的身体。\n\t\t\t</p>\n\t\t\t<p>\n\t\t\t\t你花了几分钟时间与精英们攀谈，同时让自己也兴奋起来。你从那些未被认领的奴隶那里得到了额外的关注；\n\t\t\t\t几乎每时每刻都有一只不经意的手在抚摸你的 ${App.Events.pcBirthday.pcGenitals()}。你开始怀疑这场派对除了音乐和荡妇之外是否还有别的东西，但你还没来得及抱怨，灯光就暗了下来，一束聚光灯照向中央空荡荡的\n\t\t\t\t房间。两名奴隶推着一张皮革躺椅走进灯光中，另外两人则抓住你的手臂，带你过去。在前往的路上，你注意到一团雾气\n\t\t\t\t从巧妙隐藏的造雾机中翻涌而出，你觉得这有点过于戏剧化，但还是表示认可。 `;

			if (data.attire !== "naked") {
				html += `还没等你被示意坐下，你的衣服就被以一种精准的狂热从身上扒了下来，速度快得
				连高速公路上的维修站都会自愧不如。`;
			} else {
				html += `一阵纷乱的手在你赤裸的身体上快速抚过，同时有人邀请你坐下。`;
			}

			html += `
			</p>`;

			if (V.PC.dick) {
				html += this.renderPartyScene_PCBones(data);
			} else {
				html += this.renderPartyScene_PCGetsBoned(data);
			}

			App.Events.pcBirthday.partyAward(data);

			return html;
		},
		/**
		 * Context: variant of the party scene in which the PC has a penis.
		 * @param {App.Events.pcBirthday.EventData} data
		 */
		renderPartyScene_PCBones: function(data) {
			let html = `
			<p>
				Swaying her plump ass to the rhythm pulsing in the room, a first slave, with a dark and richly warm skin tone, sambas over to you. In repeated
				动作中，她朝一个方向向人群炫示臀部，转动身体 180&deg; 朝向你，又朝另一侧的人群扭动身体。
				Now in front of you, she brings her taut cheeks down on your dick, which is lying stiff but ready on your lap. She works the cleavage of her ass
				along its length, a mild oil giving a pleasant stride for each pump of her waist. She starts to move her hips in a circle and brings her booty far
				enough back that her warm cunt kisses your cock. She pulls her whole body onto your chair, setting her lower legs down in its seat, straddling your
				lap, and reaches behind her to grab your shaft. Lowering her body down, she passes your penis between her thighs. You still feel the juices of her
				pussy mingling with the oil now coating your dick. Now that you are held in the clenched triangle between her legs, she returns to her signature
				shake. The sway of her buttocks causes them to jiggle counter to the motions. The precise control of her abs keeps her waist moving in time while
				her upper body is almost perfectly locked in place. Her hands caress her tits and tweak her nipples while her thighs pump themselves along your
				肉棒。
			</p>
			<p>
				Her thigh muscles glide back and forth against you, and gently roll your dick against her pussy lips. Between short, quick, repetitive gyrations,
				she works long and forceful strokes into her routine, keeping the sensation on your dick fresh and exciting. The onlookers applaud to the rhythm of
				her dancing; on each clap you see her butt thrust back at you. You are tempted to clasp the firm semi-globes but are loathe to ruin her act. She
				is able to control the tempo of the applause by adjusting her own rhythm, and subtly accelerates both. With a beckoning finger, she pulls another
				slave from the crowd. This second slave is petite and pale, her dark hair held back in a tight bun. She brings her naked body up to meet the girl
				用大腿取悦着你，她的嘴唇从舞者的腹部一路向上移到她的嘴边，两人短暂地交换了唾液。
			</p>
			<p>
				Suddenly the smaller girl leaps and the first slave, an obvious partner now or in the past, lifts her upward with the assistance of momentum. This
				new girl hurdles over the darker one in your lap by momentarily planting hands on her shoulders. The oiled partner never takes her hands away from
				the gymnast'的身体，她很快就把双手固定在你躺椅的扶手上。这动作从未中断，如此迅速而夸张，以至于你't
				甚至没注意到夹着你阴茎的大腿抽离，而原本坐在你腿上的女人如今已被换成一个小巧而筋肉结实的女人，她的
				back is upside-down and facing you. The dancer now holds your cock upright and steady in her hand, however, as the lithe girl bends at her elbows,
				俯下身来，张开嘴，直到你整根阴茎滑过她的舌头，开始进入她的 ${canPenetrateThroat(V.PC) ? `throat` : `mouth`}. 她扭动着身体，\n\t\t\t\t将双腿朝你靠近，每条腿都从你头部的两侧滑过，直到你的鼻子贴在她阴唇上方那缕柔细的头发上。她的\n\t\t\t\t搭档则扭动着身体退入人群，他们一边鼓掌，一边直到她离开了朦胧的聚光灯。现在为你服务的姑娘则用口腔\n\t\t\t\t她控制着肌肉挤压你的阴茎，同时把阴户蹭到你脸上，直到你明白这是在把它献给你。\n\t\t\t\t你的双手本能地伸向她的胯部，开始舔弄这个柔韧的姑娘，把舌头探入她温热、多汁的阴唇褶皱里并四处搅动。\n\t\t\t\t她始终没有停止服侍你的阴茎，轻轻晃动着头部，让你的龟头在她喉咙入口处的软腭上摩擦。\n\t\t\t\t人群喜欢这幕景象，当她移动到一个新的位置时，他们安静下来，然后又鼓掌。他们看着隆起像一个缓慢的活塞沿着她的脖子移动。\n\t\t\t\t她不时把双臂完全伸直，将你的龟头退回到唇边，在那里挑逗并吮吸它，然后再把它放回去\n\t\t\t\tinside her mouth. Just from holding her, you can feel her vaginal muscles reacting to your attack on her clit.\n\t\t\t</p>\n\t\t\t<p>\n\t\t\t\t她将双腿紧紧压在你的头上，并将膝盖弯到椅子的头部上方。你感觉到她在你身上移动重量，同时\n\t\t\t\t将你坚硬的阴茎从她的口腔中抽出来。她用不可思议的腹部力量把自己卷曲起来，跨过你，张开双腿，让她的手有地方抓住你的肩膀，然后将她的体重压在你身上。她如此轻盈，以至于这几乎只是轻微的压力。她可以几乎完全伸展她的双腿。在一阵意外的能量爆发中，她围绕着你的头旋转，把你当作一个单杠； 她的脸在你面前停住，停留的时间刚好够她留下最后é 在你脸颊上的一吻，随后她便消失在身后的某处。\n\t\t\t</p>\n\t\t\t<p>\n\t\t\t\t然而，当她的身体消失在视野之外时，另外两个身体正在你的脚下等待。或者——你开始怀疑那究竟真的是两具，还是\n\t\t\t\tif your vision is doubling from a random pill you pulled off a tray and the mystical atmosphere provided by the fog. But no, it's soon clear that\n\t\t\t\tit'是你那两个红发双胞胎，她们一直在互相暖身，为迎接你做准备。与她们面前那个运动员形成鲜明而挑逗的对比，这两个女孩以丰满柔软的身体滑向你。她们亲吻你的乳头、锁骨、脸颊，最后两人共享你的舌头。你觉得自己似乎察觉到某种奇特的事情正在你周围发生，但's not yet clear what. A hand clasps your rod and jerks it\n\t\t\t\tgently. The gymnast did a tremendous job cleaning your dick of the oil and taste of the fat-bottomed dancer before her, but it remains lubricated\n\t\t\t\twith her saliva.\n\t\t\t</p>\n\t\t\t<p>\n\t\t\t\t双胞胎中的一位将她的身体压在你的身上，她的臀部紧贴着你的阴茎。她扭动着身体，再次用舌头刺激你的嘴巴，而她的姐姐则在吸吮她的乳房。站立的双胞胎则绕到你身后，站在你双腿之间。与此同时，压在你身上的那位姑娘抬起她的臀部，将你的阴茎尖端对准她的肛门。她放松下来，接着她的肛门欢迎你的阴茎进入她温暖的肛门。她小心翼翼地坐在你的身上； 随着每一寸没入，她的肌肉紧紧箍住你搏动的阴茎，直到它\n\t\t\t\tfully inside her. The other twin, meanwhile, is preparing for her own entry. The strange sensation you noticed previously is now clearly visible;\n\t\t\t\tthe girl'的肉质阴茎正对准她姐姐的嘴唇's pussy. They clasp their bodies together and, with a tender kiss, they are now joined at\n\t\t\t\tthe waist. You feel the hermaphroditic twin's member entering the canal neighboring your own tight enclosure.\n\t\t\t</p>\n\t\t\t<p>\n\t\t\t\t随后出现了一种缓慢的脉动。夹在你和她双胞胎爱人之间的女孩来回移动，享受着两根坚硬阴茎在她肛壁肌肉中的感觉。站立的那位双胞胎反向却互补的动作增强了这份感觉。\n\t\t\t\t${this.renderPartyScene_NoiseBlurb(data)}
			</p>
			<p>
				节奏加快了，坐在你腿上的丰满臀部将自己从你身上拉得更远，然后又更用力地压在你身上。她抓住你的手，将它们放在她丰满的乳房上，邀请你挤压并拉扯她的乳头。锤击她姐姐的双胞胎几乎没有控制自己乳房的能力，它们随着每一次推挤而摇晃、碰撞和颤动。站立的双胞胎的背部逐渐弯曲，使她下垂的乳房更靠近接受者姐姐的身体。她们彼此理解's 的节奏，无论是生理上还是心理上，她们都能感受到彼此正逐渐攀升至高潮。
				同样地，她们似乎能够与你克制着的抽送保持同步，并精心编排自己的动作，将你带向
				climax with them. The middle slave'光着屁股紧紧地抵着你，两个姐妹互相拉扯并紧紧抱住彼此's body close.
				你的双手从女孩的 双乳到她的腰间，并帮她稳住身体，贴在你酸胀的阴茎上。


			</p>


			<p>


				随着她果断而最后的挺动，她紧箍的肉道让体内的两根阴茎都释放出来。你用精液灌满她汗湿的屁股，
				她臀部的每一次后续挺动都挤出又一股。双胞胎互相把丰满的乳房喂给对方以示庆祝。两根阴茎都
				射空后，双胞胎分开身体，回到最初的位置：分列你两侧，舌头在你的和彼此的
				舌头上舞动's.
			</p>`;

			return html;
		},
		/**
		 * Context: variant of the party scene in which the PC has a vagina and no penis.
		 * @param {App.Events.pcBirthday.EventData} data
		 */
		renderPartyScene_PCGetsBoned: function(data) {
			let html = `\n\t\t\t<p>\n\t\t\t\t这把椅子似乎有特殊用途，前部向内凹陷，让你的臀部牢牢贴在边缘附近，但下方又有足够的支撑面\n\t\t\t\tyour legs to keep you from sliding off. You relax into the chair as a first slave, with a dark and richly warm skin tone, sways her plump ass to the\n\t\t\t\trhythm pulsing in the room and sambas over to you. In repeated sequence, she flourishes her butt for the crowd in one direction, pivots her body\n\t\t\t\t180&deg; toward you, and shimmies for the crowd on the other side. Now in front of you, she brings her taut cheeks down on your crotch, where your\n\t\t\t\tpussy lies moist and ready. She turns her body around, presenting an impossibly girthy dong standing at attention before her. She works the length of\n\t\t\t\ther shaft against your pussy lips, a mild oil giving a pleasant stride for each pump of her waist. She takes your legs and brings them together in\n\t\t\t\tfront of her. She presses your thighs tight together around her dick as she continues to grind its mass against the lips of your lubricated vulva.\n\t\t\t\tAn attendant slave – 把你带到椅子前的那两人之一 – 在一个有角度的垫子前放置着一个跳肚皮舞的奴隶，正操弄着\n\t\t\t\tyour thighs. She kneels upon it, finding a good posture to return to her signature shake. The sway of her buttocks causes them to jiggle counter to\n\t\t\t\tthe motions. The precise control of her abs keeps her waist moving in time while her upper body is almost perfectly locked in place. Her hands\n\t\t\t\t一边握住一边抚摸你的大腿，同时在你的双腿之间抽送着肉棒。\n\t\t\t</p>\n\t\t\t<p>\n\t\t\t\t在短促、快速、重复的磨蹭之间，她把悠长而有力的抽插融入节奏，让你屄上的感觉始终新鲜而\n\t\t\t\texciting. On long strokes she pulls her shaft back far enough for its tip to kiss your throbbing clit for just a moment until the length of the\n\t\t\t\tshaft grinds against it. The onlookers applaud to the rhythm of her dancing; on each clap you see her hips thrust back at you. She is able to\n\t\t\t\tcontrol the tempo of the applause by adjusting her own rhythm, and subtly accelerates both. With a beckoning finger, she pulls another slave from\n\t\t\t\tthe crowd. This second slave is petite, her dark hair held back in a tight bun. She brings her naked body up to meet the girl you are\n\t\t\t\t进行腿交的女孩，把嘴唇从舞者的小背一路移到她的后颈。\\n\\t\\t\\t</p>\\n\\t\\t\\t<p>\\n\\t\\t\\t\\t突然，较小的女孩跳了起来，第一个奴隶，显然是现在的或过去的搭档，借助动量将她向上托起。这个\\n\\t\\t\\t\\t新女孩在你面前的较暗女孩身上短暂地把手放在肩膀上，然后扭身越过她。油滑的搭档\\n\\t\\t\\t\\t几乎从不把手从体操运动员身上拿开's body, who has soon anchored her hands to the arms of your recliner. This motion, never broken, is so\n\t\t\t\tswift and dramatic that you'甚至没注意到你大腿间夹着的那根肉棒抽离，而刚才操你的女人已经换成了一具娇小精瘦的身体，她那小巧挺翘的奶子倒悬着正对着你。不过舞者现在把你的双腿分开，而那柔韧的女孩弯起手肘，俯下身，张开嘴，直到她嘟起的嘴唇封住你双腿间的开口。她扭动身体把腿伸向你，分别从你头的两侧滑过，直到你的鼻子贴在她阴户和肛门之间那条细嫩的皮肤上。她的搭档扭身退回人群，他们一路鼓掌直到她离开雾蒙蒙的聚光灯。现在伺候你的女孩调动她控制的所有口部肌肉来吮吸和挑逗你的阴户，她扭着屁股蹭向你的脸，直到你明白这是在献给你。你的手本能地伸向她的胯部，舔起这灵活的女孩，把舌头探进她温暖多汁的阴唇褶皱里搅动。她一刻也没停止侍弄你的阴阜，轻轻探弄你的阴道壁，嘴唇夹住你肿胀的阴蒂。人群爱死这景象，她换新姿势时屏息静气，随后鼓掌。光是抱着她，你就能感觉到你的阴蒂攻击让她的阴道肌肉起了反应。\\n\\t\\t\\t</p>\n\\t\\t\\t<p>\n\\t\\t\\t\\t她抬起头，像拧毛巾一样扭动身体，然后朝反方向拧回来。完成这套动作后，她已经把整个身体翻转过来，乳头朝天竖起。她双腿夹紧你的头，膝盖弯过椅背。你感觉到她正把重心压在你身上。她凭借惊人的腹肌力量蜷起身越过你，分开双腿让双手有地方撑住你的肩膀，然后把体重压在那里。她轻得几乎只让你感到一点压力。她's free to extend her legs almost fully outward. In an unexpected burst of energy, she twirls around your head as she uses\n\\t\\t\\t\\tyou like a pommel horse; 她的脸在你的脸前停下，停留的时间恰好够在你的脸颊上留下最后一吻，随后她便消失在身后的某处。\n\\t\\t\\t</p>\n\\t\\t\\t<p>\n\\t\\t\\t\\tAs her body launched out of sight, however, another two bodies were waiting at your feet. Or – 你开始怀疑那究竟真的是两具，还是\n\\t\\t\\t\\tif your vision is doubling from a random pill you pulled off a tray and the mystical atmosphere provided by the fog. But no, it's soon clear that\n\\t\\t\\t\\tit's two redhead twins who had been warming each other up to prepare themselves for you. In stark and provocative contrast to the athlete before\n\\t\\t\\t\\tthem, these girls slide upon you with full, soft bodies. They kiss your nipples, your collarbone, your cheeks, and finally share your tongue between\n\\t\\t\\t\\tyou. You believe you sense something peculiar happening around you, but it's not yet clear what. A hand clasps your vulva and strokes it gently.\n\\t\\t\\t</p>\n\\t\\t\\t<p>\n\\t\\t\\t\\tOne of the twins pulls her body atop of yours, a stiff limb pressed snugly against your waist. She returns to prodding your mouth with her tongue\n\\t\\t\\t\\tas her sister suckles at her own tits. The standing twin then walks around to position herself between your legs. Meanwhile, the girl atop you lifts\n\\t\\t\\t\\ther body and reaches down between your crotches. The strange sensation you noticed previously is now clear; the girl's meaty cock is\n\\t\\t\\t\\tpoised at the lips of your pussy. Moreover, her sister's 匹配的成员正压在她的屁股上。她引导着阴茎的尖端穿过你阴道的褶皱，用从你体内流出的湿润润滑它。她向前推进，带帽的末端在你阴道的欢迎墙壁中穿行。与此同时，站在她身后的双胞胎正在穿透她丰满的屁股，导致在你上面的奴隶弓起背部。\\n\\t\\t\\t\\t随着她的每一寸进入你体内，你的肌肉紧紧地缠绕着她勃起的阴茎，直到它完全地嵌入你体内。在你上面的双胞胎转身与她的姐姐温柔地吻在一起，现在她们在腰部以下也连接在一起了。你可以感受到站立的姐姐的二次动作's thrusts informing\n\\t\\t\\t\\t你体内那根阴茎的节奏。\n\\t\\t\\t</p>\n\\t\\t\\t<p>\n\\t\\t\\t\\tA slow pulsation follows. The girl sandwiched between you and her twin lover drifts back and forth, savoring the dual sensations of penetrating and\n\\t\\t\\t\\tbeing penetrated. The muscles around her anal walls clench and release. A counter but complementary motion from the upright twin augments the\n\\t\\t\\t\\tsensation. ${this.renderPartyScene_NoiseBlurb(data)}\n\\t\\t\\t</p>\n\\t\\t\\t<p>\n\\t\\t\\t\\tThe cadence grows faster as the unyielding phallus inside you pulls itself out farther and pushes into you harder. She clasps your hands around her\n\\t\\t\\t\\tbountiful breasts and invites you to squeeze them and pull at their nipples. She does the same in return. The twin hammering her sister from behind\n\\t\\t\\t\\thas little control over her own tits, which sway, jostle, and jiggle with every thrust. The arch of the standing twin'的背部缓慢地\\n\\t\\t\\t\\t向下移动，使她摇晃的胸部更接近接受的姐妹's body. They understand each other'的节奏与心灵本能地同频，\\n\\t\\t\\t\\t他们感受到彼此正攀向高潮。同样地，他们似乎也能与你克制的抽插同步，并编排好动作让你和他们一起达到高潮。中间的奴隶's 无毛的睾丸现在正猛烈地拍打着你，两姐妹同时\n\\t\\t\\t\\tpull in and hold each other'身体贴得更近。你的双手从女孩's 乳房垂到腰间，并帮忙扶稳她靠在你酸痛的阴部上。\n\\t\\t\\t</p>\n\\t\\t\\t<p>\n\\t\\t\\t\\tWith her decisive, final lunges, two gripping tunnels bring the pricks inside them to release. She fills your sweat-drenched cunt with her seed,\n\\t\\t\\t\tevery subsequent pump of her hips milking out another load. The twins celebrate by kissing and fondling each other's 鼓胀的双乳。两根阴茎都\\n\\t\\t\\t\\t射空后，双胞胎分开身体，回到最初的位置：分列你两侧，舌头在你的和彼此的\\n\\t\\t\\t\\t舌头上舞动's.\n\\t\\t\\t</p>`;

			return html;
		},
		/**
		 * Context: PC finds a tasty prey while taking a relaxing stroll through the arc.
		 * @param {App.Events.pcBirthday.EventData} data
		 */
		renderStrangerScene: function(data) {
			let html = `\n\t\t\t<p>\n\t\t\t\t真正吸引你的并不是眼神接触本身；它's the whole package. The jacket zipped down far enough to suggest there's nothing beneath but a\n\t\t\t\tbra for comfort. The dark and sheer stockings that run up under her knee-length skirt. You wonder if she came here with the first wave of settlers or has\n\t\t\t\tnewly immigrated. You consider asking ${V.assistant.name} 完整的来历，但本着生日惊喜的心意，你暂时 ${data.assistPN.her} 独自
				片刻。你走近长椅，坐在她旁边。
			</p>
			<p>
				你表现得若无其事。因为，好吧，这似乎是一件很酷的事情。你朝一名保安点头。你在手机上浏览一些股票信息。你靠后靠在椅背上，只是<em>吸收这天</em> 打了个——说实话，不太有说服力的——哈欠。
			</p>
			<p>
				"你有什么问题？"，她用假装泼辣的语气问你，而你能<em>听出</em>她一边眉毛高高挑起。 "你走路的样子就像你拥有这个地方。" 她的声音中带着明显的讽刺意味。
			</p>
			<p>
				你有效地忽略了这个暗示，依然保持神秘。
			</p>
			<p>
				"'S'你出现在公共区，还和一个平民坐在长椅上，有点奇怪。哪里's all your fuck-slaves?"
			</p>
			<p>
				你简短地告诉她，他们正在忙于做爱或被做爱。
			</p>
			<p>
				"Fair enough." 她把手机——她那个失败（还是成功？）的道具——收了起来。"There'关于你有很多传言，你知道的。我不't know how much you pay
				attention to that shit."你耸耸肩，邀请她一起分享几根。"你'有一根巨大的鸡巴。或者你've got no dong. Or sometimes two, but I think that one
				started as a joke that some people took too seriously. They say you'你是个杀手。冷血无情。任何人挡你的路……”她的手比划着枪，射出一发看不见的子弹，子弹穿过空气，带起一阵腥风，仿佛真的撕裂了什么。“他们说你亲自设计了那道弧线。他们说你从别人那里抢了过来。他们说你从你父亲那里偷了过来。他们说你几乎不知道什么是弧线，因为're fried out of your fucking mind most days. Like I said, they say a lot of shit."
			</p>
			<p>
				你问她她相信什么。 "Well you ain'现在累坏了。而且我不'不知道是你自己造的还是偷来的，但你有足够的脑子把它留住
				running. And." 在暂停期间，你从眼角瞥见她轻轻咬了一下嘴唇。`;

			if (V.PC.dick) {
				html += `Jury'关于你是否拥有巨大阴茎尚无定论。但我'm thinking you do.`;
			} else {
				html += `Jury'尚不确定你是否're missing a dong. But I'm hoping you are.`;
			}

			html += `"
				她用手掌轻轻擦过你的大腿内侧。
			</p>`;

			const frag = fragment(html);

			App.Events.addResponses(
				frag,
				[
					new App.Events.Result("给她一个弄明白的机会", () => {
						if (V.PC.dick) {
							return this.renderStrangerScene_PCBones(data);
						} else {
							return this.renderStrangerScene_PCGetsBoned(data);
						}
					}),
				]
			);

			return frag;
		},
		/**
		 * Context: variant of the stranger scene; PC has penis, stranger has vagina.
		 * @param {App.Events.pcBirthday.EventData} data
		 */
		renderStrangerScene_PCBones: function(data) {
			let html = `\n\t\t\t<p>\n\t\t\t\t她的手腕被绑在背后，她的嘴巴现在清楚地知道你的阴茎有多大。你坐在床边，她跪在你面前的地板上，头在你的腿间摇晃。你的手指穿过她柔软的黑发，握着她的头。她像吃棒棒糖一样舔舐着你的阴茎。她的裙子和长袜仍然穿着，但她的外套和内衣已经被丢弃了。她挺翘的C杯在胸前摇晃。你按住她的头，感觉你的阴茎抵住她的喉咙。你稍微松开一点，让她有时间适应。她调整好脖子，再次将你含入口中，这次你的阴茎更深地进入她的喉咙。她的吞咽肌肉紧紧地包裹着你的阴茎，刺激着它的顶端。你拉回她的头，开始用力地插入她的口中。她的嘴唇尽可能紧地包裹着你的阴茎，而她的舌头在下方脉动着、胡乱拍打。\n\t\t\t</p>\n\t\t\t<p>\n\t\t\t\t准备好探索更多你的奖品，你抓住她的手臂，将她翻转成俯卧姿势，放在床上。她的臀部向上翘起，因为她是个聪明（而且很兴奋）的女孩。她的裙子垂落在她的臀部后面，但这不是问题；你将它翻转到她的身体上。现在暴露出来的是她炭灰色的内裤，背面印着一个可爱的粉色兔子笑脸。它们被拉到她的膝盖处。她<em>疼痛</em>；从她不断向你靠近的臀部的不规则摇摆中可以明显看出她渴望着这个。你推动她的臀部向前，将她的双腿分开。你看到她阴唇的柔软内褶包裹着她凹槽顶部的坚挺阴蒂。你伸出舌头品尝。她试图将她的阴部蹭进你的脸，但你稳稳地抓住她的臀部。你的舌头滑过并环绕着那个按钮，然后沿着她的阴茎沟滑动。她的味道非常美妙；奶油般，略带咸味，介于甜和咸之间。它在你的舌头上非常和谐，你将舌头探入她阴道的深处。她将她的呻吟声闷在床垫里。\n\t\t\t</p>\n\t\t\t<p>\n\t\t\t\t你跪在她身后，用你的阴茎代替舌头继续探索。它与可怜的阴蒂搏斗，渴望摩擦，随着它从她凹槽的一端滑到另一端，变得润滑。她臀部外侧的嘴唇如此柔软和湿润，以至于你没有刻意尝试，你的阴茎顶端就落入了她的“金龟子陷阱”。这是一个完美的发展。你抓住她的臀部，深入她的阴道。你感受到她内部墙壁的柔软纹理和轮廓，它们挤压并吞噬着你的阴茎。你前后摇动她的臀部，稳定而有力，而她被绑住的手指努力地伸向你的皮肤。然后你抓住她的手臂，将它们当作支撑她身体的支点，将她的头从床上抬起，让她的臀部撞向你的胯间。\n\t\t\t</p>\n\t\t\t<p>\n\t\t\t\t随着你的节奏加快，你想要一个更坚实的框架来插入。你将她压平在床铺上，并决定她的手臂现在会成为障碍。你解开绑带的扣子，让她自由活动。你几乎没有浪费时间，将身体压在她身上，在床垫上形成了她身体的形状。你用力而深入地插入她紧致的年轻阴道，而她的手疯狂地试图在你的皮肤上找到支撑点。每当你的每一次推入深入她的阴道肌肉时，一股电流通过她的神经，她不断在感受她恋人的身体和避免自己可能爆炸之间挣扎。她似乎正在失去控制，因为一些粗哑而愉悦的声音从她的嘴唇中逃逸出来。\n\t\t\t</p>\n\t\t\t<p>\n\t\t\t\t你撤出，将那个黑暗的生物翻转过来。部分出于仁慈；部分是因为你想品尝她顶端那娇挺的粉红色花蕾。你揉捏并抚摸她的乳房，吸吮她突出的乳头。她终于将手掌放在你的背部，似乎沉浸在你身体的温暖中。你向上移动，亲吻女孩的嘴唇，并欣喜地发现她不得不将头埋入你的口中，再次进入她体内。你的双手锁在她的肩膀后面，继续疯狂地与这个女孩发生关系。你用阴茎的全部长度和粗度来刺激她可怜的阴蒂，而她——据你所知——可能会因为这种愉悦而真的死去。她的手指捏着你的屁股，滑到你的肩膀，其中一只手继续向上滑到你的头顶。她的阴道收缩、按摩、紧缩。你只能假设她来了，大概到现在已经来过好几次了，因为可以有“不可能还有比她所在更高的层级”了。\n\t\t\t</p>\n\t\t\t<p>\n\t\t\t\t你的思绪猛然回到那个女孩娇羞地坐在公共区域长凳上的情景，以及你如何想象那画面、那味道，还有她裙子下的气味，再次跳回到你周围的那些感觉。你猛地向前顶动臀部，保持不动；你的精液喷涌而出，聚集在她阴道深处。她优雅的手分别落在你的脸颊两侧，将你拉入一个深深的吻，而你继续用你的精液涂抹她的子宫。很快，你完全耗尽了精力，进入了一次恢复性的午睡。\n\t\t\t</p>\n\t\t\t<p>\n\t\t\t\t你醒来时，她的头正靠在你的胸口。她轻轻吻了一下。“又有关于你的谣言了。”\n\t\t\t</p>\n\t\t\t<p>\n\t\t\t\t出于好奇，你问那是什么。\n\t\t\t</p>\n\t\t\t<p>\n\t\t\t\t“今天就是您的生日。”\n\t\t\t</p>\n\t\t\t<p>\n\t\t\t\t你轻声笑了笑，但没有回应。\n\t\t\t</p>\n\t\t\t<p>\n\t\t\t\t“生日快乐。”\n\t\t\t</p>`;

			/* END */
			return html;
		},
		/**
		 * Context: variant of the stranger scene; PC has vagina, stranger has penis.
		 * @param {App.Events.pcBirthday.EventData} data
		 */
		renderStrangerScene_PCGetsBoned: function(data) {
			let html = `
			<p>
				她的手腕被绑在背后，只能无助地看着你将她的阴茎含入口中。你的手探索着她的身体，抚摸着她的乳房，它们舒适地躺在你手掌的挤压中。在你调情的过程中不久，你注意到她的裙子似乎有些异常地抬起。但似乎是在掩饰什么。现在她的裙子被撩起，外套和胸罩已经脱下。她坐在你的床沿上，长袜仍紧贴着她的小腿和大腿，她闭着眼睛，专注于你的舌头在她阴茎上的触感。<em>不要习惯这种感觉，</em>你心想，<em>这只是前奏。</em>你按摩着她的睾丸，同时用嘴唇抚摸她的阴茎。你将一根手指滑入双腿之间，一个滑腻的表面等待着它，决定继续前进。
			</p>
			<p>
				你将女孩推回床上，爬到上面。你的双腿交叉在她的身体上方，她的身体则靠在被束缚的手臂上。你用膝盖移动，直到越过她的头部。你向两边和后方看去。她漂亮的脸庞专注于你双腿之间的开口。太完美了，你决定。你将两者拉得更近，蹲下直到你的阴唇外侧肿胀部分紧贴在女孩的嘴边。一条舌头猛地扑向你肿胀的阴蒂，轻柔地围着它转圈，舔舐它，来回移动。她的嘴唇包裹住它，温柔地吸吮。你稍微用力地向下压，同时弓起背部，紧紧握住她被遗弃的阴茎。
				你和她玩着一场简单而未言明的游戏；她的舌头轻轻扫过你阴户的整条长度，而你则给了她一记对她
				shaft. 她一开始没有明白。她交替使用轻柔的舔舐、探索性的探查和吸吮的吻。只有在完全的阴蒂到阴毛滑动时，你才会抽动她的阴茎。随着她越来越渴望取悦你，也渴望被取悦，她终于解决了这个谜题。很快她从快速的轻抚转为全面的扫动，并且被迅速地抽动着她的阴茎，就像她用舌头快速地抚摸一样。
			</p>
			<p>
				你很高兴她赢得了你的游戏，但现在你想要一些东西进入你的体内。不仅仅是刺激你的外阴……而是深入且实在的东西，直抵最深处。你缓缓滑回她的身体，将她那坚挺的阴茎尖端对准她被唾液与分泌物混合覆盖的湿润唇瓣，那柔软的嘴唇因她的唾液而更加滑腻。她试图抬起身子，用她的嘴唇去触碰你皮肤的每一寸，但她无法挣脱，只能任由你掌控，她的喉咙因渴望而微微张开，仿佛在等待着什么。't succeed. In fact, you take a hand to her chest
				and hold her in place. With your other hand you ensure her engorged phallus enters you properly. By ${V.showInches === 2 ? "inches" : "centimeters"} you feel it slip deeper. Your\n\t\t\t\twalls convulse around it, involuntarily. Whenever she seems to speak, you put a finger to her lips. Always she stops speaking; on occasion\n\t\t\t\tshe suckles the fingertip. Now the base of her shaft passes through your inner labia, and she is fully inside you. You rock your clit\n\t\t\t\tagainst the manifest protrusion of her dick from her crotch. From barely any motion you slowly build your tempo. You give yourself time\n\t\t\t\tto explore the body beneath you. You watch its gentle curves and soft form. You pinch the pink buds topping her C-cups and twist playfully.\n\t\t\t\tShe is getting louder, louder than you would have expected from such a dark-clad young woman. She is inside you, deep and substantial, like\n\t\t\t\tyou desired. Her cock plunges inside you and fills the clasping walls of your pussy; 它的顶端深深撞击着敏感的a点\n\t\t\t\twithin you.\n\t\t\t</p>\n\t\t\t<p>\n\t\t\t\tThis was fun, and you enjoyed it, but you have hit a new plateau and need to reach the summit. You dismount the poor girl, sit upright,\n\t\t\t\tand quickly free her from her leather restraints. Her mouth moves to speak again but a look shuts her up. You lie back onto the bed and pull\n\t\t\t\ther atop you. Your aren't浪费任何时间，你确保她明白这一点。她站在你双腿之间，再次向你靠拢，\\n\\t\\t\\t\\t现在更容易深入。你把她的嘴带到你的乳房上，她顺从地吸吮着，持续不断地以你用手引导她臀部的节奏 fucking 你。\\n\t\t\t</p>\\n\t\t\t<p>\\n\t\t\t\\t你用双腿缠住她的腿，把她的嘴带到你的嘴唇上。她的 fuck 杆现在有完美的接触，自主地向你体内 pumping，\\n\t\t\t\\t你将她的身体紧紧搂在怀中，感受着乳房与乳房的接触，汗水滴落在汗水之上，裤子、叹息和她充满欲望的呻吟充满了卧室的空气。就像一个弹簧装置的陷阱，你被触发了，肌肉紧紧地包裹住那根粗壮的阴茎，并 <em>dare</em> 它逃走。唯一逃走的是她的精液，汩汩地流入你的体内。她的背部弓起，似乎像狼人对着满月一样发出呼喊。她用短促的冲刺猛烈地撞击着你的阴道，一阵余波穿过她的身体，又一股热流的精液被释放出来。你将她的头拉回到你的头上，热情地探索你的小 fuck 狼's mouth with your tongue. As the crescendo\n\t\t\t\t平息后，你们的身体恳求能有短短几分钟的喘息。\n\t\t\t</p>\n\t\t\t<p>\n\t\t\t\tYou wake with her head on your chest. She gives it a petite kiss. She moves to speak and expects you to quiet her, but you do not. "有关\\n\\t\\t\\t\\t你的另一个传闻。"\n\t\t\t</p>\n\t\t\t<p>\n\t\t\t\t出于好奇，你问那是什么。\n\t\t\t</p>\n\t\t\t<p>\n\t\t\t\t"今天就是您的生日。"\n\t\t\t</p>\n\t\t\t<p>\n\t\t\t\t你轻声笑了笑，但没有回应。\n\t\t\t</p>\n\t\t\t<p>\n\t\t\t\t"Happy birthday."\n\t\t\t</p>`;

			/* END */
			return html;
		},
		/**
		 * Renders a small blurb used in the party scene.
		 * @param {App.Events.pcBirthday.EventData} data
		 */
		renderPartyScene_NoiseBlurb(data) {
			if (data.attire === "casual") {
				return `灯光、烟雾和重低音音乐有效地将你与围观这场表演的喧闹人群隔开，但情欲的呻吟偶尔会冲破
				屏障，表明每个人都完全沉浸在生日氛围中。`;
			} else {
				return `灯光与雾气有效地将你与围观这场展示的乌合之众隔开，但淫靡的呻吟和有节奏的拍打声暴露了一个事实：
				很可能所有人都已完全沉浸在生日气氛中。`;
			}
		}
	};
})(App.Events.pcBirthday);
