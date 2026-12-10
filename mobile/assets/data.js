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
   当前内容：2026-12-11 正刊
   ============================================================ */

var DATA_DATE = "2026-12-11";
var EDITION = "正刊";
// 面板顶栏日期、统计、下载链接都从上面两个变量读，不写死在 index.html。

var PRODUCTS = [
  { n:1, platform:"Facebook", name:"VEVOR 8KW Diesel Heater（12V-24V 蓝牙柴油取暖器）",
    price:"$114.67", priceNote:"原价 $134.90，优惠至 12 月 31 日；VEVOR 官网",
    sales:"评分 4.0/5，173 条评价；已售数页面未显示",
    time:"数据时间段 2026-12-11；采集日期 2026-12-11",
    point:"8kW 大功率柴油取暖器，支持 12V–24V、蓝牙 App 与遥控，房车、户外、露营快速升温。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.vevor.com/diesel-heater-c_10321/vevor-diesel-air-heater-diesel-heater-8kw-12v-24v-bluetooth-app-remote-control-p_010918490318", img:"assets/image1.jpg" },
  { n:2, platform:"Facebook", name:"Jackery HomePower 1000 Plus V2 Solar Generator（Jackery 1000 Plus V2 太阳能发电机）",
    price:"$749.00", priceNote:"原价 $1,599，优惠至 2026-12-15；Jackery 官网",
    sales:"评分页面未显示总分（5 星 16 条、4 星 1 条、1 星 2 条），评价数 19；已售数页面未显示",
    time:"数据时间段 2026-12-11；采集日期 2026-12-11",
    point:"2,048Wh 大容量、2,000W 输出的太阳能发电机，1.7 小时充满，可为冰箱、空调等大功率电器供电，适合家庭应急与户外露营。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.jackery.com/products/jackery-solar-generator-homepower-1000-plus-v2", img:"assets/image2.jpg" },
  { n:3, platform:"Facebook", name:"Mr. Heater Portable Buddy Power Fan（Mr. Heater 便携 Buddy 风扇）",
    price:"$39.99", priceNote:"Scheels 官网",
    sales:"评分 4.5/5，19 条评价；已售数页面未显示",
    time:"数据时间段 2026-12-11；采集日期 2026-12-11",
    point:"专为 Buddy 系列取暖器设计的便携风扇，风量 145 CFM、约 500 小时续航，冷天可把暖空气送到帐篷角落。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.scheels.com/p/08930101162", img:"assets/image3.jpg" },
  { n:4, platform:"TikTok", name:"SEESE Cordless Leaf Blower",
    price:"$36.55", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $166,230，环比 +169%，7 日卖出 约 4.5 千件，356 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-01 至 2026-12-07；采集日期 2026-12-11",
    point:"21V 无绳涡轮吹叶机，变速扳机、无绳便携，可清落叶、草屑和灰尘，车道、庭院、汽车一机搞定。",
    verdict:"可以观望", vcls:"watch",
    url:"https://seese.com/products/seese-turbo-jet-leaf-blower-violent-fan-car-drying-after-wash-handheld-snow-blower-cordless-turbo-power-air-duster-good-choice-for-gifts-home-improve-garden-mainte-excellent-gift-for-christmas-and-new-year", img:"assets/image4.jpg" },
  { n:5, platform:"TikTok", name:"Case-Mate Jelly Cosmetic Bag",
    price:"$45.00", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $70,340，环比 +152%，7 日卖出 约 1.6 千件，199 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-01 至 2026-12-07；采集日期 2026-12-11",
    point:"防水透亮果冻质感化妆包，拉开即平铺、内容一目了然，旅行收纳不用翻找。",
    verdict:"可以观望", vcls:"watch",
    url:"https://case-mate.com/products/jelly-cosmetic-bag", img:"assets/image5.jpg" },
  { n:6, platform:"TikTok", name:"Parkside Flask, 3-Piece",
    price:"$106.69", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $199,400，环比 +137%，7 日卖出 约 1.9 千件，323 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-01 至 2026-12-07；采集日期 2026-12-11",
    point:"750ml 不锈钢酒壶配两个一体式酒杯，可装一整瓶红酒，野餐、公园、露营便携。",
    verdict:"可以观望", vcls:"watch",
    url:"https://wildbounds.com/collections/camping-kit/products/parkside-flask-750-rose", img:"assets/image6.jpg" },
  { n:7, platform:"Instagram", name:"Insta360 X6 旗舰 8K 360° 相机",
    price:"$629.99", priceNote:"原价 $699.99，立减 $70；Insta360 官方商店",
    sales:"评分、评价数、已售数页面未显示",
    time:"数据时间段 2026-12-11；采集日期 2026-12-11",
    point:"旗舰 8K 360° 相机，1 英寸大底双镜头、可更换镜头保护镜，拍视频、旅行与运动创作一机搞定。",
    verdict:"可以观望", vcls:"watch",
    url:"https://store.insta360.com/product/x6", img:"assets/image7.jpg" },
  { n:8, platform:"Instagram", name:"Insta360 Luna Ultra（8K 紧凑口袋云台相机）",
    price:"$769.99", priceNote:"标准套装；Insta360 官方商店 Luna Series 商品页；系列起售价 $499.99",
    sales:"评分 4.7/5，106 条评价；已售数页面未显示；2 天内发货",
    time:"数据时间段 2026-12-11；采集日期 2026-12-11",
    point:"徕卡联合设计的 8K 紧凑口袋云台相机，1 英寸大底、双摄系统，口袋大小却能拍出电影感画面。",
    verdict:"可以观望", vcls:"watch",
    url:"https://store.insta360.com/product/luna-series", img:"assets/image8.jpg" },
  { n:9, platform:"Reddit", name:"Solovair Gaucho Crazy Horse 8 Eye Derby Boot（Gaucho 疯马皮 8 眼德比靴）",
    price:"£179.00", priceNote:"NPS Solovair 官网",
    sales:"评分页面显示五星图标、未显示数字均分，评价数 24；已售数页面未显示；在售（多尺码有货）",
    time:"数据时间段 2026-12-10–2026-12-11；采集日期 2026-12-11",
    point:"英国手工制造的疯马皮 8 眼德比靴，固特异沿条工艺、气垫鞋底，结实耐穿、越穿越有味道。",
    verdict:"可以观望", vcls:"watch",
    url:"https://nps-solovair.com/products/s8-551-ch-g", img:"assets/image9.jpg" },
  { n:10, platform:"Amazon", name:"dbsono Stocking Stuffers for Teens, Teen Boy Gifts, Portable Speaker, Black | Christmas White Elephant Gifts for Adults, Mini Magnetic Speaker, Phone Stand, IPX5 Waterproof, 9 Light Modes, BT 5.3, TWS",
    price:"$9.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 40 名，评分 4.4/5，337 条评价",
    time:"采集日期 2026-12-11",
    point:"3 合 1 磁吸便携蓝牙音箱，可贴在手机上当支架，9 种彩灯、TWS 双联、IPX5 防水、蓝牙 5.3，小巧便携、适合送礼。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Stocking-Stuffers-Christmas-Waterproof-Bluetooth/dp/B0FK49NPXQ", img:"assets/image10.jpg" },
  { n:11, platform:"Amazon", name:"Heavy-Duty Wrap-It Storage Straps - Assorted 6-Pack - Great Gift for Dad | Stocking Stuffer for Dad Garage Storage Extension Cord Organizer and Storage for Hose Organizer, Tools, RV Accessories",
    price:"$17.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 41 名，评分 4.8/5，18,788 条评价",
    time:"采集日期 2026-12-11",
    point:"超强聚丙烯重型收纳带配不锈钢扣眼，单条承重 50 磅、防风雨，10/13/17 英寸各 4 条共 12 条，电线、水管、绳索一捆搞定、整洁耐用。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Wrap-Heavy-Duty-Storage-Straps-Variety/dp/B06Y5Q4VZD", img:"assets/image11.jpg" },
  { n:12, platform:"Amazon", name:"Samsung Galaxy Tab A11+ 6GB RAM, 128GB Storage, Expandable Storage, Gray | Optimized Performance, Long Lasting Battery, Large Display, Dolby Atmos Speakers, AI Assist, Slim, Light, 2 Year Warranty",
    price:"$199.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 42 名，评分 4.5/5，3,246 条评价",
    time:"采集日期 2026-12-10",
    point:"6GB 内存、128GB 存储可扩展，大屏长续航，杜比全景声扬声器，AI 助手，轻薄机身，2 年保修。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Samsung-Optimized-Performance-Expandable-Speakers/dp/B0FVXMHHRP", img:"assets/image12.jpg" },
  { n:13, platform:"阿里国际站", name:"700W 便携式家用室内电加热器碳纤维立式室外加热器（700W Portable Room Electric Heater）",
    price:"$65.00", priceNote:"1–19 件；20–99 件 $62，100 件以上 $60；阿里国际站商品页",
    sales:"评分 5.0/5（搜索页显示 4.9 分、9 评论，商品页显示 5.0 分、7 评价，两处数字略有出入），已售 18 件；1 件起订；供应商中山市 Scientec 电器，18 年供应商，供应商评分 4.9/5（894 条），该品类 #15 畅销供应商",
    time:"数据时间段 2026-12-11；采集日期 2026-12-11",
    point:"700W 碳纤维立式取暖器，室内外两用、静音速热，1 件起订、已售 18 件、好评率高，适合冬季小空间取暖。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.alibaba.com/product-detail/700W-Portable-Room-Electric-Heater-for_62258160280.html", img:"assets/image13.jpg" }
];
