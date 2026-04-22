---
name: tf1-branding
description: "Apply official Groupe TF1 brand identity to UI components, themes, and CSS. Use when: applying TF1 colors, TF1 typography, channel-specific palettes (TF1, TMC, TFX, LCI, TF1 Séries Films), generating CSS variables, branding a page or component with TF1 style, or referencing TF1 logo assets."
argument-hint: "Channel or scope (e.g. 'tf1', 'lci', 'corporate')"
---

# TF1 Group Branding

## When to Use
- Styling UI components with official TF1 brand colors or fonts
- Generating CSS custom properties for TF1 or any of its channels
- Referencing TF1 logo assets or Brandfetch download links
- Auditing existing UI for compliance with Groupe TF1 brand guidelines
- Building channel-specific themes (TF1, TMC, TFX, LCI, TF1 Séries Films)

## Brand Reference

### Corporate Identity
| Token | Value |
|---|---|
| International Klein Blue | `#001B9C` |
| Malibu (light blue) | `#6EDFF6` |
| Gulf Blue (dark navy) | `#050654` |
| White | `#FFFFFF` |
| Primary font | TF1 Headline → Gotham → Avenir Next → sans-serif |

### Channel Palettes
| Channel | Colors |
|---|---|
| **TF1** | Blue `#0057B7`, White `#FFFFFF`, Red `#FF0014` |
| **TMC** | Black `#000000`, White `#FFFFFF`, Gray `#D4D4D4` |
| **TFX** | Orange `#FF6600`, White `#FFFFFF`, Black `#000000` |
| **LCI** | Blue `#004494`, Red `#D90221`, White `#FFFFFF` |
| **TF1 Séries Films** | Purple `#7924C1`, Black `#1B1B1B`, White `#FFFFFF` |

Logo: tricolor bars (blue-white-red). Download SVG/PNG/JPEG at https://brandfetch.com/groupe-tf1.fr

## Procedure

### 1 — Identify the scope
Determine whether the branding applies to:
- The whole app → use **corporate** palette
- A specific channel section → use the **channel** palette

### 2 — Use the extension tools (when available)
The `tf1-branding` extension exposes these tools. Call them to get authoritative data:

| Tool | When to call |
|---|---|
| `tf1_brand_colors` | Get corporate or channel hex values |
| `tf1_brand_typography` | Get font stacks |
| `tf1_brand_css` | Generate ready-to-use `:root` CSS variables |
| `tf1_brand_guide` | Get the full brand identity object |
| `tf1_brand_logo` | Get logo format, variants, and download URL |

Pass `channel` argument (`tf1`, `tmc`, `tfx`, `lci`, `tf1SeriesFilms`) to scope results.

### 3 — Apply to code
- **CSS / Tailwind**: inject the CSS variables from `tf1_brand_css` into `src/styles/theme.css` or `theme.json`
- **TypeScript constants**: export a typed brand object derived from `tf1_brand_guide`
- **Component theming**: map channel colors to Tailwind config keys or shadcn/ui theme tokens

### 4 — Quality check
- Contrast ratio ≥ 4.5:1 for text (WCAG AA)
- No hard-coded hex values in components — use CSS variables or design tokens
- Font stack includes at least one web-safe fallback (`sans-serif`)
- Logo usage references the official Brandfetch source, not a cached copy

## Example CSS Output (corporate)
```css
:root {
  /* Groupe TF1 Corporate */
  --tf1-internationalKleinBlue: #001B9C;
  --tf1-malibu: #6EDFF6;
  --tf1-gulfBlue: #050654;
  --tf1-white: #FFFFFF;
  --tf1-font-family: "TF1 Headline", "Gotham", "Avenir Next", sans-serif;

  /* TF1 */
  --tf1-tf1-blue: #0057B7;
  --tf1-tf1-white: #FFFFFF;
  --tf1-tf1-red: #FF0014;

  /* TMC */
  --tf1-tmc-black: #000000;
  --tf1-tmc-white: #FFFFFF;
  --tf1-tmc-gray: #D4D4D4;

  /* TFX */
  --tf1-tfx-orange: #FF6600;
  --tf1-tfx-white: #FFFFFF;
  --tf1-tfx-black: #000000;

  /* LCI */
  --tf1-lci-blue: #004494;
  --tf1-lci-red: #D90221;
  --tf1-lci-white: #FFFFFF;

  /* TF1 Séries Films */
  --tf1-tf1SeriesFilms-purple: #7924C1;
  --tf1-tf1SeriesFilms-black: #1B1B1B;
  --tf1-tf1SeriesFilms-white: #FFFFFF;
}
```

## Related Files
- Extension tools: [extension.mjs](../../extensions/tf1-branding/extension.mjs)
- App theme: `src/styles/theme.css`, `theme.json`
- Tailwind config: `tailwind.config.js`
