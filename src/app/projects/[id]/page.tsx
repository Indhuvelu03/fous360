import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SOFTWARE_SUITE } from "@/data/focusData";
import { ProjectDetailView } from "@/components/ProjectDetailView";

export function generateStaticParams() {
  return SOFTWARE_SUITE.map((product) => ({
    id: product.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = SOFTWARE_SUITE.find((p) => p.id === id);
  if (!product) {
    return { title: "Project Not Found — Focus Hub 360" };
  }
  return {
    title: `${product.name} — Focus Hub 360 Portfolio`,
    description: product.tagline,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = SOFTWARE_SUITE.find((p) => p.id === id);
  if (!product) notFound();

  return <ProjectDetailView product={product} />;
}
