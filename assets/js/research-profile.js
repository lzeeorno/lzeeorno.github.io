document.querySelectorAll("[data-figure-tabs]").forEach((gallery) => {
  const controls = gallery.querySelector("[data-figure-controls]");
  const buttons = [...controls.querySelectorAll("[data-figure]")];
  const panels = [...gallery.querySelectorAll("[data-panel]")];

  const selectFigure = (name) => {
    panels.forEach((panel) => {
      panel.hidden = panel.dataset.panel !== name;
    });
    buttons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.figure === name));
    });
  };

  selectFigure(buttons[0].dataset.figure);
  controls.hidden = false;
  buttons.forEach((button) => {
    button.addEventListener("click", () => selectFigure(button.dataset.figure));
  });
});

document.querySelectorAll("[data-publications]").forEach((section) => {
  const controls = section.querySelector("[data-publication-controls]");
  const filters = [...controls.querySelectorAll("[data-publication-filter]")];
  const papers = [...section.querySelectorAll("[data-author-role]")];

  controls.hidden = false;
  filters.forEach((filter) => {
    filter.addEventListener("click", () => {
      const role = filter.dataset.publicationFilter;
      papers.forEach((paper) => {
        paper.hidden = role !== "all" && paper.dataset.authorRole !== role;
      });
      filters.forEach((button) => {
        button.setAttribute("aria-pressed", String(button === filter));
      });
    });
  });
});
