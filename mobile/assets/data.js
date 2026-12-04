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
   当前内容：2026-12-05 正刊
   ============================================================ */

var DATA_DATE = "2026-12-05";
var EDITION = "正刊";
// 面板顶栏日期、统计、下载链接都从上面两个变量读，不写死在 index.html。

var PRODUCTS = [
  { n:1, platform:"Facebook", name:"TheraPexa™ Neck & Shoulder Massager V2",
    price:"$119.99", priceNote:"原价 $269.99，省 56%",
    sales:"评分 4.95/5，2,038 条评价；页面宣称 100,000+ Necks Saved、15,000+ 满意客户（两处数字不一致）",
    time:"采集日期 2026-12-05",
    point:"无绳颈肩按摩仪，热敷加深层揉捏，黑五 55% OFF，送礼自用都适合。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.trytherapexa.com/products/therapexa-neck-and-shoulder-massager-v2", img:"assets/image1.jpg" },
  { n:2, platform:"Facebook", name:"Uproot Clean Pet Hair Remover",
    price:"$99.96", priceNote:"结账页 4 期 × $24.99 合计；原价分期 $52.06/期",
    sales:"评分 4.8/5，26,462 条评价（结账页）；落地页称 100,000+ 宠物主人",
    time:"采集日期 2026-12-05",
    point:"不用粘纸、不用电池的可重复使用宠物除毛神器，一刮即净，养宠家庭刚需。",
    verdict:"可以观望", vcls:"watch",
    url:"https://cc.uprootclean.com/main/phr", img:"assets/image2.jpg" },
  { n:3, platform:"TikTok", name:"Noely Faja Mega Booty Invisible",
    price:"$89.99", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $192,940，环比 +584%，7 日卖出 约 2.1 千件，115 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-11-23 至 2026-11-29；采集日期 2026-12-05",
    point:"哥伦比亚塑身衣，无痕提臀收腹，隐形设计日常穿搭不露痕，TikTok 达人带货爆款。",
    verdict:"值得跟进", vcls:"follow",
    url:"https://shop.tiktok.com/us/pdp/faja-remodeladora-bra-shapewear-by-noely-fajas-colombianas-comfort-compression/1730408481198871023", img:"assets/image3.jpg" },
  { n:4, platform:"TikTok", name:"Non-Stick Ceramic Cookware Set",
    price:"$328.00", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $163,670，环比 +550%，7 日卖出 约 499 件，335 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-11-23 至 2026-11-29；采集日期 2026-12-05",
    point:"陶瓷不粘涂层锅具套装，健康少油、易清洗，一套配齐厨房刚需，圣诞换新厨房正当时。",
    verdict:"值得跟进", vcls:"follow",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image4.jpg" },
  { n:5, platform:"TikTok", name:"gold stainless steel tableware set, 40-piece",
    price:"$275.57", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $238,370，环比 +546%，7 日卖出 约 865 件，1 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-11-23 至 2026-11-29；采集日期 2026-12-05",
    point:"40 件金色不锈钢餐具套装，轻奢质感，家宴、节日餐桌直接上档次，送礼自用都体面。",
    verdict:"值得跟进", vcls:"follow",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image5.jpg" },
  { n:6, platform:"TikTok", name:"Monster AC530 Open-Ear Mic Headset",
    price:"$38.99", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $640,450，环比 +508%，7 日卖出 约 16.4 千件，243 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-11-23 至 2026-11-29；采集日期 2026-12-05",
    point:"开放式耳机带麦克风，运动通话两不误，7 日卖出 1.6 万件，TikTok 耳机类新爆款。",
    verdict:"值得跟进", vcls:"follow",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image6.jpg" },
  { n:7, platform:"TikTok", name:"Nello Superbalance Support Drink Mix, 30 Serving",
    price:"$43.95", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $152,110，环比 +472%，7 日卖出 约 3.5 千件，91 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-11-23 至 2026-11-29；采集日期 2026-12-05",
    point:"电解质平衡饮品粉，运动补水、日常提神，30 份装，健康赛道的新晋爆款。",
    verdict:"值得跟进", vcls:"follow",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image7.jpg" },
  { n:8, platform:"Instagram", name:"Insta360 Luna Ultra",
    price:"$769.99", priceNote:"标准套装",
    sales:"评分 4.7/5，106 条评价",
    time:"采集日期 2026-12-05",
    point:"8K 口袋云台相机，1 英寸大底加 AI 追踪，Vlog 神器。",
    verdict:"可以观望", vcls:"watch",
    url:"https://store.insta360.com/product/luna-series", img:"assets/image8.jpg" },
  { n:9, platform:"Instagram", name:"Insta360 X6",
    price:"$629.99", priceNote:"原价 $699.99，黑五立省 $80",
    sales:"评分 4.4/5，351 条全球评价",
    time:"采集日期 2026-12-05",
    point:"旗舰 8K 360° 相机，纯视频模式夜景大升级，黑五立省 $80。",
    verdict:"可以观望", vcls:"watch",
    url:"https://store.insta360.com/product/x6", img:"assets/image9.jpg" },
  { n:10, platform:"Reddit", name:"LEGO All-in-One Activator (with SMART Brick) 72118",
    price:"$39.99", priceNote:"",
    sales:"预售，2027-01-01 发货；81 颗粒，6 岁+；评分、评价数页面未显示（新品）",
    time:"采集日期 2026-12-05",
    point:"乐高首款会发声发光的智能砖套装，81 颗粒可编程互动，圣诞新品。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.lego.com/en-us/product/smart-play-all-in-one-activator-72118", img:"assets/image10.jpg" },
  { n:11, platform:"Reddit", name:"FUJIFILM X-T6（机身）",
    price:"$2,099.95", priceNote:"机身官方价；B&H/Amazon 预售，2026-12-17 前后发货",
    sales:"预售，2026-12-02 发布；40.2MP、机身防抖最高 8.5 档、4K 60p；评分、评价数页面未显示（新品）",
    time:"采集日期 2026-12-05",
    point:"4020 万像素中端无反，机身防抖 8.5 档，复古操控加 4K 60p。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.fujifilm-x.com/en-us/products/cameras/x-t6/", img:"assets/image11.jpg" },
  { n:12, platform:"Amazon", name:"JBL Tune 530BT (2026) – Wireless On-Ear Bluetooth Headphones (Black) | JBL Pure Bass Sound, Up to 76H Battery Life (19H More Than Previous Gen), Lightweight, 2 Beamforming Mics for Clear Calls",
    price:"$29.95", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 16 名，评分 4.4/5，450 条评价",
    time:"采集日期 2026-12-05",
    point:"JBL 无线头戴耳机，76 小时超长续航，Pure Bass 音质清晰有力，轻量佩戴、通话清晰。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Best-Sellers/zgbs/electronics", img:"assets/image12.jpg" },
  { n:13, platform:"Amazon", name:"JBL Go 5 - Ultra-portable IP68 waterproof & drop-proof speaker (Black) | JBL legendary sound & ambient edge lighting, Up to 10Hrs of Playtime, AirTouch instant stereo pairing or connect via Auracast",
    price:"$39.95", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 18 名，评分 4.7/5，1,770 条评价",
    time:"采集日期 2026-12-05",
    point:"便携防水小音箱，IP68 防水防摔，10 小时续航，户外、浴室随身带，音质超出个头。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Best-Sellers/zgbs/electronics", img:"assets/image13.jpg" },
  { n:14, platform:"Amazon", name:"BIODANCE Bio-Collagen Real Deep Mask for Hydrating & Plumping (4ea)",
    price:"$16.00", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 3 名，评分 4.5/5，53,695 条评价",
    time:"采集日期 2026-12-05",
    point:"胶原蛋白果冻面膜，补水紧致、提亮肤色，美妆圈常年爆款，百元内囤货首选。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Best-Sellers/zgbs/beauty", img:"assets/image14.jpg" },
  { n:15, platform:"阿里国际站", name:"2023 Santa Claus Christmas Gift Anomalous Wooden Puzzle（圣诞老人异形木质拼图）",
    price:"$20/件", priceNote:"5–199 件）；$15（200–999 件）；$8（1,000–9,999 件",
    sales:"已售 41,300 件；产品评价 0 条；店铺评分 4.8/5，供应商温州银创工艺 9 年实力工厂",
    time:"采集日期 2026-12-05",
    point:"圣诞老人异形木质拼图，24×42cm，可定制 Logo，已售 4.1 万件的圣诞礼品爆款。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.alibaba.com/product-detail/2023-Santa-Claus-Christmas-Gift-Anomalous_1600960344755.html", img:"assets/image15.jpg" }
];
