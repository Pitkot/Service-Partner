const modules = {
  operator: {
    title: "Operator",
    subtitle: "Control Tower: jakość, zgodność, zlecenia, finanse i spory.",
    kpis: [
      ["Nowe rejestracje", "28"],
      ["Spory aktywne", "6"],
      ["SLA terminowość", "93%"],
      ["Przychód MTD", "€184k"],
    ],
    functions: [
      "Weryfikacja wykonawców i dokumentów",
      "Nadzór nad realizacją zleceń i eskalacjami",
      "Obsługa reklamacji i sporów",
      "Kontrola zgodności europejskiej (RODO, podatki, certyfikaty)",
    ],
    tables: [
      {
        title: "Zlecenia wymagające interwencji",
        action: "Szybkie akcje operatora",
        columns: ["ID", "Klient", "Status", "Priorytet", "SLA", "Akcja"],
        rows: [
          ["WO-1042", "Nestor Pharma", "W toku", "Krytyczny", "2h", "Eskaluj"],
          ["WO-1036", "EuroCold", "Oczekuje", "Wysoki", "6h", "Przypisz serwisanta"],
          ["WO-1021", "Retail Grid", "Spór", "Wysoki", "-", "Mediacja"],
          ["WO-1018", "Metal Parts", "Po terminie", "Średni", "-12h", "Zastąp wykonawcę"],
        ],
      },
      {
        title: "Weryfikacja wykonawców",
        action: "Decyzje formalne",
        columns: ["Wykonawca", "Kompletność", "Ryzyko", "Certyfikaty", "Kraj", "Decyzja"],
        rows: [
          ["Nord Service", "94%", "Niskie", "Aktualne", "DE", "Zatwierdź"],
          ["FixMe Team", "78%", "Średnie", "1 wygasa", "PL", "Warunkowo"],
          ["HVAC Sprint", "61%", "Wysokie", "Braki", "FR", "Odrzuć"],
        ],
      },
    ],
  },
  serwisant: {
    title: "Serwisant / Wykonawca",
    subtitle: "Panel operacyjny: profil, oferty, realizacja i rozliczenia.",
    kpis: [
      ["Nowe oferty", "11"],
      ["Skuteczność first-time-fix", "88%"],
      ["Ocena średnia", "4.7/5"],
      ["Płatności oczekujące", "€12.4k"],
    ],
    functions: [
      "Rozbudowany profil kompetencyjny i dokumenty",
      "Przyjmowanie/odrzucanie zleceń + alternatywny termin",
      "Tworzenie wycen wariantowych",
      "Realizacja terenowa: check-in, checklisty, raport, podpis klienta",
    ],
    tables: [
      {
        title: "Inbox zleceń",
        action: "Reakcja na ofertę",
        columns: ["ID", "Zgłoszenie", "Dopasowanie", "Tryb", "Termin", "Decyzja"],
        rows: [
          ["IN-778", "Awaria agregatu", "96%", "Lokalny", "Dziś 16:00", "Akceptuj"],
          ["IN-774", "Diagnostyka PLC", "89%", "Zdalny", "Jutro 10:00", "Pytania"],
          ["IN-761", "Modernizacja BMS", "67%", "Mieszany", "22.04", "Odrzuć"],
        ],
      },
      {
        title: "Dokumenty i ważność",
        action: "Utrzymanie zgodności",
        columns: ["Dokument", "Typ", "Ważność", "Kraj", "Status", "Akcja"],
        rows: [
          ["SEP E+D", "Uprawnienie", "2026-09-18", "PL", "Aktualny", "Podgląd"],
          ["F-Gaz", "Certyfikat", "2026-05-04", "DE", "Wygasa", "Odnowić"],
          ["OC działalności", "Polisa", "2026-11-30", "EU", "Aktualny", "Pobierz"],
        ],
      },
    ],
  },
  klient: {
    title: "Klient / Zamawiający",
    subtitle: "Zakupy serwisowe: wyszukiwanie, wyceny, zamawianie i monitoring.",
    kpis: [
      ["Zgłoszenia otwarte", "19"],
      ["Budżet MTD", "€238k"],
      ["Śr. czas reakcji", "3h 12m"],
      ["Wykonawcy preferowani", "14"],
    ],
    functions: [
      "Wyszukiwarka wykonawców z filtrami branżowymi",
      "Shortlista i porównanie side-by-side",
      "Kreator zgłoszenia (wizard) + kwalifikacja",
      "Akceptacja wyceny i monitorowanie realizacji",
    ],
    tables: [
      {
        title: "Wyniki wyszukiwarki wykonawców",
        action: "Dobór najlepszego partnera",
        columns: ["Wykonawca", "Specjalizacja", "Dostępność", "Ocena", "Stawka", "Akcja"],
        rows: [
          ["TechServ Europa", "HVAC / Chłodnictwo", "2h", "4.9", "€78/h", "Dodaj do shortlisty"],
          ["InduFix Pro", "Automatyka / PLC", "6h", "4.6", "€82/h", "Porównaj"],
          ["Nord Field Ops", "Energetyka", "8h", "4.8", "€91/h", "Zapytaj o wycenę"],
        ],
      },
      {
        title: "Historia zleceń",
        action: "Analityka i ponowne zamówienie",
        columns: ["ID", "Lokalizacja", "Typ naprawy", "Koszt", "Ocena", "Akcja"],
        rows: [
          ["WO-983", "Berlin DC-2", "Naprawa awaryjna", "€1 420", "4.8", "Duplikuj"],
          ["WO-972", "Poznań HUB", "Przegląd cykliczny", "€620", "4.6", "Ponów"],
          ["WO-955", "Praga Line A", "Diagnostyka zdalna", "€340", "4.9", "Raport"],
        ],
      },
    ],
  },
};

const appState = {
  module: "operator",
  viewState: "normal",
  search: "",
};

const contentEl = document.getElementById("content");
const titleEl = document.getElementById("module-title");
const subtitleEl = document.getElementById("module-subtitle");
const errorBannerEl = document.getElementById("error-banner");
const searchEl = document.getElementById("global-search");

function render() {
  const moduleConfig = modules[appState.module];

  titleEl.textContent = moduleConfig.title;
  subtitleEl.textContent = moduleConfig.subtitle;

  if (appState.viewState === "loading") {
    errorBannerEl.classList.add("hidden");
    contentEl.innerHTML = `
      <div class="loading">
        <div class="skeleton" style="width: 40%"></div>
        <div class="skeleton" style="width: 85%"></div>
        <div class="skeleton" style="width: 78%"></div>
        <div class="skeleton" style="width: 92%"></div>
      </div>
    `;
    return;
  }

  if (appState.viewState === "error") {
    errorBannerEl.textContent = "Nie udało się załadować danych modułu. Kliknij 'Normal', aby wznowić.";
    errorBannerEl.classList.remove("hidden");
    contentEl.innerHTML = "";
    return;
  }

  errorBannerEl.classList.add("hidden");

  const filteredTables = moduleConfig.tables.map((table) => {
    if (!appState.search.trim()) return table;

    const q = appState.search.toLowerCase();
    const rows = table.rows.filter((row) => row.join(" ").toLowerCase().includes(q));
    return { ...table, rows };
  });

  if (appState.viewState === "empty" || filteredTables.every((t) => t.rows.length === 0)) {
    contentEl.innerHTML = `
      ${renderKpis(moduleConfig.kpis)}
      <div class="empty">
        <h3>Brak danych do wyświetlenia</h3>
        <p>Zmień stan widoku, wyczyść wyszukiwanie albo dodaj nowe rekordy.</p>
      </div>
    `;
    return;
  }

  contentEl.innerHTML = `
    ${renderKpis(moduleConfig.kpis)}
    ${renderFunctionalitySection(moduleConfig.functions)}
    ${filteredTables.map(renderTableSection).join("")}
  `;
}

function renderKpis(kpis) {
  return `
    <div class="cards">
      ${kpis
        .map(
          ([label, value]) => `
            <article class="card">
              <div class="card__label">${label}</div>
              <div class="card__value">${value}</div>
            </article>
          `,
        )
        .join("")}
    </div>
  `;
}

function renderFunctionalitySection(items) {
  return `
    <section class="section">
      <div class="section__head">
        <h2>Wymagane funkcjonalności modułu</h2>
        <span class="chip chip--info">${items.length} kluczowe obszary</span>
      </div>
      <div class="section__body" style="padding: 14px;">
        <ul style="margin: 0; padding-left: 18px; line-height: 1.8; color: var(--muted);">
          ${items.map((it) => `<li>${it}</li>`).join("")}
        </ul>
      </div>
    </section>
  `;
}

function badgeFor(value) {
  const v = String(value).toLowerCase();
  if (["krytyczny", "po terminie", "spór", "braki", "odrzuć", "wygasa"].some((x) => v.includes(x))) {
    return "chip chip--err";
  }
  if (["wysoki", "warunkowo", "oczekuje"].some((x) => v.includes(x))) {
    return "chip chip--warn";
  }
  if (["zatwierdź", "akceptuj", "aktualny", "w toku"].some((x) => v.includes(x))) {
    return "chip chip--ok";
  }
  return "chip chip--info";
}

function renderTableSection(table) {
  return `
    <section class="section">
      <div class="section__head">
        <h2>${table.title}</h2>
        <span class="chip chip--info">${table.action}</span>
      </div>
      <div class="section__body">
        <table>
          <thead>
            <tr>
              ${table.columns.map((column) => `<th>${column}</th>`).join("")}
            </tr>
          </thead>
          <tbody>
            ${table.rows
              .map(
                (row) => `
                  <tr>
                    ${row
                      .map((cell, idx) => {
                        const isStatusLike = idx > 1;
                        return `<td>${isStatusLike ? `<span class="${badgeFor(cell)}">${cell}</span>` : cell}</td>`;
                      })
                      .join("")}
                  </tr>
                `,
              )
              .join("")}
          </tbody>
        </table>
      </div>
    </section>
  `;
}

document.querySelectorAll(".nav__btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    appState.module = btn.dataset.module;
    document.querySelectorAll(".nav__btn").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    render();
  });
});

document.querySelectorAll(".state-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    appState.viewState = btn.dataset.state;
    document.querySelectorAll(".state-btn").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    render();
  });
});

searchEl.addEventListener("input", (e) => {
  appState.search = e.target.value;
  render();
});

render();