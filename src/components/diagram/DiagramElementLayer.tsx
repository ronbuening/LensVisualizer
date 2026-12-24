/**
 * DiagramElementLayer — interactive lens-element paths and asphere accents.
 *
 * Separates the clickable glass paths from the rest of the SVG so the parent
 * renderer only coordinates layout and render order.
 */

import { memo, useMemo } from "react";
import { ENABLE_ASPH_DIAMOND_FILL } from "../../utils/featureFlags.js";
import type { RuntimeLens, ElementShape, SurfaceAccentPathData } from "../../types/optics.js";
import type { Theme } from "../../types/theme.js";
import { msg } from "../../i18n/viewerMsg.js";

interface DiagramElementLayerProps {
  lens: RuntimeLens;
  shapes: ElementShape[];
  standaloneMirrors?: SurfaceAccentPathData[];
  theme: Theme;
  filterId: string;
  act: number | null;
  sel: number | null;
  zoomPanActive?: boolean;
  onHover: (eid: number | null) => void;
  onSelect: (eid: number | null) => void;
}

/** The two elements of a cemented pair both list the surface they share; draw its mark once. */
function onePerSurface<Mark>(marks: Mark[], surfaceKey: (mark: Mark) => string | number): Mark[] {
  return [...new Map(marks.map((mark) => [surfaceKey(mark), mark])).values()];
}

const DiagramElementLayer = memo(function DiagramElementLayer({
  lens: L,
  shapes,
  standaloneMirrors = [],
  theme: t,
  filterId,
  act,
  sel,
  zoomPanActive,
  onHover,
  onSelect,
}: DiagramElementLayerProps) {
  const elementById = useMemo(() => new Map(L.elements.map((element) => [element.id, element])), [L.elements]);

  const accents = onePerSurface(
    [...shapes.flatMap(({ surfaceAccentPaths }) => surfaceAccentPaths || []), ...standaloneMirrors],
    ({ kind, surfIdx }) => `${kind}-${surfIdx}`,
  );
  const asphMarks = onePerSurface(
    shapes.flatMap(({ asphPaths }) => asphPaths || []),
    ({ surfIdx }) => surfIdx,
  );

  return (
    <>
      {shapes.map(({ eid, d: path, fillRule }) => {
        const element = elementById.get(eid)!;
        const highlighted = act === eid;
        const selected = sel === eid;
        const toggleSelect = (): void => onSelect(selected ? null : eid);
        return (
          <path
            key={eid}
            d={path}
            fill={t.elemFill(element, highlighted)}
            fillRule={fillRule}
            stroke={t.elemStroke(element, highlighted)}
            strokeWidth={highlighted ? t.elemStrokeActive : t.elemStrokeIdle}
            role="button"
            aria-label={msg("diagram.selectElement", { name: element.name })}
            aria-pressed={selected}
            tabIndex={zoomPanActive ? -1 : 0}
            style={{
              cursor: zoomPanActive ? undefined : "pointer",
              /* Paint properties only: `all` would also animate the outline's `d` (a CSS property in Chromium
                 and Firefox), so the glass would trail its asphere marks, accents and rays during a slider drag. */
              transition: "fill 0.12s, stroke 0.12s, stroke-width 0.12s",
              filter: highlighted ? `url(#${filterId})` : "none",
              pointerEvents: zoomPanActive ? "none" : undefined,
            }}
            onMouseEnter={zoomPanActive ? undefined : () => onHover(eid)}
            onMouseLeave={zoomPanActive ? undefined : () => onHover(null)}
            onFocus={zoomPanActive ? undefined : () => onHover(eid)}
            onBlur={zoomPanActive ? undefined : () => onHover(null)}
            onClick={zoomPanActive ? undefined : toggleSelect}
            onKeyDown={
              zoomPanActive
                ? undefined
                : (e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      toggleSelect();
                    }
                  }
            }
          />
        );
      })}

      {ENABLE_ASPH_DIAMOND_FILL &&
        shapes.flatMap(({ eid, asphPaths }) =>
          (asphPaths || []).map(({ surfIdx, halfPathD }) => (
            <path
              key={`asph-df-${eid}-${surfIdx}`}
              d={halfPathD}
              fill={`url(#${filterId}-asph-dm)`}
              stroke="none"
              style={{ pointerEvents: "none" }}
            />
          )),
        )}

      {asphMarks.map(({ surfIdx, pathD }) => (
        <path
          key={`asph-${surfIdx}`}
          d={pathD}
          fill="none"
          stroke={t.asphStroke}
          strokeWidth={t.asphStrokeWidth}
          strokeLinecap="round"
          style={{ pointerEvents: "none" }}
        />
      ))}

      {accents.flatMap(({ surfIdx, pathD, kind }) => [
        <path
          key={`surface-accent-halo-${kind}-${surfIdx}`}
          data-testid={`surface-accent-halo-${kind}-${surfIdx}`}
          d={pathD}
          fill="none"
          stroke={t.silveredSurfaceHalo}
          strokeWidth={kind === "diffractive-phase" ? t.asphStrokeWidth + 2 : t.silveredSurfaceHaloWidth}
          strokeDasharray={kind === "diffractive-phase" ? "1,3" : kind === "second-surface-coating" ? "3,2" : undefined}
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={0.95}
          style={{ pointerEvents: "none" }}
        />,
        <path
          key={`surface-accent-${kind}-${surfIdx}`}
          data-testid={`surface-accent-${kind}-${surfIdx}`}
          d={pathD}
          fill="none"
          stroke={kind === "diffractive-phase" ? t.asphStroke : t.silveredSurfaceStroke}
          strokeWidth={kind === "diffractive-phase" ? t.asphStrokeWidth : t.silveredSurfaceStrokeWidth}
          strokeDasharray={kind === "diffractive-phase" ? "1,3" : kind === "second-surface-coating" ? "3,2" : undefined}
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ pointerEvents: "none" }}
        />,
      ])}

      {asphMarks.map(({ surfIdx, labelX, labelY }) => (
        <text
          key={`asph-lbl-${surfIdx}`}
          x={labelX}
          y={labelY}
          textAnchor="middle"
          fill={t.asphLabel}
          fontSize={9}
          fontFamily="inherit"
          fontWeight={500}
          style={{ pointerEvents: "none", letterSpacing: "0.06em" }}
        >
          A
        </text>
      ))}

      {accents.map(({ surfIdx, kind, labelX, labelY }) => (
        <text
          key={`surface-accent-lbl-${kind}-${surfIdx}`}
          data-testid={`surface-accent-label-${kind}-${surfIdx}`}
          x={labelX}
          y={labelY}
          textAnchor="middle"
          fill={kind === "diffractive-phase" ? t.asphLabel : t.silveredSurfaceLabel}
          stroke={t.silveredSurfaceHalo}
          strokeWidth={3}
          paintOrder="stroke fill"
          fontSize={9}
          fontFamily="inherit"
          fontWeight={700}
          style={{ pointerEvents: "none", letterSpacing: 0 }}
        >
          {kind === "diffractive-phase" ? "P" : kind === "first-surface-mirror" ? "M" : "S"}
        </text>
      ))}
    </>
  );
});

export default DiagramElementLayer;
