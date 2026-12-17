/* ============================================================
   数据层 · 爆款信号器
   ------------------------------------------------------------
   本文件是面板唯一的数据来源：社媒爆款数据爬虫每天抓取
   7 个源共 15 款（Facebook 3、TikTok 3、Instagram 2、
   Reddit 2、X 2、Amazon 2、阿里国际站 1），把结果写入
   下面的 PRODUCTS 数组，面板（index.html）只负责渲染，
   不含任何写死的产品内容。正式版由爬虫直接覆盖本文件。
   
   每款字段：
     n         序号
     platform  平台（来源）
     name      产品名
     price     价格（页面未显示就写「页面未显示」，不估算）
     priceNote 价格备注（原价 / 阶梯价 / 币种等）
     sales     销售数据（含上榜 / 投放信号）
     time      时间（数据时间段 + 采集日期）
     point     卖点（中文）
     verdict   爆款判断（值得跟进 / 可以观望 / 先别碰）
     vcls      判断样式（follow / watch / avoid）
     url       查看原品链接
     img       产品照片（assets/ 下的图片文件）
   当前内容：2026-12-17 正刊
   ============================================================ */

var DATA_DATE = "2026-12-17";
var EDITION = "正刊";
// 面板顶栏日期、统计、下载链接都从上面两个变量读，不写死在 index.html。

var PRODUCTS = [
  { n:1, platform:"Facebook", name:"Uproot QuickClean Gloves Pro (2 Pack)",
    price:"$44.99，一次性购买（订阅价 $29.99），落地页实测", priceNote:"",
    sales:"落地页 4.8/5；页面一处写 456 条评价、另一处写 4,847+ 条评价；广告文案称 50,000+ 宠物家长使用",
    time:"采集 2026-12-17",
    point:"戴上手套湿巾一擦即净，宠物去毛除味免水洗，猫狗通用。",
    verdict:"可以观望", vcls:"watch",
    url:"https://cc.uprootclean.com/main/gg-pdp", img:"assets/image1.jpg" },
  { n:2, platform:"Facebook", name:"TheraPexa Neck & Shoulder Massager V2",
    price:"$119.99，现价；原价 $269.99", priceNote:"落地页实测，USD",
    sales:"Trustpilot 4.5/5，约 2,078 条评价（5 星 2,003 条，96%）；页面称 100,000+ 颈部受益、15,000+ 满意顾客",
    time:"采集 2026-12-17",
    point:"深层揉捏加舒缓热敷，解放双手按摩颈肩，90 天退款保障。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.trytherapexa.com/products/therapexa-neck-and-shoulder-massager-v2", img:"assets/image2.jpg" },
  { n:3, platform:"Facebook", name:"Spotminders Passport Holder Air",
    price:"$59.00", priceNote:"官网实测，USD；无折扣价",
    sales:"评分/评价数/已售数页面未显示；4 个颜色（Midnight Black、Cognac Brown、Pink、Burgundy）均有货；广告自 2026-11-23 投放至今",
    time:"采集 2026-12-17",
    point:"可追踪的护照夹，支持 Apple Find My，护照不易丢、好找。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.spotminders.com/products/passport-tracker", img:"assets/image3.jpg" },
  { n:4, platform:"Facebook", name:"LumiBoard LED Drawing Board",
    price:"$35.00，现价；原价 $70.00", priceNote:"落地页实测，USD",
    sales:"落地页实测 4.8/5 分、4,184 条评价；页面标注已售 87%、每分钟售出 3 件；广告文案称 50% OFF、Free Shipping",
    time:"采集 2026-12-17",
    point:"LED 发光画板，孩子可反复涂画擦除，兼作夜灯。",
    verdict:"可以观望", vcls:"watch",
    url:"https://cosmody.com/products/lumiboard1", img:"assets/image4.jpg" },
  { n:5, platform:"TikTok", name:"Sol de Janeiro Hydrating Body Moisturizer Gift Set (Sol to the World)",
    price:"$387.00，现价", priceNote:"TikTok Shop 商品页实测，USD；TokConnect 榜单价 $179.73",
    sales:"4.3/5（90 条评价），已售 2.0K；店铺 4.8/5、已售 315.6K；榜单近 7 日营收 $106,760，环比 +308%，7 日卖出约 594 件，161 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-07 至 2026-12-13；采集日期 2026-12-17",
    point:"香水喷雾、身体乳与身体油一盒集齐，巴西夏日香氛送礼自用两宜。",
    verdict:"值得跟进", vcls:"follow",
    url:"https://shop.tiktok.com/us/pdp/sol-to-the-world-gift-set-perfume-body-care-essentials/1732649333842809246", img:"assets/image5.jpg" },
  { n:6, platform:"TikTok", name:"Giraffe Tools Wall-mounted Grandstorm Retractable Vacuum Cleaner 30ft Hose 20KPA Suction",
    price:"$376.99，现价；原价 $597.99", priceNote:"TikTok Shop 商品页实测，USD；TokConnect 榜单价 $272.66",
    sales:"4.5/5（300 条评价），已售 7.2K；店铺 4.6/5、已售 16.7K；榜单近 7 日营收 $95,160，环比 +292%，7 日卖出约 349 件，99 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-07 至 2026-12-13；采集日期 2026-12-17",
    point:"壁挂收纳省空间，30 英尺软管加 20KPA 大吸力，干湿两用一机搞定。",
    verdict:"值得跟进", vcls:"follow",
    url:"https://shop.tiktok.com/us/pdp/giraffe-tools-grandstorm-vacuum-cleaner-30ft-hose-remote-control-20kpa-suction-4-5-gallon-dustbin/1729622323440816419", img:"assets/image6.jpg" },
  { n:7, platform:"TikTok", name:"SEESE Car Tie Downs Ratchet Cargo Straps 1\" x 11 ft",
    price:"$28.91，现价；原价 $53.29", priceNote:"TikTok Shop 商品页实测，USD；TokConnect 榜单价 $14.84",
    sales:"4.8/5（2.7K 条评价），已售 44.6K；榜单近 7 日营收 $72,410，环比 +248%，7 日卖出约 4.9 千件，132 位达人带货（TokConnect 估算，非平台官方）",
    time:"采集 2026-12-17",
    point:"1 英寸 11 英尺棘轮绑带，拉货固定更安心，收纳袋齐全。",
    verdict:"值得跟进", vcls:"follow",
    url:"https://shop.tiktok.com/us/pdp/seese-car-tie-downs-with-ratchets-11-ft-1500-lb-cargo-straps/1732440812258104026", img:"assets/image7.jpg" },
  { n:8, platform:"Instagram", name:"Racket Makeover james - Wilson CLASH Ready-to-Play",
    price:"$418.00", priceNote:"官网 Ready-to-Play 分类页实测，USD；商品页本身未显示价格",
    sales:"帖子 2,129 赞；商品页：Wilson CLASH、100 平方英寸、280g、16/19 线床，可加购；评分/评价数页面未显示",
    time:"采集 2026-12-17",
    point:"手工鞍线皮革配复古奶油色，Wilson CLASH 现货即发，不用等三周定制。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.racketmakeover.com/product-page/james-1", img:"assets/image8.jpg" },
  { n:9, platform:"Instagram", name:"MAEN Grand Tonneau Jump Hour M8.1.1 Steel",
    price:"€719.20", priceNote:"官网实测，EUR",
    sales:"官网标注 PRE-ORDER（预订，非现货）；34mm 钢制酒桶表壳、厚 9.7mm、透底；官网全站 4.8/5、3,200+ 条评价（非本款单独评分）",
    time:"采集 2026-12-17",
    point:"34mm 酒桶钢壳配跳时显示与透底机芯，竖纹银盘简约高级。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.maenwatches.com/products/grand-tonneau-jump-hour-m8-1-1", img:"assets/image9.jpg" },
  { n:10, platform:"Reddit", name:"Carhartt Men's Iconic K87 Loose Fit Heavyweight Pocket T-Shirt",
    price:"$19.99–$24.99", priceNote:"官网实测，USD",
    sales:"官网 4.5/5、8,318 条评价、231 条问答，Best Seller",
    time:"采集 2026-12-17",
    point:"重磅纯棉口袋 T 恤，多次洗涤不变形，经典工装百搭款。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.carhartt.com/product/K87/iconic-k87-pocket-t-shirt", img:"assets/image10.jpg" },
  { n:11, platform:"Reddit", name:"Merz b. Schwanen 1950s Loopwheeled Classic Fit Lightweight T-Shirt",
    price:"€85.00", priceNote:"官网实测，EUR",
    sales:"帖内价 €85；官网白色款可选尺码在售，勃艮第色 5/M 码已售罄；评分/评价数官网页面未显示；帖子讨论反映 XXL 码洗后缩水，选购请注意尺码",
    time:"采集 2026-12-17",
    point:"德国环锭纺轻量纯棉，1950 年代经典版型，越穿越贴合。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.merzbschwanen.com/products/men-s-loopwheeled-t-shirt-4-6oz-sq-yd-classic-fit-7", img:"assets/image11.jpg" },
  { n:12, platform:"Amazon", name:"Kids Camera Instant Print, Christmas Birthday Gifts for Girl Boys Kids 3-12, FHD Selfie Digital Video Cameras Toddler 3 Rolls Print Paper & Memory Card (Blue)",
    price:"$29.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 48 名，评分 4.3/5，1,237 条评价",
    time:"采集日期 2026-12-17",
    point:"儿童即时打印相机，FHD 自拍摄像，附 3 卷打印纸与内存卡，3–12 岁圣诞生日礼物。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Instant-Cameras-Digital-Christams-Birthday/dp/B0CSYC751H", img:"assets/image12.jpg" },
  { n:13, platform:"阿里国际站", name:"Chigo Neck Massager 6 Piece Massage Heads",
    price:"US$14.50", priceNote:"1–9 件，商品页实测",
    sales:"已售 1,253 件，1 件起订；商品页显示暂无评价（搜索卡片曾显示 4.6/5、171 条评价，与商品页不一致，以商品页为准）；供应商 Beijing Jingkejia Energy Saving Technology Co., Ltd.，3 年，店铺评分 4.6/5（268 条）",
    time:"采集 2026-12-17",
    point:"6 按摩头加红外热敷，USB 充电三档可调，1 件起订。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.alibaba.com/product-detail/Chigo-Neck-Massager-6-Piece-Massage_1601923489603.html", img:"assets/image13.jpg" }
];
