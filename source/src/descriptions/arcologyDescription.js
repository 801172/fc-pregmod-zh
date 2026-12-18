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
			`, 你的生态建筑群，位于一座自由城市中，在 ${V.terrain === "oceanic" ? "the middle of the ocean" : V.continent}. It is a huge structure whose${V.arcologyUpgrade.apron === 1 ? " solar-paneled" : ""} skin gleams in the sunshine${V.arcologyUpgrade.hydro === 1 ? ", 而郁郁葱葱的外部水培舱则赋予它一种生机勃勃的气息" : ""}. `);

		let buffer = [];
		if (V.weatherCladding === 1) {
			buffer.push(`它美丽外观的大部分如今被暗淡的耐候覆面板遮住${V.arcologyUpgrade.spire === 1 ? ", 不过其最高点由一座高耸优雅的尖塔封顶" : ""}.`);
		} else if (V.weatherCladding === 2) {
			buffer.push(`它曾经单调的外立面已全部改造，覆以令人惊叹的金色板材，图案夺目${V.arcologyUpgrade.spire === 1 ? ", 其最高处冠以一座高耸壮丽的尖塔" : ""}.`);
		}
		buffer.push(`Its${V.weatherCladding === 2 ? " glorious" : V.weatherCladding > 0 ? " dull" : V.arcologyUpgrade.apron === 1 ? " shining" : ""} bulk`);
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
					buffer.push(`Today is a stunningly perfect day. The ${V.terrain === "oceanic" ? "seagulls are squawking" : "birds are singing"}, 阳光灿烂，集市上充满了交易的声音与欢笑。`);
				} else if (V.weatherToday.name === "Heavy Rain") {
					buffer.push(`今天下着倾盆大雨，但这并未'……没能阻止你的市民戴上帽子和雨伞，依然前往市场。市民和奴隶都聚集在雨篷下，彼此挤靠在一起's umbrellas.`);
				} else if (V.weatherToday.name === "Gentle Snow") {
					buffer.push(`It's a beautiful snowy day outside. The arcology has a gorgeous sheet of pure white snow and you can see a few jolly-looking snowmen built in the brisk chill. Citizens are wearing light furs and drinking hot coffee in the lovely weather.`);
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
					buffer.push(`It's a thundering downpour today. The cracks of loud thunder occasionally make someone jump with surprise, but people still soldier on in raincoats and umbrellas.`);
				} else if (V.weatherToday.name === "Acid Rain") {
					buffer.push(`Acidic rain splashes down today with an intimidating sizzle. Beyond how disgusting the toxic rain is, it's not actually particularly dangerous though, and most people are still out in the streets.`);
				} else if (V.weatherType === 1) {
					buffer.push(`它'今天外面特别热，但这并没有't stopped the flow of commerce. Your industrious citizens are donning headscarves and hats to protect themselves from the heat as they trade and work in the streets, slick with sweat.`);
				} else if (V.weatherType === 2) {
					buffer.push(`它'今天风特别大，但这风并不't bothering anyone too much. The breeze is almost refreshing, walking through the arcology's streets.`);
				} else if (V.weatherType === 3) {
					buffer.push(`空气中弥漫着一层淡淡的雾霾，让整个生态建筑群笼罩在雾气中，但烟尘还不算太严重。`);
				} else if (V.weatherType === 4) {
					buffer.push(`It's a nice day today, save for the slight haze of corruptive toxicity hanging in the air. The miasma is light enough that you can barely notice it, but it makes you turn up your nose in disgust when you do.`);
				} else if (V.weatherType === 5) {
					buffer.push(`It's an especially cold day today and many citizens are opting to do their business in the warm confines of their homes and shops. This is the perfect kind of weather for curling up with a couple of slaves on your bed.`);
				} else if (V.weatherType === 6) {
					buffer.push(`今天户外天气不错，市民们像往常一样在熙熙攘攘的市场里交易、交谈。`);
				}
				break;
			case 3:
				if (V.weatherToday.name === "Extreme T-Storms") {
					buffer.push(`It's a torrent of rain and thunder today. Lightning angrily flashes through the air and the streets are watery and clogged, the cracks of terrifying thunder threatening to smash against the walls of the arcology. Many citizens are staying inside due to the awful storm.`);
				} else if (V.weatherToday.name === "Heavy Acid Rain") {
					buffer.push(`Intense acidic rain splashes down from the skies, sizzling and popping against the arcology walls. The acid rain today is bad enough to be painful on bare skin, and it slowly rusts away metal like a toxic miasma. Many citizens are staying inside to avoid the horrific, polluted rain.`);
				} else if (V.weatherType === 1) {
					buffer.push(`外面是酷热的一天，许多市民已经躲进室内，以逃避令人窒息的炎热; those who haven't are wearing dusters and headscarves to protect themselves. The rustle of sand whips at the exterior of the arcology, and a haze of heat shimmers in the air.`);
				} else if (V.weatherType === 2) {
					buffer.push(`It's an extremely windy day, riling up the waters and winds around the arcology into a chaotic frenzy. Fear of flooding and tornado damage is nearly omnipresent. The winds howl outside the arcology's walls.`);
				} else if (V.weatherType === 3) {
					buffer.push(`A fog of smoke hangs in the air, clouding up the outdoors with ecological pollution. Many citizens have donned masks out today to protect themselves from the ash and smoke drifting through.`);
				} else if (V.weatherType === 4) {
					buffer.push(`A cloud of corrupt, polluted miasma hangs over the arcology from the fires of industry roaring all around it. Many citizens have donned masks to walk outside today, hopefully free of the polluting smog.`);
				} else if (V.weatherType === 5) {
					buffer.push(`It's a freezing day outside today, and citizens are wearing thick fur jackets and dusters to protect themselves from the bitter cold. Snow bites at the exterior of the arcology, dusting everything in a fine white layer, and many citizens have retreated inside to escape the chill.`);
				} else if (V.weatherType === 6) {
					buffer.push(`The arcology rumbles with the dangerous instability of the earth underneath its feet. Every so often, the arcology shakes, but its powerful supporting beams keep it locked securely in place.`);
				}
				break;
			case 4:
				if (V.weatherToday.name === "Cataclysmic Rains") {
					buffer.push(`The arcology is drenched in water, with constant rainfall so dense and violent that it's hard to breathe without drowning. Roads and bridges are flooded out, and lesser buildings near the arcology are washed away.`);
				} else if (V.weatherToday.name === "Ion Storm") {
					buffer.push(`Eerie glowing particles and flashing lights surround the arcology, as charged ions and radioactive dust batter the walls, driven by high winds and unstable magnetic fields. Unshielded electronics constantly malfunction, and radio and radar are rendered useless, stranding survivors in lonely silence.`);
				} else if (V.weatherType === 1) {
					buffer.push(`The fury of the sun descends upon the arcology. Sand and stone roar outside the gates, and a brutal haze of raw heat shimmers through every inch of the city. Metal and rubber are melting in the open air, the lands around the arcology are scorched into a burnt wasteland.`);
				} else if (V.weatherType === 2) {
					buffer.push(`The rage of the wind descends upon the arcology. Horrific tornados whip furiously at the arcology's walls, the crack of thunder and lightning strikes down to every side, and less stable buildings outside the gilded walls are ripped and shattered by the angry winds.`);
				} else if (V.weatherType === 3) {
					buffer.push(`A suffocating cloud of ash and smoke descends upon the arcology. The smoky ash is so thick it blots out windows and glasses, and even bulky masks aren't immune to the choking grasp of the smoky haze.`);
				} else if (V.weatherType === 4) {
					buffer.push(`A horrific fog of corruption descends upon the arcology. The pollution in the air is practically visible, blurring the air with the thick, smelly fog of mankind's arrogant industry. Waters outside the arcology are turning unnatural greens and reds, and the drift of deadly radiation lingers poisonously nearby.`);
				} else if (V.weatherType === 5) {
					buffer.push(`The frenzy of winter descends upon the arcology. Terrible whips of snow smash against the arcology's walls and coat everything in a deep white, absorbing all into a howling vortex of ice and snow. Even the thickest furs seem to offer little protection against this arctic chill.`);
				} else if (V.weatherType === 6) {
					buffer.push(`The anger of the earth has come up towards the arcology. The whole city rumbles and quivers with the force of shifting tectonic plates underneath, sending mud crashing against the arcology's walls and violently shaking the whole arcology every so often with enough force to throw things off shelves and send them crashing to the ground.`);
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
			buffer.push(`The central ${statue} ⟦0⟧ 的身影高耸于这片区域之上。`);
		}
		if (A.FSSupremacistDecoration === 100) {
			buffer.push(`The central ${statue} figure has distinctly ${A.FSSupremacistRace} features.`);
		}
		if (A.FSSubjugationistDecoration === 100) {
			buffer.push(`The slaves have exaggerated ${A.FSSubjugationistRace} features.`);
		}
		if (A.FSGenderRadicalistDecoration === 100) {
			buffer.push(`这些奴隶全是雌雄同体者。`);
		}
		if (A.FSGenderFundamentalistDecoration === 100) {
			buffer.push(`这些奴隶全是完美无瑕的女性。`);
		}
		if (A.FSPaternalistDecoration === 100) {
			buffer.push(`奴隶们正满怀崇拜地仰望着中央的 ${statue} figure.`);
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
			buffer.push(`The slaves are quite short.`);
		}
		if (A.FSAssetExpansionistDecoration === 100) {
			buffer.push(`这些奴隶的胸部大得不切实际，几乎和她们身体的其他部分一样大。`);
		}
		if (A.FSRepopulationFocusDecoration === 100) { /* Can this be made one line? */
			if (V.PC.vagina !== -1) {
				buffer.push(`这些奴隶都怀有身孕，孕肚很大，正如中央的 ${V.PC.dick !== 0 ? "futanari" : "female"} figure.`);
				if (V.PC.counter.birthsTotal > 0) {
					if (V.PC.counter.birthsTotal > 2) {
						buffer.push(`Surrounding the piece are ${num(V.PC.counter.birthsTotal)} small marble statues of little infants,`);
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
			buffer.push(`The central`);
			if (V.PC.dick > 0) {
				if (V.PC.vagina >= 0) {
					buffer.push(`futanari figure's balls are oversized and ${hisP} stomach slightly rounded,`);
				} else if (V.PC.boobs >= 300) {
					buffer.push(`双性人雕像的睾丸因精液而肿胀,`);
				} else {
					buffer.push(`男性角色的睾丸因精液而肿胀,`);
				}
				buffer.push(`announcing its virility,`);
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
			buffer.push(`Both the central ${statue} figure and the slaves are ${A.FSPhysicalIdealistLaw === 1 ? "quite fit" : "very muscular"}.`);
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
			buffer.push(`The central ${statue} figure has a halo behind ${hisP} 头部，奴隶们则摆出膜拜的姿态。`);
		}
		if (A.FSRomanRevivalistDecoration === 100) {
			buffer.push(`The central ${statue} figure is wearing a toga; ${heP} has a laurel wreath about ${hisP} brow.`);
		}
		if (A.FSNeoImperialistDecoration === 100) {
			buffer.push(`The central ${statue} 人物身穿一套贴身的先进战斗装甲，清晰地勾勒出 ${hisP} 肌肉线条，头顶还戴着一顶华丽的帝皇冠冕 ${hisP} 头部。`);
		}
		if (A.FSAztecRevivalistDecoration === 100) {
			buffer.push(`The central ${statue} 人物身披一件饰有宝石的羽毛斗篷; ${heP} has a giant headdress on ${hisP} 头部。`);
		}
		if (A.FSEgyptianRevivalistDecoration === 100) {
			buffer.push(`The central ${statue} 人物头戴法老的冠冕。`);
		}
		if (A.FSEdoRevivalistDecoration === 100) {
			buffer.push(`The central ${statue} 人物一只手自信地搭在入鞘的武士刀和胁差的刀柄上 ${heP} has thrust through the sash about ${hisP} waist.`);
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
		buffer.push(`The entryway features the first of ${A.name}'……的众多公共屏幕阵列。`);
		if (A.FSSupremacistDecoration >= 40) {
			buffer.push(`有些正在播放表示支持的脱口秀和纪录片 ${A.FSSupremacistRace} supremacy.`);
		}
		if (A.FSSubjugationistDecoration >= 40) {
			buffer.push(`有些正在播放冗长的伪科学节目，解释着 ${A.FSSubjugationistRace} degeneracy.`);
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
			buffer.push(`Some are showing propaganda discouraging slave pregnancy, while encouraging the Elite to interbreed. Others urge free citizens to join the Societal Elite today.`);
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
			buffer.push(`Some are showing`);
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
			buffer.push(`Some are showing announcements on ${A.name}'国家媒体为教化公民而制作的进展节目。`);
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
					buffer.push(`The featured slave actresses are all MILFs.`);
				} else if (V.brothelAdsOld === -1) {
					buffer.push(`The featured slave actresses are all nice and young.`);
				} else if (V.brothelAdsOld === -2) {
					buffer.push(`The featured slave actresses are all teenagers.`);
				} else if (V.brothelAdsOld === -3) {
					buffer.push(`The featured slave actresses are all lolis.`);
				} else {
					buffer.push(`The featured slave actresses vary in age.`);
				}
				if (V.brothelAdsStacked === 1) {
					buffer.push(`Lots of bouncing breasts and butts`);
				} else if (V.brothelAdsStacked === -1) {
					buffer.push(`Lots of trim breasts and shapely butts`);
				} else {
					buffer.push(`A variety of breast and butt sizes and shapes`);
				}
				buffer.push(`are on display, and`);
				if (V.brothelAdsImplanted === 1) {
					buffer.push(`most of these are augmented by implants.`);
				} else if (V.brothelAdsImplanted === -1) {
					buffer.push(`they're all natural.`);
				} else {
					buffer.push(`some are augmented by implants.`);
				}
				if (V.seePreg === 1) {
					if (V.brothelAdsPreg === 1) {
						buffer.push(`Most of the slaves have firm, rounded bellies.`);
					} else if (V.brothelAdsPreg === -1) {
						buffer.push(`Most of the slaves have firm, flat bellies.`);
					} else {
						buffer.push(`Some of the slaves are pregnant.`);
					}
				}
				if (V.brothelAdsModded === 1) {
					buffer.push(`Everything is heavily pierced and tattooed.`);
				} else if (V.brothelAdsModded === -1) {
					buffer.push(`Everything is free of tattoos and piercings.`);
				} else {
					buffer.push(`Some of these assets are tattooed and pierced, and some aren't.`);
				}
				buffer.push(`The slaves in the ads are`);
				if (V.brothelAdsXX === 1) {
					buffer.push(`sucking dick and taking cock in their pussies and asses.`);
				} else if (V.brothelAdsXX === -1) {
					buffer.push(`sucking cock and being assfucked while their dicks flop around.`);
				} else {
					buffer.push(`sucking dick and taking anal, and the ones that have pussies are being fucked there, too.`);
				}
				const t = `因此, ${V.brothelName} 被誉为出租的必去之地`;
				if (V.brothelAdsXX === 1) {
					if (V.brothelAdsImplanted === 1 && V.brothelAdsStacked === 1) {
						buffer.push(`${t} a${V.brothelAdsPreg === 1 ? " pregnant" : ""} bimbo's pussy.`);
					} else if (V.brothelAdsOld === 1) {
						buffer.push(`${t} a${V.brothelAdsPreg === 1 ? " pregnant" : ""} MILF's tits.`);
					} else if (V.brothelAdsOld === -3) {
						buffer.push(`${t} ${addA(`${V.brothelAdsPreg === 1 ? "pregnant " : ""}${V.brothelAdsStacked === 1 ? "oppai " : ""}萝莉。`)}`);
					} else if (V.brothelAdsPreg === 1) {
						buffer.push(`${t} a pregnant girl.`);
					}
				} else if (V.brothelAdsXX === -1) {
					if (V.brothelAdsStacked === 1) {
						buffer.push(`${t} a shemale's asspussy.`);
					} else if (V.brothelAdsStacked === -1) {
						buffer.push(`${t} a trap's tight ass.`);
					}
				}

				const whores = App.Entity.facilities.brothel.employees();

				if (whores.length > 5 && whores.every(slave => slave.face > 40)) {
					buffer.push(`${V.arcologies[0].name} 以其美丽的妓女而闻名。`);
				}
			}
			if (V.clubAdsSpending > 0) {
				buffer.push(`Music videos set in ${V.clubName} are also shown frequently.`);
				if (V.clubAdsOld === 1) {
					buffer.push(`The featured strippers are all MILFs.`);
				} else if (V.clubAdsOld === -1) {
					buffer.push(`The featured strippers are all nice and young.`);
				} else if (V.clubAdsOld === -2) {
					buffer.push(`The featured strippers are all teenagers.`);
				} else if (V.clubAdsOld === -3) {
					buffer.push(`The featured strippers are all lolis.`);
				} else {
					buffer.push(`The featured strippers vary in age.`);
				}
				if (V.clubAdsStacked === 1) {
					buffer.push(`Lots of bouncing breasts and butts`);
				} else if (V.clubAdsStacked === -1) {
					buffer.push(`Lots of trim breasts and shapely butts`);
				} else {
					buffer.push(`A variety of breast and butt sizes and shapes`);
				}
				buffer.push(`are on display, and`);
				if (V.clubAdsImplanted === 1) {
					buffer.push(`most of these are augmented by implants.`);
				} else if (V.clubAdsImplanted === -1) {
					buffer.push(`they're all natural.`);
				} else {
					buffer.push(`some are augmented by implants.`);
				}
				if (V.seePreg === 1) {
					if (V.clubAdsPreg === 1) {
						buffer.push(`Most of the strippers have firm, rounded bellies.`);
					} else if (V.clubAdsPreg === -1) {
						buffer.push(`Most of the strippers have firm, flat bellies.`);
					} else {
						buffer.push(`Some of the strippers are pregnant.`);
					}
				}
				if (V.clubAdsModded === 1) {
					buffer.push(`Everything is heavily pierced and tattooed.`);
				} else if (V.clubAdsModded === -1) {
					buffer.push(`Everything is free of tattoos and piercings.`);
				} else {
					buffer.push(`Some of these assets are tattooed and pierced, and some aren't.`);
				}
				buffer.push(`The strippers get naked quickly, and show off`);
				if (V.clubAdsXX === 1) {
					buffer.push(`their pussies and assholes.`);
				} else if (V.clubAdsXX === -1) {
					buffer.push(`their assholes.`);
				} else {
					buffer.push(`their holes.`);
				}
				buffer.push(`这些音乐视频非常受欢迎。`);
				const t = `因此, ${V.clubName} 被称为与之共度狂欢之夜的地方`;
				if (V.clubAdsXX === 1) {
					if (V.clubAdsImplanted === 1 && V.clubAdsStacked === 1) {
						buffer.push(`${t}${V.clubAdsPreg === 1 ? " pregnant" : ""} bimbos.`);
					} else if (V.clubAdsOld === 1) {
						buffer.push(`${t}${V.clubAdsPreg === 1 ? " pregnant" : ""} MILFs.`);
					} else if (V.clubAdsOld === -3) {
						buffer.push(`${t}${V.clubAdsPreg === 1 ? " pregnant" : ""}${V.brothelAdsStacked === 1 ? " oppai" : ""} lolis.`);
					} else if (V.clubAdsPreg === 1) {
						buffer.push(`${t} with pregnant sluts.`);
					}
				} else if (V.clubAdsXX === -1) {
					if (V.clubAdsStacked === 1) {
						buffer.push(`${t} with shemales.`);
					} else if (V.clubAdsStacked === -1) {
						buffer.push(`${t} traps.`);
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
			buffer.push(`Near the penthouse the riot control center can be found. Here dissidents and dangerous political forces of ${A.name} 的严密监控和管理。`);
		}
		if (V.SecExp.buildings.transportHub) {
			buffer.push(`交通枢纽位于生态建筑群的商业区，负责处理新抵达者，他们来到 ${A.name} via ${V.terrain === "oceanic" || V.terrain === "marine" ? "sea" : "land"} in addition to air.`);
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
			buffer.push(`Catgirls have taken on a distinct religious and cultural presence within the arcology, and many citizens give small offerings and worship to the felines given their resemblance to ancient Egyptian Goddesses. Getting to actually fuck one is a mark of exceptionally high prestige, and many poorer citizens seem content to offer their prayers and kiss furry ass, often literally.`);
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
			buffer.push(`Some depict great achievements in ${A.FSSupremacistRace} history.`);
		}
		if (A.FSSubjugationistDecoration >= 60) {
			buffer.push(`Some depict crushing defeats in ${A.FSSubjugationistRace} history.`);
		}
		if (A.FSGenderRadicalistDecoration >= 60) {
			buffer.push(`Some are split horizontally in three: 一部分描绘了插入女性阴道的画面，另一部分描绘了插入扶她'的肛门，第三个描绘了对一个两性人的同时穿透's pussy and anus. The order in which they appear, top to bottom, varies from banner to banner.`);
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
			buffer.push(`Some feature prizewinning cows.`);
		}
		if (A.FSPhysicalIdealistDecoration >= 60) {
			buffer.push(`Some feature`);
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
			buffer.push(`Many include religious iconography.`);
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
			buffer.push(`The central plaza is decorated to look like an enormous plantation garden, with elegant colonnades and hedgerows to direct foot traffic throughout the arcology. A paved square lies at the center with a platform for slave auctions.`);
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
			buffer.push(`They're intelligent and articulate.`);
		}
		if (A.FSPaternalistDecoration >= 80) {
			buffer.push(`All are healthy and happy.`);
		}
		if (A.FSBodyPuristDecoration >= 80) {
			buffer.push(`她们大多漂亮且纯洁无瑕。`);
		}
		if (A.FSStatuesqueGlorificationDecoration >= 80) {
			buffer.push(`不少人比同龄人更高挑。`);
		}
		if (A.FSTransformationFetishistDecoration >= 80) {
			if (A.FSTransformationFetishistResearch === 1) {
				buffer.push(`Most have absolutely enormous fake tits, lips and asses. Some even have breasts and butts larger than their entire bodies.`);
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
				buffer.push(`许多人使用带轮子的支架，以便在拥有巨大乳房的情况下仍能站立${V.seeDicks > 0 ? ", 巨大的屁股、树干般的鸡巴和巨石般大小的睾丸" : " and massive asses"}.`);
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
				buffer.push(`他们的身体一律匀称健康${A.FSRomanRevivalist > 0 ? " 遵循希腊化传统" : ""}.`);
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
				buffer.push(`On several raised stands around the plaza, girls with dicks are stripping for the pleasure of passersby. Some of them are noticeably pregnant, despite lacking vaginas.`);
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
			buffer.push(`Numerous downtrodden slaves are working on the plaza at menial tasks. Some are even carrying citizens in sedan chairs.`);
		}
		if (A.FSSupremacistDecoration >= 80) {
			buffer.push(`广场各处，各种族的奴隶，除了 ${A.FSSupremacistRace} 可以看到人们搬运东西、打扫，甚至擦鞋。`);
		}
		if (A.FSSubjugationistDecoration >= 80) {
			buffer.push(`在广场中央，正在拍卖一大群惊恐的 ${A.FSSubjugationistRace} slaves is taking place.`);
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
				buffer.push(`a slave dies`);
			} else {
				buffer.push(`a slave successfully rapes`);
			}
			buffer.push(`in gladiatorial combat.`);
		} else if (A.FSAztecRevivalistDecoration >= 80) {
			buffer.push(`祈祷与吟诵声在空间中回荡，短暂地伴随着一名祭品的 ${FutureSocieties.isActive('FSPaternalist', A) ? "moaning" : "last scream"} as the rite completes.`);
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

	const citizenCount = `${num(V.ACitizens)} citizens and ${num(V.ASlaves + slaveCount())} slaves live in ${A.name}.`;

	function fsLaws() {
		let buffer = [];
		if (A.FSSupremacistLawME === 1) {
			buffer.push(`The citizenry is entirely ${A.FSSupremacistRace}.`);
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
				buffer.push(`Breast implants are almost universal; ${!FutureSocieties.isActive('FSSlimnessEnthusiast', A) ? "在奴隶群体中，M罩杯的胸部低于平均水平" : "即使是最纤细的奴隶也长着一对过于圆润的胸部气球"}.`);
			} else {
				buffer.push(`Breast implants are almost universal; ${!FutureSocieties.isActive('FSSlimnessEnthusiast', A) ? "D罩杯的胸部在奴隶群体中低于平均水平" : "即使是最纤细的奴隶也长着一对过于圆润的胸部气球"}.`);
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

	addParagraph(deco80part2(), citizenCount, fsLaws(), `Its lingua franca is ${V.language}.`);

	/**
	 * @returns {DocumentFragment}
	 */
	function peacekeepers() {
		const frag = document.createDocumentFragment();

		if (V.plot) {
			if (V.peacekeepers.state <= 1) {
				if (V.invasionVictory) {
					frag.append(`The area previously occupied by the little old world country whose collapse led to a failed invasion of the Free City is a lawless wilderness.`);
				} else if (V.week > 29) {
					frag.append(`生态建筑附近的一个旧世界小国正在走向崩溃${V.nationHate ? ", 而你对它的投机行为已经在当地招致了仇恨" : ""}.`);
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
				fragment.append(` You are spending ¤`,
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
