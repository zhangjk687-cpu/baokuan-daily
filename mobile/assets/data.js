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
   当前内容：2026-12-06 正刊
   ============================================================ */

var DATA_DATE = "2026-12-06";
var EDITION = "正刊";
// 面板顶栏日期、统计、下载链接都从上面两个变量读，不写死在 index.html。

var PRODUCTS = [
  { n:1, platform:"Facebook", name:"LUMIARA Cordless Neck & Shoulder Massager",
    price:"$129.99", priceNote:"原价 $269.99，超 50% off",
    sales:"4.5 星，810+ 条评分；广告文案称 10,000+ 客户、100,000+ 订单",
    time:"采集日期 2026-12-06",
    point:"无绳颈肩按摩仪，深层揉捏加放松，投放中的热卖款。",
    verdict:"可以观望", vcls:"watch",
    url:"https://mylumiara.net/", img:"assets/image1.jpg" },
  { n:2, platform:"Facebook", name:"CozyPeg Pet Projector Toy for Cats & Dogs, 5 Styles",
    price:"$39.99", priceNote:"单只，免运费；买 2 只 $71.99",
    sales:"4.9 星，10 条评价",
    time:"采集日期 2026-12-06",
    point:"宠物投影玩具，5 种款式，猫狗互动新玩法，圣诞宠物礼物。",
    verdict:"可以观望", vcls:"watch",
    url:"https://cozypeg.com/products/pet-projector-toy", img:"assets/image2.jpg" },
  { n:3, platform:"TikTok", name:"Flashforge Creator 5 Pro 4-Toolhead 3D Printer",
    price:"$849.00", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $410,070，环比 +471%，7 日卖出 约 483 件，113 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-11-23 至 2026-11-29；采集日期 2026-12-06",
    point:"四喷头多材料 3D 打印机，多色同打、高速成型，创客与小型工作室的生产利器。",
    verdict:"值得跟进", vcls:"follow",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image3.jpg" },
  { n:4, platform:"TikTok", name:"ESKUTE V201 Adult Fat Tire Electric Bike",
    price:"$503.49", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $165,140，环比 +469%，7 日卖出 约 328 件，487 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-11-23 至 2026-11-29；采集日期 2026-12-06",
    point:"20 英寸胖胎电动自行车，750W 峰值 1500W、最高 30mph，城市通勤与越野两用。",
    verdict:"值得跟进", vcls:"follow",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image4.jpg" },
  { n:5, platform:"TikTok", name:"THOME Ultimate Glow Duo",
    price:"$259.00", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $183,890，环比 +442%，7 日卖出 约 710 件，378 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-11-23 至 2026-11-29；采集日期 2026-12-06",
    point:"韩系光泽护肤套装，微针安瓶加光疗仪组合，主打提亮紧致，TikTok 美妆赛道新爆款。",
    verdict:"值得跟进", vcls:"follow",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image5.jpg" },
  { n:6, platform:"Instagram", name:"Silicone Sink Splash Guard",
    price:"$9.99", priceNote:"bio 链接 Linktree 商品页标价",
    sales:"评分与评价数页面未显示",
    time:"采集日期 2026-12-06",
    point:"硅胶水槽挡水板，可折叠、防溅水，厨房小物爆款。",
    verdict:"可以观望", vcls:"watch",
    url:"https://amzn.to/4ukFHQ1", img:"assets/image6.jpg" },
  { n:7, platform:"Amazon", name:"Miracase Magnetic for iPhone 18 Pro Max Case 6.9\", Glacier Blue | Translucent Matte, Compatible with MagSafe, N56 Stronger Magnets, Military Grade Drop Proof, Rugged Shockproof Protective",
    price:"$19.79", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 17 名，评分 4.5/5，41,128 条评价",
    time:"采集日期 2026-12-06",
    point:"磁吸半透明磨砂手机壳，N56 强磁、军规防摔，4.5 分、41,128 条评价，手机配件类常青爆款。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Best-Sellers/zgbs/electronics", img:"assets/image7.jpg" },
  { n:8, platform:"Amazon", name:"Yankee Candle MidSummer's Night Scented Candle, 22oz Large Jar | Up to 150 Hour Burn Time, Room Filling Fragrance, Long-Lasting Scent, Premium Plant Wax Blend, Consistent Burn, Giftable",
    price:"$13.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 2 名，评分 4.6/5，2,512 条评价",
    time:"采集日期 2026-12-06",
    point:"扬基经典大罐香薰蜡烛，仲夏夜香型，居家氛围感拉满，圣诞季囤货款。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Yankee-Candle-Consistent-Fragrance-Midsummers/dp/B0F3DQSZKT/ref=zg_bs_g_home-garden_d_sccl_2/136-8902417-0218626?psc=1", img:"assets/image8.jpg" },
  { n:9, platform:"Amazon", name:"Amazon Basics Lightweight Breathable Super Soft Easy Care Wrinkle Resistant Brushed Microfiber 3 Piece Bed Sheet Set with 14-Inch Deep Pockets, Twin, Black, Solid",
    price:"$10.58", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 5 名，评分 4.5/5，483,805 条评价",
    time:"采集日期 2026-12-06",
    point:"亚马逊自营轻盈透气四件套，防皱易打理，高性价比床品。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Amazon-Basics-Lightweight-Microfiber-14-Inch/dp/B014I8B3LE/ref=zg_bs_g_home-garden_d_sccl_5/136-8902417-0218626?psc=1", img:"assets/image9.jpg" },
  { n:10, platform:"Amazon", name:"Bedsure GentleSoft White Throw Blanket for Couch - Christmas Decorations for Home Room Decor, Christmas Birthday Gifts for Women Mom Her Girls, Cozy Fleece Thanksgiving Blanket, Off White, 50x60 in",
    price:"$15.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 8 名，评分 4.5/5，29,880 条评价",
    time:"采集日期 2026-12-06",
    point:"柔软盖毯，圣诞装饰款，沙发床上两用，百搭保暖。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Bedsure-White-Fleece-Throw-Blanket/dp/B0BPLB81LX/ref=zg_bs_g_home-garden_d_sccl_8/136-8902417-0218626?psc=1", img:"assets/image10.jpg" },
  { n:11, platform:"Amazon", name:"upsimples 11x14 Picture Frame, Wall Decor Photo Frames, Black 1 Pack | 11 x 14 Frame, 8x10 Frame with Mat for Gallery Wall, Family, Baby, Dog, Dorm, Christmas",
    price:"$6.28", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 9 名，评分 4.4/5，45,751 条评价",
    time:"采集日期 2026-12-06",
    point:"11x14 简约相框，墙面装饰，家居上墙好物。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/upsimples-Picture-Display-Pictures-Without/dp/B0BQR2BQYZ/ref=zg_bs_g_home-garden_d_sccl_9/136-8902417-0218626?psc=1", img:"assets/image11.jpg" },
  { n:12, platform:"Amazon", name:"Mighty Patch Hero Cosmetics Original Nighttime Acne Pimple Patches, 36 Ct | #1 Hydrocolloid Acne Patches, Shrinking Zits & Whiteheads in 1 Use, Spot Treatment, Pimple Stickers for Face",
    price:"$11.97", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 5 名，评分 4.6/5，187,720 条评价",
    time:"采集日期 2026-12-06",
    point:"痘痘贴，夜间祛痘、隐形服帖，美妆圈常年回购爆款。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Mighty-Patch-Hydrocolloid-Absorbing-count/dp/B074PVTPBW/ref=zg_bs_g_beauty_d_sccl_5/134-4803908-5289012?psc=1", img:"assets/image12.jpg" },
  { n:13, platform:"Amazon", name:"Maybelline Lash Sensational Sky High Mascara, Volumizing, Blackest Black | Lengthening, Defining, Curling, Multiplying, Buildable Mascara Formula, Up to 24HR Wear",
    price:"$9.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 6 名，评分 4.5/5，193,347 条评价",
    time:"采集日期 2026-12-06",
    point:"美宝莲摩天翘睫毛膏，浓密卷翘不晕染，平价睫毛膏天花板。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Maybelline-Volumizing-Buildable-Lengthening-Multiplying/dp/B08H3JPH74/ref=zg_bs_g_beauty_d_sccl_6/134-4803908-5289012?psc=1", img:"assets/image13.jpg" },
  { n:14, platform:"Amazon", name:"Neutrogena Makeup Remover Wipes, 2 Pack of 25 Ct | Daily Ultra-Soft Face Cleansing Towelettes, Gently Remove Oil & Waterproof Makeup, No Alcohol & Plant-Based Cloth, Twin Pack",
    price:"$9.97", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 8 名，评分 4.8/5，123,420 条评价",
    time:"采集日期 2026-12-06",
    point:"露得清卸妆湿巾，温和卸妆、日常必备，2 包 25 片装。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Neutrogena-Plant-Based-Cleansing-Waterproof-Alcohol-Free/dp/B00U2VQZDS/ref=zg_bs_g_beauty_d_sccl_8/134-4803908-5289012?psc=1", img:"assets/image14.jpg" },
  { n:15, platform:"阿里国际站", name:"In-Stock Stainless Steel Water Bottle Vacuum Flask Set with 3 Lids",
    price:"$2.65/件", priceNote:"50–499 件）；$2.63（500–2,999 件）；$2.59（3,000–49,999 件）；$2.49（≥50,000 件",
    sales:"已售 2,321 件；商品页评分 5.0（4 条评价）；店铺评分 4.9/5（148 条）；供应商宁波 Cowa Housewares，1 年实力供应商",
    time:"采集日期 2026-12-06",
    point:"现货不锈钢真空保温瓶礼品套装，500ml、3 个盖，圣诞礼品季热销款。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.alibaba.com/product-detail/In-Stock-Stainless-Steel-Water-Bottle_1601758630788.html", img:"assets/image15.jpg" }
];
