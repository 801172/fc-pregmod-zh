/* events/inspection.js —— 随机单人事件：办公室例行检视
 *
 * 结构照官方 App.Events 写法：
 *   eventPrerequisites() -> [() => bool]        世界/玩家层面条件
 *   actorPrerequisites() -> [[s => bool, ...]]  每个 actor 一组谓词
 *   get weight()                                被抽中的相对权重
 *   execute(node)                               往 DocumentFragment 里写内容
 * 类必须挂在 App.Events 上（读档时引擎按类名 new 回来）。
 *
 * 中文文本约定：代词一律由 getPronouns() 判定，不写死「他/她」。
 */
App.Events.ZhInspection = class ZhInspection extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.seeExtreme != 0
		];
	}

	actorPrerequisites() {
		return [[
			s => isSlaveAvailable(s),
			s => s.living === 1,
			s => canSee(s) && canHear(s),
			s => s.devotion > 0
		]];
	}

	get weight() {
		return 4;
	}

	execute(node) {
		const slave = getSlave(this.actors[0]);
		const pr = getPronouns(slave);
		const T = pr.pronoun === "she" ? "她" : "他";
		const TDE = pr.pronoun === "she" ? "她的" : "他的";
		const name = SlaveFullName(slave);

		App.Events.drawEventArt(node, slave, "no clothing");

		App.Events.addParagraph(node, [
			`${name}按约定时间走进办公室，停在桌前一步的位置，双手交叠，等你开口。`,
			`${T}记得规矩：未经允许不先说话，眼睛落在你胸口高度，不直视也不闪避。`,
			`办公室里安静得能听见${TDE}呼吸刻意放轻的声音。`
		]);

		const responses = [];

		responses.push(new App.Events.Result("逐项检查", function inspectAll() {
			slave.devotion += 4;
			slave.trust += 3;
			const flavor = jsEither([
				`你从仪态看到指甲，从皮肤状态看到站姿的稳定性，${T}全程一动不动。`,
				`你绕到${T}身后看了一遍背线和脚跟落点，${T}的肩膀在你说出「合格」之后才松下来。`,
				`你指出三处细节，${T}都记下了，末了低声复述一遍，怕记错。`
			]);
			return `${flavor}检查结束后${T}退到门口，走出去之前的最后一步比进来时稳。`;
		}, "忠诚与信任上升。"));

		responses.push(new App.Events.Result("只问一句话", function askOne() {
			slave.devotion += 2;
			slave.trust -= 1;
			repX(20, "event");
			return `你只问${T}这周过得怎么样。${T}停顿了一下，然后给了个不像标准答案的回答——` +
				`比任何一次逐项检查都更让你确认${T}还有自己的心思。`;
		}, "少量声望。"));

		responses.push(new App.Events.Result("让她回去继续", function sendBack() {
			slave.devotion += 1;
			return `你摆手让${T}回去做该做的事。${T}躬身退出，脚步很快，像是怕你改主意。`;
		}));

		App.Events.addResponses(node, responses);
	}
};

/* 注册进「随机单人事件」池：池内存的是**实例**，类要在 App.Events 上 */
(function () {
	const pool = App.Mods.events.random.individual;
	for (const ev of pool) {
		if (ev instanceof App.Events.ZhInspection) { return; }
	}
	pool.push(new App.Events.ZhInspection([], {}));
})();

App.Modding.scriptDone();
