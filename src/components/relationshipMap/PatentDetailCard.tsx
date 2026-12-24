/**
 * PatentDetailCard — detail panel shown below the map for a selected patent.
 *
 * Visually mirrors AuthorPage's local PatentCard (panel chrome, number/year
 * header, assignee + inventor lines, divider) and shares its PatentLensList.
 * The difference is intent: names here recenter the relationship map instead of
 * linking to author pages, so the card stays a separate component rather than a
 * shared extraction.
 */

import type { RefObject } from "react";
import PatentLensList from "../content/PatentLensList.js";
import PatentNumberLink from "../content/PatentNumberLink.js";
import PatentPartyList from "../content/PatentPartyList.js";
import { getAuthorByName } from "../../utils/catalog/authorCatalog.js";
import { getAssigneeByName } from "../../utils/catalog/assigneeCatalog.js";
import type { Theme } from "../../types/theme.js";
import type { GraphPatentNode, PartyRef } from "../../utils/catalog/relationshipGraph.js";
import type { PatentPartyRole } from "../../types/catalog.js";
import { panelCard } from "../../utils/style/styles.js";
import { msg } from "../../i18n/mapMsg.js";
import { textRun } from "../../utils/text.js";

interface PatentDetailCardProps {
  patent: GraphPatentNode;
  /** Omitted in the universal map, where no single party is the center. */
  centerRef?: PartyRef;
  theme: Theme;
  onFocusParty: (ref: PartyRef, keyboard?: boolean) => void;
  onClose: () => void;
  headingRef?: RefObject<HTMLHeadingElement | null>;
}

export default function PatentDetailCard({
  patent,
  centerRef,
  theme: t,
  onFocusParty,
  onClose,
  headingRef,
}: PatentDetailCardProps) {
  const isCenter = (name: string, role: PatentPartyRole) =>
    centerRef !== undefined && role === centerRef.role && name === centerRef.name;

  const renderParty = (name: string, role: PatentPartyRole) => {
    const meta = role === "author" ? getAuthorByName(name) : getAssigneeByName(name);
    if (isCenter(name, role) || !meta) {
      return <span>{name}</span>;
    }
    return (
      <button
        type="button"
        onClick={(event) => onFocusParty({ role, name, slug: meta.slug }, event.detail === 0)}
        style={{
          background: "none",
          border: "none",
          padding: 0,
          font: "inherit",
          color: t.descLinkColor,
          cursor: "pointer",
          textDecoration: "none",
        }}
      >
        {name}
      </button>
    );
  };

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
        aria-label={msg("maps.closePatent")}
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
        style={{ color: t.title, fontSize: "0.95rem", margin: "0 0 0.35rem", paddingRight: "3rem" }}
      >
        <PatentNumberLink patentNumber={patent.patentNumber} color={t.descLinkColor} />
        {patent.patentYear !== undefined && (
          <span style={{ color: t.label, fontSize: "0.7rem", marginLeft: "0.5rem", fontWeight: 400 }}>
            {patent.patentYear}
          </span>
        )}
      </h3>

      {patent.assignees.length > 0 && (
        <p style={{ color: t.muted, fontSize: "0.72rem", margin: "0.2rem 0" }}>
          <span>{textRun(msg("maps.patent.assignee"), " ")}</span>
          <PatentPartyList names={patent.assignees} renderName={(name) => renderParty(name, "assignee")} />
        </p>
      )}

      {patent.authors.length > 0 && (
        <p style={{ color: t.muted, fontSize: "0.72rem", margin: "0.2rem 0 0.55rem" }}>
          <span>{textRun(msg("maps.patent.inventors"), " ")}</span>
          <PatentPartyList names={patent.authors} renderName={(name) => renderParty(name, "author")} />
        </p>
      )}

      <PatentLensList
        lenses={patent.lenses}
        theme={t}
        style={{ borderTop: `1px solid ${t.panelDivider}`, paddingTop: "0.35rem" }}
      />
    </article>
  );
}
