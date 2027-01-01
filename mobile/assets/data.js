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
   当前内容：2027-01-02 正刊
   ============================================================ */

var DATA_DATE = "2027-01-02";
var EDITION = "正刊";
// 面板顶栏日期、统计、下载链接都从上面两个变量读，不写死在 index.html。

var PRODUCTS = [
  { n:1, platform:"Facebook", name:"10-Motor Vibration Massage Mat with Detachable Shiatsu Neck Pillow - 3408",
    price:"$199.99", priceNote:"商品页实测，USD，原价 $219.99",
    sales:"广告文案“10 Vibrating Motors & 4 Heat Levels”；评价数、已售件数页面未显示",
    time:"采集日期 2027-01-02",
    point:"10 颗振动马达全身按摩，可拆卸指压颈枕可移至颈、腰、腿，带加热。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.comfier.com/products/vibration-massage-mat-with-detachable-shiatsu-neck-pillow-3408", img:"assets/image1.jpg" },
  { n:2, platform:"Facebook", name:"Sans Air Purifier Mini",
    price:"$159.99", priceNote:"商品页实测，USD，原价 $209.99",
    sales:"4.92/5 分，9,022 条评价，广告文案称“已进入 220,000 个家庭”",
    time:"采集日期 2027-01-02",
    point:"桌面迷你空气净化器，HEPA-13 滤网，适合卧室、书桌和宠物家庭。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.livesans.com/", img:"assets/image2.jpg" },
  { n:3, platform:"Facebook", name:"ORORO SureWarm® Men's 6-Zone Dual-Control Classic Pro Heated Vest",
    price:"$159.99", priceNote:"商品页实测，USD，原价 $239.99",
    sales:"4.33 星，30 条评价；已售件数/播放量页面未显示",
    time:"采集日期 2027-01-02",
    point:"六区双控加热、10 小时续航、机洗可水洗的户外保暖马甲，冬季通勤与户外场景刚需。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.ororowear.com/products/surewarm-mens-6-zone-classic-heated-vest", img:"assets/image3.jpg" },
  { n:4, platform:"TikTok", name:"OVER SELF 42.5\"/48.4\" 2-in-1 Walking Pad Treadmill",
    price:"$113.99", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $80,130，环比 +187%，7 日卖出 约 703 件，260 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-23 至 2026-12-29；采集日期 2027-01-02",
    point:"42.5/48.4 英寸两用走步机，可折叠扶手+遥控，三档手动坡度，桌下健身家用办公两用；TikTok Shop 4.7 星，已售 46.3K。",
    verdict:"可以观望", vcls:"watch",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image4.jpg" },
  { n:5, platform:"TikTok", name:"Hard Bottom Backseat Extenders for Dogs with Door Protection",
    price:"$130.45", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $61,700，环比 +182%，7 日卖出 约 473 件，359 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-23 至 2026-12-29；采集日期 2027-01-02",
    point:"硬底承重、可扩展后座空间并带车门保护的防水宠物汽车后座垫。",
    verdict:"可以观望", vcls:"watch",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image5.jpg" },
  { n:6, platform:"TikTok", name:"Burberry Touch Eau De Parfum, 3.3 Oz",
    price:"$129.92", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $158,120，环比 +178%，7 日卖出 约 1.2 千件，20 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-23 至 2026-12-29；采集日期 2027-01-02",
    point:"Burberry Touch 淡香水 100ml（3.3 盎司），清新花香调；TikTok Shop 近 7 日卖出约 1.2 千件。",
    verdict:"可以观望", vcls:"watch",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image6.jpg" },
  { n:7, platform:"TikTok", name:"Comfrt Explorer Travel Hoodie",
    price:"$49.00", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $120,980，环比 +388%，7 日卖出 约 2.5 千件，365 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-11-23 至 2026-11-29；采集日期 2026-12-08",
    point:"7 个内置口袋的旅行连帽衫，含护照专用口袋和隐藏拉链口袋，CloudTouch™ 重磅抓绒，Mega 宽松版型。",
    verdict:"值得跟进", vcls:"follow",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image7.jpg" },
  { n:8, platform:"TikTok", name:"Granitestone 12\" Piezano: Countertop Pizza Oven",
    price:"$105.00", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $256,520，环比 +54%，7 日卖出 约 2.4 千件，629 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-12 至 2026-12-18；采集日期 2026-12-24",
    point:"12 英寸台面披萨炉，石板烘烤，最高 800°F，6 分钟出脆底披萨。",
    verdict:"值得跟进", vcls:"follow",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image8.jpg" },
  { n:9, platform:"TikTok", name:"Nekteck Eye Massager with Heat & Bluetooth Music",
    price:"$46.77", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $291,170，环比 +52%，7 日卖出 约 6.2 千件，355 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-12 至 2026-12-18；采集日期 2026-12-24",
    point:"带加热与蓝牙音乐的眼部按摩仪，可折叠眼罩式，放松眼部疲劳。",
    verdict:"可以观望", vcls:"watch",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image9.jpg" },
  { n:10, platform:"TikTok", name:"JADENS Bluetooth Wireless Thermal Shipping Label Printer",
    price:"$40.04", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $86,720，环比 +92%，7 日卖出 约 2.2 千件，982 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-23 至 2026-12-29；采集日期 2027-01-02",
    point:"蓝牙无线热敏面单打印机，手机直连打 4x6 面单，免墨小生意发货神器。",
    verdict:"值得跟进", vcls:"follow",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image10.jpg" },
  { n:11, platform:"Instagram", name:"Orbcaster Light Orb Magic Trick Kit",
    price:"$49.99", priceNote:"商品页实测，USD，单套；两套 $79.99 免运费",
    sales:"置顶 Reel 15.8K 点赞；评价数/已售件数页面未显示",
    time:"采集日期 2027-01-02",
    point:"徒手托起悬空光球的魔术套装，含发光棒、魔术杖和丝巾，聚会表演神器。",
    verdict:"可以观望", vcls:"watch",
    url:"https://shopnightwell.com/products/orbcaster", img:"assets/image11.jpg" },
  { n:12, platform:"Amazon", name:"Fhumsh Wireless Earbuds, Bluetooth 6.0 Headphones HiFi Stereo 50H Playback LED Digital Display Ear Buds with ENC Noise Canceling Headset, IPX7 Waterproof Earphones for Gym/Running/Work（Rose Gold）",
    price:"$29.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 46 名，评分 4.9/5，260 条评价",
    time:"采集日期 2026-12-22（候选池留存；2027-01-02 apiguru 额度用完 402、Amazon 站内机器人验证拦访，当日榜单无法重核）",
    point:"蓝牙 6.0 无线耳机，HiFi 立体声，50 小时续航，LED 电量显示，ENC 降噪，IPX7 防水。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Fhumsh-Bluetooth-Headphones-Canceling-Waterproof/dp/B0HTT9KYQ9", img:"assets/image12.jpg" },
  { n:13, platform:"Amazon", name:"ESR for AirPods Pro 3 Case, Compatible with MagSafes, Black | Compatible with AirPods Pro Case 3rd Generation (2025), Full Drop Protection Cover with Lanyard, Orbit Hybrid Series",
    price:"$14.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 44 名，评分 4.7/5，28,878 条评价",
    time:"采集日期 2026-12-28（候选池留存；2027-01-02 apiguru 额度用完 402、Amazon 站内机器人验证拦访，当日榜单无法重核）",
    point:"AirPods Pro 3 保护壳，兼容 MagSafe，全面防摔保护，带挂绳。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/ESR-AirPods-Compatible-Generation-Protection/dp/B0FGXSSB1Y", img:"assets/image13.jpg" },
  { n:14, platform:"阿里国际站", name:"Heated Vibrating Neck Massage Pillow / Electric Neck Massager",
    price:"$10.95–$12.53", priceNote:"商品页实测，USD，按采购量分档",
    sales:"已售 3,217 件，评分 4.9/5.0（37 条评价）；供应商 Shenzhen Chalk Art Tech Co., Ltd.，3 年，97.4% 好评率，起订量 1 件",
    time:"采集日期 2027-01-02",
    point:"加热+振动三合一颈部按摩枕，家用颈椎牵引放松。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.alibaba.com/product-detail/Heated-Vibrating-Neck-Massage-Pillow-Electric_1601855825407.html", img:"assets/image14.jpg" },
  { n:15, platform:"Walmart", name:"Taylors of Harrogate English Breakfast Black Tea, 20 Tea Bags",
    price:"$4.12", priceNote:"页面实测，USD，20 包规格",
    sales:"4.7/5 分，249 条评价",
    time:"采集日期 2027-01-02",
    point:"英国老牌早餐红茶，约克郡配方，浓郁提神、适合加奶。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.walmart.com/ip/Taylors-of-Harrogate-English-Breakfast-Black-Tea-20-Tea-Bags/12063315", img:"assets/image15.jpg" }
];
