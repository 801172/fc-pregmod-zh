App.Desc.Player.pNotesBoobs = function(PC = V.PC) {
	const r = [];

	if (PC.career === "servant") {
		if (PC.boobs >= 1400) {
			r.push(`你已经把裙子改大了，以适应你巨大的胸部。`);
		} else if (PC.boobs >= 1200) {
			r.push(`你的裙子因你丰满的乳房而鼓胀。`);
		} else if (PC.boobs >= 1000) {
			r.push(`你的裙子在你的乳房周围感到紧绷。`);
		}
	} else if (PC.career === "escort") {
		if (PC.boobs >= 1400) {
			r.push(`你的上衣因努力遮盖乳头而紧绷，让出你的`);
			if (PC.markings === "freckles") {
				r.push(`huge, freckled`);
			} else if (PC.markings === "heavily freckled") {
				r.push(`huge, densely freckled`);
			} else {
				r.push(`huge`);
			}
			r.push(`乳房淫靡地鼓胀着，包住它。`);
		} else if (PC.boobs >= 1200) {
			r.push(`你的上衣几乎包不住你的 `);
			if (PC.markings === "freckles") {
				r.push(`big, freckled`);
			} else if (PC.markings === "heavily freckled") {
				r.push(`big, heavily freckled`);
			} else {
				r.push(`big`);
			}
			r.push(`乳房，让你看起来比以往更加放荡。`);
		} else if (PC.boobs >= 1000) {
			r.push(`你的胸部溢出你妓女般的`);
			if (PC.markings === "freckles") {
				r.push(`上衣，露出你长着雀斑的乳沟。`);
			} else if (PC.markings === "heavily freckled") {
				r.push(`上衣，布满雀斑的乳沟。`);
			} else {
				r.push(`top.`);
			}
		}
	} else {
		if (PC.boobs >= 1400) {
			r.push(`你已把上衣重新裁剪，以适合你巨大的胸部。`);
		} else if (PC.boobs >= 1200) {
			r.push(`你的上衣紧绷着你的大`);
			if (PC.markings === "freckles") {
				r.push(`乳房，露出一抹有雀斑的乳沟。`);
			} else if (PC.markings === "heavily freckled") {
				r.push(`乳房露出密集雀斑的乳沟一角。`);
			} else {
				r.push(`乳房。`);
			}
		} else if (PC.boobs >= 1000) {
			r.push(`你的上衣在你的乳房周围感到紧绷。`);
		}
	}

	return r.join(" ");
};
