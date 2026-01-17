import { notFound } from "next/navigation";
import { experts } from "@/data/experts";
import { ExpertChatClient } from "@/components/story/ExpertChatClient";

export default async function ExpertChatPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const expert = experts.find((e) => e.slug === slug);
  if (!expert) return notFound();

  return <ExpertChatClient expert={expert} />;
}
