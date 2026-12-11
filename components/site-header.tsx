"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState, type MouseEvent } from "react"

const sections = ["projects", "books"] as const

export function SiteHeader() {
  const pathname = usePathname()
  const onHome = pathname === "/"
  const inView = useSectionInView(onHome)

  // On the home page, scroll in place instead of letting the router jump.
  const scrollTo = (id: string | null) => (e: MouseEvent) => {
    if (!onHome) return
    e.preventDefault()
    const smooth = !matchMedia("(prefers-reduced-motion: reduce)").matches
    const behavior: ScrollBehavior = smooth ? "smooth" : "auto"
    if (id) document.getElementById(id)?.scrollIntoView({ behavior })
    else window.scrollTo({ top: 0, behavior })
    history.replaceState(history.state, "", id ? `#${id}` : "/")
  }

  return (
    <header className="mb-12 flex items-center justify-between">
      <Link
        href="/"
        onClick={scrollTo(null)}
        className="text-base font-bold text-neutral-900 no-underline"
      >
        luis larota
      </Link>
      <nav className="flex items-center gap-5 text-sm">
        {sections.map((id) => {
          const active = onHome ? inView === id : pathname.startsWith(`/${id}/`)
          return (
            <Link
              key={id}
              href={`/#${id}`}
              onClick={scrollTo(id)}
              aria-current={active ? "location" : undefined}
              className={
                active
                  ? "text-accent-dark underline decoration-accent-dark underline-offset-4"
                  : "nav-link"
              }
            >
              {id}
            </Link>
          )
        })}
      </nav>
    </header>
  )
}

// The section whose top has crossed the upper third of the viewport; the last
// one once the page can't scroll further.
function useSectionInView(enabled: boolean) {
  const [current, setCurrent] = useState<string | null>(null)
  useEffect(() => {
    if (!enabled) {
      setCurrent(null)
      return
    }
    let frame = 0
    const update = () => {
      frame = 0
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2
      let next: string | null = null
      for (const id of sections) {
        const top = document.getElementById(id)?.getBoundingClientRect().top
        if (top !== undefined && (atBottom || top <= window.innerHeight * 0.3))
          next = id
      }
      setCurrent(next)
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", schedule)
    return () => {
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
      cancelAnimationFrame(frame)
    }
  }, [enabled])
  return current
}
