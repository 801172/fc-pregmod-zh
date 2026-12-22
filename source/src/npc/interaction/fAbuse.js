/**
 *
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.Interact.fAbuse = function(slave) {
	const node = new DocumentFragment();
	let r = [];

	const {
		He, His,
		he, his, him, himself
	} = getPronouns(slave);

	if (slave.assignment === Job.BODYGUARD) {
		if (slave.fetish === "masochist" && slave.fetishKnown === 1 && slave.fetishStrength > 95) {
			r.push(`你知道你的保镖有多喜欢被伤害，于是决定用 ${his} 自己特有的方式奖励 ${him}。`);
		} else if (slave.muscles < -5 && slave.skill.combat <= 30) {
			r.push(`看着你的保镖，你觉得${he}似乎并不那么危险，因为${he}甚至难以举起武器。你命令${him}与你比试，你轻松地压制了${him}，甚至没有流一滴汗。之后，你以惩罚${him}为借口来满足自己的欲望。`);
		} else if (slave.muscles >= -5 && slave.muscles <= 5 && slave.skill.combat > 30) {
			r.push(`你瞥了一眼你的保镖。${He}看起来${he}能够应对${himself}，你也知道${he}能做到，但${his}缺乏肌肉，使得${him}看起来有些虚弱。你告诉${him}，${he}的肌肉不够，你会自己惩罚${him}，因为你忽视了${his}的体型。`);
		} else if (slave.muscles > 50 && slave.skill.combat <= 30) {
			r.push(`你的保镖看起来强壮而强大，你知道 ${he} 其实根本无法应对 ${his} 的武器。你命令 ${him} 与你比试，用 ${his} 自己的肌肉对抗 ${him}，轻松获胜。之后，你以惩罚 ${him} 为借口来满足自己的欲望。`);
		} else if (slave.muscles > 5 && slave.skill.combat > 30) {
			r.push(`你的保镖站在你身旁。${He}绝对是个不可小觑的人物。你知道自己很难胜过${him}，也不想受伤，所以你只会告知${him}，${he}将进行某些特定训练。`);
		} else if (slave.muscles > 5 && slave.skill.combat <= 30) {
			r.push(`要知道，你的保镖看起来可能很健壮 ${he} can't really handle ${his} weapon. You order ${him} to spar with you; while ${he} may be quick, ${he} mostly just flails ${his} weapon around allowing you an easy win. Afterwards, you take the pretext of punishing ${him} to satisfy your urges.`);
		}
	}

	let assPain = 0;

	if (!hasAnyLegs(slave)) {
		r.push(`你把${his}无助的身躯放下任人施虐。虐待${him}几乎易如反掌；${his}`);
		if (hasAnyArms(slave)) {
			r.push(`leg`);
		} else {
			r.push(`limb`);
		}
		r.push(`更少的上身让 ${him} 任你摆布。`);
	} else {
		r.push(`你把${him}叫过来，好让你粗暴地玩弄`);
		if (V.seeRace === 1) {
			r.push(slave.race);
		}
		r.push(`贱人。你用一记开掌的耳光打在她的脸上${(!canSee(slave)) ? `; ${he} never saw it coming` : ``}。趁 ${he} 因震惊和疼痛而踉跄时，你紧接着`);
		if (slave.bellyPreg >= 600000) {
			r.push(`一记凶狠的耳光抽在${his}紧绷的孕肚上，`);
		} else if (slave.bellyFluid > 2000) {
			r.push(`一记凶狠的拳头砸进${his}臃肿的腹部，`);
		} else if (slave.dick > 0) {
			r.push(`对 ${his} 阴茎的猛烈抽打,`);
		} else if (slave.clit > 0) {
			r.push(`狠狠地抽打 ${his} 暴露的阴蒂，`);
		} else if (slave.nipples === "fuckable") {
			r.push(`狠狠地刺入 ${his} 的乳头阴道，`);
		} else if (slave.nipples === "huge") {
			r.push(`狠狠地拉扯 ${his} 的大乳头，`);
		} else if (slave.nipples === "inverted") {
			r.push(`对 ${his}敏感的、完全内翻的乳头两侧施以一次猛烈的捏压，`);
		} else if (slave.bellyPreg >= 100000) {
			r.push(`狠狠一巴掌拍在 ${his} 过度充盈的孕肚上，`);
		} else if (slave.preg > slave.pregData.normalBirth/4) {
			r.push(`一记凶狠的耳光抽在${his}怀孕的腹部上，`);
		} else if (slave.heels > 0) {
			r.push(`一记凶狠的刺击刺向${his}改造过的肌腱，`);
		} else if (slave.boobs >= 800) {
			r.push(`狠狠地抽打 ${his} 的巨大乳房，`);
		} else if (slave.bellyImplant >= 1500) {
			r.push(`狠狠一巴掌拍在 ${his} 因植入物而圆隆的腹部上，`);
		} else if (!(slave.chastityVagina)) {
			r.push(`朝着阴阜的狠狠一巴掌，`);
		} else {
			r.push(`对 ${his} 胸部的猛烈刺激,`);
		}

		if (slave.bellyFluid >= 10000) {
			if (slave.inflationMethod === 2) {
				r.push(`这导致${him}将所含的${his}${slave.inflationType}全部释放到${himself}上，随后因剧痛而崩溃成${his}的水坑躺在地上。`);
				deflate(slave);
			} else {
				r.push(`这导致${him}呕吐出${his}所包含的${slave.inflationType}，洒得到处都是${himself}，然后因剧痛而倒地，化作一滩${his}。`);
				deflate(slave);
			}
		} else if (slave.bellyFluid >= 5000) {
			if (random(1, 100) > slave.devotion) {
				r.push(`几乎迫使 ${him} 失去 ${his} 所含的 ${slave.inflationType}，但 ${he} 出于对你的忠诚控制着 ${himself}，而 ${he} 因剧痛倒在地上。`);
			} else {
				if (slave.inflationMethod === 2) {
					r.push(`这导致${him}将所含的${his}${slave.inflationType}全部释放到${himself}上，随后因剧痛而崩溃成${his}的水坑躺在地上。`);
					deflate(slave);
				} else {
					r.push(`这导致${him}呕吐出${his}所包含的${slave.inflationType}，洒得到处都是${himself}，然后因剧痛而倒地，化作一滩${his}。`);
					deflate(slave);
				}
			}
		} else {
			r.push(`这会使${him}痛苦地瘫倒在地。`);
		}
		if (!hasAnyArms(slave)) {
			if (slave.clothes !== "no clothing") {
				r.push(`你没有耐心看着 ${him} 在 ${his} 的 ${his} 衣服里扭动着逃出来，于是你粗暴地将 ${him} 从衣服里拽出来，确保以后会比对你对待 ${him} 的方式更珍惜 ${his} 的衣服。`);
			}
		} else {
			if (slave.clothes !== "no clothing" || slave.bellyAccessory !== "none") {
				r.push(`你告诉${him} ${he}有十秒钟的时间脱光衣服。`);
			}
			switch (slave.bellyAccessory) {
				case "a support band":
					r.push(`${His}的手指慌乱地摸索着，拼命想抓住${his}支撑带的魔术贴粘扣。`);
					break;
				case "a corset":
					r.push(`${His}的手指慌乱地摸索着${his}束腰的系带。`);
					break;
				case "an extreme corset":
					r.push(`${His}的手指拼命摸索着${his}紧身胸衣的系带，而${he}在被它包裹时过度换气，${he}则忙着解开。`);
					break;
			}
			switch (slave.clothes) {
				case "uncomfortable straps":
					r.push(`由于${his}急着从${his}的束缚中脱身，${he}绊了一跤，重重摔倒。`);
					break;
				case "clubslut netting":
					r.push(`在 ${his} 急于摆脱 ${his} 色情网状物 ${he} 的时候，绊倒摔了一跤。`);
					break;
				case "shibari ropes":
					r.push(`${his}急急忙忙想从${his}的绳缚中脱身，${he}却只把自己缠得更紧，还摔了一跤。`);
					break;
				case "a latex catsuit":
				case "restrictive latex":
					r.push(`${his}匆忙想从${his}紧贴的乳胶衣中脱身，结果${he}绊了一跤，在一团乳胶和颤抖的肉体中摔了个结实。`);
					break;
				case "a schutzstaffel uniform":
					r.push(`${He} 焦虑地在急于避免惩罚和害怕 ${he} 会弄坏 ${his} 的长裤之间挣扎。`);
					break;
				case "a slutty schutzstaffel uniform":
					r.push(`${He} 焦虑地在急于避免惩罚和害怕 ${he} 会撕破 ${his} 的迷你裙之间挣扎。`);
					break;
				case "a military uniform":
				case "a red army uniform":
				case "a confederate army uniform":
					r.push(`${He} 焦虑地在急于避免惩罚和害怕 ${he} 会弄坏 ${his} 的衬衫之间挣扎。`);
					break;
				case "a mounty outfit":
					r.push(`${He} 焦虑地在急于避免惩罚和害怕 ${he} 会弄坏 ${his} 的裤子之间挣扎。`);
					break;
				case "a nice nurse outfit":
					r.push(`${He}迅速扯下${his}宽松的手术服。`);
					break;
				case "a biyelgee costume":
					r.push(`${He}迅速扯下${his}宽松的连衣裙。`);
					break;
				case "a mini dress":
					r.push(`${He} 费力地脱下 ${his} 紧身迷你裙。`);
					break;
				case "attractive lingerie":
					r.push(`${He} 几乎在 ${his} 的匆忙中撕破了 ${his} 精致的内衣以避免惩罚。`);
					break;
				case "a succubus outfit":
					if (["a corset", "an extreme corset"].includes(slave.bellyAccessory)) {
						r.push(`${He}费力地摆弄着${his}皮质束腰。`);
					} else {
						r.push(`恐慌袭来，${he}急忙脱掉${his}身上剩下的衣物。`);
					}
					break;
				case "spats and a tank top":
					r.push(`${He} 匆忙脱下 ${his} 上衣，挣扎着从 ${his} 紧身裤中脱身。`);
					break;
				case "lederhosen":
					r.push(`${He} 匆忙脱下${his}上衣，费力地解开${his}紧身短裤的扣子。`);
					break;
				case "attractive lingerie for a pregnant woman":
					r.push(`${He}迅速脱下${his}背心和紧身胸罩，随后慌了神，索性把${his}的丝绸内裤扯了下来。`);
					break;
				case "a maternity dress":
					r.push(`${He} 匆忙拉下${his}连衣裙，露出${his}身体。`);
					break;
				case "a dirndl":
					r.push(`${He} 匆忙拉下${his}连衣裙，露出${his}身体。`);
					break;
				case "a long qipao":
					r.push(`${He} 匆忙拉下${his}连衣裙，露出${his}身体。`);
					break;
				case "stretch pants and a crop-top":
					r.push(`${He} 匆忙地把 ${his} 露脐上衣从 ${his} 头上套过，又费力地脱 ${his} 弹力裤，结果缠在一起摔倒了。`);
					break;
				case "a cheerleader outfit":
					r.push(`${He}猛地将${his}的啦啦队短裙往下拉，并扯下${his}的荡妇上衣。`);
					break;
				case "a string bikini":
					r.push(`${He} 在 ${his} 匆忙脱出 ${his} 细绳底裤时，狠狠掐了 ${himself} 两腿之间一把。`);
					break;
				case "a nipple bikini":
					r.push(`${He} 迅速扯下 ${his} 比基尼。`);
					break;
				case "a scalemail bikini":
					r.push(`${He} 急于脱下 ${his} 的鳞甲上衣，匆忙中在 ${his} 的胸部划出了一道小口子，这道伤痕属于 ${himself}，而 ${his} 则是造成这一切的原因。`);
					break;
				case "striped panties":
					r.push(`${He}一把扯下${his}的内裤，把它们踢到一边。`);
					break;
				case "a monokini":
					r.push(`${He}几乎扯断了${his}单件泳衣的肩带，${his}急忙要把它脱掉。`);
					break;
				case "overalls":
				case "overalls and flannel":
					r.push(`${He}几乎扯断了${his}背带裤的肩带，${his}急忙要把它脱掉。`);
					break;
				case "an apron":
					r.push(`${He}迅速解开${his}围裙的带子，把围裙从${his}头上掀了过去。`);
					break;
				case "a hijab and blouse":
				case "conservative clothing":
					r.push(`${He}在${his}匆忙间扯掉了${his}衬衫上的几颗纽扣。`);
					break;
				case "Western clothing":
					r.push(`${He}在${his}匆忙脱衣时，不小心扯掉了${his}法兰绒衬衫上的几颗纽扣。`);
					break;
				case "a cybersuit":
					r.push(`${He} 哭泣着，${he} 知道 ${he} 在这么短的时间内几乎无法取下 ${his} 的面罩，更不用说整套身体服了，但 ${he} 还是尝试了。`);
					break;
				case "a tight Imperial bodysuit":
					r.push(`${He}拼命想把${his}紧身衣脱下来，但在你给的短暂时间里只能手忙脚乱地把它褪到一半。`);
					break;
				case "battlearmor":
					r.push(`${He} 哭泣着，${he} 知道 ${he} 在这么短的时间内几乎无法取下 ${his} 的护臂，更不用说整套服装了，但 ${he} 还是尝试了。`);
					break;
				case "Imperial Plate":
					r.push(`${He}轻声呜咽，知道${him}需要整整几分钟才能完全脱下${his}的超重型帝国板甲。尽管如此，${he}还是努力尝试。让这台重甲坦克在你身下扭动，几乎有些好笑。`);
					break;
				case "a fallen nuns habit":
					r.push(`${He}拼命拉扯${his}紧身乳胶修女服上的系带。`);
					break;
				case "a chattel habit":
					r.push(`${He}轻松地脱下${his}的修女服，因为它本就是为快速脱除而设计的。`);
					break;
				case "a penitent nuns habit":
					r.push(`${He}将${his}粗布修道服拉过${his}的头，露出${his}磨伤的皮肉。`);
					break;
				case "cutoffs and a t-shirt":
					r.push(`${He}扭身脱下${his}短裤，把${his}T恤从${his}头上甩了过去。`);
					break;
				case "a slutty nurse outfit":
					r.push(`在那么短的时间内脱下${his}紧身护士服是不可能的，但${he}还是尝试了。`);
					break;
				case "a schoolgirl outfit":
					r.push(`${His} 的女学生装很容易被脱下：${he} 拉下 ${his} 薄薄的裙子，并撕下 ${his} 的小衬衫，${he} 的身体就这样暴露出来了。`);
					break;
				case "a kimono":
					r.push(`在那么短的时间内脱下${his}的和服绝对是不可能的，但${he}还是尝试了。`);
					break;
				case "a klan robe":
					r.push(`因为${he}在${his}的长袍下面赤裸着，${he}只是将它们从${his}的头上提起来。`);
					break;
				case "a hijab and abaya":
				case "a niqab and abaya":
					r.push(`因为${he}在${his}的阿巴雅下面赤裸着，${he}只是将它从${his}的头上提起来。`);
					break;
				case "a burqa":
					r.push(`因为${he}在${his}的布卡下面赤裸着，${he}只是将它从${his}的头上提起来。`);
					break;
				case "a tube top and thong":
					r.push(`${He}扭身脱下${his}丁字裤，把${his}抹胸从${his}头上甩了过去。`);
					break;
				case "a button-up shirt and panties":
					r.push(`${He} 褪下${his}的内裤，并把${his}的衬衫掀过${his}的头顶。`);
					break;
				case "a gothic lolita dress":
					r.push(`在那么短的时间内脱下${his}的洛丽塔裙是不可能的，但${he}还是尝试了。`);
					break;
				case "a hanbok":
					r.push(`${He} 在${his}急切中脱衬衫，结果把${his}衬衫的缝线都扯开了。`);
					break;
				case "a bra":
					r.push(`因为${he}在${his}的胸罩下面赤裸着，${he}只是将它从${his}的头上提起来。`);
					break;
				case "a button-up shirt":
					r.push(`因为${he}在${his}的衬衫下面赤裸着，${he}只是将它从${his}的头上提起来。`);
					break;
				case "a nice pony outfit":
					r.push(`${He} 呜咽着，因为 ${he} 知道在没有帮助的情况下，${he} 无法脱下 ${his} 的衣物。`);
					break;
				case "a slutty pony outfit":
					r.push(`${He} 呜咽着，因为 ${he} 知道在没有帮助的情况下，${he} 无法脱下 ${his} 的衣物。`);
					break;
				case "a sweater":
					r.push(`因为${he}在${his}的毛衣下面赤裸着，${he}只是将它从${his}的头上提起来。`);
					break;
				case "a tank-top":
					r.push(`因为 ${he} 的裸体在 ${his} 的背心下， ${he} 只是将它从 ${his} 的头上提起来。`);
					break;
				case "a thong":
					r.push(`${He}从${his}的丁字裤中滑出来，把它踢到一边。`);
					break;
				case "a tube top":
					r.push(`因为 ${he} 在 ${his} 的管状上衣下赤裸着身体，${he} 只是将它从 ${his} 的头上取下。`);
					break;
				case "a one-piece swimsuit":
					r.push(`因为${he}在${his}的泳装下裸露，${he}只是将泳装拉过${his}的臀部，然后扭动着脱下。`);
					break;
				case "a police uniform":
					r.push(`${He} 几乎在 ${his} 的匆忙中撕坏了 ${his} 的制服，以避免惩罚。`);
					break;
				case "a striped bra":
					r.push(`因为${he}在${his}的胸罩下面赤裸着，${he}只是将它从${his}的头上提起来。`);
					break;
				case "striped underwear":
					r.push(`${He}毫不费力地脱下${his}的胸罩和内裤。`);
					break;
				case "a skimpy loincloth":
					r.push(`${He}从${his}的缠腰布中滑出来，把它踢到一边。`);
					break;
				case "a slutty klan robe":
					r.push(`${He} 脱下 ${his} 的长袍，把它扔到一边。`);
					break;
				case "a sports bra":
					r.push(`因为${he}在${his}的胸罩下面赤裸着，${he}只是将它从${his}的头上提起来。`);
					break;
				case "a sweater and panties":
					r.push(`${He} 在 ${his} 的匆忙中扯下 ${his} 的毛衣，迅速从 ${his} 的内裤中滑脱出来。`);
					break;
				case "a t-shirt":
					r.push(`因为${he}在${his}的T恤下是赤裸的，${he}只是将它从${his}头上拉过并扔到一边。`);
					break;
				case "a tank-top and panties":
					r.push(`${He} 扯下 ${his} 的 T 恤，褪下 ${his} 的内裤。`);
					break;
				case "a t-shirt and thong":
					r.push(`${He} 扯下 ${his} 的 T 恤，褪下 ${his} 的丁字裤。`);
					break;
				case "an oversized t-shirt and boyshorts":
					r.push(`${He}一把扯下${his}的T恤，又褪下${his}的平角短裤。`);
					break;
				case "an oversized t-shirt":
					r.push(`${He}扯下${his}的T恤。`);
					break;
				case "a t-shirt and jeans":
					r.push(`${He} 一把扯下${his}的T恤，却费劲地扭动着想脱掉${his}蓝色牛仔裤。`);
					break;
				case "boyshorts":
					r.push(`${He} 迅速脱下${his}的短裤。`);
					break;
				case "cutoffs":
					r.push(`${He}迅速从${his}的短裤里扭身出来。`);
					break;
				case "leather pants and pasties":
					r.push(`${He} 扯下 ${his} 的乳贴，但费力地扭动着想从 ${his} 的皮裤里脱出来。`);
					break;
				case "leather pants":
					r.push(`${He} 费力地从 ${his} 皮裤里扭动脱出。`);
					break;
				case "panties":
					r.push(`${He} 迅速脱下${his}的内裤。`);
					break;
				case "sport shorts and a t-shirt":
					r.push(`${He} 扯下 ${his} 衬衫，褪下 ${his} 短裤。`);
					break;
				case "a t-shirt and panties":
					r.push(`${He} 扯下 ${his} 的 T 恤，褪下 ${his} 的内裤。`);
					break;
				case "panties and pasties":
					r.push(`${He} 扯下 ${his} 乳贴，褪下 ${his} 内裤。`);
					break;
				case "pasties":
					r.push(`${He} 急忙扯下${his}的乳贴。`);
					break;
				case "sport shorts and a sports bra":
					r.push(`${He} 脱下${his}短裤，扔掉${his}胸罩。`);
					break;
				case "jeans":
					r.push(`${He} 费力地从 ${his} 蓝色牛仔裤里扭动脱出。`);
					break;
				case "a sweater and cutoffs":
					r.push(`${He} 随手脱掉 ${his} 毛衣，褪下 ${his} 短裤。`);
					break;
				case "leather pants and a tube top":
					r.push(`${He} 一把扯下${his}的抹胸，却费劲地扭动着想脱掉${his}皮裤。`);
					break;
				case "sport shorts":
					r.push(`${He} 迅速脱下${his}的短裤。`);
					break;
				case "battledress":
					r.push(`${He} 一气呵成地扯下 ${his} 的背心，解开 ${his} 的腰带，然后拉下 ${his} 的裤子，不过 ${his} 的靴子卡住了 ${him}，仍然留在脚上。`);
					break;
				case "a slutty outfit":
					r.push(`${He}匆忙地脱去${himself}身上${his}精心挑选的服装。`);
					break;
				case "a slave gown":
					r.push(`${He} 焦虑地在急于避免惩罚和害怕 ${he} 会撕裂 ${his} 精致的礼服之间挣扎。`);
					break;
				case "a halter top dress":
				case "an evening dress":
					r.push(`${He} 焦虑地在急于避免惩罚和害怕 ${he} 会撕裂 ${his} 精致的连衣裙之间挣扎。`);
					break;
				case "a ball gown":
					r.push(`${He} 焦虑地在急于避免惩罚和害怕 ${he} 会撕裂 ${his} 精致的丝绸礼服之间挣扎。`);
					break;
				case "nice business attire":
					r.push(`${He} 焦虑地在急于避免惩罚和害怕 ${he} 会弄坏 ${his} 的衬衫之间挣扎。`);
					break;
				case "slutty business attire":
					r.push(`${He} 焦虑地在急于避免惩罚和害怕 ${he} 会因为 ${his} 的匆忙而撕裂 ${his} 的西装之间挣扎。`);
					break;
				case "a nice maid outfit":
					r.push(`${He}把${his}的连衣裙从${his}头上拉过去，并迅速解开${his}衬衫的扣子，一颗接一颗。`);
					break;
				case "a slutty maid outfit":
					r.push(`${His} 短裙很容易脱下，但 ${he} 笨手笨脚地解着 ${his} 紧身衬衫的纽扣。`);
					break;
				case "a comfortable bodysuit":
					r.push(`${He} 焦虑地在急于避免惩罚和害怕 ${he} 会拉伸 ${his} 的身体服之间挣扎。`);
					break;
				case "a burkini":
					r.push(`${He} 焦虑地在急于避免惩罚和害怕 ${he} 会拉伸 ${his} 的比基尼泳衣之间挣扎。`);
					break;
				case "a leotard":
					r.push(`${His}的紧身衣太紧了，${he}得费很大劲才能这么快把它脱下来。`);
					break;
				case "a bunny outfit":
					r.push(`${He} 焦急地在急于避免惩罚和害怕 ${he} 会在 ${his} 的长筒袜中插入跑鞋之间挣扎。`);
					break;
				case "kitty lingerie":
					r.push(`${He} 几乎因 ${his} 的装饰内衣在 ${his} 的匆忙中撕裂，以避免受到惩罚。`);
					break;
				case "harem gauze":
					r.push(`${He} 焦虑地在急于避免惩罚和害怕 ${he} 会撕裂 ${his} 薄薄的纱布之间挣扎。`);
					break;
				case "a Santa dress":
					r.push(`${He} 在${his}挣扎着脱下衣服时，扯掉了${his}裙子的一些白色毛边。`);
					break;
				case "slutty jewelry":
					r.push(`${He}匆忙地从${his}脖子上摘下精美的珠宝，${hasBothArms(slave) ? `wrists` : `wrist`} and ${hasBothLegs(slave) ? `ankles` : `ankle`}.`);
					break;
				case "a courtesan dress":
					if (["a corset", "an extreme corset"].includes(slave.bellyAccessory)) {
						r.push(`${His}的手指拼命地摸索着${his}束腰的绑带，心里清楚脱掉它之后还有大片衣裙要除去。`);
					} else {
						r.push(`恐慌涌上心头，${he} 意识到还有这么多衣服需要脱掉。${his} 急忙用 ${his} 的脚勾住 ${he} 的袖子，然后摔倒在地，露出 ${his} 光溜溜的屁股。`);
					}
					break;
				case "a bimbo outfit":
					r.push(`${he}三两下就脱掉了${his}的服装。`);
					break;
				case "slave rags":
					r.push(`${He} 迅速撕下 ${his} 破布。`);
					break;
				case "a slutty magical girl costume":
					r.push(`${His}的裙子很快就脱了下来，但紧身衣本来就是设计成性爱时穿着的，${he}试图脱掉它时反而把${him}绊住了。`);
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
					r.push(`${He} 尽 ${he} 所能及时脱掉衣服。`);
					break;
				// end WIP
			}
		}
	}

	if (slave.fetish === "masochist" && slave.fetishKnown === 1 && slave.fetishStrength > 95) {
		r.push(`那一下耳光似乎让${him}兴奋起来，看到${his}坚硬的乳头和湿润的阴道，以及${his}几乎恳求更多的目光。`);
	} else if (slave.fetish === "masochist" && slave.fetishKnown === 1 && slave.fetishStrength > 60) {
		r.push(`${He}似乎对接下来要发生的事有些期待。`);
	}

	if (V.PC.dick !== 0) {
		if (hasAnyArms(slave) && App.Data.clothes.get(slave.clothes).exposure <= 3) {
			r.push(`${he}脱衣时，你的`);
		} else {
			r.push(`你的`);
		}
		r.push(`坚硬的阴茎升起，${(V.PC.vagina !== -1) ? `revealing your pussy and ` : ``} earning`);
	} else {
		if (hasAnyArms(slave) && App.Data.clothes.get(slave.clothes).exposure <= 3) {
			r.push(`${he}脱衣时，你`);
		} else {
			r.push(`你`);
		}
		r.push(`戴上大得残忍的假阳具，赚得`);
	}
	if (slave.fetish === "masochist" && slave.fetishKnown === 1 && slave.fetishStrength > 95) {
		r.push(`a sultry look`);
	} else if (slave.fetish === "masochist" && slave.fetishKnown === 1 && slave.fetishStrength > 60) {
		r.push(`a shy look`);
	} else {
		r.push(`a frightened glance`);
	}
	r.push(`from your victim.`);

	if (isAmputee(slave)) {
		if (App.Data.clothes.get(slave.clothes).exposure <= 3) {
			r.push(`你变得不耐烦，一把扯下${his}无肢躯干上的衣服`);
		} else {
			r.push(`你走向${him}`);
		}
		r.push(`并狠狠地打${him}的屁股；把${him}转过来展示`);
		if (slave.vagina > -1) {
			r.push(`${his} holes`);
		} else {
			r.push(`${his} hole`);
		}
		r.push(`to you and`);
		if (slave.fetish === "masochist" && slave.fetishKnown === 1 && slave.fetishStrength > 60) {
			if (canAchieveErection(slave)) {
				r.push(`正在使 ${his} 挺起阴茎`);
			} else if (slave.vagina > -1) {
				r.push(`使${his}阴道跳动`);
			} else {
				r.push(`让${his}的肛门抽动`);
			}
		}
		r.push(`with anticipation.`);
	} else {
		r.push(`你命令${him}展示`);
		if (slave.vagina > -1) {
			r.push(`${his} holes`);
		} else {
			r.push(`${his} hole`);
		}
		r.push(`对你，并残酷地打${him}的屁股`);
		if (slave.fetish === "masochist" && slave.fetishKnown === 1 && slave.fetishStrength > 60) {
			if (canAchieveErection(slave)) {
				r.push(`正在使 ${his} 挺起阴茎`);
			} else if (slave.vagina > -1) {
				r.push(`使${his}阴道跳动`);
			} else {
				r.push(`让${his}的肛门抽动`);
			}
		}
		if (slave.devotion < -50) {
			r.push(`until ${he} complies.`);
		} else if (slave.devotion < -20) {
			r.push(`当 ${he} 缓慢地顺从时。`);
		} else if (slave.devotion <= 20) {
			r.push(`当 ${he} 恐惧地顺从时。`);
		} else if (slave.devotion <= 50) {
			r.push(`当${he}急忙遵从时。`);
		} else {
			r.push(`as ${he} complies.`);
		}
	}

	r.push(`${His} ${slave.skin}${V.seeRace === 1 ? `, ${slave.race}` : ``} ass`);
	const skinToneLvl = skinToneLevel(slave.skin);
	if (App.Medicine.Modification.dyedSkins.includes(slave.skin)) {
		r.push(`几乎看不出挨过打。`);
	} else if (skinToneLvl < 5) {
		r.push(`把打屁股的情形展示得极为清楚。`);
	} else if (skinToneLvl < 12) {
		r.push(`把挨打的样子展示得很好。`);
	} else if (skinToneLvl < 20) {
		r.push(`几乎看不出挨过打。`);
	} else {
		r.push(`挨了打却几乎看不出任何痕迹。`);
	}

	if (slave.chastityPenis === 1) {
		r.push(`你扯下了${his}的贞操锁，尽管${he}知道不该因此松一口气。${His}的阴茎现在只是变得脆弱，并不是自由了。`);
	}

	if (slave.collar ==="dog collar and a leash") {
		r.push(`你拉扯着从 ${his} 颈部挂下来的绳子，切断 ${his} 的氧气供应，让 ${him} 咳嗽起来。你用力掐住 ${him}，直到 ${his} 的眼睛开始闭上，${his} 的嘴唇变成紫色，${he} 咳嗽着喘不过气来，但你不会让 ${him} 休息，直到你把 ${him} 强行推回原位。`);
	}

	if (slave.anus === 0) {
		r.push(`这个贱人仍然是个处女，而且你现在并不打算立刻占有她，但你威胁要强奸${his}的处女屁股来折磨${him}一段时间，最后才决定接受${his} ${canPenetrateThroat(V.PC) ? `gagging throat` : `wretching mouth`}.`);
		seX(slave, "oral", V.PC, "penetrative");
	} else if (slave.chastityVagina && canDoAnal(slave)) {
		r.push(`母狗戴着贞洁带，所以当 ${he} 看到你强行插入时并不感到意外。`);
		if (V.PC.dick === 0) {
			r.push(`the strap-on`);
		} else {
			r.push(`your dick`);
		}
		r.push(`顶进 ${his} 的屁股。让 ${him} 吃惊的是，你竟把一两根手指和阴茎一起滑进去，把 ${him} 撑到疼痛的地步。`);
		r.push(VCheck.Anal(slave, 1));
		assPain = 1;
	} else if (slave.vagina === 0) {
		r.push(`这个女孩仍然是处女，你此刻并不打算夺走她的童贞，但你用威胁强奸${his}的处女阴蒂来折磨${him}一段时间，最后决定对${his}${canPenetrateThroat(V.PC) ? `gagging throat` : `wretching mouth`}.`);
		seX(slave, "oral", V.PC, "penetrative");
	} else if (slave.bellyPreg >= 600000) {
		r.push(`母狗的肚子已经快要破裂了，因此剧烈的性交对${him}来说会很痛苦且可怕。你用力地插入${him}，导致${his}紧绷的腹部隆起，并让${his}的孩子在${his}紧绷的子宫内扭动。`);
		if (V.PC.vagina !== -1 && V.PC.dick !== 0) {
			r.push(`对${him}来说幸运的是，这让你湿得厉害，一些淫水顺着流到你的肉棒上，充当了临时润滑剂。`);
		}
		r.push(`你残酷地插着${him}，直到${he}恳求你停下来，而你已经接近高潮。更多的精液不会让这个贱人更怀孕，但你仍然在${him}体内射精。`);
		r.push(VCheck.Vaginal(slave, 1));
	} else if (slave.bellyPreg >= 120000) {
		r.push(`母狗怀孕非常严重，因此剧烈的性交对${him}来说会很不舒服且令人担忧。你进行了剧烈的性交。${He}哭泣着，你毫无怜悯地来回摇晃着${his}巨大的腹部，迫使${his}已经紧绷的腹部进一步隆起，${he}则在感受到你的阴茎头撞击${his}子宫时发出呜咽。`);
		if (V.PC.vagina !== -1 && V.PC.dick !== 0) {
			r.push(`对${him}来说幸运的是，这让你湿得厉害，一些淫水顺着流到你的肉棒上，充当了临时润滑剂。`);
		}
		r.push(`更多的精液不会让母狗更怀孕，但你还是会把精液射进 ${him} 的体内。`);
		r.push(VCheck.Vaginal(slave, 1));
	} else if (slave.preg > slave.pregData.normalBirth/2) {
		r.push(`母狗怀孕了，因此剧烈的性交对${him}来说会很不舒服甚至令人担忧。你进行了剧烈的性交。${He}哭泣着，你毫无怜悯地来回摇晃着${his}巨大的腹部，${he}在感受到你的阴茎头撞击${his}子宫时发出呜咽。`);
		if (V.PC.vagina !== -1 && V.PC.dick !== 0) {
			r.push(`对${him}来说幸运的是，这让你湿得厉害，一些淫水顺着流到你的肉棒上，充当了临时润滑剂。`);
		}
		r.push(`更多的精液不会让母狗更怀孕，但你还是会把精液射进 ${him} 的体内。`);
		r.push(VCheck.Vaginal(slave, 1));
	} else if (slave.pregKnown === 1) {
		r.push(`那个贱人知道${he}怀孕了，即使现在还不明显，所以激烈的性交对${him}来说会很不舒服，甚至令人担忧。你进行了激烈的性交。${He}在你无情地撞击${his}的阴道时发出抽泣声，并在${he}感受到你的阴茎头撞击${his}的子宫时发出哀鸣。`);
		if (V.PC.vagina !== -1 && V.PC.dick !== 0) {
			r.push(`对${him}来说幸运的是，这让你湿得厉害，一些淫水顺着流到你的肉棒上，充当了临时润滑剂。`);
		}
		r.push(`更多的精液不会让母狗更怀孕，但你还是会把精液射进 ${him} 的体内。`);
		r.push(VCheck.Vaginal(slave, 1));
	} else if (slave.vagina === 1) {
		r.push(`母狗的阴道很紧，所以你猛力插入`);
		if (V.PC.dick === 0) {
			r.push(`the strap-on`);
		} else {
			r.push(`your dick`);
		}
		r.push(`进入 ${him} 不加任何前言，狠狠地 fuck ${him} 。`);
		if (V.PC.vagina !== -1 && V.PC.dick !== 0) {
			r.push(`对${him}来说幸运的是，这让你湿得厉害，一些淫水顺着流到你的肉棒上，充当了临时润滑剂。`);
		}
		r.push(`${His} 肉体因强奸的痛苦而痉挛。你很快就射了。`);
		r.push(VCheck.Vaginal(slave, 1));
	} else if (slave.anus === 1) {
		r.push(`母狗的屁股很紧，所以你猛力插入`);
		if (V.PC.dick === 0) {
			r.push(`the strap-on`);
		} else {
			r.push(`your dick`);
		}
		r.push(`强行将阴茎插入 ${him} 的体内，不使用润滑剂，狠狠地插入 ${him}，但不要损坏你的财产。`);
		if (V.PC.vagina !== -1 && V.PC.dick !== 0) {
			r.push(`对${him}来说幸运的是，这让你湿得厉害，一些淫水顺着流到你的肉棒上，充当了临时润滑剂。`);
		}
		r.push(`${His}的肛门因强奸的痛苦而痉挛。你剧烈地射精了。`);
		r.push(VCheck.Anal(slave, 1));
		assPain = 1;
	} else if (slave.dick > 0 && slave.scrotum > 0) {
		r.push(`You ram`);
		if (V.PC.dick === 0) {
			r.push(`the strap-on`);
		} else {
			r.push(`your dick`);
		}
		r.push(`进入${his}的娘娘腔屁股，没有使用润滑剂。当${he}缩缩时，你宣布${he}将参与给${himself}带来肛门疼痛。${He}无力地向你顶去，于是你给了${his}的睾丸一个真正痛苦的耳光。`);
		if (V.PC.dick === 0) {
			r.push(r.pop() + ".");
		} else {
			r.push(`那让${his}的肛门环因你的阴茎而变得僵硬而美味。`);
		}
		r.push(`为了避免进一步的惩罚，${he} 几乎要用力地 fuck ${himself} 你，以至于差点伤害到 ${himself}。`);
		if (V.PC.vagina !== -1 && V.PC.dick !== 0) {
			r.push(`对${him}来说幸运的是，这让你湿得厉害，一些淫水顺着流到你的肉棒上，充当了临时润滑剂。`);
		}
		r.push(`You orgasm explosively.`);
		r.push(VCheck.Anal(slave, 1));
		assPain = 1;
	} else if (slave.dick > 0) {
		r.push(`You ram`);
		if (V.PC.dick === 0) {
			r.push(`the strap-on`);
		} else {
			r.push(`your dick`);
		}
		r.push(`进入 ${his}被阉割的臀部，不使用润滑剂，并尽可能用力地对 ${him}进行肛交，而不会损坏你的财产。`);
		if (V.PC.vagina !== -1) {
			r.push(`对${him}来说幸运的是，这让你湿得厉害，一些淫水顺着流到你的肉棒上，充当了临时润滑剂。`);
		}
		r.push(`${He}的屁股这么骚，以至于${he}都表现出了一点享受的迹象，但每次一发生，你就会用抽打和拍打${his}的阴茎来制止。你猛烈地射精了。`);
		r.push(VCheck.Anal(slave, 1));
		assPain = 1;
	} else {
		r.push(`${He}没有特别的肉体目标可供虐待，所以你狠狠地强奸了${him}，一边做着事，一边狠狠地抽打${him}。${He}哭泣着、呜咽着；你结束了。`);
		r.push(VCheck.Both(slave, 1));
	}
	if (slave.assignment !== Job.BODYGUARD) {
		r.push(`这让${him}在地板上抽泣`);
		if (V.PC.dick === 0) {
			r.push(`当你脱下穿戴式假阳具，把它扔到${his}脸上。`);
		} else {
			r.push(`带着精液从${him}滴落。`);
		}
	} else if (slave.assignment === Job.BODYGUARD && slave.fetish === "masochist" && slave.fetishKnown === 1 && slave.fetishStrength > 95) {
		r.push(`${He} 匆忙地向你道谢，努力从奖赏的快感中挣脱出来。${He} 很快重新在 ${his} 双脚上站稳，踉跄着走向淋浴间，以确保你不会太久处于无人保护的状态。`);
	} else {
		r.push(`尽管${he}身体状况有些糟糕，${he}还是跳回${his}双脚上，踉跄着朝淋浴间走去，以确保你不会太久无人保护。`);
	}

	if (slave.assignment !== Job.BODYGUARD) {
		if (slave.minorInjury === 0) {
			if (assPain === 1) {
				r.push(`肛门强奸让 ${him} 的肛门感到疼痛`);
			} else if (random(1, 100) > 50) {
				slave.minorInjury = either("black eye", "bruise", "split lip");
				r.push(`你的虐待给${him}造成了${slave.minorInjury}。`);
			}
		}
	}

	if (slave.bellyPreg >= 600000) {
		r.push(`粗暴的性交对 ${his} 的巨大怀孕来说 <span class="health dec">非常不健康</span>。`);
		healthDamage(slave, 40);
	}

	if (slave.assignment === Job.BODYGUARD) {
		if (slave.muscles <= 5 && slave.skill.combat <= 30) {
			r.push(`你的保镖将此视为对${his}无用性的惩罚。`);
		} else if (slave.muscles <= 5 && slave.skill.combat > 30) {
			r.push(`你的保镖接受这个作为对${his}缺乏肌肉的惩罚`);
		} else if (slave.muscles > 30 && slave.skill.combat <= 30) {
			r.push(`你的保镖将此视为对${his}缺乏战斗技巧的惩罚`);
		} else if (slave.muscles > 5 && slave.skill.combat > 30) {
			r.push(`你的保镖只将其视为${his}身体训练的一部分而接受了。`);
		} else if (slave.muscles > 5 && slave.skill.combat <= 30) {
			r.push(`你的保镖接受这个作为对${his}缺乏专业知识的惩罚`);
		}
		if (slave.fetish === "masochist" && slave.fetishStrength > 60 && slave.fetishKnown === 1) {
			r.push(`不过${he}私下里从痛苦和羞辱中获得了快感。`);
		}
	} else if (slave.fetish === "masochist" && slave.fetishStrength > 60 && slave.fetishKnown === 1) {
		r.push(`${He} 暗地里从疼痛和羞辱中获得快感。`);
	} else if (FutureSocieties.isActive('FSDegradationist')) {
		r.push(`${He} 知道堕落主义生态建筑不会善待 ${him}，所以即使 ${he} 心怀怨恨，${he} 也试着接受它。`);
	} else if (slave.devotion < -50) {
		r.push(`${His}对<span class="mediumorchid">的仇恨</span>和对<span class="gold">的恐惧</span>已经增加了。`);
		slave.devotion-=4;
		slave.trust-=4;
	} else if (slave.devotion < -20) {
		r.push(`${His} <span class="mediumorchid">对你的抵抗</span>和<span class="gold">对你的恐惧</span>已经增加。`);
		slave.devotion-=4;
		slave.trust-=4;
	} else if (slave.devotion <= 20) {
		r.push(`${His} <span class="gold">对你的恐惧</span>中夹杂着<span class="mediumorchid">仇恨</span>。`);
		slave.devotion-=4;
		slave.trust-=4;
	} else if (slave.devotion <= 50) {
		r.push(`${His} <span class="mediumorchid">对你的服从减少了</span>，而${he} <span class="gold">对进一步虐待的恐惧</span>则加深了。`);
		slave.devotion-=4;
		slave.trust-=4;
	} else {
		r.push(`${He} 对你如此忠诚，以至于 ${he} 将你的虐待视为 ${his} 理所当然，但 ${he} 现在 <span class="gold">fears</span> 你更多，对你的信任也更少。`);
		slave.trust-=4;
	}

	if (random(1, 100) > (20+slave.devotion+slave.trust)) {
		if (slave.fetish !== "submissive" && slave.fetish !== "masochist" && slave.assignment !== Job.BODYGUARD) {
			const seed = random(1, 8);
			r.push(`残酷的虐待已使 ${him}`);
			if (seed === 1 && slave.behavioralFlaw !== "odd") {
				r.push(`<span class="red">行为怪异。</span>`);
				slave.behavioralFlaw = "odd";
			} else if (seed === 2 && slave.behavioralFlaw !== "anorexic") {
				r.push(`<span class="red">为了变漂亮而拼命让${himself}</span>挨饿，使其虚弱不堪。`);
				slave.behavioralFlaw = "anorexic";
			} else if (seed === 3 && slave.behavioralFlaw !== "gluttonous") {
				r.push(`<span class="red">压力性进食</span>，每当${he}有机会时。`);
				slave.behavioralFlaw = "gluttonous";
			} else if (seed === 4 && slave.behavioralFlaw !== "devout") {
				r.push(`<span class="red">私下祈祷</span>，只要${he}有机会。`);
				slave.behavioralFlaw = "devout";
			} else if (seed === 5 && slave.sexualFlaw !== "apathetic") {
				r.push(`<span class="red">对性事冷漠，</span>因为 ${he} 觉得这对 ${him} 不会顺利。`);
				slave.sexualFlaw = "apathetic";
			} else if (seed === 6 && slave.sexualFlaw !== "crude") {
				r.push(`<span class="red">在性方面粗俗，</span>出于一种无意识的信念，认为性是丑陋的，不值得付出努力。`);
				slave.sexualFlaw = "crude";
			} else if (seed === 7 && slave.sexualFlaw !== "judgemental") {
				r.push(`<span class="red">在性方面爱评判，</span>出于一种无意识的渴望，想让人们不够格与${him}发生性关系。`);
				slave.sexualFlaw = "judgemental";
			} else if (V.PC.dick !== 0) {
				r.push(`<span class="red">憎恨男人，</span>因为你强行将你的阴茎插进了${him}。`);
				slave.behavioralFlaw = "hates men";
			} else {
				r.push(`<span class="red">憎恨女人，</span>因为你强行将你的阴道插进了${him}。`);
				slave.behavioralFlaw = "hates women";
			}
		}
	}
	if (random(1, 100) > (50+slave.devotion+slave.trust) && slave.assignment !== Job.BODYGUARD) {
		if (slave.fetish !== Fetish.MINDBROKEN && slave.fetishKnown === 0 && !smartPiercingReinforcesFetish(slave)) {
			r.push(`${His} 对你虐待的接受已经扭曲了 ${his}`);
			if (random(1, 2) === 1 && slave.fetish !== "submissive") {
				r.push(`<span class="lightcoral">对顺从的性取向。</span>`);
				slave.fetish = "submissive";
				slave.fetishKnown = 1;
			} else if (slave.fetish !== "masochist") {
				r.push(`<span class="lightcoral">对受虐倾向的性取向。</span>`);
				slave.fetish = "masochist";
				slave.fetishKnown = 1;
			}
		}
	}
	if (slave.fetish === Fetish.MINDBROKEN && slave.relationship === -3) {
		if (slave.kindness) {
			slave.kindness = 0;
		}
	}
	App.Events.addParagraph(node, r);
	return node;
};
