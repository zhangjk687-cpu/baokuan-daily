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
   当前内容：2026-12-09 正刊
   ============================================================ */

var DATA_DATE = "2026-12-09";
var EDITION = "正刊";
// 面板顶栏日期、统计、下载链接都从上面两个变量读，不写死在 index.html。

var PRODUCTS = [
  { n:1, platform:"Facebook", name:"TheraNeck 4-in-1 Massager",
    price:"$89.00", priceNote:"原价 $178.00",
    sales:"商品页实测：评分 4.8/5，9,373 条评价，45,000+ 用户",
    time:"数据时间段 2026-12-09；采集日期 2026-12-09",
    point:"四合一颈部按摩，覆盖颈、肩、背多部位；带热敷功能，缓解颈部紧张与僵硬；页面宣称两周内 87% 用户头晕减轻（广告页宣称数据，非独立验证）。",
    verdict:"可以观望", vcls:"watch",
    url:"https://try.theraneck-us.com/theraneck-device-1", img:"assets/image1.jpg" },
  { n:2, platform:"Facebook", name:"Mason Genie Vacuum Sealer Kit",
    price:"$49.99", priceNote:"原价 $99.99",
    sales:"商品页实测：评分 4.8/5，12,800+ 条评价，300,000+ 用户，10,000+ 五星评价",
    time:"数据时间段 2026-12-09；采集日期 2026-12-09",
    point:"一键真空密封梅森罐，延长食物保鲜期；无需手动抽气，操作简单；兼容宽口与标准口梅森罐及多种罐盖。",
    verdict:"可以观望", vcls:"watch",
    url:"https://masongenie.com/products/mason-genie", img:"assets/image2.jpg" },
  { n:3, platform:"Facebook", name:"Vera's Copper Root Copper Bracelet",
    price:"$44.99", priceNote:"原价 $229.99",
    sales:"商品页实测：评分 4.9/5，10,000+ 顾客，页面标注已售 92%",
    time:"数据时间段 2026-12-09；采集日期 2026-12-09",
    point:"纯铜手链，佩戴舒适；复古编织造型，适合日常搭配；限量发售，页面标注已售 92%。",
    verdict:"可以观望", vcls:"watch",
    url:"https://veras-copper.com/collections/limited-sale", img:"assets/image3.jpg" },
  { n:4, platform:"TikTok", name:"DJI Osmo Pocket 3 & Creator Combo Cameras",
    price:"$358.00", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $232,340，环比 +357%，7 日卖出 约 649 件，307 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-11-23 至 2026-11-29；采集日期 2026-12-09",
    point:"1 英寸大底、4K/120fps 拍摄，2 英寸旋转触屏；三轴云台防抖，口袋 vlog 神器；Creator Combo 套装含收音配件，开箱即拍。",
    verdict:"值得跟进", vcls:"follow",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image4.jpg" },
  { n:5, platform:"Reddit", name:"LEGO SMART Play All-in-One Activator (with SMART Brick) 72118",
    price:"$39.99", priceNote:"",
    sales:"r/gadgets 热帖 3.8K 赞（2026-12-04）；乐高官网标注 Pre-order today, ships Jan 1 2027（预售，2027-01-01 发货，非现货）；与昨日已发 LEGO 72164 不同款",
    time:"数据时间段 2026-12-04–2026-12-09；采集日期 2026-12-09",
    point:"含 SMART Brick 与全能启动器，81 颗粒；智能砖可发声、发光并识别颜色与动作；乐高 SMART Play 新品，2026-12-02 开启预订。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.lego.com/en-us/product/smart-play-all-in-one-activator-72118", img:"assets/image5.jpg" },
  { n:6, platform:"Amazon", name:"JBL Vibe Beam - True Wireless Earbuds - Black | Wireless Bluetooth earbuds with JBL Deep Bass Sound, up to 32h, Smart Ambient and splash and dust resistance",
    price:"$29.95", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 16 名，评分 4.2/5，42,178 条评价",
    time:"数据时间段 2026-12-09；采集日期 2026-12-09",
    point:"JBL Deep Bass 重低音，续航最长 32 小时；Smart Ambient 环境音模式，防溅防尘；真无线耳机，日常通勤与运动都适用。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/JBL-Vibe-Beam-Wireless-Headphones/dp/B0BQPNMXQV/ref=zg_bs_g_electronics_d_sccl_16/137-9825081-4280050?psc=1", img:"assets/image6.jpg" },
  { n:7, platform:"Amazon", name:"Amazon Kindle 16GB (newest model), Now thinner, lighter, and faster, 6\" display, Ube",
    price:"$149.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 21 名，评分 4.2/5，659 条评价",
    time:"数据时间段 2026-12-09；采集日期 2026-12-09",
    point:"新款更薄更轻更快，6 英寸高清墨水屏；16GB 存储，装得下上千本电子书；长续航、类纸阅读，送礼自用都合适。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Kindle-Ube-16GB/dp/B0FXJ8VZ39/ref=zg_bs_g_electronics_d_sccl_21/137-9825081-4280050?psc=1", img:"assets/image7.jpg" },
  { n:8, platform:"Amazon", name:"Dylanto Kids Camera Instant Print,1080P Kids Instant Cameras that Print Photos,Christmas Birthday Gifts for Girls Age 3-12,Portable Toy for 3 4 5 6 7 8 9 10 Year Old Girls Boys Pink",
    price:"$34.19", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 27 名，评分 4.5/5，5,051 条评价",
    time:"数据时间段 2026-12-09；采集日期 2026-12-09",
    point:"1080P 即拍即得，拍完马上出照片；儿童相机，操作简单；适合 3–12 岁孩子生日与节日礼物。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Dylanto-Instant-Christmas-Birthday-Portable/dp/B0C6DXY5KC/ref=zg_bs_g_electronics_d_sccl_27/137-5005911-0464919?psc=1", img:"assets/image8.jpg" },
  { n:9, platform:"Amazon", name:"soundcore by Anker Q20i Hybrid Active Noise Cancelling Headphones, Black | Over-Ear, Bluetooth, 40H ANC Playtime, Hi-Res Audio, Big Bass, Transparency Mode, Customize via App, Travel, Home, Office",
    price:"$39.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 28 名，评分 4.5/5，82,486 条评价",
    time:"数据时间段 2026-12-09；采集日期 2026-12-09",
    point:"混合主动降噪，40 小时 ANC 续航；Hi-Res 高解析音质，大低音；通透模式，APP 自定义音效，旅行办公居家都适用。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/soundcore-Cancelling-Headphones-Bluetooth-Transparency/dp/B0C3HCD34R/ref=zg_bs_g_electronics_d_sccl_28/137-5005911-0464919?psc=1", img:"assets/image9.jpg" },
  { n:10, platform:"Amazon", name:"Wall Charger, Surge Protector, QINLIANF 5 Outlet Extender with 4 USB Ports | 1680 Joules, 3-Sided Power Strip, Multi Plug Wall Outlet Adapter Spaced for Home Travel Office, White",
    price:"$9.98", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 29 名，评分 4.7/5，116,654 条评价",
    time:"数据时间段 2026-12-09；采集日期 2026-12-09",
    point:"5 插孔加 4 个 USB 口，1680 焦耳防浪涌；三面插座设计，不挡位；居家、旅行、办公多场景都方便。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Charger-Protector-QINLIANF-Extender-Charging/dp/B08R6S1M1K/ref=zg_bs_g_electronics_d_sccl_29/137-5005911-0464919?psc=1", img:"assets/image10.jpg" },
  { n:11, platform:"Amazon", name:"Amazon Echo Dot Max (newest model), Alexa speaker with room-filling sound and nearly 2x bass, Great for living rooms and medium-sized spaces, Designed for Alexa+, Graphite",
    price:"$49.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 30 名，评分 4.3/5，6,242 条评价",
    time:"数据时间段 2026-12-09；采集日期 2026-12-09",
    point:"Alexa 智能音箱，房间级音质，低音近翻倍；适合客厅与中型空间；支持 Alexa+，语音控家一步到位。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Amazon-Echo-Dot-Max-Alexa-Speaker-Graphite-Amazon/dp/B0D6SX8VLQ/ref=zg_bs_g_electronics_d_sccl_30/137-5005911-0464919?psc=1", img:"assets/image11.jpg" },
  { n:12, platform:"Amazon", name:"Olcorife Flat Plug Power Strip with 5 FT Extension Cord, 6 Outlets 3 USB Ports(1 USB C), 3 Sided Outlet Extender for Home Office Travel Dorm Room Essentials, White",
    price:"$9.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 31 名，评分 4.7/5，7,410 条评价",
    time:"数据时间段 2026-12-09；采集日期 2026-12-09",
    point:"扁平插头贴墙不占位，6 插孔加 3 个 USB 口（含 USB-C）；5 英尺延长线；宿舍、办公、旅行必备。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Extension-Outlets-Outlet-Extender-Essentials/dp/B0BJ1SWDNB", img:"assets/image12.jpg" },
  { n:13, platform:"Amazon", name:"JBL Tune 730BT (2026): Wireless Over-Ear Headphones Bluetooth® 6.0 (Black) | Powerful JBL Pure Bass Sound, 2 beamforming mics for perfect calls, Up to 76 hours (45hrs Talk time) & Multi-point connection",
    price:"$44.95", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 31 名，评分 4.4/5，416 条评价",
    time:"数据时间段 2026-12-09；采集日期 2026-12-09",
    point:"无线头戴式耳机，蓝牙 6.0；JBL 招牌音质，久戴舒适；2026 新款，通勤与日常听歌都合适。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/JBL-Tune-730BT-Wireless-Headphones/dp/B0GMTNSFR3", img:"assets/image13.jpg" },
  { n:14, platform:"Amazon", name:"Ljusmicker for AirPods Pro 3 Case 2025 with Cleaner Kit,Black | Soft Silicone Protective Cover for Apple AirPod Pro 3rd Generation Case with Keychain for Women Men,Shockproof",
    price:"$6.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 34 名，评分 4.5/5，20,035 条评价",
    time:"数据时间段 2026-12-09；采集日期 2026-12-09",
    point:"AirPods Pro 3 保护壳，柔软硅胶防摔防刮；附清洁套装，耳机常保干净；轻巧便携，2025 新款配件。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Ljusmicker-Protective-Generation-Accessories-Keychain-Black/dp/B0FPCJF1H2", img:"assets/image14.jpg" },
  { n:15, platform:"阿里国际站", name:"2025 New Arrival U-Shape Smart Massager SPD-EMS-J14",
    price:"US$5.66–7.98", priceNote:"起订量 1 件",
    sales:"商品页实测：已售 14 件，暂无评价；供应商 Yoosen 评分 4.6/5（293 条），经营 2 年，已核验供应商，86 笔交易，回复率 86.7%",
    time:"数据时间段 2026-12-09；采集日期 2026-12-09",
    point:"U 形设计贴合颈肩，EMS 电脉冲按摩；带加热功能，揉捏式按摩；可调节多档，适合居家与办公使用。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.alibaba.com/product-detail/2025-New-Arrival-U-Shape-Smart_1601405682263.html", img:"assets/image15.jpg" }
];
