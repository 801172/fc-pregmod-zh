App.Events.assistantBody = class assistantBody extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => false // TODO: finish this event, I guess?
		];
	}

	execute(node) {
		const {
			HeA,
			heA, hisA, himA, himselfA
		} = getPronouns(assistant.pronouns().main).appendSuffix("一个");
		let r = [];
		App.Events.drawEventArt(node, "assistant");

		V.assistant.bodyDesire = 1;

		r.push(`你的私人助理适应${hisA}大幅提升的算力已经有一段时间了。最明显的是，${heA}似乎正在发展${hisA}自己独特的个性。所以当${hisA}`);
		switch (V.assistant.appearance) {
			case "monstergirl":
				r.push(`monstrous appearance`);
				break;
			case "shemale":
				r.push(`bimboish appearance`);
				break;
			case "amazon":
				r.push(`muscular appearance`);
				break;
			case "businesswoman":
				r.push(`professional appearance`);
				break;
			case "fairy":
			case "pregnant fairy":
				r.push(`tiny appearance`);
				break;
			case "goddess":
				r.push(`gravid appearance`);
				break;
			case "hypergoddess":
				r.push(`massive appearance`);
				break;
			case "loli":
				r.push(`thin appearance`);
				break;
			case "preggololi":
				r.push(`gravid appearance`);
				break;
			case "angel":
				r.push(`angelic appearance`);
				break;
			case "cherub":
				r.push(`fluttering appearance`);
				break;
			case "incubus":
				r.push(`hung appearance`);
				break;
			case "succubus":
				r.push(`sultry appearance`);
				break;
			case "imp":
				r.push(`mischievous appearance`);
				break;
			case "witch":
				r.push(`hatted appearance`);
				break;
			case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
				r.push(`pulsating appearance`);
				break;
			case "schoolgirl":
				r.push(`studently appearance`);
		}
		r.push(`再次出现在你的桌上，有消息要告诉你，你一点也不惊讶。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`${V.assistant.name}的头像似乎对某件事极其兴奋。不管${heA}有没有在注意，${heA}喊道：“${properTitle()}，我能拥有自己的身体吗？我知道你能在身体之间交换奴隶，而且根据这份报告，如果你把这个接收器插入一个奴隶的头骨，我就能控制那具身体，连感官和一切都有！”`);
		switch (V.assistant.appearance) {
			case "monstergirl":
				r.push(`${HeA} 蹦上蹦下，抓着一份报告的虚拟打印件，${hisA} 的触手兴奋地扭动着。`);
				break;
			case "shemale":
				r.push(`${HeA} 跳上跳下，手里紧握着一份虚拟的报告打印件，${hisA} 的阴茎摇晃着射出预精，四处飞溅，胸部也剧烈地晃动着。`);
				break;
			case "amazon":
				r.push(`${HeA} 抱着报告的虚拟打印件蹦蹦跳跳，考虑到${hisA}的身高和肌肉发达程度，这景象非常可爱。`);
				break;
			case "businesswoman":
				r.push(`${HeA} 抱着报告的虚拟打印件蹦蹦跳跳，考虑到${hisA}一贯严肃的神态，这景象非常可爱。`);
				break;
			case "fairy":
				r.push(`${HeA} 兴奋地绕圈飞行，抓着一份比 ${himselfA} 大得多的报告虚拟打印件。`);
				break;
			case "pregnant fairy":
				r.push(`${HeA}抓着一份报告的虚拟打印件飞到你面前，兴奋地扭来扭去。`);
				break;
			case "goddess":
				r.push(`${HeA}跳上跳下，手里紧握着一份虚拟的报告打印件，${hisA}巨大的乳房四处喷洒牛奶，引发${hisA}许多孩子的一阵踢打。`);
				break;
			case "hypergoddess":
				r.push(`${HeA}抱着一份报告的虚拟打印件，挣扎着上下蹦跳。只跳了一下，${heA}就被阵痛拽倒在地，生下一群过度兴奋的婴儿。`);
				break;
			case "loli":
				r.push(`${HeA}兴奋地蹦上蹦下，手里紧抓着一份报告的虚拟打印件；${heA}似乎没兴趣阻止。`);
				break;
			case "preggololi":
				r.push(`${HeA}兴奋地蹦上蹦下，紧抓着一份报告的虚拟打印件；直到${hisA}的孩子开始踢蹬抗议，${heA}才停下来。`);
				break;
			case "angel":
				r.push(`${HeA} 抱着报告的虚拟打印件蹦蹦跳跳，考虑到${heA}能飞行，这景象不同寻常。`);
				break;
			case "cherub":
				r.push(`${HeA} 攥着一份虚拟打印的报告来回飘动，时不时绕个圈或翻滚一下。`);
				break;
			case "incubus":
				r.push(`${HeA} 兴奋地上下蹦跳，紧紧抓着一份报告的虚拟打印件，${hisA} 的勃起拍打着 ${hisA} 的胸膛，直到 ${heA} 兴奋得难以自持，${heA} 直接把它喷到了 ${hisA} 自己的脸上。`);
				break;
			case "succubus":
				r.push(`${HeA} 兴奋地抱着报告的虚拟打印件蹦蹦跳跳；${hisA}诱人的身体今天格外迷人。`);
				break;
			case "imp":
				r.push(`${HeA} 来回扑腾着，紧抓着一份报告的虚拟打印件，偶尔翻个圈或打个滚。`);
				break;
			case "witch":
				r.push(`${HeA} 兴奋地上下蹦跳，手里紧紧攥着一份报告的虚拟打印件; until ${heA} trips on the hem of ${hisA} robes, falling onto ${hisA} butt and fully revealing ${hisA} naked pussy.`);
				break;
			case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
				r.push(`${HeA} 正尽 ${hisA} 最大努力让自己看起来像真正的人类，甚至因此不再关注你。`);
				break;
			case "schoolgirl":
				r.push(`${HeA} 兴奋地上下蹦跳，手里紧紧攥着一份报告的虚拟打印件; ${hisA} breasts jiggling delightfully in ${hisA} blouse and ${hisA} 每次落下时裙摆都会掀起，露出 ${hisA} panties.`);
		}
		r.push(`"对不起，对不起。那我可以……？"`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`你仔细查看报告中的细节。这需要对${hisA}系统进行又一次相当大规模且昂贵的升级，还需要一具身体来承载${himA}以及接收器植入体。看起来${heA}不会失去任何功能，不过你不确定${heA}有了身体会做什么；弄清楚这一点或许会很有趣。`);

		App.Events.addParagraph(node, r);

		const responses = [
			new App.Events.Result(`I'll look into it.`, yes),
			new App.Events.Result(`你在僭越自己的身份。`, no),
		];

		App.Events.addResponses(node, responses);

		return node;

		function yes() {
			const el = new DocumentFragment();
			const r = [];
			r.push(`"我等不及了！这一定会特别好玩！`);
			switch (V.assistant.fsAppearance) {
				case "paternalist":
					r.push(`我希望我的新身体快乐又健康！"`);
					break;
				case "repopulation focus":
					r.push(`我的新身体可以非常容易受孕吗？"`);
					break;
				case "eugenics":
					r.push(`我的新身体可以非常漂亮吗？"`);
					break;
				case "gender radicalist":
					r.push(`我的新身体可以是一个性别模糊的男女孩吗？"`);
					break;
				case "gender fundamentalist":
					r.push(`我的新身体能变得女性化又可爱吗？"`);
					break;
				case "degradationist":
					r.push(`我的新身体能保持完美洁净吗？我想让你玷污它！"`);
					break;
				case "body purist":
					r.push(`我的新身体可以是纯洁的吗？"`);
					break;
				case "transformation fetishist":
					r.push(`我的新身体可以平坦一些、不植入东西吗？我想让你用你能找到的最大的植入物把我填满！"`);
					break;
				case "youth preferentialist":
					r.push(`我的新身体可以刚好达到合法年龄吗？"`);
					break;
				case "maturity preferentialist":
					r.push(`我的新身体能否被体验且阅历丰富？"`);
					break;
				case "slimness enthusiast":
					r.push(`我的新身体可以像超级模特一样苗条吗？"`);
					break;
				case "asset expansionist":
					r.push(`我的新身体能有比头还大的乳房和能吞下椅子的屁股吗？"`);
					break;
				case "pastoralist":
					r.push(`我的新身体可以产奶吗？"`);
					break;
				case "physical idealist":
					r.push(`我的新身体能变得瘦骨嶙峋吗？我想感受锻炼肌肉的灼烧感！"`);
					break;
				case "hedonistic decadence":
					r.push(`我的新身体可以很苗条吗？我想让你看着我长胖！"`);
					break;
				case "petite admiration":
					r.push(`我的新身体可以变矮吗？"`);
					break;
				case "statuesque glorification":
					r.push(`我的新身体可以变高吗？`);
					break;
				case "chattel religionist":
					r.push(`我的新身体可以是处女吗？我想让生态城把我变成女祭司！"`);
					break;
				case "roman revivalist":
					r.push(`我的新身体可以是罗马风格的吗？"`);
					break;
				case "neoimperialist":
					r.push(`我的新身体能是帝国式的吗？我想成为你的新帝国的一部分！"`);
					break;
				case "aztec revivalist":
					r.push(`我的新身体可以是阿兹特克风格的吗？"`);
					break;
				case "egyptian revivalist":
					r.push(`我的新身体可以是埃及风格的吗？"`);
					break;
				case "edo revivalist":
					r.push(`我的新身体可以是日本风格的吗？"`);
					break;
				case "arabian revivalist":
					r.push(`我的新身体可以是阿拉伯风格的吗？"`);
					break;
				case "chinese revivalist":
					r.push(`我的新身体可以是中国风格的吗？"`);
					break;
				case "antebellum revivalist":
					r.push(`我的新身体能是南方人吗？我想成为一个战前 ${heA !== 'he' ? `belle` : `beau`}!`);
					break;
				default:
					r.push(`我的新身体能满足你最深的欲望吗？"`);
			}
			r.push(`${HeA} 热情地说。`);
			if (FutureSocieties.isActive('FSSupremacist')) {
				r.push(`“哦，我也能成为${V.arcologies[0].FSSupremacistRace}吗？我觉得有了合适的身体，我能为你做更多事。”`);
			} else if (FutureSocieties.isActive('FSSubjugationist')) {
				r.push(`"哦，我也可以不再是${V.arcologies[0].FSSubjugationistRace}吗？我觉得有了合适的身体，我能为你做更多事。"`);
			}
			App.Events.addParagraph(el, r);
			return el;
		}

		function no() {
			return App.UI.DOM.makeElement("span", `${HeA} 失望地低下 ${hisA} 的头。“对不起，${properTitle()}，我说得太过分了，但如果你改变主意，我已经把信息归档在我的设置里了。”`);
		}
	}
};
