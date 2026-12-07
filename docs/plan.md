# Plan - Book Discovery App

## Scop

O aplicatie web in care utilizatorul cauta carti in Open Library, vede detaliile lor si isi tine o lista personala de lectura (Vreau sa citesc, Citesc, Terminata), cu nota si notite private salvate in localStorage.

## Tehnologii

- React + Vite
- React Router
- Material UI
- Open Library API (fara cheie)
- localStorage pentru lista personala

## Rute

| Ruta | Pagina | Continut |
| --- | --- | --- |
| `/` | Cautare | formular de cautare (titlu, autor, subiect), rezultate, paginare |
| `/book/:id` | Detalii carte | coperta, descriere, subiecte, editii, status, nota si notite |
| `/my-books` | Cartile mele | lista personala filtrata dupa status |
| `*` | Pagina negasita | mesaj si link inapoi |

## Componente

- `Layout` - AppBar cu navigare si `Outlet`
- `SearchForm` - formular controlat cu validare
- `BookCard` - card refolosibil pentru o carte (primeste cartea prin props)
- `BookList` - grila de carti
- `StatusSelect` - alegerea statusului de lectura
- `NoteForm` - formular pentru nota si notite
- `StatusMessage` - stari de incarcare, eroare si lista goala

## Date

Raspunsurile de la Open Library sunt transformate intr-un model intern mai mic:

```
{ id, title, authors, year, coverId, editionCount }
```

Endpoint-uri folosite:

- `https://openlibrary.org/search.json?title=...&page=...&limit=...`
- `https://openlibrary.org/works/{id}.json`
- `https://openlibrary.org/works/{id}/editions.json`
- `https://covers.openlibrary.org/b/id/{coverId}-M.jpg`

Daca lipsesc coperta, autorii sau anul se afiseaza valori de rezerva.

## Stare

- Hook-uri custom: `useFetch` (incarcare, eroare, date) si `useLocalStorage`.
- `LibraryContext` cu `useReducer` pentru lista personala: adaugare, schimbare status, nota, notite, stergere.
- Parametrii cautarii (text, tip, pagina) sunt pastrati in URL cu `useSearchParams`.

## Pasi

1. Proiect Vite, Material UI, React Router si tema
2. Rute, layout si pagina negasita
3. Model intern si hook `useFetch`
4. Cautare cu validare si paginare
5. Pagina de detalii
6. `useLocalStorage` si `LibraryContext`
7. Status, nota si notite
8. Pagina Cartile mele
9. README si verificari finale (`npm install`, `npm run dev`, `npm run build`)

## Limitari asumate

- Fara backend si fara autentificare.
- Datele personale exista doar in browserul curent.
