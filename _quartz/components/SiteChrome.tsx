// Site-specific pieces for the /notes/ Quartz site, so it matches the main
// Jekyll site at plurality.systems. Copied into Quartz's components folder by
// .github/workflows/pages.yml; wired into the layout by _quartz/quartz.ts.
// Styles for these live in _quartz/custom.scss.

import { readFileSync } from "fs"
import { join } from "path"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"

const MAIN_SITE = "https://plurality.systems"

let quartzVersion = "v5"
try {
  quartzVersion = "v" + JSON.parse(readFileSync(join(process.cwd(), "package.json"), "utf8")).version
} catch {}

// Quartz sets up its sidebar buttons when a page opens, and again when a
// password-locked note unlocks, without removing the first set. One click then
// counts twice and the light/dark button switches straight back. This keeps
// only the newest click handler on each of those buttons.
const oneClickPerButton = `
const buttons = ".darkmode, .readermode, .explorer-toggle, .folder-icon, .folder-button"
const latest = new WeakMap()
const add = EventTarget.prototype.addEventListener
Element.prototype.addEventListener = function (type, handler, options) {
  if (type === "click" && this.matches(buttons)) {
    this.removeEventListener("click", latest.get(this))
    latest.set(this, handler)
  }
  return add.call(this, type, handler, options)
}
`

// Sidebar open/closed state, remembered per browser like on the main site. It
// lives on <html> so it survives Quartz's in-page navigation; the styles in
// custom.scss react to it. This part runs before the page draws, so a closed
// sidebar doesn't flash open.
const sidebarBeforeLoad = `
try {
  if (localStorage.getItem("notes-sidebar") === "closed") {
    document.documentElement.setAttribute("data-sidebar", "closed")
  }
} catch {}
`

const sidebarAfterLoad = `
const root = document.documentElement
const isClosed = () => root.getAttribute("data-sidebar") === "closed"
const syncButton = () => {
  document.querySelector(".sidebar-toggle")?.setAttribute("aria-expanded", String(!isClosed()))
}
document.addEventListener("click", (event) => {
  if (!event.target.closest?.(".sidebar-toggle")) return
  const next = isClosed() ? "open" : "closed"
  root.setAttribute("data-sidebar", next)
  try {
    localStorage.setItem("notes-sidebar", next)
  } catch {}
  syncButton()
})
document.addEventListener("nav", syncButton)
syncButton()
`

// The gradient bar along the top of every page, like the main site's header,
// with the button that opens and closes the sidebar.
export const SiteBar = (() => {
  const Bar: QuartzComponent = (_props: QuartzComponentProps) => (
    <div class="site-bar">
      <button type="button" class="sidebar-toggle" aria-label="Sidebar" aria-expanded="true">
        <svg viewBox="0 0 14 14" width="14" height="14" fill="currentColor" aria-hidden="true">
          <path d="M1 2h12v2H1zM1 6h12v2H1zM1 10h12v2H1z" />
        </svg>
      </button>
      <a href={MAIN_SITE + "/"} class="site-bar-logo" aria-label="The Constant Companions Handbook">
        <img src={MAIN_SITE + "/assets/gitbook/symbols/lipu-linluwi.svg"} alt="" height={40} />
      </a>
    </div>
  )
  Bar.beforeDOMLoaded = [oneClickPerButton, sidebarBeforeLoad]
  Bar.afterDOMLoaded = sidebarAfterLoad
  return Bar
}) satisfies QuartzComponentConstructor

// "Back to the handbook" link at the top of the sidebar.
export const SiteHome = (() => {
  const Home: QuartzComponent = (_props: QuartzComponentProps) => (
    <a class="site-home" href={MAIN_SITE + "/"}>
      The Constant Companions Handbook
    </a>
  )
  return Home
}) satisfies QuartzComponentConstructor

// The "Created with Quartz" credit line, at the bottom of the sidebar.
export const SiteCredit = (() => {
  const Credit: QuartzComponent = (_props: QuartzComponentProps) => (
    <div class="site-credit">
      <p>
        Created with <a href="https://quartz.jzhao.xyz/">Quartz {quartzVersion}</a> ©{" "}
        {new Date().getFullYear()}
      </p>
    </div>
  )
  return Credit
}) satisfies QuartzComponentConstructor
