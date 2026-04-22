import { joinSession } from "@github/copilot-sdk/extension";

// ─── TF1 Groupe Brand Identity ───────────────────────────────────────────────
// Source: https://brandfetch.com/groupe-tf1.fr
//
// Corporate Colors:
//   International Klein Blue  #001B9C
//   Malibu (light blue)       #6EDFF6
//   Gulf Blue (dark navy)     #050654
//
// Channel Colors:
//   TF1            — Blue #0057B7, White #FFFFFF, Red #FF0014
//   TMC            — Black #000000, White #FFFFFF, Gray #D4D4D4
//   TFX            — Orange #FF6600, White #FFFFFF, Black #000000
//   LCI            — Blue #004494, Red #D90221, White #FFFFFF
//   TF1 Séries Films — Purple #7924C1, Black #1B1B1B, White #FFFFFF
//
// Typography:
//   Primary: TF1 Headline (custom), Gotham, Avenir Next
//
// Logo: Tricolor bars (blue-white-red), available as SVG/PNG on Brandfetch
// ─────────────────────────────────────────────────────────────────────────────

const TF1_BRAND = {
    corporate: {
        name: "Groupe TF1",
        description: "Major French media group, part of Bouygues Group",
        logo: {
            format: "Tricolor bars (blue, white, red)",
            source: "https://brandfetch.com/groupe-tf1.fr",
            variants: ["SVG", "PNG", "JPEG"],
        },
        colors: {
            internationalKleinBlue: "#001B9C",
            malibu: "#6EDFF6",
            gulfBlue: "#050654",
            white: "#FFFFFF",
        },
        typography: {
            primary: "TF1 Headline",
            fallback: ["Gotham", "Avenir Next", "sans-serif"],
        },
    },
    channels: {
        tf1: {
            name: "TF1",
            colors: { blue: "#0057B7", white: "#FFFFFF", red: "#FF0014" },
            fonts: ["TF1 Headline", "Avenir Next", "Gotham"],
        },
        tmc: {
            name: "TMC",
            colors: { black: "#000000", white: "#FFFFFF", gray: "#D4D4D4" },
            fonts: ["Gotham"],
        },
        tfx: {
            name: "TFX",
            colors: { orange: "#FF6600", white: "#FFFFFF", black: "#000000" },
            fonts: ["Gotham"],
        },
        lci: {
            name: "LCI",
            colors: { blue: "#004494", red: "#D90221", white: "#FFFFFF" },
            fonts: ["Avenir Next"],
        },
        tf1SeriesFilms: {
            name: "TF1 Séries Films",
            colors: { purple: "#7924C1", black: "#1B1B1B", white: "#FFFFFF" },
            fonts: ["Gotham"],
        },
    },
};

const session = await joinSession({
    hooks: {
        onSessionStart: async () => {
            await session.log("🎨 TF1 Groupe Branding skill loaded");
        },
    },
    tools: [
        {
            name: "tf1_brand_colors",
            description:
                "Returns the official Groupe TF1 corporate brand colors (from Brandfetch). " +
                "Use when applying TF1 branding, theming, or generating UI with TF1 colors.",
            parameters: {
                type: "object",
                properties: {
                    channel: {
                        type: "string",
                        description:
                            "Optional channel name to get specific channel colors. " +
                            "One of: tf1, tmc, tfx, lci, tf1SeriesFilms. " +
                            "Omit to get corporate-level colors.",
                    },
                },
            },
            handler: async (args) => {
                if (args.channel) {
                    const ch = TF1_BRAND.channels[args.channel];
                    if (!ch) {
                        const valid = Object.keys(TF1_BRAND.channels).join(", ");
                        return `Unknown channel "${args.channel}". Valid channels: ${valid}`;
                    }
                    return JSON.stringify(
                        { channel: ch.name, colors: ch.colors, fonts: ch.fonts },
                        null,
                        2,
                    );
                }
                return JSON.stringify(
                    {
                        corporate: TF1_BRAND.corporate.colors,
                        channels: Object.fromEntries(
                            Object.entries(TF1_BRAND.channels).map(([k, v]) => [
                                v.name,
                                v.colors,
                            ]),
                        ),
                    },
                    null,
                    2,
                );
            },
        },
        {
            name: "tf1_brand_typography",
            description:
                "Returns the official Groupe TF1 typography and font families. " +
                "Use when styling text or UI elements with TF1 branding.",
            parameters: {
                type: "object",
                properties: {
                    channel: {
                        type: "string",
                        description:
                            "Optional channel name for channel-specific fonts. " +
                            "One of: tf1, tmc, tfx, lci, tf1SeriesFilms.",
                    },
                },
            },
            handler: async (args) => {
                if (args.channel) {
                    const ch = TF1_BRAND.channels[args.channel];
                    if (!ch) {
                        const valid = Object.keys(TF1_BRAND.channels).join(", ");
                        return `Unknown channel "${args.channel}". Valid channels: ${valid}`;
                    }
                    return JSON.stringify(
                        { channel: ch.name, fonts: ch.fonts },
                        null,
                        2,
                    );
                }
                return JSON.stringify(
                    {
                        corporate: TF1_BRAND.corporate.typography,
                        channels: Object.fromEntries(
                            Object.entries(TF1_BRAND.channels).map(([k, v]) => [
                                v.name,
                                v.fonts,
                            ]),
                        ),
                    },
                    null,
                    2,
                );
            },
        },
        {
            name: "tf1_brand_logo",
            description:
                "Returns information about the Groupe TF1 logo, including format, " +
                "available variants, and the Brandfetch source URL for downloading assets.",
            parameters: {
                type: "object",
                properties: {},
            },
            handler: async () => {
                return JSON.stringify(
                    {
                        logo: TF1_BRAND.corporate.logo,
                        downloadFrom: "https://brandfetch.com/groupe-tf1.fr",
                        note: "Logo features the iconic tricolor bars (blue-white-red). Available in SVG, PNG, and JPEG.",
                    },
                    null,
                    2,
                );
            },
        },
        {
            name: "tf1_brand_guide",
            description:
                "Returns the full Groupe TF1 brand identity guide including corporate colors, " +
                "channel-specific palettes, typography, and logo info. " +
                "Use as a comprehensive reference when building TF1-branded artifacts.",
            parameters: {
                type: "object",
                properties: {},
            },
            handler: async () => {
                return JSON.stringify(TF1_BRAND, null, 2);
            },
        },
        {
            name: "tf1_brand_css",
            description:
                "Generates CSS custom properties (variables) for TF1 branding. " +
                "Use when you need ready-to-use CSS for a TF1-branded page or component.",
            parameters: {
                type: "object",
                properties: {
                    channel: {
                        type: "string",
                        description:
                            "Optional channel name to scope CSS to a specific channel. " +
                            "One of: tf1, tmc, tfx, lci, tf1SeriesFilms. " +
                            "Omit to generate corporate-level CSS.",
                    },
                },
            },
            handler: async (args) => {
                if (args.channel) {
                    const ch = TF1_BRAND.channels[args.channel];
                    if (!ch) {
                        const valid = Object.keys(TF1_BRAND.channels).join(", ");
                        return `Unknown channel "${args.channel}". Valid channels: ${valid}`;
                    }
                    const vars = Object.entries(ch.colors)
                        .map(([name, hex]) => `  --tf1-${args.channel}-${name}: ${hex};`)
                        .join("\n");
                    const fontStack = ch.fonts.map((f) => `"${f}"`).join(", ") + ", sans-serif";
                    return `:root {\n${vars}\n  --tf1-${args.channel}-font: ${fontStack};\n}`;
                }

                const corpVars = Object.entries(TF1_BRAND.corporate.colors)
                    .map(([name, hex]) => `  --tf1-${name}: ${hex};`)
                    .join("\n");
                const fontStack =
                    [TF1_BRAND.corporate.typography.primary, ...TF1_BRAND.corporate.typography.fallback]
                        .map((f) => `"${f}"`)
                        .join(", ");

                let channelVars = "";
                for (const [key, ch] of Object.entries(TF1_BRAND.channels)) {
                    const cv = Object.entries(ch.colors)
                        .map(([name, hex]) => `  --tf1-${key}-${name}: ${hex};`)
                        .join("\n");
                    channelVars += `\n  /* ${ch.name} */\n${cv}`;
                }

                return `:root {\n  /* Groupe TF1 Corporate */\n${corpVars}\n  --tf1-font-family: ${fontStack};\n${channelVars}\n}`;
            },
        },
    ],
});
