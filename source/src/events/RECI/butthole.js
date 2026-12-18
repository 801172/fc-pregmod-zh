// cSpell:ignore nooo

App.Events.RECIButthole = class RECIButthole extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				s => this.validSlave(s),
				s => s.assignment !== Job.QUARTER,
				s => s.devotion > 50,
				s => s.trust > 50,
				canTalk,
				canWalk,
				canSee,
				canHear,
				s => s.anus.isBetween(1, 4),
				s => s.analArea > 1,
			]
		];
	}

	validSlave(slave) {
		return V.RECheckInIDs.some((a) => (a.ID === slave.ID && a.type === "butthole"));
	}

	execute(node) {
		let [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, His, his, him, himself, girl, woman, loli
		} = getPronouns(eventSlave);
		const {title: Master, say: say} = getEnunciation(eventSlave);
		const belly = bellyAdjective(eventSlave);
		const hands = hasBothArms(eventSlave) ? "hands" : "hand";
		const skinDesc = (skinToneLevel(eventSlave.skin) < 10)
			? "pink"
			: (skinToneLevel(eventSlave.skin) < 10)
				? "dark brown"
				: "brown";

		V.RECheckInIDs.deleteWith((s) => s.ID === eventSlave.ID && s.type === "butthole");

		let artDiv = document.createElement("div"); // named container so we can replace it later
		App.Events.drawEventArt(artDiv, eventSlave, "no clothing");
		node.appendChild(artDiv);

		let t = [];
		t.push(`奴隶浴室的设计完全消除了隐私。隔板很少，而且是玻璃的。你表现得更好的奴隶早已失去了在洗澡时裸体的任何犹豫。当你经过这个区域时，你注意到`);
		t.push(contextualIntro(V.PC, eventSlave, true));
		t.push(`在浴室镜子里查看自己的${his}肛门。`);
		App.Events.addParagraph(node, t);

		t = [];
		t.push(`没有别的办法形容${he}正在做的事：那${SlaveTitle(eventSlave)}`);
		if (eventSlave.belly >= 300000) {
			t.push(`正俯身趴在${his}${belly}肚子上，${his}双脚踩在柜台上，`);
		} else if (eventSlave.height < 140) {
			t.push(`站在踏脚凳上，${his}背对着镜子，`);
		} else if (eventSlave.height < 160) {
			t.push(`让${his}背对镜子，踮起脚尖以便将${his}的肛门露出来，`);
		} else {
			t.push(`让${his}背对镜子，`);
		}
		t.push(`and ${he}'s`);
		if (eventSlave.butt > 6) {
			if (hasBothArms(eventSlave)) {
				t.push(`using both hands to`);
			} else if (hasAnyArms(eventSlave)) {
				t.push(`使用 ${his} 的手来`);
			} else if (eventSlave.belly >= 300000) {
				t.push(`letting gravity`);
			} else {
				t.push(`利用水槽的边缘来`);
			}
			t.push(`把${his}巨大的臀瓣掰开以`);
		} else if (eventSlave.butt > 3) {
			if (hasAnyArms(eventSlave)) {
				t.push(`使用 ${his} ${hands} 来`);
			} else if (eventSlave.belly >= 300000) {
				t.push(`letting gravity`);
			} else {
				t.push(`利用水槽的边缘来`);
			}
			t.push(`掰开${his}健康的臀瓣`);
		} else {
			t.push(`将 ${his} 臀部翘起，展露 ${his} 光滑的屁股，`);
		}
		t.push(`露出 ${his} 的后门。你的奴隶被训练每天检查自己，`);
		if (eventSlave.chastityAnus) {
			t.push(`包括那些被指定佩戴肛门贞洁锁的，`);
		}
		t.push(`但 ${he} 似乎着了迷。当你停下来观看时，${he} 开始攥紧又松开 ${his}`);
		if (eventSlave.anus > 2) {
			t.push(`loose`);
		} else {
			t.push(`cute`);
		}
		t.push(`hole,`);
		if ((eventSlave.analArea - eventSlave.anus) > 1) {
			t.push(`lewdly flexing`);
		} else {
			t.push(`交替紧缩与放松`);
		}
		t.push(`它周围${skinDesc}的皮肤。${He}看到这一幕，不好意思地咯咯笑着，随后完全放松下来，使${his}的后穴张开成一个`);
		if (eventSlave.anus > 2) {
			if (V.PC.dick !== 0) {
				t.push(`cock-hungry`);
			} else {
				t.push(`dildo-hungry`);
			}
		} else {
			t.push(`slight`);
		}
		t.push(`张开着。${He}用${his}的眼角余光注意到了你，并`);
		if (eventSlave.butt > 6) {
			if (eventSlave.belly >= 300000) {
				t.push(`滑回 ${his} 的脚上`);
			} else if (hasAnyArms(eventSlave)) {
				t.push(`松开${his}对${his}沉重臀部的抓握`);
			} else {
				t.push(`将${his}沉重的臀部从柜台上滑下`);
			}
			t.push(`转身迎接你，同时让`);
			if (eventSlave.belly >= 300000) {
				t.push(`${his} heavy buttocks`);
			} else {
				t.push(`them`);
			}
			t.push(`轻轻合拢，再次遮住 ${his} 的屁眼。`);
		} else if (eventSlave.butt > 3) {
			if (eventSlave.belly >= 300000) {
				t.push(`滑回 ${his} 的脚上`);
			} else if (hasAnyArms(eventSlave)) {
				t.push(`lets ${his} butt go`);
			} else {
				t.push(`将${his}的屁股从台面上滑下`);
			}
			t.push(`转身迎接你，主要把${his}的屁眼藏在镜子看不到的地方。`);
		} else {
			if (eventSlave.belly >= 300000) {
				t.push(`滑回${his}的脚上，然后`);
			}
			t.push(`转过身来迎接你，${his} 漂亮的臀部只是半遮半掩着镜中 ${his} 屁眼。`);
		}
		App.Events.addParagraph(node, t);

		t = [];
		t.push(Spoken(eventSlave, `"Hi ${Master},"`));
		t.push(`${he}愉快地${say}。`);
		t.push(Spoken(eventSlave, `“我只是注意到我的屁股变化有多大。我每天都检查，但我已经有一阵子没真正仔细看过了，你知道吗？它以前那么紧实，而现在`));
		if (eventSlave.anus > 2) {
			t.push(Spoken(eventSlave, `我有一个后部的阴道。"`));
		} else {
			t.push(Spoken(eventSlave, `显然是个垃圾地方。"`));
		}
		if (eventSlave.belly >= 300000) {
			t.push(`${He} 努力在不失去平衡的情况下，把${his}膝盖抬过${his}极度隆起的孕腹。`);
		} else {
			t.push(`${He}转身面向镜子，`);
			if (eventSlave.belly >= 10000) {
				t.push(`慢慢将一侧膝盖抬上面前的浴室台面，同时向${his}展示`);
				if (eventSlave.belly >= 10000) {
					if (eventSlave.bellyPreg >= 3000) {
						t.push(`pregnancy`);
					} else {
						t.push(`greatly bloated middle`);
					}
					t.push(`room to hang.`);
				}
			} else {
				t.push(`在它前面把一条膝盖抬到浴室台面上。`);
			}
		}
		t.push(`${He}`);
		if (eventSlave.butt > 6) {
			t.push(`绕到后面拉开一个臀部，开始明显地对${his}的肛门眨眼`);
			if (hasAnyArms(eventSlave)) {
				t.push(`you, using ${his}`);
				if (hasBothArms(eventSlave)) {
					t.push(`other`);
				}
				t.push(`hand to`);
				if (eventSlave.nipples !== "fuckable") {
					t.push(`tweak`);
				} else {
					t.push(`finger`);
				}
				t.push(`a nipple.`);
			} else {
				t.push(`you.`);
			}
		} else if (eventSlave.butt > 3) {
			t.push(`展开 ${himself} 的身体，并开始明显地对 ${his} 的肛门眨眼睛`);
			if (hasAnyArms(eventSlave)) {
				t.push(`你，使用${his} ${hands}来`);
				if (eventSlave.nipples !== "fuckable") {
					t.push(`tweak`);
				} else {
					t.push(`finger`);
				}
				t.push(`${his} nipples.`);
			} else {
				t.push(`you.`);
			}
		} else {
			t.push(`抬起${his}的臀部，再次明显地对你眨眼，指向${his}的肛门。`);
			if (hasAnyArms(eventSlave)) {
				t.push(`你，使用${his} ${hands}来`);
				if (eventSlave.nipples !== "fuckable") {
					t.push(`tweak`);
				} else {
					t.push(`finger`);
				}
				t.push(`${his} nipples.`);
			} else {
				t.push(`you.`);
			}
		}
		if (eventSlave.analArea > 3) {
			t.push(`围绕${his}实际孔的${skinDesc}的肛门区域确实吸引着目光的中心，尽管${he}使用${his}的括约肌作为诱惑，确实增强了这种效果。`);
		}
		t.push(Spoken(eventSlave, `"请, ${Master},"`));
		if (eventSlave.fetish === "buttslut") {
			t.push(`${he} 开始乞求。`);
			t.push(Spoken(eventSlave, `"我迫不及待想感受${V.PC.dick !== 0 ? 'your cock' : 'you'}在里面的感觉。"`));
		} else {
			t.push(`${he} ${say}s.`);
			t.push(Spoken(eventSlave, `"Use me."`));
		}
		App.Events.addParagraph(node, t);

		App.Events.addResponses(node, [
			(eventSlave.chastityAnus)
				? new App.Events.Result(`提醒 ${him} 注意 ${his} 的贞洁`, chaste)
				: new App.Events.Result(),
			(S.HeadGirl && eventSlave.ID !== V.HeadGirlID)
				? new App.Events.Result(`与头女生进行双重肛交`, () => DoubleTeam(S.HeadGirl))
				: new App.Events.Result(),
			(S.Concubine && eventSlave.ID !== V.ConcubineID && hasAnyLegs(S.Concubine) && hasAnyArms(S.Concubine) && S.Concubine.fetish !== Fetish.MINDBROKEN)
				? new App.Events.Result(`与你的妾室进行双重肛交`, () => DoubleTeam(S.Concubine))
				: new App.Events.Result(),
			(S.Bodyguard && eventSlave.ID !== V.BodyguardID)
				? new App.Events.Result(`与你的保镖进行双重肛交`, () => DoubleTeam(S.Bodyguard))
				: new App.Events.Result(),
			new App.Events.Result(`谈论 ${his} 的屁股`, talk),
			(eventSlave.anus < 3)
				? new App.Events.Result(`Change it some more`, assFuck)
				: new App.Events.Result(),
			new App.Events.Result(`Don't like anal`, wrongHole),
		]);

		function chaste() {
			const totalIntel = eventSlave.intelligence + eventSlave.intelligenceImplant;

			t = [];
			t.push(`你问${he}是不是忘了什么。`);
			if (totalIntel > 95) {
				t.push(Spoken(eventSlave, `"啊！原谅我，${Master}！我马上就穿上！"`));
				t.push(`${he} ${say}s，急忙扣紧${his}的肛门贞操装置，${his}脸上带着一丝恐惧。你告诉${him}没关系，${he}毕竟只是在做${his}的日常清洗。`);
			} else if (totalIntel > 15) {
				t.push(Spoken(eventSlave, `"嗯？没有……？我觉得我没忘记什么吧？"`));
				t.push(`${he}一脸困惑地说道。你追问${him}，问${he}是不是忘了规则。`);
				t.push(Spoken(eventSlave, `“啊！我不该这么随便就把屁眼献出去的！${Master}，请原谅我！我马上戴上！”`));
				t.push(`${he}大喊着，急忙系紧${his}肛门贞操带，<span class="trust dec">${his}脸上带着一丝恐惧。</span>你告诉${him}没关系，如果你想要${his}屁股，就给你，贞操见鬼去吧。${He}松了一口气。`);
				eventSlave.trust -= 2;
			} else if (totalIntel >= -15) {
				t.push(Spoken(eventSlave, `"嗯？没有……？我觉得我没忘记什么吧？"`));
				t.push(`${he}一脸困惑地说道。你追问${him}，问${he}是不是忘了规则。`);
				t.push(Spoken(eventSlave, `"我需要每天早上检查我的肛门是否有损伤、弹性以及清洁度。"`));
				t.push(`你逼视 ${him}，明确表明那不是正确的回答。`);
				t.push(Spoken(eventSlave, `"呃，${Master}，我不该把屁股献给您的，对不起……"`));
				t.push(`${he} 无力地${say}，<span class="trust dec">恐惧蔓延在 ${his} 脸上。</span>你告诉 ${him} 没关系，毕竟 ${he} 没有违反规则。不过 ${he} 最好以后多注意。`);
				eventSlave.trust -= 2;
			} else if (totalIntel >= -95) {
				t.push(Spoken(eventSlave, `"嗯？没有……？我挺确定我没忘记什么……"`));
				t.push(`${he}一脸困惑地说道。你追问${him}，问${he}是不是忘了规则。`);
				t.push(Spoken(eventSlave, `"一定要保证你的后穴每天都干干净净、漂漂亮亮的！"`));
				t.push(`你逼视${him}，明确表示那不是正确答案。${He}绞尽${his}的脑汁，拼命想弄明白${he}可能遗漏了什么。`);
				t.push(Spoken(eventSlave, `"我都把屁股献给你了，所以不可能是那个原因……"`));
				t.push(`${His} 的无知开始让你感到恼火。你清了清嗓子，指向被遗忘在水槽里的肛交禁欲器。`);
				t.push(Spoken(eventSlave, `"咦？那是我的吗？等等……哦，不……对不起 ${Master}……请原谅我……"`));
				t.push(`${he} ${say}，<span class="trust dec">泪水开始在 ${his} 眼中打转。</span>你告诉 ${him} 没关系，毕竟 ${he} 没有违反规则。不过 ${he} 最好以后多注意。还有别把 ${his} 贞操带落在水槽里，你不需要一直更换。`);
				eventSlave.trust -= 2;
			} else {
				t.push(Spoken(eventSlave, `"Um? No?"`));
				t.push(`${he}一脸困惑地说道。你追问${him}，问${he}是不是忘了规则。`);
				t.push(Spoken(eventSlave, `“看看你的屁股！”`));
				t.push(`你逼视${him}，明确表示那不是正确答案。${He}绞尽${his}的脑汁，拼命想弄明白${he}可能遗漏了什么。`);
				t.push(Spoken(eventSlave, `“你不喜欢这个姿势……？”`));
				t.push(`${His} 的无知开始让你感到恼火。你清了清嗓子，指向被遗忘在柜台上的肛交禁欲器。`);
				t.push(Spoken(eventSlave, `"咦？你想让我把那东西收起来？"`));
				t.push(`你努力冷静地解释，${he}应该穿着肛交贞洁带，而不是跪着恳求把 dick 插进${his}的屁股里。`);
				t.push(Spoken(eventSlave, `"所以玩具更好？"`));
				t.push(`你把腰带系在 ${his} 的后部，然后在失控前悄悄离开房间。`);
				t.push(Spoken(eventSlave, `"所以你之后会和我发生肛交吗？"`));
				t.push(`${he}在你身后大喊，仍然完全不知情。`);
			}

			return t;
		}

		function DoubleTeam(partner) {
			let container = document.createDocumentFragment();
			const partnerSlave = partner;
			const {He2, he2, his2, him2, himself2} = getPronouns(partnerSlave).appendSuffix('2');
			const {title: Master2} = getEnunciation(partnerSlave);

			// replace slave art
			$(artDiv).empty();
			App.Events.drawEventArt(artDiv, [eventSlave, partnerSlave], "no clothing");

			t = [];
			t.push(`你告诉 ${him} ${he} 的屁眼很不错，然后彻底地摸遍 ${him}，一只手托着 ${his} 的臀部，另一只手揉捏着乳房。${eventSlave.slaveName} 看起来`);
			if (eventSlave.fetish === "buttslut") {
				t.push(`desperately eager,`);
			} else {
				t.push(`ready and willing,`);
			}
			t.push(`并把 ${himself} 的角度调得恰到好处，但你还是轻轻拍了下 ${his} 的 ${eventSlave.skin} 屁股，然后继续，告诉 ${him} 感觉太好了，好到你想分享。${He} 的`);
			if (eventSlave.fetish === "buttslut" || eventSlave.energy > 95) {
				t.push(`如此迫不及待地想和${he}发生关系，甚至一时想不起该说什么，`);
			} else {
				t.push(`不太确定该如何回应，`);
			}
			t.push(`在${he}还没弄明白之前，${partnerSlave.slaveName}应你的召唤匆匆进来。当然，${eventSlave.slaveName}对${partnerSlave.slaveName}并不陌生，${partnerSlave.slaveName}一眼看清了状况，并`);
			if (canAchieveErection(partnerSlave)) {
				t.push(`立刻达到痛苦的坚硬勃起。`);
			} else {
				t.push(`立即因兴奋而满脸通红。`);
			}
			if (partnerSlave.weight > 160 || partnerSlave.belly >= 10000 || partnerSlave.boobs >= 50000 || partnerSlave.balls >= 50) {
				if (!canPenetrate(partnerSlave)) {
					t.push(`${partnerSlave.slaveName}在你帮助${him2}之前戴上了假阳具。`);
				} else {
					t.push(`当${he2}挣扎时，你帮助供养${partnerSlave.slaveName}`);
				}
			} else {
				t.push(`${partnerSlave.slaveName}`);
				if (!canPenetrate(partnerSlave)) {
					t.push(`dons a strap-on and`);
				}
				t.push(`clambers`);
			}
			t.push(`爬上了（建造得结实的）浴室台面。既然口水对 ${eventSlave.slaveName} 经验丰富的屁股来说已经足够充当润滑，${he2} 便意味深长地伸出手指指向`);
			if (!canPenetrate(partnerSlave)) {
				t.push(`the phallus,`);
			} else {
				t.push(`${his2} cock,`);
			}
			t.push(`然后${eventSlave.slaveName}开始热情地吮吸它，为了${his}的屁股尽量把它弄得湿润。`);
			seX(eventSlave, "oral", partnerSlave, "penetrative");
			App.Events.addParagraph(container, t);

			t = [];
			t.push(`既然 ${eventSlave.slaveName} 表现得这么好，你决定帮忙让 ${him} 做好准备，并推`);
			if (eventSlave.belly < 100000) {
				t.push(`${him} sideways so`);
				if (eventSlave.belly >= 3000) {
					t.push(`${he}被迫费力搬起${his}`);
					if (eventSlave.bellyPreg >= 3000) {
						t.push(`pregnancy`);
					} else {
						t.push(`greatly bloated middle`);
					}
					t.push(`onto the counter.`);
				} else {
					t.push(`${he}跨坐在柜台边缘。`);
				}
				t.push(`${He} 呜咽着埋进`);
				if (!canPenetrate(partnerSlave)) {
					t.push(`dildo`);
				} else {
					t.push(`dick`);
				}
				t.push(`在${his}嘴里，而${he}感受到${his}`);
				if (eventSlave.dick > 0) {
					if (eventSlave.chastityPenis === 1) {
						t.push(`chastity cage`);
					} else if (eventSlave.hormoneBalance >= 100 || eventSlave.balls === 0 || eventSlave.ballType === "sterile") {
						t.push(`soft dickclit`);
					} else if (!canAchieveErection(eventSlave)) {
						t.push(`oversized cock`);
					} else {
						t.push(`hard cock`);
					}
				} else {
					t.push(`mons`);
				}
				t.push(`擦过硬质台面，随后在你刺入${his}后穴时僵住。`);
			} else {
				if (eventSlave.bellyPreg >= 3000) {
					t.push(`the obscenely pregnant`);
				} else {
					t.push(`the obscenely swollen`);
				}
				t.push(`${girl} 来好好前后夹击 ${him}。${He} 呜咽着埋进`);
				if (!canPenetrate(partnerSlave)) {
					t.push(`dildo`);
				} else {
					t.push(`dick`);
				}
				t.push(`在${his}嘴里，而${his}的身体因你的侵入而绷紧`);
				if (V.PC.dick !== 0) {
					t.push(`cock`);
				} else {
					t.push(`strap-on`);
				}
				t.push(`stretching ${his} 肛门。`);
			}
			seX(eventSlave, "anal", V.PC, "penetrative");
			t.push(`当你判断 ${partner.slaveName} 已经足够湿润时，你朝 ${him2} 点了点头，${he2} 便牵起 ${eventSlave.slaveName} 的手，把 ${him} 拉起来，让 ${him} 坐到 ${his2} 腿上。`);
			if (partnerSlave.belly + eventSlave.belly > 5000 || partnerSlave.weight > 95 || eventSlave.weight > 95) {
				t.push(`他们俩不可能安然待在那个台面上而不伤到自己或打碎东西，所以你赶紧把他们扶下来，坐到浴室长凳上，以免这一刻被毁掉。`);
			} else if (partnerSlave.boobs > 4000 && eventSlave.boobs > 4000) {
				t.push(`她们的胸部太大了，以至于无法彼此靠近，像那样胸部相贴地接吻。${partnerSlave.slaveName} 只好对着另一个奴隶夸张地吹了一个吻，这让 ${him} 笑了。`);
			} else {
				t.push(`奴隶们开始亲热，在调整姿势准备被插入时，丝毫没有要分开嘴唇的意思。`);
			}
			t.push(`${partnerSlave.slaveName} 引导 ${his2}`);
			if (!canPenetrate(partnerSlave)) {
				t.push(`strap-on`);
			} else {
				t.push(`cock`);
			}
			t.push(`inside the`);
			if (eventSlave.fetish === "buttslut") {
				t.push(`enthusiastic`);
			} else {
				t.push(`compliant`);
			}
			t.push(`${eventSlave.slaveName}，开始骑乘它，享受着双方的`);
			if (eventSlave.prostate > 0) {
				t.push(`prostate`);
			} else {
				t.push(`anal`);
			}
			t.push(`刺激感与${his}的感觉`);
			if (eventSlave.dick > 0) {
				if (eventSlave.chastityPenis === 1) {
					t.push(`midsection`);
				} else if (eventSlave.hormoneBalance >= 100 || eventSlave.balls === 0 || eventSlave.ballType === "sterile") {
					t.push(`soft dick`);
				} else if (!canAchieveErection(eventSlave)) {
					t.push(`oversized cock`);
				} else {
					t.push(`erection`);
				}
				t.push(`被困在 ${him} 和`);
			} else {
				t.push(`pussy pressed against`);
			}
			t.push(`${partnerSlave.slaveName}.`);
			seX(eventSlave, "anal", partnerSlave, "penetrative");
			t.push(`${partnerSlave.slaveName}拍打着交配`);
			if (eventSlave.physicalAge > 30) {
				t.push(`${woman}'s`);
			} else if (eventSlave.physicalAge > 17) {
				t.push(`${girl}'s`);
			} else if (eventSlave.physicalAge > 12) {
				t.push(`teen's`);
			} else {
				t.push(`${loli}'s`);
			}
			t.push(`用臀部让 ${him} 停下，并沿着 ${his} 的屁股向上滑入一根食指，`);
			if (!canPenetrate(partnerSlave)) {
				t.push(`phallus.`);
			} else {
				t.push(`肉棒。`);
			}
			t.push(`${eventSlave.slaveName} 颤抖了一下，然后随着${partnerSlave.slaveName}把${his}的括约肌拉得更开而开始呜咽。`);
			App.Events.addParagraph(container, t);

			t = [];
			t.push(Spoken(eventSlave, `"请,"`));
			t.push(`奴隶语无伦次地哀求着，你则压上你的`);
			if (V.PC.dick !== 0) {
				t.push(`dick`);
			} else {
				t.push(`strap-on`);
			}
			t.push(`抵在 ${partnerSlave.slaveName} 的手指上。不清楚 ${he} 是在乞求你双插 ${his} 的肛门，还是乞求你不要，但不管是哪种，${partnerSlave.slaveName} 都抽出了 ${his2} 的手指，而你则把自己顶了进去。${eventSlave.slaveName} 因不适而猛地一颤，倒抽着气「哦，操——」了一声，那`);
			if (eventSlave.anus > 2) {
				t.push(`${he} 一遍又一遍地重复着`);
			} else {
				t.push(`随后伴随着些许轻微的挣扎`);
			}
			t.push(`当你开始 fuck ${him} 的时候`);
			seX(eventSlave, "anal", V.PC, "penetrative");
			seX(eventSlave, "anal", partnerSlave, "penetrative");
			if (V.PC.belly + eventSlave.belly + partnerSlave.belly >= 7500) {
				t.push(`你们三人勉强挤在一起的唯一姿势，并不太能让你们俩中的任何一个如愿以偿地猛干 ${eventSlave.slaveName}，不过你和 ${partnerSlave.slaveName} 已经尽力了。`);
			} else {
				t.push(`从 ${his2} 的角度来看，${partnerSlave.slaveName} 没法像你那样用力地撞击 ${eventSlave.slaveName}，但 ${he2} 已经尽了 ${his2} 的最大努力。`);
			}
			t.push(`当你们俩都玩够了，抽身出来，让那个筋疲力尽、被撑得合不拢的婊子瘫倒在地板上后，${partnerSlave.slaveName}朝你调皮地眨了眨眼。`);
			t.push(`<span class="devotion inc">`);
			if (canTalk(partnerSlave)) {
				t.push(Spoken(partnerSlave, `"真有趣，${Master2}！"`));
			} else {
				t.push(`${He2} 相当享受 ${himself2}`);
			}
			t.push(`</span>`);
			if (canTalk(partnerSlave)) {
				t.push(`${he2} ${say}s.`);
				t.push(Spoken(partnerSlave, `"我们把 ${him} 翻过来再来一次好吗？"`));
			} else {
				t.push(`并且很乐意再来一轮。`);
			}
			t.push(`<span class="devotion inc">`);
			t.push(Spoken(eventSlave, `"Please nooo,"`));
			t.push(`</span>`);
			t.push(`地板上传来一声低低的哀号。`);
			if (canPenetrate(V.PC)) {
				tryKnockMeUp(eventSlave, 10, 1, V.PC);
			}
			if (canPenetrate(partnerSlave)) {
				tryKnockMeUp(eventSlave, 10, 1, partnerSlave);
			}
			App.Events.addParagraph(container, t);

			eventSlave.devotion += 2;
			partnerSlave.devotion += 2;

			return container;
		}

		function talk() {
			let container = document.createDocumentFragment();
			const {heP} = getSpokenPronouns(V.PC, eventSlave).appendSuffix('P');
			t = [];

			t.push(`你走进浴室，边走边脱掉衣服。${He}盯着你走近，${his}的目光定在你的`);
			if (V.PC.boobs >= 1400) {
				t.push(`巨大的乳房在你揭示它们时，`);
			} else if (V.PC.boobs >= 1200) {
				t.push(`在你展示它们时巨大的乳房，`);
			} else if (V.PC.boobs >= 1000) {
				t.push(`当你揭示它们时，大乳房，`);
			} else if (V.PC.boobs >= 300) {
				t.push(`当你展示它们时的乳房，`);
			} else if (V.PC.belly >= 100000) {
				t.push(`随着巨大的孕肚变得明显，`);
			} else if (V.PC.belly >= 60000) {
				t.push(`巨大的孕肚变得明显可见，`);
			} else if (V.PC.belly >= 15000) {
				t.push(`随着孕肚显现的晚期妊娠，`);
			} else if (V.PC.belly >= 10000) {
				t.push(`随着明显的孕肚变得可见，`);
			} else if (V.PC.belly >= 5000) {
				t.push(`随着孕肚逐渐显怀，`);
			} else if (V.PC.belly >= 1500) {
				t.push(`圆润的腹部逐渐显现，`);
			} else {
				if (V.PC.title === 0) {
					t.push(`露出平坦的胸部，`);
				} else {
					t.push(`撕裂般的腹肌逐渐显现，`);
				}
			}
			t.push(`而${his}嘴唇微微张开。${His}的目光直到你完全脱光、露出你的`);
			if (V.PC.dick !== 0) {
				t.push(`hardening`);
				if (V.PC.vagina !== -1) {
					t.push(`dick and`);
				} else {
					t.push(`dick;`);
				}
			} else if (V.PC.vagina !== -1) {
				t.push(`flushed womanhood;`);
			}
			t.push(`${he} 无意识地舔了舔 ${his} 嘴唇。你从柜台上抓起一条毛巾，铺在浴室长凳上，然后斜靠在`);
			if (V.PC.belly < 5000) {
				t.push(`它，背靠着墙。`);
			} else {
				t.push(`it.`);
			}
			t.push(`You pat your`);
			// consider muscles and weight here
			if (V.PC.title === 1) {
				t.push(`hard`);
			} else {
				t.push(`pretty`);
			}
			t.push(`大腿，${he}急忙走过来，`);
			if (eventSlave.fetish === "buttslut" || (eventSlave.fetish === "pregnancy" && V.PC.belly >= 5000)) {
				t.push(`eagerly`);
			} else {
				t.push(`carefully`);
			}
			t.push(`将 ${his} 的腿摆过长凳，并让 ${himself} 坐进你的`);
			if (V.PC.belly >= 60000) {
				t.push(`膝上，在您的下腹前舒服地依偎着。`);
			} else {
				t.push(`膝上。`);
			}
			if (V.PC.dick !== 0) {
				t.push(`你的阴茎很容易滑入${his}的淫荡臀部。你的一只手臂`);
			} else {
				t.push(`你决定不使用 strapon，于是你将几根手指滑入${him}体内，而${he}则用手从${himself}下方伸入，来照顾你的阴道。你的另一只手臂`);
			}
			if (V.PC.belly < 5000) {
				t.push(`wraps around`);
				if (eventSlave.boobs > 4000) {
					t.push(`${him} 和 ${his} 的丰满胸部，安息在柔软的乳房组织构成的茧中。`);
				} else if (eventSlave.boobs > 800) {
					t.push(`${his}沉重的胸部，承受着它们的重量，让奴隶发出一声叹息。`);
				} else if (eventSlave.belly >= 5000) {
					if (eventSlave.bellyPreg > 3000) {
						t.push(`${his} 腰部以支撑 ${his} 的妊娠。`);
					} else if (eventSlave.bellyImplant > 3000) {
						t.push(`${his}腰部支撑${his}肚子的重量。`);
					} else {
						t.push(`${his} 腰部以稳定 ${his} 胀大的腹部。`);
					}
				} else if (eventSlave.weight > 95) {
					t.push(`${his} 腹部以更好地支撑 ${his} 的重量。`);
				} else if (eventSlave.boobs > 400) {
					t.push(`${him} 托住 ${his} 的胸部。`);
				} else {
					t.push(`以${him}支撑${his}的重量。`);
				}
			} else {
				t.push(`在你目前的状态下尽可能抓牢`);
				if (eventSlave.weight > 95) {
					t.push(`${his} love handle.`);
				} else if (eventSlave.hips > 2) {
					t.push(`${his} massive hip.`);
				} else if (eventSlave.hips >= 2) {
					t.push(`${his} wide hip.`);
				} else if (eventSlave.hips >= 1) {
					t.push(`${his} womanly hip.`);
				} else if (eventSlave.hips >= 0) {
					t.push(`${his} hip.`);
				} else if (eventSlave.hips >= -1) {
					t.push(`${his} narrow hip.`);
				} else {
					t.push(`本应是髋部的位置。`);
				}
			}
			t.push(`被这样抱着，${he}实在无法`);
			if (V.PC.dick !== 0) {
				t.push(`在你的鸡巴上弹跳，所以${he}只是扭动${his}的屁股往你身上蹭，让它坐得更深一点`);
			} else {
				t.push(`在你的手指上磨蹭`);
			}
			t.push(`并满足地叹了口气。你指示${him}详细说明${he}之前说过的话。`);
			App.Events.addParagraph(container, t);

			t = [];
			t.push(Spoken(eventSlave, `"Yes ${Master},"`));
			t.push(`${he} 自动地 ${say}s，然后停顿了一下。`);
			t.push(Spoken(eventSlave, `"嗯。我尽量不去想过去，你知道的，以前的事。"`));
			t.push(`${He}把${his}的臀部紧贴着你的`);
			if (V.PC.dick !== 0) {
				t.push(`crotch.`);
			} else {
				t.push(`hand.`);
			}
			t.push(Spoken(eventSlave, `"但我想那时候我其实没怎么想过自己的屁眼，对吧？比如，我去上厕所，然后在淋浴时洗一洗，就这样。但用液体奴隶食物后，我不——抱歉，${Master}，我在犯傻。你都知道的。"`));
			t.push(`你让${him}还是解释一下。${He}困惑了片刻，但<span class="trust inc">想起${he}可以信任你，</span>便转过身，笨拙地吻上你的`);
			if (V.PC.belly >= 5000) {
				t.push(`navel`);
			} else {
				t.push(`chin`);
			}
			t.push(`before continuing.`);
			t.push(Spoken(eventSlave, `"Well,"`));
			t.push(`${he}装出严肃的样子${say}。`);
			t.push(Spoken(eventSlave, `在这里的摩天大楼中，我们奴隶吃一种特殊的液体饮食，让我们保持健康和强壮，随时准备 fuck。而且，它会被完全吸收，所以我们的屁股总是干净整洁。这样，${Master} 可以 –"`));
			t.push(`${he} 夹紧了 ${his} 的括约肌`);
			if (V.PC.dick !== 0) {
				t.push(`在你的阴茎根部 "– 去他妈的`);
			} else {
				t.push(`抵着你侵入的手指“——玩弄`);
			}
			t.push(
				Spoken(eventSlave, `our asses –"`),
				`<i>clench</i>`,
				Spoken(eventSlave, `"– whenever –"`),
				`<i>clench</i>`,
				Spoken(eventSlave, `"– ${heP} –"`),
				`<i>clench</i>`,
				Spoken(eventSlave, `"– wants!"`),
				`${He}尖叫起来，因为你用环抱的手臂把${his}的躯干又抬高了一点，然后毫不留情地`
			);
			if (V.PC.dick !== 0) {
				t.push(`fuck`);
			} else {
				t.push(`fingerfuck`);
			}
			t.push(`${his}的屁股。在这期间你的许多其他奴隶来来往往，没人觉得你在洗手间角落猥亵${eventSlave.slaveName}的臀部有什么异常。`);
			t.push(VCheck.Anal(eventSlave, 1));
			eventSlave.trust += 4;
			App.Events.addParagraph(container, t);

			return container;
		}

		function assFuck() {
			let container = document.createDocumentFragment();

			t = [];
			t.push(`你告诉${him}，既然${he}很欣赏${his}的屁股如今的变化，那如果你把它当成它本就是的肉洞来对待，${he}也不会惊讶。你语气里的某种东西让${him}警觉起来，但${he}是个好${girl}，而且${say}的`);
			t.push(Spoken(eventSlave, `"Yes, ${Master},"`));
			t.push(`自动。你向 ${V.assistant.name} 下达为穷人添置衣物的命令`);
			if (eventSlave.physicalAge > 30) {
				t.push(`${woman},`);
			} else if (eventSlave.physicalAge > 17) {
				t.push(`${girl},`);
			} else if (eventSlave.physicalAge > 12) {
				t.push(`teen,`);
			} else {
				t.push(`${loli},`);
			}
			t.push(`并指示让${him}在${he}穿好衣服后到你的办公室报到。几分钟后，${eventSlave.slaveName}走到你的办公桌前，浑身赤裸，只戴着一个舒适地填满${his}直肠的肛塞，以及一条系在牵引绳上的结实皮质项圈。你打了个响指，指了指地面，${he}`);
			if (eventSlave.belly >= 30000) {
				t.push(`struggles`);
			} else {
				t.push(`scrambles`);
			}
			if (hasAllLimbs(eventSlave)) {
				t.push(`让${his}四肢着地`);
			} else {
				t.push(`downwards`);
			}
			t.push(`and`);
			if (hasAnyArms(eventSlave)) {
				t.push(`removes ${his} plug.`);
			} else {
				t.push(`呈上${his}的肛塞以供取出。`);
			}
			t.push(`${he} 被狠狠肛交后，你`);
			if (V.PC.dick !== 0) {
				t.push(`将插头推回去，不要让任何精液泄漏出来`);
			} else {
				t.push(`再次堵住${him}`);
			}
			t.push(`然后把牵引绳系在你的腰带上。你完全无视了自己的肛门玩具，任由${him}跪在你身旁，而你继续工作——不知为何，${he}似乎不想坐下。这一整天余下的时间里，${his}的肛门承受着你性欲的全部力量。你不操别的地方，只专注于${his}的后门，不插入${him}时就让${him}一直塞着。无聊的时候，你递给${him}一根假阳具，叫${him}自己解决${himself}。`);
			App.Events.addParagraph(container, t);

			t = [];
			t.push(`${He} 一天下来已经筋疲力尽，`);
			if (eventSlave.belly >= 10000) {
				t.push(`waddling`);
			} else {
				t.push(`walking`);
			}
			t.push(`傻乎乎地跟在你身后，被拴在你的腰带上，疲惫地想着${his}的下一次扩张什么时候才来。${He}直到${he}已经站在那儿了，才注意到你把${him}带回了镜子前。你把${his}顺从的身体推成近似${his}的姿势，就像……`);
			if (hasAnyArms(eventSlave)) {
				t.push(`早晨，让${him}取出${his}的肛塞，并`);
			} else {
				t.push(`早晨，拔出${his}的肛塞，并让${him}`);
			}
			t.push(`看着${his}的屁眼。`);
			t.push(Spoken(eventSlave, `"Yes, ${Master},"`));
			t.push(`${he} ${say}，然后服从了。`);
			if (V.PC.dick !== 0 && V.PC.balls > 0) {
				t.push(`This releases`);
				if (V.PC.balls >= 30) {
					t.push(`随着${his}的肚子缓缓瘪下，射出了多得离谱的精液。`);
				} else if (V.PC.balls >= 14) {
					t.push(`一股喷涌而出的精液。`);
				} else if (V.PC.balls >= 9) {
					t.push(`一股喷涌的精液。`);
				} else {
					t.push(`相当大一股精液。`);
				}
			}
			t.push(`${His}的肛门<span class="change positive">非常松弛，</span>一个淫荡、张开的操洞，渴望着玩具、手指和鸡巴。你把这话告诉了${him}，并问${he}是否同意。<span class="devotion inc">`);
			t.push(Spoken(eventSlave, `"Yes, ${Master},"`));
			t.push(`${he} ${say}们。</span>`);
			eventSlave.devotion += 4;
			eventSlave.anus = 3;
			t.push(VCheck.Anal(eventSlave, 2));
			App.Events.addParagraph(container, t);

			return [container];
		}

		function wrongHole() {
			t = [];
			t.push(`你明确表示，你和你一个人决定何时何地去fuck哪个洞，绝不会是${his}那个松散的肛门。`);
			t.push(Spoken(eventSlave, `"啊！对、对不起，${Master}，我做得太过了。"`));
			t.push(`<span class="devotion dec">${He}在你告辞时显得垂头丧气</span>。`);
			eventSlave.devotion -= 2;
			return t;
		}
	}
};
