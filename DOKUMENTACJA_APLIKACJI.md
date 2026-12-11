# Dokumentacja aplikacji Angular - Blog

## 1. Cel aplikacji

Aplikacja prezentuje listę postów pobieraną z API, umożliwia filtrowanie postów według treści, przechodzenie do szczegółów pojedynczego posta oraz ponowne pobranie danych z serwera.

Technologie i zagadnienia:

- Angular 22,
- TypeScript,
- standalone components,
- Angular Router,
- formularze i `FormsModule`,
- `HttpClient`,
- RxJS i pipe `async`,
- dyrektywy,
- własne pipe'y,
- Angular SSR,
- Bootstrap i Font Awesome.

## 2. Aktualna architektura

### Frontend

Frontend Angular działa domyślnie pod adresem:

```text
http://localhost:4200
```

Uruchamiany jest poleceniem:

```powershell
npm start
```

### Backend REST

Frontend oczekuje backendu pod adresem:

```text
http://localhost:3000/api/posts
```

Aktualnie backend Express/MongoDB nie jest częścią działającego projektu frontendowego. Plik `src/server.ts` jest serwerem Angular SSR i domyślnie nasłuchuje na porcie `4000`, a nie na endpointach `/api/posts`.

Dlatego żądania Angulara zakończą się błędem `ECONNREFUSED`, dopóki osobny backend nie zostanie uruchomiony na porcie `3000`.

## 3. Uruchomienie projektu frontendowego

W katalogu projektu wykonaj:

```powershell
npm install
npm start
```

Następnie otwórz:

```text
http://localhost:4200
```

Budowa projektu produkcyjnego:

```powershell
npm run build
```

Testy:

```powershell
npm test -- --watch=false
```

## 4. Konfiguracja API

Adres API jest zdefiniowany w `src/app/services/data.service.ts`:

```typescript
private readonly url = 'http://localhost:3000/api/posts';
```

Serwis posiada dwa główne żądania:

```text
GET /api/posts
GET /api/posts/:id
```

Pierwsze zwraca listę postów, drugie jeden post o wskazanym identyfikatorze.

Oczekiwana struktura posta:

```json
{
  "id": "64549b5362f53f833c89f6ab",
  "title": "Post 1",
  "text": "Treść posta",
  "image": "https://example.com/obraz.jpg"
}
```

Lista postów:

```json
[
  {
    "id": "64549b5362f53f833c89f6ab",
    "title": "Post 1",
    "text": "Treść posta",
    "image": "https://example.com/obraz.jpg"
  }
]
```

## 5. Testowanie API w Postmanie

Postman testuje osobny backend. Nie uruchamia i nie zastępuje serwera API.

### Test pobrania wszystkich postów

1. Otwórz Postmana.
2. Wybierz metodę `GET`.
3. Wprowadź adres:

   ```text
   http://localhost:3000/api/posts
   ```

4. Otwórz zakładkę **Send**.
5. Oczekiwany status: `200 OK`.
6. Oczekiwane ciało odpowiedzi: tablica JSON.

### Test pobrania jednego posta

1. Wybierz metodę `GET`.
2. Wprowadź adres z identyfikatorem:

   ```text
   http://localhost:3000/api/posts/64549b5362f53f833c89f6ab
   ```

3. Oczekiwany status: `200 OK`.
4. Oczekiwane ciało odpowiedzi: jeden obiekt posta.

Jeżeli w Postmanie pojawia się `ECONNREFUSED`, backend nie działa lub nasłuchuje na innym porcie.

Jeżeli pojawia się błąd CORS tylko w przeglądarce, konfiguracja CORS musi zostać dodana do backendu:

```javascript
app.use(cors({
  origin: 'http://localhost:4200'
}));
```

Konfiguracja CORS nie należy do komponentu Angular.

## 6. Routing aplikacji

Routing znajduje się w `src/app/app.routes.ts`.

```typescript
export const routes: Routes = [
  { path: '', component: BlogHomeComponent },
  { path: 'blog/detail/:id', component: BlogItemDetailsComponent }
];
```

### Dostępne trasy

| Adres | Komponent | Zadanie |
| --- | --- | --- |
| `/` | `BlogHomeComponent` | strona główna, wyszukiwarka i lista postów |
| `/blog/detail/:id` | `BlogItemDetailsComponent` | szczegóły wskazanego posta |

`router-outlet` znajduje się w `src/app/app.html` i jest miejscem, w którym Angular wyświetla aktywny komponent routingu.

## 7. Komponenty i ich odpowiedzialność

### `App`

Plik: `src/app/app.ts`

Główny komponent aplikacji. Zawiera `RouterOutlet`, dzięki czemu możliwe jest wyświetlanie komponentów przypisanych do tras.

### `BlogHomeComponent`

Pliki:

- `src/app/components/blog-home/blog-home.component.ts`
- `src/app/components/blog-home/blog-home.component.html`

Odpowiada za stronę główną. Zawiera:

- komponent wyszukiwarki,
- aktualną frazę `filterText`,
- przycisk odświeżania,
- komponent `Blog`.

Przekazywanie danych następuje przez Input:

```html
<blog [filterText]="filterText"></blog>
```

Odbieranie danych z wyszukiwarki następuje przez Output:

```html
<app-search-bar (name)="getName($event)">
</app-search-bar>
```

Metoda `refreshPosts()` pobiera referencję do komponentu `Blog` za pomocą `@ViewChild` i wywołuje jego metodę `getAll()`.

### `SearchBarComponent`

Pliki:

- `src/app/components/search-bar/search-bar.component.ts`
- `src/app/components/search-bar/search-bar.component.html`

Odpowiada za:

- przechowywanie tekstu wyszukiwania,
- dwukierunkowe wiązanie `ngModel`,
- zapisywanie frazy do parametrów adresu URL,
- emitowanie frazy do `BlogHomeComponent`.

Input w szablonie:

```html
<input [(ngModel)]="filterText"
       (ngModelChange)="sendFilter()">
```

Mechanizm działa w następujący sposób:

1. Użytkownik wpisuje tekst.
2. Zmienna `filterText` jest aktualizowana przez `ngModel`.
3. Wywoływane jest `sendFilter()`.
4. W URL zapisuje się parametr `name`.
5. Emitowany jest event `name`.
6. `BlogHomeComponent` aktualizuje `filterText`.

Przykład adresu:

```text
http://localhost:4200/?name=baza
```

### `BlogComponent`

Pliki:

- `src/app/components/blog/blog.component.ts`
- `src/app/components/blog/blog.html`

Komponent pobiera listę postów przez `DataService` i przechowuje Observable w polu `items$`.

```typescript
ngOnInit(): void {
  this.getAll();
}

getAll(): void {
  this.items$ = this.service.getAll();
  this.cdr.markForCheck();
}
```

W ten sposób pipe `async` w szablonie tworzy subskrypcję, wykonuje żądanie HTTP i automatycznie aktualizuje widok.

Komponent używa również pipa `filter`, więc po zmianie `filterText` lista jest filtrowana bez ponownego żądania API.

### `BlogItem`

`BlogItem` jest kontenerem jednej karty posta. Wewnętrznie składa się z:

- `BlogItemImage`,
- `BlogItemText`.

Ta kompozycja pokazuje przekazywanie danych w dół hierarchii:

```text
BlogComponent
  -> BlogItem
      -> BlogItemImage
      -> BlogItemText
```

Dane `image`, `text` i `id` są przekazywane przez `@Input`.

### `BlogItemDetailsComponent`

Odpowiada za stronę szczegółów.

Przy inicjalizacji:

1. Odczytuje parametr `id` z adresu URL.
2. Wywołuje `DataService.getById(id)`.
3. Pobiera obraz i treść posta.
4. Aktualizuje wartości `signal`.

Przykład trasy:

```text
http://localhost:4200/blog/detail/64549b5362f53f833c89f6ab
```

## 8. Zastosowane zagadnienia Angulara

### Standalone Components

Komponenty mają:

```typescript
standalone: true
```

Nie są więc deklarowane w Angular module `NgModule`, a swoje zależności importują bezpośrednio przez `imports`.

### `@Input`

`@Input` przekazuje dane z komponentu nadrzędnego do dziecka.

Przykłady:

- `BlogHomeComponent` -> `BlogComponent`: `filterText`,
- `BlogComponent` -> `BlogItem`: `image`, `text`, `id`,
- `BlogItemText`: `text`, `id`.

### `@Output` i `EventEmitter`

`SearchBarComponent` wysyła dane do rodzica:

```typescript
@Output() name = new EventEmitter<string>();
```

Event jest emitowany po zmianie pola wyszukiwania:

```typescript
this.name.emit(this.filterText);
```

Rodzic odbiera event przez `(name)="getName($event)"`.

### `@ViewChild`

`@ViewChild(BlogComponent)` tworzy w rodzicu referencję do istniejącej instancji dziecka.

Dzięki temu przycisk odświeżania może wywołać publiczną metodę:

```typescript
this.blogComponent?.getAll();
```

### Serwisy i Dependency Injection

`DataService` jest serwisem HTTP dostępnym w całej aplikacji dzięki:

```typescript
@Injectable({
  providedIn: 'root'
})
```

Angular tworzy i dostarcza jego instancję do komponentów przez konstruktor.

### `HttpClient`

`HttpClient` służy do komunikacji HTTP:

```typescript
this.http.get<BlogPost[]>(this.url);
this.http.get<BlogPost>(`${this.url}/${encodeURIComponent(id)}`);
```

`HttpClient` został skonfigurowany w `app.config.ts` przez `provideHttpClient`.

### Observable i pipe `async`

`getAll()` zwraca RxJS `Observable<BlogPost[]>`.

Pipe `async`:

```html
items$ | async
```

wykonuje subskrypcję do Observable i odsubskrybuje ją automatycznie, gdy komponent zostanie zniszczony.

Nie trzeba ręcznie wykonywać `subscribe()` dla listy postów.

### Angular Zoneless / Change Detection

Projekt używa Angulara 22. W komponencie `BlogComponent` przypisywany jest nowy Observable, dlatego po odświeżeniu wywoływana jest:

```typescript
this.cdr.markForCheck();
```

W ten sposób Angular OnPush sprawdza komponent przy następnym cyklu detekcji zmian.

### Własny pipe `filter`

Plik `src/app/pipes/filter-text.pipe.ts`.

Pipe sprawdza, czy tekst posta zawiera wpisaną frazę:

```typescript
post.text.toLowerCase().includes(normalizedFilter)
```

Użycie:

```html
items$ | async | filter:filterText
```

Pipe jest niewrażliwy na wielkość liter.

### Własny pipe `summary`

Plik `src/app/pipes/summary-pipe.ts`.

Pipe skraca tekst do wskazanej liczby znaków i dodaje `...`.

Użycie:

```html
{{ text | summary:30 }}
```

### Dyrektywa `textFormat`

Plik `src/app/directives/text-format.directive.ts`.

Dyrektywa `[textFormat]` nasłuchuje zdarzenia `blur` i po opuszczeniu pola zmienia wpisany tekst na małe litery.

Zastosowanie:

```html
<input textFormat>
```

### `FormsModule` i `ngModel`

`FormsModule` umożliwia dwukierunkowe wiązanie formularza:

```html
[(ngModel)]="filterText"
```

Zmiana wartości jest automatycznie zapisana w polu komponentu i może zostać wysłana dalej.

### Query Params

Do zapamiętania wyszukiwania używany jest parametr `name`.

```typescript
this.router.navigate(['/'], {
  queryParams: { name: this.filterText?.toLowerCase() || null },
  replaceUrl: true
});
```

`replaceUrl: true` zastępuje bieżący wpis historii przeglądarki zamiast dodawać każdy znak jako osobny wpis.

### Angular `@for` i `@empty`

Nowa kontrola szablonu Angulara:

```html
@for (...) {
  ...
} @empty {
  <p>Brak wyników spełniających kryteria wyszukiwania</p>
}
```

Sekcja `@empty` jest renderowana, gdy filtrowana lista nie zawiera elementów.

### Signal

`BlogItemDetailsComponent` używa Angular Signals:

```typescript
public image = signal('');
public text = signal('');
```

Aktualizacja:

```typescript
this.image.set(res.image);
this.text.set(res.text);
```

W szablonie odczytanie wartości odbywa się przez:

```html
[src]="image()"
{{ text() }}
```

### Parametry ścieżki

Link szczegółów tworzy identyfikator posta:

```html
[routerLink]="['/blog/detail', id]"
```

Komponent szczegółów odczytuje go przez:

```typescript
this.route.paramMap.subscribe(params => {
  const id = params.get('id');
});
```

### Bootstrap

Bootstrap jest skonfigurowany globalnie w `angular.json`. Są używane m.in. klasy:

- `card`,
- `card-body`,
- `card-text`,
- `btn`,
- `btn-primary`,
- `form-control`.

## 9. Przepływ działania aplikacji

### Otworzenie strony głównej

1. Router otwiera `BlogHomeComponent`.
2. `BlogHomeComponent` tworzy `SearchBarComponent` i `BlogComponent`.
3. `BlogComponent` wywołuje `ngOnInit()`.
4. `ngOnInit()` wywołuje `getAll()`.
5. `DataService.getAll()` wykonuje `GET /api/posts`.
6. Backend zwraca listę postów.
7. Pipe `async` zapisuje wynik do widoku.
8. Pipe `filter` bezpośrednio przefiltrowuje listę, jeżeli `filterText` nie jest pusty.
9. Każdy post zostaje przekazany do `BlogItem`.

### Wpisanie frazy

1. `ngModel` aktualizuje `filterText` w pasku wyszukiwania.
2. `sendFilter()` zapisuje parametr `name` i emituje event.
3. `BlogHomeComponent.getName()` aktualizuje własny `filterText`.
4. `BlogComponent` otrzymuje nowy Input.
5. Pipe `filter` ponownie przetwarza listę.
6. Dla pustego wyniku renderuje się sekcja `@empty`.

### Kliknięcie przycisku odświeżania

1. `BlogHomeComponent.refreshPosts()` jest wywoływana przez `(click)`.
2. `@ViewChild` przekazuje referencję do `BlogComponent`.
3. Uruchamiana jest metoda `getAll()`.
4. Observable HTTP jest zastępowane nowym Observable.
5. `async` wykonuje ponownie subskrypcję i pobiera dane z backendu.
6. `markForCheck()` informuje Angular o wymaganym sprawdzeniu widoku.

### Przejście do szczegółów

1. `BlogItemText` tworzy link `/blog/detail/:id`.
2. Router aktywuje `BlogItemDetailsComponent`.
3. Komponent odczytuje parametr `id`.
4. `DataService.getById(id)` wykonuje żądanie do API.
5. Odpowiedź aktualizuje signal `image` i `text`.
6. Szablon szczegółów wyświetla dane.

## 10. Aktualny stan implementacji

### Zaimplementowane

- Routing strony głównej i szczegółów,
- router-outlet,
- `SearchBarComponent`,
- komunikacja `@Input`,
- komunikacja `@Output`,
- `ViewChild`,
- komponenty listy i karty posta,
- serwis `DataService`,
- `HttpClient`,
- pipe `async`,
- pipe filtrowania,
- pipe skracania tekstu,
- dyrektywa zmieniająca tekst na małe litery,
- query params,
- przycisk odświeżania,
- komunikat pustego wyniku,
- `Signal`,
- SSR/Express Angular.

### Brakujące do pełnego działania MEAN

- działający osobny serwer REST,
- endpoint `GET /api/posts`,
- endpoint `GET /api/posts/:id`,
- baza MongoDB lub dostarczone dane testowe,
- model danych po stronie backendu,
- CORS po stronie backendu,
- uruchomienie backendu na porcie `3000`.

### Dodatkowy plik pomocniczy

W repozytorium istnieje `src/app/services/data.ts` z lokalną tablicą przykładowych postów i serwisem o tej samej nazwie `DataService`.

Obecne komponenty importują `data.service.ts`, a nie `data.ts`. Plik `data.ts` nie jest aktualnie używany i powinien być usunięty, zastąpiony implementacją HTTP albo traktowany jako wycofany przykład danych lokalnych.

## 11. Najczęstsze błędy

### `ECONNREFUSED`

Treść błędu:

```text
Http failure response for http://localhost:3000/api/posts: 0 undefined
```

Znaczenie: nie działa serwer backendu na porcie `3000`.

Rozwiązanie:

1. Uruchom osobny backend.
2. Sprawdź endpoint w Postmanie.
3. Upewnij się, że backend nasłuchuje na porcie `3000`.

### `Cannot find module 'cors'`

Oznacza, że próbowano uruchomić CORS w projekcie Angular jako pakiet backendowy.

Rozwiązanie: zainstalować i skonfigurować `cors` w osobnym serwerze Express:

```powershell
npm install cors
```

Nie instalować takiej konfiguracji wewnątrz komponentu Angular.

### `refreshPosts is not a function`

Metoda została wcześniej użyta w szablonie, ale nie istniała w TypeScript komponentu.

Obecny stan zawiera metodę:

```typescript
refreshPosts(): void
```

### Brak danych na stronie

Sprawdź kolejność:

1. backend działa na `3000`,
2. endpoint zwraca dane w Postmanie,
3. dane mają pola `id`, `text` i `image`,
4. Angular działa na `4200`,
5. konfiguracja CORS pozwala na `http://localhost:4200`.

### Komunikat o braku wyników

Sekcja `@empty` pojawia się, gdy pipe `filter` zwróci pustą tablicę.

Nie oznacza to błędu HTTP. Służy wyłącznie do informowania o braku postów pasujących do wpisanej frazy.

## 12. Testy

Projekt zawiera testy jednostkowe dla:

- `App`,
- `BlogComponent`,
- `BlogHomeComponent`,
- `BlogItem`,
- `BlogItemImage`,
- `BlogItemText`,
- `BlogItemDetailsComponent`,
- `SearchBarComponent`,
- `FilterTextPipe`,
- `SummaryPipe`,
- `TextFormatDirective`,
- `DataService`.

Aktualny zakres testów można uruchomić:

```powershell
npm test -- --watch=false
```
