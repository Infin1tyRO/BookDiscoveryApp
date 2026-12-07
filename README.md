# Book Discovery App

Aplicatie web pentru cautarea cartilor in Open Library si pentru gestionarea unei liste personale de lectura.

## Functionalitati

- Cautare dupa titlu, autor sau subiect, cu validarea formularului
- Rezultate cu coperta, autori, anul primei aparitii si numarul de editii
- Valori de rezerva cand lipsesc coperta, autorii sau anul
- Paginare, cu parametrii cautarii pastrati in URL
- Pagina de detalii cu descriere, subiecte si lista de editii
- Lista personala cu statusurile Vreau sa citesc, Citesc si Terminata
- Nota (1-5 stele) si notite private pentru fiecare carte din lista
- Pagina Cartile mele, cu filtrare dupa status
- Stari de incarcare, eroare si lista goala
- Pagina pentru rute inexistente

## Tehnologii

- React si Vite
- React Router
- Material UI

## Rulare

Este necesar Node.js.

```
npm install
npm run dev
```

Aplicatia porneste la `http://localhost:5173`.

## Scripturi

| Comanda | Descriere |
| --- | --- |
| `npm run dev` | porneste serverul de dezvoltare |
| `npm run build` | creeaza versiunea de productie in `dist` |
| `npm run preview` | porneste versiunea de productie local |
| `npm run lint` | verifica codul cu Oxlint |

## Structura

```
src/
  api.js               adrese Open Library si transformarea datelor
  library.js           statusuri si reducer pentru lista personala
  theme.js             tema Material UI
  context/             LibraryContext
  hooks/               useFetch si useLocalStorage
  components/          componente refolosibile
  pages/               paginile aplicatiei
docs/plan.md           planul proiectului
```

## Sursa datelor

[Open Library API](https://openlibrary.org/developers/api), fara cheie de acces:

- `search.json` pentru cautare
- `works/{id}.json` pentru detalii
- `works/{id}/editions.json` pentru editii
- `covers.openlibrary.org` pentru coperti

Raspunsurile sunt transformate in `src/api.js` intr-un model intern mai mic.

## Limitari

- Lista personala este salvata doar in `localStorage`, in browserul curent.
- Paginarea este limitata la primele 100 de pagini de rezultate.
- Pe pagina de detalii autorii si anul apar doar daca se ajunge din rezultate sau daca cartea este in lista personala.
- Unele carti nu au descriere, coperta sau informatii despre editii.
