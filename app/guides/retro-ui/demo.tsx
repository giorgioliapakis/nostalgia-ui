"use client"

import * as React from "react"

import { RetroButton } from "@/registry/new-york/ui/retro-button"
import { RetroInput } from "@/registry/new-york/ui/retro-input"
import { RetroWindow } from "@/registry/new-york/ui/retro-window"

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
}
