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
   当前内容：2027-01-01 正刊
   ============================================================ */

var DATA_DATE = "2027-01-01";
var EDITION = "正刊";
// 面板顶栏日期、统计、下载链接都从上面两个变量读，不写死在 index.html。

var PRODUCTS = [
  { n:1, platform:"Facebook", name:"German 3-in-1 Multifunctional Welder | Beginner-Friendly, Zero-Spark Technology",
    price:"$59.00", priceNote:"商品页实测，USD，原价 $109.98",
    sales:"4.6/5 分、8,643+ 条评价，广告称 50,000+ DIY 用户；商品页显示 IN STOCK",
    time:"采集日期 2027-01-01",
    point:"焊接、切割、除锈三合一手持焊机，20 秒快速升温、单手操作。",
    verdict:"可以观望", vcls:"watch",
    url:"https://ncrovoduo.com/products/%F0%9F%94%A7-german-3-in-1-multifunctional-welder-beginner-friendly-zero-spark-technology", img:"assets/image1.jpg" },
  { n:2, platform:"TikTok", name:"Head Necklace, Elegant Jewelry for Men and Women",
    price:"$829.61", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $115,320，环比 +350%，7 日卖出 约 139 件，1 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-23 至 2026-12-29；采集日期 2027-01-01",
    point:"男女通用优雅饰品项链；近7日营收 11.53 万美元、环比 +350%，7 日卖出约 139 件，1 位达人带货（TokConnect 估算，非平台官方）。",
    verdict:"值得跟进", vcls:"follow",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image2.jpg" },
  { n:3, platform:"TikTok", name:"Biodance Collagen Peptide Eye Patch Duo",
    price:"$22.03", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $55,400，环比 +209%，7 日卖出 约 2.5 千件，472 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-23 至 2026-12-29；采集日期 2027-01-01",
    point:"胶原蛋白肽眼膜；近7日营收 5.54 万美元、环比 +209%，7 日卖出约 2.5 千件，472 位达人带货（TokConnect 估算，非平台官方）。",
    verdict:"值得跟进", vcls:"follow",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image3.jpg" },
  { n:4, platform:"TikTok", name:"SYMINO Ergonomic Faux Fur Gaming Desk Chair",
    price:"$135.53", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $64,780，环比 +207%，7 日卖出 约 478 件，153 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-23 至 2026-12-29；采集日期 2027-01-01",
    point:"人造毛皮电竞椅，头枕腰靠+脚托；近7日营收 6.48 万美元、环比 +207%，7 日卖出约 478 件，153 位达人带货（TokConnect 估算，非平台官方）。",
    verdict:"值得跟进", vcls:"follow",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image4.jpg" },
  { n:5, platform:"Amazon", name:"Scott Paper Towels, Choose-A-Sheet, 6 Double Rolls, 108 Sheets Per Roll | Absorbent, Deep-Cleaning Ridges, Virtually Lint-Free, Reliable",
    price:"$6.84", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 1 名，评分 4.6/5，53,463 条评价",
    time:"采集日期 2027-01-01",
    point:"Best Sellers 第 1 名；评分 4.6/5；53,463 条评价。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Scott-Absorbent-Deep-Cleaning-Virtually-Lint-Free/dp/B0DF8RSVJK/ref=zg_bs_g_1063498_d_sccl_1/138-0097414-6077721?psc=1", img:"assets/image5.jpg" },
  { n:6, platform:"Amazon", name:"Amazon Basics Everyday Disposable Paper Plates, 8.62 Inch, Microwave-Safe, Cut Resistant, Soak-Proof, 100 Count, Packaging May Vary",
    price:"$5.96", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 2 名，评分 4.7/5，65,933 条评价",
    time:"采集日期 2027-01-01",
    point:"Best Sellers 第 2 名；评分 4.7/5；65,933 条评价。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Amazon-Basics-Everyday-Plates-Disposable/dp/B0C2CY22B8/ref=zg_bs_g_1063498_d_sccl_2/138-0097414-6077721?psc=1", img:"assets/image6.jpg" },
  { n:7, platform:"Amazon", name:"Bounty Paper Towels Quick Size, White, 16 Family Rolls = 40 Regular Rolls",
    price:"$43.49", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 3 名，评分 4.8/5，240,066 条评价",
    time:"采集日期 2027-01-01",
    point:"Best Sellers 第 3 名；评分 4.8/5；240,066 条评价。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Bounty-Quick-Size-Paper-Towels-Family/dp/B079VP6DH5/ref=zg_bs_g_1063498_d_sccl_3/138-0097414-6077721?psc=1", img:"assets/image7.jpg" },
  { n:8, platform:"Amazon", name:"Amazon Essentials Cotton Swabs, 500 Count (Previously Amazon Basics)",
    price:"$2.57", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 7 名，评分 4.7/5，87,266 条评价",
    time:"采集日期 2027-01-01",
    point:"Best Sellers 第 7 名；评分 4.7/5；87,266 条评价。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Amazon-Essentials-Cotton-Previously-Basics/dp/B09541P9WH/ref=zg_bs_g_beauty_d_sccl_7/135-8273206-2814317?psc=1", img:"assets/image8.jpg" },
  { n:9, platform:"Amazon", name:"Amazon Essentials 100% Cotton Rounds, 100 Count (Previously Amazon Basics)",
    price:"$2.96", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 8 名，评分 4.7/5，57,482 条评价",
    time:"采集日期 2027-01-01",
    point:"Best Sellers 第 8 名；评分 4.7/5；57,482 条评价。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Amazon-Basics-Cotton-Rounds-Count/dp/B09542G9ZN/ref=zg_bs_g_beauty_d_sccl_8/135-8273206-2814317?psc=1", img:"assets/image9.jpg" },
  { n:10, platform:"Amazon", name:"BIODANCE Hydrogel Eye Patches for Under Eye, Collagen Peptide (60 Count) | Under Eye Patches for Wrinkles, Smile Line Patches, Depuffing Eye Mask, Stocking Stuffers, Gifts for Women, Korean Skin Care",
    price:"$23.00", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 10 名，评分 4.6/5，8,502 条评价",
    time:"采集日期 2027-01-01",
    point:"Best Sellers 第 10 名；评分 4.6/5；8,502 条评价。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/BIODANCE-Collagen-Peptide-Patches-Essentials/dp/B0GD6R7CFJ/ref=zg_bs_g_beauty_d_sccl_10/135-8273206-2814317?psc=1", img:"assets/image10.jpg" },
  { n:11, platform:"Amazon", name:"La Roche-Posay Toleriane Double Repair Face Moisturizer | Daily face cream with glycerin, niacinamide and ceramide for all skin types. Oil free and fragrance free.",
    price:"$24.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 12 名，评分 4.6/5，54,092 条评价",
    time:"采集日期 2027-01-01",
    point:"Best Sellers 第 12 名；评分 4.6/5；54,092 条评价。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Roche-Posay-Toleriane-Double-Repair-Moisturizer/dp/B01N9SPQHQ/ref=zg_bs_g_beauty_d_sccl_12/135-8273206-2814317?psc=1", img:"assets/image11.jpg" },
  { n:12, platform:"Amazon", name:"Schylling NeeDoh SplootSplat -The Splat that Sploots - Sensory Toy to Squish, Squeeze, and Pull - Color May Vary (1 Per Pack)",
    price:"$10.95", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 4 名，评分 4.4/5，556 条评价",
    time:"采集日期 2027-01-01",
    point:"Best Sellers 第 4 名；评分 4.4/5；556 条评价。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Schylling-NeeDoh-SplootSplat-Splat-Sploots/dp/B0DV49SQ71/ref=zg_bs_g_toys-and-games_d_sccl_4/145-9883107-7786816?psc=1", img:"assets/image12.jpg" },
  { n:13, platform:"Amazon", name:"Fecedy Cheers to 2027 Happy New Year Photo Booth Background, Black Gold Firework Clock Balloon Champagne Decorations Banner for New Year Eve Party, Family, Studio Photography",
    price:"$3.98", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 10 名，评分 4.7/5，607 条评价",
    time:"采集日期 2027-01-01",
    point:"Best Sellers 第 10 名；评分 4.7/5；607 条评价。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Fecedy-Rectange-Tablecloth-Engagements-Decorations/dp/B07TDP2NB5/ref=zg_bs_g_toys-and-games_d_sccl_10/145-9883107-7786816?psc=1", img:"assets/image13.jpg" },
  { n:14, platform:"Amazon", name:"Schylling NeeDoh Teenie Color Change - Sensory Squeeze Toy - 4 Pack",
    price:"$11.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 11 名，评分 4.5/5，848 条评价",
    time:"采集日期 2027-01-01",
    point:"Best Sellers 第 11 名；评分 4.5/5；848 条评价。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Schylling-Needoh-Teenie-Color-Change/dp/B0GRSZ5TDC/ref=zg_bs_g_toys-and-games_d_sccl_11/145-9883107-7786816?psc=1", img:"assets/image14.jpg" },
  { n:15, platform:"阿里国际站", name:"Multi-functional Electric Stainless Steel Vacuum Sealer",
    price:"$25.00/件", priceNote:"搜索结果页实测，USD",
    sales:"已售 631 件；供应商 Yumyth Electronic Tech Co., Ltd. 评分 4.7/5.0（14 条评价）；起订量 2 件",
    time:"采集日期 2027-01-01",
    point:"不锈钢电动真空封口，家用/商用食物保鲜。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.alibaba.com/product-detail/Multi-functional-Electric-Stainless-Steel-Vacuum_1601707130810.html", img:"assets/image15.jpg" }
];
