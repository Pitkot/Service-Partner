# DEV_SPEC — Specyfikacja mockupu premium (UI/UX) platformy B2B usług serwisowych

## 1. Cel dokumentu

Celem dokumentu jest opisanie **kompletnego mockupu premium** (high-fidelity) dla platformy B2B do usług serwisowych w Europie, z efektem „wow” i gotowością do wdrożenia projektu w Figma.

Dokument obejmuje **wyłącznie warstwę produktowo-wizualną i UX**, z pełnym pokryciem funkcjonalności 3 modułów:
- moduł **Operatora platformy**,
- moduł **Serwisanta / Wykonawcy**,
- moduł **Klienta / Zamawiającego**.

> Zakres celowo nie obejmuje: integracji systemowych, modelu danych, macierzy ról/uprawnień.

---

## 2. Założenia stylistyczne mockupu (Premium Look & Feel)

## 2.1. Kierunek wizualny
- estetyka: **Enterprise Premium + Modern Industrial Tech**,
- wrażenie: zaufanie, precyzja, wysoka jakość operacyjna,
- styl: połączenie minimalistycznego UI z „deep data density” (dużo danych, ale czytelnie),
- nacisk: szybkie decyzje operacyjne i klarowność statusów.

## 2.2. Kolorystyka (przykładowa)
- **Primary**: granat techniczny / deep blue,
- **Accent**: turkus / electric cyan dla akcji kluczowych,
- **Success**: zielony,
- **Warning**: bursztyn,
- **Error**: czerwony,
- **Neutral**: skala szarości dla tła, kart i tekstu.

## 2.3. Typografia
- nowoczesny sans-serif (np. Inter / Manrope / Plus Jakarta Sans),
- wyraźna hierarchia: nagłówki, podnagłówki, dane liczbowe, mikro-etykiety,
- wysoka czytelność tabel i paneli operacyjnych.

## 2.4. Komponenty premium
- karty z subtelnym cieniem i delikatnym gradientem,
- sticky top bar + inteligentne filtry,
- rozbudowane data-table z pinowaniem kolumn,
- zaawansowane wykresy KPI,
- timeline postępu zlecenia,
- status chips, badge jakości, reputacji i ryzyka,
- sekcje „action center” (co wymaga uwagi teraz).

## 2.5. Mikrointerakcje i animacje
- animowane przejścia paneli (120–220 ms),
- hover feedback na kartach i przyciskach,
- płynne stany loading (skeletony),
- animowane potwierdzenia sukcesu (np. „Wycena zaakceptowana”),
- subtelne motion cues dla zmian statusu zlecenia.

---

## 3. Struktura informacji i nawigacja

## 3.1. Główna architektura nawigacyjna
- **Nawigacja boczna (desktop)**: moduły i sekcje robocze,
- **Top bar**: wyszukiwarka globalna, powiadomienia, szybkie akcje, profil,
- **Prawy panel kontekstowy**: szczegóły, historia, komentarze, dokumenty,
- **Mobile/tablet**: bottom navigation + kontekstowe CTA.

## 3.2. Wspólne wzorce UX
- każda lista ma: filtrowanie, sortowanie, zapis widoków, eksport,
- każdy rekord ma: status, priorytet, termin, właściciela, akcje,
- każdy proces ma: timeline, historię zmian, dokumenty i komunikację,
- każdy ekran ma komplet stanów: normal / empty / loading / error / success.

---

## 4. Design system (UI foundations)

## 4.1. Siatka i spacing
- grid 12-kolumnowy (desktop),
- spacing oparty o skalę 4/8 px,
- modułowe sekcje dla paneli KPI, list i detali.

## 4.2. Biblioteka komponentów
- Buttons: primary / secondary / ghost / danger,
- Inputs: tekst, select, multi-select, date, time, amount,
- Advanced filters: chips, sliders, zakresy,
- Data display: table, cards, stats, timeline, kanban,
- Feedback: toast, banner, modal, drawer,
- Dokumenty: upload dropzone, preview, wersjonowanie, status ważności,
- Komunikacja: chat 1:1, chat grupowy, komentarze kontekstowe.

## 4.3. Stany komponentów
- default, hover, focus, active, disabled,
- walidacje inline,
- stany „wymaga działania” i „zablokowane formalnie”.

---

## 5. Moduł Operatora — komplet funkcjonalności w mockupie

## 5.1. Dashboard operatora (Control Tower)
Ekran główny zawiera:
- nowe rejestracje,
- profile oczekujące na weryfikację,
- wygasające dokumenty,
- nowe zgłoszenia klientów,
- zlecenia zagrożone terminem,
- spory i reklamacje,
- nierozliczone zlecenia,
- wykonawców z pogarszającą się oceną,
- KPI przychodowe i prowizyjne.

Widok premium:
- hero KPI (przychód, marża, SLA, jakość),
- heatmapa ryzyka,
- feed „wymaga interwencji operatora”.

## 5.2. Zarządzanie wykonawcami
Mockup obejmuje ekrany:
- lista wykonawców (status, ryzyko, jakość, kompletność),
- karta weryfikacji profilu,
- panel dokumentów i ważności,
- panel decyzji operatora.

Dostępne akcje UI:
- zatwierdzenie/odrzucenie profilu,
- ustawienie statusu i widoczności,
- przypisanie kompetencji,
- zawieszenie konta,
- nadanie odznaki jakości,
- określenie poziomu ryzyka,
- weryfikacja formalna.

## 5.3. Zarządzanie klientami
Ekrany:
- lista organizacji klientów,
- karta klienta (budżety, warunki, historia),
- konfiguracja warunków handlowych i akceptacji.

Funkcje:
- rejestracja/weryfikacja klientów,
- przypisywanie użytkowników,
- limity budżetowe,
- poziomy akceptacji,
- umowy ramowe,
- preferowani wykonawcy,
- historia zakupów i reklamacji.

## 5.4. Zarządzanie zleceniami
Ekrany:
- globalna lista zleceń,
- widok zlecenia 360°,
- panel eskalacji i decyzji operatora.

Akcje:
- podgląd wszystkich zleceń,
- ręczne przypisanie wykonawcy,
- zmiana priorytetu,
- eskalacja do eksperta,
- zatwierdzenie wyceny niestandardowej,
- podział na etapy,
- anulowanie administracyjne,
- zastąpienie wykonawcy,
- ręczne zamknięcie.

## 5.5. Katalog usług i klasyfikacja
Ekrany słownikowe i konfiguratory:
- branże, specjalizacje,
- typy urządzeń i awarii,
- typy zadań serwisowych,
- wymagane certyfikaty i dokumenty,
- wzory raportów i szablony wycen,
- checklisty branżowe.

## 5.6. Jakość i audyt
Widoki:
- panel jakości realizacji,
- analityka terminowości i first-time-fix,
- audyt raportów i dokumentacji zdjęciowej,
- zgodność z wymaganiami klienta,
- wskaźniki jakości dla wykonawców i klientów.

## 5.7. Spory i reklamacje
Ekrany procesowe:
- rejestr sporów,
- szczegóły sprawy,
- obieg dowodów,
- panel mediacji,
- decyzja końcowa i wpływ na ocenę wykonawcy.

Funkcje:
- klasyfikacja,
- zamrożenie rozliczenia,
- historia decyzji,
- formalny ślad audytowy.

## 5.8. Finanse i raportowanie
Ekrany:
- rozliczenia i prowizje,
- wypłaty wykonawców,
- salda,
- raporty finansowe/podatkowe,
- analityka kraj–branża–typ zlecenia.

## 5.9. Zgodność europejska
Widoki:
- panel zgód,
- żądania dot. danych osobowych,
- retencja,
- status podatkowy,
- monitoring ważności certyfikatów i uprawnień,
- raportowanie platformowe.

---

## 6. Moduł Serwisanta / Wykonawcy — komplet funkcjonalności w mockupie

## 6.1. Dashboard serwisanta
Zawiera:
- nowe propozycje zleceń,
- zlecenia wymagające odpowiedzi,
- kalendarz,
- zadania aktywne / po terminie,
- wygasające dokumenty,
- płatności oczekujące,
- ocenę, skuteczność napraw,
- kompletność profilu.

## 6.2. Profil serwisanta (mega-karta kompetencyjna)
Mockup obejmuje komplet sekcji:
- dane podstawowe,
- status współpracy,
- obszar działania,
- specjalizacje branżowe,
- typy prac,
- kompetencje techniczne,
- znajomość urządzeń i producentów,
- certyfikacje i uprawnienia,
- doświadczenie,
- portfolio,
- dostępność operacyjna,
- warunki handlowe,
- zasoby i wyposażenie,
- formalności i zgodność.

Wrażenie premium:
- sekcje kartowe z ikonografią,
- wskaźnik siły profilu,
- „profile completeness coach” z rekomendacjami.

## 6.3. Zarządzanie profilem i dokumentami
Funkcje na ekranach:
- edycja wszystkich pól,
- wskaźnik kompletności,
- lista braków,
- podgląd profilu publicznego,
- wersjonowanie zmian i historia zatwierdzeń,
- upload dokumentów,
- typ dokumentu,
- ważność i przypomnienia,
- przypisanie dokumentu do branży/kraju.

## 6.4. Zarządzanie dostępnością
Ekrany:
- kalendarz pracy,
- synchronizacja kalendarza,
- blokady,
- limity dzienne,
- przełącznik „dostępny natychmiast”.

## 6.5. Odbieranie zleceń i zapytań
Ekrany:
- inbox ofert,
- karta dopasowania do zgłoszenia,
- panel odpowiedzi.

Funkcje:
- akceptacja/odrzucenie,
- termin alternatywny,
- pytania uzupełniające,
- zgłoszenie potrzeby eksperta/części.

## 6.6. Diagnostyka przedrealizacyjna
- formularz pytań do klienta,
- checklista wymaganych danych,
- analiza zdjęć/materiałów,
- decyzja trybu: zdalny/lokalny/mieszany,
- wezwanie eksperta pomocniczego.

## 6.7. Przygotowanie wyceny
- tworzenie pozycji kosztowych,
- warianty cenowe,
- warunki realizacji,
- termin wykonania,
- elementy gwarancyjne.

## 6.8. Realizacja zlecenia (Field Flow)
- start zlecenia,
- check-in,
- checklisty bezpieczeństwa i techniczne,
- raport czynności,
- zdjęcia przed/po,
- rejestr czasu,
- rejestr części,
- wynik naprawy,
- podpis klienta.

## 6.9. Rozliczenia
- należności,
- status wypłaty,
- historia,
- dokumenty księgowe,
- zgłoszenie korekty.

## 6.10. Reputacja i rozwój
- średnia ocen,
- oceny per obszar,
- first-time-fix,
- terminowość,
- jakość raportowania,
- ranking kategorii,
- rekomendacje rozwoju profilu.

## 6.11. Funkcje dla firmy serwisowej
- wielu pracowników,
- przypisywanie zleceń,
- wspólny kalendarz,
- wiele oddziałów,
- menedżer jakości,
- raporty firmowe,
- kontrola dokumentów zespołu.

---

## 7. Moduł Klienta / Zamawiającego — komplet funkcjonalności w mockupie

## 7.1. Dashboard klienta
Zawiera:
- zgłoszenia otwarte,
- zlecenia aktywne,
- zgłoszenia krytyczne,
- pozycje oczekujące na akceptację,
- ostatnie naprawy,
- budżet bieżący,
- preferowanych wykonawców,
- KPI kosztu i terminowości,
- alerty gwarancyjne/przeglądowe.

## 7.2. Lista wykonawców
Wyniki z bogatą kartą:
- nazwa i typ wykonawcy,
- specjalizacje,
- doświadczenie,
- obszar działania,
- dostępność i czas reakcji,
- języki,
- oceny,
- liczba podobnych realizacji,
- status weryfikacji,
- widełki cenowe,
- certyfikaty,
- tryb pracy.

## 7.3. Filtrowanie i sortowanie
Filtry w mockupie obejmują pełny zakres:
- kraj/region/promień,
- dostępność i czas reakcji,
- branża/specjalizacja,
- urządzenie/producent,
- doświadczenie/certyfikaty/język,
- zdalny/lokalny,
- budżet i stawki,
- minimalna wartość,
- ocena/liczba realizacji,
- status weryfikacji,
- gotowość transgraniczna.

Sortowanie:
- najlepiej dopasowani,
- najwyżej oceniani,
- najszybciej dostępni,
- najniższa cena,
- największe doświadczenie,
- najkrótszy dojazd,
- najwięcej podobnych realizacji.

## 7.4. Karta wykonawcy
Sekcje:
- kompetencje,
- obszar działania,
- dostępność,
- certyfikaty,
- portfolio,
- historia zleceń (anonimizowana),
- oceny, skuteczność, terminowość,
- poziom dokumentacji,
- warunki handlowe,
- status weryfikacji.

## 7.5. Shortlista / koszyk wykonawców
- wybór wielu wykonawców,
- porównanie side-by-side,
- zapis listy,
- zapytania i prośby o wycenę,
- prywatna lista preferowanych.

## 7.6. Tworzenie zgłoszenia
Formularz premium (wielostopniowy wizard):
- lokalizacja i obiekt,
- branża i urządzenie,
- producent/model/serial,
- opis problemu i objawy,
- priorytet i wpływ na biznes,
- termin i dostępność na miejscu,
- diagnostyka zdalna,
- multimedia i dokumentacja,
- wymagania BHP / wejściowe,
- kontakt,
- limit budżetowy.

## 7.7. Kwalifikacja zgłoszenia
Systemowe wsparcie w mockupie:
- ocena kompletności,
- sugestia typu wykonawcy,
- sugestia trybu realizacji,
- sugestia priorytetu,
- kandydaci best-fit,
- rekomendacja diagnostyki zdalnej.

## 7.8. Wycena
Rozbicie pozycyjne:
- diagnostyka zdalna/lokalna,
- dojazd,
- robocizna,
- części,
- testy,
- raport,
- gwarancja,
- gotowość awaryjna,
- koszty warunków specjalnych.

Dodatkowo:
- wariant minimalny/rekomendowany/ekspres,
- gwarancje i wyłączenia,
- warunki anulacji,
- termin realizacji.

## 7.9. Zamawianie
- wybór konkretnego wykonawcy,
- RFQ do wielu wykonawców,
- akceptacja wyceny,
- ścieżka akceptacji wewnętrznej,
- numer zamówienia,
- centrum kosztów,
- budżet,
- e-podpis zamówienia.

## 7.10. Monitorowanie realizacji
- status zlecenia,
- ETA wykonawcy,
- check-in/check-out,
- raport postępu,
- zdjęcia,
- użyte części,
- eskalacje i ryzyka,
- koszty dodatkowe,
- potrzeba kolejnej wizyty.

## 7.11. Odbiór i ocena
- raport końcowy,
- podpis odbioru,
- uwagi,
- zatwierdzenie rozliczenia,
- ocena techniczna,
- ocena komunikacji,
- ocena terminowości,
- ocena dokumentacji,
- relacja jakości do ceny.

## 7.12. Historia zleceń i funkcje zaawansowane
- widoki wg lokalizacji/urządzeń/napraw/wykonawcy/kosztu/przestoju/oceny/skuteczności,
- duplikowanie zlecenia,
- ponowne zamówienie,
- planowanie przeglądów,
- eksport historii,
- preferowani i zablokowani wykonawcy,
- zlecenia cykliczne,
- budżety roczne,
- umowy ramowe,
- wielopoziomowe akceptacje,
- analiza kosztów awarii i napraw.

---

## 8. Kluczowe przepływy UX (end-to-end)

## 8.1. Rejestracja wykonawcy
Kroki wizualne: konto → profil → dokumenty → weryfikacja → aktywacja.

## 8.2. Rejestracja klienta
Kroki wizualne: organizacja → dane firmy → weryfikacja → użytkownicy → start zamówień.

## 8.3. Zgłoszenie i wybór wykonawcy
Zgłoszenie → kompletność → rekomendacje → porównanie → shortlista → wycena → akceptacja.

## 8.4. Realizacja zlecenia
Diagnostyka → potwierdzenie zakresu → realizacja → raport → odbiór → rozliczenie → ocena.

## 8.5. Eskalacja ekspercka
Zgłoszenie potrzeby → przypisanie eksperta → podzlecenie/konsultacja → aktualizacja kosztu i terminu → raport zbiorczy.

## 8.6. Reklamacja i spór
Reklamacja → dokumenty → analiza operatora → mediacja → decyzja → korekta/zamknięcie.

---

## 9. Wytyczne jakości UX/UI

## 9.1. Czytelność operacyjna
- status zawsze widoczny,
- priorytet i termin jako elementy pierwszoplanowe,
- szybkie akcje bez opuszczania kontekstu.

## 9.2. Stany ekranów
Każdy ekran musi mieć projekty:
- empty state (z CTA),
- loading state (skeleton),
- error state (jasny komunikat + retry),
- success state (potwierdzenie + dalszy krok).

## 9.3. Responsywność
- desktop-first dla operacji,
- tablet dla pracy hybrydowej,
- mobile dla monitoringu i akcji terenowych.

## 9.4. Dostępność
- kontrast i czytelność,
- focus states,
- logiczna nawigacja klawiaturą,
- semantyczne etykiety i ikonografia.

---

## 10. Zakres makiet do przygotowania w Figma

Minimalny pakiet high-fidelity:
1. Dashboard operatora,
2. Operator: weryfikacja wykonawcy,
3. Operator: zlecenie 360,
4. Operator: spory i reklamacje,
5. Dashboard serwisanta,
6. Serwisant: profil (pełna karta),
7. Serwisant: ofertowanie i wycena,
8. Serwisant: realizacja zlecenia (flow terenowy),
9. Dashboard klienta,
10. Klient: wyszukiwarka + filtry,
11. Klient: karta wykonawcy,
12. Klient: shortlista porównawcza,
13. Klient: kreator zgłoszenia,
14. Klient: akceptacja wyceny,
15. Klient: monitorowanie realizacji,
16. Klient: odbiór i ocena,
17. Historia zleceń (analityka),
18. Komponenty wspólne + design tokens.

---

## 11. Efekt końcowy oczekiwany od mockupu

Mockup ma sprawiać wrażenie:
- produktu klasy enterprise premium,
- narzędzia do realnej pracy operacyjnej,
- platformy z wysoką kontrolą jakości,
- rozwiązania nowoczesnego, ale intuicyjnego.

Najważniejsze kryterium: **„wow effect” + kompletność funkcjonalna 3 modułów + gotowość do przełożenia na finalny UI w implementacji.**
