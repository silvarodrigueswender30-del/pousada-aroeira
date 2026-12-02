// Dados estruturados das acomodações (prontos para futura expansão em subpáginas /acomodacoes/[slug])
// Fonte estrita: 01-estrategia/tabela-afirmacoes-factuais.md (F-11, F-12)

export interface Acomodacao {
  slug: string;
  nome: string;
  capacidade: string;
  tag: string;
  resumo: string;
  mediaKey: "suiteCasal" | "suite4p" | "apto10p";
  comodidadesConfirmadas: string[];
  pendenteRevisao: string;
  waMessage: string;
}

export const ACOMODACOES: Acomodacao[] = [
  {
    slug: "suite-casal",
    nome: "Suíte Casal",
    capacidade: "Para 2 pessoas",
    tag: "CASAL · PEREQUÊ-AÇU",
    resumo:
      "Ambiente limpo, organizado e acolhedor para casais descansarem perto da Praia do Perequê-Açu e do comércio local.",
    mediaKey: "suiteCasal",
    comodidadesConfirmadas: ["Wi-Fi gratuito", "Estacionamento privativo", "TV", "Frigobar", "Ventilador"],
    pendenteRevisao: "Confirmar se há ar-condicionado e quantidade exata de suítes casal.",
    waMessage: "Olá! Gostaria de consultar disponibilidade para a Suíte Casal na Pousada Recanto da Aroeira.",
  },
  {
    slug: "suite-familia-4p",
    nome: "Suíte até 4 pessoas",
    capacidade: "Até 4 pessoas",
    tag: "FAMÍLIAS · ATÉ 4 HÓSPEDES",
    resumo:
      "Praticidade e conforto para famílias que buscam localização tranquila no Perequê-Açu, com mercado e lojas a poucos passos.",
    mediaKey: "suite4p",
    comodidadesConfirmadas: ["Wi-Fi gratuito", "Estacionamento privativo", "TV", "Frigobar", "Ventilador"],
    pendenteRevisao: "Confirmar configuração exata das camas e climatização da suíte 4p.",
    waMessage: "Olá! Gostaria de consultar disponibilidade para a Suíte até 4 pessoas na Pousada Recanto da Aroeira.",
  },
  {
    slug: "apartamento-10p",
    nome: "Apartamento até 10 pessoas",
    capacidade: "Até 10 pessoas",
    tag: "GRUPOS & FAMÍLIAS GRANDES",
    resumo:
      "Opção espaçosa para reunir família grande ou amigos em Ubatuba no mesmo endereço, com estacionamento privativo no local.",
    mediaKey: "apto10p",
    comodidadesConfirmadas: ["Wi-Fi gratuito", "Estacionamento privativo", "Espaço para grupos até 10p"],
    pendenteRevisao: "Confirmar nº de quartos/banheiros e se inclui cozinha/quitinete equipada.",
    waMessage: "Olá! Gostaria de consultar disponibilidade para o Apartamento até 10 pessoas na Pousada Recanto da Aroeira.",
  },
];

export const COMODIDADES_MATRIZ = [
  { num: "01", label: "Wi-Fi gratuito na pousada", confirmado: true },
  { num: "02", label: "Estacionamento privativo no local", confirmado: true },
  { num: "03", label: "TV e frigobar nas suítes", confirmado: true },
  { num: "04", label: "Ventilador de parede", confirmado: true },
  { num: "05", label: "Pátio externo com mesa de madeira", confirmado: true },
  { num: "06", label: "Atendimento familiar direto", confirmado: true },
  { num: "07", label: "Perto da praia, mercado e lojas", confirmado: true },
  { num: "08", label: "Opções para casais, famílias e grupos (até 10p)", confirmado: true },
  { num: "09", label: "Reserva direta pelo WhatsApp", confirmado: true },
];

export const DEPOIMENTOS_REAIS = [
  {
    texto: "O Pedro e a esposa são maravilhosos, atenciosos. Lugar super limpo e acolhedor, próximo de mercado, lojas e praia.",
    autor: "Avaliações verificadas no Google Maps",
    detalhe: "Nota 5,0 ★ · Perequê-Açu, Ubatuba",
  },
];

export const ETAPAS_FAQ = [
  {
    num: "01",
    titulo: "Como reservar direto pelo WhatsApp",
    tagDireita: "Atendimento direto",
    mediaKey: "estadiaPasso1" as const,
    descricao:
      "Envie as datas desejadas e o número de hóspedes pelo WhatsApp (12) 99159-7060. Confirmamos a categoria ideal — suíte casal, suíte para até 4 pessoas ou apartamento para até 10 pessoas — sem intermediários.",
    meta1Label: "CANAL DIRETO",
    meta1Val: "WhatsApp (12) 99159-7060",
    meta2Label: "ACOMODAÇÕES",
    meta2Val: "2, 4 ou até 10 hóspedes",
    pendente: "Confirmar se o atendimento 24h informado na bio do Instagram segue ativo.",
  },
  {
    num: "02",
    titulo: "Estacionamento, chegada e localização",
    tagDireita: "Perequê-Açu",
    mediaKey: "estadiaPasso2" as const,
    descricao:
      "A pousada fica na Rua Praia do Puruba, 342, no bairro Perequê-Açu em Ubatuba-SP, com estacionamento privativo no local e acesso fácil a mercado, lojas e à Praia do Perequê-Açu.",
    meta1Label: "ENDEREÇO",
    meta1Val: "R. Praia do Puruba, 342",
    meta2Label: "ESTACIONAMENTO",
    meta2Val: "Privativo no local",
    pendente: "Confirmar horários oficiais de check-in e check-out e distância exata a pé (400 m ou 600 m).",
  },
  {
    num: "03",
    titulo: "Estrutura dos quartos e comodidades",
    tagDireita: "Wi-Fi & conforto",
    mediaKey: "estadiaPasso3" as const,
    descricao:
      "As acomodações contam com Wi-Fi gratuito, TV, frigobar, ventilador e pátio externo com mesa de madeira. Para detalhes sobre cozinha/quitinete, ar-condicionado ou café da manhã, consulte no WhatsApp.",
    meta1Label: "INCLUSO",
    meta1Val: "Wi-Fi e estacionamento",
    meta2Label: "LIMPEZA",
    meta2Val: "Destaque nas avaliações 5★",
    pendente: "Confirmar café da manhã (incluso ou não), unidades com ar-condicionado e cozinha.",
  },
  {
    num: "04",
    titulo: "Política de pets e grupos grandes",
    tagDireita: "Sob consulta",
    mediaKey: "estadiaPasso4" as const,
    descricao:
      "Recebemos casais, famílias e grupos de até 10 pessoas no apartamento amplo. Para hospedagem com pets ou necessidades específicas do seu grupo, consulte diretamente pelo WhatsApp antes de confirmar.",
    meta1Label: "GRUPOS",
    meta1Val: "Apartamento até 10 pessoas",
    meta2Label: "PETS",
    meta2Val: "Sob consulta no WhatsApp",
    pendente: "Confirmar regra exata de pets (porte permitido e eventual taxa).",
  },
];
