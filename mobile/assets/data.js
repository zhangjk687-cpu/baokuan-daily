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
   当前内容：2026-12-21 正刊
   ============================================================ */

var DATA_DATE = "2026-12-21";
var EDITION = "正刊";
// 面板顶栏日期、统计、下载链接都从上面两个变量读，不写死在 index.html。

var PRODUCTS = [
  { n:1, platform:"Facebook", name:"Luvane Cozy Heated Shawl",
    price:"$79", priceNote:"商品页实测价，原价 $129.99，USD",
    sales:"评分 4.8/5，4,746 条评价",
    time:"采集日期 2026-12-21",
    point:"带袖可穿式加热披肩，3 档调温加定时关机，法兰绒加羊羔绒，居家办公御寒",
    verdict:"可以观望", vcls:"watch",
    url:"https://luvaneco.com/products/heated-cozy-shawl", img:"assets/image1.jpg" },
  { n:2, platform:"TikTok", name:"Glazed Donut Brightening Oil",
    price:"$18.15", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $50,260，环比 +646%，7 日卖出 约 2.8 千件，247 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-12 至 2026-12-18；采集日期 2026-12-21",
    point:"亮肤身体油，含烟酰胺、维生素 E 与玻尿酸，剃须后涂抹提亮保湿，皮肤透亮水光，TikTok 美妆类涨幅第一",
    verdict:"值得跟进", vcls:"follow",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image2.jpg" },
  { n:3, platform:"TikTok", name:"OWLZOOM Motion Gaming Console for TV",
    price:"$90.99", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $69,060，环比 +509%，7 日卖出 约 759 件，284 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-12 至 2026-12-18；采集日期 2026-12-21",
    point:"电视体感游戏机，内置 20 款游戏，不用手柄，摄像头捕捉肢体动作，双人互动，孩子边玩边运动，圣诞家庭礼物热门",
    verdict:"值得跟进", vcls:"follow",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image3.jpg" },
  { n:4, platform:"TikTok", name:"FunnyPanda 1TB USB 3.0 Portable Flash Drive, 60g",
    price:"$30.47", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $123,580，环比 +490%，7 日卖出 约 4.1 千件，605 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-12 至 2026-12-18；采集日期 2026-12-21",
    point:"1TB 大容量 U 盘，USB 3.0 高速传输，兼容 iOS、安卓、鸿蒙与 Windows，手机电脑都能扩容，60 克轻便随身带",
    verdict:"值得跟进", vcls:"follow",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image4.jpg" },
  { n:5, platform:"TikTok", name:"Kitsch Extra Wide Spa Headband",
    price:"$10.78", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $60,870，环比 +386%，7 日卖出 约 5.6 千件，109 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-12 至 2026-12-18；采集日期 2026-12-21",
    point:"加宽加厚绒面洗脸发带，柔软吸水，洗脸护肤时固定头发不勒头，TikTok 美妆个护爆款",
    verdict:"值得跟进", vcls:"follow",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image5.jpg" },
  { n:6, platform:"TikTok", name:"Pacsun Men's Blake Extreme Baggy Jeans Drawstring Light Indigo",
    price:"$17.75", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $228,090，环比 +310%，7 日卖出 约 12.8 千件，255 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-12 至 2026-12-18；采集日期 2026-12-21",
    point:"男士超宽松抽绳牛仔裤，浅蓝水洗，宽松垂坠，街头风穿搭，TikTok 男装涨幅前列",
    verdict:"值得跟进", vcls:"follow",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image6.jpg" },
  { n:7, platform:"TikTok", name:"SEESE Cordless Broadcast Spreader,21V Seed Spreade",
    price:"$60.95", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $62,110，环比 +298%，7 日卖出 约 1.0 千件，90 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-12 至 2026-12-18；采集日期 2026-12-21",
    point:"21V 无线手持撒播器，播种施肥一把搞定，轻便省力，庭院园艺好帮手",
    verdict:"值得跟进", vcls:"follow",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image7.jpg" },
  { n:8, platform:"TikTok", name:"Summervibes 2026 The Gift Every PS5 Gamer Needs PS5",
    price:"$24.66", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $105,230，环比 +227%，7 日卖出 约 4.3 千件，123 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-12 至 2026-12-18；采集日期 2026-12-21",
    point:"PS5 玩家礼物，手柄夏日落日棕榈贴膜，个性装扮手柄，送礼热门",
    verdict:"值得跟进", vcls:"follow",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image8.jpg" },
  { n:9, platform:"TikTok", name:"Jet Set Travel Large Signature Logo 3-in-1 Tote Bag",
    price:"$143.20", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $93,080，环比 +213%，7 日卖出 约 650 件，280 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-12 至 2026-12-18；采集日期 2026-12-21",
    point:"Michael Kors Jet Set 大号托特包，标志印花三合一设计，大容量通勤购物两用，TikTok 箱包涨幅前列",
    verdict:"值得跟进", vcls:"follow",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image9.jpg" },
  { n:10, platform:"TikTok", name:"Pacsun Women's Kaia Ultimate Low Rise Baggy Jeans Light",
    price:"$17.94", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $50,880，环比 +178%，7 日卖出 约 2.8 千件，479 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-12 至 2026-12-18；采集日期 2026-12-21",
    point:"女士低腰超宽松牛仔裤，浅蓝水洗，宽松垂坠，街头风穿搭，TikTok 女装涨幅前列",
    verdict:"可以观望", vcls:"watch",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image10.jpg" },
  { n:11, platform:"Amazon", name:"GODONLIF Candle Warmer Lamp with Timer, Birthday Gifts for Women Home Decor | 24h Cycle Timer Dimmable Wax Melt Warmer with 2 Bulbs, Home Living Room Decor Christmas Decorations Gifts for Women Mom Her",
    price:"$19.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 2 名，评分 4.6/5，13,227 条评价",
    time:"采集日期 2026-12-21",
    point:"香薰蜡烛暖灯，24 小时循环定时、可调光，无明火融蜡更安全，配 2 只灯泡，家居装饰与送礼两用",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/GODONLIF-Candle-Adjustable-Dimmable-Candles/dp/B0CTJGJL2T/ref=zg_bs_g_home-garden_d_sccl_2/141-2847981-5947214?psc=1", img:"assets/image11.jpg" },
  { n:12, platform:"Amazon", name:"Astercook Bamboo Cutting Boards for Kitchen | Reversible boards with wood storage stand, juice grooves and easy-grip handles for chopping and charcuterie.",
    price:"$24.98", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 10 名，评分 4.5/5，4,155 条评价",
    time:"采集日期 2026-12-21",
    point:"竹制菜板套装，可翻面使用，带木质收纳架、导汁槽与易握手柄，切菜摆盘两用，结实耐用",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Astercook-Deep-Carbonized-Reversible-Charcuterie-Easy-Grip/dp/B0FH6YL3XC/ref=zg_bs_g_home-garden_d_sccl_10/141-2847981-5947214?psc=1", img:"assets/image12.jpg" },
  { n:13, platform:"Amazon", name:"Body Restore Shower Steamers Aromatherapy, Self Care Gifts, Relief 15 Pack | Stocking Stuffers & Birthday Gifts for Women & Men, Spa Stress Relief & Relaxation, Eucalyptus Essential Oil Tablets",
    price:"$15.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 6 名，评分 4.4/5，23,397 条评价",
    time:"采集日期 2026-12-21",
    point:"淋浴香薰片 15 片装，尤加利精油，洗澡时遇水散香，舒缓解压，居家 SPA",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Relief-Aromatherapy-Christmas-Relaxation-Eucalyptus/dp/B08BC88KG1/ref=zg_bs_g_beauty_d_sccl_6/146-9172842-0696736?psc=1", img:"assets/image13.jpg" },
  { n:14, platform:"Amazon", name:"Burt's Bees Lip Balm, Stocking Stuffer, Beeswax, 4 Tubes, 0.15 Oz | Four Flavors, Lip Moisturizer with Beeswax, Tint-Free, Natural Origin Conditioning Treatment, Easy to Take Anywhere",
    price:"$10.48", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 7 名，评分 4.8/5，122,712 条评价",
    time:"采集日期 2026-12-21",
    point:"小蜜蜂润唇膏 4 支装，蜂蜡天然成分，4 种口味，滋润不油腻，圣诞袜子礼物热门",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Burts-Bees-Classic-Flavor-Tubes/dp/B01MRH7MR4/ref=zg_bs_g_beauty_d_sccl_7/146-9172842-0696736?psc=1", img:"assets/image14.jpg" },
  { n:15, platform:"阿里国际站", name:"Electric Heated Wrap Poncho Shawl Winter Office Wearable Heating Throw Blanket Comfortable Crystal Velvet Fabric",
    price:"US$18.89", priceNote:"商品页实测价，1–199 件档",
    sales:"已售 21 件；商品评分 5.0（3 条评价）；店铺评分 4.8/5（1,424 条）；供应商 Dongguan Jinlida Home Textile Co., Ltd.，2 年",
    time:"采集日期 2026-12-21",
    point:"插电加热的披肩式毛毯，办公室、居家披着取暖，水晶天鹅绒面料柔软保暖",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.alibaba.com/product-detail/Electric-Heated-Wrap-Poncho-Shawl-Winter_1601584310554.html", img:"assets/image15.jpg" }
];
