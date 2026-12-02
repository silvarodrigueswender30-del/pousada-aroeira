// Mapa centralizado de mídia (fotos provisórias neutras da Paleta A)
// Para trocar pelas fotos reais do dono, basta preencher `src` com o caminho em /media/...

export interface MediaSlot {
  id: string;
  label: string;
  aspect: "16/9" | "4/3" | "1/1" | "16/10";
  tone: "verde" | "terra" | "oliva" | "areia";
  src?: string;
  alt: string;
}

export const MEDIA_SLOTS: Record<string, MediaSlot> = {
  heroMain: {
    id: "hero-main",
    label: "FOTO: Fachada iluminada ao entardecer da Pousada Recanto da Aroeira",
    aspect: "16/9",
    tone: "verde",
    src: "/images/hero/hero-desktop-1920.webp",
    alt: "Fachada iluminada ao entardecer e pátio interno da Pousada Recanto da Aroeira com vegetação tropical em primeiro plano, Ubatuba - SP",
  },
  suiteCasal: {
    id: "suite-casal",
    label: "FOTO: Suíte Casal com cama arrumada e luz natural",
    aspect: "4/3",
    tone: "terra",
    alt: "Suíte Casal da Pousada Recanto da Aroeira em Ubatuba",
  },
  suite4p: {
    id: "suite-4p",
    label: "FOTO: Suíte para até 4 pessoas mostrando a disposição das camas",
    aspect: "4/3",
    tone: "oliva",
    alt: "Suíte para até 4 pessoas na Pousada Recanto da Aroeira",
  },
  apto10p: {
    id: "apto-10p",
    label: "FOTO: Apartamento amplo para até 10 pessoas",
    aspect: "4/3",
    tone: "verde",
    alt: "Apartamento para até 10 pessoas na Pousada Recanto da Aroeira",
  },
  reservaDireta: {
    id: "reserva-direta",
    label: "FOTO: Pátio externo com mesa de madeira e estacionamento privativo",
    aspect: "4/3",
    tone: "terra",
    alt: "Pátio externo da Pousada Recanto da Aroeira no Perequê-Açu",
  },
  estadiaPasso1: {
    id: "estadia-passo-1",
    label: "FOTO: Recepção e área externa organizada da pousada",
    aspect: "4/3",
    tone: "verde",
    alt: "Área externa da Pousada Recanto da Aroeira",
  },
  estadiaPasso2: {
    id: "estadia-passo-2",
    label: "FOTO: Estacionamento privativo no local",
    aspect: "4/3",
    tone: "terra",
    alt: "Estacionamento privativo da Pousada Recanto da Aroeira",
  },
  estadiaPasso3: {
    id: "estadia-passo-3",
    label: "FOTO: Detalhe de quarto limpo com TV, frigobar fechado e ventilador",
    aspect: "4/3",
    tone: "oliva",
    alt: "Comodidades dos quartos da Pousada Recanto da Aroeira",
  },
  estadiaPasso4: {
    id: "estadia-passo-4",
    label: "FOTO: Praia do Perequê-Açu em dia de sol",
    aspect: "4/3",
    tone: "verde",
    alt: "Praia do Perequê-Açu em Ubatuba, próxima à pousada",
  },
  galeriaDestaque1: {
    id: "galeria-1",
    label: "FOTO: Praia do Perequê-Açu — faixa de areia e mar calmo",
    aspect: "16/9",
    tone: "verde",
    alt: "Praia do Perequê-Açu em Ubatuba - SP",
  },
  galeriaDestaque2: {
    id: "galeria-2",
    label: "FOTO: Pátio externo com mesa de madeira na pousada",
    aspect: "16/9",
    tone: "terra",
    alt: "Pátio externo da Pousada Recanto da Aroeira",
  },
  galeriaDestaque3: {
    id: "galeria-3",
    label: "FOTO: Apartamento para grupos de até 10 pessoas",
    aspect: "16/9",
    tone: "oliva",
    alt: "Apartamento amplo para grupos na Pousada Recanto da Aroeira",
  },
  galeriaThumb1: {
    id: "galeria-thumb-1",
    label: "FOTO: Fachada da pousada na Rua Praia do Puruba, 342",
    aspect: "4/3",
    tone: "terra",
    alt: "Fachada da Pousada Recanto da Aroeira no Perequê-Açu",
  },
  galeriaThumb2: {
    id: "galeria-thumb-2",
    label: "FOTO: Suíte organizada e limpa para famílias",
    aspect: "4/3",
    tone: "oliva",
    alt: "Suíte familiar na Pousada Recanto da Aroeira",
  },
  ctaFinalBg: {
    id: "cta-final-bg",
    label: "FOTO: Entardecer na Praia do Perequê-Açu ou pátio iluminado",
    aspect: "16/9",
    tone: "verde",
    alt: "Entardecer próximo à Pousada Recanto da Aroeira em Ubatuba",
  },
};
