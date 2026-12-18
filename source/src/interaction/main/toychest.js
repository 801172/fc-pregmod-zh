// cSpell:ignore klux, nadeshiko

/* OPEN TOYCHEST */
App.Interact.ToyChest = function(slave) {
	"use strict";
	const {
		he, him, his, himself, He, His, boy
	} = getPronouns(slave);

	let r = `${slave.slaveName} `;
	if (slave.fuckdoll) {
		r += `正在附近等待使用。 `;
	} else if (slave.fetish === Fetish.MINDBROKEN) {
		if (canSmell(slave) && slave.career === "a breeding bull" && isFertile(V.PC) && V.PC.preg === 0 && canPenetrate(slave)) {
			r += `硬如岩石，嗅着空气。 `;
		} else {
			r += `呆呆地在一旁等着。`;
		}
	} else if (slave.devotion > 50) {
		if (slave.toyHole === "mouth") {
			r += `已将 ${himself} 安置在附近，使 ${his} 的嘴便于 `;
			if (V.PC.dick) {
				r += `at cock level. `;
			} else {
				r += `与你的阴道平齐。 `;
			}
		} else if (slave.toyHole === "boobs") {
			r += `跪在附近，${his}胸部尽可能地挺向前。 `;
		} else if (slave.toyHole === "pussy" && hasBothLegs(slave)) {
			r += `正跪在沙发上，双腿张开，以展示${his}的阴道。`;
		} else if (slave.toyHole === "pussy") {
			r += `正躺在沙发上，${his}的 pussy 准备好了。`;
		} else if (slave.toyHole === "ass" && hasBothLegs(slave)) {
			r += `正躺在沙发上，翘起${his}双腿，向后挺出${his}屁眼。`;
		} else if (slave.toyHole === "ass") {
			r += `正躺在沙发上，${his}的臀部已为你准备好。 `;
		} else if (slave.toyHole === "dick") {
			r += `正躺在沙发上，${his}阴茎已为你准备就绪。`;
		} else {
			r += `就在附近，急切地展示着${himself}。 `;
		}
	} else if (slave.trust < -20) {
		r += `正在附近惊恐地等待，希望服从能拯救${him}免受惩罚。`;
	} else if (slave.devotion < -90) {
		r += `被绑在附近，供性虐待。`;
	} else if (slave.devotion < -50) {
		r += `被拘禁在附近供性使用。 `;
	} else if (slave.devotion < -20) {
		r += `不快地在附近等待被用于性用途。 `;
	} else if (slave.devotion <= 20) {
		r += `正顺从地在附近等待被用于性用途。 `;
	} else if (slave.devotion <= 50) {
		r += `已让${himself}待在附近，向你献上${his}的身体。`;
	}
	let pose = jsRandom(1, 100);
	if (slave.fuckdoll) {
		r += `${His}孔洞一如既往地可供使用。 `;
	} else if (slave.fetish === Fetish.MINDBROKEN) {
		r += `${He}无视${his}衣物，认为那妨碍了${his}目的。`;
	} else {
		switch (slave.clothes) {
			case "shibari ropes":
				r += `你用绳缚把 ${his} 绑了起来，使 ${he} 被迫挺出 ${his} 胸部。 `;
				break;
			case "uncomfortable straps":
				if (pose > 75) {
					r += `${His} 的皮革带子迫使 ${him} 将 ${his} 的乳房推出去。`;
				} else if (pose > 50) {
					r += `${His} 的皮革绑带不适地压迫着 ${his} 的乳房和臀裂。`;
				} else if (pose > 25) {
					r += `在${his}皮革带上的每个乳头和洞口的环，让${him}看起来像一个完美的fucktoy。`;
				} else {
					r += `${His}不舒服的束带迫使${him}不断将${his}的洞展露出来。 `;
				}
				break;
			case "restrictive latex":
			case "a latex catsuit":
				r += `${His}全套乳胶衣让${him}成为一件漂亮而富有艺术感的展示品，一件女性形体形状的塑料艺术品。`;
				break;
			case "a military uniform":
			case "a schutzstaffel uniform":
			case "a slutty schutzstaffel uniform":
			case "a red army uniform":
			case "a confederate army uniform":
				r += `${His}身着制服的身影让你的办公室带上了军事指挥中心的气息。`;
				break;
			case "a long qipao":
				r += `${His} 优雅的旗袍为你的办公室增添了一抹传统的华贵与威仪。`;
				break;
			case "battlearmor":
				r += `${His} 的装甲威仪让你的办公室弥漫着战场指挥中心的气息。`;
				break;
			case "Imperial Plate":
				r += `${His} 身披重甲、带有纹章的身影为你的办公室增添了一种暴烈的贵族气息。`;
				break;
			case "a mounty outfit":
				r += `${His}身着制服的身影让你的办公室带上了警察指挥中心的气息。`;
				break;
			case "a dirndl":
				r += `${His}传统连衣裙为你的办公室增添了传统氛围。`;
				break;
			case "lederhosen":
				r += `${His}的皮短裤为你的办公室增添了传统气息。`;
				break;
			case "a biyelgee costume":
				r += `${His} 的比耶勒格服装为你的办公室增添了节日气氛。`;
				break;
			case "a mini skirt":
				r += `${His}显身材的迷你裙让${him}成为现代产业巨子完美的办公室点缀。`;
				break;
			case "a nice nurse outfit":
				r += `${His} 的正规护士服让办公室有了临床气息。`;
				break;
			case "a fallen nuns habit":
				r += `${His}那身戏仿修女服的乳胶装让办公室弥漫着一股亵渎神明的气息。`;
				break;
			case "a chattel habit":
				r += `${His}的奴隶服让这间办公室显露出它的本来面目：一个新兴且极具感官色彩信仰的至圣所。`;
				break;
			case "a penitent nuns habit":
				r += `${His} 麻布修女服给办公室带来一丝肃穆的气氛。`;
				break;
			case "attractive lingerie":
				r += `${He}穿着高雅的内衣，使${him}成为办公室里一件格外精致的装饰。`;
				break;
			case "kitty lingerie":
				r += `${His} 的猫咪主题内衣给办公室带来一种怪异的、天真又淫靡的气息。`;
				break;
			case "a succubus outfit":
				r += `${He}打扮得像魅魔。有一个恶魔`;
				if (V.PC.title === 0) {
					r += `ess`;
				}
				r += `在这个办公室里，而${he}担任 `;
				if (V.PC.title === 0) {
					r += `her.`;
				} else {
					r += `him.`;
				}
				break;
			case "spats and a tank top":
				r += `${He}穿着鞋罩和背心，让办公室充满了健身房般的活力气息。`;
				break;
			case "a string bikini":
				r += `${He}穿着细带比基尼，使${him}成为办公室中性感诱人的装饰品。`;
				break;
			case "a nipple bikini":
				r += `${He}穿着乳头比基尼，使${him}成为一件淫荡诱人的办公室装饰品。`;
				break;
			case "a scalemail bikini":
				r += `${His} 鳞甲比基尼给办公室带来一丝中世纪的气氛。`;
				break;
			case "striped panties":
			case "a striped bra":
			case "striped underwear":
				r += `${He}穿着可爱的内衣，使${him}成为性感又清纯的办公室装饰品。`;
				break;
			case "attractive lingerie for a pregnant woman":
				r += `${His} 的乳房轻轻从 ${his} 稍小的上衣中溢出。`;
				if (slave.lactation) {
					r += ` ${His} 泄漏的乳头让 ${his} 的上衣变得透明。 `;
				}
				break;
			case "a maternity dress":
				r += `${His} 的低胸连衣裙露出丰满的乳沟。`;
				break;
			case "stretch pants and a crop-top":
				r += `${His}的舒适衣服给你的办公室带来一种悠闲的氛围，而且兴致来时很容易脱掉。`;
				break;
			case "a cheerleader outfit":
				r += `${He} 穿着一套下流的啦啦队服装，看起来像是 ${he} 来这里是为了在训练前发生关系。`;
				break;
			case "clubslut netting":
				r += `${He}穿着性感的网状内衣和耳机，这样${he}就可以在不打扰访客的情况下跳舞。`;
				break;
			case "cutoffs and a t-shirt":
				r += `${He}穿着毛边短裤和T恤，让${him}成为一件有趣又清爽的办公室装饰品。`;
				break;
			case "a slutty nurse outfit":
				r += `${He} 穿着一套下流的护士服装，看起来非常愿意满足任何病人的需求。`;
				break;
			case "a schoolgirl outfit":
				r += `${He} 穿着一套下流的女学生服装，看起来准备做任何事情来提高 ${his} 的成绩。`;
				break;
			case "a kimono":
				r += `${He} 穿着和服，为你的办公室增添了一丝优雅气息，不过 ${he} 缺少一些真正大和抚子的气质。`;
				break;
			case "a burkini":
				r += `${He}穿着一件色彩鲜艳的布基尼，给您的办公室平添了几分保守气息。`;
				break;
			case "a hijab and blouse":
				r += `${He}戴着端庄的头巾和衬衫，给你的办公室增添了几分保守气息。`;
				break;
			case "a hijab and abaya":
				r += `${He}戴着朴素的头巾，穿着阿巴雅长袍，给你的办公室添了几分保守气息。`;
				break;
			case "a niqab and abaya":
				r += `${He}戴着尼卡布、穿着阿巴亚长袍，让您的办公室透出一股保守气息。`;
				break;
			case "a klan robe":
			case "a slutty klan robe":
				r += `${He}穿着三K党长袍，给你的办公室平添了一种保守气息。`;
				break;
			case "a burqa":
				r += `${He}穿着遮得严严实实的布尔卡，给你的办公室带来一种浓重的保守气息。`;
				break;
			case "battledress":
				r += `${He}穿着暴露的战斗服，让你的办公室看起来有点像生存主义者的理想掩体。`;
				break;
			case "a slutty outfit":
				if (slave.actualAge < 21) {
					r += `${He}穿着女学生制服，嘴里含着硬糖，让${him}显得格外年轻可人。`;
				} else if (slave.actualAge < 30) {
					r += `${He} 选择了穿着一个性感的护士装，看起来已经准备好为任何病人的需求服务了。`;
				} else if (slave.actualAge < 40) {
					r += `${He}穿着女学生制服，吮吸着硬糖，对一个处于${his}三十多岁的奴隶来说，这身装扮有种令人愉快的反常感。`;
				} else {
					r += `${He} 穿着一条贤妻式的围裙，遮住了 ${his} 的前面，却让 ${his} 的后背裸露着，这对 ${his} 四十多岁的奴隶来说很合适。`;
				}
				break;
			case "a halter top dress":
				r += `${he}穿着的华丽挂脖连衣裙几乎是一件艺术品。`;
				break;
			case "a ball gown":
				r += `${he} 穿着的华丽丝绸舞会礼服提升了整个气氛。`;
				break;
			case "an evening dress":
				r += `${he}穿着的性感晚礼服为你的办公室增添了一种高雅而又情色的气息。`;
				break;
			case "a slave gown":
				r += `${he}穿着的华丽礼服为办公室增添了一丝高雅气息。`;
				break;
			case "slutty business attire":
				r += `${he}穿的西装会让${he}看起来像是来谈生意的，要不是裙子短得离谱、还有${his}一大片乳沟的话。`;
				break;
			case "nice business attire":
				r += `这套衣服 ${he} 的穿着让 ${he} 看起来是来谈生意的，而不是搞事情。`;
				break;
			case "a comfortable bodysuit":
				r += `${he} 所穿的连体衣展示了 ${his} 每一处可被 fuck 的曲线`;
				break;
			case "a tight Imperial bodysuit":
				r += `${he}所穿的连体衣展示了${his}每一个可被性交的曲线，你的徽章自豪地展示在${his}胸部的隆起处。`;
				break;
			case "a leotard":
				r += `${he}穿着的紧身连衣裤紧得足以凸显每一处细节。`;
				break;
			case "a monokini":
				r += `${His} 的无上装泳衣给办公室带来一种变态却又文雅的气息。`;
				break;
			case "an apron":
				r += `${His} 的围裙给办公室带来一种亲密的氛围，特别是因为 ${he} 在围裙下是裸体的。`;
				break;
			case "a cybersuit":
				r += `${His}的赛博紧身衣营造出一种冷漠却情色的氛围，因为${his}诱人的曲线被醒目地展现出来。`;
				break;
			case "a bunny outfit":
				r += `${he}穿的兔女郎装让${him}看起来随时准备端上饮品、口交侍奉。`;
				break;
			case "a slutty maid outfit":
				r += `${His}的女仆装让${him}看起来既管用又容易被上手。`;
				break;
			case "a nice maid outfit":
				r += `${His}的女仆装让${his}的奴仆身份显而易见，同时又不显得过于淫荡。`;
				break;
			case "harem gauze":
				r += `${His} 后宫少女装为你办公室的 ${his} 角落增添了东方华贵气息。`;
				break;
			case "slutty jewelry":
				r += `${he}戴着的手镯每次${he}移动时都会发出细微声响，不断提醒着${his}随时可供享用。`;
				break;
			case "conservative clothing":
				r += `${His}的衣着让人觉得${he}来这里是为了性奴役以外的某种目的。`;
				break;
			case "chains":
				r += `${His}的锁链明显表明${he}在这里是办公室性玩具。`;
				break;
			case "Western clothing":
				r += `${His} 西式服装在现代办公室里显得滑稽得不合时宜。`;
				break;
			case "overalls":
				r += `${His}的工作服清楚地表明你是老板，而${he}是你的下属。`;
				break;
			case "body oil":
				r += `${His}的身体精油让${his}的肌肉成为办公室里迷人的点缀，也让${his}的所有孔洞变得美好而诱人。`;
				break;
			case "a toga":
			case "a hanbok":
				r += `${His}托加袍为办公室增添了一丝古风。`;
				break;
			case "a huipil":
				r += `${His} 暴露的惠皮尔罩衫在你的办公室里是种令人愉悦的异域新奇事物。`;
				break;
			case "a slutty qipao":
				r += `${His} 可爱的旗袍是一种美妙的矛盾：既有保守的丝绸图案，又有惊世骇俗的高开衩。`;
				break;
			case "a bimbo outfit":
				r += `${his}的内衣被${his}的衣物暴露出来的方式散发着荡妇气息。`;
				break;
			case "a courtesan dress":
				r += `${he}穿着的层叠连衣裙，以及束腰强制的姿态，给你的办公室增添了一丝优雅。`;
				break;
			case "a bra":
			case "a button-up shirt":
			case "a button-up shirt and panties":
			case "a sweater":
			case "a sweater and cutoffs":
			case "a sweater and panties":
			case "a t-shirt":
			case "a t-shirt and jeans":
			case "a t-shirt and panties":
			case "a t-shirt and thong":
			case "a tank-top":
			case "a tank-top and panties":
			case "a thong":
			case "a tube top":
			case "a tube top and thong":
			case "an oversized t-shirt":
			case "an oversized t-shirt and boyshorts":
			case "boyshorts":
			case "cutoffs":
			case "jeans":
			case "leather pants":
			case "leather pants and a tube top":
			case "leather pants and pasties":
			case "panties":
			case "panties and pasties":
			case "pasties":
				r += `${His} 作为你办公室性玩具的用途，被 ${his} 暴露的服装醒目地展示出来。`;
				break;
			case "a gothic lolita dress":
				r += `${His} 哥特洛丽塔裙为你的办公室增添了一种可爱却暗黑的旧世界魅力。`;
				break;
			case "a police uniform":
				r += `${His} 的警服为你的办公室增添了安全感和权威气息。`;
				break;
			case "a one-piece swimsuit":
				r += `${His} 的连体泳衣给你的办公室增添了更休闲的氛围。`;
				break;
			case "a nice pony outfit":
			case "a slutty pony outfit":
				r += `${His}的束缚马装强化了服从你意志的氛围。`;
				break;
			case "a sports bra":
			case "sport shorts and a t-shirt":
			case "sport shorts and a sports bra":
			case "sport shorts":
				r += `${His}运动服装让办公室显得更有青春气息。`;
				break;
			case "a skimpy loincloth":
				r += `${His} 暴露的缠腰布给办公室带来更野蛮原始的氛围。`;
				break;
			case "a Santa dress":
				r += `${His}的暴露连衣裙不知怎么让你显得比实际更乐善好施、更欢快。`;
				break;
			case "slave rags":
				r += `${His} 的破旧衣衫与您办公室的奢华形成鲜明对比，使主人与奴隶之间的差别一目了然。`;
				break;
			case "a slutty magical girl costume":
				r += `${His} 装束说明魔法${boy}可能堕落到何种地步。`;
				break;
			// WIP
			case "a superhero outfit":
			case "a magical girl costume":
				r += `${His} 套装为你的办公室增添了超级英雄指挥中心的气息。`;
				break;
			case "a streetwear outfit":
			case "a leather outfit":
				r += `${he}穿着的街头风服装给你的办公室带来了一种非常悠闲的氛围。`;
				break;
			case "a country outfit":
			case "an eastern european outfit":
				r += `${he}穿着的服装给你的办公室带来非常传统的氛围。`;
				break;
			case "a samba outfit":
			case "a tribal outfit":
			case "a tropical outfit":
				r += `${he}穿着的服装给你的办公室带来鲜明的热带氛围。`;
				break;
			case "a valkyrie outfit":
				r += `${he}穿着的服装给你的办公室带来鲜明的维京主题氛围。`;
				break;
			case "a sundress":
			case "a wedding dress":
			case "an armored dress":
			case "a baroque dress":
			case "a red priestess outfit":
			case "a cocktail dress":
			case "an ice queen outfit":
				r += `${he}穿着的华丽连衣裙几乎是一件艺术品。`;
				break;
			case "a coat and corset":
				r += `${He}穿着淫靡的内衣，外罩一件气场十足的风衣，使${him}成为性感诱人的办公室摆设。`;
				break;
			case "a frilly bikini":
				r += `${He}穿着荷叶边比基尼，使${him}成为办公室中性感诱人的装饰品。`;
				break;
			case "a babydoll":
				r += `${He}穿着高雅的内衣，使${him}成为办公室里一件格外精致的装饰。`;
				break;
			case "a cardigan":
			case "a turtleneck and miniskirt":
				r += `${His}的舒适衣服给你的办公室带来一种悠闲的氛围，而且兴致来时很容易脱掉。`;
				break;
			// end WIP
			default:
				if (slave.chastityVagina && slave.chastityAnus) {
					r += `${His}的贞操带覆盖并保护着 ${his}的阴道和肛门，但留下了 ${his}的乳房裸露，并让 ${his}的嘴巴可供使用。`;
				} else if (slave.chastityVagina) {
					r += `${His}贞洁带覆盖并保护${his}的阴道，但会露出${his}的乳房，${his}的嘴巴，以及${his}的肛门。`;
				} else if (slave.chastityAnus) {
					r += `${His}贞洁带覆盖并保护${his}的肛门，但让${his}的乳房裸露，${his}的嘴巴可用，${his}的阴道暴露在外。`;
				} else {
					r += `${He} 赤裸着身体，准备被操。`;
				}
				break;
		}
	}
	return r;
};
