// Progressive enhancement only: without this file the page shows every
// command in the dark theme.

const root = document.documentElement;

// Theme toggle. The inline script in <head> applies a saved choice before
// the page paints; this wires up the button.
const toggle = document.querySelector("[data-theme-toggle]");
if (toggle) {
  const label = () => {
    const light = root.dataset.theme === "light";
    toggle.setAttribute("aria-label", light ? "Switch to dark theme" : "Switch to light theme");
  };
  toggle.hidden = false;
  label();
  toggle.addEventListener("click", () => {
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Private browsing: the choice lasts until reload.
    }
    label();
  });
}

// Command search and category filter.
const search = document.querySelector("[data-search]");
const searchBox = document.querySelector("[data-search-box]");
const filters = document.querySelector("[data-filters]");
const empty = document.querySelector("[data-empty]");
const commands = [...document.querySelectorAll("[data-commands] > .command")];

if (search && searchBox && filters && empty && commands.length > 0) {
  let category = "all";
  searchBox.hidden = false;
  filters.hidden = false;

  const apply = () => {
    const query = search.value.trim().toLowerCase();
    let shown = 0;
    for (const command of commands) {
      const inCategory = category === "all" || command.dataset.category === category;
      const matches = query === "" || command.textContent.toLowerCase().includes(query);
      command.hidden = !(inCategory && matches);
      if (!command.hidden) shown += 1;
    }
    empty.hidden = shown > 0;
  };

  search.addEventListener("input", apply);
  for (const button of filters.querySelectorAll("[data-filter]")) {
    button.addEventListener("click", () => {
      category = button.dataset.filter ?? "all";
      for (const other of filters.querySelectorAll("[data-filter]")) {
        other.setAttribute("aria-pressed", String(other === button));
      }
      apply();
    });
  }
}
