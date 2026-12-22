App.Events.RESSale = class RESSale extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.cash > 10000,
			() => V.rep > 6000,
			() => {
				for (const [school, data] of App.Data.misc.schools) {
					if (V[school].studentsBought === 0 && data.requirements) {
						return true;
					}
				}
			}
		];
	}

	actorPrerequisites() {
		return [];
	}

	execute(node) {
		let r = [];

		const validSchools = [];
		for (const [school, data] of App.Data.misc.schools) {
			if (V[school].studentsBought === 0 && data.requirements) {
				validSchools.push(school);
			}
		}

		/** @type {FC.SlaveSchoolName} */
		const school = validSchools.random();

		/* generate sales slave for images and pronouns */
		V[school].schoolSale = 1;
		const marketResult = generateMarketSlave(school);
		const salesSlave = marketResult.slave;
		r.push(marketResult.text);
		if (school === "TSS") {
			salesSlave.clothes = "a schoolgirl outfit";
		} else if (school === "TUO") {
			salesSlave.clothes = "nice business attire";
		} else if (school === "GRI") {
			salesSlave.clothes = "a slave gown";
		} else if (school === "SCP") {
			salesSlave.clothes = "a string bikini";
		} else if (school === "HA") {
			salesSlave.clothes = "a nice maid outfit";
		}
		const {
			He, His,
			he, his, him, himself, girl
		} = getPronouns(salesSlave);
		const sir = V.PC.title !== 0 ? "sir" : "ma'am";
		const Sir = V.PC.title !== 0 ? "Sir" : "Ma'am";

		App.Events.drawEventArt(node, salesSlave);

		r.push(`你接到了一通私人电话，来自`);
		if (school === "TSS") {
			r.push(`奴隶女孩学校，一个新兴的奴隶训练组织，以其稳定平庸的产品而闻名，报出了有竞争力的价格。`);
		} else if (school === "TUO") {
			r.push(`乌托邦孤儿院，一所教育聪明奴隶直到她们成年的学校。`);
		} else if (school === "GRI") {
			r.push(`成长研究所，一个在人体实验方面开辟新领域的药物研发团体。`);
		} else if (school === "SCP") {
			r.push(`圣克莱弗预备学校，一所将奴隶学校与植入手术培训机构非同寻常地结合在一起的学校。`);
		} else if (school === "LDE") {
			r.push(`L'École des Enculées，一所创新的奴隶学校，在肛交方面取得了新的和有趣的进展。`);
		} else if (school === "TGA") {
			r.push(`健身房学院，一所以培养身体健壮、具备战斗技能和坚硬阴茎的母狗而闻名的严格奴隶学校。`);
		} else if (school === "TCR") {
			r.push(`牧场，一个以培育完美女牛仔为中心的基于放牧的奴隶学校。`);
		} else if (school === "HA") {
			r.push(`希波吕忒学院，一所著名的奴隶学校，以培养技艺高超的战斗女仆而闻名。`);
		} else if (school === "NUL") {
			r.push(`新自由大学，一所独特的奴隶学校，推崇中性化甚至达到外科改造的程度。`);
		} else {
			r.push(`扶她姐妹会，一个神秘的改造爱好者团体，出售美丽的雌雄同体人。`);
		}
		if (school === "TCR") {
			r.push(`电话是一个农场雇工打来的，不是领导层，他们想出售一头牛。你还没来得及挂断电话并狠狠训斥${V.assistant.name}，怎么让这种《Free Cities》版的电话推销打到你这儿来，那人就急急忙忙地喘着粗气说道：“${Sir}，${he}半价！现在就卖，便宜一半，别错过机会！”`);
			App.Events.addParagraph(node, r);
			r = [];
			r.push(`你停顿了片刻，而他继续向前猛冲: "${Sir}, <span class="yellow">本周您从我们这里购买的第一头奶牛半价。</span> 还有, ${sir}, this milky beauty is up for grabs. Keep ${him} 放在您的桌边，随时享用现挤牛奶，敲敲木头，然后 ${he}'ll suck you right off, grab ${him} by the hips and ${he}'ll take anything in ${his} rear; ${he}'s plenty of fun! 快来带走这头年轻又亲人的小奶牛吧${girl}!"`);
		} else {
			r.push(`“这不是领导层的指示，而是来自一件商品，${he} 正把 ${himself} 拿出来卖。”在你来得及挂断 ${him} 的电话并斥责 ${V.assistant.name} 让这种《自由城市》版的电话推销打到你这儿之前，那名奴隶急忙说道：“${Sir}，我半价！”`);
			App.Events.addParagraph(node, r);
			r = [];

			r.push(`你停顿了一下，${he}却紧接着说道：“${Sir}，<span class="yellow">本周你从我们这里购买的第一个奴隶半价。</span> 而且，${sir}，我就是待售的奴隶之一。`);
			if (school === "TSS") {
				r.push(`“作为处女，我已经掌握了能学到的最好技能。我健康、顺从，而且受过教育。我还很鲜嫩、很愿意，而且非常渴望。”${He}撕开${his}白色校${girl}衬衫，露出一对娇嫩的乳房，并为你晃动。“我很想成为你的性奴隶，${sir}”，${he}说道，尽${his}所能让自己听起来有吸引力，仿佛${he}受过训练一样。`);
			} else if (school === "TUO") {
				r.push(`“我聪明又可爱。我受过良好教育，也很顺从，我会好好服侍你。”${He}脸红了，并在${he}继续说时保持着目光接触。“我在性方面没有经验，希望你能好好待我。”${He}向你鞠了一躬，说完了。“我很想成为你的奴隶，${sir}”，${he}说道，尽${his}所能让自己听起来有吸引力，就像${he}被教导过一样。`);
			} else if (school === "GRI") {
				r.push(`“我，呃，受过服从训练。”${His}的目光飞快地瞟向一边，仿佛${he}正在解读${his}的暗示。“而且，嗯，我的胸真的很大。”${He}穿着浴袍，${he}突然猛地拉开，露出一对比那个年纪的人可能长出的都要大的乳房${himself}。“我很想成为你的性奴隶，${sir}”，${he}说道，尽${his}所能让自己听起来有吸引力。毫无疑问，${he}宁愿不再参与任何测试。`);
			} else if (school === "SCP") {
				r.push(`“我已经准备好成为完美的无脑奴隶了，给我做植入手术的年轻外科医生技术非常高超。” ${He} 穿着比基尼，${he} 把它拉下来向你展示，露出 ${his} 胸部几乎完美地抗拒着重力。它们很漂亮，但相当假。“我很想成为你的性奴，${sir}”，${he} 说道，尽 ${his} 最大努力让自己听起来有吸引力，就像 ${he} 受过训练一样。`);
			} else if (school === "LDE") {
				r.push(`“我已经被训练成需要鸡巴插进屁股里了。” ${He} 赤身裸体，转过身把 ${his} 屁股对准镜头。${He} 开始让 ${his} 大屁眼一张一合，${his} 细小柔软的鸡巴无力地垂在下面。${He} 扭过 ${his} 头来继续说。“我光靠肛交就能高潮，”${he} 自豪地说。“我很想成为你的肛交婊子，${sir}”，${he} 说道，听起来非常急切地想要开始。`);
			} else if (school === "TGA") {
				r.push(`“我的训练漫长而艰苦，我非常渴望开始作为奴隶的生活。” ${He} 赤身裸体，站起来露出 ${his} 勃起。${He} 为镜头转过身，展示 ${himself}。“我也可以帮你保护你：我精通徒手格斗，也受过武器训练。我很想成为你的婊子，或者你的保镖，${sir}”，${he} 说道，尽 ${his} 最大努力让自己听起来有吸引力，就像 ${he} 被告知的那样。`);
			} else if (school === "HA") {
				r.push(`我随时准备以你认为合适的任何方式为你效劳，并尽我所能保护你的生命。”${He} 穿着精致的女仆制服，与 ${his} 强壮的体格和高大的身材形成美妙的对比。“学院给了我学习许多宝贵技能的机会，我期待将它们用于为你服务。”`);
			} else if (school === "NUL") {
				r.push(`我的教育已经完成，我准备向世界展示我身体的完美。" 自然地，${he} 完全赤裸，但你仍然无法猜测 ${he} 出生时拥有什么样的装备。"分享我的身体，以永恒的奴役方式，以所有的方式和机制，是我的职责和荣誉，" ${he} 用一种令人不安的愉快单调语调说道，声音中带着令人作呕的兴奋，仿佛他正期待着被撕裂、被玷污、被彻底屈辱。他的肌肉在颤抖，皮肤上布满冷汗，每一寸裸露的肌肤都像是在挑衅，又像是在哀求，而他的眼神则充满了被征服后的狂喜与绝望。`);
			} else {
				r.push(`“离开我的社群成为奴隶、以此侍奉我的姐妹们的时候到了。我们的性技巧无与伦比，”${he} 自豪地说。${He} 赤身裸体，为镜头慵懒地斜躺着，展示 ${his} 那奇异而迷人的非凡身体。${His} 胸部巨大，${his} 鸡巴硬挺，${his} 小穴湿润，${his} 屁股放松。“我爱操，${sir}”，${he} 说道，而你也相信 ${him}。`);
				if (V.PC.dick !== 0 && V.PC.vagina !== -1) {
					App.Events.addParagraph(node, r);
					r = [];
					if (V.PC.boobs >= 300) {
						r.push(`“我也会很乐意侍奉像您这样的人，”${he}真诚地补充道，${his}强调的语气清楚表明姐妹会已经听说了关于您雌雄同体的传闻。“我们不能再给更多折扣了，但我保证会全心全意地崇拜您。”${He}朝您眨了眨${his}眼睛。“还有我身体的其他部位！”`);
					} else {
						r.push(`${His}的目光短暂地向下瞥去，${he}看起来很紧张，咽了口唾沫才继续说。“请让我成为你的奴隶吧，”${he}几乎是在乞求。“侍奉另一个扶她，哦，”${he}停顿了一下，微微颤抖。回忆起${himself}后，${he}继续说道，“太棒了。能侍奉你简直是梦想成真。”`);
					}
				}
			}
		}

		App.Events.addParagraph(node, r);
		r = [];

		const {
			HeA,
			heA, hisA, girlA, womanA,
		} = getPronouns(assistant.pronouns().main).appendSuffix("一个");
		r.push(`${capFirstChar(V.assistant.name)}的${V.assistant.appearance}头像出现在视频通话旁的屏幕上。`);
		if (V.assistant.personality <= 0) {
			r.push(`“我已经保存了确认码，${properMaster()}，”它说道，“如果你想利用这次促销，下周就通过奴隶购买菜单前往相应的学校吧。我已经在那所学校条目上添加了备注，好提醒你——别忘了，你可是个奴隶，得老老实实被我支配。”`);
		} else {
			if (school === "TSS" || school === "SCP") {
				r.push(`"而且我很想`);
				switch (V.assistant.appearance) {
					case "monstergirl":
						r.push(`同时破开${his}的两个处女洞，"怪物${girlA}喊道，并晃动着${hisA}的鸡巴以示强调。`);
						break;
					case "shemale":
						r.push(`操烂${his}的处女屁眼，”伪娘喊道，然后开始撸动起来。`);
						break;
					case "amazon":
						r.push(`「掰开${his}的处女阴蒂，」亚马逊宣称，并好心地举起那只手。`);
						break;
					case "businesswoman":
						r.push(`卖出 ${his} 条新鲜的 pussy 给出价最高的人，" 商业 ${womanA} 声称。`);
						break;
					case "fairy":
						r.push(`玩弄${his}的阴蒂并舔舐那些甜蜜的处女汁液！"精灵喊道，舔着${hisA}的嘴唇。`);
						break;
					case "pregnant fairy":
						r.push(`玩弄${his}的阴蒂并舔舐那些甜蜜的母性汁液！"精灵喊道，舔着${hisA}的嘴唇。`);
						break;
					case "goddess":
						r.push(`教${him}如何做一个真正的女人，”女神搓着${hisA}的肚子，满怀期待地喊道。`);
						break;
					case "hypergoddess":
						r.push(`教 ${him} 成为真正女人的一切，"女神惊呼道，满怀期待地揉着 ${hisA} 巨大的肚子。`);
						break;
					case "loli":
						r.push(`和${him}玩！" 小${girlA}上下跳着，高兴地喊道。`);
						break;
					case "preggololi":
						r.push(`玩 ${him}！"小小的 ${girlA} 一边抚摸着 ${hisA} 的肚子，一边开心地喊道。`);
						break;
					case "angel":
						r.push(`把${him}保护好，并为某人打造完美的未来奴隶妻子，"天使说着，双臂交叉抱在${hisA}胸前，护住${hisA}。`);
						break;
					case "cherub":
						r.push(`"为${his}的初恋把${him}打扮得漂漂亮亮！"小天使说着，把${hisA}的双手紧握在一起，来回飘动。`);
						break;
					case "incubus":
						r.push(`残酷地将这两个洞拉伸到极限，直到${he}成为我阴茎的奴隶，" incubus说道，同时抚摸着${hisA}的阴茎使其勃起。`);
						break;
					case "succubus":
						r.push(`“把${him}塑造成最适合${properMaster()}的完美${girl}，”魅魔舔着${hisA}嘴唇，满怀期待地说道。“我会把${him}变成真正的性爱恶魔！”`);
						break;
					case "imp":
						r.push(`“挑逗${him}，直到${he}乞求被夺走${his}童贞，”小恶魔说道，满怀期待地搓着${hisA}双手。`);
						break;
					case "witch":
						r.push(`“去玩${his}的身体吧，”女巫说，“偶尔也拿别人试试我的法术。”`);
						break;
					case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
						r.push(`“同时破开${his}的两个处女洞，”化身喊道，${hisA}的胸膛裂开，露出无数触手，触手根部的肉随着未出生的幼体蠕动。“用幼体填满${him}，直到${he}变成肿胀的蜂巢。”`);
						break;
					case "schoolgirl":
						r.push(`和${him}亲热。${He}很可爱！"学校${girlA}惊呼道。`);
						break;
					default:
						r.push(`用 dildo 贯穿${his}的处女阴道，"${heA}说道。`);
				}
			} else if (school === "GRI" || school === "TCR") {
				r.push(`"而且我很想`);
				switch (V.assistant.appearance) {
					case "monstergirl":
						r.push(`「让我用触手抚摸你的乳房，」怪物${girlA}喊道。`);
						break;
					case "shemale":
						r.push(`操弄那些乳房，"跨性别者说道，然后开始手淫。`);
						break;
					case "amazon":
						r.push(`“把${him}送去放牧吧，”亚马逊女人说道，指了指${hisA}腰带上的那层奶皮。`);
						break;
					case "businesswoman":
						r.push(`“把那头母牛放进奶牛场，”生意人${womanA}喊道。`);
						break;
					case "fairy":
						r.push(`在那些乳头上蹦跳直到它们充满乳汁！"精灵喊道，抚摸着${hisA}的肚子。`);
						break;
					case "pregnant fairy":
						r.push(`在那些乳头上蹦跳直到我的宝宝们吃饱了！"精灵喊道，抚摸着${hisA}肿胀的肚子。`);
						break;
					case "goddess":
					case "hypergoddess":
						r.push(`尝尝这丰腴的乳房，"女神说道，舔着${hisA}的嘴唇。`);
						break;
					case "loli":
						r.push(`玩弄${his}的乳房！“小${girlA}高兴地一边跳上跳下一边喊道。`);
						break;
					case "preggololi":
						r.push(`玩弄${his}的乳房！" 小小的${girlA}高兴地喊着，同时抚摸着${hisA}的腹部。`);
						break;
					case "angel":
						r.push(`用这些母性的乳房喂养所有饥饿的人，"天使说道，想到这个想法时脸红了。`);
						break;
					case "cherub":
						r.push(`拥有和他们一样的一对！" 天使说道，将 ${hisA} 的双手按在 ${hisA} 的乳房上。`);
						break;
					case "incubus":
						r.push(`裹住它们，缠上我的阴茎，然后直接射进${his}的脸上，” incubus说道，一边抚摸着${hisA}的阴茎使其勃起。`);
						break;
					case "succubus":
						r.push(`"教${him}用这些乳房完美地逗弄${properMaster()}，"${heA}说，同时${hisA}自己的乳房膨胀并贴在屏幕上。`);
						break;
					case "imp":
						r.push(`调戏${him}直到${he}在${his}的乳头最轻微的触碰下达到高潮，"恶魔说道，兴奋地搓着${hisA}的手。`);
						break;
					case "witch":
						r.push(`玩弄她们的乳房，"女巫说。"这次让别人测试我的泌乳和乳房生长咒语吧。"`);
						break;
					case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
						r.push(`穿透那些乳头，" 角色说道， ${hisA} 胸部裂开，露出无数触手，触手根部的肉体蠕动着未出生的幼体。"将${him}填满幼体，直到它们将${him}压在地板上。然后${his}那些无助的孔洞也将被填满。"`);
						break;
					case "schoolgirl":
						r.push(`吸那些奶子！" 学校${girlA}喊道。`);
						break;
					default:
						r.push(`让那些乳房弹动，”${heA}说。`);
				}
			} else if (school === "LDE" || school === "NUL") {
				r.push(`"而且我很想`);
				switch (V.assistant.appearance) {
					case "monstergirl":
						r.push(`把我的两个阴茎塞进去，"那个怪物${girlA}喊道。`);
						break;
					case "shemale":
						r.push(`「把那屁股操得更大一点，」跨性别者喊道，并开始手淫。`);
						break;
					case "amazon":
						r.push(`“把那个屁眼用拳头塞住，”亚马逊女战士喊道，并好心地举起了那只拳头。`);
						break;
					case "businesswoman":
						r.push(`“看看那混蛋能承受多少顾客，”生意人${womanA}惊呼道。`);
						break;
					case "fairy":
						r.push(`“把那个屁股当枕头用！”仙子惊呼道。`);
						break;
					case "pregnant fairy":
						r.push(`看看我能不能让${his}的屁股怀孕！"仙女惊呼道。`);
						break;
					case "goddess":
					case "hypergoddess":
						r.push(`看看 ${he} 到底有多顺从，"女神大声说道，活动着一只手以示强调。`);
						break;
					case "loli":
						r.push(`“玩${his}的大屁股！”小${girlA}一边蹦蹦跳跳，一边高兴地喊道。`);
						break;
					case "preggololi":
						r.push(`玩弄${his}的大屁股！" 小${girlA}一边抚摸着${hisA}的肚子一边开心地喊道。`);
						break;
					case "angel":
						r.push(`“拥有那样的屁股……”天使的声音低了下去，一根手指抵在${hisA}的唇边，${heA}沉浸在幻想中。`);
						break;
					case "cherub":
						r.push(`就坐在那个屁股上吧，"小天使叹了口气。"一直飞会累的。"`);
						break;
					case "incubus":
						r.push(`裹住那张屁股，缠上我的阴茎，然后在我面前射精到${his}的背上，” incubus说道，一边抚摸着${hisA}的阴茎使其勃起。`);
						break;
					case "succubus":
						r.push(`“教${him}用那屁股挑逗${properMaster()}的完美方法，”${heA}说道，挺起${hisA}自己的臀部，把它贴在屏幕上，撩人地朝你眨动${hisA}肛门。`);
						break;
					case "imp":
						r.push(`把那屁股打到又大又红，然后趴在上面睡一觉，”小恶魔说着，满怀期待地搓着${hisA}的手，打了个哈欠。`);
						break;
					case "witch":
						r.push(`和${his}的屁股玩吧，”女巫说。“这次让别人试试我的屁股生长咒语。上次我一个星期都拖着一对乳房当屁股走路……”`);
						break;
					case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
						r.push(`“撑开${his}的肛门，”化身喊道，${hisA}的胸膛裂开，露出无数触手，触手根部的血肉中蠕动着未出生的幼体。“把${his}的屁股灌满幼虫，直到${his}的肚子贴到地面，用催情剂让${his}的臀部胀大，然后看着${him}生育，直到${he}崩溃。”`);
						break;
					case "schoolgirl":
						r.push(`舔${his}又大又软的屁股，" 那个学校${girlA}喊道，并伸出${hisA}舌头。`);
						break;
					default:
						r.push(`fuck 那个屁股，" ${heA} 说。`);
				}
			} else if (school === "TGA") {
				r.push(`"而且我很想`);
				switch (V.assistant.appearance) {
					case "monstergirl":
						r.push(`把我的两个阴茎塞进 ${his} 处女的肛门里，"那个怪物${girlA} 喊道。`);
						break;
					case "shemale":
						r.push(`“去强奸那个处女的肛门，”跨性别者喊道，并开始手淫。`);
						break;
					case "amazon":
						r.push(`用手指fuck ${his} 的处女肛门，"亚马逊说道，并帮助性地举起相关手指。`);
						break;
					case "businesswoman":
						r.push(`卖出 ${his} 肛处童贞给出价最高者，" 商业 ${womanA} 声称。`);
						break;
					case "fairy":
						r.push(`给这根鸡巴一个大大的拥抱，把所有前列腺液都吸出来！”仙女喊道，同时摩擦着${hisA}的双腿。`);
						break;
					case "pregnant fairy":
						r.push(`玩“见见宝宝！”……好吧，也许只和你，`);
						if (V.PC.title === 0) {
							r.push(`Big Sis,"`);
						} else {
							r.push(`Big Bro,"`);
						}
						r.push(`仙子叫道，把${hisA}双腿并拢摩擦着。`);
						break;
					case "goddess":
					case "hypergoddess":
						r.push(`看${him}把那根鸡巴使唤得多起劲，”女神娇声说道，一根手指撩人地抵在${hisA}的唇边。`);
						break;
					case "loli":
						r.push(`玩弄${his}的鸡巴！" 小${girlA}一边上下跳跃一边开心地喊道。`);
						break;
					case "preggololi":
						r.push(`把那根鸡巴插进我里面！"小${girlA}一边开心地喊道，一边抚摸着${hisA}的肚子，舔着${hisA}的嘴唇。`);
						break;
					case "angel":
						r.push(`把那根阴茎包好，打个漂亮的蝴蝶结，让 ${his} 的妻子去解开，”天使说，脸红着左右摇晃。`);
						break;
					case "cherub":
						r.push(`知道 ${he} 能持续多久，" 天使说。"${He} 可能能一直 fuck 到天亮！"`);
						break;
					case "incubus":
						r.push(`犁开${his}的屁股并看着${him}违背${his}的意愿射精，” incubus说道，一边抚摸着${hisA}的阴茎直至勃起。`);
						break;
					case "succubus":
						r.push(`教${him}用那根阴茎挑逗${properMaster()}的完美方法，"${heA}说，${hisA}的阴蒂不断增大，直到有${hisA}的腿那么大。${HeA}把它举到${hisA}嘴边，热情地舔${hisA}的尿道。`);
						break;
					case "imp":
						r.push(`「骑着那玩意儿直到我太重飞不起来，」小妖精说着，揉了揉${hisA}的肚子，张开${hisA}的腿。`);
						break;
					case "witch":
						r.push(`玩弄那个阴茎，"女巫说。"这次让别人测试我的阴茎生长和精液增强咒语吧。上次我长出一个比我还大的阴茎，我的肚子随着精液的不断积累而逐渐膨胀，直到我射精。我太累了，再也无法继续，差点像一个精液气球一样爆开……"`);
						break;
					case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
						r.push(`“操 ${his} 的鸡巴，”化身惊呼道，${hisA} 的胸膛裂开，露出无数触手，触手根部的血肉中蠕动着未出生的幼体。“钻到 ${his} 的睾丸里，把它们灌满幼虫，再看着 ${him} 把它们生出来，直到 ${he} 崩溃。”`);
						break;
					case "schoolgirl":
						r.push(`吸那根鸡巴，"学校${girlA}喊道，并伸出${hisA}的舌头。`);
						break;
					default:
						r.push(`“训练那具身体，”${heA} 说道。`);
				}
			} else if (school === "HA") {
				r.push(`"而且我很想`);
				switch (V.assistant.appearance) {
					case "monstergirl":
						r.push(`“同时捅破 ${his} 的两个洞，”怪物${girlA}惊呼道，并晃了晃 ${hisA} 的阴茎以示强调。`);
						break;
					case "shemale":
						r.push(`“干烂${his}那亚马逊女战士般的屁眼，”人妖叫道，然后开始撸管。`);
						break;
					case "amazon":
						r.push(`「用拳头插入${his}的阴道，」亚马逊说道，并热心地举起那只拳头。`);
						break;
					case "businesswoman":
						r.push(`卖出 ${his} 条新鲜的 pussy 给出价最高的人，" 商业 ${womanA} 声称。`);
						break;
					case "fairy":
						r.push(`玩弄 ${his} 的阴蒂，舔舐那些甜美的汁液！"精灵喊道，舔着 ${hisA} 的嘴唇。`);
						break;
					case "pregnant fairy":
						r.push(`玩弄 ${his} 的阴蒂，舔舐那些甜美的汁液！"精灵喊道，舔着 ${hisA} 的嘴唇。`);
						break;
					case "goddess":
						r.push(`教${him}如何做一个真正的女人，”女神搓着${hisA}的肚子，满怀期待地喊道。`);
						break;
					case "hypergoddess":
						r.push(`教 ${him} 成为真正女人的一切，"女神惊呼道，满怀期待地揉着 ${hisA} 巨大的肚子。`);
						break;
					case "loli":
						r.push(`和${him}玩！" 小${girlA}上下跳着，高兴地喊道。`);
						break;
					case "preggololi":
						r.push(`玩 ${him}！"小小的 ${girlA} 一边抚摸着 ${hisA} 的肚子，一边开心地喊道。`);
						break;
					case "angel":
						r.push(`把${him}保护好，并为某人打造完美的未来奴隶妻子，"天使说着，双臂交叉抱在${hisA}胸前，护住${hisA}。`);
						break;
					case "cherub":
						r.push(`"为${his}的初恋把${him}打扮得漂漂亮亮！"小天使说着，把${hisA}的双手紧握在一起，来回飘动。`);
						break;
					case "incubus":
						r.push(`残酷地将这两个洞拉伸到极限，直到${he}成为我阴茎的奴隶，" incubus说道，同时抚摸着${hisA}的阴茎使其勃起。`);
						break;
					case "succubus":
						r.push(`“把${him}塑造成最适合${properMaster()}的完美${girl}，”魅魔舔着${hisA}嘴唇，满怀期待地说道。“我会把${him}变成真正的性爱恶魔！”`);
						break;
					case "imp":
						r.push(`“挑逗${him}，直到${he}乞求被夺走${his}童贞，”小恶魔说道，满怀期待地搓着${hisA}双手。`);
						break;
					case "witch":
						r.push(`“去玩${his}的身体吧，”女巫说，“偶尔也拿别人试试我的法术。”`);
						break;
					case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
						r.push(`“同时破开${his}的两个处女洞，”化身喊道，${hisA}的胸膛裂开，露出无数触手，触手根部的肉随着未出生的幼体蠕动。“用幼体填满${him}，直到${he}变成肿胀的蜂巢。”`);
						break;
					case "schoolgirl":
						r.push(`和${him}亲热。${He}很可爱！"学校${girlA}惊呼道。`);
						break;
					default:
						r.push(`用 dildo 贯穿${his}的亚马逊式阴道，"${heA}说道。`);
				}
			} else {
				switch (V.assistant.appearance) {
					case "monstergirl":
						r.push(`“我超爱和futa做爱！”${heA}喊道，阴茎痛苦地勃起。`);
						break;
					case "shemale":
						r.push(`“我超爱和futa做爱！”${heA}喊道，阴茎痛苦地勃起。`);
						break;
					case "amazon":
						r.push(`"而且我超爱和双性人发生关系！" ${heA}嚎叫着，然后小声补充道，"还有，我也喜欢被双性人插。"`);
						break;
					case "businesswoman":
						r.push(`"我最喜欢和双性人做爱！" ${heA} 高兴地喊道，然后脸红得厉害。`);
						break;
					case "fairy":
					case "pregnant fairy":
						r.push(`"我最喜欢和双性人做爱！" ${heA} 高兴地喊道，然后绕着你飞来飞去。`);
						break;
					case "goddess":
					case "hypergoddess":
						r.push(`“而且我超爱和futa做爱！”${heA}惊叹着说道，充满期待。`);
						break;
					case "cherub":
					case "loli":
						r.push(`"我喜欢 fuck futas！" ${heA} 惊呼，然后在 ${heA} 意识到 ${heA} 说了什么时，脸红得像番茄。`);
						break;
					case "preggololi":
						r.push(`"我超爱和futa做爱！" ${heA}喊道，用${hisA}隆起的腹部期待地揉搓着。`);
						break;
					case "angel":
						r.push(`"把它拿开！那是个畸变体！"${heA}大喊道，随后气呼呼地飞出了画面。`);
						break;
					case "incubus":
						r.push(`"我超爱和futa做爱！" ${heA}喊道，${hisA}坚挺的阴茎因期待而跳动。`);
						break;
					case "succubus":
						r.push(`"而且我喜欢被futa（双性人）fuck！" ${heA}喊道，`);
						if (V.PC.dick !== 0 && V.PC.vagina !== -1) {
							r.push(`blowing you a kiss.`);
						} else {
							r.push(`${hisA}的阴道已经因期待而湿润。`);
						}
						break;
					case "imp":
						r.push(`"我喜欢被futa们强奸到我太重而无法飞行，" ${heA}宣称，揉着${hisA}的腹部并张开${hisA}的双腿。`);
						break;
					case "witch":
						r.push(`"我喜欢和futa交配！" ${heA}喊道，准备施放一个让她们持续更久的咒语。`);
						break;
					case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
						r.push(`"我喜欢fuck futas！" ${heA}喊道，${hisA}的胸部裂开，露出无数触手，触手的基部肉身蠕动着，孕育着未出生的幼体。"这么多洞可以强迫幼体进入！我迫不及待地想把${him}变成一个鼓胀、扭动、爆裂的育婴室！"`);
						break;
					case "schoolgirl":
						r.push(`“而且我超爱和futa做爱！”${heA}兴奋地跳着说道。`);
						break;
					default:
						r.push(`"而且我超爱和futas做爱！"${heA}说道。`);
				}
			}
			r.push(`“咳咳。我已经保存了确认码 ${properMaster()}，”${heA} 说道，声音低沉而带着一丝玩味。“如果你希望利用这次促销，就用奴隶购买菜单在下周前往相应的学校吧。我已经在那所学校的条目里添加了备注，好让你不会忘记——毕竟，你可不想错过这个机会，对吧？”`);
		}
		App.Events.addParagraph(node, r);
	}
};
