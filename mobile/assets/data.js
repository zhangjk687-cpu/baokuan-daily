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
    url:"https://www.alibaba.com/product-detail/Darius-Factory-Wireless-Shiatsu-Neck-Shoulder_1601562090810.html", img:"assets/image3.jpg" }
];
