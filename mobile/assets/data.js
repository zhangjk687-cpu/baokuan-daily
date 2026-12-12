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
   当前内容：2026-12-13 正刊
   ============================================================ */

var DATA_DATE = "2026-12-13";
var EDITION = "正刊";
// 面板顶栏日期、统计、下载链接都从上面两个变量读，不写死在 index.html。

var PRODUCTS = [
  { n:1, platform:"TikTok", name:"Bottle Buddy: Collegiate Edition",
    price:"$21.16", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $105,750，环比 +123%，7 日卖出 约 5.0 千件，340 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-01 至 2026-12-07；采集日期 2026-12-13",
    point:"FrostBuddy 瓶友保温套，大学球队联名款，瓶子放进去冰镇数小时，球赛、露营、通勤都带着，球迷周边里卖得最火的一类。",
    verdict:"可以观望", vcls:"watch",
    url:"https://frostbuddy.com/products/bottle-buddy-24oz-miami-hurricanes-legacy", img:"assets/image1.jpg" },
  { n:2, platform:"TikTok", name:"4.3\" HD Underwater Fishing Camera and Fish Finder,Waterproof",
    price:"$41.36", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $50,590，环比 +106%，7 日卖出 约 1.2 千件，50 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-01 至 2026-12-07；采集日期 2026-12-13",
    point:"4.3 英寸高清水下钓鱼相机+探鱼器，防水镜头实时看水下鱼群，夜钓、冰钓都能用，钓鱼佬的刚需装备，7 日卖出 1.2 千件。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.ebay.com/itm/205845716905", img:"assets/image2.jpg" },
  { n:3, platform:"TikTok", name:"Lifter Glaze Oil Balm with Hyaluronic Acid and Hydrating",
    price:"$7.16", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $56,470，环比 +86%，7 日卖出 约 7.9 千件，350 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-01 至 2026-12-07；采集日期 2026-12-13",
    point:"美宝莲 Lifter Glaze 润唇油膏，玻尿酸保湿、嘟嘟唇效果，上嘴水润不黏，7 日卖出 7.9 千件，350 位达人带货，平价唇部护理爆款。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.maybelline.com/lip-makeup/lifter-glaze-oil-balm", img:"assets/image3.jpg" },
  { n:4, platform:"TikTok", name:"Fear of God Essentials Pullover Hoodie-Multiple Color",
    price:"$74.99", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $203,150，环比 +84%，7 日卖出 约 2.7 千件，221 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-01 至 2026-12-07；采集日期 2026-12-13",
    point:"Fear of God Essentials 连帽卫衣，多色可选，oversize 版型、厚实面料，街头穿搭常青款，7 日卖出 2.7 千件，冬季保暖单品。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.pacsun.com/fear-of-god-essentials/", img:"assets/image4.jpg" },
  { n:5, platform:"TikTok", name:"COVERGIRL Lash Blast Showstopper Mascara",
    price:"$9.46", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $64,000，环比 +83%，7 日卖出 约 6.8 千件，790 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-01 至 2026-12-07；采集日期 2026-12-13",
    point:"COVERGIRL Lash Blast 睫毛膏，双头刷头、浓密卷翘，790 位达人带货，7 日卖出 6.8 千件，开架彩妆里的长青爆款。",
    verdict:"值得跟进", vcls:"follow",
    url:"https://www.covergirl.com/en_us/lash-blast-showstopper-mascara", img:"assets/image5.jpg" },
  { n:6, platform:"TikTok", name:"Pikabike S9 Electric Bike for Adults",
    price:"$372.81", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $146,140，环比 +80%，7 日卖出 约 392 件，87 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-01 至 2026-12-07；采集日期 2026-12-13",
    point:"Pikabike S9 成人电动自行车，2000W 电机、48V 20Ah 电池，续航约 50 英里，20 英寸胖胎全地形，通勤越野两用，7 日卖出 392 件。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.walmart.com/ip/Pikabike-2000W-Electric-Bike-48V20Ah-Battery-50-Miles-7-Speed-All-Terrain-20-inch-Fat-Tire-Full-Suspension-Off-road-Dirt-Bike-Mountain-Bike-UL2849-Ce/17563274356", img:"assets/image6.jpg" },
  { n:7, platform:"TikTok", name:"Belibuy 4-in-1 8000mAh Car Jump Starter with Air Compressor",
    price:"$38.98", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $71,180，环比 +79%，7 日卖出 约 1.8 千件，8 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-01 至 2026-12-07；采集日期 2026-12-13",
    point:"4 合 1 车载应急电源，8000mAh 搭电启动+充气泵+照明+充电宝，冬天电瓶亏电、轮胎缺气一次解决，车主必备，7 日卖出 1.8 千件。",
    verdict:"可以观望", vcls:"watch",
    url:"https://shop.tiktok.com/us/pdp/1732463683775402356", img:"assets/image7.jpg" },
  { n:8, platform:"TikTok", name:"SHUBOLE Wall-Mounted Smart Boxing Machine",
    price:"$37.10", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $267,270，环比 +108%，7 日卖出 约 7.2 千件，262 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-01 至 2026-12-07；采集日期 2026-12-13",
    point:"墙面音乐拳击机，6 靶位 LED 灯光跟节拍亮，9 档速度、蓝牙放音乐，成人孩子都能练反应、燃脂，配拳套，居家健身玩具二合一。",
    verdict:"可以观望", vcls:"watch",
    url:"https://shubole.ai/products/shubole-x6", img:"assets/image8.jpg" },
  { n:9, platform:"TikTok", name:"Sf3500 Portable Retro Game Console",
    price:"$36.15", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $269,970，环比 +82%，7 日卖出 约 7.5 千件，201 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-01 至 2026-12-07；采集日期 2026-12-13",
    point:"5 英寸 IPS 大屏复古掌机，双摇杆、3000mAh 电池，可扩 256GB、多系统兼容，几千款怀旧游戏随身玩，送礼自玩都合适。",
    verdict:"可以观望", vcls:"watch",
    url:"https://shop.tiktok.com/us/pdp/2026-retro-handheld-game-console-5-ips-screen-3000mah-battery/1729490526665938027", img:"assets/image9.jpg" },
  { n:10, platform:"TikTok", name:"BEDELITE 300 GSM Fuzzy Fleece Home Textile Blanket",
    price:"$13.33", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $113,880，环比 +93%，7 日卖出 约 8.5 千件，1049 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-01 至 2026-12-07；采集日期 2026-12-13",
    point:"300GSM 加厚绒面毯，条纹提花、柔软保暖，沙发床上两用，冬季家居保暖和送礼刚需。",
    verdict:"值得跟进", vcls:"follow",
    url:"https://www.amazon.com/dp/B0FGXSM7S8", img:"assets/image10.jpg" },
  { n:11, platform:"Amazon", name:"Amazon Kindle Paperwhite 16GB (2024 model) – 7\" glare-free display and weeks of battery life – Black",
    price:"$129.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 36 名，评分 4.6/5，23,883 条评价",
    time:"采集日期 2026-12-13",
    point:"7 英寸无眩光墨水屏、16GB 存储，续航数周，睡前、通勤阅读神器，圣诞礼品季常年霸榜。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/All-new-Amazon-Kindle-Paperwhite-glare-free/dp/B0CFPJYX7P", img:"assets/image11.jpg" },
  { n:12, platform:"Amazon", name:"ESOXOFFORE Instant Print Camera for Kids, Christmas Birthday Gifts for Girls Boys Age 3-12,Kids Digital Cameras for Toddler, Portable Toy for 3 4 5 6 7 8 9 10 Year Old Girl -Purple",
    price:"$33.98", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 44 名，评分 4.5/5，8,930 条评价",
    time:"采集日期 2026-12-13",
    point:"儿童即拍即得相机，FHD 拍照即时打印，圣诞生日礼物热门，孩子拿着就能玩，家长不用再洗照片。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/ESOXOFFORE-Instant-Print-Camera-Card-Purple/dp/B0BWDWNH5G", img:"assets/image12.jpg" },
  { n:13, platform:"Amazon", name:"Life360 Tile Slim - Wallet Finder, Bluetooth Tracker and Item Locator for Luggage Tags, Passports and More. Both iOS and Android Compatible. Phone Finder. 1-Pack (Black)",
    price:"$19.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 46 名，评分 4.3/5，7,710 条评价",
    time:"采集日期 2026-12-13",
    point:"钱包卡片追踪器，蓝牙找钱包、护照、行李，iOS 安卓都支持，丢三落四人群刚需，评分 4.3/5、7,710 条评价。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Tile-Life360-Slim-Bluetooth-Compatible/dp/B0D637HK8Q", img:"assets/image13.jpg" },
  { n:14, platform:"Amazon", name:"JLab Go Air Pop+ Earbuds, Dual Connect, EQ3 Sound, Black",
    price:"$19.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 50 名，评分 4.4/5，35,752 条评价",
    time:"采集日期 2026-12-13",
    point:"百元内真无线耳机，双连接、EQ3 音效，评分 4.4/5、35,752 条评价，学生党和通勤族的平价替代款。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/JLab-Bluetooth-Resistance-Connection-Signature/dp/B0CXGXT6W8", img:"assets/image14.jpg" },
  { n:15, platform:"阿里国际站", name:"Darius Wireless Shiatsu Neck & Shoulder Massager（大流士无线指压颈肩按摩器 DRS-206Y1，带加热、2000mAh 电池）",
    price:"$15.00", priceNote:"1–999 件档；≥1,000 件 $9.80；样品价 $15.00",
    sales:"商品页实测 7,089 已售；产品评价暂无（0 条）；店铺评分 5/5（46 条店铺评价）；供应商厦门大流士智能科技有限公司，6 年，Verified 工厂",
    time:"采集日期 2026-12-13",
    point:"无线指压+加热、2000mAh 电池，$15 的 1 件起订价对小批量试单和社媒带货测款友好；7,089 件已售+店铺 5 分是同类颈肩按摩器中数据较扎实的一款。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.alibaba.com/product-detail/Darius-Factory-Wireless-Shiatsu-Neck-Shoulder_1601562090810.html", img:"assets/image15.jpg" }
];
