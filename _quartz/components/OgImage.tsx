// The social preview image for each note (what Discord, Tumblr etc. show with a link).
// Based on Quartz's default design, with headings styled like the main site's
// (.markdown-section h1 and h2 in assets/gitbook/custom-local.css).
// Drawn by Satori, which supports only some CSS: https://github.com/vercel/satori#css

import { readFileSync } from "fs"

const h1 = { fontFamily: "Story Script", fontWeight: 400, lineHeight: 1 }
const h2 = { fontFamily: "Old Standard TT", fontWeight: 400, lineHeight: 1.2, letterSpacing: "-1px" }

// Quartz only loads its theme fonts for these images. The build copies the rest
// into quartz/og-fonts/ from assets/gitbook/fonts/.
const headingFonts = [
  { name: "Story Script", file: "StoryScript-Regular.ttf" },
  { name: "Old Standard TT", file: "OldStandardTT-Regular.ttf" },
].map(({ name, file }) => ({
  name,
  data: readFileSync(`quartz/og-fonts/${file}`),
  weight: 400,
  style: "normal",
}))

const clamp = (lines: number) => ({
  margin: 0,
  display: "-webkit-box",
  WebkitBoxOrient: "vertical",
  WebkitLineClamp: lines,
  overflow: "hidden",
  textOverflow: "ellipsis",
})

export function ogImage({ cfg, userOpts, title, description, fonts, fileData, iconBase64 }: any) {
  for (const font of headingFonts) if (!fonts.includes(font)) fonts.push(font)

  const colors = cfg.theme.colors[userOpts.colorScheme]
  const body = cfg.theme.typography.body
  const rawDate = fileData.dates?.modified ?? fileData.dates?.created
  const date = rawDate?.toLocaleDateString(cfg.locale, {
    year: "numeric",
    month: "short",
    day: "2-digit",
  })
  const tags: string[] = fileData.frontmatter?.tags ?? []

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        width: "100%",
        backgroundColor: colors.light,
        padding: "2.5rem",
        fontFamily: typeof body === "string" ? body : body.name,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "0.5rem" }}>
        {iconBase64 && <img src={iconBase64} alt="" width={56} height={56} />}
        <div style={{ display: "flex", fontSize: 32, color: colors.gray }}>{cfg.baseUrl}</div>
      </div>
      <div style={{ display: "flex", marginTop: "1.5rem", marginBottom: "1.75rem" }}>
        <h1 style={{ ...clamp(2), ...h1, fontSize: title.length > 32 ? 80 : 92, color: colors.dark }}>
          {title}
        </h1>
      </div>
      <div style={{ display: "flex", flex: 1 }}>
        <h2 style={{ ...clamp(3), ...h2, fontSize: 44, color: colors.darkgray }}>{description}</h2>
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginTop: "2rem",
          paddingTop: "2rem",
          borderTop: `1px solid ${colors.lightgray}`,
          color: colors.gray,
          fontSize: 28,
        }}
      >
        <div style={{ display: "flex" }}>{date ?? ""}</div>
        <div style={{ display: "flex", gap: "0.5rem", justifyContent: "flex-end", maxWidth: "60%" }}>
          {tags.slice(0, 3).map((tag) => (
            <div
              style={{
                display: "flex",
                padding: "0.5rem 1rem",
                backgroundColor: colors.highlight,
                color: colors.secondary,
                borderRadius: "10px",
                fontSize: 24,
              }}
            >
              {`#${tag}`}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
