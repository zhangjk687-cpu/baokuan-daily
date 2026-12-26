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
   当前内容：2026-12-27 正刊
   ============================================================ */

var DATA_DATE = "2026-12-27";
var EDITION = "正刊";
// 面板顶栏日期、统计、下载链接都从上面两个变量读，不写死在 index.html。

var PRODUCTS = [
  { n:1, platform:"Facebook", name:"Dodoradoya 猫爪宠物投影玩具",
    price:"$79.99", priceNote:"商品页价，原价 $159.99",
    sales:"页面未显示",
    time:"采集日期 2026-12-27",
    point:"猫爪造型图案投影灯，USB 供电、内置 USB 线，投射移动图案供猫追逐；页面注明是投影灯而非激光玩具。",
    verdict:"可以观望", vcls:"watch",
    url:"https://m.eigoods.com/funnel/discover-c-at-paw-pet-laser-t-oy-1-cp", img:"assets/image1.jpg" },
  { n:2, platform:"Facebook", name:"Xlaserlab X1 Pro | 3-in-1 Laser Welder, Cleaner & Cutter",
    price:"$3,499.99", priceNote:"商品页价，Standard Kit / US Plug；原价 $3,999.99",
    sales:"页面未显示",
    time:"采集日期 2026-12-27",
    point:"一台三合一激光机可焊接、切割、清洁，配触屏与一键预设，适合车间/车库使用。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.xlaserlab.com/products/xlaserlab-x1-pro-laser-welder-cleaner-cutter", img:"assets/image2.jpg" },
  { n:3, platform:"Facebook", name:"FLUX beamo II 30W Desktop CO2 Laser Cutter",
    price:"$1,590.00", priceNote:"商品页价，原价 $1,690.00",
    sales:"页面未显示；商品页写明 Ship in 2 weeks",
    time:"采集日期 2026-12-27",
    point:"30W CO2 桌面激光切割机，可切全色亚克力，750mm/s 高速、一键相机预览、内置自动对焦。",
    verdict:"可以观望", vcls:"watch",
    url:"https://shop.flux3dp.com/products/flux-beamo-ii-30w-desktop-co2-laser-cutter", img:"assets/image3.jpg" },
  { n:4, platform:"TikTok", name:"Dr.G Glass Skin Ritual Set",
    price:"$89.99", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $88,460，环比 +121%，7 日卖出 约 983 件，241 位达人带货（TokConnect 估算，非平台官方）；TikTok Shop 店铺页：4.8 分、累计 5.7K 售出",
    time:"数据时间段 2026-12-17 至 2026-12-23；采集日期 2026-12-27",
    point:"7 件装韩式护肤套装，含 R.E.D 洁面、亮白去角质凝胶/棉片、R.E.D 精华面霜与黑蜗牛视黄醇安瓶面霜，早晚一步到位打造玻璃肌。",
    verdict:"可以观望", vcls:"watch",
    url:"https://shop.tiktok.com/us/pdp/dr-g-glass-skin-ritual-set-7-pc-k-beauty-routine-vegan-cruelty-free/1732798215057806032", img:"assets/image4.jpg" },
  { n:5, platform:"TikTok", name:"5-in-1 Portable Car Jump Starter",
    price:"$90.99", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $195,630，环比 +105%，7 日卖出 约 2.1 千件，19 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-17 至 2026-12-23；采集日期 2026-12-27",
    point:"4000A 强劲搭电可启动 10L 柴油车、单次充电可启动 60 多次，还带反接保护与手电/爆闪/SOS 应急灯。",
    verdict:"可以观望", vcls:"watch",
    url:"https://us.gooloo.com/products/gp4000-jump-starter", img:"assets/image5.jpg" },
  { n:6, platform:"TikTok", name:"The 2027 Big A## Planner",
    price:"$33.38", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $69,770，环比 +103%，7 日卖出 约 2.1 千件，256 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-17 至 2026-12-23；采集日期 2026-12-27",
    point:"13 个月超大手帐（2026 年 12 月至 2027 年 12 月），合上 11×14 英寸、展开 22×14 英寸如桌面台历，附 100 张彩色贴纸与 365 天一览迷你日历页。",
    verdict:"可以观望", vcls:"watch",
    url:"https://thebigasscalendar.com/products/the-big-a-planner", img:"assets/image6.jpg" },
  { n:7, platform:"TikTok", name:"Merach Multi-functional Ab Exercise Board",
    price:"$31.25", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $60,180，环比 +70%，7 日卖出 约 1.9 千件，141 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-17 至 2026-12-23；采集日期 2026-12-27",
    point:"分体式多功能健腹板，带 15 磅回弹阻力带与加厚护膝垫，可练腹、背、肩、腿，可折叠收纳。",
    verdict:"可以观望", vcls:"watch",
    url:"https://merachfit.com/products/merach-multi-functional-abdominal-board-pro", img:"assets/image7.jpg" },
  { n:8, platform:"TikTok", name:"Shark Navigator Deluxe Upright Vacuum",
    price:"$170.30", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $129,940，环比 +68%，7 日卖出 约 763 件，140 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-17 至 2026-12-23；采集日期 2026-12-27",
    point:"可拆卸 Lift-Away 机身、HEPA 过滤加防过敏全密封、灵活转向，地毯硬地板与宠物毛发深层清洁。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.sharkninja.com/shark-navigator-lift-away-deluxe-upright-vacuum/NV360.html", img:"assets/image8.jpg" },
  { n:9, platform:"TikTok", name:"The Micro Infusion System",
    price:"$82.29", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $89,450，环比 +64%，7 日卖出 约 1.1 千件，305 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-17 至 2026-12-23；采集日期 2026-12-27",
    point:"透明精华瓶配微针印章头，家用微针导入护肤，提亮紧致。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.cultbeauty.com/p/qure-micro-infusion-system-3-month-supply/15397849/", img:"assets/image9.jpg" },
  { n:10, platform:"TikTok", name:"Eureka WhirlWind Bagless Canister Vacuum Cleaner 2.5L",
    price:"$48.09", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $106,040，环比 +38%，7 日卖出 约 2.2 千件，292 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-17 至 2026-12-23；采集日期 2026-12-27",
    point:"2.5L 大尘盒无袋设计，轻量机身配软管、加长杆与地板吸头，地毯硬地板两用。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/dp/B07GB4S9H5", img:"assets/image10.jpg" },
  { n:11, platform:"Instagram", name:"Owala FreeSip — Out of the Blue / Stainless Steel / 24oz",
    price:"$29.99", priceNote:"官网商品页价",
    sales:"页面未显示",
    time:"采集日期 2026-12-27",
    point:"一按开合、防漏的吸管+大口二合一 FreeSip 吸嘴，直立吸饮、倾斜畅饮都方便。",
    verdict:"可以观望", vcls:"watch",
    url:"https://checkout.owalalife.com/products/freesip", img:"assets/image11.jpg" },
  { n:12, platform:"Instagram", name:"Owala SmoothSip Slider — Peach of Mind / Stainless Steel / 20oz",
    price:"$29.99", priceNote:"官网商品页价",
    sales:"页面未显示",
    time:"采集日期 2026-12-27",
    point:"防漏滑盖咖啡杯，冷热饮皆宜、适配杯架，顺滑出水口适合日常通勤喝咖啡。",
    verdict:"可以观望", vcls:"watch",
    url:"https://checkout.owalalife.com/products/smoothsip-slider", img:"assets/image12.jpg" },
  { n:13, platform:"Reddit", name:"BOOX Palma 3",
    price:"$339.99", priceNote:"官网商品页价",
    sales:"页面未显示（官网未显示评分/评价数）",
    time:"采集日期 2026-12-27",
    point:"6.13 英寸墨水屏手机，护眼大屏可装安卓应用，兼顾阅读与轻办公。",
    verdict:"可以观望", vcls:"watch",
    url:"https://shop.boox.com/products/palma3", img:"assets/image13.jpg" },
  { n:14, platform:"Reddit", name:"ANBERNIC RG 47G1",
    price:"$149.99", priceNote:"官网商品页价，4GB+64GB，Pika Yellow",
    sales:"页面未显示",
    time:"采集日期 2026-12-27",
    point:"竖屏复古掌机，6 英寸 1080p 大屏、霍尔摇杆与双扬声器，专为竖屏街机游戏设计。",
    verdict:"可以观望", vcls:"watch",
    url:"https://anbernic.com/products/rg-47g1", img:"assets/image14.jpg" },
  { n:15, platform:"阿里国际站", name:"Multi-functional Electric Stainless Steel Vacuum Food Sealer (YUMYTH VS6607B)",
    price:"$25.00", priceNote:"商品页价，2–499 件区间价；样品价 $30.00",
    sales:"已售 631 件，商品评分 5.0（1 条评价）；供应商 Yumyth Electronic Tech Co., Ltd. 评分 4.7/5.0（144 条），9 年供应商",
    time:"采集日期 2026-12-27",
    point:"不锈钢真空封口机带卷袋存储功能，LED 指示灯、家用封口保鲜。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.alibaba.com/product-detail/Multi-functional-Electric-Stainless-Steel-Vacuum_1601707130810.html", img:"assets/image15.jpg" }
];
