// Dữ liệu cửa hàng. Mỗi món: [chữ, pinyin, nghĩa, lượng từ, pinyin lượng từ, giá nhập, giá thị trường, hình, màu]
// buy: tiền để mua lại cửa hàng (0 = của bạn từ đầu), rent: tiền thuê mỗi ngày bán.
window.SHOPS = {
  fruit: { zh:'水果店', py:'shuǐguǒdiàn', vi:'Cửa hàng hoa quả', npc:'fruit', buy:0, rent:10, wall:'#dfe8c8', floor:'#c9b48e', items:[
    ['苹果','píngguǒ','táo','斤','jīn',3,5,'ball','#c9221f'],['香蕉','xiāngjiāo','chuối','斤','jīn',2,4,'long','#eec52f'],
    ['西瓜','xīguā','dưa hấu','个','gè',8,14,'big','#3f7f3a'],['葡萄','pútao','nho','斤','jīn',6,10,'ball','#6a3b86']] },
  cake: { zh:'蛋糕店', py:'dàngāodiàn', vi:'Tiệm bánh ngọt', npc:'baker', buy:400, rent:15, wall:'#f6dfe2', floor:'#d8b990', items:[
    ['蛋糕','dàngāo','bánh kem','个','gè',12,20,'cake','#f3a7b4'],['面包','miànbāo','bánh mì','个','gè',4,8,'long','#c98a45'],
    ['鸡蛋','jīdàn','trứng gà','个','gè',1,2,'ball','#ecd2ae'],['牛奶','niúnǎi','sữa','杯','bēi',4,7,'cup','#ffffff']] },
  flower: { zh:'花店', py:'huādiàn', vi:'Cửa hàng hoa', npc:'florist', buy:600, rent:15, wall:'#e4ecd9', floor:'#b9ab92', items:[
    ['红花','hóng huā','hoa đỏ','朵','duǒ',4,8,'flower','#d8213b'],['白花','bái huā','hoa trắng','朵','duǒ',3,7,'flower','#fbf7f0'],
    ['黄花','huáng huā','hoa vàng','朵','duǒ',3,6,'flower','#f0c02e'],['小树','xiǎo shù','cây nhỏ','棵','kē',12,20,'big','#4f8a3c']] },
  cafe: { zh:'咖啡店', py:'kāfēidiàn', vi:'Quán cà phê', npc:'barista', buy:900, rent:25, tables:1, wall:'#d9c3a5', floor:'#7b5638', items:[
    ['咖啡','kāfēi','cà phê','杯','bēi',9,18,'cup','#5b3521'],['奶茶','nǎichá','trà sữa','杯','bēi',8,15,'cup','#c9966b'],
    ['茶','chá','trà','杯','bēi',4,9,'cup','#b5762a'],['蛋糕','dàngāo','bánh kem','个','gè',12,20,'cake','#7a4a2c']] },
  book: { zh:'书店', py:'shūdiàn', vi:'Hiệu sách', npc:'bookman', buy:1200, rent:25, wall:'#e6d8bd', floor:'#94683f', items:[
    ['书','shū','sách','本','běn',18,30,'box','#b3282d'],['本子','běnzi','quyển vở','个','gè',4,8,'box','#2f5d8c'],
    ['笔','bǐ','bút','支','zhī',2,5,'long','#22324a'],['书包','shūbāo','cặp sách','个','gè',40,65,'big','#e0a92e']] },
  food: { zh:'饭馆', py:'fànguǎn', vi:'Quán ăn', npc:'waiter', buy:1600, rent:35, tables:1, wall:'#e8c9a4', floor:'#8c4a35', items:[
    ['饺子','jiǎozi','sủi cảo','斤','jīn',18,32,'ball','#f3e6c8'],['包子','bāozi','bánh bao','个','gè',2,5,'ball','#fbf4e6'],
    ['鱼','yú','cá','条','tiáo',22,38,'long','#8fa6b5'],['茶','chá','trà','杯','bēi',4,9,'cup','#b5762a']] },
  super: { zh:'超市', py:'chāoshì', vi:'Siêu thị', npc:'cashier', buy:2200, rent:45, wall:'#eef0ea', floor:'#cfd2cf', items:[
    ['水','shuǐ','nước','杯','bēi',1,3,'cup','#bfe3f2'],['面包','miànbāo','bánh mì','个','gè',4,8,'long','#c98a45'],
    ['杯子','bēizi','cái cốc','个','gè',10,18,'cup','#d8506f'],['椅子','yǐzi','cái ghế','把','bǎ',45,75,'big','#8a5a34'],
    ['苹果','píngguǒ','táo','斤','jīn',3,6,'ball','#c9221f']] },
  cloth: { zh:'商店', py:'shāngdiàn', vi:'Cửa hàng quần áo', npc:'seller', buy:3000, rent:60, wall:'#e9e2da', floor:'#a98d6d', items:[
    ['衣服','yīfu','quần áo','件','jiàn',45,80,'shirt','#c81e2a'],['裤子','kùzi','quần','条','tiáo',40,70,'shirt','#2f3f5c'],
    ['手表','shǒubiǎo','đồng hồ đeo tay','块','kuài',90,150,'box','#d9b45a'],['书包','shūbāo','cặp sách','个','gè',40,65,'big','#2f5d8c']] },
  school: { zh:'学校', py:'xuéxiào', vi:'Trường học', npc:'wang', wall:'#e7ecd9', floor:'#b98f5c', desks:1 },
  doctor: { zh:'医院', py:'yīyuàn', vi:'Bệnh viện', npc:'doctor', wall:'#eaf3f3', floor:'#cbd8d8', bed:1 }
};
// Hàng nhập thêm: học xong từ thì bán được. Cùng dạng với items.
{
  const MORE = {}; [['橙子','chéngzi','quả cam','个','gè',2,4],['梨','lí','quả lê','个','gè',2,4],['草莓','cǎoméi','dâu tây','斤','jīn',9,15],['果汁','guǒzhī','nước hoa quả','瓶','píng',4,8],
    ['巧克力','qiǎokèlì','sô-cô-la','盒','hé',10,17],['饼干','bǐnggān','bánh quy','包','bāo',4,8],['冰淇淋','bīngqílín','que kem','个','gè',3,6],['糖','táng','kẹo','包','bāo',3,6],
    ['花瓶','huāpíng','bình hoa','个','gè',14,24],['雨伞','yǔsǎn','cái ô','把','bǎ',12,20],['帽子','màozi','cái mũ','个','gè',15,26],['绿茶','lǜchá','trà xanh','瓶','píng',3,6],
    ['铅笔','qiānbǐ','bút chì','支','zhī',1,3],['地图','dìtú','bản đồ','张','zhāng',4,8],['报纸','bàozhǐ','báo','份','fèn',1,3],['面条','miàntiáo','mì','碗','wǎn',6,12],
    ['米饭','mǐfàn','cơm','碗','wǎn',2,4],['米','mǐ','gạo','斤','jīn',3,5],['牙刷','yáshuā','bàn chải đánh răng','支','zhī',4,8],['毛巾','máojīn','khăn mặt','条','tiáo',8,14],['鞋子','xiézi','giày','双','shuāng',50,85]].forEach(x => MORE[x[0]] = x);
  for (const k in SHOPS) (SHOPS[k].items || []).forEach(x => MORE[x[0]] = MORE[x[0]] || x);
  const ADD = { fruit:'橙子 梨 草莓 果汁 水 牛奶 茶 鸡蛋', cake:'巧克力 饼干 冰淇淋 糖 咖啡 奶茶 果汁 包子', flower:'花瓶 雨伞 帽子 巧克力 糖 水 茶 果汁', cafe:'牛奶 果汁 冰淇淋 面包 饼干 水 绿茶 巧克力', book:'铅笔 地图 报纸 雨伞 杯子 水 咖啡 茶', food:'面条 米饭 鸡蛋 水 绿茶 果汁 面包 牛奶', super:'牛奶 鸡蛋 米 糖 牙刷 毛巾 雨伞 果汁', cloth:'帽子 鞋子 雨伞 毛巾 杯子 水 咖啡 书' };
  for (const k in ADD) SHOPS[k].more = ADD[k].split(' ').map(z => MORE[z]);
}
Object.assign(window.PEOPLE, {
  baker:{zh:'小美',py:'Xiǎo Měi',vi:'Nhân viên tiệm bánh',g:'f'}, florist:{zh:'小花',py:'Xiǎo Huā',vi:'Nhân viên cửa hàng hoa',g:'f'},
  barista:{zh:'小高',py:'Xiǎo Gāo',vi:'Nhân viên quán cà phê',g:'m'}, bookman:{zh:'老李',py:'Lǎo Lǐ',vi:'Người trông hiệu sách',g:'m'},
  cashier:{zh:'小丽',py:'Xiǎo Lì',vi:'Nhân viên siêu thị',g:'f'},
  c0:{zh:'顾客',py:'gùkè',vi:'Khách hàng',g:'f'}, c1:{zh:'顾客',py:'gùkè',vi:'Khách hàng',g:'m'}, c2:{zh:'顾客',py:'gùkè',vi:'Khách hàng',g:'f'},
  c3:{zh:'顾客',py:'gùkè',vi:'Khách hàng',g:'m'}, c4:{zh:'顾客',py:'gùkè',vi:'Khách hàng',g:'f'}, c5:{zh:'顾客',py:'gùkè',vi:'Khách hàng',g:'m'}
});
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
