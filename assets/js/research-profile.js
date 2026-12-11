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

const demoVideos = document.querySelectorAll(".project-demos video");
if (demoVideos.length && "IntersectionObserver" in window) {
  const preloadObserver = new IntersectionObserver((entries) => {
    entries.forEach(({ target: video, isIntersecting }) => {
      if (isIntersecting) {
        video.preload = "auto";
        preloadObserver.unobserve(video);
      }
    });
  }, { rootMargin: "600px 0px" });

  const visibleFraction = 0.25;
  const playbackObserver = new IntersectionObserver((entries) => {
    entries.forEach(({ target: video, intersectionRatio }) => {
      if (intersectionRatio >= visibleFraction) {
        // Keep native controls available when the browser blocks autoplay.
        video.play().catch(() => {});
      } else if (!video.paused) {
        video.pause();
      }
    });
  }, { threshold: visibleFraction });
  demoVideos.forEach((video) => {
    preloadObserver.observe(video);
    playbackObserver.observe(video);
  });
}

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
