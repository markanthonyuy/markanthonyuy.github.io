'use client'

export default function MobileMenu({ children }: { children: React.ReactNode }) {
  return (
    <>
      <button className="menu-toggle" type="button" popoverTarget="sections">Menu</button>
      <div id="sections" popover="auto" onClick={e => e.currentTarget.hidePopover()}>
        {children}
      </div>
    </>
  )
}
