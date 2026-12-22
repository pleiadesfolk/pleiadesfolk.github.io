// Replaces Quartz's own quartz.ts (copied in by .github/workflows/pages.yml).
// Loads quartz.config.yaml as usual, then adds this site's own pieces from
// components/SiteChrome.tsx to every page's layout.
//
// Note: in Quartz 5.0 the `layout` export of this file isn't used by the build;
// the layout lives in the PageTypeDispatcher emitter, so that's what we replace.

import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"
import { DesktopOnly, MobileOnly } from "./quartz/components"
import { PageTypes } from "./quartz/plugins"
import { SiteBar, SiteCredit, SiteHome } from "./quartz/components/SiteChrome"
import { CustomOgImages } from "@quartz-community/og-image"
import { ogImage } from "./quartz/components/OgImage"

const bar = SiteBar()
const home = DesktopOnly(SiteHome())
const creditDesktop = DesktopOnly(SiteCredit())
const creditMobile = MobileOnly(SiteCredit())

type Layout = { left?: unknown[]; beforeBody?: unknown[]; footer?: unknown[] }

function addSiteChrome<T extends Layout>(layout: T): T {
  return {
    ...layout,
    // Gradient bar (fixed to the top of the window by CSS).
    beforeBody: [bar, ...(layout.beforeBody ?? [])],
    // Desktop: link back to the handbook at the top of the sidebar, and the
    // Quartz credit at the bottom of it.
    left: [home, ...(layout.left ?? []), creditDesktop],
    // Phones have no sidebar, so the credit goes at the end of the page.
    footer: [...(layout.footer ?? []), creditMobile],
  }
}

// The layout must be built after the config, which registers the components.
const config = await loadQuartzConfig()

const base = await loadQuartzLayout()
export const layout = {
  defaults: addSiteChrome(base.defaults),
  byPageType: Object.fromEntries(
    Object.entries(base.byPageType).map(([type, l]) => [type, addSiteChrome(l)]),
  ),
}

config.plugins.emitters = config.plugins.emitters.map((emitter) =>
  emitter.name === "PageTypeDispatcher"
    ? PageTypes.PageTypeDispatcher({ defaults: layout.defaults, byPageType: layout.byPageType })
    : emitter,
)

// Social preview images with the main site's headings (see components/OgImage.tsx).
config.plugins.emitters = config.plugins.emitters.map((emitter) =>
  emitter.name === "CustomOgImages" ? CustomOgImages({ imageStructure: ogImage }) : emitter,
)
export default config
