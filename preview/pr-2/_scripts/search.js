/*
  filters elements on page based on url or search box.
  syntax: term1 term2 "full phrase 1" "full phrase 2" "tag: tag 1"
  match if: all terms AND at least one phrase AND at least one tag
*/
{
  // elements to filter
  const elementSelector = ".card, .citation, .post-excerpt";
  // search box element
  const searchBoxSelector = ".search-box";
  // results info box element
  const infoBoxSelector = ".search-info";
  // tags element
  const tagSelector = ".tag";

  // split search query into terms, phrases, and tags
  const splitQuery = (query) => {
    // split into parts, preserve quotes
    const parts = query.match(/"[^"]*"|\S+/g) || [];

    // bins
    const terms = [];
    const phrases = [];
    const tags = [];

    // put parts into bins
    for (let part of parts) {
      if (part.startsWith('"')) {
        part = part.replaceAll('"', "").trim();
        if (part.startsWith("tag:"))
          tags.push(normalizeTag(part.replace(/tag:\s*/, "")));
        else phrases.push(part.toLowerCase());
      } else terms.push(part.toLowerCase());
    }

    return { terms, phrases, tags };
  };

  // normalize tag string for comparison
  window.normalizeTag = (tag) =>
    tag.trim().toLowerCase().replaceAll(/\s+/g, "-");

  // get data attribute contents of element and children
  const getAttr = (element, attr) =>
    [element, ...element.querySelectorAll(`[data-${attr}]`)]
      .map((element) => element.dataset[attr])
      .join(" ");

  // determine if element should show up in results based on query
  const elementMatches = (element, { terms, phrases, tags }) => {
    // tag elements within element
    const tagElements = [...element.querySelectorAll(".tag")];

    // A year query refers to the publication year, even when the DOI
    // or title contains a different year. Include collapsed author lists.
    const year = element.closest(".year-group")?.dataset.year;
    const text = [element.textContent, getAttr(element, "tooltip"), getAttr(element, "search")]
      .join(" ").toLowerCase().replaceAll(/\s+/g, " ");
    const hasText = (string) =>
      year && /^\d{4}$/.test(string) ? year === string : text.includes(string);

    // check if text matches a tag in element
    const hasTag = (string) =>
      tagElements.some((tag) => normalizeTag(tag.textContent) === string);

    // match logic
    return (
      (terms.every(hasText) || !terms.length) &&
      (phrases.some(hasText) || !phrases.length) &&
      (tags.some(hasTag) || !tags.length)
    );
  };

  const filterElements = (parts, year) => {
    const elements = document.querySelectorAll(elementSelector);
    let shown = 0;
    for (const item of elements) {
      const inYear = !year || item.closest(".year-group")?.dataset.year === year;
      const matches = inYear && elementMatches(item, parts);
      item.style.display = matches ? "" : "none";
      if (matches) shown++;
    }
    for (const list of document.querySelectorAll(".project-list")) {
      list.closest("section").hidden = ![...list.querySelectorAll(".card")].some(
        (item) => item.style.display !== "none"
      );
    }
    for (const group of document.querySelectorAll(".year-group")) {
      group.hidden = ![...group.querySelectorAll(elementSelector)].some(
        (item) => item.style.display !== "none"
      );
    }
    return [shown, elements.length];
  };

  // highlight search terms
  const highlightMatches = async ({ terms, phrases }) => {
    // make sure Mark library available
    if (typeof Mark === "undefined") return;

    // reset
    new Mark(document.body).unmark();

    // limit number of highlights to avoid slowdown
    let counter = 0;
    const filter = () => counter++ < 100;

    // highlight terms and phrases
    new Mark(elementSelector)
      .mark(terms, { separateWordSearch: true, filter })
      .mark(phrases, { separateWordSearch: false, filter });
  };

  // update search box based on query
  const updateSearchBox = (query = "") => {
    const boxes = document.querySelectorAll(searchBoxSelector);

    for (const box of boxes) {
      const input = box.querySelector("input");
      const button = box.querySelector("button");
      input.value = query;
      button.disabled = !input.value.length;
    }
  };

  const updateInfoBox = (active, shown, total) => {
    for (const info of document.querySelectorAll(infoBoxSelector)) {
      info.textContent = "";
      if (!active) continue;
      info.textContent = `Showing ${shown} of ${total} results`;
      const clear = document.createElement("button");
      clear.textContent = "Clear filters";
      clear.onclick = window.onSearchClear;
      info.append(clear);
    }
  };

  // update tags based on query
  const updateTags = (query) => {
    const { tags } = splitQuery(query);
    document.querySelectorAll(tagSelector).forEach((tag) => {
      // set active if tag is in query
      if (tags.includes(normalizeTag(tag.textContent)))
        tag.setAttribute("data-active", "");
      else tag.removeAttribute("data-active");
    });
  };

  const runSearch = (query = "", year = "") => {
    const parts = splitQuery(query);
    const [shown, total] = filterElements(parts, year);
    updateSearchBox(query);
    updateInfoBox(query.trim() || year, shown, total);
    updateTags(query);
    highlightMatches(parts);
  };

  // Preserve filters in links and keep publication searches at the archive.
  const applyFilters = (query, year) => {
    runSearch(query, year);
    const url = new URL(window.location);
    for (const [name, value] of Object.entries({ search: query, year })) {
      if (value) url.searchParams.set(name, value);
      else url.searchParams.delete(name);
    }
    if (document.getElementById("publication-year")) url.hash = "all-publications";
    if (url.protocol !== "file:") window.history.replaceState(null, "", url);
  };

  const searchFromUrl = () => {
    const params = new URLSearchParams(window.location.search);
    const select = document.getElementById("publication-year");
    if (select) {
      select.value = params.get("year") || "";
      if (select.selectedIndex < 0) select.value = "";
    }
    runSearch(params.get("search") || "", select?.value || "");
    if (select && !location.hash && (params.has("search") || select.value)) {
      document.getElementById("all-publications")?.scrollIntoView();
    }
  };

  const filterFromInputs = () => {
    applyFilters(document.querySelector(".search-input")?.value || "",
      document.getElementById("publication-year")?.value || "");
  };
  window.onSearchInput = filterFromInputs;
  window.onYearChange = filterFromInputs;
  window.onSearchClear = () => {
    const select = document.getElementById("publication-year");
    if (select) select.value = "";
    applyFilters("", "");
    document.querySelector(".search-input")?.focus();
  };

  window.addEventListener("DOMContentLoaded", searchFromUrl);
  window.addEventListener("tagsfetched", searchFromUrl);
}
