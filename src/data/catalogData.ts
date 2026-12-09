import { AutoPartCategoryItem, UsedVehicle } from '../types';
import { mapMatrixToVehicles, parseCsvMatrix } from '../services/googleDrive';

/**
 * Updated official base CSV dataset (18 vehicles: serial 20261001001 - 20261001018).
 */
const OFFICIAL_BASE_CSV = `序列号,车架号,品牌,车型,动总形式,颜色,年款,里程,外观内饰检查结果,查博士电脑版连接,检测评级,D、R级分类（一类、二类、三类）,客户结算价格 FOB 人名币
20261001001,LVVDB21B3SD750193,奇瑞,奇瑞瑞虎7,ICE,白色,2025,,无,https://app.chaboshi.cn/wap/insurance/infoPC?orderno=0f58ffecb80f4cc48ca33ad95f808e42,H,非事故车未触发减值,53000
20261001002,LVVDB21B3SD749786,奇瑞,奇瑞瑞虎7,ICE,白色,2025,,左前翼子板凹陷变形30cm,https://app.chaboshi.cn/wap/insurance/infoPC?orderno=e2892f1c0f3141908e44ca3266f6d5d9,S,无,53000
20261001003,LVVDB21B0SD750555,奇瑞,奇瑞瑞虎7,ICE,白色,2025,,无,https://app.chaboshi.cn/wap/insurance/infoPC?orderno=831b871a24e94bd58cfe3d6eec9fa6f6,S,无,53000
20261001004,LVVDB21B9SD751056,奇瑞,奇瑞瑞虎7,ICE,白色,2025,,前杠2处开裂,https://app.chaboshi.cn/wap/insurance/infoPC?orderno=0ef02aabe7f84e87a325bca8e9fbcaba,S,无,53000
20261001005,LVVDB21B9SD768987,奇瑞,奇瑞瑞虎7,ICE,灰色,2025,,"右后门变形5cm
前杠破损下护板破损40cm",https://app.chaboshi.cn/wap/insurance/infoPC?orderno=0973edcf40154060a04d52bba273369b,S,无,53000
20261001006,LVTDD24B3SDE13721,奇瑞,奇瑞捷途旅行者,ICE,银色,2025,,前杠银色饰板损伤70cm,https://app.chaboshi.cn/wap/insurance/infoPC?orderno=cfdf2ebde7104e26a52472b19bb86e04,S,无,100000
20261001007,LVTDD24B4SDE13680,奇瑞,奇瑞捷途旅行者,ICE,黑色,2025,,前杠饰板破损,https://app.chaboshi.cn/wap/insurance/infoPC?orderno=329c320928a04756978268b53a207e54,S,无,100000
20261001008,LVTDD24B4SDE13744,奇瑞,奇瑞捷途旅行者,ICE,银色,2025,,前杠饰板破损,https://app.chaboshi.cn/wap/insurance/infoPC?orderno=9c22047046b344218becdab3f8515829,S,无,100000
20261001009,LVTDD24B2SDE13645,奇瑞,奇瑞捷途旅行者,ICE,黑色,2025,,无,https://app.chaboshi.cn/wap/insurance/infoPC?orderno=14d6bb1069c74f9da143647b1df6388b,S,无,100000
20261001010,LVTDD24B8SDE13228,奇瑞,奇瑞捷途旅行者,ICE,银色,2025,,前杠饰板破损,https://app.chaboshi.cn/wap/insurance/infoPC?orderno=fced41f23f3447e98d3f4ccc050188b8,S,无,100000
20261001011,/,丰田,卡罗拉,ICE,灰色,2022,6万公里,无,,S,无,67000
20261001012,/,BYD, 元Pro 401KM 尊贵型,BEV,白色,2021,3万公里,无,,S,无,51000
20261001013,/,BYD,宋Pro新能源 DM-i 51km 豪华型,PHEV,银色,2022,6万公里,无,,S,无,45000
20261001014,/,BYD,元PLUS 冠军版 510KM 领先型,BEV,白色,2023,5.94万公里,无,,S,无,58000
20261001015,/,丰田,C-HR 2.0L 精英版,ICE,白色,2022,3.88万公里,无,,S,无,67000
20261001016,/,丰田,锋兰达 2.0L 智能电混双擎 领先版,HEV,黑色,2023,9万公里,无,,S,无,74000
20261001017,/,宝马,宝马X3 xDrive25L 豪华套装,ICE,黑色,2023,2.8万公里,无,,S,无,215000
20261001018,/,宝马,宝马X1 sDrive25Li M运动套装,ICE,白色,2024,3.4万公里,无,,S,无,140000`;

export const INITIAL_USED_VEHICLES: UsedVehicle[] = mapMatrixToVehicles(
  parseCsvMatrix(OFFICIAL_BASE_CSV)
);

export const AUTO_PART_CATEGORIES: AutoPartCategoryItem[] = [
  { id: 'filters', grade: 'OEM' },
  { id: 'ignition', grade: 'OEM' },
  { id: 'chassis', grade: 'OES' },
  { id: 'wipers', grade: 'Aftermarket' },
  { id: 'brakes', grade: 'OEM' },
];

export const SITE_ASSETS = {
  logo: '/assets/aistudio/image_bec415f2_92b93b09.jpg',
  heroLeft: '/src/assets/images/hero_sunrise_mountain_drive_1796287062178.jpg',
  heroRight: '/src/assets/images/hero_latam_summit_sunrise_1796287061879.jpg',
  usedCarCity: '/src/assets/images/used_car_suv_metallic_1796287062645.jpg',
  usedCarAdventure: '/src/assets/images/used_car_adventure_silver_1796287061931.jpg',
  autoParts: '/src/assets/images/auto_parts_precision_1796287061539.jpg',
  motorcycles: '/src/assets/images/motorcycle_export_lineup_1796287063008.jpg',
};
