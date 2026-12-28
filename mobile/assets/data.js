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
   当前内容：2026-12-29 正刊
   ============================================================ */

var DATA_DATE = "2026-12-29";
var EDITION = "正刊";
// 面板顶栏日期、统计、下载链接都从上面两个变量读，不写死在 index.html。

var PRODUCTS = [
  { n:1, platform:"TikTok", name:"Ninja TotalCrush 2-in-1 Blender & Bullet Cup",
    price:"$169.99", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $245,130，环比 +25%，7 日卖出 约 1.4 千件，305 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-17 至 2026-12-23；采集日期 2026-12-29",
    point:"大杯加随行杯二合一，Total Crushing 碎冰技术，果汁奶昔一机搞定。",
    verdict:"可以观望", vcls:"watch",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image1.jpg" },
  { n:2, platform:"TikTok", name:"INIA FLARE All-in-One Facial Beauty Device",
    price:"$89.99", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $84,230，环比 +17%，7 日卖出 约 936 件，419 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-17 至 2026-12-23；采集日期 2026-12-29",
    point:"红光加微电流三合一美容仪，提拉紧致导入三效合一，配导电凝胶。",
    verdict:"可以观望", vcls:"watch",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image2.jpg" },
  { n:3, platform:"TikTok", name:"Halara UltraSculpt High Waisted Stretchy PU Tummy Control",
    price:"$25.92", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $75,160，环比 +25%，7 日卖出 约 2.9 千件，1024 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-17 至 2026-12-23；采集日期 2026-12-29",
    point:"高腰 PU 瑜伽裤，收腹提臀、弹力贴身，运动日常都能穿。",
    verdict:"值得跟进", vcls:"follow",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image3.jpg" },
  { n:4, platform:"TikTok", name:"Mellow Sleep: Cooling Pillowcase, 2-Pack",
    price:"$24.99", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $57,650，环比 +21%，7 日卖出 约 2.3 千件，167 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-17 至 2026-12-23；采集日期 2026-12-29",
    point:"凉感枕套两件装，睡觉凉快不闷热，夏天必备。",
    verdict:"可以观望", vcls:"watch",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image4.jpg" },
  { n:5, platform:"TikTok", name:"Variocean Dream Bloom Eau de Parfum, 1.7 fl oz",
    price:"$15.29", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $74,110，环比 +27%，7 日卖出 约 4.8 千件，336 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-17 至 2026-12-23；采集日期 2026-12-29",
    point:"淡花香香水 1.7oz，优雅自信的日常香。",
    verdict:"可以观望", vcls:"watch",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image5.jpg" },
  { n:6, platform:"TikTok", name:"Clean Nutra Women's Creatine Monohydrate Stick, 30 Count",
    price:"$24.64", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $53,860，环比 +31%，7 日卖出 约 2.2 千件，562 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-17 至 2026-12-23；采集日期 2026-12-29",
    point:"女性专用肌酸棒 30 支，每份肌酸 5000mg 加胶原蛋白，健身恢复。",
    verdict:"值得跟进", vcls:"follow",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image6.jpg" },
  { n:7, platform:"Amazon", name:"6FT Power Strip Tower Surge Protector, 12 Wide Spaced Outlets, 4 USB | 16-in-1 Desktop Charging Station with 2USB-C, 2USB-A, Flat Plug, 6FT Cord, 1800J Surge Protection for Home Office, Dorm White",
    price:"$16.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 27 名，评分 4.7/5，3,241 条评价",
    time:"采集日期 2026-12-29",
    point:"16 合 1 桌面充电站：12 个宽距插孔加 4 个 USB（含 2 个 USB-C），1800 焦耳浪涌保护，6 英尺扁插头长线，办公宿舍都够用。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Multiple-Outlets-Protector-Extension-Office/dp/B0DF55G2PR/ref=zg_bs_g_electronics_d_sccl_27/143-8543417-1732848?psc=1", img:"assets/image7.jpg" },
  { n:8, platform:"Amazon", name:"Pipishell Full Motion TV Wall Mount for Echo Show 21/15 and 13-43 Inch Flat Curved Screen TVs & Monitors, Max VESA 200x200mm up to 44lbs, TV Mount Wall Bracket with Rotation Swivel Tilt Extension",
    price:"$14.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 32 名，评分 4.7/5，177,120 条评价",
    time:"采集日期 2026-12-29",
    point:"全动电视挂架，13-42 寸通用，承重 44 磅，可倾斜 15 度、左右旋转 90 度、前后伸缩，月销 1 万加，Amazon's Choice。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Articulating-Extension-Rotation-200x200mm-Pipishell/dp/B07SHFPD8S", img:"assets/image8.jpg" },
  { n:9, platform:"Amazon", name:"R-fun Silicone Case for AirPods 4 and AirPods 5, Black | Compatible with Apple AirPods 4 & AirPods 5, Includes Keychain & Cleaner Kit, Supports Wireless Charging",
    price:"$6.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 36 名，评分 4.6/5，196,676 条评价",
    time:"采集日期 2026-12-29",
    point:"AirPods 4/5 硅胶壳，带挂绳扣和清洁套装，支持无线充电。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/R-fun-Silicone-Keychain-Protection-Compatible/dp/B0DFQHG5LD", img:"assets/image9.jpg" },
  { n:10, platform:"Amazon", name:"Alex Tech 10ft - 1/2 inch Cord Protector Wire Loom Tubing Cable Sleeve Split Sleeving For USB Cable Power Cord Audio Video Cable – Protect Cat From Chewing - Black",
    price:"$8.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 42 名，评分 4.7/5，86,492 条评价",
    time:"采集日期 2026-12-29",
    point:"10 英尺理线管，防猫咬线，电源线数据线都能护。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Alex-Tech-10ft-Protector-Sleeving/dp/B07FW3GTXB", img:"assets/image10.jpg" },
  { n:11, platform:"Amazon", name:"VALKIT for Airpods Pro 3 Case Cover with Magnetic Lock Lid, Orange | Magsafe Compatible,with Cleaning Kit & Carabiner,Heavy Duty Shockproof, Drop Protection,Automatic Snap Switch,As Phone Stand",
    price:"$17.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 43 名，评分 4.5/5，23,578 条评价",
    time:"采集日期 2026-12-29",
    point:"AirPods Pro 3 保护壳，磁吸锁盖防摔，带清洁套装和挂钩，还能当手机支架。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Airpods-Pro-Compatible-Shockproof-Protection/dp/B0H6QBZ67B", img:"assets/image11.jpg" },
  { n:12, platform:"Amazon", name:"3Ft Short Extension Cord with Multiple Outlets, Surge Protector Power Strip | SUPERDANNY Small Flat Plug Power Strip with 4 Outlets & 4 USB, Charging Station for Home, Office, College Dorm Essentialss",
    price:"$19.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 44 名，评分 4.8/5，848 条评价",
    time:"采集日期 2026-12-29",
    point:"3 英尺短排插，4 插孔加 4 个 USB，扁插头，宿舍办公便携。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Short-Extension-Multiple-Outlets-Protector/dp/B0GVF12YHQ", img:"assets/image12.jpg" },
  { n:13, platform:"Amazon", name:"Mounting Dream Full Motion TV Wall Mount for 32-70 Inch TVs up to 110lbs | Mount Bracket with Swivel and Tilt, TV Bracket with Articulating Dual Arms, Fits 16” Studs, Max VESA 400X400 mm, MD2380",
    price:"$34.19", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 45 名，评分 4.8/5，99,102 条评价",
    time:"采集日期 2026-12-29",
    point:"全动电视挂架，32-70 寸通用，承重 110 磅，双臂伸缩，VESA 400x400。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Mounting-Dream-Bracket-Articulating-400x400mm/dp/B00SFSU53G", img:"assets/image13.jpg" },
  { n:14, platform:"Amazon", name:"Anker Power Strip with 2100J Surge Protector, Outlet Extender, 20W, 12 AC | 5ft Extension Cord with Multiple Outlets, 1 USB C, 2 USB A, Home Office, Dorm Room Essentials, TUV Listed",
    price:"$28.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 47 名，评分 4.8/5，21,155 条评价",
    time:"采集日期 2026-12-29",
    point:"排插带 2100 焦耳浪涌保护，12 个 AC 插孔加 1 个 USB-C、2 个 USB-A，5 英尺线。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Anker-Protector-Multiple-Extension-Essential/dp/B09SG2Q23M", img:"assets/image14.jpg" },
  { n:15, platform:"Amazon", name:"Inesore 4 Pairs Replacement Ear Tips for AirPods Pro 2nd/1st (White) | (2019/2022/2023) with Noise Reduction Hole & Built-in dust Guard Screen,Silicone, with Cleaner Pen,4 Size (XS/S/M/L)",
    price:"$7.98", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 50 名，评分 4.4/5，8,187 条评价",
    time:"采集日期 2026-12-29",
    point:"AirPods Pro 耳塞 4 对，4 个尺寸，带降噪孔和防尘网，附清洁笔。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Replacement-Generation-Portable-Reduction-Holewith/dp/B0DFWRY3KQ", img:"assets/image15.jpg" }
];
