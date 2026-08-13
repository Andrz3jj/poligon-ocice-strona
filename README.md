# Poligon Ocice — strona

Statyczna strona obiektu „Poligon Ocice" (boisko przy ul. Ocickiej w Tarnobrzegu,
50.544899 N / 21.679173 E). Utrzymana w konwencji strony wojskowego terenu ćwiczeń.

## Uruchomienie

Wystarczy otworzyć `index.html` w przeglądarce. Mapa Google i lightbox działają
też z pliku, ale wygodniej podnieść lokalny serwer:

```bash
python -m http.server 5173
```

Potem: <http://localhost:5173>

## Struktura

```
index.html        cała treść strony
css/style.css     style
js/main.js        menu, animacje wejścia, lightbox, kopiowanie współrzędnych
img/              zdjęcia
```

## Zdjęcia

W `img/` leżą cztery pliki, które udało się znaleźć na dysku:

| plik | co przedstawia |
|---|---|
| `krab-na-boisku.png` | haubica na środku boiska |
| `szturm.png` | grupa biegnąca przez murawę, w tle czołg |
| `mecz-lato.png` | mecz w słoneczny dzień |
| `mecz-jesien.png` | zbiórka na linii środkowej, jesienne modrzewie |

Czterech pozostałych zdjęć **nie ma na dysku** — były wklejone tylko do czatu.
Żeby weszły na stronę, zapisz je do `img/` dokładnie pod tymi nazwami:

| nazwa pliku | które zdjęcie |
|---|---|
| `hero-zachod.jpg` | zachód słońca, czołg + namiot + wóz strażacki przy linii bocznej |
| `ostrzal.jpg` | wybuchy przy linii bocznej, dwa czołgi na murawie |
| `okopy.jpg` | okopy, worki z piaskiem i jeże przeciwczołgowe |
| `czolg-blisko.jpg` | czołg z bliska, obok zawodnicy w biało-niebieskich strojach |

Nic więcej nie trzeba robić — kafelki są już opisane w galerii i pojawią się same.
Do czasu wgrania plików strona ich po prostu nie pokazuje (zamiast łamanych ikonek),
a tło hero korzysta wtedy z `krab-na-boisku.png`.

Rozszerzenie ma znaczenie: jeśli zapiszesz np. PNG zamiast JPG, popraw nazwę
w `index.html` albo zmień rozszerzenie pliku.

## Uwaga

Strona jest żartobliwa i nieoficjalna. Opisany „obiekt TBG-04" to zwykłe boisko
w Ocicach, a nie prawdziwy poligon wojskowy — jest to nawiązanie do pinezki
„Poligon Ocice" w Mapach Google. Część zdjęć w galerii jest wygenerowana.
Informacja o tym znajduje się w stopce strony.
