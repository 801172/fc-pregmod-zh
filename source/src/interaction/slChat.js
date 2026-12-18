// cspell:ignore Ooobabooga, KBCPP

/**
 * @param {FC.SlaveState} slave
 * @returns {HTMLParagraphElement}
 */
App.UI.SlaveInteract.chat = function(slave) {
	const p = document.createElement("p");
	p.id = "chat-tab";

	// Inject the chatbox inside this tab
	const chatContainer = document.createElement("div");
	chatContainer.id = "chat-container";
	chatContainer.style.width = "50%";
	chatContainer.style.height = "50%";
	chatContainer.style.background = "rgba(0,0,0,0.8)";
	chatContainer.style.color = "white";
	chatContainer.style.border = "1px solid white";
	chatContainer.style.padding = "10px";
	chatContainer.style.overflow = "hidden";
	chatContainer.style.display = "flex";
	chatContainer.style.flexDirection = "column";
	chatContainer.style.zIndex = "9999";

	// Create the chat history (scrollable)
	const chatHistory = document.createElement("div");
	chatHistory.id = "chat-history";
	chatHistory.style.flexGrow = "1";
	chatHistory.style.overflowY = "auto";
	chatHistory.style.height = "80%";
	chatHistory.style.padding = "5px";
	chatHistory.style.borderBottom = "1px solid white";

	// Create the chat input field
	const chatInput = document.createElement("input");
	chatInput.id = "chat-input";
	chatInput.type = "text";
	chatInput.style.width = "100%";
	chatInput.style.marginTop = "5px";
	chatInput.style.background = "black";
	chatInput.style.color = "white";
	chatInput.style.border = "1px solid white";
	chatInput.style.padding = "5px";

	// Append chat elements inside the tab
	chatContainer.append(chatHistory, chatInput);
	p.append(chatContainer);

	// Extract and Store Description (Directly in Chat Tab)
	let extractedSlaveDescription = "";
	let extractedPlayerDescription = "";
	let extractedFamilyDescription = "";

	function extractSlaveDescription() {
		let slaveLongDescription = App.Desc.longSlave(slave, {noArt: true, links: true});
		if (slaveLongDescription instanceof DocumentFragment) {
			let textParts = [];
			slaveLongDescription.childNodes.forEach(node => {
				if (node.nodeType === Node.TEXT_NODE) {
					textParts.push(node.textContent.trim());
				} else if (node.nodeType === Node.ELEMENT_NODE) {
					textParts.push(node.innerText || node.textContent.trim());
				}
			});
			extractedSlaveDescription = textParts.filter(text => text).join("\n");
		} else if (typeof slaveLongDescription === "string") {
			extractedSlaveDescription = slaveLongDescription.trim();
		}
	}

	function extractPlayerDescription() {
		let playerLongDescription = App.Desc.Player.longDescription(V.PC);
		if (playerLongDescription instanceof DocumentFragment) {
			let textParts = [];
			playerLongDescription.childNodes.forEach(node => {
				if (node.nodeType === Node.TEXT_NODE) {
					textParts.push(node.textContent.trim());
				} else if (node.nodeType === Node.ELEMENT_NODE) {
					textParts.push(node.innerText || node.textContent.trim());
				}
			});
			extractedPlayerDescription = textParts.filter(text => text).join("\n");
		} else if (typeof playerLongDescription === "string") {
			extractedPlayerDescription = playerLongDescription.trim();
		}
	}

	function extractFamilyDescription() {
		let familyLongDescription = App.Desc.family(V.PC, true);
		if (familyLongDescription instanceof DocumentFragment) {
			let textParts = [];
			familyLongDescription.childNodes.forEach(node => {
				if (node.nodeType === Node.TEXT_NODE) {
					textParts.push(node.textContent.trim());
				} else if (node.nodeType === Node.ELEMENT_NODE) {
					textParts.push(node.innerText || node.textContent.trim());
				}
			});
			extractedFamilyDescription = textParts.filter(text => text).join("\n");
		} else if (typeof familyLongDescription === "string") {
			extractedFamilyDescription = familyLongDescription.trim();
		}
	}


	// Call extraction function on tab load
	extractSlaveDescription();
	extractPlayerDescription();
	extractFamilyDescription();

	// Chat Function
	async function sendMessageToAI(userMessage) {
		try {
			const systemMessage = "(ROLE: 你是角色扮演游戏系统的一部分，正在扮演一个与玩家角色互动的NPC，只写出NPC对玩家的回应)\n(RULES: 沉浸感是关键，不要提及数值或游戏设计元素，数值可以融入对话中但不要明说，只写NPC的对话，不要写玩家的) (STYLE: 写一到两段对话，可能涉及多个NPC，忽略之前的回复或输入，因为它可能指向不同的对话，始终以提供的输入重新开始，始终以第一人称视角从NPC对玩家的角度来写)"

			const playerDescriptionIntro = "玩家角色的描述以其视角的第一人称给出：\n"
			const playerDescriptionContext = extractedPlayerDescription ? `玩家描述：\n${extractedPlayerDescription}` : "";
			const familyDescriptionContext = extractedFamilyDescription ? `\n\nPlayer Family Description:\n${extractedFamilyDescription}` : "";
			const playerTitleContext = `在正式场合，你会被宣布为${PCTitle()}。不过在奴隶面前，你更愿意被称作${properMaster()}。`;

			const slaveDescriptionContext = extractedSlaveDescription ? `\n\nSlave Description:\n${extractedSlaveDescription}` : "";

			const response = await fetch(V.aiChatUrl, {
				method: "POST",
				headers: {
					"Content-Type": "application/json"
				},
				body: JSON.stringify({
					model: "mistral-7b",
					messages: [
						{
							role: "system",
							content: systemMessage
						},
						{
							role: "system",
							content: "该角色是玩家角色拥有的一名奴隶。" + slaveDescriptionContext
						},
						{
							role: "system",
							content: playerDescriptionIntro + familyDescriptionContext + playerDescriptionContext + playerTitleContext
						}, // Include extracted description
						{role: "user", content: userMessage}
					],
					max_tokens: 1024,
					temperature: V.aiChatTemp,
					min_p: V.aiChatMinP,
					repetition_penalty: 1.1
				})
			});

			const data = await response.json();
			console.log("AI Response:", data);

			if (data && data.choices && data.choices.length > 0) {
				return data.choices[0].message.content.trim();
			} else {
				return "⚠️ AI 响应无效！请检查你的自托管 LLM 后端（Ooobabooga、KBCPP）以及你的 IP 地址/权限";
			}
		} catch (error) {
			console.error("与AI通信时出错：", error);
			return "⚠️ 连接 AI 出错！⚠️ 请检查你的自托管 LLM 后端（Ooobabooga、KBCPP）以及你的 IP 地址/权限";
		}
	}

	// Attach event listener inside siChat.js
	chatInput.addEventListener("keypress", async function(event) {
		if (event.key === "Enter") {
			let userMessage = chatInput.value.trim();
			if (userMessage) {
				let userMessageDiv = document.createElement("div");
				userMessageDiv.textContent = "Player: " + userMessage;
				chatHistory.append(userMessageDiv);
				chatInput.value = "";
				chatHistory.scrollTop = chatHistory.scrollHeight; // Auto-scroll

				// Send message to AI using local function
				let aiResponse = await sendMessageToAI(userMessage);

				let aiMessageDiv = document.createElement("div");
				aiMessageDiv.textContent = slave.slaveName + " " + slave.slaveSurname + ":" + aiResponse;
				aiMessageDiv.style.color = "lightblue";
				chatHistory.append(aiMessageDiv);
				chatHistory.scrollTop = chatHistory.scrollHeight; // Auto-scroll
			}
		}
	});

	return p;
};
