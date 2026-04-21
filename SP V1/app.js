const screenTitles = {
  operator: 'Operator — Control Tower',
  technician: 'Serwisant — Dashboard',
  client: 'Klient — Dashboard',
  search: 'Wyszukiwarka wykonawców',
  wizard: 'Kreator zgłoszenia',
  tracking: 'Monitorowanie realizacji'
};

const kpiData = {
  operator: [
    { label: 'Przychód MTD', value: '€1.42M' },
    { label: 'SLA globalne', value: '94.8%' },
    { label: 'Otwarte spory', value: '12' },
    { label: 'Ryzyko wysokie', value: '7.3%' }
  ],
  technician: [
    { label: 'Aktywne zlecenia', value: '9' },
    { label: 'First-time-fix', value: '89%' },
    { label: 'Ocena średnia', value: '4.8' },
    { label: 'Płatności oczekujące', value: '€12.9k' }
  ],
  client: [
    { label: 'Aktywne zgłoszenia', value: '14' },
    { label: 'Krytyczne incydenty', value: '2' },
    { label: 'Budżet YTD', value: '€420k' },
    { label: 'Terminowość', value: '92%' }
  ]
};

const providersData = [
  { id: 1, name: 'NordFix Industrial', spec: 'HVAC, Chłodnictwo', country: 'DE', mode: 'lokalny', rating: 4.9, response: '45 min', exp: '14 lat', certs: 'F-Gaz, LOTO, ISO 9001', rate: '€92/h', ftf: '93%', jobs: 640 },
  { id: 2, name: 'Automatech Pro', spec: 'PLC, Automatyka', country: 'PL', mode: 'mieszany', rating: 4.8, response: '60 min', exp: '11 lat', certs: 'Siemens, Rockwell, SEP', rate: '€84/h', ftf: '91%', jobs: 588 },
  { id: 3, name: 'Remote Diagnostics EU', spec: 'Diagnostyka zdalna', country: 'NL', mode: 'zdalny', rating: 4.7, response: '25 min', exp: '9 lat', certs: 'SCADA, OT Cyber', rate: '€78/h', ftf: '89%', jobs: 430 },
  { id: 4, name: 'ColdChain Masters', spec: 'HVAC, MedTech', country: 'FR', mode: 'mieszany', rating: 4.6, response: '70 min', exp: '12 lat', certs: 'F-Gaz, CleanRoom', rate: '€96/h', ftf: '90%', jobs: 510 },
  { id: 5, name: 'Baltic Field Service', spec: 'UPS, Energetyka', country: 'LT', mode: 'lokalny', rating: 4.8, response: '55 min', exp: '10 lat', certs: 'SEP, HSE, UPS OEM', rate: '€88/h', ftf: '92%', jobs: 472 },
  { id: 6, name: 'Iberia Tech Response', spec: 'HVAC, Facility', country: 'ES', mode: 'mieszany', rating: 4.5, response: '75 min', exp: '8 lat', certs: 'F-Gaz, BMS', rate: '€73/h', ftf: '87%', jobs: 398 },
  { id: 7, name: 'Danube Automation', spec: 'PLC, Robotyka', country: 'RO', mode: 'lokalny', rating: 4.7, response: '50 min', exp: '13 lat', certs: 'Fanuc, ABB, CE', rate: '€81/h', ftf: '90%', jobs: 551 },
  { id: 8, name: 'Nordic Compliance Service', spec: 'Audyt, Zgodność', country: 'SE', mode: 'zdalny', rating: 4.9, response: '40 min', exp: '15 lat', certs: 'ISO 27001, ISO 14001', rate: '€104/h', ftf: '95%', jobs: 370 },
  { id: 9, name: 'Adriatic Rapid Repair', spec: 'Mechatronika, Serwis', country: 'HR', mode: 'lokalny', rating: 4.4, response: '80 min', exp: '7 lat', certs: 'LOTO, BHP', rate: '€68/h', ftf: '85%', jobs: 321 },
  { id: 10, name: 'Swiss Precision Service', spec: 'LabTech, MedTech', country: 'CH', mode: 'mieszany', rating: 4.9, response: '35 min', exp: '16 lat', certs: 'GMP, CleanRoom', rate: '€128/h', ftf: '96%', jobs: 690 },
  { id: 11, name: 'UK Grid Support', spec: 'Energetyka, Generatory', country: 'UK', mode: 'lokalny', rating: 4.6, response: '65 min', exp: '12 lat', certs: 'HV Authorisation', rate: '€98/h', ftf: '89%', jobs: 505 },
  { id: 12, name: 'Benelux Smart Maint', spec: 'Predykcja, IoT', country: 'BE', mode: 'zdalny', rating: 4.8, response: '30 min', exp: '9 lat', certs: 'IIoT, OPC-UA', rate: '€90/h', ftf: '92%', jobs: 444 },
  { id: 13, name: 'Prague Line Experts', spec: 'Linie produkcyjne', country: 'CZ', mode: 'mieszany', rating: 4.7, response: '52 min', exp: '10 lat', certs: 'Siemens TIA, LOTO', rate: '€79/h', ftf: '90%', jobs: 479 },
  { id: 14, name: 'Alpine Emergency Crew', spec: 'Awarie krytyczne', country: 'AT', mode: 'lokalny', rating: 4.8, response: '28 min', exp: '11 lat', certs: 'BHP, High Voltage', rate: '€112/h', ftf: '94%', jobs: 533 },
  { id: 15, name: 'Balkan Multi-Service', spec: 'HVAC, Elektryka', country: 'RS', mode: 'mieszany', rating: 4.3, response: '85 min', exp: '6 lat', certs: 'SEP, F-Gaz', rate: '€62/h', ftf: '83%', jobs: 276 },
  { id: 16, name: 'Turkish Remote Experts', spec: 'SCADA, Zdalna diagnostyka', country: 'TR', mode: 'zdalny', rating: 4.6, response: '22 min', exp: '8 lat', certs: 'SCADA Security', rate: '€71/h', ftf: '88%', jobs: 362 }
];

const wizardSteps = [
  {
    label: 'Krok 1/4: Lokalizacja i urządzenie',
    fields: `
      <div class="wizard-field"><label>Kraj / miasto</label><input placeholder="np. Niemcy, Berlin" /></div>
      <div class="wizard-field"><label>Obiekt</label><input placeholder="np. Fabryka - Linia pakowania" /></div>
      <div class="wizard-field"><label>Urządzenie / model</label><input placeholder="np. Chiller XR-500" /></div>
    `
  },
  {
    label: 'Krok 2/4: Opis problemu i priorytet',
    fields: `
      <div class="wizard-field"><label>Objawy</label><textarea rows="4" placeholder="Opisz objawy awarii..."></textarea></div>
      <div class="wizard-field"><label>Priorytet</label><select><option>Krytyczny</option><option>Wysoki</option><option>Standard</option></select></div>
    `
  },
  {
    label: 'Krok 3/4: Warunki realizacji',
    fields: `
      <div class="wizard-field"><label>Tryb realizacji</label><select><option>Lokalny</option><option>Zdalny</option><option>Mieszany</option></select></div>
      <div class="wizard-field"><label>Dostępność na miejscu</label><input placeholder="np. 24/7" /></div>
      <div class="wizard-field"><label>Limit budżetowy</label><input placeholder="np. €8 000" /></div>
    `
  },
  {
    label: 'Krok 4/4: Kontakt i podsumowanie',
    fields: `
      <div class="wizard-field"><label>Osoba kontaktowa</label><input placeholder="Imię i nazwisko" /></div>
      <div class="wizard-field"><label>E-mail</label><input placeholder="kontakt@firma.com" /></div>
      <div class="wizard-field"><label>Telefon</label><input placeholder="+48..." /></div>
    `
  }
];

let currentWizardStep = 0;
let selectedProviders = [];

function renderKpis(targetId, data) {
  const target = document.getElementById(targetId);
  if (!target) return;
  target.innerHTML = data
    .map(
      (item) => `
      <article class="kpi">
        <p>${item.label}</p>
        <strong>${item.value}</strong>
      </article>
    `
    )
    .join('');
}

function setActiveScreen(screenId) {
  document.querySelectorAll('.screen').forEach((s) => s.classList.remove('active'));
  document.querySelectorAll('.menu-item').forEach((m) => m.classList.remove('active'));

  const screen = document.getElementById(screenId);
  const menuItem = document.querySelector(`.menu-item[data-screen="${screenId}"]`);
  if (screen) screen.classList.add('active');
  if (menuItem) menuItem.classList.add('active');

  const title = document.getElementById('screenTitle');
  if (title) title.textContent = screenTitles[screenId] || 'Service Partner';
}

function renderProviders(data) {
  const container = document.getElementById('providers');
  if (!container) return;

  if (!data.length) {
    container.innerHTML = `
      <div class="provider-card">
        <strong>Brak wyników</strong>
        <p>Spróbuj zmienić kryteria filtrowania.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = data
    .map(
      (p) => `
      <article class="provider-card">
        <strong>${p.name}</strong>
        <p>${p.spec} • ${p.country} • ${p.mode}</p>
        <p>Ocena: ${p.rating} • Czas reakcji: ${p.response} • First-time-fix: ${p.ftf}</p>
        <p>Doświadczenie: ${p.exp} • Certyfikaty: ${p.certs}</p>
        <p>Stawka: ${p.rate} • Realizacje: ${p.jobs}</p>
        <div class="inline-actions">
          <button class="btn ghost small" data-compare="${p.id}">Dodaj do porównania</button>
        </div>
      </article>
    `
    )
    .join('');

  container.querySelectorAll('[data-compare]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = Number(btn.getAttribute('data-compare'));
      const provider = providersData.find((x) => x.id === id);
      if (!provider) return;

      if (!selectedProviders.some((x) => x.id === id)) {
        selectedProviders.push(provider);
      }

      if (selectedProviders.length > 2) {
        selectedProviders = selectedProviders.slice(selectedProviders.length - 2);
      }
      renderComparison();
    });
  });
}

function renderComparison() {
  const box = document.getElementById('comparison');
  if (!box) return;

  if (selectedProviders.length < 2) {
    box.innerHTML = 'Wybierz 2 wykonawców do porównania.';
    return;
  }

  const [a, b] = selectedProviders;
  box.innerHTML = `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
      <div>
        <strong>${a.name}</strong>
        <p>Spec: ${a.spec}</p>
        <p>Kraj: ${a.country}</p>
        <p>Tryb: ${a.mode}</p>
        <p>Ocena: ${a.rating}</p>
        <p>Doświadczenie: ${a.exp}</p>
        <p>FTF: ${a.ftf}</p>
        <p>Stawka: ${a.rate}</p>
        <p>Certyfikaty: ${a.certs}</p>
        <p>Realizacje: ${a.jobs}</p>
      </div>
      <div>
        <strong>${b.name}</strong>
        <p>Spec: ${b.spec}</p>
        <p>Kraj: ${b.country}</p>
        <p>Tryb: ${b.mode}</p>
        <p>Ocena: ${b.rating}</p>
        <p>Doświadczenie: ${b.exp}</p>
        <p>FTF: ${b.ftf}</p>
        <p>Stawka: ${b.rate}</p>
        <p>Certyfikaty: ${b.certs}</p>
        <p>Realizacje: ${b.jobs}</p>
      </div>
    </div>
  `;
}

function applyProviderFilters() {
  const spec = (document.getElementById('fSpecialization')?.value || '').toLowerCase().trim();
  const country = (document.getElementById('fCountry')?.value || '').toLowerCase().trim();
  const mode = (document.getElementById('fMode')?.value || '').toLowerCase().trim();

  const filtered = providersData.filter((p) => {
    const okSpec = !spec || p.spec.toLowerCase().includes(spec);
    const okCountry = !country || p.country.toLowerCase().includes(country);
    const okMode = !mode || p.mode.toLowerCase() === mode;
    return okSpec && okCountry && okMode;
  });

  renderProviders(filtered);
}

function renderWizardStep() {
  const content = document.getElementById('wizardContent');
  const label = document.getElementById('wizardStepLabel');
  const progress = document.getElementById('wizardProgress');
  if (!content || !label || !progress) return;

  const step = wizardSteps[currentWizardStep];
  content.innerHTML = step.fields;
  label.textContent = step.label;
  const percent = ((currentWizardStep + 1) / wizardSteps.length) * 100;
  progress.style.width = `${percent}%`;
}

function setupWizard() {
  const prev = document.getElementById('prevStep');
  const next = document.getElementById('nextStep');
  const toast = document.getElementById('wizardToast');

  prev?.addEventListener('click', () => {
    currentWizardStep = Math.max(0, currentWizardStep - 1);
    renderWizardStep();
  });

  next?.addEventListener('click', () => {
    if (currentWizardStep < wizardSteps.length - 1) {
      currentWizardStep += 1;
      renderWizardStep();
    } else {
      toast?.classList.add('show');
      setTimeout(() => toast?.classList.remove('show'), 1800);
    }
  });
}

function setupMenu() {
  document.querySelectorAll('.menu-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      const screen = btn.getAttribute('data-screen');
      if (screen) setActiveScreen(screen);
    });
  });
}

function setupGlobalSearch() {
  const input = document.getElementById('globalSearch');
  input?.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    const q = (input.value || '').toLowerCase();
    if (q.includes('wykonaw')) {
      setActiveScreen('search');
    } else if (q.includes('zgłos')) {
      setActiveScreen('wizard');
    } else if (q.includes('monitor') || q.includes('eta')) {
      setActiveScreen('tracking');
    }
  });
}

function init() {
  renderKpis('operatorKpis', kpiData.operator);
  renderKpis('techKpis', kpiData.technician);
  renderKpis('clientKpis', kpiData.client);
  renderProviders(providersData);
  renderWizardStep();

  setupMenu();
  setupWizard();
  setupGlobalSearch();

  document.getElementById('runFilters')?.addEventListener('click', applyProviderFilters);
}

init();