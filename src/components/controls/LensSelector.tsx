/**
 * Custom lens selector dropdown with portal-based rendering.
 * Replaces the native <select> to prevent the dropdown from escaping the viewport.
 * Centers the selected item in about a third of the viewport, allowing room for three rows on short screens.
 *
 * Focus moves into the open panel: to the filter box when the caller asks for one, otherwise to the list, which
 * names its active row through `aria-activedescendant`. Arrow keys, Enter and Escape then work as in a native select.
 */

import { memo, useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent, ReactNode } from "react";
import type { Theme } from "../../types/theme.js";
import { selector } from "../../utils/style/styles.js";
import { indexLensName, matchesIndexedLens, normalizeLensSearchText } from "../../utils/catalog/searchText.js";
import DropdownPanel from "../layout/DropdownPanel.js";
import { msg } from "../../i18n/msg.js";

interface LensSelectorOption {
  key: string;
  label: string;
  disabled?: boolean;
  lang?: string;
  /** Optional layouts. The plain label remains searchable and describes the selected value to screen readers. */
  row?: ReactNode;
  trigger?: ReactNode;
}

interface LensSelectorProps {
  theme: Theme;
  isWide: boolean;
  value: string;
  options: LensSelectorOption[];
  onChange: (key: string) => void;
  style?: React.CSSProperties;
  id?: string;
  ariaLabel?: string;
  /** Uniform height for centering and keyboard scrolling, including rows with extra details. */
  rowHeight?: number;
  /** Puts a filter box above the list. The wording comes from the caller, whose message area this control cannot name. */
  filter?: { placeholder: string; noMatches: string };
  /** Keys opened lately, newest first, offered behind a toggle beside the filter box. */
  recent?: { keys: readonly string[]; label: string };
}

const ITEM_HEIGHT = 32;
/** Rows a Page Up or Page Down moves. */
const PAGE_ROWS = 8;
/** Filter row: a 30 px input inside 6 px of padding, plus its divider. */
const FILTER_HEADER_HEIGHT = 43;
/** Narrowest panel that still shows most of a lens name; a phone's trigger is about half of this. */
const MIN_PANEL_WIDTH = 280;
const VIEWPORT_MARGIN = 8;

const LensSelector = memo(function LensSelector({
  theme: t,
  isWide,
  value,
  options,
  onChange,
  style,
  id,
  ariaLabel,
  rowHeight = ITEM_HEIGHT,
  filter,
  recent,
}: LensSelectorProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [recentOnly, setRecentOnly] = useState(false);
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [dropdownPos, setDropdownPos] = useState<{
    top: number;
    above: boolean;
    left: number;
    width: number;
    maxHeight: number;
  } | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const listboxRef = useRef<HTMLDivElement>(null);
  const filterRef = useRef<HTMLInputElement>(null);
  const recentRef = useRef<HTMLButtonElement>(null);
  /* Set when a key press moved the active row, so only those moves scroll it into view. */
  const scrollToActive = useRef(false);
  const listId = useId();

  const selected = useMemo(() => options.find((o) => o.key === value), [options, value]);

  /* The other lenses the reader opened lately that this list offers; the current one is already in the trigger. */
  const recentOptions = useMemo(() => {
    if (!open || !filter || !recent) return [];
    const byKey = new Map(options.map((o) => [o.key, o]));
    return recent.keys.flatMap((key) => {
      const option = key === value ? undefined : byKey.get(key);
      return option ? [option] : [];
    });
  }, [open, filter, recent, options, value]);
  const showRecent = recentOnly && recentOptions.length > 0;

  const queryWords = useMemo(() => normalizeLensSearchText(query).split(" ").filter(Boolean), [query]);
  /* Built on the first keystroke and kept while the reader types: normalizing 1,400 names is the costly part. */
  const filtering = open && Boolean(filter) && queryWords.length > 0;
  const indexedOptions = useMemo(
    () => (filtering ? options.map((option) => ({ option, name: indexLensName(option.label) })) : []),
    [filtering, options],
  );
  const visibleOptions = useMemo(() => {
    if (!open) return [];
    if (!filter) return options;
    const pool = showRecent ? recentOptions : options;
    if (queryWords.length === 0) return pool;
    if (showRecent) return pool.filter((option) => matchesIndexedLens(indexLensName(option.label), queryWords));
    return indexedOptions.flatMap(({ option, name }) => (matchesIndexedLens(name, queryWords) ? [option] : []));
  }, [open, filter, options, showRecent, recentOptions, queryWords, indexedOptions]);

  const headerHeight = filter ? FILTER_HEADER_HEIGHT : 0;
  const narrowed = showRecent || queryWords.length > 0;

  const openDropdown = useCallback(() => {
    if (!triggerRef.current) return;
    const rect = triggerRef.current.getBoundingClientRect();
    const above = rect.top - VIEWPORT_MARGIN - 2;
    const below = window.innerHeight - rect.bottom - VIEWPORT_MARGIN - 2;
    const height = Math.max(Math.floor(window.innerHeight / 3), headerHeight + 3 * rowHeight);
    const upwards = below < height && above > below;
    const maxHeight = Math.min(height, upwards ? above : below);
    const width = Math.max(rect.width, Math.min(MIN_PANEL_WIDTH, window.innerWidth - 2 * VIEWPORT_MARGIN));
    // Clamp both edges to the viewport
    const left = Math.max(VIEWPORT_MARGIN, Math.min(rect.left, window.innerWidth - width - VIEWPORT_MARGIN));
    const top = upwards ? rect.top - 2 : rect.bottom + 2;
    setDropdownPos({ top, above: upwards, left, width, maxHeight });
    setQuery("");
    setRecentOnly(false);
    setActiveKey(value);
    setOpen(true);
  }, [value, headerHeight, rowHeight]);

  const close = useCallback((restoreFocus: boolean) => {
    setOpen(false);
    if (restoreFocus) triggerRef.current?.focus({ preventScroll: true });
  }, []);

  /* The portal is fixed. Scrolling its containing dialog would detach the list from its button. */
  useEffect(() => {
    if (!open) return;
    const handleScroll = (event: Event) => {
      if (event.target instanceof Element && event.target.contains(triggerRef.current)) close(true);
    };
    document.addEventListener("scroll", handleScroll, true);
    return () => document.removeEventListener("scroll", handleScroll, true);
  }, [open, close]);

  // Scroll selected item to center after dropdown opens
  useEffect(() => {
    if (!open || !scrollRef.current || !dropdownPos) return;
    const selectedIndex = options.findIndex((o) => o.key === value);
    if (selectedIndex < 0) return;
    const viewHeight = dropdownPos.maxHeight - headerHeight;
    const targetScroll = selectedIndex * rowHeight - viewHeight / 2 + rowHeight / 2;
    scrollRef.current.scrollTop = Math.max(0, targetScroll);
  }, [open, options, value, dropdownPos, headerHeight, rowHeight]);

  /* Typing belongs in the filter box, but focusing it on a touch screen raises the keyboard over the list. */
  useEffect(() => {
    if (!open) return;
    const finePointer = typeof window.matchMedia === "function" && window.matchMedia("(pointer: fine)").matches;
    (filter && finePointer ? filterRef.current : listboxRef.current)?.focus({ preventScroll: true });
  }, [open, filter]);

  /* A narrowed list starts again from its top with its first row active. */
  const narrowTo = useCallback((nextQuery: string, nextRecentOnly: boolean) => {
    setQuery(nextQuery);
    setRecentOnly(nextRecentOnly);
    setActiveKey(null);
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, []);

  const activeIndex = useMemo(() => {
    const index = activeKey === null ? -1 : visibleOptions.findIndex((o) => o.key === activeKey);
    return index < 0 && narrowed ? visibleOptions.findIndex((o) => !o.disabled) : index;
  }, [activeKey, visibleOptions, narrowed]);

  useEffect(() => {
    if (!scrollToActive.current) return;
    scrollToActive.current = false;
    const scroller = scrollRef.current;
    if (!scroller || activeIndex < 0 || !dropdownPos) return;
    const viewHeight = scroller.clientHeight || dropdownPos.maxHeight - headerHeight;
    const top = activeIndex * rowHeight;
    if (top < scroller.scrollTop) scroller.scrollTop = top;
    else if (top + rowHeight > scroller.scrollTop + viewHeight) scroller.scrollTop = top + rowHeight - viewHeight;
  }, [activeIndex, dropdownPos, headerHeight, rowHeight]);

  const handleSelect = useCallback(
    (option: LensSelectorOption) => {
      if (option.disabled) return;
      onChange(option.key);
      close(true);
    },
    [onChange, close],
  );

  const moveActive = (index: number, step: 1 | -1) => {
    if (visibleOptions.length === 0) return;
    let next = Math.max(0, Math.min(visibleOptions.length - 1, index));
    while (visibleOptions[next]?.disabled) next += step;
    if (!visibleOptions[next] || next === activeIndex) return;
    scrollToActive.current = true;
    setActiveKey(visibleOptions[next].key);
  };

  /* Shared by the filter box and the list. Home, End and Space keep their text-editing meaning in the filter box. */
  const handlePanelKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    const inFilter = event.target === filterRef.current;
    switch (event.key) {
      case "ArrowDown":
        moveActive(activeIndex + 1, 1);
        break;
      case "ArrowUp":
        moveActive(activeIndex < 0 ? visibleOptions.length - 1 : activeIndex - 1, -1);
        break;
      case "PageDown":
        moveActive(activeIndex + PAGE_ROWS, 1);
        break;
      case "PageUp":
        moveActive(activeIndex - PAGE_ROWS, -1);
        break;
      case "Home":
        if (inFilter) return;
        moveActive(0, 1);
        break;
      case "End":
        if (inFilter) return;
        moveActive(visibleOptions.length - 1, -1);
        break;
      case " ":
        if (inFilter || event.target === recentRef.current) return;
        if (activeIndex >= 0) handleSelect(visibleOptions[activeIndex]);
        break;
      case "Enter":
        if (event.target === recentRef.current) return;
        if (activeIndex >= 0) handleSelect(visibleOptions[activeIndex]);
        break;
      case "Tab": {
        /* The panel is a portal at the end of the document, so leaving it by Tab would drop focus there. Hand focus
           back to the trigger and let the browser carry on from it. */
        const stops = [filterRef.current, recentRef.current].filter((el): el is HTMLInputElement | HTMLButtonElement =>
          Boolean(el),
        );
        const edge = event.shiftKey ? stops[0] : stops[stops.length - 1];
        if (stops.length === 0 || event.target === edge || event.target === listboxRef.current) close(true);
        return;
      }
      default:
        return;
    }
    event.preventDefault();
  };

  const triggerStyle: React.CSSProperties = {
    ...selector(t, isWide),
    ...style,
    // Override text alignment and ensure the button text is left-aligned like a select
    textAlign: "left",
    display: "block",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  };

  const activeId = activeIndex >= 0 ? `${listId}-option-${activeIndex}` : undefined;
  const filterInputStyle: CSSProperties = {
    flex: 1,
    minWidth: 0,
    height: 30,
    boxSizing: "border-box",
    padding: "0 8px",
    background: t.selectorBg,
    color: t.selectorText,
    border: `1px solid ${t.selectorBorder}`,
    borderRadius: 4,
    fontFamily: "inherit",
    /* iOS zooms the page when a focused input's text is smaller than 16 px. */
    fontSize: isWide ? 13 : 16,
  };
  const recentButtonStyle: CSSProperties = {
    flex: "0 0 auto",
    height: 30,
    padding: "0 8px",
    background: showRecent ? t.toggleActiveBg : t.toggleBg,
    color: showRecent ? t.toggleActiveText : t.toggleInactiveText,
    border: `1px solid ${showRecent ? t.toggleActiveBorder : t.toggleBorder}`,
    borderRadius: 4,
    cursor: "pointer",
    fontFamily: "inherit",
    fontSize: 9,
    letterSpacing: "0.08em",
    whiteSpace: "nowrap",
  };

  return (
    <>
      <button
        ref={triggerRef}
        id={id}
        type="button"
        aria-label={ariaLabel}
        aria-description={ariaLabel ? selected?.label : undefined}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={open ? () => close(false) : openDropdown}
        onKeyDown={(event) => {
          if (open || (event.key !== "ArrowDown" && event.key !== "ArrowUp")) return;
          event.preventDefault();
          openDropdown();
        }}
        style={triggerStyle}
      >
        {selected?.trigger ??
          (selected?.lang ? <span lang={selected.lang}>{selected.label}</span> : (selected?.label ?? value))}
      </button>
      {open && (
        <DropdownPanel
          open={open}
          pos={
            dropdownPos && {
              top: dropdownPos.top,
              above: dropdownPos.above,
              left: dropdownPos.left,
              width: dropdownPos.width,
            }
          }
          triggerRef={triggerRef}
          /* Escape hands focus back; a click elsewhere takes it wherever it landed. */
          onClose={() => close(Boolean(panelRef.current?.contains(document.activeElement)))}
          theme={t}
        >
          <div
            ref={panelRef}
            style={{
              display: "flex",
              flexDirection: "column",
              maxHeight: dropdownPos?.maxHeight,
              borderRadius: 5,
              overflow: "hidden",
            }}
          >
            {filter && (
              <div
                style={{
                  flex: "0 0 auto",
                  display: "flex",
                  gap: 6,
                  padding: 6,
                  borderBottom: `1px solid ${t.panelDivider}`,
                }}
              >
                <input
                  ref={filterRef}
                  type="text"
                  role="combobox"
                  aria-label={filter.placeholder}
                  aria-expanded="true"
                  aria-controls={listId}
                  aria-activedescendant={activeId}
                  aria-autocomplete="list"
                  autoComplete="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  placeholder={filter.placeholder}
                  value={query}
                  onChange={(event) => narrowTo(event.target.value, recentOnly)}
                  onKeyDown={handlePanelKeyDown}
                  style={filterInputStyle}
                />
                {recent && recentOptions.length > 0 && (
                  <button
                    ref={recentRef}
                    type="button"
                    aria-pressed={showRecent}
                    onClick={() => narrowTo(query, !recentOnly)}
                    onKeyDown={handlePanelKeyDown}
                    style={recentButtonStyle}
                  >
                    {recent.label}
                  </button>
                )}
              </div>
            )}
            <div ref={scrollRef} style={{ flex: "1 1 auto", minHeight: 0, overflowY: "scroll" }}>
              <div
                ref={listboxRef}
                id={listId}
                role="listbox"
                tabIndex={-1}
                aria-label={ariaLabel ? msg("common.lensOptions", { name: ariaLabel }) : undefined}
                aria-activedescendant={activeId}
                onKeyDown={handlePanelKeyDown}
                /* The active row shows where the keyboard is; a ring around the whole list would add nothing. */
                style={{ outline: "none" }}
              >
                {visibleOptions.map((o, index) => {
                  const isSelected = o.key === value;
                  const isActive = index === activeIndex;
                  return (
                    <div
                      key={o.key}
                      id={`${listId}-option-${index}`}
                      role="option"
                      lang={o.lang}
                      aria-selected={isSelected}
                      aria-disabled={o.disabled || undefined}
                      onMouseDown={() => handleSelect(o)}
                      /* Rows scrolling under a resting pointer must not take the active row from the keyboard. */
                      onMouseMove={() => {
                        if (!isActive && !o.disabled) setActiveKey(o.key);
                      }}
                      style={{
                        height: rowHeight,
                        lineHeight: `${rowHeight}px`,
                        padding: "0 12px",
                        cursor: o.disabled ? "not-allowed" : "pointer",
                        opacity: o.disabled ? 0.6 : undefined,
                        fontSize: isWide ? 13 : 12,
                        letterSpacing: "0.06em",
                        color: isSelected ? t.sliderAccent : t.selectorText,
                        backgroundColor: isSelected
                          ? `${t.sliderAccent}20`
                          : isActive
                            ? t.selectorHover
                            : "transparent",
                        /* The selected row is already tinted, so its active state needs a mark of its own. */
                        boxShadow: isActive && isSelected ? `inset 0 0 0 1px ${t.sliderAccent}` : undefined,
                        fontWeight: isSelected ? "bold" : "normal",
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        boxSizing: "border-box",
                        borderLeft: isSelected ? `2px solid ${t.sliderAccent}` : "2px solid transparent",
                        transition: "background-color 0.1s",
                      }}
                    >
                      {o.row ?? o.label}
                    </div>
                  );
                })}
              </div>
              {filter && visibleOptions.length === 0 && (
                <p role="status" style={{ margin: 0, padding: "10px 12px", fontSize: 11, color: t.muted }}>
                  {filter.noMatches}
                </p>
              )}
            </div>
          </div>
        </DropdownPanel>
      )}
    </>
  );
});

export default LensSelector;
