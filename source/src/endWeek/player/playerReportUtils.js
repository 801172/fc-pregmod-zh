// I'm thinking of tearing this out of the pregnancy breast growth and instead taking a start point and an end point and then reporting a summation of any noteworthy changes after the physical block of the week.
// Weight would also be relevant for this.
// Maybe even height on growth drugs?
App.EndWeek.Player.bustUp = function(PC, oldCupSize) {
	let outcome = "";

	if (oldCupSize >= 10000) {
		// do nothing
	} else if (oldCupSize >= 9000) {
		if (PC.boobs >= 10000) {
			// wip
		}
	} else if (oldCupSize >= 8500) {
		if (PC.boobs >= 9000) {
			// wip
		}
	} else if (oldCupSize >= 8000) {
		if (PC.boobs >= 8500) {
			// wip
		}
	} else if (oldCupSize >= 7500) {
		if (PC.boobs >= 8000) {
			// wip
		}
	} else if (oldCupSize >= 7000) {
		if (PC.boobs >= 7500) {
			// wip
		}
	} else if (oldCupSize >= 6500) {
		if (PC.boobs >= 7000) {
			// wip
		}
	} else if (oldCupSize >= 5500) {
		if (PC.boobs >= 6500) {
			// wip
		}
	} else if (oldCupSize >= 5100) {
		if (PC.boobs >= 5500) {
			// wip
		}
	} else if (oldCupSize >= 4700) {
		if (PC.boobs >= 5100) {
			// wip
		}
	} else if (oldCupSize >= 4300) {
		if (PC.boobs >= 4700) {
			// wip
		}
	} else if (oldCupSize >= 3950) {
		if (PC.boobs >= 4300) {
			// wip
		}
	} else if (oldCupSize >= 3600) {
		if (PC.boobs >= 3950) {
			// wip
		}
	} else if (oldCupSize >= 3250) {
		if (PC.boobs >= 3600) {
			// wip
		}
	} else if (oldCupSize >= 2900) {
		if (PC.boobs >= 3250) {
			// wip
		}
	} else if (oldCupSize >= 2600) {
		if (PC.boobs >= 2900) {
			// wip
		}
	} else if (oldCupSize >= 2300) {
		if (PC.boobs >= 2600) {
			// wip
		}
	} else if (oldCupSize >= 2050) {
		if (PC.boobs >= 2300) {
			// wip
		}
	} else if (oldCupSize >= 1800) {
		if (PC.boobs >= 2050) {
			// wip
		}
	} else if (oldCupSize >= 1600) {
		if (PC.boobs >= 1800) {
			// wip
		}
	} else if (oldCupSize >= 1400) {
		if (PC.boobs >= 1600) {
			// wip
		}
	} else if (oldCupSize >= 1200) {
		if (PC.boobs >= 1400) {
			outcome = `你的书桌正逐渐开始消失; <span class="change positive">H-cups will do that.</span>`;
		}
	} else if (oldCupSize >= 1000) {
		if (PC.boobs >= 1200) {
			outcome = `Nothing fits comfortably now; your tailor says <span class="change positive">it's your G-cup knockers.</span> Your back agrees.`;
		}
	} else if (oldCupSize >= 800) {
		if (PC.boobs >= 1000) {
			outcome = `你穿胸罩时把它撑开了; <span class="change positive">time to order some F-cups.</span>`;
		}
	} else if (oldCupSize >= 650) {
		if (PC.boobs >= 800) {
			outcome = `它们的凸起程度，还有一番快速的测量，都表明 <span class="change positive">you now sport DDs.</span>`;
		}
	} else if (oldCupSize >= 500) {
		if (PC.boobs >= 650) {
			outcome = `They're big, sensitive, <span class="change positive">and now a D-cup.</span>`;
		}
	} else if (oldCupSize >= 400) {
		if (PC.boobs >= 500) {
			outcome = `它们现在从你的胸罩里明显地溢出来，这意味着 <span class="change positive">你已经升级到 C 罩杯了。</span>`;
		}
	} else if (oldCupSize >= 300) {
		if (PC.boobs >= 400) {
			outcome = `在上衣开始让你觉得太紧之后，一番快速的测量表明 <span class="change positive">you are now a B-cup!</span>`;
		}
	} else {
		if (PC.boobs >= 300) {
			outcome = `They've gotten so big that <span class="change positive">你现在能填满 A 罩杯的胸罩了。</span>`;
		}
	}
	return outcome;
};
