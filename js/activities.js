(() => {
  const track = document.getElementById("activitiesTrack");
  const dots = [...document.querySelectorAll(".activities-dot")];

  if (!track || dots.length === 0) return;

  function setActiveDot(index) {
    dots.forEach((d, i) => {
      const active = i === index;
      d.classList.toggle("is-active", active);
      d.setAttribute("aria-current", active ? "true" : "false");
    });
  }

  function currentIndex() {
    const w = track.clientWidth || 1;
    return Math.round(track.scrollLeft / w);
  }

  // Click dots -> scroll a la pàgina
  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      track.scrollTo({ left: i * track.clientWidth, behavior: "smooth" });
      setActiveDot(i);
    });
  });

  // Scroll -> actualitza dot actiu
  let ticking = false;
  track.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      setActiveDot(currentIndex());
      ticking = false;
    });
  });

  // Resize -> recalcula (perquè en responsive canvia l’amplada)
  window.addEventListener("resize", () => {
    setActiveDot(currentIndex());
  });

  setActiveDot(0);
})();
