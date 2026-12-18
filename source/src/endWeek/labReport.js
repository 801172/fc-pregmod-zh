/**
 * @returns {FC.EndWeek.FacilityReport}
 */
App.EndWeek.labReport = function() {
	const frag = document.createDocumentFragment();
	let r = [];
	if (V.researchLab.hired + V.researchLab.menials > 0) {
		if (V.researchLab.tasks.length === 0) {
			const cash = (V.researchLab.speed * 90);
			r.push(`由于实验室目前没有在做任何项目，它承接外包工作，为你赚取<span class="yellowgreen">${cashFormat(cash)}。</span>`);
			cashX(cash, "lab");
		} else {
			let work = V.researchLab.speed;
			while (work > 0) {
				const task = V.researchLab.tasks[0];
				if (!task) {
					const cash = Math.round(work * 90);
					work = 0;
					r.push(`<br>你的实验室<span class="positive">完成了所有项目。</span> 剩余时间用于合同工作，为你赚取 <span class="yellowgreen">${cashFormat(cash)}。</span>`);
					cashX(cash, "lab");
				} else if (work < task.workLeft) {
					task.workLeft -= work;
					work = 0;
					r.push(`实验室在<span class="yellow">${addA(App.Data.prosthetics[task.id].name)}上继续${task.type === "research" ? "research" : "work"}。</span> 大约需要${numberWithPluralNonZero(Math.floor(task.workLeft / V.researchLab.speed) + 1, "week")}才能完成。`);
				} else {
					work -= task.workLeft;
					r.push(`你的实验室人员<span class="positive">完成了</span>他们的`);
					switch (task.type) {
						case "research":
							V.prosthetics[task.id].research = 1;
							r.push(`${App.Data.prosthetics[task.id].name} 研究项目。`);
							break;
						case "craft":
							V.prosthetics[task.id].amount += 1;
							r.push(`${App.Data.prosthetics[task.id].name} 建设项目。`);
							break;
						case "craftFit":
							task.workLeft = 0;
							V.adjustProsthetics.push(task);
							r.push(`为${SlaveFullName(getSlave(task.slaveID))}建造${addA(App.Data.prosthetics[task.id].name)}的项目。`);
							break;
					}
					V.researchLab.tasks.shift();
				}
				r.push(`<br>`);
			}
		}
	} else if (V.researchLab.tasks.length > 0) {
		r.push(`<span class="note">没有研究员，你的任务永远无法完成。</span>`);
	}
	return {
		before: $(frag).append(r.join(' '))[0],
		slaves: [],
		after: new DocumentFragment(),
	};
};
