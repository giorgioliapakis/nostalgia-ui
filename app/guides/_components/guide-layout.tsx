export function GuideLayout({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <main className="min-h-screen min-w-0 bg-os9-gray-200 p-4 sm:p-8">
      <article className="max-w-[720px] font-[family-name:var(--font-sans)] text-[12px] leading-[1.6] text-os9-black [&_a]:underline [&_a:hover]:text-os9-azul [&_code]:font-mono [&_h2]:mt-8 [&_h2]:mb-2 [&_li]:mb-1 [&_ol]:mb-3 [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:mb-3">
        <h1 className="os9-heading mb-4 text-[18px]">{title}</h1>
        {children}
      </article>
    </main>
  )
}

export function GuideHeading({ children }: { children: React.ReactNode }) {
  return <h2 className="os9-heading text-[14px]">{children}</h2>
}

export function GuideCode({ children }: { children: string }) {
  return (
    <pre className="os9-inset mb-3 overflow-x-auto bg-os9-white p-2.5 font-mono text-[11px] leading-[1.6]">
      {children}
    </pre>
  )
}
