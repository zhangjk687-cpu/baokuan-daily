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
   当前内容：2026-12-15 正刊
   ============================================================ */

var DATA_DATE = "2026-12-15";
var EDITION = "正刊";
// 面板顶栏日期、统计、下载链接都从上面两个变量读，不写死在 index.html。

var PRODUCTS = [
  { n:1, platform:"Facebook", name:"TerraShell Emergency Thermal Bivy",
    price:"From $13.95 each，原价 $49，最高 72% off，优惠至 12 月 17 日", priceNote:"Facebook 广告资料库落地页实测，USD",
    sales:"该广告共 5 条在投；落地页展示 3 条 verified 5 星评价（helpful 数 24/18/31），评价总数页面未显示",
    time:"采集 2026-12-15",
    point:"轻量应急保温睡袋，车里户外遇冷时快速锁温保命",
    verdict:"可以观望", vcls:"watch",
    url:"https://tryterrashell.com/pp", img:"assets/image1.jpg" },
  { n:2, platform:"Facebook", name:"SentryOne Car Escape Tool",
    price:"$89.99／6 件", priceNote:"每件 $15），Buy 3 Get 3 Free（Facebook 广告资料库落地页实测，USD",
    sales:"1,000+ reviews，10,000+ families protected，5 星（落地页实测）",
    time:"采集 2026-12-15",
    point:"一把破窗、割安全带、带手电的车载逃生工具，关键时刻能救命",
    verdict:"可以观望", vcls:"watch",
    url:"https://suppuro.com/pages/listicle-1-sentryone", img:"assets/image2.jpg" },
  { n:3, platform:"Facebook", name:"AeroVac V-15 Pro",
    price:"$109.00 单只装，现价；原价 $238.00", priceNote:"Facebook 广告资料库落地页实测，USD",
    sales:"商品页 4.8 分（369 条评价）；Trustpilot Excellent，17,000+ Reviews；250,000+ happy customers；97% satisfaction",
    time:"采集 2026-12-15",
    point:"仅 562 克的便携车载吸尘器，最高 16,000Pa 吸力，车缝、键盘、宠物毛一吸即净",
    verdict:"可以观望", vcls:"watch",
    url:"https://getaerovac.com/products/v-15pro", img:"assets/image3.jpg" },
  { n:4, platform:"Facebook", name:"Golf Putting Projector",
    price:"GBP £22.99，现价；原价 GBP £44.99，省 £22.00；买 2 件省 20%，买 3 件省 30%，包邮", priceNote:"Facebook 广告资料库落地页实测",
    sales:"mini projector 搜索约 810 条结果；商品页评价数页面未显示；卖家称续航最长 168 小时",
    time:"采集 2026-12-15",
    point:"一键投出 4 种室内推杆游戏，客厅秒变发光果岭，高尔夫爱好者的雨天神器",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.lupineik.com/products/golf-projector", img:"assets/image4.jpg" },
  { n:5, platform:"Facebook", name:"Milwaukee Women's Medium M12 12-Volt Lithium-Ion Cordless Axis Gray Heated Vest Kit F300G-21M",
    price:"$169.97，现价；原价 $199.97，省 $30", priceNote:"15% off）（Home Depot 落地页实测，USD",
    sales:"4.5 星（832 条评价），27 条问答；有货，53 件可售，次日送达，免费配送；低档续航 8 小时、中档 4 小时、高档 2 小时",
    time:"采集 2026-12-15",
    point:"M12 电池供电的加热马甲，HEXON 恒温技术，寒冬户外干活也能一直暖和",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.homedepot.com/p/Milwaukee-Women-s-Medium-M12-12-Volt-Lithium-Ion-Cordless-Axis-Gray-Heated-Vest-Kit-with-1-2-0-Ah-Battery-and-Charger-F300G-21M/330048890", img:"assets/image5.jpg" },
  { n:6, platform:"TikTok", name:"History Channel 2-in-1 Trivia Card Game for Adults & Family",
    price:"$32.99", priceNote:"TikTok Shop 商品页实测，USD；TokConnect 榜单价 $21.15 未在商品页找到",
    sales:"近7日营收 $68,570，环比 +386%，7 日卖出 约 3.2 千件，24 位达人带货（TokConnect 估算，非平台官方）；TikTok Shop 商品页实测：4.8 分（329 条评价），13.4K sold；店铺 Dyce Games 4.7 分，94.5K sold",
    time:"数据时间段 2026-12-01 至 2026-12-07；采集日期 2026-12-15",
    point:"两款经典历史知识问答合一，600 道趣味冷知识，全家聚会、送礼都好玩",
    verdict:"值得跟进", vcls:"follow",
    url:"https://shop.tiktok.com/us/pdp/trivia-card-game-bundle-from-the-history-channel-600-fun-facts-for-ages-14/1730755391804576750", img:"assets/image6.jpg" },
  { n:7, platform:"TikTok", name:"JOYHIS Foldable Electric Scooter 350W 19 mph",
    price:"$181.87，现价；原价 $389.97，-53%", priceNote:"TikTok Shop 商品页实测，USD；TokConnect 榜单价 $122.72 未在商品页找到",
    sales:"近7日营收 $131,190，环比 +178%，7 日卖出 约 1.1 千件，277 位达人带货（TokConnect 估算，非平台官方）；TikTok Shop 商品页实测：4.6 分（5,541 条评价），27.1K sold",
    time:"数据时间段 2026-12-01 至 2026-12-07；采集日期 2026-12-15",
    point:"350W 折叠电动滑板车，时速 19 英里、续航 25 英里，通勤代步、折叠上车都方便",
    verdict:"可以观望", vcls:"watch",
    url:"https://shop.tiktok.com/us/pdp/electric-scooter-16-mph-speed-350w-motor-oled-display/1731256049433940608", img:"assets/image7.jpg" },
  { n:8, platform:"TikTok", name:"UNDERBRUSH Remineralizing Chewing Gum Oral Care, Mastic Mint by Nathan & Sons",
    price:"$58.49，4-pack", priceNote:"TikTok Shop 商品页实测，USD；TokConnect 榜单价 $34.94 未在商品页找到",
    sales:"近7日营收 $122,200，环比 +121%，7 日卖出 约 3.5 千件，271 位达人带货（TokConnect 估算，非平台官方）；TikTok Shop 商品页实测：4.2 分（25.7K 条评价），554.8K sold；店铺 Nathan & Sons 4.5 分，1.6M sold",
    time:"数据时间段 2026-12-01 至 2026-12-07；采集日期 2026-12-15",
    point:"含羟基磷灰石的再矿化口香糖，嚼一嚼就能护牙亮白，口腔护理新方式",
    verdict:"可以观望", vcls:"watch",
    url:"https://shop.tiktok.com/us/pdp/underbrush-gum-by-nathan-sons-remineralizing-care-4-packs/1729404876674077452", img:"assets/image8.jpg" },
  { n:9, platform:"Instagram", name:"Insta360 Luna Pro",
    price:"$499.99，现价；原价 $599.99，省 $100", priceNote:"Instagram 店铺实测，USD",
    sales:"4.7/5，106 条评价（Luna Series 商品页）；Reel 数据 6,581 likes、35 comments、139 reposts、1,280 shares",
    time:"采集 2026-12-15",
    point:"口袋大小的 8K 云台相机，1 英寸大底加 AI 追踪，随手拍就是电影感大片",
    verdict:"可以观望", vcls:"watch",
    url:"https://store.insta360.com/product/luna-series?c=6767&from=homepage", img:"assets/image9.jpg" },
  { n:10, platform:"Instagram", name:"CUKTECH 30 Charging Station",
    price:"页面未显示", priceNote:"",
    sales:"帖子 7,788 likes、63 comments（Instagram 实测）",
    time:"采集 2026-12-15",
    point:"300W 六口充电站，双 140W 快充，一台搞定笔记本、手机、平板同时满血",
    verdict:"先别碰", vcls:"avoid",
    url:"https://cuktech.com/products/cuktech-30-charging-station", img:"assets/image10.jpg" },
  { n:11, platform:"Instagram", name:"OCHO NEGRO（AP x Swatch Royal Pop Pocket Watch）",
    price:"$1,200.00；买 2 件 $2,160", priceNote:"省 $240），买 3 件 $3,060（省 $540），买 4 件 $3,840（省 $960）（Instagram 店铺实测，USD",
    sales:"Reel 数据：1,952 likes、22 comments、35 reposts、624 shares；商品页标注 HIGH DEMAND、圣诞前可能售罄，评价数页面未显示",
    time:"采集 2026-12-15",
    point:"皇家橡树风格八角表圈怀表，生物陶瓷表壳加蓝宝石镜面，收藏级联名款",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.perfectpopcase.com/products/ap-x-swatch-royal-pop-ocho-negro", img:"assets/image11.jpg" },
  { n:12, platform:"Instagram", name:"Meta Glasses Adventurer",
    price:"$254.15，现价；原价 $299，Holiday offer；或 $21.18/月，0% APR", priceNote:"meta.com 店铺实测，USD",
    sales:"Reel 数据：26K likes、609 comments、700 reposts、6,077 shares，带 #tiktokshopcreatorpicks 标签；商品页为 Oprah's Favorite Things 2026，今日下单圣诞前到货，预计 12 月 16 日送达；评价数页面未显示",
    time:"采集 2026-12-15",
    point:"新一代 Gen 3 技术的 AI 眼镜，戴上就能拍照、听歌、问 Meta AI，科技感拉满的圣诞礼物",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.meta.com/ai-glasses/meta-glasses/adventurer/", img:"assets/image12.jpg" },
  { n:13, platform:"Reddit", name:"Speed Queen FF7 Front Load Washer FF7011WN",
    price:"页面未显示", priceNote:"",
    sales:"r/BuyItForLife Top／This Week 第 1 名，4.5K upvotes、664 comments；5-Year Warranty",
    time:"采集 2026-12-15",
    point:"商用级耐用洗衣机，5 年质保，号称能用 25 年，买一次用半辈子",
    verdict:"先别碰", vcls:"avoid",
    url:"https://speedqueen.com/products/front-load-washers/ff7011wn/", img:"assets/image13.jpg" },
  { n:14, platform:"Reddit", name:"American Giant Women's Classic Full Zip",
    price:"$158", priceNote:"Black XS 款；搜索页区间 $108-$158，官网实测，USD",
    sales:"4.5/5，713 条评价；r/BuyItForLife Top／This Week 第 2 名，2.6K votes、474 comments",
    time:"采集 2026-12-15",
    point:"美国制造的重磅纯棉连帽衫，越穿越软，耐穿十年不过时",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.american-giant.com/products/womens-classic-full-zip", img:"assets/image14.jpg" },
  { n:15, platform:"Amazon", name:"Amazon Kids Tablet 8 (newest model), Ages 6-12, Includes books, apps and videos for STEM and hobbies; add popular school apps to support homework; with Aquatic slim hard case",
    price:"$129.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 50 名，评分 4.1/5，89 条评价",
    time:"采集日期 2026-12-15",
    point:"8 英寸高清屏加家长管控加防摔保护壳，2 年无忧保障，6–12 岁孩子安心用的第一台平板。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Amazon-hobbies-popular-support-homework/dp/B0FLB3D1M9", img:"assets/image15.jpg" }
];
