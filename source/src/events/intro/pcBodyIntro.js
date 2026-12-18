App.Intro.PCBodyIntro = function() {
	V.PC.actualAge = Math.clamp(V.PC.actualAge, 10, 80);

	const el = new DocumentFragment();
	let r = [];

	r.push(`自由城邦的大多数奴隶主都是男性。旧世界原有的权力结构大多迁移到了新世界，在自由城邦做一名自由女性往往非常艰难。有些人设法闯出了一条路，但在许多生态城里，男人是所有者，女人是被拥有者。作为生态城的所有者和领导者，你会显得格外引人注目，但`);
	r.push(App.UI.DOM.makeElement("span", `你的商务装下面是什么？`, ["intro", "question"]));
	App.Events.addNode(el, r, "p");

	el.append(body());
	el.append(age());
	el.append(nameIndulgence());
	el.append(endScene());

	return el;

	function body() {
		const el = document.createElement("p");
		const options = new App.UI.OptionsGroup();
		let r = [];

		// Gender
		r.push(`You are a`);
		if (V.PC.genes === "XX") {
			r.push(`woman`);
		} else {
			r.push(`man`);
		}
		r.push(`with a`);
		if (V.PC.title > 0) {
			r.push(`男性化的体型，并将被称为<strong>主人。</strong>`);
		} else {
			r.push(`女性的身材，并将被称为<strong>女主人。</strong>`);
		}
		options.addOption(r.join(" "), "title", V.PC)
			.addValue("Masculine appearance", 1)
			.addValue("Feminine appearance", 0)
			.addComment("此选项会影响场景。女性气质可能会在未来增加难度，但目前只有你的胸部和下体重要。");

		// Chest
		options.addOption("在我的西装外套下", "boobs", V.PC)
			.addValue((V.PC.title > 0) ? `Masculine muscles` : `A flat chest`, 200)
			.addValue("Feminine breasts", 900)
			.addComment("这些选项将影响场景。拥有运动型乳房会增加难度");

		// Lower deck
		r = [];
		let option;
		r.push(`在我定制西装的前襟后面`);
		if (V.PC.dick !== 0) {
			if (V.PC.vagina !== -1) {
				r.push(`裤子，<strong> 既有阴茎也有阴道。</strong>`);
				option = options.addCustomOption(r.join(" "))
					.addButton("Remove the penis", penisRemove)
					.addButton("Remove the vagina", vaginaRemove);
			} else {
				r.push(`裤子，一个 <strong> 阴茎。</strong>`);
				option = options.addCustomOption(r.join(" "))
					.addButton(
						"Switch to vagina",
						() => {
							penisRemove();
							V.PC.genes = "XX";
							vaginaAdd();
						},
						"PC Body Intro"
					)
					.addButton("Add a vagina", vaginaAdd);
			}
		} else {
			r.push(`裙子，一个 <strong> 阴道。</strong>`);
			option = options.addCustomOption(r.join(" "))
				.addButton(
					"Switch to penis",
					() => {
						penisAdd();
						V.PC.genes = "XY";
						vaginaRemove();
					},
					"PC Body Intro"
				)
				.addButton("Add a penis", penisAdd);
		}
		option.addComment(`这些选项会影响性爱场景。女性化选项会增加难度。`);

		el.append(options.render());

		return el;

		function penisAdd() {
			V.PC.dick = 4;
			V.PC.balls = 3;
			V.PC.scrotum = 3;
			V.PC.prostate = 1;
		}

		function penisRemove() {
			V.PC.dick = 0;
			V.PC.balls = 0;
			V.PC.scrotum = 0;
			V.PC.prostate = 0;
		}

		function vaginaAdd() {
			V.PC.vagina = 1;
			V.PC.ovaries = 1;
		}

		function vaginaRemove() {
			V.PC.vagina = -1;
			V.PC.ovaries = 0;
		}
	}

	function age() {
		const el = document.createElement("p");
		const options = new App.UI.OptionsGroup();

		App.UI.DOM.appendNewElement("div", el, `How old are you?`, ["intro", "question"]);
		const r = [];
		r.push(`你是`);
		if (V.PC.actualAge >= 65) {
			r.push(`年事已高。你已经为自己留下了一份遗产，而且还没有走完人生。`);
		} else if (V.PC.actualAge >= 50) {
			r.push(`已步入中年。你已闯出名堂，而且风采依旧。`);
		} else if (V.PC.actualAge >= 35) {
			r.push(`步入中年。你事业有成，仍保留着一些青春活力。`);
		} else if (V.PC.actualAge >= 22) {
			r.push(`出人意料地年轻。你得证明自己，不过你精力旺盛得很。`);
		} else if (V.PC.actualAge >= 14) {
			r.push(`极其年轻。你还什么都不是，但充满青春活力，准备让世界属于你。`);
		} else {
			r.push(`只是个孩子。你也许已经获得解放，但社会不会接受你当领袖。`);
		}
		r.push(`Your age:`);
		options.addOption(r.join(" "), "actualAge", V.PC).showTextBox()
			.addComment(`年长的玩家角色起始声望更高，维持声望也稍微容易些，但性精力略少。极其年轻的人物不会被社会接受，未成年者更是如此，并且会面临额外的障碍和麻烦。`);

		el.append(options.render());

		return el;
	}

	function nameIndulgence() {
		const el = document.createElement("p");
		const options = new App.UI.OptionsGroup();

		App.UI.DOM.appendNewElement("div", el, `你的名字和另一种嗜好是什么？`, ["intro", "question"]);

		App.UI.Player.names(options);
		App.UI.Player.refreshmentChoice(options);

		el.append(options.render());

		return el;
	}

	function endScene() {
		const el = document.createElement("p");
		el.append(
			App.UI.DOM.link(
				"确认玩家角色概览",
				() => {
					App.UI.Player.syncAgeBasedParameters();
				},
				[],
				"PC Appearance Intro"
			)
		);

		return el;
	}
};
