import { componentMetadata } from "@/lib/docs-metadata"

export const metadata = componentMetadata("dropdown-menu", {
  description: "A dropdown menu with Mac OS 9 styling, submenus, checkbox items, radio items, and shortcuts.",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
