import { componentMetadata } from "@/lib/docs-metadata"

export const metadata = componentMetadata("slider", {
  description: "A range slider with Mac OS 9 inset track and rectangular beveled thumb.",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
