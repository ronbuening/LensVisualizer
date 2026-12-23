import { useMemo, useState } from "react";
import { useRelationshipViewParams } from "./useRelationshipViewParams.js";
import { companyBridge } from "../../utils/catalog/relationshipInsights.js";
import { catalogCollator } from "../../utils/catalog/collation.js";
import { truncateLabel } from "./layout.js";
import { companyChordLayout } from "./companyChordLayout.js";
import {
  ChartButton,
  ChartFrame,
  CompanySelect,
  controlRow,
  EvidenceNote,
  InventorLink,
  PatentEvidence,
  ViewPanel,
  ViewSelect,
  viewButton,
  type RelationshipViewProps,
} from "./RelationshipViewShared.js";
import { textRun } from "../../utils/text.js";
import { msg } from "../../i18n/mapMsg.js";

export type CompanyRelationshipView = "bridge" | "matrix" | "chords";

function CompanyFilter(props: RelationshipViewProps & { selected: string[] }) {
  const { theme: t, insights, selected } = props;
  const { onParamsChange } = useRelationshipViewParams();
  return (
    <details style={{ color: t.body, fontSize: "0.78rem", margin: "1rem 0" }}>
      <summary style={{ cursor: "pointer", padding: "8px 0" }}>
        {msg("maps.filter.summary", { count: selected.length })}
      </summary>
      <fieldset
        style={{
          border: `1px solid ${t.panelBorder}`,
          borderRadius: 4,
          maxHeight: 240,
          overflowY: "auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
          gap: 4,
          padding: 10,
        }}
      >
        <legend>{msg("maps.filter.legend")}</legend>
        {insights.assignees.map((company) => (
          <label key={company.id} style={{ display: "flex", alignItems: "center", gap: 6, minHeight: 44 }}>
            <input
              type="checkbox"
              checked={selected.includes(company.id)}
              disabled={selected.length >= 8 && !selected.includes(company.id)}
              onChange={(event) =>
                onParamsChange({
                  companies: (event.target.checked
                    ? [...selected, company.id]
                    : selected.filter((id) => id !== company.id)
                  ).join(","),
                  page: null,
                })
              }
            />
            <span>{company.name}</span>
          </label>
        ))}
      </fieldset>
      <button type="button" style={viewButton(t)} onClick={() => onParamsChange({ companies: null, page: null })}>
        {msg("maps.filter.reset")}
      </button>
    </details>
  );
}

function useSelectedCompanies(insights: RelationshipViewProps["insights"], params: URLSearchParams) {
  const selected = params.get("companies");
  return useMemo(
    () =>
      selected === null
        ? insights.assigneesByInventorCount.slice(0, 6)
        : [...new Set(selected.split(","))].filter((id) => insights.assigneeById.has(id)).slice(0, 8),
    [insights, selected],
  );
}

function CompanyBridge(props: RelationshipViewProps) {
  const { insights, theme: t } = props;
  const { params, onParamsChange } = useRelationshipViewParams();
  const defaults = insights.companyPairs[0];
  const left =
    insights.assigneeById.get(params.get("left") ?? "") ??
    insights.assigneeById.get(defaults?.left ?? "") ??
    insights.assignees[0];
  const right =
    insights.assignees.find((company) => company.id === params.get("right") && company.id !== left?.id) ??
    insights.assignees.find((company) => company.id === defaults?.right && company.id !== left?.id) ??
    insights.assignees.find((company) => company.id !== left?.id);
  const rows = useMemo(() => companyBridge(insights, left?.id ?? "", right?.id ?? ""), [insights, left?.id, right?.id]);
  const record = rows.find((row) => row.record.inventor.id === params.get("inventor")) ?? rows[0];
  const pages = Math.max(1, Math.ceil(rows.length / 12));
  const page = Math.max(0, Math.min(pages - 1, Math.floor(Number(params.get("page")) || 0)));
  const shown = rows.slice(page * 12, page * 12 + 12);
  return (
    <ViewPanel title={msg("maps.view.bridge")} theme={t} description={msg("maps.bridge.description")}>
      <div style={controlRow}>
        <CompanySelect
          companies={insights.assignees}
          theme={t}
          label={msg("maps.bridge.left")}
          value={left?.id ?? ""}
          onChange={(id) =>
            onParamsChange({ left: id, right: id === right?.id ? (left?.id ?? null) : (right?.id ?? null), page: null })
          }
        />
        <button
          type="button"
          style={viewButton(t)}
          disabled={!left || !right}
          onClick={() => onParamsChange({ left: right?.id ?? null, right: left?.id ?? null })}
        >
          {msg("maps.bridge.swap")}
        </button>
        <CompanySelect
          companies={insights.assignees.filter((company) => company.id !== left?.id)}
          theme={t}
          label={msg("maps.bridge.right")}
          value={right?.id ?? ""}
          onChange={(id) => onParamsChange({ right: id, page: null })}
        />
      </div>
      <p role="status" style={{ color: t.body, fontSize: "0.8rem" }}>
        {rows.length
          ? msg("maps.bridge.status", {
              count: rows.length,
              from: page * 12 + 1,
              to: Math.min(rows.length, (page + 1) * 12),
            })
          : msg("maps.bridge.statusNone", { count: rows.length })}
      </p>
      {rows.length > 0 && (
        <>
          <ChartFrame label={msg("maps.bridge.chart")} width={1100} height={110 + shown.length * 65}>
            <text x={10} y={28} fill={t.label} fontSize={12}>
              {msg("maps.label.inventor")}
            </text>
            <text x={350} y={28} textAnchor="middle" fill={t.title} fontSize={12}>
              {truncateLabel(left.name, 30)}
            </text>
            <text x={800} y={28} textAnchor="middle" fill={t.title} fontSize={12}>
              {truncateLabel(right!.name, 30)}
            </text>
            <text x={935} y={28} fill={t.label} fontSize={12}>
              {msg("maps.bridge.others")}
            </text>
            <line x1={350} x2={350} y1={50} y2={75 + shown.length * 65} stroke={t.rayWarm} strokeWidth={3} />
            <line x1={800} x2={800} y1={50} y2={75 + shown.length * 65} stroke={t.rayCool} strokeWidth={3} />
            {shown.map((row, i) => {
              const y = 95 + i * 65;
              const x = 350 + 450 * row.rightShare;
              const other = row.record.affiliations.filter(
                (link) => link.assigneeId !== left.id && link.assigneeId !== right!.id,
              );
              return (
                <ChartButton
                  key={row.record.inventor.id}
                  label={msg("maps.bridge.row", {
                    inventor: row.record.inventor.name,
                    leftCount: row.left.patentIds.length,
                    left: left.name,
                    rightCount: row.right.patentIds.length,
                    right: right!.name,
                  })}
                  onClick={() => onParamsChange({ inventor: row.record.inventor.id })}
                >
                  <rect
                    x={0}
                    y={y - 27}
                    width={1100}
                    height={54}
                    rx={5}
                    fill={record === row ? t.toggleActiveBg : t.panelBg}
                  />
                  <line
                    x1={350}
                    x2={x}
                    y1={y}
                    y2={y}
                    stroke={t.rayWarm}
                    strokeWidth={2 + Math.sqrt(row.left.patentIds.length) * 2}
                  />
                  <line
                    x1={x}
                    x2={800}
                    y1={y}
                    y2={y}
                    stroke={t.rayCool}
                    strokeWidth={2 + Math.sqrt(row.right.patentIds.length) * 2}
                  />
                  <circle cx={x} cy={y} r={13} fill={t.panelBg} stroke={t.sliderAccent} strokeWidth={2} />
                  <text x={10} y={y + 4} fill={t.title} fontSize={13}>
                    {truncateLabel(row.record.inventor.name, 35)}
                  </text>
                  <text x={320} y={y + 4} textAnchor="end" fill={t.title} fontSize={13}>
                    {row.left.patentIds.length}
                  </text>
                  <text x={835} y={y + 4} fill={t.title} fontSize={13}>
                    {row.right.patentIds.length}
                  </text>
                  <text x={935} y={y + 4} fill={t.muted} fontSize={12}>
                    {other.length ? msg("maps.bridge.otherCount", { count: other.length }) : msg("maps.bridge.noOther")}
                  </text>
                </ChartButton>
              );
            })}
          </ChartFrame>
          {pages > 1 && (
            <div style={controlRow}>
              <button
                type="button"
                style={viewButton(t)}
                disabled={page === 0}
                onClick={() => onParamsChange({ page: String(page - 1) })}
              >
                {msg("maps.bridge.previous")}
              </button>
              <button
                type="button"
                style={viewButton(t)}
                disabled={page === pages - 1}
                onClick={() => onParamsChange({ page: String(page + 1) })}
              >
                {msg("maps.bridge.next")}
              </button>
            </div>
          )}
          {record && (
            <section
              aria-label={msg("maps.bridge.evidence")}
              style={{ borderTop: `1px solid ${t.panelDivider}`, paddingTop: 14 }}
            >
              <h3 style={{ color: t.title, fontSize: "0.95rem" }}>
                <InventorLink inventor={record.record.inventor} theme={t} left={left.id} right={right!.id} />
              </h3>
              <p style={{ color: t.body, fontSize: "0.78rem" }}>
                {msg("maps.bridge.counts", {
                  count: record.record.assignedPatentCount,
                  joint: record.jointPatentIds.length,
                })}
              </p>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))",
                  gap: 12,
                }}
              >
                {record.record.affiliations.map((link) => (
                  <div key={link.assigneeId}>
                    <strong style={{ color: t.title, fontSize: "0.8rem" }}>
                      {msg("maps.share", {
                        name: insights.assigneeById.get(link.assigneeId)!.name,
                        count: link.patentIds.length,
                        share: Math.round(link.share * 100),
                      })}
                    </strong>
                    <PatentEvidence {...props} ids={link.patentIds} />
                  </div>
                ))}
              </div>
              <InventorLink
                inventor={record.record.inventor}
                theme={t}
                view="evidence"
                left={left.id}
                right={right!.id}
              />{" "}
              <span style={{ color: t.muted, fontSize: "0.78rem" }}>{msg("maps.bridge.openLanes")}</span>
            </section>
          )}
        </>
      )}
      <EvidenceNote theme={t} />
    </ViewPanel>
  );
}

function AffiliationMatrix(props: RelationshipViewProps) {
  const { insights, theme: t } = props;
  const { params, onParamsChange } = useRelationshipViewParams();
  const ids = useSelectedCompanies(insights, params);
  const companies = ids.map((id) => insights.assigneeById.get(id)!);
  const sort = ["connections", "name", "assignee"].includes(params.get("sort") ?? "")
    ? params.get("sort")!
    : "connections";
  const percent = params.get("measure") === "share";
  const query = (params.get("q") ?? "").toLocaleLowerCase().trim();
  const includeSingle = params.get("singles") === "1";
  const { records, max } = useMemo(() => {
    let max = 1;
    const records = insights.inventors.flatMap((record) => {
      if (
        (!includeSingle && record.affiliations.length < 2) ||
        !record.inventor.name.toLocaleLowerCase().includes(query)
      )
        return [];
      const cells = ids.map((id) => record.affiliations.find((link) => link.assigneeId === id));
      let weight = 0;
      for (const link of cells)
        if (link) {
          weight += link.patentIds.length;
          max = Math.max(max, link.patentIds.length);
        }
      return weight ? [{ record, cells, weight }] : [];
    });
    records.sort(
      (a, b) =>
        (sort === "assignee"
          ? catalogCollator.compare(
              a.record.affiliations[0]?.assigneeId ?? "",
              b.record.affiliations[0]?.assigneeId ?? "",
            )
          : 0) ||
        (sort === "name" ? 0 : b.weight - a.weight) ||
        catalogCollator.compare(a.record.inventor.name, b.record.inventor.name),
    );
    return { records, max };
  }, [insights, ids, includeSingle, query, sort]);
  const pages = Math.max(1, Math.ceil(records.length / 25));
  const page = Math.max(0, Math.min(pages - 1, Math.floor(Number(params.get("page")) || 0)));
  const selected = records.find(({ record }) => record.inventor.id === params.get("inventor"))?.record;
  const selectedLink = selected?.affiliations.find((link) => link.assigneeId === params.get("cell"));
  return (
    <ViewPanel title={msg("maps.view.matrix")} theme={t} description={msg("maps.matrix.description")}>
      <CompanyFilter {...props} selected={ids} />
      <div style={controlRow}>
        <label style={{ color: t.label, fontSize: "0.75rem", display: "grid", gap: 5 }}>
          {msg("maps.matrix.find")}
          <input
            aria-label={msg("maps.matrix.findLabel")}
            value={params.get("q") ?? ""}
            onChange={(event) => onParamsChange({ q: event.target.value || null, page: null }, true)}
            style={{
              minHeight: 40,
              padding: "0 8px",
              background: t.panelBg,
              color: t.body,
              border: `1px solid ${t.panelBorder}`,
              borderRadius: 4,
            }}
          />
        </label>
        <ViewSelect
          theme={t}
          label={msg("maps.matrix.values")}
          value={percent ? "share" : "count"}
          onChange={(measure) => onParamsChange({ measure })}
        >
          <option value="count">{msg("maps.matrix.values.count")}</option>
          <option value="share">{msg("maps.matrix.values.share")}</option>
        </ViewSelect>
        <ViewSelect
          theme={t}
          label={msg("maps.matrix.order")}
          value={sort}
          onChange={(value) => onParamsChange({ sort: value, page: null })}
        >
          <option value="connections">{msg("maps.matrix.order.connections")}</option>
          <option value="name">{msg("maps.matrix.order.name")}</option>
          <option value={msg("maps.kind.assignee")}>{msg("maps.matrix.order.assignee")}</option>
        </ViewSelect>
        <label
          style={{ color: t.body, fontSize: "0.76rem", minHeight: 44, display: "flex", alignItems: "center", gap: 6 }}
        >
          <input
            type="checkbox"
            checked={params.get("singles") === "1"}
            onChange={(event) => onParamsChange({ singles: event.target.checked ? "1" : null, page: null })}
          />
          {msg("maps.includeSingle")}
        </label>
      </div>
      <p role="status" style={{ color: t.body, fontSize: "0.78rem" }}>
        {records.length > 0
          ? msg("maps.matrix.status", {
              records: records.length,
              companies: companies.length,
              from: page * 25 + 1,
              to: Math.min(records.length, (page + 1) * 25),
            })
          : msg("maps.matrix.statusNone", { records: records.length, companies: companies.length })}
      </p>
      {companies.length > 0 && (
        <div
          tabIndex={0}
          role="region"
          aria-label={msg("maps.matrix.table")}
          style={{ overflowX: "auto", maxWidth: "100%" }}
        >
          <table
            style={{ borderCollapse: "separate", borderSpacing: 3, width: "100%", fontSize: "0.76rem", color: t.body }}
          >
            <caption style={{ textAlign: "left", padding: "8px 0", color: t.muted }}>
              {percent ? msg("maps.matrix.captionShare") : msg("maps.matrix.captionCount")}
            </caption>
            <thead>
              <tr>
                <th scope="col" style={{ minWidth: 175, textAlign: "left" }}>
                  {msg("maps.label.inventor")}
                </th>
                {companies.map((company) => (
                  <th
                    key={company.id}
                    scope="col"
                    style={{ minWidth: 110, maxWidth: 150, padding: 8, verticalAlign: "bottom" }}
                  >
                    {company.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {records.slice(page * 25, page * 25 + 25).map(({ record, cells }) => (
                <tr key={record.inventor.id}>
                  <th scope="row" style={{ textAlign: "left", fontWeight: 400, padding: "8px 4px" }}>
                    <InventorLink inventor={record.inventor} theme={t} />
                  </th>
                  {companies.map((company, index) => {
                    const link = cells[index];
                    const value = percent ? Math.round((link?.share ?? 0) * 100) : (link?.patentIds.length ?? 0);
                    return (
                      <td key={company.id} style={{ textAlign: "center", padding: 0, background: t.panelBg }}>
                        {link ? (
                          <button
                            type="button"
                            aria-label={msg(percent ? "maps.matrix.cellShare" : "maps.matrix.cellCount", {
                              inventor: record.inventor.name,
                              company: company.name,
                              value,
                            })}
                            onClick={() => onParamsChange({ inventor: record.inventor.id, cell: company.id })}
                            style={{
                              position: "relative",
                              width: "100%",
                              minHeight: 44,
                              border: `1px solid ${t.panelBorder}`,
                              borderRadius: 3,
                              color: t.title,
                              background: "transparent",
                              cursor: "pointer",
                            }}
                          >
                            <span
                              aria-hidden="true"
                              style={{
                                position: "absolute",
                                inset: 0,
                                background: t.sliderAccent,
                                opacity: 0.1 + 0.45 * (percent ? link.share : link.patentIds.length / max),
                              }}
                            />
                            <span style={{ position: "relative" }}>{textRun(value, percent ? "%" : "")}</span>
                          </button>
                        ) : (
                          <span aria-label={msg("maps.matrix.none")}>—</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {pages > 1 && (
        <div style={controlRow}>
          <button
            type="button"
            style={viewButton(t)}
            disabled={page === 0}
            onClick={() => onParamsChange({ page: String(page - 1) })}
          >
            {msg("maps.matrix.previous")}
          </button>
          <button
            type="button"
            style={viewButton(t)}
            disabled={page === pages - 1}
            onClick={() => onParamsChange({ page: String(page + 1) })}
          >
            {msg("maps.matrix.next")}
          </button>
        </div>
      )}
      {selected && selectedLink && (
        <section aria-label={msg("maps.matrix.evidence")} style={{ marginTop: 16 }}>
          <h3 style={{ fontSize: "0.9rem", color: t.title }}>
            <InventorLink inventor={selected.inventor} theme={t} />
            <span>{textRun(" · ", insights.assigneeById.get(selectedLink.assigneeId)?.name)}</span>
          </h3>
          <p style={{ color: t.body, fontSize: "0.78rem" }}>
            {msg("maps.matrix.selected", {
              count: selectedLink.patentIds.length,
              total: selected.assignedPatentCount,
              share: Math.round(selectedLink.share * 100),
            })}
          </p>
          <PatentEvidence {...props} ids={selectedLink.patentIds} />
        </section>
      )}
      <EvidenceNote theme={t} />
    </ViewPanel>
  );
}

function CompanyChords(props: RelationshipViewProps) {
  const { insights, theme: t } = props;
  const { params, onParamsChange } = useRelationshipViewParams();
  const ids = useSelectedCompanies(insights, params);
  const minimum = [1, 2, 3, 5, 10, 20, 50].includes(Number(params.get("minimum"))) ? Number(params.get("minimum")) : 1;
  const pairs = useMemo(
    () =>
      insights.companyPairs.filter(
        (pair) => ids.includes(pair.left) && ids.includes(pair.right) && pair.inventorIds.length >= minimum,
      ),
    [insights, ids, minimum],
  );
  const layout = useMemo(() => companyChordLayout(ids, pairs), [ids, pairs]);
  const [hover, setHover] = useState<string | null>(null);
  const [isolated, setIsolated] = useState<string | null>(null);
  const emphasis = hover ?? (ids.includes(isolated ?? "") ? isolated : null);
  const name = (id: string) => insights.assigneeById.get(id)?.name ?? id;
  const selected = pairs.find(
    (pair) =>
      (pair.left === params.get("left") && pair.right === params.get("right")) ||
      (pair.right === params.get("left") && pair.left === params.get("right")),
  );
  const color = (id: string) => t.chartSeries[ids.indexOf(id) % t.chartSeries.length];
  return (
    <ViewPanel title={msg("maps.view.chords")} theme={t} description={msg("maps.chords.description")}>
      <CompanyFilter {...props} selected={ids} />
      <div style={controlRow}>
        <ViewSelect
          label={msg("maps.chords.minimum")}
          theme={t}
          value={String(minimum)}
          onChange={(value) => onParamsChange({ minimum: value })}
        >
          {[1, 2, 3, 5, 10, 20, 50].map((count) => (
            <option key={count} value={count}>
              {count}
            </option>
          ))}
        </ViewSelect>
      </div>
      <p role="status" style={{ color: t.body, fontSize: "0.78rem" }}>
        {msg("maps.chords.status", { count: pairs.length })}
      </p>
      {pairs.length > 0 && (
        <ChartFrame label={msg("maps.chords.chart")} height={630}>
          {layout.ribbons.map((ribbon) => (
            <g
              key={`${ribbon.left}/${ribbon.right}`}
              onMouseEnter={() => setHover(ribbon.left)}
              onMouseLeave={() => setHover(null)}
            >
              <ChartButton
                label={msg("maps.chords.ribbon", {
                  left: name(ribbon.left),
                  right: name(ribbon.right),
                  count: ribbon.inventorIds.length,
                })}
                onClick={() => onParamsChange({ left: ribbon.left, right: ribbon.right })}
              >
                <path
                  d={ribbon.path}
                  fill={color(ribbon.left)}
                  fillOpacity={
                    emphasis && emphasis !== ribbon.left && emphasis !== ribbon.right
                      ? 0.08
                      : selected?.left === ribbon.left && selected.right === ribbon.right
                        ? 0.85
                        : 0.4
                  }
                  stroke={color(ribbon.right)}
                  strokeWidth={1}
                />
              </ChartButton>
            </g>
          ))}
          {layout.sectors
            .filter((sector) => sector.count > 0)
            .map((sector) => (
              <g
                key={sector.id}
                onMouseEnter={() => setHover(sector.id)}
                onMouseLeave={() => setHover(null)}
                onFocus={() => setHover(sector.id)}
                onBlur={() => setHover(null)}
              >
                <ChartButton
                  label={msg("maps.chords.sector", { company: name(sector.id), count: sector.count })}
                  onClick={() => setIsolated(isolated === sector.id ? null : sector.id)}
                >
                  <path d={sector.path} fill="none" stroke={color(sector.id)} strokeWidth={12} />
                  <path
                    d={`M ${sector.anchor.x} ${sector.anchor.y} L ${sector.label.x < 500 ? sector.label.x + 8 : sector.label.x - 8} ${sector.label.y - 4}`}
                    fill="none"
                    stroke={t.muted}
                    strokeWidth={0.6}
                  />
                  <text
                    x={sector.label.x}
                    y={sector.label.y}
                    textAnchor={sector.label.x < 490 ? "end" : sector.label.x > 510 ? "start" : "middle"}
                    fill={t.title}
                    fontSize={12}
                  >
                    {truncateLabel(name(sector.id), 28)}
                  </text>
                </ChartButton>
              </g>
            ))}
        </ChartFrame>
      )}
      <p style={{ color: t.muted, fontSize: "0.74rem" }}>{msg("maps.chords.note")}</p>
      <div style={{ overflowX: "auto" }}>
        <table
          style={{ width: "100%", color: t.body, fontSize: "0.78rem", textAlign: "left", borderCollapse: "collapse" }}
        >
          <caption style={{ textAlign: "left", color: t.label, padding: 8 }}>{msg("maps.chords.caption")}</caption>
          <thead>
            <tr>
              <th scope="col">{msg("maps.chords.pair")}</th>
              <th scope="col">{msg("maps.chords.inventors")}</th>
            </tr>
          </thead>
          <tbody>
            {pairs.map((pair) => (
              <tr key={`${pair.left}/${pair.right}`}>
                <td style={{ borderTop: `1px solid ${t.panelDivider}` }}>
                  <button
                    type="button"
                    style={{
                      ...viewButton(t),
                      textAlign: "left",
                      border: 0,
                      background: "none",
                      color: t.descLinkColor,
                    }}
                    onClick={() => onParamsChange({ left: pair.left, right: pair.right })}
                  >
                    {textRun(name(pair.left), " ↔ ", name(pair.right))}
                  </button>
                </td>
                <td>{pair.inventorIds.length}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {selected && (
        <section aria-label={msg("maps.chords.evidence")}>
          <h3 style={{ color: t.title, fontSize: "0.9rem" }}>
            {textRun(name(selected.left), " ↔ ", name(selected.right))}
          </h3>
          <p style={{ color: t.body, fontSize: "0.78rem" }}>{msg("maps.chords.evidenceNote")}</p>
          <ul style={{ color: t.body, fontSize: "0.8rem", lineHeight: 2 }}>
            {selected.inventorIds.map((id) => (
              <li key={id}>
                <InventorLink
                  inventor={insights.inventorById.get(id)!.inventor}
                  theme={t}
                  view="evidence"
                  left={selected.left}
                  right={selected.right}
                />
              </li>
            ))}
          </ul>
          <button type="button" style={viewButton(t)} onClick={() => onParamsChange({ view: "bridge", page: null })}>
            {msg("maps.chords.compare")}
          </button>
        </section>
      )}
      <EvidenceNote theme={t} />
    </ViewPanel>
  );
}

export default function CompanyRelationshipViews(props: RelationshipViewProps & { view: CompanyRelationshipView }) {
  if (props.view === "bridge") return <CompanyBridge {...props} />;
  if (props.view === "matrix") return <AffiliationMatrix {...props} />;
  return <CompanyChords {...props} />;
}
