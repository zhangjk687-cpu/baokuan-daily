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
   当前内容：2026-12-28 正刊
   ============================================================ */

var DATA_DATE = "2026-12-28";
var EDITION = "正刊";
// 面板顶栏日期、统计、下载链接都从上面两个变量读，不写死在 index.html。

var PRODUCTS = [
  { n:1, platform:"Facebook", name:"JW PET Activitoy Birdie Lattice Chain Toy, Small/Medium",
    price:"$5.85", priceNote:"Chewy，Buy once；Autoship $5.56",
    sales:"4.4 星、152 条评价，In Stock（Chewy 商品页实测）",
    time:"数据时间段 2026-12-21 至 2026-12-28；采集日期 2026-12-28",
    point:"鹦鹉啃咬益智链条玩具，彩色链条加藤球，便宜好玩。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.chewy.com/jw-pet-activitoy-birdie-lattice-chain/dp/129618", img:"assets/image1.jpg" },
  { n:2, platform:"Facebook", name:"Muddy Mat® Cloud K-9 Bed for Dogs & Cats, Grey Large (40'x40')",
    price:"$93.45", priceNote:"原价 $109.95，Walmart，USD",
    sales:"4.4 星、145 条评价，In 50+ people's carts（Walmart 商品页实测）",
    time:"数据时间段 2026-12-17 至 2026-12-28；采集日期 2026-12-28",
    point:"圆形云朵宠物窝，可机洗、超柔雪尼尔面料，猫狗都能睡。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.walmart.com/ip/Muddy-Mat-Cloud-K-9-Bed-Dogs-Cats-Soft-Relaxing-Round-Dog-Bed-Chenille-Material-Removable-Cover-Washable-Dryer-Safe-Grey-Large-40-x40/10538310552", img:"assets/image2.jpg" },
  { n:3, platform:"TikTok", name:"Men's Open Bottom Fleece Jogger Sweatpants, 3 Pack",
    price:"$26.78", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $70,320，环比 +77%，7 日卖出 约 2.6 千件，759 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-17 至 2026-12-23；采集日期 2026-12-28",
    point:"三条装抓绒束脚裤，抽绳松紧腰、侧兜、罗纹裤脚，灰/藏青/黑三色，居家运动都能穿。",
    verdict:"值得跟进", vcls:"follow",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image3.jpg" },
  { n:4, platform:"TikTok", name:"Bella All Natural: Colon Cleanse",
    price:"$15.91", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $61,380，环比 +60%，7 日卖出 约 3.9 千件，795 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-17 至 2026-12-23；采集日期 2026-12-28",
    point:"菠萝味全肠道清洁粉，100% 有机，主打全身排毒，TikTok 店铺页在售。",
    verdict:"值得跟进", vcls:"follow",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image4.jpg" },
  { n:5, platform:"TikTok", name:"Action Pro Max Video Camcorder",
    price:"$339.50", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $581,900，环比 +51%，7 日卖出 约 1.7 千件，62 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-17 至 2026-12-23；采集日期 2026-12-28",
    point:"口袋云台摄像机，二轴云台+触屏+WiFi App+自动补光，拍 Vlog 单手操作，TikTok 店铺页 9.5K 已售。",
    verdict:"可以观望", vcls:"watch",
    url:"https://shop.tiktok.com/us/pdp/action-pro-max-video-camcorder-compact-digital-camera/1732843307548840002", img:"assets/image5.jpg" },
  { n:6, platform:"TikTok", name:"Vtopmart 24QT Foldable Clear Craft Storage Box",
    price:"$30.98", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $70,450，环比 +38.4%，7 日卖出 约 2.3 千件，597 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-17 至 2026-12-23；采集日期 2026-12-28",
    point:"24QT 大容量透明收纳箱，可折叠、带盖可叠放，手工用品分类一目了然。",
    verdict:"值得跟进", vcls:"follow",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image6.jpg" },
  { n:7, platform:"TikTok", name:"Shark CarpetForce Upright Carpet Cleaner",
    price:"$153.15", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $83,460，环比 +30.6%，7 日卖出 约 0.5 千件，120 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-17 至 2026-12-23；采集日期 2026-12-28",
    point:"立式地毯清洗机，深层洗地毯和沙发，家有宠物孩子的清洁刚需。",
    verdict:"可以观望", vcls:"watch",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image7.jpg" },
  { n:8, platform:"Instagram", name:"CMF by Nothing Speaker S Portable Bluetooth Speaker (Gray)",
    price:"$59.00", priceNote:"Walmart，USD；Nothing 官网同款 $59 在售",
    sales:"Reel 42.1K 赞、8,014 次分享；沃尔玛 5.0 星、8 条评价（商品页实测）",
    time:"数据时间段 2026-12-28 当日；采集日期 2026-12-28",
    point:"牛奶盒造型模块化音箱，可换旋钮、IP68 防水，18 小时续航。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.walmart.com/ip/CMF-Speaker-S-Portable-Bluetooth-Speaker-45mm-Full-Range-Driver-10W-RMS-18H-Playtime-IP68-Waterproof-Dustproof-Ultra-Bass-Bluetooth-6-0-NFC-Fast-Pair/20931409308", img:"assets/image8.jpg" },
  { n:9, platform:"Instagram", name:"Sony 1000X THE COLLEXION Wireless Noise Cancelling Headphones, Platinum",
    price:"$498.00", priceNote:"原价 $648.00，省 $150，Walmart，USD",
    sales:"Reel 9,628 赞；沃尔玛 3.9 星、13 条评价，Add to cart 可购（商品页实测）",
    time:"Reel 原发 2026-07-02，核价 2026-12-28；采集日期 2026-12-28",
    point:"奢华皮革旗舰降噪耳机，360 空间音频，20 小时续航。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.walmart.com/ip/Sony-1000X-THE-COLLEXION-Wireless-Noise-Cancelling-Headphones-Platinum/20291463987", img:"assets/image9.jpg" },
  { n:10, platform:"Reddit", name:"PlayStation Portal Remote Player (White, 8\" LCD)",
    price:"$359.99", priceNote:"Walmart 第三方卖家 Entrotek 售价，高于官方建议价，USD",
    sales:"热帖 922 赞、177 评论；沃尔玛 4.3 星、8,565 条评价，In 2K+ people's carts，Best seller（商品页实测）",
    time:"数据时间段 2026-12-27 至 2026-12-28；采集日期 2026-12-28",
    point:"PS5 串流掌机，新出午夜黑配色引爆讨论，8 英寸 LCD 屏。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.walmart.com/ip/PlayStation-Portal-Remote-Player-for-PS5-Console/5060699568", img:"assets/image10.jpg" },
  { n:11, platform:"Amazon", name:"FIVRAE 10Ft Extension Cord with Multiple Outlets, 8 Outlets and 4 USB Ports | 10 Feet Flat Plug Long Cord Surge Protector Power Strip for Home Office, College Dorm Room Essentials, ETL Listed, White",
    price:"$9.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 25 名，评分 4.7/5，564 条评价",
    time:"采集日期 2026-12-28",
    point:"10 英尺长线排插，8 个插孔+4 个 USB 口，带浪涌保护，ETL 认证，宿舍办公室都够用。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/FIVRAE-Extension-Multiple-Protector-Essentials/dp/B0GYHG5Z97/ref=zg_bs_g_electronics_d_sccl_25/137-0455693-9018546?psc=1", img:"assets/image11.jpg" },
  { n:12, platform:"Amazon", name:"Multi Plug Wall Outlet Surge Protector with 6-Outlet & 4 USB Ports(2USB-C) | Teiobar Outlet Extender with 900 Joules, Multiple Outlet Splitter for Home Office Dorm Room Essentials, ETL Listed, White",
    price:"$9.98", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 27 名，评分 4.7/5，1,459 条评价",
    time:"采集日期 2026-12-28",
    point:"墙插扩展器，6 插孔+4 USB（含 2 个 USB-C），900 焦耳浪涌保护，ETL 认证。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Multi-Plug-Outlet-Surge-Protector/dp/B0GH6XYLQK/ref=zg_bs_g_electronics_d_sccl_27/137-0455693-9018546?psc=1", img:"assets/image12.jpg" },
  { n:13, platform:"Amazon", name:"Handy Laundry Christmas Tree Storage Bag - Fits Up to 7.5 Ft Trees, Red | Waterproof Zippered Bag with Carry Handles - Protects Artificial Trees from Dust, Insects and Moisture - Durable and Reusable",
    price:"$9.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 4 名，评分 4.5/5，44,856 条评价",
    time:"采集日期 2026-12-28",
    point:"装 7.5 英尺圣诞树的大收纳袋，防水面料、双提手，圣诞季收纳刚需。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Christmas-Tree-Storage-Bag-Disassembled/dp/B00Q98YPBM/ref=zg_bs_g_home-garden_d_sccl_4/134-1148120-7788250?psc=1", img:"assets/image13.jpg" },
  { n:14, platform:"Amazon", name:"Etekcity Food Kitchen Scale, Digital Grams and Ounces, 11lb | Tare Function, Ideal for Baking, Weight Loss, Keto, Meal prep, Packages, Liquids and Jewelry, 304 Stainless Steel",
    price:"$9.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 22 名，评分 4.6/5，179,388 条评价",
    time:"采集日期 2026-12-28",
    point:"不锈钢厨房秤，克/盎司切换，11 磅量程、去皮功能，烘焙称量必备。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Etekcity-Multifunction-Stainless-Batteries-Included/dp/B0113UZJE2/ref=zg_bs_g_home-garden_d_sccl_22/134-1148120-7788250?psc=1", img:"assets/image14.jpg" },
  { n:15, platform:"阿里国际站", name:"Wholesale Vacuum Packing Machine 90Kpa Food Vacuum Sealer 130W Dual Pump (Boou VS-8001)",
    price:"US $48", priceNote:"1-200 件单价；201-500 件 US $46，501+ 件 US $43；1 件起订",
    sales:"商品页实测：已售 16 件，商品评分 4.3（3 条评价），供应商 Zhejiang Boou Electric Appliance Co., Ltd. 12 年、Verified、供应商评分 4.7/5.0（104 条评价）",
    time:"2026-12-28 当日商品页实测；采集日期 2026-12-28",
    point:"90Kpa 双泵大吸力、130W 家用真空封口，1 件起订。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.alibaba.com/product-detail/Wholesale-Vacuum-Packing-Machine-90Kpa-Food_1601588930389.html", img:"assets/image15.jpg" }
];
