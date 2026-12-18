/**
 * @param {FC.SlaveState} slave
 * @returns {string}
 */
App.Desc.name = function(slave) {
	const r = [];
	const {
		he, him, his, He
	} = getPronouns(slave);
	if (slave.slaveName !== slave.birthName || slave.slaveSurname !== slave.birthSurname) {
		let nameLoss = 0;
		if (slave.fuckdoll === 0) {
			if (slave.slaveName !== slave.birthName && slave.slaveSurname !== slave.birthSurname && slave.slaveSurname !== 0) {
				r.push(`${SlaveFullName(slave)}不是${his}原本的全名；`);
				if (slave.birthName === "" || slave.birthSurname === "") {
					r.push(`然而，无论那是什么，都已经永远消失了。`);
					nameLoss = 1;
				}
			} else if (slave.slaveName !== slave.birthName) {
				r.push(`${slave.slaveName} 不是 ${his} 原来的名字；`);
				if (slave.birthName === "") {
					r.push(`然而，无论那是什么，都已经永远消失了。`);
					nameLoss = 1;
				}
			} else if (slave.slaveSurname !== slave.birthSurname) {
				if (slave.slaveSurname === 0 && slave.birthSurname === "") {
					r.push(`${He} 曾经有过姓氏；但无论那是什么，都已永远失传了。`);
					nameLoss = 1;
				} else if (slave.slaveSurname !== 0) {
					r.push(`${slave.slaveSurname}不是${his}原来的姓氏；`);
					if (slave.birthSurname === "") {
						r.push(`然而，无论那是什么，都已经永远消失了。`);
						nameLoss = 1;
					}
				} else {
					nameLoss = 1;
				}
			}
			if (slave.birthName === "" && slave.birthSurname === "") {
				r.push(`${He}几乎没有别的选择，只能使用你给${him}起的任何名字。`);
			} else {
				if (slave.slaveName === slave.birthName && slave.birthSurname === "") {
					// deadend
				} else if (slave.slaveSurname === slave.birthSurname && slave.birthName === "") {
					if (slave.career === "a Futanari Sister") {
						r.push(`${He}在加入扶她姐妹会时舍弃了${his}本名，而${he}与他们从未透露过那可能是什么。`);
					} else {
						r.push(`${He} 不由自主地使用 ${his} 奴隶名字，别无选择。`);
					}
				} else {
					if (nameLoss === 1) {
						r.push(`${He}`);
					} else {
						r.push(`${he}`);
					}
					if (slave.devotion > 95) {
						r.push(`喜爱${his}的奴隶名字，并假装已经忘了${he}曾经叫过`);
					} else if (slave.devotion > 50) {
						r.push(`自动使用${his}的奴隶名，毫不显露${he}曾被这样称呼过`);
					} else if (slave.devotion > 20) {
						r.push(`使用 ${his} 的奴隶名，尽管曾经被称为`);
					} else if (slave.devotion >= -20) {
						r.push(`犹豫地使用${his}的奴隶名字，因为${he}曾经叫作`);
					} else if (slave.devotion >= -50) {
						r.push(`满怀怨恨地使用${his}的奴隶名，因为${he}更喜欢${his}原来的名字，`);
					} else {
						r.push(`只在被持续惩罚时使用${his}的奴隶名字，因为${he}觉得${his}的真实名字是`);
					}
					if (slave.slaveName !== slave.birthName && slave.slaveSurname !== slave.birthSurname) {
						r.push(`${SlaveFullBirthName(slave)}.`);
					} else if (slave.slaveName !== slave.birthName && slave.birthName !== "") {
						if (slave.slaveName.endsWith(slave.birthName)) {
							r.push(`just plain`);
						}
						r.push(`${slave.birthName}.`);
					} else if (slave.slaveSurname !== slave.birthSurname) {
						r.push(`${slave.birthSurname}.`);
					}
				}
			}
			if (slave.slaveSurname === 0) {
				r.push(`${He} 作为奴隶没有姓氏，${he}`);
				if (slave.devotion > 95) {
					r.push(`loves.`);
				} else if (slave.devotion > 50) {
					r.push(`likes.`);
				} else if (slave.birthSurname === "") {
					r.push(`is indifferent to.`);
				} else if (slave.devotion > 20) {
					r.push(`accepts.`);
				} else if (slave.devotion >= -20) {
					r.push(`tolerates.`);
				} else if (slave.devotion >= -50) {
					r.push(`resents.`);
				} else {
					r.push(`讨厌。`);
				}
			}
		} else {
			r.push(`${SlaveFullName(slave)}不是${his}的原名：${he}曾经被称为${SlaveFullBirthName(slave)}。`);
		}
	}

	return r.join(" ");
};
