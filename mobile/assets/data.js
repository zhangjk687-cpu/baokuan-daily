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
   当前内容：2026-12-22 正刊
   ============================================================ */

var DATA_DATE = "2026-12-22";
var EDITION = "正刊";
// 面板顶栏日期、统计、下载链接都从上面两个变量读，不写死在 index.html。

var PRODUCTS = [
  { n:1, platform:"Facebook", name:"Goodsy Wearable Heated Blanket with Sleeves",
    price:"$19.99", priceNote:"商品页实测价，1 件装，原价 $34.99，USD",
    sales:"页面显示“圣诞库存已售 86%”；评分/评价数页面未显示",
    time:"采集日期 2026-12-22",
    point:"带袖可穿戴加热毯，看书、刷手机、看电视时双手自由又全身保暖",
    verdict:"可以观望", vcls:"watch",
    url:"https://trygoodsy.com/products/wearable-heated-blanket-with-sleeves-1", img:"assets/image1.jpg" },
  { n:2, platform:"Facebook", name:"Comfrt Ember Heated Blanket",
    price:"$179", priceNote:"商品页实测价，XL 款，比较价 $219，USD",
    sales:"评分 5.0/5，234 条评价；页面显示有货可发货",
    time:"采集日期 2026-12-22",
    point:"6 档加热、双温区、10 小时自动断电的超大加热毯，整条毯子均匀发热无冷角",
    verdict:"可以观望", vcls:"watch",
    url:"https://comfrt.com/products/ember-heated-blanket", img:"assets/image2.jpg" },
  { n:3, platform:"TikTok", name:"MSMV RC Fighter Jet Plane Toy for Kids",
    price:"$28.90", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $223,480，环比 +155%，7 日卖出 约 7.7 千件，253 位达人带货（TokConnect 估算，非平台官方）；TikTok 商品卡显示 4.6★（243 条评价），12.7K 已售",
    time:"数据时间段 2026-12-12 至 2026-12-18；采集日期 2026-12-22",
    point:"遥控战斗机可做特技翻滚飞行，配灯光音效，是适合孩子上手的礼物",
    verdict:"可以观望", vcls:"watch",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image3.jpg" },
  { n:4, platform:"TikTok", name:"medicube Affordable Glow in a WEEK Set",
    price:"$78.23", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $346,620，环比 +150%，7 日卖出 约 4.4 千件，2380 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-12 至 2026-12-18；采集日期 2026-12-22",
    point:"8 件热门单品一盒集齐，一周打造水光肌的平价入门套装",
    verdict:"值得跟进", vcls:"follow",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image4.jpg" },
  { n:5, platform:"TikTok", name:"Ninja NeverDull Stainless Steel Knife System, 10-Piece",
    price:"$147.27", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $121,940，环比 +140%，7 日卖出 约 828 件，434 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-12 至 2026-12-18；采集日期 2026-12-22",
    point:"德系不锈钢 10 件套配可拆卸磨刀器，永不钝、省台面，质保 10 年以上",
    verdict:"可以观望", vcls:"watch",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image5.jpg" },
  { n:6, platform:"TikTok", name:"GOPUNE Men's Ski Snow Jacket Waterproof Insulated Fleece",
    price:"$37.99", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $167,000，环比 +132%，7 日卖出 约 4.4 千件，342 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-12 至 2026-12-18；采集日期 2026-12-22",
    point:"防水保暖加绒滑雪服，雪季户外防风防雪，保暖又轻便",
    verdict:"可以观望", vcls:"watch",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image6.jpg" },
  { n:7, platform:"TikTok", name:"Shark Steam & Scrub with Steam Blaster Technology",
    price:"$132.99", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $246,300，环比 +110%，7 日卖出 约 1.9 千件，228 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-12 至 2026-12-18；采集日期 2026-12-22",
    point:"蒸汽加旋转擦洗双效拖地，顽固污渍一遍擦净，硬地板清洁神器",
    verdict:"可以观望", vcls:"watch",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image7.jpg" },
  { n:8, platform:"TikTok", name:"2026 Women's Shoes Classic FiveFingers Black or Red",
    price:"$28.90", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $68,640，环比 +106%，7 日卖出 约 2.4 千件，71 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-12 至 2026-12-18；采集日期 2026-12-22",
    point:"五趾极简鞋贴合足形，轻量透气，户外运动和日常都能穿",
    verdict:"可以观望", vcls:"watch",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image8.jpg" },
  { n:9, platform:"TikTok", name:"Nekteck Shiatsu Foot Massager with Heat",
    price:"$50.11", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $226,410，环比 +96%，7 日卖出 约 4.5 千件，353 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-12 至 2026-12-18；采集日期 2026-12-22",
    point:"指压揉捏加加热足部按摩，缓解足部疲劳，在家就能享受足疗",
    verdict:"可以观望", vcls:"watch",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image9.jpg" },
  { n:10, platform:"TikTok", name:"Ashton Extra-Small Signature Logo Camera Crossbody Bag",
    price:"$55.20", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $73,970，环比 +95%，7 日卖出 约 1.3 千件，390 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-12 至 2026-12-18；采集日期 2026-12-22",
    point:"小巧相机斜挎包轻便百搭，出行装得下手机钥匙卡包等必需品",
    verdict:"可以观望", vcls:"watch",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image10.jpg" },
  { n:11, platform:"TikTok", name:"PUTARE Remote Control for TikTok Scrolling with Smartphone",
    price:"$26.08", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $165,300，环比 +90%，7 日卖出 约 6.3 千件，833 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-12 至 2026-12-18；采集日期 2026-12-22",
    point:"刷短视频翻页遥控器，解放双手躺着刷，追剧刷视频都省事",
    verdict:"值得跟进", vcls:"follow",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image11.jpg" },
  { n:12, platform:"TikTok", name:"Alcedo Cervical Memory Foam Pillow for Neck and Shoulder",
    price:"$32.29", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $90,020，环比 +80%，7 日卖出 约 2.8 千件，424 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-12 至 2026-12-18；采集日期 2026-12-22",
    point:"颈椎记忆棉枕贴合颈肩曲线，缓解颈部压力，睡得更舒服",
    verdict:"可以观望", vcls:"watch",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image12.jpg" },
  { n:13, platform:"Amazon", name:"Amazon Basics Full Motion Articulating TV Wall Mount, with Swivel and Tilt, for 26\" to 55\" TVs and Flat Panels up to 80 Lbs, VESA Compatible, Single Stud, Black",
    price:"$15.61", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 37 名，评分 4.6/5，62,503 条评价",
    time:"采集日期 2026-12-22",
    point:"全动式壁挂架支持 26–55 英寸电视，多角度调节、承重稳固，安装省空间",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Amazon-Basics-Motion-Articulating-Mount/dp/B01KBEOL5E", img:"assets/image13.jpg" },
  { n:14, platform:"Amazon", name:"HANYCONY Surge Protector Power Strip, 1080J, 5 Ft Braided Extension Cord | 8 Outlets 4 USB Ports(2 USB C), Outlet Extender, Flat Plug, Wall Mount, Desk Charging Station, Home Office, Dorm Room ETL",
    price:"$9.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 40 名，评分 4.8/5，70,219 条评价",
    time:"采集日期 2026-12-22",
    point:"1080J 防浪涌插排配多口多 USB，办公居家一排搞定用电安全",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Surge-Protector-Power-Strip-Extension/dp/B092J8LPWR", img:"assets/image14.jpg" },
  { n:15, platform:"阿里国际站", name:"High Quality U-Shaped Neck Shoulder Massager",
    price:"$7.62", priceNote:"商品页实测价，1–49 件档，起订量 1 件，USD/件",
    sales:"已售 6,316 件；供应商 Zhengzhou Youtai Electronic Technology Co., Ltd.，7 年，店铺评分 4.7/5（219 条）",
    time:"采集日期 2026-12-22",
    point:"U 形颈肩电动揉捏按摩器，1 件起订，适合车载家用，随时放松颈肩",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.alibaba.com/product-detail/High-Quality-U-Shaped-Neck-Shoulder_1601277443337.html", img:"assets/image15.jpg" }
];
