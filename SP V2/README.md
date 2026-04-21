# Service Partner V2 — Mockup UI

To jest klikalny mockup aplikacji z 3 modułami:
- Operator,
- Serwisant / Wykonawca,
- Klient / Zamawiający.

## Co zawiera

- wspólny layout (sidebar, topbar, KPI, sekcje),
- wymagane funkcjonalności każdego modułu,
- tabele operacyjne dla każdego modułu,
- stany widoku: `Normal`, `Loading`, `Empty`, `Error`,
- wyszukiwarkę działającą na rekordach tabel.

## Pliki

- `index.html` — struktura aplikacji,
- `styles.css` — styl premium (dark enterprise),
- `app.js` — logika modułów, renderowanie tabel i stanów,
- `func_spec.md` — specyfikacja funkcjonalna.

## Uruchomienie

Najprościej otwórz plik `index.html` w przeglądarce.

Alternatywnie przez lokalny serwer:

```bash
python3 -m http.server 5500
```

Następnie otwórz:

`http://localhost:5500/SP%20V2/index.html`
