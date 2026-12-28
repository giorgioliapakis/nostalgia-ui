import { componentMetadata } from "@/lib/docs-metadata"
import Link from "next/link"
import { RetroButton } from "@/registry/new-york/ui/retro-button"
import { ComponentDocLayout } from "../_components/component-doc-layout"

export const metadata = componentMetadata("button", {
  description:
    "A Mac OS 9 styled button with raised bevel effect, active/pressed state, and disabled styling.",
})

export default function ButtonPage() {
  return (
    <ComponentDocLayout
      name="retro-button"
      title="RetroButton"
      description="A Mac OS 9 styled button with raised bevel effect, active/pressed state, and disabled styling."
    >
      <section className="mb-8">
        <h2 className="os9-heading text-[14px] mb-4">Default Variant</h2>
        <div className="flex items-center gap-4 flex-wrap">
          <RetroButton>Default</RetroButton>
          <RetroButton size="sm">Small</RetroButton>
          <RetroButton size="lg">Large</RetroButton>
          <RetroButton disabled>Disabled</RetroButton>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="os9-heading text-[14px] mb-4">Primary Variant</h2>
        <div className="flex items-center gap-4 flex-wrap">
          <RetroButton variant="primary">Primary</RetroButton>
          <RetroButton variant="primary" size="sm">Small</RetroButton>
          <RetroButton variant="primary" size="lg">Large</RetroButton>
          <RetroButton variant="primary" disabled>Disabled</RetroButton>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="os9-heading text-[14px] mb-4">Secondary Variant</h2>
        <div className="flex items-center gap-4 flex-wrap">
          <RetroButton variant="secondary">Secondary</RetroButton>
          <RetroButton variant="secondary" size="sm">Small</RetroButton>
          <RetroButton variant="secondary" size="lg">Large</RetroButton>
          <RetroButton variant="secondary" disabled>Disabled</RetroButton>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="os9-heading text-[14px] mb-4">Default Button</h2>
        <p className="mb-4 max-w-[520px] font-[family-name:var(--font-sans)] text-[10px] leading-[1.5] text-os9-gray-700">
          Pass <code className="font-mono">isDefault</code> to mark the button
          that Return/Enter activates. It draws the thick OS 9 outer ring with
          a platinum gap, and reserves space for it with a 5px margin.
        </p>
        <div className="flex items-center gap-3 flex-wrap">
          <RetroButton className="min-w-[70px]">Cancel</RetroButton>
          <RetroButton isDefault className="min-w-[70px]">OK</RetroButton>
          <RetroButton isDefault size="sm">Small</RetroButton>
          <RetroButton isDefault size="lg">Large</RetroButton>
          <RetroButton isDefault disabled>Disabled</RetroButton>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="os9-heading text-[14px] mb-4">As a Link</h2>
        <p className="mb-4 max-w-[520px] font-[family-name:var(--font-sans)] text-[10px] leading-[1.5] text-os9-gray-700">
          Pass an element to <code className="font-mono">render</code> to keep
          the button&apos;s look on a different element, such as a link:{" "}
          <code className="font-mono">{`<RetroButton render={<Link href="/components" />}>Browse</RetroButton>`}</code>.
        </p>
        <div className="flex items-center gap-4 flex-wrap">
          <RetroButton render={<Link href="/components" />}>Browse Components</RetroButton>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="os9-heading text-[14px] mb-4">Size Comparison</h2>
        <div className="flex items-end gap-4 flex-wrap">
          <RetroButton size="sm">Small</RetroButton>
          <RetroButton size="default">Default</RetroButton>
          <RetroButton size="lg">Large</RetroButton>
        </div>
      </section>

      <p className="text-os9-gray-700 text-[9px]">
        Press and hold buttons to see the active/pressed bevel state.
      </p>
    </ComponentDocLayout>
  )
}
