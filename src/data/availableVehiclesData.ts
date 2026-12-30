import { parseCsvMatrix } from '../services/googleDrive';
import { RawPowertrainType, UsedVehicle, VehicleModel } from '../types';
import { INITIAL_VEHICLE_MODELS } from './vehicleModelsData';

/**
 * Source: 车辆信息数据库导出 (public/assets/aistudio/________edc4ab3f)
 * Indexed by modelId (车型代码). Customer-facing exports strictly use FOB售价（销售FOB）
 * and omit internal purchase costs (采购FOB) and internal deduplication metadata.
 */
export const OFFICIAL_AVAILABLE_VEHICLES_CSV = `车型代码,VIN码,VIN类型,品牌,车型,颜色,上牌年,里程数,车况等级,销售状态,FOB售价（销售FOB）,采购FOB（区分参考）,检测报告链接,车型匹配方式,关联车型库名称,来源文件,去重合并次数,更新时间
2027BMW01,TEMS3TP988JN7,临时拟合 (TEM),宝马,2024款 宝马X1 xDrive25Li M运动套装,白色,2024,"34,000 km",S,可售,"¥140,000",,待检测,匹配现有车型库,宝马 X1 · 2024款 宝马X1 xDrive25Li M运动套装,Vehicle Source data/车源清单.xlsx,1,2026/12/30 15:32:44
2027BMW02,TEM09VNY432ZG,临时拟合 (TEM),宝马,2023款 宝马X3 xDrive25i M运动套装,黑色,2023,"28,000 km",S,可售,"¥215,000",,待检测,匹配现有车型库,宝马 X3 · 2023款 宝马X3 xDrive25i M运动套装,Vehicle Source data/车源清单.xlsx,1,2026/12/30 15:32:44
2027BYD02,TEMUOR5910LJS,临时拟合 (TEM),BYD,2024款 元PLUS 荣耀版 510KM 超越型,白色,2023,"59,400 km",S,可售,"¥58,000",,待检测,匹配现有车型库,BYD 元 PLUS · 2024款 元PLUS 荣耀版 510KM 超越型,Vehicle Source data/车源清单.xlsx,1,2026/12/30 15:32:44
2027BYD04,TEM1Y9R26AOFO,临时拟合 (TEM),BYD,2022款 元Pro 401KM 尊贵型,白色,2021,"30,000 km",S,可售,"¥51,000",,待检测,匹配现有车型库,BYD 元 Pro · 2022款 元Pro 401KM 尊贵型,Vehicle Source data/车源清单.xlsx,1,2026/12/30 15:32:44
2027BYD05,TEM5TGZI1LXE8,临时拟合 (TEM),BYD,2023款 宋Pro新能源 DM-i 51KM 豪华型,银色,2022,"60,000 km",S,可售,"¥45,000",,待检测,匹配现有车型库,BYD 宋 Pro DM-i · 2023款 宋Pro新能源 DM-i 51KM 豪华型,Vehicle Source data/车源清单.xlsx,1,2026/12/30 15:32:44
2027CHERY02,LVVDB21B0SD769493,实车 VIN,奇瑞,2024款 瑞虎7 超能版 1.5T CVT超能豪华,灰色,2025,3-6 万公里,S,可售,"¥52,010.64","$48,158",https://app.chaboshi.cn/wap/insurance/infoPC?orderno=dee60c2c5b4e4eb69aced44a5d1697c3,匹配现有车型库,奇瑞 瑞虎7 · 2024款 瑞虎7 超能版 1.5T CVT超能豪华,Vehicle Source data/车源清单.xlsx,1,2026/12/30 15:32:44
2027CHERY02,LVVDB21B0SD769543,实车 VIN,奇瑞,2024款 瑞虎7 超能版 1.5T CVT超能豪华,灰色,2025,3-6 万公里,S,可售,"¥52,010.64","$48,158",https://app.chaboshi.cn/wap/insurance/infoPC?orderno=8ba8c4ee81be47549e95676cc9da2a7a,匹配现有车型库,奇瑞 瑞虎7 · 2024款 瑞虎7 超能版 1.5T CVT超能豪华,Vehicle Source data/车源清单.xlsx,1,2026/12/30 15:32:44
2027CHERY02,LVVDB21B1SD750144,实车 VIN,奇瑞,2024款 瑞虎7 超能版 1.5T CVT超能豪华,白色,2025,3-6 万公里,S,可售,"¥52,010.64","$48,158",https://app.chaboshi.cn/wap/insurance/infoPC?orderno=e796b716343345da92717526e19688ee,匹配现有车型库,奇瑞 瑞虎7 · 2024款 瑞虎7 超能版 1.5T CVT超能豪华,Vehicle Source data/车源清单.xlsx,1,2026/12/30 15:32:44
2027CHERY02,LVVDB21B1SD750192,实车 VIN,奇瑞,2024款 瑞虎7 超能版 1.5T CVT超能豪华,白色,2025,3-6 万公里,S,可售,"¥52,010.64","$48,158",https://app.chaboshi.cn/wap/insurance/infoPC?orderno=3c7c122b2ee34696ba387dbfac5cf726,匹配现有车型库,奇瑞 瑞虎7 · 2024款 瑞虎7 超能版 1.5T CVT超能豪华,Vehicle Source data/车源清单.xlsx,1,2026/12/30 15:32:44
2027CHERY02,LVVDB21B1SD751102,实车 VIN,奇瑞,2024款 瑞虎7 超能版 1.5T CVT超能豪华,白色,2025,3-6 万公里,S,可售,"¥52,010.64","$48,158",https://app.chaboshi.cn/wap/insurance/infoPC?orderno=8cfd1e2061e94b8bb5d5a5a56c252ca8,匹配现有车型库,奇瑞 瑞虎7 · 2024款 瑞虎7 超能版 1.5T CVT超能豪华,Vehicle Source data/车源清单.xlsx,1,2026/12/30 15:32:44
2027CHERY02,LVVDB21B1SD767798,实车 VIN,奇瑞,2024款 瑞虎7 超能版 1.5T CVT超能豪华,灰色,2025,3-6 万公里,S,可售,"¥52,010.64","$48,158",https://app.chaboshi.cn/wap/insurance/infoPC?orderno=adca33a29b98481db4308ba720fd32be,匹配现有车型库,奇瑞 瑞虎7 · 2024款 瑞虎7 超能版 1.5T CVT超能豪华,Vehicle Source data/车源清单.xlsx,1,2026/12/30 15:32:44
2027CHERY02,LVVDB21B2SD750119,实车 VIN,奇瑞,2024款 瑞虎7 超能版 1.5T CVT超能豪华,白色,2025,3-6 万公里,S,可售,"¥52,010.64","$48,158",https://app.chaboshi.cn/wap/insurance/infoPC?orderno=9c37a9758f424a95aa4fe847f4f4d746,匹配现有车型库,奇瑞 瑞虎7 · 2024款 瑞虎7 超能版 1.5T CVT超能豪华,Vehicle Source data/车源清单.xlsx,1,2026/12/30 15:32:44
2027CHERY02,LVVDB21B2SD751593,实车 VIN,奇瑞,2024款 瑞虎7 超能版 1.5T CVT超能豪华,白色,2025,3-6 万公里,S,可售,"¥52,010.64","$48,158",https://app.chaboshi.cn/wap/insurance/infoPC?orderno=ed2394de1c05479b85daf045be11258c,匹配现有车型库,奇瑞 瑞虎7 · 2024款 瑞虎7 超能版 1.5T CVT超能豪华,Vehicle Source data/车源清单.xlsx,1,2026/12/30 15:32:44
2027CHERY02,LVVDB21B2SD769009,实车 VIN,奇瑞,2024款 瑞虎7 超能版 1.5T CVT超能豪华,灰色,2025,3-6 万公里,S,可售,"¥52,010.64","$48,158",https://app.chaboshi.cn/wap/insurance/infoPC?orderno=348f2d819bff42d7becd24a5543567e7,匹配现有车型库,奇瑞 瑞虎7 · 2024款 瑞虎7 超能版 1.5T CVT超能豪华,Vehicle Source data/车源清单.xlsx,1,2026/12/30 15:32:44
2027CHERY02,LVVDB21B3SD749738,实车 VIN,奇瑞,2024款 瑞虎7 超能版 1.5T CVT超能豪华,白色,2025,3-6 万公里,S,可售,"¥52,010.64","$48,158",https://app.chaboshi.cn/wap/insurance/infoPC?orderno=94829a1be6664c91b5cb87aa8b6ca847,匹配现有车型库,奇瑞 瑞虎7 · 2024款 瑞虎7 超能版 1.5T CVT超能豪华,Vehicle Source data/车源清单.xlsx,1,2026/12/30 15:32:44
2027CHERY02,LVVDB21B3SD750176,实车 VIN,奇瑞,2024款 瑞虎7 超能版 1.5T CVT超能豪华,白色,2025,3-6 万公里,S,可售,"¥52,010.64","$48,158",https://app.chaboshi.cn/wap/insurance/infoPC?orderno=67bb104b67124db49ed9bf8e4b910838,匹配现有车型库,奇瑞 瑞虎7 · 2024款 瑞虎7 超能版 1.5T CVT超能豪华,Vehicle Source data/车源清单.xlsx,1,2026/12/30 15:32:44
2027CHERY02,LVVDB21B3SD750873,实车 VIN,奇瑞,2024款 瑞虎7 超能版 1.5T CVT超能豪华,白色,2025,3-6 万公里,S,可售,"¥52,010.64","$48,158",https://app.chaboshi.cn/wap/insurance/infoPC?orderno=386fb2a20d88445fa0ab2708ee07ff54,匹配现有车型库,奇瑞 瑞虎7 · 2024款 瑞虎7 超能版 1.5T CVT超能豪华,Vehicle Source data/车源清单.xlsx,1,2026/12/30 15:32:44
2027CHERY02,LVVDB21B3SD768161,实车 VIN,奇瑞,2024款 瑞虎7 超能版 1.5T CVT超能豪华,灰色,2025,3-6 万公里,S,可售,"¥52,010.64","$48,158",https://app.chaboshi.cn/wap/insurance/infoPC?orderno=87460d353095403c83c5735472a7d7a4,匹配现有车型库,奇瑞 瑞虎7 · 2024款 瑞虎7 超能版 1.5T CVT超能豪华,Vehicle Source data/车源清单.xlsx,1,2026/12/30 15:32:44
2027CHERY02,LVVDB21B4SD749697,实车 VIN,奇瑞,2024款 瑞虎7 超能版 1.5T CVT超能豪华,白色,2025,3-6 万公里,S,可售,"¥52,010.64","$48,158",https://app.chaboshi.cn/wap/insurance/infoPC?orderno=6c4aaa6ca58c4387a2823a791665edd3,匹配现有车型库,奇瑞 瑞虎7 · 2024款 瑞虎7 超能版 1.5T CVT超能豪华,Vehicle Source data/车源清单.xlsx,1,2026/12/30 15:32:44
2027CHERY02,LVVDB21B4SD751532,实车 VIN,奇瑞,2024款 瑞虎7 超能版 1.5T CVT超能豪华,白色,2025,3-6 万公里,S,可售,"¥52,010.64","$48,158",https://app.chaboshi.cn/wap/insurance/infoPC?orderno=d1580cfe2b8b49958df4fddb53336ca1,匹配现有车型库,奇瑞 瑞虎7 · 2024款 瑞虎7 超能版 1.5T CVT超能豪华,Vehicle Source data/车源清单.xlsx,1,2026/12/30 15:32:44
2027CHERY02,LVVDB21B4SD767827,实车 VIN,奇瑞,2024款 瑞虎7 超能版 1.5T CVT超能豪华,灰色,2025,3-6 万公里,S,可售,"¥52,010.64","$48,158",https://app.chaboshi.cn/wap/insurance/infoPC?orderno=05c3315c98aa41a597b90e4c659cbaf8,匹配现有车型库,奇瑞 瑞虎7 · 2024款 瑞虎7 超能版 1.5T CVT超能豪华,Vehicle Source data/车源清单.xlsx,1,2026/12/30 15:32:44
2027CHERY02,LVVDB21B5SD750132,实车 VIN,奇瑞,2024款 瑞虎7 超能版 1.5T CVT超能豪华,白色,2025,3-6 万公里,S,可售,"¥52,010.64","$48,158",https://app.chaboshi.cn/wap/insurance/infoPC?orderno=1c6b46b8be6445dc81526ce9b8f51e75,匹配现有车型库,奇瑞 瑞虎7 · 2024款 瑞虎7 超能版 1.5T CVT超能豪华,Vehicle Source data/车源清单.xlsx,1,2026/12/30 15:32:44
2027CHERY02,LVVDB21B5SD750549,实车 VIN,奇瑞,2024款 瑞虎7 超能版 1.5T CVT超能豪华,白色,2025,3-6 万公里,S,可售,"¥52,010.64","$48,158",https://app.chaboshi.cn/wap/insurance/infoPC?orderno=a926bf40503a4cfa9f813508286197b4,匹配现有车型库,奇瑞 瑞虎7 · 2024款 瑞虎7 超能版 1.5T CVT超能豪华,Vehicle Source data/车源清单.xlsx,1,2026/12/30 15:32:44
2027CHERY02,LVVDB21B5SD751037,实车 VIN,奇瑞,2024款 瑞虎7 超能版 1.5T CVT超能豪华,白色,2025,3-6 万公里,S,可售,"¥52,010.64","$48,158",https://app.chaboshi.cn/wap/insurance/infoPC?orderno=0b9a2f316d85403e8b287c6bc42924dd,匹配现有车型库,奇瑞 瑞虎7 · 2024款 瑞虎7 超能版 1.5T CVT超能豪华,Vehicle Source data/车源清单.xlsx,1,2026/12/30 15:32:44
2027CHERY02,LVVDB21B5SD751555,实车 VIN,奇瑞,2024款 瑞虎7 超能版 1.5T CVT超能豪华,白色,2025,3-6 万公里,S,可售,"¥52,010.64","$48,158",https://app.chaboshi.cn/wap/insurance/infoPC?orderno=0609a49f0fd5406ca93a3125248b6e0c,匹配现有车型库,奇瑞 瑞虎7 · 2024款 瑞虎7 超能版 1.5T CVT超能豪华,Vehicle Source data/车源清单.xlsx,1,2026/12/30 15:32:44
2027CHERY02,LVVDB21B6SD750169,实车 VIN,奇瑞,2024款 瑞虎7 超能版 1.5T CVT超能豪华,白色,2025,3-6 万公里,S,可售,"¥52,010.64","$48,158",https://app.chaboshi.cn/wap/insurance/infoPC?orderno=6a23399febab412bb3345c9138fb4631,匹配现有车型库,奇瑞 瑞虎7 · 2024款 瑞虎7 超能版 1.5T CVT超能豪华,Vehicle Source data/车源清单.xlsx,1,2026/12/30 15:32:44
2027CHERY02,LVVDB21B6SD751466,实车 VIN,奇瑞,2024款 瑞虎7 超能版 1.5T CVT超能豪华,白色,2025,3-6 万公里,S,可售,"¥52,010.64","$48,158",https://app.chaboshi.cn/wap/insurance/infoPC?orderno=11f0e8952f6a4e6ab2022168b09aef23,匹配现有车型库,奇瑞 瑞虎7 · 2024款 瑞虎7 超能版 1.5T CVT超能豪华,Vehicle Source data/车源清单.xlsx,1,2026/12/30 15:32:44
2027CHERY02,LVVDB21B6SD768641,实车 VIN,奇瑞,2024款 瑞虎7 超能版 1.5T CVT超能豪华,灰色,2025,3-6 万公里,S,可售,"¥52,010.64","$48,158",https://app.chaboshi.cn/wap/insurance/infoPC?orderno=2a6db250f8ef409d8c9e61b85d900d0c,匹配现有车型库,奇瑞 瑞虎7 · 2024款 瑞虎7 超能版 1.5T CVT超能豪华,Vehicle Source data/车源清单.xlsx,1,2026/12/30 15:32:44
2027CHERY02,LVVDB21B6SD769546,实车 VIN,奇瑞,2024款 瑞虎7 超能版 1.5T CVT超能豪华,灰色,2025,3-6 万公里,S,可售,"¥52,010.64","$48,158",https://app.chaboshi.cn/wap/insurance/infoPC?orderno=f8058b70a7874bf5a26c9914405e7d06,匹配现有车型库,奇瑞 瑞虎7 · 2024款 瑞虎7 超能版 1.5T CVT超能豪华,Vehicle Source data/车源清单.xlsx,1,2026/12/30 15:32:44
2027CHERY02,LVVDB21B7SD767806,实车 VIN,奇瑞,2024款 瑞虎7 超能版 1.5T CVT超能豪华,灰色,2025,3-6 万公里,S,可售,"¥52,010.64","$48,158",https://app.chaboshi.cn/wap/insurance/infoPC?orderno=ac40f36390534cbd9a04cb6e4484a779,匹配现有车型库,奇瑞 瑞虎7 · 2024款 瑞虎7 超能版 1.5T CVT超能豪华,Vehicle Source data/车源清单.xlsx,1,2026/12/30 15:32:44
2027CHERY02,LVVDB21B8SD750156,实车 VIN,奇瑞,2024款 瑞虎7 超能版 1.5T CVT超能豪华,白色,2025,3-6 万公里,S,可售,"¥52,010.64","$48,158",https://app.chaboshi.cn/wap/insurance/infoPC?orderno=a8a833b931a041fba74cf3539331dcfd,匹配现有车型库,奇瑞 瑞虎7 · 2024款 瑞虎7 超能版 1.5T CVT超能豪华,Vehicle Source data/车源清单.xlsx,1,2026/12/30 15:32:44
2027CHERY02,LVVDB21B8SD768141,实车 VIN,奇瑞,2024款 瑞虎7 超能版 1.5T CVT超能豪华,灰色,2025,3-6 万公里,S,可售,"¥52,010.64","$48,158",https://app.chaboshi.cn/wap/insurance/infoPC?orderno=410e58cd59584b718e8962ebe9a66f76,匹配现有车型库,奇瑞 瑞虎7 · 2024款 瑞虎7 超能版 1.5T CVT超能豪华,Vehicle Source data/车源清单.xlsx,1,2026/12/30 15:32:44
2027CHERY02,LVVDB21B8SD769029,实车 VIN,奇瑞,2024款 瑞虎7 超能版 1.5T CVT超能豪华,灰色,2025,3-6 万公里,S,可售,"¥52,010.64","$48,158",https://app.chaboshi.cn/wap/insurance/infoPC?orderno=7d557dce109541d3b5d0598fe9aafa51,匹配现有车型库,奇瑞 瑞虎7 · 2024款 瑞虎7 超能版 1.5T CVT超能豪华,Vehicle Source data/车源清单.xlsx,1,2026/12/30 15:32:44
2027CHERY02,LVVDB21B9SD750165,实车 VIN,奇瑞,2024款 瑞虎7 超能版 1.5T CVT超能豪华,白色,2025,3-6 万公里,S,可售,"¥52,010.64","$48,158",https://app.chaboshi.cn/wap/insurance/infoPC?orderno=fa0a6c7a459b417a80ef10b473d08ced,匹配现有车型库,奇瑞 瑞虎7 · 2024款 瑞虎7 超能版 1.5T CVT超能豪华,Vehicle Source data/车源清单.xlsx,1,2026/12/30 15:32:44
2027CHERY02,LVVDB21B9SD751039,实车 VIN,奇瑞,2024款 瑞虎7 超能版 1.5T CVT超能豪华,白色,2025,3-6 万公里,S,可售,"¥52,010.64","$48,158",https://app.chaboshi.cn/wap/insurance/infoPC?orderno=8cf91c10af904d49b784cdc900559704,匹配现有车型库,奇瑞 瑞虎7 · 2024款 瑞虎7 超能版 1.5T CVT超能豪华,Vehicle Source data/车源清单.xlsx,1,2026/12/30 15:32:44
2027CHERY02,LVVDB21B9SD751087,实车 VIN,奇瑞,2024款 瑞虎7 超能版 1.5T CVT超能豪华,白色,2025,3-6 万公里,S,可售,"¥52,010.64","$48,158",https://app.chaboshi.cn/wap/insurance/infoPC?orderno=cc63048016514ad594e87a675db19795,匹配现有车型库,奇瑞 瑞虎7 · 2024款 瑞虎7 超能版 1.5T CVT超能豪华,Vehicle Source data/车源清单.xlsx,1,2026/12/30 15:32:44
2027CHERY02,LVVDB21B9SD767855,实车 VIN,奇瑞,2024款 瑞虎7 超能版 1.5T CVT超能豪华,灰色,2025,3-6 万公里,S,可售,"¥52,010.64","$48,158",https://app.chaboshi.cn/wap/insurance/infoPC?orderno=cb66150222994458bbcbb4a620b2e776,匹配现有车型库,奇瑞 瑞虎7 · 2024款 瑞虎7 超能版 1.5T CVT超能豪华,Vehicle Source data/车源清单.xlsx,1,2026/12/30 15:32:44
2027CHERY06,LVTDD24B0SDE13241,实车 VIN,捷途,2025款 捷途旅行者 2.0TD DCT XWD 发现畅行版,黑色,2025,3-6 万公里,S,可售,"¥102,179.88","$94,611",https://app.chaboshi.cn/wap/insurance/infoPC?orderno=ff4b74ddbd8347fe9b5579a7b70221c9,匹配现有车型库,捷途 旅行者 · 2025款 捷途旅行者 2.0TD DCT XWD 发现畅行版,Vehicle Source data/车源清单.xlsx,1,2026/12/30 15:32:44
2027CHERY06,LVTDD24B0SDE13658,实车 VIN,捷途,2025款 捷途旅行者 2.0TD DCT XWD 发现畅行版,黑色,2025,3-6 万公里,S,可售,"¥102,179.88","$94,611",https://app.chaboshi.cn/wap/insurance/infoPC?orderno=7f8e8bf9c457442d83951112271608da,匹配现有车型库,捷途 旅行者 · 2025款 捷途旅行者 2.0TD DCT XWD 发现畅行版,Vehicle Source data/车源清单.xlsx,1,2026/12/30 15:32:44
2027CHERY06,LVTDD24B1SDE13720,实车 VIN,捷途,2025款 捷途旅行者 2.0TD DCT XWD 发现畅行版,银色,2025,3-6 万公里,S,可售,"¥102,179.88","$94,611",https://app.chaboshi.cn/wap/insurance/infoPC?orderno=51e449e469434dc6b2e6a2997bfc1649,匹配现有车型库,捷途 旅行者 · 2025款 捷途旅行者 2.0TD DCT XWD 发现畅行版,Vehicle Source data/车源清单.xlsx,1,2026/12/30 15:32:44
2027CHERY06,LVTDD24B1SDE13734,实车 VIN,捷途,2025款 捷途旅行者 2.0TD DCT XWD 发现畅行版,银色,2025,3-6 万公里,S,可售,"¥102,179.88","$94,611",https://app.chaboshi.cn/wap/insurance/infoPC?orderno=29a161114ff14999a5a30b50d8cf1204,匹配现有车型库,捷途 旅行者 · 2025款 捷途旅行者 2.0TD DCT XWD 发现畅行版,Vehicle Source data/车源清单.xlsx,1,2026/12/30 15:32:44
2027CHERY06,LVTDD24B2SDE13628,实车 VIN,捷途,2025款 捷途旅行者 2.0TD DCT XWD 发现畅行版,黑色,2025,3-6 万公里,S,可售,"¥102,179.88","$94,611",https://app.chaboshi.cn/wap/insurance/infoPC?orderno=6f670b2e900844a08b8e469cd1829aef,匹配现有车型库,捷途 旅行者 · 2025款 捷途旅行者 2.0TD DCT XWD 发现畅行版,Vehicle Source data/车源清单.xlsx,1,2026/12/30 15:32:44
2027CHERY06,LVTDD24B2SDE13712,实车 VIN,捷途,2025款 捷途旅行者 2.0TD DCT XWD 发现畅行版,银色,2025,3-6 万公里,S,可售,"¥102,179.88","$94,611",https://app.chaboshi.cn/wap/insurance/infoPC?orderno=88123e0921e6404694efe09a348a2303,匹配现有车型库,捷途 旅行者 · 2025款 捷途旅行者 2.0TD DCT XWD 发现畅行版,Vehicle Source data/车源清单.xlsx,1,2026/12/30 15:32:44
2027CHERY06,LVTDD24B2SDE13743,实车 VIN,捷途,2025款 捷途旅行者 2.0TD DCT XWD 发现畅行版,银色,2025,3-6 万公里,S,可售,"¥102,179.88","$94,611",https://app.chaboshi.cn/wap/insurance/infoPC?orderno=2fd3301ca3d341ae8e2e39ab512169c5,匹配现有车型库,捷途 旅行者 · 2025款 捷途旅行者 2.0TD DCT XWD 发现畅行版,Vehicle Source data/车源清单.xlsx,1,2026/12/30 15:32:44
2027CHERY06,LVTDD24B3SDE13668,实车 VIN,捷途,2025款 捷途旅行者 2.0TD DCT XWD 发现畅行版,黑色,2025,3-6 万公里,S,可售,"¥102,179.88","$94,611",https://app.chaboshi.cn/wap/insurance/infoPC?orderno=4edc601dfe51439182944457367d1060,匹配现有车型库,捷途 旅行者 · 2025款 捷途旅行者 2.0TD DCT XWD 发现畅行版,Vehicle Source data/车源清单.xlsx,1,2026/12/30 15:32:44
2027CHERY06,LVTDD24B4SDE13226,实车 VIN,捷途,2025款 捷途旅行者 2.0TD DCT XWD 发现畅行版,银色,2025,3-6 万公里,S,可售,"¥102,179.88","$94,611",https://app.chaboshi.cn/wap/insurance/infoPC?orderno=4c5e7c0ec1154354bb97ed80c89b2980,匹配现有车型库,捷途 旅行者 · 2025款 捷途旅行者 2.0TD DCT XWD 发现畅行版,Vehicle Source data/车源清单.xlsx,1,2026/12/30 15:32:44
2027CHERY06,LVTDD24B5SDE13235,实车 VIN,捷途,2025款 捷途旅行者 2.0TD DCT XWD 发现畅行版,黑色,2025,3-6 万公里,S,可售,"¥102,179.88","$94,611",https://app.chaboshi.cn/wap/insurance/infoPC?orderno=fc9690814ed84d6c95a772403a9da4c5,匹配现有车型库,捷途 旅行者 · 2025款 捷途旅行者 2.0TD DCT XWD 发现畅行版,Vehicle Source data/车源清单.xlsx,1,2026/12/30 15:32:44
2027CHERY06,LVTDD24B6SDE13700,实车 VIN,捷途,2025款 捷途旅行者 2.0TD DCT XWD 发现畅行版,黑色,2025,3-6 万公里,S,可售,"¥102,179.88","$94,611",https://app.chaboshi.cn/wap/insurance/infoPC?orderno=6d94a45ed071467bbb8a4d601ad4d002,匹配现有车型库,捷途 旅行者 · 2025款 捷途旅行者 2.0TD DCT XWD 发现畅行版,Vehicle Source data/车源清单.xlsx,1,2026/12/30 15:32:44
2027CHERY06,LVTDD24B6SDE13714,实车 VIN,捷途,2025款 捷途旅行者 2.0TD DCT XWD 发现畅行版,银色,2025,3-6 万公里,S,可售,"¥102,179.88","$94,611",https://app.chaboshi.cn/wap/insurance/infoPC?orderno=0e7455ede9fe477b8a17b7b4b0fed913,匹配现有车型库,捷途 旅行者 · 2025款 捷途旅行者 2.0TD DCT XWD 发现畅行版,Vehicle Source data/车源清单.xlsx,1,2026/12/30 15:32:44
2027CHERY06,LVTDD24B8SDE13634,实车 VIN,捷途,2025款 捷途旅行者 2.0TD DCT XWD 发现畅行版,黑色,2025,3-6 万公里,S,可售,"¥102,179.88","$94,611",https://app.chaboshi.cn/wap/insurance/infoPC?orderno=1860d7f2385e49b5a9cdd84918bb2177,匹配现有车型库,捷途 旅行者 · 2025款 捷途旅行者 2.0TD DCT XWD 发现畅行版,Vehicle Source data/车源清单.xlsx,1,2026/12/30 15:32:44
2027CHERY06,LVTDD24B8SDE13715,实车 VIN,捷途,2025款 捷途旅行者 2.0TD DCT XWD 发现畅行版,银色,2025,3-6 万公里,S,可售,"¥102,179.88","$94,611",https://app.chaboshi.cn/wap/insurance/infoPC?orderno=d9c6caa1f52942abb6c6f3de61a89d1e,匹配现有车型库,捷途 旅行者 · 2025款 捷途旅行者 2.0TD DCT XWD 发现畅行版,Vehicle Source data/车源清单.xlsx,1,2026/12/30 15:32:44
2027CHERY06,LVTDD24B9SDE13643,实车 VIN,捷途,2025款 捷途旅行者 2.0TD DCT XWD 发现畅行版,黑色,2025,3-6 万公里,S,可售,"¥102,179.88","$94,611",https://app.chaboshi.cn/wap/insurance/infoPC?orderno=2b6d08e0e6e243ba912a984d7ec0e2d3,匹配现有车型库,捷途 旅行者 · 2025款 捷途旅行者 2.0TD DCT XWD 发现畅行版,Vehicle Source data/车源清单.xlsx,1,2026/12/30 15:32:44
2027CHERY06,LVTDD24BXSDE13702,实车 VIN,捷途,2025款 捷途旅行者 2.0TD DCT XWD 发现畅行版,黑色,2025,3-6 万公里,S,可售,"¥102,179.88","$94,611",https://app.chaboshi.cn/wap/insurance/infoPC?orderno=a563f31891e7417dbbd27cfc91c89d23,匹配现有车型库,捷途 旅行者 · 2025款 捷途旅行者 2.0TD DCT XWD 发现畅行版,Vehicle Source data/车源清单.xlsx,1,2026/12/30 15:32:44
2027TOYOTA05,TEMU78LL1XAC7,临时拟合 (TEM),丰田,2024款 锋兰达 2.0L CVT精英版,黑色,2023,"90,000 km",S,可售,"¥74,000",,待检测,匹配现有车型库,丰田 锋兰达 · 2024款 锋兰达 2.0L CVT精英版,Vehicle Source data/车源清单.xlsx,1,2026/12/30 15:32:44
2027TOYOTA09,TEM10BLG1G215,临时拟合 (TEM),丰田,2022款 卡罗拉 1.2T S-CVT先锋PLUS版,灰色,2022,"60,000 km",S,可售,"¥67,000",,待检测,匹配现有车型库,丰田 卡罗拉 · 2022款 卡罗拉 1.2T S-CVT先锋PLUS版,Vehicle Source data/车源清单.xlsx,1,2026/12/30 15:32:44
2027TOYOTA10,TEM1MSMOBJ5AG,临时拟合 (TEM),丰田,2023款 C-HR 2.0L 精英版,白色,2022,"38,800 km",S,可售,"¥67,000",,待检测,匹配现有车型库,丰田 C-HR · 2023款 C-HR 2.0L 精英版,Vehicle Source data/车源清单.xlsx,1,2026/12/30 15:32:44`;

export function parseOfficialAvailableVehicles(
  csvText: string = OFFICIAL_AVAILABLE_VEHICLES_CSV,
  models: VehicleModel[] = INITIAL_VEHICLE_MODELS
): UsedVehicle[] {
  const matrix = parseCsvMatrix(csvText);
  if (matrix.length < 2) return [];
  const headers = matrix[0].map((h) => h.replace(/\s+/g, ' ').trim());
  const findCol = (keywords: string[]) =>
    headers.findIndex((h) => keywords.some((kw) => h.toLowerCase().includes(kw.toLowerCase())));

  const idxModelId = findCol(['车型代码', '车型id', 'modelid', 'model id', 'model_id']);
  const idxVin = findCol(['vin码', '车架号', 'vin', 'chassi']);
  const idxVinType = findCol(['vin类型']);
  const idxBrand = findCol(['品牌', 'brand', 'marca']);
  const idxModel = findCol(['车型', 'model', 'modelo']);
  const idxColor = findCol(['颜色', 'color', 'cor']);
  const idxYear = findCol(['上牌年', '年款', '年份', 'year', 'ano', 'año']);
  const idxMileage = findCol(['里程数', '里程', 'mileage', 'km']);
  const idxGrade = findCol(['车况等级', '检测评级', '检测等级', 'grade', 'grado']);
  const idxStatus = findCol(['销售状态', 'status']);
  const idxSalesPrice = findCol(['fob售价', '销售fob', '结算价格', 'sales fob']);
  const idxFallbackPrice = findCol(['fob', 'price', 'precio', 'preço']);
  const idxPrice = idxSalesPrice >= 0 ? idxSalesPrice : idxFallbackPrice;
  const idxReport = findCol(['检测报告链接', '电脑版', 'report']);
  const idxUpdated = findCol(['更新时间', '集结日期', 'date']);

  const modelById = new Map(models.map((m) => [m.id, m]));
  const vehicles: UsedVehicle[] = [];
  const perModelSeq = new Map<string, number>();

  for (let i = 1; i < matrix.length; i++) {
    const row = matrix[i];
    const get = (idx: number) => (idx >= 0 && idx < row.length ? row[idx].trim() : '');
    const modelId = get(idxModelId);
    if (!modelId) continue;

    const saleStatus = get(idxStatus) || '可售';
    if (idxStatus >= 0 && saleStatus && !/可售|available/i.test(saleStatus)) {
      continue;
    }

    const vin = get(idxVin) || '—';
    const vinType = get(idxVinType) || (vin.startsWith('TEM') ? '临时拟合 (TEM)' : '实车 VIN');
    const matchedModel = modelById.get(modelId);
    const seq = (perModelSeq.get(modelId) ?? 0) + 1;
    perModelSeq.set(modelId, seq);

    const rawMileage = get(idxMileage);
    const mileageRangeMatch = rawMileage.match(/(\d+(?:\.\d+)?)\s*[-–~]\s*(\d+(?:\.\d+)?)/);
    let mileageKm = 0;
    let mileageRecorded = false;
    let mileageLabel = rawMileage || '';
    if (mileageRangeMatch) {
      const low = parseFloat(mileageRangeMatch[1]);
      const high = parseFloat(mileageRangeMatch[2]);
      const mult = rawMileage.includes('万') ? 10000 : 1;
      mileageKm = Math.round(((low + high) / 2) * mult);
      mileageRecorded = true;
      if (rawMileage.includes('万')) {
        mileageLabel = `${(low * 10000).toLocaleString('en-US')}–${(high * 10000).toLocaleString('en-US')} km`;
      }
    } else {
      const singleMatch = rawMileage.replace(/,/g, '').match(/[\d.]+/);
      if (singleMatch) {
        const mult = rawMileage.includes('万') ? 10000 : 1;
        mileageKm = Math.round(parseFloat(singleMatch[0]) * mult);
        mileageRecorded = true;
        mileageLabel = `${mileageKm.toLocaleString('en-US')} km`;
      }
    }

    const yearMatch = get(idxYear).match(/(20\d{2})/);
    const year = yearMatch ? parseInt(yearMatch[1], 10) : 2024;
    const rawPriceStr = get(idxPrice).replace(/[^\d.]/g, '');
    const fobPriceRmb = Math.round(parseFloat(rawPriceStr) || 0);
    const rawReport = get(idxReport);
    const reportUrl = /^https?:\/\//i.test(rawReport) ? rawReport : '';

    const rawPowertrain: RawPowertrainType = matchedModel?.rawPowertrain ?? 'ICE';
    const powertrain = matchedModel?.powertrain ?? 'Gasolina';
    const displacementCc = matchedModel?.displacementCc ?? 1498;
    const serialNumber = `${modelId}-${String(seq).padStart(2, '0')}`;

    vehicles.push({
      id: `${modelId}-${vin !== '—' ? vin : seq}`,
      modelId,
      serialNumber,
      plate: '—',
      vin,
      vinType,
      saleStatus,
      brand: matchedModel?.brandZh || get(idxBrand) || '',
      model: matchedModel?.trimDetail || get(idxModel) || modelId,
      powertrain,
      rawPowertrain,
      displacementCc,
      year,
      mileageKm,
      mileageRecorded,
      mileageLabel: mileageLabel || undefined,
      grade: get(idxGrade) || 'S',
      color: get(idxColor) || '—',
      assemblyDate: get(idxUpdated) || '—',
      catalyticStatus: '正常',
      inspectionNotes: reportUrl ? '已出具第三方检测报告' : '待检测',
      deductionAmount: 0,
      deductionSettled: '0',
      chaboshiPcUrl: reportUrl,
      chaboshiMobileUrl: reportUrl,
      buybackEligible: '',
      drClassification: '—',
      fobPriceRmb,
      imageUrl: matchedModel?.imageUrl || '/drive-cache/images/' + modelId + '.jpg',
      fallbackImageUrl: matchedModel?.fallbackImageUrl || '/drive-cache/images/' + modelId + '.jpg',
    });
  }

  return vehicles;
}

export const BUNDLED_AVAILABLE_VEHICLES: UsedVehicle[] = parseOfficialAvailableVehicles();

export const BUNDLED_AVAILABLE_VEHICLES_BY_MODEL: Record<string, UsedVehicle[]> =
  BUNDLED_AVAILABLE_VEHICLES.reduce<Record<string, UsedVehicle[]>>((acc, v) => {
    const key = v.modelId || '';
    if (!key) return acc;
    if (!acc[key]) acc[key] = [];
    acc[key].push(v);
    return acc;
  }, {});
