import { notFound } from "next/navigation"
import { getEntry, allSlugs } from "@/lib/content"
import { Article } from "@/components/article"

export const dynamicParams = false

export function generateStaticParams() {
  return allSlugs("books")
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const entry = getEntry("books", (await params).slug)
  return { title: entry?.title ?? "Books" }
}

export default async function BookPage({ params }: { params: Promise<{ slug: string }> }) {
  const entry = getEntry("books", (await params).slug)
  if (!entry) notFound()
  return <Article entry={entry} backHref="/#books" backLabel="books" />
}
