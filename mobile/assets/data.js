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
   当前内容：2026-11-30 正刊
   ============================================================ */

var DATA_DATE = "2026-11-30";
var EDITION = "正刊";
// 面板顶栏日期、统计、下载链接都从上面两个变量读，不写死在 index.html。

var PRODUCTS = [
  { n:1, platform:"Facebook", name:"VEVOR 8KW Diesel Heater",
    price:"$114.67", priceNote:"商品页原价 $134.90，-15%，Deal ends Dec 1，落地页实测，USD",
    sales:"投放时长 25 天（2026-11-05 至 2026-11-30），4.0/5，161 条评价，3.3K+ Added to Cart，In Stock",
    time:"数据时间段 2026-11-05 至 2026-11-30；采集日期 2026-11-30",
    point:"12V/24V 通用、蓝牙 App 与遥控双控，车里车库快速升温还带一氧化碳报警。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.vevor.com/diesel-heater-c_10321/vevor-diesel-air-heater-diesel-heater-8kw-12v-24v-bluetooth-app-remote-control-p_010918490318", img:"assets/image1.jpg" },
  { n:2, platform:"Facebook", name:"Jackery HomePower 1000 Plus V2（Red Cross Edition）",
    price:"$949.00", priceNote:"落地页实测，红十字现货版，Ships immediately，USD；默认太阳能板套装为预售、2027-02-01 发货",
    sales:"投放时长 18 天（2026-11-12 至 2026-11-30），4.9/5，100 条评价",
    time:"数据时间段 2026-11-12 至 2026-11-30；采集日期 2026-11-30",
    point:"2042Wh 大容量配 200W 太阳能板，停电时全家用电不断档。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.jackery.com/products/jackery-solar-generator-homepower-1000-plus-v2", img:"assets/image2.jpg" },
  { n:3, platform:"Facebook", name:"Limitless Portable Space Heater w/ Digital Display & Remote",
    price:"$59.98", priceNote:"落地页实测，原价 $70.00，+Free S&H，Cyber Week Sale，USD",
    sales:"投放时长 8 天（2026-11-22 至 2026-11-30），4.7/5，6 条评价（5 星 5 条、3 星 1 条），QVC 商品编号 V94143",
    time:"数据时间段 2026-11-22 至 2026-11-30；采集日期 2026-11-30",
    point:"带数显与遥控的便携取暖器，1500W 速热、倾倒自动断电，小房间冬天够用。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.qvc.com/p/limitless-portable-space-heater-w-digital-display--remote/V94143", img:"assets/image3.jpg" },
  { n:4, platform:"TikTok", name:"With It by Point of View Beauty: Home & away",
    price:"$273.00", priceNote:"TikTok Shop 商品页实测，USD；TokConnect 榜单价 $178.50 未证实，页面无此价",
    sales:"近7日营收 $160,470，环比 +454%，7 日卖出 约 899 件，199 位达人带货（TokConnect 估算，非平台官方）；商品页 4.8/5（129 条评价），已售 2.5K",
    time:"采集日期 2026-11-30",
    point:"一套搞定居家与出行的完整护肤流程，提亮修护一步到位。",
    verdict:"值得跟进", vcls:"follow",
    url:"https://shop.tiktok.com/us/pdp/with-it-by-pov-beauty-full-skin-prep-routine-for-glowing-skin/1732127111325455108", img:"assets/image4.jpg" },
  { n:5, platform:"TikTok", name:"EF ECOFLOW DELTA 3 Classic Portable Power Station",
    price:"$439.00", priceNote:"TikTok Shop 搜索页/JSON-LD 实测，USD；在售款 1732899032488317490，InStock；TokConnect 榜单价 $449.00 未证实",
    sales:"近7日营收 $258,620，环比 +444%，7 日卖出 约 576 件，329 位达人带货（TokConnect 估算，非平台官方）；TikTok Shop 搜索页显示 100 sold，1024Wh 磷酸铁锂电池",
    time:"采集日期 2026-11-30",
    point:"1024Wh 磷酸铁锂户外电源，停电露营都能顶上。",
    verdict:"值得跟进", vcls:"follow",
    url:"https://shop.tiktok.com/us/pdp/1732899032488317490", img:"assets/image5.jpg" },
  { n:6, platform:"TikTok", name:"Glueless STERLY Burmese Curly Wig Natural Black Deep Wave",
    price:"$110.89", priceNote:"TikTok Shop 商品页实测，16 英寸在售款，USD；TokConnect 榜单价 $86.00 未找到，14 英寸 $103.75 已缺货",
    sales:"近7日营收 $104,490，环比 +438%，7 日卖出 约 1.2 千件，77 位达人带货（TokConnect 估算，非平台官方）；商品页 4.9/5（5.2K 条评价），已售 12.1K，200% 密度、免胶水、9x6 假发帽",
    time:"采集日期 2026-11-30",
    point:"免胶水即戴即走，缅甸卷蓬松自然，新手也能轻松驾驭。",
    verdict:"值得跟进", vcls:"follow",
    url:"https://shop.tiktok.com/us/pdp/200-density-deep-wave-wig-by-sterly-natural-color-100-human-hair/1729950144482611355", img:"assets/image6.jpg" },
  { n:7, platform:"Instagram", name:"Selkirk Boomstik ST with Sharktooth Groove Technology",
    price:"$350.00", priceNote:"官网实测，USD",
    sales:"官网 4.7/5，39 条评价，Ships in 14-21 天（arrives by Christmas），购机赠 Selkirk LABS Red Paddle Collectors Case（$55.00，FREE）",
    time:"数据时间段 2026-11-30；采集日期 2026-11-30",
    point:"全新鲨齿纹路带来爆炸力量与极致旋转，Elongated 长柄进攻型球拍。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.selkirk.com/products/boomstik-st?variant=47250891931750", img:"assets/image7.jpg" },
  { n:8, platform:"Instagram", name:"REEKON T1 Tomahawk Bluetooth Digital Tape Measure",
    price:"$207.99", priceNote:"官网实测，原价 $259.99，Save 20%，黑五最高 30% off 进行中，USD",
    sales:"官网 4.8/5，1,132 条评价，Add to cart 可购",
    time:"数据时间段 2026-11-30；采集日期 2026-11-30",
    point:"全球首款专业级蓝牙数字卷尺，绿激光对线、1000 组测量记忆，手机 App 直接出 CAD。",
    verdict:"可以观望", vcls:"watch",
    url:"https://reekon.tools/products/t1-tomahawk-digital-tape-measure", img:"assets/image8.jpg" },
  { n:9, platform:"Reddit", name:"Nintendo Switch 2 + Mario Kart World Bundle",
    price:"$499.00", priceNote:"Walmart 商品页实测，原价 $549.99，USD；任天堂官网 MSRP $499.99，优惠截至 2026-12-05",
    sales:"Walmart 4.6/5，894 条评价，Add to cart 可购，免费送货明日达；帖子标题称 Costco 叠加礼品卡后有效价 $399.97（会员礼品卡叠加价，非原品标价）",
    time:"数据时间段 2026-11-30；采集日期 2026-11-30",
    point:"主机加《马里奥赛车世界》同捆，7.9 英寸大屏加 256GB 存储，开箱即玩。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.walmart.com/search?q=Nintendo+Switch+2+Mario+Kart+World+Bundle", img:"assets/image9.jpg" },
  { n:10, platform:"Reddit", name:"Anker Nano Charger Neo 65W USB-C Charger Block",
    price:"$15.99", priceNote:"Anker 官网实测，原价 $25.99，Save $10.00，倒计时约 1 天，USD",
    sales:"官网 5.0/5（1 条评价），In Stock，预计 3–7 个工作日送达，动态 45W–65W 快充",
    time:"数据时间段 2026-11-30；采集日期 2026-11-30",
    point:"65W 满血快充、比安全标准低 30°C 的低温充电，180° 折叠插脚随身带不占地方。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.anker.com/products/a120m?variant=46569257042070", img:"assets/image10.jpg" },
  { n:11, platform:"Amazon", name:"Amazon Echo Dot (5th gen), Vibrant sounding speaker, Great for bedrooms, dining rooms and offices, Designed for Alexa+, Charcoal",
    price:"$39.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 5 名，评分 4.7/5，202,809 条评价",
    time:"采集日期 2026-11-30",
    point:"小巧智能音箱，Alexa 语音控制，音质饱满，卧室客厅都好放。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Amazon-vibrant-helpful-routines-Charcoal/dp/B09B8V1LZ3/ref=zg_bs_g_electronics_d_sccl_5/140-5333923-7439839?psc=1", img:"assets/image11.jpg" },
  { n:12, platform:"Amazon", name:"Roku Streaming Stick HD with Voice Remote | Compact HD Streaming Device for TV with Roku Voice Remote & Long-Range Wi-Fi - Free & Live Local News, Sports",
    price:"$19.00", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 8 名，评分 4.6/5，26,987 条评价",
    time:"采集日期 2026-11-30",
    point:"插上就能看的高清电视棒，语音遥控加长效 Wi-Fi，免费直播新闻体育随手看。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Roku-Streaming-Stick-HD-2025/dp/B0DXXYS4BJ/ref=zg_bs_g_electronics_d_sccl_8/134-2106020-4942936?psc=1", img:"assets/image12.jpg" },
  { n:13, platform:"Amazon", name:"Owala FreeSip Stainless Steel Water Bottle 24 oz Daybreak | 2-in-1 Sip or Swig Spout | Leakproof when Locked | Cup Holder Friendly | Push-Button Lid | Carry Loop | Triple-Wall Insulated",
    price:"$22.79", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 1 名，评分 4.6/5，154,627 条评价",
    time:"采集日期 2026-11-30",
    point:"双饮口设计、锁盖防漏、三层保温，24oz 随身带，车载杯架正好放。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/dp/B0FFTLNC5S", img:"assets/image13.jpg" },
  { n:14, platform:"Amazon", name:"Amazon Basics 20-Pack AA Alkaline Batteries, 1.5 Volt, 10-Year Leak-Free Shelf Life, for Everyday and Household Devices",
    price:"$9.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 1 名，评分 4.7/5，964,491 条评价",
    time:"采集日期 2026-11-30",
    point:"20 节装 5 号碱性电池，10 年防漏保质期，遥控玩具家电常备款。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/dp/B00NTCH52W", img:"assets/image14.jpg" },
  { n:15, platform:"阿里国际站", name:"Portable Rechargeable Electric Mini Blender 便携式充电电动迷你搅拌机（6 个不锈钢刀片，USB 榨汁机，BPA Free 容器）",
    price:"US$11.25", priceNote:"1–499 件档，商品页实测；原价 US$12.50，-10%，优惠截至 2026-12-31；500–4,999 件 US$10.80，5,000–19,999 件 US$10.17，≥20,000 件 US$9.72",
    sales:"已售 814 件，商品评分 5.0/5（1 条评价），店铺评分 4.6/5（2,681 条），供应商 Shenzhen Denorgin Tech Co., Ltd.（深圳，11 年，Verified，实力工厂，线上营收 $1M–$2M，≤5 小时响应，准时发货率 98.8%，#10 搅拌机畅销供应商），包邮、保证到货 2026-12-08 至 2026-12-26；注：搜索列表写最低起订量 1 件，商品页属性栏另写最小起订量 100 个，两者不一致",
    time:"数据时间段 2026-11-30；采集日期 2026-11-30",
    point:"6 刀片 USB 充电迷你榨汁杯，600ml 大容量、Type-C 充电，随身打果汁随时喝。",
    verdict:"值得跟进", vcls:"follow",
    url:"https://www.alibaba.com/product-detail/Portable-Rechargeable-Electric-Mini-Blender-6_1601805075429.html", img:"assets/image15.jpg" }
];
