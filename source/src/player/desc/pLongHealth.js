App.Desc.Player.health = function(PC = V.PC) {
	const r = [];
	const PCH = PC.health;

	if (PCH.condition < -90) {
		r.push(`<span class="red">你看起来已经一只脚踏进坟墓了。</span>`);
	} else if (PCH.condition < -50) {
		r.push(`你感觉 <span class="red">非常不舒服。</span>`);
	} else if (PCH.condition < -20) {
		r.push(`你感觉<span class="red">身体不适。</span>`);
	} else if (PCH.condition <= 20) {
		r.push(`你感觉<span class="yellow">很好，</span>非常好。`);
	} else if (PCH.condition <= 50) {
		r.push(`你感觉<span class="green">相当不错。</span>`);
	} else if (PCH.condition <= 90) {
		r.push(`你感觉<span class="green">棒极了。</span>`);
	} else {
		r.push(`你<span class="green">从未感觉这么好过。</span>`);
	}

	if (PCH.shortDamage >= 20) {
		if (PCH.condition < -20) {
			if (PCH.shortDamage >= 200) {
				r.push(`你的身体表示同意，使你<span class="red">越来越容易受到进一步伤害。</span>`);
			} else {
				r.push(`更糟的是，一种<span class="red">不适感</span>笼罩着你。`);
			}
		} else {
			if (PCH.shortDamage >= 200) {
				r.push(`然而，你的身体却有不同意见；除非给它时间愈合，否则它<span class="red">容易受到进一步伤害</span>。`);
			} else {
				r.push(`然而，一种<span class="red">倦怠感</span>萦绕着你。`);
			}
		}
	}

	if (PCH.illness === 1) {
		r.push(`你<span class="yellow">可能染上了什么病。</span>`);
	} else if (PCH.illness === 2) {
		r.push(`你患上了某种<span class="yellow">小病。</span>`);
	} else if (PCH.illness === 3) {
		r.push(`你<span class="red">生病了；</span>你应该尽快去看医生。`);
	} else if (PCH.illness === 4) {
		r.push(`你<span class="red">已经病得很重；</span>你需要尽快去看医生。`);
	} else if (PCH.illness === 5) {
		r.push(`你<span class="red">患上了危及生命的疾病；</span>你需要立即去看医生！`);
	}

	if (PC.physicalImpairment > 1 ) {
		r.push(`你的身体已经<span class="red">彻底毁掉了，</span>连最简单的任务都成了挑战。`);
	} else if (PC.physicalImpairment > 0) {
		r.push(`你的身体遭受了 <span class="yellow"> 永久性损伤，</span> 让生活变得更加艰难。`);
	}

	if (V.debugMode) {
		r.push(`你当前的健康值为 ${PCH.condition}，有 ${PCH.shortDamage} 点短期伤害和 ${PCH.longDamage} 点长期伤害。你体内累积了 ${PC.chem} 的致癌物，疾病严重程度为 ${PCH.illness}。`);
	}

	// This all is going to be revised.
	// shortDamage will be lingering damage, should increase the odds of further damaging events based off its value, and will naturally decay
	// longDamage will not decay, and is caused by high chem and passing a shortDamage threshold. Works similar to shortDamage in increasing susceptibility, but at a greatly reduced percent. Also decreases max life span.
	// criticalDamage is a permanent flaw gained by cheating death in certain events.
	/*
	if (PCH.shortDamage > 5 || PCH.longDamage > 5 || PCH.condition < 0) {
		const ldc = PCH.longDamage > 5 || PCH.condition < 0 ? `,` : `.`);
		const c = PCH.condition < 0 ? `,` : `.`);

		let and = '';

		r.push(` 仔细检查后，你注意到${he}`);

		array = [];
		if (PCH.shortDamage >= 100) {
			array.push(`看起来 <span class="red">惨遭蹂躏</span>，再也无法完全像他以前那样${ldc}`);
		} else if (PCH.shortDamage >= 70) {
			array.push(`是<span class="red">重伤</span>，且肯定会有持久影响${ldc}`);
		} else if (PCH.shortDamage >= 40) {
			array.push(`是<span class="red">严重受伤</span>，且会有一些持久影响${ldc}`);
		} else if (PCH.shortDamage >= 20) {
			array.push(`是<span class="orange">受伤${ldc}</span>`);
		} else if (PCH.shortDamage > 5) {
			array.push(`似乎最近受了 <span class="yellow">轻伤</span>${ldc}`);
		}

		if (PCH.longDamage > 5) {
			if (PCH.shortDamage > 5 && PCH.condition >= 0) {
				and = `and `);
			}

			if (PCH.longDamage >= 70) {
				array.push(`${and} 正深受累积的 <span class="red">永久健康问题${c}</span> 的折磨`);
			} else if (PCH.longDamage >= 40) {
				array.push(`${and}有一些明显的<span class="red">永久性健康问题${c}</span>`);
			} else if (PCH.longDamage >= 20) {
				array.push(`${and}显现出<span class="orange">持久性健康问题${c}的迹象</span>`);
			} else {
				array.push(`${and}有一些<span class="yellow">小毛病${c}</span>`);
			}
		}

		if (PCH.condition < 0) {
			if (PCH.shortDamage > 5 || PCH.longDamage > 5) {
				and = `and `);
			}

			if (PCH.condition < -80 && PCH.shortDamage !== 0 && PCH.longDamage !== 0) {
				array.push(`${and}受到了如此恶劣的对待，他<span class="red">已濒临崩溃。</span>`);
			} else if (PCH.condition < -50) {
				array.push(`${and}看起来<span class="red">状况极差。</span>`);
			} else if (PCH.condition < -20) {
				array.push(`${and}看起来<span class="orange">状况不佳。</span>`);
			} else {
				array.push(`${and}的<span class="yellow">状况可以更好。</span>`);
			}
		}

		r.push(` ${array.join(' ')}`);
	}
	*/

	if (PC.energy > 95) {
		r.push(`你是个<span class="red">彻头彻尾的色情狂</span>，总是忍不住把性放在一切之前。`);
	} else if (PC.energy > 80) {
		r.push(`你拥有与自身地位相称的<span class="green">性欲。</span>`);
	} else if (PC.energy > 60) {
		r.push(`你拥有<span class="green">旺盛的性欲。</span>`);
	} else if (PC.energy > 40) {
		r.push(`你的性欲<span class="yellow">健康</span>。`);
	} else if (PC.energy > 20) {
		r.push(`你的性欲<span class="red">较弱</span>。`);
	} else {
		r.push(`你<span class="red">对性兴趣不大，</span>这使你在等级体系中的位置变得复杂。`);
	}
	if (PC.lusty > 0) {
		r.push(`你没有得到足够的 ${PC.lusty > 1 ? `recently` : `last week`} and are now paying for`);
		if (PC.balls > 0) {
			r.push(`用<span class="red">严重的“蛋蛋发蓝”</span>`);
		} else {
			r.push(`它；你被<span class="red">腰胯间持续的酸痛</span>和想要摩擦附近物体的强烈欲望所困扰。`);
		}
	}

	return r.join(" ");
};
