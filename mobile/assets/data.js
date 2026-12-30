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
   当前内容：2026-12-31 正刊
   ============================================================ */

var DATA_DATE = "2026-12-31";
var EDITION = "正刊";
// 面板顶栏日期、统计、下载链接都从上面两个变量读，不写死在 index.html。

var PRODUCTS = [
  { n:1, platform:"Facebook", name:"Comfier Massage Pad with Movable Shiatsu Neck Pillow - 3603U",
    price:"$199.99", priceNote:"Comfier 官网核价，USD",
    sales:"Facebook 广告在投 20 天（2026-12-11 起）；评分、评价数、已售件数页面未显示",
    time:"采集日期 2026-12-31",
    point:"全身按摩垫，10 个振动马达、5 种模式×3 档强度，配 2 处加热与可移动指压颈枕，可分区按摩肩背腰腿。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.comfier.com/products/comfier-full-body-heating-massage-pad-with-movable-shiatsu-neck-massage-pillow-3603u", img:"assets/image1.jpg" },
  { n:2, platform:"TikTok", name:"D-BLOAT Advanced Debloat Powder, 30 Servings",
    price:"$29.99", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $60,520，环比 +18%，7 日卖出 约 2.0 千件，224 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-17 至 2026-12-23；采集日期 2026-12-31",
    point:"去水肿粉，30 份装，蜜桃芒果味；7 日营收 6.05 万美元、环比 +18%，224 位达人带货；蒲公英根、木槿花、接骨木等植物成分，主打去水肿、助消化。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.tiktokshop.com/pdp/d-bloat-daily-debloating-powder-by-ascend-labs-30-servings-reduces-bloating-supports-digestion/1731457847487534064", img:"assets/image2.jpg" },
  { n:3, platform:"TikTok", name:"Bambu Lab P2S 3D Printer",
    price:"$449.00", priceNote:"TokConnect 榜单价，TikTok Shop，USD",
    sales:"近7日营收 $77,680，环比 +12%，7 日卖出 约 173 件，232 位达人带货（TokConnect 估算，非平台官方）",
    time:"数据时间段 2026-12-17 至 2026-12-23；采集日期 2026-12-31",
    point:"拓竹封闭式桌面 3D 打印机，彩色触屏操控；7 日卖出约 173 件、营收 7.77 万美元、环比 +12%，232 位达人带货。",
    verdict:"可以观望", vcls:"watch",
    url:"https://tokconnect.com/trends/tiktok-shop/rising-products/", img:"assets/image3.jpg" },
  { n:4, platform:"Instagram", name:"Meraki® Espresso Machine",
    price:"$1,699.00", priceNote:"特价，原价 $1,999.00，Meraki 官网核价，USD",
    sales:"Reel 22.2K 赞、10.4K 次分享；商品页评分 4.91 星、606 条评价；官网称已交付 20,000+ 台、销往 40+ 国家",
    time:"采集日期 2026-12-31",
    point:"意式咖啡机，双锅炉+商用旋转泵、9 巴萃取、内置双秤与磨豆机、触屏操作，iF 金奖 2025；新年促销截至 1 月 3 日，附赠价值 $450 的 Ultimate Barista Kit。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.merakitech.com/products/meraki-espresso-machine", img:"assets/image4.jpg" },
  { n:5, platform:"Instagram", name:"Tailgate Car Key Drop - Mini Car Key Holder",
    price:"$59.99", priceNote:"特价，原价 $119.99，官网核价，USD",
    sales:"Reel 47.9K 赞、20.1K 次分享；商品页评分 4.8/5（15 条评价）；已售件数页面未显示",
    time:"采集日期 2026-12-31",
    point:"磁吸迷你车钥匙挂钩，可按车型定制，不用时可折叠收起；制作周期 2–4 周、再加 2–4 周运输。",
    verdict:"可以观望", vcls:"watch",
    url:"https://shoptailgatenow.com/products/tailgate-car-key-drop", img:"assets/image5.jpg" },
  { n:6, platform:"Amazon", name:"SUPERDANNY Extension Cord,Flat Plug Surge Protector Power Strip,10Ft | 8 AC & 4 USB Ports (2 USB C),Surge Protector with 1050J,Desk Charging Station for Home Office,College Dorm Room Essentials",
    price:"$15.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 43 名，评分 4.7/5，9,961 条评价",
    time:"采集日期 2026-12-31",
    point:"扁平插头防雷插线板，10 英尺线，8 个交流口+4 个 USB 口（含 2 个 USB-C），1050J 防浪涌；Electronics 榜第 43 名，评分 4.7/5、9961 条评价；家用办公宿舍多场景充电。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Extension-Multiple-Protector-Charging-Essentials/dp/B0DZ254SSR", img:"assets/image6.jpg" },
  { n:7, platform:"Amazon", name:"2027 Happy New Year Party Decorations Set, Black Gold Happy New Year Banner, 2027 banner Porch Sign, Foil Number Balloons, Latex Balloons,Swirl New Year Eve Party Supplies for Home Yard Decor",
    price:"$12.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 11 名，评分 4.8/5，48 条评价",
    time:"采集日期 2026-12-31",
    point:"2027 跨年派对装饰套装，黑金配色，横幅+门联+气球+拉花一站配齐；Home & Kitchen 榜第 11 名，评分 4.8/5；正值跨年夜当季。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Brand-baby%EF%BC%8CHappy-Triangle-Streamers-Decorations/dp/B0CRDF56S7/ref=zg_bs_g_home-garden_d_sccl_11/135-5166728-4722163?psc=1", img:"assets/image7.jpg" },
  { n:8, platform:"Amazon", name:"Astercook Cooking Spoon, 2 Pack, Nonstick Safe Silicone Spoonula Spatula | Long Wooden Handles, Heat Resistant, BPA-Free, Built-in Spoon Rest, Spatula Spoon For Stirring, Scooping, Scraping & Serving",
    price:"$14.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 18 名，评分 4.8/5，1,317 条评价",
    time:"采集日期 2026-12-31",
    point:"硅胶勺铲 2 支装，长木柄，耐热不粘锅，内置勺托；Home & Kitchen 榜第 18 名，评分 4.8/5、1317 条评价；搅拌、舀取、刮擦、上菜一勺多用。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Astercook-Cooking-Nonstick-Silicone-Spoonula/dp/B0GWCGDW49/ref=zg_bs_g_home-garden_d_sccl_18/135-5166728-4722163?psc=1", img:"assets/image8.jpg" },
  { n:9, platform:"Amazon", name:"Luxe Color Changing Foundation for Mature Skin, Color Matching, Medium | Color Matching, Adapts to Your Skin Tone, Lightweight, Hydrating Hyaluronic Acid & Peptides, Natural Matte Finish",
    price:"$29.45", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 4 名，评分 4.0/5，15,987 条评价",
    time:"采集日期 2026-12-31",
    point:"变色粉底液，遇肤变色、贴合肤色，含玻尿酸与胜肽、轻盈保湿自然哑光；Beauty 榜第 4 名，评分 4.0/5、15987 条评价。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Luxe-Color-Changing-Foundation-Medium/dp/B0G1VBDXYF/ref=zg_bs_g_beauty_d_sccl_4/131-3663805-4785456?psc=1", img:"assets/image9.jpg" },
  { n:10, platform:"Amazon", name:"Clean Skin Club Clean Towels XL®, 100% USDA Biobased Face Towel, Disposable Face Towelette, Eczema Association Accepted, Makeup Remover Dry Wipes, Ultra Soft, 1 Pack, 50 Ct",
    price:"$17.95", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 6 名，评分 4.8/5，42,194 条评价",
    time:"采集日期 2026-12-31",
    point:"一次性洗脸巾 XL，100% 生物基，湿疹协会认可，卸妆洁面两用；Beauty 榜第 6 名，评分 4.8/5、42194 条评价；50 片装。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Clean-Skin-Club-Disposable-Sensitive/dp/B07PBXXNCY/ref=zg_bs_g_beauty_d_sccl_6/131-3663805-4785456?psc=1", img:"assets/image10.jpg" },
  { n:11, platform:"Amazon", name:"Schylling NeeDoh Nice Cube - Sensory Squeeze Toy with Super Solid Squish - 2.25\" Cube - Color May Vary (Pack of 1)",
    price:"$9.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 1 名，评分 4.2/5，9,449 条评价",
    time:"采集日期 2026-12-31",
    point:"感官解压捏捏乐，超实心回弹手感，2.25 英寸方块；Toys & Games 榜第 1 名，评分 4.2/5、9449 条评价。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Schylling-NeeDoh-Sensory-Super-Squish/dp/B0BQZFVJTB/ref=zg_bs_g_toys-and-games_d_sccl_1/147-0838788-1643414?psc=1", img:"assets/image11.jpg" },
  { n:12, platform:"Amazon", name:"400 Card Sleeves Hard Plastic, Arjiekwei 3\"X 4\" Trading Card Holder, 35PT | Baseball Card Protectors for Collectible Cards Sports Football Game TCG Cards (200 Hard Sleeves + 200 Soft Sleeves)",
    price:"$19.99", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 4 名，评分 4.6/5，9,037 条评价",
    time:"采集日期 2026-12-31",
    point:"收藏卡保护套 400 只（200 硬套+200 软套），3×4 英寸、35PT；Toys & Games 榜第 4 名，评分 4.6/5、9037 条评价；棒球卡、球星卡、TCG 卡通用。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Sleeves-Baseball-Protectors-Toploaders-Collectible/dp/B0B7CJT5SP/ref=zg_bs_g_toys-and-games_d_sccl_4/147-0838788-1643414?psc=1", img:"assets/image12.jpg" },
  { n:13, platform:"Amazon", name:"BAND-AID Brand Flexible Fabric Adhesive Bandages, Assorted Sizes, 100 Count | Comfortable Protection, Sterile Wound Care for Minor Cuts, Scrapes & Burns, First Aid Kit Essential, Non-Stick Hurt-Free Pad",
    price:"$8.97", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 1 名，评分 4.8/5，101,740 条评价",
    time:"采集日期 2026-12-31",
    point:"弹性织物创可贴，100 片混合尺寸，舒适贴合、可拉伸随动；Sports & Outdoors 榜第 1 名，评分 4.8/5、101740 条评价；家庭急救常备。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Comfortable-Protection-Essential-Non-Stick-Hurt-Free/dp/B00B6A6XOK/ref=zg_bs_g_3375301_d_sccl_1/135-5166728-4722163?psc=1", img:"assets/image13.jpg" },
  { n:14, platform:"Amazon", name:"HotHands Hand Warmers Bulk Pack, 40 Pairs - America's Favorite Warmer",
    price:"$25.60", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 3 名，评分 4.8/5，53,142 条评价",
    time:"采集日期 2026-12-31",
    point:"暖手宝 40 对装，空气激活、即拆即热；Sports & Outdoors 榜第 3 名，评分 4.8/5、53142 条评价；冬季户外常备。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/HotHands-Hand-Warmers-Odorless-Activated/dp/B0007ZF4OA/ref=zg_bs_g_3375301_d_sccl_3/135-5166728-4722163?psc=1", img:"assets/image14.jpg" },
  { n:15, platform:"Amazon", name:"Amazon Basics Leak-Proof Dog and Puppy Potty Training Pee Pads with Quick-Dry 5-Layer Super Absorbent Design, Regular Size 22 x 22 inch, Blue & White, 100 Count",
    price:"$19.20", priceNote:"apiguru Best Sellers 接口，USD",
    sales:"Best Sellers 第 1 名，评分 4.4/5，221,288 条评价",
    time:"采集日期 2026-12-31",
    point:"宠物尿垫 100 片装，防漏、5 层快干超强吸水，22×22 英寸；Pet Supplies 榜第 1 名，评分 4.4/5、221288 条评价。",
    verdict:"可以观望", vcls:"watch",
    url:"https://www.amazon.com/Amazon-Basics-Leak-Proof-Quick-Dry-Absorbency/dp/B00MW8G62E/ref=zg_bs_g_pet-supplies_d_sccl_1/139-3318952-7924240?psc=1", img:"assets/image15.jpg" }
];
