// cSpell:ignore Oooooh, chang'ao, abayas, Oooh

App.Events.rePregInventorShowOff = class rePregInventorShowOff extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.pregInventor === 1,
		];
	}

	actorPrerequisites() {
		return [
			[
				s => s.ID === V.pregInventorID,
				s => s.bellyPreg >= 600000,
				s => s.fetish !== Fetish.MINDBROKEN,
				s => s.fuckdoll === 0,
				s => s.devotion > 50
			],
		];
	}

	execute(node) {
		const [slave] = this.actors.map(a => getSlave(a));
		const {
			He, His,
			he, his, him, himself, woman, hers
		} = getPronouns(slave);
		const legs = hasBothLegs(slave) ? `legs` : `leg`;
		const arms = hasBothArms(slave) ? `arms` : `arm`;
		const {title: Master, say: say} = getEnunciation(slave);
		App.Events.drawEventArt(node, slave);
		const tvCost = 10000;
		let r = [];

		r.push(
			`你的族母，`,
			App.UI.DOM.combineNodes(App.UI.DOM.slaveDescriptionDialog(slave), `,`),
			`一直在使用你提供的资源 ${him} 来拓展与超孕奴隶发生性关系的可能性。 ${He} 一直在努力工作，终于准备好展示了 ${his} results. 你的助手给你列出奴隶的创新成果，你决定尝试其中一项：`
		);
		App.Events.addParagraph(node, r);

		const responses = [
			new App.Events.Result(`让 ${him} 展示 ${his} 高级孕妇秋千体操运动的发展。`, swing),
			new App.Events.Result(`让 ${him} 为你提供一场训练有素的辅助脱衣舞表演`, strip),
		];
		if (V.spa !== 0) {
			responses.push(new App.Events.Result(`在你新的疗效明胶池中享受一场“果冻”摔跤游戏。`, wrestle));
		}

		App.Events.addResponses(node, responses);

		/** @returns {DocumentFragment} */
		function swing() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`${He} 被带进你的办公室，与 ${his} 发明一起：一个定制的孕妇秋千。这是自由之城工程的真正奇迹，看起来更像是为大型海洋哺乳动物设计的装置，而不是为怀孕的 ${woman} 提供的性辅助工具。它经过特殊改装，既能支撑使用者及其性伴侣，又能将他们悬吊在空中，使他们能够尝试那些因奴隶重度怀孕而原本无法实现的性爱体位。光是看着你的仆役费力地将 ${SlaveTitle(slave)} 塞进一个足以让常人显得渺小的装置里，就足以让你兴奋，而你'已经完全准备好与 ${him} 了，等他们把你俩都连接到设备上时。孕妇秋千通过语音控制系统操作，而当你的仆役退下给你独处的时间时，你指挥它将你和 ${him} 一起升到空中。`);
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`加固的丝绸吊带在奴隶腹部的重量下微微绷紧，但没有发出任何声响，很快你就发现自己悬在半空中，与 ${his}`);
			if (slave.vagina >= 10) {
				r.push(`巨大、流泪的阴道唇`);
			} else if (slave.vagina >= 6) {
				r.push(`松垮的阴道`);
			} else if (slave.vagina >= 3) {
				r.push(`pussy`);
			} else {
				r.push(`紧致的小阴道`);
			}
			r.push(`正好在视线高度。你俯身对${him}口交，让${him}做好准备，并享受……的感觉`);
			if (hasAnyLegs(slave)) {
				r.push(`${his} ${legs} 紧紧缠绕着你的头`);
			} else {
				r.push(`${his} 残肢挤压着你头部的两侧`);
			}
			r.push(`当你将 ${him} 推向高潮时。`);
			seX(slave, "vaginal", V.PC, "penetrative");
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`在奴隶的温柔指导下，你在空中转动你们两人的身体，使得 ${he} 能以反向牛仔女上位骑乘你。 ${VCheck.Vaginal(slave, 2)} 然后你切换 ${him} 环绕，允许 ${his} 腹部完全遮住你的视线，当 ${he} 以传统牛仔女郎的姿势骑在你身上。内容为 ${his} 子宫的重量已经膨胀到这种姿势在以前会对双方的健康都造成危险，甚至 ${hers}, if not completely impossible, and the illusion of having sex while perpetually on the knife's edge of being flattened by literal tons of baby-packed slave flesh sends you over the edge. You`);
			if (V.PC.dick !== 0) {
				r.push(`射精进入 ${him}, 你的精液从 ${his} 阴道，溅落在下方的地面上。`);
			} else {
				r.push(`高潮，同时你与塞得满满当当的孕奴转为磨豆腐姿势，保持着被 ${his} 身体始终在你的脑海中。`);
			}
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`你尝试了许多其他性爱姿势，之后才命令分娩秋千将你送回地面。你从装置中挣脱出来，但将 ${him} 留在了里面。 ${He} 在装置里轻轻转了个圈，炫耀着 ${his} 超级充气的身体${(hasAnyLegs(slave)) ? `, the tips of ${his} toes barely touching the ground` : ``}.`);
			App.Events.addParagraph(frag, r);
			r = [];
			if (canTalk(slave)) {
				r.push(
					Spoken(slave, `“那么你觉得怎么样，${Master}？"`),
					`${he} 问道。${He} 皱起 ${his} 的嘴唇，等待着你的回应。`
				);
			} else {
				r.push(`${He} 向你示意，明确表示 ${he} 正等待着你的评判。`);
			}
			slave.devotion += 5;
			r.push(followUp());
			App.Events.addParagraph(frag, r);
			return frag;
		}

		/** @returns {DocumentFragment} */
		function strip() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`当你的奴隶走进门时，你首先注意到的是她那 ${he} 挺着身子走进来，显得毫不费力。自从你之后已经过了相当久，你看到 ${him} 走路时毫无优雅可言，但 ${he} 现在却如此。${He} 转过身，让你看了看 ${his}`);
			if (slave.butt > 11) {
				r.push(`令人虚弱的、异常巨大的屁股`);
			} else if (slave.butt > 5) {
				r.push(`巨大的屁股`);
			} else if ((slave.buttImplant / slave.butt) > .60) {
				r.push(`植入物肿胀的臀部`);
			} else if (slave.butt > 2) {
				r.push(`丰满的屁股`);
			} else {
				r.push(`纤细的屁股`);
			}
			r.push(`然后摇晃${his}的臀部，`);
			if (canSee(slave)) {
				r.push(`瞥了${his}的肩膀一眼，`);
			} else if (canHear(slave)) {
				r.push(`转过${his}的头去听`);
			} else {
				r.push(`耐心地等待揭晓`);
			}
			r.push(`如何反应。你催促 ${him} 继续，并且 ${he} 转过身向你走来，只有当……时才停下 ${his} 巨大的肚子正出现在你面前，几乎要碰到你。你越过 ${his} 肚子的顶端，思考这个 "发明" ${he} 所开发出的方案。${his}惊人的机动性。`);
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`大量杂役奴隶已被重新调配并接受专门训练，以协助你的超级母巢和 ${his}惊人的腹部。这些仆从，`);
			if (V.arcologies[0].FSPaternalist > 60) {
				r.push(`配备了昂贵的安全装备，以在她们可能面临的危险活动中提供保护,`);
			} else if (V.arcologies[0].FSRepopulationFocus > 60) {
				r.push(`她们自己怀孕了，不过肚子远没有那么大,`);
			} else if (V.arcologies[0].FSRestart > 60) {
				r.push(`质量低劣的货色，不适合充当繁育者,`);
			} else if (V.arcologies[0].FSPastoralist > 60) {
				r.push(`她们硕大、胀满乳汁的乳房紧贴在您奴隶的身体上，溢出了乳汁,`);
			} else if (V.arcologies[0].FSAssetExpansionist > 60) {
				r.push(`她们巨大的乳房和臀部为你那极度膨胀的超母体娇嫩肉体充当异域风情的软垫,`);
			} else if (V.arcologies[0].FSTransformationFetishist > 60) {
				r.push(`她们巨大的人工植入乳房和臀部，显然是为了最大限度地发挥作为垫子的作用，供你那极度膨胀的超母体使用,`);
			} else if (V.arcologies[0].FSPhysicalIdealist > 60) {
				r.push(`她们用力时，那令人赞叹的肌肉起伏律动,`);
			} else if (V.arcologies[0].FSHedonisticDecadence > 60) {
				r.push(`考虑到她们如此丰满，力量却出奇地强，非常胜任她们的工作,`);
			} else if (V.arcologies[0].FSChattelReligionist > 60) {
				if (V.arcologies[0].FSChattelReligionistLaw2 === 0) {
					r.push(`穿着简陋的僧侣服装`);
				} else {
					r.push(`完全赤裸`);
				}
				r.push(`履行职守时眼中闪烁着崇高的狂热,`);
			} else if (V.arcologies[0].FSYouthPreferentialist > 60) {
				r.push(`刚刚达到你生态建筑中法定同意年龄，显然急于证明自己,`);
			} else if (V.arcologies[0].FSMaturityPreferentialist > 60) {
				r.push(`丰满的熟女，带着一丝母性柔情，支持你那位超级母体疯狂的孕期,`);
			} else if (V.arcologies[0].FSSlimnessEnthusiast > 60) {
				r.push(`身姿柔韧，拥有精瘦而结实的力量，`);
			} else if (V.arcologies[0].FSStatuesqueGlorification > 60) {
				r.push(`身材高挑得惊人，完全能够应付你那极度膨胀的超级母体,`);
			} else if (V.arcologies[0].FSPetiteAdmiration > 60) {
				r.push(`身材娇小，正竭尽全力挪动 ${him},`);
			} else if (V.arcologies[0].FSSlaveProfessionalism > 60) {
				r.push(`机敏的奴隶，能完美地把注意力转移到你那位超级孕期的明星身上,`);
			} else if (V.arcologies[0].FSIntellectualDependency > 60) {
				r.push(`极度兴奋，在如此贴近大片肉体时难以保持专注,`);
			} else if (V.arcologies[0].FSRomanRevivalist > 60) {
				r.push(`身穿暴露的罗马军团服饰仿制品,`);
			} else if (V.arcologies[0].FSNeoImperialist > 60) {
				r.push(`身穿勾勒出紧致身材的暴露紧身衣,`);
			} else if (V.arcologies[0].FSAztecRevivalist > 60) {
				r.push(`只穿着异国羽毛，`);
			} else if (V.arcologies[0].FSEgyptianRevivalist > 60) {
				r.push(`身穿由黄铜色和绿松石色珠子制成的及踝塔尔汗长袍,`);
			} else if (V.arcologies[0].FSEdoRevivalist > 60) {
				r.push(`穿着暴露的能剧戏服，`);
			} else if (V.arcologies[0].FSArabianRevivalist > 60) {
				r.push(`她们撩人的身段被宽松的阿巴亚长袍遮掩得端庄起来,`);
			} else if (V.arcologies[0].FSChineseRevivalist > 60) {
				r.push(`身穿传统丝绸长袄和莲花鞋,`);
			} else if (V.arcologies[0].FSAntebellumRevivalist > 60) {
				r.push(`穿着暴露的薄透白色长袍，`);
			} else {
				r.push(`他们的衣着经过特意挑选，用以补充和衬托你的超级蜂母自己的装束,`);
			}
			r.push(`行动以支持 ${his}运动作为 ${he}撩拨你，似乎不顾及自身的安全。他们的自尊已被追求职责所吞噬，当他们排列就位以支撑 ${his}巨大的腹部，每一个 ${his} 最细微、最不经意的动作，都让你觉得他们更像是 ${his}都比独立个体更强大。你的超级母体向前倾身，仅仅一点点，当你考虑 ${his}助手，并施加 ${his}无法理解的腹部塞入你的胯部。当${he}这么做时，${his}的两名助手滑到${his}的腹部下方，熟练地用身体垫着，防止它碰到冰冷的地面。当这个巨大的器官压下来时，他们没有发出任何声音，但你能听到他们的骨头发出咯吱声。`);
			App.Events.addParagraph(frag, r);
			r = [];
			if (canTalk(slave)) {
				r.push(Spoken(slave, `"哦哦，有人喜欢他们看到的东西，"`));
				r.push(`${he} ${say}s.`);
			} else {
				r.push(`${He}无法说话，但${he}却露出微笑，让${his} 让你的腹部在膝上上下起伏片刻, ${his}的仆人们从外围抬起并支撑着${him}，使得${he} 似乎随意地掌控着 ${his}使你无法动弹的庞大身躯。`);
			}
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`直到这时你才意识到`);
			if (V.PC.dick !== 0) {
				r.push(`你的阴茎硬得像一根钢铁。`);
			} else {
				r.push(`你的小猫咪简直要淹没在雌性精液里了。`);
			}
			r.push(`你移动去触碰 ${his}腹部，但 ${he} 向后退去，让它刚好够不着。`);
			App.Events.addParagraph(frag, r);
			r = [];
			if (canTalk(slave)) {
				r.push(
					Spoken(slave, `"如果您允许的话，${Master}，"`),
					`${he} ${say}戏弄地,`,
					Spoken(slave, `"我想再炫耀一下我的“发明”。"`)
				);
			} else {
				r.push(`${He} 微笑并`);
				if (hasAnyArms(slave)) {
					r.push(`向你示意 ${he}'想再稍微逗你一会儿。`);
				} else {
					r.push(`其中之一 ${his} 仆人们似乎读懂了女主人的心思，向你示意你的奴隶还有大东西要展示。`);
				}
			}
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`你示意 ${him} 继续。`);
			if (hasAnyArms(slave)) {
				r.push(`${He}抬起 ${his} ${arms}上方${his} 什么，又开始旋转起来，让你尽情欣赏 ${his}`);
			} else {
				r.push(`${His} 仆人旋转 ${him} 再次，让你饱览 ${his}`);
			}
			if (slave.boobs >= 20000) {
				r.push(`令人难以置信的巨大胸部`);
			} else if (slave.boobs >= 3000) {
				r.push(`巨大的胸部`);
			} else if ((slave.boobsImplant / slave.boobs) >= .60) {
				r.push(`丰润且经过增强的胸部`);
			} else {
				r.push(`娇小的乳房`);
			}
			r.push(`and`);
			if (slave.butt > 11) {
				r.push(`能把沙发压塌的臀部。`);
			} else if (slave.butt > 5) {
				r.push(`巨大的臀部。`);
			} else if ((slave.buttImplant / slave.butt) > .60) {
				r.push(`植入物丰满的臀部。`);
			} else if (slave.butt > 2) {
				r.push(`看起来美味的臀部。`);
			} else {
				r.push(`小臀部。`);
			}
			r.push(`随着 ${he} 旋转， ${his} 仆人支持 ${his} 动作，利用自己的身体来缓冲和推进 ${him} 的方向 ${he} 想要的。它们以一种似乎融入 ${his} 身体的方式笨拙地移动，将你的注意力集中在你的奴隶的形态上，而不是它们自己身上。其中一个带着便携式脱衣舞舞台进入你的办公室，舞台配有立柱，而你的奴隶则 ${his} 走向它。`);
			if (canTalk(slave)) {
				r.push(
					Spoken(slave, `"有一些……牺牲，"`),
					`${he} ${say}s,`,
					Spoken(slave, `"为了达到今天的成就。"`)
				);
				if (hasAnyArms(slave)) {
					r.push(`${He} 抬起 ${his} ${arms} as ${his} 数以万计的仆从将自己贴在 ${his} 巨大的躯体上，抬高 ${his} 相当大的体积到足够的高度以允许 ${him} 以抓住杆子。`);
				} else {
					r.push(`${He} 抬起一截纤细的残肢，以及一根 ${his} 无数仆从背贴着背，紧挨着 ${him} 以帮助支撑 ${his} 重量，而其他人则推动 ${him} 摆好位置，一只手向上滑动，营造出这样一个幻觉：就在这一刻，你那截肢的 broodmother 重归完整，再次抓住了杆子。`);
				}
			} else {
				if (hasAnyArms(slave)) {
					r.push(`${He} 向你示意，曾有一些牺牲，举起 ${his} ${arms} as ${his} 数以万计的仆从将自己贴在 ${his} 巨大的腹部，抬升 ${his} 可观的躯体至足够的高度，以便 ${him} to take hold of the pole.`);
				} else {
					r.push(`侍者作为你那个哑巴、无肢、超怀胎的奴隶的"嘴"，向你比划着说有一些牺牲。你的奴隶举起一根精致的残肢和一个${his} 无数仆从背靠背，紧挨着 ${him} 来帮助支撑 ${his} 的重量，而其他人则推动 ${him} 摆好位置，一只手向上滑动，营造出这样一个幻觉：就在这一刻，你那截肢的 broodmother 重归完整，再次抓住了杆子。`);
				}
			}
			App.Events.addParagraph(frag, r);
			r = [];
			if (canTalk(slave)) {
				r.push(Spoken(slave, `"不过，我想你会发现的。.."`), `${he} ${say}s.`);
			} else if (hasAnyArms(slave)) {
				r.push(`${He} 比划着说"${he} 认为你会找到，" 随后陷入娇羞的沉默。`);
			} else {
				r.push(`${His} 的代言人比划着说你的奴隶"认为你会找到，" 随后陷入娇羞的沉默。`);
			}
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`${He} 正绕着杆子旋转，让你想起 ${his} 之前的动作。${He} 看起来轻盈无比，${his} 庞大的身躯被完美地支撑着，全然不顾那些支撑者所付出的个人代价 ${him}。你的目光转向几名一动不动的仆人，他们被 ${his} 摆动的庞大身躯压倒。他们被堆在墙边，但并不显眼。你无法回忆起他们何时倒下，或何时被拖走。你奴隶那被夸大的人类衣物的被动移动，甚至让那些倒下的仆人看起来自然且合情合理——只是你的超级母巢活动身体时会发生的事 ${his} 身体，有时。这不是对别人的虐待，更像是活动一下肢体。`);
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`${His} 仆人们向上涌起，彼此堆叠在一起并旋转 ${him}. ${He} 翻了个倒立，有那么一瞬间，你担心 ${he} 可能会跌倒并造成灾难性的后果。这些人体组成的庞大群体协同工作，保护并协助 ${him} 的动作却配合得天衣无缝，于是你得以欣赏到一名肚子大得不可思议的奴隶`);
			if (hasAnyLegs(slave)) {
				r.push(`倒挂旋转，一条腿勾在脱衣舞钢管上,`);
			} else {
				r.push(`倒立旋转`);
			}
			r.push(`然后轻巧而缓慢地完成了一次身体倒转，${his} 巨大的倒置腹部转动时，比其余部位仅慢了短短一瞬 ${him}. ${He} 又转了几下，然后翻回正常的站立姿势，俯下身来 ${his} 肚子，并再次略微压住 ${his} 现在明显已经精疲力尽的仆人们，如同 ${he} 表演了一个滑稽的鞠躬。`);
			App.Events.addParagraph(frag, r);
			r = [];
			if (canTalk(slave)) {
				r.push(
					Spoken(slave, `"那一切都是值得的！"`),
					`${he} ${say}s，完成了${his}之前的陈述。`,
					Spoken(slave, `"那么，你怎么看？"`),
					`${he} 问道。${He} 看起来甚至一点都不气喘。`
				);
			} else if (hasAnyArms(slave)) {
				r.push(`${He} 向你示意，传达着……的最后一部分 ${his} 之前的信息："那一切都是值得的！" ${He} 然后表示 ${he} 正在等待你的意见。你注意到 ${he} 甚至都没有出汗。`);
			} else {
				r.push(`${His} 代言人向你示意，传达了你奴隶先前开始传递的信息的最后部分: "that it was worth it!" 随后那名仆役表示，你的奴隶正在等待你对 ${his} work. 你注意到你的超母体甚至没有出汗。`);
			}
			r.push(followUp());
			App.Events.addParagraph(frag, r);
			return frag;
		}

		/** @returns {DocumentFragment} */
		function wrestle() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你的奴隶请你去你的水疗室见${him}。进入后，你花了一点时间欣赏着`);
			if (V.spaDecoration === "Paternalist") {
				r.push(`那装饰奢华的浴池，以及房间墙壁上众多屏幕上播放的、激发智识的节目。`);
			} else if (V.spaDecoration === "Repopulationist") {
				r.push(`看到房间内散落各处的助产辅助设备。无论${his} 的发明性质如何，你奴隶的玩物必定能很好地融入这些特别的浴室。`);
			} else if (V.spaDecoration === "Eugenics") {
				r.push(`看到这种二元化的、按等级划分的设施。`);
			} else if (V.spaDecoration === "Pastoralist") {
				r.push(`随着蒸汽飘散在房间里的淡淡奶味，以及看到你那超巨型奴隶使用这些设施时绝对必需的众多辅助设备。`);
			} else if (V.spaDecoration === "Asset Expansionist") {
				r.push(`看到你那超巨型奴隶使用这些设施时绝对必需的辅助设备。`);
			} else if (V.spaDecoration === "Transformation Fetishist") {
				r.push(`看到房间里散落着各种手术康复器械。`);
			} else if (V.spaDecoration === "Physical Idealist") {
				r.push(`看到房间里散落着各种轻度冲击健身器械。`);
			} else if (V.spaDecoration === "Hedonistic") {
				r.push(`闻到设施内众多豪华泳池周围丰盛食物的香气。`);
			} else if (V.spaDecoration === "Chattel Religionist") {
				r.push(`看到仪式泳池以及房间里散落的各种信仰圣像。`);
			} else if (V.spaDecoration === "Youth Preferentialist") {
				r.push(`水上乐园主题设施营造出的狂欢氛围。`);
			} else if (V.spaDecoration === "Gender Radicalist") {
				r.push(`看到房间里许多屏幕上播放的极端插入式色情内容。`);
			} else if (V.spaDecoration === "Gender Fundamentalist") {
				r.push(`看到房间里许多屏幕上播放的传统主义色情内容。`);
			} else if (V.spaDecoration === "Maturity Preferentialist") {
				r.push(`看到散布在房间各处的许多实用型美容设备和服务站。`);
			} else if (V.spaDecoration === "Slimness Enthusiast") {
				r.push(`设施的舒适氛围。`);
			} else if (V.spaDecoration === "Degradationist") {
				r.push(`遍布房间的全景摄像头映入眼帘。你朝其中一个显眼的摄像头点了点头，知道正有观众在观看。`);
			} else if (V.spaDecoration === "Roman Revivalist") {
				r.push(`宽敞浴池底部的性爱马赛克图案。`);
			} else if (V.spaDecoration === "Aztec Revivalist") {
				r.push(`金色神像、异域动物标本，以及热带草药的温暖气息。`);
			} else if (V.spaDecoration === "Egyptian Revivalist") {
				r.push(`弥漫房间的浓郁香水味，以及暖意融融、芦苇环绕的池水。`);
			} else if (V.spaDecoration === "Edo Revivalist") {
				r.push(`石砌温泉池上升腾的蒸汽。`);
			} else if (V.spaDecoration === "Arabian Revivalist") {
				r.push(`鲜艳的瓷砖图案，以及蒸汽空气中浓郁的香水味。`);
			} else if (V.spaDecoration === "Chinese Revivalist") {
				r.push(`房间里弥漫着令人窒息的阴郁气氛。`);
			} else if (V.spaDecoration === "Body Purist") {
				r.push(`设施的舒适氛围。`);
			} else if (V.spaDecoration === "Neo-Imperialist") {
				r.push(`看到郁郁葱葱的绿植、明亮的高科技灯光和冒着热气的中央浴池。`);
			} else if (V.spaDecoration === "Antebellum Revivalist") {
				r.push(`浓重的湿气，就像南方甜蜜的夏日。`);
			} else {
				r.push(`看到它宽敞的浴池和宜人的氛围。`);
			}
			r.push(`你的目光随后落在想必是 ${his} 的发明：一个新泳池，设在角落里。它不是奥运标准的尺寸，但与你其他大多数泳池相比，确实相当大——一个巨大的椭圆形——而且完全被一种清澈、粘稠的物质填满。慵懒地躺在里面，面对着你，${his} 巨大的肚子鼓了出来，刚好让你能欣赏到 ${his} 鼓起的"外翻脐"，这是你的奴隶，穿着一套诱人的比基尼，似乎已经被那种泳池里的粘稠物浸透了。 ${He}`);
			if (hasAnyArms(slave)) {
				r.push(`朝你挥挥手，然后轻轻向前翻滚到 ${his} 令人惊叹的怀孕，`);
			} else {
				r.push(`朝你挥了挥残肢，然后戳了戳附近悬浮的全息遥控阵列。池中的行动辅助装置将${him}向前滚动到${his}惊人的孕肚上，`);
			}
			if (slave.boobs >= 20000) {
				r.push(`导致 ${his} 无比巨大的乳房，啪地一声重重垂到泳池边的瓷砖上 "thwack."`);
			} else if (slave.boobs >= 3000) {
				r.push(`休息${his} 在泳池边缘，硕大的乳房被挤得向上顶进 ${his} chin as ${he} 看向你。`);
			} else if ((slave.boobsImplant / slave.boobs) >= .60) {
				r.push(`resting ${his} 在泳池边缘，被植入物撑得巨大的乳房被挤得向上顶进 ${his} chin as ${he} looks up at you.`);
			} else {
				r.push(`让你好好欣赏到${his}可爱的乳房。`);
			}
			App.Events.addParagraph(frag, r);
			r = [];
			if (canTalk(slave)) {
				r.push(
					Spoken(slave, `"Hi, ${Master},"`),
					`${he} ${say}s.`,
					App.UI.DOM.makeElement("span", Spoken(slave, `"Oooooh...`), "italic"),
					Spoken(slave, `你根本无法想象这感觉有多好。我的腹部疼痛被温暖感缓缓驱散——怎么样？你何不进来，我这就跟你解释一下。"`),
				);
			} else if (hasAnyArms(slave)) {
				r.push(`${He} 用更正式的方式向你致意，然后不由自主地发出一声舒畅的呻吟，揉搓着两旁的 ${his} 肥硕的腹部。${He} 招手示意你进入池中。`);
			} else {
				r.push(`${He} 既没有四肢，也说不出话，因此 ${he} 无法以更正式的方式向你问候，但 ${his} 愉快、难以理解的呻吟声，以及 ${he} 将 ${his} 的残肢压入 ${his} 异常胀大、塞满胎儿的肚子的方式，让你清楚地明白 ${he} 非常高兴见到你。你决定进入池中，亲自尝试一下你的奴隶的发明。`);
			}
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`你脱掉衣服，换上存放在浴场里供你个人使用的一件泳装，然后滑入池中，挤在池壁和你那极度肿胀的母体之间。凝胶带着被薰衣草掩盖的药味，温度恰到好处，你滑入其中时肌肉随之放松。你的皮肤在接触它时一阵酥麻。`);
			App.Events.addParagraph(frag, r);
			r = [];
			if (canTalk(slave)) {
				r.push(
					Spoken(slave, `"这是治愈果冻，"`),
					`你的奴隶解释道。`,
					Spoken(slave, `"我现在变得这么大，即使有人帮忙，滋润我的肚子也需要大半天时间。有了这个果冻池，只需要几分钟。我相信这个池子可以帮助所有拥有大身材的奴隶，让他们在面对他们的 ${Master} 时始终保持漂亮。"`)
				);
			} else {
				if (hasAnyArms(slave)) {
					r.push(`${He}向你示意，用手语解释说池中装满了治疗凝胶。它旨在帮助拥有巨大胸部的奴隶滋润她们过于庞大的身体，而不必花一整天手动涂抹。`);
				} else {
					r.push(`你的私人助理插话解释说，池中装满了治疗凝胶。它旨在帮助拥有巨大胸部的奴隶滋润她们过于庞大的身体，而不必花一整天手动涂抹。`);
				}
			}
			App.Events.addParagraph(frag, r);
			r = [];
			if (hasAnyArms(slave)) {
				r.push(`${He} 按下全息遥控阵列上的几个按钮`);
			} else {
				r.push(`${He} 点了点头作为回应`);
			}
			r.push(`池底的数颗丝衬球形滚轮随之启动，旋转着发出嗡嗡声，环绕着 ${his} 沉重的身躯。${He} 压向你的胸口，向前转动，使得 ${his}`);
			if (slave.boobs >= 20000) {
				r.push(`巨大的乳房环绕着你，完全包围了你的头部。经过一番努力，你才分开${his}沉重的乳沟，才能继续听到${him}而不被窒息。`);
			} else if (slave.boobs >= 3000) {
				r.push(`硕大的胸部填满了你们之间的空间，挡住了你看向${his}的脸。你张开${his}的乳沟，才能继续听${him}。`);
			} else if ((slave.boobsImplant / slave.boobs) >= .60) {
				r.push(`肥硕的植入乳房填满了你们之间的空间，挡住了你看向${his}的脸。经过一番努力，你张开${his}紧实饱满的球形乳沟，才能继续听${him}。`);
			} else {
				r.push(`圆滚滚的肚子顶进了你的裆部。`);
			}
			if (hasAnyArms(slave)) {
				r.push(`${He}然后伸出手，在你点头同意后，${he}可以继续，${he}轻抚你的脸。`);
			} else {
				r.push(`${He} 随后伸手抚摸你的脸，却脸红起来，停住了动作，就在 ${he} 记得那 ${he} 身体条件不允许这样做。`);
			}
			r.push(`${His}的重量压到你身上，把你推入池中有软垫的池壁。池壁在你们合在一起的庞大身躯下凹陷，向下和向外鼓出，以容纳并支撑你们。`);
			App.Events.addParagraph(frag, r);
			r = [];
			if (canTalk(slave)) {
				r.push(
					Spoken(slave, `"你喜欢它吗，${Master}？"`),
					`${he} asks.`,
					Spoken(slave, `"它会随着你的奴隶一起成长和变化。无论他们的体型如何，它都应该能完美地支撑他们。如果有一天我们甚至变得太大，以至于连这个池子都容纳不下……"`),
					`${he} 微笑着，你意识到，在 ${his} 沉重、滑腻的团块压入你体内的感觉，以及凝胶的恢复效果之间，,`);
				if (V.PC.dick !== 0) {
					r.push(`你坚硬如岩石，`);
				} else {
					r.push(`你的小穴已经湿得一塌糊涂，而你`);
				}
				r.push(`感到神清气爽，做爱的渴望也是许久以来最强烈的。`);
				r.push(Spoken(slave, `"我们总是可以把它……变得更庞大一些。"`));
			} else {
				if (hasAnyArms(slave)) {
					r.push(`${He} 向你比划，解释说这个池子是设计用来扩展以容纳和支持使用者的，然后微笑了。你意识到，那种感觉就像是 ${his} 沉重、滑腻的团块压入你体内的感觉，以及凝胶的恢复效果之间，,`);
					if (V.PC.dick !== 0) {
						r.push(`你硬得像块石头${(V.PC.vagina > -1) ? `, your pussy is absolutely weeping,` : ``} and`);
					} else {
						r.push(`你的小穴已经湿得一塌糊涂，而你`);
					}
					r.push(`许久以来从未有过的神清气爽、渴望交合的感觉之中`);
				} else {
					r.push(`你的个人助理解释说这个池子是设计用来扩展以容纳和支持使用者的。你只是一半在听 ${he} 所说的话，因为你突然意识到，在你奴隶沉重、湿滑的躯体压入你体内的感觉与凝胶的恢复活力效果之间,`);
					if (V.PC.dick !== 0) {
						r.push(`你坚硬如岩石，`);
					} else {
						r.push(`你的小穴已经湿得一塌糊涂，而你`);
					}
					r.push(`许久以来从未有过的神清气爽、渴望交合的感觉之中`);
				}
			}
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`你的情欲让你灵机一动，你向后顶向你的超级母体那巨大的腹部。 ${He} 走到你面前，直到 ${he} 位于水池中央，脸上带着困惑的神情 ${his} 面前。你拿起遥控器，然后操控支撑池子的可伸缩框架，使地板缓缓升起，让你和你那个腹部巨大的繁殖者都膝盖深地陷入温暖的凝胶中。你蹲下身，摆出一种充满攻击性、好斗的姿态，`);
			if (hasAnyCyberneticEyes(slave)) {
				r.push(`${his} ${App.Desc.eyesColor(slave, "synthetic")} 在……浮现出恍然大悟的神情时，短暂地闪过一道白光 ${his} 脸上。`);
			} else if (canSee(slave)) {
				r.push(`一种理解的神色浮现在 ${his} ${App.Desc.eyesColor(slave)}.`);
			} else {
				r.push(`理解的神色在 ${his} 的脸上，当 ${he} ${canHear(slave) ? `hears and ` : ``}感受到你在浓稠凝胶中夸张动作带来的波动。`);
			}
			if (!canTalk(slave)) {
				if (hasAnyArms(slave)) {
					r.push(`${He}波浪${his} ${arms}假装失望地`);
					if (slave.skill.combat > 30) {
						r.push(`并降低 ${his} 的警戒`);
					}
					r.push(`当你准备在黏稠的池子里与${him}摔跤时。`);
				} else {
					r.push(`${He} waves ${his} 在你准备摔跤时假装沮丧地跺着脚 ${him}在粘液池中。`);
				}
			} else {
				r.push(Spoken(slave, `“哦不，”`), `${he} ${say}假装失望地${(slave.skill.combat > 30) ? `, lowering ${his} guard` : ``}. "我的 ${Master}他要在这热乎乎、沉甸甸的粘液池里把我摔得服服帖帖。我该怎么办呢？"`);
			}
			r.push(`你绕着 ${him} 转圈，缓慢地接近 ${him}，并 ${he} 利用池中的移动辅助工具旋转 ${his}身体 所以 ${he} 可以勉强保持你 ${his} 视线范围内，将凝胶洒在 ${his} 肚子上，同时 ${he} 用它作为屏障挡在你和 ${him} 之间。当你足够接近 ${his} 肥沃的身体顶端时，你向前跃起穿过凝胶，向一侧潜入并消失在其中。尽管这种粘稠物质的阻力，你的动量仍带你前进了一段合理距离，然后你从 ${him} 身后重新浮出水面。你一把 ${him} 插入 ${his} 腋下，将你的`);
			if (V.PC.dick !== 0) {
				r.push(`坚硬的阴茎抵着${his}`);
			} else {
				r.push(`肿胀的阴唇紧贴着${his}`);
			}
			if (slave.butt > 7) {
				r.push(`巨大的、沾满凝胶的屁股，`);
			} else if (slave.butt > 4) {
				r.push(`毛绒玩具，凝胶润滑的臀部，`);
			} else if ((slave.buttImplant / slave.butt) > .60) {
				r.push(`植入物饱满、凝胶润滑的臀部，`);
			} else if (slave.butt > 2) {
				r.push(`完美的、凝胶润滑的臀部，`);
			} else {
				r.push(`小巧的、凝胶润滑的臀部，`);
			}
			r.push(`并向后仰身，把你们两人都带倒在地。 ${He} 太庞大了，要完成这个成就，没有超人的力量是做不到的，但当你移动时，辅助设备启动，你们两人慢慢倒进温暖的果冻中。`);
			r.push(VCheck.Vaginal(slave, 1));
			r.push(`在你几乎把${him}折磨得失去知觉后，享受着${his}，随着你的施虐，${his}的小穴挣扎着跟上那令人窒息的凝胶，你们俩退到泳池边，然后${he}紧贴着你，蹭着你的脖子并`);
			if (canTalk(slave)) {
				r.push(`问你如何看待${his}的发明。`);
			} else {
				if (hasAnyArms(slave)) {
					r.push(`向你示意，问你如何看待${his}的发明。`);
				} else {
					r.push(`在空中挥了挥残肢。仿佛接到了信号，你的私人仆从问你如何看待你的生育母体的发明。`);
				}
			}
			r.push(followUp());
			App.Events.addParagraph(frag, r);
			return frag;
		}

		/** @returns {HTMLDivElement} */
		function followUp() {
			const div = document.createElement("div");
			const responses = [
				new App.Events.Result(`侮辱${him}并停止一切后续训练。`, halt),
				new App.Events.Result(`称赞 ${him}，但将 ${his} 的发现藏在心里。`, keep),
			];
			if (V.FCTV.receiver > 0) {
				responses.push(new App.Events.Result(`组织一场展示 ${his} 技能的电视演示。`, tv, `这将花费${cashFormat(tvCost)}`));
			}

			App.Events.addResponses(div, responses);
			return div;

			/** @returns {DocumentFragment} */
			function halt() {
				const frag = new DocumentFragment();
				let r = [];
				r.push(`尽管${his}的恶作剧让你感到有趣，但很明显${slave.slaveName}浪费了你的钱。你冷静地告诉${him}，下一次${he}再有"绝妙"的想法时，${he}应该把它留给${himself}，然后安排让${his}的"发现"被处理掉。`);
				if (slave.trust < -95) {
					r.push(`脸上那自豪而满足的神情 ${his} 面容转为极度失望的神情。你拍了 ${him} 的屁股，然后让你的仆从护送 ${him} 回到 ${his} 的职责中。下一次你见到 ${him}，驱使 ${him}的热情已被彻底熄灭。<span class="mindbreak">${slave.slaveName} 已经破裂。</span> 任何内容 ${he} 本可以从这次经历中学到的东西，已消失在 ${his} 空洞的头脑中。${He} 再也不会质疑 ${his} 的地方，或其他任何东西，再一次。`);
					applyMindbroken(slave);
				} else if (slave.trust < -20) {
					r.push(`脸上那自豪而满足的神情 ${his} 面容转为极度失望的神情。${He} 为浪费你的时间道歉，并深知你对其拥有的权力 ${him}，承诺再也不这样做了。<span class="trust dec">${slave.slaveName} 现在更加害怕了。</span> 不过 ${he} 再也不会用 ${his} "想法" 打扰你，你能看出 <span class="mediumorchid">${he} 不再那么看重你了。</span>`);
					slave.trust -= 4;
					slave.devotion -= 10;
				} else {
					r.push(`脸上那自豪而满足的神情 ${his} 脸上露出失望的神情。<span class="trust dec">${slave.slaveName} 发现你不再那么可信 </span>，由于你的不友善，但 ${he} 很快就从 ${his} 的失望中恢复过来，并开始思考真正打动你的方法。`);
					slave.trust -= 4;
				}
				App.Events.addParagraph(frag, r);
				return frag;
			}

			/** @returns {DocumentFragment} */
			function keep() {
				const frag = new DocumentFragment();
				let r = [];
				r.push(`你对 ${his} 的想法印象深刻，并安排以有限的方式在你的弧形城市中实施这些想法。你还安排让 ${his} 保守这些发现的秘密，以便将所有乐趣据为己有。${slave.slaveName} 并不在意。${He} 是 <span class="devotion inc"> 只是因为取悦了你而高兴 </span>，并且 <span class="trust inc"> 信任你的意图将对 ${him} 有利。</span>`);
				V.pregInventions = 1;
				slave.trust += 2;
				slave.devotion += 5;
				App.Events.addParagraph(frag, r);
				return frag;
			}

			/** @returns {DocumentFragment} */
			function tv() {
				const frag = new DocumentFragment();
				let r = [];
				r.push(`你对${his}的想法印象深刻，于是安排${him}在FCTV的一档著名脱口秀节目中展示${his}的发现。这需要一些时间，你必须确保${he}至少有一定的知名度，节目高管才可能同意让${him}上镜，但你确信${slave.slaveName}的名字很快就会传遍全世界所有热爱怀孕的奴隶主和自由城市市民的耳中。与此同时，你在弧形生态建筑中实施${his}的想法。${He}是<span class="devotion inc"></span>非常高兴能如此取悦你，以至于你会<span class="trust inc">如此信任${his}的想法。</span>`);
				cashX(-tvCost, "event", slave);
				V.pregInventor = 2;
				V.pregInventions = 1;
				slave.trust += 4;
				slave.devotion += 10;
				App.Events.addParagraph(frag, r);
				return frag;
			}
		}
	}
};
