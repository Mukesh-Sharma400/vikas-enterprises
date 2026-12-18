// Design tokens, exposed to styled-components as `theme.colors`,
// `theme.shadows` and `theme.radii`, and to plain CSS (globals.css) as
// CSS variables (--color-*).

export const colors = {
  primary: "#1b6ae0", // brand blue: buttons, links, icons (white text passes AA)
  primaryBright: "#207cf2", // logo blue: accents on dark backgrounds
  primaryDark: "#1456b8", // hover state of primary buttons
  primarySoft: "#e8f0fc", // icon chips, tags
  ink: "#0d1b2e", // headings, dark sections, footer
  inkSoft: "#16294a", // cards on dark sections
  text: "#2c3a50", // body text
  muted: "#5f6b7d", // secondary text
  paper: "#f6f4ef", // page background
  paperDeep: "#ece8df", // alternate section background
  surface: "#ffffff", // cards
  line: "#e2ded4", // borders and dividers on light backgrounds
  lineDark: "rgba(246, 244, 239, 0.14)", // borders on dark backgrounds
  onDark: "#f6f4ef", // text on dark backgrounds
  onDarkMuted: "rgba(246, 244, 239, 0.72)",
  overlay: "rgba(13, 27, 46, 0.6)", // behind popups
  whatsapp: "#1fa855",
  danger: "#c0392b",
};

export const shadows = {
  sm: "0 1px 2px rgba(13, 27, 46, 0.06), 0 1px 3px rgba(13, 27, 46, 0.08)",
  md: "0 8px 24px -8px rgba(13, 27, 46, 0.16)",
  lg: "0 24px 48px -16px rgba(13, 27, 46, 0.28)",
  focus: "0 0 0 3px rgba(27, 106, 224, 0.35)",
};

export const radii = {
  sm: "10px",
  md: "16px",
  lg: "24px",
  xl: "32px",
  pill: "999px",
};

// camelCase token name -> --color-kebab-case CSS variable
export const cssVariables = Object.entries(colors)
  .map(
    ([name, value]) =>
      `--color-${name.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase())}: ${value};`,
  )
  .join("\n");
