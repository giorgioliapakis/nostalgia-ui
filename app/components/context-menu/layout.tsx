import { componentMetadata } from "@/lib/docs-metadata"

export const metadata = componentMetadata("context-menu", {
  description: "A right-click context menu with Mac OS 9 styling, submenus, checkbox and radio items.",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
