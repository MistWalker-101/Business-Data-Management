import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Paper from "@/components/bank/Paper";
import bankIndex from "@/lib/bank-index.json";

export const dynamicParams = false;
export const generateStaticParams = () => bankIndex.papers.map((p) => ({ id: p.id }));

export async function generateMetadata({ params }: PageProps<"/questions/paper/[id]">): Promise<Metadata> {
  const { id } = await params;
  return { title: `${bankIndex.papers.find((p) => p.id === id)?.name ?? "Paper"} | Business Data Management` };
}

export default async function PaperPage({ params }: PageProps<"/questions/paper/[id]">) {
  const { id } = await params;
  if (!bankIndex.papers.some((p) => p.id === id)) notFound();
  return <Paper id={id} />;
}
