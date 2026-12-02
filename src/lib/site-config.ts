// Configuração central — Pousada Recanto da Aroeira
// Todos os dados factuais vêm exclusivamente de 01-estrategia/tabela-afirmacoes-factuais.md

export const WHATSAPP_NUMBER = "5512991597060"; // F-05: (12) 99159-7060
export const WHATSAPP_DISPLAY = "(12) 99159-7060";

export const SITE_CONFIG = {
  brandName: "Pousada Recanto da Aroeira",
  shortName: "Recanto da Aroeira",
  neighborhood: "Perequê-Açu",
  city: "Ubatuba",
  state: "SP",
  fullAddress: "R. Praia do Puruba, 342 — Perequê-Açu, Ubatuba - SP, CEP 11695-328",
  streetAddress: "R. Praia do Puruba, 342",
  postalCode: "11695-328",
  plusCode: "HWPR+C3",
  geo: {
    lat: -23.4139,
    lng: -45.0609,
  },
  googleRating: 5.0,
  googleReviewsCount: 4,
  googleMapsUrl: "https://share.google/PUnaCshlfRWg1pBtZ",
  instagramHandle: "@pousada_recantodaaroeira",
  instagramUrl: "https://www.instagram.com/pousada_recantodaaroeira/",
  siteUrl: "https://pousadarecantodaaroeira.com.br", // domínio planejado
};

export function buildWhatsAppUrl(message: string, source?: string): string {
  const cleanMsg = source ? `${message}` : message;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(cleanMsg)}`;
}
