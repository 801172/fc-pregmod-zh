/**
 *
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.Interact.fBoobs = function(slave) {
	const node = new DocumentFragment();
	let r = [];

	const {
		He, His,
		he, his, him, himself, hers
	} = getPronouns(slave);

	seX(slave, "mammary", V.PC, "penetrative");

	r.push(`你把${him}叫过来，好让你和${his}玩耍`);
	if (slave.boobs >= 20000) {
		r.push(`colossal`);
	} else if (slave.boobs >= 10000) {
		r.push(`massive`);
	} else if (slave.boobs >= 5000) {
		r.push(`monster`);
	} else if (slave.boobs >= 1000) {
		r.push(`huge`);
	} else if (slave.boobsImplant > 250) {
		r.push(`fake`);
	} else if (slave.boobs >= 650) {
		r.push(`big`);
	} else if (slave.boobs >= 300) {
		r.push(`small`);
	} else {
		r.push(`flat`);
	}
	r.push(`tits.`);

	if (slave.boobsTat === "tribal patterns") {
		r.push(`在${his}乳房上的纹身无疑吸引了${his}的乳头。`);
	} else if (slave.boobsTat === "scenes") {
		r.push(`${his}腹部上的纹身恰到好处地表明了你打算对${him}做什么：乳交。`);
	} else if (slave.boobsTat === "degradation") {
		r.push(`${his}胸部的纹身在暗示你，去使用那些乳房。`);
	}

	if (slave.nipples === "huge") {
		r.push(`${His}的乳头非常大，以至于它们向外突出时，给${his}的乳房带来不可避免的淫秽吸引力。`);
	} else if (slave.nipples === "puffy") {
		r.push(`${His}饱满的乳头渴望被亲吻。`);
	} else if (slave.nipples === "flat") {
		r.push(`${His}的乳头被${his}的植入物拉伸得几乎扁平，只剩下两个淫秽的小按钮。`);
	} else if (slave.nipples === "partially inverted" && slave.piercing.nipple.weight === 0) {
		r.push(`${His} 的部分倒置乳头在最轻微的刺激下应会突出。`);
	} else if (slave.nipples === "inverted" && slave.piercing.nipple.weight === 0) {
		r.push(`${His} 的倒置乳头在 ${his} 的乳晕上形成淫秽的小褶皱。`);
	} else if (slave.nipples === "fuckable") {
		if (slave.lactation) {
			r.push(`${His} 的乳头阴道正在渗出乳汁，并渴望被插入。`);
		} else {
			r.push(`${His} 的乳头阴蒂在 ${his} 的乳晕上形成了淫秽的小裂口。`);
		}
	}

	if (slave.piercing.nipple.weight > 1 && !hasAnyLegs(slave)) {
		r.push(`你带着${him}穿越过去，玩弄着她与${his}乳头之间的链条。`);
	} else if (slave.piercing.nipple.weight > 1) {
		r.push(`你拉着${him}，通过${his}乳头之间的链条。`);
	} else if (slave.piercing.nipple.weight === 1) {
		r.push(`${His} 乳头穿刺闪闪发光，极具诱惑力。`);
	}

	if (V.PC.belly >= 5000) {
		if (V.PC.dick !== 0) {
			r.push(`You lay ${him} down on the couch on ${his} back, lather oil onto ${his} breasts and gingerly straddle ${his} face; your stiff prick between ${his} 乳房和腹部下方，以及你饥渴的阴户上 ${his} 嘴。`);
			if (slave.boobs >= 20000) {
				r.push(`${His}的胸部巨大无比，你几乎难以维持这个姿势。它们完全吞没了你的阴茎，甚至威胁要将你怀孕的腹部也吞进去。在${his}舔舐和包裹着你私处的肉质牢笼之间，你很快便弄湿了${his}的脸，并将你的种子深深种入${his}的胸沟中。`);
			} else if (slave.boobs >= 10000) {
				r.push(`${His}的胸部如此庞大，你几乎难以维持这个姿势。它们完全吞没了你的阴茎，并在你怀孕的两侧膨胀起来。在${his}舔舐和包裹着你私处的肉质牢笼之间，你很快便弄湿了${his}的脸，并将你的种子深深种入${his}的胸沟中。`);
			} else if (slave.boobs >= 5000) {
				r.push(`${His}的乳房大得惊人，完全吞没了你的阴茎，并刺激着你怀孕的腹部。你将${his}的乳房挤压在你隆起的腹部下方，然后在它们之间以及你腹部的下方挺进，同时还将你的阴户摩擦在${his}的脸上。在${his}的舔舐和所有肉体与你的阴茎的摩擦下，你很快便在${his}的脸上射出精液，并将你的种子深深植入${his}的胸沟中。`);
			} else if (slave.boobs >= 1000) {
				r.push(`${His} 巨大的乳房很好地填满了你怀孕后隆起的腹部。你将它们挤压在一起，在隆起的腹部之间挺进，同时用你的阴部摩擦着 ${his} 的脸。伴随着 ${his} 的舔舐，以及所有肉体与你阴茎的摩擦，你很快便让 ${his} 的脸浸湿，并将你的种子深深种入 ${his} 的胸沟中。`);
			} else if (slave.boobsImplant > 250) {
				r.push(`${His} 假乳房很好地填满了你怀孕后隆起的腹部。你将它们挤压在一起，在隆起的腹部之间挺进，同时用你的阴部摩擦着 ${his} 的脸。伴随着 ${his} 的舔舐，以及所有肉体与你阴茎的摩擦，你很快便让 ${his} 的脸浸湿，并将你的种子深深种入 ${his} 的胸沟中。`);
			} else if (slave.boobs >= 650) {
				r.push(`${His} 大大的乳房很好地填满了你怀孕后隆起的腹部。你将它们挤压在一起，在隆起的腹部之间挺进，同时用你的阴部摩擦着 ${his} 的脸。伴随着 ${his} 的舔舐，以及所有肉体与你阴茎的摩擦，你很快便让 ${his} 的脸浸湿，并将你的种子深深种入 ${his} 的胸沟中。`);
			} else if (slave.boobs >= 300) {
				r.push(`你必须在怀孕的腹部摸索，将你的阴茎抵在${his}娇小的乳房上。你用力顶着它们和你的手，另一只手则撩拨着你的腹部，同时将你的阴部摩擦在${his}的脸上。在${his}舔舐和你自己的撩拨下，你很快便浸湿了${his}的脸，并将你的精液洒满了${his}的前胸。`);
			} else {
				r.push(`你必须向前倾身，用自己怀孕的腹部将阴茎压在${his}平坦的胸部上，才能形成一个真正的通道来插入。你抚摸着自己的腹部${(V.PC.boobs >= 300) ? ` and breasts` : ``}，同时把你的阴部在${his}脸上摩擦。在${his}的舔舐和你自己的挑逗之间，用不了多久，你就把${his}的脸弄湿，并把你的精液溅到自己的下腹和${his}身前。你转过身，让${his}把你舔干净，然后才把你沉重的孕躯从${him}身上移开。`);
			}
		} else {
			r.push(`You lay ${him} down on the couch on ${his} back, lather oil onto ${his} breasts and gingerly straddle ${his} face; your needy cunt over ${his} 嘴。`);
			if (slave.boobs >= 20000) {
				r.push(`${His}的乳房如此巨大，你几乎难以维持这个姿势，但它们在${he}舔舐你时非常有趣。你用${his}亩的乳房肌肤按摩着你的怀孕腹部，用${hers}撩拨着你被拉伸的皮肤。你可以清楚地看到震动通过${his}的乳房传递，当你因嘴巴在你的阴部工作而颤抖时，${him}被彻底浸湿了。你跌入${his}无尽的胸沟中，短暂地休息片刻。`);
			} else if (slave.boobs >= 10000) {
				r.push(`${His}的乳房如此庞大，你几乎难以维持这个姿势，但它们在${he}舔舐你时非常有趣。你用${his}的乳房肌肤按摩着怀孕腹部的边缘，用${hers}撩拨着你被拉伸的皮肤。你可以清楚地看到震动通过${his}的乳房传递，当你因嘴巴在你的阴部工作而颤抖时，${him}被彻底浸湿了。你跌入${his}巨大的胸沟中，短暂地休息片刻。`);
			} else if (slave.boobs >= 5000) {
				r.push(`${His}的乳房大得惊人，足以成为你怀孕时的绝佳休息处，当${he}舔舐你时，你用隆起的腹部挑逗${his}的乳房，将它贴在上面，来回摩擦。你可以清楚地看到震动通过${his}的乳房传递开来，因为你的身体因嘴巴在你的阴道里工作而颤抖。彻底浸湿${him}后，你下了身，倚靠在${his}巨大的乳房上稍作休息。`);
			} else if (slave.boobs >= 1000) {
				r.push(`${His}的乳房巨大得足以支撑你的怀孕，当${he}舔舐你时，你将腹部越来越用力地压在上面，${his}的舌头深入你的褶皱中。你可以清楚地看到震动通过被挤压到你身体两侧的乳房组织传递开来，因为你的身体因嘴巴在你的阴道里工作而颤抖。彻底浸湿${him}后，你下了身，倚靠在${his}巨大的乳房上稍作休息。`);
			} else if (slave.boobs >= 650) {
				r.push(`${His}丰满的胸部很好地填满了你怀孕后隆起的腹部。你越来越用力地将腹部压在它们上面，而${his}的舌头则更深地探入你的褶皱中。你能明显看到震动通过被迫向两侧分开的胸部肌肤传递，随着你因嘴巴在你阴蒂上工作的刺激而颤抖。彻底浸湿了${him}，你下了马，倚靠在${his}丰满的胸部上稍作休息。`);
			} else if (slave.boobs >= 300) {
				r.push(`${His}的小乳房完全被你的怀孕所覆盖。你伸手到下面，抓住${his}的乳房，将它们按在你的阴部上。在摩擦${his}的乳房和${his}的舌头在你的阴道里工作之间，你很快达到高潮，彻底浸湿了${him}。`);
			} else {
				r.push(`${His} 平坦的胸部完全被你的怀孕覆盖了。你伸手到身下，摸索着直到找到 ${his} 的乳头。你戏弄着 ${his} 平坦的胸部，直到你达到极限，彻底浸湿了 ${him}，然后下马回到你的书桌前。`);
			}
		}
	} else if (isAmputee(slave)) {
		if (V.PC.dick !== 0) {
			r.push(`${His} limbless`);
			if (V.seeRace === 1) {
				r.push(slave.race);
			}
			r.push(`躯干使${him}成为哺乳交的特殊器具。你让${him}仰面躺在${his}的背上，润滑${his}的胸沟，然后跨坐在${his}的躯干上。将你的阴茎置于${his}的乳房之间，你`);
			if (slave.boobs >= 650) {
				r.push(`把${his}的乳房挤压在一起，形成一条润滑的通道`);
			} else {
				r.push(`将你的阴茎固定好，`);
			}
			r.push(`并在${him}上来回骑乘。`);
			if (V.PC.vagina !== -1) {
				r.push(`你的阴唇美妙地摩擦过${his}的胸骨。`);
			}
			r.push(`${He}在猛攻下有些呼吸困难，但${he}应付得来。而到最后，${he}完全无法躲开一记完美的射精。`);
		} else if (V.PC.boobs >= 300) {
			r.push(`你将${his}无肢的躯干竖直放在你的腿上，面对着你，使你的乳房和${hers}紧密地贴在一起。${He}转过${his}的头以避免被溅到眼睛，当你在起伏的乳房上涂抹大量润滑油时。你伸手绕到${him}的臀部，将${him}上下滑动，给你们双方带来美妙的乳房按摩。`);
		} else {
			r.push(`你将${his}无肢的躯干放在地板上，逗弄${him}一会儿，直到${his}的乳头变得坚硬。完成后，你跪在${him}上，双腿分别放在${his}的躯干两侧，来回摩擦你的阴户在坚硬的乳头上。${He}躺在那里，只能顺从，因刺激而扭动着身体。`);
		}
	} else if (tooBigBelly(slave)) {
		if (V.PC.dick !== 0) {
			r.push(`${His} 过于庞大的腹部使 ${him} 成为一种独特的用于乳房性交的器具。你让 ${him} 躺在地上，背朝 ${his} 下，润滑 ${his} 的胸沟，然后小心翼翼地将自己挤进 ${his} 的腹部和 ${his} 的乳房之间。当你的阴茎夹在 ${his} 的乳房之间时，你`);
			if (slave.boobs >= 650) {
				r.push(`把${his}的乳房挤压在一起，形成一条润滑的通道`);
			} else {
				r.push(`将你的阴茎固定好，`);
			}
			r.push(`并来回骑在 ${him} 上。你很快就能用你的精液喷在 ${him} 的脸上${(V.PC.vagina !== -1) ? `, leaving your pussyjuice on ${his} belly where you rubbed against ${him}` :``}.`);
		} else if (V.PC.boobs >= 300) {
			r.push(`你躺倒在 ${him} 上，面对面，被 ${his} 过于庞大的腹部强行抬高，使得你的乳房压在 ${his} 上。`);
			if (slave.boobs >= 20000) {
				r.push(`colossal tits.`);
			} else if (slave.boobs >= 10000) {
				r.push(`massive tits.`);
			} else if (slave.boobs >= 5000) {
				r.push(`monster tits.`);
			} else if (slave.boobs >= 1000) {
				r.push(`huge tits.`);
			} else if (slave.boobsImplant > 250) {
				r.push(`fake tits.`);
			} else if (slave.boobs >= 650) {
				r.push(`big tits.`);
			} else if (slave.boobs >= 300) {
				r.push(`small tits.`);
			} else {
				r.push(`flat chest.`);
			}
			r.push(`在 ${his} 温热的乳房上滑动，刺激你的乳头，你亲吻奴隶，同时将一只手伸到两人之间，摩擦着 ${him} 自慰。`);
		} else {
			r.push(`你将 ${his} 极度膨胀的身体放在地板上，逗弄 ${him} 一会儿，直到 ${his} 的乳头变得坚硬如石。完成这些后，你跪在 ${him} 上，双腿分别放在 ${his} 的躯干两侧，臀部抵在 ${his} 腹部的顶部，前后摩擦着 ${He} 的阴蒂。${his} 躺在那里，拼命试图绕过 ${his} 的庞大身躯去触碰自己的阴蒂，但无法做到，只能扭动身体以获得刺激。`);
		}
	} else if (tooBigBreasts(slave)) {
		if (V.PC.dick !== 0) {
			r.push(`${His} 过大的乳房使 ${him} 成为哺乳交的特殊器具。你让 ${him} 躺在地上，背朝 ${his} ，润滑 ${his} 的胸沟，然后跨坐在 ${his} 的躯干上。${He} 把 ${his} 的乳房聚在一起，形成一个温暖潮湿的通道，和任何孔洞一样容易被插入。你很快就会把精液喷到 ${him} 的脸上${(V.PC.vagina !== -1) ? `, leaving your pussyjuice on ${his} chest where you rubbed against ${him}` : ``}.`);
		} else if (V.PC.boobs >= 300) {
			r.push(`你面朝上躺在${him}身上，面对面，这样你较小的乳房就压在了由${his}胸部形成的巨大枕头之上。你滑动身体，让乳头刺激到${his}温暖的乳房组织，一边亲吻奴隶，一边将手伸到你们之间，用${him}摩擦自己。`);
		} else {
			r.push(`你将 ${his} 几乎无助的身体放在地板上，然后将你的臀部滑到 ${his} 乳房的巨大重量下。这种重量感觉不错，你偷偷地将一只调皮的手伸到下面，在由你的骨盆和 ${his} 乳房形成的温暖洞穴中玩弄自己。`);
		}
	} else if (tooBigButt(slave)) {
		if (V.PC.dick !== 0) {
			r.push(`${His} 过大的臀部使 ${him} 成为一种独特的用于乳房性交的器具。你让 ${him} 躺在地面上，${his} 背朝下，${his} 臀部高高抬起，${his} 阴茎部位高高翘起，高于 ${his} 头部，润滑 ${his} 胸部沟壑，然后跨坐在 ${his} 躯干上。你的阴茎位于 ${his} 乳房之间，你`);
			if (slave.boobs >= 650) {
				r.push(`把${his}的乳房挤压在一起，形成一条润滑的通道`);
			} else {
				r.push(`将你的阴茎固定好，`);
			}
			r.push(`并骑在 ${him}${(V.PC.vagina !== -1) ? `, leaving your pussyjuice on ${his} chest where you rubbed against ${him}` : ``}。在猛攻之下，${He}有些呼吸困难，但${he}还是应付过来了。而到了最后，${he}完全无法躲开一记完美的射精。`);
		} else if (V.PC.boobs >= 300) {
			r.push(`你让 ${him} 坐在你的腿上，面对着你，这样你的乳房和 ${hers} 就会紧紧地贴在一起，而 ${his} 雄壮的臀部则覆盖了你的大腿。${He} 转动 ${his} 的头以避免被溅到眼睛，当你在她们结合的乳房上涂抹大量润滑油时。你伸手绕到 ${his} 豪华的臀部，上下晃动 ${him}，给你们双方带来美妙的乳房按摩。`);
		} else {
			r.push(`你将 ${his} 几乎无助的身体放在地板上，然后将你的臀部滑到 ${his} 乳房的巨大重量下。这种重量感觉不错，你偷偷地将一只调皮的手伸到下面，在由你的骨盆和 ${his} 乳房形成的温暖洞穴中玩弄自己。`);
		}
	} else if (slave.fetish === "boobs" && slave.fetishStrength > 60 && slave.fetishKnown === 1 && V.PC.dick !== 0) {
		r.push(`${He} 急匆匆地过来，已经呈上了 ${his} 的乳房。${He} 用 ${his} 润滑过的胸沟给你做胸部按摩，而你则坐在书桌前，摆弄着 ${his} 自己的乳头，发出愉悦的呻吟。`);
		if (V.PC.vagina !== -1) {
			r.push(`${He} 尽 ${his} 的努力将 ${his} 的胸骨紧紧压向你，也给你的阴道一些刺激。`);
		}
		r.push(`当你接近高潮时，你将${his} ${hasBothArms(slave) ? `hands` : `hand`} away and take over,`);
		if (slave.nipples === "fuckable") {
			r.push(`用手指沿着${his} ${slave.nipples}的乳头边缘滑动。当你完成时，用力将它们插入，`);
		} else {
			r.push(`用手指和拇指捏着${his} ${slave.nipples}的乳头。当你完成后，用力拉一下它们，`);
		}
		r.push(`也让 ${him} 喘息着越过顶点。`);
	} else if (slave.fetish === "cumslut" && slave.fetishStrength > 60 && slave.fetishKnown === 1 && slave.chastityPenis === 1) {
		r.push(`${He}兴奋地走过来，${his}的眼睛里充满了饥饿。${He}一边用${his}润滑的胸部给你做着口交，一边你坐在书桌前。作为一个爱精的妓女，${he}几乎迫不及待地想把你的精液注入到${his}`);
		if (V.seeRace === 1) {
			r.push(slave.race);
		}
		r.push(`用嘴亲吻并用一只手抚摸乳头，另一只手则抚摸${his}的肛门开口，因为${he}无法触碰${his}的阴茎。这种情况给${him}带来了一些愉悦，但${his}的阴茎第一次抽动碰到${his}的贞操锁时非常不舒服，以至于${he}只好专注于机械地吸吮阴茎。${He}感到非常不适，极度沮丧。`);
	} else if (slave.fetish === "cumslut" && slave.fetishStrength > 60 && slave.fetishKnown === 1 && slave.dick !== 0 && V.PC.dick !== 0) {
		r.push(`${He}兴奋地走过来，${his}的眼睛里充满了饥饿。${He}一边用${his}润滑的胸部给你做着口交，一边你坐在书桌前。作为一个爱精的妓女，${he}几乎迫不及待地想把你的精液注入到${his}`);
		if (V.seeRace === 1) {
			r.push(slave.race);
		}
		r.push(`mouth and`);
		if (canAchieveErection(slave)) {
			r.push(`jacks ${himself} off`);
		} else {
			r.push(`揉弄着${his}可悲地软垂的阴茎`);
		}
		r.push(`满怀期待。当你结束时，${he} 向后坐下，${his} 脸上带着狂喜的神情，让你的精液留在 ${his} 嘴里，同时 ${he} 在 ${his} 手中达到高潮。${He} 把 ${his} 自己的精液从 ${his} 手中倒进 ${his} 嘴里，好让它与你的交融。`);
	} else if (slave.fetish === "cumslut" && slave.fetishStrength > 60 && slave.fetishKnown === 1 && V.PC.dick !== 0) {
		r.push(`${He}兴奋地走过来，${his}的眼睛里充满了饥饿。${He}一边用${his}润滑的胸部给你做着口交，一边你坐在书桌前。作为一个爱精的妓女，${he}几乎迫不及待地想把你的精液注入到${his}`);
		if (V.seeRace === 1) {
			r.push(slave.race);
		}
		r.push(`嘴并满怀期待地揉搓 ${himself}。当你完成时，${he}`);
		if (V.PC.vagina !== -1) {
			r.push(`迅速吞咽下去，然后用${his}滚烫的舌头滑到你湿润的阴道，热情地舔舐你的汁液。`);
		} else {
			r.push(`坐回原位，${his}脸上露出狂喜的表情，让你的精液留在${his}口中，而${he}高潮迭起。`);
		}
	} else if (slave.devotion < -20) {
		r.push(`${He}试图拒绝你，于是你把${him}扔到书桌旁的沙发上，然后`);
		if (V.PC.dick !== 0) {
			r.push(`在 ${his} ${slave.skin} 的乳房之间挤润滑剂。你跨坐在 ${his} 的躯干上，将 ${his} 的乳房捏在一起，然后插入 ${his} 的胸沟${(V.PC.vagina !== -1) ? `, grinding your hips down against ${him} to stimulate your pussy` : ``}. Your cum splashes ${his} crying face.`);
		} else if (V.PC.boobs >= 300) {
			r.push(`将润滑剂喷洒在 ${his} ${slave.skin} 的乳房上。然后，你躺到 ${him} 上，让自己的乳房与 ${hers} 的乳房相贴，开始上下滑动，美妙地刺激着自己的乳头。${He} 试图转过 ${his} 的头，但你伸手上去，强迫 ${his} 不情愿的嘴巴接受你坚持的舌头。`);
		} else {
			r.push(`跨坐在 ${his} 的脸上，将你的阴户磨蹭在 ${his} 不情愿的嘴巴上。你开始抚摸 ${his} 的乳房，并捏紧 ${his} 的乳头直到变硬，而当 ${he} 吃你时动作缓慢，你就残酷地扭动它们。疼痛让 ${him} 哭叫着进入你的阴户，这是一种美妙的感觉，于是你毫不留情地粗暴对待 ${him}，直到你高潮喷射在 ${his} 嘴巴张开的脸上。`);
		}
	} else if (slave.devotion <= 20 && slave.lactation > 0) {
		r.push(`${He}躺在沙发上，紧挨着你的`);
		if (V.PC.dick !== 0) {
			r.push(`desk and rubs lube over ${his} ${slave.skin} chest so you can fuck ${his} tits. You straddle ${his} torso, hold ${his} boobs together, and fuck ${his} cleavage. As you do, the pressure of your grip causes a thin rivulet of milk to run from each of ${his} nipples. Your cum covers ${his} reluctant face; between your semen${(V.PC.vagina !== -1) ? `, the pussyjuice you left on ${his} chest,` : ``}and ${his} milk ${he}'s quite a mess.`);
		} else if (V.PC.boobs >= 300) {
			r.push(`在桌子上揉搓着润滑剂涂抹在${his} ${slave.skin}的乳房上。然后，你躺到${him}身上，你的乳房与${hers}的相贴，开始上下滑动，美妙地刺激着你的乳头。${He}无法忽视${his}乳头所接收到的滑腻刺激，你发现${his}的嘴巴非常愿意接受你坚持的舌头。${He}开始渗出乳汁，将${his}的奶油添加到你乳房之间的润滑剂中，等你结束时，那里已经变得相当混乱。`);
		} else {
			r.push(`在桌子上，你已经跨坐在${his}的脸上，${he}还没来得及做更多事情。你开始抚摸${his}的乳房，捏着${his}的乳头直到变硬，而${he}则在舔舐你，你的抚摸立刻引发了喷射而出的奶油乳汁，直冲上天。你毫不留情地挤出${him}的乳汁，一些更强烈的射流直接射入你的口中，当你骑在${him}身上时，${him}则轻柔地按摩着${his}的乳房，直到你从${his}的脸上下来。`);
		}
	} else if (slave.devotion <= 20) {
		r.push(`${He}躺在沙发上，紧挨着你的`);
		if (V.PC.dick !== 0) {
			r.push(`桌子，把润滑液抹在${his}上`);
			if (V.seeRace === 1) {
				r.push(slave.race);
			}
			r.push(`胸部，这样你就可以和${his} ${slave.skin}的乳房发生关系。你跨坐在${his}的躯干上，将${his}的胸部捏在一起，然后进入${his}的胸沟。你的精液覆盖了${his}不愿接受的脸上${(V.PC.vagina !== -1) ? `, 你把自己再抬高一点，让阴部抵着 ${his} mouth` : ``}.`);
		} else if (V.PC.boobs >= 300) {
			r.push(`在书桌前，你将润滑剂涂抹在${his} ${slave.skin}的乳房上。然后，你躺到${him}身上，你的乳房与${hers}相贴，开始上下滑动，美妙地刺激着你的乳头。${He}无法忽视${his}乳头所受到的滑腻刺激，你发现${his}的嘴巴非常愿意接受你坚持的舌头。`);
		} else {
			r.push(`desk, and you've straddled ${his} face before ${he} can do anything more. You begin to grope ${his} breasts and pinch ${his} nipples to hardness as ${he} eats you out, your ministrations producing moans that feel quite nice against your clit. You maul ${his} 双乳毫不留情，直至达到高潮，留下 ${him} to massage ${his} breasts gingerly as you get off ${him}.`);
		}
	} else if (slave.lactation > 0) {
		r.push(`由于${he}在产奶，${he}从哺乳中获得了情感上的高潮，而${he}则坐在你的书桌边，让你可以一边工作一边用${him}作为饮料分配器。一旦${he}喝完，${he}就下来了`);
		if (V.PC.dick === 0) {
			r.push(`eat you out.`);
			if (hasAnyArms(slave)) {
				r.push(`当${he}将${his}的脸埋在你的腿间时，${he}温柔地用${his}的手指揉搓着${his}那敏感的乳头，轻声地呻吟和哀求着。`);
			}
		} else {
			r.push(`give you a titjob.`);
			if (hasAnyArms(slave)) {
				r.push(`当你用胸部摩擦${him}时，${he}用${his}的手指轻轻滚动${his}疼痛的乳头，轻声呻吟和哀求。`);
			}
			r.push(`你的精液覆盖了 ${his}`);
			if (V.seeRace === 1) {
				r.push(slave.race);
			}
			r.push(`很快就弄到脸上，${he}得收拾一大摊狼藉。${He}全都舔干净了。`);
		}
	} else {
		if (V.PC.dick !== 0) {
			r.push(`${He} 为了你揉捏把玩 ${his} 的胸部，慵懒地把润滑液涂抹在 ${his} 乳沟乃至 ${his} 整个胸口上，确保每一`);
			if (V.showInches === 2) {
				r.push(`inch`);
			} else {
				r.push(`centimeter`);
			}
			r.push(`of ${his} ${slave.skin} breasts are nice and shiny. ${He} gives you a titjob with ${his} 你坐在办公桌前，乳沟被涂上了润滑液${(V.PC.vagina !== -1) ? `, doing ${his} best to run ${his} hard nipples between your pussylips whenever ${he} can` : ``}. Your cum covers ${his}`);
			if (V.seeRace === 1) {
				r.push(slave.race);
			}
			r.push(`脸，然后 ${he} 小心地舔干净，同时继续玩弄 ${his} 鼓胀的乳头。`);
		} else if (V.PC.boobs >= 300) {
			r.push(`${He}将润滑剂涂抹在${his}的${slave.skin}乳房上，与你调情，挺出${his}的胸部，然后躺在沙发上。你躺到${him}身上，你的乳房与${hers}的乳房相贴，开始上下滑动，美妙地刺激着你的乳头。你发现${his}的嘴巴非常愿意接受你坚持的亲吻。`);
			if (hasAnyArms(slave)) {
				r.push(`舌头，而在你们亲热时，${he}悄悄`);
				if (hasBothArms(slave)) {
					r.push(`a`);
				} else {
					r.push(`${his}`);
				}
				r.push(`将手伸到你腿间，也给你手淫。`);
			} else {
				r.push(`tongue.`);
			}
		} else {
			r.push(`${He} 向你挑逗，并挺起 ${his} 的胸部后躺到沙发上。在 ${he} 还没来得及做更多事情之前，你已经跨坐在 ${his} 的脸上，${he} 开始热情地吃着你。你开始抚摸 ${his} 的乳房，并捏着 ${his} 的乳头直到变硬，而 ${he} 给你口交，你的抚摸让 ${his} 发出的呻吟声感觉非常舒服。你在高潮到来时粗暴地揉捏着 ${his} 的乳房，但 ${he} 却非常享受这一切。`);
		}
	}

	if (random(1, 100) > (100+slave.devotion)) {
		if (slave.fetish !== "boobs" && slave.energy <= 95 && slave.behavioralFlaw === "none") {
			if (V.PC.vagina >= 0 && V.PC.dick === 0) {
				r.push(`被你粗暴对待和利用，让${him}产生了<span class="flaw gain">对女性的憎恨。</span>`);
				slave.behavioralFlaw = "hates women";
			} else {
				r.push(`被粗暴对待和利用使${him} <span class="flaw gain">对男人产生了仇恨。</span>`);
				slave.behavioralFlaw = "hates men";
			}
		}
	} else if (random(1, 100) > (110-slave.devotion)) {
		if (slave.fetish === Fetish.NONE &&
		(slave.behavioralFlaw !== "hates men" || V.PC.dick === 0) &&
		(slave.behavioralFlaw !== "hates women" || V.PC.dick > 0)
		) {
			r.push(`受到 ${his} 的 ${getWrittenTitle(slave)} 如此关注和爱抚 ${his} 的乳房，${him} 开始思考 ${his} 的 <span class="fetish gain"> 乳房作为性器官的意义。</span>`);
			slave.fetish = "boobs";
			slave.fetishKnown = 1;
		}
	}

	if (slave.lactation > 0) {
		slave.lactationDuration = 2;
		slave.boobs -= slave.boobsMilk;
		slave.boobsMilk = 0;
	} else {
		r.push(induceLactation(slave));
	}

	if (hasAnyLegs(slave)) {
		switch (slave.assignment) {
			case "work in the dairy":
				r.push(`${He} 前去仔细清洗${his}`);
				if (slave.boobs > 1500) {
					r.push(`acre of cleavage`);
				} else if (slave.boobs > 500) {
					r.push(`generous cleavage`);
				} else {
					r.push(`chest`);
				}
				r.push(`以保持${V.dairyName}的生产环境整洁卫生。`);
				break;
			case "work as a farmhand":
				r.push(`${He} 前去仔细清洗${his}`);
				if (slave.boobs > 1500) {
					r.push(`acre of cleavage`);
				} else if (slave.boobs > 500) {
					r.push(`generous cleavage`);
				} else {
					r.push(`chest`);
				}
				r.push(`以确保${he}不会污染${V.farmyardName}里的食物。`);
				break;
			case "whore":
				r.push(`${He} 动身去清洗${his}`);
				if (slave.boobs > 1500) {
					r.push(`acre of cleavage`);
				} else if (slave.boobs > 500) {
					r.push(`generous cleavage`);
				} else {
					r.push(`chest`);
				}
				r.push(`在${he}回去为${himself}卖淫之前。`);
				break;
			case "work in the brothel":
				r.push(`${He} 去给${his}清洗`);
				if (slave.boobs > 1500) {
					r.push(`acre of cleavage,`);
				} else if (slave.boobs > 500) {
					r.push(`generous cleavage,`);
				} else {
					r.push(`chest,`);
				}
				r.push(`即使在 ${he} 返回工作后，很可能很快就会被顾客的精液溅到。`);
				break;
			case "serve the public":
				r.push(`${He} 动身去清洗${his}`);
				if (slave.boobs > 1500) {
					r.push(`acre of cleavage`);
				} else if (slave.boobs > 500) {
					r.push(`generous cleavage`);
				} else {
					r.push(`chest`);
				}
				r.push(`在${he}再次出去调戏路人之前。`);
				break;
			case "serve in the club":
				r.push(`${He} 去给${his}美容`);
				if (slave.boobs > 1500) {
					r.push(`acre of cleavage`);
				} else if (slave.boobs > 500) {
					r.push(`generous cleavage`);
				} else {
					r.push(`chest`);
				}
				r.push(`这样它就能再次成为 ${V.clubName} 的装饰品。`);
				break;
			case "work as a servant":
				r.push(`${He}匆匆去洗${his}`);
				if (slave.boobs > 1500) {
					r.push(`acre of cleavage,`);
				} else if (slave.boobs > 500) {
					r.push(`generous cleavage,`);
				} else {
					r.push(`chest,`);
				}
				r.push(`担心${he}在你使用${him}时耽误了家务。`);
				break;
			case "work as a nanny":
				r.push(`${He}匆匆去洗${his}`);
				if (slave.boobs > 1500) {
					r.push(`acre of cleavage,`);
				} else if (slave.boobs > 500) {
					r.push(`generous cleavage,`);
				} else {
					r.push(`chest,`);
				}
				r.push(`在匆匆赶去继续照顾${V.nurseryName}里的孩子们之前。`);
				break;
			case "rest":
				r.push(`${He}踉跄着去洗${his}`);
				if (slave.boobs > 1500) {
					r.push(`acre of cleavage`);
				} else if (slave.boobs > 500) {
					r.push(`generous cleavage`);
				} else {
					r.push(`chest`);
				}
				r.push(`然后爬回床上。`);
				break;
			case "be the Schoolteacher":
				r.push(`${He} 动身去清洗${his}`);
				if (slave.boobs > 1500) {
					r.push(`acre of cleavage`);
				} else if (slave.boobs > 500) {
					r.push(`generous cleavage`);
				} else {
					r.push(`chest`);
				}
				r.push(`在${he}返回${his}上课之前。`);
				break;
			case "get milked":
				r.push(`${He} 匆匆赶去清洗 ${his}`);
				if (slave.boobs > 1500) {
					r.push(`acre of cleavage`);
				} else if (slave.boobs > 500) {
					r.push(`generous cleavage`);
				} else {
					r.push(`chest`);
				}
				if (slave.lactation > 0) {
					r.push(`在去挤出${his}不适地充满乳汁的乳房之前。`);
				} else {
					r.push(`然后休息，直到${his}的睾丸准备好再次被榨干。`);
				}
				break;
			case "please you":
				r.push(`${He} 匆匆赶去清洗 ${his}`);
				if (slave.boobs > 1500) {
					r.push(`acre of cleavage`);
				} else if (slave.boobs > 500) {
					r.push(`generous cleavage`);
				} else {
					r.push(`chest`);
				}
				r.push(`随后便回到原处等候差遣，仿佛什么都没发生过一样。`);
				break;
			case "be a subordinate slave":
				r.push(`${He} 走开去清洗 ${his}`);
				if (slave.boobs > 1500) {
					r.push(`acre of cleavage,`);
				} else if (slave.boobs > 500) {
					r.push(`generous cleavage,`);
				} else {
					r.push(`chest,`);
				}
				r.push(`虽然这只是时间问题，另一个奴隶会决定玩弄${his}的胸部。`);
				break;
			case "be a servant":
				r.push(`${He} 匆匆赶去清洗 ${his}`);
				if (slave.boobs > 1500) {
					r.push(`acre of cleavage,`);
				} else if (slave.boobs > 500) {
					r.push(`generous cleavage,`);
				} else {
					r.push(`chest,`);
				}
				r.push(`因为在你对${him}乳交时，${his}的家务并不会自己完成。`);
				break;
			case "be your Head Girl":
				r.push(`${He} 匆匆赶去清洗 ${his}`);
				if (slave.boobs > 1500) {
					r.push(`acre of cleavage,`);
				} else if (slave.boobs > 500) {
					r.push(`generous cleavage,`);
				} else {
					r.push(`chest,`);
				}
				r.push(`担心 ${his} 的电荷在 ${he} 用 ${his} 的乳房包裹你的阴茎时惹上了麻烦。`);
				break;
			case "guard you":
				r.push(`${He} 匆匆赶去清洗 ${his}`);
				if (slave.boobs > 1500) {
					r.push(`acre of cleavage`);
				} else if (slave.boobs > 500) {
					r.push(`generous cleavage`);
				} else {
					r.push(`chest`);
				}
				r.push(`这样你处于毫无防备状态的时间就会尽可能短。`);
		}
	}
	App.Events.addParagraph(node, r);
	return node;
};
