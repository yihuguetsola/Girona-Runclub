(() => {
  const track = document.getElementById("newsTrack");
  const dots = [...document.querySelectorAll(".news-dot")];
  if (!track || dots.length === 0) return;

  function setActive(i) {
    dots.forEach((d, idx) => {
      const active = idx === i;
      d.classList.toggle("is-active", active);
      d.setAttribute("aria-current", active ? "true" : "false");
    });
  }

  function idxFromScroll() {
    const w = track.clientWidth || 1;
    return Math.round(track.scrollLeft / w);
  }

  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      track.scrollTo({ left: i * track.clientWidth, behavior: "smooth" });
      setActive(i);
    });
  });

  let ticking = false;
  track.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      setActive(idxFromScroll());
      ticking = false;
    });
  });

  window.addEventListener("resize", () => setActive(idxFromScroll()));
  setActive(0);
})();
