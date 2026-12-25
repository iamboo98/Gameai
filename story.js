// Nội dung bài học của game. Sửa hội thoại, từ vựng ở đây, không cần đụng tới index.html.
// Các loại bước:
//  say    : nhân vật nói (zh, py, vi). me:1 là người chơi nói.
//  choose : chọn câu trả lời. opts[0] luôn là câu đúng (game tự trộn). Câu sai có "why".
//  build  : ghép câu. tiles theo đúng thứ tự "chữ|pinyin"; extra là thẻ gây nhiễu.
//  listen : nghe rồi chọn, chữ được giấu. opts[0] luôn là đáp án đúng.
//  pay    : trả đúng số tiền nghe được.
// {n} / {N} được thay bằng tên nhân vật người chơi (chữ Hán / pinyin), {V} là tên tiếng Việt.
window.STORY = [
{ id:'school', npc:'wang', place:'学校', placePy:'xuéxiào', placeVi:'Trường học', lv:'HSK 1 · bài 1, 2, 3, 7',
  title:'Gặp cô giáo Vương', goal:'Đến cổng trường, chào cô Vương Nhất Phi.', clock:'上午九点半', phase:0,
  steps:[
   {t:'say',zh:'你好！请问，你叫什么名字？',py:'Nǐ hǎo! Qǐngwèn, nǐ jiào shénme míngzi?',vi:'Chào em! Cho cô hỏi, em tên là gì?'},
   {t:'choose',ask:'Chào cô và giới thiệu tên.',opts:[
     {zh:'老师，您好！我叫{n}。',py:'Lǎoshī, nín hǎo! Wǒ jiào {N}.',vi:'Em chào cô ạ! Em tên là {V}.'},
     {zh:'老师，再见！我叫{n}。',py:'Lǎoshī, zàijiàn! Wǒ jiào {N}.',vi:'Tạm biệt cô! Em tên là {V}.',why:'再见 là “tạm biệt”. Vừa gặp thì chào 您好.'},
     {zh:'不客气，老师。',py:'Bú kèqi, lǎoshī.',vi:'Không có gì đâu cô.',why:'不客气 dùng để đáp lại lời cảm ơn, chưa trả lời câu hỏi tên.'}]},
   {t:'say',zh:'{n}，认识你很高兴！你是哪国人？',py:'{N}, rènshi nǐ hěn gāoxìng! Nǐ shì nǎ guó rén?',vi:'{V}, rất vui được quen em! Em là người nước nào?'},
   {t:'build',vi:'Em là người Việt Nam.',tiles:['我|wǒ','是|shì','越南|Yuènán','人|rén'],extra:['叫|jiào'],end:'。'},
   {t:'say',zh:'太好了！今天是小雪的生日，她请我们晚上去她家。',py:'Tài hǎo le! Jīntiān shì Xiǎoxuě de shēngrì, tā qǐng wǒmen wǎnshang qù tā jiā.',vi:'Tốt quá! Hôm nay là sinh nhật Tiểu Tuyết, em ấy mời chúng ta tối đến nhà.'},
   {t:'listen',zh:'现在是上午九点半，我要去上课了。',py:'Xiànzài shì shàngwǔ jiǔ diǎn bàn, wǒ yào qù shàngkè le.',vi:'Bây giờ là 9 rưỡi sáng, cô phải đi dạy rồi.',ask:'Bây giờ là mấy giờ?',opts:['9:30','9:15','10:30']},
   {t:'say',zh:'你去买一些水果吧。晚上见！',py:'Nǐ qù mǎi yìxiē shuǐguǒ ba. Wǎnshang jiàn!',vi:'Em đi mua ít hoa quả nhé. Tối gặp lại!'},
   {t:'choose',ask:'Đồng ý và chào tạm biệt.',opts:[
     {zh:'好，老师再见！',py:'Hǎo, lǎoshī zàijiàn!',vi:'Vâng ạ, em chào cô!'},
     {zh:'没关系，老师。',py:'Méi guānxi, lǎoshī.',vi:'Không sao đâu cô.',why:'没关系 dùng để đáp lại lời xin lỗi 对不起.'},
     {zh:'我不是老师。',py:'Wǒ bú shì lǎoshī.',vi:'Em không phải là giáo viên.',why:'Cô nhờ em đi mua hoa quả, câu này lạc đề rồi.'}]}],
  words:[['老师','lǎoshī','thầy, cô giáo'],['请问','qǐngwèn','xin hỏi'],['名字','míngzi','tên'],['认识','rènshi','quen, làm quen'],['高兴','gāoxìng','vui'],['生日','shēngrì','sinh nhật'],['现在','xiànzài','bây giờ'],['半','bàn','một nửa, rưỡi'],['再见','zàijiàn','tạm biệt']]},

{ id:'fruit', npc:'fruit', place:'水果店', placePy:'shuǐguǒdiàn', placeVi:'Cửa hàng hoa quả', lv:'HSK 1 · bài 10',
  title:'Mua táo và mặc cả', goal:'Đến cửa hàng hoa quả, mua táo cho bữa tiệc.', clock:'上午十点半', phase:1, gift:'苹果',
  steps:[
   {t:'say',zh:'您好！您想买什么水果？',py:'Nín hǎo! Nín xiǎng mǎi shénme shuǐguǒ?',vi:'Chào bạn! Bạn muốn mua quả gì?'},
   {t:'choose',ask:'Hỏi mua táo và hỏi giá.',opts:[
     {zh:'我想买苹果，多少钱一斤？',py:'Wǒ xiǎng mǎi píngguǒ, duōshao qián yì jīn?',vi:'Tôi muốn mua táo, bao nhiêu tiền một cân?'},
     {zh:'我想买苹果，现在几点？',py:'Wǒ xiǎng mǎi píngguǒ, xiànzài jǐ diǎn?',vi:'Tôi muốn mua táo, bây giờ mấy giờ?',why:'几点 hỏi giờ. Hỏi giá thì dùng 多少钱.'},
     {zh:'苹果是谁？',py:'Píngguǒ shì shéi?',vi:'Táo là ai?',why:'谁 chỉ dùng để hỏi người.'}]},
   {t:'listen',zh:'苹果五块钱一斤。',py:'Píngguǒ wǔ kuài qián yì jīn.',vi:'Táo 5 tệ một cân.',ask:'Táo giá bao nhiêu một cân?',opts:['5 块','8 块','10 块']},
   {t:'build',vi:'Đắt quá, rẻ một chút đi!',tiles:['太|tài','贵|guì','了|le','便宜|piányi','一点儿|yìdiǎnr','吧|ba'],extra:[],end:'！'},
   {t:'say',zh:'好吧，四块钱一斤。您要几斤？',py:'Hǎo ba, sì kuài qián yì jīn. Nín yào jǐ jīn?',vi:'Thôi được, 4 tệ một cân. Bạn lấy mấy cân?'},
   {t:'choose',ask:'Mua 3 cân.',opts:[
     {zh:'我要三斤。',py:'Wǒ yào sān jīn.',vi:'Tôi lấy 3 cân.'},
     {zh:'我要三岁。',py:'Wǒ yào sān suì.',vi:'Tôi lấy 3 tuổi.',why:'岁 là “tuổi”. Cân nặng dùng 斤.'},
     {zh:'我要三口。',py:'Wǒ yào sān kǒu.',vi:'Tôi lấy 3 khẩu.',why:'口 là lượng từ đếm người trong nhà.'}]},
   {t:'pay',zh:'三斤苹果，十二块钱。',py:'Sān jīn píngguǒ, shí\'èr kuài qián.',vi:'3 cân táo, 12 tệ.',sum:12},
   {t:'say',zh:'谢谢！我们的苹果非常好吃。再见！',py:'Xièxie! Wǒmen de píngguǒ fēicháng hǎochī. Zàijiàn!',vi:'Cảm ơn! Táo nhà tôi ngon lắm. Tạm biệt!'}],
  words:[['水果','shuǐguǒ','hoa quả'],['苹果','píngguǒ','táo'],['多少','duōshao','bao nhiêu'],['钱','qián','tiền'],['块','kuài','đồng, tệ'],['斤','jīn','cân (0,5 kg)'],['贵','guì','đắt'],['便宜','piányi','rẻ'],['一点儿','yìdiǎnr','một chút']]},

{ id:'food', npc:'waiter', place:'饭馆', placePy:'fànguǎn', placeVi:'Quán ăn', lv:'HSK 1 · bài 13, HSK 2 · bài 5, 10',
  title:'Gọi món trong quán', goal:'Trưa rồi! Vào quán ăn gọi sủi cảo và trà.', clock:'中午十二点', phase:2,
  steps:[
   {t:'say',zh:'您好，请坐！您想吃什么？',py:'Nín hǎo, qǐng zuò! Nín xiǎng chī shénme?',vi:'Chào bạn, mời ngồi! Bạn muốn ăn gì?'},
   {t:'choose',ask:'Gọi món sủi cảo.',opts:[
     {zh:'我想吃饺子。',py:'Wǒ xiǎng chī jiǎozi.',vi:'Tôi muốn ăn sủi cảo.'},
     {zh:'我想看饺子。',py:'Wǒ xiǎng kàn jiǎozi.',vi:'Tôi muốn xem sủi cảo.',why:'看 là “xem”. Ăn là 吃.'},
     {zh:'我吃了椅子。',py:'Wǒ chīle yǐzi.',vi:'Tôi ăn cái ghế rồi.',why:'椅子 yǐzi là cái ghế, 饺子 jiǎozi mới là sủi cảo.'}]},
   {t:'say',zh:'好的。您想喝茶还是喝咖啡？',py:'Hǎo de. Nín xiǎng hē chá háishi hē kāfēi?',vi:'Vâng. Bạn muốn uống trà hay cà phê?'},
   {t:'build',vi:'Cho tôi một cốc trà.',tiles:['请|qǐng','给|gěi','我|wǒ','一|yì','杯|bēi','茶|chá'],extra:['本|běn'],end:'。'},
   {t:'say',zh:'请等一会儿……您的饺子和茶来了！',py:'Qǐng děng yíhuìr... Nín de jiǎozi hé chá lái le!',vi:'Xin đợi một lát… Sủi cảo và trà của bạn đây!'},
   {t:'say',zh:'我们的饺子怎么样？',py:'Wǒmen de jiǎozi zěnmeyàng?',vi:'Sủi cảo quán tôi thế nào?'},
   {t:'choose',ask:'Khen món ăn ngon.',opts:[
     {zh:'非常好吃！',py:'Fēicháng hǎochī!',vi:'Rất ngon!'},
     {zh:'非常好听！',py:'Fēicháng hǎotīng!',vi:'Rất hay (nghe)!',why:'好听 dùng cho bài hát, giọng nói.'},
     {zh:'非常好玩儿！',py:'Fēicháng hǎowánr!',vi:'Chơi rất vui!',why:'好玩儿 dùng cho chỗ chơi, trò chơi.'}]},
   {t:'pay',zh:'饺子二十块，茶八块。',py:'Jiǎozi èrshí kuài, chá bā kuài.',vi:'Sủi cảo 20 tệ, trà 8 tệ.',sum:28}],
  words:[['饭馆','fànguǎn','quán ăn'],['服务员','fúwùyuán','nhân viên phục vụ'],['饺子','jiǎozi','sủi cảo'],['喝','hē','uống'],['茶','chá','trà'],['咖啡','kāfēi','cà phê'],['还是','háishi','hay là'],['等','děng','đợi'],['一会儿','yíhuìr','một lát'],['好吃','hǎochī','ngon']]},

{ id:'cloth', npc:'seller', place:'商店', placePy:'shāngdiàn', placeVi:'Cửa hàng quần áo', lv:'HSK 1 · bài 10, HSK 2 · bài 4, 8, 11',
  title:'Chọn quà màu đỏ', goal:'Đến cửa hàng quần áo, chọn quà cho Tiểu Tuyết.', clock:'下午两点半', phase:3, gift:'衣服',
  steps:[
   {t:'say',zh:'欢迎！您想买什么？',py:'Huānyíng! Nín xiǎng mǎi shénme?',vi:'Chào mừng! Bạn muốn mua gì?'},
   {t:'choose',ask:'Nói bạn muốn mua quần áo tặng sinh nhật.',opts:[
     {zh:'朋友过生日，我想送她一件衣服。',py:'Péngyou guò shēngrì, wǒ xiǎng sòng tā yí jiàn yīfu.',vi:'Bạn tôi sinh nhật, tôi muốn tặng bạn ấy một chiếc áo.'},
     {zh:'朋友过生日，我想洗衣服。',py:'Péngyou guò shēngrì, wǒ xiǎng xǐ yīfu.',vi:'Bạn tôi sinh nhật, tôi muốn giặt quần áo.',why:'洗 là “giặt, rửa”. Tặng là 送.'},
     {zh:'朋友过生日，我想睡觉。',py:'Péngyou guò shēngrì, wǒ xiǎng shuìjiào.',vi:'Bạn tôi sinh nhật, tôi muốn đi ngủ.',why:'睡觉 là “ngủ”. Ở cửa hàng thì phải nói muốn mua gì.'}]},
   {t:'say',zh:'她喜欢什么颜色的？',py:'Tā xǐhuan shénme yánsè de?',vi:'Bạn ấy thích màu gì?'},
   {t:'build',vi:'Bạn ấy thích màu đỏ nhất.',tiles:['她|tā','最|zuì','喜欢|xǐhuan','红色|hóngsè'],extra:['黑色|hēisè'],end:'。'},
   {t:'listen',zh:'白色的三十块，红色的五十块。',py:'Báisè de sānshí kuài, hóngsè de wǔshí kuài.',vi:'Cái màu trắng 30 tệ, cái màu đỏ 50 tệ.',ask:'Chiếc màu đỏ giá bao nhiêu?',opts:['50 块','30 块','15 块']},
   {t:'say',zh:'红色的比白色的贵，但是更漂亮。您觉得怎么样？',py:'Hóngsè de bǐ báisè de guì, dànshì gèng piàoliang. Nín juéde zěnmeyàng?',vi:'Cái đỏ đắt hơn cái trắng, nhưng đẹp hơn. Bạn thấy thế nào?'},
   {t:'choose',ask:'Chọn chiếc áo đỏ, chú ý lượng từ.',opts:[
     {zh:'真好看！我要这件红色的。',py:'Zhēn hǎokàn! Wǒ yào zhè jiàn hóngsè de.',vi:'Đẹp thật! Tôi lấy chiếc đỏ này.'},
     {zh:'真好看！我要这本红色的。',py:'Zhēn hǎokàn! Wǒ yào zhè běn hóngsè de.',vi:'Đẹp thật! Tôi lấy quyển đỏ này.',why:'本 đếm sách vở. Áo dùng lượng từ 件.'},
     {zh:'真好看！我要这只红色的。',py:'Zhēn hǎokàn! Wǒ yào zhè zhī hóngsè de.',vi:'Đẹp thật! Tôi lấy con đỏ này.',why:'只 đếm con vật như 一只猫. Áo dùng 件.'}]},
   {t:'pay',zh:'今天便宜，您给四十五块吧。',py:'Jīntiān piányi, nín gěi sìshíwǔ kuài ba.',vi:'Hôm nay giảm giá, bạn trả 45 tệ thôi.',sum:45}],
  words:[['商店','shāngdiàn','cửa hàng'],['衣服','yīfu','quần áo'],['件','jiàn','chiếc (áo)'],['颜色','yánsè','màu sắc'],['红色','hóngsè','màu đỏ'],['白色','báisè','màu trắng'],['比','bǐ','so với, hơn'],['更','gèng','càng, hơn'],['送','sòng','tặng'],['最','zuì','nhất']]},

{ id:'doctor', npc:'doctor', place:'医院', placePy:'yīyuàn', placeVi:'Bệnh viện', lv:'HSK 1 · bài 12, HSK 2 · bài 7, 11',
  title:'Khám bệnh đau đầu', goal:'Đi cả ngày nên đau đầu rồi. Đến bệnh viện gặp bác sĩ.', clock:'下午四点半', phase:4,
  steps:[
   {t:'say',zh:'你好！你哪儿不舒服？',py:'Nǐ hǎo! Nǐ nǎr bù shūfu?',vi:'Chào em! Em khó chịu ở đâu?'},
   {t:'choose',ask:'Nói bạn đau đầu và hơi lạnh.',opts:[
     {zh:'医生，我头疼，有点儿冷。',py:'Yīshēng, wǒ tóu téng, yǒudiǎnr lěng.',vi:'Bác sĩ ơi, em đau đầu, hơi lạnh.'},
     {zh:'医生，我头疼，有点儿贵。',py:'Yīshēng, wǒ tóu téng, yǒudiǎnr guì.',vi:'Bác sĩ ơi, em đau đầu, hơi đắt.',why:'贵 là “đắt”. Lạnh là 冷.'},
     {zh:'医生，我的猫头疼。',py:'Yīshēng, wǒ de māo tóu téng.',vi:'Bác sĩ ơi, mèo của em đau đầu.',why:'Người bệnh là bạn, không phải con mèo.'}]},
   {t:'say',zh:'什么时候开始疼的？',py:'Shénme shíhou kāishǐ téng de?',vi:'Bắt đầu đau từ khi nào?'},
   {t:'build',vi:'Bắt đầu từ trưa hôm nay ạ.',tiles:['今天|jīntiān','中午|zhōngwǔ','开始|kāishǐ','的|de'],extra:['明天|míngtiān'],end:'。'},
   {t:'listen',zh:'没事。这个药一天吃三次，吃完饭再吃药。',py:'Méishì. Zhège yào yì tiān chī sān cì, chīwán fàn zài chī yào.',vi:'Không sao. Thuốc này một ngày uống 3 lần, ăn cơm xong rồi mới uống.',ask:'Uống thuốc thế nào?',opts:['Ngày 3 lần, sau khi ăn','Ngày 2 lần, sau khi ăn','Ngày 3 lần, trước khi ăn']},
   {t:'say',zh:'多喝热水，别太累了。',py:'Duō hē rè shuǐ, bié tài lèi le.',vi:'Uống nhiều nước ấm, đừng để mệt quá.'},
   {t:'choose',ask:'Cảm ơn và hứa làm theo.',opts:[
     {zh:'谢谢您，我会多喝热水的。',py:'Xièxie nín, wǒ huì duō hē rè shuǐ de.',vi:'Cảm ơn bác sĩ, em sẽ uống nhiều nước ấm.'},
     {zh:'谢谢您，我会多喝奶茶的。',py:'Xièxie nín, wǒ huì duō hē nǎichá de.',vi:'Cảm ơn bác sĩ, em sẽ uống nhiều trà sữa.',why:'奶茶 là “trà sữa”. Bác sĩ dặn 热水 (nước ấm) cơ.'},
     {zh:'不客气，医生。',py:'Bú kèqi, yīshēng.',vi:'Không có gì, bác sĩ.',why:'不客气 là lời đáp khi người khác cảm ơn mình.'}]},
   {t:'say',zh:'对了，我是小雪的爸爸。晚上在我家见！',py:'Duì le, wǒ shì Xiǎoxuě de bàba. Wǎnshang zài wǒ jiā jiàn!',vi:'À đúng rồi, tôi là bố của Tiểu Tuyết. Tối gặp ở nhà tôi nhé!'}],
  words:[['医院','yīyuàn','bệnh viện'],['医生','yīshēng','bác sĩ'],['头','tóu','đầu'],['疼','téng','đau'],['舒服','shūfu','dễ chịu'],['冷','lěng','lạnh'],['开始','kāishǐ','bắt đầu'],['药','yào','thuốc'],['次','cì','lần'],['累','lèi','mệt'],['热','rè','nóng, ấm']]},

{ id:'taxi', npc:'driver', place:'出租车', placePy:'chūzūchē', placeVi:'Bến taxi', lv:'HSK 1 · bài 6, HSK 2 · bài 2, 7, 8, 9',
  title:'Bắt taxi, chỉ đường', goal:'Sang bến taxi bên kia đường, đi đến nhà Tiểu Tuyết.', clock:'晚上六点半', phase:5, travel:1,
  steps:[
   {t:'say',zh:'你好！请上车。你去哪儿？',py:'Nǐ hǎo! Qǐng shàng chē. Nǐ qù nǎr?',vi:'Chào bạn! Mời lên xe. Bạn đi đâu?'},
   {t:'build',vi:'Tôi muốn đến nhà bạn tôi.',tiles:['我|wǒ','想|xiǎng','去|qù','朋友|péngyou','家|jiā'],extra:['来|lái'],end:'。'},
   {t:'say',zh:'你朋友家离这儿远吗？',py:'Nǐ péngyou jiā lí zhèr yuǎn ma?',vi:'Nhà bạn của bạn cách đây có xa không?'},
   {t:'choose',ask:'Trả lời: không xa, đi 10 phút.',opts:[
     {zh:'不远，坐车十分钟。',py:'Bù yuǎn, zuò chē shí fēnzhōng.',vi:'Không xa, đi xe 10 phút.'},
     {zh:'不远，坐车十点钟。',py:'Bù yuǎn, zuò chē shí diǎnzhōng.',vi:'Không xa, đi xe lúc 10 giờ.',why:'十点 là “10 giờ” (thời điểm). 十分钟 là “10 phút” (khoảng thời gian).'},
     {zh:'不贵，十块钱。',py:'Bú guì, shí kuài qián.',vi:'Không đắt, 10 tệ.',why:'远 hỏi khoảng cách, không hỏi giá.'}]},
   {t:'say',zh:'好。前面往左走还是往右走？',py:'Hǎo. Qiánmiàn wǎng zuǒ zǒu háishi wǎng yòu zǒu?',vi:'Được. Phía trước rẽ trái hay rẽ phải?'},
   {t:'choose',ask:'Bản đồ chỉ rẽ phải →',opts:[
     {zh:'请往右走。',py:'Qǐng wǎng yòu zǒu.',vi:'Xin đi về bên phải.'},
     {zh:'请往左走。',py:'Qǐng wǎng zuǒ zǒu.',vi:'Xin đi về bên trái.',why:'左 là trái, 右 là phải. Mẹo: chữ 右 có 口 (miệng), tay phải cầm đũa đưa vào miệng.'},
     {zh:'请别走。',py:'Qǐng bié zǒu.',vi:'Xin đừng đi.',why:'别 là “đừng”, xe sẽ đứng yên mất.'}]},
   {t:'pay',zh:'到了！十六块钱。',py:'Dào le! Shíliù kuài qián.',vi:'Đến rồi! 16 tệ.',sum:16}],
  words:[['出租车','chūzūchē','xe taxi'],['哪儿','nǎr','ở đâu'],['离','lí','cách'],['远','yuǎn','xa'],['分钟','fēnzhōng','phút'],['往','wǎng','về phía'],['左','zuǒ','trái'],['右','yòu','phải'],['前面','qiánmiàn','phía trước'],['到','dào','đến']]},

{ id:'party', npc:'xue', place:'小雪家', placePy:'Xiǎoxuě jiā', placeVi:'Nhà Tiểu Tuyết', lv:'HSK 2 · bài 5, 6', zone:1,
  title:'Sinh nhật Tiểu Tuyết', goal:'Đến chúc mừng sinh nhật và tặng quà cho Tiểu Tuyết.', clock:'晚上七点', phase:6, final:1,
  steps:[
   {t:'say',zh:'你来了！快进来！',py:'Nǐ lái le! Kuài jìnlái!',vi:'Anh chị đến rồi! Mau vào đi!'},
   {t:'choose',ask:'Chúc mừng sinh nhật.',opts:[
     {zh:'小雪，生日快乐！',py:'Xiǎoxuě, shēngrì kuàilè!',vi:'Tiểu Tuyết, sinh nhật vui vẻ!'},
     {zh:'小雪，新年快乐！',py:'Xiǎoxuě, xīnnián kuàilè!',vi:'Tiểu Tuyết, chúc mừng năm mới!',why:'新年 là “năm mới”. Hôm nay là 生日.'},
     {zh:'小雪，明天见！',py:'Xiǎoxuě, míngtiān jiàn!',vi:'Tiểu Tuyết, mai gặp nhé!',why:'Vừa đến đã chào về thì buồn lắm.'}]},
   {t:'say',zh:'谢谢！你手里拿的是什么？',py:'Xièxie! Nǐ shǒu li ná de shì shénme?',vi:'Cảm ơn ạ! Trên tay anh chị cầm gì thế?'},
   {t:'build',vi:'Đây là quà tặng em.',tiles:['这|zhè','是|shì','送|sòng','给|gěi','你|nǐ','的|de','礼物|lǐwù'],extra:[],end:'。'},
   {t:'say',zh:'我可以打开吗？',py:'Wǒ kěyǐ dǎkāi ma?',vi:'Em mở ra được không?'},
   {t:'choose',ask:'Bảo em ấy mở quà.',opts:[
     {zh:'可以，快打开吧！',py:'Kěyǐ, kuài dǎkāi ba!',vi:'Được chứ, mau mở đi!'},
     {zh:'可以，快睡觉吧！',py:'Kěyǐ, kuài shuìjiào ba!',vi:'Được chứ, mau ngủ đi!',why:'睡觉 là “ngủ”. Mở là 打开.'},
     {zh:'对不起，我不认识你。',py:'Duìbuqǐ, wǒ bú rènshi nǐ.',vi:'Xin lỗi, tôi không quen em.',why:'认识 là “quen biết”. Em ấy mời bạn tới mà!'}]},
   {t:'say',zh:'是红色的衣服！太漂亮了，我非常喜欢！',py:'Shì hóngsè de yīfu! Tài piàoliang le, wǒ fēicháng xǐhuan!',vi:'Là áo màu đỏ! Đẹp quá, em rất thích!'},
   {t:'listen',zh:'我今天十二岁了，希望每天都快乐！',py:'Wǒ jīntiān shí\'èr suì le, xīwàng měi tiān dōu kuàilè!',vi:'Hôm nay em 12 tuổi rồi, mong ngày nào cũng vui vẻ!',ask:'Tiểu Tuyết bao nhiêu tuổi?',opts:['12 tuổi','20 tuổi','10 tuổi']},
   {t:'build',vi:'Chúng ta vui vẻ ăn bánh kem đi!',tiles:['我们|wǒmen','高高兴兴|gāogāoxìngxìng','地|de','吃|chī','蛋糕|dàngāo','吧|ba'],extra:[],end:'！'},
   {t:'say',zh:'好！谢谢大家来我家！',py:'Hǎo! Xièxie dàjiā lái wǒ jiā!',vi:'Vâng! Cảm ơn mọi người đã đến nhà em!'}],
  words:[['快乐','kuàilè','vui vẻ'],['礼物','lǐwù','quà tặng'],['打开','dǎkāi','mở ra'],['蛋糕','dàngāo','bánh kem'],['进来','jìnlái','vào đây'],['拿','ná','cầm'],['希望','xīwàng','mong muốn'],['岁','suì','tuổi'],['地','de','nối trạng ngữ với động từ']]}
];

window.PEOPLE = {
  wang:{zh:'王老师',py:'Wáng lǎoshī',vi:'Cô Vương Nhất Phi',g:'f',hello:['你好！','Nǐ hǎo!','Chào em!']},
  fruit:{zh:'售货员',py:'shòuhuòyuán',vi:'Người bán hoa quả',g:'m',hello:['您好！','Nín hǎo!','Chào bạn!']},
  waiter:{zh:'服务员',py:'fúwùyuán',vi:'Nhân viên phục vụ',g:'f',hello:['您好！','Nín hǎo!','Chào bạn!']},
  seller:{zh:'店员',py:'diànyuán',vi:'Nhân viên cửa hàng',g:'f',hello:['您好！','Nín hǎo!','Chào bạn!']},
  doctor:{zh:'刘医生',py:'Liú yīshēng',vi:'Bác sĩ Lưu Minh',g:'m',hello:['你好！','Nǐ hǎo!','Chào em!']},
  driver:{zh:'司机',py:'sījī',vi:'Bác tài taxi',g:'m',hello:['你好！','Nǐ hǎo!','Chào bạn!']},
  xue:{zh:'小雪',py:'Xiǎoxuě',vi:'Lưu Tiểu Tuyết',g:'f',hello:['你好！','Nǐ hǎo!','Em chào anh chị!']}
};
window.HEROES = {
  f:{zh:'阿兰',py:'Ā Lán',vi:'A Lan',g:'f'},
  m:{zh:'阿南',py:'Ā Nán',vi:'A Nam',g:'m'}
};
// Đồ vật để khám phá trên phố: [id, chữ, pinyin, nghĩa, câu ví dụ, pinyin câu, nghĩa câu]
window.FINDS = [
  ['cat','猫','māo','con mèo','椅子下有一只小猫。','Yǐzi xià yǒu yì zhī xiǎo māo.','Dưới ghế có một con mèo nhỏ.'],
  ['dog','狗','gǒu','con chó','这只狗真漂亮。','Zhè zhī gǒu zhēn piàoliang.','Con chó này đẹp thật.'],
  ['flower','花','huā','hoa','她喜欢红色的花。','Tā xǐhuan hóngsè de huā.','Cô ấy thích hoa màu đỏ.'],
  ['chair','椅子','yǐzi','cái ghế','请坐在椅子上。','Qǐng zuò zài yǐzi shang.','Mời ngồi lên ghế.'],
  ['ball','篮球','lánqiú','bóng rổ','他篮球打得很好。','Tā lánqiú dǎ de hěn hǎo.','Anh ấy chơi bóng rổ rất giỏi.'],
  ['bus','车站','chēzhàn','bến xe','车站离学校很近。','Chēzhàn lí xuéxiào hěn jìn.','Bến xe cách trường rất gần.'],
  ['water','水','shuǐ','nước','我想喝一点儿水。','Wǒ xiǎng hē yìdiǎnr shuǐ.','Tôi muốn uống một chút nước.'],
  ['book','书','shū','sách','我爱看书。','Wǒ ài kàn shū.','Tôi thích đọc sách.']
];
