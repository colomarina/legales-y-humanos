import { useEffect, useRef, useState } from 'react'

export function useHasScrolled(threshold = 24): boolean {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [threshold])

  return scrolled
}

export function useScrolledPast(elementId: string, offset: number): boolean {
  const [past, setPast] = useState(false)

  useEffect(() => {
    const target = document.getElementById(elementId)
    if (!target) return

    const observer = new IntersectionObserver(
      ([entry]) => setPast(!entry.isIntersecting),
      { rootMargin: `-${offset}px 0px 0px 0px`, threshold: 0 },
    )

    observer.observe(target)
    return () => observer.disconnect()
  }, [elementId, offset])

  return past
}

const READING_BAND = '-30% 0px -55% 0px'

export function useActiveSection(ids: readonly string[]): string | null {
  const [active, setActive] = useState<string | null>(null)
  const visible = useRef<Set<string>>(new Set())

  useEffect(() => {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null)
    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visible.current.add(entry.target.id)
          else visible.current.delete(entry.target.id)
        })
        setActive(ids.find((id) => visible.current.has(id)) ?? null)
      },
      { rootMargin: READING_BAND, threshold: 0 },
    )

    sections.forEach((section) => observer.observe(section))
    const current = visible.current
    return () => {
      observer.disconnect()
      current.clear()
    }
  }, [ids])

  return active
}
