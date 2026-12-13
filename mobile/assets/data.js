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
   当前内容：2026-12-14 正刊
   ============================================================ */

var DATA_DATE = "2026-12-14";
var EDITION = "正刊";
// 面板顶栏日期、统计、下载链接都从上面两个变量读，不写死在 index.html。

var PRODUCTS = [
  { n:1, platform:"Facebook", name:"Stainless Steel Utensil Holder",
    price:"$11.99", priceNote:"原价 $59.99，Facebook 广告资料库落地页实测，USD",
    sales:"落地页实测：4.8 星、19,239 条评价；广告文案 50,000+ happy customers",
    time:"采集日期 2026-12-14",
    point:"不锈钢餐具架，沥水通风不生锈，厨房台面瞬间整洁。",
    verdict:"可以观望", vcls:"watch",
    url:"https://onlinestockroom.com/products/stainless-steel-utensil-holder", img:"assets/image1.jpg" },
  { n:2, platform:"Facebook", name:"Thermavo Portable Car Heater",
    price:"$37.99", priceNote:"原价 $75.99，Facebook 广告资料库落地页实测，USD",
    sales:"落地页实测：4.9 星、12,430+ 位顾客",
    time:"采集日期 2026-12-14",
    point:"插点烟器即用，3 分钟快速除霜除雾，冬季开车更安全。",
    verdict:"可以观望", vcls:"watch",
    url:"https://thermavo.com/products/heater", img:"assets/image2.jpg" },
  { n:3, platform:"Facebook", name:"ThermaWrap Heated Shawl – USB-Powered Wearable Heated Blanket with 3 Heat Levels",
    price:"$79", priceNote:"买 1 件价，原价 $140，Facebook 广告资料库落地页实测，USD",
    sales:"落地页实测：4.8 星（9,177 条评价）、已售 50,000+ 件、页面显示已售 92%",
    time:"采集日期 2026-12-14",
    point:"USB 供电可穿戴电热披肩，三档调温，居家办公追剧都暖和。",
    verdict:"可以观望", vcls:"watch",
    url:"https://shopsnowpal.com/products/thermawrap-heated-shawl-usb-powered-wearable-heated-blanket-with-3-heat-levels", img:"assets/image3.jpg" },
  { n:4, platform:"TikTok", name:"tarte's you know you love me collector's set, 8-piece",
    price:"$50.42", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $77,340，环比 +110%，7 日卖出 约 1.5 千件，959 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-01 至 2026-12-07；采集日期 2026-12-14",
    point:"tarte 假日 8 件彩妆礼盒：2 支睫毛膏+2 支唇彩+2 盘眼影+2 个金链腕包，一盒可拆成两份送礼，TikTok Shop 已售 1.1 万件，圣诞送礼季爆款。",
    verdict:"值得跟进", vcls:"follow",
    url:"https://shop.tiktok.com/us/pdp/you-know-you-love-me-collectors-set-by-tarte-perfect-gift-set/1732532958068839356", img:"assets/image4.jpg" },
  { n:5, platform:"TikTok", name:"Black Friday AOPO Electric Scooter for Adults",
    price:"$125.34", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $215,830，环比 +90%，7 日卖出 约 1.7 千件，302 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-01 至 2026-12-07；采集日期 2026-12-14",
    point:"AOPO 成人电动滑板车，350W 电机、最高时速 16 英里、续航 22 英里，可折叠+App 控制+双刹车，通勤代步，7 日卖出 1.7 千件。",
    verdict:"可以观望", vcls:"watch",
    url:"https://shop.tiktok.com/us/store/aoposhop-us/7496137113530829599", img:"assets/image5.jpg" },
  { n:6, platform:"TikTok", name:"LASTEND SF3000 Retro Handheld Digital Game Console",
    price:"$26.99", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $100,210，环比 +70%，7 日卖出 约 3.7 千件，253 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-01 至 2026-12-07；采集日期 2026-12-14",
    point:"复古掌机，4.5 英寸屏、内置 2 万款游戏，双摇杆+SELECT/START，怀旧游戏随身玩，送礼自玩都合适，7 日卖出 3.7 千件。",
    verdict:"可以观望", vcls:"watch",
    url:"https://shop.tiktok.com/us/pdp/portable-handheld-game-player-4-5-inch-screen-20000-games/1731148872509723599", img:"assets/image6.jpg" },
  { n:7, platform:"TikTok", name:"tarte the essential skin duo",
    price:"$46.27", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $213,500，环比 +68%，7 日卖出 约 4.6 千件，824 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-01 至 2026-12-07；采集日期 2026-12-14",
    point:"tarte CC 有色精华+无折痕 SPF 30 便携粉饼二合一，轻薄提亮、自带防晒，5 分钟快速上妆，TikTok Shop 已售 12 万件，黑五期间品牌爆款。",
    verdict:"值得跟进", vcls:"follow",
    url:"https://kovanutrition.co/pages/tarte-duo", img:"assets/image7.jpg" },
  { n:8, platform:"TikTok", name:"Bare Anatomy Ultra Smoothing Hair Care Trio, 3-Piece",
    price:"$23.02", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $157,570，环比 +68%，7 日卖出 约 6.8 千件，2644 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-01 至 2026-12-07；采集日期 2026-12-14",
    point:"Bare Anatomy 顺滑护发三件套：洗发水+发膜+精华，修护毛躁、锁水顺滑，无硫酸盐，7 日卖出 6.8 千件、2644 位达人带货。",
    verdict:"值得跟进", vcls:"follow",
    url:"https://www.noon.com/saudi-en/bare-anatomy-ultra-smoothing-shampoo-and-hair-mask-and-hair-serum-kit-smoothness-thickens-and-repairs-damaged-hair-locks-in-moisture-sulphate-and-paraben-free-for-women-and-men-250ml/Z7F7EBE18ECADB2AAC0C2Z/p/", img:"assets/image8.jpg" },
  { n:9, platform:"TikTok", name:"SEESE Car Vacuum Portable Cordless",
    price:"$31.84", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $101,530，环比 +67%，7 日卖出 约 3.2 千件，242 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-01 至 2026-12-07；采集日期 2026-12-14",
    point:"SEESE 便携无线车载吸尘器，20000Pa 大吸力，手持无绳清理车内灰尘碎屑，车主刚需，7 日卖出 3.2 千件。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.clarivite.com/products/seese-cordless-car-vacuum", img:"assets/image9.jpg" },
  { n:10, platform:"TikTok", name:"TikTokShopHolidayHaul TOPDON AD800BT 2 OBD2 Scanner",
    price:"$279.41", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $67,340，环比 +64%，7 日卖出 约 241 件，78 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-01 至 2026-12-07；采集日期 2026-12-14",
    point:"TOPDON AD800BT 2 蓝牙 OBD2 诊断仪，全系统检测、双向控制、28+ 维修服务，修车店和车主自检工具，7 日卖出 241 件。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.picclick.com/TOPDON-AD800-BT-Automotive-Scan-Tool-2024-OBD2-176235952792.html", img:"assets/image10.jpg" },
  { n:11, platform:"TikTok", name:"To-Go Buddy: Universal Cup Insulator for to-go cups",
    price:"$23.59", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $267,890，环比 +63%，7 日卖出 约 11.4 千件，1679 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-01 至 2026-12-07；采集日期 2026-12-14",
    point:"FrostBuddy To-Go Buddy 通用杯套，30 盎司不锈钢真空保温杯，套住外带咖啡杯冷热都保温，7 日卖出 1.1 万件、1679 位达人带货。",
    verdict:"值得跟进", vcls:"follow",
    url:"https://www.walmart.com/ip/Frostbuddy-Go-Buddy-30-oz-Stainless-Steel-Vacuum-Insulated-Tumbler-Cup-thermal-cups-hot-cold-drinks-stainless-steel-Tumbler-Dunkin-Cup-greygradient/12737469478", img:"assets/image11.jpg" },
  { n:12, platform:"TikTok", name:"SakePlus 7.4QT Dough Maker",
    price:"$82.11", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $105,340，环比 +62%，7 日卖出 约 1.3 千件，471 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-01 至 2026-12-07；采集日期 2026-12-14",
    point:"SakePlus 7.4QT 和面机，304 不锈钢碗、发酵功能、可拆盖+触控面板，披萨面包自制神器，7 日卖出 1.3 千件。",
    verdict:"可以观望", vcls:"watch",
    url:"https://shop.tiktok.com/us/pdp/sakeplus-7-4qt-dough-maker-304-ss-bowl-ferment-proof/1732439429798597197", img:"assets/image12.jpg" },
  { n:13, platform:"Amazon", name:"INSIGNIA 50\" Class F50 Series LED 4K UHD Smart Fire TV, Voice Remote with Alexa, Stream Live TV Without Cable",
    price:"$149.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 42 名，评分 4.3/5，15,780 条评价",
    time:"采集日期 2026-12-14",
    point:"50 英寸 4K 智能电视，Fire TV 系统+Alexa 语音遥控，免有线看直播，评分 4.3/5、15,780 条评价，黑五后仍居电子榜前 50。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/INSIGNIA-50-inch-4K-UHD-Fire-TV/dp/B0F19KLHG3", img:"assets/image13.jpg" },
  { n:14, platform:"Amazon", name:"Ridge Tracker Card Compatible with Apple Find My, Compatible with Android Slim Tracking Card - Wallet Finder, Item Locator for Luggage Tags, Passports, Phone - MFi Certified, IP68 Water Resistance",
    price:"$33.00", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 48 名，评分 4.7/5，539 条评价",
    time:"采集日期 2026-12-14",
    point:"Ridge 超薄追踪卡，兼容 Apple Find My 与安卓，钱包、护照、行李防丢，MFi 认证、IP68 防水，评分 4.7/5。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Ridge-Tracker-Compatible-Android-Tracking/dp/B0H7YX328P", img:"assets/image14.jpg" },
  { n:15, platform:"阿里国际站", name:"WESOPRO Smart Mini Projector Portable Android 11 & WiFi 6 Support BT 5.0 LED Lamp Home Theater Entertainment Auto Focus Lens",
    price:"$33", priceNote:"1–99 件档；100–499 件 $32.50；500–999 件 $32；≥1,000 件 $31；起订量 1 件",
    sales:"商品页实测：已售 344 件；商品评分 4.9/5.0（56 条评论）；供应商 Shenzhen Wesopro Technology Co., Ltd.，14 年，店铺评分 4.9/5（673），准时发货率 100.0%，响应 ≤10 小时",
    time:"采集日期 2026-12-14",
    point:"安卓 11、WiFi 6、自动梯形校正、45 度可旋转，720P 便携投影随时随地看大片。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.alibaba.com/product-detail/WESOPRO-Smart-Mini-Projector-Portable-Android_1601514139899.html", img:"assets/image15.jpg" }
];
