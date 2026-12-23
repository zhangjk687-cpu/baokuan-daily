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
   当前内容：2026-12-24 正刊
   ============================================================ */

var DATA_DATE = "2026-12-24";
var EDITION = "正刊";
// 面板顶栏日期、统计、下载链接都从上面两个变量读，不写死在 index.html。

var PRODUCTS = [
  { n:1, platform:"Facebook", name:"Solheel Thermacool",
    price:"$199.99", priceNote:"Renpho 官网目录实测，USD；广告文案称 $179.99 为年度最低价，与官网价不一致，以官网为准",
    sales:"评分、评价数、已售数页面未显示；广告文案称 3 档加热最高 131°F、3 档制冷、3 档揉捏、5 档气压",
    time:"采集日期 2026-12-24",
    point:"冷热双模式足部按摩，3 档加热最高 131°F、3 档制冷，配合 3 档揉捏与 5 档气压，缓解足部疲劳与肿胀。",
    verdict:"可以观望", vcls:"watch",
    url:"https://renpho.com/products/solheel-thermacool-foot-massager", img:"assets/image1.jpg" },
  { n:2, platform:"Facebook", name:"SoFyre Rodent Repellent Pouches",
    price:"$29.99", priceNote:"原价 $89，66% OFF；1 包/12 只装；商品页实测",
    sales:"商品页评分 4.9 星（页面另一处写 4.8/5，4000+ 验证顾客）；评价总数页面未显示；60 天退款保证，室内外可用",
    time:"采集日期 2026-12-24",
    point:"植物精油配方驱鼠包，薄荷、肉桂、迷迭香等天然成分，安全无毒、适合有宠物和儿童的家庭；室内外、车库、阁楼、储物间都能放，一包 12 只装。",
    verdict:"可以观望", vcls:"watch",
    url:"https://sofyre.com/pages/protection-plan", img:"assets/image2.jpg" },
  { n:3, platform:"Facebook", name:"Envi 120v Plug-in Electric Panel Wall Heater - 500 Watts - 3rd Gen (LE5012P)",
    price:"$159.96", priceNote:"原价 $199.95；商品页实测",
    sales:"商品页 4.68/5 星，623 条评价（评价区另显示 4.7 星、623 条评价）；商品页宣称 300,000+ 满意顾客；有库存，当日发货",
    time:"采集日期 2026-12-24",
    point:"500 瓦插电式壁挂电暖器，纤薄面板不占地，内置恒温器控温省电；运行安静、表面安全低温，适合卧室、浴室、办公室等小空间取暖。",
    verdict:"可以观望", vcls:"watch",
    url:"https://eheat.com/products/envi-120v-plug-in-electric-panel-wall-heater-3rd-generation", img:"assets/image3.jpg" },
  { n:4, platform:"Facebook", name:"BIQU Panda Breath V1.1.2 Smart Heater & Air Purifier for 3D Printer",
    price:"$158.00", priceNote:"原价 $169.00；商品页实测，页面标记货币 USD",
    sales:"商品页评分页面未显示；广告在投 23 天；商品页标注圣诞促销最高 5 折、满 $59 免邮、30 天退货、180 天质保",
    time:"采集日期 2026-12-24",
    point:"为 3D 打印机设计的智能加热与空气净化一体机，打印时加热腔体、过滤有害气味与颗粒；兼容多种机型，可加滤芯套装。",
    verdict:"可以观望", vcls:"watch",
    url:"https://biqu.equipment/products/biqu-panda-breath-v1-1-2", img:"assets/image4.jpg" },
  { n:5, platform:"TikTok", name:"Mamushow V Part Wigs With Invisible Strap Drawstring 100%",
    price:"$64.57", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $76,450，环比 +72%，7 日卖出 约 1.2 千件，190 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-12 至 2026-12-18；采集日期 2026-12-24",
    point:"100% 真人原生发，无蕾丝、无需胶水，抽绳调节、零技巧零留发，新手也能快速佩戴；可染色、可造型，自然黑色，10–30 英寸、多纹理可选。",
    verdict:"可以观望", vcls:"watch",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image5.jpg" },
  { n:6, platform:"TikTok", name:"Holiday Haul Onail Tornado Professional Nail Dust Collector",
    price:"$90.91", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $51,910，环比 +72%，7 日卖出 约 571 件，1094 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-12 至 2026-12-18；采集日期 2026-12-24",
    point:"龙卷风眼空气动力学设计，360°环绕吸附甲尘，吸尘效果比普通吸尘器提升 1–2 倍；随单附赠 30 张一次性滤网，让美甲工作台更干净卫生。",
    verdict:"值得跟进", vcls:"follow",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image6.jpg" },
  { n:7, platform:"Instagram", name:"Zuno",
    price:"$24.99", priceNote:"原价 $49.99，50% OFF；店铺实测",
    sales:"该 Reels 49.8K 点赞、261 条评论、815 次转发、1,159 次分享；店铺商品页 4.9/5，118 条评价",
    time:"采集日期 2026-12-24",
    point:"40 秒快速榨汁，食品级四叶刀片与 1200mAh 电池，粉色便携杯身，果汁、奶昔、冰沙随时随地做。",
    verdict:"可以观望", vcls:"watch",
    url:"https://myzunoshop.com/", img:"assets/image7.jpg" },
  { n:8, platform:"Instagram", name:"Ninja CREAMi XL Deluxe 11-in-1 Ice Cream Maker, Pink Peppercorn（型号 NC601PK）",
    price:"$199.99", priceNote:"原价 $249.99；官网实测",
    sales:"该 Reels 3,554 点赞、56 条评论；官网商品页 4.0 星，423 条评价；页面标注“Low stock, likely to sell out”（低库存）",
    time:"采集日期 2026-12-24",
    point:"11 合 1 大容量冰淇淋机，一键制作冰淇淋、雪葩、奶昔、意式冰淇淋等 11 种甜品；粉色新色，容量比普通款大 2 倍，适合全家分享。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.sharkninja.com/ninja-creami-xl-deluxe-11-in-1-ice-cream-maker-pink-peppercorn/NC601PK.html?dwvar_NC601PK_color=fbc9dc", img:"assets/image8.jpg" },
  { n:9, platform:"Instagram", name:"Muse Charm by Meta",
    price:"$299", priceNote:"起售价；官网实测，页面标记货币 USD",
    sales:"评分、评价数、已售数页面未显示；预计送达 2026 年 12 月 28 日（周一），门店自提 12 月 23 日（周三）可取；含 12 个月免费蜂窝服务（Verizon 5G）",
    time:"采集日期 2026-12-24",
    point:"可穿戴 AI 助手与录音笔，戴在身上随时提问、记录与提醒；内置蜂窝网络，续航最长 24 小时，指纹解锁保护隐私。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.meta.com/muse-charm/charm/", img:"assets/image9.jpg" },
  { n:10, platform:"Reddit", name:"Nextmug (14 oz.) Temperature-Controlled Self Heating Mug",
    price:"$89.95", priceNote:"原价 $129.95，30% OFF；官网实测；Reddit 帖子写亚马逊价 $90、31% OFF，基本一致",
    sales:"帖子 2 赞、4 条评论（r/deals 为 6.6K 成员小社区）；官网商品页 4.2 星，5,186 条评价；预计 12 月 29 日送达",
    time:"采集日期 2026-12-24",
    point:"自加热温控马克杯，一键三档温控（Warm 130°F / Hot 140°F / Piping 150°F），带盖保温 4 小时以上；无需手机 App，电量低时自动提醒充电。",
    verdict:"可以观望", vcls:"watch",
    url:"https://nextmug.com/products/nextmug", img:"assets/image10.jpg" },
  { n:11, platform:"Reddit", name:"Powerbeats Pro 2 – Wireless Sport Earbuds with Ear Hooks（Beats）",
    price:"$179.99", priceNote:"原价 $249.99；官网实测；Reddit 帖子写 $180、28% OFF，一致",
    sales:"帖子 2 赞、0 条评论；官网商品页评分页面未显示；帖子称 28% OFF",
    time:"采集日期 2026-12-24",
    point:"无线运动耳机配耳挂设计，内置心率监测，主动降噪与通透模式，单次续航最长 45 小时；IPX4 防汗防水，苹果 H2 芯片，适合运动佩戴。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.beatsbydre.com/earbuds/powerbeats-pro-2", img:"assets/image11.jpg" },
  { n:12, platform:"Amazon", name:"Roku TV Replacement Remote Control (Official Manufacturer Product) | Simple Setup & Pre-Set App Shortcuts - Compatible with RokuTV & Brand Partner TV Models Only (Not Roku Players)",
    price:"$9.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 48 名，评分 4.6/5，13,414 条评价",
    time:"采集日期 2026-12-24",
    point:"Roku 官方原厂替换遥控，适配所有 Roku TV 型号（TCL、海信、飞利浦、夏普等），一步设置即开即用；带电视电源、音量、静音键和热门流媒体一键直达，附 2 节 AAA 电池。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Roku-Official-Manufacturer-Controls-Shortcuts/dp/B0CQF6T2K1", img:"assets/image12.jpg" },
  { n:13, platform:"Amazon", name:"Alpha Grillers Meat Thermometer Digital, Stocking Stuffers Gifts for Men | 1-2 Second Ultra-Fast Response Time, Bright Backlit Display, Waterproof (IP67), Pre-Calibrated & Ready to Use",
    price:"$14.97", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 10 名，评分 4.8/5，94,240 条评价",
    time:"采集日期 2026-12-24",
    point:"1–2 秒极速测温，出厂预校准并附肉类温度表，带明亮蓝色背光大屏，IP67 防水可直接水洗；适用于烧烤、烤箱、空气炸锅、油炸及烘焙等多种场景，可测肉类、液体和糖果温度。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Alpha-Grillers-Thermometer-Ultra-Fast-Pre-Calibrated/dp/B00S93EQUK", img:"assets/image13.jpg" },
  { n:14, platform:"Amazon", name:"Levoit Top Fill Humidifiers for Bedroom, 2.5L Tank for Large Room, 25dB | Easy to Fill & Clean, Quiet Cool Mist Air Humidifier for Home Baby Nursery & Plants, Auto Shut-off for Safety, 25H Lasting",
    price:"$29.76", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 11 名，评分 4.4/5，60,936 条评价",
    time:"采集日期 2026-12-24",
    point:"2.5L 大水箱顶部加水，低档最长续航 25 小时；26–28dB 超静音、360°旋转喷嘴、缺水自动断电，BPA 材质，卧室与婴儿房适用。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Levoit-Fill-Humidifiers-Bedroom-Large/dp/B0C2C9NHZW", img:"assets/image14.jpg" },
  { n:15, platform:"阿里国际站", name:"LOVFE 400ml USB Rechargeable Electric Personal Blender Mini Portable Fresh Juice Juicer Mixer",
    price:"US$3.16", priceNote:"1-4 件，原价 US$3.51，-10%；5-49 件 US$3.08；50 件以上 US$2.92；商品页实测",
    sales:"商品页评分 4.3/5（41 条评价）、已售 1,578 件；供应商 Taizhou Hongmei Home Products Co., Ltd.，店铺评分 4.3/5（945），准时发货率 99.4%，响应时间 ≤4 小时，线上营收 US$100K—$200K。注：搜索列表页对该款显示 4.3/5.0（483）和已售 1,578 件，评价数与商品页的 41 条不一致，以商品页为准。",
    time:"采集日期 2026-12-24",
    point:"400ml 迷你便携榨汁机，USB 充电、1500mAh 电池，40W 功率、21000 转，6 叶不锈钢刀片，9 秒快速榨汁；起订量 1 件。",
    verdict:"值得跟进", vcls:"follow",
    url:"https://www.alibaba.com/product-detail/LOVFE-400ml-Usb-Rechargeable-Electric-Personal_1601214908312.html", img:"assets/image15.jpg" }
];
