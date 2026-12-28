"use client"

import * as React from "react"
import { useRouter } from "next/navigation"

import { NAV_GROUPS } from "./nav-data"
import { BLOCKS } from "../../blocks/_components/blocks-data"
import { GUIDES } from "../../guides/_components/guides-data"
import {
  RetroCommandDialog,
  RetroCommandEmpty,
  RetroCommandGroup,
  RetroCommandInput,
  RetroCommandItem,
  RetroCommandList,
  RetroCommandShortcut,
} from "@/registry/new-york/ui/retro-command"

const GROUPS = [
  {
    label: "Pages",
    items: [
      { name: "Overview", href: "/components" },
      { name: "All Components", href: "/components/all" },
      { name: "All Blocks", href: "/blocks" },
    ],
  },
  ...NAV_GROUPS.map((group) => ({
    label: group.label,
    items: group.items.map((item) => ({ name: item.name, href: `/components/${item.slug}` })),
  })),
  { label: "Blocks", items: BLOCKS.map((b) => ({ name: b.name, href: `/blocks/${b.slug}` })) },
  { label: "Guides", items: GUIDES.map((g) => ({ name: g.name, href: `/guides/${g.slug}` })) },
]

const PAGES = GROUPS.flatMap((group) =>
  group.items.map((item) => ({ ...item, group: group.label }))
)

/* UI SDK keeps written-out commands in page order, so "button" would land on
 * Bevel Button. Rank here instead: exact, starts with, a word starts with,
 * contains, then the group's name. */
function rank(page: (typeof PAGES)[number], query: string) {
  const name = page.name.toLowerCase()
  if (name === query) return 5
  if (name.startsWith(query)) return 4
  if (name.includes(` ${query}`)) return 3
  if (name.includes(query)) return 2
  return page.group.toLowerCase().startsWith(query) ? 1 : 0
}

function search(text: string) {
  const query = text.trim().toLowerCase()
  if (!query) return null
  return PAGES.map((page) => ({ page, score: rank(page, query) }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score) // stable, so ties keep nav order
    .map(({ page }) => page)
}

function isTyping(target: EventTarget | null) {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))
  )
}

/** Jump to any docs page. Opens with / or Cmd+K (Ctrl+K) from anywhere. */
export function DocsSearch({
  open,
  onOpenChange,
  onNavigate,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  onNavigate: (href: string) => void
}) {
  const router = useRouter()
  const [query, setQuery] = React.useState("")
  const results = search(query)

  /* every opening starts empty; clearing on close would flash the full list */
  const [wasOpen, setWasOpen] = React.useState(open)
  if (open !== wasOpen) {
    setWasOpen(open)
    if (open) setQuery("")
  }

  const renderItem = (item: { name: string; href: string; group?: string }) => (
    <RetroCommandItem
      key={item.href}
      value={item.href}
      className="h-[22px] max-md:h-[32px]"
      onSelect={() => {
        onOpenChange(false)
        onNavigate(item.href)
        router.push(item.href)
      }}
    >
      {item.name}
      {item.group && <RetroCommandShortcut>{item.group}</RetroCommandShortcut>}
    </RetroCommandItem>
  )

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.altKey) return
      const palette = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k"
      const slash =
        event.key === "/" && !event.metaKey && !event.ctrlKey && !isTyping(event.target)
      if (!palette && !slash) return
      /* leave the keys to whatever dialog a demo already has open */
      if (slash && document.querySelector('[role="dialog"], [role="alertdialog"]')) return
      event.preventDefault()
      onOpenChange(true)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [onOpenChange])

  return (
    <RetroCommandDialog
      open={open}
      onOpenChange={onOpenChange}
      commandProps={{ filter: false, query, onQueryChange: (next) => setQuery(next) }}
      title="Search docs"
      description="Type to filter, then press Enter to open a page."
    >
      <RetroCommandInput placeholder="Search" className="text-[12px] max-md:text-[16px]" />
      <RetroCommandList className="max-h-[min(360px,60svh)]">
        {results
          ? results.map((item) => renderItem(item))
          : GROUPS.map((group) => (
              <RetroCommandGroup key={group.label} heading={group.label}>
                {group.items.map((item) => renderItem(item))}
              </RetroCommandGroup>
            ))}
      </RetroCommandList>
      <RetroCommandEmpty>No matches</RetroCommandEmpty>
    </RetroCommandDialog>
  )
}
