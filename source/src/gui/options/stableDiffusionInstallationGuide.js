// cSpell:ignore Optimise, webui, medvram, rgthree

const A1111InstallHTML = `\n<h1>什么是 Stable Diffusion 和 Automatic1111 的 Stable Diffusion WebUI？</h1>\nStable Diffusion 是一个根据文本提示生成图像的 AI 模型。Automatic1111 的 Stable Diffusion WebUI 是用于运行 Stable Diffusion 的 Web 界面。它是在你的电脑上运行 Stable Diffusion 最简单的方式，并且提供了一个 API，我们可以用它把 Stable Diffusion 集成到其他应用程序中。\n\n<h1>步骤</h1>\n<ol>\n\t<li>安装 Automatic1111 的 Stable Diffusion WebUI</li>\n\t<li>下载相关模型</li>\n\t<li>将模型放入对应目录</li>\n\t<li>配置 Automatic1111 的 Stable Diffusion WebUI</li>\n\t<li>运行 WebUI</li>\n\t<li>确认安装成功</li>\n</ol>\n\n<h2>2. 安装 Automatic1111 的 Stable Diffusion WebUI</h2>\n<p>开始之前，你需要安装 Stable Diffusion WebUI。为此，请按照 <a class="link-external" href="https://github.com/AUTOMATIC1111/stable-diffusion-webui#installation-and-running">Stable Diffusion WebUI GitHub 页面</a>上针对 Windows、Linux 和 Mac 的详细安装说明进行操作。</p>\n\n<h2>3. 下载相关模型</h2>\n<p>现在你需要下载以下模型：</p>\n<ul>\n\t<li><a class="link-external" target="_blank" href="https://civitai.com/models/43331?modelVersionId=94640">MajicMix v6</a></li>\n\t<li><a class="link-external" target="_blank" href="https://huggingface.co/XpucT/Loras/blob/main/LowRA_v2.safetensors">LowRA v2</a></li>\n</ul>\n\n<p>请注意，MajicMix 是一个偏向亚洲女孩的写实模型；如果你的方舟城市更加多元化，你可能更喜欢其他基础模型，比如 <a class="link-external" href="https://civitai.com/models/16804">Life Like Diffusion</a>，或者你可能想尝试完全不同的风格，比如用于动漫风格的 <a class="link-external" href="https://civitai.com/models/2583?modelVersionId=106922">Hassaku</a>。使用其他模型时结果可能会有所不同，因为生成的提示词主要针对这些模型进行了调校，但不要害怕尝试。</p>\n\n<h2>4. 将模型放入对应目录</h2>\n<p>接下来，你需要将模型放入 Stable Diffusion WebUI 中的相应目录：</p>\n<ul>\n\t<li>将 MajicMix v6 放入 <code>stable-diffusion-webui/models/Stable-diffusion</code></li>\n\t<li>将 LowRA v2 放入 <code>stable-diffusion-webui/models/Lora</code></li>\n</ul>\n\n<h2>5. 配置 Automatic1111 的 Stable Diffusion WebUI</h2>\n<p>为了准备运行 WebUI，你需要修改 <code>webui-user.sh</code>（如果你使用 Linux/Mac）或 <code>webui-user.bat</code>（如果你使用 Windows）中的 <code>COMMANDLINE_ARGS</code> 行，使其包含以下内容：</p>\n<p>Linux/Mac：</p>\n<pre><code>export COMMANDLINE_ARGS="--medvram --no-half-vae --listen --port=7860 --api --cors-allow-origins *"</code></pre>\n<p>Windows：</p>\n<pre><code>set COMMANDLINE_ARGS=--medvram --no-half-vae --listen --port=7860 --api --cors-allow-origins *</code></pre>\n\n<p>如果你使用的是基于 Chromium 的主机（Chrome、Edge、FCHost 或类似程序），<i>并且</i>是从本地 HTML 文件而不是 Web 服务器运行 Free Cities，那么你可能需要使用 <code>--cors-allow-origins null</code> 而不是 <code>--cors-allow-origins *</code>。</p>\n\n<h2>6. 运行 WebUI</h2>\n<p>现在你可以通过执行 <code>webui.sh</code>（Linux/Mac）或 <code>webui-user.bat</code>（Windows）来运行 WebUI。请注意，在你使用期间，WebUI 服务器需要一直保持运行。</p>\n\n运行后，打开浏览器并访问 <code>localhost:7860</code>。WebUI 应该会打开。左上角有一个用于选择模型的下拉菜单，在该下拉菜单中选择 MajicMix（或你选择的其他模型）。</p>\n\n<h2>7. 检查是否正常工作</h2>\n<p>此时，如果你进入某个奴隶的详情页面，其图像应该会在短暂延迟（<30 秒）后加载出来。如果似乎无法正常工作，请查看运行 Automatic1111 的 Stable Diffusion WebUI 的终端窗口，看看是否有任何错误。</p>\n<p>如果图像无法足够快地生成，请求将会超时；如果你遇到这种情况，请尝试查找针对你特定硬件配置优化 Stable Diffusion 的指南，或者禁用“放大/高分辨率修复”选项。</p>\n\n<h2>（可选）8. 优化你的安装</h2>\n\n<h3>ADetailer</h3>\n<p><a class="link-external" target="_blank" href="https://github.com/Bing-su/adetailer">ADetailer</a> 是一种高性能的图像细化方式（在某些系统上耗时不到 10ms）</p>\n<p>按照 GitHub 页面上的说明进行安装。记得重启 Stable Diffusion！</p>\n\n<h3>ControlNet 和 OpenPose</h3>\n<p><a class="link-external" target="_blank" href="https://github.com/Mikubill/sd-webui-controlnet">ControlNet</a> 可以精确控制图像布局。Free Cities 可以使用 OpenPose 模块来约束你的奴隶图像中的姿势，这比通过提示词要求姿势可靠得多。</p>\n<p>按照 GitHub 页面上的说明进行安装。你只需要设置一个 OpenPose 模型（可以忽略所有其他模型）。记得重启 Stable Diffusion！</p>\n<p>自定义 OpenPose 姿势（png 或 json）可以下载并放入 Free Cities 安装位置中的 <code>resources/OpenPose</code>，并在“奴隶互动”的“自定义”选项卡中指定。</p>\n\n<h3>Webp 图像</h3>\n<p>WEBP 图像（约 30 kB）占用的空间远小于 JPEG（60-200 kB）或 PNG（1-2.5 MB）。这是让图像显示更快，并减少硬盘占用的一种方法。</p>\n<ol>\n  <li>在 Automatic1111 WebUI 中，点击顶部工具栏中的“设置”</li>\n  <li>然后点击侧边栏顶部的选项（保存图像/网格）。你可能默认就在那里。</li>\n  <li>在第一个文本字段“图像文件格式”中，输入不带引号的“webp”。</li>\n  <li>点击顶部的“应用设置”按钮，然后点击“重新加载 UI”按钮。</li>\n</ol>\n\n<h3>[实验性] 面部替换器</h3>\n\n<div style="border: 1px solid #682860; display: inline-block; padding: 0.5rem; text-align: center; float: right;">\n<p><b>⚠️ 交易提议 ⚠️</b></p>\n<p>游戏获得：目标面部的几张图片</p>\n<p>你获得：拥有与之匹配面部的奴隶</p>\n</div>\n<p>\n非常适合增强面部一致性（可随意切换种子！）和面部融合（给它 2 张脸，它可以换出看起来像他们孩子的结果脸）。<br />\n目前，面部替换器仅适用于 Auto1111，不适用于 ComfyUI。虽然所有模型都可以执行换脸，但当生成的脸型与目标脸型相似时效果最佳。为获得最佳效果，请使用 SD 1.5 或 SDXL，并搭配推荐的 ControlNet。\n</p>\n\n<p>\n要开始使用，请按照以下说明操作，然后在“档案 > 自定义 > 面部替换器”中选择你的目标图像。\n</p>\n\n<p>\n\t我们组合了两个工具来使此功能正常工作：\n\n\t<ul>\n\t\t<li><a class="link-external" target="_blank" href="https://github.com/Mikubill/sd-webui-controlnet/discussions/2442">FaceID</a>，一种面部生成 ControlNet，有助于让脸型与目标匹配（兼容 SD 1.5 和 SDXL）</li>\n\t\t<li><a class="link-external" target="_blank" href="https://codeberg.org/Gourieff/sd-webui-reactor">ReActor</a>，负责执行最终的换脸\n\t</li>\n\t</ul>\n</p>\n\n<p>\n\t要使用面部替换器，请下载以下模型并将其放入你的 <code>models/controlnet</code> 文件夹：\n\n\t<ul>\n\t\t<li>对于 SD 1.5：<a class="link-external" href="https://huggingface.co/h94/IP-Adapter/blob/main/models/ip-adapter-plus-face_sd15.safetensors" rel="noreferrer noopener">ip-adapter-plus-face_sd15.safetensors</a></li>\n\t\t<li>对于 SDXL：<a class="link-external" href="https://huggingface.co/h94/IP-Adapter-FaceID/blob/main/ip-adapter-faceid-plusv2_sdxl.bin" rel="noreferrer noopener">ip-adapter-faceid-plusv2_sdxl.bin</a></li>\n\t</ul>\n\n\t对于 SDXL，还需将 <a class="link-external" href="https://huggingface.co/h94/IP-Adapter-FaceID/blob/main/ip-adapter-faceid-plusv2_sdxl_lora.safetensors" rel="noreferrer noopener">ip-adapter-faceid-plusv2_sdxl_lora.safetensors</a> 放入 <code>models/Lora</code>。\n</p>\n\n<p>要安装 ReActor，请按照 Codeberg 链接中的说明操作。</p>\n\n`;

// cSpell: ignore loras
const loraHTML = `
<h1>Why are LoRAs helpful?</h1>
Slaves in the Free Cities can sometimes have unusual features that Stable Diffusion base models are not trained to handle. LoRAs are small models specifically designed to handle these situations.

<h1>我真的需要所有这些 LoRA 吗？</h1>
每个 LoRA 都有特定的用途; you may install any or all of them at your preference. Without the LoRA for a particular feature, slaves with that feature might not render well.

Note that many of these LoRAs tend to work better on less realistic base models. If you have many slaves with exotic features, it may be worth switching to an anime-style or pseudorealistic model, rather than a realistic one.

下载你打算使用的任何 LoRA 并将其复制到你的 '<code>stable-diffusion-webui/models/Lora/</code>' (A1111) or '<code>ComfyUI/models/loras/</code>' (ComfyUI) 文件夹。
`;

const comfyHTML = `
<h1>What is ComfyUI?</h1>
<p>ComfyUI is a Stable Diffusion UI that has a some performance benefits over A1111's webui and allows for more complicated pipelines.</p>

<h3>Download ComfyUI</h3>
<p>Download the <a class="link-external" target="_blank" href="https://github.com/comfyanonymous/ComfyUI/releases/latest">portable</a> version (Windows) or follow the <a class="link-external" target="_blank" href="https://github.com/comfyanonymous/ComfyUI?tab=readme-ov-file#installing">installation instructions</a> (Linux/Mac (M1 or M2))</p>
<p>Edit <code>run_nvidia_gpu.bat</code> or <code>run_cpu.bat</code> (Windows) to include <code> --port=7860  --enable-cors-header *</code> at the end of the first line. If you are on Linux or Mac run <code>python main.py --port=7860  --enable-cors-header *</code> instead</p>
<p>Use <code> --enable-cors-header null</code> instead of <code> --enable-cors-header *</code> 如果你使用的是基于 Chromium 的宿主环境 (Chrome, Edge, FCHost, or similar) <b>and</b> 你正在从本地 HTML 文件运行 Free Cities，而不是通过网页服务器运行。</p>
<p>Place your models in "ComfyUI/models/checkpoints"</p>

<h3>Install ComfyUI extensions</h3>
<p><a class="link-external" target="_blank" href="https://github.com/ltdrdata/ComfyUI-Manager">ComfyUi Manager</a> - For installing extensions + other QoL features</p>
<p><a class="link-external" target="_blank" href="https://github.com/ltdrdata/ComfyUI-Impact-Pack">Impact-Pack</a> - For Face Detailing + other useful nodes</p>
<p><a class="link-external" target="_blank" href="https://github.com/rgthree/rgthree-comfy">rgthree-comfy</a> - A collection of nodes and improvements</p>
<p><a class="link-external" target="_blank" href="https://github.com/mcmonkeyprojects/sd-dynamic-thresholding">Dynamic CFG</a> - For dynamic thresholding of CFG scales</p>
<p>一些有助于构建自定义工作流的扩展:</p>
<p><a class="link-external" target="_blank" href="https://github.com/jags111/efficiency-nodes-comfyui">efficiency-nodes</a> - 一组 ComfyUI 自定义节点，可帮助简化工作流并减少节点总数。</p>
<p><a class="link-external" target="_blank" href="https://github.com/WASasquatch/was-node-suite-comfyui">WAS Node Suite</a> - 一个适用于 ComfyUI 的节点套件，包含许多新节点，例如图像处理、文本处理等。</p>

Restart ComfyUI

<h3>Make sure ComfyUI is started</h3>
<p>You should see "Starting server" and the API URL.</p>

<h3>Setup FC for ComfyUI integration</h3>
<p>将 AI 用户界面从 A1111 切换为 ComfyUI。</p>
<p>选择你的检查点模型、采样方法和调度方法。</p>

<h3>Confirm successful generation</h3>
<p>如果预览图像未生成且预览是:</p>
<ol>
	<li>A spinner going forever; It's probably an issue with connecting to ComfyUI. Check API URL and ComfyUI setup.</li>
	<li>A blank grey square; 这可能是与提示词相关的问题，请检查 ComfyUI 终端，问题应该会在那里提及。</li>
</ol>

`;

const comfyCustomWorkflowHTML = `\n<h1>在本地托管的 FC 中运行自定义工作流的说明</h1>\n\n<h2>1. 本地托管 FC：</h2>\n<ol>\n  <li>在 FC 目录内运行 <code>compile.bat</code>（Windows）或 <code>compile.sh</code>（Linux/Mac）脚本。</li>\n  <li>按照安装所需依赖项的说明操作，并等待编译器编译 FC。</li>\n  <li>运行 <code>serve.bat</code>（Windows）或 <code>serve.sh</code>（Linux/Mac）脚本以启动本地服务器。</li>\n  <li>打开您的网络浏览器并前往本地服务器网址（通常是 <a class="link-external" target="_blank" href="http://localhost:6969/bin/FC_pregmod.html"><code>http://localhost:6969/bin/FC_pregmod.html</code></a>）。</li>\n  <li>每次更新 FC 时重复步骤 1 和 2。</li>\n  <li>每次想要玩 FC 时重复步骤 3 和 4。</li>\n</ol>\n\n<h2>2. 准备您的工作流：</h2>\n<ol>\n  <li>识别包含种子图像的节点，并在标题中添加单词 "Seed"（不区分大小写）。</li>\n  <li>找到包含正向和负向提示的节点，并分别在标题中添加 "Positive Prompt" 和 "Negative Prompt"（不区分大小写）。如果两个提示在同一个节点中，请将其中一个提示小部件转换为输入，并使用类似 WAS Node Suite 的扩展。</li>\n  <li>确保最终生成的图像连接到 SaveImageWebsocket 节点。</li>\n</ol>\n\n<h2>3. 以 API 格式保存工作流：</h2>\n<ol>\n  <li>在 ComfyUI 的设置中启用开发者模式。</li>\n  <li>点击 "Save in API Format" 按钮。</li>\n  <li>在 "bin/resources" 目录内创建一个名为 "workflows" 的文件夹。</li>\n  <li>将您的工作流文件保存在 "workflows" 文件夹中。</li>\n  <li>在 FC 中，将 AI 预置工作流选项切换为自定义工作流，并将保存的工作流文件的文件名输入到工作流选项字段中。</li>\n</ol>\n\n<p>按照这些步骤操作后，您应该能够在本地托管的 FC 实例中运行自定义工作流。</p>\n\n`;

/**
 * Generates a link which shows the A1111 installation guide.
 * @param {string} [text] link text to use
 * @returns {HTMLElement} link
 */
App.UI.A1111InstallationGuide = function(text) {
	return App.UI.DOM.link(text ? text : "A1111 WebUI 安装指南", () => {
		Dialog.create("A1111 WebUI 安装指南");
		const content = document.createElement("div").innerHTML = A1111InstallHTML;
		Dialog.append(content);
		Dialog.open();
	});
};

/**
 * Generates a link which the LoRA pack installation guide.
 * @param {string} [text] link text to use
 * @returns {HTMLElement} link
 */
App.UI.loraInstallationGuide = function(text) {
	return App.UI.DOM.link(text ? text : "LoRA 安装指南", () => {
		Dialog.create("Stable Diffusion LoRA 安装指南");
		const content = document.createElement("div").innerHTML = loraHTML;
		Dialog.append(content);
		Dialog.open();
	});
};

/**
 * Generates a link with the ComfyUI installation guide.
 * @param {string} [text] link text to use
 * @returns {HTMLElement} link
 */
App.UI.comfyUIInstallationGuide = function(text) {
	return App.UI.DOM.link(text ? text : "ComfyUI 安装指南", () => {
		Dialog.create("ComfyUI 安装指南");
		const content = document.createElement("div").innerHTML = comfyHTML;
		Dialog.append(content);
		Dialog.open();
	});
};

/**
 * Generates a link with the ComfyUI custom workflow guide.
 * @param {string} [text] link text to use
 * @returns {HTMLElement} link
 */
App.UI.comfyUICustomWorkflowGuide = function(text) {
	return App.UI.DOM.link(text ? text : "ComfyUI 自定义工作流指南", () => {
		Dialog.create("ComfyUI 自定义工作流指南");
		const content = document.createElement("div").innerHTML = comfyCustomWorkflowHTML;
		Dialog.append(content);
		Dialog.open();
	});
};
