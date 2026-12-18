/**
 *
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.Interact.fRival = function(slave) {
	const node = new DocumentFragment();
	let r = [];

	const {
		He,
		he, his, him, himself
	} = getPronouns(slave);

	const rival = getSlave(slave.rivalryTarget);
	const {
		He2,
		he2, his2, him2
	} = getPronouns(rival).appendSuffix("2");

	r.push(`你叫${slave.slaveName}到你的办公室，并让${him}知道你将一起虐待${rival.slaveName}。`);
	if (slave.fetish === "sadist" && slave.fetishStrength > 60 && slave.fetishKnown === 1) {
		r.push(`${He} 想到能伤害别人，显得喜出望外。`);
	}

	r.push(rival.slaveName);
	if (canSee(rival)) {
		r.push(`sees`);
	} else {
		r.push(`senses`);
	}

	r.push(`${slave.slaveName}，${he2} 进来时看起来很担心。`);

	if (rival.anus === 0 && rival.vagina < 0) {
		r.push(`既然${he2}是个娘娘腔和处男，你就告诉${him2}趴下`);
		if (V.PC.dick === 0) {
			r.push(`give you head.`);
		} else {
			r.push(`suck your dick.`);
		}
		r.push(`${He2}照做了，等${he2}开始忙活起来，你让${slave.slaveName}过来开始打屁股。${rival.slaveName}开始抬起${his2}的头，似乎想要抗议，于是你把${him2}又按回你的`);
		if (V.PC.dick === 0) {
			r.push(`pussy,`);
		} else {
			r.push(`cock,`);
		}
		r.push(`被塞住嘴挣扎着。${slave.slaveName} 对颤抖的身影连扇了几记残酷的耳光`);
		if (V.seeRace === 1) {
			r.push(`${rival.race}`);
		}
		r.push(`把臀部挺到${him}面前，让你的受害者欢快地冲着你的`);
		if (V.PC.dick === 0) {
			r.push(`womanhood.`);
		} else {
			r.push(`member.`);
		}
		r.push(`没过多久，${slave.slaveName}决定变得更残忍，开始频繁“失手”，打到${rival.slaveName}疲软的阴茎上，而不是${his2}的屁股。`);

		seX(slave, "oral", rival, "oral");
	} else if (rival.anus === 0 && rival.vagina === 0 && hasAnyArms(slave)) {
		r.push(`由于${he2}是处女，你让${him2}弯下腰，然后`);
		if (V.PC.dick === 0) {
			r.push(`give you head.`);
		} else {
			r.push(`suck your dick.`);
		}
		r.push(`${He2}照做了，等${he2}开始忙活起来，你让${slave.slaveName}过来开始打屁股。${rival.slaveName}开始抬起${his2}的头，似乎想要抗议，于是你把${him2}又按回你的`);
		if (V.PC.dick === 0) {
			r.push(`pussy,`);
		} else {
			r.push(`cock,`);
		}
		r.push(`被塞住嘴挣扎着。${slave.slaveName} 对颤抖的身影连扇了几记残酷的耳光`);
		if (V.seeRace === 1) {
			r.push(`${rival.race}`);
		}
		r.push(`把臀部挺到${him}面前，让你的受害者欢快地冲着你的`);
		if (V.PC.dick === 0) {
			r.push(`womanhood.`);
		} else {
			r.push(`member.`);
		}
		r.push(`过了一段时间，${slave.slaveName}决定更加残忍，开始频繁地'错过'，击中${rival.slaveName}可怜的阴道而不是${his2}的屁股。`);

		seX(slave, "oral", rival, "oral");
	} else if (rival.anus === 0 && rival.vagina > 0 && canPenetrate(slave) && hasAnyArms(slave)) {
		r.push(`你让 ${him2} 弯下腰，然后`);
		if (V.PC.dick === 0) {
			r.push(`give you head.`);
		} else {
			r.push(`suck your dick.`);
		}

		r.push(`${He2}照做了，等${he2}开始忙活起来，你让${slave.slaveName}去用那个婊子。${rival.slaveName}开始抬起${his2}的头，似乎想要抗议，于是你把${him2}又按回你的`);
		if (V.PC.dick === 0) {
			r.push(`pussy,`);
		} else {
			r.push(`cock,`);
		}
		r.push(`被塞住嘴挣扎着。${slave.slaveName}一巴掌打在`);
		if (V.seeRace === 1) {
			r.push(`rival.race`);
		}
		r.push(`挤到${him}面前，以${he}的身份，用${his}肿胀的阴茎摩擦${rival.slaveName}的阴道。${He}叹了一口气，插入后开始享受${himself}，用拍打和捏挤来确保两个奴隶中，乐趣完全在${his}这边。`);
		seX(V.PC, "penetrative", rival, "vaginal");
		seX(slave, "penetrative", rival, "oral");
	} else if (rival.anus === 0 && rival.vagina > 0 && slave.dick > 0) {
		r.push(`你`);
		if (V.PC.dick === 0) {
			r.push(`穿上穿戴式假阳具，叫 ${him2} 骑上来，`);
		} else {
			r.push(`叫${him2}骑上来，`);
		}
		r.push(`背对着你。${He2}做这件事时并非没有恐惧，而当你将${him2}牢牢固定住时，这种恐惧感更加强烈。一旦${he2}开始抽插，你就告诉${slave.slaveName}去使用${his2}的脸。${slave.slaveName}慢慢地走过来，对这个提议感到犹豫，因为${his}的阴茎如此无用。${He}不管不顾地将${rival.slaveName}的脸按在${his}无用的阴茎上。过了一会儿，${slave.slaveName}显然感到不满，转身用${his}的屁股骑在${rival.slaveName}上。${rival.slaveName}试图避免为${his2}的对手的肛门提供口服务，但你将${him2}固定住，${slave.slaveName}则满意地叹了口气。`);
		seX(slave, "anal", rival, "oral");
		seX(V.PC, "penetrative", rival, "vaginal");
	} else if (rival.anus === 0 && rival.vagina > 0) {
		r.push(`你`);
		if (V.PC.dick === 0) {
			r.push(`穿上穿戴式假阳具，叫 ${him2} 骑上来，`);
		} else {
			r.push(`叫${him2}骑上来，`);
		}
		r.push(`背对着你。${He}照做了，不免忐忑，当你把${him}牢牢固定在原位时，这种忐忑更甚。等${he2}开始耸动起来，你让${slave.slaveName}骑到${his2}脸上。${slave.slaveName}走过来，轻轻揉着${his}的阴部。${He}把${rival.slaveName}的脸按向${his}湿滑的屄，无视${his2}的不情愿。${rival.slaveName}最终意识到${he2}最好还是快点熬过去，便尽${he2}所能，用${his2}的舌头舔弄起来。`);
		seX(V.PC, "penetrative", rival, "vaginal");
		seX(slave, "penetrative", rival, "oral");
	} else if (rival.anus > 0 && rival.vagina < 0 && canPenetrate(slave)) {
		r.push(`你`);
		if (V.PC.dick === 0) {
			r.push(`穿上穿戴式假阳具，叫 ${him2} 骑上来，`);
		} else {
			r.push(`叫${him2}骑上来，`);
		}
		r.push(`面对着你。${He2}将${his2}的肛门放下来，套在你的阴茎上，做这件事时并非没有恐惧，而当你伸手到${him2}背后，将${his2}的臀部尽可能地张开时，这种恐惧感更加强烈。当${him2}被固定住后，你告诉${slave.slaveName}过来和你一起。${slave.slaveName}走过来，抚摸着${himself}坚硬的阴茎，但还不确定你的意思。为了让你更清楚，你用一根手指钩进${rival.slaveName}的肛门里`);

		if (V.PC.dick === 0) {
			r.push(`the fake phallus.`);
		} else {
			r.push(`your dick.`);
		}
		r.push(`${slave.slaveName} 花了一些时间才把 ${his} 的阴茎插入到挣扎哭泣的 ${rival.slaveName} 的肛门中。在三个阴茎中，只有 ${rival.slaveName} 的是软的，当 ${he2} 哭喊着 ${his2} 时，${rival.slaveName} 的阴茎在残酷的双重肛交中显得格外柔软。`);
		seX(V.PC, "penetrative", rival, "anal");
		seX(slave, "penetrative", rival, "anal");
	} else if (rival.anus > 0 && rival.vagina === 0 && canPenetrate(slave)) {
		r.push(`你`);
		if (V.PC.dick === 0) {
			r.push(`穿上穿戴式假阳具，叫 ${him2} 骑上来`);
		} else {
			r.push(`叫${him2}骑上来`);
		}
		r.push(`肛交，面对着你。${He2} 将 ${his2} 的肛门放低，落在你的阴茎上，但并非没有恐惧，而当你在 ${him2} 背后伸出手，将 ${his2} 的臀部尽可能地张开时，这种恐惧感更加强烈了。当 ${him2} 被固定住后，你告诉 ${slave.slaveName} 过来和你一起。${slave.slaveName} 走过来，抚摸着 ${himself}，但还不确定你的意思。为了明确，你用一根手指钩入可怜的 ${rival.slaveName} 的肛门中，`);

		if (V.PC.dick === 0) {
			r.push(`the fake phallus.`);
		} else {
			r.push(`your dick.`);
		}
		r.push(`花了${slave.slaveName}一段时间才将${his}的阴茎塞进挣扎哭泣的${rival.slaveName}的肛门。${rival.slaveName}通过接受一次残酷的双肛强奸，买下了持续的处女膜。`);
		seX(V.PC, "penetrative", rival, "anal");
		seX(slave, "penetrative", rival, "anal");
	} else if (rival.anus > 0 && rival.vagina < 1 && slave.dick > 0) {
		r.push(`你`);
		if (V.PC.dick === 0) {
			r.push(`穿上穿戴式假阳具，叫 ${him2} 骑上来`);
		} else {
			r.push(`叫${him2}骑上来`);
		}
		r.push(`肛交，背对着你。${He2} 做了，但并非没有恐惧，而当你将 ${him2} 牢牢固定住，然后将你的阴茎插入 ${his2} 的肛门中来回抽动时，这种恐惧感更加强烈了。你告诉 ${slave.slaveName} 骑在 ${his2} 的脸上。${slave.slaveName} 慢慢地走过来，对这个提议感到困惑，因为 ${his} 的阴茎如此无用。${He} 无论如何强迫 ${rival.slaveName} 的脸去接触 ${his} 无用的阴茎。过了一会儿，${slave.slaveName} 显然感到不满，转身用 ${his} 的臀部去骑 ${rival.slaveName}。${rival.slaveName} 尝试避免用嘴为 ${his2} 的对手服务，但你将 ${him2} 固定住，${slave.slaveName} 则满意地叹了口气。`);
		seX(V.PC, "penetrative", rival, "anal");
		seX(slave, "penetrative", rival, "oral");
	} else if (rival.anus > 0 && rival.vagina < 1) {
		r.push(`你`);
		if (V.PC.dick === 0) {
			r.push(`穿上穿戴式假阳具，叫 ${him2} 骑上来`);
		} else {
			r.push(`叫${him2}骑上来`);
		}
		r.push(`从后面肛交，背对着你。${He2}照做了，不免忐忑，当你把${him2}牢牢固定在原位，同时将自己抽插进${his2}的屁眼时，这种忐忑更甚。你让${slave.slaveName}骑到${his2}脸上。${slave.slaveName}走过来，轻轻揉着${his}的阴部。${He}把${rival.slaveName}的脸按向${his}湿滑的屄，无视${his2}的不情愿。${rival.slaveName}最终意识到${he2}最好还是快点熬过去，便尽${he2}所能，用${his2}的舌头舔弄起来。`);
		seX(V.PC, "penetrative", rival, "anal");
		seX(slave, "penetrative", rival, "oral");
	} else if (rival.anus > 0 && rival.vagina > 0 && canPenetrate(slave)) {
		r.push(`你`);
		if (V.PC.dick === 0) {
			r.push(`穿上穿戴式假阳具，叫 ${him2} 骑上来，`);
		} else {
			r.push(`叫${him2}骑上来，`);
		}
		r.push(`面对着你。${He2}做着，有些恐惧，当你伸手到${him2}背后，将${his2}的臀部尽量张开时，这种恐惧感更加强烈。当你将${him2}固定住后，你告诉${slave.slaveName}过来加入你。${slave.slaveName}走过来，抚摸${himself}的硬物。你挤压${rival.slaveName}的臀部，然后再次张开，迫使${his2}的肛门显得更加诱人。你阻止${rival.slaveName}徒劳的摩擦，并固定住${his2}的臀部，让${slave.slaveName}将${his}的阴茎插入${his2}的肛门。一旦${he}就位，你们两人便开始行动，可怜的${rival.slaveName}一边喘息一边皱眉，因为${he2}在两个洞里都粗暴地进行着。`);
		seX(V.PC, "penetrative", rival, "anal");
		seX(slave, "penetrative", rival, "anal");
	} else if (rival.anus > 0 && rival.vagina > 0 && slave.dick > 0 && hasAnyArms(slave)) {
		r.push(`你`);
		if (V.PC.dick === 0) {
			r.push(`穿上穿戴式假阳具，叫 ${him2} 骑上来，`);
		} else {
			r.push(`叫${him2}骑上来，`);
		}
		r.push(`面对着你。${He2} 有些忐忑地照做了，当你把手伸到 ${him2} 身后，把 ${his2} 的臀瓣尽可能掰开时，${He2} 的忐忑更甚。${him2} 被按住不动，你叫 ${slave.slaveName} 过来加入你们。${slave.slaveName} 走了过来，用力套弄着 ${himself}，不太明白你的意思，因为 ${his} 的鸡巴毫无用处。为了表明意思，你把两根手指插进 ${rival.slaveName} 的屁股，用手指操 ${his2} 的屁眼，直到 ${slave.slaveName} 接手。等 ${he} 就位后，你们俩便开始了，可怜的 ${rival.slaveName} 一边喘气一边皱眉，因为 ${he2} 在两个洞里都干得很粗暴。${slave.slaveName} 尽可能用上 ${he} 能用的手指，总是至少比 ${rival.slaveName} 想要的多一根。`);
		seX(V.PC, "penetrative", rival, "vaginal");
		seX(slave, "penetrative", rival, "anal");
	} else if (rival.anus > 0 && rival.vagina > 0) {
		r.push(`你`);
		if (V.PC.dick === 0) {
			r.push(`穿上穿戴式假阳具，叫 ${him2} 骑上来，`);
		} else {
			r.push(`叫${him2}骑上来，`);
		}
		r.push(`facing you. ${He2} 做了，带着几分忐忑，而当你伸手到后面时，这种忐忑更甚 ${him2} and spread ${his2} buttocks as wide as they'll go. With ${him2} pinned, you tell ${slave.slaveName} 过来加入你，并指向旁边架子上供奴隶使用的穿戴式假阳具。 ${slave.slaveName} hurries into it and comes over. You stop ${rival.slaveName}'s abortive humping and hold ${his2} hips in place while ${slave.slaveName} gets ${his} fake cock up ${his2} ass. Once ${he}'s set, off the two of you go, with poor ${rival.slaveName} gasping and grimacing as ${he2} 两个洞都被粗暴地干。 ${slave.slaveName} murmurs calumnies in ${rival.slaveName}'s ear, pinches ${his2} 乳头，并且总体上增添了超出被……双插的羞辱感。 ${his2} owner and ${his2} rival.`);
		seX(V.PC, "penetrative", rival, "vaginal");
		seX(slave, "penetrative", rival, "anal");
	} else {
		r.push(`对手属性的意外组合；去催 FC Dev 为这些奴隶写个场景吧。`);
	}
	App.Events.addParagraph(node, r);
	return node;
};
