export interface GaleriaFoto {
  src: string;
  alt: string;
  pos?: string;
}

export interface AcomodacaoDetalhe {
  slug: string;
  titulo: string;
  subtitulo: string;
  categoriaLabel: string;
  capacidadeTexto: string;
  maxHospedes: number;
  defaultHospedes: number;
  descricao: string;
  destaqueResumo: string;
  comodidades: string[];
  beneficiosPousada: {
    titulo: string;
    detalhe: string;
  }[];
  fotos: GaleriaFoto[];
  waMensagemBase: string;
}

export const ACOMODACOES_DETALHES: AcomodacaoDetalhe[] = [
  {
    slug: "fachada-patio",
    titulo: "Fachada & Pátio",
    subtitulo: "Estacionamento privativo no local · Perequê-Açu, Ubatuba",
    categoriaLabel: "Estrutura da Pousada",
    capacidadeTexto: "Casais, famílias e grupos (até 10 hóspedes)",
    maxHospedes: 10,
    defaultHospedes: 2,
    descricao:
      "Chegada prática em rua residencial tranquila no Perequê-Açu, com pátio interno fechado, estacionamento privativo no próprio endereço e acesso fácil a pé à Praia do Perequê-Açu, mercado e lojas do bairro.",
    destaqueResumo:
      "Ambiente familiar, seguro e organizado desde a entrada — ideal para estacionar o carro com tranquilidade e aproveitar Ubatuba a pé ou de carro.",
    comodidades: [
      "Estacionamento privativo no local",
      "Pátio interno fechado e iluminado",
      "Wi-Fi gratuito em toda a pousada",
      "Atendimento familiar direto com os anfitriões",
      "Perto de mercado, lojas e da praia",
      "Nota máxima 5,0 no Google Maps",
    ],
    beneficiosPousada: [
      {
        titulo: "Estacionamento privativo",
        detalhe: "Vaga no próprio pátio fechado da pousada para viajar com tranquilidade.",
      },
      {
        titulo: "Localização prática no bairro",
        detalhe: "A poucos passos de mercado, lojas e da Praia do Perequê-Açu.",
      },
      {
        titulo: "Atendimento familiar próximo",
        detalhe: "Contato direto com os anfitriões pelo WhatsApp, sem intermediários.",
      },
      {
        titulo: "Limpeza elogiada 5,0 ★",
        detalhe: "Organização e cuidado reconhecidos em 100% das avaliações no Google.",
      },
    ],
    fotos: [
      {
        src: "/images/estadia/pousada.webp",
        alt: "Fachada iluminada e área externa da Pousada Recanto da Aroeira no Perequê-Açu",
        pos: "object-[52%_48%]",
      },
      {
        src: "/images/estadia/pousada-noite.webp",
        alt: "Pátio interno iluminado à noite na Pousada Recanto da Aroeira",
        pos: "object-[52%_42%]",
      },
      {
        src: "/images/quartos/quarto-09.webp",
        alt: "Pátio com mesa de madeira rústica e acesso às acomodações",
        pos: "object-[50%_50%]",
      },
      {
        src: "/images/acomodacoes/card-1.webp",
        alt: "Vista externa da Pousada Recanto da Aroeira em Ubatuba",
        pos: "object-[50%_48%]",
      },
    ],
    waMensagemBase:
      "Olá! Vi a página da Fachada & Pátio e gostaria de consultar disponibilidade na Pousada Recanto da Aroeira.",
  },
  {
    slug: "area-gourmet",
    titulo: "Área Gourmet",
    subtitulo: "Churrasqueira e mesa de madeira para convivência · Perequê-Açu",
    categoriaLabel: "Espaço de Convivência",
    capacidadeTexto: "Espaço compartilhado para hóspedes",
    maxHospedes: 10,
    defaultHospedes: 4,
    descricao:
      "Área coberta ao lado do pátio com churrasqueira de tijolos, pia de apoio, armário e mesa rústica de madeira com bancos — perfeita para reunir a família ou amigos depois da praia em Ubatuba.",
    destaqueResumo:
      "Espaço acolhedor e bem cuidado para refeições em grupo, café sem pressa e fim de tarde tranquilo dentro da própria pousada.",
    comodidades: [
      "Churrasqueira coberta de tijolos",
      "Mesa grande de madeira com bancos",
      "Pia e bancada de apoio",
      "Área coberta iluminada à noite",
      "Wi-Fi gratuito",
      "Estacionamento privativo no local",
    ],
    beneficiosPousada: [
      {
        titulo: "Convivência após a praia",
        detalhe: "Mesa ampla de madeira e churrasqueira coberta no pátio da pousada.",
      },
      {
        titulo: "Ambiente familiar e tranquilo",
        detalhe: "Clima acolhedor ideal para famílias e grupos que gostam de praticidade.",
      },
      {
        titulo: "Mercado a poucos passos",
        detalhe: "Facilidade para comprar mantimentos no próprio bairro Perequê-Açu.",
      },
      {
        titulo: "Reserva direta sem taxas",
        detalhe: "Consulte disponibilidade de uso e datas diretamente pelo WhatsApp.",
      },
    ],
    fotos: [
      {
        src: "/images/quartos/quarto-01.webp",
        alt: "Área gourmet coberta com churrasqueira de tijolos e mesa de madeira",
        pos: "object-[52%_50%]",
      },
      {
        src: "/images/quartos/quarto-09.webp",
        alt: "Mesa rústica de madeira e vista para o pátio da pousada",
        pos: "object-[50%_50%]",
      },
      {
        src: "/images/estadia/pousada-noite.webp",
        alt: "Área gourmet iluminada ao entardecer na Pousada Recanto da Aroeira",
        pos: "object-[75%_45%]",
      },
      {
        src: "/images/acomodacoes/card-2.webp",
        alt: "Churrasqueira e espaço gourmet da Pousada Recanto da Aroeira",
        pos: "object-[52%_52%]",
      },
    ],
    waMensagemBase:
      "Olá! Gostaria de saber sobre a Área Gourmet e consultar disponibilidade de datas na Pousada Recanto da Aroeira.",
  },
  {
    slug: "varanda-apartamento",
    titulo: "Varanda & Apartamento",
    subtitulo: "Para grupos e famílias · Até 10 hóspedes · Perequê-Açu",
    categoriaLabel: "Grupos & Famílias Grandes",
    capacidadeTexto: "Até 10 hóspedes",
    maxHospedes: 10,
    defaultHospedes: 6,
    descricao:
      "Opção espaçosa para reunir toda a família ou grupo de amigos em Ubatuba no mesmo endereço. Conta com varanda coberta ventilada com mesa de refeições, dormitórios amplos com camas de casal e beliches, frigobar, banheiro privativo com box e vista aberta para o bairro.",
    destaqueResumo:
      "Conforto, espaço e economia para grupos de até 10 pessoas ficarem juntos com estacionamento privativo e atendimento familiar.",
    comodidades: [
      "Acomoda grupos de até 10 hóspedes",
      "Varanda coberta com mesa e cadeiras",
      "Camas de casal e beliches",
      "Banheiros com box de vidro",
      "Frigobar, TV e ventilador",
      "Wi-Fi gratuito e estacionamento privativo",
    ],
    beneficiosPousada: [
      {
        titulo: "Todo o grupo reunido",
        detalhe: "Capacidade para até 10 hóspedes no mesmo apartamento, com varanda privativa.",
      },
      {
        titulo: "Estacionamento privativo",
        detalhe: "Praticidade para quem viaja em família ou em mais de um carro.",
      },
      {
        titulo: "Limpeza e organização 5,0 ★",
        detalhe: "Ambientes preparados com cuidado e elogiados pelos hóspedes no Google.",
      },
      {
        titulo: "Orçamento direto no WhatsApp",
        detalhe: "Valores transparentes por quantidade de hóspedes e diárias, sem taxas de OTA.",
      },
    ],
    fotos: [
      {
        src: "/images/quartos/quarto-02.webp",
        alt: "Varanda coberta com mesa de madeira e vista aberta do apartamento",
        pos: "object-[50%_50%]",
      },
      {
        src: "/images/quartos/quarto-12.webp",
        alt: "Dormitório amplo com cama de casal, beliche, frigobar e acesso ao banheiro",
        pos: "object-[50%_50%]",
      },
      {
        src: "/images/quartos/quarto-14.webp",
        alt: "Quarto família com cama de casal, beliche de madeira e frigobar",
        pos: "object-[50%_50%]",
      },
      {
        src: "/images/quartos/quarto-13.webp",
        alt: "Quarto iluminado com cama de casal e janela com vista para a serra",
        pos: "object-[50%_50%]",
      },
      {
        src: "/images/quartos/quarto-06.webp",
        alt: "Banheiro limpo e organizado com pia, espelho e box de vidro",
        pos: "object-[50%_50%]",
      },
      {
        src: "/images/quartos/quarto-07.webp",
        alt: "Segundo ângulo de banheiro com box blindex e acabamento claro",
        pos: "object-[50%_50%]",
      },
    ],
    waMensagemBase:
      "Olá! Gostaria de consultar disponibilidade para o Apartamento até 10 pessoas na Pousada Recanto da Aroeira.",
  },
  {
    slug: "suite-casal",
    titulo: "Suíte Casal",
    subtitulo: "Para 2 pessoas · Frigobar, TV e banheiro privativo",
    categoriaLabel: "Suítes Privativas",
    capacidadeTexto: "Para 2 pessoas (opções para até 4 pessoas sob consulta)",
    maxHospedes: 4,
    defaultHospedes: 2,
    descricao:
      "Suíte privativa limpa, prática e acolhedora para casais descansarem após curtir as praias de Ubatuba. Equipada com cama de casal, TV, frigobar, ventilador, suporte para roupas e banheiro privativo com box.",
    destaqueResumo:
      "Ideal para casais que valorizam limpeza impecável, silêncio para descansar, estacionamento no local e localização prática no Perequê-Açu.",
    comodidades: [
      "Cama de casal confortável",
      "Banheiro privativo com box de vidro",
      "TV e frigobar no quarto",
      "Ventilador de parede",
      "Wi-Fi gratuito",
      "Estacionamento privativo no local",
    ],
    beneficiosPousada: [
      {
        titulo: "Limpeza elogiada 5,0 ★",
        detalhe: "Quarto e banheiro higienizados com padrão reconhecido no Google Maps.",
      },
      {
        titulo: "Tudo o que você precisa",
        detalhe: "Frigobar, TV, ventilador, arara de roupas e banheiro privativo.",
      },
      {
        titulo: "Perto da praia e do comércio",
        detalhe: "Fácil acesso a pé à Praia do Perequê-Açu, mercado e lojas do bairro.",
      },
      {
        titulo: "Reserva direta sem taxas",
        detalhe: "Fale direto com os anfitriões no WhatsApp e receba o orçamento na hora.",
      },
    ],
    fotos: [
      {
        src: "/images/quartos/quarto-03.webp",
        alt: "Suíte casal com cama, arara de madeira, frigobar, ventilador e banheiro privativo",
        pos: "object-[50%_50%]",
      },
      {
        src: "/images/quartos/quarto-11.webp",
        alt: "Vista interna da suíte casal com TV e frigobar",
        pos: "object-[50%_50%]",
      },
      {
        src: "/images/quartos/quarto-04.webp",
        alt: "Suíte com porta de vidro e acesso direto ao pátio",
        pos: "object-[50%_50%]",
      },
      {
        src: "/images/quartos/quarto-10.webp",
        alt: "Suíte com cama de casal, TV, ventilador e banheiro privativo",
        pos: "object-[50%_50%]",
      },
      {
        src: "/images/quartos/quarto-08.webp",
        alt: "Quarto privativo de casal com janela e criado-mudo",
        pos: "object-[50%_50%]",
      },
      {
        src: "/images/quartos/quarto-06.webp",
        alt: "Banheiro privativo com pia, armário espelhado e box de vidro",
        pos: "object-[50%_50%]",
      },
    ],
    waMensagemBase:
      "Olá! Gostaria de consultar disponibilidade para a Suíte Casal na Pousada Recanto da Aroeira.",
  },
];

export const FAQ_GERAL_DETALHE = [
  {
    pergunta: "Como funciona a reserva direta na Pousada Recanto da Aroeira?",
    resposta:
      "Você escolhe as datas desejadas e o número de hóspedes aqui na página e envia direto pelo WhatsApp (12) 99159-7060. A equipe da pousada confirma a disponibilidade e passa o orçamento transparente na hora, sem taxas de plataformas intermediárias.",
  },
  {
    pergunta: "A pousada possui estacionamento privativo e Wi-Fi gratuito?",
    resposta:
      "Sim. Todas as categorias contam com estacionamento privativo no próprio pátio fechado da pousada e Wi-Fi gratuito.",
  },
  {
    pergunta: "Onde a pousada fica localizada em Ubatuba?",
    resposta:
      "Estamos na Rua Praia do Puruba, 342, no bairro Perequê-Açu, em Ubatuba - SP (CEP 11695-328) — em rua tranquila perto da Praia do Perequê-Açu, mercado e lojas.",
  },
  {
    pergunta: "Como funcionam os horários de check-in, check-out e pets?",
    resposta:
      "Os horários de chegada e saída, além da política para pets e detalhes específicos da unidade, são combinados diretamente no WhatsApp antes da confirmação da sua reserva.",
  },
];

export function getAcomodacaoBySlug(slug: string): AcomodacaoDetalhe | undefined {
  return ACOMODACOES_DETALHES.find((item) => item.slug === slug);
}
