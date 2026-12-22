App.Desc.Player.pNotesCrotch = function(PC = V.PC) {
	const r = [];

	if (V.PC.career === "servant") {
		if (V.PC.balls >= 30) {
			r.push(`你的连衣裙和围裙被巨大的睾丸撑得鼓鼓的；你不得不把裙子改裁，好让你那晃荡的阴囊不再无意间撑裂接缝。`);
		} else if (V.PC.balls >= 14) {
			r.push(`你的巨蛋把连衣裙和围裙撑得鼓鼓囊囊的。`);
		} else if (V.PC.balls >= 9) {
			r.push(`你的裙子遮住了你巨大的睾丸，却丝毫掩盖不了你改变的步态。`);
		} else if (V.PC.balls >= 5) {
			r.push(`你的裙子遮住了你的大睾丸。`);
		}
	} else if (V.PC.career === "escort") {
		if (V.PC.balls >= 30) {
			r.push(`由于你巨大的睾丸，你几乎完全放弃了裤子，而是换上了一条性感的短裙，它围绕着你血管凸起的轮廓拉伸。人们忍不住盯着看，想看看是否能从裙子下瞥见你巨大的睾丸。`);
		} else if (V.PC.balls >= 14) {
			r.push(`你换上了更大一号的妓女裤子，特别设计了额外的阴囊空间。它们立刻将目光吸引到你的`);
			if (V.PC.preg >= 28) {
				r.push(`鼓包；不过你倒不需要让人以为你要在裤子里生孩子。`);
			} else {
				r.push(`bulge.`);
			}
		} else if (V.PC.balls >= 9) {
			r.push(`你的性感裤子在裆部非常紧，但它们很好地将你巨大的睾丸固定在原位。`);
		} else if (V.PC.balls >= 5) {
			r.push(`你邋遢的裤子因你硕大的睾丸而鼓胀得比以往任何时候都厉害。`);
		}
	} else {
		if (V.PC.balls >= 30) {
			r.push(`因为那对硕大的睾丸，你早已彻底放弃西装裤，改穿一条量身定做的苏格兰短裙，与你的整套商务装完美搭配。若不是你那夸张的隆起早已昭然若揭，人们恐怕还会疑惑你为何要穿着如此老派、不合时宜的衣物。`);
		} else if (V.PC.balls >= 14) {
			r.push(`你不得不再次改裁西装裤，以容纳你那巨大的睾丸。你裤裆里的鼓包显然不是你的`);
			if (V.PC.preg >= 28) {
				r.push(`阴茎；你已经有多个人误以为你处于危险中而急忙前来援助你`);
				if (V.PC.pregType > 1) {
					r.push(`你的一个孩子`);
				} else {
					r.push(`your child`);
				}
				r.push(`正顶进你的裤子里。`);
			} else {
				r.push(`penis.`);
			}
		} else if (V.PC.balls >= 9) {
			r.push(`你不得不重新改裁西装裤来容纳你巨大的睾丸。不过，这让你身形很引人注目。`);
		} else if (V.PC.balls >= 5) {
			r.push(`你硕大的睾丸让你的西装裤鼓得比以往更厉害。`);
		}
	}

	return r.join(" ");
};
