import { useMemo } from "react";
import type { ComponentType, CSSProperties, ReactNode } from "react";
import { Link } from "react-router";
import ReactMarkdown from "react-markdown";
import type { ExtraProps } from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeSlug from "rehype-slug";
import rehypeKatex from "rehype-katex";
import rehypeOwnedText from "./rehypeOwnedText.js";
/* KaTeX styles ride along with this component's chunk so pages that never
 * render markdown don't download them (previously imported in main.tsx). */
import "katex/dist/katex.min.css";
import EntrancePupilDiagram from "../diagram/EntrancePupilDiagram.js";
import ExitPupilDiagram from "../diagram/ExitPupilDiagram.js";
import TelecentricityDiagram from "../diagram/TelecentricityDiagram.js";
import WorkingFNumberDiagram from "../diagram/WorkingFNumberDiagram.js";
import PVDiagram from "../diagram/PVDiagram.js";
import LocaDiagram from "../diagram/LocaDiagram.js";
import MTFDiagram from "../diagram/MTFDiagram.js";
import CausticDiagram from "../diagram/sphericalAberration/CausticDiagram.js";
import ThreeDescriptionsDiagram from "../diagram/sphericalAberration/ThreeDescriptionsDiagram.js";
import ZonalCurvesDiagram from "../diagram/sphericalAberration/ZonalCurvesDiagram.js";
import CoreHaloDiagram from "../diagram/sphericalAberration/CoreHaloDiagram.js";
import ApertureSweepDiagram from "../diagram/sphericalAberration/ApertureSweepDiagram.js";
import FrontRearDefocusDiagram from "../diagram/sphericalAberration/FrontRearDefocusDiagram.js";
import SpherochromatismDiagram from "../diagram/sphericalAberration/SpherochromatismDiagram.js";
import LensBendingDiagram from "../diagram/sphericalAberration/LensBendingDiagram.js";
import DesignGoalsDiagram from "../diagram/sphericalAberration/DesignGoalsDiagram.js";
import ThreeMeaningsDiagram from "../diagram/diffractiveOptics/ThreeMeaningsDiagram.js";
import PhaseToZonesDiagram from "../diagram/diffractiveOptics/PhaseToZonesDiagram.js";
import OrdersAndBlazeDiagram from "../diagram/diffractiveOptics/OrdersAndBlazeDiagram.js";
import ModelScopeDiagram from "../diagram/diffractiveOptics/ModelScopeDiagram.js";
import ReversedColorDiagram from "../diagram/diffractiveOptics/ReversedColorDiagram.js";
import DispersionMapDiagram from "../diagram/diffractiveOptics/DispersionMapDiagram.js";
import HybridPowerBudgetDiagram from "../diagram/diffractiveOptics/HybridPowerBudgetDiagram.js";
import TelephotoPackagingDiagram from "../diagram/diffractiveOptics/TelephotoPackagingDiagram.js";
import StrayLightMechanismsDiagram from "../diagram/diffractiveOptics/StrayLightMechanismsDiagram.js";
import LayerStructuresDiagram from "../diagram/diffractiveOptics/LayerStructuresDiagram.js";
import BlazeConditionDiagram from "../diagram/diffractiveOptics/BlazeConditionDiagram.js";
import PlacementDiagram from "../diagram/diffractiveOptics/PlacementDiagram.js";
import DesignsNormalizedTrackDiagram from "../diagram/diffractiveOptics/DesignsNormalizedTrackDiagram.js";
import DesignsCommonScaleDiagram from "../diagram/diffractiveOptics/DesignsCommonScaleDiagram.js";
import SpecialElementsDiagram from "../diagram/diffractiveOptics/SpecialElementsDiagram.js";
import ChromaticContributionsDiagram from "../diagram/diffractiveOptics/ChromaticContributionsDiagram.js";
import DispersionFrozenDiagram from "../diagram/diffractiveOptics/DispersionFrozenDiagram.js";
import UnwantedOrderGeometryDiagram from "../diagram/diffractiveOptics/UnwantedOrderGeometryDiagram.js";
import ZoomStatesDiagram from "../diagram/diffractiveOptics/ZoomStatesDiagram.js";
import LikeForLikeDiagram from "../diagram/diffractiveOptics/LikeForLikeDiagram.js";
import PhaseSurfaceLeverageDiagram from "../diagram/diffractiveOptics/PhaseSurfaceLeverageDiagram.js";
import TelephotoRatioConvergenceDiagram from "../diagram/diffractiveOptics/TelephotoRatioConvergenceDiagram.js";
import type { Theme } from "../../types/theme.js";
import { SITE_URL, canonicalPagePath, localizedPagePath, normalizeSitePageUrl } from "../../utils/seo/siteUrls.js";

type MarkdownVariant = "article" | "description";

interface ThemedMarkdownProps {
  markdown: string;
  theme: Theme;
  variant: MarkdownVariant;
  isDark?: boolean;
  isStartHere?: boolean;
}

export default function ThemedMarkdown({
  markdown,
  theme: t,
  variant,
  isDark = false,
  isStartHere = false,
}: ThemedMarkdownProps) {
  const article = variant === "article";
  const components = useMemo(
    () => ({
      h1: ({ children, id }: { children?: ReactNode; id?: string }) => (
        <h1
          id={id}
          style={{
            fontSize: article ? 20 : 16,
            fontWeight: 700,
            color: t.descH1,
            margin: article ? "18px 0 8px" : "14px 0 6px",
            fontFamily: "'DM Sans','Helvetica Neue',sans-serif",
            letterSpacing: "0.02em",
            scrollMarginTop: article ? 88 : undefined,
          }}
        >
          {children}
        </h1>
      ),
      h2: ({ children, id }: { children?: ReactNode; id?: string }) => (
        <h2
          id={id}
          style={{
            fontSize: article ? 16 : 13,
            fontWeight: 600,
            color: t.descH2,
            margin: article ? "16px 0 6px" : "14px 0 4px",
            letterSpacing: article ? "0.04em" : "0.06em",
            scrollMarginTop: article ? 88 : undefined,
          }}
        >
          {children}
        </h2>
      ),
      h3: ({ children, id }: { children?: ReactNode; id?: string }) => (
        <h3
          id={id}
          style={{
            fontSize: article ? 14 : 12,
            fontWeight: 600,
            color: t.descH2,
            margin: article ? "12px 0 4px" : "10px 0 3px",
            letterSpacing: "0.04em",
            scrollMarginTop: article ? 88 : undefined,
          }}
        >
          {children}
        </h3>
      ),
      p: ({ children, node }: { children?: ReactNode } & ExtraProps) =>
        isImageOnlyParagraph(node) ? (
          <>{children}</>
        ) : (
          <p
            style={{
              margin: article ? "8px 0" : "6px 0",
              fontSize: article ? 13 : 12,
              color: t.descText,
              lineHeight: 1.7,
            }}
          >
            {children}
          </p>
        ),
      strong: ({ children }: { children?: ReactNode }) => (
        <strong style={{ color: t.descH2, fontWeight: 600 }}>{children}</strong>
      ),
      a: ({ href, id, children }: { href?: string; id?: string; children?: ReactNode }) => {
        const linkStyle: CSSProperties = {
          color: t.descLinkColor,
          textDecoration: "none",
          borderBottom: `1px solid ${t.descLinkColor}40`,
        };

        if (article && (href?.startsWith("/lens/") || href?.startsWith(`${SITE_URL}/lens/`))) {
          /* Preserve the source article referrer while isolating the new tab. */
          return (
            <a
              id={id}
              href={normalizeSitePageUrl(localizedPagePath(href))}
              target="_blank"
              rel="noopener"
              style={linkStyle}
            >
              {children}
            </a>
          );
        }
        if (article && href?.startsWith("/")) {
          const state = isStartHere && href.startsWith("/articles/") ? { fromStartHere: true } : undefined;
          return (
            <Link id={id} to={canonicalPagePath(href)} state={state} style={linkStyle}>
              {children}
            </Link>
          );
        }
        if (article && href?.startsWith("#")) {
          return (
            <a id={id} href={href} style={{ ...linkStyle, scrollMarginTop: 88 }}>
              {children}
            </a>
          );
        }
        return (
          <a id={id} href={href} target="_blank" rel="noopener noreferrer" style={linkStyle}>
            {children}
          </a>
        );
      },
      code: ({ className, children }: { className?: string; children?: ReactNode }) => {
        const isBlock = className?.startsWith("language-");
        if (isBlock) return <code style={{ fontSize: article ? 12 : 11 }}>{children}</code>;
        return (
          <code
            style={{
              background: t.descCodeBg,
              padding: "1px 5px",
              borderRadius: 3,
              fontSize: article ? 12 : 11,
              color: t.descLinkColor,
            }}
          >
            {children}
          </code>
        );
      },
      pre: ({ children }: { children?: ReactNode }) => (
        <pre
          style={{
            background: t.descCodeBg,
            padding: article ? 14 : 12,
            borderRadius: 6,
            overflow: "auto",
            margin: article ? "12px 0" : "10px 0",
            fontSize: article ? 12 : 11,
            lineHeight: 1.5,
          }}
        >
          {children}
        </pre>
      ),
      ul: ({ children }: { children?: ReactNode }) => (
        <ul
          style={{
            paddingLeft: article ? 22 : 20,
            margin: article ? "8px 0" : "6px 0",
            fontSize: article ? 13 : 12,
            color: t.descText,
            lineHeight: 1.7,
          }}
        >
          {children}
        </ul>
      ),
      ol: ({ children }: { children?: ReactNode }) => (
        <ol
          style={{
            paddingLeft: article ? 22 : 20,
            margin: article ? "8px 0" : "6px 0",
            fontSize: article ? 13 : 12,
            color: t.descText,
            lineHeight: 1.7,
          }}
        >
          {children}
        </ol>
      ),
      li: ({ children, id }: { children?: ReactNode; id?: string }) => (
        <li id={id} style={{ marginBottom: article ? 4 : 3, scrollMarginTop: article ? 88 : undefined }}>
          {children}
        </li>
      ),
      blockquote: ({ children }: { children?: ReactNode }) => (
        <blockquote
          style={{
            borderLeft: `3px solid ${t.descLinkColor}`,
            paddingLeft: article ? 16 : 14,
            margin: article ? "12px 0" : "10px 0",
            color: t.muted,
          }}
        >
          {children}
        </blockquote>
      ),
      table: ({ children }: { children?: ReactNode }) => (
        <div style={{ overflowX: "auto", margin: article ? "12px 0" : "10px 0" }}>
          <table style={{ borderCollapse: "collapse", width: "100%", fontSize: article ? 12 : 11 }}>{children}</table>
        </div>
      ),
      thead: ({ children }: { children?: ReactNode }) => (
        <thead style={{ background: t.descTableHeaderBg }}>{children}</thead>
      ),
      th: ({ children }: { children?: ReactNode }) => (
        <th
          style={{
            border: `1px solid ${t.descTableBorder}`,
            padding: "6px 10px",
            textAlign: "left",
            color: t.descH2,
            fontWeight: 600,
            fontSize: article ? 11.5 : 10.5,
          }}
        >
          {children}
        </th>
      ),
      td: ({ children }: { children?: ReactNode }) => (
        <td
          style={{
            border: `1px solid ${t.descTableBorder}`,
            padding: "5px 10px",
            color: t.descText,
            fontSize: article ? 11.5 : 10.5,
          }}
        >
          {children}
        </td>
      ),
      hr: () => (
        <hr style={{ border: "none", borderTop: `1px solid ${t.descBorder}`, margin: article ? "18px 0" : "16px 0" }} />
      ),
      img: ({ src, alt }: { src?: string; alt?: string }) => renderMarkdownImage(src, alt, t, isDark),
    }),
    [article, t, isDark, isStartHere],
  );

  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm, remarkMath]}
      rehypePlugins={article ? [rehypeSlug, rehypeKatex, rehypeOwnedText] : [rehypeKatex, rehypeOwnedText]}
      components={components}
    >
      {markdown}
    </ReactMarkdown>
  );
}

/* Markdown wraps a lone image in a paragraph, but every image here renders as a
 * block <figure>, which HTML forbids inside <p>: browsers close the paragraph
 * early and React warns in development. Image-only paragraphs render bare. */
function isImageOnlyParagraph(node: ExtraProps["node"]): boolean {
  const content = node?.children.filter((child) => !(child.type === "text" && child.value.trim() === "")) ?? [];
  const [only] = content;
  return content.length === 1 && only?.type === "element" && only.tagName === "img";
}

/* The spherical-aberration series references its figures by static asset path;
 * each path substitutes the matching themed inline diagram. */
const SPHERICAL_ABERRATION_DIAGRAMS: ReadonlyArray<[string, ComponentType<{ isDark: boolean }>]> = [
  ["spherical-aberration/01-caustic", CausticDiagram],
  ["spherical-aberration/02-three-descriptions", ThreeDescriptionsDiagram],
  ["spherical-aberration/03-zonal-curves", ZonalCurvesDiagram],
  ["spherical-aberration/04-core-halo", CoreHaloDiagram],
  ["spherical-aberration/05-aperture-sweep", ApertureSweepDiagram],
  ["spherical-aberration/06-front-rear-defocus", FrontRearDefocusDiagram],
  ["spherical-aberration/07-spherochromatism", SpherochromatismDiagram],
  ["spherical-aberration/08-lens-bending", LensBendingDiagram],
  ["spherical-aberration/09-design-goals", DesignGoalsDiagram],
];

/* The diffractive-optics series does the same for its 22 figures. */
const DIFFRACTIVE_OPTICS_DIAGRAMS: ReadonlyArray<[string, ComponentType<{ isDark: boolean }>]> = [
  ["diffractive-optics/01-three-meanings", ThreeMeaningsDiagram],
  ["diffractive-optics/02-phase-to-zones", PhaseToZonesDiagram],
  ["diffractive-optics/03-orders-and-blaze", OrdersAndBlazeDiagram],
  ["diffractive-optics/04-model-scope", ModelScopeDiagram],
  ["diffractive-optics/05-reversed-color", ReversedColorDiagram],
  ["diffractive-optics/06-dispersion-map", DispersionMapDiagram],
  ["diffractive-optics/07-hybrid-power-budget", HybridPowerBudgetDiagram],
  ["diffractive-optics/08-telephoto-packaging", TelephotoPackagingDiagram],
  ["diffractive-optics/09-stray-light-mechanisms", StrayLightMechanismsDiagram],
  ["diffractive-optics/10-layer-structures", LayerStructuresDiagram],
  ["diffractive-optics/11-blaze-condition", BlazeConditionDiagram],
  ["diffractive-optics/12-placement", PlacementDiagram],
  ["diffractive-optics/13-designs-normalized-track", DesignsNormalizedTrackDiagram],
  ["diffractive-optics/14-designs-common-scale", DesignsCommonScaleDiagram],
  ["diffractive-optics/15-special-elements", SpecialElementsDiagram],
  ["diffractive-optics/16-chromatic-contributions", ChromaticContributionsDiagram],
  ["diffractive-optics/17-dispersion-frozen", DispersionFrozenDiagram],
  ["diffractive-optics/18-unwanted-order-geometry", UnwantedOrderGeometryDiagram],
  ["diffractive-optics/19-zoom-states", ZoomStatesDiagram],
  ["diffractive-optics/20-like-for-like", LikeForLikeDiagram],
  ["diffractive-optics/21-phase-surface-leverage", PhaseSurfaceLeverageDiagram],
  ["diffractive-optics/22-telephoto-ratio-convergence", TelephotoRatioConvergenceDiagram],
];

const SERIES_DIAGRAMS = [...SPHERICAL_ABERRATION_DIAGRAMS, ...DIFFRACTIVE_OPTICS_DIAGRAMS];

function renderMarkdownImage(src: string | undefined, alt: string | undefined, t: Theme, isDark: boolean) {
  const caption = alt ? (
    <figcaption style={{ marginTop: 6, fontSize: 11, color: t.muted, fontStyle: "italic" }}>{alt}</figcaption>
  ) : null;

  for (const [pathToken, SeriesDiagram] of SERIES_DIAGRAMS) {
    if (src?.includes(pathToken)) {
      /* The min-width keeps the 640-unit figures from shrinking their labels
       * below legibility on phones; narrow viewports scroll horizontally. */
      return (
        <figure style={{ margin: "24px 0", textAlign: "center" }}>
          <div style={{ overflowX: "auto" }}>
            <div style={{ minWidth: 560 }}>
              <SeriesDiagram isDark={isDark} />
            </div>
          </div>
          {caption}
        </figure>
      );
    }
  }

  if (src?.includes("entrance-pupil")) {
    return (
      <figure style={{ margin: "24px 0", textAlign: "center" }}>
        <EntrancePupilDiagram isDark={isDark} />
        {caption}
      </figure>
    );
  }
  if (src?.includes("exit-pupil")) {
    return (
      <figure style={{ margin: "24px 0", textAlign: "center" }}>
        <ExitPupilDiagram isDark={isDark} />
        {caption}
      </figure>
    );
  }
  if (src?.includes("telecentricity")) {
    return (
      <figure style={{ margin: "24px 0", textAlign: "center" }}>
        <TelecentricityDiagram isDark={isDark} />
        {caption}
      </figure>
    );
  }
  if (src?.includes("working-fnumber")) {
    return (
      <figure style={{ margin: "24px 0", textAlign: "center" }}>
        <WorkingFNumberDiagram isDark={isDark} />
        {caption}
      </figure>
    );
  }
  if (src?.includes("pv-diagram")) {
    return (
      <figure style={{ margin: "24px 0", textAlign: "center" }}>
        <PVDiagram isDark={isDark} />
        {caption}
      </figure>
    );
  }
  if (src?.includes("loca-diagram")) {
    return (
      <figure style={{ margin: "24px 0", textAlign: "center" }}>
        <LocaDiagram isDark={isDark} />
        {caption}
      </figure>
    );
  }
  if (src?.includes("mtf-diagram")) {
    return (
      <figure style={{ margin: "24px 0", textAlign: "center" }}>
        <MTFDiagram isDark={isDark} />
        {caption}
      </figure>
    );
  }

  return (
    <figure style={{ margin: "24px 0", textAlign: "center" }}>
      <img
        src={src}
        alt={alt ?? ""}
        style={{ maxWidth: "100%", height: "auto", borderRadius: 6, border: `1px solid ${t.descTableBorder}` }}
      />
      {caption}
    </figure>
  );
}
