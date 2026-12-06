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
   当前内容：2026-12-07 正刊
   ============================================================ */

var DATA_DATE = "2026-12-07";
var EDITION = "正刊";
// 面板顶栏日期、统计、下载链接都从上面两个变量读，不写死在 index.html。

var PRODUCTS = [
  { n:1, platform:"Facebook", name:"Brick Blaster",
    price:"$39.99", priceNote:"原价 $79.99，官网首页核到",
    sales:"广告状态 Active，投放 2026-11-20 至 2026-12-07（17 天）；落地页评分 4.8、200 条评价",
    time:"数据时间段 2026-11-20–2026-12-07；采集日期 2026-12-07",
    point:"积木发射玩具枪，FB 广告在投 17 天，落地页 4.8 分、200 条评价，圣诞玩具季热推款。",
    verdict:"可以观望", vcls:"watch",
    url:"https://brickblaster.co/", img:"assets/image1.jpg" },
  { n:2, platform:"TikTok", name:"medicube Kojic Acid Turmeric Vita Capsule Cream, 1.86 oz",
    price:"$22.00", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $83,180，环比 +473%，7 日卖出 约 3.8 千件，497 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-11-23 至 2026-11-29；采集日期 2026-12-07",
    point:"曲酸+姜黄胶囊面霜，主打提亮淡斑，TikTok 美妆赛道 7 日营收 $83,180，环比 +473%，497 位达人带货。",
    verdict:"值得跟进", vcls:"follow",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image2.jpg" },
  { n:3, platform:"TikTok", name:"KitchenAid 5.5qt Bowl Lift Stand Mixer with 5.5 qt Capacity",
    price:"$299.98", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $223,790，环比 +438%，7 日卖出 约 746 件，454 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-11-23 至 2026-11-29；采集日期 2026-12-07",
    point:"5.5 夸脱升降碗式厨师机，烘焙刚需大单品，7 日营收 $223,790，环比 +438%，454 位达人带货。（图为 Target 商品页 KSM55 同款）",
    verdict:"值得跟进", vcls:"follow",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image3.jpg" },
  { n:4, platform:"Instagram", name:"The Bunker Club Driver Series Endurance Racing Pink Golf Bag",
    price:"HK$4,662.00", priceNote:"官网标价，HKD",
    sales:"IG 帖子 604 likes；商品页在售（未售罄）",
    time:"数据时间段 2026-11-23–2026-12-07；采集日期 2026-12-07",
    point:"粉色高尔夫球包，IG 帖子 604 赞，高端运动装备，港币标价 HK$4,662。",
    verdict:"可以观望", vcls:"watch",
    url:"https://thebunkerclub.com/products/the-bunker-club-driver-series-endurance-pink-golf-bag?_pos=1&_sid=39520d59a&_ss=r", img:"assets/image4.jpg" },
  { n:5, platform:"Instagram", name:"Selkirk All Day Men's Pickleball Shoes（Sunburst Sand 配色）",
    price:"$178", priceNote:"商品页核到",
    sales:"IG 置顶帖 147 likes、2 comments；商品页 5.0 分、1 条评价；买一双赠价值 $60 的 Renew 恢复鞋",
    time:"数据时间段 2026-11-24–2026-12-07；采集日期 2026-12-07",
    point:"匹克球鞋，全场稳定不牺牲舒适，IG 置顶帖 147 赞，官网 5.0 分，买一赠 $60 恢复鞋。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.selkirk.com/products/selkirk-mens-all-day-pickleball-shoe?variant=67789233651814&_pos=1&_sid=8be004abb&_ss=r", img:"assets/image5.jpg" },
  { n:6, platform:"Reddit", name:"iFixit Mako Driver Kit: 64 Precision Bits",
    price:"$33.96", priceNote:"原价 $39.95，15% off，iFixit 官网商品页核到",
    sales:"Reddit 热帖 589 upvotes、88 comments；商品页 4.9 分、1,059 条评价（注：该帖为讨论帖、帖内无站外购买链接，价格在 iFixit 官网核实）",
    time:"数据时间段 2026-12-02–2026-12-07；采集日期 2026-12-07",
    point:"64 精密批头螺丝刀套装，r/BuyItForLife 热帖 589 赞，官网 4.9 分、1,059 条评价，修理工必备。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.ifixit.com/products/mako-driver-kit-64-precision-bits", img:"assets/image6.jpg" },
  { n:7, platform:"Amazon", name:"YISHU 6Ft Surge Protector Power Strip with 8 Widely Outlets & 4 USB Ports | 3 Side Outlet Extender with 6 Feet Extension Cord, Flat Plug, for Home, Office, College Dorm Room Essentials",
    price:"$9.98", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 18 名，评分 4.6/5，55,707 条评价",
    time:"采集日期 2026-12-07",
    point:"6 英尺防雷插排，8 插孔+4 USB 口，$9.98 入门价，Electronics 榜第 18 名，4.6 分、55,707 条评价。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Surge-Protector-Power-Strip-Extension/dp/B09PDLBFKY/ref=zg_bs_g_electronics_d_sccl_18/145-7138775-0376316?psc=1", img:"assets/image7.jpg" },
  { n:8, platform:"Amazon", name:"FUJIFILM Instax Mini Instant Film Twin Pack (White), 20 Photos | The instax film ensures sharp",
    price:"$18.17", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 20 名，评分 4.8/5，113,774 条评价",
    time:"采集日期 2026-12-07",
    point:"富士拍立得相纸双包 20 张，Electronics 榜第 20 名，4.8 分、113,774 条评价，圣诞季礼品耗材。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Fujifilm-INSTAX-Instant-Twin-Pack/dp/B00EB4ADQW/ref=zg_bs_g_electronics_d_sccl_20/145-7138775-0376316?psc=1", img:"assets/image8.jpg" },
  { n:9, platform:"Amazon", name:"ZipString Aracna Glow-in-the-Dark Webshooter String Launcher Toy | With Travel Box & Fluorescent Strings, For Kids, Teens & Adults, Patented, Reloading, Durable, Superhero Web Shooting Action",
    price:"$35.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 2 名，评分 4.4/5，1,006 条评价",
    time:"采集日期 2026-12-07",
    point:"夜光蛛网绳发射玩具，Toys & Games 榜第 2 名，4.4 分、1,006 条评价，圣诞新奇玩具。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/ZipString-Aracna-Glow-Dark-Webshooter/dp/B0FQLK994V/ref=zg_bs_g_toys-and-games_d_sccl_2/134-4164294-4096226?psc=1", img:"assets/image9.jpg" },
  { n:10, platform:"Amazon", name:"LEGO Botanicals Rocking Plants 11506 | Building Toys for Girls & Boys, Ages 9+, Decor for Dorm Room or Kids Bedroom, 253 Pieces, Gift Idea",
    price:"$18.39", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 5 名，评分 4.9/5，5,639 条评价",
    time:"采集日期 2026-12-07",
    point:"乐高植物系列摇摆盆栽，Toys & Games 榜第 5 名，4.9 分、5,639 条评价，成人拼搭礼品。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/LEGO-6588546-TBD-Botanicals-11506/dp/B0G2SZQS1C/ref=zg_bs_g_toys-and-games_d_sccl_5/134-4164294-4096226?psc=1", img:"assets/image10.jpg" },
  { n:11, platform:"Amazon", name:"Crayola Globbles Fidget Toy, 6ct, Sticky Stress Ball, Kid Stocking Stuffers | Holiday Gift for Kids & Adults, Squishy Balls, Calming Sensory Gifts for Stress Relief",
    price:"$10.95", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 6 名，评分 4.5/5，21,399 条评价",
    time:"采集日期 2026-12-07",
    point:"解压黏黏球 6 装，Toys & Games 榜第 6 名，4.5 分、21,399 条评价，圣诞袜小礼物。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Crayola-Globbles-Squish-Fidget-Toys-6Count/dp/B07HDX46HS/ref=zg_bs_g_toys-and-games_d_sccl_6/134-4164294-4096226?psc=1", img:"assets/image11.jpg" },
  { n:12, platform:"Amazon", name:"Taba Squishy Making Kit for Kids - Squishies Craft Kits - Christmas Gifts | Kids Crafts - 8 9 10 11 12 Year Old Girl Birthday Gift - Kids Crafts - Arts and Crafts for Kid for 8-12 - Toys for Girls",
    price:"$25.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 7 名，评分 4.2/5，1,758 条评价",
    time:"采集日期 2026-12-07",
    point:"捏捏乐 DIY 套装，Toys & Games 榜第 7 名，4.2 分、1,758 条评价，儿童手工圣诞礼品。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Taba-Squishy-Making-Kit-Kids/dp/B0GZWZH2L8/ref=zg_bs_g_toys-and-games_d_sccl_7/134-4164294-4096226?psc=1", img:"assets/image12.jpg" },
  { n:13, platform:"Amazon", name:"Morf Worm 3D Sensory Fidget Toys for Kids, Teens & Adults, Rainbow, Small | Quiet fidget toy for classroom, office & travel. Sensory toy for focus, stress & anxiety. Squish, stretch & bend!",
    price:"$12.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 8 名，评分 4.3/5，2,838 条评价",
    time:"采集日期 2026-12-07",
    point:"3D 感官解压玩具，Toys & Games 榜第 8 名，4.3 分、2,838 条评价。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Sensory-Rainbow-classroom-travel-anxiety/dp/B0D2ZWXRT7/ref=zg_bs_g_toys-and-games_d_sccl_8/134-4164294-4096226?psc=1", img:"assets/image13.jpg" },
  { n:14, platform:"Amazon", name:"USAOPOLY Flip 7: PEG Card Game | Fast-Paced Game, Easy-to-Learn Rules, Highly Replayable",
    price:"$7.97", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 9 名，评分 4.9/5，6,823 条评价",
    time:"采集日期 2026-12-07",
    point:"快节奏纸牌游戏，Toys & Games 榜第 9 名，4.9 分、6,823 条评价，家庭聚会游戏。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Ultimate-Strategy-Fast-Paced-Addictive-Perfect/dp/B0DWGVM7RY/ref=zg_bs_g_toys-and-games_d_sccl_9/134-4164294-4096226?psc=1", img:"assets/image14.jpg" },
  { n:15, platform:"阿里国际站", name:"PU Black Body Care Massage Relaxation Neck & Shoulder Massager（品牌 Magic，型号 NSM1002）",
    price:"US$10.35/件", priceNote:"1–999 件价；1,000–9,999 件 US$8.09，商品页核到；起订量 1 件",
    sales:"80 已售；商品页评分 5.0（4 条评价）；供应商 Wenzhou Magic Electronic Technology Co., Ltd.，3 年，店铺评分 4.4/5（112 条），准时发货率 100%（搜索列表页显示 4.4 分、37 条评价，与商品页不一致，以商品页为准）",
    time:"数据时间段 2026-12-07；采集日期 2026-12-07",
    point:"PU 颈肩按摩器，起订 1 件，US$10.35，80 已售，供应商 3 年、准时发货率 100%。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.alibaba.com/product-detail/PU-Black-Body-Care-Massage-Relaxation_1601265371188.html", img:"assets/image15.jpg" }
];
