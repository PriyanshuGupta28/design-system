import { ImageResponse } from "next/og";

import { BLUEPRINT_CATEGORIES } from "@/blueprints/registry";

import { allComponents, blueprintSeo, componentSeo, TAGLINE } from "../../../_config/seo";
import { SITE, SITE_URL } from "../../../_config/site";

/**
 * Share images (Open Graph / Twitter), one per page: `/og/{type}/{slug}`.
 *
 * Built once at build time from `generateStaticParams`, so every request is a
 * cached static PNG. Deliberately light: no web fonts and no photos, only a
 * flat dark sheet with hairlines, so each file is a few tens of KB and every
 * crawler (Slack, X, LinkedIn, iMessage, Discord) fetches it quickly.
 * The drawing language matches the site: registration marks, dashed guides and
 * a dimension line, as on an engineering sheet.
 */
const WIDTH = 1200;
const HEIGHT = 630;
const INK = "#0a0a0b";
const PAPER = "#fafafa";
const MUTED = "#8a8a93";
const HAIRLINE = "#2a2a30";
const FRAME = 36;

type Kind = "home" | "components" | "blueprints" | "docs";

export function generateStaticParams() {
  return [
    { type: "home", slug: "default" },
    { type: "components", slug: "overview" },
    ...allComponents().map((item) => ({ type: "components", slug: item.slug })),
    { type: "docs", slug: "colors" },
    { type: "docs", slug: "typography" },
    { type: "docs", slug: "mcp" },
    { type: "docs", slug: "skill" },
    { type: "blueprints", slug: "overview" },
    ...BLUEPRINT_CATEGORIES.map((item) => ({ type: "blueprints", slug: item.slug })),
  ];
}

interface Card {
  eyebrow: string;
  title: string;
  subtitle: string;
  label: string;
}

function cardFor(type: string, slug: string): Card | null {
  const kind = type as Kind;
  if (kind === "home" && slug === "default") {
    return {
      eyebrow: "REACT · TAILWIND CSS · BASE UI",
      title: TAGLINE.charAt(0).toUpperCase() + TAGLINE.slice(1),
      subtitle: "Accessible components, 600+ blueprints and token theming. Free and open source.",
      label: "vane",
    };
  }
  if (kind === "components" && slug === "overview") {
    return {
      eyebrow: "REACT COMPONENTS",
      title: "Every component in Vane",
      subtitle: `${allComponents().length} accessible components on Base UI and Tailwind CSS.`,
      label: "components",
    };
  }
  if (kind === "components") {
    const entry = allComponents().find((item) => item.slug === slug);
    if (!entry) return null;
    const seo = componentSeo(slug);
    return {
      eyebrow: `REACT COMPONENT · ${seo.group.toUpperCase()}`,
      title: `React ${seo.title} component`,
      subtitle: seo.summary,
      label: slug,
    };
  }
  if (kind === "docs" && slug === "colors") {
    return {
      eyebrow: "FOUNDATIONS",
      title: "Every Tailwind CSS color",
      subtitle: "Click a shade to copy its class, hex or OKLCH. Ready to use in Vane.",
      label: "colors",
    };
  }
  if (kind === "docs" && slug === "typography") {
    return {
      eyebrow: "FOUNDATIONS",
      title: "Tailwind CSS typography",
      subtitle: "Sizes, weights, spacing and ready-made text styles, all click to copy.",
      label: "typography",
    };
  }
  if (kind === "docs" && slug === "mcp") {
    return {
      eyebrow: "FOR CODING AGENTS",
      title: "Vane MCP server",
      subtitle: "Your agent looks up components, blueprints and tokens instead of guessing.",
      label: "mcp",
    };
  }
  if (kind === "docs" && slug === "skill") {
    return {
      eyebrow: "FOR CODING AGENTS",
      title: "Vane agent skill",
      subtitle: "The workflow and rules for building with Vane, in your project.",
      label: "SKILL.md",
    };
  }
  if (kind === "blueprints" && slug === "overview") {
    return {
      eyebrow: "BLUEPRINTS",
      title: "600+ free React components and blocks",
      subtitle: `${BLUEPRINT_CATEGORIES.length} categories of Tailwind CSS examples. Copy, paste, ship.`,
      label: "blueprints",
    };
  }
  if (kind === "blueprints") {
    const seo = blueprintSeo(slug);
    if (!seo) return null;
    return {
      eyebrow: "REACT BLUEPRINTS",
      title: `${seo.count} React ${seo.noun} examples`,
      subtitle: "Free Tailwind CSS and Base UI blueprints. Accessible, themeable, TypeScript.",
      label: slug,
    };
  }
  return null;
}

/** A registration mark: a plus, drawn as two bars so it needs no SVG. */
function Plus({ x, y, size = 22, color = MUTED }: { x: number; y: number; size?: number; color?: string }) {
  return (
    <div style={{ position: "absolute", left: x - size / 2, top: y - size / 2, width: size, height: size, display: "flex" }}>
      <div style={{ position: "absolute", left: size / 2 - 0.5, top: 0, width: 1, height: size, background: color }} />
      <div style={{ position: "absolute", top: size / 2 - 0.5, left: 0, height: 1, width: size, background: color }} />
    </div>
  );
}

function sizeFor(title: string) {
  if (title.length > 46) return 58;
  if (title.length > 30) return 68;
  return 80;
}

export async function GET(_request: Request, { params }: RouteContext<"/og/[type]/[slug]">) {
  const { type, slug } = await params;
  const card = cardFor(type, slug);
  if (!card) return new Response("Not found", { status: 404 });

  const host = new URL(SITE_URL).host;
  const right = WIDTH - FRAME;
  const bottom = HEIGHT - FRAME;

  return new ImageResponse(
    (
      <div
        style={{
          width: WIDTH,
          height: HEIGHT,
          display: "flex",
          position: "relative",
          background: INK,
          color: PAPER,
        }}
      >
        {/* Sheet frame */}
        <div
          style={{
            position: "absolute",
            left: FRAME,
            top: FRAME,
            right: FRAME,
            bottom: FRAME,
            border: `1px solid ${HAIRLINE}`,
            display: "flex",
          }}
        />
        {/* Dashed guides */}
        <div style={{ position: "absolute", left: FRAME, right: FRAME, top: 150, height: 0, borderTop: `1px dashed ${HAIRLINE}`, display: "flex" }} />
        <div style={{ position: "absolute", left: FRAME, right: FRAME, top: 500, height: 0, borderTop: `1px dashed ${HAIRLINE}`, display: "flex" }} />
        <div style={{ position: "absolute", top: FRAME, bottom: FRAME, left: 760, width: 0, borderLeft: `1px dashed ${HAIRLINE}`, display: "flex" }} />

        {/* Corner and intersection marks */}
        <Plus x={FRAME} y={FRAME} size={26} color={PAPER} />
        <Plus x={right} y={FRAME} size={26} color={PAPER} />
        <Plus x={FRAME} y={bottom} size={26} color={PAPER} />
        <Plus x={right} y={bottom} size={26} color={PAPER} />
        <Plus x={760} y={150} />
        <Plus x={760} y={500} />
        <Plus x={FRAME} y={150} />
        <Plus x={right} y={500} />

        {/* Blueprint of a component: dashed outline with a dimension line */}
        <div
          style={{
            position: "absolute",
            left: 820,
            top: 190,
            width: 300,
            height: 220,
            border: `2px dashed ${MUTED}`,
            borderRadius: 28,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div style={{ width: 200, height: 72, borderRadius: 18, border: `2px solid ${PAPER}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, color: PAPER }}>
            {card.label.length > 12 ? card.label.slice(0, 12) : card.label}
          </div>
        </div>
        <div style={{ position: "absolute", left: 820, top: 440, width: 300, height: 1, background: MUTED, display: "flex" }} />
        <div style={{ position: "absolute", left: 820, top: 430, width: 1, height: 21, background: MUTED, display: "flex" }} />
        <div style={{ position: "absolute", left: 1120, top: 430, width: 1, height: 21, background: MUTED, display: "flex" }} />
        <div style={{ position: "absolute", left: 820, top: 455, width: 300, display: "flex", justifyContent: "center", fontSize: 18, color: MUTED }}>
          {slug === "default" || slug === "overview" ? "tokens" : "Base UI · Tailwind"}
        </div>

        {/* Text */}
        <div
          style={{
            position: "absolute",
            left: 84,
            top: 190,
            width: 640,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div style={{ display: "flex", fontSize: 20, letterSpacing: 3, color: MUTED }}>{card.eyebrow}</div>
          <div
            style={{
              display: "flex",
              marginTop: 22,
              fontSize: sizeFor(card.title),
              lineHeight: 1.04,
              letterSpacing: -3,
              fontWeight: 700,
            }}
          >
            {card.title}
          </div>
          <div style={{ display: "flex", marginTop: 26, fontSize: 28, lineHeight: 1.35, color: MUTED }}>
            {card.subtitle.length > 110 ? `${card.subtitle.slice(0, 107)}...` : card.subtitle}
          </div>
        </div>

        {/* Brand row */}
        <div style={{ position: "absolute", left: 84, top: 530, display: "flex", alignItems: "center" }}>
          <div style={{ width: 36, height: 36, borderRadius: 9, background: PAPER, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 14, height: 14, borderRadius: 3, background: INK, display: "flex" }} />
          </div>
          <div style={{ display: "flex", marginLeft: 14, fontSize: 28, fontWeight: 700 }}>{SITE.name}</div>
          <div style={{ display: "flex", marginLeft: 18, fontSize: 22, color: MUTED }}>{host}</div>
        </div>
      </div>
    ),
    {
      width: WIDTH,
      height: HEIGHT,
      headers: { "Cache-Control": "public, max-age=31536000, s-maxage=31536000, immutable" },
    },
  );
}
