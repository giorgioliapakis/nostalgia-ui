import { componentMetadata } from "@/lib/docs-metadata"
import {
  RetroNavigationMenu,
  RetroNavigationMenuList,
  RetroNavigationMenuItem,
  RetroNavigationMenuTrigger,
  RetroNavigationMenuContent,
  RetroNavigationMenuLink,
} from "@/registry/new-york/ui/retro-navigation-menu"
import { ComponentDocLayout } from "../_components/component-doc-layout"

export const metadata = componentMetadata("navigation-menu", {
  description:
    "A horizontal navigation menu with Mac OS 9 styled triggers and dropdown content panels.",
})

export default function NavigationMenuPreview() {
  return (
    <ComponentDocLayout
      name="retro-navigation-menu"
      title="RetroNavigationMenu"
      description="A horizontal navigation menu with Mac OS 9 styled triggers and dropdown content panels."
    >
      <p className="text-os9-gray-700 text-[10px]">
        Rest on a title, or press Enter on it, to show its links. Moving to
        the next title keeps the panel and reshapes it around the new links.
        Tab moves through titles and links like any links on a page, the
        arrow keys move between them, and Escape closes the panel.
      </p>

      {/* ---- Full-width navigation menu ---- */}
      <section className="space-y-2">
        <h2 className="font-[family-name:var(--font-heading)] text-[12px] tracking-[0.42px]">
          Default
        </h2>

        <RetroNavigationMenu className="w-full">
          <RetroNavigationMenuList>
            <RetroNavigationMenuItem>
              <RetroNavigationMenuTrigger>
                Getting Started
              </RetroNavigationMenuTrigger>
              <RetroNavigationMenuContent>
                <ul className="grid gap-[4px] w-[320px]">
                  <li>
                    <RetroNavigationMenuLink href="#">
                      Introduction - An overview of nostalgia-ui and its retro
                      Mac OS 9 design system.
                    </RetroNavigationMenuLink>
                  </li>
                  <li>
                    <RetroNavigationMenuLink href="#">
                      Installation - How to install and set up nostalgia-ui in
                      your project.
                    </RetroNavigationMenuLink>
                  </li>
                  <li>
                    <RetroNavigationMenuLink href="#">
                      Typography - Charcoal and Geneva font usage and
                      configuration.
                    </RetroNavigationMenuLink>
                  </li>
                </ul>
              </RetroNavigationMenuContent>
            </RetroNavigationMenuItem>

            <RetroNavigationMenuItem>
              <RetroNavigationMenuTrigger>
                Components
              </RetroNavigationMenuTrigger>
              <RetroNavigationMenuContent>
                <ul className="grid grid-cols-2 gap-[4px] w-[400px]">
                  <li>
                    <RetroNavigationMenuLink href="#">
                      RetroButton
                    </RetroNavigationMenuLink>
                  </li>
                  <li>
                    <RetroNavigationMenuLink href="#">
                      RetroInput
                    </RetroNavigationMenuLink>
                  </li>
                  <li>
                    <RetroNavigationMenuLink href="#">
                      RetroSelect
                    </RetroNavigationMenuLink>
                  </li>
                  <li>
                    <RetroNavigationMenuLink href="#">
                      RetroCheckbox
                    </RetroNavigationMenuLink>
                  </li>
                  <li>
                    <RetroNavigationMenuLink href="#">
                      RetroTabs
                    </RetroNavigationMenuLink>
                  </li>
                  <li>
                    <RetroNavigationMenuLink href="#">
                      RetroMenuBar
                    </RetroNavigationMenuLink>
                  </li>
                </ul>
              </RetroNavigationMenuContent>
            </RetroNavigationMenuItem>

            <RetroNavigationMenuItem>
              <RetroNavigationMenuTrigger>
                Documentation
              </RetroNavigationMenuTrigger>
              <RetroNavigationMenuContent>
                <ul className="grid gap-[4px] w-[280px]">
                  <li>
                    <RetroNavigationMenuLink href="#">
                      Theming - Customize colors and design tokens.
                    </RetroNavigationMenuLink>
                  </li>
                  <li>
                    <RetroNavigationMenuLink href="#">
                      Accessibility - ARIA patterns and keyboard navigation.
                    </RetroNavigationMenuLink>
                  </li>
                  <li>
                    <RetroNavigationMenuLink href="#">
                      Changelog - Release notes and version history.
                    </RetroNavigationMenuLink>
                  </li>
                </ul>
              </RetroNavigationMenuContent>
            </RetroNavigationMenuItem>
          </RetroNavigationMenuList>
        </RetroNavigationMenu>
      </section>
    </ComponentDocLayout>
  )
}
