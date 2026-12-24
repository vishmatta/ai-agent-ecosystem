import { h } from "preact"
import { resolveRelative } from "@quartz-community/utils"
/**
 * FooterLinks — low-emphasis internal links in the footer.
 *
 * Internal links need path resolution because the website
 * is hosted inside a subfolder on GitHub Pages.
 *
 * These links point to the how-to-use-this-site
 * and how-we-classify pages.
 */
const LINKS = [
  { label: "How to use this site", target: "how-to-use-this-site" },
  { label: "How this is classified", target: "how-we-classify" },
]

const FooterLinks = () => {
  const Component = ({ fileData, displayClass, cfg, ctx }) => {
    const slug = fileData?.slug ?? ""

    const basePath =
      ctx.argv.serve || !cfg.baseUrl
        ? ""
        : new URL(`https://${cfg.baseUrl}`).pathname.replace(/\/$/, "")

    return h(
      "ul",
      { class: `footer-links ${displayClass ?? ""}` },
      LINKS.map(({ label, target }) =>
        h(
          "li",
          {},
          h(
            "a",
            {
              href:
                slug === "404"
                  ? `${basePath}/${target}`
                  : resolveRelative(slug, target),
            },
            label,
          ),
        ),
      ),
    )
  }

  Component.css = `
.footer-links {
  list-style: none;
  margin: -0.5rem 0 0;
  padding: 0;
  display: flex;
  flex-direction: row;
  gap: 1rem;
  font-size: 0.85rem;
  opacity: 0.7;
}
`
  return Component
}

export { FooterLinks }
