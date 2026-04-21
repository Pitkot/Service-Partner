# Specyfikacja funkcjonalna platformy B2B do usług serwisowych w Europie

## 1. Cel dokumentu

Celem dokumentu jest opisanie specyfikacji funkcjonalnej platformy webowej B2B, która łączy:

- firmy potrzebujące usług serwisowych,
- niezależnych serwisantów,
- inżynierów serwisu,
- ekspertów technicznych,
- firmy serwisowe,
- podwykonawców terenowych,
- specjalistów wsparcia zdalnego.

Platforma ma obsługiwać cały cykl współpracy:

1. wyszukiwanie i dopasowanie wykonawców,
2. kwalifikację zgłoszenia,
3. wycenę,
4. złożenie zamówienia,
5. realizację usługi,
6. odbiór i rozliczenie,
7. ocenę jakości,
8. archiwizację danych, dokumentów i historii działań.

---

## 2. Założenia produktowe

### 2.1. Charakter platformy

Platforma nie powinna być prostym portalem ogłoszeniowym. Powinna działać jako:

**platforma transakcyjno-operacyjna B2B z warstwą zarządzaną przez operatora**.

Oznacza to, że:

- klient może samodzielnie wyszukiwać i wybierać wykonawców,
- wykonawcy tworzą ustrukturyzowane profile kompetencyjne,
- operator platformy zarządza jakością, zgodnością, reputacją i rozliczeniami.

### 2.2. Model funkcjonalny

Najbardziej uzasadniony model docelowy:

- platforma z weryfikowanymi wykonawcami,
- z możliwością ręcznej ingerencji operatora,
- z kontrolą jakości i obsługą sporów,
- z rozliczeniem i dokumentacją wewnątrz platformy.

### 2.3. Zakres geograficzny

Platforma jest projektowana z myślą o działaniu na terenie Europy, w szczególności:

- UE,
- Wielkiej Brytanii,
- Szwajcarii,
- Norwegii,
- Bałkanów,
- Turcji.

---

## 3. Główne role w systemie

### 3.1. Operator platformy
Podmiot zarządzający rynkiem, jakością, zgodnością, weryfikacją profili, rozliczeniami i sporami.

### 3.2. Serwisant / wykonawca
Osoba lub firma wykonująca usługi serwisowe, diagnostyczne, utrzymaniowe, naprawcze, instalacyjne lub eksperckie.

### 3.3. Klient / zamawiający
Firma zlecająca usługi serwisowe, wybierająca wykonawców, zamawiająca usługi i rozliczająca prace.

### 3.4. Dodatkowe role opcjonalne
- operator jakości,
- operator finansowy,
- operator zgodności,
- klient administrator,
- klient kupiec,
- klient koordynator techniczny,
- menedżer firmy serwisowej,
- ekspert zdalny,
- audytor.

---

## 4. Architektura funkcjonalna platformy

Platforma powinna składać się z czterech warstw:

1. **warstwa wspólna**,
2. **moduł operatora platformy**,
3. **moduł serwisanta / wykonawcy**,
4. **moduł klienta / zamawiającego**.

---

## 5. Warstwa wspólna

Warstwa wspólna obejmuje funkcje dostępne dla wszystkich ról.

### 5.1. Zarządzanie użytkownikami i rolami
- rejestracja,
- logowanie,
- reset hasła,
- uwierzytelnianie wieloskładnikowe,
- role i uprawnienia,
- historia logowań,
- blokowanie kont,
- zgody i akceptacje regulaminów.

### 5.2. Wielojęzyczność i wielokrajowość
- wiele języków interfejsu,
- wiele walut,
- wiele stawek VAT,
- lokalne formaty adresów i numerów identyfikacyjnych,
- obsługa wielu krajów działania jednego wykonawcy,
- obsługa wielu lokalizacji jednego klienta.

### 5.3. Komunikacja
- czat klient–wykonawca,
- czat grupowy do zlecenia,
- wiadomości systemowe,
- załączniki,
- powiadomienia e-mail,
- powiadomienia SMS,
- powiadomienia push,
- notatki prywatne operatora.

### 5.4. Dokumenty
- repozytorium dokumentów,
- wersjonowanie dokumentów,
- kategoryzacja dokumentów,
- przypomnienia o kończącej się ważności,
- podpisy elektroniczne,
- eksport dokumentów,
- powiązanie dokumentów z profilem lub zleceniem.

### 5.5. Wyszukiwarka i silnik dopasowania
- wyszukiwanie pełnotekstowe,
- dopasowanie wykonawców do zgłoszenia,
- filtrowanie i ranking wyników,
- scoring jakości i dopasowania,
- uwzględnianie kwalifikacji, lokalizacji, dostępności, ceny, doświadczenia, języka i ocen.

### 5.6. Rozliczenia i płatności
- płatności online,
- przedpłaty,
- depozyt,
- rozliczenie po wykonaniu,
- rozliczenie etapowe,
- prowizja platformy,
- faktury,
- korekty,
- wypłaty dla wykonawców,
- rozliczenie kosztów dodatkowych.

### 5.7. Audyt i bezpieczeństwo
- logi aktywności,
- ślad zmian danych,
- historia decyzji operatora,
- monitoring podejrzanych działań,
- role i uprawnienia szczegółowe,
- eksport logów,
- archiwizacja danych.

---

## 6. Moduł operatora platformy

## 6.1. Cel modułu operatora

Moduł operatora ma umożliwiać:
- zarządzanie podażą i popytem,
- weryfikację wykonawców,
- kontrolę jakości,
- zarządzanie katalogiem usług i kategorii,
- zarządzanie klientami,
- nadzór nad realizacją zleceń,
- rozliczenia,
- obsługę reklamacji i sporów,
- zgodność z wymaganiami europejskimi.

## 6.2. Pulpit operatora
Pulpit powinien pokazywać:
- nowe rejestracje,
- profile oczekujące na weryfikację,
- wygasające dokumenty,
- nowe zgłoszenia klientów,
- zlecenia zagrożone terminem,
- spory,
- reklamacje,
- nierozliczone zlecenia,
- wykonawców z pogarszającą się oceną,
- wskaźniki przychodowe i prowizyjne.

## 6.3. Zarządzanie wykonawcami
Operator powinien mieć możliwość:
- zatwierdzania i odrzucania profili,
- weryfikacji dokumentów,
- ustawiania statusu profilu,
- przypisywania kategorii kompetencji,
- ograniczania widoczności profilu,
- zawieszania kont,
- nadawania odznak jakości,
- określania poziomu ryzyka,
- weryfikacji zgodności formalnej.

## 6.4. Zarządzanie klientami
- rejestracja i weryfikacja klientów,
- przypisywanie użytkowników do organizacji klienta,
- limity budżetowe,
- poziomy akceptacji zamówień,
- warunki handlowe,
- umowy ramowe,
- preferowani wykonawcy,
- historia zakupów i reklamacji.

## 6.5. Zarządzanie zleceniami
- podgląd wszystkich zleceń,
- ręczne przypisanie wykonawcy,
- zmiana priorytetu,
- eskalacja do eksperta,
- zatwierdzenie wyceny niestandardowej,
- podział zlecenia na etapy,
- anulowanie administracyjne,
- zastąpienie wykonawcy,
- ręczne zamknięcie zlecenia.

## 6.6. Zarządzanie katalogiem usług i klasyfikacją
Operator powinien definiować:
- branże,
- specjalizacje,
- typy urządzeń,
- typy awarii,
- typy zadań serwisowych,
- wymagane certyfikaty,
- wymagane dokumenty,
- wzory raportów,
- szablony wycen,
- listy kontrolne dla różnych branż.

## 6.7. Jakość i audyt
- ocena jakości realizacji,
- analiza terminowości,
- analiza skuteczności naprawy przy pierwszej interwencji,
- analiza reklamacji,
- audyt raportów,
- weryfikacja dokumentacji zdjęciowej,
- analiza zgodności z wymaganiami klienta,
- wskaźniki jakości dla wykonawców i klientów.

## 6.8. Spory i reklamacje
- rejestracja sporu,
- klasyfikacja sporu,
- zamrożenie rozliczenia,
- obieg dokumentów i dowodów,
- mediacja operatora,
- decyzja końcowa,
- historia decyzji,
- powiązanie sporu z oceną wykonawcy.

## 6.9. Finanse i raportowanie
- faktury sprzedażowe,
- prowizje platformy,
- wypłaty dla wykonawców,
- rozrachunki,
- saldo klienta,
- saldo wykonawcy,
- raporty finansowe,
- raporty podatkowe,
- raporty według kraju, branży i typu zlecenia.

## 6.10. Zgodność europejska
Operator musi mieć panel do:
- zarządzania zgodami,
- obsługi żądań dotyczących danych osobowych,
- retencji danych,
- kontroli dokumentów formalnych,
- zarządzania statusem podatkowym użytkowników,
- obsługi raportowania platformowego,
- monitorowania ważności certyfikatów i uprawnień.

---

## 7. Moduł serwisanta / wykonawcy

## 7.1. Cel modułu

Moduł serwisanta powinien być centrum operacyjnym wykonawcy, a nie tylko profilem i skrzynką odbiorczą.

Ma umożliwiać:
- budowę wiarygodnego profilu kompetencyjnego,
- zarządzanie dostępnością,
- przyjmowanie zleceń,
- przygotowanie wyceny,
- realizację prac,
- raportowanie,
- rozwijanie reputacji i widoczności.

## 7.2. Pulpit serwisanta
Pulpit powinien prezentować:
- nowe propozycje zleceń,
- zlecenia wymagające odpowiedzi,
- kalendarz zleceń,
- zadania aktywne,
- zadania po terminie,
- wygasające dokumenty,
- płatności oczekujące,
- średnią ocenę,
- skuteczność napraw,
- kompletność profilu.

## 7.3. Struktura profilu serwisanta

### 7.3.1. Dane podstawowe
- imię i nazwisko / nazwa firmy,
- forma działalności,
- kraj rejestracji,
- numer VAT,
- numer rejestrowy,
- adres,
- dane kontaktowe,
- zdjęcie / logo,
- języki pracy,
- preferowana forma kontaktu.

### 7.3.2. Status współpracy
- status konta,
- data rejestracji,
- data ostatniej weryfikacji,
- poziom partnera,
- typ wykonawcy,
- status widoczności profilu.

### 7.3.3. Obszar działania
- kraje działania,
- regiony działania,
- promień dojazdu,
- gotowość do pracy międzynarodowej,
- gotowość do pracy nocnej,
- gotowość do pracy weekendowej,
- gotowość do dyżurów awaryjnych,
- baza logistyczna,
- czas mobilizacji,
- dostępność transportowa.

### 7.3.4. Specjalizacje branżowe
- przemysł,
- automatyka,
- mechatronika,
- HVAC,
- chłodnictwo,
- energetyka,
- facility management,
- infrastruktura handlowa,
- logistyka i magazyny,
- urządzenia laboratoryjne,
- urządzenia medyczne,
- spożywka,
- farmacja,
- OZE,
- infrastruktura ładowania,
- wod-kan,
- inne branże specjalistyczne.

### 7.3.5. Typy wykonywanych prac
- diagnostyka zdalna,
- diagnostyka lokalna,
- przeglądy okresowe,
- instalacja,
- montaż,
- uruchomienia,
- naprawy awaryjne,
- wymiana części,
- modernizacje,
- kalibracje,
- testy odbiorowe,
- inspekcje techniczne,
- utrzymanie prewencyjne,
- utrzymanie predykcyjne,
- konsultacje eksperckie,
- szkolenia użytkowników.

### 7.3.6. Kompetencje techniczne
- mechanika,
- elektryka,
- pneumatyka,
- hydraulika,
- automatyka,
- PLC,
- HMI,
- falowniki,
- serwonapędy,
- robotyka,
- sieci przemysłowe,
- SCADA,
- BMS,
- systemy chłodnicze,
- systemy grzewcze,
- pompy ciepła,
- agregaty,
- kompresory,
- generatory,
- UPS,
- aparatura pomiarowa,
- oprogramowanie diagnostyczne,
- analiza przyczyn źródłowych,
- czytanie dokumentacji i schematów.

### 7.3.7. Znajomość urządzeń i producentów
- kategorie urządzeń,
- modele i serie,
- producenci,
- poziom znajomości każdej marki,
- liczba realizacji dla danej marki,
- status autoryzacji producenta,
- możliwość pracy przy urządzeniach na gwarancji.

### 7.3.8. Certyfikacje i uprawnienia
- elektryczne,
- gazowe,
- chłodnicze,
- ciśnieniowe,
- praca na wysokości,
- BHP,
- LOTO,
- producentów,
- branżowe,
- cleanroom,
- cyberbezpieczeństwo przemysłowe,
- dostęp do obiektów specjalnych,
- inne wymagane dokumenty.

### 7.3.9. Doświadczenie
- liczba lat doświadczenia,
- lata w danej specjalizacji,
- lata przy danym typie urządzeń,
- doświadczenie międzynarodowe,
- doświadczenie w środowiskach krytycznych,
- doświadczenie w pracy zmianowej,
- doświadczenie w pracy z klientem końcowym.

### 7.3.10. Portfolio
- opis projektów,
- typy awarii,
- typy urządzeń,
- zakres napraw,
- poziom złożoności,
- zdjęcia,
- raporty wzorcowe,
- anonimizowane studia przypadku,
- referencje,
- potwierdzone wdrożenia,
- historia ocen.

### 7.3.11. Dostępność operacyjna
- kalendarz,
- dni i godziny pracy,
- dyżury,
- urlopy,
- sloty awaryjne,
- dostępność zdalna,
- dostępność lokalna.

### 7.3.12. Warunki handlowe
- stawka godzinowa,
- stawka dzienna,
- minimalne zlecenie,
- koszt diagnostyki zdalnej,
- koszt diagnostyki lokalnej,
- koszt dojazdu,
- stawka za kilometr,
- stawka weekendowa,
- stawka nocna,
- stawka ekspresowa,
- koszt raportu rozszerzonego,
- koszt gwarancji,
- waluta rozliczenia,
- warunki anulacji.

### 7.3.13. Zasoby i wyposażenie
- narzędzia własne,
- urządzenia pomiarowe,
- laptop serwisowy,
- licencje programowe,
- środki ochrony,
- pojazd serwisowy,
- magazyn części,
- zaplecze techniczne.

### 7.3.14. Formalności i zgodność
- polisa OC,
- zakres ubezpieczenia,
- ważność polisy,
- dane podatkowe,
- dane rozliczeniowe,
- dokumenty pracy transgranicznej,
- dokumenty delegowania,
- dane potrzebne do raportowania platformowego.

## 7.4. Funkcje panelu serwisanta

### 7.4.1. Zarządzanie profilem
- edycja wszystkich pól profilu,
- wskaźnik kompletności,
- lista brakujących danych,
- podgląd profilu publicznego,
- wersjonowanie zmian,
- historia zatwierdzeń.

### 7.4.2. Zarządzanie dokumentami
- dodawanie dokumentów,
- oznaczanie typu dokumentu,
- kontrola ważności,
- automatyczne przypomnienia,
- możliwość przypisania dokumentów do branży lub kraju.

### 7.4.3. Zarządzanie dostępnością
- kalendarz pracy,
- synchronizacja z kalendarzem zewnętrznym,
- blokady czasowe,
- limity zleceń dziennych,
- tryb „dostępny natychmiast”.

### 7.4.4. Odbieranie zleceń i zapytań
- lista propozycji zleceń,
- stopień dopasowania do zgłoszenia,
- podgląd wymagań technicznych,
- akceptacja lub odrzucenie,
- propozycja alternatywnego terminu,
- zadanie pytań uzupełniających,
- możliwość zgłoszenia potrzeby eksperta lub dodatkowych części.

### 7.4.5. Diagnostyka przedrealizacyjna
- formularz pytań do klienta,
- checklista danych wymaganych do wizyty,
- analiza zdjęć i materiałów,
- decyzja o trybie pracy: zdalny / lokalny / mieszany,
- wezwanie eksperta pomocniczego.

### 7.4.6. Przygotowanie wyceny
- tworzenie wyceny,
- pozycje kosztowe,
- warianty cenowe,
- warunki realizacji,
- przewidywany termin wykonania,
- oznaczenie elementów objętych gwarancją.

### 7.4.7. Realizacja zlecenia
- rozpoczęcie zlecenia,
- check-in na miejscu,
- listy kontrolne bezpieczeństwa,
- listy kontrolne techniczne,
- raport czynności,
- zdjęcia przed i po,
- rejestr czasu pracy,
- rejestr użytych części,
- oznaczenie wyniku naprawy,
- podpis klienta.

### 7.4.8. Rozliczenie
- podgląd należności,
- status wypłaty,
- historia rozliczeń,
- pobieranie dokumentów księgowych,
- zgłaszanie korekt.

### 7.4.9. Reputacja i rozwój
- średnia ocen,
- oceny w rozbiciu na obszary,
- skuteczność pierwszej naprawy,
- terminowość,
- jakość raportowania,
- ranking w danej kategorii,
- rekomendacje dotyczące rozwoju profilu.

### 7.4.10. Funkcje dla firmy serwisowej
- wielu pracowników,
- przypisywanie zleceń do członków zespołu,
- wspólny kalendarz,
- wiele oddziałów,
- menedżer jakości,
- raporty firmowe,
- kontrola dokumentów całego zespołu.

---

## 8. Moduł klienta / zamawiającego

## 8.1. Cel modułu

Moduł klienta ma być centrum zakupowo-operacyjnym, które umożliwia:
- wyszukiwanie i porównywanie wykonawców,
- składanie zgłoszeń,
- uzyskiwanie i akceptację wycen,
- monitorowanie realizacji,
- odbiór, ocenę i analizę historii zleceń.

## 8.2. Pulpit klienta
Pulpit powinien pokazywać:
- zgłoszenia otwarte,
- zlecenia aktywne,
- zgłoszenia krytyczne,
- zlecenia oczekujące na akceptację,
- ostatnie naprawy,
- budżet bieżący,
- wykonawców preferowanych,
- wskaźniki terminowości i kosztów,
- powiadomienia o gwarancjach i przeglądach.

## 8.3. Lista dostępnych wykonawców
Widok listy powinien zawierać:
- nazwę wykonawcy,
- typ wykonawcy,
- specjalizacje,
- poziom doświadczenia,
- obszar działania,
- dostępność,
- przewidywany czas reakcji,
- języki,
- oceny,
- liczbę podobnych realizacji,
- status weryfikacji,
- widełki cenowe,
- najważniejsze certyfikaty,
- tryb pracy: zdalnie / lokalnie / oba.

## 8.4. Filtrowanie i sortowanie

### 8.4.1. Filtry
- kraj,
- region,
- promień dojazdu,
- dostępność,
- czas reakcji,
- branża,
- specjalizacja,
- typ urządzenia,
- producent,
- poziom doświadczenia,
- certyfikaty,
- język,
- tryb zdalny,
- tryb lokalny,
- budżet,
- stawka godzinowa,
- minimalna wartość zlecenia,
- poziom oceny,
- liczba podobnych realizacji,
- status weryfikacji,
- gotowość do pracy transgranicznej.

### 8.4.2. Sortowanie
- najlepiej dopasowani,
- najwyżej oceniani,
- najszybciej dostępni,
- najniższa cena,
- największe doświadczenie,
- najkrótszy dojazd,
- najwięcej podobnych realizacji.

## 8.5. Karta wykonawcy
Klient powinien widzieć:
- opis kompetencji,
- obszar działania,
- dostępność,
- certyfikaty,
- portfolio,
- historię zleceń według rodzaju prac,
- średnie oceny,
- skuteczność napraw,
- terminowość,
- poziom dokumentacji,
- warunki handlowe,
- status weryfikacji.

Historia zleceń nie powinna ujawniać nazw klientów. Powinna być prezentowana przez:
- typ naprawy,
- typ urządzenia,
- poziom złożoności,
- wynik realizacji,
- oceny,
- czas reakcji,
- czas realizacji.

## 8.6. Shortlista / koszyk wykonawców
- wybór kilku wykonawców,
- porównanie obok siebie,
- zapisanie listy preferowanej,
- wysłanie zapytania do wybranych,
- poproszenie o wycenę,
- budowa prywatnej listy preferowanych wykonawców.

## 8.7. Tworzenie zgłoszenia
Formularz zgłoszenia powinien zawierać:
- lokalizację,
- typ obiektu,
- branżę,
- urządzenie / instalację,
- producenta,
- model,
- numer seryjny,
- opis problemu,
- objawy,
- priorytet,
- wpływ na biznes,
- oczekiwany termin,
- dostępność na miejscu,
- możliwość diagnostyki zdalnej,
- zdjęcia,
- filmy,
- dokumentację,
- wymagania bezpieczeństwa,
- wymagania wejściowe na obiekt,
- osobę kontaktową,
- limit budżetowy.

## 8.8. Kwalifikacja zgłoszenia
System powinien wspierać:
- ocenę kompletności zgłoszenia,
- sugestię typu wykonawcy,
- sugestię trybu realizacji,
- propozycję priorytetu,
- automatyczne wskazanie najlepszych kandydatów,
- propozycję diagnostyki zdalnej przed wizytą.

## 8.9. Wycena
Klient powinien otrzymywać wycenę rozbitą na pozycje:
- diagnostyka zdalna,
- diagnostyka lokalna,
- dojazd,
- robocizna,
- części,
- testy,
- raport,
- gwarancja,
- gotowość awaryjna,
- koszty specjalnych warunków wejścia lub BHP.

Wycena powinna pokazywać:
- wariant minimalny,
- wariant rekomendowany,
- wariant ekspresowy,
- zakres gwarancji,
- zakres wyłączeń,
- warunki anulacji,
- przewidywany termin realizacji.

## 8.10. Zamawianie
Klient powinien móc:
- zamówić konkretnego wykonawcę,
- złożyć zapytanie ofertowe do kilku wykonawców,
- zaakceptować wycenę,
- uruchomić ścieżkę akceptacji wewnętrznej,
- przypisać numer zamówienia,
- przypisać centrum kosztów,
- wskazać budżet,
- podpisać zamówienie elektronicznie.

## 8.11. Monitorowanie realizacji
- status zlecenia,
- ETA wykonawcy,
- check-in i check-out,
- raport postępu,
- zdjęcia,
- zużyte części,
- potrzeba eskalacji,
- ryzyka,
- dodatkowe koszty,
- potrzeba kolejnej wizyty.

## 8.12. Odbiór i ocena
Klient powinien móc:
- pobrać raport końcowy,
- podpisać odbiór,
- zgłosić uwagi,
- zatwierdzić rozliczenie,
- wystawić ocenę,
- ocenić jakość techniczną,
- ocenić komunikację,
- ocenić terminowość,
- ocenić dokumentację,
- ocenić relację jakości do ceny.

## 8.13. Historia zleceń
Widoki historii:
- według lokalizacji,
- według urządzeń,
- według rodzaju naprawy,
- według wykonawcy,
- według kosztu,
- według przestoju,
- według oceny,
- według skuteczności.

Dodatkowe funkcje:
- duplikowanie wcześniejszego zlecenia,
- ponowne zamówienie,
- planowanie przeglądów cyklicznych,
- eksport historii.

## 8.14. Funkcje zaawansowane dla klienta
- lista preferowanych wykonawców,
- lista zablokowanych wykonawców,
- zlecenia cykliczne,
- harmonogramy przeglądów,
- budżety roczne,
- umowy ramowe,
- wielopoziomowe akceptacje,
- analiza kosztów awarii i napraw.

---

## 9. Procesy główne end-to-end

## 9.1. Rejestracja wykonawcy
1. założenie konta,
2. uzupełnienie profilu,
3. dodanie dokumentów,
4. weryfikacja przez operatora,
5. aktywacja profilu.

## 9.2. Rejestracja klienta
1. założenie konta organizacji,
2. dodanie danych firmy,
3. weryfikacja,
4. przypisanie użytkowników i ról,
5. uruchomienie dostępu do zamówień.

## 9.3. Zgłoszenie i wybór wykonawcy
1. klient tworzy zgłoszenie,
2. system ocenia kompletność,
3. system proponuje wykonawców,
4. klient filtruje i porównuje,
5. klient wybiera wykonawcę lub shortlistę,
6. powstaje wycena,
7. klient akceptuje.

## 9.4. Realizacja zlecenia
1. diagnostyka,
2. potwierdzenie zakresu,
3. realizacja,
4. raport,
5. odbiór,
6. rozliczenie,
7. ocena.

## 9.5. Eskalacja ekspercka
1. serwisant zgłasza potrzebę wsparcia,
2. przypisywany jest ekspert,
3. tworzone jest podzlecenie lub konsultacja,
4. aktualizowany jest koszt i harmonogram,
5. zlecenie kończy się raportem zbiorczym.

## 9.6. Reklamacja i spór
1. zgłoszenie reklamacji,
2. zebranie dokumentów,
3. analiza przez operatora,
4. mediacja,
5. decyzja,
6. korekta rozliczenia lub zamknięcie sprawy.

---

## 10. Wymagania niefunkcjonalne

### 10.1. Bezpieczeństwo
- szyfrowanie transmisji,
- szyfrowanie danych wrażliwych,
- uwierzytelnianie wieloskładnikowe,
- segmentacja uprawnień,
- logowanie zdarzeń,
- kopie zapasowe,
- monitoring bezpieczeństwa.

### 10.2. Skalowalność
- obsługa wielu krajów,
- obsługa wielu języków,
- możliwość dodawania nowych kategorii usług,
- możliwość skalowania liczby użytkowników i zleceń.

### 10.3. Wydajność
- szybkie wyszukiwanie wykonawców,
- szybkie filtrowanie,
- szybkie ładowanie historii i dokumentów,
- obsługa dużej liczby jednoczesnych użytkowników.

### 10.4. Użyteczność
- prosty interfejs,
- czytelne statusy,
- nawigacja zadaniowa,
- responsywność,
- projektowanie z myślą o użytkownikach operacyjnych.

### 10.5. Integracje
- systemy płatności,
- podpis elektroniczny,
- ERP,
- CRM,
- kalendarze,
- systemy księgowe,
- systemy helpdesk,
- aplikacja mobilna terenowa w przyszłości.

---

## 11. Wymagania zgodności dla działania w Europie

### 11.1. Dane osobowe
System musi wspierać:
- zgody,
- obowiązki informacyjne,
- eksport danych,
- usunięcie danych,
- anonimizację,
- retencję,
- logi dostępu,
- zarządzanie podstawą przetwarzania.

### 11.2. Rozliczenia B2B
System musi obsługiwać:
- numer VAT,
- waluty,
- fakturowanie elektroniczne,
- rozliczenia transgraniczne,
- dokumenty podatkowe,
- korekty.

### 11.3. Dokumenty i kwalifikacje
System musi wspierać:
- kontrolę ważności uprawnień,
- rozróżnienie certyfikatów branżowych i formalnych,
- kontrolę wymaganych dokumentów według kraju i typu pracy,
- blokowanie realizacji bez wymaganych uprawnień.

### 11.4. Praca transgraniczna
System powinien umożliwiać:
- oznaczenie gotowości do działań międzynarodowych,
- kontrolę dokumentów delegowania,
- kontrolę zgodności dla krajów działania,
- filtrowanie wykonawców według zdolności do pracy transgranicznej.

---

## 12. Reguły biznesowe

1. Profil wykonawcy musi być ustrukturyzowany i mierzalny.
2. Historia zleceń musi budować zaufanie bez ujawniania klientów.
3. Wycena musi być rozbita na pozycje.
4. Operator musi mieć możliwość ingerencji w proces.
5. Dopasowanie wykonawcy nie może opierać się wyłącznie na cenie.
6. System musi wspierać zarówno pracę zdalną, jak i lokalną.
7. Dokumenty i certyfikaty muszą mieć terminy ważności i alerty.
8. Ocena wykonawcy powinna uwzględniać jakość, terminowość i dokumentację.
9. Spory muszą być obsługiwane w sposób formalny i audytowalny.
10. Platforma musi wspierać działanie osób indywidualnych i firm serwisowych.

---

## 13. Zakres MVP

### 13.1. MVP obowiązkowe
- rejestracja i role,
- profile wykonawców,
- weryfikacja przez operatora,
- wyszukiwanie i filtrowanie,
- tworzenie zgłoszeń,
- shortlisty wykonawców,
- wycena rozbita na pozycje,
- składanie zamówień,
- raport wykonania,
- oceny,
- podstawowe rozliczenia,
- dokumenty,
- panel operatora do weryfikacji i sporów.

### 13.2. Etap drugi
- zaawansowany scoring dopasowania,
- eksperci zdalni,
- zlecenia cykliczne,
- umowy ramowe,
- depozyt,
- integracje ERP i CRM,
- analityka awarii i kosztów,
- automatyczne przypomnienia o przeglądach.

### 13.3. Etap trzeci
- rekomendacje cenowe,
- automatyczna klasyfikacja zgłoszeń,
- analiza materiałów zdjęciowych,
- predykcyjne dopasowanie wykonawców,
- mobilna aplikacja serwisanta,
- wielopoziomowe sieci podwykonawców.

---

## 14. Rekomendacja końcowa

Rekomendowany kierunek projektowy:

**europejska platforma B2B do zarządzanego pozyskiwania i realizacji usług serwisowych**, a nie prosty katalog wykonawców.

Najważniejsze elementy sukcesu:
- bardzo bogaty profil wykonawcy,
- silny moduł klienta,
- silny moduł operatora,
- rozliczenie i dokumentacja wewnątrz systemu,
- wysoka kontrola jakości i zgodności,
- gotowość do działania transgranicznego w Europie.

Najbardziej uzasadniony model docelowy:
**platforma z weryfikowanymi wykonawcami i zarządzaną kontrolą jakości**.
