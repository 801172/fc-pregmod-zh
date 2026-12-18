/**
 * @param {FC.SlaveState} slave
 * @returns {string}
 */
App.Desc.hair = function(slave) {
	const r = [];
	const {
		his, His, him
	} = getPronouns(slave);

	let hairLength = '';
	const heightVhLength = slave.hLength / slave.height;
	if (heightVhLength > 0.9) {
		hairLength = `floor-length`;
	} else if (heightVhLength > 0.8) {
		hairLength = `calf-length`;
	} else if (heightVhLength > 0.7) {
		hairLength = `knee-length`;
	} else if (heightVhLength >= 0.6) {
		hairLength = `thigh-length`;
	} else if (heightVhLength >= 0.4) {
		hairLength = `ass-length`;
	} else if (heightVhLength >= 0.2) {
		hairLength = `long`;
	} else if (slave.hLength >= 15) {
		hairLength = `shoulder-length`;
	} else {
		hairLength = `short`;
	}

	r.push(`${His}`);
	if (slave.fuckdoll === 0) {
		switch (slave.hStyle) {
			case "bald":
				r.push(`毛发不再生长。如果还会长，会是${slave.origHColor}。`);
				break;
			case "shaved":
				r.push(`毛发已被剃光。如果 ${his} 毛发可见，那会是 ${slave.hColor}。`);
				break;
			case "buzzcut":
				r.push(`${slave.hColor} 头发${slave.hEffect === "none" ? `` : `, that is stylized with ${slave.hEffect},`} is in a short buzzcut.`);
				break;
			case "trimmed":
				r.push(`${slave.hColor} 头发${slave.hEffect === "none" ? `` : `, that is stylized with ${slave.hEffect},`} is trimmed short.`);
				break;
			case "pixie cut":
				r.push(`${slave.hColor} 头发${slave.hEffect === "none" ? `` : `, that is stylized with ${slave.hEffect},`} 后脑和两侧的头发剪得很短，头顶稍长，前额留着短刘海。`);
				break;
			case "bob cut":
				r.push(`${slave.hColor} 头发${slave.hEffect === "none" ? `` : `, that is stylized with ${slave.hEffect},`} 的头发剪至齐下颌，在头部周围呈圆形，前额留着刘海。`);
				break;
			case "afro":
				r.push(`${slave.hColor} 头发${slave.hEffect === "none" ? `` : `, that is stylized with ${slave.hEffect},`} is in a`);
				if (slave.hLength > 100) {
					r.push(`巨大蓬松的爆炸头，看起来很可笑。`);
				} else if (slave.hLength > 30) {
					r.push(`puffy afro.`);
				} else {
					r.push(`short afro.`);
				}
				break;
			case "cornrows":
				r.push(`${slave.hColor} 头发${slave.hEffect === "none" ? `` : `, that is stylized with ${slave.hEffect},`} 以装饰性的图案紧紧编成贴头辫，盘在 ${his} 头上，垂落着`);
				if (slave.hLength >= 150) {
					r.push(`down calf-length,`);
				} else if (slave.hLength >= 100) {
					r.push(`down ass-length,`);
				} else if (slave.hLength >= 30) {
					r.push(`down long,`);
				} else if (slave.hLength >= 10) {
					r.push(`down shoulder-length,`);
				} else {
					r.push(`down,`);
				}
				r.push(`其中夹杂着彩色珠子。`);
				break;
			case "bun":
				r.push(`${slave.hColor} 头发${slave.hEffect === "none" ? `` : `, that is stylized with ${slave.hEffect},`} is`);
				if (slave.hLength >= 100) {
					r.push(`紧紧塞进一个巨大蓬松的`);
				} else if (slave.hLength >= 30) {
					r.push(`packed into a large`);
				} else if (slave.hLength >= 10) {
					r.push(`tied into a small`);
				} else {
					r.push(`tied into a`);
				}
				r.push(`bun.`);
				break;
			case "messy bun":
				r.push(`${slave.hColor} 头发${slave.hEffect === "none" ? `` : `, that is stylized with ${slave.hEffect},`} is`);
				if (slave.hLength >= 100) {
					r.push(`紧紧塞进一个巨大凌乱的`);
				} else if (slave.hLength >= 30) {
					r.push(`塞进一个又大又乱的`);
				} else if (slave.hLength >= 10) {
					r.push(`被扎成一个乱糟糟的小`);
				} else {
					r.push(`tied into a messy`);
				}
				r.push(`bun.`);
				break;
			case "double buns":
				r.push(`${slave.hColor} 头发${slave.hEffect === "none" ? `` : `, that is stylized with ${slave.hEffect},`} is`);
				if (slave.hLength >= 100) {
					r.push(`紧紧塞进两个巨大的`);
				} else if (slave.hLength >= 30) {
					r.push(`塞进两个大的`);
				} else if (slave.hLength >= 10) {
					r.push(`tied into two small`);
				} else {
					r.push(`tied into two`);
				}
				r.push(`头两侧各有一个发髻。`);
				break;
			case "chignon":
				r.push(`${slave.hColor} 头发${slave.hEffect === "none" ? `` : `, that is stylized with ${slave.hEffect},`} is`);
				if (slave.hLength >= 100) {
					r.push(`紧紧盘成一个巨大的`);
				} else if (slave.hLength >= 30) {
					r.push(`被打成一个大大的结`);
				} else if (slave.hLength >= 10) {
					r.push(`被打成一个小小的结`);
				} else {
					r.push(`knotted into a`);
				}
				r.push(`chignon.`);
				break;
			case "french twist":
				r.push(`${slave.hColor} 头发${slave.hEffect === "none" ? `` : `, that is stylized with ${slave.hEffect},`} is`);
				if (slave.hLength >= 100) {
					r.push(`styled into a grand`);
				} else if (slave.hLength >= 30) {
					r.push(`梳成一个大而精致的`);
				} else if (slave.hLength >= 10) {
					r.push(`梳成一个小巧迷人的`);
				} else {
					r.push(`styled into a`);
				}
				r.push(`french twist.`);
				break;
			case "crown braid":
			case "dutch braid":
			case "double dutch braid":
			case "bangs":
			case "braided":
			case "curled":
			case "dreadlocks":
			case "drills":
			case "hime":
			case "luxurious":
			case "neat":
			case "permed":
			case "ponytail":
			case "strip":
			case "undercut":
			case "tails":
			case "up":
				r.push(`${hairLength}，${slave.hColor} 头发${slave.hEffect === "none" ? `` : ` that has ${slave.hEffect} to it,`}`);
				r.push(App.Desc.hairClothing(slave));
				break;
			case "unique": // For custom hair and really indescribable hairstyles.
				r.push(`${hairLength}，${slave.hColor} 头发${slave.hEffect === "none" ? `` : ` that is stylized with ${slave.hEffect},`} is truly unique to ${him}.`);
				break;
			default:
				r.push(`${slave.hColor} 头发${slave.hEffect === "none" ? `` : `, that is stylized with ${slave.hEffect},`} is ${slave.hStyle} and ${hairLength}.`);
		}
		r.push(`${His}`);
		if (slave.eyebrowHStyle === "bald") {
			r.push(`眉毛不长毛，但如果长的话会是 ${slave.eyebrowHColor} 的颜色。`);
		} else if (slave.eyebrowHStyle === "shaved") {
			r.push(`eyebrows have`);
			if (slave.hStyle === "shaved") {
				r.push(`also`);
			}
			r.push(`已被剃掉。如果看得见，它们会是 ${slave.eyebrowHColor} 的颜色。`);
		} else {
			r.push(`${slave.eyebrowHColor} eyebrows`);
			switch (slave.eyebrowHStyle) {
				case "slanted inwards":
					r.push(`从 ${his} 额头两侧向内斜下，延伸到 ${his} 头部中央。`);
					break;
				case "slanted outwards":
					r.push(`从 ${his} 头部中央向外斜下，延伸到 ${his} 额头两侧。`);
					break;
				case "rounded":
					r.push(`form perfect semicircles.`);
					break;
				case "natural":
					r.push(`自然地贴合${his}眉骨的形状。`);
					break;
				case "curved":
					r.push(`在${his}双眼上方形成小小的"S"形弧线。`);
					break;
				case "straight":
					r.push(`几乎完全笔直，而不是弯曲的。`);
					break;
				case "high-arched":
					r.push(`在 ${his} 额头上形成高高的拱形。`);
					break;
				case "elongated":
					r.push(`被拉长，覆盖${his}眉毛的范围远超平均水平。`);
					break;
				case "shortened":
					r.push(`被缩短，覆盖${his}眉毛的范围远低于平均水平。`);
					break;
				default:
					r.push(`被设计成${slave.eyebrowHStyle}。`);
			}
			r.push(`They're`);
			switch (slave.eyebrowFullness) {
				case "pencil-thin":
					r.push(`不可思议且不自然地轻薄稀疏。`);
					break;
				case "thin":
					r.push(`比通常认为的平均值细得多。`);
					break;
				case "threaded":
					r.push(`造型为两侧较薄，其余正常。`);
					break;
				case "natural":
					r.push(`保持在自然的充盈程度。`);
					break;
				case "tapered":
					r.push(`造型为中间较厚，其余正常。`);
					break;
				case "thick":
					r.push(`比通常认为的平均值粗得多。`);
					break;
				case "bushy":
					r.push(`不可思议且不自然地浓密蓬松。`);
					break;
				default:
					r.push(`${slave.eyebrowFullness}.`);
			}
		}
	} else {
		if (slave.hLength > 20) {
			r.push(`头发从套装里翘出两`);
			if (slave.hLength > 100) {
				r.push(`extremely long`);
			} else if (slave.hLength > 40) {
				r.push(`long`);
			} else {
				r.push(`short`);
			}
			r.push(`尾巴，可用于使用 Fuckdoll 的时候作为把手`);
			if (slave.vagina > -1) {
				r.push(`lower holes.`);
			} else {
				r.push(`rear hole.`);
			}
		} else if (slave.hLength > 5) {
			r.push(`短发被紧身衣紧紧包住。`);
		} else {
			r.push(`头皮被套装紧紧包裹着。`);
		}
	}
	return r.join(" ");
};
