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
   当前内容：2026-12-10 正刊
   ============================================================ */

var DATA_DATE = "2026-12-10";
var EDITION = "正刊";
// 面板顶栏日期、统计、下载链接都从上面两个变量读，不写死在 index.html。

var PRODUCTS = [
  { n:1, platform:"Facebook", name:"TheraPexa™ Neck & Shoulder Massager V2",
    price:"$119.99", priceNote:"原价 $269.99",
    sales:"商品页实测：评分/评价数/已售数页面未显示；广告文案称“$119”",
    time:"数据时间段 2026-12-10；采集日期 2026-12-10",
    point:"无线颈肩按摩，缓解颈部紧张与压力，适合居家、办公、出行使用（据广告文案提炼）。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.trytherapexa.com/products/therapexa-neck-and-shoulder-massager-v2", img:"assets/image1.jpg" },
  { n:2, platform:"Facebook", name:"Children Laser Battle Gun Set with Target Shooting Projector",
    price:"$99.99", priceNote:"原价 $199.98",
    sales:"商品页实测：评分 4.9/5，评价数/已售数页面未显示",
    time:"数据时间段 2026-12-10；采集日期 2026-12-10",
    point:"激光对战枪＋靶标＋投影三合一，室内外互动射击游戏，适合儿童生日/节日礼物。",
    verdict:"可以观望", vcls:"watch",
    url:"https://munichsunny.com/products/children-laser-battle-gun-set-with-target-shooting-projector", img:"assets/image2.jpg" },
  { n:3, platform:"Facebook", name:"DREO 113 RO Water Filter with 1.3-Gal Tank & 2 Pitchers",
    price:"$199.99", priceNote:"DREO 官网",
    sales:"官网实测：5 星图标，26 条评价；评分数值/已售数页面未显示（广告落地页为 Amazon，Amazon 拒绝 AI 代理访问，改用官网核价）",
    time:"数据时间段 2026-12-10；采集日期 2026-12-10",
    point:"4 段 RO 反渗透过滤＋UV 杀菌，1.3 加仑大水箱，附 2 个水壶，滤芯寿命长达 3 年。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.dreo.com/products/ro-water-filter-113", img:"assets/image3.jpg" },
  { n:4, platform:"TikTok", name:"Under Armour Icon Fleece Men's Pants",
    price:"$38.80", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $115,100，环比 +171%，7 日卖出 约 3.0 千件，46 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-01 至 2026-12-07；采集日期 2026-12-10",
    point:"优质 Icon 摇粒绒透气保暖，经典版型、抽绳腰、深口袋，居家与日常百搭。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.underarmour.com/en-us/p/ua_icon_fleece_mens_pants/1384034.html?dwvar_1384034_color=044", img:"assets/image4.jpg" },
  { n:5, platform:"Reddit", name:"RingConn Gen 3 - The One Ring Edition",
    price:"$399.00", priceNote:"",
    sales:"限量版，官网标注“Now Available”，Gizmodo 称“while supplies last”；评分/评价数/已售数页面未显示",
    time:"数据时间段 2026-12-09–2026-12-10；采集日期 2026-12-10",
    point:"指环王联名限量智能戒指，钛金属机身，健康追踪、睡眠与运动监测，配戒指尺寸套装。",
    verdict:"可以观望", vcls:"watch",
    url:"https://ringconn.com/pages/the-one-ring", img:"assets/image5.jpg" },
  { n:6, platform:"Reddit", name:"Certified Refurbished PlayStation 5 Console (slim) with DualSense Controller - Midnight Black",
    price:"$549.00", priceNote:"光驱版；数字版 $499，据 CNET",
    sales:"预售（PRE-ORDER），发售日 2026-12-18，页面提示定期补货；评分/评价数/已售数页面未显示",
    time:"数据时间段 2026-12-09–2026-12-10；采集日期 2026-12-10",
    point:"索尼官方认证翻新，12 个月保修，1TB 存储，含 DualSense 午夜黑手柄，节前到货。",
    verdict:"可以观望", vcls:"watch",
    url:"https://direct.playstation.com/en-us/buy-consoles/certified-refurbished-playstation5-console-model-group-slim-and-dualsense-controller-midnight-black", img:"assets/image6.jpg" },
  { n:7, platform:"Amazon", name:"Portable Bluetooth Speaker Stocking Stuffers: Outdoor Essentials Waterproof | Powerful Sound,Dynamic Lights,15H Playtime,BT 5.3,TWS Pairing,IPX5 Beach|Pool|Camping|Travel Accessories,White Elephant Gifts",
    price:"$19.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 30 名，评分 4.6/5，8,996 条评价",
    time:"采集日期 2026-12-10",
    point:"户外防水便携蓝牙音箱，强劲音质带炫彩灯光，15 小时续航，蓝牙 5.3 可双机配对，IPX5 防水，适合海滩、泳池、露营与旅行；圣诞袜礼物、白象礼物热门之选。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/CHIFENCHY-Portable-Bluetooth-Powerful-Waterproof/dp/B0CX1FRR27/ref=zg_bs_g_electronics_d_sccl_30/144-4790877-1771316?psc=1", img:"assets/image7.jpg" },
  { n:8, platform:"Amazon", name:"soundcore P30i by Anker Noise Cancelling Earbuds, Hands-Free Viewing | Strong and Smart Noise Cancelling, Powerful Bass, 45H Playtime, 2-in-1 Case and Phone Stand, IP54, Bluetooth 5.4",
    price:"$24.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 34 名，评分 4.3/5，49,741 条评价",
    time:"采集日期 2026-12-10",
    point:"Anker 主动降噪耳机，强劲低音，45 小时总续航，耳机盒二合一可作手机支架，免提观影，IP54 防尘防水，蓝牙 5.4。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Soundcore-Cancelling-Powerful-Playtime-Bluetooth/dp/B0CRTYZG5C", img:"assets/image8.jpg" },
  { n:9, platform:"Amazon", name:"JBL Clip 5 - Ultra-Portable, Waterproof & Dustproof Bluetooth Speaker, Big JBL Pro Sound with Punchy bass, Integrated Carabiner, Up to 12 Hours of Play, Made in Part with Recycled Materials (Black)",
    price:"$49.95", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 35 名，评分 4.6/5，10,916 条评价",
    time:"采集日期 2026-12-10",
    point:"超便携防水防尘蓝牙音箱，JBL Pro 大音量澎湃低音，自带登山扣，续航 12 小时，部分采用回收材料。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/JBL-Clip-Ultra-Portable-Waterproof-Integrated/dp/B0CTP56C5R", img:"assets/image9.jpg" },
  { n:10, platform:"Amazon", name:"(2 Pack) Replacement Remote Control for Roku TV, for TCL Roku/Onn Roku TVs | for Hisense Roku/Sharp Roku/Element Roku/Westinghouse Roku/Philips Roku Smart TV (Not for Stick & Box) Ready Out of the Box",
    price:"$8.97", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 37 名，评分 4.5/5，77,249 条评价",
    time:"采集日期 2026-12-10",
    point:"Roku 电视替换遥控器两支装，兼容 TCL/Onn/海信/夏普等多品牌 Roku 电视，开箱即用（不适用 Stick 与 Box）。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Replaced-Control-Compatible-Westinghouse-Insignia/dp/B09Z6Q2MLC", img:"assets/image10.jpg" },
  { n:11, platform:"Amazon", name:"Bose QuietComfort Headphones - Wireless Bluetooth Headphones, Active Over Ear Noise Cancelling and Mic, USB-C Charging, Deep Bass, Up to 24 Hours of Playtime, Twilight Blue - Limited Edition Color",
    price:"$167.00", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 38 名，评分 4.5/5，23,374 条评价",
    time:"采集日期 2026-12-10",
    point:"Bose 无线头戴耳机，主动降噪带麦克风，USB-C 充电，深沉低音，续航 24 小时，暮光蓝限量配色。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Bose-QuietComfort-Bluetooth-Headphones-Cancelling/dp/B0DZHR44J9", img:"assets/image11.jpg" },
  { n:12, platform:"Amazon", name:"Camkory Digital Camera FHD 1080P with 32G Card 16X Zoom Easy for Kids Pink | Compact camera with anti-shake, Includes 2 batteries & charger. Perfect for parties, trips, birthdays gift from parents.",
    price:"$49.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 39 名，评分 4.2/5，11,145 条评价",
    time:"采集日期 2026-12-10",
    point:"1080P 高清数码相机，附 32G 卡，16 倍变焦，带防抖，含 2 块电池与充电器，适合儿童派对、旅行与生日礼物。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/anti-shake-batteries-charger-birthdays-parents/dp/B0BTCZ2RR9", img:"assets/image12.jpg" },
  { n:13, platform:"Amazon", name:"Amazon Basics Surge Protector Power Strip, 6-Outlet, 790 Joules, Circuit Breaker, LED Indicator, 6ft Extension Cord, White",
    price:"$11.83", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 40 名，评分 4.8/5，47,051 条评价",
    time:"采集日期 2026-12-10",
    point:"6 插孔防雷插线板，790 焦耳防护，带断路器与 LED 指示灯，6 英尺延长线。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Amazon-Basics-Protector-Extension-Protection/dp/B00TP1C1UC", img:"assets/image13.jpg" },
  { n:14, platform:"Amazon", name:"TOZO A1 Wireless Earbuds Bluetooth 5.3 Light Weight in Ear Headphones | IPX5 Waterproof,2 Mics for AI Calls,Immersive Premium Sound Bass Headset with Charging Case,32 EQ via App Black",
    price:"$13.95", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 41 名，评分 4.3/5，120,015 条评价",
    time:"采集日期 2026-12-10",
    point:"轻量入耳式无线耳机，蓝牙 5.3，IPX5 防水，双麦 AI 通话，沉浸式低音，APP 可调 32 段 EQ。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/TOZO-Wireless-Earbuds-Bluetooth-Headphones/dp/B09FT58QQP", img:"assets/image14.jpg" },
  { n:15, platform:"阿里国际站", name:"Chigo Neck Massager 6-Piece Massage Head",
    price:"$14.50", priceNote:"1–9 件；10–99 件 $12.50；≥100 件 $10.90；1 件起订",
    sales:"商品页实测：已售 1,252 件，暂无评价；供应商评分 4.6/5（267 条），准时发货率 94.4%，经营 3 年，北京京科佳商贸有限公司，类目第 9 名",
    time:"数据时间段 2026-12-10；采集日期 2026-12-10",
    point:"6 个按摩头＋热敷红外线理疗，3 档可调，USB 充电，披肩式解放双手。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.alibaba.com/product-detail/Chigo-Neck-Massager-6-Piece-Massage_1601923489603.html", img:"assets/image15.jpg" }
];
