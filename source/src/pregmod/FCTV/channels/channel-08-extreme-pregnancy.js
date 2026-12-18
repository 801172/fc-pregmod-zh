/**
 * @file channel-08-extreme-gestation-for-fun-and-profit.js - FCTV Channel 8: "极端妊娠：乐趣与利润"
 */

App.Data.FCTV.channels.set(8, {
	tags: {hyperPreg: true, preg: true},
	loop: true,
	intro: `目前显示的是如何系列节目 "Extreme Gestation for Fun and Profit" 的预览，由 Millie 主持。似乎这个节目将涵盖从超妊娠到母性植入物，甚至暗示某种医疗技术，允许男性通过肛门怀孕。`,
	episode: [
		{
			text: null,
			slaves: [
				App.Data.FCTV.actors.millie
			],
		},
	]
});
