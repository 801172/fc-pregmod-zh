/**
 *
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.Interact.fondleDick = function(slave) {
	const node = new DocumentFragment();
	let r = [];

	const {
		He, His,
		he, his, him
	} = getPronouns(slave);


	r.push(`你把${him}叫过来，好让你抚摸${his}`);
	if (slave.dick === 1) {
		r.push(`tiny dick`);
	} else if (slave.dick === 2) {
		r.push(`cute dick`);
	} else if (slave.dick === 3) {
		r.push(`dick`);
	} else if (slave.dick === 4) {
		r.push(`big dick`);
	} else if (slave.dick === 5) {
		r.push(`impressive dick`);
	} else if (slave.dick === 6) {
		r.push(`huge dick`);
	} else if (slave.dick === 7) {
		r.push(`gigantic dick`);
	} else if (slave.dick === 8) {
		r.push(`titanic dick`);
	} else if (slave.dick === 9) {
		r.push(`absurd dick`);
	} else if (slave.dick === 10) {
		r.push(`inhuman dick`);
	} else {
		r.push(`hypertrophied dick`);
	}
	r.push(`and`);
	if (slave.scrotum > 0) {
		if (slave.balls === 0) {
			r.push(`soft scrotum.`);
		} else if (slave.balls === 1) {
			r.push(`tiny balls.`);
		} else if (slave.balls === 2) {
			r.push(`cute balls.`);
		} else if (slave.balls === 3) {
			r.push(`睾丸。`);
		} else if (slave.balls === 4) {
			r.push(`large balls.`);
		} else if (slave.balls === 5) {
			r.push(`huge balls.`);
		} else {
			r.push(`monstrous balls.`);
		}
	} else {
		r.push(`soft perineum.`);
	}

	if (slave.vaginaTat === "tribal patterns") {
		r.push(`${his}腹部上的纹身确实很引人注目。`);
	} else if (slave.vaginaTat === "lewd crest") {
		r.push(`毕竟，${his}腹部的纹章会引人遐想。`);
	}

	if (slave.dick !== 0) {
		if (slave.piercing.vagina.weight > 1) {
			r.push(`金属在${his}的阴茎上闪闪发光。`);
		} else if (slave.piercing.vagina.weight === 1) {
			r.push(`金属在${his}阴茎的头部闪闪发光。`);
		}
	}

	if (slave.fetish === Fetish.MINDBROKEN) {
		r.push(`像玩偶一样，${he}呆呆地一动不动，看着你的手伸向${him}，却没有表现出任何真正的兴趣。你用手指轻轻沿着${his} ${dickDesc(slave)}描摹，然后温柔地用一只手握住它，并爱抚地用手沿着它的`);
		strokeAndSqueeze();
		if (!canAchieveErection(slave)) {
			r.push(`${His}的阴茎仍然疲软，无法变硬，你继续温柔地抚摸${his}柔软的阴茎，但${he}没有反应。`);
		} else {
			r.push(`${His}的阴茎在你手中像一根杆子一样坚硬，你继续沿着勃起的阴茎进行熟练的抚摸，但除了${his}的阴茎渗出的精液外，${he}没有反应。`);
		}
		r.push(`由于${he}已经精神崩溃，${his}对你的反应纯粹是生理性的，你的行为对${him}的精神没有任何影响。你把这个玩具留给你的另一个奴隶去清理和维护。`);
	} else if (isAmputee(slave)) {
		r.push(`由于${he}是四肢都被截肢的人，${he}就成为你的人体手指玩具。当${he}无助地躺在那里时，你将手伸向${him}。你轻轻用手指沿着${his}的${dickDesc(slave)}滑动，然后用一只手轻轻握住它，温柔地抚摸着它`);
		strokeAndSqueeze();
		if (!canAchieveErection(slave)) {
			r.push(`${His}的鸡巴仍然疲软，因为它无法变硬，你继续温柔地抚弄${his}柔软的鸡巴，但除了从${his}鸡巴里漏出的精乳外，${he}没有反应。`);
		} else {
			r.push(`${His}的阴茎在你手中像一根杆子一样坚硬，你继续沿着勃起的阴茎进行熟练的抚摸，但除了${his}的阴茎渗出的精液外，${he}没有反应。`);
		}
		r.push(`很快，${his}的动作表明${he}正在达到高潮。${He}颤抖着，随着${he}在你手中高潮，${his}的精液渗出。`);
		if (canSee(slave)) {
			r.push(`looking at`);
		} else {
			r.push(`facing`);
		}
		r.push(`你停下移动双手时发出的声音。你把你的玩具留给你的其他奴隶之一去清洁和维护。`);
	} else if (slave.fetish === Fetish.SUBMISSIVE && slave.fetishStrength > 60 && slave.fetishKnown === 1) {
		r.push(`${He}顺从地走过来，带着一丝顺从的微笑，把${his}的阴茎指向你。你用手指轻轻沿着${his} ${dickDesc(slave)}描摹，然后温柔地用一只手握住它，手沿着它的`);
		strokeAndSqueeze();
		standardStiffy();
		r.push(`很快，${his}的举动表明${he}正在达到高潮。${He}颤抖着，漏出${his}的精液，当${he}在你的手中高潮时，${He}羞愧地避开你的目光，而你开始清理自己。`);
	} else if (slave.devotion < -20) {
		r.push(`${He}显然不喜欢你抚摸${his}的阴茎的想法。${His}的下唇因恐惧而颤抖，${he}看着你的手朝${him}移动。${He}如果${he}想避免惩罚，就别无选择，只能服从。${He}在你轻柔地沿着${his}的${dickDesc(slave)}抚摸，然后用一只手温柔地握住它并轻柔地滑动时发出一声惊呼并颤抖起来。`);
		strokeAndSqueeze();
		standardStiffy();
		r.push(`${He}`);
		if (hasAnyArms(slave)) {
			r.push(`用 ${his} ${hasBothArms(slave) ? 抓住你的手腕`hands` : `hand`}`);
		} else {
			r.push(`撞上你的手臂`);
		}
		r.push(`并试图阻止它移动，但无法做到，尽管${his}努力地抵抗你。${He}咬住${his}的嘴唇，但${he}忍不住发出呜咽。很快，${he}颤抖着，漏出${his}的精液，当${he}在你的手中高潮时。${He}羞愧地看着你，当你停止移动双手并开始清理自己时。`);
	} else if (slave.fetish === "masochist" && slave.fetishStrength > 60 && slave.fetishKnown === 1) {
		r.push(`${He} 急忙走过来，站在你和你的桌子之间。你弯下身，而 ${he} 躺在桌子上，面朝上，${his} 的阴茎指向你。当你用手拍打 ${his} 的 ${dickDesc(slave)} 时，${He} 发出一声惊呼。你牢牢抓住它，用手指紧紧地挤压，同时用手沿着它的茎部滑动。`);
		if (slave.balls > 0) {
			r.push(`同时，你用另一只手扇了${his}的${ballDesc()}。`);
		}
		r.push(`你用手指、拇指和手掌紧紧包住${his}的阴茎，双手有节奏地撸动，起初缓慢，但逐渐加快动作速度。你偶尔用指间和拇指挤压、捏弄${his}阴茎的尖端和龟头。`);
		standardStiffy();
		r.push(`你粗暴的玩耍在 ${his} 的乳房和乳头上留下了红印，${he} 变得更加兴奋。很快，${his} 的动作表明 ${he} 正在达到高潮。${He} 抖动着，${he} 在你的手中高潮时，${his} 的精液渗出。${He} 用 ${his} 的手抚摸 ${his} 的阴茎和睾丸上的红印，${his} 的 ${slave.skin} 脸上露出狂喜的表情。${He} 在你收拾时深情地望着你，渴望着更多。`);
	} else if (slave.devotion <= 20) {
		r.push(`${He}默默服从，站在你面前，当你把手伸向${him}时。你用手指轻轻沿着${his} ${dickDesc(slave)}描摹，然后温柔地用一只手握住它，手沿着它的`);
		strokeAndSqueeze();
		standardStiffy();
		r.push(`${He}`);
		if (canSee(slave)) {
			r.push(`直视你的眼睛`);
		} else {
			r.push(`faces you`);
		}
		r.push(`furtively while ${he}`);
		if (hasAnyArms(slave)) {
			r.push(`抓住你的${hasBothArms(slave) ? `wrists` : `wrist`} with ${his} ${hasBothArms(slave) ? `hands` : `hand`},`);
		} else {
			r.push(`极其轻微地扭动${his}的臀部，`);
		}
		r.push(`正在配合你的手部动作。${He}呻吟并颤抖，渗出${his}的精液，随着${he}在你的手中达到高潮。${He}乖巧地看着你停下动作并清理自己。`);
	} else {
		r.push(`${He} 忠诚地走过来，给你一个热烈的吻。${He} 微笑，并将 ${his} 的阴茎指向你。你温柔地用手指沿着 ${his} 的 ${dickDesc(slave)} 滑动，然后轻轻地用一只手握住它，温柔地用手沿着它的茎部滑动`);
		strokeAndSqueeze();
		standardStiffy();
		r.push(`${He}苦苦哀求你不要停下。很快，${he}呻吟起来，${his}的动作表明${he}即将达到高潮。${He}颤抖着，漏出${his}的精液，随着${he}在你的手中高潮。${He}深情地望着你，当你停止手上的动作并开始清理时。`);
	}
	App.Events.addParagraph(node, r);
	return node;

	function ballDesc() {
		if (slave.scrotum === 0) {
			return `${his} 底座和 ${his} 肛门下方的柔软皮肤`;
		} else if (slave.balls === 1) {
			return `tiny balls`;
		} else if (slave.balls === 2) {
			return `small balls`;
		} else if (slave.balls === 3) {
			return `balls`;
		} else if (slave.balls === 4) {
			return `big balls`;
		} else if (slave.balls === 5) {
			return `lemon-sized balls`;
		} else if (slave.balls < 10) {
			return `fist-sized balls`;
		} else {
			return `hypertrophied balls`;
		}
	}

	function strokeAndSqueeze() {
		if (slave.balls > 0) {
			r.push(`肉棒，同时用另一只手托住${his}的${ballDesc()}。`);
		} else {
			r.push(`茎身的抚弄。`);
		}
		r.push(`你用手指、拇指和手掌牢牢包住${his}的阴茎，双手有节奏地套弄，起初缓慢，但逐渐加快动作速度。你偶尔用拇指和手指夹捏${his}的阴茎尖端和龟头。`);
	}

	function standardStiffy() {
		if (canAchieveErection(slave)) {
			r.push(`${His} 的阴茎在你手中变得坚硬如铁，你继续熟练地沿着勃起的阴茎滑动着。`);
		} else {
			r.push(`${His}的阴茎依旧疲软，无法硬起，而你继续温柔地抚摸着${his}柔软的阴茎。`);
		}
	}
};
