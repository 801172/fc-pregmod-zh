App.UI.GlobalTooltips = (function() {
	let instances = [];

	const tooltips = new Map([
		[".exampleTooltip", "我是一个有用的工具提示。我们非常稀有，因为我们仍处于开发阶段。"],

		[".devotion", "忠诚度衡量奴隶对你的爱意。"],
		[".trust", "信任衡量的是奴隶对你的期望以及良好表现的信心。"],
		[".defiant", "不服从的奴隶会主动与你作对。"],

		[".flaw", "缺陷会妨碍奴隶的表现。尝试移除它们或将它们转化为怪癖。"],
		[".intelligent", "更聪明的奴隶往往表现更好。"],
		[".stupid", "更聪明的奴隶往往表现更好。"],
		[".health", "你的奴隶越健康，表现就越好。"],
		[".libido", "性欲有多种影响，通常越高越好。"],
		[".positive", "这很好。"],
		[".warning", "这非常糟糕。试着消除造成这种情况的原因。"],

		[".error", "刚刚出了点问题。请报告此情况。"],

		[".cash", "金钱。总是有用的。"],
		[".reputation", "你作为奴隶主的声望。越高越好。"],
	]);

	function enable() {
		disable();
		instances = [];
		for (const [identifier, tooltip] of tooltips.entries()) {
			instances.push(tippy.delegate(document.body, {
				target: identifier,
				content: tooltip
			}));
		}
	}

	function disable() {
		for (const instance of instances) {
			instance.destroy();
		}
		instances = [];
	}

	function update() {
		if (V.tooltipsEnabled === 1) {
			enable();
		} else {
			disable();
		}
	}

	return {update: update};
})();
