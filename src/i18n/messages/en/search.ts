import type { Message } from "../../types.js";

/** Catalog search: the search box, its suggestions and the /search page. */
export const search = {
  "search.title": "Search Lens Patents and Authors",
  "search.description": "Search Surface & Stop by camera lens name, optical patent number, or named inventor.",
  "search.structuredName": "Lens Patent Search",
  "search.heading": "Search the Catalog",
  "search.intro": "Find an interactive lens diagram by name or patent number, or open an author’s related patent list.",
  "search.box.label": "Catalog search",
  "search.box.inputLabel": "Search lenses, patents, and authors",
  "search.box.placeholder": "Lens name, patent number, or author",
  "search.box.submit": "Search",
  "search.suggestions.label": "Catalog suggestions",
  "search.suggestions.none": "No catalog matches.",
  "search.suggestions.all": "View all results →",
  /* What a suggestion is, beside its name. */
  "search.suggestions.author": { one: "Author · {count} patent", other: "Author · {count} patents" },
  "search.suggestions.teleconverter": "Teleconverter · {factor}×",
  "search.suggestions.patent": "Patent · {lens}",
  "search.suggestions.unnamedPatent": "Patent",
  "search.suggestions.lens": "Lens",
  "search.results.prompt":
    "Enter a lens or teleconverter name, a published patent number, or an inventor name to search the catalog.",
  "search.results.none": "No results for “{query}”. Try a shorter name or enter the patent number without punctuation.",
  "search.results.count": { one: "{count} match for “{query}”", other: "{count} matches for “{query}”" },
  "search.results.limit": "Showing the first {limit}; refine your search.",
  "search.results.lenses": "Lens names",
  "search.results.patents": "Patent numbers",
  /* Beside a teleconverter: its magnification and the number of lenses it fits. */
  "search.results.teleconverterMeta": {
    one: "— {factor}× · {count} compatible lens",
    other: "— {factor}× · {count} compatible lenses",
  },
  "search.results.authorMeta": { one: "— {count} patent", other: "— {count} patents" },
} as const satisfies Record<`search.${string}`, Message>;
