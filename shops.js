{
// Siêu thị và lộ trình học. Mỗi chặng là một khu hàng; học được từ của chặng này thì thi để mở bán chặng sau.
// Mỗi món: [chữ, pinyin, nghĩa, lượng từ, pinyin lượng từ, giá nhập, giá thị trường].
// Kho hàng của người chơi lưu theo thứ tự món trong lộ trình: chỉ thêm món mới vào cuối, không đổi chỗ món cũ.
window.KHO = { zh:'超市', py:'chāoshì', vi:'Siêu thị', wall:'#f3e3c4', floor:'#cdb893' };
window.LO = [
  { zh:'早饭', py:'zǎofàn', vi:'Bữa sáng', items:[
    ['苹果','píngguǒ','táo','斤','jīn',3,5],['水','shuǐ','nước','杯','bēi',1,3],
    ['茶','chá','trà','杯','bēi',4,9],['米饭','mǐfàn','cơm','碗','wǎn',2,4],
    ['面包','miànbāo','bánh mì','个','gè',4,8],['牛奶','niúnǎi','sữa','杯','bēi',4,7],
    ['鸡蛋','jīdàn','trứng gà','个','gè',1,2],['包子','bāozi','bánh bao','个','gè',2,5]] },
  { zh:'水果', py:'shuǐguǒ', vi:'Hoa quả', items:[
    ['香蕉','xiāngjiāo','chuối','斤','jīn',2,4],['西瓜','xīguā','dưa hấu','个','gè',8,14],
    ['葡萄','pútao','nho','斤','jīn',6,10],['橙子','chéngzi','quả cam','个','gè',2,4],
    ['梨','lí','quả lê','个','gè',2,4],['草莓','cǎoméi','dâu tây','斤','jīn',9,15],
    ['果汁','guǒzhī','nước hoa quả','瓶','píng',4,8],['绿茶','lǜchá','trà xanh','瓶','píng',3,6]] },
  { zh:'文具', py:'wénjù', vi:'Sách vở', items:[
    ['书','shū','sách','本','běn',18,30],['本子','běnzi','quyển vở','个','gè',4,8],
    ['笔','bǐ','bút','支','zhī',2,5],['铅笔','qiānbǐ','bút chì','支','zhī',1,3],
    ['报纸','bàozhǐ','báo','份','fèn',1,3],['地图','dìtú','bản đồ','张','zhāng',4,8],
    ['杯子','bēizi','cái cốc','个','gè',10,18],['书包','shūbāo','cặp sách','个','gè',40,65]] },
  { zh:'点心', py:'diǎnxin', vi:'Bánh kẹo, cà phê', items:[
    ['咖啡','kāfēi','cà phê','杯','bēi',9,18],['奶茶','nǎichá','trà sữa','杯','bēi',8,15],
    ['蛋糕','dàngāo','bánh kem','个','gè',12,20],['饼干','bǐnggān','bánh quy','包','bāo',4,8],
    ['糖','táng','kẹo','包','bāo',3,6],['巧克力','qiǎokèlì','sô-cô-la','盒','hé',10,17],
    ['冰淇淋','bīngqílín','que kem','个','gè',3,6],['饺子','jiǎozi','sủi cảo','斤','jīn',18,32]] },
  { zh:'蔬菜', py:'shūcài', vi:'Rau củ, mì gạo', items:[
    ['鱼','yú','cá','条','tiáo',22,38],['米','mǐ','gạo','斤','jīn',3,5],
    ['面条','miàntiáo','mì','碗','wǎn',6,12],['西红柿','xīhóngshì','cà chua','斤','jīn',3,6],
    ['黄瓜','huángguā','dưa chuột','斤','jīn',2,5],['白菜','báicài','cải thảo','棵','kē',3,6],
    ['土豆','tǔdòu','khoai tây','斤','jīn',2,4],['胡萝卜','húluóbo','cà rốt','斤','jīn',2,5],
    ['蘑菇','mógu','nấm','斤','jīn',6,11]] },
  { zh:'衣服', py:'yīfu', vi:'Quần áo', items:[
    ['衣服','yīfu','quần áo','件','jiàn',45,80],['裤子','kùzi','quần','条','tiáo',40,70],
    ['帽子','màozi','cái mũ','个','gè',15,26],['鞋子','xiézi','giày','双','shuāng',50,85],
    ['袜子','wàzi','tất','双','shuāng',4,9],['雨伞','yǔsǎn','cái ô','把','bǎ',12,20],
    ['拖鞋','tuōxié','dép lê','双','shuāng',8,15],['毛巾','máojīn','khăn mặt','条','tiáo',8,14]] },
  { zh:'健康', py:'jiànkāng', vi:'Thuốc, chăm sóc', items:[
    ['药','yào','thuốc','盒','hé',12,20],['感冒药','gǎnmàoyào','thuốc cảm','盒','hé',14,24],
    ['体温计','tǐwēnjì','nhiệt kế','个','gè',15,26],['眼药水','yǎnyàoshuǐ','thuốc nhỏ mắt','瓶','píng',9,16],
    ['创可贴','chuāngkětiē','băng cá nhân','盒','hé',4,8],['口罩','kǒuzhào','khẩu trang','包','bāo',5,10],
    ['牙刷','yáshuā','bàn chải đánh răng','支','zhī',4,8],['镜子','jìngzi','gương','面','miàn',22,38]] },
  { zh:'运动', py:'yùndòng', vi:'Giày, thể thao', items:[
    ['运动鞋','yùndòngxié','giày thể thao','双','shuāng',60,99],['皮鞋','píxié','giày da','双','shuāng',70,120],
    ['靴子','xuēzi','bốt','双','shuāng',80,135],['足球','zúqiú','quả bóng đá','个','gè',40,68],
    ['篮球','lánqiú','quả bóng rổ','个','gè',45,75],['羽毛球','yǔmáoqiú','quả cầu lông','个','gè',3,6],
    ['乒乓球','pīngpāngqiú','quả bóng bàn','个','gè',1,3],['球拍','qiúpāi','cái vợt','个','gè',35,60],
    ['自行车','zìxíngchē','xe đạp','辆','liàng',240,380]] },
  { zh:'玩具', py:'wánjù', vi:'Đồ chơi và hoa', items:[
    ['小熊','xiǎoxióng','gấu bông','个','gè',25,42],['小汽车','xiǎo qìchē','ô tô đồ chơi','辆','liàng',18,30],
    ['小飞机','xiǎo fēijī','máy bay đồ chơi','架','jià',20,35],['风筝','fēngzheng','con diều','个','gè',12,22],
    ['积木','jīmù','đồ xếp hình','盒','hé',30,50],['红花','hóng huā','hoa đỏ','朵','duǒ',4,8],
    ['白花','bái huā','hoa trắng','朵','duǒ',3,7],['黄花','huáng huā','hoa vàng','朵','duǒ',3,6],
    ['小树','xiǎo shù','cây nhỏ','棵','kē',12,20],['花瓶','huāpíng','bình hoa','个','gè',14,24]] },
  { zh:'宠物', py:'chǒngwù', vi:'Thú cưng', items:[
    ['猫','māo','mèo','只','zhī',90,150],['狗','gǒu','chó','只','zhī',120,200],
    ['兔子','tùzi','thỏ','只','zhī',40,70],['小鸟','xiǎo niǎo','chim nhỏ','只','zhī',30,50],
    ['金鱼','jīnyú','cá vàng','条','tiáo',6,12],['猫粮','māoliáng','thức ăn cho mèo','包','bāo',12,20]] },
  { zh:'家具', py:'jiājù', vi:'Nội thất', items:[
    ['桌子','zhuōzi','bàn','张','zhāng',110,180],['椅子','yǐzi','cái ghế','把','bǎ',45,75],
    ['床','chuáng','giường','张','zhāng',280,450],['沙发','shāfā','ghế sofa','个','gè',260,420],
    ['台灯','táidēng','đèn bàn','个','gè',30,52],['柜子','guìzi','tủ','个','gè',150,240]] },
  { zh:'电器', py:'diànqì', vi:'Điện máy', items:[
    ['手机','shǒujī','điện thoại','个','gè',300,480],['电脑','diànnǎo','máy tính','台','tái',480,750],
    ['电视','diànshì','ti vi','台','tái',400,640],['耳机','ěrjī','tai nghe','个','gè',45,78],
    ['冰箱','bīngxiāng','tủ lạnh','台','tái',500,780],['空调','kōngtiáo','điều hoà','台','tái',480,760],
    ['照相机','zhàoxiàngjī','máy ảnh','个','gè',260,420],['手表','shǒubiǎo','đồng hồ đeo tay','块','kuài',90,150]] },
];
// 16 tiệm của bản cũ: [vốn đã bỏ ra để mở, các món theo thứ tự trong kho]. Chỉ dùng để chuyển tiến trình cũ sang siêu thị.
const CU = {
  fruit: [0, '苹果 香蕉 西瓜 葡萄 橙子 梨 草莓 果汁 水 牛奶 茶 鸡蛋'],
  veg: [250, '西红柿 黄瓜 白菜 土豆 胡萝卜 蘑菇 鸡蛋 米 苹果 橙子 西瓜 水'],
  cake: [400, '蛋糕 面包 鸡蛋 牛奶 巧克力 饼干 冰淇淋 糖 咖啡 奶茶 果汁 包子'],
  flower: [600, '红花 白花 黄花 小树 花瓶 雨伞 帽子 巧克力 糖 水 茶 果汁'],
  cafe: [900, '咖啡 奶茶 茶 蛋糕 牛奶 果汁 冰淇淋 面包 饼干 水 绿茶 巧克力'],
  book: [1200, '书 本子 笔 书包 铅笔 地图 报纸 雨伞 杯子 水 咖啡 茶'],
  shoe: [1400, '运动鞋 皮鞋 拖鞋 袜子 鞋子 靴子 帽子 雨伞 书包 毛巾 水 衣服'],
  food: [1600, '饺子 包子 鱼 茶 面条 米饭 鸡蛋 水 绿茶 果汁 面包 牛奶'],
  drug: [1800, '药 口罩 感冒药 体温计 眼药水 创可贴 牙刷 毛巾 水 糖 牛奶 绿茶'],
  toy: [2000, '小熊 小汽车 风筝 积木 小飞机 篮球 铅笔 糖 饼干 巧克力 本子 帽子'],
  super: [2200, '水 面包 杯子 椅子 苹果 牛奶 鸡蛋 米 糖 牙刷 毛巾 雨伞 果汁'],
  sport: [2600, '足球 篮球 羽毛球 自行车 球拍 乒乓球 运动鞋 帽子 毛巾 水 衣服 裤子'],
  cloth: [3000, '衣服 裤子 手表 书包 帽子 鞋子 雨伞 毛巾 杯子 水 咖啡 书'],
  pet: [3400, '猫 狗 金鱼 小鸟 兔子 猫粮 小树 水 毛巾 牛奶 杯子 小熊'],
  nha: [4000, '桌子 床 沙发 台灯 柜子 镜子 椅子 花瓶 杯子 毛巾 小树 地图'],
  dien: [5000, '手机 电脑 电视 耳机 冰箱 空调 照相机 手表 台灯 椅子 水 咖啡']
};
// gộp kho của mọi tiệm cũ vào siêu thị, trả lại vốn mở tiệm, giữ nguyên tiền, từ đã học, uy tín và những món đã bán được
window.gopTiem = sv => {
  if (!sv.own) return;
  const all = LO.flatMap(c => c.items), W = sv.words || {}, co = z => !!W[z], nhan = z => co(z) && W[z][0] >= 3, k = { stock: all.map(() => 0), price: all.map(x => x[6]), on: [], sold: [], old: [] };
  const ds = Object.keys(sv.own).filter(b => sv.own[b] && CU[b]).sort((a, b) => (a === sv.cur) - (b === sv.cur)); let tra = 0; const deco = new Set();
  ds.forEach(b => { tra += CU[b][0]; ((sv.deco || {})[b] || []).forEach(d => deco.add(d)); const a = (sv.sh || {})[b]; if (!a) return;
    CU[b][1].split(' ').forEach((z, i) => { const j = all.findIndex(x => x[0] === z), n = (a.stock || [])[i] || 0; k.stock[j] += n; if (a.price && a.price[i] != null) k.price[j] = a.price[i]; if (n || (a.on || [])[i]) k.on[j] = 1; if ((a.sold || [])[i]) k.sold[j] = (k.sold[j] || 0) + a.sold[i] }) });
  let mo = 1; while (mo < LO.length && LO[mo - 1].items.filter(x => nhan(x[0])).length >= Math.ceil(LO[mo - 1].items.length * .8)) mo++;
  sv.mo = mo; sv.mox = all.filter((x, j) => co(x[0]) || k.on[j]).map(x => x[0]); if (k.stock.some(n => n) && ds.some(b => ((sv.sh || {})[b] || {}).ph)) k.ph = 1;
  sv.kho = k; sv.deco = { st: [...deco] }; sv.money += tra; if (sv.nm && sv.nm.startsWith('Tiệm của ')) sv.nm = 'Siêu thị của ' + sv.nm.slice(9);
  if (sv.days || Object.keys(W).length) sv.goi = [ds.length, tra]; delete sv.own; delete sv.sh; delete sv.cur;
};
window.NOI = {
  fruit: { zh:'水果', py:'shuǐguǒ', vi:'Quầy hoa quả', wall:'#fbe3b8', roof:'#d9694f', goods:['苹果','香蕉','西瓜','葡萄','橙子','梨','草莓','果汁'] },
  food: { zh:'饭馆', py:'fànguǎn', vi:'Quầy ăn trong siêu thị', wall:'#e8c9a4', roof:'#b5533c', goods:['饺子','包子','鱼','茶','面条','米饭','鸡蛋','水'] },
  cloth: { zh:'商店', py:'shāngdiàn', vi:'Quầy quần áo', wall:'#e3d3e6', roof:'#7a5a9a', goods:['衣服','裤子','手表','书包','帽子','鞋子','雨伞','毛巾'] },
  school: { zh:'学校', py:'xuéxiào', vi:'Trường học', wall:'#f0e6c8', roof:'#3f7f8a', cua:'上课了', goods:['书','本子','铅笔','书包','地图','笔','篮球','足球'] },
  doctor: { zh:'医院', py:'yīyuàn', vi:'Bệnh viện', wall:'#eef6f6', roof:'#5a8fb0', cua:'请进', goods:['药','体温计','口罩','创可贴','眼药水','感冒药','花瓶','水'] },
  taxi: { zh:'出租车', py:'chūzūchē', vi:'Bến taxi' },
  party: { zh:'小雪家', py:'Xiǎoxuě jiā', vi:'Nhà Tiểu Tuyết', wall:'#fbdfe0', roof:'#c8566e', cua:'欢迎', goods:['蛋糕','花瓶','糖','小熊','果汁','巧克力','红花','猫'] }
};
// số sang chữ Hán và pinyin, 0..9999
window.num = n => {
  const Z = '零一二三四五六七八九', Y = ['líng','yī','èr','sān','sì','wǔ','liù','qī','bā','jiǔ'];
  if (n < 10) return [Z[n], Y[n]]; let z = '', y = [], started = false, gap = false;
  for (const [u, uz, uy] of [[1000,'千','qiān'],[100,'百','bǎi'],[10,'十','shí'],[1,'','']]) {
    const d = Math.floor(n / u) % 10;
    if (!d) { if (started) gap = true; continue }
    if (gap) { z += '零'; y.push('líng'); gap = false }
    if (u === 10 && d === 1 && !started) { z += '十'; y.push('shí') } else { z += Z[d] + uz; y.push((d === 1 && u >= 100 ? 'yì' : Y[d])); if (uy) y.push(uy) }
    started = true;
  }
  return [z, y.join(' ')];
};
// số lượng + lượng từ: 两斤, 一杯
window.qty = (n, m, mp) => { const [z, y] = n === 1 ? ['一', /[àèìòùǜ]/.test(mp) ? 'yí' : 'yì'] : n === 2 ? ['两', 'liǎng'] : num(n); return [z + m, y + ' ' + mp] };
}
