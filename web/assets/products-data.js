/* ============================================================
 * 爆款信号器 · 数据层（爬虫喂数据口）
 * ------------------------------------------------------------
 * 本文件是面板唯一的数据来源：爬虫每天从 7 个源
 * （Facebook 3 / TikTok 3 / Instagram 2 / Reddit 2 / X 2 /
 *  Amazon 2 / 阿里国际站 1，共 15 款）抓取后，覆盖本文件即可，
 * 面板（index.html）只负责渲染，不写死任何一款数据。
 * 字段：photo 照片 / price 价格 / priceNote 价格备注 /
 *       platform 平台 / salesData 销售数据 / time 时间 /
 *       sellingPoint 卖点 / verdict 爆款判断 / sourceUrl 查看原品链接
 * 当前内容：2026-12-18 正刊
 * ============================================================ */
window.SIGNAL_DATA = {
  date: "2026-12-18",
  edition: "正刊",
  products: [
{id:1, photo:"assets/image1.jpg", name:"Cat Exercise Wheel by One Fast Cat", platform:"Facebook",
 price:"$179，现价；原价 $199", priceNote:"官网商品页实测，USD",
 salesData:"4.5/5（3,086 条评价）（官网商品页，2026-12-18 核实）",
 time:"采集日期 2026-12-18",
 sellingPoint:"猫咪室内跑步轮，释放精力，居家健身好帮手。",
 verdict:"可以观望", verdictClass:"watch",
 sourceUrl:"https://onefastcat.com/products/cat-wheel"},
{id:2, photo:"assets/image2.jpg", name:"Autumn and winter simple stylish letter knit tote bag", platform:"TikTok",
 price:"$8.81，现价", priceNote:"TikTok Shop 商品页实测，USD；TokConnect 榜单价 $19.24 未复现，同名 $19.99 款美区不可售",
 salesData:"4.7/5（1,402 条全球评价），已售 19.2K；卖家 Cloud Bag（TikTok Shop 商品页，2026-12-18 核实）",
 time:"数据时间段 2026-12-07 至 2026-12-13；采集日期 2026-12-18",
 sellingPoint:"针织大容量托特包，多色可选，通勤购物旅行都百搭。",
 verdict:"可以观望", verdictClass:"watch",
 sourceUrl:"https://shop.tiktok.com/us/pdp/autumn-winter-canvas-tote-bag-large-capacity-multiple-colors/1732761936770535623"},
{id:3, photo:"assets/image3.jpg", name:"VORTRO Red Light Therapy Mat for Body Irradiance（商品页标题 Red Light Therapy Mat 1370 LEDs 660nm 850nm）", platform:"TikTok",
 price:"$239.99，现价", priceNote:"默认 40\"×16.5\" 款；同系列规格价 $135–$597；TikTok Shop 商品页实测，USD；TokConnect 榜单价 $110.92 未复现",
 salesData:"4.7/5（367 条评价），已售 4.6K；店铺 4.5/5、已售 7,544；卖家 VORTRO SHOP；榜单近 7 日营收 TokConnect 估算（TikTok Shop 商品页，2026-12-18 核实）",
 time:"数据时间段 2026-12-07 至 2026-12-13；采集日期 2026-12-18",
 sellingPoint:"1370 颗红光灯珠全身理疗，660+850nm 双波长。",
 verdict:"可以观望", verdictClass:"watch",
 sourceUrl:"https://shop.tiktok.com/us/pdp/red-light-therapy-mat-for-full-body-pain-relief-1370-leds/1732562674484351408"},
{id:4, photo:"assets/image4.jpg", name:"L'ANGE HAIR VolumeBoost Lightweight Hot Air Brush", platform:"TikTok",
 price:"$49.00，现价", priceNote:"TikTok Shop 商品页实测，USD；TokConnect 榜单价 $37.00 未复现",
 salesData:"4.6/5（3,590 条全球评价），已售 36.2K；卖家 L'ange Hair 官方店（TikTok Shop 商品页，2026-12-18 核实）",
 time:"数据时间段 2026-12-07 至 2026-12-13；采集日期 2026-12-18",
 sellingPoint:"60mm 陶瓷离子热风梳，椰子油润发，两档热风加冷风定型。",
 verdict:"可以观望", verdictClass:"watch",
 sourceUrl:"https://shop.tiktok.com/us/pdp/lange-volumeboost-60mm-ceramic-hair-brush-dryer-ionic/1731600977848144368"},
{id:5, photo:"assets/image5.jpg", name:"OREA Z1 MK2 No Bypass Brewer", platform:"Instagram",
 price:"Rp1,299,000", priceNote:"印尼盾，印尼经销商 The Coffee Folks 官网实测",
 salesData:"评价 0 条，在售可订（官网商品页，2026-12-18 核实）",
 time:"采集日期 2026-12-18",
 sellingPoint:"无旁路手冲咖啡器，萃取更均匀，风味更干净。",
 verdict:"可以观望", verdictClass:"watch",
 sourceUrl:"https://thecoffeefolksid.com/shop/product/orea-z1-mk2-brewer/"},
{id:6, photo:"assets/image6.jpg", name:"WAKCAS Emergency Stop MagSafe iPhone Duo Case", platform:"Instagram",
 price:"$68.99 起", priceNote:"套装 $99.99）（官网商品页实测，USD",
 salesData:"评分与评价数页面未显示（官网商品页，2026-12-18 核实）",
 time:"采集日期 2026-12-18",
 sellingPoint:"急停按钮造型手机壳，MagSafe 磁吸，潮酷又防摔。",
 verdict:"可以观望", verdictClass:"watch",
 sourceUrl:"https://thewakcas.com/products/wakcas-emergency-stop-magsafe-iphone-duo-case"},
{id:7, photo:"assets/image7.jpg", name:"L.L.Bean Men's Wool Peacoat, Italian Wool Shell With Thinsulate Insulation", platform:"Reddit",
 price:"$330.00，现价", priceNote:"站内 20% OFF 活动进行中；官网商品页实测，USD",
 salesData:"4.4/5（683 条评价）（官网商品页，2026-12-18 核实）",
 time:"采集日期 2026-12-18",
 sellingPoint:"意大利羊毛加保暖棉，经典大衣耐穿保暖。",
 verdict:"可以观望", verdictClass:"watch",
 sourceUrl:"https://www.llbean.com/llb/shop/111434"},
{id:8, photo:"assets/image8.jpg", name:"Apple iPad, 10.2-Inch, Wi-Fi, 32GB, Space Gray (Renewed)", platform:"Amazon",
 price:"$95.20", priceNote:"apiguru Best Sellers 接口，USD",
 salesData:"Best Sellers 第 25 名，评分 4.1/5，17,111 条评价",
 time:"采集日期 2026-12-18",
 sellingPoint:"10.2 英寸翻新 iPad，32GB 存储，低价入门苹果平板。",
 verdict:"可以观望", verdictClass:"watch",
 sourceUrl:"https://www.amazon.com/Apple-iPad-10-2-Inch-Wi-Fi-32GB/dp/B08264XHCZ/ref=zg_bs_g_electronics_d_sccl_25/135-8552181-2261068?psc=1"},
{id:9, photo:"assets/image9.jpg", name:"Sony WH-CH530 Wireless On-Ear Bluetooth Headphones with Microphone, Black | Comfortable Lightweight Design, Up to 55 Hrs Battery with Quick Charging, Multipoint Connection, Clear Calls, Swivel design", platform:"Amazon",
 price:"$38.00", priceNote:"apiguru Best Sellers 接口，USD",
 salesData:"Best Sellers 第 43 名，评分 4.6/5，868 条评价",
 time:"采集日期 2026-12-18",
 sellingPoint:"轻便贴耳式蓝牙耳机，55 小时续航，多点连接，通话清晰。",
 verdict:"可以观望", verdictClass:"watch",
 sourceUrl:"https://www.amazon.com/Sony-Headphones-Microphone-Comfortable-Lightweight/dp/B0HFB8JYK3"},
{id:10, photo:"assets/image10.jpg", name:"7000mAh Rechargeable Personal Mini Semiconductor Refrigeration Neck Fan（7000 毫安时可充电个人迷你半导体制冷吊颈风扇）", platform:"阿里国际站",
 price:"$27.26", priceNote:"2–99 件区间价；商品页实测，USD",
 salesData:"商品评分 4.3/5（3 条评价）、已售 581 件；店铺评分 4.5/5（3,191 条）、准时发货率 98.8%；供应商 Shenzhen Yuzhuo Technology Co., Ltd.（13 年）；起订量 2 件（未找到起订 1 件且销量相当的同款）",
 time:"采集日期 2026-12-18",
 sellingPoint:"半导体制冷制热双模式，7000mAh 长续航，解放双手。",
 verdict:"可以观望", verdictClass:"watch",
 sourceUrl:"https://www.alibaba.com/product-detail/7000mAh-Rechargeable-Personal-Mini-Semiconductor-Refrigeration_1601558613211.html"}
  ]
};
