import { Language } from '../types';

const CATEGORY_MAP: Record<string, Record<Language, string>> = {
  基本参数: {
    zh: '基本参数',
    es: 'Datos Básicos',
    pt: 'Dados Básicos',
    en: 'Basic Parameters',
  },
  车身尺寸与空间: {
    zh: '车身尺寸与空间',
    es: 'Dimensiones y Espacio',
    pt: 'Dimensões e Espaço',
    en: 'Dimensions & Space',
  },
  动力系统: {
    zh: '动力系统',
    es: 'Tren Motriz',
    pt: 'Motorização',
    en: 'Powertrain',
  },
  底盘与制动: {
    zh: '底盘与制动',
    es: 'Chasis y Frenos',
    pt: 'Chassi e Freios',
    en: 'Chassis & Brakes',
  },
  主被动安全: {
    zh: '主被动安全',
    es: 'Seguridad Activa y Pasiva',
    pt: 'Segurança Ativa e Passiva',
    en: 'Active & Passive Safety',
  },
  辅助驾驶与泊车: {
    zh: '辅助驾驶与泊车',
    es: 'ADAS y Estacionamiento',
    pt: 'ADAS e Estacionamento',
    en: 'ADAS & Parking',
  },
  外部与灯光: {
    zh: '外部与灯光',
    es: 'Exterior e Iluminación',
    pt: 'Exterior e Iluminação',
    en: 'Exterior & Lighting',
  },
  内饰座椅与舒适: {
    zh: '内饰座椅与舒适',
    es: 'Interior, Asientos y Confort',
    pt: 'Interior, Bancos e Conforto',
    en: 'Interior, Seats & Comfort',
  },
};

const LABEL_MAP: Record<string, Record<Language, string>> = {
  车型版型: { zh: '车型版型', es: 'Versión / Trim', pt: 'Versão / Acabamento', en: 'Trim / Variant' },
  生产厂商: { zh: '生产厂商', es: 'Fabricante', pt: 'Fabricante', en: 'Manufacturer' },
  车型级别: { zh: '车型级别', es: 'Segmento', pt: 'Segmento', en: 'Vehicle Class' },
  能源类型: { zh: '能源类型', es: 'Tipo de Energía', pt: 'Propulsão', en: 'Energy Type' },
  环保标准: { zh: '环保标准', es: 'Norma Ambiental', pt: 'Norma de Emissões', en: 'Emission Standard' },
  '国内指导价（参考）': {
    zh: '国内指导价（参考）',
    es: 'MSRP China (Ref.)',
    pt: 'Preço Sugerido China (Ref.)',
    en: 'China MSRP (Ref.)',
  },
  车身结构与座位数: {
    zh: '车身结构与座位数',
    es: 'Carrocería y Plazas',
    pt: 'Carroceria e Lugares',
    en: 'Body & Seating',
  },
  '长 × 宽 × 高 (mm)': {
    zh: '长 × 宽 × 高 (mm)',
    es: 'Largo × Ancho × Alto (mm)',
    pt: 'Comp. × Larg. × Alt. (mm)',
    en: 'L × W × H (mm)',
  },
  '轴距 (mm)': { zh: '轴距 (mm)', es: 'Distancia entre Ejes (mm)', pt: 'Entre-eixos (mm)', en: 'Wheelbase (mm)' },
  '整备质量 (kg)': { zh: '整备质量 (kg)', es: 'Peso en Vacío (kg)', pt: 'Peso em Ordem de Marcha (kg)', en: 'Curb Weight (kg)' },
  '油箱 / 行李厢容积': {
    zh: '油箱 / 行李厢容积',
    es: 'Tanque / Maletero',
    pt: 'Tanque / Porta-malas',
    en: 'Fuel Tank / Cargo Volume',
  },
  '发动机 / 电机配置': {
    zh: '发动机 / 电机配置',
    es: 'Motor / Motor Eléctrico',
    pt: 'Motor / Motor Elétrico',
    en: 'Engine / Motor',
  },
  '最大功率 / 马力': {
    zh: '最大功率 / 马力',
    es: 'Potencia Máxima',
    pt: 'Potência Máxima',
    en: 'Max Output',
  },
  最大扭矩: { zh: '最大扭矩', es: 'Torque Máximo', pt: 'Torque Máximo', en: 'Max Torque' },
  变速箱类型: { zh: '变速箱类型', es: 'Transmisión', pt: 'Transmissão', en: 'Transmission' },
  电池容量与纯电续航: {
    zh: '电池容量与纯电续航',
    es: 'Batería y Autonomía EV',
    pt: 'Bateria e Autonomia EV',
    en: 'Battery & EV Range',
  },
  '官方综合油耗 / 电耗': {
    zh: '官方综合油耗 / 电耗',
    es: 'Consumo Combinado',
    pt: 'Consumo Combinado',
    en: 'Official Consumption',
  },
  '燃油标号 / 补能方式': {
    zh: '燃油标号 / 补能方式',
    es: 'Combustible / Recarga',
    pt: 'Combustível / Recarga',
    en: 'Fuel Grade / Charging',
  },
  驱动方式: { zh: '驱动方式', es: 'Tracción', pt: 'Tração', en: 'Drivetrain' },
  '前 / 后悬架类型': {
    zh: '前 / 后悬架类型',
    es: 'Suspensión Del. / Tras.',
    pt: 'Suspensão Diant. / Tras.',
    en: 'Front / Rear Suspension',
  },
  制动器与驻车类型: {
    zh: '制动器与驻车类型',
    es: 'Frenos y Freno de Mano',
    pt: 'Freios e Estacionamento',
    en: 'Brakes & Parking Brake',
  },
  轮胎规格: { zh: '轮胎规格', es: 'Neumáticos / Rines', pt: 'Pneus / Rodas', en: 'Tires & Wheels' },
  安全气囊配置: { zh: '安全气囊配置', es: 'Bolsas de Aire', pt: 'Airbags', en: 'Airbags' },
  主动安全与稳定系统: {
    zh: '主动安全与稳定系统',
    es: 'Seguridad Activa y ESC',
    pt: 'Segurança Ativa e ESC',
    en: 'Active Safety & Stability',
  },
  辅助驾驶等级与系统: {
    zh: '辅助驾驶等级与系统',
    es: 'Nivel ADAS / Sistema',
    pt: 'Nível ADAS / Sistema',
    en: 'ADAS Level & Suite',
  },
  巡航系统: { zh: '巡航系统', es: 'Control Crucero', pt: 'Piloto Automático', en: 'Cruise Control' },
  泊车雷达: { zh: '泊车雷达', es: 'Sensores de Estacionamiento', pt: 'Sensores de Estacionamento', en: 'Parking Sensors' },
  驾驶辅助影像: { zh: '驾驶辅助影像', es: 'Cámaras de Asistencia', pt: 'Câmeras de Assistência', en: 'Driver Assist Cameras' },
  天窗类型: { zh: '天窗类型', es: 'Techo Solar', pt: 'Teto Solar', en: 'Sunroof' },
  尾门与行李架: { zh: '尾门与行李架', es: 'Portón y Barras de Techo', pt: 'Porta-malas e Rack', en: 'Tailgate & Roof Rails' },
  '无钥匙进入 / 启动': {
    zh: '无钥匙进入 / 启动',
    es: 'Acceso sin Llave / Arranque',
    pt: 'Chave Presencial / Partida',
    en: 'Keyless Entry / Start',
  },
  灯光配置: { zh: '灯光配置', es: 'Iluminación Exterior', pt: 'Iluminação Externa', en: 'Lighting' },
  外后视镜功能: { zh: '外后视镜功能', es: 'Espejos Laterales', pt: 'Retrovisores Externos', en: 'Side Mirrors' },
  方向盘配置: { zh: '方向盘配置', es: 'Volante', pt: 'Volante', en: 'Steering Wheel' },
  仪表与中控屏幕: { zh: '仪表与中控屏幕', es: 'Cuadro Digital y Pantalla', pt: 'Painel e Central', en: 'Cluster & Screen' },
  车机与手机互联: { zh: '车机与手机互联', es: 'Infoentretenimiento', pt: 'Conectividade', en: 'Infotainment & Sync' },
  '座椅材质与调节/舒适': {
    zh: '座椅材质与调节/舒适',
    es: 'Asientos y Confort',
    pt: 'Bancos e Conforto',
    en: 'Seats & Comfort',
  },
  空调系统: { zh: '空调系统', es: 'Climatización', pt: 'Ar-Condicionado', en: 'Climate Control' },
  音响与特色配置: {
    zh: '音响与特色配置',
    es: 'Audio y Destacados',
    pt: 'Som e Destaques',
    en: 'Audio & Highlights',
  },
};

const VALUE_PHRASES: Array<[string, string, string, string]> = [
  // [zh, es, pt, en] — longer phrases first
  ['不可开启一体式超大全景天窗', 'Techo panorámico fijo de gran tamaño', 'Teto panorâmico fixo amplo', 'Fixed oversized panoramic glass roof'],
  ['可开启全景天窗', 'Techo panorámico practicable', 'Teto panorâmico retrátil', 'Openable panoramic sunroof'],
  ['分段式可开启全景天窗', 'Techo panorámico practicable', 'Teto panorâmico retrátil', 'Segmented openable panoramic sunroof'],
  ['全景天窗', 'Techo panorámico', 'Teto solar panorâmico', 'Panoramic sunroof'],
  ['无天窗', 'Sin techo solar', 'Sem teto solar', 'No sunroof'],
  ['电动天窗', 'Techo solar eléctrico', 'Teto solar elétrico', 'Power sunroof'],
  ['手动尾门 + 车顶行李架', 'Portón manual + barras de techo', 'Porta-malas manual + rack de teto', 'Manual liftgate + roof rails'],
  ['电动后备厢（带记忆）', 'Portón eléctrico con memoria', 'Porta-malas elétrico com memória', 'Power liftgate with memory'],
  ['感应式电动尾门（带记忆）', 'Portón eléctrico manos libres con memoria', 'Porta-malas elétrico com sensor e memória', 'Hands-free power liftgate with memory'],
  ['感应式电动尾门', 'Portón eléctrico manos libres', 'Porta-malas elétrico com sensor', 'Hands-free power liftgate'],
  ['电动尾门', 'Portón trasero eléctrico', 'Porta-malas elétrico', 'Power liftgate'],
  ['电动后备厢', 'Portón trasero eléctrico', 'Porta-malas elétrico', 'Power tailgate'],
  ['手动尾门', 'Portón trasero manual', 'Porta-malas manual', 'Manual liftgate'],
  ['车顶行李架', 'barras de techo', 'rack de teto', 'roof rails'],
  ['前麦弗逊式独立 / 后多连杆式独立', 'MacPherson del. / Multibrazo ind. tras.', 'MacPherson diant. / Multi-link ind. tras.', 'MacPherson front / Multi-link ind. rear'],
  ['前麦弗逊式独立 / 后双叉臂式独立', 'MacPherson del. / Doble horquilla ind. tras.', 'MacPherson diant. / Double-wishbone tras.', 'MacPherson front / Double-wishbone rear'],
  ['前麦弗逊式独立 / 后扭力梁式非独立', 'MacPherson del. / Barra de torsión tras.', 'MacPherson diant. / Eixo de torção tras.', 'MacPherson front / Torsion beam rear'],
  ['前双叉臂式独立 / 后多连杆式独立', 'Doble horquilla del. / Multibrazo tras.', 'Double-wishbone diant. / Multi-link tras.', 'Double-wishbone front / Multi-link rear'],
  ['前通风盘 / 后通风盘', 'Discos ventilados del. y tras.', 'Discos ventilados diant. e tras.', 'Ventilated discs front & rear'],
  ['前通风盘 / 后实心盘', 'Discos ventilados del. / sólidos tras.', 'Discos ventilados diant. / sólidos tras.', 'Ventilated front / solid rear discs'],
  ['前通风盘 / 后盘式', 'Discos ventilados del. / discos tras.', 'Discos ventilados diant. / discos tras.', 'Ventilated front / disc rear'],
  ['电子驻车 + AutoHold + 陡坡缓降', 'EPB + AutoHold + control de descenso', 'EPB + AutoHold + assistente de descida', 'EPB + AutoHold + hill-descent control'],
  ['电子驻车 + AutoHold', 'EPB + AutoHold', 'EPB + AutoHold', 'EPB + AutoHold'],
  ['电子驻车', 'Freno de mano electrónico (EPB)', 'Freio eletrônico (EPB)', 'Electronic parking brake (EPB)'],
  ['零排放纯电', 'Cero emisiones (BEV)', 'Zero emissão (BEV)', 'Zero-emission BEV'],
  ['国 VI B', 'China VI-B (≈ Euro 6)', 'China VI-B (≈ Euro 6)', 'China VI-B (≈ Euro 6)'],
  ['国 VI', 'China VI', 'China VI', 'China VI'],
  ['纯电动（BEV）', 'Eléctrico (BEV)', 'Elétrico (BEV)', 'Battery Electric (BEV)'],
  ['插电式混合动力（PHEV）', 'Híbrido enchufable (PHEV)', 'Híbrido plug-in (PHEV)', 'Plug-in Hybrid (PHEV)'],
  ['油电混合动力（HEV）', 'Híbrido autorrecargable (HEV)', 'Híbrido pleno (HEV)', 'Full Hybrid (HEV)'],
  ['增程式（REEV）', 'Eléctrico de rango extendido (REEV)', 'Elétrico extensor (REEV)', 'Range-Extended EV (REEV)'],
  ['汽油（ICE）', 'Gasolina (ICE)', 'Gasolina (ICE)', 'Gasoline (ICE)'],
  ['前置前驱（2WD）', 'Tracción delantera (FWD)', 'Tração dianteira (FWD)', 'Front-Wheel Drive (FWD)'],
  ['前置前驱', 'Tracción delantera (FWD)', 'Tração dianteira (FWD)', 'Front-Wheel Drive (FWD)'],
  ['前置适时四驱', 'Tracción integral bajo demanda (AWD)', 'Tração integral sob demanda (AWD)', 'On-demand AWD'],
  ['xDrive 智能适时四驱', 'BMW xDrive AWD inteligente', 'BMW xDrive AWD inteligente', 'BMW xDrive intelligent AWD'],
  ['全时四驱', 'Tracción integral permanente (4WD)', 'Tração 4WD permanente', 'Full-time 4WD'],
  ['E-FOUR 电子四驱', 'AWD electrónica E-FOUR', 'AWD eletrônica E-FOUR', 'E-FOUR electronic AWD'],
  ['电动车单速变速箱', 'Reductora EV de 1 velocidad', 'Transmissão EV de marcha única', 'Single-speed EV reduction drive'],
  ['E-CVT 电子无级变速箱', 'e-CVT electrónica', 'e-CVT eletrônica', 'e-CVT electronic transmission'],
  ['模拟 10 挡 CVT 变速箱', 'CVT (10 marchas simuladas)', 'CVT (10 marchas simuladas)', '10-speed simulated CVT'],
  ['模拟 9 挡 CVT 变速箱', 'CVT (9 marchas simuladas)', 'CVT (9 marchas simuladas)', '9-speed simulated CVT'],
  ['模拟 7 挡 CVT 变速箱', 'CVT (7 marchas simuladas)', 'CVT (7 marchas simuladas)', '7-speed simulated CVT'],
  ['模拟 6 挡 CVT 变速箱', 'CVT (6 marchas simuladas)', 'CVT (6 marchas simuladas)', '6-speed simulated CVT'],
  ['7 挡湿式双离合变速箱（7DCT）', 'Doble embrague húmedo 7 vel. (7DCT)', 'Dupla embreagem banhada 7 vel. (7DCT)', '7-speed wet DCT'],
  ['8 挡湿式双离合变速箱（8DCT）', 'Doble embrague húmedo 8 vel. (8DCT)', 'Dupla embreagem banhada 8 vel. (8DCT)', '8-speed wet DCT'],
  ['8AT 手自一体变速箱', 'Automática de 8 vel. (8AT)', 'Automática de 8 marchas (8AT)', '8-speed automatic (8AT)'],
  ['3 挡 DHT', 'DHT híbrida de 3 velocidades', 'DHT híbrida de 3 marchas', '3-speed DHT'],
  ['铝合金轮毂', 'rines de aluminio', 'rodas de liga leve', 'alloy wheels'],
  ['遥控钥匙（传统机械点火）', 'Llave remota (arranque tradicional)', 'Chave canivete (ignição mecânica)', 'Remote key (mechanical ignition)'],
  ['前排无钥匙进入 + 一键启动', 'Acceso sin llave delantero + botón', 'Chave presencial dianteira + botão', 'Front keyless entry + push start'],
  ['无钥匙进入 + 一键启动', 'Acceso sin llave + botón', 'Chave presencial + botão', 'Keyless entry + push start'],
  ['无钥匙进入', 'acceso sin llave', 'chave presencial', 'keyless entry'],
  ['一键启动', 'encendido por botón', 'partida por botão', 'push-button start'],
  ['远程启动/控温', 'arranque y climatización remota', 'partida e A/C remoto', 'remote start & climate'],
  ['数字钥匙', 'llave digital', 'chave digital', 'digital key'],
  ['手机钥匙', 'llave en smartphone', 'chave no celular', 'smartphone key'],
  ['自适应 LED 远近光大灯', 'Faros LED adaptativos', 'Faróis LED adaptativos', 'Adaptive LED headlights'],
  ['矩阵式 LED 远近光大灯', 'Faros Matrix LED', 'Faróis Matrix LED', 'Matrix LED headlights'],
  ['LED 远近光大灯', 'Faros LED (bajas/altas)', 'Faróis LED (baixo/alto)', 'LED low/high-beam headlights'],
  ['LED 日行灯', 'DRL LED', 'DRL LED', 'LED DRL'],
  ['自动头灯', 'encendido automático', 'acendimento automático', 'auto headlights'],
  ['自适应远近光', 'luces altas automáticas', 'farol alto automático', 'auto high-beam'],
  ['大灯延时关闭', 'función Follow-Me-Home', 'temporizador Follow-Me-Home', 'delayed-off headlights'],
  ['电动调节、电动折叠、后视镜加热', 'Eléctricos, abatibles y calefactables', 'Elétricos, rebatíveis e aquecidos', 'Power, power-fold & heated'],
  ['电动调节、折叠、加热、记忆、倒车自动下翻、自动防眩目', 'Eléctricos, abatibles, calefactables, memoria, descenso en reversa y antideslumbrante', 'Elétricos, rebatíveis, aquecidos, memória, tilt-down e antiofuscante', 'Power, folding, heated, memory, tilt-down & auto-dimming'],
  ['双区自动恒温空调', 'Climatizador automático bizona', 'Ar digital dual-zone', 'Dual-zone auto climate'],
  ['三区自动恒温空调', 'Climatizador automático trizona', 'Ar digital tri-zone', 'Tri-zone auto climate'],
  ['四区自动恒温空调', 'Climatizador automático 4 zonas', 'Ar digital 4 zonas', '4-zone auto climate'],
  ['自动恒温空调', 'Climatizador automático', 'Ar-condicionado automático', 'Auto climate control'],
  ['宽温域高效热泵空调', 'bomba de calor de alta eficiencia', 'bomba de calor de alta eficiência', 'high-efficiency heat-pump A/C'],
  ['手动空调', 'A/C manual', 'A/C manual', 'Manual A/C'],
  ['后排独立空调出风口', 'salidas A/C traseras ind.', 'saídas A/C traseiras ind.', 'independent rear A/C vents'],
  ['后排出风口', 'salidas A/C traseras', 'saídas A/C traseiras', 'rear A/C vents'],
  ['PM2.5 过滤', 'filtro PM2.5', 'filtro PM2.5', 'PM2.5 cabin filter'],
  ['360° 全景影像 + 透明底盘', 'Cámara 360° + chasis transparente', 'Câmera 360° + chassi transparente', '360° camera + transparent chassis'],
  ['360° 全景影像', 'Cámara 360°', 'Câmera 360°', '360° surround-view camera'],
  ['倒车影像', 'Cámara de reversa', 'Câmera de ré', 'Rearview camera'],
  ['循迹倒车辅助', 'asistente de reversa guiada', 'assistente de ré guiada', 'reversing assistant'],
  ['自动泊车入位', 'estacionamiento automático', 'estacionamento automático', 'automated parking'],
  ['前 / 后驻车雷达', 'Sensores del. y tras.', 'Sensores diant. e tras.', 'Front & rear parking sensors'],
  ['前/后驻车雷达', 'Sensores del. y tras.', 'Sensores diant. e tras.', 'Front & rear parking sensors'],
  ['后 4 驻车雷达', '4 sensores traseros', '4 sensores traseiros', '4 rear parking sensors'],
  ['后驻车雷达', 'Sensores traseros', 'Sensores traseiros', 'Rear parking sensors'],
  ['全速自适应巡航', 'ACC rango completo', 'ACC full-speed', 'Full-speed ACC'],
  ['定速巡航', 'Control crucero', 'Piloto automático', 'Cruise control'],
  ['主副驾正面气囊 + 前排侧气囊', 'frontales + laterales del.', 'frontais + laterais diant.', 'front + front-side'],
  ['前排中央安全气囊', 'airbag central delantero', 'airbag central dianteiro', 'front center airbag'],
  ['膝部气囊', 'rodilla', 'joelho', 'knee airbag'],
  ['侧气帘', 'cortinas laterales', 'cortinas laterais', 'side curtains'],
  ['气囊', 'airbags', 'airbags', 'airbags'],
  ['胎压显示', 'TPMS digital', 'TPMS digital', 'digital TPMS'],
  ['胎压监测', 'TPMS', 'TPMS', 'TPMS'],
  ['主动刹车', 'frenado autónomo (AEB)', 'frenagem autônoma (AEB)', 'AEB'],
  ['车道偏离预警', 'alerta salida de carril', 'alerta de faixa', 'LDW'],
  ['车道保持', 'mantenimiento de carril', 'permanência em faixa', 'LKA'],
  ['前方碰撞预警', 'alerta colisión frontal', 'alerta colisão frontal', 'FCW'],
  ['疲劳提示', 'detector de fatiga', 'detector de fadiga', 'fatigue alert'],
  ['上坡辅助', 'asistente en pendiente', 'assistente de rampa', 'hill-start assist'],
  ['低速行车警告', 'aviso acústico peatonal', 'alerta sonoro baixa vel.', 'AVAS pedestrian alert'],
  ['多功能方向盘', 'volante multifunción', 'volante multifuncional', 'multifunction steering wheel'],
  ['真皮', 'cuero', 'couro', 'leather'],
  ['皮质', 'cuero sintético', 'couro sintético', 'leatherette'],
  ['仿皮', 'cuero sintético', 'couro sintético', 'leatherette'],
  ['织物座椅', 'asientos de tela', 'bancos em tecido', 'cloth seats'],
  ['主副驾电动调节', 'delanteros eléctricos', 'dianteiros elétricos', 'power front seats'],
  ['主副驾手动调节', 'delanteros manuales', 'dianteiros manuais', 'manual front seats'],
  ['主驾记忆', 'memoria conductor', 'memória motorista', 'driver memory'],
  ['后排靠背角度调节', 'respaldo trasero reclinable', 'encosto traseiro reclinável', 'reclining rear backrest'],
  ['比例放倒', 'abatible dividido', 'rebatível bipartido', 'split-folding'],
  ['带换挡拨片', 'con levas de cambio', 'com paddle shifts', 'with paddle shifters'],
  ['上下+前后调节', 'ajuste altura y profundidad', 'ajuste altura e profundidade', 'tilt & telescopic'],
  ['四向调节', 'ajuste 4 vías', 'ajuste 4 vias', '4-way adjustable'],
  ['一体式悬浮曲面屏', 'pantalla curva flotante integrada', 'tela curva flutuante integrada', 'integrated curved floating display'],
  ['自适应旋转悬浮 Pad', 'pantalla giratoria adaptativa', 'tela giratória adaptativa', 'adaptive rotating display'],
  ['全液晶仪表', 'cuadro digital', 'painel digital', 'digital cluster'],
  ['液晶组合仪表', 'cuadro digital', 'painel digital', 'digital cluster'],
  ['液晶仪表', 'cuadro digital', 'painel digital', 'digital cluster'],
  ['中控触控屏', 'pantalla táctil central', 'tela central sensível ao toque', 'center touchscreen'],
  ['中控屏', 'pantalla central', 'central multimídia', 'center screen'],
  ['手机无线充电', 'carga inalámbrica', 'carregador por indução', 'wireless charger'],
  ['哈曼卡顿高端音响', 'Audio Harman Kardon', 'Som Harman Kardon', 'Harman Kardon audio'],
  ['扬声器', 'altavoces', 'alto-falantes', 'speakers'],
  ['蓝牙', 'Bluetooth', 'Bluetooth', 'Bluetooth'],
  ['手机互联', 'conectividad móvil', 'espelhamento móvil', 'smartphone sync'],
  ['在线导航', 'navegación en línea', 'navegação online', 'online navigation'],
  ['油箱', 'Tanque', 'Tanque', 'Fuel tank'],
  ['行李厢', 'Maletero', 'Porta-malas', 'Cargo'],
  ['纯电续航', 'autonomía EV', 'autonomia EV', 'EV range'],
  ['百公里电耗', 'consumo EV', 'consumo EV', 'EV consumption'],
  ['综合油耗', 'consumo comb.', 'consumo comb.', 'combined consumption'],
  ['入门款', 'versión base', 'versão de entrada', 'base trim'],
  ['入门都市版', 'versión base urbana', 'versão urbana de entrada', 'base urban trim'],
  ['M运动套装', 'M Sport', 'M Sport', 'M Sport'],
  ['运动套装', 'Paquete deportivo', 'Pacote esportivo', 'Sport Package'],
  ['运动外观套件', 'kit estético deportivo', 'kit visual esportivo', 'sport exterior kit'],
  ['黑色高光行李架', 'barras de techo negro brillante', 'rack preto brilhante', 'gloss-black roof rails'],
  ['高刚性车身', 'carrocería de alta rigidez', 'carroceria de alta rigidez', 'high-rigidity body'],
  ['承载式', 'monocasco', 'monobloco', 'unibody'],
  ['自然吸气', 'atmosférico', 'aspirado', 'naturally aspirated'],
  ['涡轮增压', 'turboalimentado', 'turbo', 'turbocharged'],
  ['无级变速箱', 'CVT', 'CVT', 'CVT'],
  ['前置永磁同步电机', 'motor eléctrico delantero síncrono', 'motor elétrico diant. síncrono', 'front PMSM electric motor'],
  ['八合一电动力总成', 'tren motriz eléctrico 8-en-1', 'trem de força elétrico 8-em-1', '8-in-1 electric powertrain'],
  ['弗迪磷酸铁锂刀片电池', 'batería LFP Blade (FinDreams)', 'bateria LFP Blade (FinDreams)', 'FinDreams LFP Blade battery'],
  ['磷酸铁锂刀片电池', 'batería LFP Blade', 'bateria LFP Blade', 'LFP Blade battery'],
  ['比亚迪刀片电池安全口碑', 'batería Blade de alta seguridad', 'bateria Blade de alta segurança', 'proven BYD Blade battery safety'],
  ['刀片电池', 'batería Blade', 'bateria Blade', 'Blade battery'],
  ['直流快充', 'carga rápida DC', 'recarga rápida DC', 'DC fast charge'],
  ['交流慢充', 'carga AC', 'recarga AC', 'AC charge'],
  ['移动电站外放电', 'carga bidirecional V2L', 'recarga reversa V2L', 'V2L external power output'],
  ['外放电', 'salida V2L', 'função V2L', 'V2L output'],
  ['宽温域热泵显著降低冬季续航折损', 'bomba de calor eficiente en clima frío', 'bomba de calor eficiente no frio', 'heat pump preserves cold-weather range'],
  ['宽温域热泵', 'bomba de calor', 'bomba de calor', 'heat pump'],
  ['e平台 3.0', 'e-Platform 3.0', 'e-Platform 3.0', 'e-Platform 3.0'],
  ['E型多连杆', 'multibrazo tipo E', 'multi-link tipo E', 'E-type multi-link'],
  ['紧凑型纯电 SUV', 'SUV eléctrico compacto', 'SUV elétrico compacto', 'Compact electric SUV'],
  ['紧凑型豪华 SUV', 'SUV compacto de lujo', 'SUV compacto de luxo', 'Compact luxury SUV'],
  ['中型豪华 SUV', 'SUV mediano de lujo', 'SUV médio de luxo', 'Mid-size luxury SUV'],
  ['紧凑型 SUV', 'SUV compacto', 'SUV compacto', 'Compact SUV'],
  ['中型 SUV', 'SUV mediano', 'SUV médio', 'Mid-size SUV'],
  ['大型 SUV', 'SUV grande', 'SUV grande', 'Full-size SUV'],
  ['小型 SUV', 'SUV subcompacto', 'SUV compacto de entrada', 'Subcompact SUV'],
  ['紧凑型车', 'Sedán compacto', 'Sedã compacto', 'Compact sedan'],
  ['中型车', 'Sedán mediano', 'Sedã médio', 'Mid-size sedan'],
  ['海外名', 'nombre global', 'nome global', 'global name'],
  ['长轴距', 'batalla larga', 'entre-eixos longo', 'long wheelbase'],
  ['一汽丰田', 'FAW-Toyota', 'FAW-Toyota', 'FAW-Toyota'],
  ['广汽丰田', 'GAC-Toyota', 'GAC-Toyota', 'GAC-Toyota'],
  ['东风日产', 'Dongfeng-Nissan', 'Dongfeng-Nissan', 'Dongfeng-Nissan'],
  ['悦达起亚', 'Yueda-Kia', 'Yueda-Kia', 'Yueda-Kia'],
  ['北京现代', 'Beijing-Hyundai', 'Beijing-Hyundai', 'Beijing-Hyundai'],
  ['华晨宝马', 'BMW Brilliance', 'BMW Brilliance', 'BMW Brilliance'],
  ['比亚迪（王朝网）', 'BYD (Dynasty)', 'BYD (Dynasty)', 'BYD (Dynasty)'],
  ['比亚迪（海洋网）', 'BYD (Ocean)', 'BYD (Ocean)', 'BYD (Ocean)'],
  ['比亚迪', 'BYD', 'BYD', 'BYD'],
  ['奇瑞汽车', 'Chery Auto', 'Chery Auto', 'Chery Auto'],
  ['奇瑞', 'Chery', 'Chery', 'Chery'],
  ['前排侧气囊', 'laterales delanteros', 'laterais dianteiros', 'front side'],
  ['前后排侧气帘', 'cortinas del./tras.', 'cortinas diant./tras.', 'front/rear curtain'],
  ['主驾膝部气囊', 'rodilla conductor', 'joelho motorista', 'driver knee'],
  ['主副驾', 'frontales (conductor/pasajero)', 'dianteiros (mot./passag.)', 'front (driver/pass.)'],
  ['直接式胎压显示', 'TPMS directo', 'TPMS direto', 'direct TPMS'],
  ['胎压报警', 'alerta TPMS', 'alerta TPMS', 'TPMS warning'],
  ['全速域自适应巡航', 'ACC rango completo', 'ACC full-speed', 'full-speed ACC'],
  ['车道循迹辅助', 'centrado de carril (LTA)', 'assistente de faixa (LTA)', 'lane tracing assist (LTA)'],
  ['智行安全', 'Safety Sense', 'Safety Sense', 'Safety Sense'],
  ['未标配驻车雷达', 'sin sensores de serie', 'sem sensores de série', 'parking sensors not standard'],
  ['支持后期加装', 'admite instalación posterior', 'permite instalação posterior', 'retrofittable'],
  ['支持选装', 'opcional', 'opcional', 'optional'],
  ['高阶 Pro 可选装', 'Pro avanzado opcional', 'Pro avançado opcional', 'Pro suite optional'],
  ['标配自动驾驶辅助', 'asistencia de serie', 'assistência de série', 'standard driver assist'],
  ['基础定速巡航', 'control crucero básico', 'piloto automático básico', 'basic cruise control'],
  ['领先型为入门款', 'versión base', 'versão de entrada', 'base trim'],
  ['需超越型及以上', 'disponible en versiones superiores', 'em versões superiores', 'on higher trims'],
  ['一体式运动座椅', 'asientos deportivos integrales', 'bancos esportivos integrais', 'integrated sport seats'],
  ['高级合成皮运动座椅', 'asientos deportivos cuero sintético', 'bancos esportivos couro sintético', 'synthetic-leather sport seats'],
  ['运动型真皮多功能方向盘', 'volante deportivo de cuero multifunción', 'volante esportivo em couro multifuncional', 'sport leather multifunction wheel'],
  ['塑料多功能方向盘', 'volante multifunción de poliuretano', 'volante multifuncional em PU', 'urethane multifunction wheel'],
  ['主驾手动 6 向 / 副驾手动 4 向', 'conductor manual 6 vías / pasajero 4 vías', 'mot. manual 6 vias / passag. 4 vias', '6-way manual driver / 4-way pass.'],
  ['主驾手动', 'conductor manual', 'mot. manual', 'manual driver'],
  ['副驾手动', 'pasajero manual', 'passag. manual', 'manual pass.'],
  ['主驾电动', 'conductor eléctrico', 'mot. elétrico', 'power driver'],
  ['副驾电动', 'pasajero eléctrico', 'passag. elétrico', 'power pass.'],
  ['后排靠背调节', 'respaldo trasero reclinable', 'encosto traseiro reclinável', 'reclining rear seatback'],
  ['后排支持', 'trasero ', 'traseiro ', 'rear '],
  ['越级后排', 'amplio espacio trasero', 'amplo espaço traseiro', 'spacious rear cabin'],
  ['后排', 'trasero', 'traseiro', 'rear'],
  ['智能网联系统', 'sistema conectado', 'sistema conectado', 'connected system'],
  ['智能车机', 'sistema inteligente', 'sistema inteligente', 'smart cockpit'],
  ['全场景连续语音对话', 'control por voz continuo', 'comando de voz contínuo', 'continuous voice control'],
  ['智能个人助理', 'asistente personal', 'assistente pessoal', 'personal assistant'],
  ['车联网', 'conectividad 4G', 'internet embarcada', 'connected services'],
  ['无线 CarPlay', 'CarPlay inalámbrico', 'CarPlay sem fio', 'wireless CarPlay'],
  ['汽油', 'gasolina', 'gasolina', 'gasoline'],
  ['柴油', 'diésel', 'diesel', 'diesel'],
  ['分钟', ' min', ' min', ' min'],
  ['约', '~', '~', '~'],
];

export function translateSpecCategory(cat: string, lang: Language): string {
  const key = cat.trim();
  return CATEGORY_MAP[key]?.[lang] ?? key;
}

export function translateSpecLabel(label: string, lang: Language): string {
  const key = label.trim();
  return LABEL_MAP[key]?.[lang] ?? key;
}

export function translateSpecValue(value: string, lang: Language): string {
  const raw = value.trim();
  if (!raw || lang === 'zh') return raw;

  const langIdx = lang === 'es' ? 1 : lang === 'pt' ? 2 : 3;
  let out = raw;

  // Convert Chinese 11.98 万元 cleanly to ¥119,800 RMB
  out = out.replace(/(\d+(?:\.\d+)?)\s*万元/g, (_, numStr) => {
    const num = Math.round(parseFloat(numStr) * 10000);
    return `¥${num.toLocaleString()} RMB`;
  });

  // Convert e.g. 5门5座 cleanly
  out = out.replace(
    /(\d+)\s*门\s*(\d+)\s*座/g,
    (_, doors, seats) =>
      lang === 'es'
        ? `${doors} puertas / ${seats} plazas`
        : lang === 'pt'
          ? `${doors} portas / ${seats} lugares`
          : `${doors}-door / ${seats}-seat`
  );

  // Convert e.g. 19 英寸 -> 19"
  out = out.replace(/(\d+)\s*英寸/g, '$1"');

  // Convert e.g. 模拟 10 挡 -> 10-speed simulated
  out = out.replace(/模拟\s*(\d+)\s*挡/g, (_, n) =>
    lang === 'es'
      ? `${n} vel. simuladas`
      : lang === 'pt'
        ? `${n} marchas simuladas`
        : `${n}-speed simulated`
  );

  // Convert e.g. L2 级 -> L2
  out = out.replace(/\b(L[1-4])\s*级\b/g, '$1');

  // Convert e.g. 2023款 -> 2023
  out = out.replace(/(\d{4})款/g, '$1');

  // Convert e.g. 0–100km/h 加速 7.7s -> 0–100 km/h: 7.7s
  out = out.replace(/0–100\s*km\/h\s*加速\s*/g, '0–100 km/h: ');

  // Convert standalone leading 无 safely (without corrupting 无钥匙 / 无线 / 无级 / 无框)
  out = out.replace(/^无(?=\s|$|\(|（|，|,|；|;)/, () =>
    lang === 'es' ? 'No' : lang === 'pt' ? 'Não' : 'None'
  );

  // Convert 共 X (e.g., 共 6 扬声器) safely
  out = out.replace(/共\s*(\d+)/g, 'total $1');

  for (const row of VALUE_PHRASES) {
    const zh = row[0];
    if (out.includes(zh)) {
      out = out.split(zh).join(row[langIdx]);
    }
  }

  out = out
    .replace(/，/g, ', ')
    .replace(/、/g, ', ')
    .replace(/。/g, '')
    .replace(/（/g, ' (')
    .replace(/）/g, ') ')
    .replace(/：/g, ': ')
    .replace(/；/g, '; ')
    .replace(/\s+\)/g, ')')
    .replace(/\(\s+/g, '(')
    .replace(/\s+,/g, ',')
    .replace(/[ \t]+/g, ' ')
    .trim();

  return out;
}
