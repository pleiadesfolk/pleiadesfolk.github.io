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

// The main site's sidebar disclaimer, with the Quartz credit line under it.
export const SiteDisclaimer = (() => {
  const Disclaimer: QuartzComponent = (_props: QuartzComponentProps) => (
    <div class="site-disclaimer">
      <p>
        <strong>disclaimer</strong>
        <br />
        the content on this site is written for informational and community purposes only. nothing
        here constitutes medical advice, diagnosis, or treatment. plurality and dissociative
        experiences vary widely between different beings and individuals; what is described here
        reflects the lived experience of the authors and contributors, not clinical guidance.
      </p>
      <p>
        if you are experiencing distress, trauma responses, or mental health concerns, seek support
        from a qualified mental health professional; ideally one affirming of plural and
        dissociative experiences. this site is not a substitute for professional care.
      </p>
      <p class="site-credit">
        Created with <a href="https://quartz.jzhao.xyz/">Quartz {quartzVersion}</a> ©{" "}
        {new Date().getFullYear()}
      </p>
    </div>
  )
  return Disclaimer
}) satisfies QuartzComponentConstructor
