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
				new App.Events.Result("Encourage use of the nickname", encourage),
				new App.Events.Result("不赞成，但鼓励其他奴隶想出更好的绰号", () => {
					seed = Array.from(qualifiedNicknames.keys()).random();
					jQuery(intro).empty().append(introPassage());
					return ``;
				}),
				new App.Events.Result("Put a stop to it", () => {
					disableCheats();
					return `一旦你表明对此事的意愿, ${slave.slaveName} is referred to as ${slave.slaveName} again. ${slave.slaveName} ${notApplyDesc}`;
				}),
				new App.Events.Result("No nicknames, now or ever", () => {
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
					App.UI.DOM.appendNewElement("span", el, `Select a category of nicknames `);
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
				r.push(`无论 ${slave.slaveName}'s feelings about being called ${nickname} were, ${he} knows they're moot`);
				if (!canHear(slave)) {
					r.push(`when ${he} learns that you also`);
				} else {
					r.push(`the first time ${he} hears you`);
				}
				r.push(`refer to ${him} that way. <span class="hotpink">${He} 对你变得更加顺从了。</span> ${slave.slaveName} ${applyDesc}`);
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
								return ["Afghan", "Afghani", "Avagana", "Bactrian", "Bagram", "Chai Girl", "Herat", "Kabul", "Kandahar", "Pashtun", "Peshawar", "Poppy", "Rubab", "Taliban"];
							case "Albanian":
								return ["Albani", "Albanian", "Albanoi", "Durrës", "Eagle Child", "Hoxha", "Mother Albania", "Qemali", "Sejdia", "Shiptar", "Skanderbeg", "Tirana", "Understanding", "White Hills"];
							case "Algerian":
								return ["Algerian", "Algiers", "Casbah", "Corsair", "Daughter of Māzġānna", "Djamila", "Harki", "Hassiba", "Oran", "Pied-Noir", "Sanhaja", "Zhora"];
							case "American":
								return ["American", "Amerifat", "Apple Pie", "Atlanta", "Bald Eagle", "Baseball", "Boston", "Burger", "California", "Chicago", "Colonist", "Columbia", "Cowgirl", "Dallas", "Detroit", "Great Satan", "Gun Nut", "Hollywood", "Houston", "Lady Liberty", "Las Vegas", "Lone Star", "Los Angeles", "Miami", "Murica", "New York", "Philadelphia", "Plymouth", "San Francisco", "Seattle", "Septic", "Stars & Stripes", "Trump", "U.S.A.", "Ugly", "Uncle Sam", "United Statesian", "US American", "Usonian", "Washington", "Yank", "Yankee"];
							case "Andorran":
								return ["Andor", "Andorran", "Catalan", "Forester", "Hell Valley", "La Vella", "Les Escaldes", "Pyrenees", "Scrub", "Ski Trip", "Skossyreff", "Urgell"];
							case "Angolan":
								return ["Angolan", "Baixa de Cassanje", "Cabinda", "Conqueror", "Huambo", "Luanda", "Matamba", "Ndongo", "Ngola", "Nzinga"];
							case "Antiguan":
								return ["All Saints", "Ancient", "Antiguan", "Barbuda", "Barbudan", "Barbudian", "Bearded", "Fig Tree", "Leeward", "Redonda", "Seville", "St. John's", "Virgin of the Old Cathedral", "Whitewood"];
							case "Argentinian":
								return ["Argentine", "Argentinean", "Argentinian", "Blanca", "Buenos Aires", "Córdoba", "Evita", "Gaucha", "Macri", "Malvinas", "Patagonia", "Perón", "Silver River", "Silvery"];
							case "Armenian":
								return ["Apricot", "Aram", "Armenian", "Armo", "Assembler", "Duduk", "Gyumri", "Hachik", "Hayastan", "Khorovats", "Minni Mountain", "Mother Armenia", "Rabiz", "Urmani", "Yerevan"];
							case "Aruban":
								return ["Aloe Vera", "Aruban", "Caquetio", "Croes", "Djucu", "Giant", "Golden", "Oranjestad", "Papiamento", "Shell", "Sint Nicolaas", "Well-Placed"];
							case "Australian":
								return ["Abo", "Adelaide", "Aussie", "Australian", "Bogan", "Brisbane", "Bunyip", "Canberra", "Convict", "Crikey", "Didgeridoo", "Dingo", "Down Under", "Emu", "G'Day", "Gold Coast", "Incognita", "Kangaroo", "Mad", "Melbourne", "New Holland", "Oz", "Perth", "Sheila", "Skip", "Skippy", "Southern Land", "Sydney"];
							case "Austrian":
								return ["Anschluss", "Austrian", "Bavarian", "Bundesadler", "Eastern Realm", "Fritzl", "Fut", "Graz", "Innsbruck", "Linz", "Maria", "Österreich", "Sharp Mountain", "Vienna", "Wiener", "Willendorf"];
							case "Azerbaijani":
								return ["Arran", "Atropatene", "Azerbaijani", "Azerbaijanian", "Azeri", "Baku", "Balaban", "Black January", "Caucasian Albania", "Ganja", "Holy Fire", "Musavat", "Shirvan", "Transcaucasia"];
							case "Bahamian":
								return ["Bahama Mama", "Bahamian", "Big Upper Middle", "Bimini", "Castaway", "Columbus", "Creole", "Freeport", "Low Tide", "Lucayan", "Nassau", "New Providence", "Shallow Seas", "Southern Cross", "Symonette", "Windsor"];
							case "Bahraini":
								return ["Al-Hasa", "Arad", "Awal", "Bahraini", "Bahri", "Dilmun", "Manama", "Nestorian", "Pearl", "Qarmatian", "Riffa", "Two Seas", "Tylos", "Zubarah"];
							case "Bangladeshi":
								return ["Bangamata", "Bangla", "Bangladeshi", "Bengal", "Bengalese", "Bengali", "Bengi", "Bengullie", "Bennie", "Bhang", "Bhibhi", "Bhola", "Chittagong", "Deshi", "Dhaka", "Dotara", "East Pakistan", "Jackfruit", "Joy Bangla", "Mujibnagar", "Sweatshop", "Tiger", "Vanga"];
							case "Barbadian":
								return ["Bajan", "Barbadian", "Bim", "Bimshire", "Bridgetown", "Fig Tree", "Flying Fish", "Little England", "Speightstown", "Sugar Cane", "The Rock"];
							case "Belarusian":
								return ["Belarusian", "Bulbash", "Draniki", "Homel", "Homyel", "Lukashenko", "Mahilyow", "Minsk", "Ruthenia", "Shlyukha", "Šliucha", "Stalker", "White Russian"];
							case "Belgian":
								return ["Angry Bulge", "Antwerp", "Belgae", "Belgian", "Belgica", "Brussels", "Dazzling", "Liège", "Muette de Portici", "Sprout", "Straatmeid", "Truttemie", "Waffles"];
							case "Belizean":
								return ["Beacon", "Belizean", "Belmopan", "British Honduras", "Great Blue Hole", "Muddy-Watered", "Punta", "San Ignacio", "Shady", "Wallace"];
							case "Beninese":
								return ["Abomey-Calavi", "Abomey", "Ahosi", "Balleland", "Beninese", "Beninois", "Bight", "Borgu", "Cotonou", "Dahomey", "Mino", "Porto-Novo", "Tribal", "Ubinu", "Vexation"];
							case "Bermudian":
								return ["Bermuda Triangle", "Bermudan", "Bermúdez", "Bermudian", "Devil", "Hamilton", "Onion", "Portuguese Rock", "Sea Venture", "St. George's", "Wild Hog"];
							case "Bhutanese":
								return ["Bhutanese", "Boutan", "Butt", "Dragon Queen", "Druk", "End of Tibet", "Gangkhar Puensum", "Happiness Report", "Highlander", "Phuntsholing", "Punakha", "Takin", "Thimphu", "Thunder Dragon"];
							case "Bissau-Guinean":
								return ["Bafatá", "Bissau-Guinean", "Bissau", "Bissorã", "Boe", "Bolama", "Cabral", "Cacheu", "Gabu", "Gabú", "Kaabu", "Kansala", "Kriol", "Portuguese Guinea", "Slave Coast"];
							case "Bolivian":
								return ["Bolívar", "Bolivian", "Charango", "Charcas", "Chuquisaca", "El Alto", "La Paz", "Potosí", "Santa Cruz", "Sucre", "Titicaca", "Upper Peru"];
							case "Bosnian":
								return ["Ban Kulin", "Banja Luka", "Bosniak", "Bosnian", "Boundary", "Brčko", "Duke's Land", "Herzegovina", "Herzegovinian", "Izetbegović", "Princip", "Running Water", "Sarajevo", "Srebrenica", "Stećak", "Tvrtko"];
							case "Brazilian":
								return ["7-1", "Amazon", "Bauru", "Belo Horizonte", "Bracile", "Brasília", "Brazilian", "Brazilwood", "Bunda", "Carmen Miranda", "Carnival", "Dago", "Efígie da República", "Favelada", "Holy Cross", "Hue", "Ipanema", "Monkey", "Palm Tree", "Pindorama", "Ragamuffin", "Red-Wood", "Rio de Janeiro", "São Paulo", "True Cross", "Zika"];
							case "British":
								return ["Albion", "Angle", "Big Ben", "Birmingham", "Brexit", "Brigid", "Bristol", "Brit", "Britannia", "Britbong", "British", "Briton", "Bulldog", "Chav", "English", "Fish'n'Chips", "Gov'nor", "Jane Bull", "Leeds", "Limey", "Liverpool", "London", "Manchester", "Northern Irish", "Old Fox", "Pikey", "Pommie", "Rosbif", "Round Table", "Scottish", "Scrubber", "Slag", "Slapper", "Welsh", "White Cliffs"];
							case "Bruneian":
								return ["Abode of Peace", "Bandar Seri Begawan", "Barunah", "Bolkiah", "Brunei Beauty", "Bruneian", "Camphor", "Chinese Widow", "Cockfight", "Jerudong", "Kinabalu", "Kuala Belait", "Limbang", "Seafarer", "Sultan", "White Rajah"];
							case "Bulgarian":
								return ["Bulgar", "Bulgarian", "Disordered", "Five Arrows", "Gaida", "Karanovo", "Kubrat", "Mother Bulgaria", "Nikopol", "Pliska", "Plovdiv", "Sofia", "Split Off", "Varna", "Zhivkov"];
							case "Burkinabé":
								return ["Bobo-Dioulasso", "Burkina Fasan", "Burkinabé", "Compaoré", "Dyula", "Father's House", "Honest", "Lamizana", "Mossi", "Ouagadougou", "Sankara", "Upper Volta", "Upright"];
							case "Burmese":
								return ["Bamar", "Brahma", "Burma Shave", "Burman", "Burmese Python", "Burmese", "Fast-Strong", "Golden Triangle", "Irrawaddy", "Mandalay", "Myanma", "Myanmar", "Myanmese", "Naypyidaw", "Pagan", "Rangoon", "Yangon"];
							case "Burundian":
								return ["Bagaza", "Bujumbura", "Burundian", "Gitega", "Heha", "Impunity", "Martyazo", "Micombero", "Muyinga", "Ngozi", "Rundi", "Umurundi", "Urundi"];
							case "Cambodian":
								return ["Angkor Wat", "Beauty Enjoyer", "Cambodian", "Chenla", "Holiday in Cambodia", "Indochina", "Kamboja", "Kampuchea", "Khmer Rouge", "Khmer", "Killing Field", "Kouprey", "Lovek", "Naga", "Phnom Penh", "Pol Pot", "Siem Reap", "Tuol Sleng", "Unshaken", "Yasodharapura"];
							case "Cameroonian":
								return ["Africa in Miniature", "Bakassi", "Bamenda", "Biya", "Cameroonian", "Camfranglais", "Douala", "Fon", "Ghost Shrimp", "Kamerun", "Shrimp River", "Wouri", "Yaoundé"];
							case "Canadian":
								return ["Aboot", "Acadia", "Beaver", "Calgary", "Canadian", "Canadienne", "Canuck", "Edmonton", "Eh", "Francisca", "Leaf", "Loonie", "Maple Syrup", "Maple", "Montreal", "Mountie", "No Gold", "Ottawa", "Poutine", "Quebec", "Toronto", "Vancouver", "Villager", "Winnipeg", "Yukon"];
							case "Cape Verdean":
								return ["Cabo Verde", "Cabral", "Cap-Vert", "Cape Verdean", "Cidade Velha", "Green Cape", "Macronesia", "Mindelo", "Praia", "Ribeira Grande"];
							case "Catalan":
								return ["Aloja", "Banyoles", "Barcelona", "Battle Chief", "Castell", "Catalan", "Catalonian", "Catalufo", "Goth", "Killer", "Lacetani", "Nova Planta", "Sardana", "Segadora", "Senyera", "Spanish", "Xuixo"];
							case "Central African":
								return ["Abiras", "Banana", "Bangui", "Bimbo", "Bokassa", "Bouar", "C.A.R.", "Central African Empire", "Central African", "Chari", "Kolingba", "Sango", "Ubangi-Shari", "Ubangi"];
							case "Chadian":
								return ["Borkou", "Chad", "Chadian", "Déby", "Habré", "Kanem-Bornu", "Lake", "Moundou", "N'Djamena", "Njimi", "Tchadienne", "Tibesti", "Tombalbaye"];
							case "Chilean":
								return ["Araucaria", "Chela", "Chilean", "Chilli", "Chilote", "Deep Snow", "Doña Juanita", "Hausa", "Helicopter Ride", "Land's End", "Pinochet", "Poet", "Puente Alto", "Rapa Nui", "Rota", "Santiago", "Toya", "Valparaiso", "Valparaíso", "Yellow-Winged Blackbird"];
							case "Chinese":
								return ["Beijing", "Boxer", "Cathay", "Changsha", "Chankoro", "Chengdu", "Chinese", "Ching Chong", "Chink", "Chongqing", "Cina", "Dalian", "Dim Sum", "Dongguan", "Dragon", "Empress", "Foshan", "Great Wall", "Guangzhou", "Hangzhou", "Harbin", "Hefei", "Hong Kong", "Kowloon", "Kung Fu", "Lead Toys", "Lotus", "Macau", "Made in China", "Manchu", "Nanchang", "Nanjing", "Nanking", "Ningbo", "Qingdao", "Red Dragon", "Renmenbi", "Shanghai", "Shantou", "Shenyang", "Shenzhen", "Silken", "Suzhou", "Tianjin", "Triad", "Wenzhou", "Wuhan", "Xi'an", "Xiamen", "Zhengzhou", "Zhongshan"];
							case "Colombian":
								return ["Bogotá", "Bogotazo", "Cafetera", "Cali", "Coca", "Colombian", "Columbus", "Condor", "Crystal", "Cundinamarca", "El Dorado", "FARC", "Guatavita", "Medellín", "New Granada", "Pablita Escobar", "Violencia"];
							case "Comorian":
								return ["Anjouan", "Comoran", "Comorian", "Great Islander", "Karthala", "Mayotte", "Mohéli", "Moon", "Moroni", "Mutsamudu"];
							case "Congolese":
								return ["Brazza", "Brazzaville", "Congolese", "French Congo", "Kongo", "Middle Congo", "Mokele-Mbembe", "Ngouabi", "Nguesso", "Pointe-Noire"];
							case "a Cook Islander":
								return ["Aitutaki", "Amuri", "Arutanga", "Avarua", "Cook Islander", "Cook", "Cumberland", "Endeavour", "Hermosa", "Hervey", "Māori", "Pukapuka", "Rarotonga", "San Bernardo", "Two Harbors"];
							case "Costa Rican":
								return ["Alajuela", "Cartago", "Coffee Baron", "Costa Rican", "Diquís Sphere", "Ferrer", "Guanacaste", "Limón", "Mekatelyu", "Nicoya", "Oxcart", "Rich Coast", "San José", "Tica"];
							case "Croatian":
								return ["Ban", "Baška", "Branimir", "Croat", "Croatian", "Horn Armor", "Hrvatska", "Mountaineer", "Pavelić", "Split", "Starčević", "Tito", "Tuđman", "Ustaše", "Zagreb"];
							case "Cuban":
								return ["Batista", "Bay of Pigs", "Bayamo", "Blockade", "Camagüey", "Castro", "Cienfuegos", "Cigars", "Commie", "Cuban", "Gitmo", "Great Place", "Guantanamo", "Guevara", "Havana", "Martí", "Missile Crisis", "Santiago", "Scarface", "Trinidad"];
							case "Curaçaoan":
								return ["Antillean", "Arawak", "Caquetio", "Curaçaoan", "Divi-Divi", "Djucu", "Happy Field", "Healer", "Heart", "Mirage", "Papiamento", "Sint Michiel", "Stew Cat", "Willemstad"];
							case "Cypriot":
								return ["Atilla", "Ayia Napa", "Chalcopyrite", "Copper", "Cypress", "Cyprian", "Cypriot", "Dove", "Enosis", "Famagusta", "Greek", "Henna", "Larnaca", "Limassol", "Nicosia", "Olive Branch", "Taksim", "Turkish"];
							case "Czech":
								return ["Bohemian", "Bohunk", "Brno", "Čechie", "Czech", "Czechia", "Czechnya", "Czechoslovakia", "Double-Tailed Lion", "Hussite", "Kunda", "Masaryk", "Moravian", "Ostrava", "Prague", "Silesian", "Václav", "Velvet", "Wenceslaus"];
							case "Danish":
								return ["Aalborg", "Aarhus", "Border Forest", "Copenhagen", "Dane", "Danish", "Danske", "Jutland", "Ludertæve", "Odense", "Roskilde", "Schleswig", "Tøs", "Trelleborg", "Viking"];
							case "Djiboutian":
								return ["Adal", "Afar", "Ali Sabieh", "Aptidon", "Booty", "Djiboutian", "French Somaliland", "Handoga", "Ifat", "Issa", "Loyada", "Obock", "Pearl of the Gulf", "Punt", "Qat", "Tadjoura", "Tehuti"];
							case "Dominican":
								return ["Caribbean", "Cibao", "Domingo", "Dominican", "Hispaniola", "Merengue", "Ozama", "Palo", "Quisqueyana", "Samaná", "Santo Domingo", "Spanish Haiti", "Taíno", "Trinitaria", "Trujillo", "Yania Tierra"];
							case "Dominiquais":
								return ["Boiling Lake", "Domingo", "Dominican", "Dominiquais", "Kalinago", "Leeward", "Natural", "Portsmouth", "Red Dog", "Roseau", "Sisserou", "Sunday", "Tall Body"];
							case "Dutch":
								return ["Amsterdam", "Cheesehead", "Dutch Maiden", "Dutch", "Dutchie", "Fingered Dike", "Holland", "Klompendansen", "Netherlander", "Rotterdam", "Slaaf", "Slet", "The Hague", "Tulip", "Utrecht", "Windmill"];
							case "East Timorese":
								return ["27th Province", "Dare", "Dili", "East Timorese", "Eastern East", "Lifau", "Maubere", "Portuguese Timor", "Timor Leste", "Timorese"];
							case "Ecuadorian":
								return ["Cañari", "Cuenca", "Ecuadorian", "Equator", "Galápagos", "Glorious May", "Guayaquil", "Ingapirca", "Julian", "Latacunga", "Liberal", "Luz de América", "Machala", "Mama Negra", "New Granada", "Party Bus", "Portoviejo", "Quito", "Quitus", "Rondador", "Tomebamba"];
							case "Egyptian":
								return ["Aegean", "Al-Askar", "Alexandria", "Cairo", "Cleopatra", "Egyptian", "Fustat", "Giza", "Gypsy", "Kemet", "Luxor", "Memphis", "Misirlou", "Nasser", "Pharaoh", "Ptah", "Pyramid", "Sadat", "Sinai", "Sphinx", "Suez", "Thebes"];
							case "Emirati":
								return ["Abu Dhabi", "Ajman", "Bedouin", "Dubai", "Emir", "Emirati", "Emiri", "Emirian", "Fujairah", "Gulf Tiger", "Ras Al Khaimah", "Sharjah", "Trucial", "U.A.E.", "Umm Al Quwain"];
							case "Equatoguinean":
								return ["Annobón", "Bata", "Bioko", "Corisco", "Equatoguinean", "Equator", "Equatorial Guinean", "Fa d'Ambu", "Formosa", "Malabo", "Nguema", "Obiang", "Oyala", "Río Muni", "Spanish Guinea"];
							case "Eritrean":
								return ["Asmara", "Bahri Negash", "D'mt", "Dahlak", "Danakil", "Eritrean", "Ertra", "Hamasien", "Keren", "Massawa", "Medri Bahri", "Punt", "Quda", "Red Sea", "Tigrayan"];
							case "Estonian":
								return ["Aesti", "Baltic Tiger", "Baltic", "East", "Eesti", "Esthonian", "Estonian", "Oeselian", "Pulli", "Tallinn", "Tartu", "Terra Mariana", "Vistula", "Yestonian"];
							case "Ethiopian":
								return ["Abyssinian", "Addis Ababa", "Aksumite", "Axum", "Burnt Face", "Candace", "D'莫特", "达洛尔", "德布雷伯汉", "德尔格", "德雷达瓦", "埃塞俄比亚的", "贡德尔", "伊蒂奥普'is", "Mengistu", "Oromo", "Rastafarian", "Selassie"];
							case "Fijian":
								return ["Feejee", "Fijian", "Itaukei", "Lautoka", "Levuka", "Look-Out", "Lutunasobasoba", "Nadi", "Nasinu", "Suva", "Vanua Levu", "Viti Levu"];
							case "Filipina":
								return ["Baguio", "Cebu", "Chavacano", "Dela Cruz", "Filipina", "Flip", "Manila", "Marcos", "Noble", "Nutshack", "Philip", "Philippine", "Pinay", "Pinoy", "Quezon", "River Dweller", "Rizal", "Ryan", "St. Lazarus", "Tagalog", "West Island"];
							case "Finnish":
								return ["China Swede", "Chukhna", "Espoo", "Finn", "Finnic", "Finnish Maiden", "Finnish", "Finnjävel", "Helsinki", "Hunter", "Kantele", "Mämmi", "Perkele", "Saunagirl", "Suomi", "Tampere", "Turku", "Vaasa", "Winter War"];
							case "French":
								return ["Baguette", "Belle", "Charlemagne", "Charlie Hebdo", "Clovis", "Crapaud", "De Gaulle", "Eiffel Tower", "Escargot", "Fille de Joie", "Français", "Frank", "French", "Frenchie", "Frog", "Gabacha", "Gaul", "Javelin", "L'Hexagone", "Lille", "Lyon", "Mademoiselle", "Marianne", "Marseille", "Napoleon", "Nice", "Paris", "Surrender Monkey", "Toulouse", "Vercingetorix", "Vichy"];
							case "French Guianan":
								return ["Cayenne", "French Guianan", "French Guianese", "Guiana Shield", "Île du Diable", "Kourou", "Saint-Laurent-du-Maroni", "Véronique"];
							case "French Polynesian":
								return ["Austral", "Faaa", "Fangataufa", "French Polynesian", "Gambier", "Mahina", "Marquesas", "Moruroa", "Papeete", "Polynesian", "社会", "Tahiti", "Tuamotu"];
							case "Gabonese":
								return ["Bongo", "Cloak", "Franceville", "Gabonais", "Gabonese", "Komo", "Libreville", "Orungu", "Port-Gentil"];
							case "Gambian":
								return ["Banjul", "Bathurst", "Brikama", "Fajara", "Gambian", "Gambo", "Jammeh", "Jawara", "Kaabu", "Senegambia", "Serekunda", "Trader"];
							case "Georgian":
								return ["Agricultural", "Batumi", "Colchis", "Georgian", "Golden Fleece", "Iberian", "Kartlis Deda", "Kartvelian", "Knight in Panther's Skin", "Kutaisi", "Mepe", "Mtskheta", "Tamar", "Tbilisi", "Wolf"];
							case "German":
								return ["Arminius", "Basic Law", "Battle Cry", "Bavarian", "Berlin", "Bonn", "Bratwurst", "Bremen", "Bundesadler", "Cabbage Eater", "Charlemagne", "Cologne", "Deutsche", "Dresden", "Düsseldorf", "Frankfurt", "Fraulein", "German", "Germania", "Hamburg", "Hannover", "Hanover", "Hitler", "Hun", "Jerry", "Kaiser", "Kraut", "Leipzig", "Mannheim", "Munich", "Nazi", "Nuremberg", "Oktoberfest", "Piefke", "Prussian", "Rhine-Ruhr", "Saupreiß", "Stuttgart", "Teuton", "Valkyrie", "Von Bismarck"];
							case "Ghanan":
								return ["Accra", "Akan", "Ashanti", "British Togoland", "Cape Coast", "Cold Chop", "Ghanan", "Gold Coast", "Kumasi", "Nkrumah", "Shaman Queen", "Warrior Queen"];
							case "Greek":
								return ["Athens", "Classical", "Debts", "Gift of Honor", "Greco", "Grecoman", "Greek", "Hellas", "Hellene", "Hellenic", "Ionian", "Kapodistrias", "Marble Column", "Mount Olympus", "Nafplio", "Old Woman", "Phoenix", "Sacrificer", "Spartan", "Thebes", "Thessaloniki", "Toga", "Venizelos"];
							case "Greenlandic":
								return ["Danish", "Erik the Red", "Eskimo", "Godthåb", "Greenlander", "Greenlandic", "Iceberg", "Inuit", "Kalaallit", "Nuuk", "Sisimiut"];
							case "Grenadian":
								return ["Carib", "Concepción", "Gouyave", "Grenada Dove", "Grenadian", "Mace", "Mayo", "Nutmeg", "Spices", "St. George's", "Urgent Fury", "Windward", "Woolie"];
							case "Guamanian":
								return ["51st State", "Arc Light", "Chamorro", "Dededo", "Guamanian", "Hagåtña", "Mangilao", "Military Base", "Tamuning"];
							case "Guatemalan":
								return ["Cabrera", "Carrera", "Chapín", "Forester", "Guatemalan", "Guatemalteca", "Many Trees", "Mayan", "Montt", "Quetzal", "Ubico"];
							case "Guinean":
								return ["Bauxite", "Burnt One", "Conakry", "Djenné", "French Guinea", "Futa Jallon", "Green Sea", "Guinean", "Market Woman", "Nzérékoré", "Southern River", "Timbo", "Toure"];
							case "Guyanese":
								return ["Berbice", "British Guiana", "Demerara", "Essequibo", "Flavor Aid", "Georgetown", "Guiana Shield", "Guyanese", "Hoatzin", "Jonestown", "Many Waters", "Soca"];
							case "Haitian":
								return ["Ayisyen", "Duvalier", "Earthquake", "Ezilí Dantor", "Gonaïves", "Haiti Lady", "Haitian", "Hispaniola", "Kadans", "Maîtresse", "Mama Doc", "Maman", "Mountainous", "Port-au-Prince", "Tortuga", "Voodoo"];
							case "Honduran":
								return ["Anchuria", "Catracha", "Comayagua", "Comayagüela", "Depths", "Higueras", "Honduran", "Punta", "San Pedro Sula", "Tegucigalpa", "Xatruch"];
							case "Hungarian":
								return ["Árpád", "Bozgor", "Budapest", "Czardas", "Debrecen", "Hun", "Hungarian", "Kádár", "Kossuth", "Lady of Hungaria", "Magyar", "Ogur", "Szent Korona", "Szuka", "Ten Arrows", "Tower of Babel", "Turul"];
							case "I-Kiribati":
								return ["Bairiki", "Betio", "Butaritari", "Gilbert", "I-Kiribati", "Kiribatian", "Tarawa", "Tungaru"];
							case "Icelandic":
								return ["Bessastaðir", "Fire and Ice", "Fjallkona", "Gyrfalcon", "Icelander", "Icelandic", "Kópavogur", "Lady of the Mountain", "Lagarfljótsormur", "Penis Museum", "Reykjavík", "Sagas", "Viking", "Þingvellir"];
							case "Indian":
								return ["Agra", "Ahmedabad", "Aligarh", "Allahabad", "Bangalore", "Bharat Mata", "Bharata", "Bhibhi", "Bhopal", "Bollywood", "Bombay", "Chennai", "Daulatabad", "Delhi", "Gandhi", "Hindi", "Hindu", "Howrah", "Hyderabad", "Indian", "Indus", "Jaipur", "Kanpur", "Kolkata", "Lucknow", "Mahatma", "Mumbai", "Nagpur", "Patna", "Pune", "Punjabi", "Raj", "Savita", "Sind", "Street Shitter", "Surat", "Taj Mahal", "Visakhapatnam"];
							case "Indonesian":
								return ["Bandung", "Dutch East Indies", "Emerald of the Equator", "Garuda", "Hindia-Belanda", "Ibu Pertiwi", "Indian", "Indies", "Indognesial", "Indon", "Indonesian", "Jakarta", "Java", "Komodo Dragon", "Malay", "Medan", "New Order", "Suharto", "Sukarno", "Sunda", "Surabaya", "Teak", "Yogyakarta"];
							case "Iranian":
								return ["Antioch", "Aryan", "Ayatollah", "Bukhara", "Ecbatana", "Farsi", "Free Noble", "Ghazni", "Iranian", "Iranic", "Isfahan", "Khamenei", "Majus", "Maragheh", "Mashhad", "Pasargadae", "Persepolis", "Persian", "Qazvin", "Sari", "Seleucia", "Shah", "Shiraz", "Susa", "Tabriz", "Tehran", "Zaranj", "Zirta"];
							case "Iraqi":
								return ["Assur", "Assyrian", "Babylon", "Babylonian", "Baghdad", "Basra", "Calah", "Euphrates", "Fallujah", "Fertile Crescent", "Hussein", "Iraqi", "Lowlander", "Mesopotamian", "Nineveh", "Oilfields", "Sumerian", "Tigris", "Uruk", "Whore of Babylon"];
							case "Irish":
								return ["Aisling", "British", "Carbomb", "Celtic Tiger", "Cork", "Culchie", "Dublin", "Eire", "Emerald", "Gaelic", "Hibernia", "I.R.A.", "Irish", "Irishwoman", "Jackeen", "Kilkenny", "Lassie", "Mick", "Paddy", "Potato Famine", "Riverdance", "Sinn Féin", "West", "Wintry"];
							case "Israeli":
								return ["Acre", "Eretz Yisrael", "Gibeah", "God's Chosen", "Haifa", "Hebrew", "Holy Land", "Hoopoe", "Israeli", "Israelite", "Jacob", "Jaffa", "Jerusalem", "Jew", "Levantine", "Little Satan", "Merchant", "Oven Dodger", "Palestinian", "Sharmuta", "Shekels", "Shiksa", "Srulik", "Struggle with God", "Tel Aviv", "Zio", "Zionist"];
							case "Italian":
								return ["Bologna", "Boot", "Eytie", "Florence", "Garibaldi", "Greaseball", "Italia Turrita", "Italian", "Latin", "Leaning Tower", "Mafia", "Milan", "Mussolini", "Naples", "Napoli", "Pasta", "Pizza", "Renaissance", "Roman", "Rome", "Salami", "Sicilian", "Spaghetti", "Terrone", "Turin", "Venice", "Wop", "Yearling"];
							case "Ivorian":
								return ["Abidjan", "Baoulé", "Bingerville", "Bouaké", "Five and Six Stripes", "Grand-Bassam", "Houphouët-Boigny", "Ivorian", "Ivory", "Licorne", "Quaqua", "Teeth Coast", "Tusk", "Windward", "Yamoussoukro"];
							case "Jamaican":
								return ["Ackee", "Arawak", "Cool Running", "Ganja", "Jamaican", "Jamdown", "Jamrock", "Kingston", "Kush", "Patois", "Port Royal", "Rasta", "Reggae", "Rock", "Spanish Town", "Springs", "West Indies", "Wood & Water", "Xaymaca", "Yardie"];
							case "Japanese":
								return ["Amaterasu", "Anime", "Banzai", "Bishoujo", "Carp", "Fukushima", "Geisha Girl", "Hello Kitty", "Hirohito", "Hiroshima", "Hokkaido", "Ichiban", "Jap", "Japanese", "Kamikaze", "Karate", "Kawaii", "Kawasaki", "Kyoto", "Kyushu", "Manga", "Nagano", "Nagasaki", "Nagoya", "Nip", "Nipponese", "Osaka", "Otaku", "Persimmon", "Rising Sun", "Sapporo", "Sushi", "Tempura", "Tokyo", "Wasabi", "Xiao Riben", "Yakuza", "Yamaha", "Yamato Nadeshiko", "Yellow Cab", "Yokohama"];
							case "Jordanian":
								return ["Ain Ghazal", "Al-Urdunn", "Amman", "Descent", "Edomite", "Hashemite", "Jordanian", "Mahanaim", "Mansaf", "Moab", "Oultrejordain", "Penuel", "Petra", "Transjordan", "Urdun", "Yarden", "Zarqa"];
							case "Kazakh":
								return ["Alma-Ata", "Almaty", "Astana", "Blue Hat", "Borat", "Dombra", "Kazakh", "Kazakhstani", "Khan", "Nazarbayev", "Nomad", "Qyzylorda", "Semey", "Tulpar"];
							case "Kenyan":
								return ["British East Africa", "Kenyan", "Kirinyaga", "Man-Eater", "Mau Mau", "Mombasa", "Nairobi", "Nyatiti", "Obama", "Ostrich", "Safari", "Swahili", "Tsavo", "Wanjiku"];
							case "Kittitian":
								return ["Basseterre", "Charlestown", "Christopher", "Culturama", "Kittitian", "Kitty", "Lady of the Snows", "Leeward", "Liamuiga", "Nevis", "Nevisian"];
							case "Korean":
								return ["Busan", "Chollima", "Daejeon", "Dokdo", "Gangnam", "Goyang", "Hamhung", "Hermit Queen", "Incheon", "Jeju", "K-Pop", "Kimchi", "Korean", "Lofty", "Morning Calm", "Nida", "Pyongyang", "Rocket Woman", "Samsung", "Seoul"];
							case "Kosovan":
								return ["Blackbird", "Dardania", "Kosovan", "Kosovar", "Kosovo Maiden", "Metohija", "Pristina", "Prizren", "Serbian", "Thrush", "Ulpiana"];
							case "Kurdish":
								return ["Ararat", "Hawler", "Iraqi", "Kurd", "Kurdish", "Kurdistani", "Mahabad", "Rojava", "Syrian", "Turkish", "Zaza"];
							case "Kuwaiti":
								return ["Al Jahra", "Bani Utub", "Burgan", "Failaka", "Fortress", "Gulf War", "Hollywood of the Gulf", "Kadhima", "Kuwaiti", "Sabah", "Souk Al-Manakh"];
							case "Kyrgyz":
								return ["Bishkek", "Forty", "Frunze", "Kirghizia", "Kyrgyz", "Kyrgyzstani", "Manas", "Osh", "Pishpek", "Tulip", "Urkun"];
							case "Laotian":
								return ["Frangipani", "Indochina", "Lan Xang", "Lao", "Laotian", "Lava", "Luang Prabang", "Million Elephants", "Muang Khoun", "Muang Lao", "Pakxe", "Pathet Lao", "Vientiane"];
							case "Latvian":
								return ["Baltic Tiger", "Blue Lake", "Daugavpils", "Jelgava", "Latgalian", "Latvian", "Lett", "Liepaja", "Livonia", "Riga", "Singing", "Ulmanis"];
							case "Lebanese":
								return ["Abu Abed", "Beirut", "Byblos", "Canaanite", "Cedar", "Druze", "Hezbollah", "Lebanese", "Lebo", "Maronite", "Phoenician", "Snow-Capped"];
							case "Liberian":
								return ["American Colonial", "Free", "Gbarnga", "Grain Coast", "Harper", "Kreyol", "Kru", "Liberian", "Liberty", "Maryland", "Mississippi-in-Africa", "Monrovia", "Pepper Coast", "Taylor"];
							case "Libyan":
								return ["Awjila", "Benghazi", "Cyrene", "Gaddafi", "Jamahiriya", "Libu", "Libyan", "Mukhtar", "Silphium", "Sirte", "Tobruk", "Tripoli", "Zenga Zenga"];
							case "a Liechtensteiner":
								return ["Alpine", "Austrian", "Gutenberg", "Liechtensteiner", "Light Stone", "Principal", "Rhine", "Schaan", "Schellenberg", "Vaduz"];
							case "Lithuanian":
								return ["Amber", "Baltic Tiger", "Kaunas", "Kernavė", "Klaipėda", "Labas", "Leitis", "Lietuva", "Lithuanian", "Lugan", "Memel", "Mindaugas", "Pagan", "Rainy", "Unity", "Vilnus", "White Stork"];
							case "Luxembourgian":
								return ["Ardennes", "Bureaucrat", "Esch-sur-Alzette", "Gëlle Fra", "Goldcrest", "Grand Duchess", "Little Castle", "Lucilinburhuc", "Luxembourger", "Luxembourgian", "Luxembourgish", "Passerelle"];
							case "Macedonian":
								return ["Bitola", "Greek", "Highlander", "Macedon", "Macedonian", "Macedonist", "Ohrid", "Oro", "Paeonia", "Sarissa", "Serboman", "Skopianoi", "Skopje", "Stobi", "Tall One", "Yugoslav"];
							case "Malagasy":
								return ["Antananarivo", "Baobab", "Fossa", "Great Red", "Hiragasy", "Imerina", "Lemur", "Madagascan", "Madagasikara", "Malagasy", "Mogadishu", "Ranavalona", "São Lourenço", "Toamasina", "Vazimba", "Zebu"];
							case "Malawian":
								return ["Banda", "Blantyre", "Bororo", "Fire Water", "Flames", "Lilongwe", "Malawian", "Maravi", "Mzuzu", "Nyasaland", "Warm Heart of Africa", "Zomba"];
							case "Malaysian":
								return ["Durian", "George Town", "Jakun", "Jementah", "Kuala Lumpur", "Malay Girl", "Malaya", "Malaysian", "Malingsia", "Malon", "Manglish", "Pirate", "Putrajaya", "Selangor", "Subang Jaya", "Zapin"];
							case "Maldivian":
								return ["Addu", "Dhivehi", "Dhoni", "Dibajat", "Garland", "Gayoom", "Hithadhoo", "Mahiladiva", "Maldive", "Maldivian", "Malé", "Necklace", "Suvadive"];
							case "Malian":
								return ["Azawad", "Bamako", "Djenné", "French Sudan", "Hippopotamus", "Malian", "Mandinka", "Mansa Musa", "Sahel", "Sikasso", "Timbuktu", "Trans-Sahara", "Tuareg"];
							case "Maltese":
								return ["Birkirkara", "George Cross", "Għargħar", "Maltese Falcon", "Maltese", "Melita", "Mosta", "Pharaoh Hound", "Valletta"];
							case "Marshallese":
								return ["Bikini Atoll", "Ebeye", "Enewetak", "Leroij", "Majuro", "Marshall", "Marshallese", "Rita", "Stick Chart"];
							case "Mauritanian":
								return ["Akjoujt", "Arguin", "Coppolani", "Daddah", "Honorable Gift", "Imraguen", "Mauri", "Mauritanian", "Moor", "Nouadhibou", "Nouakchott", "Tamkartkart"];
							case "Mauritian":
								return ["Chagos", "Cirne", "Dina Arobi", "Dodo", "Isle de France", "Mascarene", "Maurice", "Mauritian", "Moris", "Morisien", "Port Louis", "Star and Key"];
							case "Mexican":
								return ["Acapulco", "Ahuehuete", "Alegoría de la Patria Mexicana", "Azteca", "Beaner", "Burrito", "Cartel", "China Poblana", "Chiquita", "Fence Hopper", "Guadalajara", "Hat Dance", "Headless", "Juarez", "Malinche", "Mamacita", "Mexica", "Mexican", "Monterrey", "Pelada", "Senorita", "Sinaloa", "Sunny", "Taco", "Tijuana", "Veracruz", "Wetback"];
							case "Micronesian":
								return ["Caroline", "Chuuk", "F.S.M.", "Hailstone", "Kolonia", "Kosrae", "Micronesian", "Nan Madol", "Ngatikese", "Palikir", "Pohnpei", "Truk", "Weno", "Yap"];
							case "Moldovan":
								return ["Aurochs", "Bălți", "Bessarabia", "Chișinău", "Dragoș", "Molda", "Moldavia", "Moldovan", "Tiraspol", "Voivode", "Wallachia"];
							case "Monégasque":
								return ["Grace Kelly", "Grimaldi", "Hercules", "Liguria", "Monacan", "Monégasque", "Monte Carlo", "Single House"];
							case "Mongolian":
								return ["Biyelgee", "Blue Sky", "Death Worm", "Genghis Khan", "Hun", "Mong", "Mongol", "Mongolian", "Mongoloid", "Tulpar", "Ulaanbaatar", "Yumjaagiin"];
							case "Montenegrin":
								return ["Black Mountain", "Cetinje", "Crna Gora", "Fairy of Lovćen", "Montenegrin", "Mother Montenegro", "Nikšić", "Podgorica"];
							case "Moroccan":
								return ["Agadir", "Barbary Lion", "Berber", "Casablanca", "Ceuta", "Fez", "Maghreb", "Marrakesh", "Meknes", "Melilla", "Moor", "Moroccan", "Oujda", "Rabat", "Tangier", "Walili", "Western Queen"];
							case "Mosotho":
								return ["Basotho", "Basutoland", "Butha-Buthe", "Lesothan", "Lesotho Promise", "Maseru", "Moshoeshoe", "Mosotho", "Queen in the Sky", "San", "Sesotho", "Teyateyaneng"];
							case "Motswana":
								return ["Bechuanaland", "Botswanan", "Equal", "Francistown", "Gaborone", "Jameson", "Kalahari", "Khama", "Mafeking", "Motswana", "Sedudu", "Tswana"];
							case "Mozambican":
								return ["Beira", "Chibuene", "Gaza", "Lourenço Marques", "Machel", "Maputo", "Matola", "Mozambican", "Mussa Bin Bique", "Tufo"];
							case "Namibian":
								return ["Brave", "Caprivi", "Herero", "Namaqua", "Namib", "Namibian", "Nothingness", "Otjimbingwe", "Rundu", "Shark Island", "Vastness", "Von Trotha", "Walvis Bay", "Windhoek"];
							case "Nauruan":
								return ["Beachgoer", "Buada", "Denigomudu", "Meneng", "Nauruan", "Nawodo", "Onawero", "Phosphate", "Pleasant Island", "Yaren"];
							case "Nepalese":
								return ["Cattle Herder", "Danphe", "Everest", "K2", "Kathmandu", "Kumari", "Nep", "Nepalese", "Nepali", "Newa", "Pashupati", "Pokhara", "Rhododendron", "Sagarmatha", "Sherpa"];
							case "New Caledonian":
								return ["Belep", "Caillou", "Caldoche", "Chesterfield", "Cutter", "Grande Terre", "Granite", "Kanak", "Loyalty", "New Caledonian", "Nickel", "Nouméa", "Ouvéa", "Pine", "Sandalwood", "Tayo"];
							case "a New Zealander":
								return ["All-Black", "Auckland", "Haka", "Hobbit", "Kiwi", "Kiwifruit", "Long White Cloud", "New Zealander", "Sheep Shagger", "Wellington", "Zealandia"];
							case "Ni-Vanuatu":
								return ["Bislama", "Cargo Cult", "Espiritu Santo", "Great Cyclade", "Jane Frum", "Luganville", "Mobile Force", "New Hebride", "Ni-Vanuatu", "Port Vila", "Vanuatuan"];
							case "Nicaraguan":
								return ["By the Water", "Contra", "Granada", "Guardabarranco", "Lakes and Volcanoes", "León", "Managua", "Mosquito", "Nica", "Nicaraguan", "Nicarao", "Nicotine Water", "Pinolera", "Sandinista", "Somoza"];
							case "Nigerian":
								return ["Abuja", "Babangida", "Biafra", "Calabar", "Giant of Africa", "Igbo-Ukwu", "Kano", "Kukawa", "Kwara", "Lagos", "Naija", "Ngazargamu", "Niger Delta", "Nigerian", "Nok", "Obasanjo", "Ogoniland", "Onitsha", "Scammer", "Scrabble"];
							case "Nigerien":
								return ["Agadez", "Flowing Water", "Kaocen", "Kountché", "Niamey", "Nigerien", "Nigérienne", "Sarraounia", "Songhai", "Tenere", "Zinder"];
							case "Niuean":
								return ["Alofi", "Coconut", "Hakupu", "Niuean", "Patu-Iki", "Peniamina", "Rock of Polynesia", "Savage", "The Rock"];
							case "Norwegian":
								return ["Bergen", "Black Metal", "Fjord", "Hallingdans", "Kuksuger", "Lillehammer", "Ludder", "Midnight Sun", "Norse", "Norsk", "Northern Way", "Northwoman", "Norwegian", "Oil Hog", "Ola", "Oslo", "Troll", "Trondheim", "Viking"];
							case "Omani":
								return ["Al Ayn", "Al Batinah", "Al-Bar'ah", "Dhofar", "Empty Quarter", "Ibadi", "Ibadite", "Khanjar", "Muscat", "Omani", "Said", "Salalah", "Seeb", "Suhar"];
							case "Pakistani":
								return ["Deodar", "Faisalabad", "Indus", "Islamabad", "Karachi", "Lahore", "Markhor", "Now or Never", "Pak", "Paki", "Pakistani", "PAKSTAN", "Pure"];
							case "Palauan":
								return ["Airai", "Belau", "Enchanted", "Indirect Reply", "Koror", "Ngerulmud", "Palaos", "Palauan", "Peleliu", "Pelew", "Trinidad", "Ulong"];
							case "Palestinian":
								return ["Dabke", "Gaza", "Hamas", "Hebron", "Intifada", "Israeli", "Jerusalem", "Palestinian", "Pallywood", "Philistine", "Ramallah", "River to Sea", "Samaria", "Shechem", "Tirzah", "West Bank"];
							case "Panamanian":
								return ["Balboa", "Butterfly", "Caledonia", "Canalera", "Colón", "Harpy Eagle", "Istmeña", "Many Fish", "New Granada", "Noriega", "Pana", "Panama Canal", "Panamanian", "Tamborito", "Zonian"];
							case "Papua New Guinean":
								return ["Black", "Bougainville", "Dugong", "Lae", "P.N.G.", "Papua New Guinean", "Papua", "Port Moresby", "Sing-Sing", "Sweet Potato", "Tok Pisin", "Unserdeutsch"];
							case "Paraguayan":
								return ["Asunción", "Ciudad del Este", "Crown River", "Guaraní", "Heart of South America", "Lapacho", "Paraguayan", "River Water", "Stroessner", "Stronato"];
							case "Peruvian":
								return ["Arequipa", "Beru", "Cain de Latinoamérica", "Cusco", "Incan", "Lima", "Lorcha", "Madre Patria", "Marinera", "Perucha", "Peruvian", "Trujillo", "Zampoña"];
							case "Polish":
								return ["Hussar", "Katowice", "Kraków", "Kurwa", "Łódź", "Lublin", "Polack", "Polan", "Polandball", "Pole", "Polish", "Polonia", "Polski", "Pshek", "Virgin Soil", "Warsaw"];
							case "Portuguese":
								return ["Braga", "Bunda", "Carnation", "Estado Novo", "Lisbon", "Lusitania", "Óbidos", "Patuleia", "Portagee", "Porto", "Portuguese", "Tuga", "Vira"];
							case "Puerto Rican":
								return ["51st State", "Bayamón", "Boricua", "Borinquen", "Nuyorican", "P.R.", "Ponce", "Porto Rican", "Puerto Rican", "Puertorriqueña", "San Juan", "West Side Story"];
							case "Qatari":
								return ["Al Da'asa", "Al Jazeera", "Al Khor", "Al Rayyan", "Al Wajbah", "Ardah", "Cadara", "Catara", "Catharrei", "Cutter", "Doha", "Qatari", "Thani", "Zubarah"];
							case "Romanian":
								return ["Bucharest", "Ceaușescu", "Cluj-Napoca", "Constanța", "Dacian", "Dracula", "Gypsy", "Impaler", "Lynx", "Orphan", "Roma", "Roman", "România", "Romanian", "Transylvanian", "Vlad", "Wallachia"];
							case "Russian":
								return ["Bolshevik", "Cabbage Eater", "Commie", "Double-Headed Eagle", "Kacap", "Katsap", "Mafiya", "Mail Order", "Moscow", "Moskal", "Omsk", "Red Banner", "Rosuke", "Russian", "Russkie", "Saint Petersburg", "Shlyukha", "Siberian Kitten", "Sickle & Hammer", "Slav", "Soviet", "Stalin", "Suchka", "Suka", "Tovarish", "Tsar", "Tsaritsa", "Ulyanovsk", "Vodka", "Yekaterinburg"];
							case "Rwandan":
								return ["Expanded", "Habyarimana", "Hotel Rwanda", "Hutu", "Kigali", "Leopard", "Muhanga", "Ruanda", "Rwandan", "Rwandese", "Thousand Hills", "Tutsi"];
							case "Sahrawi":
								return ["Abdelaziz", "Berm", "Bir Lehlou", "Dakhla", "El-Aaiún", "Free Zone", "Laayoune", "Moroccan", "Polisario", "Sahraouian", "Sahrawi", "Sahrawian", "Spanish Sahara", "Tifariti", "Western Saharan"];
							case "Saint Lucian":
								return ["Brigand", "Castries", "Gros Islet", "Helen of the West Indies", "Kwadril", "Lucia", "Lucy of Syracuse", "Saint Lucian", "Windward"];
							case "Salvadoran":
								return ["Cuzcatlan", "Diamond", "Duarte", "Guanaca", "Indigo", "Izalco", "Maquilishuat", "Salvadoran", "Salvadoreña", "San Miguel", "San Salvador", "Savior", "Tomayate", "Xuc"];
							case "Sammarinese":
								return ["Apennine", "Dogana", "Garage", "Monte Titano", "Most Serene", "Saint Marinus", "Sammarinese", "San Marinese", "Serravalle", "Three Towers"];
							case "Samoan":
								return ["Apia", "Baumann", "Holy Center", "Mau", "Moa", "Nafanua", "Navigator", "Nu'uuli", "Pago Pago", "Samoan", "Savai'i", "Tafuna", "Taualuga", "Tupu", "Upolu", "Vaitele", "Wrestler"];
							case "São Toméan":
								return ["Cocoa", "Elmina", "Forro", "Prince's Islander", "Príncipe", "Roças", "Saint Anthony", "Saint Thomas", "Santomean", "São Tomé", "São Toméan"];
							case "Saudi":
								return ["Al Qaeda", "Burqa", "Constellation", "Diriyah", "Jeddah", "Mecca", "Medina", "Osama", "Riyadh", "Sandy", "Saud", "Saudi Arabian", "Saudi", "Zamzam"];
							case "Scottish":
								return ["Aberdeen", "Bagpipes", "Braveheart", "British", "Edinburgh", "Gaelic", "Glasgow", "Hadrian", "Haggis", "Jock", "Lass", "Ned", "Nessie", "Pict", "Scot", "Scotswoman", "Scottish", "Teuchter", "Unicorn"];
							case "Senegalese":
								return ["Balafon", "Baobab", "Casamance", "Dakar", "Gorée", "Kora", "Mbalax", "Our Boat", "Pirogue", "Roge Sene", "Senegalese", "Wolof", "Zenata"];
							case "Serbian":
								return ["Belgrade", "Kolo", "Picka", "Plum", "Rascia", "Remove Kebab", "Serb", "Serbian", "Shkije", "Starčevo", "Triballi", "Vinča", "Vlach", "White Eagle"];
							case "Seychellois":
								return ["Angela", "Blooming Flower", "Mahé", "René", "Seabird", "Séchelles", "Seselwa", "Seychellois", "Victoria"];
							case "Sierra Leonean":
								return ["Blood Diamond", "Cuffee", "Freetown", "Friendly", "Hut Tax", "Krio", "Mountain Lioness", "Serra Lyoa", "Sierra Leonean", "Sierra"];
							case "Singaporean":
								return ["Bedok", "City Lioness", "Durian", "Gardener", "Little Red Dot", "Merlion", "Pulau Ujong", "Raffles", "Sabana", "Singaporean", "Singlish", "Temasek", "Tumasik"];
							case "Slovak":
								return ["Bratislava", "Bzdocha", "Czechoslovakia", "Shahrisabz", "Shlapka", "Slav", "Slovak", "Slovakian", "Slovensko", "Tatra Tiger", "Tiso", "Tuka", "Velvet"];
							case "Slovene":
								return ["Carantanian", "Carinthian", "Hayrack", "Ljubljana", "Prince's Stone", "Slav", "Slovene", "Slovenian", "Stara Pravda"];
							case "a Solomon Islander":
								return ["Guadalcanal", "Helpem Fren", "Honiara", "Lavinia", "Ophir", "Pijin", "Sandfly", "Solomon Islander", "Solomon", "Young Dick"];
							case "Somali":
								return ["Barre", "Black Hawk Down", "Cattle Herder", "Dhaanto", "Laas Geel", "Mogadishu", "Pirate", "Samaale", "Skinnie", "Somali", "Somalian", "The Captain Now", "Zeila"];
							case "South African":
								return ["Afrikaner", "Apartheid", "Azania", "Bloemfontein", "Boer", "Cape Town", "Durban", "Ekurhuleni", "Johannesburg", "Mandela", "Mzansi", "Port Elizabeth", "Pretoria", "Rainbow", "Rand", "Saffer", "Shaka", "Sharpeville", "South African", "Soweto", "Springbok", "Vuvuzela"];
							case "South Sudanese":
								return ["Anyanya", "Fashoda", "Juba", "Mountain Sea", "Nilotic", "Nuba", "Referendum", "South Kordofan", "South Sudanese", "Sudd", "Yei"];
							case "Spanish":
								return ["Barcelona", "Castellana", "Castilian", "Español", "Flamenco", "Franco", "Gallega", "Hyrax", "Iberian", "Jamon", "Madrid", "Monja", "Peninsular", "Senora", "Siesta", "Spaniard", "Spanish", "Toreadora", "Xarnega"];
							case "Sri Lankan":
								return ["Anuradhapura", "Ceylon", "Colombo", "Golden", "Hela", "Holy", "Kandy", "Kotte", "Lanka", "Polonnaruwa", "Rawana", "Sri Lankan", "Tamil"];
							case "Sudanese":
								return ["Black", "Darfur", "Gordon's Revenge", "Khartoum", "Kushite", "Mahdist", "North Sudanese", "Nubian", "Omdurman", "Sennar", "Sudanese"];
							case "Surinamese":
								return ["Bouterse", "Dutch Guiana", "Guiana Shield", "Kaseko", "Lelydorp", "Mama Sranan", "Paramaribo", "Sranan Tongo", "Surinam", "Surinamer", "Surinamese", "Surinen"];
							case "Swazi":
								return ["Eswatini", "Incwala", "Lobamba", "Manzini", "Mbabane", "Mswati", "Ngwane", "Swati", "Swazi", "Swazilander", "Umhlanga"];
							case "Swedish":
								return ["Gothenburg", "Ikea", "Mother Svea", "Norse", "One's Own", "Stockholm", "Swede", "Sweden Yes", "Swedish"];
							case "Swiss":
								return ["Alpine", "Banker", "Basel", "Bern", "Geneva", "Helvetia", "Lausanne", "Neutral", "Numbered Account", "Schlampe", "Sonderbund", "Swabian", "Swiss Miss", "Swiss", "Zürich"];
							case "Syrian":
								return ["Aleppo", "Assad", "Dabke", "Damascus", "Eblan", "Hermon", "Homs", "Rojava", "Syriac", "Syrian", "Tahrir al-Sham", "Umayyad"];
							case "Taiwanese":
								return ["Chiang", "Chinese", "Formosa", "Kaohsiung", "Kuomintang", "Liuqiu", "Middag", "Penghu", "Taichung", "Tainan", "Taipei", "Taiwanese", "Terraced", "Zeelandia"];
							case "Tajik":
								return ["Aluminum", "Dehgān", "Dushanbe", "Fārsīwān", "Khujand", "Persian Tiger", "Rahmon", "Remittances", "Sarazm", "Sogdiana", "Tajik", "Tajikistani"];
							case "Tanzanian":
								return ["Black Coast", "Dar es Salaam", "Dodoma", "Flat Island", "Joined Waters", "Maji Maji", "Tanganyika", "Tanzanian", "Tanzanite", "Tippu Tip", "Wilderness", "Zanzibar"];
							case "Thai":
								return ["Ayutthaya", "Bangcock", "Bangkok", "Freedom", "Ladyboy", "Pattaya", "Phaya Naga", "Phra Siam Devadhiraj", "Rachapruek", "Royal Domain", "Siamese", "Smiley", "T-Girl", "Thai"];
							case "Tibetan":
								return ["Buddhist", "Chamdo", "Chinese", "Chomolungma", "Dalai Lama", "Everest", "Himalayan", "Lhasa", "Monk", "Nagqu", "Nyingchi", "Shannan", "Shigatse", "Tibetan", "Tibetian", "Xizang", "Yarlung"];
							case "Togolese":
								return ["Aného", "Behind the Sea", "By the Water", "Eyadéma", "Gnassingbé", "Lagoon", "Lomé", "Sokodé", "Togo Stick", "Togoland", "Togolese", "Togoville"];
							case "Tongan":
								return ["Eendracht", "Friendly", "Lakalaka", "Neiafu", "Nuku'阿洛法", "努库莱卡", "南部", "汤加", "汤加塔布", "图'i Tonga"];
							case "Trinidadian":
								return ["Chaguanas", "Flying Fish", "Holy Trinity", "Hummingbird", "Iere", "Limbo", "Port of Spain", "San Fernando", "Tobacco", "Tobago", "Tobagonian", "Trinbagonian", "Trini", "Trinidad", "Trinidadian"];
							case "Tunisian":
								return ["Arab Spring", "Barbary", "Bourguiba", "Capsa", "Carthaginian", "Ifriqiya", "Punic", "Resting", "Sfax", "Tanith", "Tunis", "Tunisian"];
							case "Turkish":
								return ["Ankara", "Bursa", "Constantinople", "Created", "Erdoğan", "Harem", "Harran", "Istanbul", "Izmir", "Kanake", "Kebab", "Ottoman", "Turk", "Turkette", "Turkish", "Turksmell", "Young Turk"];
							case "Turkmen":
								return ["Almost Turk", "Ashgabat", "Iman", "Karakum", "Kyushtdepdi", "Merv", "Niyazov", "Pure Turk", "Turkmen", "Türkmenabat", "Turkmenistani"];
							case "Tuvaluan":
								return ["Asau", "Curacoa", "Eight", "Ellice", "Funafuti", "Gran Cocal", "Mendaña", "Nui", "Tuvaluan"];
							case "Ugandan":
								return ["Amin", "Buganda", "Bundle", "Bushbaby", "Cannibal", "Gulu", "Kampala", "Kony", "Museveni", "Omukama", "Uganda Martyr", "Ugandan"];
							case "Ukrainian":
								return ["Bandera", "Borderland", "Chernobyl", "Chiki Briki", "Cossack", "Crimea", "Donbass", "Donetsk", "Euromaidan", "Hohlina", "Hohlushka", "Hopak", "Kharkiv", "Khokhol", "Kiev", "Kyiv", "Mamay", "Radioactive", "Salo", "Shlyukha", "Stalker", "Suchka", "Suka", "Svoboda", "Uke", "Ukrainian", "Ukrop", "Viburnum"];
							case "Uruguayan":
								return ["Bird-River", "Blanca", "Bordaberry", "Charrúa", "Ciudad de la Costa", "Colorada", "Garra Charrúa", "Maldonado", "Montevideo", "Oriental", "Shellfish", "Terra", "Tupamaro", "Uruguayan"];
							case "Uzbek":
								return ["Bukhara", "Free", "Namangan", "Samarkand", "Shahrisabz", "Silk Road", "Steppe Princess", "Steppe Queen", "Tashkent", "Timur", "Ubeki-beki", "Uzbek", "Uzbekistani"];
							case "Vatican":
								return ["Altar Girl", "Catholic", "Crusader", "Deus Vult", "Holy See", "Italian", "Lateran", "Nun", "Papal", "Pontifical", "Pope Joan", "Prophet", "Roman", "Sistine", "Swiss Guard", "Vatican"];
							case "Venezuelan":
								return ["Araguaney", "Bolívar", "Caracas", "Chavista", "Chola", "Grace", "Joropo", "Little Venice", "Maracaibo", "New Granada", "Revolutionary", "Socialist", "Valencia", "Venezuelan", "Vuvuzela"];
							case "Vietnamese":
								return ["Charlie", "Da Nang", "Hanoi", "Ho Chi", "Indochina", "Me Love You Long Time", "Me So Horny", "Mỹ Lai", "Saigon", "V.C.", "Victor Charlie", "Viet Cong", "Viet", "Vietnamese", "Yuon"];
							case "Vincentian":
								return ["Barrouallie", "Carib War", "Grenadine", "Hairouna", "Kingstown", "Soufrière", "Vincent", "Vincentian", "Vincy", "Windward", "Youloumain"];
							case "Yemeni":
								return ["Aden", "Al-Bar'阿", "福地阿拉伯", "幸福", "希米亚尔", "胡塞", "卡特", "米奈安", "沙漠女王", "红海海盗", "萨那'a", "Sheba", "Yemeni", "Yemenite"];
							case "Zairian":
								return ["Authenticité", "Belgian Congo", "Boma", "Bongo", "Congolese", "Diamond", "Ebola", "Katanga", "Kinshasa", "Leopold", "Léopoldville", "Lubumbashi", "Okapi", "Rubber Farm", "South Kasai", "Zairean", "Zairian"];
							case "Zambian":
								return ["Broken Hill", "Copperbelt", "Grand River", "Kabwe", "Kafue", "Kalambo", "Kaunda", "Kitwe", "Livingstone", "Lusaka", "Northern Rhodesia", "Victoria Falls", "Zambezi", "Zambian"];
							case "Zimbabwean":
								if (slave.race === "white") {
									return ["Altena", "Bush War", "Colonizer", "Mabuno", "Minority Rule", "Rhodesian", "Rhodie", "Salisbury", "Southern Rhodesia", "Zimbabwean"];
								} else {
									return ["Bobojan", "Bulawayo", "Chimurenga", "Grimmy", "Harare", "Kaffir", "Mugabe", "Mujiba", "Nyombie", "Stone House", "Zimbabwean", "Zimbo"];
								}
							default:
								return ["Alien", "Hobo", "Homeless", "Immigrant", "International", "Nomad", "Refugee", "Stateless", "Wanderer"];
						}
					},
					situationDesc: `is ${slave.nationality}. The slave trade is truly international, and no nation is unrepresented among the masses of sex slaves passed from hand to hand like the chattel they are. Most of the old nations are struggling, and even those still in great shape often find their citizens emigrating to the Free Cities. Some of these émigrés 过得不错，另一些则沦为人类牲畜。`,
					applyDesc: `is a little proud of ${his} 国家绰号，以提醒他们自己是谁 ${he} was and a mark that ${he} still has an identity.`,
					notApplyDesc: `realizes that ${his} new identity is truly stateless. In the Free Cities, it does not matter where a slave is from, so long as that slave has value. All slaves belong to the singular nation of the owned, the subordinated, the fucked.`
				});
		}
		if (V.seeRace === 1) {
			switch (slave.race) {
				case "amerindian":
					nickMap.set("amerindian", {
						nicknameArray: ["Aborigine", "Amerindian", "Casino", "Chug", "Deerskin", "Dreamcatcher", "Eskimo Sister", "Eskimo", "Firewater", "First Nations", "Indian Giver", "Indian", "Indigenous", "Indio", "Injun", "Ke-mo Sah-bee", "Malinche", "Métis Mother", "Moccasins", "Native", "Nitchie", "Peace Pipe", "Pocahontas", "Pole Smoker", "Powwow", "Prairie Nigger", "Red", "Redskin", "Reservation", "Savage", "Scalper", "Smoke Signal", "Spirit Animal", "Squaw", "Tiger Lily", "Timber Nigger", "Tipi Warmer", "Tonto", "Totem Pole", "Tribal", "Warpath", "Wigwam"],
						situationDesc: `is amerindian, which is not uncommon given the poverty that still plagues those long-suffering peoples. Slaves casually reference race as much or more than free citizens. They absorb the racial peccadilloes of their owners, and many of them bring prejudices from the old world into their slave lives.`,
						applyDesc: `现在不断被提醒：作为性奴隶 ${he} is judged on ${his} appearance first.`,
						notApplyDesc: `可能会因为你的偏好而感到些许感激，即 ${he} not be defined by ${his} 族裔，但这会被你的善意所激发的更强独立性所抵消。`,
					});
					break;
				case "asian":
					nickMap.set("asian", {
						nicknameArray: ["3DPD", "Almond", "Asian", "Bamboo", "Charlie", "Chinese", "Ching Chong", "Chink", "Chopsticks", "Coolie", "Dink", "Dragon Lady", "E-Sports", "Fortune Cookie", "Fu Manchu", "Gook", "Heathen Chinee", "Jade Empress", "Manila", "Me Love You Long Time", "Me So Horny", "Oriental", "Pancake Face", "Pinoy", "Sideways", "Slant", "Slanteye", "Slope", "Squint", "Thaigirl", "Ting Tong", "Tokyo", "Waifu", "Yellow Fever", "Yellow Peril", "Yellow", "Zip"],
						situationDesc: `is asian, which is not uncommon given the huge population of Asia and the poverty of many countries there. Slaves casually reference race as much or more than free citizens. They absorb the racial peccadilloes of their owners, and many of them bring prejudices from the old world into their slave lives.`,
						applyDesc: `现在不断被提醒：作为性奴隶 ${he} is judged on ${his} appearance first.`,
						notApplyDesc: `可能会因为你的偏好而感到些许感激，即 ${he} not be defined by ${his} 族裔，但这会被你的善意所激发的更强独立性所抵消。`
					});
					break;
				case "black":
					nickMap.set("black", {
						nicknameArray: ["African", "Afro", "Aunt Jemima", "B-Girl", "Basketball", "Black", "Blackass", "Blacked", "Blackie", "Bottom Bitch", "Burrhead", "Cocoa", "Coon", "Cotton", "Dark", "Darky", "Ebony", "Gangsta", "Ghetto", "His Girl Friday", "House Slave", "Jungle Bunny", "Jungle Fever", "Mammy", "Miss", "Missie", "Mulatto", "Mulignan", "N-Word", "Negro", "Negroid", "Never Go Back", "Nigga", "Nigger", "Porch Monkey", "Projects", "Quadroon", "Queen", "Rapper", "Sambo", "Sheboon", "Spade", "Spear Chucker", "Spook", "Uncle Tom", "Welfare Queen"],
						situationDesc: `is black, which is not uncommon given the urban collapse afflicting the first world and the wars raging in Africa. Slaves casually reference race as much or more than free citizens. They absorb the racial peccadilloes of their owners, and many of them bring prejudices from the old world into their slave lives.`,
						applyDesc: `现在不断被提醒：作为性奴隶 ${he} is judged on ${his} appearance first.`,
						notApplyDesc: `可能会因为你的偏好而感到些许感激，即 ${he} not be defined by ${his} 族裔，但这会被你的善意所激发的更强独立性所抵消。`,
					});
					break;
				case "indo-aryan":
					nickMap.set("indo-aryan", {
						nicknameArray: ["Apu", "Aryan", "Babu", "Bhabhi", "Bindi", "Bollywood", "Brown", "Chakra", "Chandala", "Curry Muncher", "Desi", "Dot", "Dothead", "Durga", "Gyp", "Gypsy", "Hajji", "Hare Krishna", "Hindu", "Indian", "Indo-Aryan", "Indo", "Kali Maa", "Kama Sutra", "Kaur", "Mughal", "Offshore", "Paki", "Rajah", "Sati", "Sepoy", "Shanti", "Shopkeep", "Sikh", "Sim Sim Salabim", "Snake Charmer", "Subcontinental", "Swami", "Tigress", "Untouchable", "Yoga", "Zoroastrian", "Zott"],
						situationDesc: `is indo-aryan, which is not uncommon given the poverty in many majority indo-aryan countries, and the near-submersion of some others due to rising sea levels. Slaves casually reference race as much or more than free citizens. They absorb the racial peccadilloes of their owners, and many of them bring prejudices from the old world into their slave lives.`,
						applyDesc: `现在不断被提醒：作为性奴隶 ${he} is judged on ${his} appearance first.`,
						notApplyDesc: `可能会因为你的偏好而感到些许感激，即 ${he} not be defined by ${his} 族裔，但这会被你的善意所激发的更强独立性所抵消。`,
					});
					break;
				case "latina":
					nickMap.set("latina", {
						nicknameArray: ["Adorada", "Arriba", "Banana Republic", "Bandita", "Barrio", "Beaner", "Brown", "Brownie", "Café", "Cartel", "Chica", "Chiquita", "Chola", "Coca", "Cuzinho", "Facil", "Fiery", "Fiesta", "Greaseball", "Greaser", "Hat Dance", "Hispanic", "Latin", "Latina", "Malinche", "Mamacita", "Mestiza", "Mexicali", "One Peso", "Piñata", "Rio Grande", "Salsa", "Señora", "Señorita", "Shakira", "Siesta", "South of the Border", "Spanish", "Spic", "Spicy", "Tacohead", "Tequila", "Wetback", "Yeyo"],
						situationDesc: `is latina, which is not uncommon given the poor state of many Central and South American countries and the long diaspora of poor natives of those areas. Slaves casually reference race as much or more than free citizens. They absorb the racial peccadilloes of their owners, and many of them bring prejudices from the old world into their slave lives.`,
						applyDesc: `现在不断被提醒：作为性奴隶 ${he} is judged on ${his} appearance first.`,
						notApplyDesc: `可能会因为你的偏好而感到些许感激，即 ${he} not be defined by ${his} 族裔，但这会被你的善意所激发的更强独立性所抵消。`,
					});
					break;
				case "malay":
					nickMap.set("malay", {
						nicknameArray: ["Asian Nigger", "Austronesian", "Bumi", "Bumiputera", "Cinnamon", "Durian", "East Indies", "Flip-Flop", "Flying Fish", "Huan-a", "Indon", "Island Hopper", "Islander", "Jakun", "Keling", "Krakatoa", "Kunlun", "Lazy Day", "Madrasa", "Malay", "Malaysian", "Malingsia", "Malon", "Melayu", "Mesoindian", "My Lay", "Nāga", "Nutmeg", "Orang", "Pinoy", "Pribumi", "Rani", "Samudra Kidul", "Sandalwood", "Sarong Party", "Spice Girl", "Spice Islands", "Spice Trade", "Spice", "Trade Winds", "Treehouse"],
						situationDesc: `is malay, which is not uncommon given the ongoing poverty in many majority malay countries, and the serious weather patterns savaging that part of the world. Slaves casually reference race as much or more than free citizens. They absorb the racial peccadilloes of their owners, and many of them bring prejudices from the old world into their slave lives.`,
						applyDesc: `现在不断被提醒：作为性奴隶 ${he} is judged on ${his} appearance first.`,
						notApplyDesc: `可能会因为你的偏好而感到些许感激，即 ${he} not be defined by ${his} 族裔，但这会被你的善意所激发的更强独立性所抵消。`,
					});
					break;
				case "middle eastern":
					nickMap.set("middle eastern", {
						nicknameArray: ["Akbar", "Arab", "Arabian Nights", "Arabian", "Arabush", "Belly Dancer", "Bibi", "Bougnoule", "Brownie", "Caliph", "Camel Jockey", "Chai Girl", "Desert Sun", "Dune Coon", "Dune", "Durka Durka", "Emir", "Flying Carpet", "Genie", "Halal", "Harem Girl", "Hijabi", "Hookah Bar", "Imam", "Jasmine", "Jihadi", "Kebab", "Middle Eastern", "Mideastern", "Moromierda", "Oil Well", "Raghead", "Sand Nigger", "Sand", "Sandy", "Scheherazade", "Sheikh", "Soosmar-Khor", "Third Wife", "Towelhead"],
						situationDesc: `is middle eastern, which is not uncommon given the interminable wars and disruptions in that part of the world. Slaves casually reference race as much or more than free citizens. They absorb the racial peccadilloes of their owners, and many of them bring prejudices from the old world into their slave lives.`,
						applyDesc: `现在不断被提醒：作为性奴隶 ${he} is judged on ${his} appearance first.`,
						notApplyDesc: `可能会因为你的偏好而感到些许感激，即 ${he} not be defined by ${his} 族裔，但这会被你的善意所激发的更强独立性所抵消。`,
					});
					break;
				case "mixed race":
					nickMap.set("mixed race", {
						nicknameArray: ["Bastard", "Chola", "Colonial", "Colored", "Creole", "Criss-Cross", "Crisscross", "Crossbreed", "Cur", "Diverse", "Diversity", "Hāfu", "Half and Half", "Half-breed", "Half-caste", "Hybrid", "Hyphenated", "Illegitimate", "Impure", "Integration", "Interracial", "Love Child", "Melting Pot", "Melungeon", "Mestiza", "Métis", "Miscegenation", "Mix", "Mixed Race", "Mixed Up", "Mixed", "Mongrel", "Mulatto", "Mule", "Multiracial", "Mutt", "Octaroon", "Pardo", "Quadroon", "Remix", "Swirl", "Zambo"],
						situationDesc: `is mixed race, an ethnic makeup that has always been a target for abuse. Slaves of all races can find something about ${him} to dislike. They absorb the racial peccadilloes of their owners, and many of them bring prejudices from the old world into their slave lives.`,
						applyDesc: `现在不断被提醒：作为性奴隶 ${he} is judged on ${his} appearance first.`,
						notApplyDesc: `可能会因为你的偏好而感到些许感激，即 ${he} not be defined by ${his} 族裔，但这会被你的善意所激发的更强独立性所抵消。`,
					});
					break;
				case "pacific islander":
					nickMap.set("pacific islander", {
						nicknameArray: ["Aloha", "Antipodean", "Atoll", "Austronesian", "Boong", "Boonga", "Breadfruit", "Coconut", "Conch Blower", "Grass Skirt", "Hori", "Hula Girl", "Hula Hoop", "Island Girl", "Island Hopper", "Islander", "Kanaka", "Lei", "Longpig", "Melanesian", "Micronesian", "Oceanian", "Oceanic", "Outrigger", "Pacific Islander", "Pacific", "Paradise", "Pasifika", "Pineapple", "Polynesian", "Sea", "Seashell", "South Pacific", "Tiki Torch", "Tourist Trap", "Ukulele"],
						situationDesc: `is a pacific islander, which is not uncommon given wholesale destruction of many countries in that area by the worsening climate. Slaves casually reference race as much or more than free citizens. They absorb the racial peccadilloes of their owners, and many of them bring prejudices from the old world into their slave lives.`,
						applyDesc: `现在不断被提醒：作为性奴隶 ${he} is judged on ${his} appearance first.`,
						notApplyDesc: `可能会因为你的偏好而感到些许感激，即 ${he} not be defined by ${his} 族裔，但这会被你的善意所激发的更强独立性所抵消。`,
					});
					break;
				case "catgirl":
					nickMap.set("catgirl", {
						nicknameArray: ["Ace", "Bandit", "Bastet", "Bubbles", "Butterscotch", "Cheshire", "Clawdia", "Cupcake", "Cutie", "Dottie", "Dandelion", "Fluffy", "Furball", "Garfield", "Ginger", "Griddlebone", "Grizabella", "Hairball", "Jennyanydots", "Jellicle", "Jemima", "Kitten", "Lynx", "Macavity", "Meow", "Nala", "Neko", "Nyan", "Old Deuteronomy", "Oreo", "Panther", "Puma", "Tabby", "Tiger", "Tigger", "Twitchy", "Simba", "Spots", "Stormy", "Sunshine", "Whiskers", "Ziggy"],
						situationDesc: `is a cat${girl}, a highly unusual result of advanced genetic engineering in the postmodern age. Their pronounced cat-like features mark them apart from the rest of your slaves, from the twitching, sensitive ears to the light coating of silky fur across their body, and tend to be the first thing anyone notices when looking at them.`,
						applyDesc: `如今有一个持续而羞辱性的提醒，即他们的猫科特征定义了 ${him} above all else.`,
						notApplyDesc: `对你决定不定义似乎相当矛盾 ${him} by ${his} catlike nature. ${He} 只是朝你喵了一声，那声音可以被理解为感激，也可以被理解为恼火。`,
					});
					break;
				case "semitic":
					nickMap.set("semitic", {
						nicknameArray: ["Abie", "Abrahamic", "Baal Worshipper", "Biblical", "Canaanite", "Dead Sea", "Golden Calf", "Good Samaritan", "Goy Toy", "Hebrew", "Heeb", "Holy land", "Hymie", "Inanna", "Ishtar", "Jew", "Kike", "Kosher", "Levantine", "Lilith", "Lost Ark", "Mocky", "Ms. Jew Booty", "Nephilim", "Oven Dodger", "Oy Vey", "Philistine", "Qedesha", "Rabbi", "Red Sea", "Salome", "Semite", "Semitic", "Sheeny", "Shylock", "Sodom and Gomorrah", "Triple Parentheses", "Whore of Babylon", "Yid"],
						situationDesc: `is semitic, which is not uncommon given the many conflicts in countries with semitic minorities. Slaves casually reference race as much or more than free citizens. They absorb the racial peccadilloes of their owners, and many of them bring prejudices from the old world into their slave lives.`,
						applyDesc: `现在不断被提醒：作为性奴隶 ${he} is judged on ${his} appearance first.`,
						notApplyDesc: `可能会因为你的偏好而感到些许感激，即 ${he} not be defined by ${his} 族裔，但这会被你的善意所激发的更强独立性所抵消。`,
					});
					break;
				case "southern european":
					nickMap.set("southern european", {
						nicknameArray: ["Aphrodite", "Aquiline", "Bella", "Classical", "Dago", "Doña", "Fine Wine", "Fuhgeddaboudit", "Garlic Breath", "Garlic Goon", "Ginzo", "Goomah", "Goombah", "Greaseball", "Greaser", "Grecian", "Guidette", "Guido", "Guinea", "Hand Talker", "Imperial", "Infamis", "Latin", "Lupa", "Mafioso", "Marble Column", "Mediterranean", "Mediterranid", "Meretrix", "Odalisque", "Olive Oil", "Olive", "Pizzahead", "Pope", "Riviera", "Roman Nose", "Roman", "Southern European", "Southie", "Toga Party", "Venus", "Wog", "Wop"],
						situationDesc: `is southern european, which is not uncommon given the endemic corruption and political collapse in that part of the world. Slaves casually reference race as much or more than free citizens. They absorb the racial peccadilloes of their owners, and many of them bring prejudices from the old world into their slave lives.`,
						applyDesc: `现在不断被提醒：作为性奴隶 ${he} is judged on ${his} appearance first.`,
						notApplyDesc: `可能会因为你的偏好而感到些许感激，即 ${he} not be defined by ${his} 族裔，但这会被你的善意所激发的更强独立性所抵消。`,
					});
					break;
				case "white":
					nickMap.set("white", {
						nicknameArray: ["Albino", "Ang Mo", "Bleached", "Casper", "Caucasian", "Caucasoid", "Cracker", "Cumskin", "Dixie", "Down Home", "Duchess", "Euro Trash", "Europa", "European", "Farang", "Ghost", "Grits", "Gweilo", "Hick", "Hillbilly", "Hollywood", "Honky", "Ice Monkey", "Ice Queen", "Klanswoman", "Mayo", "Memphis", "Pale", "Paleface", "Paleskin", "Pasty", "Peckerwood", "Princess", "Redleg", "Snowflake", "Sunburnt", "Top Dollar", "Valley Girl", "Vanilla", "Vegas", "White Bread", "White Devil", "White Trash", "White", "Whitey", "Wigger", "Wypipo", "Xanthochroic", "Yankee"],
						situationDesc: `is white, which is not uncommon given the collapse of many erstwhile first world nations into depression and the proximity of many Free Cities to majority white areas. Slaves casually reference race as much or more than free citizens. They absorb the racial peccadilloes of their owners, and many of them bring prejudices from the old world into their slave lives.`,
						applyDesc: `现在不断被提醒：作为性奴隶 ${he} is judged on ${his} appearance first.`,
						notApplyDesc: `可能会因为你的偏好而感到些许感激，即 ${he} not be defined by ${his} 族裔，但这会被你的善意所激发的更强独立性所抵消。`,
					});
					break;
			}
		}
		if (slave.boobs <= 300) {
			nickMap.set("flat", {
				nicknameArray: ["A-Cup", "DFC", "Flat", "Flats", "Flatty", "Ironing Board", "Itty Bitty", "Kansas", "Mastectomy", "Mosquito Bites", "Pettanko", "Plank", "Tank Top", "Undersized"],
				situationDesc: `几乎没有什么胸部可言, ${he} is completely flat. The slave society of the Free Cities tends to follow average male desires, which is to say that many slaves find themselves carrying comically oversized breasts. It's natural that slaves required to carry such burdens should resent ${him}.`,
				applyDesc: `进一步认为胸部应该美妙地平坦，并且对你并不打算给予的更多证据感到些许宽慰 ${his} breasts the size of ${his} head any time soon.`,
				notApplyDesc: `realizes that ${his} 形态未必是出于某种总体规划，而且你可能会认为改变它是合适的; ${he} 开始对远程手术感到忧虑。`,
			});
		} else if (slave.boobs >= 800) {
			nickMap.set("boobs", {
				nicknameArray: ["Airbags", "Bazookas", "Boob", "Boobs", "Bosom", "Bouncing", "Bouncy", "Bristols", "Busty", "Buxom", "Charlies", "Chounyuu", "Funbags", "Hooters", "Jugs", "Knockers", "Macromastic", "Megaboobs", "Melons", "Norks", "Oppai", "Pillows", "Stacked", "Tatas", "Titties", "Titty", "Top Heavy", "Udders"],
				situationDesc: `has large breasts. Pointing this out is about as observant as describing the sky as blue. When ${he} enters a room, they precede ${him}. 当 ${he} takes it doggy style, they prop ${him} up. Other slaves are envious of the attention ${he} 得到的眷顾，并庆幸自己不必承担这样的负担。`,
				applyDesc: `was of course proud of ${his} huge breasts before this new nickname. Now, though, ${he} 把它们当作一种标志来接受。`,
				notApplyDesc: `接受拥有硕大乳房并不会让 ${him} special, since what's important is ${his} holes, not ${his} boobs.`,
			});
		}
		if (slave.weight > 30) {
			nickMap.set("chubby", {
				nicknameArray: ["Ample", "BBW", "Bloated", "Chubby", "Chubster", "Chunky", "Curvy", "Double Wide", "Fat", "Feedee", "Hambeast", "Jabba", "Jiggles", "Jiggly", "Jumbo", "Landwhale", "Love Handles", "Plump", "Plush", "Rotund", "Rubenesque", "Thicc", "Thick", "Tubby", "Whale"],
				situationDesc: `is carrying a little extra weight. The cruelty of life as a slave increases your property's willingness to do cruelty where they can get away with it — 别人传给他们的东西，他们会再传给其他人 — so ${he} finds ${himself} mocked for ${his} size.`,
				applyDesc: `knows that being fat makes ${him} less valuable on the market, but ${he} begins to accept that ${he}'暂时只能忍受胖乎乎的样子了。`,
				notApplyDesc: `believes that this means ${he}'很快就得减肥了，导致 ${him} some trepidation.`,
			});
			if (slave.weight > 100) {
				nickMap.set("fat", {
					nicknameArray: ["Bed Breaker", "Beluga", "Blimp", "Bloated", "Buffet Closer", "Chunky", "Cow", "Double Wide", "Extra Thicc", "Fat", "Fatass", "Fatso", "Fatty", "Feedee", "Hambeast", "Hippo", "Jabba", "Jiggles", "Jiggly", "Jumbo", "Lap Crusher", "Lardy", "Piggy", "Roller", "Scale Breaker", "Smothers", "SSBBW", "Thud", "Tubby", "Whale"],
					situationDesc: `is carrying a lot of extra weight. The cruelty of life as a slave increases your property's willingness to do cruelty where they can get away with it — 别人传给他们的东西，他们会再传给其他人 — so ${he} finds ${himself} mocked for ${his} size.`,
					applyDesc: `knows that being obese makes ${him} less valuable on the market, but ${he} begins to accept that ${he}'只能暂时忍受变胖了。`,
					notApplyDesc: `believes that this means ${he}'很快将不得不减掉大量体重，导致 ${him} some trepidation, though deep down ${he} 希望你直接把它吸出来，而不是做出 ${him} run.`,
				});
			}
		}
		if (slave.muscles > 30) {
			nickMap.set("muscles", {
				nicknameArray: ["Amazon", "Bodybuilder", "Buff", "Gargantua", "Giant", "Gunshow", "Gymrat", "Huge", "Muscle Barbie", "Muscles", "Muscular", "Prepare Yourself", "Protein Shake", "Red Sonja", "Ripped", "She-Hulk", "Snu-Snu", "Strong", "Tank", "Toned", "Warrior Queen", "Weightlifter", "Wonder Woman"],
				situationDesc: `is a big ${girl}. ${His} 巨大的肌肉并非人人都喜欢，但它们相当引人注目，并且能带来 ${him} some interesting sexual possibilities that wouldn't work with, for example, a sex slave not capable of supporting ${his} 长时间用一只手支撑自身体重。 ${He} 已成为你其他奴仆既钦佩又嫉妒的对象。`,
				applyDesc: `is happy with ${his} nickname; any embarrassment ${he} 对自己宛如雕像的外形可能曾有过的感受，如今变成了一股自豪。 ${He}'确信这就是你想要的方式 ${him}.`,
				notApplyDesc: `无论发生什么，始终都是性奴隶，从始至终，永远如此 ${his} one-rep max is.`,
			});
		}
		if (slave.ID === V.HeadGirlID) {
			nickMap.set("Head Girl", {
				nicknameArray: ["Boss", "Bossy", "Bottom Bitch", "Captain", "Chief", "Commander", "Deputy", "Favorite", "Head Girl", "Head Honcho", "Head", "House Slave", "Lieutenant", "Major", "Mistress", "Mrs.", "Number Two", "On Your Knees", "Overseer", "Prefect", "Second in Command", "Sergeant", "Top", "Understudy", "Vice"],
				situationDesc: `occupies a place in the hierarchy of your penthouse that is certainly one which encourages nicknaming. Your other slaves view ${him} 带着嫉妒、崇拜、效仿与不安交织的目光。 ${He} is someone to curry favor with, to offer sexual favors, and at times someone to avoid. To the devoted slave ${his} closeness to you is enviable; to the rebellious slave ${his} 与您结盟属于背叛。`,
				applyDesc: `早已引以为傲且感到满意 ${his} exalted position, but now ${he} is all the more so. ${He} 一直暗自担心这只是暂时的，但 ${his} 如今在你右手边的位置已成为……的一部分 ${his} name.`,
				notApplyDesc: `begins to fear a little that ${he} 有朝一日可能会被取代，因为你认为不该将 ${his} place a part of ${his} name.`,
			});
		} else if (slave.ID === V.BodyguardID) {
			nickMap.set("Bodyguard", {
				nicknameArray: ["Aegis", "Amazon", "Athena", "Battle", "Bloody", "Body Armor", "Bodyguard", "Diana", "Guard", "Gunsmoke", "Hired Gun", "Mercenary", "Officer", "Paladin", "Protection", "Secret Service", "Security", "Soldier", "Terminatrix", "Threat Neutralizer", "Warrior", "Widow"],
				situationDesc: `divides your other slaves. ${He} 一副令人望而生畏的身影，穿着普通的奴隶服装，明显可供性使用，但身上还横挎着一把剑 ${his} back and an automatic weapon at ${his} hip. Some revere ${his} 独特的责任职位，而其他人则嘲笑……到了何种地步 ${he} 越出了性奴役的界限。`,
				applyDesc: `knew a while ago that ${he} was likely to spend some time shadowing your every move. But now, ${he} 明白不仅你的生命处于 ${his} ${hasBothArms(slave) ? 'hands' : 'hand'}, it is going to remain so. ${He} 几乎对这份责任感到敬畏。`,
				notApplyDesc: `realizes to ${his} apprehension that ${he} 也许有一天会再次成为一个单纯的性奴，因 ${his} holes rather than for ${his} swords${woman}ship.`,
			});
		} else if (slave.ID === V.ConcubineID) {
			nickMap.set("Concubine", {
				nicknameArray: ["Beauty", "Bed Wench", "Bed", "Cicisbeo", "Co-Wife", "Cohabitant", "Common-Law", "Concubine", "Contessa", "Empress", "Fuck Buddy", "Girlfriend", "Goomah", "Grass Widow", "Harem Queen", "Kept", "Lover", "Master", "Missus", "Mistress", "Mrs.", "Paramour", "Partner", "Pilegesh", "Polygamized", "Princess", "Queen", "Side Piece", "Sidechick", "Spouse", "Strumpet", "Wife", "Wifelet", "Wifey"],
				situationDesc: `occupies a place in the hierarchy of your penthouse that is certainly one which encourages nicknaming. Your other slaves view ${him} 带着既嫉妒又钦佩的心情。 ${He} 享有首席女仆的大部分奢华待遇，却毫无责任，而且所有 ${he} 她在这个尊贵位置上所要做的，就是让你的性满足保持 ${his} prime goal.`,
				applyDesc: `早已引以为傲且感到满意 ${his} exalted position, but now ${he} is all the more so. ${He} 一直暗自担心这只是暂时的，但 ${his} 在你床上的位置如今已成为 ${his} name.`,
				notApplyDesc: `begins to fear a little that ${he} 有朝一日可能会被取代，因为你认为不该将 ${his} place a part of ${his} name.`,
			});
		} else if (slave.ID === V.AttendantID) {
			nickMap.set("Attendant", {
				nicknameArray: ["Attendant", "Bath Girl", "Bath", "Bathing Beauty", "Body Wrapper", "Healer", "Healing Hand", "Helping Hand", "Hot Springs", "Hot Tub", "Masseuse", "Mist Queen", "Misty", "Saunagirl", "Spa Day", "Spa Mother", "Spa", "Steam Queen", "Sweat Lodge", "Warm Water"],
				situationDesc: `is loved by almost every slave in your penthouse. Getting a chance to go and spend some time in ${his} 水疗是一种美妙的享受，奴隶们愿意为此非常努力地工作。 ${He}'很愿意帮助她们获得性释放，但大多只是提供些许照料，并耐心倾听她们的烦恼。`,
				applyDesc: `喜欢帮助你的女孩们，并很高兴得知这一角色是……的一部分 ${his} name now.`,
				notApplyDesc: `is a bit sad that ${his} role isn't part of ${his} name, since ${he} 喜欢帮助你的女孩们，现在想知道是否 ${he}'将被允许继续这样做。`,
			});
		} else if (slave.ID === V.MatronID) {
			nickMap.set("Matron", {
				nicknameArray: ["Amah", "Au Pair", "Ayah", "Baby Farmer", "Babysitter", "Caretaker", "Childminder", "Daycare", "Governess", "Houseparent", "Mama", "Matron", "Mommy", "Mother", "Nanny", "Nursemaid", "Nursery", "Orphanotrophos", "Pacifier", "Stork", "Supernanny"],
				situationDesc: `在确保……的孩子们方面发挥着非常重要的作用 ${V.arcologies[0].name} 成长为对你而言完美的奴隶。`,
				applyDesc: `is excited and proud when ${he} learns that ${his} 在你的生态建筑中的职位是……的一部分 ${his} name now.`,
				notApplyDesc: `is a bit sad that ${his} role isn't part of ${his} name, since ${he} 喜欢照顾孩子，现在想知道是否…… ${he}'将被允许继续这样做。`,
			});
		} else if (slave.ID === V.MadamID) {
			nickMap.set("Madam", {
				nicknameArray: ["Abbess", "Bawd", "Boss Bitch", "Brothel Queen", "Brothel-Keeper", "Fishmonger", "Flesh-Peddler", "Hustler", "Mack Mommy", "Madam", "Manager", "Middle Woman", "Miss Kitty", "Mother", "Nookie Bookie", "Operator", "Panderer", "Pimp Hand", "Pimp Queen", "Pimp", "Pimparella", "Procurer", "Procuress", "Queen Bitch", "Saleswoman", "Solicitor", "Third Party", "Trafficker", "Whore Queen", "Whorehousekeeper", "Whoremonger"],
				situationDesc: `对于一个奴隶而言，所处的立场异常负责且务实。 ${He} runs ${his} whores' lives with almost total control, overseeing the sale of their bodies day in, day out. Some resent ${him}, some love ${him}, but all depend on ${him}.`,
				applyDesc: `喜欢经营妓院，并很高兴得知这一角色是……的一部分 ${his} name now.`,
				notApplyDesc: `is a bit sad that ${his} role isn't part of ${his} name, since ${he} 喜欢经营妓院，现在想知道是否 ${he}'将被允许继续这样做。`,
			});
		} else if (slave.ID === V.djID) {
			nickMap.set("DJ", {
				nicknameArray: ["Arcology Idol", "Bass Drop", "Bass Slut", "Bass", "Bassgirl", "Beatmatcher", "Booth", "Celebutante", "Club Idol", "Club Princess", "Club Queen", "Deejay", "Disc Jockey", "Discaire", "DJ Whore", "DJ", "EP", "LP", "Mixer", "Music Master", "Radio", "Record Player", "Subwoofers", "SuperBass", "Turntables"],
				situationDesc: `has a leadership role that requires decisiveness and discretion, but has to maintain a role of flirtatiousness and fun, at the same time. Other slaves marvel at how ${he} 一会儿必须向另一个骚货发号施令，一会儿又对着某位显要公民少女般地咯咯笑。`,
				applyDesc: `享受成为最受崇拜的 ${girl}奴隶之一，身处生态建筑中，并且很高兴得知这一角色是……的一部分 ${his} name now.`,
				notApplyDesc: `is a bit sad that ${his} role isn't part of ${his} name, since ${he} 喜欢成为最受崇拜的 ${girl}奴隶之一，身处生态建筑中，现在想知道是否 ${he}'将被允许继续这样做。`,
			});
		} else if (slave.ID === V.RecruiterID) {
			nickMap.set("Recruiter", {
				nicknameArray: ["Abductor", "Agent", "Cam Queen", "Cam", "Camgirl", "Collector", "Employer", "Fraudster", "Headhunter", "Honeypot", "Honeytrap", "Interviewer", "Job Fair", "Kidnapper", "Recruiter", "Recruitment Tool", "Scout", "Slavecatcher", "Slaver", "Snake", "Spider", "Trapper", "Trickster"],
				situationDesc: `is fundamentally a liar, in ${his} role as recruiter. ${He} 必须不断地撒谎——即便不是主动捏造，也至少是靠隐瞒——向所有对奴隶制感兴趣的人讲述做你的奴隶的一切好处，同时略去性奴役这一根本现实。`,
				applyDesc: `喜欢看着女孩们从屏幕上的面孔变成同为性奴的伙伴，也很高兴得知这一角色是⟦0⟧的一部分 ${his} name now.`,
				notApplyDesc: `is a bit sad that ${his} role isn't part of ${his} name, since ${he} 喜欢让女孩们从屏幕上的面孔变成同为性奴的伙伴，如今想知道是否 ${he}'将被允许继续这样做。`,
			});
		} else if (slave.ID === V.WardenessID) {
			nickMap.set("Wardeness", {
				nicknameArray: ["Boss", "Captor", "Chief", "Cop", "Copper", "Dogcatcher", "Governor", "Inquisitrix", "Interrogatrix", "Jail", "Jaileress", "Keeper", "Nightstick", "Officer", "Overseer", "Prison Queen", "Prison", "Rapist", "Screw", "Sheriff", "Snake", "Spider", "Stoolie", "Turnkey", "Warden", "Wardeness"],
				situationDesc: `在你的奴隶中或许是最遭人憎恨的角色。 ${His} charges hate ${him}, of course. But almost every slave who was once one of ${his} charges hates ${him} 也是如此，因为他们没有忘记如何 ${his} 一时兴起曾是他们的法律。`,
				applyDesc: `喜欢有一排关满奴隶的牢房供其虐待，并且很高兴得知这一角色是⟦0⟧的一部分 ${his} name now.`,
				notApplyDesc: `is a bit sad that ${his} role isn't part of ${his} name, since ${he} 喜欢有一排关满奴隶的牢房供其虐待，现在想知道是否 ${he}'将被允许继续这样做。`,
			});
		} else if (slave.ID === V.MilkmaidID) {
			nickMap.set("Milkmaid", {
				nicknameArray: ["Cattle Driver", "Cowgirl", "Cowhand", "Cowpoke", "Cream Queen", "Dairy Queen", "Dairy", "Farm", "Milker", "Milking Machine", "Milkmaid", "Milktugger", "Milkwoman", "Rancher", "Squeezer", "Strong Hands", "Teat Puller", "Udder Lover"],
				situationDesc: `has a physically demanding and emotionally rewarding role. It's hard work, hauling milk and shifting cows all day, but ${his} stock love ${him}. 当你完全依赖一个人时，很难不爱上对方。`,
				applyDesc: `尽管工作辛苦，仍喜欢做挤奶女工，并很高兴得知这一角色是……的一部分 ${his} name now.`,
				notApplyDesc: `is a bit sad that ${his} role isn't part of ${his} name, since ${he} 尽管工作辛苦，还是喜欢做挤奶女工，现在想知道是否…… ${he}'将被允许继续这样做。`,
			});
			if (slave.dick > 5 && canPenetrate(slave) && cumSlaves().length > 3) {
				nickMap.set("Collectrix", {
					nicknameArray: ["Anal Retentive", "Ass Fiend", "Booty Warrior", "Buggerer", "Buttfucker", "Collectrix", "Cum Queen", "Extractrix", "Fucker", "Fudge Packer", "Milker", "Orgasmotron", "Prostate Masseuse", "Prostate Poker", "Rear Poker", "Sod Off", "Sodomizer"],
					situationDesc: `is required to fuck more exhaustingly than any other slave in the arcology. It's one thing to take dick all day; it's quite another to be expected to constantly massage prostates to orgasm. Naturally, the other slaves notice.`,
					applyDesc: `真的很喜欢被要求不停地操屁股，并很高兴得知这一角色是……的一部分 ${his} name now.`,
					notApplyDesc: `is a bit sad that ${his} role isn't part of ${his} name, since ${he} 喜欢被要求不停地操屁股，现在想知道是否 ${he}'将被允许继续这样做。`,
				});
			}
		} else if (slave.ID === V.FarmerID) {
			nickMap.set("Farmer", {
				nicknameArray: ["Agriculturalist", "Country", "Cropper", "Farmer", "Feeder", "Fertilizer", "Gardener", "Green Thumb", "Harvest Moon", "Harvester", "Hay Bale", "Hick", "Laborer", "Old McDonald", "Peasant", "Pesticide", "Planter", "Rancher", "Reaper", "Redneck", "Rural", "Sharecropper", "Sower", "Tender", "Tiller", "Tractor Pull"],
				situationDesc: `has a very physically demanding role. It's hard work, tending to crops and animals all day, but ${he} loves it.`,
				applyDesc: `尽管要不停地劳作，却喜欢当农民，并且很高兴得知这个角色是其中一部分 ${his} name now.`,
				notApplyDesc: `is a bit sad that ${his} role isn't part of ${his} name, since ${he} 尽管要不停地劳作，却喜欢当农民，现在想知道是否 ${he}'将被允许继续这样做。`,
			});
		} else if (slave.ID === V.StewardessID) {
			nickMap.set("Stewardess", {
				nicknameArray: ["Chamberlain", "Clean Queen", "Concierge", "Head Maid", "Head Servant", "Housekeeper", "Housemistress", "Inspectrix", "Maid Boss", "Majordomo", "Martinet", "Perfectionist", "Sanitizer", "Scrubber", "Stewardess", "Top Mop"],
				situationDesc: `might consider ${his} role boring, if ${he} weren't allowed to use sexual abuse as a correction for poor work. As it is, ${his} 性方面的主动作风招来了仆人们的大量公开议论和不少私下里的迷恋。`,
				applyDesc: `喜欢掌管家务事，尤其是因为 ${he}'被允许使唤仆人了，并且很高兴得知这一角色是……的一部分 ${his} name now.`,
				notApplyDesc: `is a bit sad that ${his} role isn't part of ${his} name, since ${he} 喜欢掌管家务事，尤其是因为 ${he}'被允许使唤仆人了，现在则想知道是否 ${he}'将被允许继续这样做。`,
			});
		} else if (slave.ID === V.SchoolteacherID) {
			nickMap.set("Schoolteacher", {
				nicknameArray: ["Classroom", "Dean", "Educator", "Extra Credit", "Headmistress", "Pedagogue", "Principal", "Profesora", "Professor", "Ruler", "Schoolmarm", "Schoolmistress", "Schoolteacher", "Sensei", "Shiny Apple", "Teach", "Teacher", "Tutor"],
				situationDesc: `might consider ${his} role boring, if ${he} weren't allowed to use sexual abuse as a correction for poor attentiveness. As it is, ${his} 性方面的强势引来学生们诸多公开议论，也令一些人在私下心生迷恋。`,
				applyDesc: `likes teaching, especially because ${he}'被允许使用学生，并欣然得知这一角色是其中的一部分 ${his} name now.`,
				notApplyDesc: `is a bit sad that ${his} role isn't part of ${his} name, since ${he} likes teaching, especially because ${he}'被允许使用学生，如今想知道是否 ${he}'将被允许继续这样做。`,
			});
		} else if (slave.ID === V.NurseID) {
			nickMap.set("Nurse", {
				nicknameArray: ["Candy Striper", "Doc", "Doctor", "Dr.", "Healer", "Hospital Hottie", "Life Support", "M.D.", "Medic", "Medicine Woman", "Nurse", "Pill Peddler", "Pill Pusher", "Placebo", "Practitioner", "Quack", "Sawbones", "Snake Oil", "Surgeon"],
				situationDesc: `might consider ${his} role boring, if ${he} weren't allowed to use sexual abuse as a correction for poor health. As it is, ${his} 性方面的强势引来病人们诸多公开议论，也令一些人在私下心生迷恋。`,
				applyDesc: `likes being a nurse, especially because ${he}'被允许使用这些病人，并高兴地得知这个角色属于其中一部分 ${his} name now.`,
				notApplyDesc: `is a bit sad that ${his} role isn't part of ${his} name, since ${he} likes being a nurse, especially because ${he}'被允许使用这些病人，现在想知道是否 ${he}'将被允许继续这样做。`,
			});
		} else if (slave.ID === V.LurcherID) {
			nickMap.set("Lurcher", {
				nicknameArray: ["Athlete", "Bloodhound", "Bloodsport", "Cardio", "Catcher", "Courser", "Fetch", "First Place", "Greyhound", "Hound", "Hunter", "Lurcher", "Poacher", "Race Queen", "Racehound", "Racer", "Runner", "Sighthound", "Speedy", "Sprinter", "Tackler"],
				situationDesc: `is a lurcher in the regular coursing races held by the Coursing Association. The slaves fortunate enough to have never experienced these events learn of them through hearsay, so ${his} 这一职位伴随着极大的恶名与嫉妒`,
				applyDesc: `喜欢当诱饵，尤其是因为 ${he}'被允许对捕获的兔子做的事，并且很高兴得知这一角色是……的一部分 ${his} name now.`,
				notApplyDesc: `is a bit sad that ${his} role isn't part of ${his} name, since ${he} 喜欢当诱饵，尤其是因为 ${he}'被允许对捕获的兔子做的事，现在想知道是否…… ${he}'将被允许继续这样做。`,
			});
		} else if (slave.assignment === Job.SUBORDINATE) {
			nickMap.set("server", {
				nicknameArray: ["Bedwarmer", "Bottom Rung", "Bottom", "Doormat", "Girltoy", "Group Whore", "House Slave", "Kick Me", "Lovergirl", "Please No", "Rapebait", "Servant", "Server", "Servile", "Slave Slut", "Sub", "Submissive"],
				situationDesc: `在你顶层公寓的等级体系中占有一席之地，几乎需要一个昵称。 ${He} 处于最底层中的最底层，甚至低于你的其他奴隶。 ${He} 是一个可怜的生灵，与许多性欲旺盛的人——奴隶和自由人——生活在一起，他们全都有权向……要求任何他们想要的性服务 ${him}.`,
				applyDesc: `has become almost proud of ${his} strange, exhausting situation. ${Hers} 并不是奴隶们安于本分的斗争，因为 ${he} knows ${hers}. It is on the bottom.`,
				notApplyDesc: `开始有点希望，也许 ${he} can rise beyond ${his} current station.`,
			});
		}
		if (slave.nipples === "huge" || slave.nipples === "puffy") {
			nickMap.set("nipples", {
				nicknameArray: ["Bullets", "Buttons", "Cold Weather", "Dicknipples", "Erect", "Eye Hazard", "Milk Taps", "Nipples", "Nippy", "Nips", "Pointers", "Pointy", "Pokers", "Puffy", "Spikes", "Teats", "THO", "Tips", "Titclits"],
				situationDesc: `has a pair of nipples that are hard to ignore. Whenever ${he}'性兴奋时，它们会骄傲地从 ${his} chest. As a result, it's totally impossible for ${him} to conceal arousal. When ${he}'s ready for it, ${his} 大乳头让全世界都知道 ${he}'s easy.`,
				applyDesc: `对这个绰号感到自豪，几乎到了好笑的程度。 ${He} flaunts ${his} nipples in a way ${he} didn't before.`,
				notApplyDesc: `accepts that ${his} nipples are just another part of ${him}, and that if ${he} pokes those who fuck ${him} 传教士体位时有点……那也没关系。`,
			});
		} else if (slave.nipples === "fuckable") {
			nickMap.set("nippleCunts", {
				nicknameArray: ["Areola Hole", "Bonus Holes", "Cuntnipples", "Fuck Ducts", "Fuckable Nipples", "Milk Ducts", "Nip Holes", "Nip Slipped", "Nipple Cunts", "Nipple Fucked", "Nipplejob", "Nippussy", "Titjob"],
				situationDesc: `有一对不起眼的乳头，却隐藏着不同寻常的秘密: They can take a dick as well as any other hole can. This previously impossible talent is a source of both envy and disgust, and as such, ${he} often finds ${himself} 在任何围绕乳房的讨论中都处于中心地位。`,
				applyDesc: `对这个绰号感到自豪，几乎到了好笑的程度。 ${He} flaunts ${his} fuckable nipples in a way ${he} didn't before.`,
				notApplyDesc: `accepts that ${his} 乳头不过是另一对可供操弄的洞，位于 ${his} body, nothing more.`,
			});
		}
		if (slave.areolae > 2) {
			nickMap.set("areolae", {
				nicknameArray: ["Areolae", "Areolar", "Areolas", "Broad Based", "Cans", "Dark Circles", "Dinner Plates", "Flapjacks", "Fried Eggs", "Headlamps", "Headlights", "Highbeams", "Pancakes", "Pepperoni", "Rounders"],
				situationDesc: `has areolae broader than many slaves' entire breasts. Some slaves find them unattractive, making them an easy target for mockery; others like them, and playfully torment ${him} by giving ${him} a nickname based on them.`,
				applyDesc: `对这个绰号感到自豪，几乎到了好笑的程度。 ${He} flaunts ${his} 欣然拥有美丽的宽大乳晕，中央的乳头硬挺。`,
				notApplyDesc: `accepts that ${his} 宽大的乳晕不过是又一处属于 ${him}, just like ${his} big tits.`,
			});
		}
		if (slave.lips > 40) {
			nickMap.set("lips", {
				nicknameArray: ["Beestung", "Cakehole", "Chops", "DSLs", "Ducklips", "Facepussy", "Fat Lips", "Kisser", "Kissing Booth", "Kissy", "Lip Gloss", "Lippy", "Lips", "Lipstick", "Mwah", "Pillows", "Rims", "Smackers", "Smooches", "Soup Coolers", "Sucker", "Suckles", "Sucky-Sucky"],
				situationDesc: `has lovely lips. They're so big ${he} 几乎连话都说不清楚，甚至还妨碍 ${his} ability to communicate any facial expression other than a desire to be facefucked. This is appropriate, as ${he} 花大量时间被人口交插脸。`,
				applyDesc: `accepts that ${his} big lips define ${him}. Even more than before, ${he} presents ${his} mouth for oral sex whenever ${he} flirts, and ${he} views ${his} throat as ${his} primary sexual organ.`,
				notApplyDesc: `accepts that ${his} mouth is only one of ${his} 的洞，以及作为性奴隶 ${he}'会在所有地方都被插入肉棒，即使 ${his} lips are huge.`,
			});
		}
		if (slave.vagina === 0) {
			nickMap.set("virgin", {
				nicknameArray: ["Abstinent", "Callow", "Celibate", "Chaste", "Chastity", "Cherry", "Clean", "Cloistered", "Doomed", "Flower", "Innocent", "Maiden", "Pristine", "Pucelle", "Pure", "Unbroken", "Unfucked", "Unicorn Bait", "Unspoilt", "Untouched", "Vestal", "Virgin", "Virginal"],
				situationDesc: `has never had vanilla sex. This is not unusual in the Free Cities, since many slaveowners value and preserve virginity. Virgins form a separate class of sorts among slaves. Some of them even dislike their status, as having a virgin pussy can often result in a tired tongue or a sore butt.`,
				applyDesc: `understands that it's ${his} 命运让她保持更久未被开苞，并且加倍 ${his} efforts to do better with ${his} other parts.`,
				notApplyDesc: `dreads and anticipates the day when ${he}'ll lose ${his} 珍贵的珍珠，并获得另一种取悦男人的方式。`,
			});
		}
		if (slave.preg >= 37) {
			if (slave.broodmother > 1) {
				nickMap.set("hyperbroodmother", {
					nicknameArray: ["Baby Factory", "Bakery", "Bloated", "Breeder", "Broodmother", "Bursting", "Factory", "Hyperbroodmother", "Mother", "Naedoko", "Nursery", "Seedbed", "Seeded", "Stuffed", "Tentacle Raped"],
					situationDesc: `is a Broodmother. ${His} belly is enormous, unavoidable evidence that ${his} 一生都献给了生育孩子。 ${His} 紧绷的腹部不断隆起并蠕动，源于 ${his} brood writhing within ${him} 而且完全有可能的是 ${he} may pop.`,
					applyDesc: `takes a bit of solace from ${his} new hope in ${his} nickname that ${he} 将保持良好状态，不必担心 ${his} pregnancy draining ${him}, but also a bit of fear from ${his} suspicion that ${he}'ll remain this way until ${he} dies or ${his} body is used up.`,
					notApplyDesc: `understands that ${he} 应像你的其他任何奴隶一样服从、干活和挨操，无论有多大 ${his} pregnancy is.`,
				});
			} else if (slave.broodmother === 1) {
				nickMap.set("broodmother", {
					nicknameArray: ["Baby Factory", "Bakery", "Bloated", "Breeder", "Broodmother", "Factory", "Mother", "Naedoko", "Nursery", "Seeded", "Stuffed"],
					situationDesc: `is a Broodmother. ${His} belly is enormous, unavoidable evidence that ${his} 一生都献给了生育孩子。 ${His} taut belly is stuffed with ${his} 不断生育，而且每生出一个孩子后都几乎不会缩小 ${him}.`,
					applyDesc: `takes a bit of solace from ${his} new hope in ${his} nickname that ${he} 将保持良好状态，不必担心 ${his} pregnancy draining ${him}, but also a bit of fear from ${his} suspicion that ${he}'ll remain this way until ${he}'s out of eggs.`,
					notApplyDesc: `understands that ${he} 应像你的其他任何奴隶一样服从、干活和挨操，无论有多大 ${his} pregnancy is.`,
				});
			}
		}
		if (slave.bellyPreg >= 300000) {
			nickMap.set("hyperpreg", {
				nicknameArray: ["Balloon", "Breeder", "Breeding Bitch", "Breeding Cow", "Breeding Mare", "Breeding Sow", "Breeding Stock", "Broodmother", "Bulgey", "Bulging", "Bursting", "Clown Car", "Expecting", "Fertile", "Hyperbreeder", "Hyperfertile", "Hyperpreg", "Impregnated", "Knocked Up", "Mare", "Megapreg", "Mommy", "Mother", "Ninpuchan", "Preg", "Preggers", "Squirming", "Squirmy", "Stuffed", "Waterslide"],
				situationDesc: `is a breeding slave. ${His} belly is huge, unavoidable evidence that ${he}'s very pregnant. ${His} 紧绷的腹部不断隆起并蠕动，源于 ${his} brood writhing within ${him} 而且完全有可能的是 ${he} may pop.`,
				applyDesc: `takes a bit of solace from ${his} new hope at ${his} nickname that ${he} 将保持良好状态，不必担心……的大小 ${his} 怀孕，以及来自……的一点恐惧 ${his} suspicion that producing babies is ${his} whole future.`,
				notApplyDesc: `understands that ${he} 应像你的其他任何奴隶一样服从、干活和挨操，无论有多大 ${his} pregnancy is.`,
			});
		}
		if (slave.dick === 1) {
			nickMap.set("micropenis", {
				nicknameArray: ["Baby Dick", "Bitchdick", "Boyclit", "Chode", "Compensating", "Dicklet", "Gherkin", "Inchworm", "Little Dick", "Micro", "Micropenis", "Overcircumcised", "Rantallion", "Shorty", "Shrunken Head", "Teenie Weenie", "Tiny", "Toothpick"],
				situationDesc: `是自由之城的性奴，这使得 ${him} female. It's not immediately obvious from many angles that ${he} wasn't born that way, since ${his} penis is almost comically small. For ${him}, 插入式性行为会受到很大限制，即便 ${he} 不是自由城的奴隶、因而并非永久充当阴茎的容器。`,
				applyDesc: `accepts the implicit mockery.`,
				notApplyDesc: `对能免受嘲弄感到些许宽慰，尽管 ${his} tiny endowment mocks ${him} as it flops around whenever ${he}'s used.`,
			});
		} else if (slave.dick > 4) {
			nickMap.set("hung", {
				nicknameArray: ["Anaconda", "Biggus Dickus", "Bitchbreaker", "Dangle", "Dolichophallic", "Horse", "Hung", "Long Dick Johnson", "Long Dong", "Long", "Macropenis", "Magnum Dong", "Maypole", "Python", "Shaft", "Superpenis", "Swingin' Dick", "Tentpole", "Third Arm", "Third Leg", "Tripod", "Truncheon", "Trunk"],
				situationDesc: `是自由之城的性奴，这使得 ${him} a girl. The pretension is hard to maintain at times, however, as ${his} massive member swings around, gets in the way, sticks out of clothing, and blows huge loads. Half the fun of using ${his} butt is making ${his} absurd dick slap around. It's an obvious target for a nickname, especially since more than one slave has personal experience with how ${he} feels inside them.`,
				applyDesc: `enjoys being nicknamed for ${his} 鸡巴。 ${He}'很特别，${his}的阴茎很特别，而且既然${he}'s been nicknamed for it, ${he}'s confident ${he} and ${his} 这根阴茎还能继续享有特殊待遇。`,
				notApplyDesc: `realizes that ${he}'后面终究只是个女奴，不管前面挂着什么，而且 ${his} best to take it like one.`,
			});
		}
		if (slave.balls > 5) {
			nickMap.set("bigballs", {
				nicknameArray: ["Berries", "Jewels", "Eggs", "Tackle", "Plums", "Deez"],
				situationDesc: `has large balls. Pointing this out is about as observant as describing the sky as blue. ${He} has to be enormously careful when ${he} sits and they stretch any clothing obscenely. They cushion anyone having sex with ${him}. 其他奴隶羡慕这种关注 ${he} 得到的眷顾，并庆幸自己不必承担这样的负担。`,
				applyDesc: `was of course proud of ${his} huge balls before this new nickname. Now, though, ${he} 把它们当作一种标志来接受。`,
				notApplyDesc: `接受拥有巨大的睾丸并不意味着 ${him} special, since what's important is ${his} holes, not ${his} testes.`,
			});
			if (slave.dick > 5 && slave.counter.slavesKnockedUp > 4) {
				nickMap.set("babymaker", {
					nicknameArray: ["Baby Daddy", "Baby Maker", "Babymaker", "Baker", "Belly Popper", "Breeder", "Breeding Boar", "Breeding Bull", "Breeding Stallion", "Breeding Stud", "Cannon", "Cocksmith", "Cum Cannon", "Daddy", "Father", "Fire Hose", "Impregnator", "Inflator", "Motherfucker", "Popper", "Potent", "Sirer", "Sperm Donor", "Virile", "Womb Filler"],
					situationDesc: `对任何育龄女孩来说都是个恐怖的威胁 ${he} fucks. Horrifically potent, ${he} leaves a trail of pregnancies in ${his} wake. A great deal of the babies in your slaves might just be ${hers}.`,
					applyDesc: `takes a bit of pride from ${his} 取了新绰号，并希望你能继续让 ${him} knock bitches up.`,
					notApplyDesc: `understands that ${he} is a slave and it is not ${his} 决定谁怀孕、谁不怀孕的地方。`,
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
							return ["Sweet Sixteen"];
						} else if (slave.physicalAge === 18) { // WHY? (slave.physicalAge >= 18) && (slave.physicalAge < 19)
							/* Not currently possible but we might change later. */
							return ["Barely Legal"];
						}
					}
					return ["Baby", "Babycakes", "Candy Van", "Candydoll", "Imouto", "Jailbait", "Juliet", "Kiddie", "Kiddo", "Loli", "Lolita", "Nymphet", "Party Van", "Pedobait", "Pocket Pussy", "POMF", "Precocious", "PTHC", "Underage", "Young", "Youngling"];
				},
				situationDesc: `按旧世界的标准仍被视为未成年，一些年长的奴隶不会让 ${him} forget that.`,
				applyDesc: `明白你的认可非但不是嘲弄，反而把一句蓄意的侮辱变成了对其魅力的引述 ${his} years.`,
				notApplyDesc: `understands that despite ${his} young age ${he} must do ${his} 最好像最老练的妓女那样操。`,
			});
		} else if (slave.physicalAge > 59) {
			nickMap.set("reallyold", {
				nicknameArray: ["Aged", "Ancient", "Elder", "Elderly", "Generation X", "Geriatric", "GILF", "GMILF", "Grandma", "Grandmother", "Granny", "Nanna", "Obā-chan", "Old", "Oldie", "Really Old", "Senior Citizen", "Senior"],
				situationDesc: `is old. Really old. Old enough to be a grandmother. This, naturally, makes ${him} one of the most experienced sluts in the arcology, a desirable quality in and of itself. Many of the younger slaves mock ${him} relentlessly for ${his} age.`,
				applyDesc: `accepts ${his} new nickname with pride. This acknowledgment of ${his} age has ${him} 准备好让这些年轻荡妇见识一两手。`,
				notApplyDesc: `understands that ${he} must do ${his} best to fuck like the teenager ${he} once was.`,
			});
		} else if (slave.physicalAge > 35) {
			nickMap.set("old", {
				nicknameArray: ["Aged", "Auntie", "Big Sis", "Cougar", "Cradle Robber", "Jukusei", "Mama", "Mature", "MILF", "Mom", "Momma", "Mommy", "Mother", "Oba-san", "Okā-san", "Old", "Onē-san", "Seasoned"],
				situationDesc: `is older than the average Free Cities slave. It has its downsides; ${he}'s worth less at sale and ${his} earning potential as a whore is lower. But, on the other hand, good experience is irreplaceable, and in your experience all slaves feel remarkably similar inside, regardless of age. Nevertheless, some younger slaves resent ${him}.`,
				applyDesc: `明白你的认可远非嘲弄，而是把原本的侮辱变成了对优势的提及 ${his} years.`,
				notApplyDesc: `understands that ${he} must do ${his} best to fuck like the teenager ${he} isn't.`,
			});
		}
		if (isAmputee(slave)) {
			nickMap.set("amp", {
				nicknameArray: ["Amp", "Amputee", "Cocksock", "Cripple", "Dickholster", "Fifi", "Fleshlight", "Fucknugget", "Fucktoy", "Limbless", "Nubs", "Onahole", "Pillow Pet", "Pocket Pussy", "Quadruple", "Sex Toy", "Stubs", "Stumps", "Stumpy", "Torso"],
				situationDesc: `是个有趣的小性玩具，一个没有四肢的躯干，长着漂亮湿润的洞，无论 ${his} feelings. Giving a poor quadruple amputee a nickname might seem like stooping to wanton cruelty, but other slaves are willing to call ${him} 任何能让他们暂时忘掉自己处境的东西。`,
				applyDesc: `从中汲取一丝慰藉 ${his} 绰号，希望接受它意味着你表达了对它的喜爱 ${his} attenuated body.`,
				notApplyDesc: `understands that ${he} would be a sex toy even if ${he} still had arms and legs.`,
			});
		}
		if (getBestVision(slave) === 0) {
			nickMap.set("blind", {
				nicknameArray: ["Amaurotic", "Batty", "Blind", "Blindfold", "Braille", "Cataracts", "Crash", "Darkness", "Deadeye", "Eyeless", "Groping", "Masturbator", "No-Sight", "Oracle", "Sightless", "Stares", "Sunglasses", "Visionless", "White Cane"],
				situationDesc: `is blind. ${His} dull eyes reveal ${his} 状况。 ${He} has to feel ${his} 处在换工作的间隙，任凭所有人摆布。`,
				applyDesc: `accepts that ${his} disability defines ${him}. ${He} keeps ${his} 睁大双眼，不再害怕别人对自己的议论。`,
				notApplyDesc: `understands that ${he} 被期望像你的其他任何奴隶一样服从、干活和被操，不论 ${his} eyesight.`,
			});
		}
		if (slave.hears <= -2) {
			nickMap.set("deaf", {
				nicknameArray: ["Adder", "Cochlear", "Deaf Ears", "Deaf", "Deafened", "Decibel", "Ear Plugs", "Earless", "Earmuffs", "Hearing Aid", "Hearing Impaired", "Lip Reader", "Post", "Sign Language", "Stone Deaf", "Tinnitus", "Unhearing"],
				situationDesc: `is deaf. ${He} 时刻留意着命令和指示 ${he} 听不见，只能任凭所有人摆布。`,
				applyDesc: `accepts that ${his} disability defines ${him}. ${He} takes pride in knowing that ${he}'因……这一事实而受到侮辱 ${he} can't hear any insults.`,
				notApplyDesc: `understands that ${he} 被期望像你的其他任何奴隶一样服从、干活和被操，不论 ${his} hearing.`,
			});
		}
		if (slave.voice === 0) {
			nickMap.set("mute", {
				nicknameArray: ["Aphasic", "Aphonic", "Dumb", "Gagged", "Muffled", "Mum", "Mute", "Mutie", "Quiet", "Sign Language", "Silenced", "Silent", "Soundless", "Speechless", "Tight-Lipped", "Tongue-Tied", "Tongueless", "Voiceless", "Wordless", "Zipped Lips"],
				situationDesc: `is mute. ${He} 笨拙地试图用常常惊慌的手势交流，并且任凭所有人摆布。`,
				applyDesc: `accepts that ${his} disability defines ${him}. ${He} 现在手势没那么慌乱了，既然 ${his} 沟通问题是众所周知的。`,
				notApplyDesc: `understands that ${he} 被期望像你的其他任何奴隶一样服从、干活和被操，不论 ${his} voice.`,
			});
		}
		if (slave.height >= 185) {
			nickMap.set("tall", {
				nicknameArray: ["Alpine", "Amazon", "B-Baller", "Basketballer", "Beanpole", "Beanstalk", "Bigfoot", "Everest", "Giant", "Giantess", "Giraffe", "Jumbo", "Ladder", "Lofty", "Macro", "Mountain", "Redwood", "Skyscraper", "Slim", "Stilts", "Stretch", "Tall", "Top Shelf", "Top", "Tower", "Treetop"],
				situationDesc: `is impressively tall for a ${girl}. 这使得 ${him} sexually convenient, since ${his} 洞口正好在方便阴茎使用的高度。 ${He} spends many of ${his} 性交时微微弯腰，以便 ${himself} to be taken from behind.`,
				applyDesc: `is quite proud of ${his} 令人印象深刻的高度，甚至比之前更甚。 ${He} 决心在性方面和字面意义上都凌驾于其他奴隶之上。`,
				notApplyDesc: `realizes that being tall doesn't make ${him} special, and understands that it's ${his} holes that make ${him}, not how high they are.`,
			});
		} else if (slave.height < 150) {
			nickMap.set("short", {
				nicknameArray: ["Cock Sock", "Compact", "Dwarf", "Fun Size", "Funsize", "Itsy Bitsy", "Micro", "Midget", "Mini", "Miniature", "Napoleon", "Petite", "Pint-Sized", "Pipsqueak", "Pocket Pussy", "Pocket-Sized", "Short", "Shortstack", "Shortstuff", "Shorty", "Shrimp", "Shrunk", "Small Fry", "Stumpy", "Stunted", "Tiny", "Undersized", "Waif", "Wee"],
				situationDesc: `is fairly low to the ground. This makes ${him} a bit different, sexually; ${he}'更适合几种口交体位，但大多数站立体位都会变成一场看能坚持多久的游戏 ${his} partner can hold ${him} at the appropriate height.`,
				applyDesc: `is a little proud that ${his} 曾经只是令人难堪之源的矮小身材，显然对你来说意义重大。`,
				notApplyDesc: `realizes that ${he}'只需伸得更高一些来弥补${his}的身高，因为你没't consider it special.`,
			});
		}
		if (slave.butt > 5) {
			nickMap.set("butt", {
				nicknameArray: ["Ass", "Backside", "Badonkadonk", "Big Ass", "Bootylicious", "Bottom", "Brazilian", "Bumtastic", "Bunda", "Buns", "Butt", "Buttocks", "Caboose", "Callipygian", "Derriere", "Glutes", "Heiny", "Jiggly", "Milkshake", "Moneymaker", "Rear End", "Rump", "Thunder Thighs", "Tuckus", "Tushy", "Wide Load"],
				situationDesc: `has a large ass. Pointing this out is about as observant as describing the sky as blue. (Though impressive for other reasons, for ${his} 性伴侣，因为她们有时难以喘过气来说这些话。) 当 ${he} enters a room, it follows ${him}. 当 ${he} takes it doggy style, it pads penetration to an almost inconvenient degree. Other slaves are envious of the attention ${he} 得到的眷顾，并庆幸自己不必承担这样的负担。`,
				applyDesc: `was of course proud of ${his} huge ass before this new nickname. Now, though, ${he} 把它当作某种标志接受下来。`,
				notApplyDesc: `接受拥有巨大的屁股并不会使 ${him} special, since what's important is ${his} holes, not ${his} buttocks.`,
			});
		}

		// Multiple conditions
		if (slave.vagina === 1 && slave.skill.vaginal <= 10) {
			nickMap.set("vaginalWhiner", {
				nicknameArray: ["Crybaby", "Cunt Vise", "Pussy Bitch", "Pussy Pain", "Rape Bait", "Shallow", "Squealer", "Struggles", "Tight Cunt", "Vaginal Whiner", "Whiner", "Whiny", "Wuss"],
				situationDesc: `阴道紧致，但使用起来没什么技巧。 ${He} 仍会被操，这经常造成痛苦的局面，让 ${him}. ${His} moaning as ${he} takes a big dick earns ${him} the scorn of ${his} fellow slaves.`,
				applyDesc: `is embarrassed by ${his} 新绰号，并下定决心更努力地解决 ${his} lack of skill. ${He} hopes ${he}'很快就会更擅长性事，为了 ${his} own sake.`,
				notApplyDesc: `有点感激你决定保护 ${him} from the other slaves' mockery of ${his} sore little pussy. ${He} 仍然想提高做爱技巧，为了 ${his} own sake.`,
			});
		}
		if (slave.anus === 1 && slave.skill.anal <= 10) {
			nickMap.set("analWhiner", {
				nicknameArray: ["Anal Bitch", "Anal Whiner", "Ass Pain", "Ass Vise", "Butt Rape", "Crybaby", "Painal", "Squealer", "Struggles", "Tight Ass", "Whiner", "Whiny", "Wuss"],
				situationDesc: `有一个紧致的肛门，但承受肛交的技巧不怎么样。 ${He} still gets buttraped, which causes ${him} a great deal of anal pain. ${His} sobbing as ${he} takes a big dick up ${his} tight little asspussy earns ${him} the scorn of ${his} fellow slaves.`,
				applyDesc: `is embarrassed by ${his} 新绰号，并下定决心更努力地解决 ${his} lack of skill. ${He} hopes ${he}'很快就会更擅长肛交，为了 ${his} own sake.`,
				notApplyDesc: `is a little grateful you'已决定保护 ${him} 免受其他奴隶的伤害' mockery of ${his} sore little asshole. ${He} 仍然想提高肛交技巧，为了 ${his} own sake.`,
			});
		}
		if (slave.boobs < 500 && slave.butt < 3) {
			if (slave.weight <= 10) {
				nickMap.set("girlish", {
					nicknameArray: ["Ano", "Fashionista", "Girlish", "Girly", "Missie", "Model", "Runway", "Slender", "Slim", "Slip", "Supermodel", "Teen Idol", "Thin", "Tomboy", "Toothpick", "Youthful", "Zero"],
					situationDesc: `has a trim form: ${his} assets are quite modest. The slave society of the Free Cities tends to follow average male desires, which is to say that many slaves find themselves augmented to very large proportions. It's natural that slaves required to carry such burdens should resent ${him}.`,
					applyDesc: `is prouder of ${his} lithe form that ${he} 和之前一样，并且对你并不打算在近期给予 ${him} 大型植入物这一点有了更多证据而感到些许宽慰。`,
					notApplyDesc: `realizes that ${his} 形态未必是出于某种总体规划，而且你可能会认为改变它是合适的; ${he} 开始对远程手术感到忧虑。`,
				});
			}
			if (slave.dick > 0) {
				nickMap.set("trap", {
					nicknameArray: ["Androgyne", "Androgynous", "Chai", "Ganymede", "Girldick", "He-She", "Ladyboy", "Otokonoko", "Shemale", "Sissy", "Spurt", "Switch", "Thai", "Trap", "Trappy", "Trick"],
					situationDesc: `是自由之城的性奴，这使得 ${him} female. It makes ${him} 女性，尽管有一些明显的身体问题，例如 ${he}'有着雌雄莫辨的身材，或者 ${he} has a penis. Neither of these makes any real difference when a cock gets shoved down ${his} throat or stuffed up ${his} 臀部，但很难不注意到。`,
					applyDesc: `accepts that ${he}'s 一件小小的人妖财产。`,
					notApplyDesc: `will do ${his} 最好充当一个乖巧的小性奴，而不明确提及如何 ${he}'组合起来的，或者${he}'ll be punished.`,
				});
			}
		}
		if (slave.anus > 2 || slave.vagina > 2) {
			nickMap.set("loose", {
				nicknameArray: ["Accommodating", "Blown Out", "Gaping", "Hallway", "Loose", "Loosey Goosey", "Noisy", "Open", "Overused", "Promiscuous", "Relaxed", "Roomy", "Sinkhole", "Size Queen", "Slit", "Sloppy", "Spacious", "Used", "Welcoming", "Whorish", "Wide Receiver", "Wideopen"],
				situationDesc: `has taken a lot of dick. Enough dick that ${his} 过度使用的孔洞确实显出了磨损的痕迹。 ${He} 能毫无怨言地吞下最大的鸡巴。`,
				applyDesc: `is proud of ${his} mileage, now that you'曾容忍将它添加到你的名字中。每一个${he}'s taken, ${he}'s taken at your command.`,
				notApplyDesc: `realizes that ${he} isn't special just because ${he}'已经被操得太多了，明白 ${he}'ll have to do ${his} 不管有多松，最好还是像初尝人事的少女那样去操 ${he} gets.`,
			});
		}
		if (implanted) {
			nickMap.set("implants", {
				nicknameArray: ["Balloons", "Blown Up", "Blowup Doll", "Bolted-On", "Enhanced", "Expanded", "Fake", "Implanted", "Implants", "Plastic", "Plastique", "Silicone"],
				situationDesc: `is full of breast implants. They're so large it's quite obvious they'是假的，而其中的含义很清楚：${He}'是个塑料骚货，其他奴隶从不厌倦地让 ${him} know it.`,
				applyDesc: `accepts the implicit mockery, knowing that ${his} bimbo-esque body is what appeals to ${his} ${getWrittenTitle(slave)}.`,
				notApplyDesc: `很高兴能被保护起来，免受其他奴隶的欺负'对${his}植入物的嘲笑，尽管${he}'s also a little sad ${he} can't take them as a kind of trademark.`,
			});
		}
		if (bimboScore(slave) >= 6) {
			nickMap.set("bimbo", {
				nicknameArray: ["Airhead", "Barbie", "Bimbette", "Bimbo", "Bimboesque", "Bimbofied", "Blown Up", "Blowup Doll", "Brain Dead", "Broad", "Doxy", "Fake", "Floozie", "Fuck Toy", "Fuckmeat", "Plastic", "Plastique", "Sex Doll", "Silicone", "Tootsie"],
				situationDesc: `is ${implanted ? `full of implants, and ` : ``}stupid beyond stupid. ${implanted ? `It's obvious ${he}'是假的，而${his}的愚蠢更证实了这一点：${He}'s a bimbo slut, and the` : `这`} 其他奴隶从不厌其烦地嘲笑${him}，尽管${he}并没有注意到这一点。`,
				applyDesc: `没注意到其中的嘲弄，只注意到 ${he} 现在有了一个可爱的小绰号。`,
				notApplyDesc: `如果${he}能将其视为保护，或者足够聪明地注意到这一点，就会感激这种免于其他奴隶嘲弄的保护。`,
			});
		}
		if (slave.intelligence + slave.intelligenceImplant < -50) {
			nickMap.set("stupid", {
				nicknameArray: ["Brain Dead", "Cretin", "Dropout", "Dumb", "Dumbass", "Dummy", "Idiot", "Intellectually Challenged", "Nimrod", "Retard", "Retarded", "Short Bus", "Straight F Grades", "Stupid"],
				situationDesc: `说白了，就是个没受过教育的蠢货。许多奴隶都有点笨，这让他们更容易被驯服，但${he}简直是蠢得登峰造极，还把奖杯扔进了垃圾桶。其他一些更聪明的奴隶觉得拿这事取笑${him}很合适。`,
				applyDesc: `愉快地接受这种嘲弄，仿佛${he}并未认出它的本质。`,
				notApplyDesc: `如果${he}能将其视为保护，或者足够聪明地注意到这一点，就会感激这种免于其他奴隶嘲弄的保护。`,
			});
		} else if (slave.intelligence + slave.intelligenceImplant > 50) {
			nickMap.set("smart", {
				nicknameArray: ["Brainiac", "Bright", "Clever", "Einstein", "Geek", "Genius", "Graduate", "Honor Roll", "Nerd", "Poindexter", "Prodigy", "Professor", "Smart", "Smartass", "Smarty", "Straight A Grades", "Whiz"],
				situationDesc: `特别聪明。相当数量的优质奴隶都很聪明，但 ${he} 尤其如此，而且表现得显而易见。${He} 学习技能更快，履行 ${his} 职责更出色，若被允许还能进行有智识的交谈。其他奴隶认为这足以嘲笑 ${him}。`,
				applyDesc: `为${his}的智慧感到自豪，也很高兴你把它变成了${his}身份的一部分。`,
				notApplyDesc: `接受${his}的智力仅有些许趣味。`,
			});
			if (slave.energy > 95) {
				nickMap.set("smartslut", {
					nicknameArray: ["Sex Encyclopedia", "Fanny Book", "Dr. Fannyhole", "Professor Pervert", "Clever Whore", "Nerdy Slut", "Geeky Fannyhole", "Sexual Genius", "Honor-Roll Cunt", "Coitus Academia", "Straight-A Slut", "Shagging Sage", "Intellectual Slut", "Whoring Scholar", "Slutty Disciple"],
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
							nicknameArray: ["Anal Addict", "Anal", "Ass Pussy", "Assgasm", "Back Door", "Balloon Knot", "Bum-Love", "Butthole", "Buttslut", "Cornhole", "Greek", "Rear Entrance", "Rosebud", "Rump Pump", "Second Pussy", "Sodomite", "Sodomy", "Sphincter", "Swedish"],
							situationDesc: `喜欢后庭被插入，而${his}在性方面的喜好毫不掩饰。${He}是一名性奴，无论怎样被对待都照单全收，但真正的享受很难伪装，当${he}弯下腰被操后庭时，${he}有多享受是再明显不过的。${His}典型的挑逗方式是弯下腰，伸手掰开${his}臀部，再交替收紧和放松${his}括约肌，让${his}肛门一开一合地抛媚眼。`,
							applyDesc: `明白无论${his}的奴隶生涯还剩什么，${his}的奴隶直肠都得塞满不少阴茎。`,
							notApplyDesc: `明白${he}只能接受${he}能得到的那种肛交。`,
						});
					} else {
						nickMap.set("butt toy", {
							nicknameArray: ["Assplay", "Back Door", "Backside", "Behind", "Beso Negro", "Booty", "Butt Toy", "Buttcrack", "Butthole", "Buttjob", "Cheeky", "Hotdog", "Reach Around", "Rear End", "Rim Job", "Rump Roast", "Spanky", "Sphincter", "Stinky Pinky", "Tossed Salad"],
							situationDesc: `喜欢${his}屁股受到百般关注，尽管${he}从未做过肛交。${He}是一名性奴，无论怎样被对待都照单全收，但真正的享受很难伪装，当客人粗暴地揉捏${his}臀部时，${he}有多享受是再明显不过的。${His}典型的勾引方式是‘不小心’让${his}客户的阴茎像热狗一样夹在${his}两瓣屁股之间。`,
							applyDesc: `知道无论${his}的奴隶生活还会怎样，都离不开对${his}臀部越来越多的关注。`,
							notApplyDesc: `${he}明白，${he}在臀部玩法上能得到什么就只能接受什么。`,
						});
					}
					break;
				case "cumslut":
					nickMap.set("cumslut", {
						nicknameArray: ["Bukkake", "Cocksucker", "Cum Dumpster", "Cum", "Cumfiend", "Cumslut", "Deep Throat", "Dicksuck", "Facepussy", "Fellatio", "Gobbler", "Gokkun", "Guzzler", "Hoover", "Lip Service", "Meat Smoker", "No Gag Reflex", "Pearl Necklace", "Pole Smoker", "Receptacle", "Semen Demon", "Succubus", "Sucker", "Swallows", "Third Pussy", "Throat Meat", "Throatclit", "Vacuum", "Vampire"],
						situationDesc: `非常喜爱${him}的精液。大多数奴隶在跪着面对一连串的第二或第三根阴茎时，都得努力表现出热情。而${He}则不同，她对精液有着如此强烈的癖好，以至于${he}经常会在允许的情况下，从其他奴隶的洞穴中吸出精液。`,
						applyDesc: `知道只要${he}是你的奴隶，${he}就能得到${he}所需的东西。`,
						notApplyDesc: `明白精液是一种奢侈品，${he}将不得不细细品味自然到来的${his}。`,
					});
					break;
				case "humiliation":
					nickMap.set("humiliation", {
						nicknameArray: ["Attention Whore", "Display Model", "Exhibitionist", "Flasher", "Flaunter", "Humiliated", "Humiliation", "Nudist", "Pornstar", "Public Display", "Rape", "Rapebait", "Shameless", "Showboat", "Showgirl", "Showoff"],
						situationDesc: `喜欢炫耀。其他奴隶会脸红、感到尴尬并希望遮住自己，而${he}则会脸红、感到兴奋并享受被注视。大多数其他奴隶都嫉妒${his}的偏好。很少有奴隶天生喜欢在公共场合被性交，而${he}却能从中获得快感。`,
						applyDesc: `接受 ${his} 个新昵称，甚至都不假装不喜欢。${He} 骄傲地在光天化日之下做爱，而 ${he} 也想让所有人都知道。在光天化日之下，去 fuck ${him}。`,
						notApplyDesc: `明白 ${he} 首先是个性奴，必须像 ${he} 在公众场合做爱一样，在私下里进行性行为。`,
					});
					break;
				case "submissive":
					nickMap.set("submissive", {
						nicknameArray: ["Acquiescent", "Bootlicker", "Bottom", "Clinger", "Doormat", "Face Down", "Follower", "Fuckee", "Gimp", "Humble", "Low Rung", "Meek", "Rapebait", "Secondary", "Servant", "Spineless", "Sub", "Submissive"],
						situationDesc: `热爱性顺从。无论${he}在做什么，${he}都喜欢处在下位。${He}宁愿被操嘴也不愿口交，宁愿被阴茎插入也不愿骑上去。有些奴隶看不起${his}甘愿让${himself}把自己摆到比别人更低的位置，而有些则羡慕${his}能享受那些他们必须努力忍受的事情。`,
						applyDesc: `假装乖巧地接受 ${his} 的新绰号，但私下里为 ${his} 的顺从天性得到认可而高兴。`,
						notApplyDesc: `明白作为顺从的性奴隶并不会让 ${him} 变得特殊。所有性奴隶都必须服从。`,
					});
			}
		}
		if (slave.counter.oral + slave.counter.vaginal + slave.counter.anal > 500) {
			nickMap.set("veteran", {
				nicknameArray: ["Cum Dumpster", "Cumdump", "Dirty", "Easy", "Experienced", "High Mileage", "Libertine", "Loose", "Overused", "Public Favorite", "Skank", "Slut", "Tired-Out", "Used", "Vet", "Veteran", "Village Bicycle", "Whore Queen", "Whore", "Worn"],
				situationDesc: `已经跟随你一段时间了，${he}被操了很多次。许多周里成百上千次。尽管${he}已尽${his}最大努力，有时很明显，几乎没有什么还能让${him}感到意外。${He}忘记的性经验，比你的许多其他奴隶记得的还要多。`,
				applyDesc: `知道你已经注意到了${his}所有辛勤的劳动。日复一日地被强奸比挖沟渠还要困难，而${he}是个经验丰富的挖沟工。`,
				notApplyDesc: `明白即使 ${he} 被糟蹋得这么惨，${he} 也只是肉；${he} 并不特别。`,
			});
			if (slave.intelligence + slave.intelligenceImplant > 50) {
				nickMap.set("smartveteran", {
					nicknameArray: ["Cumdump Library", "Cumbucket Dictionary", "Dr. Whore-Pussy", "Professor Loosepussy", "Geeky Cumguzzler", "Nerdy Cumdump", "Cumguzzling Dweeb", "Public Fanny-Book", "Scholarly Cumhole", "Straight-A Cumbucket", "Veteran Sex Disciple", "Cum Beaker", "Lascivious Sage"],
					situationDesc: `已经跟随你一段时间了，${he}在几周内被操了数百次。${He}把每一次性接触都当作学术挑战。通过研究和实验${his}身体的解剖结构，${he}对如何满足他人的性欲有了更深的理解。其他奴隶嘲笑${him}，因为${his}对性奴役采取了异常学术化的态度。`,
					applyDesc: `很高兴你注意到了${his}在了解肉体欢愉方面的努力。${He}认识到，扩展${his}知识的最佳方式是通过体验，${his}的心灵和身体是获取大量性经验的完美工具。`,
					notApplyDesc: `明白尽管${his}有智慧和性经验，${he}并不特别。`,
				});
			}
		}
		if ((App.Medicine.fleshSize(slave, 'boobs') * slave.lactation) > 1000) {
			nickMap.set("cow", {
				nicknameArray: ["Beefcake", "Bessie", "Bovine", "Cheesehead", "Cow", "Cowbell", "Creamy", "Dairy Queen", "Heifer", "Holstein", "Mega Milk", "Milk Cans", "Milk Factory", "Milk Fountain", "Milkmaid", "Milky Udders", "Milky", "Moo", "Udders"],
				situationDesc: `是一头好牲畜。${His}的身体高效地将你的生态城生产的廉价奴隶营养品转化为永不枯竭的浓郁乳汁之河。`,
				applyDesc: `知道 ${his} 的未来将涉及许多小时，由挤奶机轻轻牵拉 ${his} 的乳头。`,
				notApplyDesc: `明白 ${he} 必须继续做一个好的挤奶奴隶，但这样的职责并不一定定义 ${him}。`,
			});
		}
		if (slave.skill.oral <= 30 && slave.skill.anal <= 30) {
			nickMap.set("novice", {
				nicknameArray: ["Beginner", "Calamity", "Clumsy", "First Day", "Fresh Meat", "Fresh", "Freshman", "Fumbles", "Guppy", "Inexperienced", "Innocent", "New Kid", "Newbie", "Novice", "Rookie", "Slippery", "Sorry", "Tyro"],
				situationDesc: `${his} 已经尽力了；${he} 真的很努力。但 ${he} 还没有掌握那些更有经验的性奴隶视为理所当然的技巧。虽然这可能令人恼火，有时甚至痛苦，但偶尔也会成为闹剧式喜剧的来源。`,
				applyDesc: `有一个持续的提醒：无论 ${he} 成为多么熟练的名妓，${his} 的一些最精彩事迹都会在 ${his} 余下的服务生涯中被当作趣闻讲述。`,
				notApplyDesc: `明白重要的不是 ${he} 昨天做了什么，或者他们有多喜欢，而是 ${he} 今天做了什么，以及他们有多喜欢。`,
			});
		}
		if (slave.skill.penetrative > 95 && canPenetrate(slave)) {
			nickMap.set("gigolo", {
				nicknameArray: ["Casanova", "Gigolo", "Lothario", "Stallion", "Stud"],
				situationDesc: `知道如何好好利用${his}个阴茎。男人不欣赏竞争，大多数女人宁愿不被奴隶强奸，但这仍然是一项技能。`,
				applyDesc: `takes pride in ${his} 新昵称，并感谢被允许继续使用 ${his} cock; ${he} 清楚你随时都能轻易离开 ${him} impotent should ${he} cross you.`,
				notApplyDesc: `明白尽管${his}的技能可能有价值，但他们并不特殊。经过适当训练，任何人都能取代${his}的位置。`,
			});
		}
		if (slave.breedingMark === 1 && V.propOutcome === 1 && FutureSocieties.isActive('FSRestart')) {
			nickMap.set("mark", {
				nicknameArray: ["Ass Kisser", "Breeder", "Chosen", "Conceited", "Connections", "Elite Breeder", "Elite", "Elitist", "Eugenicist", "Favors", "High and Mighty", "Lucky", "Mark", "Marked", "Nepotist", "Pedigree", "Privileged", "Special"],
				situationDesc: `是一名精英繁育者。${He}已被永久标记为社会之子的母亲。如果${he}目前没有孕育生命，${he}很快也会。不过，${he}还获得了与未来几代天赋儿童之母相称的特殊待遇。`,
				applyDesc: `以${his}的新绰号以及它体现出的${him}与${his}生父之间的纽带为荣。不过，${He}必须确保这不会让${his}冲昏头脑。`,
				notApplyDesc: `明白 ${he} 应该像你其他奴隶一样服从并被虐待，不管 ${his} 作为繁殖者的身份。`,
			});
		}
		if (slave.bellyPreg >= 100 && slave.pregKnown === 1) {
			nickMap.set("preg", {
				nicknameArray: ["Breeder", "Breeding Bitch", "Breeding Cow", "Breeding Mare", "Breeding Sow", "Breeding Stock", "Broodmother", "Expecting", "Fertile", "Impregnated", "Knocked Up", "Mare", "Mommy", "Mother", "Ninpuchan", "Preg", "Preggers"],
				situationDesc: `是一名繁殖奴隶。${His} 的肚子似乎每天都在增长，这是 ${he} 怀孕的不可避免的证据。大多数男性更喜欢没有怀孕肚子的奴隶，但那些喜欢这种状态的人则非常喜爱 ${him}。${He} 在奴隶文化中占据着一个奇怪的位置，既被渴望又被憎恶，既充满希望又充满恐惧。`,
				applyDesc: `从${his}因${his}这个绰号而生出的新希望中得到些许慰藉，希望${he}能被允许完成${his}的孕期；同时，又因${his}怀疑生孩子就是${his}的全部未来而感到些许恐惧。`,
				notApplyDesc: `明白 ${he} 被期望像你其他奴隶一样服从、工作和被操，不管 ${his} 是否怀孕。`,
			});
			if ((slave.ovaries === 1 && slave.vagina === 0) || (slave.mpreg === 1 && slave.anus === 0)) {
				nickMap.set("virgin preg", {
					nicknameArray: ["Aeiparthenos", "Almah", "Annunciated", "Baroness Ampthill", "Chimalman", "Dughdova", "Ever-Virgin", "Immaculate", "Miracle", "Miraculous", "Parthenogenetic", "Rhea Silvia", "Sofonim", "Virgin Mary"],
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
							return ["Jiutian Xuannü"];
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
							return ["Inari Ōkami", "Kisshōten"];
						case "Estonian":
						case "Finnish":
							return ["Rauni"];
						case "Ghanan":
							return ["Asase Ya"];
						case "Indian":
							return ["Aditi", "Bhūmi", "Manasa", "Parvati", "Sinivali"];
						case "Indonesian":
							return ["Dewi Sri"];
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
								return ["Atahensic", "Hanhepi Wi"];
							} else if (slave.race === "black") {
								return ["Ala", "Asase Ya"];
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
				nicknameArray: ["Baby", "Bedwetter", "Deluge", "Flood Warning", "Fountain", "Geyser", "Girlcum", "Gusher", "Needs Diapers", "Panty Wetter", "Squirter", "Super Soaker", "Super Squirter", "Swim-Ready", "Water Park", "Wet"],
				situationDesc: `每当${he}高潮时，都会把${himself}和${his}的伴侣完全浸湿。${him}的每次高潮都会从${his}的小穴中释放出一股如瀑布般的爱液。`,
				applyDesc: `为${he}分泌的爱液量感到自豪，尽管当${he}穿着${his}的衣服高潮时，看起来就像${he}尿在了${himself}身上一样。`,
				notApplyDesc: `明白${he}必须学会控制${himself}，不再弄湿${his}的伴侣、衣服和床。`,
			});
		}
		if (slave.labia > 1 && slave.vagina > -1) {
			nickMap.set("labia", {
				nicknameArray: ["Beefy", "Blooming", "Curtains", "Fanny Flaps", "Flaps", "Flower", "Folds", "Labes", "Labia", "Lips", "Lower Lips", "Meatflaps", "Petals", "Pussylips", "Roast Beef", "Roastie", "Vulva", "Wizard Sleeve"],
				situationDesc: `有着漂亮的大阴唇，比大多数女孩的都要大。当${he}兴奋时，它们会向全世界宣告${his}的状态，充满着欲望。其他奴隶无法忽视，纷纷嘲笑${his}那独特的部位。`,
				applyDesc: `开始真正把${his}阴户的外观视为一种标志。${He}比以前的${he}更为此感到自豪，${he}也更享受性爱了，尤其当${he}能感受到另一个奴隶轻轻啃咬${his}迷人的褶皱时，更是十分欣赏。`,
				notApplyDesc: `接受 ${his} 阴道最重要的部分是温暖、湿润的内部，而不是慷慨的外部。`,
			});
		}
		if (slave.boobs > 500 && slave.butt > 3 && slave.dick > 0) {
			nickMap.set("trans", {
				nicknameArray: ["Crying Game", "Deception", "Drag", "Gender Bender", "Girly", "Kathoey", "Ladyboy", "Legs Crossed", "Missie", "Queen", "Shemale", "Surprise", "T-Girl", "Tranny", "Trans", "Transgender", "Trap", "Trick"],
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
				nicknameArray: ["Agender", "Androgynous", "Angelic", "Asexual", "Barbie Doll", "Censored", "Cherub", "Devoid", "Featureless", "Genderless", "Groinless", "Hole-Less", "Mannequin", "Mutilated", "Netherless", "Nondescript", "Null", "Sewn", "Sexless", "Smooth", "Soft Groin", "Two-Hole", "Uniform", "Unproductive"],
				situationDesc: `既没有阴茎也没有阴道; ${he} 是一个无性人，身上只有柔软的皮肤 ${his} groin. Since ${he} 是一名自由之城的性奴隶，这会让 ${him} female, despite the androgyny of ${his} genitals. This sometimes makes ${his} 生活更加艰难，因为这只会让更多人注意到可获取的 ${his} mouth or ass.`,
				applyDesc: `在${his}的生殖器化妆上找到了一些病态的自豪感，这种化妆颠覆了传统的性别观念。`,
				notApplyDesc: `会尽 ${his} 最大努力去满足性奴隶的要求，尽管缺乏生殖器带来的困扰。`,
			});
		}
		return nickMap;
	}
};
