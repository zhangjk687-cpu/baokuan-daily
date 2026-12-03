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
   当前内容：2026-12-04 正刊
   ============================================================ */

var DATA_DATE = "2026-12-04";
var EDITION = "正刊";
// 面板顶栏日期、统计、下载链接都从上面两个变量读，不写死在 index.html。

var PRODUCTS = [
  { n:1, platform:"Facebook", name:"Auvi™ Little Chef Mini Kitchen",
    price:"$99.99", priceNote:"原价 $199.99，1 套装",
    sales:"4.8/5，10,839 条评价；页面称受 100,000+ 顾客信赖",
    time:"采集日期 2026-12-04",
    point:"孩子能真做饭的迷你厨房，49 件套、带真加热功能与安全防烫设计，圣诞送礼新宠。",
    verdict:"可以观望", vcls:"watch",
    url:"https://tryauvi.com/products/auvi-little-chef-mini-kitchen", img:"assets/image1.jpg" },
  { n:2, platform:"Facebook", name:"TryHard Controller PS5 Controller – Midnight Black, Pro Custom Build",
    price:"$204.00", priceNote:"原价 $227.00，圣诞 9 折",
    sales:"评分页面未显示；广告含 10% 圣诞折扣＋免费 Performance Bundle；德国手工制作、12 个月保修",
    time:"采集日期 2026-12-04",
    point:"带背键、智能扳机与 TMR 摇杆的定制 PS5 电竞手柄，德国手工、12 个月保修。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.tryhardcontroller.de/en/collections/ps5-controller-pro-custom-build/products/ps5-controller-midnight-black-pro-custom-build?variant=52624048357642", img:"assets/image2.jpg" },
  { n:3, platform:"Facebook", name:"PetFresh Air Purifier for Pets – Washable Filter for Pet Hair & Dander",
    price:"$39.99", priceNote:"原价 $53.32",
    sales:"4.69/5，13 条评价；直径 9.65 英寸桌面款",
    time:"采集日期 2026-12-04",
    point:"可水洗滤网的宠物空气净化器，专除宠物毛发与异味，桌面款不占地方。",
    verdict:"可以观望", vcls:"watch",
    url:"https://airvitalis.com/air-purifier-for-pets/", img:"assets/image3.jpg" },
  { n:4, platform:"TikTok", name:"Hume Band 2.0 Smart Health and Fitness Tracker with Sleep",
    price:"$211.65", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $365,310，环比 +601%，7 日卖出 约 1.7 千件，479 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-11-23 至 2026-11-29；采集日期 2026-12-04",
    point:"无屏智能健康手环，睡眠、恢复、压力全天监测，织物表带轻便舒适，是智能手表的轻量替代。",
    verdict:"值得跟进", vcls:"follow",
    url:"https://humehealth.com/en-sg/products/hume-band-2-0-p", img:"assets/image4.jpg" },
  { n:5, platform:"TikTok", name:"RevAir Reverse-Air Dryer",
    price:"$359.00", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $691,430，环比 +596%，7 日卖出 约 1.9 千件，504 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-11-23 至 2026-11-29；采集日期 2026-12-04",
    point:"反向气流低温快速干发，减少热损伤，卷发直发都适用，把沙龙级吹发体验搬回家。",
    verdict:"值得跟进", vcls:"follow",
    url:"https://myrevair.com/", img:"assets/image5.jpg" },
  { n:6, platform:"TikTok", name:"Liene Pearl N200 Pro Lightweight Portable AI-Enhanced",
    price:"$144.98", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $167,890，环比 +585%，7 日卖出 约 1.2 千件，224 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-11-23 至 2026-11-29；采集日期 2026-12-04",
    point:"便携热升华照片打印机，AI 修图直出 2×3 英寸照片，手机一键打印，聚会旅行送礼都好用。",
    verdict:"值得跟进", vcls:"follow",
    url:"https://www.liene-life.com/", img:"assets/image6.jpg" },
  { n:7, platform:"TikTok", name:"Cordless Mattress Vacuum Cleaner",
    price:"$38.79", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $105,630，环比 +579%，7 日卖出 约 2.7 千件，127 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-11-23 至 2026-11-29；采集日期 2026-12-04",
    point:"无线手持床褥吸尘器，除螨除尘、深层清洁床垫沙发，过敏星人刚需。",
    verdict:"值得跟进", vcls:"follow",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image7.jpg" },
  { n:8, platform:"Instagram", name:"Wine Buddy – Magnetic Wine Glass (Floral)",
    price:"$39.99", priceNote:"",
    sales:"Reel 57.2K 赞、2,738 条评论、37.9K 次分享、2,436 次转发；官网 44 条评价、5 星；注：Reel 中为 Espresso 配色，同款同价不同花色，核价页为 Floral 款",
    time:"采集日期 2026-12-04",
    point:"磁吸底座防洒的保温红酒杯，杯口可拆、冰镇不结露，户外聚会神器。",
    verdict:"可以观望", vcls:"watch",
    url:"https://frostbuddy.com/products/wine-buddy-floral", img:"assets/image8.jpg" },
  { n:9, platform:"Amazon", name:"Amazon Echo Spot, Great for nightstands, offices and kitchens, Smart alarm clock, Designed for Alexa+, Black",
    price:"$109.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 12 名，评分 4.5/5，47,575 条评价",
    time:"采集日期 2026-12-04",
    point:"智能闹钟音箱，Alexa+ 语音控制，床头、办公、厨房都好放，音质出色、显示清晰。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Amazon-Echo-Spot-2024-release-Smart-alarm-clock-with-vibrant-sound-Alexa-Black/dp/B0BFC7WQ6R/ref=zg_bs_g_electronics_d_sccl_12/138-6333769-7935127?psc=1", img:"assets/image9.jpg" },
  { n:10, platform:"Amazon", name:"Life360 Tile - Bluetooth Tracker, Keys Finder and Item Locator for Keys, Bags and More. Phone Finder. Both iOS and Android Compatible. 1-Pack (Black)",
    price:"$14.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 14 名，评分 4.2/5，17,237 条评价",
    time:"采集日期 2026-12-04",
    point:"蓝牙防丢器，钥匙、包、行李一贴即找，手机还能反向寻物，iOS 安卓都兼容。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Tile-Life360-Bluetooth-Tracker-Compatible/dp/B0D63657GY/ref=zg_bs_g_electronics_d_sccl_14/138-6333769-7935127?psc=1", img:"assets/image10.jpg" },
  { n:11, platform:"Amazon", name:"HydroJug Sport 40 oz Insulated Stainless Steel Water Bottle, Pink Sand | Triple wall insulated, circular flip straw, leak-resistant, swivel handle, BPA-free, dishwasher safe",
    price:"$23.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 5 名，评分 4.5/5，7,546 条评价",
    time:"采集日期 2026-12-04",
    point:"40 盎司大容量运动水壶，保温保冷、翻盖吸管防漏，健身房与户外都够喝。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/HydroJug-Sport-Stainless-Insulated-Dishwasher/dp/B0DYC6RTJL/ref=zg_bs_g_sporting-goods_d_sccl_5/147-3779063-8205356?psc=1", img:"assets/image11.jpg" },
  { n:12, platform:"Amazon", name:"Callaway Golf Supersoft Golf Balls",
    price:"$24.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 6 名，评分 4.8/5，8,455 条评价",
    time:"采集日期 2026-12-04",
    point:"高尔夫超软球，飞行稳定、手感柔软，练习与下场都好用。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Callaway-Golf-Supersoft-Balls-White/dp/B0DHT5XZR1/ref=zg_bs_g_sporting-goods_d_sccl_6/147-3779063-8205356?psc=1", img:"assets/image12.jpg" },
  { n:13, platform:"Amazon", name:"Boxbollen® Boxing Reflex Ball - Celebrity-Endorsed Home Workout Game - App-Connected Punch Counter - Hand Eye Coordination Training Ball - Christmas Gift for Boxers, All Ages - Stocking Stuffer",
    price:"$29.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 7 名，评分 4.0/5，12,664 条评价",
    time:"采集日期 2026-12-04",
    point:"明星同款拳击反应球，App 计数练反应与协调，在家就能练，全家都能玩。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Boxbollen%C2%AE-Boxing-Reflex-Ball-Celebrity-Endorsed/dp/B0BZ8MB4KM/ref=zg_bs_g_sporting-goods_d_sccl_7/147-3779063-8205356?psc=1", img:"assets/image13.jpg" },
  { n:14, platform:"Amazon", name:"NBA 2K27 - PlayStation 5",
    price:"$29.97", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 8 名，评分 4.8/5，253 条评价",
    time:"采集日期 2026-12-04",
    point:"PS5 篮球大作，画面与手感再升级，球迷与玩家必入。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/NBA-2K27-PlayStation-5/dp/B0H9Z71PJK/ref=zg_bs_g_sporting-goods_d_sccl_8/147-3779063-8205356?psc=1", img:"assets/image14.jpg" },
  { n:15, platform:"阿里国际站", name:"Pet Air Purifier for Home with HEPA Carbon Filter, Remove TVOC Gas, 6 Speeds, 150m3/h CADR",
    price:"$36.00", priceNote:"1–49 件；≥50 件 $30.00",
    sales:"1 件起订；产品评价 0 条、已售数页面未显示；供应商宁波 Best-Home，19 年、Verified 供应商，店铺评分 5.0/5（75 条评论），准时发货率 84.6%，响应 ≤4 小时",
    time:"采集日期 2026-12-04",
    point:"1 件起订的家用宠物空气净化器，HEPA＋碳滤、6 档风速。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.alibaba.com/product-detail/Pet-Air-Purifier-for-Home-with_1601845183341.html", img:"assets/image15.jpg" }
];
