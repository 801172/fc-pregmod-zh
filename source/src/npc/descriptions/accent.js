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
			accent = either("a beautiful", "a distinctive", "an intriguing", "a light", "a lovely", "a mild", "a pleasant", "a rich", "a slight", "a smooth");
			r.push(`${He}用${accent}说着${V.language}`);
			if (slave.nationality !== "Stateless" && slave.nationality !== V.language) {
				r.push(aNational(slave.nationality));
			}
			if (slave.rules.speech === "accent elimination") {
				r.push(`口音，规则鼓励 ${him} 加以抑制。`);
			} else if (V.language === "Japanese" && FutureSocieties.isActive('FSEdoRevivalist')) {
				r.push(`口音，社会对此感到不快。`);
			} else {
				r.push(`accent.`);
			}
		} else if (slave.accent === 2) {
			accent = either("a broad", "a harsh", "a heavy", "an intense", "a marked", "a noticeable", "a rough", "a significant", "a stressed", "a strong", "a thick");
			r.push(`${He} 用${accent} ${aNational(slave.nationality)} 口音说着${V.language}，这种口音可能很难`);
			if (slave.rules.speech === "accent elimination") {
				r.push(`理解，而规则也鼓励${him}努力压制这一点。`);
			} else {
				r.push(`understand.`);
			}
		} else {
			r.push(`${He}很少说${V.language}，但能听懂足够的内容来接受命令。`);
		}
	}
	return r.join(" ");
};
