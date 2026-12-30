import { resolveBrandKey } from '../i18n/modelTranslator';
import {
  getPublicVehicleImageByYearModel,
  normalizePowertrain,
  normalizeRawPowertrain,
  parseCsvMatrix,
} from '../services/googleDrive';
import { ModelKeyFeatures, RawPowertrainType, VehicleModel } from '../types';

/**
 * Source: 二手车采购需求价 (public/assets/aistudio/_________3b111abc)
 * 29 reference vehicle models indexed by Model ID.
 */
export const OFFICIAL_MODELS_CSV = `ID,品牌,车型中文,车型英文,版型详情,动力形式,年份,里程,Purchase Price,FOB ￥ Reference,FOB$ Reference
2027TOYOTA01,丰田,RAV4,RAV4,2023款 RAV4荣放 2.0L CVT两驱都市版,ICE,1-3年,小于60000 Km,"  85,000 ","  97,125.0 ","  14,496 "
2027TOYOTA02,丰田,威兰达,RAV4,2023款 威兰达新能源 高性能版 2.5L 四驱激擎版,PHEV,1-3年,小于60000 Km,"  120,000 ","  133,875.0 ","  19,981 "
2027TOYOTA03,丰田,汉兰达,Highlander,2023款 汉兰达 2.5L智能电混双擎两驱尊贵版 7座,HEV,1-3年,小于60000 Km,"  175,000 ","  191,625.0 ","  28,601 "
2027TOYOTA04,丰田,汉兰达,Highlander,2024款 汉兰达 380T 四驱尊贵版 7座,ICE,1-3年,小于60000 Km,"  180,000 ","  196,875.0 ","  29,384 "
2027TOYOTA05,丰田,锋兰达,Corolla Cross,2024款 锋兰达 2.0L CVT精英版,ICE,1-3年,小于60000 Km,"  68,000 ","  79,275.0 ","  11,832 "
2027TOYOTA06,丰田,卡罗拉锐放,Corolla Cross,2023款 卡罗拉锐放 双擎 2.0L 先锋版,HEV,1-3年,小于60000 Km,"  72,000 ","  83,475.0 ","  12,459 "
2027TOYOTA07,丰田,卡罗拉锐放,Corolla Cross,2024款 卡罗拉锐放 2.0L 先锋版,ICE,1-3年,小于60000 Km,"  70,000 ","  81,375.0 ","  12,146 "
2027TOYOTA08,丰田,普拉多,PRADO,2024款 普拉多 2.4T 全能TX版,ICE,1-3年,小于60000 Km,"  300,000 ","  322,875.0 ","  48,190 "
2027NISSAN01,日产,劲客,Kicks,2023款 劲客 劲情版 1.5L 淋漓「劲」致 豪华版,ICE,1-3年,小于60000 Km,"  50,000 ","  60,375.0 ","  9,011 "
2027NISSAN02,日产,逍客,Qashqai,2023款 逍客 经典 2.0L CVT XV Prem.智享版,ICE,1-3年,小于60000 Km,"  56,000 ","  66,675.0 ","  9,951 "
2027NISSAN03,日产,奇骏,X-Trail,2024款 奇骏 荣誉 2.0L 两驱领先版,ICE,1-3年,小于60000 Km,"  90,000 ","  102,375.0 ","  15,280 "
2027NISSAN04,日产,奇骏,X-Trail,2023款 奇骏 e-POWER 超混双电机四驱豪华版,REEV,1-3年,小于60000 Km,"  100,000 ","  112,875.0 ","  16,847 "
2027KIA01,起亚,狮铂拓界,Sportage,2023款 狮铂拓界 1.5T 两驱豪华版,ICE,1-3年,小于60000 Km,"  75,000 ","  86,625.0 ","  12,929 "
2027HYUNDA01,现代,途胜,TUCSON,2023款 途胜L 1.5T 自动两驱DLX豪华版,ICE,1-3年,小于60000 Km,"  80,000 ","  91,875.0 ","  13,713 "
2027HYUNDA02,现代,途胜,TUCSON,2023款 途胜L 1.5T 自动两驱GLS领先版,ICE,1-3年,小于60000 Km,"  76,000 ","  87,675.0 ","  13,086 "
2027HYUNDA03,现代,胜达,Santa Fe,2024款 胜达 2.0T 探索家Pro,ICE,1-3年,小于60000 Km,"  110,000 ","  123,375.0 ","  18,414 "
2027HYUNDA04,现代,胜达,Santa Fe,2023款 胜达 旅行家 380T GDi 自动两驱LUX尊贵版,ICE,1-3年,小于60000 Km,"  100,000 ","  112,875.0 ","  16,847 "
2027BMW01,宝马,X1,X1,2024款 宝马X1 xDrive25Li M运动套装,ICE,1-3年,小于60000 Km,"  120,000 ","  133,875.0 ","  19,981 "
2027BMW02,宝马,X3,X3,2023款 宝马X3 xDrive25i M运动套装,ICE,1-3年,小于60000 Km,"  160,000 ","  175,875.0 ","  26,250 "
2027BMW03,宝马,X5,X5,2023款 宝马X5 xDrive 30Li 尊享型M运动套装,ICE,1-3年,小于60000 Km,"  330,000 ","  354,375.0 ","  52,892 "
2027BMW04,宝马,iX1,iX1,2023款 宝马iX1 xDrive30L M运动套装,BEV,1-3年,小于60000 Km,"  105,000 ","  118,125.0 ","  17,631 "
2027BYD01,BYD,元 UP,Yuan Pro,2024款 元PLUS 荣耀版 430KM 领先型,BEV,1-3年,小于60000 Km,"  60,000 ","  70,875.0 ","  10,578 "
2027BYD02,BYD,元 PLUS,Yuan Plus,2024款 元PLUS 荣耀版 510KM 超越型,BEV,1-3年,小于60000 Km,"  70,000 ","  81,375.0 ","  12,146 "
2027BYD03,BYD,宋 PLUS DM-i,Song Pro,2025款 宋PLUS新能源 DM-i 112KM 尊贵型,PHEV,1-3年,小于60000 Km,"  85,000 ","  97,125.0 ","  14,496 "
2027CHERY01,奇瑞,瑞虎8,Tiggo 8,2025款 瑞虎8 卓越版 230TCI 自动豪华版 7座,ICE,1-3年,小于60000 Km,"  56,000 ","  66,675.0 ","  9,951 "
2027CHERY02,奇瑞,瑞虎7,Tiggo 7,2024款 瑞虎7 超能版 1.5T CVT超能豪华,ICE,1-3年,小于60000 Km,"  45,000 ","  55,125.0 ","  8,228 "
2027CHERY03,奇瑞,瑞虎5X,Tiggo 4,2023款 瑞虎5x 1.5L CVT豪华型,ICE,1-3年,小于60000 Km,"  35,000 ","  44,625.0 ","  6,660 "
2027CHERY04,奇瑞,瑞虎8PRO,Tiggo 8,2024款 瑞虎8 PRO 冠军版 290T 两驱巅峰版 7座,ICE,1-3年,小于60000 Km,"  60,000 ","  70,875.0 ","  10,578 "
2027CHERY05,奇瑞,瑞虎7,Tiggo 7,2023款 瑞虎7PLUS 智远版,PHEV,1-3年,小于60000 Km,"  61,000 ","  71,925.0 ","  10,735 "
2027BYD04,BYD,元 Pro,Yuan Pro,2022款 元Pro 401KM 尊贵型,BEV,1-3年,小于60000 Km,"  51,000 ","  51,000.0 ","  7,612 "
2027BYD05,BYD,宋 Pro DM-i,Song Pro DM-i,2023款 宋Pro新能源 DM-i 51KM 豪华型,PHEV,1-3年,小于60000 Km,"  45,000 ","  45,000.0 ","  6,716 "
2027CHERY06,捷途,旅行者,Jetour Traveler (T2),2025款 捷途旅行者 2.0TD DCT XWD 发现畅行版,ICE,1-3年,小于60000 Km,"  102,180 ","  102,180.0 ","  15,251 "
2027TOYOTA09,丰田,卡罗拉,Corolla,2022款 卡罗拉 1.2T S-CVT先锋PLUS版,ICE,1-3年,小于60000 Km,"  67,000 ","  67,000.0 ","  10,000 "
2027TOYOTA10,丰田,C-HR,C-HR,2023款 C-HR 2.0L 精英版,ICE,1-3年,小于60000 Km,"  67,000 ","  67,000.0 ","  10,000 "`;

/**
 * Source: Key Features By ID (public/assets/aistudio/Key_Features_By_ID_eced7163)
 */
export const OFFICIAL_KEY_FEATURES_CSV = `ID,品牌,车型中文,车型英文,版型详情,动力形式,FOB$ Reference,车型简介,1. 舒适性配置,2. 动力性能,3. 安全与科技配置,语言,更新时间,参考来源
2027TOYOTA01,丰田,RAV4,RAV4,2023款 RAV4荣放 2.0L CVT两驱都市版,ICE,"14,496",TNGA-K 平台紧凑型燃油 SUV，2.0L+CVT（WLTC 约 6.0L/100km），标配 TSS L2 智驾，维保经济、残值稳定。,"1. 车身 4600×1855×1680mm / 轴距 2690mm，5 座实用布局
2. 后排独立空调出风口，提升后排温控效率
3. 耐磨织物座椅，后排支持比例放倒扩展装载空间
4. 18 英寸轮毂 + 多功能方向盘，结构简洁易维护","1. 2.0L 自吸（M20D-FKS）：126kW（171Ps）/ 206N·m
2. 模拟 10 挡 CVT 变速箱，前置前驱布局
3. WLTC 综合油耗约 6.0L/100km，燃油经济性突出","1. TSS 智行安全 L2 级：全速域 ACC、PCS 主动刹车、LDA/LTA 车道保持
2. 多安全气囊 + TNGA 高刚性车身结构
3. LED 远近光大灯 + 中控多媒体触控屏",中文,2026/12/28 07:12:00,"https://www.pcauto.com.cn/"
2027TOYOTA02,丰田,威兰达,RAV4,2023款 威兰达新能源 高性能版 2.5L 四驱激擎版,PHEV,"19,981",2.5L 双电机插混旗舰四驱 SUV，综合功率 225kW（306Ps），WLTC 纯电续航 73km，兼顾强动力与高阶舒适配置。,"1. 车身 4665×1855×1690mm / 轴距 2690mm
2. 真皮/仿皮混搭座椅，前排标配加热 + 通风
3. 全景天窗 + 电动后备厢，配独立后排出风口
4. 支持 V2L 外部放电，适配露营及应急供电","1. 2.5L + 前后双电机 PHEV：综合功率 225kW（约 306Ps），0–100km/h 进入 7s 级
2. E-FOUR 电子四驱 + E-CVT 变速箱，湿滑路况牵引力突出
3. 三元锂动力电池，WLTC 纯电续航约 73km","1. TSS 智行安全 L2 级：全速 ACC、车道居中、主动刹车
2. 360° 全景影像，降低泊车与窄路盲区
3. 大尺寸液晶仪表 + 智能中控屏（在线导航/语音交互）",中文,2026/12/28 07:12:00,"https://www.autohome.com.cn/"
2027TOYOTA03,丰田,汉兰达,Highlander,2023款 汉兰达 2.5L智能电混双擎两驱尊贵版 7座,HEV,"28,601",2.5L 智能电混双擎 7 座中大型 SUV，综合 246Ps，WLTC 油耗 5.3–5.8L/100km，主打大空间与低燃油成本。,"1. 车身 4965×1930×1750mm / 轴距 2850mm，2+3+2 七座布局
2. 真皮座椅，主副驾电动调节 + 前排座椅加热
3. 三区独立自动空调 + 分段式可开启全景天窗
4. 感应式电动尾门（带记忆）+ 车顶行李架","1. 2.5L（139kW）+ 前置电机（134kW/270N·m），综合 181kW（246Ps）
2. E-CVT 电子无级变速箱，前置前驱布局
3. WLTC 综合油耗 5.3–5.8L/100km，配 65L 油箱
4. 麦弗逊前悬 / E 型多连杆独立后悬，滤震均衡","1. TSS 智行安全 L2 级：全速域 ACC、车道保持、主动刹车
2. 全方位前后泊车雷达 + 倒车影像
3. 无钥匙进入 / 一键启动 + 全车多气囊防护",中文,2026/12/28 07:12:00,"https://www.gac-toyota.com.cn/"
2027TOYOTA04,丰田,汉兰达,Highlander,2024款 汉兰达 380T 四驱尊贵版 7座,ICE,"29,384",2024款 380T 四驱 7 座燃油旗舰，搭载 2.0T（248Ps/380N·m）+ 8AT + 适时四驱，兼顾高速动力与多路况通过性。,"1. 车身 4965×1930×1750mm / 轴距 2850mm，2+3+2 七座布局
2. 真皮座椅 + 主副驾电动调节 + 前排座椅加热
3. 可开启全景天窗 + 三区独立自动恒温空调
4. 感应式电动尾门（带记忆），整备质量约 2040kg","1. 2.0T（S20A）：182kW（248Ps）/ 380N·m，需加注 95# 汽油
2. 8AT 手自一体变速箱 + 前置适时四驱系统
3. WLTC 综合油耗 8.74L/100km，油箱容积 68L","1. TSS 智行安全 L2 级：全速 ACC、主动刹车、车道保持
2. 2024 款优化车机：支持 CarPlay / HiCar / CarLife 互联及语音
3. 全方位泊车雷达 + 倒车影像 + 无钥匙进入/启动",中文,2026/12/28 07:12:00,"https://www.autohome.com.cn/"
2027TOYOTA05,丰田,锋兰达,Yaris Cross,2024款 锋兰达 2.0L CVT精英版,ICE,"11,832",TNGA-C 入门紧凑型 SUV，2.0L+CVT（WLTC 约 6.15L/100km），标配 7 气囊与 TSS 3.0（L2 智驾）。,"1. 车身 4485×1825×1620mm / 轴距 2640mm，城市转弯与泊车灵活
2. 织物耐磨座椅，主驾 6 向 / 副驾 4 向手动调节
3. 5 座布局，后备厢结构规整满足日常通勤装载","1. 2.0L 直列四缸自吸：126kW（171Ps）
2. 模拟 10 挡 CVT 变速箱，前置前驱布局
3. WLTC 综合油耗约 6.15L/100km，保养成本低","1. 标配 7 安全气囊（含主驾膝部气囊 + 前后一体式侧气帘）
2. TSS 3.0 L2 级智驾：PCS 预碰撞、DRCC 全速巡航、LTA 车道循迹
3. 标配 RSA 道路交通标识识别",中文,2026/12/28 07:12:00,"https://www.autohome.com.cn/"
2027TOYOTA06,丰田,卡罗拉锐放,Corolla Cross,2023款 卡罗拉锐放 双擎 2.0L 先锋版,HEV,"12,459",2.0L 智能电混双擎紧凑型 SUV，综合功率 144kW（196Ps），WLTC 油耗约 4.5L/100km，标配 7 气囊、TSS 3.0 与 9 英寸大屏。,"1. 车身 4460×1825×1620mm / 轴距 2640mm，5 座实用布局
2. 耐磨织物手动调节座椅，混动低速纯电行驶噪音低
3. 底盘滤震均衡，适合高频通勤及运营场景","1. 2.0L 油电混动（HEV）：系统综合功率 144kW（约 196Ps）
2. E-CVT 电子无级变速箱，前置前驱，无需外接充电
3. WLTC 综合油耗约 4.5L/100km，燃油经济性同级领先","1. 标配 7 安全气囊（含主驾膝部气囊 + 前后侧气帘）
2. TSS 3.0 L2 级智驾：DRCC 全速巡航、主动刹车、车道保持
3. 7 英寸液晶仪表 + 9 英寸悬浮屏，支持 CarPlay / HiCar / CarLife",中文,2026/12/28 07:12:00,"https://www.autohome.com.cn/"
2027TOYOTA07,丰田,卡罗拉锐放,Corolla Cross,2024款 卡罗拉锐放 2.0L 先锋版,ICE,"12,146",2024款 2.0L 燃油入门版，升级 10.25 英寸中控大屏，标配 7 气囊与 TSS 3.0（L2 智驾），机械结构成熟可靠。,"1. 车身 4460×1825×1620mm / 轴距 2640mm，5 座空间充裕
2. 织物座椅 + 手动多向调节，耐晒耐用、后期打理成本低
3. 后备厢开口规整，支持后排放倒扩展容积","1. 2.0L 直列四缸自吸：126kW（171Ps）
2. 模拟 10 挡 CVT 变速箱，前置前驱，全球配件通用
3. 动力输出线性平顺，常规保养简单经济","1. 10.25 英寸悬浮中控屏，支持主流智能手机互联
2. 标配 7 安全气囊（含主驾膝部气囊 + 前后侧气帘）
3. TSS 3.0 L2 级智驾：全速域巡航、车道循迹、PCS 主动刹车",中文,2026/12/28 07:12:00,"https://www.autohome.com.cn/"
2027TOYOTA08,丰田,普拉多,PRADO,2024款 普拉多 2.4T 全能TX版,ICE,"48,190",非承载式硬派越野旗舰，2.4T 混动综合 243kW/630N·m + 8AT + 全时四驱托森中差，全能TX版配齐真皮通风加热与 360 影像。,"1. 车身 4915×1980×1925mm / 轴距 2850mm，可选 5 座 / 6 座（2+2+2）
2. 真皮座椅，主副驾电动调节（主驾带腰托），前排加热 + 通风
3. 三区独立自动空调 + 电动天窗 + 10 扬声器音响
4. 电动尾门（后风挡支持单独开启）+ 后排隐私玻璃 + 外后视镜记忆/下翻","1. 2.4T i-FORCE MAX 混动：综合功率 243kW / 综合扭矩 630N·m
2. 8AT 手自一体变速箱 + 非承载式大梁车身
3. 全时四驱 + 托森 LSD 可锁止中央差速器，越野脱困能力突出","1. 12.3 英寸中控屏，支持语音交互、OTA 及 CarPlay / HiCar 互联
2. 360° 全景影像 + BSM 并线盲区监测 + RCTA 后方预警 + 驻车防碰撞辅助
3. TSS 3.0 L2 级智驾：全速 DRCC、PCS 预碰撞、LTA 车道保持、RSA 标识识别
4. 全车多气囊（含前排中央气囊、膝部气囊及前后一体式侧气帘）",中文,2026/12/28 07:12:00,"https://www.autohome.com.cn/"
2027NISSAN01,日产,劲客,Kicks,2023款 劲客 劲情版 1.5L 淋漓「劲」致 豪华版,ICE,"9,011",入门城市小型 SUV，1.5L+CVT（WLTC 6.59L/100km），配备无钥匙进入/启动、LED 大灯及倒车影像，采购与使用门槛低。,"1. 车身 4312×1760×1613mm / 轴距 2620mm，窄路与城市停车便捷
2. 皮质/织物混搭座椅，兼顾支撑感与耐脏实用性
3. 配备无钥匙进入 + 一键启动","1. 1.5L 四缸自吸：90kW（122Ps）/ 143N·m
2. 模拟 6 挡 CVT 变速箱，前置前驱布局
3. WLTC 综合油耗 6.59L/100km，维保经济可靠","1. 主副驾气囊 + 前排侧气囊 + 胎压数值显示
2. 倒车影像 + 定速巡航，日常通勤辅助实用
3. LED 前大灯 + 中控彩色触控屏",中文,2026/12/28 07:12:00,https://www.autohome.com.cn/
2027NISSAN02,日产,逍客,Qashqai,2023款 逍客 经典 2.0L CVT XV Prem.智享版,ICE,"9,951",经典 2.0L 四缸紧凑型 SUV，智享版配齐全景天窗、主驾电动皮质座椅、360° 全景影像及 ProPILOT L2 智驾。,"1. 车身 4401×1837×1611mm / 轴距 2646mm
2. 皮质座椅，主驾驶支持电动调节
3. 配备全景天窗，车厢采光通透","1. 2.0L 四缸自吸（MR20）：111kW（151Ps）/ 194N·m
2. 模拟 7 挡 CVT 变速箱，前置前驱布局
3. 成熟自然吸气动力，耐用口碑与全球配件供应稳定","1. ProPILOT 超智驾（L2 级）：车道保持、主动刹车等
2. 360° 全景影像系统，消除泊车四周盲区
3. LED 前大灯 + 车联网多媒体系统",中文,2026/12/28 07:12:00,"https://auto.163.com/"
2027NISSAN03,日产,奇骏,X-Trail,2024款 奇骏 荣誉 2.0L 两驱领先版,ICE,"15,280",经典四缸 2.0L+CVT 大空间 SUV（轴距 2706mm），升级 12.3 英寸中控屏与 360° 全景影像，皮实耐用。,"1. 车身 4675×1820×1722mm / 轴距 2706mm，后排空间宽大
2. 配备 EYE-MAX 全景天窗，采光视野开阔
3. 舒适取向座椅与规整后备厢，适配家庭多场景装载","1. 2.0L 四缸自吸：111kW（151Ps）/ 194N·m
2. 模拟 7 挡 CVT 变速箱，前置前驱布局
3. WLTC 综合油耗约 6.36–7.05L/100km，维保成本低","1. 12.3 英寸高清中控屏 + Nissan Connect 超智联系统
2. 360° 全景影像 + 倒车雷达，大车身泊车清晰直观
3. LED 飞翼前大灯 + 自动驻车 + 上坡辅助",中文,2026/12/28 07:12:00,"https://www.autohome.com.cn/"
2027NISSAN04,日产,奇骏,X-Trail,2023款 奇骏 e-POWER 超混双电机四驱豪华版,REEV,"16,847",第二代 e-POWER 全时电驱四驱 SUV，无需充电，双电机瞬时扭矩强（前 330N·m/后 195N·m），WLTC 油耗约 5.2L/100km。,"1. 车身 4681×1840×1730mm / 轴距 2706mm
2. 配备全景天窗 + ANC 主动降噪技术，行驶静谧度高
3. 无钥匙进入，兼顾大空间家庭舒适性与便利度","1. 1.5T 专职高效发电 + 100% 电机直驱（无需外接充电）
2. 双电机四驱：前 150kW/330N·m + 后 100kW/195N·m，配单速变速箱
3. e-4ORCE 电子四驱（雪地/越野等多路况模式）
4. WLTC 综合油耗约 5.2L/100km","1. L2 级智能驾驶辅助系统，缓解高速通勤疲劳
2. e-4ORCE 精准扭矩分配，提升湿滑路面弯道与制动稳定
3. LED 前大灯 + 智能车机互联系统",中文,2026/12/28 07:12:00,"https://auto.sina.cn/"
2027KIA01,起亚,狮铂拓界,Sportage,2023款 狮铂拓界 1.5T 两驱豪华版,ICE,"12,929",i-GMP 平台紧凑型 SUV，全系标配 1.5T CVVD（200Ps/253N·m）+ 8AT 动力总成及 2755mm 长轴距，机械素质突出。,"1. 车身 4670×1865×1678mm / 轴距 2755mm，后排腿部空间越级
2. 隔音用料强化，底盘调校紧致扎实、滤震韧性佳
3. 新一代现代感座舱设计，兼顾储物实用与乘坐宽适","1. 1.5T CVVD 涡轮增压：147kW（200Ps）/ 253N·m
2. 标配 8AT 手自一体变速箱，换挡平顺且可靠性优于双离合
3. 前置前驱 i-GMP 低重心架构，兼顾操控响应与高速稳健","1. 一体式双联屏座舱，信息显示清晰、操作直观
2. 高辨识度回旋镖 LED 日行灯组，夜间照明清晰
3. 配备完善的主动安全辅助及车身电子稳定控制",中文,2026/12/28 07:12:00,"https://www.autohome.com.cn/"
2027HYUNDA01,现代,途胜,TUCSON,2023款 途胜L 1.5T 自动两驱DLX豪华版,ICE,"13,713",途胜L 中配主力款，200Ps 1.5T+8AT 与 2755mm 轴距，补齐全景天窗及 Hyundai SmartSense L2 级智驾。,"1. 车身 4670×1865×1690mm / 轴距 2755mm，5 座大空间
2. DLX 豪华版升级全景天窗及更丰富的座椅调节配置
3. 后备厢容积宽敞规整，满足家庭日常与长途出游","1. 1.5T CVVD 涡轮增压：147kW（200Ps）/ 253N·m
2. 8AT 手自一体变速箱，换挡平顺耐用
3. 前置前驱 i-GMP 平台，高速行驶稳定性均衡","1. Hyundai SmartSense L2 级：车道保持、主动刹车等辅助驾驶
2. 高清中控屏与车机互联功能，导航操作便捷
3. 隐藏式参数化 LED 日行灯 + 多安全气囊防护",中文,2026/12/28 07:12:00,"https://auto.163.com/"
2027HYUNDA02,现代,途胜,TUCSON,2023款 途胜L 1.5T 自动两驱GLS领先版,ICE,"13,086",途胜L 高性价比入门款，保留同级少见的 200Ps 1.5T+8AT 三大件与 2755mm 轴距，采购成本优势明显。,"1. 车身 4670×1865×1690mm / 轴距 2755mm，后排空间与高配一致
2. 车内空间利用率高，后备厢平整宽大
3. 基础实用配置完备，后期维护费用经济","1. 1.5T CVVD 涡轮增压：147kW（200Ps）/ 253N·m
2. 8AT 手自一体变速箱，前置前驱布局
3. i-GMP 低重心底盘，兼顾操控与舒适","1. 配备中控大屏多媒体、倒车影像与定速巡航
2. 自动大灯 + LED 照明组件，夜间行车省心
3. 多安全气囊 + 车身电子稳定系统",中文,2026/12/28 07:12:00,"https://auto.163.com/"
2027HYUNDA03,现代,胜达,SANTA,2024款 胜达 2.0T 探索家Pro,ICE,"18,414",第五代硬派“方盒子”中大型 SUV，升级 2.0T（248Ps/353N·m）+ 8AT、双 12.3 英寸曲面连屏及 L2 级智驾，后备厢最大 2046L。,"1. 车身 4830×1900×1780mm / 轴距 2815mm，二/三排放倒纯平最大 2046L
2. 配备双区自动空调、车载空气净化器与电动尾门
3. 前排双机位手机无线充电 + 20 英寸轮毂","1. 2.0T 涡轮增压（G4NN）：182kW（248Ps）/ 353N·m（1500–4500rpm）
2. 全面升级 8AT 手自一体变速箱（替代老款双离合）
3. 油箱容积 67L，适配长途高速巡航","1. 双 12.3 英寸一体式曲面连屏，显示清晰度高
2. Smart Sense L2 级智驾：全速 ACC、车道居中保持、主动刹车
3. 贯穿式 H 形 LED 前大灯，夜间辨识与照明范围优异",中文,2026/12/28 07:12:00,"https://www.beijing-hyundai.com.cn/"
2027HYUNDA04,现代,胜达,SANTA,2023款 胜达 旅行家 380T GDi 自动两驱LUX尊贵版,ICE,"16,847",2900mm 轴距大 6 座（2+2+2）中型 SUV，配全车座椅加热、方向盘加热及 360° 全景 + BVM 盲区影像，适配多孩与高寒市场。,"1. 车身 4930×1910×1720mm / 轴距 2900mm，2+2+2 独立六座布局
2. 全车座椅加热 + 方向盘加热，高寒地区实用性突出
3. 分段式电动天窗 + 感应式电动后备厢","1. 2.0T（380T）：169kW（230Ps）/ 353N·m（1450–3500rpm）
2. 8 挡湿式双离合（DCT）+ 两驱布局，传动效率高
3. 油箱容积 67L，底盘调校偏向满载长途舒适","1. 360° 全景影像 + BVM 车侧盲区影像，变道/泊车盲区可视化
2. 完善的主动安全辅助与智能车机互联系统
3. 分体式 LED 大灯，保障全天候照明视野",中文,2026/12/28 07:12:00,"https://www.autohome.com.cn/"
2027BMW01,宝马,X1,X1,2024款 宝马X1 xDrive25Li M运动套装,ICE,"19,981",2802mm 长轴豪华四驱紧凑型 SUV，2.0T（204Ps）+ xDrive 四驱，标配曲面双联屏、12 扬声器哈曼卡顿音响及 L2 智驾。,"1. 车身 4616×1845×1641mm / 轴距 2802mm，后排空间媲美中型 SUV
2. M 运动 Alcantara/皮质混搭座椅 + 前排腰部支撑
3. 标配 12 扬声器哈曼卡顿音响 + 全景天窗 + 感应电动尾门
4. 前排无钥匙进入 + 手机无线充电 + 多色氛围灯","1. 2.0T 四缸涡轮增压：150kW（204Ps）
2. 7 速湿式双离合变速箱，换挡迅速高效
3. BMW xDrive 智能全轮驱动系统，雨雪弯道稳健","1. 10.25 英寸仪表 + 10.7 英寸中控曲面双联屏（无线 CarPlay / Android Auto）
2. L2 级智驾（全速 ACC、主动刹车、车道偏离预警）+ 自动泊车入位
3. 全车多气囊（含前后头部气帘）+ 胎压监测",中文,2026/12/28 07:12:00,"https://www.autohome.com.cn/"
2027BMW02,宝马,X3,X3,2023款 宝马X3 xDrive25i M运动套装,ICE,"26,250",经典纵置平台豪华中型 SUV，2.0T+8AT+xDrive 四驱，配双 12.3 英寸大屏、三区空调与自动泊车，操控口碑纯正。,"1. 车身 4737×1891×1689mm / 轴距 2864mm，前后排空间均衡
2. Sensatec 合成皮座椅，主副驾电动调节 + 前排电动腰托
3. 全景天窗 + 感应电动尾门 + 三区自动恒温空调","1. 纵置 2.0T 涡轮增压：135kW（184Ps）
2. 8AT 手自一体变速箱，换挡逻辑成熟平顺
3. 标配 BMW xDrive 智能全轮驱动系统","1. 双 12.3 英寸全液晶仪表 + 悬浮中控屏（iDrive 7，无线 CarPlay）
2. 主动刹车、前方碰撞预警、疲劳驾驶提示、自动泊车入位
3. 前后驻车雷达 + 倒车影像 + 前后排头部气帘与胎压显示",中文,2026/12/28 07:12:00,"https://www.autohome.com.cn/"
2027BMW03,宝马,X5,X5,2023款 宝马X5 xDrive 30Li 尊享型M运动套装,ICE,"52,892",5060mm 国产长轴旗舰 SUV，2.0T+48V（258Ps）+8AT+四驱，标配 14.9 英寸曲面屏、电吸门、哈曼卡顿音响及循迹倒车。,"1. 车身 5060×2004×1776mm / 轴距 3105mm，后排行政级空间
2. 标配电吸门 + 四区自动空调 + 全景天窗 + 12 扬声器哈曼卡顿音响
3. 前排座椅加热 + 主驾电动记忆 + 手机无线充电 + 前排无钥匙进入","1. 2.0T + 48V 轻混系统：190kW（258Ps），启停平顺静谧
2. 纵置 8AT 手自一体变速箱，高效可靠
3. BMW xDrive 智能全轮驱动系统","1. 12.3 英寸仪表 + 14.9 英寸曲面中控屏（iDrive 8，无线 CarPlay / OTA）
2. 自动泊车入位 + 循迹倒车，大车身窄路脱困便利
3. 并线辅助、倒车车侧预警、车道偏离预警、主动刹车、道路标识识别",中文,2026/12/28 07:12:00,"https://www.autohome.com.cn/"
2027BMW04,宝马,iX1,iX1,2023款 宝马iX1 xDrive30L M运动套装,BEV,"17,631",纯电豪华双电机四驱 SUV，综合功率 230kW（313Ps），CLTC 续航 450km，标配 12 扬声器哈曼卡顿及曲面双联屏。,"1. 车身 4616×1845×1641mm / 轴距 2802mm
2. 前排电动座椅（带腿托）+ M 运动真皮方向盘
3. 全景玻璃天窗 + 电动尾门 + 手机无线充电 + 多色氛围灯
4. 标配 12 扬声器哈曼卡顿音响 + My Modes 主题模式","1. 前后双电机纯电四驱（xDrive30L）：总功率 230kW（313Ps）
2. 固定齿比单速变速箱，电驱响应迅捷且静谧度高
3. CLTC 纯电续航里程约 450km","1. 10.25 英寸仪表 + 10.7 英寸中控曲面双联屏（iDrive 9 / 无线 CarPlay）
2. L2 级智驾：全速 ACC、车道保持、主动刹车、前方碰撞预警
3. 倒车影像 + 自动泊车入位系统",中文,2026/12/28 07:12:00,"https://www.press.bmwgroup.com/"
2027BYD01,BYD,元 UP,Yuan Pro,2024款 元PLUS 荣耀版 430KM 领先型,BEV,"10,578",按表内具体版型为 2024款 元PLUS 荣耀版 430KM 领先型：e 平台 3.0，150kW/7.3s 破百，配热泵空调与 49.92kWh 刀片电池。,"1. 车身 4455×1875×1615mm / 轴距 2720mm，纯电纯平地台空间
2. 标配高效热泵空调，降低冬季制热能耗
3. 主驾电动调节 + 手机无线充电 + 无钥匙进入/一键启动","1. 前置永磁同步电机：150kW（204Ps）/ 310N·m，0–100km/h 7.3s
2. 49.92kWh 磷酸铁锂刀片电池，CLTC 纯电续航 430km
3. 支持直流快充：30%–80% 约 0.5 小时","1. 高安全磷酸铁锂刀片电池，热稳定性出众
2. 12.8 英寸自适应旋转 Pad + DiLink 智能网联系统
3. 全 LED 自动大灯 + 后驻车雷达 + 倒车影像 + 定速巡航",中文,2026/12/28 07:12:00,"https://www.che300.com/"
2027BYD02,BYD,元 PLUS,Yuan Plus,2024款 元PLUS 荣耀版 510KM 超越型,BEV,"12,146",e 平台 3.0 长续航版（60.48kWh/CLTC 510km），支持 3.3kW 外放电，升级全景天窗、座椅加热、电动尾门与 L2 智驾。,"1. 车身 4455×1875×1615mm / 轴距 2720mm，配热泵空调
2. 升级全景天窗 + 电动后备厢 + 前排座椅加热 + 多色氛围灯
3. 后排隐私玻璃 + 外后视镜电动折叠/加热
4. 支持 3.3kW VTOL 对外放电","1. 前置永磁同步电机：150kW（204Ps）/ 310N·m，0–100km/h 7.3s
2. 60.48kWh 磷酸铁锂刀片电池，CLTC 纯电续航 510km
3. 直流快充：30%–80% 约 0.5 小时","1. 升级 L2 级智能驾驶辅助：全速 ACC、主动刹车、车道保持
2. 磷酸铁锂刀片电池高安全架构
3. 12.8 英寸自适应旋转大屏 + DiLink 智能座舱",中文,2026/12/28 07:12:00,"https://www.sohu.com/"
2027BYD03,BYD,宋 Pro DM-i,Song Pro,2025款 宋PLUS新能源 DM-i 112KM 尊贵型,PHEV,"14,496",按表内具体版型为 2025款 宋PLUS DM-i 112KM 尊贵型：第五代 DM 技术，馈电油耗 3.9L/100km、综合续航超 1500km，标配 360° 透明底盘。,"1. 车身 4775×1890×1670mm / 轴距 2765mm，主驾 6 向电动，后排靠背可调
2. 全景天窗 + 电动尾门 + 前风挡/前排双层隔音玻璃 + 后排隐私玻璃
3. 9 扬声器音响 + 双温区自动空调（后排出风口）
4. 支持 VTOL 外放电，兼备 26kW 直流快充与 3.3kW 慢充","1. 第五代 DM 插混：1.5L（74kW）+ 前置电机（160kW）+ E-CVT
2. NEDC 馈电油耗低至 3.9L/100km
3. CLTC 纯电续航 112km，满油满电综合续航超 1500km","1. 12.3 英寸全液晶仪表 + 12.8 英寸旋转 Pad（DiLink 100，支持 5G/OTA）
2. 360° 全景影像 + 透明底盘（540° 视野）
3. 全车多气囊（含前后排头部侧气帘）+ 刀片电池 + 车载 ETC",中文,2026/12/28 07:12:00,"https://www.ithome.com/"
2027CHERY01,奇瑞,瑞虎8,Tiggo 8,2025款 瑞虎8 卓越版 230TCI 自动豪华版 7座,ICE,"9,951",高性价比中型 7 座 SUV（4722mm/2710mm 轴距），1.5T 230TCI（156Ps/230N·m）配自动挡，适应 92# 汽油，经济耐造。,"1. 车身 4722×1860×1745mm / 轴距 2710mm，7 座灵活布局
2. 后排放倒可大幅扩展储物容积，适配多人家庭与装载
3. 底盘偏向舒适家用调校，兼顾城市与郊外路况","1. 1.5T 四缸涡轮（230TCI）：115kW（156Ps）/ 230N·m（1750–4000rpm）
2. 前置前驱 + 自动变速箱，低转速峰值扭矩充沛
3. 可加注 92# 汽油，海外保有量大、维保门槛低","1. 高清中控触控屏 + 实用车机互联系统
2. 标配倒车影像 + 车身稳定控制系统
3. 高强度车身结构 + 明亮 LED 前大灯",中文,2026/12/28 07:12:00,"https://www.autohome.com.cn/"
2027CHERY02,奇瑞,瑞虎7,Tiggo 7,2024款 瑞虎7 超能版 1.5T CVT超能豪华,ICE,"8,228",年轻化紧凑型 SUV，1.5T（156Ps/230N·m）+ 模拟 9 挡 CVT，配备矩阵式 LED 大灯与 10.25 英寸中控大屏。,"1. 车身 4500×1842×1746mm / 轴距 2670mm，5 座空间充裕
2. 运动风格年轻化内饰，储物格布局丰富
3. 驾驶视野开阔、转向轻盈，适合日常代步","1. 1.5T 四缸涡轮（SQRE4T15C）：156Ps / 230N·m
2. 模拟 9 挡 CVT 变速箱，前置前驱布局
3. 适配 92# 汽油，燃油经济性与维保成本友好","1. 矩阵式 LED 前大灯，夜间照射清晰均匀
2. 10.25 英寸中控触控大屏
3. 标配倒车影像 + 定速巡航 + 车身稳定系统",中文,2026/12/28 07:12:00,"https://www.xcar.com.cn/"
2027CHERY03,奇瑞,瑞虎5X,Tiggo 4,2023款 瑞虎5x 1.5L CVT豪华型,ICE,"6,660",高性价比入门小型 SUV，1.5L+CVT 经济耐用，越级配备主驾电动座椅、后排出风口与 PM2.5 过滤装置。,"1. 车身 4358×1830×1670mm / 轴距 2630mm，城市穿梭灵活
2. 标配主驾驶座椅电动调节 + 后排空调出风口
3. 标配车内 PM2.5 空气过滤装置","1. 1.5L 四缸自然吸气发动机，结构简单故障率低
2. 模拟 9 挡 CVT 变速箱，前置前驱布局
3. 出口市场热度高，配件价格与维保成本极低","1. 支持智能手机互联 / 映射功能
2. 配备倒车影像 + 基础主被动安全防护
3. 车身电子稳定控制 + 清晰日间行车照明",中文,2026/12/28 07:12:00,"https://auto.163.com/"
2027CHERY04,奇瑞,瑞虎8PRO,Tiggo 8,2024款 瑞虎8 PRO 冠军版 290T 两驱巅峰版 7座,ICE,"10,578",高配 7 座中型 SUV，鲲鹏 1.6T（197–200Ps/290N·m）+ 7DCT，越级搭载骁龙 8155 芯片、24.6 英寸双联屏、SONY 音响及座椅通风加热。,"1. 车身 4745×1860×1745mm / 轴距 2710mm，7 座实用布局
2. 前排座椅加热 + 通风，配感应式电动尾门
3. SONY 定制音响 + 50W 手机无线快充","1. 鲲鹏 1.6T 涡轮（290T）：197–200Ps / 290N·m（2000–4000rpm）
2. 7 速湿式双离合变速箱（DCT），前置前驱布局
3. 满载 7 人工况下动力储备与高速再加速能力充沛","1. 高通骁龙 8155 车机芯片 + 24.6 英寸一体式双联屏
2. 标配 L2 级智能驾驶辅助系统
3. 高强度车身结构 + 全方位主被动安全辅助",中文,2026/12/28 07:12:00,"https://www.chery.cn/"
2027CHERY05,奇瑞,瑞虎7,Tiggo 7,2023款 瑞虎7PLUS 智远版,PHEV,"10,735",1.5T+3 挡 DHT 插混 SUV，配齐双电动通风加热记忆座椅、多层隔音玻璃、360° 全景影像及并线辅助等高阶配置。,"1. 车身 4530×1862×1696mm / 轴距 2670mm，5 座布局
2. 主副驾电动调节（带腰托）+ 前排加热/通风 + 主驾记忆
3. 多层隔音玻璃 + 多色车内氛围灯，座舱静谧性突出","1. 1.5T 发动机 + 前置电机插混（PHEV），匹配 3 挡 DHT 变速箱
2. 支持纯电低成本通勤与长续航混动模式无缝切换
3. 多挡位混动结构兼顾中高速再加速性能与低能耗","1. 360° 全景影像 + 倒车车侧预警 + 前后驻车雷达
2. 并线辅助 + 车道偏离预警主动安全套件
3. 双联科技座舱 + 完善多安全气囊防护",中文,2026/12/28 07:12:00,"https://www.sohu.com/"`;

function splitFeatureBullets(cell: string): string[] {
  if (!cell || !cell.trim()) return [];
  return cell
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.replace(/^\d+[.、]\s*/, '').trim())
    .filter(Boolean);
}

function parseMoney(raw: string): number {
  const cleaned = raw.replace(/[^\d.]/g, '');
  const val = parseFloat(cleaned);
  return Number.isFinite(val) ? Math.round(val) : 0;
}

function inferModelDisplacementCc(trimDetail: string, rawPowertrain: RawPowertrainType): number {
  if (rawPowertrain === 'BEV') return 0;
  const s = trimDetail.toLowerCase();
  if (s.includes('380t') || s.includes('xdrive25') || s.includes('xdrive 30')) return 1998;
  if (s.includes('290t')) return 1598;
  if (s.includes('230tci')) return 1498;
  if (s.includes('e-power')) return 1497;
  const literMatch = s.match(/(\d\.\d)\s*[lt]/);
  if (literMatch) {
    const liters = parseFloat(literMatch[1]);
    if (liters === 2.5) return 2487;
    if (liters === 2.4) return 2393;
    if (liters === 2.0) return 1987;
    if (liters === 1.6) return 1598;
    if (liters === 1.5) return 1498;
    if (liters === 1.2) return 1197;
    return Math.round(liters * 1000);
  }
  if (s.includes('dm-i')) return 1498;
  if (s.includes('plus 智远')) return 1498;
  return 1498;
}

export function parseKeyFeaturesCsv(csvText: string): Record<string, ModelKeyFeatures> {
  const matrix = parseCsvMatrix(csvText);
  if (matrix.length < 2) return {};
  const headers = matrix[0].map((h) => h.trim());
  const findCol = (keywords: string[]) =>
    headers.findIndex((h) => keywords.some((kw) => h.toLowerCase().includes(kw.toLowerCase())));

  const idxId = findCol(['id', '车型id']);
  const idxSummary = findCol(['简介', 'summary', 'desc']);
  const idxComfort = findCol(['舒适', 'comfort']);
  const idxPerf = findCol(['动力', 'performance']);
  const idxSafety = findCol(['安全', '科技', 'safety', 'tech']);
  const idxUpdated = findCol(['更新', 'updated']);

  const map: Record<string, ModelKeyFeatures> = {};
  for (let i = 1; i < matrix.length; i++) {
    const row = matrix[i];
    const id = (idxId >= 0 ? row[idxId] : row[0])?.trim();
    if (!id) continue;
    map[id] = {
      modelId: id,
      summary: (idxSummary >= 0 ? row[idxSummary] : '')?.trim() || '',
      comfort: splitFeatureBullets(idxComfort >= 0 ? row[idxComfort] || '' : ''),
      performance: splitFeatureBullets(idxPerf >= 0 ? row[idxPerf] || '' : ''),
      safetyTech: splitFeatureBullets(idxSafety >= 0 ? row[idxSafety] || '' : ''),
      updatedAt: idxUpdated >= 0 ? row[idxUpdated]?.trim() : undefined,
    };
  }
  return map;
}

export function buildVehicleModels(
  modelsCsv: string = OFFICIAL_MODELS_CSV,
  keyFeaturesCsv: string = OFFICIAL_KEY_FEATURES_CSV
): VehicleModel[] {
  const matrix = parseCsvMatrix(modelsCsv);
  if (matrix.length < 2) return [];
  const headers = matrix[0].map((h) => h.trim());
  const findCol = (keywords: string[]) =>
    headers.findIndex((h) => keywords.some((kw) => h.toLowerCase().includes(kw.toLowerCase())));

  const idxId = findCol(['id']);
  const idxBrand = findCol(['品牌', 'brand']);
  const idxModelZh = findCol(['车型中文', 'model zh']);
  const idxModelEn = findCol(['车型英文', 'model en']);
  const idxTrim = findCol(['版型详情', 'trim', 'version']);
  const idxPowertrain = findCol(['动力形式', '动总', 'powertrain']);
  const idxYear = findCol(['年份', 'year']);
  const idxMileage = findCol(['里程', 'mileage']);
  const idxPurchase = findCol(['purchase price', '采购']);
  const idxFobRmb = findCol(['fob ￥', 'fob ¥', 'fob rmb', '结算价格']);
  const idxFobUsd = findCol(['fob$', 'fob usd']);

  const featuresById = parseKeyFeaturesCsv(keyFeaturesCsv);
  const models: VehicleModel[] = [];

  for (let i = 1; i < matrix.length; i++) {
    const row = matrix[i];
    const id = (idxId >= 0 ? row[idxId] : row[0])?.trim();
    if (!id) continue;

    const brandZh = (idxBrand >= 0 ? row[idxBrand] : '')?.trim() || '';
    const brandKey = resolveBrandKey(brandZh);
    const modelZh = (idxModelZh >= 0 ? row[idxModelZh] : '')?.trim() || '';
    const modelEn = (idxModelEn >= 0 ? row[idxModelEn] : '')?.trim() || modelZh;
    const trimDetail = (idxTrim >= 0 ? row[idxTrim] : '')?.trim() || '';
    const rawPtStr = (idxPowertrain >= 0 ? row[idxPowertrain] : 'ICE')?.trim() || 'ICE';
    const rawPowertrain = normalizeRawPowertrain(rawPtStr, `${modelZh} ${trimDetail}`);
    const powertrain = normalizePowertrain(rawPtStr, rawPowertrain);
    const displacementCc = inferModelDisplacementCc(trimDetail, rawPowertrain);
    const yearRange = (idxYear >= 0 ? row[idxYear] : '1-3年')?.trim() || '1-3年';
    const mileageRange = (idxMileage >= 0 ? row[idxMileage] : '小于60000 Km')?.trim() || '小于60000 Km';
    const purchasePriceRmb = parseMoney(idxPurchase >= 0 ? row[idxPurchase] || '' : '');
    const fobRefRmb = parseMoney(idxFobRmb >= 0 ? row[idxFobRmb] || '' : '');
    const fobRefUsd = parseMoney(idxFobUsd >= 0 ? row[idxFobUsd] || '' : '');

    const { primary, fallback } = getPublicVehicleImageByYearModel(2024, brandZh, `${modelEn} ${modelZh}`);

    models.push({
      id,
      brandZh,
      brandKey,
      brandDisplay: brandKey.toUpperCase() === 'BYD' || brandKey.toUpperCase() === 'BMW'
        ? brandKey.toUpperCase()
        : brandKey.charAt(0).toUpperCase() + brandKey.slice(1),
      modelZh,
      modelEn,
      trimDetail,
      rawPowertrain,
      powertrain,
      displacementCc,
      yearRange,
      mileageRange,
      purchasePriceRmb,
      fobRefRmb,
      fobRefUsd,
      imageUrl: primary,
      fallbackImageUrl: fallback,
      keyFeatures: featuresById[id] ?? {
        modelId: id,
        summary: '',
        comfort: [],
        performance: [],
        safetyTech: [],
      },
    });
  }

  return models;
}

export const INITIAL_VEHICLE_MODELS: VehicleModel[] = buildVehicleModels();
