App.Events.REResistantMotherDaughter = class REResistantMotherDaughter extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.seeIncest === 1
		];
	}

	actorPrerequisites() {
		return [
			[
				(s) => s.daughters > 0,
				(s) => s.devotion > 50,
				(s) => s.anus !== 0,
				canWalk,
			],
			[
				s => s.mother === this.actors[0],
				(s) => s.devotion < 10,
				(s) => s.anus !== 0,
				canWalk
			]
		];
	}

	execute(node) {
		let r = [];
		const mommy = getSlave(this.actors[0]);
		const daughter = getSlave(this.actors[1]);
		const {
			he, him, his, mother
		} = getPronouns(mommy);

		const {
			his2, daughter2
		} = getPronouns(daughter).appendSuffix("2");

		App.Events.drawEventArt(node, [mommy, daughter], "no clothing");

		r.push(`${mommy.slaveName}和${his}${daughter2}都难以适应你成为主人，他们那软弱的服从性在你面前无所遁形。虽然他们最近没有做出什么特别严重的错误，但那些琐碎的、令人作呕的违规行为已经累积到了必须予以惩罚的地步——否则就是对你权威的公然蔑视。命运似乎刻意安排，他们一个接一个地出现在你面前，仿佛在等待你施以惩戒。他们那颤抖的身躯、湿漉漉的阴毛、颤抖的双腿，都在无声地诉说着他们的恐惧与屈辱。`);
		if (canSee(mommy) && canSee(daughter)) {
			r.push(`经常在裸体时互相看到`);
		} else {
			r.push(`经常在彼此周围赤裸着`);
		}
		r.push(`在顶层公寓里，当涉及裸体时，两人似乎都不太自在。当你完成对${mommy.slaveName}的检查时，${his} ${daughter2}即使试图模仿顺从奴隶的姿势和外表，也仍不安地扭动着。你想到，当前的情况提供了一个机会，可以对这个抗拒的${mother}-${daughter2}组合做<i>点什么</i>。`);
		App.Events.addParagraph(node, r);

		const choices = [];
		choices.push(new App.Events.Result(`花一晚上温柔地让她们适应你的所有权`, gently));
		choices.push(new App.Events.Result(`拿 ${mother} 杀鸡儆猴`, exampleMommy));
		App.Events.addResponses(node, choices);

		function gently() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`虽然两人都没有激烈抗议你让他们俩都上床的决定，但两人之间交换着偷偷的不安眼神。由于他们已经赤身裸体，他们在你面前爬上你的床，不情愿地面对面跪下，两人之间留出足够的空间给你${(canSee(mommy) && canSee(daughter)) ? " 以及让他们移开视线，以免看到对方的裸体" : ""}。他们显然以为你会先使用他们中的一个，所以当你仍站在床边，并建议${mommy.slaveName}玩${his} ${daughter2}时，他们相当吃惊。${daughter.slaveName}笨拙地挣扎了一下，当${his2} ${mother}的`);
			if (hasBothArms(mommy)) {
				r.push(`双手游走`);
			} else if (hasAnyArms(mommy)) {
				r.push(`手游走`);
			}
			r.push(`面对${his2}的身体，但在亲密触碰下并未退缩。过了一段时间，你指示${daughter.slaveName}去取悦${his2}的${mother}，但仍拒绝加入在你床单上展开的乱伦结合。你把前戏延长了数小时，使${mother}和${daughter2}都赤裸兴奋到开始毫无顾忌地相互摩擦。两人都极度渴望释放，因此当你最终决定加入他们时，他们没有反对，反而急切地挪动身体，把你纳入他们的交合。起初是${daughter.slaveName}笨拙地跪着一动不动，而${his2} ${mother}吮吸着${his2}的乳头，最终以${daughter.slaveName}`);
			if (hasAllLimbs(daughter)) {
				r.push(`四肢着地`);
			} else {
				r.push(`弯下腰`);
			}
			r.push(`被你所操，同时用口交取悦${mommy.slaveName}。你望向${mommy.slaveName}，${he}呻吟着，挑逗地舔了舔${his}的嘴唇回应你，同时${daughter.slaveName}对着${his}的肉洞呻吟。`);
			r.push(`<span class="trust inc">他们俩都变得更信任你了。</span>`);

			mommy.trust += 4;
			daughter.trust += 4;
			seX(mommy, "oral", daughter, "oral");

			if (canDoAnal(mommy)) {
				actX(mommy, "anal");
			} else if (canDoVaginal(mommy)) {
				actX(mommy, "vaginal");
			}

			if (canDoAnal(daughter)) {
				actX(daughter, "anal");
			} else if (canDoVaginal(daughter)) {
				actX(daughter, "vaginal");
			}

			App.Events.addParagraph(frag, r);
			return frag;
		}

		function exampleMommy() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你向他们下达了简单得令人胆寒的命令：你要肛奸${mommy.slaveName}，而如果${his} ${daughter2}表现出哪怕最象征性的反抗，你就会惩罚${mommy.slaveName}。他们惊呆了，但你抓住${mommy.slaveName}的手臂${(V.PC.dick === 0) ? ", donning a strap-on" : ""}，把${him}推倒在你的书桌上，让他们从震惊中回过神来。${daughter.slaveName}明显畏缩了一下，因为你一次粗暴地插进了${his2} ${mother}的屁股，为此你用一连串狠辣的巴掌把${his2} ${mother}的臀瓣打得通红。${mommy.slaveName}默默抽泣着，偶尔因疼痛呜咽一声，承受着粗暴的肛交抽插，但${his} ${daughter2}实在不忍`);
			if (canSee(daughter)) {
				r.push(`see`);
			} else if (canHear(daughter)) {
				r.push(`hear`);
			} else {
				r.push(`have`);
			}
			r.push(`${mommy.slaveName}在如此的压迫下，打破了${his2}短暂的沉默，恳求宽恕。当你离开${mommy.slaveName}时，${daughter.slaveName}松了口气，但当你回来，手持鞭子准备骑上${his2} ${mother}时，${his2}的表情很快变成了恐惧和厌恶。`);
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`当你终于结束对${mommy.slaveName}毫无怜悯的肛奸时，${his}的身体已布满淤青、伤痕和手印。这证明了${daughter.slaveName}无法保持${his2}沉默，即便你那样粗暴地对待${his2} ${mother}。你一言不发地离开办公室去处理其他事务，而身后的${daughter.slaveName}凝视着`);
			if (canSee(daughter)) {
				r.push(`forlornly`);
			} else {
				r.push(`blindly`);
			}
			r.push(`看着你把 ${his2} ${mother} 弄成了这副语无伦次的烂摊子。你对 ${his2} ${mother} 的严厉惩罚促使 ${daughter.slaveName} 去 <span class="trust dec">畏惧你。</span> ${mommy.slaveName} 已被操得 <span class="devotion inc">屈服</span>，但你野蛮的对待让 ${him} 去 <span class="flaw gain">憎恨肛交。</span>`);

			daughter.trust -= 10;
			mommy.devotion += 4;

			seX(mommy, "anal", V.PC, "penetrative");
			mommy.sexualFlaw = "hates anal";

			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
