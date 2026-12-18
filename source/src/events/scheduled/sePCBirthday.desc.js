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
				html += `
				<p>
					你的顶层公寓里弥漫着一股俏皮的气氛，尽管你'我大多忽略了它，因为你'仍照常进行着日常事务。
					你的一些奴隶多了一丝笑容，语气也更显轻快，你的 ${data.planner.role} ${data.planner.slave.slaveName}'s evening reports,
					some suspicious but inconsequential movements out the corner of your eye. Sometimes a mood drifts through ${V.arcologies[0].name} and everyone is
					enchanted by it.
				</p>
				<p>
					This morning, as a `;

				if (V.PC.dick) {
					html += `mouth around your cock`;
				} else {
					html += `tongue inside your cunt`;
				}

				html += ` 向你问好，你会发现彩带和节日的闪亮装饰正从角落
					and crannies of your bedroom that you forgot were even there. The letters spelling <em>"HAPPY BIRTHDAY"</em>, 在你对面的墙上串挂着,
					explain the subdued giggling you sometimes heard behind your back. Seeing you are now awake and aware, ${data.planner.slave.slaveName} prowls up your
					body, `;

				if (data.planner.slave.boobs > 100) {
					html += `${data.planner.pn.his} 裸露的乳头轻柔地滑过你的胸口。 `;
				} else if (data.planner.can.pen()) {
					html += `${data.planner.pn.his} 充血勃起的阴茎停靠在你的胯部。 `;
				}

				html += `${data.planner.pn.She} brings ${data.planner.pn.his} 嘴凑到你耳边，低声说出柔和而撩人的 <em>"Happy birthday, ${getWrittenTitle(data.planner.slave)}"</em>
					在你耳边，随后轻咬你的耳垂。
				</p>
				<p>
					${data.planner.pn.She} sits up. "So", ${data.planner.pn.she} 以一句简短却兴奋的啁啾声开场, "我不知道你今天会是什么心情。
					<em>So</em>... 我'你有两个选择。"\n\t\t\t\t</p>\n\t\t\t\t<p>\n\t\t\t\t\t你故作矜持，问她's serious.
				</p>
				<p>
					"嗯哼。如果你觉得自己特别大胆，而且" – ${data.planner.pn.she} strokes your ${App.Events.pcBirthday.pcGenitals()} – "要是心痒的话，倒是可以安排一点\n\t\t\t\t\t娱乐。算是某种社交活动吧。不过。要是你想休一天假，在床上\n\t\t\t\t\t待上一会儿……我也为此备好了娱乐活动。" 这一次 ${data.planner.pn.she} strokes ${data.planner.pn.his}
					${data.planner.slave.vagina > -1 ? "pussy" : "cock"}.

					${data.planner.pn.She} 解释说如果你谢绝这次社交活动, ${data.planner.pn.she} 安排了你的一位生意伙伴代为出席你的
					stead; a favor to be repaid one day. And if you prefer to see what it's all about, there will be plenty of stiff-dicked attendees there to sate
					${data.planner.pn.her}, 所以没有理由觉得自己非得留在原地不可。
				</p>
				<p>
					"${properMaster()}会让${getPronouns(V.PC).his}如愿以偿。"
				</p>`;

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
					You walk inside and ${V.assistant.name} 拿着写字板，笔抵在上面，仿佛 ${data.assistPN.she} ever wrote anything down. "Happy birthday!"
					${data.assistPN.she} 提议道，努力保持官方口吻，同时让一股暖意弥漫 ${data.assistPN.his} words. ${data.assistPN.she}
					gives you a pleasant smile.
				</p>`;

				const frag = fragment(html);

				App.Events.addResponses(
					frag,
					[
						new App.Events.Result("Engage in your business matters with focus and resolve", () => this.renderChoice_Business(data)),
						new App.Events.Result("Find a slave and spend the day relaxed and naked", () => this.renderChoice_Relaxed_Assistant(data)),
						new App.Events.Result(`Tell ${V.assistant.name} to get things ready: 今天要举办一场派对！`, () => this.renderChoice_Party_Assistant(data))
					]
				);

				return frag;
			}
		},
		/**
		 * Context: PC decides on gettin' money before get gettin' honey.
		 * @param {App.Events.pcBirthday.EventData} data
		 */
		renderChoice_Business: function(data) {
			let html = `
			<p>
				生日有多种庆祝方式，而今天这个日子将以正面且自信地冲击你的商业利益来纪念！
				一旦你坐下来开始翻阅电子表格和市场报告, ${V.assistant.name} 注意到了你的干劲，并从你的能量中汲取动力。
				${data.assistPN.she} 以你翻阅的速度为你呈上图表和数据。`;

			if (V.assistant.personality) {
				html += `有一刻，你听到一声轻柔的低语，循声望去，只见一团玫瑰色的微光 ${data.assistPN.his} cheeks.`;
			} else {
				html += `${data.assistPN.she} remarks on your speed. "${properTitle()}, you seem quite determined today. My circuits are radiating a very pleasant heat trying
				to keep up."`;
			}

			html += `</p>`;

			if (V.assistant.personality) {
				html += `
				<p>
					你问你的虚拟助手这是否正在变成 ${data.assistPN.her} on.
				</p>
				<p>
					"不," ${data.assistPN.she} says quietly, ${data.assistPN.his} 眼神有一瞬间躲闪开去。
				</p>
				<p>
					当你重新低头看向屏幕时，发现三名美丽而曲线玲珑的奴隶正彼此笨拙地纠缠成一堆享乐的肉山。 "...也许," you
					hear ${data.assistPN.her} clarify.
				</p>
				${this.renderChoice_Business_AssistantVideo(data)}
				<p>
					You look over at ${V.assistant.name} again. "Happy birthday, ${properTitle()}. I spent all week rendering it. Now let's make some money!"
				</p>`;
			} else {
				html += `
				<p>
					你可以'忍不住笑了。那不是't an inappropriate comment, but it was strangely empathetic. Maybe ${data.assistPN.she} is quietly running an emotion
					engine in the background. No matter; ${data.assistPN.she} has processor cycles to spare. You crack your knuckles and get back to work.
				</p>`;
			}

			html += `<p>
				The next day, as the figures come in, you are startled by the numbers. The funds you shifted and the stocks you traded show immediate signs of paying off.
				For the week, you see a <span class="cash inc">由于你奇特的心情，获得了一笔不大不小的意外之财。</span> 你已经准备好迎接成功的一年。
			</p>`;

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
					slaveDescSing = "young girl";
					slaveDescPlural = "young girls";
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
			`<p>
				The three ${slaveDescPlural} 彼此滑过对方的身体，浑身是汗，嘴喘着气吮吸着附近的任何皮肤，双手攻击着肿胀的 ${genital2}s,
				轻柔的呻吟与低吟，他们的胯部回应着侵略性的触碰。`;

			const market = V.assistant.market;

			if (market && market.relationship === "incestuous") {
				html += ` 仔细一看，你发现这三人 ${slaveDescPlural} 彼此有着惊人的相似之处。
				The same hair color, the same eyebrows, the same nose. As the clip goes on, you see that two are clearly twins and one is a younger ${data.marketPN.sister}.`;
			} else if (market && market.relationship === "nonconsensual") {
				html += ` 仔细一看，你意识到其中一人 ${slaveDescPlural} isn't moving about as much. As bodies shift and restraddle each other
				you notice leather cuffs binding ${data.marketPN.his} 手腕和脚踝，偶尔还能瞥见束缚着他们的锁链。`;
			}

			html += ` 其中两个奴隶各自含住第三个的一只乳房，用嘴唇紧紧夹住乳头。
				两人各伸出一只手，探向第三个的 ${genital1}, rubbing and stroking vigorously.
				这效果对那个倒霉的 ${slaveDescSing} 只感到对……的无休止攻击 ${data.marketPN.his} ${genital1} and tits.
				${data.marketPN.His} 一声响亮的哀号脱口而出，臀部颤抖着发软 ${data.marketPN.his} mouth. It's only then that one of ${data.marketPN.his} companions releases ${data.marketPN.his} tender nipple and locks
				their mouths together, the two ${slaveDescPlural} 共享一个与抚摸的手同样狂乱的吻 ${data.marketPN.his} ${genital2}.
			</p>`;
			return html;
		},
		/**
		 * Context: PC decides to relax during their birthday after given options basically presented by the assistant.
		 * @param {App.Events.pcBirthday.EventData} data
		 */
		renderChoice_Relaxed_Assistant: function(data) {
			let html = '';

			if (data.planner) {
				html += `
				<p>
					After thanking ${V.assistant.name} for ${data.assistPN.his} 献礼，你走出办公室，立刻被节日的陈列惊得一愣，
					colors and shapes. Standing before you and blowing a party horn, ${data.planner.slave.slaveName} 穿着紧身而迷人的泰迪装。 "Surprise!"
				</p>
				<p>
					You don't know how ${data.planner.pn.she} did it. Certainly not on ${data.planner.pn.his} own, so ${data.planner.pn.she} must have enlisted some helpers. Nothing
					betrayed ${data.planner.pn.his} plans. Even thinking back you can't recall anything unusual. And how did ${data.planner.pn.she} set this up between last night
					而今天早上，几乎是在一片寂静之中。..? 你的 ${data.planner.role} is some sort of crazy
					${data.planner.slave.genes === "XY" ? "sorcerer" : "sorceress"}.
				</p>
				<p>
					${data.planner.pn.She} 扭动着身子凑到你身边，给了你一个勒得紧紧的拥抱。 "Happy birthday, ${properMaster()}!" Without a moment to respond, ${data.planner.pn.his}
					tongue finds its way into your mouth, and prods your tongue to dance with it. It's hopeless; your arms pincer ${data.planner.pn.his} body and you stroke
					your hands along ${data.planner.pn.his} back.
				</p>`;
				if (V.assistant.personality) {
					html += `
					<p>
						Faintly, you hear ${V.assistant.name} behind you. "Aw. It's so sweet."
					</p>`;
				}
				html += `
				<p>
					${data.planner.slave.slaveName} 打断这个吻，牵起你的手，领你走向一张桌子。 "那么，你今天想做什么？有什么特别的安排吗？"
					${data.planner.pn.She} steps aside so you can see the tabletop. A little cupcake sits there, ${App.Events.pcBirthday.eyeColors()} 就像你的眼睛，带着一支迷人的小蜡烛
					burning upon it.
				</p>
				<p>
					You almost forgot what you were about to do. Collecting your thoughts, you tell ${data.planner.slave.slaveName} that you were thinking about spending
					顶层公寓里平静无忧的一天。
				</p>
				<p>
					"That" – ${data.planner.pn.she} playfully pokes at your side – "can be arranged." ${data.planner.pn.She} turns ${data.planner.pn.his} sight to the candle.
					"许下你的愿望！希望它能实现！"
				</p>`;

				const frag = fragment(html);

				App.Events.addResponses(
					frag,
					[
						new App.Events.Result("闭上眼睛许个愿", () => {
							return `
							<p>
								你闭上双眼，深吸一口气，吹灭了摇曳的烛火。 ${data.planner.slave.slaveName}
								${V.assistant.personality ? V.assistant.name + " applaud" : "applauds"}.
								As if using ${data.planner.pn.his} 新获得的巫术，你还没弄清发生了什么，就发现自己回到了雅致的卧室里。
								Soft, orange glows flicker and paint your walls and cast languid shadows nearby. A hand-selected fusion of aromas hang in a thin cloud,
								streaming from a collection of incense sticks. You sit on your bed, legs forward and cradling ${data.planner.slave.slaveName}. ${data.planner.pn.His}
								back is to you, ${data.planner.pn.his} snug teddy laced together in the back with tasteful white bows. You slowly undo the first.
							</p>
							` + this.renderPlannerScene(data);
						})
					]
				);

				return frag;
			} else {
				/* TODO: (snes): add options, randomized? or fully randomize the slave? */

				html += `
				<p>
					After thanking ${V.assistant.name} for ${data.assistPN.his} dedication, you head out of your office and into an elevator. A stroll through your bustling
					拱城将是唤醒你的感官、接触普通民众的绝佳方式 – 透过适当的安全防护层，的
					course – 也许还能窥见一段精彩的行动。
				</p>
				<p>
					As a general rule, birthdays aren't major milestones in a Free City. This is in part because of the state of the outside world, and in part because the
					sun and moon are rarely visible enough to sense the passage of time. But days are still days, and years years, and today you'你走路时似乎更有精神了。你拥有一座他妈的 <em>arcology</em>。人们 <em>在这里生活和工作</em>。他们'此刻就在你周围，抓起面条，急匆匆奔向一
					factory, or hopping in and out of the shopping district with clothes and toys. Every one of your citizens should be <em>proud</em> to
					${V.PC.dick ? "swallow your dick" : "suckle your clit"}.
					Especially that one right there. Sitting on a bench with a phone in one hand and a fashionably chic, black jacket and dark skirt hugging their body.
				</p>
				<p>
					Most Free Citizens don't 与你进行直接的眼神接触，出于尊重和恐惧的混合。这个，认为她的手机是她\n\t\t\t\t\t方向的伪装's actually looking, has her eyes locked away from its screen and on you. Her lashes are long and dark; 她的肌肤呈现出诱人而柔和的棕褐色。
				</p>`;

				const frag = fragment(html);

				App.Events.addResponses(
					frag,
					[
						new App.Events.Result("Approach the girl on the bench", () => this.renderStrangerScene(data))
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
				${V.assistant.personality ? `"Aye aye, cap'n!"` : `"As you wish."`}
				你的助手非常清楚你认为什么样的 ${V.arcologies[0].name} party. You leave the details up to ${data.assistPN.her}.
			</p>
			<p>
				It isn't long before ${V.assistant.name} shoots you a message with the details. All you have to do is be there, ${data.assistPN.she} says. You stand within your
				站在衣柜前决定穿什么。
			</p>`;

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
			let html = `
			<p>
				你拉 ${data.planner.slave.slaveName} down beside you. You ask what's going to happen to this debauched gala ${data.planner.pn.she} was talking about.
			</p>
			<p>
				"没什么。你依然是贵宾。只是你……即将被卷入一桩时机不妙的大生意。" ${data.planner.pn.She}
				waves ${data.planner.pn.his} hand in dismissal. "我在那里有个奴隶，如果咱们没出现，他知道该怎么做。最坏的情况我们也至少不亏。最好的情况是你\n\t\t\t\t还能剩下一两个可以兑现的人情。别再为这事担心了。" ${data.planner.pn.She} sits up and turns ${data.planner.pn.his} back to you. "Worry about
				this." ${data.planner.pn.She} 拉扯着几个系好的雅致白色蝴蝶结中的第一个 ${data.planner.pn.his} teddy together; ${data.planner.pn.she} pulls it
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
			let html = `
			<p>
				你告诉 ${data.planner.slave.slaveName} that you can't imagine ${data.planner.pn.she} 筹办了某种以性癖为主题的晚会，以为你只会
				把它让给某个无名的贵族。
			</p>
			<p>
				${data.planner.pn.She} shrugs. "It would still be your party. You would have just... got held up in an unfortunate meeting." ${data.planner.pn.She} takes your
				手把你从床上拽了起来。 "C'mon. You gotta find something to wear. Or not wear!"
			</p>`;

			const after = `
			<p>
				那天晚上，你告诉自己，要为 ${data.planner.slave.slaveName}, and stroke ${data.planner.pn.his} hair just before the two of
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

			let html = `
			<p>
				${pn.She} scoots ${pn.herself} closer to you, ${pn.his} ample butt cheeks tenuously grazing your ${App.Events.pcBirthday.pcGenitals({adj:1})}. 你解开第二个蝴蝶结，轻轻松开缎带
				穿过加固的扣眼，俯身挑逗 ${pn.his} neck with your lips. ${pn.She} 仿佛电击般的颤抖，随着他们进行
				contact with ${pn.his} skin. You begin the third bow.
			</p>
			<p>
				The teddy is soon loose and ${pn.she} wastes no time slipping it over ${pn.his} arms and tossing it to the edge of the bed. Taking ${pn.his} `;

			if (data.planner.slave.boobs < 400) {
				html += `petite but eager`;
			} else if (data.planner.slave.boobs > 1000) {
				html += `unnaturally hefty`;
			} else {
				html += `deliciously firm`;
			}

			html += ` 双手握住双乳，拇指拂过便能察觉 ${pn.his} attentive nipples that ${pn.she} would be ready to pounce if ${pn.she} weren't
				让你掌控节奏。 ${pn.She} jiggles ${pn.his} tush to tease your ${App.Events.pcBirthday.pcGenitals()}. "Birthday ${getPronouns(V.PC).boy}," ${pn.she} coos, "you
				知道我还为你准备了另一份礼物。" 你向自己承认，你也同样迫不及待地想打开它。
			</p>`;

			if (data.planner.slave.vagina > -1) {
				html += `
				<p>
					Deftly you lay ${pn.her} upon the bed. You tug at ${pn.his} panties, and ${pn.his} hips instantly raise in the air. You slip the panties off, noting the
					alluring scent of ${pn.his} 阴部与安神熏香混合在一起。
				</p>`;

				if (V.PC.dick) {
					html += this.renderPlannerScene_PCBones(data);
				} else if (data.planner.slave.dick) {
					html += this.renderPlannerScene_PCGetsBoned(data);
				} else {
					html += this.renderPlannerScene_Boneless(data);
				}
			} else {
				html += `
				<p>
					Deftly you lay ${pn.her} upon the bed. You tug at ${pn.his} boxers, and ${pn.his} hips instantly raise in the air. You slip the boxers off, noting the
					alluring musk of ${pn.his} 阳具与安神的熏香交融在一起。
				</p>`;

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

			let html = `
			<p>
				You slither on top of ${pn.her}, enjoying the friction of ${pn.his} skin as your cock drags across. You kiss your way from ${pn.his} tummy to ${pn.his}
				neck, slipping up through ${pn.his} 乳房，直到你抵达那分开而丰满的 ${pn.his} lips. The radiant warmth of ${pn.his} cunt excites
				your shaft. ${pn.His} 骨盆向上顶着你，恳求你进入 ${pn.her}. 你一把 ${pn.his} 手，将它带到你雄健的阴茎上，然后
				clasp ${pn.his} fingers around it. A silent signal from your eyes, and ${pn.she} 正引导着你的龟头进入那润滑的双唇之间 ${pn.his} 小穴。 `;

			if (data.planner.slave.vagina === 0) {
				html += `You make an initial push into ${pn.her}. There is a start in ${pn.his} eyes. A hesitance. But after a moment of holding ${pn.his} body stiff and
					still, ${pn.she} relaxes. Though your had forgotten in the heady spirit of making love to ${pn.her}, 你现在意识到，你已经把这一天给了
					another moment of significance. <span class="virginity loss">${data.planner.slave.slaveName} 躺在你身下，不再是处女了。</span>
					Sensing your own hesitation, ${pn.his} 双手紧紧抓住你的臀部，把你向下按进 ${pn.her}. In a soft and demure whisper, ${pn.she} says into
					your ear, "Don't stop."`;
				App.Events.pcBirthday.takeVirginity(data.planner.slave);
			}

			html += `${data.planner.slave.slaveName} clenches the muscles of ${pn.his} 阴道，紧紧包覆并托住你的长度，轻轻一挺，你便完全
				inside ${pn.her}, the soft pillows of ${pn.his} 阴唇轻贴着你的胯部肌肤。
			</p>
			<p>
				You grind into your pretty ${data.planner.role}. Many short, deliberate thrusts engage the sharp senses of your delicate parts. The syncopation never
				breaks. You and ${pn.she} 彼此跟随对方的动作。 ${pn.She} brings ${pn.his} knees up and holds ${pn.his} 双腿悬在空中，你挺入 ${pn.her}.
				你将注意力集中在 ${pn.his} 不时揉弄着胸部，轻咬并吮吸着 ${pn.his} adorable nipples.
			</p>
			<p>
				The rhythm grows stronger. Soon, with every thrust, ${pn.she} 嘴里发出一声呻吟。 ${pn.She} 不再保留……的力量 ${pn.his} pussy muscles;
				${pn.she} 正紧紧箍住你，丝毫没有让你溜走的打算，并让 ${pn.her} unfilled. ${pn.His} legs have gripped
				you and locked you in place as well. The heft of ${pn.his} 颈间的呼吸，以及……不稳地一挑 ${pn.his} 舌尖沿着你的耳廓
				proves that ${pn.she} 被掠夺的 ${pn.his} ravenous canal that ${pn.she} can barely coordinate ${pn.his} body outside of the
				central action.
			</p>
			<p>
				呻吟声变得可闻，从轻微的呜咽逐渐变成绝望的求解放声。 ${pn.She}'s working ${pn.his} hips with fierce
				urgency. ${pn.She}'ll be damned if ${pn.she} 在没有把你那即将决堤的每一滴精液都榨干的情况下就完事了。 ${pn.She}
				won't let go now; ${pn.his} limbs have such a vice grip on your pounding body that you'd have little chance to shake loose even if you wanted. The
				${pn.girl} is wild. And hungry. And intense. And writhing. And –
			</p>
			<p>
				被推至高潮，你释放在 ${pn.her}. 一声野兽般的低吼脱口而出 ${pn.his} 嘴唇上。 ${pn.She} trembles underneath you, a series of
				shockwaves and aftershocks ripples across ${pn.his} frame. Through this, ${data.planner.slave.slaveName} hasn't let go. ${pn.His} pussy swallows your
				semen – gulps it down like a parched nomad. As the bursts subside and your own body relaxes, ${pn.his} muscles yield. It matters little, however.
				You're scared to move for fear of overstimulating your exhausted cock. You collapse atop ${pn.her}, and ${pn.she} nuzzles ${pn.his} nose into your neck
				随后温柔地吻了你一下。
			</p>
			<p>
				"Happy birthday."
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
				You slither on top of ${pn.her}, enjoying the friction of ${pn.his} skin against your pussy lips. You kiss your way from ${pn.his} tummy to ${pn.his} neck,
				slipping up through ${pn.his} 乳房，直到你抵达那分开而丰满的 ${pn.his} lips. The radiant warmth of ${pn.his} cunt heats your
				thigh. ${pn.His} pelvis pushes up against you, pleading for your caress and attention. You reach down between your bodies and find the
				soft mound between ${pn.his} 双腿。 ${pn.His} 缝隙允许一根手指进入，你发现 ${pn.his} attentive button swimming in ${pn.his} juices. ${pn.She}
				映照着你的动作，很快两根手指跨在你的阴蒂上，抚弄它，偶尔滑下到你迫不及待的
				canal. As you lie together, your bodies slowly swaying, you position your nipples to dance together and jostle each other.
				${data.planner.slave.slaveName}'的腿轻抚你的大腿和小腿。你们终于侧过身，更方便地探索彼此的's
				nethers.
			</p>
			<p>
				You grind and rub your pretty ${data.planner.role}. Many short, deliberate strokes engage the sharp senses of your delicate parts. The syncopation
				never breaks. You and ${pn.she} 彼此跟随对方的动作。 ${pn.His} fingers plunge into your awaiting cunt, ${pn.his} fingertips gently swabbing its
				walls. You bring attention to each other's tits every so often, nibbling and suckling at their nipples.
			</p>
			<p>
				The rhythm grows stronger. Soon, with every thrust, ${pn.she} mouths a moan. In desperation ${pn.she} 抓住你的大腿，用力拉向那湿润的
				lips of ${pn.his} 她的阴户随后紧贴着它磨蹭。 ${pn.His} 自己的腿紧抵着你的胯部，摇摆着 ${pn.his} hips stimulates your sensitive
				clit. Your hand goes to ${pn.his} ass and ${pn.hers} to yours; 揉捏、拉扯，恳求着增加双腿之间的压力与摩擦
				pussies. Your bodies swivel in offset synchronicity, two pistons churning to drive a heated engine. The heft of ${pn.his} breath on your neck and the
				unsteady flick of ${pn.his} 沿着你耳廓舔舐的舌头证明着 ${pn.she} 被……的打磨深深迷住 ${pn.his} flush labia that ${pn.she}
				can barely coordinate ${pn.his} 身体处于核心动作之外。
			</p>
			<p>
				呻吟声变得可闻，从轻微的呜咽逐渐变成绝望的求解放声。 ${pn.She}'s working ${pn.his} hips with fierce
				urgency. ${pn.She}'ll be damned if ${pn.she} 得到释放，却没有因为对阴蒂的猛攻而让你在狂喜中颤抖。 ${pn.She} breaks
				那节奏持续得足够久，刚好能抬起 ${pn.his} body up and bring the leg ${pn.she} was humping you with fully to the other side of your body. In position
				now, ${pn.his} 阴户紧紧贴着你的，两处湿意直接交融，封住了私唇之吻。
				${data.planner.slave.slaveName} bucks ${pn.his} 胯部向下紧紧压住你，节奏很快又回来了。 ${pn.His} hands absently grope and
				caress your body. ${pn.His} 抽送更用力地顶入你体内，可 ${pn.his} 小腹抵着你阴蒂的黏腻摩擦从未停歇。 ${pn.girl}
				is wild. And hungry. And intense. And writhing. And –
			</p>
			<p>
				Brought to a crescendo, you come spastically against each other. An animalistic growl escapes ${pn.his} 嘴唇上。 ${pn.She} trembles between your legs, a
				一连串冲击波与余震掠过 ${pn.his} frame. Through this, ${data.planner.slave.slaveName} hasn't let go. ${pn.His} legs clamp you
				tightly and ${pn.his} arm keeps your leg locked against ${pn.her}. 随着阵阵冲击平息，你自己的身体也放松下来, ${pn.his} muscles yield. It matters
				little, however. You're scared to move for fear of overstimulating your exhausted pussy. You collapse into one another, and ${pn.she} nuzzles ${pn.his}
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
				You slither on top of ${pn.her}, enjoying the friction of ${pn.his} skin as your cock drags across. You kiss your way from ${pn.his} tummy to ${pn.his}
				neck, slipping up through ${pn.his} 乳房，直到你抵达那分开而丰满的 ${pn.his} lips. The radiant warmth of ${pn.his} cock heats
				your groin. ${pn.His} 骨盆向上顶向你，恳求你的触碰。 ${pn.She} shifts you onto the bed at ${pn.his} side then rolls his back
				toward you. ${pn.She} keeps ${pn.his} 头转过来，目光与你的目光锁定。 ${pn.She} 向后伸手抓住你的手，把它引向你那雄壮的
				dick, and clasps your fingers around it. A silent signal from your eyes, and ${pn.she} 正引导你的顶端进入那褶皱且涂了油的
				entrance of ${pn.his} 臀部。 ${pn.She} 松开手，相信你能完成任务。 ${data.planner.slave.slaveName} relaxes the anticipating muscles of
				${pn.his} sphincter, accepting the length of your shaft within. The warm recesses of ${pn.his} 肛门一阵抽搐，紧紧包裹并托住你的阴茎，并且
				轻轻一挺，你便完全进入其中 ${pn.her}, the soft pillows of ${pn.his} buttocks kissing the skin of your waist. You lie your arm over
				${pn.his} side and delicately grasp ${pn.his} excited cock. Your thumb traces the contours of its tip.
			</p>
			<p>
				You grind into your pretty ${data.planner.role}. Many short, deliberate thrusts engage the sharp senses of your delicate parts. The syncopation never
				breaks. You and ${pn.she} 彼此跟随对方的动作。 ${pn.She} reaches an arm behind ${pn.her} and slips ${pn.his} 手向下滑到你的臀瓣上，紧紧
				it firmly. For each thrust you drive into ${pn.her}, 你的手便向下抚到 ${pn.his} 茎根，而每次后退时你的手又撸回去
				to its tip.
			</p>
			<p>
				The rhythm grows stronger. Soon, with every thrust, ${pn.she} 嘴里发出一声呻吟。 ${pn.She} 不再保留……的力量 ${pn.his} ass muscles;
				${pn.she} 正紧紧箍住你，丝毫没有让你溜走的打算，并让 ${pn.her} unfilled.
				${pn.His} hand clasps you tight and demands you keep close as it kneads your ass. The heft of ${pn.his} 喷在你颈间的气息，以及那不稳的轻颤
				of ${pn.his} 沿着你耳廓舔舐的舌头证明着 ${pn.she} 被掠夺的 ${pn.his} ravenous canal that
				${pn.she} can barely coordinate ${pn.his} 身体处于核心动作之外。
			</p>
			<p>
				呻吟声变得可闻，从轻微的呜咽逐渐变成绝望的求解放声。 ${pn.She}'s working ${pn.his} hips with fierce
				urgency. ${pn.She}'ll be damned if ${pn.she} 在没有把你那即将决堤的每一滴精液都榨干的情况下就完事了。 ${pn.His}
				胯部同你一样贪得无厌地挺动。 ${pn.She} 松开你的臀部，却探手向下将你的大腿拉过来 ${pn.his} hip. ${pn.She} rolls forward
				足以让你更有力地顶入 ${pn.his} devouring asshole. ${pn.She} arches ${pn.his} back and begs you to pump ${pn.her} harder. The ${pn.girl} is
				wild. And hungry. And intense. And writhing. And –
			</p>
			<p>
				被推至高潮，你释放在 ${pn.her} and ${pn.she} onto the cotton sheets. An animalistic growl escapes ${pn.his} 嘴唇上。 ${pn.She}
				在你身下颤抖，一连串的冲击波与余震荡漾过 ${pn.his} frame. Through this, ${data.planner.slave.slaveName} hasn't let
				离开。 ${pn.His} ass swallows your semen; gulps it down like a parched nomad. As the bursts subside and your own body relaxes, ${pn.his} 肌肉屈服了。
				It matters little, however. You're scared to move for fear of overstimulating your exhausted cocks. You collapse atop ${pn.her}, and nuzzle your nose
				into ${pn.his} neck before giving ${pn.her} a gentle kiss. ${pn.She} 回头对你微笑。
			</p>
			<p>
				"Happy birthday."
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

			let html = `
			<p>
				You slither on top of ${pn.her}, enjoying the friction of ${pn.his} thigh as your pussy slides across. You kiss your way from ${pn.his} tummy to ${pn.his} neck,
				slipping up through ${pn.his} 乳房，直到你抵达那分开而丰满的 ${pn.his} lips. The radiant warmth of ${pn.his} cock excites your cunt.
				${pn.His} pelvis pushes up against you, pleading to enter you. You playfully roll ${pn.her} over, switching places until ${pn.she} is bearing down upon you. You
				reach down to ${pn.his} virile dick, and clasp your fingers around it. A silent signal from ${pn.his} eyes, and you are guiding ${pn.his} tip between the lubricated
				lips of your pussy. You clench the muscles of your vagina, gripping and cradling ${pn.his} length, and with a gentle thrust ${pn.she} is fully inside you, the
				阴唇柔软的肉垫亲吻着……的肌肤 ${pn.his} crotch.
			</p>
			<p>
				You grind against your pretty ${data.planner.role}. Many short, deliberate thrusts engage the sharp senses of your delicate parts. The syncopation never breaks.
				你和 ${pn.she} follow each other's motions. You bring your knees up and hold your feet in the air as ${pn.she} thrusts into you. You bring attention to
				${pn.his} 不时揉弄着胸部，轻咬并吮吸着 ${pn.his} adorable nipples.
			</p>
			<p>
				The rhythm grows stronger. Soon, with every thrust, ${pn.she} 嘴里发出一声呻吟。 ${pn.She} 不再保留……的力量 ${pn.his} ab muscles; ${pn.she} is
				粗暴地深捣进你体内，毫无要放开的意图 ${pn.himself} slip out and leaving you unfilled. Your legs have gripped ${pn.her} and locked
				${pn.her} in place as well. The heft of ${pn.his} 颈间的呼吸，以及……不稳地一挑 ${pn.his} 沿着你耳廓舔舐的舌头证明着 ${pn.she} is
				被如此迷醉地用 ${pn.his} substantial cock that ${pn.she} can barely coordinate ${pn.his} 身体处于核心动作之外。
			</p>
			<p>
				呻吟声变得可闻，从轻微的呜咽逐渐变成绝望的求解放声。 ${pn.She}'s working ${pn.his} hips with fierce urgency.
				${pn.She}'ll be damned if ${pn.she} gets off without working ${pn.his} engorged tool against every sensitive spot inside you. You won't let go now; your limbs have
				such a vice grip on ${pn.his} pounding body that ${pn.she}'即使……也几乎没有机会摆脱 ${pn.she} wanted. The ${pn.girl} is wild. And hungry. And
				intense. And writhing. And –
			</p>
			<p>
				Brought to a crescendo, ${pn.she} releases inside of you. An animalistic growl escapes ${pn.his} 嘴唇上。 ${pn.She} 在你上方颤抖着，一连串冲击波和
				aftershocks ripples across ${pn.his} frame. Through this, ${data.planner.slave.slaveName} hasn't let go. ${pn.His} stiff phallus lies unloaded inside you. As the
				阵发平息，你自己的身体也放松下来, ${pn.his} muscles yield. It matters little, however. You're scared to move for fear of overstimulating your
				exhausted pussy. ${pn.She} collapses atop you, and ${pn.she} nuzzles ${pn.his} 把鼻子埋进你的脖颈，然后轻轻吻了你一下。
			</p>
			<p>
				"Happy birthday."
			</p>`;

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
						return `
						<p>你找到了一个恰好能播出这场派对中你想要的内容的频道: a raunchy, good time.</p>
						` + this.renderPartyScene_Arrival(data) + afterParty;
					}),
					new App.Events.Result(`The birthday ${getPronouns(V.PC).boy} will wear a birthday suit`, () => {
						data.attire = "naked";
						return `
						<p>There's no need to waste time – and cleaning costs – 穿上那些反正马上就要再脱掉的衣服。</p>
						` + this.renderPartyScene_Arrival(data) + afterParty;
					}),
				]
			);

			return frag;
		},
		/**
		 * Context: PC chose their attire in the "choose attire" scene.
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
					html += `a contemporary playlist, upbeat but superficial; 非常适合人多热闹的活动 (and their bodies) that are the focus, not
					the <em>ambiance</em>.`;
					break;
			}

			html += ` Your faith in ${V.assistant.name} is renewed once again.
			</p>
			<p>
				你正要伸手推门，门却为你自动敞开。 "Ladies and gentlemen," ${V.assistant.name} announces over the speaker system, "the head
				of ${V.arcologies[0].name}, 以及我们特别的寿星贵宾, <em>${V.PC.slaveName}</em>!"
			</p>
			<p>
				You stroll in to the applause of an excited crowd of smiling faces. Business leaders, arms dealers, slave purveyors; it's a list of essential figures
				within your arcology. A quarter of them already have a slave between their legs, getting their cock swallowed or their pussy tongue-polished. The rest
				are swiping drinks or stims off of trays that glide by and are eyeing the available harem looking for just the right body. Unoccupied slaves swirl about
				于房间之中，向宾客介绍自己和自己的身体。
			</p>
			<p>
				You spend a few requisite minutes hobnobbing with the elites while getting your own buzz going. You get extra attention from the unclaimed slaves;
				几乎每时每刻都有一只不经意的手在抚摸你的 ${App.Events.pcBirthday.pcGenitals()}. 你开始怀疑到底有没有为
				派对上除了音乐和荡妇还有别的东西，但你还没来得及抱怨，灯光就暗了下来，一束聚光灯照向中央空荡荡的
				room. Two slaves roll a leather recliner into the light as two more take your arms and chaperone you over to it. On your way over you notice a mist
				从巧妙隐藏的造雾机中翻涌而出，你觉得这有点过于戏剧化，但还是表示认可。 `;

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
				俯下身来，张开嘴，直到你整根阴茎滑过她的舌头，开始进入她的 ${canPenetrateThroat(V.PC) ? `throat` : `mouth`}. She contorts and
				brings her legs toward you, each slipping by either side of your head until your nose is planted on the delicate wisp of hair above her labia. Her
				partner shimmies away back into the crowd, and they clap along until she has left the misty spotlight. The girl now serving you engages every oral
				她控制着肌肉挤压你的鸡巴，同时把阴户蹭到你脸上，直到你明白这是在把它献给你。
				你的双手本能地伸向她的胯部，开始舔弄这个柔韧的姑娘，把舌头探入她温热、多汁的阴唇褶皱里并四处搅动。
				她始终没有停止服侍你的鸡巴，轻轻晃动着头部，让你的龟头在她喉咙入口处的软腭上摩擦。
				The crowd loves the spectacle, hushed as she moves into a new position, then applauding. They watch the bulge moving like a slow piston along her neck.
				她不时把双臂完全伸直，将你的龟头退回到唇边，在那里挑逗并吮吸它，然后再把它放回去
				inside her mouth. Just from holding her, you can feel her vaginal muscles reacting to your attack on her clit.
			</p>
			<p>
				She tightens her legs against your head and bends her knees over the head of the chair. You feel her shifting her weight against you as she
				unsheathes your stiff member from her oral cavity. With uncanny abdominal strength, she coils herself up and over you, spreads her legs to give her
				hands room to find purchase on your shoulders, then brings her weight down upon you there. She is so light that this registers as little more than
				a slight pressure. She's free to extend her legs almost fully outward. In an unexpected burst of energy, she twirls around your head as she uses you
				like a pommel horse; 她的脸在你面前停住，停留的时间刚好够她留下最后é 在你脸颊上的一吻，随后她便消失在身后的某处。
			</p>
			<p>
				As her body launched out of sight, however, another two bodies were waiting at your feet. Or – 你开始怀疑那究竟真的是两具，还是
				if your vision is doubling from a random pill you pulled off a tray and the mystical atmosphere provided by the fog. But no, it's soon clear that
				it'是你那两个红发双胞胎，她们一直在互相暖身，为迎接你做准备。与她们面前那个运动员形成鲜明而挑逗的对比，这两个女孩以丰满柔软的身体滑向你。她们亲吻你的乳头、锁骨、脸颊，最后两人共享你的舌头。你觉得自己似乎察觉到某种奇特的事情正在你周围发生，但's not yet clear what. A hand clasps your rod and jerks it
				gently. The gymnast did a tremendous job cleaning your dick of the oil and taste of the fat-bottomed dancer before her, but it remains lubricated
				with her saliva.
			</p>
			<p>
				One of the twins pulls her body atop of yours, her ass planted snugly against your member. She twists her body around and returns to prodding your
				mouth with her tongue as her sister suckles at her tits. The standing twin then walks around to position herself between your legs. Meanwhile, the
				girl atop you lifts her tush up and guides the tip of your penis against her puckered asshole. She relaxes, and next her sphincter welcomes your
				visiting penis inside her warm anus. She settles down carefully atop you; 随着每一寸没入，她的肌肉紧紧箍住你搏动的鸡巴，直到它
				fully inside her. The other twin, meanwhile, is preparing for her own entry. The strange sensation you noticed previously is now clearly visible;
				the girl'的肉质阴茎正对准她姐姐的嘴唇's pussy. They clasp their bodies together and, with a tender kiss, they are now joined at
				the waist. You feel the hermaphroditic twin's member entering the canal neighboring your own tight enclosure.
			</p>
			<p>
				A slow pulsation follows. The girl sandwiched between you and her twin lover drifts back and forth, savoring the length of two rigid cocks inside
				她的肛壁肌肉收紧又放松。直立的那位双胞胎反向却互补的动作增强了这份感觉。
				${this.renderPartyScene_NoiseBlurb(data)}
			</p>
			<p>
				The cadence grows faster as the plush ass on your lap pulls itself off you farther and pushes down onto you harder. She clasps your hands around
				her bountiful breasts and invites you to squeeze them and pull at their nipples. The twin hammering her sister has little control over her own tits,
				which sway, jostle, and jiggle with every thrust. The arch of the standing twin's back has slowly been lowering, bringing her dangling boobs closer
				to the receiving sister'的身体。他们彼此理解's 的节奏，无论是生理上还是心理上，她们都能感受到彼此正逐渐攀升至高潮。
				同样地，她们似乎能够与你克制着的抽送保持同步，并精心编排自己的动作，将你带向
				climax with them. The middle slave'光着屁股紧紧地抵着你，两个姐妹互相拉扯并紧紧抱住彼此's body close.
				你的双手从女孩的 双乳到她的腰间，并帮她稳住身体，贴在你酸胀的阴茎上。\n\t\t\t</p>\n\t\t\t<p>\n\t\t\t\t随着她果断而最后的挺动，她紧箍的肉道让体内的两根阴茎都释放出来。你用精液灌满她汗湿的屁股，\n\t\t\t\t她臀部的每一次后续挺动都挤出又一股。双胞胎互相把丰满的乳房喂给对方以示庆祝。两根阴茎都\n\t\t\t\t射空后，双胞胎分开身体，回到最初的位置：分列你两侧，舌头在你的和彼此的\n\t\t\t\t舌头上舞动's.
			</p>`;

			return html;
		},
		/**
		 * Context: variant of the party scene in which the PC has a vagina and no penis.
		 * @param {App.Events.pcBirthday.EventData} data
		 */
		renderPartyScene_PCGetsBoned: function(data) {
			let html = `
			<p>
				这把椅子似乎有特殊用途，前部向内凹陷，让你的臀部牢牢贴在边缘附近，但下方又有足够的支撑面
				your legs to keep you from sliding off. You relax into the chair as a first slave, with a dark and richly warm skin tone, sways her plump ass to the
				rhythm pulsing in the room and sambas over to you. In repeated sequence, she flourishes her butt for the crowd in one direction, pivots her body
				180&deg; toward you, and shimmies for the crowd on the other side. Now in front of you, she brings her taut cheeks down on your crotch, where your
				pussy lies moist and ready. She turns her body around, presenting an impossibly girthy dong standing at attention before her. She works the length of
				her shaft against your pussy lips, a mild oil giving a pleasant stride for each pump of her waist. She takes your legs and brings them together in
				front of her. She presses your thighs tight together around her dick as she continues to grind its mass against the lips of your lubricated vulva.
				An attendant slave – 把你带到椅子前的那两人之一 – 在一个有角度的垫子前放置着一个跳肚皮舞的奴隶，正操弄着
				your thighs. She kneels upon it, finding a good posture to return to her signature shake. The sway of her buttocks causes them to jiggle counter to
				the motions. The precise control of her abs keeps her waist moving in time while her upper body is almost perfectly locked in place. Her hands
				一边握住一边抚摸你的大腿，同时在你的双腿之间抽送着肉棒。
			</p>
			<p>
				在短促、快速、重复的磨蹭之间，她把悠长而有力的抽插融入节奏，让你屄上的感觉始终新鲜而
				exciting. On long strokes she pulls her shaft back far enough for its tip to kiss your throbbing clit for just a moment until the length of the
				shaft grinds against it. The onlookers applaud to the rhythm of her dancing; on each clap you see her hips thrust back at you. She is able to
				control the tempo of the applause by adjusting her own rhythm, and subtly accelerates both. With a beckoning finger, she pulls another slave from
				the crowd. This second slave is petite, her dark hair held back in a tight bun. She brings her naked body up to meet the girl you are
				进行腿交的女孩，把嘴唇从舞者的小背一路移到她的后颈。\n\t\t\t</p>\n\t\t\t<p>\n\t\t\t\t突然，较小的女孩跳了起来，第一个奴隶，显然是现在的或过去的搭档，借助动量将她向上托起。这个\n\t\t\t\t新女孩在你面前的较暗女孩身上短暂地把手放在肩膀上，然后扭身越过她。油滑的搭档\n\t\t\t\t几乎从不把手从体操运动员身上拿开's body, who has soon anchored her hands to the arms of your recliner. This motion, never broken, is so
				swift and dramatic that you don'甚至没注意到你大腿间夹着的那根肉棒抽离，而刚才操你的女人已经换成了一具娇小精瘦的身体，她那小巧挺翘的奶子倒悬着正对着你。不过舞者现在把你的双腿分开，而那柔韧的女孩弯起手肘，俯下身，张开嘴，直到她嘟起的嘴唇封住你双腿间的开口。她扭动身体把腿伸向你，分别从你头的两侧滑过，直到你的鼻子贴在她阴户和肛门之间那条细嫩的皮肤上。她的搭档扭身退回人群，他们一路鼓掌直到她离开雾蒙蒙的聚光灯。现在伺候你的女孩调动她控制的所有口部肌肉来吮吸和挑逗你的阴户，她扭着屁股蹭向你的脸，直到你明白这是在献给你。你的手本能地伸向她的胯部，舔起这灵活的女孩，把舌头探进她温暖多汁的阴唇褶皱里搅动。她一刻也没停止侍弄你的阴阜，轻轻探弄你的阴道壁，嘴唇夹住你肿胀的阴蒂。人群爱死这景象，她换新姿势时屏息静气，随后鼓掌。光是抱着她，你就能感觉到你的阴蒂攻击让她的阴道肌肉起了反应。\n\t\t\t</p>\n\t\t\t<p>\n\t\t\t\t她抬起头，像拧毛巾一样扭动身体，然后朝反方向拧回来。完成这套动作后，她已经把整个身体翻转过来，乳头朝天竖起。她双腿夹紧你的头，膝盖弯过椅背。你感觉到她正把重心压在你身上。她凭借惊人的腹肌力量蜷起身越过你，分开双腿让双手有地方撑住你的肩膀，然后把体重压在那里。她轻得几乎只让你感到一点压力。她's free to extend her legs almost fully outward. In an unexpected burst of energy, she twirls around your head as she uses
				you like a pommel horse; 她的脸在你的脸前停下，停留的时间恰好够在你的脸颊上留下最后一吻，随后她便消失在身后的某处。
			</p>
			<p>
				As her body launched out of sight, however, another two bodies were waiting at your feet. Or – 你开始怀疑那究竟真的是两具，还是
				if your vision is doubling from a random pill you pulled off a tray and the mystical atmosphere provided by the fog. But no, it's soon clear that
				it's two redhead twins who had been warming each other up to prepare themselves for you. In stark and provocative contrast to the athlete before
				them, these girls slide upon you with full, soft bodies. They kiss your nipples, your collarbone, your cheeks, and finally share your tongue between
				them. You believe you sense something peculiar happening around you, but it's not yet clear what. A hand clasps your vulva and strokes it gently.
			</p>
			<p>
				One of the twins pulls her body atop of yours, a stiff limb pressed snugly against your waist. She returns to prodding your mouth with her tongue
				as her sister suckles at her own tits. The standing twin then walks around to position herself between your legs. Meanwhile, the girl atop you lifts
				her body and reaches down between your crotches. The strange sensation you noticed previously is now clear; the girl's meaty cock is
				poised at the lips of your pussy. Moreover, her sister's 匹配的成员正压在她的屁股上。她引导着阴茎的尖端穿过你阴道的褶皱，用从你体内流出的湿润润滑它。她向前推进，带帽的末端在你阴道的欢迎墙壁中穿行。与此同时，站在她身后的双胞胎正在穿透她丰满的屁股，导致在你上面的奴隶弓起背部。\n\t\t\t\t随着她的每一寸进入你体内，你的肌肉紧紧地缠绕着她勃起的阴茎，直到它完全地嵌入你体内。在你上面的双胞胎转身与她的姐姐温柔地吻在一起，现在她们在腰部以下也连接在一起了。你可以感受到站立的姐姐的二次动作's thrusts informing
				你体内那根阴茎的节奏。
			</p>
			<p>
				A slow pulsation follows. The girl sandwiched between you and her twin lover drifts back and forth, savoring the dual sensations of penetrating and
				being penetrated. The muscles around her anal walls clench and release. A counter but complementary motion from the upright twin augments the
				sensation. ${this.renderPartyScene_NoiseBlurb(data)}
			</p>
			<p>
				The cadence grows faster as the unyielding phallus inside you pulls itself out farther and pushes into you harder. She clasps your hands around her
				bountiful breasts and invites you to squeeze them and pull at their nipples. She does the same in return. The twin hammering her sister from behind
				has little control over her own tits, which sway, jostle, and jiggle with every thrust. The arch of the standing twin'的背部缓慢地\n\t\t\t\t向下移动，使她摇晃的胸部更接近接受的姐妹's body. They understand each other'的节奏与心灵本能地同频，\n\t\t\t\t他们感受到彼此正攀向高潮。同样地，他们似乎也能与你克制的抽插同步，并编排好动作让你和他们一起达到高潮。中间的奴隶's 无毛的睾丸现在正猛烈地拍打着你，两姐妹同时
				pull in and hold each other'身体贴得更近。你的双手从女孩's 乳房垂到腰间，并帮忙扶稳她靠在你酸痛的阴部上。
			</p>
			<p>
				With her decisive, final lunges, two gripping tunnels bring the pricks inside them to release. She fills your sweat-drenched cunt with her seed,
				every subsequent pump of her hips milking out another load. The twins celebrate by kissing and fondling each other's 鼓胀的双乳。两根阴茎都\n\t\t\t\t射空后，双胞胎分开身体，回到最初的位置：分列你两侧，舌头在你的和彼此的\n\t\t\t\t舌头上舞动's.
			</p>`;

			return html;
		},
		/**
		 * Context: PC finds a tasty prey while taking a relaxing stroll through the arc.
		 * @param {App.Events.pcBirthday.EventData} data
		 */
		renderStrangerScene: function(data) {
			let html = `
			<p>
				It isn'真正吸引你的并不是眼神接触本身；它's the whole package. The jacket zipped down far enough to suggest there's nothing beneath but a
				bra for comfort. The dark and sheer stockings that run up under her knee-length skirt. You wonder if she came here with the first wave of settlers or has
				newly immigrated. You consider asking ${V.assistant.name} 完整的来历，但本着生日惊喜的心意，你暂时 ${data.assistPN.her} alone for
				now. You approach the bench and take a seat next to her.
			</p>
			<p>
				You play aloof. Because hell, it just feels like a cool thing to do. You give a nod to a security guard. You scroll through some stock listings on your
				phone. You lean back and just <em>absorb the day</em> 打了个——说实话，不太有说服力的——哈欠。
			</p>
			<p>
				"What's your deal?"，她用假装泼辣的语气问你，而你能<em>听出</em>她一边眉毛高高挑起。 "你'你走路的样子就像你拥有这个地方。" 她的声音中带着明显的讽刺意味。\n\t\t\t</p>\n\t\t\t<p>\n\t\t\t\t你有效地忽略了这个暗示，依然保持神秘。\n\t\t\t</p>\n\t\t\t<p>\n\t\t\t\t"'S'你出现在公共区，还和一个平民坐在长椅上，有点奇怪。哪里's all your fuck-slaves?"\n\t\t\t</p>\n\t\t\t<p>\n\t\t\t\t你简短地告诉她，他们正在忙于做爱或被做爱。\n\t\t\t</p>\n\t\t\t<p>\n\t\t\t\t"Fair enough." 她把手机——她那个失败（还是成功？）的道具——收了起来。"There'关于你有很多传言，你知道的。我不't know how much you pay
				attention to that shit."你耸耸肩，邀请她一起分享几根。"你'有一根巨大的鸡巴。或者你've got no dong. Or sometimes two, but I think that one
				started as a joke that some people took too seriously. They say you'你是个杀手。冷血。任何人挡你的路……" 她的手比划着枪，射出一发看不见的子弹。"他们说你亲自设计了那道弧线。他们说你从别人那里抢了过来。他们说你从你父亲那里偷了过来。他们说你几乎不知道什么是弧线，因为're fried out of your fucking mind most days. Like I said, they say a lot of shit."\n\t\t\t</p>\n\t\t\t<p>\n\t\t\t\t你问她她相信什么。 "Well you ain'现在累坏了。而且我不'不知道是你自己造的还是偷来的，但你有足够的脑子把它留住
				running. And." 在暂停期间，你从眼角瞥见她轻轻咬了一下嘴唇。"`;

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
			let html = `
			<p>
				Her wrists bound in straps behind her back, her mouth now knows exactly how big your dong is. You sit at the edge of your bed, where she
				kneels on the floor before you, her head bobbing in your lap. Your fingers splay through her soft, black hair as you hold her head. She
				works your dick like a popsicle. Her skirt and stockings have stayed on, but her jacket and bra have been abandoned. Her pert C-cups dangle
				from her chest as her body sways. You press her head down and feel your dick nudge the back of her throat. You ease off as she gags, giving
				her a moment to adjust. She aligns her neck and takes you in again, your cock slipping in deeper this time. Her swallowing muscles grasp at
				your cock and milk its tip. You pull her head back and start fucking her mouth. Her lips keep as tight a seal on your shaft as they can
				而她的舌头在下方脉动着、胡乱拍打。
			</p>
			<p>
				Ready to explore more of your prize, you lift her up by the arm and toss her face-down on the bed. Her ass goes up into the air because
				she's a smart (and horny) girl. Her skirt hangs down over her rear but that's no concern; you flip it back over her body. Now exposed are
				her charcoal-gray panties with an adorable pink bunny face smiling at you on the back. They are pulled down to her knees. She <em>aches</em>
				for it; it's obvious from the arrhythmic waver of her hips which she constantly pushes toward you. You nudge her ass forward and spread her
				legs apart. You see the delicate inner folds of her labia nestling the erect clit at the top of her crease. You bring your tongue in for a
				taste. She tries to wiggle her pussy into your face but you hold her hips steady. Your tongue glides over and around the button, then traces
				the length of her slit. Her taste is sublime; creamy, barely salty, something between sweet and savory. It sits well on your tongue, which
				you probe into the inner regions of her fuck hole. She muffles her moans into the mattress.
			</p>
			<p>
				You climb to your knees behind her and where your tongue explored, now the tip of your cock follows. It wrestles against the pitiable
				clitoris, so desperate for friction, and becomes lubricated as it slips its way from one end of her crevice to the other. So soft and moist
				are the outer lips of her mound that without explicitly trying, your tip falls prey to her venus fly trap. A perfectly fine turn of events.
				You grab her hips and plunge deep into her canal. You feel the billowy textures and contours of her inner walls as they squeeze and devour
				your prick. You rock her hips back and forth, steady, while her bound hands stretch to touch your skin with their fingertips. You then grab
				她的手臂，把它们当作抵住她身体的支点，将她的头抬离床面，让她的胯部撞向你的胯间。
			</p>
			<p>
				As your pace increases, you want a more solid frame to fuck. You flatten her onto the bed and decide that her arms are now going to be in
				the way. You undo the clasps of the straps and set her hands free. You waste little time bearing your body down onto her, creating an
				indentation within the mattress in the shape of her body. You fuck her tight young snatch deep and hard while her hands frantically try to
				find purchase on your skin. As each thrust through the deeper muscles of her pussy drives a charge through her nerves, she constantly battles
				between feeling her lover's body and keeping herself from potentially exploding. She seems to be losing, as guttural and euphoric sounds
				escape her lips.
			</p>
			<p>
				You withdraw and flip the dark creature over. In part out of charity; 部分是因为你想品尝她顶端那娇挺的粉红色花蕾
				breasts. You knead and grope her tits as you suck at her protruding nipples. She finally lands her palms on the small of your back and seems
				to bask in the warmth of your body. You move up to kiss the girl's lips, and delight as she can't 不得不将头埋入你的口中，再次进入她体内。你的双手锁在她的肩膀后面，继续疯狂地与这个女孩发生关系。你用阴茎的全部长度和粗度来刺激她可怜的阴蒂，而她——据你所知——可能会因为这种愉悦而真的死去。她的手指捏着你的屁股，滑到你的肩膀，其中一只手继续向上滑到你的头顶。她的阴道收缩、按摩、紧缩。你只能假设她's来了，大概到现在已经来过好几次了，因为可以有'不可能还有比她所在更高的层级's been.
			</p>
			<p>
				你的思绪猛然回到那个女孩娇羞地坐在公共区域长凳上的情景，以及你如何想象那画面、那味道，还有
				smell under her skirt, and jump forward again to those sensations around you. You buck your hips forward and hold; your semen gushes out
				and pools within the deep recesses of her pussy. One of her graceful hands lands on either side of your face and pulls you into a deep kiss
				as you continue to coat her uterus with your seed. Soon fully spent, you drift off to a recuperating nap.
			</p>
			<p>
				You wake with her head on your chest. She gives it a petite kiss. "又有关于你的谣言了。"
			</p>
			<p>
				出于好奇，你问那是什么。
			</p>
			<p>
				"今天就是您的生日。"
			</p>
			<p>
				你轻声笑了笑，但没有回应。
			</p>
			<p>
				"Happy birthday."
			</p>`;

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
				Her wrists bound in straps behind her back, she is helpless to do more than watch you engulf her cock in your mouth. Your hands explore her
				torso and fondle her tits, which fit comfortably in the squeeze of your palms. It wasn't long into your flirting session that you noticed a
				peculiar lift happening with her skirt. But also it wasn'仿佛在掩饰什么似的。现在她的裙子被撩起，外套和胸罩已经脱下。她坐在你的床沿上，长袜仍紧贴着她的小腿和大腿，她闭着眼睛，专注于你的舌头在她阴茎上的触感。<em>Don't get used to it,</em> you think, <em>this is just preamble.</em> You massage her balls as
				your lips stroke her prick off. You slip a finger between your legs and, a slippery surface waiting for it, decide to move on.
			</p>
			<p>
				You push the girl back down on the bed and clamber atop it. Your legs steeple above her body, and her body rests atop her restrained arms.
				You walk with your knees until you pass over her head. You glance between and behind you. Her pretty face is fixated on the opening between
				your legs. Just perfect, you decide. You bring the two closer together, squatting down until the puffy outer lips of your vulva are nestled
				at the girl's mouth. A tongue lunges at your swollen clit and boxes it playfully; circling it, licking it, putting it back and forth. Her
				lips purse around it and suckle gently. You bear down slightly more as you arch your back and clench her abandoned dick with a firm grasp.
				你和她玩着一场简单而未言明的游戏; 她的舌头轻轻扫过你阴户的整条长度，而你则给了她一记对她
				shaft. She doesn't catch on at first. She alternates between dainty licks, exploratory probes, and suckling kisses. Only on full,
				clit-to-taint glides do you pump her dick. As she grows more desperate to please you, and to be pleased herself, she finally solves the
				puzzle. Soon she moves from quick grazes to full sweeps and is rewarded with her dick being jacked as swiftly as she can stroke her tongue.
			</p>
			<p>
				你'很高兴她赢得了你的游戏，但现在你想要一些东西进入你的体内。不仅仅是刺激你的外阴……而是深入且\n\t\t\t\t实质的东西。你滑回她的身体，将她的阴茎尖端对准现在被她的唾液混合物覆盖的嘴唇。她试图\n\t\t\t\t把她的头从床垫上抬起，用她的嘴唇触碰你皮肤的任何部分，但她't succeed. In fact, you take a hand to her chest
				and hold her in place. With your other hand you ensure her engorged phallus enters you properly. By ${V.showInches === 2 ? "inches" : "centimeters"} you feel it slip deeper. Your
				walls convulse around it, involuntarily. Whenever she seems to speak, you put a finger to her lips. Always she stops speaking; on occasion
				she suckles the fingertip. Now the base of her shaft passes through your inner labia, and she is fully inside you. You rock your clit
				against the manifest protrusion of her dick from her crotch. From barely any motion you slowly build your tempo. You give yourself time
				to explore the body beneath you. You watch its gentle curves and soft form. You pinch the pink buds topping her C-cups and twist playfully.
				She is getting louder, louder than you would have expected from such a dark-clad young woman. She is inside you, deep and substantial, like
				you desired. Her cock plunges inside you and fills the clasping walls of your pussy; 它的顶端深深撞击着敏感的a点
				within you.
			</p>
			<p>
				This was fun, and you enjoyed it, but you have hit a new plateau and need to reach the summit. You dismount the poor girl, sit upright,
				and quickly free her from her leather restraints. Her mouth moves to speak again but a look shuts her up. You lie back onto the bed and pull
				her atop you. Your aren't浪费任何时间，你确保她明白这一点。她站在你双腿之间，再次向你靠拢，\n\t\t\t\t现在更容易深入。你把她的嘴带到你的乳房上，她顺从地吸吮着，持续不断地以你用手引导她臀部的节奏 fucking 你。\n\t\t\t</p>\n\t\t\t<p>\n\t\t\t\t你用双腿缠住她的腿，把她的嘴带到你的嘴唇上。她的 fuck 杆现在有完美的接触，自主地向你体内 pumping，\n\t\t\t\t你将她的身体紧紧搂在怀中，感受着乳房与乳房的接触，汗水滴落在汗水之上，裤子、叹息和她充满欲望的呻吟充满了卧室的空气。就像一个弹簧装置的陷阱，你被触发了，肌肉紧紧地包裹住那根粗壮的阴茎，并 <em>dare</em> 它逃走。唯一逃走的是她的精液，汩汩地流入你的体内。她的背部弓起，似乎像狼人对着满月一样发出呼喊。她用短促的冲刺猛烈地撞击着你的阴道，一阵余波穿过她的身体，又一股热流的精液被释放出来。你将她的头拉回到你的头上，热情地探索你的小 fuck 狼's mouth with your tongue. As the crescendo
				平息后，你们的身体恳求能有短短几分钟的喘息。
			</p>
			<p>
				You wake with her head on your chest. She gives it a petite kiss. She moves to speak and expects you to quiet her, but you do not. "有关\n\t\t\t\t你的另一个传闻。"
			</p>
			<p>
				出于好奇，你问那是什么。
			</p>
			<p>
				"今天就是您的生日。"
			</p>
			<p>
				你轻声笑了笑，但没有回应。
			</p>
			<p>
				"Happy birthday."
			</p>`;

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
