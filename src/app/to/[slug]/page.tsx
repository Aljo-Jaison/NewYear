import type { Metadata } from "next";
import { getAllRecipients, getRecipientBySlug } from "@/data/recipients";
import { fetchPublishedLetterServer } from "@/lib/lettersStore";
import { RecipientResolver } from "@/components/RecipientResolver";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllRecipients().map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const recipient =
    (await fetchPublishedLetterServer(slug)) ?? getRecipientBySlug(slug);

  if (!recipient) {
    return {
      title: "For You — Because of You",
      description: "Someone made a little something for you ♡",
    };
  }

  return {
    title: `For ${recipient.name} — Because of You`,
    description: "I made a little something for you.",
    openGraph: {
      title: `Hey ${recipient.name}, I made a little something for you`,
      description: "Open this when you have a quiet minute ♡",
      type: "website",
    },
  };
}

export default async function RecipientPage({ params }: PageProps) {
  const { slug } = await params;
  const recipient =
    (await fetchPublishedLetterServer(slug)) ?? getRecipientBySlug(slug);

  return <RecipientResolver slug={slug} fallbackRecipient={recipient} />;
}
