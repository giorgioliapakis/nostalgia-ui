import Link from "next/link"

import { pageMetadata } from "@/lib/docs-metadata"
import { TOTAL_COMPONENTS } from "../../components/_components/nav-data"
import { GuideCode, GuideHeading, GuideLayout } from "../_components/guide-layout"
import { getGuide } from "../_components/guides-data"
import { SignUpWindow } from "./demo"

const guide = getGuide("retro-ui")

export const metadata = pageMetadata({
  title: guide.title,
  description: guide.description,
  path: `/guides/${guide.slug}`,
})

const EXAMPLE = `"use client"

import * as React from "react"

import { RetroButton } from "@/components/ui/retro-button"
import { RetroInput } from "@/components/ui/retro-input"
import { RetroWindow } from "@/components/ui/retro-window"

export function SignUpWindow() {
  const [email, setEmail] = React.useState("")
  const [sent, setSent] = React.useState(false)

  return (
    <RetroWindow title="Newsletter" active className="max-w-[320px]">
      <form
        className="flex flex-col gap-3 p-3"
        onSubmit={(event) => {
          event.preventDefault()
          setSent(true)
        }}
      >
        <label htmlFor="email">Email address</label>
        <RetroInput
          id="email"
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
        <RetroButton type="submit" variant="primary">
          {sent ? "Subscribed" : "Subscribe"}
        </RetroButton>
      </form>
    </RetroWindow>
  )
}`

export default function RetroUiGuide() {
  return (
    <GuideLayout title={guide.title}>
      <p>
        nostalgia-ui is a set of {TOTAL_COMPONENTS} React components that look
        like Mac OS 9, the last version of the classic Mac OS. You install them
        with the shadcn CLI, which copies the source into your project so you
        can edit it. The look is CSS and inline SVG, with no image files.
      </p>
      <p>This is a real window built from three of them. Try it.</p>
      <div className="my-5">
        <SignUpWindow />
      </div>

      <GuideHeading>Set up the project</GuideHeading>
      <p>
        You need a React project with Tailwind CSS v4 and shadcn. If you have
        not set up shadcn yet, run:
      </p>
      <GuideCode>npx shadcn@latest init</GuideCode>
      <p>
        Then add one line above the Tailwind import in your global CSS. It lets
        your own utility classes win over the popup resets.
      </p>
      <GuideCode>{`@layer ui-sdk;
@import "tailwindcss";`}</GuideCode>

      <GuideHeading>Install the components</GuideHeading>
      <GuideCode>{`npx shadcn@latest add https://nostalgia-ui.com/r/retro-window.json
npx shadcn@latest add https://nostalgia-ui.com/r/retro-input.json
npx shadcn@latest add https://nostalgia-ui.com/r/retro-button.json`}</GuideCode>
      <p>
        The first install also adds the theme, which holds the Platinum greys,
        bevel shadows and font stacks.
      </p>

      <GuideHeading>Build the window</GuideHeading>
      <GuideCode>{EXAMPLE}</GuideCode>

      <GuideHeading>What makes it look like Mac OS 9</GuideHeading>
      <p>
        Most of the effect comes from light. Raised controls have a white edge
        on the top and left and a grey edge on the bottom and right. Pressed
        controls and text fields swap them. Corners are square, borders are one
        pixel and near black, and the active window has a striped title bar.
        The theme exposes these as utilities such as <code>os9-raised</code>,{" "}
        <code>os9-inset</code> and <code>os9-window</code>, so you can use them
        on your own elements.
      </p>

      <GuideHeading>Modern or period-correct motion</GuideHeading>
      <p>
        By default menus and dialogs have some modern motion. For the original
        behaviour, set <code>data-flair</code> on your root element.
      </p>
      <GuideCode>{`<html lang="en" data-flair="classic">`}</GuideCode>

      <GuideHeading>Where to go next</GuideHeading>
      <p>
        Start with the <Link href="/components/window">window</Link>,{" "}
        <Link href="/components/menu-bar">menu bar</Link> and{" "}
        <Link href="/components/icons">icons</Link>. For a whole screen at once,
        install the <Link href="/blocks/desktop-shell">desktop</Link>,{" "}
        <Link href="/blocks/finder-window">Finder window</Link> or{" "}
        <Link href="/blocks/sad-mac-404">Sad Mac 404 page</Link>. If you do not
        use React, see the{" "}
        <Link href="/guides/retro-css">retro CSS library comparison</Link>.
      </p>
    </GuideLayout>
  )
}
