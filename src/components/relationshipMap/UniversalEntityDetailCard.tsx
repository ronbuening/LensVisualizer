/**
 * Detail panel for a selected non-patent node in the universal map.
 *
 * Patent nodes continue to use PatentDetailCard. This panel exposes the dated
 * corporate relationships behind assignee, organization, and family nodes and
 * provides the handoff from a catalog party to the existing focused map.
 */

import LensEntryLink from "../content/LensEntryLink.js";
import { isUniversalCorporateEdge } from "../../utils/catalog/universalRelationshipGraph.js";
import { Link } from "react-router";
import type { RefObject } from "react";
import type { Theme } from "../../types/theme.js";
import type {
  UniversalRelationshipEdge,
  UniversalRelationshipGraph,
  UniversalRelationshipNode,
  UniversalPatentNode,
} from "../../utils/catalog/universalRelationshipGraph.js";
import { panelCard } from "../../utils/style/styles.js";
import { textRun } from "../../utils/text.js";
import { catalogCollator } from "../../utils/catalog/collation.js";
import { msg } from "../../i18n/mapMsg.js";
import { ENGLISH_CONTENT_LANG } from "../../i18n/pageLocale.js";

interface UniversalEntityDetailCardProps {
  graph: UniversalRelationshipGraph;
  node: Exclude<UniversalRelationshipNode, { kind: "patent" }>;
  theme: Theme;
  onClose: () => void;
  onSelectNode: (nodeId: string, keyboard?: boolean) => void;
  headingRef?: RefObject<HTMLHeadingElement | null>;
}

function nodeKindLabel(node: Exclude<UniversalRelationshipNode, { kind: "patent" }>): string {
  if (node.kind === "author" || node.kind === "assignee") return msg(`maps.kind.${node.kind}`);
  return node.kind === "lens" ? msg("maps.role.nonPatentModel") : msg(`maps.role.${node.kind}`);
}

function relationshipDate(edge: UniversalRelationshipEdge): string | undefined {
  if (edge.effectiveDate) return edge.effectiveDate;
  if (!edge.effectiveFrom) return undefined;
  return edge.effectiveTo
    ? `${edge.effectiveFrom}–${edge.effectiveTo}`
    : msg("maps.onward", { date: edge.effectiveFrom });
}

function relationshipParts(
  edge: UniversalRelationshipEdge,
  selectedNodeId: string,
  nodeById: ReadonlyMap<string, UniversalRelationshipNode>,
): { prefix: string; other?: UniversalRelationshipNode } {
  const outgoing = edge.from === selectedNodeId;
  const other = nodeById.get(outgoing ? edge.to : edge.from);
  if (edge.kind === "successor")
    return { prefix: outgoing ? msg("maps.relation.successorOf") : msg("maps.relation.succeededBy"), other };
  if (edge.kind === "acquisition")
    return { prefix: outgoing ? msg("maps.relation.acquiredBy") : msg("maps.relation.acquired"), other };
  if (edge.kind === "subsidiary")
    return { prefix: outgoing ? msg("maps.relation.subsidiaryOf") : msg("maps.relation.parentOf"), other };
  if (edge.kind === "catalog-maker")
    return { prefix: outgoing ? msg("maps.relation.maker") : msg("maps.relation.model"), other };
  if (edge.kind === "family")
    return { prefix: outgoing ? msg("maps.relation.family") : msg("maps.relation.member"), other };
  return { prefix: msg("maps.relation.other"), other };
}

export default function UniversalEntityDetailCard({
  graph,
  node,
  theme: t,
  onClose,
  onSelectNode,
  headingRef,
}: UniversalEntityDetailCardProps) {
  const nodeById = new Map(graph.nodes.map((entry) => [entry.id, entry]));
  const entityEdges = graph.edges.filter(
    (edge) =>
      (isUniversalCorporateEdge(edge.kind) || edge.kind === "catalog-maker") &&
      (edge.from === node.id || edge.to === node.id),
  );
  const patentEdges = graph.edges.filter(
    (edge) =>
      (edge.kind === "authorship" || edge.kind === "assignment") && (edge.from === node.id || edge.to === node.id),
  );
  const patents = [...new Set(patentEdges.map((edge) => (edge.from === node.id ? edge.to : edge.from)))]
    .map((id) => nodeById.get(id))
    .filter((entry): entry is UniversalPatentNode => entry?.kind === "patent")
    .sort(
      (a, b) =>
        (a.patent.patentYear ?? Infinity) - (b.patent.patentYear ?? Infinity) ||
        catalogCollator.compare(a.name, b.name),
    );
  const nodeButton = (target: UniversalRelationshipNode) => (
    <button
      type="button"
      onClick={(event) => onSelectNode(target.id, event.detail === 0)}
      style={{
        background: "none",
        border: "none",
        padding: "4px 0",
        font: "inherit",
        color: t.descLinkColor,
        cursor: "pointer",
        textAlign: "left",
      }}
    >
      {target.name}
    </button>
  );

  return (
    <article
      style={{
        position: "relative",
        ...panelCard(t),
        padding: "0.85rem",
        marginTop: "1rem",
      }}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label={msg("maps.closeEntity")}
        style={{
          position: "absolute",
          top: "0.5rem",
          right: "0.6rem",
          background: "none",
          border: "none",
          color: t.muted,
          cursor: "pointer",
          fontSize: "0.85rem",
        }}
      >
        {msg("maps.close")}
      </button>

      <h3
        ref={headingRef}
        tabIndex={headingRef ? -1 : undefined}
        style={{ color: t.title, fontSize: "0.95rem", margin: "0 0 0.25rem", paddingRight: "3rem" }}
      >
        {node.name}
      </h3>
      <p style={{ color: t.muted, fontSize: "0.7rem", margin: "0 0 0.6rem", textTransform: "uppercase" }}>
        {textRun(
          nodeKindLabel(node),
          patentEdges.length > 0 && ` · ${msg("maps.entity.patentConnections", { count: patentEdges.length })}`,
        )}
      </p>

      {(node.kind === "author" || node.kind === "assignee") && (
        <Link
          to={`/relationships/#focus=${node.ref.role}:${node.ref.slug}`}
          style={{ color: t.descLinkColor, textDecoration: "none", fontSize: "0.76rem" }}
        >
          {msg("maps.entity.openMap")}
        </Link>
      )}

      {node.kind === "maker" && (
        <Link to={`/makers/${node.slug}/`} style={{ color: t.descLinkColor, fontSize: "0.76rem" }}>
          {msg("maps.entity.openMaker")}
        </Link>
      )}

      {node.kind === "lens" && (
        <LensEntryLink lensKey={node.lens.key} text={msg("maps.entity.openLens")} specs={node.lens.specs} theme={t} />
      )}

      {patents.length > 0 && (
        <section aria-label={msg("maps.entity.patents")} style={{ marginTop: "0.75rem" }}>
          <h4 style={{ color: t.label, fontSize: "0.75rem", margin: "0 0 0.35rem" }}>{msg("maps.entity.patents")}</h4>
          <ul style={{ maxHeight: "20rem", overflowY: "auto", listStyle: "none", padding: 0, margin: 0 }}>
            {patents.map((patent) => (
              <li
                key={patent.id}
                style={{ fontSize: "0.75rem", borderTop: `1px solid ${t.panelDivider}`, padding: "0.25rem 0" }}
              >
                {nodeButton(patent)}
                {patent.patent.patentYear !== undefined && (
                  <span style={{ marginLeft: "0.5rem", color: t.muted }}>{patent.patent.patentYear}</span>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      {entityEdges.length > 0 && (
        <ul style={{ listStyle: "none", padding: 0, margin: "0.75rem 0 0" }}>
          {entityEdges.map((edge) => {
            const date = relationshipDate(edge);
            const { prefix, other } = relationshipParts(edge, node.id, nodeById);
            return (
              <li
                key={edge.id}
                style={{ borderTop: `1px solid ${t.panelDivider}`, padding: "0.55rem 0", fontSize: "0.75rem" }}
              >
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "baseline",
                    columnGap: "0.35rem",
                    rowGap: "0.2rem",
                    color: t.body,
                  }}
                >
                  <span>{prefix}</span>
                  {other ? nodeButton(other) : <span>{msg("maps.entity.unknown")}</span>}
                </div>
                {edge.note && (
                  <span
                    lang={ENGLISH_CONTENT_LANG}
                    style={{ color: t.muted, display: "block", marginTop: "0.25rem", lineHeight: 1.45 }}
                  >
                    {edge.note}
                  </span>
                )}
                {(date || edge.sourceUrl) && (
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      alignItems: "baseline",
                      gap: "0.35rem 0.75rem",
                      marginTop: "0.3rem",
                    }}
                  >
                    {date && <span style={{ color: t.label }}>{date}</span>}
                    {edge.sourceUrl && (
                      <a href={edge.sourceUrl} target="_blank" rel="noreferrer" style={{ color: t.descLinkColor }}>
                        {msg("maps.source")}
                      </a>
                    )}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </article>
  );
}
