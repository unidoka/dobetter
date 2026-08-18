# AGENTS.md — AI Entry Point

---

## Bash Mode – Folder Structure

When you generate a demo using **bash mode**, always create a dedicated folder and place these files inside:

```
site_name-hardcoded-id/
├── index.html
└── style.css
```


- **`index.html`** – main markup, with inline CSS (or reference to `style.css`).
- **`style.css`** – all styling (use Tailwind via CDN or vanilla CSS).

**Important:**  
- Always create the folder first (`mkdir -p my-demo`) before writing any file.
- Do **not** use `cd` inside bash scripts; use full paths.

---

## Placeholder Images – Universal Alt‑Text

Important!: For every `<img>` tag, set:

- `src=""` (leave empty – to be filled later by an image generation tool).
- `alt="<universal prompt for AI image generation tool>"`

**Universal prompt format:**  
`"High‑quality, professional photograph for a [industry] website, [style keywords], minimalist, premium, 16:9 aspect ratio."`

Example:  
`alt="High‑quality, professional photograph for a fintech website, dark tech, minimalist, premium, 16:9."`

---

## Partner Logos – Use Hunter.io Logos

For **“Trusted by” / “Used by”** sections, always use real SVG logos from `https://unavatar.io/domain/`.

**Usage:**  
`<img src="https://unavatar.io/domain/{brand_domain}" alt="{brand_domain-logo}" />`  
 
Use only big companies from US logos (e.g. apple.com, google.com, amazon.com, stripe.com, tesla.com, etc.) to ensure best fetched logo quality.

---

## Remember

- **Always** use the appropriate Taste Skill for the style.
- **Always** create the folder before writing `index.html` and `style.css`.
- **Always** use universal alt‑text for images.
- **Always** use `unavatar.io` logos for social proof. Use 1 logo for 1 time, don't repeat at one design.
- **Always** leave src empty and add prompt for image generation into alt.
- **Always** use icons only from CDN (e.g. lucide-icons).