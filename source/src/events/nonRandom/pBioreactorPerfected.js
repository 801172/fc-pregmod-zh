// cSpell:ignore intubations

App.Events.PBioreactorPerfected = class PBioreactorPerfected extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.bioreactorPerfectedID !== 0,
			() => V.bioreactorsAnnounced !== 1,
		];
	}

	actorPrerequisites() {
		return [[
			(s) => s.assignment === Job.DAIRY,
			(s) => s.boobs > 48000,
			(s) => (s.balls === 0 || s.balls >= 10),
			(s) => s.fetish === Fetish.MINDBROKEN,
		]];
	}

	execute(node) {
		let r = [];

		V.nextButton = "Continue";
		V.bioreactorsAnnounced = 1;

		const bioSlave = getSlave(this.actors[0]);

		let bioreactorsXX = 0;
		let bioreactorsXY = 0;
		let bioreactorsHerm = 0;
		let bioreactorsBarren = 0;
		if (bioSlave.ovaries === 1) {
			if (bioSlave.balls === 0) {
				bioreactorsXX = 1;
			} else {
				bioreactorsHerm = 1;
			}
		} else {
			if (bioSlave.balls === 0) {
				bioreactorsBarren = 1;
			} else {
				bioreactorsXY = 1;
			}
		}
		const {
			His, He,
			his, he, him,
		} = getPronouns(bioSlave);
		const {
			HeA, HisA,
			heA, hisA, girlA, himselfA, womanA
		} = getPronouns(assistant.pronouns().main).appendSuffix("一个");

		r.push(`当你需要安静和平静来解决一个困难的问题时，有时你会花几分钟在 ${V.dairyName}里来回踱步。那巨大的、柔软而沉重的乳房随着每一次呼吸轻轻摇晃，令人心跳加速，而机器挤奶的咕噜声、机器喂食的咀嚼声以及机器性交时那令人作呕的抽插声，不断刺激着你的感官，让你的思维变得狂躁而混乱。当你今天第一次走到一排机器的尽头时，你转身再次走回去，然后注意到 ${V.assistant.name}的`);
		if (V.assistant.personality <= 0) {
			r.push(`你这一排最后一头奶牛对面的屏幕上显示着一个符号，正柔和地发光以引起你的注意。`);
		} else {
			switch (V.assistant.appearance) {
				case "monstergirl":
					r.push(`在你这一排最后一头奶牛对面的屏幕上，可以看到怪物 ${girlA} 的头像，${hisA} 用其中一只手和几根 ${hisA} 的头发触须愉快地挥手，以引起你的注意。`);
					break;
				case "shemale":
					r.push(`Shemale 角色的虚拟形象出现在你面前最后一排牛的屏幕上，向你挥手示意。（${HisA} 次弹跳挥手使 ${hisA} 根永远坚挺的阴茎也跟着摇摆。）`);
					break;
				case "amazon":
					r.push(`在与你隔着队列中最后一头奶牛相对的屏幕上，可见一个亚马逊化身正上下蹦跳，想引起你的注意。`);
					break;
				case "businesswoman":
					r.push(`商业 ${womanA} 的虚拟形象出现在你面前最后一排牛的屏幕上，礼貌地向你挥手，指着 ${hisA} 手中的平板电脑。`);
					break;
				case "fairy":
					r.push(`仙子化身出现在你面前最后一排牛的屏幕上，精力充沛地挥手，并指向${heA}正坐在上面的平板电脑。`);
					break;
				case "pregnant fairy":
					r.push(`屏幕上显示着一个怀孕的仙女化身，她站在你所在行的最后一头牛旁边，精力充沛地挥手，并指着一块${heA}正坐在上面的平板。`);
					break;
				case "goddess":
					r.push(`女神的化身在你面前最后一头牛的屏幕上可见，优雅地向你挥手，举起了一只${hisA}滴着乳汁的乳房。`);
					break;
				case "hypergoddess":
					r.push(`女神的化身出现在你面前最后一排牛的屏幕上；${heA}正在用力地挤着${himselfA}，试图引起你的注意。`);
					break;
				case "loli":
					r.push(`在你这一排最后一头奶牛对面的屏幕上，可以看到一个孩童化身正上下蹦跳，想引起你的注意。`);
					break;
				case "preggololi":
					r.push(`在与你隔着这一排最后一头牛的屏幕上，可以看到一个孩童化身，正把${hisA}的手臂举过${hisA}头顶挥舞。`);
					break;
				case "angel":
					r.push(`在你这一排最后一头乳牛对面的屏幕上，可以看到天使化身正挥舞着 ${hisA} 的手臂、拍打着 ${hisA} 的翅膀。`);
					break;
				case "cherub":
					r.push(`在你这一排最后一只奶牛对面的屏幕上可以看到一个小天使头像，它来回飘动，同时挥动着${hisA}只手。`);
					break;
				case "incubus":
					r.push(`在你对面那排最后一头母牛另一侧的屏幕上，可见梦魔化身，他一只手漫不经心地揉弄${hisA}的鸡巴，另一只手向你招手。`);
					break;
				case "succubus":
					r.push(`魅魔化身出现在你这一排最后一头奶牛对面的屏幕上；${heA}正开心地朝你露屁股。`);
					break;
				case "imp":
					r.push(`在你这一排最后一头奶牛对面的屏幕上，可见一个顽皮的虚拟形象，一边来回飞舞一边挥动着${hisA}的手。`);
					break;
				case "witch":
					r.push(`在你这一排最后一头牛的对面屏幕上，可以看到女巫头像，正一边上下跳动，一边在 ${hisA} 头顶挥舞 ${hisA} 手臂。`);
					break;
				case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
					r.push(`在从你数过去那一排最后一头奶牛对面的屏幕上，可以看到头像；${heA} 已在 ${hisA} 的身体上生出了无数闪烁的结节。`);
					break;
				case "schoolgirl":
					r.push(`学校 ${girlA} 的虚拟形象出现在你面前最后一排牛的屏幕上，可爱地向你挥手，指着 ${hisA} 手中的平板电脑。`);
					break;
				default:
					r.push(`符号显示在隔着队列最后一头奶牛、与你相对的屏幕上，旋转着并发出柔和的光，以引起你的注意。`);
			}
		}
		App.Events.addParagraph(node, r);
		r = [];
		if (V.assistant.personality <= 0) {
			if (V.PC.title === 1) {
				r.push(`"Sir,"`);
			} else {
				r.push(`"Madam,"`);
			}
			r.push(`${heA}说：“我有件事需要你注意，关于这个奴隶。”`);
		} else {
			if (V.PC.title === 1) {
				r.push(`"Sir,"`);
			} else {
				r.push(`"Ma'am,"`);
			}
			r.push(`${heA}说：“我想问你一些关于这个奴隶的事。”`);
		}
		r.push(`你停下来考虑这头牛，从${his}巨大的乳房到${his}`);
		if (bioSlave.balls >= 10 && bioSlave.scrotum > 0) {
			r.push(`swollen balls`);
		} else if (bioSlave.vagina > -1) {
			r.push(`slavering cunt`);
		} else {
			r.push(`distended stomach`);
		}
		r.push(`到 ${his} 装满 dildo 的肛门。`);
		if (V.assistant.personality <= 0) {
			r.push(`"这个奴隶永久依赖于 ${his} 的挤奶机，"它继续说道。"${He} 无法被移除，除非付出不经济的费用，而且在别处使用的机会不大。此外，没有什么可以再让 ${his} 的乳房变得更`);
			if (bioSlave.balls >= 10) {
				r.push(`更大或${his}的睾丸是否更有成效。`);
			} else if (bioSlave.ovaries === 1) {
				r.push(`更大或${his}的子宫更有生育力。`);
			} else {
				r.push(`bigger.`);
			}
			r.push(`${His}的发育基本已经定型，可以将其正式确定。${He}可被重新指定为设备。除了${his}的指定之外，这几乎不会带来什么变化：机器在${his}药物、未来的插管等方面会稍微不那么谨慎。${He}将从奴隶列表中移除。"`);
		} else {
			r.push(`“${He}绝不会离开这里，除非做手术。就算做了，${he}也已经几乎忘了一切，${he}也找不回来了。”`);
			switch (V.assistant.appearance) {
				case "monstergirl":
					r.push(`怪物${girlA}在屏幕上摆出${himselfA}的位置，制造出一种视错觉，看起来就像是${heA}在轻轻抚摸奴隶的肩膀。${HeA}神情专注，仿佛在冥想。`);
					break;
				case "shemale":
					r.push(`屏幕上的扶她摆出${himselfA}的姿势，制造出一种视觉错觉，看起来就像${heA}正在轻柔地抚摸奴隶的肩膀。${HeA}看起来一反常态地沉思着。`);
					break;
				case "amazon":
					r.push(`亚马逊女战士在屏幕上调整${himselfA}的位置，制造出一种视觉错觉，让人看起来像是${heA}在轻轻抚摸奴隶的肩膀。${HeA}看起来若有所思。`);
					break;
				case "businesswoman":
					r.push(`那位商务${womanA}将${himselfA}摆到屏幕上的位置，制造出一种视觉错觉，使${heA}看起来像是在轻轻抚摸奴隶的肩膀。${HeA}显得若有所思。`);
					break;
				case "fairy":
					r.push(`仙子将${himselfA}摆放在屏幕上，制造出一种视觉错觉，看起来就像${heA}正站在${his}的肩膀上，并抱着${his}的脸颊。`);
					break;
				case "pregnant fairy":
					r.push(`怀孕的仙子在屏幕上调整${himselfA}的位置，制造出一种视觉错觉，让人看起来像是${heA}站在${his}的肩膀上并抱着${his}的脸颊。`);
					break;
				case "goddess":
					r.push(`女神在屏幕上调整${himselfA}的位置，制造出一种视觉错觉，让人看起来像是${heA}在轻轻爱抚奴隶的肩膀。${HeA}看起来若有所思。`);
					break;
				case "hypergoddess":
					r.push(`女神在屏幕上调整${himselfA}的位置，制造出一种视觉错觉，让人看起来像是${heA}在轻轻爱抚奴隶的肩膀。${HeA}看起来若有所思。`);
					break;
				case "loli":
					r.push(`小${girlA}将${himselfA}摆到屏幕上的位置，制造出一种视觉错觉，使${heA}看起来像是在轻轻抚摸奴隶的肩膀。${HeA}显得若有所思。`);
					break;
				case "preggololi":
					r.push(`小${girlA}将${himselfA}摆到屏幕上的位置，制造出一种视觉错觉，使${heA}看起来像是在轻轻抚摸奴隶的肩膀。${HeA}显得若有所思。`);
					break;
				case "angel":
					r.push(`天使在屏幕上调整${himselfA}的位置，制造出一种视错觉，让人看起来像是${heA}在轻柔地抚摸那名奴隶。${HeA}看起来若有所思。`);
					break;
				case "cherub":
					r.push(`小天使把${himselfA}摆在屏幕上，制造出一种视觉错觉，让人看起来像是${heA}悬浮在奴隶上方，轻轻抚摸着奴隶的肩膀。${HeA}看上去若有所思。`);
					break;
				case "incubus":
					r.push(`梦魔将${himselfA}摆到屏幕上的位置，制造出一种视觉错觉，使${heA}看起来像是在轻轻揉捏奴隶的臀部。${HeA}一反常态地显得若有所思。`);
					break;
				case "succubus":
					r.push(`魅魔将 ${himselfA} 放置在屏幕上，制造出一种视觉错觉，让人看起来像是 ${heA} 正在奴隶的头上休息着 ${hisA} 的乳房。${HeA} 看起来出奇地冥想.`);
					break;
				case "imp":
					r.push(`小鬼将${himselfA}摆放在屏幕上，制造出一种视错觉，看起来像是${heA}在奴隶上方悬浮时轻轻揉着他们的肩膀。${HeA}显得一反常态地沉思。`);
					break;
				case "witch":
					r.push(`女巫调整${himselfA}在屏幕上的位置，制造出一种视觉错觉，看起来像是${heA}在轻抚奴隶的肩膀。${HeA}看起来若有所思。`);
					break;
				case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
					r.push(`它在屏幕上定位${himselfA}，以创造一个光学幻觉，使它看起来像${heA}正用肉质触手温柔地抚摸奴隶的乳房和生殖器。${HeA}看起来出奇地冥想。`);
					break;
				case "schoolgirl":
					r.push(`学校${girlA}在屏幕上摆放${himselfA}，制造出一种视觉错觉，看起来就像${heA}在轻轻抚摸奴隶的肩膀。${HeA}看起来一反常态地沉思。`);
					break;
				default:
					r.push(`屏幕上的符号向下消散，在奴隶身后形成柔和的背光。`);
			}
			r.push(`“${He}很美，不是吗，${he}？完美。已经没有什么可做的了，能让${his}的乳房再`);
			if (bioSlave.balls >= 10) {
				r.push(`更大或${his}的蛋蛋是否更有成效`);
			} else if (bioSlave.ovaries === 1) {
				r.push(`更大或${his}的子宫是否更有成效`);
			} else {
				r.push(`bigger.`);
			}
			r.push(`${He}已经彻底完成，${he}现在是这台机器的一部分，而${he}永远都只会是这样。我可以让这个身份正式化，`);
			if (V.PC.title === 1) {
				r.push(`Sir.`);
			} else {
				r.push(`Ma'am.`);
			}
			r.push(`我会把${him}重新指定为设备。除了名义上的变化外，不会有太大区别。我只是在${his}药物、未来的插管之类的事情上稍微不那么谨慎。但就奴隶用途而言，${he}就不存在了。永远只是${V.dairyName}的一部分。或者，直到${he}磨损耗尽。`);
			if (V.retirementAge - bioSlave.physicalAge <= 3) {
				r.push(`in a few years."`);
			} else if (V.retirementAge - bioSlave.physicalAge <= 10) {
				r.push(`in a decade or so."`);
			} else if (V.retirementAge - bioSlave.physicalAge >= 20) {
				r.push(`在几十年后。"`);
			} else {
				r.push(`in."`);
			}
		}

		App.Events.addParagraph(node, r);

		const choices = [];
		choices.push(new App.Events.Result(`照做，并对所有已最大化改造的乳奴都照做`, doAll, isShelterSlave(bioSlave) ? `这将违反你与奴隶收容所的合同。` : ``));
		choices.push(new App.Events.Result(`否，保持 ${him} 为 ${he} 不变`, no));
		App.Events.addResponses(node, choices);

		function doAll() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你的助手停顿了一下，然后说道："重新指定完成，${properTitle()}。这台挤奶机已经配备了生物组件。预计这种组合可以产生大约`);
			if (bioSlave.balls > 0) {
				r.push(`${1000 * Math.trunc((3 * 52 * (V.retirementAge - bioSlave.physicalAge)) / 1000)}升精液，`);
			}
			if (bioSlave.ovaries === 1) {
				r.push(`${100 * Math.trunc((52 * (V.retirementAge - bioSlave.physicalAge)) / 100)}升的阴道分泌物，`);

				r.push(`${5 * (V.retirementAge - bioSlave.physicalAge)} 名奴隶，`);
			}
			r.push(`以及在${V.retirementAge - bioSlave.physicalAge}年期间产出${1000 * Math.trunc((300 * 52 * (V.retirementAge - bioSlave.physicalAge)) / 1000)}升乳汁，之后其生物组件必须更换。"`);
			if (V.assistant.personality > 0) {
				switch (V.assistant.appearance) {
					case "monstergirl":
						r.push(`${HisA} 化身以近乎母性的慈爱看着新装备，${hisA} 的触手头发隐隐扭动着。`);
						break;
					case "shemale":
						r.push(`${HisA}的化身坐下来，拿出一杯牛奶。${HeA}一口气喝光，然后开始自慰。`);
						break;
					case "amazon":
						r.push(`${HisA}的化身坐下，骨饰叮当作响，掏出一皮囊奶，长长地喝了一口。`);
						break;
					case "businesswoman":
						r.push(`${HisA} 化身站在屏幕上，带着满意的神情看着新装备。`);
						break;
					case "fairy":
						r.push(`${HisA}的头像四处悬浮，哼着小曲检查新装备。`);
						break;
					case "pregnant fairy":
						r.push(`${HisA}的头像在周围盘旋，哼着轻柔的曲调，同时检查新装备。`);
						break;
					case "goddess":
						r.push(`${HisA}的虚拟形象坐下来，揉捏着${hisA}的乳汁丰富的乳房，以示同情，而${heA}在观察新设备时流露出一丝模拟的嫉妒。`);
						break;
					case "hypergoddess":
						r.push(`${HisA}的虚拟形象坐下来，揉捏着${hisA}的乳汁丰富的乳房，以示同情，而${heA}在观察新设备时流露出一丝模拟的嫉妒。`);
						break;
					case "loli":
						r.push(`${HisA} 化身坐下来，难过地揉着 ${hisA} 平坦的胸部，而 ${heA} 则看着新装备。`);
						break;
					case "preggololi":
						r.push(`${HisA}的虚拟形象坐下来，捏着${hisA}的乳汁丰富的乳头，以示同情，而${heA}在观察新设备时流露出一丝模拟的嫉妒。`);
						break;
					case "angel":
						r.push(`${HisA}的头像脸红了，因为${heA}正看着新设备。"${He}会喂饱这么多饥饿的嘴……"`);
						break;
					case "cherub":
						r.push(`看到新装备时，${HisA}的头像脸红了。${HeA}因这变态景象迅速把${hisA}的脸埋进${hisA}的手掌里。`);
						break;
					case "incubus":
						r.push(`${HisA}的化身开始对着新的生物反应器自慰。${HeA}朝你抛来一个得意笑容，“但你最喜欢的是我的乳汁，对吧？”`);
						break;
					case "succubus":
						r.push(`${HisA} 的虚拟形象抚摸 ${hisA} 的乳房，持续地让它们膨胀，直到 ${hisA} 的乳头涌出乳汁。"我的乳汁永远是你最爱的。"`);
						break;
					case "imp":
						r.push(`${HisA}的头像对着新装备舔了舔${hisA}嘴唇，渴望品尝它。`);
						break;
					case "witch":
						r.push(`${HisA}的虚拟形象坐下来，将${hisA}的手放在${hisA}的乳房上，想知道是否也能让${heA}的乳房变得丰满且有奶。`);
						break;
					case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
						r.push(`${HisA}化身的乳房开始稳步膨胀，${hisA}的腹部不久也跟着变大。一旦其大小与新设备相近，一对触手便从${hisA}的背部伸出，夹住${hisA}的乳头，急切地从${hisA}不自然的乳房中吮吸乳汁。`);
						break;
					case "schoolgirl":
						r.push(`${HisA} 的化身坐下来，尴尬地看着新设备。学校${girlA} 脸红起来，开始自慰。`);
						break;
					default:
						r.push(`${HisA} 的化身符号再次温和地旋转，与新装备的乳房的波动同步。`);
				}
			}
			r.push(`以后随时可以从 ${V.dairyName} 界面中禁用重新指定。`);
			V.bioreactorsXX += bioreactorsXX;
			V.bioreactorsXY += bioreactorsXY;
			V.bioreactorsHerm += bioreactorsHerm;
			V.bioreactorsBarren += bioreactorsBarren;
			if (isShelterSlave(bioSlave)) {
				V.shelterAbuse++;
			}
			removeSlave(bioSlave);
			V.createBioreactors = 1;
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function no() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`"是的，${(V.PC.title === 1) ? "sir" : "ma'am"}，"你的助手确认道，"如果你重新考虑，这个选项仍可从${V.dairyName}的控制界面进入。"`);

			App.Events.addParagraph(frag, r);
			return frag;
		}


		App.UI.DOM.appendNewElement("h3", node, `${His} records...`);
		/* Copied and modified from dairyReport, should be kept in sync manually to be*/

		/* Income section */
		let cash = 0;

		/* Cum */
		let seed = (100 * bioreactorsXY) + (100 * bioreactorsHerm);
		if (V.arcologies[0].FSPastoralistLaw === 1) {
			cash += seed * random(40, 50);
		} else if (FutureSocieties.isActive('FSPastoralist')) {
			cash += seed * (random(25, 35) + Math.trunc(V.arcologies[0].FSPastoralist / 10));
		} else {
			cash += seed * random(25, 35);
		}

		/* FemCum */
		seed = (2 * bioreactorsXX) + (2 * bioreactorsHerm);
		if (V.arcologies[0].FSPastoralistLaw === 1) {
			cash += seed * random(40, 50);
		} else if (FutureSocieties.isActive('FSPastoralist')) {
			cash += seed * (random(25, 35) + Math.trunc(V.arcologies[0].FSPastoralist / 10));
		} else {
			cash += seed * random(25, 35);
		}

		/* Milk */
		seed = (800 * bioreactorsXX) + (700 * bioreactorsBarren) + (600 * bioreactorsXY) + (600 * bioreactorsHerm);
		if (FutureSocieties.isActive('FSPastoralist')) {
			if (V.arcologies[0].FSPastoralistLaw === 1) {
				cash += seed * (13 + Math.trunc(V.arcologies[0].FSPastoralist / 30));
			} else {
				cash += seed * (8 + Math.trunc(V.arcologies[0].FSPastoralist / 30));
			}
		} else {
			cash += seed * 9;
		}
		App.UI.DOM.appendNewElement("p", node,
			App.Events.makeNode([`作为生物反应器，她可能毛收入${cashFormatColor(cash)}，成本仅${cashFormatColor(-100)}，带来${cashFormatColor(cash - 100)}`]),
			["indent", "note"]
		);

		App.UI.DOM.appendNewElement("p", node, `${His} 当前任务是 ${bioSlave.assignment}${(V.assignmentRecords[bioSlave.ID]) ? `, and before that to ${V.assignmentRecords[bioSlave.ID]}` : ""}.`, "indent");

		node.append(slaveExpenses(bioSlave));
	}
};
