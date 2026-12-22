App.Facilities.MasterSuite.masterSuite = class MasterSuite extends App.Facilities.Facility {
	constructor() {
		const masterSuite = App.Entity.facilities.masterSuite;
		const decommissionHandler = () => {
			V.masterSuite = 0;
			V.masterSuiteUpgradeLuxury = 0;
			V.masterSuitePregnancySlaveLuxuries = 0;
			V.masterSuiteDecoration = "standard";
			V.masterSuitePregnancyFertilityDrugs = 0;
			V.masterSuitePregnancyFertilitySupplements = 0;
			V.masterSuiteUpgradePregnancy = 0;
			V.masterSuiteHyperPregnancy = 0;
		};

		super(
			masterSuite,
			decommissionHandler,
		);

		V.nextButton = "返回主界面";
		V.nextLink = "Main";
		App.UI.StoryCaption.encyclopedia = "主卧套房";

		this.pregnantSlaves = 0;
		this.pregnantWithMultiples = 0;
		this.hyperPregnantSlaves = 0;
		this.currentSlaves = App.Utils.sortedEmployees(App.Entity.facilities.masterSuite);

		if (S.Concubine && S.Concubine.pregKnown) {
			this.pregnantSlaves++;

			if (S.Concubine.pregType > 1) {
				this.pregnantWithMultiples++;
			}

			if (S.Concubine.pregType > 1 && S.Concubine.bellyPreg >= 300000) {
				this.hyperPregnantSlaves++;
			}
		}

		for (const slave of this.currentSlaves) {
			if (slave.pregKnown) {
				this.pregnantSlaves++;

				if (slave.pregType > 1) {
					this.pregnantWithMultiples++;
				}

				if (slave.pregType > 1 && slave.bellyPreg >= 300000) {
					this.hyperPregnantSlaves++;
				}
			}
		}
	}

	/** @returns {HTMLDivElement} */
	get slaves() {
		const div = document.createElement("div");
		if (this.facility.manager) {
			div.append(App.UI.SlaveList.displayManager(this.facility));
		}
		div.append(App.UI.SlaveList.listSJFacilitySlaves(this.facility, passage(), true, undefined, App.UI.SlaveList.Decoration.personalAttention));
		return div;
	}

	/** @returns {string} */
	get intro() {
		const text = [];

		const avg = App.Utils.masterSuiteAverages();

		text.push(`${this.facility.nameCaps} 已配备`, this.decorations);

		if (V.masterSuiteUpgradeLuxury === 1) {
			text.push(`这里充满了各种奢侈品。这里的奴隶无忧无虑、不愁吃穿，除了自由之外应有尽有。他们唯一的职责就是取悦你，并照看套房和彼此。`);

			if (this.currentSlaves.length > 2) {
				text.push(`这里满是忙碌的奴隶，数量多到可以轮班让自己保持完美状态，随时供你取乐。此刻没有待命的奴隶正在打扮自己、打扫清洁或服侍他人。`);

				if (this.pregnantSlaves > 2 && this.pregnantWithMultiples < 2) {
					text.push(`许多奴隶都怀孕了，她们走来走去，自豪地展示着自己的肚子和里面正在孕育的新奴隶。`);
				} else if (this.hyperPregnantSlaves > 2) {
					text.push(`许多奴隶都怀着多胞胎，肚子很大，如果能走动的话，她们会摇摇摆摆地走来走去，自豪地展示着她们膨胀鼓起的肚子，以及其中正在成长的下一代奴隶。`);
				} else if (this.pregnantWithMultiples > 2) {
					text.push(`许多奴隶怀有多胞胎，她们骄傲地走来走去，展示着隆起的腹部以及在其中成长的下代奴隶。`);
				}
			} else if (this.currentSlaves.length > 0) {
				text.push(`这里人口稀少，因此这里的少数奴隶必须努力工作、动作迅速，以确保各种各样的性奴隶都完美无缺，随时准备供你享乐。`);
			} else {
				text.push(`你的奴隶没有在这里服务的。`);
			}
		} else if (V.masterSuiteUpgradeLuxury === 2) {
			text.push(`然而，套房真正的焦点是这个fuckpit。这个位于地板中央的阶梯式凹陷处`);

			if (this.currentSlaves.length > 3) {
				text.push(`房间里堆满靠垫，套间里所有没在睡觉、吃饭或洗澡的奴隶也都聚在这里。`);

				if (avg.energy > 90) {
					text.push(`他们正在热烈地进行群体性行为；其中大多数人都在同时进行着性交和被性交。`);
				} else if (avg.energy > 60) {
					text.push(`他们正在群交；其中大多数人正同时与不止一个伴侣发生性接触。`);
				} else {
					text.push(`他们正慵懒地进行群交；不止一个奴隶在打瞌睡，而另一个在抚摸他们的身体。`);
				}
				if (avg.energy > 90) {
					text.push(`这个坑设有自动清洁系统，这是非常必要的。`);

					if (avg.dick > 4) {
						text.push(`由于 粪坑 中有如此多巨大的阴茎，每个可用的孔都会被频繁地猛烈地 做爱。`);
					}

					if (avg.cum > 4) {
						text.push(`奴隶的身体被精液覆盖得越来越多，白色液体从他们的孔洞中不断滴落，直到他们停下来去洗澡。`);
					}

					if (avg.milk > 4000) {
						text.push(`其中大多数人都无法摆脱（或无法逃脱）正常的机器挤奶，因此每当有人触碰他们时，他们那柔软、充满的乳房就会喷出乳汁。最底层的fuckpit是一个乳池。`);
					}
				}

				if (this.pregnantSlaves > 2 && this.pregnantWithMultiples < 2) {
					text.push(`许多奴隶怀孕了，其中不止一人将脸埋在下方隆起的孕妇腹部之间，同时温柔地按摩着自己的阴部。`);
				} else if (this.hyperPregnantSlaves > 2) {
					text.push(`许多奴隶都怀孕了，怀有多个孩子，其中不止一个奴隶的面部埋在下面一个腹部沉重的女性的阴道中，同时她温柔地按摩着自己膨胀的、扭动的腹部。`);
				} else if (this.pregnantWithMultiples > 2) {
					text.push(`许多奴隶怀孕了多个孩子，其中不止一个人将脸埋在隆起的腹部下方，而她自己则温柔地按摩着自己膨胀的肚子。`);
				}
			} else if (this.currentSlaves.length > 0) {
				text.push(`里面有几个看起来很孤独的性玩具，被靠垫远远地 outnumber 了。`);
			} else {
				text.push(`荒凉且无人居住。`);
			}
		} else {
			if (this.currentSlaves.length > 2) {
				text.push(`这里满是忙碌的奴隶，数量多到可以轮班让自己保持完美状态，随时供你取乐。此刻没有待命的奴隶正在打扮自己、打扫清洁或服侍他人。`);

				if (this.pregnantSlaves > 2 && this.pregnantWithMultiples < 2) {
					text.push(`许多奴隶都怀孕了，她们走来走去，自豪地展示着自己的肚子和里面正在孕育的新奴隶。`);
				} else if (this.hyperPregnantSlaves > 2) {
					text.push(`许多奴隶都怀着多胞胎，肚子很大，如果能走动的话，她们会摇摇摆摆地走来走去，自豪地展示着她们膨胀鼓起的肚子，以及其中正在成长的下一代奴隶。`);
				} else if (this.pregnantWithMultiples > 2) {
					text.push(`许多奴隶怀有多胞胎，她们骄傲地走来走去，展示着隆起的腹部以及在其中成长的下代奴隶。`);
				}
			} else if (this.currentSlaves.length > 0) {
				text.push(`这里人口稀少，因此这里的少数奴隶必须努力工作、动作迅速，以确保各种各样的性奴隶都完美无缺，随时准备供你享乐。`);
			} else {
				text.push(`你的奴隶没有在这里服务的。`);
			}
		}

		return text.join(' ');
	}

	/** @returns {string} */
	get decorations() {
		/** @type {FC.Facilities.Decoration} */
		let FS = null;

		if (V.masterSuiteUpgradeLuxury === 1) {
			FS = {
				"Roman Revivalist": `就像一位罗马皇帝的公寓。一间小神龛供奉着${properMaster()}所信仰的旧神，位于侧室，地面是带有情色图案的马赛克。最引人注目的是几组低矮的沙发，摆放在一起，可以容纳许多裸体。`,
				"Neo-Imperialist": `作为一间配得上现代帝王的公寓。最高科技装饰着每一处空间，让你即使待在自己的房间里，也能与生态城的其他地方——你初生的帝国——保持持续联络。${properMaster()}的套房是一座精心打造的圣殿，纪念你的诸多胜利；里面摆着许多矮榻，足以容纳整个后宫，你家族的旗帜悬挂在四周，如同锁链般束缚着每一个进入者。你私人公寓的核心装饰是一幅巨大的挂毯，采用古典风格设计，描绘了你的生态城从崩溃的旧世界一路建立至今的历程，而你头戴金冠，站在欢呼的庞大人群上方，脚踏着那些曾经反抗你、如今跪倒在地的敌人。你不禁想了一会儿，随着生态城进一步发展，自己是否还得委托制作更多挂毯，让每一寸墙壁都铭刻着你至高无上的荣耀与那些被你征服者的惨叫与泪水。`,
				"Aztec Revivalist": `作为这座城市的阿兹特克文化、精神与军事领袖，你享有极大的宽纵。${properMaster()}的房间被打造来满足你，如同人民真正的神。`,
				"Egyptian Revivalist": `仿照古埃及宫殿的王室房间。侧室里有一座供奉${properMaster()}所偏爱的古老神明的小神龛，亚麻帷幔装饰着墙壁和天花板。一张气派的檀香木床占据房间中央。`,
				"Edo Revivalist": `采用江户时代城堡最深处房间的简朴风格。纸拉门在其大片中央空间周围隔出许多小隔间。在那里，一张矮床周围铺着许多垫子，供仆从跪侍他们的 ${properMaster()}。`,
				"Arabian Revivalist": `如同迷人的阿拉伯奢华氛围。空间中央有一张华丽的镀金床，上面堆满了丝绸枕头，供裸体身体躺卧。轻柔的窗帘在温暖而浓烈的微风中轻轻飘动。`,
				"Chinese Revivalist": `仿佛它是紫禁城最深处的圣所。一张巨大的床占据了中央空间。墙壁是华丽的金色手工雕刻屏风，角落蹲伏着受宠神祇的沉重玉像。`,
				"Antebellum Revivalist": `配有厚重的黑色橡木家具，雕刻精美，并镶嵌着珍珠母贝。一张挂着薄纱雪纺窗帘的带顶篷大床是中心摆设。一个舒适的休息区，显眼地摆放着一张铺有深紫色织物的皇家卧榻，位于一座大理石立面的华丽壁炉旁。由从北美进口的异域硬木做框的大窗户，提供了下方生态建筑的绝佳俯视视野。`,
				"Chattel Religionist": `布置成一处由冰冷石头和坚硬木材构成的肃穆场所。一束阳光照亮巨大的石台，石台用作床铺，忏悔者在此将自己的身体献给${properMaster()}。`,
				"Degradationist": `带有哥特式的宏伟气派。血红色的软垫和硬木的威压盘踞在空间中央，表现为一张巨大的四柱床，挂着锁子甲帘幕。`,
				"Repopulationist": `布置得十分舒适，备有许多靠垫和座椅，供怀孕的奴隶躺卧休憩。各种专用玩具以及乳液和乳霜一应俱全。套房中央有一张巨大、加固过的低矮床铺。`,
				"Eugenics": `舒适地布置，有许多易于清洁的皮革，以及大量工具、玩具和润滑剂，让与奴隶女孩做爱变得非常有趣。套房中央有一张巨大的床，床下隐藏的隔间里装有避孕套和杀精剂。`,
				"Asset Expansionist": `舒适，配有许多易于清洁的皮革，以及大量工具、玩具和润滑剂，让与丰满奴隶的性爱尽可能有趣。套房中央有一张巨大的床，经过加固。`,
				"Transformation Fetishist": `舒适，配有许多易于清洁的皮革，以及大量工具、玩具和润滑剂，让与无脑奴隶的性爱尽可能有趣。套房中央有一张巨大的床，经过加固。`,
				"Gender Radicalist": `舒适，配有大量易于清洁的皮革以及充足的器具、玩具和润滑剂，让肛交女奴变得乐趣十足。套房中央有一张大床，带有用于束缚那些不想被肛交的女奴的绑带，不过目前都被隐藏起来了。`,
				"Gender Fundamentalist": `舒适，配有大量易于清洁的皮革以及充足的器具、玩具和润滑剂，让操女奴变得惬意愉快。套房中央有一张大床，带有用于束缚那些不想被操的女奴的绑带，不过目前都被隐藏起来了。`,
				"Physical Idealist": `用作供奉主人身体的圣殿。墙上排列着运动奖杯和昔日胜利的照片。房间中央有一张大床，几乎到处都有镜子，包括床顶的天花板上。`,
				"Supremacist": `就像${V.arcologies[0].FSSupremacistRace}人故国宫殿里的王室卧房。一张巨大的四柱床占据了整个空间。`,
				"Subjugationist": `像旧时那些偏爱${V.arcologies[0].FSSubjugationistRace}奴隶的国家里宫殿的王室卧室。一张巨大的四柱床占据了主要空间。`,
				"Paternalist": `舒适，配有大量易于清洁的皮革，以及充足的器具、玩具和润滑剂，让与奴隶的性爱双方都能享受。`,
				"Pastoralist": `舒适，配有许多易于清洁的皮革，以及充足的各类工具、玩具和润滑剂。房间中央是一张巨大的加固床，采用分段式设计，因此可以在喷奶的母牛们在其余部分嬉闹时清洁其中一部分。`,
				"Maturity Preferentialist": `舒适地，配有优雅的性玩具和专为吸引成熟性奴隶而设计的香氛润滑剂。这个空间被一张宽大柔软的床占据，枕头供应充足。这是与一群熟女后宫放松的完美场所。`,
				"Youth Preferentialist": `舒适地，配有粉彩色性玩具和专为吸引热切的年轻性奴隶而设计的调味润滑剂。这个空间被一张宽大加固的床占据，没有靠垫或床单，因为它们只会妨碍充满活力的性爱。`,
				"Body Purist": `舒适，配有大量易于清洁的皮革，以及充足的工具、玩具和润滑剂，让与奴隶的性爱双方都能享受。空间中央是一张铺着柔软床单的大床。`,
				"Slimness Enthusiast": `舒适，配有大量易于清洁的皮革，以及充足的工具、玩具和润滑剂，让与奴隶的性爱双方都能享受。空间中央是一张铺着柔软床单的大床。`,
				"Hedonistic": `舒适地，设有许多休息室，供肥胖的奴隶放松。${V.arcologies[0].FSHedonisticDecadenceResearch === 1 ? `房间各处都备有盛着食物和点心的托盘，并且` : `你的后宫随时可以取用奴隶食物，而供你享用的食物托盘则`}始终触手可及。套房中央有一张巨大、加固、贴近地面的床。`,
				"Intellectual Dependency": `舒适，配有大量易于清洁的皮革，以及充足的易用工具、玩具和润滑剂，让与无脑奴隶的性爱尽可能有趣而简单。套房中央有一张巨大的床，经过了加固。`,
				"Slave Professionalism": `舒适地，配有复杂的性玩具和工具，由熟练的手使用时能最大化快感。空间主要被一张宽大柔软的床占据，枕头供应充足。其余部分则用于完善自我，并不断提升${properMaster()}的地位。`,
				"Petite Admiration": `舒适，配有充足的各类工具、玩具、润滑剂，以及一大群踏脚凳，连最矮的奴隶也能照顾到。套房中央有一张巨大、加固且低矮的床。`,
				"Statuesque Glorification": `很舒适，不过是为身材较高的奴隶设计的。矮个奴隶会发现这些家具，以及房间的中心摆设——一张巨大的四柱床，都高得令他们望尘莫及。`,
				"standard": `风格精致而实用。房间以一张巨大的床为主，许多奴隶可以在床上侍奉${properTitle()}，然后依偎在一起。`,
			};
		} else if (V.masterSuiteUpgradeLuxury === 2) {
			FS = {
				"Roman Revivalist": `像罗马皇帝的公寓。侧室里有一座供奉${properTitle()}所偏爱旧神的小神龛，地板是色情马赛克。`,
				"Neo-Imperialist": `作为一座配得上现代皇帝的公寓。最尖端的技术装点着每个空间，让你即使身在房中，也能与生态建筑的其他部分——你初生的帝国——保持不间断的联系。${properMaster()} 的套房是一座精心打造的圣殿，纪念你的诸多胜利；里面有一张悬挂着金色床柱的大床，你家族的旗帜悬在四周，仿佛在向你臣服。你私人公寓的核心是一幅巨大的挂毯，采用古代风格设计，描绘了你的生态建筑从崩溃的旧世界诞生直至今日的历程，而你头戴金冠，站在欢呼的巨大人群之上，汗水顺着你的额头滑落，滴落在那幅挂毯上，仿佛在为你的统治献上贡品。你一时心想，随着生态建筑进一步发展，自己是否还得再定制更多挂毯，让每一块布料都浸透你的荣耀与权力。`,
				"Aztec Revivalist": `作为这座城市的阿兹特克文化、精神与军事领袖，你享有极大的宽纵。${properTitle()}的房间被打造得足以取悦你，让你如同人民心中真正的神祇。`,
				"Egyptian Revivalist": `仿照古埃及宫殿中的王室房间布置。侧室里有一座供奉${properTitle()}所偏爱的古老神明的小神龛，亚麻帷幔装饰着墙壁和天花板。`,
				"Edo Revivalist": `采用江户时代城堡最内层房间的简朴风格。宣纸屏风将围绕中央大空间的许多小隔间分隔开来。`,
				"Arabian Revivalist": `宛如一层迷人的阿拉伯式颓靡薄雾。薄纱窗帘在温暖而醉人的微风中飘动。`,
				"Chinese Revivalist": `仿佛这里是紫禁城最深处的圣所。墙壁是华丽的手工雕刻鎏金屏风，受宠神祇的沉重玉像蹲伏在角落里。`,
				"Antebellum Revivalist": `布置着厚重、黑色的橡木家具，每一处都雕刻得极其精细，镶嵌着闪烁着光泽的珍珠母贝。一个舒适的休息区围绕着一座宏伟的壁炉展开，壁炉的大理石立面映照出房间的奢华，其中最引人注目的是那张铺着深紫色织物的皇家躺椅，柔软的织物在灯光下泛着诱人的光泽。由从北美进口的异国硬木制成的大型窗户，镶嵌在精致的框架中，从高处俯瞰下方的生态建筑，透出一种令人无法抗拒的、俯视众生的快感。`,
				"Chattel Religionist": `作为一处由冰冷石头和硬木构成的肃穆之地。一束阳光照亮了中央空间。`,
				"Degradationist": `带有哥特式的宏伟气派。血红色的软包和阴森的硬木装饰着墙壁。`,
				"Repopulationist": `舒适，有许多靠垫和座椅供怀孕的奴隶躺卧。还有各种专用玩具，以及随手可得的乳液和乳霜。`,
				"Eugenics": `舒适地，配备大量易于清洁的皮革，以及丰富的工具、玩具和润滑剂，让与奴隶女孩发生性关系变得非常有趣。避孕套和杀精剂在整个套房内随处可见。`,
				"Asset Expansionist": `舒适，并考虑到巨乳奴隶的便利。有许多扶手、靠垫和矮桌，上面摆满了乳膏、润滑剂和性玩具。`,
				"Transformation Fetishist": `舒适，并考虑到无脑美女的便利。有许多带镜子的化妆台、钢管舞杆和矮桌，上面摆满了乳膏、润滑剂和性玩具。`,
				"Gender Radicalist": `舒适宜人，同时考虑到扶她娘使用的便利。这里有许多带镜子的化妆梳妆台、钢管舞杆和矮桌，桌上摆满了乳霜、润滑剂和振动肛塞。`,
				"Gender Fundamentalist": `舒适宜人，同时考虑到女奴使用的便利与享乐。这里有许多带镜子的化妆梳妆台、柔软的躺榻和矮桌，桌上摆满了乳霜、润滑剂和振动棒。`,
				"Physical Idealist": `作为对主人身体的圣殿。体育奖杯和过往胜利的照片挂满墙壁。整个区域弥漫着汗水、代谢物和性的浓重气味。`,
				"Supremacist": `就像${V.arcologies[0].FSSupremacistRace}人旧时国家宫殿里的王室卧室。`,
				"Subjugationist": `就像旧时那些偏爱 ${V.arcologies[0].FSSubjugationistRace} 奴隶的国家里，一座宫殿中的王室卧室。`,
				"Paternalist": `舒适，配有大量易于清洁的皮革，以及充足的器具、玩具和润滑剂，让与奴隶的性爱双方都能享受。`,
				"Pastoralist": `舒适宜人，配有大量易于清洁的皮革以及充足的器具、玩具和润滑剂，尤其侧重于乳交。`,
				"Maturity Preferentialist": `舒适地，配有优雅的性玩具和专为吸引成熟性奴而设计的香氛润滑剂。`,
				"Youth Preferentialist": `舒适地，配有柔和色调的性玩具和调味润滑剂，专为吸引热切的年轻性奴而设计。`,
				"Body Purist": `舒适，配有大量易于清洁的皮革，以及充足的器具、玩具和润滑剂，让与奴隶的性爱双方都能享受。`,
				"Slimness Enthusiast": `舒适，配有大量易于清洁的皮革，以及充足的器具、玩具和润滑剂，让与奴隶的性爱双方都能享受。`,
				"Hedonistic": `舒适地，设有许多休息室，供肥胖的奴隶放松。${V.arcologies[0].FSHedonisticDecadenceResearch === 1 ? `房间各处都备有盛着食物和点心的托盘，并且` : `你的后宫随时可以取用奴隶食物，而供你享用的食物托盘则`} never out of arm's reach.`,
				"Intellectual Dependency": `很舒适，配有大量易于清洁的皮革，以及充足且易用的工具、玩具和润滑剂，让与无脑奴隶做爱尽可能有趣而简单。`,
				"Slave Professionalism": `舒适地，配有复杂的性玩具和旨在由熟练之手使用时最大化快感的工具。这个空间主要用于完善自我，并不断提升 ${properMaster()} 的地位。`,
				"Petite Admiration": `舒适地布置，工具、玩具、润滑剂一应俱全，还有一堆踏脚凳，连最矮小的奴隶也能用。`,
				"Statuesque Glorification": `舒适，不过是为身材较高的奴隶设计的。矮个子的奴隶会发现这些家具远远够不着。`,
				"standard": `以精致而实用的风格。`,
			};
		} else {
			FS = {
				"Roman Revivalist": `像罗马贵族的公寓。侧室里有一座供奉${properTitle()}所偏爱旧神的小神龛，地板是色情马赛克。`,
				"Neo-Imperialist": `作为配得上现代国王的公寓。最先进的科技装饰着每一个角落，让你即便在房间内也能随时与整个生态建筑——你初生的帝国——保持联系。${properMaster()}的套房是一座奢华的圣殿，用来供奉你无数的胜利，内置一张巨大的舱床，你家族的旗帜在四周高高悬挂，仿佛在向你臣服。你私人公寓的中心是一幅庞大的挂毯，采用古朴的风格，描绘了你的生态建筑从旧世界的废墟中崛起，一路发展到如今的辉煌，画面中你头戴黄金王冠，站在一片欢腾的人群之上，接受着他们的狂热崇拜与跪拜。你一时之间不禁思索，随着生态建筑的不断扩张，你是否还需要再委托制作更多的挂毯来记录这些荣耀的时刻。`,
				"Aztec Revivalist": `作为这座城市的阿兹特克文化、精神与军事领袖，你享有极大的宽纵。${properTitle()}的房间被打造得足以取悦你，让你如同人民心中真正的神祇。`,
				"Egyptian Revivalist": `仿照古埃及宅邸中最好的房间布置。侧室里有一座供奉${properTitle()}所偏爱的古老神明的小神龛，亚麻帷幔装饰着墙壁和天花板。`,
				"Edo Revivalist": `采用江户时代宅邸最内室的简朴风格。宣纸屏风将其分隔成若干小间，每间里几乎只有一张矮床。`,
				"Arabian Revivalist": `如同阿拉伯奢华的迷雾。柔软的垫子散落在地板上，堆在墙边，为那些深色、赤裸的身体提供了一个可以躺下的地方。轻柔的窗帘将房间分隔成几个舒适的角落。`,
				"Chinese Revivalist": `就像中国古代高级官员的宅邸。墙壁是华丽的手工雕刻木屏风，受宠神明的沉重玉雕像蹲在角落里。`,
				"Antebellum Revivalist": `仿照一座宫殿式种植园宅邸的主卧室。一个舒适的起居区以一张铺着深紫色织物的皇家躺榻为醒目中心，围绕着带大理石立面的华丽壁炉。镶有从北美进口的异域硬木窗框的大窗，提供了绝佳的俯瞰视野，可望见下方的生态建筑。`,
				"Chattel Religionist": `是一处由冰冷石头和坚硬木材构成的严酷之所。一束阳光照亮了那张床，忏悔者在此将自己的身体献给他们的${properTitle()}。`,
				"Repopulationist": `舒适地，有许多靠垫和座位供怀孕的奴隶们躺卧。各种专用玩具以及乳液和乳霜都随手可得。`,
				"Eugenics": `舒适地，配备大量易于清洁的皮革，以及丰富的工具、玩具和润滑剂，让与奴隶女孩发生性关系变得非常有趣。避孕套和杀精剂在整个套房内随处可见。`,
				"Degradationist": `带有哥特式的宏伟气派。血红色的软垫和威胁感十足的硬木。有许多地方可以约束不听话的奴隶。`,
				"Asset Expansionist": `舒适宜人，配有许多易于清洁的皮革制品，以及大量工具、玩具和润滑剂，让与身材火辣的奴隶做爱尽可能有趣。`,
				"Transformation Fetishist": `舒适，配有大量易于清洁的皮革以及充足的器具、玩具和润滑剂，让与笨蛋奴隶的性爱尽可能有趣。`,
				"Gender Radicalist": `舒适地布置，配有大量易于清洁的皮革，以及丰富的工具、玩具和润滑剂，让与奴隶女孩的肛交变得极其刺激和令人兴奋。那些用于束缚不愿接受肛交的奴隶女孩的皮带目前暂时被隐藏了起来。`,
				"Gender Fundamentalist": `舒适地布置着，有许多易于清洁的皮革和大量工具、玩具和润滑剂，让与奴隶女孩发生性关系变得非常愉快。用来束缚不愿被性交的奴隶女孩的皮带目前暂时隐藏了起来。`,
				"Physical Idealist": `作为对主人身体的圣殿。运动奖杯和过往胜利的照片沿墙排列。几乎到处都是镜子，包括床上方的天花板。`,
				"Supremacist": `就像${V.arcologies[0].FSSupremacistRace}人故国宅邸里的主卧一样。`,
				"Subjugationist": `就像旧时那些偏爱 ${V.arcologies[0].FSSubjugationistRace} 奴隶的国家里，一座宅邸中的主卧。`,
				"Paternalist": `舒适，配有大量易于清洁的皮革，以及充足的器具、玩具和润滑剂，让与奴隶的性爱双方都能享受。`,
				"Pastoralist": `舒适，铺着大量易于清洁的皮革，并备有充足的器具、玩具和润滑剂。所有不防水的物品都包着塑料，以接住溢出的乳汁。`,
				"Maturity Preferentialist": `舒适地，配有优雅的性玩具和专为吸引成熟性奴而设计的香氛润滑剂。`,
				"Youth Preferentialist": `舒适地，配有柔和色调的性玩具和调味润滑剂，专为吸引热切的年轻性奴而设计。`,
				"Body Purist": `舒适，配有大量易于清洁的皮革，以及充足的器具、玩具和润滑剂，让与奴隶的性爱双方都能享受。`,
				"Slimness Enthusiast": `舒适，配有大量易于清洁的皮革，以及充足的器具、玩具和润滑剂，让与奴隶的性爱双方都能享受。`,
				"Hedonistic": `舒适地，设有许多休息室，供肥胖的奴隶放松。${V.arcologies[0].FSHedonisticDecadenceResearch === 1 ? `房间各处都备有盛着食物和点心的托盘，并且` : `你的后宫随时可以取用奴隶食物，而供你享用的食物托盘则`} never out of arm's reach.`,
				"Intellectual Dependency": `很舒适，配有大量易于清洁的皮革，以及充足且易用的工具、玩具和润滑剂，让与无脑奴隶做爱尽可能有趣而简单。`,
				"Slave Professionalism": `舒适地，配有复杂的性玩具和旨在由熟练之手使用时最大化快感的工具。这个空间主要用于完善自我，并不断提升 ${properMaster()} 的地位。`,
				"Petite Admiration": `舒适地布置，工具、玩具、润滑剂一应俱全，还有一堆踏脚凳，连最矮小的奴隶也能用。`,
				"Statuesque Glorification": `舒适，不过是为身材较高的奴隶设计的。矮个子的奴隶会发现这些家具远远够不着。`,
				"standard": `相当舒适，是一间相当普通的豪华套房。它格外宽敞，足以容纳数量随你心意的性奴隶。`,
			};
		}

		const res = FS[V.masterSuiteDecoration];

		if (!res) {
			throw new Error(`在 decorations() 中发现未知的 V.masterSuiteDecoration 值 '${fsDecoCn(V.masterSuiteDecoration)}'。`);
		}

		return res;
	}

	/** @returns {FC.Facilities.Expand} */
	get expand() {
		return {
			amount: 2,
			desc: `${capFirstChar(V.masterSuiteName)} 有空间让 ${numberWithPluralOne(V.masterSuite, "slave")} 舒适地生活${V.masterSuiteUpgradeLuxury === 2
				? ` 在她们不在淫坑里的时刻`
				: V.masterSuiteUpgradeLuxury === 1 ? ` on its huge bed` : ``}. There ${this.facility.hostedSlaves() === 1 ? `is ${num(this.facility.hostedSlaves())} slave` : `are ${num(this.facility.hostedSlaves())} slaves`} in ${V.masterSuiteName}.`,
			removeSlave: "令您满意",
		};
	}

	/** @returns {FC.IUpgrade[]} */
	get upgrades() {
		return [
			{
				property: "masterSuiteUpgradeLuxury",
				tiers: [
					{
						value: 0,
						upgraded: 1,
						text: `主套房是相当标准的房间，只不过要大得多、也奢华得多。`,
						link: `将套房改装至传统奢华的巅峰`,
						cost: 25000 * V.upgradeMultiplierArcology,
						handler: () => V.PC.skill.engineering += .1,
						notes: [`将套房的重点放在你身上`],
					},
					{
						value: 0,
						upgraded: 2,
						text: ``,
						link: `将套房改建为围绕豪华群交坑的布局`,
						cost: 25000 * V.upgradeMultiplierArcology,
						handler: () => V.PC.skill.engineering += .1,
						notes: [`会鼓励玩偶互相进行性行为`],
					},
					{
						value: 1,
						text: `房间中央的大床已被换成一张堪称巨大的床。`,
						upgraded: 2,
						link: `将套房改建为围绕豪华群交坑的布局`,
						cost: 10000 * V.upgradeMultiplierArcology,
						notes: [`会鼓励玩偶互相进行性行为`],
					},
					{
						value: 2,
						text: `房间中央建有一个大型凹陷空间，奴隶们可以整天在那里互相交配。`,
						upgraded: 1,
						link: `将套房改装至传统奢华的巅峰`,
						cost: 10000 * V.upgradeMultiplierArcology,
						notes: [`将套房的重点放在你身上`],
					},
				],
			},
			{
				property: "masterSuiteUpgradePregnancy",
				tiers: [
					{
						value: 0,
						upgraded: 1,
						text: `主套房目前没有支持奴隶怀孕的特殊定制设施。`,
						link: `改装套房以支持和鼓励奴隶怀孕`,
						cost: 15000 * V.upgradeMultiplierArcology,
						handler: () => {
							V.PC.skill.engineering += .1;

							App.UI.reload();
						},
						prereqs: [
							!!V.seePreg,
						],
					},
					{
						value: 1,
						text: `主套房已进一步升级，以支持有生育能力的奴隶并鼓励奴隶怀孕，提供额外的休息区、更便利的设施使用以及专门的产房。`,
					},
				],
			},
		];
	}

	/** @returns {FC.Facilities.Rule[]} */
	get rules() {
		return [
			{
				property: "masterSuitePregnancySlaveLuxuries",
				prereqs: [
					V.masterSuiteUpgradePregnancy > 0,
				],
				options: [
					{
						get text() {
							return `怀孕的奴隶没有额外奢侈品来减轻压力。`;
						},
						link: `正常职责`,
						value: 0,
					},
					{
						get text() {
							return `怀孕的奴隶正获得一些奢侈品以减轻压力。`;
						},
						link: `较轻职责`,
						value: 1,
					},
				],
			},
			{
				property: "masterSuitePregnancyFertilityDrugs",
				prereqs: [],
				options: [
					{
						get text() {
							return `未给有生育能力的奴隶服用生育药物。`;
						},
						link: `不使用生育药物`,
						value: 0,
					},
					{
						get text() {
							return `正在给有生育能力的奴隶服用促生育药物，以促进受孕和多胎妊娠。`;
						},
						link: `标准生育药物`,
						value: 1,
					},
				],
			},
			{
				property: "masterSuiteHyperPregnancy",
				prereqs: [
					V.masterSuitePregnancyFertilityDrugs > 0 || V.masterSuiteHyperPregnancy > 0,
				],
				options: [
					{
						get text() {
							return `未给有生育能力的奴隶使用超级生育药物。`;
						},
						link: `禁止使用超级生育药物`,
						value: 0,
					},
					{
						get text() {
							return `生育力强的奴隶正在服用超级生育药物，鼓励受孕和多胎妊娠。`;
						},
						link: `超级生育药物`,
						value: 1,
					},
				],
			},
			{
				property: "masterSuitePregnancyFertilitySupplements",
				prereqs: [
					V.masterSuitePregnancyFertilityDrugs === 1 || V.masterSuiteHyperPregnancy === 1 || V.masterSuitePregnancyFertilitySupplements > 0,
				],
				options: [
					{
						get text() {
							return `未给有生育能力的奴隶补充生育药物。`;
						},
						link: `无补充`,
						value: 0,
					},
					{
						get text() {
							return `易孕奴隶的生育药物正在被添加补充剂，进一步提高多胎妊娠的几率。`;
						},
						link: `生育补充剂`,
						value: 1,
					},
				],
			},
		];
	}
};
