// cSpell:ignore fchost, megajs

// @ts-ignore
import jetpack from "fs-jetpack";
import {execSync} from "child_process";
import * as path from "path";
import inquirer from 'inquirer';
import {File} from 'megajs';
import decompress from "decompress";

// link to pre-compiled fchost
let windowsLink = "https://mega.nz/file/kY5GmLRa#jwwgshNuKz0yAQDDeSs-jbPOOGX4Ap1ha_EKlWp-9-M";

// location to save the zip file to
const zipLocation = path.join("FCHost", "fchost", "PreCompiledFCHost.zip");

const currentDate = new Date();
const month   = currentDate.getUTCMonth() + 1; // months from 1-12
const day     = currentDate.getUTCDate();
const year    = currentDate.getUTCFullYear();
const epoch   = Math.round(currentDate.getTime() / 1000);
const backupLocation = path.join("FCHost", "fchost", `发布_预更新_${month}-${day}-${year}_${epoch}`);

// make sure settings.json exists and has all the required properties
execSync("node devTools/scripts/setup.js --settings");

// load settings.json
/** @type {import("./setup.js").Settings} */
const settings = jetpack.read("settings.json", "json");

let wineExists = false;
try {
	if (process.platform !== "win32" && execSync("command -v wine").toString().trim() !== "") { wineExists = true; }
} catch (e) {
	// fail silently
	// console.log(e);
}

/**
 * Asks the user if they want to download FCHost from the given mega link
 * @param {string} link if this is an empty string then this function is a no-op
 */
async function download(link) {
	if (link === "") { return; }

	// download FCHost
	const file = File.fromURL(link);

	// @ts-ignore
	await file.loadAttributes();
	console.log(`正在下载 ${file.name}，大小为 ${file.size} 字节`);

	// if zipLocation exists then remove it
	jetpack.remove(zipLocation);

	// @ts-ignore
	const data = await file.downloadBuffer();
	// check that buffer size is the same as file.size
	if (data.byteLength !== file.size) {
		console.log(`File did not download correctly! There is a ${file.size - data.byteLength} byte size difference.}`);
		console.log("重新运行此脚本以重试。");
		process.exit();
	}
	jetpack.write(zipLocation, data, {atomic: true});

	// I don't know how we got both a folder and a file with the same name, but that is invalid on Windows
	if (jetpack.exists(settings.FCHostPath) === "file") {
		// Renaming it to `${settings.FCHostPath}.file` should be okay since anyone manually compiling should be recreating the file anyway
		jetpack.move(settings.FCHostPath, settings.FCHostPath + ".file");
	}

	// move old FCHost install to the backup path
	if (jetpack.exists(settings.FCHostPath) !== false) {
		console.log(`Moving existing install to ${backupLocation}`);
		jetpack.move(settings.FCHostPath, backupLocation);
	}

	// make sure the path exists and is a directory
	jetpack.dir(settings.FCHostPath);

	// extract FCHost
	// @ts-ignore
	await decompress(zipLocation, settings.FCHostPath).then(files => {
		// find the FCHost folder in releases
		/** @type {string[]|string} */
		let folder = jetpack.find(settings.FCHostPath, {
			matching: "FCHost*", files: false, directories: true, recursive: false
		});
		if (folder.length === 0) {
			console.log("Zip file extraction failed!");
			jetpack.remove(settings.FCHostPath);
			process.exit();
		} else {
			// move contents of folder[0] to settings.FCHostPath
			jetpack.find(folder[0]).forEach(element => {
				jetpack.move(element, path.join(settings.FCHostPath, path.relative(folder[0], element)));
			});
			// remove folder[0]
			jetpack.remove(folder[0]);
			console.log('Zip file extracted successfully!');
		}
	});
	// delete zip file
	jetpack.remove(zipLocation);
	// set FCHostDownloadURL
	settings.FCHostDownloadURL = link;
	// save settings
	jetpack.write("settings.json", settings, {atomic: true});
}

// get the correct link for the given platform
let link = "";
if (process.platform === "win32") {
	link = windowsLink;
} else {
	if (wineExists === false) {
		// there are no pre-compiled versions of FCHost for this os at this time and wine isn't installed.
		console.log("目前没有适用于你的系统的 FCHost 预编译版本。");
		console.log("你仍然可以使用 FCHost，但你必须自己手动构建它。");
		console.log("Instructions for doing so are here: https://gitgud.io/pregmodfan/fc-pregmod/-/blob/pregmod-master/FCHost/HowToBuild.md");
		console.log("Alternatively you can install Wine (https://www.winehq.org/) and rerun this script to attempt to run the Windows version of FCHost.");
	} else {
		// use windows FCHost link
		link = windowsLink;
		console.log("你的操作系统没有可用的FCHost原生预编译版本，但已安装Wine。");
		console.log("已选择下载预编译的 Windows 版 FCHost。");
	}
}

// if FCHost doesn't exist
if (
	link !== "" &&
	jetpack.exists(path.join(settings.FCHostPath, "fchost.exe")) === false &&
	jetpack.exists(path.join(settings.FCHostPath, "fchost")) === false
) {
	// ask user if they want to download FCHost
	console.log("This script will download, extract, and run FCHost.");
	// ask the users permission to download FCHost
	let choice;
	// @ts-ignore
	await inquirer
		.prompt([{
			type: "rawlist",
			name: "choice",
			message: `Do you want to download and extract a pre-compiled version of FCHost from '${link}'?`,
			choices: ["Yes", "No"],
			default: "Yes",
			loop: false
		}])
		.then((answers) => {
			choice = answers.choice;
		});
	if (choice === "Yes") {
		// @ts-ignore
		await download(link);
	} else {
		console.log("You can run this script at any time if you change your mind.");
		console.log("You can also manually compile FCHost if you wish.");
		console.log("Instructions for doing so are here: https://gitgud.io/pregmodfan/fc-pregmod/-/blob/pregmod-master/FCHost/HowToBuild.md");
		process.exit();
	}
// FCHost exists but FCHostDownloadURL is not as expected
} else if (
	link !== "" &&
	settings.FCHostDownloadURL !== link
) {
	if (link !== "") {
		let choice;
		// @ts-ignore
		await inquirer
			.prompt([{
				type: "rawlist",
				name: "choice",
				message: `FCHost has been updated since you last build/downloaded it. Do you want to download and extract an updated pre-compiled version of FCHost from '${link}'?`,
				choices: ["Yes", "No"],
				default: "Yes",
				loop: false
			}])
			.then((answers) => {
				choice = answers.choice;
			});
		if (choice === "Yes") {
			// @ts-ignore
			await download(link);
		} else {
			// @ts-ignore
			await inquirer
				.prompt([{
					type: "rawlist",
					name: "choice",
					message: `Are you going to manually build FCHost and/or skip this version?`,
					choices: ["Yes", "No"],
					default: "Yes",
					loop: false
				}])
				.then((answers) => {
					choice = answers.choice;
				});
			if (choice === "Yes") {
				// set FCHostDownloadURL
				settings.FCHostDownloadURL = link;
				// save settings
				jetpack.write("settings.json", settings, {atomic: true});
				console.log("Instructions for manually compiling FCHost are at: https://gitgud.io/pregmodfan/fc-pregmod/-/blob/pregmod-master/FCHost/HowToBuild.md");
				process.exit();
			} else {
				console.log("You can run this script at any time if you change your mind.");
				console.log("You can also manually compile FCHost if you wish.");
				console.log("Instructions for doing so are here: https://gitgud.io/pregmodfan/fc-pregmod/-/blob/pregmod-master/FCHost/HowToBuild.md");
				process.exit();
			}
		}
	}
}

// If FCHost still doesn't exist
if (
	jetpack.exists(path.join(settings.FCHostPath, "fchost.exe")) === false &&
	jetpack.exists(path.join(settings.FCHostPath, "fchost")) === false
) {
	console.log(`FCHost 在"${settings.FCHostPath}"处不存在`);
	console.log("如果你愿意，可以手动编译 FCHost。");
	console.log("Instructions for doing so are here: https://gitgud.io/pregmodfan/fc-pregmod/-/blob/pregmod-master/FCHost/HowToBuild.md");
	process.exit();
}

// if FC_pregmod.html is not in settings.FCHostPath
if (jetpack.exists(path.join(settings.FCHostPath, "FC_pregmod.html")) !== "file") {
	console.log(`在${settings.FCHostPath}处似乎没有 FC_pregmod.html 文件`);
	console.log("使用默认设置运行编译器应该能解决此问题。");
	let choice;
	// @ts-ignore
	await inquirer
		.prompt([{
			type: "rawlist",
			name: "choice",
			message: `现在要运行编译器吗？`,
			choices: ["Yes", "No"],
			default: "Yes",
			loop: false
		}])
		.then((answers) => {
			choice = answers.choice;
		});
	if (choice === "Yes") {
		try {
			execSync("节点 devTools/scripts/advancedCompiler.js --skip-sanity-checks --no-interaction", {stdio: "inherit"});
		} catch (e) {
			console.log(e);
		}
	}
}

// launch FCHost
// cd into settings.FCHostPath
process.chdir(settings.FCHostPath);
console.log("Launching FCHost");
// TODO:@franklygeorge spawn FCHost as a separate process to allow this script to close
if (process.platform === "win32") {
	// run fchost
	execSync("fchost.exe", {stdio: "inherit"});
} else if (wineExists === true) {
	console.log("使用 Wine 运行 Windows 版 FCHost");
	execSync("wine fchost.exe", {stdio: "inherit"});
} else {
	// run fchost
	execSync("./fchost", {stdio: "inherit"});
}
