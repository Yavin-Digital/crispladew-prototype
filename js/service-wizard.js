/* ==========================================================================
   Crisp-LaDew Fire Protection — Interactive Request for Service Wizard
   Grounded strictly in Crisp-LaDew's documented services and verified offices.
   ========================================================================== */
(function () {
  const INTENTS = [
    {
      id: "inspection",
      title: "NFPA Inspection & Testing (ITM)",
      desc: "Fire sprinkler inspections, fire alarm inspections, fire pump testing, backflow testing, extinguishers, and Vent-A-Hood inspections",
      icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
    },
    {
      id: "repair",
      title: "Service, Repair & Deficiency Resolution",
      desc: "Fire alarm repair, sprinkler or hydrant repairs, underground fire line repairs, backflow repairs, and deficiency clearance",
      icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
    },
    {
      id: "bid",
      title: "New Construction, Retrofit & Bid / Plans",
      desc: "Commercial and industrial fire sprinkler design/install, fire alarm installation, underground fire lines, storage tanks, and retrofits",
      icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>',
    },
    {
      id: "monitoring",
      title: "Monitoring, Wireless Alarm & Security",
      desc: "Fire alarm monitoring, commercial wireless fire alarms, CCTV video surveillance, access control, and emergency lighting",
      icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    },
  ];

  const SYSTEMS = [
    "Fire Sprinkler Systems",
    "Fire Sprinkler Inspection",
    "Fire Pump Testing & Maintenance",
    "Underground Fire Lines",
    "Fire Hydrants",
    "Water Storage Tanks",
    "Corrosion Mitigation (MIC)",
    "Fire Alarm Installation",
    "Fire Alarm Inspection",
    "Fire Alarm Repair",
    "Fire Alarm Monitoring",
    "Commercial Wireless Fire Alarms",
    "Fire Suppression",
    "Vent-A-Hood Kitchen Systems",
    "Portable Fire Extinguishers",
    "Backflow Prevention",
    "CCTV Video Surveillance",
    "Access Control",
    "Emergency Lighting & Exit Signs",
  ];

  const FACILITIES = [
    "Warehouse / Distribution",
    "Manufacturing / Industrial",
    "Commercial Office / High-Rise",
    "Hospitality / Commercial Kitchen",
    "Municipal / Civic / Institutional",
    "Other Commercial Facility",
  ];

  const SCALES = [
    "Under 20,000 sq ft",
    "20,000–100,000 sq ft",
    "100,000–500,000 sq ft",
    "500,000+ sq ft",
    "Multi-Site Portfolio",
  ];

  const AREAS = [
    "Fort Worth",
    "Dallas",
    "Arlington",
    "Las Colinas / Irving",
    "Denton",
    "Other DFW / North Texas",
    "Statewide Texas (Austin, Longview, etc.)",
  ];

  function esc(str) {
    return String(str || "").replace(/[&<>"']/g, function (m) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m];
    });
  }

  function makeState(preset) {
    return {
      step: (preset && preset.startStep) || 1,
      intent: (preset && preset.intent) || "",
      systems: (preset && preset.system) ? [preset.system] : [],
      facility: "Warehouse / Distribution",
      scale: "20,000–100,000 sq ft",
      cond1: "",
      cond2: "",
      area: (preset && preset.city) || "Fort Worth",
      name: "",
      company: "",
      phone: "",
      email: "",
      notes: "",
      refId: "",
      error: "",
    };
  }

  function intentLabel(id) {
    const found = INTENTS.find(function (i) { return i.id === id; });
    return found ? found.title : "Not selected yet";
  }

  function condSummary(st) {
    if (st.intent === "inspection") return [st.cond1 || "Annual", st.cond2 || "This Month"].join(" · ");
    if (st.intent === "repair") return [st.cond1 || "Priority Service", st.cond2 || "System Repair"].join(" · ");
    if (st.intent === "bid") return [st.cond1 || "Preconstruction / Estimating", st.cond2 ? "Bid Due " + st.cond2 : "Timeline TBD"].join(" · ");
    if (st.intent === "monitoring") return st.cond1 || "Commercial Monitoring / Security";
    return "Select service type in Step 1";
  }

  function scrollModalTop(rootEl) {
    const mb = rootEl.closest(".wiz-modal-body");
    if (mb) mb.scrollTop = 0;
  }

  function mountWizard(rootEl, preset) {
    let st = makeState(preset);

    function applyDefaultsForIntent() {
      if (st.intent === "inspection") {
        if (!st.cond1) st.cond1 = "Annual";
        if (!st.cond2) st.cond2 = "This Month";
      } else if (st.intent === "repair") {
        if (!st.cond1) st.cond1 = "Deficiency / Tag Notice";
        if (!st.cond2) st.cond2 = "Fire Alarm / Panel Trouble";
      } else if (st.intent === "bid") {
        if (!st.cond1) st.cond1 = "Preconstruction / Estimating";
      } else if (st.intent === "monitoring") {
        if (!st.cond1) st.cond1 = "Existing Panel Monitoring / Upgrade";
      }
    }
    if (st.intent) applyDefaultsForIntent();

    function renderSummary() {
      return (
        '<aside class="wiz-summary" aria-label="Live Request Summary">' +
          '<div class="wiz-summary-kicker">Live Service Request</div>' +
          '<h3>Request Summary</h3>' +
          '<dl style="margin:0;">' +
            '<div class="wiz-sum-row"><dt>Service Type</dt><dd>' + esc(intentLabel(st.intent)) + '</dd></div>' +
            '<div class="wiz-sum-row"><dt>Systems Selected</dt><dd>' + (st.systems.length ? esc(st.systems.join(", ")) : "Choose in Step 2") + '</dd></div>' +
            '<div class="wiz-sum-row"><dt>Facility &amp; Scale</dt><dd>' + esc(st.facility) + ' &middot; ' + esc(st.scale) + '</dd></div>' +
            '<div class="wiz-sum-row"><dt>Scope Details</dt><dd>' + esc(condSummary(st)) + '</dd></div>' +
            '<div class="wiz-sum-row"><dt>Service Area</dt><dd>' + esc(st.area) + '</dd></div>' +
            '<div class="wiz-sum-row"><dt>Crisp-LaDew Direct Lines</dt><dd>Fort Worth: <span style="color:#f9a120;">(817) 572-3663</span><br/>Dallas: <span style="color:#f9a120;">(214) 349-1927</span></dd></div>' +
          '</dl>' +
        '</aside>'
      );
    }

    function renderChips(items, activeVal, attr) {
      return items.map(function (val) {
        const sel = Array.isArray(activeVal) ? activeVal.includes(val) : activeVal === val;
        return '<button type="button" class="wiz-chip ' + (sel ? "is-selected" : "") + '" ' + attr + '="' + esc(val) + '">' + esc(val) + '</button>';
      }).join("");
    }

    function renderCondFields() {
      if (st.intent === "inspection") {
        return (
          '<div class="wiz-cond-box">' +
            '<div class="wiz-group" style="margin-bottom:14px;"><span class="wiz-group-label">Inspection Cycle</span><div class="wiz-chips">' +
              renderChips(["Quarterly", "Semi-Annual", "Annual", "5-Year Internal", "Multi-System Bundle", "Not Sure"], st.cond1, "data-cond1") +
            '</div></div>' +
            '<div class="wiz-group" style="margin-bottom:0;"><span class="wiz-group-label">Target Timeframe</span><div class="wiz-chips">' +
              renderChips(["Within 2 Weeks", "This Month", "Next Quarter", "Flexible"], st.cond2, "data-cond2") +
            '</div></div>' +
          '</div>'
        );
      }
      if (st.intent === "repair") {
        return (
          '<div class="wiz-cond-box">' +
            '<div class="wiz-group" style="margin-bottom:14px;"><span class="wiz-group-label">Service Priority</span><div class="wiz-chips">' +
              renderChips(["Deficiency / Tag Notice", "Urgent System Repair", "Scheduled Maintenance"], st.cond1, "data-cond1") +
            '</div></div>' +
            '<div class="wiz-group" style="margin-bottom:0;"><span class="wiz-group-label">Primary Issue</span><div class="wiz-chips">' +
              renderChips(["Fire Alarm / Panel Trouble", "Sprinkler / Pipe Leak", "Fire Pump / Backflow Issue", "Hydrant / Underground Line", "Other Repair"], st.cond2, "data-cond2") +
            '</div></div>' +
          '</div>'
        );
      }
      if (st.intent === "bid") {
        return (
          '<div class="wiz-cond-box">' +
            '<div class="wiz-group" style="margin-bottom:14px;"><span class="wiz-group-label">Project Stage</span><div class="wiz-chips">' +
              renderChips(["Preconstruction / Estimating", "Active Construction", "Tenant Finish-Out / Retrofit"], st.cond1, "data-cond1") +
            '</div></div>' +
            '<div class="field" style="max-width:280px;"><label for="wiz-bid-date">Target Bid / Plan Due Date (Optional)</label>' +
              '<input id="wiz-bid-date" type="date" value="' + esc(st.cond2) + '" data-cond2-input /></div>' +
          '</div>'
        );
      }
      return (
        '<div class="wiz-cond-box">' +
          '<div class="wiz-group" style="margin-bottom:0;"><span class="wiz-group-label">Monitoring &amp; Security Scope</span><div class="wiz-chips">' +
            renderChips(["Existing Panel Monitoring / Upgrade", "Commercial Wireless Fire Alarm", "CCTV Video Surveillance", "Access Control / Door Hardware"], st.cond1, "data-cond1") +
          '</div></div>' +
        '</div>'
      );
    }

    function renderStepBody() {
      if (st.step === 1) {
        return (
          '<h3 class="wiz-step-title">Step 1: What do you need help with?</h3>' +
          '<p class="wiz-step-sub">Choose your commercial fire protection or life-safety service need to begin.</p>' +
          '<div class="wiz-intent-grid">' +
            INTENTS.map(function (item) {
              return (
                '<button type="button" class="wiz-intent-card ' + (st.intent === item.id ? "is-selected" : "") + '" data-pick-intent="' + item.id + '">' +
                  '<span class="wiz-intent-icon">' + item.icon + '</span>' +
                  '<strong>' + esc(item.title) + '</strong>' +
                  '<span>' + esc(item.desc) + '</span>' +
                '</button>'
              );
            }).join("") +
          '</div>' +
          '<div class="wiz-err ' + (st.error ? "is-visible" : "") + '">' + esc(st.error) + '</div>' +
          '<div class="wiz-actions">' +
            '<span style="font-size:.9rem;color:var(--muted);">Fort Worth: <a href="tel:8175723663">(817) 572-3663</a> &middot; Dallas: <a href="tel:2143491927">(214) 349-1927</a></span>' +
            '<button type="button" class="btn btn-primary" data-next>Continue to Systems &rarr;</button>' +
          '</div>'
        );
      }
      if (st.step === 2) {
        return (
          '<h3 class="wiz-step-title">Step 2: Systems &amp; Facility Scope</h3>' +
          '<p class="wiz-step-sub">Select the Crisp-LaDew systems and facility details for <strong>' + esc(intentLabel(st.intent)) + '</strong>.</p>' +
          '<div class="wiz-group"><span class="wiz-group-label">Applicable Crisp-LaDew Systems (Select all that apply)</span><div class="wiz-chips">' +
            renderChips(SYSTEMS, st.systems, "data-toggle-sys") +
          '</div></div>' +
          renderCondFields() +
          '<div class="wiz-group"><span class="wiz-group-label">Facility Type</span><div class="wiz-chips">' +
            renderChips(FACILITIES, st.facility, "data-pick-fac") +
          '</div></div>' +
          '<div class="wiz-group" style="margin-bottom:0;"><span class="wiz-group-label">Approximate Facility Size</span><div class="wiz-chips">' +
            renderChips(SCALES, st.scale, "data-pick-scale") +
          '</div></div>' +
          '<div class="wiz-actions">' +
            '<button type="button" class="btn btn-outline" data-prev>&larr; Back</button>' +
            '<button type="button" class="btn btn-primary" data-next>Continue to Location &amp; Contact &rarr;</button>' +
          '</div>'
        );
      }
      if (st.step === 3) {
        return (
          '<h3 class="wiz-step-title">Step 3: Location &amp; Contact Details</h3>' +
          '<p class="wiz-step-sub">Tell us where your facility is located and how our team should reach you.</p>' +
          '<div class="wiz-group"><span class="wiz-group-label">Facility City / Service Area</span><div class="wiz-chips">' +
            renderChips(AREAS, st.area, "data-pick-area") +
          '</div></div>' +
          '<div class="wiz-office-badge">' +
            '<div><div style="font-size:.875rem;text-transform:uppercase;letter-spacing:.08em;opacity:.85;font-family:var(--font-mono);">Crisp-LaDew Headquarters</div><strong>5201 Saunders Rd, Fort Worth, TX 76119</strong></div>' +
            '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
              '<a href="tel:8175723663" style="color:#fff;font-weight:700;text-decoration:none;border:1px solid rgba(255,255,255,.4);padding:10px 14px;border-radius:6px;min-height:48px;display:inline-flex;align-items:center;">FW: (817) 572-3663</a>' +
              '<a href="tel:2143491927" style="color:#fff;font-weight:700;text-decoration:none;border:1px solid rgba(255,255,255,.4);padding:10px 14px;border-radius:6px;min-height:48px;display:inline-flex;align-items:center;">DAL: (214) 349-1927</a>' +
            '</div>' +
          '</div>' +
          '<div class="form-grid">' +
            '<div class="form-grid form-grid-2">' +
              '<div class="field"><label for="wiz-name">Full Name *</label><input id="wiz-name" type="text" value="' + esc(st.name) + '" data-field="name" required placeholder="Jane Smith" /></div>' +
              '<div class="field"><label for="wiz-company">Company / Facility Name *</label><input id="wiz-company" type="text" value="' + esc(st.company) + '" data-field="company" required placeholder="Facility or GC Name" /></div>' +
            '</div>' +
            '<div class="form-grid form-grid-2">' +
              '<div class="field"><label for="wiz-phone">Phone Number *</label><input id="wiz-phone" type="tel" value="' + esc(st.phone) + '" data-field="phone" required placeholder="(817) 555-0199" /></div>' +
              '<div class="field"><label for="wiz-email">Work Email *</label><input id="wiz-email" type="email" value="' + esc(st.email) + '" data-field="email" required placeholder="name@company.com" /></div>' +
            '</div>' +
            '<div class="field"><label for="wiz-notes">Project Scope, System Details, or Notes (Optional)</label><textarea id="wiz-notes" data-field="notes" placeholder="Optional details about your building, system type, or timeline...">' + esc(st.notes) + '</textarea></div>' +
          '</div>' +
          '<div class="wiz-err ' + (st.error ? "is-visible" : "") + '">' + esc(st.error) + '</div>' +
          '<div class="wiz-actions">' +
            '<button type="button" class="btn btn-outline" data-prev>&larr; Back</button>' +
            '<button type="button" class="btn btn-primary" data-submit>Submit Service Request &rarr;</button>' +
          '</div>'
        );
      }
      return (
        '<div class="wiz-ticket">' +
          '<span class="wiz-ticket-ref" data-ticket-ref>REFERENCE: ' + esc(st.refId) + '</span>' +
          '<h3 style="margin:0 0 6px;color:#14532d;font-size:1.4rem;">Service Request Summary Ready</h3>' +
          '<p style="margin:0;font-size:.95rem;color:var(--slate-mid);"><strong>(Prototype Preview &mdash; no email or dispatch was sent. In production, this submits to Crisp-LaDew&#39;s commercial team. For direct assistance, call Fort Worth (817) 572-3663 or Dallas (214) 349-1927.)</strong></p>' +
          '<div class="wiz-ticket-grid">' +
            '<div><strong>Service Type</strong>' + esc(intentLabel(st.intent)) + '</div>' +
            '<div><strong>Systems</strong>' + esc(st.systems.length ? st.systems.join(", ") : "Commercial Fire Protection") + '</div>' +
            '<div><strong>Facility &amp; Scale</strong>' + esc(st.facility) + ' (' + esc(st.scale) + ')</div>' +
            '<div><strong>Scope Details</strong>' + esc(condSummary(st)) + '</div>' +
            '<div><strong>Service Area</strong>' + esc(st.area) + '</div>' +
            '<div><strong>Contact</strong>' + esc(st.name) + ' &middot; ' + esc(st.company) + '<br/>' + esc(st.phone) + ' &middot; ' + esc(st.email) + '</div>' +
          '</div>' +
          (st.notes ? '<p style="font-size:.92rem;background:#fff;padding:12px 14px;border-radius:6px;border:1px solid var(--border);margin:0 0 16px;"><strong>Notes:</strong> ' + esc(st.notes) + '</p>' : '') +
          '<div style="display:flex;flex-wrap:wrap;gap:10px;">' +
            '<button type="button" class="btn btn-secondary" data-copy-ticket>Copy Request Summary</button>' +
            '<button type="button" class="btn btn-outline" onclick="window.print()">Print Summary</button>' +
            '<button type="button" class="btn btn-outline" data-reset-wiz>Start New Request</button>' +
          '</div>' +
          '<p class="wiz-copy-status" style="font-size:.9rem;color:#14532d;font-weight:600;margin:10px 0 0;"></p>' +
        '</div>'
      );
    }

    function render() {
      const labels = ["1. Service Need", "2. Systems & Scope", "3. Location & Contact", "4. Summary"];
      const stepper = '<div class="wiz-steps" role="list">' +
        labels.map(function (lbl, idx) {
          const num = idx + 1;
          const cls = num === st.step ? "is-active" : (num < st.step ? "is-done" : "");
          return '<div class="wiz-step-pill ' + cls + '" role="listitem"><span class="num">' + (num < st.step ? "&#10003;" : num) + '</span><span>' + lbl + '</span></div>';
        }).join("") + '</div>';

      rootEl.innerHTML = stepper + '<div class="wiz-layout"><div>' + renderStepBody() + '</div>' + (st.step < 4 ? renderSummary() : '') + '</div>';
      bindEvents();
    }

    function bindEvents() {
      rootEl.querySelectorAll("[data-pick-intent]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          st.intent = btn.getAttribute("data-pick-intent");
          st.cond1 = ""; st.cond2 = ""; st.error = "";
          applyDefaultsForIntent();
          render();
        });
      });
      rootEl.querySelectorAll("[data-toggle-sys]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          const val = btn.getAttribute("data-toggle-sys");
          st.systems = st.systems.includes(val) ? st.systems.filter(function (x) { return x !== val; }) : st.systems.concat([val]);
          render();
        });
      });
      rootEl.querySelectorAll("[data-cond1]").forEach(function (btn) { btn.addEventListener("click", function () { st.cond1 = btn.getAttribute("data-cond1"); render(); }); });
      rootEl.querySelectorAll("[data-cond2]").forEach(function (btn) { btn.addEventListener("click", function () { st.cond2 = btn.getAttribute("data-cond2"); render(); }); });
      const dateIn = rootEl.querySelector("[data-cond2-input]");
      if (dateIn) dateIn.addEventListener("change", function (e) { st.cond2 = e.target.value; render(); });
      rootEl.querySelectorAll("[data-pick-fac]").forEach(function (btn) { btn.addEventListener("click", function () { st.facility = btn.getAttribute("data-pick-fac"); render(); }); });
      rootEl.querySelectorAll("[data-pick-scale]").forEach(function (btn) { btn.addEventListener("click", function () { st.scale = btn.getAttribute("data-pick-scale"); render(); }); });
      rootEl.querySelectorAll("[data-pick-area]").forEach(function (btn) { btn.addEventListener("click", function () { st.area = btn.getAttribute("data-pick-area"); render(); }); });
      rootEl.querySelectorAll("[data-field]").forEach(function (inp) { inp.addEventListener("input", function (e) { st[inp.getAttribute("data-field")] = e.target.value; }); });

      const nextBtn = rootEl.querySelector("[data-next]");
      if (nextBtn) {
        nextBtn.addEventListener("click", function () {
          if (st.step === 1 && !st.intent) { st.error = "Please select a service type above to continue."; render(); return; }
          st.error = ""; st.step = Math.min(4, st.step + 1); render(); scrollModalTop(rootEl);
        });
      }
      const prevBtn = rootEl.querySelector("[data-prev]");
      if (prevBtn) {
        prevBtn.addEventListener("click", function () {
          st.error = ""; st.step = Math.max(1, st.step - 1); render(); scrollModalTop(rootEl);
        });
      }
      const submitBtn = rootEl.querySelector("[data-submit]");
      if (submitBtn) {
        submitBtn.addEventListener("click", function () {
          if (!st.name.trim() || !st.company.trim() || !st.phone.trim() || !st.email.trim()) {
            st.error = "Please complete Name, Company, Phone, and Work Email to generate your request summary.";
            render(); return;
          }
          st.error = "";
          st.refId = "CL-2026-" + Math.floor(1000 + Math.random() * 9000);
          st.step = 4; render(); scrollModalTop(rootEl);
        });
      }
      const copyBtn = rootEl.querySelector("[data-copy-ticket]");
      if (copyBtn) {
        copyBtn.addEventListener("click", function () {
          const summary = [
            "Crisp-LaDew Fire Protection — Service Request (" + st.refId + ")",
            "Service Type: " + intentLabel(st.intent),
            "Systems: " + (st.systems.join(", ") || "Commercial Fire Protection"),
            "Facility: " + st.facility + " (" + st.scale + ")",
            "Scope: " + condSummary(st),
            "Service Area: " + st.area,
            "Contact: " + st.name + " | " + st.company + " | " + st.phone + " | " + st.email,
            st.notes ? "Notes: " + st.notes : "",
          ].filter(Boolean).join("\n");
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(summary).catch(function () {});
          }
          const status = rootEl.querySelector(".wiz-copy-status");
          if (status) status.textContent = "Summary copied to clipboard.";
        });
      }
      const resetBtn = rootEl.querySelector("[data-reset-wiz]");
      if (resetBtn) resetBtn.addEventListener("click", function () { st = makeState({}); render(); scrollModalTop(rootEl); });
    }

    render();
    return {
      loadPreset: function (p) {
        st = makeState(p);
        if (st.intent) applyDefaultsForIntent();
        render();
        scrollModalTop(rootEl);
      },
    };
  }

  const inlineRoot = document.getElementById("inline-service-wizard");
  if (inlineRoot) mountWizard(inlineRoot, {});

  const overlay = document.createElement("div");
  overlay.className = "wiz-overlay";
  overlay.id = "service-wizard-modal";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-labelledby", "wiz-modal-title");
  overlay.innerHTML =
    '<div class="wiz-modal">' +
      '<div class="wiz-modal-head">' +
        '<div><div class="wiz-modal-kicker">Crisp-LaDew Fire Protection &middot; Est. 1933</div><h2 id="wiz-modal-title">Request for Service</h2></div>' +
        '<button type="button" class="wiz-close" id="wiz-modal-close" aria-label="Close service request wizard">&times;</button>' +
      '</div>' +
      '<div class="wiz-modal-body" id="wiz-modal-root"></div>' +
    '</div>';
  document.body.appendChild(overlay);

  const modalRoot = document.getElementById("wiz-modal-root");
  const modalController = mountWizard(modalRoot, {});

  function openModal(preset) {
    modalController.loadPreset(preset || {});
    overlay.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }
  function closeModal() {
    overlay.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  document.getElementById("wiz-modal-close").addEventListener("click", closeModal);
  overlay.addEventListener("click", function (e) { if (e.target === overlay) closeModal(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && overlay.classList.contains("is-open")) closeModal(); });

  document.addEventListener("click", function (e) {
    const trigger = e.target.closest("[data-open-wizard]");
    if (!trigger) return;
    e.preventDefault();
    const intent = trigger.getAttribute("data-wizard-intent") || "";
    const system = trigger.getAttribute("data-wizard-system") || "";
    const city = trigger.getAttribute("data-wizard-city") || "";
    const startStep = parseInt(trigger.getAttribute("data-wizard-step") || (intent ? "2" : "1"), 10);
    openModal({ intent: intent, system: system, city: city, startStep: startStep });
  });

  window.CrispLaDewWizard = { open: openModal, close: closeModal };
})();
