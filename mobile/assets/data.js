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
   当前内容：2026-12-26 正刊
   ============================================================ */

var DATA_DATE = "2026-12-26";
var EDITION = "正刊";
// 面板顶栏日期、统计、下载链接都从上面两个变量读，不写死在 index.html。

var PRODUCTS = [
  { n:1, platform:"Facebook", name:"xTool M2 Color Craft Laser Engraver & Cutter",
    price:"$499.00", priceNote:"原价 $599.00，立省 $100",
    sales:"商品页实测：4.86/5 分、98 条评价（88 条 5 星），仅剩 24 件，3-5 天发货，Tom's Hardware 与 TechRadar 编辑之选",
    time:"采集日期 2026-12-26",
    point:"彩色激光雕刻切割一体机，兼容多种材料，家用创作与小批量打样都够用。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.xtool.com/products/xtool-m2-color-craft-laser-cutter-engraver", img:"assets/image1.jpg" },
  { n:2, platform:"Facebook", name:"MedMassager Neck Massager",
    price:"$99.00", priceNote:"原价 $129.00",
    sales:"页面未显示",
    time:"采集日期 2026-12-26",
    point:"双向按摩头加内置加热，免手持、可调节，适合久坐办公导致的颈肩僵硬与紧张性头痛日常放松。",
    verdict:"可以观望", vcls:"watch",
    url:"https://medmassager.com/products/neck-massager", img:"assets/image2.jpg" },
  { n:3, platform:"TikTok", name:"Crocs Adult Cafe Slippers",
    price:"$41.99", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $62,650，环比 +877%，7 日卖出 约 1.5 千件，577 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-17 至 2026-12-23；采集日期 2026-12-26",
    point:"柔软毛绒面料加轻便防滑大底，室内外两穿的保暖拖鞋。",
    verdict:"值得跟进", vcls:"follow",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image3.jpg" },
  { n:4, platform:"TikTok", name:"Shark Clean & Empty Cordless Stick Vacuum & Auto-Empty System",
    price:"$307.76", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $52,010，环比 +143%，7 日卖出 约 169 件，81 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-17 至 2026-12-23；采集日期 2026-12-26",
    point:"吸完自动清空尘盒，60 分钟续航、PowerFins 防缠绕，倒灰尘不脏手。",
    verdict:"可以观望", vcls:"watch",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image4.jpg" },
  { n:5, platform:"TikTok", name:"Pacsun Men's Dylan Baggy Jeans Medium Indigo",
    price:"$25.00", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $58,300，环比 +123%，7 日卖出 约 2.3 千件，334 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-17 至 2026-12-23；采集日期 2026-12-26",
    point:"宽松阔腿版型、中靛蓝水洗，复古街头百搭款。",
    verdict:"可以观望", vcls:"watch",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image5.jpg" },
  { n:6, platform:"Instagram", name:"CMF Speaker S",
    price:"$59", priceNote:"官网价，USD",
    sales:"Reel 实测：41.4K 点赞、7,903 次分享；播放量页面未显示；官网在售（ADD TO BAG），JSON-LD 标价 59.0 USD、InStock",
    time:"采集日期 2026-12-26",
    point:"牛奶盒造型加登山扣，18 小时续航、IP68 防尘防水，小巧便携、音质扎实。",
    verdict:"可以观望", vcls:"watch",
    url:"https://us.nothing.tech/products/cmf-speaker-s?Color=Dark+Grey", img:"assets/image6.jpg" },
  { n:7, platform:"Amazon", name:"Replacement Remote for Insignia Toshiba Amazon Fire Smart TV | Voice Control, Simple Setup, 1-Year Warranty",
    price:"$9.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 47 名，评分 4.4/5，12,877 条评价",
    time:"采集日期 2026-12-26",
    point:"语音控制、一键配对，适配 Insignia 与 Toshiba 的 Fire TV，附 1 年质保的平价原装替代遥控。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/IDGPUW-Replacement-Insignia-Requires-Compatible/dp/B0CLLTPW3H", img:"assets/image7.jpg" },
  { n:8, platform:"Amazon", name:"Amazon Kindle Paperwhite Signature Edition 32GB (2024 model) – Auto-adjusting front light, wireless charging, and weeks of battery life – Metallic Jade",
    price:"$179.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 50 名，评分 4.6/5，14,048 条评价",
    time:"采集日期 2026-12-26",
    point:"32GB 大存储、7 英寸防眩光墨水屏，支持无线充电与自动调光，沉浸式阅读首选。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/All-new-Amazon-Kindle-Paperwhite-Signature/dp/B0CFPP8C33", img:"assets/image8.jpg" },
  { n:9, platform:"Amazon", name:"ZATAYE 2 Pack Red Foil Curtain Backdrop Birthday Party Decorations | Red, Metallic Foil, 3.28 x 7.05 FT, Tinsel Backdrop, Foil Curtain Streamer, Valentines Christmas Party",
    price:"$5.98", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 19 名，评分 4.5/5，7,260 条评价",
    time:"采集日期 2026-12-26",
    point:"红色金属箔流苏门帘背景布，2 件装，生日派对、情人节、圣诞装饰，拍照背景百搭款。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Backdrop-Curtains-Streamer-Decorations-Anniversaries/dp/B0DLMX1GP9/ref=zg_bs_g_home-garden_d_sccl_19/131-0211255-7202625?psc=1", img:"assets/image9.jpg" },
  { n:10, platform:"Amazon", name:"Bedsure Heated Blanket Throw, Soft Electric Blanket with Preheat, Grey | 6 Heat/6 Timer Settings, 8H Auto Shut-Off, ETL/FCC, Flannel Sherpa, Machine Washable, Gifts for Grandma Grandpa, 50\"x60\"",
    price:"$43.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 22 名，评分 4.3/5，11,144 条评价",
    time:"采集日期 2026-12-26",
    point:"法兰绒加绒面电热毯，6 档温度、6 档定时、8 小时自动断电，预热快、可机洗，冬季保暖款。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Bedsure-Heated-Blanket-Electric-Throw/dp/B0BZR6YBHK/ref=zg_bs_g_home-garden_d_sccl_22/131-0211255-7202625?psc=1", img:"assets/image10.jpg" },
  { n:11, platform:"Amazon", name:"BigFoot Clear Shower Curtain - 72x72 Odorless Plastic with Magnets, Washable Long Bathroom Curtain - Premium PEVA Waterproof Bath Curtain, Rust-Proof Bathroom Essentials",
    price:"$9.98", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 23 名，评分 4.5/5，60,964 条评价",
    time:"采集日期 2026-12-26",
    point:"72x72 透明浴帘，无味 PEVA 防水、底部磁铁、防锈，可机洗，浴室必备款。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/BigFoot-Shower-Curtain-Liner-Compatible/dp/B08CRPWQHB/ref=zg_bs_g_home-garden_d_sccl_23/131-0211255-7202625?psc=1", img:"assets/image11.jpg" },
  { n:12, platform:"Amazon", name:"Grab The Mic - Award Winning Karaoke Party Game for Bad Singers w Foam Mic | 120 Word Cards (250 Words), 2-12 Players for Ages 8+. Perfect for Family Game Night, Birthdays & Sing-Off Parties.",
    price:"$17.97", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 24 名，评分 4.7/5，5,444 条评价",
    time:"采集日期 2026-12-26",
    point:"卡拉 OK 派对游戏，泡沫麦克风加 120 张词卡，2-12 人、8 岁以上，家庭聚会唱歌游戏。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Grab-Mic-Birthdays-Sing-Off-Parties/dp/B0CWVMNNFV/ref=zg_bs_g_home-garden_d_sccl_24/131-0211255-7202625?psc=1", img:"assets/image12.jpg" },
  { n:13, platform:"Amazon", name:"Levoit Air Purifiers for Bedroom Home Pets Travel, Small Air Purifiers | Filter Cleaner with Fragrance Sponge, Filters Smoke, Allergens, Pet Dander, Odor, Dust, Office, Desktop, Core Mini-P, White",
    price:"$39.98", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 25 名，评分 4.6/5，138,669 条评价",
    time:"采集日期 2026-12-26",
    point:"桌面迷你空气净化器，带香薰海绵，过滤烟味、过敏原、宠物毛屑与灰尘，卧室办公两用。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/LEVOIT-Purifiers-Freshener-Core-Mini/dp/B09GTRVJQM/ref=zg_bs_g_home-garden_d_sccl_25/131-0211255-7202625?psc=1", img:"assets/image13.jpg" },
  { n:14, platform:"Amazon", name:"BISSELL Little Green Multi-Purpose Portable Carpet Cleaner, 1400B | Multi-surface upholstery cleaning; exclusive specialty tools included; car & auto detailing; Green color",
    price:"$84.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 26 名，评分 4.5/5，95,645 条评价",
    time:"采集日期 2026-12-26",
    point:"便携多用途地毯清洁机，多表面布艺清洁，配专用工具，车内清洁与家居去渍都够用。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Bissell-Multi-Purpose-Portable-Upholstery-1400B/dp/B0016HF5GK/ref=zg_bs_g_home-garden_d_sccl_26/131-0211255-7202625?psc=1", img:"assets/image14.jpg" },
  { n:15, platform:"阿里国际站", name:"Portable 3D Shiatsu Neck Shoulder Massager with Heat",
    price:"US$22/件", priceNote:"50-499 件档；500-4999 件 US$12，5000 件以上 US$11；样品 US$50",
    sales:"商品页实测：已售 2,200 件；供应商浙江 Luyao，13 年，店铺评分 5/5（437 条），准时发货率 94.4%；商品评价页面未显示",
    time:"采集日期 2026-12-26",
    point:"3D 指压加加热、无线迷你揉捏，颈肩两用，缓解疼痛的轻量按摩方案。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.alibaba.com/product-detail/Portable-3D-Shiatsu-Neck-Shoulder-Massager_1601596163675.html", img:"assets/image15.jpg" }
];
