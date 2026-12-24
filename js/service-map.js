/* ==========================================================================
   Crisp-LaDew Fire Protection — Interactive Texas & DFW Service Area Map
   Plots ONLY verified HQ, office line, and documented Texas project cities.
   ========================================================================== */
(function () {
  // R4: mobile label placement (SVG user units) so no two city labels overlap
  const MOBILE_LABELS = {
    "fort-worth": { dx: -12, dy: 4, anchor: "end" },
    "las-colinas-denton": { dx: 0, dy: -50, anchor: "middle" },
    "dallas": { dx: 16, dy: -12, anchor: "start" },
    "arlington": { dx: -8, dy: 44, anchor: "end" },
    "longview": { dx: 16, dy: 4, anchor: "start" },
    "austin": { dx: 12, dy: 4, anchor: "start" },
  };
  function placeLabels() {
    const mobile = window.matchMedia("(max-width: 767px)").matches;
    document.querySelectorAll(".smap-label").forEach((t) => {
      const g = t.closest(".smap-pin");
      const id = g && g.getAttribute("data-map-loc");
      const pin = g && g.querySelector("circle:not(.pin-hit)");
      if (!pin) return;
      const px = parseFloat(pin.getAttribute("cx")), py = parseFloat(pin.getAttribute("cy"));
      const cfg = mobile && MOBILE_LABELS[id] ? MOBILE_LABELS[id] : { dx: parseFloat(t.dataset.dx), dy: parseFloat(t.dataset.dy), anchor: t.dataset.anchor };
      t.setAttribute("x", px + cfg.dx);
      t.setAttribute("y", py + cfg.dy);
      t.setAttribute("text-anchor", cfg.anchor);
    });
  }
  window.addEventListener("resize", placeLabels);
  document.addEventListener("click", () => setTimeout(placeLabels, 0));
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", placeLabels); else placeLabels();
  setTimeout(placeLabels, 50);

  const LOCATIONS = [
    {
      id: "fort-worth",
      city: "Fort Worth",
      wizardCity: "Fort Worth",
      badge: "Headquarters · Est. 1933",
      x: 342, y: 174,
      primary: true,
      headline: "Fort Worth Headquarters",
      fact: "5201 Saunders Rd, Fort Worth, TX 76119 · Direct Office: (817) 572-3663",
      detail: "Family-owned and headquartered in Fort Worth since 1933, supporting commercial and industrial fire sprinkler systems, fire alarms, suppression, backflow testing, and NFPA ITM across Tarrant County and North Texas.",
      services: ["Fire Sprinkler Systems", "NFPA 25 / 72 ITM", "Fire Pump Testing", "Underground Fire Lines"],
    },
    {
      id: "dallas",
      city: "Dallas",
      wizardCity: "Dallas",
      badge: "Direct Office Line",
      x: 382, y: 171,
      primary: true,
      headline: "Dallas & Dallas County",
      fact: "Direct Dallas Office Line: (214) 349-1927",
      detail: "Serving commercial high-rises, distribution warehouses, historic Dallas landmarks, hospitality venues, and industrial facilities across Dallas County with full-scope fire protection and life safety.",
      services: ["Commercial Fire Alarms", "Historic Retrofits", "Fire Alarm Monitoring", "Vent-A-Hood Suppression"],
    },
    {
      id: "arlington",
      city: "Arlington",
      wizardCity: "Arlington",
      badge: "Documented Landmark Projects",
      x: 360, y: 186,
      primary: false,
      headline: "Arlington — GM Assembly & Six Flags Over Texas",
      fact: "Documented Portfolio: GM Arlington Assembly Plant & Six Flags Over Texas",
      detail: "Crisp-LaDew's documented Arlington portfolio spans massive industrial manufacturing at GM Arlington Assembly and specialized attraction fire protection at Six Flags Over Texas.",
      services: ["Industrial Fire Sprinklers", "Special Hazard Suppression", "Fire Pumps & Hydrants", "NFPA Compliance"],
    },
    {
      id: "las-colinas-denton",
      city: "Las Colinas & Denton",
      wizardCity: "Denton",
      badge: "North Texas Commercial Corridor",
      x: 356, y: 146,
      primary: false,
      headline: "Las Colinas & Denton Corridor",
      fact: "Documented DFW & North Texas Commercial Service Footprint",
      detail: "Full-service fire sprinkler, alarm, backflow, extinguisher, and life-safety support for commercial offices, corporate campuses, industrial parks, and institutional facilities across Las Colinas and Denton.",
      services: ["Bundled Commercial ITM", "Commercial Wireless Alarms", "Backflow Prevention", "Access Control & CCTV"],
    },
    {
      id: "longview",
      city: "Longview",
      wizardCity: "Statewide Texas (Austin, Longview, etc.)",
      badge: "Documented Industrial Project",
      x: 454, y: 192,
      primary: false,
      headline: "Longview — Eastman Chemical",
      fact: "Documented Statewide Industrial Project: Eastman Chemical",
      detail: "Demonstrating Crisp-LaDew's enterprise industrial capability beyond DFW, including complex fire protection work for Eastman Chemical in Longview, Texas.",
      services: ["Industrial Fire Protection", "Fire Water Storage Tanks", "Corrosion Mitigation (MIC)", "Underground Mains"],
    },
    {
      id: "austin",
      city: "Austin",
      wizardCity: "Statewide Texas (Austin, Longview, etc.)",
      badge: "Documented Civic Landmark",
      x: 332, y: 294,
      primary: false,
      headline: "Austin — Texas State Capitol",
      fact: "Documented Civic Landmark Project: Texas State Capitol",
      detail: "Trusted on historic, high-sensitivity civic architecture across Texas, including documented fire protection work at the Texas State Capitol in Austin.",
      services: ["Historic Building Fire Protection", "Fire Sprinkler Retrofits", "Life Safety Systems", "Code-Fluent Execution"],
    },
  ];

  function initMap(container) {
    let activeId = "fort-worth";

    function render() {
      const cur = LOCATIONS.find((l) => l.id === activeId) || LOCATIONS[0];
      container.innerHTML = `
        <div class="smap-grid">
          <div class="smap-canvas-wrap">
            <div class="smap-pills" role="tablist" aria-label="Crisp-LaDew Service Area Cities">
              ${LOCATIONS.map((l) => `
                <button type="button" class="smap-pill ${l.id === activeId ? "is-active" : ""}" data-map-loc="${l.id}" role="tab" aria-selected="${l.id === activeId}">
                  <span class="smap-dot ${l.primary ? "is-hq" : ""}"></span>${l.city}
                </button>`).join("")}
            </div>
            <div class="smap-svg-stage">
              <svg viewBox="0 0 600 480" role="img" aria-label="Interactive Texas and Dallas-Fort Worth service area map for Crisp-LaDew Fire Protection" class="smap-svg">
                <defs>
                  <pattern id="smapGrid" width="28" height="28" patternUnits="userSpaceOnUse">
                    <path d="M 28 0 L 0 0 0 28" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
                  </pattern>
                  <radialGradient id="dfwGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stop-color="#e2383f" stop-opacity="0.34"/>
                    <stop offset="100%" stop-color="#e2383f" stop-opacity="0"/>
                  </radialGradient>
                </defs>
                <rect width="600" height="480" fill="#080d1d"/>
                <rect width="600" height="480" fill="url(#smapGrid)"/>
                <!-- Stylized Architectural Texas Silhouette -->
                <path d="M185,54 L288,54 L288,128 L332,135 L365,134 L418,142 L462,150 L476,178 L476,222 L494,255 L488,285 L446,310 L398,348 L368,392 L352,438 L314,430 L288,382 L254,344 L218,322 L192,340 L166,314 L138,274 L106,246 L68,236 L58,214 L185,214 Z"
                  fill="#131b38" stroke="rgba(249,161,32,0.42)" stroke-width="2" stroke-linejoin="round"/>
                <!-- DFW Core Radar Halo -->
                <circle cx="362" cy="172" r="56" fill="url(#dfwGlow)"/>
                <circle cx="362" cy="172" r="36" fill="none" stroke="rgba(249,161,32,0.35)" stroke-width="1" stroke-dasharray="4 4"/>
                <!-- Corridor Connection Lines from Fort Worth HQ -->
                ${LOCATIONS.filter((l) => l.id !== "fort-worth").map((l) => `
                  <line x1="342" y1="174" x2="${l.x}" y2="${l.y}"
                    stroke="${l.id === activeId ? "#f9a120" : "rgba(255,255,255,0.22)"}"
                    stroke-width="${l.id === activeId ? "2.4" : "1.2"}"
                    stroke-dasharray="${l.id === activeId ? "none" : "4 4"}" />`).join("")}
                <!-- Interactive City Markers -->
                ${LOCATIONS.map((l) => {
                  const isAct = l.id === activeId;
                  return `
                    <g class="smap-pin ${isAct ? "is-active" : ""}" data-map-loc="${l.id}" tabindex="0" role="button" aria-label="${l.city}: ${l.badge}" style="cursor:pointer;">
                      <circle class="pin-hit" cx="${l.x}" cy="${l.y}" r="26" fill="transparent" pointer-events="all"/>
                      ${isAct ? `<circle cx="${l.x}" cy="${l.y}" r="16" fill="rgba(226,56,63,0.28)"/>` : ""}
                      <circle cx="${l.x}" cy="${l.y}" r="${isAct ? 8.5 : (l.primary ? 7 : 5.8)}"
                        fill="${isAct ? "#e2383f" : (l.primary ? "#f9a120" : "#ffffff")}"
                        stroke="#080d1d" stroke-width="2.2"/>
                      <text class="smap-label smap-label-${l.id}" data-dx="${l.id === 'fort-worth' ? -12 : 12}" data-dy="${l.id === 'arlington' ? 16 : 4}" data-anchor="${l.id === 'fort-worth' ? 'end' : 'start'}" x="${l.x + (l.id === 'fort-worth' ? -12 : 12)}" y="${l.y + (l.id === 'arlington' ? 16 : 4)}"
                        text-anchor="${l.id === 'fort-worth' ? 'end' : 'start'}"
                        fill="${isAct ? "#ffffff" : "rgba(255,255,255,0.82)"}"
                        font-family="Barlow, sans-serif" font-size="${isAct ? 14 : 12}" font-weight="${isAct ? 800 : 600}">${l.city}</text>
                    </g>`;
                }).join("")}
                <text x="20" y="460" fill="rgba(255,255,255,0.52)" font-family="JetBrains Mono, monospace" font-size="14">DFW METRO CORE &middot; STATEWIDE TEXAS LANDMARK PROJECTS</text>
              </svg>
            </div>
          </div>

          <div class="smap-detail">
            <span class="eyebrow" style="color:#f9a120;">${cur.badge}</span>
            <h3>${cur.headline}</h3>
            <p class="smap-fact">${cur.fact}</p>
            <p style="color:rgba(255,255,255,.84);font-size:.95rem;margin-bottom:18px;">${cur.detail}</p>
            <div class="smap-tags">
              ${cur.services.map((s) => `<span>${s}</span>`).join("")}
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:22px;">
              <button type="button" class="btn btn-primary" data-open-wizard data-wizard-city="${cur.wizardCity}">Request Service in ${cur.city} &rarr;</button>
              <a href="tel:8175723663" class="btn btn-outline-light">Call (817) 572-3663</a>
            </div>
          </div>
        </div>`;

      container.querySelectorAll("[data-map-loc]").forEach((el) => {
        el.addEventListener("click", () => {
          activeId = el.getAttribute("data-map-loc");
          render();
        });
        el.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            activeId = el.getAttribute("data-map-loc");
            render();
          }
        });
      });
    }

    render();
  }

  document.querySelectorAll("[data-service-map]").forEach(initMap);
})();
