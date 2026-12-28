import { Language } from '../types';

export type SpecLangMap = Record<Exclude<Language, 'zh'>, string>;

/**
 * Curated, strict automotive-industry terminology for core spec sheet fields:
 * trims, manufacturers, segments, body/seating, cargo, powertrains, batteries,
 * drivetrains, suspensions, brakes, and wheels/tires.
 * Tuple order: [es, pt, en].
 */
export const SPEC_EXACT_CORE: Record<string, [string, string, string]> = {
  // === Trim / Variant Names ===
  '2023款 RAV4荣放 2.0L CVT两驱都市版': [
    '2023 RAV4 2.0L CVT FWD Urban',
    '2023 RAV4 2.0L CVT FWD Urban',
    '2023 RAV4 2.0L CVT FWD Urban',
  ],
  '2023款 劲客 劲情版 1.5L 淋漓「劲」致 豪华版': [
    '2023 Kicks 1.5L CVT Deluxe',
    '2023 Kicks 1.5L CVT Deluxe',
    '2023 Kicks 1.5L CVT Deluxe',
  ],
  '2023款 卡罗拉锐放 双擎 2.0L 先锋版': [
    '2023 Corolla Cross Hybrid 2.0L Pioneer',
    '2023 Corolla Cross Hybrid 2.0L Pioneer',
    '2023 Corolla Cross Hybrid 2.0L Pioneer',
  ],
  '2023款 奇骏 e-POWER 超混双电机四驱豪华版': [
    '2023 X-Trail e-POWER AWD Deluxe',
    '2023 X-Trail e-POWER AWD Deluxe',
    '2023 X-Trail e-POWER AWD Deluxe',
  ],
  '2023款 威兰达新能源 高性能版 2.5L 四驱激擎版': [
    '2023 Wildlander PHEV 2.5L AWD',
    '2023 Wildlander PHEV 2.5L AWD',
    '2023 Wildlander PHEV 2.5L AWD',
  ],
  '2023款 宝马X3 xDrive25i M运动套装': [
    '2023 BMW X3 xDrive25i M Sport',
    '2023 BMW X3 xDrive25i M Sport',
    '2023 BMW X3 xDrive25i M Sport',
  ],
  '2023款 宝马X5 xDrive 30Li 尊享型M运动套装': [
    '2023 BMW X5 xDrive30Li Exclusive M Sport',
    '2023 BMW X5 xDrive30Li Exclusive M Sport',
    '2023 BMW X5 xDrive30Li Exclusive M Sport',
  ],
  '2023款 宝马iX1 xDrive30L M运动套装': [
    '2023 BMW iX1 xDrive30L M Sport',
    '2023 BMW iX1 xDrive30L M Sport',
    '2023 BMW iX1 xDrive30L M Sport',
  ],
  '2023款 汉兰达 2.5L智能电混双擎两驱尊贵版 7座': [
    '2023 Highlander 2.5L HEV FWD Prestige 7-Seat',
    '2023 Highlander 2.5L HEV FWD Prestige 7 Lug.',
    '2023 Highlander 2.5L HEV FWD Prestige 7-Seat',
  ],
  '2023款 狮铂拓界 1.5T 两驱豪华版': [
    '2023 Sportage 1.5T FWD Deluxe',
    '2023 Sportage 1.5T FWD Deluxe',
    '2023 Sportage 1.5T FWD Deluxe',
  ],
  '2023款 瑞虎5x 1.5L CVT豪华型': [
    '2023 Tiggo 5x 1.5L CVT Luxury',
    '2023 Tiggo 5x 1.5L CVT Luxury',
    '2023 Tiggo 5x 1.5L CVT Luxury',
  ],
  '2023款 瑞虎7PLUS 智远版（新能源 PHEV）': [
    '2023 Tiggo 7 PLUS Zhiyuan PHEV',
    '2023 Tiggo 7 PLUS Zhiyuan PHEV',
    '2023 Tiggo 7 PLUS Zhiyuan PHEV',
  ],
  '2023款 胜达 旅行家 380T GDi 自动两驱LUX尊贵版': [
    '2023 Santa Fe Traveler 380T FWD LUX',
    '2023 Santa Fe Traveler 380T FWD LUX',
    '2023 Santa Fe Traveler 380T FWD LUX',
  ],
  '2023款 逍客 经典 2.0L CVT XV Prem.智享版': [
    '2023 Qashqai Classic 2.0L CVT XV Prem.',
    '2023 Qashqai Classic 2.0L CVT XV Prem.',
    '2023 Qashqai Classic 2.0L CVT XV Prem.',
  ],
  '2023款 途胜L 1.5T 自动两驱DLX豪华版': [
    '2023 Tucson L 1.5T AT FWD DLX',
    '2023 Tucson L 1.5T AT FWD DLX',
    '2023 Tucson L 1.5T AT FWD DLX',
  ],
  '2023款 途胜L 1.5T 自动两驱GLS领先版': [
    '2023 Tucson L 1.5T AT FWD GLS',
    '2023 Tucson L 1.5T AT FWD GLS',
    '2023 Tucson L 1.5T AT FWD GLS',
  ],
  '2024款 元PLUS 荣耀版 430KM 领先型': [
    '2024 BYD Yuan PLUS Honor 430km Leading',
    '2024 BYD Yuan PLUS Honor 430km Leading',
    '2024 BYD Yuan PLUS Honor 430km Leading',
  ],
  '2024款 元PLUS 荣耀版 510KM 超越型': [
    '2024 BYD Yuan PLUS Honor 510km Transcend',
    '2024 BYD Yuan PLUS Honor 510km Transcend',
    '2024 BYD Yuan PLUS Honor 510km Transcend',
  ],
  '2024款 卡罗拉锐放 2.0L 先锋版': [
    '2024 Corolla Cross 2.0L Pioneer',
    '2024 Corolla Cross 2.0L Pioneer',
    '2024 Corolla Cross 2.0L Pioneer',
  ],
  '2024款 奇骏 荣誉 2.0L 两驱领先版': [
    '2024 X-Trail Honor 2.0L FWD Leading',
    '2024 X-Trail Honor 2.0L FWD Leading',
    '2024 X-Trail Honor 2.0L FWD Leading',
  ],
  '2024款 宝马X1 xDrive25Li M运动套装': [
    '2024 BMW X1 xDrive25Li M Sport',
    '2024 BMW X1 xDrive25Li M Sport',
    '2024 BMW X1 xDrive25Li M Sport',
  ],
  '2024款 普拉多 2.4T 全能TX版': [
    '2024 Land Cruiser Prado 2.4T TX',
    '2024 Land Cruiser Prado 2.4T TX',
    '2024 Land Cruiser Prado 2.4T TX',
  ],
  '2024款 汉兰达 380T 四驱尊贵版 7座': [
    '2024 Highlander 380T AWD Prestige 7-Seat',
    '2024 Highlander 380T AWD Prestige 7 Lug.',
    '2024 Highlander 380T AWD Prestige 7-Seat',
  ],
  '2024款 瑞虎7 超能版 1.5T CVT超能豪华': [
    '2024 Tiggo 7 Super Power 1.5T CVT Luxury',
    '2024 Tiggo 7 Super Power 1.5T CVT Luxury',
    '2024 Tiggo 7 Super Power 1.5T CVT Luxury',
  ],
  '2024款 瑞虎8 PRO 冠军版 290T 两驱巅峰版 7座': [
    '2024 Tiggo 8 PRO Champion 290T FWD 7-Seat',
    '2024 Tiggo 8 PRO Champion 290T FWD 7 Lug.',
    '2024 Tiggo 8 PRO Champion 290T FWD 7-Seat',
  ],
  '2024款 胜达 2.0T 探索家Pro': [
    '2024 Santa Fe 2.0T Explorer Pro',
    '2024 Santa Fe 2.0T Explorer Pro',
    '2024 Santa Fe 2.0T Explorer Pro',
  ],
  '2024款 锋兰达 2.0L CVT精英版': [
    '2024 Frontlander 2.0L CVT Elite',
    '2024 Frontlander 2.0L CVT Elite',
    '2024 Frontlander 2.0L CVT Elite',
  ],
  '2025款 宋PLUS新能源 DM-i 112KM 尊贵型': [
    '2025 Song PLUS DM-i 112km Noble',
    '2025 Song PLUS DM-i 112km Noble',
    '2025 Song PLUS DM-i 112km Noble',
  ],
  '2025款 瑞虎8 卓越版 230TCI 自动豪华版 7座': [
    '2025 Tiggo 8 Excellence 230TCI AT 7-Seat',
    '2025 Tiggo 8 Excellence 230TCI AT 7 Lug.',
    '2025 Tiggo 8 Excellence 230TCI AT 7-Seat',
  ],

  // === Manufacturers ===
  一汽丰田: ['FAW-Toyota', 'FAW-Toyota', 'FAW-Toyota'],
  广汽丰田: ['GAC-Toyota', 'GAC-Toyota', 'GAC-Toyota'],
  东风日产: ['Dongfeng-Nissan', 'Dongfeng-Nissan', 'Dongfeng-Nissan'],
  悦达起亚: ['Yueda-Kia', 'Yueda-Kia', 'Yueda-Kia'],
  北京现代: ['Beijing-Hyundai', 'Beijing-Hyundai', 'Beijing-Hyundai'],
  华晨宝马: ['BMW Brilliance', 'BMW Brilliance', 'BMW Brilliance'],
  '比亚迪（海洋网）': ['BYD (Ocean)', 'BYD (Ocean)', 'BYD (Ocean)'],
  '比亚迪（王朝网）': ['BYD (Dynasty)', 'BYD (Dynasty)', 'BYD (Dynasty)'],
  奇瑞汽车: ['Chery Auto', 'Chery Auto', 'Chery Auto'],

  // === Segments ===
  '小型 SUV': ['SUV subcompacto', 'SUV compacto de entrada', 'Subcompact SUV'],
  '小型 SUV（海外名 Tiggo 4 Pro）': [
    'SUV subcompacto (Tiggo 4 Pro global)',
    'SUV de entrada (Tiggo 4 Pro global)',
    'Subcompact SUV (Global: Tiggo 4 Pro)',
  ],
  '紧凑型 SUV': ['SUV compacto', 'SUV compacto', 'Compact SUV'],
  '紧凑型插混 SUV': ['SUV compacto PHEV', 'SUV compacto PHEV', 'Compact PHEV SUV'],
  '紧凑型 / A+ 级插混 SUV（海外名 SEAL U DM-i）': [
    'SUV compacto PHEV (SEAL U DM-i global)',
    'SUV compacto PHEV (SEAL U DM-i global)',
    'Compact+ PHEV SUV (Global: SEAL U DM-i)',
  ],
  '紧凑型纯电 SUV（海外名 ATTO 3）': [
    'SUV compacto BEV (ATTO 3 global)',
    'SUV compacto BEV (ATTO 3 global)',
    'Compact BEV SUV (Global: ATTO 3)',
  ],
  '紧凑型豪华 SUV（U12 长轴距）': [
    'SUV compacto premium (U12 LWB)',
    'SUV compacto premium (U12 LWB)',
    'Compact luxury SUV (U12 LWB)',
  ],
  '紧凑型豪华纯电 SUV（U12 长轴距）': [
    'SUV compacto premium BEV (U12 LWB)',
    'SUV compacto premium BEV (U12 LWB)',
    'Compact luxury BEV SUV (U12 LWB)',
  ],
  '中型 SUV': ['SUV mediano', 'SUV médio', 'Mid-size SUV'],
  '中型 SUV（第五代硬派方盒子造型）': [
    'SUV mediano (5ª gen., diseño cuadrado)',
    'SUV médio (5ª ger., estilo quadrado)',
    'Mid-size SUV (5th gen., boxy styling)',
  ],
  '中型豪华 SUV（G08 标轴原味操控）': [
    'SUV mediano premium (G08 batalla estándar)',
    'SUV médio premium (G08 entre-eixos padrão)',
    'Mid-size luxury SUV (G08 SWB)',
  ],
  '中大型硬派越野 SUV': [
    'Todo-terreno grande (Chasis largueros)',
    'Off-road grande (Chassi longarina)',
    'Full-size body-on-frame off-road SUV',
  ],
  '中大型豪华 SUV（G18 中国专属加长轴距）': [
    'SUV grande premium (G18 LWB China)',
    'SUV grande premium (G18 LWB China)',
    'Full-size luxury SUV (G18 China LWB)',
  ],

  // === Energy / Emission / MSRP notes ===
  '汽油（ICE）': ['Gasolina (ICE)', 'Gasolina (ICE)', 'Gasoline (ICE)'],
  '汽油 + 48V 轻混（MHEV）': [
    'Gasolina + MHEV 48V',
    'Gasolina + MHEV 48V',
    'Gasoline + 48V MHEV',
  ],
  '油电混合动力（HEV）': ['Híbrido autorrecargable (HEV)', 'Híbrido pleno (HEV)', 'Full Hybrid (HEV)'],
  '插电式混合动力（PHEV）': ['Híbrido enchufable (PHEV)', 'Híbrido plug-in (PHEV)', 'Plug-in Hybrid (PHEV)'],
  '插电式混合动力（第五代 DM-i PHEV）': [
    'Híbrido enchufable (5ª gen. DM-i)',
    'Híbrido plug-in (5ª ger. DM-i)',
    'Plug-in Hybrid (5th-gen DM-i)',
  ],
  '油电增程电驱（e-POWER / 无需外接充电）': [
    'Rango extendido (e-POWER, sin enchufe)',
    'Extensor de autonomia (e-POWER, sem tomada)',
    'Range-extended EV (e-POWER, self-charging)',
  ],
  '纯电动（BEV）': ['Eléctrico (BEV)', 'Elétrico (BEV)', 'Battery Electric (BEV)'],
  '国 VI B': ['China VI-B (≈ Euro 6)', 'China VI-B (≈ Euro 6)', 'China VI-B (≈ Euro 6)'],
  '零排放纯电': ['Cero emisiones (BEV)', 'Zero emissão (BEV)', 'Zero-emission (BEV)'],
  '16.68 万元（荣誉版官方焕新价参考）': [
    '¥166,800 RMB (MSRP ref. Honor)',
    '¥166,800 RMB (MSRP ref. Honor)',
    '¥166,800 RMB (Honor ref. MSRP)',
  ],
  '21.88 万元（两驱 / 四驱视实车代号）': [
    '¥218,800 RMB (FWD/AWD según unidad)',
    '¥218,800 RMB (FWD/AWD conf. unidade)',
    '¥218,800 RMB (FWD/AWD per unit)',
  ],
  '64.50 万元（2023 改款指导价参考）': [
    '¥645,000 RMB (MSRP ref. restyling 2023)',
    '¥645,000 RMB (MSRP ref. facelift 2023)',
    '¥645,000 RMB (2023 facelift MSRP ref.)',
  ],

  // === Body / Dimensions / Cargo ===
  '4925 × 1980 × 1910（约 4915×1980×1925）': [
    '4925 × 1980 × 1910 (~4915 × 1980 × 1925)',
    '4925 × 1980 × 1910 (~4915 × 1980 × 1925)',
    '4925 × 1980 × 1910 (~4915 × 1980 × 1925)',
  ],
  '5门5座 SUV（承载式）': [
    'SUV 5 puertas / 5 plazas (monocasco)',
    'SUV 5 portas / 5 lugares (monobloco)',
    '5-door / 5-seat SUV (unibody)',
  ],
  '5门5座 SUV（e平台 3.0）': [
    'SUV 5 puertas / 5 plazas (e-Platform 3.0)',
    'SUV 5 portas / 5 lugares (e-Platform 3.0)',
    '5-door / 5-seat SUV (e-Platform 3.0)',
  ],
  '5门5座 / 6座 SUV（非承载式大梁车身）': [
    'SUV 5/6 plazas (chasis de largueros)',
    'SUV 5/6 lugares (chassi longarina)',
    '5-door / 5 or 6-seat SUV (body-on-frame)',
  ],
  '5门5座 / 7座 SUV（探索家Pro 标配 5 座，可选 7 座）': [
    'SUV 5/7 plazas (5 de serie, 7 opc.)',
    'SUV 5/7 lugares (5 de série, 7 opc.)',
    '5-door / 5-seat (7-seat optional)',
  ],
  '5门6座 SUV（2+2+2 独立大六座，可选 7 座）': [
    'SUV 6 plazas (2+2+2 ind., 7 opc.)',
    'SUV 6 lugares (2+2+2 ind., 7 opc.)',
    '6-seat SUV (2+2+2 captain, 7-seat opt.)',
  ],
  '5门7座 SUV（2+3+2 布局）': [
    'SUV 7 plazas (2+3+2)',
    'SUV 7 lugares (2+3+2)',
    '7-seat SUV (2+3+2)',
  ],
  '5门7座 SUV（5+2 布局）': [
    'SUV 7 plazas (5+2)',
    'SUV 7 lugares (5+2)',
    '7-seat SUV (5+2)',
  ],
  '5门7座 SUV（5+2 布局，二三排可纯平放倒）': [
    'SUV 7 plazas (5+2, 2ª/3ª fila plana)',
    'SUV 7 lugares (5+2, 2ª/3ª fila plana)',
    '7-seat SUV (5+2, flat-folding 2nd/3rd row)',
  ],
  '油箱 51L / 放倒后最大扩展容积 1930L': [
    'Tanque 51 L / Máx. 1930 L abatible',
    'Tanque 51 L / Máx. 1930 L rebatido',
    'Tank 51 L / Max 1930 L folded',
  ],
  '油箱 54L / 行李厢 583L（后排放倒可扩展至 1904L）': [
    'Tanque 54 L / Maletero 583–1904 L',
    'Tanque 54 L / Porta-malas 583–1904 L',
    'Tank 54 L / Cargo 583–1904 L',
  ],
  '油箱 55L / 后排支持比例放倒': [
    'Tanque 55 L / Respaldo trasero abatible',
    'Tanque 55 L / Encosto traseiro bipartido',
    'Tank 55 L / Split-folding rear seats',
  ],
  '油箱 55L / 宽大规整双层后备厢': [
    'Tanque 55 L / Maletero doble piso',
    'Tanque 55 L / Porta-malas duplo piso',
    'Tank 55 L / Dual-level cargo floor',
  ],
  '油箱 57L / 行李厢 700L（后排放倒可扩展超大纯平空间）': [
    'Tanque 57 L / Maletero 700 L (piso plano)',
    'Tanque 57 L / Porta-malas 700 L (plano)',
    'Tank 57 L / Cargo 700 L (flat-folding)',
  ],
  '油箱 60L / 宽裕五座家用后备厢': [
    'Tanque 60 L / Maletero amplio 5 plazas',
    'Tanque 60 L / Porta-malas amplo 5 lug.',
    'Tank 60 L / Spacious 5-seat cargo area',
  ],
  '油箱 65L / 第三排放倒可扩展超大纯平后备厢': [
    'Tanque 65 L / 3ª fila abatible plana',
    'Tanque 65 L / 3ª fila rebatível plana',
    'Tank 65 L / Flat-folding 3rd row',
  ],
  '油箱 67L / 591L（三排放倒后宽大纯平）': [
    'Tanque 67 L / 591 L (3ª fila plana)',
    'Tanque 67 L / 591 L (3ª fila plana)',
    'Tank 67 L / 591 L (3rd row flat-fold)',
  ],
  '油箱 67L / 后排放倒最大容积达 2046L（纯平露营大空间）': [
    'Tanque 67 L / Máx. 2046 L (piso plano)',
    'Tanque 67 L / Máx. 2046 L (piso plano)',
    'Tank 67 L / Max 2046 L flat cargo floor',
  ],
  '油箱 68L / 2+3+2 灵活放倒空间': [
    'Tanque 68 L / 2+3+2 abatible',
    'Tanque 68 L / 2+3+2 rebatível',
    'Tank 68 L / Flexible 2+3+2 folding',
  ],
  '油箱 68L / 最小离地间隙 193mm，接近角 30° / 离去角 21°': [
    'Tanque 68 L / Despeje 193 mm (30°/21°)',
    'Tanque 68 L / Vão livre 193 mm (30°/21°)',
    'Tank 68 L / 193 mm clearance (30°/21°)',
  ],
  '油箱 83L / 行李厢 650–1870L（天地门电动尾门）': [
    'Tanque 83 L / 650–1870 L (portón dividido)',
    'Tanque 83 L / 650–1870 L (tampa bipartida)',
    'Tank 83 L / 650–1870 L (split tailgate)',
  ],

  // === Engines / Motors / Power / Torque / Transmissions ===
  '1.5L L4 自然吸气（HR15，第三代高效自吸）': [
    '1.5L L4 atmosférico (HR15, 3ª gen.)',
    '1.5L L4 aspirado (HR15, 3ª ger.)',
    '1.5L L4 NA (HR15, 3rd-gen)',
  ],
  '1.5L L4 自然吸气（SQRE4G15C，米勒循环高热效率）': [
    '1.5L L4 atmosférico ciclo Miller (SQRE4G15C)',
    '1.5L L4 aspirado ciclo Miller (SQRE4G15C)',
    '1.5L L4 NA Miller-cycle (SQRE4G15C)',
  ],
  '1.5T L4 涡轮增压（G4FS，CVVD 技术）': [
    '1.5T L4 turbo CVVD (G4FS)',
    '1.5T L4 turbo CVVD (G4FS)',
    '1.5T L4 Turbo CVVD (G4FS)',
  ],
  '1.5T L4 涡轮增压（G4FS，CVVD 连续可变气门持续期技术）': [
    '1.5T L4 turbo CVVD (G4FS)',
    '1.5T L4 turbo CVVD (G4FS)',
    '1.5T L4 Turbo CVVD (G4FS)',
  ],
  '1.5T L4 涡轮增压（G4FS，第四代 CVVD 连续可变气门持续期技术）': [
    '1.5T L4 turbo CVVD 4ª gen. (G4FS)',
    '1.5T L4 turbo CVVD 4ª ger. (G4FS)',
    '1.5T L4 Turbo 4th-gen CVVD (G4FS)',
  ],
  '1.5T L4 涡轮增压（SQRE4T15C）': [
    '1.5T L4 turbo (SQRE4T15C)',
    '1.5T L4 turbo (SQRE4T15C)',
    '1.5T L4 Turbo (SQRE4T15C)',
  ],
  '1.5T VC-TURBO 可变压缩比增程器（106kW）+ 前后双永磁电机': [
    '1.5T VC-TURBO (106 kW) + 2 motores PMSM',
    '1.5T VC-TURBO (106 kW) + 2 motores PMSM',
    '1.5T VC-TURBO gen (106 kW) + dual PMSM',
  ],
  '2.0L L4 自然吸气（M20C）': ['2.0L L4 atmosférico (M20C)', '2.0L L4 aspirado (M20C)', '2.0L L4 NA (M20C)'],
  '2.0L L4 自然吸气（M20D-FKS）': ['2.0L L4 atmosférico (M20D-FKS)', '2.0L L4 aspirado (M20D-FKS)', '2.0L L4 NA (M20D-FKS)'],
  '2.0L L4 自然吸气（M20E-FKS）': ['2.0L L4 atmosférico (M20E-FKS)', '2.0L L4 aspirado (M20E-FKS)', '2.0L L4 NA (M20E-FKS)'],
  '2.0L L4 自然吸气（MR20 双 C-VTC 缸内直喷）': [
    '2.0L L4 atmosférico GDI (MR20 Twin C-VTC)',
    '2.0L L4 aspirado GDI (MR20 Twin C-VTC)',
    '2.0L L4 NA GDI (MR20 Dual C-VTC)',
  ],
  '2.0L L4 自然吸气（MR20 缸内直喷）': [
    '2.0L L4 atmosférico GDI (MR20)',
    '2.0L L4 aspirado GDI (MR20)',
    '2.0L L4 NA GDI (MR20)',
  ],
  '2.0T L4 涡轮增压（B48A20C）': ['2.0T L4 turbo (B48A20C)', '2.0T L4 turbo (B48A20C)', '2.0T L4 Turbo (B48A20C)'],
  '2.0T L4 涡轮增压（G4KH）': ['2.0T L4 turbo (G4KH)', '2.0T L4 turbo (G4KH)', '2.0T L4 Turbo (G4KH)'],
  '2.0T L4 涡轮增压（G4NN）': ['2.0T L4 turbo (G4NN)', '2.0T L4 turbo (G4NN)', '2.0T L4 Turbo (G4NN)'],
  '2.0T L4 涡轮增压（S20A，进口直喷）': [
    '2.0T L4 turbo GDI (S20A imp.)',
    '2.0T L4 turbo GDI (S20A imp.)',
    '2.0T L4 Turbo GDI (S20A imported)',
  ],
  '2.0T L4 纵置涡轮增压（B48B20C）': [
    '2.0T L4 longitudinal turbo (B48B20C)',
    '2.0T L4 longitudinal turbo (B48B20C)',
    '2.0T L4 long. Turbo (B48B20C)',
  ],
  '2.0T L4 纵置涡轮增压（B48B20G）+ 48V 轻混电机': [
    '2.0T L4 long. turbo (B48B20G) + 48V MHEV',
    '2.0T L4 long. turbo (B48B20G) + 48V MHEV',
    '2.0T L4 long. Turbo (B48B20G) + 48V MHEV',
  ],
  '2.5L L4（A25D-FXS）+ 前后双永磁同步电机': [
    '2.5L L4 (A25D-FXS) + 2 motores PMSM',
    '2.5L L4 (A25D-FXS) + 2 motores PMSM',
    '2.5L L4 (A25D-FXS) + dual PMSM',
  ],
  '2.5L L4（A25D-FXS）+ 前置永磁同步电机': [
    '2.5L L4 (A25D-FXS) + motor PMSM del.',
    '2.5L L4 (A25D-FXS) + motor PMSM diant.',
    '2.5L L4 (A25D-FXS) + front PMSM',
  ],
  'i-FORCE MAX 2.4T 涡轮增压（T24A-FTS）+ P2 并联电机': [
    'i-FORCE MAX 2.4T (T24A-FTS) + motor P2',
    'i-FORCE MAX 2.4T (T24A-FTS) + motor P2',
    'i-FORCE MAX 2.4T (T24A-FTS) + P2 motor',
  ],
  '前置永磁同步电机（八合一电动力总成）': [
    'Motor eléctrico PMSM del. (e-Drive 8-en-1)',
    'Motor elétrico PMSM diant. (e-Drive 8-em-1)',
    'Front PMSM motor (8-in-1 e-Drive)',
  ],
  '混动专用 1.5T 涡轮增压（115kW/230N·m）+ 永磁同步双电机': [
    '1.5T híbrido (115 kW/230 N·m) + 2 PMSM',
    '1.5T híbrido (115 kW/230 N·m) + 2 PMSM',
    '1.5T DHT turbo (115 kW/230 N·m) + dual PMSM',
  ],
  '第五代 DM-i：1.5L 骁云插混专用发动机（74kW/126N·m）+ 160kW 驱动电机': [
    'DM-i 5ª gen.: 1.5L (74 kW) + motor 160 kW',
    'DM-i 5ª ger.: 1.5L (74 kW) + motor 160 kW',
    '5th-gen DM-i: 1.5L (74 kW) + 160 kW motor',
  ],
  '第五代 eDrive 前后双励磁同步电机（无稀土高效电机）': [
    'eDrive 5ª gen.: dual EESM (sin tierras raras)',
    'eDrive 5ª ger.: dual EESM (sem terras-raras)',
    '5th-gen eDrive: dual EESM (rare-earth-free)',
  ],
  '第五代智能电混双擎：2.0L L4（M20G）+ 前置永磁同步电机': [
    'THS 5ª gen.: 2.0L L4 (M20G) + PMSM del.',
    'THS 5ª ger.: 2.0L L4 (M20G) + PMSM diant.',
    '5th-gen THS: 2.0L L4 (M20G) + front PMSM',
  ],
  '鲲鹏动力 1.6T GDI 涡轮增压（SQRF4J16）': [
    '1.6T GDI turbo Kunpeng (SQRF4J16)',
    '1.6T GDI turbo Kunpeng (SQRF4J16)',
    '1.6T GDI Turbo (SQRF4J16)',
  ],
  '310 N·m（0–100km/h 加速 7.3s）': ['310 N·m (0–100: 7.3 s)', '310 N·m (0–100: 7.3 s)', '310 N·m (0–100: 7.3 s)'],
  '驱动电机 260 N·m（0–100km/h 加速 7.7s）': ['260 N·m (0–100: 7.7 s)', '260 N·m (0–100: 7.7 s)', '260 N·m (0–100: 7.7 s)'],
  '双电机总功率 230 kW（313 Ps）': ['Total: 230 kW (313 PS)', 'Total: 230 kW (313 cv)', 'Total: 230 kW (313 hp)'],
  '双电机总功率 250 kW（前 150 kW + 后 100 kW）': [
    'Total: 250 kW (del. 150 + tras. 100 kW)',
    'Total: 250 kW (diant. 150 + tras. 100 kW)',
    'Total: 250 kW (F 150 + R 100 kW)',
  ],
  '双电机总扭矩 494 N·m（0–100km/h 加速 5.7s）': [
    'Total: 494 N·m (0–100: 5.7 s)',
    'Total: 494 N·m (0–100: 5.7 s)',
    'Total: 494 N·m (0–100: 5.7 s)',
  ],
  '双电机总扭矩 525 N·m（前 330 N·m + 后 195 N·m）': [
    'Total: 525 N·m (del. 330 + tras. 195)',
    'Total: 525 N·m (diant. 330 + tras. 195)',
    'Total: 525 N·m (F 330 + R 195 N·m)',
  ],
  '发动机 188 N·m / 电机 206 N·m': ['Motor 188 N·m / Eléctrico 206 N·m', 'Comb. 188 N·m / Elétr. 206 N·m', 'ICE 188 N·m / E-motor 206 N·m'],
  '发动机 224 N·m / 前电机 270 N·m / 后电机 121 N·m': [
    'ICE 224 / Del. 270 / Tras. 121 N·m',
    'ICE 224 / Diant. 270 / Tras. 121 N·m',
    'ICE 224 / Front 270 / Rear 121 N·m',
  ],
  '发动机 236 N·m / 电机 270 N·m': ['ICE 236 N·m / Eléctrico 270 N·m', 'ICE 236 N·m / Elétr. 270 N·m', 'ICE 236 N·m / E-motor 270 N·m'],
  '系统综合 144 kW（196 Ps）；发动机 112 kW / 电机 83 kW': [
    'Comb. 144 kW (196 PS) · ICE 112 / EV 83 kW',
    'Comb. 144 kW (196 cv) · ICE 112 / EV 83 kW',
    'Comb. 144 kW (196 PS) · ICE 112 / EV 83 kW',
  ],
  '系统综合 181 kW（246 Ps）；发动机 139 kW / 电机 134 kW': [
    'Comb. 181 kW (246 PS) · ICE 139 / EV 134 kW',
    'Comb. 181 kW (246 cv) · ICE 139 / EV 134 kW',
    'Comb. 181 kW (246 PS) · ICE 139 / EV 134 kW',
  ],
  '系统综合 225 kW（306 Ps）；发动机 132 kW / 前电机 134 kW / 后电机 40 kW': [
    'Comb. 225 kW (306 PS) · 132 / 134 / 40 kW',
    'Comb. 225 kW (306 cv) · 132 / 134 / 40 kW',
    'Comb. 225 kW (306 PS) · 132 / 134 / 40 kW',
  ],
  '系统综合 243 kW（330 Ps）；发动机 207 kW / 电机 40 kW': [
    'Comb. 243 kW (330 PS) · ICE 207 / EV 40 kW',
    'Comb. 243 kW (330 cv) · ICE 207 / EV 40 kW',
    'Comb. 243 kW (330 PS) · ICE 207 / EV 40 kW',
  ],
  '系统综合 630 N·m（低扭强劲）': ['Comb. 630 N·m (alto par en baja)', 'Comb. 630 N·m (alto torque em baixa)', 'Comb. 630 N·m (high low-end torque)'],
  '系统综合功率 240 kW（326 Ps）': ['Comb. 240 kW (326 PS)', 'Comb. 240 kW (326 cv)', 'Comb. 240 kW (326 PS)'],
  '系统综合扭矩 545 N·m（0–100km/h 加速约 7s 级）': ['Comb. 545 N·m (0–100: ~7 s)', 'Comb. 545 N·m (0–100: ~7 s)', 'Comb. 545 N·m (0–100: ~7 s)'],
  '驱动电机 160 kW（218 Ps）；发动机 74 kW（101 Ps）': [
    'E-motor 160 kW (218 PS) · ICE 74 kW',
    'E-motor 160 kW (218 cv) · ICE 74 kW',
    'E-motor 160 kW (218 PS) · ICE 74 kW',
  ],
  '3 挡 DHT 混动专用变速箱': ['DHT híbrida 3 vel.', 'DHT híbrida 3 marchas', '3-speed DHT hybrid'],
  '6 挡湿式双离合变速箱（6DCT）': ['DCT húmeda 6 vel. (6DCT)', 'DCT banhada 6 marchas (6DCT)', '6-speed wet DCT'],
  '7 挡湿式双离合变速箱（7DCT）': ['DCT húmeda 7 vel. (7DCT)', 'DCT banhada 7 marchas (7DCT)', '7-speed wet DCT'],
  '8 挡手自一体变速箱（8AT）': ['Automática 8 vel. (8AT)', 'Automática 8 marchas (8AT)', '8-speed automatic (8AT)'],
  '8 挡手自一体变速箱（8AT，2023 款全面升级）': [
    'Automática 8 vel. (8AT, act. 2023)',
    'Automática 8 marchas (8AT, atu. 2023)',
    '8-speed automatic (8AT, 2023 update)',
  ],
  '8 挡手自一体变速箱（8AT，怀挡设计）': [
    'Automática 8 vel. (8AT, selector columna)',
    'Automática 8 marchas (8AT, alav. coluna)',
    '8-speed AT (column shifter)',
  ],
  '8 挡手自一体变速箱（8AT，按键式换挡）': [
    'Automática 8 vel. (8AT, botones)',
    'Automática 8 marchas (8AT, botões)',
    '8-speed AT (push-button shift)',
  ],
  '爱信 8 挡手自一体变速箱（8AT）': ['Aisin automática 8 vel. (8AT)', 'Aisin automática 8 marchas (8AT)', 'Aisin 8-speed AT'],
  '采埃孚 ZF 8 挡手自一体变速箱（8AT）': ['ZF automática 8 vel. (8AT)', 'ZF automática 8 marchas (8AT)', 'ZF 8-speed AT'],
  'CVT 无级变速箱（模拟 9 挡）': ['CVT (9 vel. simuladas)', 'CVT (9 marchas simuladas)', 'CVT (9-speed simulated)'],
  'CVT 无级变速箱（模拟 10 挡）': ['CVT (10 vel. simuladas)', 'CVT (10 marchas simuladas)', 'CVT (10-speed simulated)'],
  'XTRONIC CVT 无级变速箱（模拟 6 挡）': ['XTRONIC CVT (6 vel. sim.)', 'XTRONIC CVT (6 marchas sim.)', 'XTRONIC CVT (6-speed sim.)'],
  'XTRONIC CVT 无级变速箱（模拟 7 挡）': ['XTRONIC CVT (7 vel. sim.)', 'XTRONIC CVT (7 marchas sim.)', 'XTRONIC CVT (7-speed sim.)'],
  'E-CVT 电子无级变速箱': ['e-CVT electrónica', 'e-CVT eletrônica', 'e-CVT electronic'],
  电动车单速变速箱: ['Reductora EV 1 vel.', 'Transmissão EV 1 marcha', 'Single-speed EV drive'],
  '电动车单速变速箱（100% 电机驱动）': [
    'Reductora EV 1 vel. (100% eléctrica)',
    'Transmissão EV 1 marcha (100% elétrica)',
    'Single-speed EV (100% electric drive)',
  ],

  // === Battery, Fuel & Charging ===
  '18.1 kWh 三元锂电池，WLTC 纯电续航 73 km（NEDC 87 km）': [
    'NMC 18.1 kWh · EV WLTC 73 km (NEDC 87)',
    'NMC 18.1 kWh · EV WLTC 73 km (NEDC 87)',
    '18.1 kWh NMC · WLTC 73 km (NEDC 87 km)',
  ],
  '18.3 kWh 弗迪磷酸铁锂刀片电池，CLTC 纯电续航 112 km（WLTC 91 km），综合续航约 1450 km': [
    'Blade LFP 18.3 kWh · EV 112 km CLTC (91 WLTC) · Comb. ~1450 km',
    'Blade LFP 18.3 kWh · EV 112 km CLTC (91 WLTC) · Comb. ~1450 km',
    '18.3 kWh Blade LFP · 112 km CLTC (91 WLTC) · ~1450 km total',
  ],
  '19.27 kWh 三元锂电池，WLTC 纯电续航 80 km（NEDC 100 km），综合续航 1000+ km': [
    'NMC 19.27 kWh · EV 80 km WLTC (100 NEDC) · 1000+ km',
    'NMC 19.27 kWh · EV 80 km WLTC (100 NEDC) · 1000+ km',
    '19.27 kWh NMC · 80 km WLTC (100 NEDC) · 1000+ km total',
  ],
  '49.92 kWh 弗迪磷酸铁锂刀片电池，CLTC 纯电续航 430 km': [
    'Blade LFP 49.92 kWh · 430 km CLTC',
    'Blade LFP 49.92 kWh · 430 km CLTC',
    '49.92 kWh Blade LFP · 430 km CLTC',
  ],
  '60.48 kWh 弗迪磷酸铁锂刀片电池，CLTC 纯电续航 510 km': [
    'Blade LFP 60.48 kWh · 510 km CLTC',
    'Blade LFP 60.48 kWh · 510 km CLTC',
    '60.48 kWh Blade LFP · 510 km CLTC',
  ],
  '66.45 kWh 三元锂电池，CLTC 纯电续航 450 km': [
    'NMC 66.45 kWh · 450 km CLTC',
    'NMC 66.45 kWh · 450 km CLTC',
    '66.45 kWh NMC · 450 km CLTC',
  ],
  '三元锂混动电池（自充电，无需外接充电）': [
    'Batería híbrida NMC (autorrecargable)',
    'Bateria híbrida NMC (autorrecarregável)',
    'NMC hybrid battery (self-charging)',
  ],
  '约 2 kWh 功率型闪充闪放三元锂电池（加油即走，无需插电）': [
    'Batería NMC ~2 kWh (alta potencia, sin enchufe)',
    'Bateria NMC ~2 kWh (alta potência, sem tomada)',
    '~2 kWh high-power NMC buffer (no plug-in)',
  ],
  '镍氢混动电池（高低温耐久，专为越野标定）': [
    'Batería NiMH off-road (alta durabilidad térmica)',
    'Bateria NiMH off-road (durabilidade térmica)',
    'NiMH hybrid battery (off-road tuned)',
  ],
  '镍氢混合动力电池（无需外接充电）': [
    'Batería híbrida NiMH (sin enchufe)',
    'Bateria híbrida NiMH (sem tomada)',
    'NiMH hybrid battery (self-charging)',
  ],
  '92# 汽油': ['Gasolina 92 RON', 'Gasolina 92 RON', '92 RON gasoline'],
  '95# 汽油': ['Gasolina 95 RON', 'Gasolina 95 RON', '95 RON gasoline'],
  '92# 汽油 + 26 kW 直流快充（30%–80% 约 23 分钟）+ 3.3 kW VTOL 外放电': [
    '92 RON + CC 26 kW (30–80%: ~23 min) + V2L 3.3 kW',
    '92 RON + DC 26 kW (30–80%: ~23 min) + V2L 3.3 kW',
    '92 RON + 26 kW DC (30–80%: ~23 min) + 3.3 kW V2L',
  ],
  '92# 汽油 + 29 kW 直流快充（30%–80% 约 25 分钟）+ 3.3 kW 外放电': [
    '92 RON + CC 29 kW (30–80%: ~25 min) + V2L 3.3 kW',
    '92 RON + DC 29 kW (30–80%: ~25 min) + V2L 3.3 kW',
    '92 RON + 29 kW DC (30–80%: ~25 min) + 3.3 kW V2L',
  ],
  '92# 汽油 + 交流慢充（约 5h）+ 220V V2L 外放电（1500W）': [
    '92 RON + CA (~5 h) + V2L 220V (1500W)',
    '92 RON + AC (~5 h) + V2L 220V (1500W)',
    '92 RON + AC (~5 h) + 220V V2L (1500W)',
  ],
  '直流快充 10%–80% 约 32 分钟（最大功率约 130 kW）': [
    'Carga rápida CC ~130 kW (10–80%: ~32 min)',
    'Recarga rápida DC ~130 kW (10–80%: ~32 min)',
    '~130 kW DC fast charge (10–80%: ~32 min)',
  ],
  '直流快充 30%–80% 约 30 分钟（70 kW）+ 3.3 kW VTOL 移动电站外放电': [
    'Carga rápida CC 70 kW (30–80%: ~30 min) + V2L 3.3 kW',
    'Recarga rápida DC 70 kW (30–80%: ~30 min) + V2L 3.3 kW',
    '70 kW DC fast charge (30–80%: ~30 min) + 3.3 kW V2L',
  ],
  '直流快充 30%–80% 约 30 分钟（80 kW）+ 3.3 kW VTOL 外放电': [
    'Carga rápida CC 80 kW (30–80%: ~30 min) + V2L 3.3 kW',
    'Recarga rápida DC 80 kW (30–80%: ~30 min) + V2L 3.3 kW',
    '80 kW DC fast charge (30–80%: ~30 min) + 3.3 kW V2L',
  ],

  // === Drivetrain ===
  '前置前驱（2WD）': ['Tracción delantera (FWD)', 'Tração dianteira (FWD)', 'FWD'],
  '前置前驱（另可选 HTRAC 适时四驱）': [
    'FWD (HTRAC AWD opcional)',
    'FWD (HTRAC AWD opcional)',
    'FWD (HTRAC AWD opt.)',
  ],
  '前置四驱（适时四驱 + 动态扭矩矢量控制）': [
    'AWD con vectorización de par',
    'AWD com vetorização de torque',
    'AWD with dynamic torque vectoring',
  ],
  '纵置前置四驱（xDrive 智能适时四驱）': [
    'BMW xDrive AWD longitudinal',
    'BMW xDrive AWD longitudinal',
    'Longitudinal BMW xDrive AWD',
  ],
  'xDrive 智能适时四驱': ['BMW xDrive AWD', 'BMW xDrive AWD', 'BMW xDrive AWD'],
  '双电机电动四驱（xDrive）': ['e-AWD dual (BMW xDrive)', 'e-AWD dual (BMW xDrive)', 'Dual-motor e-AWD (xDrive)'],
  'E-FOUR 电子四驱（电动四驱）': ['AWD eléctrica E-FOUR', 'AWD elétrica E-FOUR', 'E-FOUR electric AWD'],
  'e-4ORCE 雪狐电四驱（双电机精准扭矩分配）': [
    'e-4ORCE e-AWD (reparto activo de par)',
    'e-4ORCE e-AWD (torque ativo dual)',
    'e-4ORCE dual-motor e-AWD',
  ],
  '全时四驱 + 托森式限滑中央差速器（带高速/低速四驱锁止）': [
    '4WD full-time + Torsen LSD (H/L lock)',
    '4WD integral + Torsen LSD (H/L lock)',
    'Full-time 4WD + Torsen center LSD (H/L lock)',
  ],

  // === Suspension ===
  '前麦弗逊式独立 / 后扭力梁式非独立': [
    'MacPherson del. / Eje torsión tras.',
    'MacPherson diant. / Eixo de torção tras.',
    'MacPherson F / Torsion beam R',
  ],
  '前麦弗逊式独立 / 后 E 型多连杆式独立': [
    'MacPherson del. / Multibrazo E tras.',
    'MacPherson diant. / Multi-link E tras.',
    'MacPherson F / E-type multi-link R',
  ],
  '前麦弗逊式独立 / 后双叉臂式独立（E型多连杆）': [
    'MacPherson del. / Doble horquilla E tras.',
    'MacPherson diant. / Double-wishbone E tras.',
    'MacPherson F / E-type double-wishbone R',
  ],
  '前麦弗逊式独立 / 后四连杆式独立（2025 款全新升级）': [
    'MacPherson del. / 4 brazos tras. (2025)',
    'MacPherson diant. / 4-link tras. (2025)',
    'MacPherson F / 4-link ind. R (2025 update)',
  ],
  '前麦弗逊式独立 / 后多连杆式独立': [
    'MacPherson del. / Multibrazo tras.',
    'MacPherson diant. / Multi-link tras.',
    'MacPherson F / Multi-link R',
  ],
  '前麦弗逊式独立 / 后多连杆式独立（带 HRS 液压回弹减震）': [
    'MacPherson del. / Multibrazo tras. (HRS)',
    'MacPherson diant. / Multi-link tras. (HRS)',
    'MacPherson F / Multi-link R (HRS dampers)',
  ],
  '前麦弗逊式独立 / 后多连杆式独立（带横向稳定杆）': [
    'MacPherson del. / Multibrazo + barra est.',
    'MacPherson diant. / Multi-link + estabiliz.',
    'MacPherson F / Multi-link R + sway bar',
  ],
  '前麦弗逊式独立 / 后复合多连杆式独立（带横向稳定杆）': [
    'MacPherson del. / Multibrazo comp. + barra est.',
    'MacPherson diant. / Multi-link comp. + estabiliz.',
    'MacPherson F / Compound multi-link R + sway bar',
  ],
  '前双球节麦弗逊式独立 / 后多连杆式独立': [
    'MacPherson doble rótula del. / Multibrazo tras.',
    'MacPherson duplo pivô diant. / Multi-link tras.',
    'Dual-ball-joint MacPherson F / Multi-link R',
  ],
  '前双叉臂式独立 / 后多连杆式独立（配电磁可变悬架软硬调节）': [
    'Doble horquilla del. / Multibrazo (amort. adapt.)',
    'Double-wishbone diant. / Multi-link (adapt.)',
    'Double-wishbone F / Multi-link R (adaptive dampers)',
  ],
  '前双横臂式独立 / 后整体桥式四连杆非独立': [
    'Doble horquilla del. / Eje rígido 4 brazos tras.',
    'Double-wishbone diant. / Eixo rígido 4-link tras.',
    'Double-wishbone F / Solid-axle 4-link R',
  ],

  // === Brakes ===
  '前通风盘 / 后实心盘，电子驻车 + AutoHold': [
    'Discos vent. del. / sólidos tras., EPB + AutoHold',
    'Discos vent. diant. / sólidos tras., EPB + AutoHold',
    'Vent. front / solid rear discs, EPB + AutoHold',
  ],
  '前通风盘 / 后实心盘，电子驻车 + AutoHold + 陡坡缓降': [
    'Discos vent./sólidos, EPB + AutoHold + HDC',
    'Discos vent./sólidos, EPB + AutoHold + HDC',
    'Vent./solid discs, EPB + AutoHold + HDC',
  ],
  '前通风盘 / 后盘式，电子驻车 + AutoHold': [
    'Discos vent. del. / disco tras., EPB + AutoHold',
    'Discos vent. diant. / disco tras., EPB + AutoHold',
    'Vent. front / disc rear, EPB + AutoHold',
  ],
  '前通风盘 / 后盘式，电子驻车 + AutoHold + 陡坡缓降': [
    'Discos vent. del. / disco tras., EPB + AutoHold + HDC',
    'Discos vent. diant. / disco tras., EPB + AutoHold + HDC',
    'Vent. front / disc rear, EPB + AutoHold + HDC',
  ],
  '前通风盘 / 后盘式，脚刹/电子驻车（以实车配置为准）': [
    'Discos vent./disco, pedal o EPB (según unidad)',
    'Discos vent./disco, pedal ou EPB (conf. unidade)',
    'Vent./disc, foot-brake or EPB (per unit)',
  ],
  '前通风盘 / 后通风盘，电子驻车': [
    'Discos vent. del./tras., EPB',
    'Discos vent. diant./tras., EPB',
    'Vent. discs F/R, EPB',
  ],
  '前通风盘 / 后通风盘，电子驻车 + AutoHold': [
    'Discos vent. del./tras., EPB + AutoHold',
    'Discos vent. diant./tras., EPB + AutoHold',
    'Vent. discs F/R, EPB + AutoHold',
  ],
  '前通风盘 / 后通风盘，电子驻车 + AutoHold + 陡坡缓降': [
    'Discos vent. del./tras., EPB + AutoHold + HDC',
    'Discos vent. diant./tras., EPB + AutoHold + HDC',
    'Vent. discs F/R, EPB + AutoHold + HDC',
  ],
  '前通风盘 / 后通风盘，电子驻车 + 陡坡缓降 + 蠕行模式': [
    'Discos vent. F/R, EPB + HDC + Crawl Control',
    'Discos vent. F/R, EPB + HDC + Crawl Control',
    'Vent. discs F/R, EPB + HDC + Crawl Control',
  ],

  // === Tires & Wheels ===
  '205/55 R17（17 英寸铝合金轮毂）': ['205/55 R17 (aleación 17")', '205/55 R17 (liga leve 17")', '205/55 R17 (17" alloy)'],
  '215/55 R18（18 英寸切削铝合金轮毂）': ['215/55 R18 (aleación bitono 18")', '215/55 R18 (diamantada 18")', '215/55 R18 (18" machined alloy)'],
  '215/55 R18（18 英寸铝合金轮毂）': ['215/55 R18 (aleación 18")', '215/55 R18 (liga leve 18")', '215/55 R18 (18" alloy)'],
  '215/60 R17（17 英寸铝合金轮毂）': ['215/60 R17 (aleación 17")', '215/60 R17 (liga leve 17")', '215/60 R17 (17" alloy)'],
  '225/55 R19（19 英寸铝合金轮毂）': ['225/55 R19 (aleación 19")', '225/55 R19 (liga leve 19")', '225/55 R19 (19" alloy)'],
  '225/60 R18（18 英寸铝合金轮毂）': ['225/60 R18 (aleación 18")', '225/60 R18 (liga leve 18")', '225/60 R18 (18" alloy)'],
  '225/65 R17（17 英寸多辐铝合金轮毂）': ['225/65 R17 (aleación multirradio 17")', '225/65 R17 (multi-raios 17")', '225/65 R17 (17" multi-spoke alloy)'],
  '225/65 R17（铝合金轮毂）': ['225/65 R17 (aleación)', '225/65 R17 (liga leve)', '225/65 R17 (alloy)'],
  '235/50 R19（19 英寸双色铝合金轮毂）': ['235/50 R19 (aleación bitono 19")', '235/50 R19 (diamantada 19")', '235/50 R19 (19" two-tone alloy)'],
  '235/55 R18（18 英寸铝合金轮毂）': ['235/55 R18 (aleación 18")', '235/55 R18 (liga leve 18")', '235/55 R18 (18" alloy)'],
  '235/55 R19（19 英寸铝合金轮毂）': ['235/55 R19 (aleación 19")', '235/55 R19 (liga leve 19")', '235/55 R19 (19" alloy)'],
  '235/55 R19（双色铝合金轮毂）': ['235/55 R19 (aleación bitono)', '235/55 R19 (diamantada)', '235/55 R19 (two-tone alloy)'],
  '235/55 R20（20 英寸多辐铝合金轮毂）': ['235/55 R20 (aleación multirradio 20")', '235/55 R20 (multi-raios 20")', '235/55 R20 (20" multi-spoke alloy)'],
  '235/55 R20（20 英寸铝合金轮毂）': ['235/55 R20 (aleación 20")', '235/55 R20 (liga leve 20")', '235/55 R20 (20" alloy)'],
  '235/60 R18（18 英寸铝合金轮毂）': ['235/60 R18 (aleación 18")', '235/60 R18 (liga leve 18")', '235/60 R18 (18" alloy)'],
  '235/65 R17（17 英寸铝合金轮毂）': ['235/65 R17 (aleación 17")', '235/65 R17 (liga leve 17")', '235/65 R17 (17" alloy)'],
  '245/45 R19（19 英寸 M 运动铝合金轮毂）': ['245/45 R19 (M Sport 19")', '245/45 R19 (M Sport 19")', '245/45 R19 (19" M Sport alloy)'],
  '245/45 R19（19 英寸低风阻 M 运动轮毂）': ['245/45 R19 (aero M Sport 19")', '245/45 R19 (aero M Sport 19")', '245/45 R19 (19" aero M Sport)'],
  '245/50 R19（19 英寸 M 运动轮毂，防爆胎）': ['245/50 R19 (M Sport 19", run-flat)', '245/50 R19 (M Sport 19", run-flat)', '245/50 R19 (19" M Sport, run-flat)'],
  '255/45 R20（20 英寸铝合金轮毂）': ['255/45 R20 (aleación 20")', '255/45 R20 (liga leve 20")', '255/45 R20 (20" alloy)'],
  '265/65 R18（配底挂全尺寸备胎）': ['265/65 R18 (refacción full-size bajo chasis)', '265/65 R18 (estepe full-size sob assoalho)', '265/65 R18 (underbody full-size spare)'],
  '前 275/45 R20 · 后 305/40 R20（20 英寸 M 运动轮毂，防爆胎）': [
    'Del. 275/45 R20 · Tras. 305/40 R20 (M Sport, RFT)',
    'Diant. 275/45 R20 · Tras. 305/40 R20 (M Sport, RFT)',
    'F 275/45 R20 · R 305/40 R20 (M Sport, RFT)',
  ],
};
