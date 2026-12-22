// cSpell:ignore divs

/**
 * @param {DocumentFragment|HTMLElement} [lastElement] will go on the same line as the last line
 * @returns {DocumentFragment}
 */
App.Desc.playerArcology = function(lastElement) {
	const A = V.arcologies[0];
	const fragment = document.createDocumentFragment();

	/**
	 * @param {(string|HTMLElement|DocumentFragment)[]} contents
	 */
	function addParagraph(...contents) {
		if (contents.every(s => !s)) {
			return; // don't bother adding blank divs
		}
		const para = App.UI.DOM.appendNewElement("div", fragment, '', "indent");
		para.append(...App.Events.spaceSentences(contents));
	}

	/**
	 * @returns {DocumentFragment}
	 */
	function location() {
		const fragment = document.createDocumentFragment();

		fragment.append(App.UI.DOM.makeElement("span", A.name, "name"),
			`, 你的生态建筑群，位于一座自由城市中，在 ${V.terrain === "oceanic" ? "the middle of the ocean" : V.continent}. 它是一个巨大的结构，其${V.arcologyUpgrade.apron === 1 ? " solar-paneled" : ""}皮肤在阳光下闪闪发光${V.arcologyUpgrade.hydro === 1 ? ", while verdant exterior hydroponics bays lend it an air of growth" : ""}. `);

		let buffer = [];
		if (V.weatherCladding === 1) {
			buffer.push(`它美丽外观的大部分如今被暗淡的耐候覆面板遮住${V.arcologyUpgrade.spire === 1 ? ", though its highest point is capped by a tall, elegant spire" : ""}.`);
		} else if (V.weatherCladding === 2) {
			buffer.push(`它曾经单调的外立面已全部改造，覆以令人惊叹的金色板材，图案夺目${V.arcologyUpgrade.spire === 1 ? ", its highest point capped by a tall, magnificent spire" : ""}.`);
		}
		buffer.push(`它的${V.weatherCladding === 2 ? " glorious" : V.weatherCladding > 0 ? " dull" : V.arcologyUpgrade.apron === 1 ? " shining" : ""}体积`);
		if (V.terrain === "urban") {
			buffer.push(`towers above the city around it; 它是一群生态建筑的一部分，这些建筑在旧世界城区中央构成了一座自由城市。`);
		} else if (V.terrain === "rural") {
			buffer.push(`rises above the buildings around it; 它是一群生态建筑和较小建筑的一部分，这些建筑在荒芜荒野中央构成了一座自由城市。`);
		} else if (V.terrain === "ravine") {
			buffer.push(`仅略微高出其所在山谷的悬崖; 它是一群生态建筑与较小结构的一部分，这些建筑共同构成了深谷深处的一座自由城市。`);
		} else if (V.terrain === "marine") {
			buffer.push(`耸立在四周的浅水之上; 它是一群生态建筑的一部分，这些建筑构成了海边的一座自由城市。`);
		} else {
			buffer.push(`耸立在四周湛蓝的水面之上; 它是一群生态建筑的一部分，这些建筑构成了一座锚定在海山之上的自由城市。`);
		}
		fragment.append(buffer.join(" "));

		return fragment;
	}

	function weather() {
		let buffer = [];
		buffer.push(`你从顶层公寓的大玻璃窗向外匆匆一瞥，观察着以下地点的一处露天区域： ${A.name}.`);
		switch (V.weatherToday.severity) {
			case 1:
				if (V.weatherToday.name === "Sunny") {
					buffer.push(`今天是一个完美无瑕的日子。The ${V.terrain === "oceanic" ? "seagulls are squawking" : "birds are singing"}, 阳光灿烂，集市上充满了交易的声音与欢笑。`);
				} else if (V.weatherToday.name === "Heavy Rain") {
					buffer.push(`今天下着倾盆大雨，但这并未'……没能阻止你的市民戴上帽子和雨伞，依然前往市场。市民和奴隶都聚集在雨篷下，彼此挤靠在一起's umbrellas.`);
				} else if (V.weatherToday.name === "Gentle Snow") {
					buffer.push(`外面是个美丽的雪天。生态建筑上覆盖着一层绚丽的纯白积雪，在凛冽的寒意中还能看到几个模样快活的雪人。市民们穿着轻便的毛皮衣物，在这宜人的天气里喝着热咖啡。`);
				} else if (V.weatherType === 1) {
					buffer.push(`今天是个温暖宜人的好天气，许多人趁着好天气外出，穿着比平时更暴露的衣物享受阳光。`);
				} else if (V.weatherType === 5) {
					buffer.push(`它'今天是舒适而清爽的一天，许多市民手捧冒着热气的咖啡、热巧克力以及更为奇特的饮品，一边暖身一边're out and about.`);
				} else {
					buffer.push(`它'尽管世界上发生了这么多事情，今天天气倒是不错，许多市民都在户外享受着这宜人的天气，而它's here.`);
				}
				break;
			case 2:
				if (V.weatherToday.name === "Light T-Storms") {
					buffer.push(`今天雷声大作、暴雨倾盆。响亮的雷声偶尔会吓得人一跳，但人们还是穿着雨衣、撑着雨伞继续前行。`);
				} else if (V.weatherToday.name === "Acid Rain") {
					buffer.push(`今天酸雨带着骇人的嘶嘶声落下。除了有毒雨水本身令人作呕之外，它其实并不算特别危险，大多数人仍在外面的街道上。`);
				} else if (V.weatherType === 1) {
					buffer.push(`它'今天外面特别热，但这并没有't 停止商业的流动。你的勤劳市民们正佩戴着头巾和帽子来保护自己免受炎热的侵袭，他们在街道上交易和工作，汗水浸湿了他们的衣衫。`);
				} else if (V.weatherType === 2) {
					buffer.push(`它'今天风特别大，但这风并不't 任何人的困扰太多。这阵风几乎令人感到清爽，穿行在弧形建筑群的街道上。`);
				} else if (V.weatherType === 3) {
					buffer.push(`空气中弥漫着一层淡淡的雾霾，让整个生态建筑群笼罩在雾气中，但烟尘还不算太严重。`);
				} else if (V.weatherType === 4) {
					buffer.push(`今天天气不错，只是空气中飘着一层淡淡的腐蚀性毒雾。这瘴气很轻，几乎难以察觉，但一旦注意到就会让人厌恶地皱起鼻子。`);
				} else if (V.weatherType === 5) {
					buffer.push(`今天特别冷，许多市民选择在温暖的家和店铺里处理事务。这种天气最适合窝在床上，搂着几个奴隶蜷成一团。`);
				} else if (V.weatherType === 6) {
					buffer.push(`今天户外天气不错，市民们像往常一样在熙熙攘攘的市场里交易、交谈。`);
				}
				break;
			case 3:
				if (V.weatherToday.name === "Extreme T-Storms") {
					buffer.push(`今天暴雨如注、雷声轰鸣。闪电愤怒地在空中划过，街道积水堵塞，可怕的雷声炸响，仿佛要劈碎生态建筑的墙壁。由于这场恶劣的暴风雨，许多市民都待在室内。`);
				} else if (V.weatherToday.name === "Heavy Acid Rain") {
					buffer.push(`猛烈的酸雨从天空泼洒而下，落在生态建筑墙壁上发出嘶嘶声和噼啪声。今天的酸雨足以灼痛裸露的皮肤，还会像有毒瘴气一样慢慢腐蚀金属。许多市民都待在室内，以躲避这场可怕而肮脏的雨。`);
				} else if (V.weatherType === 1) {
					buffer.push(`外面是酷热的一天，许多市民已经躲进室内，以逃避令人窒息的炎热; those who haven't are wearing dusters and headscarves to protect themselves. The rustle of sand whips at the exterior of the arcology, and a haze of heat shimmers in the air.`);
				} else if (V.weatherType === 2) {
					buffer.push(`今天风极大，搅得生态建筑周围的水域和气流陷入混乱的狂潮。对洪水和龙卷风破坏的恐惧几乎无处不在。狂风在生态建筑墙外呼啸。`);
				} else if (V.weatherType === 3) {
					buffer.push(`一层烟雾笼罩在空中，生态污染使户外一片灰蒙。今天许多市民外出时都戴上了口罩，以保护自己免受飘散的灰烬和烟雾侵害。`);
				} else if (V.weatherType === 4) {
					buffer.push(`工业之火在四周轰鸣，一团腐败污浊的瘴气笼罩着生态建筑。今天许多市民戴上口罩外出，希望能避开这污染性的烟雾。`);
				} else if (V.weatherType === 5) {
					buffer.push(`今天外面是个冰冷的日子，市民们穿着厚实的毛皮夹克和风衣来抵御严寒。雪花扑打在生态建筑的外部，将一切覆盖上一层细细的白霜，许多市民已经退到室内躲避寒意。`);
				} else if (V.weatherType === 6) {
					buffer.push(`生态建筑随着脚下大地危险的不稳定而隆隆作响。生态建筑时不时会震动，但其强大的支撑梁将它牢牢固定在原位。`);
				}
				break;
			case 4:
				if (V.weatherToday.name === "Cataclysmic Rains") {
					buffer.push(`生态建筑被水浸透，持续的降雨如此密集猛烈，让人不溺水就难以呼吸。道路和桥梁被洪水淹没，生态建筑附近较小的建筑也被冲走。`);
				} else if (V.weatherToday.name === "Ion Storm") {
					buffer.push(`诡异的发光粒子和闪烁的光芒环绕着生态建筑，带电离子和放射性尘埃在高风和不稳定磁场的驱动下拍打着墙壁。没有屏蔽的电子设备不断发生故障，无线电和雷达也失去作用，让幸存者陷入孤独的寂静。`);
				} else if (V.weatherType === 1) {
					buffer.push(`太阳的怒火降临在生态建筑上。沙石在城门外咆哮，原始热量的残酷薄雾在整座城市中闪烁蒸腾。金属和橡胶在露天中融化，生态建筑周围的土地被烧成焦黑的荒原。`);
				} else if (V.weatherType === 2) {
					buffer.push(`风的狂怒降临在生态建筑上。恐怖的龙卷风猛烈抽打着生态建筑的墙壁，雷电的轰鸣在四面八方劈落，金碧辉煌的城墙外那些不太稳固的建筑被狂风撕扯得支离破碎。`);
				} else if (V.weatherType === 3) {
					buffer.push(`令人窒息的灰烬与烟尘之云降临在生态建筑上。烟灰浓得遮住了窗户和眼镜，就连笨重的面罩也抵挡不住烟雾令人窒息的抓握。`);
				} else if (V.weatherType === 4) {
					buffer.push(`恐怖的腐败之雾降临在生态建筑上。空气中的污染几乎肉眼可见，人类傲慢工业的浓稠臭味雾气使空气变得模糊。生态建筑外的水域正变成反常的绿色和红色，致命的辐射飘散在附近，毒害弥漫。`);
				} else if (V.weatherType === 5) {
					buffer.push(`冬日的狂乱降临在生态建筑上。可怕的暴雪鞭打般砸在生态建筑的墙壁上，将一切覆盖上厚厚的白色，把万物吸入冰雪呼啸的漩涡之中。即使是最厚的毛皮，在这北极般的严寒面前似乎也提供不了多少保护。`);
				} else if (V.weatherType === 6) {
					buffer.push(`大地的怒火已向生态建筑袭来。整座城市因下方构造板块的移动而隆隆震颤，泥浆撞击着生态建筑的墙壁，时不时猛烈摇晃整座生态建筑，力道足以把东西从架子上甩下来，摔落在地。`);
				}
				buffer.push(`只有强大防气候包层的屏蔽保护，才可能让今天进行任何户外活动或贸易。`);
				break;
		}

		return buffer.join(" ");
	}

	function deco100() {
		if (FutureSocieties.HighestDecoration() < 100) {
			return "";
		}

		let buffer = [];

		if (A.FSChattelReligionistDecoration >= 100) {
			buffer.push(`穹顶都市的最高点由一个巨大的宗教圣像封顶。`);
		}
		if (A.FSRomanRevivalistDecoration >= 100) {
			buffer.push(`穹顶都市的入口由白色石材建成，优雅的立柱立刻让人联想到罗马。`);
		} else if (A.FSNeoImperialistDecoration >= 100) {
			buffer.push(`穹顶都市的入口由大理石建成，大部分被悬挂的旗帜遮住，旗帜上印着你的家族纹章。`);
		} else if (A.FSAztecRevivalistDecoration >= 100) {
			buffer.push(`生态建筑的入口由黑曜石建成，吸收阳光时泛出漂亮的光泽。`);
		} else if (A.FSEgyptianRevivalistDecoration >= 100) {
			buffer.push(`生态建筑的入口由砂岩建成，精雕细琢的立柱让人立刻联想到古埃及。`);
		} else if (A.FSEdoRevivalistDecoration >= 100) {
			buffer.push(`生态建筑的入口由紧密拼接的石块砌成，顶部带有封建日本城堡的白色城墙。`);
		} else if (A.FSArabianRevivalistDecoration >= 100) {
			buffer.push(`生态建筑的入口由暖色石材建成，洋溢着阿拉伯复兴风格般繁忙的商业气息。`);
		} else if (A.FSChineseRevivalistDecoration >= 100) {
			buffer.push(`生态建筑的入口由中国传统守护神的铜像守卫。`);
		} else if (A.FSAntebellumRevivalistDecoration >= 100) {
			buffer.push(`宏伟建筑的入口由白色石材砌成，配有手工雕刻的科林斯式立柱，令人想起旧时代的宏伟种植园。`);
		}

		const {he: heP, his: hisP} = getPronouns(V.PC);
		let statue;
		if (V.PC.dick !== 0) {
			if (V.PC.vagina !== -1) {
				statue = "futanari";
			} else if (V.PC.boobs >= 300) {
				statue = "shemale";
			} else {
				statue = "male";
			}
		} else {
			statue = "female";
		}

		buffer.push(`在主入口外，矗立着一座理想化人物的巨大雕像，其脚下还有数座裸体奴隶的雕像。`);
		if (A.FSStatuesqueGlorification === 100) {
			buffer.push(`中央 ${statue}  的身影高耸于这片区域之上。`);
		}
		if (A.FSSupremacistDecoration === 100) {
			buffer.push(`中央的${statue}形象有着明显${A.FSSupremacistRace}的特征。`);
		}
		if (A.FSSubjugationistDecoration === 100) {
			buffer.push(`奴隶们有着夸张的${A.FSSubjugationistRace}特征。`);
		}
		if (A.FSGenderRadicalistDecoration === 100) {
			buffer.push(`这些奴隶全是雌雄同体者。`);
		}
		if (A.FSGenderFundamentalistDecoration === 100) {
			buffer.push(`这些奴隶全是完美无瑕的女性。`);
		}
		if (A.FSPaternalistDecoration === 100) {
			buffer.push(`奴隶们正满怀崇拜地仰望着中央的 ${statue}人物。`);
		}
		if (A.FSDegradationistDecoration === 100) {
			buffer.push(`奴隶们畏缩着，身上戴着锁链。`);
		}
		if (A.FSBodyPuristDecoration === 100) {
			buffer.push(`奴隶们的身体也同样被理想化了。`);
		}
		if (A.FSTransformationFetishistDecoration === 100) {
			buffer.push(`奴隶们有着不自然的纤细腰肢和丰满的胸部。`);
		}
		if (A.FSYouthPreferentialistDecoration === 100) {
			if (V.minimumSlaveAge < 13) {
				buffer.push(`奴隶们是长着圆润无辜脸庞的可爱萝莉。`);
			} else {
				buffer.push(`这些奴隶很年轻，面容光滑而天真。`);
			}
		}
		if (A.FSMaturityPreferentialistDecoration === 100) {
			buffer.push(`这些奴隶已成熟，有着母性的身体。`);
		}
		if (A.FSSlimnessEnthusiastDecoration === 100) {
			buffer.push(`这些奴隶有着漂亮、少女般的体形。`);
		}
		if (A.FSPetiteAdmirationDecoration === 100) {
			buffer.push(`奴隶们相当矮小。`);
		}
		if (A.FSAssetExpansionistDecoration === 100) {
			buffer.push(`这些奴隶的胸部大得不切实际，几乎和她们身体的其他部分一样大。`);
		}
		if (A.FSRepopulationFocusDecoration === 100) { /* Can this be made one line? */
			if (V.PC.vagina !== -1) {
				buffer.push(`这些奴隶都怀有身孕，孕肚很大，正如中央的 ${V.PC.dick !== 0 ? "futanari" : "female"} figure.`);
				if (V.PC.counter.birthsTotal > 0) {
					if (V.PC.counter.birthsTotal > 2) {
						buffer.push(`环绕着这件作品的，是${num(V.PC.counter.birthsTotal)}座小婴儿的大理石小雕像，`);
					} else if (V.PC.counter.birthsTotal > 1) {
						buffer.push(`主雕塑的双臂中抱着一对大理石雕成的小婴儿,`);
					} else {
						buffer.push(`主雕塑的怀中抱着一个大理石小婴儿,`);
					}
					buffer.push(`宣告着这座生态建筑立志为新兴世界繁衍人口，直至最高成员。`);
				}
			} else {
				buffer.push(`奴隶们都已身怀六甲。`);
			}
		}
		if (A.FSRestartDecoration === 100) {
			buffer.push(`中央`);
			if (V.PC.dick > 0) {
				if (V.PC.vagina >= 0) {
					buffer.push(`扶她形象的睾丸过大且${hisP}腹部略显圆润，`);
				} else if (V.PC.boobs >= 300) {
					buffer.push(`双性人雕像的睾丸因精液而肿胀,`);
				} else {
					buffer.push(`男性角色的睾丸因精液而肿胀,`);
				}
				buffer.push(`宣布其阳刚之气，`);
			} else {
				buffer.push(`女性角色的腹部微微隆起，昭示着其生育力`);
			}
			buffer.push(`而奴隶们则佩戴着贞操装置。`);
		}
		if (A.FSPastoralistDecoration === 100) {
			buffer.push(`雕像位于喷泉中央; 奴隶们的乳头向下方水池中注水。`);
			if (V.PC.rules.lactation === "sell") {
				buffer.push(`The central ${statue} 雕塑的乳头还会喷出水来，淋湿陈列中较小型的展示元素，并宣告最高等级的人乳可供取用。`);
			}
		}
		if (A.FSPhysicalIdealistDecoration === 100) {
			buffer.push(`中央的${statue}形象和奴隶们都是${A.FSPhysicalIdealistLaw === 1 ? "quite fit" : "very muscular"}。`);
		}
		if (A.FSHedonisticDecadenceDecoration === 100) {
			buffer.push(`The central ${statue} 这具人偶的身体格外柔软，而奴隶们则圆润得令人愉悦。`);
		}
		if (A.FSIntellectualDependencyDecoration === 100) {
			buffer.push(`奴隶们明显被唤起了情欲。`);
		}
		if (A.FSSlaveProfessionalismDecoration === 100) {
			buffer.push(`奴隶们的体态无懈可击。`);
		}
		if (A.FSChattelReligionistDecoration === 100) {
			buffer.push(`The central ${statue}人物的背后有一个光环${hisP} 头部，奴隶们则摆出膜拜的姿态。`);
		}
		if (A.FSRomanRevivalistDecoration === 100) {
			buffer.push(`The central ${statue} figure is wearing a toga; ${heP}人物的头上缠绕着桂冠${hisP}的额头。`);
		}
		if (A.FSNeoImperialistDecoration === 100) {
			buffer.push(`The central ${statue} 人物身穿一套贴身的先进战斗装甲，清晰地勾勒出 ${hisP} 肌肉线条，头顶还戴着一顶华丽的帝皇冠冕 ${hisP} 头部。`);
		}
		if (A.FSAztecRevivalistDecoration === 100) {
			buffer.push(`The central ${statue} 人物身披一件饰有宝石的羽毛斗篷; ${heP}人物戴着巨大的头饰${hisP} 头部。`);
		}
		if (A.FSEgyptianRevivalistDecoration === 100) {
			buffer.push(`The central ${statue} 人物头戴法老的冠冕。`);
		}
		if (A.FSEdoRevivalistDecoration === 100) {
			buffer.push(`The central ${statue} 人物一只手自信地搭在入鞘的武士刀和胁差的刀柄上 ${heP}已刺穿腰带上的@${hisP}腰部。`);
		}
		if (A.FSArabianRevivalistDecoration === 100) {
			buffer.push(`The central ${statue} 人物头戴头巾，身着飘逸的长袍。`);
		}
		if (A.FSChineseRevivalistDecoration === 100) {
			buffer.push(`The central ${statue} 人物身着中国古代人的长袍 ${V.PC.title === 1 ? "Emperor" : "Empress"}.`);
		}
		if (A.FSAntebellumRevivalistDecoration === 100) {
			buffer.push(`The central ${statue} figure rides a rearing horse, towering above bystanders. The figure is wearing an old-fashioned military uniform; ${heP} 一手握刀，得意地举向天空。`);
		}

		return buffer.join(" ");
	}

	addParagraph(location(), weather(), deco100());

	/**
	 * @returns {string}
	 */
	function deco40() {
		if (FutureSocieties.HighestDecoration() < 40) {
			return "";
		}

		let buffer = [];
		buffer.push(`入口处展示了@${A.name}'……的众多公共屏幕阵列。`);
		if (A.FSSupremacistDecoration >= 40) {
			buffer.push(`有些正在播放表示支持的脱口秀和纪录片 ${A.FSSupremacistRace}至高无上。`);
		}
		if (A.FSSubjugationistDecoration >= 40) {
			buffer.push(`有些正在播放冗长的伪科学节目，解释着 ${A.FSSubjugationistRace}堕落。`);
		}
		if (A.FSIntellectualDependencyDecoration >= 40) {
			buffer.push(`有些正在播放简单、色彩鲜艳且极具性意味的节目，旨在刺激迟钝的奴隶。`);
		}
		if (A.FSSlaveProfessionalismDecoration >= 40) {
			buffer.push(`有些正在播放自我提升节目，教人如何成为主人更好的奴隶。`);
		}
		if (A.FSRepopulationFocusDecoration >= 40) {
			buffer.push(`有些正在播放关于怀孕的医疗节目，其中穿插着由大腹便便的怀孕奴隶出演的色情内容。`);
		}
		if (A.FSRestartDecoration >= 40) {
			buffer.push(`有些正在播放反对奴隶怀孕、鼓励精英通婚的宣传；另一些则呼吁自由公民今天就加入社会精英。`);
		}
		if (A.FSGenderFundamentalistDecoration >= 40) {
			buffer.push(`有些节目在播放色情内容，主角是拥有完美乳房、紧致臀部与漂亮阴部的女性。`);
		}
		if (A.FSGenderRadicalistDecoration >= 40) {
			buffer.push(`有些节目在播放色情内容，主角是生殖器种类繁多得令人惊叹的奴隶。`);
		}
		if (A.FSPaternalistDecoration >= 40) {
			buffer.push(`有些节目在播放供奴隶受教益的教育节目，以及报道奴隶成就的新闻节目。`);
		}
		if (A.FSDegradationistDecoration >= 40) {
			buffer.push(`有些节目在播放虐待性色情内容，涉及奴隶被殴打、鸡奸以及违背其意愿进行身体改造。`);
		}
		if (A.FSBodyPuristDecoration >= 40) {
			buffer.push(`有些在播放体育节目、最新比赛和自我提升视频。`);
		}
		if (A.FSTransformationFetishistDecoration >= 40) {
			buffer.push(`有些在播放关于外科改造的医疗节目，中间穿插着由假胸奴隶出演的色情片。`);
		}
		if (A.FSYouthPreferentialist >= 40) {
			buffer.push(`片中出镜的女孩大多刚过成年年龄。`);
		}
		if (A.FSMaturityPreferentialist >= 40) {
			buffer.push(`片中出镜的女性大多成熟可人。`);
		}
		if (A.FSStatuesqueGlorificationDecoration >= 40) {
			buffer.push(`有些在播放关于如何显得更高的电视购物广告，中间穿插着由高大奴隶出演的色情片。`);
		}
		if (A.FSPetiteAdmirationDecoration >= 40) {
			buffer.push(`有些在播放宣传如何安置矮小奴隶的电视购物广告，其间穿插着聚焦于奴隶主与奴隶体型差异的色情内容。`);
		}
		if (A.FSSlimnessEnthusiastDecoration >= 40) {
			buffer.push(`有些在播放健身视频，其间穿插着由苗条奴隶出演的色情内容。`);
		}
		if (A.FSAssetExpansionistDecoration >= 40) {
			buffer.push(`有些在播放由拥有巨大胸部的奴隶出演的色情内容，其间穿插着药品广告。`);
		}
		if (A.FSPastoralistDecoration >= 40) {
			buffer.push(`有些在播放农业科普节目，其间穿插着由乳汁分泌旺盛的奴隶出演的色情内容${V.seePreg === 1 ? ", hugely pregnant, or often both" : ""}.`);
		}
		if (A.FSPhysicalIdealistDecoration >= 40) {
			buffer.push(`一些人开始展示`);
			if (A.FSPhysicalIdealistLaw === 1) {
				buffer.push(`体育比赛、补剂广告，以及由体格健壮的奴隶出演的色情内容。`);
			} else {
				buffer.push(`健美比赛、营养补充剂广告，以及由肌肉极其发达的奴隶出演的色情作品。`);
			}
		}
		if (A.FSHedonisticDecadenceDecoration >= 40) {
			buffer.push(`有些播放的是奢华水疗、各类餐馆的广告，以及由肥胖奴隶与食物出演的色情作品。`);
		}
		if (A.FSChattelReligionistDecoration >= 40) {
			buffer.push(`有些播放的是宗教仪式，其间穿插着关于性奴制与信仰之相容性的严肃节目。`);
		}
		if (A.FSRomanRevivalistDecoration >= 40) {
			buffer.push(`一些人正在@${A.name}'国家媒体为教化公民而制作的进展节目。`);
		} else if (A.FSNeoImperialistDecoration >= 40) {
			buffer.push(`有些播放的是帝国骑士主宰未来战场的颂扬性视频; 其他频道则播放关于等级制度重要性的正式辩论。`);
		} else if (A.FSAztecRevivalistDecoration >= 40) {
			buffer.push(`有些节目在颂扬五太阳与献祭放血的作用。`);
		} else if (A.FSEgyptianRevivalistDecoration >= 40) {
			buffer.push(`有些节目则播出教育类与科学类内容，并穿插多元文化元素。`);
		} else if (A.FSEdoRevivalistDecoration >= 40) {
			buffer.push(`有些节目则在播放以日本江户时代为背景的历史剧。`);
		} else if (A.FSArabianRevivalistDecoration >= 40) {
			buffer.push(`有些节目则在演绎传统贝都因寓言的戏剧性改编故事。`);
		} else if (A.FSChineseRevivalistDecoration >= 40) {
			buffer.push(`有些在播放中国古代戏曲。`);
		} else if (A.FSAntebellumRevivalistDecoration >= 40) {
			buffer.push(`有些在播放展现美国固有优越性的电影和媒体内容。`);
		}
		if (V.arcologyUpgrade.grid === 1) {
			buffer.push(`节目内容不断更新，以迎合每位观众的喜好。`);
			if (V.brothelAdsSpending > 0) {
				buffer.push(`节目中穿插着妓院的色情广告。`);
				if (V.brothelAdsOld === 1) {
					buffer.push(`出镜的奴隶女演员全都是熟女。`);
				} else if (V.brothelAdsOld === -1) {
					buffer.push(`出镜的奴隶女演员全都年轻漂亮。`);
				} else if (V.brothelAdsOld === -2) {
					buffer.push(`出镜的奴隶女演员全都是少女。`);
				} else if (V.brothelAdsOld === -3) {
					buffer.push(`出镜的奴隶女演员全都是萝莉。`);
				} else {
					buffer.push(`出镜的奴隶女演员年龄各异。`);
				}
				if (V.brothelAdsStacked === 1) {
					buffer.push(`大量摇曳的乳房和臀部`);
				} else if (V.brothelAdsStacked === -1) {
					buffer.push(`许多紧致乳房和曲线臀部`);
				} else {
					buffer.push(`各种大小和形状的乳房与臀部`);
				}
				buffer.push(`正在展示，且`);
				if (V.brothelAdsImplanted === 1) {
					buffer.push(`其中大多数通过植入物进行了增大。`);
				} else if (V.brothelAdsImplanted === -1) {
					buffer.push(`它们都是自然的。`);
				} else {
					buffer.push(`一些则通过植入物进行了增强。`);
				}
				if (V.seePreg === 1) {
					if (V.brothelAdsPreg === 1) {
						buffer.push(`大多数奴隶的腹部结实而圆润。`);
					} else if (V.brothelAdsPreg === -1) {
						buffer.push(`大多数奴隶的腹部结实平坦。`);
					} else {
						buffer.push(`有些奴隶怀孕了。`);
					}
				}
				if (V.brothelAdsModded === 1) {
					buffer.push(`一切都重度穿孔和纹身。`);
				} else if (V.brothelAdsModded === -1) {
					buffer.push(`完全没有纹身和穿孔。`);
				} else {
					buffer.push(`这些特征中有些有纹身和穿孔，有些则没有。`);
				}
				buffer.push(`广告中的奴隶们`);
				if (V.brothelAdsXX === 1) {
					buffer.push(`吮吸阴茎，并用阴道和肛门承受阴茎。`);
				} else if (V.brothelAdsXX === -1) {
					buffer.push(`吮吸阴茎、被肛交，同时他们的阴茎甩来甩去。`);
				} else {
					buffer.push(`吮吸阴茎并接受肛交，而有阴道的也会被插入那里。`);
				}
				const t = `因此, ${V.brothelName} 被誉为出租的必去之地`;
				if (V.brothelAdsXX === 1) {
					if (V.brothelAdsImplanted === 1 && V.brothelAdsStacked === 1) {
						buffer.push(`${t} 一个${V.brothelAdsPreg === 1 ? " pregnant" : ""} 小姐的阴道。`);
					} else if (V.brothelAdsOld === 1) {
						buffer.push(`${t} 一个${V.brothelAdsPreg === 1 ? " pregnant" : ""} MILF的乳房。`);
					} else if (V.brothelAdsOld === -3) {
						buffer.push(`${t} ${addA(`${V.brothelAdsPreg === 1 ? "pregnant " : ""}${V.brothelAdsStacked === 1 ? "oppai " : ""}萝莉。`)}`);
					} else if (V.brothelAdsPreg === 1) {
						buffer.push(`${t} 一个怀孕的女孩。`);
					}
				} else if (V.brothelAdsXX === -1) {
					if (V.brothelAdsStacked === 1) {
						buffer.push(`${t} 一个跨性别者的肛门阴道。`);
					} else if (V.brothelAdsStacked === -1) {
						buffer.push(`${t} 一个陷阱的紧致臀部。`);
					}
				}

				const whores = App.Entity.facilities.brothel.employees();

				if (whores.length > 5 && whores.every(slave => slave.face > 40)) {
					buffer.push(`${V.arcologies[0].name} 以其美丽的妓女而闻名。`);
				}
			}
			if (V.clubAdsSpending > 0) {
				buffer.push(`以${V.clubName}为背景的音乐视频也经常播放。`);
				if (V.clubAdsOld === 1) {
					buffer.push(`出镜的脱衣舞女都是熟女。`);
				} else if (V.clubAdsOld === -1) {
					buffer.push(`出镜的脱衣舞女都年轻漂亮。`);
				} else if (V.clubAdsOld === -2) {
					buffer.push(`出镜的脱衣舞女都是少女。`);
				} else if (V.clubAdsOld === -3) {
					buffer.push(`出镜的脱衣舞女都是萝莉。`);
				} else {
					buffer.push(`出镜的脱衣舞女年龄各异。`);
				}
				if (V.clubAdsStacked === 1) {
					buffer.push(`大量摇曳的乳房和臀部`);
				} else if (V.clubAdsStacked === -1) {
					buffer.push(`许多紧致乳房和曲线臀部`);
				} else {
					buffer.push(`各种大小和形状的乳房与臀部`);
				}
				buffer.push(`正在展示，且`);
				if (V.clubAdsImplanted === 1) {
					buffer.push(`其中大多数通过植入物进行了增大。`);
				} else if (V.clubAdsImplanted === -1) {
					buffer.push(`它们都是自然的。`);
				} else {
					buffer.push(`一些则通过植入物进行了增强。`);
				}
				if (V.seePreg === 1) {
					if (V.clubAdsPreg === 1) {
						buffer.push(`大多数脱衣舞女的腹部紧实圆润。`);
					} else if (V.clubAdsPreg === -1) {
						buffer.push(`大多数脱衣舞女的腹部紧实平坦。`);
					} else {
						buffer.push(`一些脱衣舞女怀孕了。`);
					}
				}
				if (V.clubAdsModded === 1) {
					buffer.push(`一切都重度穿孔和纹身。`);
				} else if (V.clubAdsModded === -1) {
					buffer.push(`完全没有纹身和穿孔。`);
				} else {
					buffer.push(`这些特征中有些有纹身和穿孔，有些则没有。`);
				}
				buffer.push(`脱衣舞女很快脱光，并展示`);
				if (V.clubAdsXX === 1) {
					buffer.push(`他们的阴道和肛门。`);
				} else if (V.clubAdsXX === -1) {
					buffer.push(`他们的屁股。`);
				} else {
					buffer.push(`他们的洞。`);
				}
				buffer.push(`这些音乐视频非常受欢迎。`);
				const t = `因此, ${V.clubName} 被称为与之共度狂欢之夜的地方`;
				if (V.clubAdsXX === 1) {
					if (V.clubAdsImplanted === 1 && V.clubAdsStacked === 1) {
						buffer.push(`${t}${V.clubAdsPreg === 1 ? " pregnant" : ""}花瓶女郎。`);
					} else if (V.clubAdsOld === 1) {
						buffer.push(`${t}${V.clubAdsPreg === 1 ? " pregnant" : ""} MILFs.`);
					} else if (V.clubAdsOld === -3) {
						buffer.push(`${t}${V.clubAdsPreg === 1 ? " pregnant" : ""}${V.brothelAdsStacked === 1 ? " oppai" : ""} lolis.`);
					} else if (V.clubAdsPreg === 1) {
						buffer.push(`${t} 与怀孕的妓女。`);
					}
				} else if (V.clubAdsXX === -1) {
					if (V.clubAdsStacked === 1) {
						buffer.push(`${t} 与跨性别者。`);
					} else if (V.clubAdsStacked === -1) {
						buffer.push(`${t} 陷阱。`);
					}
				}
			}
		}
		return buffer.join(" ");
	}

	addParagraph(deco40());

	/**
	 * @returns {string}
	 */
	function secExp() {
		if (V.secExpEnabled === 0) {
			return "";
		}

		let buffer = [];
		if (V.SecExp.buildings.propHub) {
			buffer.push(`一条小街藏着一栋出人意料地不起眼的建筑，其职责是管理你的公众形象、提供保护并控制人口。`);
		}
		if (V.SecExp.buildings.secHub) {
			buffer.push(`在顶层公寓的一个安全角落里，安全总部正默默致力于建设一座安全而繁荣的生态建筑。`);
		}
		if (V.SecExp.buildings.barracks) {
			buffer.push(`在建筑的中心位置是兵营，弹道武器的噪音和训练部队的声音充满了各条走廊。`);
		}
		if (V.SecExp.buildings.weapManu) {
			buffer.push(`在巨构建筑的下层，武器制造设施占据主导地位; 那里生产各种武器装备并运往他处。`);
		}
		if (V.SecExp.buildings.riotCenter) {
			buffer.push(`在公寓楼附近可以找到暴动控制中心。这里正在拘留 ${A.name} 的严密监控和管理。`);
		}
		if (V.SecExp.buildings.transportHub) {
			buffer.push(`交通枢纽位于生态建筑群的商业区，负责处理新抵达者，他们来到 ${A.name} 通过 ${V.terrain === "oceanic" || V.terrain === "marine" ? "sea" : "land"} 以及空气。`);
		}
		return buffer.join(" ");
	}

	addParagraph(secExp());

	function catgirls() {
		if (V.seeCats === 0) {
			return "";
		}

		let buffer = [];
		if (V.projectN.techReleased === 1) {
			buffer.push(`在N计划技术向公众发布后，罕见的猫娘成为了生态建筑群中可供观赏的异域奇珍'的精英。自由猫娘的数量更少，她们居住在生态建筑中's poorest segments.`);
		}
		if (A.FSEgyptianRevivalistDecoration >= 60 && V.projectN.decisionMade === 1) {
			buffer.push(`猫娘在生态建筑中形成了独特的宗教与文化存在，许多市民因为她们与古埃及女神相似而向这些猫科女性献上小祭品并加以崇拜。能真正与其中一位性交是极高声望的标志，而许多较贫穷的市民似乎满足于祈祷并亲吻毛茸茸的屁股——往往是真的亲吻。`);
		}
		if (A.FSTransformationFetishistDecoration >= 60 && V.projectN.decisionMade === 1) {
			buffer.push(`猫娘在生态建筑群中掀起了一股热潮'的转化主义社会，以及许多专为猫娘奴隶设计的奇特设备，还有用于'能将人变成更具猫科特征的商品也在出售。`);
		}
		return buffer.join(" ");
	}

	addParagraph(catgirls());

	function deco60() {
		if (FutureSocieties.HighestDecoration() < 60) {
			return "";
		}

		let buffer = [];
		buffer.push(`中央广场是一个大型露天中庭，四周装饰着横幅。`);
		if (A.FSSupremacistDecoration >= 60) {
			buffer.push(`有些描绘了${A.FSSupremacistRace}历史上的伟大成就。`);
		}
		if (A.FSSubjugationistDecoration >= 60) {
			buffer.push(`有些描绘了${A.FSSubjugationistRace}历史上的惨败。`);
		}
		if (A.FSGenderRadicalistDecoration >= 60) {
			buffer.push(`一些画面是横向分为三部分：一部分描绘了插入女性阴道的画面，另一部分描绘了插入扶她肛门的画面，第三部分则描绘了同时穿透一个两性人阴道和肛门的画面。它们从上到下的出现顺序因横幅而异。`);
		}
		if (A.FSGenderFundamentalistDecoration >= 60) {
			buffer.push(`有些精心描绘了阴道的特写，每条横幅上的都不相同，展现其全部的美感与形态差异。`);
		}
		if (A.FSPaternalistDecoration >= 60) {
			buffer.push(`有些则展示了拱城部分居民的敬意肖像。'最有天赋的奴隶在做她们所're best at.`);
		}
		if (A.FSRepopulationFocusDecoration >= 60) {
			buffer.push(`有些展示了幸福孕妇的端庄肖像。`);
		}
		if (A.FSRestartDecoration >= 60) {
			buffer.push(`有些展示了社会精英的端庄肖像。`);
		}
		if (A.FSBodyPuristDecoration >= 60) {
			buffer.push(`有些展示了无瑕无痕的纯净裸体肖像。`);
		}
		if (A.FSTransformationFetishistDecoration >= 60) {
			buffer.push(`有些描绘了性爱场面，登场的是这座生态建筑中接受植入改造最多的几名奴隶。`);
		}
		if (A.FSYouthPreferentialistDecoration >= 60) {
			buffer.push(`有些描绘了理想化的年轻身体轮廓，腰臀纤细，面容清纯。`);
		}
		if (A.FSMaturityPreferentialistDecoration >= 60) {
			buffer.push(`有些描绘了成熟身体的理想化轮廓，带有母性的臀部和世故的面容。`);
		}
		if (A.FSPetiteAdmirationDecoration >= 60) {
			buffer.push(`有些描绘了体型差异巨大的身体之间的性爱。`);
		}
		if (A.FSStatuesqueGlorificationDecoration >= 60) {
			buffer.push(`有些描绘了高大健美身体的理想化轮廓。`);
		}
		if (A.FSSlimnessEnthusiastDecoration >= 60) {
			buffer.push(`有些以艺术手法描绘了纤细的女孩，奔跑、舞蹈，以及沉浸在性爱之中。`);
		}
		if (A.FSAssetExpansionistDecoration >= 60) {
			buffer.push(`有些包含巨大乳房和硕大臀部的淫秽特写。`);
		}
		if (A.FSPastoralistDecoration >= 60) {
			buffer.push(`某些特色是获奖的奶牛。`);
		}
		if (A.FSPhysicalIdealistDecoration >= 60) {
			buffer.push(`某些特色`);
			if (A.FSPhysicalIdealistLaw === 1) {
				buffer.push(`生态城中最快、最强壮、最健康的女孩们的健美肖像。`);
			} else {
				buffer.push(`生态城中一些最为健硕的女子。`);
			}
		}
		if (A.FSHedonisticDecadenceDecoration >= 60) {
			buffer.push(`许多展示了你的生态城所能提供的最受欢迎的娱乐项目。`);
		}
		if (A.FSChattelReligionistDecoration >= 60) {
			buffer.push(`许多包含宗教图标。`);
		}
		if (A.FSSlaveProfessionalismDecoration >= 60) {
			buffer.push(`大多数由当地奴隶手工制作。`);
		}
		if (A.FSDegradationistDecoration >= 60) {
			buffer.push(`中央广场的天花板上悬挂着一些笼子; 每一个里面都有一名裸体奴隶。`);
		}
		if (A.FSRomanRevivalistDecoration >= 60) {
			buffer.push(`中央广场装饰得宛如集市日里繁荣热闹的古罗马广场。`);
			if (V.eventResults.artifactsBought?.includes("roman")) {
				buffer.push(`广场旁边有一座专门展示罗马军团历史的小型博物馆。; 它最主要的展品是尤利乌斯·凯撒的传奇宝剑——克罗凯亚·莫尔斯。`);
			}
		} else if (A.FSNeoImperialistDecoration >= 60) {
			buffer.push(`中央广场色彩鲜艳，兼具帝国集市与拥挤的未来主义广场的风格，街头小贩在坚忍而自豪的骑士花岗岩雕像之间叫卖精美的纳米亚麻布和先进的医用注射器。`);
		} else if (A.FSAztecRevivalistDecoration >= 60) {
			buffer.push(`中央广场装饰得宛如对诸神的致敬，巨大的雕像林立，全都敬畏地望向中央神庙。`);
			if (V.eventResults.artifactsBought?.includes("aztec")) {
				buffer.push(`一排排石阶向上延伸，通往用于献祭的古老石台。`);
			}
			buffer.push(`广场周围，许多商贩兜售着新千年的商品。`);
		} else if (A.FSEgyptianRevivalistDecoration >= 60) {
			buffer.push(`中央广场装饰得宛如节日里繁荣的古埃及集市。`);
			if (V.eventResults.artifactsBought?.includes("egyptian")) {
				buffer.push(`广场中央附近，一根柱子支撑着克利奥帕特拉的大型半身像，她那撩人的目光俯瞰着奴隶市场。`);
			}
		} else if (A.FSEdoRevivalistDecoration >= 60) {
			buffer.push(`中央广场被装饰成仿佛梦幻般的江户时代日本都市，一串串灯笼纵横交错地悬挂在空中，樱花花瓣轻柔地飘浮在空气里。`);
			// The Edo artifact is kept in your office, not displayed on the promenade.
		} else if (A.FSArabianRevivalistDecoration >= 60) {
			buffer.push(`中央广场被装饰成一座繁荣的阿拉伯奴隶市场。`);
			if (V.eventResults.artifactsBought?.includes("arabian")) {
				buffer.push(`一块刻有《汉谟拉比法典》的黑色石碑矗立在广场一侧的显眼位置。`);
			}
		} else if (A.FSChineseRevivalistDecoration >= 60) {
			buffer.push(`中央广场被建造为一座中国水市，摊位沿浅浅的运河而设，为乘船经过的顾客提供服务。`);
			if (V.eventResults.artifactsBought?.includes("chinese")) {
				buffer.push(`透过广场一处入口附近的窗户，可以清楚地看到一尊巨大的观音菩萨木雕像。`);
			}
		} else if (A.FSAntebellumRevivalistDecoration >= 60) {
			buffer.push(`中央广场被装饰成一座巨大的种植园花园，优雅的柱廊和树篱引导着人流穿行于整个生态建筑。中央是一片铺砌的广场，设有用于奴隶拍卖的平台。`);
			if (V.eventResults.artifactsBought?.includes("antebellum")) {
				buffer.push(`广场旁不远处有一座专门介绍美国内战前南方历史的小型博物馆; 其主要展品是罗伯特·E·李将军的一把柯尔特型号手枪 1855 revolver.`);
			}
		}
		return buffer.join(" ");
	}

	const d60 = deco60();
	let drones = "";
	if (V.arcologyUpgrade.drones === 1) {
		if (d60 !== "") {
			drones = `一架安保无人机偶尔飞过这片开阔区域。`;
		} else {
			drones = `中央广场是一座大型中庭; 一架安保无人机偶尔飞过开阔的空间。`;
		}
	}

	addParagraph(d60, drones);

	function deco80part1() {
		if (FutureSocieties.HighestDecoration() < 80) {
			return "";
		}

		let buffer = [];

		buffer.push(` 许多奴隶驻守在广场上迎接访客。`);
		if (A.FSSlaveProfessionalismDecoration >= 80) {
			buffer.push(`它们聪明且能言善辩。`);
		}
		if (A.FSPaternalistDecoration >= 80) {
			buffer.push(`所有人都健康快乐。`);
		}
		if (A.FSBodyPuristDecoration >= 80) {
			buffer.push(`她们大多漂亮且纯洁无瑕。`);
		}
		if (A.FSStatuesqueGlorificationDecoration >= 80) {
			buffer.push(`不少人比同龄人更高挑。`);
		}
		if (A.FSTransformationFetishistDecoration >= 80) {
			if (A.FSTransformationFetishistResearch === 1) {
				buffer.push(`大多数人都有着极其巨大的假乳房、嘴唇和臀部。有些人的乳房和屁股甚至比她们整个身体还大。`);
			} else {
				buffer.push(`大多数人都拥有巨大的假胸、丰唇和丰臀。`);
			}
		}
		if (A.FSYouthPreferentialistDecoration >= 80) {
			buffer.push(`大多数人都相当年轻，能听到不少充满活力的咯咯笑声。`);
		}
		if (A.FSMaturityPreferentialistDecoration >= 80) {
			buffer.push(`大多数人都相当成熟，且经验非常丰富; 他们觉得向来访者提供公开性行为作为欢迎方式并没什么不寻常的 ${A.name}.`);
		}
		if (A.FSSlimnessEnthusiastDecoration >= 80) {
			buffer.push(`许多人有着少女般的气质，精力充沛。`);
		}
		if (A.FSIntellectualDependencyDecoration >= 80) {
			buffer.push(`不少人开始对访客动手动脚。`);
		}
		if (A.FSAssetExpansionistDecoration >= 80) {
			if (A.FSAssetExpansionistResearch === 1) {
				buffer.push(`许多人使用带轮子的支架，以便在拥有巨大乳房的情况下仍能站立${V.seeDicks > 0 ? ", massive asses, trunk-like cocks and boulder-sized balls" : " and massive asses"}.`);
			} else {
				buffer.push(`许多人穿着定制的胸罩来承托她们巨大的乳房。`);
			}
		}
		if (A.FSRepopulationFocusDecoration >= 80) {
			buffer.push(`大多数人都有很大的孕肚。`);
		}
		if (A.FSRestartDecoration >= 80) {
			buffer.push(`所有人都要么佩戴贞操装置，要么不育。`);
		}
		if (A.FSPetiteAdmirationDecoration >= 80) {
			buffer.push(`大多数人都在利用抬高的平台，让宾客能更好地看清他们矮小的身形。`);
		}
		if (A.FSPastoralistDecoration >= 80) {
			buffer.push(`他们中的许多人可以向访客提供一份样品： ${A.name}'的骄傲与喜悦，直接从乳头而来。`);
		}
		if (A.FSPhysicalIdealistDecoration >= 80) {
			if (A.FSPhysicalIdealistLaw === 1) {
				buffer.push(`他们的身体一律匀称健康${A.FSRomanRevivalist > 0 ? " in the Hellenistic tradition" : ""}.`);
			} else {
				buffer.push(`他们的肌肉线条都令人惊艳，这里对健壮体格的接受度很高。`);
			}
		}
		if (A.FSHedonisticDecadenceDecoration >= 80) {
			buffer.push(`多数人相当丰腴，常端着托盘让访客品尝本地乐趣。`);
		}
		if (A.FSRomanRevivalistDecoration >= 80) {
			buffer.push(`许多人穿着正宗的古罗马斯托拉长袍，神情沉稳端庄。`);
		} else if (A.FSNeoImperialistDecoration >= 80) {
			buffer.push(`许多人穿着高科技紧身连体衣，衣服上都带有标明其贵族主人的纹章。`);
		} else if (A.FSAztecRevivalistDecoration >= 80) {
			buffer.push(`许多人穿着正宗的阿兹特克胡皮尔长衫，这些衣服是专门织来吸引访客目光的。`);
		} else if (A.FSEgyptianRevivalistDecoration >= 80) {
			buffer.push(`许多人穿着正宗的古埃及长裙，不帮忙时会载歌载舞、尽情欢乐。`);
		} else if (A.FSEdoRevivalistDecoration >= 80) {
			buffer.push(`许多人穿着大胆的和服，并礼貌地以恰当的尊称问候访客。`);
		} else if (A.FSArabianRevivalistDecoration >= 80) {
			buffer.push(`许多人穿着迷人的后宫少女装束，舞动时让缀在布料上的小铃铛叮当作响。`);
		} else if (A.FSChineseRevivalistDecoration >= 80) {
			buffer.push(`许多人穿着剪得很短的旗袍，在挤满广场的人群中推搡着、叽叽喳喳地交谈。`);
		} else if (A.FSAntebellumRevivalistDecoration >= 80) {
			buffer.push(`许多人穿着考究的西装或蕾丝长裙，举手投足间透着一股优雅气质`);
		}
		if (A.FSGenderRadicalistDecoration >= 80) {
			if (A.FSGenderRadicalistResearch === 1 && !A.FSRestartSMR === 1) {
				buffer.push(`广场周围的几个高台上，长着阴茎的女孩们正在脱衣舞动，取悦过往行人。其中有些人明显怀孕了，尽管她们没有阴道。`);
			} else {
				buffer.push(`广场周围几处高台上，长着阴茎的姑娘们正为路人脱衣取乐。`);
			}
		}
		if (A.FSGenderFundamentalistDecoration >= 80) {
			buffer.push(`广场周围几处高台上，女奴们正为路人脱衣取乐。`);
		}
		if (A.FSChattelReligionistDecoration >= 80) {
			if (A.FSChattelReligionistLaw2 === 1) {
				buffer.push(`几名赤身裸体的奴隶正在祈祷。`);
			} else {
				buffer.push(`有几名奴隶身着宗教服饰，正在祈祷。`);
			}
			buffer.push(`若有人要求，他们会帮忙，甚至应请求主持简短的宗教仪式。`);
		}
		if (A.FSDegradationistDecoration >= 80) {
			buffer.push(`许多备受压迫的奴隶正在广场上干着低贱的杂活。有些人甚至抬着轿子运送市民。`);
		}
		if (A.FSSupremacistDecoration >= 80) {
			buffer.push(`广场各处，各种族的奴隶，除了 ${A.FSSupremacistRace} 可以看到人们搬运东西、打扫，甚至擦鞋。`);
		}
		if (A.FSSubjugationistDecoration >= 80) {
			buffer.push(`在广场中央，正在拍卖一大群惊恐的 ${A.FSSubjugationistRace}奴隶的活动正在进行。`);
		}
		if (V.assistant.power > 0) {
			buffer.push(`广场上挤满了做买卖的市民。`);
		}

		return buffer.join(" ");
	}

	addParagraph(deco80part1());

	function deco80part2() {
		if (FutureSocieties.HighestDecoration() < 80) {
			return "";
		}

		let buffer = [];
		if (A.FSSupremacistDecoration >= 80) {
			buffer.push(`广场上隐约能听到灌输教义的吟诵声。`);
		}
		if (A.FSSubjugationistDecoration >= 80) {
			buffer.push(`从皮鞭抽打皮肉的声音判断，广场附近某处正在施以鞭刑。`);
		}
		if (A.FSGenderRadicalistDecoration >= 80) {
			buffer.push(`从痛苦的呻吟声判断，广场旁的一间会客厅里有一名奴隶正被鸡奸。`);
		}
		if (A.FSGenderFundamentalistDecoration >= 80) {
			buffer.push(`从广场旁的一间会客厅里传来欢愉的喘息声，听得出来是名奴隶正在被操。`);
		}
		if (A.FSPaternalistDecoration >= 80) {
			buffer.push(`广场旁的走廊里飘出高潮的呻吟声。`);
		}
		if (A.FSDegradationistDecoration >= 80) {
			buffer.push(`广场旁的走廊里飘出痛苦的尖叫声。`);
		}
		if (A.FSPetiteAdmirationDecoration >= 80) {
			buffer.push(`广场某处回响着一名奴隶被猛然抱离地面时的尖叫声。`);
		}
		if (A.FSBodyPuristDecoration >= 80) {
			buffer.push(`广场下方传来游泳池里水花四溅的声音。`);
		}
		if (A.FSRepopulationFocusDecoration >= 80) {
			buffer.push(`广场某处传来一名女子分娩时的声音。`);
		}
		if (A.FSTransformationFetishistDecoration >= 80) {
			buffer.push(`广场上可以听到俱乐部音乐沉重的节拍。`);
		}
		if (A.FSSlaveProfessionalismDecoration >= 80) {
			buffer.push(`附近阳台上传来关于性技巧的深入讨论。`);
		}
		if (A.FSIntellectualDependencyDecoration >= 80) {
			buffer.push(`嬉笑声和呻吟声从广场旁的一条走廊里飘出。`);
		}
		if (A.FSRestartDecoration >= 80) {
			buffer.push(`可以听到一名多产的奴隶正在 ${A.FSPaternalist > 20 ? `viciously beaten` : `"reeducated"`} 可以从侧厅听到。`);
		}
		if (A.FSYouthPreferentialistDecoration >= 80) {
			buffer.push(`广场某处传来一名年轻奴隶被粗大肉棒插入紧致穴口时的尖叫。`);
		}
		if (A.FSMaturityPreferentialistDecoration >= 80) {
			buffer.push(`广场某处传来一位被逗乐的年长女性沙哑的笑声。`);
		}
		if (A.FSSlimnessEnthusiastDecoration >= 80) {
			buffer.push(`从广场上方的俱乐部可以听到跑道上轻柔的脚步声。`);
		}
		if (A.FSAssetExpansionistDecoration >= 80) {
			buffer.push(`从广场上方的俱乐部可以听到典型的无脑女郎咯咯笑声。`);
		}
		if (A.FSStatuesqueGlorification >= 80) {
			buffer.push(`广场外某处传来一名矮小奴隶被欺负的声音。`);
		}
		if (A.FSPastoralistDecoration >= 80) {
			buffer.push(`广场下方某处传来模糊的喷涌声。`);
		}
		if (A.FSPhysicalIdealistDecoration >= 80) {
			buffer.push(`附近健身房里传来硬拉杠铃被放回架上的碰撞声。`);
		}
		if (A.FSHedonisticDecadenceDecoration >= 80) {
			buffer.push(`广场外某处传来一场相当激烈的群交声。`);
		}
		if (A.FSChattelReligionistDecoration >= 80) {
			buffer.push(`一首优美的赞歌在空中飘荡。`);
		}
		if (A.FSRomanRevivalistDecoration >= 80 && A.FSRomanRevivalistSMR === 1) {
			buffer.push(`隐约可以听到欢呼声，`);
			if (FutureSocieties.isActive('FSPaternalist', A)) {
				buffer.push(`一名奴隶在性爱中战胜了其伴侣`);
			} else if (V.pitKillsTotal > 0) {
				buffer.push(`一名奴隶死亡`);
			} else {
				buffer.push(`一名奴隶成功实施强奸`);
			}
			buffer.push(`在角斗比赛中。`);
		} else if (A.FSAztecRevivalistDecoration >= 80) {
			buffer.push(`祈祷与吟诵声在空间中回荡，短暂地伴随着一名祭品的 ${FutureSocieties.isActive('FSPaternalist', A) ? "moaning" : "last scream"}随着仪式的完成。`);
		} else if (A.FSNeoImperialistDecoration >= 80) {
			buffer.push(`交易与狂欢的喧嚣持续回荡在拥挤广场的每一个角落，身着涂有你所属颜色盔甲的严肃守卫们手持全息戟、立正警戒，维持着秩序。`);
		} else if (A.FSEgyptianRevivalistDecoration >= 80) {
			buffer.push(`广场一侧有一处巨大的石制入口，向下延伸: 你为自己准备的陵墓入口。`);
		} else if (A.FSEdoRevivalistDecoration >= 80) {
			buffer.push(`人人都保持着一定的礼仪风度，两位市民相遇时总会行一套恭敬的问候礼。`);
		} else if (A.FSArabianRevivalistDecoration >= 80) {
			buffer.push(`挤满繁忙广场的人群不时得让开道路，让一队新来的奴隶通过——他们脖颈相连，由这座弧城里众多富有的奴隶贩子之一牵入市场。`);
		} else if (A.FSChineseRevivalistDecoration >= 80) {
			buffer.push(`这片繁荣开阔之地的喧闹几乎令人窒息，醉酒的欢闹声、传统音乐和远处的交欢声交织成无处不在的嗡鸣。`);
		} else if (A.FSAntebellumRevivalistDecoration >= 80) {
			buffer.push(`在远处某间舞厅奏响的华尔兹声中，隐约可辨窃窃私语的八卦声。`);
		}

		return buffer.join(" ");
	}

	const citizenCount = `${num(V.ACitizens)} 名市民和 ${num(V.ASlaves + slaveCount())} 名奴隶生活在 ${A.name}。`;

	function fsLaws() {
		let buffer = [];
		if (A.FSSupremacistLawME === 1) {
			buffer.push(`公民全部是${A.FSSupremacistRace}。`);
		}
		if (A.FSRomanRevivalistLaw === 1) {
			buffer.push(`每位公民都承担军事责任，这让许多人引以为傲，大多数人即便在非执勤时也选择穿着实用主义的服装。`);
		}
		if (A.FSNeoImperialistLaw1 === 1) {
			buffer.push(`偶尔会有一名身着昂贵战甲的帝国骑士漫步穿过广场，通常还跟着一小队低阶士兵，他们的战甲也涂装成与骑士相同的样式。`);
		}
		if (A.FSNeoImperialistLaw2 === 1) {
			buffer.push(`你能看到远处有一位男爵，戴着一条在广场昏暗霓虹灯下闪烁的亮金色头带，正把你的一项敕令口述给一名街头商人，后者正飞快地记下他的话。`);
		}
		if (A.FSAztecRevivalistLaw === 1) {
			buffer.push(`大多数公民穿着缎面缠腰布和披风，凭借装饰的华贵程度与奴隶的穿着区分开来。`);
		}
		if (A.FSAntebellumRevivalistLaw1 === 1) {
			buffer.push(`这项将奴隶主奉为你的生态建筑中最重要成员的法律，显然已经让他们冲昏了头脑; 富裕的市民带着一群奴隶自豪地走过。 `);
		}
		if (A.FSAntebellumRevivalistLaw2 === 1) {
			buffer.push(`偶尔，你能在市民身上瞥见隐藏枪套的细微迹象。`);
		}
		if (A.FSMaturityPreferentialistLaw === 1) {
			buffer.push(`大多数市民至少已步入中年，在这里，市民头发花白被视为有魅力。`);
		} else if (A.FSYouthPreferentialistLaw === 1) {
			buffer.push(`大多数市民洋溢着青春与热情。`);
		}
		if (A.FSGenderRadicalistDecoration === 100) {
			buffer.push(`每一个奴隶都是女性，因为她拥有可供肏弄的屁眼。`);
		} else if (A.FSGenderFundamentalistSMR === 1) {
			buffer.push(`几乎所有显要公民都是正直的人，而奴隶人口几乎完全由女性构成。`);
		}
		if (A.FSEgyptianRevivalistLaw === 1) {
			buffer.push(`公民与奴隶之间，尤其是奴隶兄弟姐妹之间，亲密关系十分常见。`);
		} else if (A.FSEgyptianRevivalistIncestPolicy === 1) {
			buffer.push(`公民、奴隶与兄弟姐妹之间的亲密关系十分常见。`);
		}
		if (A.FSSubjugationistLawME === 1 && typeof A.FSSubjugationistRace === "string") {
			buffer.push(`${capFirstChar(A.FSSubjugationistRace)} 亚人类构成了奴隶的大多数。`);
		}
		if (A.FSChattelReligionistLaw === 1) {
			buffer.push(`奴隶群体整体上异常安于自己的身份。`);
		}
		if (A.FSPaternalistLaw === 1) {
			buffer.push(`奴隶们得到了良好的照料，有时很难分辨奴隶与公民。`);
		} else if (A.FSDegradationistLaw === 1) {
			buffer.push(`大多数奴隶都是近期被捕获的，因为在此扎根的残酷社会很快就会把人消耗殆尽。`);
		}
		if (A.FSBodyPuristLaw === 1) {
			buffer.push(`普通奴隶相当健康。`);
		} else if (A.FSTransformationFetishistSMR === 1) {
			if (A.FSTransformationFetishistResearch === 1) {
				buffer.push(`Breast implants are almost universal; ${!FutureSocieties.isActive('FSSlimnessEnthusiast', A) ? "an M-cup bust is below average among the slave population" : "即使是最纤细的奴隶也长着一对过于圆润的胸部气球"}.`);
			} else {
				buffer.push(`Breast implants are almost universal; ${!FutureSocieties.isActive('FSSlimnessEnthusiast', A) ? "a D-cup bust is below average among the slave population" : "即使是最纤细的奴隶也长着一对过于圆润的胸部气球"}.`);
			}
		}
		if (A.FSIntellectualDependencySMR === 1) {
			buffer.push(`普通奴隶完全依赖其主人。`);
		} else if (A.FSSlaveProfessionalismSMR === 1) {
			buffer.push(`普通奴隶完全有能力代表其主人行事。`);
		}
		if (A.FSSlimnessEnthusiastSMR === 1) {
			buffer.push(`大多数奴隶相当苗条且身体健康。`);
		} else if (A.FSAssetExpansionistSMR === 1) {
			buffer.push(`${A.name}'s 的药物消耗量令人印象深刻，因为奴隶生长激素几乎无处不在。`);
		}
		if (A.FSPetiteAdmirationSMR === 1) {
			buffer.push(`奴隶很容易辨认，但由于身材矮小，在人群中却很难找到。`);
		} else if (A.FSStatuesqueGlorificationSMR === 1) {
			buffer.push(`${A.name}'s ${A.FSStatuesqueGlorificationLaw === 1 ? "entire" : "slave"} 居民比大多数访客都要高大。`);
		}
		if (A.FSRepopulationFocusSMR === 1) {
			buffer.push(`生态建筑中的大多数奴隶都挺着孕肚。`);
		} else if (A.FSRestartSMR === 1) {
			buffer.push(`生态建筑中的大多数奴隶都不育。`);
		}
		if (A.FSRestartLaw === 1) {
			if (V.ACitizens < 600) {
				buffer.push(`几乎每位自由女性都是精英阶层成员，且都在不同程度上怀有身孕。`);
			} else {
				buffer.push(`看到一位自由女性怀孕并自豪地佩戴着精英徽记，这并不罕见。`);
			}
		}
		if (A.FSRepopulationFocusLaw === 1) {
			buffer.push(`看到自由女性自豪地展示腰围超过 100cm either.`);
		}
		if (A.FSPastoralistLaw === 1) {
			buffer.push(`大部分从事低贱劳役的奴隶劳动力都用于服务 ${A.name}'s hundreds of human cattle.`);
		}
		if (A.FSPhysicalIdealistSMR === 1) {
			buffer.push(`${A.name} 必须进口大量营养蛋白质来滋养其奴隶。`);
		}
		if (A.FSHedonisticDecadenceSMR === 1) {
			buffer.push(`${A.name} 必须进口大量催肥食物来养胖其奴隶。`);
		}
		if (V.animals.canine.length > 0 || V.animals.hooved.length > 0 || V.animals.feline.length > 0) {
			buffer.push(`不时能看到奴隶在遛你的动物。`);
		}
		if (V.policies.SMR.beauty.qualitySMR) {
			buffer.push(`${A.name} 以其美丽的奴隶而闻名。`);
		}

		return buffer.join(" ");
	}

	addParagraph(deco80part2(), citizenCount, fsLaws(), `其通用语言是${V.language}。`);

	/**
	 * @returns {DocumentFragment}
	 */
	function peacekeepers() {
		const frag = document.createDocumentFragment();

		if (V.plot) {
			if (V.peacekeepers.state <= 1) {
				if (V.invasionVictory) {
					frag.append(`曾经被那个旧世界小国占据的地区如今已是一片无法无天的荒野——正是它的崩溃导致了对自由城的一次失败入侵。`);
				} else if (V.week > 29) {
					frag.append(`生态建筑附近的一个旧世界小国正在走向崩溃${V.nationHate ? ", and your opportunistic behavior towards it has caused hatred there" : ""}.`);
				} else {
					frag.append(`衰败的旧世界国家没有什么特别之处 ${V.terrain === "oceanic" ? "on the shoreline nearest" : "near"} the arcology.`);
				}
			} else {
				if (V.peacekeepers.strength >= 50) {
					frag.append(`将军 ${V.peacekeepers.generalName} 如今作为军阀统治着自由城附近的一片地区，利用他昔日维和部队的男女成员来维持统治。`);
					if (V.peacekeepers.attitude >= 100) {
						frag.append(` 该地区实际上是你生态建筑的附庸国。`);
					} else {
						frag.append(` 他自认欠你一份人情，会定期进贡从事杂役的奴隶。`);
					}
				} else {
					frag.append(undermine());
				}
			}
		}
		return frag;
	}

	function undermine() {
		const span = document.createElement("span");
		span.append(undermineContent());
		return span;

		function undermineContent() {
			const fragment = document.createDocumentFragment();

			fragment.append(`有一支由将军率领的维和部队 ${V.peacekeepers.generalName} 在自由市附近的动荡地区。`);

			if (V.peacekeepers.undermining > 0) {
				fragment.append(`你正在花费¤`,
					App.UI.DOM.makeTextBox(V.peacekeepers.undermining, v => {
						V.peacekeepers.undermining = Math.clamp(Math.ceil(v / 1000) * 1000, 0, 10000);
						App.UI.DOM.replace(span, undermineContent());
					}, true),
					` 每周在旧世界散布削弱维和部队的虚假信息。`);
			} else {
				fragment.append(` 你没有在削弱维和部队。 `,
					App.UI.DOM.link("发起虚假宣传", () => {
						V.peacekeepers.undermining = 1000;
						App.UI.DOM.replace(span, undermineContent());
					}));
			}

			return fragment;
		}
	}

	addParagraph(peacekeepers(), lastElement);

	return fragment;
};
