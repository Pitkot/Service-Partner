# Service Partner V3 — Specyfikacja funkcjonalna pod mockupy (3 moduły)

## 1. Cel dokumentu

Ten dokument definiuje **kompletną specyfikację funkcjonalną pod przygotowanie mockupów UI/UX** platformy transakcyjnej Service Partner V3.

Platforma łączy 3 strony procesu serwisowego:
- **Moduł A: Operator Serwisu** — pozyskuje i weryfikuje serwisantów, koordynuje realizację, przypisuje zasoby.
- **Moduł B: Serwisant** — przyjmuje propozycje zleceń, realizuje zadania i raportuje wykonanie.
- **Moduł C: Klient** — zgłasza zapotrzebowanie, wybiera wykonawcę, monitoruje realizację i akceptuje wynik.

Dokument ma służyć bezpośrednio do tworzenia:
- mockupów statycznych,
- makiety klikalnej (MVP demo),
- backlogu implementacyjnego front-end.

---

## 2. Założenia projektowe pod mockup

## 2.1 Typ aplikacji
- Aplikacja webowa (desktop-first, gotowa do responsywnej adaptacji).
- Każdy typ użytkownika ma osobny moduł i dedykowany dashboard.

## 2.2 Koncepcja nawigacji
- Nawigacja boczna (sidebar) + górny pasek kontekstowy.
- Stałe sekcje: Dashboard, Zlecenia, Komunikacja, Dokumenty, Rozliczenia, Ustawienia.
- Widok szczegółu zlecenia jako centralny ekran operacyjny.

## 2.3 Filozofia UX
- Każde zlecenie przechodzi przez spójny cykl statusów.
- Najważniejsze decyzje realizowane przez CTA (call-to-action) widoczne „above the fold”.
- Priorytet na czytelność statusu, terminów, odpowiedzialności i ryzyk.

## 2.4 Konwencje UI
- Statusy oznaczone kolorem i etykietą (badge).
- Karty i tabele z filtrowaniem i sortowaniem.
- Timeline zdarzeń jako źródło audytu.
- Panele boczne (drawer) do szybkiej akcji bez opuszczania kontekstu.

---

## 3. Role, cele i uprawnienia

## 3.1 Operator Serwisu
**Cele:**
- Utrzymać bazę zweryfikowanych serwisantów.
- Zapewnić obsadę zleceń zgodnie z SLA.
- Monitorować terminowość i jakość realizacji.

**Kluczowe uprawnienia:**
- Weryfikacja i aktywacja profilu serwisanta.
- Tworzenie i publikacja propozycji zleceń.
- Przypisanie serwisanta do zlecenia (ręcznie lub rekomendacją systemu).
- Eskalacja opóźnień, zamiana wykonawcy, zamknięcie operacyjne.

## 3.2 Serwisant
**Cele:**
- Szybko ocenić opłacalność i wykonalność zlecenia.
- Sprawnie realizować zadania terenowe.
- Dokumentować postęp i dowody wykonania.

**Kluczowe uprawnienia:**
- Akceptacja/odrzucenie propozycji zlecenia.
- Zarządzanie harmonogramem realizacji.
- Dodawanie raportów, zdjęć, protokołów i kosztów dodatkowych.
- Oznaczanie gotowości do odbioru.

## 3.3 Klient
**Cele:**
- Zgłosić potrzebę serwisową bez tarcia.
- Wybrać najlepszego serwisanta spośród zgłoszeń.
- Kontrolować przebieg i jakość wykonania.

**Kluczowe uprawnienia:**
- Tworzenie i edycja zgłoszenia.
- Przegląd kandydatów i wybór serwisanta.
- Komunikacja i monitorowanie timeline realizacji.
- Akceptacja, reklamacja, ocena usługi.

---

## 4. Globalny cykl życia zlecenia (status model)

1. **Draft** — szkic zgłoszenia (klient).
2. **Open / Oczekuje na zgłoszenia** — publikacja zapotrzebowania.
3. **Bidding / Kandydaci zgłaszają udział** — napływ ofert serwisantów.
4. **Selection / Wybór wykonawcy** — klient wybiera serwisanta.
5. **Assigned / Przypisane** — operator potwierdza i aktywuje realizację.
6. **In Progress / W realizacji** — serwisant realizuje prace.
7. **Waiting Client Approval / Oczekuje na odbiór** — raport końcowy gotowy.
8. **Completed / Zamknięte** — zaakceptowane i rozliczone.
9. **Disputed / Reklamacja-spór** — uruchomiona ścieżka wyjaśniająca.
10. **Cancelled / Anulowane** — zakończone bez realizacji.

> W mockupach każdy status musi mieć: badge, opis, dozwolone akcje i warunki przejścia.

---

## 5. Architektura informacji (IA) — mapa ekranów

## 5.1 Moduł Operatora
1. Dashboard Operatora
2. Baza Serwisantów
3. Weryfikacja Serwisanta (szczegół profilu)
4. Kolejka Zleceń (board/tabela)
5. Szczegół Zlecenia (widok operacyjny)
6. Przypisanie i Obsadzenie Zlecenia
7. Eskalacje i Alerty SLA
8. Rozliczenia i Prowizje
9. Raporty i KPI

## 5.2 Moduł Serwisanta
1. Dashboard Serwisanta
2. Oferty Zleceń (inbox propozycji)
3. Moje Zlecenia (aktywne/zakończone)
4. Szczegół Zlecenia
5. Raport Realizacji (formularz)
6. Dokumentacja (upload dowodów)
7. Rozliczenie Zlecenia
8. Profil i Kompetencje

## 5.3 Moduł Klienta
1. Dashboard Klienta
2. Nowe Zgłoszenie Serwisowe
3. Lista Zgłoszeń/Zleceń
4. Kandydaci do Zlecenia (porównanie)
5. Szczegół Zlecenia
6. Odbiór i Akceptacja
7. Reklamacja / Spór
8. Historia i Faktury

---

## 6. Specyfikacja ekranów — Moduł Operatora

## O-01 Dashboard Operatora
**Cel:** szybki podgląd sytuacji operacyjnej.

**Sekcje UI:**
- KPI (otwarte zlecenia, zlecenia zagrożone SLA, aktywni serwisanci, średni czas obsady).
- Widget „Wymaga decyzji” (brak obsady, opóźnienia, spory).
- Mini kalendarz obciążeń zespołu.
- Ostatnia aktywność (feed).

**CTA:**
- „Przejdź do kolejki zleceń”
- „Zweryfikuj nowego serwisanta”
- „Uruchom eskalację”

**Stany:**
- Empty: brak aktywnych zleceń.
- Alert: przekroczony próg SLA.

## O-02 Baza Serwisantów
**Cel:** wyszukiwanie i zarządzanie wykonawcami.

**Komponenty:**
- Tabela: Imię/Nazwa, specjalizacje, region, rating, status weryfikacji, dostępność.
- Filtry: specjalizacja, promień km, certyfikaty, rating, status.
- Akcje masowe: przypisz tag, wyślij zaproszenie, dezaktywuj.

**CTA:**
- „Dodaj serwisanta”
- „Przejdź do weryfikacji”

## O-03 Weryfikacja Serwisanta
**Cel:** przejście przez checklistę onboardingową.

**Sekcje:**
- Dane firmy/osoby.
- Dokumenty formalne (NIP, polisa OC, certyfikaty, uprawnienia).
- Historia realizacji i referencje.
- Wynik scoringu ryzyka.

**Reguły:**
- Wszystkie dokumenty obowiązkowe muszą mieć status „zweryfikowane”.
- Bez akceptacji zgodności prawnej status nie może przejść na „Aktywny”.

**CTA:**
- „Zatwierdź serwisanta”
- „Odrzuć i wyślij uzasadnienie”
- „Poproś o uzupełnienie”

## O-04 Kolejka Zleceń
**Cel:** operacyjne zarządzanie portfelem zleceń.

**Widok:**
- Przełącznik: tabela / Kanban (kolumny wg statusu).
- Filtry: SLA, klient, region, priorytet, brak obsady.
- Sortowanie po terminie i priorytecie.

**Akcje szybkie:**
- Przypisz serwisanta.
- Zmień priorytet.
- Otwórz eskalację.

## O-05 Szczegół Zlecenia (Operator)
**Układ 3-kolumnowy:**
1. Dane zlecenia (zakres, lokalizacja, SLA, budżet).
2. Timeline i komunikacja.
3. Panel decyzyjny operatora.

**Panel decyzyjny:**
- Lista kandydatów + rekomendacja algorytmu.
- Ryzyka (brak części, opóźnienie, niska jakość).
- Akcje: przypisz/zmień wykonawcę, wstrzymaj, eskaluj, zamknij.

## O-06 Eskalacje i Alerty SLA
**Cel:** obsługa wyjątków.

**Komponenty:**
- Lista alertów: typ, krytyczność, czas do naruszenia, właściciel.
- Szablony akcji naprawczych.
- Dziennik decyzji.

---

## 7. Specyfikacja ekranów — Moduł Serwisanta

## S-01 Dashboard Serwisanta
**Cel:** priorytety dnia i nowe propozycje.

**Sekcje:**
- Kafelki: nowe oferty, aktywne zlecenia, zlecenia dziś, płatności oczekujące.
- Lista „Do natychmiastowej reakcji”.
- Kalendarz tras/prac.

**CTA:**
- „Otwórz nowe oferty”
- „Dodaj raport postępu”

## S-02 Oferty Zleceń
**Cel:** podjęcie decyzji o przyjęciu.

**Karta oferty zawiera:**
- Zakres prac, lokalizację, okno czasowe, budżet, wymagane kompetencje.
- Szacowany czas i poziom trudności.

**Akcje:**
- „Akceptuj”
- „Odrzuć” (z powodem)
- „Negocjuj termin/cenę” (opcjonalny etap)

## S-03 Moje Zlecenia
**Widoki:**
- Aktywne
- Oczekujące na odbiór
- Zakończone

**Filtry:** data, klient, typ awarii, status płatności.

## S-04 Szczegół Zlecenia (Serwisant)
**Sekcje:**
- Brief zlecenia i checklista czynności.
- Kontakt i czat z klientem/operatorem.
- Harmonogram i ETA.
- Zakładka „Materiały i koszty”.

**CTA:**
- „Rozpocznij realizację”
- „Dodaj postęp”
- „Zgłoś ryzyko/opóźnienie”
- „Oznacz jako gotowe do odbioru”

## S-05 Raport Realizacji
**Formularz:**
- Czynności wykonane (lista + opis).
- Czas pracy (start/stop, suma roboczogodzin).
- Zużyte materiały i części.
- Rekomendacje po-serwisowe.

**Walidacje:**
- Min. 1 czynność + min. 1 dowód (zdjęcie/protokół).
- Bez raportu końcowego brak możliwości zamknięcia etapu.

## S-06 Dokumentacja
**Funkcje:**
- Upload zdjęć „przed/po”, protokołów PDF, podpisów.
- Oznaczanie plików kategorią i etapem.
- Podgląd wersji i historii zmian.

---

## 8. Specyfikacja ekranów — Moduł Klienta

## K-01 Dashboard Klienta
**Cel:** pełna kontrola nad zgłoszeniami i realizacją.

**Sekcje:**
- KPI: aktywne zlecenia, oczekujące decyzji, zakończone, reklamacje.
- „Wymaga Twojej akcji” (wybór serwisanta, akceptacja odbioru).
- Ostatnie komunikaty od operatora/serwisanta.

## K-02 Nowe Zgłoszenie Serwisowe
**Formularz wieloetapowy:**
1. Typ problemu i priorytet.
2. Lokalizacja i dostępność obiektu.
3. Opis usterki + zdjęcia.
4. Oczekiwany termin i budżet orientacyjny.
5. Potwierdzenie i publikacja.

**Walidacje:**
- Pola obowiązkowe: typ, lokalizacja, opis, kontakt.
- Dla priorytetu „Krytyczny” wymagany numer telefonu alarmowego.

## K-03 Kandydaci do Zlecenia
**Cel:** porównanie zgłoszonych serwisantów.

**Widok porównawczy:**
- Tabela kart: cena, ETA, rating, liczba podobnych realizacji, gwarancja.
- Podgląd opinii i certyfikatów.
- Rekomendacja operatora.

**CTA:**
- „Wybierz serwisanta”
- „Poproś o doprecyzowanie oferty”

## K-04 Szczegół Zlecenia (Klient)
**Sekcje:**
- Nagłówek statusu + ETA + opiekun.
- Timeline zdarzeń i postęp procentowy.
- Czat i pliki.
- Koszty: estymacja vs koszt finalny.

**CTA:**
- „Zatwierdź dodatkowe koszty”
- „Zadaj pytanie”
- „Uruchom reklamację”

## K-05 Odbiór i Akceptacja
**Ekran końcowy:**
- Podsumowanie prac i materiałów.
- Dowody wykonania (przed/po, protokół).
- Ocena jakości (1–5) + komentarz.

**CTA:**
- „Akceptuję i zamykam”
- „Zgłaszam zastrzeżenia”

---

## 9. Kluczowe flow użytkownika (pod klikalny mockup)

## Flow F1: Klient zgłasza zapotrzebowanie
K-01 → K-02 → K-03 (po napływie kandydatów) → K-04

## Flow F2: Serwisant przyjmuje i realizuje zlecenie
S-01 → S-02 → S-03 → S-04 → S-05/S-06 → S-03 (oczekuje odbioru)

## Flow F3: Operator obsadza i nadzoruje realizację
O-01 → O-04 → O-05 → (opcjonalnie O-06) → O-05 zamknięcie

## Flow F4: Odbiór i rozliczenie
K-04 → K-05 → (Completed) + widok historii/faktury

## Flow F5: Reklamacja/spór
K-05 (zastrzeżenia) → status Disputed → O-06 (eskalacja) → decyzja końcowa

---

## 10. Stany, statusy i komunikaty UI

## 10.1 Stany techniczne ekranów
- Loading
- Empty
- Error
- Partial data
- Success

## 10.2 Statusy biznesowe (badge)
- Szkic, Otwarte, Kandydaci, Wybrane, Przypisane, W realizacji, Odbiór, Zamknięte, Spór, Anulowane.

## 10.3 Alerty i notyfikacje
- SLA zagrożone (amber)
- SLA naruszone (red)
- Nowa wiadomość/czynność (blue)
- Wymagana decyzja użytkownika (purple)

---

## 11. Komponenty współdzielone (Design System Lite)

## 11.1 Komponenty obowiązkowe do mockupu
- App shell (sidebar + topbar)
- Karty KPI
- Tabela z filtrami i paginacją
- Kanban statusów
- Timeline aktywności
- Czat kontekstowy
- Upload manager (drag & drop + preview)
- Modale potwierdzeń
- Drawer „Szybkie akcje”
- Badge statusu

## 11.2 Wzorce interakcji
- Akcje krytyczne zawsze potwierdzane modalem.
- Niezapisane zmiany → ostrzeżenie przed opuszczeniem widoku.
- Walidacje inline przy polach formularza.

---

## 12. Mikrocopy (PL) — przykładowe treści do mockupu

## 12.1 Przyciski
- „Opublikuj zgłoszenie”
- „Przypisz serwisanta”
- „Zgłoś opóźnienie”
- „Oznacz gotowość do odbioru”
- „Akceptuję wykonanie”

## 12.2 Komunikaty systemowe
- „Zlecenie zostało opublikowane i oczekuje na zgłoszenia serwisantów.”
- „Brak pełnej dokumentacji — uzupełnij wymagane pliki.”
- „Uwaga: ryzyko przekroczenia SLA w ciągu 2 godzin.”
- „Reklamacja została przyjęta. Operator skontaktuje się do 24h.”

## 12.3 Błędy walidacyjne
- „To pole jest wymagane.”
- „Wprowadź poprawny numer telefonu.”
- „Dodaj minimum jedno zdjęcie dokumentacyjne.”

---

## 13. Wymagania niefunkcjonalne dla projektu mockupów

- Spójny język wizualny w 3 modułach (ta sama biblioteka komponentów).
- Dostępność: kontrast AA, czytelne focus states, etykiety pól.
- Czytelność danych operacyjnych na laptopie 1366 px szerokości.
- Wersja mockupu gotowa do demonstracji scenariuszy F1–F5.

---

## 14. Zakres MVP makiety klikalnej

## Must-have (klikane):
1. Utworzenie zgłoszenia przez klienta.
2. Wybór serwisanta przez klienta.
3. Przypisanie i monitoring przez operatora.
4. Raportowanie wykonania przez serwisanta.
5. Odbiór i zamknięcie przez klienta.

## Nice-to-have (iteracja 2):
- Negocjacja oferty,
- Zaawansowane raporty KPI,
- Automatyczne rekomendacje serwisantów,
- Rozbudowany moduł sporów.

---

## 15. Definicja gotowości (DoD) dla mockupów

Mockupy uznajemy za kompletne, gdy:
1. Każdy z 3 modułów ma dashboard + listę + szczegół zlecenia + kluczowy formularz.
2. Wszystkie statusy zlecenia mają widoczne reprezentacje i akcje.
3. Przynajmniej flow F1, F2, F4 działa jako klikalna ścieżka demo.
4. Ekrany zawierają stany empty/loading/error.
5. Mikrocopy i CTA są spójne językowo (PL) i logicznie między rolami.

---

## 16. Szybka lista ekranów do narysowania (checklista dla UX/UI)

### Operator
- [ ] O-01 Dashboard
- [ ] O-02 Baza Serwisantów
- [ ] O-03 Weryfikacja Serwisanta
- [ ] O-04 Kolejka Zleceń
- [ ] O-05 Szczegół Zlecenia
- [ ] O-06 Eskalacje SLA

### Serwisant
- [ ] S-01 Dashboard
- [ ] S-02 Oferty Zleceń
- [ ] S-03 Moje Zlecenia
- [ ] S-04 Szczegół Zlecenia
- [ ] S-05 Raport Realizacji
- [ ] S-06 Dokumentacja

### Klient
- [ ] K-01 Dashboard
- [ ] K-02 Nowe Zgłoszenie
- [ ] K-03 Kandydaci do Zlecenia
- [ ] K-04 Szczegół Zlecenia
- [ ] K-05 Odbiór i Akceptacja

---

## 17. Uwagi końcowe

To jest specyfikacja **„pod mockup”**: koncentruje się na ekranach, interakcjach, stanach i przepływach.
Może być bezpośrednio użyta jako podstawa do projektowania w Figma, budowy prototypu HTML/CSS/JS lub rozpisania user stories do implementacji.