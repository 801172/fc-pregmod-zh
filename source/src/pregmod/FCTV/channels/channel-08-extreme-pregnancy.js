/**
 * @file channel-08-extreme-gestation-for-fun-and-profit.js - FCTV Channel 8: "极端妊娠：乐趣与利润"
 */

App.Data.FCTV.channels.set(8, {
	tags: {hyperPreg: true, preg: true},
	loop: true,
	intro: `目前播放的是“极端妊娠趣味与盈利”系列节目的预览，由Millie主持。节目似乎将涵盖从极端妊娠到母性植入物的各种内容，甚至暗示某种医疗技术，可以让男性通过肛门怀孕，详细展示如何将精液注入直肠，让胚胎在肠道内生长，甚至描述男性如何在怀孕期间承受剧烈的腹痛与排便失控的羞辱过程。`,
	episode: [
		{
			text: null,
			slaves: [
				App.Data.FCTV.actors.millie
			],
		},
	]
});
