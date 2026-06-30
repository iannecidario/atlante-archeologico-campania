# Atlante Archeologico Interattivo della Campania

Applicazione web statica per esplorare il patrimonio archeologico della Campania attraverso una mappa interattiva Leaflet, con ricerca, filtri combinabili, timeline storica, popup e schede di dettaglio.

Il progetto e pronto per essere pubblicato su GitHub Pages senza processi di build, dipendenze npm o framework JavaScript.

## Struttura

```text
atlante-archeologico-campania/
  index.html
  README.md
  LICENSE
  css/
    style.css
    variables.css
  js/
    app.js
    map.js
    sidebar.js
    popup.js
    filters.js
    search.js
    legend.js
    ui.js
  data/
    campania.geojson
  images/
    logo.svg
    hero.jpg
  icons/
  photos/
```

## Pubblicazione su GitHub Pages

1. Caricare la cartella `atlante-archeologico-campania/` nel repository GitHub.
2. Aprire le impostazioni del repository.
3. In `Pages`, scegliere il branch di pubblicazione e la cartella che contiene `index.html`.
4. Salvare: l'applicazione non richiede build.

## Aggiungere Nuovi Siti

I dati sono in `data/campania.geojson`. Per aggiungere un sito, inserire una nuova `Feature` con geometria `Point` e proprieta coerenti con quelle esistenti:

- `nome`
- `descrizioneBreve`
- `descrizioneEstesa`
- `provincia`
- `comune`
- `coordinate`
- `periodoStorico`
- `tipologia`
- `fotografia`
- `enteGestore`
- `linkUfficiale`
- `fonti`
- `paroleChiave`
- `unesco`, `parcoArcheologico`, `museo`, `areaArcheologica`

La mappa, i filtri e la ricerca si aggiornano automaticamente leggendo il GeoJSON.

## Aggiungere Fotografie

Inserire immagini utilizzabili nella cartella `photos/` e valorizzare il campo `fotografia`, ad esempio:

```json
"fotografia": "photos/pompei.jpg"
```

Usare solo fotografie ufficiali o con licenza compatibile, mantenendo le attribuzioni richieste dalla fonte.

## Aggiungere Nuove Regioni

L'architettura e pensata per leggere dataset GeoJSON esterni. Per estendere l'atlante, creare un nuovo file nella cartella `data/` con la stessa struttura di `campania.geojson`; il codice JavaScript potra essere puntato al nuovo file senza cambiare il modello dati.

## Fonti e Attribuzioni

I contenuti descrittivi nel dataset sono basati su fonti istituzionali indicate nel campo `fonti` di ogni sito.

Leaflet e distribuito con licenza BSD-2-Clause. Le mappe di base sono fornite da OpenStreetMap contributors e richiedono attribuzione visibile, gia inclusa nel controllo Leaflet.

## Licenza

Il codice sorgente e distribuito con licenza MIT. Testi, immagini e dati rimangono soggetti alle licenze e condizioni delle rispettive fonti istituzionali.
