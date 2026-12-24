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
   当前内容：2026-12-25 正刊
   ============================================================ */

var DATA_DATE = "2026-12-25";
var EDITION = "正刊";
// 面板顶栏日期、统计、下载链接都从上面两个变量读，不写死在 index.html。

var PRODUCTS = [
  { n:1, platform:"Facebook", name:"FIT KING FT-012A Full Leg Air Compression Massager",
    price:"$85.99", priceNote:"原价 $159.99，USD；商品页实测",
    sales:"评分 4.6/5，129 条评价（官网商品页 Reviews 区实测）",
    time:"采集日期 2026-12-25",
    point:"全腿气压按摩，3 种模式、3 档力度、2×3 气囊循环挤压，配 LCD 手持控制器，缓解腿部疲劳。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.fitkingshop.com/products/ft-012a-full-leg-air-compression-massager", img:"assets/image1.jpg" },
  { n:2, platform:"TikTok", name:"Cordless Rechargeable Engraving Pen Kit 30 Bits,16",
    price:"$25.99", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $57,240，环比 +57%，7 日卖出 约 2.2 千件，416 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-12 至 2026-12-18；采集日期 2026-12-25",
    point:"无绳充电雕刻笔，配 30 支磨头与刻字模板，数显电量，USB 充电，木材、金属、玻璃等多材质雕刻适用，DIY 与手工艺适用。",
    verdict:"可以观望", vcls:"watch",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image2.jpg" },
  { n:3, platform:"Instagram", name:"OutIn Latto Pro Portable Milk Frother & Heating Cup",
    price:"$199.99", priceNote:"原价 $239.99，USD；商品页实测",
    sales:"帖子点赞 1,608 个；官网标注新品预售，评分、评价数页面未显示",
    time:"采集日期 2026-12-25",
    point:"可加热的便携奶泡器，冷热奶泡 3 档调节，磁吸搅拌头可拆卸清洗，咖啡爱好者随身打奶泡。",
    verdict:"可以观望", vcls:"watch",
    url:"https://outin.com/products/latto-pro", img:"assets/image3.jpg" },
  { n:4, platform:"Instagram", name:"Owala FreeSip® Water Bottle 32oz",
    price:"$39.99", priceNote:"USD；官网商品页实测",
    sales:"帖子点赞 7,670 个；官网评分 4.61/5，35,539 条评价",
    time:"采集日期 2026-12-25",
    point:"FreeSip 双饮口设计，可吸饮可直饮，24 小时保冷，双层真空不锈钢，杯身可放入车载杯架。",
    verdict:"可以观望", vcls:"watch",
    url:"https://owalalife.com/products/freesip", img:"assets/image4.jpg" },
  { n:5, platform:"Reddit", name:"INSIGNIA 40\" Class F40 Series LED Full HD (1080p) Smart Fire TV",
    price:"$89.99", priceNote:"对比价 $149.99，立省 $60，USD；Best Buy 商品页实测；Reddit 帖标题价 $90，40% off，与之相符",
    sales:"帖子 1 个赞、1 条评论；Best Buy 评分 4.5/5，2,477 条评价",
    time:"采集日期 2026-12-25",
    point:"40 英寸 1080p 全高清屏，内置 Fire TV 与 Alexa 语音遥控，百元内大屏电视，适合卧室与小客厅。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.bestbuy.com/product/insignia-40-class-f40-series-led-full-hd-1080p-smart-fire-tv/J2FPJK67CQ", img:"assets/image5.jpg" },
  { n:6, platform:"Reddit", name:"DREO Humidifier 306 3L",
    price:"$39.98", priceNote:"USD；dreo.com 官网目录实测，黑色在售；白色/灰色/蓝色无货；Reddit 帖标题价为 $30，Amazon 链接价，因 Amazon 拒访未能复核",
    sales:"帖子 1 个赞、8 条评论；Dreo 官网目录未显示评分、评价数、已售数，页面未显示",
    time:"采集日期 2026-12-25",
    point:"3L 大水箱最长续航 30 小时，26dB 静音，360°出雾，带香薰托盘与可调灯光，卧室整夜加湿不打扰睡眠。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.dreo.com/products/humidifier-hm306-3l", img:"assets/image6.jpg" },
  { n:7, platform:"Amazon", name:"Amazon Basics Slim Velvet Non-Slip Space Saving Suit Clothes Hangers, Closet Organizer, Black, 50-Pack",
    price:"$19.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 11 名，评分 4.8/5，241,592 条评价",
    time:"采集日期 2026-12-25",
    point:"天鹅绒防滑、超薄省空间，50 只装黑色衣架，衣柜收纳整理，防滑不掉衣。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Amazon-Basics-Non-Slip-Clothes-Hangers/dp/B00FXNAAW2/ref=zg_bs_g_home-garden_d_sccl_11/138-6881830-0308153?psc=1", img:"assets/image7.jpg" },
  { n:8, platform:"Amazon", name:"Amazon Echo Show 11 (newest model), Vibrant Full-HD 11\" display with more viewing area and spatial audio, Designed for Alexa+, Graphite",
    price:"$154.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 14 名，评分 4.3/5，10,727 条评价",
    time:"采集日期 2026-12-25",
    point:"11 英寸全高清大屏、空间音频，新款，支持 Alexa+，厨房客厅都可用。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Amazon-Echo-Show-11-Vibrant-Full-HD-11-display-Graphite-Amazon/dp/B0DC91H3JK/ref=zg_bs_g_home-garden_d_sccl_14/138-6881830-0308153?psc=1", img:"assets/image8.jpg" },
  { n:9, platform:"Amazon", name:"Barossa Design Oeko-tex Certified Shower Curtain Liner Standard Size, Clear | Waterproof PEVA, Rustproof Grommets, 3 Bottom Magnets, Cute Lightweight Bathroom Curtain, Fits Standard Tub 72\" Length",
    price:"$8.95", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 15 名，评分 4.5/5，104,323 条评价",
    time:"采集日期 2026-12-25",
    point:"Oeko-tex 认证浴帘内衬，防水 PEVA、防锈扣眼、底部 3 颗磁铁，标准浴缸 72 英寸适用。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Barossa-Design-Premium-Curtain-Standard/dp/B08QRFZ6TH/ref=zg_bs_g_home-garden_d_sccl_15/138-6881830-0308153?psc=1", img:"assets/image9.jpg" },
  { n:10, platform:"Amazon", name:"Innqoo Candle Warmer Lamp with Timer Home Decor Birthday Gifts for Women | Dimmable Candle Warmer for Jar Candles, Height Adjustable Wax Warmer,Christmas Decorations House Warming Gifts New Home",
    price:"$18.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 16 名，评分 4.6/5，8,095 条评价",
    time:"采集日期 2026-12-25",
    point:"定时烛暖灯，可调光、高度可调，融蜡不点火，家居装饰与生日礼物适用。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Innqoo-Dimmable-Candles-Adjustable-Birthday/dp/B0DZFGTCLR/ref=zg_bs_g_home-garden_d_sccl_16/138-6881830-0308153?psc=1", img:"assets/image10.jpg" },
  { n:11, platform:"Amazon", name:"DREO Space Heater, Portable Electric Heaters for Indoor Use with Thermostat | 2026 Upgraded, 34dB Quiet, 12H Timer, 5 Mode, Remote, 1500W PTC Ceramic Fast Safety Heat for Office Bedroom Home, Gold",
    price:"$39.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 18 名，评分 4.6/5，23,244 条评价",
    time:"采集日期 2026-12-25",
    point:"1500W PTC 陶瓷速热，恒温控制，34dB 静音，12 小时定时，5 种模式，带遥控。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Dreo-Portable-Electric-Heaters-Thermostat/dp/B0C6FCKQML/ref=zg_bs_g_home-garden_d_sccl_18/138-6881830-0308153?psc=1", img:"assets/image11.jpg" },
  { n:12, platform:"Amazon", name:"BEDLORE Waterproof Mattress Protector, Queen Size Mattress Pad Noiseless | Deep Pockets Fit 6\"-18\" Mattresses, Soft Breathable Dirt-proof Bed Mattress Cover Washable for Home, Bedroom, Hotel (Gray)",
    price:"$25.49", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 19 名，评分 4.6/5，31,503 条评价",
    time:"采集日期 2026-12-25",
    point:"防水床笠，静音无噪，深口袋适配 6–18 英寸床垫，Queen 尺寸。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/BEDLORE-Waterproof-Protector-Breathable-Dirt-Proof/dp/B0C1NNYJGB/ref=zg_bs_g_home-garden_d_sccl_19/138-6881830-0308153?psc=1", img:"assets/image12.jpg" },
  { n:13, platform:"Amazon", name:"Zulay Kitchen Milk Frother Handheld, Coffee Frother Drink Mixer Wand, Black | Electric Whisk, Coffee Mixer, Durable Foam Maker Stick, Hand Blender Whisker, Hand Frother for Protein Powder & Matcha",
    price:"$7.89", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 21 名，评分 4.4/5，235,809 条评价",
    time:"采集日期 2026-12-25",
    point:"手持电动打奶泡器，咖啡、奶昔、饮品快速起泡，轻巧便携。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Zulay-Stronger-Titanium-Stand-Included/dp/B082314NFL/ref=zg_bs_g_home-garden_d_sccl_21/138-6881830-0308153?psc=1", img:"assets/image13.jpg" },
  { n:14, platform:"Amazon", name:"Fullstar Pro Original Vegetable Chopper & Spiralizer, All-in-1 Kitchen Tool | Multi-Blade Veggie Chopper, 5-Cup Container Onion & Food Cutter Dicer Spiralizer Dishwasher Safe Kitchen Gadgets & Essentials",
    price:"$29.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 23 名，评分 4.5/5，123,157 条评价",
    time:"采集日期 2026-12-25",
    point:"多功能切菜器加螺旋切丝器，一机多用，切菜、切丝、切丁都能做。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Vegetable-Chopper-Spiralizer-Slicer-Choppers/dp/B0764HS4SL/ref=zg_bs_g_home-garden_d_sccl_23/138-6881830-0308153?psc=1", img:"assets/image14.jpg" },
  { n:15, platform:"阿里国际站", name:"Large Capacity 700Ml Automatic Push Button Portable Blender",
    price:"$12.99/件", priceNote:"1 件起订，价格区间 $12.99–$13.99；商品页实测",
    sales:"已售 2,805 件；商品评分 4.6/5.0，126 条评价；供应商 Shenzhen Bozhida Technology Co., Ltd.，12 年供应商，供应商评分 4.6/5.0，好评率 97.4%",
    time:"采集日期 2026-12-25",
    point:"700mL 大容量便携搅拌杯，自动按钮一键碎冰打奶昔，USB 充电，家用户外两用。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.alibaba.com/product-detail/Large-Capacity-700Ml-Automatic-Push-Button_1601621064336.html", img:"assets/image15.jpg" }
];
