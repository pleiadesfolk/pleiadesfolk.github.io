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

// The gradient bar along the top of every page, like the main site's header.
export const SiteBar = (() => {
  const Bar: QuartzComponent = (_props: QuartzComponentProps) => (
    <div class="site-bar">
      <a href={MAIN_SITE + "/"} class="site-bar-logo" aria-label="The Constant Companions Handbook">
        <img src={MAIN_SITE + "/assets/gitbook/symbols/lipu-linluwi.svg"} alt="" height={40} />
      </a>
    </div>
  )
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
