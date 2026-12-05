import type { Palette, ThemeId } from "./types";

// GitCanvas themes. Each theme is a hand-tuned set of ten colours per appearance.
// themePalette() maps them onto the same Material 3 roles that palette() produces,
// so every block, the live preview and the editor use them without special cases.

export interface ThemeColors {
  background: string;
  sidebar: string;
  surface: string;
  elevated: string;
  primary: string;
  secondary: string;
  highlight: string;
  text: string;
  muted: string;
  border: string;
}

export interface ThemeDef {
  id: ThemeId;
  dark: ThemeColors;
  light: ThemeColors;
}

export const THEMES: ThemeDef[] = [
  {
    id: "cyberTerminal",
    dark: {
      background: "#080D16", sidebar: "#0D1421", surface: "#111C2C", elevated: "#18283B",
      primary: "#00F5D4", secondary: "#784BFF", highlight: "#B7FF5A",
      text: "#F1F5F9", muted: "#94A3B8", border: "#26364A",
    },
    light: {
      background: "#F1F6FA", sidebar: "#E6EFF5", surface: "#FFFFFF", elevated: "#D6E3EC",
      primary: "#00796B", secondary: "#5A34D6", highlight: "#4D7C0F",
      text: "#0B1220", muted: "#475569", border: "#B9CBD9",
    },
  },
  {
    id: "hackerWorkstation",
    dark: {
      background: "#080B08", sidebar: "#0E160F", surface: "#142017", elevated: "#1C2C20",
      primary: "#39FF14", secondary: "#A3FF68", highlight: "#D4F7D4",
      text: "#E8F5E9", muted: "#94B59A", border: "#29432D",
    },
    light: {
      background: "#F2F8F2", sidebar: "#E5EFE5", surface: "#FFFFFF", elevated: "#D5E5D6",
      primary: "#177409", secondary: "#3B7A12", highlight: "#2B5C33",
      text: "#0A140B", muted: "#425E48", border: "#B5CDB7",
    },
  },
  {
    id: "quantumFusion",
    dark: {
      background: "#0A0A16", sidebar: "#111125", surface: "#19172E", elevated: "#24203E",
      primary: "#A855F7", secondary: "#00D9FF", highlight: "#FF4ECD",
      text: "#F5F3FF", muted: "#A5A0BD", border: "#353052",
    },
    light: {
      background: "#F6F3FE", sidebar: "#ECE6FA", surface: "#FFFFFF", elevated: "#DDD3F4",
      primary: "#7E22CE", secondary: "#036A9C", highlight: "#BE185D",
      text: "#1A1030", muted: "#5A5377", border: "#CDC0EA",
    },
  },
  {
    id: "synthwaveDeveloper",
    dark: {
      background: "#10091F", sidebar: "#180F2A", surface: "#21123A", elevated: "#2D1950",
      primary: "#FF3CAC", secondary: "#784BFF", highlight: "#00E5FF",
      text: "#FAF5FF", muted: "#B7A7CC", border: "#44305F",
    },
    light: {
      background: "#FFF4FA", sidebar: "#FAE6F2", surface: "#FFFFFF", elevated: "#F2D5E7",
      primary: "#C0156F", secondary: "#5A34D6", highlight: "#0B7285",
      text: "#240F3A", muted: "#6A4C84", border: "#E0BFD4",
    },
  },
  {
    id: "arcticDeveloper",
    dark: {
      background: "#091522", sidebar: "#102033", surface: "#142B40", elevated: "#1C3851",
      primary: "#45C8FF", secondary: "#8A9BFF", highlight: "#A8F0FF",
      text: "#E6F7FF", muted: "#9DB8CB", border: "#29465D",
    },
    light: {
      background: "#F0F7FC", sidebar: "#E2EEF7", surface: "#FFFFFF", elevated: "#D0E3F0",
      primary: "#0B6BA8", secondary: "#4A58D0", highlight: "#0B7285",
      text: "#0A1B2A", muted: "#44607A", border: "#B7D1E3",
    },
  },
];

export const THEME_IDS = THEMES.map((t) => t.id);

export function isThemeId(v: unknown): v is ThemeId {
  return typeof v === "string" && (THEME_IDS as string[]).includes(v);
}

export function themeColors(id: ThemeId, dark: boolean): ThemeColors {
  const t = THEMES.find((x) => x.id === id) ?? THEMES[0];
  return dark ? t.dark : t.light;
}

// Colour helpers
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));

export function blend(a: string, b: string, t: number) {
  const pa = rgb(a);
  const pb = rgb(b);
  return "#" + pa.map((x, i) => Math.round(x + (pb[i] - x) * t).toString(16).padStart(2, "0")).join("").toUpperCase();
}

function luminance(h: string) {
  const [r, g, b] = rgb(h).map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a: string, b: string) {
  const la = luminance(a);
  const lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

// Moves fg toward black or white until it reaches the contrast ratio against bg.
function ensure(fg: string, bg: string, min = 4.5) {
  if (contrast(fg, bg) >= min) return fg;
  const target = luminance(bg) > 0.4 ? "#000000" : "#FFFFFF";
  for (let t = 0.05; t <= 1; t += 0.05) {
    const c = blend(fg, target, t);
    if (contrast(c, bg) >= min) return c;
  }
  return target;
}

const cache = new Map<string, Palette>();

export function themePalette(id: ThemeId, dark: boolean): Palette {
  const key = `${id}:${dark ? "d" : "l"}`;
  const hit = cache.get(key);
  if (hit) return hit;
  const c = themeColors(id, dark);
  const base = dark ? c.background : "#FFFFFF";

  const lowest = dark ? c.sidebar : c.surface;
  const low = dark ? c.surface : c.sidebar;
  const container = blend(low, c.elevated, 0.5);
  const high = c.elevated;
  const highest = blend(c.elevated, c.border, 0.55);

  const pc = blend(dark ? c.elevated : c.sidebar, c.primary, dark ? 0.3 : 0.2);
  const sc = blend(dark ? c.elevated : c.sidebar, c.secondary, dark ? 0.3 : 0.2);
  const tc = blend(dark ? c.elevated : c.sidebar, c.highlight, dark ? 0.3 : 0.2);

  const errorBase = dark ? "#FF7A7A" : "#B3261E";
  const errorContainer = dark ? "#5C1A1A" : "#F9DEDC";

  const p: Palette = {
    primary: c.primary,
    onPrimary: ensure(base, c.primary),
    primaryContainer: pc,
    onPrimaryContainer: ensure(dark ? blend(c.primary, c.text, 0.55) : blend(c.primary, "#000000", 0.35), pc),
    secondary: c.secondary,
    onSecondary: ensure(base, c.secondary),
    secondaryContainer: sc,
    onSecondaryContainer: ensure(dark ? blend(c.secondary, c.text, 0.6) : blend(c.secondary, "#000000", 0.35), sc),
    tertiary: c.highlight,
    onTertiary: ensure(base, c.highlight),
    tertiaryContainer: tc,
    onTertiaryContainer: ensure(dark ? blend(c.highlight, c.text, 0.5) : blend(c.highlight, "#000000", 0.35), tc),
    error: errorBase,
    onError: ensure(base, errorBase),
    errorContainer,
    onErrorContainer: ensure(dark ? "#FFDAD6" : "#410E0B", errorContainer),
    surface: c.background,
    surfaceDim: dark ? c.background : blend(c.background, c.border, 0.35),
    surfaceBright: dark ? blend(c.elevated, c.border, 0.35) : c.surface,
    surfaceContainerLowest: lowest,
    surfaceContainerLow: low,
    surfaceContainer: container,
    surfaceContainerHigh: high,
    surfaceContainerHighest: highest,
    onSurface: c.text,
    onSurfaceVariant: ensure(c.muted, low, 4.5),
    outline: ensure(blend(c.muted, c.border, 0.35), low, 3),
    outlineVariant: c.border,
    inverseSurface: c.text,
    inverseOnSurface: c.background,
    inversePrimary: dark ? themeColors(id, false).primary : themeColors(id, true).primary,
    scrim: "#000000",
    shadow: "#000000",
  };
  cache.set(key, p);
  return p;
}
