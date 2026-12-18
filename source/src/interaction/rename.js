/**
 * @param {FC.SlaveState} slave
 * @param {object} params
 * @param {string} [params.oldName] Their name before you renamed them by calling this function
 * @param {string} [params.oldSurname] Their surname before you renamed them by calling this function
 */
App.UI.SlaveInteract.rename = function(slave, {oldName = "", oldSurname = ""} = {}) {
	const r = [];
	const {
		He, he, His, his, him, girl, himself, wife
	} = getPronouns(slave);
	if (slave.slaveName === oldName && slave.slaveSurname === oldSurname) {
		return;
	} else {
		/* First time renaming reaction */
		if (slave.slaveName === "" || !(slave.hasOwnProperty("slaveName"))) {
			r.push(`${oldName} 在记录上总得有个称呼，所以 ${oldName} ${he} 保留了下来。`);
			slave.slaveName = oldName;
		} else if (slave.fetish === Fetish.MINDBROKEN) {
			r.push(`${slave.slaveName}甚至没意识到${he}已经被改了名。这根本没有被登记。`);
		} else if ((oldName !== slave.birthName && slave.slaveName === slave.birthName) || (oldSurname !== slave.birthSurname && slave.slaveSurname === slave.birthSurname)) {
			r.push(`${slave.slaveName}`);
			if (slave.devotion > 50) {
				r.push(`欣然重新接受了${his}的旧名。`);
			} else if (slave.devotion >= -20) {
				r.push(`乖乖地重新接受了${his}的旧名字。`);
			} else if (slave.devotion >= -50) {
				r.push(`欣然接受${his}原本的名字。`);
			} else if (slave.trust > 20) {
				r.push(`嘲笑${he}曾经不是${SlaveFullBirthName(slave)}，<span class="orangered">削弱你对${him}的控制。</span>`);
				slave.trust += 5;
			} else {
				r.push(`谨慎地接受了 ${his} 的回归，name。`);
			}
		} else if ((oldName === slave.birthName && slave.slaveName !== slave.birthName) || (oldSurname === slave.birthSurname && slave.slaveSurname !== slave.birthSurname)) {
			r.push(`${slave.slaveName}`);
			if (slave.devotion > 50) {
				r.push(`愉快地接受了${his}的新名字。这种对你的依恋<span class="devotion inc">增加了${his}的忠诚度。</span>`);
				slave.devotion += 4;
			} else if (slave.devotion >= -20) {
				r.push(`顺从地接受了 ${his} 的新名字。这种对你的臣服 <span class="devotion inc">提高了 ${his} 的服从度。</span>`);
				slave.devotion += 4;
			} else if (slave.devotion >= -50) {
				r.push(`不情愿地接受 ${his} 的新名字。`);
			} else {
				r.push(`愤怒地试图抵抗${his}的新名字，坚持认为${his}的名字是${SlaveFullBirthName(slave)}。这种抵抗<span class="devotion dec">增加了${his}的叛逆性。</span>`);
				slave.devotion -= 5;
			}
		} else {
			r.push(`由于${slave.slaveName}已经有了新名字`);
			if (slave.devotion > 20) {
				r.push(`given to`);
			} else {
				r.push(`forced on`);
			}
			r.push(`对${him}而言，此前仅仅再次改变它这一事实并不会真正影响${him}。`);
		}

		let insultingName = false;
		let toSearch;
		if (oldName !== slave.slaveName && typeof slave.slaveName === "string") {
			toSearch = slave.slaveName.toLowerCase();
			insultingName = App.Data.misc.badWords.some((s) => toSearch.includes(s));
		}
		if (!insultingName) {
			if (oldSurname !== slave.slaveSurname && typeof slave.slaveSurname === "string") {
				toSearch = slave.slaveSurname.toLowerCase();
				insultingName = App.Data.misc.badWords.some((s) => toSearch.includes(s));
			}
		}
		if (insultingName) {
			if (slave.fetish === Fetish.MINDBROKEN) {
				r.push(`${His}的新名字对普通的${girl}来说会是侮辱，但${he}麻木地接受它确实是个准确的描述，然后继续履行${his}的职责。`);
			} else if (slave.devotion < -50) {
				r.push(`被冠以如此屈辱的名字<span class="devotion dec">进一步加深了${his}对你的仇恨</span>。`);
				slave.devotion -= 5;
			} else if (slave.devotion <= 50) {
				r.push(`被赋予这样一个侮辱性的名字<span class="trust dec">让${him},</span>感到恐惧，因为${he}认为这是对${he}未来将遭受痛苦的警告。`);
				slave.trust -= 5;
			}
		}

		/* Wife's surname reaction */
		if (oldSurname !== slave.slaveSurname) {
			if (slave.relationship >= 5) {
				const slaveWife = getSlave(slave.relationshipTarget);
				if (!slaveWife) {
					r.push(`<span class="red">Error, relationshipTarget not found.</span>`);
				} else {
					if (slaveWife.slaveSurname) {
						const {wife2} = getPronouns(slaveWife).appendSuffix('2');
						if (slave.slaveSurname === slaveWife.slaveSurname) {
							r.push(`${He}'s touched that ${he} now shares a surname with ${his} ${wife2} ${slaveWife.slaveName} ${slaveWife.slaveSurname}, and is <span class="trust inc">more confident than ever</span> 你打算让他们在婚姻的幸福中继续在一起。`);
							slave.trust += 5;
						} else if (oldSurname === slaveWife.slaveSurname) {
							r.push(`${He}'s concerned that ${he} no longer shares a surname with ${his} ${wife2} ${slaveWife.slaveName} ${slaveWife.slaveSurname}, and is <span class="trust dec">very worried</span> 你可能正在考虑拆散他们。`);
							slave.trust -= 5;
						}
					}
				}
			}
		}

		/* PC's surname reaction */
		if (oldSurname !== slave.slaveSurname) {
			if (slave.relationship === -3) {
				if (V.PC.slaveSurname) {
					if (slave.fetish === Fetish.MINDBROKEN) {
						r.push(`名字对${him}毫无意义，${he}不太可能记住它。`);
					} else if (slave.devotion + slave.trust >= 175) {
						if (slave.slaveSurname === V.PC.slaveSurname) {
							r.push(`当你告诉${him}，${he}现在要被称为${slave.slaveName} ${slave.slaveSurname}时，${he}开始哭泣。${He}试图控制${himself}的情绪，并尽${he}所能向你表示感谢，`);
							if (hasAnyArms(slave)) {
								r.push(`擦去顺着${his} ${slave.skin}脸颊流下的泪水，`);
							}
							r.push(`但${he}似乎怎么也止不住哭泣，${he}则一遍又一遍地感谢你。${He}是性奴隶，是你的财产，对${his}作为你的奴隶的地位能否长久存有一些疑虑${wife}，这是可以理解的。这<span class="trust inc">有助于安抚${him}，</span>，也解释了${his}情绪反应的强烈程度。下次你和${him}做爱时，${he} <span class="devotion inc">会将${himself}尽可能紧地贴向你，${he}能靠多近就靠多近，</span>渴望尽可能多地汲取${he}能得到的你的存在。`);
							slave.devotion += 5;
							slave.trust += 5;
						} else if (oldSurname === V.PC.slaveSurname) {
							r.push(`${He} 对你将 ${him} 改名为其他名字感到心碎。${He} 的 <span class="trust dec"> 恐惧 </span> 你打算将 ${him} 作为奴隶抛弃，${wife} 并且 <span class="devotion dec"> 悲伤 </span> 你将带走对 ${him} 来说珍贵的东西。`);
							slave.devotion -= 5;
							slave.trust -= 5;
						}
					} else if (slave.devotion < -20 && slave.trust > 20) {
						if (slave.slaveSurname === V.PC.slaveSurname) {
							r.push(`当你告诉${him}，${he}现在将被称为${slave.slaveName} ${slave.slaveSurname}时，${he}没有任何反应。你已经从${him}身上拿走了一切，此时此刻，一个名字又算得了什么？`);
						} else if (oldSurname === V.PC.slaveSurname) {
							r.push(`${He}起初并不在意失去你的姓氏，但很快意识到${he}可能<span class="trust dec">推${his}的位置太远了。</span>`);
							slave.trust -= 20;
						}
					} else if (slave.devotion < -20) {
						if (slave.slaveSurname === V.PC.slaveSurname) {
							r.push(`当你告诉${him}，${he}现在将被称为${slave.slaveName} ${slave.slaveSurname}时，${he}恳求你不要夺走${his}的名字。这对你来说无关紧要，而${he}被迫<span class="devotion inc">接受你的意愿。</span>`);
							slave.devotion += 5;
						} else if (oldSurname === V.PC.slaveSurname) {
							r.push(`${He}的<span class="devotion dec">happy</span>不再需要与${his}的折磨者共享一个名字，但这种快乐并没有持续太久，因为<span class="trust dec">dread</span>很快便对这可能意味着什么感到恐惧。`);
							slave.devotion += 5;
							slave.trust -= 10;
						}
					} else {
						if (slave.slaveSurname === V.PC.slaveSurname) {
							r.push(`当你告诉${him}，${he}现在将被称为${slave.slaveName} ${slave.slaveSurname}时，${he}点头表示赞同，感到<span class="trust inc">那${he}在你眼中至少有些价值。</span>`);
							slave.trust += 5;
						} else if (oldSurname === V.PC.slaveSurname) {
							r.push(`${He} 接受了你会给 ${him} 改名，用别的名字而不是你的名字。${He} <span class="trust dec"> 有点害怕 </span>，怕你打算把 ${him} 当作你的奴隶 ${wife} 抛弃，或者更糟，但也意识到这不仅是可能的，而且很可能发生。`);
							slave.trust -= 5;
						}
					}
				}
			}
		}
	}
	return jQuery("#rename").empty().append(r.join(" "));
};
