const CAREER_CN = { "a noblewoman": "贵族女士", "a Bodyguard": "保镖", "a slave": "奴隶", "a whore": "妓女", "a student": "学生", "a nurse": "护士", "a teacher": "教师", "a maid": "女仆", "a masseuse": "按摩师", "a dancer": "舞者", "a model": "模特", "a artist": "艺术家", "an athlete": "运动员", "a doctor": "医生", "a lawyer": "律师", "a soldier": "士兵", "a chef": "厨师", "a secretary": "秘书", "a singer": "歌手", "a actress": "演员" };
function careerCn(c) { return CAREER_CN[c] || c; }

/**
 * @param {FC.SlaveState} slave
 * @returns {string}
 */
App.Desc.career = function(slave) {
	let fcs = App.Entity.facilities;
	const r = [];
	const {
		he, him, his, He, himself
	} = getPronouns(slave);
	const career = convertCareer(slave);

	if (slave.fuckdoll === 0) {
		if (slave.career ==="a slave") {
			r.push(`${He} 在你获得 ${him} 之前很久就是奴隶了。`);
		} else if (slave.career ==="a slave since birth") {
			r.push(`${He}${his} 一生都是你的奴隶。`);
		} else if (slave.career ==="a meat toilet" || slave.career ==="a cum dump") {
			r.push(`${He} 将 ${himself} 看作一个精液容器。`);
		} else if (slave.career ==="a dairy cow") {
			r.push(`${He}被击垮到相信${he}不过是一头用来挤奶和配种的奶牛。`);
		} else if (slave.career ==="a breeding bull") {
			r.push(`${He}已被驯服得深信${he}不过是一头注定要让肥沃子宫怀上小牛的种牛。`);
		} else if (slave.career ==="a breeder") {
			r.push(`在你获得${him}之前，${he}是一个繁殖奴隶。`);
		} else if (slave.career ==="a bioreactor") {
			r.push(`${He}曾在工业化奶牛场当过奶牛，这段经历给${him}留下了深刻印记。`);
		} else {
			r.push(`在${he}成为奴隶之前，${he}曾是`);
			if (App.Data.Careers.Leader.bodyguard.includes(slave.career)) {
				r.push(`${careerCn(career)}，让 ${him} 有成为保镖的潜质。`);
			} else if (App.Data.Careers.Leader.wardeness.includes(slave.career)) {
				r.push(`${careerCn(career)}，使${him}有潜力成为女看守，供`);
				if (!fcs.cellblock.established) {
					r.push(`一个牢房。`);
				} else {
					r.push(`${fcs.cellblock.name}.`);
				}
			} else if (App.Data.Careers.Leader.attendant.includes(slave.career)) {
				r.push(`${careerCn(career)}，使${him}有潜力成为侍从，供`);
				if (V.spa === 0) {
					r.push(`一个温泉。`);
				} else {
					r.push(`${V.spaName}.`);
				}
			} else if (App.Data.Careers.Leader.matron.includes(slave.career)) {
				r.push(`${careerCn(career)}，使${him}具备成为舍监的潜力，效力于`);
				if (V.nursery === 0 && V.nurseryCribs === 0) {
					r.push(`一个育婴室。`);
				} else {
					r.push(`${V.nurseryName}.`);
				}
			} else if (App.Data.Careers.Leader.nurse.includes(slave.career)) {
				r.push(`${careerCn(career)}，使${him}具备成为护士的潜力，效力于`);
				if (V.clinic === 0) {
					r.push(`一个诊所。`);
				} else {
					r.push(`${V.clinicName}.`);
				}
			} else if (App.Data.Careers.Leader.schoolteacher.includes(slave.career)) {
				r.push(`${careerCn(career)}，使${him}有潜力成为学校教师，供`);
				if (V.schoolroom === 0) {
					r.push(`一个教室。`);
				} else {
					r.push(`${V.schoolroomName}.`);
				}
			} else if (App.Data.Careers.Leader.stewardess.includes(slave.career)) {
				r.push(`${careerCn(career)}，使${him}有潜力成为女管家，供`);
				if (!App.Entity.facilities.servantsQuarters.established) {
					r.push(`一间仆人的住处。`);
				} else {
					r.push(`${App.Entity.facilities.servantsQuarters.name}.`);
				}
			} else if (App.Data.Careers.Leader.milkmaid.includes(slave.career)) {
				r.push(`${careerCn(career)}，使${him}具备成为挤奶女工的潜力，效力于`);
				if (V.dairy === 0) {
					r.push(`一个奶牛场。`);
				} else {
					r.push(`${V.dairyName}.`);
				}
			} else if (App.Data.Careers.Leader.farmer.includes(slave.career)) {
				r.push(`${careerCn(career)}，使${him}具备成为农民的潜力，效力于`);
				if (V.farmyard === 0) {
					r.push(`一个农场。`);
				} else {
					r.push(`${V.farmyardName}.`);
				}
			} else if (App.Data.Careers.Leader.madam.includes(slave.career)) {
				r.push(`${careerCn(career)}，使${him}具备成为老鸨的潜力，效力于`);
				if (V.brothel === 0) {
					r.push(`一家妓院。`);
				} else {
					r.push(`${V.brothelName}.`);
				}
			} else if (App.Data.Careers.Leader.DJ.includes(slave.career)) {
				r.push(`${careerCn(career)}，使${him}具备成为DJ的潜力，效力于`);
				if (V.club === 0) {
					r.push(`一家俱乐部。`);
				} else {
					r.push(`${V.clubName}.`);
				}
			} else if (App.Data.Careers.Leader.HG.includes(slave.career)) {
				r.push(`${careerCn(career)}，使${him}有潜力成为女班长。`);
			} else if (App.Data.Careers.Leader.recruiter.includes(slave.career)) {
				r.push(`${careerCn(career)}，让 ${him} 有成为招募者的潜质。`);
			} else if (App.Data.Careers.General.entertainment.includes(slave.career)) {
				r.push(`${careerCn(career)}，使${him}在娱乐方面略有优势。`);
			} else if (App.Data.Careers.General.whore.includes(slave.career)) {
				r.push(`${careerCn(career)}，使 ${him} 在性交易中略占优势。`);
			} else if (App.Data.Careers.General.grateful.includes(slave.career)) {
				r.push(`${careerCn(career)}，好让 ${he} 记住那是什么感觉`);
				if (slave.career ==="a prisoner") {
					r.push(`没有人照看你。`);
				} else {
					r.push(`拥有挨饿的自由。`);
				}
			} else if (App.Data.Careers.General.menial.includes(slave.career)) {
				r.push(`${careerCn(career)}，使${him}因服从命令而获得经验。`);
			} else if (App.Data.Careers.General.servant.includes(slave.career)) {
				r.push(`${careerCn(career)}，使${him}在家务方面略有优势。`);
			} else {
				r.push(`${careerCn(career)}.`);
			}
		}
		if (V.week - slave.weekAcquired >= 20 && slave.skill.entertainment >= 100) {
			if (!App.Data.Careers.General.entertainment.includes(slave.career)) {
				r.push(`${He}积累了足够的经验，和任何专业人士一样有魅力`);
				if (slave.counter.oral + slave.counter.anal + slave.counter.vaginal + slave.counter.mammary + slave.counter.penetrative > 1000) {
					r.push(`表演者，而且已经被操过那么多次，以至于一个自由的性工作者也教不了 ${him} 什么。`);
				} else {
					r.push(`表演者。`);
				}
			}
		} else if (slave.counter.oral + slave.counter.anal + slave.counter.vaginal + slave.counter.mammary + slave.counter.penetrative > 1000) {
			if (!App.Data.Careers.General.whore.includes(slave.career)) {
				r.push(`${He} 被操了太多次，以至于一个自由的妓女都能教 ${him} 没有什么可学的了。`);
			}
		}
	}

	const careerMap = [
		{prop: "头女孩", val: "一位班长"},
		{prop: "招募者", val: "一名招募者"},
		{prop: "保镖", val: "一名保镖"},
		{prop: "madam", val: "一名夫人"},
		{prop: "DJ", val: "a DJ"},
		{prop: "nurse", val: "一名护士"},
		{prop: "教师", val: "一名教师"},
		{prop: "随从", val: "一名服务员"},
		{prop: "女管家", val: "一名女管家"},
		{prop: "空姐", val: "一名空姐"},
		{prop: "挤奶女工", val: "一名挤奶女工"},
		{prop: "农民", val: "一名农民"},
		{prop: "女监护人", val: "一名女监护人"},
		{prop: "仆人", val: "一名仆人"},
		{prop: "表演者", val: "一名表演者"},
		{prop: "whore", val: "一个妓女"}
	];
	const careersArray = careerMap.filter((o) => (slave.skill[o.prop] >= Constant.MASTERED_XP)).map((o) => o.val);
	if (careersArray.length > 0) {
		r.push(`${He}有作为${toSentence(careersArray)}的工作经验。`);
	}
	return r.join(" ");
};
