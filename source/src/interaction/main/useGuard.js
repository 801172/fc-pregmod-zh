// cSpell:ignore contractrix

/**
 * @param {FC.SlaveState} slave
 * @returns {string}
 */
App.Interact.guardPose = function(slave) {
	"use strict";
	const {
		he, him, his, boy, woman,
		He, His
	} = getPronouns(slave);

	let r = `${slave.slaveName} 正站在你的左肩后方，保护你的人身安全。`;
	switch (slave.clothes) {
		case "attractive lingerie":
			r += `${His}蕾丝内衣与${his}致命的武器形成对比。`;
			break;
		case "a succubus outfit":
			r += `${His} 魅魔装束和惹眼的武器让 ${him} 看起来像是夸张图画小说里的角色。`;
			break;
		case "uncomfortable straps":
			r += `${His} 不适的绑带让 ${him} 看起来像古典奴隶战士。`;
			break;
		case "shibari ropes":
			r += `${His} 绳缚绳索让${him}看起来像个疯狂的奴隶斗士。`;
			break;
		case "restrictive latex":
		case "a latex catsuit":
			r += `${His}的全套乳胶衣让${him}呈现出美丽却令人生畏的外表。`;
			break;
		case "a nice nurse outfit":
			r += `${His} 的实用护士服让 ${his} 的武器看起来像致命的外科器械。`;
			break;
		case "a military uniform":
		case "a schutzstaffel uniform":
		case "a red army uniform":
		case "a confederate army uniform":
			r += `${His}的军装最适合仪仗队。`;
			break;
		case "a slutty schutzstaffel uniform":
			r += `${His} 军装最配仪仗队和你的私人妓女。`;
			break;
		case "a long qipao":
			r += `${His} 优雅的旗袍让${him}看起来没有${he}实际上那么致命。`;
			break;
		case "battlearmor":
			r += `${His}的战斗护甲意味着${he}随时准备战斗。`;
			break;
		case "Imperial Plate":
			r += `${His}沉重的帝国装甲让${him}看起来像一辆行走的坦克，动态装甲板随着${he}移动而相互错动。`;
			break;
		case "a mounty outfit":
			r += `${His} 的骑警制服只会增强 ${his} 作为你私人保镖的威严。`;
			break;
		case "a police uniform":
			r += `${His} 的警察制服只会增强 ${his} 作为你私人保镖的威严。`;
			break;
		case "a gothic lolita dress":
			r += `${His} 优雅的连衣裙让${him}看起来没有${he}实际上那么致命。`;
			break;
		case "a dirndl":
			r += `${His} 紧身连衣裙让 ${him} 能将各种实用的武器藏在 ${his} 光裸的大腿旁。`;
			break;
		case "lederhosen":
			r += `${His}的武器用肩带挂在${his}的皮短裤上。`;
			break;
		case "a biyelgee costume":
			r += `${His}的贝勒格服装让${him}看上去像个运动健将，随时准备在徒手格斗中保护你。`;
			break;
		case "a mini dress":
			r += `${His} 暴露的迷你裙和优雅的武器让 ${him} 看起来性感却又致命。`;
			break;
		case "a monokini":
			r += `${His} 的连体泳衣毫不掩饰的外表与 ${his} 致命的武器形成颇具趣味的反差。`;
			break;
		case "an apron":
			r += `${He}的裸体，除了围裙和用于携带${his}众多武器的枪套。`;
			break;
		case "overalls":
		case "overalls and flannel":
			r += `${His}的工装裤和武器装备让${him}看起来像是${he}随时准备射杀几只害兽。`;
			break;
		case "a cybersuit":
			r += `${His} 赛博战衣让 ${him} 看起来利落、性感而致命。完美的蛇蝎美人。`;
			break;
		case "clubslut netting":
			r += `${His}的俱乐部网状物卖淫般的外观与${his}致命武器形成有趣的冲突。`;
			break;
		case "a string bikini":
			r += `${His} 系带比基尼的挑逗外观与 ${his} 致命武器形成有趣的冲突。`;
			break;
		case "a nipple bikini":
			r += `${His} 胸部比基尼的性感外观与 ${his} 致命武器形成了有趣的冲突。`;
			break;
		case "a scalemail bikini":
			r += `${His} 鳞甲比基尼的野蛮外观与 ${his} 的剑很相称，却与 ${his} 的枪械格格不入。`;
			break;
		case "striped panties":
			r += `${He} 是裸体的，除了有些可爱的内裤和 ${his} 多个武器的枪套。`;
			break;
		case "a slutty outfit":
			if (slave.actualAge < 21) {
				r += `${He}穿着女学生制服，嘴里含着硬糖，让${him}看起来像功夫片里的角色。`;
			} else if (slave.actualAge < 30) {
				r += `${He} 选择了穿紧身连体衣，看起来像虚构故事中的女英雄。`;
			} else if (slave.actualAge < 40) {
				// TODO: should this one be the same as the one above?
				r += `${He}穿着女学生制服，嘴里含着硬糖，让${him}看起来像功夫片里的角色。`;
			} else {
				r += `${He}穿着妻子般的连衣裙，与${his}的武器形成不协调的效果。`;
			}
			break;
		case "a cheerleader outfit":
			r += `${He}穿着啦啦队制服，与${his}的武器形成了有趣的效果。`;
			break;
		case "attractive lingerie for a pregnant woman":
			r += `${His}的丝滑内衣与${his}的致命武器形成对比。`;
			break;
		case "kitty lingerie":
			r += `${His}可爱的内衣与${his}致命武器形成对比。`;
			break;
		case "a maternity dress":
			r += `${His}宽松的连衣裙为${him}提供了许多藏匿武器的地方。`;
			break;
		case "stretch pants and a crop-top":
			r += `${His} 随意的装束与 ${his} 严肃的武器形成了滑稽的反差。`;
			break;
		case "a slave gown":
			r += `${His}华丽的礼服与优雅的武器使${him}看起来精致却致命。`;
			break;
		case "a halter top dress":
			r += `${His}美丽的挂脖连衣裙和优雅的武器让${him}看起来精致却致命。`;
			break;
		case "a ball gown":
			r += `${His}华丽的丝绸舞会礼服和优雅的武器让${him}看起来高雅却致命。`;
			break;
		case "an evening dress":
			r += `${His} 性感的晚礼服和优雅的武器让 ${him} 看起来优雅却又致命。`;
			break;
		case "a nice maid outfit":
			r += `${His} 漂亮的女仆装和武器让 ${him} 看起来像动画电影里的角色。`;
			break;
		case "a nice pony outfit":
		case "a slutty pony outfit":
			r += `${His}皮革服装让${him}看起来像个疯狂的奴隶战士。`;
			break;
		case "a hanbok":
			r += `${His}的漂亮韩服和武器让${him}看起来像是历史小说里的人物。`;
			break;
		case "spats and a tank top":
			r += `${His}的运动装让${him}看起来像${he}有足够的体能来支撑${his}的武器。`;
			break;
		case "a slutty maid outfit":
			r += `${His} 轻浮的女仆装和武器让 ${him} 看起来像是剥削电影里的角色。`;
			break;
		case "cutoffs and a t-shirt":
			r += `${His}休闲的衣着与${his}的武器格格不入，让${him}看起来像是${he}打算先杀个人，然后再悠闲地休一天假。`;
			break;
		case "harem gauze":
			r += `${His}的武器将${his}的薄纱压在${his}的身体上，把一切都淫靡地展示出来。`;
			break;
		case "a fallen nuns habit":
			r += `${His} 亵渎神明的装扮和武器让 ${him} 看起来像罪人的幻想。`;
			break;
		case "a chattel habit":
			r += `${His}的奴隶修女服与武器让${his}作为新信仰捍卫者的角色一目了然。`;
			break;
		case "a penitent nuns habit":
			r += `${His}的肃穆长袍和武器让${him}看起来像是某个武装教团的成员。`;
			break;
		case "slutty business attire":
			r += `${His} 性感的商务套装和武器赋予 ${him} 一个超级反派跟班的造型。`;
			break;
		case "nice business attire":
			r += `${His} 的商务西装和武器让 ${him} 看起来像一件精心打磨的企业工具。`;
			break;
		case "conservative clothing":
			r += `${His}休闲保守的衣着和武器让${him}看起来像旧世界一名普通的女安保承包商。`;
			break;
		case "a hijab and blouse":
			r += `${His} 朴素保守的服装和武器让 ${him} 看起来像旧世界的安保女承包商。`;
			break;
		case "a comfortable bodysuit":
			r += `${His}的紧身衣和武器让${him}看起来像动作电影里的女主角。`;
			break;
		case "a tight Imperial bodysuit":
			r += `${His}的贴身连体衣和武器让${him}看起来像动作片女英雄，是搏动的赛博格装置与紧身纳米网的精巧结合，紧紧贴着${his}的每一处曲线。`;
			break;
		case "a burkini":
			r += `${His}紧身泳衣和武器让${him}看起来像动作片女主角。`;
			break;
		case "a Santa dress":
			r += `${His}的暴露节日裙装似乎是为乖孩子名单上的人准备的，但${his}的武器则是为淘气名单上的人准备的。`;
			break;
		case "a leotard":
			r += `${His} 紧身连衣裤和武器让 ${him} 看起来像老式剥削电影里的女主角。`;
			break;
		case "a bunny outfit":
			r += `${His}的兔女郎装扮和武器让${him}看起来像是廉价老派间谍片中反派的跟班${woman}。`;
			break;
		case "a slutty nurse outfit":
			r += `穿着${his}护士服、带着${his}武器，${he}看起来既准备好造成伤害，也准备好治愈伤害。`;
			break;
		case "a schoolgirl outfit":
			r += `这所${boy}学校武装精良，令人联想到不止一部滑稽的动作片。`;
			break;
		case "a kimono":
			r += `${His}的和服有隐蔽的开衩，必要时能让${him}穿着它相当灵活地战斗，而在${he}站直时几乎看不出来。`;
			break;
		case "a slutty qipao":
			r += `${His} 的旗袍和武器让 ${him} 看起来像格斗游戏中的角色。`;
			break;
		case "a toga":
			r += `${His} 托加袍和武器形成鲜明对比，让${him}非常引人注目。`;
			break;
		case "a huipil":
			r += `${His} 的 huipil 隐藏了 ${he} 所携带的大部分武器，但将它们直接贴在裸露的皮肤上会带来一些不适。`;
			break;
		case "a hijab and abaya":
		case "a niqab and abaya":
			r += `${His}的武器绑在${his}阿巴亚长袍外面，这种搭配本会更显荒唐，若不是近来中东有不少女性被人看到正是这般打扮作战的话。`;
			break;
		case "a burqa":
			r += `${His}的武器绑在${his}布卡罩袍外面，这种搭配本会更显荒唐，若不是近来中东有一些女性被人看到正是这般打扮作战的话。`;
			break;
		case "a klan robe":
		case "a slutty klan robe":
			r += `${His} 的武器绑在 ${his} 长袍外侧，所有必需品都在，主要是绳索。`;
			break;
		case "battledress":
			r += `尽管${his}的战斗服上衣只是一件背心，${he}仍游走在看起来更像自由城市雇佣兵而非自由城市性奴隶的边缘。`;
			break;
		case "slutty jewelry":
			r += `${he}佩戴的镯子与将${his}武器固定在${his}赤裸身体上的皮带相得益彰。`;
			break;
		case "a courtesan dress":
			r += `${He}看似手无寸铁，但${his}的层叠裙摆和垂袖完美地藏起了${his}的武器。`;
			break;
		case "a bimbo outfit":
			r += `${His}的蕾丝内衣和几乎遮不住身体的衣物与${his}致命的武器形成鲜明对比。`;
			break;
		case "a tube top and thong":
		case "a button-up shirt and panties":
		case "a bra":
		case "a button-up shirt":
		case "a sweater":
		case "a tank-top":
		case "a thong":
		case "a tube top":
		case "a striped bra":
		case "a skimpy loincloth":
		case "a sports bra":
			r += `由于${his}的服装过于暴露，${he}佩戴的武器似乎比衣服还多。`;
			break;
		case "a sweater and panties":
		case "a sweater and cutoffs":
		case "a t-shirt and jeans":
		case "a t-shirt and panties":
		case "a t-shirt and thong":
		case "a t-shirt":
		case "a tank-top and panties":
		case "an oversized t-shirt and boyshorts":
		case "an oversized t-shirt":
		case "boyshorts":
		case "cutoffs":
		case "jeans":
		case "leather pants and a tube top":
		case "leather pants and pasties":
		case "leather pants":
		case "panties and pasties":
		case "panties":
		case "pasties":
		case "sport shorts and a sports bra":
		case "sport shorts and a t-shirt":
		case "sport shorts":
		case "striped underwear":
			r += `${His}的武器只会更加凸显${his}身体的赤裸。`;
			break;
		case "slave rags":
			r += `${His}的破烂外表使${him}看起来完全精神失常。`;
			break;
		case "a slutty magical girl costume":
			r += `${His}现代武器与${his}奇幻服装格格不入。`;
			break;
		// WIP
		case "a superhero outfit":
			r += `${His}紧身连体衣与${his}致命武器完美搭配。`;
			break;
		case "a streetwear outfit":
		case "a leather outfit":
			r += `${His}的服装配上${his}致命武器，让${him}看起来像一名职业杀手。`;
			break;
		case "a tribal outfit":
		case "a tropical outfit":
			r += `${His}的装束配上${his}的致命武器，让${him}看起来活脱脱是个性感的丛林战士。`;
			break;
		case "a valkyrie outfit":
			r += `${His} 服装与 ${his} 致命武器搭配，赋予 ${him} 完美的女武神气质。`;

		case "a coat and corset":
			r += `${His} 蕾丝内衣将注意力从 ${his} 致命的武器上转移开。`;
			break;
		case "a babydoll":
			r += `${His}蕾丝内衣与${his}致命的武器形成对比。`;
			break;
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
			r += `${His} 优雅的连衣裙让${him}看起来没有${he}实际上那么致命。`;
			break;
		case "a frilly bikini":
		case "a samba outfit":
			r += `${His} 比基尼的挑逗外观与 ${his} 的致命武器形成有趣的冲突。`;
			break;
		case "a cardigan":
		case "a turtleneck and miniskirt":
			r += `${His}休闲的衣着与${his}的武器格格不入，让${him}看起来像是${he}打算先杀个人，然后再悠闲地休一天假。`;
			break;
		// end WIP
		default:
			if (slave.chastityVagina || slave.chastityAnus) {
				r += `${His}贞操带遮盖并保护着${him}，正如${his}武器遮盖并保护着你一样。`;
			} else if (slave.chastityPenis === 1) {
				r += `${His}贞操笼覆盖并保护着${him}，正如${his}武器覆盖并保护着你一样。`;
			} else {
				r += `${He} 赤裸，除了 ${his} 的武装装备。`;
			}
			break;
	}
	return r;
};
