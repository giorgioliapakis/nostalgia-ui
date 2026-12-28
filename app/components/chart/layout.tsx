import { componentMetadata } from "@/lib/docs-metadata"

export const metadata = componentMetadata("chart", {
  description: "Chart components wrapping Recharts with Mac OS 9 themed tooltips, legends, and container.",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
