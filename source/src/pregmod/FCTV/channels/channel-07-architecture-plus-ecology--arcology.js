/**
 * @file channel-07-architecture-plus-ecology--arcology.js - FCTV Channel 7: "Architecture + Ecology = Arcology"
 */

App.Data.FCTV.channels.set(7, {
	tags: {},
	loop: true,
	get intro() {
		const r = [];
		r.push(`目前正在播放一档关于生态建筑的教育节目，标题为：《建筑 + 生态 = 生态建筑》。`);
		if (V.PC.skill.engineering > 50) {
			r.push(`考虑到你的工程学知识，这些信息很可能过于简单，但你还是观看了，想看看大多数市民如何看待这些巨型建筑。`);
		} else {
			r.push(`你的实际经验意味着这个节目不太可能告诉你任何你还不知道的事，但你还是看了，想看看普通市民如何看待生态建筑。`);
		}
		r.push(`<p>一个听起来很可能是人工合成的年长男性声音进行解说，同时节目播放视频来演示所讲解的主题。节目画面清晰而专业，但能看出它的预算不如那些更具性暗示的节目。</p>`);
		return r.join(" ");
	},
	episode: [
		{
			get text() {
				const r = [];
				r.push(`<p>这一集似乎除了生态建筑顶层公寓外，还关注一些基础内容。</p>`);
				r.push(`<p>一座标准的生态建筑规模极其庞大，因此需要划分为不同的层和区，以便于讨论。层是水平方向上的排列。生态建筑是一座非常大的建筑，每一层都包含许多楼层。区则是这些层的切片。例如，在划分为四个区的层中，每个区包含该层所属每一层的四分之一。每个区通常由设施、租户或两者共同占据。有时设施归租户所有或由租户租用！现在，当你的朋友叫你去“B长廊”见面，或者提到他们住在“7C”区时，你就知道这些名称是怎么来的了。</p>`);
				r.push(`<p>在大多数只有一个所有者的生态建筑中，最上层被称为顶层豪宅。那是整个区域，供所有者及其直接监管的奴隶居住。如此大的空间只供一个人或一个家庭使用，因此有大量可自定义之处。即便是两座设计相同、同时建造的生态建筑，其顶层豪宅也很可能大不相同！如果有机会，顶层豪宅总是值得一访。并非所有生态建筑都由一个人建造或拥有，通常会有所有者群体或合伙所有者。毕竟，建造像生态建筑这样庞大的结构是一项极其昂贵的工程！在这些情况下，顶层豪宅一词通常仍用来指最上层区域，因为它往往被分成若干套供所有者使用的豪华顶层公寓。</p>`);
				return r.join(" ");
			}
		},
		{
			get text() {
				const r = [];
				r.push(`<p>本期节目似乎聚焦于长廊区和住宅区。</p>`);
				r.push(`<p>Below the penthouse — and potentially some residential sectors — is the Promenade, which is a major social area and hosts most of the businesses which cater to the arcology's citizens. Promenade Sectors are occupied by shops, restaurants, and other amusements. A promenade is critical to the success of an arcology; it allows the arcology to function as a self-contained residence, and is important to the economy. Sometimes it's nice to head over to a different arcology in your Free City for some unique cuisine or shopping, but could you imagine having to go through all that trouble any time you wanted to shop or eat out? 尽管漫步区的概念在生态建筑中几乎普遍存在，但每座生态建筑的设计、布局和装饰往往相当独特，因此参观自己生态建筑之外的漫步区是一种有趣的体验。</p>`);
				r.push(`<p>所有生态建筑共有的下一个区域是住宅区，里面遍布公寓和其他居住安排。虽然设计和布局各不相同——有些生态建筑拥有豪华住宅区，仿若旧式街区，甚至带有模拟天空——但其目的始终是安置生态建筑居民。住宅区对生态建筑至关重要，因为要有正常运转的自给自足经济。虽然生态建筑里的所有公民都很幸运，但有些人比其他人更幸运。下层公民通常住在密集的简易公寓里，而富裕公民则常住在拥有大公寓的奢华区域。没有公民，就没人拥有或经营生态建筑里的商店、餐厅和其他场所，也没人购买那些商品或服务！</p>`);
				return r.join(" ");
			}
		},
		{
			get text() {
				const r = [];
				r.push(`<p>这一集似乎聚焦于下层区域，即中央大厅层和服务层。</p>`);
				r.push(`<p>生态建筑的另一个常见层是中央大厅层，通常位于结构底部附近。与长廊层一样，这里也有商企，但相比长廊层，它们较少关注公民的奢侈品和娱乐需求。中央大厅层通常设有大宗贸易、医疗诊所等必要服务、公司办公室、研发中心，甚至教育设施。世界上最好的大学就位于生态建筑的中央大厅层！当然，中央大厅层也设有奴隶市场和奴隶培训设施。一些生态建筑设有用于体育或其他活动的竞技场，另一些则设有格斗比赛场地，从传统的八角格斗笼到令人想起古代角斗的斗坑不等。如果幸运，你的生态建筑可能正好有一座公共街机厅，能以实惠的价格满足各种需求。随着研究指出街机厅对青少年发展有益，适合家庭的生态建筑正迅速增设自己的街机厅！</p>`);
				r.push(`<p>最低且最大的一层通常称为服务层。其扇区被制造业和工业占据，包括牲畜设施和奶牛场等粮食资源的生产。粗役奴隶住在服务层，也常在那里工作。服务层还包含生态建筑的大部分基础设施，为公民和企业提供清洁水和电力。另一个常见景象是仓库，储存生态建筑所需的货物和原材料，并促进与其他生态建筑的贸易。最后，服务层可能包含雇佣兵或生态建筑民兵的营房和训练设施，他们负责保护其免受旧世界侵害。</p>`);
				return r.join(" ");
			}
		},
	]
});
