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
   当前内容：2026-12-08 正刊
   ============================================================ */

var DATA_DATE = "2026-12-08";
var EDITION = "正刊";
// 面板顶栏日期、统计、下载链接都从上面两个变量读，不写死在 index.html。

var PRODUCTS = [
  { n:1, platform:"Facebook", name:"Silent Groom Pro",
    price:"$39.95", priceNote:"原价 $66.60",
    sales:"广告状态 Active，投放 2026-11-22 至 2026-12-07（15 天）；广告称 10,000+ 位宠物主人已用；商品页 4.8/5、2,239 条评价",
    time:"数据时间段 2026-11-22–2026-12-07；采集日期 2026-12-08",
    point:"静音磨甲低于 40 分贝，怕声的宠物也能安心修甲；USB 充电续航 7 小时，居家美容一次搞定。",
    verdict:"可以观望", vcls:"watch",
    url:"https://heusom.com/products/silent-groom-pro", img:"assets/image1.jpg" },
  { n:2, platform:"Facebook", name:"UMMA Diamond Sonic Toothbrush",
    price:"$89", priceNote:"原价 $220，6 折",
    sales:"广告状态 Active，投放 2026-12-03 至 2026-12-07（4 天）；商品页 4.8 星、5,000+ 条验证评价、累计售出超 1,000,000 支",
    time:"数据时间段 2026-12-03–2026-12-07；采集日期 2026-12-08",
    point:"40,000 VPM 声波清洁，配 UV 消毒底座，刷头存放更卫生；IPX7 防水、17 种配色，颜值与实用兼备。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.taoclean.com/products/umma-diamond-sonic-toothbrush", img:"assets/image2.jpg" },
  { n:3, platform:"Facebook", name:"Multi-Layer Herb Scissors",
    price:"$24.99", priceNote:"原价 $49.98，5 折",
    sales:"广告状态 Active，投放 2026-11-24 至 2026-12-07（13 天）；商品页 5 星、1,865 条评价",
    time:"数据时间段 2026-11-24–2026-12-07；采集日期 2026-12-08",
    point:"5 层刀片一剪顶五刀，切葱蒜香草几秒搞定；附清洁梳一推即净，厨房备菜神器。",
    verdict:"可以观望", vcls:"watch",
    url:"https://lightaries.com/products/multi-layer-herb-scissors", img:"assets/image3.jpg" },
  { n:4, platform:"TikTok", name:"RingConn Gen 3 Smart Ring",
    price:"$349.00", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $133,670，环比 +423%，7 日卖出 约 383 件，144 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-11-23 至 2026-11-29；采集日期 2026-12-08",
    point:"无需订阅费，血管健康趋势、睡眠呼吸洞察、女性全周期预测一次配齐；续航最长 14 天，钛金属仅 2.3mm 薄、2.5–3.5g 轻，戴着睡也不硌；震动提醒、智能闹钟与运动追踪，24 小时健康管家。",
    verdict:"值得跟进", vcls:"follow",
    url:"https://ringconn.com/products/ringconn-gen-3", img:"assets/image4.jpg" },
  { n:5, platform:"Instagram", name:"BF-AR16a Multi-Shot Compound Training Bow System",
    price:"$199.00", priceNote:"原价 $288",
    sales:"Reels 播放 124K、点赞 47.7K、评论 869、分享 25.7K；官网评分 4.76/5，33 条评价",
    time:"数据时间段 2026-12-07；采集日期 2026-12-08",
    point:"半自动复合训练弓，40 磅拉力、可 40 发连续供弹，射速最高 340 FPS；附赠绿激光瞄准器，瞄准更快更准；轻量化可折叠设计，户外训练、靶场娱乐都方便。",
    verdict:"可以观望", vcls:"watch",
    url:"https://battlefalconstore.com/product/bf-ar16a/?v=0b3b97fa6688", img:"assets/image5.jpg" },
  { n:6, platform:"Instagram", name:"Uproot Pet Grooming Kit",
    price:"$159.99", priceNote:"原价 $333.00，52% OFF",
    sales:"置顶 Reel 播放 31.7M、点赞 93.7K；商品页 4.9 星、324 条评价；账号 bio 链接进店在售",
    time:"数据时间段 2024-07-24–2026-12-07；采集日期 2026-12-08",
    point:"7 合 1 宠物美容吸尘套装，边修边吸、毛发不落地；透明集尘仓看得见，换季掉毛季刚需。",
    verdict:"可以观望", vcls:"watch",
    url:"https://uprootclean.com/products/uproot-pet-grooming-kit-7-in-1-mess-free", img:"assets/image6.jpg" },
  { n:7, platform:"Reddit", name:"LEGO® SMART Play™: Training House with Pikachu 72164",
    price:"$69.99", priceNote:"",
    sales:"r/gadgets 热帖 3.3K upvotes、364 条评论（2026-12-03）；乐高官网现货，评分 4.6/5（33 条评价），400 颗粒，6 岁+",
    time:"数据时间段 2026-12-03–2026-12-07；采集日期 2026-12-08",
    point:"内置 1 块 SMART Brick 与 4 个 SMART Tag，搭建会发声、发光、互动；宝可梦联名，皮卡丘主题训练屋，收藏与拼搭两相宜；乐高 SMART Play 新品类，科技感拉满，节日送礼首选。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.lego.com/en-us/product/smart-play-training-house-with-pikachu-72164", img:"assets/image7.jpg" },
  { n:8, platform:"Reddit", name:"CHANNELLOCK® 430® 10-inch Straight Jaw Tongue & Groove Pliers",
    price:"$22.98", priceNote:"Lowes 实测",
    sales:"r/BuyItForLife 当日热帖 315 upvotes、84 条评论（2026-12-07 13:29 EST）；帖子称低于 $20，Lowes 实测 $22.98（Fort Collins 门店价），4.8 星、656 条评价、上周售出 1K+",
    time:"数据时间段 2026-12-07；采集日期 2026-12-08",
    point:"美国制造，激光硬化钳口咬合力强、不打滑；PERMALOCK 防松结构，钳口不晃动；蓝色防滑手柄握感舒适，一把钳子能用一辈子，传给下一代也没问题。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.channellock.com/product/430/", img:"assets/image8.jpg" },
  { n:9, platform:"Amazon", name:"Apple Watch Series 12 GPS 42mm Smartwatch | Light Gold Aluminum Case, Sand Sport Band - S/M. Health + Fitness + Sleep Tracking, Heart Rate, Safety",
    price:"$299.00", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 10 名，评分 4.7/5，708 条评价",
    time:"采集日期 2026-12-08",
    point:"全新 Health Sensing System，可穿戴设备中最精准的心率监测，HRV 每 5 分钟测量一次；每日 Readiness（准备度）评分，睡眠、HRV、血氧一目了然；ECG、高血压与睡眠呼吸暂停提醒齐全，S11 芯片 + Siri AI，续航 24 小时。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Apple-Watch-Smartwatch-Light-Aluminum/dp/B0HJ9ZXCSD/ref=zg_bs_g_electronics_d_sccl_10/137-8413604-5583532?psc=1", img:"assets/image9.jpg" },
  { n:10, platform:"Amazon", name:"BolaButty Portable Bluetooth Speaker, Up to 24 Hour Playtime, Gifts for Men | White Elephant Gift, IPX5 Waterproof, 20W HD Sound, BT 5.3, Wireless TWS Pairing, Stocking Stuffers, Home, Line-In Speakers",
    price:"$19.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 19 名，评分 4.5/5，40,652 条评价",
    time:"采集日期 2026-12-08",
    point:"高清音质、IPX5 防水，户外、海滩、派对都不怕水；单次续航最长 24 小时，蓝牙 5.3 连接稳定；支持 TWS 双机配对，立体声环绕，居家、派对、户外一机多用。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Bluetooth-Waterproof-Playtime-Portable-Electronic/dp/B0BRKPVZB4/ref=zg_bs_g_electronics_d_sccl_19/137-8413604-5583532?psc=1", img:"assets/image10.jpg" },
  { n:11, platform:"Amazon", name:"1000X Handheld Digital Microscope for Kids: Pocket Microscope with 2.0\" IPS Screen - STEM Toys Birthday Gifts for Girls Boys Child - Portable Edu Science Kits Toddler Age 3-6 6-12",
    price:"$26.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 11 名，评分 4.6/5，1,589 条评价",
    time:"采集日期 2026-12-08",
    point:"1000 倍手持儿童数码显微镜，带 2.0 英寸 IPS 屏，STEM 科学启蒙玩具，3–12 岁生日礼物；Toys & Games 榜第 11 名，4.6 分、1,589 条评价。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/1000X-Handheld-Digital-Microscope-Kids/dp/B0FFSSWTB6/ref=zg_bs_g_toys-and-games_d_sccl_11/146-8308389-6978029?psc=1", img:"assets/image11.jpg" },
  { n:12, platform:"Amazon", name:"National Geographic STEM Science Kit for Kids Age 8-12 with 45 Experiments | 45 Gross Science Experiments, Brain Dissection & Slime Making, Creepy STEM Projects, Chemistry Activities, Birthday Gift",
    price:"$14.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 12 名，评分 4.7/5，5,756 条评价",
    time:"采集日期 2026-12-08",
    point:"国家地理 STEM 科学实验套装，45 个趣味实验，可做脑模型解剖与史莱姆，8–12 岁生日礼物；榜第 12 名，4.7 分、5,756 条评价。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Geographic-Experiments-Halloween-Activities-Dissection/dp/B08VDDKVL5/ref=zg_bs_g_toys-and-games_d_sccl_12/146-8308389-6978029?psc=1", img:"assets/image12.jpg" },
  { n:13, platform:"Amazon", name:"Owala FreeSip Sway Stainless Steel Water Bottle 40 oz Foggy Tide | 2-in-1 Sip or Swig Spout | Leakproof | Cup Holder Friendly | Push-Button Lid | Bucket Handle | Triple-Wall Insulated",
    price:"$36.00", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 2 名，评分 4.6/5，15,399 条评价",
    time:"采集日期 2026-12-08",
    point:"Owala FreeSip Sway 不锈钢保温水杯 40 盎司，二合一吸饮/畅饮杯口，防漏、三层真空保温，带提手、适配杯架；Sports & Outdoors 榜第 2 名，4.6 分、15,399 条评价。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Owala-FreeSip-Insulated-Stainless-Two-Way/dp/B0FK1C3GDW/ref=zg_bs_g_sporting-goods_d_sccl_2/137-5005911-0464919?psc=1", img:"assets/image13.jpg" },
  { n:14, platform:"Amazon", name:"HydroJug Sport 32 oz Insulated Stainless Steel Water Bottle, Brown Leopard | Triple wall insulated, circular flip straw, leak-resistant, swivel handle, BPA-free, dishwasher safe",
    price:"$39.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 6 名，评分 4.5/5，7,605 条评价",
    time:"采集日期 2026-12-08",
    point:"HydroJug 运动保温水杯 32 盎司，三层真空保温，翻盖吸管、防漏、可旋转提手，BPA 免费、可机洗；榜第 6 名，4.5 分、7,605 条评价。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/HydroJug-Sport-Insulated-leak-resistant-dishwasher/dp/B0H136VQCZ/ref=zg_bs_g_sporting-goods_d_sccl_6/137-5005911-0464919?psc=1", img:"assets/image14.jpg" },
  { n:15, platform:"阿里国际站", name:"Multi-functional Electric Stainless Steel Vacuum Food Sealer（YUMYTH VS6607B）",
    price:"US$25.00", priceNote:"2–499 件；样品 1 件 US$30；起订量 2 件",
    sales:"已售 631 件；供应商 Yumyth Electronic Tech Co., Ltd.（东莞，9 年，Verified 认证），店铺评分 4.7/5（144 条），准时发货率 97.1%，响应 ≤2 小时；获“Q2 真空封口机畅销供应商第 1 名”徽章",
    time:"采集日期 2026-12-08",
    point:"不锈钢机身，-60/-80KPa 强吸力，30cm 封口宽度，干湿两用；带卷袋存储与 LED 指示灯，一键真空封口；通过 CE 等认证，1 年质保，适合家庭囤货与小批量采购。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.alibaba.com/product-detail/Multi-functional-Electric-Stainless-Steel-Vacuum_1601707130810.html", img:"assets/image15.jpg" }
];
