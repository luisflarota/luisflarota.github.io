import Image from "next/image"
import Link from "next/link"
import { listEntries, type Entry } from "@/lib/content"

function Teasers({
  title,
  caption,
  items,
  variant,
}: {
  title: string
  caption?: string
  items: Entry[]
  variant?: "post" | "book"
}) {
  return (
    <section id={title} className="scroll-mt-10">
      <h2 className="mb-2 text-lg font-bold text-neutral-900">{title}</h2>
      {caption ? <p className="text-sm text-neutral-500">{caption}</p> : null}
      {items.length === 0 ? (
        <p className="mt-5 text-sm text-neutral-400">coming soon.</p>
      ) : (
        <ol className="mt-5 space-y-5">
          {items.map((e, i) => (
            <li key={e.slug}>
              <Row href={e.hasPage ? `/${e.collection}/${e.slug}` : undefined}>
                <div className="flex items-baseline gap-3">
                  <span className="w-5 shrink-0 text-xs tabular-nums text-neutral-400">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-4">
                      <span
                        className={`min-w-0 ${e.hasPage ? "font-medium" : "font-normal"} text-neutral-900 transition-colors group-hover:text-accent-dark`}
                      >
                        {e.title}
                        {variant === "book" && e.bookYear ? (
                          <span className="font-normal text-neutral-400">
                            {" "}
                            ({e.bookYear})
                          </span>
                        ) : null}
                      </span>
                      <span className="shrink-0 text-sm text-neutral-400">
                        {e.reading ? "reading" : e.year}
                      </span>
                    </div>
                    {e.description ? (
                      <p className="mt-1 text-sm text-neutral-500">
                        {e.description}
                      </p>
                    ) : null}
                  </div>
                </div>
              </Row>
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}

function Row({ href, children }: { href?: string; children: React.ReactNode }) {
  return href ? (
    <Link href={href} className="group block no-underline">
      {children}
    </Link>
  ) : (
    <div className="opacity-90">{children}</div>
  )
}

export default function Home() {
  const projects = listEntries("projects")
  const books = listEntries("books")

  return (
    <div className="space-y-16">
      <section className="flow-root">
        <Image
          src="/avatar.jpg"
          alt="Luis Larota"
          width={72}
          height={72}
          className="float-left mb-2 mr-5 h-[72px] w-[72px] rounded-lg object-cover"
          priority
        />
        <p className="text-[15px] leading-relaxed text-neutral-700">
          from mining rocks in peru to mining data. software engineer at{" "}
          <a
            href="https://tesla.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-900 underline decoration-neutral-300 underline-offset-4 hover:text-accent-dark hover:decoration-accent-dark"
          >
            tesla
          </a>{" "}
          — started out building internal tools (mostly{" "}
          <code className="code">react</code>) and now refactoring infra for
          agentic use cases in supply chain.{" "}
          <span className="text-accent-dark">
            deeply curious about how to achieve{" "}
            <a
              href="https://www.amazon.com/Deep-Work-Focused-Success-Distracted/dp/1455586692"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-accent-dark/40 underline-offset-4 hover:decoration-accent-dark"
            >
              deep work
            </a>{" "}
            across all domains (eg. sleep, exercise, work). also: my initials
            spell LLM.
          </span>
        </p>
      </section>

      <Teasers title="projects" items={projects} />
      <Teasers
        title="books"
        caption="(year) is when it came out, the right is when i read it."
        items={books}
        variant="book"
      />
    </div>
  )
}
