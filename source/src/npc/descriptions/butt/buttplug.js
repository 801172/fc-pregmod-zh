/**
 * @param {FC.SlaveState} slave
 * @param {DescType} [descType=DescType.NORMAL]
 * @returns {string}
 */
App.Desc.buttplug = function(slave, descType = DescType.NORMAL) {
	const r = [];
	const {
		he, him, his, He, His
	} = getPronouns(slave);
	// Industrial Dairy View: Does not need to check chastity as slaves are stripped bare.
	if (slave.assignment === Job.DAIRY && V.dairyRestraintsSetting > 1) {
		r.push(`${slave.slaveName}的肛门是`);
		if (V.dairyStimulatorsSetting > 1) {
			r.push(`被一个巨大的假阴茎填满`);
			if (slave.balls > 0) {
				r.push(`这正在猛烈地 sodomizing ${him} 以强迫其射精。`);
			} else {
				r.push(`正用治疗液灌满${his}的直肠。`);
			}
		} else {
			r.push(`被 ${his} 的治疗用挤奶机穿透。`);
		}
	} else {
		if (V.showClothing === 1 && descType !== DescType.MARKET) {
			const clothing = App.Data.clothes.get(slave.clothes);
			if (clothing && clothing.desc && "buttplug" in clothing.desc) {
				r.push(clothing.desc.buttplug(slave));
			} else {
				switch (slave.clothes) {
					case "a Fuckdoll suit":
						r.push(`这套衣服的后部开口很宽，使得肛门裸露且没有保护。`);
						break;
					case "chains":
						if (slave.chastityAnus) {
							r.push(`${His} 肛门贞洁带完全可见，一条链条围绕它向下延伸。`);
						} else {
							r.push(`另一条锁链沿着 ${his} 向下延伸。`);
							if (slave.anus > 2) {
								r.push(`臀缝；${his}的屁眼太大了，偶尔有吞下一节链环的危险。`);
							} else {
								r.push(`asscrack.`);
							}
						}
						break;
					case "Western clothing":
						if (slave.chastityAnus) {
							r.push(`${His} 的肛门贞洁带从后面完全可见。`);
						} else {
							r.push(`${his}光着屁股，`);
							if (slave.anus > 2) {
								r.push(`${his}巨大的肛门从后面看非常明显。`);
							} else if (slave.anus > 1) {
								r.push(`${his}宽松的肛门从后面看非常明显。`);
							} else {
								r.push(`偶尔能瞥见 ${his} 的屁眼。`);
							}
						}
						break;
					case "body oil":
						if (slave.chastityAnus) {
							r.push(`从后面可以看到 ${His} 的肛贞带。`);
						} else {
							r.push(`${his}露着臀部，`);
							if (slave.anus > 2) {
								r.push(`${his}巨大且润滑良好的肛门从后方清晰可见。`);
							} else if (slave.anus > 1) {
								r.push(`${his}宽敞且润滑良好的肛门从后方清晰可见。`);
							} else {
								r.push(`偶尔能瞥见${his}涂满油的屁眼。`);
							}
						}
						break;
					case "attractive lingerie for a pregnant woman":
						if (slave.chastityAnus) {
							r.push(`${His} 的肛门贞操带在 ${his} 丝绸内裤下十分明显。`);
						} else {
							r.push(`${His}`);
							if (slave.anus > 3) {
								r.push(`透过 ${his} 的内裤可以轻易看出张开的肛门。`);
							} else {
								r.push(`内裤完全遮住了${his}的屁眼。`);
							}
						}
						break;
					case "kitty lingerie":
						if (slave.chastityAnus) {
							r.push(`${His} 的肛门贞操带在 ${his} 丝绸内裤下十分明显。`);
						} else {
							r.push(`${His}的丝质内裤遮住${his}`);
							if (slave.anus > 3) {
								r.push(`gaping asshole.`);
							} else {
								r.push(`混蛋。`);
							}
						}
						break;
					case "a maternity dress":
						if (slave.chastityAnus) {
							r.push(`${His} 的孕妇裙在下面隐藏了 ${his} 的肛贞配件。`);
						} else {
							r.push(`尽管 ${his} 的连衣裙遮住了 ${his} 的臀部，${his} 的肛门却在下面裸露着。`);
						}
						break;
					case "stretch pants and a crop-top":
						if (slave.chastityAnus) {
							r.push(`${His} 紧绷贴身的裤子凸显出藏在下面的贞操装置。`);
						} else {
							r.push(`${His}紧身贴体的裤子遮住了${his}的屁眼，但哪怕粗略一摸就会发现${he}没穿任何内裤。`);
						}
						break;
					case "spats and a tank top":
						if (slave.chastityAnus) {
							r.push(`${His}紧身贴体的短裤让${his}的贞操装置显而易见。`);
						} else {
							r.push(`${His} 紧身、贴身的短裤紧紧地包裹着 ${his} 的屁股，以至于 ${his} 的肛门通过布料清晰可见。`);
						}
						break;
					case "a slutty qipao":
						if (slave.chastityAnus) {
							r.push(`${His} 的肛门贞洁带从后面几乎被遮住了。`);
						} else {
							if (slave.butt > 6) {
								r.push(`${his}的旗袍后摆太短，遮不住${his}的屁股，以至于`);
								if (slave.anus > 2) {
									r.push(`${his}巨大的肛门从后面看非常明显。`);
								} else if (slave.anus > 1) {
									r.push(`${his}宽松的肛门从后面看非常明显。`);
								} else {
									r.push(`偶尔能瞥见 ${his} 的屁眼。`);
								}
							}
						}
						break;
					case "uncomfortable straps":
						if (slave.chastityAnus) {
							r.push(`${His}的肛门贞操带完全可见。${His}的带子在${his}的臀部之间向下延伸。`);
						} else {
							r.push(`${his}臀缝间的带子在${his}上方有一个钢环`);
							if (slave.anus > 2) {
								r.push(`肛门接受阴茎。有趣的是，这个环可能比 ${his} 松散的肛门更限制性。`);
							} else {
								r.push(`肛门要承认阴茎。`);
							}
						}
						break;
					case "shibari ropes":
						if (slave.chastityAnus) {
							r.push(`${His} 的肛门贞洁带完全可见。${His} 的绳子在 ${his} 的臀部之间穿过它。`);
						} else {
							r.push(`${his}臀瓣之间的绳子穿过`);
							if (slave.anus > 2) {
								r.push(`在 ${his} 的肛门上方，但 ${his} 肛门如此淫荡且巨大，以至于它两侧都可见。`);
							} else {
								r.push(`紧紧包裹着${his}的肛门。`);
							}
						}
						break;
					case "restrictive latex":
						if (slave.chastityAnus) {
							r.push(`${His}的肛门贞洁带几乎可以透过乳胶看出来。`);
						} else {
							r.push(`${His}`);
							if (slave.anus > 1) {
								r.push(`well-fucked`);
							} else {
								r.push(`tight`);
							}
							r.push(`肛门通过乳胶上的一个洞可见，这个洞特意留出来以容纳阴茎。`);
						}
						break;
					case "attractive lingerie":
						if (slave.chastityAnus) {
							r.push(`${His} 的肛门贞洁带被展示出来。`);
						} else {
							r.push(`${His} g-string`);
							if (slave.anus > 1) {
								r.push(`无法隐藏${his}被彻底操过的`);
							} else {
								r.push(`只露出${his}紧致的一丝`);
							}
							r.push(`混蛋。`);
						}
						break;
					case "a burkini":
					case "a monokini":
						if (slave.chastityAnus) {
							r.push(`${His} 的肛贞装置被 ${his} 的泳装遮住了。`);
						} else {
							r.push(`${His}的泳衣完全遮住${his}`);
							if (slave.anus > 1) {
								r.push(`well-fucked asshole.`);
							} else {
								r.push(`tight butthole.`);
							}
						}
						break;
					case "overalls":
					case "overalls and flannel":
						if (slave.chastityAnus) {
							r.push(`${His} 的肛贞装置被 ${his} 的工装裤遮住了。`);
						} else {
							r.push(`${His}背带裤完全看不出`);
							if (slave.anus > 1) {
								r.push(`well-fucked butthole`);
							} else {
								r.push(`tight asshole`);
							}
							r.push(`underneath.`);
						}
						break;
					case "an apron":
						if (slave.chastityAnus) {
							r.push(`由于 ${he} 在 ${his} 的围裙下是裸体的， ${his} 的肛交贞洁装置暴露在外。`);
						} else {
							r.push(`由于 ${he} 在 ${his} 的围裙下是裸体的，所以 ${his}`);
							if (slave.anus > 1) {
								r.push(`well-fucked asshole`);
							} else {
								r.push(`tight butthole`);
							}
							r.push(`is on open display.`);
						}
						break;
					case "a cybersuit":
						if (slave.chastityAnus) {
							r.push(`${His} 的肛贞装置已融入 ${his} 的连体衣中。`);
						} else {
							r.push(`${His} 连体衣完全遮住 ${his}`);
							if (slave.anus > 1) {
								r.push(`well-fucked asshole.`);
							} else {
								r.push(`tight butthole.`);
							}
						}
						break;
					case "a tight Imperial bodysuit":
						if (slave.chastityAnus) {
							r.push(`${His} 的肛门贞操装置被整合进 ${his} 的高科技连体衣中。`);
						} else {
							r.push(`${His} 连体衣完全遮住 ${his}`);
							if (slave.anus > 1) {
								r.push(`well-fucked asshole.`);
							} else {
								r.push(`tight butthole.`);
							}
						}
						break;
					case "a string bikini":
						if (slave.chastityAnus) {
							r.push(`${His}的肛门贞洁带被整合进${his}的比基尼中。`);
						} else {
							r.push(`${His}`);
							if (slave.anus > 1) {
								r.push(`被彻底性交过的肛门让 ${his} 的比基尼泳衣显得可笑，因为泳衣根本无法遮掩它。`);
							} else {
								r.push(`系带比基尼不止若隐若现地露出 ${his} 紧致的屁眼。`);
							}
						}
						break;
					case "a nipple bikini":
						if (slave.chastityAnus) {
							r.push(`${His}的肛门贞洁带被整合进${his}的比基尼中。`);
						} else {
							r.push(`${His}`);
							if (slave.anus > 1) {
								r.push(`被彻底操过的肛门被 ${his} 的比基尼遮住了。`);
							} else {
								r.push(`比基尼遮住${his}紧致的屁眼。`);
							}
						}
						break;
					case "a scalemail bikini":
						if (slave.chastityAnus) {
							r.push(`${His}的肛门贞洁带被整合进${his}的比基尼中。`);
						} else {
							r.push(`${His}`);
							if (slave.anus > 1) {
								r.push(`被 ${his} 规模的鳞甲比基尼遮掩的糟糕透顶的混蛋。`);
							} else {
								r.push(`鳞甲比基尼遮住 ${his} 紧致的肛门。`);
							}
						}
						break;
					case "striped panties":
						if (slave.chastityAnus) {
							r.push(`${His} 肛贞带已融入 ${his} 的内裤中。`);
						} else {
							r.push(`${His}`);
							if (slave.anus > 1) {
								r.push(`被 ${his} 条可爱的内裤遮住了。`);
							} else {
								r.push(`可爱的内裤遮住了 ${his} 紧致的肛门。`);
							}
						}
						break;
					case "clubslut netting":
						if (slave.chastityAnus) {
							r.push(`${His} 的肛门贞洁带通过网眼完全可见。`);
						} else {
							r.push(`在${his}网眼布上，正好在${his}上方有个洞`);
							if (slave.anus > 1) {
								r.push(`big`);
							} else {
								r.push(`tight`);
							}
							r.push(`屁眼。`);
						}
						break;
					case "a cheerleader outfit":
						r.push(`如果 ${he} 哪怕稍微弯下腰，${his} 裙子的下摆就会上滑，露出`);
						if (slave.chastityAnus) {
							r.push(`${his} 肛门贞洁带。`);
						} else {
							if (slave.anus > 1) {
								r.push(`${his} lewd butthole.`);
							} else {
								r.push(`一点 ${his} 紧致的肛门。`);
							}
						}
						break;
					case "harem gauze":
						r.push(`${His}`);
						if (slave.chastityAnus) {
							r.push(`肛门贞洁带显然是`);
						} else {
							if (slave.anus > 1) {
								r.push(`被操得很好的肛门显然是`);
							} else {
								r.push(`紧致的屁股诱人地`);
							}
						}
						r.push(`透过 ${his} 薄纱可见。`);
						break;
					case "a fallen nuns habit":
						if (slave.chastityAnus) {
							r.push(`${His} 暴露的屁股展示了 ${his} 的肛门贞操带，当 ${he} 弯腰时清晰可见。`);
						} else {
							r.push(`当${his}的屁股暴露时，与这个修女进行肛交的罪行就变得像把${him}弯下来一样容易。`);
						}
						break;
					case "a chattel habit":
						if (slave.chastityAnus) {
							r.push(`在${his}的 chattel 习惯之下，${his}的肛膜贞洁带阻止了肛交。`);
						} else {
							r.push(`覆盖在 ${his}肛门上的布条可以翻起用于肛交，或塞到腰带下以进行长时间的肛交。`);
						}
						break;
					case "a penitent nuns habit":
						if (slave.chastityAnus) {
							r.push(`在${his}的衣着之下，${his}的肛门贞洁带阻止了肛交`);
						} else {
							r.push(`${His}那可怜而罪恶的屁眼被${his}的习惯磨得严重发炎。`);
						}
						break;
					case "a slutty outfit":
						r.push(`${His} slutty outfits`);
						if (slave.chastityAnus) {
							r.push(`背叛${his}的肛门贞洁带。`);
						} else {
							r.push(`设计得便于接触到${his}的屁眼。`);
						}
						break;
					case "a halter top dress":
						if (slave.chastityAnus) {
							r.push(`${His} 美丽的吊带装掩盖了 ${his} 肛门贞操装置。`);
						} else {
							r.push(`尽管${his}的挂脖连衣裙非常漂亮，${his}的屁眼却在裙下裸露着。`);
						}
						break;
					case "a ball gown":
						if (slave.chastityAnus) {
							r.push(`${His} 穿着华丽的丝绸舞裙，遮住了 ${his} 肛门贞洁装置。`);
						} else {
							r.push(`尽管 ${his} 的丝绸舞会礼服华丽无比，但 ${his} 的屁眼在下面却是光着的。`);
						}
						break;
					case "an evening dress":
						if (slave.chastityAnus) {
							r.push(`${His} 的连衣裙将 ${his} 的肛门贞操装置隐藏在下面，但会在布料上留下隐约可见的印记。`);
						} else {
							r.push(`${His} 性感的晚礼服完全遮住了她裸露的肛门。`);
						}
						break;
					case "a comfortable bodysuit":
						r.push(`${His} 的紧身衣如此贴身，以至于 ${his} 的形状`);
						if (slave.chastityAnus) {
							r.push(`肛门贞洁配饰显然是`);
						} else {
							r.push(`anus is distinctly`);
						}
						r.push(`visible.`);
						break;
					case "a latex catsuit":
						r.push(`${His} crotch zipper`);
						if (slave.chastityAnus) {
							r.push(`当${his}的肛门贞洁装置在其下方时，什么也不做。`);
						} else {
							r.push(`让${his}的屁眼随时容易进入。`);
						}
						break;
					case "a leotard":
						r.push(`紧身衣的细带穿过`);
						if (slave.chastityAnus) {
							r.push(`${his}`);
							if (hasBothLegs(slave)) {
								r.push(`legs`);
							} else {
								r.push(`hips`);
							}
							r.push(`是如此纤瘦，以至于${his}的肛门贞洁装置在下面清晰可见。`);
						} else {
							r.push(`${his} 臀部非常纤细紧实，以至于 ${his} 肛门的轮廓清晰可见`);
							if (slave.butt > 3) {
								r.push(`如果${he}张开则可见。`);
							} else {
								r.push(`visible.`);
							}
						}
						break;
					case "a mini dress":
						r.push(`如果${he}稍微弯下腰，${his}短裙的下摆就会往上滑，露出${his}`);
						if (slave.chastityAnus) {
							r.push(`下面穿着肛门贞洁器具。`);
						} else {
							if (slave.anus > 1) {
								r.push(`lewd butthole.`);
							} else {
								r.push(`tight anus.`);
							}
						}
						break;
					case "a slutty nurse outfit":
						if (slave.chastityAnus) {
							r.push(`非常紧身的裙子遮住了 ${his} 的肛门贞操装置`);
						} else {
							r.push(`裙子足够紧，抬起它去fuck ${his}的屁股就像一场有趣的摔跤比赛。`);
						}
						break;
					case "a schoolgirl outfit":
						r.push(`裙子太短，以至于它`);
						if (slave.chastityAnus) {
							r.push(`展示了 ${his} 的肛门贞洁装置。`);
						} else {
							r.push(`甚至不需要抬起来就可以强奸${his}的女学生臀部。`);
						}
						break;
					case "a hijab and blouse":
						r.push(`${His} 的长裙或许端庄，但也宽松易掀，便于触及`);
						if (slave.chastityAnus) {
							r.push(`${his} 阴道贞洁器具。`);
						} else {
							r.push(`${his} 肛门。`);
						}
						break;
					case "a hijab and abaya":
					case "a niqab and abaya":
						r.push(`阿巴亚罩袍虽然端庄，但也很宽松、容易掀起，从而可以接触到`);
						if (slave.chastityAnus) {
							r.push(`${his} 阴道贞洁器具。`);
						} else {
							r.push(`${his} 肛门。`);
						}
						break;
					case "a klan robe":
						r.push(`长袍完全遮住了${his}的身体，但它也很宽松，容易掀起，方便接触到`);
						if (slave.chastityAnus) {
							r.push(`${his} 阴道贞洁器具。`);
						} else {
							r.push(`${his} 肛门。`);
						}
						break;
					case "a slutty klan robe":
						r.push(`这件单薄的袍子遮不住${his}的大部分身体，使人很容易触及`);
						if (slave.chastityAnus) {
							r.push(`${his} 阴道贞洁器具。`);
						} else {
							r.push(`${his} 肛门。`);
						}
						break;
					case "a burqa":
						r.push(`罩袍厚重的布料让它有些难以掀起，这有助于遮掩${his}。`);
						if (slave.chastityAnus) {
							r.push(`anal chastity accessory.`);
						} else {
							if (slave.anus > 2) {
								r.push(`immorally used asshole.`);
							} else {
								r.push(`naked asshole.`);
							}
						}
						break;
					case "a slutty maid outfit":
						r.push(`${his} 女仆装的短裙`);
						if (slave.chastityAnus) {
							r.push(`遮盖了${his}的肛门贞操装置。`);
						} else {
							r.push(`便于接触到${his}肛门而设计。`);
						}
						break;
					case "a nice maid outfit":
						r.push(`尽管 ${his} 的穿着如此保守，`);
						if (slave.chastityAnus) {
							r.push(`${his} 的肛门禁欲配件仍然藏在下面。`);
						} else {
							r.push(`${his} 肛门仍然裸露在它之下。`);
						}
						break;
					case "a kimono":
						r.push(`尽管和服如此端庄，`);
						if (slave.chastityAnus) {
							r.push(`${his} 的肛门禁欲配件仍然躺在下面。`);
						} else {
							r.push(`${his} 肛门仍然裸露在它之下。`);
						}
						break;
					case "a Santa dress":
						r.push(`${his} 节日礼服的短下摆`);
						if (slave.chastityAnus) {
							r.push(`未能完全覆盖 ${his} 肛门贞操装置。`);
						} else {
							r.push(`允许轻松进入 ${his} 肛门。`);
						}
						break;
					case "a long qipao":
						r.push(`旗袍或许端庄，但也宽松易掀，方便触及`);
						if (slave.chastityAnus) {
							r.push(`${his} 阴道贞洁器具。`);
						} else {
							r.push(`${his} 肛门。`);
						}
						break;
					case "a courtesan dress":
						if (slave.chastityAnus) {
							r.push(`${His} 的多层裙子拉开后，隐藏着 ${his} 的肛门贞操装置。`);
						} else {
							r.push(`${His}的裙子看起来很华丽，但它可以让${his}的裸露肛门很容易被接触到。`);
						}
						break;
					case "a bimbo outfit":
					case "a tube top and thong":
					case "a thong":
					case "a t-shirt and thong":
						if (slave.chastityAnus) {
							r.push(`${His}的肛门贞洁带防止${his}的丁字裤在${him}身上向上滑动。`);
						} else {
							r.push(`${His} 的丁字裤很容易被滑开，以暴露 ${his} 的肛门。`);
						}
						break;
					case "slave rags":
						if (slave.chastityAnus) {
							r.push(`${His}的肛门贞洁带很容易在${his}的屁股布下看到。`);
						} else {
							r.push(`${His} 的破布很容易被撕掉，以暴露 ${his} 的肛门。`);
						}
						break;
					case "a slutty magical girl costume":
						if (slave.chastityAnus) {
							r.push(`${His} 的肛门贞操带防止 ${his} 的连体衣紧贴 ${his} 的肛门。`);
						} else {
							r.push(`${His} 的身体服可能会紧紧地贴着 ${his} 的肛门，但很容易被拉开以暴露它。`);
						}
						break;
					case "conservative clothing":
					case "a toga":
					case "a huipil":
					case "cutoffs and a t-shirt":
					case "battledress":
					case "battlearmor":
					case "Imperial Plate":
					case "a mounty outfit":
					case "lederhosen":
					case "a dirndl":
					case "a biyelgee costume":
					case "slutty business attire":
					case "nice business attire":
					case "a military uniform":
					case "a bunny outfit":
					case "a nice nurse outfit":
					case "a schutzstaffel uniform":
					case "a slutty schutzstaffel uniform":
					case "a red army uniform":
					case "a confederate army uniform":
					case "a button-up shirt and panties":
					case "a gothic lolita dress":
					case "a hanbok":
					case "a bra":
					case "a button-up shirt":
					case "a nice pony outfit":
					case "a sweater":
					case "a tank-top":
					case "a tube top":
					case "a one-piece swimsuit":
					case "a police uniform":
					case "a striped bra":
					case "a skimpy loincloth":
					case "a slutty pony outfit":
					case "a sports bra":
					case "a sweater and panties":
					case "a t-shirt":
					case "a tank-top and panties":
					case "an oversized t-shirt and boyshorts":
					case "an oversized t-shirt":
					case "a t-shirt and jeans":
					case "boyshorts":
					case "cutoffs":
					case "leather pants and pasties":
					case "leather pants":
					case "panties":
					case "sport shorts and a t-shirt":
					case "a t-shirt and panties":
					case "panties and pasties":
					case "pasties":
					case "striped underwear":
					case "sport shorts and a sports bra":
					case "jeans":
					case "a sweater and cutoffs":
					case "leather pants and a tube top":
					case "sport shorts":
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
						/* We could use chastity belt descriptions! */
						break;
					default:
						if (slave.anus > 2) {
							if (slave.chastityAnus) {
								r.push(`${His} 光滑的臀部和 ${his} 肛门贞洁装置从后面看非常显眼。`);
							} else {
								r.push(`由于${his}的臀部裸露，从后方可以清楚地看到${his}巨大的肛门。`);
							}
						} else if (slave.anus > 1) {
							if (slave.chastityAnus) {
								r.push(`${His} 光滑的臀部和 ${his} 肛门贞洁装置从后面看非常显眼。`);
							} else {
								r.push(`在 ${his} 屁股裸露的情况下，从后方可以看到 ${his} 松弛的肛门。`);
							}
						} else {
							if (slave.chastityAnus) {
								r.push(`${His} 的裸露臀部和 ${his} 的肛门贞洁配件可见。`);
							} else {
								r.push(`在 ${his} 屁股裸露的情况下，偶尔会瞥见 ${his} 的肛门。`);
							}
						}
						break;
				}
			}
		}
	}
	const buttplug = App.Data.buttplug.get(slave.buttplug) || V.customItem.buttplug.get(slave.buttplug);
	if (buttplug.width === 1) {
		if (buttplug.length === 1) {
			r.push(`它被一个标准尺寸的`);
			if (slave.anus > 2) {
				r.push(`${slave.buttplug}，它几乎要掉出来了。`);
			} else {
				r.push(`${slave.buttplug}.`);
			}
		} else {
			const plug = slave.buttplug.startsWith("long ") ? slave.buttplug.slice(5) : slave.buttplug;
			r.push(`它被一根标准尺寸、过长的`);
			if (slave.anus > 2) {
				r.push(`${plug}，它正处在从${his}后方滑出的边缘。`);
			} else {
				r.push(`${plug}.`);
			}
			r.push(`这会使 ${his} 的腹部明显隆起。`);
		}
	} else if (buttplug.width === 2) {
		r.push(`It's`);
		if (slave.anus < 2) {
			r.push(`agonizingly stretched`);
		} else if (slave.anus < 3) {
			r.push(`uncomfortably stretched`);
		} else {
			r.push(`comfortably stretched`);
		}
		if (buttplug.length === 1) {
			r.push(`被一个巨大的${slave.buttplug}。`);
		} else {
			r.push(`由一个${slave.buttplug}造成的。它导致了${his}的腹部明显隆起。`);
		}
	} else if (buttplug.width === 3) {
		if (buttplug.length === 1) {
			if (slave.anus < 4) {
				r.push(`它被一个如此巨大的${slave.buttplug}痛苦地拉伸着，${his}的肛门可能被拉伸成一个永久的豁口。`);
			} else {
				r.push(`它荒谬的豁口被一个巨大的${slave.buttplug}舒适地填满。`);
			}
		} else {
			if (slave.anus < 4) {
				r.push(`它被一个巨大的${slave.buttplug}痛苦地拉伸着，导致${his}的肚子鼓起，并很可能将${his}的肛门永久地拉成一个豁口。`);
			} else {
				r.push(`它那荒谬的豁口被一个宽大且${slave.buttplug}舒适地填满。它在${his}的腹部引起了明显的隆起。`);
			}
		}
		if (slave.anus < 4) {
			if (slave.fuckdoll === 0) {
				if (slave.fetish === "masochist" && slave.fetishKnown === 1 && slave.fetishStrength > 60) {
					r.push(`${He} 经常因为疼痛而流泪，这种疼痛如此尖锐，常常让 ${him} 不由自主地达到高潮。`);
				} else {
					r.push(`${He}大部分时间都在啜泣，为肛门的疼痛、为${his}的洞被毁掉而恐惧。`);
				}
			}
		}
	}

	switch (buttplug.width) {
		case 3:
			if (slave.buttplugAttachment === "tail") {
				r.push(`${He} 随着 ${his} 臀部的每一次小心翼翼的动作，前后摆动着尾巴。`);
			} else if (slave.buttplugAttachment === "fox tail") {
				r.push(`${He} 随着${his}臀部的每一次谨慎移动，来回摇摆着${slave.hColor}毛茸茸的尾巴。`);
			} else if (slave.buttplugAttachment === "cow tail") {
				r.push(`${He} 随着${his}臀部的每一次小心翼翼的动作，来回摆动着带斑点的尾巴。`);
			} else if (slave.buttplugAttachment === "cat tail") {
				r.push(`${He}的尾巴随着${his}臀部每一次小心翼翼的移动来回晃动。`);
			}
			break;
		case 2:
			if (slave.buttplugAttachment === "tail") {
				r.push(`${He} 随着 ${his} 臀部的每一次挪动，左右摆动着尾巴。`);
			} else if (slave.buttplugAttachment === "fox tail") {
				r.push(`${He} 随着${his}臀部的每一次挪动，左右摆动着${slave.hColor}毛茸茸的尾巴。`);
			} else if (slave.buttplugAttachment === "cow tail") {
				r.push(`${He} 随着${his}臀部的每一次挪动，左右甩动着带斑点的尾巴。`);
			} else if (slave.buttplugAttachment === "cat tail") {
				r.push(`${He}每移动一次${his}的臀部，尾巴就左右甩动。`);
			}
			break;
		case 1:
			if (slave.buttplugAttachment === "tail") {
				r.push(`一根尾巴从肛塞后端伸出，从${his}身后垂下来。`);
			} else if (slave.buttplugAttachment === "fox tail") {
				r.push(`一条毛茸茸的${slave.hColor}尾巴，尖端为白色，从肛塞后部伸出，垂在${his}身后。`);
			} else if (slave.buttplugAttachment === "cow tail") {
				r.push(`一条细长、带斑点的尾巴从塞子的后端伸出，尾尖有一撮可爱的毛簇，从 ${his} 的身后垂下。`);
			} else if (slave.buttplugAttachment === "cat tail") {
				r.push(`一条尾巴从塞子后部伸出，从${his}臀后向上翘起。`);
			}
	}

	return r.join(" ");
};
