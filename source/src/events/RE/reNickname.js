App.Events.RENickname = class RENickname extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.nicknamesAllowed === 1
		];
	}

	actorPrerequisites() {
		const prereqs = [[ // one actor
			(s) => (V.week - Math.max(0, s.weekAcquired)) >= 4, // owned for at least four weeks
			(s) => s.assignment !== Job.ARCADE, // not immured in the arcade
			(s) => s.fuckdoll === 0, // not in a Fuckdoll suit
			(s) => !s.slaveName.includes("'"), // doesn't have a nickname yet
			(s) => this.getQualifiedNicknames(s).size > 0 // qualifies for at least one nickname category
		]];
		if (this.params.type === "RNIE") { // if a slave could qualify for the individual variant of this event, prohibit her from qualifying for the nonindividual variant
			prereqs[0].push((s) => !assignmentVisible(s) && ![Job.MASTERSUITE, Job.CONCUBINE, Job.QUARTER].includes(s.assignment));
		}
		return prereqs;
	}

	/** Chainable method to set the prerequisites, weight, and other settings depending on whether it's called as an individual or nonindividual event.
	 * @param {"RIE"|"RNIE"} eventType - RIE if individual, RNIE if nonindividual
	 */
	setType(eventType) {
		this.params.type = eventType;
		return this;
	}

	/** Nickname event weight, ONLY when called as a nonindividual event, actually depends on the selected actor's devotion, which is SUPER WEIRD. But whatever, we can totally do that...
	 * @returns {number}
	 */
	get weight() {
		if (this.params.type === "RNIE") {
			const [slave] = this.actors.map(a => getSlave(a));
			return (slave.devotion >= -20) ? 2 : 1;
		} else {
			return 1;
		}
	}

	execute(node) {
		const [slave] = this.actors.map(a => getSlave(a));
		const {He, he, him} = getPronouns(slave);

		const qualifiedNicknames = this.getQualifiedNicknames(slave);
		let seed = Array.from(qualifiedNicknames.keys()).random();
		App.Events.drawEventArt(node, slave);
		const intro = App.UI.DOM.makeElement("div");
		node.append(intro);
		intro.append(introPassage());

		/** @returns {DocumentFragment} */
		function introPassage() {
			const el = new DocumentFragment();
			const r = [];
			const {nicknameArray, situationDesc, applyDesc, notApplyDesc} = qualifiedNicknames.get(seed);
			let nickname = either(...nicknameArray);
			const catEl = App.UI.DOM.makeElement("div", selectCategory(V.debugMode > 0 && V.debugModeEventSelection > 0));
			r.push(catEl);
			r.push(App.UI.DOM.slaveDescriptionDialog(slave), situationDesc);
			const nickEl = App.UI.DOM.makeElement("span", selectNickname(V.debugMode > 0 && V.debugModeEventSelection > 0));
			r.push(`你开始无意中听到你的其他奴隶这样称呼 ${him} as`, nickEl);
			App.Events.addParagraph(el, r);
			App.Events.addResponses(el, [
				new App.Events.Result("鼓励使用这个昵称", encourage),
				new App.Events.Result("不赞成，但鼓励其他奴隶想出更好的绰号", () => {
					seed = Array.from(qualifiedNicknames.keys()).random();
					jQuery(intro).empty().append(introPassage());
					return ``;
				}),
				new App.Events.Result("阻止这件事", () => {
					disableCheats();
					return `一旦你表明对此事的意愿, ${slave.slaveName} 被称为 ${slave.slaveName} 再次。 ${slave.slaveName} ${notApplyDesc}`;
				}),
				new App.Events.Result("永远不许使用昵称", () => {
					disableCheats();
					V.nicknamesAllowed = 0;
					return `你明确表示，给奴隶命名的权力只属于你一个人。`;
				})
			]);
			return el;
			function disableCheats() {
				$(catEl).empty().append(selectCategory(false));
				$(nickEl).empty().append(selectNickname(false));
			}

			/**
			 * @param {boolean} cheat
			 * @returns {DocumentFragment}
			 */
			function selectCategory(cheat) {
				const el = new DocumentFragment();
				if (cheat) {
					App.UI.DOM.appendNewElement("span", el, `选择昵称类别 `);
					const options = [];
					for (const category of qualifiedNicknames.keys()) {
						options.push({key: category, name: category});
					}
					el.append(App.UI.DOM.makeSelect(options, seed, value => {
						seed = value;
						jQuery(intro).empty().append(introPassage());
					}));
				}
				return el;
			}

			/**
			 * @param {boolean} cheat
			 * @returns {DocumentFragment}
			 */
			function selectNickname(cheat) {
				const el = new DocumentFragment();
				if (cheat) {
					const options = [];
					for (const category of nicknameArray) {
						options.push({key: category, name: `'${category}'`});
					}
					el.append(App.UI.DOM.makeSelect(options, nickname, name => {
						nickname = name;
					}));
				} else {
					App.UI.DOM.appendNewElement("span", el, `${nickname} `, "pink");
				}
				App.UI.DOM.appendNewElement("span", el, `${slave.slaveName}.`, "pink");
				return el;
			}

			/** @returns {string[]} */
			function encourage() {
				disableCheats();
				const r = [];
				r.push(`无论 ${slave.slaveName} 对被称作 ${nickname} 的感受如何，${he} 知道这些都已经无关紧要了`);
				if (!canHear(slave)) {
					r.push(`当 ${he} 得知你也`);
				} else {
					r.push(`${he} 第一次听到你`);
				}
				r.push(`用这种方式称呼 ${him}。<span class="hotpink">${He} 对你变得更加顺从了。</span> ${slave.slaveName} ${applyDesc}`);
				slave.devotion += 4;
				slave.slaveName = `'${nickname}' ${slave.slaveName}`;
				return r;
			}
		}
	}

	/** Fetch nickname data for a particular category and slave
	 * @param {FC.SlaveState} slave
	 */
	getQualifiedNicknames(slave) {
		const implanted = (slave.boobsImplant / slave.boobs) >= 0.60 || (slave.buttImplant / slave.butt) > 0.60;
		/** @type {Map<string, {nicknameArray: Array<string>, situationDesc: string, applyDesc: string, notApplyDesc: string}>} */
		const nickMap = new Map([]);
		const {
			He, he, His, his, him,
			Hers, hers, himself, girl, woman
		} = getPronouns(slave);

		// One condition
		if (slave.nationality) {
			nickMap.set(
				"nationality", {
					get nicknameArray() {
						switch (slave.nationality) {
							case "Afghan":
								return ["Afghan", "Afghani", "Avagana", "Bactrian", "Bagram", "茶女", "Herat", "Kabul", "Kandahar", "Pashtun", "Peshawar", "Poppy", "Rubab", "Taliban"];
							case "Albanian":
								return ["Albani", "Albanian", "Albanoi", "Durrës", "鹰之子", "Hoxha", "阿尔巴尼亚母亲", "Qemali", "Sejdia", "Shiptar", "Skanderbeg", "Tirana", "Understanding", "白山"];
							case "Algerian":
								return ["Algerian", "Algiers", "Casbah", "Corsair", "玛兹甘纳之女", "Djamila", "Harki", "Hassiba", "Oran", "Pied-Noir", "Sanhaja", "Zhora"];
							case "American":
								return ["American", "Amerifat", "苹果派", "Atlanta", "秃鹰", "Baseball", "Boston", "Burger", "California", "Chicago", "Colonist", "Columbia", "Cowgirl", "Dallas", "Detroit", "大撒旦", "枪械爱好者", "Hollywood", "Houston", "自由女神", "拉斯维加斯", "孤星", "洛杉矶", "Miami", "Murica", "纽约", "Philadelphia", "Plymouth", "旧金山", "Seattle", "Septic", "Stars & Stripes", "Trump", "U.S.A.", "Ugly", "山姆大叔", "美利坚合众国人", "美国人", "Usonian", "Washington", "Yank", "Yankee"];
							case "Andorran":
								return ["Andor", "Andorran", "Catalan", "Forester", "地狱谷", "拉维拉", "莱斯埃斯卡尔德斯", "Pyrenees", "Scrub", "滑雪之旅", "Skossyreff", "Urgell"];
							case "Angolan":
								return ["Angolan", "卡桑热低地", "Cabinda", "Conqueror", "Huambo", "Luanda", "Matamba", "Ndongo", "Ngola", "Nzinga"];
							case "Antiguan":
								return ["所有圣人", "Ancient", "Antiguan", "Barbuda", "Barbudan", "Barbudian", "Bearded", "无花果树", "Leeward", "Redonda", "Seville", "圣约翰", "旧大教堂的圣母", "Whitewood"];
							case "Argentinian":
								return ["Argentine", "Argentinean", "Argentinian", "Blanca", "布宜诺斯艾利斯", "Córdoba", "Evita", "Gaucha", "Macri", "Malvinas", "Patagonia", "Perón", "银河", "Silvery"];
							case "Armenian":
								return ["Apricot", "Aram", "Armenian", "Armo", "Assembler", "Duduk", "Gyumri", "Hachik", "Hayastan", "Khorovats", "米尼山", "母亲亚美尼亚", "Rabiz", "Urmani", "Yerevan"];
							case "Aruban":
								return ["芦荟", "Aruban", "Caquetio", "Croes", "Djucu", "Giant", "Golden", "Oranjestad", "Papiamento", "Shell", "圣尼古拉斯", "Well-Placed"];
							case "Australian":
								return ["Abo", "Adelaide", "Aussie", "Australian", "Bogan", "Brisbane", "Bunyip", "Canberra", "Convict", "Crikey", "Didgeridoo", "Dingo", "澳大利亚", "Emu", "G'Day", "黄金海岸", "Incognita", "Kangaroo", "Mad", "Melbourne", "新荷兰", "Oz", "Perth", "Sheila", "Skip", "Skippy", "南方大陆", "Sydney"];
							case "Austrian":
								return ["Anschluss", "Austrian", "Bavarian", "Bundesadler", "东方领域", "Fritzl", "Fut", "Graz", "Innsbruck", "Linz", "Maria", "Österreich", "尖峰山", "Vienna", "Wiener", "Willendorf"];
							case "Azerbaijani":
								return ["Arran", "Atropatene", "Azerbaijani", "Azerbaijanian", "Azeri", "Baku", "Balaban", "黑一月", "高加索阿兰", "Ganja", "圣火", "Musavat", "Shirvan", "Transcaucasia"];
							case "Bahamian":
								return ["巴哈马妈妈", "Bahamian", "大上中", "Bimini", "Castaway", "Columbus", "Creole", "Freeport", "低潮", "Lucayan", "Nassau", "新普罗维登斯", "浅海", "南十字", "Symonette", "Windsor"];
							case "Bahraini":
								return ["Al-Hasa", "Arad", "Awal", "Bahraini", "Bahri", "Dilmun", "Manama", "Nestorian", "Pearl", "Qarmatian", "Riffa", "两海", "Tylos", "Zubarah"];
							case "Bangladeshi":
								return ["Bangamata", "Bangla", "Bangladeshi", "Bengal", "Bengalese", "Bengali", "Bengi", "Bengullie", "Bennie", "Bhang", "Bhibhi", "Bhola", "Chittagong", "Deshi", "Dhaka", "Dotara", "东巴基斯坦", "Jackfruit", "快乐孟加拉", "Mujibnagar", "Sweatshop", "Tiger", "Vanga"];
							case "Barbadian":
								return ["Bajan", "Barbadian", "Bim", "Bimshire", "Bridgetown", "无花果树", "飞鱼", "小英格兰", "Speightstown", "甘蔗", "岩石"];
							case "Belarusian":
								return ["Belarusian", "Bulbash", "Draniki", "Homel", "Homyel", "Lukashenko", "Mahilyow", "Minsk", "Ruthenia", "Shlyukha", "Šliucha", "Stalker", "白俄罗斯"];
							case "Belgian":
								return ["愤怒的隆起", "Antwerp", "Belgae", "Belgian", "Belgica", "Brussels", "Dazzling", "Liège", "波蒂奇哑剧", "Sprout", "Straatmeid", "Truttemie", "Waffles"];
							case "Belizean":
								return ["Beacon", "Belizean", "Belmopan", "伯利兹", "大蓝洞", "Muddy-Watered", "Punta", "圣伊尼亚西奥", "Shady", "Wallace"];
							case "Beninese":
								return ["Abomey-Calavi", "Abomey", "Ahosi", "Balleland", "Beninese", "Beninois", "Bight", "Borgu", "Cotonou", "Dahomey", "Mino", "Porto-Novo", "Tribal", "Ubinu", "Vexation"];
							case "Bermudian":
								return ["百慕大三角", "Bermudan", "Bermúdez", "Bermudian", "Devil", "Hamilton", "Onion", "葡萄牙岩", "海冒险", "圣乔治", "野猪"];
							case "Bhutanese":
								return ["Bhutanese", "Boutan", "Butt", "龙后", "Druk", "西藏尽头", "冈喀拉朋松", "幸福报告", "Highlander", "Phuntsholing", "Punakha", "Takin", "Thimphu", "雷龙"];
							case "Bissau-Guinean":
								return ["Bafatá", "Bissau-Guinean", "Bissau", "Bissorã", "Boe", "Bolama", "Cabral", "Cacheu", "Gabu", "Gabú", "Kaabu", "Kansala", "Kriol", "葡萄牙几内亚", "奴隶海岸"];
							case "Bolivian":
								return ["Bolívar", "Bolivian", "Charango", "Charcas", "Chuquisaca", "埃尔阿尔托", "拉巴斯", "Potosí", "圣克鲁斯", "Sucre", "Titicaca", "上秘鲁"];
							case "Bosnian":
								return ["班库林", "巴尼亚卢卡", "Bosniak", "Bosnian", "Boundary", "Brčko", "公爵领地", "Herzegovina", "Herzegovinian", "Izetbegović", "Princip", "奔流之水", "Sarajevo", "Srebrenica", "Stećak", "Tvrtko"];
							case "Brazilian":
								return ["7-1", "Amazon", "Bauru", "贝洛奥里藏特", "Bracile", "Brasília", "Brazilian", "Brazilwood", "Bunda", "卡门·米兰达", "Carnival", "Dago", "共和国雕像", "Favelada", "圣十字", "Hue", "Ipanema", "Monkey", "棕榈树", "Pindorama", "Ragamuffin", "Red-Wood", "里约热内卢", "São Paulo", "真十字", "Zika"];
							case "British":
								return ["Albion", "Angle", "大本钟", "Birmingham", "Brexit", "Brigid", "Bristol", "Brit", "Britannia", "Britbong", "British", "Briton", "Bulldog", "Chav", "English", "Fish'n'Chips", "Gov'nor", "简·布尔", "Leeds", "Limey", "Liverpool", "London", "Manchester", "北爱尔兰人", "老狐狸", "Pikey", "Pommie", "Rosbif", "圆桌", "Scottish", "Scrubber", "Slag", "Slapper", "Welsh", "白色悬崖"];
							case "Bruneian":
								return ["和平居所", "文莱斯里巴加湾", "Barunah", "Bolkiah", "文莱美人", "Bruneian", "Camphor", "中国寡妇", "Cockfight", "Jerudong", "Kinabalu", "古鲁贝莱特", "Limbang", "Seafarer", "Sultan", "白人拉贾"];
							case "Bulgarian":
								return ["Bulgar", "Bulgarian", "Disordered", "五支箭", "Gaida", "Karanovo", "Kubrat", "母亲保加利亚", "Nikopol", "Pliska", "Plovdiv", "Sofia", "分裂", "Varna", "Zhivkov"];
							case "Burkinabé":
								return ["Bobo-Dioulasso", "布基纳法索", "Burkinabé", "Compaoré", "Dyula", "父亲的家", "Honest", "Lamizana", "Mossi", "Ouagadougou", "Sankara", "上沃尔特", "Upright"];
							case "Burmese":
								return ["Bamar", "Brahma", "缅甸剃须", "Burman", "缅甸蟒蛇", "Burmese", "Fast-Strong", "金三角", "Irrawaddy", "Mandalay", "Myanma", "Myanmar", "Myanmese", "Naypyidaw", "Pagan", "Rangoon", "Yangon"];
							case "Burundian":
								return ["Bagaza", "Bujumbura", "Burundian", "Gitega", "Heha", "Impunity", "Martyazo", "Micombero", "Muyinga", "Ngozi", "Rundi", "Umurundi", "Urundi"];
							case "Cambodian":
								return ["吴哥窟", "美丽享受者", "Cambodian", "Chenla", "柬埔寨假期", "Indochina", "Kamboja", "Kampuchea", "红色高棉", "Khmer", "杀戮场", "Kouprey", "Lovek", "Naga", "金边", "波尔布特", "暹粒", "图莱斯陵", "Unshaken", "Yasodharapura"];
							case "Cameroonian":
								return ["微型非洲", "Bakassi", "Bamenda", "Biya", "Cameroonian", "Camfranglais", "Douala", "Fon", "鬼虾", "Kamerun", "虾河", "Wouri", "Yaoundé"];
							case "Canadian":
								return ["Aboot", "Acadia", "Beaver", "Calgary", "Canadian", "Canadienne", "Canuck", "Edmonton", "Eh", "Francisca", "Leaf", "Loonie", "枫糖浆", "Maple", "Montreal", "Mountie", "没有黄金", "Ottawa", "Poutine", "Quebec", "Toronto", "Vancouver", "Villager", "Winnipeg", "Yukon"];
							case "Cape Verdean":
								return ["佛得角", "Cabral", "Cap-Vert", "佛得角人", "旧城", "绿角", "Macronesia", "Mindelo", "Praia", "里贝拉格兰德"];
							case "Catalan":
								return ["Aloja", "Banyoles", "Barcelona", "战斗首领", "Castell", "Catalan", "Catalonian", "Catalufo", "Goth", "Killer", "Lacetani", "新植物", "Sardana", "Segadora", "Senyera", "Spanish", "Xuixo"];
							case "African":
								return ["Abiras", "Banana", "Bangui", "Bimbo", "Bokassa", "Bouar", "C.A.R.", "中非帝国", "中非人", "Chari", "Kolingba", "Sango", "Ubangi-Shari", "Ubangi"];
							case "Chadian":
								return ["Borkou", "Chad", "Chadian", "Déby", "Habré", "Kanem-Bornu", "Lake", "Moundou", "N'Djamena", "Njimi", "Tchadienne", "Tibesti", "Tombalbaye"];
							case "Chilean":
								return ["Araucaria", "Chela", "Chilean", "Chilli", "Chilote", "深雪", "多娜胡安娜", "Hausa", "直升机之旅", "陆地尽头", "Pinochet", "Poet", "高桥", "拉帕努伊", "Rota", "Santiago", "Toya", "Valparaiso", "Valparaíso", "黄翅黑鸟"];
							case "Chinese":
								return ["Beijing", "Boxer", "Cathay", "Changsha", "Chankoro", "Chengdu", "Chinese", "叮当", "Chink", "Chongqing", "Cina", "Dalian", "点心", "Dongguan", "Dragon", "Empress", "Foshan", "长城", "Guangzhou", "Hangzhou", "Harbin", "Hefei", "香港", "Kowloon", "功夫", "铅制玩具", "Lotus", "Macau", "中国制造", "Manchu", "Nanchang", "Nanjing", "Nanking", "Ningbo", "Qingdao", "红龙", "Renmenbi", "Shanghai", "Shantou", "Shenyang", "Shenzhen", "Silken", "Suzhou", "Tianjin", "Triad", "Wenzhou", "Wuhan", "Xi'an", "Xiamen", "Zhengzhou", "Zhongshan"];
							case "Colombian":
								return ["Bogotá", "Bogotazo", "Cafetera", "Cali", "Coca", "Colombian", "Columbus", "Condor", "Crystal", "Cundinamarca", "埃尔多拉多", "FARC", "Guatavita", "Medellín", "新格拉纳达", "帕布丽塔·埃斯科巴", "Violencia"];
							case "Comorian":
								return ["Anjouan", "Comoran", "Comorian", "大岛民", "Karthala", "Mayotte", "Mohéli", "Moon", "Moroni", "Mutsamudu"];
							case "Congolese":
								return ["Brazza", "Brazzaville", "Congolese", "法属刚果", "Kongo", "中非", "Mokele-Mbembe", "Ngouabi", "Nguesso", "Pointe-Noire"];
							case "a Cook Islander":
								return ["Aitutaki", "Amuri", "Arutanga", "Avarua", "库克岛人", "Cook", "Cumberland", "Endeavour", "Hermosa", "Hervey", "Māori", "Pukapuka", "Rarotonga", "圣伯纳多", "双港"];
							case "Costa Rican":
								return ["Alajuela", "Cartago", "咖啡大亨", "哥斯达黎加人", "迪基斯球体", "Ferrer", "Guanacaste", "Limón", "Mekatelyu", "Nicoya", "Oxcart", "富饶海岸", "圣何塞", "Tica"];
							case "Croatian":
								return ["Ban", "Baška", "Branimir", "Croat", "Croatian", "角盔", "Hrvatska", "Mountaineer", "Pavelić", "Split", "Starčević", "Tito", "Tuđman", "Ustaše", "Zagreb"];
							case "Cuban":
								return ["Batista", "猪湾", "Bayamo", "Blockade", "Camagüey", "Castro", "Cienfuegos", "Cigars", "Commie", "Cuban", "Gitmo", "绝佳之地", "Guantanamo", "Guevara", "Havana", "Martí", "导弹危机", "Santiago", "Scarface", "Trinidad"];
							case "Curaçaoan":
								return ["Antillean", "Arawak", "Caquetio", "Curaçaoan", "Divi-Divi", "Djucu", "快乐田野", "Healer", "Heart", "Mirage", "Papiamento", "圣米歇尔", "炖菜猫", "Willemstad"];
							case "Cypriot":
								return ["Atilla", "阿伊亚纳帕", "Chalcopyrite", "Copper", "Cypress", "Cyprian", "Cypriot", "Dove", "Enosis", "Famagusta", "Greek", "Henna", "Larnaca", "Limassol", "Nicosia", "橄榄枝", "Taksim", "Turkish"];
							case "Czech":
								return ["Bohemian", "Bohunk", "Brno", "Čechie", "Czech", "Czechia", "Czechnya", "Czechoslovakia", "双尾狮", "Hussite", "Kunda", "Masaryk", "Moravian", "Ostrava", "Prague", "Silesian", "Václav", "Velvet", "Wenceslaus"];
							case "Danish":
								return ["Aalborg", "Aarhus", "边境森林", "Copenhagen", "Dane", "Danish", "Danske", "Jutland", "Ludertæve", "Odense", "Roskilde", "Schleswig", "Tøs", "Trelleborg", "Viking"];
							case "Djiboutian":
								return ["Adal", "Afar", "阿里萨比埃", "Aptidon", "Booty", "Djiboutian", "法属索马里兰", "Handoga", "Ifat", "Issa", "Loyada", "Obock", "海湾明珠", "Punt", "Qat", "Tadjoura", "Tehuti"];
							case "Dominican":
								return ["Caribbean", "Cibao", "Domingo", "Dominican", "Hispaniola", "Merengue", "Ozama", "Palo", "Quisqueyana", "Samaná", "圣多明各", "西班牙海地", "Taíno", "Trinitaria", "Trujillo", "亚尼亚蒂埃拉"];
							case "Dominiquais":
								return ["沸腾湖", "Domingo", "Dominican", "Dominiquais", "Kalinago", "Leeward", "Natural", "Portsmouth", "红狗", "Roseau", "Sisserou", "Sunday", "高大身躯"];
							case "Dutch":
								return ["Amsterdam", "Cheesehead", "荷兰少女", "Dutch", "Dutchie", "指缝堤坝", "Holland", "Klompendansen", "Netherlander", "Rotterdam", "Slaaf", "Slet", "海牙", "Tulip", "Utrecht", "Windmill"];
							case "East Timorese":
								return ["第27省", "Dare", "Dili", "东帝汶人", "东方东", "Lifau", "Maubere", "葡萄牙帝里", "东帝汶", "Timorese"];
							case "Ecuadorian":
								return ["Cañari", "Cuenca", "Ecuadorian", "Equator", "Galápagos", "光荣五月", "Guayaquil", "Ingapirca", "Julian", "Latacunga", "Liberal", "美洲之光", "Machala", "黑妈妈", "新格拉纳达", "派对巴士", "Portoviejo", "Quito", "Quitus", "Rondador", "Tomebamba"];
							case "Egyptian":
								return ["Aegean", "Al-Askar", "Alexandria", "Cairo", "Cleopatra", "Egyptian", "Fustat", "Giza", "Gypsy", "Kemet", "Luxor", "Memphis", "Misirlou", "Nasser", "Pharaoh", "Ptah", "Pyramid", "Sadat", "Sinai", "Sphinx", "Suez", "Thebes"];
							case "Emirati":
								return ["阿布扎比", "Ajman", "Bedouin", "Dubai", "Emir", "Emirati", "Emiri", "Emirian", "Fujairah", "海湾老虎", "拉斯海马", "Sharjah", "Trucial", "U.A.E.", "乌姆·库拉因"];
							case "Equatoguinean":
								return ["Annobón", "Bata", "Bioko", "Corisco", "Equatoguinean", "Equator", "赤道几内亚人", "法达姆布", "Formosa", "Malabo", "Nguema", "Obiang", "Oyala", "Río Muni", "西班牙几内亚"];
							case "Eritrean":
								return ["Asmara", "巴赫里·内加什", "D'mt", "Dahlak", "Danakil", "Eritrean", "Ertra", "Hamasien", "Keren", "Massawa", "梅德里·巴赫里", "Punt", "Quda", "红海", "Tigrayan"];
							case "Estonian":
								return ["Aesti", "波罗的海虎", "Baltic", "East", "Eesti", "Esthonian", "Estonian", "Oeselian", "Pulli", "Tallinn", "Tartu", "特拉马里亚纳", "Vistula", "Yestonian"];
							case "Ethiopian":
								return ["Abyssinian", "亚的斯亚贝巴", "Aksumite", "Axum", "烧伤的脸", "Candace", "D'莫特", "达洛尔", "德布雷伯汉", "德尔格", "德雷达瓦", "埃塞俄比亚的", "贡德尔", "伊蒂奥普'is", "Mengistu", "Oromo", "Rastafarian", "Selassie"];
							case "Fijian":
								return ["Feejee", "Fijian", "Itaukei", "Lautoka", "Levuka", "Look-Out", "Lutunasobasoba", "Nadi", "Nasinu", "Suva", "万纳莱武", "维蒂莱武"];
							case "Filipina":
								return ["Baguio", "Cebu", "Chavacano", "德拉克鲁斯", "Filipina", "Flip", "Manila", "Marcos", "Noble", "Nutshack", "Philip", "Philippine", "Pinay", "Pinoy", "Quezon", "河居者", "Rizal", "Ryan", "圣拉撒路", "Tagalog", "西岛"];
							case "Finnish":
								return ["中国瑞典人", "Chukhna", "Espoo", "Finn", "Finnic", "芬兰少女", "Finnish", "Finnjävel", "Helsinki", "Hunter", "Kantele", "Mämmi", "Perkele", "Saunagirl", "Suomi", "Tampere", "Turku", "Vaasa", "冬季战争"];
							case "French":
								return ["Baguette", "Belle", "Charlemagne", "查理周刊", "Clovis", "Crapaud", "戴高乐", "埃菲尔铁塔", "Escargot", "欢乐少女", "Français", "Frank", "French", "Frenchie", "Frog", "Gabacha", "Gaul", "Javelin", "L'Hexagone", "Lille", "Lyon", "Mademoiselle", "Marianne", "Marseille", "Napoleon", "Nice", "Paris", "投降猴", "Toulouse", "Vercingetorix", "Vichy"];
							case "French Guianan":
								return ["Cayenne", "法属圭亚那人", "法属圭亚那人", "圭亚那盾", "魔鬼岛", "Kourou", "Saint-Laurent-du-Maroni", "Véronique"];
							case "French Polynesian":
								return ["Austral", "Faaa", "Fangataufa", "法属波利尼西亚人", "Gambier", "Mahina", "Marquesas", "Moruroa", "Papeete", "Polynesian", "社会", "Tahiti", "Tuamotu"];
							case "Gabonese":
								return ["Bongo", "Cloak", "Franceville", "Gabonais", "Gabonese", "Komo", "Libreville", "Orungu", "Port-Gentil"];
							case "Gambian":
								return ["Banjul", "Bathurst", "Brikama", "Fajara", "Gambian", "Gambo", "Jammeh", "Jawara", "Kaabu", "Senegambia", "Serekunda", "Trader"];
							case "Georgian":
								return ["Agricultural", "Batumi", "Colchis", "Georgian", "金羊毛", "Iberian", "卡特利斯达达", "Kartvelian", "穿豹皮的骑士", "Kutaisi", "Mepe", "Mtskheta", "Tamar", "Tbilisi", "Wolf"];
							case "German":
								return ["Arminius", "基本法", "战斗呐喊", "Bavarian", "Berlin", "Bonn", "Bratwurst", "Bremen", "Bundesadler", "卷心菜食客", "Charlemagne", "Cologne", "Deutsche", "Dresden", "Düsseldorf", "Frankfurt", "Fraulein", "German", "Germania", "Hamburg", "Hannover", "Hanover", "Hitler", "Hun", "Jerry", "Kaiser", "Kraut", "Leipzig", "Mannheim", "Munich", "Nazi", "Nuremberg", "Oktoberfest", "Piefke", "Prussian", "Rhine-Ruhr", "Saupreiß", "Stuttgart", "Teuton", "Valkyrie", "冯·俾斯麦"];
							case "Ghanan":
								return ["Accra", "Akan", "Ashanti", "英属多哥兰", "海岸角", "冷切", "Ghanan", "黄金海岸", "Kumasi", "Nkrumah", "女巫王", "战士女王"];
							case "Greek":
								return ["Athens", "Classical", "Debts", "荣誉之礼", "Greco", "Grecoman", "Greek", "Hellas", "Hellene", "Hellenic", "Ionian", "Kapodistrias", "大理石柱", "奥林匹斯山", "Nafplio", "老妇人", "Phoenix", "Sacrificer", "Spartan", "Thebes", "Thessaloniki", "Toga", "Venizelos"];
							case "Greenlandic":
								return ["Danish", "埃里克·红发", "Eskimo", "Godthåb", "Greenlander", "Greenlandic", "Iceberg", "Inuit", "Kalaallit", "Nuuk", "Sisimiut"];
							case "Grenadian":
								return ["Carib", "Concepción", "Gouyave", "格拉纳达鸽子", "Grenadian", "Mace", "Mayo", "Nutmeg", "Spices", "圣乔治", "紧急怒火", "Windward", "Woolie"];
							case "Guamanian":
								return ["第51州", "弧光", "Chamorro", "Dededo", "Guamanian", "Hagåtña", "Mangilao", "军事基地", "Tamuning"];
							case "Guatemalan":
								return ["Cabrera", "Carrera", "Chapín", "Forester", "Guatemalan", "Guatemalteca", "许多树", "Mayan", "Montt", "Quetzal", "Ubico"];
							case "Guinean":
								return ["Bauxite", "被烧毁的", "Conakry", "Djenné", "法属几内亚", "富塔贾隆", "绿海", "Guinean", "市场妇女", "Nzérékoré", "南方河", "Timbo", "Toure"];
							case "Guyanese":
								return ["Berbice", "英属圭亚那", "Demerara", "Essequibo", "风味助", "Georgetown", "圭亚那盾", "Guyanese", "Hoatzin", "Jonestown", "众多水域", "Soca"];
							case "Haitian":
								return ["Ayisyen", "Duvalier", "Earthquake", "埃齐利·丹托尔", "Gonaïves", "海地女士", "Haitian", "Hispaniola", "Kadans", "Maîtresse", "多妈妈", "Maman", "Mountainous", "Port-au-Prince", "Tortuga", "Voodoo"];
							case "Honduran":
								return ["Anchuria", "Catracha", "Comayagua", "Comayagüela", "Depths", "Higueras", "Honduran", "Punta", "圣佩德罗苏拉", "Tegucigalpa", "Xatruch"];
							case "Hungarian":
								return ["Árpád", "Bozgor", "Budapest", "Czardas", "Debrecen", "Hun", "Hungarian", "Kádár", "Kossuth", "匈牙利女士", "Magyar", "Ogur", "圣冠", "Szuka", "十支箭", "巴别塔", "Turul"];
							case "I-Kiribati":
								return ["Bairiki", "Betio", "Butaritari", "Gilbert", "I-Kiribati", "Kiribatian", "Tarawa", "Tungaru"];
							case "Icelandic":
								return ["Bessastaðir", "火与冰", "Fjallkona", "Gyrfalcon", "Icelander", "Icelandic", "Kópavogur", "山岳女士", "Lagarfljótsormur", "阴茎博物馆", "Reykjavík", "Sagas", "Viking", "Þingvellir"];
							case "Indian":
								return ["Agra", "Ahmedabad", "Aligarh", "Allahabad", "Bangalore", "婆罗门女神", "Bharata", "Bhibhi", "Bhopal", "Bollywood", "Bombay", "Chennai", "Daulatabad", "Delhi", "Gandhi", "Hindi", "Hindu", "Howrah", "Hyderabad", "Indian", "Indus", "Jaipur", "Kanpur", "Kolkata", "Lucknow", "Mahatma", "Mumbai", "Nagpur", "Patna", "Pune", "Punjabi", "Raj", "Savita", "Sind", "街头厕所", "Surat", "泰姬陵", "Visakhapatnam"];
							case "Indonesian":
								return ["Bandung", "荷属东印度", "赤道绿宝石", "Garuda", "Hindia-Belanda", "伊布珀蒂维", "Indian", "Indies", "Indognesial", "Indon", "Indonesian", "Jakarta", "Java", "科莫多巨蜥", "Malay", "Medan", "新秩序", "Suharto", "Sukarno", "Sunda", "Surabaya", "Teak", "Yogyakarta"];
							case "Iranian":
								return ["Antioch", "Aryan", "Ayatollah", "Bukhara", "Ecbatana", "Farsi", "自由贵族", "Ghazni", "Iranian", "Iranic", "Isfahan", "Khamenei", "Majus", "Maragheh", "Mashhad", "Pasargadae", "Persepolis", "Persian", "Qazvin", "Sari", "Seleucia", "Shah", "Shiraz", "Susa", "Tabriz", "Tehran", "Zaranj", "Zirta"];
							case "Iraqi":
								return ["Assur", "Assyrian", "Babylon", "Babylonian", "Baghdad", "Basra", "Calah", "Euphrates", "Fallujah", "肥沃新月地带", "Hussein", "Iraqi", "Lowlander", "Mesopotamian", "Nineveh", "Oilfields", "Sumerian", "Tigris", "Uruk", "巴比伦的妓女"];
							case "Irish":
								return ["Aisling", "British", "Carbomb", "凯尔特虎", "Cork", "Culchie", "Dublin", "Eire", "Emerald", "Gaelic", "Hibernia", "I.R.A.", "Irish", "Irishwoman", "Jackeen", "Kilkenny", "Lassie", "Mick", "Paddy", "马铃薯饥荒", "Riverdance", "新芬党", "West", "Wintry"];
							case "Israeli":
								return ["Acre", "以色列之地", "Gibeah", "上帝所选之人", "Haifa", "Hebrew", "圣境", "Hoopoe", "Israeli", "Israelite", "Jacob", "Jaffa", "Jerusalem", "Jew", "Levantine", "小撒旦", "Merchant", "烤箱避难者", "Palestinian", "Sharmuta", "Shekels", "Shiksa", "Srulik", "与上帝抗争", "特拉维夫", "Zio", "Zionist"];
							case "Italian":
								return ["Bologna", "Boot", "Eytie", "Florence", "Garibaldi", "Greaseball", "高耸的意大利", "Italian", "Latin", "倾斜的塔", "Mafia", "Milan", "Mussolini", "Naples", "Napoli", "Pasta", "Pizza", "Renaissance", "Roman", "Rome", "Salami", "Sicilian", "Spaghetti", "Terrone", "Turin", "Venice", "Wop", "Yearling"];
							case "Ivorian":
								return ["Abidjan", "Baoulé", "Bingerville", "Bouaké", "五条和六条条纹", "Grand-Bassam", "Houphouët-Boigny", "Ivorian", "Ivory", "Licorne", "Quaqua", "牙齿海岸", "Tusk", "Windward", "Yamoussoukro"];
							case "Jamaican":
								return ["Ackee", "Arawak", "凉爽奔跑", "Ganja", "Jamaican", "Jamdown", "Jamrock", "Kingston", "Kush", "Patois", "皇家港", "Rasta", "Reggae", "Rock", "西班牙镇", "Springs", "西印度群岛", "Wood & Water", "Xaymaca", "Yardie"];
							case "Japanese":
								return ["Amaterasu", "Anime", "Banzai", "Bishoujo", "Carp", "Fukushima", "艺伎女孩", "Hello Kitty", "Hirohito", "Hiroshima", "Hokkaido", "Ichiban", "Jap", "Japanese", "Kamikaze", "Karate", "Kawaii", "Kawasaki", "Kyoto", "Kyushu", "Manga", "Nagano", "Nagasaki", "Nagoya", "Nip", "Nipponese", "Osaka", "Otaku", "Persimmon", "旭日", "Sapporo", "Sushi", "Tempura", "Tokyo", "Wasabi", "小日本", "Yakuza", "Yamaha", "大和抚子", "黄色出租车", "Yokohama"];
							case "Jordanian":
								return ["阿因盖扎尔", "Al-Urdunn", "Amman", "Descent", "Edomite", "Hashemite", "Jordanian", "Mahanaim", "Mansaf", "Moab", "Oultrejordain", "Penuel", "Petra", "Transjordan", "Urdun", "Yarden", "Zarqa"];
							case "Kazakh":
								return ["Alma-Ata", "Almaty", "Astana", "蓝帽子", "Borat", "Dombra", "Kazakh", "Kazakhstani", "Khan", "Nazarbayev", "Nomad", "Qyzylorda", "Semey", "Tulpar"];
							case "Kenyan":
								return ["英国东非", "Kenyan", "Kirinyaga", "Man-Eater", "茅茅", "Mombasa", "Nairobi", "Nyatiti", "Obama", "Ostrich", "Safari", "Swahili", "Tsavo", "Wanjiku"];
							case "Kittitian":
								return ["Basseterre", "Charlestown", "Christopher", "Culturama", "Kittitian", "Kitty", "雪之夫人", "Leeward", "Liamuiga", "Nevis", "Nevisian"];
							case "Korean":
								return ["Busan", "Chollima", "Daejeon", "Dokdo", "Gangnam", "Goyang", "Hamhung", "隐士女王", "Incheon", "Jeju", "K-Pop", "Kimchi", "Korean", "Lofty", "晨曦宁静", "Nida", "Pyongyang", "火箭女郎", "Samsung", "Seoul"];
							case "Kosovan":
								return ["Blackbird", "Dardania", "Kosovan", "Kosovar", "科索沃少女", "Metohija", "Pristina", "Prizren", "Serbian", "Thrush", "Ulpiana"];
							case "Kurdish":
								return ["Ararat", "Hawler", "Iraqi", "Kurd", "Kurdish", "Kurdistani", "Mahabad", "Rojava", "Syrian", "Turkish", "Zaza"];
							case "Kuwaiti":
								return ["贾赫拉", "本尼乌特部族", "Burgan", "Failaka", "Fortress", "海湾战争", "海湾好莱坞", "Kadhima", "Kuwaiti", "Sabah", "苏克·阿勒曼纳赫"];
							case "Kyrgyz":
								return ["Bishkek", "Forty", "Frunze", "Kirghizia", "Kyrgyz", "Kyrgyzstani", "Manas", "Osh", "Pishpek", "Tulip", "Urkun"];
							case "Laotian":
								return ["Frangipani", "Indochina", "老挝", "Lao", "Laotian", "Lava", "琅勃拉邦", "百万象", "芒洪", "芒老", "Pakxe", "老挝人民党", "Vientiane"];
							case "Latvian":
								return ["波罗的海虎", "蓝湖", "Daugavpils", "Jelgava", "Latgalian", "Latvian", "Lett", "Liepaja", "Livonia", "Riga", "Singing", "Ulmanis"];
							case "Lebanese":
								return ["阿布·阿卜德", "Beirut", "Byblos", "Canaanite", "Cedar", "Druze", "Hezbollah", "Lebanese", "Lebo", "Maronite", "Phoenician", "Snow-Capped"];
							case "Liberian":
								return ["美国殖民者", "Free", "Gbarnga", "谷物海岸", "Harper", "Kreyol", "Kru", "Liberian", "Liberty", "Maryland", "Mississippi-in-Africa", "Monrovia", "胡椒海岸", "Taylor"];
							case "Libyan":
								return ["Awjila", "Benghazi", "Cyrene", "Gaddafi", "Jamahiriya", "Libu", "Libyan", "Mukhtar", "Silphium", "Sirte", "Tobruk", "Tripoli", "赞加赞加"];
							case "a Liechtensteiner":
								return ["Alpine", "Austrian", "Gutenberg", "Liechtensteiner", "浅色石头", "Principal", "Rhine", "Schaan", "Schellenberg", "Vaduz"];
							case "Lithuanian":
								return ["Amber", "波罗的海虎", "Kaunas", "Kernavė", "Klaipėda", "Labas", "Leitis", "Lietuva", "Lithuanian", "Lugan", "Memel", "Mindaugas", "Pagan", "Rainy", "Unity", "Vilnus", "白鹳"];
							case "Luxembourgian":
								return ["Ardennes", "Bureaucrat", "Esch-sur-Alzette", "盖尔·弗拉", "Goldcrest", "大公爵", "小城堡", "Lucilinburhuc", "Luxembourger", "Luxembourgian", "Luxembourgish", "Passerelle"];
							case "Macedonian":
								return ["Bitola", "Greek", "Highlander", "Macedon", "Macedonian", "Macedonist", "Ohrid", "Oro", "Paeonia", "Sarissa", "Serboman", "Skopianoi", "Skopje", "Stobi", "高个子", "Yugoslav"];
							case "Malagasy":
								return ["Antananarivo", "Baobab", "Fossa", "大红", "Hiragasy", "Imerina", "Lemur", "Madagascan", "Madagasikara", "Malagasy", "Mogadishu", "Ranavalona", "São Lourenço", "Toamasina", "Vazimba", "Zebu"];
							case "Malawian":
								return ["Banda", "Blantyre", "Bororo", "火水", "Flames", "Lilongwe", "Malawian", "Maravi", "Mzuzu", "Nyasaland", "非洲温暖之心", "Zomba"];
							case "Malaysian":
								return ["Durian", "乔治镇", "Jakun", "Jementah", "吉隆坡", "马来女孩", "Malaya", "Malaysian", "Malingsia", "Malon", "Manglish", "Pirate", "Putrajaya", "Selangor", "梳邦再也", "Zapin"];
							case "Maldivian":
								return ["Addu", "Dhivehi", "Dhoni", "Dibajat", "Garland", "Gayoom", "Hithadhoo", "Mahiladiva", "Maldive", "Maldivian", "Malé", "Necklace", "Suvadive"];
							case "Malian":
								return ["Azawad", "Bamako", "Djenné", "法属苏丹", "Hippopotamus", "Malian", "Mandinka", "曼萨·穆萨", "Sahel", "Sikasso", "Timbuktu", "Trans-Sahara", "Tuareg"];
							case "Maltese":
								return ["Birkirkara", "乔治十字勋章", "Għargħar", "马耳他隼", "Maltese", "Melita", "Mosta", "法老猎犬", "Valletta"];
							case "Marshallese":
								return ["比基尼环礁", "Ebeye", "Enewetak", "Leroij", "Majuro", "Marshall", "Marshallese", "Rita", "航海图"];
							case "Mauritanian":
								return ["Akjoujt", "Arguin", "Coppolani", "Daddah", "荣誉礼物", "Imraguen", "Mauri", "Mauritanian", "Moor", "Nouadhibou", "Nouakchott", "Tamkartkart"];
							case "Mauritian":
								return ["Chagos", "Cirne", "迪娜·阿罗比", "Dodo", "法兰西岛", "Mascarene", "Maurice", "Mauritian", "Moris", "Morisien", "路易港", "星与钥匙"];
							case "Mexican":
								return ["Acapulco", "Ahuehuete", "墨西哥祖国的寓言", "Azteca", "Beaner", "Burrito", "Cartel", "中国波布兰", "Chiquita", "围栏跳板", "Guadalajara", "帽子舞蹈", "Headless", "Juarez", "Malinche", "Mamacita", "Mexica", "Mexican", "Monterrey", "Pelada", "Senorita", "Sinaloa", "Sunny", "Taco", "Tijuana", "Veracruz", "Wetback"];
							case "Micronesian":
								return ["Caroline", "Chuuk", "F.S.M.", "Hailstone", "Kolonia", "Kosrae", "Micronesian", "纳姆阿多尔", "Ngatikese", "Palikir", "Pohnpei", "Truk", "Weno", "Yap"];
							case "Moldovan":
								return ["Aurochs", "Bălți", "Bessarabia", "Chișinău", "Dragoș", "Molda", "Moldavia", "Moldovan", "Tiraspol", "Voivode", "Wallachia"];
							case "Monégasque":
								return ["格蕾丝·凯利", "Grimaldi", "Hercules", "Liguria", "Monacan", "Monégasque", "摩纳哥", "单户住宅"];
							case "Mongolian":
								return ["Biyelgee", "蓝天", "死亡蠕虫", "成吉思汗", "Hun", "Mong", "Mongol", "Mongolian", "Mongoloid", "Tulpar", "Ulaanbaatar", "Yumjaagiin"];
							case "Montenegrin":
								return ["黑山", "Cetinje", "克拉格纳", "洛夫琴仙女", "Montenegrin", "母亲黑山", "Nikšić", "Podgorica"];
							case "Moroccan":
								return ["Agadir", "巴巴里狮", "Berber", "Casablanca", "Ceuta", "Fez", "Maghreb", "Marrakesh", "Meknes", "Melilla", "Moor", "Moroccan", "Oujda", "Rabat", "Tangier", "Walili", "西方女王"];
							case "Mosotho":
								return ["Basotho", "Basutoland", "Butha-Buthe", "Lesothan", "莱索托承诺", "Maseru", "Moshoeshoe", "Mosotho", "天空女王", "San", "Sesotho", "Teyateyaneng"];
							case "Motswana":
								return ["Bechuanaland", "Botswanan", "Equal", "Francistown", "Gaborone", "Jameson", "Kalahari", "Khama", "Mafeking", "Motswana", "Sedudu", "Tswana"];
							case "Mozambican":
								return ["Beira", "Chibuene", "Gaza", "洛伦索·马夸斯", "Machel", "Maputo", "Matola", "Mozambican", "穆萨·本·比克", "Tufo"];
							case "Namibian":
								return ["Brave", "Caprivi", "Herero", "Namaqua", "Namib", "Namibian", "Nothingness", "Otjimbingwe", "Rundu", "鲨鱼岛", "Vastness", "冯·特罗塔", "沃尔维斯湾", "Windhoek"];
							case "Nauruan":
								return ["Beachgoer", "Buada", "Denigomudu", "Meneng", "Nauruan", "Nawodo", "Onawero", "Phosphate", "快乐岛", "Yaren"];
							case "Nepalese":
								return ["牧牛人", "Danphe", "Everest", "K2", "Kathmandu", "Kumari", "Nep", "Nepalese", "Nepali", "Newa", "Pashupati", "Pokhara", "Rhododendron", "Sagarmatha", "Sherpa"];
							case "New Caledonian":
								return ["Belep", "Caillou", "Caldoche", "Chesterfield", "Cutter", "Grande Terre", "Granite", "Kanak", "Loyalty", "新喀里多尼亚人", "Nickel", "Nouméa", "Ouvéa", "Pine", "Sandalwood", "Tayo"];
							case "a New Zealander":
								return ["All-Black", "Auckland", "Haka", "Hobbit", "Kiwi", "Kiwifruit", "长白云", "新西兰人", "绵羊舔舐者", "Wellington", "Zealandia"];
							case "Ni-Vanuatu":
								return ["Bislama", "Cargo Cult", "圣灵", "大环形", "简·弗鲁姆", "Luganville", "机动部队", "新希布里底", "Ni-Vanuatu", "维拉港", "Vanuatuan"];
							case "Nicaraguan":
								return ["水边", "Contra", "Granada", "Guardabarranco", "湖泊与火山", "León", "Managua", "Mosquito", "Nica", "Nicaraguan", "Nicarao", "尼古丁水", "Pinolera", "Sandinista", "Somoza"];
							case "Nigerian":
								return ["Abuja", "Babangida", "Biafra", "Calabar", "非洲巨人", "Igbo-Ukwu", "Kano", "Kukawa", "Kwara", "Lagos", "Naija", "Ngazargamu", "尼日尔三角洲", "Nigerian", "Nok", "Obasanjo", "Ogoniland", "Onitsha", "Scammer", "Scrabble"];
							case "Nigerien":
								return ["Agadez", "流动的水", "Kaocen", "Kountché", "Niamey", "Nigerien", "Nigérienne", "Sarraounia", "Songhai", "Tenere", "Zinder"];
							case "Niuean":
								return ["Alofi", "Coconut", "Hakupu", "Niuean", "Patu-Iki", "Peniamina", "波利尼西亚岩", "Savage", "岩石"];
							case "Norwegian":
								return ["Bergen", "黑金属", "Fjord", "Hallingdans", "Kuksuger", "Lillehammer", "Ludder", "午夜太阳", "Norse", "Norsk", "北方之路", "Northwoman", "Norwegian", "石油猪", "Ola", "Oslo", "Troll", "Trondheim", "Viking"];
							case "Omani":
								return ["阿因", "巴廷纳", "Al-Bar'ah", "Dhofar", "空旷之地", "Ibadi", "Ibadite", "Khanjar", "Muscat", "Omani", "Said", "Salalah", "Seeb", "Suhar"];
							case "Pakistani":
								return ["Deodar", "Faisalabad", "Indus", "Islamabad", "Karachi", "Lahore", "Markhor", "现在或永远不", "Pak", "Paki", "Pakistani", "PAKSTAN", "Pure"];
							case "Palauan":
								return ["Airai", "Belau", "Enchanted", "间接回复", "Koror", "Ngerulmud", "Palaos", "Palauan", "Peleliu", "Pelew", "Trinidad", "Ulong"];
							case "Palestinian":
								return ["Dabke", "Gaza", "Hamas", "Hebron", "Intifada", "Israeli", "Jerusalem", "Palestinian", "Pallywood", "Philistine", "Ramallah", "河到海", "Samaria", "Shechem", "Tirzah", "西岸"];
							case "Panamanian":
								return ["Balboa", "Butterfly", "Caledonia", "Canalera", "Colón", "秃鹫鹰", "Istmeña", "许多鱼", "新格拉纳达", "Noriega", "Pana", "巴拿马运河", "Panamanian", "Tamborito", "Zonian"];
							case "Papua New Guinean":
								return ["Black", "Bougainville", "Dugong", "Lae", "P.N.G.", "巴布亚新几内亚人", "Papua", "莫尔兹比港", "Sing-Sing", "红薯", "托克皮辛语", "Unserdeutsch"];
							case "Paraguayan":
								return ["Asunción", "东方市", "王冠河", "Guaraní", "南美之心", "Lapacho", "Paraguayan", "河水", "Stroessner", "Stronato"];
							case "Peruvian":
								return ["Arequipa", "Beru", "拉丁美洲之子", "Cusco", "Incan", "Lima", "Lorcha", "祖国之母", "Marinera", "Perucha", "Peruvian", "Trujillo", "Zampoña"];
							case "Polish":
								return ["Hussar", "Katowice", "Kraków", "Kurwa", "Łódź", "Lublin", "Polack", "Polan", "Polandball", "Pole", "Polish", "Polonia", "Polski", "Pshek", "处女地", "Warsaw"];
							case "Portuguese":
								return ["Braga", "Bunda", "Carnation", "新国家", "Lisbon", "Lusitania", "Óbidos", "Patuleia", "Portagee", "Porto", "Portuguese", "Tuga", "Vira"];
							case "Puerto Rican":
								return ["第51州", "Bayamón", "Boricua", "Borinquen", "Nuyorican", "P.R.", "Ponce", "波多黎各港", "波多黎各人", "Puertorriqueña", "圣胡安", "西区故事"];
							case "Qatari":
								return ["阿尔达萨", "半岛电视台", "阿尔科赫", "阿尔赖扬", "阿尔瓦吉巴赫", "Ardah", "Cadara", "Catara", "Catharrei", "Cutter", "Doha", "Qatari", "Thani", "Zubarah"];
							case "Romanian":
								return ["Bucharest", "Ceaușescu", "Cluj-Napoca", "Constanța", "Dacian", "Dracula", "Gypsy", "Impaler", "Lynx", "Orphan", "Roma", "Roman", "România", "Romanian", "Transylvanian", "Vlad", "Wallachia"];
							case "Russian":
								return ["Bolshevik", "卷心菜食客", "Commie", "双头鹰", "Kacap", "Katsap", "Mafiya", "邮购", "Moscow", "Moskal", "Omsk", "红旗", "Rosuke", "Russian", "Russkie", "圣彼得堡", "Shlyukha", "西伯利亚小猫", "Sickle & Hammer", "Slav", "Soviet", "Stalin", "Suchka", "Suka", "Tovarish", "Tsar", "Tsaritsa", "Ulyanovsk", "Vodka", "Yekaterinburg"];
							case "Rwandan":
								return ["Expanded", "Habyarimana", "卢旺达酒店", "Hutu", "Kigali", "Leopard", "Muhanga", "Ruanda", "Rwandan", "Rwandese", "千丘", "Tutsi"];
							case "Sahrawi":
								return ["Abdelaziz", "Berm", "比尔勒卢", "Dakhla", "El-Aaiún", "自由区", "Laayoune", "Moroccan", "Polisario", "Sahraouian", "Sahrawi", "Sahrawian", "西撒哈拉", "Tifariti", "西撒哈拉人"];
							case "Saint Lucian":
								return ["Brigand", "Castries", "格罗斯岛", "西印度的海伦", "Kwadril", "Lucia", "锡拉库萨的露西", "圣卢西亚人", "Windward"];
							case "Salvadoran":
								return ["Cuzcatlan", "Diamond", "Duarte", "Guanaca", "Indigo", "Izalco", "Maquilishuat", "Salvadoran", "Salvadoreña", "圣米格尔", "圣萨尔瓦多", "Savior", "Tomayate", "Xuc"];
							case "Sammarinese":
								return ["Apennine", "Dogana", "Garage", "蒙特蒂塔诺", "最尊贵", "圣马里努斯", "Sammarinese", "圣马里诺人", "Serravalle", "三塔"];
							case "Samoan":
								return ["Apia", "Baumann", "圣中心", "Mau", "Moa", "Nafanua", "Navigator", "Nu'uuli", "帕果帕果", "Samoan", "Savai'i", "Tafuna", "Taualuga", "Tupu", "Upolu", "Vaitele", "Wrestler"];
							case "São Toméan":
								return ["Cocoa", "Elmina", "Forro", "王子的岛民", "Príncipe", "Roças", "圣安东尼", "圣托马斯", "Santomean", "São Tomé", "圣多美人"];
							case "Saudi":
								return ["基地组织", "Burqa", "Constellation", "Diriyah", "Jeddah", "Mecca", "Medina", "Osama", "Riyadh", "Sandy", "Saud", "沙特阿拉伯", "Saudi", "Zamzam"];
							case "Scottish":
								return ["Aberdeen", "Bagpipes", "Braveheart", "British", "Edinburgh", "Gaelic", "Glasgow", "Hadrian", "Haggis", "Jock", "Lass", "Ned", "Nessie", "Pict", "Scot", "Scotswoman", "Scottish", "Teuchter", "Unicorn"];
							case "Senegalese":
								return ["Balafon", "Baobab", "Casamance", "Dakar", "Gorée", "Kora", "Mbalax", "我们的船", "Pirogue", "罗杰·塞内", "Senegalese", "Wolof", "Zenata"];
							case "Serbian":
								return ["Belgrade", "Kolo", "Picka", "Plum", "Rascia", "移除烤肉串", "Serb", "Serbian", "Shkije", "Starčevo", "Triballi", "Vinča", "Vlach", "白鹰"];
							case "Seychellois":
								return ["Angela", "盛开的花朵", "Mahé", "René", "Seabird", "Séchelles", "Seselwa", "Seychellois", "Victoria"];
							case "Sierra Leonean":
								return ["血钻", "Cuffee", "Freetown", "Friendly", "茅屋税", "Krio", "山狮", "塞拉莉娅", "塞拉利昂人", "Sierra"];
							case "Singaporean":
								return ["Bedok", "城市狮", "Durian", "Gardener", "小红点", "Merlion", "乌jong岛", "Raffles", "Sabana", "Singaporean", "Singlish", "Temasek", "Tumasik"];
							case "Slovak":
								return ["Bratislava", "Bzdocha", "Czechoslovakia", "Shahrisabz", "Shlapka", "Slav", "Slovak", "Slovakian", "Slovensko", "塔特拉虎", "Tiso", "Tuka", "Velvet"];
							case "Slovene":
								return ["Carantanian", "Carinthian", "Hayrack", "Ljubljana", "王子的石头", "Slav", "Slovene", "Slovenian", "斯塔拉·普拉夫达"];
							case "a Solomon Islander":
								return ["Guadalcanal", "帮手朋友", "Honiara", "Lavinia", "Ophir", "Pijin", "Sandfly", "所罗门群岛人", "Solomon", "年轻迪克"];
							case "Somali":
								return ["Barre", "黑鹰坠落", "牧牛人", "Dhaanto", "拉阿斯杰尔", "Mogadishu", "Pirate", "Samaale", "Skinnie", "Somali", "Somalian", "现在的船长", "Zeila"];
							case "South African":
								return ["Afrikaner", "Apartheid", "Azania", "Bloemfontein", "Boer", "开普敦", "Durban", "Ekurhuleni", "Johannesburg", "Mandela", "Mzansi", "伊丽莎白港", "Pretoria", "Rainbow", "Rand", "Saffer", "Shaka", "Sharpeville", "南非人", "Soweto", "Springbok", "Vuvuzela"];
							case "South Sudanese":
								return ["Anyanya", "Fashoda", "Juba", "山海", "Nilotic", "Nuba", "Referendum", "南科尔多凡", "南苏丹人", "Sudd", "Yei"];
							case "Spanish":
								return ["Barcelona", "Castellana", "Castilian", "Español", "Flamenco", "Franco", "Gallega", "Hyrax", "Iberian", "Jamon", "Madrid", "Monja", "Peninsular", "Senora", "Siesta", "Spaniard", "Spanish", "Toreadora", "Xarnega"];
							case "Sri Lankan":
								return ["Anuradhapura", "Ceylon", "Colombo", "Golden", "Hela", "Holy", "Kandy", "Kotte", "Lanka", "Polonnaruwa", "Rawana", "斯里兰卡人", "Tamil"];
							case "Sudanese":
								return ["Black", "Darfur", "戈登的复仇", "Khartoum", "Kushite", "Mahdist", "苏丹北部人", "Nubian", "Omdurman", "Sennar", "Sudanese"];
							case "Surinamese":
								return ["Bouterse", "荷属圭亚那", "圭亚那盾", "Kaseko", "Lelydorp", "玛妈斯兰纳语", "Paramaribo", "斯兰纳通戈语", "Surinam", "Surinamer", "Surinamese", "Surinen"];
							case "Swazi":
								return ["Eswatini", "Incwala", "Lobamba", "Manzini", "Mbabane", "Mswati", "Ngwane", "Swati", "Swazi", "Swazilander", "Umhlanga"];
							case "Swedish":
								return ["Gothenburg", "Ikea", "母亲斯维亚", "Norse", "自己的", "Stockholm", "Swede", "瑞典是", "Swedish"];
							case "Swiss":
								return ["Alpine", "Banker", "Basel", "Bern", "Geneva", "Helvetia", "Lausanne", "Neutral", "编号账户", "Schlampe", "Sonderbund", "Swabian", "瑞士小姐", "Swiss", "Zürich"];
							case "Syrian":
								return ["Aleppo", "Assad", "Dabke", "Damascus", "Eblan", "Hermon", "Homs", "Rojava", "Syriac", "Syrian", "解放沙姆", "Umayyad"];
							case "Taiwanese":
								return ["Chiang", "Chinese", "Formosa", "Kaohsiung", "Kuomintang", "Liuqiu", "Middag", "Penghu", "Taichung", "Tainan", "Taipei", "Taiwanese", "Terraced", "Zeelandia"];
							case "Tajik":
								return ["Aluminum", "Dehgān", "Dushanbe", "Fārsīwān", "Khujand", "波斯虎", "Rahmon", "Remittances", "Sarazm", "Sogdiana", "Tajik", "Tajikistani"];
							case "Tanzanian":
								return ["黑海岸", "达累斯萨拉姆", "Dodoma", "平岛", "汇合之水", "马吉马吉", "Tanganyika", "Tanzanian", "Tanzanite", "蒂普蒂普", "Wilderness", "Zanzibar"];
							case "Thai":
								return ["Ayutthaya", "Bangcock", "Bangkok", "Freedom", "Ladyboy", "Pattaya", "Phaya Naga", "帕拉暹·德瓦德希拉杰", "Rachapruek", "皇家领地", "Siamese", "Smiley", "T-Girl", "Thai"];
							case "Tibetan":
								return ["Buddhist", "Chamdo", "Chinese", "Chomolungma", "达赖喇嘛", "Everest", "Himalayan", "Lhasa", "Monk", "Nagqu", "Nyingchi", "Shannan", "Shigatse", "Tibetan", "Tibetian", "Xizang", "Yarlung"];
							case "Togolese":
								return ["Aného", "海后", "水边", "Eyadéma", "Gnassingbé", "Lagoon", "Lomé", "Sokodé", "托戈棍", "Togoland", "Togolese", "Togoville"];
							case "Tongan":
								return ["Eendracht", "Friendly", "Lakalaka", "Neiafu", "Nuku'阿洛法", "努库莱卡", "南部", "汤加", "汤加塔布", "图'i Tonga"];
							case "Trinidadian":
								return ["Chaguanas", "飞鱼", "圣三位一体", "Hummingbird", "Iere", "Limbo", "西班牙港", "圣费尔南多", "Tobacco", "Tobago", "Tobagonian", "Trinbagonian", "Trini", "Trinidad", "Trinidadian"];
							case "Tunisian":
								return ["阿拉伯之春", "Barbary", "Bourguiba", "Capsa", "Carthaginian", "Ifriqiya", "Punic", "Resting", "Sfax", "Tanith", "Tunis", "Tunisian"];
							case "Turkish":
								return ["Ankara", "Bursa", "Constantinople", "Created", "Erdoğan", "Harem", "Harran", "Istanbul", "Izmir", "Kanake", "Kebab", "Ottoman", "Turk", "Turkette", "Turkish", "Turksmell", "年轻土耳其人"];
							case "Turkmen":
								return ["几乎土耳其人", "Ashgabat", "Iman", "Karakum", "Kyushtdepdi", "Merv", "Niyazov", "纯正土耳其人", "Turkmen", "Türkmenabat", "Turkmenistani"];
							case "Tuvaluan":
								return ["Asau", "Curacoa", "Eight", "Ellice", "Funafuti", "大可可拉", "Mendaña", "Nui", "Tuvaluan"];
							case "Ugandan":
								return ["Amin", "Buganda", "Bundle", "Bushbaby", "Cannibal", "Gulu", "Kampala", "Kony", "Museveni", "Omukama", "乌干达殉道者", "Ugandan"];
							case "Ukrainian":
								return ["Bandera", "Borderland", "Chernobyl", "奇基布里基", "Cossack", "Crimea", "Donbass", "Donetsk", "Euromaidan", "Hohlina", "Hohlushka", "Hopak", "Kharkiv", "Khokhol", "Kiev", "Kyiv", "Mamay", "Radioactive", "Salo", "Shlyukha", "Stalker", "Suchka", "Suka", "Svoboda", "Uke", "Ukrainian", "Ukrop", "Viburnum"];
							case "Uruguayan":
								return ["Bird-River", "Blanca", "Bordaberry", "Charrúa", "滨海之城", "Colorada", "查鲁亚之爪", "Maldonado", "Montevideo", "Oriental", "Shellfish", "Terra", "Tupamaro", "Uruguayan"];
							case "Uzbek":
								return ["Bukhara", "Free", "Namangan", "Samarkand", "Shahrisabz", "丝绸之路", "草原公主", "草原女王", "Tashkent", "Timur", "Ubeki-beki", "Uzbek", "Uzbekistani"];
							case "Vatican":
								return ["祭坛少女", "Catholic", "Crusader", "上帝助我", "圣座", "Italian", "Lateran", "Nun", "Papal", "Pontifical", "教皇若昂", "Prophet", "Roman", "Sistine", "瑞士卫队", "Vatican"];
							case "Venezuelan":
								return ["Araguaney", "Bolívar", "Caracas", "Chavista", "Chola", "Grace", "Joropo", "小威尼斯", "Maracaibo", "新格拉纳达", "Revolutionary", "Socialist", "Valencia", "Venezuelan", "Vuvuzela"];
							case "Vietnamese":
								return ["Charlie", "岘港", "Hanoi", "胡志", "Indochina", "我永远爱你", "我好兴奋", "Mỹ Lai", "Saigon", "V.C.", "维克多·查理", "越共", "Viet", "Vietnamese", "Yuon"];
							case "Vincentian":
								return ["Barrouallie", "加勒比战争", "Grenadine", "Hairouna", "Kingstown", "Soufrière", "Vincent", "Vincentian", "Vincy", "Windward", "Youloumain"];
							case "Yemeni":
								return ["Aden", "Al-Bar'阿", "福地阿拉伯", "幸福", "希米亚尔", "胡塞", "卡特", "米奈安", "沙漠女王", "红海海盗", "萨那'a", "Sheba", "Yemeni", "Yemenite"];
							case "Zairian":
								return ["Authenticité", "刚果（比利时）", "Boma", "Bongo", "Congolese", "Diamond", "Ebola", "Katanga", "Kinshasa", "Leopold", "Léopoldville", "Lubumbashi", "Okapi", "橡胶种植园", "南卡萨伊", "Zairean", "Zairian"];
							case "Zambian":
								return ["破碎山", "Copperbelt", "大河", "Kabwe", "Kafue", "Kalambo", "Kaunda", "Kitwe", "Livingstone", "Lusaka", "北罗得西亚", "维多利亚瀑布", "Zambezi", "Zambian"];
							case "Zimbabwean":
								if (slave.race === "white") {
									return ["Altena", "布什战争", "Colonizer", "Mabuno", "少数统治", "Rhodesian", "Rhodie", "Salisbury", "南罗得西亚", "Zimbabwean"];
								} else {
									return ["Bobojan", "Bulawayo", "Chimurenga", "Grimmy", "Harare", "Kaffir", "Mugabe", "Mujiba", "Nyombie", "石头房子", "Zimbabwean", "Zimbo"];
								}
							default:
								return ["Alien", "Hobo", "Homeless", "Immigrant", "International", "Nomad", "Refugee", "Stateless", "Wanderer"];
						}
					},
					situationDesc: `是 ${slave.nationality}。奴隶贸易确实是国际性的，没有哪个国家不在那些被当作牲畜般从一个人手中转到另一个人手中的性奴隶群体中留下代表。大多数旧国家都处于挣扎之中，即使那些仍然强盛的国家也经常发现自己的公民移居到自由城市。这些移民中有些人过得不错，另一些则沦为人类牲畜。`,
					applyDesc: `对 ${his} 国家绰号感到有点自豪，以提醒他们自己是谁 ${he} 曾经是，以及一个表明 ${he} 仍然拥有身份的标志。`,
					notApplyDesc: `意识到 ${his} 的新身份是真正无国籍的。在自由城市，奴隶来自哪里并不重要，只要那个奴隶有价值。所有奴隶都属于同一个国度：被拥有者、被支配者、被操弄者。`
				});
		}
		if (V.seeRace === 1) {
			switch (slave.race) {
				case "amerindian":
					nickMap.set("amerindian", {
						nicknameArray: ["Aborigine", "Amerindian", "Casino", "Chug", "Deerskin", "Dreamcatcher", "爱斯基摩姐妹", "Eskimo", "Firewater", "原住民", "印度赠予者", "Indian", "Indigenous", "Indio", "Injun", "Ke-mo Sah-bee", "Malinche", "梅蒂斯母亲", "Moccasins", "Native", "Nitchie", "和平烟斗", "Pocahontas", "杆烟者", "Powwow", "草原黑鬼", "Red", "Redskin", "Reservation", "Savage", "Scalper", "烟信号", "灵兽", "Squaw", "虎百合", "Timber Nigger", "Tipi Warmer", "Tonto", "图腾柱", "Tribal", "Warpath", "Wigwam"],
						situationDesc: `是美洲印第安人，鉴于那些长期受苦的民族仍然深陷贫困，这并不罕见。奴隶们随意提及种族的频率不亚于甚至超过自由公民。他们吸收主人的种族小癖好，其中许多人把旧世界的偏见带入了奴隶生活。`,
						applyDesc: `现在不断被提醒：作为性奴隶 ${he} 是首先根据 ${his} 的外貌来评判的。`,
						notApplyDesc: `可能会因为你的偏好而感到些许感激，即 ${he} 不会被定义为 ${his} 的族裔，但这会被你的善意所激发的更强独立性所抵消。`,
					});
					break;
				case "asian":
					nickMap.set("asian", {
						nicknameArray: ["3DPD", "Almond", "Asian", "Bamboo", "Charlie", "Chinese", "叮当", "Chink", "Chopsticks", "Coolie", "Dink", "龙女", "E-Sports", "幸运饼干", "傅满洲", "Gook", "异教徒中国人", "玉女", "Manila", "我永远爱你", "我好兴奋", "Oriental", "煎饼脸", "Pinoy", "Sideways", "Slant", "Slanteye", "Slope", "Squint", "Thaigirl", "叮当", "Tokyo", "Waifu", "黄热病", "黄祸", "Yellow", "Zip"],
						situationDesc: `是亚洲人，鉴于亚洲庞大的人口以及那里许多国家的贫困，这并不罕见。奴隶们随意提及种族的频率不亚于甚至超过自由公民。他们吸收主人的种族小癖好，其中许多人把旧世界的偏见带入了奴隶生活。`,
						applyDesc: `现在不断被提醒：作为性奴隶 ${he} 是首先根据 ${his} 的外貌来评判的。`,
						notApplyDesc: `可能会因为你的偏好而感到些许感激，即 ${he} 不会被定义为 ${his} 的族裔，但这会被你的善意所激发的更强独立性所抵消。`
					});
					break;
				case "black":
					nickMap.set("black", {
						nicknameArray: ["African", "Afro", "杰米玛阿姨", "B-Girl", "Basketball", "Black", "Blackass", "Blacked", "Blackie", "底层婊子", "Burrhead", "Cocoa", "Coon", "Cotton", "Dark", "Darky", "Ebony", "Gangsta", "Ghetto", "他的女孩星期五", "家奴", "丛林兔", "丛林热", "Mammy", "Miss", "Missie", "Mulatto", "Mulignan", "N-Word", "Negro", "Negroid", "永不回头", "Nigga", "Nigger", "门廊猴", "Projects", "Quadroon", "Queen", "Rapper", "Sambo", "Sheboon", "Spade", "投矛者", "Spook", "汤姆叔叔", "福利女王"],
						situationDesc: `是黑人，鉴于困扰第一世界的城市崩溃以及非洲肆虐的战争，这并不罕见。奴隶们随意提及种族的频率不亚于甚至超过自由公民。他们吸收主人的种族小癖好，其中许多人把旧世界的偏见带入了奴隶生活。`,
						applyDesc: `现在不断被提醒：作为性奴隶 ${he} 是首先根据 ${his} 的外貌来评判的。`,
						notApplyDesc: `可能会因为你的偏好而感到些许感激，即 ${he} 不会被定义为 ${his} 的族裔，但这会被你的善意所激发的更强独立性所抵消。`,
					});
					break;
				case "indo-aryan":
					nickMap.set("indo-aryan", {
						nicknameArray: ["Apu", "Aryan", "Babu", "Bhabhi", "Bindi", "Bollywood", "Brown", "Chakra", "Chandala", "咖喱食客", "Desi", "Dot", "Dothead", "Durga", "Gyp", "Gypsy", "Hajji", "哈瑞·克里希纳", "Hindu", "Indian", "Indo-Aryan", "Indo", "卡利·玛", "卡玛·苏特拉", "Kaur", "Mughal", "Offshore", "Paki", "Rajah", "Sati", "Sepoy", "Shanti", "Shopkeep", "Sikh", "西姆·西姆·萨拉比姆", "蛇 charmer", "Subcontinental", "Swami", "Tigress", "Untouchable", "Yoga", "Zoroastrian", "Zott"],
						situationDesc: `是印度-雅利安人，鉴于许多印度-雅利安人占多数的国家的贫困，以及一些其他国家因海平面上升而几乎被淹没，这并不罕见。奴隶们随意提及种族的频率不亚于甚至超过自由公民。他们吸收主人的种族小癖好，其中许多人把旧世界的偏见带入了奴隶生活。`,
						applyDesc: `现在不断被提醒：作为性奴隶 ${he} 是首先根据 ${his} 的外貌来评判的。`,
						notApplyDesc: `可能会因为你的偏好而感到些许感激，即 ${he} 不会被定义为 ${his} 的族裔，但这会被你的善意所激发的更强独立性所抵消。`,
					});
					break;
				case "latina":
					nickMap.set("latina", {
						nicknameArray: ["Adorada", "Arriba", "香蕉共和国", "Bandita", "Barrio", "Beaner", "Brown", "Brownie", "Café", "Cartel", "Chica", "Chiquita", "Chola", "Coca", "Cuzinho", "Facil", "Fiery", "Fiesta", "Greaseball", "Greaser", "帽子舞蹈", "Hispanic", "Latin", "Latina", "Malinche", "Mamacita", "Mestiza", "Mexicali", "一比索", "Piñata", "里约热内卢", "Salsa", "Señora", "Señorita", "Shakira", "Siesta", "边境以南", "Spanish", "Spic", "Spicy", "Tacohead", "Tequila", "Wetback", "Yeyo"],
						situationDesc: `是拉丁裔，鉴于许多中美洲和南美洲国家的糟糕状况以及这些地区贫困原住民的长期流散，这并不罕见。奴隶们随意提及种族的频率不亚于甚至超过自由公民。他们吸收主人的种族小癖好，其中许多人把旧世界的偏见带入了奴隶生活。`,
						applyDesc: `现在不断被提醒：作为性奴隶 ${he} 是首先根据 ${his} 的外貌来评判的。`,
						notApplyDesc: `可能会因为你的偏好而感到些许感激，即 ${he} 不会被定义为 ${his} 的族裔，但这会被你的善意所激发的更强独立性所抵消。`,
					});
					break;
				case "malay":
					nickMap.set("malay", {
						nicknameArray: ["亚洲黑鬼", "Austronesian", "Bumi", "Bumiputera", "Cinnamon", "Durian", "东印度", "Flip-Flop", "飞鱼", "Huan-a", "Indon", "岛屿跳跃者", "Islander", "Jakun", "Keling", "Krakatoa", "Kunlun", "慵懒的一天", "Madrasa", "Malay", "Malaysian", "Malingsia", "Malon", "Melayu", "Mesoindian", "我的休闲日", "Nāga", "Nutmeg", "Orang", "Pinoy", "Pribumi", "Rani", "南海之子", "Sandalwood", "纱笼派对", "香料女孩", "香料群岛", "香料贸易", "Spice", "贸易风", "Treehouse"],
						situationDesc: `是马来人，鉴于许多马来人占多数的国家持续贫困，以及肆虐世界那一地区的严重天气模式，这并不罕见。奴隶们随意提及种族的频率不亚于甚至超过自由公民。他们吸收主人的种族小癖好，其中许多人把旧世界的偏见带入了奴隶生活。`,
						applyDesc: `现在不断被提醒：作为性奴隶 ${he} 是首先根据 ${his} 的外貌来评判的。`,
						notApplyDesc: `可能会因为你的偏好而感到些许感激，即 ${he} 不会被定义为 ${his} 的族裔，但这会被你的善意所激发的更强独立性所抵消。`,
					});
					break;
				case "middle eastern":
					nickMap.set("中东", {
						nicknameArray: ["Akbar", "Arab", "阿拉伯之夜", "Arabian", "Arabush", "肚皮舞者", "Bibi", "Bougnoule", "Brownie", "Caliph", "骆驼竞速者", "茶女", "沙漠阳光", "沙丘浣熊", "Dune", "杜尔卡杜尔卡", "Emir", "飞毯", "Genie", "Halal", "后宫女孩", "Hijabi", "水烟酒吧", "Imam", "Jasmine", "Jihadi", "Kebab", "中东", "Mideastern", "Moromierda", "油田", "Raghead", "沙奴", "Sand", "Sandy", "Scheherazade", "Sheikh", "Soosmar-Khor", "第三位妻子", "Towelhead"],
						situationDesc: `是中东人，鉴于世界那一地区无休止的战争和动荡，这并不罕见。奴隶们随意提及种族的频率不亚于甚至超过自由公民。他们吸收主人的种族小癖好，其中许多人把旧世界的偏见带入了奴隶生活。`,
						applyDesc: `现在不断被提醒：作为性奴隶 ${he} 是首先根据 ${his} 的外貌来评判的。`,
						notApplyDesc: `可能会因为你的偏好而感到些许感激，即 ${he} 不会被定义为 ${his} 的族裔，但这会被你的善意所激发的更强独立性所抵消。`,
					});
					break;
				case "mixed race":
					nickMap.set("混血", {
						nicknameArray: ["Bastard", "Chola", "Colonial", "Colored", "Creole", "Criss-Cross", "Crisscross", "Crossbreed", "Cur", "Diverse", "Diversity", "Hāfu", "各占一半", "Half-breed", "Half-caste", "Hybrid", "Hyphenated", "Illegitimate", "Impure", "Integration", "Interracial", "爱情的结晶", "融合", "Melungeon", "Mestiza", "Métis", "Miscegenation", "Mix", "混血", "混杂", "Mixed", "Mongrel", "Mulatto", "Mule", "Multiracial", "Mutt", "Octaroon", "Pardo", "Quadroon", "Remix", "Swirl", "Zambo"],
						situationDesc: `是混血，这种族裔构成一直是受虐待的目标。各种种族的奴隶都能在 ${him} 身上找到不喜欢的地方。他们吸收主人的种族小癖好，其中许多人把旧世界的偏见带入了奴隶生活。`,
						applyDesc: `现在不断被提醒：作为性奴隶 ${he} 是首先根据 ${his} 的外貌来评判的。`,
						notApplyDesc: `可能会因为你的偏好而感到些许感激，即 ${he} 不会被定义为 ${his} 的族裔，但这会被你的善意所激发的更强独立性所抵消。`,
					});
					break;
				case "pacific islander":
					nickMap.set("太平洋岛民", {
						nicknameArray: ["Aloha", "Antipodean", "Atoll", "Austronesian", "Boong", "Boonga", "Breadfruit", "Coconut", "贝壳喇叭", "草裙", "Hori", "夏威夷女郎", "呼啦圈", "岛国女孩", "岛屿跳跃者", "Islander", "Kanaka", "Lei", "Longpig", "Melanesian", "Micronesian", "Oceanian", "Oceanic", "Outrigger", "太平洋岛民", "Pacific", "Paradise", "Pasifika", "Pineapple", "Polynesian", "Sea", "Seashell", "南太平洋", "图基火炬", "游客陷阱", "Ukulele"],
						situationDesc: `是太平洋岛民，鉴于不断恶化的气候对该地区许多国家的彻底摧毁，这并不少见。奴隶们随口提及种族，次数不亚于甚至多于自由公民。他们吸收主人的种族偏见，许多人还把旧世界的偏见带入了奴隶生活。`,
						applyDesc: `现在不断被提醒：作为性奴隶 ${he} 是首先根据 ${his} 的外貌来评判的。`,
						notApplyDesc: `可能会因为你的偏好而感到些许感激，即 ${he} 不会被定义为 ${his} 的族裔，但这会被你的善意所激发的更强独立性所抵消。`,
					});
					break;
				case "catgirl":
					nickMap.set("catgirl", {
						nicknameArray: ["Ace", "Bandit", "Bastet", "Bubbles", "Butterscotch", "Cheshire", "Clawdia", "Cupcake", "Cutie", "Dottie", "Dandelion", "Fluffy", "Furball", "Garfield", "Ginger", "Griddlebone", "Grizabella", "Hairball", "Jennyanydots", "Jellicle", "Jemima", "Kitten", "Lynx", "Macavity", "Meow", "Nala", "Neko", "Nyan", "老德特罗尼莫", "Oreo", "Panther", "Puma", "Tabby", "Tiger", "Tigger", "Twitchy", "Simba", "Spots", "Stormy", "Sunshine", "Whiskers", "Ziggy"],
						situationDesc: `是猫${girl}，后现代时期先进基因工程极为罕见的产物。其明显的猫科特征使他们有别于你其余奴隶——从抽动、敏感的耳朵到全身覆盖的一层轻薄丝滑绒毛——往往也是人们看他们时最先注意到的东西。`,
						applyDesc: `如今有一个持续而羞辱性的提醒，即他们的猫科特征定义了 ${him} 以上所有。`,
						notApplyDesc: `对你决定不定义似乎相当矛盾 ${him} by ${his} 猫科动物般的天性。 ${He} 只是朝你喵了一声，那声音可以被理解为感激，也可以被理解为恼火。`,
					});
					break;
				case "semitic":
					nickMap.set("semitic", {
						nicknameArray: ["Abie", "Abrahamic", "巴尔崇拜者", "Biblical", "Canaanite", "死海", "金牛犊", "好撒玛利亚人", "外邦人玩具", "Hebrew", "Heeb", "圣地", "Hymie", "Inanna", "Ishtar", "Jew", "Kike", "Kosher", "Levantine", "Lilith", "失落方舟", "Mocky", "犹太小姐 booty", "Nephilim", "烤箱避难者", "哦，天哪", "Philistine", "Qedesha", "Rabbi", "红海", "Salome", "Semite", "Semitic", "Sheeny", "Shylock", "所多玛和蛾摩拉", "三重括号", "巴比伦的妓女", "Yid"],
						situationDesc: `是闪米特人，鉴于拥有闪米特少数群体的国家冲突频发，这并不少见。奴隶们随口提及种族，次数不亚于甚至多于自由公民。他们吸收主人的种族偏见，许多人还把旧世界的偏见带入了奴隶生活。`,
						applyDesc: `现在不断被提醒：作为性奴隶 ${he} 是首先根据 ${his} 的外貌来评判的。`,
						notApplyDesc: `可能会因为你的偏好而感到些许感激，即 ${he} 不会被定义为 ${his} 的族裔，但这会被你的善意所激发的更强独立性所抵消。`,
					});
					break;
				case "southern european":
					nickMap.set("南欧", {
						nicknameArray: ["Aphrodite", "Aquiline", "Bella", "Classical", "Dago", "Doña", "佳酿", "Fuhgeddaboudit", "蒜味口气", "蒜头打手", "Ginzo", "Goomah", "Goombah", "Greaseball", "Greaser", "Grecian", "Guidette", "Guido", "Guinea", "手语者", "Imperial", "Infamis", "Latin", "Lupa", "Mafioso", "大理石柱", "Mediterranean", "Mediterranid", "Meretrix", "Odalisque", "橄榄油", "Olive", "Pizzahead", "Pope", "Riviera", "罗马鼻子", "Roman", "南欧风格", "Southie", "托加派对", "Venus", "Wog", "Wop"],
						situationDesc: `是南欧人，鉴于该地区普遍存在的腐败和政治崩溃，这并不少见。奴隶们随口提及种族，次数不亚于甚至多于自由公民。他们吸收主人的种族偏见，许多人还把旧世界的偏见带入了奴隶生活。`,
						applyDesc: `现在不断被提醒：作为性奴隶 ${he} 是首先根据 ${his} 的外貌来评判的。`,
						notApplyDesc: `可能会因为你的偏好而感到些许感激，即 ${he} 不会被定义为 ${his} 的族裔，但这会被你的善意所激发的更强独立性所抵消。`,
					});
					break;
				case "white":
					nickMap.set("white", {
						nicknameArray: ["Albino", "阿芒", "Bleached", "Casper", "Caucasian", "Caucasoid", "Cracker", "Cumskin", "Dixie", "家常风味", "Duchess", "欧洲垃圾", "Europa", "European", "Farang", "Ghost", "Grits", "Gweilo", "Hick", "Hillbilly", "Hollywood", "Honky", "冰猴", "冰后", "Klanswoman", "Mayo", "Memphis", "Pale", "Paleface", "Paleskin", "Pasty", "Peckerwood", "Princess", "Redleg", "Snowflake", "Sunburnt", "高价", "山谷女孩", "Vanilla", "Vegas", "白面包", "白魔鬼", "白垃圾", "White", "Whitey", "Wigger", "Wypipo", "Xanthochroic", "Yankee"],
						situationDesc: `是白人，鉴于许多昔日第一世界国家陷入萧条，以及许多自由城市靠近以白人为主的地区，这并不少见。奴隶们随口提及种族，次数不亚于甚至多于自由公民。他们吸收主人的种族偏见，许多人还把旧世界的偏见带入了奴隶生活。`,
						applyDesc: `现在不断被提醒：作为性奴隶 ${he} 是首先根据 ${his} 的外貌来评判的。`,
						notApplyDesc: `可能会因为你的偏好而感到些许感激，即 ${he} 不会被定义为 ${his} 的族裔，但这会被你的善意所激发的更强独立性所抵消。`,
					});
					break;
			}
		}
		if (slave.boobs <= 300) {
			nickMap.set("flat", {
				nicknameArray: ["A-Cup", "DFC", "Flat", "Flats", "Flatty", "熨斗板", "小小", "Kansas", "Mastectomy", "蚊子叮", "Pettanko", "Plank", "背心", "Undersized"],
				situationDesc: `几乎没有什么胸部可言, ${he} 完全平坦。自由城邦的奴隶社会倾向于遵循普通男性的欲望，也就是说，许多奴隶发现自己背负着滑稽地过大的乳房。对于被要求背负如此负担的奴隶来说，憎恨 ${him}.`,
				applyDesc: `进一步认为胸部应该美妙地平坦，并且对你并不打算给予的更多证据感到些许宽慰 ${his} 大小的${his}随时可能被处决。`,
				notApplyDesc: `意识到${his}的形态未必是出于某种总体规划，而且你可能会认为改变它是合适的；${he}开始对远程手术感到忧虑。`,
			});
		} else if (slave.boobs >= 800) {
			nickMap.set("boobs", {
				nicknameArray: ["Airbags", "Bazookas", "Boob", "Boobs", "Bosom", "Bouncing", "Bouncy", "Bristols", "Busty", "Buxom", "Charlies", "Chounyuu", "Funbags", "Hooters", "Jugs", "Knockers", "Macromastic", "Megaboobs", "Melons", "Norks", "Oppai", "Pillows", "Stacked", "Tatas", "Titties", "Titty", "头重脚轻", "Udders"],
				situationDesc: `有丰满的乳房。指出这一点就如同描述天空是蓝色一样显而易见。当${he}进入房间时，他们走在${him}前面。当${he}采取狗仔式时，他们会把${him}支起来。其他奴隶羡慕${he}得到的眷顾，并庆幸自己不必承担这样的负担。`,
				applyDesc: `当然，在这个新绰号出现之前，${his}对自己的丰满乳房感到自豪。但现在，${he}开始接受它们作为一种标志。`,
				notApplyDesc: `接受拥有硕大乳房并不会让${him}特殊，因为重要的是${his}的洞，而不是${his}的乳房。`,
			});
		}
		if (slave.weight > 30) {
			nickMap.set("chubby", {
				nicknameArray: ["Ample", "BBW", "Bloated", "Chubby", "Chubster", "Chunky", "Curvy", "双倍宽厚", "Fat", "Feedee", "Hambeast", "Jabba", "Jiggles", "Jiggly", "Jumbo", "Landwhale", "爱的脂肪", "Plump", "Plush", "Rotund", "Rubenesque", "Thicc", "Thick", "Tubby", "Whale"],
				situationDesc: `正带着一些额外的重量。作为奴隶的生活中，残酷会增加你的财产愿意在能逃脱惩罚的地方实施残酷——别人传给他们的东西，他们会再传给其他人——所以${he} finds ${himself}被嘲笑${his}体型`,
				applyDesc: `知道变胖会让${him}在市场上的价值降低，但${he}开始接受${he}'暂时只能忍受胖乎乎的样子了。`,
				notApplyDesc: `认为这意味着${he}'很快就得减肥了，导致 ${him}有些忐忑。`,
			});
			if (slave.weight > 100) {
				nickMap.set("fat", {
					nicknameArray: ["床铺终结者", "Beluga", "Blimp", "Bloated", "自助餐终结者", "Chunky", "Cow", "双倍宽厚", "额外丰满", "Fat", "Fatass", "Fatso", "Fatty", "Feedee", "Hambeast", "Hippo", "Jabba", "Jiggles", "Jiggly", "Jumbo", "大腿粉碎者", "Lardy", "Piggy", "Roller", "秤砣终结者", "Smothers", "SSBBW", "Thud", "Tubby", "Whale"],
					situationDesc: `正在承受着很多额外的重量。作为奴隶的生活中，残酷会增加你的财产愿意在能逃脱惩罚的地方实施残酷行为——别人传给他们的东西，他们会再传给其他人——所以${he} finds ${himself} mocked for ${his} size.`,
					applyDesc: `知道肥胖会让${him}在市场上的价值降低，但${he}开始接受${he}只能暂时忍受变胖了。`,
					notApplyDesc: `认为这意味着${he}很快将不得不减掉大量体重，这让${him}感到有些不安，尽管内心深处${he}希望你直接把它吸出来，而不是做出${him}跑动。`,
				});
			}
		}
		if (slave.muscles > 30) {
			nickMap.set("muscles", {
				nicknameArray: ["Amazon", "Bodybuilder", "Buff", "Gargantua", "Giant", "Gunshow", "Gymrat", "Huge", "肌肉芭比", "Muscles", "Muscular", "做好准备", "蛋白奶昔", "红索娜", "Ripped", "She-Hulk", "Snu-Snu", "Strong", "Tank", "Toned", "战士女王", "Weightlifter", "神奇女侠"],
				situationDesc: `是个大${girl}. ${His} 巨大的肌肉并非人人都喜欢，但它们相当引人注目，并且能带来 ${him}一些有趣的性可能性，这在比如一个无法支撑的性奴隶身上是行不通的${his} 长时间用一只手支撑自身体重。 ${He} 已成为你其他奴仆既钦佩又嫉妒的对象。`,
				applyDesc: `对${his}这个昵称感到满意；任何${he}曾经对自己宛如雕像的外形可能感到的尴尬，如今都变成了自豪。${He}确信这就是你想要的方式${him}。`,
				notApplyDesc: `无论发生什么，始终都是性奴隶，从始至终，永远如此 ${his}的一次最大重量是。`,
			});
		}
		if (slave.ID === V.HeadGirlID) {
			nickMap.set("女领班", {
				nicknameArray: ["Boss", "Bossy", "底层婊子", "Captain", "Chief", "Commander", "Deputy", "Favorite", "女领班", "头目", "Head", "家奴", "Lieutenant", "Major", "Mistress", "Mrs.", "二把手", "跪下", "Overseer", "Prefect", "副手", "Sergeant", "Top", "Understudy", "Vice"],
				situationDesc: `在你的豪宅等级制度中占据一个肯定鼓励人们给它起昵称的位置。你的其他奴隶用交织着嫉妒、崇拜、效仿与不安的目光看待 ${him}。${He} 是一个值得讨好、提供性服务的人，有时也是需要避免的人。对忠诚的奴隶 ${his} 来说，与你亲近是令人羡慕的；对叛逆的奴隶 ${his} 来说，与你结盟属于背叛。`,
				applyDesc: `早已为 ${his} 高贵的地位感到自豪且满意，但现在 ${he} 更加如此了。${He} 一直暗自担心这只是一个暂时的状态，但 ${his} 如今在你右手边的位置已成为……的一部分 ${his}的名字。`,
				notApplyDesc: `开始有点担心 ${he} 有朝一日可能会被取代，因为你认为不该将 ${his} 视为 ${his}名字的一部分。`,
			});
		} else if (slave.ID === V.BodyguardID) {
			nickMap.set("Bodyguard", {
				nicknameArray: ["Aegis", "Amazon", "Athena", "Battle", "Bloody", "身体护甲", "Bodyguard", "Diana", "Guard", "Gunsmoke", "雇佣枪手", "Mercenary", "Officer", "Paladin", "Protection", "特勤人员", "Security", "Soldier", "Terminatrix", "威胁消除者", "Warrior", "Widow"],
				situationDesc: `将你的其他奴隶分开。${He} 一副令人望而生畏的身影，穿着普通的奴隶服装，明显可供性使用，但身上还横挎着一把剑 ${his} 背后和一把自动武器在 ${his} 腰间。有些人崇敬 ${his} 独特的责任职位，而其他人则嘲笑……到了何种地步 ${he} 越出了性奴役的界限。`,
				applyDesc: ` 很早以前就知道 ${he} 很可能会花些时间暗中监视你的每一个举动。但现在， ${he} 明白不仅你的生命处于 ${his} ${hasBothArms(slave) ? 'hands' : 'hand'}, 它将会继续保持下去。 ${He} 几乎对这份责任感到敬畏。`,
				notApplyDesc: ` 意识到 ${his} 恐惧的是 ${he} 也许有一天会再次成为一个单纯的性奴，因 ${his} 孔洞而不是为了 ${his} 剑${woman}船。`,
			});
		} else if (slave.ID === V.ConcubineID) {
			nickMap.set("Concubine", {
				nicknameArray: ["Beauty", "床伴", "Bed", "Cicisbeo", "Co-Wife", "Cohabitant", "Common-Law", "Concubine", "Contessa", "Empress", "性伴侣", "Girlfriend", "Goomah", "单身母亲", "后宫女王", "Kept", "Lover", "Master", "Missus", "Mistress", "Mrs.", "Paramour", "Partner", "Pilegesh", "Polygamized", "Princess", "Queen", "陪酒女", "Sidechick", "Spouse", "Strumpet", "Wife", "Wifelet", "Wifey"],
				situationDesc: `在你豪宅的等级制度中占据了一个肯定鼓励人们给它起绰号的位置。你的其他奴隶看待${him} 带着既嫉妒又钦佩的心情。 ${He} 享有首席女仆的大部分奢华待遇，却毫无责任，而且所有 ${he} 她在这个尊贵位置上所要做的，就是让你的性满足保持 ${his}主要目标。`,
				applyDesc: `早已引以为傲且感到满意 ${his}崇高地位，但现在${he}更是如此。${He} 一直暗自担心这只是暂时的，但 ${his} 在你床上的位置如今已成为 ${his}名字。`,
				notApplyDesc: `开始有点担心 ${he} 有朝一日可能会被取代，因为你认为不该将 ${his} 视为 ${his} name 的一部分。`,
			});
		} else if (slave.ID === V.AttendantID) {
			nickMap.set("Attendant", {
				nicknameArray: ["Attendant", "沐浴女仆", "Bath", "浴池美人", "塑身师", "Healer", "治疗师", "助手", "温泉", "水疗池", "Masseuse", "雾之女王", "Misty", "Saunagirl", "温泉日", "温泉母亲", "Spa", "蒸汽女王", "汗蒸房", "温水"],
				situationDesc: `几乎被你豪宅里的每个奴隶所喜爱。有机会去${his} 水疗是一种美妙的享受，奴隶们愿意为此非常努力地工作。 ${He}'很愿意帮助她们获得性释放，但大多只是提供些许照料，并耐心倾听她们的烦恼。`,
				applyDesc: `喜欢帮助你的女孩们，并很高兴得知这一角色是……的一部分 ${his} 名称现在。`,
				notApplyDesc: `is a bit sad that ${his} 角色不属于 ${his}名称，自 ${he} 喜欢帮助你的女孩们，现在想知道是否 ${he}'将被允许继续这样做。`,
			});
		} else if (slave.ID === V.MatronID) {
			nickMap.set("Matron", {
				nicknameArray: ["Amah", "家庭帮手", "Ayah", "小农夫", "Babysitter", "Caretaker", "Childminder", "Daycare", "Governess", "Houseparent", "Mama", "Matron", "Mommy", "Mother", "Nanny", "Nursemaid", "Nursery", "Orphanotrophos", "Pacifier", "Stork", "Supernanny"],
				situationDesc: `在确保……的孩子们方面发挥着非常重要的作用 ${V.arcologies[0].name} 成长为对你而言完美的奴隶。`,
				applyDesc: `当${he}得知${his}在你的生态建筑中的职位是……的一部分时，感到兴奋和自豪，${his} 名称现在。`,
				notApplyDesc: `有点难过，因为${his}的角色不是${his}名称的一部分，由于${he}喜欢照顾孩子，现在想知道是否…… ${he}'将被允许继续这样做。`,
			});
		} else if (slave.ID === V.MadamID) {
			nickMap.set("Madam", {
				nicknameArray: ["Abbess", "Bawd", "老板娘", "妓院女王", "Brothel-Keeper", "Fishmonger", "Flesh-Peddler", "Hustler", "老鸨妈妈", "Madam", "Manager", "中间女人", "凯蒂小姐", "Mother", "性爱赌徒", "Operator", "Panderer", "皮条客", "皮姆女王", "Pimp", "Pimparella", "Procurer", "Procuress", "女王婊子", "Saleswoman", "Solicitor", "第三方", "Trafficker", "妓女女王", "Whorehousekeeper", "Whoremonger"],
				situationDesc: `对于一个奴隶而言，所处的立场异常负责且务实。${He} runs ${his}妓女的生活几乎完全受控，日复一日地监督着她们身体的买卖。一些人对此感到不满 ${him}, 一些爱 ${him}, 但都取决于 ${him}。`,
				applyDesc: `喜欢经营妓院，并很高兴得知这一角色是……的一部分 ${his} name now。`,
				notApplyDesc: `对${his}角色不是${his}名字的一部分感到有点难过，因为${he}喜欢经营妓院，现在想知道是否${he}'将被允许继续这样做。`,
			});
		} else if (slave.ID === V.djID) {
			nickMap.set("DJ", {
				nicknameArray: ["摩天大楼偶像", "低音骤降", "低音婊子", "Bass", "Bassgirl", "Beatmatcher", "Booth", "Celebutante", "俱乐部偶像", "俱乐部公主", "俱乐部女王", "Deejay", "唱片骑师", "Discaire", "DJ妓女", "DJ", "EP", "LP", "Mixer", "音乐大师", "Radio", "唱片机", "Subwoofers", "SuperBass", "Turntables"],
				situationDesc: `拥有一个需要果断和谨慎的领导角色，但同时又必须维持一种调情和有趣的形象。其他奴隶都惊叹于${he}一会儿必须对另一个骚货发号施令，一会儿又对着某位显要公民少女般地咯咯笑。`,
				applyDesc: `享受成为最受崇拜的${girl}奴隶之一，身处生态建筑中，并且很高兴得知这一角色是……的一部分${his}名字现在。`,
				notApplyDesc: `对${his}角色不是${his}名字的一部分感到有点难过，因为${he}喜欢成为最受崇拜的${girl}奴隶之一，身处生态建筑中，现在想知道是否${he}'将被允许继续这样做。`,
			});
		} else if (slave.ID === V.RecruiterID) {
			nickMap.set("Recruiter", {
				nicknameArray: ["Abductor", "Agent", "摄像女王", "Cam", "Camgirl", "Collector", "Employer", "Fraudster", "Headhunter", "Honeypot", "Honeytrap", "Interviewer", "招聘会", "Kidnapper", "Recruiter", "招募工具", "Scout", "Slavecatcher", "Slaver", "Snake", "Spider", "Trapper", "Trickster"],
				situationDesc: `从根本上来说，${his}在作为招募者时就是一个骗子。${He}必须不断地撒谎——即便不是主动捏造，也至少是靠隐瞒——向所有对奴隶制感兴趣的人讲述做你的奴隶的一切好处，同时略去性奴役这一根本现实。`,
				applyDesc: `喜欢看着女孩们从屏幕上的面孔变成同为性奴的伙伴，也很高兴得知这一角色是${his}的一部分 ${his} name now.`,
				notApplyDesc: `有点难过${his}角色不是${his} name的一部分，因为${he}喜欢让女孩们从屏幕上的面孔变成同为性奴的伙伴，如今想知道是否${he}将被允许继续这样做。`,
			});
		} else if (slave.ID === V.WardenessID) {
			nickMap.set("Wardeness", {
				nicknameArray: ["Boss", "Captor", "Chief", "Cop", "Copper", "Dogcatcher", "Governor", "Inquisitrix", "Interrogatrix", "Jail", "Jaileress", "Keeper", "Nightstick", "Officer", "Overseer", "监狱女王", "Prison", "Rapist", "Screw", "Sheriff", "Snake", "Spider", "Stoolie", "Turnkey", "Warden", "Wardeness"],
				situationDesc: `在你的奴隶中或许是最遭人憎恨的角色。${His} 收费恨${him}，当然。但几乎每一个曾经是${his} 收费的奴隶都恨${him}，因为他们没有忘记如何${his}一时兴起曾是他们的法律。`,
				applyDesc: `喜欢有一排关满奴隶的牢房供其虐待，并且很高兴得知这一角色是${his}的一部分 ${his} name now.`,
				notApplyDesc: `有点难过${his}角色不是${his} name的一部分，因为${he}喜欢有一排关满奴隶的牢房供其虐待，现在想知道是否${he}将被允许继续这样做。`,
			});
		} else if (slave.ID === V.MilkmaidID) {
			nickMap.set("Milkmaid", {
				nicknameArray: ["牧牛人", "Cowgirl", "Cowhand", "Cowpoke", "奶油女王", "乳制品女王", "Dairy", "Farm", "Milker", "挤奶机", "Milkmaid", "Milktugger", "Milkwoman", "Rancher", "Squeezer", "强壮双手", "乳头牵拉者", "奶牛爱好者"],
				situationDesc: `有一个身体上要求很高但情感上令人满足的角色。工作很辛苦，整天要搬运牛奶和赶牛，但${his} 库存爱${him}。当你完全依赖一个人时，很难不爱上对方。`,
				applyDesc: `尽管工作辛苦，仍喜欢做挤奶女工，并很高兴得知这一角色是……的一部分 ${his} name now.`,
				notApplyDesc: `有点难过${his}角色不是${his}名字的一部分，因为${he}尽管工作辛苦，还是喜欢做挤奶女工，现在想知道是否……${he}'将被允许继续这样做。`,
			});
			if (slave.dick > 5 && canPenetrate(slave) && cumSlaves().length > 3) {
				nickMap.set("Collectrix", {
					nicknameArray: ["肛门强迫症", "屁股狂热者", "臀部战士", "Buggerer", "Buttfucker", "Collectrix", "高潮女王", "Extractrix", "Fucker", "果酱打包者", "Milker", "Orgasmotron", "前列腺按摩师", "前列腺扑克", "后方扑克", "去你的", "Sodomizer"],
					situationDesc: `is required to fuck more exhaustingly than any other slave in the arcology. It's one thing to take dick all day; it's quite another to be expected to constantly massage prostates to orgasm. Naturally, the other slaves notice.`,
					applyDesc: `真的很喜欢被要求不停地操屁股，并很高兴得知这一角色是……的一部分${his}名字现在。`,
					notApplyDesc: `有点难过${his}角色不是${his}名字的一部分，因为${he}喜欢被要求不停地操屁股，现在想知道是否${he}'将被允许继续这样做。`,
				});
			}
		} else if (slave.ID === V.FarmerID) {
			nickMap.set("Farmer", {
				nicknameArray: ["Agriculturalist", "Country", "Cropper", "Farmer", "Feeder", "Fertilizer", "Gardener", "绿拇指", "丰收月", "Harvester", "干草捆", "Hick", "Laborer", "老麦克唐纳", "Peasant", "Pesticide", "Planter", "Rancher", "Reaper", "Redneck", "Rural", "Sharecropper", "Sower", "Tender", "Tiller", "拖拉机比赛"],
				situationDesc: `承担着非常消耗体力的工作。整天照料庄稼和牲畜很辛苦，但${he}很喜欢。`,
				applyDesc: `尽管要不停地劳作，却喜欢当农民，并且很高兴得知这个角色是其中一部分${his}名字现在。`,
				notApplyDesc: `有点难过${his}的角色不是${his}名字的一部分，因为${he}尽管要不停地劳作，却喜欢当农民，现在想知道是否${he}'将被允许继续这样做。`,
			});
		} else if (slave.ID === V.StewardessID) {
			nickMap.set("Stewardess", {
				nicknameArray: ["Chamberlain", "清洁女王", "Concierge", "首席女仆", "首席仆人", "Housekeeper", "Housemistress", "Inspectrix", "女仆老板", "Majordomo", "Martinet", "Perfectionist", "Sanitizer", "Scrubber", "Stewardess", "顶级拖把"],
				situationDesc: `可能会觉得${his}的角色很无聊，如果${he}不允许用性虐待作为对工作不力的惩罚。事实上，${his}性方面的主动作风招来了仆人们的大量公开议论和不少私下里的迷恋。`,
				applyDesc: `喜欢掌管家务事，尤其是因为${he}'被允许使唤仆人了，并且很高兴得知这一角色是……的一部分${his}名字现在。`,
				notApplyDesc: `有点难过${his}的角色不是${his}名字的一部分，因为${he}喜欢掌管家务事，尤其是因为${he}'被允许使唤仆人了，现在则想知道是否${he}'将被允许继续这样做。`,
			});
		} else if (slave.ID === V.SchoolteacherID) {
			nickMap.set("Schoolteacher", {
				nicknameArray: ["Classroom", "Dean", "Educator", "额外学分", "Headmistress", "Pedagogue", "Principal", "Profesora", "Professor", "Ruler", "Schoolmarm", "Schoolmistress", "Schoolteacher", "Sensei", "闪亮苹果", "Teach", "Teacher", "Tutor"],
				situationDesc: `可能会认为 ${his} 的角色很无聊，如果 ${he} 不被允许用性虐待来纠正注意力不集中的问题。事实上，${his} 在性方面的强势引发了学生们的许多公开议论，也让一些人在私下心生迷恋。`,
				applyDesc: `喜欢教学，尤其是因为 ${he} 被允许使用学生，并欣然得知这一角色是其中的一部分 ${his} name 现在。`,
				notApplyDesc: `有点难过 ${his} 的角色不是 ${his} name 的一部分，因为 ${he} 喜欢教学，尤其是因为 ${he} 被允许使用学生，如今想知道是否 ${he} 将被允许继续这样做。`,
			});
		} else if (slave.ID === V.NurseID) {
			nickMap.set("Nurse", {
				nicknameArray: ["糖果条纹者", "Doc", "Doctor", "Dr.", "Healer", "医院 hottie", "生命维持", "M.D.", "Medic", "医者", "Nurse", "药丸推销员", "药丸推销者", "Placebo", "Practitioner", "Quack", "Sawbones", "万能灵药", "Surgeon"],
				situationDesc: `可能会认为 ${his} 的角色很无聊，如果 ${he} 不被允许用性虐待作为对健康状况不佳的纠正手段。实际上，${his} 在性方面的强势引发了病人们许多公开议论，也令一些人在私下心生迷恋。`,
				applyDesc: `喜欢当护士，尤其是因为 ${he} 被允许使用这些病人，并高兴地得知这个角色属于其中一部分 ${his} name 现在。`,
				notApplyDesc: `有点难过 ${his} 的角色不是 ${his} name 的一部分，因为 ${he} 喜欢当护士，尤其是因为 ${he} 被允许使用这些病人，现在想知道是否 ${he} 将被允许继续这样做。`,
			});
		} else if (slave.ID === V.LurcherID) {
			nickMap.set("Lurcher", {
				nicknameArray: ["Athlete", "Bloodhound", "Bloodsport", "Cardio", "Catcher", "Courser", "Fetch", "第一名", "Greyhound", "Hound", "Hunter", "Lurcher", "Poacher", "赛车女王", "Racehound", "Racer", "Runner", "Sighthound", "Speedy", "Sprinter", "Tackler"],
				situationDesc: `是常规赛中由赛犬协会举办的赛犬比赛中的一只杂种犬。那些幸运地从未经历过这些事件的奴隶们只能通过传闻了解到这些比赛，因此 ${his} 这一职位伴随着极大的恶名与嫉妒。`,
				applyDesc: `喜欢当诱饵，尤其是因为 ${he}'被允许对捕获的兔子做的事，并且很高兴得知这一角色是……的一部分 ${his} name now.`,
				notApplyDesc: `is a bit sad that ${his} role isn't part of ${his} name, since ${he} 喜欢当诱饵，尤其是因为 ${he}'被允许对捕获的兔子做的事，现在想知道是否…… ${he}'将被允许继续这样做。`,
			});
		} else if (slave.assignment === Job.SUBORDINATE) {
			nickMap.set("server", {
				nicknameArray: ["Bedwarmer", "底层", "Bottom", "Doormat", "Girltoy", "组内妓女", "家奴", "踢我", "Lovergirl", "请不要", "Rapebait", "Servant", "Server", "Servile", "奴隶妓女", "Sub", "Submissive"],
				situationDesc: `在你顶层公寓的等级体系中占有一席之地，几乎需要一个昵称。 ${He} 处于最底层中的最底层，甚至低于你的其他奴隶。 ${He} 是一个可怜的生灵，与许多性欲旺盛的人——奴隶和自由人——生活在一起，他们全都有权向……要求任何他们想要的性服务 ${him}.`,
				applyDesc: `has become almost proud of ${his}奇怪而令人筋疲力尽的情况。${Hers} 并不是奴隶们安于本分的斗争，因为 ${he} knows ${hers}.它在底部。`,
				notApplyDesc: `开始有点希望，也许 ${he}可以升到@${his}当前站点。`,
			});
		}
		if (slave.nipples === "huge" || slave.nipples === "puffy") {
			nickMap.set("nipples", {
				nicknameArray: ["Bullets", "Buttons", "寒冷天气", "Dicknipples", "Erect", "眼睛危险", "乳汁水龙头", "Nipples", "Nippy", "Nips", "Pointers", "Pointy", "Pokers", "Puffy", "Spikes", "Teats", "THO", "Tips", "Titclits"],
				situationDesc: `有一对难以忽视的乳头。每当${he}性兴奋时，它们就会骄傲地从${his}的胸部挺出来。结果，${him}根本无法隐藏自己的兴奋。当${he}准备好了，${his}的大乳头让全世界都知道${he}很容易被撩动。`,
				applyDesc: `对这个绰号感到自豪，几乎到了好笑的程度。${He}以一种${he}以前从未做过的方式炫耀着${his}的乳头。`,
				notApplyDesc: `接受${his}的乳头只是${him}身体的一部分，而且如果${he}在${him}做传教士体位时戳那些可被fuck的乳头，那也没关系。`,
			});
		} else if (slave.nipples === "fuckable") {
			nickMap.set("nippleCunts", {
				nicknameArray: ["乳晕洞", "奖励孔", "Cuntnipples", "去他妈的管道", "可被fuck的乳头", "乳汁管道", "乳头孔", "乳头滑落", "乳头阴蒂", "被fuck的乳头", "Nipplejob", "Nippussy", "Titjob"],
				situationDesc: `有一个不起眼的乳头，却隐藏着不同寻常的秘密: 它们可以像其他任何孔一样接受阴茎。这种以前不可能的天赋引起了既嫉妒又厌恶的反应，因此，${he}经常发现@${himself} 在任何围绕乳房的讨论中都处于中心地位。`,
				applyDesc: `对这个绰号感到自豪，几乎到了好笑的程度。${He}以一种${he}以前从未有过的方式炫耀${his}可被fuck的乳头。`,
				notApplyDesc: `接受${his}的乳头不过是${his}身体上另一对可供操弄的洞，仅此而已。`,
			});
		}
		if (slave.areolae > 2) {
			nickMap.set("areolae", {
				nicknameArray: ["Areolae", "Areolar", "Areolas", "基础广泛", "Cans", "暗圈", "晚餐盘", "Flapjacks", "煎蛋", "Headlamps", "Headlights", "Highbeams", "Pancakes", "Pepperoni", "Rounders"],
				situationDesc: `has areolae broader than many slaves' entire breasts. Some slaves find them unattractive, making them an easy target for mockery; others like them, and playfully torment ${him}通过给予 ${him}一个基于他们的昵称。`,
				applyDesc: `对这个绰号感到自豪，几乎到了好笑的程度。 ${He}炫耀${his} 欣然拥有美丽的宽大乳晕，中央的乳头硬挺。`,
				notApplyDesc: `接受${his} 宽大的乳晕不过是又一处属于 ${him}, just like ${his}大胸脯。`,
			});
		}
		if (slave.lips > 40) {
			nickMap.set("lips", {
				nicknameArray: ["Beestung", "Cakehole", "Chops", "DSLs", "Ducklips", "Facepussy", "丰唇", "Kisser", "接吻亭", "Kissy", "唇彩", "Lippy", "Lips", "Lipstick", "Mwah", "Pillows", "Rims", "Smackers", "Smooches", "汤冷却器", "Sucker", "Suckles", "Sucky-Sucky"],
				situationDesc: `有着迷人的嘴唇。它们非常大 ${he} 几乎连话都说不清楚，甚至还妨碍 ${his}表达除了一种想要被脸射之外的任何面部表情的能力。这是合适的，因为 ${he} 花大量时间被人口交插脸。`,
				applyDesc: `接受${his}的大嘴唇定义了${him}。甚至比以前更甚，每当${he}调情时，${he}都会献上${his}的嘴供口交，而${he}把${his}的喉咙视为${his}主要性器官。`,
				notApplyDesc: `accepts that ${his}嘴巴只是其中之一${his} 的洞，以及作为性奴隶 ${he}'会在所有地方都被插入肉棒，即使 ${his}嘴唇很大。`,
			});
		}
		if (slave.vagina === 0) {
			nickMap.set("virgin", {
				nicknameArray: ["Abstinent", "Callow", "Celibate", "Chaste", "Chastity", "Cherry", "Clean", "Cloistered", "Doomed", "Flower", "Innocent", "Maiden", "Pristine", "Pucelle", "Pure", "Unbroken", "Unfucked", "独角兽诱饵", "Unspoilt", "Untouched", "Vestal", "Virgin", "Virginal"],
				situationDesc: `从未有过普通性爱。这在自由城市并不罕见，因为许多奴隶主重视并保留童贞。处女在奴隶中形成了一个特殊阶层。有些人甚至不喜欢自己的身份，因为拥有处女阴道往往会导致舌头疲惫或屁股酸痛。`,
				applyDesc: `明白${his}的命运是让她保持更久的处子之身，并且加倍${his}努力在${his}其他方面做得更好。`,
				notApplyDesc: `害怕并期待着${he}失去${his}珍贵的珍珠，从而获得另一种取悦男人的方式。`,
			});
		}
		if (slave.preg >= 37) {
			if (slave.broodmother > 1) {
				nickMap.set("hyperbroodmother", {
					nicknameArray: ["婴儿工厂", "Bakery", "Bloated", "Breeder", "Broodmother", "Bursting", "Factory", "Hyperbroodmother", "Mother", "Naedoko", "Nursery", "Seedbed", "Seeded", "Stuffed", "触手强奸"],
					situationDesc: `是一位母体。${His}的腹部巨大无比，是无可避免的证据，表明${his}一生都献给了生育孩子。${His}紧绷的腹部不断隆起并蠕动，源于${his}母体在${him}体内扭动，而且完全有可能的是${he}会爆开。`,
					applyDesc: `从${his}对${his}新昵称带来的新希望中获得些许安慰，认为${he}将保持良好状态，不必担心${his}怀孕会耗尽${him}，但同时也因${his}的怀疑而感到一丝恐惧，认为${he}会一直保持这样，直到${he}死去或${his}身体被耗尽。`,
					notApplyDesc: `明白${he}应该像你的其他任何奴隶一样服从、干活和挨操，无论有多大${his}怀孕。`,
				});
			} else if (slave.broodmother === 1) {
				nickMap.set("broodmother", {
					nicknameArray: ["婴儿工厂", "Bakery", "Bloated", "Breeder", "Broodmother", "Factory", "Mother", "Naedoko", "Nursery", "Seeded", "Stuffed"],
					situationDesc: `是位母巢之母。${His}的腹部巨大无比，无可避免地证明着${his}一生都献给了生育孩子。${His}紧绷的腹部塞满了${his}不断生育，而且每生出一个孩子后都几乎不会缩小${him}。`,
					applyDesc: `从${his}新获得的希望中得到些许安慰，因为${his}的昵称表明${he}将保持良好状态，不必担心${his}怀孕会耗尽${him}，但同时也因${his}的怀疑而感到一丝恐惧，担心${he}会一直保持这样直到${he}没有卵了。`,
					notApplyDesc: `明白${he}应该像你的其他任何奴隶一样服从、干活和挨操，无论有多大${his}怀孕。`,
				});
			}
		}
		if (slave.bellyPreg >= 300000) {
			nickMap.set("hyperpreg", {
				nicknameArray: ["Balloon", "Breeder", "繁殖母狗", "繁殖奶牛", "繁殖母马", "繁殖母猪", "繁殖种畜", "Broodmother", "Bulgey", "Bulging", "Bursting", "小丑车", "Expecting", "Fertile", "Hyperbreeder", "Hyperfertile", "Hyperpreg", "Impregnated", "意外怀孕", "Mare", "Megapreg", "Mommy", "Mother", "Ninpuchan", "Preg", "Preggers", "Squirming", "Squirmy", "Stuffed", "Waterslide"],
				situationDesc: `是位繁殖奴隶。${His}的腹部巨大无比，无可避免地证明着${he}非常怀孕。${His}紧绷的腹部不断隆起并蠕动，源于${his}母巢在${him}体内扭动，而且完全有可能的是${he}可能会破裂。`,
				applyDesc: `从${his}新的希望中获得些许安慰，${his}的昵称让${he}保持良好状态，不必担心……的大小${his}怀孕，以及来自……的一点恐惧${his}怀疑生育孩子是${his}整个未来。`,
				notApplyDesc: `明白${he}应该像你的其他任何奴隶一样服从、干活和挨操，无论有多大${his}怀孕。`,
			});
		}
		if (slave.dick === 1) {
			nickMap.set("micropenis", {
				nicknameArray: ["婴儿阴茎", "Bitchdick", "Boyclit", "Chode", "Compensating", "Dicklet", "Gherkin", "Inchworm", "小阴茎", "Micro", "Micropenis", "Overcircumcised", "Rantallion", "Shorty", "缩小头", "小小阴茎", "Tiny", "Toothpick"],
				situationDesc: `是自由之城的性奴，这使得${him}女性。从许多角度来看，${he}并非天生如此这一点并不明显，因为${his}的阴茎几乎可笑地小。对于${him}来说，插入式性行为会受到很大限制，即便${he}不是自由城的奴隶、因而并非永久充当阴茎的容器。`,
				applyDesc: `接受隐含的嘲弄。`,
				notApplyDesc: `对能免受嘲弄感到些许宽慰，尽管${his}微小的装备嘲笑${him}，每当${he}被使用时，它就会来回晃动。`,
			});
		} else if (slave.dick > 4) {
			nickMap.set("hung", {
				nicknameArray: ["Anaconda", "大阴茎", "Bitchbreaker", "Dangle", "Dolichophallic", "Horse", "Hung", "Long Dick Johnson", "龙东", "Long", "Macropenis", "Magnum Dong", "Maypole", "Python", "Shaft", "Superpenis", "Swingin' Dick", "Tentpole", "第三臂", "第三阶段", "Tripod", "Truncheon", "Trunk"],
				situationDesc: `是自由之城的性奴，这使得${him}女孩。然而，有时这种假象很难维持，因为${his}巨大的阴茎四处晃动、碍手碍脚、从衣服里露出来、喷出巨大的射精量。使用${his}的屁股有一半的乐趣就是让${his}荒谬的阴茎四处拍打。它显然是一个昵称的目标，尤其是因为不止一个奴隶有亲身经历，知道${he}在里面是什么感觉。`,
				applyDesc: `喜欢被叫做${his} 鸡巴。${He}很特别，${his}的阴茎很特别，而且既然${he}'s been nicknamed for it, ${he}'s confident ${he} and ${his} 这根阴茎还能继续享有特殊待遇。`,
				notApplyDesc: `意识到${he}'后面终究只是个女奴，不管前面挂着什么，而且 ${his} best to take it like one.`,
			});
		}
		if (slave.balls > 5) {
			nickMap.set("bigballs", {
				nicknameArray: ["Berries", "Jewels", "Eggs", "Tackle", "Plums", "Deez"],
				situationDesc: `有大睾丸。指出这一点就像描述天空是蓝色一样显而易见。${He}在${he}坐下时必须非常小心，以免任何衣物被拉伸得过分。他们为与${him}发生关系的人提供缓冲。其他奴隶羡慕这种关注，${he}得到的眷顾，并庆幸自己不必承担这样的负担。`,
				applyDesc: `当然在得到这个新绰号之前，${his}对自己的大睾丸感到自豪。但现在，${he}把它们当作一种标志来接受。`,
				notApplyDesc: `接受拥有巨大的睾丸并不意味着 ${him} special, since what's important is ${his} holes, not ${his}睾丸。`,
			});
			if (slave.dick > 5 && slave.counter.slavesKnockedUp > 4) {
				nickMap.set("babymaker", {
					nicknameArray: ["宝贝的爸爸", "造人机", "Babymaker", "Baker", "腹部爆破器", "Breeder", "繁殖母猪", "繁殖公牛", "繁殖公马", "繁殖种公牛", "Cannon", "Cocksmith", "精液炮", "Daddy", "Father", "消防水枪", "Impregnator", "Inflator", "Motherfucker", "Popper", "Potent", "Sirer", "精子捐赠者", "Virile", "子宫填充物"],
					situationDesc: `对任何育龄女孩来说都是个恐怖的威胁 ${he}性交。可怕地强大，${he}在@${his}留下一串怀孕的痕迹。你奴隶中的许多婴儿可能都是@${hers}.`,
					applyDesc: `从@${his} 取了新绰号，并希望你能继续让 ${him}让女人怀孕。`,
					notApplyDesc: `明白@${he}是奴隶，而@${his} 决定谁怀孕、谁不怀孕的地方。`,
				});
			}
		}
		if (slave.physicalAge < 18) {
			nickMap.set("young", {
				get nicknameArray() {
					if (random(1, 1500) <= 100) {
						if (slave.physicalAge < 13) {
							return ["Preteen"];
						} else if (slave.physicalAge === 16) { // WHY? (slave.physicalAge >= 16) && (slave.physicalAge < 17)
							return ["甜十六岁"];
						} else if (slave.physicalAge === 18) { // WHY? (slave.physicalAge >= 18) && (slave.physicalAge < 19)
							/* Not currently possible but we might change later. */
							return ["勉强合法"];
						}
					}
					return ["Baby", "Babycakes", "糖果车", "Candydoll", "Imouto", "Jailbait", "Juliet", "Kiddie", "Kiddo", "Loli", "Lolita", "Nymphet", "派对车", "Pedobait", "口袋娃娃", "POMF", "Precocious", "PTHC", "Underage", "Young", "Youngling"];
				},
				situationDesc: `按旧世界的标准仍被视为未成年，一些年长的奴隶不会让 ${him}忘记这一点。`,
				applyDesc: `明白你的认可非但不是嘲弄，反而把一句蓄意的侮辱变成了对其魅力的引述 ${his}年。`,
				notApplyDesc: `明白尽管 ${his} 年龄小 ${he} 必须执行 ${his} 最好像最老练的妓女那样操。`,
			});
		} else if (slave.physicalAge > 59) {
			nickMap.set("reallyold", {
				nicknameArray: ["Aged", "Ancient", "Elder", "Elderly", "Generation X", "Geriatric", "GILF", "GMILF", "Grandma", "Grandmother", "Granny", "Nanna", "奶奶", "Old", "Oldie", "真的很老", "老年人", "Senior"],
				situationDesc: `老了。真的很老。老到可以当祖母了。这自然使${him}成为生态建筑中最有经验的荡妇之一，这本身就是一种令人向往的品质。许多较年轻的奴隶因${his}的年龄而不断嘲笑${him}。`,
				applyDesc: `接受 ${his} 新昵称充满自豪。这种对 ${his} 年龄为 ${him} 准备好让这些年轻荡妇见识一两手。`,
				notApplyDesc: `明白${he}必须尽${his}最大努力，像${he}曾经年少时那样做爱。`,
			});
		} else if (slave.physicalAge > 35) {
			nickMap.set("old", {
				nicknameArray: ["Aged", "Auntie", "姐姐", "Cougar", "拐骗婴儿者", "Jukusei", "Mama", "Mature", "MILF", "Mom", "Momma", "Mommy", "Mother", "Oba-san", "母亲", "Old", "姐姐", "Seasoned"],
				situationDesc: `is older than the average Free Cities slave. It has its downsides; ${he}'s worth less at sale and ${his} 作为妓女的赚钱潜力较低。但另一方面，良好的经验是不可替代的，而且在你的经验中，所有奴隶的内部感觉都惊人地相似，无论年龄如何。然而，一些年轻的奴隶会感到不满 ${him}.`,
				applyDesc: `明白你的认可远非嘲弄，而是把原本的侮辱变成了对优势的提及 ${his} years.`,
				notApplyDesc: `明白${he}必须尽${his}最大努力，像${he}已不再是的青少年那样做爱。`,
			});
		}
		if (isAmputee(slave)) {
			nickMap.set("amp", {
				nicknameArray: ["Amp", "Amputee", "Cocksock", "Cripple", "Dickholster", "Fifi", "Fleshlight", "Fucknugget", "Fucktoy", "Limbless", "Nubs", "Onahole", "抱枕玩偶", "口袋娃娃", "Quadruple", "性玩具", "Stubs", "Stumps", "Stumpy", "Torso"],
				situationDesc: `是个有趣的小性玩具，一个没有四肢的躯干，长着漂亮湿润的洞，无论 ${his} 感受。给一个四肢都被截肢的奴隶起绰号似乎显得有些残忍，但其他奴隶却乐于这么称呼 ${him} 任何能让他们暂时忘掉自己处境的东西。`,
				applyDesc: `从中汲取一丝慰藉 ${his} 绰号，希望接受它意味着你表达了对它的喜爱 ${his} 瘦削的身躯。`,
				notApplyDesc: `明白即使${he}仍有胳膊和腿，${he}也会是个性玩具。`,
			});
		}
		if (getBestVision(slave) === 0) {
			nickMap.set("blind", {
				nicknameArray: ["Amaurotic", "Batty", "Blind", "Blindfold", "Braille", "Cataracts", "Crash", "Darkness", "Deadeye", "Eyeless", "Groping", "Masturbator", "No-Sight", "Oracle", "Sightless", "Stares", "Sunglasses", "Visionless", "白手杖"],
				situationDesc: `是盲的。 ${His} 没神采的眼睛透露出 ${his} 状况。 ${He} 必须去感受 ${his} 处在换工作的间隙，任凭所有人摆布。`,
				applyDesc: `接受${his}的残疾定义了${him}。${He}让${his}睁大双眼，不再害怕别人对自己的议论。`,
				notApplyDesc: `明白${he}被期望像你的其他任何奴隶一样服从、干活和被操，不论${his}的视力。`,
			});
		}
		if (slave.hears <= -2) {
			nickMap.set("deaf", {
				nicknameArray: ["Adder", "Cochlear", "耳背", "Deaf", "Deafened", "Decibel", "耳塞", "Earless", "Earmuffs", "助听器", "听力障碍", "读唇者", "Post", "手语", "完全失聪", "Tinnitus", "Unhearing"],
				situationDesc: `是聋的。${He}时刻留意着命令和指示，${he}听不见，只能任凭所有人摆布。`,
				applyDesc: `接受${his}的残疾定义了${him}。${He}以知道${he}因……这一事实而受到侮辱为荣，${he}听不见任何侮辱。`,
				notApplyDesc: `明白${he}被期望像你的其他任何奴隶一样服从、干活和被操，不论${his}的听力。`,
			});
		}
		if (slave.voice === 0) {
			nickMap.set("mute", {
				nicknameArray: ["Aphasic", "Aphonic", "Dumb", "Gagged", "Muffled", "Mum", "Mute", "Mutie", "Quiet", "手语", "Silenced", "Silent", "Soundless", "Speechless", "Tight-Lipped", "Tongue-Tied", "Tongueless", "Voiceless", "Wordless", "沉默寡言"],
				situationDesc: `是哑巴。${He}笨拙地试图用常常惊慌的手势交流，并且任凭所有人摆布。`,
				applyDesc: `接受${his}的残疾定义了${him}。${He}现在手势没那么慌乱了，既然${his}的沟通问题是众所周知的。`,
				notApplyDesc: `明白${he}被期望像你的其他任何奴隶一样服从、干活和被操，不论${his}的声音。`,
			});
		}
		if (slave.height >= 185) {
			nickMap.set("tall", {
				nicknameArray: ["Alpine", "Amazon", "B-Baller", "Basketballer", "Beanpole", "Beanstalk", "Bigfoot", "Everest", "Giant", "Giantess", "Giraffe", "Jumbo", "Ladder", "Lofty", "Macro", "Mountain", "Redwood", "Skyscraper", "Slim", "Stilts", "Stretch", "Tall", "顶层货架", "Top", "Tower", "Treetop"],
				situationDesc: ` 对于一个 ${girl}. 这使得 ${him} 性格上很方便，因为 ${his} 洞口正好在方便阴茎使用的高度。 ${He} 花费了大量时间 ${his} 性交时微微弯腰，以便 ${himself}从背后带走。`,
				applyDesc: `对...感到相当自豪${his} 令人印象深刻的高度，甚至比之前更甚。 ${He} 决心在性方面和字面意义上都凌驾于其他奴隶之上。`,
				notApplyDesc: `意识到个子高并不会让${him}特别，并明白是${his}的洞造就了${him}，而不是它们有多高。`,
			});
		} else if (slave.height < 150) {
			nickMap.set("short", {
				nicknameArray: ["鸡袜", "Compact", "Dwarf", "小包装", "Funsize", "迷你尺寸", "Micro", "Midget", "Mini", "Miniature", "Napoleon", "Petite", "Pint-Sized", "Pipsqueak", "口袋娃娃", "Pocket-Sized", "Short", "Shortstack", "Shortstuff", "Shorty", "Shrimp", "Shrunk", "小块", "Stumpy", "Stunted", "Tiny", "Undersized", "Waif", "Wee"],
				situationDesc: `离地面相当低。这让...${him} a bit different, sexually; ${he} 更适合几种口交体位，但大多数站立体位都会变成一场看能坚持多久的游戏 ${his}的搭档可以抓住...${him}在适当的高度。`,
				applyDesc: `有点自豪于...${his} 曾经只是令人难堪之源的矮小身材，显然对你来说意义重大。`,
				notApplyDesc: `意识到${he}只需伸得更高一些来弥补${his}的身高，因为你没考虑到它很特别。`,
			});
		}
		if (slave.butt > 5) {
			nickMap.set("butt", {
				nicknameArray: ["Ass", "Backside", "Badonkadonk", "大屁股", "Bootylicious", "Bottom", "Brazilian", "Bumtastic", "Bunda", "Buns", "Butt", "Buttocks", "Caboose", "Callipygian", "Derriere", "Glutes", "Heiny", "Jiggly", "Milkshake", "Moneymaker", "屁股", "Rump", "雷电大腿", "Tuckus", "Tushy", "宽载"],
				situationDesc: `有着巨大的屁股。指出这一点就如同描述天空是蓝色一样显而易见。（尽管对于${his}的性伴侣来说令人印象深刻，因为她们有时难以喘过气来说这些话。）当${he}进入一个房间时，${him}会随之而来。当${he}采取狗式时，${he}的插入程度几乎到了令人不便的地步。其他奴隶对${he}得到的眷顾感到嫉妒，并庆幸自己不必承担这样的负担。`,
				applyDesc: `当然，在这个新绰号出现之前，${his}对自己的巨大屁股感到自豪。但现在，${he}把它当作某种标志接受下来。`,
				notApplyDesc: `接受拥有巨大的屁股并不会使${him}特殊，因为重要的是${his}的洞穴，而不是${his}的臀部。`,
			});
		}

		// Multiple conditions
		if (slave.vagina === 1 && slave.skill.vaginal <= 10) {
			nickMap.set("vaginalWhiner", {
				nicknameArray: ["Crybaby", "傻逼夹子", "贱人婊子", "贱人疼痛", "强奸诱饵", "Shallow", "Squealer", "Struggles", "紧逼", "阴道抱怨者", "Whiner", "Whiny", "Wuss"],
				situationDesc: `阴道紧致，但使用起来没什么技巧。 ${He} 仍会被操，这经常造成痛苦的局面，让 ${him}. ${His}呻吟着${he} takes a big dick earns ${him} 的蔑视 ${his} 同伴奴隶。`,
				applyDesc: `is embarrassed by ${his} 新绰号，并下定决心更努力地解决 ${his} 技能不足。 ${He} 希望 ${he}'很快就会更擅长性事，为了 ${his} 为了自己的缘故。`,
				notApplyDesc: `有点感激你决定保护 ${him} 从其他奴隶对 ${his} 疼痛的小屁股。 ${He} 仍然想提高做爱技巧，为了 ${his} own sake.`,
			});
		}
		if (slave.anus === 1 && slave.skill.anal <= 10) {
			nickMap.set("analWhiner", {
				nicknameArray: ["肛门婊子", "肛门抱怨者", "臀部疼痛", "臀部夹具", "肛交", "Crybaby", "Painal", "Squealer", "Struggles", "紧致臀部", "Whiner", "Whiny", "Wuss"],
				situationDesc: `有一个紧致的肛门，但承受肛交的技巧不怎么样。 ${He} 仍然会被肛交，这会导致 ${him} 极大的肛门疼痛。 ${His} 哭泣着 ${he} 接受一个大阴茎进入 ${his} 紧致的小肛门屁股赚取 ${him} the scorn of ${his} fellow slaves.`,
				applyDesc: `因${his}的新绰号感到尴尬，并下定决心更努力地解决${his}缺乏技能的问题。${He}希望${he}很快就会更擅长肛交，为了${his}自己的缘故。`,
				notApplyDesc: `对你已决定保护${him}免受其他奴隶对${his}那小屁股的嘲笑感到有些感激。${He}仍然想提高肛交技巧，为了${his}自己的缘故。`,
			});
		}
		if (slave.boobs < 500 && slave.butt < 3) {
			if (slave.weight <= 10) {
				nickMap.set("girlish", {
					nicknameArray: ["Ano", "Fashionista", "Girlish", "Girly", "Missie", "Model", "Runway", "Slender", "Slim", "Slip", "Supermodel", "青少年偶像", "Thin", "Tomboy", "Toothpick", "Youthful", "Zero"],
					situationDesc: `拥有修长的体型：${his} 的资产相当保守。自由城市的奴隶社会往往遵循普通男性的欲望，也就是说，许多奴隶发现自己被增强到非常大的比例。对于必须携带如此负担的奴隶来说，对${him}产生怨恨是自然的。`,
					applyDesc: `为${his}那修长的身材感到更加自豪，${he}和之前一样，而且对你并不打算在近期给予${him}大型植入物这一点有了更多证据而感到些许宽慰。`,
					notApplyDesc: `意识到${his}的形态未必是出于某种总体规划，而且你可能会认为改变它是合适的；${he}开始对远程手术感到忧虑。`,
				});
			}
			if (slave.dick > 0) {
				nickMap.set("trap", {
					nicknameArray: ["Androgyne", "Androgynous", "Chai", "Ganymede", "Girldick", "He-She", "Ladyboy", "Otokonoko", "Shemale", "Sissy", "Spurt", "Switch", "Thai", "Trap", "Trappy", "Trick"],
					situationDesc: `是自由之城的性奴，这使得${him}女性。这使得${him}女性，尽管有一些明显的身体问题，例如${he}有着雌雄莫辨的身材，或者${he}有阴茎。这些在阴茎被塞进${his}喉咙或塞进${his}臀部时并不会造成任何实质性的差别，但很难不注意到。`,
					applyDesc: `接受${he}的一件小小的人妖财产。`,
					notApplyDesc: `会为${his}最好充当一个乖巧的小性奴，而不明确提及如何${he}'组合起来的，或者${he}'ll被惩罚。`,
				});
			}
		}
		if (slave.anus > 2 || slave.vagina > 2) {
			nickMap.set("loose", {
				nicknameArray: ["Accommodating", "被吹胀", "Gaping", "Hallway", "Loose", "Loosey Goosey", "Noisy", "Open", "Overused", "Promiscuous", "Relaxed", "Roomy", "Sinkhole", "尺寸女王", "Slit", "Sloppy", "Spacious", "Used", "Welcoming", "Whorish", "外接手", "Wideopen"],
				situationDesc: `已经接过很多鸡巴。足够多的鸡巴让${his}过度使用的孔洞确实显出了磨损的痕迹。${He}能毫无怨言地吞下最大的鸡巴。`,
				applyDesc: `为${his}的里程数感到骄傲，现在你曾容忍将它添加到你的名字中。每一个${he}'的被插入，${he}'的被插入都是在你的命令下。`,
				notApplyDesc: `意识到${he}并不是因为${he}已经被操得太多了而变得特别，明白${he}必须去操${his}，不管有多松，最好还是像初尝人事的少女那样去操${he}。`,
			});
		}
		if (implanted) {
			nickMap.set("implants", {
				nicknameArray: ["Balloons", "被炸毁", "爆炸娃娃", "Bolted-On", "Enhanced", "Expanded", "Fake", "Implanted", "Implants", "Plastic", "Plastique", "Silicone"],
				situationDesc: `胸部植入了假体。它们太大了，很明显是假的，而其中的含义很清楚：${He}是个塑料骚货，其他奴隶从不厌倦地让${him}知道这一点。`,
				applyDesc: `接受这种隐含的嘲弄，知道${his}那无脑性感女郎般的身体正是吸引${his} ${getWrittenTitle(slave)}的地方。`,
				notApplyDesc: `很高兴能被保护起来，免受其他奴隶的欺负'对${his}植入物的嘲笑，尽管${he}也有一点点难过，${he}不能把它们当作一种商标。`,
			});
		}
		if (bimboScore(slave) >= 6) {
			nickMap.set("bimbo", {
				nicknameArray: ["Airhead", "Barbie", "Bimbette", "Bimbo", "Bimboesque", "Bimbofied", "被炸毁", "爆炸娃娃", "脑残", "Broad", "Doxy", "Fake", "Floozie", "玩物", "Fuckmeat", "Plastic", "Plastique", "性娃娃", "Silicone", "Tootsie"],
				situationDesc: `is ${implanted ? `full of implants, and ` : ``}stupid beyond stupid. ${implanted ? `It's obvious ${he}'是假的，而${his}的愚蠢更证实了这一点：${He}'s a bimbo slut, and the` : `这`} 其他奴隶从不厌其烦地嘲笑${him}，尽管${he}并没有注意到这一点。`,
				applyDesc: `没注意到其中的嘲弄，只注意到 ${he} 现在有了一个可爱的小绰号。`,
				notApplyDesc: `如果${he}能将其视为保护，或者足够聪明地注意到这一点，就会感激这种免于其他奴隶嘲弄的保护。`,
			});
		}
		if (slave.intelligence + slave.intelligenceImplant < -50) {
			nickMap.set("stupid", {
				nicknameArray: ["脑残", "Cretin", "Dropout", "Dumb", "Dumbass", "Dummy", "Idiot", "智力低下", "Nimrod", "Retard", "Retarded", "短途巴士", "全部F等级", "Stupid"],
				situationDesc: `说白了，就是个没受过教育的蠢货。许多奴隶都有点笨，这让他们更容易被驯服，但${he}简直是蠢得登峰造极，还把奖杯扔进了垃圾桶。其他一些更聪明的奴隶觉得拿这事取笑${him}很合适。`,
				applyDesc: `愉快地接受这种嘲弄，仿佛${he}并未认出它的本质。`,
				notApplyDesc: `如果${he}能将其视为保护，或者足够聪明地注意到这一点，就会感激这种免于其他奴隶嘲弄的保护。`,
			});
		} else if (slave.intelligence + slave.intelligenceImplant > 50) {
			nickMap.set("smart", {
				nicknameArray: ["Brainiac", "Bright", "Clever", "Einstein", "Geek", "Genius", "Graduate", "荣誉榜", "Nerd", "Poindexter", "Prodigy", "Professor", "Smart", "Smartass", "Smarty", "全部A等级", "Whiz"],
				situationDesc: `特别聪明。相当数量的优质奴隶都很聪明，但 ${he} 尤其如此，而且表现得显而易见。${He} 学习技能更快，履行 ${his} 职责更出色，若被允许还能进行有智识的交谈。其他奴隶认为这足以嘲笑 ${him}。`,
				applyDesc: `为${his}的智慧感到自豪，也很高兴你把它变成了${his}身份的一部分。`,
				notApplyDesc: `接受${his}的智力仅有些许趣味。`,
			});
			if (slave.energy > 95) {
				nickMap.set("smartslut", {
					nicknameArray: ["性知识百科", "屁股书", "范妮霍尔博士", "变态教授", "聪明的妓女", "书呆子荡妇", "极客的肛门", "性爱天才", "荣誉榜妓女", "性爱学术", "全A荡妇", "性爱智者", "知识荡妇", "卖淫学者", "荡妇弟子"],
					situationDesc: `既聪明又淫荡。${His}异常高的智力和情欲使${him}对${his}性奴役的变态本质格外好奇。当${he}不忙于满足他人的性需求时，${he}会利用${his}空闲时间学习和探索${his}身体，并发现了许多巧妙而富有想象力的方法来满足他人的变态欲望。其他奴隶取笑${him}，因为${his}对性奴役有着不同寻常的学术化态度。`,
					applyDesc: `很喜欢这个新昵称，也很高兴你认为${his}的身心应当用来满足她所侍奉之人的欲望。`,
					notApplyDesc: `承认${his}的智识与情欲只引起些许兴趣。`,
				});
			}
		}
		if (slave.fetishKnown === 1 && slave.fetishStrength > 60) {
			switch (slave.fetish) {
				case "buttslut":
					if (slave.anus > 0) {
						nickMap.set("buttslut", {
							nicknameArray: ["肛交成瘾者", "Anal", "屁股阴道", "Assgasm", "后门", "气球结", "Bum-Love", "Butthole", "Buttslut", "Cornhole", "Greek", "后门入口", "Rosebud", "臀部泵", "Second Pussy", "Sodomite", "Sodomy", "Sphincter", "Swedish"],
							situationDesc: `喜欢后庭被插入，而${his}在性方面的喜好毫不掩饰。${He}是一名性奴，无论怎样被对待都照单全收，但真正的享受很难伪装，当${he}弯下腰被操后庭时，${he}有多享受是再明显不过的。${His}典型的挑逗方式是弯下腰，伸手掰开${his}臀部，再交替收紧和放松${his}括约肌，让${his}肛门一开一合地抛媚眼。`,
							applyDesc: `明白无论${his}的奴隶生涯还剩什么，${his}的奴隶直肠都得塞满不少阴茎。`,
							notApplyDesc: `明白${he}只能接受${he}能得到的那种肛交。`,
						});
					} else {
						nickMap.set("臀部玩具", {
							nicknameArray: ["Assplay", "后门", "Backside", "Behind", "黑吻", "Booty", "臀部玩具", "Buttcrack", "Butthole", "Buttjob", "Cheeky", "Hotdog", "绕到后面", "屁股", "舔肛", "臀部烧烤", "Spanky", "Sphincter", "Stinky Pinky", "沙拉乱扔"],
							situationDesc: `喜欢${his}屁股受到百般关注，尽管${he}从未做过肛交。${He}是一名性奴，无论怎样被对待都照单全收，但真正的享受很难伪装，当客人粗暴地揉捏${his}臀部时，${he}有多享受是再明显不过的。${His}典型的勾引方式是‘不小心’让${his}客户的阴茎像热狗一样夹在${his}两瓣屁股之间。`,
							applyDesc: `知道无论${his}的奴隶生活还会怎样，都离不开对${his}臀部越来越多的关注。`,
							notApplyDesc: `${he}明白，${he}在臀部玩法上能得到什么就只能接受什么。`,
						});
					}
					break;
				case "cumslut":
					nickMap.set("cumslut", {
						nicknameArray: ["Bukkake", "Cocksucker", "粪便垃圾桶", "Cum", "Cumfiend", "Cumslut", "深喉", "Dicksuck", "Facepussy", "Fellatio", "Gobbler", "Gokkun", "Guzzler", "Hoover", "唇部服务", "肉熏制器", "无干呕反射", "珍珠项链", "杆烟者", "Receptacle", "精液恶魔", "Succubus", "Sucker", "Swallows", "第三只猫", "咽喉肉", "Throatclit", "Vacuum", "Vampire"],
						situationDesc: `非常喜爱${him}的精液。大多数奴隶在跪着面对一连串的第二或第三根阴茎时，都得努力表现出热情。而${He}则不同，她对精液有着如此强烈的癖好，以至于${he}经常会在允许的情况下，从其他奴隶的洞穴中吸出精液。`,
						applyDesc: `知道只要${he}是你的奴隶，${he}就能得到${he}所需的东西。`,
						notApplyDesc: `明白精液是一种奢侈品，${he}将不得不细细品味自然到来的${his}。`,
					});
					break;
				case "humiliation":
					nickMap.set("humiliation", {
						nicknameArray: ["求关注狂", "展示模特", "Exhibitionist", "Flasher", "Flaunter", "Humiliated", "Humiliation", "Nudist", "Pornstar", "公共展示", "Rape", "Rapebait", "Shameless", "Showboat", "Showgirl", "Showoff"],
						situationDesc: `喜欢炫耀。其他奴隶会脸红、感到尴尬并希望遮住自己，而${he}则会脸红、感到兴奋并享受被注视。大多数其他奴隶都嫉妒${his}的偏好。很少有奴隶天生喜欢在公共场合被性交，而${he}却能从中获得快感。`,
						applyDesc: `接受了${his}这个新昵称，甚至都不假装不喜欢。${He}骄傲地在光天化日之下做爱，而${he}也想让所有人都知道。在光天化日之下，去fuck${him}。`,
						notApplyDesc: `明白 ${he} 首先是个性奴，必须像 ${he} 在公众场合做爱一样，在私下里进行性行为。`,
					});
					break;
				case "submissive":
					nickMap.set("submissive", {
						nicknameArray: ["Acquiescent", "Bootlicker", "Bottom", "Clinger", "Doormat", "脸朝下", "Follower", "Fuckee", "Gimp", "Humble", "低阶层", "Meek", "Rapebait", "Secondary", "Servant", "Spineless", "Sub", "Submissive"],
						situationDesc: `热爱性顺从。无论${he}在做什么，${he}都喜欢处在下位。${He}宁愿被操嘴也不愿口交，宁愿被阴茎插入也不愿骑上去。有些奴隶看不起${his}甘愿让${himself}把自己摆到比别人更低的位置，而有些则羡慕${his}能享受那些他们必须努力忍受的事情。`,
						applyDesc: `假装乖巧地接受 ${his} 的新绰号，但私下里为 ${his} 的顺从天性得到认可而高兴。`,
						notApplyDesc: `明白作为顺从的性奴隶并不会让 ${him} 变得特殊。所有性奴隶都必须服从。`,
					});
			}
		}
		if (slave.counter.oral + slave.counter.vaginal + slave.counter.anal > 500) {
			nickMap.set("veteran", {
				nicknameArray: ["粪便垃圾桶", "Cumdump", "Dirty", "Easy", "Experienced", "高里程", "Libertine", "Loose", "Overused", "公众最爱", "Skank", "Slut", "Tired-Out", "Used", "Vet", "Veteran", "村庄自行车", "妓女女王", "Whore", "Worn"],
				situationDesc: `已经跟随你一段时间了，${he}被操了很多次。许多周里成百上千次。尽管${he}已尽${his}最大努力，有时很明显，几乎没有什么还能让${him}感到意外。${He}忘记的性经验，比你的许多其他奴隶记得的还要多。`,
				applyDesc: `知道你已经注意到了${his}所有辛勤的劳动。日复一日地被强奸比挖沟渠还要困难，而${he}是个经验丰富的挖沟工。`,
				notApplyDesc: `明白即使 ${he} 被糟蹋得这么惨，${he} 也只是肉；${he} 并不特别。`,
			});
			if (slave.intelligence + slave.intelligenceImplant > 50) {
				nickMap.set("smartveteran", {
					nicknameArray: ["Cumdump 图书馆", "Cumbucket 字典", "Whore-Pussy 博士", "Loosepussy 教授", "极客式喷射", "书呆子的精液堆积处", "咕噜咕噜的书呆子", "公共乳头书", "学术性肛交", "全A精桶", "资深性学弟子", "精量杯", "放荡智者"],
					situationDesc: `已经跟随你一段时间了，${he}在几周内被操了数百次。${He}把每一次性接触都当作学术挑战。通过研究和实验${his}身体的解剖结构，${he}对如何满足他人的性欲有了更深的理解。其他奴隶嘲笑${him}，因为${his}对性奴役采取了异常学术化的态度。`,
					applyDesc: `很高兴你注意到了${his}在了解肉体欢愉方面的努力。${He}认识到，扩展${his}知识的最佳方式是通过体验，${his}的心灵和身体是获取大量性经验的完美工具。`,
					notApplyDesc: `明白尽管${his}有智慧和性经验，${he}并不特别。`,
				});
			}
		}
		if ((App.Medicine.fleshSize(slave, 'boobs') * slave.lactation) > 1000) {
			nickMap.set("cow", {
				nicknameArray: ["Beefcake", "Bessie", "Bovine", "Cheesehead", "Cow", "Cowbell", "Creamy", "乳制品女王", "Heifer", "Holstein", "巨乳", "乳汁罐", "牛奶工厂", "牛奶喷泉", "Milkmaid", "丰满的乳房", "Milky", "Moo", "Udders"],
				situationDesc: `是一头好牲畜。${His}的身体高效地将你的生态城生产的廉价奴隶营养品转化为永不枯竭的浓郁乳汁之河。`,
				applyDesc: `知道 ${his} 的未来将涉及许多小时，由挤奶机轻轻牵拉 ${his} 的乳头。`,
				notApplyDesc: `明白 ${he} 必须继续做一个好的挤奶奴隶，但这样的职责并不一定定义 ${him}。`,
			});
		}
		if (slave.skill.oral <= 30 && slave.skill.anal <= 30) {
			nickMap.set("novice", {
				nicknameArray: ["Beginner", "Calamity", "Clumsy", "第一天", "新鲜肉", "Fresh", "Freshman", "Fumbles", "Guppy", "Inexperienced", "Innocent", "新来的", "Newbie", "Novice", "Rookie", "Slippery", "Sorry", "Tyro"],
				situationDesc: `${his} 已经尽力了；${he} 真的很努力。但 ${he} 还没有掌握那些更有经验的性奴隶视为理所当然的技巧。虽然这可能令人恼火，有时甚至痛苦，但偶尔也会成为闹剧式喜剧的来源。`,
				applyDesc: `有一个持续的提醒：无论 ${he} 成为多么熟练的名妓，${his} 的一些最精彩事迹都会在 ${his} 余下的服务生涯中被当作趣闻讲述。`,
				notApplyDesc: `明白重要的不是 ${he} 昨天做了什么，或者他们有多喜欢，而是 ${he} 今天做了什么，以及他们有多喜欢。`,
			});
		}
		if (slave.skill.penetrative > 95 && canPenetrate(slave)) {
			nickMap.set("gigolo", {
				nicknameArray: ["Casanova", "Gigolo", "Lothario", "Stallion", "Stud"],
				situationDesc: `知道如何好好利用${his}个阴茎。男人不欣赏竞争，大多数女人宁愿不被奴隶强奸，但这仍然是一项技能。`,
				applyDesc: `以${his} 新昵称为荣，并感谢被允许继续使用 ${his} cock; ${he} 清楚你随时都能轻易离开 ${him} 无能为力 ${he} 跨越你。`,
				notApplyDesc: `明白尽管${his}的技能可能有价值，但他们并不特殊。经过适当训练，任何人都能取代${his}的位置。`,
			});
		}
		if (slave.breedingMark === 1 && V.propOutcome === 1 && FutureSocieties.isActive('FSRestart')) {
			nickMap.set("mark", {
				nicknameArray: ["屁股亲吻者", "Breeder", "Chosen", "Conceited", "Connections", "精英繁殖者", "Elite", "Elitist", "Eugenicist", "Favors", "高高在上", "Lucky", "Mark", "Marked", "Nepotist", "Pedigree", "Privileged", "Special"],
				situationDesc: `是一名精英繁育者。${He}已被永久标记为社会之子的母亲。如果${he}目前没有孕育生命，${he}很快也会。不过，${he}还获得了与未来几代天赋儿童之母相称的特殊待遇。`,
				applyDesc: `以${his}的新绰号以及它体现出的${him}与${his}生父之间的纽带为荣。不过，${He}必须确保这不会让${his}冲昏头脑。`,
				notApplyDesc: `明白 ${he} 应该像你其他奴隶一样服从并被虐待，不管 ${his} 作为繁殖者的身份。`,
			});
		}
		if (slave.bellyPreg >= 100 && slave.pregKnown === 1) {
			nickMap.set("preg", {
				nicknameArray: ["Breeder", "繁殖母狗", "繁殖奶牛", "繁殖母马", "繁殖母猪", "繁殖种畜", "Broodmother", "Expecting", "Fertile", "Impregnated", "意外怀孕", "Mare", "Mommy", "Mother", "Ninpuchan", "Preg", "Preggers"],
				situationDesc: `是一名繁殖奴隶。${His} 的肚子似乎每天都在增长，这是 ${he} 怀孕的不可避免的证据。大多数男性更喜欢没有怀孕肚子的奴隶，但那些喜欢这种状态的人则非常喜爱 ${him}。${He} 在奴隶文化中占据着一个奇怪的位置，既被渴望又被憎恶，既充满希望又充满恐惧。`,
				applyDesc: `从${his}因${his}这个绰号而生出的新希望中得到些许慰藉，希望${he}能被允许完成${his}的孕期；同时，又因${his}怀疑生孩子就是${his}的全部未来而感到些许恐惧。`,
				notApplyDesc: `明白 ${he} 被期望像你其他奴隶一样服从、工作和被操，不管 ${his} 是否怀孕。`,
			});
			if ((slave.ovaries === 1 && slave.vagina === 0) || (slave.mpreg === 1 && slave.anus === 0)) {
				nickMap.set("处女怀孕", {
					nicknameArray: ["Aeiparthenos", "Almah", "Annunciated", "安普希尔女男爵", "Chimalman", "Dughdova", "Ever-Virgin", "Immaculate", "Miracle", "Miraculous", "Parthenogenetic", "雷娅·西尔维亚", "Sofonim", "圣母玛利亚"],
					situationDesc: `怀孕了，但这并不是${him}特别之处。${He}仍然有着完整的处女膜，这对于一个在母性方面是${girl}的人来说完全出乎意料。${him}周围充斥着谣言和迷信。`,
					applyDesc: `从${his}在${his}绰号中看到的新希望里得到些许慰藉，希望${he}能被允许完成${his}不寻常的孕期，同时对于分娩时等待着${him}的一切感到些许忐忑。`,
					notApplyDesc: `既恐惧又期盼着${he}失去${his}童贞、沦为又一个怀孕奴隶的那一天。`,
				});
			}
		}

		if (slave.bellyPreg >= 30000 && slave.boobs >= 5000 && slave.butt > 5 && slave.hips >= 2 && slave.weight < 100) {
			nickMap.set("fertilityGoddess", {
				get nicknameArray() {
					switch (slave.nationality) {
						case "Ancient Chinese Revivalist":
						case "Chinese":
							return ["九天玄女"];
						case "Ancient Egyptian Revivalist":
						case "Egyptian":
							return ["Bastet", "Hathor", "Heqet", "Isis", "Meskhenet", "Min", "Qetesh", "Taweret", "Tefnut"];
						case "Arabian Revivalist":
							return ["Al-Lat", "Al-Uzza"];
						case "Armenian":
							return ["Anahit"];
						case "Aztec Revivalist":
							return ["Xochiquetzal"];
						case "Cambodian":
						case "Laotian":
						case "Vietnamese":
							return ["Sowathara"];
						case "Edo Revivalist":
						case "Japanese":
							return ["伊那里·大神", "Kisshōten"];
						case "Estonian":
						case "Finnish":
							return ["Rauni"];
						case "Ghanan":
							return ["阿萨塞雅"];
						case "Indian":
							return ["Aditi", "Bhūmi", "Manasa", "Parvati", "Sinivali"];
						case "Indonesian":
							return ["德维·斯里"];
						case "Irish":
							return ["Brigid"];
						case "Latvian":
						case "Lithuanian":
							return ["Laima", "Saulė"];
						case "Nigerian":
							return ["Ala"];
						case "Roman Revivalist":
							return ["Epona", "Fecunditas", "Terra", "Venus"];
						default:
							if (slave.race === "white") {
								return ["Aphrodite", "Ceres", "Demeter", "Freyja", "Gaia", "Venus"];
							} else if (slave.race === "pacific islander") {
								return ["Haumea", "Nuakea"];
							} else if (slave.race === "catgirl") {
								return ["Juno", "Cybele"];
							} else if (slave.race === "amerindian") {
								return ["Atahensic", "汉赫皮·威"];
							} else if (slave.race === "black") {
								return ["Ala", "阿萨塞雅"];
							} else {
								return ["Gaia", "Venus"];
							}
					}
				},
				situationDesc: `活脱脱是生育偶像的化身。凭着${his}宽阔的臀部、丰满的胸脯和肥沃的腹部，${he}名副其实。`,
				applyDesc: `为${his}光彩照人的身姿而自豪，并希望${he}能因拥有它而被当作女神对待。`,
				notApplyDesc: `接受了${his}的母性曲线只是性奴隶的标志，而非女神的标志。`,
			});
		}
		if (slave.prostate > 2 && slave.dick === 0 && slave.vagina > -1) {
			nickMap.set("superSquirter", {
				nicknameArray: ["Baby", "Bedwetter", "Deluge", "洪水预警", "Fountain", "Geyser", "Girlcum", "Gusher", "需要尿布", "内裤湿透者", "Squirter", "超级吸水器", "超级喷水器", "Swim-Ready", "水上乐园", "Wet"],
				situationDesc: `每当${he}高潮时，都会把${himself}和${his}的伴侣完全浸湿。${him}的每次高潮都会从${his}的小穴中释放出一股如瀑布般的爱液。`,
				applyDesc: `为${he}分泌的爱液量感到自豪，尽管当${he}穿着${his}的衣服高潮时，看起来就像${he}尿在了${himself}身上一样。`,
				notApplyDesc: `明白${he}必须学会控制${himself}，不再弄湿${his}的伴侣、衣服和床。`,
			});
		}
		if (slave.labia > 1 && slave.vagina > -1) {
			nickMap.set("labia", {
				nicknameArray: ["Beefy", "Blooming", "Curtains", "范妮翻飞", "Flaps", "Flower", "Folds", "Labes", "Labia", "Lips", "闭嘴", "Meatflaps", "Petals", "Pussylips", "烤牛肉", "Roastie", "Vulva", "巫师袖"],
				situationDesc: `有着漂亮的大阴唇，比大多数女孩的都要大。当${he}兴奋时，它们会向全世界宣告${his}的状态，充满着欲望。其他奴隶无法忽视，纷纷嘲笑${his}那独特的部位。`,
				applyDesc: `开始真正把${his}阴户的外观视为一种标志。${He}比以前的${he}更为此感到自豪，${he}也更享受性爱了，尤其当${he}能感受到另一个奴隶轻轻啃咬${his}迷人的褶皱时，更是十分欣赏。`,
				notApplyDesc: `接受 ${his} 阴道最重要的部分是温暖、湿润的内部，而不是慷慨的外部。`,
			});
		}
		if (slave.boobs > 500 && slave.butt > 3 && slave.dick > 0) {
			nickMap.set("trans", {
				nicknameArray: ["哭泣游戏", "Deception", "Drag", "性别转换", "Girly", "Kathoey", "Ladyboy", "双腿交叉", "Missie", "Queen", "Shemale", "Surprise", "T-Girl", "Tranny", "Trans", "Transgender", "Trap", "Trick"],
				situationDesc: `${he} 也许曾一度看起来像个娘娘腔或伪娘，但现在不再如此。${He} 拥有曲线和容貌，只要 ${he} 穿上能遮住 ${his} 鸡巴的衣服，就会被误认为是天生的女人，这种能力有各种有趣的用途。当然，嘲弄总是盯着不寻常之处，你的一些其他奴隶甚至羡慕 ${his} 的装备。`,
				applyDesc: `相信你认可 ${him} 如今 ${he} 的模样，并且 ${he} 可以把 ${his} 的阴茎当作资产。`,
				notApplyDesc: `明白 ${he} 必须尽 ${his} 最大努力像一个自然的女性 ${he} 一样进行性交。`,
			});
		}
		if (slave.dick > 0 && slave.balls === 0) {
			nickMap.set("gelding", {
				nicknameArray: ["Altered", "Ball-Less", "Castrated", "Clipped", "Cut", "Desexed", "Emasculate", "Empty", "Eunuch", "Fixed", "Gelded", "Gelding", "Limp", "Neutered", "Nipped", "Nutless", "Sackless", "Soft", "Spayed", "Sterile", "Sterilized", "Unman"],
				situationDesc: `是自由城市的性奴隶，这使 ${him} 成为女孩。由于 ${his} 的睾丸已被切除，${him} 更容易接受这一点。睾酮的缺乏使 ${him} 温顺，并更接受 ${his} 作为硬鸡巴容器的恰当角色。自然，其他奴隶已经注意到了。`,
				applyDesc: `自然曾把 ${his} 自己的阉割视为令人厌恶和恐惧的事情。不过现在，${he} 开始认为 ${himself} 正恰如其分地充当被阉割的奴隶。`,
				notApplyDesc: `意识到将${him}从${he}过去的样子变成${he}现在的样子，并没有让${him}变得特别。`,
			});
		}
		if (slave.vagina === -1 && slave.dick === 0 && slave.balls === 0) {
			nickMap.set("null", {
				nicknameArray: ["Agender", "Androgynous", "Angelic", "Asexual", "芭比娃娃", "Censored", "Cherub", "Devoid", "Featureless", "Genderless", "Groinless", "Hole-Less", "Mannequin", "Mutilated", "Netherless", "Nondescript", "Null", "Sewn", "Sexless", "Smooth", "柔软的下体", "Two-Hole", "Uniform", "Unproductive"],
				situationDesc: `既没有阴茎也没有阴道; ${he} 是一个无性人，身上只有柔软的皮肤 ${his} 腋下。自从 ${he} 是一名自由之城的性奴隶，这会让 ${him}女性，尽管具有两性特征的 ${his} 生殖器。这有时会让人 ${his} 生活更加艰难，因为这只会让更多人注意到可获取的 ${his}嘴或屁股。`,
				applyDesc: `在${his}的生殖器化妆上找到了一些病态的自豪感，这种化妆颠覆了传统的性别观念。`,
				notApplyDesc: `会尽 ${his} 最大努力去满足性奴隶的要求，尽管缺乏生殖器带来的困扰。`,
			});
		}
		return nickMap;
	}
};
