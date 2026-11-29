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
   当前内容：2026-11-29 正刊
   ============================================================ */

var DATA_DATE = "2026-11-29";
var EDITION = "正刊";
// 面板顶栏日期、统计、下载链接都从上面两个变量读，不写死在 index.html。

var PRODUCTS = [
  { n:1, platform:"Facebook", name:"TheraPexa™ Neck & Shoulder Massager V2 无线颈肩按摩器",
    price:"$119.99", priceNote:"原价 $269.99，黑五 55% OFF，落地页实测",
    sales:"投放时长 4 天（2026-11-25 至 2026-11-29），Trustpilot 评分 4.5/5（Excellent），页面称 100,000+ Necks Saved，FDA Cleared 二类医疗器械",
    time:"数据时间段 2026-11-25 至 2026-11-29；采集日期 2026-11-29",
    point:"无线指压加热门敷深层按摩，FDA 二类认证，黑五 5.5 折居家缓解颈肩痛。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.trytherapexa.com/products/therapexa-neck-and-shoulder-massager-v2", img:"assets/image1.jpg" },
  { n:2, platform:"Facebook", name:"Vera's Copper Root 纯铜手镯",
    price:"$44.99", priceNote:"原价 $229.99，落地页实测",
    sales:"投放时长 22 天（2026-11-07 至 2026-11-29），评分 4.9/5，10,000+ customers，页面称 WORN BY 12,000+ WOMEN、92% 已售，该系列 BESTSELLER 首位",
    time:"数据时间段 2026-11-07 至 2026-11-29；采集日期 2026-11-29",
    point:"99.9% 纯铜手工手镯、可调尺寸，圣诞送礼、30 天保证。",
    verdict:"可以观望", vcls:"watch",
    url:"https://veras-copper.com/collections/limited-sale", img:"assets/image2.jpg" },
  { n:3, platform:"阿里国际站", name:"Darius 无线指压颈肩按摩器（带加热，2000mAh）",
    price:"$15.00/件（1–999 件；≥1000 件 $9.80/件），起订量 1 件", priceNote:"",
    sales:"已售 7,089 件，#4 爆款商品（CB 认证颈肩按摩器），供应商第 17 名肩颈部按摩仪畅销供应商；店铺评分 5.0（46 条），准时发货率 90.5%，6 年实力工厂；供应商 Xiamen Darius Intelligent Technology Co., Ltd.",
    time:"数据时间段 2026-11-29；采集日期 2026-11-29",
    point:"无线指压加加热、2000mAh 电池，起订 1 件，已售 7,089 件的爆款颈肩按摩器。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.alibaba.com/product-detail/Darius-Factory-Wireless-Shiatsu-Neck-Shoulder_1601562090810.html", img:"assets/image3.jpg" },
  { n:4, platform:"TikTok", name:"Shark PowerPro Flex Reveal Plus Cordless Vacuum",
    price:"$379.99", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $181,640，环比 +553%，7 日卖出 约 478 件，174 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-11-19 至 2026-11-25；采集日期 2026-11-29",
    point:"自清洁 PowerFins 刷头防缠发，FloorDetect 自动调速、Dirt-Reveal 蓝光显尘，可变手持吸尘，续航约 40 分钟。",
    verdict:"值得跟进", vcls:"follow",
    url:"https://shop.tiktok.com/us/pdp/shark-powerpro-cordless-vacuum-iz383h-lightweight-design/1732776966801822384", img:"assets/image4.jpg" },
  { n:5, platform:"TikTok", name:"Shark Steam Pickup 3-in-1 Steam Mop",
    price:"$229.99", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $140,750，环比 +503%，7 日卖出 约 612 件，201 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-11-19 至 2026-11-25；采集日期 2026-11-29",
    point:"吸尘、深层擦洗、蒸汽杀菌三合一，无需预扫，99.9% 除菌，三档蒸汽，干湿垃圾分仓。",
    verdict:"值得跟进", vcls:"follow",
    url:"https://shop.tiktok.com/us/pdp/shark-steam-pickup-mop-scrubs-sanitizes-3-steam-modes-2-brushrolls/1731011893957137351", img:"assets/image5.jpg" },
  { n:6, platform:"TikTok", name:"Complete It by Point of View: full-spectrum skin prep regimen",
    price:"$211.14", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $177,150，环比 +499%，7 日卖出 约 839 件，214 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-11-19 至 2026-11-25；采集日期 2026-11-29",
    point:"7 件全套妆前护肤：眼部精华、面部安瓶、爽肤水、精华、面霜、妆前乳、唇部精华，补水提亮、妆容更服帖。",
    verdict:"值得跟进", vcls:"follow",
    url:"https://shop.tiktok.com/us/pdp/complete-skin-prep-regimen-set-hydrating-smoothing/1729488631036811012", img:"assets/image6.jpg" },
  { n:7, platform:"Amazon", name:"Apple iPad 11-inch: A16 chip, 11-inch Model, Liquid Retina Display, 128GB, Wi-Fi 6, 12MP Front/12MP Back Camera, Touch ID, All-Day Battery Life — Silver",
    price:"$379.00", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 4 名，评分 4.7/5，30,726 条评价",
    time:"采集日期 2026-11-29",
    point:"A16 芯片、11 英寸 Liquid Retina 显示屏、128GB、Wi-Fi 6、Touch ID，全天续航。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Apple-iPad-11-inch-Display-All-Day/dp/B0DZ77D5HL/ref=zg_bs_g_electronics_d_sccl_4/140-9050331-1923648?psc=1", img:"assets/image7.jpg" },
  { n:8, platform:"Amazon", name:"Apple Watch SE 3 GPS 40mm Smartwatch | Starlight Aluminum Case, Sand Sport Band - S/M. Fitness + Sleep + Cycle Tracking, Heart Rate, Vitals, Safety",
    price:"$179.00", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 6 名，评分 4.7/5，5,166 条评价",
    time:"采集日期 2026-11-29",
    point:"健身、睡眠、周期追踪，心率与生命体征监测，安全功能，星光铝壳。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Apple-Watch-Smartwatch-Starlight-Aluminum/dp/B0HJ9ZNRKT/ref=zg_bs_g_electronics_d_sccl_6/140-9050331-1923648?psc=1", img:"assets/image8.jpg" }
];
