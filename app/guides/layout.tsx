import { ComponentsShell } from "../components/_components/components-shell"

export default function GuidesLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <ComponentsShell>{children}</ComponentsShell>
}
