# Standard treści lekcji: język, pytania, podpowiedzi

Obowiązuje w każdej lekcji. Pilnują go `node scripts/content-quality.mjs [id…]`, `tests/content-quality.test.mjs` i `tests/solve-all.spec.js`. Odbiorca: uczeń technikum, 15–18 lat, niska motywacja (`docs/profil-ucznia.md`).

## Podpowiedź po błędzie
Uczeń właśnie się pomylił. Podpowiedź mówi, **gdzie spojrzeć albo co sprawdzić**. Nie podaje odpowiedzi i nie powtarza wyjaśnienia.

| Źle | Dobrze |
|---|---|
| „Wróć do sytuacji z pytania i wybierz najprostsze uzasadnienie.” | „Wstaw 30 w miejsce wilgotności i sprawdź, czy 30 < 30.” |
| „30 < 30 jest fałszem.” (to już odpowiedź) | „Co znaczy znak < dla dwóch równych liczb?” |
| „Sprawdź przypadek zerowy.” (w zadaniu nie ma zera) | „`append` dopisuje na końcu listy. Czego jeszcze brakuje w liście zakupów?” |

- Jedno albo dwa krótkie zdania, inne przy każdym zadaniu.
- Dotyczy liczb, nazw i sytuacji z tego zadania.
- Zadanie w Pythonie ma 2–3 podpowiedzi: najpierw kierunek, potem konkretna linia lub funkcja. Ostatnia może prawie pokazać rozwiązanie.
- W dopasowaniu każdy wiersz ma własne `hint`; inaczej uczeń po błędzie widzi gotowe wyjaśnienie.

## Pytanie
- O pojęcie pytamy dopiero po wyjaśnieniu go w tej lekcji albo we wcześniejszym temacie.
- Odpowiedź nie stoi słowo w słowo w tekście nad pytaniem. Tekst uczy zasady, pytanie sprawdza ją na innym przykładzie.
- Jedna odpowiedź jest poprawna, a pozostałe to prawdziwe pomyłki uczniów, nie żarty.
- Odpowiedzi mają podobną długość. Poprawna nie może być zawsze najdłuższa: skróć ją, a resztę przenieś do wyjaśnienia.
- Wyjaśnienie mówi, **dlaczego** odpowiedź jest dobra.

## Tekst
- Zdania do około 20 słów, na „Ty”. Najpierw konkret (liczba, przykład), potem nazwa.
- Termin fachowy tłumaczymy przy pierwszym użyciu w lekcji.
- Bez szablonów: żadnych tytułów „Wskazówki do etapu” czy „Jak to działa: Start” i zdań, które pasują do każdej lekcji.
- Tytuł etapu mówi, co uczeń zrobi albo rozstrzygnie. Etykieta w pasku postępu może być krótka („Start”).
- To samo zdanie nie pojawia się dwa razy na ekranie (podtytuł, wstęp, wyjaśnienie).
- Polecenie da się wykonać w tym narzędziu. Trzyma się nazw przycisków z ekranu, np. „Uruchom i porównaj”.
- Etap mówi, po czym uczeń pozna, że skończył.
- Odstęp przed jednostką i liczbą: „co najmniej 16 px”, „kontrast 4,5:1”, „wersja v2”, „pliku .stl”.

## Plan nauczyciela
Każdy etap ma własne pytanie do klasy, oczekiwaną odpowiedź i typowy błąd. Tekst pasujący do dowolnego etapu niczego nauczycielowi nie daje.

## Czego nie zmieniać
`id`, `stateKey`, `order`, nazwy plików, liczba punktów i zakres tematu. Bez pracy domowej i bez pracy w grupach na siłę. Poziom trudności zostaje: upraszczamy język, nie zadanie.
