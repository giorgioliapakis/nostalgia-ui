import { componentMetadata } from "@/lib/docs-metadata"

export const metadata = componentMetadata("scrollbar", {
  description: "Scroll areas with Mac OS 9 styled scrollbars, beveled thumb, and arrow navigation buttons.",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
