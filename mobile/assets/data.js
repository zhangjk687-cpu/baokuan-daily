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
   当前内容：2026-12-19 正刊
   ============================================================ */

var DATA_DATE = "2026-12-19";
var EDITION = "正刊";
// 面板顶栏日期、统计、下载链接都从上面两个变量读，不写死在 index.html。

var PRODUCTS = [
  { n:1, platform:"TikTok", name:"KJFISTMU Men's Underwear Boxer Briefs Value Pack, 12pcs",
    price:"$22.72", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $71,580，环比 +184.6%（+$46,429），7 日卖出 3,151 件，257 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-07 至 2026-12-13；采集日期 2026-12-19",
    point:"12 条装男士平角内裤多色组合，单条均价不到 2 美元，囤货装走量",
    verdict:"可以观望", vcls:"watch",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image1.jpg" },
  { n:2, platform:"TikTok", name:"Shark HydroVac MessMaster Corded 3-in-1 Vacuum",
    price:"$217.24", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $240,920，环比 +184.3%（+$156,179），7 日卖出 1,109 件，148 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-07 至 2026-12-13；采集日期 2026-12-19",
    point:"吸尘拖地洗地三合一，带自清洁刷头，硬地板与地毯都能用",
    verdict:"可以观望", vcls:"watch",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image2.jpg" },
  { n:3, platform:"TikTok", name:"L'ANGE HAIR Le Titane Titanium Flat Iron Hair Straightener",
    price:"$65.00", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $96,140，环比 +182.2%（+$62,072），7 日卖出 1,479 件，322 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-07 至 2026-12-13；采集日期 2026-12-19",
    point:"钛金属面板直发夹，数字控温最高 450°F，直发卷发两用",
    verdict:"可以观望", vcls:"watch",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image3.jpg" },
  { n:4, platform:"TikTok", name:"Ulike Air 10 IPL Hair Removal Device",
    price:"$229.06", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $82,230，环比 +181.9%（+$53,060），7 日卖出 359 件，766 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-07 至 2026-12-13；采集日期 2026-12-19",
    point:"家用 IPL 脱毛仪，冰点冷却加 SHR 模式，在家做近乎无痛的持久脱毛",
    verdict:"值得跟进", vcls:"follow",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image4.jpg" },
  { n:5, platform:"TikTok", name:"L'ANGE HAIR Axia HaloRing Hair Dryer Styler",
    price:"$99.00", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $63,660，环比 +178.2%（+$40,777），7 日卖出 643 件，152 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-07 至 2026-12-13；采集日期 2026-12-19",
    point:"无叶圆环造型高速吹风机，离子防静电，四档控温加冷风定型",
    verdict:"可以观望", vcls:"watch",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image5.jpg" },
  { n:6, platform:"TikTok", name:"Wavytalk Airshape Set for Salon Blowout at Home",
    price:"$153.96", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $187,370，环比 +175.3%（+$119,310），7 日卖出 1,217 件，353 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-07 至 2026-12-13；采集日期 2026-12-19",
    point:"多功能美发造型套装，卷发直发吹风多合一，在家做出沙龙级吹弹造型",
    verdict:"可以观望", vcls:"watch",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image6.jpg" },
  { n:7, platform:"TikTok", name:"Zoyava Collagen Supplement, 90 Capsules",
    price:"$19.56", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $50,260，环比 +174.2%（+$31,930），7 日卖出 2,569 件，174 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-07 至 2026-12-13；采集日期 2026-12-19",
    point:"14 合 1 胶原蛋白复合胶囊，I/II/III/V/X 型胶原加生物素角蛋白，一瓶补齐",
    verdict:"可以观望", vcls:"watch",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image7.jpg" },
  { n:8, platform:"TikTok", name:"Hover Shot Shooting Toy for Kids",
    price:"$37.77", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $194,500，环比 +169.3%（+$122,276），7 日卖出 5,150 件，242 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-07 至 2026-12-13；采集日期 2026-12-19",
    point:"气流悬浮打靶玩具，泡沫弹打悬空小球，夜光亲子互动射击游戏",
    verdict:"可以观望", vcls:"watch",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image8.jpg" },
  { n:9, platform:"TikTok", name:"Ghost Energy Drinks, 16oz",
    price:"$28.49", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $51,740，环比 +168.4%（+$32,463），7 日卖出 1,816 件，437 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-07 至 2026-12-13；采集日期 2026-12-19",
    point:"零糖能量饮料 16 盎司，原味经典款，健身与熬夜人群的提神刚需",
    verdict:"可以观望", vcls:"watch",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image9.jpg" },
  { n:10, platform:"TikTok", name:"UNice Glueless Yaki Straight Short Bob Wig with Drawstring",
    price:"$79.39", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $148,930，环比 +164.1%（+$92,538），7 日卖出 1,876 件，279 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-07 至 2026-12-13；采集日期 2026-12-19",
    point:"免胶直发短 Bob 假发，抽绳调节松紧，戴上即走的懒人假发",
    verdict:"可以观望", vcls:"watch",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image10.jpg" },
  { n:11, platform:"Reddit", name:"Timberland Men's Premium 6-Inch Waterproof Warm-Lined Boot 男士防水加绒靴",
    price:"CAD 240.00", priceNote:"加拿大站，Extra 30% Off In Cart",
    sales:"4.49/5，113 条评价，在售",
    time:"采集日期 2026-12-19",
    point:"经典 6 英寸防水靴加绒内里，冬季保暖防滑",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.timberland.com/en-ca/p/men/footwear-10039/mens-timberland-premium-6-inch-waterproof-winter-boot-TB1A2E31231?width=M", img:"assets/image11.jpg" },
  { n:12, platform:"Amazon", name:"Vinyl Record Player Turntable with Built-in Bluetooth Receiver & 2 Stereo Speakers, 3 Speed 3 Size Portable Retro Record Player for Entertainment and Home Decoration",
    price:"$43.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 45 名，评分 4.3/5，12,879 条评价",
    time:"采集日期 2026-12-19",
    point:"内置蓝牙接收加双立体声扬声器，三速三尺寸复古黑胶唱机，即开即听还可作家居装饰",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Bluetooth-Belt-Driven-Turntable-Speakers-Headphone/dp/B07N3WYLKZ", img:"assets/image12.jpg" }
];
