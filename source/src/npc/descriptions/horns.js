/**
 * @param {FC.SlaveState} slave
 * @returns {string}
 */
App.Desc.horns = function(slave) {
	const r = [];
	const {
		he, his, He
	} = getPronouns(slave);
	if (slave.horn === "curved succubus horns") {
		r.push(`${He} has`);
		if (slave.face > 40) {
			r.push(`威严的${slave.hornColor}犄角从${his}后脑伸出并向前弯曲，看起来几乎像一顶王冠。`);
		} else if (slave.face > 0) {
			r.push(`威风凛凛的 ${slave.hornColor} 只角从 ${his} 后脑突出，并优美地向前弯曲。`);
		} else {
			r.push(`可怕的 ${slave.hornColor} 角从 ${his} 后脑突出，威胁地向前弯曲。`);
		}
	} else if (slave.horn === "backswept horns") {
		if (slave.face > 40) {
			r.push(`雄伟的${slave.hornColor}角从${his}头部前方突出并向后弯曲，宛如某种王室头饰。`);
		} else if (slave.face > 0) {
			r.push(`一对气势威严的${slave.hornColor}犄角，从${his}额头前方突出，向后弯曲的弧度优美。`);
		} else {
			r.push(`可怕的${slave.hornColor}犄角从${his}的头部前方突出，向后弯曲，看起来像某种扭曲的头盔。`);
		}
	} else if (slave.horn === "cow horns") {
		r.push(`${He}的${his}头两侧长着两只${slave.hornColor}${App.Utils.translate("cow")}角；它们急剧向上弯曲。`);
	} else if (slave.horn === "two long oni horns") {
		r.push(`${He} 有两根长长的${slave.hornColor}角，从${his}中笔直向上伸出。`);
		if (slave.devotion > 20) {
			r.push(`额头；${he} 自豪地抬起它们。`);
		} else {
			r.push(`forehead.`);
		}
	} else if (slave.horn === "one long oni horn") {
		r.push(`${He}有一根长长的${slave.hornColor}角从${his}直直竖起`);
		if (slave.devotion > 20) {
			r.push(`额头；${he} 自豪地将其抬起`);
		} else {
			r.push(`forehead.`);
		}
	} else if (slave.horn === "small horns") {
		r.push(`${He}的${his}脑袋上探出可爱的小${slave.hornColor}角。`);
	}
	return r.join(" ");
};
