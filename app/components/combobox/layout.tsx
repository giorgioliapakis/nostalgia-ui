import { componentMetadata } from "@/lib/docs-metadata"

export const metadata = componentMetadata("combobox", {
  description: "A searchable dropdown select with Mac OS 9 styling and typeahead filtering.",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
