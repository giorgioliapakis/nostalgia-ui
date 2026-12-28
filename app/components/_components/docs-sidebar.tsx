"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"

import { cn } from "@/lib/utils"
import { FlairToggle } from "@/app/_components/flair-toggle"
import { DocsSearch } from "./docs-search"
import { NAV_GROUPS, TOTAL_COMPONENTS } from "./nav-data"
import { BLOCKS } from "../../blocks/_components/blocks-data"
import { GUIDES } from "../../guides/_components/guides-data"

import {
  RetroSidebar,
  RetroSidebarContent,
  RetroSidebarFooter,
  RetroSidebarHeader,
  RetroSidebarTrigger,
  useRetroSidebar,
} from "@/registry/new-york/ui/retro-sidebar"
import {
  RetroCollapsible,
  RetroCollapsibleContent,
  RetroCollapsibleTrigger,
} from "@/registry/new-york/ui/retro-collapsible"
import {
  RetroIconApplication,
  RetroIconDocument,
  RetroIconFinder,
  RetroIconFolder,
  RetroIconHappyMac,
  RetroIconSearch,
} from "@/registry/new-york/ui/retro-icons"
import { RetroKbd } from "@/registry/new-york/ui/retro-kbd"

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

interface Folder {
  label: string
  items: { name: string; href: string }[]
}

const COMPONENT_FOLDERS: Folder[] = NAV_GROUPS.map((group) => ({
  label: group.label,
  items: group.items.map((item) => ({ name: item.name, href: `/components/${item.slug}` })),
}))

const MORE_FOLDERS: Folder[] = [
  { label: "Blocks", items: BLOCKS.map((b) => ({ name: b.name, href: `/blocks/${b.slug}` })) },
  { label: "Guides", items: GUIDES.map((g) => ({ name: g.name, href: `/guides/${g.slug}` })) },
]

const ALL_FOLDERS = [...COMPONENT_FOLDERS, ...MORE_FOLDERS]

const PAGES = [
  { name: "Overview", href: "/components", icon: RetroIconFinder, count: undefined },
  { name: "All Components", href: "/components/all", icon: RetroIconApplication, count: TOTAL_COMPONENTS },
  { name: "All Blocks", href: "/blocks", icon: RetroIconDocument, count: BLOCKS.length },
]

const folderOf = (href: string) =>
  ALL_FOLDERS.find((folder) => folder.items.some((item) => item.href === href))?.label

/*
 * Folders the visitor opened or closed. /components, /blocks and /guides each
 * mount their own shell, so this lives outside React to survive moving between
 * them. Only event handlers write to it, never the server.
 */
let savedFolders: Record<string, boolean> = {}

/* ------------------------------------------------------------------ */
/*  Rows                                                               */
/* ------------------------------------------------------------------ */

const ROW_CLS = cn(
  "group/row flex h-[24px] w-full items-center gap-[6px] px-[6px] max-md:h-[36px]",
  "font-[family-name:var(--font-sans)] text-[11px] leading-[16px] text-os9-black no-underline",
  "cursor-pointer select-none outline-none hover:bg-os9-lavender",
  "focus-visible:os9-focus-ring focus-visible:relative focus-visible:z-[1]"
)

const ACTIVE_CLS =
  "aria-[current=page]:bg-os9-azul aria-[current=page]:text-os9-white"

function Count({ children }: { children: React.ReactNode }) {
  return (
    <span className="ml-auto pl-2 text-[10px] tabular-nums text-os9-black/70 group-aria-[current=page]/row:text-os9-white">
      {children}
    </span>
  )
}

/* ------------------------------------------------------------------ */
/*  Sidebar                                                            */
/* ------------------------------------------------------------------ */

export function DocsSidebar() {
  const { open, setOpenMobile, isMobile } = useRetroSidebar()
  const expanded = open || isMobile // the mobile sheet is always full width

  const currentPath = usePathname()
  /* Highlight the clicked row at once; the page may still be loading. */
  const [clicked, setClicked] = React.useState<{ href: string; from: string } | null>(null)
  if (clicked && clicked.from !== currentPath) setClicked(null) // arrived
  const pathname = clicked?.href ?? currentPath
  const activeFolder = folderOf(pathname)

  const [folders, setFolders] = React.useState(savedFolders)
  const setFolder = React.useCallback((label: string, isOpen: boolean) => {
    savedFolders = { ...savedFolders, [label]: isOpen }
    setFolders(savedFolders)
  }, [])

  const [searchOpen, setSearchOpen] = React.useState(false)

  const onNavigate = (href: string) => {
    if (href !== currentPath) setClicked({ href, from: currentPath })
    const folder = folderOf(href)
    if (folder) setFolder(folder, true)
    setOpenMobile(false)
  }

  /* Bring the current page's row into view, without moving the page itself. */
  const navRef = React.useRef<HTMLElement>(null)
  React.useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const row = navRef.current?.querySelector<HTMLElement>('[aria-current="page"]')
      const viewport = row?.closest<HTMLElement>('[data-slot="scroll-area-viewport"]')
      if (!row || !viewport) return
      const r = row.getBoundingClientRect()
      const v = viewport.getBoundingClientRect()
      if (r.top < v.top || r.bottom > v.bottom) {
        viewport.scrollTop += r.top - v.top - (v.height - r.height) / 2
      }
    })
    return () => cancelAnimationFrame(frame)
  }, [pathname, expanded])

  const link = (href: string) => ({
    href,
    onNavigate: () => onNavigate(href),
    "aria-current": pathname === href ? ("page" as const) : undefined,
  })

  const renderFolder = (folder: Folder) => (
    <RetroCollapsible
      key={folder.label}
      open={folders[folder.label] ?? folder.label === activeFolder}
      onOpenChange={(next) => setFolder(folder.label, next)}
    >
      <RetroCollapsibleTrigger
        className={cn(ROW_CLS, "font-[family-name:var(--font-sans)] text-[11px] leading-[16px] tracking-normal")}
      >
        <RetroIconFolder size="sm" />
        <span className="truncate">{folder.label}</span>
        <Count>{folder.items.length}</Count>
      </RetroCollapsibleTrigger>
      {/* stays in the page while closed, so Find in Page and crawlers reach every link */}
      <RetroCollapsibleContent hiddenUntilFound className="pl-0">
        <ul className="m-0 ml-[10px] list-none border-l border-dotted border-os9-gray-700 p-0 pb-[4px]">
          {folder.items.map((item) => (
            <li key={item.href}>
              <Link {...link(item.href)} className={cn(ROW_CLS, ACTIVE_CLS, "pl-[31px]")}>
                <span className="truncate">{item.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </RetroCollapsibleContent>
    </RetroCollapsible>
  )

  return (
    <>
      <RetroSidebar>
        {expanded ? (
          <>
            <RetroSidebarHeader className="flex-col items-stretch gap-[8px] p-[8px] pr-[11px]">
              <div className="flex items-center justify-between pl-[5px]">
                <Link
                  href="/"
                  className="os9-heading flex items-center gap-[6px] text-[13px] text-os9-black no-underline outline-none focus-visible:os9-focus-ring"
                >
                  <RetroIconHappyMac className="size-[20px]" />
                  nostalgia-ui
                </Link>
                <RetroSidebarTrigger className="max-md:size-[32px]" />
              </div>
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="os9-inset flex h-[24px] w-full cursor-text items-center gap-[6px] px-[6px] font-[family-name:var(--font-sans)] text-[11px] leading-none text-os9-black/70 outline-none focus-visible:os9-focus-ring max-md:h-[36px]"
              >
                <RetroIconSearch className="size-[12px]" />
                Search
                <RetroKbd size="sm" className="ml-auto max-md:hidden">/</RetroKbd>
              </button>
            </RetroSidebarHeader>

            <RetroSidebarContent>
              <nav ref={navRef} aria-label="Docs" className="flex flex-col pr-[3px]">
                <ul className="m-0 list-none p-0">
                  {PAGES.map(({ name, href, icon: Icon, count }) => (
                    <li key={href}>
                      <Link {...link(href)} className={cn(ROW_CLS, ACTIVE_CLS)}>
                        <Icon size="sm" />
                        <span className="truncate">{name}</span>
                        {count !== undefined && <Count>{count}</Count>}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Rule />
                {COMPONENT_FOLDERS.map(renderFolder)}
                <Rule />
                {MORE_FOLDERS.map(renderFolder)}
              </nav>
            </RetroSidebarContent>

            <RetroSidebarFooter className="justify-between gap-2 p-[8px] pr-[11px]">
              <FlairToggle />
              <span className="flex items-center gap-[8px] whitespace-nowrap font-[family-name:var(--font-sans)] text-[10px]">
                <a
                  href="https://giorgio.co"
                  target="_blank"
                  rel="author noopener"
                  aria-label="by Giorgio Liapakis"
                  className="text-os9-black no-underline outline-none hover:underline focus-visible:os9-focus-ring"
                >
                  by Giorgio
                </a>
                <a
                  href="https://github.com/giorgioliapakis/nostalgia-ui"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-os9-black no-underline outline-none hover:underline focus-visible:os9-focus-ring"
                >
                  GitHub
                </a>
              </span>
            </RetroSidebarFooter>
          </>
        ) : (
          <nav ref={navRef} aria-label="Docs" className="flex flex-col items-center gap-[4px] py-[8px] pr-[3px]">
            <RetroSidebarTrigger className="mb-[8px]" />
            <button
              type="button"
              aria-label="Search"
              title="Search"
              onClick={() => setSearchOpen(true)}
              className={RAIL_CLS}
            >
              <RetroIconSearch size="sm" />
            </button>
            {PAGES.map(({ name, href, icon: Icon }) => (
              <Link key={href} {...link(href)} aria-label={name} title={name} className={cn(RAIL_CLS, ACTIVE_CLS)}>
                <Icon size="sm" />
              </Link>
            ))}
          </nav>
        )}
      </RetroSidebar>
      <DocsSearch open={searchOpen} onOpenChange={setSearchOpen} onNavigate={onNavigate} />
    </>
  )
}

const RAIL_CLS =
  "flex size-[32px] cursor-pointer items-center justify-center outline-none hover:bg-os9-lavender focus-visible:os9-focus-ring"

function Rule() {
  return (
    <div
      aria-hidden
      className="mx-[6px] my-[8px] h-[2px] shrink-0 border-t border-os9-gray-700 border-b border-b-os9-white"
    />
  )
}
