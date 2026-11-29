/* ============================================================
 * 爆款信号器 · 数据层（爬虫喂数据口）
 * ------------------------------------------------------------
 * 本文件是面板唯一的数据来源：爬虫每天从 7 个源
 * （Facebook 3 / TikTok 3 / Instagram 2 / Reddit 2 / X 2 /
 *  Amazon 2 / 阿里国际站 1，共 15 款）抓取后，覆盖本文件即可，
 * 面板（index.html）只负责渲染，不写死任何一款数据。
 * 字段：photo 照片 / price 价格 / priceNote 价格备注 /
 *       platform 平台 / salesData 销售数据 / time 时间 /
 *       sellingPoint 卖点 / verdict 爆款判断 / sourceUrl 查看原品链接
 * 当前内容：2026-11-29 正刊
 * ============================================================ */
window.SIGNAL_DATA = {
  date: "2026-11-29",
  edition: "正刊",
  products: [
{id:1, photo:"assets/image1.jpg", name:"TheraPexa™ Neck & Shoulder Massager V2 无线颈肩按摩器", platform:"Facebook",
 price:"$119.99", priceNote:"原价 $269.99，黑五 55% OFF，落地页实测",
 salesData:"投放时长 4 天（2026-11-25 至 2026-11-29），Trustpilot 评分 4.5/5（Excellent），页面称 100,000+ Necks Saved，FDA Cleared 二类医疗器械",
 time:"数据时间段 2026-11-25 至 2026-11-29；采集日期 2026-11-29",
 sellingPoint:"无线指压加热门敷深层按摩，FDA 二类认证，黑五 5.5 折居家缓解颈肩痛。",
 verdict:"可以观望", verdictClass:"watch",
 sourceUrl:"https://www.trytherapexa.com/products/therapexa-neck-and-shoulder-massager-v2"},
{id:2, photo:"assets/image2.jpg", name:"Vera's Copper Root 纯铜手镯", platform:"Facebook",
 price:"$44.99", priceNote:"原价 $229.99，落地页实测",
 salesData:"投放时长 22 天（2026-11-07 至 2026-11-29），评分 4.9/5，10,000+ customers，页面称 WORN BY 12,000+ WOMEN、92% 已售，该系列 BESTSELLER 首位",
 time:"数据时间段 2026-11-07 至 2026-11-29；采集日期 2026-11-29",
 sellingPoint:"99.9% 纯铜手工手镯、可调尺寸，圣诞送礼、30 天保证。",
 verdict:"可以观望", verdictClass:"watch",
 sourceUrl:"https://veras-copper.com/collections/limited-sale"},
{id:3, photo:"assets/image3.jpg", name:"Darius 无线指压颈肩按摩器（带加热，2000mAh）", platform:"阿里国际站",
 price:"$15.00/件（1–999 件；≥1000 件 $9.80/件），起订量 1 件", priceNote:"",
 salesData:"已售 7,089 件，#4 爆款商品（CB 认证颈肩按摩器），供应商第 17 名肩颈部按摩仪畅销供应商；店铺评分 5.0（46 条），准时发货率 90.5%，6 年实力工厂；供应商 Xiamen Darius Intelligent Technology Co., Ltd.",
 time:"数据时间段 2026-11-29；采集日期 2026-11-29",
 sellingPoint:"无线指压加加热、2000mAh 电池，起订 1 件，已售 7,089 件的爆款颈肩按摩器。",
 verdict:"可以观望", verdictClass:"watch",
 sourceUrl:"https://www.alibaba.com/product-detail/Darius-Factory-Wireless-Shiatsu-Neck-Shoulder_1601562090810.html"},
{id:4, photo:"assets/image4.jpg", name:"Shark PowerPro Flex Reveal Plus Cordless Vacuum", platform:"TikTok",
 price:"$379.99", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
 salesData:"近7日营收 $181,640，环比 +553%，7 日卖出 约 478 件，174 位达人带货（TokConnect 估算，非平台官方）",
 time:"数据时间段 2026-11-19 至 2026-11-25；采集日期 2026-11-29",
 sellingPoint:"自清洁 PowerFins 刷头防缠发，FloorDetect 自动调速、Dirt-Reveal 蓝光显尘，可变手持吸尘，续航约 40 分钟。",
 verdict:"值得跟进", verdictClass:"go",
 sourceUrl:"https://shop.tiktok.com/us/pdp/shark-powerpro-cordless-vacuum-iz383h-lightweight-design/1732776966801822384"},
{id:5, photo:"assets/image5.jpg", name:"Shark Steam Pickup 3-in-1 Steam Mop", platform:"TikTok",
 price:"$229.99", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
 salesData:"近7日营收 $140,750，环比 +503%，7 日卖出 约 612 件，201 位达人带货（TokConnect 估算，非平台官方）",
 time:"数据时间段 2026-11-19 至 2026-11-25；采集日期 2026-11-29",
 sellingPoint:"吸尘、深层擦洗、蒸汽杀菌三合一，无需预扫，99.9% 除菌，三档蒸汽，干湿垃圾分仓。",
 verdict:"值得跟进", verdictClass:"go",
 sourceUrl:"https://shop.tiktok.com/us/pdp/shark-steam-pickup-mop-scrubs-sanitizes-3-steam-modes-2-brushrolls/1731011893957137351"},
{id:6, photo:"assets/image6.jpg", name:"Complete It by Point of View: full-spectrum skin prep regimen", platform:"TikTok",
 price:"$211.14", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
 salesData:"近7日营收 $177,150，环比 +499%，7 日卖出 约 839 件，214 位达人带货（TokConnect 估算，非平台官方）",
 time:"数据时间段 2026-11-19 至 2026-11-25；采集日期 2026-11-29",
 sellingPoint:"7 件全套妆前护肤：眼部精华、面部安瓶、爽肤水、精华、面霜、妆前乳、唇部精华，补水提亮、妆容更服帖。",
 verdict:"值得跟进", verdictClass:"go",
 sourceUrl:"https://shop.tiktok.com/us/pdp/complete-skin-prep-regimen-set-hydrating-smoothing/1729488631036811012"},
{id:7, photo:"assets/image7.jpg", name:"Apple iPad 11-inch: A16 chip, 11-inch Model, Liquid Retina Display, 128GB, Wi-Fi 6, 12MP Front/12MP Back Camera, Touch ID, All-Day Battery Life — Silver", platform:"Amazon",
 price:"$379.00", priceNote:"apiguru Best Sellers 接口，USD",
 salesData:"Best Sellers 第 4 名，评分 4.7/5，30,726 条评价",
 time:"采集日期 2026-11-29",
 sellingPoint:"A16 芯片、11 英寸 Liquid Retina 显示屏、128GB、Wi-Fi 6、Touch ID，全天续航。",
 verdict:"可以观望", verdictClass:"watch",
 sourceUrl:"https://www.amazon.com/Apple-iPad-11-inch-Display-All-Day/dp/B0DZ77D5HL/ref=zg_bs_g_electronics_d_sccl_4/140-9050331-1923648?psc=1"},
{id:8, photo:"assets/image8.jpg", name:"Apple Watch SE 3 GPS 40mm Smartwatch | Starlight Aluminum Case, Sand Sport Band - S/M. Fitness + Sleep + Cycle Tracking, Heart Rate, Vitals, Safety", platform:"Amazon",
 price:"$179.00", priceNote:"apiguru Best Sellers 接口，USD",
 salesData:"Best Sellers 第 6 名，评分 4.7/5，5,166 条评价",
 time:"采集日期 2026-11-29",
 sellingPoint:"健身、睡眠、周期追踪，心率与生命体征监测，安全功能，星光铝壳。",
 verdict:"可以观望", verdictClass:"watch",
 sourceUrl:"https://www.amazon.com/Apple-Watch-Smartwatch-Starlight-Aluminum/dp/B0HJ9ZNRKT/ref=zg_bs_g_electronics_d_sccl_6/140-9050331-1923648?psc=1"}
  ]
};
