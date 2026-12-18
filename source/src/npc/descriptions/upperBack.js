/**
 * @param {FC.SlaveState} slave
 * @returns {string}
 */
App.Desc.upperBack = function(slave) {
	const r = [];
	const {
		him, he, He, his, His, himself
	} = getPronouns(slave);


	r.push(`On ${his} back,`);

	if (slave.wingsShape === "angel") {
		r.push(`${he} 有一对${slave.appendagesColor}天使般的翅膀${slave.appendagesEffect === "none" ? `` : ` that have ${slave.appendagesEffect} on them`}. They give ${him} a noble appearance.`);
	} else if (slave.wingsShape === "seraph") {
		r.push(`${he} 有三对看起来雄伟的、${slave.appendagesColor} 天使翅膀${slave.appendagesEffect === "none" ? `` : ` that have ${slave.appendagesEffect} on them`} and can move simultaneously.`);
	} else if (slave.wingsShape === "demon") {
		r.push(`${he} 有一对光滑性感的${slave.appendagesColor}恶魔翅膀${slave.appendagesEffect === "none" ? `` : ` that have ${slave.appendagesEffect} on them`}。当 ${he} 调情时，${He} 喜欢把它们缠绕在 ${himself} 身上。`);
	} else if (slave.wingsShape === "dragon") {
		r.push(`${he} 长着一对气势逼人的${slave.appendagesColor}龙翼${slave.appendagesEffect === "none" ? `` : ` that have ${slave.appendagesEffect} on them`}; 它们往往会在……时带起一阵微风 ${he} flaps them.`);
	} else if (slave.wingsShape === "phoenix") {
		r.push(`${he} 长着一对华丽的${slave.appendagesColor}凤凰翅膀${slave.appendagesEffect === "none" ? `` : ` that have ${slave.appendagesEffect} on them`}; 当笼罩在黑暗中时，它们会发出荧光。`);
	} else if (slave.wingsShape === "bird") {
		r.push(`${he} 长着一对柔软的${slave.appendagesColor}羽翼${slave.appendagesEffect === "none" ? `` : ` that have ${slave.appendagesEffect} on them`}.`);
	} else if (slave.wingsShape === "fairy") {
		r.push(`${he} 有一对小巧玲珑、半透明的${slave.appendagesColor}仙子翅膀${slave.appendagesEffect === "none" ? `` : ` that have ${slave.appendagesEffect} on them`}。它们的形状像叶子，${he} 兴奋时往往会轻轻颤动。`);
	} else if (slave.wingsShape === "butterfly") {
		r.push(`${he} 有一对又大又宽的${slave.appendagesColor}蝴蝶翅膀${slave.appendagesEffect === "none" ? `` : ` that have ${slave.appendagesEffect}`}，上面有虹彩般的光泽花纹。${His} 兴奋时翅膀往往会轻轻颤动。`);
	} else if (slave.wingsShape === "moth") {
		r.push(`${he} 有一对又大又柔软的${slave.appendagesColor}蛾翅${slave.appendagesEffect === "none" ? `` : ` that have ${slave.appendagesEffect}`}，上面有独特的 ${slave.patternColor} 图案。${His} 翅膀在兴奋时往往会颤动。`);
	} else if (slave.wingsShape === "insect") {
		r.push(`${he}有一对精致透明的昆虫翅膀，${he}兴奋时往往会扑扇起来。`);
	} else if (slave.wingsShape === "evil") {
		r.push(`${he} 长着一对${slave.appendagesColor}的恶魔般翅膀${slave.appendagesEffect === "none" ? `` : ` that have ${slave.appendagesEffect} on them`}。它们看起来阴森而令人不安。`);
	} else if (slave.appendages === "falcon") {
		r.push(`${he} 有一对巨大的${slave.appendagesColor}翅膀${slave.appendagesEffect === "none" ? `` : ` that have ${slave.appendagesEffect} on them`}。它们由先进的合成合金制成。翅膀使其能够快速空中移动，用锋利的边缘横扫目标，并可用于阻挡投射物。`);
	} else if (slave.appendages === "arachnid") {
		r.push(`${he}有一套八条${slave.appendagesColor}致命蜘蛛腿。这些腿由先进的合成合金制成。它们不仅极其耐用，而且非常轻，可以伸展到原长度的三倍。内置人工智能有助于战斗、三维机动和附肢协调。`);
	} else if (slave.appendages === "kraken") {
		r.push(`${he} 有一组八条${slave.appendagesColor}触手${slave.appendagesEffect === "none" ? `` : ` that have ${slave.appendagesEffect} on them`}。触手由先进的合成合金制成。除了非常轻之外还极其耐用，使触手能够伸展到原本长度的三倍。内置的 AI 有助于战斗、三维机动和附肢协调。`);
	} else if (slave.appendages === "sex") {
		r.push(`${he} 长着一套八条${slave.appendagesColor}的快感附肢${slave.appendagesEffect === "none" ? `` : ` that have ${slave.appendagesEffect} on them`}。这些柔韧的附肢都有不同形状的尖端，内置振动和润滑剂分配功能。`);
	} else if (slave.appendages === "flight") {
		r.push(`${he} 长着一对巨大的${slave.appendagesColor}金属翅膀${slave.appendagesEffect === "none" ? `` : ` that have ${slave.appendagesEffect} on them`}。其耐用的框架由先进材料制成，足够轻便，使其小型推进器能够支持飞行，同时又足够坚固以维持结构完整性。`);
	}

	if (slave.PBack === 0 && slave.wingsShape !== "none"){
		r.push(` ${He}天生就有它们，而且完全是自然的。`);
	}

	if (slave.fuckdoll > 0){
		r.push(`因为${he}是个妓女，所以自己控制${his}翅膀的能力在${his}上已被禁用。`);
	}

	return r.join(" ");
};
