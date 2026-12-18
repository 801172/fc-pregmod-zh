// cSpell:ignore debaucherous, waifu

/** @param {FC.SlaveState} slave */
App.Interact.sellSlave = function(slave) {
	const scene = document.createElement("span");
	const {
		He, His,
		he, his, hers, him, himself, girl
	} = getPronouns(slave);
	const {womenU} = getNonlocalPronouns(V.seeDicks).appendSuffix("U");
	let t = [];

	t.push(`你为出售${him}做准备。${His}对被挂牌出售的反应是`);
	if (slave.devotion < -50) {
		if (slave.trust > 20) {
			t.push(`恼火；${he}一定以为尽管有${his}的反抗，${he}在这里还是过得挺滋润的。`);
		} else {
			t.push(`沉默不语；也许${he}希望新主人不会像你这样可恨。`);
		}
	} else if (slave.devotion < -20) {
		if (slave.trust > 20) {
			t.push(`轻微恐慌；${he} 似乎担心 ${his} 的未来。`);
		} else {
			t.push(`压抑的哭泣；不知为何，${he}不喜欢被当作砧板上的肉对待。`);
		}
	} else if (slave.devotion <= 20) {
		t.push(`犹豫不决；${he}似乎无法决定${his}的心思，这究竟是不是一个改善。`);
	} else if (slave.devotion <= 50) {
		t.push(`顺从，但有些机械；${he} 可能想留在你身边。`);
	} else if (slave.devotion <= 95) {
		t.push(`掩饰不住的悲伤；${he}显然非常想留在你身边。`);
	} else {
		t.push(`公开、卑躬屈膝且令人心碎的乞求。留在你身边似乎真的是${his}唯一的愿望。`);
	}
	if (slave.trust < -50) {
		t.push(`${He}当然非常乐意远离你可怕的惩罚。`);
	} else if (slave.trust < -20) {
		t.push(`${He}大概希望无论${he}去哪里，${he}都能一直少受点惊吓。`);
	} else if (slave.trust < 20) {
		t.push(`${He} 似乎确实担心，尽管你如此严厉，${his} 买家可能没那么公道。`);
	} else if (slave.trust < 50) {
		t.push(`${He} 担心，可能是因为 ${he} 已经学会了如何在这里避免惩罚，现在必须学习新的规则。`);
	} else if (slave.trust < 95) {
		if (slave.devotion < -20) {
			t.push(`${He}很担心，大概是因为${he}认为你不会伤害${him}，而别的所有者可能会。`);
		} else {
			t.push(`${He}承诺${he}会尽${his}最大努力做个好奴隶，服侍${his}的新主人，让你骄傲。`);
		}
	} else {
		if (slave.devotion < -20) {
			t.push(`${He}对${he}可能从一个意志薄弱的主人变成一个有胆量真正试图驯服${him}的人这一想法相当不安。`);
		} else {
			t.push(`${He}试图掩饰${his}对于离开值得信赖的奴隶主、进入你顶层公寓外那个残酷又充满不确定的世界而感到的恐惧，但${he}失败了。`);
		}
	}
	const costObj = slaveCost(slave, false, false, false, true);
	let cost = random(70, 80) / 100 * costObj.cost;

	if (V.secExpEnabled > 0 && V.SecExp.edicts.defense.militia === 5 && slave.skill.combat > 60) {
		t.push(`${His}的战斗训练可能会提高${his}在你军事化社会中的售价。`);
		cost *= 1.5;
	}

	if (slave.breedingMark === 1 && V.propOutcome === 1 && FutureSocieties.isActive('FSRestart')) {
		t.push(`由于你正在出售一个繁殖奴隶，${he}将在其他社会精英成员之前被送往拍卖。`);
	} else if (slave.geneticQuirks.progeria === 2 && slave.physicalAge >= 45) {
		t.push(`由于${his}患有晚期早衰症，让${him}接受估价只是浪费时间。你必须广撒网寻找买家，而目前给出的微薄报价可能已经是你为${him}能得到的最高价了。`);
	} else {
		if (V.showAppraisal === 1) {
			App.Events.addParagraph(scene, t);
			t = [];
			const reviewers = ["businesswoman", "accountant", "slaver"];
			if (V.seeDicks > 0) {
				reviewers.push("futa");
			}

			if (V.arcologies[0].FSRomanRevivalist > 20) {
				reviewers.push("roman");
			} else if (V.arcologies[0].FSNeoImperialist > 20) {
				reviewers.push("imperial");
			} else if (V.arcologies[0].FSAztecRevivalist > 20) {
				reviewers.push("aztec");
			} else if (V.arcologies[0].FSEgyptianRevivalist > 20) {
				reviewers.push("egyptian");
			} else if (V.arcologies[0].FSEdoRevivalist > 20) {
				reviewers.push("edo");
			} else if (V.arcologies[0].FSArabianRevivalist > 20) {
				reviewers.push("arabian");
			} else if (V.arcologies[0].FSChineseRevivalist > 20) {
				reviewers.push("chinese");
			}
			if (V.arcologies[0].FSChattelReligionist > 20) {
				reviewers.push("priestess");
			}
			if (V.arcologies[0].FSRestartDecoration === 100) {
				reviewers.push("Elite");
			}
			const appraiser = reviewers.random();

			t.push(`一位信誉良好的奴隶鉴定师迅速赶到，检查 ${him} 并为 ${his} 的出售品质作出认证。鉴定师，`);
			switch (appraiser) {
				case "roman":
					t.push(`是生态建筑任命的审查官之一，身穿带有蓝色官职条纹的长袍，气派地走进来，自信地与你打招呼，然后转向奴隶。他展开一块卷轴形状的柔性平板，查看${girl}技能的视频，并在按规定的估价流程逐项评估时对照${his}的身体。完成后，他转向你。`);
					if (V.PC.customTitle) {
						t.push(`"${V.PC.customTitle},`);
					} else {
						if (V.arcologies[0].FSRomanRevivalist >= V.FSLockinLevel * 0.9) {
							t.push(`"First Consul,`);
						} else if (V.arcologies[0].FSRomanRevivalist >= V.FSLockinLevel * 0.6) {
							t.push(`"Quaestor,`);
						} else {
							t.push(`"Aedile,`);
						}
					}
					t.push(`我已经评估了你的奴隶。按照法律规定，我的评估基于${his}在妓院的潜在收入，并根据任何显著特质进行调整。我的评估结果如下。`);
					break;
				case "imperial":
					t.push(`穹顶都市的一位贵族男爵向你问好，他身穿一尘不染的赛博格套装，套装凸显出他的肌肉线条，移动时线条会脉动，额头上束着一条金色带子，固定住他不听话的头发。他露出满口白牙的笑容，并从套装手腕处投射出一块全息屏幕。大约一分钟里，他一边看着全息屏幕上的奴隶生命体征和统计数据，一边清嗓子、低声嘟囔，随后把注意力转回你身上。`);
					if (V.PC.customTitle) {
						t.push(`"${V.PC.customTitle},`);
					} else {
						if (V.arcologies[0].FSNeoImperialist >= V.FSLockinLevel * 0.9) {
							t.push(`“殿下与不朽帝皇，`);
						} else if (V.arcologies[0].FSNeoImperialist >= V.FSLockinLevel * 0.6) {
							t.push(`"Your Highness,`);
						} else {
							t.push(`"Noble Lord,`);
						}
					}
					t.push(`我的评估完成了。依照帝国法律的规定，我已将 ${his} 的各项品质、技能，以及若将 ${he} 安置在妓院或其他有用场所时的潜在收入纳入考量。我的评估结果如下。`);
					break;
				case "aztec":
					t.push(`弧光城的奴隶检查官之一优雅地走了进来，身披装饰极为华丽的斗篷，头戴简朴的头饰以衬托她的面容。`);
					if (V.arcologies[0].FSRepopulationFocusLaw === 1) {
						t.push(`她古铜色的腰腹明显因怀孕而隆起。`);
					}
					t.push(`她先熟悉了一下那名奴隶，进行了简短的检查，又进行了更简短的交谈。她回到你面前，单膝跪下，接着说道。`);
					if (V.PC.customTitle) {
						t.push(`"${V.PC.customTitle},`);
					} else {
						if (V.arcologies[0].FSAztecRevivalist >= V.FSLockinLevel * 0.9) {
							t.push(`"Piety,`);
						} else if (V.arcologies[0].FSAztecRevivalist >= V.FSLockinLevel * 0.6) {
							t.push(`"Sanctity,`);
						} else {
							t.push(`"Your Greatness,`);
						}
					}
					t.push(`我已评估了你的奴隶。我的评估基于${his}在妓院的潜在收入，并针对${his}的特殊品质进行了修正。结果如下。`);
					break;
				case "egyptian":
					t.push(`作为生态建筑的传统奴隶检查员之一，她优雅地走进来，身穿一件低垂的朴素连身长衫，露出古铜色的背部。`);
					if (V.arcologies[0].FSRepopulationFocusLaw === 1) {
						t.push(`她的礼服明显因怀孕而隆起。`);
					}
					t.push(`她热情地迎接你，然后转向那个奴隶。她检查了 ${him}，并与 ${him} 礼貌地交谈，通过和 ${him} 说话了解 ${him}。结束后，她转向你，深深鞠躬。`);
					if (V.PC.customTitle) {
						t.push(`“我的${V.PC.customTitle}，`);
					} else {
						if (V.arcologies[0].FSEgyptianRevivalist >= V.FSLockinLevel * 0.9) {
							t.push(`"Your worship,`);
						} else if (V.arcologies[0].FSEgyptianRevivalist >= V.FSLockinLevel * 0.6) {
							t.push(`"Pharaoh,`);
						} else {
							if (V.PC.title === 1) {
								t.push(`"My prince,`);
							} else {
								t.push(`"My princess,`);
							}
						}
					}
					t.push(`我已评估了你的奴隶。我的评估基于${his}在妓院的潜在收入，并针对${his}的特殊品质进行了修正。结果如下。`);
					break;
				case "edo":
					t.push(`作为生态建筑公认的奴隶检查员之一，她独自前来，但依然不失威严。她打扮成一位得体的江户女士，而且天生适合这身装扮，苗条${(V.arcologies[0].FSRepopulationFocusLaw === 1) ? `, despite her large pregnancy` : ``}，漂亮而端庄。她得体地向你行礼，中年之姿唯一的痕迹是眼角些许细纹，随后转向那名奴隶。她似乎早已研究过她的技艺，因此无需触碰${girl}便熟练地完成了检验。`);
					if (V.PC.customTitle) {
						t.push(`"${V.PC.customTitle},`);
					} else {
						if (V.arcologies[0].FSEdoRevivalist >= V.FSLockinLevel * 0.9) {
							if (V.PC.title === 1) {
								t.push(`"Honored Emperor,`);
							} else {
								t.push(`"Honored Deity,`);
							}
						} else if (V.arcologies[0].FSEdoRevivalist >= V.FSLockinLevel * 0.6) {
							t.push(`"Honored Shogun,`);
						} else {
							t.push(`"Honored Daimyo,`);
						}
					}
					t.push(`我已经评估了你的奴隶。我的评估基于${his}在妓院的潜在收入，并针对特殊事项作了修正。我发现如下。`);
					break;
				case "arabian":
					t.push(`一位身材魁梧、性格开朗的男子大步走进来，让整个房间充满了亲切感。他穿着宽松的丝绸长裤，腰间系着一条丝绸腰带，腰带中插着一根短小的皮鞭，还穿着一件露出他深色皮肤、肌肉发达的胸膛的短夹克。他大声地问候后，转向奴隶。他似乎已经打听过了${his}的技能，因此只做了一番简短的体格检查，然后低声说道，`);
					if (V.PC.customTitle) {
						t.push(`"${V.PC.customTitle},`);
					} else {
						if (V.arcologies[0].FSArabianRevivalist >= V.FSLockinLevel * 0.9) {
							if (V.PC.title === 1) {
								t.push(`"Honored Caliph,`);
							} else {
								t.push(`"真主的侍女啊，你的仆人心如荒漠，只因有幸瞻仰您的容颜。"`);
							}
						} else if (V.arcologies[0].FSArabianRevivalist >= V.FSLockinLevel * 0.6) {
							if (V.PC.title === 1) {
								t.push(`"Honored Sultan,`);
							} else {
								t.push(`"苏丹娜，您的仆人之心因瞻仰您的尊容而凄然。`);
							}
						} else {
							t.push(`"愿平安与你同在，尊敬的奴隶主。`);
						}
					}
					t.push(`我已经评估了你的奴隶。我的评估基于在妓院中 ${his} 潜在收入，同时考虑了特殊事项。至于这些特殊事项，我发现了以下情况。`);
					break;
				case "chinese":
					t.push(`一位年长且相当丰满的女性${(V.arcologies[0].FSRepopulationFocusLaw === 1) ? `, with a noticeably heavy pregnancy,` : ``}身着传统中式服装，向你致以精准而合宜的问候。她从一只宽袖中取出一块平板，查看奴隶劳作时的录像，随后进行身体检查。然后她坐下，再次收起平板，以教诲般的口吻诵读道：“尊敬的`);
					if (V.PC.customTitle) {
						t.push(`"${V.PC.customTitle},`);
					} else {
						if (V.arcologies[0].FSChineseRevivalist >= V.FSLockinLevel * 0.9) {
							if (V.PC.title === 1) {
								t.push(`皇帝兼天命持有者，`);
							} else {
								t.push(`皇后兼天命持有者，`);
							}
						} else if (V.arcologies[0].FSChineseRevivalist >= V.FSLockinLevel * 0.6) {
							if (V.PC.title === 1) {
								t.push(`Emperor,`);
							} else {
								t.push(`Empress,`);
							}
						} else {
							if (V.PC.title === 1) {
								t.push(`省长先生，`);
							} else {
								t.push(`省长女士，`);
							}
						}
					}
					t.push(`我的估价基于奴隶作为妓女的潜在收入，并根据特殊特征进行修正。我已经评估了你的奴隶，发现如下。`);
					break;
				case "priestess":
					t.push(`一位被授命提供此项服务的神圣女性，身穿遮住头发的白色罩袍和一条白色长裙——但由于她是新宗教而非旧信仰的女祭司，这套装束还包括一件镶金边的白色皮革束腰${(V.arcologies[0].FSRepopulationFocusLaw === 1) ? ` 并放松以容纳她圆润的腹部` : ``}，将她的双乳展现得淋漓尽致。不过很容易看出她并非奴隶，因为她的乳头是遮着的。她微笑着接受你的注视，摆出挺直背脊的诵读姿势。“《奴隶主之书》第七章：估价，第六节。估价者应根据${his}作为娼妓的收入来评定奴隶的价值，并酌情考虑特殊品质，${he}应向主人披露这些品质。阿门。”她转向自己的工作，随后再次摆出诵读的姿势。`);
					if (V.PC.customTitle) {
						t.push(`"${V.PC.customTitle},`);
					} else {
						if (V.arcologies[0].FSChattelReligionistLaw === 1) {
							t.push(`"先知，这是我的荣幸。`);
						} else if (V.arcologies[0].FSChattelReligionist >= V.FSLockinLevel * 0.9) {
							t.push(`"Honored Keeper,`);
						} else if (V.arcologies[0].FSChattelReligionist >= V.FSLockinLevel * 0.6) {
							t.push(`"Honored Champion of the Faith,`);
						} else {
							t.push(`"Your Holiness,`);
						}
					}
					t.push(`我已按照《圣书》检查了你的奴隶。`);
					break;
				case "Elite":
					t.push(`一位你熟识的社会精英成员恭敬地向你问候，并`);
					if (V.PC.dick !== 0) {
						t.push(`她轻拍着自己圆润的肚子，向你眨了眨眼。“他表现不错。`);
					} else {
						t.push(`安抚她踢动的孩子，好让她继续。"想想他会不会长得和他父亲一样俊？`);
					}
					t.push(`总之，我相信你知道，${properTitle()}，”她一边用简短指令指挥${slave.slaveName}，一边说道，“评估是基于奴隶作为玩物的潜在价值，并会因特殊特征而有所调整。”她向下滚动列表。“我只提有意思的那些。”`);
					break;
				case "futa":
					t.push(`一位身材曲线优美的中年女性，穿着紧身背心和瑜伽裤，愉快地向你打招呼，然后转向奴隶。当她这么做时，你不禁注意到，瑜伽裤清楚地显示出她拥有一根几乎和她前臂一样长的阴茎。她一边在平板电脑上做笔记，一边翻看展示奴隶工作的视频。"${properTitle()}，我很抱歉不得不告诉你这件事，因为我知道你比我还清楚这一点，但这是剧本，你知道的。无论如何，评估是基于奴隶作为公共妓女的潜在表现力，同时会根据特殊特征进行调整。"她继续做笔记。"我只提一些重要的。`);
					break;
				case "businesswoman":
					t.push(`一位年长的${(V.arcologies[0].FSRepopulationFocusLaw === 1) ? `, slightly pregnant` : ``} 一位以严谨著称的女商人端庄地向你点了点头，随后毫不耽搁地转向那名赤裸的奴隶。她熟练地在腕戴式触觉界面上做着记录，一边工作一边翻阅奴隶活动的视频。“正如您所知，${properTitle()}，”她一边用简短生硬的指令指挥${slave.slaveName}，一边说道，“评估基于奴隶作为妓女的潜在收入，并会根据特殊特征进行调整。”她的手指在界面上飞快滑动。“我只提重要的几项。`);
					break;
				case "slaver":
					t.push(`一位满脸伤疤、皮肤粗糙、神情老练的奴隶贩子用他友好的方式向你打招呼，然后拍了拍手，转向奴隶。他来回查看着${girl}和一块破旧的旧平板，平板上播放着证明${his}技能的视频。"正如你所知道的，`);
					if (V.PC.customTitle) {
						t.push(`${V.PC.customTitle}`);
					} else if (V.PC.title === 1) {
						t.push(`suh,`);
					} else {
						t.push(`madame,`);
					}
					t.push(`"他说，一边坚定地重新调整 ${slave.slaveName} 的位置，"评估是基于奴隶作为妓女的潜在收入，还有一些特殊因素的修正值。"他停顿了一下，戳了戳平板电脑。"我只提几个主要项目。`);
					break;
				default:
					t.push(`一位穿着时尚但正式的年轻男子，头发梳得一丝不苟，他正确地向你打招呼，然后激活了检查面罩，查看奴隶技能的视频证据。完成之后，他关闭了面罩，并进行了快速的体格检查。"我想你一定知道，${properTitle()}，"他说着，轻轻调整了${slave.slaveName}的位置，以便更好地查看${him}，"评估是基于奴隶作为妓女的潜在收入，同时会根据特殊特征进行调整。"他暂停了一下，用次声波输入数据。"我只提一些重要的。`);
			}

			if (V.arcologies[0].FSPetiteAdmirationSMR === 1 || V.arcologies[0].FSStatuesqueGlorificationSMR === 1) {
				if (heightPass(slave)) {
					t.push(`${He} 的身高很迷人，这是个好的开始。`);
				}
			}

			if (getBestVision(slave) === 0) {
				t.push(`${His}失明是个明显的问题。`);
			}

			if (slave.geneticQuirks.albinism === 2) {
				t.push(`${His}的白化病使${him}相当诱人。`);
			}

			if (slave.milkFlavor !== "none") {
				t.push(`${His} 风味牛奶让 ${him} 颇受田园派和其他乳品爱好者青睐`);
			}

			if (slave.geneticQuirks.progeria !== 2 && slave.geneticQuirks.neoteny === 2 && slave.actualAge > slave.visualAge + 5) {
				t.push(`${He}似乎具有幼态持续特征，这会让一些人反感，但会吸引另一些人。总体而言应该还是积极的。`);
			}

			if (App.Data.Careers.Leader.bodyguard.includes(slave.career)) {
				t.push(`${His} 的背景有助于让${him}成为一名优秀的保镖；这很有价值。`);
			} else if (App.Data.Careers.Leader.wardeness.includes(slave.career)) {
				t.push(`${His}的背景有助于让${him}成为一位优秀的女看守；这很有价值。`);
			} else if (App.Data.Careers.Leader.attendant.includes(slave.career)) {
				t.push(`${His} 的背景有助于让${him}成为一名优秀的侍从；这很有价值。`);
			} else if (App.Data.Careers.Leader.nurse.includes(slave.career)) {
				t.push(`${His} 的背景有助于让${him}成为一名优秀的护士；这很有价值。`);
			} else if (App.Data.Careers.Leader.matron.includes(slave.career)) {
				t.push(`${His} 的背景有助于让${him}成为一名优秀的保姆；这很有价值。`);
			} else if (App.Data.Careers.Leader.schoolteacher.includes(slave.career)) {
				t.push(`${His}的背景有助于让${him}成为一位优秀的女教师；这很有价值。`);
			} else if (App.Data.Careers.Leader.stewardess.includes(slave.career)) {
				t.push(`${His}的背景有助于让${him}成为一位优秀的女管家；这很有价值。`);
			} else if (App.Data.Careers.Leader.milkmaid.includes(slave.career)) {
				t.push(`${His} 的背景有助于让${him}成为一名优秀的挤奶女工；这很有价值。`);
			} else if (App.Data.Careers.Leader.farmer.includes(slave.career)) {
				t.push(`${His} 的背景有助于让${him}成为一名优秀的农夫；这很有价值。`);
			} else if (App.Data.Careers.Leader.madam.includes(slave.career)) {
				t.push(`${His} 的背景有助于让${him}成为一名优秀的老鸨；这很有价值。`);
			} else if (App.Data.Careers.Leader.DJ.includes(slave.career)) {
				t.push(`${His} 的背景有助于让${him}成为一名优秀的DJ；这很有价值。`);
			} else if (App.Data.Careers.Leader.HG.includes(slave.career)) {
				t.push(`${His} 的背景有助于让 ${him} 成为优秀的女生代表；这很有价值。`);
			} else if (App.Data.Careers.Leader.recruiter.includes(slave.career)) {
				t.push(`${His} 的背景有助于让${him}成为一名优秀的招募人；这很有价值。`);
			} else if (App.Data.Careers.General.entertainment.includes(slave.career)) {
				t.push(`${His}的背景应该对${his}调情有点帮助。`);
			} else if (App.Data.Careers.General.whore.includes(slave.career)) {
				t.push(`${His} 的背景应该有助于 ${his} 的 fucking 一点。`);
			} else if (App.Data.Careers.General.grateful.includes(slave.career)) {
				t.push(`${His}的背景应该会让${him}稍微更信任他人一些。`);
			} else if (App.Data.Careers.General.menial.includes(slave.career)) {
				t.push(`${His}的背景应该会让${him}稍微更顺从一些。`);
			} else if (App.Data.Careers.General.servant.includes(slave.career)) {
				t.push(`${His} 的背景应该能让 ${him} 成为一名好仆人。`);
			}
			if ((V.week - slave.weekAcquired >= 20) && (slave.skill.entertainment >= 100)) {
				if (!App.Data.Careers.General.entertainment.includes(slave.career)) {
					t.push(`${He}作为奴隶艺人已经积累了足够的经验，使${he}具有额外价值：${girl}在${he}成为奴隶之前就有娱乐业经历。`);
				}
			}
			if (slave.counter.oral + slave.counter.anal + slave.counter.vaginal + slave.counter.mammary + slave.counter.penetrative > 1000) {
				if (!App.Data.Careers.General.whore.includes(slave.career)) {
					t.push(`我看得出${he}性经验丰富；这可以替代通常由被奴役前曾从事性工作所带来的加成值。`);
				}
			}

			const careers = [];
			if (slave.skill.headGirl >= Constant.MASTERED_XP && !App.Data.Careers.Leader.HG.includes(slave.career)) {
				careers.push("Head Girl");
			}
			if (slave.skill.recruiter >= Constant.MASTERED_XP && !App.Data.Careers.Leader.recruiter.includes(slave.career)) {
				careers.push("Recruiter");
			}
			if (slave.skill.bodyguard >= Constant.MASTERED_XP && !App.Data.Careers.Leader.bodyguard.includes(slave.career)) {
				careers.push("Bodyguard");
			}
			if (slave.skill.madam >= Constant.MASTERED_XP && !App.Data.Careers.Leader.madam.includes(slave.career)) {
				careers.push("Madam");
			}
			if (slave.skill.DJ >= Constant.MASTERED_XP && !App.Data.Careers.Leader.DJ.includes(slave.career)) {
				careers.push("DJ");
			}
			if (slave.skill.nurse >= Constant.MASTERED_XP && !App.Data.Careers.Leader.nurse.includes(slave.career)) {
				careers.push("Nurse");
			}
			if (slave.skill.teacher >= Constant.MASTERED_XP && !App.Data.Careers.Leader.schoolteacher.includes(slave.career)) {
				careers.push("Schoolteacher");
			}
			if (slave.skill.attendant >= Constant.MASTERED_XP && !App.Data.Careers.Leader.attendant.includes(slave.career)) {
				careers.push("Attendant");
			}
			if (slave.skill.matron >= Constant.MASTERED_XP && !App.Data.Careers.Leader.matron.includes(slave.career)) {
				careers.push("Matron");
			}
			if (slave.skill.stewardess >= Constant.MASTERED_XP && !App.Data.Careers.Leader.stewardess.includes(slave.career)) {
				careers.push("Stewardess");
			}
			if (slave.skill.milkmaid >= Constant.MASTERED_XP && !App.Data.Careers.Leader.milkmaid.includes(slave.career)) {
				careers.push("Milkmaid");
			}
			if (slave.skill.farmer >= Constant.MASTERED_XP && !App.Data.Careers.Leader.farmer.includes(slave.career)) {
				careers.push("Farmer");
			}
			if (slave.skill.wardeness >= Constant.MASTERED_XP && !App.Data.Careers.Leader.wardeness.includes(slave.career)) {
				careers.push("Wardeness");
			}
			if (slave.skill.servant >= Constant.MASTERED_XP && !App.Data.Careers.General.servant.includes(slave.career)) {
				careers.push("Servant");
			}
			if (slave.skill.entertainer >= Constant.MASTERED_XP && !App.Data.Careers.General.entertainment.includes(slave.career)) {
				careers.push("Entertainer");
			}
			if (slave.skill.whore >= Constant.MASTERED_XP && !App.Data.Careers.General.whore.includes(slave.career)) {
				careers.push("Whore");
			}
			if (careers.length > 0) {
				t.push(`${He} 有作为……的工作经验`);
				if (careers.length > 1) {
					t.push(`${toSentence(careers)}.`);
				} else {
					t.push(`${careers[0]}，若${he}曾从事相关职业，则为${him}提供相同的额外价值。`);
				}
			}

			if (slave.behavioralFlaw !== "none") {
				if (slave.sexualFlaw !== "none") {
					t.push(`${He} 既有行为缺陷又有性缺陷；这两者都是轻微的负面因素。`);
				} else {
					t.push(`${He} 有一处行为缺陷，是个小小的缺点。`);
				}
			}
			if (slave.sexualFlaw === "breeder" && FutureSocieties.isActive('FSRepopulationFocus')) {
				t.push(`${He}沉迷于繁殖，这将使${him}在你的弧形城市中非常受欢迎。`);
			} else if (slave.sexualFlaw !== "none") {
				if (slave.behavioralFlaw === "none") {
					t.push(`${He}有一项性方面的缺陷，属于轻微的负面特质。`);
				}
			}
			if (slave.behavioralFlaw !== "none" || slave.sexualFlaw !== "none") {
				if (slave.behavioralQuirk !== "none") {
					if (slave.sexualQuirk !== "none") {
						t.push(`另一方面，${he} 既有行为怪癖，也有性怪癖；两者都是轻微的正面特质。`);
					} else {
						t.push(`另一方面，${he}有一个行为怪癖，这是个小小的优点。`);
					}
				} else if (slave.sexualQuirk !== "none") {
					t.push(`另一方面，${he}有一个性怪癖，这是个小小的优点。`);
				}
			} else {
				if (slave.behavioralQuirk !== "none") {
					if (slave.sexualQuirk !== "none") {
						t.push(`${He} 既有行为怪癖又有性怪癖；这两者都是轻微的正面因素。`);
					} else {
						t.push(`${He} 有一种行为怪癖，是个小小的优点。`);
					}
				} else if (slave.sexualQuirk !== "none") {
					t.push(`${He}有一个性方面的癖好，属于轻微的正面特质。`);
				}
			}

			if (slave.fetish === Fetish.MINDBROKEN) {
				t.push(`可惜 ${he} 已经心智崩坏了。从价格角度来看。`);
			} else if (slave.fetish !== Fetish.NONE && slave.fetishKnown === 1) {
				t.push(`${His}的恋物癖当然对表现有好处，但也会让身价略有提升。`);
			} else if (slave.fetishKnown === 1) {
				t.push(`${His}的品味有点平淡，但至少不会损害${his}的价值。`);
			} else {
				t.push(`可惜没有关于 ${his} 性癖的信息。没有这些信息，买家往往会往最坏处想。`);
			}

			if (slave.attrKnown === 1) {
				if (slave.energy > 95) {
					t.push(`慕男狂会带来大幅价格加成。`);
				}
			} else {
				t.push(`由于 ${his} 的性欲尚未经过充分测试，我无法在这方面给 ${him} 任何评价。`);
			}

			if (slave.vagina === 0 && slave.counter.reHymen === 0) {
				t.push(`真正处女的阴道比你想象的要少见；这是个小小的积极因素。`);
			}
			if (V.arcologies[0].FSRepopulationFocusSMR !== 0) {
				if (slave.preg < -1) {
					t.push(`无法怀孕会大幅降低价值，全球市场就是如此。`);
				} else if (slave.bellyPreg >= 300000) {
					t.push(`那肚子全是孩子？难以置信。如此强的生育能力会让${him}身价极高，毕竟全球市场就是那样。`);
				} else if (slave.bellyPreg >= 120000) {
					t.push(`如此庞大的孕肚需要高昂价值，全球市场便是如此。`);
				} else if (slave.preg > slave.pregData.normalBirth / 4) {
					t.push(`考虑到全球市场的现状，高级妊娠会略微提升价值。`);
				}
			} else if (V.arcologies[0].FSRestartSMR !== 0) {
				if (slave.preg < -1) {
					t.push(`${His}不孕提高了${his}的价值，因为${his}这类人不该被允许生育。`);
				} else if (slave.bellyPreg >= 300000) {
					t.push(`那肚子全是孩子？太可怕了。${He}更适合当作妊娠恐怖的例子，而不是性奴。`);
				} else if (slave.bellyPreg >= 30000) {
					t.push(`多么恶心的生物，${him}里面的污秽会毁掉${his}的价值。`);
				} else if (slave.preg > slave.pregData.normalBirth / 4) {
					t.push(`真是浪费，如果 ${he} 没有怀孕，${he} 或许还值点钱。`);
				}
			} else {
				if (slave.ovaries === 0 && slave.vagina > -1 && slave.genes === "XY") {
					t.push(`缺乏天然阴道仍然会减少一些价值，毕竟全球市场就是这样。`);
				} else if (slave.bellyPreg >= 300000) {
					t.push(`如此淫秽且危及生命的生育展示会让大多数买家反感，并严重损害${his}的价值，全球市场就是如此。`);
				} else if (slave.bellyPreg >= 120000) {
					t.push(`如此巨大而危险的妊娠会降低一些价值，毕竟全球市场就是如此。`);
				} else if (slave.preg > slave.pregData.normalBirth / 4) {
					t.push(`考虑到全球市场的现状，高级妊娠会略微降低价值。`);
				}
			}
			if (slave.mpreg === 1) {
				t.push(`这里列出的这个奇怪器官是什么？${He}可以通过肛门怀孕？这肯定会让一些买家感兴趣。`);
			}
			if (slave.pregWeek < 0) {
				t.push(`${He} seems a little uncomfortable with ${his} holes being touched. By the feel of it, ${he} is a new mother, no? 缺乏配合不会受买家欢迎; it may more profitable to let ${him} recover first.`);
			}
			const intelligenceScore = (slave.intelligenceImplant < 0 ? slave.intelligence + slave.intelligenceImplant : slave.intelligence); // negative education makes a slave seem slower than they are
			if (V.arcologies[0].FSIntellectualDependencySMR === 1) {
				if (intelligenceScore >= -15) {
					t.push(`${He}太聪明了，本地竞标者不会感兴趣，但其他地方对聪明的奴隶仍有需求。`);
					if (slave.intelligenceImplant >= 15) {
						t.push(`在这方面，${His} 的教育也是一个额外的好处。`);
					}
				} else {
					t.push(`${His}愚笨的头脑会招来当地的竞拍。`);
				}
			} else if (V.arcologies[0].FSSlaveProfessionalismSMR === 1) {
				if (intelligenceScore <= 50) {
					t.push(`${He}远不够聪明，无法与本地市场竞争，所以外部出价将是唯一的选择。`);
				} else {
					t.push(`${His}的头脑本身可能就会带来非常慷慨的出价。`);
					if (slave.intelligenceImplant >= 15) {
						t.push(`${His} 的教养是额外的加分项，仅此而已。`);
					} else {
						t.push(`${He}没受过教育，这会让一些买家望而却步。`);
					}
				}
			} else {
				if (intelligenceScore > 95) {
					t.push(`${His} 的天赋大概会带来非常慷慨的出价。`);
					if (slave.intelligenceImplant >= 15) {
						t.push(`${His} 的教养是额外的加分项，仅此而已。`);
					}
				} else if (intelligenceScore > 15) {
					t.push(`当然，${his} 的智力在其性用途之外也是一种资产。`);
					if (slave.intelligenceImplant >= 15) {
						t.push(`${His} 的教养是额外的加分项，仅此而已。`);
					}
				} else if (intelligenceScore < -15) {
					t.push(`当然，${his} 的愚蠢会是一个小小的减分项。`);
					if (slave.intelligenceImplant >= 15) {
						t.push(`${His}的教育将有助于在价格方面缓解这一点。`);
					} else {
						t.push(`${He} 也没受过教育。`);
					}
				} else if (intelligenceScore < -95) {
					t.push(`${His} 十足的愚蠢很可能会妨碍竞价。`);
					if (slave.intelligenceImplant >= 15) {
						t.push(`${His}的教育会有点帮助，不过我无法想象让${him}记住任何东西当初有多麻烦。`);
					} else {
						t.push(`${He}也没受过教育，不过这倒不令人意外。`);
					}
				}
			}

			if (slave.anus === 0 && slave.counter.anal === 0) {
				t.push(`${His} 未被触碰的处女肛门是一个小优点，因为肛门处女膜破裂在如今需求极高。`);
			}

			if (slave.vagina > -1) {
				if (slave.dick > 0) {
					t.push(`${He}两套器官都有，我明白了；这非常宝贵。`);
					if (slave.ovaries > 0 && slave.balls > 0 && slave.ballType !== "sterile") {
						if (V.arcologies[0].FSRestartSMR === 1) {
							t.push(`而且两人都有生育能力？太可怕了。这种生育能力浪费在垃圾身上。`);
						} else {
							t.push(`而且两人都能生育？难以置信。${He}会因此估价极高。`);
						}
					}
				}
			}

			if (slave.pubertyXY === 0 && slave.physicalAge >= V.potencyAge && !FutureSocieties.isActive('FSGenderRadicalist') && slave.balls > 0) {
				t.push(`${He}从未经历过男性青春期，这是个加分项。`);
			}

			if (slave.prestige > 0) {
				t.push(`我看到 ${his} 文件中有关于 ${his} 恶名的记录。那会推高 ${his} 的价格。`);
			}

			if (slave.porn.prestige === 3) {
				t.push(`${He}在${slave.porn.fameType}的色情内容中相当受欢迎，${he}不是吗？买家们会排队等着${him}。`);
			} else if (slave.porn.prestige === 2) {
				t.push(`${He}在${slave.porn.fameType}色情作品里收获了不少追随者。事实上，我甚至看过一些${his}的色情作品；买家们会蜂拥向${him}。`);
			} else if (slave.porn.prestige === 1) {
				t.push(`${He}在${slave.porn.fameType}色情作品中有一小群粉丝。谁知道呢？也许其中有人会想把${him}完全占为己有？`);
			}
			let trustPositive;
			if (slave.devotion > 95) {
				t.push(`${His}虔诚是重要的正面因素`);
				trustPositive = 1;
			} else if (slave.devotion > 50) {
				t.push(`${His}虔诚是一项重要的正面因素`);
				trustPositive = 1;
			} else if (slave.devotion > 20) {
				t.push(`${His} 对奴隶制的接受是一个轻微的正面因素`);
				trustPositive = 1;
			} else if (slave.devotion >= -20) {
				t.push(`${His}对奴役的接受态度模棱两可`);
				trustPositive = 0;
			} else if (slave.devotion >= -50) {
				t.push(`${His}对奴役的抗拒是一个轻微的负面因素`);
				trustPositive = 0;
			} else if (slave.devotion >= -75) {
				t.push(`${His}对奴隶制的憎恨是一个显著的负面因素`);
				trustPositive = -1;
			} else {
				t.push(`${His}叛逆是一个主要负面因素`);
				trustPositive = -1;
			}
			if (trustPositive === 1) {
				if (slave.trust > 95) {
					t.push(`而${his}强大的信任是一大积极因素。`);
				} else if (slave.trust > 50) {
					t.push(`而且 ${his} 的信任是显著的加分项。`);
				} else if (slave.trust > 20) {
					t.push(`而且 ${his} 的细心算是一个小小的优点。`);
				} else if (slave.trust >= -20) {
					t.push(`而${his}的怯懦是模棱两可的。`);
				} else if (slave.trust >= -50) {
					t.push(`但${his}的恐惧只是一个小缺点。`);
				} else if (slave.devotion >= -90) {
					t.push(`但${his}惊恐的状态是一个显著的负面因素。`);
				} else {
					t.push(`但 ${his} 极度恐惧的状态是个很大的负面因素。`);
				}
			} else if (trustPositive === 0) {
				if (slave.trust > 95) {
					t.push(`但${his}那份强烈的信任令人担忧。`);
				} else if (slave.trust > 50) {
					t.push(`但 ${his} 的信任有些不合时宜。`);
				} else if (slave.trust > 20) {
					t.push(`而且 ${his} 的细心算是一个小小的优点。`);
				} else if (slave.trust >= -20) {
					t.push(`而${his}的怯懦是有用的。`);
				} else if (slave.trust >= -50) {
					t.push(`而${his}的恐惧是有用的。`);
				} else if (slave.devotion >= -90) {
					t.push(`但${his}惊恐的状态将有助于彻底击垮${him}。`);
				} else {
					t.push(`但${his}极度惊恐的状态会让${him}很容易被驯服。`);
				}
			} else {
				if (slave.trust > 95) {
					t.push(`而且 ${his} 强烈的信任是个问题。`);
				} else if (slave.trust > 50) {
					t.push(`而 ${his} 的信任很麻烦。`);
				} else if (slave.trust > 20) {
					t.push(`而且${his}的谨慎是个坏兆头。`);
				} else if (slave.trust >= -20) {
					t.push(`但${his}的胆怯很有用。`);
				} else if (slave.trust >= -50) {
					t.push(`但${his}的恐惧很有用。`);
				} else if (slave.devotion >= -90) {
					t.push(`但${his}惊恐的状态将有助于彻底击垮${him}。`);
				} else {
					t.push(`但${his}极度惊恐的状态会让${him}很容易被驯服。`);
				}
			}

			const brands = App.Medicine.Modification.brandRecord(slave);
			if (!jQuery.isEmptyObject(brands)) {
				if (V.rep > 10000) {
					t.push(`我看到${he}身上刻着你的印记；凭借你出色的声誉，这会让${him}评估得更好。`);
				} else if (V.rep < 5000) {
					t.push(`我看到 ${he} 被你的印记烙上了；不幸的是，这将使 ${him} 的评价稍微降低一些。`);
				} else {
					t.push(`我看到 ${he} 上有你的标记；这不会产生显著影响。`);
				}
			}
			let timeBeforeAgeRetirement = 52 - slave.birthWeek;
			if (V.policies.retirement.physicalAgePolicy === 1) {
				timeBeforeAgeRetirement += 52 * (V.retirementAge - (slave.physicalAge + 1));
			} else {
				timeBeforeAgeRetirement += 52 * (V.retirementAge - (slave.actualAge + 1));
			}

			if (slave.indenture > -1) {
				t.push(`虽然我不愿提及如此显而易见的事，但身为契约仆役会对${his}的估值产生巨大影响，尤其是${he}的${his}契约只剩${slave.indenture}周。`);
			} else if (timeBeforeAgeRetirement < 260) {
				t.push(`由于${he}距离当地性奴退休年龄仅剩${timeBeforeAgeRetirement}周，买家愿意为${him}出的价会低得多。`);
			}

			if (V.arcologies[0].FSSupremacistLawME !== 0 && slave.race !== V.arcologies[0].FSSupremacistRace) {
				t.push(`你的至上主义把许多像${him}这样的亚人推入了市场，所以出价会很低。`);
			} else if (V.arcologies[0].FSSubjugationistLawME !== 0 && slave.race === V.arcologies[0].FSSubjugationistRace) {
				t.push(`你的征服主义把许多像${him}这样的动物推向了市场，因此${his}种族将${him}标记为低质量。`);
			}
			if (V.arcologies[0].FSRepopulationFocusSMR !== 0) {
				if (slave.pregKnown === 1) {
					t.push(`多亏你在人口补充方面的领导，怀孕的奴隶估价相当不错。`);
				}
			}
			if (V.arcologies[0].FSRestartSMR !== 0) {
				if (slave.dick > 0) {
					t.push(`长着阴茎的亚人评估价更低，因为他们用不着它。`);
				}
				if (slave.balls > 0) {
					t.push(`${He}也有睾丸。在你对未来的设想中，一个能让人受孕的奴隶价值不大。`);
				}
				if (slave.vagina > 0) {
					t.push(`有阴道的次等人类评价较低，因为他们不需要这些。`);
				}
				if (slave.ovaries > 0) {
					t.push(`${He}也能怀孕。在您对未来的设想中，能生育孩子的奴隶没什么价值。`);
				}
			}
			if (V.arcologies[0].FSHedonisticDecadenceSMR !== 0) {
				if (slave.weight > 60 && slave.muscles < 5) {
					t.push(`像${him}这样丰腴、柔软的奴隶估价不错，这要归功于审美观念的转变。`);
				}
			}
			if (V.arcologies[0].FSGenderFundamentalistSMR !== 0) {
				if (slave.dick > 0) {
					t.push(`多亏了你在性别议题上的领导，长着鸡巴的奴隶估价更低。`);
					if (slave.balls > 0) {
						t.push(`这对${him}尤其如此，因为${he}仍有${his}个睾丸。`);
					}
				}
			}
			if (V.arcologies[0].FSGenderRadicalistLawFuta !== 0) {
				if (V.arcologies[0].FSGenderRadicalistLawFuta === 1) {
					if (slave.dick > 0) {
						if (slave.vagina > -1) {
							t.push(`多亏了你在性别问题上的领导，扶她的评估比以往更好。`);
						}
					}
				} else if (V.arcologies[0].FSGenderRadicalistLawFuta === 2) {
					if (slave.dick > 0) {
						if (slave.balls > 0) {
							t.push(`拥有鸡巴和睾丸的奴隶在性别方面由于你的领导力而评价很高。`);
						}
					}
				} else if (V.arcologies[0].FSGenderRadicalistLawFuta === 4) {
					if (slave.boobs <= 400) {
						if (slave.dick.isBetween(0, 3)) {
							if (slave.balls.isBetween(0, 3)) {
								t.push(`拥有如此可爱小巧部位的奴隶估价相当高，这要归功于你在性别方面的领导。`);
							}
						}
					}
				} else {
					if (slave.butt >= 5) {
						if (slave.anus >= 2) {
							if (slave.hips >= 1) {
								if (slave.skill.anal > 60) {
									t.push(`得益于你在性别方面的领导，拥有大屁股和熟练肛门的奴隶估价相当不错。`);
								}
							}
						}
					}
				}
			}
			if (V.arcologies[0].FSArabianRevivalist > 50) {
				t.push(`当然，我们也不能忘记出售奴隶时你能获得的溢价。`);
			}

			if (V.arcologies[0].FSNeoImperialist > 40) {
				t.push(`当然，这种帝国奴隶的高贵身份会让你获得溢价。`);
			}

			switch (appraiser) {
				case "roman":
					t.push(`就这些。" 他卷起屏幕卷轴，塞进托加袍里，点了点头。"幸会。"`);
					break;
				case "imperial":
					t.push(`“就这些了，殿下。”他带着赛博义体的手腕一甩，关掉了全息屏幕，又微笑了一次，身后白色短披风一扬，转身离去。`);
					break;
				case "aztec":
					t.push(`就这些。谢谢。”她转身离开，长披风在空中旋动，隐约露出她的 `);
					if (V.arcologies[0].FSRepopulationFocusLaw === 1) {
						t.push(`fecund`);
					} else {
						t.push(`pleasant`);
					}
					t.push(`figure.`);
					break;
				case "egyptian":
					t.push(`就这些。感谢你给我这个令人愉快的契机。”她转身要走，却在门口又转回来，再次深深鞠躬；这一次弯得如此之低，以至于她的亚麻连衣裙隐约露出一点她带酒窝的臀部。`);
					break;
				case "edo":
					t.push(`就这些。谢谢。”她完美地鞠了一躬，然后退下。`);
					break;
				case "arabian":
					t.push(`就这些。如果全能者愿意，${He}或许能卖个好价钱。”他深深鞠躬，退出了门。`);
					break;
				case "chinese":
					t.push(`就这些了。"她鞠了一躬，倒退着出了门。`);
					break;
				case "priestess":
					t.push(`“阿门。”她用双手做出一个神圣符号，跪在你面前深深鞠躬，低到乳沟贴在地板上，然后退下。`);
					break;
				case "futa":
					t.push(`就这些。谢谢！可爱的 ${girl}。" 她走了，但在门口停下，向你轻轻挥了挥手。`);
					break;
				case "Elite":
					t.push(`That's all. `);
					if (V.PC.dick !== 0) {
						t.push(`回头见！在我能再找点乐子之前，得先给别的几个家伙生孩子，不过我会记着你的！"`);
					} else {
						t.push(`回头见，等我忙完咱们得找时间喝一杯！"`);
					}
					t.push(`她离开时挥了挥手。`);
					break;
				case "businesswoman":
					t.push(`就这些了。谢谢，再见。”她简短地鞠了一躬，然后离开了。`);
					break;
				case "slaver":
					t.push(`这就是我能给你的全部了，`);
					if (V.PC.customTitle) {
						t.push(`${V.PC.customTitle},`);
					} else if (V.PC.title === 1) {
						t.push(`suh,`);
					} else {
						t.push(`ma'am,`);
					}
					t.push(`非常感谢。”他彬彬有礼地鞠了一躬，然后离开了。`);
					break;
				default:
					t.push(`就这些。谢谢。"他公事公办地点点头，然后离开了。`);
			}

			t.push(App.UI.DOM.makeElement("h2", `Financial Records`));
			t.push(slaveExpenses(slave));
		}/* CLOSES APPRAISAL */
	}/* closes breeding mark */
	App.Events.addParagraph(scene, t);

	if (isShelterSlave(slave)) {
		App.Events.addParagraph(scene, [`${He} 是由奴隶收容所交给你照管的。卖掉${him}将 `, App.UI.DOM.makeElement("span", "违反您与他们的契约。", ["reputation", "dec"])]);
	}

	/**
	 * @typedef {object} slaveBuyerData
	 * @property {number} cost
	 * @property {string} offerDesc
	 * @property {boolean} requirements
	 * @property {number} percentOdds
	 * @property {Array<string|HTMLElement|DocumentFragment>} [completeSale]
	 * @property {boolean} [allowsBoomerang=true]
	 */

	/** @type {Map<string, slaveBuyerData>}*/
	let buyers;
	if (slave.breedingMark === 1 && V.propOutcome === 1 && FutureSocieties.isActive('FSRestart')) {
		buyers = new Map([[
			"elite auction",
			{
				cost: 1.1,
				offerDesc: `这是目前对${him}的出价。`,
				get requirements() { return true; },
				percentOdds: 100,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`${slave.slaveName}很快被${his}新主人带走了。${He}如今很少在公众场合露面，但${his}的记录显示${he}已经很好地适应了成为${his}新主人的繁殖者。`);
					for (const s of getSlaves().values()) {
						if (s.breedingMark !== 1 && V.propOutcome === 1) {
							s.devotion -= 5;
							slaveImpact = 1;
						}
					}
					if (slaveImpact === 1) {
						r.push(`你那些未被选中的奴隶<span class="devotion dec">对</span>你心怀怨恨，因为你剥夺了他们享受${slave.slaveName}所获特殊待遇的机会。`);
					}
					return r;
				},
				allowsBoomerang: false
			}
		]]);
	} else if (slave.geneticQuirks.progeria === 2 && slave.physicalAge >= 45) {
		buyers = new Map([[
			"progeria",
			{
				cost: random(2, 20) / 100,
				offerDesc: `${him}的当前报价为`,
				get requirements() { return true; },
				percentOdds: 100,
			}
		]]);
	} else {
		(App.UI.DOM.appendNewElement("h2", scene, `Bids Received`));
		buyers = getBuyers();
		const relist = App.UI.DOM.appendNewElement("div", scene, App.UI.DOM.link(
			`Re-list ${him}`,
			() => {
				cashX(-500, "personalBusiness");
				App.UI.reload();
			}
		));
		App.UI.DOM.appendNewElement("span", relist, ` 这将花费 ${cashFormat(500)}`);
	}
	if (V.debugMode) {
		App.UI.DOM.appendNewElement("div", scene, `Estimated value: `).append(costObj.report);
	}
	const buyerKeys = [];
	for (const [key, obj] of buyers) {
		if (!obj.requirements || (V.cheatMode === 0 && random(1, 100) > obj.percentOdds)) {
			continue;
		}
		buyerKeys.push(key);
	}

	const sortedBuyerKeys = buyerKeys.sort((a, b) => buyers.get(b).cost - buyers.get(a).cost);
	sortedBuyerKeys.forEach(b => scene.append(buyerLink(b)));
	return scene;

	/**
	 * @param {string} key
	 */
	function buyerLink(key) {
		const saleNode = new DocumentFragment();
		const buyer = buyers.get(key);
		const r = [];
		const cashColor = buyer.cost >= 1.0 ? ["cash"] : undefined; // Green text if the buyer is offering at or above slaveCost(), white if below.
		const actualCost = 500 * Math.trunc(cost * buyer.cost / 500);
		r.push(App.UI.DOM.makeElement("span", cashFormat(actualCost), cashColor));
		r.push(buyer.offerDesc);
		if (V.debugMode) {
			r.push(App.UI.DOM.makeElement("span", `(${key}, ${buyer.cost})`));
		}
		r.push(App.UI.DOM.link(
			"Accept bid",
			() => {
				V.nextButton = "Back to Main";
				V.nextLink = "Main";
				App.UI.StoryCaption.encyclopedia = "Personal Assistant";
				App.Utils.scheduleSidebarRefresh();
				const resultNode = new DocumentFragment();
				const allowsBoomerang = !buyer.hasOwnProperty("allowsBoomerang") || buyer.allowsBoomerang;
				const slaveCanBoomerang = () => (
					(
						((slave.actualAge < V.retirementAge - 1) && V.policies.retirement.physicalAgePolicy === 0) ||
						((slave.physicalAge < V.retirementAge - 1) && V.policies.retirement.physicalAgePolicy === 1)
					) && slave.fuckdoll === 0 && canWalk(slave) && canTalk(slave) && slave.fetish !== Fetish.MINDBROKEN && slave.devotion > 50 &&
					(slave.trust > 95 || slave.trust < -20 || (slave.intelligence + slave.intelligenceImplant < -15))
				);
				const boomerang = getBoomerang();

				if (allowsBoomerang && slaveCanBoomerang() && (!boomerang.actor || boomerang.weeks > 15)) {
					boomerang.actor = clone(slave);
					boomerang.weeks = 1;
					boomerang.buyer = key;
					boomerang.actor.assignment = Job.REST;
					boomerang.stats = {
						PCpregSource: SID.GENERIC, PCmother: SID.GENERIC, PCfather: SID.GENERIC, boomerangMother: [], boomerangFather: [], boomerangPregSources: [], boomerangMotherTank: [], boomerangFatherTank: [], boomerangRelationship: 0, boomerangRivalry: 0, boomerangBody: 0
					};
					if (V.temp.AS === V.PC.pregSource) {
						boomerang.stats.PCpregSource = V.temp.AS;
					}
					if (V.PC.mother === V.temp.AS) {
						boomerang.stats.PCmother = V.temp.AS;
					}
					if (V.PC.father === V.temp.AS) {
						boomerang.stats.PCfather = V.temp.AS;
					}
					for (const s of getSlaves().values()) { // TODO: review for hyper fertility compatibility
						if (s.ID !== V.temp.AS) {
							if (s.mother === V.temp.AS) {
								boomerang.stats.boomerangMother.push(s.ID);
							}
							if (s.father === V.temp.AS) {
								boomerang.stats.boomerangFather.push(s.ID);
							}
							if (V.temp.AS === s.pregSource) {
								boomerang.stats.boomerangPregSources.push(s.ID);
							}
						}
					}
					if (V.incubator.capacity > 0) {
						for (const child of getTankSlaves().values()) {
							if (V.temp.AS === child.mother) {
								boomerang.stats.boomerangMotherTank.push(child.ID);
							}
							if (V.temp.AS === child.father) {
								boomerang.stats.boomerangFatherTank.push(child.ID);
							}
						}
					}
					if (V.nursery > 0) {
						for (const child of getInfants().values()) {
							if (V.temp.AS === child.mother) {
								boomerang.stats.boomerangMotherTank.push(child.ID);
							}
							if (V.temp.AS === child.father) {
								boomerang.stats.boomerangFatherTank.push(child.ID);
							}
						}
					}
					boomerang.actor.sisters = 0;
					boomerang.actor.daughters = 0;
					if (slave.relationship > 0) {
						boomerang.stats.boomerangRelationship = slave.relationshipTarget;
					}
					if (slave.rivalry > 0) {
						boomerang.stats.boomerangRivalry = slave.rivalryTarget;
					}
					if (slave.bodySwap > 0) {
						const myBody = getSlaves().find(s => s.origBodyOwnerID === V.temp.AS)?.value;
						if (myBody) {
							boomerang.stats.boomerangBody = myBody.ID;
						}
					}
				}
				resultNode.append(App.Interact.Sale.separationReactions(slave));
				cashX(actualCost, "slaveTransfer");
				App.Events.addParagraph(resultNode,
					buyer.hasOwnProperty("completeSale")
						? buyer.completeSale
						: [`买家转来付款，并派了一名采购代理来接走 ${him}。没有其他需要做的事了。`]
				);
				jQuery(scene).empty().append(resultNode);
				removeSlave(slave);
			}
		));
		App.Events.addNode(saleNode, r, "div");
		return saleNode;
	}

	/**
	 * @returns {Map<string, slaveBuyerData>}
	 */
	function getBuyers() {
		/** @type {Map<string, slaveBuyerData>} */
		const buyers = new Map([
			["housekeeper", {
				cost: 0.9,
				offerDesc: `来自一位彬彬有礼的年长市民，他在找一名女仆兼暖床人。`,
				get requirements() { return ((slave.physicalAge > 30) && (slave.devotion > 20)); },
				percentOdds: 50,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`${slave.slaveName} 安顿在 ${his} 新生活中，位于 ${V.arcologies[0].name} 更卑微的地区，偶尔可以看见他陪同 ${his} 的主人出现在公众场合。`);
					for (const s of getSlaves().values()) {
						if (s.trust >= -20) {
							if (s.physicalAge > 30) {
								s.trust += 1;
								slaveImpact = 1;
							}
						}
					}
					if (slaveImpact === 1) {
						r.push(`你的其他年长、顺从的奴隶<span class="trust inc">得到安慰</span>：如果她们被卖掉，可以指望过上比廉价妓院更好的生活。`);
					}
					return r;
				}
			}],
			["preg fetishist", {
				cost: 1.05,
				offerDesc: `来自一名男性公民，他想借${him}孕育自己的孩子来延续后代。`,
				get requirements() { return ((isFertile(slave, true) && V.seePreg !== 0) && cost > 10000); },
				percentOdds: 60,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`${slave.slaveName} settles in to ${his} new role easily enough; ${he}'s one of the most pampered slaves in the arcology. All ${he}'需要做的只是轻松的家务和自我保养，以及与 ${his} new master.`);
					for (const s of getSlaves().values()) {
						if (s.fetish === "pregnancy") {
							if (s.fetishKnown === 1) {
								s.trust += 1;
								slaveImpact = 1;
							}
						}
					}
					if (slaveImpact === 1) {
						r.push(`你有怀孕癖好的奴隶羡慕${him}，而且<span class="trust inc">相信即使你决定卖掉他们，</span>他们也会过上性满足的生活。`);
					}
					return r;
				}
			}],
			["organ crafter", {
				cost: 1.05,
				offerDesc: `来自一个对 ${his} 肛门子宫感兴趣的器官修饰者。`,
				get requirements() { return ((isFertile(slave, true) && V.seePreg !== 0) && slave.mpreg === 1); },
				percentOdds: 60,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`${slave.slaveName} 在九个月后的一份研究报告中出现; ${he} has undergone some interesting changes. As expected by someone interested in ${his} odd womb, ${he} 已明显怀孕，但真正引人注目的是那巨大的 ${his} testicles and ${his} huge round implants. A quick glance at the article reveals that they aren't implants; in fact, ${his} 乳房和睾丸因孕育孩子而变得圆鼓鼓的。`);
					for (const s of getSlaves().values()) {
						if (s.mpreg === 1) {
							s.trust -= 5;
							slaveImpact = 1;
						}
					}
					if (slaveImpact === 1) {
						r.push(`你其他肛门可受孕的奴隶<span class="trust dec">担心</span>，她们最终可能不只会在肚子里怀上孩子。`);
					}
					return r;
				},
				allowsBoomerang: false
			}],
			["womb filler", {
				cost: 0.85,
				offerDesc: `来自一家制药公司，正在寻找有生育能力的处女来测试强效生育药物。`,
				get requirements() { return ((isFertile(slave, true) && V.seePreg !== 0) && V.seeHyperPreg === 1 && V.seeExtreme === 1 && slave.vagina === 0); },
				percentOdds: 60,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`${slave.slaveName}`);
					r.push(`九个月后出现在一份药物报告里；${he}已面目全非。${His}消瘦的身体被${his}巨大的子宫撑得完全肿胀，只留下`);
					if (!isAmputee(slave)) {
						r.push(`${his}仅剩的部分`);
						if (hasAnyArms(slave)) {
							r.push((hasBothArms(slave)) ? `arms` : `arm`);
							if (hasAnyLegs(slave)) {
								r.push(`and`);
							}
						}
						if (hasAnyLegs(slave)) {
							r.push(hasBothLegs(slave) ? `legs` : `leg`);
						}
						r.push(`dangling`);
					} else {
						r.push(`${his} torso teetering`);
					}
					r.push(`可怜兮兮地趴在那团颤抖的肉体上。标题写着“新药可一次怀上七百多个孩子”。直播中，${his}的身体失去稳定并破裂，液体和孩子淹没了房间。`);
					for (const s of getSlaves().values()) {
						if (s.vagina === 0) {
							if (isFertile(s)) {
								s.trust -= 20;
								slaveImpact = 1;
							}
						}
					}
					if (slaveImpact === 1) {
						r.push(`你的其他处女<span class="trust dec">害怕自己会遭遇类似的命运</span>，如果她们无法说服你让她们怀上你的孩子。`);
					}
					return r;
				},
				allowsBoomerang: false
			}],
			["eugenics arcology", {
				cost: 1.1,
				offerDesc: `来自另一位生态建筑所有者，他想找一个聪明漂亮的奴隶作为生育者，生出更优秀的后代。`,
				get requirements() { return ((isFertile(slave, true) && V.seePreg !== 0) && slave.intelligence > 50) && slave.face >= 55 && slave.faceShape !== "masculine"; },
				percentOdds: 90,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`将近一年后，${slave.slaveName}被人看到时快乐又健康，身边还有${his}主人和刚出生的儿子。他们真是相当好看的一家人。`);
					for (const s of getSlaves().values()) {
						if (s.intelligence + s.intelligenceImplant < -15) {
							if (isFertile(s, true)) {
								s.devotion -= 2;
								slaveImpact = 1;
							}
						}
					}
					if (slaveImpact === 1) {
						r.push(`你那些比较愚蠢的奴隶<span class="devotion dec">深深嫉妒</span>${slave.slaveName}的新受宠生活方式，却没意识到优生学有多么苛刻。`);
					}
					return r;
				},
				allowsBoomerang: false
			}],
			["repopulationist arcology", {
				cost: 1.05,
				offerDesc: `来自另一位专注于建立基于自身基因的未来社会的生态建筑拥有者：他寻找臀部宽大的可生育处女，认为她们会成为最好的母亲。`,
				get requirements() { return ((isFertile(slave, true) && V.seePreg !== 0) && slave.hips > 1 && slave.vagina === 0); },
				percentOdds: 60,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`${slave.slaveName}在九个月后被人看到身怀巨大的孕肚，${his}脸上满是心满意足的神情。${He}`);
					if (hasAnyArms(slave)) {
						r.push(`轻轻拍着${his}怀有四胞胎的肚子，随着${his}个孩子踢动回应，${his}发出一声呻吟。`);
					} else {
						r.push(`${his} 的子宫里 ${his} 的孩子们踢动时，淫荡地呻吟。`);
					}
					for (const s of getSlaves().values()) {
						if (s.vagina === 0) {
							if (isFertile(s, true)) {
								if (s.fetish === "pregnancy") {
									s.devotion -= 2;
									slaveImpact = 1;
								}
							}
						}
					}
					if (slaveImpact === 1) {
						r.push(`你的其他妊娠癖好者<span class="devotion dec">嫉妒</span>${slave.slaveName}的好运。`);
					}
					return r;
				},
				allowsBoomerang: false
			}],
			["virgin trader", {
				cost: 1.3,
				offerDesc: `来自一名以处女受孕癖好臭名昭著的奴隶贩子：他利用工作为自己提供源源不断的处女，让她们怀孕后再转卖。`,
				get requirements() { return ((isFertile(slave, true) && V.seePreg !== 0) && slave.vagina === 0); },
				percentOdds: 60,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`一个月后，${slave.slaveName}出现在一批离开生态建筑群的奴隶中，肚子只有极轻微的隆起，${his}脸上带着憔悴的神情。`);
					for (const s of getSlaves().values()) {
						if (s.vagina === 0) {
							if (s.ovaries === 1) {
								s.trust -= 2;
								slaveImpact = 1;
							}
						}
					}
					if (slaveImpact === 1) {
						r.push(`你的其他处女<span class="trust dec">害怕自己会遭受类似的虐待</span>，如果她们不能让自己的处女之身以其他方式对你显得有价值或有吸引力。`);
					}
					return r;
				}
			}],
			["abortion TV", {
				cost: 1.05,
				offerDesc: `来自一个以在电视直播中实施堕胎为乐的团体。`,
				get requirements() { return (V.seePreg !== 0 && V.seeHyperPreg === 1 && V.seeExtreme === 1 && (slave.preg > slave.pregData.normalBirth / 2) && (slave.bellyPreg >= 300000)); },
				percentOdds: 60,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`${slave.slaveName} 很快出现在电视直播中，被束缚着，仍然 grotesquely 怀孕。${He} 在 ${his} 的束缚中尖叫，当主持人拿着一个滑稽巨大的流产药注射器靠近时，他将它深深刺入 ${his} 的子宫。几分钟后，大量液体和胎儿从 ${his} 张开的阴道中涌出，同时他计算着 ${his} 负担过重的子宫排空所有内容所需的时间。`);
					for (const s of getSlaves().values()) {
						if (s.bellyPreg >= 300000) {
							s.trust -= 15;
							slaveImpact = 1;
						}
					}
					if (slaveImpact === 1) {
						r.push(`你其他极度怀孕的奴隶<span class="trust dec">害怕如果不讨好你，她们的孩子会被夺走</span>。`);
					}
					return r;
				},
				allowsBoomerang: false
			}],
			["nipple fetishist", {
				cost: 1.05,
				offerDesc: `来自一位有特定癖好的市民：她热爱乳房，甚至享受那些乳头足够大，可以有意义地穿透她的奴隶。`,
				get requirements() { return (slave.nipples === "huge"); },
				percentOdds: 60,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`${slave.slaveName}的新主人也是一个露骨者，同时也是一个乳头癖，不久之后，她在俱乐部里骑在${slave.slaveName}的胸部上，用她湿润的阴道。奴隶被期望随时保持${his}的乳头挺立。`);
					for (const s of getSlaves().values()) {
						if (s.fetish === "boobs") {
							if (s.fetishKnown === 1) {
								s.trust += 1;
								slaveImpact = 1;
							}
						}
					}
					if (slaveImpact === 1) {
						r.push(`你那些有胸部癖好的奴隶羡慕${him}，并且<span class="trust inc">相信即使你决定卖掉他们，</span>他们也会发现自己过上性满足的生活。`);
					}
					return r;
				}
			}],
			["nipple fucker", {
				cost: 1.1,
				offerDesc: `来自一位有难以满足的癖好的市民：他喜欢乳头性交，但讨厌乳房无法以这种方式运作。`,
				get requirements() { return (slave.nipples === "fuckable"); },
				percentOdds: 60,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`${slave.slaveName} 的新主人也是一个露骨者和乳头爱好者，不久后，他在俱乐部里被看到，正在插入 ${slave.slaveName} 膨胀的乳房。由于乳头阴蒂本身并不自然润滑，一些主人发现刺激乳汁分泌是一种合适的替代方法；从 ${his} 被忽视的乳房上积聚的液体和同情的喷涌来看，他就是其中之一。`);
					for (const s of getSlaves().values()) {
						if (s.fetish === "boobs") {
							if (s.fetishKnown === 1) {
								if (s.nipples === "fuckable") {
									s.trust += 1;
									slaveImpact = 1;
								}
							}
						}
					}
					if (slaveImpact === 1) {
						r.push(`你那些爱自己可被性交的乳房的奴隶羡慕 ${him}，而 <span class="trust inc"> 相信即使你决定卖掉他们，</span> 他们也会找到一个性满足的生活，即使普通男人一次只能满足一个乳房。`);
					}
					return r;
				}
			}],
			["anal fetishist", {
				cost: 1.05,
				offerDesc: `来自一位享受用必要设备、意愿和肛交技巧去肛交奴隶的市民，他愿意用自己肮脏、无需用手的高潮来回报他的努力。`,
				get requirements() { return (slave.balls > 0 && slave.skill.anal > 10 && slave.devotion > 20); },
				percentOdds: 60,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`下次${slave.slaveName}在公共场合露面、为${his}主人跑腿时，${he}的`);
					if (canWalk(slave)) {
						r.push(`walking`);
					} else {
						r.push(`moving`);
					}
					r.push(`有点奇怪。${His}光着身子的阴茎显得性满足后的疲软，而${he}则带着疲惫但梦幻的表情在${his}脸上。`);
					for (const s of getSlaves().values()) {
						if (s.fetish === "buttslut") {
							if (s.fetishKnown === 1) {
								s.trust += 1;
								slaveImpact = 1;
							}
						}
					}
					if (slaveImpact === 1) {
						r.push(`你的屁股奴隶嫉妒${him}，并且<span class="trust inc">相信即使你决定卖掉他们，</span>他们也会发现自己即使被插着阴茎也会达到高潮。`);
					}
					return r;
				}
			}],
			["oral fetishist", {
				cost: 1.05,
				offerDesc: `来自一位阳具异常粗大的公民，他非常偏好与愿意并能成功为他深喉的伴侣口交。`,
				get requirements() { return (slave.skill.oral > 30 && slave.devotion > 20); },
				percentOdds: 60,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`下一次 ${slave.slaveName} 在公众场合出现时，${he} 顺从地陪同着 ${his} 的新主人。在 promenade 上做完一些生意后，他将 ${him} 拉进一个凹槽，并让 ${him} 自慰，同时他使用 ${his} 的喉咙。`);
					for (const s of getSlaves().values()) {
						if (s.fetish === "cumslut") {
							if (s.fetishKnown === 1) {
								s.trust += 1;
								slaveImpact = 1;
							}
						}
					}
					if (slaveImpact === 1) {
						r.push(`你的淫奴们嫉妒${him}，而<span class="trust inc">相信即使你决定卖掉她们，</span>她们每天都会被精液填满。`);
					}
					return r;
				}
			}],
			["pain fetishist", {
				cost: 1.05,
				offerDesc: `来自一位施虐狂市民，她喜欢伤害自己的奴隶，讨厌享受她虐待的受虐狂，却更青睐不会恨她的奴隶。`,
				get requirements() { return (slave.fetish !== "masochist" && slave.devotion > 50); },
				percentOdds: 60,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`${slave.slaveName}很长一段时间没有再次出现在公众面前，但皮革抽打肉体的噼啪声以及随之从${his}新女主人的公寓里传出的嘶哑女性嚎叫是众所周知的。`);
					for (const s of getSlaves().values()) {
						if (s.fetish === "masochist") {
							if (s.fetishKnown === 1) {
								s.trust += 1;
								slaveImpact = 1;
							}
						}
					}
					if (slaveImpact === 1) {
						r.push(`你的受虐狂们羡慕${him}，并<span class="trust inc">相信即使你决定卖掉他们，</span>他们也永远不会缺少所需的虐待。`);
					}
					return r;
				}
			}],
			["sadism fetishist", {
				cost: 1.05,
				offerDesc: `来自一位残忍的市民，她正在寻找一个威严、愚蠢的奴隶，可以训练她按命令强奸她的受害者。`,
				get requirements() { return (slave.muscles > 30 && slave.height >= 170 && (slave.intelligence + slave.intelligenceImplant < -15)); },
				percentOdds: 60,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`${slave.slaveName} 很少离开 ${his} 新主人的公寓，但奴隶流言蜚语还是把关于 ${him} 的故事传到了你的公寓。${His} 的主人把 ${him} 当作按需使用的强奸犯，而 ${his} 愚蠢的顺从和残暴是众所周知的。`);
					for (const s of getSlaves().values()) {
						if (s.fetish === "sadist") {
							if (s.fetishKnown === 1) {
								s.trust += 1;
								slaveImpact = 1;
							}
						}
					}
					if (slaveImpact === 1) {
						r.push(`你的施虐狂们认为这样的生活几乎无可改善，而且<span class="trust inc">相信，如果你决定把他们卖掉，</span>他们就有机会去虐待其他奴隶。`);
					}
					return r;
				}
			}],
			["dom fetishist", {
				cost: 1.05,
				offerDesc: `来自一位新近致富的公民，他正在扩充家户，对聪明、受过教育且顺从、适合担任领导角色的奴隶感兴趣。`,
				get requirements() { return (slave.devotion > 20 && (slave.intelligence + slave.intelligenceImplant > 50) && slave.intelligenceImplant >= 15); },
				percentOdds: 60,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`${slave.slaveName} 赢得 ${himself} 一个领导职位，与 ${his} 新主人一起，这位新主人以允许 ${him} 随意使用他的奴隶来回报 ${his} 的辛勤工作。`);
					for (const s of getSlaves().values()) {
						if (s.fetish === "dom") {
							if (s.fetishKnown === 1) {
								s.trust += 1;
								slaveImpact = 1;
							}
						}
					}
					if (slaveImpact === 1) {
						r.push(`你性主导的奴隶们尽最大努力追随 ${his} 的成功，并 <span class="trust inc">信任如果决定卖掉他们，</span> 他们将有机会赢得一个可以尽情性交的地方。`);
					}
					return r;
				}
			}],
			["sub fetishist", {
				cost: 1.05,
				offerDesc: `来自一位工作让她久坐桌前的市民；她百无聊赖，正寻找一名忠诚的口交奴隶来占据桌下的空间，成为她随时可用的舔阴器具。`,
				get requirements() { return (slave.devotion > 50 && slave.skill.oral >= 100); },
				percentOdds: 60,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`${slave.slaveName}的后脑勺在商界成了司空见惯的景象，因为${his}的女主人很少让它从自己双腿之间出来。`);
					for (const s of getSlaves().values()) {
						if (s.fetish === Fetish.SUBMISSIVE) {
							if (s.fetishKnown === 1) {
								s.trust += 1;
								slaveImpact = 1;
							}
						}
					}
					if (slaveImpact === 1) {
						r.push(`你那些性服从的奴隶暗自羡慕${his}简单生活，并且<span class="trust inc">相信，如果你决定卖掉她们，</span>有些地方能让顺从者既受重视又安全。`);
					}
					return r;
				}
			}],
			["buttbreaker", {
				cost: 1.3,
				offerDesc: `来自一位臭名昭著的富裕市民，他喜欢在公共场合残酷地强奸处女肛门；他每隔几周就会购买并虐待一个新的奴隶。`,
				get requirements() { return (slave.anus === 0); },
				percentOdds: 60,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`很快，人们就听到${slave.slaveName}在步道上嚎啕大哭、尖叫，因为${his}的新主人当众破了${his}的处女臀。`);
					for (const s of getSlaves().values()) {
						if (s.anus === 0) {
							s.trust -= 2;
							slaveImpact = 1;
						}
					}
					if (slaveImpact === 1) {
						r.push(`如果你决定卖掉你的其他肛门处女<span class="trust dec">，她们会为自己的屁股感到害怕</span>。`);
					}
					return r;
				}
			}],
			["trainer staffing", {
				cost: 1.1,
				offerDesc: `来自一位当地的小型奴隶训练师，他想用${him}来帮助训练新奴隶的性技巧。`,
				get requirements() { return (slave.skill.oral >= 100 && slave.skill.anal >= 100 && (slave.intelligence + slave.intelligenceImplant > 15)); },
				percentOdds: 60,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`${slave.slaveName} 在弧ology的奴隶中很快声名鹊起，因为其中许多人经过 ${his} 的训练后被卖出。 ${He} 表现得非常有效，使一群荡妇在一辈子里都具备良好的性奴道德。`);
					for (const s of getSlaves().values()) {
						if (s.intelligence + s.intelligenceImplant > 15) {
							s.trust += 1;
							slaveImpact = 1;
						}
					}
					if (slaveImpact === 1) {
						r.push(`你的其他聪明奴隶 <span class="trust inc">相信自己的技能会得到重视</span>，即使你决定卖掉他们。`);
					}
					return r;
				}
			}],
			["D milf staffing", {
				cost: 1.4,
				offerDesc: `来自一名熟练的奴隶训练师，他认为熟女最适合做奴隶训练师。`,
				get requirements() { return (slave.skill.oral >= 100 && slave.skill.anal >= 100 && (slave.intelligence + slave.intelligenceImplant > 15) && slave.intelligenceImplant >= 15 && slave.physicalAge > 35); },
				percentOdds: 60,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`${slave.slaveName}成为弧光城周边的常见景象，为${his}的新主人训练奴隶。人们通常看到他们紧挨着${him}，而${he}管理他们时带着一种既保护又坦率性感的神态。`);
					for (const s of getSlaves().values()) {
						if (s.actualAge > 35) {
							s.trust += 1;
							slaveImpact = 1;
						}
					}
					if (slaveImpact === 1) {
						r.push(`你的年长奴隶们<span class="trust inc">为${him}感到高兴，</span>因为对年长女性来说这并不总是容易的。`);
					}
					return r;
				}
			}],
			["D hucow", {
				cost: 1.25,
				offerDesc: `来自一位声名显赫的公民，此人对能生育的天然母牛有着臭名昭著的恋物癖。`,
				get requirements() { return (slave.boobsImplant === 0 && slave.lactation > 0 && slave.ovaries > 0 && slave.boobs > 1000); },
				percentOdds: 60,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`${slave.slaveName} 成了 ${his} 新主人举办的社交聚会上的常客；他很喜欢炫耀自己的奶牛有多么健康、快乐、高产。`);
					for (const s of getSlaves().values()) {
						if (s.lactation > 0) {
							s.trust += 1;
							slaveImpact = 1;
						}
					}
					if (slaveImpact === 1) {
						r.push(`你的其他奶妈有时担心被卖到残酷的牲畜场，而${his}舒适的生活促使她们<span class="trust inc">不再那么担心。</span>`);
					}
					return r;
				}
			}],
			["D 惊吓了女巫", {
				cost: 1.35,
				offerDesc: `来自一位知名市民，他正在推行某种雇佣兵项目，需要数量多得令人担忧的、长着尖牙的瘦削${girl}。`,
				get requirements() { return (slave.muscles > 5 && slave.weight < -10 && slave.teeth === "pointy" && slave.skill.combat > 30); },
				percentOdds: 60,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`${slave.slaveName}被送去参与${his}新主人所追求的某项宏大计划；你只知道那显然需要大量身姿轻盈、牙齿尖利的奴隶${girl}。`);
					for (const s of getSlaves().values()) {
						if (s.devotion <= 20) {
							s.trust += 1;
							slaveImpact = 1;
						}
					}
					if (slaveImpact === 1) {
						r.push(`你那些被彻底驯服的奴隶早已习惯了古怪的味道，所以毫不在意，但其他人只是<span class="trust inc">高兴${he}不会再吓到他们</span>。他们原以为${he}很可怕。`);
					}
					return r;
				}
			}],
			["vampire clan", {
				cost: 1.35,
				offerDesc: `来自一个身披斗篷、对长有獠牙的苍白 ${girl} 有异常兴趣的人。`,
				get requirements() { return (slave.teeth === "fangs" && (skinToneLevel(slave.skin) < 7)); },
				percentOdds: 60,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`${slave.slaveName}很快被${his}的新主人收下，并像所有其他引起他兴趣的${girl}一样被悄悄带走。`);
					for (const s of getSlaves().values()) {
						if (s.devotion <= 20) {
							s.trust += 1;
							slaveImpact = 1;
						}
					}
					if (slaveImpact === 1) {
						r.push(`你那些被彻底驯服的奴隶对古怪口味已经习以为常，毫不在意，但其他奴隶只是 <span class="trust inc">庆幸 ${he} 不会再吓到他们</span>。此前有传言说 ${he} 是夜行生物。`);
					}
					return r;
				}
			}],
			["D virgin asspussy", {
				cost: 1.35,
				offerDesc: `来自一位欣赏 ${girl} 的显要市民，这些 ${girl} 既是处女也是肛交老手。`,
				get requirements() { return (slave.vagina === 0 && slave.anus > 1 && slave.skill.anal >= 100 && slave.physicalAge < 25); },
				percentOdds: 60,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`${slave.slaveName}的买家接管了${him}，并忍不住立刻把手伸到${his}的臀瓣之间，将几根摸索的手指探入${his}柔软的肛穴。`);
					for (const s of getSlaves().values()) {
						if (s.fetish === "buttslut") {
							s.trust += 1;
							slaveImpact = 1;
						}
					}
					if (slaveImpact === 1) {
						r.push(`你那些喜欢被东西塞进肛门的奴隶<span class="trust inc">希望，如果被卖掉，</span>她们的新主人也会那样。`);
					}
					return r;
				}
			}],
			["D waifu", {
				cost: 1.35,
				offerDesc: `来自一位手掌潮湿的显赫公民，他坚持称${him}为“他的老婆”，不管那是什么意思。`,
				get requirements() { return (slave.vagina === 0 && (slave.fetish === Fetish.SUBMISSIVE || slave.fetish === "pregnancy") && slave.skill.entertainment > 30 && slave.physicalAge < 30); },
				percentOdds: 60,
				get completeSale() {
					const r = [];
					r.push(`${slave.slaveName} 在 ${his} 买家接管 ${him} 之后很少露面，因为他更喜欢把心爱的人留在家里。虽然 ${he} 看起来受到良好的对待，但弧形都市社会认为他令人反感，以至于你的其他奴隶并不羡慕 ${him}。`);
					return r;
				}
			}],
			["monster movie", { // or "sex double"
				cost: 1.35,
				offerDesc: `来自一家有意让${him}担任替身演员的制作工作室`,
				get requirements() {
					return (
						(slave.vagina > 0 && slave.dick === 0 && slave.balls === 0) &&
						(slave.physicalAge >= 20 && slave.physicalAge < 25) &&
						(slave.visualAge >= 20 && slave.visualAge < 25) &&
						(slave.preg <= 0 && slave.bellyImplant <= 0) &&
						(slave.weight < 10 && slave.weight > -10) &&
						(slave.waist < 10 && slave.waist > -50) &&
						(slave.boobs >= 550 && slave.boobs < 1000) &&
						(slave.butt.isBetween(2, 5)) &&
						(slave.hips.isBetween(0, 3)) &&
						(slave.face >= 20)
					);
				},
				percentOdds: 70,
				get completeSale() {
					const r = [];
					let slaveImpact;
					if (random(1, 3) === 1 && V.seePreg !== 0) {
						// Monster movie
						r.push(`${slave.slaveName}很快让${his}在一部惊悚恐怖片中首次登上大银幕。影片结尾，男主角发现他的搭档——在这场戏中由${him}饰演——被粘在墙上，腹部巨大膨胀，塞满了怪物的幼体。镜头缓缓拉近${him}，而${he}则诞下未来的续集。`);
						for (const s of getSlaves().values()) {
							if (s.sexualFlaw === "breeder") {
								s.devotion -= 2;
								slaveImpact = 1;
							}
						}
						if (slaveImpact === 1) {
							r.push(`你奴隶中那些痴迷怀孕的妓女对${slave.slaveName}的新经历感到<span class="devotion dec">嫉妒</span>，即使这是假的。`);
						}
					} else {
						// Sex Double
						r.push(`不久之后，${slave.slaveName}就让${his}在一部放荡的群交电影中首映，取代了原本受欢迎的主角。${He}与女演员简直一模一样，即使身上涂满了层层精液也是如此。`);
						for (const s of getSlaves().values()) {
							if (s.sexualFlaw === "attention whore") {
								s.devotion -= 2;
								slaveImpact = 1;
							}
						}
						if (slaveImpact === 1) {
							r.push(`你那些喜欢吸引注意力的奴隶对${slave.slaveName}的好运感到<span class="devotion dec">嫉妒</span>。`);
						}
					}
					return r;
				}
			}],
			["D oral servants", {
				cost: 1.35,
				offerDesc: `来自一位显赫公民，他喜欢给自己宠爱且身材丰满的奴隶配给从属的、口技娴熟且臀部漂亮的扶她女孩。`,
				get requirements() { return (slave.dick > 0 && slave.skill.oral >= 100 && slave.height < 160 && slave.butt > 3); },
				percentOdds: 60,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`${slave.slaveName} 在生态巨构周围偶尔能见到; ${he}'从不在……的陪伴之外出现 ${his} new slave superior. This is one of ${his} 新主人较为宠爱的奴隶之一。 ${He} has a huge cock, and ${slave.slaveName} 通常能看到她蹲下身子，抱着 ${his} superior's legs and keeping ${his} 嘴巴顺从地凑在那根阴茎旁。`);
					for (const s of getSlaves().values()) {
						if (s.fetishKnown === 1) {
							if (s.fetish === "cumslut") {
								s.trust += 1;
								slaveImpact = 1;
							}
						}
					}
					if (slaveImpact === 1) {
						r.push(`你的精盆们<span class="trust inc">相当嫉妒。</span>`);
					}
					return r;
				}
			}],
			["D trap lover", {
				cost: 1.35,
				offerDesc: `来自一位显赫市民，他更喜欢穿着得体、看起来像温顺的 ${girl} 的奴隶，并愿意将阴茎插入她们漂亮的肛门。`,
				get requirements() { return (slave.dick > 0 && slave.devotion > 20 && slave.fetish === "buttslut" && slave.visualAge < 25 && slave.boobs < 400 && slave.weight <= 10); },
				percentOdds: 60,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`${slave.slaveName} 经常出现在生态建筑周围，陪伴着${his} 的新主人。${He} 显然很开心，经常被看到微笑着向${his} 翘起屁股。`);
					for (const s of getSlaves().values()) {
						if (s.dick > 0) {
							if (s.devotion > 20) {
								s.trust += 1;
								slaveImpact = 1;
							}
						}
					}
					if (slaveImpact === 1) {
						r.push(`你那些已经接受命运的带把奴隶觉得这<span class="trust inc">很鼓舞人心。</span>`);
					}
					return r;
				}
			}],
			["D butt bury", {
				cost: 1.35,
				offerDesc: `来自一位古怪的公民，他因养着高大、屁股又大又软的奴隶而臭名昭著，就为了在她们站着时把自己埋进她们的臀缝里。`,
				get requirements() { return (slave.height > 185 && slave.butt > 8 && slave.buttImplant < 2 && slave.weight > 10); },
				percentOdds: 60,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`${slave.slaveName}的买家准时到达；他似乎对新奴隶丰腴得离地那么高的臀部很满意。`);
					for (const s of getSlaves().values()) {
						if (s.fetish === "buttslut") {
							if (s.fetishKnown === 1) {
								s.trust += 1;
								slaveImpact = 1;
							}
						}
					}
					if (slaveImpact === 1) {
						r.push(`你的肛奴们想到他为 ${him} 准备的东西便咯咯直笑，并且 <span class="trust inc">有点羡慕</span> ${his} 的新主人。`);
					}
					return r;
				}
			}],
			["D milky herm", {
				cost: 1.35,
				offerDesc: `来自一位有强烈观点的显要市民：他喜欢一个女性化的${girl}，有漂亮的小阴茎、迷人的阴道、没有可见的睾丸，但又能够勃起，而且有大量乳汁分泌的乳头。`,
				get requirements() { return (slave.dick > 1 && slave.scrotum === 0 && slave.vagina > -1 && canAchieveErection(slave) && slave.lactation > 0 && slave.face > 10 && slave.faceShape !== "masculine"); },
				percentOdds: 60,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`${slave.slaveName}'的买家到来，似乎对 ${his} lovely feminine appearance; he verifies ${his} lactation and ${his} ability to achieve erection despite ${his} lack of visible balls.`);
					for (const s of getSlaves().values()) {
						if (s.dick > 0) {
							if (s.boobs > 400) {
								s.trust += 1;
								slaveImpact = 1;
							}
						}
					}
					if (slaveImpact === 1) {
						r.push(`你其他长着阴茎的女性化奴隶<span class="trust inc">相信</span>，若被出售，他们会遇到懂得珍视他们的主人。`);
					}
					return r;
				}
			}],
			["D amazon hunter", {
				cost: 1.35,
				offerDesc: `来自一位知名市民，他的朋友们从未停止取笑他那不可救药的浪漫态度，将他的公寓里满是亚马逊女战士的场景视为谈资。`,
				get requirements() { return (slave.dick === 0 && slave.muscles > 30 && slave.devotion > 20 && slave.height > 180); },
				percentOdds: 60,
				get completeSale() {
					const r = [];
					r.push(`当${slave.slaveName}的买家出现时，那只大${girl}几乎显得有些羞涩。他试图抵抗这种冲动，但很快崩溃，将${him}紧紧拥入怀中。${He}顺从地接受了这个拥抱。你的其他奴隶觉得这<span class="trust inc">非常浪漫。</span>`);
					for (const s of getSlaves().values()) {
						s.trust += 1;
					}
					return r;
				}
			}],
			["D shorty breeder", {
				cost: 1.35,
				offerDesc: `来自一位显赫公民，他养着一大群身姿柔韧、肌肉发达的${girl}作为后宫，为他生儿育女。`,
				get requirements() { return (V.seePreg !== 0 && slave.ovaries === 1 && slave.pubertyXX > 0 && slave.preg > -2 && slave.muscles > 30 && slave.weight <= 10 && slave.height < 165); },
				percentOdds: 60,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`${slave.slaveName}的瘦削健美身材在${his}买家接管${him}后很少再被看到，因为${he}似乎把大部分${his}时间都花在家中生儿育女。`);
					for (const s of getSlaves().values()) {
						if (s.fetish === "pregnancy") {
							if (s.fetishKnown === 1) {
								s.trust += 4;
								slaveImpact = 1;
							}
						}
					}
					if (slaveImpact === 1) {
						r.push(`你有怀孕癖好的奴隶<span class="trust inc">几乎想被卖掉</span>，因为他们也有可能被他买下。`);
					}
					return r;
				}
			}],
			["D oral servants", {
				cost: 1.35,
				offerDesc: `来自一位显赫市民，她正在寻找一对新鲜、熟练的嘴唇，渴望缠绕在粗壮的阴茎上。`,
				get requirements() { return (slave.devotion > 20 && slave.fetish === "cumslut" && slave.lips > 30 && hasAnyArms(slave) && hasAnyLegs(slave) && slave.skill.oral > 50); },
				percentOdds: 60,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`${slave.slaveName} 在生态巨构周围偶尔能见到; ${he}'从不在……的陪伴之外出现 ${his} new slave superior. This is one of ${his} 新主人较为宠爱的奴隶之一。 ${He} has a huge cock, and ${slave.slaveName} 通常能看到她蹲下身子，抱着 ${his} superior's legs and keeping ${his} 嘴巴顺从地凑在那根阴茎旁。`);
					for (const s of getSlaves().values()) {
						if (s.fetishKnown === 1) {
							if (s.fetish === "cumslut") {
								s.trust += 1;
								slaveImpact = 1;
							}
						}
					}
					if (slaveImpact === 1) {
						r.push(`你的精盆们<span class="trust inc">相当嫉妒。</span>`);
					}
					return r;
				}
			}],
			["D r9k", {
				cost: 1.15,
				offerDesc: `来自一位显要公民，他是个出了名缺乏经验的恋人；很明显，他偏爱没有经验的奴隶，因为那让他没那么没有安全感。`,
				get requirements() { return (slave.skill.vaginal <= 10 && slave.skill.penetrative <= 10 && slave.skill.anal <= 10 && slave.skill.oral <= 10 && slave.skill.whoring <= 10 && slave.skill.entertainment <= 10); },
				percentOdds: 80,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`${slave.slaveName}紧张的买家来接${him}，结结巴巴、满头大汗，还竭力装作自己经常干这种事。`);
					for (const s of getSlaves().values()) {
						if (s.counter.vaginal + s.counter.anal < 20) {
							s.trust += 1;
							slaveImpact = 1;
						}
					}
					if (slaveImpact === 1) {
						r.push(`你其他经验较少的奴隶一直觉得这很浪漫，并且 <span class="trust inc">希望类似的事情也会发生在她们身上，</span>。`);
					}
					return r;
				}
			}],
			["D cannibal", {
				cost: 1.25,
				offerDesc: `来自一位知名市民，他对${his}的健康和肌肉状况有着异常浓厚的兴趣，而且掩饰不住自己垂涎欲滴的样子。`,
				get requirements() { return (slave.weight > 10 && slave.muscles > 5 && slave.health.condition > 60 && cost < 10000); },
				percentOdds: 60,
				get completeSale() {
					const r = [];
					r.push(`${slave.slaveName}再也没有人见过。${His}买家倾向于对${him}所发生的事情保持沉默。然而，偶尔会有一些传言泄露出来，说是在凌晨三点有人吃着牛排、羊腿、甜面包和血布丁。自然地，这些低语总会<span class="trust dec">terrify</span>你的其他奴隶。`);
					for (const s of getSlaves().values()) {
						s.trust -= 2;
					}
					return r;
				}
			}],
			["obsessed fan", {
				cost: 2,
				offerDesc: `来自一名执意要将${him}据为己有的狂热粉丝。`,
				get requirements() { return (slave.porn.prestige === 1); },
				percentOdds: 69, // Who did this? Seriously, who did this...
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`${slave.slaveName}在${his}买家接管${him}之后便很少露面，因为他更愿意把自己的战利品安然无恙地留在家里。`);
					for (const s of getSlaves().values()) {
						if (s.porn.prestige === 1) {
							if (s.devotion > 20) {
								s.trust += 1;
								slaveImpact = 1;
							}
						}
					}
					if (slaveImpact === 1) {
						r.push(`你的其他一些几乎无人问津的妓女 <span class="trust inc">希望有人像他这样的人会考虑带她们走，</span> 但你的大多数奴隶对他的意图持怀疑态度。`);
					}
					return r;
				}
			}],
			["porn studio", {
				cost: 1.3,
				offerDesc: `来自一家有意继续制作${his}色情作品的制片厂。`,
				get requirements() { return (slave.porn.prestige === 3); },
				percentOdds: 90,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`${slave.slaveName} 经常出现在 ${slave.porn.fameType} 的色情作品中，每次公开露面都吸引大批人群。`);
					for (const s of getSlaves().values()) {
						if (s.porn.prestige.isBetween(0, 3)) {
							if (s.devotion > 20) {
								s.trust += 2;
								slaveImpact = 1;
							}
						}
					}
					if (slaveImpact === 1) {
						r.push(`你的其他有志成为色情明星的奴隶 <span class="trust inc">比以往更加努力</span>，希望追随 ${his} 的辉煌足迹。`);
					}
					return r;
				}
			}],
			["teaching trainer", {
				cost: 1.1,
				offerDesc: `来自一名专门培训奴隶并转卖牟利的奴隶训练师。`,
				get requirements() { return (!FutureSocieties.isActive('FSDegradationist') && slave.intelligenceImplant < 15); },
				percentOdds: 60,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`${slave.slaveName} 对 ${his} 处境的变化并不高兴，因为 ${he} 很快就要接受 ${he} 在作为你的财产时未曾经历过的严苛训练。`);
					for (const s of getSlaves().values()) {
						if (s.intelligenceImplant < 15) {
							s.trust -= 2;
							slaveImpact = 1;
						}
					}
					if (slaveImpact === 1) {
						r.push(`如果你决定卖掉他们，你其他未受教育的奴隶<span class="trust dec">害怕他们显然会遭受的虐待性灌输</span>。`);
					}
					return r;
				}
			}],
			["implanting trainer", {
				cost: 1.1,
				offerDesc: `来自一名奴隶训练师，专门在转售前给奴隶植入植入物。`,
				get requirements() { return (!FutureSocieties.isActive('FSBodyPurist') && slave.boobsImplant === 0); },
				percentOdds: 60,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`几周后，${slave.slaveName}被发现在一批即将离开弧形建筑的奴隶运输中。${He}有了新的假乳房、更大的臀部、唇部植入物，甚至一些面部骨骼结构的改变，但${his}的膨胀乳房是最令人震惊的变化。`);
					for (const s of getSlaves().values()) {
						if (s.boobsImplant === 0) {
							s.trust -= 2;
							slaveImpact = 1;
						}
					}
					if (slaveImpact === 1) {
						r.push(`你那些未植入的奴隶<span class="trust dec">害怕自己会挨刀</span>，接受像${slave.slaveName}遭受过的侵入性手术，如果你决定卖掉她们的话。`);
					}
					return r;
				}
			}],
			["purifying trainer", {
				cost: 1.1,
				offerDesc: `来自一名奴隶训练师，专门修复因过度植入而遭手术毁坏的奴隶。`,
				get requirements() { return (!FutureSocieties.isActive('FSTransformationFetishist') && slave.boobsImplant > 0); },
				percentOdds: 60,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`几周后，${slave.slaveName}出现在一批运出生态建筑的奴隶中。${He}几乎认不出来了，因为通过熟练移除${his}植入物，已经尽快让她恢复了尽可能自然的外貌。`);
					for (const s of getSlaves().values()) {
						if (s.boobsImplant > 800) {
							s.trust += 1;
							slaveImpact = 1;
						}
					}
					if (slaveImpact === 1) {
						r.push(`你那些带着巨大植入物的奴隶<span class="trust inc">希望，如果你决定卖掉她们，能允许她们卸下负担</span>。`);
					}
					return r;
				}
			}],
			["slimming trainer", {
				cost: 1.1,
				offerDesc: `来自一位专门为肥胖奴隶减肥的训练师，迎合喜欢苗条${girl}的买家。`,
				get requirements() { return (!FutureSocieties.isActive('FSAssetExpansionist') && slave.boobs > 600 && slave.butt > 3 && slave.weight > 10); },
				percentOdds: 60,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`${slave.slaveName} 有时会在摩天大楼周围出现，看起来因为严格的节食和严苛的有氧运动计划而显得疲惫和憔悴。`);
					for (const s of getSlaves().values()) {
						if (s.weight > 10) {
							s.trust -= 2;
							slaveImpact = 1;
						}
					}
					if (slaveImpact === 1) {
						r.push(`你胖乎乎的奴隶们注意到了，并且<span class="trust dec">担心如果你哪天决定卖掉她们，她们也得跟着受罪</span>。`);
					}
					return r;
				}
			}],
			["broadening trainer", {
				cost: 1.1,
				offerDesc: `来自一位专门改善资产令人失望的奴隶的奴隶训练师；他们更倾向于药物手段，但如有必要也不排斥手术干预。`,
				get requirements() { return (!FutureSocieties.isActive('FSSlimnessEnthusiast') && slave.boobs < 600 && slave.butt < 3 && slave.weight < -10); },
				percentOdds: 60,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`${slave.slaveName}几乎很少在摩天大楼周围露面，因为${his}新主人强迫${him}把大部分${his}时间都花在睡觉、吃饭和照顾${himself}上。但${his}的肚子因吃太多食物而痛苦地膨胀，使得${his}的情况显而易见。`);
					for (const s of getSlaves().values()) {
						if (s.weight > 10) {
							s.trust -= 2;
							slaveImpact = 1;
						}
					}
					if (slaveImpact === 1) {
						r.push(`当她们听说${him}的事时，你那些苗条的奴隶<span class="trust dec">既厌恶又害怕，</span>担心如果被卖掉，会被迫把自己吃得肥胖。`);
					}
					return r;
				}
			}],
			["cow trainer", {
				cost: 1.1,
				offerDesc: `来自一位专门训练 ${womenU} 以成为奶牛的奴隶训练师，通过使用激进的荷尔蒙和药物治疗来使她们的乳房膨胀。`,
				get requirements() { return (slave.boobs > 1000 && slave.boobsImplant === 0 && slave.lactation === 0); },
				percentOdds: 60,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`后来 ${slave.slaveName} 被发现装进了一船牛的货箱中，正离开弧形建筑。${He} 因 ${he} 体内注入的药物而显得相当不适，而 ${his} 现在膨胀的乳房上布满了难看的妊娠纹。`);
					for (const s of getSlaves().values()) {
						if (s.lactation === 0) {
							s.trust -= 2;
							slaveImpact = 1;
						}
					}
					if (slaveImpact === 1) {
						r.push(`即使是你那些通常喜欢乳房扩张的奴隶，也会被<span class="trust dec">感到厌恶和害怕</span>，担心如果被卖给同一家公司，他们会被当作制药混合机来对待。只有你的奶牛对泌乳已经习以为常，几乎不受影响。`);
					}
					return r;
				}
			}],
			["clipping trainer", {
				cost: 1.1,
				offerDesc: `来自一名专门将不完美的半男性女性化的奴隶训练师；睾丸切除始终是他们的第一步。`,
				get requirements() { return (!FutureSocieties.isActive('FSGenderFundamentalist') && slave.balls > 0 && slave.boobs < 500); },
				percentOdds: 60,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`${slave.slaveName} 在接下来的几周内经常出现在公众场合，因为 ${he} 正在接受训练以改善 ${his} 的女性举止。随着时间的推移，${He} 显得越来越女性化，因为切除 ${his} 睾丸后的荷尔蒙影响逐渐显现。`);
					for (const s of getSlaves().values()) {
						if (s.balls > 0) {
							s.trust -= 2;
							slaveImpact = 1;
						}
					}
					if (slaveImpact === 1) {
						r.push(`你那些仍保留睾丸的奴隶<span class="trust dec">害怕</span>惹你不快，因为他们知道在公开市场上被阉割是很有可能的事。`);
					}
					return r;
				}
			}],
			["reassignment trainer", {
				cost: 1.1,
				offerDesc: `来自一名奴隶训练师，专门将达不到该理想标准但仍有潜力的原料培养成合格的奴隶女性。`,
				get requirements() { return (!FutureSocieties.isActive('FSGenderRadicalist') && slave.dick > 0 && cost > 10000); },
				percentOdds: 60,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`${slave.slaveName}在手术数周后再次出现。${He}几乎难以辨认，现在拥有了一个可用的阴道，而${he}显然对此感到不确定。${His}原本的状态几乎无法辨认。`);
					for (const s of getSlaves().values()) {
						if (s.dick > 0) {
							s.trust -= 2;
							slaveImpact = 1;
						}
					}
					if (slaveImpact === 1) {
						r.push(`你那些女性化程度较低的奴隶<span class="trust dec">害怕受到类似对待；</span>即使那些渴望成为更好奴隶女孩的人，也震惊于手术改造之迅速和彻底。`);
					}
					return r;
				}
			}],
			["pastoralist arcology", {
				cost: 1.25,
				offerDesc: `来自一位致力于自给自足式奴隶畜牧业的生态建筑同行主。他对${his}的产奶量惊叹不已。`,
				get requirements() { return (slave.boobs - slave.boobsImplant > 2000 && slave.lactation > 1); },
				percentOdds: 70,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`${slave.slaveName}接受了种畜评定，随后被送走，作为头等奖赏母牛去顶替${his}的位置。`);
					for (const s of getSlaves().values()) {
						if (s.lactation === 0) {
							if (s.devotion <= 20) {
								s.trust -= 2;
								slaveImpact = 1;
							}
						}
					}
					if (slaveImpact === 1) {
						r.push(`已经泌乳的奴隶知道${his}的角色是一个相对容易且体面的职位，而你顺从的奴隶们无论怎样都接受它。然而，其他人则<span class="trust dec">害怕被转化为牲畜</span>，这一点是显而易见的。`);
					}
					return r;
				}
			}],
			["egyptian revivalist arcology", {
				cost: 1.25,
				offerDesc: `来自另一位正在建造古埃及仿造建筑的生态建筑所有者。他正想购买聪明且有教养、愿意传授技能的奴隶。`,
				get requirements() { return (slave.devotion > 50 && (slave.intelligence + slave.intelligenceImplant > 50) && slave.intelligenceImplant >= 30); },
				percentOdds: 70,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`${slave.slaveName} 前往 ${his} 新家的旅程在你看来体面甚至喜庆。采购代理郑重地告知 ${He}，许多奴隶正等着接受 ${his} 的博学指导。`);
					for (const s of getSlaves().values()) {
						if (s.intelligence + s.intelligenceImplant < -50) {
							s.devotion -= 2;
							slaveImpact = 1;
						}
					}
					if (slaveImpact === 1) {
						r.push(`你的大多数奴隶都暗自羡慕${his}的好运。不过最愚蠢的那些往往憎恨智力上优于自己的人，而<span class="devotion dec">则积极怨恨</span>，因为${his}对他们的优势竟如此明显。`);
					}
					return r;
				}
			}],
			["aztec revivalist arcology", {
				cost: 1.25,
				offerDesc: `来自另一位正在复刻大阿兹特克帝国的生态建筑拥有者。他正寻求自愿、强壮且随时能战斗的奴隶，以壮大他的帝国。`,
				get requirements() { return (slave.skill.combat > 60 && slave.health.condition > 40 && slave.muscles > 25); },
				percentOdds: 70,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`${slave.slaveName} 在失去一场军事战斗后被转移。虽然 ${his} 仍会保持坚强，但当 ${he} 看到城市中流淌的鲜血时，${he} 的 <span class="trust dec">filled with fear</span> 会充满恐惧。`);
					for (const s of getSlaves().values()) {
						if (s.skill.combat > 30) {
							s.trust -= 2;
							slaveImpact = 1;
						}
					}
					if (slaveImpact === 1) {
						r.push(`${His} 的服从意愿将受到考验。如果 ${he} 不执行命令，${His} 的生命将被剥夺，这是一种许多其他人 <span class="trust dec">fear might befall them,</span> 可能会遭遇的可怕命运。`);
					}
					return r;
				}
			}],
			["roman revivalist arcology", {
				cost: 1.25,
				offerDesc: `来自一位正在建造古典罗马仿制品的生态建筑所有者。他正在市场上寻找具有基本战斗技能的奴隶，以参加现代角斗比赛。`,
				get requirements() { return (slave.skill.combat > 60 && slave.health.condition > 40 && slave.muscles > 5); },
				percentOdds: 70,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`${slave.slaveName}被运送至一座新生态建筑，并且在文化上跨越了数个世纪。${His}的武艺广为人知，因此${his}即将作为女角斗士的角色很容易被推断出来。`);
					for (const s of getSlaves().values()) {
						if (s.skill.combat > 30) {
							s.trust -= 2;
							slaveImpact = 1;
						}
					}
					if (slaveImpact === 1) {
						r.push(`在一个喜欢致命战斗的弧形建筑中，角斗士的预期寿命是惩罚性地低。你其他有战斗技能的奴隶<span class="trust dec">担心他们会跟随${him}</span>一起走向沙地。`);
					}
					return r;
				}
			}],
			["neoimperialist arcology", {
				cost: 1.25,
				offerDesc: `来自一位自封为新贵族的生态建筑拥有者，他正在寻找健康、聪慧且体格健壮的奴隶，以建立一座配得上真正国王的显赫后宫。`,
				get requirements() { return (slave.health.condition > 40 && (slave.intelligence + slave.intelligenceImplant > 20) && slave.muscles > 5); },
				percentOdds: 70,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`${slave.slaveName} 在你完成交易后不久，就被一艘昂贵而花哨的穿梭机带走了。${He} 从此过上了奢华的生活；下次你见到 ${him} 时，${he} 的穿着打扮更像一位妃嫔，而非普通奴隶。`);
					for (const s of getSlaves().values()) {
						if (s.intelligence + s.intelligenceImplant > 50) {
							s.devotion -= 2;
							slaveImpact = 1;
						}
					}
					if (slaveImpact === 1) {
						r.push(`你的大多数奴隶只是嫉妒${his}新家的财富和奢华，但更聪明的仆人<span class="devotion dec">不寒而栗</span>，因为他们明白这种腐化堕落是以对某个被捧上台的自大狂谄媚服从为代价换来的。`);
					}
					return r;
				}
			}],
			["chattel religionist arcology", {
				cost: 1.25,
				offerDesc: `来自一位有着有趣宗教信仰的同僚生态建筑所有者，他的信仰要求必须向公众提供美丽的奴隶。由于${slave.slaveName}漂亮且没有被过度使用，他认为有责任买下${him}，并让${him}成为圣妓。`,
				get requirements() { return (slave.face > 10 && slave.counter.anal < 100); },
				percentOdds: 70,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`${slave.slaveName}对${his}即将开始的宗教生活感到恐惧；也许${he}听说了那段新经文：‘凡成年女子，除非每天行房的次数不少于她距离四十岁还差的年数，否则不算圣洁。’`);
					for (const s of getSlaves().values()) {
						if (s.counter.anal < 200) {
							s.trust -= 2;
							slaveImpact = 1;
						}
					}
					if (slaveImpact === 1) {
						r.push(`你的性经验丰富的奴隶已经对工业式性爱习以为常，因此 ${his} 的命运不会影响到他们，但你的更天真的奴隶 <span class="trust dec"> 担心被要求以 </span> 这样的速度进行性交。`);
					}
					return r;
				}
			}],
			["physical idealist arcology", {
				cost: 1.25,
				offerDesc: `来自一位热衷于肌肉女性的生态建筑同行业主。他似乎觉得 ${slave.slaveName} 尚未达到 ${his} 的真正潜力，并想亲自尝试改善 ${his} 的体格。`,
				get requirements() { return (slave.muscles > 5 && slave.muscles <= 95 && slave.health.condition > 60); },
				percentOdds: 70,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`关于${slave.slaveName}正前往的生态城的传闻已在奴隶间流传。大多数聪明的奴隶认为，锻炼生活相对无害。`);
					for (const s of getSlaves().values()) {
						if (s.weight > 10) {
							if (s.intelligence + s.intelligenceImplant < -15) {
								s.trust -= 2;
								slaveImpact = 1;
							}
						}
					}
					if (slaveImpact === 1) {
						r.push(`然而，你更愚蠢的奴隶认为严格节食和惩罚性锻炼的生活是令人望而生畏的，并且充满了<span class="trust dec">轻微的恐惧</span>，他们也会被要求挨饿和流汗。`);
					}
					return r;
				}
			}],
			["hedonistic decadence arcology", {
				cost: 1.25,
				offerDesc: `来自一位钟爱丰满女士的生态城同行。他似乎觉得${slave.slaveName}还能承受相当多的体重，并想亲自试着把${him}喂胖。`,
				get requirements() { return (slave.weight > 30 && slave.weight <= 95 && slave.health.condition > 60); },
				percentOdds: 70,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`${slave.slaveName}被带走，加入挤满${his}新主人卧室的那一团丰满、娇生惯养、颤抖不已的女士之中。`);
					for (const s of getSlaves().values()) {
						if (s.behavioralFlaw === "gluttonous") {
							s.devotion -= 2;
							slaveImpact = 1;
						}
					}
					if (slaveImpact === 1) {
						r.push(`你那些更贪吃的奴隶<span class="devotion dec">深深嫉妒</span>${slave.slaveName}持续不断的喂食和过度增重。`);
					}
					return r;
				}
			}],
			["stuffer chef", {
				cost: 1.1,
				offerDesc: `来自一位不只喜欢往火鸡里填馅的厨师。`,
				get requirements() { return (FutureSocieties.isActive('FSSlimnessEnthusiast') && slave.weight < 10 && slave.muscles < 10 && slave.belly === 0 && slave.preg < 1); },
				percentOdds: 80,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`${slave.slaveName}'s new owner is quite fond of his work and typically sends out photos of his progress. This is no exception; 你欣赏到一系列画面，其中有 ${slave.slaveName} being force-fed until ${his} stomach bulges. Day after day, you watch ${him} handle more and more food until ${his} belly is big enough to fill ${his} lap even when empty.`);
					for (const s of getSlaves().values()) {
						if (s.weight < 10) {
							s.trust -= 2;
							slaveImpact = 1;
						}
					}
					if (slaveImpact === 1) {
						r.push(`你的其他瘦弱奴隶<span class="trust dec">很恐惧</span>，害怕自己很快就会被绑在椅子上喂到快要撑爆。`);
					}
					return r;
				}
			}],
			["transformation fetishist arcology", {
				cost: 1.25,
				offerDesc: `来自一位热爱隆胸的其他弧形城市所有者。由于天然的大乳房可以支撑更大的植入物，他似乎觉得${slave.slaveName}有潜力被植入到真正巨大的尺寸，而不会造成太多的拉伸。`,
				get requirements() { return (slave.boobs > 1000 && slave.boobsImplant === 0); },
				percentOdds: 70,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`一名采购代理为${slave.slaveName}而来；他趁着流程中的空档，用永久记号笔开始在${his}身体上标出手术部位。部位有很多。`);
					for (const s of getSlaves().values()) {
						if (s.devotion <= 20) {
							s.trust -= 2;
							slaveImpact = 1;
						}
					}
					if (slaveImpact === 1) {
						r.push(`你那些未被驯服的奴隶听说${he}即将被严重切割后，<span class="trust dec">有些害怕</span>自己也会遭受类似的手术侵入。`);
					}
					return r;
				}
			}],
			["asset expansionist arcology", {
				cost: 1.25,
				offerDesc: `来自另一位从不缺乏远大梦想的生态建筑拥有者。他对${him}感兴趣主要是看中成长潜力，因为${his}的资本在如此年轻时就已经如此可观。`,
				get requirements() { return (slave.boobs > 800 && slave.boobsImplant === 0 && slave.physicalAge < 25); },
				percentOdds: 70,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`一个集装箱为${slave.slaveName}运抵；当${he}被装进去时，它麻醉了${him}，并开始向散布在${his}身体上的不少于七个部位泵入激素、治疗剂和生长促进剂。`);

					for (const s of getSlaves().values()) {
						if (s.devotion <= 20) {
							s.trust -= 2;
							slaveImpact = 1;
						}
					}
					if (slaveImpact === 1) {
						r.push(`你那些未被驯服的奴隶听说这种怪诞的药理学艺术展示后，<span class="trust dec">有些害怕</span>自己也会遭受类似的化学侵害。`);
					}
					return r;
				}
			}],
			["slimness enthusiast arcology", {
				cost: 1.25,
				offerDesc: `来自一位品味简单的生态建筑同行主。他喜欢年轻、苗条、相当单纯的奴隶。`,
				get requirements() { return (slave.boobs < 500 && slave.butt < 3 && slave.physicalAge < 25 && slave.anus < 2); },
				percentOdds: 70,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`${slave.slaveName} 被带走，加入那群尖叫着、苗条的身影，它们遍布 ${his} 新主人的生态建筑。`);
					for (const s of getSlaves().values()) {
						if (s.intelligence + s.intelligenceImplant > 50) {
							s.devotion -= 2;
							slaveImpact = 1;
						}
					}
					if (slaveImpact === 1) {
						r.push(`你的大多数奴隶几乎毫不在意，但你最聪明的奴隶 <span class="devotion dec">私下里对你默许支持</span> 一位品味令他们起疑的生态建筑所有者持怀疑态度。`);
					}
					return r;
				}
			}],
			["body purist arcology", {
				cost: 1.25,
				offerDesc: `来自另一位对植入物怀有传教士般狂热的仇恨的生态建筑所有者。他买下满是硅胶的奴隶，移除她们的植入物，重新调教，并在财力允许时转卖。`,
				get requirements() { return (slave.boobsImplant > 0 && slave.buttImplant > 0 && slave.lipsImplant > 0); },
				percentOdds: 70,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`${slave.slaveName}被运往${his}新主人的生态建筑，以取出${his}植入物并处理由此造成的损伤。`);
					for (const s of getSlaves().values()) {
						if (s.devotion <= 50) {
							if (s.boobsImplant > 1000) {
								s.devotion -= 2;
								slaveImpact = 1;
							}
						}
					}
					if (slaveImpact === 1) {
						r.push(`那些被巨大植入物所累、又不够忠诚而无法欣然承受的奴隶，<span class="devotion dec">对你有些怨恨</span>，因为你让她们背痛地留在这里。`);
					}
					return r;
				}
			}],
			["degradationist arcology", {
				cost: 1.25,
				offerDesc: `来自一位经营着令人恐惧的羞辱性社会的生态建筑所有者。他偏爱此前被善待过的奴隶；这会让她们的尖叫带有某种特别真实感。`,
				get requirements() { return (slave.trust > 20); },
				percentOdds: 70,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`关于${he}要去的地方的故事已经传到了${V.arcologies[0].name}，而${slave.slaveName}怀疑当${he}被装进一个专门设计用来让囚犯保持清醒和不舒服的货柜时，${he}的命运已经被注定。`);
					for (const s of getSlaves().values()) {
						if (s.devotion > 20) {
							s.trust -= 2;
							slaveImpact = 1;
						}
					}
					if (slaveImpact === 1) {
						r.push(`你其他忠心或只是顺从的奴隶<span class="trust dec">突然害怕</span>，她们的顺从与忠心在她们是仰赖你一时兴起的性奴隶这一事实面前根本微不足道。`);
					}
					return r;
				}
			}],
			["paternalist arcology", {
				cost: 1.25,
				offerDesc: `来自另一位生态建筑所有者，他几乎带着救世主般的使命感去教育和改善奴隶，不过有些虚伪的是，他更愿意从相当顺从的 ${girl} 开始，这通常意味着那些已经被别人驯服的奴隶。`,
				get requirements() { return (slave.intelligenceImplant < 5 && slave.devotion > 20 && slave.fetish !== Fetish.MINDBROKEN); },
				percentOdds: 70,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`${slave.slaveName}被送走，以便在${his}的新主人所能做到的最佳进度下，被培养成一名快乐、受过教育的奴隶。`);
					for (const s of getSlaves().values()) {
						if (s.devotion < -20) {
							if (s.intelligence + s.intelligenceImplant < -15) {
								s.devotion -= 2;
								slaveImpact = 1;
							}
						}
					}
					if (slaveImpact === 1) {
						r.push(`你那些未驯服、未受教育的奴隶听说此事后<span class="devotion dec">暗自怨恨，</span>不明白${he}之所以被卖给家长制生态建筑，只是因为${he}很顺从。`);
					}
					return r;
				}
			}],
			["gender fundamentalist arcology", {
				cost: 1.25,
				offerDesc: `来自另一位弧形城市的所有者，他喜欢愿意、简单、胸部丰满、臀部丰满的年轻女士。他是一个简单的人。`,
				get requirements() { return (slave.dick === 0 && slave.boobs > 800 && slave.butt > 3 && slave.devotion > 20 && (slave.intelligence + slave.intelligenceImplant < -15)); },
				percentOdds: 70,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`${slave.slaveName}被带走，加入那群没头脑、大胸的性奴隶大军，她们挤满了${his}买主拥有的生态建筑。`);
					for (const s of getSlaves().values()) {
						if (s.intelligence + s.intelligenceImplant > 50) {
							s.devotion -= 2;
							slaveImpact = 1;
						}
					}
					if (slaveImpact === 1) {
						r.push(`你的大部分财产几乎都不太在意，但你最聪明的奴隶 <span class="devotion dec"> 私下里对 ${his} 的命运感到怀疑；</span> ${he} 已经成为这个地方又一个被复制的傻瓜，而这个地方却使用并抛弃这些妓女。`);
					}
					return r;
				}
			}],
			["gender radicalist arcology", {
				cost: 1.25,
				offerDesc: `来自另一位对女性化过程有着臭名昭著的恋物癖的生态建筑拥有者。他偏爱未经雕琢的璞玉，因为打磨过程实在太有趣了。`,
				get requirements() { return (slave.dick > 0 && slave.face < -10 && slave.boobs < 400); },
				percentOdds: 70,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`${slave.slaveName} 被运走了，但 ${his} 买家如此不愿浪费时间，以至于运输箱里装有激素注射器，好让 ${him} 尽快开始强化女性化疗程。`);
					for (const s of getSlaves().values()) {
						if (s.dick > 0) {
							if (s.devotion <= 20) {
								s.trust -= 2;
								slaveImpact = 1;
							}
						}
					}
					if (slaveImpact === 1) {
						r.push(`那些保留着阴茎且尚未屈服于你意志的奴隶，<span class="trust dec">害怕这个暗示</span>：女性化是无法逃避的：不是你将他们变成娇柔的妓女，就是别人会这么做。`);
					}
					return r;
				}
			}],
			["supremacist arcology", {
				cost: 1.25,
				offerDesc: `来自一位同为人造生态城所有者的同行，他坚信${slave.race}人不应该成为奴隶。他竭尽所能投入资源来解放此类${girl}，尤其关注那些受压迫的人。`,
				get requirements() { return (slave.race !== "mixed race" && slave.devotion <= 20 && slave.trust < 20); },
				percentOdds: 70,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`${slave.slaveName} 立即脱离你的控制，获得自由，并被安置在一座给予 ${slave.race} 人一切可能优势的生态建筑中，过上优渥的生活。`);
					for (const s of getSlaves().values()) {
						if (s.devotion < 10) {
							s.devotion -= 2;
							slaveImpact = 1;
						}
					}
					if (slaveImpact === 1) {
						r.push(`所有尚未对你全心奉献的奴隶，在你允许照进${V.arcologies[0].name}的这一缕自由之光下，<span class="devotion dec">都会稍微不那么喜欢你</span>。`);
					}
					return r;
				}
			}],
			["subjugationist arcology", {
				cost: 1.25,
				offerDesc: `来自另一位生态建筑所有者，他正致力于一个培育天生无条件服从的${slave.race}人种的项目。他显然认为${him}是这个项目的好苗子。`,
				get requirements() { return (V.seePreg !== 0 && slave.race !== "mixed race" && (slave.intelligence + slave.intelligenceImplant < -50) && slave.ovaries === 1); },
				percentOdds: 70,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`${slave.slaveName}被送走去帮助培育一群${slave.race}白痴，以执行永恒的奴役。${He}不够敏锐，还不会害怕${his}作为受压迫的繁殖者即将到来的生活。`);
					for (const s of getSlaves().values()) {
						if (s.intelligence + s.intelligenceImplant > 15) {
							s.trust -= 2;
							slaveImpact = 1;
						}
					}
					if (slaveImpact === 1) {
						r.push(`在你那些足够聪明、能理解该计划含义的奴隶中，<span class="trust dec">更加惧怕所有奴隶主，尤其是你，</span>，因为你已经表明自己愿意让他们接受优生计划。`);
					}
					return r;
				}
			}],
			["cheap brothel", {
				cost: 1.1,
				offerDesc: `来自一家廉价妓院连锁，在生态建筑较低层经营特许加盟店。`,
				get requirements() { return (!FutureSocieties.isActive('FSPaternalist') && cost < 10000); },
				percentOdds: 50,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`不久后，${slave.slaveName}出现在下层生态建筑群一家下流场所外当班，机械地向路人献上${his}的洞，每当${his}上级出来查看${him}时都会畏缩一下。`);
					for (const s of getSlaves().values()) {
						if (s.assignment === Job.WHORE || s.assignment === Job.BROTHEL) {
							s.trust -= 2;
							slaveImpact = 1;
						}
					}
					if (slaveImpact === 1) {
						r.push(`你的其他奴隶妓女 <span class="trust dec"> 担心轮到她们时也会被判 </span> 遭受类似的剥削。`);
					}
					return r;
				}
			}],
			["factory farm", {
				cost: 1.1,
				offerDesc: `来自一家以榨干奴工身体每一分价值而臭名昭著的工厂化农场。`,
				get requirements() { return (!FutureSocieties.isActive('FSPaternalist') && cost < 20000 && slave.boobsImplant === 0); },
				percentOdds: 50,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`${slave.slaveName} 再也没有在公众面前出现过，但 ${his} 的结局显而易见：${he} 被锁链绑在某个 cavernous 工厂农场的挤奶架上，牛奶正从 ${his} 的身体中流出`);
					if (slave.balls > 0) {
						r.push(`胸部和一个电击刺激器放在${his}的臀部，强迫${him}射精`);
					} else if (slave.ovaries > 0) {
						r.push(`胸部和每十个月在 ${his} 腹部里一个新的婴儿`);
					} else {
						r.push(`tits.`);
					}
					for (const s of getSlaves().values()) {
						if (s.devotion <= 50) {
							s.trust -= 2;
							slaveImpact = 1;
						}
					}
					if (slaveImpact === 1) {
						r.push(`你其他奴隶<span class="trust dec">害怕自己也会落得那样的下场，</span>因为工厂农场几乎会买下任何人。只有你忠心的奴隶相信你会让他们免于这种命运。`);
					}
					return r;
				}
			}],
			["arcade", {
				cost: 1.1,
				offerDesc: `来自一家性爱游乐场，他们通过快速轮换设施里的新奴隶来维持良好的服务质量。`,
				get requirements() { return (!FutureSocieties.isActive('FSPaternalist') && cost < 5000); },
				percentOdds: 50,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`人们再也没有见过${slave.slaveName}身体的上半部分。然而，${His}的屁股却偶尔会在下层的游乐场中出现，${his}的孔洞逐渐显现出磨损，${his}的价格也逐渐下降，直到最后${he}再也没人见过。`);
					for (const s of getSlaves().values()) {
						if (s.devotion < 10) {
							s.trust -= 2;
							slaveImpact = 1;
						}
					}
					if (slaveImpact === 1) {
						r.push(`你忠心的奴隶相当确信自己能逃过这种命运，但其他所有人都<span class="trust dec">害怕落得那种下场。</span>`);
					}
					return r;
				}
			}],
			["volume breeder", {
				cost: 1.1,
				offerDesc: `来自一个高产的繁殖计划，对 ${him} 主要感兴趣的是 ${his} 健康、功能性的子宫。`,
				get requirements() { return (V.seePreg !== 0 && FutureSocieties.isActive('FSPaternalist') && cost < 10000 && slave.health.condition > 40 && slave.ovaries === 1 && isFertile(slave, true)); },
				percentOdds: 50,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`繁殖者已经有种畜，${slave.slaveName} 很快就被受孕。${He} 被关在生态建筑下层服务区的畜栏里，是一群密集的、被摧残的女人的一员，挺着孕肚。`);
					for (const s of getSlaves().values()) {
						if (s.ovaries === 1) {
							s.trust -= 2;
							slaveImpact = 1;
						}
					}
					if (slaveImpact === 1) {
						r.push(`你的其他肥沃的奴隶 <span class="trust dec"> 担心如果不能对你其他方面有所贡献，就会被当作繁殖用的奴隶 </span> 卖掉。`);
					}
					return r;
				}
			}],
			["nice brothel", {
				cost: 1.1,
				offerDesc: `来自一群在长廊外经营着一家漂亮妓院的合伙人。`,
				get requirements() { return (!FutureSocieties.isActive('FSDegradationist') && cost > 20000); },
				percentOdds: 50,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`${slave.slaveName}消失了一段时间以完善${his}的训练，但${he}再次出现在精致的妓院里，衣着高雅，优雅地与欣赏${his}身体的顾客调情。`);
					for (const s of getSlaves().values()) {
						if ((s.assignment === Job.WHORE) || (s.assignment === Job.BROTHEL)) {
							s.trust += 1;
							slaveImpact = 1;
						}
					}
					if (slaveImpact === 1) {
						r.push(`你的其他奴隶妓女<span class="trust inc">希望自己也能足够幸运</span>，在你决定卖掉她们时，能落入相对体面的处境。`);
					}
					return r;
				}
			}],
			["free range", {
				cost: 0.8,
				offerDesc: `来自一家散养农场，该农场通过大力营销其无残忍产品来支付高品质牲畜护理的高昂成本。`,
				get requirements() { return (!FutureSocieties.isActive('FSDegradationist') && cost < 50000 && slave.boobsImplant === 0 && slave.health.condition > 40); },
				percentOdds: 50,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`${slave.slaveName}在生态建筑周围很常见，因为散养奶牛在挤奶间隙可以自由活动。${He}看起来相当满足。`);
					for (const s of getSlaves().values()) {
						if ((s.assignment === Job.MILKED) || (s.assignment === Job.DAIRY)) {
							s.trust += 1;
							slaveImpact = 1;
						}
					}
					if (slaveImpact === 1) {
						r.push(`你的其他奶牛<span class="trust inc">希望自己也能足够幸运</span>，如果你决定卖掉她们，也能得到相对不错的境遇。`);
					}
					return r;
				}
			}],
			["milk aficionado", {
				cost: 1.4,
				offerDesc: `来自一位富有的牛奶爱好者，他想把 ${him} 加入自己的奶牛场。`,
				get requirements() { return (slave.milkFlavor !== "none" && slave.boobsImplant === 0 && slave.health.condition > 40); },
				percentOdds: 50,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`${slave.slaveName}在生态建筑周围很常见，因为散养奶牛在挤奶间隙可以自由活动。${He}看起来相当满足。`);
					for (const s of getSlaves().values()) {
						if (s.milkFlavor !== "none") {
							s.trust += 1;
							slaveImpact = 1;
						}
					}
					if (slaveImpact === 1) {
						r.push(`你其他产风味奶的奴隶希望，如果你决定卖掉她们，她们也能<span class="trust inc">足够幸运</span>，被某个富人的奶场收留照料。`);
					}
					return r;
				}
			}],
			["harvester", {
				cost: 1.2,
				offerDesc: `来自一家廉价获取健康原料的器官采集公司。`,
				get requirements() { return (slave.chem < 50 && slave.health.condition > 40 && cost < 5000); },
				percentOdds: 50,
				get completeSale() {
					const r = [];
					r.push(`尽管${slave.slaveName}作为移植器官来源的命运并未公布，但关于那些<span class="trust dec">对你失去价值</span>的人会遭遇什么的谣言，仍在你的奴隶中流传。`);
					for (const s of getSlaves().values()) {
						s.trust -= 2;
					}
					return r;
				}
			}],
			["fuckdoll", {
				cost: 1,
				offerDesc: `来自一家生产大型性爱器具的厂商，这些器具内含一名被药物弄得毫无反抗能力的活体囚犯。`,
				get requirements() { return (cost < 5000); },
				percentOdds: 50,
				get completeSale() {
					const r = [];
					r.push(`尽管${slave.slaveName}作为活体玩物的命运尚不明确，因为大多数${his}的身体此后将永远被厚厚的乳胶包裹，但关于那些未能对你产生价值的<span class="trust dec">人</span>会遭遇什么的传闻，在你的奴隶中流传开来。`);
					for (const s of getSlaves().values()) {
						s.trust -= 2;
					}
					return r;
				}
			}],
			["tentacle bred", {
				cost: 1.35, // but cheap slaves only
				offerDesc: `来自一位色情片导演，他对一个便宜且装有腹部植入物的奴隶感兴趣，想用于拍摄虐杀片。`,
				get requirements() { return (V.seeExtreme === 1 && cost < 5000 && slave.vagina > -1 && slave.bellyImplant > -1); },
				percentOdds: 90,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`Sometime later, a snuff film starring ${slave.slaveName} as a heroine captured, raped, and fatally bred by tentacles is released. It receives rave reviews for the scene involving ${slave.slaveName}, depicting ${his} aphrodisiac-filled body being penetrated in all ${his} holes by tentacles. Their thrusting into ${him} 不断增加，直到大团精液的凸起穿过那些填满 ${his} stretched cunt, visibly bloating ${his} 腹部。 ${He} then collapses to the ground, ${his} 肿胀的腹部随着体内孕育的触手幼体迅速膨胀 ${him}. 当它们顶着紧绷的壁面凸起时 ${his} implant-filled middle; ${he} lets out a final moan as ${his} belly ruptures, releasing ${his} "spawn" 去追猎其他女英雄。`);
					for (const s of getSlaves().values()) {
						if (canSee(s)) {
							if (s.intelligence + s.intelligenceImplant < -15) {
								s.devotion -= 4;
								slaveImpact = 1;
							}
						}
					}
					if (slaveImpact === 1) {
						r.push(`你那些不太聪明的奴隶<span class="devotion dec">深深嫉妒</span>${slave.slaveName}，完全没能理解他们看到的并非特效。`);
					}
					return r;
				},
				allowsBoomerang: false
			}],
			["reputable trader", {
				cost: 0.9,
				offerDesc: `来自一名信誉良好的奴隶贩子，他很可能会把 ${him} 运出生态建筑。`,
				get requirements() { return true; }, // yep, no gate for this one!
				percentOdds: 30,
			}],
			["mindbreak trader", {
				cost: 0.9,
				offerDesc: `来自一名奴隶贩子，他买下大量被摧垮心智的${girl}。其目的不明，而且她们再也没有出现过。`,
				get requirements() { return (slave.fetish === Fetish.MINDBROKEN); },
				percentOdds: 20,
			}],
			["concert hall", {
				cost: 1.3,
				offerDesc: `来自一个音乐会场馆，他们想要一个性奴隶来让舞台工作人员满意，但又不想担心任何可能的听力受损。`,
				get requirements() { return (slave.hears === -2); },
				percentOdds: 60,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`现在${slave.slaveName}把所有${his}的时间都花在后台，${he}几乎再也没有出现过。不过偶尔，一个乐手会把${him}带到外面，当他搬运设备时，${he}会给他手淫。`);
					for (const s of getSlaves().values()) {
						if (s.hears < 0) {
							s.trust += 1;
							slaveImpact = 1;
						}
					}
					if (slaveImpact === 1) {
						r.push(`你的有听力问题的奴隶<span class="trust inc">会从这种想法中得到些许安慰</span>：他们是因为残疾而被买下，而不是尽管有残疾。`);
					}
					return r;
				}
			}],
			["etiquette coach", {
				cost: 1.4,
				offerDesc: `来自一名奴隶训练师，专门教导低等奴隶适当的举止和礼仪。`,
				get requirements() { return (slave.sexualFlaw === "crude"); },
				percentOdds: 60,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`${slave.slaveName}的新礼仪教练会礼貌地向你汇报${his}的进展：${he}正在学习得体的仪态与吐字、餐具的正确摆位，以及如何在做出淫荡举止时避免说出粗俗的话。`);
					for (const s of getSlaves().values()) {
						if (s.sexualFlaw === "crude") {
							s.trust -= 1;
							slaveImpact = 1;
						}
					}
					if (slaveImpact === 1) {
						r.push(`你其他缺乏教养的奴隶认为，被改造成上流社会的合格成员<span class="trust dec">是比死还惨的命运。</span>`);
					}
					return r;
				}
			}],
			["sniper spotter", {
				cost: 1.45,
				offerDesc: `来自一名雇佣兵狙击手，他正在寻找一名小个子奴隶来充当观察员。`,
				get requirements() { return (hasBothEyes(slave) && canSeePerfectly(slave) && isSlim(slave)); },
				percentOdds: 65,
				get completeSale() {
					const r = [];
					let slaveImpact;
					r.push(`雇佣兵狙击手向${slave.slaveName}打了个招呼，随后两人便动身前往地球另一端的战场。“希望你对政治暗杀有敏锐的眼光，”他毫无幽默感地说道。`);
					for (const s of getSlaves().values()) {
						if (s.skill.combat <= 15) {
							s.trust -= 3;
							slaveImpact = 1;
						}
					}
					if (slaveImpact === 1) {
						r.push(`你那些缺乏战斗技能的奴隶并不嫉妒${him}，<span class="trust dec">反而似乎非常担心</span>自己可能会落得${his}的下场。`);
					}
					return r;
				}
			}],
		]);
		if (V.peacekeepers.state === 3) {
			// Evaluates slave based on peacekeepers tastes, clamped between 0 and around 1.4 (upper bound depends on tastes)
			// ordered more specific to less specific
			// peacekeepersTasteEval >= 0 - minimum requirement, slave is passable for those tastes
			// peacekeepersTasteEval >= 1 - influential requirements, slave is impressive enough to potentially change tastes
			const boolToNum = (/** @type {boolean} */ b) => !b ? 0 : 1;
			/** @type {Record<string, function(App.Entity.SlaveState): number>} */
			const peacekeepersTasteEval = {
				"连着女孩们的腹部": s => Math.clamp((s.belly-10000) / 180000, 0, 1.5),
				"lusty futanari": s => boolToNum(s.balls > 0 && s.scrotum > 0 && s.dick > 0 && s.vagina > -1 && s.devotion > 0) * Math.clamp((s.energy + s.devotion) / 150, 0, 1.2),
				"cum addicts": s => (boolToNum(s.fetish === "cumslut") * s.fetishStrength / 120) + 0.5 * boolToNum(s.sexualFlaw === "cum addict"),
				"flesh balloons": s => Math.clamp((s.belly-10000) / 10000, 0, 1.2) * Math.clamp(s.butt / 9, 0, 1.2),
				"big-breasted cows": s => boolToNum(s.lactation >= 1) * Math.clamp((s.boobs - 1200) / 1000, 0, 1.4),
				"fertile virgins": s => boolToNum(s.vagina >= 0 && s.vagina <= 1) * ((s.vagina === 0 ? 0.6 : 0) + (isFertile(s, true) ? 0.6 : 0) + (s.anus === 0 ? 0.15 : 0) - 0.2),
				"baby obsessed breeders": s => (boolToNum(s.fetish === "pregnancy") * s.fetishStrength / 120) + 0.5 * boolToNum(s.sexualFlaw === "breeder"),
				"lusty preggos": s => boolToNum(s.devotion > 0) * boolToNum(s.preg > s.pregData.normalBirth / 4) * Math.clamp((s.energy + s.devotion) / 150, 0, 1.2),
				"oppai loli": s => boolToNum(s.physicalAge < 15) * Math.clamp((15-s.visualAge) / 3, 0, 1) * Math.clamp((s.boobs - 1000) / 1000, 0, 1.4),
				"horny MILFs": s => boolToNum(s.physicalAge > 32 && s.devotion > 0) * Math.clamp((s.visualAge - 32) / 5, 0, 1) * Math.clamp((s.energy + s.devotion) / 150, 0, 1.2),
				"美丽的年轻性奴隶": s => boolToNum(s.physicalAge < 28) * Math.clamp((28-s.visualAge) / 5, 0, 1) * Math.clamp(s.face / 80, 0, 1.2) * Math.clamp(Beauty(s) / 150, 0, 1.2),
			};
			const costMult = (V.peacekeepers.attitude < 100 ? 0.8 : 1.1) * (V.peacekeepers.tastes === "" ? 0.9 : Math.clamp(0.2 + peacekeepersTasteEval[V.peacekeepers.tastes](slave), 0.9, 1.4));
			buyers.set("peacekeepers", {
				cost: costMult,
				get offerDesc() {
					let s = `来自负责${V.peacekeepers.generalName}将军部队“娱乐活动”的军官`;
					if (V.peacekeepers.tastes !== '') {
						s += ` 喜欢 ${V.peacekeepers.tastes} 的人`;
					}
					s += `.`;
					if (V.peacekeepers.attitude < 100) {
						if (costMult < 1) {
							s += `这远低于该奴隶的价值，但出价中隐含着提供对治安维护者更多影响力的条件。`;
						} else {
							s += ` 此次竞标附带着对维和部队拥有更多影响力的隐性承诺。`;
						}
					}
					return s;
				},
				get requirements() { return (V.plot && V.peacekeepers.strength >= 50); },
				percentOdds: 100,
				get completeSale() {
					const r = [];
					let tasteRating = 0;
					let tastesChanged = false;
					if (V.debugMode) {
						r.push(`按喜好评估奴隶<br>`);
						for (let tastes in peacekeepersTasteEval) {
							r.push(`${tastes}: ${peacekeepersTasteEval[tastes](slave)} ${(V.peacekeepers.tastes === tastes) ? ' (Current tastes)' : ''} <br>`);
						}
					}
					r.push(`${slave.slaveName} 被送到将军 ${V.peacekeepers.generalName} 的部队，作为军营妓女服务。几天后，采购官转发了一段 ${him} 的简短视频。`);
					cost = slaveCost(slave);
					if (V.peacekeepers.tastes !== "") { // fits existing tastes ?
						tasteRating = peacekeepersTasteEval[V.peacekeepers.tastes](slave);
					}
					if (tasteRating < Math.random()/2) { // no existing tastes or doesn't fit well - maybe expensive & fits something ?
						const influential = cost > (V.peacekeepers.tastes === "" ? random(10000, 50000) : random(25000, 100000));
						if (influential) {
							for (let newTastes in peacekeepersTasteEval) {
								tasteRating = peacekeepersTasteEval[newTastes](slave);
								if (tasteRating > 1) { // found new tastes
									V.peacekeepers.tastes = newTastes;
									tastesChanged = true;
									break;
								}
							}
							if (!tastesChanged) {
								tasteRating = 0;
							}
						}
					}
					if (tasteRating > 0) {
						switch (V.peacekeepers.tastes) { // Photo based on tastes
							case "bellies with girls attached":
								if (slave.devotion > 20) {
									r.push(`smiling`);
								} else if (!hasAnyLimbs(slave)) {
									r.push(`lying helplessly`);
									if (!canSee(slave)) {
										r.push(`unable to see what's going around ${him}`);
									}
								} else {
									r.push(`tied to a table`);
								}
								r.push(`as ${his} ${bellyAdjective(slave)} belly is used as the center of a large bukkake party. You can just barely make out the figure of someone taking ${him} from behind beyond ${his} immensity.`);
								break;
							case "lusty futanari":
								r.push(`with dicks in ${his} mouth, pussy, and ass. ${He}'全身覆满精液，而且有很多是 ${hers}.`);
								break;
							case "cum addicts":
								r.push(`on`);
								if (hasBothLegs(slave)) {
									r.push(`${his} knees,`);
								} else {
									r.push(`the ground,`);
								}
								r.push(`sucking dick. That's where ${he}'当然是在家，而那个男人一${he}'s blowing cums down ${his} 喉咙，然后退开，另一人立刻接替了他。 ${slave.slaveName} 毫不犹豫地继续大口吞含着阴茎。`);
								break;
							case "big-breasted cows":
								if (!canStand(slave)) {
									r.push(`lying helplessly`);
								} else if (slave.devotion > 20) {
									r.push(`standing obediently`);
								} else {
									r.push(`restrained on all fours`);
								}
								r.push(`在他们后方设施的一间慰安站里，一大群肌肉发达的男人和女人轮流直接吮吸 ${his} nipples as a break from using the other whores. Someone's fucking ${him} from behind.`);
								break;
							case "flesh balloons":
								if (!canStand(slave)) {
									r.push(`lying helplessly`);
								} else if (slave.devotion > 20) {
									r.push(`standing obediently`);
								} else {
									r.push(`restrained on all fours`);
								}
								r.push(`在他们后方设施的一间慰安站里，一大群肌肉发达的男人乳交 ${his} 近乎无穷的乳沟，另一小群人则用 ${his} gigantic asscheeks.`);
								break;
							case "horny MILFs":
								r.push(`在一个年轻男子身上充满活力地上下起伏，同时`);
								if (random(1, 2) === 1) {
									r.push(`a muscular young woman standing over ${him} rides ${his} 脸上。`);
								} else {
									r.push(`another one is fucking ${his} 脸上。`);
								}
								if (hasAnyArms(slave)) {
									if (!hasBothArms(slave)) {
										r.push(`${He}'s got a dick in ${his} 手，并急切地抚摸着它。`);
									} else {
										r.push(`${He}'s got dicks in ${his} 手，并急切地抚摸着它们。`);
									}
								}
								break;
							case "oppai loli":
								if (hasBothLegs(slave)) {
									r.push(`kneeling over a soldier, `);
								} else {
									r.push(`lying in a soldier's bed, `);
								}
								if (slave.devotion < 0) {
									r.push(`tears streaming down ${his} ${(slave.face >= 40)?'cute ':''}face,`);
								}
								r.push(`putting ${his} 比例上巨大的乳房可供把玩。`);
								break;
							case "beautiful young sex slaves":
								if (slave.devotion > 20) {
									r.push(`striking a come-hither pose for`);
								} else if (!hasAnyLimbs(slave)) {
									r.push(`lying helplessly, surrounded by`);
								} else {
									r.push(`tied to a table, surrounded by`);
								}
								r.push(`一大群欢呼的士兵。`);
								break;
							case "fertile virgins":
								if (slave.devotion > 20) {
									r.push(`happily taking it vaginally while teasing `);
								} else if (!hasAnyLimbs(slave)) {
									r.push(`lying helplessly, surrounded by`);
								} else {
									r.push(`tied to a table, surrounded by`);
								}
								r.push(`越来越多渴望内射的人群 ${his} still tight pussy.`);
								break;
							case "baby obsessed breeders":
								r.push(`on ${his} back, getting fucked while teasing ${his} growing baby bump. That's where ${he}'s在家，当然了，那个男人一 ${he}'s taking cums in ${his}`);
								if (slave.mpreg > 0) {
									r.push(`asspussy`);
								} else {
									r.push(`pussy`);
								}
								r.push(`然后走开，另一个立刻取代了他。 ${slave.slaveName} keeps`);
								if (hasBothLegs(slave)) {
									r.push(`spreading ${his} legs`);
								} else {
									r.push(`presenting ${himself}`);
								}
								r.push(`without hesitation.`);
								break;
							case "lusty preggos":
								r.push(`热切地在一名年轻男子身上弹动，而一名肌肉发达的年轻女子站在上方 ${him} rides ${his} 脸上。`);
								if (hasAnyArms(slave)) {
									r.push(`${He}'s got dicks in`);
									if (!hasBothArms(slave)) {
										r.push(`${his} hand,`);
									} else {
										r.push(`both of ${his} hands,`);
									}
									r.push(`并热切地抚摸着它们，鼓励它们的主人射在 ${his} rounded middle.`);
								}
								break;
							default: // placeholder if no description for taste
								r.push(`being fucked by soldiers.`);
						}
						// Note
						if (tastesChanged) { // changed tastes
							r.push(`There'附着一张便条，多余地写着${he}'s very popular. General ${V.peacekeepers.generalName}'s buyer is going to be <span class="pink">looking for more ${V.peacekeepers.tastes}</span> in the future.`);
						} else if (tasteRating >= 1) { // really liked for current tastes
							r.push(`${He}'成了最受瞩目的焦点，因为维和人员偏爱 ${V.peacekeepers.tastes}.`);
						} else { // is sufficient for current tastes
							r.push(`将军 ${V.peacekeepers.generalName}'s men prefer ${V.peacekeepers.tastes}. ${slave.slaveName} 也行，但他们似乎找不到 ${him} particularly impressive.`);
						}
					} else { // Generic raped by soldiers photo
						if (slave.devotion < -20 && V.peacekeepers.attitude > 70) { // abused if resistant and peacekeepers sufficiently indoctrinated into slaveowning
							if (!hasAnyLimbs(slave)) {
								r.push(`lying helplessly`);
							} else {
								r.push(`lying bound and gagged`);
							}
							r.push(`在营房床上，浑身是鞭痕和烧伤 ${his} body. They clearly had a great time breaking ${him} down.`);
						} else { // just used
							if (!canWalk(slave)) {
								r.push(`lying helplessly inside`);
							} else if (slave.devotion > 20) {
								if (slave.energy > 80) {
									r.push(`eagerly`);
								} else {
									r.push(`willingly`);
								}
								r.push(`offering ${himself} outside`);
							} else {
								r.push(`restrained for use inside`);
							}
							r.push(`他们一处后方设施里的慰安所，以及一张写着如下内容的便条： ${he}'s satisfactory. ${He}'s 足够但不够出色，难以产生重大影响。`);
						}
					}
					const attitudeChange = Math.clamp(tasteRating * Math.ceil(cost / 15000), 2, 15) + (tastesChanged ? 5 : 0);
					if (V.debugMode) {
						r.push(`<br>Attitude: ${V.peacekeepers.attitude} + ${attitudeChange}<br>`);
					}
					if (V.peacekeepers.attitude < 100) {
						V.peacekeepers.attitude += attitudeChange;
						V.peacekeepers.attitude = Math.min(V.peacekeepers.attitude, 100);
						if (V.peacekeepers.attitude < 100) {
							r.push(`${His} presence will influence General ${V.peacekeepers.generalName}'的军队赞成与自由城建立更紧密的关系; 身处一个由生态建筑培养的性奴隶体内，旧世界的道德习俗难以维持。`);
						} else {
							r.push(`随着 ${slave.slaveName} 被收进了他们的性奴圈里，将军 ${V.peacekeepers.generalName}'他的部队将完全接受与蓄奴的自由城市结盟的想法，而将军也不必再维持哪怕表面上的推诿。<span class="yellow">将军 ${V.peacekeepers.generalName}'的小帝国现在实际上已是附庸国，臣属于 ${V.arcologies[0].name}.</span>`);
						}
					} else { // maxed out attitude
						r.push(`将军 ${V.peacekeepers.generalName}'的小帝国继续是……的可靠附庸国 ${V.arcologies[0].name}.`);
						if (tasteRating >= 1 && attitudeChange >= 10 && !tastesChanged) {
							let peacekeepersRepWeek = V.lastWeeksRepIncome.peacekeepers;
							if (peacekeepersRepWeek < 1000) {
								r.push(`提供能如此完美迎合他们口味的昂贵奴隶 <span class="reputation inc">slightly increases your reputation</span> as a slaver.`);
								repX(Math.min(attitudeChange*20, 1000-peacekeepersRepWeek), "peacekeepers"); // + 200-300 rep. max 1000 per week
							}
							if (V.lastWeeksRepIncome.peacekeepers >= 1000) {
								r.push(`The peacekeepers are extremely satisfied with the slaves you sold them, you can't gain any more reputation from selling more this week.`);
							}
						}
					}
					return r;
				},
				allowsBoomerang: false
			});
		}
		let desc;
		if ((slave.visualAge < 20) && (slave.weight < -10) && (random(1, 100) > 80)) {
			desc = ` 来自一位喜欢年轻纤细奴隶的公民。`;
		} else if ((slave.visualAge > 40) && (slave.weight > 10) && (random(1, 100) > 80)) {
			desc = ` 来自一位喜欢奴隶成熟且富有母性的公民。`;
		} else if ((slave.dick > 3) && canAchieveErection(slave) && (random(1, 100) > 80)) {
			desc = ` 来自一位喜欢粗大阴茎的市民。`;
		} else if ((slave.dick > 3) && (slave.balls === 0) && (random(1, 100) > 80)) {
			desc = ` 来自一位市民，他喜欢在操奴隶的屁眼时，让一根又大又软的鸡巴晃来晃去。`;
		} else if ((slave.dick === 1) && (slave.balls === 0 || slave.ballType === "sterile") && (slave.anus === 3) && (random(1, 100) > 80)) {
			desc = ` 来自一位喜欢后穴裂口比他们的小软鸡巴还长的伪娘的市民。`;
		} else if ((slave.dick > 0) && (slave.boobs < 300) && (random(1, 100) > 80)) {
			desc = ` 来自一位喜欢伪娘的市民。`;
		} else if ((slave.dick > 0) && (slave.balls > 0) && (slave.boobs > 600) && (random(1, 100) > 80)) {
			desc = ` 来自一位喜欢淫荡人妖的市民。`;
		} else if ((slave.piercing.anus.weight > 1) && (slave.piercing.nipple.weight > 1) && (random(1, 100) > 80)) {
			desc = ` 来自一位显然对……着迷的市民 ${his} lewd piercings.`;
		} else if (![0, "bleached"].includes(slave.anusTat) && (slave.buttTat !== 0) && (random(1, 100) > 80)) {
			desc = ` 来自一位显然被……激起性欲的市民 ${his} slutty tattoos.`;
		} else if ((slave.boobs > 800) && (slave.areolaeShape !== "circle") && (random(1, 100) > 80)) {
			desc = ` 来自一位目不转睛盯着看的市民 ${his} unique areolae.`;
		} else if ((slave.clit > 2) && (random(1, 100) > 80)) {
			desc = ` 来自一位一边盯着奴隶巨大的阴蒂，一边不停用舌头舔嘴唇的市民。`;
		} else if ((slave.labia > 1) && (random(1, 100) > 80)) {
			desc = ` 来自一位明显对……着迷的市民 ${his} dangling labia.`;
		} else if ((slave.boobs > 2000) && (random(1, 100) > 80)) {
			desc = ` 来自一位明显有乳房膨胀癖好的市民。`;
		} else if ((slave.preg > slave.pregData.normalBirth / 2) && (slave.lactation === 1) && (random(1, 100) > 80)) {
			desc = ` 来自一位对……过分关注的市民 ${his} 怀孕的腹部和自然泌乳的乳房。`;
		} else if ((slave.ovaries === 1) && (slave.physicalAge < 25) && (random(1, 100) > 80)) {
			desc = ` 来自一位对医疗报告中以下部分格外关注的公民： ${his} fertility.`;
		} else if ((slave.butt > 6) && (random(1, 100) > 80)) {
			desc = ` 来自一位明显有臀部膨胀癖好的公民。`;
		} else if ((slave.face > 10) && (random(1, 100) > 80)) {
			desc = ` 来自一位目不转睛盯着 ${his} pretty face.`;
		} else if ((slave.skill.anal >= 100) && (random(1, 100) > 80)) {
			desc = ` 来自一位有意获得一名熟练的肛门母狗的公民。`;
		} else if ((slave.skill.vaginal >= 100) && (random(1, 100) > 80)) {
			desc = ` 来自一位有意获得一名真正擅长阴道技巧的荡妇的市民。`;
		} else if ((slave.skill.penetrative >= 100) && (random(1, 100) > 90)) {
			desc = ` 来自一位有意被一名技术娴熟的种马用鸡巴填满的市民。`;
		} else if ((slave.skill.oral >= 100) && (random(1, 100) > 80)) {
			desc = ` 来自一位有意获得一名口交技巧娴熟者的市民。`;
		} else if ((slave.health.condition > 80) && (random(1, 100) > 80)) {
			desc = ` 来自一位诡异而密切地关注 ${his} 健康状况、并忽视其他一切的市民。`;
		} else if (slave.nationality && (random(1, 100) > 80)) {
			desc = ` 来自一位对……有特殊癖好的公民 ${moreNational(slave.nationality)} ${girl}s.`;
		}
		if (desc) {
			buyers.set("generic", {
				cost: 1.15,
				offerDesc: desc,
				get requirements() { return true; },
				percentOdds: 100,
			});
		}
		return buyers;
	}
};
