import { pageMetadata } from "@/lib/docs-metadata"

// page.tsx is a client component, so its metadata lives here.
export const metadata = pageMetadata({
  title: "All Mac OS 9 Components for React",
  description:
    "Every nostalgia-ui component on one page: Mac OS 9 buttons, windows, menus, dialogs, tables, charts and more.",
  path: "/components/all",
})

export default function AllComponentsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
