const MODULES = {
  operator: {
    label: 'Operator Serwisu',
    screens: [
      { id: 'O-01', title: 'O-01 Dashboard Operatora', render: renderOperatorDashboard },
      { id: 'O-02', title: 'O-02 Baza Serwisantów', render: renderOperatorBase },
      { id: 'O-03', title: 'O-03 Weryfikacja Serwisanta', render: renderOperatorVerification },
      { id: 'O-04', title: 'O-04 Kolejka Zleceń', render: renderOperatorQueue },
      { id: 'O-05', title: 'O-05 Szczegół Zlecenia', render: renderOperatorOrderDetail },
      { id: 'O-06', title: 'O-06 Eskalacje i Alerty SLA', render: renderOperatorEscalations }
    ]
  },
  technician: {
    label: 'Serwisant',
    screens: [
      { id: 'S-01', title: 'S-01 Dashboard Serwisanta', render: renderTechnicianDashboard },
      { id: 'S-02', title: 'S-02 Oferty Zleceń', render: renderTechnicianOffers },
      { id: 'S-03', title: 'S-03 Moje Zlecenia', render: renderTechnicianOrders },
      { id: 'S-04', title: 'S-04 Szczegół Zlecenia', render: renderTechnicianOrderDetail },
      { id: 'S-05', title: 'S-05 Raport Realizacji', render: renderTechnicianReport },
      { id: 'S-06', title: 'S-06 Dokumentacja', render: renderTechnicianDocs }
    ]
  },
  client: {
    label: 'Klient',
    screens: [
      { id: 'K-01', title: 'K-01 Dashboard Klienta', render: renderClientDashboard },
      { id: 'K-02', title: 'K-02 Nowe Zgłoszenie Serwisowe', render: renderClientNewRequest },
      { id: 'K-03', title: 'K-03 Kandydaci do Zlecenia', render: renderClientCandidates },
      { id: 'K-04', title: 'K-04 Szczegół Zlecenia', render: renderClientOrderDetail },
      { id: 'K-05', title: 'K-05 Odbiór i Akceptacja', render: renderClientAcceptance }
    ]
  }
};

const STATUS_MODEL = [
  ['Szkic', 'badge-draft', 'Edytuj / Opublikuj', 'Wymagane pola: typ, lokalizacja, opis, kontakt'],
  ['Otwarte', 'badge-open', 'Zbieraj zgłoszenia', 'Publikacja zapotrzebowania przez klienta'],
  ['Kandydaci', 'badge-bidding', 'Porównaj oferty', 'Napływ ofert serwisantów'],
  ['Wybrane', 'badge-selection', 'Wybierz serwisanta', 'Klient potwierdza wykonawcę'],
  ['Przypisane', 'badge-assigned', 'Aktywuj realizację', 'Operator potwierdza obsadę i SLA'],
  ['W realizacji', 'badge-progress', 'Raportuj postęp', 'Serwisant prowadzi prace'],
  ['Odbiór', 'badge-approval', 'Akceptuj / Zastrzeżenia', 'Raport końcowy i dowody gotowe'],
  ['Zamknięte', 'badge-completed', 'Rozliczenie', 'Akceptacja klienta i finalizacja'],
  ['Spór', 'badge-disputed', 'Uruchom eskalację', 'Status reklamacyjny'],
  ['Anulowane', 'badge-cancelled', 'Zakończ bez realizacji', 'Przerwanie procesu']
];

const appState = {
  moduleKey: 'operator',
  screenId: 'O-01',
  uiState: 'normal'
};

const el = {
  moduleSwitch: document.getElementById('moduleSwitch'),
  screenList: document.getElementById('screenList'),
  activeModuleLabel: document.getElementById('activeModuleLabel'),
  activeScreenTitle: document.getElementById('activeScreenTitle'),
  screenContent: document.getElementById('screenContent'),
  uiStateSelect: document.getElementById('uiStateSelect'),
  quickActionsBtn: document.getElementById('quickActionsBtn'),
  drawer: document.getElementById('drawer'),
  closeDrawerBtn: document.getElementById('closeDrawerBtn'),
  modal: document.getElementById('modal'),
  cancelModalBtn: document.getElementById('cancelModalBtn'),
  confirmModalBtn: document.getElementById('confirmModalBtn')
};

function init() {
  renderModuleSwitch();
  renderScreenList();
  renderActiveScreen();

  el.uiStateSelect.addEventListener('change', (e) => {
    appState.uiState = e.target.value;
    renderActiveScreen();
  });

  el.quickActionsBtn.addEventListener('click', () => el.drawer.classList.add('open'));
  el.closeDrawerBtn.addEventListener('click', () => el.drawer.classList.remove('open'));

  document.addEventListener('click', (event) => {
    const modalTrigger = event.target.closest('[data-modal]');
    if (modalTrigger) {
      el.modal.classList.add('open');
    }
    const flowTarget = event.target.closest('[data-jump]');
    if (flowTarget) {
      jumpTo(flowTarget.dataset.jump);
    }
  });

  el.cancelModalBtn.addEventListener('click', () => el.modal.classList.remove('open'));
  el.confirmModalBtn.addEventListener('click', () => {
    el.modal.classList.remove('open');
    el.drawer.classList.remove('open');
    appState.uiState = 'success';
    el.uiStateSelect.value = 'success';
    renderActiveScreen();
  });
}

function renderModuleSwitch() {
  el.moduleSwitch.innerHTML = Object.entries(MODULES)
    .map(
      ([key, m]) =>
        `<button class="module-btn ${appState.moduleKey === key ? 'active' : ''}" data-module="${key}">${m.label}</button>`
    )
    .join('');

  el.moduleSwitch.querySelectorAll('.module-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      appState.moduleKey = btn.dataset.module;
      appState.screenId = MODULES[appState.moduleKey].screens[0].id;
      appState.uiState = 'normal';
      el.uiStateSelect.value = 'normal';
      renderModuleSwitch();
      renderScreenList();
      renderActiveScreen();
    });
  });
}

function renderScreenList() {
  const screens = MODULES[appState.moduleKey].screens;
  el.screenList.innerHTML = screens
    .map(
      (s) =>
        `<li><button class="screen-btn ${appState.screenId === s.id ? 'active' : ''}" data-screen="${s.id}">${s.id} — ${s.title.replace(/^([A-Z]-\d+\s)/, '')}</button></li>`
    )
    .join('');

  el.screenList.querySelectorAll('.screen-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      appState.screenId = btn.dataset.screen;
      appState.uiState = 'normal';
      el.uiStateSelect.value = 'normal';
      renderScreenList();
      renderActiveScreen();
    });
  });
}

function renderActiveScreen() {
  const module = MODULES[appState.moduleKey];
  const screen = module.screens.find((s) => s.id === appState.screenId);
  el.activeModuleLabel.textContent = module.label;
  el.activeScreenTitle.textContent = screen.title;

  if (appState.uiState === 'loading') {
    el.screenContent.innerHTML = stateCard('Ładowanie danych…', 'System pobiera dane operacyjne i buduje widok.');
    return;
  }
  if (appState.uiState === 'empty') {
    el.screenContent.innerHTML = stateCard('Brak danych', 'Brak rekordów dla aktualnych filtrów. Zmień zakres lub dodaj nową pozycję.');
    return;
  }
  if (appState.uiState === 'error') {
    el.screenContent.innerHTML = stateCard('Błąd danych', 'Nie udało się pobrać widoku. Spróbuj ponownie za chwilę.');
    return;
  }

  el.screenContent.innerHTML = `${appState.uiState === 'partial' ? '<div class="state-banner state-partial">Uwaga: część danych jest tymczasowo niedostępna.</div>' : ''}${appState.uiState === 'success' ? '<div class="state-banner state-success">Sukces: operacja zakończona pomyślnie.</div>' : ''}${screen.render()}`;
}

function stateCard(title, text) {
  return `<section class="card state-card"><div><h3>${title}</h3><p>${text}</p><button class="btn btn-primary" onclick="location.reload()">Odśwież</button></div></section>`;
}

function statusModelBlock() {
  return `
    <section class="card">
      <h3>Model statusów zlecenia (badge + akcje + warunki)</h3>
      <div class="status-grid">
        ${STATUS_MODEL.map(
          ([name, cls, action, condition]) => `
            <article class="status-item">
              <p><span class="badge ${cls}">${name}</span></p>
              <p><strong>Dozwolona akcja:</strong> ${action}</p>
              <p class="footer-note">Warunek przejścia: ${condition}</p>
            </article>
          `
        ).join('')}
      </div>
    </section>
  `;
}

function renderOperatorDashboard() {
  return `
    <section class="screen-layout">
      <div class="kpi-grid">
        ${kpi('Otwarte zlecenia', '128')}
        ${kpi('Zagrożone SLA', '14')}
        ${kpi('Aktywni serwisanci', '76')}
        ${kpi('Śr. czas obsady', '3h 40m')}
      </div>
      <section class="card">
        <h3>Wymaga decyzji</h3>
        <div class="row">
          <button class="btn btn-primary" data-jump="O-04">Przejdź do kolejki zleceń</button>
          <button class="btn btn-secondary" data-jump="O-03">Zweryfikuj nowego serwisanta</button>
          <button class="btn btn-secondary" data-jump="O-06">Uruchom eskalację</button>
        </div>
        <p class="footer-note">Alert: Uwaga: ryzyko przekroczenia SLA w ciągu 2 godzin.</p>
      </section>
      <section class="card">
        <h3>Ostatnia aktywność</h3>
        ${timeline([
          '08:42 — Zlecenie #SP-1088 przypisane do serwisanta A. Ziółkowski',
          '09:16 — Nowa reklamacja #SP-1054 (status Spór)',
          '09:53 — Serwisant „Klim-Tech” przesłał brakujący certyfikat'
        ])}
      </section>
      ${statusModelBlock()}
    </section>
  `;
}

function renderOperatorBase() {
  return `
    <section class="screen-layout">
      <section class="card">
        <h3>Baza serwisantów</h3>
        <div class="filters">
          <input value="Specjalizacja: HVAC" aria-label="Filtr specjalizacji" />
          <input value="Region: Mazowieckie" aria-label="Filtr regionu" />
          <input value="Rating >= 4.5" aria-label="Filtr ratingu" />
        </div>
        <div class="row" style="margin-bottom:10px;">
          <button class="btn btn-primary">Dodaj serwisanta</button>
          <button class="btn btn-secondary" data-jump="O-03">Przejdź do weryfikacji</button>
          <button class="btn btn-secondary">Wyślij zaproszenie</button>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Imię/Nazwa</th><th>Specjalizacje</th><th>Region</th><th>Rating</th><th>Weryfikacja</th><th>Dostępność</th></tr></thead>
            <tbody>
              <tr><td>Klim-Tech</td><td>HVAC, Chłodnictwo</td><td>Warszawa</td><td>4.9</td><td><span class="badge badge-completed">Zweryfikowany</span></td><td>Dziś 14:00</td></tr>
              <tr><td>Elektro-Krak</td><td>Elektryka</td><td>Kraków</td><td>4.6</td><td><span class="badge badge-approval">W toku</span></td><td>Jutro</td></tr>
              <tr><td>Hydro Serwis</td><td>Hydraulika</td><td>Poznań</td><td>4.7</td><td><span class="badge badge-cancelled">Wstrzymany</span></td><td>Brak</td></tr>
            </tbody>
          </table>
        </div>
      </section>
    </section>
  `;
}

function renderOperatorVerification() {
  return `
    <section class="screen-layout">
      <section class="card">
        <h3>Checklista weryfikacji serwisanta</h3>
        <div class="form-grid">
          <div class="field"><label>NIP</label><input value="522-301-22-77" /><div class="error-text"></div></div>
          <div class="field"><label>Polisa OC</label><select><option>Zweryfikowana</option></select><div class="error-text"></div></div>
          <div class="field"><label>Certyfikaty</label><select><option>Zweryfikowane</option></select><div class="error-text"></div></div>
          <div class="field"><label>Zgodność prawna</label><select><option>Oczekuje</option><option>Zaakceptowana</option></select><div class="error-text">To pole jest wymagane.</div></div>
        </div>
        <p class="footer-note">Bez akceptacji zgodności prawnej status nie może przejść na „Aktywny”.</p>
        <div class="row">
          <button class="btn btn-primary" data-modal="confirmAction">Zatwierdź serwisanta</button>
          <button class="btn btn-secondary">Odrzuć i wyślij uzasadnienie</button>
          <button class="btn btn-secondary">Poproś o uzupełnienie</button>
        </div>
      </section>
    </section>
  `;
}

function renderOperatorQueue() {
  return `
    <section class="screen-layout">
      <section class="card">
        <h3>Kolejka zleceń — tabela / kanban</h3>
        <div class="filters">
          <input value="SLA: zagrożone" />
          <input value="Region: centralny" />
          <input value="Priorytet: wysoki" />
        </div>
        <div class="table-wrap" style="margin-bottom:10px;">
          <table>
            <thead><tr><th>ID</th><th>Klient</th><th>Termin</th><th>Priorytet</th><th>Status</th><th>Akcje</th></tr></thead>
            <tbody>
              <tr><td>#SP-1088</td><td>GreenMall</td><td>Dziś 16:00</td><td>Wysoki</td><td><span class="badge badge-selection">Wybrane</span></td><td><button class="btn btn-link" data-jump="O-05">Szczegół</button></td></tr>
              <tr><td>#SP-1102</td><td>LogiPark</td><td>Dziś 18:00</td><td>Krytyczny</td><td><span class="badge badge-open">Otwarte</span></td><td><button class="btn btn-link">Przypisz</button></td></tr>
            </tbody>
          </table>
        </div>
        <div class="kanban">
          ${kanbanCol('Otwarte', ['#SP-1102'])}
          ${kanbanCol('Kandydaci', ['#SP-1101'])}
          ${kanbanCol('W realizacji', ['#SP-1086'])}
          ${kanbanCol('Odbiór', ['#SP-1080'])}
        </div>
      </section>
    </section>
  `;
}

function renderOperatorOrderDetail() {
  return `
    <section class="screen-layout">
      <section class="layout-3">
        <article class="card">
          <h3>Dane zlecenia #SP-1088</h3>
          <p><strong>Zakres:</strong> Diagnostyka i naprawa agregatu.</p>
          <p><strong>Lokalizacja:</strong> Warszawa, ul. Modlińska 280.</p>
          <p><strong>SLA:</strong> 8h</p>
          <p><strong>Budżet:</strong> 4 500 PLN</p>
          <p><span class="badge badge-progress">W realizacji</span></p>
        </article>
        <article class="card">
          <h3>Timeline i komunikacja</h3>
          ${timeline(['07:50 — Publikacja zlecenia', '08:22 — Klient wybrał serwisanta', '09:00 — Operator przypisał wykonawcę'])}
          <div class="chat-box">
            <div class="msg">Klient: Proszę o potwierdzenie ETA.</div>
            <div class="msg me">Serwisant: ETA 12:30, potwierdzone.</div>
          </div>
        </article>
        <article class="card">
          <h3>Panel decyzyjny operatora</h3>
          <p>Kandydat rekomendowany: <strong>Klim-Tech</strong> (4.9)</p>
          <p>Ryzyka: brak części zamiennej, okno czasowe klienta.</p>
          <div class="row">
            <button class="btn btn-primary">Przypisz / zmień wykonawcę</button>
            <button class="btn btn-secondary">Wstrzymaj</button>
            <button class="btn btn-secondary" data-jump="O-06">Eskaluj</button>
            <button class="btn btn-secondary">Zamknij operacyjnie</button>
          </div>
        </article>
      </section>
    </section>
  `;
}

function renderOperatorEscalations() {
  return `
    <section class="screen-layout">
      <section class="card">
        <h3>Eskalacje i alerty SLA</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Typ</th><th>Krytyczność</th><th>Czas do naruszenia</th><th>Właściciel</th><th>Akcja</th></tr></thead>
            <tbody>
              <tr><td>SLA zagrożone</td><td><span class="badge badge-progress">Amber</span></td><td>2h</td><td>Anna R.</td><td>Szablon A</td></tr>
              <tr><td>SLA naruszone</td><td><span class="badge badge-cancelled">Red</span></td><td>00:00</td><td>Piotr M.</td><td>Szablon C</td></tr>
              <tr><td>Decyzja klienta</td><td><span class="badge badge-disputed">Purple</span></td><td>5h</td><td>Katarzyna P.</td><td>Kontakt 1:1</td></tr>
            </tbody>
          </table>
        </div>
        <p class="footer-note">Dziennik decyzji: wszystkie kroki eskalacji są audytowalne.</p>
      </section>
    </section>
  `;
}

function renderTechnicianDashboard() {
  return `
    <section class="screen-layout">
      <div class="kpi-grid">
        ${kpi('Nowe oferty', '6')}
        ${kpi('Aktywne zlecenia', '4')}
        ${kpi('Zlecenia dziś', '2')}
        ${kpi('Płatności oczekujące', '3')}
      </div>
      <section class="card">
        <h3>Do natychmiastowej reakcji</h3>
        <div class="row">
          <button class="btn btn-primary" data-jump="S-02">Otwórz nowe oferty</button>
          <button class="btn btn-secondary" data-jump="S-05">Dodaj raport postępu</button>
          <button class="btn btn-secondary" data-jump="S-03">Przejdź do moich zleceń</button>
        </div>
      </section>
      <section class="card">
        <h3>Kalendarz tras/prac</h3>
        <p>08:00–10:00 Diagnostyka #SP-1088 • 12:00–14:00 Serwis #SP-1089</p>
      </section>
      ${flowHint('Flow F2: S-01 → S-02 → S-03 → S-04 → S-05/S-06 → S-03')}
    </section>
  `;
}

function renderTechnicianOffers() {
  return `
    <section class="screen-layout">
      <section class="card">
        <h3>Oferty zleceń</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Zakres</th><th>Lokalizacja</th><th>Okno</th><th>Budżet</th><th>Trudność</th><th>Akcje</th></tr></thead>
            <tbody>
              <tr><td>Naprawa HVAC</td><td>Warszawa</td><td>Dziś 12:00-16:00</td><td>4 200 PLN</td><td>Średnia</td><td><button class="btn btn-link" data-jump="S-03">Akceptuj</button> / <button class="btn btn-link">Odrzuć</button></td></tr>
              <tr><td>Serwis zasilania</td><td>Łódź</td><td>Jutro</td><td>3 800 PLN</td><td>Wysoka</td><td><button class="btn btn-link">Negocjuj</button></td></tr>
            </tbody>
          </table>
        </div>
      </section>
    </section>
  `;
}

function renderTechnicianOrders() {
  return `
    <section class="screen-layout">
      <section class="card">
        <h3>Moje zlecenia</h3>
        <div class="filters">
          <input value="Widok: Aktywne" />
          <input value="Typ awarii: HVAC" />
          <input value="Status płatności: Oczekujące" />
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>ID</th><th>Klient</th><th>Data</th><th>Status</th><th>Akcja</th></tr></thead>
            <tbody>
              <tr><td>#SP-1088</td><td>GreenMall</td><td>Dziś</td><td><span class="badge badge-progress">W realizacji</span></td><td><button class="btn btn-link" data-jump="S-04">Szczegół</button></td></tr>
              <tr><td>#SP-1079</td><td>NovaHub</td><td>Wczoraj</td><td><span class="badge badge-approval">Odbiór</span></td><td><button class="btn btn-link">Podgląd</button></td></tr>
            </tbody>
          </table>
        </div>
      </section>
    </section>
  `;
}

function renderTechnicianOrderDetail() {
  return `
    <section class="screen-layout">
      <section class="layout-3">
        <article class="card">
          <h3>Brief + checklista</h3>
          <p>1) Diagnostyka, 2) Wymiana modułu, 3) Testy końcowe</p>
          <p><strong>Harmonogram:</strong> ETA 12:30</p>
          <div class="row">
            <button class="btn btn-primary">Rozpocznij realizację</button>
            <button class="btn btn-secondary" data-jump="S-05">Dodaj postęp</button>
            <button class="btn btn-secondary">Zgłoś ryzyko/opóźnienie</button>
            <button class="btn btn-secondary" data-jump="S-03">Oznacz jako gotowe do odbioru</button>
          </div>
        </article>
        <article class="card">
          <h3>Czat</h3>
          <div class="chat-box">
            <div class="msg">Operator: potwierdź dostęp do części.</div>
            <div class="msg me">Ja: część na miejscu, montaż 13:00.</div>
            <div class="msg">Klient: proszę o zdjęcia po wymianie.</div>
          </div>
        </article>
        <article class="card">
          <h3>Materiały i koszty</h3>
          <p>Moduł sterujący: 980 PLN</p>
          <p>Roboczogodziny: 3.5h</p>
          <p>Razem: 1 640 PLN</p>
        </article>
      </section>
    </section>
  `;
}

function renderTechnicianReport() {
  return `
    <section class="screen-layout">
      <section class="card">
        <h3>Raport realizacji</h3>
        <div class="form-grid">
          <div class="field"><label>Czynności wykonane</label><textarea>Diagnostyka + wymiana modułu + testy.</textarea><div class="error-text"></div></div>
          <div class="field"><label>Czas pracy</label><input value="Start 09:00 / Stop 12:30 / 3.5h" /><div class="error-text"></div></div>
          <div class="field"><label>Materiały i części</label><textarea>Moduł sterujący, przewód zasilający.</textarea><div class="error-text"></div></div>
          <div class="field"><label>Rekomendacje po-serwisowe</label><textarea>Przegląd za 6 miesięcy.</textarea><div class="error-text"></div></div>
        </div>
        <p class="error-text">Dodaj minimum jedno zdjęcie dokumentacyjne.</p>
        <div class="row">
          <button class="btn btn-primary" data-jump="S-06">Przejdź do dokumentacji</button>
          <button class="btn btn-secondary">Zapisz szkic</button>
        </div>
      </section>
    </section>
  `;
}

function renderTechnicianDocs() {
  return `
    <section class="screen-layout">
      <section class="card">
        <h3>Dokumentacja</h3>
        <div class="upload-drop">Drag & Drop: zdjęcia przed/po, protokoły PDF, podpisy</div>
        <div class="table-wrap" style="margin-top:12px;">
          <table>
            <thead><tr><th>Plik</th><th>Kategoria</th><th>Etap</th><th>Wersja</th><th>Historia</th></tr></thead>
            <tbody>
              <tr><td>przed_01.jpg</td><td>Przed</td><td>Diagnoza</td><td>v1</td><td>18.04 10:12</td></tr>
              <tr><td>protokol.pdf</td><td>Protokół</td><td>Zakończenie</td><td>v2</td><td>18.04 12:41</td></tr>
            </tbody>
          </table>
        </div>
      </section>
    </section>
  `;
}

function renderClientDashboard() {
  return `
    <section class="screen-layout">
      <div class="kpi-grid">
        ${kpi('Aktywne zlecenia', '9')}
        ${kpi('Oczekujące decyzji', '3')}
        ${kpi('Zakończone', '26')}
        ${kpi('Reklamacje', '1')}
      </div>
      <section class="card">
        <h3>Wymaga Twojej akcji</h3>
        <div class="row">
          <button class="btn btn-primary" data-jump="K-02">Utwórz zgłoszenie</button>
          <button class="btn btn-secondary" data-jump="K-03">Wybierz serwisanta</button>
          <button class="btn btn-secondary" data-jump="K-05">Akceptacja odbioru</button>
        </div>
      </section>
      ${flowHint('Flow F1: K-01 → K-02 → K-03 → K-04 | Flow F4: K-04 → K-05 → Completed')}
    </section>
  `;
}

function renderClientNewRequest() {
  return `
    <section class="screen-layout">
      <section class="card">
        <h3>Nowe zgłoszenie serwisowe (wieloetapowe)</h3>
        <div class="form-grid">
          <div class="field"><label>1. Typ problemu</label><select><option>Awaria HVAC</option></select><div class="error-text"></div></div>
          <div class="field"><label>Priorytet</label><select><option>Krytyczny</option><option>Wysoki</option></select><div class="error-text"></div></div>
          <div class="field"><label>2. Lokalizacja</label><input value="Warszawa, ul. Modlińska 280" /><div class="error-text"></div></div>
          <div class="field"><label>Kontakt alarmowy</label><input value="" placeholder="+48..." /><div class="error-text">Wprowadź poprawny numer telefonu.</div></div>
          <div class="field"><label>3. Opis usterki</label><textarea>Spadek wydajności układu chłodzenia od 2h.</textarea><div class="error-text"></div></div>
          <div class="field"><label>4. Termin i budżet orientacyjny</label><input value="Dziś do 18:00 / 4 500 PLN" /><div class="error-text"></div></div>
        </div>
        <p class="footer-note">Walidacje inline: „To pole jest wymagane.”</p>
        <div class="row">
          <button class="btn btn-primary" data-jump="K-03">Opublikuj zgłoszenie</button>
          <button class="btn btn-secondary">Zapisz szkic</button>
        </div>
      </section>
    </section>
  `;
}

function renderClientCandidates() {
  return `
    <section class="screen-layout">
      <section class="card">
        <h3>Kandydaci do zlecenia — widok porównawczy</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Serwisant</th><th>Cena</th><th>ETA</th><th>Rating</th><th>Podobne realizacje</th><th>Gwarancja</th><th>Akcja</th></tr></thead>
            <tbody>
              <tr><td>Klim-Tech</td><td>4 200 PLN</td><td>2h</td><td>4.9</td><td>122</td><td>12 mies.</td><td><button class="btn btn-link" data-jump="K-04">Wybierz</button></td></tr>
              <tr><td>CoolFix</td><td>4 050 PLN</td><td>4h</td><td>4.7</td><td>87</td><td>9 mies.</td><td><button class="btn btn-link">Doprecyzuj</button></td></tr>
            </tbody>
          </table>
        </div>
        <p class="footer-note">Rekomendacja operatora: Klim-Tech (najlepszy balans ETA/rating).</p>
      </section>
    </section>
  `;
}

function renderClientOrderDetail() {
  return `
    <section class="screen-layout">
      <section class="layout-3">
        <article class="card">
          <h3>Nagłówek statusu</h3>
          <p><span class="badge badge-progress">W realizacji</span></p>
          <p><strong>ETA:</strong> 12:30 • <strong>Opiekun:</strong> Anna R.</p>
          <p><strong>Koszty:</strong> est. 4 500 PLN / final 4 280 PLN</p>
          <div class="row">
            <button class="btn btn-secondary">Zatwierdź dodatkowe koszty</button>
            <button class="btn btn-secondary">Zadaj pytanie</button>
            <button class="btn btn-secondary" data-jump="O-06">Uruchom reklamację</button>
          </div>
        </article>
        <article class="card">
          <h3>Timeline i postęp</h3>
          ${timeline(['08:00 — Zlecenie opublikowane', '08:22 — Wybrano serwisanta', '09:10 — Rozpoczęto prace', '11:45 — Raport częściowy'])}
        </article>
        <article class="card">
          <h3>Czat i pliki</h3>
          <div class="chat-box">
            <div class="msg">Klient: Proszę o potwierdzenie gotowości.</div>
            <div class="msg me">Serwisant: Prace finalne, raport za 20 min.</div>
          </div>
        </article>
      </section>
      <section class="card">
        <button class="btn btn-primary" data-jump="K-05">Przejdź do odbioru i akceptacji</button>
      </section>
    </section>
  `;
}

function renderClientAcceptance() {
  return `
    <section class="screen-layout">
      <section class="card">
        <h3>Odbiór i akceptacja</h3>
        <p>Podsumowanie prac i materiałów + dowody wykonania (przed/po, protokół).</p>
        <div class="table-wrap" style="margin-bottom:10px;">
          <table>
            <thead><tr><th>Element</th><th>Opis</th></tr></thead>
            <tbody>
              <tr><td>Wykonane czynności</td><td>Diagnostyka, wymiana modułu, testy końcowe.</td></tr>
              <tr><td>Materiały</td><td>Moduł sterujący, przewód.</td></tr>
              <tr><td>Dowody</td><td>6 zdjęć + protokół PDF.</td></tr>
            </tbody>
          </table>
        </div>
        <div class="form-grid">
          <div class="field"><label>Ocena jakości (1–5)</label><select><option>5</option><option>4</option></select><div class="error-text"></div></div>
          <div class="field"><label>Komentarz</label><textarea>Usługa wykonana profesjonalnie i terminowo.</textarea><div class="error-text"></div></div>
        </div>
        <div class="row">
          <button class="btn btn-primary" data-modal="confirmAction">Akceptuję i zamykam</button>
          <button class="btn btn-secondary" data-jump="O-06">Zgłaszam zastrzeżenia</button>
        </div>
        <p class="footer-note">Po akceptacji: status Completed + historia/faktury.</p>
      </section>
    </section>
  `;
}

function jumpTo(target) {
  const normalized = target.toUpperCase();
  const map = {
    O: 'operator',
    S: 'technician',
    K: 'client'
  };
  const moduleKey = map[normalized[0]];
  if (!moduleKey) return;

  appState.moduleKey = moduleKey;
  appState.screenId = normalized;
  appState.uiState = 'normal';
  el.uiStateSelect.value = 'normal';
  renderModuleSwitch();
  renderScreenList();
  renderActiveScreen();
}

function kpi(label, value) {
  return `<article class="kpi"><span>${label}</span><strong>${value}</strong></article>`;
}

function timeline(items) {
  return `<ul class="timeline">${items.map((it) => `<li>${it}</li>`).join('')}</ul>`;
}

function kanbanCol(title, items) {
  return `<section class="kanban-column"><strong>${title}</strong>${items
    .map((item) => `<article class="kanban-item">${item}</article>`)
    .join('')}</section>`;
}

function flowHint(text) {
  return `<section class="card"><h3>Flow demo</h3><p>${text}</p></section>`;
}

init();