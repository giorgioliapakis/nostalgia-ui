import { componentMetadata } from "@/lib/docs-metadata"

export const metadata = componentMetadata("calendar", {
  description: "A month calendar with Mac OS 9 styling, supporting single dates, ranges and multiple dates.",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
