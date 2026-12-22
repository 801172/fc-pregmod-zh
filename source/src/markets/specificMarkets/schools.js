/** build cost modifier array for schools; they're all supposed to behave basically the same way except TFS
 * @param {FC.SlaveSchoolName} school
 */
App.Markets.makeSchoolmodifiers = function(school) {
	const modifiers = [];
	if (V[school].schoolSale !== 0) {
		modifiers.push({factor: -0.5, reason: "奴隶学校促销"});
	} else if (V[school].schoolUpgrade !== 0) {
		modifiers.push({factor: -0.2, reason: "奴隶学校捐赠折扣"});
	}
	return modifiers;
};

App.Markets.GRI = function() {
	const el = new DocumentFragment();
	let r = [];
	r.push(`成长研究协会（GRI）本质上并不是一所奴隶学校，而是女性生长激素研发领域的世界领先者。它在自由之城运营研究中心，以规避传统的医学研究法规。GRI经营着数所奴隶学校，培养健康、未经改造的受试者用于试验。经过一年的实验性激素治疗后，她们会被出售。`);
	if (V.GRI.schoolUpgrade !== 0) {
		r.push(`您已捐赠`);
		if (V.GRI.schoolUpgrade === 1) {
			r.push(`一项关于先进治疗的研究；如今大多数受试者离开 GRI 时，活力都处于不自然的水平。`);
		} else {
			r.push(`a research focus on milk production; 受试者的乳房比以往任何时候都更大、乳汁更多。`);
		}
		if (V.PC.title === 0) {
			r.push(`作为主要捐赠者`);
		} else {
			r.push(`作为主要捐赠者`);
		}
		r.push(`作为该机构的一员，你还可享受它们的折扣。`);
	}
	App.UI.DOM.appendNewElement("p", el, r.join(" "), "scene-intro");

	App.UI.DOM.appendNewElement("p", el, `GRI 通过视频通话提供一名应届毕业生供检视。面试在该毕业生的裸露金属收容室中进行。令人不安的是，这里极像一只实验动物的笼舍，只是被放大到足以容纳一只人类体型的实验动物。`);
	const modifiers = App.Markets.makeSchoolmodifiers("GRI");
	el.append(
		App.Markets.purchaseFramework("GRI", {modifiers})
	);

	return el;
};

App.Markets.LDE = function() {
	const el = new DocumentFragment();
	let r = [];
	r.push(`L'École des Enculées是历史最悠久的奴隶学校网络之一，但由于其训练必须尽早开始，它直到现在才开始产出并为其投资者的投入带来回报。它旨在培养出比普通天生女性更加女性化的毕业生，尽管他们生来是男性。该校在激素女性化领域处于全球领先地位，这使它能够培养出比许多专注于天生女性的学校更曲线玲珑的奴隶。它还会在毕业生成年并被奴役后将其留校一年，以便能够合法地对他们进行密集的性调教，重点针对前列腺作为其剩余的主要性兴奋部位。`);
	if (V.LDE.schoolUpgrade !== 0) {
		r.push(`既然你已赋予`);
		if (V.LDE.schoolUpgrade === 1) {
			r.push(`通过定期用药，使其毕业生对遇到的第一个支配者产生极度迷恋，因此在这里购买的任何毕业生现在都会立刻爱上你。`);
		} else {
			r.push(`对其精确靶向激素疗法的研究，其毕业生如今尽管具有女性气质，却拥有颇为可观的男性器官。`);
		}
		r.push(`As a major ${(V.PC.title === 0) ? `benefactrix` : `benefactor`} of the institution, you also receive a discount on them.`);
	}

	App.UI.DOM.appendNewElement("p", el, r.join(" "), "scene-intro");

	App.UI.DOM.appendNewElement("p", el, `L'École des Enculées 通过视频通话提供一名应届毕业生供检视。面试在该校年龄最大的女生班级的宿舍中进行。荒谬的是，极具性意味的尖叫屡次打断通话，清楚地表明受访者近旁有人正同时承受着剧烈的肛部痛楚与肛部快感。`);
	const modifiers = App.Markets.makeSchoolmodifiers("LDE");
	el.append(
		App.Markets.purchaseFramework("LDE", {modifiers})
	);

	return el;
};

App.Markets.NUL = function() {
	const el = new DocumentFragment();
	let r = [];

	r.push(`新自由大学（Nueva Universidad de Libertad）是一所在自由之城运营的独特奴隶学校。其商业模式是提供尽可能接近无性的性奴隶。所有学生在很小的时候、青春期开始之前就被手术切除性器官。此后在整个教育过程中，他们还要接受大量整形手术改造，并配合稳定的激素阻断剂方案。最终结果是身体上完全中性化的奴隶。`);
	if (V.NUL.schoolUpgrade !== 0) {
		r.push(`您已资助学校开设高级培训课程，涵盖`);
		if (V.NUL.schoolUpgrade === 1) {
			r.push(`娱乐和交谈。`);
		} else {
			r.push(`各种性艺术。`);
		}
		r.push(`作为该机构的主要财政支持者，您还能在这些课程上获得折扣。`);
	}

	App.UI.DOM.appendNewElement("p", el, r.join(" "), "scene-intro");

	App.UI.DOM.appendNewElement("p", el, `Nueva Universidad de Libertad 通过视频通话提供一名应届毕业生供检视。面试在该毕业生的宿舍中进行。房间陈设简朴而实用，一尘不染。这大概是刻意为之，看起来就像是老科幻电影的布景。`);
	const modifiers = App.Markets.makeSchoolmodifiers("NUL");
	el.append(
		App.Markets.purchaseFramework("NUL", {modifiers})
	);

	return el;
};

App.Markets.SCP = function() {
	const el = new DocumentFragment();
	let r = [];
	r.push(`圣克拉弗预备学校是一所旧世界预科学校，被一所旧世界医学院收购，以应对自由之城对整形外科医生的需求。它作为一所标准奴隶学校运作，直到学生临近毕业。届时，他们会被配对给一位崭露头角的整形外科医生。学生必须接受密集、完美无瑕且当然成功的手术改造，才能使该医生获得自由之城顶级整形外科医生的认证。圣克拉弗的所有毕业生都会被改造至单一严格标准。与此同时，奴隶学校则可自由训练学生的服从性和性方面的顺应性。`);
	if (V.SCP.schoolUpgrade !== 0) {
		r.push(`您已捐赠`);
		if (V.SCP.schoolUpgrade === 1) {
			r.push(`彻底使用精神抑制剂，以彻底愚笨为代价可靠地产生完全忠诚。`);
		} else {
			r.push(`将该校的教学方式多元化，扩展到通用奴隶训练，培养出具备基本技能的毕业生。`);
		}
		r.push(`作为一位重要人物`);
		if (V.PC.title === 0) {
			r.push(`benefactrix`);
		} else {
			r.push(`benefactor`);
		}
		r.push(`作为该机构的一员，你还可享受它们的折扣。`);
	}

	App.UI.DOM.appendNewElement("p", el, r.join(" "), "scene-intro");

	App.UI.DOM.appendNewElement("p", el, `圣克莱弗预科学校通过视频通话提供一名应届毕业生供检查。面试在一间非常明显的医务室内进行，医疗补给机器人从玻璃墙外推过，护士们匆匆来去。
	`);
	const modifiers = App.Markets.makeSchoolmodifiers("SCP");
	el.append(
		App.Markets.purchaseFramework("SCP", {modifiers})
	);

	return el;
};

App.Markets.TCR = function() {
	const el = new DocumentFragment();
	let r = [];
	r.push(`The Cattle Ranch is a controversial slave school operating primarily out of Pastoralistic Free Cities. Its business model is to offer the ideal free range dairy cow; one whose tits and belly reach the floor when on all fours. All cattle come optimized for milking, with big breasts and gravid middles. Slave orphans have their heels clipped shortly after birth and are conditioned to believe they are actual livestock, resulting in a mindbreak-like state. Between their wide hips and big butts and their heavy, milky breasts, they are often popular breeding slaves. They rarely display their stock over video call, instead favoring a more hands-on approach. Buyers can visit their local shops to view grazing cattle available for sale. Alternatively, they can watch the calves frolic among their mothers or enjoy the sight of a breeding bull impregnating an empty womb. Cows are also specially trained to respond to spectators banging on the fence; 只要你为她们脱裤子，口交就在等着你！`);
	if (V.TCR.schoolUpgrade !== 0) {
		r.push(`您已捐赠`);
		if (V.TCR.schoolUpgrade === 1) {
			r.push(`一笔可观的信用点，用于让她们的种公牛可供出售。`);
		} else {
			r.push(`一笔可观的信用点，用于鼓励出售小母牛。`);
		}
		r.push(`As a major ${(V.PC.title === 0) ? `benefactrix` : `benefactor`} 作为该牧场的……，你还能在它们身上享受折扣。`);
	}
	App.UI.DOM.appendNewElement("p", el, r.join(" "), "scene-intro");

	r = [];
	r.push(`牧牛场展示精选的母牛供您观赏。只要不造成永久性伤害，您可以随意处置这些奴隶。`);
	if (isFertile(V.PC) && V.PC.preg !== -1) {
		r.push(`你不禁注意到，栅栏边排着不少公牛，正朝你嗅探。`);
	}
	App.UI.DOM.appendNewElement("p", el, r.join(" "));
	const modifiers = App.Markets.makeSchoolmodifiers("TCR");
	el.append(
		App.Markets.purchaseFramework("TCR", {modifiers, sTitleSingular: "cow", sTitlePlural: "cattle"})
	);

	return el;
};

App.Markets.TGA = function() {
	const el = new DocumentFragment();
	let r = [];
	r.push(`体操学院是一所非常不寻常的奴隶学校。它处于自由之城不断演变的性别角色与奴隶角色的奇特交汇点。其毕业生全部为男性出生，未经手术或激素改造，但被彻底灌输自由之城的性别角色观念，以接受自己在这迅速变化的新世界中的位置。由于体操学院的毕业生比任何竞争对手都更具增肌、健身和阳刚能力，它还训练追求运动上的完美，以进一步区别他们。这种训练依赖传统的体罚方法。`);
	if (V.TGA.schoolUpgrade !== 0) {
		r.push(`既然你已赋予`);
		if (V.TGA.schoolUpgrade === 1) {
			r.push(`体操学院采用了先进的训练方法，其毕业生如今狂热忠诚。`);
		} else {
			r.push(`体操学院设有战斗训练中心，其毕业生如今是致命的战士。`);
		}
		r.push(`作为一位重要人物`);
		if (V.PC.title === 0) {
			r.push(`benefactrix`);
		} else {
			r.push(`benefactor`);
		}
		r.push(`作为该机构的一员，你还可享受它们的折扣。`);
	}

	App.UI.DOM.appendNewElement("p", el, r.join(" "), "scene-intro");

	App.UI.DOM.appendNewElement("p", el, `体操学院通过视频通话提供一名应届毕业生供检视。面试在一间办公室中进行，从这里可以俯瞰一间宽敞的训练室，其中大量赤裸而健壮的年轻身躯正在执行严苛的训练课程。`);
	const modifiers = App.Markets.makeSchoolmodifiers("TGA");
	el.append(
		App.Markets.purchaseFramework("TGA", {modifiers})
	);

	return el;
};

App.Markets.HA = function() {
	const el = new DocumentFragment();
	let r = [];
	r.push(`希波吕忒学院是自由之城最著名的奴隶保镖学校之一。其商业模式是提供极高质量、训练有素的女孩。她们著名的亚马逊女仆是世界上最好的战士之一，常可在最富有的公民身边见到。`);
	if (V.HA.schoolUpgrade === 1) {
		r.push(`多亏您的慷慨捐赠，该校最近得以加强其教育项目。他们的奴隶现在是市场上训练最有素的一批。`);
	} else if (V.HA.schoolUpgrade === 2) {
		r.push(`多亏您的慷慨捐赠，该校最近得以改进其药物强化项目。他们的奴隶现在是市场上体格最出众的样本之一。`);
	} else if (V.HA.schoolUpgrade === 3) {
		r.push(`最近，按照你的建议，学校将重点转向了更符合强壮肥胖理想的方向。他们的奴隶体格出众，却仍保持着柔软而女性化的特质。`);
	}
	if (V.HA.schoolUpgrade !== 0) {
		r.push(`作为该机构的主要财政支持者，您还能在这些课程上获得折扣。`);
	}

	App.UI.DOM.appendNewElement("p", el, r.join(" "), "scene-intro");

	App.UI.DOM.appendNewElement("p", el, `希波吕忒学院提供一名应届毕业生供检视。面试在该校众多训练区之一进行，候选人的体魄可以在此得到充分的展示。`);
	const modifiers = App.Markets.makeSchoolmodifiers("HA");
	el.append(
		App.Markets.purchaseFramework("HA", {modifiers})
	);

	return el;
};

App.Markets.TSS = function() {
	const el = new DocumentFragment();
	let r = [];
	r.push(`奴隶女孩学校是自由城市中最新运营的奴隶学校。其商业模式是提供比竞争对手更简单、更廉价的商品。所有奴隶女孩学校的毕业生都是未经手术改造的天然女性。他们的训练强调消除任何严重的心理畸形。她们一成年便立即被奴役并出售，并以完全处女的形象进行营销。`);
	if (V.TSS.schoolUpgrade !== 0) {
		r.push(`您已捐赠`);
		if (V.TSS.schoolUpgrade === 1) {
			r.push(`奴隶女孩学校的一个另类学院，专注于将优质熟女货源重新训练为成熟奴隶女孩。`);
		} else {
			r.push(`对这所简陋学校教育方式的改进，能教授良好的基础技能，同时不会损失太多效率。`);
		}
		r.push(`作为一位重要人物`);
		if (V.PC.title === 0) {
			r.push(`benefactrix`);
		} else {
			r.push(`benefactor`);
		}
		r.push(`作为该机构的一员，你还可享受它们的折扣。`);
	}

	App.UI.DOM.appendNewElement("p", el, r.join(" "), "scene-intro");

	App.UI.DOM.appendNewElement("p", el, `女奴学校通过视频通话提供一名应届毕业生供检视。面试在一名教职员的办公室中进行。荒谬的是，这里与任何传统高等院校的办公室几乎毫无区别。唯一的破绽是桌上摆满的性玩具和墙上的色情图片。`);
	const modifiers = App.Markets.makeSchoolmodifiers("TSS");
	el.append(
		App.Markets.purchaseFramework("TSS", {modifiers})
	);

	return el;
};

App.Markets.TUO = function() {
	const el = new DocumentFragment();
	let r = [];
	r.push(`The Utopian Orphanage is where all slaves dream of being raised. Its business model is to offer intelligent, well educated girls just past ${V.fertilityAge > V.minimumSlaveAge ? "puberty" : "their majority"}. 女孩们受到极好的待遇，并且没有性 ${(V.TUO.schoolUpgrade !== 2) ? "education or " : ""}experience.`);
	if (V.TUO.schoolUpgrade !== 0) {
		r.push(`您已捐赠`);
		if (V.TUO.schoolUpgrade === 1) {
			r.push(`学校实行更严格的录取程序，这意味着只有最优秀的孩子才能被录取。`);
		} else {
			r.push(`带有性教育材料的学校；女孩们现在对性有了更好的理解。`);
		}
		r.push(`As a major ${(V.PC.title === 0) ? `benefactrix` : `benefactor`} of the institution, you also receive a discount on them.`);
	}

	App.UI.DOM.appendNewElement("p", el, r.join(" "), "scene-intro");

	App.UI.DOM.appendNewElement("p", el, `乌托邦孤儿院提供一名应届毕业生供检视。面试在女孩的私人房间中进行，她在此展示自己的学识与才智。`);
	const modifiers = App.Markets.makeSchoolmodifiers("TUO");
	el.append(
		App.Markets.purchaseFramework("TUO", {modifiers})
	);

	return el;
};
