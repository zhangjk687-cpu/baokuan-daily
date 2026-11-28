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
 sourceUrl:"https://www.alibaba.com/product-detail/Darius-Factory-Wireless-Shiatsu-Neck-Shoulder_1601562090810.html"}
  ]
};
