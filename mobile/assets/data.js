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
   当前内容：2026-12-20 正刊
   ============================================================ */

var DATA_DATE = "2026-12-20";
var EDITION = "正刊";
// 面板顶栏日期、统计、下载链接都从上面两个变量读，不写死在 index.html。

var PRODUCTS = [
  { n:1, platform:"Facebook", name:"Wearable Heated Blanket with Sleeves",
    price:"$19.99", priceNote:"商品页实测，原价 $34.99，USD",
    sales:"广告 2026-12-02 开始投放、正在投放；商品页 4.8/5（684 条评价），圣诞库存已售 86%",
    time:"采集日期 2026-12-20",
    point:"带袖可穿戴电热毯，解放双手、居家保暖",
    verdict:"可以观望", vcls:"watch",
    url:"https://trygoodsy.com/products/wearable-heated-blanket-with-sleeves", img:"assets/image1.jpg" },
  { n:2, platform:"Facebook", name:"Gobi Heat Dune Women's Heated Vest",
    price:"$189", priceNote:"商品页实测，USD",
    sales:"广告 2026-12-04 开始投放、正在投放；商品页 4.6 分（541 条评价），品牌称累计 250,000+ 订单",
    time:"采集日期 2026-12-20",
    point:"三档加热、含电池，冬季户外保暖马甲",
    verdict:"可以观望", vcls:"watch",
    url:"https://gobiheat.com/products/dune-womens-heated-vest", img:"assets/image2.jpg" },
  { n:3, platform:"Facebook", name:"Nalora Massage Headrest",
    price:"$129.88", priceNote:"商品页实测，原价 $249.99，省 48%，USD",
    sales:"广告 2026-12-03 开始投放、正在投放，同一创意有 40 条广告在用；商品页称 2026 年销量第 1、有货，12 月 28 日前下单",
    time:"采集日期 2026-12-20",
    point:"加热+震动按摩头枕，居家车载两用放松颈肩",
    verdict:"可以观望", vcls:"watch",
    url:"https://naloraco.com/products/nalora-massage-headrest", img:"assets/image3.jpg" },
  { n:4, platform:"TikTok", name:"Sony WHCH530 Wireless Headphones Bluetooth On-Ear Headset",
    price:"$69.99", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $255,670，环比 +177%，7 日卖出 约 3.7 千件，39 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-07 至 2026-12-13；采集日期 2026-12-20",
    point:"索尼头戴式蓝牙耳机，轻量化贴耳设计，续航约 35 小时，支持多点连接，适合通勤与日常使用",
    verdict:"可以观望", vcls:"watch",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image4.jpg" },
  { n:5, platform:"TikTok", name:"PSD Mens Mystery Boxer Brief, 6-Pack",
    price:"$60.96", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $151,240，环比 +167%，7 日卖出 约 2.5 千件，140 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-07 至 2026-12-13；采集日期 2026-12-20",
    point:"6 条装男士平角内裤，盲盒式随机印花，每条图案不同，透气速干面料，适合年轻男性自用送礼",
    verdict:"可以观望", vcls:"watch",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image5.jpg" },
  { n:6, platform:"TikTok", name:"SEESE 21V Cordless Car Washing Bundle with 1000 PSI, 1000G",
    price:"$75.46", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $136,880，环比 +158%，7 日卖出 约 1.8 千件，131 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-07 至 2026-12-13；采集日期 2026-12-20",
    point:"21V 无线高压洗车枪，1000 PSI，配双电池、泡沫壶与收纳箱，无水管也能洗车，洗车浇花两用",
    verdict:"可以观望", vcls:"watch",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image6.jpg" },
  { n:7, platform:"TikTok", name:"GBX155 4250A Jump Starter for 10.0L Gasoline and 8.0L",
    price:"$314.46", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $136,790，环比 +152%，7 日卖出 约 435 件，782 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-07 至 2026-12-13；采集日期 2026-12-20",
    point:"NOCO 4250A 峰值电流汽车启动电源，可启动 10.0L 汽油/8.0L 柴油发动机，带 USB 充电与 LED 手电，冬季亏电刚需",
    verdict:"值得跟进", vcls:"follow",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image7.jpg" },
  { n:8, platform:"TikTok", name:"Ninja NeverClog 3-in-1 Juicer",
    price:"$151.29", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $129,500，环比 +152%，7 日卖出 约 856 件，70 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-07 至 2026-12-13；采集日期 2026-12-20",
    point:"三合一冷压榨汁机，防堵设计，可榨汁切片切丝，一机多用，适合轻食家庭",
    verdict:"可以观望", vcls:"watch",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image8.jpg" },
  { n:9, platform:"TikTok", name:"Wavytalk Power Wave Hair Crimper & Curling Wand for Beach",
    price:"$40.83", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $385,750，环比 +151%，7 日卖出 约 9.4 千件，1042 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-07 至 2026-12-13；采集日期 2026-12-20",
    point:"波浪卷发器，一次成型海滩波浪卷，陶瓷涂层护发，7 日卖出约 9.4 千件，千位达人带货",
    verdict:"值得跟进", vcls:"follow",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image9.jpg" },
  { n:10, platform:"TikTok", name:"Ninja Crispi Pro 6-in-1 Glass Countertop Air Fryer",
    price:"$237.22", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $98,920，环比 +146%，7 日卖出 约 417 件，497 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-07 至 2026-12-13；采集日期 2026-12-20",
    point:"玻璃内胆台式空气炸锅，6 合 1 功能，可视化烹饪过程，健康少油，适合小户型厨房",
    verdict:"可以观望", vcls:"watch",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image10.jpg" },
  { n:11, platform:"TikTok", name:"Shilucheng Mattress Topper",
    price:"$35.28", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $71,200，环比 +145%，7 日卖出 约 2.0 千件，10 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-07 至 2026-12-13；采集日期 2026-12-20",
    point:"加厚床垫罩，提升床垫舒适度，透气亲肤，适合宿舍与出租房低成本升级睡眠",
    verdict:"可以观望", vcls:"watch",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image11.jpg" },
  { n:12, platform:"Instagram", name:"The PureBrush Pro",
    price:"$36.00", priceNote:"商品页实测，原价 $61，USD",
    sales:"Instagram 信息流广告（Shop now 直达店铺）；商品页 4.9 分（589 条评价）、称 10,000+ 顾客信赖，12 月 21 日发货",
    time:"采集日期 2026-12-20",
    point:"一键自动清洗+烘干化妆刷，30 秒完成",
    verdict:"可以观望", vcls:"watch",
    url:"https://shopvesca.com/products/the-purebrush-pro-1", img:"assets/image12.jpg" },
  { n:13, platform:"Instagram", name:"Cardio beam Interactive Projections",
    price:"$59.99", priceNote:"商品页实测，原价 $199.99，省 70%，USD",
    sales:"@cardiobeam（63.1K 粉丝）Reels 307K 赞、366K 分享、1,665 条评论；商品页称过去 24 小时 50+ 订单、1,061 条评价",
    time:"采集日期 2026-12-20",
    point:"把地板变成互动健身游戏，插电即玩、无需手机/App",
    verdict:"可以观望", vcls:"watch",
    url:"https://theroyalpillow.com/products/cardio-beam-interactive-projections", img:"assets/image13.jpg" },
  { n:14, platform:"Amazon", name:"BERIBES Bluetooth Headphones Over Ear Wireless HiFi Stereo Headset 120H 6EQ | Bluetooth 6.0,with Built-in HD Mic,Foldable Lightweight,Comfort Fit,Fast Charging,Deep Bass for Home Office Cellphone PC Ect.",
    price:"$19.95", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 49 名，评分 4.5/5，50,114 条评价",
    time:"采集日期 2026-12-20",
    point:"头戴式蓝牙耳机，120 小时续航，6 档 EQ 音效，可折叠轻便设计，19.95 美元高性价比",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/BERIBES-Bluetooth-Headphones-Microphone-Lightweight/dp/B09LYF2ST7", img:"assets/image14.jpg" },
  { n:15, platform:"Amazon", name:"TOSY Magnet Pyramid Glow - 1 Billion Shapes, 12-Piece Transformable Cube, Glowing Magnetic Creative Puzzle, UV Flashlight, Christmas & Birthday STEM Gifts for Kids, Teens & Adults",
    price:"$19.79", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 1 名，评分 4.5/5，10,310 条评价",
    time:"采集日期 2026-12-20",
    point:"12 片磁力魔方金字塔，可变 10 亿种造型，夜光效果，附 UV 手电，STEM 益智玩具，圣诞送礼热门",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/TOSY-Magnet-Pyramid-Glow-Holographic/dp/B0DMSPF13X/ref=zg_bs_g_toys-and-games_d_sccl_1/134-4644314-9178251?psc=1", img:"assets/image15.jpg" }
];
