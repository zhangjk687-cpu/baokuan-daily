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
   当前内容：2026-12-01 正刊
   ============================================================ */

var DATA_DATE = "2026-12-01";
var EDITION = "正刊";
// 面板顶栏日期、统计、下载链接都从上面两个变量读，不写死在 index.html。

var PRODUCTS = [
  { n:1, platform:"Facebook", name:"Ibex Men's Heated Work Vest",
    price:"$149.25", priceNote:"落地页实测，原价 $199.00，USD",
    sales:"投放时长 26 天（2026-11-05 至 2026-12-01），评分 4.4/5，143 条评价，In Stock；5 个加热区，6500mAh 电池，续航最长 9–10 小时",
    time:"数据时间段 2026-12-01；采集日期 2026-12-01",
    point:"五区加热的工作款背心，续航近 10 小时，防水防风，适合户外作业与冬季通勤。",
    verdict:"可以观望", vcls:"watch",
    url:"https://gobiheat.com/products/ibex-mens-5-zone-heated-workwear-vest", img:"assets/image1.jpg" },
  { n:2, platform:"Facebook", name:"ThermiVest 9 Zone Heated Vest for Men and Women",
    price:"$79.00", priceNote:"落地页实测，1 件；原价 $130.00；2 件 $69.00/件，3 件以上 $64.99/件，USD",
    sales:"投放时长 29 天（2026-11-02 至 2026-12-01）；评分/评价数页面未显示；9 个加热区，三档温控",
    time:"数据时间段 2026-12-01；采集日期 2026-12-01",
    point:"9 区加热、男女同款，轻便可机洗，一件 79 美元的入门价位，圣诞送礼定位明确。",
    verdict:"可以观望", vcls:"watch",
    url:"https://thermi-vest.com/products/thermivest-9-zone-heated-vest-for-men-and-women", img:"assets/image2.jpg" },
  { n:3, platform:"Facebook", name:"Heated Vest",
    price:"$119.99", priceNote:"落地页实测，原价 $149.99，USD",
    sales:"投放时长 11 天（2026-11-20 至 2026-12-01），评分 3.6/5，5 条评价，In Stock；男女同款，尺码 S–3XL",
    time:"数据时间段 2026-12-01；采集日期 2026-12-01",
    point:"狩猎户外品牌出品的加热背心，尺码覆盖到 3XL，适合户外与狩猎人群冬季穿着。",
    verdict:"可以观望", vcls:"watch",
    url:"https://nestedwhitetailgear.com/products/heated-vest", img:"assets/image3.jpg" },
  { n:4, platform:"TikTok", name:"Renew It Bundle by Point of View: A trio",
    price:"$97.00", priceNote:"TikTok Shop 商品页实测，USD；TokConnect 榜单价 $90.22 已变动；包邮",
    sales:"近7日营收 $55,120，环比 +378%，7 日卖出 约 611 件，280 位达人带货（TokConnect 估算，非平台官方）；商品页 4.7/5（1,795 条评价），已售 21.9K",
    time:"数据时间段 2026-11-19 至 2026-11-25；采集日期 2026-11-30",
    point:"三件套超保湿妆前护肤（Drench It＋Drip It＋Whip It），补水修护一步到位，适合干皮妆前打底。",
    verdict:"值得跟进", vcls:"follow",
    url:"https://shop.tiktok.com/us/pdp/renew-it-bundle-hydrating-skin-prep-essentials-trio/1731494000675951364", img:"assets/image4.jpg" },
  { n:5, platform:"TikTok", name:"FDR Unisex Oversized Zip-Up High Neck Fleece Hoodie Jacket",
    price:"$58.89", priceNote:"TikTok Shop 商品页实测，USD；TokConnect 榜单价 $60.61 已变动；原价 $88.56，-34%，Cyber Monday",
    sales:"近7日营收 $178,440，环比 +342%，7 日卖出 约 2.9 千件，355 位达人带货（TokConnect 估算，非平台官方）；商品页 4.7/5（343 条评价），已售 9.8K",
    time:"数据时间段 2026-11-19 至 2026-11-25；采集日期 2026-11-30",
    point:"男女同款超大廓形高领摇粒绒拉链连帽衫，复古 Y2K 街头风，保暖又百搭，TikTok 带货视频热度高。",
    verdict:"值得跟进", vcls:"follow",
    url:"https://shop.tiktok.com/us/pdp/1732596599155626462", img:"assets/image5.jpg" },
  { n:6, platform:"TikTok", name:"BISSELL Pet Hair Eraser Allergen Lift-Off Vacuum",
    price:"$149.99", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $97,490，环比 +271%，7 日卖出 约 650 件，270 位达人带货（TokConnect 估算，非平台官方）；官网同款：可拆卸升降式尘杯，SmartSeal 过敏原系统",
    time:"数据时间段 2026-11-19 至 2026-11-25；采集日期 2026-12-01",
    point:"可拆卸升降式尘杯加 HEPA 密封过敏原系统，专为宠物毛发设计，楼梯、家具、缝隙都能吸干净。",
    verdict:"值得跟进", vcls:"follow",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image6.jpg" },
  { n:7, platform:"Instagram", name:"HuntingBeam Projector Hunting Game",
    price:"$99.99", priceNote:"店铺实测，原价 $149.99，省 33%，USD",
    sales:"评分 4.8/5，412 条评价，In Stock；3 种狩猎模式，配 2 把猎枪控制器，可投射到任何墙面",
    time:"数据时间段 2026-12-01；采集日期 2026-12-01",
    point:"投影狩猎游戏，客厅墙面即变猎场，配双枪控制器，是猎人家庭的圣诞礼物爆款。",
    verdict:"可以观望", vcls:"watch",
    url:"https://thehuntingbeam.com/products/huntingbeam-projector-hunting-game", img:"assets/image7.jpg" },
  { n:8, platform:"Instagram", name:"PineGlow Smart Animated Christmas Tree Lights",
    price:"$84.00", priceNote:"店铺实测，原价 $153.00，省 45%，USD",
    sales:"页面顶部 4.8/5（5,324 条评价），评价区另显示 4.9/5（2,847 条已验证评价），两者均为页面实测、数字不一致如实并列；过去 24 小时 100+ 单；页面标注 HOT PRODUCT、LOW STOCK",
    time:"数据时间段 2026-12-01；采集日期 2026-12-01",
    point:"智能动画圣诞树灯，手机 App 可调灯效与音乐同步，圣诞季高频出现的装饰爆款。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.thepineglow.com/products/smart-animated-christmas-tree-lights", img:"assets/image8.jpg" },
  { n:9, platform:"Reddit", name:"Tree pendant with a broken tiger's eye gemstone",
    price:"$92.14", priceNote:"店铺实测，USD；店铺自动应用 CYBERMONDAY 折扣后购物车合计 $78.32，不含运费和税",
    sales:"In Stock；商品描述写 4.9 星平均评分；评价数、已售数页面未显示；宝石 47×19mm，虎眼石＋镀银铜线，手工制作，斯洛文尼亚发货，3–5 个工作日处理",
    time:"数据时间段 2026-12-01；采集日期 2026-12-01",
    point:"手工绕线生命树吊坠，天然破损虎眼石每块纹理独一无二，镀银铜线防过敏不易变色，适合做有自然质感的手工首饰礼物。",
    verdict:"可以观望", vcls:"watch",
    url:"https://jessyherc.com/products/tree-pendant-with-a-broken-tigers-eye-gemstone", img:"assets/image9.jpg" },
  { n:10, platform:"Amazon", name:"Amazon Fire TV Stick HD (newest model), free & live TV, Alexa Voice Remote, powered by the TV, effortless setup, find shows faster with Alexa+",
    price:"$15.99", priceNote:"apiguru Best Sellers 接口，USD；浏览器二次核实被 Amazon 拦截：Access restricted，未编数字",
    sales:"Best Sellers 第 9 名，评分 4.2/5，8,627 条评价（apiguru 接口今日数据）",
    time:"采集日期 2026-11-30",
    point:"高清流媒体棒，Alexa 语音遥控，免费直播电视，老电视一插就能变智能电视。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/dp/B0DJGDC3BD", img:"assets/image10.jpg" },
  { n:11, platform:"Amazon", name:"JBL Go 4 - Ultra-Portable, Waterproof and Dustproof Bluetooth Speaker, Big JBL Pro Sound with Punchy bass, 7-Hour Built-in Battery, Made in Part with Recycled Materials (Black)",
    price:"$31.95", priceNote:"apiguru Best Sellers 接口，USD；浏览器二次核实被 Amazon 拦截：Access restricted，未编数字",
    sales:"Best Sellers 第 10 名，评分 4.6/5（apiguru 接口今日数据；评价数接口未给，页面未显示）",
    time:"采集日期 2026-11-30",
    point:"超便携防水防尘蓝牙小音箱，揣兜里就能走，户外、浴室、骑行都够用。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/dp/B0CTNWBT1Z", img:"assets/image11.jpg" },
  { n:12, platform:"Amazon", name:"Horizon Group USA Slimygloop Gelli Gels, Kpop Demon Hunters Derpy Slime",
    price:"$8.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 2 名，评分 4.4/5，1,809 条评价",
    time:"数据时间段 2026-12-01；采集日期 2026-12-01",
    point:"KPop Demon Hunters 联名解压史莱姆，捏着玩的小玩具，圣诞季给孩子的小礼物正合适。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Horizon-Group-USA-Slimygloop-Satisfying/dp/B0GZ4PN8BP/ref=zg_bs_g_t", img:"assets/image12.jpg" },
  { n:13, platform:"Amazon", name:"medicube Jelly Gel Mask with Salmon DNA PDRN Pink Collagen, Plump & Hydrating",
    price:"$13.23", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 3 名，评分 4.6/5，15,458 条评价",
    time:"数据时间段 2026-12-01；采集日期 2026-12-01",
    point:"三文鱼 DNA 胶原果冻面膜，补水提亮，医美级成分走平价路线，复购口碑高。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/medicube-overnight-elasticity-hydrating-moisturizing/dp/B0DGTMR754/", img:"assets/image13.jpg" },
  { n:14, platform:"Amazon", name:"Queen Size 4 Piece Sheet Set - Comfy Breathable & Cooling Sheets - White",
    price:"$17.49", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 4 名，评分 4.5/5，468,355 条评价",
    time:"数据时间段 2026-12-01；采集日期 2026-12-01",
    point:"四件套纯色床单，透气凉爽，46 万多条评价的常青爆款，卧室刚需换季必囤。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Queen-Size-Piece-Sheet-Set/dp/B01M16WBW1/ref=zg_bs_g_home-garden_d_", img:"assets/image14.jpg" },
  { n:15, platform:"阿里国际站", name:"Adjustable Temperature Rechargeable Electric Battery Winter Outdoor Heated Gloves for Motorcycle Skiing Riding Hunting",
    price:"US $23.88–31.88（按规格/数量浮动）；1 双起订", priceNote:"",
    sales:"已售 1,647 件（搜索列表页显示 1,646 件，商品页显示 1,647 件）；商品评分 5.0（17 条评价）；供应商 Dongguan Jinlida Gloves Co., Ltd.，已验证，2 年，店铺评分 4.8/5（1,413 条），准时发货率 99.6%，响应时间 ≤1 小时",
    time:"数据时间段 2026-12-01；采集日期 2026-12-01",
    point:"三档可调温充电加热手套，摩托、滑雪、骑行、狩猎通用，1 双起订、已售超 1600 件，冬季户外刚需。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.alibaba.com/product-detail/Adjustable-Temperature-Rechargeable-Electric-Battery-Winter_1601376113182.html", img:"assets/image15.jpg" }
];
