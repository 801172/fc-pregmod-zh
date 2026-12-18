// cSpell:ignore Austeyr, Bofors, BREN, CETME, CZUB, Cugir, Daewoo, DGIM, estoc, FACSA, FAMAE, FAMAS, Ferfrans, FMAP,
// cSpell:ignore Glauberyt, Glock, GPMG, IMBEL, Indumil, Izhmash, jambiya, Khaybar, khopesh, kightly, kilij, KRISS
// cSpell:ignore Lithgow, macuahuitl, MCIWS, Minebea, MKEK, Modelo, Molot, MSBS, MSMC, MTAR, Nexter, Norinco
// cSpell:ignore Pecheneg, Pernach, Pistolul, Produkt, Rachot, Rheinmetall, SAKO, Sarsilmaz, shamshir, shotel, Stechkin
// cSpell:ignore Steyr, Vektor, wakizashi, WITU, Xiuhcoatl, yatagan, Zastava

/**
 * @param {FC.SlaveState} slave
 * @returns {string}
 */
App.Desc.bodyguard = function(slave) {
	const r = [];
	const {
		his, He, he
	} = getPronouns(slave);
	if (slave.fuckdoll !== 0 || slave.ID !== V.BodyguardID) {
		return "";
	}
	r.push(`${He} 是你的保镖。`);
	r.push(bgWeapon());

	if (slave.skill.combat > 30) {
		r.push(`${He}在战斗方面<span class="skill">技能:</span> ${he}熟悉现代火器和冷兵器的使用，而${his}的双手`);
		if (!hasBothArms(slave)) {
			r.push(`如果${he}有的话，会成为致命武器`);
			if (!hasAnyArms(slave)) {
				r.push(`any.`);
			} else {
				r.push(`more than one.`);
			}
		} else {
			if ((getArmCount(slave, 5) + getArmCount(slave, 6) > 1)) {
				r.push(`即便它们并非已经塞满致命武器，它们本身也会是致命武器。`);
			} else {
				r.push(`are deadly weapons.`);
			}
		}
	}

	return r.join(" ");

	function bgWeapon() {
		const w = [];
		const arcInfo = new App.Utils.Arcology(V.arcologies[0]);
		if ((slave.muscles + slave.height - 100) / 25 > 5) {
			w.push(`${He} 有一个长陶瓷`);
			switch (arcInfo.revivalSociety()) {
				case RevivalSociety.ROMAN: w.push('spatha'); break;
				case RevivalSociety.NEO_IMPERIAL: w.push(`claymore`); break;
				case RevivalSociety.EGYPTIAN: w.push(`shotel`); break;
				case RevivalSociety.EDO: w.push(`odachi`); break;
				case RevivalSociety.ARABIAN: w.push(`kilij`); break;
				case RevivalSociety.CHINESE: w.push(`changdao`); break;
				case RevivalSociety.AZTEC: w.push(`macuahuitl`); break;
				case RevivalSociety.ANTEBELLUM: w.push(`saber`); break;
				case null: w.push(``); break;
			}
			w.push(`剑绑在${his}背上，`);
			switch (slave.nationality) {
				case "American":
					w.push(`以及一把秉承${his}传统的 US Ordnance Mk43 Mod.1 通用机枪`);
					break;
				case "Armenian":
				case "Belarusian":
				case "Cuban":
				case "Hungarian":
				case "Kazakh":
				case "Uzbek":
					w.push(`并且，秉承${his}的传统，还有一挺PKM通用机枪`);
					break;
				case "Australian":
					w.push(`并且，秉承${his}的传统，一挺Lithgow F89 Maximi通用机枪`);
					break;
				case "Austrian":
					w.push(`并且，秉承${his}的传统，一挺Steyr MG 74通用机枪`);
					break;
				case "Belgian":
					w.push(`并且，依照${his}的传统，一把FN米尼米M3轻机枪`);
					break;
				case "British":
				case "Scottish":
					w.push(`并且，秉承${his}的传统，一把L7A2通用机枪`);
					break;
				case "Canadian":
					w.push(`并且，依照${his}的传统，一把加拿大柯尔特5.56-LSW轻机枪`);
					break;
				case "Chilean":
				case "German":
					w.push(`并且，秉承${his}的传统，一挺Rheinmetall MG3通用机枪`);
					break;
				case "Chinese":
					w.push(`并且，秉承${his}的传统，一挺Norinco QJY-88轻机枪`);
					break;
				case "Czech":
				case "Slovak":
					w.push(`并且，依照${his}的传统，一挺ZVI Uk vz.59 Rachot通用机枪`);
					break;
				case "Filipina":
					w.push(`以及一把秉承${his}传统的 Government Arsenal M60E4 通用机枪`);
					break;
				case "Finnish":
					w.push(`并且，秉承${his}的传统，一挺Valmet KvKK 62轻机枪`);
					break;
				case "French":
					w.push(`并且，秉承${his}的传统，一挺MAS AAT-F1通用机枪`);
					break;
				case "Indian":
					w.push(`并且，秉承${his}的传统，一挺OFB MG 2A1通用机枪`);
					break;
				case "Indonesian":
					w.push(`并且，秉承${his}的传统，一挺Pindad SM2轻机枪`);
					break;
				case "Iranian":
					w.push(`并且，与${his}的血统相称，一挺DIO MGA3通用机枪`);
					break;
				case "Israeli":
					w.push(`并且，秉承${his}的传统，一挺IWI Negev NG7通用机枪`);
					break;
				case "Japanese":
					w.push(`并且，秉承${his}的传统，一挺Sumitomo Type 62通用机枪`);
					break;
				case "Korean":
					w.push(`并且，秉承${his}的传统，一挺S&T K12通用机枪`);
					break;
				case "Mexican":
					w.push(`并且，秉承${his}的传统，一挺SEDENA MG-21通用机枪`);
					break;
				case "Polish":
					w.push(`并且，秉承${his}的传统，一挺ZMT UKM-2000通用机枪`);
					break;
				case "Romanian":
					w.push(`并且，依照${his}的传统，一把FACSA PM md.93轻机枪`);
					break;
				case "Russian":
					w.push(`并且，秉承${his}的传统，一挺PKP Pecheneg通用机枪`);
					break;
				case "Serbian":
					w.push(`并且，秉承${his}的传统，一把Zastava M09轻机枪`);
					break;
				case "South African":
					w.push(`并且，秉承${his}的传统，一挺Vektor SS-77通用机枪`);
					break;
				case "Spanish":
					w.push(`并且，依照${his}的传统，一把塞特迈MG 82阿梅利轻机枪`);
					break;
				case "Swiss":
					w.push(`并且，依照${his}的传统，一挺W+F-Bern MG51通用机枪`);
					break;
				case "Taiwanese":
					w.push(`并且，依照${his}的传统，一把205兵工厂T75轻机枪`);
					break;
				case "Turkish":
					w.push(`并且，秉承${his}的传统，一挺MKEK MG3通用机枪`);
					break;
				case "Ukrainian":
					w.push(`并且，为了符合${his}的传统，一把Fort-401轻机枪`);
					break;
				case "Vietnamese":
					w.push(`并且，秉承${his}的传统，一挺Z111 RPK轻机枪`);
					break;
				case "Zimbabwean":
					if (slave.race === "white") {
						w.push(`并且，与${his}的血统相称，一挺FN MAG-58通用机枪`);
					} else {
						w.push(`以及一挺 FN MAG 60.20 通用机枪`);
					}
					break;
				default:
					w.push(`以及一挺 FN MAG 60.20 通用机枪`);
			}
			w.push(`斜挂在 ${his} 的胸前。`);
		} else if ((slave.muscles + slave.height - 100) / 25 > 4) {
			w.push(`${He} has a ceramic`);
			switch (arcInfo.revivalSociety()) {
				case RevivalSociety.ROMAN: w.push('gladius'); break;
				case RevivalSociety.NEO_IMPERIAL: w.push(`knightly`); break;
				case RevivalSociety.EGYPTIAN: w.push(`khopesh`); break;
				case RevivalSociety.EDO: w.push(`katana`); break;
				case RevivalSociety.ARABIAN: w.push(`shamshir`); break;
				case RevivalSociety.CHINESE: w.push(`jian`); break;
				case RevivalSociety.AZTEC: w.push(`macuahuitl`); break;
				case RevivalSociety.ANTEBELLUM: w.push(`saber`); break;
				case null: w.push(``); break;
			}
			w.push(`剑绑在${his}背上`);
			switch (slave.nationality) {
				case "American":
					w.push(`以及一把秉承${his}传统的柯尔特 M16A4 突击步枪`);
					break;
				case "Argentinian":
					w.push(`并且，依照${his}的传统，一把FMAP FARA-83突击步枪`);
					break;
				case "Armenian":
				case "Belarusian":
				case "Kazakh":
				case "Uzbek":
					w.push(`以及一把秉承${his}传统的卡拉什尼科夫 AK-74M 突击步枪`);
					break;
				case "Australian":
					w.push(`以及，秉承${his}的传统，一支Lithgow EF88 Austeyr无托突击步枪`);
					break;
				case "Austrian":
					w.push(`以及，秉承${his}的传统，一支Steyr AUG A3无托突击步枪`);
					break;
				case "Belgian":
					w.push(`以及一把秉承${his}传统的 FN FNC M2 突击步枪`);
					break;
				case "Brazilian":
					w.push(`并且，秉承${his}的传统，一支IMBEL IA2突击步枪`);
					break;
				case "British":
				case "Scottish":
					w.push(`并且，依照${his}的传统，一把L85A3无托突击步枪`);
					break;
				case "Canadian":
					w.push(`以及一把秉承${his}传统的 Colt Canada MRR 突击步枪`);
					break;
				case "Chilean":
					w.push(`以及一把秉承${his}传统的 FAMAE ACE 22NC 突击步枪`);
					break;
				case "Chinese":
					w.push(`以及一把秉承${his}传统的北方工业 QBZ-95-1 无托突击步枪`);
					break;
				case "Colombian":
					w.push(`并且，秉承${his}的传统，一支Indumil ACE 22突击步枪`);
					break;
				case "Croatian":
					w.push(`以及，秉承${his}的传统，一支HS Produkt VHS-2无托突击步枪`);
					break;
				case "Cuban":
					w.push(`并且，秉承${his}的传统，一把AKM突击步枪`);
					break;
				case "Czech":
				case "Slovak":
					w.push(`以及一把秉承${his}传统的 CZUB CZ-806 BREN-2 突击步枪`);
					break;
				case "Filipina":
					w.push(`并且，秉承${his}的传统，一支Elitool M653P卡宾枪`);
					break;
				case "Finnish":
					w.push(`以及一把秉承${his}传统的 SAKO Rk 95 TP 突击步枪`);
					break;
				case "French":
					w.push(`以及，秉承${his}的传统，一支Nexter FAMAS G2无托突击步枪`);
					break;
				case "German":
					w.push(`以及，秉承${his}的传统，一支H&K G36A2突击步枪`);
					break;
				case "Hungarian":
					w.push(`以及一把秉承${his}传统的 FEG AMD-65M 突击步枪`);
					break;
				case "Indian":
					w.push(`并且，秉承${his}的传统，一把OFB MCIWS突击步枪`);
					break;
				case "Indonesian":
					w.push(`并且，秉承${his}的传统，一支Pindad SS2突击步枪`);
					break;
				case "Iranian":
					w.push(`以及，秉承${his}的传统，一支DIO KH-2002 Khaybar无托突击步枪`);
					break;
				case "Israeli":
					w.push(`并且，依照${his}的传统，一把IWI MTAR-21无托突击步枪`);
					break;
				case "Italian":
					w.push(`并且，依照${his}的传统，一把伯莱塔ARX-160突击步枪`);
					break;
				case "Japanese":
					w.push(`并且，依照${his}的传统，一把丰和89式突击步枪`);
					break;
				case "Korean":
					w.push(`以及一把秉承${his}传统的大宇 K2C1 突击步枪`);
					break;
				case "Mexican":
					w.push(`以及一把秉承${his}传统的 DGIM FX-05 Xiuhcoatl 突击步枪`);
					break;
				case "Peruvian":
					w.push(`以及一把秉承${his}传统的 SIMA FAD 无托突击步枪`);
					break;
				case "Polish":
					w.push(`并且，依照${his}的传统，一把FB MSBS突击步枪`);
					break;
				case "Romanian":
					w.push(`以及一把秉承${his}传统的 ROMARM PA md.86 突击步枪`);
					break;
				case "Russian":
					w.push(`并且，依照${his}的传统，一把Izhmash AN-94 Abakan突击步枪`);
					break;
				case "Serbian":
					w.push(`并且，依照${his}的传统，一把Zastava M21A突击步枪`);
					break;
				case "South African":
					w.push(`并且，秉承${his}的传统，一支Vektor R4突击步枪`);
					break;
				case "Spanish":
					w.push(`以及一把秉承${his}传统的 CETME C型战斗步枪`);
					break;
				case "Swedish":
					w.push(`以及一把秉承${his}传统的 Bofors Ak-5C 突击步枪`);
					break;
				case "Swiss":
					w.push(`并且，秉承${his}的传统，一支SIG SG 550突击步枪`);
					break;
				case "Thai":
					w.push(`并且，秉承${his}的传统，一支MND Type 11突击步枪`);
					break;
				case "Taiwanese":
					w.push(`并且，符合${his}传统的一支第205兵工厂T91突击步枪`);
					break;
				case "Turkish":
					w.push(`并且，秉承${his}的传统，一支MKEK MPT-76突击步枪`);
					break;
				case "Ukrainian":
					w.push(`并且，秉承${his}的传统，一支Fort-227突击步枪`);
					break;
				case "Vietnamese":
					w.push(`并且，秉承${his}的传统，一支Z111 AKM突击步枪`);
					break;
				case "Zimbabwean":
					if (slave.race === "white") {
						w.push(`并且，依照${his}的传统，一把FN FAL战斗步枪`);
					} else {
						w.push(`以及一把 FN F2000 无托突击步枪`);
					}
					break;
				default:
					w.push(`以及一把 FN F2000 无托突击步枪`);
			}
			w.push(`横挂在${his}的胸前。`);
		} else if ((slave.muscles + slave.height - 100) / 25 > 3) {
			w.push(`${He} has a`);
			switch (arcInfo.revivalSociety()) {
				case RevivalSociety.ROMAN: w.push('curved ceramic falcata'); break;
				case RevivalSociety.NEO_IMPERIAL: w.push('straight ceramic estoc'); break;
				case RevivalSociety.EGYPTIAN: w.push('sickle-shaped'); break;
				case RevivalSociety.EDO: w.push('curved ceramic wakizashi'); break;
				case RevivalSociety.ARABIAN: w.push('curved ceramic yatagan'); break;
				case RevivalSociety.CHINESE: w.push('curved ceramic dao'); break;
				case RevivalSociety.AZTEC: w.push('straight ceramic macuahuitl'); break;
				case RevivalSociety.ANTEBELLUM: w.push('curved ceramic saber'); break;
				case null: w.push('straight ceramic'); break;
			}
			w.push(`剑绑在${his}背上`);
			switch (slave.nationality) {
				case "American":
					w.push(`并且，秉承${his}的传统，一支KRISS Vector冲锋枪`);
					break;
				case "Argentinian":
					w.push(`并且，秉承${his}的传统，一支Halcon ML-63冲锋枪`);
					break;
				case "Armenian":
				case "Belarusian":
				case "Kazakh":
				case "Uzbek":
					w.push(`并且，秉承${his}的传统，一支卡拉什尼科夫AKS-74U PDW`);
					break;
				case "Austrian":
					w.push(`并且，为了契合${his}的血统，配备一把斯太尔AUG A3 Para XS无托冲锋枪`);
					break;
				case "Belgian":
					w.push(`并且，依照${his}的传统，一把FN P90无托个人防卫武器`);
					break;
				case "Brazilian":
					w.push(`并且，秉承${his}的传统，一支Taurus MT40 G2冲锋枪`);
					break;
				case "British":
				case "Scottish":
					w.push(`并且，秉承${his}的传统，一把L91A1冲锋枪`);
					break;
				case "Chilean":
					w.push(`并且，与${his}的血统相称，一支FAMAE SAF-200冲锋枪`);
					break;
				case "Chinese":
					w.push(`并且，秉承${his}的传统，一支Norinco QCQ-05冲锋枪`);
					break;
				case "Croatian":
					w.push(`并且，秉承${his}的传统，一支PM Agram 2000冲锋枪`);
					break;
				case "Filipina":
					w.push(`并且，与${his}的血统相称，一支Ferfrans SCW7个人防卫武器`);
					break;
				case "German":
					w.push(`并且，依照${his}的传统，一把H&K MP7A1个人防卫武器`);
					break;
				case "Indian":
					w.push(`并且，秉承${his}的传统，一把OFB MSMC冲锋枪`);
					break;
				case "Indonesian":
					w.push(`并且，秉承${his}的传统，一支Pindad PM1A1冲锋枪`);
					break;
				case "Iranian":
					w.push(`并且，依照${his}的传统，一把DIO MPT-9通达尔冲锋枪`);
					break;
				case "Israeli":
					w.push(`并且，秉承${his}的传统，一把IWI Uzi冲锋枪`);
					break;
				case "Italian":
					w.push(`并且，与${his}的血统相称，一支贝雷塔MX4冲锋枪`);
					break;
				case "Korean":
					w.push(`并且，依照${his}的传统，一把大宇K1A个人防卫武器`);
					break;
				case "Mexican":
					w.push(`并且，秉承${his}的传统，一支Mendoza Cobra冲锋枪`);
					break;
				case "Polish":
					w.push(`并且，依照${his}的传统，一把FB PM-06格劳伯瑞特冲锋枪`);
					break;
				case "Romanian":
					w.push(`并且，秉承${his}的传统，一支UM Cugir LP7冲锋枪`);
					break;
				case "Russian":
					w.push(`并且，依照${his}的传统，一把KBP PP-90M1冲锋枪`);
					break;
				case "Serbian":
					w.push(`并且，秉承${his}的传统，一支Zastava Master FLG冲锋枪`);
					break;
				case "South African":
					w.push(`并且，秉承${his}的传统，一支Milkor BXP冲锋枪`);
					break;
				case "Spanish":
					w.push(`并且，秉承${his}的传统，一支Star Z84冲锋枪`);
					break;
				case "Swedish":
					w.push(`并且，依照${his}的传统，一把卡尔·古斯塔夫m/45冲锋枪`);
					break;
				case "Swiss":
					w.push(`并且，秉承${his}的传统，一支SIG MPX冲锋枪`);
					break;
				case "Turkish":
					w.push(`并且，秉承${his}的传统，一支Sarsilmaz SAR 109冲锋枪`);
					break;
				case "Ukrainian":
					w.push(`并且，秉承${his}的传统，一支Fort-224无托冲锋枪`);
					break;
				case "Vietnamese":
					w.push(`并且，秉承${his}的传统，一挺Z111 K-50M轻机枪`);
					break;
				case "Zimbabwean":
					if (slave.race === "white") {
						w.push(`并且，秉承${his}的传统，一支Sterling Mk.IV冲锋枪`);
					} else {
						w.push(`and a H&K MP5 SMG`);
					}
					break;
				default:
					w.push(`and a H&K MP5 SMG`);
			}
			w.push(`横挂在${his}的胸前。`);
		} else {
			w.push(`${He} 有一个短陶瓷`);
			switch (arcInfo.revivalSociety()) {
				case RevivalSociety.ROMAN: w.push('pugio'); break;
				case RevivalSociety.NEO_IMPERIAL: w.push('baselard'); break;
				case RevivalSociety.EGYPTIAN: w.push('acinaces'); break;
				case RevivalSociety.EDO: w.push('tanto'); break;
				case RevivalSociety.ARABIAN: w.push('jambiya'); break;
				case RevivalSociety.CHINESE: w.push('nandao'); break;
				case RevivalSociety.AZTEC: w.push('macuahuitl'); break;
				case RevivalSociety.ANTEBELLUM: w.push('Bowie knife'); break;
				case null: w.push(''); break;
			}
			w.push(`剑绑在${his}背上`);
			switch (slave.nationality) {
				case "American":
					w.push(`并且，秉承${his}的传统，一支MAC-10冲锋手枪`);
					break;
				case "Armenian":
				case "Belarusian":
				case "Cuban":
				case "Kazakh":
				case "Ukrainian":
				case "Uzbek":
					w.push(`以及，秉承${his}的传统，一支Molot Ordnance Stechkin APS冲锋手枪`);
					break;
				case "Austrian":
					w.push(`并且，秉承${his}的传统，一支Steyr TMP冲锋手枪`);
					break;
				case "Belgian":
					w.push(`并且，依照${his}的传统，一把VBR-Belgium PDW冲锋手枪`);
					break;
				case "Chinese":
					w.push(`以及一把秉承${his}传统的重庆长风 CF-05 冲锋手枪`);
					break;
				case "Czech":
				case "Slovak":
					w.push(`以及一把秉承${his}传统的 CZUB CZ 75 Automatic 冲锋手枪`);
					break;
				case "German":
					w.push(`以及一把秉承${his}传统的 H&K VP70 冲锋手枪`);
					break;
				case "Hungarian":
					w.push(`并且，依照${his}的传统，一把FEG KGP-9冲锋手枪`);
					break;
				case "Israeli":
					w.push(`并且，依照${his}的传统，一把IWI Uzi Pro冲锋手枪`);
					break;
				case "Italian":
					w.push(`并且，依照${his}的传统，一把伯莱塔93R冲锋手枪`);
					break;
				case "Japanese":
					w.push(`并且，秉承${his}的传统，一支Minebea PM-9冲锋手枪`);
					break;
				case "Mexican":
					w.push(`以及一把秉承${his}传统的 Trejo Modelo 2 Especial 冲锋手枪`);
					break;
				case "Peruvian":
					w.push(`并且，秉承${his}的传统，一支SIMA MGP-87冲锋手枪`);
					break;
				case "Polish":
					w.push(`并且，秉承${his}的传统，一支WITU PMM冲锋手枪`);
					break;
				case "Romanian":
					w.push(`以及，秉承${his}的传统，一支UMS Pistolul md.98 Dracula冲锋手枪`);
					break;
				case "Russian":
					w.push(`以及一把秉承${his}传统的 KBP OTs-33 Pernach 冲锋手枪`);
					break;
				case "Swedish":
					w.push(`并且，为了契合${his}的血统，配备一把萨博·博福斯动力CBJ-MS冲锋手枪`);
					break;
				case "Swiss":
					w.push(`以及一把秉承${his}传统的 B+T MP9 冲锋手枪`);
					break;
				case "Turkish":
					w.push(`以及一把秉承${his}传统的 TiSAS Zigana F 冲锋手枪`);
					break;
				default:
					w.push(`以及一把格洛克 18 冲锋手枪`);
			}
			w.push(`at ${his} 身旁。`);
		}

		return w.join(" ");
	}
};
