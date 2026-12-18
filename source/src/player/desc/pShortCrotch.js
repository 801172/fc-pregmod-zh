App.Desc.Player.officeCrotch = function(PC = V.PC) {
	const r = [];

	if (V.PC.balls >= 30) {
		if (V.ballsAccessibility === 1) {
			r.push(`幸好你的无障碍改造包含了一把定制椅子。`);
			if (V.PC.ballsImplant > 0) {
				r.push(`当与周围的保护凝胶结合时`);
			} else {
				r.push(`尽管有着笨重的庞大身躯`);
			}
			r.push(`你的巨大精子工厂，它相当舒适。它甚至有一个附件来收集你无尽的预射精液，将混乱降到最低。`);
		} else {
			r.push(`你那巨大的睾丸让你无法正常坐在标准椅子上，只能坐在边缘，让它们垂下来。除非你愿意下半身赤裸着坐，否则你的衣服会被充满精液的前列腺液浸湿。`);
		}
	} else if (V.PC.ballsImplant > 1 && V.PC.balls >= 14) {
		if (V.ballsAccessibility === 1) {
			r.push(`得益于你的无障碍改造，你巨大的凝胶填充阴囊能够舒适地安放在你的定制椅子上。`);
		} else {
			r.push(`无论你怎么坐，你那巨大的填充凝胶的阴囊都不太舒服。幸运的是，美容凝胶能保护你免受严重不适。`);
		}
	} else if (V.PC.balls >= 14) {
		if (V.ballsAccessibility === 1) {
			r.push(`多亏了你对可访问性进行的改造，你巨大的精子工厂现在可以舒适地安放在你定制的椅子上。你的椅子还能接住你源源不断的前列腺液，帮助防止弄脏。`);
		} else {
			r.push(`你必须非常小心地坐在办公椅上，给你的巨大精子工厂留出足够的空间。当它们放在椅子上时，它们在自身重量下不适地变形，导致你那永远流精的阴茎造成更多的混乱。`);
		}
	} else if (V.PC.balls >= 9) {
		r.push(`你在座位上挪了挪身子，分开双腿，给你的巨大睾丸腾出空间。`);
	} else if (V.PC.balls >= 5) {
		r.push(`你在座位上挪动身体，为自己的大睾丸腾出空间。`);
	}

	return r.join(" ");
};
