export interface LocalizedKeyFeatures {
  summary: string;
  comfort: string[];
  performance: string[];
  safetyTech: string[];
}

export type ModelFeaturesLocaleMap = Record<string, {
  es: LocalizedKeyFeatures;
  pt: LocalizedKeyFeatures;
  en: LocalizedKeyFeatures;
}>;

export const FEATURES_JP_KR: ModelFeaturesLocaleMap = {
  '2027TOYOTA01': {
    es: {
      summary:
        'SUV compacto de gasolina basado en la plataforma TNGA-K con motor 2.0L y transmisión CVT (consumo WLTC aprox. 6,0 L/100 km). Incorpora de serie Toyota Safety Sense Nivel L2, bajo costo de mantenimiento y excelente valor de reventa.',
      comfort: [
        'Dimensiones: 4.600 × 1.855 × 1.680 mm; distancia entre ejes: 2.690 mm; configuración práctica de 5 plazas.',
        'Salidas de aire acondicionado traseras independientes para una climatización más eficiente en la segunda fila.',
        'Asientos en tela de alta resistencia con respaldo trasero abatible en proporción para ampliar el área de carga.',
        'Rines de 18 pulgadas y volante multifunción de diseño sencillo y fácil mantenimiento.',
      ],
      performance: [
        'Motor 2.0L atmosférico (M20D-FKS): 126 kW (171 CV) y 206 N·m de torque.',
        'Transmisión CVT con 10 marchas simuladas y tracción delantera (FWD).',
        'Consumo combinado WLTC aproximado de 6,0 L/100 km con destacada eficiencia de combustible.',
      ],
      safetyTech: [
        'Toyota Safety Sense (Nivel L2): control crucero adaptativo (ACC) de rango completo, frenado autónomo de emergencia (PCS) y asistente de mantenimiento/centrado de carril (LDA/LTA).',
        'Múltiples bolsas de aire y estructura de carrocería TNGA de alta rigidez.',
        'Faros delanteros LED (bajas y altas) y pantalla central multimedia táctil.',
      ],
    },
    pt: {
      summary:
        'SUV compacto a gasolina construído sobre a plataforma TNGA-K, equipado com motor 2.0L e câmbio CVT (consumo WLTC aprox. 6,0 L/100 km). Traz Toyota Safety Sense Nível L2 de série, manutenção econômica e ótima liquidez de revenda.',
      comfort: [
        'Dimensões: 4.600 × 1.855 × 1.680 mm; entre-eixos: 2.690 mm; configuração prática para 5 ocupantes.',
        'Saídas de ar-condicionado traseiras independentes para melhor conforto térmico dos passageiros de trás.',
        'Bancos em tecido resistente com encosto traseiro bipartido e rebatível para ampliar o porta-malas.',
        'Rodas de 18 polegadas e volante multifuncional com construção simples e durável.',
      ],
      performance: [
        'Motor 2.0L aspirado (M20D-FKS): 126 kW (171 cv) e 206 N·m de torque.',
        'Câmbio CVT com simulação de 10 marchas e tração dianteira (FWD).',
        'Consumo combinado WLTC aproximado de 6,0 L/100 km, com excelente eficiência energética.',
      ],
      safetyTech: [
        'Toyota Safety Sense (Nível L2): piloto automático adaptativo (ACC) full-speed, frenagem autônoma (PCS) e permanência em faixa (LDA/LTA).',
        'Múltiplos airbags combinados com carroceria TNGA de alta rigidez estrutural.',
        'Faróis dianteiros em LED (alto e baixo) e central multimídia sensível ao toque.',
      ],
    },
    en: {
      summary:
        'TNGA-K compact gasoline SUV with a 2.0L engine and CVT (~6.0 L/100 km WLTC). Standard Toyota Safety Sense Level 2 ADAS, low maintenance cost, and strong resale value.',
      comfort: [
        'Dimensions: 4,600 × 1,855 × 1,680 mm / wheelbase 2,690 mm, practical 5-seat layout.',
        'Independent rear A/C vents for faster second-row climate control.',
        'Durable cloth seats with split-folding rear backrests to expand cargo capacity.',
        '18-inch alloy wheels and multifunction steering wheel designed for straightforward upkeep.',
      ],
      performance: [
        '2.0L naturally aspirated engine (M20D-FKS): 126 kW (171 hp) / 206 N·m.',
        '10-speed simulated CVT transmission with front-wheel drive (FWD).',
        'WLTC combined fuel consumption ~6.0 L/100 km with proven efficiency.',
      ],
      safetyTech: [
        'Toyota Safety Sense Level 2: full-speed ACC, pre-collision autonomous braking (PCS), and lane keeping/tracing (LDA/LTA).',
        'Multiple airbags paired with high-rigidity TNGA body structure.',
        'LED low/high-beam headlights and central touchscreen infotainment.',
      ],
    },
  },
  '2027TOYOTA02': {
    es: {
      summary:
        'SUV híbrido enchufable (PHEV) insignia con tracción integral y doble motor 2.5L. Entrega 225 kW (306 CV) combinados y 73 km de autonomía eléctrica WLTC, combinando alto desempeño con equipamiento de confort superior.',
      comfort: [
        'Dimensiones: 4.665 × 1.855 × 1.690 mm; distancia entre ejes: 2.690 mm.',
        'Asientos en cuero genuino/sintético con calefacción y ventilación delantera de serie.',
        'Techo panorámico, portón trasero eléctrico y salidas de aire acondicionado independientes atrás.',
        'Función de descarga externa V2L para campamento o suministro eléctrico de emergencia.',
      ],
      performance: [
        'Sistema PHEV 2.5L + doble motor eléctrico (delantero/trasero): 225 kW (306 CV) combinados y 0–100 km/h en torno a 7 segundos.',
        'Tracción integral electrónica E-FOUR y transmisión E-CVT para máxima adherencia en superficies húmedas o resbaladizas.',
        'Batería de iones de litio NMC con autonomía puramente eléctrica WLTC aproximada de 73 km.',
      ],
      safetyTech: [
        'Toyota Safety Sense (Nivel L2): ACC de rango completo, centrado de carril y frenado autónomo de emergencia.',
        'Cámara panorámica de 360° que minimiza puntos ciegos al estacionar o transitar por vías estrechas.',
        'Cuadro de instrumentos digital amplio y pantalla central inteligente con navegación en línea y control por voz.',
      ],
    },
    pt: {
      summary:
        'SUV híbrido plug-in (PHEV) topo de linha com tração integral e dois motores associados ao 2.5L. Entrega 225 kW (306 cv) combinados e 73 km de autonomia elétrica WLTC, aliando força e alto nível de conforto.',
      comfort: [
        'Dimensões: 4.665 × 1.855 × 1.690 mm; entre-eixos: 2.690 mm.',
        'Bancos em couro natural/sintético com aquecimento e ventilação dianteiros de série.',
        'Teto solar panorâmico, tampa do porta-malas elétrica e saídas traseiras de A/C independentes.',
        'Função de descarga externa V2L, ideal para acampamento ou alimentação de emergência.',
      ],
      performance: [
        'Conjunto PHEV 2.5L + dois motores elétricos: potência combinada de 225 kW (306 cv) e 0–100 km/h na casa de 7 s.',
        'Tração integral eletrônica E-FOUR e câmbio E-CVT com elevada aderência em piso molhado.',
        'Bateria de íons de lítio NMC com autonomia elétrica WLTC aproximada de 73 km.',
      ],
      safetyTech: [
        'Toyota Safety Sense (Nível L2): ACC full-speed, centralização de faixa e frenagem autônoma de emergência.',
        'Câmera panorâmica 360° para reduzir pontos cegos em manobras e ruas estreitas.',
        'Painel digital amplo e multimídia inteligente com navegação online e comandos de voz.',
      ],
    },
    en: {
      summary:
        'Flagship 2.5L dual-motor AWD plug-in hybrid SUV (PHEV) delivering 225 kW (306 hp) combined and ~73 km WLTC EV range, pairing strong acceleration with upscale comfort features.',
      comfort: [
        'Dimensions: 4,665 × 1,855 × 1,690 mm / wheelbase 2,690 mm.',
        'Leather / leatherette seating with standard front heating and ventilation.',
        'Panoramic sunroof, power liftgate, and independent rear A/C vents.',
        'V2L external power discharge suitable for camping and emergency backup power.',
      ],
      performance: [
        '2.5L + dual-motor PHEV powertrain: 225 kW (306 hp) combined, 0–100 km/h in the 7-second range.',
        'E-FOUR electronic AWD and E-CVT transmission for strong traction on wet surfaces.',
        'NMC lithium-ion battery delivering ~73 km WLTC all-electric driving range.',
      ],
      safetyTech: [
        'Toyota Safety Sense Level 2: full-speed ACC, lane centering, and autonomous emergency braking.',
        '360° surround-view camera system minimizing blind spots in tight spaces.',
        'Large digital instrument cluster with smart navigation and voice-control infotainment.',
      ],
    },
  },
  '2027TOYOTA03': {
    es: {
      summary:
        'SUV mediano-grande de 7 plazas con tecnología híbrida autorrecargable 2.5L (246 CV combinados) y consumo WLTC de 5,3–5,8 L/100 km. Destaca por su amplio espacio interior y reducido gasto en combustible.',
      comfort: [
        'Dimensiones: 4.965 × 1.930 × 1.750 mm; distancia entre ejes: 2.850 mm; distribución de 7 plazas (2+3+2).',
        'Asientos en cuero con ajuste eléctrico para conductor y pasajero delantero, más calefacción delantera.',
        'Climatizador automático independiente de tres zonas y techo panorámico practicable por secciones.',
        'Portón trasero eléctrico manos libres con memoria y barras portaequipaje en el techo.',
      ],
      performance: [
        'Motor 2.5L (139 kW) + motor eléctrico delantero (134 kW / 270 N·m): potencia combinada de 181 kW (246 CV).',
        'Transmisión electrónica E-CVT y configuración de tracción delantera (FWD).',
        'Consumo combinado WLTC de 5,3–5,8 L/100 km con tanque de combustible de 65 L.',
        'Suspensión delantera MacPherson y trasera independiente multibrazo tipo E para una filtración equilibrada.',
      ],
      safetyTech: [
        'Toyota Safety Sense (Nivel L2): ACC de rango completo, mantenimiento de carril y frenado autónomo.',
        'Sensores de estacionamiento delanteros y traseros con cámara de reversa.',
        'Acceso sin llave, encendido por botón y protección integral con múltiples bolsas de aire.',
      ],
    },
    pt: {
      summary:
        'SUV médio-grande de 7 lugares com sistema híbrido pleno 2.5L (246 cv combinados) e consumo WLTC de 5,3–5,8 L/100 km. Foco total em espaço familiar e economia operacional.',
      comfort: [
        'Dimensões: 4.965 × 1.930 × 1.750 mm; entre-eixos: 2.850 mm; configuração 2+3+2 (7 lugares).',
        'Bancos em couro com ajustes elétricos dianteiros e aquecimento nos assentos da frente.',
        'Ar-condicionado automático digital tri-zone e teto solar panorâmico retrátil.',
        'Porta-malas elétrico com abertura por sensor e memória, além de rack de teto.',
      ],
      performance: [
        'Motor 2.5L (139 kW) + motor elétrico dianteiro (134 kW / 270 N·m), totalizando 181 kW (246 cv).',
        'Câmbio eletrônico E-CVT e tração dianteira (FWD).',
        'Consumo combinado WLTC de 5,3–5,8 L/100 km com tanque de 65 litros.',
        'Suspensão dianteira MacPherson e traseira independente multi-link tipo E com ótimo equilíbrio de rodagem.',
      ],
      safetyTech: [
        'Toyota Safety Sense (Nível L2): ACC full-speed, assistente de faixa e frenagem autônoma.',
        'Sensores de estacionamento dianteiros e traseiros aliados à câmera de ré.',
        'Acesso presencial sem chave, partida por botão e múltiplos airbags.',
      ],
    },
    en: {
      summary:
        '7-seat midsize-large SUV with 2.5L full-hybrid powertrain (246 hp combined) achieving 5.3–5.8 L/100 km WLTC, emphasizing family space and low running fuel costs.',
      comfort: [
        'Dimensions: 4,965 × 1,930 × 1,750 mm / wheelbase 2,850 mm, 2+3+2 seven-seat layout.',
        'Leather seats with power-adjustable front seats and front seat heating.',
        'Tri-zone automatic climate control and segmented openable panoramic sunroof.',
        'Hands-free power liftgate with memory plus roof rails.',
      ],
      performance: [
        '2.5L engine (139 kW) + front electric motor (134 kW / 270 N·m), combined 181 kW (246 hp).',
        'E-CVT electronic continuously variable transmission, front-wheel drive (FWD).',
        'WLTC combined consumption 5.3–5.8 L/100 km with a 65 L fuel tank.',
        'MacPherson front / E-type multi-link independent rear suspension tuned for balanced ride damping.',
      ],
      safetyTech: [
        'Toyota Safety Sense Level 2: full-speed ACC, lane keeping, and autonomous braking.',
        'All-around front and rear parking sensors with rearview camera.',
        'Keyless entry, push-button start, and comprehensive multi-airbag protection.',
      ],
    },
  },
  '2027TOYOTA04': {
    es: {
      summary:
        'Versión insignia 2024 de gasolina 380T con tracción integral y 7 plazas. Equipa motor 2.0T (248 CV / 380 N·m), caja automática de 8 velocidades (8AT) y tracción AWD bajo demanda para excelente respuesta en carretera y caminos exigentes.',
      comfort: [
        'Dimensiones: 4.965 × 1.930 × 1.750 mm; distancia entre ejes: 2.850 mm; configuración de 7 plazas (2+3+2).',
        'Asientos en cuero con regulación eléctrica delantera y calefacción en la primera fila.',
        'Techo panorámico practicable y climatizador automático independiente de tres zonas.',
        'Portón trasero eléctrico manos libres con memoria; peso en orden de marcha aproximado de 2.040 kg.',
      ],
      performance: [
        'Motor 2.0T turbo (S20A): 182 kW (248 CV) y 380 N·m de torque (requiere gasolina de 95 octanos).',
        'Transmisión automática de 8 velocidades (8AT) con modo manual y tracción integral AWD bajo demanda.',
        'Consumo combinado WLTC de 8,74 L/100 km con capacidad de tanque de 68 L.',
      ],
      safetyTech: [
        'Toyota Safety Sense (Nivel L2): control crucero adaptativo, frenado autónomo y mantenimiento de carril.',
        'Sistema multimedia actualizado 2024 compatible con Apple CarPlay, HiCar, CarLife y control por voz.',
        'Sensores de estacionamiento perimetrales, cámara de reversa y acceso/encendido sin llave.',
      ],
    },
    pt: {
      summary:
        'Versão topo 2024 a gasolina 380T com tração integral e 7 lugares. Traz motor 2.0T (248 cv / 380 N·m), câmbio automático de 8 marchas (8AT) e tração AWD sob demanda para ótimo desempenho em estrada e pisos variados.',
      comfort: [
        'Dimensões: 4.965 × 1.930 × 1.750 mm; entre-eixos: 2.850 mm; 7 lugares (2+3+2).',
        'Bancos em couro com ajustes elétricos dianteiros e aquecimento nos assentos da frente.',
        'Teto solar panorâmico retrátil e ar-condicionado automático digital de três zonas.',
        'Porta-malas elétrico com sensor e memória; peso em ordem de marcha de aprox. 2.040 kg.',
      ],
      performance: [
        'Motor 2.0T turbo (S20A): 182 kW (248 cv) e 380 N·m de torque (gasolina de alta octanagem / 95#).',
        'Câmbio automático de 8 marchas (8AT) com modo manual e tração integral AWD sob demanda.',
        'Consumo combinado WLTC de 8,74 L/100 km com tanque de 68 litros.',
      ],
      safetyTech: [
        'Toyota Safety Sense (Nível L2): ACC full-speed, frenagem autônoma e manutenção em faixa.',
        'Central multimídia 2024 atualizada com Apple CarPlay, HiCar, CarLife e comandos por voz.',
        'Sensores de estacionamento ao redor do veículo, câmera de ré e acesso/partida sem chave.',
      ],
    },
    en: {
      summary:
        '2024 flagship 380T AWD 7-seat gasoline SUV featuring a 2.0T (248 hp / 380 N·m), 8-speed automatic transmission, and on-demand AWD for strong highway pace and all-road capability.',
      comfort: [
        'Dimensions: 4,965 × 1,930 × 1,750 mm / wheelbase 2,850 mm, 2+3+2 seven-seat layout.',
        'Leather seats with power front adjustment and heated front seats.',
        'Openable panoramic sunroof and tri-zone automatic climate control.',
        'Hands-free power liftgate with memory; curb weight ~2,040 kg.',
      ],
      performance: [
        '2.0T turbo engine (S20A): 182 kW (248 hp) / 380 N·m (95-octane gasoline recommended).',
        '8-speed automatic transmission (8AT) paired with on-demand AWD.',
        'WLTC combined fuel consumption 8.74 L/100 km with a 68 L fuel tank.',
      ],
      safetyTech: [
        'Toyota Safety Sense Level 2: full-speed ACC, autonomous braking, and lane keeping.',
        'Updated 2024 infotainment supporting Apple CarPlay, HiCar, CarLife, and voice control.',
        'All-around parking sensors, rearview camera, and keyless entry / push start.',
      ],
    },
  },
  '2027TOYOTA05': {
    es: {
      summary:
        'SUV compacto de entrada en plataforma TNGA-C con motor 2.0L y caja CVT (consumo WLTC aprox. 6,15 L/100 km). Incluye de serie 7 bolsas de aire y el paquete Toyota Safety Sense 3.0 (Nivel L2).',
      comfort: [
        'Dimensiones: 4.485 × 1.825 × 1.620 mm; distancia entre ejes: 2.640 mm; ágil para ciudad y estacionamiento.',
        'Asientos en tela resistente con ajuste manual de 6 vías para conductor y 4 vías para pasajero.',
        'Cabina de 5 plazas con maletero de formas regulares para el uso diario.',
      ],
      performance: [
        'Motor 2.0L de 4 cilindros en línea atmosférico: 126 kW (171 CV).',
        'Transmisión CVT con 10 marchas simuladas y tracción delantera (FWD).',
        'Consumo combinado WLTC aprox. 6,15 L/100 km con mantenimiento económico.',
      ],
      safetyTech: [
        '7 bolsas de aire de serie (incluye bolsa de rodilla para conductor y cortinas laterales integrales).',
        'Toyota Safety Sense 3.0 (Nivel L2): pre-colisión PCS, crucero adaptativo DRCC y centrado de carril LTA.',
        'Reconocimiento de señales de tránsito (RSA) incluido de serie.',
      ],
    },
    pt: {
      summary:
        'SUV compacto de entrada na plataforma TNGA-C, equipado com motor 2.0L e câmbio CVT (consumo WLTC aprox. 6,15 L/100 km). Oferece 7 airbags e pacote Toyota Safety Sense 3.0 (Nível L2) de série.',
      comfort: [
        'Dimensões: 4.485 × 1.825 × 1.620 mm; entre-eixos: 2.640 mm; excelente agilidade urbana e para manobras.',
        'Bancos em tecido resistente com ajuste manual de 6 vias (motorista) e 4 vias (passageiro).',
        'Cabine para 5 ocupantes com porta-malas bem aproveitado para rotina diária.',
      ],
      performance: [
        'Motor 2.0L 4 cilindros em linha aspirado: 126 kW (171 cv).',
        'Câmbio CVT com simulação de 10 marchas e tração dianteira (FWD).',
        'Consumo combinado WLTC aprox. 6,15 L/100 km com baixo custo de revisão.',
      ],
      safetyTech: [
        '7 airbags de série (incluindo airbag de joelho para o motorista e cortinas laterais).',
        'Toyota Safety Sense 3.0 (Nível L2): pré-colisão PCS, piloto adaptativo DRCC e assistente LTA.',
        'Reconhecimento de placas de trânsito (RSA) de série.',
      ],
    },
    en: {
      summary:
        'Entry TNGA-C compact SUV with 2.0L + CVT (~6.15 L/100 km WLTC), featuring 7 standard airbags and Toyota Safety Sense 3.0 (Level 2 ADAS).',
      comfort: [
        'Dimensions: 4,485 × 1,825 × 1,620 mm / wheelbase 2,640 mm, nimble in city driving and parking.',
        'Durable cloth seats with 6-way manual driver and 4-way manual passenger adjustments.',
        '5-seat cabin with a boxy, practical trunk layout for daily commuting.',
      ],
      performance: [
        '2.0L inline-4 naturally aspirated engine: 126 kW (171 hp).',
        '10-speed simulated CVT transmission with front-wheel drive (FWD).',
        'WLTC combined consumption ~6.15 L/100 km with low routine service costs.',
      ],
      safetyTech: [
        '7 standard airbags (including driver knee airbag and full-length side curtains).',
        'Toyota Safety Sense 3.0 Level 2: PCS pre-collision, full-speed DRCC, and LTA lane tracing.',
        'Standard RSA road-sign recognition.',
      ],
    },
  },
  '2027TOYOTA06': {
    es: {
      summary:
        'SUV compacto híbrido (HEV) 2.0L con potencia combinada de 144 kW (196 CV) y consumo WLTC líder de aprox. 4,5 L/100 km. De serie incluye 7 bolsas de aire, TSS 3.0 y pantalla flotante de 9 pulgadas.',
      comfort: [
        'Dimensiones: 4.460 × 1.825 × 1.620 mm; distancia entre ejes: 2.640 mm; distribución de 5 plazas.',
        'Asientos en tela duradera con ajuste manual y conducción silenciosa en modo eléctrico a baja velocidad.',
        'Suspensión equilibrada ideal para traslados urbanos frecuentes y flotas de operación intensiva.',
      ],
      performance: [
        'Sistema híbrido autorrecargable 2.0L (HEV): potencia combinada de 144 kW (aprox. 196 CV).',
        'Transmisión electrónica E-CVT y tracción delantera (FWD); no requiere enchufarse.',
        'Consumo combinado WLTC aprox. 4,5 L/100 km, referente de eficiencia en su segmento.',
      ],
      safetyTech: [
        '7 bolsas de aire de serie (incluye rodilla de conductor y cortinas laterales delanteras/traseras).',
        'Toyota Safety Sense 3.0 (Nivel L2): crucero adaptativo DRCC, frenado autónomo y mantenimiento de carril.',
        'Cuadro digital de 7 pulgadas y pantalla flotante de 9 pulgadas con Apple CarPlay, HiCar y CarLife.',
      ],
    },
    pt: {
      summary:
        'SUV compacto híbrido (HEV) 2.0L com potência combinada de 144 kW (196 cv) e consumo WLTC de aprox. 4,5 L/100 km. Traz 7 airbags, TSS 3.0 e tela flutuante de 9 polegadas de série.',
      comfort: [
        'Dimensões: 4.460 × 1.825 × 1.620 mm; entre-eixos: 2.640 mm; espaço funcional para 5 ocupantes.',
        'Bancos em tecido resistente com ajuste manual e rodagem silenciosa em modo elétrico nas baixas velocidades.',
        'Acerto de suspensão equilibrado, ideal para uso urbano intenso e frotas.',
      ],
      performance: [
        'Sistema híbrido pleno 2.0L (HEV): potência combinada de 144 kW (aprox. 196 cv).',
        'Câmbio eletrônico E-CVT e tração dianteira (FWD), dispensando recarga externa.',
        'Consumo combinado WLTC de aprox. 4,5 L/100 km, destaque de economia na categoria.',
      ],
      safetyTech: [
        '7 airbags de série (incluindo joelho do motorista e cortinas laterais).',
        'Toyota Safety Sense 3.0 (Nível L2): piloto adaptativo DRCC, frenagem autônoma e manutenção de faixa.',
        'Painel digital de 7" e central flutuante de 9" compatível com CarPlay, HiCar e CarLife.',
      ],
    },
    en: {
      summary:
        '2.0L full-hybrid (HEV) compact SUV delivering 144 kW (196 hp) combined and class-leading ~4.5 L/100 km WLTC efficiency, with 7 airbags, TSS 3.0, and a 9-inch floating screen.',
      comfort: [
        'Dimensions: 4,460 × 1,825 × 1,620 mm / wheelbase 2,640 mm, practical 5-seat layout.',
        'Durable manual cloth seats with quiet electric-only operation at low urban speeds.',
        'Balanced suspension tuning suited for high-frequency commuting and fleet use.',
      ],
      performance: [
        '2.0L hybrid system (HEV): combined output 144 kW (~196 hp).',
        'E-CVT transmission, front-wheel drive (FWD), self-charging with no plug required.',
        'WLTC combined fuel economy ~4.5 L/100 km, leading efficiency in its class.',
      ],
      safetyTech: [
        '7 standard airbags (including driver knee airbag and front/rear side curtains).',
        'Toyota Safety Sense 3.0 Level 2: full-speed DRCC, autonomous braking, and lane keeping.',
        '7-inch digital cluster + 9-inch floating display supporting CarPlay, HiCar, and CarLife.',
      ],
    },
  },
  '2027TOYOTA07': {
    es: {
      summary:
        'Versión 2024 de gasolina 2.0L con pantalla central ampliada a 10,25 pulgadas, 7 bolsas de aire y Toyota Safety Sense 3.0 (Nivel L2). Mecánica probada y de alta confiabilidad.',
      comfort: [
        'Dimensiones: 4.460 × 1.825 × 1.620 mm; distancia entre ejes: 2.640 mm; 5 plazas amplias.',
        'Asientos en tela resistente a la radiación solar y de fácil cuidado con ajuste manual multidireccional.',
        'Boca de carga del maletero regular con respaldo abatible para mayor versatilidad.',
      ],
      performance: [
        'Motor 2.0L de 4 cilindros en línea atmosférico: 126 kW (171 CV).',
        'Transmisión CVT de 10 marchas simuladas, tracción delantera (FWD) y disponibilidad global de repuestos.',
        'Entrega de potencia lineal y suave con costos de mantenimiento sencillos y económicos.',
      ],
      safetyTech: [
        'Pantalla central flotante de 10,25 pulgadas con conectividad para los principales smartphones.',
        '7 bolsas de aire de serie (incluye rodilla de conductor y cortinas laterales).',
        'Toyota Safety Sense 3.0 (Nivel L2): crucero adaptativo, centrado de carril y frenado autónomo PCS.',
      ],
    },
    pt: {
      summary:
        'Versão 2024 a gasolina 2.0L com tela central ampliada para 10,25 polegadas, 7 airbags e Toyota Safety Sense 3.0 (Nível L2). Conjunto mecânico maduro e confiável.',
      comfort: [
        'Dimensões: 4.460 × 1.825 × 1.620 mm; entre-eixos: 2.640 mm; espaço generoso para 5 ocupantes.',
        'Bancos em tecido durável, resistentes ao calor e de fácil manutenção, com ajustes manuais.',
        'Porta-malas de abertura ampla e encosto traseiro rebatível para maior volume.',
      ],
      performance: [
        'Motor 2.0L 4 cilindros aspirado: 126 kW (171 cv).',
        'Câmbio CVT com simulação de 10 marchas, tração dianteira (FWD) e ampla oferta global de peças.',
        'Entrega de potência linear e suave com revisões simples e econômicas.',
      ],
      safetyTech: [
        'Tela central flutuante de 10,25 polegadas com espelhamento de smartphones.',
        '7 airbags de série (incluindo joelho do motorista e cortinas laterais).',
        'Toyota Safety Sense 3.0 (Nível L2): ACC full-speed, assistente de faixa e frenagem autônoma PCS.',
      ],
    },
    en: {
      summary:
        '2024 2.0L gasoline entry trim upgraded with a 10.25-inch center screen, 7 standard airbags, and Toyota Safety Sense 3.0 (Level 2 ADAS), backed by proven mechanical reliability.',
      comfort: [
        'Dimensions: 4,460 × 1,825 × 1,620 mm / wheelbase 2,640 mm, roomy 5-seat interior.',
        'Sun-resistant durable cloth seats with multi-way manual adjustment and easy upkeep.',
        'Wide, squared trunk opening with folding rear seats for added cargo volume.',
      ],
      performance: [
        '2.0L inline-4 naturally aspirated engine: 126 kW (171 hp).',
        '10-speed simulated CVT, FWD, supported by global parts availability.',
        'Smooth, linear power delivery with straightforward, affordable maintenance.',
      ],
      safetyTech: [
        '10.25-inch floating center touchscreen with mainstream smartphone mirroring.',
        '7 standard airbags (driver knee + front/rear side curtains).',
        'Toyota Safety Sense 3.0 Level 2: full-speed ACC, lane tracing, and PCS autonomous braking.',
      ],
    },
  },
  '2027TOYOTA08': {
    es: {
      summary:
        'Todoterreno insignia con chasis de largueros, tren motriz híbrido 2.4T i-FORCE MAX (243 kW / 630 N·m), caja 8AT y tracción 4WD permanente con diferencial central Torsen. La versión TX ofrece asientos en cuero ventilados/calefactados y cámara 360°.',
      comfort: [
        'Dimensiones: 4.915 × 1.980 × 1.925 mm; distancia entre ejes: 2.850 mm; disponible en 5 o 6 plazas (2+2+2).',
        'Asientos en cuero con ajuste eléctrico delantero (soporte lumbar para conductor), calefacción y ventilación.',
        'Climatizador automático trizona, techo solar eléctrico y sistema de audio de 10 altavoces.',
        'Portón trasero eléctrico (luneta de apertura independiente), vidrios traseros tintados y espejos con memoria y función de descenso.',
      ],
      performance: [
        'Sistema híbrido 2.4T i-FORCE MAX: 243 kW de potencia combinada y 630 N·m de torque total.',
        'Transmisión automática de 8 velocidades (8AT) sobre chasis independiente de largueros (body-on-frame).',
        'Tracción 4WD permanente con diferencial central Torsen LSD bloqueable para máxima capacidad off-road.',
      ],
      safetyTech: [
        'Pantalla central de 12,3 pulgadas con control por voz, actualizaciones OTA y conectividad Apple CarPlay / HiCar.',
        'Cámara 360°, alerta de punto ciego (BSM), tráfico cruzado trasero (RCTA) y frenado de asistencia al estacionar.',
        'Toyota Safety Sense 3.0 (Nivel L2): DRCC, PCS, LTA y reconocimiento de señales RSA.',
        'Múltiples bolsas de aire (incluye bolsa central delantera, rodilla y cortinas laterales integrales).',
      ],
    },
    pt: {
      summary:
        'Utilitário off-road topo de linha com chassi sobre longarinas, motorização híbrida 2.4T i-FORCE MAX (243 kW / 630 N·m), câmbio 8AT e tração 4WD permanente com diferencial Torsen. A versão TX soma bancos em couro aquecidos/ventilados e câmera 360°.',
      comfort: [
        'Dimensões: 4.915 × 1.980 × 1.925 mm; entre-eixos: 2.850 mm; opção de 5 ou 6 lugares (2+2+2).',
        'Bancos em couro com ajustes elétricos dianteiros (lombar motorista), aquecimento e ventilação.',
        'Ar-condicionado automático tri-zone, teto solar elétrico e sistema de som com 10 alto-falantes.',
        'Porta-malas elétrico (vidro traseiro com abertura independente), vidros de privacidade e retrovisores com memória.',
      ],
      performance: [
        'Conjunto híbrido 2.4T i-FORCE MAX: 243 kW de potência combinada e 630 N·m de torque.',
        'Câmbio automático de 8 marchas (8AT) montado sobre chassi de longarinas robusto.',
        'Tração integral 4WD permanente com diferencial central Torsen LSD bloqueável para off-road severo.',
      ],
      safetyTech: [
        'Central de 12,3 polegadas com voz, atualizações OTA e espelhamento Apple CarPlay / HiCar.',
        'Câmera 360°, ponto cego (BSM), tráfego cruzado traseiro (RCTA) e frenagem em manobras.',
        'Toyota Safety Sense 3.0 (Nível L2): DRCC, PCS, LTA e leitura de placas RSA.',
        'Pacote completo de airbags (incluindo central dianteiro, joelho e cortinas laterais).',
      ],
    },
    en: {
      summary:
        'Body-on-frame flagship off-roader pairing a 2.4T i-FORCE MAX hybrid (243 kW / 630 N·m), 8AT, and full-time 4WD with Torsen locking center diff. The TX edition adds heated/ventilated leather seats and 360° camera.',
      comfort: [
        'Dimensions: 4,915 × 1,980 × 1,925 mm / wheelbase 2,850 mm; 5-seat or 6-seat (2+2+2) layout.',
        'Leather seats with power front adjustment (driver lumbar), heating, and ventilation.',
        'Tri-zone automatic climate control, power sunroof, and 10-speaker audio system.',
        'Power liftgate (separately opening rear glass), rear privacy glass, and memory/tilt-down mirrors.',
      ],
      performance: [
        '2.4T i-FORCE MAX hybrid: 243 kW combined output / 630 N·m combined torque.',
        '8-speed automatic transmission (8AT) on a heavy-duty ladder-frame chassis.',
        'Full-time 4WD with lockable Torsen LSD center differential for serious off-road recovery.',
      ],
      safetyTech: [
        '12.3-inch center display with voice control, OTA updates, and CarPlay / HiCar connectivity.',
        '360° camera, BSM blind-spot monitor, RCTA rear cross-traffic alert, and parking collision brake.',
        'Toyota Safety Sense 3.0 Level 2: full-speed DRCC, PCS, LTA, and RSA sign recognition.',
        'Comprehensive airbags (including front center, knee, and full-length curtain airbags).',
      ],
    },
  },
  '2027NISSAN01': {
    es: {
      summary:
        'SUV urbano compacto de entrada con motor 1.5L y CVT (consumo WLTC de 6,59 L/100 km). Incorpora acceso y encendido sin llave, faros LED y cámara de reversa, con bajo costo de adquisición y operación.',
      comfort: [
        'Dimensiones: 4.312 × 1.760 × 1.613 mm; distancia entre ejes: 2.620 mm; ideal para calles estrechas y estacionamiento urbano.',
        'Asientos combinados en cuero sintético y tela para mayor soporte y resistencia al uso diario.',
        'Acceso sin llave y botón de encendido incluidos de serie.',
      ],
      performance: [
        'Motor 1.5L de 4 cilindros atmosférico: 90 kW (122 CV) y 143 N·m de torque.',
        'Transmisión CVT con 6 marchas simuladas y tracción delantera (FWD).',
        'Consumo combinado WLTC de 6,59 L/100 km con mantenimiento sencillo y económico.',
      ],
      safetyTech: [
        'Bolsas de aire frontales, laterales delanteras y monitoreo digital de presión de neumáticos (TPMS).',
        'Cámara de reversa y control crucero para conducción diaria más cómoda.',
        'Faros delanteros LED y pantalla central táctil a color.',
      ],
    },
    pt: {
      summary:
        'SUV compacto urbano de entrada com motor 1.5L e câmbio CVT (consumo WLTC de 6,59 L/100 km). Traz chave presencial, partida por botão, faróis LED e câmera de ré com excelente custo-benefício.',
      comfort: [
        'Dimensões: 4.312 × 1.760 × 1.613 mm; entre-eixos: 2.620 mm; muito ágil no trânsito urbano e balizas.',
        'Bancos revestidos em couro sintético e tecido, unindo bom apoio lateral e facilidade de limpeza.',
        'Chave presencial com acesso sem chave e partida por botão.',
      ],
      performance: [
        'Motor 1.5L 4 cilindros aspirado: 90 kW (122 cv) e 143 N·m de torque.',
        'Câmbio CVT com simulação de 6 marchas e tração dianteira (FWD).',
        'Consumo combinado WLTC de 6,59 L/100 km e manutenção econômica.',
      ],
      safetyTech: [
        'Airbags frontais, laterais dianteiros e monitor digital de pressão dos pneus (TPMS).',
        'Câmera de ré e piloto automático para conforto no dia a dia.',
        'Faróis dianteiros em LED e central multimídia colorida sensível ao toque.',
      ],
    },
    en: {
      summary:
        'Entry urban subcompact SUV with 1.5L + CVT (6.59 L/100 km WLTC), equipped with keyless entry/start, LED headlights, and rearview camera for a low ownership threshold.',
      comfort: [
        'Dimensions: 4,312 × 1,760 × 1,613 mm / wheelbase 2,620 mm, easy to park on tight streets.',
        'Leatherette/cloth hybrid upholstery balancing bolster support and stain resistance.',
        'Keyless entry and push-button start included.',
      ],
      performance: [
        '1.5L naturally aspirated 4-cylinder engine: 90 kW (122 hp) / 143 N·m.',
        '6-speed simulated CVT transmission with front-wheel drive (FWD).',
        'WLTC combined consumption 6.59 L/100 km with economical, reliable upkeep.',
      ],
      safetyTech: [
        'Dual front airbags, front side airbags, and digital tire pressure readout (TPMS).',
        'Rearview camera and cruise control for everyday commuting.',
        'LED headlights and color central touchscreen display.',
      ],
    },
  },
  '2027NISSAN02': {
    es: {
      summary:
        'SUV compacto clásico 2.0L de 4 cilindros. La versión Smart Edition incluye techo panorámico, asiento del conductor en cuero con ajuste eléctrico, cámara panorámica 360° y asistencia ProPILOT (Nivel L2).',
      comfort: [
        'Dimensiones: 4.401 × 1.837 × 1.611 mm; distancia entre ejes: 2.646 mm.',
        'Asientos en cuero con regulación eléctrica para el conductor.',
        'Techo panorámico que proporciona excelente luminosidad interior.',
      ],
      performance: [
        'Motor 2.0L de 4 cilindros atmosférico (MR20): 111 kW (151 CV) y 194 N·m de torque.',
        'Transmisión CVT con 7 marchas simuladas y tracción delantera (FWD).',
        'Mecánica atmosférica comprobada, reconocida por su durabilidad y amplia disponibilidad global de repuestos.',
      ],
      safetyTech: [
        'Nissan ProPILOT (Nivel L2): asistente de mantenimiento de carril y frenado autónomo de emergencia.',
        'Sistema de visión panorámica 360° para eliminar puntos ciegos al estacionar.',
        'Faros delanteros LED y sistema multimedia con conectividad en línea.',
      ],
    },
    pt: {
      summary:
        'SUV compacto consagrado com motor 2.0L de 4 cilindros. A versão Smart Edition agrega teto solar panorâmico, banco do motorista em couro com ajuste elétrico, câmera 360° e pacote ProPILOT (Nível L2).',
      comfort: [
        'Dimensões: 4.401 × 1.837 × 1.611 mm; entre-eixos: 2.646 mm.',
        'Bancos em couro com regulagem elétrica para o motorista.',
        'Teto panorâmico amplo com ótima iluminação na cabine.',
      ],
      performance: [
        'Motor 2.0L 4 cilindros aspirado (MR20): 111 kW (151 cv) e 194 N·m de torque.',
        'Câmbio CVT com simulação de 7 marchas e tração dianteira (FWD).',
        'Conjunto aspirado consagrado pela durabilidade e ampla oferta global de peças.',
      ],
      safetyTech: [
        'Nissan ProPILOT (Nível L2): assistência de permanência em faixa e frenagem autônoma.',
        'Câmera panorâmica 360° para visão total ao redor durante manobras.',
        'Faróis dianteiros em LED e multimídia conectada.',
      ],
    },
    en: {
      summary:
        'Proven 2.0L 4-cylinder compact SUV; the Smart Edition packs a panoramic sunroof, power leather driver seat, 360° surround-view camera, and Nissan ProPILOT (Level 2 ADAS).',
      comfort: [
        'Dimensions: 4,401 × 1,837 × 1,611 mm / wheelbase 2,646 mm.',
        'Leather upholstery with power-adjustable driver seat.',
        'Panoramic glass roof delivering an airy, bright cabin.',
      ],
      performance: [
        '2.0L naturally aspirated 4-cylinder engine (MR20): 111 kW (151 hp) / 194 N·m.',
        '7-speed simulated CVT with front-wheel drive (FWD).',
        'Mature, durable NA powertrain backed by steady worldwide parts availability.',
      ],
      safetyTech: [
        'Nissan ProPILOT Level 2 ADAS: lane keeping assist, autonomous emergency braking, and cruise support.',
        '360° surround-view camera system eliminating blind spots during parking.',
        'LED headlights and connected infotainment system.',
      ],
    },
  },
  '2027NISSAN03': {
    es: {
      summary:
        'SUV amplio y resistente con motor clásico 2.0L de 4 cilindros y CVT (distancia entre ejes de 2.706 mm). Actualizado con pantalla central de 12,3 pulgadas y cámara panorámica 360°.',
      comfort: [
        'Dimensiones: 4.675 × 1.820 × 1.722 mm; distancia entre ejes: 2.706 mm; amplio espacio para piernas atrás.',
        'Techo panorámico EYE-MAX de gran superficie acristalada.',
        'Asientos orientados al confort y maletero de piso regular ideal para uso familiar.',
      ],
      performance: [
        'Motor 2.0L de 4 cilindros atmosférico: 111 kW (151 CV) y 194 N·m de torque.',
        'Transmisión CVT con 7 marchas simuladas y tracción delantera (FWD).',
        'Consumo combinado WLTC aprox. 6,36–7,05 L/100 km con bajo costo de mantenimiento.',
      ],
      safetyTech: [
        'Pantalla central HD de 12,3 pulgadas con sistema conectado Nissan Connect.',
        'Cámara panorámica 360° y sensores de reversa para maniobras precisas.',
        'Faros delanteros LED, freno de estacionamiento automático (Auto Hold) y asistente de arranque en pendiente.',
      ],
    },
    pt: {
      summary:
        'SUV robusto e espaçoso com motor clássico 2.0L 4 cilindros e CVT (entre-eixos de 2.706 mm). Atualizado com tela central de 12,3 polegadas e câmera panorâmica 360°.',
      comfort: [
        'Dimensões: 4.675 × 1.820 × 1.722 mm; entre-eixos: 2.706 mm; amplo espaço traseiro.',
        'Teto solar panorâmico EYE-MAX com excelente visibilidade.',
        'Bancos confortáveis e porta-malas bem aproveitado para famílias e viagens.',
      ],
      performance: [
        'Motor 2.0L 4 cilindros aspirado: 111 kW (151 cv) e 194 N·m de torque.',
        'Câmbio CVT com simulação de 7 marchas e tração dianteira (FWD).',
        'Consumo combinado WLTC aprox. 6,36–7,05 L/100 km e manutenção acessível.',
      ],
      safetyTech: [
        'Central HD de 12,3 polegadas com sistema conectado Nissan Connect.',
        'Câmera 360° e sensores traseiros para manobras seguras em um SUV de porte médio.',
        'Faróis LED, Auto Hold e assistente de partida em rampa.',
      ],
    },
    en: {
      summary:
        'Roomy, dependable 2.0L 4-cylinder + CVT SUV (2,706 mm wheelbase), upgraded with a 12.3-inch center display and 360° surround-view camera.',
      comfort: [
        'Dimensions: 4,675 × 1,820 × 1,722 mm / wheelbase 2,706 mm, generous rear legroom.',
        'EYE-MAX panoramic sunroof for an open cabin feel.',
        'Comfort-tuned seating and a practical, squared-off cargo area for family use.',
      ],
      performance: [
        '2.0L naturally aspirated 4-cylinder engine: 111 kW (151 hp) / 194 N·m.',
        '7-speed simulated CVT with front-wheel drive (FWD).',
        'WLTC combined consumption ~6.36–7.05 L/100 km with low upkeep costs.',
      ],
      safetyTech: [
        '12.3-inch HD center screen with Nissan Connect infotainment.',
        '360° surround-view camera and rear parking sensors.',
        'LED headlights, Auto Hold, and hill-start assist.',
      ],
    },
  },
  '2027NISSAN04': {
    es: {
      summary:
        'SUV de propulsión 100 % eléctrica autorrecargable e-POWER de segunda generación con tracción integral. No requiere enchufarse; entrega torque instantáneo con doble motor (330 N·m adelante / 195 N·m atrás) y consumo WLTC de aprox. 5,2 L/100 km.',
      comfort: [
        'Dimensiones: 4.681 × 1.840 × 1.730 mm; distancia entre ejes: 2.706 mm.',
        'Techo panorámico y cancelación activa de ruido (ANC) para una cabina sumamente silenciosa.',
        'Acceso sin llave que combina amplitud familiar con practicidad diaria.',
      ],
      performance: [
        'Motor 1.5T dedicado exclusivamente a generar electricidad + propulsión 100 % eléctrica (sin carga externa).',
        'Doble motor integral: 150 kW / 330 N·m adelante + 100 kW / 195 N·m atrás con transmisión de una velocidad.',
        'Tracción integral electrónica e-4ORCE con modos para nieve, todoterreno y múltiples superficies.',
        'Consumo combinado WLTC aproximado de 5,2 L/100 km.',
      ],
      safetyTech: [
        'Asistencia a la conducción Nivel L2 que reduce la fatiga en trayectos largos.',
        'Control preciso de torque e-4ORCE para mayor estabilidad en curvas y frenadas sobre piso mojado.',
        'Faros delanteros LED y sistema multimedia conectado.',
      ],
    },
    pt: {
      summary:
        'SUV e-POWER de 2ª geração com tração integral 100% elétrica sem recarga externa. Torque imediato via dois motores (330 N·m dianteiro / 195 N·m traseiro) e consumo WLTC de aprox. 5,2 L/100 km.',
      comfort: [
        'Dimensões: 4.681 × 1.840 × 1.730 mm; entre-eixos: 2.706 mm.',
        'Teto panorâmico e cancelamento ativo de ruído (ANC) garantindo rodagem muito silenciosa.',
        'Chave presencial e amplo espaço interno para uso familiar.',
      ],
      performance: [
        'Motor 1.5T dedicado apenas à geração de energia + tração 100% elétrica (dispensa tomada).',
        'Dois motores AWD: 150 kW / 330 N·m na dianteira + 100 kW / 195 N·m na traseira (redução direta).',
        'Tração integral eletrônica e-4ORCE com modos para neve, fora de estrada e pisos escorregadios.',
        'Consumo combinado WLTC de aprox. 5,2 L/100 km.',
      ],
      safetyTech: [
        'Assistência à condução Nível L2 para menor fadiga em viagens.',
        'Distribuição precisa de torque e-4ORCE elevando a estabilidade em curvas e frenagens molhadas.',
        'Faróis dianteiros LED e central multimídia inteligente.',
      ],
    },
    en: {
      summary:
        '2nd-gen e-POWER AWD SUV with full-time electric drive and no plug-in charging needed. Dual motors deliver instant torque (330 N·m front / 195 N·m rear) at ~5.2 L/100 km WLTC.',
      comfort: [
        'Dimensions: 4,681 × 1,840 × 1,730 mm / wheelbase 2,706 mm.',
        'Panoramic sunroof plus ANC active noise cancellation for a quiet cabin.',
        'Keyless entry paired with spacious family seating and convenience.',
      ],
      performance: [
        '1.5T engine acts purely as a high-efficiency generator powering 100% electric wheel drive (no external plug).',
        'Dual-motor AWD: 150 kW / 330 N·m front + 100 kW / 195 N·m rear via single-speed drive.',
        'e-4ORCE electronic AWD with snow and off-road terrain modes.',
        'WLTC combined fuel consumption ~5.2 L/100 km.',
      ],
      safetyTech: [
        'Level 2 ADAS suite easing fatigue on long highway commutes.',
        'e-4ORCE precision torque vectoring enhancing cornering and braking stability on wet roads.',
        'LED headlights and connected smart infotainment.',
      ],
    },
  },
  '2027KIA01': {
    es: {
      summary:
        'SUV compacto sobre la plataforma i-GMP con motor 1.5T CVVD (200 CV / 253 N·m), caja automática de 8 velocidades (8AT) y una generosa distancia entre ejes de 2.755 mm.',
      comfort: [
        'Dimensiones: 4.670 × 1.865 × 1.678 mm; distancia entre ejes: 2.755 mm con espacio trasero superior al segmento.',
        'Aislamiento acústico reforzado y chasis de puesta a punto firme con excelente absorción.',
        'Diseño de cabina moderno que combina practicidad de almacenamiento y amplio confort.',
      ],
      performance: [
        'Motor 1.5T turbo con tecnología CVVD: 147 kW (200 CV) y 253 N·m de torque.',
        'Transmisión automática tradicional de 8 velocidades (8AT), suave y de mayor confiabilidad que una DCT.',
        'Arquitectura delantera i-GMP de bajo centro de gravedad para respuesta ágil y estabilidad en autopista.',
      ],
      safetyTech: [
        'Cabina con doble pantalla panorámica integrada de alta legibilidad y operación intuitiva.',
        'Luces diurnas LED tipo boomerang de alta identidad visual e iluminación nocturna nítida.',
        'Completo paquete de asistencia activa y control electrónico de estabilidad (ESC).',
      ],
    },
    pt: {
      summary:
        'SUV compacto na plataforma i-GMP com motor 1.5T CVVD (200 cv / 253 N·m), câmbio automático de 8 marchas (8AT) e amplo entre-eixos de 2.755 mm.',
      comfort: [
        'Dimensões: 4.670 × 1.865 × 1.678 mm; entre-eixos: 2.755 mm com espaço traseiro acima da média.',
        'Isolamento acústico reforçado e suspensão firme com ótima absorção de irregularidades.',
        'Interior de geração atual unindo amplo conforto e bons porta-objetos.',
      ],
      performance: [
        'Motor 1.5T turbo CVVD: 147 kW (200 cv) e 253 N·m de torque.',
        'Câmbio automático convencional de 8 marchas (8AT), suave e robusto.',
        'Plataforma i-GMP de baixo centro de gravidade favorecendo dinâmica e estabilidade em rodovia.',
      ],
      safetyTech: [
        'Painel panorâmico com dupla tela integrada de fácil leitura.',
        'Assinatura diurna em LED estilo bumerangue com ótima iluminação noturna.',
        'Assistentes ativos de segurança e controle eletrônico de estabilidade (ESC).',
      ],
    },
    en: {
      summary:
        'i-GMP compact SUV featuring a 200 hp / 253 N·m 1.5T CVVD engine, 8-speed automatic transmission, and a long 2,755 mm wheelbase delivering standout mechanical refinement.',
      comfort: [
        'Dimensions: 4,670 × 1,865 × 1,678 mm / wheelbase 2,755 mm with class-above rear legroom.',
        'Enhanced sound insulation paired with a taut, well-damped chassis.',
        'Modern cockpit layout blending practical storage with spacious seating.',
      ],
      performance: [
        '1.5T CVVD turbo engine: 147 kW (200 hp) / 253 N·m.',
        'Standard 8-speed automatic (8AT) offering smoother shifts and durability over dual-clutch boxes.',
        'Low-center-of-gravity FWD i-GMP platform balancing agile handling and highway composure.',
      ],
      safetyTech: [
        'Integrated dual-screen panoramic cockpit with crisp, intuitive display.',
        'Distinctive boomerang LED daytime running lights and bright night lighting.',
        'Full active safety suite with electronic stability control (ESC).',
      ],
    },
  },
  '2027HYUNDA01': {
    es: {
      summary:
        'Versión intermedia clave del Tucson L con motor 1.5T de 200 CV, caja 8AT y 2.755 mm entre ejes. Suma techo panorámico y la suite Hyundai SmartSense (Nivel L2).',
      comfort: [
        'Dimensiones: 4.670 × 1.865 × 1.690 mm; distancia entre ejes: 2.755 mm; amplia cabina de 5 plazas.',
        'La versión DLX incorpora techo panorámico y mayores opciones de regulación en asientos.',
        'Maletero amplio y regular ideal para uso familiar y viajes largos.',
      ],
      performance: [
        'Motor 1.5T turbo CVVD: 147 kW (200 CV) y 253 N·m de torque.',
        'Transmisión automática de 8 velocidades (8AT) de funcionamiento suave y durable.',
        'Plataforma i-GMP de tracción delantera con gran estabilidad en carretera.',
      ],
      safetyTech: [
        'Hyundai SmartSense (Nivel L2): mantenimiento de carril, frenado autónomo de emergencia y más.',
        'Pantalla central HD con conectividad para smartphones y navegación práctica.',
        'Luces diurnas LED paramétricas integradas y múltiples bolsas de aire.',
      ],
    },
    pt: {
      summary:
        'Versão intermediária principal do Tucson L com motor 1.5T de 200 cv, câmbio 8AT e entre-eixos de 2.755 mm. Soma teto solar panorâmico e Hyundai SmartSense (Nível L2).',
      comfort: [
        'Dimensões: 4.670 × 1.865 × 1.690 mm; entre-eixos: 2.755 mm; cabine espaçosa de 5 lugares.',
        'Acabamento DLX inclui teto solar panorâmico e ajustes de banco mais completos.',
        'Porta-malas generoso e regular para rotina familiar e viagens.',
      ],
      performance: [
        'Motor 1.5T turbo CVVD: 147 kW (200 cv) e 253 N·m de torque.',
        'Câmbio automático de 8 marchas (8AT), suave e confiável.',
        'Plataforma i-GMP com tração dianteira e ótima estabilidade em estrada.',
      ],
      safetyTech: [
        'Hyundai SmartSense (Nível L2): permanência em faixa, frenagem autônoma e assistências.',
        'Central HD conectada com navegação prática.',
        'DRL em LED paramétrico integrado à grade e pacote completo de airbags.',
      ],
    },
    en: {
      summary:
        'Core mid-spec Tucson L pairing the 200 hp 1.5T + 8AT and 2,755 mm wheelbase with a panoramic sunroof and Hyundai SmartSense Level 2 ADAS.',
      comfort: [
        'Dimensions: 4,670 × 1,865 × 1,690 mm / wheelbase 2,755 mm, spacious 5-seat cabin.',
        'DLX trim adds panoramic sunroof and upgraded seat adjustments.',
        'Wide, practical cargo bay suited for daily family life and road trips.',
      ],
      performance: [
        '1.5T CVVD turbo engine: 147 kW (200 hp) / 253 N·m.',
        '8-speed automatic transmission (8AT) tuned for smooth, durable shifts.',
        'FWD i-GMP architecture delivering composed highway stability.',
      ],
      safetyTech: [
        'Hyundai SmartSense Level 2: lane keeping, autonomous emergency braking, and driver assists.',
        'HD center touchscreen with smartphone connectivity and navigation.',
        'Parametric hidden LED DRLs plus multi-airbag protection.',
      ],
    },
  },
  '2027HYUNDA02': {
    es: {
      summary:
        'Versión de entrada de gran relación valor-precio del Tucson L. Conserva el destacado conjunto 1.5T de 200 CV + caja 8AT y la distancia entre ejes de 2.755 mm con un menor costo de adquisición.',
      comfort: [
        'Dimensiones: 4.670 × 1.865 × 1.690 mm; distancia entre ejes: 2.755 mm; mismo espacio trasero que las versiones superiores.',
        'Excelente aprovechamiento interior con maletero plano y amplio.',
        'Equipamiento esencial completo y bajos costos de mantenimiento posterior.',
      ],
      performance: [
        'Motor 1.5T turbo CVVD: 147 kW (200 CV) y 253 N·m de torque.',
        'Transmisión automática de 8 velocidades (8AT) con tracción delantera (FWD).',
        'Chasis i-GMP de bajo centro de gravedad equilibrado entre confort y control.',
      ],
      safetyTech: [
        'Pantalla central multimedia, cámara de reversa y control crucero incluidos.',
        'Faros automáticos con iluminación LED para mayor comodidad nocturna.',
        'Múltiples bolsas de aire y control electrónico de estabilidad (ESC).',
      ],
    },
    pt: {
      summary:
        'Versão de entrada de alto custo-benefício do Tucson L. Mantém o conjunto 1.5T de 200 cv + câmbio 8AT e entre-eixos de 2.755 mm com menor custo de compra.',
      comfort: [
        'Dimensões: 4.670 × 1.865 × 1.690 mm; entre-eixos: 2.755 mm; mesmo espaço interno das versões topo.',
        'Excelente aproveitamento da cabine e porta-malas plano.',
        'Equipamentos essenciais completos com manutenção acessível.',
      ],
      performance: [
        'Motor 1.5T turbo CVVD: 147 kW (200 cv) e 253 N·m de torque.',
        'Câmbio automático de 8 marchas (8AT) e tração dianteira (FWD).',
        'Chassi i-GMP de baixo centro de gravidade aliando conforto e dirigibilidade.',
      ],
      safetyTech: [
        'Central multimídia, câmera de ré e piloto automático.',
        'Acendimento automático dos faróis com iluminação em LED.',
        'Múltiplos airbags e controle eletrônico de estabilidade (ESC).',
      ],
    },
    en: {
      summary:
        'High-value entry Tucson L retaining the segment-leading 200 hp 1.5T + 8AT powertrain and 2,755 mm wheelbase at a lower procurement cost.',
      comfort: [
        'Dimensions: 4,670 × 1,865 × 1,690 mm / wheelbase 2,755 mm — identical rear space to higher trims.',
        'High space efficiency with a flat, roomy cargo floor.',
        'Well-equipped with practical essentials and affordable upkeep.',
      ],
      performance: [
        '1.5T CVVD turbo engine: 147 kW (200 hp) / 253 N·m.',
        '8-speed automatic transmission (8AT) with front-wheel drive (FWD).',
        'Low-CG i-GMP chassis balancing crisp handling and ride comfort.',
      ],
      safetyTech: [
        'Large center infotainment screen, rearview camera, and cruise control.',
        'Automatic LED headlights for effortless night visibility.',
        'Multi-airbag suite with electronic stability control.',
      ],
    },
  },
  '2027HYUNDA03': {
    es: {
      summary:
        'SUV mediano-grande de quinta generación con diseño robusto tipo «boxy». Actualizado con motor 2.0T (248 CV / 353 N·m) + caja 8AT, doble pantalla curva de 12,3", ADAS Nivel L2 y hasta 2.046 L de carga.',
      comfort: [
        'Dimensiones: 4.830 × 1.900 × 1.780 mm; distancia entre ejes: 2.815 mm; 2.ª y 3.ª fila abatibles totalmente planas (hasta 2.046 L).',
        'Climatizador automático bizona, purificador de aire en cabina y portón trasero eléctrico.',
        'Doble base de carga inalámbrica delantera y rines de 20 pulgadas.',
      ],
      performance: [
        'Motor 2.0T turbo (G4NN): 182 kW (248 CV) y 353 N·m entre 1.500 y 4.500 rpm.',
        'Actualizado a transmisión automática de 8 velocidades (8AT), sustituyendo la DCT anterior.',
        'Tanque de combustible de 67 L ideal para viajes largos en carretera.',
      ],
      safetyTech: [
        'Doble pantalla curva panorámica integrada de 12,3 pulgadas de alta definición.',
        'Hyundai SmartSense (Nivel L2): ACC de rango completo, centrado de carril y frenado autónomo.',
        'Faros delanteros LED continuos en forma de «H» de gran alcance e identidad nocturna.',
      ],
    },
    pt: {
      summary:
        'SUV médio-grande de 5ª geração com visual quadrado robusto. Atualizado com motor 2.0T (248 cv / 353 N·m) + câmbio 8AT, dupla tela curva de 12,3", ADAS Nível L2 e até 2.046 L de porta-malas.',
      comfort: [
        'Dimensões: 4.830 × 1.900 × 1.780 mm; entre-eixos: 2.815 mm; 2ª e 3ª fileiras totalmente planas (2.046 L).',
        'Ar-condicionado digital dual-zone, purificador de ar e porta-malas elétrico.',
        'Carregador sem fio duplo na dianteira e rodas de 20 polegadas.',
      ],
      performance: [
        'Motor 2.0T turbo (G4NN): 182 kW (248 cv) e 353 N·m (1.500–4.500 rpm).',
        'Novo câmbio automático de 8 marchas (8AT), substituindo o antigo de dupla embreagem.',
        'Tanque de 67 litros preparado para longas viagens rodoviárias.',
      ],
      safetyTech: [
        'Dupla tela curva panorâmica de 12,3 polegadas em alta resolução.',
        'SmartSense Nível L2: ACC full-speed, centralização de faixa e frenagem autônoma.',
        'Faróis dianteiros em LED contínuo em formato "H" com excelente alcance noturno.',
      ],
    },
    en: {
      summary:
        '5th-generation boxy midsize-large SUV upgraded with a 2.0T (248 hp / 353 N·m) + 8AT, dual 12.3-inch curved displays, Level 2 ADAS, and up to 2,046 L cargo space.',
      comfort: [
        'Dimensions: 4,830 × 1,900 × 1,780 mm / wheelbase 2,815 mm; fold-flat 2nd & 3rd rows up to 2,046 L.',
        'Dual-zone automatic climate control, cabin air purifier, and power liftgate.',
        'Dual front wireless phone chargers and 20-inch alloy wheels.',
      ],
      performance: [
        '2.0T turbo engine (G4NN): 182 kW (248 hp) / 353 N·m (1,500–4,500 rpm).',
        'Upgraded to a conventional 8-speed automatic (8AT), replacing the prior DCT.',
        '67 L fuel tank well-suited for extended highway cruising.',
      ],
      safetyTech: [
        'Integrated dual 12.3-inch curved panoramic displays with sharp clarity.',
        'SmartSense Level 2 ADAS: full-speed ACC, lane centering, and autonomous emergency braking.',
        'Signature H-shaped full-width LED headlights providing strong night coverage.',
      ],
    },
  },
  '2027HYUNDA04': {
    es: {
      summary:
        'SUV mediano de 6 plazas independientes (2+2+2) con 2.900 mm entre ejes. Incorpora calefacción en todos los asientos y volante, cámara 360° y monitor de punto ciego lateral BVM, ideal para familias numerosas y climas fríos.',
      comfort: [
        'Dimensiones: 4.930 × 1.910 × 1.720 mm; distancia entre ejes: 2.900 mm; distribución de 6 plazas independientes (2+2+2).',
        'Todos los asientos calefactables y volante calefactable, gran ventaja en zonas frías.',
        'Techo solar eléctrico por secciones y portón trasero eléctrico manos libres.',
      ],
      performance: [
        'Motor 2.0T (380T): 169 kW (230 CV) y 353 N·m entre 1.450 y 3.500 rpm.',
        'Transmisión de doble embrague húmedo de 8 velocidades (8DCT) y tracción delantera de alta eficiencia.',
        'Tanque de 67 L y suspensión orientada al confort en viajes largos a plena carga.',
      ],
      safetyTech: [
        'Cámara panorámica 360° más monitor lateral de punto ciego en el cuadro (BVM) para cambios de carril seguros.',
        'Completo paquete de asistencia activa y sistema multimedia conectado.',
        'Faros LED divididos que garantizan óptima visibilidad en todo tipo de clima.',
      ],
    },
    pt: {
      summary:
        'SUV médio de 6 lugares independentes (2+2+2) com 2.900 mm de entre-eixos. Traz aquecimento em todos os bancos e volante, câmera 360° e visão de ponto cego BVM no painel.',
      comfort: [
        'Dimensões: 4.930 × 1.910 × 1.720 mm; entre-eixos: 2.900 mm; cabine de 6 lugares individuais (2+2+2).',
        'Aquecimento em todos os assentos e no volante, ideal para regiões frias.',
        'Teto solar elétrico bipartido e porta-malas elétrico com sensor.',
      ],
      performance: [
        'Motor 2.0T (380T): 169 kW (230 cv) e 353 N·m (1.450–3.500 rpm).',
        'Câmbio de dupla embreagem banhado a óleo de 8 marchas (8DCT) com tração dianteira eficiente.',
        'Tanque de 67 litros e suspensão calibrada para conforto em viagens longas.',
      ],
      safetyTech: [
        'Câmera 360° e monitor lateral de ponto cego (BVM) projetando imagens durante trocas de faixa.',
        'Assistentes ativos de segurança e central multimídia conectada.',
        'Faróis LED divididos garantindo excelente iluminação em qualquer clima.',
      ],
    },
    en: {
      summary:
        'Spacious 6-seat (2+2+2) SUV on a 2,900 mm wheelbase, equipped with all-row heated seats, heated steering wheel, 360° camera, and BVM blind-spot view monitor.',
      comfort: [
        'Dimensions: 4,930 × 1,910 × 1,720 mm / wheelbase 2,900 mm; captain-chair 2+2+2 six-seat layout.',
        'All-row heated seats plus heated steering wheel — ideal for cold climates.',
        'Segmented power sunroof and hands-free power liftgate.',
      ],
      performance: [
        '2.0T turbo engine (380T): 169 kW (230 hp) / 353 N·m (1,450–3,500 rpm).',
        '8-speed wet dual-clutch transmission (8DCT) with efficient FWD layout.',
        '67 L fuel tank and suspension calibrated for loaded long-distance comfort.',
      ],
      safetyTech: [
        '360° surround-view camera plus Blind-Spot View Monitor (BVM) visualizing side blind zones.',
        'Comprehensive active safety assists and connected infotainment.',
        'Split LED headlights ensuring clear all-weather illumination.',
      ],
    },
  },
  '2027TOYOTA09': {
    es: {
      summary:
        'Sedán compacto confiable sobre plataforma TNGA con motor 1.2T de 4 cilindros y CVT simulada de 10 velocidades (5,5 L/100 km NEDC), bajo costo de mantenimiento.',
      comfort: [
        'Dimensiones: 4.635 × 1.780 × 1.455 mm; entre ejes: 2.700 mm (sedán 5 plazas).',
        'Asientos en tela resistente con ajuste manual de 6 vías para el conductor.',
        'Maletero de 470 L y llantas de aleación de 15" (195/65 R15).',
        'Sistema de audio de 4 altavoces.',
      ],
      performance: [
        'Motor 1.2T de 4 cilindros: 85 kW (116 CV) / 185 N·m.',
        'Transmisión S-CVT (10 marchas simuladas) y tracción delantera.',
        'Consumo NEDC de 5,5 L/100 km con tanque de 50 L.',
        'Suspensión delantera McPherson y trasera multibrazo independiente.',
      ],
      safetyTech: [
        'Pantalla táctil central de 8" compatible con CarPlay, CarLife y HiCar.',
        'Faros delanteros halógenos con luces antiniebla LED de serie.',
        'Bolsas de aire frontales para conductor y pasajero y sistemas básicos de seguridad.',
      ],
    },
    pt: {
      summary:
        'Sedã compacto confiável na plataforma TNGA com motor 1.2T de 4 cilindros e câmbio CVT de 10 marchas simuladas (5,5 L/100 km NEDC), manutenção econômica.',
      comfort: [
        'Dimensões: 4.635 × 1.780 × 1.455 mm; entre-eixos: 2.700 mm (5 lugares).',
        'Bancos em tecido resistente com ajuste manual de 6 vias para o motorista.',
        'Porta-malas de 470 L e rodas de liga leve aro 15" (195/65 R15).',
        'Sistema de som com 4 alto-falantes.',
      ],
      performance: [
        'Motor 1.2T 4 cilindros: 85 kW (116 cv) / 185 N·m.',
        'Câmbio S-CVT (10 marchas simuladas) e tração dianteira.',
        'Consumo NEDC de 5,5 L/100 km com tanque de 50 L.',
        'Suspensão dianteira McPherson e traseira multilink independente.',
      ],
      safetyTech: [
        'Multimídia de 8" compatível com CarPlay, CarLife e HiCar.',
        'Faróis halógenos com faróis de neblina em LED de série.',
        'Airbags frontais para motorista e passageiro e pacote de segurança passiva.',
      ],
    },
    en: {
      summary:
        'Dependable TNGA compact sedan powered by a 1.2T 4-cylinder engine and 10-speed simulated S-CVT (5.5 L/100 km NEDC), engineered for low upkeep and reliability.',
      comfort: [
        'Dimensions: 4,635 × 1,780 × 1,455 mm; wheelbase 2,700 mm (5-seat sedan).',
        'Durable fabric seats with 6-way manual driver and 4-way passenger adjustment.',
        '470 L trunk capacity and 15" alloy wheels (195/65 R15).',
        '4-speaker audio system.',
      ],
      performance: [
        '1.2T inline-4 turbo: 85 kW (116 hp) / 185 N·m.',
        'S-CVT (10 simulated speeds), FWD layout, 180 km/h top speed.',
        '5.5 L/100 km NEDC fuel economy with 50 L fuel tank.',
        'Front McPherson strut and rear E-type multi-link independent suspension.',
      ],
      safetyTech: [
        '8" center touchscreen with CarPlay, CarLife, and HiCar connectivity.',
        'Halogen headlights paired with standard LED front fog lamps.',
        'Dual front airbags and essential passive safety protection.',
      ],
    },
  },
  '2027TOYOTA10': {
    es: {
      summary:
        'SUV urbano compacto sobre plataforma TNGA con motor 2.0L atmosférico (126 kW / 171 CV) y CVT de 10 velocidades, destacando sus 10 bolsas de aire de serie.',
      comfort: [
        'Dimensiones: 4.390 × 1.795 × 1.565 mm; entre ejes: 2.640 mm (5 plazas).',
        'Asientos en tela, ajuste manual de 6 vías para el conductor y respaldo trasero abatible 60/40.',
        'Elevavidrios eléctricos, aire acondicionado manual y pantalla de información de 4,2".',
        'Volante multifunción regulable en 4 direcciones y limpiaparabrisas trasero.',
      ],
      performance: [
        'Motor 2.0L L4 atmosférico: 126 kW (171 CV) / 205 N·m.',
        'Transmisión Direct Shift-CVT (10 marchas simuladas), tracción delantera.',
        'Consumo WLTC de ~5,95 L/100 km con tanque de 50 L.',
        'Suspensión delantera McPherson y trasera multibrazo independiente con Start-Stop.',
      ],
      safetyTech: [
        '10 bolsas de aire de serie (incluye laterales traseras y de cortina) y VSC.',
        'TPMS, asistente en pendiente, freno de estacionamiento electrónico y Auto Hold.',
        'Anclajes ISOFIX, ABS + EBD + BA y luces diurnas LED.',
      ],
    },
    pt: {
      summary:
        'SUV urbano compacto na plataforma TNGA com motor 2.0L aspirado (126 kW / 171 cv) e câmbio CVT de 10 marchas, com destaque para os 10 airbags de série.',
      comfort: [
        'Dimensões: 4.390 × 1.795 × 1.565 mm; entre-eixos: 2.640 mm (5 lugares).',
        'Bancos em tecido, ajuste manual de 6 vias para o motorista e banco traseiro 60/40.',
        'Vidros elétricos, ar-condicionado manual e visor de informações de 4,2".',
        'Volante multifuncional com ajuste em 4 direções e limpador traseiro.',
      ],
      performance: [
        'Motor 2.0L L4 aspirado: 126 kW (171 cv) / 205 N·m.',
        'Câmbio Direct Shift-CVT (10 marchas simuladas), tração dianteira.',
        'Consumo WLTC de ~5,95 L/100 km com tanque de 50 L.',
        'Suspensão dianteira McPherson e traseira multilink independente com Start-Stop.',
      ],
      safetyTech: [
        '10 airbags de série (incluindo laterais traseiros e cortina) e VSC.',
        'TPMS, assistente de rampa, freio eletrônico e Auto Hold.',
        'Fixação ISOFIX, ABS + EBD + BA e luzes diurnas em LED.',
      ],
    },
    en: {
      summary:
        'Urban TNGA compact crossover with a 2.0L naturally aspirated engine (126 kW / 171 hp) and Direct Shift-CVT, standing out with 10 standard airbags.',
      comfort: [
        'Dimensions: 4,390 × 1,795 × 1,565 mm; wheelbase 2,640 mm (5 seats).',
        'Fabric upholstery, 6-way manual driver seat, and 60/40 split-folding rear seats.',
        'Power windows, manual A/C, and 4.2" driver info display.',
        '4-way adjustable multifunction steering wheel and rear wiper.',
      ],
      performance: [
        '2.0L inline-4 naturally aspirated: 126 kW (171 hp) / 205 N·m.',
        '10-speed simulated Direct Shift-CVT, FWD layout.',
        '~5.95 L/100 km WLTC fuel consumption, 50 L fuel tank.',
        'Front McPherson strut, rear multi-link independent suspension, and Start-Stop.',
      ],
      safetyTech: [
        '10 standard airbags (including rear side and curtain airbags) plus VSC.',
        'TPMS, hill-start assist, electronic parking brake, and Auto Hold.',
        'ISOFIX child-seat anchors, ABS + EBD + BA, and LED daytime running lights.',
      ],
    },
  },
};
