import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AcomodacaoDetalheClient } from "@/components/AcomodacaoDetalheClient";
import {
  ACOMODACOES_DETALHES,
  getAcomodacaoBySlug,
} from "@/data/acomodacoes-detalhes";

export function generateStaticParams() {
  return ACOMODACOES_DETALHES.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getAcomodacaoBySlug(slug);
  if (!item) {
    return { title: "Acomodação | Pousada Recanto da Aroeira" };
  }
  return {
    title: `${item.titulo} | Pousada Recanto da Aroeira — Ubatuba`,
    description: item.descricao,
    openGraph: {
      title: `${item.titulo} | Pousada Recanto da Aroeira`,
      description: item.descricao,
      images: [
        {
          url: "/og-aroeira.png",
          width: 1200,
          height: 630,
          alt: `${item.titulo} — Pousada Recanto da Aroeira`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${item.titulo} | Pousada Recanto da Aroeira`,
      description: item.descricao,
      images: ["/og-aroeira.png"],
    },
  };
}

export default async function AcomodacaoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getAcomodacaoBySlug(slug);
  if (!item) {
    notFound();
  }
  return <AcomodacaoDetalheClient item={item} />;
}
