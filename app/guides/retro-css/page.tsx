import Link from "next/link"

import { pageMetadata } from "@/lib/docs-metadata"
import {
  RetroTable,
  RetroTableBody,
  RetroTableCell,
  RetroTableHead,
  RetroTableHeader,
  RetroTableRow,
} from "@/registry/new-york/ui/retro-table"
import { GuideCode, GuideHeading, GuideLayout } from "../_components/guide-layout"
import { getGuide } from "../_components/guides-data"

const guide = getGuide("retro-css")

export const metadata = pageMetadata({
  title: guide.title,
  description: guide.description,
  path: `/guides/${guide.slug}`,
})

const LIBRARIES = [
  { name: "98.css", href: "https://github.com/jdan/98.css", look: "Windows 98", type: "CSS file" },
  { name: "XP.css", href: "https://github.com/botoxparty/XP.css", look: "Windows XP", type: "CSS file" },
  { name: "system.css", href: "https://github.com/sakofchit/system.css", look: "Mac System 6", type: "CSS file" },
  { name: "NES.css", href: "https://github.com/nostalgic-css/NES.css", look: "8-bit NES", type: "CSS file" },
  { name: "React95", href: "https://github.com/react95-io/React95", look: "Windows 95", type: "React, styled-components" },
  { name: "nostalgia-ui", href: "/components", look: "Mac OS 9", type: "React, Tailwind CSS v4" },
]

export default function RetroCssGuide() {
  return (
    <GuideLayout title={guide.title}>
      <p>
        If you want a page that looks like an old computer, pick the era first
        and the framework second. We make nostalgia-ui, so read our entry with
        that in mind.
      </p>
      <div className="my-5 overflow-x-auto">
        <RetroTable>
          <RetroTableHeader>
            <RetroTableRow>
              <RetroTableHead>Library</RetroTableHead>
              <RetroTableHead>Look</RetroTableHead>
              <RetroTableHead>What you install</RetroTableHead>
            </RetroTableRow>
          </RetroTableHeader>
          <RetroTableBody>
            {LIBRARIES.map((lib) => (
              <RetroTableRow key={lib.name}>
                <RetroTableCell>
                  <a href={lib.href}>{lib.name}</a>
                </RetroTableCell>
                <RetroTableCell>{lib.look}</RetroTableCell>
                <RetroTableCell>{lib.type}</RetroTableCell>
              </RetroTableRow>
            ))}
          </RetroTableBody>
        </RetroTable>
      </div>

      <GuideHeading>98.css</GuideHeading>
      <p>
        98.css styles semantic HTML to look like Windows 98. It ships no
        JavaScript, so it works with any framework or none. You write the
        behaviour yourself, including menus, dragging and dialogs.
      </p>
      <GuideCode>npm install 98.css</GuideCode>

      <GuideHeading>XP.css</GuideHeading>
      <p>
        XP.css describes itself as a framework for faithful recreations of
        operating system interfaces. Choose it when you want the blue title
        bars of Windows XP.
      </p>

      <GuideHeading>system.css</GuideHeading>
      <p>
        system.css recreates System 6, the last black and white version of the
        Mac system software. It is also CSS only, and its author describes it
        as a beta. It is the closest relative to this project, about a decade
        earlier in Mac history.
      </p>
      <GuideCode>npm install @sakun/system.css</GuideCode>

      <GuideHeading>NES.css</GuideHeading>
      <p>
        NES.css is 8-bit console style, with chunky pixel borders. It suits
        games and landing pages more than app interfaces.
      </p>

      <GuideHeading>React95</GuideHeading>
      <p>
        React95 is a Windows 95 component library for React. It comes with
        themes and needs styled-components.
      </p>
      <GuideCode>npm install react95 styled-components</GuideCode>

      <GuideHeading>nostalgia-ui</GuideHeading>
      <p>
        nostalgia-ui covers Mac OS 9 for React and Tailwind CSS v4. The shadcn
        CLI copies each component into your project, with keyboard support,
        focus handling and popups included. It is the wrong choice if you do
        not use React or want a single stylesheet.
      </p>
      <GuideCode>npx shadcn@latest add https://nostalgia-ui.com/r/retro-window.json</GuideCode>

      <GuideHeading>Which one to use</GuideHeading>
      <ol>
        <li>Plain HTML with a Windows look: 98.css or XP.css.</li>
        <li>Plain HTML with a black and white Mac look: system.css.</li>
        <li>React with a Windows 95 look: React95.</li>
        <li>
          React with a Mac OS 9 look: nostalgia-ui. Start with the{" "}
          <Link href="/guides/retro-ui">retro UI guide</Link>.
        </li>
      </ol>
    </GuideLayout>
  )
}
