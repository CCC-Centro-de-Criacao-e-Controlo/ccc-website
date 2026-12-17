/* Dados da Loja CCC — Catálogo completo com links individuais de afiliado */
const LOJA_CATEGORIAS = [
  ["todos", "Todos"],
  ["dji", "DJI"],
  ["iniciantes", "Iniciantes (E88 / E99)"],
  ["brushless", "Brushless & GPS"],
  ["radios_oculos", "Rádios & Óculos FPV"],
  ["pecas_baterias", "Baterias & Hélices"],
  ["solda_oficina", "Solda & Ferramentas"],
  ["campo", "Campo & Transporte"]
];

const LOJA_PRODUTOS = [
  /* --- DJI --- */
  {
    id: "dji-mini-5-pro-combo",
    cat: "dji",
    catNome: "DJI",
    precoNum: 1009.99,
    preco: "$1,009.99",
    img: "assets/loja-dji-mini-5-pro.jpg",
    nome: "DJI Mini 5 Pro Fly More Combo (RC-N3)",
    desc: "Combo completo da linha DJI Mini com comando, baterias extras e bolsa de transporte.",
    aliUrl: "COLE_LINK_DJI_MINI_5_PRO"
  },
  {
    id: "dji-flip-controller",
    cat: "dji",
    catNome: "DJI",
    precoNum: 475.03,
    preco: "$475.03",
    img: "assets/loja-dji-flip.jpg",
    nome: "DJI Flip Fly With Controller",
    desc: "Design compacto com proteção de hélices e estabilidade cinematográfica.",
    aliUrl: "COLE_LINK_DJI_FLIP"
  },
  {
    id: "dji-mini-2",
    cat: "dji",
    catNome: "DJI",
    precoNum: 299.00,
    preco: "~$299.00",
    img: "assets/loja-dji-mini-2.jpg",
    nome: "DJI Mini 2",
    desc: "Leve e fiável, muito usado para filmagens aéreas, viagens e treino com estabilização.",
    aliUrl: "COLE_LINK_DJI_MINI_2"
  },
  {
    id: "dji-rc-n3-remote",
    cat: "dji",
    catNome: "DJI",
    precoNum: 75.00,
    preco: "~$75.00",
    img: "assets/loja-dji-rc-n3.jpg",
    nome: "Comando / Controle Remoto DJI RC-N3 / RC-N1",
    desc: "Comando de reposição compatível com modelos da linha DJI Mini e Air.",
    aliUrl: "COLE_LINK_DJI_REMOTE"
  },

  /* --- INICIANTES (E88 / E99 / LEVES) --- */
  {
    id: "e99-drone",
    cat: "iniciantes",
    catNome: "Iniciantes (E88 / E99)",
    precoNum: 18.09,
    preco: "$18.09",
    img: "assets/loja-e99.jpg",
    nome: "Drone E99 Dual Camera Dobrável",
    desc: "Um dos mais vendidos para começar sem gastar muito. Dobrável e fácil de guardar.",
    aliUrl: "COLE_LINK_E99"
  },
  {
    id: "e88-pro-max",
    cat: "iniciantes",
    catNome: "Iniciantes (E88 / E99)",
    precoNum: 14.93,
    preco: "$14.93",
    img: "assets/loja-e88-pro.jpg",
    nome: "Drone E88 Pro / E88PRO Dobrável",
    desc: "Modelo barato de treino para aprender comandos básicos em casa ou no quintal.",
    aliUrl: "COLE_LINK_E88_PRO"
  },
  {
    id: "yl19-foldable",
    cat: "iniciantes",
    catNome: "Iniciantes (E88 / E99)",
    precoNum: 16.12,
    preco: "$16.12",
    img: "assets/loja-yl19.jpg",
    nome: "Drone YL19 Dobrável para Iniciantes",
    desc: "Leve, com modo headless e boa opção para primeiros voos indoor e outdoor.",
    aliUrl: "COLE_LINK_YL19"
  },
  {
    id: "b9-pro-drone",
    cat: "iniciantes",
    catNome: "Iniciantes (E88 / E99)",
    precoNum: 23.79,
    preco: "$23.79",
    img: "assets/loja-b9-pro.jpg",
    nome: "Drone B9 Pro / S-X1 Dobrável",
    desc: "Fluxo ótico e câmara ajustável para treino económico.",
    aliUrl: "COLE_LINK_B9_PRO"
  },

  /* --- BRUSHLESS & GPS --- */
  {
    id: "p7-max-gps",
    cat: "brushless",
    catNome: "Brushless & GPS",
    precoNum: 406.46,
    preco: "$406.46",
    img: "assets/loja-p7-max.jpg",
    nome: "P7 MAX RC GPS Brushless 3-Axis",
    desc: "Drone brushless com GPS, retorno automático e gimbal de 3 eixos.",
    aliUrl: "COLE_LINK_P7_MAX"
  },
  {
    id: "xt606-max-gps",
    cat: "brushless",
    catNome: "Brushless & GPS",
    precoNum: 94.29,
    preco: "$94.29",
    img: "assets/loja-xt606-max.jpg",
    nome: "XT606 MAX GPS Brushless (Comando com Ecrã)",
    desc: "Vem com comando de ecrã integrado, motores brushless e estabilização tripla.",
    aliUrl: "COLE_LINK_XT606_MAX"
  },
  {
    id: "z906-brushless",
    cat: "brushless",
    catNome: "Brushless & GPS",
    precoNum: 68.39,
    preco: "$68.39",
    img: "assets/loja-z906.jpg",
    nome: "Drone Z906 5G Brushless",
    desc: "Motores brushless mais duráveis e voo mais estável contra vento leve.",
    aliUrl: "COLE_LINK_Z906"
  },
  {
    id: "z4-mini-brushless",
    cat: "brushless",
    catNome: "Brushless & GPS",
    precoNum: 72.89,
    preco: "$72.89",
    img: "assets/loja-z4-mini.jpg",
    nome: "Z4 Mini Drone Brushless Optical Flow",
    desc: "Compacto com motores brushless e câmara frontal para captação estável.",
    aliUrl: "COLE_LINK_Z4_MINI"
  },
  {
    id: "s159-gps-screen",
    cat: "brushless",
    catNome: "Brushless & GPS",
    precoNum: 52.69,
    preco: "$52.69",
    img: "assets/loja-s159.jpg",
    nome: "S159 GPS Brushless (Ecrã no Comando)",
    desc: "Retorno por GPS e controlo remoto com ecrã integrado.",
    aliUrl: "COLE_LINK_S159"
  },
  {
    id: "b10s-d6-air",
    cat: "brushless",
    catNome: "Brushless & GPS",
    precoNum: 47.70,
    preco: "$47.70",
    img: "assets/loja-b10s.jpg",
    nome: "Drone B10S / D6 Air Optical Flow",
    desc: "Estabilização por fluxo ótico e sensores frontais para voos mais seguros.",
    aliUrl: "COLE_LINK_B10S"
  },

  /* --- RÁDIOS & ÓCULOS FPV --- */
  {
    id: "frsky-taranis-radio",
    cat: "radios_oculos",
    catNome: "Rádios & Óculos FPV",
    precoNum: 115.00,
    preco: "~$115.00",
    img: "assets/loja-frsky-radio.jpg",
    nome: "Rádio Controlo FrSky / RadioMaster (Simulador & RC)",
    desc: "Excelente para treinar em simuladores no PC e pilotar drones compatíveis.",
    aliUrl: "COLE_LINK_FRSKY_RADIO"
  },
  {
    id: "eachine-ev800d-box",
    cat: "radios_oculos",
    catNome: "Rádios & Óculos FPV",
    precoNum: 85.00,
    preco: "~$85.00",
    img: "assets/loja-eachine-ev800d.jpg",
    nome: "Óculos Box Eachine EV800D (5.8GHz FPV)",
    desc: "Óculos clássicos estilo box, ecrã destacável e ótimos para iniciantes e instrutores.",
    aliUrl: "COLE_LINK_EACHINE_EV800D"
  },
  {
    id: "fatshark-scout-box",
    cat: "radios_oculos",
    catNome: "Rádios & Óculos FPV",
    precoNum: 189.00,
    preco: "~$189.00",
    img: "assets/loja-fatshark-box.jpg",
    nome: "Óculos Box FatShark (Scout / Recon)",
    desc: "Conforto e receção fiável para quem prefere o formato clássico de óculos box.",
    aliUrl: "COLE_LINK_FATSHARK_BOX"
  },

  /* --- BATERIAS & HÉLICES --- */
  {
    id: "baterias-lipo-3s-4s",
    cat: "pecas_baterias",
    catNome: "Baterias & Hélices",
    precoNum: 28.00,
    preco: "~$28.00",
    img: "assets/loja-baterias-lipo.jpg",
    nome: "Baterias LiPo Extra / Carregador B6",
    desc: "Baterias de reposição e carregador balanceador para aumentar o tempo de voo.",
    aliUrl: "COLE_LINK_BATERIAS_LIPO"
  },
  {
    id: "helices-reposicao-pack",
    cat: "pecas_baterias",
    catNome: "Baterias & Hélices",
    precoNum: 9.50,
    preco: "~$9.50",
    img: "assets/loja-helices.jpg",
    nome: "Pack de Hélices de Reposição (4 ou 8 pares)",
    desc: "Essencial para trocar rapidamente hélices partidas em treinos e quedas leves.",
    aliUrl: "COLE_LINK_HELICES"
  },

  /* --- SOLDA & FERRAMENTAS --- */
  {
    id: "ferro-solda-ts101",
    cat: "solda_oficina",
    catNome: "Solda & Ferramentas",
    precoNum: 45.00,
    preco: "~$45.00",
    img: "assets/loja-ferro-solda.jpg",
    nome: "Ferro de Solda Portátil (TS100 / TS101 / Pinecil)",
    desc: "Perfeito para manutenção de drones em oficina ou até no campo com bateria LiPo.",
    aliUrl: "COLE_LINK_FERRO_SOLDA"
  },
  {
    id: "kit-solda-estanho",
    cat: "solda_oficina",
    catNome: "Solda & Ferramentas",
    precoNum: 12.00,
    preco: "~$12.00",
    img: "assets/loja-estanho-fluxo.jpg",
    nome: "Estanho 63/37 + Fluxo + Malha Dessoldadora",
    desc: "Material básico e obrigatório para reparações elétricas e conectores XT60.",
    aliUrl: "COLE_LINK_ESTANHO_FLUXO"
  },
  {
    id: "kit-chaves-hex",
    cat: "solda_oficina",
    catNome: "Solda & Ferramentas",
    precoNum: 15.00,
    preco: "~$15.00",
    img: "assets/loja-chaves-hex.jpg",
    nome: "Kit de Chaves Sextavadas / Precisão (1.5mm - 3.0mm)",
    desc: "Chaves resistentes para desmontar braços, motores e suportes de câmara.",
    aliUrl: "COLE_LINK_CHAVES_HEX"
  },

  /* --- CAMPO & TRANSPORTE --- */
  {
    id: "cadeira-dobravel-campo",
    cat: "campo",
    catNome: "Campo & Transporte",
    precoNum: 22.00,
    preco: "~$22.00",
    img: "assets/loja-cadeira-dobravel.jpg",
    nome: "Cadeira Dobrável de Campo / Praia",
    desc: "Leve e fácil de carregar para dias de treino, provas e corridas em pista.",
    aliUrl: "COLE_LINK_CADEIRA_CAMPO"
  },
  {
    id: "mochila-transporte-drone",
    cat: "campo",
    catNome: "Campo & Transporte",
    precoNum: 39.00,
    preco: "~$39.00",
    img: "assets/loja-mochila-drone.jpg",
    nome: "Mochila / Mala Rígida para Drones e Rádio",
    desc: "Organização segura para transportar drone, comando, óculos, baterias e ferramentas.",
    aliUrl: "COLE_LINK_MOCHILA_DRONE"
  }
];
