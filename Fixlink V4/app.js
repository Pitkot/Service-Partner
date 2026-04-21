const appState = {
  currentRole: "operator",
  currentModule: "opsDashboard",
  dispatchFilter: "all",
  message: "",
  language: localStorage.getItem("spv4-language") || "pl",
  translations: {},
  incidents: [
    {
      id: "WO-4928",
      client: "NordCold Handel",
      location: "Rotterdam - Sklep RC17",
      country: "NL",
      asset: "Klimatyzacja RTU-19",
      priority: "Krytyczny",
      status: "triage",
      sla: "Reakcja 30 min / Dojazd 120 min",
      specialist: "Klimatyzacja",
      vendor: "TechFlow CZ",
      risk: "high",
      createdAt: "2026-04-18 13:44",
      dueBy: "2026-04-18 14:14",
      triageDecision: "Wyjazd krytyczny i wsparcie biura eksperckiego",
      nte: 1450,
      labor: 420,
      travel: 90,
      parts: 0,
      emergency: 180,
      cost: 690,
      siteContact: "M. van Dijk (+31 6 1187 9032)",
      notes: "Nagły wzrost temperatury na sali sprzedaży.",
      lastUpdate: "2026-04-18 13:59",
      history: [
        "13:44 Przyjęcie z portalu klienta",
        "13:48 Kwalifikacja poziom pierwszy",
        "13:55 Eskalacja do biura eksperckiego",
        "13:59 Kandydat przydziału: TechFlow CZ, dojazd 78 min"
      ]
    },
    {
      id: "WO-4922",
      client: "LogiPort BV",
      location: "Eindhoven - Centrum E3",
      country: "NL",
      asset: "Rozdzielnia główna A",
      priority: "Wysoki",
      status: "dispatch",
      sla: "Reakcja 1 godz. / Dojazd 4 godz.",
      specialist: "Elektryka",
      vendor: "VoltEdge PL",
      risk: "medium",
      createdAt: "2026-04-18 09:22",
      dueBy: "2026-04-18 13:22",
      triageDecision: "Wyjazd standardowy",
      nte: 980,
      labor: 260,
      travel: 75,
      parts: 120,
      emergency: 0,
      cost: 455,
      siteContact: "A. Smits (+31 6 4430 1290)",
      notes: "Niestabilne zasilanie sekcji rampy.",
      lastUpdate: "2026-04-18 12:10",
      history: [
        "09:22 Przyjęcie przez biuro serwisu",
        "09:34 Kwalifikacja bez ryzyka BHP",
        "10:02 Automatyczne dopasowanie: 3 wykonawców",
        "12:10 Półautomatyczny przydział zatwierdzony"
      ]
    },
    {
      id: "WO-4917",
      client: "MediPack GmbH",
      location: "Dortmund - Zakład 2",
      country: "DE",
      asset: "Pompa podnosząca H2",
      priority: "Średni",
      status: "qa",
      sla: "Rozwiązanie 24 godz.",
      specialist: "Hydraulika",
      vendor: "HydroPro SK",
      risk: "low",
      createdAt: "2026-04-17 14:05",
      dueBy: "2026-04-18 14:05",
      triageDecision: "Wyjazd standardowy",
      nte: 700,
      labor: 300,
      travel: 110,
      parts: 95,
      emergency: 0,
      cost: 505,
      siteContact: "S. Krüger (+49 151 2281 6762)",
      notes: "Po naprawie zalecana kontrola filtrów za 14 dni.",
      lastUpdate: "2026-04-18 10:41",
      history: [
        "17.04 14:05 Przyjęcie przez integrację systemową",
        "17.04 14:40 Potwierdzenie dojazdu",
        "17.04 16:22 Wymiana zaworu zwrotnego",
        "18.04 10:41 Raport terenowy przekazany do kontroli jakości"
      ]
    },
    {
      id: "WO-4903",
      client: "Atlas Obsługa Obiektów",
      location: "Hamburg - Biurowiec A",
      country: "DE",
      asset: "Jednostka sterownika bramy",
      priority: "Krytyczny",
      status: "onsite",
      sla: "Awaria 60 min",
      specialist: "Automatyka",
      vendor: "VoltEdge PL",
      risk: "high",
      createdAt: "2026-04-18 11:11",
      dueBy: "2026-04-18 12:11",
      triageDecision: "Eskalacja do eksperta i wyjazd krytyczny",
      nte: 1800,
      labor: 640,
      travel: 140,
      parts: 0,
      emergency: 220,
      cost: 1000,
      siteContact: "J. Hofmann (+49 160 7118 309)",
      notes: "Brama strefy załadunku nie reaguje.",
      lastUpdate: "2026-04-18 14:02",
      history: [
        "11:11 Zgłoszenie telefoniczne",
        "11:16 Akceptacja listy bezpieczeństwa",
        "11:20 Biuro eksperckie: możliwa awaria zasilania",
        "14:02 Technik na miejscu, trwa diagnostyka"
      ]
    },
    {
      id: "WO-4884",
      client: "RheinCargo Spółka",
      location: "Bremen - Magazyn W9",
      country: "DE",
      asset: "Linia klimatyzacji dok 3",
      priority: "Wysoki",
      status: "closed",
      sla: "Rozwiązanie 48 godz.",
      specialist: "Klimatyzacja",
      vendor: "TechFlow CZ",
      risk: "low",
      createdAt: "2026-04-16 08:31",
      dueBy: "2026-04-18 08:31",
      triageDecision: "Rozwiązanie na miejscu",
      nte: 900,
      labor: 360,
      travel: 80,
      parts: 120,
      emergency: 0,
      cost: 560,
      siteContact: "L. Meyer (+49 172 3329 882)",
      notes: "Wymieniono siłownik przepustnicy.",
      lastUpdate: "2026-04-17 15:18",
      history: [
        "16.04 08:31 Zgłoszenie z parsera poczty",
        "16.04 10:07 Kwalifikacja potwierdziła wyjazd",
        "17.04 13:50 Naprawa zakończona",
        "17.04 15:18 Kontrola jakości zatwierdziła zamknięcie"
      ]
    },
    {
      id: "WO-4879",
      client: "NordCold Handel",
      location: "Utrecht - Sklep RC09",
      country: "NL",
      asset: "Jednostka chłodnicza C7",
      priority: "Średni",
      status: "intake",
      sla: "Reakcja 4 godz.",
      specialist: "Klimatyzacja",
      vendor: "—",
      risk: "medium",
      createdAt: "2026-04-18 14:12",
      dueBy: "2026-04-18 18:12",
      triageDecision: "Oczekujące",
      nte: 650,
      labor: 0,
      travel: 0,
      parts: 0,
      emergency: 0,
      cost: 0,
      siteContact: "P. Bos (+31 6 9942 1812)",
      notes: "Jednostka głośna, okresowe skoki temperatury.",
      lastUpdate: "2026-04-18 14:12",
      history: ["14:12 Przyjęcie z portalu klienta, oczekiwanie na kwalifikację"]
    }
  ],
  vendors: [
    {
      name: "VoltEdge PL",
      region: "PL > DE",
      specialties: "Elektryka, Automatyka",
      compliance: "active",
      expiresInDays: 63,
      score: 92,
      acceptanceRate: "94%",
      firstTimeFix: "88%",
      responseAvg: "71 min",
      activeTechs: 26
    },
    {
      name: "TechFlow CZ",
      region: "CZ > NL/DE",
      specialties: "Klimatyzacja, Chłodnictwo",
      compliance: "warning",
      expiresInDays: 9,
      score: 88,
      acceptanceRate: "89%",
      firstTimeFix: "84%",
      responseAvg: "83 min",
      activeTechs: 19
    },
    {
      name: "HydroPro SK",
      region: "SK > DE",
      specialties: "Hydraulika",
      compliance: "blocked",
      expiresInDays: -2,
      score: 74,
      acceptanceRate: "79%",
      firstTimeFix: "76%",
      responseAvg: "109 min",
      activeTechs: 11
    },
    {
      name: "AirGrid Polska",
      region: "PL > NL",
      specialties: "Klimatyzacja, Utrzymanie obiektów",
      compliance: "active",
      expiresInDays: 127,
      score: 90,
      acceptanceRate: "91%",
      firstTimeFix: "86%",
      responseAvg: "77 min",
      activeTechs: 23
    }
  ],
  payouts: [
    { vendor: "VoltEdge PL", amount: 11200, status: "approved", eta: "3 dni", period: "01-15.04" },
    { vendor: "TechFlow CZ", amount: 7400, status: "awaiting", eta: "Oczekuje na kontrolę jakości", period: "01-15.04" },
    { vendor: "HydroPro SK", amount: 2400, status: "rejected", eta: "Wstrzymane przez zgodność", period: "01-15.04" },
    { vendor: "AirGrid Polska", amount: 9650, status: "approved", eta: "2 dni", period: "01-15.04" }
  ],
  complaints: [
    { id: "CMP-118", workOrder: "WO-4863", type: "Naruszenie SLA", status: "open", capa: "Analiza przyczyny i nowa procedura kwalifikacji", owner: "A. Nowak" },
    { id: "CMP-117", workOrder: "WO-4855", type: "Niska jakość naprawy", status: "in-progress", capa: "Doszkolenie i 30 dni okresu nadzoru", owner: "M. Schulz" },
    { id: "CMP-112", workOrder: "WO-4822", type: "Nieuzgodnione koszty", status: "closed", capa: "Aktualizacja reguł limitu kosztu", owner: "L. Krawiec" }
  ],
  activityLog: [
    { time: "14:08", actor: "Koordynator przydziału", text: "WO-4928 przypięto do biura eksperckiego." },
    { time: "13:59", actor: "Silnik dopasowania", text: "WO-4928: wynik 91/100 dla TechFlow CZ, zapasowy AirGrid Polska." },
    { time: "13:21", actor: "Automat zgodności", text: "HydroPro SK zawieszony — wygasła polisa odpowiedzialności cywilnej." },
    { time: "12:10", actor: "Kierownik operacyjny", text: "WO-4922 przydział zatwierdzony dla VoltEdge PL." },
    { time: "11:33", actor: "Dział finansów", text: "Wygenerowano notę korygującą CN-2047 do WO-4855." }
  ],
  auditTrail: [
    { timestamp: "2026-04-18 14:02", user: "tech.voltedge@fixlink", action: "Zameldowanie na miejscu", target: "WO-4903" },
    { timestamp: "2026-04-18 13:55", user: "expert.desk@fixlink", action: "Utworzono sesję diagnostyczną zdalną", target: "WO-4928" },
    { timestamp: "2026-04-18 12:10", user: "ops.manager@fixlink", action: "Zatwierdzono półautomatyczny przydział", target: "WO-4922" },
    { timestamp: "2026-04-18 11:16", user: "dispatcher@fixlink", action: "Zaakceptowano listę bezpieczeństwa", target: "WO-4903" },
    { timestamp: "2026-04-18 09:42", user: "billing@fixlink", action: "Wyeksportowano paczkę wypłat", target: "PACZKA-KWI1" }
  ]
};

const roleButtons = document.getElementById("roleButtons");
const moduleNav = document.getElementById("moduleNav");
const kpiGrid = document.getElementById("kpiGrid");
const contentArea = document.getElementById("contentArea");
const topbarTitle = document.getElementById("topbarTitle");

const statusFlow = ["intake", "triage", "dispatch", "onsite", "qa", "closed"];

function t(id, fallback = "") {
  return appState.translations[id] || fallback || id;
}

function getRoles() {
  return {
    operator: {
      label: t("pl-000014", "Operator platformy"),
      topbarTitle: t("pl-000015", "Operator platformy — centrum operacyjne"),
      kpis: [
        { label: t("pl-000020", "Czas do kwalifikacji"), value: "12 min" },
        { label: t("pl-000021", "Wskaźnik obsadzenia"), value: "95.8%" },
        { label: t("pl-000022", "Naruszenia SLA"), value: "2.7%" },
        { label: t("pl-000023", "Skuteczność pierwszej naprawy"), value: "84%" },
        { label: t("pl-000024", "Rozwiązane zdalnie"), value: "23%" }
      ],
      modules: [
        { id: "opsDashboard", label: t("pl-000033", "Pulpit operacyjny"), render: renderOpsDashboard },
        { id: "intakeTriage", label: t("pl-000034", "Przyjęcie i kwalifikacja"), render: renderIntakeTriage },
        { id: "dispatch", label: t("pl-000035", "Dopasowanie i przydział"), render: renderDispatch },
        { id: "compliance", label: t("pl-000036", "Zgodność i kontrola jakości"), render: renderComplianceQa },
        { id: "billing", label: t("pl-000037", "Rozliczenia i działania naprawcze"), render: renderBillingCapa }
      ]
    },
    technician: {
      label: t("pl-000016", "Serwisant"),
      topbarTitle: t("pl-000017", "Portal serwisanta — realizacja i raportowanie"),
      kpis: [
        { label: t("pl-000025", "Przyjęte zlecenia"), value: "18 / tydz." },
        { label: t("pl-000026", "Przyjazd na czas"), value: "95%" },
        { label: t("pl-000027", "Kompletność dokumentacji"), value: "98%" },
        { label: t("pl-000028", "Cykl wypłaty"), value: "7.9 dni" }
      ],
      modules: [
        { id: "techAssignments", label: t("pl-000038", "Moje zlecenia"), render: renderTechAssignments },
        { id: "techReporting", label: t("pl-000039", "Raport terenowy"), render: renderTechReporting },
        { id: "techPayout", label: t("pl-000040", "Wypłata i zgodność"), render: renderTechPayout }
      ]
    },
    client: {
      label: t("pl-000018", "Klient"),
      topbarTitle: t("pl-000019", "Portal klienta — SLA, koszty i eskalacje"),
      kpis: [
        { label: t("pl-000029", "Aktywne incydenty"), value: "11" },
        { label: t("pl-000030", "SLA na czas"), value: "97.1%" },
        { label: t("pl-000031", "Średni koszt zlecenia"), value: "684 zł" },
        { label: t("pl-000032", "Otwarte akceptacje"), value: "3" }
      ],
      modules: [
        { id: "clientRequests", label: t("pl-000041", "Nowe zgłoszenie"), render: renderClientRequests },
        { id: "clientTracking", label: t("pl-000042", "Statusy i SLA"), render: renderClientTracking },
        { id: "clientFinance", label: t("pl-000043", "Koszty i reklamacje"), render: renderClientFinance }
      ]
    }
  };
}

function getStatusLabel() {
  return {
    intake: t("pl-000044", "Przyjęcie"),
    triage: t("pl-000045", "Kwalifikacja"),
    dispatch: t("pl-000046", "Przydział"),
    onsite: t("pl-000047", "W terenie"),
    qa: t("pl-000048", "Kontrola jakości"),
    closed: t("pl-000049", "Zamknięte"),
    open: t("pl-000050", "Otwarte"),
    "in-progress": t("pl-000051", "W toku"),
    approved: t("pl-000052", "Zatwierdzone"),
    awaiting: t("pl-000053", "Oczekujące"),
    rejected: t("pl-000054", "Odrzucone"),
    blocked: t("pl-000055", "Zablokowane")
  };
}

async function loadLanguage(lang) {
  try {
    const response = await fetch(`lang/${lang}.json`, { cache: "no-cache" });
    if (!response.ok) throw new Error("Brak pliku językowego");
    appState.translations = await response.json();
    appState.language = lang;
    localStorage.setItem("spv4-language", lang);
  } catch (error) {
    appState.translations = {};
    appState.message = t("pl-000177", "Dla tego języka nie udało się wczytać pliku tłumaczeń.");
  }
}

function setupLanguageSelector() {
  const select = document.getElementById("languageSelect");
  select.innerHTML = `<option value="pl">${t("pl-000013", "Polski")}</option>`;
  select.value = appState.language;
  select.onchange = async (event) => {
    await loadLanguage(event.target.value);
    renderApp();
  };
}

function renderStaticTexts() {
  document.getElementById("brandTagline").textContent = t("pl-000001", "Zarządzana sieć serwisowa");
  document.getElementById("labelPerspective").textContent = t("pl-000002", "Perspektywa");
  document.getElementById("labelOperationalStatus").textContent = t("pl-000003", "Status operacyjny");
  document.getElementById("labelAvailability").textContent = t("pl-000004", "Dostępność 24/7");
  document.getElementById("labelAvailabilityValue").textContent = t("pl-000005", "Aktywna");
  document.getElementById("labelSlaAlerts").textContent = t("pl-000006", "Alerty SLA");
  document.getElementById("labelComplianceRisk").textContent = t("pl-000007", "Ryzyko zgodności");
  document.getElementById("eyebrowLabel").textContent = t("pl-000008", "Demo operacyjne");
  document.getElementById("badgeRegion").textContent = t("pl-000009", "Holandia / Niemcy");
  document.getElementById("badgeSupply").textContent = t("pl-000010", "Podaż: PL / CZ / SK");
  document.getElementById("badgeEngine").textContent = t("pl-000011", "Silnik SLA aktywny");
  document.getElementById("languageLabel").textContent = t("pl-000012", "Język");
}

function init() {
  loadLanguage(appState.language).then(() => {
    setupLanguageSelector();
    renderApp();
  });
}

function renderApp() {
  renderStaticTexts();
  setupLanguageSelector();
  const roles = getRoles();
  const role = roles[appState.currentRole];

  if (!role.modules.find((m) => m.id === appState.currentModule)) {
    appState.currentModule = role.modules[0].id;
  }

  topbarTitle.textContent = role.topbarTitle;
  renderRoleButtons(roles);
  renderModules(role);
  renderKpis(role.kpis);
  renderContent(role);
  updateSideStatus();
}

function renderRoleButtons(roles) {
  roleButtons.innerHTML = "";
  Object.entries(roles).forEach(([key, role]) => {
    const btn = document.createElement("button");
    btn.className = `role-btn ${appState.currentRole === key ? "active" : ""}`;
    btn.textContent = role.label;
    btn.addEventListener("click", () => {
      appState.currentRole = key;
      appState.currentModule = role.modules[0].id;
      appState.message = "";
      renderApp();
    });
    roleButtons.appendChild(btn);
  });
}

function renderModules(role) {
  moduleNav.innerHTML = "";
  role.modules.forEach((mod) => {
    const btn = document.createElement("button");
    btn.className = `module-btn ${appState.currentModule === mod.id ? "active" : ""}`;
    btn.textContent = mod.label;
    btn.addEventListener("click", () => {
      appState.currentModule = mod.id;
      appState.message = "";
      renderApp();
    });
    moduleNav.appendChild(btn);
  });
}

function renderKpis(kpis) {
  kpiGrid.innerHTML = "";
  kpis.forEach((kpi) => {
    const card = document.createElement("article");
    card.className = "kpi-card";
    card.innerHTML = `<p>${kpi.label}</p><strong>${kpi.value}</strong>`;
    kpiGrid.appendChild(card);
  });
}

function renderContent(role) {
  const module = role.modules.find((m) => m.id === appState.currentModule);
  contentArea.innerHTML = "";
  module.render();
}

function createCard(title, subtitle, bodyHtml) {
  const card = document.createElement("article");
  card.className = "card";
  card.innerHTML = `
    <div class="card-head">
      <h3>${title}</h3>
      <p>${subtitle}</p>
    </div>
    <div class="card-body">${bodyHtml}</div>
  `;
  return card;
}

function createStatusPill(status) {
  const statusLabel = getStatusLabel();
  const cls = `status-pill s-${status}`;
  return `<span class="${cls}">${statusLabel[status] || status}</span>`;
}

function formatCurrency(value) {
  return `${Number(value).toLocaleString("pl-PL")} zł`;
}

function nextStatus(current) {
  const idx = statusFlow.indexOf(current);
  if (idx === -1 || idx === statusFlow.length - 1) return current;
  return statusFlow[idx + 1];
}

function updateIncidentStatus(id) {
  const incident = appState.incidents.find((it) => it.id === id);
  if (!incident) return;
  const statusLabel = getStatusLabel();
  const previous = incident.status;
  incident.status = nextStatus(incident.status);
  incident.lastUpdate = new Date().toLocaleTimeString("pl-PL", { hour: "2-digit", minute: "2-digit" });
  incident.history.push(`${incident.lastUpdate} ${t("pl-000176", "Status zmieniono")}: ${statusLabel[previous]} → ${statusLabel[incident.status]}`);
  appState.activityLog.unshift({
    time: incident.lastUpdate,
    actor: t("pl-000188", "Kierownik operacyjny"),
    text: `${id}: ${statusLabel[previous]} → ${statusLabel[incident.status]}`
  });
  appState.message = `${id}: ${statusLabel[previous]} → ${statusLabel[incident.status]}`;
  renderApp();
}

function updateSideStatus() {
  const slaAlerts = appState.incidents.filter((it) => it.priority === "Krytyczny" && it.status !== "closed").length;
  const risk = appState.vendors.some((v) => v.compliance === "blocked") ? "high" : appState.vendors.some((v) => v.compliance === "warning") ? "medium" : "low";
  document.getElementById("slaAlerts").textContent = String(slaAlerts);
  const complianceNode = document.getElementById("complianceRisk");
  complianceNode.textContent = risk === "high" ? t("pl-000056", "Wysokie") : risk === "medium" ? t("pl-000057", "Średnie") : t("pl-000058", "Niskie");
  complianceNode.className = risk === "high" || risk === "medium" ? "warn" : "ok";
}

function mountTable({ title, subtitle, columns, rows }) {
  const tpl = document.getElementById("tableTemplate").content.cloneNode(true);
  tpl.querySelector("h3").textContent = title;
  tpl.querySelector("p").textContent = subtitle;
  const head = tpl.querySelector("thead");
  const body = tpl.querySelector("tbody");

  head.innerHTML = `<tr>${columns.map((c) => `<th>${c}</th>`).join("")}</tr>`;
  body.innerHTML = rows
    .map((r) => `<tr>${r.map((v) => `<td>${v}</td>`).join("")}</tr>`)
    .join("");

  contentArea.appendChild(tpl);
}

function renderActivityTimeline() {
  const card = createCard(
    t("pl-000074", "Ostatnie aktywności"),
    t("pl-000075", "Bieżący dziennik zdarzeń operacyjnych"),
    `
      <div class="timeline-list">
        ${appState.activityLog
          .map(
            (item) => `
          <div class="timeline-item">
            <p><strong>${item.time}</strong> • ${item.actor}</p>
            <span>${item.text}</span>
          </div>
        `
          )
          .join("")}
      </div>
    `
  );
  contentArea.appendChild(card);
}

function renderIncidentHistory(incident) {
  return `
    <details>
      <summary>Historia zlecenia</summary>
      <ul class="mini-list">
        ${incident.history.map((line) => `<li>${line}</li>`).join("")}
      </ul>
    </details>
  `;
}

function renderOpsDashboard() {
  const card = createCard(
    t("pl-000059", "Przegląd operacyjny"),
    t("pl-000060", "Widok całego przepływu obsługi zleceń."),
    `
      <div class="grid-2">
        <div>
          <div class="chip-row">
            <span class="chip">${t("pl-000061", "Model zarządzany")}</span>
            <span class="chip">${t("pl-000011", "Silnik SLA aktywny")}</span>
            <span class="chip warning">${t("pl-000062", "Dwa incydenty krytyczne")}</span>
          </div>
          <p class="inline-info">Koncentracja etapu pierwszego: popyt Holandia i Niemcy, podaż Polska, Czechy, Słowacja.</p>
          <p class="inline-info"><strong>${t("pl-000192", "Zaległość trzydziestu dni")}:</strong> 218 zleceń, 95.8% wskaźnik obsadzenia, 2.7% naruszeń SLA.</p>
        </div>
        <div class="alert warning">
          <strong>${t("pl-000191", "Uwaga")}:</strong> Wykonawca HydroPro SK ma wygasłą polisę odpowiedzialności cywilnej. Automatyczny przydział został zablokowany.
        </div>
      </div>
    `
  );
  contentArea.appendChild(card);

  mountTable({
    title: t("pl-000063", "Kolejka zleceń"),
    subtitle: t("pl-000064", "Zlecenia monitorowane przez operatora"),
    columns: [
      t("pl-000065", "Identyfikator"),
      t("pl-000066", "Klient"),
      t("pl-000067", "Lokalizacja"),
      t("pl-000068", "Specjalizacja"),
      t("pl-000069", "Umowa SLA"),
      t("pl-000070", "Koszt"),
      t("pl-000071", "Status"),
      t("pl-000072", "Akcja")
    ],
    rows: appState.incidents.map((it) => [
      it.id,
      it.client,
      it.location,
      it.specialist,
      it.sla,
      formatCurrency(it.cost),
      createStatusPill(it.status),
      `<button class="btn ghost" data-action="advance" data-id="${it.id}">${t("pl-000073", "Przesuń etap")}</button>`
    ])
  });

  renderActivityTimeline();

  mountTable({
    title: t("pl-000076", "Ślad audytowy"),
    subtitle: t("pl-000077", "Zmiany i decyzje w przepływie zleceń"),
    columns: [t("pl-000078", "Czas"), t("pl-000079", "Użytkownik"), t("pl-000072", "Akcja"), t("pl-000080", "Obiekt")],
    rows: appState.auditTrail.map((a) => [a.timestamp, a.user, a.action, a.target])
  });

  bindAdvanceButtons();
}

function renderIntakeTriage() {
  const formCard = createCard(
    t("pl-000081", "Nowe zgłoszenie (przyjęcie)"),
    t("pl-000082", "Wprowadzenie zgłoszenia i priorytetu biznesowego"),
    `
      <form id="intakeForm">
        <div class="grid-2">
          <label>${t("pl-000067", "Lokalizacja")}*
            <input name="location" required placeholder="np. Berlin Centrum 3" />
          </label>
          <label>${t("pl-000083", "Urządzenie")}*
            <input name="asset" required placeholder="np. Jednostka chłodnicza C4" />
          </label>
        </div>
        <div class="grid-2">
          <label>${t("pl-000068", "Specjalizacja")}*
            <select name="specialist" required>
              <option value="">Wybierz…</option>
              <option>Klimatyzacja</option>
              <option>Elektryka</option>
              <option>Hydraulika</option>
              <option>Automatyka</option>
            </select>
          </label>
          <label>${t("pl-000084", "Priorytet")}*
            <select name="priority" required>
              <option value="">Wybierz…</option>
              <option>Krytyczny</option>
              <option>Wysoki</option>
              <option>Średni</option>
            </select>
          </label>
        </div>
        <label>${t("pl-000085", "Objawy i opis")}*
          <textarea name="symptoms" required placeholder="Opisz objawy i wymagania bezpieczeństwa"></textarea>
        </label>
        <div class="btn-row">
          <button class="btn primary" type="submit">${t("pl-000086", "Zarejestruj zgłoszenie")}</button>
          <button class="btn" id="simulateTriage" type="button">${t("pl-000087", "Wymuś szybką kwalifikację krytyczną")}</button>
        </div>
      </form>
      ${appState.message ? `<p class="inline-info">${appState.message}</p>` : ""}
    `
  );

  contentArea.appendChild(formCard);

  mountTable({
    title: t("pl-000088", "Kolejka kwalifikacji"),
    subtitle: t("pl-000089", "Zgłoszenia oczekujące na decyzję"),
    columns: [t("pl-000065", "Identyfikator"), t("pl-000083", "Urządzenie"), t("pl-000084", "Priorytet"), t("pl-000071", "Status"), t("pl-000090", "Decyzja kwalifikacji")],
    rows: appState.incidents
      .filter((it) => ["intake", "triage"].includes(it.status))
      .map((it) => [
        it.id,
        it.asset,
        it.priority,
        createStatusPill(it.status),
        `${it.triageDecision}<br /><button class="btn ghost" data-action="advance" data-id="${it.id}">${t("pl-000091", "Do przydziału")}</button>`
      ])
  });

  const form = document.getElementById("intakeForm");
  const triageBtn = document.getElementById("simulateTriage");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const id = `WO-${Math.floor(4900 + Math.random() * 90)}`;
    appState.incidents.unshift({
      id,
      client: t("pl-000167", "Nowy klient korporacyjny"),
      location: fd.get("location"),
      country: String(fd.get("location")).toLowerCase().includes("de") ? "DE" : "NL",
      asset: fd.get("asset"),
      priority: fd.get("priority"),
      status: "intake",
      sla: fd.get("priority") === "Krytyczny" ? "Awaria 60 min" : "Reakcja 4 godz.",
      specialist: fd.get("specialist"),
      vendor: "—",
      risk: fd.get("priority") === "Krytyczny" ? "high" : "medium",
      createdAt: new Date().toLocaleString("pl-PL"),
      dueBy: "Do wyliczenia",
      triageDecision: t("pl-000053", "Oczekujące"),
      nte: 850,
      labor: 0,
      travel: 0,
      parts: 0,
      emergency: 0,
      cost: 0,
      siteContact: t("pl-000168", "Do uzupełnienia"),
      notes: fd.get("symptoms"),
      lastUpdate: new Date().toLocaleTimeString("pl-PL", { hour: "2-digit", minute: "2-digit" }),
      history: [`${new Date().toLocaleTimeString("pl-PL", { hour: "2-digit", minute: "2-digit" })} ${t("pl-000169", "Utworzono przez operatora")}`]
    });
    appState.message = `${id}: ${t("pl-000173", "Dodano do kolejki przyjęcia.")}`;
    renderApp();
  });

  triageBtn.addEventListener("click", () => {
    const emergency = appState.incidents.find((it) => it.priority === "Krytyczny" && it.status === "intake");
    if (emergency) {
      emergency.status = "triage";
      appState.message = `${emergency.id}: ${t("pl-000171", "Uruchomiono szybką kwalifikację krytyczną.")}`;
    } else {
      appState.message = t("pl-000172", "Brak nowego zgłoszenia krytycznego w przyjęciu.");
    }
    renderApp();
  });

  bindAdvanceButtons();
}

function renderDispatch() {
  const card = createCard(
    t("pl-000092", "Dopasowanie i przydział"),
    t("pl-000093", "Dobór wykonawcy według kompetencji, zgodności i czasu dojazdu"),
    `
      <div class="grid-2">
        <div>
          <label>${t("pl-000094", "Filtr statusu")}
            <select id="dispatchFilter">
              <option value="all">${t("pl-000095", "Wszystkie")}</option>
              <option value="dispatch">${t("pl-000096", "Tylko przydział")}</option>
              <option value="onsite">${t("pl-000097", "Tylko teren")}</option>
            </select>
          </label>
        </div>
        <div class="alert success">${t("pl-000098", "Każde zlecenie krytyczne ma wykonawcę zapasowego.")}</div>
      </div>
      ${appState.message ? `<p class="inline-info">${appState.message}</p>` : ""}
    `
  );
  contentArea.appendChild(card);

  const filter = appState.dispatchFilter || "all";
  const rows = appState.incidents
    .filter((it) => (filter === "all" ? true : it.status === filter))
    .map((it) => [
      it.id,
      it.specialist,
      it.vendor === "—" ? "TechFlow CZ (sugestia)" : it.vendor,
      it.priority,
      createStatusPill(it.status),
      formatCurrency(it.nte),
      `<button class="btn ghost" data-action="assign" data-id="${it.id}">${t("pl-000103", "Przydziel automatycznie")}</button>`
    ]);

  mountTable({
    title: t("pl-000099", "Kolejka dopasowania"),
    subtitle: t("pl-000100", "Preferencja jakości i zgodności ponad sam koszt"),
    columns: [
      t("pl-000065", "Identyfikator"),
      t("pl-000068", "Specjalizacja"),
      t("pl-000101", "Wykonawca"),
      t("pl-000084", "Priorytet"),
      t("pl-000071", "Status"),
      t("pl-000102", "Limit kosztu"),
      t("pl-000072", "Akcja")
    ],
    rows
  });

  document.getElementById("dispatchFilter").value = filter;
  document.getElementById("dispatchFilter").addEventListener("change", (e) => {
    appState.dispatchFilter = e.target.value;
    renderApp();
  });

  document.querySelectorAll("[data-action='assign']").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      const incident = appState.incidents.find((it) => it.id === id);
      if (!incident) return;
      if (incident.status === "intake") incident.status = "triage";
      if (incident.status === "triage") incident.status = "dispatch";
      incident.vendor = incident.specialist === "Hydraulika" ? "HydroPro SK (zapasowy: VoltEdge PL)" : "TechFlow CZ";
      incident.history.push(`${new Date().toLocaleTimeString("pl-PL", { hour: "2-digit", minute: "2-digit" })} Przydział półautomatyczny z wykonawcą zapasowym`);
      appState.message = `${id}: ${t("pl-000175", "Wykonano automatyczny przydział z wykonawcą zapasowym.")}`;
      renderApp();
    });
  });
}

function renderComplianceQa() {
  const cards = appState.vendors
    .map((v) => {
      const level = v.compliance === "blocked" ? "warning" : v.compliance === "warning" ? "warning" : "success";
      const complianceText = v.compliance === "blocked" ? t("pl-000108", "Wstrzymana") : v.compliance === "warning" ? t("pl-000107", "Wymaga ponownej kontroli") : t("pl-000106", "Aktywna");
      return `
        <article class="card">
          <div class="card-head">
            <h3>${v.name}</h3>
            <p>${v.region} • ${v.specialties}</p>
          </div>
          <div class="card-body">
            <div class="chip-row">
              <span class="chip ${level}">${complianceText}</span>
              <span class="chip">${t("pl-000109", "Ocena jakości")}: ${v.score}</span>
              <span class="chip">${t("pl-000110", "Skuteczność przyjęć")}: ${v.acceptanceRate}</span>
              <span class="chip">${t("pl-000111", "Skuteczność pierwszej naprawy")}: ${v.firstTimeFix}</span>
            </div>
            <p class="inline-info">${t("pl-000112", "Wygasanie dokumentów")}: <strong>${v.expiresInDays} ${t("pl-000183", "dni")}</strong> • ${t("pl-000113", "Średni czas reakcji")}: ${v.responseAvg} • ${t("pl-000114", "Aktywni technicy")}: ${v.activeTechs}</p>
          </div>
        </article>
      `;
    })
    .join("");

  const card = createCard(
    t("pl-000104", "Panel zgodności wykonawców"),
    t("pl-000105", "Kontrola dokumentów i jakości realizacji"),
    `<div class="content-area">${cards}</div>`
  );
  contentArea.appendChild(card);

  mountTable({
    title: t("pl-000115", "Zlecenia do zamknięcia jakościowego"),
    subtitle: t("pl-000116", "Kontrola kompletności dokumentacji"),
    columns: [t("pl-000190", "Zlecenie"), t("pl-000101", "Wykonawca"), t("pl-000071", "Status"), t("pl-000070", "Koszt"), t("pl-000072", "Akcja")],
    rows: appState.incidents
      .filter((it) => ["qa", "closed"].includes(it.status))
      .map((it) => [
        it.id,
        it.vendor,
        createStatusPill(it.status),
        formatCurrency(it.cost),
        `<button class="btn ghost" data-action="advance" data-id="${it.id}">${t("pl-000117", "Zatwierdź jakość")}</button>`
      ])
  });

  bindAdvanceButtons();
}

function renderBillingCapa() {
  const card = createCard(
    t("pl-000118", "Rozliczenia klienta i wypłaty wykonawców"),
    t("pl-000119", "Rozliczenie po kontroli jakości i obsługa korekt"),
    `
      <div class="grid-2">
        <div class="alert success">${t("pl-000120", "Rozliczenie zbiorcze aktywne dla klientów korporacyjnych.")}</div>
        <div class="alert warning">${t("pl-000121", "Reklamacje wymagają zamknięcia działań naprawczych.")}</div>
      </div>
    `
  );
  contentArea.appendChild(card);

  mountTable({
    title: t("pl-000122", "Kolejka wypłat"),
    subtitle: t("pl-000123", "Wypłaty według stawek i jakości"),
    columns: [t("pl-000101", "Wykonawca"), t("pl-000124", "Kwota"), t("pl-000071", "Status"), t("pl-000125", "Planowana realizacja")],
    rows: appState.payouts.map((p) => [p.vendor, formatCurrency(p.amount), createStatusPill(p.status), `${p.eta} (${t("pl-000182", "Okres")}: ${p.period})`])
  });

  mountTable({
    title: t("pl-000126", "Reklamacje i działania naprawcze"),
    subtitle: t("pl-000127", "Obsługa sporów i decyzji operacyjnych"),
    columns: [t("pl-000065", "Identyfikator"), t("pl-000190", "Zlecenie"), t("pl-000128", "Rodzaj"), t("pl-000071", "Status"), t("pl-000129", "Działania naprawcze")],
    rows: appState.complaints.map((c) => [c.id, c.workOrder, c.type, createStatusPill(c.status), `${c.capa}<br/><small>${t("pl-000181", "Właściciel")}: ${c.owner}</small>`])
  });
}

function renderTechAssignments() {
  const myJobs = appState.incidents.filter((it) => ["dispatch", "onsite", "qa"].includes(it.status));

  mountTable({
    title: t("pl-000130", "Przydzielone zadania"),
    subtitle: t("pl-000131", "Akceptacja, czas dojazdu i raport"),
    columns: [t("pl-000190", "Zlecenie"), t("pl-000067", "Lokalizacja"), t("pl-000083", "Urządzenie"), t("pl-000071", "Status"), t("pl-000132", "Notatki"), t("pl-000072", "Akcja")],
    rows: myJobs.map((it) => [
      it.id,
      it.location,
      it.asset,
      createStatusPill(it.status),
      it.notes,
      `<button class="btn ghost" data-action="advance" data-id="${it.id}">${t("pl-000133", "Następny etap")}</button>`
    ])
  });

  bindAdvanceButtons();
}

function renderTechReporting() {
  const card = createCard(
    t("pl-000134", "Raport terenowy"),
    t("pl-000135", "Status bieżący i dokumentacja prac"),
    `
      <form id="reportForm">
        <div class="grid-2">
          <label>${t("pl-000190", "Zlecenie")}
            <select name="wo">${appState.incidents.map((it) => `<option>${it.id}</option>`).join("")}</select>
          </label>
          <label>${t("pl-000136", "Typ wyniku")}
            <select name="outcome">
              <option>${t("pl-000137", "Naprawa zakończona")}</option>
              <option>${t("pl-000138", "Naprawa tymczasowa")}</option>
              <option>${t("pl-000139", "Zamówiono część")}</option>
            </select>
          </label>
        </div>
        <label>${t("pl-000140", "Notatka serwisowa")}
          <textarea name="note" required placeholder="Opis wykonanych prac, odchylenia, ryzyka"></textarea>
        </label>
        <button class="btn primary" type="submit">${t("pl-000141", "Zapisz raport i wyślij do kontroli jakości")}</button>
      </form>
      ${appState.message ? `<p class="inline-info">${appState.message}</p>` : ""}
    `
  );
  contentArea.appendChild(card);

  document.getElementById("reportForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const incident = appState.incidents.find((it) => it.id === fd.get("wo"));
    if (incident) {
      incident.status = "qa";
      incident.history.push(`${new Date().toLocaleTimeString("pl-PL", { hour: "2-digit", minute: "2-digit" })} Raport terenowy: ${fd.get("outcome")}`);
      appState.message = `${incident.id}: ${t("pl-000174", "Wysłano do kontroli jakości.")}`;
    }
    renderApp();
  });

  const latest = appState.incidents[0];
  if (latest) {
    contentArea.appendChild(createCard("Historia serwisowa", `${latest.id} • ${latest.asset}`, renderIncidentHistory(latest)));
  }
}

function renderTechPayout() {
  const card = createCard(
    t("pl-000142", "Wypłata i zgodność"),
    t("pl-000143", "Widoczność rozliczeń i ważności dokumentów"),
    `<div class="alert warning">${t("pl-000144", "Jeden dokument zgodności wymaga odnowienia w ciągu dziewięciu dni.")}</div>`
  );
  contentArea.appendChild(card);

  mountTable({
    title: t("pl-000145", "Status wypłat"),
    subtitle: t("pl-000146", "Po zatwierdzeniu jakości i zgodnie z warunkami płatności"),
    columns: [t("pl-000101", "Wykonawca"), t("pl-000124", "Kwota"), t("pl-000071", "Status"), t("pl-000125", "Planowana realizacja")],
    rows: appState.payouts.map((p) => [p.vendor, formatCurrency(p.amount), createStatusPill(p.status), `${p.eta} (${t("pl-000182", "Okres")}: ${p.period})`])
  });
}

function renderClientRequests() {
  const card = createCard(
    t("pl-000147", "Formularz zgłoszenia klienta"),
    t("pl-000148", "Kanał portalowy dla nowych zgłoszeń"),
    `
      <form id="clientForm">
        <div class="grid-2">
          <label>${t("pl-000067", "Lokalizacja")}*
            <input name="location" required placeholder="np. Utrecht Zakład 2" />
          </label>
          <label>${t("pl-000083", "Urządzenie")}*
            <input name="asset" required placeholder="np. Jednostka chłodnicza A7" />
          </label>
        </div>
        <div class="grid-2">
          <label>${t("pl-000084", "Priorytet")}*
            <select name="priority" required>
              <option value="">Wybierz…</option>
              <option>Krytyczny</option>
              <option>Wysoki</option>
              <option>Średni</option>
            </select>
          </label>
          <label>${t("pl-000149", "Kontakt na miejscu")}*
            <input name="contact" required placeholder="Imię, telefon" />
          </label>
        </div>
        <label>${t("pl-000085", "Objawy i opis")}*
          <textarea name="symptoms" required></textarea>
        </label>
        <button type="submit" class="btn primary">${t("pl-000150", "Wyślij zgłoszenie")}</button>
      </form>
      ${appState.message ? `<p class="inline-info">${appState.message}</p>` : ""}
    `
  );
  contentArea.appendChild(card);

  document.getElementById("clientForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const id = `WO-${Math.floor(5000 + Math.random() * 90)}`;
    appState.incidents.unshift({
      id,
      client: "Portal klienta",
      location: fd.get("location"),
      country: String(fd.get("location")).toLowerCase().includes("de") ? "DE" : "NL",
      asset: fd.get("asset"),
      priority: fd.get("priority"),
      status: "intake",
      sla: fd.get("priority") === "Krytyczny" ? "Awaria 60 min" : "Reakcja 4 godz.",
      specialist: "Klimatyzacja",
      vendor: "—",
      risk: "medium",
      createdAt: new Date().toLocaleString("pl-PL"),
      dueBy: "Do wyliczenia",
      triageDecision: t("pl-000053", "Oczekujące"),
      nte: 820,
      labor: 0,
      travel: 0,
      parts: 0,
      emergency: 0,
      cost: 0,
      siteContact: fd.get("contact"),
      notes: fd.get("symptoms"),
      lastUpdate: new Date().toLocaleTimeString("pl-PL", { hour: "2-digit", minute: "2-digit" }),
      history: [`${new Date().toLocaleTimeString("pl-PL", { hour: "2-digit", minute: "2-digit" })} ${t("pl-000170", "Dodano przez klienta")}`]
    });
    appState.message = `Zgłoszenie ${id}: ${t("pl-000173", "Dodano do kolejki przyjęcia.")}`;
    renderApp();
  });
}

function renderClientTracking() {
  const statusLabel = getStatusLabel();
  const statuses = ["intake", "triage", "dispatch", "onsite", "qa", "closed"];
  const board = document.createElement("article");
  board.className = "card";
  board.innerHTML = `
    <div class="card-head">
      <h3>${t("pl-000151", "Tablica statusów SLA")}</h3>
      <p>${t("pl-000152", "Postęp zleceń w układzie kolumnowym")}</p>
    </div>
    <div class="card-body">
      <div class="kanban-board" id="clientKanban"></div>
    </div>
  `;
  contentArea.appendChild(board);

  const kanban = board.querySelector("#clientKanban");
  statuses.forEach((status) => {
    const col = document.createElement("section");
    col.className = "kanban-column";
    const inColumn = appState.incidents.filter((it) => it.status === status);
    col.innerHTML = `
      <div class="kanban-head">
        <h4>${statusLabel[status]}</h4>
        <span>${inColumn.length}</span>
      </div>
      <div class="kanban-cards">
        ${inColumn
          .map(
            (it) => `
          <article class="kanban-card">
            <p class="kanban-id">${it.id}</p>
            <h5>${it.asset}</h5>
            <p>${it.location}</p>
            <div class="chip-row">
              <span class="chip">${it.priority}</span>
              <span class="chip">${it.specialist}</span>
            </div>
            <p class="inline-info">SLA: ${it.sla}</p>
            <p class="inline-info">${t("pl-000101", "Wykonawca")}: ${it.vendor}</p>
            <p class="inline-info">Aktualizacja: ${it.lastUpdate}</p>
            <button class="btn ghost" data-action="advance" data-id="${it.id}">${t("pl-000073", "Przesuń etap")}</button>
          </article>
        `
          )
          .join("")}
      </div>
    `;
    kanban.appendChild(col);
  });

  contentArea.appendChild(
    createCard(
      t("pl-000153", "Komentarze klienta i aktualizacje serwisowe"),
      t("pl-000154", "Komunikacja operacyjna do bieżących zleceń"),
      `
        <ul class="mini-list">
          <li><strong>NordCold:</strong> ${t("pl-000155", "Prosimy o utrzymanie czasu dojazdu poniżej dziewięćdziesięciu minut.")}</li>
          <li><strong>Atlas Obsługa Obiektów:</strong> ${t("pl-000156", "Wymagane zdjęcia szafy sterowniczej przy każdym zgłoszeniu automatyki.")}</li>
          <li><strong>MediPack:</strong> ${t("pl-000157", "Potwierdzono automatyczną akceptację kosztów poniżej siedmiuset euro.")}</li>
        </ul>
      `
    )
  );

  bindAdvanceButtons();
}

function renderClientFinance() {
  const card = createCard(
    t("pl-000158", "Koszty, limity i reklamacje"),
    t("pl-000159", "Akceptacje kosztów dodatkowych i obsługa sporów"),
    `
      <div class="grid-2">
        <div class="alert success">${t("pl-000160", "Pozycje oczekują na akceptację kosztu dodatkowego.")}</div>
        <div class="alert warning">${t("pl-000161", "Reklamacja naruszenia SLA wymaga zamknięcia działań naprawczych.")}</div>
      </div>
    `
  );
  contentArea.appendChild(card);

  mountTable({
    title: t("pl-000162", "Koszty na zlecenie"),
    subtitle: t("pl-000163", "Widok skonsolidowany kosztów realizacji"),
    columns: [t("pl-000190", "Zlecenie"), t("pl-000066", "Klient"), t("pl-000070", "Koszt"), t("pl-000071", "Status")],
    rows: appState.incidents.map((it) => [it.id, it.client, formatCurrency(it.cost), createStatusPill(it.status)])
  });

  mountTable({
    title: t("pl-000164", "Reklamacje klienta"),
    subtitle: t("pl-000165", "Bieżący status i działania korygujące"),
    columns: [t("pl-000065", "Identyfikator"), t("pl-000190", "Zlecenie"), t("pl-000128", "Rodzaj"), t("pl-000071", "Status"), t("pl-000129", "Działania naprawcze")],
    rows: appState.complaints.map((c) => [c.id, c.workOrder, c.type, createStatusPill(c.status), `${c.capa}<br/><small>${t("pl-000181", "Właściciel")}: ${c.owner}</small>`])
  });
}

function bindAdvanceButtons() {
  document.querySelectorAll("[data-action='advance']").forEach((btn) => {
    btn.addEventListener("click", () => updateIncidentStatus(btn.dataset.id));
  });
}

init();