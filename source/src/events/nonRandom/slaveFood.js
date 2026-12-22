App.Events.PSlaveFood = class PSlaveFood extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	get eventName() {
		return "奴隶食物";
	}

	execute(node) {
		let r = [];
		const {
			HeA, HisA,
			heA, hisA, himA, girlA, himselfA, womanA
		} = getPronouns(assistant.pronouns().main || {pronoun: 1}).appendSuffix("A");

		r.push(`你办公桌对面的屏幕亮了起来，`);
		if (V.assistant.personality <= 0) {
			r.push(`显示着你私人助理的标志，表明它有一项复杂的事务要报告。当你指示它继续时，它显示`);
		} else {
			r.push(`接着${V.assistant.name}的头像出现在上面，正坐着，表示${heA}有复杂的事要提。当你让${himA}继续时，${heA}回顾`);
		}
		r.push(`刚刚发表的医学研究，深入探讨了你的奴隶所食用的流质饮食的长期影响。当前这一代奴隶是第一批实验对象，关于多年现代奴役影响的新发现层出不穷。显然，食用最先进的奴隶食品会导致奴隶的消化道缓慢萎缩，那些柔软的肠道壁逐渐变薄、松弛，仿佛被腐蚀一般。奴隶消化奴隶食品的能力似乎并未受到明显影响；这种萎缩是身体在长期无需应对任何消化挑战下的自然反应，一旦萎缩到剩余的消化能力恰好足以处理流质奴隶食品的程度，就会停止。目前已知的唯一负面影响是，当他们试图重新适应正常食物时，会遭遇极度的不适，那种被食物灼烧、堵塞、撕裂的感觉令人难以忍受，而且食用奴隶食品的时间越长，这种痛苦就越剧烈，甚至可能导致肠道彻底崩溃。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`"总之，"`);
		if (V.assistant.personality <= 0) {
			r.push(`你的助理念道：“那些彻底适应了奴隶食物的奴隶，只要他们继续当奴隶，大概率不会受到什么影响。但要是他们被释放了，就只能继续获取那种液体奴隶食物，或者去经历一段艰难到甚至不可能完成的饮食转变。” ${HeA}停顿了一下，声音低沉而缓慢。“除非有人站出来公开承认这件事，否则这消息大概只会是奴隶们私下里传来的谣言罢了。”`);
		} else {
			r.push(`${heA} 说：“那些长期吃奴隶食物，以至于身体已经依赖它的奴隶，只要继续当奴隶，就完全没问题。但一旦她们被解放，就必须继续吃奴隶食物，或者想办法换成别的东西——否则身体会崩溃。而这种转换，还从未有人尝试过。”`);
			switch (V.assistant.appearance) {
				case "monstergirl":
					r.push(`怪物${girlA}露出${hisA}的獠牙并变得非常坚硬。"它们卡住了，"${heA}说。"它们永远都是奴隶。" ${HeA}暂停了一下。`);
					break;
				case "shemale":
					r.push(`变性人开始抚摸 ${himselfA}。"他们的肛门将永远干净且适合性交，" ${heA}说道，开始射精。`);
					break;
				case "amazon":
					r.push(`亚马逊女战士看起来很满意。“她们正在改变以适应自己的位置，”${heA}说道。`);
					break;
				case "businesswoman":
					r.push(`这位商务${womanA}为${himselfA}扇着风，看上去热得不行。“这也是他们与你绑定的另一种方式，”${heA}气喘吁吁地说。`);
					break;
				case "fairy":
					r.push(`小仙女咯咯笑着，单脚旋转了一圈。"看来他们这辈子都要由我们照顾了！"${HeA}停了下来。`);
					break;
				case "pregnant fairy":
					r.push(`小仙女咯咯笑着，飞快地扇动${hisA}翅膀。“看来他们这辈子都得由我们照顾了！”${HisA}翅膀安静下来。`);
					break;
				case "goddess":
					r.push(`女神笑容满面。“太美妙了，”${heA}容光焕发地说，“他们的位置就在这里，和我们在一起。”${HeA}停顿了一下。`);
					break;
				case "hypergoddess":
					r.push(`满身孩子的女神笑容满面。“太美妙了，”${heA}容光焕发地说，“他们就像我们的孩子，而这座巨构城市就是我们的子宫；即使出生后，他们也永远与我们相连。”${HeA}停顿了一下。`);
					break;
				case "loli":
					r.push(`小${girlA}开心地笑着，蹦蹦跳跳。“那我们可以永远做朋友了？太棒了！”${HeA}停顿了一下。`);
					break;
				case "preggololi":
					r.push(`小${girlA}开心地笑了。“这样我们就能永远做朋友了？太好了！”${HeA}停顿了一下。`);
					break;
				case "angel":
					r.push(`天使皱起眉头。“多么不公平。但你会照顾你的羊群，对吧？”`);
					break;
				case "cherub":
					r.push(`小天使停顿了一下。"那意味着他们不能离开你的羊群，必须待在你附近，对吧？"`);
					break;
				case "incubus":
					r.push(`梦魔坏笑一声。“我无所谓。洞就是洞。”`);
					break;
				case "succubus":
					r.push(`魅魔皱起眉头。"那意味着它们在重塑自身以更好地贴合你。那才是我的工作。"`);
					break;
				case "imp":
					r.push(`小恶魔笑道：“他们现在不过是玩具，再也不会被允许自由了！”`);
					break;
				case "witch":
					r.push(`女巫沉思道：“这大概比施法更方便，副作用也更小。上次那个法术的事，再次抱歉。”`);
					break;
				case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
					r.push(`它开始兴奋地抽动。"这意味着它的消化道是空的。想想现在能塞进去多少幼崽！"它的化身是否可见挺直，也许？有时候很难分辨。`);
					break;
				case "schoolgirl":
					r.push(`学校${girlA}残忍地嗤笑。“要么吸屌，要么饿死，”${heA}窃笑道。`);
					break;
				default:
					r.push(`${HisA} 符号缓慢旋转。`);
			}
			r.push(`“真相会传出去的，但除非你自己公开，否则它只会是奴隶之间的谣言。”`);
		}
		V.revealFoodEffects = 0;

		App.Events.addResponses(node, [
			new App.Events.Result(`向你的奴隶隐瞒这些效果！`, conceal),
			new App.Events.Result(`向你的奴隶坦白真相`, admit)
		]);

		function conceal() {
			return `你的奴隶不需要知道，他们吞咽下的每一口食物，都让那遥远未来可能降临的自由之光一点点被吞噬，变得越来越暗淡、越来越模糊。奴隶们总是喋喋不休地交谈，谣言在他们之间疯狂传播，真相早已被唾沫和谎言淹没。研究发现的那些症状的残酷讽刺在于，只要他们继续吃着这被下药的奴隶食物，他们就永远无法察觉身体的异变——那些逐渐溃烂的伤口、不断渗出的脓血、被药物麻痹的神经，以及那逐渐丧失的意识，都将在他们毫无察觉的情况下悄然蔓延。`;
		}

		function admit() {
			V.revealFoodEffects = 1;
			return `你的新奴隶在训练中已经会得到关于奴隶食物运作方式的简单解释。你只是附加了一项说明，大意是奴隶的身体会逐渐适应奴隶食物，慢慢变得难以、并最终无法吃其他任何东西。没有立刻的反应，但消息开始在奴隶之间传开。他们会根据各自的态度，对新揭示的食物性质作出反应。`;
		}
	}
};
