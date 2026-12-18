// cSpell:ignore furisode

/**
 * @param {FC.SlaveState} slave
 * @returns {string}
 */
App.Desc.clothing = function(slave) {
	const r = [];
	const {
		he, him, his, He, His
	} = getPronouns(slave);

	if (!hasAnyQuadrupedLimbs(slave)) {
		const feet = hasBothLegs(slave) ? "feet" : "foot";

		r.push(`${slave.slaveName} 正穿着 ${slave.clothes}，`);
		const clothing = App.Data.clothes.get(slave.clothes);
		if (clothing && clothing.desc && "summary" in clothing.desc) {
			r.push(clothing.desc.summary(slave));
		} else {
			switch (slave.clothes) {
				case "a Fuckdoll suit":
					r.push(`一种专为长期穿着设计的先进奴隶服装。这套服装的穿着者受到保护、冷却、给药，并完全受控。它还会消除除服装系统和插入 Fuckdoll 的物体所传递的命令以外的所有感官刺激`);
					if (slave.vagina > -1) {
						r.push(`脸、前穴和后穴。`);
					} else {
						r.push(`脸和下方的孔洞。`);
					}
					break;
				case "conservative clothing":
					r.push(`including`);
					if (hasAnyLegs(slave)) {
						r.push(`漂亮的西裤、一件漂亮的丝绸衬衫，还有`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`一件漂亮的丝绸衬衫。`);
					}
					break;
				case "chains":
					r.push(`紧紧缠绕在${his}身上，凡是能让${his}最不舒服的地方都不放过。`);
					if (hasAnyLegs(slave)) {
						r.push(`在 ${his} ${feet}，${he} 穿着`);
						r.push(App.Desc.footwear(slave));
					}
					break;
				case "Western clothing":
					r.push(`including a flannel`);
					if (hasAnyLegs(slave)) {
						r.push(`衬衫、皮套裤、牛仔帽，还有`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`衬衫和一顶牛仔帽。`);
					}
					break;
				case "body oil":
					r.push(`rubbed into every`);
					if (V.showInches === 2) {
						r.push(`inch`);
					} else {
						r.push(`centimeter`);
					}
					r.push(`露出肌肤来炫耀${his}的身材。`);
					if (hasAnyLegs(slave)) {
						r.push(`${He}'s wearing`);
						r.push(App.Desc.footwear(slave));
					}
					break;
				case "a toga":
					r.push(`由结实的白色亚麻制成，适合女性性爱`);
					if (hasAnyLegs(slave)) {
						r.push(`worker, and`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`worker.`);
					}
					break;
				case "a huipil":
				case "a slutty qipao":
					r.push(`made of beautiful`);
					if (hasAnyLegs(slave)) {
						r.push(`silk, and`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`silk.`);
					}
					break;
				case "spats and a tank top":
					r.push(`including`);
					if (hasAnyLegs(slave)) {
						r.push(`一件舒适的上衣，搭配贴身短裤和`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`a comfortable top.`);
					}
					break;
				case "uncomfortable straps":
					r.push(`这些物品的形状像坚固的内衣，但无论肩带交叉在乳头或孔洞处，那里都有一个钢环，以便进入。`);
					if (hasAnyLegs(slave)) {
						r.push(`${He} is bound by`);
						r.push(App.Desc.footwear(slave));
					}
					break;
				case "shibari ropes":
					r.push(`紧紧绑在${his}身体上。`);
					if (hasAnyLegs(slave)) {
						r.push(`${He} is bound by`);
						r.push(App.Desc.footwear(slave));
					}
					break;
				case "restrictive latex":
					r.push(`遮盖了除${his}嘴巴、乳房和生殖器以外的所有部位。`);
					if (hasAnyLegs(slave)) {
						r.push(`再往下，${he}被……挤压着`);
						r.push(App.Desc.footwear(slave));
					}
					break;
				case "a latex catsuit":
					r.push(`闪亮而柔软乳胶紧贴每一`);
					if (V.showInches === 2) {
						r.push(`inch`);
					} else {
						r.push(`centimeter`);
					}
					r.push(`${his}脖子以下的身体。`);
					if (hasAnyLegs(slave)) {
						r.push(`${His} 乳胶将 ${hasBothLegs(slave) ? "feet fit" : "foot fits"} 紧密地包裹进`);
						r.push(App.Desc.footwear(slave));
					}
					break;
				case "attractive lingerie":
					r.push(`包括一个可爱的有孔文胸，可以让 ${his} 的乳头穿出来，还有一个漂亮的丁字裤，`);
					if (hasAnyLegs(slave)) {
						r.push(`透明丝袜和吊袜带。`);
						if (slave.vagina === 0) {
							r.push(`${His}的内衣是贞洁的白色，`);
						} else if ((slave.vagina === -1) && (slave.anus === 0)) {
							r.push(`${His}的内衣是白色的，因为${he}的肛穴还是处女，`);
						} else if ((slave.fetish === "dom") || (slave.fetish === "sadist")) {
							r.push(`${He}换上了黑色内衣，让自己看起来更有威慑力，`);
						} else if (slave.hormoneBalance < 0) {
							r.push(`${He} 不知为何选择了蓝色内衣，`);
						} else if ((slave.dick > 0) && (slave.balls === 0)) {
							r.push(`这套内衣是少女粉色，`);
						} else {
							r.push(`内衣是 ${slave.hColor} 的，与 ${his} 的头发相配，`);
						}
						r.push(`and ${he}'s wearing`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`and a garter belt.`);
						if (slave.vagina === 0) {
							r.push(`${His}的内衣是贞洁的白色。`);
						} else if ((slave.vagina === -1) && (slave.anus === 0)) {
							r.push(`${His}的内衣是白色的，因为${he}的肛穴还是处女。`);
						} else if ((slave.fetish === "dom") || (slave.fetish === "sadist")) {
							r.push(`${He}换上了黑色内衣，让自己看起来更有威慑力。`);
						} else if (slave.hormoneBalance < 0) {
							r.push(`${He}不知为何穿着蓝色内衣走了。`);
						} else if ((slave.dick > 0) && (slave.balls === 0)) {
							r.push(`这套内衣是少女粉色。`);
						} else {
							r.push(`内衣是 ${slave.hColor} 的，与 ${his} 的头发相配。`);
						}
					}
					break;
				case "attractive lingerie for a pregnant woman":
					r.push(`包括一件遇水变透明的可爱胸罩、一条漂亮内裤（若穿着者决定穿着它分娩，很容易撑破），以及一件露出${his}腹部的轻薄丝绸背心。`);
					if (slave.vagina === 0) {
						r.push(`${His}的内衣是纯白色，因为${he}是怀孕的处女`);
					} else if ((slave.vagina === -1) && (slave.anus === 0)) {
						r.push(`${His}的内衣是白色的，因为${he}的肛穴还是处女`);
					} else if ((slave.fetish === "dom") || (slave.fetish === "sadist")) {
						r.push(`${He}换上了黑色内衣，让自己看起来更有威慑力`);
					} else if (slave.hormoneBalance < 0) {
						r.push(`${He} 不知为何选择了蓝色内衣`);
					} else if ((slave.dick > 0) && (slave.balls === 0)) {
						r.push(`这套内衣是少女粉色`);
					} else {
						r.push(`内衣是 ${slave.hColor} 的，与 ${his} 的头发相配`);
					}
					if (hasAnyLegs(slave)) {
						r.push(r.pop() + `, and ${he}'s wearing`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(r.pop() + ".");
					}
					break;
				case "kitty lingerie":
					r.push(`包括一件荷叶边蕾丝胸罩，正中央有一个猫头形状的开口，`);
					if (hasAnyLegs(slave)) {
						r.push(`一条用蕾丝系带的丝质内裤，正面有风格化的猫耳，背面有爪印，并且`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`以及一条用蕾丝系带的丝绸内裤，正面有风格化的猫耳，背面有一个爪印。`);
					}
					break;
				case "a maternity dress":
					r.push(`包括一件长款宽松连衣裙，设计可拉伸，低领剪裁便于胸部活动`);
					if (hasAnyLegs(slave)) {
						r.push(`exposure, and`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`exposure.`);
					}
					break;
				case "stretch pants and a crop-top":
					r.push(`including`);
					if (hasAnyLegs(slave)) {
						r.push(`一件紧身、低领、露出肚脐的短上衣，一条弹性裤子，以及`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`一件紧身、低胸、露腹的短上衣，以及一条无腿弹力裤，套在${his}无肢的下身上。`);
					}
					break;
				case "a succubus outfit":
					if (hasAnyLegs(slave)) {
						r.push(`包括一件短款红色皮革束腰、一条同材质的更短裙子，以及`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`由一件短款红色皮革束身衣和一条同样材质但更短的裙子组成。`);
					}
					break;
				case "a fallen nuns habit":
					r.push(`一件淫靡的乳胶服饰，看起来足够像传统宗教服装，因而彻底亵渎神明。`);
					if (hasAnyLegs(slave)) {
						r.push(`${He} is wearing`);
						r.push(App.Desc.footwear(slave));
					}
					break;
				case "a chattel habit":
					r.push(`一名受任命的性奴隶所穿的暴露白金法衣。`);
					if (hasAnyLegs(slave)) {
						r.push(`They include`);
						r.push(App.Desc.footwear(slave));
					}
					break;
				case "a penitent nuns habit":
					r.push(`由粗纺麻布制成，旨在磨痛`);
					if (hasAnyLegs(slave)) {
						r.push(`wearer, and`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`wearer.`);
					}
					break;
				case "a string bikini":
					r.push(`穿过${his}乳头的`);
					if (slave.dick === 1) {
						r.push(`dick`);
					} else if (slave.vagina === -1) {
						r.push(`smooth groin`);
					} else {
						r.push(`pussy`);
					}
					r.push(`rather than covering`);
					if (hasAnyLegs(slave)) {
						r.push(`them, and`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`她们。`);
					}
					break;
				case "a nipple bikini":
					r.push(`一半是典型的比基尼，一半是随时可能走光的衣物故障`);
					if (hasAnyLegs(slave)) {
						r.push(`happen, and`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`happen.`);
					}
					break;
				case "a scalemail bikini":
					r.push(`内部为皮革材质，用于`);
					if (hasAnyLegs(slave)) {
						r.push(`comfort, and`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`comfort.`);
					}
					break;
				case "striped panties":
					r.push(`一件紧贴${his}的简单衣物`);
					if (hasAnyLegs(slave)) {
						r.push(`身体紧贴而舒适，且`);
						r.push(App.Desc.footwear(slave));
					} else {
						if (isAmputee(slave)) {
							r.push(`limbless`);
						}
						r.push(`身体，紧密而舒适。`);
					}
					break;
				case "a cheerleader outfit":
					if (isAmputee(slave)) {
						r.push(`其上没有供${his}手臂伸出的孔洞。`);
					} else if (!hasAnyArms(slave)) {
						r.push(`其中没有供 ${his} 手臂伸出的孔洞，并且`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`and`);
						r.push(App.Desc.footwear(slave));
					}
					break;
				case "clubslut netting":
					if (
						(slave.nails === 2 || slave.nails === 7 || slave.nails === 9) &&
					(slave.makeup === 3 || slave.makeup === 6 || slave.makeup === 8)
					) {
						r.push(`${slave.hColor} 以搭配 ${his} 的单色风格，`);
					} else if ((skinToneLevel(slave.skin) > 22)) {
						r.push(`身穿白色，与${his}的${slave.skin}皮肤形成鲜明对比，`);
					} else if (slave.addict > 5) {
						r.push(`用催情剂的电光蓝颜色来表明 ${he} 准备好进行高处的性行为。`);
					} else if ((slave.dick > 0) && canAchieveErection(slave)) {
						r.push(`以蓝色标示${he}可以勃起，`);
					} else {
						r.push(`经典的泡泡糖粉色，`);
					}
					if (isAmputee(slave)) {
						r.push(`且没有手臂或腿部的开口，因此${his}无肢躯干被网兜住。`);
					} else if (!hasAnyLegs(slave)) {
						r.push(`而且没有腿孔，所以${his}的身体被网束缚着。`);
					} else {
						r.push(`and`);
						r.push(App.Desc.footwear(slave));
					}
					break;
				case "cutoffs and a t-shirt":
					r.push(`which has`);
					if (slave.fetish === "buttslut" && slave.fetishStrength > 95 && slave.fetishKnown === 1) {
						r.push(`正面用大写字母横印着“BUTTSLUT”。`);
					} else if (slave.fetish === "cumslut" && slave.fetishStrength > 95 && slave.fetishKnown === 1) {
						r.push(`正面用大写字母横印着“CUMSLUT”。`);
					} else if (slave.fetish === Fetish.SUBMISSIVE && slave.fetishStrength > 95 && slave.fetishKnown === 1) {
						r.push(`正面用大写字母写着“SUB”。`);
					} else if (slave.fetish === "sadist" && slave.fetishStrength > 95 && slave.fetishKnown === 1) {
						r.push(`"AWFUL BITCH"用大写字母写在前面。`);
					} else if (slave.fetish === "masochist" && slave.fetishStrength > 95 && slave.fetishKnown === 1) {
						r.push(`正面用大写字母写着“PAINSLUT”。`);
					} else if ((slave.fetish === "dom") && (slave.fetishStrength > 95) && (slave.fetishKnown === 1)) {
						r.push(`正面用大写字母写着“TOP”。`);
					} else if ((slave.fetish === "humiliation") && (slave.fetishStrength > 95) && (slave.fetishKnown === 1)) {
						r.push(`正面用大写字母印着“性奴”。`);
					} else if ((slave.fetish === "pregnancy") && (slave.fetishStrength > 95) && (slave.fetishKnown === 1)) {
						r.push(`正面用大写字母写着“BREEDER”。`);
					} else if ((slave.fetish === "boobs") && (slave.fetishStrength > 95) && (slave.fetishKnown === 1)) {
						r.push(`"我超爱乳房"用大写字母写在前面。`);
					} else if (slave.energy > 95) {
						r.push(`"fuck me！"用巨大的字母写在前面。`);
					} else if ((slave.dick === 0) && (slave.vagina === -1)) {
						r.push(`"NULL 屁股婊子"以大写字母写在正面。`);
					} else if ((slave.dick > 0) && (slave.vagina > -1)) {
						r.push(`正面用大写字母印着“雌雄同体”。`);
					} else if ((slave.dick > 0) && (slave.balls > 0)) {
						r.push(`正面用大字印着“伪娘奴隶”。`);
					} else if (slave.dick > 0) {
						r.push(`"去势的母狗"用大字写在前面。`);
					} else if (slave.vagina === 0) {
						r.push(`正面用大字写着"处女！"。`);
					} else if (slave.anus === 0) {
						r.push(`"处女肛门！"用大字写在前面。`);
					} else if (slave.pregKnown === 1) {
						r.push(`"我怀孕了！"印在前面的巨大字样。`);
					} else {
						r.push(`"${PlayerName()}的所有物"印在正面。`);
					}
					if (hasAnyLegs(slave)) {
						r.push(`整体造型通过佩戴`);
						r.push(App.Desc.footwear(slave));
					}
					break;
				case "slutty business attire":
					r.push(`一件剪裁得露出大片……的西装外套`);
					if (hasAnyLegs(slave)) {
						r.push(`乳沟和一条短裙，搭配`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`乳沟和短裙。`);
					}
					break;
				case "nice business attire":
					r.push(`一件西装外套和一条漂亮的`);
					if (hasAnyLegs(slave)) {
						r.push(`skirt with`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`skirt.`);
					}
					break;
				case "a ball gown":
					r.push(`一件庄重华美的正式丝绸礼服`);
					if (hasAnyLegs(slave)) {
						r.push(`occasions, stockings, and`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`occasions.`);
					}
					break;
				case "a halter top dress":
					r.push(`一件奢华的衣物，将${his}裸露出来`);
					if (hasAnyLegs(slave)) {
						r.push(`back,`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`back.`);
					}
					break;
				case "an evening dress":
					r.push(`一件时尚的及地长衣，展现出${his}`);
					if (slave.muscles > 30) {
						r.push('muscular');
					} else if (slave.muscles > 6) {
						r.push('toned');
					} else {
						r.push('bare');
					}
					r.push(`back and shoulders.`);
					if (hasAnyLegs(slave)) {
						r.push(`一道长开衩沿着连衣裙向上延伸，露出${his}的大腿上部。从裙摆下探出来的是`);
						r.push(App.Desc.footwear(slave));
					}
					break;
				case "a mini dress":
					r.push(`一件紧身无肩带的衣服，露出的肌肤多到`);
					if (hasAnyLegs(slave)) {
						r.push(`covers, paired with`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`covers.`);
					}
					break;
				case "a comfortable bodysuit":
					r.push(`它遮盖${him}直至颈部，同时展现出……的轮廓`);
					if (hasAnyLegs(slave)) {
						r.push(`一切，并无缝地向下过渡到`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`everything.`);
					}
					break;
				case "a leotard":
					r.push(`一件紧贴${his}的运动服`);
					if (hasAnyLegs(slave)) {
						r.push(`身体紧贴而舒适，且`);
						r.push(App.Desc.footwear(slave));
					} else {
						if (isAmputee(slave)) {
							r.push(`limbless`);
						}
						r.push(`身体，紧密而舒适。`);
					}
					break;
				case "a monokini":
					r.push(`一件只遮到${his}中段的连体泳衣`);
					if (hasAnyLegs(slave)) {
						r.push(`torso, and`);
						r.push(App.Desc.footwear(slave));
					} else {
						if (isAmputee(slave)) {
							r.push(`limbless`);
						}
						r.push(`torso.`);
					}
					break;
				case "an apron":
					r.push(`但在其他方面几乎完全是`);
					if (hasAnyLegs(slave)) {
						r.push(`naked,`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`naked.`);
					}
					break;
				case "overalls":
				case "overalls and flannel":
					r.push(`but little`);
					if (hasAnyLegs(slave)) {
						r.push(`else,`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`else.`);
					}
					break;
				case "a cybersuit":
					r.push(`一件覆盖${his}的贴身军用紧身衣`);
					if (hasAnyLegs(slave)) {
						r.push(`face and torso, and`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`face and`);
						if (isAmputee(slave)) {
							r.push(`limbless`);
						}
						r.push(`torso.`);
					}
					break;
				case "a tight Imperial bodysuit":
					r.push(`一件紧身机械连体衣，随着各种集成技术部件脉动，胸口印有你的帝国徽记，覆盖着 ${his}`);
					if (hasAnyLegs(slave)) {
						r.push(`face and torso, and`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`face and`);
						if (isAmputee(slave)) {
							r.push(`limbless`);
						}
						r.push(`torso.`);
					}
					break;
				case "battlearmor":
					r.push(`一件覆盖${his}的贴身军用护甲`);
					if (hasAnyLegs(slave)) {
						r.push(`face and torso, and`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`face and`);
						if (isAmputee(slave)) {
							r.push(`limbless`);
						}
						r.push(`torso.`);
					}
					break;
				case "Imperial Plate":
					r.push(`一套高科技板甲，重得让${him}看起来像行走的坦克，上面饰有你的帝国纹章，并覆盖${his}`);
					if (hasAnyLegs(slave)) {
						r.push(`face, torso, and`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`face and`);
						if (isAmputee(slave)) {
							r.push(`limbless`);
						}
						r.push(`torso.`);
					}
					break;
				case "a bunny outfit":
					r.push(`一件无肩带缎面连体内衣，${his} 左髋处有一朵带缎带的玫瑰花结，上面印着 ${his} 的名字。`);
					if (hasAnyLegs(slave)) {
						r.push(`这身装束包括 ${he} 穿着的透明黑色丝袜，搭配`);
						r.push(App.Desc.footwear(slave));
					}
					break;
				case "a slutty maid outfit":
					r.push(`包括一条非常短的深色连衣裙、一件白色衬衫，`);
					if (hasAnyLegs(slave)) {
						r.push(`an apron, and`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`and an apron.`);
					}
					break;
				case "a nice maid outfit":
					r.push(`其中包括一条深色连衣裙、一件白色衬衫，`);
					if (hasAnyLegs(slave)) {
						r.push(`an apron, and`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`and an apron.`);
					}
					break;
				case "a slutty nurse outfit":
					r.push(`其中包括一件暴露的低胸白色`);
					if (hasAnyLegs(slave)) {
						r.push(`夹克、一条紧身白色迷你裙，以及`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`夹克和一条紧身白色迷你裙。`);
					}
					break;
				case "a nice nurse outfit":
					r.push(`其中包括一件素白色刷手服`);
					if (hasAnyLegs(slave)) {
						r.push(`上衣、长裤、听诊器和`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`top and trousers.`);
					}
					break;
				case "a schoolgirl outfit":
					r.push(`其中包括一条紧身的白色`);
					if (hasAnyLegs(slave)) {
						r.push(`衬衫、短格子裙，以及`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`衬衫和一条短格子裙。`);
					}
					break;
				case "a kimono":
					r.push(`of the furisode`);
					if (hasAnyLegs(slave)) {
						r.push(`pattern, and`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`pattern.`);
					}
					break;
				case "a dirndl":
				case "a long qipao":
				case "lederhosen":
				case "a biyelgee costume":
				case "a hanbok":
					r.push(`of a traditional`);
					if (hasAnyLegs(slave)) {
						r.push(`pattern, and`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`pattern.`);
					}
					break;
				case "a burkini":
					r.push(`由一件聚酯长袍和`);
					if (hasAnyLegs(slave)) {
						r.push(`pants, and`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`裤子，是为${his}的无腿情况特制的。`);
					}
					break;
				case "a hijab and blouse":
					r.push(`搭配一件短袖外衫和一条……的裙子`);
					if (hasAnyLegs(slave)) {
						r.push(`身体，向下到${his}的${feet}，它`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`无用地下垂着，挂在 ${his} 下方`);
						if (isAmputee(slave)) {
							r.push(`limbless`);
						} else {
							r.push(`legless`);
						}
						r.push(`torso.`);
					}
					break;
				case "a hijab and abaya":
				case "a niqab and abaya":
					r.push(`得体地遮住${his}整个`);
					if (hasAnyLegs(slave)) {
						r.push(`身体，向下到${his}的${feet}，它`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`身体。`);
					}
					break;
				case "a klan robe":
					r.push(`完全遮住${his}整个`);
					if (hasAnyLegs(slave)) {
						r.push(`身体，向下到${his}的${feet}，它`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`身体。`);
					}
					break;
				case "a burqa":
					r.push(`拘束地遮住${his}整个`);
					if (hasAnyLegs(slave)) {
						r.push(`身体，向下到${his}的${feet}，它`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`身体。`);
					}
					break;
				case "a police uniform":
					r.push(`of a traditional`);
					if (hasAnyLegs(slave)) {
						r.push(`styling, and`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`styling.`);
					}
					break;
				case "a gothic lolita dress":
					r.push(`of a Victorian`);
					if (hasAnyLegs(slave)) {
						r.push(`pattern, and`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`pattern.`);
					}
					break;
				case "a one-piece swimsuit":
					r.push(`得体地遮住 ${his}`);
					if (hasAnyLegs(slave)) {
						r.push(`body, and`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`身体。`);
					}
					break;
				case "a nice pony outfit":
				case "a slutty pony outfit":
					r.push(`拘束地遮住${his}整个`);
					if (hasAnyLegs(slave)) {
						r.push(`身体，向下到${his}的${feet}，带着`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`身体。`);
					}
					break;
				case "a button-up shirt and panties":
				case "a button-up shirt":
				case "a sweater":
				case "a t-shirt":
				case "a tank-top":
				case "a tube top":
				case "an oversized t-shirt":
					r.push(`只遮住 ${his}`);
					if (hasAnyLegs(slave)) {
						r.push(`torso, and`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`torso.`);
					}
					break;
				case "a bra":
				case "a sports bra":
				case "a striped bra":
				case "pasties":
					r.push(`只遮住 ${his}`);
					if (hasAnyLegs(slave)) {
						r.push(`breasts, and`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`乳房。`);
					}
					break;
				case "a tube top and thong":
				case "a sweater and panties":
				case "a slutty klan robe":
				case "a tank-top and panties":
				case "a t-shirt and thong":
				case "an oversized t-shirt and boyshorts":
				case "sport shorts and a t-shirt":
				case "sport shorts and a sports bra":
				case "a t-shirt and panties":
					r.push(`只遮住 ${his}`);
					if (hasAnyLegs(slave)) {
						r.push(`torso, crotch, and`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`torso and crotch.`);
					}
					break;
				case "striped underwear":
					r.push(`只遮住 ${his}`);
					if (hasAnyLegs(slave)) {
						r.push(`breasts, crotch, and`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`breasts and crotch.`);
					}
					break;
				case "a thong":
				case "a skimpy loincloth":
				case "boyshorts":
					r.push(`只遮住 ${his}`);
					if (hasAnyLegs(slave)) {
						r.push(`crotch, and`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`crotch.`);
					}
					break;
				case "panties":
				case "panties and pasties":
					r.push(`只遮住 ${his}`);
					if (hasAnyLegs(slave)) {
						r.push(`crotch, and`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`crotch.`);
					}
					break;
				case "cutoffs":
				case "sport shorts":
					r.push(`只遮住 ${his}`);
					if (hasAnyLegs(slave)) {
						r.push(`crotch, ass, and`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`crotch and ass.`);
					}
					break;
				case "a sweater and cutoffs":
					r.push(`只遮住 ${his}`);
					if (hasAnyLegs(slave)) {
						r.push(`躯干、胯部、臀部，以及`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`躯干、胯部和臀部。`);
					}
					break;
				case "leather pants and a tube top":
				case "a t-shirt and jeans":
					r.push(`只遮住 ${his}`);
					if (hasAnyLegs(slave)) {
						r.push(`躯干、臀部、双腿，以及`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`torso and ass.`);
					}
					break;
				case "leather pants and pasties":
				case "leather pants":
				case "jeans":
					r.push(`只遮住 ${his}`);
					if (hasAnyLegs(slave)) {
						r.push(`legs, ass, and`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`臀部。`);
					}
					break;
				case "a military uniform":
					r.push(`由衬衫和领带组成，军装风格`);
					if (hasAnyLegs(slave)) {
						r.push(`束腰外衣、相配的裙子，以及`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`束腰外衣，以及相配的裙子。`);
					}
					r.push(`${His}制服上别着`);
					if (slave.ID === V.BodyguardID || slave.ID === V.HeadGirlID || slave.ID === V.RecruiterID || slave.ID === V.ConcubineID) {
						r.push(`资深奴隶军官的金鞭与镣铐徽章，`);
					} else if ((slave.ID === V.MadamID) || (slave.ID === V.NurseID) || (slave.ID === V.AttendantID) || (slave.ID === V.MatronID) || (slave.ID === V.djID) || (slave.ID === V.MilkmaidID) || (slave.ID === V.FarmerID) || (slave.ID === V.StewardessID) || (slave.ID === V.SchoolteacherID) || (slave.ID === V.WardenessID)) {
						r.push(`金色镣铐，初级奴隶军官的徽记，`);
					} else if ((slave.skill.combat > 60) && getLimbCount(slave, 105) > 0) {
						r.push(`强化奴隶士兵的银色长矛与镣铐徽记，`);
					} else if ((slave.skill.combat > 60) && !isAmputee(slave)) {
						r.push(`银色镣铐，奴隶士兵的徽记，`);
					} else {
						r.push(`黑色铁镣，奴隶的标志，`);
					}
					r.push(`以及各种标明性能力与珍贵特质的绶带。`);
					break;
				case "a schutzstaffel uniform":
					r.push(`由衬衫和领带组成，军装风格`);
					if (hasAnyLegs(slave)) {
						r.push(`束腰外衣、相配的长裤，以及`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`束腰外衣，以及相配的长裤。`);
					}
					r.push(`${His}制服上别着`);
					if (slave.ID === V.BodyguardID || slave.ID === V.HeadGirlID || slave.ID === V.RecruiterID || slave.ID === V.ConcubineID) {
						r.push(`资深奴隶军官的金鞭与镣铐徽章，`);
					} else if ((slave.ID === V.MadamID) || (slave.ID === V.NurseID) || (slave.ID === V.AttendantID) || (slave.ID === V.MatronID) || (slave.ID === V.djID) || (slave.ID === V.MilkmaidID) || (slave.ID === V.FarmerID) || (slave.ID === V.StewardessID) || (slave.ID === V.SchoolteacherID) || (slave.ID === V.WardenessID)) {
						r.push(`金色镣铐，初级奴隶军官的徽记，`);
					} else if ((slave.skill.combat > 60) && getLimbCount(slave, 105) > 0) {
						r.push(`强化奴隶士兵的银色长矛与镣铐徽记，`);
					} else if ((slave.skill.combat > 60) && !isAmputee(slave)) {
						r.push(`银色镣铐，奴隶士兵的徽记，`);
					} else {
						r.push(`黑色铁镣，奴隶的标志，`);
					}
					r.push(`以及各种标明性能力与珍贵特质的绶带。`);
					break;
				case "a slutty schutzstaffel uniform":
					r.push(`由衬衫和领带组成，军装风格`);
					if (hasAnyLegs(slave)) {
						r.push(`束腰外衣、相配的迷你裙，以及`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`束腰外衣，以及相配的迷你裙。`);
					}
					r.push(`${His}制服上别着`);
					if ((slave.ID === V.BodyguardID) || (slave.ID === V.HeadGirlID) || (slave.ID === V.RecruiterID) || (slave.ID === V.ConcubineID)) {
						r.push(`资深奴隶军官的金鞭与镣铐徽章，`);
					} else if ((slave.ID === V.MadamID) || (slave.ID === V.NurseID) || (slave.ID === V.AttendantID) || (slave.ID === V.MatronID) || (slave.ID === V.djID) || (slave.ID === V.MilkmaidID) || (slave.ID === V.FarmerID) || (slave.ID === V.StewardessID) || (slave.ID === V.SchoolteacherID) || (slave.ID === V.WardenessID)) {
						r.push(`金色镣铐，初级奴隶军官的徽记，`);
					} else if ((slave.skill.combat > 60) && getLimbCount(slave, 105) > 0) {
						r.push(`强化奴隶士兵的银色长矛与镣铐徽记，`);
					} else if ((slave.skill.combat > 60) && !isAmputee(slave)) {
						r.push(`银色镣铐，奴隶士兵的徽记，`);
					} else {
						r.push(`黑色铁镣，奴隶的标志，`);
					}
					r.push(`以及各种标明性能力与珍贵特质的绶带。`);
					break;
				case "a red army uniform":
					r.push(`由衬衫和领带组成，军装风格`);
					if (hasAnyLegs(slave)) {
						r.push(`束腰外衣、相配的裙子，以及`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`束腰外衣，以及相配的裙子。`);
					}
					r.push(`${His}制服上别着`);
					if ((slave.ID === V.BodyguardID) || (slave.ID === V.HeadGirlID) || (slave.ID === V.RecruiterID) || (slave.ID === V.ConcubineID)) {
						r.push(`资深奴隶军官的金鞭与镣铐徽章，`);
					} else if ((slave.ID === V.MadamID) || (slave.ID === V.NurseID) || (slave.ID === V.AttendantID) || (slave.ID === V.MatronID) || (slave.ID === V.djID) || (slave.ID === V.MilkmaidID) || (slave.ID === V.FarmerID) || (slave.ID === V.StewardessID) || (slave.ID === V.SchoolteacherID) || (slave.ID === V.WardenessID)) {
						r.push(`金色镣铐，初级奴隶军官的徽记，`);
					} else if ((slave.skill.combat > 60) && getLimbCount(slave, 105) > 0) {
						r.push(`强化奴隶士兵的银色长矛与镣铐徽记，`);
					} else if ((slave.skill.combat > 60) && !isAmputee(slave)) {
						r.push(`银色镣铐，奴隶士兵的徽记，`);
					} else {
						r.push(`黑色铁镣，奴隶的标志，`);
					}
					r.push(`以及各种标明性能力与珍贵特质的绶带。`);
					break;
				case "a confederate army uniform":
					r.push(`包括一件衬衫、单排扣军装夹克、礼服外套，`);
					if (hasAnyLegs(slave)) {
						r.push(`配套的裤子全是蓝灰色调，以及`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`以及配套的长裤，全是蓝灰色调。`);
					}
					r.push(`${his}夹克的领子是`);
					if ((slave.ID === V.BodyguardID) || (slave.ID === V.HeadGirlID) || (slave.ID === V.RecruiterID) || (slave.ID === V.ConcubineID)) {
						r.push(`用部分环绕着金色鞭子和镣铐的金色花环别住，那是高级奴隶军官的徽记。`);
					} else if ((slave.ID === V.MadamID) || (slave.ID === V.NurseID) || (slave.ID === V.AttendantID) || (slave.ID === V.MatronID) || (slave.ID === V.djID) || (slave.ID === V.MilkmaidID) || (slave.ID === V.FarmerID) || (slave.ID === V.StewardessID) || (slave.ID === V.SchoolteacherID) || (slave.ID === V.WardenessID)) {
						r.push(`被金色鞭子和镣铐固定住，那是奴隶军官的徽记。`);
					} else if (slave.trust > 50 || slave.devotion > 50) {
						r.push(`被金色镣铐铐住，那是初级奴隶军官的徽记。`);
					} else {
						r.push(`衣着朴素，表明这名奴隶缺乏经验或不可信。`);
					}
					r.push(`${His} 的夹克袖子`);
					if ((slave.skill.combat > 60) && getLimbCount(slave, 105) > 0) {
						r.push(`佩戴两道黑色V形臂章，这是强化奴隶士兵的徽记，同时也是`);
					} else if ((slave.skill.combat > 60) && !isAmputee(slave)) {
						r.push(`佩戴一枚黑色单V形臂章，这是奴隶士兵的徽记，同时也是`);
					} else {
						r.push(`undecorated, aside from`);
					}
					r.push(`各种绶带，标示性能力与受珍视的特质。`);
					break;
				case "battledress":
					r.push(`including comfortable fatigue`);
					if (hasAnyLegs(slave)) {
						r.push(`裤子、一件结实的背心和`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`裤子（别在${his}的残肢上）和一件结实的背心。`);
					}
					break;
				case "a mounty outfit":
					r.push(`including comfortable`);
					if (hasAnyLegs(slave)) {
						r.push(`长裤、一件结实的束腰外衣和`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`长裤（别在${his}的残肢上）和一件结实的束腰外衣。`);
					}
					break;
				case "harem gauze":
					if (hasAnyLegs(slave)) {
						r.push(`垂落下来，几乎遮住`);
						r.push(App.Desc.footwear(slave));
					}
					r.push(`${He}裹得严实，甚至蒙着面纱，但透过薄纱你能把一切看得清清楚楚。`);
					break;
				case "slutty jewelry":
					r.push(`包括一条带有淫秽饰物的细链腰带（一个小的`);
					if (slave.dick > 0 && slave.balls === 0) {
						r.push(`弯曲的金色阴茎没有睾丸)`);
					} else if (slave.dick > 0) {
						r.push(`金色的阴茎和睾丸)`);
					} else if ((slave.fetish === "cumslut") && (slave.fetishStrength > 95)) {
						r.push(`一对金色嘴唇)`);
					} else if (slave.boobs > 1000) {
						r.push(`一对金色的乳房)`);
					} else if (slave.vagina === -1) {
						r.push(`crinkled anus)`);
					} else {
						r.push(`golden pussy)`);
					}
					r.push(`over ${his} 胃里。`);
					if (hasAnyLegs(slave)) {
						r.push(`${He} 戴着几只镯子，它们`);
						r.push(App.Desc.footwear(slave));
					}
					r.push(App.Desc.piercing(slave, "chastity"));
					break;
				case "a Santa dress":
					r.push(`由红色毛毡制成，配有白色毛皮`);
					if (hasAnyLegs(slave)) {
						r.push(`饰边、一条皮带和`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`饰边和一条皮带。`);
					}
					break;
				case "a bimbo outfit":
					r.push(`由一件上衣和超短裙组成，完全露出${his}的胸罩和`);
					if (hasAnyLegs(slave)) {
						r.push(`thong, and`);
						r.push(App.Desc.footwear(slave));
					} else {
						r.push(`thong.`);
					}

					break;
				case "a courtesan dress":
					r.push(`with exposed shoulders,`);
					if (hasAnyArms(slave)) {
						r.push(`flowing sleeves,`);
					}
					r.push(`内置束腰和优雅的层叠裙摆，让人联想到一朵即将绽放的花。`);
					if (hasAnyLegs(slave)) {
						r.push(`${He} is`);
						r.push(App.Desc.footwear(slave));
					}
					break;
				case "slave rags":
					r.push(`由几块破烂布料组成，用磨损的绳索固定。`);
					if (hasAnyLegs(slave)) {
						r.push(`${He} is`);
						r.push(App.Desc.footwear(slave));
					}
					break;
				case "a slutty magical girl costume":
					r.push(`包括一件紧贴每一处凹凸的窄身连体衣和一条什么都遮不住的超短裙，全都是俗艳的亮色。`);
					if (hasAnyArms(slave)) {
						r.push(`${He} is wearing`);
						r.push(App.Desc.armwear(slave));
					}
					if (hasAnyLegs(slave)) {
						r.push(`${He} is wearing`);
						r.push(App.Desc.footwear(slave));
					}
					break;
				// WIP
				case "a superhero outfit":
					r.push(`一套由带有超级英雄标志的蓝色紧身衣和一条长红色披风组成的服装。`);
					if (hasAnyArms(slave)) {
						r.push(`${His} 的双臂裸露着。`);
					}
					if (hasAnyLegs(slave)) {
						r.push(`${He} is wearing`);
						r.push(App.Desc.footwear(slave));
					}
					break;
				case "a cardigan":
					r.push(`松散敞开地穿着，露出下面的 ${his} 短上衣。为了完善这身休闲装扮，${he} 穿着紧身皮裤。`);
					if (hasAnyArms(slave)) {
						r.push(`${His}的手臂被长款开衫遮住了。`);
					}
					if (hasAnyLegs(slave)) {
						r.push(`${He} is wearing`);
						r.push(App.Desc.footwear(slave));
					}
					break;
				case "a streetwear outfit":
					r.push(`包括一条短款牛仔裙、一件露脐上衣和一件时髦的皮夹克。为了衬托这种叛逆造型，${he} 穿着破洞渔网袜。`);
					if (hasAnyArms(slave)) {
						r.push(`${His}的手臂被${his}的夹克遮住。`);
					}
					if (hasAnyLegs(slave)) {
						r.push(`${He} is wearing`);
						r.push(App.Desc.footwear(slave));
					}
					break;
				case "a country outfit":
					r.push(`包括一件白色泡泡袖衬衫、一件刺绣束身衣和一条喇叭形短裙。`);
					if (hasAnyArms(slave)) {
						r.push(`${His} 的手臂被 ${his} 衬衫的长袖遮住。`);
					}
					if (hasAnyLegs(slave)) {
						r.push(`${He} is wearing`);
						r.push(App.Desc.footwear(slave));
					}
					break;
				case "a leather outfit":
					r.push(`由一件黑色无肩带皮革束身衣和紧身皮裤组成。`);
					if (hasAnyArms(slave)) {
						r.push(`为了搭配摇滚造型，${he}戴着一对皮革护腕和臂环。`);
					}
					if (hasAnyLegs(slave)) {
						r.push(`${He} is wearing`);
						r.push(App.Desc.footwear(slave));
					}
					break;
				case "a turtleneck and miniskirt":
					r.push(`包括一件保守的高领毛衣搭配一条性感迷你裙。`);
					if (hasAnyLegs(slave)) {
						r.push(`${He} is wearing`);
						r.push(App.Desc.footwear(slave));
					}
					break;
				case "a red priestess outfit":
					r.push(`一件深红色长袍，配有分离式袖子和飘逸的长裙。${His} 头上戴着一顶装饰性的骨质头饰。`);
					if (hasAnyArms(slave)) {
						r.push(`${His}的手臂上装饰着宗教首饰。`);
					}
					if (hasAnyLegs(slave)) {
						r.push(`${He} is wearing`);
						r.push(App.Desc.footwear(slave));
					}
					break;
				case "an eastern european outfit":
					r.push(`包括一件带分离袖的白色衬衫、一件束腰和一条飘逸的长裙。${His}头上戴着花冠作为装饰。`);
					if (hasAnyLegs(slave)) {
						r.push(`${He} is wearing`);
						r.push(App.Desc.footwear(slave));
					}
					break;
				case "a samba outfit":
					r.push(`一套色彩缤纷的狂欢节服装。包括一件色彩斑斓、闪闪发光的比基尼，饰有珠子和亮片，并配有精致的羽毛头饰和背部装饰。`);
					if (hasAnyArms(slave)) {
						r.push(`${His}的手臂上装饰着色彩缤纷的臂带。`);
					}
					if (hasAnyLegs(slave)) {
						r.push(`${He} is wearing`);
						r.push(App.Desc.footwear(slave));
					}
					break;
				case "a tribal outfit":
					r.push(`包括一件饰有羽毛的珠串挂脖上衣、一条带皮带和装饰图案的流苏迷你裙，以及一顶羽毛头饰。`);
					if (hasAnyArms(slave)) {
						r.push(`在${his}的手臂上，${he}佩戴着饰有花纹的皮革臂环。`);
					}
					if (hasAnyLegs(slave)) {
						r.push(`${He} is wearing`);
						r.push(App.Desc.footwear(slave));
					}
					break;
				case "a tropical outfit":
					r.push(`包括简单的编织草裙和草编胸罩，以及一条花环。`);
					if (hasAnyArms(slave)) {
						r.push(`在 ${his} 的手臂上，${he} 戴着装饰性臂环。`);
					}
					if (hasAnyLegs(slave)) {
						r.push(`${He} is wearing`);
						r.push(App.Desc.footwear(slave));
					}
					break;
				case "a valkyrie outfit":
					r.push(`一套呈现奇幻中世纪维京风格的装束：带毛边和金属装饰的皮革束腰、皮革迷你裙以及毛皮大衣。`);
					if (hasAnyArms(slave)) {
						r.push(`${his}的手臂上${he}戴着金属护腕。`);
					}
					if (hasAnyLegs(slave)) {
						r.push(`${He} is wearing`);
						r.push(App.Desc.footwear(slave));
					}
					break;
				case "a baroque dress":
					r.push(`由一条又长又宽的衬裙和一件束身衣组成，让你想起一个早已逝去的时代。`);
					if (hasAnyLegs(slave)) {
						r.push(`${He} is wearing`);
						r.push(App.Desc.footwear(slave));
					}
					break;
				case "a cocktail dress":
					r.push(`一条露肩、收腰的短款荷叶边连衣裙。`);
					if (hasAnyLegs(slave)) {
						r.push(`${He} is wearing`);
						r.push(App.Desc.footwear(slave));
					}
					break;
				case "an ice queen outfit":
					r.push(`包括一件白色长蕾丝连衣裙、一件毛皮大衣和一顶白色王冠。`);
					if (hasAnyArms(slave)) {
						r.push(`${His}的手臂被外套遮住。`);
					}
					if (hasAnyLegs(slave)) {
						r.push(`${He} is wearing`);
						r.push(App.Desc.footwear(slave));
					}
					break;
				case "a magical girl costume":
					r.push(`由一件柔和色调的可爱荷叶边连衣裙组成。`);
					if (hasAnyLegs(slave)) {
						r.push(`${He} is wearing`);
						r.push(App.Desc.footwear(slave));
					}
					break;
				case "a sundress":
					r.push(`一条带花卉图案的可爱短裙和一顶宽檐遮阳帽。`);
					if (hasAnyArms(slave)) {
						r.push(`${His} 的双臂裸露着。`);
					}
					if (hasAnyLegs(slave)) {
						r.push(`${He} is wearing`);
						r.push(App.Desc.footwear(slave));
					}
					break;
				case "a wedding dress":
					r.push(`真正配得上最高等级奴隶。附带头纱和一束玫瑰。`);
					if (hasAnyArms(slave)) {
						r.push(`${His}的手臂被丝绸覆盖。`);
					}
					if (hasAnyLegs(slave)) {
						r.push(`${He} is wearing`);
						r.push(App.Desc.footwear(slave));
					}
					break;
				case "an armored dress":
					r.push(`看起来像是艺术设计师的春梦产物；一条连衣裙，配有内置束腰和长裙，带金色刺绣，还有一件长长的王室斗篷。`);
					if (hasAnyArms(slave)) {
						r.push(`${His} 的手臂被连衣裙的长袖遮住。`);
					}
					if (hasAnyLegs(slave)) {
						r.push(`${He} is wearing`);
						r.push(App.Desc.footwear(slave));
					}
					break;
				case "a babydoll":
					r.push(`一件短小的透明情趣内衣，带着可爱的小蝴蝶结。`);
					if (hasAnyLegs(slave)) {
						r.push(`${He} is wearing`);
						r.push(App.Desc.footwear(slave));
					}
					break;
				case "a coat and corset":
					r.push(`由一件宽大的风衣组成，风衣下藏着由束身衣和蕾丝超短裙组成的性感内衣搭配。`);
					if (hasAnyLegs(slave)) {
						r.push(`${He} is wearing`);
						r.push(App.Desc.footwear(slave));
					}
					break;
				case "a frilly bikini":
					r.push(`一件紧身泳衣，展现${his}的身材，同时用可爱的小褶边突出${his}俏皮的一面。`);
					if (hasAnyLegs(slave)) {
						r.push(`${He} is wearing`);
						r.push(App.Desc.footwear(slave));
					}
					break;
				// end WIP
				default:
					r.push(`所以${his}的裸体被展示出来。`);
					if (isAmputee(slave)) {
						r.push(`事实上，${he}甚至没有四肢。`);
					} else if (hasAnyLegs(slave)) {
						r.push(`${He} is wearing`);
						r.push(App.Desc.footwear(slave));
					}
			}
		}
	}
	return r.join(" ");
};
