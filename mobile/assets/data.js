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
   当前内容：2026-12-12 正刊
   ============================================================ */

var DATA_DATE = "2026-12-12";
var EDITION = "正刊";
// 面板顶栏日期、统计、下载链接都从上面两个变量读，不写死在 index.html。

var PRODUCTS = [
  { n:1, platform:"Facebook", name:"LEVIDE Knee Companion 2.0（红光加热振动护膝）",
    price:"$129.99", priceNote:"原价 $229.99，1 件套装；levidecupp.com 官网",
    sales:"评分 4.8/5，6,328 条评价；页面称已售 100,000+",
    time:"数据时间段 2026-12-12；采集日期 2026-12-12",
    point:"无绳护膝集加热、振动与红光于一体，Type-C 充电、续航 2–5 小时，膝盖酸胀在家自己护理。",
    verdict:"可以观望", vcls:"watch",
    url:"https://levidecupp.com/products/levide%E2%84%A2-red-light-therapy-panel", img:"assets/image1.jpg" },
  { n:2, platform:"Facebook", name:"Moschino Toy 2 Gummy Eau de Parfum 3.4 oz（Moschino 小熊软糖香水）",
    price:"$96.00", priceNote:"Ulta 商品页",
    sales:"评分 5 星，4 条评价；已售数页面未显示；在售可寄送",
    time:"数据时间段 2026-12-12；采集日期 2026-12-12",
    point:"Moschino 标志性小熊瓶身的软糖香调淡香精，3.4 盎司大瓶装，甜香不腻、摆在梳妆台也好看。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.ulta.com/p/toy-2-gummy-eau-de-parfum-pimprod2062721?sku=2664087", img:"assets/image2.jpg" },
  { n:3, platform:"Facebook", name:"GroundingWell Earthing Bedsheet（GroundingWell 接地床单 Twin）",
    price:"$99.90", priceNote:"原价 $199，Twin；groundingwell.com 官网",
    sales:"评分 4.9/5，2,251 条评价；已售数页面未显示",
    time:"数据时间段 2026-12-12；采集日期 2026-12-12",
    point:"带导电纤维的接地床单，睡觉时连接地面，海外养生圈正火的睡眠新玩法。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.groundingwell.com/products/groundingwell-bedsheet", img:"assets/image3.jpg" },
  { n:4, platform:"TikTok", name:"SKIL Twist 2.0 Rechargeable Cordless 4V Electric Screwdriver",
    price:"$19.92", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $68,930，环比 +134%，7 日卖出 约 3.5 千件，457 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-01 至 2026-12-07；采集日期 2026-12-12",
    point:"4V 无绳电螺丝刀，机头可锁 0°/22.5°/45° 钻进狭窄角落，三档扭矩、带 LED 照明、USB-C 充电，家里小修小装一支搞定。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.skil.com/products/twist-rechargeable-4v-screwdriver-sd5619", img:"assets/image4.jpg" },
  { n:5, platform:"TikTok", name:"WMP Eyewear Astra Cat-Eye Sunglasses for Women",
    price:"$38.59", priceNote:"TokConnect 榜单价，TikTok Shop，USD；官网同款 $49.00",
    sales:"近7日营收 $64,790，环比 +124%，7 日卖出 约 1.7 千件，428 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-01 至 2026-12-07；采集日期 2026-12-12",
    point:"立体雕刻猫眼框太阳镜，平面镜片、利落边角，4 个配色，凹造型和遮阳两不误。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.wmpeyewear.com/products/astra", img:"assets/image5.jpg" },
  { n:6, platform:"TikTok", name:"Medcursor Cordless Hand Massager with heat- Rechargeable",
    price:"$37.89", priceNote:"TokConnect 榜单价，TikTok Shop，USD；官网同款 $69.99，原价 $89.99",
    sales:"近7日营收 $140,990，环比 +117%，7 日卖出 约 3.7 千件，98 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-01 至 2026-12-07；采集日期 2026-12-12",
    point:"加热加气压压缩的手部按摩器，无绳可充电，打字打游戏手酸了套上按一按。",
    verdict:"可以观望", vcls:"watch",
    url:"https://medcursor.com/products/hand-massager-with-heat-and-compression", img:"assets/image6.jpg" },
  { n:7, platform:"TikTok", name:"Fanttik F2 Master Mini Cordless Rotary Tool Kit for 3D（跨平台替补 X 缺口）",
    price:"$56.32", priceNote:"TokConnect 榜单价，TikTok Shop，USD；官网 $55.99，原价 $94.99",
    sales:"近7日营收 $64,150，环比 +107%，7 日卖出 约 1.1 千件，212 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-01 至 2026-12-07；采集日期 2026-12-12",
    point:"无绳迷你旋转工具套装，打磨、雕刻、抛光、3D 打印修边一支搞定，手作党神器。",
    verdict:"可以观望", vcls:"watch",
    url:"https://fanttik.com/products/fanttik-f2-master-mini-cordless-rotary-tool-kit", img:"assets/image7.jpg" },
  { n:8, platform:"TikTok", name:"Sweetcrispy Aluminium LED Backlit Arched Floor Standing Mirror（跨平台替补 X 缺口）",
    price:"$81.04", priceNote:"TokConnect 榜单价，TikTok Shop，USD；官网 64×21 英寸拱形款 $94.99，原价 $149.99",
    sales:"近7日营收 $51,710，环比 +114%，7 日卖出 约 638 件，812 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-01 至 2026-12-07；采集日期 2026-12-12",
    point:"铝框拱形全身镜带三色 LED 灯带，10 档亮度、防雾、人体感应，化妆穿搭光线拉满。",
    verdict:"值得跟进", vcls:"follow",
    url:"https://www.sweetcrispy.com/products/sweetcrispy-tri-colour-led-illuminated-mirror-for-indoors-1", img:"assets/image8.jpg" },
  { n:9, platform:"Instagram", name:"Our Place Dream Cooker（多功能电饭煲）",
    price:"$169.00", priceNote:"原价 $199；fromourplace.com 官网，四色同价",
    sales:"评分 4.6/5，550 条评价；已售数页面未显示",
    time:"数据时间段 2026-12-12；采集日期 2026-12-12",
    point:"一体式多功能电饭煲，煮饭炖汤一锅搞定，颜值高、摆台面不占地，懒人厨房新宠。",
    verdict:"可以观望", vcls:"watch",
    url:"https://fromourplace.com/products/dream-cooker", img:"assets/image9.jpg" },
  { n:10, platform:"Instagram", name:"HexClad Hybrid Small Baking Sheet, 2-pk（HexClad 混合小烤盘 2 件套）",
    price:"$159.00", priceNote:"hexclad.com 官网",
    sales:"评分 5 星，3 条评价；已售数页面未显示",
    time:"数据时间段 2026-12-12；采集日期 2026-12-12",
    point:"HexClad 标志性六角纹混合烤盘 2 件套，受热均匀、不易粘，烤蔬菜烤鸡翅都利索。",
    verdict:"可以观望", vcls:"watch",
    url:"https://hexclad.com/products/hybrid-small-baking-sheet-2-pk", img:"assets/image10.jpg" },
  { n:11, platform:"Amazon", name:"Apple 2019 iPad 7th Gen (10.2-inch, Wi-Fi, 32GB) Silver (Renewed)",
    price:"$95.20", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 33 名，评分 4.0/5，3,358 条评价",
    time:"采集日期 2026-12-12",
    point:"10.2 英寸 iPad 第 7 代翻新机，32GB Wi-Fi 版，刷剧、看课、给孩子上网课都够用，翻新价只要新机零头。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Apple-iPad-10-2-Inch-Wi-Fi-32GB/dp/B083C567C3", img:"assets/image11.jpg" },
  { n:12, platform:"Amazon", name:"KODAK Step Instant Smartphone Photo Printer, Portable Mini Color Wireless Mobile Printer, Zink 2x3” (5.1x7.5 cm) Sticky-Back Photos, Bluetooth Compatible with iOS & Android Devices, Editing App, White",
    price:"$79.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 43 名，评分 4.4/5，20,812 条评价",
    time:"采集日期 2026-12-12",
    point:"手机照片即拍即印的口袋打印机，Zink 2×3 英寸背胶相纸、蓝牙连 iOS/安卓、配编辑 App，手账和聚会合影随手贴。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Wireless-Printer-Compatible-Android-Bluetooth/dp/B08C72V1LB", img:"assets/image12.jpg" },
  { n:13, platform:"Amazon", name:"SHOKZ New OpenRun Pro 2 Bone Conduction Headphones（跨平台替补 Reddit 缺口）",
    price:"$124.95", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 50 名，评分 4.3/5，9,849 条评价",
    time:"采集日期 2026-12-12",
    point:"骨传导开放式运动耳机，不堵耳朵也能听清，跑步骑行更安全，防汗贴合、带智能麦克风。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/SHOKZ-New-OpenRun-Pro-Comfortable/dp/B0D2HKCMBP", img:"assets/image13.jpg" },
  { n:14, platform:"Amazon", name:"Anker soundcore 2 Portable Bluetooth Speaker（跨平台替补 Reddit 缺口）",
    price:"$28.48", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 46 名，评分 4.5/5，160,326 条评价",
    time:"采集日期 2026-12-11；本期采集日期 2026-12-12",
    point:"12W 立体声便携蓝牙音箱，24 小时续航、IPX7 防水，浴室户外旅行随身带，16 万评价口碑款。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/soundcore-Portable-Bluetooth-Speaker-Playtime/dp/B01MTB55WH", img:"assets/image14.jpg" },
  { n:15, platform:"阿里国际站", name:"1.8L Multifunctional Portable Electric Lunch Box（1.8L 便携电热饭盒）",
    price:"$9.00", priceNote:"1–999 件；≥1,000 件 $8.00，样品 $10.90；阿里国际站商品页",
    sales:"已售 575 件，商品评分页面未显示；1 件起订；供应商 Zhongshan Abbeo Electrical Appliances Co., Ltd.，4 年供应商，店铺评分 4.9/5（18 条评价）",
    time:"数据时间段 2026-12-12；采集日期 2026-12-12",
    point:"1.8L 便携电热饭盒，插电加热、办公室宿舍热饭神器，1 件起订、已售 575 件。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.alibaba.com/product-detail/1-8L-Multifunctional-Portable-Electric-Lunch_1601445470159.html", img:"assets/image15.jpg" }
];
