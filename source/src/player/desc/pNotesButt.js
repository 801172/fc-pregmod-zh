App.Desc.Player.pNotesButt = function(PC = V.PC) {
	const r = [];

	if (V.PC.career === "servant") {
		if (V.PC.butt >= 5 && V.PC.balls >= 30) {
			if (V.PC.buttImplant >= 1) {
				r.push(`当你定制连衣裙时，你还得让裁缝为你的巨大臀部留出空间。不过没有哪条裙子能掩盖它又大又假的事实。`);
			} else {
				r.push(`你定制连衣裙时，也不得不让人为你的巨大臀部留出空间。`);
			}
		} else if (V.PC.butt >= 5) {
			if (V.PC.buttImplant >= 1) {
				r.push(`你不得不把裙子改大一点，以容纳你巨大的臀部。不过它无法掩盖它有多大以及多么假的事实。`);
			} else {
				r.push(`你不得不把裙子改大一点，以容纳你巨大的臀部。`);
			}
		} else if (V.PC.butt >= 4) {
			r.push(`你的连衣裙在巨大的臀部处开始变紧。`);
		} else if (V.PC.butt >= 3) {
			r.push(`你的裙子被你的大屁股撑得满满当当。`);
		}
	} else if (V.PC.career === "escort") {
		if (V.PC.dick !== 0) {
			if (V.PC.balls >= 30) {
				if (V.PC.butt >= 5) {
					if (V.PC.buttImplant >= 1) {
						r.push(`你的下身紧身裙也被迫围绕着你巨大的臀部拉伸，使得植入物变得非常明显。由于你的前部和后部都在努力从你那有弹性的裙子中挣脱出来，所以其中一部分经常会露出来。`);
					} else {
						r.push(`你的妓女裙被迫紧紧裹住你那硕大的臀部，每当你弯下腰时，裙子便不由自主地向上滑动，直至露出你那丰满的臀部。前后都被这件伸缩裙紧紧束缚着，你不断挣扎着想要摆脱它，结果往往是裙边的一边或另一边不可避免地从你身体上滑落，暴露在空气中。`);
					}
				} else if (V.PC.butt >= 4) {
					r.push(`你巨大的臀部几乎从你荡妇裙的底部溢出。`);
				} else if (V.PC.butt >= 3) {
					r.push(`你的性感短裙被你丰满的屁股撑开了。`);
				}
			} else {
				if (V.PC.butt >= 5) {
					if (V.PC.buttImplant >= 1) {
						r.push(`你不得不把那条下流的裤子改大一点，以容纳你巨大的臀部。不过，由于植入物的存在，它仍然感觉非常紧。`);
					} else {
						r.push(`你不得不把你的性感短裤改大，以容纳你巨大的臀部。然而，它仍然夸张地溢出，令人 scandalously。`);
					}
				} else if (V.PC.butt >= 4) {
					r.push(`你的巨大臀部从你那淫荡的裤子顶部溢出。`);
				} else if (V.PC.butt >= 3) {
					r.push(`你的性感裤子被你丰满的屁股撑开了。`);
				}
			}
		} else {
			if (V.PC.butt >= 5) {
				if (V.PC.buttImplant >= 1) {
					r.push(`你的屁股完全吞没了你那性感的短裤。你看起来像是穿着丁字裤，露出你过于`);
					if (V.PC.markings === "freckles") {
						r.push(`round, freckled`);
					} else if (V.PC.markings === "heavily freckled") {
						r.push(`round, heavily freckled`);
					} else {
						r.push(`round`);
					}
					r.push(`脸颊自由垂下。`);
					if (V.PC.markings === "freckles") {
						r.push(`你的下背部点缀着淡淡的雀斑，还有一道山谷般的臀沟。`);
					} else if (V.PC.markings === "heavily freckled") {
						r.push(`你的雀斑在下背部和臀部裂谷处尤其密集。`);
					}
				} else {
					r.push(`你的屁股完全吞没了你那条性感短裤。你看起来像是穿着一条丁字裤，露出你的`);
					if (V.PC.markings === "freckles") {
						r.push(`freckled`);
					} else if (V.PC.markings === "heavily freckled") {
						r.push(`heavily freckled`);
					}
					r.push(`脸颊自由晃动。`);
					if (V.PC.markings === "freckles") {
						r.push(`你的下背部点缀着淡淡的雀斑，还有一道山谷般的臀沟。`);
					} else if (V.PC.markings === "heavily freckled") {
						r.push(`你的雀斑在下背部和臀部裂谷处尤其密集。`);
					}
				}
			} else if (V.PC.butt >= 4) {
				r.push(`你邋遢的短裤被你的臀部塞得满满的。你臀部的一半实际上在短裤里，另一半则 明显地 地鼓了出来。`);
				if (V.PC.markings === "freckles") {
					r.push(`你的下背部点缀着淡淡的雀斑，还有一道深谷般的臀沟。`);
				} else if (V.PC.markings === "heavily freckled") {
					r.push(`你的雀斑在下背部和臀沟的沟壑处尤其密集。`);
				}
			} else if (V.PC.butt >= 3) {
				r.push(`你那露骨的短裤被你丰满的臀部拉扯得紧紧的。它从每一个可能的缝隙中溢出。`);
				if (V.PC.markings === "freckles") {
					r.push(`你的下背部沿着臀缝分布着浅浅的雀斑。`);
				} else if (V.PC.markings === "heavily freckled") {
					r.push(`你的雀斑在下背部和臀缝处尤其密集。`);
				}
			} else if (V.PC.markings === "freckles") {
				r.push(`你裸露的下背部布满了淡淡的雀斑。`);
			} else if (V.PC.markings === "heavily freckled") {
				r.push(`你裸露的下背部雀斑特别密集。`);
			}
		}
	} else {
		if (V.PC.dick !== 0) {
			if (V.PC.balls >= 30) {
				if (V.PC.butt >= 5) {
					if (V.PC.buttImplant >= 1) {
						r.push(`你的定制苏格兰短裙也被迫在你巨大的臀部周围绷紧，使植入物相当明显。由于你的前面和后面都在努力挣脱这束缚的布料，其中一个或另一个探出来并不罕见。`);
					} else {
						r.push(`你的定制苏格兰短裙被迫紧紧勒在你那巨大的臀部上，每一次弯腰都让布料几乎滑到你的胯骨处。你前襟与后襟都在拼命挣扎着从那束缚的布料中挣脱，时常会有一边的布料被撑开，露出你那被布料摩擦得发红的肌肤。`);
					}
				} else if (V.PC.butt >= 4) {
					r.push(`你硕大的臀部几乎从定制苏格兰裙的下摆溢出来。`);
				} else if (V.PC.butt >= 3) {
					r.push(`你的定制苏格兰短裙被你丰满的臀部撑得紧绷。`);
				}
			} else {
				if (V.PC.butt >= 5) {
					if (V.PC.buttImplant >= 1) {
						r.push(`你不得不把你的西装裤改大，以容纳你巨大的臀部。尽管如此，它并不能掩盖你臀部的大小和圆润程度。`);
					} else {
						r.push(`你不得不把你的西装裤改大，以容纳你巨大的臀部。然而，它们内部的晃动显然是可见的。`);
					}
				} else if (V.PC.butt >= 4) {
					r.push(`你的巨大臀部几乎要撕裂你的西裤了。你得尽快让裁缝给你改大一点。`);
				} else if (V.PC.butt >= 3) {
					r.push(`你的西装裤被你的大屁股撑得紧绷。`);
				}
			}
		} else {
			if (V.PC.butt >= 5) {
				if (V.PC.buttImplant >= 1) {
					r.push(`你的裙子盖住了你巨大的臀部，却完全遮不住它的大小和形状。你露出的腿又开始太多了；也许是时候换条更长的裙子了。`);
				} else {
					r.push(`你的裙子遮住了你巨大的臀部，却完全无法掩盖它的大小和晃动感。你的臀部柔软得足以撑满裙子，却又不会把它顶得太高；不过，它的每一个动作都会传导到布料上。`);
				}
			} else if (V.PC.butt >= 4) {
				r.push(`你的裙子盖住了你巨大的臀部，却完全遮不住它的大小；事实上，为了弥补多出来的表面积，你已经开始穿更长的裙子了。`);
			} else if (V.PC.butt >= 3) {
				r.push(`你的裙子遮住了你的大屁股，却完全无法掩饰其尺寸。`);
			}
		}
	}

	return r.join(" ");
};
