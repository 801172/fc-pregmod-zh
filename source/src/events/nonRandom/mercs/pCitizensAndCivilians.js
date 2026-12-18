// cSpell:ignore Corbaci

App.Events.PCitizensAndCivilians = class PCitizensAndCivilians extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.mercenaries >= 3,
		];
	}

	execute(node) {
		V.nextButton = " "; // hide button until user makes a selection

		let r = [];
		const mercDiscount = (V.PC.skill.warfare >= 100 || V.PC.career === "arcology owner");
		const cost = mercDiscount ? 10000 : 20000;

		const {
			HeA, heA, hisA, girlA, himselfA
		} = getPronouns(assistant.pronouns().main).appendSuffix("一个");

		if (V.assistant.personality > 0) {
			r.push(`当你在书桌前工作时，${V.assistant.name}对${himselfA}哼唱的美妙声音陪伴着你，${heA}这样做是为了表示${heA}正在处理一项困难的任务。这种情况持续了一会儿之后，`);
			switch (V.assistant.appearance) {
				case "monstergirl":
					r.push(`${hisA} 怪物${girlA}化身用 ${hisA} 触手头发挥动以引起你的注意`);
					break;
				case "shemale":
					r.push(`${hisA} 化身像直升机一样甩动 ${hisA} 阴茎，直到 ${heA} 引起你的注意`);
					break;
				case "amazon":
					r.push(`${hisA}化身上下跳跃以引起你的注意，欢快地叫着，`);
					break;
				case "hypergoddess":
					r.push(`${hisA} 的头像倚靠在 ${hisA} 肥硕的肚子上，让 ${hisA} 的胸部垂落在地上以引起你的注意，`);
					break;
				case "loli":
					r.push(`${hisA}化身急切地上下跳跃以吸引你的注意`);
					break;
				case "preggololi":
					r.push(`${hisA} 化身急切地挥动 ${hisA} 双手以引起你的注意`);
					break;
				case "businesswoman":
					r.push(`${hisA}化身摘下${hisA}的阅读眼镜，整了整${hisA}的西装外套，`);
					break;
				case "cherub":
				case "fairy":
				case "imp":
				case "pregnant fairy":
					r.push(`${hisA}化身飞到你的脸前，挥舞${hisA}的手臂`);
					break;
				case "goddess":
					r.push(`${hisA}化身抬起${hisA}怀孕的身体，比平时更明亮地发光以引起你的注意，`);
					break;
				case "schoolgirl":
					r.push(`${hisA}学校${girlA}化身上下弹跳以吸引你的注意`);
					break;
				case "angel":
					r.push(`${hisA} 的头像拍动着 ${hisA} 的翅膀以引起你的注意`);
					break;
				case "incubus":
					r.push(`${hisA}的虚拟形象射出一大团精液来引起你的注意`);
					break;
				case "succubus":
					r.push(`${hisA}化身发出一声巨大的呻吟来吸引你的注意`);
					break;
				case "witch":
					r.push(`${hisA} 的头像召唤了数场爆炸，在 ${hisA} 的长袍上灼出位置恰到好处的破洞，以吸引你的注意`);
					break;
				case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
					r.push(`${hisA}的化身爆裂成一团扭曲的血肉，又重组成${hisA}平常的形态，`);
					break;
				default:
					r.push(`${hisA} 符号发光以引起你的注意`);
			}
			r.push(`说道：“${properTitle()}，我有个建议。应你的要求，我一直在研究历史上的奴隶社会，寻找与我们当前处境的相似之处。我计算过，把你的雇佣兵更紧密地绑定到生态建筑会非常有利。这会很昂贵，但如果他们都被授予奴隶、更好的武器和某种头衔，他们会誓死保卫这个地方。”`);
		} else {
			r.push(`你在办公桌前工作时，${capFirstChar(V.assistant.name)}引起了你的注意。${HeA}说：“${properTitle()}，一项建议。对历史奴隶社会与你当前处境相似之处的审查已经完成。分析表明，提高你雇佣兵的忠诚度会是有利的。这会很昂贵，但如果给他们奴隶、更好的武器和一个荣誉头衔，他们就会以更高的效率保卫生态建筑。”`);
		}

		App.Events.addParagraph(node, r);
		r = [];
		r.push(
			App.UI.DOM.makeElement("span", "这是一个独特且非常重要的机会", "bold"),
			"且绝不可轻视。",
			App.UI.DOM.makeElement("span", "所有这些选项的游戏效果都相同，区别仅在于主题。", "note"),
		);
		App.Events.addParagraph(node, r);

		function costDesc() {
			if (mercDiscount) {
				return App.UI.DOM.combineNodes(
					`这将花费 ${cashFormat(cost)} 和一些维护费用，`,
					App.UI.DOM.makeElement("span", "由你的雇佣兵关系网降低", ["skill", "player"])
				);
			} else {
				return `这将花费${cashFormat(cost)}，并产生高昂的维护费用`;
			}
		}

		const choices = [];
		choices.push(new App.Events.Result(`拒绝`, decline));
		choices.push(new App.Events.Result(`他们将成为我的骑士`, generic, costDesc()));

		if (V.arcologies[0].FSRomanRevivalist >= 10) {
			choices.push(new App.Events.Result(`他们将成为我的埃沃卡蒂`, FSRomanRevivalist, costDesc()));
		}
		if (V.arcologies[0].FSNeoImperialist >= 10) {
			choices.push(new App.Events.Result(`他们将成为我的黑鹰`, FSNeoImperialist, costDesc()));
		}
		if (V.arcologies[0].FSAztecRevivalist >= 10) {
			choices.push(new App.Events.Result(`他们将成为我的削发者`, FSAztecRevivalist, costDesc()));
		}
		if (V.arcologies[0].FSChineseRevivalist >= 10) {
			choices.push(new App.Events.Result(`他们将成为我的帝国卫队`, FSChineseRevivalist, costDesc()));
		}
		if (V.arcologies[0].FSEgyptianRevivalist >= 10) {
			choices.push(new App.Events.Result(`他们将成为我的麦德贾伊`, FSEgyptianRevivalist, costDesc()));
		}
		if (V.arcologies[0].FSEdoRevivalist >= 10) {
			choices.push(new App.Events.Result(`自然，他们将是武士`, FSEdoRevivalist, costDesc()));
		}
		if (V.arcologies[0].FSArabianRevivalist >= 10) {
			choices.push(new App.Events.Result(`他们将成为我的近卫军`, FSArabianRevivalist, costDesc()));
		}
		if (V.arcologies[0].FSAntebellumRevivalist >= 10) {
			choices.push(new App.Events.Result(`她们将成为我的白山茶骑士`, FSAntebellumRevivalist, costDesc()));
		}
		if (V.arcologies[0].FSChattelReligionist >= 10) {
			choices.push(new App.Events.Result(`他们将成为圣殿骑士`, FSChattelReligionist, costDesc()));
		}
		if (V.arcologies[0].FSDegradationist >= 10) {
			choices.push(new App.Events.Result(`他们将成为我的不朽者`, FSDegradationist, costDesc()));
		}
		if (V.arcologies[0].FSAssetExpansionist >= 10) {
			choices.push(new App.Events.Result(`他们将成为庞大军团`, FSAssetExpansionist, costDesc()));
		}
		if (V.arcologies[0].FSTransformationFetishist >= 10) {
			choices.push(new App.Events.Result(`他们将成为外科兵团`, FSTransformationFetishist, costDesc()));
		}
		if (V.arcologies[0].FSGenderRadicalist >= 10) {
			choices.push(new App.Events.Result(`他们将成为不光彩的母狗`, FSGenderRadicalist, costDesc()));
		}
		if (V.arcologies[0].FSGenderFundamentalist >= 10) {
			choices.push(new App.Events.Result(`他们将成为千子`, FSGenderFundamentalist, costDesc()));
		}
		if (V.arcologies[0].FSRepopulationFocus >= 10) {
			choices.push(new App.Events.Result(`他们将成为未生者的守护者`, FSRepopulationFocus, costDesc()));
		}
		if (V.arcologies[0].FSRestart >= 10) {
			choices.push(new App.Events.Result(`他们将成为我的暗影之手`, FSRestart, costDesc()));
		}
		if (V.arcologies[0].FSPhysicalIdealist >= 10) {
			choices.push(new App.Events.Result(`他们将成为我的阿斯加德人`, FSPhysicalIdealist, costDesc()));
		}
		if (V.arcologies[0].FSHedonisticDecadence >= 10) {
			choices.push(new App.Events.Result(`他们将成为我的试毒者`, FSHedonisticDecadence, costDesc()));
		}
		if (V.arcologies[0].FSSupremacist >= 10) {
			choices.push(new App.Events.Result(`他们将成为鲜血骑士`, FSSupremacist, costDesc()));
		}
		if (V.arcologies[0].FSSubjugationist >= 10) {
			choices.push(new App.Events.Result(`他们将成为净化骑士`, FSSubjugationist, costDesc()));
		}
		if (V.arcologies[0].FSPaternalist >= 10) {
			choices.push(new App.Events.Result(`他们将成为我的看守者`, FSPaternalist, costDesc()));
		}
		if (V.arcologies[0].FSIntellectualDependency >= 10) {
			choices.push(new App.Events.Result(`他们将成为我的牧羊人`, FSIntellectualDependency, costDesc()));
		}
		if (V.arcologies[0].FSSlaveProfessionalism >= 10) {
			choices.push(new App.Events.Result(`他们将成为我的天才`, FSSlaveProfessionalism, costDesc()));
		}
		if (V.arcologies[0].FSBodyPurist >= 10) {
			choices.push(new App.Events.Result(`他们将成为我的净化者`, FSBodyPurist, costDesc()));
		}
		if (V.arcologies[0].FSSlimnessEnthusiast >= 10) {
			choices.push(new App.Events.Result(`他们将成为我的节制者`, FSSlimnessEnthusiast, costDesc()));
		}
		if (V.arcologies[0].FSPetiteAdmiration >= 10) {
			choices.push(new App.Events.Result(`他们将成为我的看护者`, FSPetiteAdmiration, costDesc()));
		}
		if (V.arcologies[0].FSStatuesqueGlorification >= 10) {
			choices.push(new App.Events.Result(`他们将成为我的泰坦`, FSStatuesqueGlorification, costDesc()));
		}
		if (V.arcologies[0].FSPastoralist >= 10) {
			choices.push(new App.Events.Result(`他们将成为我的游骑兵`, FSPastoralist, costDesc()));
		}

		App.Events.addResponses(node, choices);

		function decline() {
			unlock();
			return `这个建议荒谬至极；在一个由无人机和超级计算机主宰的时代，无需什么历史教训。你的雇佣兵作为雇佣兵无疑会表现得足够好。`;
		}

		function setConsequences(title){
			repX(5000, "event");
			cashX(forceNeg(cost), "mercenaries");
			V.mercenaries = 5;
			V.mercenariesTitle = title;
			unlock();
		}
		function generic() {
			setConsequences("Knights");
			return `你请求与你的雇佣兵队长会面，并就${V.PC.refreshment}期间双方的新合同提出了一份方案。他审阅条款时，先是显得怀疑，接着惊讶，然后产生兴趣，最后大笑起来。“${properTitle()}，”他说，“你根本想象不到这会有多有趣。”他起身，向你微微鞠了一躬。“骑士队长前来报到，${properTitle()}。”雇佣兵——不，是骑士团——得到了妥善的照顾。他们每人都分到一套不错的公寓、一名新沦为奴隶的仆人，以及一套配备最新武器的原型盔甲。这一创新的消息在自由城市中<span class="green">如野火般传开。</span>`;
		}
		function FSRomanRevivalist() {
			setConsequences("Evocati");
			return `你请求与你的雇佣兵队长会面，并就${V.PC.refreshment}期间双方的新合同提出了一份方案。他审阅条款时，先是显得怀疑，接着惊讶，然后产生兴趣，最后大笑起来。“${properTitle()}，”他说，“你根本想象不到这会有多有趣。”他起身，向你微微鞠了一躬。“百夫长前来报到，${properTitle()}。”雇佣兵——不，是埃沃卡提——得到了妥善的照顾。他们每人都分到一套不错的公寓、一名新沦为奴隶的仆人，以及一套配备最新武器、带有罗马军旗的原型盔甲。这一创新的消息在自由城市中<span class="green">如野火般传开。</span>`;
		}
		function FSNeoImperialist() {
			setConsequences("Black Eagles");
			return `你请求与你的雇佣兵队长会面，并就${V.PC.refreshment}期间双方的新合同提出了一份方案。他审阅条款时，先是显得怀疑，接着惊讶，然后产生兴趣，最后大笑起来。“${properTitle()}，”他说，“你根本想象不到这会有多有趣。”他起身，向你微微鞠了一躬。“黑色元帅前来报到，${properTitle()}。”雇佣兵——不，是黑鹰——得到了妥善的照顾。他们每人都分到一套不错的公寓、一名新沦为奴隶的仆人，以及一套配备最新武器、饰有你的帝国徽记旗帜的原型盔甲。这一创新的消息在自由城市中<span class="green">如野火般传开。</span>`;
		}
		function FSAztecRevivalist() {
			setConsequences("Shorn Ones");
			return `你请求与雇佣兵队长会面，并提出一份你们之间关于${V.PC.refreshment}的新合同方案。他审阅条款时，先是面露怀疑，继而惊讶，接着显出兴趣，最后大笑起来。“${properTitle()}，”他说，“你根本不知道这会多有意思。”他起身向你微微鞠躬。“百夫长前来报到，${properTitle()}。”这些雇佣兵——不，是剃发者——得到了妥善照料。他们每人分到一套不错的公寓、一名新近沦为奴隶的仆人，以及一套配备最新武器的原型盔甲，长矛上饰有阿兹特克旗徽。这一创新的消息<span class="green">如野火般传遍自由城市。</span>`;
		}
		function FSChineseRevivalist() {
			setConsequences("Imperial Guards");
			return `你请求与雇佣兵队长会面，并提出一份你们之间关于${V.PC.refreshment}的新合同方案。他审阅条款时，先是面露怀疑，继而惊讶，接着显出兴趣，最后大笑起来。“${properTitle()}，”他说，“你根本不知道这会多有意思。”他起身向你微微鞠躬。“帝国卫队将军前来报到，${properTitle()}。”这些雇佣兵——不，是帝国卫队——得到了妥善照料。他们每人分到一套不错的公寓、一名新近沦为奴隶的仆人，以及一套配备最新武器的原型盔甲，上面饰有中华帝国战旗。这一创新的消息<span class="green">如野火般传遍自由城市。</span>`;
		}
		function FSEgyptianRevivalist() {
			setConsequences("Medjay");
			return `你请求与雇佣兵队长会面，并提出一份你们之间关于${V.PC.refreshment}的新合同方案。他审阅条款时，先是面露怀疑，继而惊讶，接着显出兴趣，最后大笑起来。“${properTitle()}，”他说，“你根本不知道这会多有意思。”他起身向你微微鞠躬。“首席麦德查伊前来报到，${properTitle()}。”这些雇佣兵——不，是麦德查伊——得到了妥善照料。他们每人分到一套不错的公寓、一名新近沦为奴隶的仆人，以及一套配备最新武器的原型盔甲，披着仿猎豹皮斗篷。这一创新的消息<span class="green">如野火般传遍自由城市。</span>`;
		}
		function FSEdoRevivalist() {
			setConsequences("Samurai");
			return `你请求与雇佣兵队长会面，并提出一份你们之间关于${V.PC.refreshment}的新合同方案。他审阅条款时，先是面露怀疑，继而惊讶，接着显出兴趣，最后大笑起来。“${properTitle()}，”他说，“你根本不知道这会多有意思。”他起身向你微微鞠躬。“你的武士领主前来报到，${properTitle()}。”这些雇佣兵——不，是武士——得到了妥善照料。他们每人分到一套不错的公寓、一名新近沦为奴隶的仆人，以及一套配备最新武器的原型盔甲，外甲仿照漆面武士盔甲，面部覆有愤怒面具。这一创新的消息<span class="green">如野火般传遍自由城市。</span>`;
		}
		function FSArabianRevivalist() {
			setConsequences("Janissaries");
			return `你请求与佣兵队长会面，并提出一份你们之间为期${V.PC.refreshment}的新合同提案。他审阅条款时，先是面露怀疑，随后惊讶，接着产生兴趣，最后大笑起来。“${properTitle()}，”他说，“你根本想象不到这会有多好玩。”他起身向你短促地鞠了一躬。“科尔巴吉向您报到，${properTitle()}。”这些佣兵——不，是耶尼切里——得到了很好的照顾。他们每人都分到一套不错的公寓、一名新近被奴役的仆人，以及一套配备最新武器的原型盔甲，外面还披着精美的东方丝绸外袍。这一创新的消息如野火般传遍自由城市<span class="green">。</span>`;
		}
		function FSAntebellumRevivalist() {
			setConsequences("Knights of the White Camelia");
			return `你请求与佣兵队长会面，并提出一份你们之间为期${V.PC.refreshment}的新合同提案。他审阅条款时，先是面露怀疑，随后惊讶，接着产生兴趣，最后大笑起来。“${properTitle()}，”他说，“你根本想象不到这会有多好玩。”他起身向你短促地鞠了一躬。“骑士团长向您报到，${properTitle()}。”这些佣兵——不，是白山茶骑士团——得到了很好的照顾。他们每人都分到一套不错的公寓，以及一套配备最新武器的原型盔甲，盔甲饰有白色与金色珐琅，并带有白黄相间的山茶花徽记。这一创新的消息如野火般传遍自由城市<span class="green">。</span>`;
		}
		function FSChattelReligionist() {
			setConsequences("Knights Templar");
			return `你请求与佣兵队长会面，并提出一份你们之间为期${V.PC.refreshment}的新合同提案。他审阅条款时，先是面露怀疑，随后惊讶，接着产生兴趣，最后大笑起来。“${properTitle()}，”他说，“你根本想象不到这会有多好玩。”他起身向你短促地鞠了一躬。“大审判官向您报到，${properTitle()}。”这些佣兵——不，是圣殿骑士团——得到了很好的照顾。他们每人都分到一套不错的公寓、一名新近被奴役的仆人，以及一套配备最新武器的原型盔甲，并披着印有上帝标志的斗篷。这一创新的消息如野火般传遍自由城市<span class="green">。</span>`;
		}
		function FSDegradationist() {
			setConsequences("Immortals");
			return `你请求与佣兵队长会面，并提出一份你们之间为期${V.PC.refreshment}的新合同提案。他审阅条款时，先是面露怀疑，随后惊讶，接着产生兴趣，最后大笑起来。“${properTitle()}，”他说，“你根本想象不到这会有多好玩。”他起身向你短促地鞠了一躬。“总督向您报到，${properTitle()}。”这些佣兵——不，是不死军——得到了很好的照顾。他们每人都分到一套不错的公寓、一名新近被奴役的仆人，以及一套配备最新武器的原型盔甲，还配有不止一把凶险的弯刀。这一创新的消息如野火般传遍自由城市<span class="green">。</span>`;
		}
		function FSAssetExpansionist() {
			setConsequences("Vast Legions");
			return `你请求与雇佣兵队长会面，并提出一份关于在${V.PC.refreshment}期间你们之间新合同的提案。他审阅条款时，先是怀疑，然后惊讶，接着感兴趣，最后大笑起来。“${properTitle()}，”他说，“你根本想象不到这会有多好玩。”他起身向你微微鞠躬。“浩瀚军团前来报到，${properTitle()}。”这些雇佣兵——不，是浩瀚军团——得到了很好的照顾。他们每人分到一间不错的公寓、一名新近被奴役的仆人，以及一套笨重、装甲厚重的原型护甲。这一创新的消息在自由城市<span class="green">如野火般传开。</span>`;
		}
		function FSTransformationFetishist() {
			setConsequences("Surgical Corps");
			return `你请求与雇佣兵队长会面，并提出一份关于在${V.PC.refreshment}期间你们之间新合同的提案。他审阅条款时，先是怀疑，然后惊讶，接着感兴趣，最后大笑起来。“${properTitle()}，”他说，“你根本想象不到这会有多好玩。”他起身向你微微鞠躬。“军医长前来报到，${properTitle()}。”这些雇佣兵——不，是外科军团——得到了很好的照顾。他们每人分到一间不错的公寓、一名新近被奴役的仆人，以及一套配备最新医疗设备的原型护甲。这一创新的消息在自由城市<span class="green">如野火般传开。</span>`;
		}
		function FSGenderRadicalist() {
			setConsequences("Inglorious Bitches");
			return `你请求与雇佣兵队长会面，并提出一份关于在${V.PC.refreshment}期间你们之间新合同的提案。他审阅条款时，先是怀疑，然后惊讶，接着感兴趣，最后大笑起来。“${properTitle()}，”他说，“你根本想象不到这会有多好玩。”他起身向你微微鞠躬。“看来这让我成了个婊子，${properTitle()}。”这些雇佣兵——不，是无耻婊子——得到了很好的照顾。他们每人分到一间不错的公寓、一名新近被奴役的仆人，以及一套涂满俗艳霓虹漆的原型护甲。这一创新的消息在自由城市<span class="green">如野火般传开。</span>`;
		}
		function FSGenderFundamentalist() {
			setConsequences("Thousand Sons");
			return `你请求与雇佣兵队长会面，并提出一份关于在${V.PC.refreshment}期间你们之间新合同的提案。他审阅条款时，先是怀疑，然后惊讶，接着感兴趣，最后大笑起来。“${properTitle()}，”他说，“你根本想象不到这会有多好玩。”他起身向你微微鞠躬。“众神之父前来报到，${properTitle()}。”这些雇佣兵——不，是千子——得到了很好的照顾。他们每人分到一间不错的公寓、一名新近被奴役的仆人、一间私人健身房，以及一套可在穿戴者死亡时保存其基因样本的原型护甲。这一创新的消息在自由城市<span class="green">如野火般传开。</span>`;
		}
		function FSRepopulationFocus() {
			setConsequences("未生者的守护者");
			return `你请求与雇佣兵队长会面，并就${V.PC.refreshment}提出一份你与他之间的新合约提议。他审阅条款时，先是面露怀疑，继而惊讶，接着显出兴趣，最后大笑起来。“${properTitle()}，”他说，“你根本不知道这会多么有趣。”他起身向你微微鞠躬。“胎儿守护者报到，${properTitle()}。”这些雇佣兵——不，是未生者守护者——得到了妥善的照料。他们每人分到一套不错的公寓，男性配有三名能生育的女奴，女性则有保障的产假，还有一套原型盔甲，其设计即使怀孕最重的雇佣兵也能让孩子安然无恙。这一创举的消息<span class="green">像野火一样传遍了自由城市。</span>`;
		}
		function FSRestart() {
			setConsequences("Shadowed Hand");
			return `你请求与雇佣兵队长会面，并就${V.PC.refreshment}提出一份你与他之间的新合约提议。他审阅条款时，先是面露怀疑，继而惊讶，接着显出兴趣，最后大笑起来。“${properTitle()}，”他说，“你根本不知道这会多么有趣。”他起身向你微微鞠躬。“你的右手报到，${properTitle()}。”这些雇佣兵——不，是社会精英的暗影之手——得到了妥善的照料。他们每人分到一套豪华公寓、一名自选的奴隶、任何他们想得到的奢侈品，还有一套配备最新武器与防御的原型盔甲。这一创举的消息<span class="green">像野火一样传遍了自由城市。</span>`;
		}
		function FSPhysicalIdealist() {
			setConsequences("Asgardians");
			return `你请求与雇佣兵队长会面，并就${V.PC.refreshment}提出一份你与他之间的新合约提议。他审阅条款时，先是面露怀疑，继而惊讶，接着显出兴趣，最后大笑起来。“${properTitle()}，”他说，“你根本不知道这会多么有趣。”他起身向你微微鞠躬。“仇锤报到，${properTitle()}。”这些雇佣兵——不，是阿斯加德人——得到了妥善的照料。他们每人分到一套不错的公寓、一名刚被奴役的仆人、一间私人健身房，还有一套配备最新武器的原型盔甲。这一创举的消息<span class="green">像野火一样传遍了自由城市。</span>`;
		}
		function FSHedonisticDecadence() {
			setConsequences("Tasters");
			return `你要求与你的佣兵队长会面，并就你们之间的一份新合同提出提案，内容涉及 ${V.PC.refreshment}. 他审阅条款时，先是露出怀疑的神色，接着惊讶，然后感兴趣，最后爆发出一阵大笑。 "${properTitle()}," he says, "you have no idea how fun this is going to be." 他站起身，向你微微鞠了一躬。 "Lead Foodie reporting for duty, ${properTitle()}." The mercenaries — no, the Tasters — are well looked after. They are each assigned a comfy apartment, a freshly enslaved, plush servant, all the food and drink they can want (while off duty), and a suit of self-propelling prototype armor designed for maximum comfort without sacrificing protection. Word of the innovation runs through the Free Cities <span class="green">like wildfire.</span>`;
		}
		function FSSupremacist() {
			setConsequences("鲜血骑士团");
			return `你请求与雇佣兵队长会面，并就${V.PC.refreshment}提出一份你与他之间的新合约提议。他审阅条款时，先是面露怀疑，继而惊讶，接着显出兴趣，最后大笑起来。“${properTitle()}，”他说，“你根本不知道这会多么有趣。”他起身向你微微鞠躬。“血之骑士报到，${properTitle()}。”这些雇佣兵——不，是血之骑士——得到了妥善的照料。他们每人分到一套不错的公寓、三名刚被奴役的低等种族仆人，还有一套配备最新武器的原型盔甲。这一创举的消息<span class="green">像野火一样传遍了自由城市。</span>`;
		}
		function FSSubjugationist() {
			setConsequences("净化骑士团");
			return `你要求与雇佣兵队长会面，并就${V.PC.refreshment}期间你们之间的新合同提出方案。他审阅条款时，先是怀疑，继而惊讶，然后感兴趣，最后大笑起来。“${properTitle()}，”他说，“你根本不知道这会有多好玩。”他起身向你短鞠一躬。“净化骑士团报到，${properTitle()}。”雇佣兵——不，净化骑士团——得到了妥善照料。他们每人分到一套不错的公寓、三名新近奴役的劣等种族仆从，以及一套配备最新武器的原型装甲。这项创新的消息在自由城市中<span class="green">如野火般蔓延。</span>`;
		}
		function FSPaternalist() {
			setConsequences("Wardens");
			return `你请求与佣兵队长会面，并提出了一份重新设计你们之间合同的方案。他审阅条款时，先是面露怀疑，接着惊讶，然后产生兴趣，最后突然大笑起来。“${properTitle()}，”他说，“你根本想象不到这会有多好玩。”他站起身，向你短促地鞠了一躬。“第一守望者前来报到，${properTitle()}。”这些佣兵——不，是守望者——得到了妥善的照料。他们每人都分到了一套不错的公寓、一名刚被奴役的仆人，以及一套配备了最新武器和可折叠防暴盾牌的原型装甲。这一创新的消息<span class="green">如野火般传遍了自由之城。</span>`;
		}
		function FSIntellectualDependency() {
			setConsequences("Shepherds");
			return `你要求与雇佣兵队长会面，并就${V.PC.refreshment}期间你们之间的新合同提出方案。他审阅条款时，先是怀疑，继而惊讶，然后感兴趣，最后大笑起来。“${properTitle()}，”他说，“你根本不知道这有多急需。前几天我看到六个无脑美人围着一部坏掉的电梯等。一小时后我路过时，她们还在等。”他起身向你短鞠一躬。“迟缓者的牧羊人报到，${properTitle()}。”雇佣兵——不，牧羊人——得到了妥善照料。他们每人分到一套不错的公寓、一名非常饥渴的仆从来满足他们的情欲，以及一套配备最新武器和一堆用来引诱迷途奴隶的玩具的原型装甲。这项创新的消息在自由城市中<span class="green">如野火般蔓延。</span>`;
		}
		function FSSlaveProfessionalism() {
			setConsequences("Geniuses");
			return `你要求与雇佣兵队长会面，并就${V.PC.refreshment}期间你们之间的新合同提出方案。他审阅条款时，先是怀疑，继而惊讶，然后感兴趣，最后大笑起来。“${properTitle()}，”他说，“你根本不知道这会有多好玩。”他起身向你短鞠一躬。“首席大脑报到，${properTitle()}。”雇佣兵——不，天才们——得到了妥善照料。他们每人分到一套不错的公寓、一名技艺娴熟的交际花，以及一套配备尖端武器和战斗系统的原型装甲。这项创新的消息在自由城市中<span class="green">如野火般蔓延。</span>`;
		}
		function FSBodyPurist() {
			setConsequences("Purifiers");
			return `你要求与雇佣兵队长会面，并就${V.PC.refreshment}期间你们之间的新合同提出方案。他审阅条款时，先是怀疑，继而惊讶，然后感兴趣，最后大笑起来。“${properTitle()}，”他说，“你根本不知道这会有多好玩。”他起身向你短鞠一躬。“净化大师报到，${properTitle()}。”雇佣兵——不，净化者——得到了妥善照料。他们每人分到一套不错的公寓、一名新近奴役的仆从，以及一套配备净化火焰喷射器的原型装甲。这项创新的消息在自由城市中<span class="green">如野火般蔓延。</span>`;
		}
		function FSSlimnessEnthusiast() {
			setConsequences("Abstemious");
			return `你借着${V.PC.refreshment}的机会，向雇佣兵队长提出了一份双方新合同的提案。他审阅条款时，先是露出怀疑的神色，接着惊讶，然后来了兴趣，最后大笑起来。“${properTitle()}，”他说，“你根本想象不到这会有多好玩。”他起身，向你微微鞠了一躬。“禁欲领主前来报到，${properTitle()}。”那些雇佣兵——不，应该叫禁欲者——得到了妥善照料。他们每人都分到一套漂亮的公寓、一名新近为奴的仆从，以及一套线条流畅、配备先进束缚武器的原型装甲。这一创新的消息<span class="green">如野火般传遍自由城市。</span>`;
		}
		function FSPetiteAdmiration() {
			setConsequences("Caretakers");
			return `你借着${V.PC.refreshment}的机会，向雇佣兵队长提出了一份双方新合同的提案。他审阅条款时，先是露出怀疑的神色，接着惊讶，然后来了兴趣，最后大笑起来。“${properTitle()}，”他说，“你根本想象不到这会有多好玩。”他起身，向你微微鞠了一躬。“我准备好为咱们的小玩具们开路，${properTitle()}。”那些雇佣兵——不，应该叫照护者——得到了妥善照料。他们每人都分到一套漂亮的公寓、三名小巧的仆从，以及一套能在需要时携带多名娇小奴隶的原型装甲。这一创新的消息<span class="green">如野火般传遍自由城市。</span>`;
		}
		function FSStatuesqueGlorification() {
			setConsequences("Titans");
			return `你借着${V.PC.refreshment}的机会，向雇佣兵队长提出了一份双方新合同的提案。他审阅条款时，先是露出怀疑的神色，接着惊讶，然后来了兴趣，最后大笑起来。“${properTitle()}，”他说，“你根本想象不到这会有多好玩。”他起身，向你微微鞠了一躬。“至高泰坦前来报到，${properTitle()}。”那些雇佣兵——不，应该叫泰坦——得到了妥善照料。他们每人都分到一套漂亮的公寓、一名新近为奴的仆从，以及一套高耸庞大的原型装甲，好让他们彰显存在感。这一创新的消息<span class="green">如野火般传遍自由城市。</span>`;
		}
		function FSPastoralist() {
			setConsequences("Rangers");
			return `你借着${V.PC.refreshment}的机会，向雇佣兵队长提出了一份双方新合同的提案。他审阅条款时，先是露出怀疑的神色，接着惊讶，然后来了兴趣，最后大笑起来。“${properTitle()}，”他说，“你根本想象不到这会有多好玩。”他起身，向你微微鞠了一躬。“首席游侠前来报到，${properTitle()}。”那些雇佣兵——不，应该叫游侠——得到了妥善照料。他们每人都分到一套漂亮的公寓、一名新近为奴的仆从，以及一套配备最新武器的原型装甲——腰间还挂着一把大得难以置信的左轮手枪。这一创新的消息<span class="green">如野火般传遍自由城市。</span>`;
		}
		/** unlock Continue button */
		function unlock() {
			V.nextButton = "Continue";
			App.Utils.updateUserButton();
		}
	}
};
