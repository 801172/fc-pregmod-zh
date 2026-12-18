/**
 * @returns {FC.EndWeek.FacilityReport}
 */
App.EndWeek.rulesAssistantReport = function() {
	const frag = $(document.createDocumentFragment());
	const lines = [];
	for (const slave of getSlaves().values()) {
		if (slave.useRulesAssistant === 1) {
			try {
				lines.push(DefaultRules(slave));
			} catch (e) {
				console.log("规则评估中抛出异常：", slave, e);
				lines.push(`<p><span class="error">执行规则助手时针对${SlaveFullName(slave)}抛出异常："${e.message}"。你的某条规则可能已经损坏。</span></p>`);
			}
		}
	}
	if (V.experimental.raSortOutput === 1) {
		// We destroy <br> formatting and treat all lines as sortable, output is a-z sorted.
		lines
		  .flatMap((line) => line.split('<br>')) // Split <br> as well
		  .filter((line) => line.trim() !== '') // Remove empty lines
		  .sort() // Sort
		  .forEach((line) => { frag.append(`${line}<br>`); }); // Re-assemble
	} else {
		// Don't do anything, default as-is output.
		lines.forEach((line)=>{ frag.append(line); });
	}
	return {
		before: frag[0],
		slaves: [],
		after: new DocumentFragment(),
	};
};
