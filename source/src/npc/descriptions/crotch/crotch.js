/**
 * @param {FC.SlaveState} slave
 * @param {DescType} [descType=DescType.NORMAL]
 * @returns {string}
 */
App.Desc.crotch = function(slave, descType = DescType.NORMAL) {
	const r = [];
	const {
		he, him, his, He, His, hers
	} = getPronouns(slave);
	if (V.showClothing === 1 && descType !== DescType.MARKET) {
		// Industrial Dairy - does not need to check chastity settings as slaves are stripped bare.
		if (slave.assignment === Job.DAIRY && V.dairyRestraintsSetting > 1) {
			if (V.dairyPregSetting > 1 && slave.vagina > -1) {
				r.push(`${slave.slaveName}的阴道被一个巨大的 dildo 占据了，`);
				if (isFertile(slave) || (!fertKnown(slave) && !isMenstruating(slave) && isFertile(slave, true))) {
					r.push(`用其精液浇灌 ${his} 的子宫。`);
				} else {
					r.push(`定期射精排出药物和治疗剂。`);
				}
			}
			if (slave.balls > 0) {
				if (slave.dick > 0) {
					r.push(`${slave.slaveName}的阴茎埋在${his}的挤奶机的精液收集器里。`);
				} else {
					r.push(`这个挤奶机将一个杯子紧贴在${slave.slaveName}的小阴茎孔上，因为${he}有睾丸，但没有阴茎。`);
				}
			}
		} else {
			const clothing = App.Data.clothes.get(slave.clothes);
			if (clothing && clothing.desc && "crotch" in clothing.desc) {
				r.push(clothing.desc.crotch(slave));
			} else {
				switch (slave.clothes) {
					case "a Fuckdoll suit":
						r.push(`${slave.slaveName}'s`);
						if (slave.dick > 0) {
							if (slave.dick > 6) {
								r.push(`absurd`);
							} else if (slave.dick > 4) {
								r.push(`big`);
							} else if (slave.dick > 2) {
								r.push(`modest`);
							} else {
								r.push(`pathetic`);
							}
							if (canAchieveErection(slave)) {
								r.push(`阴茎被Fuckdoll套装的系统痛苦地保持坚硬。它被紧密地包裹在套装保护材料形成的避孕套状延伸部分中，防止其感受到任何真实的快感。`);
								if (slave.scrotum > 0) {
									r.push(`${His} 的阴囊在服装里有一个单独且紧得难受的囊袋。`);
								}
							} else {
								r.push(`soft cock`);
								if (slave.scrotum > 0) {
									r.push(`and balls are`);
								} else {
									r.push(`is`);
								}
								r.push(`被困在腹部下方，被 Fuckdoll 服的保护材料所束缚`);
							}
						}
						if (slave.vagina > -1) {
							if (slave.dick > 0) {
								r.push(`与此同时，${His} 的前穴完全裸露在外。`);
							} else {
								r.push(`前部孔洞完全裸露，因为Fuckdoll套装的保护材料留出了空间。`);
							}
						} else if (slave.dick === 0) {
							r.push(`生殖器区域被无特色的Fuckdoll材料覆盖；那里没什么值得一看的。`);
						}
						break;
					case "conservative clothing":
						if (slave.dick > 6) {
							r.push(`在${slave.slaveName}的裤子裆部有一处离谱的隆起。`);
						} else if (slave.dick > 3) {
							r.push(`${slave.slaveName}的裤子裆部有明显隆起。`);
						} else if (slave.dick > 1) {
							r.push(`在${slave.slaveName}的裤子裆部有一处适中的隆起。`);
						} else {
							r.push(`${slave.slaveName}的裤子裆部完全平滑。`);
						}
						break;
					case "spats and a tank top":
						if (slave.dick > 7) {
							r.push(`${slave.slaveName} 紧身裤的一侧裤腿下有一条被紧紧包裹、大得离谱的凸起。`);
							if (slave.dick > 8) {
								r.push(`${His} 的绑腿太短，遮不住 ${his} 的阴茎`);
								if (slave.dick === 9) {
									r.push(`head`);
								}
								r.push(`从 ${his} 的裤腿里露出来。`);
							}
						} else if (slave.dick > 6) {
							r.push(`在${slave.slaveName}的紧身裤裆部，有一个大得离谱、被紧紧裹住的凸起。`);
						} else if (slave.dick > 3) {
							r.push(`${slave.slaveName}的护腿裤裆部有一个被紧紧包裹的隆起。`);
						} else if (slave.dick > 1) {
							r.push(`在${slave.slaveName}的紧身短裤裆部有一处微微隆起，被紧紧包裹着。`);
						} else if (slave.dick > 0) {
							r.push(`${slave.slaveName}的长统靴足够紧，突出了${his}令人尴尬的小阴茎。`);
						} else if (slave.clit > 3) {
							r.push(`${slave.slaveName}的紧身裤裆部有一处紧贴着的隆起，${he}移动时似乎非常令人分心。`);
						} else if (slave.balls > 0 && slave.scrotum > 0) {
							r.push(`在${slave.slaveName}的紧身裤裆部，有两个被紧紧裹住的凸起。`);
						} else if (slave.vagina > -1) {
							r.push(`${His}紧身短裤紧紧包裹着${his}的裆部，紧得${his}`);
							if (slave.vagina === 0) {
								r.push(`virgin`);
							}
							r.push(`阴道显然可见。`);
						} else {
							r.push(`${His}紧身裤袜紧贴着${his}完全光滑的胯部。`);
						}
						break;
					case "stretch pants and a crop-top":
						if (slave.dick > 8) {
							r.push(`${slave.slaveName} 的弹力裤在裆部和裤腿处有夸张的隆起。`);
						} else if (slave.dick > 4) {
							r.push(`${slave.slaveName}弹力裤的裆部有明显鼓起。`);
						} else if (slave.dick > 2) {
							r.push(`${slave.slaveName}的弹力裤裆部有适度的隆起。`);
						} else if (slave.dick > 0) {
							r.push(`${slave.slaveName}的弹力裤裆部有一个可怜的小凸起。`);
						} else if (slave.vagina > -1) {
							r.push(`${His}的弹力裤紧得能透过布料直接看出${he}没穿内衣。`);
						} else {
							r.push(`${His} 的紧身裤太紧了，透过布料都能看出 ${he} 没穿内衣，不过 ${he} 也没什么好遮掩的。`);
						}
						break;
					case "chains":
						if (slave.dick > 0) {
							r.push(`${slave.slaveName} 的一条铁链从 ${his} 腰间垂下，末端靠近 ${his} 阴茎，这样当 ${he} 移动时，铁链偶尔会打到 ${him} 的阴茎。`);
						} else if (slave.vagina === -1) {
							r.push(`${slave.slaveName}的锁链让${his}的腹股沟裸露无物；那里什么也没有，无法束缚。`);
						} else {
							r.push(`${slave.slaveName} 的阴道有一条链子紧紧地穿过 ${his} 阴唇。`);
						}
						break;
					case "Western clothing":
						r.push(`${slave.slaveName}的皮套裤没有裤裆，所以${his}`);
						if (slave.dick > 2) {
							r.push(`dick dangles`);
						} else if (slave.vagina === -1) {
							r.push(`featureless groin is`);
						} else if (slave.dick > 0) {
							r.push(`little dick is`);
						} else {
							r.push(`pussy is`);
						}
						r.push(`bare.`);
						break;
					case "body oil":
						if (slave.dick > 0 && slave.vagina > -1) {
							r.push(`${slave.slaveName}的两性生殖器表面都被仔细处理过。`);
						} else if (slave.dick > 0) {
							r.push(`${slave.slaveName}的阴茎被深情地`);
						} else if (slave.vagina === -1) {
							r.push(`${slave.slaveName}的无特征阴部已被温柔地`);
						} else {
							r.push(`${slave.slaveName} 的阴道已被温柔地`);
						}
						r.push(`oiled.`);
						break;
					case "a toga":
						if (slave.dick > 3) {
							r.push(`有什么东西把 ${slave.slaveName} 的托加长袍前面顶了起来。`);
						} else if (slave.dick > 0) {
							r.push(`${slave.slaveName}的阴茎藏在${his}托加袍后面。`);
						} else if (slave.vagina === -1) {
							r.push(`${slave.slaveName}的无特征的腹股沟被${his}的托加长袍遮住了。`);
						} else {
							r.push(`${slave.slaveName}的阴户被${his}的托加长袍遮住了。`);
						}
						break;
					case "a huipil":
						r.push(`${slave.slaveName}'s`);
						if (slave.dick > 3) {
							r.push(`阴茎足够长，龟头一直垂到${his}短款维皮尔前襟的下方。`);
						} else if (slave.dick > 0) {
							r.push(`当 ${he} 移动时，huipil 偶尔会在前方鼓起。`);
						} else if (slave.vagina === -1) {
							r.push(`huipil 仅仅下垂到足以遮住 ${his} 无特色的阴茎部位。`);
						} else {
							r.push(`huipil 勉强垂到足以遮住 ${his} 胯部.`);
						}
						break;
					case "attractive lingerie for a pregnant woman":
						if (slave.dick > 7 && canAchieveErection(slave) && slave.devotion > 20 && slave.bellyPreg >= 5000) {
							r.push(`${slave.slaveName}的巨大勃起被${his}痛苦地压下去了。`);
							if (slave.bellyPreg > 2000) {
								r.push(`pregnancy.`);
							} else if (slave.bellyImplant > 2000) {
								r.push(`rounded belly.`);
							} else {
								r.push(`swollen belly.`);
							}
						} else if ((slave.dick > 5) && canAchieveErection(slave) && (slave.devotion > 20) && (slave.bellyPreg >= 5000)) {
							r.push(`${slave.slaveName}的巨大勃起被${his}痛苦地压下去了。`);
							if (slave.bellyPreg > 2000) {
								r.push(`pregnancy.`);
							} else if (slave.bellyImplant > 2000) {
								r.push(`rounded belly.`);
							} else {
								r.push(`swollen belly.`);
							}
						} else if ((slave.dick > 7) && canAchieveErection(slave) && (slave.devotion > 20)) {
							r.push(`${slave.slaveName}的勃起非常巨大，以至于${he}将其束缚在${his}的胸罩下以限制其头部。`);
							if (slave.boobs > 800) {
								r.push(`它的头部从${his}的乳沟中探出，顶端滑稽地搁在${his}的下巴下方。`);
							}
						} else if ((slave.dick > 5) && canAchieveErection(slave) && (slave.devotion > 20)) {
							r.push(`${slave.slaveName}的勃起太大，以至于${he}将其束缚在${his}的胸罩下以限制其头部。`);
							if (slave.boobs > 800) {
								r.push(`它的头从${his}的乳沟中探出来。`);
							}
						} else if ((slave.dick > 3) && (slave.vagina > -1)) {
							r.push(`${slave.slaveName} 的丝绸内裤无法遮住 ${his} 她的双性生殖器，因为 ${his} 阴茎太大。${He} 只是把它拉到一边，导致 ${his} 的阴道也裸露在外。`);
						} else if ((slave.dick > 0) && (slave.vagina > -1)) {
							r.push(`${slave.slaveName}的丝绸内裤 modest 地遮住了 ${his} 的双性生殖器，只要 ${he} 不动太多，但 ${his} 的阴茎总会有办法滑出来，暴露 ${his} 的阴道。`);
						} else if (slave.dick > 3) {
							r.push(`${slave.slaveName}的丝绸内裤无法遮住${his}的阴茎。${He}只是把它拉到一边。`);
						} else if (slave.dick > 0) {
							r.push(`只要${he}不太过动弹，${slave.slaveName}的丝质内裤就能端庄地遮住${his}的阴茎，但它总有办法滑出来。`);
						} else if (slave.vagina === -1) {
							r.push(`${slave.slaveName}的丝绸内裤优雅地覆盖了${his}无特征的阴部。`);
						} else {
							r.push(`${slave.slaveName}的丝绸内裤端庄地覆盖了${his}的阴户。`);
						}
						break;
					case "a maternity dress":
						if (slave.dick > 5) {
							r.push(`可以看到${his}的衣服下鼓起了一大块东西。`);
						} else if (slave.dick > 2) {
							r.push(`当${he}移动时，${his}的连衣裙前襟偶尔会被撑起。`);
						} else if (slave.vagina === -1) {
							r.push(`${slave.slaveName}的连衣裙得当地遮住了${his}无特征的下体。`);
						} else {
							r.push(`${slave.slaveName}的连衣裙含蓄地遮住了${his}的阴部。`);
						}
						break;
					case "a slutty qipao":
						r.push(`${slave.slaveName}'s`);
						if (slave.bellyPreg >= 5000 || slave.weight > 95 || (slave.bellyAccessory === "一个巨大的共情孕肚") || (slave.bellyAccessory === "一个大型共情孕肚") || (slave.bellyAccessory === "一个中等共情肚")) {
							r.push(`旗袍甚至远远遮不到${his}的胯部。`);
						} else if (slave.dick > 3) {
							r.push(`肉棒足够长，其头部垂落至${his}短旗袍的前襟下方。`);
						} else if (slave.dick > 0) {
							r.push(`${he}动起来时，旗袍前襟偶尔会撑起。`);
						} else if (slave.vagina === -1) {
							r.push(`旗袍几乎下垂到足以遮住${his}无特色的阴部。`);
						} else {
							r.push(`旗袍勉强垂到足以遮住 ${his} 胯部.`);
						}
						break;
					case "uncomfortable straps":
						r.push(`${slave.slaveName}的绑带`);
						if (hasBothLegs(slave)) {
							r.push(`between ${his} legs`);
						} else {
							r.push(`along ${his} perineum`);
						}
						r.push(`has a steel ring`);
						if (slave.dick > 0 && slave.vagina > -1) {
							r.push(`在 ${his} 阴茎的基部周围，让它通过，并在 ${his} 阴道上戴一个环。`);
						} else if (slave.dick > 0) {
							r.push(`位于 ${his} 阴茎根部，让它从中穿过。`);
						} else if (slave.vagina === -1) {
							r.push(`穿过 ${his} 无特征的腹股沟上的小孔。`);
						} else {
							r.push(`over ${his} 小穴。`);
						}
						break;
					case "shibari ropes":
						if (!(slave.chastityPenis) && (slave.dick > 4) && canAchieveErection(slave) && (slave.devotion > 20) && (slave.belly >= 5000)) {
							r.push(`${slave.slaveName}的绳子将${his}巨大的阴茎绑在了${his}的底部。`);
							if (slave.bellyPreg > 2000) {
								r.push(`pregnant`);
							} else if (slave.bellyImplant > 2000) {
								r.push(`rounded`);
							} else {
								r.push(`swollen`);
							}
							r.push(`腹部。`);
						} else if (!(slave.chastityPenis) && (slave.dick > 4) && canAchieveErection(slave) && (slave.devotion > 20)) {
							r.push(`${slave.slaveName}的绳子将${his}巨大的阴茎牢牢绑在${his}的腹部上。`);
							if (slave.boobs > 400) {
								r.push(`它太长了，以至于头部停在了${his}的乳房之间。`);
							}
						} else if ((slave.dick > 0) && (slave.vagina > -1)) {
							r.push(`${slave.slaveName}的绳子编织成复杂的图案，用来捆绑${his}复杂的生殖器部位。`);
						} else if (slave.dick > 0) {
							r.push(`${slave.slaveName}的绳索中有一圈紧紧套在${his}阴茎的根部。`);
						} else if (slave.vagina === -1) {
							r.push(`${slave.slaveName} 用几根绳子勾勒出 ${his} 无特色的生殖器，以引起注意。`);
						} else {
							r.push(`${slave.slaveName}有一根绳子紧紧勒在${his}的阴唇间。`);
						}
						break;
					case "restrictive latex":
						r.push(`${slave.slaveName}'s`);
						if (slave.dick > 0 && slave.vagina > -1) {
							r.push(`通过乳胶上一个特殊的孔，可以看见双性生殖器。`);
						} else if (slave.dick > 0) {
							r.push(`乳胶上有个洞，让${his}的阴茎裸露而脆弱。`);
						} else if (slave.vagina === -1) {
							r.push(`乳胶在 ${his} 无特色的阴部上没有孔洞。`);
						} else {
							r.push(`乳胶有一个洞，让${his}的 pussy 暴露且脆弱。`);
						}
						break;
					case "attractive lingerie":
						r.push(`${slave.slaveName}'s`);
						if (slave.dick > 7 && canAchieveErection(slave) && slave.devotion > 20 && slave.belly >= 5000) {
							r.push(`巨大的勃起被 ${his} 疼痛地压下。`);
							if (slave.bellyPreg > 2000) {
								r.push(`pregnancy.`);
							} else if (slave.bellyImplant > 2000) {
								r.push(`rounded belly.`);
							} else {
								r.push(`swollen belly.`);
							}
						} else if ((slave.dick > 5) && canAchieveErection(slave) && (slave.devotion > 20) && (slave.belly >= 5000)) {
							r.push(`巨大的勃起被 ${his}痛苦地压下去`);
							if (slave.bellyPreg > 2000) {
								r.push(`pregnancy.`);
							} else if (slave.bellyImplant > 2000) {
								r.push(`rounded belly.`);
							} else {
								r.push(`swollen belly.`);
							}
						} else if ((slave.dick > 7) && canAchieveErection(slave) && (slave.devotion > 20)) {
							r.push(`勃起如此巨大，以至于${he}通过将它的头部夹在${his}的胸罩下进行了限制。`);
							if (slave.boobs > 800) {
								r.push(`它的头部从${his}的乳沟中探出，顶端滑稽地搁在${his}的下巴下方。`);
							}
						} else if ((slave.dick > 5) && canAchieveErection(slave) && (slave.devotion > 20)) {
							r.push(`勃起如此之大，以至于${he}通过将它的头部夹在${his}的胸罩下进行了限制。`);
							if (slave.boobs > 800) {
								r.push(`它的头从${his}的乳沟中探出来。`);
							}
						} else if ((slave.dick > 3) && (slave.vagina > -1)) {
							r.push(`蕾丝吊带裤无法遮盖${his}的两性生殖器，因为${his}的阴茎太大。${He}只是将它拉到一边，让${his}的阴道也裸露出来。`);
						} else if ((slave.dick > 0) && (slave.vagina > -1)) {
							r.push(`蕾丝丁字裤优雅地遮盖着 ${his} 的两性生殖器，只要 ${he} 不动太多，但 ${his} 的阴茎总能找到方法滑出来，暴露 ${his} 的阴蒂。`);
						} else if (slave.dick > 3) {
							r.push(`蕾丝吊带裤无法遮住 ${his} 的阴茎。 ${He} 只是把它拉到一边。`);
						} else if (slave.dick > 0) {
							r.push(`蕾丝丁字裤端庄地遮住${his}的阴茎，只要${he}不太动就行，但它总会滑出来。`);
						} else if (slave.vagina === -1) {
							r.push(`蕾丝吊带袜含蓄地遮盖着 ${his} 无特色的阴部。`);
						} else {
							r.push(`蕾丝吊带袜优雅地遮盖着 ${his}的阴部。`);
						}
						break;
					case "a succubus outfit":
						r.push(`${slave.slaveName}的皮裙剪裁得前面完全不遮任何东西，下摆刚好垂到上方`);
						if (slave.dick > 0) {
							r.push(`${his} 阴茎的根部。`);
						} else if (slave.vagina === -1) {
							r.push(`${his} featureless groin.`);
						} else {
							r.push(`${his} clit.`);
						}
						break;
					case "kitty lingerie":
						r.push(`${slave.slaveName}的内裤`);
						if (slave.dick > 5) {
							r.push(`无法遮掩${his}巨大的阴茎，它被夹在柔软的猫耳布料之间。`);
						} else if (slave.dick > 3) {
							r.push(`从${his}巨大阴茎的尺寸可以看出隆起。`);
						} else if ((slave.dick > 0) && (slave.vagina > -1)) {
							r.push(`遮盖 ${his} 的双性器。`);
						} else if (slave.dick > 0) {
							r.push(`cover ${his} penis.`);
						} else if (slave.vagina === -1) {
							r.push(`遮盖${his}无毛的生殖器区域。`);
						} else {
							r.push(`cover ${his} 小穴。`);
						}
						break;
					case "a burkini":
						r.push(`${slave.slaveName}的布基尼旨在端庄地遮盖${his}`);
						if (slave.dick > 5 && slave.vagina > -1) {
							r.push(`双性生殖器，但${his}之间的隆起大小`);
							if (hasBothLegs(slave)) {
								r.push(`legs`);
							} else {
								r.push(`hips`);
							}
							r.push(`显示出那效果有多好。`);
						} else if (slave.dick > 5) {
							r.push(`阴茎，但隆起部分的大小在 ${his} 之间`);
							if (hasBothLegs(slave)) {
								r.push(`legs`);
							} else {
								r.push(`hips`);
							}
							r.push(`显示出那效果有多好。`);
						} else if ((slave.dick > 0) && (slave.vagina > -1)) {
							r.push(`双性器，它确实如此。`);
						} else if (slave.dick > 0) {
							r.push(`阴茎，它确实有。`);
						} else if (slave.vagina === -1) {
							r.push(`没有生殖器的腹股沟，它很容易做到这一点。`);
						} else {
							r.push(`阴道，它确实如此。`);
						}
						break;
					case "a monokini":
						r.push(`${slave.slaveName}'s`);
						if (slave.dick > 3) {
							r.push(`鸡巴在${his}连体泳衣的前部顶出一个大鼓包。`);
						} else if ((slave.dick > 0) && (slave.vagina > -1)) {
							r.push(`两性生殖器在${his}的比基尼前部形成一个小隆起。`);
						} else if (slave.dick > 0) {
							r.push(`鸡巴在${his}连体泳衣的前部顶出一个小鼓包。`);
						} else if (slave.vagina === -1) {
							r.push(`连体比基尼下装的前面和底部没有凸起或棱线。`);
						} else {
							r.push(`阴道在${his}的单件泳衣底部形成小褶皱。`);
						}
						break;
					case "a cybersuit":
						r.push(`${slave.slaveName}'s`);
						if (slave.dick > 3) {
							r.push(`鸡巴在${his}紧身衣的前部顶出一个大鼓包。`);
						} else if ((slave.dick > 0) && (slave.vagina > -1)) {
							r.push(`两性生殖器在${his}的连体泳衣前部形成一个小隆起。`);
						} else if (slave.dick > 0) {
							r.push(`鸡巴在${his}紧身衣的前部顶出一个小鼓包。`);
						} else if (slave.vagina === -1) {
							r.push(`连体衣遮住了${his}胯部毫无特征的样子。`);
						} else {
							r.push(`阴蒂在${his}的连体衣底部创造出柔软的小褶皱。`);
						}
						break;
					case "a tight Imperial bodysuit":
						r.push(`${slave.slaveName}'s`);
						if (slave.dick > 3) {
							r.push(`粗大的鸡巴在${his}紧身衣前方顶出明显的凸起。`);
						} else if ((slave.dick > 0) && (slave.vagina > -1)) {
							r.push(`两性生殖器在${his}的连体泳衣前部形成一个小隆起。`);
						} else if (slave.dick > 0) {
							r.push(`阴茎在${his}紧身衣前部顶出一个相当可悲的凸起。`);
						} else if (slave.vagina === -1) {
							r.push(`连体衣遮住了${his}胯部毫无特征的样子。`);
						} else {
							r.push(`阴道在${his}的连体衣下裆部形成了一个明显的丰满的骆驼趾凹痕。`);
						}
						break;
					case "a string bikini":
						r.push(`${slave.slaveName}'s`);
						if (slave.dick > 7 && canAchieveErection(slave) && slave.devotion > 20 && slave.belly >= 5000) {
							r.push(`巨大的勃起被 ${his} 疼痛地压下。`);
							if (slave.bellyPreg > 2000) {
								r.push(`pregnancy.`);
							} else if (slave.bellyImplant > 2000) {
								r.push(`rounded belly.`);
							} else {
								r.push(`swollen belly.`);
							}
						} else if (slave.dick > 5 && canAchieveErection(slave) && slave.devotion > 20 && slave.belly >= 5000) {
							r.push(`巨大的勃起被 ${his}痛苦地压下去`);
							if (slave.bellyPreg > 2000) {
								r.push(`pregnancy.`);
							} else if (slave.bellyImplant > 2000) {
								r.push(`rounded belly.`);
							} else {
								r.push(`swollen belly.`);
							}
						} else if (slave.dick > 7 && canAchieveErection(slave) && slave.devotion > 20) {
							r.push(`勃起如此巨大，以至于 ${he} 被限制在 ${his} 的吊带比基尼上衣后面。`);
							if (slave.boobs > 800) {
								r.push(`它的头部从${his}的乳沟中探出，顶端滑稽地搁在${his}的下巴下方。`);
							}
						} else if (slave.dick > 5 && canAchieveErection(slave) && slave.devotion > 20) {
							r.push(`勃起如此之大，以至于 ${he} 被限制在 ${his} 的吊带比基尼上衣后面。`);
							if (slave.boobs > 800) {
								r.push(`它的头从${his}的乳沟中探出来。`);
							}
						} else if ((slave.dick > 0) && (slave.vagina > -1)) {
							r.push(`干脆放弃了，把${his}比基尼下装推到一边，因为适合雌雄同体的比基尼下装还没被设计出来。`);
						} else if (slave.dick > 0) {
							r.push(`系带比基尼泳裤的正面更像是香蕉吊床。`);
						} else if (slave.vagina === -1) {
							r.push(`string bikini 隐藏了 ${his} 阴部的无特征`);
						} else {
							r.push(`细绳比基尼淫荡地勒在${his}的阴唇之间。`);
						}
						break;
					case "a nipple bikini":
						r.push(`${slave.slaveName}'s`);
						if (slave.dick > 7 && canAchieveErection(slave) && slave.devotion > 20 && slave.belly >= 5000) {
							r.push(`巨大的勃起被 ${his} 疼痛地压下。`);
							if (slave.bellyPreg > 2000) {
								r.push(`pregnancy.`);
							} else if (slave.bellyImplant > 2000) {
								r.push(`rounded belly.`);
							} else {
								r.push(`swollen belly.`);
							}
						} else if (slave.dick > 5 && canAchieveErection(slave) && slave.devotion > 20 && slave.belly >= 5000) {
							r.push(`巨大的勃起被 ${his}痛苦地压下去`);
							if (slave.bellyPreg > 2000) {
								r.push(`pregnancy.`);
							} else if (slave.bellyImplant > 2000) {
								r.push(`rounded belly.`);
							} else {
								r.push(`swollen belly.`);
							}
						} else if (slave.dick > 7 && canAchieveErection(slave) && slave.devotion > 20) {
							r.push(`勃起如此巨大，以至于${his}的比基尼下装更像是它的附属品，而不是任何支撑。${He}会用${his}的上衣来束缚它，但即使是最轻微的跳动也会把它撕裂。`);
						} else if (slave.dick > 5 && canAchieveErection(slave) && slave.devotion > 20) {
							r.push(`勃起得如此之大，以至于它骄傲地从 ${his} 的比基尼底部露出来。${He} 会用 ${his} 的上衣来束缚它，但即使是最轻微的跳动也会把它撕裂。`);
						} else if ((slave.dick > 0) && (slave.vagina > -1)) {
							r.push(`干脆放弃了，把${his}比基尼下装推到一边，因为适合雌雄同体的比基尼下装还没被设计出来。`);
						} else if (slave.dick > 0) {
							r.push(`比基尼泳裤的前面更像是香蕉吊袋。`);
						} else if (slave.vagina === -1) {
							r.push(`比基尼遮住了 ${his} 阴部的平坦之处。`);
						} else {
							r.push(`比基尼紧紧裹住${his}的阴唇。`);
						}
						break;
					case "a scalemail bikini":
						r.push(`${slave.slaveName}'s`);
						if (slave.dick > 7 && canAchieveErection(slave) && slave.devotion > 20 && slave.belly >= 5000) {
							r.push(`巨大的勃起被 ${his} 疼痛地压下。`);
							if (slave.bellyPreg > 2000) {
								r.push(`pregnancy.`);
							} else if (slave.bellyImplant > 2000) {
								r.push(`rounded belly.`);
							} else {
								r.push(`swollen belly.`);
							}
						} else if (slave.dick > 5 && canAchieveErection(slave) && slave.devotion > 20 && slave.belly >= 5000) {
							r.push(`巨大的勃起被 ${his}痛苦地压下去`);
							if (slave.bellyPreg > 2000) {
								r.push(`pregnancy.`);
							} else if (slave.bellyImplant > 2000) {
								r.push(`rounded belly.`);
							} else {
								r.push(`swollen belly.`);
							}
						} else if (slave.dick > 7 && canAchieveErection(slave) && slave.devotion > 20) {
							r.push(`勃起如此巨大，以至于 ${he} 被限制在 ${his} 的鳞片比基尼上衣后面。`);
							if (slave.boobs > 800) {
								r.push(`它的头部从${his}的乳沟中探出，顶端滑稽地搁在${his}的下巴下方。`);
							}
						} else if ((slave.dick > 5) && canAchieveErection(slave) && (slave.devotion > 20)) {
							r.push(`勃起如此之大，以至于 ${he} 被限制在 ${his} 的鳞片比基尼上衣后面。`);
							if (slave.boobs > 800) {
								r.push(`它的头从${his}的乳沟中探出来。`);
							}
						} else if ((slave.dick > 0) && (slave.vagina > -1)) {
							r.push(`干脆放弃了，把${his}鳞甲下装推到一边，因为适合雌雄同体的比基尼下装还没被设计出来。`);
						} else if (slave.dick > 0) {
							r.push(`鳞甲比基尼下装在正面更像是个香蕉吊兜。`);
						} else {
							r.push(`锁子甲比基尼遮住了 ${his} 的下体。`);
						}
						break;
					case "striped panties":
						r.push(`${slave.slaveName}'s`);
						if (slave.dick > 7 && canAchieveErection(slave) && slave.devotion > 20 && slave.belly >= 5000) {
							r.push(`巨大的勃起被 ${his} 疼痛地压下。`);
							if (slave.bellyPreg > 2000) {
								r.push(`pregnancy.`);
							} else if (slave.bellyImplant > 2000) {
								r.push(`rounded belly.`);
							} else {
								r.push(`swollen belly.`);
							}
						} else if ((slave.dick > 5) && canAchieveErection(slave) && (slave.devotion > 20) && (slave.belly >= 5000)) {
							r.push(`巨大的勃起被 ${his}痛苦地压下去`);
							if (slave.bellyPreg > 2000) {
								r.push(`pregnancy.`);
							} else if (slave.bellyImplant > 2000) {
								r.push(`rounded belly.`);
							} else {
								r.push(`swollen belly.`);
							}
						} else if ((slave.dick > 7) && canAchieveErection(slave) && (slave.devotion > 20)) {
							r.push(`巨大的勃起完全无法控制。`);
							if (slave.boobs > 800) {
								r.push(`它的头部从${his}的乳沟中探出，顶端滑稽地搁在${his}的下巴下方。`);
							}
						} else if ((slave.dick > 5) && canAchieveErection(slave) && (slave.devotion > 20)) {
							r.push(`勃起完全不受限制。`);
							if (slave.boobs > 800) {
								r.push(`它的头从${his}的乳沟中探出来。`);
							}
						} else if ((slave.dick > 0) && (slave.vagina > -1)) {
							r.push(`阴茎在 ${his} 内裤的紧身材料下相当明显。`);
						} else if (slave.dick > 0) {
							r.push(`内裤在前面更像是香蕉吊袋。`);
						} else {
							r.push(`内裤遮住了 ${his} 的私处。`);
						}
						break;
					case "clubslut netting":
						r.push(`${slave.slaveName}'s`);
						if (slave.dick > 0 && slave.vagina > -1) {
							r.push(`她的两性生殖器需要在 ${his} 的网状物上开一个大洞，以保持通风和可触及性。`);
						} else if ((slave.dick > 0) && (slave.scrotum > 1)) {
							r.push(`阴茎在 ${his} 网状物上有一个自己的孔，但 ${his} 的睾丸被限制在里面。`);
						} else if (slave.dick > 0) {
							r.push(`阴茎在${his}的网状物上有一个洞。`);
						} else if (slave.vagina === -1) {
							r.push(`clubslut 网状物覆盖了 ${his} 无特征的阴部，使得那里什么都没有变得不那么明显。`);
						} else {
							r.push(`阴道因${his}的网状物上的一个洞而裸露。`);
						}
						break;
					case "a cheerleader outfit":
						r.push(`${slave.slaveName}'s`);
						if (slave.dick > 7 && canAchieveErection(slave) && slave.devotion > 20 && slave.belly >= 5000) {
							r.push(`巨大的 erection 将 ${his}的裙子压向 ${his}`);
							if (slave.bellyPreg > 2000) {
								r.push(`pregnant`);
							} else if (slave.bellyImplant > 2000) {
								r.push(`rounded`);
							} else {
								r.push(`swollen`);
							}
							r.push(`腹部，露出${his}的裸露阴道。`);
						} else if ((slave.dick > 5) && canAchieveErection(slave) && (slave.devotion > 20) && (slave.belly >= 5000)) {
							r.push(`巨大的 erection 将 ${his}的裙子压向 ${his}`);
							if (slave.bellyPreg > 2000) {
								r.push(`pregnant`);
							} else if (slave.bellyImplant > 2000) {
								r.push(`rounded`);
							} else {
								r.push(`swollen`);
							}
							r.push(`腹部，露出${his}的裸露阴道。`);
						} else if ((slave.dick > 7) && canAchieveErection(slave) && (slave.devotion > 20)) {
							r.push(`巨大的勃起如此之大以至于 ${he} 把它向上抵在 ${his} 的腹部和 ${his} 的下腹部下方。`);
							if (slave.boobs > 800) {
								r.push(`它的头部从${his}的乳沟中探出，顶端滑稽地搁在${his}的下巴下方。`);
							}
						} else if ((slave.dick > 5) && canAchieveErection(slave) && (slave.devotion > 20)) {
							r.push(`勃起的阴茎如此巨大，以至于 ${he} 的阴茎被卡在 ${his} 的腹部上方和 ${his} 的上衣下方。`);
							if (slave.boobs > 800) {
								r.push(`它的头从${his}的乳沟中探出来。`);
							}
						} else if (slave.dick > 5) {
							r.push(`啦啦队短裙并不是为拥有像 ${hers} 那样大阴茎的人设计的；它的下半部分很容易从裙边下露出来。`);
						} else if (slave.dick > 3) {
							r.push(`啦啦队短裙并不是为拥有像 ${hers} 那样大阴茎的人设计的；它的头部很容易在裙边下被看到。`);
						} else if (slave.dick > 0) {
							r.push(`啦啦队裙能相当好地遮住${his}的阴茎，只要${he}站着不动。`);
						} else if (slave.vagina === -1) {
							r.push(`啦啦队短裙掩盖了${his}阴部的平坦。`);
						} else {
							r.push(`啦啦队的短裙经常翻起，露出${his}裸露的阴道。`);
						}
						break;
					case "cutoffs and a t-shirt":
						r.push(`${slave.slaveName}'s`);
						if (slave.dick > 7 && canAchieveErection(slave) && slave.devotion > 20) {
							r.push(`勃起如此巨大，以至于无法合上${his}的牛仔裤短裤。${He}的${his}飞扣完全解开，${his}巨大的阴茎骄傲地露在外面。`);
						} else if ((slave.dick > 5) && canAchieveErection(slave) && (slave.devotion > 20)) {
							r.push(`勃起如此之大，以至于无法合上${his}的牛仔裤短裤。${He}的${his}飞扣解开，${his}巨大的阴茎骄傲地露在外面。`);
						} else if (slave.dick > 5) {
							r.push(`牛仔裤被截断得很短，而 ${his} 的巨大阴茎突出来，被夹在一条腿之间。`);
						} else if ((slave.dick > 0) && (slave.vagina > -1)) {
							r.push(`牛仔裤短裤很短，但还算能遮住${his}的阴茎和阴道。`);
						} else if (slave.dick > 0) {
							r.push(`jean cutoffs 短短的，但能 decently 覆盖 ${his} 阴茎。`);
						} else if (slave.vagina === -1) {
							r.push(`jean cutoffs 简短但能很好地覆盖 ${his} 无特征的腹股沟。`);
						} else {
							r.push(`jean cutoffs 短款牛仔裤虽然很短，但仍然能很好地覆盖 ${his} 阴部前面。`);
						}
						break;
					case "a halter top dress":
						r.push(`${slave.slaveName}'s`);
						if (slave.dick > 3) {
							r.push(`阴茎撑起了${his}美丽的吊带连衣裙的前部。`);
						} else if ((slave.dick > 0) && (slave.vagina > -1)) {
							r.push(`两性生殖器被${his}的美丽吊带裙遮住。`);
						} else if (slave.dick > 0) {
							r.push(`阴茎被${his}美丽的吊带裙遮住了。`);
						} else if (slave.vagina === -1) {
							r.push(`没有特征的阴部被 ${his} 紧身胸衣连衣裙遮住了。`);
						} else {
							r.push(`阴道被 ${his} 美丽的吊带连衣裙遮盖着。`);
						}
						break;
					case "a ball gown":
						r.push(`${slave.slaveName}'s`);
						if (slave.dick > 3) {
							r.push(`阴茎撑起了${his}华丽的丝绸晚礼服的前部。`);
						} else if ((slave.dick > 0) && (slave.vagina > -1)) {
							r.push(`两性生殖器被${his}的华丽丝绸礼服遮住。`);
						} else if (slave.dick > 0) {
							r.push(`阴茎被${his}华丽的丝绸晚礼服遮住了。`);
						} else if (slave.vagina === -1) {
							r.push(`无特色的生殖器被${his}华丽的丝绸长裙所遮盖。`);
						} else {
							r.push(`阴道被 ${his} 穿着华丽的丝绸长裙遮盖着。`);
						}
						break;
					case "an evening dress":
						r.push(`${slave.slaveName}'s`);
						if (slave.dick > 4) {
							r.push(`阴茎如此巨大，以至于能透过${his}性感晚礼服的腿部开口看到。`);
						} else if (slave.dick > 3) {
							r.push(`阴茎撑起了 ${his} 性感晚礼服的前部，将大腿开叉几乎拉到 ${his} 的阴部，角度正好合适。`);
						} else if ((slave.dick > 0) && (slave.vagina > -1)) {
							r.push(`双性生殖器被 ${his} 奢华的晚礼服所遮掩。`);
						} else if (slave.dick > 0) {
							r.push(`阴茎被${his}性感的晚礼服遮住。`);
						} else if (slave.vagina === -1) {
							r.push(`没有特征的阴部被 ${his} 淑女晚礼服遮住了。`);
						} else {
							r.push(`阴部被 ${his} 深具诱惑力的晚礼服遮掩。`);
						}
						break;
					case "slutty business attire":
						r.push(`${slave.slaveName}'s`);
						if (slave.dick > 3) {
							r.push(`龟头从${his}短裙下摆垂下来。`);
						} else if ((slave.dick > 0) && (slave.vagina > -1)) {
							r.push(`两性生殖器几乎被 ${his}的裙子遮住了。`);
						} else if (slave.dick > 0) {
							r.push(`阴茎几乎被${his}的裙子遮住。`);
						} else if (slave.vagina === -1) {
							r.push(`无特征的臀部几乎被 ${his} 裙子遮住。`);
						} else {
							r.push(`阴道几乎被${his}的裙子遮住。`);
						}
						break;
					case "nice business attire":
						r.push(`${slave.slaveName}'s`);
						if (slave.dick > 3) {
							r.push(`保守的裙子在前方鼓起。`);
						} else if ((slave.dick > 0) && (slave.vagina > -1)) {
							r.push(`两性生殖器被 ${his}的裙子很好地遮住了。`);
						} else if (slave.dick > 0) {
							r.push(`保守的裙子丝毫没有透露出其后方的阴茎。`);
						} else if (slave.vagina === -1) {
							r.push(`保守的裙子丝毫看不出其背后那种反常的无特征状态。`);
						} else {
							r.push(`保守的裙子丝毫没有透露出其后方的阴道。`);
						}
						break;
					case "a comfortable bodysuit":
						r.push(`${slave.slaveName}'s`);
						if (slave.dick > 0 && slave.vagina > -1) {
							r.push(`两性生殖器被${his}的紧身衣略微遮挡。`);
						} else if (slave.dick > 0) {
							r.push(`阴茎在 ${his} 紧身衣的紧身材料下相当明显。`);
						} else if (slave.vagina === -1) {
							r.push(`舒适的连体衣贴合 ${his} 的阴部，足以清楚地表明那里什么都没有。`);
						} else {
							r.push(`身体紧贴着${his}的阴部，形成完美的露臀装。`);
						}
						break;
					case "a military uniform":
					case "a red army uniform":
						if (slave.dick > 3) {
							r.push(`${slave.slaveName}的制服裙前方鼓起。`);
						} else if ((slave.dick > 0) && (slave.vagina > -1)) {
							r.push(`${slave.slaveName} 的两性生殖器被 ${his} 的裙子很好地遮住了。`);
						} else if (slave.vagina > -1) {
							r.push(`${slave.slaveName}的制服裙子没有透露出其后方的阴部。`);
						} else if (slave.vagina === -1) {
							r.push(`${slave.slaveName}的制服裙子并未透露其背后毫无特征的私处。`);
						} else if (slave.dick > 0) {
							r.push(`${slave.slaveName}的制服裙子没有透露出其后方的阴茎。`);
						}
						break;
					case "a confederate army uniform":
					case "a schutzstaffel uniform":
						if (slave.dick > 3) {
							r.push(`${slave.slaveName}的制服裤前方鼓起。`);
						} else if ((slave.dick > 0) && (slave.vagina > -1)) {
							r.push(`${slave.slaveName}的两性生殖器被${his}的裤子很好地遮住了。`);
						} else if (slave.vagina > -1) {
							r.push(`${slave.slaveName}的制服裤子没有透露出其后方的阴部。`);
						} else if (slave.vagina === -1) {
							r.push(`${slave.slaveName}的制服裤子并未透露其背后毫无特征的私处。`);
						} else if (slave.dick > 0) {
							r.push(`${slave.slaveName}的制服裤子没有透露出其后方的阴茎。`);
						}
						break;
					case "a slutty schutzstaffel uniform":
						if (slave.dick > 3) {
							r.push(`${slave.slaveName}的制服迷你裙前方鼓起。`);
						} else if ((slave.dick > 0) && (slave.vagina > -1)) {
							r.push(`${slave.slaveName} 的两性生殖器被 ${his} 的迷你裙很好地遮住了。`);
						} else if (slave.vagina > -1) {
							r.push(`${slave.slaveName}的制服迷你裙没有透露出其后方的阴部。`);
						} else if (slave.vagina === -1) {
							r.push(`${slave.slaveName}的制服短裙并未透露其背后毫无特征的私处。`);
						} else if (slave.dick > 0) {
							r.push(`${slave.slaveName}的制服迷你裙没有透露出其后方的阴茎。`);
						}
						break;
					case "an apron":
						if (slave.dick > 4) {
							r.push(`${slave.slaveName} 的围裙前方有明显隆起。`);
						} else if ((slave.dick > 0) && (slave.vagina > -1)) {
							r.push(`${slave.slaveName}的两性生殖器被${his}的围裙在前面遮住了。`);
						} else if (slave.dick > 0) {
							r.push(`${slave.slaveName} 的阴茎被 ${his} 的围裙遮住了。`);
						} else if (slave.vagina > -1) {
							r.push(`${slave.slaveName}的阴部被${his}的围裙遮住了前面。`);
						} else if (slave.vagina === -1) {
							r.push(`${slave.slaveName}无特色的下体被${his}的围裙在前面遮住了。`);
						}
						break;
					case "overalls":
					case "overalls and flannel":
						if (slave.dick > 6) {
							r.push(`${slave.slaveName}的背带裤前部有明显隆起。`);
						} else if ((slave.dick > 0) && (slave.vagina > -1)) {
							r.push(`${slave.slaveName}的工装裤遮住了${his}两性生殖器。`);
						} else if (slave.dick > 0) {
							r.push(`${slave.slaveName} 的工装裤覆盖着 ${his} 的阴茎。`);
						} else if (slave.vagina > -1) {
							r.push(`${slave.slaveName} 的工装裤覆盖着 ${his} 的阴道。`);
						} else if (slave.vagina === -1) {
							r.push(`${slave.slaveName}的工装裤遮住了${his}无特色的生殖器部位。`);
						}
						break;
					case "a bunny outfit":
						if (slave.dick > 4) {
							r.push(`${slave.slaveName}的连体衣裆部有明显隆起。`);
						} else if (slave.dick > 0) {
							r.push(`${slave.slaveName}泰迪熊的裆部微微鼓起。`);
						} else if (slave.vagina === -1) {
							r.push(`${slave.slaveName} 的连体内衣裆部完美无瑕，且令人起疑地毫无特征。`);
						} else {
							r.push(`${slave.slaveName}的连体内衣紧得形成明显的骆驼趾。`);
						}
						break;
					case "a kimono":
						if (slave.dick > 3) {
							r.push(`尽管${slave.slaveName}的和服剪裁精良，但很明显${he}有什么东西`);
							if (hasBothLegs(slave)) {
								r.push(`between ${his} 双腿。`);
							} else {
								r.push(`at ${his} crotch.`);
							}
						} else if ((slave.dick > 0) && (slave.vagina > -1)) {
							r.push(`${slave.slaveName}的和服得当地遮住了${his}的两性生殖器。`);
						} else if (slave.dick > 0) {
							r.push(`${slave.slaveName}的和服含蓄地遮住了${his}的阴茎。`);
						} else if (slave.vagina === -1) {
							r.push(`${slave.slaveName}的和服得当地遮住了${his}无特征的下体。`);
						} else {
							r.push(`${slave.slaveName}的和服含蓄地遮住了${his}的阴部。`);
						}
						break;
					case "a biyelgee costume":
						if (slave.dick > 3) {
							r.push(`尽管${slave.slaveName}的服装剪裁精良，但很明显${he}有什么东西`);
							if (hasBothLegs(slave)) {
								r.push(`between ${his} 双腿。`);
							} else {
								r.push(`at ${his} crotch.`);
							}
						} else if ((slave.dick > 0) && (slave.vagina > -1)) {
							r.push(`${slave.slaveName}的戏服得当地遮住了${his}的两性生殖器。`);
						} else if (slave.dick > 0) {
							r.push(`${slave.slaveName}的服装含蓄地遮住了${his}的阴茎。`);
						} else if (slave.vagina === -1) {
							r.push(`${slave.slaveName}的戏服得当地遮住了${his}无特征的下体。`);
						} else {
							r.push(`${slave.slaveName}的服装含蓄地遮住了${his}的阴部。`);
						}
						break;
					case "a dirndl":
						if (slave.dick > 3) {
							r.push(`尽管${slave.slaveName}的阿尔卑斯连衣裙剪裁精良，但很明显${he}有什么东西`);
							if (hasBothLegs(slave)) {
								r.push(`between ${his} 双腿。`);
							} else {
								r.push(`at ${his} crotch.`);
							}
						} else if ((slave.dick > 0) && (slave.vagina > -1)) {
							r.push(`${slave.slaveName}的女式围裙得当地遮住了${his}的两性生殖器。`);
						} else if (slave.dick > 0) {
							r.push(`${slave.slaveName}的dirndl含蓄地遮住了${his}的阴茎。`);
						} else if (slave.vagina === -1) {
							r.push(`${slave.slaveName}的女式围裙得当地遮住了${his}无特征的下体。`);
						} else {
							r.push(`${slave.slaveName}的dirndl含蓄地遮住了${his}的阴部。`);
						}
						break;
					case "a latex catsuit":
						r.push(`${slave.slaveName}'s`);
						if (slave.dick > 0 && slave.vagina > -1) {
							r.push(`被乳胶包裹的阴茎和阴道正等待通过 ${his} 的裆部拉链暴露出来。`);
						} else if (slave.dick > 0) {
							r.push(`用 latex 材质包裹的阴茎正等待通过 ${his} 阴囊拉链暴露出来。`);
						} else if (slave.vagina === -1) {
							r.push(`乳胶覆盖的下体可以通过 ${his} 的裆部拉链暴露出来，尽管这样做没什么意义。`);
						} else {
							r.push(`乳胶包裹的阴道正等待通过 ${his} 的胯部拉链暴露出来。`);
						}
						break;
					case "a leotard":
						r.push(`${slave.slaveName}'s`);
						if (slave.dick > 0 && canAchieveErection(slave)) {
							r.push(`紧身连体衣没有为${his}的阴茎提供额外的空间，所以当${he}勃起时，每一条血管都能透过面料清晰可见。`);
						} else if (slave.dick > 0) {
							r.push(`柔软的阴茎被 ${his} 紧身衣的紧身材料清晰地勾勒出来。`);
						} else if (slave.clit > 1) {
							r.push(`连体衣紧紧地贴着 ${his} 的阴道，以至于 ${his} 引人注目的阴蒂清晰可见。`);
						} else if (slave.vagina === -1) {
							r.push(`紧身连体衣包裹着${his}的下腹部，很明显那里什么也没有。`);
						} else {
							r.push(`连体泳衣紧贴着 ${his} 的阴道，形成一个诱人的骆驼峰。`);
						}
						break;
					case "a mini dress":
						r.push(`${slave.slaveName}'s`);
						if (slave.dick > 7 && canAchieveErection(slave) && slave.devotion > 20 && slave.belly >= 5000) {
							r.push(`巨大的勃起被痛苦地钉在 ${his} 的前面`);
							if (slave.bellyPreg > 2000) {
								r.push(`gravid`);
							} else if (slave.bellyImplant > 2000) {
								r.push(`rounded`);
							} else {
								r.push(`swollen`);
							}
							r.push(`肚子，在${his}连衣裙紧绷的布料下清晰可见。`);
						} else if ((slave.dick > 5) && canAchieveErection(slave) && (slave.devotion > 20) && (slave.belly >= 5000)) {
							r.push(`巨大的勃起痛苦地被钉在${his}的前面`);
							if (slave.bellyPreg > 2000) {
								r.push(`gravid`);
							} else if (slave.bellyImplant > 2000) {
								r.push(`rounded`);
							} else {
								r.push(`swollen`);
							}
							r.push(`肚子，在${his}连衣裙紧绷的布料下清晰可见。`);
						} else if ((slave.dick > 7) && canAchieveErection(slave) && (slave.devotion > 20)) {
							r.push(`巨大的勃起沿着 ${his} 的胸部上升，在 ${his} 裙子紧绷的布料上完全可见。`);
						} else if ((slave.dick > 5) && canAchieveErection(slave) && (slave.devotion > 20)) {
							r.push(`巨大的勃起向上延伸至 ${his} 的胸部，在 ${his} 裙子紧绷的布料上清晰可见。`);
						} else if ((slave.dick > 3) && canAchieveErection(slave) && (slave.devotion > 20) && (slave.belly >= 5000)) {
							r.push(`勃起紧贴在${his}的底部`);
							if (slave.bellyPreg > 2000) {
								r.push(`gravid`);
							} else if (slave.bellyImplant > 2000) {
								r.push(`rounded`);
							} else {
								r.push(`swollen`);
							}
							r.push(`腹部在${his}连衣裙紧身面料下清晰可见。`);
						} else if ((slave.dick > 3) && canAchieveErection(slave) && (slave.devotion > 20)) {
							r.push(`勃起的阴茎紧贴着${his}的腹部，在${his}紧身的连衣裙下清晰可见。`);
						} else if (slave.dick > 5) {
							r.push(`短裙根本无法遮住${his}巨大的阴茎；下半部分从裙摆下方露了出来。`);
						} else if (slave.dick > 3) {
							r.push(`短裙根本无法遮住${his}的大阴茎；它的头部从裙摆下探出头来。`);
						} else if ((slave.dick > 0) && (slave.vagina > -1)) {
							r.push(`短裙几乎遮不住${his}的阴茎隆起，裙摆下隐约露出${his}的裸露阴部。`);
						} else if (slave.dick > 0) {
							r.push(`短裙几乎遮不住 ${his} 阴茎的隆起。`);
						} else if (slave.chastityVagina) {
							r.push(`短裙下摆下方隐约露出 ${his} 擦亮的贞操带。`);
						} else if (slave.chastityAnus) {
							r.push(`短裙在裙摆下留下了一丝 ${his} 光滑的肛交贞操带的暗示。`);
						} else if (slave.vagina === -1) {
							r.push(`短裙在裙摆下方留下了一丝 ${his} 无特征的腹股沟的暗示。`);
						} else {
							r.push(`短裙在裙摆下隐约露出一截 ${his} 的裸露阴部。`);
						}
						break;
					case "a nice maid outfit":
						r.push(`${slave.slaveName}'s`);
						if (slave.dick > 0 && slave.vagina > -1) {
							r.push(`两性生殖器被 ${his}的功能性围裙保护着。`);
						} else if (slave.dick > 0) {
							r.push(`阴茎受到${his}实用围裙的保护。`);
						} else if (slave.vagina === -1) {
							r.push(`无特征的腹股沟受到 ${his} 个功能性围裙的保护。`);
						} else {
							r.push(`阴道被${his}的功能性围裙保护着。`);
						}
						break;
					case "a nice nurse outfit":
						if (slave.dick > 3) {
							r.push(`${slave.slaveName}的裤子前面鼓起。`);
						} else if ((slave.dick > 0) && (slave.vagina > -1)) {
							r.push(`${slave.slaveName}的两性生殖器被${his}的裤子很好地遮住了。`);
						} else if (slave.dick > 0) {
							r.push(`${slave.slaveName}的裤子没有透露出后面藏着的阴茎的任何线索。`);
						} else if (slave.vagina === -1) {
							r.push(`${slave.slaveName}的裤子没有透露出其后方无特色的阴部。`);
						} else {
							r.push(`${slave.slaveName}的裤子没有透露出后面藏着的阴部的任何线索。`);
						}
						break;
					case "a schoolgirl outfit":
						if (slave.dick > 3) {
							r.push(`${slave.slaveName}的龟头清晰可见，在${his}裙摆下晃荡。`);
						} else if (slave.dick > 0) {
							r.push(`有什么东西正顶着${slave.slaveName}格子裙的前面。`);
						} else if (slave.vagina === -1) {
							r.push(`${slave.slaveName} 的格子裙抬起，露出 ${his} 无特色的阴部。`);
						} else {
							r.push(`${slave.slaveName}的格子裙一受到轻微挑逗就会抬起，露出${his}的阴道。`);
						}
						break;
					case "a slutty maid outfit":
						r.push(`${slave.slaveName}'s`);
						if (slave.dick > 3) {
							r.push(`龟头在${his}短围裙的下摆下方晃荡。`);
						} else if ((slave.dick > 0) && (slave.vagina > -1)) {
							r.push(`双性生殖器被 ${his} 短围裙遮掩得并不好。`);
						} else if (slave.dick > 0) {
							r.push(`阴茎几乎被${his}的短围裙遮住。`);
						} else if (slave.vagina === -1) {
							r.push(`没有特征的阴部几乎被 ${his} 短围裙遮盖着。`);
						} else {
							r.push(`屁股几乎被 ${his} 条短围裙遮住。`);
						}
						break;
					case "a slutty nurse outfit":
						if (slave.dick > 3) {
							r.push(`${slave.slaveName}的裙子绷得够紧，显出了后面${his}阴茎的巨大轮廓。`);
						} else if ((slave.dick > 0) && (slave.vagina > -1)) {
							r.push(`${slave.slaveName}的裙子足够紧，能显示出其后雌雄同体生殖器的轮廓。`);
						} else if (slave.dick > 0) {
							r.push(`${slave.slaveName}的裙子紧得能显出${his}阴茎在裙后的轮廓。`);
						} else if (slave.vagina > -1) {
							r.push(`${slave.slaveName}的裙子几乎不够长，无法遮住${his}的阴部。`);
						}
						break;
					case "a hijab and abaya":
					case "a niqab and abaya":
						if (slave.dick > 4) {
							r.push(`当${he}移动时，偶尔有什么东西顶得${his}的阿巴亚长袍前襟鼓起。`);
						} else if ((slave.dick > 0) && (slave.vagina > -1)) {
							r.push(`${slave.slaveName} 的阿巴亚恰当地遮住了 ${his} 她的两性生殖器。`);
						} else if (slave.dick > 0) {
							r.push(`${slave.slaveName}的阿拜亚恰当地遮住了${his}的阴茎。`);
						} else if (slave.vagina === -1) {
							r.push(`${slave.slaveName} 的阿巴亚恰当地遮住了 ${his} 无特色的生殖器区域。`);
						} else {
							r.push(`${slave.slaveName}的阿拜亚恰当地遮住了${his}的阴道。`);
						}
						break;
					case "a klan robe":
						if (slave.dick > 4) {
							r.push(`当${he}移动时，${his}的长袍前襟偶尔会被某物顶起。`);
						} else if ((slave.dick > 0) && (slave.vagina > -1)) {
							r.push(`${slave.slaveName}的长袍恰当地遮住了${his}两性生殖器。`);
						} else if (slave.dick > 0) {
							r.push(`${slave.slaveName}的长袍得体地遮住了${his}的阴茎。`);
						} else if (slave.vagina === -1) {
							r.push(`${slave.slaveName}的长袍恰当地遮住了${his}无特征的阴部。`);
						} else {
							r.push(`${slave.slaveName}的长袍得体地遮住了${his}的阴道。`);
						}
						break;
					case "a burqa":
						if (slave.dick > 6) {
							r.push(`当${he}移动时，偶尔有什么东西顶得${his}的罩袍前襟鼓起。`);
						} else if ((slave.dick > 0) && (slave.vagina > -1)) {
							r.push(`${slave.slaveName}的罩袍得当地遮住了${his}的两性生殖器。`);
						} else if (slave.dick > 0) {
							r.push(`${slave.slaveName}的布卡恰当地遮住了${his}的阴茎。`);
						} else if (slave.vagina === -1) {
							r.push(`${slave.slaveName}的罩袍得当地遮住了${his}无特征的下体。`);
						} else {
							r.push(`${slave.slaveName}的布卡恰当地遮住了${his}的阴道。`);
						}
						break;
					case "a tube top and thong":
					case "a thong":
					case "a slutty klan robe":
					case "a t-shirt and thong":
						if (slave.dick > 3) {
							r.push(`当${he}移动时，${his}的丁字裤鼓胀得快要撑破。`);
						} else if ((slave.dick > 0) && (slave.vagina > -1)) {
							r.push(`${slave.slaveName}的丁字裤不当地遮住了${his}两性生殖器。`);
						} else if (slave.dick > 0) {
							r.push(`${slave.slaveName}的丁字裤不甚得体地遮住了${his}的阴茎。`);
						} else if (slave.vagina === -1) {
							r.push(`${slave.slaveName}的丁字裤不当地遮住了${his}无特征的阴部。`);
						} else {
							r.push(`${slave.slaveName}的丁字裤不甚得体地遮住了${his}的阴道。`);
						}
						break;
					case "a button-up shirt and panties":
					case "a sweater and panties":
					case "panties and pasties":
					case "a t-shirt and panties":
					case "a tank-top and panties":
					case "striped underwear":
					case "panties":
						if (slave.dick > 6) {
							r.push(`当${he}移动时，${his}的内裤鼓胀得快要撑破。`);
						} else if ((slave.dick > 0) && (slave.vagina > -1)) {
							r.push(`${slave.slaveName}的内裤不当地遮住了${his}两性生殖器。`);
						} else if (slave.dick > 0) {
							r.push(`${slave.slaveName}的内裤不甚得体地遮住了${his}的阴茎。`);
						} else if (slave.vagina === -1) {
							r.push(`${slave.slaveName}的内裤不当地遮住了${his}无特征的阴部。`);
						} else {
							r.push(`${slave.slaveName}的内裤不甚得体地遮住了${his}的阴道。`);
						}
						break;
					case "a bra":
					case "a button-up shirt":
					case "a sweater":
					case "a tank-top":
					case "a tube top":
					case "a striped bra":
					case "an oversized t-shirt":
					case "a t-shirt":
					case "a sports bra":
						if (slave.dick > 6) {
							r.push(`${his} 的服装无法掩盖 ${his} 摆动的阴茎。`);
						} else if ((slave.dick > 0) && (slave.vagina > -1)) {
							r.push(`${slave.slaveName}的服装无法遮掩${his}的两性生殖器。`);
						} else if (slave.dick > 0) {
							r.push(`${slave.slaveName}的服装无法遮掩${his}的阴茎。`);
						} else if (slave.vagina === -1) {
							r.push(`${slave.slaveName}的服装无法遮掩${his}无特征的生殖器区域。`);
						} else {
							r.push(`${slave.slaveName}的服装无法遮掩${his}的阴道。`);
						}
						break;
					case "pasties":
						if (slave.dick > 0) {
							r.push(`${slave.slaveName}的阴茎完全暴露在外，只有头部被一片贴片遮盖。`);
						} else if (slave.vagina === -1) {
							r.push(`${slave.slaveName}的无特征的阴部完全暴露在外，只有覆盖着${his}秘密孔洞的贴片遮住了它。`);
						} else {
							r.push(`${slave.slaveName}的阴部完全暴露出来，除了覆盖着${his}阴蒂的贴片。`);
						}
						break;
					case "a gothic lolita dress":
						if (slave.dick > 6) {
							r.push(`当${he}移动时，偶尔有什么东西顶得${his}的连衣裙前襟鼓起。`);
						} else if ((slave.dick > 0) && (slave.vagina > -1)) {
							r.push(`${slave.slaveName}的连衣裙得当地遮住了${his}的两性生殖器。`);
						} else if (slave.dick > 0) {
							r.push(`${slave.slaveName}的连衣裙得体地遮住了${his}的阴茎。`);
						} else if (slave.vagina === -1) {
							r.push(`${slave.slaveName}的连衣裙得当地遮住了${his}无特征的下体。`);
						} else {
							r.push(`${slave.slaveName}的连衣裙得体地遮住了${his}的阴部。`);
						}
						break;
					case "a hanbok":
						if (slave.dick > 6) {
							r.push(`当${he}移动时，偶尔有什么东西顶得${his}的韩服前襟鼓起。`);
						} else if ((slave.dick > 0) && (slave.vagina > -1)) {
							r.push(`${slave.slaveName}的韩服得当地遮住了${his}的两性生殖器。`);
						} else if (slave.dick > 0) {
							r.push(`${slave.slaveName}的韩服得体地遮住了${his}的阴茎。`);
						} else if (slave.vagina === -1) {
							r.push(`${slave.slaveName}的韩服得当地遮住了${his}无特征的下体。`);
						} else {
							r.push(`${slave.slaveName}的韩服得体地遮住了${his}的阴部。`);
						}
						break;
					case "a police uniform":
						if (slave.dick > 6) {
							r.push(`当${he}移动时，${his}的裤子前部偶尔会被某物顶起。`);
						} else if ((slave.dick > 0) && (slave.vagina > -1)) {
							r.push(`${slave.slaveName}的裤子恰当地遮住了${his}两性生殖器。`);
						} else if (slave.dick > 0) {
							r.push(`${slave.slaveName}的裤子得体地遮住了${his}的阴茎。`);
						} else if (slave.vagina === -1) {
							r.push(`${slave.slaveName}的裤子恰当地遮住了${his}无特征的阴部。`);
						} else {
							r.push(`${slave.slaveName}的裤子得体地遮住了${his}的阴道。`);
						}
						break;
					case "a nice pony outfit":
					case "a slutty pony outfit":
						if (slave.dick > 6) {
							r.push(`当${he}动时，有时会有东西顶起${his}小马装的前面。`);
						} else if ((slave.dick > 0) && (slave.vagina > -1)) {
							r.push(`${slave.slaveName}的马装不雅地遮住了${his}的双性生殖器。`);
						} else if (slave.dick > 0) {
							r.push(`${slave.slaveName}的马术装不当地遮住了${his}的阴茎。`);
						} else if (slave.vagina === -1) {
							r.push(`${slave.slaveName}的马装不雅地遮住了${his}无特征的阴部。`);
						} else {
							r.push(`${slave.slaveName}的马术装不当地遮住了${his}的阴户。`);
						}
						break;
					case "a one-piece swimsuit":
						if (slave.dick > 6) {
							r.push(`当${he}移动时，${his}的泳衣前部偶尔会被某物顶起。`);
						} else if ((slave.dick > 0) && (slave.vagina > -1)) {
							r.push(`${slave.slaveName}的泳装恰当地遮住了${his}两性生殖器。`);
						} else if (slave.dick > 0) {
							r.push(`${slave.slaveName}的泳装得体地遮住了${his}的阴茎。`);
						} else if (slave.vagina === -1) {
							r.push(`${slave.slaveName}的泳装恰当地遮住了${his}无特征的阴部。`);
						} else {
							r.push(`${slave.slaveName}的泳装得体地遮住了${his}的阴道。`);
						}
						break;
					case "a t-shirt and jeans":
					case "cutoffs":
					case "jeans":
					case "a sweater and cutoffs":
						if (slave.dick > 6) {
							r.push(`当${he}移动时，${his}的阴茎几乎从${his}的牛仔裤中滑出。`);
						} else if ((slave.dick > 0) && (slave.vagina > -1)) {
							r.push(`${slave.slaveName}的牛仔裤得当地遮住了${his}的两性生殖器。`);
						} else if (slave.dick > 0) {
							r.push(`${slave.slaveName}的牛仔裤得体地遮住了${his}的阴茎。`);
						} else if (slave.vagina === -1) {
							r.push(`${slave.slaveName}的牛仔裤得当地遮住了${his}无特征的下体。`);
						} else {
							r.push(`${slave.slaveName}的牛仔裤得体地遮住了${his}的阴部。`);
						}
						break;
					case "a skimpy loincloth":
						if (slave.dick > 6) {
							r.push(`当${he}移动时，偶尔有什么东西顶得${his}的缠腰布前襟鼓起。`);
						} else if ((slave.dick > 0) && (slave.vagina > -1)) {
							r.push(`${slave.slaveName}的缠腰布不当地遮住了${his}两性生殖器。`);
						} else if (slave.dick > 0) {
							r.push(`${slave.slaveName}的围裙不加掩饰地遮住了${his}的阴茎。`);
						} else if (slave.vagina === -1) {
							r.push(`${slave.slaveName}的缠腰布不当地遮住了${his}无特征的阴部。`);
						} else {
							r.push(`${slave.slaveName}的围裙不加掩饰地遮住了${his}的阴部。`);
						}
						break;
					case "an oversized t-shirt and boyshorts":
					case "boyshorts":
						if (slave.dick > 6) {
							r.push(`当${he}动时，${his}男孩短裤前面的凸起会弹动。`);
						} else if ((slave.dick > 0) && (slave.vagina > -1)) {
							r.push(`${slave.slaveName}的男孩短裤几乎无法遮掩${his}的双性生殖器。`);
						} else if (slave.dick > 0) {
							r.push(`${slave.slaveName}的男式短裤几乎遮不住${his}的阴茎。`);
						} else if (slave.vagina === -1) {
							r.push(`${slave.slaveName}的短裤几乎遮不住${his}毫无特征的 groin。`);
						} else {
							r.push(`${slave.slaveName}的男式短裤几乎遮不住${his}的阴道。`);
						}
						break;
					case "sport shorts and a t-shirt":
					case "sport shorts and a sports bra":
					case "sport shorts":
						if (slave.dick > 6) {
							r.push(`当${he}移动时，${his}短裤前的凸起会晃动。`);
						} else if ((slave.dick > 0) && (slave.vagina > -1)) {
							r.push(`${slave.slaveName}的短裤部分遮住了${his}两性生殖器。`);
						} else if (slave.dick > 0) {
							r.push(`${slave.slaveName}的短裤部分遮住了${his}的阴茎。`);
						} else if (slave.vagina === -1) {
							r.push(`${slave.slaveName}的短裤部分遮住了${his}无特征的阴部。`);
						} else {
							r.push(`${slave.slaveName}的短裤部分遮住了${his}的阴道。`);
						}
						break;
					case "leather pants and pasties":
					case "leather pants":
					case "leather pants and a tube top":
						if (slave.dick > 6) {
							r.push(`当${he}动时，${his}的隆起撑紧了${his}皮裤的前面。`);
						} else if ((slave.dick > 0) && (slave.vagina > -1)) {
							r.push(`${slave.slaveName}的皮裤不雅地遮住了${his}的双性生殖器。`);
						} else if (slave.dick > 0) {
							r.push(`${slave.slaveName}的皮裤不当地遮住了${his}的阴茎。`);
						} else if (slave.vagina === -1) {
							r.push(`${slave.slaveName}的皮裤不雅地遮住了${his}无特征的阴部。`);
						} else {
							r.push(`${slave.slaveName}的皮裤不当地遮住了${his}的阴户。`);
						}
						break;
					case "a hijab and blouse":
						if (slave.dick > 6) {
							r.push(`在${slave.slaveName}的裙子裆部有一处离谱的隆起。`);
						} else if (slave.dick > 4) {
							r.push(`${slave.slaveName}的裙子裆部有明显隆起。`);
						} else if (slave.dick > 2) {
							r.push(`在${slave.slaveName}的裙子裆部有一处适中的隆起。`);
						} else {
							r.push(`${slave.slaveName}的裙子裆部完全平滑。`);
						}
						break;
					case "a long qipao":
						if (slave.dick > 3) {
							r.push(`当${he}移动时，${his}的旗袍前襟偶尔会被某物顶起。`);
						} else if ((slave.dick > 0) && (slave.vagina > -1)) {
							r.push(`${slave.slaveName}的旗袍恰当地遮住了${his}两性生殖器。`);
						} else if (slave.dick > 0) {
							r.push(`${slave.slaveName}的旗袍得体地遮住了${his}的阴茎。`);
						} else if (slave.vagina === -1) {
							r.push(`${slave.slaveName}的旗袍恰当地遮住了${his}无特征的阴部。`);
						} else {
							r.push(`${slave.slaveName}的旗袍得体地遮住了${his}的阴道。`);
						}
						break;
					case "battledress":
						if (slave.dick > 3) {
							r.push(`${slave.slaveName}的工装裤前裆鼓起。`);
						} else if ((slave.dick > 0) && (slave.vagina > -1)) {
							r.push(`${slave.slaveName}的作战裤保护着${his}的两性生殖器。`);
						} else if (slave.dick > 0) {
							r.push(`${slave.slaveName}的作训裤保护着${his}的阴茎。`);
						} else if (slave.vagina === -1) {
							r.push(`${slave.slaveName}的作战裤保护着${his}无特征的下体。`);
						} else {
							r.push(`${slave.slaveName}的作训裤保护着${his}的阴部。`);
						}
						break;
					case "lederhosen":
						if (slave.dick > 3) {
							r.push(`${slave.slaveName}的短裤前方鼓了起来。`);
						} else if ((slave.dick > 0) && (slave.vagina > -1)) {
							r.push(`${slave.slaveName}的短裤保护着${his}的两性生殖器。`);
						} else if (slave.dick > 0) {
							r.push(`${slave.slaveName} 的短裤保护着 ${his} 的阴茎。`);
						} else if (slave.vagina === -1) {
							r.push(`${slave.slaveName}的短裤保护着${his}无特色的生殖器部位。`);
						} else {
							r.push(`${slave.slaveName} 的短裤保护着 ${his} 的阴道。`);
						}
						break;
					case "a mounty outfit":
						if (slave.dick > 3) {
							r.push(`${slave.slaveName}的长裤前方鼓了起来。`);
						} else if ((slave.dick > 0) && (slave.vagina > -1)) {
							r.push(`${slave.slaveName}的长裤保护着${his}的两性生殖器。`);
						} else if (slave.dick > 0) {
							r.push(`${slave.slaveName} 的长裤保护着 ${his} 的阴茎。`);
						} else if (slave.vagina === -1) {
							r.push(`${slave.slaveName}的长裤保护着${his}无特色的生殖器部位。`);
						} else {
							r.push(`${slave.slaveName} 的长裤保护着 ${his} 的阴道。`);
						}
						break;
					case "battlearmor":
						if (slave.dick > 3) {
							r.push(`${slave.slaveName}的胯部向前鼓起。`);
						} else if ((slave.dick > 0) && (slave.vagina > -1)) {
							r.push(`${slave.slaveName}的盔甲保护着${his}的两性生殖器。`);
						} else if (slave.dick > 0) {
							r.push(`${slave.slaveName} 的盔甲保护着 ${his} 的阴茎。`);
						} else if (slave.vagina === -1) {
							r.push(`${slave.slaveName}的盔甲保护着${his}无特色的阴部。`);
						} else {
							r.push(`${slave.slaveName} 的盔甲保护着 ${his} 的阴道。`);
						}
						break;
					case "Imperial Plate":
						if (slave.dick > 3) {
							r.push(`${slave.slaveName}的带甲片裆部在前方微微凸起。`);
						} else if ((slave.dick > 0) && (slave.vagina > -1)) {
							r.push(`${slave.slaveName}的盔甲保护着${his}的两性生殖器。`);
						} else if (slave.dick > 0) {
							r.push(`${slave.slaveName} 的盔甲保护着 ${his} 的阴茎。`);
						} else if (slave.vagina === -1) {
							r.push(`${slave.slaveName}的盔甲保护着${his}无特色的阴部。`);
						} else {
							r.push(`${slave.slaveName} 的盔甲保护着 ${his} 的阴道。`);
						}
						break;
					case "a fallen nuns habit":
						r.push(`${slave.slaveName}修女服短得离谱的裙摆在${his}肚脐下方分开，露出${his}`);
						if (slave.dick > 0 && slave.vagina > -1) {
							r.push(`hermaphroditic genitalia`);
						} else if (slave.dick > 0) {
							r.push(`cock`);
						} else if (slave.vagina === -1) {
							r.push(`featureless groin`);
						} else {
							r.push(`pussy`);
						}
						r.push(`bare.`);
						break;
					case "a chattel habit":
						r.push(`垂落在 ${his} 身前的那条布带`);
						if (App.Data.misc.fakeBellies.includes(slave.bellyAccessory) || slave.weight > 95 || slave.belly >= 5000) {
							r.push(`配有一个夹子，可将其固定在${his}腹部下方，并且`);
						}
						if (slave.dick > 0 && canAchieveErection(slave)) {
							r.push(`在${his}阴茎的根部以上分开，让${his}的勃起显得格外突出。`);
						} else if (slave.chastityVagina && slave.chastityAnus) {
							r.push(`上面以金色浮雕印着新宗教的贞洁象征，暗示这名神圣的性奴隶只应用于口交。`);
						} else if (slave.vagina < 0 || slave.chastityVagina) {
							r.push(`上面刻有新宗教用于肛交的标志，用金子镶嵌着，暗示这个神圣的性奴应该从后面接近。`);
						} else if (slave.chastityAnus && canDoVaginal(slave)) {
							r.push(`上印有新宗教的肛门贞洁象征，用金子雕刻，暗示这个神圣的性奴隶只能用于阴道性行为或口交。`);
						} else if (slave.vagina === -1) {
							r.push(`正面印有新宗教为肛交设计的风格化图案，用金色雕刻，因为这个奴隶的正面相当无特色。`);
						} else {
							r.push(`有新宗教的风格化符号，描绘着阴蒂，并用金子浮雕在上面，可以向上卷起以露出${his}的阴蒂。`);
						}
						break;
					case "a penitent nuns habit":
						if (slave.dick > 0 && slave.vagina > -1) {
							r.push(`${slave.slaveName}的粗布内衣摩擦并折磨着${his}这个可怜的双性人生殖器，让${his}清楚地意识到${he}是一个怪物。`);
						} else if (slave.dick > 0) {
							r.push(`${He}戴着一个痛苦的金属苦行带环绕在${his}的阴茎根部，使${him}不断扭动以寻找无法得到的舒适感。`);
						} else if (slave.vagina === -1) {
							r.push(`${slave.slaveName}的粗布内衣摩擦并折磨着${his}那可怜的、没有特征的阴部。`);
						} else {
							r.push(`${slave.slaveName}的粗布内衣摩擦并折磨着${his}的可怜女性生殖器。`);
						}
						break;
					case "harem gauze":
						r.push(`${slave.slaveName}'s`);
						if (slave.dick > 0 && slave.vagina > -1) {
							r.push(`她的两性生殖器部分被一层薄纱遮盖着。${His} 的阴道几乎难以辨认。`);
						} else if (slave.dick > 0) {
							r.push(`阴茎部分被一层透明的纱布遮挡。`);
						} else if (slave.vagina === -1) {
							r.push(`没有特征的阴部部分被一层透明的纱布遮盖着。`);
						} else {
							r.push(`阴道部分被一层透明的纱布遮盖。`);
						}
						break;
					case "a Santa dress":
						if (slave.dick > 5) {
							r.push(`${slave.slaveName}的阴茎足够长，能够从${his}的裙子下探出。`);
						} else if ((slave.dick > 0) && (slave.vagina > -1)) {
							r.push(`${slave.slaveName}的连衣裙遮住了${his}的两性生殖器。`);
						} else if (slave.dick > 0) {
							r.push(`${slave.slaveName} 的连衣裙覆盖着 ${his} 的阴茎。`);
						} else if (slave.vagina === -1) {
							r.push(`${slave.slaveName}的连衣裙遮住了${his}无特征的阴部。`);
						} else {
							r.push(`${slave.slaveName} 的连衣裙覆盖着 ${his} 的阴道。`);
						}
						break;
					case "a courtesan dress":
						r.push(`${slave.slaveName}'s`);
						if (slave.dick > 0 && slave.vagina > -1) {
							r.push(`hermaphroditic genitalia`);
						} else if (slave.dick > 0) {
							r.push(`cock`);
						} else if (slave.vagina === -1) {
							r.push(`featureless groin`);
						} else {
							r.push(`pussy`);
						}
						r.push(`被${his}的裙装上一系列花瓣般的褶皱遮住了。`);
						break;
					case "a bimbo outfit":
						if (slave.dick > 7 && canAchieveErection(slave) && slave.devotion > 20 && slave.belly >= 5000) {
							r.push(`${slave.slaveName}巨大的勃起从${his}的丁字裤中延伸出来，将${his}的迷你裙紧紧压在${his}的下方。`);
							if (slave.bellyPreg > 2000) {
								r.push(`gravid`);
							} else if (slave.bellyImplant > 2000) {
								r.push(`rounded`);
							} else {
								r.push(`swollen`);
							}
							r.push(`腹部。`);
						} else if ((slave.dick > 5) && canAchieveErection(slave) && (slave.devotion > 20) && (slave.belly >= 5000)) {
							r.push(`${slave.slaveName}巨大的勃起从${his}的丁字裤中延伸出来，将${his}的迷你裙紧紧压在${his}的下方。`);
							if (slave.bellyPreg > 2000) {
								r.push(`gravid`);
							} else if (slave.bellyImplant > 2000) {
								r.push(`rounded`);
							} else {
								r.push(`swollen`);
							}
							r.push(`腹部。`);
						} else if ((slave.dick > 7) && canAchieveErection(slave) && (slave.devotion > 20)) {
							r.push(`${slave.slaveName}巨大的勃起从${his}的丁字裤中延伸出来，并从${his}的迷你裙下突出。`);
						} else if ((slave.dick > 5) && canAchieveErection(slave) && (slave.devotion > 20)) {
							r.push(`${slave.slaveName}巨大的勃起从${his}的丁字裤中延伸出来，并从${his}的迷你裙下突出。`);
						} else if ((slave.dick > 3) && canAchieveErection(slave) && (slave.devotion > 20)) {
							r.push(`${slave.slaveName}的勃起从${his}的丁字裤中延伸出来，撑起了${his}通常无用的迷你裙。`);
						} else if (slave.dick > 5) {
							r.push(`${slave.slaveName}的丁字裤根本无法容纳${his}巨大的阴茎；它在${his}的迷你裙下清晰可见。`);
						} else if (slave.dick > 3) {
							r.push(`${slave.slaveName}的丁字裤几乎无法容纳${his}的阴茎；由于${his}的迷你裙，它随时可能完全暴露出来。`);
						} else if ((slave.dick > 0) && (slave.vagina > -1)) {
							r.push(`${slave.slaveName}的丁字裤不恰当地遮盖了${his}的两性生殖器，而不是${his}的迷你裙。`);
						} else if (slave.dick > 0) {
							r.push(`${slave.slaveName}的丁字裤不加掩饰地遮住了${his}的阴茎，代替了${his}的迷你裙。`);
						} else if (slave.chastityVagina) {
							r.push(`${slave.slaveName}的迷你裙使${his}贞操带完全显露。`);
						} else if (slave.vagina === -1) {
							r.push(`${slave.slaveName}的丁字裤不恰当地遮盖了${his}无特征的生殖器，而不是${his}的迷你裙。`);
						} else {
							r.push(`${slave.slaveName}的丁字裤不加掩饰地遮住了${his}的阴部，代替了${his}的迷你裙。`);
						}
						break;
					case "slave rags":
						if ((slave.dick > 3) && canAchieveErection(slave) && (slave.devotion > 20)) {
							r.push(`${slave.slaveName} 的破旧衣服无法承受勃起，常常让破烂的布料挂在 ${his} 阴茎的一侧。`);
						} else if (slave.dick > 5) {
							r.push(`${slave.slaveName}的破布无法遮住${his}巨大的阴茎；它在破布下清晰可见。`);
						} else if (slave.dick > 3) {
							r.push(`${slave.slaveName}的破布几乎无法遮住${his}的阴茎；每一次动作都可能让其从破布后面摆动出来。`);
						} else if ((slave.dick > 0) && (slave.vagina > -1)) {
							r.push(`${slave.slaveName}的破旧衣服遮住了${his}的雌雄同体生殖器，只要${he}不要动太多。`);
						} else if (slave.dick > 0) {
							r.push(`${slave.slaveName}破旧的衣服遮住了${his}的阴茎，只要${he}不要动太多。`);
						} else if (slave.chastityVagina) {
							r.push(`${slave.slaveName}的破布遮不住${his}贞操带。`);
						} else if (slave.vagina === -1) {
							r.push(`${slave.slaveName}的破旧衣服遮住了${his}无特色的生殖器，只要${he}不要动太多。`);
						} else {
							r.push(`${slave.slaveName}破旧的衣服遮住了${his}的阴道，只要${he}不要动太多。`);
						}
						break;
					case "a slutty magical girl costume":
						if (canAchieveErection(slave) && slave.devotion > 20) {
							r.push(`${slave.slaveName}的紧身衣裆部有一道几乎无法察觉的开口，专为那些两腿之间多出一点东西的魔法少女准备。`);
						} else if ((slave.dick > 0) && (slave.vagina > -1)) {
							r.push(`${slave.slaveName}的连体衣紧紧地贴合着${his}的两性生殖器，展现出每一个细节。`);
						} else if (slave.dick > 0) {
							r.push(`${slave.slaveName} 的连体衣紧紧地拥抱 ${his} 的阴茎，展现出每一个细节。`);
						} else if (slave.chastityVagina) {
							r.push(`${slave.slaveName}的连体衣紧紧地贴着 ${his} 的贞洁带，恳求着被释放。`);
						} else if (slave.vagina === -1) {
							r.push(`${slave.slaveName}的紧身衣紧紧贴合着${his}无特征的下体。`);
						} else {
							r.push(`${slave.slaveName} 的连体衣紧紧地贴着 ${his} 的阴道，展现出其每一个褶皱。`);
						}
						break;
					// WIP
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
						break;
					default:
						if (slave.vagina > -1) {
							r.push(`${slave.slaveName}'s`);
							if (slave.dick > 0 && slave.chastityPenis === 1 && slave.chastityVagina === 1) {
								r.push(`两性生殖器仅被禁欲装置遮掩。`);
							} else if (slave.dick > 0 && slave.chastityPenis === 1) {
								r.push(`阴道裸露且可触及，位于${his}的笼状、两性生殖器的阴茎下方。`);
							} else if (slave.dick > 0 && slave.chastityVagina === 1) {
								r.push(`阴道仅被贞洁带遮盖着，而${his}的雌雄同体的阴茎则位于其上。`);
							} else if (slave.chastityVagina === 1) {
								r.push(`阴道仅被禁欲带遮盖着。`);
							} else {
								r.push(`阴道裸露且可供使用。`);
							}
						} else if (slave.chastityPenis === 1) {
							r.push(`${slave.slaveName}的阴茎仅被贞洁笼遮掩着。`);
						} else if (slave.dick > 0) {
							r.push(`${slave.slaveName}'s`);
							switch (slave.dick) {
								case 10:
									r.push(`非人般的阴茎裸露悬挂。`);
									break;
								case 9:
									r.push(`荒谬的阴茎裸露悬挂。`);
									break;
								case 8:
									r.push(`titanic`);
									if (!canAchieveErection(slave)) {
										r.push(`flaccid`);
									}
									r.push(`cock hangs naked.`);
									break;
								case 7:
									r.push(`gigantic`);
									if (!canAchieveErection(slave)) {
										r.push(`flaccid`);
									}
									r.push(`cock hangs naked.`);
									break;
								case 6:
									r.push(`huge`);
									if (!canAchieveErection(slave)) {
										r.push(`flaccid`);
									}
									r.push(`cock hangs naked.`);
									break;
								case 5:
									r.push(`imposing`);
									if (!canAchieveErection(slave)) {
										r.push(`flaccid`);
									}
									r.push(`cock swings naked.`);
									break;
								case 4:
									r.push(`big`);
									if (!canAchieveErection(slave)) {
										r.push(`flaccid`);
									}
									r.push(`cock dangles naked.`);
									break;
								case 3:
									if (!canAchieveErection(slave)) {
										r.push(`flaccid`);
									}
									r.push(`cock dangles bare.`);
									break;
								case 2:
									r.push(`little`);
									if (!canAchieveErection(slave)) {
										r.push(`flaccid`);
									}
									r.push(`dick is bare.`);
									break;
								case 1:
									r.push(`tiny`);
									if (!canAchieveErection(slave)) {
										r.push(`flaccid`);
									}
									r.push(`dick is bare.`);
									break;
								default:
									r.push(` hypertrophied 阴茎裸露悬挂。`);
									break;
							}
						} else {
							r.push(`${slave.slaveName}'s`);
							if (slave.balls > 0) {
								r.push(`lonely balls are`);
							} else {
								r.push(`featureless groin is`);
							}
							r.push(`bare and vulnerable.`);
						}
				}
			}
		}
	}
	return r.join(" ");
};
