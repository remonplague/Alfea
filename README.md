# Alfea · Fate GDR

Skin e motore del forum **Alfea** su ForumFree: [alfeaprovegdr.forumfree.it](https://alfeaprovegdr.forumfree.it).
GDR play by forum ispirato a *Fate: The Winx Saga*, quattro anni dopo la serie: storia, personaggi e sistema (*Forgiati nel Fato*, hack di Forged in the Dark) sono originali.
Codice di Skylark. Il forum carica i file da qui tramite jsDelivr, sempre con il codice di un commit preciso.

Il prototipo da cui nasce è in [remonplague/Prototipi](https://github.com/remonplague/Prototipi/tree/main/alfea).

## L'idea: Alfea è una serie

- **Profili**: si entra scegliendo la propria magia ("Chi entra ad Alfea?"). Il colore del sito, quello che si vede nei luoghi e le particelle sul poster cambiano con l'elemento.
- **Il poster**: cinque fate in prima pagina, ognuna nel colore del suo elemento. Passandoci sopra si trasformano e aprono le ali.
- **La sigla**: immagini, effetti di luce e una colonna sonora generata nel browser (niente file audio), con il tasto per togliere l'audio.
- **Gli episodi**: ogni giocata è un episodio della Stagione III, numerato in ordine di apertura (3×01, 3×02…).
- **Le righe**: Continua a giocare, la Top 10 delle giocate, il cast (dalle schede approvate), la Dimensione Magica, Nelle puntate precedenti, Prossimamente, Dietro le quinte, la Cronaca con gli Orologi.
- **I luoghi**: ogni sezione di gioco si apre come la scheda di una serie, con "Cosa vede la tua magia" e l'elenco degli episodi girati lì.

## I file

| File | Che cosa fa |
| --- | --- |
| `alf-boot.js` | Si carica per primo: il colore della magia e le porte chiuse (chi non ha un account vede solo la Barriera). |
| `alf.css` | Tutta la grafica (quella del prototipo, racchiusa in `.alf`, più la cornice di ForumFree). |
| `alf.js` | Tutto il resto: barra, profili, prima pagina, sigla e musica, luoghi, episodi, post, schede, tiri, Biblioteca e Grimorio. |
| `src/` | I sorgenti. |
| `tools/build.py` | `python3 tools/build.py <commit>` rifà `alf.js`, `alf.css`, `alf-boot.js` e il riquadro "in cima". |
| `forumfree/` | I riquadri HTML ("in cima", "homepage"), le due pagine e la base di "Colori e stili". |

## Come si aggiorna

1. Cambiare i sorgenti, poi `python3 tools/build.py` e caricare `alf.js`, `alf.css`, `alf-boot.js` qui.
2. Copiare il codice del nuovo commit nel riquadro "in cima" di ForumFree (Codice HTML), al posto di quello vecchio: compare quattro volte.
3. Poster, puntate precedenti, evento e Orologi della Cronaca si cambiano nel riquadro "homepage", senza toccare il codice.

## Scrivere

- **La scheda** (sezione Schede in revisione, poi Schede approvate) si scrive riga per riga, `Campo: valore`:
  `Nome`, `Elemento` (Fuoco, Acqua, Terra, Aria, Mente, Luce, Specialista), `Via`, `Anno`, `Origine`, `Emozione`, `Suite`, `Trasformazione` (Scintilla, Ali, Incanto),
  `Prestavolto` (indirizzo dell'immagine), `Pensiero` (lo legge solo chi è della Mente), `Voce` (la sente solo chi è dell'Aria),
  `Intuito`, `Prodezza`, `Animo` (azioni con i pallini: `Studiare 1, Scrutare 2, ...`), `Stress`, `Fiamma`, `Abilità`, `Legami` (`+ Nome: perché`), `Rifugio`, `Storia`.
- **Nei post di gioco** il codice `[pg:numero della scheda]` mette ritratto e numeri del personaggio accanto al post (lo inserisce da solo il pulsante "Scrivi come").
- **I tiri**: `[tira 3d Evocare rischiosa standard]`. Il risultato dipende dal messaggio: è uguale per tutti e non cambia se il post viene modificato.
- **Il primo post di un episodio** può avere `Momento: Coprifuoco` e `Orologio: 1/4 Nome` (la barra di avanzamento in prima pagina).

## Le porte chiuse

Finché lo staff non decide altrimenti, tutte le sezioni sono invisibili e chiuse a utenti e visitatori. Chi non ha un account vede solo la schermata della Barriera.

## Regole

- Solo codice: niente immagini o file pesanti. Foto da Unsplash (licenza Unsplash) e icone da tumblr, caricate dal loro sito; i prestavolti li scelgono i giocatori.
- Niente password, chiavi o dati privati: il progetto è pubblico.
- Le pubblicità e i crediti di ForumFree non vengono toccati.

---
GDR amatoriale e non ufficiale. *Fate: The Winx Saga* e *Winx Club* appartengono ai rispettivi proprietari.
