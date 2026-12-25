// Dữ liệu cửa hàng. Mỗi món: [chữ, pinyin, nghĩa, lượng từ, pinyin lượng từ, giá nhập, giá thị trường]
// rep: uy tín cần có để mở khoá, buy: vốn mở tiệm (0 = của bạn từ đầu), rent: tiền thuê mỗi ngày bán.
window.SHOPS = {
  fruit: { zh:'水果店', py:'shuǐguǒdiàn', vi:'Cửa hàng hoa quả', buy:0, rep:0, rent:10, wall:'#dfe8c8', floor:'#c9b48e', items:[
    ['苹果','píngguǒ','táo','斤','jīn',3,5],['香蕉','xiāngjiāo','chuối','斤','jīn',2,4],
    ['西瓜','xīguā','dưa hấu','个','gè',8,14],['葡萄','pútao','nho','斤','jīn',6,10]] },
  cake: { zh:'蛋糕店', py:'dàngāodiàn', vi:'Tiệm bánh ngọt', buy:400, rep:300, rent:15, wall:'#f6dfe2', floor:'#d8b990', items:[
    ['蛋糕','dàngāo','bánh kem','个','gè',12,20],['面包','miànbāo','bánh mì','个','gè',4,8],
    ['鸡蛋','jīdàn','trứng gà','个','gè',1,2],['牛奶','niúnǎi','sữa','杯','bēi',4,7]] },
  flower: { zh:'花店', py:'huādiàn', vi:'Cửa hàng hoa', buy:600, rep:500, rent:15, wall:'#e4ecd9', floor:'#b9ab92', items:[
    ['红花','hóng huā','hoa đỏ','朵','duǒ',4,8],['白花','bái huā','hoa trắng','朵','duǒ',3,7],
    ['黄花','huáng huā','hoa vàng','朵','duǒ',3,6],['小树','xiǎo shù','cây nhỏ','棵','kē',12,20]] },
  cafe: { zh:'咖啡店', py:'kāfēidiàn', vi:'Quán cà phê', buy:900, rep:750, rent:25, wall:'#d9c3a5', floor:'#7b5638', items:[
    ['咖啡','kāfēi','cà phê','杯','bēi',9,18],['奶茶','nǎichá','trà sữa','杯','bēi',8,15],
    ['茶','chá','trà','杯','bēi',4,9],['蛋糕','dàngāo','bánh kem','个','gè',12,20]] },
  book: { zh:'书店', py:'shūdiàn', vi:'Hiệu sách', buy:1200, rep:1050, rent:25, wall:'#e6d8bd', floor:'#94683f', items:[
    ['书','shū','sách','本','běn',18,30],['本子','běnzi','quyển vở','个','gè',4,8],
    ['笔','bǐ','bút','支','zhī',2,5],['书包','shūbāo','cặp sách','个','gè',40,65]] },
  food: { zh:'饭馆', py:'fànguǎn', vi:'Quán ăn', buy:1600, rep:1800, rent:35, wall:'#e8c9a4', floor:'#8c4a35', items:[
    ['饺子','jiǎozi','sủi cảo','斤','jīn',18,32],['包子','bāozi','bánh bao','个','gè',2,5],
    ['鱼','yú','cá','条','tiáo',22,38],['茶','chá','trà','杯','bēi',4,9]] },
  super: { zh:'超市', py:'chāoshì', vi:'Siêu thị', buy:2200, rep:3200, rent:45, wall:'#eef0ea', floor:'#cfd2cf', items:[
    ['水','shuǐ','nước','杯','bēi',1,3],['面包','miànbāo','bánh mì','个','gè',4,8],
    ['杯子','bēizi','cái cốc','个','gè',10,18],['椅子','yǐzi','cái ghế','把','bǎ',45,75],
    ['苹果','píngguǒ','táo','斤','jīn',3,6]] },
  cloth: { zh:'商店', py:'shāngdiàn', vi:'Cửa hàng quần áo', buy:3000, rep:4300, rent:60, wall:'#e9e2da', floor:'#a98d6d', items:[
    ['衣服','yīfu','quần áo','件','jiàn',45,80],['裤子','kùzi','quần','条','tiáo',40,70],
    ['手表','shǒubiǎo','đồng hồ đeo tay','块','kuài',90,150],['书包','shūbāo','cặp sách','个','gè',40,65]] },
  veg: { zh:'菜店', py:'càidiàn', vi:'Cửa hàng rau', buy:250, rep:150, rent:12, wall:'#dcebc4', floor:'#bda883', items:[
    ['西红柿','xīhóngshì','cà chua','斤','jīn',3,6],['黄瓜','huángguā','dưa chuột','斤','jīn',2,5],
    ['白菜','báicài','cải thảo','棵','kē',3,6],['土豆','tǔdòu','khoai tây','斤','jīn',2,4]] },
  shoe: { zh:'鞋店', py:'xiédiàn', vi:'Cửa hàng giày', buy:1400, rep:1400, rent:30, wall:'#e3dcec', floor:'#a5876b', items:[
    ['运动鞋','yùndòngxié','giày thể thao','双','shuāng',60,99],['皮鞋','píxié','giày da','双','shuāng',70,120],
    ['拖鞋','tuōxié','dép lê','双','shuāng',8,15],['袜子','wàzi','tất','双','shuāng',4,9]] },
  drug: { zh:'药店', py:'yàodiàn', vi:'Nhà thuốc', buy:1800, rep:2250, rent:35, wall:'#dff0ea', floor:'#c3cfc9', items:[
    ['药','yào','thuốc','盒','hé',12,20],['口罩','kǒuzhào','khẩu trang','包','bāo',5,10],
    ['感冒药','gǎnmàoyào','thuốc cảm','盒','hé',14,24],['体温计','tǐwēnjì','nhiệt kế','个','gè',15,26]] },
  toy: { zh:'玩具店', py:'wánjùdiàn', vi:'Cửa hàng đồ chơi', buy:2000, rep:2700, rent:38, wall:'#fde3b0', floor:'#c99b6a', items:[
    ['小熊','xiǎoxióng','gấu bông','个','gè',25,42],['小汽车','xiǎo qìchē','ô tô đồ chơi','辆','liàng',18,30],
    ['风筝','fēngzheng','con diều','个','gè',12,22],['积木','jīmù','đồ xếp hình','盒','hé',30,50]] },
  sport: { zh:'体育用品店', py:'tǐyù yòngpǐn diàn', vi:'Cửa hàng thể thao', buy:2600, rep:3700, rent:50, wall:'#d5e6f3', floor:'#b98f5c', items:[
    ['足球','zúqiú','quả bóng đá','个','gè',40,68],['篮球','lánqiú','quả bóng rổ','个','gè',45,75],
    ['羽毛球','yǔmáoqiú','quả cầu lông','个','gè',3,6],['自行车','zìxíngchē','xe đạp','辆','liàng',240,380]] },
  pet: { zh:'宠物店', py:'chǒngwùdiàn', vi:'Cửa hàng thú cưng', buy:3400, rep:4900, rent:65, wall:'#f3e0ea', floor:'#c7a27e', items:[
    ['猫','māo','mèo','只','zhī',90,150],['狗','gǒu','chó','只','zhī',120,200],
    ['金鱼','jīnyú','cá vàng','条','tiáo',6,12],['小鸟','xiǎo niǎo','chim nhỏ','只','zhī',30,50]] },
  nha: { zh:'家具店', py:'jiājùdiàn', vi:'Cửa hàng nội thất', buy:4000, rep:5600, rent:75, wall:'#eadcc6', floor:'#8f6644', items:[
    ['桌子','zhuōzi','bàn','张','zhāng',110,180],['床','chuáng','giường','张','zhāng',280,450],
    ['沙发','shāfā','ghế sofa','个','gè',260,420],['台灯','táidēng','đèn bàn','个','gè',30,52]] },
  dien: { zh:'电器店', py:'diànqìdiàn', vi:'Cửa hàng điện máy', buy:5000, rep:6400, rent:90, wall:'#d8dfe9', floor:'#9aa3ad', items:[
    ['手机','shǒujī','điện thoại','个','gè',300,480],['电脑','diànnǎo','máy tính','台','tái',480,750],
    ['电视','diànshì','ti vi','台','tái',400,640],['耳机','ěrjī','tai nghe','个','gè',45,78]] }
};
// Hàng nhập thêm: học xong từ thì bán được. Cùng dạng với items.
{
  const MORE = {}; [['橙子','chéngzi','quả cam','个','gè',2,4],['梨','lí','quả lê','个','gè',2,4],['草莓','cǎoméi','dâu tây','斤','jīn',9,15],['果汁','guǒzhī','nước hoa quả','瓶','píng',4,8],
    ['巧克力','qiǎokèlì','sô-cô-la','盒','hé',10,17],['饼干','bǐnggān','bánh quy','包','bāo',4,8],['冰淇淋','bīngqílín','que kem','个','gè',3,6],['糖','táng','kẹo','包','bāo',3,6],
    ['花瓶','huāpíng','bình hoa','个','gè',14,24],['雨伞','yǔsǎn','cái ô','把','bǎ',12,20],['帽子','màozi','cái mũ','个','gè',15,26],['绿茶','lǜchá','trà xanh','瓶','píng',3,6],
    ['铅笔','qiānbǐ','bút chì','支','zhī',1,3],['地图','dìtú','bản đồ','张','zhāng',4,8],['报纸','bàozhǐ','báo','份','fèn',1,3],['面条','miàntiáo','mì','碗','wǎn',6,12],
    ['米饭','mǐfàn','cơm','碗','wǎn',2,4],['米','mǐ','gạo','斤','jīn',3,5],['牙刷','yáshuā','bàn chải đánh răng','支','zhī',4,8],['毛巾','máojīn','khăn mặt','条','tiáo',8,14],['鞋子','xiézi','giày','双','shuāng',50,85],
    ['胡萝卜','húluóbo','cà rốt','斤','jīn',2,5],['蘑菇','mógu','nấm','斤','jīn',6,11],['靴子','xuēzi','bốt','双','shuāng',80,135],['眼药水','yǎnyàoshuǐ','thuốc nhỏ mắt','瓶','píng',9,16],['创可贴','chuāngkětiē','băng cá nhân','盒','hé',4,8],
    ['小飞机','xiǎo fēijī','máy bay đồ chơi','架','jià',20,35],['球拍','qiúpāi','cái vợt','个','gè',35,60],['乒乓球','pīngpāngqiú','quả bóng bàn','个','gè',1,3],['兔子','tùzi','thỏ','只','zhī',40,70],['猫粮','māoliáng','thức ăn cho mèo','包','bāo',12,20],
    ['柜子','guìzi','tủ','个','gè',150,240],['镜子','jìngzi','gương','面','miàn',22,38],['冰箱','bīngxiāng','tủ lạnh','台','tái',500,780],['空调','kōngtiáo','điều hoà','台','tái',480,760],['照相机','zhàoxiàngjī','máy ảnh','个','gè',260,420]].forEach(x => MORE[x[0]] = x);
  for (const k in SHOPS) (SHOPS[k].items || []).forEach(x => MORE[x[0]] = MORE[x[0]] || x);
  const ADD = { fruit:'橙子 梨 草莓 果汁 水 牛奶 茶 鸡蛋', cake:'巧克力 饼干 冰淇淋 糖 咖啡 奶茶 果汁 包子', flower:'花瓶 雨伞 帽子 巧克力 糖 水 茶 果汁', cafe:'牛奶 果汁 冰淇淋 面包 饼干 水 绿茶 巧克力', book:'铅笔 地图 报纸 雨伞 杯子 水 咖啡 茶', food:'面条 米饭 鸡蛋 水 绿茶 果汁 面包 牛奶', super:'牛奶 鸡蛋 米 糖 牙刷 毛巾 雨伞 果汁', cloth:'帽子 鞋子 雨伞 毛巾 杯子 水 咖啡 书',
    veg:'胡萝卜 蘑菇 鸡蛋 米 苹果 橙子 西瓜 水', shoe:'鞋子 靴子 帽子 雨伞 书包 毛巾 水 衣服', drug:'眼药水 创可贴 牙刷 毛巾 水 糖 牛奶 绿茶', toy:'小飞机 篮球 铅笔 糖 饼干 巧克力 本子 帽子', sport:'球拍 乒乓球 运动鞋 帽子 毛巾 水 衣服 裤子', pet:'兔子 猫粮 小树 水 毛巾 牛奶 杯子 小熊', nha:'柜子 镜子 椅子 花瓶 杯子 毛巾 小树 地图', dien:'冰箱 空调 照相机 手表 台灯 椅子 水 咖啡' };
  for (const k in ADD) SHOPS[k].more = ADD[k].split(' ').map(z => MORE[z]);
}
// Chỗ không bán hàng trên phố, để luyện nói
window.NOI = {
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
