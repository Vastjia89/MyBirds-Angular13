# **MyBirds**

MyBirds è un mini e-commerce frontend sviluppato in Angular 13, ispirato al sito Allbirds.
Il progetto utilizza FakeStoreAPI per simulare un flusso reale di prodotti, categorie e interazioni tipiche di un e-commerce moderno.

L’obiettivo principale è dimostrare la comprensione dei concetti fondamentali di Angular: componenti, servizi, routing, gestione dei dati e struttura del progetto.

## **Obiettivi del progetto**

- Dimostrare l’uso corretto di Angular 13

- Consumare dati da una API REST

- Strutturare un progetto scalabile e ordinato

- Gestire routing, query parameters e filtri

- Implementare componenti riutilizzabili

- Curare UX e responsive design senza framework esterni

## 📸 **Screenshots**
![Logo](screenshots/logo.png)

![Home page](screenshots/navbar+hero.png )

![Lista prodotti](screenshots/prodotti.png)

![Filtri prodotti](screenshots/prodotti+filtri.png)

![Carrello](screenshots/carrello.png)

![Footer e Contatti](screenshots/footer+contatti.png)

![VSCode](screenshots/vscode.png)

## **Tecnologie utilizzate**

- Angular 13

- TypeScript

- SCSS

- FakeStoreAPI

- Angular Router

- HttpClient

## **Struttura del progetto**
```
src/app
│
├── core
│   └── services
│       ├── products.service.ts
│       └── cart.service.ts
│
├── models
│   └── product.model.ts
│
├── pages
│   ├── home
│   └── products
│
├── shared
│   └── components
│       ├── header
│       ├── footer
│       ├── product-grid
│       └── filters-sidebar
│
└── app-routing.module.ts
```

### **Motivazione della struttura**

- core/ → logica di business e servizi

- models/ → tipizzazione dei dati

- pages/ → pagine principali

- shared/ → componenti riutilizzabili

## **API utilizzata**

**FakeStoreAPI** --> https://fakestoreapi.com

*Utilizzata per:*

- recuperare la lista dei prodotti

- recuperare le categorie

- simulare un e-commerce reale

Le chiamate API sono centralizzate in un service, evitando logica HTTP nei componenti.

## **Componenti principali**
**Header**

- Navigazione principale

- Ricerca prodotti

- Comunicazione con la pagina Products tramite query params

**Home**

- Hero section con immagine di background

- Call To Action verso lo shop

- Sezione “Best Sellers”

**Products**

- Visualizzazione prodotti

- Applicazione filtri

- Navigazione verso il dettaglio prodotto

**Filters Sidebar**

- Ricerca testuale

- Categoria

- Prezzo minimo / massimo

- Rating minimo

### **Gestione dei dati**

- I dati vengono recuperati tramite ProductsService

I componenti ricevono i dati tramite @Input

- Le azioni vengono comunicate tramite @Output ed EventEmitter

- I filtri sono applicati lato frontend

### **Routing**

- Il progetto utilizza Angular Router per:

- navigare tra Home e Products

- gestire parametri tramite URL (queryParams)

- mantenere lo stato della ricerca

### **Stile e layout**

- SCSS per singolo componente

- Layout realizzato con Flexbox

- Hero con background-image e overlay

- Design responsive con media queries

- Nessun framework CSS esterno

### **Warning TypeScript**

Durante lo sviluppo sono presenti warning relativi a:

baseUrl

moduleResolution=node10

Questi warning sono legati a future versioni di TypeScript (7.0) e non impattano Angular 13, che utilizza TypeScript 4.x.
Il progetto compila ed esegue correttamente.

### **Avvio del progetto**
*Installazione dipendenze*

```
npm install
```

*Avvio server di sviluppo*
```
ng serve
```

*Aprire il browser su:*
```
http://localhost:4200
```

### **Conclusione**

MyBirds è un progetto didattico che dimostra:

capacità di strutturare un’app Angular

utilizzo di componenti, servizi e routing

consumo di API REST

attenzione a UX, layout e organizzazione del codice

Il progetto è pensato come base estendibile per funzionalità future.