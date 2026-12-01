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
   当前内容：2026-12-02 正刊
   ============================================================ */

var DATA_DATE = "2026-12-02";
var EDITION = "正刊";
// 面板顶栏日期、统计、下载链接都从上面两个变量读，不写死在 index.html。

var PRODUCTS = [
  { n:1, platform:"Facebook", name:"Fieldsheer Heated Scarf Unisex 7.4v Black One Size",
    price:"$49.99", priceNote:"",
    sales:"落地页显示有货，原价 $99.99；7.4V 电池（另购）、3 档调温、100% 尼龙；广告文案称数百条五星评价，落地页未显示具体评分/评价数",
    time:"采集日期 2026-12-02",
    point:"7.4V 加热围巾三档调温、带灯开关，冬季户外与通勤脖颈保暖神器。",
    verdict:"可以观望", vcls:"watch",
    url:"https://fieldsheer.com/products/heated-scarf-unisex-7-4-black-one-size?variant=52112300999024", img:"assets/image1.jpg" },
  { n:2, platform:"Facebook", name:"Sacred Oak 3-in-1 Compact LED Lantern",
    price:"$34.99", priceNote:"",
    sales:"4.8/5，1,278 条评价；单只 $34.99，2 只 $59.99，3 只 $79.99；Buy 2 Get 1 Free；太阳能充电、IPX5 防水、360° 照明",
    time:"采集日期 2026-12-02",
    point:"一灯三用、太阳能充电还防水，露营、停电、户外都用得上。",
    verdict:"可以观望", vcls:"watch",
    url:"https://sacredoak.store/products/3-1-compact-led-lantern", img:"assets/image2.jpg" },
  { n:3, platform:"Facebook", name:"Aida™ Cashmere Core Wrap",
    price:"$49.95", priceNote:"",
    sales:"4.9/5，11,482 条评价；买 1 $49.95（原价 $118.95，58% off），买 2 $44.95/件，买 3 $39.95/件；页面显示 8 月批次售罄 10,226 件、9 月批次已售 91%（8,463/9,300）；60 天退款保证",
    time:"采集日期 2026-12-02",
    point:"羊绒面料轻软保暖、可机洗，限时 58% off，冬季居家外穿都合适。",
    verdict:"可以观望", vcls:"watch",
    url:"https://order.officialaidastore.com/pdp-cashmere-ww-v1/", img:"assets/image3.jpg" },
  { n:4, platform:"TikTok", name:"Mamushow 3 in 1 Half Wig Burmese Curly 100% Human Virgin",
    price:"$89.13", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $65,330，环比 +262%，7 日卖出 约 733 件，107 位达人带货（TokConnect 估算，非平台官方）；TikTok 官方店铺 @mamushowhairstore（9,883 粉丝）；官网同款闪购价 $90.00、100% 真发、180% 密度、免费美国包邮、24 小时内发货",
    time:"数据时间段 2026-11-19 至 2026-11-25；采集日期 2026-12-02",
    point:"100% 真发三合一半假发，免胶水抽绳即戴，缅甸卷自然蓬松，新手也能 3 分钟出门。",
    verdict:"值得跟进", vcls:"follow",
    url:"https://www.mamushowhair.com/products/flash-sale-3-in-1-burmese-curly-half-wig-human-hair-180-density-glueless-wear-go-wig-beginner-friendly?variant=69477902549026", img:"assets/image4.jpg" },
  { n:5, platform:"TikTok", name:"Shark StainStriker Portable Carpet and Upholstery Cleaner (PX201)",
    price:"$139.99", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $119,830，环比 +245%，7 日卖出 约 856 件，197 位达人带货（TokConnect 估算，非平台官方）；官网原价 $139.99、现售价 $99.99，4.5/5，830 条评价",
    time:"数据时间段 2026-11-19 至 2026-11-25；采集日期 2026-12-02",
    point:"双罐双刷头便携洗地机，喷洗吸三合一，地毯沙发宠物污渍一遍干净。",
    verdict:"值得跟进", vcls:"follow",
    url:"https://www.sharkninja.com/shark-stainstriker-portable-carpet-upholstery-cleaner/PX201.html", img:"assets/image5.jpg" },
  { n:6, platform:"TikTok", name:"medicube Deep Vita C Facial Pads",
    price:"$23.00", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $173,510，环比 +226%，7 日卖出 约 7.5 千件，349 位达人带货（TokConnect 估算，非平台官方）；TikTok 官方店铺 @medicube_official_shop（85.39 万粉丝，已认证）；官网现售价 From $24（原价 $35），4.5 星、447 条评价",
    time:"数据时间段 2026-11-19 至 2026-11-25；采集日期 2026-12-02",
    point:"50 万 ppm 维 C 精华垫，一擦提亮去暗沉，早 C 晚 A 的平价入门款。",
    verdict:"值得跟进", vcls:"follow",
    url:"https://medicube.us/search?q=Deep+Vita+C+Facial+Pads", img:"assets/image6.jpg" },
  { n:7, platform:"Instagram", name:"PODBRELLA™ Kids Full-Body Rain Umbrella",
    price:"$59.90", priceNote:"",
    sales:"Reels 实测：100 万赞、9,324 条评论、28.3K 转发、937K 分享；@podbrella 2.77 万粉丝，bio 链接 podnest.store；3 款图案（恐龙/公主城堡/赛车），原价 $199.90，免费包邮；落地页未显示评分/评价数",
    time:"采集日期 2026-12-02",
    point:"全身式儿童雨伞从头罩到脚，雨天孩子再也不怕淋湿。",
    verdict:"可以观望", vcls:"watch",
    url:"https://podnest.store/", img:"assets/image7.jpg" },
  { n:8, platform:"Instagram", name:"JollyBeam™ 360° LED Light Ring",
    price:"$71.00", priceNote:"",
    sales:"Reels 实测：10 万赞、359 条评论、4,146 转发、16.6K 分享；@jollybeam.usa 4.23 万粉丝，bio 链接 jollybeamusa.com；官网 4.8/5，637 条已验证评价，原价 $141.00；过去 24 小时 25+ 单，库存 90% 售出，免费包邮、6–12 天发货",
    time:"采集日期 2026-12-02",
    point:"360° 灯环套上圣诞树秒变灯光秀，免缠线、手机 App 控色，节日氛围一步到位。",
    verdict:"可以观望", vcls:"watch",
    url:"https://jollybeamusa.com/products/jollybeam%E2%84%A2-360-led-light-ring", img:"assets/image8.jpg" },
  { n:9, platform:"Reddit", name:"Babel Balls Dealer's Choice: Novelty Golf Ball Sleeve of 3",
    price:"$39.00", priceNote:"",
    sales:"帖子页面显示 0 票、3 条评论（未登录状态）；官网称每单现印、5–7 天发货，立省 $9；Titleist Pro V1 高尔夫球叠加 AR 体验",
    time:"采集日期 2026-12-02",
    point:"能打的高尔夫球叠加 AR 彩蛋，球友聚会整活送礼都出彩。",
    verdict:"可以观望", vcls:"watch",
    url:"https://babelballs.com/shop/dealers-choice/", img:"assets/image9.jpg" },
  { n:10, platform:"Reddit", name:"KIOKI #58 Cinnamon Roll Bacon Jerky",
    price:"$9.99", priceNote:"",
    sales:"帖子页面显示 0 票、2 条评论（未登录状态）；单袋 1.75oz，原价 $11.99；官网称 Test Kitchen 限量批次 #58，Coin & Ballot 套装已售罄，单袋仍有货",
    time:"采集日期 2026-12-02",
    point:"肉桂卷风味培根肉干，限量试制批次，咸甜口味猎奇又上头。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.jerky.com/pages/kioki-we5ktu", img:"assets/image10.jpg" },
  { n:11, platform:"Amazon", name:"Apple EarPods Headphones with USB-C Plug, Wired Ear Buds with Built-in Remote to Control Music, Phone Calls, and Volume",
    price:"$19.00", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 3 名，评分 4.5/5，20,770 条评价",
    time:"采集日期 2026-12-02",
    point:"苹果原装有线耳机，插上即用不用充电，通话音质稳，备用机、运动都合适。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Apple-EarPods-Headphones-Built-Control/dp/B0DCH8VDXF/ref=zg_bs_g_electronics_d_sccl_3/133-3384756-9010349?psc=1", img:"assets/image11.jpg" },
  { n:12, platform:"Amazon", name:"Apple AirPods 5 with Active Noise Cancellation and Wireless Charging Case | Wireless Earbuds, Wireless Charging Case, Personalized Spatial Audio, Live Translation, H2 Chip",
    price:"$149.00", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 9 名，评分 4.5/5，766 条评价",
    time:"采集日期 2026-12-02",
    point:"新一代 AirPods 主动降噪加无线充电盒，149 美元买到苹果降噪入门款。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Apple-Cancellation-Wireless-Personalized-Translation/dp/B0HJB76H2V/ref=zg_bs_g_electronics_d_sccl_9/133-3384756-9010349?psc=1", img:"assets/image12.jpg" },
  { n:13, platform:"Amazon", name:"Shashibo DODECA Magnetic Puzzle Cube, Stress Relief Fidget Toy | 100+ Possible Shapes, Sensory Fidget Toy For Adults & Kids, Fun Shape Shifting Puzzle Box For All Ages",
    price:"$24.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 4 名，评分 4.6/5，87,268 条评价",
    time:"采集日期 2026-12-02",
    point:"磁吸十二面拼图魔方，一百多种造型随手变，解压又益智，大小孩都能玩。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Shashibo-DODECA-Magnetic-Puzzle-Stress/dp/B07W5QM4DP/ref=zg_bs_g_toys-and-games_d_sccl_4/147-6117101-9354132?psc=1", img:"assets/image13.jpg" },
  { n:14, platform:"Amazon", name:"eos Shea Better Body Lotion- Vanilla Cashmere,  24-Hour Moisture, 16 fl oz | Natural Shea Butter & Oil, Whipped Vanilla & Caramel, Lasting Hydration, 100% Vegan & Cruelty-Free, Apply to Dry Skin",
    price:"$9.97", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 2 名，评分 4.7/5，95,260 条评价",
    time:"采集日期 2026-12-02",
    point:"乳木果身体乳，24 小时保湿不油腻，香草羊绒香，纯素配方，全家都能用。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/eos-Cashmere-Moisture-Lightweight-Non-Greasy/dp/B08KT2Z93D/ref=zg_bs_g_beauty_d_sccl_2/131-5038664-3762139?psc=1", img:"assets/image14.jpg" },
  { n:15, platform:"阿里国际站", name:"QH-25 Electric 80kPa Powerful Commercial Portable Compact Vacuum Food Sealer",
    price:"US$30.09（1–99 件）/ US$29.52（100–499 件）/ US$28.66（500–999 件）/ US$27.29（≥1,000 件），1 件起订", priceNote:"",
    sales:"已售 1,120 件；产品评价 0、页面未显示产品评分；店铺评分 4.9/5（122 条），准时发货率 100.0%，响应时间 ≤2h；供应商为浙江温州 Zhejiang Qunhai Electronic Technology Co., Ltd.，10 年实力工厂，真空食品封口机畅销供应商第 5 名；80kPa、32cm 封口宽度、110W",
    time:"采集日期 2026-12-02",
    point:"80kPa 强吸力配 32cm 宽封口，干湿多模式加内置切刀与卷袋仓，商用家用都能高效保鲜。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.alibaba.com/product-detail/QH-25-Electric-80kPa-Powerful-Commercial_1600933227812.html", img:"assets/image15.jpg" }
];
