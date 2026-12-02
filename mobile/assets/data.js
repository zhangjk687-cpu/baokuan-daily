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
   当前内容：2026-12-03 正刊
   ============================================================ */

var DATA_DATE = "2026-12-03";
var EDITION = "正刊";
// 面板顶栏日期、统计、下载链接都从上面两个变量读，不写死在 index.html。

var PRODUCTS = [
  { n:1, platform:"Facebook", name:"All-Clad D3 Stainless 3-ply Bonded Cookware, 3 quart Sauce Pan with lid",
    price:"$129.00", priceNote:"",
    sales:"Walmart 落地页 4.6/5，637 ratings，321 reviews；原价 $149.95",
    time:"采集日期 2026-12-03",
    point:"三层复合不锈钢导热均匀、不易粘底，3 夸脱大小正好做酱汁、煮汤、热奶，厨房常备锅。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.walmart.com/ip/All-Clad-D3-Stainless-3-ply-Bonded-Cookware-Sauce-Pan-with-lid-3-quart/102277545", img:"assets/image1.jpg" },
  { n:2, platform:"Facebook", name:"Marshall Acton III Bluetooth Home Speaker, Cream",
    price:"$251.99", priceNote:"",
    sales:"Best Buy 落地页 4.8/5，585 reviews；对比价 $299.99，立省 $48",
    time:"采集日期 2026-12-03",
    point:"经典摇滚外观加复古旋钮，蓝牙音质扎实有低音，放在客厅书房都是颜值担当。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.bestbuy.com/product/marshall-acton-iii-bluetooth-home-speaker-with-bass-treble-volume-controls-and-3-5-mm-auxiliary-input-cream/CFCR4HKH2H/sku/6534104", img:"assets/image2.jpg" },
  { n:3, platform:"Facebook", name:"EltaMD UV Clear Blemish-Prone & Oil Balancing SPF 50",
    price:"$49.00", priceNote:"",
    sales:"官网 4.4/5，111 reviews，65% 会推荐；1.7 oz 一次性购买，订阅价 $44.10",
    time:"采集日期 2026-12-03",
    point:"专为易长痘、易出油肌肤设计的轻盈防晒，控油不闷痘，妆前打底也不搓泥。",
    verdict:"可以观望", vcls:"watch",
    url:"https://eltamd.com/products/eltamd-uv-clear-blemish-prone-oil-balancing-spf-50", img:"assets/image3.jpg" },
  { n:4, platform:"TikTok", name:"Dr.Althea & Skin Barrier Moisturizer Duo Set",
    price:"$46.70", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $141,030，环比 +929%，7 日卖出 约 3.0 千件，637 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-11-23 至 2026-11-29；采集日期 2026-12-03",
    point:"345 舒缓霜加 147 屏障霜双瓶搭档，修护敏感肌屏障、保湿不油腻，秋冬换季维稳之选。",
    verdict:"值得跟进", vcls:"follow",
    url:"https://www.tiktok.com/@minnie_199560/video/7708214642241228046", img:"assets/image4.jpg" },
  { n:5, platform:"TikTok", name:"Meta Quest 3S 128GB",
    price:"$360.49", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $262,440，环比 +833%，7 日卖出 约 728 件，36 位达人带货（TokConnect 估算，非平台官方）；Meta 官网 128GB 现价 $349.99，与 TikTok 榜单价 $360.49 相差 $10.50",
    time:"数据时间段 2026-11-23 至 2026-11-29；采集日期 2026-12-03",
    point:"入门级 VR 一体机，128GB 大存储开箱即玩，沉浸式游戏、健身、观影一台搞定。",
    verdict:"值得跟进", vcls:"follow",
    url:"https://www.tiktok.com/@privatestockgallery/video/7713037180079230221", img:"assets/image5.jpg" },
  { n:6, platform:"TikTok", name:"ANTA MEN KAI 2 Speed Basketball Shoes Lightweight",
    price:"$78.50", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $99,770，环比 +692%，7 日卖出 约 1.3 千件，171 位达人带货（TokConnect 估算，非平台官方）；ANTA 官网现价 $77.00（原价 $110.00），与 TikTok 榜单价 $78.50 相差 $1.50",
    time:"数据时间段 2026-11-23 至 2026-11-29；采集日期 2026-12-03",
    point:"欧文同款轻量灵敏战靴，专为急停变向和爆发启动设计，场上实战、场下出街都能穿。",
    verdict:"值得跟进", vcls:"follow",
    url:"https://anta.com/products/anta-kai-2-speed", img:"assets/image6.jpg" },
  { n:7, platform:"Instagram", name:"Handmade Bathtub Incense Burner – Cone Incense Holder for Relaxing Aromatherapy",
    price:"$34.99", priceNote:"",
    sales:"IG 帖子 37 likes；店铺商品 0 reviews，在售可加入购物车；原价 $49.99",
    time:"采集日期 2026-12-03",
    point:"手工陶瓷小浴缸造型，塔香烟雾如瀑布般缓缓流下，放在家里就是一件治愈摆件。",
    verdict:"可以观望", vcls:"watch",
    url:"https://wonderutopia.com/products/handmade-bathtub-incense-burner-cone-incense-holder-for-relaxing-aromatherapy", img:"assets/image7.jpg" },
  { n:8, platform:"Amazon", name:"Beats Studio Pro Over-Ear Headphones - 40H Battery, ANC - Black | USB-C Lossless Audio, Fast Fuel Charging, Great for Travel & Commuting, Foldable Design, Apple & Android Compatible",
    price:"$149.00", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 9 名，评分 4.5/5，29,539 条评价",
    time:"采集日期 2026-12-03",
    point:"旗舰级主动降噪头戴耳机，空间音频加长续航，通勤、办公、出行都好用。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Beats-Studio-Pro-Personalized-Compatibility/dp/B0C8PR4W22/ref=zg_bs_g_electronics_d_sccl_9/141-3804266-3547241?psc=1", img:"assets/image8.jpg" },
  { n:9, platform:"Amazon", name:"OURA Ring 5 Sizing Kit - Size Before You Buy | Unique Sizing, Not Standard Ring Sizing - Receive Amazon Credit for Oura Ring 5 Purchase",
    price:"$10.00", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 11 名，评分 4.6/5，1,287 条评价",
    time:"采集日期 2026-12-03",
    point:"买 Oura Ring 5 前先测准戒圈尺寸，十美元小投入避免退换折腾。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/OURA-Sizing-Smart-Accessory-Compatible/dp/B0GRKC9NJP/ref=zg_bs_g_electronics_d_sccl_11/141-3804266-3547241?psc=1", img:"assets/image9.jpg" },
  { n:10, platform:"Amazon", name:"KITCHENAID Ribbed Soft Silicone Oven Mitt 2-Pack Set, 7.5\"x13\", Milkshake Tan",
    price:"$11.49", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 4 名，评分 4.7/5，14,666 条评价",
    time:"采集日期 2026-12-03",
    point:"硅胶隔热手套双只装，耐高温防滑防烫，烤箱、烧烤、端热盘都安心。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/KitchenAid-Ribbed-Soft-Silicone-Milkshake/dp/B08J8GZXKZ/ref=zg_bs_g_kitchen_d_sccl_4/131-3560248-2579147?psc=1", img:"assets/image10.jpg" },
  { n:11, platform:"Amazon", name:"Owala SmoothSip Slider Insulated Stainless Steel Coffee Tumbler, Reusable Iced Coffee Cup, Hot Coffee Travel Mug, BPA Free 12 oz, Vanilla Bean",
    price:"$24.98", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 5 名，评分 4.6/5，16,603 条评价",
    time:"采集日期 2026-12-03",
    point:"保温咖啡杯配滑动杯盖，单手开合不洒漏，通勤、办公随时喝热饮。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Owala-SmoothSip-Insulated-Stainless-Reusable/dp/B0DF472VMZ/ref=zg_bs_g_kitchen_d_sccl_5/131-3560248-2579147?psc=1", img:"assets/image11.jpg" },
  { n:12, platform:"Amazon", name:"bella Fits-Anywhere™ 2-Slice Slim Toaster, Long Slot & Extra Wide, Oatmilk",
    price:"$19.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 6 名，评分 4.2/5，23,579 条评价",
    time:"采集日期 2026-12-03",
    point:"超薄两片吐司机身小巧不占地，长槽口适配各种面包片，早餐快手神器。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Toaster-Fits-anywhereTM-Kitchenware-Setting-Removable/dp/B0CYJBB2JQ/ref=zg_bs_g_kitchen_d_sccl_6/131-3560248-2579147?psc=1", img:"assets/image12.jpg" },
  { n:13, platform:"Amazon", name:"Headlamp Rechargeable 2PCS, 230° Wide Beam Head Lamp LED with Motion Sensor for Adults - Camping Accessories Gear, Waterproof Head Light Flashlight for Hiking, Running, Repairing, Fishing, Cycling",
    price:"$24.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 4 名，评分 4.4/5，18,065 条评价",
    time:"采集日期 2026-12-03",
    point:"230° 宽光束可充电头灯双只装，夜跑、露营、修车解放双手。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Headlamp-Rechargeable-Motion-Sensor-Adults/dp/B0B4KK73NB/ref=zg_bs_g_sporting-goods_d_sccl_4/141-3804266-3547241?psc=1", img:"assets/image13.jpg" },
  { n:14, platform:"Amazon", name:"Hand Warmers Rechargeable 2 Pack, Smart Chips Electric Hand Warmers, 20Hrs Long Safe Heat, Portable Pocket Heater, Gifts for Christmas, Outdoor, Hunting, Golf, Camping Accessories",
    price:"$19.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 5 名，评分 4.6/5，9,758 条评价",
    time:"采集日期 2026-12-03",
    point:"充电暖手宝双只装，智能芯片控温、续航 20 小时，冬天户外、通勤口袋里的暖炉。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Rechargeable-Electric-Portable-Christmas-Accessories/dp/B0CG65PYBV/ref=zg_bs_g_sporting-goods_d_sccl_5/141-3804266-3547241?psc=1", img:"assets/image14.jpg" },
  { n:15, platform:"阿里国际站", name:"YYK-Q39 Ear Hook Sports Wireless AI Translation Earphones",
    price:"US $6.80", priceNote:"1 件起订",
    sales:"已售 882 件，产品评分 4.5/5（57 条评价）；供应商 Shenzhen Mingyizhi Technology Co., Ltd.，9 年，供应商评分 4.6/5（3,194 条），准时发货率 99.9%，发货地中国广东深圳",
    time:"采集日期 2026-12-03",
    point:"耳挂式运动耳机加 AI 实时翻译，出国旅行、上课学习都能用，单价不到七美元，适合小批量试单。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.alibaba.com/product-detail/YYK-Q39-Ear-Hook-Sports-Wireless_1600154174989.html", img:"assets/image15.jpg" }
];
