/**
 *
 * @param {App.Entity.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.Interact.fToilet = function(slave) {
	const node = new DocumentFragment();
	let r = [];

	const {
		He, His,
		he, his, him, himself, girl
	} = getPronouns(slave);

	const dick = V.PC.dick !== 0 ? "dick" : "pussy";
	const pants = V.PC.dick !== 0 ? "slacks" : "skirt";

	r.push(`你把${him}叫过来，好让你在${him}身上泄欲。`);

	if (slave.lipsTat === "degradation") {
		r.push(`${His}面部纹身将${him}标记为最终合格的厕所。`);
	}

	if (slave.fetish === Fetish.MINDBROKEN) {
		r.push(`${He}机械地服从，在你面前坐下，顺从地张开${his}的嘴。`);
		r.push(`${He}几乎没什么反应，你拉下你的${pants}，瞄准他的${his}脸。`);
		r.push(`随着一声满足的呻吟，你开始排空膀胱，黄色的水流从你的${dick}弧形射入${slave.slaveName}张开的嘴中。`);
		r.push(`不过令人失望的是，${his}的状况使${him}无法做出太多回应，所以你大部分尿液都从${his}嘴里流出，落到${his}胸口上。`);
		r.push(`你命令私人助理再派一名奴隶过来清理${him}周围的狼藉，因为${he}无法${himself}自己清理，随后离开 `);
	}
	else {
		if (slave.devotion <= -20) {
			r.push(hasAnyLegs(slave) ? 
				`${He}听到你的命令后抗拒起来，但你最终还是迫使${him}跪到${his}膝盖上，然后脱下了你的${pants}。` :
				`${He}听到你的命令时显得厌恶又愤怒，但${he}没有双腿，无法逃脱，只能任由你取下${pants}。`);
			r.push(`作为最后一次反抗，${he}拒绝为你张开${his}的嘴，结果只是让场面更糟，因为你的尿流正正地落在${his}脸上。`);
			r.push(`最终，你的膀胱被完全排空，一个浑身湿透的奴隶站在你面前，满腔怒火、羞辱和大量尿液流淌着。`);
		}
		else if (slave.devotion <= 20) {
			r.push(`虽然不情愿，但没有反抗，`);
			r.push(hasAnyLegs(slave) ? 
				`${he} 跪在你面前` : 
				`${he}把${his}的脸转向你`);
			r.push(`并张开 ${his} 的嘴做好准备。`);
			r.push(`当你脱下你的${pants}并对准${his}的嘴时，`);
			if (slave.fetish === Fetish.HUMILIATION) {
				r.push(`你注意到 ${he} 看起来比大多数人在这个情况下更加兴奋，似乎享受被贬低为你的厕所的羞辱。`);
			}
			else {
				r.push(`${he} 似乎仍未被被你淋满尿液的前景所激发，尽管 ${he} 并没有提供任何抵抗。`);
			}
			r.push(`当你开始排空膀胱时，${he}顺从地张着${his}嘴，不过${he}几乎没怎么努力阻止你的尿液从嘴里流出来，落到${his}胸前。`);
		}
		else {
			r.push(hasAnyLegs(slave) ? 
				`${He}顺从地跪在你面前` : 
				`${He} 顺从地将${his}的脸转向你`);
			r.push(`并张开${his}的嘴接受你的尿液。`);
			r.push(`片刻后，你脱下${pants}，对准${him}，把尿淋遍对方全身。`);
			r.push(`${he}顺从地不仅让它落进${his}嘴里，还尽${he}所能喝下，尽管仍有一些沾到了${his}的胸口和脸上。`);
			r.push(`等你的膀胱似乎排空后，${he}向前移动并开始`);
			if (V.PC.dick !== 0) {
				r.push(`吸吮你的阴茎，清洁它几分钟，然后你射精到${his}的喉咙里。`);
			}
			else {
				r.push(`热情地舔舐你的阴道，在你洗澡前清理掉上面最后的尿液，让你在女孩的精液中沐浴 ${him} 。`);
			}
		}
	}

	if (canMove(slave) && slave.fetish !== Fetish.MINDBROKEN && V.postSexCleanUp > 0) {
		switch (slave.assignment) {
			case "whore":
				r.push(`${He}去浴室清理干净，然后回来继续公开出卖${his}的身体。`);
				break;
			case "serve the public":
				r.push(`${He}去浴室清理干净，然后回来继续让公众使用${his}的身体。`);
				break;
			case "rest":
				r.push(`${He} 去浴室清理干净，然后爬回床上。`);
				break;
			case "get milked":
				r.push(`${He}匆忙前往浴室洗漱`);
				if (slave.lactation > 0) {
					r.push(`在去挤出${his}不适地充满乳汁的乳房之前。`);
				} else {
					r.push(`在返回${V.dairyName}之前。`);
				}
				break;
			case "please you":
				r.push(`${He} 急忙去浴室清理，然后回来等待你下次使用 ${his} 的身体，仿佛什么都没发生过。`);
				break;
			case "be a subordinate slave":
				r.push(`${He} 移到浴室去清理，不过另一个奴隶迟早会决定来和 ${him} 轮上一回。`);
				break;
			case "be a servant":
				r.push(`${He} 匆忙去浴室清理，因为在你使用 ${him} 期间，${his} 的家务不会自己完成。`);
				break;
			case "be your Head Girl":
				r.push(`${He} 急忙去浴室清理，担心 ${his} 照看的孩子们在你使用 ${him} 时惹了麻烦。`);
				break;
			case "guard you":
				r.push(`${He}赶紧去清洗，好让你无人看守的时间尽可能短。`);
				break;
			case "work in the brothel":
				r.push(`${He}去洗漱干净，这样${his}的下一位客人就不知道${he}刚才做了什么。`);
				break;
			case "serve in the club":
				r.push(`${He}去洗漱，好让${himself}以体面的样子迎接下一位客人。`);
				break;
			case "work in the dairy":
				r.push(`${He} 前去仔细清洗，以免弄脏干净的奶牛场。`);
				break;
			case "work as a farmhand":
				r.push(`${He} 前去清洗，以免污染 ${V.farmyardName} 中的食物。`);
				break;
			case "work as a servant":
				r.push(`${He} 急忙去洗漱，迫不及待要回去继续 ${his} 丝毫未减的杂务。`);
				break;
			case "work as a nanny":
				r.push(`${He} 匆匆离开去洗漱，然后回到${V.nurseryName}。`);
		}
	}

	r.join(' ');
	App.Events.addParagraph(node, r);
	return node;

}