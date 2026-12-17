/* Dados da Loja CCC — Preços base em USD + conversão para Metical (MZN) */
const LOJA_TAXA_MZN = 63.9; // ajusta quando quiseres

const LOJA_CATEGORIAS = [
  ["todos", "Todos"],
  ["dji", "DJI"],
  ["iniciantes", "Iniciantes (E88 / E99)"],
  ["brushless", "Brushless & GPS"],
  ["radios_oculos", "Rádios & Óculos FPV"],
  ["baterias", "Baterias (1S–6S)"],
  ["helices", "Hélices"],
  ["solda_oficina", "Solda & Ferramentas"],
  ["campo", "Campo & Transporte"]
];

const LOJA_PRODUTOS = [
  /* --- DJI --- */
  {
    id: "dji-mini-2",
    cat: "dji",
    catNome: "DJI",
    precoUsd: 299,
    img: "assets/loja-dji-mini-2.jpg",
    nome: "DJI Mini 2",
    desc: "Leve e compacto, excelente para viagens, filmagens aéreas e treino com estabilização.",
    aliUrl: ""
  },
  {
    id: "dji-mini-3",
    cat: "dji",
    catNome: "DJI",
    precoUsd: 439,
    img: "assets/loja-dji-mini-3.jpg",
    nome: "DJI Mini 3",
    desc: "Boa autonomia e captação de imagem estável num formato portátil.",
    aliUrl: ""
  },
  {
    id: "dji-mini-4k",
    cat: "dji",
    catNome: "DJI",
    precoUsd: 299,
    img: "assets/loja-dji-mini-4k.jpg",
    nome: "DJI Mini 4K",
    desc: "Opção acessível da linha DJI com vídeo estável para iniciantes e criadores.",
    aliUrl: ""
  },
  {
    id: "dji-rc-n1",
    cat: "dji",
    catNome: "DJI",
    precoUsd: 75,
    img: "assets/loja-dji-rc-n1.jpg",
    nome: "Comando DJI RC-N1",
    desc: "Controlo remoto compatível com modelos DJI compatíveis com o suporte para telemóvel.",
    aliUrl: ""
  },

  /* --- INICIANTES --- */
  {
    id: "e99-drone",
    cat: "iniciantes",
    catNome: "Iniciantes (E88 / E99)",
    precoUsd: 18.09,
    img: "assets/loja-e99.jpg",
    nome: "Drone E99 Dual Camera Dobrável",
    desc: "Modelo económico e dobrável para primeiros voos e treino básico.",
    aliUrl: ""
  },
  {
    id: "e88-pro",
    cat: "iniciantes",
    catNome: "Iniciantes (E88 / E99)",
    precoUsd: 14.93,
    img: "assets/loja-e88-pro.jpg",
    nome: "Drone E88 Pro Dobrável",
    desc: "Barato e leve, ideal para aprender comandos iniciais em espaços abertos ou calmos.",
    aliUrl: ""
  },
  {
    id: "yl19-drone",
    cat: "iniciantes",
    catNome: "Iniciantes (E88 / E99)",
    precoUsd: 16.12,
    img: "assets/loja-yl19.jpg",
    nome: "Drone YL19 Dobrável",
    desc: "Compacto e simples para treinos iniciais de pilotagem.",
    aliUrl: ""
  },

  /* --- BRUSHLESS & GPS --- */
  {
    id: "p7-max-gps",
    cat: "brushless",
    catNome: "Brushless & GPS",
    precoUsd: 406.46,
    img: "assets/loja-p7-max.jpg",
    nome: "P7 MAX RC GPS Brushless",
    desc: "Motores brushless, GPS e estabilização para voos mais estáveis.",
    aliUrl: ""
  },
  {
    id: "xt606-max",
    cat: "brushless",
    catNome: "Brushless & GPS",
    precoUsd: 94.29,
    img: "assets/loja-xt606-max.jpg",
    nome: "XT606 MAX GPS Brushless",
    desc: "Drone brushless com comando com ecrã e funções de posicionamento.",
    aliUrl: ""
  },
  {
    id: "z906-brushless",
    cat: "brushless",
    catNome: "Brushless & GPS",
    precoUsd: 68.39,
    img: "assets/loja-z906.jpg",
    nome: "Drone Z906 Brushless",
    desc: "Motores brushless mais resistentes para treino com melhor resposta ao vento leve.",
    aliUrl: ""
  },
  {
    id: "s159-gps",
    cat: "brushless",
    catNome: "Brushless & GPS",
    precoUsd: 52.69,
    img: "assets/loja-s159.jpg",
    nome: "S159 GPS Brushless",
    desc: "Modelo brushless com GPS e retorno automático.",
    aliUrl: ""
  },

  /* --- RÁDIOS & ÓCULOS FPV --- */
  {
    id: "radiomaster-pocket",
    cat: "radios_oculos",
    catNome: "Rádios & Óculos FPV",
    precoUsd: 65,
    img: "assets/loja-radiomaster-pocket.jpg",
    nome: "Rádio RadioMaster Pocket",
    desc: "Rádio compacto e leve, muito prático para simuladores e treinos RC/FPV.",
    aliUrl: ""
  },
  {
    id: "frsky-taranis",
    cat: "radios_oculos",
    catNome: "Rádios & Óculos FPV",
    precoUsd: 120,
    img: "assets/loja-frsky-taranis.jpg",
    nome: "Rádio FrSky Taranis",
    desc: "Rádio clássico da linha FrSky para pilotagem RC e prática em simulador.",
    aliUrl: ""
  },
  {
    id: "eachine-ev800d",
    cat: "radios_oculos",
    catNome: "Rádios & Óculos FPV",
    precoUsd: 85,
    img: "assets/loja-eachine-ev800d.jpg",
    nome: "Óculos Box Eachine EV800D",
    desc: "Óculos estilo box 5.8GHz, bastante usados para iniciação e acompanhamento.",
    aliUrl: ""
  },
  {
    id: "fatshark-box-goggles",
    cat: "radios_oculos",
    catNome: "Rádios & Óculos FPV",
    precoUsd: 189,
    img: "assets/loja-fatshark-box.jpg",
    nome: "Óculos Box FatShark",
    desc: "Óculos estilo box da FatShark para visualização em tempo real.",
    aliUrl: ""
  },

  /* --- BATERIAS POR CÉLULAS (1S, 2S, 3S, 4S, 6S) --- */
  {
    id: "bat-1s",
    cat: "baterias",
    catNome: "Baterias",
    celulas: "1S",
    precoUsd: 8,
    img: "assets/loja-bat-1s.jpg",
    nome: "Bateria 1S (1 Célula — 3.7V / 4.2V HV)",
    desc: "Para micro drones e treinos leves de curta duração.",
    aliUrl: ""
  },
  {
    id: "bat-2s",
    cat: "baterias",
    catNome: "Baterias",
    celulas: "2S",
    precoUsd: 13,
    img: "assets/loja-bat-2s.jpg",
    nome: "Bateria 2S (2 Células — 7.4V / 8.4V HV)",
    desc: "Ideal para modelos pequenos e treinos intermediários.",
    aliUrl: ""
  },
  {
    id: "bat-3s",
    cat: "baterias",
    catNome: "Baterias",
    celulas: "3S",
    precoUsd: 21,
    img: "assets/loja-bat-3s.jpg",
    nome: "Bateria 3S (3 Células — 11.1V)",
    desc: "Muito comum em montagens e equipamentos de maior potência.",
    aliUrl: ""
  },
  {
    id: "bat-4s",
    cat: "baterias",
    catNome: "Baterias",
    celulas: "4S",
    precoUsd: 29,
    img: "assets/loja-bat-4s.jpg",
    nome: "Bateria 4S (4 Células — 14.8V)",
    desc: "Para maior descarga e desempenho em voo.",
    aliUrl: ""
  },
  {
    id: "bat-6s",
    cat: "baterias",
    catNome: "Baterias",
    celulas: "6S",
    precoUsd: 42,
    img: "assets/loja-bat-6s.jpg",
    nome: "Bateria 6S (6 Células — 22.2V)",
    desc: "Para plataformas de alta tensão e maior exigência energética.",
    aliUrl: ""
  },

  /* --- HÉLICES --- */
  {
    id: "helices-reposicao",
    cat: "helices",
    catNome: "Hélices",
    precoUsd: 9.5,
    img: "assets/loja-helices.jpg",
    nome: "Hélices de Reposição",
    desc: "Pares de hélices sobressalentes para substituição rápida.",
    aliUrl: ""
  },

  /* --- SOLDA & FERRAMENTAS --- */
  {
    id: "ferro-solda-portatil",
    cat: "solda_oficina",
    catNome: "Solda & Ferramentas",
    precoUsd: 45,
    img: "assets/loja-ferro-solda.jpg",
    nome: "Ferro de Solda Portátil",
    desc: "Para reparações, conectores e manutenção eletrónica.",
    aliUrl: ""
  },
  {
    id: "estanho-fluxo-solda",
    cat: "solda_oficina",
    catNome: "Solda & Ferramentas",
    precoUsd: 12,
    img: "assets/loja-solda-kit.jpg",
    nome: "Estanho, Fluxo e Malha de Solda",
    desc: "Materiais essenciais para soldagem e revisão de ligações.",
    aliUrl: ""
  },
  {
    id: "chaves-manutencao",
    cat: "solda_oficina",
    catNome: "Solda & Ferramentas",
    precoUsd: 15,
    img: "assets/loja-chaves.jpg",
    nome: "Chaves de Precisão / Sextavadas",
    desc: "Ferramentas para montagem e manutenção de estruturas e motores.",
    aliUrl: ""
  },

  /* --- CAMPO & TRANSPORTE --- */
  {
    id: "cadeira-dobravel",
    cat: "campo",
    catNome: "Campo & Transporte",
    precoUsd: 22,
    img: "assets/loja-cadeira.jpg",
    nome: "Cadeira Dobrável de Campo / Praia",
    desc: "Prática para levar a treinos, pistas e atividades ao ar livre.",
    aliUrl: ""
  },
  {
    id: "mala-mochila-transporte",
    cat: "campo",
    catNome: "Campo & Transporte",
    precoUsd: 39,
    img: "assets/loja-mochila.jpg",
    nome: "Mochila / Mala de Transporte",
    desc: "Para organizar e transportar equipamento com segurança.",
    aliUrl: ""
  }
];
