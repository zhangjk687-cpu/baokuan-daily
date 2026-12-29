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
   当前内容：2026-12-30 正刊
   ============================================================ */

var DATA_DATE = "2026-12-30";
var EDITION = "正刊";
// 面板顶栏日期、统计、下载链接都从上面两个变量读，不写死在 index.html。

var PRODUCTS = [
  { n:1, platform:"TikTok", name:"Gray Cordless Electric Dust Cleaner",
    price:"$21.99", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $419,880，环比 +29%，7 日卖出 约 19.1 千件，43 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-17 至 2026-12-23；采集日期 2026-12-30",
    point:"灰色无线手持除尘器，7日卖出约1.9万件、营收41.99万美元、环比+29%，43位达人带货；多吸头配齐，车家两用随手清灰。",
    verdict:"可以观望", vcls:"watch",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image1.jpg" },
  { n:2, platform:"TikTok", name:"Snatched Stack",
    price:"$43.20", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $130,590，环比 +23%，7 日卖出 约 3.0 千件，412 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-17 至 2026-12-23；采集日期 2026-12-30",
    point:"Snatched 瘦身贴套装，7日营收13.06万美元、环比+23%，412位达人带货；植物成分贴片，主打收腹去水肿、每天一贴。（图为同品牌 Snatched 瘦身贴产品照）",
    verdict:"可以观望", vcls:"watch",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image2.jpg" },
  { n:3, platform:"TikTok", name:"LADYSPOT SpinDuo Women's 2-in-1 Electric Bikini",
    price:"$28.87", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $164,650，环比 +22%，7 日卖出 约 5.7 千件，140 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-17 至 2026-12-23；采集日期 2026-12-30",
    point:"女性二合一电动修毛器，7日卖出约5700件、营收16.47万美元、环比+22%，140位达人带货；比基尼线与身体修毛一机两用。",
    verdict:"可以观望", vcls:"watch",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image3.jpg" },
  { n:4, platform:"TikTok", name:"Hand Painted Press On Nails",
    price:"$50.00", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $217,000，环比 +15%，7 日卖出 约 4.3 千件，18 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-17 至 2026-12-23；采集日期 2026-12-30",
    point:"手绘穿戴甲，7日卖出约4300件、营收21.7万美元、环比+15%；手工绘制，免跑美甲店，贴上就有定制款效果。",
    verdict:"可以观望", vcls:"watch",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image4.jpg" },
  { n:5, platform:"TikTok", name:"THOME [THOME Official] The Glow Signature SET LDM Device",
    price:"$241.30", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $186,280，环比 +13%，7 日卖出 约 772 件，385 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-17 至 2026-12-23；采集日期 2026-12-30",
    point:"THOME 光疗美容仪套装，7日营收18.63万美元、环比+13%，385位达人带货；LDM 局部动态微按摩，主打提亮紧致。",
    verdict:"可以观望", vcls:"watch",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image5.jpg" },
  { n:6, platform:"TikTok", name:"Eleplus Lightly Lined Wireless Bras for Women, 3 Pieces",
    price:"$28.48", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $175,810，环比 +13%，7 日卖出 约 6.2 千件，328 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-17 至 2026-12-23；采集日期 2026-12-30",
    point:"无钢圈无线内衣3件装，7日卖出约6200件、营收17.58万美元、环比+13%，328位达人带货；轻薄衬垫、无钢圈，日常通勤都舒服。",
    verdict:"可以观望", vcls:"watch",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image6.jpg" },
  { n:7, platform:"TikTok", name:"7x6 Body Wave Glueless Wig HD Lace Front Wig Pre Plucked",
    price:"$68.40", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $57,050，环比 +12%，7 日卖出 约 834 件，68 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-17 至 2026-12-23；采集日期 2026-12-30",
    point:"免胶水大波浪假发，HD 蕾丝前额、预拔发际线，7日卖出834件、营收5.71万美元、环比+12%；戴上就走，新手也能贴合。",
    verdict:"可以观望", vcls:"watch",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image7.jpg" },
  { n:8, platform:"TikTok", name:"BON by Oudware Intensely Eau de Parfum, 3.4 fl oz",
    price:"$32.32", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $68,780，环比 +12%，7 日卖出 约 2.1 千件，574 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-17 至 2026-12-23；采集日期 2026-12-30",
    point:"浓香水 3.4oz，7日卖出约2100件、营收6.88万美元、环比+12%，574位达人带货；浓郁木质调，留香久、送礼自用都好搭。",
    verdict:"值得跟进", vcls:"follow",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image8.jpg" },
  { n:9, platform:"TikTok", name:"G4Free Women's High Waist Wide Leg Yoga Pants",
    price:"$28.92", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $52,110，环比 +12%，7 日卖出 约 1.8 千件，599 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-17 至 2026-12-23；采集日期 2026-12-30",
    point:"高腰阔腿瑜伽裤，7日卖出约1800件、营收5.21万美元、环比+12%，599位达人带货；高腰收腹、阔腿显瘦，瑜伽通勤都能穿。",
    verdict:"值得跟进", vcls:"follow",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image9.jpg" },
  { n:10, platform:"Instagram", name:"JOOLA Perseus Pro V Pickleball Paddle 2027 Year Of The Goat Limited Edition (DTC)",
    price:"$299.95", priceNote:"JOOLA 官网实测，USD",
    sales:"Instagram 帖子 349 个赞，文案“AVAILABLE NOW”；JOOLA 官网 Sky Blue / 16MM 有货在售（官网未提供已售件数/评价数）",
    time:"采集日期 2026-12-30",
    point:"羊年限定珍珠母贝纹设计，KineticFrame 加长拍面，甜区居中、击球干脆，收藏与实战兼备。",
    verdict:"可以观望", vcls:"watch",
    url:"https://joola.com/products/perseus-v-year-of-the-goat", img:"assets/image10.jpg" },
  { n:11, platform:"Amazon", name:"TAGRY Bluetooth Headphones True Wireless Earbuds 60H Playback LED Power Display Earphones with Wireless Charging Case IPX5 Waterproof in-Ear Ear buds with Mic for TV Smart Phone Laptop Computer Sports",
    price:"$25.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 47 名，评分 4.4/5，90,940 条评价",
    time:"采集日期 2026-12-30",
    point:"真无线耳机，60小时续航，LED 电量显示充电盒，IPX5 防水，带麦克风；Electronics Best Sellers 第47名，评分4.4/5、90940条评价。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/TAGRY-Bluetooth-Headphones-Earphones-Waterproof/dp/B09DT48V16", img:"assets/image11.jpg" },
  { n:12, platform:"Amazon", name:"【Pack of 2】 New Universal Remote for All Samsung TV Remote, Replacement Compatible for All Samsung Smart TV, LED, LCD, HDTV, 3D, Series TV",
    price:"$9.97", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 49 名，评分 4.5/5，30,023 条评价",
    time:"采集日期 2026-12-30",
    point:"三星电视通用替换遥控器，2支装，兼容全系智能/LED/LCD/3D 电视，即买即用不用配对；Electronics Best Sellers 第49名，评分4.5/5、30023条评价。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Universal-Remote-Samsung-Replacement-Compatible/dp/B0B7B6KLH3", img:"assets/image12.jpg" },
  { n:13, platform:"Amazon", name:"Cosy Family 7.5 ft Christmas Tree Storage Bag - Durable Heavy Duty Extra Large Artificial Xmas Holiday Tree Bag with Reinforced Handles and Dual Zippers Wide Opening - Red",
    price:"$9.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 1 名，评分 4.7/5，5,343 条评价",
    time:"采集日期 2026-12-30",
    point:"7.5英尺圣诞树收纳袋，加厚耐用、双拉链大开口、加固提手；Home & Kitchen Best Sellers 第1名，评分4.7/5、5343条评价。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Cosy-Family-Christmas-Tree-Storage/dp/B0DKJKQFDB/ref=zg_bs_g_home-garden_d_sccl_1/134-9326936-7332910?psc=1", img:"assets/image13.jpg" },
  { n:14, platform:"Amazon", name:"Amazon Basics Lightweight Super Soft Easy Care Wrinkle Free Microfiber 3 Piece Bed Sheet Set with 14-Inch Deep Pockets, Twin, Navy Blue, Solid, Kids, Men & Women Bedding",
    price:"$11.49", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 6 名，评分 4.7/5，15,106 条评价",
    time:"采集日期 2026-12-30",
    point:"超柔微纤维三件套床单，14英寸深口袋；Home & Kitchen Best Sellers 第6名，评分4.7/5、15106条评价；轻盈透气、抗皱易打理。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/AmazonBasics-Microfiber-Sheet-Twin-Navy/dp/B00Q7OAW1U/ref=zg_bs_g_home-garden_d_sccl_6/134-9326936-7332910?psc=1", img:"assets/image14.jpg" },
  { n:15, platform:"阿里国际站", name:"4D Electric Shiatsu Back Neck Massager with Heat SC-J39",
    price:"US$9.90/件", priceNote:"10–99 件；100–499 件 US$9.52；500–999 件 US$9.14；≥1,000 件 US$8.76，阿里国际站商品页实测",
    sales:"商品页实测“10 已售”，店铺评分 4.5/5（633 条），商品评价暂无；起订量 10 件",
    time:"采集日期 2026-12-30",
    point:"4D 指压揉捏加加热，披肩式设计，按摩颈背肩一机搞定。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.alibaba.com/product-detail/4D-Electric-Shiatsu-Back-Neck-Massager_1601335578172.html", img:"assets/image15.jpg" }
];
