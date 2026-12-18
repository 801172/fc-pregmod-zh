App.Desc.Player.officeBoobs = function(PC = V.PC) {
	const r = [];
	let frag;

	if (PC.boobs >= 1400) {
		r.push(`Your breasts are`);
		if (PC.markings === "freckles") {
			r.push(`巨大，顶部和乳沟处有淡淡的雀斑。`);
		} else if (PC.markings === "heavily freckled") {
			r.push(`巨大且布满雀斑，在它们之间的沟壑中雀斑尤其密集。`);
		} else {
			r.push(`enormous.`);
		}
		if (PC.boobsImplant > 0) {
			r.push(`它们又大又圆，明显是植入物。无论你怎么动，它们都坚持保持形状。`);
		} else {
			r.push(`它们都是天然的、沉甸甸的，虽然仍有些挺翘，但已略微下垂。您的每一个动作都会让乳沟泛起涟漪。您偶尔会发现自己盯着镜子里的它们晃动。`);
		}
		if (PC.lactation > 0) {
			r.push(`最近你的乳房感觉更加巨大了；这很可能是你泌乳的副作用，不过你真希望那些乳头上不要总是湿漉漉的。`);
		}
	} else if (PC.boobs >= 1200) {
		r.push(`Your breasts are`);
		if (PC.markings === "freckles") {
			r.push(`硕大，上方和乳沟处有浅浅的雀斑。`);
		} else if (PC.markings === "heavily freckled") {
			r.push(`巨大且布满雀斑，两者之间的沟缝里雀斑尤其密集。`);
		} else {
			r.push(`huge.`);
		}
		if (PC.boobsImplant > 0) {
			r.push(`以它们的尺寸而言，它们挺翘得不自然。当你摇晃它们时，它们几乎不动。`);
		} else {
			r.push(`它们全是天然的，而且有点重。你摇晃时它们会淫荡地弹动，要过好一会儿才平静下来。`);
		}
		if (PC.lactation > 0) {
			r.push(`你的乳房最近感觉更加巨大；这很可能是你泌乳的副作用，不过你并不想要乳头上的湿斑。`);
		}
	} else if (PC.boobs >= 1000) {
		r.push(`你的乳房相当漂亮`);
		if (PC.markings === "freckles") {
			r.push(`硕大，上方和乳沟处有淡淡的雀斑。`);
		} else if (PC.markings === "heavily freckled") {
			r.push(`硕大且布满雀斑，在两瓣之间的沟壑里尤其密集。`);
		} else {
			r.push(`big.`);
		}
		if (PC.boobsImplant > 0) {
			r.push(`它们形状好看、挺翘，而且看不出是假体。不过你晃动时，它们只会微微颤动。`);
		} else {
			r.push(`尽管尺寸不小，它们依然挺翘好看。你摇晃时，它们会淫荡地弹动。`);
		}
		if (PC.lactation > 0) {
			r.push(`你的乳房最近感觉更大了；这很可能是你泌乳的副作用，尽管你并不需要在乳头上形成湿斑。`);
		}
	} else if (PC.boobs >= 800) {
		r.push(`你的乳房属于`);
		if (PC.lactation > 0) {
			r.push(`一些东西，虽然你不太喜欢乳头上出现的湿渍。`);
		} else {
			r.push(`things.`);
		}
		if (PC.markings === "freckles") {
			r.push(`你的乳房顶部和乳沟处有轻微的雀斑。`);
		} else if (PC.markings === "heavily freckled") {
			r.push(`它们上面布满雀斑，在它们之间的沟壑处尤为密集。`);
		}
	} else if (PC.boobs >= 650) {
		r.push(`你的乳房当然是`);
		if (PC.markings === "freckles") {
			r.push(`引人注目，你的乳沟和上方有淡淡的雀斑。`);
		} else if (PC.markings === "heavily freckled") {
			r.push(`引人注目，布满雀斑，而它们之间的沟缝中雀斑尤其密集。`);
		} else {
			r.push(`eye-catching.`);
		}
		r.push(`它们挺翘可人，摇晃时弹动得恰到好处。`);
		if (PC.lactation > 0) {
			r.push(`你的乳房最近感觉更大了；这很可能是你泌乳的副作用，尽管你并不需要在乳头上形成湿斑。`);
		}
	} else if (PC.boobs >= 500) {
		r.push(`你的胸部在至少旧世界看来还算普通`);
		if (PC.markings === "freckles") {
			r.push(`标准，顶部和乳沟处有淡淡的雀斑。`);
		} else if (PC.markings === "heavily freckled") {
			r.push(`符合标准，而且满是雀斑，雀斑在两者之间的沟壑处尤其密集。`);
		} else {
			r.push(`standards.`);
		}
		r.push(`它们非常挺翘，但不够大，摇晃时没有那种好看的弹动。`);
		if (PC.lactation > 0) {
			r.push(`你的乳房最近感觉更大了；这很可能是你泌乳的副作用，尽管你并不需要在乳头上形成湿斑。`);
		}
	} else if (PC.boobs >= 400) {
		r.push(`你的乳房在大多数人看来属于较小的类型`);
		if (PC.markings === "freckles") {
			r.push(`标准，顶部和乳沟处有淡淡的雀斑。`);
		} else if (PC.markings === "heavily freckled") {
			r.push(`符合标准，而且满是雀斑，雀斑在两者之间的沟壑处尤其密集。`);
		} else {
			r.push(`standards.`);
		}
		r.push(`它们的尺寸使其极为挺翘，代价是几乎毫无晃动感。`);
		if (PC.lactation > 0) {
			r.push(`你的乳房最近感觉更大了；这很可能是你泌乳的副作用，尽管你并不需要在乳头上形成湿斑。`);
		}
	} else if (PC.boobs >= 300) {
		r.push(`你的胸部，如果还能称之为胸部的话，是`);
		if (PC.markings === "freckles") {
			r.push(`脸上布着淡淡的雀斑。`);
		} else if (PC.markings === "heavily freckled") {
			r.push(`布满密集的雀斑。`);
		} else {
			r.push(`即使按旧世界的标准也算小巧。`);
		}
		r.push(`好的一面是，不会有下垂的风险。`);
		if (PC.lactation > 0) {
			r.push(`你的乳房最近感觉更加充实；这很可能是你泌乳的副作用，不过你并不需要乳头周围形成湿斑。`);
		}
	} else if (PC.title === 1) {
		r.push(`Your chest is quite`);
		if (PC.lactation > 0) {
			frag = `男性化的，尽管你乳头上形成的两处湿润痕迹似乎另有说法`;
		} else {
			frag = ` masculine`;
		}
		if (PC.markings === "freckles") {
			if (PC.lactation > 0) {
				frag += `,`;
			}
			frag += ` 上面覆着一层淡淡的雀斑。`;
		} else if (PC.markings === "heavily freckled") {
			if (PC.lactation > 0) {
				frag += `,`;
			}
			frag += `，布满密集的雀斑。`;
		} else {
			frag += `.`; // all this frag bs is to make sure there is no space before the period. Sigh.
		}
		r.push(frag);
	} else {
		r.push(`Your chest is`);
		if (PC.lactation > 0) {
			frag = `不存在，除了你乳头下那对隆起的乳房腺体`;
		} else {
			frag = ` non-existent`;
		}
		if (PC.markings === "freckles") {
			if (PC.lactation > 0) {
				frag += `,`;
			}
			frag += ` 上面覆着一层淡淡的雀斑。`;
		} else if (PC.markings === "heavily freckled") {
			if (PC.lactation > 0) {
				frag += `,`;
			}
			frag += `，布满密集的雀斑。`;
		} else {
			frag += `.`;
		}
		r.push(frag);
	}

	return r.join(" ");
};
