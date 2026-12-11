import { notFound } from "next/navigation"
import { getEntry, allSlugs } from "@/lib/content"
import { Article } from "@/components/article"

export const dynamicParams = false

export function generateStaticParams() {
  return allSlugs("projects")
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const entry = getEntry("projects", (await params).slug)
  return { title: entry?.title ?? "Projects" }
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const entry = getEntry("projects", (await params).slug)
  if (!entry) notFound()
  return <Article entry={entry} backHref="/#projects" backLabel="projects" />
}
