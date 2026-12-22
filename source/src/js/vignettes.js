// cSpell:ignore genpuku, unthreatened, Jugendweihe, shiki, somnophiliac

/**
 * @param {FC.SlaveState} slave
 * @returns {{text: string, type: string, effect: number}}
 */
globalThis.GetVignette = function(slave) {
	/** @type {{text: string, type: string, effect: number}[]} */
	let vignettes = [];
	const arcInfo = new App.Utils.Arcology(V.arcologies[0]);

	const {he, him, his, hers, himself, boy, He} = getPronouns(slave);

	if (slave.assignment === window.Job.WHORE || slave.assignment === window.Job.BROTHEL || slave.assignment === window.Job.MADAM) {
		let seed = jsRandom(1, 10);
		switch (seed) {
			case 1:
				vignettes.push({
					text: `在 ${him} 工作中发生的最有趣的事情是 ${he} 目睹了一场关于另一个妓女的家庭纠纷，`,
					type: "rep",
					effect: 0,
				});
				break;
			case 2:
				vignettes.push({
					text: `发生在 ${him} 身上最有趣的事是 ${he} 看到一个自由的妓女最终沦为奴隶，`,
					type: "rep",
					effect: 0,
				});
				break;
			case 3:
				vignettes.push({
					text: `${him}上班时遇到的最有趣的事，是施工迫使${him}从${his}常待的位置搬走，`,
					type: "rep",
					effect: 0,
				});
				break;
			case 4:
				vignettes.push({
					text: `${him}在工作中遇到的最有趣的事，是一名顾客对${him}使用了新款改良性玩具，`,
					type: "rep",
					effect: 0,
				});
				break;
			case 5:
				vignettes.push({
					text: `${him}在工作中遇到的最有趣的事，是与一个异常变态的家庭的预约，`,
					type: "rep",
					effect: 0,
				});
				break;
			case 6:
				vignettes.push({
					text: `${him}上班时遇到的最有趣的事，是${he}看见一个男人把自己的妻子卖为奴隶，`,
					type: "rep",
					effect: 0,
				});
				break;
			case 7:
				vignettes.push({
					text: `${him}上班时遇到的最有趣的事，是${he}看见一个女人把自己的女儿们卖为奴隶，`,
					type: "rep",
					effect: 0,
				});
				break;
			case 8:
				vignettes.push({
					text: `${him}在工作中遇到的最有趣的事，是${he}看着一名市民陷入春药成瘾，`,
					type: "rep",
					effect: 0,
				});
				break;
			case 9:
				vignettes.push({
					text: `${him}上班时发生的最有趣的事，是${he}目睹了一名市民开始出现性瘾的苗头，`,
					type: "rep",
					effect: 0,
				});
				break;
			default:
				vignettes.push({
					text: `在 ${him} 的工作中，最有趣的事情是 ${he} 目睹了一位市民对他们的奴隶实施了一次残酷的公开惩罚，`,
					type: "rep",
					effect: 0,
				});
				break;
		}
		seed = jsRandom(1, 5);
		switch (seed) {
			case 1:
				vignettes.push({
					text: `一位市民通过将${his}在公众场合绑起来，靠近${slave.slaveName}工作的地方来惩罚他的奴隶。这影响了${his}当天的生意，`,
					type: "cash",
					effect: -1,
				});
				break;
			case 2:
				vignettes.push({
					text: `一名市民在 ${slave.slaveName} 工作地点附近把自己的一个奴隶分享给公众。这影响了 ${his} 当天的生意，`,
					type: "cash",
					effect: -1,
				});
				break;
			case 3:
				vignettes.push({
					text: `一家私人妓院在${slave.slaveName}工作地点附近搞促销，那天抢走了${his}的生意，`,
					type: "cash",
					effect: -1,
				});
				break;
			case 4:
				vignettes.push({
					text: `一些自由的妓女在 ${slave.slaveName} 工作的地方附近扔了一场春药街派对。这影响了 ${his} 当天的生意，`,
					type: "cash",
					effect: -1,
				});
				break;
			default:
				vignettes.push({
					text: `一名违反合同的人被用枷锁惩罚，就在 ${slave.slaveName} 工作的地方附近。这影响了 ${his} 那天的生意，`,
					type: "cash",
					effect: -1,
				});
				break;
		}
		seed = jsRandom(1, 6);
		switch (seed) {
			case 1:
				vignettes.push({
					text: `${his}的一位常客离了婚，反复来找${him}寻求安慰，`,
					type: "cash",
					effect: 1,
				});
				break;
			case 2:
				vignettes.push({
					text: `${slave.slaveName}平时工作地点附近的一家妓院生意出了问题，`,
					type: "cash",
					effect: 1,
				});
				break;
			case 3:
				vignettes.push({
					text: `一个看起来像${him}的竞争对手妓女生病了，迫使客户寻找替代品，`,
					type: "cash",
					effect: 1,
				});
				break;
			case 4:
				vignettes.push({
					text: `一位初次来到自由城市的年轻人拜访了${him}，并对${his}的外貌如此着迷，以至于连续几天都来拜访`,
					type: "cash",
					effect: 1,
				});
				break;
			case 5:
				vignettes.push({
					text: `一位在 ${him} 附近工作的街头妓女被一位暴虐的顾客狠狠殴打，不得不请假休息。竞争减少让 ${him} 获得了更多生意，`,
					type: "cash",
					effect: 1,
				});
				break;
			default:
				vignettes.push({
					text: `一批游客涌入生态建筑群的${his}区域，为${him}带来了一天的更多生意，`,
					type: "cash",
					effect: 1,
				});
				break;
		}

		if (slave.fetishKnown === 1) {
			switch (slave.fetish) {
				case "submissive":
					vignettes.push({
						text: `${he} 以${his}真诚的顺从给一位顾客留下了深刻印象，`,
						type: "rep",
						effect: 1,
					});
					vignettes.push({
						text: `${he} 失去了一位暗中希望${him}能主动一点的顾客，`,
						type: "rep",
						effect: -1,
					});
					vignettes.push({
						text: `一个过分热切的施虐顾客对${him}动了手，粗暴程度超出了像${him}这样普通的顺从者所习惯的范围，`,
						type: "health",
						effect: -1,
					});
					break;
				case "cumslut":
					vignettes.push({
						text: `${he} 深深地被 ${his} 对他们精液的渴望所打动。`,
						type: "rep",
						effect: 1,
					});
					vignettes.push({
						text: `${he} 让一位顾客感到厌恶，这位顾客直到 ${he} 展示了 ${hers} 才意识到自己对精液癖的反感程度。`,
						type: "rep",
						effect: -1,
					});
					vignettes.push({
						text: `${he} 无法控制${himself}，浪费了很多时间从其他奴隶肮脏的洞口吸吮精液,`,
						type: "cash",
						effect: -1,
					});
					break;
				case "humiliation":
					vignettes.push({
						text: `${he}赢得了一位顾客的回头生意，这位顾客直到${he}让他们尝试后，才知道自己有多喜欢公开性爱，`,
						type: "cash",
						effect: 1,
					});
					vignettes.push({
						text: `${he}让一名顾客感到恶心，这人直到与${him}尝试公开性爱才知道自己有多反感露阴，`,
						type: "rep",
						effect: -1,
					});
					break;
				case "buttslut":
					if (canDoAnal(slave)) {
						vignettes.push({
							text: `${he} 从一位顾客那里获得了回头客，这位顾客直到 ${he} 让他们尝试 ${hers} 之前，都不知道他们有多喜欢肛交。`,
							type: "cash",
							effect: 1,
						});
						vignettes.push({
							text: `${he} 让一位顾客感到厌恶，这位顾客直到 ${he} 让他们尝试与 ${his} 的屁股发生关系之前，都不知道肛交对他们有多大的吸引力。`,
							type: "rep",
							effect: -1,
						});
					}
					if (slave.butt >= 3) {
						vignettes.push({
							text: `${he}赢得了一位顾客的回头生意，这位顾客直到${he}给其跳了一场终生难忘的膝上舞，才知道自己有多喜欢大屁股，`,
							type: "cash",
							effect: 1,
						});
					}
					if (slave.behavioralFlaw === "arrogant") {
						vignettes.push({
							text: `${he}想要在肛门处进行，以至于${he}因要求肛交而惹恼了不止几个顾客，`,
							type: "rep",
							effect: -1,
						});
					}
					vignettes.push({
						text: `${he}赢得了一位欣赏美臀的市民的额外感激，即便那是禁止触碰的，`,
						type: "rep",
						effect: 1,
					});
					vignettes.push({
						text: `${he}让一名顾客感到恶心，这人直到把手放到${hers}身上才知道自己有多受不了屁股，`,
						type: "rep",
						effect: -1,
					});
					break;
				case "boobs":
					vignettes.push({
						text: `${he} 通过仅仅让客户吸吮 ${his} 的乳头就达到了高潮，给客户留下了深刻的印象，`,
						type: "rep",
						effect: 1,
					});
					vignettes.push({
						text: `${he} 让一位在尝试乳头游戏之前并未意识到自己对此不感兴趣的女性顾客感到失望，`,
						type: "rep",
						effect: -1,
					});
					if (slave.nipples === "fuckable") {
						vignettes.push({
							text: `${he}给一对顾客留下了深刻的印象，因为几乎因一系列强烈的高潮而晕厥过去，这些高潮来自于被${his}的乳头虐待。`,
							type: "cash",
							effect: 2,
						});
					}
					break;
				case "sadist":
					vignettes.push({
						text: `${he}令一位顾客印象深刻，此人把自己的奴隶带来交给${him}，借${his}的施虐癖好加以虐待，`,
						type: "rep",
						effect: 1,
					});
					vignettes.push({
						text: `一名顾客带来自己的奴隶供${him}虐待，但这一幕却令人倒胃口，`,
						type: "rep",
						effect: -1,
					});
					break;
				case "masochist":
					vignettes.push({
						text: `${he} 帮助一位顾客发现了一种新癖好，当他们不小心伤害到 ${him} 时， ${he} 会因此达到高潮，`,
						type: "rep",
						effect: 1,
					});
					vignettes.push({
						text: `${he}打扰了一位顾客，意外地通过高潮伤害了${him}，`,
						type: "rep",
						effect: -1,
					});
					vignettes.push({
						text: `一群过度狂热的顾客轮奸 ${him} 时，听到 ${him} 因受虐而性奋，变得过于激动，结果让 ${him} 酸痛受伤，`,
						type: "health",
						effect: -1,
					});
					break;
				case "dom":
					vignettes.push({
						text: `${he} 让一位女性顾客变成了${his} bitch。幸运的是，这位顾客想成为${his} bitch，并回来要了更多,`,
						type: "cash",
						effect: 1,
					});
					vignettes.push({
						text: `${he} 不小心以 ${his} 的性支配力压垮了一名顾客，`,
						type: "rep",
						effect: -1,
					});
					break;
				case "pregnancy":
					vignettes.push({
						text: `${he} 从一位顾客那里赢得了回头生意，对方原本不知道自己有多喜欢怀孕游戏，直到 ${he} 恳求他们让 ${him} 怀孕，`,
						type: "cash",
						effect: 1,
					});
					vignettes.push({
						text: `${he}让一位顾客感到恶心，这位顾客此前不知道自己有多反感怀孕玩法，直到${he}乞求他们让${him}怀上孩子，`,
						type: "rep",
						effect: -1,
					});
					break;
			}
		}
		switch (slave.behavioralFlaw) {
			case "arrogant":
				vignettes.push({
					text: `${he} 设法让一名市民觉得 ${he} 认为 ${himself} 比他们更优秀，`,
					type: "rep",
					effect: -1,
				});
				break;
			case "bitchy":
				vignettes.push({
					text: `${he} 在与 ${him} 发生关系后，对一名顾客说了令人感到被贬低的话，`,
					type: "rep",
					effect: -1,
				});
				vignettes.push({
					text: `${he}被一位顾客扇了一巴掌，因为对方对${his}的粗鲁言论感到愤怒，`,
					type: "health",
					effect: -1,
				});
				break;
			case "odd":
				vignettes.push({
					text: `${he} 用 ${his} 紧张的抽搐惹恼了一位潜在顾客，`,
					type: "cash",
					effect: -1,
				});
				break;
			case "hates men":
				vignettes.push({
					text: `${his} 对男人的厌恶在不合时宜的时候显露出来，使 ${him} 失去了一名男性顾客，`,
					type: "cash",
					effect: -1,
				});
				break;
			case "hates women":
				vignettes.push({
					text: `${his}对女性的厌恶在糟糕的时机浮现，使${him}失去了一位女顾客，`,
					type: "cash",
					effect: -1,
				});
				break;
			case "gluttonous":
				vignettes.push({
					text: `${he} 意外地在用餐时逗留过久，错过了一次客户预约，`,
					type: "cash",
					effect: -1,
				});
				break;
			case "anorexic":
				vignettes.push({
					text: `${his} 的暴食症在极其不合适的时刻发作，让一位顾客失去兴致，`,
					type: "cash",
					effect: -1,
				});
				break;
			case "devout":
				vignettes.push({
					text: `一名顾客撞见 ${him} 正一边向 ${himself} 祈祷，一边将自己插入 ${him}，顿时兴致全无，`,
					type: "cash",
					effect: -1,
				});
				vignettes.push({
					text: `${he} 试图向 ${his} 的一位顾客传讲 ${his} 的信仰，结果他气呼呼地走了，`,
					type: "cash",
					effect: -1,
				});
				break;
			case "liberated":
				vignettes.push({
					text: `${he}对一位无礼的潜在顾客毫不客气，因为${he}觉得这样才公平，`,
					type: "cash",
					effect: -1,
				});
				break;
		}
		switch (slave.sexualFlaw) {
			case "hates oral":
				vignettes.push({
					text: `${he} 在试图深喉一名顾客时呕吐起来，`,
					type: "rep",
					effect: -1,
				});
				break;
			case "hates anal":
				vignettes.push({
					text: `${he} 在一个不享受疼痛的顾客身上接受肛交时哭泣，`,
					type: "rep",
					effect: -1,
				});
				break;
			case "hates penetration":
				vignettes.push({
					text: `${he} 在与喜欢双方自愿性爱的顾客交欢并被猛烈抽插时哭泣，`,
					type: "rep",
					effect: -1,
				});
				break;
			case "shamefast":
				vignettes.push({
					text: `${he} 哭着，而一名潜在顾客上下打量着 ${him}，`,
					type: "cash",
					effect: -1,
				});
				vignettes.push({
					text: `${he} 脱衣太慢，以至于一个潜在顾客对${him}放弃了，`,
					type: "cash",
					effect: -1,
				});
				vignettes.push({
					text: `一名顾客对${he}脱衣太慢感到不耐烦，扯掉了${his}的衣服并对${him}动了粗，`,
					type: "health",
					effect: -1,
				});
				break;
			case "idealistic":
				vignettes.push({
					text: `${he}在向潜在顾客解释${his}身体的价格时哭了起来，`,
					type: "cash",
					effect: -1,
				});
				break;
			case "repressed":
				vignettes.push({
					text: `${he} 误解了一位潜在顾客的淫秽要求，令对方兴致全无，`,
					type: "cash",
					effect: -1,
				});
				break;
			case "apathetic":
				vignettes.push({
					text: `${he}未能注意到当一名顾客达到高潮时，`,
					type: "rep",
					effect: -1,
				});
				break;
			case "neglectful":
				vignettes.push({
					text: `${he} 带着一个否认癖者三次达到高潮而没有射精 ${himself}，从而赢得了他们的回头客，`,
					type: "cash",
					effect: 3,
				});
				break;
			case "cum addict":
				vignettes.push({
					text: `${he}如此专注于吸吮顾客的精液，以至于${he}成功地让他们达到多次高潮，当他们恢复了腿的感觉后，就再次光顾了这里，`,
					type: "cash",
					effect: 3,
				});
				break;
			case "anal addict":
				vignettes.push({
					text: `${he} 毫不犹豫地在 ${his} 的肛门里接受了三根阴茎，其中一个人对 ${his} 的肛交成瘾非常印象深刻，因此反复光顾。`,
					type: "cash",
					effect: 3,
				});
				break;
			case "attention whore":
				vignettes.push({
					text: `${he} 从一位喜欢在人群密集的房间中与 ${him} 交配的男人那里获得了回头客,`,
					type: "cash",
					effect: 3,
				});
				break;
			case "breast growth":
				vignettes.push({
					text: `${he} 从一位拥有巨大胸部、喜欢与 ${him} 角色扮演胸部扩张癖好的女性那里获得了回头客，`,
					type: "cash",
					effect: 3,
				});
				break;
			case "abusive":
				vignettes.push({
					text: `${he}从一名喜欢肉体虐待式性爱的男人那里获得了回头生意，不过他的睾丸一周内也只能承受这么多，`,
					type: "cash",
					effect: 2,
				});
				break;
			case "malicious":
				vignettes.push({
					text: `${he} 从一位享受被抽打和贬低的受虐女性那里获得了回头客，`,
					type: "cash",
					effect: 3,
				});
				break;
			case "self hating":
				vignettes.push({
					text: `${he}从一名施虐男子那里获得了回头生意，他非常享受${he}如此卖力地承受，`,
					type: "cash",
					effect: 3,
				});
				break;
			case "breeder":
				vignettes.push({
					text: `${he}赢得了一位怀孕癖者的回头生意，对方因${his}对怀孕的执念而欲火焚身、几近发疯，`,
					type: "cash",
					effect: 3,
				});
				break;
		}
		switch (slave.behavioralQuirk) {
			case "confident":
				vignettes.push({
					text: `${he}自信地应对一位犹豫不决的潜在顾客，成功促成了交易，`,
					type: "cash",
					effect: 1,
				});
				break;
			case "cutting":
				vignettes.push({
					text: `${he} 对一位男性顾客说了句极其尖刻的话，以至于一位女性旁观者来找 ${him} 做回头生意，`,
					type: "cash",
					effect: 1,
				});
				break;
			case "funny":
				vignettes.push({
					text: `${he} 让一群市民笑得前仰后合，其中一人后来还来找 ${him} 做回头生意，`,
					type: "cash",
					effect: 1,
				});
				break;
			case "fitness":
				vignettes.push({
					text: `${he} 参与了一场马拉松式的群交轮奸，持续时间远远超出了大多数人会昏倒的程度，`,
					type: "cash",
					effect: 1,
				});
				break;
			case "adores women":
				vignettes.push({
					text: `${he} 与一位常来的女顾客建立了私人友谊，`,
					type: "rep",
					effect: 1,
				});
				vignettes.push({
					text: `${he} 崇慕地亲吻了一位当地社交名媛的脚，后者给了 ${him} 一笔丰厚的小费，`,
					type: "cash",
					effect: 1,
				});
				break;
			case "adores men":
				vignettes.push({
					text: `${he} 与一位常来的男顾客建立了私人友谊，`,
					type: "rep",
					effect: 1,
				});
				vignettes.push({
					text: `${he} 几乎崇拜一位小有名气的名人，热情地舔舐他的阴茎，并用他的精液覆盖 ${himself} 的身体,`,
					type: "rep",
					effect: 1,
				});
				break;
			case "insecure":
				vignettes.push({
					text: `${he}成功让一位常客相信${he}在情感上依赖自己，`,
					type: "cash",
					effect: 1,
				});
				break;
			case "sinful":
				vignettes.push({
					text: `${he} 帮助一位顾客通过与友善邻居的妓女发生关系克服了宗教上的困扰,`,
					type: "rep",
					effect: 1,
				});
				break;
			case "advocate":
				vignettes.push({
					text: `${he} 成功说服了一位犹豫不决的潜在顾客，认为与妓女发生关系并无不妥，`,
					type: "cash",
					effect: 1,
				});
				vignettes.push({
					text: `${he} 成功说服了一位持怀疑态度的商人，让他相信使用奴隶的好处，`,
					type: "rep",
					effect: 1,
				});
				vignettes.push({
					text: `${his}对奴隶制优点的热情讨论说服了一名年轻女子卖身为奴，所以新主人给了你一笔介绍费，`,
					type: "cash",
					effect: 1,
				});
				break;
		}
		switch (slave.sexualQuirk) {
			case "gagfuck queen":
				vignettes.push({
					text: `${he} 从一个痴迷于塞口性交的市民那里获得了回头客生意，`,
					type: "cash",
					effect: 1,
				});
				break;
			case "painal queen":
				vignettes.push({
					text: `${he} 从一个痴迷于疼痛肛交的市民那里获得了回头客生意，`,
					type: "cash",
					effect: 1,
				});
				break;
			case "strugglefuck queen":
				vignettes.push({
					text: `${he} 从一个痴迷于挣扎性交的市民那里获得了回头客生意，`,
					type: "cash",
					effect: 1,
				});
				break;
			case "tease":
				vignettes.push({
					text: `${he}用极富灵感的调情说服了一位从未与妓女发生过性关系的公民光顾${him}，`,
					type: "cash",
					effect: 1,
				});
				vignettes.push({
					text: `几名派对参与者对${his}挑逗性的戏弄印象深刻，以至于把${his}的机智妙语转述给了朋友，`,
					type: "rep",
					effect: 1,
				});
				vignettes.push({
					text: `几名参加聚会的人对${his}挑逗性的撩拨印象深刻，以至于给${him}留下了一笔丰厚的小费，`,
					type: "cash",
					effect: 1,
				});
				break;
			case "romantic":
				vignettes.push({
					text: `一名市民迷恋上了${him}，因为他们确信${he}也迷恋着自己，`,
					type: "cash",
					effect: 1,
				});
				break;
			case "perverted":
				vignettes.push({
					text: `${he} 因进行了一种此前闻所未闻的性行为而获得了一些短暂的恶名，`,
					type: "rep",
					effect: 1,
				});
				break;
			case "caring":
				vignettes.push({
					text: `${he}临时充当了一位婚姻有问题的顾客的倾诉对象，`,
					type: "cash",
					effect: 1,
				});
				vignettes.push({
					text: `一位顾客如此迷恋${his}善良体贴的态度，以至于向${him}求婚并提出带走${him}，而当${he}拒绝时，他们留下了一笔可观的小费，`,
					type: "cash",
					effect: 1,
				});
				break;
			case "unflinching":
				vignettes.push({
					text: `${he}毫无困难地服从了${his}的一位顾客极其虐待性的命令，让他对这次经历赞不绝口，`,
					type: "rep",
					effect: 1,
				});
				break;
		}

		if (slave.counter.pitKills > 0) {
			vignettes.push({
				text: `${he}赢得了一名痴迷于${he}是杀手这一事实的顾客的回头生意，`,
				type: "cash",
				effect: 1,
			});
		}
		if (slave.counter.oral > 500) {
			vignettes.push({
				text: `一名沉迷堕落的顾客痴迷于把${his}的口交里程推到尽可能高，`,
				type: "cash",
				effect: 1,
			});
		}
		if (slave.counter.anal > 500 && slave.anus > 0) {
			vignettes.push({
				text: `一个顾客被贬低后变得沉迷于尽可能提高 ${his} 的肛交里程数，`,
				type: "cash",
				effect: 1,
			});
		}
		if (slave.counter.vaginal > 500 && slave.vagina > 0) {
			vignettes.push({
				text: `一个顾客被贬低后变得沉迷于尽可能提高 ${his} 的阴道里程数，`,
				type: "cash",
				effect: 1,
			});
		}
		if (slave.devotion > 95) {
			vignettes.push({
				text: `${he}真的逼迫${himself}去取悦一位品味令${him}作呕的顾客，`,
				type: "cash",
				effect: 1,
			});
		} else if (slave.devotion < -50) {
			vignettes.push({
				text: `${his} 因被卖作性交易而产生的愤怒，让一位顾客在还没能与 ${him} 发生关系之前就失去了兴趣，`,
				type: "cash",
				effect: -1,
			});
		} else if (slave.devotion <= 20) {
			vignettes.push({
				text: `${he} 珍视着一位顾客送给 ${him} 的爱情信物，${he} 被欺骗以为 ${his} 的感情是真的，`,
				type: "devotion",
				effect: -1,
			});
		}
		if (slave.trust > 95) {
			vignettes.push({
				text: `${he} 极力推动${himself}接受一位品味令${him}害怕的顾客，`,
				type: "cash",
				effect: 1,
			});
		} else if (slave.trust < -50) {
			vignettes.push({
				text: `${his}因被迫出售${himself}用于性交易而感到的泪眼汪汪的恐惧，让一位顾客在能fuck${him}之前就失去了兴趣,`,
				type: "cash",
				effect: -1,
			});
		}
		if (slave.trust < -20) {
			vignettes.push({
				text: `一位自认为是奴隶训练师的顾客注意到了${his}的恐惧，并决定利用${him}来练习他的‘奴隶低语’技巧，`,
				type: "cash",
				effect: 1,
			});
		}
		if (slave.rules.living === "luxurious") {
			vignettes.push({
				text: `${he}睡了真正完美的一夜，这让${him}一整天都心情良好，`,
				type: "rep",
				effect: 1,
			});
		} else if (slave.rules.living === "spare") {
			if (canHear(slave)) {
				vignettes.push({
					text: `${he} 在嘈杂的宿舍里没睡好，这让 ${his} 一整天的努力都打了折扣，`,
					type: "rep",
					effect: -1,
				});
			} else {
				vignettes.push({
					text: `宿舍里的噪音不可能打扰${his}的睡眠，所以${he}睡得比${he}原本能睡的好得多，`,
					type: "rep",
					effect: 1,
				});
			}
		}
		if (slave.rules.release.masturbation === 1) {
			vignettes.push({
				text: `一位顾客问${he}是否会自慰，然后花了整整一个小时在${he}描述的过程中手淫，`,
				type: "cash",
				effect: 1,
			});
		} else {
			vignettes.push({
				text: `一位顾客问 ${he} 是否自慰，当 ${he} 如实回答时，似乎感到失望，`,
				type: "cash",
				effect: 0,
			});
		}
		if (App.Utils.hasNonassignmentSex(slave)) {
			vignettes.push({
				text: `一名深柜女顾客询问了${his}与其他奴隶的性生活，并被${his}的回答深深吸引，`,
				type: "rep",
				effect: 1,
			});
		}
		if (slave.health.condition > 80) {
			vignettes.push({
				text: `一位医疗领域的潜在顾客对${his}的健康状况着迷，花在检查${him}上的时间几乎和与${him}做爱的时间一样多，`,
				type: "cash",
				effect: 1,
			});
		}
		if (slave.health.tired > 60) {
			vignettes.push({
				text: `${he}太累了，${he}在性爱过程中睡着了，激怒了顾客，`,
				type: "rep",
				effect: -2,
			});
			vignettes.push({
				text: `${he}太累了，${he}在性爱中睡着了，这让一位嗜睡癖顾客兴奋不已，并赢得了回头生意，`,
				type: "cash",
				effect: 2,
			});
		}
		if (arcInfo.fsActive('FSHedonisticDecadence')) {
			if (slave.weight < 10) {
				vignettes.push({
					text: `${he}赢得了一位想念腰部没有赘肉的${boy}的顾客的额外感激，`,
					type: "cash",
					effect: 1,
				});
			} else if (slave.weight < 95) {
				vignettes.push({
					text: `一位潜在顾客告诉 ${him}，他们期待在 ${he} 体重增加更多之后光顾 ${him}，`,
					type: "cash",
					effect: 0,
				});
			} else {
				vignettes.push({
					text: `${he} 从一位喜欢又大又软胸部的顾客那里获得了额外的感激`,
					type: "cash",
					effect: 0,
				});
			}
			if (slave.weight > 30) {
				vignettes.push({
					text: `${he} 从一位顾客那里获得了额外的感激，这位顾客喜欢 ${his} 中间部位在与 ${him} 交配时的扭动方式，`,
					type: "cash",
					effect: 0,
				});
			}
		} else {
			if (slave.weight > 95) {
				vignettes.push({
					text: `一位潜在顾客告诉 ${him}，他们期待在 ${he} 减掉很多体重之后光顾 ${him}，`,
					type: "cash",
					effect: 0,
				});
			} else if (slave.weight > 30) {
				vignettes.push({
					text: `一位潜在顾客告诉${him}，他们很期待在${he}瘦一些后光顾${him}，`,
					type: "cash",
					effect: 0,
				});
			} else if (slave.weight <= -30) {
				vignettes.push({
					text: `一位潜在顾客告诉${him}，他们很期待在${he}长胖一些后光顾${him}，`,
					type: "cash",
					effect: 0,
				});
			} else if (slave.weight < -95) {
				vignettes.push({
					text: `一位潜在顾客告诉 ${him}，他们期待在 ${he} 体重增加很多之后光顾 ${him}，`,
					type: "cash",
					effect: 0,
				});
			}
		}
		if (slave.drugs === "testicle enhancement") {
			vignettes.push({
				text: `${he} 在公共场合接客，${his} 大量的精液立刻为 ${him} 招来了下一位顾客，`,
				type: "cash",
				effect: 1,
			});
		} else if (slave.drugs === "hyper testicle enhancement") {
			vignettes.push({
				text: `${he}用${his}大量精液把一名女顾客的肚子灌得鼓胀，令她说很期待再回来被灌满，`,
				type: "rep",
				effect: 1,
			});
		}
		if (slave.aphrodisiacs > 1 || slave.inflationType === "aphrodisiac") {
			vignettes.push({
				text: `${his}因${his}摄入过量春药而可怜巴巴地乞求做爱，把一位潜在顾客劝退了，`,
				type: "cash",
				effect: -1,
			});
		}
		if (slave.inflationType === "aphrodisiac") {
			vignettes.push({
				text: `${his} 可怜兮兮地乞求性爱，配上 ${his} 胀大的肚子，让一位喜欢绝望 ${boy} 的顾客很是满意，`,
				type: "cash",
				effect: 1,
			});
			vignettes.push({
				text: `${his}可怜巴巴地乞求性爱，再加上${his}胀大的肚子，吓坏了一位顾客，他没想到一个${boy}能堕落到如此地步，`,
				type: "rep",
				effect: -1,
			});
		}
		if (slave.addict > 50) {
			vignettes.push({
				text: `${he}因催情剂剂量之间的低谷而严重走神，让一名顾客失望，`,
				type: "rep",
				effect: -1,
			});
		}
		if (slave.bellyPreg >= 10000 || slave.bellyImplant >= 10000) {
			vignettes.push({
				text: `${he}赢得了一位顾客的回头生意，这位顾客最喜欢做的莫过于搂着${his}隆起的肚子依偎，`,
				type: "cash",
				effect: 1,
			});
			vignettes.push({
				text: `与一个喜欢对怀胎沉重的${boy}粗暴激烈性爱的家伙共度一夜，让${him}吃了不少苦头，`,
				type: "health",
				effect: -1,
			});
		}
		if (slave.bellyFluid >= 5000) {
			vignettes.push({
				text: `${he} 因一位顾客喜欢 ${his} 肚子在与 ${him} 交配时的移动方式而获得了回头客,`,
				type: "cash",
				effect: 1,
			});
			vignettes.push({
				text: `${he} 因其粗暴的 fucking 导致 ${him} 释放出 ${his} 所含的 ${slave.inflationType} 沾满 ${he} 的身上，令顾客感到厌恶，`,
				type: "rep",
				effect: -2,
			});
		}
		if ((slave.hormoneBalance >= 100 || slave.ballType === "sterile") && !canAchieveErection(slave)) {
			if (slave.dick > 0) {
				vignettes.push({
					text: `${he} 让一位确信自己能让 ${slave.slaveName} 的阴茎勃起的顾客感到失望，`,
					type: "rep",
					effect: -1,
				});
				vignettes.push({
					text: `${he} 从一名似乎不为 ${his} 疲软的阴茎所惧的顾客那里获得了回头生意，`,
					type: "cash",
					effect: 1,
				});
			}
		} else if (slave.hormoneBalance <= -100 && slave.dick === 0) {
			vignettes.push({
				text: `${he}赢得了一位女性顾客的回头生意，她非常喜爱${slave.slaveName}激素疗法所产生的男性气质，`,
				type: "cash",
				effect: 1,
			});
		}
		if (slave.dick > 0) {
			if (canPenetrate(slave)) {
				vignettes.push({
					text: `${he} 从一位喜欢看妻子被一个妓女的阴茎fuck的顾客那里获得了回头客${boy},`,
					type: "cash",
					effect: 1,
				});
				if (slave.dick > 3) {
					vignettes.push({
						text: `${he} 因满足了一位喜欢与聪明妓女聊天的同时进行性行为的女性顾客而获得了回头客，`,
						type: "cash",
						effect: 1,
					});
					vignettes.push({
						text: `${he}无意中抢了一名带着女友的男性顾客的风头，从而惹恼了他，`,
						type: "rep",
						effect: -1,
					});
				}
			}
			if (slave.scrotum === 0) {
				if (slave.genes === "XY") {
					if (canTalk(slave)) {
						vignettes.push({
							text: `一位医生让 ${him} 详细描述阉割过程，并对 ${his} 睾丸原先所在处的小疤痕着迷不已，`,
							type: "cash",
							effect: 1,
						});
					}
					vignettes.push({
						text: `一名奴隶训练师私下研究${him}，将其作为阉割手术做得好的奴隶范例，`,
						type: "cash",
						effect: 1,
					});
				}
				if (slave.balls > 0) {
					vignettes.push({
						text: `一名顾客对${his}的射精能力感到惊喜，`,
						type: "cash",
						effect: 1,
					});
				}
			}
		}
		if (slave.balls > 0) {
			if (slave.scrotum > 3) {
				vignettes.push({
					text: `${he} 失去了一位想让 ${him} 看起来像自然女孩的顾客，因为 ${his} 的睾丸太大，藏不住，`,
					type: "cash",
					effect: -1,
				});
			}
			if (slave.scrotum > 0) {
				vignettes.push({
					text: `一名特别残忍的顾客试图阉割${him}，但${he}成功击退了他，`,
					type: "health",
					effect: -1,
				});
			}
		}
		if (slave.vagina >= 0) {
			if (slave.genes === "XY") {
				vignettes.push({
					text: `一位整形外科医生私下称赞${him}的${his}精心打造的阴道，`,
					type: "cash",
					effect: 1,
				});
			}
		}
		if (canDoVaginal(slave)) {
			if (slave.vagina === 1) {
				vignettes.push({
					text: `${he}从一位特别喜欢${him}的顾客那里得到了额外的生意，这位顾客想尽可能多地与${his}的阴道发生关系，趁它还紧致的时候，`,
					type: "cash",
					effect: 1,
				});
			} else if (slave.vagina > 2) {
				vignettes.push({
					text: `${he} 让一位顾客感到失望，因为 ${his} 的大阴户对他的小鸡鸡来说太大了，`,
					type: "rep",
					effect: -1,
				});
				if (slave.behavioralQuirk === "cutting" && slave.intelligence + slave.intelligenceImplant > 50) {
					vignettes.push({
						text: `${he} 帮助一位顾客发现了一种新的癖好，当他们的阴茎太小无法满足 ${his} 大大的阴道时，就做出尖锐的评论。`,
						type: "rep",
						effect: 1,
					});
				} else if (slave.behavioralFlaw === "bitchy") {
					vignettes.push({
						text: `${he}惹恼了一名男性顾客，因为${his}抱怨他们太小，无法取悦${him}，`,
						type: "rep",
						effect: -2,
					});
				}
			}
		}
		if (canDoAnal(slave)) {
			if (slave.anus === 1) {
				vignettes.push({
					text: `${he}从一位特别喜欢${his}的肛门的顾客那里得到了额外的生意，这位顾客想尽可能多地与它发生关系，趁它还紧致的时候，`,
					type: "cash",
					effect: 1,
				});
			} else if (slave.anus > 2) {
				vignettes.push({
					text: `${he} 让一位顾客感到失望，因为 ${his} 松弛的屁股太宽了，而顾客的阴茎太小了，`,
					type: "rep",
					effect: -1,
				});
			}
		}
		if (slave.visualAge > 40) {
			if (slave.face > 10 && slave.race === "asian") {
				vignettes.push({
					text: `${he} 从一位喜欢保养得宜的亚洲女性的顾客那里获得了回头生意，`,
					type: "cash",
					effect: 1,
				});
			}
			vignettes.push({
				text: `${he} 让一位有严重恋母情结的顾客再次光顾，`,
				type: "cash",
				effect: 1,
			});
		}
		if (slave.face > 40) {
			vignettes.push({
				text: `${he} 因一位被 ${his} 的美貌所震慑而决定寻找一个更普通的妓女而失去了一位潜在的顾客,`,
				type: "cash",
				effect: -1,
			});
		} else if (slave.face < -10) {
			vignettes.push({
				text: `${he} 从一位缺乏自信、更习惯于家常妓女的顾客那里获得了回头客`,
				type: "cash",
				effect: 1,
			});
		}
		if (slave.prestigeDesc ==="$He was once a B-list actress, but fell on hard times and drug addiction and was recently enslaved due to debt.") {
			vignettes.push({
				text: `${he}模仿${he}曾饰演过的角色之一，来取悦${his}的一名粉丝，`,
				type: "rep",
				effect: 1,
			});
		}
		if (slave.lips > 70) {
			vignettes.push({
				text: `${he}赢得了一位喜欢非性意味地玩弄${his}嘴唇的顾客的回头生意，`,
				type: "cash",
				effect: 1,
			});
		}
		if (slave.piercing.lips.weight > 0) {
			vignettes.push({
				text: `${he}被一位喜欢${his}唇环在自己阴茎上感觉的顾客强烈推荐，`,
				type: "cash",
				effect: 1,
			});
			if (slave.piercing.lips.weight > 1) {
				vignettes.push({
					text: `一名顾客的阴毛被${his}的唇钉勾住了，`,
					type: "cash",
					effect: -1,
				});
			}
		}
		if (!canTalk(slave)) {
			vignettes.push({
				text: `${he}给一位不知道不会说话的${boy}能有多令人放松的顾客留下了深刻印象，`,
				type: "rep",
				effect: 1,
			});
		}
		if (slave.muscles > 95) {
			vignettes.push({
				text: `${he}让一位顾客印象深刻，这位顾客迫不及待地想与${him}分享锻炼计划，以至于差点忘了和${him}做爱，`,
				type: "rep",
				effect: 1,
			});
			vignettes.push({
				text: `${he} 从一位喜欢能 ${boy} 在性交前后将她举起来的女性顾客那里获得了回头客。`,
				type: "cash",
				effect: 1,
			});
			vignettes.push({
				text: `${he} 不小心透露 ${he} 比他们强壮得多，让一名顾客感到失望，`,
				type: "rep",
				effect: -1,
			});
		}
		if (slave.lactation > 0) {
			vignettes.push({
				text: `${he} 为一位顾客的商务会议咖啡提供新鲜乳汁，得到了丰厚报酬，`,
				type: "cash",
				effect: 1,
			});
			vignettes.push({
				text: `${he}在一家时尚的弧形摩天大楼咖啡馆附近，充当了一个方便哺乳的妓女，`,
				type: "cash",
				effect: 1,
			});
		}
		if (slave.boobs >= 1800) {
			if (slave.fetish === "boobs") {
				vignettes.push({
					text: `${his}巨大的乳房和频繁的乳交高潮使${him}在当地非常受欢迎，`,
					type: "cash",
					effect: 1,
				});
			}
			vignettes.push({
				text: `${his} 巨大的乳房吸引了许多乳房癖者，以至于 ${he} 都数不清 ${he} 已经为他们做了多少次乳房性交。`,
				type: "cash",
				effect: 1,
			});
		}
		if (!canMove || (!canWalk(slave) && canMove(slave) && slave.rules.mobility === "restrictive")) {
			vignettes.push({
				text: `${his}行动不便，严重妨碍了${his}寻找顾客的尝试，`,
				type: "cash",
				effect: -1,
			});
		} else {
			if (slave.boobs >= 1500 && slave.boobsImplant === 0) {
				vignettes.push({
					text: `一个年轻的顾客雇佣 ${him} 跳绳，好让他看着 ${his} 那巨大的天然胸部来回晃动。`,
					type: "cash",
					effect: 1,
				});
			}
		}
		if (isAmputee(slave)) {
			vignettes.push({
				text: `${he} 让一位以为会享受与四肢截肢者发生关系的顾客感到失望，但结果却让他感到作呕，`,
				type: "rep",
				effect: -1,
			});
		}
		if (getLimbCount(slave, 2) > 0) {
			vignettes.push({
				text: `一名奇怪的顾客看到${his}的假肢后兴奋不已，`,
				type: "rep",
				effect: 1,
			});
			vignettes.push({
				text: `一名顾客一想到${his}的基础假肢就感到恶心，`,
				type: "rep",
				effect: -1,
			});
			vignettes.push({
				text: `一位顾客被${his}假肢吓退了，`,
				type: "rep",
				effect: -1,
			});
		}
		if (getLimbCount(slave, 3) > 0) {
			vignettes.push({
				text: `一位顾客被${his}振动的指尖弄得兴奋不已，`,
				type: "rep",
				effect: 1,
			});
			vignettes.push({
				text: `一位顾客对与装有假肢的奴隶发生性关系的想法无动于衷，`,
				type: "cash",
				effect: 0,
			});
			vignettes.push({
				text: `一名顾客对${his}粗糙的假肢感到反感，`,
				type: "rep",
				effect: -1,
			});
		}
		if (getLimbCount(slave, 4) > 0) {
			vignettes.push({
				text: `一名奇怪的顾客看到${his}的人造肢体后兴奋不已，`,
				type: "rep",
				effect: 1,
			});
			vignettes.push({
				text: `一位顾客对与装有假肢的奴隶发生性关系的想法无动于衷，`,
				type: "cash",
				effect: 0,
			});
			vignettes.push({
				text: `一名顾客看到${his}的假肢就感到反感，`,
				type: "rep",
				effect: -1,
			});
		}
		if (getLimbCount(slave, 5) > 0) {
			vignettes.push({
				text: `一名顾客想到与有假肢的奴隶发生性关系就很兴奋，但被${his}的战斗假肢吓退了，`,
				type: "cash",
				effect: -1,
			});
			vignettes.push({
				text: `一位顾客对与装有假肢的奴隶发生性关系的想法无动于衷，`,
				type: "cash",
				effect: 0,
			});
			vignettes.push({
				text: `一名顾客被${his}的战斗义肢吓得够呛，`,
				type: "cash",
				effect: -1,
			});
		}
		if (getLimbCount(slave, 6) > 0) {
			vignettes.push({
				text: `一名顾客对 ${his} 的机械肢体着迷，花在仔细端详它们上的时间几乎和与 ${him} 性交的时间一样多，`,
				type: "cash",
				effect: 1,
			});
			vignettes.push({
				text: `一名顾客一想到要与经过赛博改造的奴隶发生性关系就兴奋不已，`,
				type: "rep",
				effect: 1,
			});
			vignettes.push({
				text: `一名顾客看到 ${his} 的机械义肢后大为惊惧，被吓跑了，`,
				type: "cash",
				effect: -1,
			});
		}
		if (slave.heels === 1 && shoeHeelCategory(slave) === 0) {
			vignettes.push({
				text: `${he}吸引了一名新顾客，此人以前从未真正考虑过肛交，直到看见${him}爬行时${his}肛门毫无防备，`,
				type: "cash",
				effect: 1,
			});
		}
		if (slave.chastityVagina === 1) {
			vignettes.push({
				text: `一位犹豫不决的顾客对${his}的阴道无法使用感到失望，于是决定尝试${his}的嘴，`,
				type: "cash",
				effect: 1,
			});
			if (slave.chastityAnus !== 1) {
				vignettes.push({
					text: `一位犹豫不决的顾客对${his}的阴道无法使用感到失望，于是决定尝试${his}的屁股，`,
					type: "cash",
					effect: 1,
				});
			}
		}
		if (slave.collar === "shock punishment") {
			vignettes.push({
				text: `一名顾客发现他视频屏幕的遥控器也能控制${his}的电击项圈，`,
				type: "trust",
				effect: -1,
			});
		}
		if (slave.fetish === Fetish.MINDBROKEN) {
			vignettes.push({
				text: `一名顾客非常享受能够随心所欲地对待 ${him} 而不会引起任何反应，`,
				type: "cash",
				effect: 1,
			});
		}
		if (slave.race === "catgirl" && V.seeCats === 1) {
			vignettes.push({
				text: `一位顾客被 ${his} 的猫科天性所吸引，整周都在和 ${him} 发生性关系，`,
				type: "cash",
				effect: 1,
			});
			vignettes.push({
				text: `一名顾客被${his}猫一般的天性和锋利的獠牙吓住了，取消了预约，`,
				type: "cash",
				effect: -1,
			});
		}
		if (slave.intelligence + slave.intelligenceImplant < -50) {
			vignettes.push({
				text: `一位顾客成功欺骗${him}，让她在没有支付费用的情况下fuck了他，`,
				type: "cash",
				effect: -1,
			});
			vignettes.push({
				text: `一名顾客成功骗${him}接受了一袋“魔豆”来代替正常付款，`,
				type: "cash",
				effect: -1,
			});
		}
		if (slave.accent > 2) {
			vignettes.push({
				text: `一位富有的外国游客听到有人会说他的母语，高兴得雇了${him}整整一周，`,
				type: "cash",
				effect: 1,
			});
		}
		if (slave.face > 10 && canDoAnal(slave)) {
			if (slave.dick > 0) {
				if (slave.fetish === "buttslut" && jsRandom(0, 100) < 50) {
					vignettes.push({
						text: `一位顾客被 ${his} 的阴茎吓了一跳，所以 ${he} 隐藏了它，并在不触碰它的情况下享受了肛交。`,
						type: "rep",
						effect: 1,
					});
				} else if (slave.skill.anal >= 100) {
					vignettes.push({
						text: `一位顾客被 ${his} 的阴茎吓了一跳，所以 ${he} 隐藏了它，并巧妙地假装成一个真正的女孩,`,
						type: "rep",
						effect: 1,
					});
				} else if (slave.fetish === "buttslut") {
					vignettes.push({
						text: `一位顾客被 ${his} 的阴茎吓了一跳，所以 ${he} 隐藏了它，但几乎无法忍受肛交而不触碰它,`,
						type: "rep",
						effect: -1,
					});
				}
			}
			if (slave.skill.anal < 100 && slave.anus > 2) {
				vignettes.push({
					text: `一对顾客被${his}的美貌吸引，但对${his}松垮的肛门感到失望，两人毫无怜悯地加倍折磨着${his}可怜的肛门，`,
					type: "health",
					effect: -1,
				});
			}
		}
		if (slave.fetishKnown === 1 && slave.fetishStrength > 95) {
			if (slave.fetish === "buttslut" || slave.fetish === "dom") {
				vignettes.push({
					text: `${he}强迫一名关在枷锁里的奴隶舔${his}的屁股，以此宣传${himself}、招揽生意，`,
					type: "cash",
					effect: 1,
				});
			} else if (slave.fetish === "masochist") {
				vignettes.push({
					text: `${he} 与一名想要将 ${his} 的乳房抽打得青一块紫一块的市民合作，`,
					type: "health",
					effect: -1,
				});
			}
		}
		if (slave.health.condition < 20) {
			vignettes.push({
				text: `${he}引起了一位奴隶主的注意，后者因${his}健康状况不佳而担忧，并觉得他们看起来很和善，`,
				type: "devotion",
				effect: -1,
			});
		}
		if (slave.skill.vaginal >= 100) {
			vignettes.push({
				text: `${he}受雇用${his}的技巧去服务一位顾客仍是处子的儿子，`,
				type: "devotion",
				effect: 0,
			});
		}
		if (slave.skill.penetrative >= 100) {
			vignettes.push({
				text: `${he} 被一群女孩雇去，为她们中的一人无痛破处，`,
				type: "rep",
				effect: 0,
			});
		}
		if (canDoAnal(slave) && slave.skill.anal < 100 && slave.anus < 2) {
			vignettes.push({
				text: `一个拥有巨大阴茎的男人支付了费用，以在 ${his} 紧凑的屁股里整晚强奸 ${him},`,
				type: "health",
				effect: -1,
			});
		}
		if (slave.relationship <= -2 && slave.intelligence + slave.intelligenceImplant <= 15) {
			vignettes.push({
				text: `${he}在与一位不喜欢分享的顾客发生关系时，不小心提到${he}有多爱你，`,
				type: "rep",
				effect: -1,
			});
		}
		if (slave.prestige > 0) {
			vignettes.push({
				text: `一个来生态建筑参加招新周的大学兄弟会雇了${him}参加群交，`,
				type: "cash",
				effect: 3,
			});
		}

		if (arcInfo.fsActive('FSSupremacist')) {
			if (slave.race === V.arcologies[0].FSSupremacistRace) {
				vignettes.push({
					text: `${he}失去了一位无法忍受看到美丽的${V.arcologies[0].FSSupremacistRace}沦为妓女的顾客，`,
					type: "cash",
					effect: -1,
				});
			}
			if (V.arcologies[0].FSSupremacistRace === "asian") {
				vignettes.push({
					text: `${he}受雇在一个相当非传统的成人礼庆祝派对上担任特邀嘉宾，`,
					type: "cash",
					effect: 1,
				});
			} else if (V.arcologies[0].FSSupremacistRace === "semitic") {
				vignettes.push({
					text: `${he}受雇在一个相当非传统的犹太成人礼庆祝派对上担任特邀嘉宾，`,
					type: "cash",
					effect: 1,
				});
			} else if (V.arcologies[0].FSSupremacistRace === "white") {
				vignettes.push({
					text: `${he} 受雇在一场颇为非传统的青年成人礼（Jugendweihe）庆祝派对上担任特别嘉宾，`,
					type: "cash",
					effect: 1,
				});
			}
		}
		if (arcInfo.fsActive('FSSubjugationist')) {
			if (slave.race === V.arcologies[0].FSSubjugationistRace) {
				vignettes.push({
					text: `${he}总体上过得很糟，因为${his}的大多数顾客都不在乎${addA(V.arcologies[0].FSSubjugationistRace)}这名妓女的健康或福祉，`,
					type: "health",
					effect: -1,
				});
			}
		}
		if (arcInfo.fsActive('FSYouthPreferentialist')) {
			if (slave.visualAge > 35) {
				vignettes.push({
					text: `${he}赢得了一位回头客，这位顾客想把对熟女的癖好藏在暗处，`,
					type: "cash",
					effect: 1,
				});
			}
		} else if (arcInfo.fsActive('FSMaturityPreferentialist')) {
			if (slave.visualAge <= 20) {
				vignettes.push({
					text: `${he}赢得了一位回头客，他想把自己对年轻${boy}的癖好藏在柜中，`,
					type: "cash",
					effect: 1,
				});
			}
		}
		if (arcInfo.fsActive('FSGenderRadicalist')) {
			if (slave.dick.isBetween(0, 3)) {
				vignettes.push({
					text: `${he} 从一位正在接受性别激进主义并不受 ${his} 小小阴茎威胁的顾客那里获得了回头客。`,
					type: "cash",
					effect: 1,
				});
			}
		} else if (arcInfo.fsActive('FSGenderFundamentalist')) {
			if (slave.visualAge > 25) {
				vignettes.push({
					text: `${he} 得到了一位客户的回头业务，这位客户认为 ${he} 让他想起了他的前妻，而这位前妻绝不会让他碰她的屁股,`,
					type: "cash",
					effect: 1,
				});
			}
		}
		if (arcInfo.fsActive('FSRepopulationFocus') || V.arcologies[0].FSRepopulationFocusSMR === 1) {
			if (slave.pregType > 1 && slave.pregKnown > 1 && slave.belly >= 10000) {
				vignettes.push({
					text: `${he} 因一位喜欢与腹中怀有多个孩子的 ${boy} 交配的顾客而再次获得业务,`,
					type: "cash",
					effect: 1,
				});
			}
			if (slave.preg > slave.pregData.normalBirth / 4 && slave.pregKnown > 1 && slave.bellyPreg >= 5000) {
				vignettes.push({
					text: `一名顾客太喜欢${his}的孕肚了，以至于反复回来光顾，`,
					type: "cash",
					effect: 1,
				});
			}
		} else if (arcInfo.fsActive('FSRestart')) {
			if (canGetPregnant(slave, !fertKnown(slave))) {
				vignettes.push({
					text: `${he}从一名怀念让${boy}怀孕的风险的顾客那里获得了回头生意，`,
					type: "cash",
					effect: 1,
				});
			}
		}
		if (arcInfo.fsActive('FSPaternalist')) {
			if (slave.intelligence + slave.intelligenceImplant > 50) {
				vignettes.push({
					text: `${he} 因获得了一位喜欢与聪明妓女聊天的同时进行性行为的顾客的回头客，`,
					type: "cash",
					effect: 1,
				});
			}
			if (slave.trust < -20) {
				vignettes.push({
					text: `一名顾客注意到了${his}的恐惧，特意温和相待，`,
					type: "trust",
					effect: 1,
				});
			}
		} else if (arcInfo.fsActive('FSDegradationist')) {
			if (V.seePee !== 0) {
				vignettes.push({
					text: `一个喝醉的顾客需要上厕所，结果撞进了${him}，不幸地决定用${his}的嘴来排空${his}的膀胱。${slave.slaveName}觉得这种互动简直令人作呕，`,
					type: "trust",
					effect: -1,
				});
			}
			if (canTalk(slave)) {
				if (slave.voice > 2) {
					vignettes.push({
						text: `${he} 接到了一位偏爱${boy}尖声高叫的顾客的回头生意，`,
						type: "cash",
						effect: 1,
					});
				} else if (slave.voice === 1) {
					vignettes.push({
						text: `一名被${his}低沉嗓音惹恼的顾客用皮带抽打${his}的屁股，想看看${he}尖叫时${his}的声音会不会变高，`,
						type: "health",
						effect: -1,
					});
				}
				if (slave.boobs >= 1200) {
					vignettes.push({
						text: `“一群大笑的顾客让${him}像奶牛一样哞哞叫，同时轮奸了${him}，`,
						type: "cash",
						effect: 1,
					});
				}
				if (slave.weight >= 30) {
					vignettes.push({
						text: `一名顾客在使用${him}时，让${him}像猪一样哼哼尖叫，`,
						type: "cash",
						effect: 1,
					});
				}
				vignettes.push({
					text: `一个顾客命令 ${him} 告诉旁观者 ${he} 是一个‘愚蠢又丑陋的婊子’，`,
					type: "trust",
					effect: 0,
				});
			}
			if (slave.dick > 0) {
				if (slave.scrotum === 0 && slave.genes === "XY") {
					vignettes.push({
						text: `一名顾客问为什么${his}无用的阴茎没有和${his}睾丸一起切除，`,
						type: "cash",
						effect: 0,
					});
					vignettes.push({
						text: `一名顾客打了${his}的阴茎几下，想看看阉割是否会降低敏感度，`,
						type: "health",
						effect: -1,
					});
					vignettes.push({
						text: `一位表示赞许的顾客评论道，被阉割清楚地表明${he}不是人类，`,
						type: "rep",
						effect: 1,
					});
				}
				vignettes.push({
					text: `一名顾客想看看${his}的鸡巴能弯折扭曲到什么程度，`,
					type: "health",
					effect: -1,
				});
			}
			if (slave.visualAge > 40) {
				vignettes.push({
					text: `一名顾客在${his}脸上写了张字条：“把它送去街机厅退役”，`,
					type: "trust",
					effect: -1,
				});
			}
			vignettes.push({
				text: `一位富有的顾客兴致勃勃地测试不用任何润滑剂能把多少钱塞进${his}的孔洞，`,
				type: "cash",
				effect: 1,
			});
			vignettes.push({
				text: `一名不满的顾客抓起记号笔，在${his}的胸口写下对${his}性技巧的批评，`,
				type: "rep",
				effect: -1,
			});
			vignettes.push({
				text: `两个施虐成性的顾客取乐般地粗暴对待${him}，`,
				type: "health",
				effect: -1,
			});
			vignettes.push({
				text: `${he} 被雇佣用于公共宣传片中，展示市民如何束缚一个不愿的奴隶以进行强奸。`,
				type: "rep",
				effect: 1,
			});
			vignettes.push({
				text: `一个性机器销售员雇佣了 ${him} 来演示他的产品，并粗暴地fuck了 ${his} 的洞。`,
				type: "health",
				effect: -1,
			});
		}
		if (arcInfo.fsActive('FSBodyPurist')) {
			if (slave.boobsImplant > 0) {
				vignettes.push({
					text: `${he} 从一位希望将对乳房植入物的癖好藏在衣柜里的顾客那里获得了回头客,`,
					type: "cash",
					effect: 1,
				});
			}
		} else if (arcInfo.fsActive('FSTransformationFetishist')) {
			if (slave.boobsImplant === 0) {
				vignettes.push({
					text: `${he} 从一位希望将对自然乳房的癖好藏在衣柜里的顾客那里获得了回头客，`,
					type: "cash",
					effect: 1,
				});
			}
			if (slave.boobsImplant >= 500) {
				vignettes.push({
					text: `一位摄影师因拍摄了${his}丰满乳房的艺术特写而获奖，`,
					type: "rep",
					effect: 1,
				});
			}
		}
		if (arcInfo.fsActive('FSSlimnessEnthusiast')) {
			if (canTalk(slave) && slave.voice > 2) {
				vignettes.push({
					text: `${he} 接到了一位喜爱${his}高亢欢叫的顾客的回头生意，`,
					type: "cash",
					effect: 1,
				});
			}
			if (slave.boobs > 800) {
				vignettes.push({
					text: `${he}被公开嘲笑为垂着乳房的丑陋肥牛，`,
					type: "rep",
					effect: -1,
				});
			}
		} else if (arcInfo.fsActive('FSAssetExpansionist')) {
			if (slave.boobs < 300) {
				vignettes.push({
					text: `${he} 从一位想把自己对平胸 ${boy} 的癖好藏在衣柜里的顾客那里获得了回头客生意，`,
					type: "cash",
					effect: 1,
				});
			}
		}
		if (arcInfo.fsActive('FSPastoralist')) {
			if (slave.lactation === 0) {
				vignettes.push({
					text: `${he} 因一位顾客无法理解为什么吸吮 ${his} 的乳头时什么也吸不出来而失去了一位顾客,`,
					type: "cash",
					effect: -1,
				});
			} else {
				vignettes.push({
					text: `一位商人请求租用${him}一小时，用于一场会议，好让${he}为客户的咖啡提供“现挤”的牛奶，`,
					type: "cash",
					effect: 2,
				});
				vignettes.push({
					text: `${he} 被拱廊城的一家时髦咖啡馆雇佣，好让顾客把 ${him} 的奶挤进咖啡里，`,
					type: "cash",
					effect: 2,
				});
			}
			if (slave.nipples === "fuckable" || slave.nipples === "flat") {
				vignettes.push({
					text: `${he}失去了一位顾客，这位顾客拒绝相信${he}可能真的是一头正常的奶牛，有着像${hers}一样的乳头，`,
					type: "cash",
					effect: -1,
				});
			}
		}
		if (arcInfo.fsActive('FSPhysicalIdealist')) {
			if (slave.muscles <= 95 && hasAnyArms(slave)) {
				vignettes.push({
					text: `${he}失去了一位顾客，这位顾客几乎无法相信${he}竟不能倒立着抱住${himself}，`,
					type: "cash",
					effect: -1,
				});
			}
		}
		if (arcInfo.fsActive('FSIntellectualDependency')) {
			if (slave.energy < 70) {
				vignettes.push({
					text: `${he} 被一名对 ${his} 的性欲不满的愤怒顾客称为死鱼，`,
					type: "trust",
					effect: -1,
				});
			}
			if (slave.intelligence + slave.intelligenceImplant < -50) {
				vignettes.push({
					text: `一位游戏节目主持人要求雇佣${him}参加录制，以便与真正的参赛者相比时，${he}能提供喜剧调剂，`,
					type: "cash",
					effect: 2,
				});
			}
		} else if (arcInfo.fsActive('FSSlaveProfessionalism')) {
			if (slave.intelligence + slave.intelligenceImplant > 95) {
				vignettes.push({
					text: `${he} 接到了一位想继续事后闲聊的顾客的回头生意，`,
					type: "cash",
					effect: 2,
				});
			} else if (slave.intelligence + slave.intelligenceImplant <= 10 && canTalk(slave)) {
				vignettes.push({
					text: `一名顾客抱怨${his}嘴里不断冒出的蠢话，`,
					type: "rep",
					effect: -1,
				});
			}
			if (canTalk(slave) && slave.accent > 1) {
				vignettes.push({
					text: `${he}因无法正常说话而遭到公开嘲笑，`,
					type: "rep",
					effect: -1,
				});
			}
		}
		if (arcInfo.fsActive('FSStatuesqueGlorification')) {
			if (!heightPass(slave)) {
				vignettes.push({
					text: `${he}失去了一位顾客，这位顾客拒绝与这样一位矮小的婊子同处一室，`,
					type: "cash",
					effect: -1,
				});
				vignettes.push({
					text: `${he} 接到了一位偏好矮小${boy}的饥渴顾客的回头生意，`,
					type: "cash",
					effect: 2,
				});
			} else if (slave.height >= 230) {
				vignettes.push({
					text: `${he} 失去了一个因 ${his} 的身高而感到害怕、无法兴奋的顾客,`,
					type: "cash",
					effect: -1,
				});
				vignettes.push({
					text: `${he} 因为一位顾客兴奋地终于可以和比自己高的人发生关系而获得了回头客，`,
					type: "cash",
					effect: 1,
				});
			}
		} else if (arcInfo.fsActive('FSPetiteAdmiration')) {
			if (heightPass(slave)) {
				vignettes.push({
					text: `${he}赢得了一名顾客的回头生意，那人的胯部高度正好适合${his}的嘴，`,
					type: "cash",
					effect: 1,
				});
				vignettes.push({
					text: `${he} 被一位顾客当作脚凳，而对方则享用着个子更高的货色，`,
					type: "health",
					effect: -1,
				});
			}
		}
		if (arcInfo.fsActive('FSChattelReligionist')) {
			if (slave.behavioralFlaw === "devout") {
				vignettes.push({
					text: `${he} 从一位迫切希望自己的阴茎成为将 ${him} 转换的人的顾客那里获得了回头客,`,
					type: "cash",
					effect: 1,
				});
			}
			if (arcInfo.fsActive('FSRomanRevivalist')) {
				vignettes.push({
					text: `一名街头传教士声称你的新宗教是罗马神话的自然神学演进，在${him}附近吸引了一大群人，`,
					type: "cash",
					effect: 1,
				});
			}
			if (arcInfo.fsActive('FSNeoImperialist')) {
				vignettes.push({
					text: `一名街头传教士在${him}附近吸引了一大群人，他声称你的新帝国是旧世界崩溃后西方社会的自然演进，`,
					type: "cash",
					effect: 1,
				});
			}
			if (arcInfo.fsActive('FSAztecRevivalist')) {
				vignettes.push({
					text: `一名街头传教士声称你的新宗教是阿兹特克神话的自然神学演进，在${him}附近吸引了一大群人，`,
					type: "cash",
					effect: 1,
				});
			}
			if (arcInfo.fsActive('FSEgyptianRevivalist')) {
				vignettes.push({
					text: `一名街头传教士声称你的新宗教是埃及神话的自然神学演进，在${him}附近吸引了一大群人，`,
					type: "cash",
					effect: 1,
				});
			}
			if (arcInfo.fsActive('FSArabianRevivalist')) {
				vignettes.push({
					text: `一名街头传教士声称你的新宗教是逊尼派伊斯兰教的自然神学演进，在${him}附近吸引了一大群人，`,
					type: "cash",
					effect: 1,
				});
			}
			if (arcInfo.fsActive('FSEdoRevivalist')) {
				vignettes.push({
					text: `一位街头传教士声称你的新宗教是神道教在神学上的自然演变，在${him}附近吸引了一大群人，`,
					type: "cash",
					effect: 1,
				});
			}
			if (arcInfo.fsActive('FSChineseRevivalist')) {
				vignettes.push({
					text: `一位街头传教士声称你的新宗教是中国民间宗教在神学上的自然演进，在 ${him} 附近吸引了一大群人，`,
					type: "cash",
					effect: 1,
				});
			}
			if (arcInfo.fsActive('FSAntebellumRevivalist')) {
				vignettes.push({
					text: `一名街头传教士声称你的新宗教是新教基督教的自然神学演进，在${him}附近吸引了一大群人，`,
					type: "cash",
					effect: 1,
				});
			}
			if (arcInfo.fsActive('FSSupremacist')) {
				if (V.arcologies[0].FSSupremacistRace === "asian") {
					vignettes.push({
						text: `一位街头传教士声称你的新宗教是佛教在神学上的自然演变，在${him}附近吸引了一大群人，`,
						type: "cash",
						effect: 1,
					});
				} else if (V.arcologies[0].FSSupremacistRace === "indo-aryan") {
					vignettes.push({
						text: `一位街头传教士声称你的新宗教是印度教在神学上的自然演变，在${him}附近吸引了一大群人，`,
						type: "cash",
						effect: 1,
					});
				} else if (V.arcologies[0].FSSupremacistRace === "latina" || V.arcologies[0].FSSupremacistRace === "southern european") {
					vignettes.push({
						text: `一名街头传教士声称你的新宗教是罗马天主教的自然神学演进，在${him}附近吸引了一大群人，`,
						type: "cash",
						effect: 1,
					});
				} else if (V.arcologies[0].FSSupremacistRace === "middle eastern") {
					vignettes.push({
						text: `一位街头传教士声称你的新宗教是伊斯兰教在神学上的自然演变，在${him}附近吸引了一大群人，`,
						type: "cash",
						effect: 1,
					});
				} else if (V.arcologies[0].FSSupremacistRace === "semitic") {
					vignettes.push({
						text: `一位街头传教士声称你的新宗教是犹太教在神学上的自然演变，在${him}附近吸引了一大群人，`,
						type: "cash",
						effect: 1,
					});
				} else if (V.arcologies[0].FSSupremacistRace === "white") {
					vignettes.push({
						text: `一名街头传教士声称你的新宗教是北欧神话的自然神学演进，在${him}附近吸引了一大群人，`,
						type: "cash",
						effect: 1,
					});
				}
			}
		}
		if (arcInfo.fsActive('FSRomanRevivalist')) {
			if (slave.race === "white" && slave.height >= 185) {
				vignettes.push({
					text: `${he} 吸引了一位顾客，他觉得 ${his} 的外表配得上一个性感的北方蛮族，`,
					type: "cash",
					effect: 1,
				});
			}
		}
		if (arcInfo.fsActive('FSNeoImperialist')) {
			if (slave.face > 60) {
				vignettes.push({
					text: `${he}得到了你的一位男爵的额外关注，他声称${him}‘对贵族的眼睛来说还算标致’，并多付了钱，`,
					type: "cash",
					effect: 1,
				});
			}
		}
		if (arcInfo.fsActive('FSAztecRevivalist')) {
			if (slave.devotion > 75 && slave.intelligence + slave.intelligenceImplant > 50) {
				vignettes.push({
					text: `${he} 完全遵循了生育仪式，以此满足了一位市民，`,
					type: "rep",
					effect: 1,
				});
			}
		}
		if (arcInfo.fsActive('FSEgyptianRevivalist')) {
			vignettes.push({
				text: `${he}从一群市民那里获得了额外的生意，这些市民竞相在最短时间内与穹顶建筑中每个民族群体的妓女发生关系，`,
				type: "cash",
				effect: 1,
			});
		}
		if (arcInfo.fsActive('FSEdoRevivalist')) {
			if (slave.face > 40 && slave.intelligence + slave.intelligenceImplant > 50) {
				vignettes.push({
					text: `${he} 从一位只想与一位美丽聪慧的 ${boy} 交谈的顾客那里获得了回头客生意，`,
					type: "cash",
					effect: 1,
				});
			}
			vignettes.push({
				text: `${he}受雇在一个相当非传统的元服庆祝派对上担任特邀嘉宾，`,
				type: "cash",
				effect: 1,
			});
		}
		if (arcInfo.fsActive('FSArabianRevivalist')) {
			if (slave.skill.entertainment >= 100 && canTalk(slave) && slave.accent < 2) {
				vignettes.push({
					text: `${he} 接到了一位偏爱会讲动听故事的妓女的顾客的回头生意，`,
					type: "cash",
					effect: 1,
				});
			}
		}
		if (arcInfo.fsActive('FSChineseRevivalist')) {
			if (slave.dick > 0 && slave.balls === 0) {
				vignettes.push({
					text: `一名市民钦佩${his}没有睾丸，并称赞${him}像中国历史上的太监，`,
					type: "cash",
					effect: 1,
				});
			}
			vignettes.push({
				text: `${he}受雇在一个相当非传统的冠礼庆祝派对上担任特邀嘉宾，`,
				type: "cash",
				effect: 1,
			});
		}
		if (arcInfo.fsActive('FSAntebellumRevivalist')) {
			if (slave.devotion > 75 && slave.sexualQuirk === "romantic") {
				vignettes.push({
					text: `${he} 从一位迷恋${him}的绅士那里收到了一笔丰厚的小费，`,
					type: "cash",
					effect: 1,
				});
			}
		}
		if (V.seeAge !== 0) {
			if (slave.birthWeek >= 51) {
				if (arcInfo.fsActive('FSDegradationist')) {
					if (slave.voice !== 0) {
						vignettes.push({
							text: `一群兄弟会男孩发现那天是${his}的生日，就轮流打${him}的屁股，直到${he}没法坐下、${his}嗓子都哑了，`,
							type: "health",
							effect: -1,
						});
					}
					vignettes.push({
						text: `${he}得到一块拍板，并被命令向所有${his}顾客请求严厉的生日打屁股，`,
						type: "health",
						effect: -1,
					});
				}
				vignettes.push({
					text: `一位最喜欢的顾客轻松地打了${him}一顿生日屁股，还给了大笔小费，`,
					type: "cash",
					effect: 1,
				});
			}
			if (slave.geneticQuirks.neoteny === 2 && slave.visualAge < V.minimumSlaveAge && slave.assignment === window.Job.WHORE) {
				vignettes.push({
					text: `一名路过的游客以为${he}是个走失的孩子，给了${him}一些糖果，`,
					type: "devotion",
					effect: 0,
				});
			}
		}
		vignettes.push({
			text: `一位来访游客迷恋上了${him}，并给${him}带来了回头客生意，`,
			type: "cash",
			effect: 1,
		});
		vignettes.push({
			text: `一位显要市民租下${him}来举办他的生日派对，`,
			type: "cash",
			effect: 1,
		});
		vignettes.push({
			text: `一家在你的拱顶城市设有办事处的公司聘请了 ${him}，为其员工举办团建颜射派对，`,
			type: "rep",
			effect: 1,
		});
		vignettes.push({
			text: `一个男人拖着哭泣的妻子走过来，让她观看他与一个妓女发生关系，`,
			type: "rep",
			effect: 0,
		});
		if (V.seeDicks !== 100) {
			vignettes.push({
				text: `一个女人拖着她的愤怒丈夫一起来，好让他看着自己被妓女舔阴。`,
				type: "rep",
				effect: 0,
			});
		} else {
			vignettes.push({
				text: `一个男人拖着他的愤怒恋人一起来，好让他看着自己被妓女吸吮阴茎。`,
				type: "rep",
				effect: 0,
			});
		}
		vignettes.push({
			text: `${he} 整天被卖身之后睡去，梦见你爱着 ${him}，`,
			type: "devotion",
			effect: 1,
		});
		vignettes.push({
			text: `${he} 被卖去提供性服务一整天后睡着了，梦见你任由一位顾客伤害 ${him}，`,
			type: "devotion",
			effect: -1,
		});
		vignettes.push({
			text: `${he}整天被卖去提供性服务后入睡，梦见你保护${him}免受一名刻薄顾客的欺负，`,
			type: "trust",
			effect: 1,
		});
		vignettes.push({
			text: `${he} 整天被卖去提供性服务后睡着了，并梦见你永久卖掉了 ${him}，`,
			type: "trust",
			effect: -1,
		});
	} else if (slave.assignment === Job.PUBLIC || slave.assignment === Job.CLUB || slave.assignment === Job.DJ) {
		let seed = jsRandom(1, 10);
		switch (seed) {
			case 1:
				vignettes.push({
					text: `在 ${him} 的工作中，最有趣的事情是 ${he} 目睹了一场关于另一个荡妇的家庭纠纷，`,
					type: "rep",
					effect: 0,
				});
				break;
			case 2:
				vignettes.push({
					text: `${him}在工作中遇到的最有趣的事，是${he}看到一名${he}认识的春药成瘾者把自己卖为奴隶，`,
					type: "rep",
					effect: 0,
				});
				break;
			case 3:
				vignettes.push({
					text: `${him}上班时发生的最有趣的事，是${he}不得不移动，跟随<span class="green">最显赫的公民们</span>前往一个新近时髦的会堂，`,
					type: "rep",
					effect: 0,
				});
				break;
			case 4:
				vignettes.push({
					text: `${him}在工作中遇到的最有趣的事，是一名市民对${him}使用了新款改良性玩具，`,
					type: "rep",
					effect: 0,
				});
				break;
			case 5:
				vignettes.push({
					text: `${him}上班时遇到的最有趣的事，是被一对乱伦的市民当众使用，`,
					type: "rep",
					effect: 0,
				});
				break;
			case 6:
				vignettes.push({
					text: `在 ${him} 的工作中，最有趣的事情是 ${he} 看到一个臭名昭著的荡妇长大成人，开始用肛交交换春药，`,
					type: "rep",
					effect: 0,
				});
				break;
			case 7:
				vignettes.push({
					text: `${him}上班时遇到的最有趣的事，是${he}第一次看到一名公民在公共场合尝试女同性恋性爱，`,
					type: "rep",
					effect: 0,
				});
				break;
			case 8:
				vignettes.push({
					text: `${him}在工作中遇到的最有趣的事，是${he}看着一名市民陷入春药成瘾，`,
					type: "rep",
					effect: 0,
				});
				break;
			case 9:
				vignettes.push({
					text: `${him}上班时发生的最有趣的事，是${he}目睹了一名市民开始出现性瘾的苗头，`,
					type: "rep",
					effect: 0,
				});
				break;
			default:
				vignettes.push({
					text: `在 ${him} 的工作中，最有趣的事情是 ${he} 目睹了一位市民如此粗暴地使用公共妓女，以至于后来不得不支付赔偿金，`,
					type: "rep",
					effect: 0,
				});
				break;
		}
		seed = jsRandom(1, 5);
		switch (seed) {
			case 1:
				vignettes.push({
					text: `一位市民为了惩罚他的一个奴隶，将她绑在公众场合，靠近 ${slave.slaveName} 作为公共妓女的地方。这让 ${him} 那一天变得不那么受欢迎，`,
					type: "rep",
					effect: -1,
				});
				break;
			case 2:
				vignettes.push({
					text: `一位市民在 ${slave.slaveName} 作为公共妓女服务的地方附近，将他的一个奴隶与公众分享。这让 ${him} 那天变得不那么受欢迎，`,
					type: "rep",
					effect: -1,
				});
				break;
			case 3:
				vignettes.push({
					text: `一家私人妓院在${slave.slaveName}作为公共妓女服务的地方附近提供了一项促销活动。这让${him}当天变得不那么受欢迎，`,
					type: "rep",
					effect: -1,
				});
				break;
			case 4:
				vignettes.push({
					text: `一些自由的妓女在 ${slave.slaveName} 作为公共妓女的地方附近举办了一场春药街头派对。这让 ${him} 那天不太受欢迎，`,
					type: "rep",
					effect: -1,
				});
				break;
			default:
				vignettes.push({
					text: `一名违反合同的人被押送到${slave.slaveName}附近，当时他正作为公共荡妇服务，这使得${him}那天不太受欢迎，`,
					type: "rep",
					effect: -1,
				});
				break;
		}
		seed = jsRandom(1, 5);
		switch (seed) {
			case 1:
				vignettes.push({
					text: `${his}的一位老主顾离了婚，反复来找${him}寻求安慰，`,
					type: "rep",
					effect: 1,
				});
				break;
			case 2:
				vignettes.push({
					text: `${slave.slaveName}平时工作地点附近的一家夜店生意出了问题，`,
					type: "rep",
					effect: 1,
				});
				break;
			case 3:
				vignettes.push({
					text: `一个看起来像${him}的竞争对手妓女生病了，迫使顾客寻找替代品，`,
					type: "rep",
					effect: 1,
				});
				break;
			case 4:
				vignettes.push({
					text: `一位在 ${him} 附近工作的街头妓女被一位暴虐的市民狠狠殴打，不得不请假休息。竞争减少让 ${him} 获得了更多关注，`,
					type: "rep",
					effect: 1,
				});
				break;
			default:
				vignettes.push({
					text: `一批游客涌入生态建筑群的${his}区域，为${him}带来了一天的更多生意，`,
					type: "rep",
					effect: 1,
				});
				break;
		}

		if (slave.fetishKnown === 1) {
			switch (slave.fetish) {
				case "submissive":
					vignettes.push({
						text: `${he} 以${his}真诚的顺从给一位市民留下了深刻印象，`,
						type: "rep",
						effect: 1,
					});
					vignettes.push({
						text: `${he} 失去了一位暗中希望${him}能主动一点的主顾，`,
						type: "rep",
						effect: -1,
					});
					vignettes.push({
						text: `一个过分热切的施虐顾客对${him}动了手，粗暴程度超出了像${him}这样普通的顺从者所习惯的范围，`,
						type: "health",
						effect: -1,
					});
					break;
				case "cumslut":
					vignettes.push({
						text: `${he} 深深地被 ${his} 对他们精液的渴望所打动。`,
						type: "rep",
						effect: 1,
					});
					vignettes.push({
						text: `${he} 让一位直到 ${he} 展示了 ${hers} 之前都不知道自己的恋精癖有多严重的市民感到作呕，`,
						type: "rep",
						effect: -1,
					});
					vignettes.push({
						text: `${he} 无法控制${himself}，浪费了很多时间从其他奴隶肮脏的洞口吸吮精液,`,
						type: "rep",
						effect: -1,
					});
					break;
				case "humiliation":
					vignettes.push({
						text: `${he}赢得了一位市民的额外感激，这位市民直到${he}让他们尝试后，才知道自己有多喜欢公开性爱，`,
						type: "rep",
						effect: 1,
					});
					vignettes.push({
						text: `${he}让一名市民感到恶心，这人直到与${him}尝试公开性爱才知道自己有多反感露阴，`,
						type: "rep",
						effect: -1,
					});
					break;
				case "buttslut":
					if (canDoAnal(slave)) {
						vignettes.push({
							text: `${he} 从一位公民那里获得了额外的感激，这位公民在 ${he} 让他们尝试 ${hers} 之前，根本不知道自己有多么喜欢肛交。`,
							type: "rep",
							effect: 1,
						});
						vignettes.push({
							text: `${he} 让一位市民感到厌恶，这位市民直到 ${he} 让他们尝试与 ${his} 的屁股发生关系之前，都不知道肛交对他们有多大的吸引力。`,
							type: "rep",
							effect: -1,
						});
					}
					if (slave.butt >= 3) {
						vignettes.push({
							text: `${he}赢得了一位市民的额外感激，这位市民直到${he}给其跳了一场终生难忘的膝上舞，才知道自己有多喜欢大屁股，`,
							type: "rep",
							effect: 1,
						});
					}
					if (slave.behavioralFlaw === "arrogant") {
						vignettes.push({
							text: `${he}想要在肛门处进行，以至于${he}因要求肛交而惹恼了不止几个市民，`,
							type: "rep",
							effect: -1,
						});
					}
					vignettes.push({
						text: `${he}赢得了一位欣赏美臀的市民的额外感激，即便那是禁止触碰的，`,
						type: "rep",
						effect: 1,
					});
					vignettes.push({
						text: `${he}让一名市民感到恶心，这人直到把手放到${hers}身上才知道自己有多受不了屁股，`,
						type: "rep",
						effect: -1,
					});
					break;
				case "boobs":
					vignettes.push({
						text: `${he} 因仅仅通过吮吸 ${his} 的乳头而达到高潮，深深打动了一位市民，`,
						type: "rep",
						effect: 1,
					});
					vignettes.push({
						text: `${he} 让一位在尝试乳头戏之前并不知道自己对这种玩法毫无兴趣的女性市民感到失望，`,
						type: "rep",
						effect: -1,
					});
					if (slave.nipples === "fuckable") {
						vignettes.push({
							text: `${he} 给一对市民留下了深刻的印象，因为几乎因一系列强烈的高潮而晕厥过去，这些高潮来自于被 ${his} 的乳头虐待，`,
							type: "rep",
							effect: 2,
						});
					}
					break;
				case "sadist":
					vignettes.push({
						text: `${he}令一位公民印象深刻，此人把自己的奴隶带来交给${him}，借${his}的施虐癖好加以虐待，`,
						type: "rep",
						effect: 1,
					});
					vignettes.push({
						text: `一名市民带来自己的奴隶供${him}虐待，但这一幕却令人倒胃口，`,
						type: "rep",
						effect: -1,
					});
					break;
				case "masochist":
					vignettes.push({
						text: `${he} 帮助一位市民发现了一种新癖好，当他们不小心伤害到 ${him} 时， ${he} 会因此达到高潮，`,
						type: "rep",
						effect: 1,
					});
					vignettes.push({
						text: `${he}打扰了一位市民，意外地通过高潮伤害了${him}，`,
						type: "rep",
						effect: -1,
					});
					vignettes.push({
						text: `一群过度狂热的市民轮奸 ${him} 时，听到 ${him} 因受虐而性奋，变得过于激动，结果让 ${him} 酸痛受伤，`,
						type: "health",
						effect: -1,
					});
					break;
				case "dom":
					vignettes.push({
						text: `${he} 让一位女性公民变成了${his} bitch。幸运的是，这位公民想成为${his} bitch，并回来要了更多`,
						type: "rep",
						effect: 1,
					});
					vignettes.push({
						text: `${he} 不小心以 ${his} 的性支配力压垮了一名公民，`,
						type: "rep",
						effect: -1,
					});
					break;
				case "pregnancy":
					vignettes.push({
						text: `${he} 从一位市民那里赢得了额外的感激，对方原本不知道自己有多喜欢怀孕游戏，直到 ${he} 恳求他们让 ${him} 怀孕，`,
						type: "rep",
						effect: 1,
					});
					vignettes.push({
						text: `${he}让一位公民感到恶心，这位公民此前不知道自己有多反感怀孕玩法，直到${he}乞求他们让${him}怀上孩子，`,
						type: "rep",
						effect: -1,
					});
					break;
			}
		}
		switch (slave.behavioralFlaw) {
			case "arrogant":
				vignettes.push({
					text: `${he} 设法让一名市民觉得 ${he} 认为 ${himself} 比他们更优秀，`,
					type: "rep",
					effect: -1,
				});
				break;
			case "bitchy":
				vignettes.push({
					text: `${he} 在与 ${him} 发生关系后，对一名市民说了令人感到被贬低的话，`,
					type: "rep",
					effect: -1,
				});
				vignettes.push({
					text: `${he}被一位市民扇了一巴掌，因为对方对${his}的粗鲁言论感到愤怒，`,
					type: "health",
					effect: -1,
				});
				break;
			case "odd":
				vignettes.push({
					text: `${he} 用 ${his} 紧张的抽搐惹恼了一位潜在市民，`,
					type: "rep",
					effect: -1,
				});
				break;
			case "hates men":
				vignettes.push({
					text: `${his} 对男性的厌恶在不恰当的时机浮现，惹怒了一名男性市民，`,
					type: "rep",
					effect: -1,
				});
				break;
			case "hates women":
				vignettes.push({
					text: `${his} 对女性的厌恶在不恰当的时机浮现，惹怒了一名女性市民，`,
					type: "rep",
					effect: -1,
				});
				break;
			case "gluttonous":
				vignettes.push({
					text: `${he}用餐时无意间逗留过久，错过了一位市民的预约，`,
					type: "rep",
					effect: -1,
				});
				break;
			case "anorexic":
				vignettes.push({
					text: `${his} 的暴食症在极其不合适的时刻发作，让一位市民失去兴致，`,
					type: "rep",
					effect: -1,
				});
				break;
			case "devout":
				vignettes.push({
					text: `一名公民撞见 ${him} 正一边向 ${himself} 祈祷，一边将自己插入 ${him}，顿时兴致全无，`,
					type: "rep",
					effect: -1,
				});
				vignettes.push({
					text: `${he}试图向一名公民传教${his}的信仰，结果对方愤然离去，`,
					type: "rep",
					effect: -1,
				});
				break;
			case "liberated":
				vignettes.push({
					text: `${he}对一名无礼的市民没有礼貌，因为${he}觉得这很公平，`,
					type: "rep",
					effect: -1,
				});
				break;
		}
		switch (slave.sexualFlaw) {
			case "hates oral":
				vignettes.push({
					text: `${he} 在试图深喉一名市民时呕吐起来，`,
					type: "rep",
					effect: -1,
				});
				break;
			case "hates anal":
				vignettes.push({
					text: `${he} 在一个不享受疼痛的市民身上接受肛交时哭泣，`,
					type: "rep",
					effect: -1,
				});
				break;
			case "hates penetration":
				vignettes.push({
					text: `${he} 在与喜欢双方自愿性爱的市民交欢并被猛烈抽插时哭泣，`,
					type: "rep",
					effect: -1,
				});
				break;
			case "shamefast":
				vignettes.push({
					text: `${he} 哭着，一名市民打量着${him}，`,
					type: "rep",
					effect: -1,
				});
				vignettes.push({
					text: `${he} 脱衣太慢，以至于一个发情的市民对${him}放弃了，`,
					type: "rep",
					effect: -1,
				});
				vignettes.push({
					text: `一名市民对${he}脱衣太慢感到不耐烦，扯掉了${his}的衣服并对${him}动了粗，`,
					type: "health",
					effect: -1,
				});
				break;
			case "idealistic":
				vignettes.push({
					text: `${he}在向一位市民解释与${him}发生性关系是免费的时哭了起来，`,
					type: "rep",
					effect: -1,
				});
				break;
			case "repressed":
				vignettes.push({
					text: `${he} 误解了一位市民的淫秽请求，让对方兴致全无，`,
					type: "rep",
					effect: -1,
				});
				break;
			case "apathetic":
				vignettes.push({
					text: `${he}未能注意到当一名市民达到高潮时，`,
					type: "rep",
					effect: -1,
				});
				break;
			case "neglectful":
				vignettes.push({
					text: `${he} 带着一个否认癖者三次达到高潮，而自己却没有射精 ${himself}，彻底地给他们留下了深刻印象，`,
					type: "rep",
					effect: 3,
				});
				break;
			case "cum addict":
				vignettes.push({
					text: `${he}如此专注于吸吮客户的精液，以至于${he}成功地让他们多次达到高潮，等感觉回到腿上时，赢得了他们的赞赏，`,
					type: "rep",
					effect: 3,
				});
				break;
			case "anal addict":
				vignettes.push({
					text: `${he}在${his}的肛门里承受了一长串令人叹为观止的阴茎，远远超出了大多数人会因疼痛而昏厥的程度，`,
					type: "rep",
					effect: 3,
				});
				break;
			case "attention whore":
				vignettes.push({
					text: `${he} 因让上级注意到一位精明的商人而获得了额外的感激，`,
					type: "rep",
					effect: 3,
				});
				break;
			case "breast growth":
				vignettes.push({
					text: `${he} 从一位从未意识到胸部发育让自己如此兴奋的市民那里获得了额外的好感,`,
					type: "rep",
					effect: 3,
				});
				break;
			case "abusive":
				vignettes.push({
					text: `${he}如此凶狠地羞辱一名竞争对手公务员，以至于一个爱看女人打架的人当场就拉走了${him}，`,
					type: "rep",
					effect: 3,
				});
				break;
			case "malicious":
				vignettes.push({
					text: `${he}赢得了一名受虐狂的额外感激，他喜欢${he}描摹${his}伤疤的方式，还添了几道新伤，`,
					type: "rep",
					effect: 3,
				});
				break;
			case "self hating":
				vignettes.push({
					text: `面对 ${he} 把所有扔向 ${him} 的东西都视若无睹的样子，就像一群市民没有受到任何干扰，尽管其中有一人表现得比他表现出来的更享受，之后还去了 ${him} 找乐子，`,
					type: "rep",
					effect: 3,
				});
				break;
			case "breeder":
				vignettes.push({
					text: `${his}对怀孕的痴迷为${him}赢得了一名有强烈怀孕恋物癖男子的额外感激，`,
					type: "rep",
					effect: 3,
				});
				break;
		}
		switch (slave.behavioralQuirk) {
			case "confident":
				vignettes.push({
					text: `${he} 坚定地向前推进，带着一个犹豫的市民，让他们与 ${him} 发生关系，`,
					type: "rep",
					effect: 1,
				});
				break;
			case "cutting":
				vignettes.push({
					text: `${he}对一位男性市民说了如此精彩刻薄的话，以至于一位女性旁观者当场就带走了${him}，`,
					type: "rep",
					effect: 1,
				});
				break;
			case "funny":
				vignettes.push({
					text: `${he} 让一群市民笑得前仰后合，其中一人后来还来找 ${him} 发生性关系，`,
					type: "rep",
					effect: 1,
				});
				break;
			case "fitness":
				vignettes.push({
					text: `${he} 参与了一场马拉松式的群交轮奸，持续时间远远超出了大多数人会昏倒的程度，`,
					type: "rep",
					effect: 1,
				});
				break;
			case "adores women":
				vignettes.push({
					text: `${he} 与一位常来的女主顾建立了私人友谊，`,
					type: "rep",
					effect: 1,
				});
				vignettes.push({
					text: `${he} 崇慕地亲吻了一位当地社交名媛的脚，后者给了 ${him} 一笔丰厚的小费，`,
					type: "cash",
					effect: 1,
				});
				break;
			case "adores men":
				vignettes.push({
					text: `${he} 与一位常来的男主顾建立了私人友谊，`,
					type: "rep",
					effect: 1,
				});
				vignettes.push({
					text: `${he} 几乎崇拜一位小有名气的名人，热情地舔舐他的阴茎，并用他的精液覆盖 ${himself} 的身体,`,
					type: "rep",
					effect: 1,
				});
				break;
			case "insecure":
				vignettes.push({
					text: `${he}成功让一位老主顾相信${he}在情感上依赖自己，`,
					type: "rep",
					effect: 1,
				});
				break;
			case "sinful":
				vignettes.push({
					text: `${he} 帮助一位市民通过与友善邻居的妓女发生关系克服了宗教上的困扰,`,
					type: "rep",
					effect: 1,
				});
				break;
			case "advocate":
				vignettes.push({
					text: `${he} 成功地说服了一位犹豫不决的潜在市民，认为与公共妓女发生关系并没有什么不妥,`,
					type: "rep",
					effect: 1,
				});
				vignettes.push({
					text: `${he} 成功说服了一位持怀疑态度的商人，让他相信使用奴隶的好处，`,
					type: "rep",
					effect: 1,
				});
				vignettes.push({
					text: `${his}对奴隶制优点的热情讨论说服了一名年轻女子卖身为奴，所以新主人给了你一笔介绍费，`,
					type: "cash",
					effect: 1,
				});
				break;
		}
		switch (slave.sexualQuirk) {
			case "gagfuck queen":
				vignettes.push({
					text: `${he} 赢得了一个痴迷于塞口性交的市民的额外感激，`,
					type: "rep",
					effect: 1,
				});
				break;
			case "painal queen":
				vignettes.push({
					text: `${he} 赢得了一个痴迷于疼痛肛交的市民的额外感激，`,
					type: "rep",
					effect: 1,
				});
				break;
			case "strugglefuck queen":
				vignettes.push({
					text: `${he} 赢得了一个痴迷于挣扎性交的市民的额外感激，`,
					type: "rep",
					effect: 1,
				});
				break;
			case "tease":
				vignettes.push({
					text: `${he}说服了一位从未与街头妓女发生过关系的市民，用一些真正令人着迷的调情去光顾${him}，`,
					type: "rep",
					effect: 1,
				});
				vignettes.push({
					text: `几名派对参与者对${his}挑逗性的戏弄印象深刻，以至于把${his}的机智妙语转述给了朋友，`,
					type: "rep",
					effect: 1,
				});
				vignettes.push({
					text: `几名参加聚会的人对${his}挑逗性的撩拨印象深刻，以至于给${him}留下了一笔丰厚的小费，`,
					type: "cash",
					effect: 1,
				});
				break;
			case "romantic":
				vignettes.push({
					text: `一名市民迷恋上了${him}，因为他们确信${he}也迷恋着自己，`,
					type: "rep",
					effect: 1,
				});
				break;
			case "perverted":
				vignettes.push({
					text: `${he} 因进行了一种此前闻所未闻的性行为而获得了一些短暂的恶名，`,
					type: "rep",
					effect: 1,
				});
				break;
			case "caring":
				vignettes.push({
					text: `${he}临时充当了一位婚姻有问题的市民的倾诉对象，`,
					type: "rep",
					effect: 1,
				});
				vignettes.push({
					text: `一位市民被${his}善良体贴的举止所打动，于是向${him}求婚，并提出带${him}离开。当${he}拒绝时，他们坚持要求给${him}一笔可观的小费，`,
					type: "cash",
					effect: 1,
				});
				break;
			case "unflinching":
				vignettes.push({
					text: `${he}毫无困难地服从了你的一位公民极其虐待性的命令，让他对这次经历赞不绝口，`,
					type: "rep",
					effect: 1,
				});
				break;
		}

		if (slave.counter.pitKills > 0) {
			vignettes.push({
				text: `${he}赢得了一名痴迷于${he}是杀手这一事实的市民的额外感激，`,
				type: "rep",
				effect: 1,
			});
		}
		if (slave.counter.oral > 500) {
			vignettes.push({
				text: `一名沉迷堕落的市民痴迷于把${his}的口交里程推到尽可能高，`,
				type: "rep",
				effect: 1,
			});
		}
		if (slave.counter.anal > 500 && slave.anus > 0) {
			vignettes.push({
				text: `一个市民被贬低后变得沉迷于尽可能提高 ${his} 的肛交里程数，`,
				type: "rep",
				effect: 1,
			});
		}
		if (slave.counter.vaginal > 500 && slave.vagina > 0) {
			vignettes.push({
				text: `一个市民被贬低后变得沉迷于尽可能提高 ${his} 的阴道里程数，`,
				type: "rep",
				effect: 1,
			});
		}
		if (slave.race === "catgirl" && V.seeCats === 1) {
			vignettes.push({
				text: `一名市民被${his}的猫科特征迷住了，当众对${him}进行了一番亲密的检查，`,
				type: "rep",
				effect: 1,
			});
			vignettes.push({
				text: `一名市民嘲笑${his}奇特的猫样特征，使${him}在几个小时内成了霸凌目标，`,
				type: "rep",
				effect: -1,
			});
		}
		if (slave.devotion > 95) {
			vignettes.push({
				text: `${he} 极力推动${himself}去取悦一位品味令${him}作呕的市民，`,
				type: "rep",
				effect: 1,
			});
		} else if (slave.devotion < -50) {
			vignettes.push({
				text: `${his} 因被卖作性交易而产生的愤怒，让一位市民在还没能与 ${him} 发生关系之前就失去了兴趣，`,
				type: "rep",
				effect: -1,
			});
		} else if (slave.devotion <= 20) {
			vignettes.push({
				text: `${he} 珍视着一位市民送给 ${him} 的爱情信物，${he} 被欺骗以为 ${his} 的感情是真的，`,
				type: "devotion",
				effect: -1,
			});
		}
		if (slave.trust > 95) {
			vignettes.push({
				text: `${he} 极力推动${himself}接受一位品味令${him}害怕的市民，`,
				type: "rep",
				effect: 1,
			});
		} else if (slave.trust < -50) {
			vignettes.push({
				text: `${his}因被迫提供${himself}用于性交易而感到的泪眼汪汪的恐惧，让一位市民在能fuck${him}之前就失去了兴趣,`,
				type: "rep",
				effect: -1,
			});
		}
		if (slave.trust < -20) {
			vignettes.push({
				text: `一位自认为是奴隶训练师的顾客注意到了${his}的恐惧，并决定利用${him}来练习他的‘奴隶低语’技巧，`,
				type: "rep",
				effect: 1,
			});
		}
		if (slave.rules.living === "luxurious") {
			vignettes.push({
				text: `${he}睡了真正完美的一夜，这让${him}一整天都心情良好，`,
				type: "rep",
				effect: 1,
			});
		} else if (slave.rules.living === "spare") {
			if (canHear(slave)) {
				vignettes.push({
					text: `${he} 在嘈杂的宿舍里没睡好，这让 ${his} 一整天的努力都打了折扣，`,
					type: "rep",
					effect: -1,
				});
			} else {
				vignettes.push({
					text: `宿舍里的噪音不可能打扰${his}的睡眠，所以${he}睡得比${he}原本能睡的好得多，`,
					type: "rep",
					effect: 1,
				});
			}
		}
		if (slave.rules.release.masturbation === 1) {
			vignettes.push({
				text: `有公民问${he}是否自慰，然后花了整整一个小时模仿着${he}描述的方式手淫，`,
				type: "rep",
				effect: 1,
			});
		} else {
			vignettes.push({
				text: `一位市民问${he}是否自慰，当${he}诚实地回答时，似乎感到失望，`,
				type: "rep",
				effect: 0,
			});
		}
		if (App.Utils.hasNonassignmentSex(slave)) {
			vignettes.push({
				text: `一名深柜女市民询问了${his}与其他奴隶的性生活，并被${his}的回答深深吸引，`,
				type: "rep",
				effect: 1,
			});
		}
		if (slave.health.condition > 80) {
			vignettes.push({
				text: `一位医疗领域的潜在公民对${his}的健康状况着迷，花在检查${him}上的时间几乎和与${him}做爱的时间一样多，`,
				type: "rep",
				effect: 1,
			});
		} else if (slave.health.condition < -35) {
			vignettes.push({
				text: `${he}引起了惊慌的奴隶主的注意。他不知道${he}是被奴役的，于是提出要奴役${him}，这样他就能照顾${him}恢复健康。${He}考虑了一下，`,
				type: "devotion",
				effect: -1,
			});
		}
		if (arcInfo.fsActive('FSHedonisticDecadence')) {
			if (slave.weight < 10) {
				vignettes.push({
					text: `${he}赢得了一位想念腰部没有赘肉的${boy}的市民的额外感激，`,
					type: "rep",
					effect: 0,
				});
			} else if (slave.weight < 95) {
				vignettes.push({
					text: `一位潜在公民告诉 ${him}，他们期待在 ${he} 体重增加更多之后光顾 ${him}，`,
					type: "rep",
					effect: 0,
				});
			} else {
				vignettes.push({
					text: `${he} 从一位喜欢又大又软胸部的市民那里获得了额外的感激`,
					type: "rep",
					effect: 0,
				});
			}
			if (slave.weight > 30) {
				vignettes.push({
					text: `${he} 从一位享受 ${his} 中间部位在与 ${him} 交配时摇晃方式的市民那里获得了额外的感激，`,
					type: "rep",
					effect: 0,
				});
			}
		} else {
			if (slave.weight > 95) {
				vignettes.push({
					text: `一位潜在公民告诉 ${him}，他们期待在 ${he} 减掉很多体重之后光顾 ${him}，`,
					type: "rep",
					effect: 0,
				});
			} else if (slave.weight > 30) {
				vignettes.push({
					text: `一位潜在公民告诉${him}，他们很期待在${he}瘦一些后光顾${him}，`,
					type: "rep",
					effect: 0,
				});
			} else if (slave.weight <= -30) {
				vignettes.push({
					text: `一位潜在公民告诉${him}，他们很期待在${he}长胖一些后光顾${him}，`,
					type: "rep",
					effect: 0,
				});
			} else if (slave.weight < -95) {
				vignettes.push({
					text: `一位潜在公民告诉 ${him}，他们期待在 ${he} 体重增加很多之后光顾 ${him}，`,
					type: "rep",
					effect: 0,
				});
			}
		}
		if (slave.drugs === "testicle enhancement") {
			vignettes.push({
				text: `${he}在公共场合承受了它，伴随${his}大量射精吸引了更多市民，`,
				type: "rep",
				effect: 1,
			});
		} else if (slave.drugs === "hyper testicle enhancement") {
			vignettes.push({
				text: `${he}用${his}的大量精液把一名女性市民的肚子灌得鼓胀，这让她向那些想显得怀孕却不想真的怀孕的女孩推荐你的奴隶，`,
				type: "rep",
				effect: 1,
			});
		}
		if (slave.aphrodisiacs > 1 || slave.inflationType === "aphrodisiac") {
			vignettes.push({
				text: `${his}因${his}极高的催情剂剂量而可怜巴巴地乞求性爱，这让一名市民兴致全无，`,
				type: "rep",
				effect: -1,
			});
		}
		if (slave.inflationType === "aphrodisiac") {
			vignettes.push({
				text: `${his} 哀求性地乞求性爱，加上 ${his} 膨胀的腹部，让一位喜欢绝望妓女的市民感到满意,`,
				type: "rep",
				effect: 1,
			});
			vignettes.push({
				text: `${his}可怜巴巴地乞求性爱，再加上${his}胀大的肚子，吓坏了一位公民，他没想到一个${boy}能堕落到如此地步，`,
				type: "rep",
				effect: -1,
			});
		}
		if (slave.addict > 50) {
			vignettes.push({
				text: `${he}因催情剂剂量之间的低谷而严重走神，让一名市民失望，`,
				type: "rep",
				effect: -1,
			});
		}
		if (slave.bellyPreg >= 10000 || slave.bellyImplant >= 10000) {
			vignettes.push({
				text: `${he}赢得了一位市民的额外感激，这位市民最喜欢做的莫过于搂着${his}隆起的肚子依偎，`,
				type: "rep",
				effect: 1,
			});
			vignettes.push({
				text: `与一个喜欢和怀孕后期的${boy}进行粗暴激烈性爱的男人共度一夜，让${him}付出了代价。`,
				type: "health",
				effect: -1,
			});
		}
		if (slave.bellyFluid >= 5000) {
			vignettes.push({
				text: `${he}赢得了一位市民的额外感激，这位市民很喜欢${his}的肚子在挑逗下晃动起伏的样子，`,
				type: "rep",
				effect: 1,
			});
			vignettes.push({
				text: `${he} 让一名市民感到厌恶，当他们的暴力行为导致 ${him} 释放出 ${his} 所含的 ${slave.inflationType} 沾满他们全身时，`,
				type: "rep",
				effect: -2,
			});
		}
		if ((slave.hormoneBalance >= 100 || slave.ballType === "sterile") && !canAchieveErection(slave)) {
			if (slave.dick > 0) {
				vignettes.push({
					text: `${he} 让一位确信自己能让 ${slave.slaveName} 的阴茎勃起的市民感到失望，`,
					type: "rep",
					effect: -1,
				});
				vignettes.push({
					text: `${he} 从一名似乎不为 ${his} 疲软的阴茎所惧的市民那里获得了额外感激，`,
					type: "rep",
					effect: 1,
				});
			}
		} else if (slave.hormoneBalance <= -100 && slave.dick === 0) {
			vignettes.push({
				text: `${he}赢得了一位女性市民的额外感激，她非常喜爱${slave.slaveName}激素疗法所产生的男性气质，`,
				type: "rep",
				effect: 1,
			});
		}
		if (slave.dick > 0) {
			if (canPenetrate(slave)) {
				vignettes.push({
					text: `${he}因一位市民的额外感激而获得，这位市民喜欢看到他的妻子被一个 dick${boy}妓女fuck。`,
					type: "rep",
					effect: 1,
				});
				if (slave.dick > 3) {
					vignettes.push({
						text: `${he} 因满足了一位喜欢大而坚硬阴茎的女性市民而获得了额外的感激，且无法撒谎，`,
						type: "rep",
						effect: 1,
					});
					vignettes.push({
						text: `${he}无意中抢了一名带着女友的男性市民的风头，从而惹恼了他，`,
						type: "rep",
						effect: -1,
					});
				}
			}
			if (slave.scrotum === 0) {
				if (slave.genes === "XY") {
					if (canTalk(slave)) {
						vignettes.push({
							text: `一位医生让 ${him} 详细描述阉割过程，并对 ${his} 睾丸原先所在处的小疤痕着迷不已，`,
							type: "rep",
							effect: 1,
						});
					}
					vignettes.push({
						text: `一名奴隶训练师指出${him}是阉割手术做得好的奴隶范例，`,
						type: "rep",
						effect: 1,
					});
				}
				if (slave.balls > 0) {
					vignettes.push({
						text: `一名公民对${his}的射精能力感到惊喜，`,
						type: "rep",
						effect: 1,
					});
				}
			}
		}
		if (slave.balls > 0) {
			if (slave.scrotum > 3) {
				vignettes.push({
					text: `${he} 让一位想让 ${him} 看起来像自然女孩的公民失望了，因为 ${his} 的睾丸太大，藏不住，`,
					type: "rep",
					effect: -1,
				});
			}
			if (slave.scrotum > 0) {
				vignettes.push({
					text: `一名特别残忍的市民试图阉割${him}，但${he}成功击退了他，`,
					type: "health",
					effect: -1,
				});
			}
		}
		if (slave.vagina >= 0) {
			if (slave.genes === "XY") {
				vignettes.push({
					text: `一位整形外科医生公开称赞${him}的${his}精心打造的阴道，`,
					type: "rep",
					effect: 1,
				});
			}
		}
		if (canDoVaginal(slave)) {
			if (slave.vagina === 1) {
				vignettes.push({
					text: `${he}从一位特别喜欢${him}的市民那里得到了额外的关注，这位市民想尽可能多地与${his}的阴道发生关系，趁它还紧致的时候，`,
					type: "rep",
					effect: 1,
				});
			} else if (slave.vagina > 2) {
				vignettes.push({
					text: `${he} 让一位公民感到失望，因为 ${his} 的大阴户太大，他的小鸡无法满足。`,
					type: "rep",
					effect: -1,
				});
				if (slave.behavioralQuirk === "cutting" && slave.intelligence + slave.intelligenceImplant > 50) {
					vignettes.push({
						text: `${he} 帮助一位市民发现了一种新的癖好，当他们的阴茎太小无法满足 ${his} 大大的阴道时，就做出尖锐的评论。`,
						type: "rep",
						effect: 1,
					});
				} else if (slave.behavioralFlaw === "bitchy") {
					vignettes.push({
						text: `${he}惹恼了一名男性市民，因为${his}抱怨他们太小，无法取悦${him}，`,
						type: "rep",
						effect: -2,
					});
				}
			}
		}
		if (canDoAnal(slave)) {
			if (slave.anus === 1) {
				vignettes.push({
					text: `${he}从一位特别喜欢${his}的肛门的市民那里得到了额外的关注，这位市民想尽可能多地与它发生关系，趁它还紧致的时候，`,
					type: "rep",
					effect: 1,
				});
			} else if (slave.anus > 2) {
				vignettes.push({
					text: `${he} 让一位公民感到失望，因为 ${his} 的屁股太大了，而 ${he} 的鸡却太小了，`,
					type: "rep",
					effect: -1,
				});
			}
		}
		if (slave.visualAge > 40) {
			if (slave.face > 10 && slave.race === "asian") {
				vignettes.push({
					text: `${he} 从一位喜欢保养得宜的亚洲女性的市民那里获得了额外的感激，`,
					type: "rep",
					effect: 1,
				});
			}
			vignettes.push({
				text: `${he} 额外赢得了一位有严重恋母情结的市民的感激，`,
				type: "rep",
				effect: 1,
			});
		}
		if (slave.face > 40) {
			vignettes.push({
				text: `${he} 因一位被 ${his} 的美貌所震慑而决定寻找一个更普通的妓女而失去了一位潜在的公民,`,
				type: "rep",
				effect: -1,
			});
		} else if (slave.face < -10) {
			vignettes.push({
				text: `${he} 从一位缺乏自信、更习惯于家常妓女的市民那里获得了额外的感激，`,
				type: "rep",
				effect: 1,
			});
		}
		if (slave.prestigeDesc ==="$He was once a B-list actress, but fell on hard times and drug addiction and was recently enslaved due to debt.") {
			vignettes.push({
				text: `${he}模仿${he}曾饰演过的角色之一，来取悦${his}的一名粉丝，`,
				type: "rep",
				effect: 1,
			});
		}
		if (slave.lips > 70) {
			vignettes.push({
				text: `${he}赢得了一位喜欢非性意味地玩弄${his}嘴唇的市民的额外感激（别问），`,
				type: "rep",
				effect: 1,
			});
		}
		if (slave.piercing.lips.weight > 0) {
			vignettes.push({
				text: `${he}被一位喜欢${his}唇环在自己阴茎上感觉的市民强烈推荐，`,
				type: "rep",
				effect: 1,
			});
			if (slave.piercing.lips.weight > 1) {
				vignettes.push({
					text: `一名市民的阴毛被${his}的唇钉勾住了，`,
					type: "rep",
					effect: -1,
				});
			}
		}
		if (!canTalk(slave)) {
			vignettes.push({
				text: `${he}给一位不知道不会说话的${boy}能有多令人放松的市民留下了深刻印象，`,
				type: "rep",
				effect: 1,
			});
		}
		if (slave.muscles > 95) {
			vignettes.push({
				text: `${he}给一位公民留下了深刻印象，这位公民迫不及待地想与${him}分享锻炼计划，以至于差点忘了和${him}做爱，`,
				type: "rep",
				effect: 1,
			});
			vignettes.push({
				text: `${he} 从一位喜欢能 ${boy} 在性交前后将她举起来的女性市民那里获得了额外的感激。`,
				type: "rep",
				effect: 1,
			});
			vignettes.push({
				text: `${he} 不小心透露 ${he} 比他强壮得多，让一名市民感到失望，`,
				type: "rep",
				effect: -1,
			});
		}
		if (slave.lactation > 0) {
			vignettes.push({
				text: `${he} 为一名市民商务会议上供应的咖啡提供了鲜奶，`,
				type: "rep",
				effect: 1,
			});
			vignettes.push({
				text: `${he} 在一家时髦的生态建筑咖啡店里供应新鲜牛奶，`,
				type: "rep",
				effect: 1,
			});
		}
		if (slave.boobs >= 1800) {
			if (slave.fetish === "boobs") {
				vignettes.push({
					text: `${his}巨大的乳房和频繁的乳交高潮使${him}在当地非常受欢迎，`,
					type: "cash",
					effect: 1,
				});
			}
			vignettes.push({
				text: `${his} 巨大的乳房吸引了许多乳房癖者，以至于 ${he} 都数不清 ${he} 已经为他们做了多少次乳房性交。`,
				type: "rep",
				effect: 1,
			});
		}
		if (!canMove || (!canWalk(slave) && canMove(slave) && slave.rules.mobility === "restrictive")) {
			vignettes.push({
				text: `${his}行动不便，严重妨碍了${his}取悦市民的尝试，`,
				type: "rep",
				effect: -1,
			});
		} else {
			if (slave.boobs >= 1500 && slave.boobsImplant === 0) {
				vignettes.push({
					text: `一个年轻的市民说服 ${him} 跳绳，好让他们看着 ${his} 那巨大的天然胸部来回晃动。`,
					type: "rep",
					effect: 1,
				});
			}
		}
		if (isAmputee(slave)) {
			vignettes.push({
				text: `${he} 让一位以为会享受与四肢截肢者发生关系的市民感到失望，但结果却让他感到作呕，`,
				type: "rep",
				effect: -1,
			});
		}
		if (getLimbCount(slave, 2) > 0) {
			vignettes.push({
				text: `一名奇怪的市民看到${his}的假肢后兴奋不已，`,
				type: "rep",
				effect: 1,
			});
			vignettes.push({
				text: `一名市民一想到${his}的基础假肢就感到恶心，`,
				type: "rep",
				effect: -1,
			});
			vignettes.push({
				text: `一名市民对${his}的假肢感到反感，`,
				type: "rep",
				effect: -1,
			});
		}
		if (getLimbCount(slave, 3) > 0) {
			vignettes.push({
				text: `一名市民被${his}振动指尖激起了兴奋，`,
				type: "rep",
				effect: 1,
			});
			vignettes.push({
				text: `一名公民对和装有义肢的奴隶发生性关系这一想法无动于衷，`,
				type: "rep",
				effect: 0,
			});
			vignettes.push({
				text: `一名公民对${his}粗糙的人造肢体感到反感，`,
				type: "rep",
				effect: -1,
			});
		}
		if (getLimbCount(slave, 4) > 0) {
			vignettes.push({
				text: `一名奇怪的市民看到${his}的人造肢体后兴奋不已，`,
				type: "rep",
				effect: 1,
			});
			vignettes.push({
				text: `一名公民对和装有义肢的奴隶发生性关系这一想法无动于衷，`,
				type: "rep",
				effect: 0,
			});
			vignettes.push({
				text: `一名市民看到${his}的假肢就感到反感，`,
				type: "rep",
				effect: -1,
			});
		}
		if (getLimbCount(slave, 5) > 0) {
			vignettes.push({
				text: `一名公民想到与有假肢的奴隶发生性关系就很兴奋，但被${his}的战斗假肢吓退了，`,
				type: "rep",
				effect: -1,
			});
			vignettes.push({
				text: `一名公民对和装有义肢的奴隶发生性关系这一想法无动于衷，`,
				type: "rep",
				effect: 0,
			});
			vignettes.push({
				text: `一名公民被${his}战斗义肢吓得够呛，`,
				type: "rep",
				effect: -1,
			});
		}
		if (getLimbCount(slave, 6) > 0) {
			vignettes.push({
				text: `一名市民对 ${his} 的机械肢体着迷，花在仔细端详它们上的时间几乎和与 ${him} 性交的时间一样多，`,
				type: "rep",
				effect: 1,
			});
			vignettes.push({
				text: `一名市民一想到要与经过赛博改造的奴隶发生性关系就兴奋不已，`,
				type: "rep",
				effect: 1,
			});
			vignettes.push({
				text: `一名公民看到 ${his} 的机械义肢后大为惊惧，被吓跑了，`,
				type: "rep",
				effect: -1,
			});
		}
		if (slave.heels === 1 && shoeHeelCategory(slave) === 0) {
			vignettes.push({
				text: `${he}吸引了一名新主顾，此人以前从未真正考虑过肛交，直到看见${him}爬行时${his}肛门毫无防备，`,
				type: "rep",
				effect: 1,
			});
		}
		if (slave.chastityVagina === 1) {
			vignettes.push({
				text: `一位犹豫不决的市民对${his}的阴道无法使用感到失望，于是决定尝试${his}的嘴，`,
				type: "rep",
				effect: 1,
			});
			if (slave.chastityAnus !== 1) {
				vignettes.push({
					text: `一位犹豫不决的市民对${his}的阴道无法使用感到失望，于是决定尝试${his}的屁股，`,
					type: "rep",
					effect: 1,
				});
			}
		}
		if (slave.collar === "shock punishment") {
			vignettes.push({
				text: `一名市民发现他视频屏幕的遥控器也能控制${his}的电击项圈，`,
				type: "trust",
				effect: -1,
			});
		}
		if (slave.fetish === Fetish.MINDBROKEN) {
			vignettes.push({
				text: `一名公民非常享受能够随心所欲地对待 ${him} 而不会引起任何反应，`,
				type: "rep",
				effect: 1,
			});
		}
		if (slave.intelligence + slave.intelligenceImplant < -50) {
			vignettes.push({
				text: `一个低阶层的市民，本不该和 ${him} 发生关系，却成功欺骗 ${him} 和他发生关系。`,
				type: "rep",
				effect: -1,
			});
		}
		if (slave.accent > 2) {
			vignettes.push({
				text: `一位富有的移民听到有人会说他的母语，高兴得雇了${him}整整一周，`,
				type: "rep",
				effect: 1,
			});
		}
		if (slave.face > 10 && canDoAnal(slave)) {
			if (slave.dick > 0) {
				if (slave.fetish === "buttslut" && jsRandom(0, 100) < 50) {
					vignettes.push({
						text: `一位市民被 ${his} 的阴茎吓了一跳，所以 ${he} 隐藏了它，并在不触碰它的情况下享受了肛交。`,
						type: "rep",
						effect: 1,
					});
				} else if (slave.skill.anal >= 100) {
					vignettes.push({
						text: `一位市民被 ${his} 的阴茎吓了一跳，所以 ${he} 隐藏了它，并巧妙地假装成一个真正的女孩,`,
						type: "rep",
						effect: 1,
					});
				} else if (slave.fetish === "buttslut") {
					vignettes.push({
						text: `一位市民被 ${his} 的阴茎吓了一跳，所以 ${he} 隐藏了它，但几乎无法忍受肛交而不触碰它`,
						type: "rep",
						effect: -1,
					});
				}
			}
			if (slave.skill.anal < 100 && slave.anus > 2) {
				vignettes.push({
					text: `一对顾客被${his}的美貌吸引，但对${his}松垮的肛门感到失望，两人毫无怜悯地加倍折磨着${his}可怜的肛门，`,
					type: "health",
					effect: -1,
				});
			}
		}
		if (slave.fetishKnown === 1 && slave.fetishStrength > 95) {
			if (slave.fetish === "buttslut" || slave.fetish === "dom") {
				vignettes.push({
					text: `${he} 通过强迫一名被枷住的奴隶舔食 ${his} 的屁股来炫耀`,
					type: "rep",
					effect: 1,
				});
			} else if (slave.fetish === "masochist") {
				vignettes.push({
					text: `${he} 与一位想要将 ${his} 的乳房抽打至青紫的顾客合作`,
					type: "health",
					effect: -1,
				});
			}
		}
		if (slave.health.condition < 20) {
			vignettes.push({
				text: `${he}引起了一位奴隶主的注意，后者因${his}健康状况不佳而担忧，并觉得他看起来很和善，`,
				type: "devotion",
				effect: -1,
			});
		}
		if (slave.skill.vaginal >= 100) {
			vignettes.push({
				text: `${he} 被请来运用${his}技巧，伺候一位显贵市民的处男儿子，`,
				type: "devotion",
				effect: 0,
			});
		}
		if (slave.skill.penetrative >= 100) {
			vignettes.push({
				text: `${he}被一群女孩带来，让她们朋友的第一次变得特别，`,
				type: "devotion",
				effect: 0,
			});
		}
		if (canDoAnal(slave) && slave.skill.anal < 100 && slave.anus < 2) {
			vignettes.push({
				text: `一个拥有巨大阴茎的家伙坚持要在 ${him} 的 ${his} 紧致的肛门里整晚进行性行为，`,
				type: "health",
				effect: -1,
			});
		}
		if (slave.relationship <= -2 && slave.intelligence + slave.intelligenceImplant <= 15) {
			vignettes.push({
				text: `${he}在与一位不喜欢分享的市民发生关系时，不小心提到${he}有多爱你，`,
				type: "rep",
				effect: -1,
			});
		}
		if (slave.prestige > 0) {
			vignettes.push({
				text: `一个来生态建筑参加招新周的大学兄弟会邀请${him}参加群交，`,
				type: "rep",
				effect: 3,
			});
		}

		if (arcInfo.fsActive('FSSupremacist')) {
			if (slave.race === V.arcologies[0].FSSupremacistRace) {
				vignettes.push({
					text: `${he} 招致了一位市民的不满，这位市民无法忍受看到一位美丽的 ${V.arcologies[0].FSSupremacistRace} 成为公共妓女，`,
					type: "rep",
					effect: -1,
				});
			}
			if (V.arcologies[0].FSSupremacistRace === "asian") {
				vignettes.push({
					text: `${he} 受邀参加了一场颇为非传统的日本成人式庆祝派对，并让派对热闹了起来，`,
					type: "rep",
					effect: 1,
				});
			} else if (V.arcologies[0].FSSupremacistRace === "semitic") {
				vignettes.push({
					text: `${he} 受邀参加了一场颇为非传统的犹太成人礼庆祝派对，并让派对热闹了起来，`,
					type: "rep",
					effect: 1,
				});
			} else if (V.arcologies[0].FSSupremacistRace === "white") {
				vignettes.push({
					text: `${he}受邀参加并活跃了一场颇为非传统的青年成人礼庆祝派对，`,
					type: "rep",
					effect: 1,
				});
			}
		}
		if (arcInfo.fsActive('FSSubjugationist')) {
			if (slave.race === V.arcologies[0].FSSubjugationistRace) {
				vignettes.push({
					text: `${he}总体上过得很糟糕，因为大多数使用过${him}的市民并不关心${addA(V.arcologies[0].FSSubjugationistRace)}这名妓女的健康或福祉，`,
					type: "health",
					effect: -1,
				});
			}
		}
		if (arcInfo.fsActive('FSYouthPreferentialist')) {
			if (slave.visualAge > 35) {
				vignettes.push({
					text: `${he} 令一名想把自己的熟女癖好藏在暗处的市民感到满足，`,
					type: "rep",
					effect: 1,
				});
			}
		} else if (arcInfo.fsActive('FSMaturityPreferentialist')) {
			if (slave.visualAge <= 20) {
				vignettes.push({
					text: `${he}满足了一位公民，他想把自己对年轻${boy}的癖好保密，`,
					type: "rep",
					effect: 1,
				});
			}
		}
		if (arcInfo.fsActive('FSGenderRadicalist')) {
			if (slave.dick.isBetween(0, 3)) {
				vignettes.push({
					text: `${he} 满足了一位正在与性别激进主义达成共识的市民，且不受 ${his} 小阴茎的威胁，`,
					type: "rep",
					effect: 1,
				});
			}
		} else if (arcInfo.fsActive('FSGenderFundamentalist')) {
			if (slave.visualAge > 25) {
				vignettes.push({
					text: `${he}取悦了一位认为${he}与他前妻相像的市民，那位前妻从未允许他碰她的屁股，`,
					type: "rep",
					effect: 1,
				});
			}
		}
		if (arcInfo.fsActive('FSRepopulationFocus') || V.arcologies[0].FSRepopulationFocusSMR === 1) {
			if (slave.pregType > 1 && slave.pregKnown > 1 && slave.belly >= 10000) {
				vignettes.push({
					text: `${he}满足了一位享受子宫里塞满不止一个孩子的感觉的市民，`,
					type: "rep",
					effect: 1,
				});
			}
			if (slave.preg > slave.pregData.normalBirth / 4 && slave.pregKnown > 1 && slave.bellyPreg >= 5000) {
				vignettes.push({
					text: `一名市民太喜欢${his}的孕肚了，以至于反复回来光顾，`,
					type: "rep",
					effect: 1,
				});
			}
		} else if (arcInfo.fsActive('FSRestart')) {
			if (canGetPregnant(slave, !fertKnown(slave))) {
				vignettes.push({
					text: `${he} 让一位怀念让${boy}怀孕风险的市民感到满足，`,
					type: "rep",
					effect: 1,
				});
			}
		}
		if (arcInfo.fsActive('FSPaternalist')) {
			if (slave.intelligence + slave.intelligenceImplant > 50) {
				vignettes.push({
					text: `${he} 满足了一位喜欢在性交时与聪明妓女聊天的市民 ${him}，`,
					type: "rep",
					effect: 1,
				});
			}
			if (slave.trust < -20) {
				vignettes.push({
					text: `一名市民注意到${his}恐惧，便特意表现得温柔些，`,
					type: "trust",
					effect: 1,
				});
			}
		} else if (arcInfo.fsActive('FSDegradationist')) {
			if (V.seePee !== 0) {
				vignettes.push({
					text: `一个喝醉的市民需要上厕所，结果跌跌撞撞地闯入了${him}，不幸地决定用${his}的嘴来排空${his}的膀胱。${slave.slaveName}发现这种互动简直令人作呕，`,
					type: "trust",
					effect: -1,
				});
			}
			if (canTalk(slave)) {
				if (slave.voice > 2) {
					vignettes.push({
						text: `${he} 满足了一个偏爱高声尖叫的${boy}s的市民，`,
						type: "rep",
						effect: 1,
					});
				} else if (slave.voice === 1) {
					vignettes.push({
						text: `一名被${his}低沉嗓音惹恼的公民用皮带抽打${his}的屁股，想看看${he}尖叫时${his}的声音会不会变高，`,
						type: "health",
						effect: -1,
					});
				}
				if (slave.boobs >= 1200) {
					vignettes.push({
						text: `“一群大笑的市民让${him}像奶牛一样哞哞叫，同时轮奸了${him}，`,
						type: "rep",
						effect: 1,
					});
				}
				if (slave.weight >= 30) {
					vignettes.push({
						text: `一名市民在使用${him}时，让${him}像猪一样哼哼尖叫，`,
						type: "rep",
						effect: 1,
					});
				}
				vignettes.push({
					text: `一个顾客命令 ${him} 告诉旁观者 ${he} 是一个‘愚蠢又丑陋的婊子’，`,
					type: "trust",
					effect: 0,
				});
			}
			if (slave.dick > 0) {
				if (slave.scrotum === 0 && slave.genes === "XY") {
					vignettes.push({
						text: `一名市民问为什么${his}无用的阴茎没有和${his}睾丸一起切除，`,
						type: "rep",
						effect: 0,
					});
					vignettes.push({
						text: `一名市民打了${his}阴茎几下，想看看阉割是否会降低敏感度，`,
						type: "health",
						effect: -1,
					});
					vignettes.push({
						text: `一位市民赞许地评论道，被阉割清楚表明${he}不是人类，`,
						type: "rep",
						effect: 1,
					});
				}
				vignettes.push({
					text: `一名市民想看看${his}的鸡巴能弯折扭曲到什么程度，`,
					type: "health",
					effect: -1,
				});
			}
			if (slave.visualAge > 40) {
				vignettes.push({
					text: `一名市民在${his}脸上写了张字条：“把它送去街机厅退役”，`,
					type: "trust",
					effect: -1,
				});
			}
			vignettes.push({
				text: `一位富有的市民兴致勃勃地测试不用任何润滑剂能把多少钱塞进${his}的孔洞，`,
				type: "cash",
				effect: 1,
			});
			vignettes.push({
				text: `一名不满的市民抓起记号笔，在${his}的胸口写下对${his}性技巧的批评，`,
				type: "rep",
				effect: -1,
			});
			vignettes.push({
				text: `两个施虐成性的市民取乐般地粗暴对待${him}，`,
				type: "health",
				effect: -1,
			});
			vignettes.push({
				text: `${he} 被用作公共宣传片中的道具，向市民展示如何将不愿的奴隶束缚以进行强奸,`,
				type: "rep",
				effect: 1,
			});
			vignettes.push({
				text: `一个性机器销售员使用了 ${him} 来演示他的产品，并粗暴地fuck了 ${his} 的洞。`,
				type: "health",
				effect: -1,
			});
		}
		if (arcInfo.fsActive('FSBodyPurist')) {
			if (slave.boobsImplant > 0) {
				vignettes.push({
					text: `${he} 满足了一位希望将对乳房植入物的癖好藏在衣柜里的市民，`,
					type: "rep",
					effect: 1,
				});
			}
		} else if (arcInfo.fsActive('FSTransformationFetishist')) {
			if (slave.boobsImplant === 0) {
				vignettes.push({
					text: `${he} 满足了一位希望将对自然乳房的癖好藏在衣柜里的市民，`,
					type: "rep",
					effect: 1,
				});
			}
			if (slave.boobsImplant >= 500) {
				vignettes.push({
					text: `一位摄影师因拍摄了${his}丰满乳房的艺术特写而获奖，`,
					type: "rep",
					effect: 1,
				});
			}
		}
		if (arcInfo.fsActive('FSSlimnessEnthusiast')) {
			if (canTalk(slave) && slave.voice > 2) {
				vignettes.push({
					text: `${he} 满足了一个喜爱${his}高亢欢愉尖叫的市民，`,
					type: "rep",
					effect: 1,
				});
			}
			if (slave.boobs > 800) {
				vignettes.push({
					text: `${he}被公开嘲笑为垂着乳房的丑陋肥牛，`,
					type: "rep",
					effect: -1,
				});
			}
		} else if (arcInfo.fsActive('FSAssetExpansionist')) {
			if (slave.boobs < 300) {
				vignettes.push({
					text: `${he}满足了一位想把对平胸${boy}的癖好藏在衣柜里的市民，`,
					type: "rep",
					effect: 1,
				});
			}
		}
		if (arcInfo.fsActive('FSPastoralist')) {
			if (slave.lactation === 0) {
				vignettes.push({
					text: `${he} 感到失望，因为一位公民无法理解为什么当他吸吮 ${his} 的乳头时，什么都没有出来，`,
					type: "rep",
					effect: -1,
				});
			} else {
				vignettes.push({
					text: `一位商人请求租用${him}一小时，用于一场会议，好让${he}为客户的咖啡提供“现挤”的牛奶，`,
					type: "rep",
					effect: 2,
				});
				vignettes.push({
					text: `${he} 被拱廊城的一家时髦咖啡馆雇佣，好让顾客把 ${him} 的奶挤进咖啡里，`,
					type: "rep",
					effect: 2,
				});
			}
			if (slave.nipples === "fuckable" || slave.nipples === "flat") {
				vignettes.push({
					text: `${he} 让一名市民深感困惑：没有合适的乳头，${he} 怎么可能是一头合格的奶牛，`,
					type: "rep",
					effect: -1,
				});
			}
		}
		if (arcInfo.fsActive('FSPhysicalIdealist')) {
			if (slave.muscles <= 95 && hasAnyArms(slave)) {
				vignettes.push({
					text: `${he}令一位市民失望，这位市民几乎无法相信${he}竟无法倒立着抱住${himself}，`,
					type: "rep",
					effect: -1,
				});
			}
		}
		if (arcInfo.fsActive('FSIntellectualDependency')) {
			if (slave.energy < 70) {
				vignettes.push({
					text: `${he} 被一名对 ${his} 的性欲不满的愤怒市民称为死鱼，`,
					type: "trust",
					effect: -1,
				});
			}
			if (slave.intelligence + slave.intelligenceImplant < -50) {
				vignettes.push({
					text: `${he}被要求与另外几个笨蛋参加知识问答比赛，${he}深受${his}观众欢迎，`,
					type: "rep",
					effect: 1,
				});
			}
		} else if (arcInfo.fsActive('FSSlaveProfessionalism')) {
			if (slave.intelligence + slave.intelligenceImplant > 95) {
				vignettes.push({
					text: `${he} 花了很多时间陪伴一位想要继续性后谈话的市民，`,
					type: "rep",
					effect: 2,
				});
			} else if (slave.intelligence + slave.intelligenceImplant <= 10 && canTalk(slave)) {
				vignettes.push({
					text: `一名市民大声抱怨不断从${his}嘴里冒出的愚蠢言论，`,
					type: "rep",
					effect: -1,
				});
			}
			if (canTalk(slave) && slave.accent > 1) {
				vignettes.push({
					text: `${he}因无法正常说话而遭到公开嘲笑，`,
					type: "rep",
					effect: -1,
				});
			}
		}
		if (arcInfo.fsActive('FSStatuesqueGlorification')) {
			if (!heightPass(slave)) {
				vignettes.push({
					text: `${he}惹恼了一位市民，这位市民拒绝与这样一位矮小的婊子同处一室，`,
					type: "rep",
					effect: -1,
				});
				vignettes.push({
					text: `${he} 满足了一个对矮小${boy}s有秘密癖好的市民，`,
					type: "rep",
					effect: 1,
				});
			} else if (slave.height >= 230) {
				vignettes.push({
					text: `${he} 以 ${his} 惊人的身高把一名年轻市民吓得几乎哭出来，`,
					type: "rep",
					effect: -1,
				});
				vignettes.push({
					text: `${he} 满足了一位终于可以和比自己高的人发生关系而欣喜若狂的市民，`,
					type: "rep",
					effect: 1,
				});
			}
		} else if (arcInfo.fsActive('FSPetiteAdmiration')) {
			if (heightPass(slave)) {
				vignettes.push({
					text: `${he} 让一位裆部高度正好适合${his}嘴部的市民感到满足，`,
					type: "rep",
					effect: 1,
				});
				vignettes.push({
					text: `一个身材矮小的顾客把 ${him} 当作脚凳，去偷吻一个更高挑的妓女，`,
					type: "health",
					effect: -1,
				});
			}
		}
		if (arcInfo.fsActive('FSChattelReligionist')) {
			if (slave.behavioralFlaw === "devout") {
				vignettes.push({
					text: `${he} 满足了一位渴望自己的阴茎成为 ${him} 的转换工具的市民，`,
					type: "rep",
					effect: 1,
				});
			}
			if (arcInfo.fsActive('FSRomanRevivalist')) {
				vignettes.push({
					text: `一名街头传教士声称你的新宗教是罗马神话的自然神学演进，在${him}附近吸引了一大群人，`,
					type: "rep",
					effect: 1,
				});
			}
			if (arcInfo.fsActive('FSNeoImperialist')) {
				vignettes.push({
					text: `一名街头传教士在${him}附近吸引了一大群人，他声称你的新帝国是旧世界崩溃后西方社会的自然演进，`,
					type: "rep",
					effect: 1,
				});
			}
			if (arcInfo.fsActive('FSAztecRevivalist')) {
				vignettes.push({
					text: `一名街头传教士声称你的新宗教是阿兹特克神话的自然神学演进，在${him}附近吸引了一大群人，`,
					type: "rep",
					effect: 1,
				});
			}
			if (arcInfo.fsActive('FSEgyptianRevivalist')) {
				vignettes.push({
					text: `一名街头传教士声称你的新宗教是埃及神话的自然神学演进，在${him}附近吸引了一大群人，`,
					type: "rep",
					effect: 1,
				});
			}
			if (arcInfo.fsActive('FSArabianRevivalist')) {
				vignettes.push({
					text: `一名街头传教士声称你的新宗教是逊尼派伊斯兰教的自然神学演进，在${him}附近吸引了一大群人，`,
					type: "rep",
					effect: 1,
				});
			}
			if (arcInfo.fsActive('FSEdoRevivalist')) {
				vignettes.push({
					text: `一位街头传教士声称你的新宗教是神道教在神学上的自然演变，在${him}附近吸引了一大群人，`,
					type: "rep",
					effect: 1,
				});
			}
			if (arcInfo.fsActive('FSChineseRevivalist')) {
				vignettes.push({
					text: `一位街头传教士声称你的新宗教是中国民间宗教在神学上的自然演进，在 ${him} 附近吸引了一大群人，`,
					type: "rep",
					effect: 1,
				});
			}
			if (arcInfo.fsActive('FSAntebellumRevivalist')) {
				vignettes.push({
					text: `一名街头传教士声称你的新宗教是新教基督教的自然神学演进，在${him}附近吸引了一大群人，`,
					type: "rep",
					effect: 1,
				});
			}
			if (arcInfo.fsActive('FSSupremacist')) {
				if (V.arcologies[0].FSSupremacistRace === "asian") {
					vignettes.push({
						text: `一位街头传教士声称你的新宗教是佛教在神学上的自然演变，在${him}附近吸引了一大群人，`,
						type: "rep",
						effect: 1,
					});
				} else if (V.arcologies[0].FSSupremacistRace === "indo-aryan") {
					vignettes.push({
						text: `一位街头传教士声称你的新宗教是印度教在神学上的自然演变，在${him}附近吸引了一大群人，`,
						type: "rep",
						effect: 1,
					});
				} else if (V.arcologies[0].FSSupremacistRace === "latina" || V.arcologies[0].FSSupremacistRace === "southern european") {
					vignettes.push({
						text: `一名街头传教士声称你的新宗教是罗马天主教的自然神学演进，在${him}附近吸引了一大群人，`,
						type: "rep",
						effect: 1,
					});
				} else if (V.arcologies[0].FSSupremacistRace === "middle eastern") {
					vignettes.push({
						text: `一位街头传教士声称你的新宗教是伊斯兰教在神学上的自然演变，在${him}附近吸引了一大群人，`,
						type: "rep",
						effect: 1,
					});
				} else if (V.arcologies[0].FSSupremacistRace === "semitic") {
					vignettes.push({
						text: `一位街头传教士声称你的新宗教是犹太教在神学上的自然演变，在${him}附近吸引了一大群人，`,
						type: "rep",
						effect: 1,
					});
				} else if (V.arcologies[0].FSSupremacistRace === "white") {
					vignettes.push({
						text: `一名街头传教士声称你的新宗教是北欧神话的自然神学演进，在${him}附近吸引了一大群人，`,
						type: "rep",
						effect: 1,
					});
				}
			}
		}
		if (arcInfo.fsActive('FSRomanRevivalist')) {
			if (slave.race === "white" && slave.height >= 185) {
				vignettes.push({
					text: `${he} 令一名认为 ${his} 的外貌配得上淫荡北方蛮族人的市民感到满足，`,
					type: "rep",
					effect: 1,
				});
			}
		}
		if (arcInfo.fsActive('FSNeoImperialist')) {
			if (slave.face > 60) {
				vignettes.push({
					text: `${he}得到了你的一位男爵的额外关注，他声称${him}“还算配得上贵族的眼光”，并称赞你培养了如此优秀的奴隶，`,
					type: "rep",
					effect: 1,
				});
			}
		}
		if (arcInfo.fsActive('FSAztecRevivalist')) {
			if (slave.devotion > 75 && slave.intelligence + slave.intelligenceImplant > 50) {
				vignettes.push({
					text: `${he} 完全遵循了生育仪式，以此满足了一位市民，`,
					type: "rep",
					effect: 1,
				});
			}
		}
		if (arcInfo.fsActive('FSEgyptianRevivalist')) {
			vignettes.push({
				text: `${he}从一群市民那里获得了额外的关注，这些市民竞相在最短时间内与穹顶建筑中每个民族群体的妓女发生关系，`,
				type: "rep",
				effect: 1,
			});
		}
		if (arcInfo.fsActive('FSEdoRevivalist')) {
			if (slave.face > 40 && slave.intelligence + slave.intelligenceImplant > 50) {
				vignettes.push({
					text: `${he}满足了一位只想与美丽聪慧的${boy}交谈的市民，`,
					type: "rep",
					effect: 1,
				});
			}
			vignettes.push({
				text: `${he}受邀参加并活跃了一场颇为非传统的元服庆祝派对，`,
				type: "rep",
				effect: 1,
			});
		}
		if (arcInfo.fsActive('FSArabianRevivalist')) {
			if (slave.skill.entertainment >= 100 && canTalk(slave) && slave.voice > 0 && slave.accent < 2) {
				vignettes.push({
					text: `${he} 满足了一个偏爱会讲动听故事的妓女的市民，`,
					type: "rep",
					effect: 1,
				});
			}
		}
		if (arcInfo.fsActive('FSChineseRevivalist')) {
			if (slave.dick > 0 && slave.balls === 0) {
				vignettes.push({
					text: `一名市民钦佩${his}没有睾丸，并称赞${him}像中国历史上的太监，`,
					type: "rep",
					effect: 1,
				});
			}
			vignettes.push({
				text: `${he} 受邀参加了一场颇为非传统的冠礼庆祝派对，并让派对热闹了起来，`,
				type: "rep",
				effect: 1,
			});
		}
		if (arcInfo.fsActive('FSAntebellumRevivalist')) {
			if (slave.devotion > 75 && slave.sexualQuirk === "romantic") {
				vignettes.push({
					text: `${he} 收到了一位迷恋${him}的绅士的来信，`,
					type: "rep",
					effect: 1,
				});
			}
		}
		if (V.seeAge !== 0) {
			if (slave.birthWeek >= 51) {
				if (arcInfo.fsActive('FSDegradationist')) {
					if (slave.voice !== 0) {
						vignettes.push({
							text: `一群兄弟会男孩发现那天是${his}的生日，就轮流打${him}的屁股，直到${he}没法坐下、${his}嗓子都哑了，`,
							type: "health",
							effect: -1,
						});
					}
					vignettes.push({
						text: `${he}得到一块拍板，并被命令向所有${his}公民请求严厉的生日打屁股，`,
						type: "health",
						effect: -1,
					});
				}
				vignettes.push({
					text: `一位最喜欢的市民轻松地打了${him}一顿生日屁股，还给了大笔小费，`,
					type: "cash",
					effect: 1,
				});
			}
			if (slave.geneticQuirks.neoteny === 2 && slave.visualAge < V.minimumSlaveAge && slave.assignment === window.Job.PUBLIC) {
				vignettes.push({
					text: `一名路过的游客以为${he}是个走失的孩子，给了${him}一些糖果，`,
					type: "devotion",
					effect: 0,
				});
			}
		}
		vignettes.push({
			text: `一位来访游客迷恋上了${him}，并给${him}带来了回头客生意，`,
			type: "rep",
			effect: 1,
		});
		vignettes.push({
			text: `一位显要市民邀请${him}参加他的生日派对，`,
			type: "rep",
			effect: 1,
		});
		vignettes.push({
			text: `在你的生态建筑中设有办公室的一家公司把${him}带进来，为其员工举办团队建设颜射派对，`,
			type: "rep",
			effect: 1,
		});
		vignettes.push({
			text: `一个男人拖着哭泣的妻子一起，让她看着他与一个公共的妓女发生性关系，`,
			type: "rep",
			effect: 0,
		});
		if (V.seeDicks !== 100) {
			vignettes.push({
				text: `一个女人拖着她的愤怒的丈夫，好让他看着他的妻子被一个公共妓女舔阴。`,
				type: "rep",
				effect: 0,
			});
		} else {
			vignettes.push({
				text: `一个男人拖着他的愤怒的恋人，好让他看着他的男朋友被一个公共妓女吸吮阴茎。`,
				type: "rep",
				effect: 0,
			});
		}
		vignettes.push({
			text: `${he} 整天与陌生人发生性关系后睡去，梦见你爱着 ${him}，`,
			type: "devotion",
			effect: 1,
		});
		vignettes.push({
			text: `${he} 和陌生人做了一整天爱后睡着了，梦见你任由一位公民伤害 ${him}，`,
			type: "devotion",
			effect: -1,
		});
		vignettes.push({
			text: `${he}整天与陌生人做爱后入睡，梦见你保护${him}免受一名刻薄公民的欺负，`,
			type: "trust",
			effect: 1,
		});
		vignettes.push({
			text: `${he} 整天与陌生人发生性关系后睡着了，并梦见你永久卖掉了 ${him}，`,
			type: "trust",
			effect: -1,
		});
	} else if (slave.assignment === window.Job.HOUSE || slave.assignment === window.Job.QUARTER) {
		if (slave.fetishKnown === 1) {
			switch (slave.fetish) {
				case "cumslut":
					vignettes.push({
						text: `当你的一些精液不小心落在地板上时，${he}用${his}的舌头把它清理掉了，`,
						type: "devotion",
						effect: 1,
					});
					vignettes.push({
						text: `${he}舔掉了地上的一些精液，同时在清理完一场狂欢后，`,
						type: "devotion",
						effect: 0,
					});
					vignettes.push({
						text: `${his}试图仅用${his}的嘴巴清理精液，结果导致胃肠道不适，`,
						type: "health",
						effect: -1,
					});
					break;
				case "humiliation":
					vignettes.push({
						text: `${he} 喜欢在清理其他一切时把自己弄得脏兮兮的，`,
						type: "devotion",
						effect: 1,
					});
					break;
			}
		}
		switch (slave.behavioralFlaw) {
			case "arrogant":
				vignettes.push({
					text: `${he} 拒绝清理豪宅中某个特别肮脏的房间，从而招致 ${himself} 的严厉惩罚，`,
					type: "trust",
					effect: -1,
				});
				break;
			case "gluttonous":
				vignettes.push({
					text: `${he}很高兴能以${he}唯一知道的方式处理掉剩饭剩菜，`,
					type: "devotion",
					effect: 1,
				});
				break;
		}
		if (slave.fetish === Fetish.MINDBROKEN) {
			vignettes.push({
				text: `${he} 忘记睡觉，而没有人觉得有必要告诉 ${him} 这件事。${He} 在这周中途因疲惫不堪而倒下，但即使到了那时，${he} 早已完成了所有 ${his} 的工作，甚至还有余力，`,
				type: "cash",
				effect: 1,
			});
		}
		if (slave.devotion > 95) {
			vignettes.push({
				text: `${he}敦促${himself}比平时更加努力工作，以期证明${his}对你的忠诚，`,
				type: "cash",
				effect: 1,
			});
		}
		if (slave.trust > 20) {
			if (slave.devotion < -20) {
				vignettes.push({
					text: `${he} 为了气你偷了很多懒，`,
					type: "cash",
					effect: -1,
				});
			}
			vignettes.push({
				text: `${he}比平时更努力了一点，希望给你留下深刻印象，`,
				type: "cash",
				effect: 1,
			});
		}
		if (isAmputee(slave)) {
			vignettes.push({
				text: `${he} 被肥皂洗得干干净净，绑在一根柱子上，被用作一个效率极低的拖把。在被用来打扫外面的时候，${he} 当然引起了不少人的目光，`,
				type: "rep",
				effect: 1,
			});
			vignettes.push({
				text: `${he}用${his}嘴里叼着的刷子擦洗公共淋浴间的地板，至少能为能做点事而感到高兴，`,
				type: "devotion",
				effect: 1,
			});
		}
		if (slave.intelligence + slave.intelligenceImplant > 50) {
			vignettes.push({
				text: `${he}想出了一个极其高效的办法，让${his}一整周的工作量只用三天就完成。作为奖励，${he}得到了——你猜对了——更多工作，`,
				type: "cash",
				effect: 1,
			});
		} else if (slave.intelligence + slave.intelligenceImplant < -50) {
			vignettes.push({
				text: `在被告知${he}只需要一点“苦干”后，${he}花了多得离谱的时间去寻找它，`,
				type: "cash",
				effect: -1,
			});
			vignettes.push({
				text: `${he}不得不给${his}洗胃，因为其喝下了一瓶被${he}误当成葡萄汁的窗户清洁剂，`,
				type: "health",
				effect: -1,
			});
		}
		if (slave.voice === 0) {
			vignettes.push({
				text: `有几位市民误以为${him}是个妓女，而${he}正在执行${his}常规清洁工作。由于无法说话，${he}无法解释情况，随后被使用并得到了报酬，`,
				type: "cash",
				effect: 1,
			});
		}
		if (slave.boobs >= 1400) {
			if (slave.fetish !== "boobs" && slave.fetish !== "masochist") {
				vignettes.push({
					text: `${he} 因 ${his} 的乳房在 ${he} 进行清洁活动时不断晃动而感到非常沮丧，`,
					type: "trust",
					effect: -1,
				});
			}
		}
		if (slave.visualAge >= 40) {
			vignettes.push({
				text: `一些较年轻的奴隶故意弄出乱子，在${he}匆匆跟在后面清理时嘲笑${him}，`,
				type: "trust",
				effect: -1,
			});
		}
		if (slave.hLength >= 150) {
			vignettes.push({
				text: `${he}经常被迫把${his}的头发当作拖把使用，`,
				type: "cash",
				effect: 0,
			});
		}
		if (slave.energy > 80) {
			if (slave.chastityVagina !== 0) {
				vignettes.push({
					text: `清洁的来回动作导致${him}性挫败感，因为${his}贞洁带摩擦着${his}湿透的阴道，`,
					type: "trust",
					effect: 0,
				});
			}
		}
		if (slave.energy < 60) {
			vignettes.push({
				text: `${he}曾想过，与其他人的性任务相比，${his}的任务是多么轻松，`,
				type: "trust",
				effect: 1,
			});
		}
		if (slave.health.tired > 60) {
			vignettes.push({
				text: `${he} 疲惫不堪，${he} 几乎没做成什么工作，`,
				type: "cash",
				effect: -1,
			});
			vignettes.push({
				text: `${he} 太累了，${he} 在宿舍换床单时睡着了，结果被 ${himself} 彻底猥亵了一番，`,
				type: "trust",
				effect: -1,
			});
			vignettes.push({
				text: `${he} 太累了，${he} 在宿舍换床单时睡着了，醒来发现另一个奴隶正从背后抱着 ${him}，`,
				type: "trust",
				effect: 0,
			});
		}
		if (!canSee(slave)) {
			vignettes.push({
				text: `由于没有视力，${he}经常发现不了其他奴隶会注意到的污垢和污渍，`,
				type: "cash",
				effect: -1,
			});
			vignettes.push({
				text: `${he}常常在其他奴隶早已停下之后仍继续清洁，只是因为${he}看不到已经完成了多少工作，`,
				type: "cash",
				effect: 1,
			});
		}
		if (!canSmell(slave)) {
			vignettes.push({
				text: `${he}清理了其他奴隶不愿碰的污秽，因为${he}能忍受那些气味，`,
				type: "cash",
				effect: 1,
			});
		}
		vignettes.push({
			text: `${he} 被命令去清理弧形建筑周围许多形状性感的雕像。${He} 表演得非常精彩，热情地擦拭着那些雕像的胸部、臀部和阴茎，`,
			type: "rep",
			effect: 1,
		});
		vignettes.push({
			text: `${he} 被命令仅使用 ${his} ${slave.boobs >= 300 ? "tits" : "bare flat chest"} 清洁你庄园周围的所有外窗。路过的人都似乎欣赏这场表演，`,
			type: "rep",
			effect: 1,
		});
		vignettes.push({
			text: `${he}被命令只用牙刷擦洗你营业场所外所有人行道上的口香糖和其他碎屑。${He}整整一天都弯着腰，供所有公众观看，`,
			type: "rep",
			effect: 1,
		});
		vignettes.push({
			text: `${he}在不断的琐碎杂务中找到了逃避奴隶现实的避难所，意外地完成了比要求${him}做的更多的事，`,
			type: "cash",
			effect: 1,
		});
		vignettes.push({
			text: `在清理奴隶居住区时，${he}发现了一些人藏起来的钱，毫无疑问是勇敢的妓女每周收入中被扣留的部分。没有人会承认偷了你的东西，因为害怕后果，但你还是拿走了这笔微薄的金额，因为这本来就是你的，`,
			type: "cash",
			effect: 1,
		});
		vignettes.push({
			text: `${he}因${he}清理掉的所有灰尘而几乎不停地打喷嚏，`,
			type: "health",
			effect: -1,
		});
	} else if (slave.assignment === window.Job.NURSERY || slave.assignment === window.Job.MATRON) {
		// TODO: add more vignettes here
		if (slave.sexualQuirk === "motherly") {
			vignettes.push({
				text: `${he} 非常享受能和年幼的孩子们一起工作，`,
				type: "devotion",
				effect: 1,
			});
		}
		if (slave.geneticQuirks.neoteny === 2 && slave.visualAge < V.minimumSlaveAge) {
			vignettes.push({
				text: `${he} 不断被误认为是托儿所里年幼的被监护者，而不是那里的看护人之一，`,
				type: "devotion",
				effect: -1,
			});
		}
		if (slave.intelligence + slave.intelligenceImplant < -50) {
			if (canSee(slave)) {
				vignettes.push({
					text: `${he}被儿童玩具的灯光和色彩迷住了，`,
					type: "trust",
					effect: 0,
				});
			}
			vignettes.push({
				text: `${he} 高兴地发现那些婴儿没有 ${him} 聪明，`,
				type: "devotion",
				effect: 1,
			});
		}
		if (canWalk(slave)) {
			vignettes.push({
				text: `${he} 在一张婴儿床上撞到了 ${his} 的小腿，`,
				type: "health",
				effect: -1,
			});
		}
		if (canHear(slave)) {
			vignettes.push({
				text: `${he} 屡次被婴儿的哭声弄得烦躁，`,
				type: "devotion",
				effect: -1,
			});
		}
		if (canSmell(slave)) {
			vignettes.push({
				text: `${he} 屡次被脏尿布的气味熏得恶心，`,
				type: "devotion",
				effect: -1,
			});
		}
		vignettes.push({
			text: `${he} 喜欢育儿室里相对不那么紧张的气氛，`,
			type: "trust",
			effect: 1,
		});
		vignettes.push({
			text: `${he} 阻止了一个孩子吞下一个小金属物件，结果那是一枚旧硬币，`,
			type: "cash",
			effect: 1,
		});
	} else if (slave.assignment === window.Job.MILKED || slave.assignment === window.Job.DAIRY) {
		if (slave.lactation > 0) {
			if (slave.race === "black") {
				vignettes.push({
					text: `一个不知名的恶作剧者把${his}的奶标为“巧克力奶”，导致不知情的市民成群购买，`,
					type: "cash",
					effect: 1,
				});
			}
			vignettes.push({
				text: `一位餐厅评论家宣称${his}的乳汁美味，`,
				type: "rep",
				effect: 1,
			});
			vignettes.push({
				text: `一位年长市民报告说，喝了${his}的奶后感觉更健康，`,
				type: "rep",
				effect: 1,
			});
			vignettes.push({
				text: `当地一家杂货店误订了比平时更多的${his}奶，`,
				type: "cash",
				effect: 1,
			});
			vignettes.push({
				text: `几罐${his}的奶意外变酸了，`,
				type: "cash",
				effect: -1,
			});
		}
		if (slave.balls > 0) {
			switch (slave.fetish) {
				case "pregnancy":
					vignettes.push({
						text: `想到${his}的精液让某人怀孕，这激发了${him}产生更多的精液，`,
						type: "cash",
						effect: 1,
					});
					break;
			}
			vignettes.push({
				text: `一位古怪的名人厨师在一种新的布丁食谱中使用了 ${his}的精液，`,
				type: "rep",
				effect: 1,
			});
		}
		if (canStand(slave) && V.dairyRestraintsSetting < 2) {
			vignettes.push({
				text: `${he}滑倒在一滩四处流淌的各种体液中，`,
				type: "health",
				effect: -1,
			});
		}
		if (canHear(slave)) {
			vignettes.push({
				text: `${he}被${him}周围所有机器发出的声音弄得心神不宁，`,
				type: "devotion",
				effect: -1,
			});
		}
		vignettes.push({
			text: `${his} 的挤奶机坏了，不得不进行修理，`,
			type: "cash",
			effect: -1,
		});
		if (V.dairyRestraintsSetting < 2) {
			vignettes.push({
				text: `${he} 偶然发现了一沓（浸了水、很不卫生的）钞票，`,
				type: "cash",
				effect: 1,
			});
		}
		if (slave.intelligence + slave.intelligenceImplant < -50) {
			vignettes.push({
				text: `${he} 以为 ${he} 会真的变成一头名副其实的奶牛，`,
				type: "trust",
				effect: -1,
			});
		}
		vignettes.push({
			text: `几乎没发生什么有趣的事，因为奶牛的生活往往真的很无聊，`,
			type: "rep",
			effect: 0,
		});
	} else if (slave.assignment === window.Job.FARMYARD || slave.assignment === window.Job.FARMER) {
		vignettes.push(farmyardVignettes(slave));
	} else if (slave.assignment === window.Job.REST || slave.assignment === window.Job.SPA) {
		switch (slave.behavioralFlaw) {
			case "anorexic":
				vignettes.push({
					text: `无事可做，${he}躺在床上，几乎什么也没吃，`,
					type: "health",
					effect: -1,
				});
				break;
			case "devout":
				vignettes.push({
					text: `${he}几乎把${his}的全部空闲时间都用来祈祷，`,
					type: "cash",
					effect: 0,
				});
				break;
		}
		switch (slave.behavioralQuirk) {
			case "fitness":
				vignettes.push({
					text: `${he} 花了很多时间锻炼，`,
					type: "health",
					effect: 1,
				});
				vignettes.push({
					text: `${he} 锻炼到身体精疲力竭，`,
					type: "health",
					effect: -1,
				});
				break;
			case "insecure":
				vignettes.push({
					text: `${he} 跟着其他奴隶一起做事，放松了下来，`,
					type: "cash",
					effect: 0,
				});
				break;
			case "funny":
				vignettes.push({
					text: `${he} 作为才华横溢的即兴喜剧演员而声名鹊起，`,
					type: "rep",
					effect: 1,
				});
				vignettes.push({
					text: `${he}作为才华横溢的即兴喜剧演员而声名鹊起，但${his}对其他奴隶主的尖刻讽刺对你没有好处，`,
					type: "rep",
					effect: -1,
				});
				break;
		}
		if (slave.fetish === Fetish.MINDBROKEN) {
			vignettes.push({
				text: `${he} 花了 ${his} 的时间看油漆变干。没人费心告诉 ${him} 那面墙并不是新刷的，`,
				type: "cash",
				effect: 0,
			});
		}
		if (slave.devotion > 95) {
			vignettes.push({
				text: `${he} 决定花些${his}空闲时间在街上称赞你，`,
				type: "rep",
				effect: 1,
			});
		}
		if (slave.devotion > 50) {
			if (slave.intelligence + slave.intelligenceImplant > 50) {
				vignettes.push({
					text: `${he}在${his}的空闲时间里想出了一种让你赚钱的新办法，`,
					type: "cash",
					effect: 1,
				});
			}
		}
		if (slave.devotion > 20) {
			if (slave.rules.relationship === "just friends" || slave.rules.relationship === "permissive") {
				vignettes.push({
					text: `${he}教了另一名奴隶一些按摩技巧，`,
					type: "rep",
					effect: 1,
				});
			}
		}
		if (slave.devotion < -50) {
			if (slave.intelligence + slave.intelligenceImplant > 50) {
				vignettes.push({
					text: `${he} 花了一些 ${his} 的空闲时间，想出了破坏你利润的办法，`,
					type: "cash",
					effect: -1,
				});
			}
			vignettes.push({
				text: `${he} 花了好几个小时策划 ${his} 逃离生态建筑，`,
				type: "devotion",
				effect: -1,
			});
		}
		if (slave.trust < -20) {
			vignettes.push({
				text: `一直担心${him}会遭遇什么，休息并不轻松，`,
				type: "health",
				effect: -1,
			});
		}
		if (slave.race === "catgirl" && V.seeCats === 1) {
			vignettes.push({
				text: `${he} 在淋浴时因为某种猫族本能而踢踹抗议，`,
				type: "health",
				effect: -1,
			});
			vignettes.push({
				text: `${he} 非常享受${his}慵懒的休息时光，几乎睡遍了顶层公寓里每一处坚硬的表面，`,
				type: "health",
				effect: 1,
			});
		}
		if (slave.relationship === -2) {
			if (slave.rules.speech === "permissive") {
				if (slave.intelligence + slave.intelligenceImplant > 50) {
					if (slave.skill.entertainment >= 100) {
						vignettes.push({
							text: `${he}创作了一部关于${his}对你深沉爱意的情色戏剧，`,
							type: "rep",
							effect: 1,
						});
					}
				}
				vignettes.push({
					text: `${he}花${his}的大部分时间，像${boy}粉一样痴迷地向${he}能接触到的每个人吹捧你，`,
					type: "rep",
					effect: 1,
				});
			}
			vignettes.push({
				text: `${he} 渴望能作为你的玩物留在你身边，`,
				type: "health",
				effect: -1,
			});
			vignettes.push({
				text: `${he} 一整天都“偶然”来看你，尽管 ${he} 正在休息，`,
				type: "devotion",
				effect: 1,
			});
		} else if (slave.relationship === -1) {
			vignettes.push({
				text: `${he} 梦想着被尽可能多的人fuck，对你还一直把${him}藏在心里感到不满，`,
				type: "devotion",
				effect: -1,
			});
		}
		if (slave.energy > 95) {
			if (slave.behavioralFlaw === "odd") {
				if (hasAnyArms(slave) && canSee(slave)) {
					vignettes.push({
						text: `你发现 ${him} 正在绘制 ${his} 的生殖器图像，你成功地把它卖掉了。`,
						type: "cash",
						effect: 1,
					});
				}
			}
			if (canWalk(slave)) {
				vignettes.push({
					text: `${he} 实在太欲火焚身，以至于 ${he} 梦游走进你的房间，对你口交，然后在 ${he} 撞青 ${his} 的小腿时醒了过来，`,
					type: "health",
					effect: -1,
				});
			} else if (canMove(slave)) {
				vignettes.push({
					text: `${he}欲火焚身，以至于${he}睡梦中爬进你的房间，却在爬上你的床时摔倒并撞到了${his}的头，`,
					type: "health",
					effect: -1,
				});
			} else {
				if (hasAnyArms(slave)) {
					if (slave.rules.release.masturbation === 1) {
						vignettes.push({
							text: `由于在 ${his} 方面的明显困难，${he} 花了大量时间在床上自慰，`,
							type: "health",
							effect: 0,
						});
					}
				} else {
					vignettes.push({
						text: `${he} 对性释放如此绝望，以至于 ${he} 试图蹭 ${his} 自己的床时差点把 ${his} 的背甩出去，`,
						type: "health",
						effect: -1,
					});
				}
			}
		}
		if (slave.energy > 80) {
			if (slave.rules.release.masturbation === 1) {
				if (slave.fetish === "boobs") {
					if (slave.boobs >= 800) {
						vignettes.push({
							text: `${he} 无法控制 ${his} 的欲望，花了数小时用各种假阴茎刺激 ${his} 自己的乳房，`,
							type: "health",
							effect: 0,
						});
					}
					vignettes.push({
						text: `${he}在自慰时过于热情地拉扯和扭动${his}的乳头，`,
						type: "health",
						effect: -1,
					});
				}
				if (slave.lactation > 0) {
					vignettes.push({
						text: `${he} 花了一整天时间开心地自慰并按摩 ${his} 膨胀的、乳白色的乳房，`,
						type: "trust",
						effect: 1,
					});
				}
			}
		}
		if (slave.health.condition < -20) {
			vignettes.push({
				text: `${he} 咳嗽得厉害，很多时间都在打盹，`,
				type: "health",
				effect: 0,
			});
		}
		if (slave.health.tired > 60) {
			vignettes.push({
				text: `${he} 感到非常疲倦，花了很多时间打盹，`,
				type: "health",
				effect: 0,
			});
		}
		if (slave.intelligence + slave.intelligenceImplant > 50) {
			vignettes.push({
				text: `${he}在生态建筑图书馆里让${himself}沉浸于文学经典，使${him}对社会产生了令人不安的想法，`,
				type: "devotion",
				effect: -1,
			});
		}
		if (arcInfo.fsActive('FSPaternalist')) {
			vignettes.push({
				text: `由于被命令休息，${he} 得益于你生态建筑的关怀特质，享受到了极大的平静与放松，`,
				type: "health",
				effect: 1,
			});
		} else if (arcInfo.fsActive('FSDegradationist')) {
			vignettes.push({
				text: `尽管被命令休息，但 ${he} 因为你的弧ology的堕落本质而遭受了很多折磨和痛苦，`,
				type: "health",
				effect: -1,
			});
		}
		if (arcInfo.fsActive('FSSupremacist')) {
			if (slave.intelligence + slave.intelligenceImplant > 50) {
				vignettes.push({
					text: `${he} 去了当地一家图书馆，对那里展出的种族至上主义历史修正主义内容感到不安，`,
					type: "trust",
					effect: -1,
				});
			} else if (slave.intelligence + slave.intelligenceImplant < -50) {
				vignettes.push({
					text: `${he}去了当地图书馆，并为所有${he}无法识别的种族至上主义历史修正主义感到兴奋，`,
					type: "devotion",
					effect: 1,
				});
			}
		}
		if (arcInfo.fsActive('FSSubjugationist')) {
			if (slave.intelligence + slave.intelligenceImplant > 50) {
				vignettes.push({
					text: `${he} 去了当地一家图书馆，对那里展出的种族奴役主义历史修正主义内容感到不安，`,
					type: "trust",
					effect: -1,
				});
			} else if (slave.intelligence + slave.intelligenceImplant < -50) {
				vignettes.push({
					text: `${he}去了当地图书馆，并为所有${he}无法识别的种族奴役主义历史修正主义感到兴奋，`,
					type: "devotion",
					effect: 1,
				});
			}
		}
		if (canHear(slave)) {
			vignettes.push({
				text: `${he} 把${his}的空闲时间大多花在听音乐上，`,
				type: "health",
				effect: 0,
			});
		}
		if (canSee(slave)) {
			vignettes.push({
				text: `${he} 把 ${his} 的大部分空闲时间都花在了看电视上，`,
				type: "health",
				effect: 0,
			});
			vignettes.push({
				text: `${he}把${his}的大部分空闲时间都用来看电影，`,
				type: "health",
				effect: 0,
			});
		}
		if (canTalk(slave)) {
			vignettes.push({
				text: `${he}把${his}大部分空闲时间都花在与其他奴隶交谈上，`,
				type: "health",
				effect: 0,
			});
		}
		if (canWalk(slave)) {
			vignettes.push({
				text: `${he} 将${his}大部分空闲时间都花在生态建筑里四处走动，`,
				type: "health",
				effect: 1,
			});
		} else if (canMove(slave) && slave.rules.mobility === "permissive") {
			vignettes.push({
				text: `${he}把${his}的大部分空闲时间用来利用${his}恢复的行动能力探索生态建筑，`,
				type: "health",
				effect: 1,
			});
		}
		vignettes.push({
			text: `${he} 把${his}的大部分空闲时间都花在了打盹上，`,
			type: "health",
			effect: 1,
		});
	}

	return jsEither(vignettes);

	// Farmyard

	function farmyardVignettes(slave) {
		let r = [];

		if (canWalk(slave)) {
			r.push({
				text: `${he} 相当滑稽地踩到耙子，弄伤了${himself}，`,
				type: "health",
				effect: -1,
			});
		}

		if ((V.farmyardBreeding) && (V.seeBestiality)) {
			r.push({
				text: `一名市民直到参加了${V.farmyardName}的一场表演，才意识到自己觉得兽交有多么恶心，`,
				type: "rep",
				effect: -1,
			});

			r.push({
				text: `一名公民观看了 ${V.farmyardName} 的一场表演，发现自己有兽交癖，`,
				type: "rep",
				effect: 1,
			});

			r.push({
				text: `${he}梦见你决定让${him}余生除了操动物什么也不做，`,
				type: "devotion",
				effect: -1
			});

			r.push({
				text: `${he}梦到当${his}的某个兽性伴侣变得过于急切时，你不会来援助${his}，`,
				type: "trust",
				effect: -1
			});

			if ((V.animals.canine.length > 0) && hasAnyNaturalLegs(slave)) {
				r.push({
					text: `一只过度兴奋的${getAnimal(V.animals.canine.random()).name}在${his}的腿上留下了抓痕，`,
					type: "health",
					effect: -1
				});
			}

			if (V.animals.hooved.length > 0) {
				r.push({
					text: `${he} 被一名性器特别硕大的 ${getAnimal(V.animals.hooved.random()).name} 弄伤了，`,
					type: "health",
					effect: -1
				});
			}

			if (V.animals.feline.length > 0) {
				r.push({
					text: `${he}成功同时容纳了两根${getAnimal(V.animals.feline.random()).name}，令围观者惊叹不已，`,
					type: "cash",
					effect: 1
				});
			}
		} else {
			r.push({
				text: `${he} 格外努力地干活，成功多卖了些农产品，`,
				type: "cash",
				effect: 1,
			});
		}

		r.push({
			text: `${he} 因模拟的户外环境而感到精力充沛`,
			type: "health",
			effect: 1,
		});

		r.push({
			text: `${he}意外吸入的农药让${him}感到恶心，`,
			type: "health",
			effect: -1,
		});

		return jsEither(r);
	}
};
