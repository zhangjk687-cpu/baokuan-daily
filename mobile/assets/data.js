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
   当前内容：2026-12-23 正刊
   ============================================================ */

var DATA_DATE = "2026-12-23";
var EDITION = "正刊";
// 面板顶栏日期、统计、下载链接都从上面两个变量读，不写死在 index.html。

var PRODUCTS = [
  { n:1, platform:"Facebook", name:"Women's USB Heated Shawl Wrap Wearable Electric Heating Blanket for Winter",
    price:"$39.99", priceNote:"商品页实测价，原价 $80.00，1 件，US 规格、黑色，USD",
    sales:"4.89 星，“Trusted by 61,100+ happy customers”；评价数页面未显示",
    time:"采集日期 2026-12-23",
    point:"USB 供电可穿戴加热披肩，3 档调温，柔软亲肤",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.thermalpant.com/products/womens-usb-heated-shawl-wrap-wearable-electric-heating-blanket-for-winter", img:"assets/image1.jpg" },
  { n:2, platform:"TikTok", name:"Mihugass Female Glueless Human Wig",
    price:"$69.63", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $84,880，环比 +107%，7 日卖出 约 1.2 千件，123 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-12 至 2026-12-18；采集日期 2026-12-23",
    point:"免胶水佩戴的真人发假发，蕾丝前额发际线自然，戴上就能出门",
    verdict:"可以观望", vcls:"watch",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image2.jpg" },
  { n:3, platform:"TikTok", name:"Adults' Foldable Electric Bike with Ebike Accessories",
    price:"$220.52", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $50,940，环比 +73%，7 日卖出 约 231 件，27 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-12 至 2026-12-18；采集日期 2026-12-23",
    point:"可折叠车架，收纳不占地方，胖胎通过性强，成人通勤代步都能用",
    verdict:"可以观望", vcls:"watch",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image3.jpg" },
  { n:4, platform:"TikTok", name:"BISSELL CrossWave Turbo Hard Floor and Area Rug Wet Dry",
    price:"$129.99", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $108,280，环比 +73%，7 日卖出 约 833 件，185 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-12 至 2026-12-18；采集日期 2026-12-23",
    point:"洗地吸尘二合一，硬地板和地毯都能洗，干湿两用一次搞定",
    verdict:"可以观望", vcls:"watch",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image4.jpg" },
  { n:5, platform:"TikTok", name:"CINCOM Hand Massager with Soothing Heat",
    price:"$50.36", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $212,790，环比 +72%，7 日卖出 约 4.2 千件，121 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-12 至 2026-12-18；采集日期 2026-12-23",
    point:"带加热的手部按摩器，气压揉捏放松手掌手指",
    verdict:"可以观望", vcls:"watch",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image5.jpg" },
  { n:6, platform:"TikTok", name:"Shark FlexFusion Air & Ceramic System with Air Straightener",
    price:"$218.49", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $71,440，环比 +63%，7 日卖出 约 327 件，311 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-12 至 2026-12-18；采集日期 2026-12-23",
    point:"吹风直发卷发五合一，陶瓷气流造型，干发直发一次完成",
    verdict:"可以观望", vcls:"watch",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image6.jpg" },
  { n:7, platform:"TikTok", name:"JBL Quantum 400 Wired Over-Ear Gaming Headset with Quantum",
    price:"$101.81", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $130,010，环比 +59%，7 日卖出 约 1.3 千件，2 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-12 至 2026-12-18；采集日期 2026-12-23",
    point:"有线电竞耳机，环绕声场配可拆卸通话麦克风",
    verdict:"可以观望", vcls:"watch",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image7.jpg" },
  { n:8, platform:"TikTok", name:"Donna Karan Cashmere Mist Discovery Gift Set, 0.5 Fl Oz",
    price:"$27.51", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $99,160，环比 +72%，7 日卖出 约 3.6 千件，815 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-12 至 2026-12-18；采集日期 2026-12-23",
    point:"经典羊绒雾香水发现套装，香水加止汗棒，入门试香",
    verdict:"值得跟进", vcls:"follow",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image8.jpg" },
  { n:9, platform:"TikTok", name:"Homture 10.1-inch Classic AI Digital Photo Frame",
    price:"$62.71", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $74,000，环比 +68%，7 日卖出 约 1.2 千件，393 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-12 至 2026-12-18；采集日期 2026-12-23",
    point:"10.1 英寸 AI 数码相框，手机传图，老照片能动起来",
    verdict:"可以观望", vcls:"watch",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image9.jpg" },
  { n:10, platform:"TikTok", name:"Sylstar Rechargeable USB Work Light Bar",
    price:"$32.41", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $118,050，环比 +62%，7 日卖出 约 3.6 千件，228 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-12 至 2026-12-18；采集日期 2026-12-23",
    point:"可充电折叠工作灯，COB 高亮、磁吸挂钩、挥手感应开关",
    verdict:"可以观望", vcls:"watch",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image10.jpg" },
  { n:11, platform:"TikTok", name:"Voyager Extra-Small Signature Logo Convertible Crossbody Bag",
    price:"$71.20", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $121,470，环比 +65%，7 日卖出 约 1.7 千件，367 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-12 至 2026-12-18；采集日期 2026-12-23",
    point:"经典老花小号斜挎包，手提斜挎两用",
    verdict:"可以观望", vcls:"watch",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image11.jpg" },
  { n:12, platform:"TikTok", name:"Dr.Althea 345 Cream & Mist Duo",
    price:"$29.45", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $105,390，环比 +68%，7 日卖出 约 3.6 千件，522 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-12 至 2026-12-18；采集日期 2026-12-23",
    point:"345 舒缓面霜加喷雾组合，补水镇静，全肤质可用",
    verdict:"值得跟进", vcls:"follow",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image12.jpg" },
  { n:13, platform:"Amazon", name:"Gskyer Telescope, 70mm Aperture 400mm AZ Mount Astronomical Refracting Telescope for Kids Beginners - Travel Telescope with Carry Bag, Phone Adapter and Wireless Remote.",
    price:"$84.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 47 名，评分 4.3/5，21,104 条评价",
    time:"采集日期 2026-12-23",
    point:"70mm 口径折射天文望远镜，带手机支架和便携包，儿童初学者观星入门",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Gskyer-Telescope-AZ-Astronomical-Refracting/dp/B081RJ8DW1", img:"assets/image13.jpg" },
  { n:14, platform:"Amazon", name:"Amazon Kindle Colorsoft 16 GB (2024 model) – With color display that brings covers and content to life, now highlight in color – No Ads – Black",
    price:"$169.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 49 名，评分 4.5/5，3,308 条评价",
    time:"采集日期 2026-12-23",
    point:"彩色墨水屏电子书阅读器，封面内容都彩色显示，还能彩色高亮做笔记",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Amazon-Kindle-Colorsoft/dp/B0CGVSKR1G", img:"assets/image14.jpg" },
  { n:15, platform:"阿里国际站", name:"Electric Blanket Full Size Soft Ribbed Flannel to Sherpa Reversible Heated Blanket, 10 Heating Settings",
    price:"US $10.00/件", priceNote:"起订量 10 件；样品 US $20.00/件，1 件起",
    sales:"已售 5,978 件；商品评价暂无（页面显示“暂无评价”）；供应商 Hangzhou Sine Textile Co., Ltd.，评分 4.8/5（166 条评价），8 年，线上年收入 US $1M–$2M，准时发货率 100%",
    time:"采集日期 2026-12-23",
    point:"全尺寸罗纹法兰绒至夏尔巴双面可逆电热毯，10 档加热设置",
    verdict:"值得跟进", vcls:"follow",
    url:"https://www.alibaba.com/product-detail/Electric-Blanket-Full-Size-Soft-Ribbed_1601097366905.html", img:"assets/image15.jpg" }
];
