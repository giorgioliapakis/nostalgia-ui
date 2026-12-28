import { componentMetadata } from "@/lib/docs-metadata"

export const metadata = componentMetadata("date-range-picker", {
  description:
    "Start and end date fields with a two-month Mac OS 9 calendar popover.",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
