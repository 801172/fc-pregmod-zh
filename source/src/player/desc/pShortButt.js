App.Desc.Player.officeButt = function(PC = V.PC) {
	const r = [];

	if (V.PC.butt >= 5) {
		if (V.PC.balls >= 14 && V.ballsAccessibility !== 1) {
			if (V.PC.markings === "freckles") {
				r.push(`Your enormous, freckled`);
			} else if (V.PC.markings === "heavily freckled") {
				r.push(`你那布满密麻麻雀斑的庞大`);
			} else {
				r.push(`Your enormous`);
			}
			r.push(`要不是你那巨大的睾丸，这屁股会让你的椅子极其舒服。你必须格外小心，别让你巨大的臀瓣夹到睾丸。`);
		} else {
			if (V.PC.markings === "freckles") {
				r.push(`Your enormous, freckled`);
			} else if (V.PC.markings === "heavily freckled") {
				r.push(`你那布满密麻麻雀斑的庞大`);
			} else {
				r.push(`Your enormous`);
			}
			r.push(`屁股坐起来极其舒服。你希望这次站起来时椅子不会跟着你。`);
		}
	} else if (V.PC.butt >= 4) {
		if (V.PC.balls >= 14 && V.ballsAccessibility !== 1) {
			if (V.PC.markings === "freckles") {
				r.push(`Your huge, freckled`);
			} else if (V.PC.markings === "heavily freckled") {
				r.push(`你那布满密麻麻雀斑的巨大`);
			} else {
				r.push(`Your huge`);
			}
			r.push(`要不是你那巨大的睾丸，这屁股会是个非常舒服的座位。你必须小心，别让肥大的臀瓣夹到你的蛋。`);
		} else {
			if (V.PC.markings === "freckles") {
				r.push(`Your huge, freckled`);
			} else if (V.PC.markings === "heavily freckled") {
				r.push(`你那布满密麻麻雀斑的巨大`);
			} else {
				r.push(`Your huge`);
			}
			r.push(`臀部坐上去非常舒服。`);
		}
	} else if (V.PC.butt >= 3) {
		if (V.PC.balls >= 14 && V.ballsAccessibility !== 1) {
			if (V.PC.markings === "freckles") {
				r.push(`Your big, freckled`);
			} else if (V.PC.markings === "heavily freckled") {
				r.push(`你那布满密麻麻雀斑的硕大`);
			} else {
				r.push(`Your big`);
			}
			r.push(`如果你的巨大睾丸不碍事的话，屁股会是个舒适的座位。`);
		} else {
			if (V.PC.markings === "freckles") {
				r.push(`Your big, freckled`);
			} else if (V.PC.markings === "heavily freckled") {
				r.push(`你那布满密麻麻雀斑的硕大`);
			} else {
				r.push(`Your big`);
			}
			r.push(`臀部倒是个舒服的座位。`);
		}
	}

	return r.join(" ");
};
