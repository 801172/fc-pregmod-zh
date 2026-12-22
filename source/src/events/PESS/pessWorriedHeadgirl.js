App.Events.pessWorriedHeadgirl = class pessWorriedHeadgirl extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.week > 20,
			() => !!S.HeadGirl,
			() => S.HeadGirl.devotion > 95,
			() => S.HeadGirl.trust > 95,
			() => S.HeadGirl.intelligence + S.HeadGirl.intelligenceImplant > 50
		];
	}

	execute(node) {
		const {
			He, His,
			he, his, him, himself, girl, woman, hers
		} = getPronouns(S.HeadGirl);
		const {title:Master} = getEnunciation(S.HeadGirl);

		App.Events.drawEventArt(node, S.HeadGirl);

		App.Events.addParagraph(node, [
			`你的女班长`,
			App.UI.DOM.slaveDescriptionDialog(S.HeadGirl),
			`${He}在一天结束时前来与你例行会面，却发现你的办公室空无一人。你正赤裸着身体站在阳台上，从弧伞都市最高层那惊人的高度眺望夜色，双腿悬空，脚趾微微蜷缩，仿佛在感受着高空的寒风拂过脚底。${He}走到外面来找你，察觉到你赤裸的身躯和出神的神态，便顺着你的目光望去。在远处、几乎快到地平线的位置，正上演着一场光影秀，光束如蛇般扭曲，映照着你湿滑的肌肤，仿佛在诱惑着你。在更和平的年代，它或许会被误认为烟花，但事实并非如此，那是一场令人战栗的视觉盛宴，如同无数双眼睛在黑暗中凝视着你，令你无法移开目光。`
		]);
		App.Events.addParagraph(node, [
			`当你们两人站在那里观望时，一串串红灯开始向天空划出线条。从它们笨拙的射击弧线来看，这些炮是手动瞄准的，而且毫无效果。它们的目标来了又去，在这个距离上既看不见也听不见，唯一能证明其经过的，是目标区域闪过的一道亮光，随后是一声低沉的闷响，过了很久才传到你们这里。这场骚动发生在你所属穹顶城市所在的自由城市之外，无需太担心：这不过是你那安全与保障之岛外越来越常见的一类小争端。`
		]);
		let r = [];
		r.push(`你注意到身边有一丝暖意。${S.HeadGirl.slaveName}稍微靠近了你一些，在你瞥向${him}时颤抖了一下。${He}交叉起${his}双臂`);
		if (S.HeadGirl.boobs > 3000) {
			r.push(`在 ${his} 巨大的胸部下，稍微抬起一点，让 ${he} 将 ${his} 的手臂依偎进她们在 ${his} 腹部形成的温暖洞穴中。`);
		} else if (S.HeadGirl.boobs > 1000) {
			r.push(`在 ${his} 的大乳房上方，将它们稍微压平贴在 ${his} 的胸部上，而 ${he} 拥抱着 ${himself}。`);
		} else if (S.HeadGirl.boobs > 400) {
			r.push(`越过 ${his} 的胸部，将它们按在 ${his} 的胸膛上，如同 ${he} 拥抱 ${himself}。`);
		} else {
			r.push(`护在${his}的胸前，抱着${his}自己的肩膀，微微前后摇晃。`);
		}
		r.push(
			Spoken(S.HeadGirl, `外面情况很糟，对吧，${Master}。`),
			`这其实不是一个问题，但你还是点了点头。`,
			Spoken(S.HeadGirl, `"我很高兴能在这里和你在一起，"`),
			`${he} continues,`,
			Spoken(S.HeadGirl, `"而且即使我不爱你，我也会如此。"`),
			`${He} 更紧地依偎向你，`
		);
		if (S.HeadGirl.height >= 185) {
			r.push(`较高的`);
			if (S.HeadGirl.physicalAge > 30) {
				r.push(`${woman}'s`);
			} else {
				r.push(`${girl}'s`);
			}
			r.push(`肩膀擦过你的肩膀。`);
		} else if (S.HeadGirl.hips > 1) {
			r.push(`${his} 宽阔的母性胯部擦过你的大腿。`);
		} else {
			r.push(`较矮的`);
			if (S.HeadGirl.physicalAge > 30) {
				r.push(`${woman}`);
			} else {
				r.push(`${girl}`);
			}
			r.push(`恰好贴在你的身侧。`);
		}
		r.push(Spoken(S.HeadGirl, `"${Master}，我不知道其他奴隶是否知道他们能在这里安全地生活有多幸运。"`));
		App.Events.addParagraph(node, r);


		App.Events.addResponses(node, [
			new App.Events.Result(`相信${him}会告诉他们`, trust),
			new App.Events.Result(`${He} 更重要`, important)
		]);

		function trust() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你告诉${him}，你确信${he}会通知他们的，因为${he}了解情况，也和他们所有人很熟。${His}`);
			if (S.HeadGirl.visualAge > 35) {
				r.push(`mature`);
			} else if (S.HeadGirl.face > 40) {
				r.push(`lovely`);
			} else {
				r.push(`attentive`);
			}
			r.push(`脸抽动`);
			if (S.HeadGirl.height >= 185) {
				r.push(`over`);
			} else {
				r.push(`up`);
			}
			r.push(`看向你，<span class="devotion inc">${his} ${App.Desc.eyesColor(S.HeadGirl)} 因这句赞美而闪闪发光。</span> “谢谢，${Master}，”${he} 低声说道。地平线上又闪过一道亮光，随后是一连串较小的闪光，以及随着二次爆炸接连发生并引发火灾而出现的低微、缓缓增强的光晕。${S.HeadGirl.slaveName} 似乎深受触动，${his} 的眼中泛起些许湿意，但 ${he} 在明显看出你打算再观看一阵子、并不打算立刻与 ${him} 做爱时，便转过身去，回到 ${his} 的职责中。${He} 尽 ${his} 所能，把新的现实传达给你那些足够顺从、能够理解真相的奴隶：尽管他们是奴隶，<span class="trust inc">在奴役之中也能找到安全。</span>`);
			for (const slave of getSlaves().values()) {
				if (slave.devotion > 20) {
					slave.trust += 1;
				}
			}
			S.HeadGirl.devotion += 4;
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function important() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你挪动身子站到 ${him} 身后，你的`);
			if (V.PC.boobs >= 300) {
				r.push(`breasts`);
				if (V.PC.boobsImplant > 0) {
					r.push(`firm`);
				} else {
					r.push(`soft`);
				}
				r.push(`并且性感`);
			} else {
				r.push(`胸膛坚硬而富有男子气概`);
			}
			r.push(`但对${his}并不执着于性意味`);
			if (S.HeadGirl.muscles > 30) {
				r.push(`muscular`);
			} else if (S.HeadGirl.weight > 10) {
				r.push(`soft`);
			} else {
				r.push(`warm`);
			}
			r.push(`背部。你双臂环住${him}，覆在${his}自己的手臂上，你的每一只`);
			if (V.PC.title === 1) {
				r.push(`strong`);
			} else {
				r.push(`feminine`);
			}
			r.push(`双手找到并紧握住${hers}的一只手。`);
			if (S.HeadGirl.boobs > 3000) {
				r.push(`${His}惊人的乳房沉重地压在你的双臂上方。`);
			}
			r.push(`${He}非常了解你，将${his}的躯干微微左右轻摆，往你身边又偎近了一点，让你知道${he}很舒适、随时都可以，既不强求也不粘人。你轻声开口，声音令人安心`);
			if (V.PC.boobs === 0) {
				r.push(`rumble`);
			} else {
				r.push(`hum`);
			}
			r.push(`${he}贴着${his}的后背${canHear(S.HeadGirl) ? " as well as hears" : ""}。你让${him}知道，${he}在你这里有一个位置，${he}也永远都会有。你让${him}知道，你也同样担心，也不知道未来会带来什么。但你确实知道，在${he}面对这一切时，你会陪在${he}身边。那美丽的……一阵无声的颤抖`);
			if (S.HeadGirl.physicalAge > 30) {
				r.push(`${woman}`);
			} else {
				r.push(`${girl}`);
			}
			r.push(
				`你怀里的触感是你唯一的线索：在${he}低语时，<span class="mediumaquamarine">${he}在微微哭泣</span>，`,
				Spoken(S.HeadGirl, `"谢谢你，${Master}。我会尽力的。"`)
			);
			S.HeadGirl.trust += 5;
			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
