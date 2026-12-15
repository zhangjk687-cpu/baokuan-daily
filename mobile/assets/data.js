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
   当前内容：2026-12-16 正刊
   ============================================================ */

var DATA_DATE = "2026-12-16";
var EDITION = "正刊";
// 面板顶栏日期、统计、下载链接都从上面两个变量读，不写死在 index.html。

var PRODUCTS = [
  { n:1, platform:"Facebook", name:"PurePath Pet Hair Remover Glove",
    price:"$24.99，单只，Buy 1 Get 1 Free；双只装 $26.99，原价 $49.98", priceNote:"Facebook 广告资料库落地页实测，USD",
    sales:"在投 1 条广告；官网 4.7/5，40,000+ 位宠物家长好评；本批次已售 85%",
    time:"采集 2026-12-16",
    point:"一戴一抹即除宠物毛发，还能给宠物按摩，家里沙发衣物都干净",
    verdict:"可以观望", vcls:"watch",
    url:"https://purepathshop.co/products/pet-hair-remover", img:"assets/image1.jpg" },
  { n:2, platform:"Facebook", name:"OXO Easy Grip Fruit & Vegetable Chopper",
    price:"$24.99", priceNote:"Facebook 广告资料库落地页实测，USD",
    sales:"4 条广告使用同一创意和文字；官网 4.6/5，134 条评价",
    time:"采集 2026-12-16",
    point:"一按即切的蔬果切丁器，防滑软握把，切菜快又不伤手",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.oxo.com/shop/kitchenware/utensils/chopper.html", img:"assets/image2.jpg" },
  { n:3, platform:"Facebook", name:"Shark CryoGlow LED Face Mask",
    price:"$299.99，单面膜款 FW312，现价；原价 $349.99", priceNote:"Facebook 广告资料库落地页实测，USD；广告落地页为带充电支架的套装款 FW312PLS，$319.99",
    sales:"在投 1 条广告；官网 4.5/5，1,125 条评价；美国面部护理设备第 1 名，FDA 认证",
    time:"采集 2026-12-16",
    point:"红蓝光 LED 面膜加眼下冷敷，亮肤淡纹，在家做院线级护理",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.sharkninja.com/shark-cryoglow-red-blue-infrared-iqled-face-mask-under-eye-cooling---blue-frost/FW312.html", img:"assets/image3.jpg" },
  { n:4, platform:"Facebook", name:"WagSaucer - Original Flying Pop-Up Ball (Interactive)",
    price:"$37.95，现价；原价 $60.00，省 37%", priceNote:"Facebook 广告资料库落地页实测，USD",
    sales:"4 条广告使用同一创意和文字；官网 5.00/5，22 条评价（100% 五星）",
    time:"采集 2026-12-16",
    point:"按扁扔出是飞盘，落地弹回变圆球，一物两玩让狗狗追个够",
    verdict:"可以观望", vcls:"watch",
    url:"https://winkflo.com/products/wagsaucer", img:"assets/image4.jpg" },
  { n:5, platform:"Facebook", name:"DailyGem Heated Electric Lunch Box",
    price:"$17.99，单只，现价；原价 $29.99；双只装 $29.99，原价 $59.98，买 2 送 2 礼品", priceNote:"Facebook 广告资料库落地页实测，USD",
    sales:"官网 4.8/5，554 条评价（Trustpilot）；圣诞库存已售 86%，有货可加入购物车",
    time:"采集 2026-12-16",
    point:"充电式电热饭盒，无需插座、无需加水、不用排队等微波炉，随时随地吃上热乎饭",
    verdict:"可以观望", vcls:"watch",
    url:"https://shopdailygem.co/products/heated-electric-lunch-box", img:"assets/image5.jpg" },
  { n:6, platform:"TikTok", name:"Christmas Gift: SEESE Cordless Impact Wrench Kit, 1/2 Inch Brushless, 590 Ft-lbs (800N.m), 3200IPM",
    price:"$74.99，现价", priceNote:"TikTok Shop 商品页，USD；TokConnect 榜单价 $71.50",
    sales:"近7日营收 $72,150，环比 +438%，7 日卖出 约 1.0 千件，91 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-07 至 2026-12-13；采集日期 2026-12-16",
    point:"590 磅-英尺大扭矩无刷冲击扳手，21V 双电池，换轮胎、修车一机搞定，圣诞送礼也合适",
    verdict:"值得跟进", vcls:"follow",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image6.jpg" },
  { n:7, platform:"TikTok", name:"Malt Sugar Soft Squishy Kit, 8-Piece",
    price:"$9.99，限时优惠", priceNote:"TikTok Shop Gubercen 店铺页，USD；TokConnect 榜单价 $19.28",
    sales:"近7日营收 $115,510，环比 +423%，7 日卖出 约 6.0 千件，219 位达人带货（TokConnect 估算，非平台官方）；TikTok Shop 店铺页实测：4.5 分，27.2K sold（Gubercen 店铺）",
    time:"数据时间段 2026-12-07 至 2026-12-13；采集日期 2026-12-16",
    point:"8 款麦芽糖慢回弹捏捏乐，软糯解压，派对礼物、感官玩具都合适",
    verdict:"值得跟进", vcls:"follow",
    url:"https://shop.tiktok.com/us/pdp/1732520901241639524", img:"assets/image7.jpg" },
  { n:8, platform:"TikTok", name:"Too Faced Born This Way Sunset Stripped Eye Shadow Palette",
    price:"$28.80，现价；原价 $52.00", priceNote:"TikTok Shop 商品页，USD；TokConnect 榜单价 $27.86",
    sales:"近7日营收 $53,590，环比 +323%，7 日卖出 约 1.9 千件，271 位达人带货（TokConnect 估算，非平台官方）；TikTok Shop 商品页：4.6 分，15.9K sold",
    time:"数据时间段 2026-12-07 至 2026-12-13；采集日期 2026-12-16",
    point:"16 色暖调日落盘，哑光加珠光加闪片全齐，日妆晚妆一盘搞定",
    verdict:"值得跟进", vcls:"follow",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image8.jpg" },
  { n:9, platform:"Instagram", name:"Subminimal NanoFoamer V2",
    price:"$49.95", priceNote:"Instagram 店铺实测，USD",
    sales:"该 Reel 6,608 赞、2,731 次分享、36 条评论、113 次转发；官网 4.7/5、1,301 条评价",
    time:"采集 2026-12-16",
    point:"手持微沫奶泡器，无需蒸汽棒也能打出细腻丝滑奶泡",
    verdict:"可以观望", vcls:"watch",
    url:"https://subminimal.com/products/nanofoamer", img:"assets/image9.jpg" },
  { n:10, platform:"Instagram", name:"Pickaro Pufftopia Foam Heart Craft Kit",
    price:"$34.99", priceNote:"Instagram 店铺实测，USD",
    sales:"该 Reel 11.3K 赞、11.5K 分享、1,707 条评论；官网在售、有货",
    time:"采集 2026-12-16",
    point:"泡沫爱心手工套装，亲手做礼物，温馨又解压",
    verdict:"可以观望", vcls:"watch",
    url:"https://pickaro.us/", img:"assets/image10.jpg" },
  { n:11, platform:"Reddit", name:"Teenage Engineering K.O.-AMP 35",
    price:"$399.00", priceNote:"官网实测，USD",
    sales:"帖子 227 赞、40 条评论；官网在售、有货",
    time:"采集 2026-12-16",
    point:"便携乐器功放加蓝牙音箱加 USB 音频接口，一台三用",
    verdict:"可以观望", vcls:"watch",
    url:"https://teenage.engineering/store/ep-35", img:"assets/image11.jpg" },
  { n:12, platform:"Reddit", name:"BOOX Picco",
    price:"$109.99", priceNote:"官网实测，USD",
    sales:"帖子 145 赞、29 条评论；官网在售、有货",
    time:"采集 2026-12-16",
    point:"3.97 英寸卡片大小的电子纸小屏，贴在手机背面随时阅读",
    verdict:"可以观望", vcls:"watch",
    url:"https://shop.boox.com/products/picco", img:"assets/image12.jpg" },
  { n:13, platform:"Amazon", name:"Replacement for Samsung TV Remote, for All 2019-2026 Samsung Remote Control for Smart TV with Voice Control. 2-Year Full Warranty.",
    price:"$17.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 45 名，评分 4.3/5，13,513 条评价",
    time:"采集日期 2026-12-16",
    point:"三星智能电视原装替代遥控，带语音控制，兼容 2019–2026 年各型号，2 年质保",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Samsung-Replacement-2019-2024-Solarcell-Warranty/dp/B0DDZN76T9", img:"assets/image13.jpg" },
  { n:14, platform:"阿里国际站", name:"Topleo A10 Mini Smart Projector",
    price:"US$28.86", priceNote:"1-499 件单价；阶梯价 $26.86/$24.86/$22.86，起订量 1 件，阿里国际站商品页实测",
    sales:"搜索列表显示 4.6/5.0（221）；商品页本款“暂无评价”；店铺评分 4.6/5（1,897 条评价）；供应商深圳市拓乐奥科技有限公司，入驻 10 年、Verified 实力工厂，投影机畅销供应商第 14 名",
    time:"采集 2026-12-16",
    point:"安卓 14 迷你投影仪，720P、250 流明、电动对焦，1 件起订的家庭影院平价之选",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.alibaba.com/product-detail/Topleo-Factory-Outlet-Smart-Projector-Electric_1601891347167.html", img:"assets/image14.jpg" },
  { n:15, platform:"阿里国际站", name:"Eisler F5 Smart Oral Irrigator (Water Flosser)",
    price:"US$10.90", priceNote:"1-999 件单价；阶梯价 $8.90/$7.90/$6.90，起订量 1 件；样品 $10.50，阿里国际站商品页实测",
    sales:"已售 80 件；商品页本款暂无评价；店铺评价 4.8/5（124 条）；供应商宁波 Eisler Electronic Technology Co., Ltd.，入驻 4 年、实力工厂，水牙线畅销供应商第 4 名，线上营收 $100K—$200K，≤1 小时响应，100% 准时发货率",
    time:"采集 2026-12-16",
    point:"IPX7 防水无绳冲牙器，300mL 水箱、4 档模式、Type-C 充电，1 件起订",
    verdict:"值得跟进", vcls:"follow",
    url:"https://www.alibaba.com/product-detail/Hot-Sale-Professional-Oral-Irrigator-Electric_1601609412334.html", img:"assets/image15.jpg" }
];
