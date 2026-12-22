const ACCENT_LANG_CN = { "English": "英语", "Japanese": "日语", "Chinese": "中文", "French": "法语", "Spanish": "西班牙语", "German": "德语", "Russian": "俄语", "Italian": "意大利语", "Korean": "韩语", "Portuguese": "葡萄牙语", "Arabic": "阿拉伯语", "Dutch": "荷兰语", "Swedish": "瑞典语", "Polish": "波兰语", "Turkish": "土耳其语" };
const ACCENT_NAT_CN = { "British": "英国", "American": "美国", "Chinese": "中国", "Japanese": "日本", "French": "法国", "German": "德国", "Spanish": "西班牙", "Russian": "俄罗斯", "Italian": "意大利", "Korean": "韩国", "Irish": "爱尔兰", "Scottish": "苏格兰", "Canadian": "加拿大", "Australian": "澳大利亚", "Indian": "印度", "Mexican": "墨西哥", "Brazilian": "巴西", "Swedish": "瑞典", "Dutch": "荷兰", "Polish": "波兰", "Turkish": "土耳其", "Stateless": "无国籍" };
function accentLangCn(x) { return ACCENT_LANG_CN[x] || x; }
function accentNatCn(x) { return ACCENT_NAT_CN[x] || x; }

/**
 * @param {FC.SlaveState} slave
 * @returns {string}
 */
App.Desc.accent = function(slave) {
	const r = [];
	const {
		him, He
	} = getPronouns(slave);
	let accent;
	if (slave.voice > 0 && slave.accent !== 0) {
		if (slave.accent === 1) {
			accent = either("动听的", "独特的", "令人着迷的", "轻的", "可爱的", "温和的", "悦耳的", "醇厚的", "轻微的", "平顺的");
			r.push(`${He}用${accent}说着${accentLangCn(V.language)}`);
			if (slave.nationality !== "Stateless" && slave.nationality !== V.language) {
				r.push(accentNatCn(slave.nationality));
			}
			if (slave.rules.speech === "accent elimination") {
				r.push(`口音，规则鼓励 ${him} 加以抑制。`);
			} else if (V.language === "Japanese" && FutureSocieties.isActive('FSEdoRevivalist')) {
				r.push(`口音，社会对此感到不快。`);
			} else {
				r.push(`口音。`);
			}
		} else if (slave.accent === 2) {
			accent = either("浓重的", "刺耳的", "沉重的", "充满激情的", "明显的", "显著的", "粗粝的", "明显的", "重音的", "强烈的", "浓厚的");
			r.push(`${He} 用${accent} ${accentNatCn(slave.nationality)} 口音说着${accentLangCn(V.language)}，这种口音可能很难`);
			if (slave.rules.speech === "accent elimination") {
				r.push(`理解，而规则也鼓励${him}努力压制这一点。`);
			} else {
				r.push(`理解。`);
			}
		} else {
			r.push(`${He}很少说${V.language}，但能听懂足够的内容来接受命令。`);
		}
	}
	return r.join(" ");
};
