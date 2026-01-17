(() => {
  // Tipus -> dia de la setmana (0=dg ... 6=ds)
  // Nosaltres volem: Ruta dl, Trail dc, Cross dv, Atletisme ds
  // Amb setmana “0=dg”: dl=1, dc=3, dv=5, ds=6
  const TYPES = {
    ruta: 1,
    trail: 3,
    cross: 5,
    atletisme: 6,
  };

  // Estat inicial:
  const state = {
    activeTypes: new Set(["trail"]),
    level: "n1", // n1 o n2
    viewDate: new Date(), // mes actual
  };

  const grid = document.getElementById("calendarGrid");
  const label = document.getElementById("monthLabel");
  const prevBtn = document.getElementById("prevMonth");
  const nextBtn = document.getElementById("nextMonth");
  const wrap = document.getElementById("calendarWrap");

  const filterBtns = [...document.querySelectorAll(".filter-btn")];
  const levelSwitch = document.querySelector(".level-switch");
  const levelBtns = [...document.querySelectorAll(".level-option")];

  function monthName(date) {
    return date.toLocaleDateString("ca-ES", { month: "long", year: "numeric" });
  }

  function isToday(y, m, d) {
    const now = new Date();
    return (
      now.getFullYear() === y && now.getMonth() === m && now.getDate() === d
    );
  }

  function getTypeForWeekday(weekday) {
    // Retorna el primer tipus actiu que coincideix amb aquest weekday (si n'hi ha)
    for (const [type, wd] of Object.entries(TYPES)) {
      if (wd === weekday && state.activeTypes.has(type)) return type;
    }
    return null;
  }

  function render() {
    const year = state.viewDate.getFullYear();
    const month = state.viewDate.getMonth();

    // etiqueta mes
    label.textContent = monthName(new Date(year, month, 1));

    // neteja
    grid.innerHTML = "";

    // primer dia del mes
    const first = new Date(year, month, 1);
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    // volem que la setmana comenci en dilluns (Dl)
    // JS: getDay() -> 0 dg ... 6 ds
    // Convertim perquè dilluns sigui 0:
    const firstWeekday = (first.getDay() + 6) % 7; // dl=0, ..., dg=6

    // Omplim fins a 42 cel·les (6 setmanes)
    const totalCells = 42;

    for (let i = 0; i < totalCells; i++) {
      const cell = document.createElement("div");
      cell.className = "cal-day";
      cell.setAttribute("role", "gridcell");

      // dia del mes corresponent
      const dayNum = i - firstWeekday + 1;

      let cellDate;
      let inMonth = true;

      if (dayNum < 1) {
        // dies del mes anterior
        inMonth = false;
        const prevMonthDays = new Date(year, month, 0).getDate();
        cellDate = new Date(year, month - 1, prevMonthDays + dayNum);
      } else if (dayNum > daysInMonth) {
        // dies del mes següent
        inMonth = false;
        cellDate = new Date(year, month + 1, dayNum - daysInMonth);
      } else {
        cellDate = new Date(year, month, dayNum);
      }

      const y = cellDate.getFullYear();
      const m = cellDate.getMonth();
      const d = cellDate.getDate();

      // número
      cell.textContent = d;

      if (!inMonth) cell.classList.add("is-out");
      if (isToday(y, m, d)) cell.classList.add("is-today");

      // weekday en format JS
      const weekday = cellDate.getDay();

      if (inMonth) {
        const type = getTypeForWeekday(weekday);
        if (type) {
          cell.dataset.type = type;

          const mark = document.createElement("span");
          mark.className = "mark";
          mark.setAttribute("aria-hidden", "true");
          cell.appendChild(mark);
        }
      }

      grid.appendChild(cell);
    }

    // nivell avançat
    wrap.classList.toggle("is-advanced", state.level === "n2");
    levelSwitch.classList.toggle("is-n2", state.level === "n2");
  }

  // Events: prev/next mes
  prevBtn.addEventListener("click", () => {
    state.viewDate = new Date(
      state.viewDate.getFullYear(),
      state.viewDate.getMonth() - 1,
      1
    );
    render();
  });

  nextBtn.addEventListener("click", () => {
    state.viewDate = new Date(
      state.viewDate.getFullYear(),
      state.viewDate.getMonth() + 1,
      1
    );
    render();
  });

  // Events: filtres
  filterBtns.forEach((btn) => {
    const type = btn.dataset.type;

    btn.addEventListener("click", () => {
      const isActive = state.activeTypes.has(type);

      if (isActive) state.activeTypes.delete(type);
      else state.activeTypes.add(type);

      btn.classList.toggle("is-active", !isActive);
      btn.setAttribute("aria-pressed", String(!isActive));

      render();
    });
  });

  // Events: nivell
  levelBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const level = btn.dataset.level;
      state.level = level;

      levelBtns.forEach((b) => {
        const active = b.dataset.level === level;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });

      render();
    });
  });

  // Render inicial
  render();
})();
