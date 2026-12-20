/* Alfea - Fate GDR (alfeaprovegdr.forumfree.it). Skin e motore, codice di Skylark. Storia, personaggi e sistema originali.
   Fate: The Winx Saga appartiene ai rispettivi proprietari. Foto: Unsplash e prestavolti dei giocatori. */
(function () {
"use strict";
if (window.__ALFEA__) return; window.__ALFEA__ = 1;
/* ================= DATI ================= */
const EL={
 fuoco:{n:'Fuoco',c:'#ff6a2b',rgb:'255,106,43',d:'Calore, fiamma, combustione. La magia più istintiva e la più difficile da trattenere.',perk:'La nebbia si dirada al tuo passaggio e lascia braci.'},
 acqua:{n:'Acqua',c:'#2fb8ff',rgb:'47,184,255',d:'Fluidi, maree, il sangue nelle vene. Guarisce e annega con lo stesso gesto.',perk:'Lasci gocce nella nebbia. Sul lago senti qualcosa respirare.'},
 terra:{n:'Terra',c:'#4fd27a',rgb:'79,210,122',d:'Piante, pietra, crescita. La magia più paziente, quella che ricorda.',perk:'Dove passi cadono foglie. Le serre fioriscono anche a dicembre.'},
 aria:{n:'Aria',c:'#9fd8ff',rgb:'159,216,255',d:'Vento, suono, respiro. Porta le voci lontano, e le toglie.',perk:'Il tuo vento spazza la nebbia più lontano di tutti.'},
 mente:{n:'Mente',c:'#b07cff',rgb:'176,124,255',d:'Emozioni, pensieri, ricordi. Sente ciò che gli altri nascondono.',perk:'Nei Nuovi arrivi senti cosa pensano i personaggi.'},
 luce:{n:'Luce',c:'#ffd34d',rgb:'255,211,77',d:'Luce, riflesso, illusione. Rivela e acceca.',perk:'Sopra il lago, nel Bosco e ad Aster Dell ci sono frasi scritte nella nebbia. Cercale.'},
 spec:{n:'Specialista',c:'#d5dee1',rgb:'213,222,225',d:'Nessuna magia: spada, arco, strategia e sangue freddo.',perk:'Niente magia: porti una lanterna e cammini dove le fate non guardano.'},
 sangue:{n:'Sangue',c:'#e2394f',rgb:'226,57,79',d:'La magia che prende invece di creare.',perk:'Hai pronunciato la parola proibita. La Congrega del Vespro ti ha notato.'}
};
const VIE=[
 {id:'fuoco',n:'Fata del Fuoco',p:'Per chi brucia prima di pensare.',a:[['Fiamma viva','Quando Evochi per distruggere o incendiare, puoi segnare 1 Fiamma per avere effetto Grande.'],['Brace','Il freddo e l\'acqua non ti feriscono come gli altri: riduci di 1 i danni che ti causano.'],['Furia lucida','Se la tua Rabbia è accesa, +1 dado a Combattere e Comandare.']]},
 {id:'acqua',n:'Fata dell\'Acqua',p:'Per chi tiene insieme gli altri.',a:[['Corrente','Evochi sui liquidi, anche nel corpo: curi 1 livello di danno a chi tocchi, segnando 1 Stress.'],['Sotto la superficie','Respiri sott\'acqua e senti tutto ciò che l\'acqua tocca.'],['Risacca','Quando resisti a un colpo fisico, +1 dado.']]},
 {id:'terra',n:'Fata della Terra',p:'Per chi resta quando gli altri scappano.',a:[['Verde','Le piante ti obbediscono: crescono, legano, nascondono.'],['Erborista','+1 dado a Distillare. Nel tempo libero prepari un rimedio gratis.'],['Radice','Nessuno ti sposta né ti atterra contro la tua volontà. 1 armatura speciale.']]},
 {id:'aria',n:'Fata dell\'Aria',p:'Per chi non sta mai fermo.',a:[['Corrente ascensionale','Salti, plani, spingi via cose e persone con il vento.'],['Messaggera','Porti voci e suoni lontano, o li fai sparire da una stanza.'],['Senza fiato','Togli l\'aria a un nemico. Effetto Grande, ma segni 2 Fiamma.']]},
 {id:'mente',n:'Fata della Mente',p:'Per chi sente troppo.',a:[['Empatia','Senti le emozioni di chi ti sta vicino: +1 dado a Sintonizzare e Persuadere.'],['Voce interiore','Parli nella mente dei membri della tua Suite, a qualsiasi distanza dentro la Barriera.'],['Muro','+1 dado per resistere a intrusioni, paura e controllo mentale.']]},
 {id:'luce',n:'Fata della Luce',p:'Per chi vuole vedere la verità, e farla vedere.',a:[['Lume','La tua luce rivela illusioni, inchiostri nascosti e rune.'],['Abbaglio','Accechi chi hai davanti. Contro i Bruciati, effetto Grande.'],['Prisma','Pieghi la luce e sparisci per un momento: segni 1 Fiamma.']]},
 {id:'spec',n:'Specialista',p:'Per chi combatte senza magia, e non per questo vale meno.',a:[['Addestramento di Alfea','Hai 1 armatura in più e una casella di Stress extra.'],['Arsenale','Scegli un\'arma d\'eccellenza (spada, arco, lancia, scudo): +1 effetto quando la usi.'],['Al tuo fianco','Quando proteggi una fata della tua Suite, riduci di 1 il danno che subisce.']],x:'Non possono Evocare e non hanno Fiamma: in cambio partono con un pallino in più.'},
 {id:'sangue',n:'Strega di Sangue',p:'Via proibita: si sblocca solo su richiesta allo staff.',a:[['Prendere','Toccando una fata le sottrai magia: +1 dado al tuo prossimo tiro, lei segna 2 Stress e la tua Suite 1 Sospetto.'],['Patto','Una volta per topic paghi con un Danno invece che con lo Stress.'],['Falce rovesciata','Riconosci i segni della Congrega e chi li porta.']]}
];
const VIA=k=>VIE.find(v=>v.id===k)||{n:(EL[k]||{}).n||'',p:'',a:[]};
const STYPES=[['Sentinelle','Pattugliano la Barriera e il Bosco. +1 dado a Rintracciare durante le pattuglie; guadagnano Fama tornando con delle prove.'],['Custodi','Inseguono segreti: la Biblioteca, Aster Dell, il Coro. Un indizio in più ogni volta che la Suite studia insieme.'],['Corte','Giocano alla politica dei Regni dentro Alfea. Partono con un Legame in più con una fazione.'],['Ribelli','Feste al lago, contrabbando dal Primo Mondo, il coprifuoco come sport. Il Sospetto sale di uno in meno.']];
const SUITES=[
 {id:'faro',n:'Suite del Faro',t:'Sentinelle',m:['rhea','caspian','noor'],x:1,fama:3,sos:4},
 {id:'oro',n:'Suite d\'Oro',t:'Corte',m:['seren'],x:3,fama:5,sos:1},
 {id:'pagina',n:'I Custodi della Pagina',t:'Custodi',m:['tobias'],x:2,fama:2,sos:3},
 {id:'ventitre',n:'Suite Ventitré',t:'Ribelli',m:['ilya'],x:4,fama:4,sos:7}
];
const PG={
 rhea:{tr:0,n:'Rhea Calloway',el:'fuoco',a:'II anno',o:'Changeling, cresciuta a Genova',e:'Rabbia',suite:'faro',
  az:{Studiare:1,Scrutare:1,Rintracciare:2,Distillare:0,Combattere:2,Sgattaiolare:1,Manovrare:1,Spezzare:1,Evocare:3,Persuadere:0,Comandare:1,Sintonizzare:0},st:4,fi:1,ab:[0,2],
  rif:'Correre lungo il lago all\'alba con le cuffie a tutto volume, finché il fuoco non si calma.',
  lg:[['Caspian Thorne','+','Le copre le spalle. Lei non gliel\'ha mai chiesto.'],['Seren Aldaine','-','Principessina di corte. Forse.'],['Isla Merrow','+','Le ha insegnato a respirare quando bruciava.']],
  bio:'Cresciuta a Genova da due genitori che non erano i suoi, Rhea ha scoperto il fuoco a diciassette anni incendiando per sbaglio la cucina di un ristorante sul porto. Ad Alfea è arrivata arrabbiata e ci è rimasta per testardaggine. È l\'unica della sua suite a capire le parole nel canto della Barriera, e non l\'ha detto a nessuno.',
  th:'Se la Barriera canta, perché io capisco le parole?'},
 caspian:{tr:-1,n:'Caspian Thorne',el:'spec',a:'III anno',o:'Eraklyon, figlio di un ufficiale della Guardia',e:'Nessuna, è uno Specialista',suite:'faro',
  az:{Studiare:1,Scrutare:2,Rintracciare:1,Distillare:0,Combattere:3,Sgattaiolare:1,Manovrare:2,Spezzare:1,Evocare:0,Persuadere:0,Comandare:1,Sintonizzare:0},st:2,fi:0,ab:[0,2],
  rif:'Lucidare la spada di suo padre, sempre la stessa lama, sempre alle tre di notte.',
  lg:[['Rhea Calloway','+','Brucia troppo in fretta. Qualcuno deve restarle accanto.'],['Capitano Corvin Hale','+','Il suo modello. Il suo incubo.'],['Seren Aldaine','-','Solaria si è già comprata mezza Eraklyon. Lui non è in vendita.']],
  bio:'Terzo figlio di un ufficiale della Guardia di Eraklyon, Caspian è arrivato ad Alfea perché i primi due erano già impegnati a deludere il padre. È il miglior spadaccino del terzo anno e il peggiore a mentire. Non sa nuotare: è l\'unica cosa che lo spaventa più dei Muti.',
  th:'Non dirle che ho paura del lago.'},
 seren:{tr:1,n:'Seren Aldaine',el:'luce',a:'II anno',o:'Solaria, figlia di una dama di corte',e:'Orgoglio',suite:'oro',
  az:{Studiare:1,Scrutare:2,Rintracciare:0,Distillare:0,Combattere:0,Sgattaiolare:1,Manovrare:1,Spezzare:0,Evocare:2,Persuadere:2,Comandare:1,Sintonizzare:1},st:1,fi:0,ab:[0,2],
  rif:'Le terme del castello, da sola, con una lettera di sua madre che non ha il coraggio di aprire.',
  lg:[['Lady Corisande Vey','+','Madrina, Osservatrice, la persona che le ha chiesto di spiare la Preside.'],['Rhea Calloway','-','Una Changeling che si crede più brava di lei. Forse lo è.'],['Ilya Varen','+','L\'unico che la fa ridere senza volere niente in cambio.']],
  bio:'Nata a corte e cresciuta tra gli specchi, Seren è arrivata ad Alfea con sei bauli e un incarico segreto: riferire a Lady Vey ogni passo della Preside. Brillante e gelida in pubblico, disastrosa in privato. Quando si arrabbia la sua luce rivela cose che nessuno le ha chiesto di vedere.',
  th:'Mia madre mi ha mandata qui a spiare la Preside. Non lo farò. Forse.'},
 noor:{tr:0,n:'Noor Haddad',el:'mente',a:'I anno',o:'Changeling, cresciuta a Marsiglia',e:'Paura',suite:'faro',
  az:{Studiare:2,Scrutare:1,Rintracciare:0,Distillare:1,Combattere:0,Sgattaiolare:1,Manovrare:0,Spezzare:0,Evocare:1,Persuadere:1,Comandare:0,Sintonizzare:1},st:3,fi:2,ab:[0],
  rif:'Disegnare le facce di chi sente, per ricordarsi che sono persone e non rumore.',
  lg:[['Rhea Calloway','+','La prima che non l\'ha guardata come una stranezza.'],['Preside Maren Ashcombe','-','Anche lei è della Mente. Noor non riesce a sentirla, e questo la terrorizza.'],['Isla Merrow','+','Non l\'ha mai conosciuta. Ma la sente sognare.']],
  bio:'Fino a settembre Noor pensava di avere un disturbo d\'ansia. Poi ha sentito il cuore della sua coinquilina fermarsi un secondo prima che svenisse, ed è arrivata la lettera di Alfea. Sente tutto: battiti, paure, desideri. Da tre notti sente anche qualcosa sotto il lago.',
  th:'Sento ventuno battiti in questa stanza. Siamo in venti.'},
 tobias:{tr:0,n:'Tobias Fenn',el:'terra',a:'III anno',o:'Linphea, villaggio degli alberi',e:'Speranza',suite:'pagina',
  az:{Studiare:2,Scrutare:1,Rintracciare:1,Distillare:2,Combattere:1,Sgattaiolare:0,Manovrare:0,Spezzare:1,Evocare:2,Persuadere:1,Comandare:0,Sintonizzare:1},st:0,fi:1,ab:[1,0],
  rif:'Le serre di notte, a parlare con le piante come faceva sua nonna.',
  lg:[['Ilya Varen','+','Il suo coinquilino. Un disastro. Il suo disastro.'],['Ottilie Wren','+','La bibliotecaria gli ha prestato un libro che non dovrebbe esistere.'],['Lady Corisande Vey','-','Solaria ha comprato metà delle foreste di Linphea. Lui non lo dimentica.']],
  bio:'Figlio di coltivatori di Linphea, cresciuto in una casa costruita dentro un albero, Tobias è il primo della famiglia a studiare ad Alfea. Calmo, grande, con le mani sempre sporche di terra. Da due settimane le piante delle serre fioriscono fuori stagione e crescono tutte nella stessa direzione: verso il lago.',
  th:'Le serre fioriscono a dicembre. Non è normale. Non è nemmeno brutto.'},
 ilya:{tr:1,n:'Ilya Varen',el:'aria',a:'I anno',o:'Eraklyon, porto di Vessa',e:'Amore',suite:'ventitre',
  az:{Studiare:0,Scrutare:1,Rintracciare:1,Distillare:0,Combattere:1,Sgattaiolare:2,Manovrare:2,Spezzare:0,Evocare:2,Persuadere:2,Comandare:0,Sintonizzare:0},st:5,fi:1,ab:[1,0],
  rif:'Il tetto della torre est, dove il segnale del telefono arriva per tre minuti a notte.',
  lg:[['Tobias Fenn','+','Coinquilino, alibi, cuscino.'],['Seren Aldaine','+','La fa ridere. Lei finge di no.'],['Capitano Corvin Hale','-','Lo ha sorpreso due volte fuori dopo il coprifuoco. La terza sarà un Richiamo.']],
  bio:'Figlio di pescatori del porto di Vessa, Ilya ha scoperto l\'Aria saltando da una scogliera per una scommessa: non è mai atterrato. Ad Alfea da tre mesi, conosce già ogni passaggio segreto, ogni guardia e ogni modo di sparire. Ha rubato la chiave della Biblioteca per una ragione che non dice a nessuno.',
  th:'Ho rubato la chiave della Biblioteca. Domani la rimetto. Forse.'},
 isla:{tr:1,n:'Isla Merrow',el:'acqua',a:'II anno',o:'Andros, figlia di Cordelia Merrow del Coro',e:'Dolore',suite:'faro',npc:'Scomparsa',
  az:{Studiare:2,Scrutare:1,Rintracciare:1,Distillare:1,Combattere:0,Sgattaiolare:1,Manovrare:2,Spezzare:0,Evocare:3,Persuadere:0,Comandare:0,Sintonizzare:2},st:0,fi:3,ab:[0,1],
  rif:'Nuotare nel lago prima dell\'alba, quando nessuno guarda.',
  lg:[['Rhea Calloway','+','Le ha insegnato a respirare quando bruciava.'],['Cordelia Merrow','+','Sua madre, una delle nove del Coro.'],['Preside Maren Ashcombe','-','Le ha mentito. Isla lo sapeva.']],
  bio:'Nata ad Andros, il regno dei mari, figlia di una delle fate che hanno ritessuto la Barriera. Calma, testarda, la migliore nuotatrice di Alfea. La notte del 2 dicembre è uscita dalla sua stanza scalza e non è più tornata. Le sue impronte bagnate finiscono sul pontile.',
  th:'Non sono scappata. Sono scesa a cercarla.'}
};
const FAC=[
 {n:'La Presidenza di Alfea',l:'Preside Maren Ashcombe',c:'Il coprifuoco di ferro',seg:6,f:4},
 {n:'La Corona di Solaria',l:'Lady Corisande Vey, l\'Osservatrice',c:'Commissariare Alfea',seg:8,f:4},
 {n:'Fonte Rossa',l:'Capitano Corvin Hale',c:'Pattuglie oltre la Barriera',seg:6,f:2},
 {n:'Torre Nuvola',l:'Rettrice Ysolde Graymere',c:'Riabilitare le streghe',seg:8,f:3},
 {n:'Il Coro dei Dodici',l:'Nove superstiti, tra cui Cordelia Merrow',c:'Ritessere la Barriera',seg:8,f:1},
 {n:'I Muti',l:'Nessuno sa chi li guida',c:'Il Canto',seg:8,f:5},
 {n:'La Congrega del Vespro',l:'Streghe di Sangue tra gli studenti',c:'Il Rito della Notte più Lunga',seg:8,f:5,h:1}
];
const SEZ=[
 {id:'castello',g:'Alfea',n:'Il Castello',s:'Aule, corridoi, Sala Grande',d:'Il cuore di Alfea: aule di controllo e di storia, la Sala Grande dove si mangia e si litiga, corridoi che di notte sembrano più lunghi. L\'Ufficio della Preside è in cima alla scala nord.',sub:['Aule','Sala Grande','Corridoi','Ufficio della Preside'],t:[['Lezione di controllo: niente fiamme, per favore','seren,rhea','Giorno','In corso','3 ore fa',14],['Convocato dalla Preside','ilya','Giorno','Conclusa','ieri',22]]},
 {id:'dormitori',g:'Alfea',n:'Le Suite',s:'Dove si vive, si litiga e ci si innamora',d:'Le suite delle fate nell\'ala ovest: quattro o sei stanze, una sala comune, un frigo con i bigliettini. I muri sono sottili: tutti sanno tutto, nessuno lo ammette. La stanza di Isla, nella Suite del Faro, è chiusa a chiave dal 2 dicembre.',sub:['Suite del Faro','Suite d\'Oro','Suite Ventitré','Sala comune'],t:[['Ventitré regole della Suite Ventitré','ilya,tobias','Coprifuoco','In corso','40 min fa',9],['Chi ha lasciato la finestra aperta?','noor,rhea','Coprifuoco','Conclusa','2 giorni fa',11]]},
 {id:'biblioteca',g:'Alfea',n:'La Biblioteca',s:'Sale di lettura e sotterranei sigillati',d:'Tre piani di scaffali nella torre est e, sotto, i sotterranei che la bibliotecaria Ottilie Wren giura non esistano. Dal Registro di Aster Dell manca una pagina.',sub:['Sala di lettura','Archivio','Sotterranei'],t:[['La pagina mancante','tobias,seren','Giorno','In corso','1 ora fa',7],['Studiare il Coro','noor','Giorno','Aperta','5 ore fa',2]]},
 {id:'serre',g:'Alfea',n:'Le Serre',s:'Erbe, pozioni, fiori fuori stagione',d:'Le serre di vetro dove si coltivano erbe per pozioni e rimedi. Da due settimane tutto fiorisce, a dicembre, e ogni pianta si piega nella stessa direzione: verso il lago.',sub:['Serra grande','Serra delle radici','Laboratorio'],t:[['Fiori a dicembre','tobias,ilya','Giorno','In corso','20 min fa',6],['Lezione di erbe: antidoti','tobias,seren','Giorno','Conclusa','3 giorni fa',12]]},
 {id:'lago',g:'Alfea',n:'Il Lago',s:'Il pontile, il canneto, l\'acqua senza stelle',d:'Il pontile delle feste clandestine, il canneto, l\'isolotto con il salice. Dal 2 dicembre è chiuso agli studenti. Di notte l\'acqua non riflette le stelle.',sub:['Pontile','Canneto','Isolotto del salice'],t:[['Il lago non riflette le stelle','rhea,caspian,noor','Coprifuoco','In corso','12 min fa',3],['Festa al pontile (prima del divieto)','ilya,seren,tobias','Coprifuoco','Conclusa','3 settimane fa',31]]},
 {id:'barriera',g:'Alfea',n:'La Barriera',s:'Il confine che canta',d:'La cupola che protegge Alfea. Da vicino si vede: un filo iridescente nell\'aria, che vibra. Le pattuglie di Fonte Rossa camminano lungo il margine dalle 22 alle 6. Chi la tocca dice che è calda.',sub:['Margine nord','Margine sud','Porta degli Specialisti'],t:[['Pattuglia, notte del 17','caspian,rhea','Coprifuoco','Conclusa','2 giorni fa',15],['Il punto in cui canta più forte','noor','Coprifuoco','Aperta','6 ore fa',1]]},
 {id:'bosco',g:'Oltre la Barriera',n:'Il Bosco',s:'Bruciati e Muti',d:'Querce, abeti, nebbia. Oltre la Barriera il Bosco è dei Bruciati e, da ottobre, dei Muti. Gli studenti non possono entrarci senza permesso. Ci entrano lo stesso.',sub:['Sentiero dei cacciatori','La radura','Il margine dei Muti'],t:[['Contare i Muti','caspian,ilya','Coprifuoco','In corso','2 ore fa',8]]},
 {id:'aster',g:'Oltre la Barriera',n:'Aster Dell',s:'Le rovine',d:'Le rovine del villaggio di Aster Dell, a un\'ora di cammino nel Bosco: la ferita più vecchia dell\'Oltremondo. Qualcuno ha riacceso i bracieri del tempio.',sub:['Il tempio','Il pozzo','Le case bruciate'],t:[['Bracieri accesi','seren,tobias','Coprifuoco','Aperta','ieri',3]]},
 {id:'magix',g:'Dimensione Magica',n:'Magix',s:'La città tra le tre scuole',d:'La capitale della Dimensione Magica, sul fiume tra Alfea, Fonte Rossa e Torre Nuvola: ponti di vetro, insegne che cambiano colore, locali dove fate, Specialisti e streghe fingono di andare d\'accordo. Con il coprifuoco ci si va solo il sabato, e solo con un permesso.',sub:['Il porto','Il quartiere vecchio','Il mercato notturno','Il locale sul fiume'],t:[['Sabato a Magix (con permesso, più o meno)','ilya,seren','Giorno','In corso','30 min fa',12],['Il mercante di pietre d\'acqua','rhea','Giorno','Aperta','2 ore fa',2]]},
 {id:'fonterossa',g:'Dimensione Magica',n:'Fonte Rossa',s:'La scuola degli Specialisti',d:'La fortezza degli Specialisti, sulla collina di fronte ad Alfea: campi d\'addestramento, scuderie, un\'armeria che non chiude mai. Dopo il Trattato gli Specialisti si formano qui e pattugliano la Barriera ogni notte, guidati dal Capitano Corvin Hale.',sub:['Il campo','L\'armeria','La torre di guardia','Le scuderie'],t:[['Duello al tramonto','caspian,seren','Giorno','Conclusa','ieri',18],['Turni di guardia di dicembre','caspian','Giorno','Aperta','3 ore fa',4]]},
 {id:'torrenuvola',g:'Dimensione Magica',n:'Torre Nuvola',s:'La scuola delle streghe',d:'Una torre nera sulle montagne a nord, sempre dentro una nuvola. Dopo la guerra delle Streghe di Sangue era chiusa; il Trattato l\'ha riaperta nel 2024 per le streghe che hanno rinunciato al sangue. Ad Alfea nessuno si fida di loro. Loro non si fidano di nessuno.',sub:['Le aule nere','La biblioteca proibita','La sala degli specchi'],t:[['Invito a Torre Nuvola','noor,seren','Coprifuoco','Aperta','4 ore fa',3]]},
 {id:'solaria',g:'I Regni',n:'Solaria',s:'Il regno del sole',d:'Il regno che ospita Alfea e pretende di dirigerla: palazzi d\'oro, una corte splendida e rigida, ossessionata dalle successioni. Da qui arrivano le lettere con il sigillo del sole, e l\'Osservatrice.',sub:['La corte','Il palazzo del sole','I giardini'],t:[['Lettera da Solaria','seren','Giorno','In corso','5 ore fa',5]]},
 {id:'domino',g:'I Regni',n:'Domino',s:'Il regno del Drago, sotto il ghiaccio',d:'Il regno perduto: una terra di ghiaccio dove un tempo viveva la Fiamma del Drago. Nessuno ci abita da secoli. Da settembre, chi si avvicina giura che il ghiaccio canta con la stessa voce della Barriera.',sub:['Il mare gelato','Il castello sommerso','Le rovine del Drago'],t:[['Spedizione a Domino (non autorizzata)','rhea,tobias','Giorno','Aperta','1 giorno fa',2]]},
 {id:'linphea',g:'I Regni',n:'Linphea',s:'Il regno delle piante',d:'Foreste che si muovono, fiori che si accendono di notte, villaggi costruiti dentro gli alberi. Le fate della Terra di Linphea dicono che le piante ricordano tutto. Quest\'inverno hanno paura.',sub:['La foresta che respira','Il villaggio degli alberi','Il lago dei fiori'],t:[['Lettera da casa','tobias','Giorno','Aperta','6 ore fa',1]]},
 {id:'eraklyon',g:'I Regni',n:'Eraklyon',s:'Il regno dei guerrieri',d:'Castelli bianchi nei boschi, porti di pescatori, una casa reale che manda a Fonte Rossa i suoi figli migliori. Eraklyon tiene in piedi il Trattato dei Due Regni, e da novembre ha chiuso i porti del nord.',sub:['La capitale','Il porto di Vessa','Le caserme'],t:[['Il porto chiuso','ilya,caspian','Giorno','Aperta','2 giorni fa',4]]},
 {id:'portale',g:'Il Primo Mondo',n:'Il Portale',s:'Verso il Primo Mondo',d:'Due pietre e un architrave nel Bosco: il passaggio più vicino verso il Primo Mondo. I Changeling lo attraversano a settembre e a Natale. Quest\'anno la Preside ha sospeso i permessi.',sub:['Il Portale','Primo Mondo'],t:[['Natale a Genova (forse)','rhea','Giorno','Aperta','4 ore fa',2]]}
];
const VESPRO={id:'vespro',n:'La Congrega del Vespro',s:'Sezione nascosta',d:'Non esiste. Non l\'hai vista. Se la stai leggendo, qualcuno ti ha già scelto.',sub:['Bagni del terzo piano','La falce rovesciata'],t:[['La prima riunione','','Coprifuoco','Aperta','ieri',1]]};
const LATEST=[['noor','Il lago non riflette le stelle','Il Lago','12 min fa','topic-lago'],['tobias','Fiori a dicembre','Le Serre','20 min fa','sezione-serre'],['ilya','Ventitré regole della Suite Ventitré','I Dormitori','40 min fa','sezione-dormitori'],['seren','La pagina mancante','La Biblioteca','1 ora fa','sezione-biblioteca'],['caspian','Contare i Muti','Il Bosco','2 ore fa','sezione-bosco'],['rhea','Natale a Genova (forse)','Il Portale','4 ore fa','sezione-portale']];
const BAL=[['fuoco',9],['acqua',12],['terra',8],['aria',7],['mente',6],['luce',5],['spec',14]];
const TL=[['Sedici anni prima della Saga','Aster Dell. La tragedia di cui nessuno vuole parlare.'],['La Saga','Il ritorno dei Bruciati, le Streghe di Sangue, Alfea che resiste. Storia da manuale, ormai.'],['2023','Il Coro dei Dodici ritesse la Barriera.'],['2024','Il Trattato dei Due Regni affida Alfea a un Consiglio di Solaria ed Eraklyon.'],['2025','L\'Estate Muta: un anno senza un solo Bruciato. Le pattuglie vengono dimezzate.'],['Settembre 2026','Si apre l\'anno accademico. Quattordici Changeling, un record.'],['23 settembre 2026','Equinozio. La Barriera canta per la prima volta.'],['Ottobre 2026','I primi Muti al margine del Bosco.'],['2 dicembre 2026','Isla Merrow scompare. Inizia il coprifuoco.'],['12 dicembre 2026','Arriva l\'Osservatrice di Solaria.'],['21 dicembre 2026','La Notte più Lunga.',1]];
const POSTS=[
 {pg:'rhea',t:'18 dicembre, 23:41',txt:[`Il pontile scricchiolava sotto gli stivali come se volesse avvisare qualcuno. Rhea si fermò all'ultima asse e guardò giù.`,`Il lago era liscio, nero, perfetto. E vuoto. Sopra di lei il cielo di dicembre era pieno di stelle, ma nell'acqua non ce n'era nemmeno una.`,`<q>Non riflette</q> disse, a nessuno in particolare. Poi, più piano: <q>Caspian, dimmi che lo vedi anche tu.</q>`,`Si inginocchiò. Le impronte di Isla erano sparite da due settimane, lavate dalla pioggia e dai passi delle pattuglie, ma lei non cercava impronte. Cercava il punto in cui il canto della Barriera diventava più forte. Lì, sotto le assi, il ronzio le entrava nei denti.`,`Aprì la mano. Una fiammella le si accese sul palmo, piccola e obbediente. Per ora.`],roll:{az:'Rintracciare',d:[5,2],pos:'rischiosa',eff:'normale'},wit:'Conseguenza scelta da Caspian, per la Regola del Testimone: qualcosa vi ha sentiti. Orologio «Siamo stati visti» a 1 su 4.'},
 {pg:'caspian',t:'18 dicembre, 23:58',txt:[`<q>Lo vedo.</q> Caspian non si avvicinò al bordo. Restò due passi indietro, la mano sull'elsa, gli occhi sul canneto. Se il Capitano Hale gli aveva insegnato una cosa, era che chi guarda l'acqua non si guarda le spalle.`,`<q>E vedo anche quello.</q>`,`Oltre il filo iridescente della Barriera, al margine del Bosco, c'era una sagoma. Alta, nera, ferma. Un Muto. La settimana prima ne avevano contati sette. Caspian li contò di nuovo, due volte, perché la prima volta il numero gli era sembrato sbagliato.`,`Otto.`,`<q>Rhea. Spegni la fiamma.</q> Il Muto non si mosse. Ma il canto, per un istante, si interruppe, come qualcuno che trattiene il fiato.`],roll:{az:'Scrutare',d:[6,3],pos:'controllata',eff:'normale'}},
 {pg:'noor',t:'19 dicembre, 00:12',txt:[`Noor non avrebbe dovuto essere lì. Lo sapeva lei, lo sapeva il coprifuoco, lo sapeva il nodo che aveva nello stomaco da quando era uscita dalla finestra del bagno.`,`Si fermò all'inizio del pontile, le dita premute sulle tempie. Due battiti, veloci e caldi: Rhea, che fingeva di non avere paura. Uno lento e regolare: Caspian, che la paura la teneva al guinzaglio. E poi un altro.`,`Freddo. Sotto l'acqua. Lentissimo, come un cuore che dorme.`,`<q>Non è vuoto</q> disse, e la voce le uscì più alta di quanto volesse. <q>C'è qualcuno sotto il lago. E credo che stia sognando.</q>`],roll:{az:'Sintonizzare + Fiamma (Paura)',d:[6,6],pos:'rischiosa',eff:'grande'},wit:'Critico: Noor sente chi dorme sotto il lago. Fiamma a 2 su 4.'}
];
const CHAT=[['Staff','Il 21 parte la Notte più Lunga: le iscrizioni alle suite chiudono il 20 a mezzanotte.'],['Seren · lunadimiele','Chi c\'è per una role alle serre domani sera?'],['Tobias · orsobruno','Io! Ma prima chiudo «Fiori a dicembre».'],['Ilya · vessa','qualcuno ha capito chi è la tredicesima voce??'],['Noor · ventuno','non dico niente. leggete il topic al lago.']];
const MP=[['caspian','Caspian Thorne','«Il 21 sei di pattuglia con me. Niente domande, porta la torcia.»','23:58'],['seren','Seren Aldaine','«Ho bisogno di un favore. Non dirlo alla tua suite.»','ieri'],[null,'Staff di Alfea','Benvenuto ad Alfea! La tua scheda è in revisione.','3 giorni fa']];
const NOTIF=[['noor','Noor Haddad ha risposto in «Il lago non riflette le stelle»','12 min fa','topic-lago'],['tobias','Tobias Fenn ti ha citato in «Fiori a dicembre»','20 min fa','sezione-serre'],[null,'L\'Orologio «Il Canto» è avanzato: 5 su 8','1 ora fa','cronaca']];
const BLOG=[['19 dic','Il lago non riflette le stelle','Una Fata della Mente sente un cuore sotto l\'acqua. Il Canto avanza a 5 su 8.'],['17 dic','Pattuglia, notte del 17','Caspian Thorne e Rhea Calloway contano sette Muti. Crepe nella Barriera: 5 su 12.'],['12 dic','Lettera da Solaria','L\'Osservatrice arriva ad Alfea. Commissariare Alfea: 4 su 8.'],['2 dic','Isla Merrow scompare','Inizia il coprifuoco. Il coprifuoco di ferro: 2 su 6.'],['23 set','Equinozio','La Barriera canta per la prima volta.']];
const AMB=[['La Barriera ha vibrato','Crepe nella Barriera: 5 su 12','cronaca','barriera'],['Nuova risposta di Noor Haddad','Il Lago · Il lago non riflette le stelle','topic-lago','mente'],['Tobias Fenn ha aperto un topic','Le Serre · Fiori a dicembre','sezione-serre','terra'],['Un Muto in più al margine del Bosco','Stanotte se ne contano otto','sezione-bosco','barriera'],['Seren Aldaine è in Sala comune','«Chi c\'è per una role alle serre?»','pop:tag','luce']];
const POSN=['controllata','rischiosa','disperata'],EFFN=['limitato','normale','grande'];
const DESC={crit:'Ce la fai con un vantaggio in più: effetto aumentato o un dettaglio a tuo favore.',succ:'Ce la fai, senza conseguenze.',part:['Ce la fai, ma con effetto ridotto o una piccola complicazione.','Ce la fai, ma paghi: danno, complicazione o posizione peggiore.','Ce la fai, ma la conseguenza è grave.'],fail:['Non funziona. Puoi riprovare in posizione rischiosa.','Va male: subisci una conseguenza e non ottieni quello che volevi.','Va molto male: conseguenza grave.']};


const ICON={"alfea0":"814215430029d4d03dc45d33727e43e9/a9de8f8e70b55354-c2/s250x400/d2b41614f541956c9735e66f780ad237eedd68b8.jpg","alfea1":"75de1d60fe740b693074de53040880bc/a9de8f8e70b55354-d7/s250x400/0b43390ade371ce1d5fb8022147a186e959c9ec6.jpg","alfea2":"71c6d06aa4e45ec4d40cd092fa6e98a3/a9de8f8e70b55354-4e/s250x400/aa8fd238179311050abc120fe401a2c613eadf9f.jpg","alfea3":"5b7aad70be07b40a3c12dea82c69e2c8/a9de8f8e70b55354-07/s250x400/ed848454bec251445d12c5904546caafd2aea1e2.jpg","alfea4":"1a727a6a8cadafb4a6f571664165f60b/a9de8f8e70b55354-18/s250x400/1d41a70b42c99583175ddfbb74dc10b6e83facfa.jpg","alfea5":"11b8e66b04cc4824962b30b4642c3e30/a9de8f8e70b55354-bc/s250x400/8cb56585282f52636bfd14d732237a9c3878d848.jpg","alfea6":"d2af66c27e79c68754e772370d482ca3/a9de8f8e70b55354-1c/s250x400/5a2c0f0a0e510f8a0eba584653863e2cd582868f.jpg","alfea7":"274d39c33227671e9352717daa4990a9/a9de8f8e70b55354-85/s250x400/6c8c2ec396de9ab2ea0a6f497e14c95c2b83eb34.jpg","alfea8":"01a453983d1d923222b6808fe42d1487/a9de8f8e70b55354-3c/s250x400/5aeca38df7def4f2bf40c034bb170f80ed55e7d1.jpg","fire0":"10235c060e1a8b8d851aa2f66c5cf9a8/a2fbcf657d8a5f52-77/s250x400/37ce4b7b5b54863a24c1609f576067c90824fc49.jpg","fire1":"ddea1aa629c8119bbc16dc9df7a8727b/a2fbcf657d8a5f52-43/s250x400/00a039268c639b7b9e6afb3343e63afd0f5b5c74.jpg","fire2":"e6e40bb62288f8023a637250c0edfc32/a2fbcf657d8a5f52-01/s250x400/3d1e1095ba25a965ab5b12d74504436f3106b312.jpg","fire3":"52f4a74715b9a0503227a9938a17da88/a2fbcf657d8a5f52-dc/s250x400/fa59da73ebae09f41e56e7841d870a017a67a3e1.jpg","fire4":"73fb099ec153e91ad413bbc3472db7c5/a2fbcf657d8a5f52-24/s250x400/23189f9f505e268438474a89100e8d75d96602c0.jpg","fire5":"f4efcb4cd2f222717910c96d1928086c/a2fbcf657d8a5f52-3d/s250x400/b88476a0ee73a0bffc71afe5be2257dcf6948420.jpg","fire6":"b99f9e3e4bf28d6cc78085d3dd5de19a/a2fbcf657d8a5f52-1f/s250x400/d4b7eef4f4ef9ebe8022ed364fb40ef550e46186.jpg","fire7":"e7c76ba3730b95e3ff62c6ab5113ec8a/a2fbcf657d8a5f52-37/s250x400/7cfd2d5b33679ebdbb08ae7bd97c420041f4c5db.jpg","fire8":"dbb4131d7b5135f3a07d0f76bb3b7073/a2fbcf657d8a5f52-5a/s250x400/3f1985a4c45edec42050e2d10a2b296393e876c6.jpg","water0":"2eee6e183bc95c6b7d8630255d5c9ebd/23f1f32d4eef4bbe-c3/s250x400/dcfc811d968833174c863d56b11547b31cb20b1f.jpg","water1":"8d55aca7b169393d195b58f678b3aaca/23f1f32d4eef4bbe-cd/s250x400/26c56a442f436f14531d25b334508c85cc000331.jpg","water2":"504b2773402667c97c36d3808cfb7257/23f1f32d4eef4bbe-01/s250x400/828e4b58a611a6e96eb7a0f302b0331e04c46d3f.jpg","water3":"db6676d603b131566126819b220084cc/23f1f32d4eef4bbe-c2/s250x400/406c3b4b54890488c5678f5db961e220148508ca.jpg","water4":"327bdc8a71df187476f08271c9f010fb/23f1f32d4eef4bbe-50/s250x400/47e3ca9fd9300a74994170c4e33f840f1275cfa5.jpg","water5":"87825c4a79b7695ce4ffaf3c192f0a6c/23f1f32d4eef4bbe-2c/s250x400/bec8736810e990038134ad2479adaf61b9f7fee7.jpg","water6":"66864c15e8d4cdf2a2cf445135360eeb/23f1f32d4eef4bbe-e2/s250x400/557cc05209912cc2abbed1662f509220f3b83a2a.jpg","water7":"ae4f2ebb21b83eb3c6d5788bf10e5a44/23f1f32d4eef4bbe-10/s250x400/3c740147c87f8cc7769f10d568f5143955487b7c.jpg","water8":"0f9fc35b7c8cc9ab1611a0300f0f0f0b/23f1f32d4eef4bbe-95/s250x400/3eb98992a1c5906253e7805b90ba9e49716ecd3c.jpg","earth0":"6a24c1af4efba3b7f4dea33d61406c34/08114ba0188ba4a5-cf/s250x400/7f9b172d9768dd33eb8c5b36111f4d3e0374c7f3.jpg","earth1":"eabc3136f59248f720e544f38a03bdd1/08114ba0188ba4a5-5c/s250x400/21e88cfa0196db49c89080e80d79e31c3c2eac0a.jpg","earth2":"6af359c391b51eff5f29ba8add620108/08114ba0188ba4a5-77/s250x400/219d88dbc9ace573ef78dde4ff41d688d22c6150.jpg","earth3":"7932d3d9cbd859d0fed36c1e96bde550/08114ba0188ba4a5-2c/s250x400/c589b24117928037e0d8b52c9c810fd744d6787a.jpg","earth4":"b8310482644c971ffa686979982b7e63/08114ba0188ba4a5-48/s250x400/c8456a84fa3aca55240226cb6ffb25e3812eb8b0.jpg","earth5":"26022568cd1cf6e94e80b4ba03cc0487/08114ba0188ba4a5-5b/s250x400/949a1749369f7fa40330a94fb1f1d03f5bbe8ddf.jpg","earth6":"892e0d7ba17949dd81ac449281be9c3d/08114ba0188ba4a5-a4/s250x400/0ca32b87b3ea8ae63e77680a348fc65aa48d0d75.jpg","earth7":"da13973ea282fd8e62784982c160eb05/08114ba0188ba4a5-fb/s250x400/ed4e73b492f7d30a96fe69d6a11ccb4bf3e919cb.jpg","earth8":"21404d5abe2ee09d7743c9a447087b01/08114ba0188ba4a5-2d/s250x400/42d8fa07e8daf71eae11d160c168ab83f81ba753.jpg","air0":"8f0dd370c2fb0289308bfc2755d81965/abfd10d1e19c777d-8d/s250x400/046fadaea0faecbf6c164eb3bf2569775e445261.jpg","air1":"393a655598441a9dc3711d72ddbb8945/abfd10d1e19c777d-08/s250x400/93eacdfe5e46181034c183d3ef2440a3dbac3879.jpg","air2":"2dd93079102f79dec6416f0eb8c209bb/abfd10d1e19c777d-08/s250x400/8a9bc6b4a883475bef5de88653ec479952df3d1e.jpg","air3":"35936e37a9d792927026c521bbdecf9a/abfd10d1e19c777d-0a/s250x400/84dc07f8d8895517c3163e473b15d49e2ddbcf54.jpg","air4":"1f6b464d06280d4eb70f5d963b56f8c2/abfd10d1e19c777d-21/s250x400/4975182ba816bec2b8456f4b5c325411eb1bdfbf.jpg","air5":"9c64d9f175c33c1aed2b0fbfac81ff76/abfd10d1e19c777d-b8/s250x400/43dada9da260c95ced980c71fa3a220e01d7f2b9.jpg","air6":"d796bbd1c105cfd40eead5a6525f058c/abfd10d1e19c777d-96/s250x400/b383956a3c1384b810c00fbd867160466cde4334.jpg","air7":"15fdc76cdcbbc0114b679c50d842f40b/abfd10d1e19c777d-1f/s250x400/69d24c59064f79e51108c772bd7e1e53797388d1.jpg","air8":"4b5db6d757cb53429934454559b050c8/abfd10d1e19c777d-a8/s250x400/e376606c5d9e5f6dbad7b569cd0cfbef4af6d633.jpg","light0":"6368c929c9ed642257b2448853820983/4900a51a697f5ba1-9c/s250x400/11c3a12b8874f82c75cdff8e311ce6cfd3f259ff.jpg","light1":"1b8774b1484886b20c16cbc5f727d1d5/4900a51a697f5ba1-49/s250x400/b403063d46877c9559fba3b96527762997f8413d.jpg","light2":"50e82fa03571ba4408972c0153e7eb3d/4900a51a697f5ba1-a3/s250x400/57d77227a30036262de480522bf3d8890c70e35e.jpg","light3":"a0a5a439e2914ede3d83e96fa57c0723/4900a51a697f5ba1-77/s250x400/e4ae1c402562adc90e749eff42a67137cbe07795.jpg","light4":"0c38c07741fb02163fd839e2cbfb6a73/4900a51a697f5ba1-b5/s250x400/76a0202c29f1ab425a0f30c294a030afeb426d08.jpg","light5":"3e104ee710c0a0294cf75527db2b894e/4900a51a697f5ba1-6b/s250x400/1654cde9189f045c91083d4b95c036907f25c547.jpg","light6":"2df5cfad5dbd1f838ae5c1f11deda106/4900a51a697f5ba1-5c/s250x400/9dfdaeee8391e18954f3d908d7491723328a2dce.jpg","light7":"2a861e45ab921717432c142c7582f274/4900a51a697f5ba1-2f/s250x400/a10251fea3fe145779d34639726cb2e585036ec0.jpg","light8":"99b3f6e03977890ab73149bc32364afa/4900a51a697f5ba1-41/s250x400/3f0582a77930e1bdbf3ead69557e20c088dd0c0c.jpg","mind0":"5f459fcc3bab0aea2f41dc61a527a188/6a03fdcc224b367c-fa/s250x400/305d4aba3027c171e0b3b176eda3241082ce8f86.jpg","mind1":"95fb86073b67d31164d9f7856fd0f08a/6a03fdcc224b367c-ff/s250x400/49138d552aa00eff44df7bf34c867726316014b8.jpg","mind2":"c55b315ad426c77bf2b464ddf69ddb71/6a03fdcc224b367c-29/s250x400/28f7b91cabc1c5366398f45105474d79831e207f.jpg","mind3":"9b2922e28234460aea2f486b6aabb999/6a03fdcc224b367c-55/s250x400/498edef33239a02870781dd98e838ef5f1129345.jpg","mind4":"b4e3cb66a2444ca6729a6e23714d0c9f/6a03fdcc224b367c-2c/s250x400/1ed7237bb75ab08a22e961f37c639f6c561015ee.jpg","mind5":"e87da00260ec68e1d4676367381f8ab9/6a03fdcc224b367c-59/s250x400/9c07799bde1b57803d25c9e5ffc74e4ebfd037ab.jpg","mind6":"133e6bd89198de4bef07ccf3c659195d/6a03fdcc224b367c-13/s250x400/71d6640299993df7766c17a9354515ab75bc0fb9.jpg","mind7":"1510e51214e4512a7911a3273c8689c1/6a03fdcc224b367c-1a/s250x400/897f82ec5fb7b5c49bf21c24538f7a7d1fcb1068.jpg","mind8":"538b274e3251f20afefc69315ed69538/6a03fdcc224b367c-16/s250x400/ae0a14fd795511b535c857e13cba4b6a1c0fa948.jpg","specialists0":"51cb35af1df869bd51806a6724e76fb3/a1c815ab6ad706af-a1/s250x400/70046e0c1223034e3e15becafec664e8d9262eed.jpg","specialists1":"c0b90c94c2de250364c7d7aa40d3648f/a1c815ab6ad706af-66/s250x400/42584c067cb8d6a080fa8ee674839bd226ed0149.jpg","specialists2":"4ba062d9956fbdd7f22a3906c8b6a670/a1c815ab6ad706af-85/s250x400/f6102888d4f9e77508778efc0f730c5674235624.jpg","specialists3":"c39cab9d5930f4b3ac6237b1659bfa8d/a1c815ab6ad706af-51/s250x400/a938d0da7a7d1f05c59c942951c7ae2448ca6c36.jpg","specialists4":"9531339c962b3a64b558b24578eb0c61/a1c815ab6ad706af-17/s250x400/4bb604d6fe26c984ced11e1148c37ccca7a6df4d.jpg","specialists5":"901ff4b00a527a94cc1e978c648d327e/a1c815ab6ad706af-37/s250x400/d2bd7168c0b9a4436789f17836f2182905918779.jpg","specialists6":"ed539bf1e284b6d5d07a38bc1349324e/a1c815ab6ad706af-ea/s250x400/4c2ba60b4b48cd274cd9978bb96a8a439ab2c12f.jpg","specialists7":"c5f76aee5d937d32d7f6ebb0fd1b26d6/a1c815ab6ad706af-e2/s250x400/fc87c509de4f0b4574e8ded3d0eeecfaa63ee1b2.jpg","specialists8":"9bb845a2fceefe50e808d2a4bbcf27fc/a1c815ab6ad706af-da/s250x400/b0efa7eeeb7cfb5abbecf051f667a6e47ec05266.jpg","witches0":"0657d69bb12f70864bb3eed5166b056d/18b0639282894e68-a7/s250x400/00cd5acab80613f407c7864da21df1de552b2099.jpg","witches1":"70579e63733de674b310aab7604d8c8e/18b0639282894e68-14/s250x400/cf4458e013859deb2a7587ac9cd3cc7295e4c617.jpg","witches2":"8020cba2465b8b6a9587ec5d6d31b2e7/18b0639282894e68-f5/s250x400/63288f877815b900ccec33514a8df257bc47c9b5.jpg","witches3":"caa1cd834c4a450bd5d5e9f401b23ea9/18b0639282894e68-a7/s250x400/eb4ac78dc9ef834d136a102bb7ebda8cef62fb7c.jpg","witches4":"75e776e87356bc8064145b70fcb09181/18b0639282894e68-26/s250x400/49ede4b527d180f7db217524c85f13cd71b5abe0.jpg","witches5":"339d38a34a4571b51ee484d2bbdb74ed/18b0639282894e68-0f/s250x400/c65577aba27490b3491909227f8ea7953b9b1fad.jpg","witches6":"a204d39547a4df33ae88153e4dabf9fd/18b0639282894e68-07/s250x400/d2880a1eabb2979d7ee416bf7639fa7f642b9751.jpg","witches7":"166bcfa72b8f2820f5d816320d1a0408/18b0639282894e68-b2/s250x400/5cddbd967719258b0b5c7d2104ae9a81dee3a429.jpg","witches8":"3dcfc79678b0031fc24729ac14f547ba/18b0639282894e68-19/s250x400/128c5f3deda50c653e70ea1b01a5b893b881717c.jpg","fairies0":"a339ffd7b64fb724413b0083267d68db/ee7cd1a7452ee61d-63/s250x400/c8ab3f5ce65f46b2711c9c7997278eda395dee0c.jpg","fairies1":"d8633f2c1ea750141653702eee5545e1/ee7cd1a7452ee61d-0a/s250x400/c1e1e6d105c0d5e77d65d41a42034455e8398cb0.jpg","fairies2":"34c27a9c378fe26f24734537cd6f1bcc/ee7cd1a7452ee61d-d2/s250x400/577eee7c76669b798941a74b4568cfb5cc26ae63.jpg","fairies3":"2e354fe9b29a2b86a657e9db42f45f9f/ee7cd1a7452ee61d-46/s250x400/05d31a2577dbd1c06483e99007e1e21e84402a72.jpg","fairies4":"862b2e4c110f1d094e09ecb3f3306753/ee7cd1a7452ee61d-05/s250x400/1c3f7d035d617e66fb4670b10ea2ba3ae493f998.jpg","fairies5":"26d302220ea324ff845b3c2734410b7d/ee7cd1a7452ee61d-05/s250x400/aed6f4a5b3707e0dfa5c3cf0b2098ac4b38847a0.jpg","fairies6":"73f5ea4ff26504b12643c946e5740f55/ee7cd1a7452ee61d-14/s250x400/709609e245ded32c0a67a58670f210d20add36b9.jpg","fairies7":"d9c292f4f9e23741f371048869fe6c98/ee7cd1a7452ee61d-50/s250x400/31144374f5e450135a6e8f284094f3fcbaadefe3.jpg","fairies8":"bf84d2e280f532f5b94f1aecdbcb2ff8/ee7cd1a7452ee61d-03/s250x400/7c0ff2cfd9840d644d5fa7211a140d9496c4269d.jpg","solaria0":"ee13ca1246c75a6f6a5dc17d715f32b5/b6246dc4f94bdf70-95/s250x400/8f27432950d469e67edb31dae23aa9514ee1939e.jpg","solaria1":"9805429d363579caf8c55e2777bf9f43/b6246dc4f94bdf70-36/s250x400/40ca1de9a2de1e5f050ffdf49d60e51c2323c0b0.jpg","solaria2":"779efffaef1176e7b69d862c55be187c/b6246dc4f94bdf70-96/s250x400/bfcef6dc32583f1fbb01ae076be0312d6b2725bb.jpg","solaria3":"1dc9c4a8630f64d5a2c74e9b252a77d5/b6246dc4f94bdf70-0f/s250x400/3033489b310e5386f3e251f00fbb77198ab121a4.jpg","solaria4":"9751e7f277b175fcc93cf284d580a422/b6246dc4f94bdf70-bf/s250x400/932402a2c8e1f4ef7e5fb686aba63f0f03c15ed0.jpg","solaria5":"105cbd63cfa0fff6c082f3b0005770d4/b6246dc4f94bdf70-88/s250x400/6f5b0782252b0a6a7577189acec8f652c3931f32.jpg","solaria6":"2b4373350b9dccc08dbe3b1a8686f24a/b6246dc4f94bdf70-fd/s250x400/aa1ec372d07b9bcdda94ee403581715501142694.jpg","solaria7":"ccf6f8bbbf4717b3edceb18a59b1f65b/b6246dc4f94bdf70-7d/s250x400/7a9c21e1ee7d098398a0e92f3754ba74633dd777.jpg","solaria8":"ee8b0f5fa48faf1cc32c6685b7e2f2b3/b6246dc4f94bdf70-1d/s250x400/cacd676024037996e5042d9f5a843c70780fe6a4.jpg","eraklyon0":"13de8e130d94791563999296eb9fe0c6/465a95a87fddc919-24/s250x400/ad0648596f40b672c5548763d82225f956cc0e06.jpg","eraklyon1":"adae780d84047778e855f25f75f7e208/465a95a87fddc919-e5/s250x400/e108503e3284b8854490fde797682265fae86297.jpg","eraklyon2":"c87790a0d5b01e7474869658f55b20ec/465a95a87fddc919-6a/s250x400/66babe1682deed22ae2fc46801298a9e155f4fee.jpg","eraklyon3":"9bb25b9d250af5e03f8665e95a58cd33/465a95a87fddc919-6f/s250x400/4c42928ffc26923d1336944615281d29d7a56938.jpg","eraklyon4":"adb770a35aef94f08ca6881b878e0274/465a95a87fddc919-3c/s250x400/ef20b44f0a59937c44e64a3bdbc6063b8a016aed.jpg","eraklyon5":"582db8b3cf6d6dd210f0d034b8458fd2/465a95a87fddc919-2a/s250x400/026e87b58381e8a244f9c912ca4681634cef7ea9.jpg","eraklyon6":"d472324628a47418870a527d0ecde585/465a95a87fddc919-a5/s250x400/180053a43516f7eb1e57f1c3a84f105ca5f5e19c.jpg","eraklyon7":"53810c7476560d101e0ea169b8ddb7d9/465a95a87fddc919-26/s250x400/cdecfbc97f4635a0cfd60fa55229ae243968b0c2.jpg","eraklyon8":"1a54c10df3b5bd577d71594b70acd039/465a95a87fddc919-7f/s250x400/b6c82da4507866a782239c27c5ac0d4459355f0c.jpg","s_papillon0":"a71449e7b3ab188a48f256a132d60e34/04835691dcde8efa-d3/s250x400/bc387b88dbf368624fe2157c794483efc9a138b7.pnj","s_papillon1":"916065ec7d5a65bff8f278cf754339fe/1b92bb10cb9d506f-37/s250x400/63a9e449110acec7c39f0860f29ad75b81bf2b45.pnj","s_aile1":"de305fdff9cbab3c65d5ce62126e7b3a/ec65c12c301c4b39-ee/s250x400/7174de98e9e2217f187bc3ec957c6ef513fef9ab.pnj","s_magie0":"673a26a87248aa999af4b3d37ccd1a0e/019d532534051b95-76/s250x400/6befd2022d403fc998d0aeb0d0ad8d957861dce6.pnj","s_magie12":"7c23ea2d495db141f6fa631cfb051710/f726d1fa2da06cc9-a4/s250x400/a972f8a63fd5f12e385fc73d1fde06605a57cec9.pnj","s_magie2":"ec77abea8b0ea93ff555be62f7cfc3ea/04835691dcde8efa-20/s250x400/9eea1dcce7e6b739d23b71f46275f0ad0003f151.pnj","s_bougie1":"274a60e89ae612f7044d0caaf6148ba3/c17282743042750d-db/s250x400/0b0e41ffbc86aba4a79efc1b73240084e1c93d9f.pnj","s_bougie2":"6a34f7846b613374b44ca379e7bb1d75/3c7c954d64eafbdd-70/s250x400/a1a09579201ceffda8bb2680036ce30b4fb7e8cc.pnj","s_epee7":"97f7e34ec0d6bc407fd0bc59e67aea75/6c43aff60da23f97-17/s250x400/24777f0f42945509157a4877f8477456ae4ac852.pnj","s_epee3":"6301bdb222d6c56593b3c26500052d25/faf08f7c8b392e6b-59/s250x400/191a01d170d8638836750dc4e88bda87a4f61b90.pnj","s_livre6":"d51309eed3d98628eef59398166ad8c4/58fcbd95f8aaa892-3d/s250x400/47ab65098fa7fd73c8e15e788b3bb1fec232c9b0.pnj","s_livre7":"cd8292e271ed76b3541c2173b695906a/3c7c954d64eafbdd-85/s250x400/a12c0aa7801ed52a275da7c012e8dccfe4b3e530.pnj","s_lune2":"0b1c1f173d4ad52b9fed9553600c28dc/c17282743042750d-2f/s250x400/39e27485f13b1ae7b540ee543beda9ffed78a0a9.pnj","s_lune10":"2fac366c386a2f3a900da38f55950875/ea09b3f8418480f7-34/s250x400/da57aae458a372c9548374a6df3b3d75fd957a73.pnj","s_foret2":"fcc463401bc2f2dc5cf1d396e5a0f3aa/ea09b3f8418480f7-72/s250x400/46de8a6b1a64caac1853173cbea0c68842938559.pnj","s_foret3":"65640f16e00fa08fc5d6a3bae6fd1585/06d55eb08be3536b-a8/s250x400/3f05c7ed8b929f1834ddac8a98fe4b519607f605.pnj","s_cristal2":"f76667c04f914bb3c13d3ba59b574e55/ea09b3f8418480f7-a4/s250x400/b1ba0683b41fd1f07a7fed53d616b6521a1b57da.pnj","s_chateau1":"acdc829c5c097ec7e89f2f1eb8a3dc43/06d55eb08be3536b-9c/s250x400/13a48f1be415d240396357c1233b78080d9fe185.pnj","s_chateau2":"74a34cf71ec2b11f401c7327563bd322/06d55eb08be3536b-29/s250x400/89116ada06acc2d866ad23b366cf90d060901353.pnj","s_feu1":"a80ca73a837cf4e1bee61d5c15fdab10/c17282743042750d-dc/s250x400/6950fdd29fe158a35b282dd41e7aebc8cf2039db.pnj","s_feu3":"a8a71feebcb178fcbd99a2de75fd7386/3c7c954d64eafbdd-01/s250x400/03bc87f4eb5b4fd434766b59854ed209695a8e66.pnj"};

/* ================= ICONE (darleygraphs e soeurdelune) ================= */
const T=k=>ICON[k]?`https://64.media.tumblr.com/${ICON[k]}`:'';
const PACK={fuoco:'fire',acqua:'water',terra:'earth',aria:'air',mente:'mind',luce:'light',spec:'specialists',sangue:'witches'};
const pack=k=>Array.from({length:9},(_,i)=>`${PACK[k]||'fairies'}${i}`);
const icon=(k,cls='ic',alt='')=>T(k)?`<img class="${cls}" loading="lazy" src="${T(k)}" alt="${alt}">`:'';
const PICON={castello:['alfea0','alfea4','alfea1'],dormitori:['alfea5','mind3','fairies5'],biblioteca:['alfea3','s_livre7','s_livre6'],serre:['alfea8','earth1','earth5'],lago:['water8','water7','s_lune10'],barriera:['fairies7','light3','air8'],bosco:['eraklyon8','alfea7','s_foret3'],aster:['s_chateau2','witches2','s_foret2'],magix:['mind4','mind6','light3'],fonterossa:['specialists5','specialists4','eraklyon1'],torrenuvola:['witches2','s_cristal2','witches5'],solaria:['solaria8','solaria1','solaria3'],domino:['water2','s_lune2','water0'],linphea:['earth5','earth1','fairies8'],eraklyon:['eraklyon4','eraklyon7','eraklyon1'],portale:['light7','s_magie12','water0'],vespro:['witches1','witches2','witches5']};
const FICON=['s_bougie2','solaria1','specialists5','s_cristal2','fairies7','s_foret2','witches1'];
const SEE={fuoco:'Ciò che brucia',acqua:'Ciò che riflette',terra:'Ciò che ricorda',aria:'Ciò che si sussurra',mente:'Ciò che si prova',luce:'Ciò che è nascosto',spec:'Ciò che è pericoloso',sangue:'Ciò che è proibito'};
const LAYERS={
 castello:{fuoco:'Sul sigillo dell\'Ufficio della Preside la cera è ancora calda: qualcuno l\'ha aperto stanotte.',acqua:'Nei corridoi le pozzanghere riflettono porte che non esistono.',terra:'Le pietre dell\'ala nord sono più giovani delle altre: quella parte è stata ricostruita in fretta, dopo la Saga.',aria:'«La Preside ha convocato il Coro per il 21. Senza dirlo a Solaria.»',mente:'Nella Sala Grande tutti hanno paura della stessa cosa, e nessuno la nomina.',luce:'Sotto l\'arazzo della scala nord, una scritta a luce radente: «Dodici più una».',spec:'Pericolo basso. Due uscite di servizio restano senza guardia dopo le 23.'},
 dormitori:{fuoco:'Nel camino della Suite Ventitré c\'è una lettera bruciata. Resta un angolo con un cognome: Merrow.',acqua:'Le tubature della stanza di Isla gocciolano solo di notte, a ritmo, come un cuore.',terra:'La pianta sul davanzale di Isla è morta il 2 dicembre. Tutte le altre stanno benissimo.',aria:'«Seren ha una lettera di sua madre che non apre. Il sigillo è quello della Corona.»',mente:'Venti studenti non dormono. Uno sogna il lago.',luce:'Sulla porta di Isla, visibile solo alla tua luce: una falce di luna rovesciata.',spec:'Pericolo basso. Le finestre del bagno al primo piano si aprono anche da fuori.'},
 biblioteca:{fuoco:'Nel camino della sala di lettura, un registro bruciato a metà. Le pagine sono di Aster Dell.',acqua:'L\'umidità dei sotterranei sa di lago, non di pietra.',terra:'Le radici del salice dell\'isolotto arrivano fin sotto la Biblioteca.',aria:'«Ottilie Wren scende nei sotterranei ogni notte alle due.»',mente:'Ottilie Wren ripete la stessa frase nella testa, in loop, per non farsi leggere.',luce:'La pagina mancante del Registro ha lasciato un\'impronta di luce su quella accanto.',spec:'Pericolo medio. I sotterranei non sono sulla mappa delle pattuglie.'},
 serre:{fuoco:'Le serre sono calde anche a bracieri spenti. Il calore sale da sotto.',acqua:'Le piante bevono il doppio, e l\'acqua che assorbono è fredda come il lago.',terra:'Le piante ti parlano: indicano tutte il lago, e hanno paura.',aria:'«Tobias dorme qui. Dice che qualcuno deve restare con loro.»',mente:'Qui c\'è un\'emozione sola, ed è delle piante: attesa.',luce:'Sulle foglie, nervature dorate: una mappa che porta al pontile.',spec:'Pericolo basso. Ottimo nascondiglio, una sola uscita.'},
 lago:{fuoco:'Il pontile è bruciato in un punto, a forma di mano. Non è la mano di Rhea.',acqua:'L\'acqua ti risponde. Sotto, a dodici metri, c\'è un cuore che batte piano.',terra:'Il fondo del lago è stato scavato. La terra è sparita.',aria:'«Isla non è scappata. È scesa.»',mente:'Sotto l\'acqua qualcuno sogna. Il sogno ha la forma di una canzone.',luce:'Nella nebbia sopra il lago: «Sotto il lago dorme la tredicesima voce.»',spec:'Pericolo alto. Zona chiusa. Sette Muti visibili dalla riva nord.'},
 barriera:{fuoco:'La Barriera è calda dove canta più forte. Il punto più caldo è sopra il lago.',acqua:'Vibra come uno stagno colpito da un sasso, e i cerchi vanno verso il castello.',terra:'Le radici del Bosco si fermano a un metro dalla Barriera. Tutte, tranne una.',aria:'Il canto ha dodici voci. Se ascolti bene, una tredicesima arriva in ritardo.',mente:'La Barriera prova qualcosa. È nostalgia.',luce:'Nella trama ci sono dodici fili colorati: tre spenti, uno nuovo.',spec:'Crepe: 5 su 12. Turni di guardia a coppie, dalle 22 alle 6.'},
 bosco:{fuoco:'I Muti non bruciano. La loro pelle è fredda come cenere vecchia.',acqua:'Nel Bosco i ruscelli scorrono al contrario, verso Alfea.',terra:'I Muti non lasciano impronte. Il terreno li rifiuta.',aria:'«Ilya li conta ogni notte dal tetto. Stanotte sono otto.»',mente:'I Muti non pensano. Ascoltano.',luce:'Gli occhi dei Muti non riflettono la luce: la mangiano.',spec:'Pericolo alto. Mai da soli. I Muti si spostano solo quando nessuno li guarda.'},
 aster:{fuoco:'I bracieri del tempio sono stati accesi con fuoco di fata. Fuoco come il tuo.',acqua:'Il pozzo di Aster Dell è pieno, per la prima volta in sedici anni.',terra:'Sotto le rovine c\'è una stanza che nessuno ha mai scavato. Le radici la evitano.',aria:'«Sulla pagina mancante c\'erano tredici nomi.»',mente:'Qui la paura ha sedici anni, e non appartiene a nessuno dei vivi.',luce:'Sull\'altare, inciso: «Il Coro è nato qui».',spec:'Pericolo alto. Un\'ora di cammino. Qualcuno riaccende i bracieri ogni notte.'},
 portale:{fuoco:'Le pietre sono annerite: qualcuno ha forzato il Portale da questa parte.',acqua:'Dal Portale gocciola acqua di mare. Il Primo Mondo è vicino, stanotte.',terra:'Le pietre ricordano chi passa. L\'ultima è stata Isla, il 1° dicembre.',aria:'«Quattordici Changeling. E il Portale si è aperto da solo quattordici volte.»',mente:'Rhea vuole tornare a Genova per Natale. Non lo vuole davvero.',luce:'Nell\'architrave, una data: 23.09. Il giorno in cui la Barriera ha cominciato a cantare.',spec:'Permessi sospesi. Il Portale è sorvegliato solo di giorno.'},
 magix:{fuoco:'Al mercato notturno vendono braci che non si spengono. Le compra solo una strega con il cappuccio.',acqua:'Il fiume di Magix scorre più lento da settembre, come se ascoltasse.',terra:'I ponti di vetro poggiano su pietre di Linphea. Da dicembre si crepano.',aria:'«Una strega di Torre Nuvola ha visto Isla a Magix il 1° dicembre. Viva.»',mente:'Al locale sul fiume ridono tutti. Sotto, hanno tutti paura della Notte più Lunga.',luce:'Su un\'insegna spenta del porto, una falce di luna rovesciata dipinta di fresco.',spec:'Pericolo medio. Il porto è fuori dalle pattuglie: si entra e si esce senza farsi vedere.'},
 fonterossa:{fuoco:'Le forge di Fonte Rossa lavorano di notte: stanno forgiando lame d\'argento.',acqua:'Il pozzo del cortile è salato come il lago di Alfea.',terra:'Sotto il campo d\'addestramento corre un tunnel che punta verso Alfea.',aria:'«Il Capitano Hale e la Preside hanno litigato. Si è sentito fino alle scuderie.»',mente:'I cadetti hanno paura di non essere abbastanza. Caspian più di tutti.',luce:'Sullo stendardo rosso, cucito in filo d\'oro, uno stemma che non è di Eraklyon.',spec:'Rastrelliera nord: manca una lama d\'argento. Nessuno l\'ha segnalata.'},
 torrenuvola:{fuoco:'Le candele di Torre Nuvola bruciano al contrario: la cera sale.',acqua:'Gli specchi della sala grande sono bagnati dall\'interno.',terra:'La torre affonda di un dito ogni anno. Le streghe dicono che è la montagna a tirarla giù.',aria:'«La Rettrice Graymere ha chiesto di parlare con Noor. Da sola.»',mente:'Qui nessuno pensa ad alta voce: le streghe hanno imparato a schermarsi.',luce:'Nella biblioteca proibita c\'è un libro che si illumina quando gli passi accanto: «Il Coro, prima del Coro».',spec:'Pericolo alto. Nessuno Specialista è mai entrato. Nessuno è uscito per raccontarlo.'},
 solaria:{fuoco:'Nel camino della corte bruciano lettere ogni sera. Una porta il nome di Isla.',acqua:'Le fontane del palazzo del sole sono asciutte da settembre.',terra:'I giardini reali sono stati piantati con alberi di Linphea, comprati a forza.',aria:'«Lady Vey non è qui per Alfea. È qui per i Changeling.»',mente:'La Regina ha paura di una sola persona: la Preside di Alfea.',luce:'Sullo stemma di Solaria, alla luce giusta, c\'è un tredicesimo raggio.',spec:'La Guardia del sole ha raddoppiato i turni. Ufficialmente, per le feste.'},
 domino:{fuoco:'Sotto il ghiaccio qualcosa brucia ancora. Il tuo fuoco lo riconosce.',acqua:'Il mare gelato di Domino ha la stessa temperatura del lago di Alfea. Esatta.',terra:'Il castello sommerso ha radici. Scendono verso un punto lontano, a est.',aria:'Il vento sul ghiaccio canta. Le parole sono quelle che Rhea capisce.',mente:'Qui sotto c\'è un dolore vecchio di secoli. Non è morto: dorme.',luce:'Nel ghiaccio, a luce radente, dodici sagome di fate in cerchio. E una tredicesima, fuori.',spec:'Pericolo estremo. Nessuna via di ritorno sicura dopo il tramonto.'},
 linphea:{fuoco:'Le foreste di Linphea temono il fuoco. Il tuo, quest\'inverno, un po\' meno.',acqua:'I laghi dei fiori sono pieni di una luce azzurra che sale dal fondo.',terra:'Le piante ricordano tutto, e da settembre ripetono una parola sola: «scendere».',aria:'«A Linphea sono nati più Changeling che in cent\'anni. Nessuno sa perché.»',mente:'Tutta la foresta trattiene il fiato.',luce:'I fiori che si accendono di notte formano una freccia. Punta ad Alfea.',spec:'Pericolo basso. Le foreste ti accolgono, se le rispetti.'},
 eraklyon:{fuoco:'Nelle caserme bruciano i registri di arruolamento. Quelli di quest\'anno.',acqua:'I porti del nord sono chiusi perché il mare, lassù, ha smesso di muoversi.',terra:'Le mura della capitale sono state rinforzate in fretta, da novembre.',aria:'«Il Re manda dieci Specialisti ad Alfea a gennaio. Non per l\'addestramento.»',mente:'Ilya ha nostalgia di casa, e vergogna di averla.',luce:'Sul portone del porto di Vessa, il segno della Congrega, raschiato via male.',spec:'Eraklyon prepara una guerra. Non dice contro chi.'},
 vespro:{}
};
const RUM={rhea:'Dicono che a Genova abbia dato fuoco a un ristorante. È vero.',caspian:'Dicono che non sappia nuotare. Dicono bene.',seren:'Dicono che sia qui per spiare la Preside.',noor:'Dicono che senta i battiti attraverso i muri.',tobias:'Dicono che dorma nelle serre, con le piante.',ilya:'Dicono che abbia la chiave della Biblioteca.',isla:'Dicono che avesse già le Ali. Nessuno gliele ha mai viste.'};
const EPS=[['lago','Il lago non riflette le stelle','rhea,caspian,noor',1,4,'Coprifuoco','12 min fa','topic-lago','Rhea, Caspian e Noor sfidano il coprifuoco per trovare il punto in cui la Barriera canta più forte. Il lago non riflette le stelle, e sotto l\'acqua qualcosa respira.'],['bosco','Contare i Muti','caspian,ilya',3,6,'Coprifuoco','2 ore fa','sezione-bosco','Dal tetto della torre est Ilya li conta ogni notte. Stanotte Caspian lo segue oltre la Barriera, per vederli da vicino.'],['biblioteca','La pagina mancante','tobias,seren',2,4,'Giorno','1 ora fa','sezione-biblioteca','Tobias e Seren cercano nei sotterranei la pagina strappata dal Registro di Aster Dell. Ottilie Wren non deve saperlo.'],['magix','Sabato a Magix','ilya,seren',2,6,'Giorno','30 min fa','sezione-magix','Un permesso falso, un locale sul fiume e una strega di Torre Nuvola che sa troppe cose su Isla.'],['solaria','Lettera da Solaria','seren',3,4,'Giorno','5 ore fa','sezione-solaria','Seren apre finalmente la lettera di sua madre. Dentro c\'è un ordine, e un nome.'],['domino','Spedizione a Domino','rhea,tobias',1,6,'Giorno','1 giorno fa','sezione-domino','Rhea vuole sapere perché capisce le parole del canto. La risposta, forse, è sotto il ghiaccio di Domino.']];
const POSTER=[['noor',0,16,25,68,1],['isla',15,7,26,74,2],['rhea',33,3,34,95,4],['seren',58,8,26,74,2],['tobias',75,17,25,68,1]];
const SIMG={castello:'1733119447611-501a21357d0c',dormitori:'1789265177298-11c0ee3778c9',biblioteca:'1663729222408-13f44951492c',serre:'1781373470544-cd61b2705b65',lago:'1560884615-9b38c5d6a5ed',barriera:'1578147063111-9ffec96050cd',bosco:'1641667838410-b257ca266e38',aster:'1592870948178-1e44989d7f63',magix:'1557515126-1bf9ada5cb93',fonterossa:'1766191395451-91c79c6ed395',torrenuvola:'1707132676582-a021c34f62dd',solaria:'1600324832899-4031cd16c99c',domino:'1707657543705-3a0808e0241e',linphea:'1794713770610-366086ae406c',eraklyon:'1560094287-da4fd3037cc0',portale:'1496156298940-6902fc34e55d',vespro:'1535905496755-26ae35d0ae54'};
const PIMG={rhea:'1658336842029-b24b44a1e75f',caspian:'1726140871959-89036cd0d6a3',seren:'1674932668403-33398b81c92f',noor:'1529218164294-0d21b06ea831',tobias:'1659093728055-45f8275166d9',ilya:'1618051236338-32cd7d37ee8f',isla:'1534528741775-53994a69daeb'};
const ZONE={bosco:'Oltre la Barriera',aster:'Oltre la Barriera',portale:'Il Primo Mondo',magix:'Dimensione Magica',fonterossa:'Dimensione Magica',torrenuvola:'Dimensione Magica',solaria:'I Regni',domino:'I Regni',linphea:'I Regni',eraklyon:'I Regni',vespro:'Sezione nascosta'};
const MUTI=[[7,30,'dal 3 ottobre'],[13,38,'dal 19 ottobre'],[47,16,'dal 2 novembre'],[62,20,'dal 20 novembre'],[69,31,'dal 2 dicembre'],[78,23,'dal 9 dicembre'],[87,35,'dal 14 dicembre'],[93,27,'da stanotte']];

const SYMBOLS_HTML = "<svg width=\"0\" height=\"0\" style=\"position:absolute\" aria-hidden=\"true\">\n <symbol id=\"s-fuoco\" viewBox=\"0 0 24 24\"><path d=\"M12 2.5c1.2 4 5.5 5.6 5.5 10.6a5.5 5.5 0 0 1-11 0c0-2.8 1.6-3.9 2.2-5.6.6 1.6 1.7 2.4 2.8 2.8C11.2 7.8 11.4 5.3 12 2.5z\"/></symbol>\n <symbol id=\"s-acqua\" viewBox=\"0 0 24 24\"><path d=\"M12 2.8s6.2 7.1 6.2 11.4a6.2 6.2 0 0 1-12.4 0C5.8 9.9 12 2.8 12 2.8z\"/><path d=\"M9 14.5a3 3 0 0 0 3 3\"/></symbol>\n <symbol id=\"s-terra\" viewBox=\"0 0 24 24\"><path d=\"M5 19.5c0-8.4 6.1-14.5 14.5-14.5 0 8.4-6.1 14.5-14.5 14.5z\"/><path d=\"M5 19.5l8.5-8.5\"/></symbol>\n <symbol id=\"s-aria\" viewBox=\"0 0 24 24\"><path d=\"M3 8.5h10a3 3 0 1 0-3-3M3 13h14.5a3 3 0 1 1-3 3M3 17.5h6.5\"/></symbol>\n <symbol id=\"s-mente\" viewBox=\"0 0 24 24\"><path d=\"M2.5 12s3.8-6.2 9.5-6.2 9.5 6.2 9.5 6.2-3.8 6.2-9.5 6.2S2.5 12 2.5 12z\"/><circle cx=\"12\" cy=\"12\" r=\"2.6\"/></symbol>\n <symbol id=\"s-luce\" viewBox=\"0 0 24 24\"><path d=\"M12 2.5l2 7 7.2 2.5-7.2 2.5-2 7-2-7L2.8 12 10 9.5z\"/></symbol>\n <symbol id=\"s-spec\" viewBox=\"0 0 24 24\"><path d=\"M14.5 3.5L20.5 3.4 20.4 9.4 9.6 20.2 3.7 14.3z\"/><path d=\"M3.5 20.5l2.8-2.8M6.2 13.2l4.6 4.6\"/></symbol>\n <symbol id=\"s-sangue\" viewBox=\"0 0 24 24\"><path d=\"M12 2.8s6.2 7.1 6.2 11.4a6.2 6.2 0 0 1-12.4 0C5.8 9.9 12 2.8 12 2.8z\"/><path d=\"M14.6 11.2a4 4 0 1 1-4.3 5.6 3.2 3.2 0 0 0 4.3-5.6z\"/></symbol>\n <symbol id=\"s-barriera\" viewBox=\"0 0 24 24\"><path d=\"M3 19a9 10 0 0 1 18 0\"/><path d=\"M7 19a5 6 0 0 1 10 0\"/><path d=\"M2 19h20\"/></symbol>\n <symbol id=\"i-chat\" viewBox=\"0 0 24 24\"><path d=\"M4 5h16v11H9.5L5 20v-4H4z\"/></symbol>\n <symbol id=\"i-mail\" viewBox=\"0 0 24 24\"><path d=\"M3.5 6h17v12h-17z\"/><path d=\"M3.5 7l8.5 6 8.5-6\"/></symbol>\n <symbol id=\"i-bell\" viewBox=\"0 0 24 24\"><path d=\"M6 16.5V11a6 6 0 0 1 12 0v5.5l1.8 1.8H4.2z\"/><path d=\"M10 21h4\"/></symbol>\n <symbol id=\"i-search\" viewBox=\"0 0 24 24\"><circle cx=\"10.5\" cy=\"10.5\" r=\"6.5\"/><path d=\"M20 20l-4.6-4.6\"/></symbol>\n <symbol id=\"i-user\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21c1-4.6 4.6-6.6 8-6.6s7 2 8 6.6\"/></symbol>\n <symbol id=\"i-menu\" viewBox=\"0 0 24 24\"><path d=\"M4 7h16M4 12h16M4 17h16\"/></symbol>\n <symbol id=\"i-close\" viewBox=\"0 0 24 24\"><path d=\"M6 6l12 12M18 6L6 18\"/></symbol>\n <symbol id=\"i-uff\" viewBox=\"0 0 24 24\"><path d=\"M6 3h9l3.5 3.5V21H6z\"/><path d=\"M9 9.5h6.5M9 13h6.5M9 16.5h4\"/></symbol>\n <symbol id=\"i-amm\" viewBox=\"0 0 24 24\"><path d=\"M5 4h14v16H5z\"/><path d=\"M8.5 12.2l2.6 2.6 4.6-5.4\"/></symbol>\n <symbol id=\"i-bib\" viewBox=\"0 0 24 24\"><path d=\"M4 4h4v16H4zM10 4h4v16h-4z\"/><path d=\"M16.2 5.2l3.8 1-3.4 13.6-3.8-1\"/></symbol>\n <symbol id=\"i-gri\" viewBox=\"0 0 24 24\"><path d=\"M5 5a2 2 0 0 1 2-2h12v15H7a2 2 0 0 0-2 2z\"/><path d=\"M5 20a2 2 0 0 0 2 2h12v-4\"/><path d=\"M12 6.5l1 2.6 2.6 1-2.6 1-1 2.6-1-2.6-2.6-1 2.6-1z\"/></symbol>\n <symbol id=\"i-bac\" viewBox=\"0 0 24 24\"><path d=\"M4 5h16v12H4z\"/><path d=\"M8.5 17l-2 4M15.5 17l2 4M8 9h4M8 12.5h7.5\"/></symbol>\n <symbol id=\"i-sal\" viewBox=\"0 0 24 24\"><path d=\"M3.5 20.5V9.2L12 3.8l8.5 5.4v11.3z\"/><path d=\"M9 20.5v-5.2h6v5.2\"/><path d=\"M12 9.6v2.4\"/></symbol>\n</svg>";
const WINGS_HTML = "<svg width=\"0\" height=\"0\" style=\"position:absolute\" aria-hidden=\"true\">\n <defs>\n  <g id=\"wdefs\"></g>\n  <symbol id=\"w-ali\" viewBox=\"-220 -200 440 360\" overflow=\"visible\">\n   <g class=\"wl\"><path class=\"wu\" d=\"M8-6C18-84 80-168 166-184C194-188 204-166 192-144C158-88 96-30 8-6Z\"/><path class=\"wd\" d=\"M8 4C58 16 118 52 130 104C136 132 114 146 92 132C60 108 28 54 8 4Z\"/><path class=\"wv\" d=\"M10-6Q86-96 180-170M10-4Q96-58 168-118M10 4Q70 52 112 120M10 4Q86 36 124 84\"/></g>\n   <g class=\"wr\" transform=\"scale(-1,1)\"><path class=\"wu\" d=\"M8-6C18-84 80-168 166-184C194-188 204-166 192-144C158-88 96-30 8-6Z\"/><path class=\"wd\" d=\"M8 4C58 16 118 52 130 104C136 132 114 146 92 132C60 108 28 54 8 4Z\"/><path class=\"wv\" d=\"M10-6Q86-96 180-170M10-4Q96-58 168-118M10 4Q70 52 112 120M10 4Q86 36 124 84\"/></g>\n  </symbol>\n  <symbol id=\"w-incanto\" viewBox=\"-260 -250 520 500\" overflow=\"visible\">\n   <g class=\"wl\"><path class=\"wu\" d=\"M8-8C14-110 96-216 210-236C244-240 256-212 240-184C196-112 110-36 8-8Z\"/><path class=\"wd\" d=\"M8 6C70 22 146 64 160 128C166 160 140 176 112 160C72 132 32 66 8 6Z\"/><path class=\"wd\" d=\"M12 10C34 70 46 150 28 236C20 170 10 96 12 10Z\"/><path class=\"wv\" d=\"M10-8Q110-120 226-214M10-6Q116-70 206-150M10 6Q86 64 138 148M10 6Q104 44 154 106M14 14Q32 110 28 220\"/></g>\n   <g class=\"wr\" transform=\"scale(-1,1)\"><path class=\"wu\" d=\"M8-8C14-110 96-216 210-236C244-240 256-212 240-184C196-112 110-36 8-8Z\"/><path class=\"wd\" d=\"M8 6C70 22 146 64 160 128C166 160 140 176 112 160C72 132 32 66 8 6Z\"/><path class=\"wd\" d=\"M12 10C34 70 46 150 28 236C20 170 10 96 12 10Z\"/><path class=\"wv\" d=\"M10-8Q110-120 226-214M10-6Q116-70 206-150M10 6Q86 64 138 148M10 6Q104 44 154 106M14 14Q32 110 28 220\"/></g>\n  </symbol>\n </defs>\n</svg>";
const BIB_HTML = "<section class=\"view\" id=\"v-biblioteca\">\n <div class=\"phead\"><div class=\"ph\"><img src=\"https://images.unsplash.com/photo-1663729222408-13f44951492c?auto=format&fit=crop&w=2200&q=70\" alt=\"Una lunga biblioteca con volta a botte e scaffali scuri\"></div><div class=\"shade\"></div>\n  <div class=\"wrap\"><div class=\"crumb\"><a href=\"#home\">Home</a><span>/</span><span>La Biblioteca</span></div><h1>La Biblioteca</h1><p class=\"lede\">Tutto quello che serve sapere per mettere piede ad Alfea. Il resto è sottochiave, nei sotterranei.</p></div></div>\n <div class=\"wrap band\">\n  <div class=\"book\">\n   <nav class=\"toc\" id=\"toc\" aria-label=\"Capitoli\"></nav>\n   <div id=\"chaps\">\n    <article class=\"chap\" id=\"c-premessa\"><h2>La Barriera canta</h2>\n     <p>Anno accademico 2026/27. Quattro anni dopo gli eventi che ad Alfea tutti chiamano soltanto «la Saga», il collegio ha ripreso a vivere: lezioni, rivalità tra suite, feste clandestine al lago, il campo degli Specialisti che risuona di lame all'alba.</p>\n     <p>Poi, la notte dell'equinozio d'autunno, la Barriera ha cominciato a cantare. Pochi giorni dopo, ai margini del Bosco, sono comparsi i Muti. Il 2 dicembre Isla Merrow è scomparsa, e sua madre è una delle nove superstiti del Coro che ha tessuto la Barriera.</p>\n     <p class=\"q\">Il gioco parte da qui: una scuola che finge di essere normale, un mistero che sta sotto il lago e una notte, il 21 dicembre, in cui tutto può rompersi.</p>\n    </article>\n    <article class=\"chap\" id=\"c-mondi\"><h2>L'Oltremondo e il Primo Mondo</h2>\n     <p>L'Oltremondo è il mondo della magia: regni, corti, foreste antiche e creature che nel Primo Mondo, il nostro, sopravvivono solo nelle fiabe. I due mondi si toccano attraverso pochi portali, sorvegliati e spesso instabili.</p>\n     <p>La tecnologia del Primo Mondo arriva a pezzi. Ad Alfea i telefoni funzionano e la musica pure, ma il segnale muore vicino alla Barriera e nessun incantesimo ha mai riparato uno schermo rotto.</p>\n    </article>\n    <article class=\"chap\" id=\"c-alfea\"><h2>Alfea</h2>\n     <p>Il collegio di Alfea sorge nel regno di Solaria, su un colle circondato da boschi e da un lago. Ci studiano fate dei sei elementi e Specialisti, combattenti senza magia addestrati a proteggerle e a combattere al loro fianco. Si entra a diciotto anni, si resta per tre.</p>\n     <p>Le fate vivono in suite da quattro a sei nei dormitori dell'ala ovest; gli Specialisti nella loro Sala, oltre il cortile. Le giornate sono fatte di lezioni di controllo, storia dell'Oltremondo, erbe e pozioni, allenamenti e, da dicembre, coprifuoco: dalle 22 alle 6 nessuno esce dal castello.</p>\n     <p>Alfea è guidata da Maren Ashcombe, fata della Mente, terza preside in cinque anni. È rispettata, temuta e, dicono, sente le bugie prima che vengano dette. Al suo fianco il Capitano Corvin Hale, a capo degli Specialisti, e Ottilie Wren, bibliotecaria e fata della Luce, che non ha mai ammesso l'esistenza dei sotterranei.</p>\n    </article>\n    <article class=\"chap\" id=\"c-barriera\"><h2>La Barriera e il Coro dei Dodici</h2>\n     <p>La Barriera è la cupola di magia che protegge Alfea dal Bosco. Crollata e ricostruita più di una volta, nel 2023 è stata ritessuta da dodici fate, due per ogni elemento: il Coro dei Dodici. Ognuna ha lasciato nella trama un filo della propria voce.</p>\n     <p>Del Coro ne restano nove. Tre sono morte negli ultimi due anni, tutte d'inverno, tutte nel sonno. Cordelia Merrow, la madre di Isla, è una delle nove.</p>\n     <p class=\"q\">Alcuni studenti sostengono che il canto della Barriera abbia dodici voci. Altri giurano che siano tredici.</p>\n    </article>\n    <article class=\"chap\" id=\"c-elementi\"><h2>I sei elementi</h2>\n     <p>La magia delle fate nasce dalle emozioni e passa attraverso un elemento. Ogni fata ne ha uno: lo scopre di solito tra i dodici e i diciassette anni, e ad Alfea impara a non farsi bruciare da lui.</p>\n     <div class=\"elgrid\" id=\"elgrid\"></div>\n     <p>Le fate rare (Ombra, Metallo, elementi doppi) esistono solo nei libri, e la Biblioteca tiene quei libri sottochiave.</p>\n    </article>\n    <article class=\"chap\" id=\"c-spec\"><h2>Gli Specialisti</h2>\n     <p>Ragazze e ragazzi senza magia, addestrati alla spada, all'arco, alla lancia e alla strategia. Vivono nella Sala degli Specialisti e rispondono al Capitano Hale.</p>\n     <p>Da quando sono comparsi i Muti pattugliano il margine della Barriera ogni notte, spesso in coppia con una fata. Nessuno lo dice ad alta voce, ma è così che nasce metà delle storie d'amore di Alfea.</p>\n    </article>\n    <article class=\"chap\" id=\"c-bruciati\"><h2>I Bruciati e i Muti</h2>\n     <p>I Bruciati sono creature dalla pelle carbonizzata che portano via magia e vita. L'Oltremondo li ha creduti scomparsi per sedici anni, finché la Saga non li ha riportati nel Bosco.</p>\n     <p>I Muti sono qualcosa di nuovo. Hanno l'aspetto dei Bruciati ma non attaccano, non fuggono, non rispondono alla luce. Stanno al margine del Bosco, di notte, e guardano il castello. Ogni volta che la Barriera si incrina se ne conta uno in più.</p>\n    </article>\n    <article class=\"chap\" id=\"c-streghe\"><h2>Le Streghe di Sangue</h2>\n     <p>Le Streghe di Sangue praticano la magia che prende invece di creare: la sottraggono ad altre fate, al sangue, alla terra. Dopo la Saga sono state disperse e il loro nome è diventato un insulto da corridoio.</p>\n     <p>Eppure nei bagni del terzo piano qualcuno continua a disegnare una falce di luna rovesciata.</p>\n    </article>\n    <article class=\"chap\" id=\"c-changeling\"><h2>Changeling</h2>\n     <p>Fate nate nell'Oltremondo e cresciute nel Primo Mondo, scambiate da neonate con bambini umani. Scoprono la magia tardi, di solito nel peggiore dei modi.</p>\n     <p>Quest'anno Alfea ne ha accolti quattordici, un record. Nessuno sa spiegare perché, e quasi tutti sentono il canto della Barriera. La Corona di Solaria vuole sapere il perché, e ha mandato qualcuno a scoprirlo.</p>\n    </article>\n    <article class=\"chap\" id=\"c-regni\"><h2>La Dimensione Magica</h2>\n     <p>Alfea non è sola. Sul fiume che scende dalle montagne sorge <b>Magix</b>, la città delle tre scuole: ponti di vetro, mercati notturni, locali dove fate, Specialisti e streghe fingono di andare d'accordo. Sulla collina di fronte ad Alfea c'è <b>Fonte Rossa</b>, la fortezza dove si formano gli Specialisti dopo il Trattato. A nord, sempre avvolta in una nuvola, <b>Torre Nuvola</b>: chiusa dopo la guerra delle Streghe di Sangue, riaperta nel 2024 per le streghe che hanno rinunciato al sangue.</p>\n     <p>Oltre le tre scuole ci sono i regni. <b>Solaria</b>, il regno del sole, ospita Alfea e pretende di dirigerla: corte splendida, rigida, ossessionata dalle successioni. <b>Eraklyon</b>, il regno dei guerrieri, manda a Fonte Rossa i suoi figli migliori. <b>Linphea</b> è il regno delle piante, foreste che respirano e villaggi dentro gli alberi. <b>Andros</b> è il regno dei mari, da cui viene Isla Merrow. E poi <b>Domino</b>, il regno perduto sotto il ghiaccio, dove un tempo viveva la Fiamma del Drago: nessuno ci abita da secoli, e da settembre il suo ghiaccio canta con la voce della Barriera.</p>\n     <p>Nel 2024 Solaria ed Eraklyon hanno firmato il Trattato dei Due Regni, che affida Alfea a un Consiglio misto. Da allora ogni decisione della Preside passa da due corti che non si fidano l'una dell'altra.</p>\n    </article>\n    <article class=\"chap\" id=\"c-crono\"><h2>Cronologia</h2>\n     <div class=\"tl\" id=\"tl\"></div>\n    </article>\n    <article class=\"chap\" id=\"c-fazioni\"><h2>Le fazioni</h2>\n     <p>Sette forze si muovono attorno ad Alfea, ognuna con un Orologio che avanza mentre giocate: la Presidenza, la Corona di Solaria, Fonte Rossa, Torre Nuvola, il Coro dei Dodici, i Muti e una settima che nessuno ha ancora nominato.</p>\n     <p><a class=\"linkish\" href=\"#cronaca\">Vedi gli Orologi nella Cronaca</a></p>\n    </article>\n    <article class=\"chap\" id=\"c-tono\"><h2>Tono e temi</h2>\n     <p>Alfea è un young adult per adulti: drammi da collegio e lealtà di suite, magia che nasce dalle emozioni, mostri nel bosco, politica di corte. Tutti i personaggi sono originali; i protagonisti della serie sono leggende, non comparse.</p>\n     <p>Ogni orientamento e identità è benvenuto. Le corti dell'Oltremondo hanno le loro chiusure (Solaria pretende eredi e matrimoni utili) e il gioco può raccontarle senza mai sposarle.</p>\n    </article>\n   \n  </div>\n </div>\n</section>\n\n<!-- ======================= GRIMORIO ======================= -->\n";
const GRIM_HTML = "<section class=\"view\" id=\"v-grimorio\">\n <div class=\"phead\"><div class=\"ph\"><img src=\"https://images.unsplash.com/photo-1719674572373-af26318f86fb?auto=format&fit=crop&w=2200&q=70\" alt=\"Una fiamma che nasce dal palmo di una mano\"></div><div class=\"shade\"></div>\n  <div class=\"wrap\"><div class=\"crumb\"><a href=\"#home\">Alfea</a><span>/</span><span>Il Grimorio</span></div><h1>Forgiati nel Fato</h1><p class=\"lede\">Il sistema di Alfea: Forged in the Dark riscritto per il forum. Magia che nasce dalle emozioni, tiri veloci, Orologi che muovono il mondo anche senza un master.</p></div></div>\n <div class=\"wrap band\">\n  <section class=\"gsec\">\n   <h2>Il tiro</h2>\n   <p>Tiri tanti d6 quanti i pallini dell'azione e guardi il dado più alto. Con 6 ce la fai, con 4 o 5 ce la fai ma paghi un prezzo, con 1, 2 o 3 le cose vanno male. Due 6 sono un critico. Con zero pallini tiri due dadi e tieni il più basso.</p>\n   <div class=\"roller\">\n    <div class=\"ctl\">\n     <div class=\"fld\"><span>Pallini nell'azione</span><div class=\"seg\" id=\"r-dots\"></div></div>\n     <div class=\"fld\"><span>Dadi bonus</span><div class=\"seg\" id=\"r-bon\"><button data-b=\"spinta\" aria-pressed=\"false\">Spinta, 2 Stress</button><button data-b=\"aiuto\" aria-pressed=\"false\">Aiuto</button><button data-b=\"fiamma\" aria-pressed=\"false\">Fiamma</button></div></div>\n     <div class=\"fld\"><span>Posizione</span><div class=\"seg\" id=\"r-pos\"><button aria-pressed=\"false\">Controllata</button><button aria-pressed=\"true\">Rischiosa</button><button aria-pressed=\"false\">Disperata</button></div></div>\n     <div class=\"fld\"><span>Effetto</span><div class=\"seg\" id=\"r-eff\"><button aria-pressed=\"false\">Limitato</button><button aria-pressed=\"true\">Normale</button><button aria-pressed=\"false\">Grande</button></div></div>\n     <button class=\"btn\" id=\"r-go\" style=\"justify-self:start\">Tira i dadi</button>\n    </div>\n    <div class=\"out\">\n     <div class=\"dice\" id=\"r-dice\"></div>\n     <div class=\"res\" id=\"r-res\"><b>Pronto a tirare</b><p>Scegli i pallini, i bonus, la posizione e l'effetto.</p></div>\n     <div class=\"copyline\" id=\"r-line\">Il risultato apparirà qui, pronto da incollare nel post.</div>\n     <button class=\"btn ghost\" id=\"r-copy\" style=\"align-self:start\">Copia per il post</button>\n    </div>\n   </div>\n  </section>\n  <section class=\"gsec\">\n   <h2>Attributi e azioni</h2>\n   <p>Tre attributi, quattro azioni ciascuno. Un personaggio parte con sette pallini da distribuire (massimo due per azione) più quelli della sua Via. Per resistere a una conseguenza tiri l'attributo: un dado per ogni azione che ha almeno un pallino.</p>\n   <div class=\"acts\">\n    <div><h3>Intuito <small>capire</small></h3><dl><dt>Studiare</dt><dd>Leggere, ricercare, capire un incantesimo o una persona.</dd><dt>Scrutare</dt><dd>Osservare un luogo, notare dettagli, prevedere cosa succederà.</dd><dt>Rintracciare</dt><dd>Seguire tracce, cercare qualcuno, cacciare.</dd><dt>Distillare</dt><dd>Pozioni, erbe, rimedi e sabotaggi alchemici.</dd></dl></div>\n    <div><h3>Prodezza <small>agire</small></h3><dl><dt>Combattere</dt><dd>Corpo a corpo, duello, rissa.</dd><dt>Sgattaiolare</dt><dd>Muoversi non visti, forzare serrature, sfidare il coprifuoco.</dd><dt>Manovrare</dt><dd>Correre, arrampicarsi, schivare, cavalcare.</dd><dt>Spezzare</dt><dd>Forza bruta: sfondare, abbattere, demolire.</dd></dl></div>\n    <div><h3>Animo <small>sentire</small></h3><dl><dt>Evocare</dt><dd>Incanalare il proprio elemento. Solo le fate.</dd><dt>Persuadere</dt><dd>Convincere, mentire, sedurre.</dd><dt>Comandare</dt><dd>Imporsi, guidare un gruppo, intimidire.</dd><dt>Sintonizzare</dt><dd>Entrare in sintonia con persone, luoghi, magia altrui.</dd></dl></div>\n   </div>\n  </section>\n  <section class=\"gsec\">\n   <h2>La Fiamma</h2>\n   <p>Nella serie la magia delle fate esplode quando le emozioni sono troppo forti. Qui funziona così: ogni fata sceglie un'Emozione-àncora (Rabbia, Paura, Amore, Dolore, Orgoglio o Speranza).</p>\n   <div class=\"rules\">\n    <div><h3>Accendersi</h3><p>Quando Evochi mentre la tua emozione è viva nella scena, prendi un dado in più e segni 1 Fiamma. La Fiamma ha quattro caselle e si svuota solo nel tempo libero, con il Rifugio.</p><span class=\"track fi\"><i class=\"f\"></i><i class=\"f\"></i><i></i><i></i></span></div>\n    <div><h3>Sovraccarico</h3><p>Quando la quarta casella si riempie, il tuo prossimo incantesimo ha effetto Grande ma sfugge al controllo: chi risponde dopo di te descrive cosa brucia, si allaga o si spezza. Poi la Fiamma si azzera e ottieni un Segno, una cicatrice permanente della magia.</p></div>\n   </div>\n  </section>\n  <section class=\"gsec\" id=\"trasformazione\">\n   <h2>La Trasformazione</h2>\n   <p>Ogni fata attraversa tre stadi. Ad Alfea, quest'anno, nessuno ha ancora l'Incanto: il primo che lo raggiunge cambia la storia.</p>\n   <div class=\"trlv\" id=\"trlv\"></div>\n   <p class=\"small muted\" style=\"margin:18px 0 0\">Gli Specialisti non si trasformano: al posto delle Ali hanno l'equipaggiamento di Fonte Rossa (vedi la loro Via). Le Streghe di Sangue non hanno ali: hanno la Corona di Spine, e non la vuole nessuno.</p>\n  </section>\n  <section class=\"gsec\">\n   <h2>Stress, traumi e danni</h2>\n   <div class=\"rules\">\n    <div><h3>Stress</h3><ul><li>Nove caselle. Spingersi costa 2 Stress: un dado in più, o un effetto migliore.</li><li>Resistere a una conseguenza: tiri l'attributo e segni 6 meno il dado più alto. Con un critico recuperi 1 Stress.</li><li>Oltre la nona casella: un Trauma, e sei fuori dalla scena. Al quarto Trauma il personaggio lascia Alfea.</li><li>Traumi: Freddo, Ossessionato, Paranoico, Spericolato, Fragile, Instabile.</li></ul></div>\n    <div><h3>Danni</h3><ul><li><b>Lieve</b>: effetto ridotto sulle azioni che coinvolge.</li><li><b>Moderato</b>: un dado in meno.</li><li><b>Grave</b>: non agisci senza l'aiuto di qualcuno.</li><li><b>Fatale</b>: si muore, o peggio. Solo con il consenso di chi gioca il personaggio.</li></ul></div>\n   </div>\n  </section>\n  <section class=\"gsec\">\n   <h2>Le Vie</h2>\n   <p>La Via è il playbook: dice che magia (o che lama) porti ad Alfea. Si parte con un'abilità a scelta e se ne guadagna una ogni otto punti esperienza di Via.</p>\n   <div class=\"vie\" id=\"vie\"></div>\n  </section>\n  <section class=\"gsec\">\n   <h2>La Suite</h2>\n   <p>Come nella serie, si vive in suite, e la suite è la squadra. Ha un tipo, una Fama, un Sospetto (nove caselle: alla nona arriva il Richiamo della Preside) e dei Favori da spendere.</p>\n   <div class=\"rules\" id=\"suitetypes\"></div>\n  </section>\n  <section class=\"gsec\">\n   <h2>Orologi, tempo libero, esperienza</h2>\n   <div class=\"rules\">\n    <div><h3>Orologi</h3><p>Cerchi divisi in 4, 6, 8 o 12 spicchi. Ogni Orologio è un pericolo o un progetto: quando si riempie, succede. Ogni giocata ne ha uno suo; quelli delle fazioni avanzano quando una giocata si chiude, quelli maggiori (la Barriera, il Canto) li muove lo staff.</p></div>\n    <div><h3>Tempo libero</h3><p>Tra una giocata e l'altra ogni personaggio fa due azioni: allenarsi, curarsi, un progetto a lungo termine, una lezione privata o il Rifugio, che svuota Stress e Fiamma. Esagerare con il Rifugio fa salire il Sospetto della suite.</p></div>\n    <div><h3>Esperienza</h3><p>A fine giocata segni un punto per ognuna: hai tirato in posizione disperata; hai mostrato la tua Emozione-àncora o il tuo passato; hai messo alla prova un Legame. Otto punti in un attributo danno un pallino, otto nella Via una nuova abilità.</p></div>\n    <div><h3>Legami</h3><p>Ogni personaggio ha almeno tre Legami con altri personaggi o con le fazioni. Quando agisci per (o contro) un Legame puoi chiedere a chi lo gioca un dado di Aiuto, o offrirgli una complicazione.</p></div>\n   </div>\n  </section>\n  <section class=\"gsec\" style=\"margin-bottom:0\">\n   <h2>Giocare senza master</h2>\n   <p>Il forum deve funzionare anche quando lo staff dorme. Cinque regole tengono il gioco libero e onesto.</p>\n   <div class=\"rules\">\n    <div><ol><li><b>Apertura</b>: chi apre la giocata dichiara luogo, momento (giorno o coprifuoco), obiettivo e un Orologio di 4 o 6 spicchi.</li><li><b>Tiri liberi</b>: dichiari azione, posizione ed effetto. Se nessuno obietta nel post successivo, valgono.</li><li><b>Regola del Testimone</b>: con un successo parziale o un fallimento, è chi risponde dopo di te a scegliere la conseguenza.</li></ol></div>\n    <div><ol start=\"4\"><li><b>Chiusura</b>: chi chiude la giocata compila la scheda di chiusura: esperienza, Fama, Sospetto e una o due tacche sugli Orologi di fazione toccati.</li><li><b>Eventi</b>: una volta al mese lo staff muove gli Orologi maggiori e apre un evento per tutti, come la Notte più Lunga.</li></ol></div>\n   </div>\n  </section>\n </div>\n</section>\n\n";
/* ================= NUCLEO ================= */
const d = document, H = d.documentElement;
const VERSION = (window.ALF && window.ALF.v) || "dev";
const CFGW = window.ALF || {};
const $ = (s, r) => (r || d).querySelector(s), $$ = (s, r) => Array.from((r || d).querySelectorAll(s));
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const txt = e => e ? (e.textContent || "").replace(/\s+/g, " ").trim() : "";
const MARKS = new RegExp("[" + String.fromCharCode(768) + "-" + String.fromCharCode(879) + "]", "g");
const fold = s => String(s || "").toLowerCase().normalize("NFD").replace(MARKS, "").trim();
const el = (tag, cls, html) => { const e = d.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const ls = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem("alf:" + k) || "null"); if (v === null) localStorage.removeItem("alf:" + k); else localStorage.setItem("alf:" + k, JSON.stringify(v)); } catch (e) { return null; } };
const ss = (k, v) => { try { if (v === undefined) return JSON.parse(sessionStorage.getItem("alf:" + k) || "null"); if (v === null) sessionStorage.removeItem("alf:" + k); else sessionStorage.setItem("alf:" + k, JSON.stringify(v)); } catch (e) { return null; } };
const sget = k => { const v = ls(k); return v == null ? null : String(v); };
const sset = (k, v) => ls(k, v);
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const safe = (fn, name) => { try { return fn(); } catch (e) { if (window.console) console.warn("[Alfea] " + (name || ""), e); } };
const param = (k, url) => { const m = String(url || location.search).match(new RegExp("[?&]" + k + "=([^&#]*)", "i")); return m ? m[1] : ""; };
const nInt = s => parseInt(String(s || "0").replace(/\D/g, ""), 10) || 0;
const pad = n => String(n).padStart(2, "0");

/* le sezioni del forum */
const SEC = { regolamento: "65124130", schede: "65124131", approvate: "65124132", revisione: "65124133", richieste: "65124134", prestavolti: "65124135", legami: "65124136", sala: "65124137", archivio: "65124138",
  castello: "65124139", dormitori: "65124140", biblioteca: "65124141", serre: "65124142", lago: "65124143", barriera: "65124144", bosco: "65124145", aster: "65124146",
  magix: "65124147", fonterossa: "65124148", torrenuvola: "65124149", solaria: "65124150", domino: "65124151", linphea: "65124152", eraklyon: "65124153", portale: "65124154" };
const KEY_BY_F = {}; Object.keys(SEC).forEach(k => KEY_BY_F[SEC[k]] = k);
const GAME = SEZ.map(s => s.id).filter(k => SEC[k]);
const isGame = f => GAME.indexOf(KEY_BY_F[f]) > -1;
const placeOf = f => SEZ.find(s => s.id === KEY_BY_F[f]) || null;
const SHEETS = [SEC.approvate, SEC.revisione];

/* fotografie: Unsplash (id) oppure indirizzi completi (prestavolti) */
const U = (id, w = 1200, h = 0) => /^https?:/.test(id) ? id : `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}&crop=faces` : ""}&q=70`;
Object.assign(PIMG, {
  rhea: "https://64.media.tumblr.com/4d76e9a55ed4b415d1fcc5f1d35423b1/fab6a9241d69927b-16/s500x750/b5a8c6894c5ddc69bc82bf6e52f976496be9b085.pnj",
  noor: "https://64.media.tumblr.com/a2c04964e154a15e61dbf411655a7c1c/116b51c797958fec-89/s500x750/ca1611d3adef2ee4314b1977f8843f3a6a764fa8.pnj",
  seren: "https://64.media.tumblr.com/bc298b14aa3469e31a57e13f06fdf596/ef134f0fe983607b-47/s1280x1920/0ccc70160cf6df19cda41d8cab98f4e340b3bec6.png",
  ilya: "https://64.media.tumblr.com/9b2a20a39f4c26b0c20c909a945c5ced/06cd985e75ac5adc-e4/s1280x1920/1bdbdaefc0e1f89417cd99476facf9e244a0624d.gif",
  caspian: "https://64.media.tumblr.com/711d7b8e0fe782ba48e74b0387e4d02b/e52a42579a0e7a42-9d/s1280x1920/06676516be9943bd8290cb308fedfc2228b7d489.png"
});
const IMGP = (src, w, h) => /^https?:/.test(src || "") ? src : U(src, w, h);

/* ---------- ForumFree ---------- */
const api = u => fetch(u + (u.indexOf("?") > -1 ? "&" : "?") + "cookie=1", { credentials: "same-origin" }).then(r => { if (!r.ok) throw new Error("api " + r.status); return r.json(); });
const getDoc = u => fetch(u, { credentials: "same-origin" }).then(r => r.arrayBuffer()).then(b => new DOMParser().parseFromString(new TextDecoder("windows-1252").decode(b), "text/html"));
function unHtml(h) {
  const s = String(h || "").replace(/<br\s*\/?>/gi, "\n").replace(/<img [^>]*src="([^"]+)"[^>]*>/gi, " $1 ").replace(/<a [^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, (m, u, t) => /^https?:/.test(t.trim()) ? u.replace(/&amp;/g, "&") : t).replace(/<\/(p|div|li)>/gi, "\n").replace(/<[^>]+>/g, "");
  const t = d.createElement("textarea"); t.innerHTML = s; return t.value;
}
function ago(ms) {
  const s = Math.max(0, (Date.now() - ms) / 1000);
  if (!ms) return "";
  if (s < 60) return "adesso"; if (s < 3600) return Math.floor(s / 60) + " min fa"; if (s < 86400) return Math.floor(s / 3600) + " ore fa";
  const g = Math.floor(s / 86400); return g === 1 ? "ieri" : g + " giorni fa";
}
function parseWhen(str) {
  const low = String(str || "").toLowerCase(), now = new Date(); let day = null;
  const tm = low.match(/(\d{1,2}):(\d{2})/), dm = low.match(/(\d{1,2})\/(\d{1,2})\/(\d{2,4})/);
  if (/oggi|today/.test(low)) day = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  else if (/ieri|yesterday/.test(low)) day = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
  else if (dm) day = new Date(+dm[3] < 100 ? 2000 + +dm[3] : +dm[3], +dm[2] - 1, +dm[1]);
  if (!day) return 0; if (tm) day.setHours(+tm[1], +tm[2]); return day.getTime();
}
const apiDate = s => { const t = Date.parse(String(s || "").replace(" ", "T")); return isNaN(t) ? parseWhen(s) : t; };
const bodyId = () => d.body.id || "";
const fid = () => { const m = d.body.className.match(/(?:^|\s)f(\d{6,})/); return m ? m[1] : param("f"); };
const tid = () => { const m = d.body.className.match(/(?:^|\s)t(\d{6,})/); return m ? m[1] : param("t"); };
const isGuest = () => /(^|\s)guest(\s|$)/.test(d.body.className);
const isStaff = () => /(^|\s)(admin|mod|g1)(\s|$)/.test(d.body.className);
function myId() { const a = $(".menuwrap a[class^=user]") || $(".menuwrap a[class*=' user']"); const m = a ? a.className.match(/user(\d+)/) : null; return m ? m[1] : ""; }
function myNick() { return txt($(".menuwrap a[class^=user] .nick")); }
function pool(list, n, fn) {
  let i = 0; const out = new Array(list.length);
  const next = () => { if (i >= list.length) return Promise.resolve(); const k = i++; return Promise.resolve().then(() => fn(list[k], k)).then(r => { out[k] = r; }, () => {}).then(next); };
  const ps = []; for (let j = 0; j < Math.min(n, list.length); j++) ps.push(next());
  return Promise.all(ps).then(() => out);
}

/* ---------- le discussioni di una sezione: API di ForumFree, oppure la pagina stessa ---------- */
let noApi = ss("noapi") === 1;
function apiTry(u) { if (noApi) return Promise.reject(new Error("noapi")); return api(u).catch(e => { noApi = true; ss("noapi", 1); throw e; }); }
function threadsApi(f) {
  return apiTry("/api.php?f=" + f).then(j => {
    let list = (j.threads || []).slice(); const pages = (j.info && j.info.pages) || 1, more = [];
    for (let p = 2; p <= Math.min(pages, 6); p++) more.push(api("/api.php?f=" + f + "&st=" + (p - 1) * 30).then(k => k.threads || []).catch(() => []));
    return Promise.all(more).then(r => { r.forEach(x => list = list.concat(x)); return list.map(t => { const i = t.info || {}; return {
      t: String(t.id), title: unHtml(t.title || ""), desc: unHtml(t.desc || ""), f: String(f),
      replies: nInt(i.stats && i.stats.replies != null ? i.stats.replies : i.replies), views: nInt(i.stats && i.stats.views != null ? i.stats.views : i.views),
      start: apiDate(i.start && i.start.date), startBy: (i.start && i.start.name) || "", mid: String((i.start && i.start.id) || ""),
      last: apiDate(i.last && i.last.date), lastBy: (i.last && i.last.name) || "", status: String(i.status || ""), pinned: +i.pinned || 0 }; }); });
  });
}
function rowInfo(li, f) {
  const a = $("h3 a", li) || $(".bb a", li), w = $(".zz .when", li);
  return { t: (li.className.match(/(?:^|\s)t(\d+)/) || [])[1] || ((a && a.getAttribute("href") || "").match(/[?&]t=(\d+)/) || [])[1] || "",
    title: txt(a), desc: txt($(".desc", li)), f: String(f), replies: nInt(txt($(".yy .replies em", li))), views: nInt(txt($(".yy .views em", li))),
    start: 0, startBy: txt($(".xx a", li)), mid: (li.className.match(/(?:^|\s)m(\d+)/) || [])[1] || "",
    last: parseWhen(txt(w)), lastBy: txt($(".zz .who a", li)), status: /closed|chius/i.test(li.className) ? "closed" : "", pinned: /importante|pinned|announce/i.test(li.className) ? 1 : 0 };
}
function threadsHTML(f) { return getDoc("/?f=" + f).then(doc => $$("ol.big_list > li", doc).filter(li => $("h3 a", li)).map(li => rowInfo(li, f)).filter(x => x.t)); }
function threads(f) { return threadsApi(f).catch(() => threadsHTML(f)).catch(() => []); }
function msgsHTML(t) { return getDoc("/?t=" + t).then(doc => $$(".topic li.post, li.post", doc).map(p => { const c = bodyCell(p); return { id: nInt(p.id), content: c ? c.innerHTML : "", name: txt($(".nick a", p)) }; })); }
function msgs(t) { return apiTry("/api.php?t=" + t).then(j => j.messages || []).catch(() => msgsHTML(t)).catch(() => []); }
const MEMO = {};
function cached(key, ttl, make) {
  const hit = ls(key);
  if (hit && hit.v === VERSION && Date.now() - hit.at < ttl && hit.data) return Promise.resolve(hit.data);
  if (MEMO[key]) return MEMO[key];
  MEMO[key] = make().then(data => { ls(key, { v: VERSION, at: Date.now(), data }); MEMO[key] = null; return data; }, e => { MEMO[key] = null; return hit ? hit.data : Promise.reject(e); });
  return MEMO[key];
}
/* tutte le giocate: numerate in ordine di apertura, come episodi della Stagione III */
function episodes(force) {
  if (force) ls("eps", null);
  const known = $("ul.board") ? GAME.filter(k => { const li = $("li#f" + SEC[k]); return !li || nInt(txt($(".topics em", li))) > 0; }) : GAME;
  return cached("eps", 6 * 60e3, () => pool(known.map(k => SEC[k]), 6, threads).then(r => {
    let all = []; r.forEach(x => { if (x) all = all.concat(x); });
    all = all.filter(t => t.t);
    all.sort((a, b) => +a.t - +b.t);
    all.forEach((t, i) => { t.n = i + 1; t.place = KEY_BY_F[t.f]; });
    return all;
  }));
}
const epCode = n => "3×" + pad(n || 0);

/* ---------- i personaggi: le schede approvate ---------- */
const PGRE = /\[pg[:=](\d{5,12})\]/i, PGALL = /\s*\[pg[:=]\d{5,12}\]\s*/gi;
const FIELDS = { nome: /^nome$/, el: /^(elemento|magia)$/, via: /^via$/, anno: /^anno$/, origine: /^(origine|provenienza)$/, emozione: /^(emozione|emozione[- ]ancora)$/, suite: /^suite$/,
  tr: /^(trasformazione|stadio)$/, img: /^(prestavolto|ritratto|immagine|avatar)$/, pv: /^(prestavolto nome|volto)$/, pensiero: /^(pensiero|pensa)$/, voce: /^(voce|voci|voce di corridoio)$/,
  intuito: /^intuito$/, prodezza: /^prodezza$/, animo: /^animo$/, stress: /^stress$/, fiamma: /^fiamma$/, abilita: /^(abilita|abilita della via)$/, legami: /^legami$/, rifugio: /^rifugio$/,
  storia: /^(storia|biografia)$/, stato: /^(stato|png)$/, carattere: /^(carattere|personalita)$/, aspetto: /^aspetto$/, eta: /^eta$/, poster: /^poster$/ };
function parseSheet(raw) {
  const c = {}; let cur = null;
  String(raw || "").replace(PGALL, " ").split(/\n/).forEach(line => {
    const l = line.replace(/\u00a0/g, " ").trim();
    const m = l.match(/^([A-Za-zÀ-ÿ' \-]{2,32}):\s*(.*)$/);
    if (m) { const k = fold(m[1]).replace(/[^a-z ]/g, "").trim(); const key = Object.keys(FIELDS).find(x => FIELDS[x].test(k)); if (key) { cur = key; c[key] = m[2].trim(); return; } }
    if (cur && /^(storia|carattere|aspetto|rifugio|legami|abilita)$/.test(cur) && l) c[cur] += (c[cur] ? "\n" : "") + l;
    else if (!l) { if (cur && c[cur] && /^(storia|carattere|aspetto)$/.test(cur)) c[cur] += "\n"; }
  });
  const az = {};
  ["intuito", "prodezza", "animo"].forEach(g => String(c[g] || "").split(/[,;]/).forEach(p => { const m = p.match(/([A-Za-zÀ-ÿ]+)\s*(\d)/); if (m) az[m[1].charAt(0).toUpperCase() + m[1].slice(1).toLowerCase()] = +m[2]; }));
  c.az = az;
  const e = fold(c.el || ""); c.el = Object.keys(EL).find(k => e.indexOf(fold(EL[k].n)) > -1 || e.indexOf(k) > -1) || (/special/.test(e) ? "spec" : "");
  const t = fold(c.tr || ""); c.tr = c.el === "spec" ? -1 : /incanto/.test(t) ? 2 : /ali/.test(t) ? 1 : 0;
  if (c.stato) c.npc = c.stato;
  c.stress = nInt(c.stress); c.fiamma = nInt(c.fiamma);
  c.abilita = String(c.abilita || "").split(/[,;\n]/).map(s => s.trim()).filter(Boolean);
  c.legami = String(c.legami || "").split(/\n|\|/).map(s => s.trim()).filter(Boolean).map(s => { const m = s.match(/^([+\-−])\s*([^:]+):\s*(.*)$/); return m ? [m[2].trim(), m[1] === "+" ? "+" : "-", m[3]] : [s, "+", ""]; });
  const im = String(c.img || "").match(/https?:\/\/\S+/); c.img = im ? im[0].replace(/["'<>].*$/, "") : "";
  return c;
}
function firstPost(t) { return msgs(t).then(m => m[0] || null); }
function chars(force) {
  if (force) ls("chars", null);
  return cached("chars", 15 * 60e3, () => Promise.all(SHEETS.map(threads)).then(lists => {
    const all = [].concat(lists[0].map(x => Object.assign(x, { st: "ok" })), (lists[1] || []).map(x => Object.assign(x, { st: "rev" })));
    return pool(all, 5, x => firstPost(x.t).then(m => {
      if (!m) return null;
      const c = parseSheet(unHtml(m.content || ""));
      c.nome = c.nome || x.title; c.t = x.t; c.mid = x.mid; c.player = x.startBy; c.st = x.st;
      c.k = fold(c.nome).split(" ")[0];
      return c.el || c.img ? c : null;
    })).then(r => r.filter(Boolean).sort((a, b) => +a.t - +b.t));
  }));
}
/* i personaggi del prototipo, se il forum non ne ha ancora */
function protoChars() {
  return Object.keys(PG).map(k => { const p = PG[k]; return { k, nome: p.n, el: p.el, via: VIA(p.el).n, anno: p.a, origine: p.o, emozione: p.e, suite: (SUITES.find(s => s.id === p.suite) || {}).n || "", tr: p.tr, img: PIMG[k], pensiero: p.th, voce: RUM[k] || "", az: p.az, stress: p.st, fiamma: p.fi, legami: p.lg, rifugio: p.rif, storia: p.bio, npc: p.npc, proto: 1 }; });
}
function castList() { return chars().then(l => l.filter(c => c.st === "ok")).catch(() => []).then(l => l.length ? l : protoChars()); }
const byTMemo = {};
function charByT(t) { return chars().then(l => l.find(c => c.t === String(t)) || null).catch(() => null); }
const elOfC = c => EL[c && c.el] || { n: "", c: "#c8d2ff", rgb: "200,210,255" };
const imgOf = (c, w, h) => c && c.img ? IMGP(c.img, w, h) : (c && PIMG[c.k] ? IMGP(PIMG[c.k], w, h) : "");
const firstName = n => String(n || "").split(" ")[0];

/* ---------- configurazione della prima pagina (riquadro "homepage") ---------- */
function homeCfg() {
  const box = $("#alf-cfg");
  const C = { poster: [], prev: [], soon: null, clocks: [], eps: {} };
  if (!box) return C;
  const p = $("[data-poster]", box); if (p) C.poster = p.getAttribute("data-poster").split(",").map(s => s.trim()).filter(Boolean);
  $$("[data-prev]", box).forEach(x => C.prev.push({ id: x.getAttribute("data-place") || "", img: x.getAttribute("data-img") || "", when: x.getAttribute("data-prev"), t: x.getAttribute("data-title") || "", p: txt(x) }));
  const s = $("[data-soon]", box); if (s) C.soon = { date: s.getAttribute("data-soon"), t: s.getAttribute("data-title") || "", img: s.getAttribute("data-img") || "", p: txt(s), href: s.getAttribute("data-href") || "" };
  $$("[data-clock]", box).forEach((x, i) => C.clocks.push({ i, f: nInt(x.getAttribute("data-clock").split("/")[0]), seg: nInt(x.getAttribute("data-clock").split("/")[1]) || 8, n: x.getAttribute("data-title") || "", l: x.getAttribute("data-who") || "", c: txt(x), h: x.hasAttribute("data-hidden") }));
  return C;
}

/* ================= LA CORNICE: barra, profili, finestre ================= */
const sig = k => `<svg class="sig"><use href="#s-${k}"/></svg>`;
const ICO = {
  user: '<circle cx="12" cy="8" r="3.6"/><path d="M4.5 20c.9-4 4-6 7.5-6s6.6 2 7.5 6"/>',
  mail: '<path d="M3.5 6h17v12h-17z"/><path d="M3.5 6l8.5 7 8.5-7"/>',
  chat: '<path d="M4 5h16v11H9.5L5 20v-4H4z"/><path d="M8 9h8M8 12h5"/>',
  bell: '<path d="M6 17V11a6 6 0 0 1 12 0v6l1.5 2h-15zM10 21h4"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
  shield: '<path d="M12 3l7.5 3v5.5c0 4.6-3.2 8-7.5 9.5-4.3-1.5-7.5-4.9-7.5-9.5V6z"/>',
  grid: '<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>', more: '<circle cx="5.5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="18.5" cy="12" r="1.3"/>',
  out: '<path d="M10 4H5v16h5M14 8l4 4-4 4M18 12H9"/>', pen: '<path d="M4 20l4-1 11-11-3-3L5 16z"/>', img: '<path d="M4 5h16v14H4z"/><circle cx="9" cy="10" r="2"/><path d="M4 17l5-4 4 3 3-2 4 3"/>',
  book: '<path d="M5 4h6a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H5zM19 4h-6a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h6z"/>', star: '<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/>',
  list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.5M4 12h.5M4 18h.5"/>', lock: '<path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3"/>', globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c3 3.2 3 13.8 0 17M12 3.5c-3 3.2-3 13.8 0 17"/>',
  play: '<path d="M7 4.5v15l12-7.5z" fill="currentColor" stroke="none"/>', plus: '<path d="M12 5v14M5 12h14"/>', home: '<path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-5h4v5"/>',
  sound: '<path d="M4 10h4l5-4v12l-5-4H4z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/>', mute: '<path d="M4 10h4l5-4v12l-5-4H4z"/><path d="M16.5 9.5l5 5M21.5 9.5l-5 5"/>'
};
const ico = (k, s = 18) => `<svg class="ico" viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICO[k] || ICO.star}</svg>`;
const PLAYI = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12-7.5z"/></svg>';

/* gli elementi: colore del sito sull'html */
function setEl(k) {
  if (k && EL[k]) H.setAttribute("data-el", k); else H.removeAttribute("data-el");
  sset("el", k || "");
  H.style.setProperty("--wfe", `url(#wg-${EL[k] ? k : "luce"})`);
  safe(renderMine, "mine"); safe(castHint, "hint");
}
const curEl = () => H.getAttribute("data-el") || "";

/* le definizioni SVG: simboli, ali, sfumature delle ali */
function defs() {
  if ($("#alf-defs")) return;
  const w = el("div", "", SYMBOLS_HTML + WINGS_HTML);
  w.id = "alf-defs"; w.setAttribute("aria-hidden", "true"); w.style.cssText = "position:absolute;width:0;height:0;overflow:hidden";
  d.body.insertBefore(w, d.body.firstChild);
  const g = $("#wdefs");
  if (g) g.outerHTML = Object.keys(EL).map(k => `<linearGradient id="wg-${k}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="rgb(${EL[k].rgb})" stop-opacity=".03"/><stop offset=".45" stop-color="rgb(${EL[k].rgb})" stop-opacity=".2"/><stop offset="1" stop-color="rgb(${EL[k].rgb})" stop-opacity=".6"/></linearGradient>`).join("");
}
const wing = t => { const s = d.getElementById("w-" + t); return s ? `<svg viewBox="${s.getAttribute("viewBox")}" aria-hidden="true" focusable="false">${s.innerHTML}</svg>` : ""; };

/* ---------- la barra in alto ---------- */
const NAV = [["home", "Home", "/"], ["episodi", "Episodi", "/?pag=episodi"], ["cast", "Cast", "/?pag=cast"], ["mappa", "Luoghi", "/?pag=mappa"], ["biblioteca", "Biblioteca", "/?pag=biblioteca"], ["grimorio", "Grimorio", "/?pag=grimorio"]];
function topbar() {
  if ($("#alf-top")) return;
  const w = el("div", "alf alf-top");
  w.id = "alf-top";
  w.innerHTML = `<header class="topbar" id="top"><div class="in">
   <a class="logo" href="/" aria-label="Alfea, home"><b>ALFEA</b><span>Fate · GDR</span></a>
   <nav class="nav" aria-label="Principale">${NAV.map(([k, n, h]) => `<a href="${h}" data-nav="${k}">${n}</a>`).join("")}</nav>
   <div class="tools"><div class="ffbar" data-ffbar></div>
    <button class="tb" data-alf-search aria-label="Cerca">${ico("search", 19)}</button>
    <button class="me" id="me" aria-label="Cambia profilo"><span class="av">${sig("barriera")}</span><span id="myname">Profilo</span></button></div>
  </div></header>`;
  d.body.insertBefore(w, d.body.firstChild);
  const mw = $(".Fixed .menuwrap") || $(".menuwrap:not(.Ghost)");
  if (mw) { $("[data-ffbar]", w).appendChild(mw); popMenus(mw); }
  H.classList.add("alf-onebar");
  $("#me").onclick = openSoglia;
  $("[data-alf-search]", w).onclick = () => openPop("cerca");
  const page = bodyId() === "board" ? "home" : param("pag");
  $$(".nav a", w).forEach(a => a.classList.toggle("on", a.dataset.nav === page));
  const tb = $("#top");
  addEventListener("scroll", () => tb.classList.toggle("solid", scrollY > 40), { passive: true });
  tb.classList.toggle("solid", scrollY > 40);
}

/* i menu di ForumFree diventano icone che aprono una finestra */
const PK = { account: ["Il mio account", "user"], msg: ["Messenger", "mail"], disc: ["Discussioni", "chat"], notif: ["Notifiche", "bell"], admin: ["Amministrazione", "gear"], mod: ["Moderazione", "shield"], more: ["Altro", "more"] };
function popKind(li) {
  const a = $(":scope > a", li); if (!a) return "";
  if (a.className && /(^|\s)user\d+/.test(a.className)) return "account";
  const t = fold(a.getAttribute("title") || txt(a));
  if (/messenger|posta/.test(t)) return "msg"; if (/notific/.test(t)) return "notif"; if (/amministraz|pannello/.test(t)) return "admin";
  if (/moderaz/.test(t)) return "mod"; if (/discussion/.test(t)) return "disc"; return "more";
}
function popMenus(mw) {
  $$("ul.left > li.menu", mw).forEach(li => {
    const kind = popKind(li), a = $(":scope > a", li);
    if (!a || li.dataset.alf) return;
    li.dataset.alf = kind; li.classList.add("alf-mi", "alf-mi-" + kind);
    const keep = el("span", "alf-mi-orig"); while (a.firstChild) keep.appendChild(a.firstChild);
    const badge = $(".count, .badge, em, sup", keep);
    a.innerHTML = `<span class="alf-mi-ico">${ico(PK[kind] ? PK[kind][1] : "more", 19)}</span><span class="alf-mi-lab">${esc(PK[kind] ? PK[kind][0] : txt(keep))}</span>`;
    a.appendChild(keep); a.title = PK[kind] ? PK[kind][0] : txt(keep);
    if (badge && nInt(txt(badge))) a.insertAdjacentHTML("beforeend", `<span class="badge">${nInt(txt(badge))}</span>`);
    if (!$(":scope > ul", li)) return;
    a.setAttribute("aria-haspopup", "dialog");
    a.addEventListener("click", e => { e.preventDefault(); e.stopPropagation(); openMenuPop(li, kind, a); }, true);
  });
}
function openMenuPop(li, kind, trigger) {
  const ul = $(":scope > ul", li), top = $(":scope > a", li); if (!ul) return;
  const links = [], groups = [{ h: "", items: [] }];
  const add = (a, label) => { links.push(a); const href = a.getAttribute("href") || "#"; groups[groups.length - 1].items.push(`<a class="li" href="${esc(/^javascript:/i.test(href) ? "#" : href)}" data-i="${links.length - 1}"${a.target ? ' target="_blank" rel="noopener"' : ""}><b>${esc(label)}</b></a>`); };
  const th = top.getAttribute("href") || "";
  if (th && !/^(#|javascript:)/i.test(th) && kind === "account") add(top, "Il mio profilo");
  $$(":scope > li", ul).forEach(x => {
    const sub = $(":scope > ul", x), a = $(":scope > a", x), label = txt(a || x);
    if (sub) { groups.push({ h: label, items: [] }); $$("a", sub).forEach(s2 => { if (txt(s2)) add(s2, txt(s2)); }); groups.push({ h: "", items: [] }); return; }
    if (a && label) add(a, label);
  });
  const nick = kind === "account" ? txt($(".alf-mi-orig .nick", top)) : "";
  const body = groups.filter(g => g.items.length).map(g => (g.h ? `<h4 class="pgh">${esc(g.h)}</h4>` : "") + g.items.join("")).join("");
  openPopRaw(nick || (PK[kind] || [kind])[0], body, trigger, (e, it) => {
    const orig = links[+it.getAttribute("data-i")]; if (!orig) return false;
    const hr = orig.getAttribute("href") || "";
    if (!hr || /^(#|javascript:)/i.test(hr) || orig.getAttribute("onclick")) { e.preventDefault(); closePop(); setTimeout(() => orig.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true })), 30); return true; }
    return false;
  });
}

/* ---------- finestre (pop-up): niente blocco dello scroll ---------- */
let POPCB = null, lastFocus = null;
function popShell() {
  let p = $("#alf-pop");
  if (p) return p;
  const w = el("div", "alf"); w.innerHTML = `<div class="pop" id="alf-pop" hidden><div class="popc" role="dialog" aria-modal="true" aria-labelledby="alf-pop-t"><header><h3 id="alf-pop-t">Finestra</h3><button class="tb" id="alf-pop-x" aria-label="Chiudi">${ico("close", 18)}</button></header><div class="popb" id="alf-pop-b"></div></div></div>`;
  d.body.appendChild(w); p = $("#alf-pop");
  $("#alf-pop-x").onclick = closePop;
  p.addEventListener("click", e => { if (e.target === p) { closePop(); return; } const it = e.target.closest("[data-i]"); if (it && POPCB && POPCB(e, it)) return; if (e.target.closest("a[href]") && !e.target.closest("[data-i]")) closePop(); });
  return p;
}
function openPopRaw(title, html, trigger, cb) {
  const p = popShell(); lastFocus = trigger || d.activeElement; POPCB = cb || null;
  $("#alf-pop-t").textContent = title; $("#alf-pop-b").innerHTML = html; p.hidden = false;
  setTimeout(() => { const f = $("#alf-pop-b input, #alf-pop-b a, #alf-pop-x"); if (f) f.focus({ preventScroll: true }); }, 30);
}
function closePop() { const p = $("#alf-pop"); if (!p || p.hidden) return; p.hidden = true; POPCB = null; if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true }); }
function openPop(k) {
  if (k === "cerca") {
    openPopRaw("Cerca", `<input type="search" id="alf-q" placeholder="Luoghi, personaggi, episodi, capitoli" aria-label="Cerca" style="width:100%"><div id="alf-qres" style="display:grid;gap:8px"><p class="small muted" style="margin:0">Prova «lago», «Magix» o «Seren».</p></div>`);
    const i = $("#alf-q"); let tm = 0;
    i.oninput = () => { clearTimeout(tm); tm = setTimeout(() => search(i.value).then(h => { $("#alf-qres").innerHTML = h; }), 180); };
    i.onkeydown = e => { if (e.key === "Enter" && i.value.trim().length > 1) location.href = "/?act=Search&q=" + encodeURIComponent(i.value.trim()) + "&f=&CODE=01"; };
  }
}
function search(raw) {
  const qq = fold(raw); if (qq.length < 2) return Promise.resolve('<p class="small muted" style="margin:0">Scrivi almeno due lettere.</p>');
  const r = [];
  SEZ.forEach(s => { if (SEC[s.id] && fold(s.n + " " + s.s + " " + s.d).indexOf(qq) > -1) r.push(["/?f=" + SEC[s.id], s.n, "Luogo · " + s.g]); });
  return Promise.all([episodes().catch(() => []), castList()]).then(([eps, cs]) => {
    eps.forEach(e => { if (fold(e.title + " " + e.desc).indexOf(qq) > -1) r.push(["/?t=" + e.t, e.title, "Episodio " + epCode(e.n)]); });
    cs.forEach(c => { if (fold(c.nome + " " + c.origine + " " + c.via).indexOf(qq) > -1) r.push([c.t ? "/?t=" + c.t : "/#cast", c.nome, "Personaggio · " + (c.via || "")]); });
    r.push(["/?act=Search&alfq=" + encodeURIComponent(raw.trim()), "Cerca «" + raw.trim() + "» ovunque, anche nei messaggi", "Ricerca completa"]);
    return r.slice(0, 14).map(([h, t, k]) => `<a class="li" style="grid-template-columns:1fr auto" href="${esc(h)}"><b>${esc(t)}</b><span>${esc(k)}</span></a>`).join("");
  });
}

/* ---------- notifiche in basso ---------- */
function toast(t1, sub, go, k) {
  let box = $("#alf-toasts");
  if (!box) { const w = el("div", "alf"); w.innerHTML = '<div class="toasts" id="alf-toasts" aria-live="polite"></div>'; d.body.appendChild(w); box = $("#alf-toasts"); }
  const t = el("div", "toast"); t.setAttribute("role", "status");
  t.innerHTML = `${sig(k || curEl() || "barriera")}<div>${esc(t1)}${sub ? `<small>${esc(sub)}</small>` : ""}</div>`;
  const rm = () => { t.classList.add("out"); setTimeout(() => t.remove(), 400); };
  t.onclick = () => { if (go) location.href = go; rm(); };
  box.append(t); setTimeout(rm, 7000); while (box.children.length > 3) box.firstElementChild.remove();
}

/* ---------- l'ora di Alfea ---------- */
function moonPhase(dt) { const lp = 2551443, ref = new Date(Date.UTC(1970, 0, 7, 20, 35)), ph = (((dt - ref) / 1000 % lp) + lp) % lp / lp; return ["Luna nuova", "Luna crescente", "Primo quarto", "Gibbosa crescente", "Luna piena", "Gibbosa calante", "Ultimo quarto", "Luna calante"][Math.floor(ph * 8 + .5) % 8]; }
function evText() { const now = new Date(), ev = new Date(now.getFullYear(), 11, 21), today = new Date(now.getFullYear(), now.getMonth(), now.getDate()), dd = Math.round((ev - today) / 864e5); return { dd, txt: dd > 1 ? `tra ${dd} giorni` : dd === 1 ? "domani" : dd === 0 ? "stanotte" : dd > -8 ? "in corso" : "il 21 dicembre" }; }
function statusPill() {
  if ($("#alf-status")) return;
  const w = el("div", "alf"); w.innerHTML = `<div class="status" id="alf-status" aria-live="off"><i class="dot"></i><b id="st-time"></b><i class="sep"></i><span id="st-state"></span><i class="sep opt"></i><span class="opt" id="st-moon"></span><i class="sep opt2"></i><span class="opt2" id="st-ev"></span></div>`;
  d.body.appendChild(w);
  const tick = () => { const dt = new Date(), h = dt.getHours(), wd = dt.getDay(), days = ["Domenica", "Lunedì", "Martedì", "Mercoledì", "Giovedì", "Venerdì", "Sabato"];
    $("#st-time").textContent = `${days[wd]} ${pad(h)}:${pad(dt.getMinutes())}`;
    $("#st-state").textContent = h >= 22 || h < 6 ? "Coprifuoco" : wd > 0 && wd < 6 && h >= 8 && h < 16 ? "Lezioni" : "Tempo libero";
    $("#st-moon").textContent = moonPhase(dt); $("#st-ev").textContent = "Notte più Lunga " + evText().txt; };
  tick(); setInterval(tick, 30000);
}

/* ---------- profili: chi entra ad Alfea ---------- */
const PROF = [["fuoco", "fire0"], ["acqua", "water0"], ["terra", "earth0"], ["aria", "air0"], ["mente", "mind0"], ["luce", "light0"], ["spec", "specialists0"]];
function sogliaShell() {
  if ($("#soglia")) return $("#soglia");
  const w = el("div", "alf");
  w.innerHTML = `<div class="soglia prof" id="soglia" hidden role="dialog" aria-modal="true" aria-labelledby="sg-t"><div class="pglow" aria-hidden="true"></div><div class="in"><div class="brand" aria-hidden="true">ALFEA</div><h1 id="sg-t">Chi entra ad Alfea?</h1><div class="profiles" id="els"></div><p class="pick" id="pick"></p><button class="guest" id="skip">Entra senza scegliere</button></div><div class="intro" id="intro" aria-hidden="true"><i class="ray"></i><b>ALFEA</b><small>Stagione III</small></div></div>`;
  d.body.appendChild(w);
  const s = $("#soglia");
  $("#els").addEventListener("pointerover", e => { const b = e.target.closest(".pf"); if (!b) return; const k = b.dataset.el; s.style.setProperty("--pg", EL[k] ? EL[k].rgb : "200,210,255"); $("#pick").textContent = EL[k] ? VIA(k).p : "Lascia scegliere alla Barriera. Non sbaglia quasi mai."; });
  $("#els").addEventListener("click", e => { const b = e.target.closest(".pf"); if (!b) return; let k = b.dataset.el;
    if (k === "caso") { const ks = PROF.map(p => p[0]); k = ks[Math.floor(Math.random() * ks.length)]; }
    setEl(k); s.style.setProperty("--pg", EL[k].rgb); b.classList.add("sel"); s.classList.add("chose");
    if (reduce) { closeSoglia(); return; }
    setTimeout(() => s.classList.add("play"), 620); setTimeout(closeSoglia, 2500); });
  $("#skip").onclick = closeSoglia;
  return s;
}
function openSoglia() {
  const s = sogliaShell(); s.classList.remove("chose", "play", "out"); s.style.removeProperty("--pg");
  $("#els").innerHTML = PROF.map(([k, ic]) => { const e = EL[k]; return `<button class="pf" data-el="${k}" style="--c:${e.c};--rgb:${e.rgb}" aria-pressed="${curEl() === k}"><span class="sq"><img src="${T(ic)}" alt="">${sig(k)}</span><b>${esc(e.n)}</b><small>${k === "spec" ? "Fonte Rossa" : esc(VIA(k).n)}</small></button>`; }).join("") + `<button class="pf pq" data-el="caso"><span class="sq">${sig("barriera")}</span><b>Non lo so</b><small>Sceglie la Barriera</small></button>`;
  $("#pick").textContent = "Ogni profilo è una magia: cambia i colori del sito, i tuoi poteri e quello che vedi nei luoghi.";
  lastFocus = d.activeElement; s.hidden = false; H.classList.add("alf-soglia-on");
  setTimeout(() => { const f = $(".pf", s); if (f) f.focus({ preventScroll: true }); }, 60);
}
function closeSoglia() {
  const s = $("#soglia"); if (!s || s.hidden) return; sset("seen", "1"); s.classList.add("out");
  setTimeout(() => { s.hidden = true; s.classList.remove("chose", "play", "out"); H.classList.remove("alf-soglia-on"); if (bodyId() === "board") { safe(() => posterDemo(!matchMedia("(hover:hover)").matches), "demo"); } }, reduce ? 0 : 550);
}
function renderMine() {
  const k = curEl(), e = EL[k], n = $("#myname"), a = $("#me .av");
  if (n) n.textContent = e ? e.n : "Profilo";
  if (a) a.innerHTML = e ? icon(pack(k)[0]) : sig("barriera");
  const f = $("#fit"); if (f) f.textContent = e ? (k === "spec" ? "Scelto per uno Specialista" : `Scelto per ${VIA(k).n.replace("Fata", "una Fata").replace("Strega", "una Strega")}`) : "Per ogni magia";
}
function seenHTML(id) {
  const k = curEl();
  if (!EL[k]) return `<div class="seen none">${sig("barriera")}<small>La tua magia</small><p>Scegli un profilo: ogni magia vede qualcosa di diverso in questo luogo.</p></div>`;
  const t = (LAYERS[id] || {})[k] || (k === "sangue" ? "La tua magia non vede: prende. Qui c'è qualcosa da prendere." : "Non dovresti essere qui. Eppure la tua magia ti ci ha portato.");
  return `<div class="seen">${sig(k)}<small>${SEE[k]}</small><p>${esc(t)}</p></div>`;
}

/* ================= LA PRIMA PAGINA: la serie ================= */
const TRN = ["Scintilla", "Ali", "Incanto"];
const TRD = ["La magia esce dalle mani, guidata dall'emozione.", "Il Rito delle Ali: volo breve, più effetto.", "La magia raggiunge chi è lontano. Nessuno lo ha, quest'anno."];
const PEL = { castello: "luce", dormitori: "mente", biblioteca: "mente", serre: "terra", lago: "acqua", barriera: "aria", bosco: "terra", aster: "fuoco", magix: "mente", fonterossa: "fuoco", torrenuvola: "mente", solaria: "luce", domino: "acqua", linphea: "terra", eraklyon: "aria", portale: "luce", vespro: "sangue" };
const prgb = id => EL[PEL[id] || "luce"].rgb;
const gioc = n => n === 1 ? "1 giocata" : n + " giocate";
const PREV0 = [["barriera", "1578147063111-9ffec96050cd", "23 settembre", "La Barriera canta", "La notte dell'equinozio arriva un ronzio basso, come un dito sul bordo di un bicchiere."], ["bosco", "1630695230041-8909e3204778", "Ottobre", "I Muti", "Bruciati che non attaccano. Restano al margine del Bosco, rivolti verso il castello."], ["lago", "1763084559105-da09d3e33d4c", "2 dicembre", "Isla scompare", "Le sue impronte bagnate finiscono sul pontile. Da quella notte il lago non riflette le stelle."], ["solaria", "1607675706981-67e3401b2281", "12 dicembre", "L'Osservatrice", "Solaria manda Lady Corisande Vey a sorvegliare la Preside. Ufficialmente, per proteggere Alfea."], ["domino", "1707657543705-3a0808e0241e", "16 dicembre", "Il ghiaccio di Domino", "Una spedizione di Fonte Rossa torna dal regno perduto: il ghiaccio canta con la voce della Barriera."]];
const OFF = [["regolamento", "1529684991332-3e055de04091", "s_bougie1", "Regolamento", "Annunci, regole, età minima 18 anni.", "/?f=" + SEC.regolamento],
  ["schede", "1535905313417-483b22cb9d03", "s_magie0", "Le schede", "Crea il tuo personaggio e scegli la tua Via.", "/?f=" + SEC.schede],
  ["bib", "1663729222408-13f44951492c", "s_livre7", "La Biblioteca", "Ambientazione, storia, la Dimensione Magica.", "/?pag=biblioteca"],
  ["grim", "1719674572373-af26318f86fb", "s_magie2", "Il Grimorio", "Forgiati nel Fato, la trasformazione, i dadi.", "/?pag=grimorio"],
  ["richieste", "1769096599848-017d9f9a0110", "s_chateau1", "Richieste", "Prestavolti, legami cercati, suite.", "/?f=" + SEC.richieste],
  ["sala", "1704903557310-07db072a9f52", "s_lune2", "Sala comune", "Off topic, giochi, chiacchiere.", "/?f=" + SEC.sala],
  ["archivio", "1476362555312-ab9e108a0b7e", "s_livre6", "Archivio", "Episodi conclusi e stagioni passate.", "/?f=" + SEC.archivio]];

/* numeri di una sezione, dall'indice di ForumFree */
function secInfo(f, root) {
  const li = $("li#f" + f, root || d), o = { tp: 0, rp: 0, who: "", when: "", where: "", href: "" };
  if (!li) return o;
  o.tp = nInt(txt($(".topics em", li))); o.rp = nInt(txt($(".replies em", li)));
  const w = $(".zz .where a", li), u = $(".zz .who a", li), t = $(".zz .when", li);
  if (w) { o.where = txt(w); o.href = w.getAttribute("href"); } if (u) o.who = txt(u); if (t) o.when = txt(t);
  return o;
}

function homeHTML(C) {
  const off = OFF.map(([k, img, ic, t, p, h]) => { const inf = SEC[k] ? secInfo(SEC[k]) : null; return `<a class="ogt" href="${h}"><span class="badge-ic">${icon(ic)}</span><img loading="lazy" src="${U(img, 900)}" alt=""><small>${inf ? (inf.tp === 1 ? "1 topic" : inf.tp + " topic") : k === "bib" ? "13 capitoli" : "8 Vie · 3 stadi"}</small><b>${esc(t)}</b><span>${esc(p)}</span></a>`; }).join("");
  const soon = C.soon || { t: "La Notte più Lunga", p: "Solstizio d'inverno. Il Coro dei Dodici proverà a ritessere la Barriera, con o senza il permesso della Preside. La Congrega del Vespro ha un altro piano. E il ghiaccio di Domino ha cominciato a cantare.", img: "1707657543705-3a0808e0241e" };
  return `<section class="bill" id="hero">
  <div class="bgph" aria-hidden="true"><img src="${U("1765714928910-f6746f35e4b6", 2400)}" alt="" fetchpriority="high"></div>
  <div class="poster" id="poster" aria-label="Il poster: cinque fate, cinque magie"></div>
  <canvas id="fx" aria-hidden="true"></canvas><div class="bshade" aria-hidden="true"></div>
  <div class="bcontent">
   <div class="orig"><span class="dia" aria-hidden="true"></span>Un GDR play by forum</div>
   <div class="fate" aria-hidden="true">Fate · La saga continua</div>
   <h1 class="atitle">ALFEA</h1>
   <div class="meta"><b class="fit" id="fit">Per ogni magia</b><span>2026</span><span class="age">18+</span><span>Stagione III</span><span class="box" id="ep-count">Episodi in corso</span></div>
   <p class="syn">Quattro anni dopo la Saga, la Barriera che protegge Alfea ha cominciato a cantare. Otto Muti aspettano al margine del Bosco, Isla Merrow è scomparsa nel lago, e Solaria ha mandato un'Osservatrice. <span id="ev-line"></span></p>
   <div class="bact">
    <a class="pbtn play" id="play-first" href="/?f=${SEC.lago}">${PLAYI}<span>Gioca</span></a>
    <button class="pbtn inf" data-det="lago">${ico("star", 22).replace('class="ico"', 'class="ico" style="display:none"')}<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 10.5v6M12 7.2v.1" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>Altre info</button>
    <button class="pbtn ghost" id="sigla-open"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v14H4z" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M10 9v6l5-3z"/></svg>Guarda la sigla</button>
   </div>
   <div class="genre"><span>Fantasy</span><span>Teen drama</span><span>Mistero</span><span>Magia elementale</span></div>
  </div>
  <div class="rating" aria-hidden="true"><b>18+</b><span>Violenza, linguaggio, temi adulti</span></div>
  <div class="phint" id="phint">Passa sopra una fata per vederla trasformarsi</div>
 </section>
 <div class="rows">
  <section class="row" id="episodi"><div class="rh"><h2>Continua a giocare</h2><span class="rs">Stagione III · in onda</span><div class="arrows"><button data-rail="eps" data-d="-1" aria-label="Indietro">‹</button><button data-rail="eps" data-d="1" aria-label="Avanti">›</button></div></div><div class="rail" id="eps"><div class="rail-load">Carico gli episodi…</div></div></section>
  <section class="row" id="top10"><div class="rh"><h2>Le 10 giocate più seguite <em>oggi</em></h2><div class="arrows"><button data-rail="t10" data-d="-1" aria-label="Indietro">‹</button><button data-rail="t10" data-d="1" aria-label="Avanti">›</button></div></div><div class="rail t10" id="t10"></div></section>
  <section class="row" id="cast"><div class="rh"><h2>Il cast</h2><span class="rs">Personaggi originali · passa sopra un ritratto</span><div class="arrows"><button data-rail="castrail" data-d="-1" aria-label="Indietro">‹</button><button data-rail="castrail" data-d="1" aria-label="Avanti">›</button></div></div><div class="rail" id="castrail"></div><p class="cast-hint" id="cast-hint"></p></section>
  <section class="row" id="luoghi"><div class="rh"><h2>La Dimensione Magica</h2><div class="zones" id="zones" role="group" aria-label="Filtra i luoghi"></div><div class="arrows"><button data-rail="plist" data-d="-1" aria-label="Indietro">‹</button><button data-rail="plist" data-d="1" aria-label="Avanti">›</button></div></div><div class="rail places4" id="plist"></div></section>
  <section class="row" id="precedenti"><div class="rh"><h2>Nelle puntate precedenti</h2><span class="rs">La serie si è fermata dopo due stagioni. La terza la scrivete voi.</span></div><div class="rail" id="prev"></div></section>
  <section class="soon" id="prossimamente"><div class="soon-ph" aria-hidden="true"><img loading="lazy" src="${U(soon.img, 2200)}" alt=""></div><div class="soon-in"><div class="kick">Prossimamente · evento</div><h2 class="h2">${esc(soon.t).replace(/più Lunga$/, "<em>più Lunga</em>")}</h2><p>${esc(soon.p)}</p><div class="soon-row"><div class="cd" id="ev-n"></div><button class="pbtn inf" id="remind" aria-pressed="${sget("remind") === "1"}">${ico("bell", 22)}<span>${sget("remind") === "1" ? "Ti avviseremo" : "Ricordamelo"}</span></button></div></div></section>
  <section class="row" id="fuori"><div class="rh"><h2>Dietro le quinte</h2><span class="rs">Regolamento, schede, ambientazione e sistema</span></div><div class="rail og">${off}</div></section>
  <section class="band" id="cronaca"><div class="cron-bg"><img loading="lazy" src="${U("1476362555312-ab9e108a0b7e", 2000)}" alt=""></div><div class="wrap" style="position:relative"><div class="kick">La Cronaca</div><h2 class="h2">Gli <em>Orologi</em> della stagione</h2><div class="cron"><div><p class="lede" style="margin-top:0">Ogni giocata chiusa sposta qualcosa. Sette forze si muovono attorno ad Alfea, da Solaria a Torre Nuvola, e una non ha ancora un nome.</p><div class="suites" id="suites"></div><p class="luce-hint">Le Fate della Luce giurano di vedere frasi scritte nella nebbia, sopra il lago.</p></div><div class="factions" id="factions"></div></div></div></section>
 </div>`;
}

/* ---------- il poster ---------- */
let demoT = 0, demoI = 0, demoStop = false;
function renderPoster(cast, C) {
  const want = (C.poster.length ? C.poster : ["Noor Haddad", "Isla Merrow", "Rhea Calloway", "Seren Aldaine", "Tobias Fenn"]).slice(0, 5);
  const proto = protoChars();
  const pick = want.map(n => cast.find(c => fold(c.nome) === fold(n)) || cast.find(c => fold(c.nome).indexOf(fold(n).split(" ")[0]) === 0) || proto.find(c => fold(c.nome) === fold(n))).filter(Boolean);
  while (pick.length < 5 && cast.length > pick.length) { const c = cast.find(x => pick.indexOf(x) < 0); if (!c) break; pick.push(c); }
  const center = pick.findIndex(c => c.el === "fuoco");
  const order = pick.slice(); if (center > -1 && center !== 2 && order.length === 5) { const [c] = order.splice(center, 1); order.splice(2, 0, c); }
  $("#poster").innerHTML = order.map((c, i) => {
    const [, x, y, w, h, z] = POSTER[i] || POSTER[0], e = elOfC(c), lost = /scompars/i.test(c.npc || c.stato || "") || (c.k === "isla" && c.proto);
    return `<a class="fp${lost ? " lost" : ""}" href="${c.t ? "/?t=" + c.t : "/#cast"}" data-k="${esc(c.k)}" data-el="${c.el}" style="--x:${x}%;--y:${y}%;--w:${w}%;--h:${h}%;--z:${z};--rgb:${e.rgb};--wf:url(#wg-${c.el || "luce"});--dl:${(.25 + i * .14).toFixed(2)}s" aria-label="${esc(c.nome)}, ${esc(e.n)}${lost ? ", scomparsa" : ""}: apri la scheda"><span class="wg">${wing(c.tr >= 2 ? "incanto" : "ali")}</span><span class="ph"><img src="${esc(imgOf(c, 720, 1100))}" alt="" referrerpolicy="no-referrer"><i class="tint"></i><i class="lit"></i>${lost ? '<i class="ripple"></i>' : ""}</span><span class="orb"></span>${lost ? '<span class="tag">Scomparsa</span>' : ""}<span class="nm"><b>${esc(c.nome)}</b><span>${esc(e.n)} · ${lost ? "scomparsa" : TRN[Math.max(0, c.tr)] || ""}</span></span></a>`;
  }).join("");
  setTimeout(measureOrbs, 1700);
}
function posterDemo(loop) {
  clearTimeout(demoT); const fps = $$(".fp"); if (!fps.length) return; demoI = 0; demoStop = false;
  const step = () => { if (demoStop) return; fps.forEach(f => f.classList.remove("open")); if (demoI >= fps.length && !loop) return; fps[demoI % fps.length].classList.add("open"); demoI++; demoT = setTimeout(step, loop ? 2800 : 1500); };
  demoT = setTimeout(step, 1800);
}
function stopDemo() { demoStop = true; clearTimeout(demoT); $$(".fp.open").forEach(f => f.classList.remove("open")); const h = $("#phint"); if (h) h.style.opacity = 0; }

/* ---------- la magia sul poster (canvas) ---------- */
let hero, fx, xc, W = 0, Hh = 0, running = false, heroVis = true, orbs = [];
const parts = [], ptr = { x: 0, y: 0, on: false };
const rnd = (a, b) => a + Math.random() * (b - a);
const SPAWN = { fuoco: () => ({ vx: rnd(-.5, .5), vy: rnd(-1.9, -.7), r: rnd(1, 2.8), d: rnd(.01, .02), c: Math.random() < .5 ? "255,120,50" : "255,200,100", k: "dot" }), acqua: () => ({ vx: rnd(-.5, .5), vy: rnd(-1.2, -.3), r: rnd(1, 2.2), d: .012, c: "120,210,255", k: "bub" }), terra: () => ({ vx: rnd(-.9, .9), vy: rnd(-1, -.2), r: rnd(2, 3.4), d: .009, c: Math.random() < .6 ? "110,225,140" : "210,230,120", k: "leaf", a: rnd(0, 6), va: rnd(-.08, .08) }), aria: () => ({ vx: rnd(1.6, 3.4), vy: rnd(-.6, .2), r: rnd(8, 20), d: .02, c: "200,235,255", k: "line" }), mente: () => ({ vx: 0, vy: -.25, r: 2, d: .018, c: "190,150,255", k: "ring", g: rnd(.45, .9) }), luce: () => ({ vx: rnd(-.7, .7), vy: rnd(-.9, .3), r: rnd(1.4, 3), d: .018, c: "255,225,120", k: "star" }), sangue: () => ({ vx: rnd(-.2, .2), vy: rnd(.6, 1.5), r: rnd(1.2, 2), d: .012, c: "226,50,70", k: "dot" }), spec: () => ({ vx: rnd(-.3, .3), vy: rnd(-.6, -.2), r: rnd(.8, 1.4), d: .02, c: "230,236,240", k: "dot" }) };
const RATE = { fuoco: .9, acqua: .45, terra: .3, aria: .25, mente: .08, luce: .7, spec: .15, sangue: .5 };
function emit(arr, k, x, y, mult) { if (reduce || !SPAWN[k]) return; let n = RATE[k] * (mult || 1); while (n > 0) { if (n >= 1 || Math.random() < n) { const p = SPAWN[k](); p.x = x + rnd(-10, 10); p.y = y + rnd(-8, 8); p.l = 1; arr.push(p); } n -= 1; } if (arr.length > 420) arr.splice(0, arr.length - 420); }
function drawParts(ctx, arr) {
  for (let i = arr.length - 1; i >= 0; i--) { const p = arr[i]; p.x += p.vx; p.y += p.vy; p.l -= p.d; if (p.l <= 0) { arr.splice(i, 1); continue; }
    ctx.fillStyle = ctx.strokeStyle = `rgba(${p.c},${p.l.toFixed(3)})`;
    if (p.k === "dot") { ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill(); }
    else if (p.k === "bub") { ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 1.6, 0, 7); ctx.stroke(); }
    else if (p.k === "leaf") { p.a += p.va; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.beginPath(); ctx.ellipse(0, 0, p.r * 1.7, p.r * .7, 0, 0, 7); ctx.fill(); ctx.restore(); }
    else if (p.k === "line") { ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.quadraticCurveTo(p.x - p.r * .5, p.y - 4, p.x - p.r, p.y); ctx.stroke(); }
    else if (p.k === "ring") { p.r += p.g; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.stroke(); }
    else { const s = p.r * (1 + Math.sin(p.l * 14) * .45); ctx.beginPath(); ctx.moveTo(p.x, p.y - s * 2.2); ctx.lineTo(p.x + s * .4, p.y - s * .4); ctx.lineTo(p.x + s * 2.2, p.y); ctx.lineTo(p.x + s * .4, p.y + s * .4); ctx.lineTo(p.x, p.y + s * 2.2); ctx.lineTo(p.x - s * .4, p.y + s * .4); ctx.lineTo(p.x - s * 2.2, p.y); ctx.lineTo(p.x - s * .4, p.y - s * .4); ctx.closePath(); ctx.fill(); } }
}
function size() { if (!hero) return; const r = hero.getBoundingClientRect(); W = r.width; Hh = r.height; if (!W || !Hh) return; const dpr = Math.min(devicePixelRatio || 1, 1.5); fx.width = Math.round(W * dpr); fx.height = Math.round(Hh * dpr); xc.setTransform(dpr, 0, 0, dpr, 0, 0); measureOrbs(); }
function measureOrbs() { if (!hero) return; const hr = hero.getBoundingClientRect(); orbs = $$(".fp").map(b => { const o = $(".orb", b).getBoundingClientRect(); return { k: b.dataset.el, x: o.left + o.width / 2 - hr.left, y: o.top + o.height / 2 - hr.top, lost: b.classList.contains("lost"), b }; }); }
function frame() {
  if (!running) return;
  for (const o of orbs) { const hot = o.b.matches(":hover") || o.b.classList.contains("open"); emit(parts, o.k, o.x, o.y, o.lost ? .15 : hot ? 3 : 1); }
  xc.clearRect(0, 0, W, Hh); xc.globalCompositeOperation = "lighter";
  const k = curEl();
  if (ptr.on && EL[k]) { const R = 120, col = EL[k].rgb, g = xc.createRadialGradient(ptr.x, ptr.y, 0, ptr.x, ptr.y, R); g.addColorStop(0, `rgba(${col},.2)`); g.addColorStop(1, `rgba(${col},0)`); xc.fillStyle = g; xc.fillRect(ptr.x - R, ptr.y - R, R * 2, R * 2); }
  drawParts(xc, parts); requestAnimationFrame(frame);
}
function fxRun(on) { const want = on && heroVis && !reduce; if (want && !running) { running = true; size(); requestAnimationFrame(frame); } else if (!want) running = false; }
function heroFx() {
  hero = $("#hero"); fx = $("#fx"); xc = fx.getContext("2d");
  new IntersectionObserver(es => { heroVis = es[0].isIntersecting; fxRun(true); }).observe(hero);
  new ResizeObserver(() => size()).observe(hero);
  hero.addEventListener("pointermove", e => { const r = hero.getBoundingClientRect(); ptr.x = e.clientX - r.left; ptr.y = e.clientY - r.top; ptr.on = true; const k = curEl(); if (EL[k]) emit(parts, k, ptr.x, ptr.y, 1.6); });
  hero.addEventListener("pointerleave", () => { ptr.on = false; });
  $("#poster").addEventListener("pointerenter", e => { if (e.pointerType === "mouse") stopDemo(); });
  fxRun(true);
}

/* ---------- le righe ---------- */
function epCard(e, info, i) {
  const s = SEZ.find(x => x.id === e.place) || {}, who = info && info.pgs && info.pgs.length ? info.pgs : [];
  const c = who[0] ? elOfC(who[0]) : EL[PEL[e.place] || "luce"], prog = info && info.clk ? Math.round(info.clk[0] / info.clk[1] * 100) : Math.min(100, 8 + e.replies * 6);
  const mom = info && info.mom ? info.mom : "";
  return `<a class="epc" href="/?t=${e.t}" style="--epc:${c.c}"><div class="th16"><img loading="lazy" src="${U(SIMG[e.place], 720)}" alt=""><span class="ecode">${epCode(e.n)} · ${esc(s.n || "")}</span>${mom ? `<span class="chip mom ${/coprif|notte/i.test(mom) ? "night" : "day"}">${esc(mom)}</span>` : ""}<span class="playi">${PLAYI}</span></div><div class="prog" aria-label="${info && info.clk ? "Orologio " + info.clk[0] + " su " + info.clk[1] : "Avanzamento"}"><i style="width:${prog}%"></i></div><div class="b"><h3>${esc(e.title)}</h3><p class="syn2">${esc((info && info.syn) || e.desc || "Un nuovo episodio della Stagione III.")}</p><div class="m"><span class="faces">${who.slice(0, 4).map(avC).join("")}</span><span>${esc(ago(e.last) || "")}</span></div></div></a>`;
}
const avC = c => `<span class="av" style="--c:${elOfC(c).c}" title="${esc(c.nome)}"><img loading="lazy" src="${esc(imgOf(c, 120, 120))}" alt="" referrerpolicy="no-referrer"></span>`;
/* sinossi, personaggi, momento e orologio dal primo post */
function epInfo(e, byT) {
  const key = "ep-" + e.t + "-" + e.replies, hit = ss(key);
  if (hit) return Promise.resolve(Object.assign(hit, { pgs: (hit.pgt || []).map(t => byT[t]).filter(Boolean) }));
  return msgs(e.t).then(ms => {
    const first = ms[0] ? unHtml(ms[0].content || "") : "";
    const pgt = []; ms.forEach(m => { const mm = String(m.content || "").match(PGRE); if (mm && pgt.indexOf(mm[1]) < 0) pgt.push(mm[1]); });
    const clk = first.match(/orologio:?\s*(\d+)\s*\/\s*(\d+)/i), mom = (first.match(/momento:\s*([^\n]+)/i) || [])[1] || "";
    const syn = first.replace(PGALL, " ").split("\n").map(s => s.trim()).filter(s => s && !/^(orologio|momento|personaggi|obiettivo|luogo)\s*:/i.test(s) && !/^\[/.test(s)).join(" ").replace(/\s+/g, " ").slice(0, 190);
    const out = { syn, clk: clk ? [+clk[1], +clk[2]] : null, mom: mom.trim().slice(0, 20), pgt };
    ss(key, out); return Object.assign({}, out, { pgs: pgt.map(t => byT[t]).filter(Boolean) });
  }).catch(() => ({}));
}
function renderEps(eps, cast) {
  const byT = {}; cast.forEach(c => { if (c.t) byT[c.t] = c; });
  const live = eps.filter(e => e.f !== SEC.archivio).slice().sort((a, b) => b.last - a.last).slice(0, 10);
  const box = $("#eps");
  $("#ep-count").textContent = eps.length ? (eps.length === 1 ? "1 episodio" : eps.length + " episodi") : "In arrivo";
  if (!live.length) { box.innerHTML = `<div class="rail-empty"><b>La Stagione III comincia con il primo post.</b><span>Scegli un luogo nella Dimensione Magica e apri il primo episodio.</span></div>`; return; }
  box.innerHTML = live.map((e, i) => epCard(e, null, i)).join("");
  const pf = $("#play-first"); if (pf) { pf.href = "/?t=" + live[0].t; $("span", pf).textContent = "Gioca " + epCode(live[0].n); }
  pool(live, 4, (e, i) => epInfo(e, byT).then(info => { const old = box.children[i]; if (old) old.outerHTML = epCard(e, info, i); }));
}
function renderTop(eps) {
  const top = eps.slice().sort((a, b) => b.replies - a.replies || b.last - a.last).slice(0, 10);
  const box = $("#t10"); if (!top.length) { $("#top10").hidden = true; return; }
  box.innerHTML = top.map((e, i) => { const r = prgb(e.place), c = EL[PEL[e.place] || "luce"].c, s = SEZ.find(x => x.id === e.place) || {};
    return `<a class="t1" href="/?t=${e.t}" style="--c:${c};--rgb:${r}" aria-label="Numero ${i + 1}: ${esc(e.title)}"><span class="n" aria-hidden="true">${i + 1}</span><span class="cv"><img loading="lazy" src="${U(SIMG[e.place], 420, 640)}" alt="">${Date.now() - e.last < 864e5 ? '<span class="nb">IN<b>ONDA</b></span>' : ""}<span class="tt">${esc(e.title)}<small>${esc(s.n || "")} · ${e.replies} risposte</small></span></span></a>`; }).join("");
}
function renderCast(cast) {
  $("#castrail").innerHTML = cast.map(c => { const e = elOfC(c), lost = /scompars/i.test(c.npc || ""), lv = c.npc ? ["npc", c.npc] : c.tr < 0 ? null : ["s" + c.tr, TRN[c.tr]];
    return `<a class="cc${c.tr >= 1 ? " hw" : ""}${lost ? " lostc" : ""}" href="${c.t ? "/?t=" + c.t : "#cast"}" style="--rgb:${e.rgb};--wf:url(#wg-${c.el || "luce"})"><span class="wt">${c.tr >= 1 ? wing(c.tr >= 2 ? "incanto" : "ali") : ""}</span><span class="ph"><img loading="lazy" src="${esc(imgOf(c, 460, 660))}" alt="Prestavolto di ${esc(c.nome)}" referrerpolicy="no-referrer"></span><span class="el">${sig(c.el || "barriera")}${esc(e.n || "?")}</span>${lv ? `<span class="lv ${lv[0]}">${esc(lv[1])}</span>` : ""}<span class="cap"><h3>${esc(c.nome)}</h3><span class="or">${esc(c.via || VIA(c.el).n)}${c.anno ? " · " + esc(c.anno) : ""}</span>${c.pensiero ? `<span class="th">${esc(c.pensiero)}</span>` : ""}${c.voce ? `<span class="rum">${esc(c.voce)}</span>` : ""}</span></a>`; }).join("")
    + (isGuest() ? "" : `<a class="cc cc-new" href="/?f=${SEC.schede}"><span class="ph"></span><span class="cap"><h3>Il tuo personaggio</h3><span class="or">Crea una scheda e scegli la tua Via</span></span></a>`);
  castHint();
}
function castHint() { const h = $("#cast-hint"); if (!h) return; const k = curEl(); h.textContent = k === "mente" ? "Sei della Mente: passando sopra un ritratto senti cosa pensa." : k === "aria" ? "Sei dell'Aria: passando sopra un ritratto senti le voci di corridoio." : "Chi ha le Ali le mostra quando ci passi sopra. La Mente sente i pensieri, l'Aria le voci di corridoio."; }
const ZONES = ["Tutti", "Alfea", "Oltre la Barriera", "Dimensione Magica", "I Regni", "Il Primo Mondo"]; let zone = "Tutti";
function renderPlaces() {
  $("#plist").innerHTML = SEZ.filter(s => SEC[s.id]).map(s => { const inf = secInfo(SEC[s.id]);
    return `<a class="plc" href="/?f=${SEC[s.id]}" data-det="${s.id}" data-z="${esc(s.g)}" style="--rgb:${prgb(s.id)}"><img loading="lazy" src="${U(SIMG[s.id], 760)}" alt=""><span class="zt">${esc(s.g)}</span><span class="ic3">${PICON[s.id].map(x => `<span><img loading="lazy" src="${T(x)}" alt=""></span>`).join("")}</span><span class="pb"><b>${esc(s.n)}</b><span>${esc(s.s)} · ${gioc(inf.tp)}</span></span></a>`; }).join("");
  $("#zones").innerHTML = ZONES.map(z => `<button aria-pressed="${z === zone}">${esc(z)}</button>`).join("");
  $("#zones").onclick = e => { const b = e.target.closest("button"); if (!b) return; zone = b.textContent; $$("#zones button").forEach(x => x.setAttribute("aria-pressed", x === b)); $$("#plist .plc").forEach(c => c.classList.toggle("hide", zone !== "Tutti" && c.dataset.z !== zone)); $("#plist").scrollTo({ left: 0 }); };
}
function renderPrev(C) {
  const list = C.prev.length ? C.prev.map(p => [p.id, p.img, p.when, p.t, p.p]) : PREV0;
  $("#prev").innerHTML = list.map(([id, img, dd, t, p]) => `<a class="pv" href="${SEC[id] ? "/?f=" + SEC[id] : "#"}"${SEC[id] ? ` data-det="${id}"` : ""}><img loading="lazy" src="${U(img || SIMG[id], 760)}" alt=""><span class="c"><small>${esc(dd)}</small><b>${esc(t)}</b><span>${esc(p)}</span></span></a>`).join("");
}
function renderFactions(C) {
  const list = C.clocks.length ? C.clocks : FAC.map((f, i) => ({ i, n: f.n, l: f.l, c: f.c, seg: f.seg, f: f.f, h: f.h }));
  $("#factions").innerHTML = list.map((f, i) => { const hid = f.h && sget("vespro") !== "1"; return `<div class="fac${hid ? " hidden" : ""}">${clock(f.seg, f.f, 56)}<span class="fi">${icon(hid ? "s_lune2" : FICON[i % FICON.length])}</span><div><b>${hid ? "Una fazione senza nome" : esc(f.n)}</b><span>${hid ? "Qualcuno disegna una falce di luna rovesciata nei bagni del terzo piano." : esc(f.l)}</span></div><div class="cl">${hid ? "???" : esc(f.c)}<small>${f.f} su ${f.seg}</small></div></div>`; }).join("");
  $("#suites").innerHTML = SUITES.map(s => `<div class="su"><span class="ty">${esc(s.t)}</span><b>${esc(s.n)}</b><div class="meter"><span>Fama</span>${track(s.fama, 6)}<span>Sospetto</span>${track(s.sos, 9)}</div></div>`).join("");
}
function clock(n, f, size) { const r = size / 2 - 2, c = size / 2, ri = r * .42; let s = ""; for (let i = 0; i < n; i++) { const g = .035, a0 = i / n * Math.PI * 2 - Math.PI / 2 + g, a1 = (i + 1) / n * Math.PI * 2 - Math.PI / 2 - g, P = (rr, a) => `${(c + rr * Math.cos(a)).toFixed(2)} ${(c + rr * Math.sin(a)).toFixed(2)}`; s += `<path d="M${P(ri, a0)}L${P(r, a0)}A${r} ${r} 0 0 1 ${P(r, a1)}L${P(ri, a1)}A${ri} ${ri} 0 0 0 ${P(ri, a0)}Z" style="fill:${i < f ? "var(--el)" : "rgba(238,242,239,.08)"};fill-opacity:${i < f ? .9 : 1}"/>`; } return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Orologio: ${f} su ${n}">${s}</svg>`; }
const track = (n, m, c = "") => `<span class="track ${c}" aria-label="${n} su ${m}">${Array.from({ length: m }, (_, i) => `<i${i < n ? ' class="f"' : ""}></i>`).join("")}</span>`;
const dots = (n, m = 4) => `<span class="dots" aria-label="${n} su ${m}">${Array.from({ length: m }, (_, i) => `<i${i < n ? ' class="f"' : ""}></i>`).join("")}</span>`;
function countdown() {
  const e = evText(), n = $("#ev-n");
  if (n) n.innerHTML = e.dd > 1 ? `${e.dd}<small>giorni</small>` : e.dd === 1 ? `1<small>giorno · domani</small>` : e.dd === 0 ? `Oggi<small>al tramonto</small>` : e.dd > -8 ? `Ora<small>in corso</small>` : `21<small>dicembre</small>`;
  const l = $("#ev-line"); if (l) l.textContent = `La Notte più Lunga è ${e.txt}.`;
}

/* ---------- il dettaglio di un luogo (finestra) ---------- */
let detFocus = null;
function detShell() {
  if ($("#alf-det")) return $("#alf-det");
  const w = el("div", "alf"); w.innerHTML = `<div class="det" id="alf-det" hidden><div class="detc" role="dialog" aria-modal="true" aria-labelledby="det-t"><button class="detx" id="det-x" aria-label="Chiudi">${ico("close", 20)}</button><div id="det-b"></div></div></div>`;
  d.body.appendChild(w); const dd = $("#alf-det");
  $("#det-x").onclick = closeDet; dd.addEventListener("click", e => { if (e.target === dd) closeDet(); });
  return dd;
}
function detHTML(s, eps, cast) {
  const rgb = prgb(s.id), inf = secInfo(SEC[s.id]), mine = eps.filter(e => e.place === s.id).sort((a, b) => b.last - a.last), open = mine.filter(e => !/closed|chius|^0$/i.test(e.status) || true).length;
  const byT = {}; cast.forEach(c => { if (c.t) byT[c.t] = c; });
  const list = mine.length ? mine.map((e, i) => `<a class="dr" href="/?t=${e.t}"><span class="k">${i + 1}</span><span class="tn"><img loading="lazy" src="${U(SIMG[s.id], 320)}" alt=""><span class="pr"><i style="width:${Math.min(100, 8 + e.replies * 6)}%"></i></span></span><span><b>${esc(epCode(e.n))} · ${esc(e.title)}</b><span>${esc(e.desc || "")}${e.desc ? " · " : ""}${e.replies} risposte · aperta da ${esc(e.startBy)}</span></span><span class="w">${esc(ago(e.last))}</span></a>`).join("")
    : `<div class="dr-empty">Nessun episodio, per ora. Il primo lo apri tu.</div>`;
  return `<div class="dh" style="--rgb:${rgb}"><img src="${U(SIMG[s.id], 1500)}" alt=""><div class="dt"><span class="zt">${esc(s.g)}</span><h2 id="det-t">${esc(s.n)}</h2><div class="bact"><a class="pbtn play" href="/?f=${SEC[s.id]}">${PLAYI}Entra</a>${isGuest() ? "" : `<a class="pbtn inf" href="/?act=Post&CODE=00&f=${SEC[s.id]}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>Apri una giocata</a>`}</div></div></div>
  <div class="db" style="--rgb:${rgb}"><div><div class="meta2"><span class="hot">${open === 1 ? "1 episodio" : open + " episodi"}</span><span>${inf.rp} risposte</span><span class="box">${s.sub.length} sottosezioni</span>${inf.when ? `<span>ultimo post ${esc(inf.when.replace(/,.*$/, ""))}</span>` : ""}</div><p>${esc(s.d)}</p>${seenHTML(s.id)}</div>
  <aside><div><b>Dove:</b> ${s.sub.map(esc).join(", ")}</div><div><b>In una riga:</b> ${esc(s.s)}</div><div class="mbv" style="display:flex;gap:6px">${PICON[s.id].map(x => `<span style="width:42px;height:42px;border-radius:4px;overflow:hidden;display:block"><img src="${T(x)}" alt="" style="width:100%;height:100%;object-fit:cover"></span>`).join("")}</div></aside></div>
  <div class="dl" style="--rgb:${rgb}"><h3>Episodi <small>girati qui</small></h3>${list}</div>`;
}
function openDet(id) {
  const s = SEZ.find(x => x.id === id); if (!s || !SEC[id]) return;
  const dd = detShell(); detFocus = d.activeElement;
  $("#det-b").innerHTML = detHTML(s, [], []); dd.hidden = false; dd.scrollTop = 0; setTimeout(() => $("#det-x").focus({ preventScroll: true }), 40);
  Promise.all([episodes().catch(() => []), castList()]).then(([eps, cast]) => { if (!dd.hidden) $("#det-b").innerHTML = detHTML(s, eps, cast); });
}
function closeDet() { const dd = $("#alf-det"); if (!dd || dd.hidden) return; dd.hidden = true; if (detFocus && detFocus.focus && d.contains(detFocus)) detFocus.focus({ preventScroll: true }); }

/* ---------- la sigla: immagini, effetti e musica fatta nel browser ---------- */
const SIG = [{ img: SIMG.barriera, cap: "Quattro anni fa, dodici fate hanno ritessuto la Barriera.", fx: "luce" }, { img: SIMG.lago, cap: "Quest'autunno ha cominciato a cantare.", fx: "acqua" }, { img: SIMG.bosco, cap: "Al margine del Bosco, i Muti aspettano.", fx: "aria" }, { cut: 0 }, { cut: 1 }, { cut: 2 }, { cut: 3 }, { cut: 4 }, { isla: 1, cap: "Isla Merrow è scesa nel lago. Non è più tornata.", fx: "acqua" }, { img: SIMG.torrenuvola, cap: "Solaria vuole Alfea. Torre Nuvola vuole il perdono.", fx: "mente" }, { img: SIMG.domino, wings: 1, cap: "Prima delle Ali, c'è la scintilla.", fx: "luce" }, { title: 1 }];
let sgT = [], sgI = -1, sgFocus = null, sgCast = [], sgRaf = 0, sgParts = [], sgFx = "luce";
const sigDur = s => s.cut != null ? 850 : s.title ? 0 : 3800;
function sigShell() {
  if ($("#sigla")) return $("#sigla");
  const w = el("div", "alf");
  w.innerHTML = `<div class="sigla" id="sigla" hidden role="dialog" aria-modal="true" aria-label="La sigla di Alfea"><div class="sg-stage" id="sg-stage"></div><canvas class="sg-fx" id="sg-fx" aria-hidden="true"></canvas><i class="sg-flash" id="sg-flash"></i><div class="sg-cap" id="sg-cap" aria-live="polite"></div><div class="sg-bar"><i id="sg-prog"></i></div><button class="sg-x" id="sg-x" aria-label="Chiudi la sigla">${ico("close", 20)}</button><button class="sg-snd" id="sg-snd" aria-label="Audio"></button><button class="sg-skip" id="sg-skip">Salta intro</button></div>`;
  d.body.appendChild(w);
  $("#sg-x").onclick = sigClose; $("#sg-skip").onclick = () => { sgT.forEach(clearTimeout); sgT = []; sigShow(SIG.length - 1); };
  $("#sg-snd").onclick = () => { const m = sget("mute") === "1" ? "0" : "1"; sset("mute", m); sndIcon(); MUS.mute(m === "1"); };
  $("#sigla").addEventListener("click", e => { if (e.target.closest("[data-sg-close]")) sigClose(); });
  return $("#sigla");
}
function sndIcon() { const b = $("#sg-snd"); if (b) { const m = sget("mute") === "1"; b.innerHTML = ico(m ? "mute" : "sound", 20); b.setAttribute("aria-label", m ? "Attiva l'audio" : "Togli l'audio"); } }
function sigOpen() {
  const g = sigShell(); sgFocus = d.activeElement; sndIcon();
  castList().then(cast => {
    const want = ["rhea", "seren", "noor", "tobias", "caspian"];
    sgCast = want.map(k => cast.find(c => c.k === k)).filter(Boolean); cast.forEach(c => { if (sgCast.length < 5 && sgCast.indexOf(c) < 0 && c.k !== "isla") sgCast.push(c); });
    const isla = cast.find(c => c.k === "isla") || protoChars().find(c => c.k === "isla");
    const wr = EL[curEl()] ? EL[curEl()].rgb : "255,211,77", wk = EL[curEl()] ? curEl() : "luce";
    $("#sg-stage").innerHTML = SIG.map((s, i) => {
      if (s.title) return `<div class="sg-s atitle" data-i="${i}"><b>ALFEA</b><span>Stagione III · La Notte più Lunga</span><a class="pbtn play" href="${$("#play-first") ? $("#play-first").getAttribute("href") : "/"}" data-sg-close>${PLAYI}Gioca ora</a></div>`;
      if (s.cut != null) { const c = sgCast[s.cut]; if (!c) return `<div class="sg-s cut" data-i="${i}"></div>`; const e = elOfC(c); return `<div class="sg-s cut" data-i="${i}" style="--rgb:${e.rgb}"><img src="${esc(imgOf(c, 1400, 900))}" alt="" referrerpolicy="no-referrer"><i class="flash"></i><div class="who"><b>${esc(firstName(c.nome))}</b><span>${esc(e.n)}</span></div></div>`; }
      if (s.isla) return `<div class="sg-s cut" data-i="${i}" style="--rgb:47,184,255"><img src="${esc(imgOf(isla, 1400, 900))}" alt="" referrerpolicy="no-referrer"><i class="flash" style="opacity:.55"></i></div>`;
      return `<div class="sg-s" data-i="${i}" style="${s.wings ? `--rgb:${wr};--wf:url(#wg-${wk})` : ""}"><img src="${U(s.img, 2000)}" alt="">${s.wings ? `<div class="wbig">${wing("incanto")}</div>` : ""}</div>`;
    }).join("");
    g.hidden = false; H.classList.add("alf-sigla-on"); sgI = -1;
    MUS.start(sget("mute") === "1");
    sgParts = []; sigFxLoop(); sigNext(); setTimeout(() => $("#sg-skip").focus({ preventScroll: true }), 60);
  });
}
function sigShow(i) {
  sgI = i; const s = SIG[i];
  $$(".sg-s").forEach(x => x.classList.toggle("on", +x.dataset.i === i));
  $("#sg-cap").innerHTML = s.cap ? `<p>${esc(s.cap)}</p>` : "";
  const tot = SIG.reduce((a, x) => a + sigDur(x), 0), done = SIG.slice(0, i).reduce((a, x) => a + sigDur(x), 0), bar = $("#sg-prog");
  bar.style.transition = "none"; bar.style.width = (done / tot * 100) + "%";
  requestAnimationFrame(() => { bar.style.transition = `width ${sigDur(s)}ms linear`; bar.style.width = (s.title ? 100 : (done + sigDur(s)) / tot * 100) + "%"; });
  $("#sg-skip").hidden = !!s.title;
  const c = s.cut != null ? sgCast[s.cut] : null;
  sgFx = c ? c.el : s.fx || (s.title ? "luce" : "luce");
  const fl = $("#sg-flash"); fl.style.setProperty("--rgb", c ? elOfC(c).rgb : s.title ? "255,255,255" : "200,210,255"); fl.classList.remove("go"); void fl.offsetWidth; if (c || s.title || i === 0) fl.classList.add("go");
  MUS.cue(s, i, c);
  if (s.title) setTimeout(() => { const a = $(".sg-s.atitle .pbtn"); if (a) a.focus({ preventScroll: true }); }, 300);
}
function sigNext() { const n = sgI + 1; if (n >= SIG.length) return; sigShow(n); if (!SIG[n].title) sgT.push(setTimeout(sigNext, sigDur(SIG[n]))); }
function sigClose() { sgT.forEach(clearTimeout); sgT = []; const g = $("#sigla"); if (!g || g.hidden) return; g.hidden = true; H.classList.remove("alf-sigla-on"); $("#sg-stage").innerHTML = ""; cancelAnimationFrame(sgRaf); MUS.stop(); if (sgFocus && sgFocus.focus) sgFocus.focus({ preventScroll: true }); }
function sigFxLoop() {
  const cv = $("#sg-fx"), ctx = cv.getContext("2d"), dpr = Math.min(devicePixelRatio || 1, 1.5);
  const rs = () => { cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }; rs();
  const loop = () => { if ($("#sigla").hidden) return;
    if (cv.width !== Math.round(innerWidth * dpr)) rs();
    const n = SIG[sgI] && SIG[sgI].title ? 4 : 2;
    for (let i = 0; i < n; i++) { if (!reduce) emit(sgParts, sgFx, Math.random() * innerWidth, innerHeight * (.55 + Math.random() * .5), 1.2); }
    ctx.clearRect(0, 0, innerWidth, innerHeight); ctx.globalCompositeOperation = "lighter"; drawParts(ctx, sgParts);
    sgRaf = requestAnimationFrame(loop); };
  sgRaf = requestAnimationFrame(loop);
}

/* la colonna sonora: re minore, archi sintetici, campane, colpi sui tagli e un accordo finale */
const MUS = (() => {
  let ac = null, master = null, verb = null, bus = null, nodes = [], muted = false, t0 = 0;
  const N = m => 440 * Math.pow(2, (m - 69) / 12);
  function impulse(sec) { const len = ac.sampleRate * sec, b = ac.createBuffer(2, len, ac.sampleRate); for (let c = 0; c < 2; c++) { const ch = b.getChannelData(c); for (let i = 0; i < len; i++) ch[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6); } return b; }
  function init() {
    if (ac) return true;
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return false;
    ac = new C(); master = ac.createGain(); master.gain.value = 0;
    const comp = ac.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 3;
    verb = ac.createConvolver(); verb.buffer = impulse(3.6);
    const wet = ac.createGain(); wet.gain.value = .55; bus = ac.createGain();
    bus.connect(comp); bus.connect(verb); verb.connect(wet); wet.connect(comp); comp.connect(master); master.connect(ac.destination);
    return true;
  }
  const keep = n => { nodes.push(n); return n; };
  function pad(midi, at, dur, vol, type) {
    const o1 = keep(ac.createOscillator()), o2 = keep(ac.createOscillator()), f = ac.createBiquadFilter(), g = ac.createGain();
    o1.type = o2.type = type || "sawtooth"; o1.frequency.value = N(midi); o2.frequency.value = N(midi); o2.detune.value = 9; o1.detune.value = -7;
    f.type = "lowpass"; f.frequency.setValueAtTime(380, at); f.frequency.linearRampToValueAtTime(1500, at + dur * .7); f.Q.value = .7;
    g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(vol, at + Math.min(1.6, dur * .4)); g.gain.setValueAtTime(vol, at + dur * .75); g.gain.linearRampToValueAtTime(0, at + dur + .8);
    o1.connect(f); o2.connect(f); f.connect(g); g.connect(bus); o1.start(at); o2.start(at); o1.stop(at + dur + 1); o2.stop(at + dur + 1);
  }
  function bell(midi, at, vol) {
    const o = keep(ac.createOscillator()), o2 = keep(ac.createOscillator()), g = ac.createGain();
    o.type = "sine"; o2.type = "sine"; o.frequency.value = N(midi); o2.frequency.value = N(midi) * 2.76;
    const g2 = ac.createGain(); g2.gain.value = .25;
    g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(vol, at + .006); g.gain.exponentialRampToValueAtTime(.0008, at + 2.4);
    o.connect(g); o2.connect(g2); g2.connect(g); g.connect(bus); o.start(at); o2.start(at); o.stop(at + 2.5); o2.stop(at + 2.5);
  }
  function boom(at, vol, deep) {
    const o = keep(ac.createOscillator()), g = ac.createGain();
    o.type = "sine"; o.frequency.setValueAtTime(deep ? 90 : 140, at); o.frequency.exponentialRampToValueAtTime(deep ? 32 : 45, at + .5);
    g.gain.setValueAtTime(vol, at); g.gain.exponentialRampToValueAtTime(.001, at + (deep ? 1.8 : .9));
    o.connect(g); g.connect(bus); o.start(at); o.stop(at + 2);
  }
  function noise(at, dur, vol, from, to) {
    const len = Math.max(1, Math.floor(ac.sampleRate * dur)), b = ac.createBuffer(1, len, ac.sampleRate), ch = b.getChannelData(0); for (let i = 0; i < len; i++) ch[i] = Math.random() * 2 - 1;
    const s = keep(ac.createBufferSource()), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = b;
    f.type = "bandpass"; f.Q.value = 1.4; f.frequency.setValueAtTime(from, at); f.frequency.exponentialRampToValueAtTime(to, at + dur);
    g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(vol, at + dur * .7); g.gain.linearRampToValueAtTime(0, at + dur);
    s.connect(f); f.connect(g); g.connect(bus); s.start(at); s.stop(at + dur + .05);
  }
  const PROG = [[50, 57, 62, 65], [46, 53, 58, 62], [41, 48, 57, 60], [48, 55, 60, 64]];
  const ELN = { fuoco: 74, acqua: 79, terra: 72, aria: 81, mente: 77, luce: 86, spec: 69, sangue: 70 };
  return {
    start(m) {
      if (!init()) return; muted = !!m; if (ac.state === "suspended") ac.resume();
      t0 = ac.currentTime + .05; master.gain.cancelScheduledValues(t0); master.gain.setValueAtTime(0, t0); master.gain.linearRampToValueAtTime(muted ? 0 : .85, t0 + 1.2);
      /* drone e accordi: quattro accordi da 3,8 secondi, poi si ricomincia piano sotto i tagli */
      pad(38, t0, 26, .05, "sawtooth"); pad(45, t0 + 2, 24, .035, "triangle");
      PROG.forEach((ch, i) => ch.forEach(n => pad(n, t0 + i * 3.8, 4.4, .028, i % 2 ? "triangle" : "sawtooth")));
      /* campane in re minore, sempre più fitte */
      const sc = [62, 65, 67, 69, 72, 74, 77, 79, 81, 84];
      for (let i = 0; i < 26; i++) bell(sc[Math.floor(Math.random() * sc.length)], t0 + 1.2 + i * (i < 12 ? .9 : .45) + Math.random() * .2, .05);
      noise(t0, 3.8, .05, 300, 2400);
    },
    cue(s, i, c) {
      if (!ac || muted) return; const at = ac.currentTime + .02;
      if (s.cut != null) { boom(at, .5, false); bell(c ? ELN[c.el] || 76 : 76, at + .02, .09); noise(at, .5, .07, 4000, 900); }
      else if (s.title) { boom(at, .9, true); noise(at - .6, .65, .12, 400, 6000); [38, 50, 57, 62, 65, 69, 74].forEach((n, k) => pad(n, at, 6, k < 2 ? .07 : .04, k % 2 ? "triangle" : "sawtooth")); [86, 89, 93, 98].forEach((n, k) => bell(n, at + .25 + k * .14, .06)); }
      else if (s.isla) { boom(at, .35, true); bell(62, at, .07); bell(69, at + .4, .05); }
      else if (s.wings) { noise(at, 2.6, .08, 300, 7000); [74, 77, 81, 86].forEach((n, k) => bell(n, at + .3 + k * .32, .06)); }
      else if (i > 0) { noise(at, 1.1, .06, 600, 3000); boom(at + .9, .25, true); }
    },
    mute(m) { muted = m; if (!ac) return; const t = ac.currentTime; master.gain.cancelScheduledValues(t); master.gain.setValueAtTime(master.gain.value, t); master.gain.linearRampToValueAtTime(m ? 0 : .85, t + .3); },
    stop() { if (!ac) return; const t = ac.currentTime; master.gain.cancelScheduledValues(t); master.gain.setValueAtTime(master.gain.value, t); master.gain.linearRampToValueAtTime(0, t + .6); const old = nodes; nodes = []; setTimeout(() => old.forEach(n => { try { n.stop(); } catch (e) {} }), 800); }
  };
})();

/* ---------- avvio della prima pagina ---------- */
function home() {
  const board = $(".container > ul.board") || $("ul.board"); if (!board) return;
  d.body.classList.add("at-home");
  const C = homeCfg();
  const wrap = el("div", "alf alf-home"); wrap.id = "alf-home"; wrap.innerHTML = homeHTML(C);
  const cont = $(".container");
  cont.parentNode.insertBefore(wrap, cont);
  H.classList.add("alf-is-home");
  renderPlaces(); renderPrev(C); renderFactions(C); countdown(); renderMine();
  heroFx();
  castList().then(cast => {
    renderPoster(cast, C); renderCast(cast);
    if (sget("seen") || isGuest()) posterDemo(!matchMedia("(hover:hover)").matches);
    episodes().then(eps => { renderEps(eps, cast); renderTop(eps); }).catch(() => { $("#eps").innerHTML = '<div class="rail-empty"><b>Gli episodi non si sono caricati.</b><span>Ricarica la pagina tra poco.</span></div>'; });
  });
  $("#sigla-open").onclick = sigOpen;
  $("#remind").onclick = e => { const b = e.currentTarget, on = b.getAttribute("aria-pressed") !== "true"; b.setAttribute("aria-pressed", on); sset("remind", on ? "1" : "0"); $("span", b).textContent = on ? "Ti avviseremo" : "Ricordamelo"; if (on) toast("Ti avviseremo al tramonto del 21", "La Notte più Lunga · evento", null, "luce"); };
  if (/^#(episodi|cast|luoghi|top10|precedenti|prossimamente|fuori|cronaca)$/.test(location.hash)) setTimeout(() => { const t = d.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }, 400);
}

/* ================= LE PAGINE DEL FORUM ================= */
const OFFK = { [SEC.regolamento]: 0, [SEC.schede]: 1, [SEC.approvate]: 1, [SEC.revisione]: 1, [SEC.richieste]: 4, [SEC.prestavolti]: 4, [SEC.legami]: 4, [SEC.sala]: 5, [SEC.archivio]: 6 };
const PARENT = { [SEC.approvate]: SEC.schede, [SEC.revisione]: SEC.schede, [SEC.prestavolti]: SEC.richieste, [SEC.legami]: SEC.richieste };
const SECNAME = f => { const p = placeOf(f); if (p) return p.n; const li = $("li#f" + f); if (li) return txt($("h3 a", li)); return { [SEC.regolamento]: "Regolamento e annunci", [SEC.schede]: "Le schede", [SEC.approvate]: "Schede approvate", [SEC.revisione]: "Schede in revisione", [SEC.richieste]: "Richieste", [SEC.prestavolti]: "Prestavolti", [SEC.legami]: "Legami e suite", [SEC.sala]: "Sala comune", [SEC.archivio]: "Archivio" }[f] || "Sezione"; };
const phead = (img, crumb, title, lede, ep, extra) => `<div class="phead"><div class="ph"><img src="${esc(img)}" alt="" referrerpolicy="no-referrer"></div><div class="shade"></div><div class="wrap"><div class="crumb">${crumb}</div>${ep ? `<div class="ep" style="margin-bottom:14px">${ep}</div>` : ""}<h1>${title}</h1>${lede ? `<p class="lede">${lede}</p>` : ""}${extra || ""}</div></div>`;
function newTopicHref() { const a = $(".navsub .buttons a[href*='CODE=00']") || $(".navsub .buttons a"); return a ? a.getAttribute("href") : ""; }
function crumbFor(f) { const p = placeOf(f), par = PARENT[f]; return `<a href="/">Home</a><span>/</span>${p ? `<a href="/#luoghi">${esc(p.g)}</a><span>/</span>` : par ? `<a href="/?f=${par}">${esc(SECNAME(par))}</a><span>/</span>` : `<a href="/#fuori">Dietro le quinte</a><span>/</span>`}<a href="/?f=${f}">${esc(SECNAME(f))}</a>`; }

/* ---------- la sezione: come la scheda di una serie ---------- */
function section() {
  const f = fid(); if (!f) return;
  const main = $(".forum") || $(".container .skin_tbl");
  const p = placeOf(f), off = OFF[OFFK[f]];
  const rows = $$(".forum ol.big_list > li").filter(li => $("h3 a", li));
  const nt = newTopicHref();
  const top = el("div", "alf alf-sec"); top.id = "alf-sec";
  if (p) {
    const rgb = prgb(p.id);
    top.innerHTML = `<div class="sov" style="--rgb:${rgb}"><div class="sov-ph"><img src="${U(SIMG[p.id], 2000)}" alt=""></div><div class="sov-in"><div class="crumb">${crumbFor(f)}</div><span class="zt">${esc(p.g)}</span><h1>${esc(p.n)}</h1>
      <div class="meta2"><span class="hot">${rows.length === 1 ? "1 episodio" : rows.length + " episodi"}</span><span>${esc(p.s)}</span><span class="box">${p.sub.length} sottosezioni</span></div>
      <div class="bact">${rows[0] ? `<a class="pbtn play" href="${esc($("h3 a", rows[0]).getAttribute("href"))}">${PLAYI}Ultimo episodio</a>` : ""}${nt ? `<a class="pbtn inf" href="${esc(nt)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>Apri una giocata</a>` : ""}</div>
      <p class="sov-d">${esc(p.d)}</p><div class="sov-g"><div>${seenHTML(p.id)}</div><aside><div><b>Dove:</b> ${p.sub.map(esc).join(", ")}</div><div class="mbv" style="display:flex;gap:6px">${PICON[p.id].map(x => `<span class="mb1"><img src="${T(x)}" alt=""></span>`).join("")}</div></aside></div></div></div>
      <div class="dl" style="--rgb:${rgb}"><h3>Episodi <small>girati a ${esc(p.n)}</small></h3><div id="alf-rows"></div></div>`;
  } else {
    const img = off ? U(off[1], 2000) : U("1476362555312-ab9e108a0b7e", 2000), desc = txt($(".forum .mback .mdesc")) || (off ? off[4] : "");
    top.innerHTML = phead(img, crumbFor(f), esc(SECNAME(f)), esc(desc), "Dietro le quinte", nt ? `<div class="bact" style="margin-top:22px"><a class="pbtn inf" href="${esc(nt)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>${f === SEC.revisione || f === SEC.schede ? "Nuova scheda" : "Nuova discussione"}</a></div>` : "")
      + `<div class="wrap alf-offlist"><div id="alf-rows"></div></div>`;
  }
  const cont = $(".container"); cont.parentNode.insertBefore(top, cont);
  H.classList.add("alf-is-sec");
  const box = $("#alf-rows");
  const subs = $$(".container > ul.board li[id^='f']").filter(li => $("h3 a", li));
  if (subs.length) {
    const sb = el("div", "alf-subs");
    sb.innerHTML = subs.map(li => { const a = $("h3 a", li), id = li.id.slice(1), o = OFF[OFFK[id]], n = nInt(txt($(".topics em", li))), ds = txt($(".desc", li));
      return `<a class="asub" href="${esc(a.getAttribute("href"))}"><span class="asub-ph"><img loading="lazy" src="${U(o ? o[1] : "1476362555312-ab9e108a0b7e", 600)}" alt=""></span><span class="asub-in"><b>${esc(txt(a))}</b>${ds ? `<span>${esc(ds)}</span>` : ""}<i>${n === 1 ? "1 discussione" : n + " discussioni"}</i></span></a>`; }).join("");
    box.before(sb);
  }
  if (f === SEC.approvate || f === SEC.revisione) { sheetGrid(rows, box); return; }
  if (!rows.length) { box.innerHTML = `<div class="dr-empty">${p ? "Nessun episodio, per ora. Il primo lo apri tu." : "Qui non ha ancora scritto nessuno."}</div>`; main && main.classList.add("alf-folded"); return; }
  const mk = (li, i, n) => {
    const a = $("h3 a", li), ds = $(".desc", li), au = $(".xx a", li), w = $(".zz .when", li), rp = nInt(txt($(".yy .replies em", li)) || txt($(".yy em", li)));
    const t = (li.className.match(/(?:^|\s)t(\d+)/) || [])[1] || "", pin = /importante|pinned/.test(li.className), isNew = /(^|\s)on(\s|$)/.test(li.className);
    return `<a class="dr${isNew ? " is-new" : ""}" href="${esc(a.getAttribute("href"))}" data-t="${t}"><span class="k">${pin ? ico("star", 16) : i + 1}</span>${p ? `<span class="tn"><img loading="lazy" src="${U(SIMG[p.id], 320)}" alt=""><span class="pr"><i style="width:${Math.min(100, 8 + rp * 6)}%"></i></span></span>` : ""}<span><b>${n ? `<em class="epn">${epCode(n)}</em> ` : ""}${esc(txt(a))}</b><span>${ds && txt(ds) ? esc(txt(ds)) + " · " : ""}${rp === 1 ? "1 risposta" : rp + " risposte"}${au ? " · aperta da " + esc(txt(au)) : ""}${isNew ? " · <i>nuovi messaggi</i>" : ""}</span></span><span class="w">${esc(ago(parseWhen(txt(w))) || txt(w))}</span></a>`;
  };
  box.innerHTML = rows.map((li, i) => mk(li, i, 0)).join("");
  main && main.classList.add("alf-folded");
  if (p) episodes().then(eps => { const by = {}; eps.forEach(e => by[e.t] = e.n); box.innerHTML = rows.map((li, i) => mk(li, i, by[(li.className.match(/(?:^|\s)t(\d+)/) || [])[1]])).join(""); });
  if (isStaff()) { const b = el("button", "alf-classic", "Elenco classico (moderazione)"); b.onclick = () => { main.classList.toggle("alf-folded"); H.classList.toggle("alf-classic-on"); }; box.after(b); }
}
function sheetGrid(rows, box) {
  const main = $(".forum");
  if (!rows.length) { box.innerHTML = `<div class="dr-empty">Ancora nessuna scheda qui.</div>`; main && main.classList.add("alf-folded"); return; }
  box.innerHTML = '<div class="cgrid"></div>'; main && main.classList.add("alf-folded");
  chars().then(list => {
    $(".cgrid", box).innerHTML = rows.map(li => { const a = $("h3 a", li), t = (li.className.match(/(?:^|\s)t(\d+)/) || [])[1] || ""; const c = list.find(x => x.t === t) || { nome: txt(a), el: "", tr: 0 };
      const e = elOfC(c); const lost = /scompars/i.test(c.npc || ""); return `<a class="cc${c.tr >= 1 && !lost ? " hw" : ""}${lost ? " lostc" : ""}" href="${esc(a.getAttribute("href"))}" style="--rgb:${e.rgb};--wf:url(#wg-${c.el || "luce"})"><span class="wt">${c.tr >= 1 ? wing(c.tr >= 2 ? "incanto" : "ali") : ""}</span><span class="ph">${imgOf(c, 460, 660) ? `<img loading="lazy" src="${esc(imgOf(c, 460, 660))}" alt="" referrerpolicy="no-referrer">` : ""}</span><span class="el">${sig(c.el || "barriera")}${esc(e.n || "Scheda")}</span>${c.npc ? `<span class="lv npc">${esc(c.npc)}</span>` : c.tr >= 0 && c.el ? `<span class="lv s${c.tr}">${TRN[c.tr]}</span>` : ""}<span class="cap"><h3>${esc(c.nome)}</h3><span class="or">${esc(c.via || "")}${c.anno ? " · " + esc(c.anno) : ""}${c.player ? " · di " + esc(c.player) : ""}</span></span></a>`; }).join("");
  });
}

/* ---------- la discussione ---------- */
function bodyCell(post) {
  const tds = $$("table.color td", post); if (!tds.length) return $(".color", post);
  let best = tds[0]; tds.forEach(t => { if ((t.textContent || "").length > (best.textContent || "").length) best = t; }); return best;
}
function authorCell(post) { return $("tr.center td.left", post) || $("td.left .details", post) || $("td.left", post); }
function topicTitle() { const i = d.title.lastIndexOf(" - "); if (i > 0) return d.title.slice(0, i); const t = $(".topic .mback h1") || $(".topic .mback_center h1"); return t ? txt(t) : d.title; }
function topic() {
  const f = fid(), t = tid(), p = placeOf(f), off = OFF[OFFK[f]];
  const desc = txt($(".topic .mback .mdesc") || $(".topic .mback_center .desc"));
  const img = p ? U(SIMG[p.id], 2000) : off ? U(off[1], 2000) : U("1476362555312-ab9e108a0b7e", 2000);
  const top = el("div", "alf alf-top-t"); top.id = "alf-th";
  top.innerHTML = phead(img, crumbFor(f), esc(topicTitle()), esc(desc), p ? `<span id="alf-epcode">Episodio</span> · ${esc(p.n)}` : SHEETS.indexOf(f) > -1 ? "Scheda personaggio" : "Dietro le quinte");
  const cont = $(".container"); cont.parentNode.insertBefore(top, cont);
  H.classList.add("alf-is-topic"); if (p) H.classList.add("alf-is-game");
  if (p) episodes().then(eps => { const e = eps.find(x => x.t === t); const c = $("#alf-epcode"); if (c) c.textContent = e ? "Episodio " + epCode(e.n) : "Episodio"; });
  posts(f);
}
function posts(f) {
  const game = isGame(f), sheetSec = SHEETS.indexOf(f) > -1, first = /(^|\s)first(\s|$)/.test(d.body.className) || !param("st");
  $$(".topic li.post").forEach((post, i) => {
    if (post.dataset.alf) return; post.dataset.alf = "1";
    const cell = bodyCell(post); if (!cell) return;
    const raw = cell.textContent || "", m = raw.match(PGRE);
    if (m) {
      const w = d.createTreeWalker(cell, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) if (PGRE.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(PGALL, " ");
      post.classList.add("alf-pg");
      charByT(m[1]).then(c => { const side = authorCell(post); if (!side || !c) return; side.insertAdjacentHTML("afterbegin", pgSide(c, post)); post.classList.add("alf-has-pc"); post.style.setProperty("--c", elOfC(c).c); post.style.setProperty("--crgb", elOfC(c).rgb); });
    }
    dice(cell, post);
    if (game) { cell.classList.add("alf-prose"); if (i === 0 && first) { post.classList.add("alf-first"); sceneBar(cell); } }
    if (sheetSec && i === 0 && first) sheet(post, cell);
  });
}
/* Momento e Orologio del primo post diventano la barra della scena */
function sceneBar(cell) {
  let mom = "", clk = null;
  const w = d.createTreeWalker(cell, NodeFilter.SHOW_TEXT), kill = []; let n;
  while ((n = w.nextNode())) { const v = n.nodeValue.trim(); let m;
    if ((m = v.match(/^momento:\s*(.+)$/i))) { mom = m[1]; kill.push(n); }
    else if ((m = v.match(/^orologio:\s*(\d+)\s*\/\s*(\d+)\s*(.*)$/i))) { clk = [+m[1], +m[2], m[3]]; kill.push(n); } }
  if (!mom && !clk) return;
  kill.forEach(k => { let s = k.nextSibling; while (s && s.nodeType === 1 && s.tagName === "BR") { const nx = s.nextSibling; s.remove(); s = nx; if (s && s.nodeType === 1 && s.tagName === "BR") continue; break; } k.remove(); });
  const bar = el("div", "alf alf-scene", (mom ? `<span class="chip ${/coprif|notte/i.test(mom) ? "night" : "day"}">${esc(mom)}</span>` : "") + (clk ? `<span class="sc-clk">${clock(clk[1], clk[0], 34)}<span><small>Orologio della giocata</small><b>${esc(clk[2] || "")}</b> · ${clk[0]} su ${clk[1]}</span></span>` : ""));
  cell.insertBefore(bar, cell.firstChild);
}
function pgSide(c, post) {
  const e = elOfC(c), nick = txt($(".nick a", post) || $(".nick", post));
  return `<div class="alf alf-pc" style="--c:${e.c};--rgb:${e.rgb}"><a class="pc-ph" href="/?t=${c.t}"><img src="${esc(imgOf(c, 500, 640))}" alt="" referrerpolicy="no-referrer"><span class="pc-el">${sig(c.el || "barriera")}${esc(e.n)}</span></a><a class="pc-n" href="/?t=${c.t}">${esc(c.nome)}</a><small class="pc-d">${esc(c.via || "")}${c.anno ? " · " + esc(c.anno) : ""}</small><div class="pc-st"><div><b>${c.stress}</b><small>Stress</small>${track(c.stress, 9)}</div>${c.el !== "spec" ? `<div><b>${c.fiamma}</b><small>Fiamma</small>${track(c.fiamma, 4, "fi")}</div>` : ""}</div><span class="pc-tr">${c.tr < 0 ? "Fonte Rossa" : TRN[c.tr]}</span>${nick ? `<span class="pc-pl">Interpretata da <b>${esc(nick)}</b></span>` : ""}</div>`;
}
/* i tiri: [tira 3d Evocare rischiosa standard] - il risultato dipende dal messaggio, uguale per tutti */
function rng(seed) { let s = seed % 2147483647; if (s <= 0) s += 2147483646; return () => (s = s * 16807 % 2147483647) / 2147483647; }
function outcome(dd, zero) { const v = zero ? Math.min(...dd) : Math.max(...dd), crit = !zero && dd.filter(x => x === 6).length > 1; return { v, crit, k: crit ? "crit" : v === 6 ? "succ" : v >= 4 ? "part" : "fail", t: crit ? "Critico" : v === 6 ? "Successo" : v >= 4 ? "Successo parziale" : "Fallimento" }; }
function diceHTML(dd, zero) { const o = outcome(dd, zero); let mk = false; return dd.map(x => { const top = x === o.v && (o.crit || !mk); if (top) mk = true; return `<span class="die${top ? " top" : ""}">${x}</span>`; }).join(""); }
function dice(cell, post) {
  if (!/\[tira\s/i.test(cell.innerHTML)) return;
  const pid = nInt((post.id || "").replace(/\D/g, "")) || nInt(txt($(".mini_buttons a, .post_date", post))) || 7;
  let k = 0;
  cell.innerHTML = cell.innerHTML.replace(/\[tira\s+(\d)\s*d\s+([A-Za-zÀ-ÿ]+)?\s*(controllata|rischiosa|disperata)?\s*(limitato|standard|normale|grande)?\s*\]/gi, (m, n, az, pos, eff) => {
    const r = rng(pid * 31 + (++k) * 7919), zero = +n === 0, cnt = zero ? 2 : +n, dd = Array.from({ length: cnt }, () => 1 + Math.floor(r() * 6)), o = outcome(dd, zero);
    return `<span class="alf alf-roll"><span class="roll ${o.k}"><span><b>${esc(az || "Tiro")}</b> · ${n}d${zero ? " (il più basso)" : ""}</span><span class="dice">${diceHTML(dd, zero)}</span><span><b>${o.t}</b>${pos ? " · posizione " + esc(pos.toLowerCase()) : ""}${eff ? " · effetto " + esc(eff.toLowerCase()) : ""}</span></span></span>`;
  });
}
/* la scheda del personaggio */
const GROUPS = [["Intuito", ["Studiare", "Scrutare", "Rintracciare", "Distillare"]], ["Prodezza", ["Combattere", "Sgattaiolare", "Manovrare", "Spezzare"]], ["Animo", ["Evocare", "Persuadere", "Comandare", "Sintonizzare"]]];
function sheet(post, cell) {
  const raw = cell.innerHTML.replace(/<br\s*\/?>/gi, "\n").replace(/<\/(p|div)>/gi, "\n");
  const c = parseSheet(unHtml(raw)); if (!c.el && !c.img) return;
  c.nome = c.nome || topicTitle(); const e = elOfC(c), v = VIA(c.el);
  const hold = el("div", "alf-sheet-src"); while (cell.firstChild) hold.appendChild(cell.firstChild); hold.hidden = true;
  const abil = (v.a || []).map(([t, dsc]) => { const own = c.abilita.some(a => fold(t).indexOf(fold(a)) === 0 || fold(a).indexOf(fold(t)) === 0); return `<div class="${own ? "own" : ""}"><b>${esc(t)}${own ? "" : ' <span class="small muted" style="font-family:var(--sans)">da sbloccare</span>'}</b>${esc(dsc)}</div>`; }).join("");
  const box = el("div", "alf alf-sheet");
  box.innerHTML = `<div class="sheet" style="--c:${e.c}"><div class="left"><div class="pt">${c.img ? `<img src="${esc(c.img)}" alt="Prestavolto di ${esc(c.nome)}" referrerpolicy="no-referrer">` : ""}</div><div class="kv"><div><span>Via</span><b style="color:${e.c}">${esc(c.via || v.n)}</b></div><div><span>Anno</span><b>${esc(c.anno || "")}</b></div><div><span>Origine</span><b>${esc(c.origine || "")}</b></div><div><span>Emozione-àncora</span><b>${esc(c.emozione || "")}</b></div><div><span>Suite</span><b>${esc(c.suite || "")}</b></div>${c.pv ? `<div><span>Prestavolto</span><b>${esc(c.pv)}</b></div>` : ""}</div></div><div>
   <div class="sgrid">${GROUPS.map(([g, as]) => `<div><h3>${g}</h3>${as.map(a => `<div class="arow"><span>${a}</span>${dots(c.az[a] || 0)}</div>`).join("")}</div>`).join("")}</div>
   <div class="sgrid" style="margin-top:14px"><div><h3>Stress</h3>${track(c.stress, 9)}<p class="small muted" style="margin:10px 0 0">${c.stress} su 9</p></div><div><h3>Fiamma</h3>${c.el === "spec" ? '<p class="small muted" style="margin:0">Gli Specialisti non hanno Fiamma.</p>' : track(c.fiamma, 4, "fi") + `<p class="small muted" style="margin:10px 0 0">${c.fiamma} su 4 · ${esc(c.emozione || "")}</p>`}</div><div><h3>Traumi</h3><p class="small muted" style="margin:0">${esc(c.traumi || "Nessuno, per ora.")}</p></div></div>
   ${c.tr < 0 ? `<div class="blk"><h3>Trasformazione</h3><p class="small muted" style="margin:0">Gli Specialisti non si trasformano: al posto delle Ali hanno l'equipaggiamento di Fonte Rossa.</p></div>` : `<div class="blk"><h3>Trasformazione</h3><div class="trk" style="--c:${e.c};--c-rgb:${e.rgb}">${TRN.map((n, i) => `<div class="${i <= c.tr ? "done" : ""}${i === c.tr ? " cur" : ""}"><b>${n}</b>${TRD[i]}</div>`).join("")}</div></div>`}
   ${c.pensiero ? `<div class="blk"><h3>Cosa pensa</h3><p class="bio th-s">${esc(c.pensiero)}</p></div>` : ""}
   ${c.storia ? `<div class="blk"><h3>Storia</h3>${c.storia.split(/\n+/).map(x => `<p class="bio">${esc(x)}</p>`).join("")}</div>` : ""}
   ${c.carattere ? `<div class="blk"><h3>Carattere</h3>${c.carattere.split(/\n+/).map(x => `<p class="bio" style="font-size:19px">${esc(x)}</p>`).join("")}</div>` : ""}
   ${abil ? `<div class="blk"><h3>Abilità della Via</h3><div class="abil">${abil}</div></div>` : ""}
   ${c.legami.length ? `<div class="blk"><h3>Legami</h3><div class="legami">${c.legami.map(([n, s, dsc]) => `<div><i class="${s === "+" ? "p" : "m"}">${s === "+" ? "+" : "−"}</i><div><b>${esc(n)}</b>${esc(dsc)}</div></div>`).join("")}</div></div>` : ""}
   ${c.rifugio ? `<div class="blk"><h3>Rifugio</h3><p class="bio" style="font-size:19px">${esc(c.rifugio)}</p></div>` : ""}
  </div></div>`;
  cell.appendChild(box); cell.appendChild(hold); post.classList.add("alf-sheet-post");
}

/* ---------- scrivere: con quale personaggio, e i dadi ---------- */
function composer() {
  const ta = $("textarea[name=Post]"); if (!ta || $("#alf-comp")) return;
  const f = fid() || (($("input[name=f]") || {}).value || "");
  const box = el("div", "alf alf-comp"); box.id = "alf-comp";
  box.innerHTML = `<div class="comp"><div class="comp-who"><span>Scrivi come</span><div class="seg" id="alf-who"><button aria-pressed="true" data-t="">Account</button></div></div><div class="comp-roll"><span>Tira</span><select id="alf-az" aria-label="Azione">${GROUPS.map(([g, as]) => `<optgroup label="${g}">${as.map(a => `<option>${a}</option>`).join("")}</optgroup>`).join("")}</select><select id="alf-n" aria-label="Dadi">${[0, 1, 2, 3, 4, 5].map(n => `<option value="${n}"${n === 2 ? " selected" : ""}>${n}d</option>`).join("")}</select><select id="alf-pos" aria-label="Posizione"><option>controllata</option><option selected>rischiosa</option><option>disperata</option></select><select id="alf-eff" aria-label="Effetto"><option>limitato</option><option selected>standard</option><option>grande</option></select><button type="button" class="btn ghost" id="alf-ins">Inserisci il tiro</button></div><p class="small muted" style="margin:0">Il tiro si vede nel post, uguale per tutti: dipende dal messaggio e non cambia se lo modifichi.</p></div>`;
  ta.parentNode.insertBefore(box, ta);
  const me = myId(); let pick = null;
  chars().then(l => { const mine = l.filter(c => c.mid === me && c.st === "ok"); if (!mine.length) return;
    const seg = $("#alf-who"); seg.innerHTML += mine.map(c => `<button aria-pressed="false" data-t="${c.t}">${esc(firstName(c.nome))}</button>`).join("");
    const cur = (ta.value.match(PGRE) || [])[1] || ls("pg-" + f) || (isGame(f) && mine.length === 1 ? mine[0].t : "");
    const set = t => { $$("button", seg).forEach(b => b.setAttribute("aria-pressed", b.dataset.t === String(t || ""))); pick = mine.find(c => c.t === t) || null; ta.value = ta.value.replace(PGALL, "\n").replace(/^\n+/, ""); if (t) ta.value = `[pg:${t}]\n` + ta.value; ls("pg-" + f, t || null); };
    if (cur && mine.find(c => c.t === String(cur))) set(String(cur));
    seg.onclick = e => { const b = e.target.closest("button"); if (b) set(b.dataset.t); };
    $("#alf-az").onchange = () => { if (pick) $("#alf-n").value = String(pick.az[$("#alf-az").value] || 0); };
  });
  $("#alf-ins").onclick = () => { const s = `[tira ${$("#alf-n").value}d ${$("#alf-az").value} ${$("#alf-pos").value} ${$("#alf-eff").value}]`; const a = ta.selectionStart || ta.value.length; ta.value = ta.value.slice(0, a) + "\n" + s + "\n" + ta.value.slice(a); ta.focus(); };
}

/* ---------- le pagine: Biblioteca e Grimorio ---------- */
function pages() {
  const box = $("#alf-page"); if (!box) return false;
  const k = box.getAttribute("data-page") || param("pag");
  if (CUSTOM[k]) return customPage();
  const w = el("div", "alf alf-pagex"); w.innerHTML = (k === "grimorio" ? GRIM_HTML : BIB_HTML).replace(/href="#home"/g, 'href="/"').replace(/href="#cronaca"/g, 'href="/#cronaca"');
  const cont = $(".container"); cont.parentNode.insertBefore(w, cont); H.classList.add("alf-is-page");
  $$(".view", w).forEach(v => v.classList.add("on"));
  if (k === "grimorio") { renderGrim(); initRoller(); renderTr(); } else renderBook();
  $$("[data-icons]", w).forEach(x => x.innerHTML = x.dataset.icons.split(",").map(i => `<span>${icon(i)}</span>`).join(""));
  return true;
}
function renderBook() {
  $("#elgrid").innerHTML = ["fuoco", "acqua", "terra", "aria", "mente", "luce"].map(k => `<div class="elc" style="--c:${EL[k].c}"><b>${sig(k)}${esc(EL[k].n)}</b><span>${esc(EL[k].d)}</span></div>`).join("");
  $("#tl").innerHTML = TL.map(([a, b, n]) => `<div${n ? ' class="now"' : ""}><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join("");
  const ch = $$(".chap"); $("#toc").innerHTML = ch.map(c => `<button data-ch="${c.id}">${esc($("h2", c).textContent)}</button>`).join("");
  $("#toc").addEventListener("click", e => { const b = e.target.closest("button"); if (b) d.getElementById(b.dataset.ch).scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); });
  const o = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) $$("#toc button").forEach(b => b.classList.toggle("on", b.dataset.ch === x.target.id)); }), { rootMargin: "-30% 0px -60% 0px" }); ch.forEach(c => o.observe(c));
}
function renderGrim() {
  $("#vie").innerHTML = VIE.map(v => `<div class="via" style="--c:${EL[v.id].c}"><div class="mbv">${pack(v.id).slice(0, 3).map(x => `<span>${icon(x)}</span>`).join("")}</div><h3>${sig(v.id)}${esc(v.n)}</h3><p class="p">${esc(v.p)}</p><ul>${v.a.map(([t, dsc]) => `<li><b>${esc(t)}</b>${esc(dsc)}</li>`).join("")}</ul>${v.x ? `<p class="x">${esc(v.x)}</p>` : ""}</div>`).join("");
  $("#suitetypes").innerHTML = STYPES.map(([n, dsc]) => `<div><h3>${esc(n)}</h3><p>${esc(dsc)}</p></div>`).join("");
  $("#r-dots").innerHTML = [0, 1, 2, 3, 4].map(n => `<button data-n="${n}" aria-pressed="${n === 2}">${n}</button>`).join("");
}
let rDots = 2, rPos = 1, rEff = 1, rLine = ""; const rBon = new Set();
function initRoller() {
  const segPick = (id, cb) => $(id).addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; $$("button", $(id)).forEach(x => x.setAttribute("aria-pressed", x === b)); cb(b, [...$(id).children].indexOf(b)); });
  segPick("#r-dots", b => rDots = +b.dataset.n); segPick("#r-pos", (b, i) => rPos = i); segPick("#r-eff", (b, i) => rEff = i);
  $("#r-bon").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; const on = b.getAttribute("aria-pressed") !== "true"; b.setAttribute("aria-pressed", on); on ? rBon.add(b.dataset.b) : rBon.delete(b.dataset.b); });
  $("#r-go").onclick = () => { let n = rDots + rBon.size; const zero = n === 0; if (zero) n = 2; const dd = Array.from({ length: n }, () => 1 + Math.floor(Math.random() * 6)), o = outcome(dd, zero);
    $("#r-dice").innerHTML = diceHTML(dd, zero).replace(/class="die/g, 'class="die spin');
    const dsc = o.k === "crit" ? DESC.crit : o.k === "succ" ? DESC.succ : DESC[o.k][rPos] + " Chi risponde dopo di te sceglie la conseguenza.";
    $("#r-res").innerHTML = `<b>${o.t}</b><p>${dsc}</p>`;
    rLine = `[tira ${rDots + rBon.size}d Azione ${POSN[rPos]} ${["limitato", "standard", "grande"][rEff]}]`; $("#r-line").textContent = "Nel post scrivi: " + rLine + " · il forum tira per te, uguale per tutti."; };
  $("#r-copy").onclick = () => { if (!rLine) { toast("Prima tira i dadi"); return; } try { navigator.clipboard.writeText(rLine).then(() => toast("Codice copiato", "Incollalo nel tuo post")); } catch (e) { toast("Copia non riuscita", "Seleziona il testo a mano"); } };
}
function renderTr() {
  $("#trlv").innerHTML = [
    ["Stadio I", "Scintilla", '<span class="spark"></span>', "Tutte le fate partono da qui. La magia esce dalle mani e risponde all'emozione-àncora: più la senti, più brucia.", ["<b>Niente volo.</b> Si combatte a terra, come chiunque.", "<b>Sovraccarico</b> quando la Fiamma è piena: la magia esplode, e non sempre dove vuoi.", "Si passa alle Ali con il <b>Rito delle Ali</b>."], "Il rischio: è lo stadio in cui la magia ti scappa di mano."],
    ["Stadio II", "Ali", wing("ali"), "Il Rito delle Ali: una fata può chiederlo quando, nella stessa giocata, sopravvive a un Sovraccarico e mette alla prova un Legame fino in fondo.", ["Il Rito è una giocata con lo staff: la fata affronta la sua emozione-àncora davanti al Coro, o a quel che ne resta.", "<b>Volo breve</b> e +1 effetto quando Evochi con l'emozione accesa.", "<b>Una nuova abilità</b> della tua Via."], "Il prezzo: la Fiamma perde una casella. Più potere, meno controllo."],
    ["Stadio III", "Incanto", wing("incanto"), "Nessuna fata di Alfea lo ha raggiunto dai tempi del Coro. Arriva quando una fata con le Ali mette la propria magia al servizio di qualcuno che non può salvarsi da solo, e accetta un Trauma per farlo.", ["<b>Volo libero</b>, e la magia raggiunge chi è lontano.", "Una volta per giocata trasformi un <b>Successo parziale</b> in Successo pieno.", "Nella Stagione III è un <b>obiettivo di trama</b>: il primo Incanto cambia la storia."], "Il prezzo: un Trauma permanente, scelto con lo staff."]
  ].map(([st, n, art, p, l, pr]) => `<div class="tl3"><div class="art">${art}</div><span class="st">${st}</span><h3>${n}</h3><p>${p}</p><ul>${l.map(x => `<li>${x}</li>`).join("")}</ul><div class="price">${pr}</div></div>`).join("");
}

/* ================= LE PAGINE DI FORUMFREE, RIVESTITE ================= */
const ACT = () => String(param("act") || "").toLowerCase();
const HOMEURL = "https://alfeaprovegdr.forumfree.it";
const OFFSITE = location.host !== "alfeaprovegdr.forumfree.it" && /forumfree\.it$/.test(location.host);
function mountHead(html, cls) {
  const w = el("div", "alf " + (cls || "")); w.innerHTML = html;
  const cont = $(".container"); cont.parentNode.insertBefore(w, cont);
  H.classList.add("alf-has-head"); return w;
}
const crumbs = list => [`<a href="/">Home</a>`].concat(list.map(([n, h]) => h ? `<a href="${esc(h)}">${esc(n)}</a>` : `<span class="cur">${esc(n)}</span>`)).join("<span>/</span>");
const miniHead = (img, crumb, title, lede, extra) => `<div class="phead mini"><div class="ph"><img src="${esc(img)}" alt="" referrerpolicy="no-referrer"></div><div class="shade"></div><div class="wrap"><div class="crumb">${crumb}</div><h1>${title}</h1>${lede ? `<p class="lede">${lede}</p>` : ""}${extra || ""}</div></div>`;
/* la carta di un personaggio, uguale ovunque */
function ccard(c, extraCls) {
  const e = elOfC(c), lost = /scompars/i.test(c.npc || ""), im = imgOf(c, 460, 660);
  const href = c.t ? "/?t=" + c.t : "/?pag=cast";
  return `<a class="cc${c.tr >= 1 && !lost ? " hw" : ""}${lost ? " lostc" : ""}${extraCls ? " " + extraCls : ""}" href="${href}" style="--rgb:${e.rgb};--wf:url(#wg-${c.el || "luce"})" data-el="${esc(c.el || "")}"><span class="wt">${c.tr >= 1 && !lost ? wing(c.tr >= 2 ? "incanto" : "ali") : ""}</span><span class="ph">${im ? `<img loading="lazy" src="${esc(im)}" alt="" referrerpolicy="no-referrer">` : ""}</span><span class="el">${sig(c.el || "barriera")}${esc(e.n || "Scheda")}</span>${c.npc ? `<span class="lv npc">${esc(c.npc)}</span>` : c.tr >= 0 && c.el ? `<span class="lv s${c.tr}">${TRN[c.tr]}</span>` : ""}<span class="cap"><h3>${esc(c.nome)}</h3><span class="or">${esc(c.via || "")}${c.anno ? " · " + esc(c.anno) : ""}${c.player ? " · di " + esc(c.player) : ""}</span></span></a>`;
}
/* una riga-episodio, per gli elenchi */
function epRow(e, i, extra) {
  const s = SEZ.find(x => x.id === e.place) || {}, off = !s.id && e.f ? OFF[OFFK[e.f]] : null, im = s.id ? U(SIMG[s.id], 320) : off ? U(off[1], 320) : "";
  return `<a class="dr" href="/?t=${e.t}"><span class="k">${i + 1}</span><span class="tn">${im ? `<img loading="lazy" src="${im}" alt="">` : ""}<span class="pr"><i style="width:${Math.min(100, 8 + (e.replies || 0) * 6)}%"></i></span></span><span><b>${e.n ? `<em class="epn">${epCode(e.n)}</em> ` : ""}${esc(e.title)}</b><span>${s.n ? esc(s.n) + " · " : ""}${e.desc ? esc(e.desc) + " · " : ""}${e.replies === 1 ? "1 risposta" : (e.replies || 0) + " risposte"}${extra ? " · " + extra : ""}</span></span><span class="w">${e.last ? esc(ago(e.last)) : ""}</span></a>`;
}

/* ---------- il profilo: un fascicolo ---------- */
function profilePage() {
  const P = $(".profile"); if (!P) return false;
  const nick = txt($(".nick", P)), avi = $(".avatar img", P), av = avi ? avi.getAttribute("src") : "";
  const status = txt($(".u_status dd", P)), online = /online/i.test(status), mid = param("MID") || "";
  const dd = cls => { const x = $("dl." + cls + " dd", P); return x ? txt(x) : ""; };
  const group = dd("profile-group") || "Studente", posts = (dd("profile-posts").match(/[\d.]+/) || ["0"])[0], joined = dd("profile-joined"), last = dd("profile-lastaction");
  const mine = mid && mid === myId();
  const mp = $$("a", P).find(a => /act=Msg&(amp;)?CODE=04/i.test(a.getAttribute("href") || "") || /MID=/.test(a.getAttribute("href") || "") && /Msg/.test(a.getAttribute("href") || ""));
  const tabs = $$("ul.tabs li", P).map(li => txt(li));
  const head = mountHead(`<section class="pf-hero">
    <div class="pf-bg"><img id="pf-bgimg" src="${U(SIMG.dormitori, 2000)}" alt=""></div><div class="shade"></div>
    <div class="wrap">
      <div class="crumb">${crumbs([["Il registro", "/?act=Members"], [nick]])}</div>
      <div class="pf-id">
        <div class="pf-av${online ? " on" : ""}">${av ? `<img src="${esc(av)}" alt="" referrerpolicy="no-referrer">` : sig("barriera")}</div>
        <div class="pf-main"><span class="zt">Fascicolo di Alfea · n. ${esc(mid)}</span><h1>${esc(nick)}</h1>
          <div class="meta2"><span class="hot">${esc(group)}</span><span class="pf-dot${online ? " on" : ""}">${online ? "Al castello adesso" : "Fuori dal castello"}</span>${joined ? `<span>Iscritto il ${esc(joined)}</span>` : ""}</div>
          <div class="bact">${mine ? `<a class="pbtn play" href="/?act=UserCP&CODE=01">${ico("user", 20)}Modifica profilo</a>` : mp ? `<a class="pbtn play" href="${esc(mp.getAttribute("href"))}">${ico("mail", 20)}Scrivigli</a>` : ""}<a class="pbtn inf" href="/?act=Search&CODE=02&MID=${esc(mid)}">${ico("chat", 20)}Le sue discussioni</a></div>
        </div>
      </div>
      <div class="pf-stats"><div><b>${esc(posts)}</b><span>Messaggi</span></div><div><b id="pf-nc">·</b><span>Personaggi</span></div><div><b id="pf-ne">·</b><span>Episodi aperti</span></div><div><b class="sm">${esc(last ? last.replace(/,.*$/, "") : "—")}</b><span>Ultimo passaggio</span></div></div>
    </div></section>
    <div class="wrap pf-body">
      <section class="psec"><div class="psec-h"><h2>I suoi personaggi</h2><a class="more" href="/?pag=cast">Tutto il cast</a></div><div class="cgrid" id="pf-chars"><div class="dr-empty">Sto leggendo le schede…</div></div></section>
      <section class="psec"><div class="psec-h"><h2>Gli episodi che ha aperto</h2></div><div id="pf-eps"><div class="dr-empty">Sto sfogliando le giocate…</div></div></section>
      <section class="psec pf-grid"><div class="pbox"><h3>Il fascicolo</h3><dl class="pf-dl" id="pf-dl"></dl></div><div class="pbox"><h3>Firma</h3><div class="pf-sig" id="pf-sig"></div></div></section>
    </div>`, "alf-prof");
  const dl = $("#pf-dl", head);
  $$(".main_list > li", P).forEach((li, i) => {
    if (/tracker|firma/i.test(tabs[i] || "")) return;
    $$("dl", li).forEach(x => { const k = txt($("dt", x)), v = $("dd", x); if (!k || !v || !txt(v) && !$("img,a", v) || /^stato$/i.test(k)) return; const dt = el("dt", "", esc(k)), dv = el("dd"); [...v.childNodes].forEach(n => dv.appendChild(n.cloneNode(true))); dl.appendChild(dt); dl.appendChild(dv); });
  });
  const sigi = tabs.findIndex(t => /firma/i.test(t)), sigLi = sigi > -1 ? $$(".main_list > li", P)[sigi] : null, sigBox = $("#pf-sig", head);
  if (sigLi && txt(sigLi).replace(/firma/i, "").trim()) [...(($("dd", sigLi) || sigLi).childNodes)].forEach(n => sigBox.appendChild(n.cloneNode(true))); else sigBox.innerHTML = '<p class="muted small" style="margin:0">Nessuna firma, per ora.</p>';
  (P.closest("[class*=box_]") || P).classList.add("alf-orig");
  chars().catch(() => []).then(list => {
    const mineC = list.filter(c => fold(c.player) === fold(nick));
    $("#pf-nc").textContent = mineC.length;
    $("#pf-chars").innerHTML = mineC.length ? mineC.map(c => ccard(c)).join("") : `<div class="dr-empty">Nessun personaggio approvato.${mine ? ' <a href="/?pag=crea">Creane uno</a>.' : ""}</div>`;
    const c0 = mineC.find(c => c.img); if (c0) { const b = $("#pf-bgimg"); b.src = imgOf(c0, 1600); b.classList.add("pc"); head.style.setProperty("--rgb", elOfC(c0).rgb); }
  });
  episodes().catch(() => []).then(eps => {
    const my = eps.filter(e => fold(e.startBy) === fold(nick)).reverse();
    $("#pf-ne").textContent = my.length;
    $("#pf-eps").innerHTML = my.length ? my.slice(0, 8).map((e, i) => epRow(e, i)).join("") : '<div class="dr-empty">Ancora nessun episodio aperto.</div>';
  });
  return true;
}

/* ---------- il registro degli utenti ---------- */
function membersPage() {
  const rows = $$(".members ol.big_list > li"); if (!$(".members")) return false;
  const head = mountHead(miniHead(U(SIMG.castello, 2000), crumbs([["Il registro"]]), "Il registro di <em>Alfea</em>", "Chi ha varcato la Barriera, e con quanti volti.",
    `<div class="reg-tools"><label class="reg-q">${ico("search", 18)}<input id="reg-q" type="search" placeholder="Cerca un nome…" autocomplete="off"></label><div class="seg" id="reg-g"><button aria-pressed="true" data-g="">Tutti</button><button data-g="amministratore">Staff</button><button data-g="pg">Con personaggio</button></div></div>`) + `<div class="wrap"><div class="reg-grid" id="reg-grid"></div><div class="reg-form" id="reg-form"></div></div>`, "alf-reg");
  const data = rows.map(li => { const a = $(".bb h3 a", li) || $(".nick a", li), img = $(".aa img", li); return { nick: txt(a), href: a ? a.getAttribute("href") : "#", av: img ? img.getAttribute("src") : "", group: txt($(".bb div b", li) || $(".bb div", li)), posts: txt($(".xx", li)), joined: txt($(".yy .when", li) || $(".yy", li)), staff: /amministratore|moderatore/i.test(li.className), mini: $$(".zz a, .mini_buttons a", li).map(x => x.getAttribute("href")).filter(Boolean) }; });
  const grid = $("#reg-grid", head);
  const draw = cs => {
    const q = fold(($("#reg-q").value || "").trim()), g = ($("#reg-g [aria-pressed=true]") || {}).dataset ? $("#reg-g [aria-pressed=true]").dataset.g : "";
    const list = data.filter(u => (!q || fold(u.nick).indexOf(q) > -1) && (!g || (g === "pg" ? cs.some(c => fold(c.player) === fold(u.nick)) : u.staff)));
    grid.innerHTML = list.length ? list.map(u => { const mine = cs.filter(c => fold(c.player) === fold(u.nick)), c0 = mine[0], rgb = c0 ? elOfC(c0).rgb : "200,210,255";
      return `<a class="ucard" href="${esc(u.href)}" style="--rgb:${rgb}"><span class="u-bg">${c0 ? `<img loading="lazy" src="${esc(imgOf(c0, 600, 400))}" alt="" referrerpolicy="no-referrer">` : ""}</span><span class="u-av">${u.av ? `<img src="${esc(u.av)}" alt="" referrerpolicy="no-referrer">` : sig("barriera")}</span><b>${esc(u.nick)}</b><span class="u-g">${esc(u.group || "Studente")}</span><span class="u-meta"><span><i>${esc(u.posts)}</i>messaggi</span><span><i>${esc(u.joined)}</i>iscrizione</span></span>${mine.length ? `<span class="u-pg">${mine.slice(0, 6).map(c => `<img loading="lazy" title="${esc(c.nome)}" src="${esc(imgOf(c, 120, 120))}" alt="${esc(c.nome)}" referrerpolicy="no-referrer">`).join("")}${mine.length > 6 ? `<em>+${mine.length - 6}</em>` : ""}</span>` : `<span class="u-pg none">Nessun personaggio</span>`}</a>`; }).join("") : '<div class="dr-empty">Nessuno con questo nome.</div>';
  };
  let CS = [];
  $("#reg-q", head).addEventListener("input", () => draw(CS));
  $("#reg-g", head).addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; $$("#reg-g button").forEach(x => x.setAttribute("aria-pressed", x === b)); draw(CS); });
  const form = $(".members .title.bottom form"); if (form) $("#reg-form", head).appendChild(form);
  draw([]); chars().catch(() => []).then(cs => { CS = cs; draw(cs); });
  $(".members").classList.add("alf-orig");
  return true;
}

/* ---------- chi c'è al castello ---------- */
function onlinePage() {
  if (!$(".online")) return false;
  const rows = $$(".online ol.big_list > li");
  const head = mountHead(miniHead(U(SIMG.lago, 2000), crumbs([["Al castello adesso"]]), "Al castello <em>adesso</em>", "Chi è sveglio dopo il coprifuoco, e dove si trova.") + `<div class="wrap"><div class="onl-grid" id="onl"></div><div class="reg-form" id="onl-form"></div></div>`, "alf-onl");
  const where = h4 => {
    if (!h4) return ["", ""]; const a = $$("a", h4).map(x => x.getAttribute("href") || "").join(" ");
    const f = (a.match(/[?&]f=(\d+)/) || [])[1], t = (a.match(/[?&]t=(\d+)/) || [])[1], p = f ? placeOf(f) : null;
    return [p ? p.n : "", t ? "/?t=" + t : f ? "/?f=" + f : ""];
  };
  $("#onl", head).innerHTML = rows.map(li => {
    const guest = /visitatore|anonim/i.test(li.className), a = $(".bb h3 a", li), img = $(".aa img", li), what = $(".yy .what", li), [pl, go] = where(what);
    const nick = guest ? "Un'ombra oltre la Barriera" : txt(a) || txt($(".bb h3", li)).replace(/\s*\*$/, "");
    return `<div class="onl${guest ? " ghost" : ""}"><span class="u-av">${!guest && img ? `<img src="${esc(img.getAttribute("src"))}" alt="" referrerpolicy="no-referrer">` : sig("barriera")}</span><div><b>${a && !guest ? `<a href="${esc(a.getAttribute("href"))}">${esc(nick)}</a>` : esc(nick)}</b><span class="onl-w">${esc(txt(what) || "Vaga per i corridoi")}</span>${pl ? `<a class="chip on" href="${esc(go)}">${ico("pin", 14)}${esc(pl)}</a>` : ""}</div><span class="w">${esc(txt($(".yy .when", li)).replace(/^.*,\s*/, ""))}</span></div>`;
  }).join("") || '<div class="dr-empty">Il castello dorme.</div>';
  const form = $(".online .title.bottom form"); if (form) $("#onl-form", head).appendChild(form);
  $(".online").classList.add("alf-orig");
  return true;
}

/* ---------- elenchi di discussioni (attive, di un utente) ---------- */
function topicListPage() {
  const rows = $$(".forum ol.big_list > li").filter(li => $(".bb a, h3 a", li)); if (!$(".forum ol.big_list")) return false;
  const mid = param("MID"), pop = param("pop"), title = mid ? "Le discussioni di un giocatore" : pop ? "Le più seguite" : "Discussioni <em>attive</em>";
  const head = mountHead(miniHead(U(SIMG.bosco, 2000), crumbs([[mid ? "Discussioni di un giocatore" : "Discussioni attive"]]), title, mid ? "Tutto quello che ha aperto, dal più recente." : "Dove si sta scrivendo in questo momento.",
    `<div class="bact" style="margin-top:20px"><a class="pbtn inf" href="/?act=Search&CODE=getactive">Attive</a><a class="pbtn inf" href="/?act=Search&CODE=getactive&pop=1">Popolari</a><a class="pbtn inf" href="/?pag=episodi">Tutti gli episodi</a></div>`) + `<div class="wrap alf-offlist"><div id="alf-rows"></div></div>`, "alf-tl");
  const list = rows.map(li => { const a = $("h3 a", li) || $(".bb a", li), inA = $$(".bb a", li).find(x => /[?&]f=\d+/.test(x.getAttribute("href") || "")), f = inA ? (inA.getAttribute("href").match(/[?&]f=(\d+)/) || [])[1] : "";
    const r = rowInfo(li, f); r.place = f ? KEY_BY_F[f] : ""; r.where = inA ? txt(inA) : ""; return r; });
  episodes().catch(() => []).then(eps => {
    const by = {}; eps.forEach(e => by[e.t] = e.n);
    $("#alf-rows", head).innerHTML = list.length ? list.map((e, i) => { e.n = by[e.t]; return epRow(e, i, e.place ? "" : esc(e.where)); }).join("") : '<div class="dr-empty">Niente di nuovo, per ora.</div>';
  });
  $(".forum").classList.add("alf-orig");
  return true;
}

/* ---------- messenger e pannello (anche su msg.forumfree.it) ---------- */
function cpPage() {
  const cp = $(".cp"); if (!cp) return false;
  const isMsg = bodyId() === "msg", title = isMsg ? "La tua <em>posta</em>" : "Il tuo <em>armadietto</em>";
  const tabs = $$(".cp > ul.tabs a").map(a => [txt(a), a.getAttribute("href"), a.closest("li").classList.contains("current")]);
  mountHead(miniHead(U(isMsg ? SIMG.torrenuvola : SIMG.dormitori, 2000), crumbs([[isMsg ? "Messaggi" : "Pannello"]]), title, isMsg ? "Biglietti passati sotto la porta, lettere che nessuno deve leggere." : "Profilo, avatar, firma e impostazioni: tutto quello che porti con te.",
    `<nav class="cp-tabs">${tabs.map(([n, h, on]) => `<a href="${esc(h)}"${on ? ' class="on"' : ""}>${esc(n)}</a>`).join("")}</nav>`), "alf-cp");
  H.classList.add("alf-is-cp");
  return true;
}

/* ---------- la ricerca: dentro Alfea, non su Google ---------- */
let SRC_IDX = null;
function searchIndex() {
  if (SRC_IDX) return SRC_IDX;
  const docs = [];
  const parse = (html, page, label) => { const box = el("div"); box.innerHTML = html; $$("h2, h3", box).forEach(h => { let t = "", n = h.nextElementSibling; while (n && !/^H[23]$/.test(n.tagName) && t.length < 1400) { t += " " + txt(n); n = n.nextElementSibling; } const sec = h.closest("[id]"); docs.push({ k: "lib", t: txt(h), s: label, x: t.trim(), h: "/?pag=" + page + (sec && sec.id ? "#" + sec.id : "") }); }); };
  parse(BIB_HTML, "biblioteca", "Biblioteca"); parse(GRIM_HTML, "grimorio", "Grimorio");
  SEZ.forEach(s => docs.push({ k: "luogo", t: s.n, s: "Luogo · " + s.g, x: s.s + " " + s.d + " " + (s.sub || []).join(" "), h: SEC[s.id] ? "/?f=" + SEC[s.id] : "/?pag=mappa", img: U(SIMG[s.id], 240) }));
  VIE.forEach(v => docs.push({ k: "lib", t: v.n, s: "Via · Grimorio", x: v.p + " " + v.a.map(a => a.join(" ")).join(" "), h: "/?pag=grimorio" }));
  FAC.forEach(f => docs.push({ k: "lib", t: f.n, s: "Fazione", x: (f.l || "") + " " + (f.c || ""), h: "/#fazioni" }));
  SRC_IDX = Promise.all([episodes().catch(() => []), castList()]).then(([eps, cs]) => {
    eps.forEach(e => docs.push({ k: "ep", t: e.title, s: "Episodio " + epCode(e.n) + ((SEZ.find(x => x.id === e.place) || {}).n ? " · " + SEZ.find(x => x.id === e.place).n : ""), x: e.desc + " " + e.startBy, h: "/?t=" + e.t, img: SIMG[e.place] ? U(SIMG[e.place], 240) : "", e }));
    cs.forEach(c => docs.push({ k: "pg", t: c.nome, s: "Personaggio · " + (c.via || ""), x: [c.origine, c.via, c.anno, c.suite, c.storia, c.pensiero, c.voce, c.player].join(" "), h: c.t ? "/?t=" + c.t : "/?pag=cast", img: imgOf(c, 160, 200) }));
    return docs;
  });
  return SRC_IDX;
}
function snippet(x, q) { const f = fold(x), i = f.indexOf(q); if (i < 0) return esc(x.slice(0, 150)) + (x.length > 150 ? "…" : ""); const a = Math.max(0, i - 60); return (a ? "…" : "") + esc(x.slice(a, i)) + "<mark>" + esc(x.slice(i, i + q.length)) + "</mark>" + esc(x.slice(i + q.length, i + q.length + 110)) + "…"; }
function searchPage() {
  if (!$(".search form") || $(".forum ol.big_list")) return false;
  const QS = new URLSearchParams(location.search), q0 = QS.get("alfq") || QS.get("q") || "";
  const KINDS = [["", "Tutto"], ["ep", "Episodi"], ["pg", "Personaggi"], ["luogo", "Luoghi"], ["lib", "Biblioteca e regole"], ["post", "Nei messaggi"]];
  const head = mountHead(`<section class="srch">
    <div class="srch-bg"><img src="${U(SIMG.biblioteca, 2000)}" alt=""></div><div class="shade"></div>
    <div class="wrap"><div class="crumb">${crumbs([["Cerca"]])}</div><h1>Cerca ad <em>Alfea</em></h1>
      <label class="srch-q">${ico("search", 24)}<input id="sq" type="search" value="${esc(q0)}" placeholder="Un nome, un luogo, una parola detta al lago…" autocomplete="off"></label>
      <div class="seg" id="sk">${KINDS.map(([k, n], i) => `<button data-k="${k}" aria-pressed="${i === 0}">${n}</button>`).join("")}</div>
      <p class="small muted" id="sn" style="margin:14px 0 0">Episodi, schede, luoghi, la Biblioteca e il Grimorio. Con «Nei messaggi» leggo anche il testo delle giocate.</p>
    </div></section><div class="wrap"><div id="sr" class="sr"></div></div>`, "alf-srch");
  $(".search").classList.add("alf-orig");
  const inp = $("#sq", head); let kind = "", POSTS = null, tmr = 0;
  const loadPosts = () => POSTS || (POSTS = episodes().catch(() => []).then(eps => pool(eps, 4, e => msgs(e.t).then(ms => ms.map(m => ({ k: "post", t: e.title, s: (m.name || "") + " · " + epCode(e.n), x: unHtml(m.content || "").replace(PGALL, " "), h: "/?t=" + e.t + "#entry" + m.id }))).catch(() => [])).then(r => [].concat(...r))));
  const run = () => {
    const raw = inp.value.trim(), q = fold(raw), out = $("#sr", head);
    history.replaceState(null, "", "/?act=Search&alfq=" + encodeURIComponent(raw));
    if (q.length < 2) { out.innerHTML = `<div class="sr-hint">${["Il Lago", "Rhea", "Barriera", "Orologio", "Bruciati", "Fonte Rossa"].map(x => `<button data-try="${x}">${x}</button>`).join("")}</div>`; return; }
    out.innerHTML = '<div class="dr-empty">Cerco…</div>';
    const want = kind === "post" ? loadPosts() : searchIndex();
    want.then(docs => {
      if (inp.value.trim() !== raw) return;
      const hits = docs.filter(x => (!kind || x.k === kind) && fold(x.t + " " + x.x).indexOf(q) > -1).sort((a, b) => (fold(b.t).indexOf(q) > -1) - (fold(a.t).indexOf(q) > -1));
      const groups = {}; hits.forEach(h => (groups[h.k] = groups[h.k] || []).push(h));
      const name = { ep: "Episodi", pg: "Personaggi", luogo: "Luoghi", lib: "Biblioteca e regole", post: "Nei messaggi" };
      out.innerHTML = hits.length ? Object.keys(groups).map(k => `<section class="sr-g"><h3>${name[k]} <small>${groups[k].length}</small></h3>${groups[k].slice(0, 24).map(h => `<a class="sr-i" href="${esc(h.h)}">${h.img ? `<span class="sr-im"><img loading="lazy" src="${esc(h.img)}" alt="" referrerpolicy="no-referrer"></span>` : `<span class="sr-im ic">${ico(k === "lib" ? "book" : "chat", 20)}</span>`}<span><b>${esc(h.t)}</b><em>${esc(h.s)}</em><span class="sr-x">${snippet(h.x || "", q)}</span></span></a>`).join("")}</section>`).join("")
        : `<div class="dr-empty">Nessun risultato per «${esc(raw)}».${kind !== "post" ? ' <button class="linkb" data-k2="post">Cerca anche nei messaggi</button>' : ""}</div>`;
    });
  };
  inp.addEventListener("input", () => { clearTimeout(tmr); tmr = setTimeout(run, 180); });
  head.addEventListener("click", e => {
    const b = e.target.closest("#sk button"), t = e.target.closest("[data-try]"), k2 = e.target.closest("[data-k2]");
    if (b) { kind = b.dataset.k; $$("#sk button").forEach(x => x.setAttribute("aria-pressed", x === b)); run(); }
    if (t) { inp.value = t.dataset.try; run(); }
    if (k2) { kind = "post"; $$("#sk button").forEach(x => x.setAttribute("aria-pressed", x.dataset.k === "post")); run(); }
  });
  run(); setTimeout(() => inp.focus({ preventScroll: true }), 60);
  return true;
}

/* ---------- la pagina di errore (quando la skin c'è) ---------- */
function errorPage() {
  if (!d.body.classList.contains("error") && !$(".msg .alert, .container > .msg")) return false;
  const msgBox = $(".container .msg") || $(".container .skin_tbl"); if (!msgBox) return false;
  const t = txt($(".alert", msgBox) || $(".list .Item", msgBox) || msgBox).slice(0, 400);
  mountHead(`<section class="err"><div class="err-bg"><img src="${U(SIMG.barriera, 2000)}" alt=""></div><div class="shade"></div><div class="wrap"><span class="zt">La Barriera dice di no</span><h1>Qui non si passa</h1><p class="lede">${esc(t || "Questa pagina non esiste, o non è per te.")}</p><div class="bact"><a class="pbtn play" href="/">${PLAYI}Torna ad Alfea</a><a class="pbtn inf" href="javascript:history.back()">Indietro</a></div></div></section>`, "alf-err");
  msgBox.classList.add("alf-orig"); H.classList.add("alf-is-err");
  return true;
}

/* ---------- la pagina per scrivere ---------- */
function postHead() {
  if (ACT() !== "post" || !$("textarea[name=Post]")) return false;
  const f = fid() || (($("input[name=f]") || {}).value || ""), p = placeOf(f), code = String(param("CODE") || ""), reply = code === "02" || code === "03", edit = code === "08" || code === "09";
  const tt = txt($(".container h2, .container .mback h1, .container .sunbar h2")).replace(/^.*?:\s*/, "");
  const off = OFF[OFFK[f]];
  const img = p ? U(SIMG[p.id], 2000) : off ? U(off[1], 2000) : U(SIMG.castello, 2000);
  const what = edit ? "Modifica" : reply ? "Rispondi" : p ? "Nuovo episodio" : f === SEC.revisione || f === SEC.schede ? "Nuova scheda" : "Nuova discussione";
  mountHead(miniHead(img, crumbs([[p ? p.n : SECNAME(f), "/?f=" + f]].concat(reply && param("t") ? [["Episodio", "/?t=" + param("t")]] : [])), `${what}${p ? ` <em>${esc(p.n)}</em>` : ""}`, reply && tt ? esc(tt) : p ? esc(p.s) : ""), "alf-ph alf-postx");
  return true;
}

/* ---------- la prima pagina: statistiche e chi c'è ---------- */
function homeStats() {
  const st = $("ul.stats"); if (!st || $("#alf-night")) return;
  const users = $$("ol.users li a", st).map(a => [txt(a), a.getAttribute("href")]);
  const s = txt($$("li", st).pop() || st), num = re => ((s.match(re) || [])[1] || "0").replace(/\./g, "");
  const rec = s.match(/massimo[^\d]*(\d+)[^\d]+il\s*([\d/]+)/i), last = (s.match(/registrato:\s*([^\s.]+(?:\s[^\s.]+)?)/i) || [])[1] || "";
  const w = el("section", "alf alf-night"); w.id = "alf-night";
  w.innerHTML = `<div class="wrap"><div class="kick">Stanotte ad Alfea</div><h2 class="h2">Chi è <em>sveglio</em></h2>
   <div class="nt-g"><div class="nt-on"><div class="nt-av">${users.length ? users.map(([n, h]) => `<a href="${esc(h)}" title="${esc(n)}"><span>${esc(n.replace(/\s*\*$/, "").slice(0, 2))}</span><b>${esc(n.replace(/\s*\*$/, ""))}</b></a>`).join("") : '<span class="muted">Nessuno, per ora. Il castello dorme.</span>'}</div><a class="more" href="/?act=Online">Chi c'è e dove ${ico("arrow", 14)}</a></div>
   <div class="nt-n"><div><b data-cnt="${num(/([\d.]+)\s*messaggi/i)}">0</b><span>Messaggi</span></div><div><b data-cnt="${num(/([\d.]+)\s*discussioni/i)}">0</b><span>Discussioni</span></div><div><b data-cnt="${num(/([\d.]+)\s*utenti/i)}">0</b><span>Iscritti</span></div><div><b data-cnt="${rec ? rec[1] : 0}">0</b><span>Record${rec ? " · " + esc(rec[2]) : ""}</span></div></div></div>
   ${last ? `<p class="nt-last">Ultimo arrivo: <a href="/?act=Members">${esc(last)}</a>. Benvenuto oltre la Barriera.</p>` : ""}</div>`;
  const home = $("#alf-home"); (home || $(".container")).appendChild(w); st.classList.add("alf-orig");
  const io = new IntersectionObserver(es => es.forEach(x => { if (!x.isIntersecting) return; io.disconnect(); $$("[data-cnt]", w).forEach(b => { const n = +b.dataset.cnt, t0 = performance.now(); const tick = t => { const k = Math.min(1, (t - t0) / 1100); b.textContent = Math.round(n * (1 - Math.pow(1 - k, 3))).toLocaleString("it-IT"); if (k < 1) requestAnimationFrame(tick); }; requestAnimationFrame(tick); }); }));
  io.observe(w);
}

/* ---------- il piede del sito ---------- */
function footer() {
  if ($("#alf-foot") || isGuest()) return;
  const cols = [["Il gioco", [["Episodi", "/?pag=episodi"], ["Il cast", "/?pag=cast"], ["La mappa", "/?pag=mappa"], ["Legami", "/?pag=legami"], ["Cronologia", "/?pag=cronologia"]]],
    ["Per giocare", [["Primi passi", "/?pag=guida"], ["Crea il personaggio", "/?pag=crea"], ["Biblioteca", "/?pag=biblioteca"], ["Grimorio", "/?pag=grimorio"], ["Regolamento", "/?f=" + SEC.regolamento]]],
    ["La scuola", [["Il Sussurro", "/?pag=sussurri"], ["La Presidenza", "/?pag=staff"], ["Il registro", "/?act=Members"], ["Al castello adesso", "/?act=Online"], ["Cerca", "/?act=Search"]]]];
  const f = el("footer", "alf alf-foot"); f.id = "alf-foot";
  f.innerHTML = `<div class="wrap"><div class="ft-top"><div class="ft-brand"><a class="ft-logo" href="/">ALFEA</a><p>Un gioco di ruolo su Fate: The Winx Saga. Stagione III · La Notte più Lunga.</p><div class="ft-els">${["fuoco", "acqua", "terra", "aria", "mente", "luce"].map(k => `<button data-setel="${k}" title="${EL[k].n}" style="--c:${EL[k].c}">${sig(k)}</button>`).join("")}</div></div>${cols.map(([h, ls]) => `<div class="ft-col"><h4>${h}</h4>${ls.map(([n, u]) => `<a href="${u}">${n}</a>`).join("")}</div>`).join("")}</div>
   <div class="ft-bot"><span>Fate: The Winx Saga appartiene a Netflix e Rainbow. Questo è un gioco amatoriale, senza scopo di lucro: personaggi e trama sono originali.</span><button class="ft-up" data-top>${ico("arrow", 16)}Torna su</button></div></div>`;
  const cont = $(".container"); cont.parentNode.insertBefore(f, cont.nextSibling);
}

/* ---------- entrare e iscriversi ---------- */
function authPage() {
  const a = ACT(); if (!/^(login|reg|lostpass)/.test(a)) return false;
  const reg = /^reg/.test(a);
  mountHead(miniHead(U(SIMG.barriera, 2000), crumbs([[reg ? "Iscriviti" : "Entra"]]), reg ? "Varca la <em>Barriera</em>" : "Bentornata ad <em>Alfea</em>", reg ? "Un account, poi una scheda: il primo passo per entrare al castello." : "Il castello ti aspetta. Le suite, il lago, la Notte più Lunga."), "alf-auth");
  return true;
}

/* ================= LE PAGINE NUOVE ================= */
const ZLIST = ["Alfea", "Oltre la Barriera", "Dimensione Magica", "I Regni", "Il Primo Mondo"];
const zoneOf = id => (SEZ.find(s => s.id === id) || {}).g || "";
function customPage() {
  const box = $("#alf-page"); if (!box) return false;
  const k = box.getAttribute("data-page") || param("pag"), fn = CUSTOM[k]; if (!fn) return false;
  const w = el("div", "alf alf-pagex alf-cpage alf-pg-" + k);
  const cont = $(".container"); cont.parentNode.insertBefore(w, cont);
  H.classList.add("alf-is-page", "alf-has-head");
  fn(w); return true;
}
const loading = t => `<div class="dr-empty">${t || "Un momento…"}</div>`;

/* ---------- tutti gli episodi ---------- */
function pgEpisodi(w) {
  w.innerHTML = miniHead(U(SIMG.lago, 2000), crumbs([["Episodi"]]), "Tutti gli <em>episodi</em>", "Stagione III · La Notte più Lunga. Ogni giocata è un episodio: scegli da dove cominciare.",
    `<div class="ep-tools"><div class="seg" id="epz"><button aria-pressed="true" data-z="">Ovunque</button>${ZLIST.map(z => `<button data-z="${esc(z)}">${esc(z)}</button>`).join("")}</div>
     <div class="ep-tools2"><label class="sel">${ico("user", 16)}<select id="eppg"><option value="">Tutti i personaggi</option></select></label><div class="seg" id="epo"><button aria-pressed="true" data-o="new">Più recenti</button><button data-o="num">In ordine</button><button data-o="hot">Più risposte</button></div></div></div>`)
    + `<div class="wrap"><div class="ep-sum" id="epsum"></div><div class="epg" id="epg">${loading("Sto riavvolgendo la stagione…")}</div></div>`;
  let Z = "", O = "new", P = "", EPS = [];
  const draw = () => {
    let l = EPS.filter(e => (!Z || zoneOf(e.place) === Z) && (!P || (e.info && (e.info.pgt || []).indexOf(P) > -1)));
    l = l.slice().sort((a, b) => O === "num" ? a.n - b.n : O === "hot" ? b.replies - a.replies : (b.last || 0) - (a.last || 0));
    $("#epg").innerHTML = l.length ? l.map((e, i) => epCard(e, e.info, i)).join("") : '<div class="dr-empty">Nessun episodio con questi filtri.</div>';
    const rep = EPS.reduce((a, e) => a + (e.replies || 0) + 1, 0);
    $("#epsum").innerHTML = `<span><b>${EPS.length}</b> episodi</span><span><b>${rep}</b> messaggi</span><span><b>${new Set(EPS.map(e => e.place)).size}</b> luoghi</span>${l.length !== EPS.length ? `<span class="muted">${l.length} mostrati</span>` : ""}`;
  };
  w.addEventListener("click", e => {
    const z = e.target.closest("#epz button"), o = e.target.closest("#epo button");
    if (z) { Z = z.dataset.z; $$("#epz button").forEach(x => x.setAttribute("aria-pressed", x === z)); draw(); }
    if (o) { O = o.dataset.o; $$("#epo button").forEach(x => x.setAttribute("aria-pressed", x === o)); draw(); }
  });
  $("#eppg").addEventListener("change", e => { P = e.target.value; draw(); });
  Promise.all([episodes().catch(() => []), castList()]).then(([eps, cs]) => {
    const byT = {}; cs.forEach(c => { if (c.t) byT[c.t] = c; });
    $("#eppg").innerHTML += cs.filter(c => c.t).map(c => `<option value="${c.t}">${esc(c.nome)}</option>`).join("");
    EPS = eps; draw();
    pool(eps, 4, e => epInfo(e, byT).then(i => { e.info = i; })).then(draw);
  });
}

/* ---------- l'annuario ---------- */
function pgCast(w) {
  const ELS = ["fuoco", "acqua", "terra", "aria", "mente", "luce", "spec"];
  w.innerHTML = miniHead(U(SIMG.castello, 2000), crumbs([["Il cast"]]), "L'annuario di <em>Alfea</em>", "Fate, Specialisti e qualcuno che non dovrebbe esserci. Ogni volto è un giocatore.",
    `<div class="ep-tools"><div class="seg els" id="cel"><button aria-pressed="true" data-e="">Tutti</button>${ELS.map(k => `<button data-e="${k}" style="--c:${EL[k].c}">${sig(k)}${EL[k].n}</button>`).join("")}</div>
     <div class="ep-tools2"><label class="reg-q">${ico("search", 18)}<input id="cq" type="search" placeholder="Nome, origine, suite…" autocomplete="off"></label><div class="seg" id="ca"><button aria-pressed="true" data-a="">Ogni anno</button><button data-a="I anno">I anno</button><button data-a="II anno">II anno</button><button data-a="III anno">III anno</button></div></div></div>`)
    + `<div class="wrap"><div class="cgrid big" id="cg">${loading("Sto aprendo l'annuario…")}</div>
      <section class="psec"><div class="psec-h"><h2>Prestavolti occupati</h2><a class="more" href="/?f=${SEC.prestavolti}">Prenota il tuo</a></div><div class="pvt" id="pvt"></div></section>
      <section class="psec"><div class="psec-h"><h2>Le suite</h2><a class="more" href="/?f=${SEC.legami}">Chiedi una stanza</a></div><div class="suitesx" id="suitesx"></div></section></div>`;
  let E = "", A = "", CS = [];
  const draw = () => {
    const q = fold(($("#cq").value || "").trim());
    const l = CS.filter(c => (!E || c.el === E) && (!A || fold(c.anno || "") === fold(A)) && (!q || fold([c.nome, c.origine, c.suite, c.via, c.player].join(" ")).indexOf(q) > -1));
    $("#cg").innerHTML = l.length ? l.map(c => ccard(c)).join("") : '<div class="dr-empty">Nessuno corrisponde.</div>';
  };
  w.addEventListener("click", e => {
    const b = e.target.closest("#cel button"), a = e.target.closest("#ca button");
    if (b) { E = b.dataset.e; $$("#cel button").forEach(x => x.setAttribute("aria-pressed", x === b)); draw(); }
    if (a) { A = a.dataset.a; $$("#ca button").forEach(x => x.setAttribute("aria-pressed", x === a)); draw(); }
  });
  $("#cq").addEventListener("input", draw);
  castList().then(cs => {
    CS = cs; draw();
    $("#pvt").innerHTML = `<div class="pvt-h"><span>Prestavolto</span><span>Personaggio</span><span>Giocatore</span></div>` + cs.map(c => `<a class="pvt-r" href="${c.t ? "/?t=" + c.t : "#"}"><span><img loading="lazy" src="${esc(imgOf(c, 80, 80))}" alt="" referrerpolicy="no-referrer"><span class="${c.pv ? "" : "nopv"}">${esc(c.pv || "Volto non indicato")}</span></span><span style="color:${elOfC(c).c}">${esc(c.nome)}</span><span>${esc(c.player || "—")}</span></a>`).join("");
    const bySuite = {}; cs.forEach(c => { const s = c.suite || "Senza suite"; (bySuite[s] = bySuite[s] || []).push(c); });
    $("#suitesx").innerHTML = Object.keys(bySuite).map(s => { const meta = SUITES.find(x => fold(x.n) === fold(s)) || {}; return `<div class="suite"><div class="suite-h"><b>${esc(s)}</b>${meta.t ? `<span>${esc(meta.t)}</span>` : ""}</div><div class="suite-m">${bySuite[s].map(c => `<a href="${c.t ? "/?t=" + c.t : "#"}" style="--c:${elOfC(c).c}"><img loading="lazy" src="${esc(imgOf(c, 120, 120))}" alt="" referrerpolicy="no-referrer"><span>${esc(firstName(c.nome))}</span></a>`).join("")}</div>${meta.fama != null ? `<div class="suite-s"><span>Fama ${meta.fama}</span><span>Sospetto ${meta.sos}</span></div>` : ""}</div>`; }).join("");
  });
}

/* ---------- la mappa ---------- */
const MAPXY = { castello: [560, 420], dormitori: [470, 330], biblioteca: [650, 320], serre: [430, 500], lago: [640, 545], barriera: [330, 250], bosco: [255, 470], aster: [150, 300], portale: [150, 720],
  magix: [1000, 400], fonterossa: [905, 590], torrenuvola: [1085, 215], solaria: [1350, 180], domino: [1465, 430], linphea: [1330, 660], eraklyon: [1200, 770] };
const MAPL = [["castello", "dormitori"], ["castello", "biblioteca"], ["castello", "serre"], ["castello", "lago"], ["serre", "bosco"], ["bosco", "aster"], ["barriera", "aster"], ["bosco", "portale"], ["castello", "magix", 1], ["magix", "fonterossa"], ["magix", "torrenuvola"], ["magix", "solaria", 1], ["magix", "domino", 1], ["fonterossa", "eraklyon", 1], ["solaria", "domino"], ["domino", "linphea"], ["linphea", "eraklyon"], ["fonterossa", "linphea", 1]];
const ZLAB = { "Alfea": [560, 158], "Oltre la Barriera": [205, 190], "Dimensione Magica": [960, 140], "I Regni": [1480, 575], "Il Primo Mondo": [150, 615] };
const ZONEC = { "Alfea": [560, 430, 300], "Oltre la Barriera": [200, 400, 220], "Dimensione Magica": [1000, 400, 240], "I Regni": [1330, 470, 290], "Il Primo Mondo": [150, 720, 140] };
function pgMappa(w) {
  let stars = ""; const r = rng(77); for (let i = 0; i < 160; i++) stars += `<circle cx="${(r() * 1600).toFixed(0)}" cy="${(r() * 900).toFixed(0)}" r="${(r() * 1.4 + .3).toFixed(2)}" opacity="${(r() * .6 + .2).toFixed(2)}"/>`;
  const curve = (a, b, bend) => { const [x1, y1] = MAPXY[a], [x2, y2] = MAPXY[b], mx = (x1 + x2) / 2, my = (y1 + y2) / 2 - (bend ? 90 : 18); return `M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`; };
  w.innerHTML = miniHead(U(SIMG.barriera, 2000), crumbs([["La mappa"]]), "La mappa dell'<em>Oltremondo</em>", "Da Alfea ai Regni, passando per il Bosco dove nessuno dovrebbe andare. Tocca un luogo per entrarci.",
    `<div class="ep-tools"><div class="seg" id="mz"><button aria-pressed="true" data-z="">Tutto</button>${ZLIST.map(z => `<button data-z="${esc(z)}">${esc(z)}</button>`).join("")}</div></div>`)
    + `<div class="wrap"><div class="map" id="map"><svg id="mapsvg" viewBox="0 0 1600 900" role="img" aria-label="Mappa dei luoghi di gioco">
      <defs><radialGradient id="mg-z"><stop offset="0" stop-color="#9fb4ff" stop-opacity=".16"/><stop offset="1" stop-color="#9fb4ff" stop-opacity="0"/></radialGradient>
      <filter id="mglow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter></defs>
      <rect width="1600" height="900" fill="#05070d"/><g fill="#dfe6ff">${stars}</g>
      ${Object.keys(ZONEC).map(z => { const [x, y, rr] = ZONEC[z]; return `<circle cx="${x}" cy="${y}" r="${rr}" fill="url(#mg-z)"/><text class="mz-l" x="${(ZLAB[z] || [x])[0]}" y="${(ZLAB[z] || [0, y - rr * .78])[1]}" text-anchor="middle">${esc(z.toUpperCase())}</text>`; }).join("")}
      <circle class="m-bar" cx="560" cy="430" r="250" fill="none"/>
      <g class="m-lines">${MAPL.map(([a, b, bend]) => `<path d="${curve(a, b, bend)}" data-a="${a}" data-b="${b}"/>`).join("")}</g>
      <g id="mnodes">${SEZ.map(s => { const [x, y] = MAPXY[s.id] || [0, 0], c = EL[PEL[s.id] || "luce"].c; return `<g class="mn" data-id="${s.id}" data-z="${esc(s.g)}" transform="translate(${x} ${y})" tabindex="0" role="button" aria-label="${esc(s.n)}"><circle r="26" fill="${c}" opacity=".22" filter="url(#mglow)"/><circle class="mn-p" r="16" fill="none" stroke="${c}"/><circle r="7" fill="${c}"/><text y="44" text-anchor="middle">${esc(s.n)}</text><text class="mn-c" y="62" text-anchor="middle" data-cnt="${s.id}"></text></g>`; }).join("")}</g>
     </svg><aside class="map-card" id="mapcard" hidden></aside></div>
     <div class="map-list" id="maplist"></div></div>`;
  const svg = $("#mapsvg"), card = $("#mapcard"); let VB = [0, 0, 1600, 900], EPS = [];
  const setVB = (to, ms) => { const from = VB.slice(), t0 = performance.now(); const step = t => { const k = Math.min(1, (t - t0) / (ms || 600)), e = 1 - Math.pow(1 - k, 3); VB = from.map((v, i) => v + (to[i] - v) * e); svg.setAttribute("viewBox", VB.map(v => v.toFixed(1)).join(" ")); if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); };
  const focusZone = z => { if (!z) return setVB([0, 0, 1600, 900]); const [x, y, rr] = ZONEC[z], s = rr * 2.6; setVB([x - s * .89, y - s / 2, s * 1.78, s]); };
  const open = id => {
    const s = SEZ.find(x => x.id === id); if (!s) return;
    const mine = EPS.filter(e => e.place === id).sort((a, b) => (b.last || 0) - (a.last || 0)), rgb = prgb(id);
    card.hidden = false; card.style.setProperty("--rgb", rgb);
    card.innerHTML = `<button class="mc-x" aria-label="Chiudi">${ico("close", 18)}</button><div class="mc-ph"><img src="${U(SIMG[id], 900)}" alt=""></div><div class="mc-b"><span class="zt">${esc(s.g)}</span><h3>${esc(s.n)}</h3><p class="mc-s">${esc(s.s)}</p><p>${esc(s.d)}</p>${s.sub && s.sub.length ? `<div class="mc-sub">${s.sub.map(x => `<span>${esc(x)}</span>`).join("")}</div>` : ""}
      <div class="mc-eps">${mine.length ? mine.slice(0, 3).map(e => `<a href="/?t=${e.t}"><em>${epCode(e.n)}</em>${esc(e.title)}</a>`).join("") : '<span class="muted small">Nessun episodio, per ora.</span>'}</div>
      <div class="bact">${SEC[id] ? `<a class="pbtn play" href="/?f=${SEC[id]}">${PLAYI}Entra</a>` : ""}<a class="pbtn inf" href="/?pag=episodi">Episodi</a></div></div>`;
    $$(".mn", svg).forEach(n => n.classList.toggle("on", n.dataset.id === id));
    $$(".m-lines path", svg).forEach(p => p.classList.toggle("on", p.dataset.a === id || p.dataset.b === id));
  };
  svg.addEventListener("click", e => { const n = e.target.closest(".mn"); if (n) open(n.dataset.id); });
  svg.addEventListener("keydown", e => { const n = e.target.closest(".mn"); if (n && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); open(n.dataset.id); } });
  card.addEventListener("click", e => { if (e.target.closest(".mc-x")) { card.hidden = true; $$(".mn.on, .m-lines .on", svg).forEach(x => x.classList.remove("on")); } });
  w.addEventListener("click", e => { const z = e.target.closest("#mz button"), li = e.target.closest("[data-open]"); if (z) { $$("#mz button").forEach(x => x.setAttribute("aria-pressed", x === z)); focusZone(z.dataset.z); } if (li) { const s = SEZ.find(x => x.id === li.dataset.open); focusZone(s.g); open(s.id); $("#map").scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" }); } });
  let drag = null;
  svg.addEventListener("pointerdown", e => { if (e.target.closest(".mn")) return; drag = [e.clientX, e.clientY, VB.slice()]; svg.setPointerCapture(e.pointerId); });
  svg.addEventListener("pointermove", e => { if (!drag) return; const k = VB[2] / svg.clientWidth; VB = [drag[2][0] - (e.clientX - drag[0]) * k, drag[2][1] - (e.clientY - drag[1]) * k, VB[2], VB[3]]; svg.setAttribute("viewBox", VB.join(" ")); });
  svg.addEventListener("pointerup", () => drag = null);
  svg.addEventListener("wheel", e => { if (!e.ctrlKey && !e.metaKey) return; e.preventDefault(); const k = e.deltaY > 0 ? 1.12 : .89, nw = Math.min(1600, Math.max(360, VB[2] * k)), nh = nw * 900 / 1600, rc = svg.getBoundingClientRect(), px = (e.clientX - rc.left) / rc.width, py = (e.clientY - rc.top) / rc.height; VB = [VB[0] + (VB[2] - nw) * px, VB[1] + (VB[3] - nh) * py, nw, nh]; svg.setAttribute("viewBox", VB.join(" ")); }, { passive: false });
  $("#maplist").innerHTML = ZLIST.map(z => `<div class="ml-z"><h3>${esc(z)}</h3>${SEZ.filter(s => s.g === z).map(s => `<button data-open="${s.id}"><img loading="lazy" src="${U(SIMG[s.id], 200)}" alt=""><span><b>${esc(s.n)}</b><em>${esc(s.s)}</em></span><i data-cnt2="${s.id}"></i></button>`).join("")}</div>`).join("");
  episodes().catch(() => []).then(eps => { EPS = eps; SEZ.forEach(s => { const n = eps.filter(e => e.place === s.id).length; $$(`[data-cnt="${s.id}"]`).forEach(t => t.textContent = n ? n + (n === 1 ? " episodio" : " episodi") : ""); $$(`[data-cnt2="${s.id}"]`).forEach(t => t.textContent = n || ""); }); });
}

/* ---------- la rete dei legami ---------- */
function pgLegami(w) {
  w.innerHTML = miniHead(U(SIMG.dormitori, 2000), crumbs([["Legami"]]), "La rete dei <em>legami</em>", "Chi copre le spalle a chi, e chi aspetta il momento giusto. Passa su un volto per vedere i suoi fili.",
    `<div class="lg-key"><span class="p">Alleato</span><span class="m">Rivale</span><span class="s">Stessa suite</span></div>`)
    + `<div class="wrap"><div class="lg" id="lg">${loading("Sto tendendo i fili…")}</div></div>`;
  castList().then(cs => {
    cs = cs.filter(c => c.nome); if (!cs.length) { $("#lg").innerHTML = '<div class="dr-empty">Nessun personaggio, ancora.</div>'; return; }
    const find = n => { const f = fold(n); return cs.find(c => fold(c.nome) === f) || cs.find(c => fold(firstName(c.nome)) === fold(firstName(n))); };
    const E = []; cs.forEach(a => (a.legami || []).forEach(([n, s, dsc]) => { const b = find(n); if (b && b !== a) E.push({ a, b, s, dsc }); }));
    cs.forEach((a, i) => cs.forEach((b, j) => { if (j > i && a.suite && a.suite === b.suite) E.push({ a, b, s: "s", dsc: a.suite }); }));
    const W = 1200, Hh = 760, N = cs.length; const P = cs.map((c, i) => ({ c, x: W / 2 + Math.cos(i / N * 6.283) * 300, y: Hh / 2 + Math.sin(i / N * 6.283) * 250, vx: 0, vy: 0 }));
    const idx = c => cs.indexOf(c);
    for (let it = 0; it < 420; it++) {
      P.forEach((p, i) => P.forEach((q, j) => { if (i >= j) return; const dx = p.x - q.x, dy = p.y - q.y, d2 = Math.max(400, dx * dx + dy * dy), f = 90000 / d2, dd = Math.sqrt(d2); p.vx += dx / dd * f; p.vy += dy / dd * f; q.vx -= dx / dd * f; q.vy -= dy / dd * f; }));
      E.forEach(e => { const p = P[idx(e.a)], q = P[idx(e.b)], dx = q.x - p.x, dy = q.y - p.y, dd = Math.max(1, Math.hypot(dx, dy)), f = (dd - (e.s === "s" ? 220 : 280)) * .018; p.vx += dx / dd * f; p.vy += dy / dd * f; q.vx -= dx / dd * f; q.vy -= dy / dd * f; });
      P.forEach(p => { p.vx += (W / 2 - p.x) * .004; p.vy += (Hh / 2 - p.y) * .004; p.x += p.vx * .5; p.y += p.vy * .5; p.vx *= .6; p.vy *= .6; p.x = Math.max(70, Math.min(W - 70, p.x)); p.y = Math.max(70, Math.min(Hh - 80, p.y)); });
    }
    const xs = P.map(p => p.x), ys = P.map(p => p.y), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    P.forEach(p => { p.x = 90 + (x1 > x0 ? (p.x - x0) / (x1 - x0) : .5) * (W - 180); p.y = 80 + (y1 > y0 ? (p.y - y0) / (y1 - y0) : .5) * (Hh - 180); });
    const pathOf = e => { const p = P[idx(e.a)], q = P[idx(e.b)], mx = (p.x + q.x) / 2 + (q.y - p.y) * .12, my = (p.y + q.y) / 2 - (q.x - p.x) * .12; return `M${p.x.toFixed(1)} ${p.y.toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${q.x.toFixed(1)} ${q.y.toFixed(1)}`; };
    $("#lg").innerHTML = `<svg viewBox="0 0 ${W} ${Hh}" class="lg-svg"><defs>${P.map((p, i) => `<clipPath id="lgc${i}"><circle r="34"/></clipPath>`).join("")}</defs>
      <g class="lg-e">${E.map((e, i) => `<path class="${e.s === "+" ? "p" : e.s === "s" ? "s" : "m"}" d="${pathOf(e)}" data-a="${idx(e.a)}" data-b="${idx(e.b)}"/>`).join("")}</g>
      <g>${P.map((p, i) => `<g class="lg-n" data-i="${i}" transform="translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})" tabindex="0"><circle r="40" fill="${elOfC(p.c).c}" opacity=".25"/><circle r="37" fill="none" stroke="${elOfC(p.c).c}" stroke-width="2"/><image href="${esc(imgOf(p.c, 160, 160))}" x="-34" y="-34" width="68" height="68" clip-path="url(#lgc${i})" preserveAspectRatio="xMidYMid slice"/><text y="58" text-anchor="middle">${esc(firstName(p.c.nome))}</text></g>`).join("")}</g></svg>
      <aside class="lg-card" id="lgcard"><p class="muted" style="margin:0">Passa su un volto, o toccalo.</p></aside>`;
    const show = i => {
      const c = cs[i], mine = E.filter(e => e.a === c || e.b === c);
      $$(".lg-e path").forEach(p => { const on = +p.dataset.a === i || +p.dataset.b === i; p.classList.toggle("on", on); p.classList.toggle("off", !on); });
      $$(".lg-n").forEach(n => n.classList.toggle("dim", +n.dataset.i !== i && !mine.some(e => idx(e.a) === +n.dataset.i || idx(e.b) === +n.dataset.i)));
      $("#lgcard").style.setProperty("--c", elOfC(c).c);
      $("#lgcard").innerHTML = `<div class="lgc-h"><img src="${esc(imgOf(c, 160, 160))}" alt="" referrerpolicy="no-referrer"><div><b>${esc(c.nome)}</b><span>${esc(c.via || "")}${c.suite ? " · " + esc(c.suite) : ""}</span></div></div>${mine.length ? mine.map(e => { const o = e.a === c ? e.b : e.a, dir = e.a === c ? "" : " <small>(visto da " + esc(firstName(e.a.nome)) + ")</small>"; return `<div class="lgc-r ${e.s === "+" ? "p" : e.s === "s" ? "s" : "m"}"><i>${e.s === "+" ? "+" : e.s === "s" ? "◇" : "−"}</i><div><b>${esc(o.nome)}${dir}</b><span>${esc(e.dsc || "")}</span></div></div>`; }).join("") : '<p class="muted small">Ancora nessun legame scritto.</p>'}${c.t ? `<a class="more" href="/?t=${c.t}">Apri la scheda</a>` : ""}`;
    };
    const reset = () => { $$(".lg-e path").forEach(p => p.classList.remove("on", "off")); $$(".lg-n").forEach(n => n.classList.remove("dim")); };
    $("#lg").addEventListener("mouseover", e => { const n = e.target.closest(".lg-n"); if (n) show(+n.dataset.i); });
    $("#lg").addEventListener("focusin", e => { const n = e.target.closest(".lg-n"); if (n) show(+n.dataset.i); });
    $("#lg").addEventListener("click", e => { const n = e.target.closest(".lg-n"); if (n) show(+n.dataset.i); else if (!e.target.closest("#lgcard")) reset(); });
  });
}

/* ---------- il Sussurro di Alfea ---------- */
const aLuogo = n => { const m = String(n).match(/^(Il|Lo|La|I|Gli|Le|L')\s*(.*)$/); if (!m) return (/^[AEIOU]/i.test(n) ? "ad " : "a ") + n; return ({ Il: "al ", Lo: "allo ", La: "alla ", I: "ai ", Gli: "agli ", Le: "alle ", "L'": "all'" })[m[1]] + m[2]; };
function pgSussurri(w) {
  const today = new Date(), mesi = ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"];
  w.innerHTML = `<section class="gz"><div class="wrap"><div class="gz-mast"><span>Edizione della notte · ${today.getDate()} ${mesi[today.getMonth()]} ${today.getFullYear()}</span><h1>Il Sussurro</h1><span>Tutto quello che ad Alfea si dice a bassa voce · ${moonPhase(today)}</span></div>
    <div class="gz-g" id="gz">${loading("Origlio dietro le porte…")}</div>
    <div class="gz-foot"><p>Hai sentito qualcosa? Il Sussurro non rivela mai le fonti.</p><a class="pbtn play" href="/?act=Post&CODE=00&f=${SEC.sala}">${ico("pen", 20)}Lascia un sussurro</a></div></div></section>`;
  Promise.all([episodes().catch(() => []), castList()]).then(([eps, cs]) => {
    const byT = {}; cs.forEach(c => { if (c.t) byT[c.t] = c; });
    return pool(eps.slice(-8), 4, e => epInfo(e, byT).then(i => { e.info = i; })).then(() => [eps, cs]);
  }).then(([eps, cs]) => {
    const items = [];
    const lost = cs.find(c => /scompars/i.test(c.npc || ""));
    if (lost) items.push({ big: 1, k: "Prima pagina", t: `Dov'è ${firstName(lost.nome)}?`, x: `${lost.nome} non si vede ${lost.suite ? "nella " + lost.suite : "in giro"} da settimane. La sua stanza è chiusa a chiave. La Preside dice che «è a casa». Nessuno a casa sua risponde al telefono.`, img: imgOf(lost, 900, 600), h: lost.t ? "/?t=" + lost.t : "" });
    eps.slice().reverse().forEach(e => { const s = SEZ.find(x => x.id === e.place) || {}, who = (e.info && e.info.pgs) || []; if (!who.length) return; const names = who.map(c => firstName(c.nome)); const mom = (e.info && e.info.mom) || "";
      items.push({ k: "Avvistamenti", t: `${names.slice(0, -1).join(", ")}${names.length > 1 ? " e " : ""}${names.slice(-1)} ${/coprif|notte/i.test(mom) ? "dopo il coprifuoco" : ""} ${s.n ? aLuogo(s.n) : ""}`.replace(/\s+/g, " ").trim(), x: (e.info && e.info.syn ? e.info.syn.slice(0, 150) + "…" : e.desc) + " Chi sa, parli.", img: U(SIMG[e.place], 700), h: "/?t=" + e.t }); });
    cs.filter(c => c.voce).forEach(c => items.push({ k: "Si dice", t: c.nome, x: c.voce, img: imgOf(c, 500, 600), h: c.t ? "/?t=" + c.t : "", el: c.el }));
    FAC.slice(0, 3).forEach(f => items.push({ k: "Dalle stanze del potere", t: f.n, x: `${f.l ? f.l + ". " : ""}${f.c || ""}. Chi tiene il conto dice: ${f.f || 0} su ${f.seg || 0}.`, small: 1 }));
    $("#gz").innerHTML = items.map((it, i) => `<article class="gz-i${it.big ? " big" : ""}${it.small ? " small" : ""}"${it.el ? ` style="--c:${EL[it.el].c}"` : ""}>${it.img ? `<div class="gz-ph"><img loading="lazy" src="${esc(it.img)}" alt="" referrerpolicy="no-referrer"></div>` : ""}<span class="gz-k">${esc(it.k)}</span><h2>${esc(it.t)}</h2><p>${esc(it.x)}</p>${it.h ? `<a class="more" href="${esc(it.h)}">Leggi tutto</a>` : ""}</article>`).join("") || '<div class="dr-empty">Stanotte nessuno parla.</div>';
  });
}

/* ---------- crea il personaggio ---------- */
const GRP = [["Intuito", ["Studiare", "Scrutare", "Rintracciare", "Distillare"]], ["Prodezza", ["Combattere", "Sgattaiolare", "Manovrare", "Spezzare"]], ["Animo", ["Evocare", "Persuadere", "Comandare", "Sintonizzare"]]];
function pgCrea(w) {
  const S = ls("creator") || { el: "", nome: "", anno: "I anno", origine: "", emozione: "", suite: "", img: "", pv: "", az: {}, ab: "", l1: "", l1s: "+", l2: "", l2s: "-", pensiero: "", voce: "", rifugio: "", storia: "" };
  const save = () => ls("creator", S);
  const used = () => Object.keys(S.az).reduce((a, k) => a + (S.az[k] || 0), 0);
  const viaDot = () => S.el === "spec" ? "Combattere" : S.el ? "Evocare" : "";
  w.innerHTML = miniHead(U(SIMG.biblioteca, 2000), crumbs([["Crea il personaggio"]]), "Crea il tuo <em>personaggio</em>", "Sette pallini, una Via, due legami e un segreto. Alla fine la scheda è pronta da pubblicare.") + `<div class="wrap crea">
    <div class="cr-steps" id="crs">${["La Via", "Chi sei", "Le azioni", "Abilità e legami", "La storia"].map((s, i) => `<button data-s="${i}"${i ? "" : ' class="on"'}><i>${i + 1}</i>${s}</button>`).join("")}</div>
    <div class="cr-g"><div class="cr-f" id="crf"></div><aside class="cr-p"><div id="crcard"></div><div class="cr-out"><button class="pbtn play" id="crpub">${ico("pen", 20)}Pubblica in revisione</button><button class="pbtn inf" id="crcopy">Copia la scheda</button><button class="linkb" id="crreset">Ricomincia</button></div><p class="small muted" id="crmsg"></p></aside></div></div>`;
  let step = 0;
  const field = (k, label, ph, ta) => `<label class="cr-l"><span>${label}</span>${ta ? `<textarea data-k="${k}" rows="${ta}" placeholder="${esc(ph)}">${esc(S[k] || "")}</textarea>` : `<input data-k="${k}" value="${esc(S[k] || "")}" placeholder="${esc(ph)}">`}</label>`;
  const forms = [
    () => `<h2>Scegli la tua Via</h2><p class="muted">La Via è l'elemento, ma anche il modo in cui stai al mondo.</p><div class="cr-vie">${VIE.filter(v => v.id !== "sangue").map(v => `<button class="cr-via${S.el === v.id ? " on" : ""}" data-el="${v.id}" style="--c:${EL[v.id].c}"><span class="mbv">${pack(v.id).slice(0, 2).map(x => `<span>${icon(x)}</span>`).join("")}</span><b>${sig(v.id)}${esc(v.n)}</b><em>${esc(v.p)}</em></button>`).join("")}</div>`,
    () => `<h2>Chi sei</h2>${field("nome", "Nome e cognome", "Es. Mara Lindqvist")}<div class="cr-2"><label class="cr-l"><span>Anno</span><select data-k="anno">${["I anno", "II anno", "III anno"].map(a => `<option${S.anno === a ? " selected" : ""}>${a}</option>`).join("")}</select></label><label class="cr-l"><span>Suite</span><select data-k="suite"><option value="">Da decidere</option>${SUITES.map(s => `<option${S.suite === s.n ? " selected" : ""}>${esc(s.n)}</option>`).join("")}</select></label></div>${field("origine", "Origine", "Es. Changeling, cresciuta a Oslo")}${S.el === "spec" ? "" : field("emozione", "Emozione-ancora", "Rabbia, nostalgia, paura…")}<div class="cr-2">${field("img", "Prestavolto (link all'immagine)", "https://…")}${field("pv", "Prestavolto (nome)", "Es. Anya Taylor-Joy")}</div>`,
    () => `<h2>Le azioni</h2><p class="muted">Hai <b id="crleft">${7 - used()}</b> pallini da distribuire, massimo due per azione. In più la tua Via ti dà un pallino in <b>${viaDot() || "…"}</b>.</p><div class="cr-az">${GRP.map(([g, as]) => `<div><h3>${g}</h3>${as.map(a => { const n = (S.az[a] || 0) + (a === viaDot() ? 1 : 0); return `<div class="cr-a"><span>${a}</span><span class="cr-d" data-a="${a}">${[1, 2, 3].map(i => `<button class="${i <= n ? "on" : ""}${a === viaDot() && i === 1 ? " vdot" : ""}" data-n="${i}" aria-label="${a} ${i}"></button>`).join("")}</span></div>`; }).join("")}</div>`).join("")}</div>`,
    () => { const v = VIA(S.el); return `<h2>Abilità e legami</h2><p class="muted">Scegli un'abilità della tua Via e due persone: una che ti copre le spalle, una che non sopporti.</p><div class="cr-ab">${(v.a || []).map(([t, dsc]) => `<button class="${S.ab === t ? "on" : ""}" data-ab="${esc(t)}"><b>${esc(t)}</b><span>${esc(dsc)}</span></button>`).join("") || '<p class="muted">Prima scegli la Via.</p>'}</div><div class="cr-2">${field("l1", "Legame positivo · Nome: perché", "Rhea Calloway: mi ha coperto al lago")}${field("l2", "Legame negativo · Nome: perché", "Seren Aldaine: mi ha umiliato a lezione")}</div>`; },
    () => `<h2>La storia</h2>${field("pensiero", "Cosa pensa (una frase)", "Se non mi guardano, non possono vedermi tremare.")}${field("voce", "Voce di corridoio", "Dicono che…")}${field("rifugio", "Rifugio", "Il posto dove va quando tutto brucia")}${field("storia", "Storia", "Da dove viene, cosa vuole, cosa nasconde.", 8)}`
  ];
  const sheet = () => { const v = VIA(S.el), az = {}; GRP.forEach(([, as]) => as.forEach(a => az[a] = (S.az[a] || 0) + (a === viaDot() ? 1 : 0)));
    const L = [`Nome: ${S.nome}`, `Elemento: ${S.el ? EL[S.el].n : ""}`, `Via: ${v.n || ""}`, `Anno: ${S.anno}`, `Origine: ${S.origine}`, `Emozione: ${S.el === "spec" ? "nessuna, è uno Specialista" : S.emozione}`, `Suite: ${S.suite}`, `Trasformazione: ${S.el === "spec" ? "nessuna" : "Scintilla"}`, `Prestavolto: ${S.img}`, `Prestavolto nome: ${S.pv}`, `Pensiero: ${S.pensiero}`, `Voce: ${S.voce}`];
    GRP.forEach(([g, as]) => L.push(`${g}: ${as.map(a => a + " " + az[a]).join(", ")}`));
    L.push("Stress: 0", "Fiamma: 0", `Abilità: ${S.ab}`, "Legami:"); if (S.l1) L.push("+ " + S.l1); if (S.l2) L.push("- " + S.l2.replace(/^-\s*/, ""));
    L.push(`Rifugio: ${S.rifugio}`, `Storia: ${S.storia}`); return L.join("\n"); };
  const card = () => { const c = parseSheet(sheet()); c.nome = S.nome || "Il tuo personaggio"; c.tr = S.el === "spec" ? -1 : 0; $("#crcard").innerHTML = ccard(c, "cr-cc") + `<div class="cr-chk">${[["Via", S.el], ["Nome", S.nome], ["Pallini", used() === 7], ["Abilità", S.ab], ["Legami", S.l1 && S.l2], ["Prestavolto", S.img]].map(([n, ok]) => `<span class="${ok ? "ok" : ""}">${ok ? "✓" : "·"} ${n}</span>`).join("")}</div>`; };
  const go = s => { step = s; $$("#crs button").forEach((b, i) => { b.classList.toggle("on", i === s); b.classList.toggle("done", i < s); }); $("#crf").innerHTML = forms[s]() + `<div class="cr-nav">${s ? `<button class="pbtn inf" data-go="${s - 1}">Indietro</button>` : "<span></span>"}${s < 4 ? `<button class="pbtn play" data-go="${s + 1}">Avanti</button>` : ""}</div>`; card(); };
  w.addEventListener("click", e => {
    const t = e.target; let b;
    if ((b = t.closest("#crs button"))) go(+b.dataset.s);
    else if ((b = t.closest("[data-go]"))) { go(+b.dataset.go); $(".crea").scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); }
    else if ((b = t.closest(".cr-via"))) { S.el = b.dataset.el; if (S.el === "spec") S.emozione = ""; save(); go(0); }
    else if ((b = t.closest(".cr-d button"))) { const a = b.parentNode.dataset.a, base = a === viaDot() ? 1 : 0, want = Math.max(0, +b.dataset.n - base), cur = S.az[a] || 0, nv = want === cur ? Math.max(0, cur - 1) : want; if (nv > 2) return toast("Massimo due pallini", "Alla creazione nessuna azione supera due (più quello della Via)."); if (used() - cur + nv > 7) return toast("Pallini finiti", "Ne hai sette in tutto: togline uno da un'altra azione."); S.az[a] = nv; save(); go(2); }
    else if ((b = t.closest("[data-ab]"))) { S.ab = b.dataset.ab; save(); go(3); }
    else if (t.closest("#crcopy")) { navigator.clipboard.writeText(sheet()).then(() => toast("Scheda copiata", "Incollala nelle Schede in revisione.")); }
    else if (t.closest("#crreset")) { if (confirm("Ricominciare da capo?")) { ls("creator", null); location.reload(); } }
    else if (t.closest("#crpub")) { if (!S.nome || !S.el) return toast("Mancano dei pezzi", "Servono almeno la Via e il nome."); ls("sheet-draft", { title: S.nome, desc: VIA(S.el).n + " · " + S.anno, body: sheet(), at: Date.now() }); location.href = "/?act=Post&CODE=00&f=" + SEC.revisione; }
  });
  w.addEventListener("input", e => { const k = e.target.dataset.k; if (!k) return; S[k] = e.target.value; save(); card(); });
  go(0);
}

/* ---------- la presidenza ---------- */
function pgStaff(w) {
  w.innerHTML = miniHead(U(SIMG.castello, 2000), crumbs([["La Presidenza"]]), "La <em>Presidenza</em>", "Chi tiene in piedi il castello, e come trovarlo.") + `<div class="wrap"><div class="stf" id="stf">${loading("Bussiamo all'ufficio della Preside…")}</div>
   <section class="psec pf-grid"><div class="pbox"><h3>Come funziona</h3><ul class="stf-l"><li><b>Schede</b>: pubblicale nelle <a href="/?f=${SEC.revisione}">Schede in revisione</a>. Lo staff risponde entro tre giorni.</li><li><b>Prestavolti</b>: prenotali in <a href="/?f=${SEC.prestavolti}">Prestavolti</a> prima di scrivere la scheda.</li><li><b>Episodi</b>: chiunque può aprirne uno. Scrivi nel primo post il Momento e, se serve, l'Orologio.</li><li><b>Dubbi</b>: un messaggio privato a uno di noi, o la <a href="/?f=${SEC.sala}">Sala comune</a>.</li></ul></div><div class="pbox"><h3>Le tre regole d'oro</h3><ol class="stf-l"><li>Il personaggio non è il giocatore: in gioco tutto, fuori gioco gentilezza.</li><li>Niente autoconclusivi sugli altri: chiedi prima di decidere per qualcuno.</li><li>Rispondi entro dieci giorni, o avvisa: gli altri ti aspettano.</li></ol><a class="more" href="/?f=${SEC.regolamento}">Il regolamento completo</a></div></section></div>`;
  getDoc("/?act=Members").then(doc => {
    const rows = $$(".members ol.big_list > li", doc).filter(li => /amministratore|moderatore/i.test(li.className));
    return chars().catch(() => []).then(cs => {
      $("#stf").innerHTML = rows.length ? rows.map(li => { const a = $(".bb h3 a", li), img = $(".aa img", li), nick = txt(a), mine = cs.filter(c => fold(c.player) === fold(nick)), mid = ((a && a.className.match(/user(\d+)/)) || [])[1] || "";
        return `<div class="stf-c"><span class="u-av">${img ? `<img src="${esc(img.getAttribute("src"))}" alt="" referrerpolicy="no-referrer">` : sig("barriera")}</span><div><span class="zt">${esc(txt($(".bb div", li)) || "Staff")}</span><h3>${esc(nick)}</h3><p class="muted small">${mine.length ? "Gioca " + mine.map(c => esc(firstName(c.nome))).join(", ") : "Nessun personaggio in gioco"}</p><div class="bact"><a class="pbtn play" href="/?act=Msg&CODE=04&MID=${mid}">${ico("mail", 18)}Scrivi</a><a class="pbtn inf" href="${esc(a.getAttribute("href"))}">Profilo</a></div></div></div>`; }).join("") : '<div class="dr-empty">Lo staff è in riunione.</div>';
    });
  }).catch(() => { $("#stf").innerHTML = '<div class="dr-empty">Non riesco a leggere lo staff, ora.</div>'; });
}

/* ---------- primi passi ---------- */
function pgGuida(w) {
  const steps = [["Leggi la Biblioteca", "Dieci minuti per capire dove sei: la Barriera, i Bruciati, chi comanda.", "/?pag=biblioteca", "book"], ["Scegli un volto", "Prenota il prestavolto prima di tutto, così nessuno te lo ruba.", "/?f=" + SEC.prestavolti, "user"], ["Crea il personaggio", "Il creatore ti guida passo passo e prepara la scheda già compilata.", "/?pag=crea", "pen"], ["Aspetta il via", "Lo staff legge la scheda e la sposta nelle approvate. Intanto passa in Sala comune.", "/?f=" + SEC.revisione, "shield"], ["Gioca il primo episodio", "Entra in un luogo, apri un episodio o chiedi di unirti a uno.", "/?pag=episodi", "play"]];
  const codes = [["[pg:123456]", "All'inizio del post: dice con quale personaggio scrivi (il numero è quello della sua scheda). Accanto al post compare il ritratto."], ["[tira 3d Evocare rischiosa standard]", "Un tiro di dadi. Il risultato dipende dal messaggio ed è uguale per tutti, anche se modifichi."], ["Momento: Coprifuoco", "Nel primo post dell'episodio: Mattina, Pomeriggio, Sera, Coprifuoco…"], ["Orologio: 1/4 Siamo stati visti", "Nel primo post: un orologio della giocata, che lo staff fa avanzare."], ["[sms:Rhea]Sei sveglia?[/sms]", "Un messaggio sul telefono. Senza nome è un messaggio che mandi tu."], ["[lettera:Da Solaria]Testo[/lettera]", "Una lettera vera, su carta."], ["[pensiero]Testo[/pensiero]", "Quello che il personaggio pensa e non dice."], ["[ricordo:Aster Dell, 16 anni fa]Testo[/ricordo]", "Un flashback."], ["[png:Preside Ashcombe]Testo[/png]", "Una battuta di un personaggio non giocante."], ["[incanto:Fiamma viva]Testo[/incanto]", "Il momento in cui la magia esplode."], ["[nota]Testo[/nota]", "Una nota fuori gioco, per gli altri giocatori."], ["[musica:Titolo - Artista]", "La canzone della scena."]];
  const faq = [["Quanti personaggi posso avere?", "Due all'inizio. Il terzo dopo tre mesi di gioco attivo."], ["Posso giocare un personaggio canon?", "No: Bloom, Stella e gli altri esistono solo come storia passata. Tutti i personaggi sono originali."], ["Ogni quanto devo rispondere?", "Entro dieci giorni. Se non puoi, scrivilo con una [nota] e gli altri ti aspettano."], ["Come funzionano i dadi?", "Tiri tanti d6 quanti i pallini dell'azione e tieni il più alto: 6 successo, 4-5 successo con un prezzo, 1-3 fallimento. Il Grimorio ha il tiradadi."], ["Posso giocare una Strega di Sangue?", "Non dalla scheda. Qualcuno, forse, ci arriva giocando."]];
  w.innerHTML = miniHead(U(SIMG.portale, 2000), crumbs([["Primi passi"]]), "Primi passi ad <em>Alfea</em>", "Tutto quello che serve per arrivare alla prima scena, senza perdersi nei corridoi.") + `<div class="wrap">
   <div class="gd-steps">${steps.map(([t, x, h, ic], i) => `<a class="gd-s" href="${h}"><i>${i + 1}</i>${ico(ic, 22)}<b>${t}</b><span>${x}</span></a>`).join("")}</div>
   <section class="psec"><div class="psec-h"><h2>I codici del forum</h2></div><p class="muted">Scrivili nel post così come sono: il sito li trasforma. Qui sotto vedi il risultato.</p><div class="gd-codes">${codes.map(([c, x]) => `<div class="gd-c"><code>${esc(c)}</code><p>${x}</p><div class="gd-demo tg-demo" data-demo="${esc(c)}"></div></div>`).join("")}</div></section>
   <section class="psec"><div class="psec-h"><h2>Domande frequenti</h2></div><div class="gd-faq">${faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</div></section></div>`;
  $$(".gd-demo", w).forEach(x => { const c = x.dataset.demo; if (/^\[(sms|lettera|pensiero|ricordo|png|incanto|nota|musica)/.test(c)) { x.innerHTML = esc(c); richTags(x.parentNode); } else x.remove(); });
}

/* ---------- la cronologia ---------- */
function pgCrono(w) {
  w.innerHTML = miniHead(U(SIMG.aster, 2000), crumbs([["Cronologia"]]), "La <em>cronologia</em>", "Da Aster Dell a stanotte. Le date che contano, e gli episodi che le hanno scritte.") + `<div class="wrap"><div class="tlx" id="tlx">${loading()}</div></div>`;
  episodes().catch(() => []).then(eps => {
    const ev = TL.map(([a, b, n]) => ({ k: "lore", a, b, now: n }));
    const html = ev.map(e => `<div class="tlx-i${e.now ? " now" : ""}"><span class="tlx-d">${esc(e.a)}</span><div class="tlx-b"><p>${esc(e.b)}</p></div></div>`).join("")
      + `<div class="tlx-i sea"><span class="tlx-d">Stagione III</span><div class="tlx-b"><p><b>La Notte più Lunga</b> · in onda</p></div></div>`
      + eps.map(e => { const s = SEZ.find(x => x.id === e.place) || {}; return `<a class="tlx-i tep" href="/?t=${e.t}"><span class="tlx-d">${epCode(e.n)}</span><div class="tlx-b"><img loading="lazy" src="${U(SIMG[e.place], 300)}" alt=""><p><b>${esc(e.title)}</b><span>${esc(s.n || "")}${e.desc ? " · " + esc(e.desc) : ""}</span></p></div></a>`; }).join("");
    $("#tlx").innerHTML = html;
  });
}
const CUSTOM = { episodi: pgEpisodi, cast: pgCast, mappa: pgMappa, legami: pgLegami, sussurri: pgSussurri, crea: pgCrea, staff: pgStaff, guida: pgGuida, cronologia: pgCrono };

/* ================= SCRIVERE E LEGGERE: TAG, TURNI, BOZZE ================= */
Object.assign(ICO, {
  pin: '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>', up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  phone: '<rect x="7" y="3" width="10" height="18" rx="2.2"/><path d="M11 18h2"/>', feather: '<path d="M20 4c-8 0-13 5-14 14l-2 2M6 18c4 0 8-2 10-6M9 14h5"/>',
  eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>', clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  spark: '<path d="M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3"/>', note: '<path d="M9 18V6l10-2v12"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="16" r="2"/>',
  dice: '<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r="1" fill="currentColor"/><circle cx="15" cy="15" r="1" fill="currentColor"/><circle cx="15" cy="9" r="1" fill="currentColor"/><circle cx="9" cy="15" r="1" fill="currentColor"/>',
  mem: '<path d="M4 12a8 8 0 1 0 2.4-5.7L4 8.5M4 4v4.5h4.5"/><path d="M12 8v4l3 2"/>', npc: '<circle cx="9" cy="9" r="3"/><path d="M3.5 19c.6-3 2.8-4.5 5.5-4.5s4.9 1.5 5.5 4.5M16 6h5M16 10h5M17 14h4"/>'
});

/* ---------- i tag narrativi nei post ---------- */
const trimBr = s => String(s).replace(/^(\s|&nbsp;|<br\s*\/?>)+|(\s|&nbsp;|<br\s*\/?>)+$/gi, "");
const TAGS = [
  [/\[sms(?:[:=]([^\]<]{1,40}))?\]([\s\S]*?)\[\/sms\]/gi, (m, who, b) => `<div class="tg-sms${who ? "" : " me"}">${who ? `<b>${who}</b>` : ""}<p>${trimBr(b)}</p></div>`],
  [/\[lettera(?:[:=]([^\]<]{1,60}))?\]([\s\S]*?)\[\/lettera\]/gi, (m, a, b) => `<div class="tg-let">${a ? `<span class="tg-let-a">${a}</span>` : ""}<div>${trimBr(b)}</div></div>`],
  [/\[pensiero\]([\s\S]*?)\[\/pensiero\]/gi, (m, b) => `<span class="tg-th">${trimBr(b)}</span>`],
  [/\[ricordo(?:[:=]([^\]<]{1,60}))?\]([\s\S]*?)\[\/ricordo\]/gi, (m, a, b) => `<div class="tg-mem"><span>${a || "Ricordo"}</span><div>${trimBr(b)}</div></div>`],
  [/\[nota\]([\s\S]*?)\[\/nota\]/gi, (m, b) => `<div class="tg-ooc"><span>Fuori gioco</span><div>${trimBr(b)}</div></div>`],
  [/\[png[:=]([^\]<]{1,40})\]([\s\S]*?)\[\/png\]/gi, (m, a, b) => `<div class="tg-npc"><b>${a}</b><p>${trimBr(b)}</p></div>`],
  [/\[incanto(?:[:=]([^\]<]{1,40}))?\]([\s\S]*?)\[\/incanto\]/gi, (m, a, b) => `<div class="tg-spell"><span>${a || "Incanto"}</span><p>${trimBr(b)}</p></div>`],
  [/\[musica[:=]([^\]<]{1,90})\]/gi, (m, a) => `<span class="tg-mus"><i></i><i></i><i></i>${a}</span>`]
];
function richTags(root) {
  const cells = root && root.matches && root.matches(".tg-demo") ? [root] : $$(".tg-demo, .alf-prose", root || d).concat(bodyId() === "topic" ? $$(".topic li.post").map(bodyCell).filter(Boolean) : []);
  cells.forEach(p => { if (!p || p.dataset.tg) return; let h = p.innerHTML; const o = h; if (h.indexOf("[") < 0) return; TAGS.forEach(([re, fn]) => { h = h.replace(re, (...a) => fn(...a) + "<!--tg-->"); }); if (h !== o) { h = h.replace(/(<br\s*\/?>\s*){1,2}(<div class="tg-)/gi, "$2").replace(/<\/div><!--tg-->(\s|&nbsp;|<br\s*\/?>){0,4}/gi, "</div>").replace(/<!--tg-->/g, ""); p.innerHTML = h; } p.dataset.tg = "1"; });
}

/* ---------- la discussione: avanzamento, turno, link ai post ---------- */
function topicPlus() {
  if (bodyId() !== "topic") return;
  richTags();
  const bar = el("div", "alf-read"); bar.innerHTML = "<i></i>"; d.body.appendChild(bar);
  const upd = () => { const h = d.documentElement.scrollHeight - innerHeight; bar.firstChild.style.width = (h > 0 ? Math.min(100, scrollY / h * 100) : 0) + "%"; };
  addEventListener("scroll", upd, { passive: true }); upd();
  /* il link a un post: clic sulla data */
  $$(".topic li.post").forEach(p => { const id = nInt(p.id), when = $(".title2.top .lt", p) || $(".title2.top td.right", p); if (!id || !when || $(".alf-perma", p)) return;
    const b = el("button", "alf-perma", ico("link", 14)); b.title = "Copia il link a questo post"; b.onclick = e => { e.preventDefault(); const u = location.origin + "/?t=" + tid() + "#entry" + id; (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(() => toast("Link copiato", "Incollalo dove vuoi: porta dritto a questo post.")).catch(() => prompt("Copia il link", u)); }; when.appendChild(b); });
  /* di chi è il turno */
  const desc = txt($("#alf-th .lede")), parts = desc.indexOf("·") > -1 ? desc.split("·").pop().split(/,| e /).map(s => s.trim()).filter(s => s && s.length < 30) : [];
  const names = $$(".alf-pc .pc-n").map(a => txt(a));
  if (parts.length > 1 && $("html.alf-is-game")) {
    const last = names.length ? firstName(names[names.length - 1]) : "", i = parts.findIndex(p => fold(firstName(p)) === fold(last)), next = parts[(i + 1) % parts.length];
    castList().then(cs => { const c = cs.find(x => fold(firstName(x.nome)) === fold(firstName(next))), e = elOfC(c);
      const t = el("div", "alf-turn"); t.style.setProperty("--c", e.c);
      t.innerHTML = `${c ? `<img src="${esc(imgOf(c, 90, 90))}" alt="" referrerpolicy="no-referrer">` : `<span class="tdot"></span>`}<span>Tocca a <b>${esc(next)}</b></span><small>${parts.map(p => `<i class="${fold(firstName(p)) === fold(firstName(next)) ? "on" : ""}">${esc(firstName(p))}</i>`).join("")}</small>`;
      const w = $("#alf-th .wrap"); if (w) w.appendChild(t); });
  }
  /* j/k per saltare tra i post */
  addEventListener("keydown", e => {
    if (e.target.matches("input,textarea,select,[contenteditable]") || e.metaKey || e.ctrlKey || e.altKey || !/^[jk]$/.test(e.key)) return;
    const ps = $$(".topic li.post"), y = scrollY + 90, i = ps.findIndex(p => p.getBoundingClientRect().top + scrollY > y + 4);
    const tgt = e.key === "j" ? ps[i < 0 ? ps.length - 1 : i] : ps[Math.max(0, (i < 0 ? ps.length : i) - 2)];
    if (tgt) scrollTo({ top: tgt.getBoundingClientRect().top + scrollY - 80, behavior: reduce ? "auto" : "smooth" });
  });
}

/* ---------- scrivere: tag, bozze, conteggio ---------- */
function composerPlus() {
  const ta = $("textarea[name=Post]"); if (!ta || $("#alf-comp2")) return;
  const code = String(param("CODE") || ""), key = "draft:" + [fid() || (($("input[name=f]") || {}).value || ""), param("t") || "", code === "08" ? "e" + (param("p") || "") : "n"].join(":");
  const box = el("div", "alf alf-comp2"); box.id = "alf-comp2";
  const T = [["sms", "Telefono", "[sms:Nome]", "[/sms]", "phone"], ["lettera", "Lettera", "[lettera:Mittente]", "[/lettera]", "feather"], ["pensiero", "Pensiero", "[pensiero]", "[/pensiero]", "eye"], ["ricordo", "Ricordo", "[ricordo:Quando]", "[/ricordo]", "mem"], ["png", "PNG", "[png:Nome]", "[/png]", "npc"], ["incanto", "Incanto", "[incanto:Nome]", "[/incanto]", "spark"], ["nota", "Fuori gioco", "[nota]", "[/nota]", "chat"], ["musica", "Musica", "[musica:Titolo - Artista]", "", "note"]];
  box.innerHTML = `<div class="c2-tags"><span class="c2-k">Racconta con</span>${T.map(([k, n, , , ic]) => `<button type="button" data-tag="${k}" title="${n}">${ico(ic, 16)}<span>${n}</span></button>`).join("")}<a class="c2-help" href="/?pag=guida" target="_blank" rel="noopener">Come si usano?</a></div>
    <div class="c2-bar"><span id="c2-cnt">0 parole</span><span id="c2-save" class="muted"></span><span class="c2-spacer"></span><span class="muted small">Ctrl+Invio per inviare</span></div>`;
  const comp = $("#alf-comp"); (comp || ta).parentNode.insertBefore(box, comp ? comp.nextSibling : ta);
  const cnt = $("#c2-cnt", box), sv = $("#c2-save", box);
  const count = () => { const w = (ta.value.replace(/\[[^\]]*\]/g, " ").match(/\S+/g) || []).length; cnt.textContent = `${w} ${w === 1 ? "parola" : "parole"} · ${ta.value.length} caratteri`; };
  let tmr = 0; const save = () => { clearTimeout(tmr); tmr = setTimeout(() => { if (ta.value.trim().length > 20) { ls(key, { v: ta.value, at: Date.now(), title: ($("input[name=TopicTitle]") || {}).value || "" }); sv.textContent = "Bozza salvata"; } }, 700); };
  ta.addEventListener("input", () => { count(); save(); }); count();
  box.addEventListener("click", e => { const b = e.target.closest("[data-tag]"); if (!b) return; const t = T.find(x => x[0] === b.dataset.tag), s = ta.selectionStart, en = ta.selectionEnd, sel = ta.value.slice(s, en) || (t[3] ? "testo" : "");
    ta.value = ta.value.slice(0, s) + t[2] + sel + t[3] + ta.value.slice(en); ta.focus(); const a = s + t[2].length; ta.setSelectionRange(a, a + sel.length); count(); save(); });
  ta.addEventListener("keydown", e => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { const f = ta.form, b = f && (f.querySelector("input[name=submit_post], input[type=submit][name=submit], input[type=submit]")); if (b) { e.preventDefault(); b.click(); } } });
  if (ta.form) ta.form.addEventListener("submit", () => ls(key, null));
  /* la scheda dal creatore */
  const sd = ls("sheet-draft");
  if (sd && code === "00" && (fid() === SEC.revisione || (($("input[name=f]") || {}).value) === SEC.revisione) && !ta.value.trim() && Date.now() - sd.at < 864e5) {
    ta.value = sd.body; const ti = $("input[name=TopicTitle]"), de = $("input[name=TopicDesc]"); if (ti && !ti.value) ti.value = sd.title; if (de && !de.value) de.value = sd.desc; ls("sheet-draft", null); count();
    toast("La scheda è pronta", "L'ho compilata dal creatore: controlla e pubblica.");
  } else {
    const dr = ls(key);
    if (dr && dr.v && !ta.value.trim() && Date.now() - dr.at < 14 * 864e5) {
      const n = el("div", "alf alf-draft"); n.innerHTML = `<span>${ico("pen", 16)}Hai una bozza di ${esc(ago(dr.at) || "poco fa")} (${(dr.v.match(/\S+/g) || []).length} parole).</span><button type="button" data-d="1">Riprendila</button><button type="button" data-d="0">Scartala</button>`;
      box.parentNode.insertBefore(n, box);
      n.addEventListener("click", e => { const b = e.target.closest("[data-d]"); if (!b) return; if (b.dataset.d === "1") { ta.value = dr.v; const ti = $("input[name=TopicTitle]"); if (ti && !ti.value && dr.title) ti.value = dr.title; count(); } else ls(key, null); n.remove(); });
    }
  }
}

/* ---------- il menu Altro ---------- */
const MORE = [["Il gioco", [["Episodi", "/?pag=episodi", "play"], ["La mappa", "/?pag=mappa", "pin"], ["Legami", "/?pag=legami", "link"], ["Cronologia", "/?pag=cronologia", "clock"], ["Il Sussurro", "/?pag=sussurri", "eye"]]],
  ["Per giocare", [["Primi passi", "/?pag=guida", "book"], ["Crea il personaggio", "/?pag=crea", "pen"], ["Il cast", "/?pag=cast", "user"], ["Discussioni attive", "/?act=Search&CODE=getactive", "chat"]]],
  ["La scuola", [["La Presidenza", "/?pag=staff", "shield"], ["Il registro", "/?act=Members", "list"], ["Al castello adesso", "/?act=Online", "spark"], ["Cerca", "/?act=Search", "search"]]]];
function navMore() {
  const nav = $("#alf-top .nav"); if (!nav || $("#nav-more")) return;
  const m = el("div", "nav-more"); m.id = "nav-more";
  m.innerHTML = `<button type="button" aria-expanded="false" aria-haspopup="true">Altro<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg></button><div class="nm-pop" role="menu">${MORE.map(([h, ls2]) => `<div><h4>${h}</h4>${ls2.map(([n, u, ic]) => `<a href="${u}" role="menuitem">${ico(ic, 16)}${n}</a>`).join("")}</div>`).join("")}</div>`;
  nav.appendChild(m);
  const tools = $("#alf-top .tools");
  if (tools && !$("#m-menu")) { const b = el("button", "tb m-menu", ico("list", 20)); b.id = "m-menu"; b.setAttribute("aria-label", "Menu"); tools.insertBefore(b, tools.firstChild);
    b.onclick = () => openPopRaw("Alfea", `<div class="mm">${[["Principale", NAV.map(([k, n, h]) => [n, h, "grid"])]].concat(MORE).map(([h, l]) => `<div><h4>${h}</h4>${l.map(([n, u, ic]) => `<a href="${u}">${ico(ic, 16)}${n}</a>`).join("")}</div>`).join("")}</div>`, b); }
  const btn = $("button", m), setO = o => { m.classList.toggle("open", o); btn.setAttribute("aria-expanded", o); };
  btn.onclick = e => { e.stopPropagation(); setO(!m.classList.contains("open")); };
  d.addEventListener("click", e => { if (!e.target.closest("#nav-more")) setO(false); });
  addEventListener("keydown", e => { if (e.key === "Escape") setO(false); });
  const pg = param("pag"), a = ACT();
  if (MORE.some(([, l]) => l.some(([, u]) => (pg && u === "/?pag=" + pg) || (a && u.toLowerCase().indexOf("act=" + a) > -1 && !pg)))) btn.classList.add("on");
}

/* ---------- clic sparsi: colore dal piede, torna su, link fuori dal dominio ---------- */
function extraDelegate() {
  d.addEventListener("click", e => {
    const s = e.target.closest("[data-setel]"); if (s) { setEl(s.dataset.setel); sset("el", s.dataset.setel); renderMine(); toast("Colore cambiato", "Ora Alfea ha il colore di " + EL[s.dataset.setel].n + ".", null, s.dataset.setel); return; }
    if (e.target.closest("[data-top]")) { scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }); return; }
    const sp = e.target.closest(".spoiler"); if (sp && !e.target.closest("a")) sp.classList.toggle("open");
    if (OFFSITE) { const a = e.target.closest("a[href^='/']"); if (a && a.closest(".alf")) { e.preventDefault(); location.href = HOMEURL + a.getAttribute("href"); } }
  }, true);
  if (OFFSITE) { const fix = () => $$(".alf a[href^='/']").forEach(a => a.setAttribute("href", HOMEURL + a.getAttribute("href"))); fix(); setTimeout(fix, 1500); }
}

/* ================= AVVIO ================= */
function delegate() {
  d.addEventListener("click", e => {
    const r = e.target.closest("[data-rail]");
    if (r) { const rail = d.getElementById(r.dataset.rail); if (rail) rail.scrollBy({ left: +r.dataset.d * Math.max(260, rail.clientWidth * .8), behavior: reduce ? "auto" : "smooth" }); return; }
    const dt = e.target.closest("[data-det]");
    if (dt && !e.metaKey && !e.ctrlKey && !e.shiftKey) { e.preventDefault(); openDet(dt.dataset.det); }
  });
  addEventListener("keydown", e => {
    if (e.key === "Escape") { if ($("#sigla") && !$("#sigla").hidden) sigClose(); else if ($("#alf-pop") && !$("#alf-pop").hidden) closePop(); else if ($("#alf-det") && !$("#alf-det").hidden) closeDet(); else if ($("#soglia") && !$("#soglia").hidden) closeSoglia(); return; }
    if (e.target.matches("input,textarea,select") || e.key.length !== 1) return;
    KB = (KB + e.key.toLowerCase()).slice(-6);
    if (KB === "sangue" && sget("vespro") !== "1") { sset("vespro", "1"); setEl("sangue"); if ($("#factions")) renderFactions(homeCfg()); toast("Hai pronunciato la parola proibita", "La Congrega del Vespro ti ha notato.", null, "sangue"); }
  });
}
let KB = "";
function start() {
  if (H.classList.contains("alf-started")) return; H.classList.add("alf-started");
  if (H.classList.contains("alf-locked")) return;
  defs();
  const saved = sget("el"); setEl(saved && EL[saved] && (saved !== "sangue" || sget("vespro") === "1") ? saved : "");
  safe(topbar, "topbar"); safe(statusPill, "status"); delegate();
  const id = bodyId(), isErr = d.body.classList.contains("error");
  if (isErr) safe(errorPage, "error");
  else if (pages && safe(pages, "pages")) {}
  else if (id === "board") { safe(home, "home"); safe(homeStats, "stats"); }
  else if (id === "forum") safe(section, "section");
  else if (id === "topic") { safe(topic, "topic"); safe(topicPlus, "topic+"); }
  else if (id === "profile") safe(profilePage, "profile");
  else if (id === "members") safe(membersPage, "members");
  else if (id === "online") safe(onlinePage, "online");
  else if (id === "search") { if (!safe(searchPage, "search")) safe(topicListPage, "list"); }
  else if (id === "msg" || id === "user") safe(cpPage, "cp");
  else safe(authPage, "auth");
  if (!isErr && !H.classList.contains("alf-has-head") && id !== "board" && id !== "forum" && id !== "topic") safe(errorPage, "error2");
  safe(postHead, "posthead");
  safe(composer, "composer"); safe(composerPlus, "composer+");
  safe(renderMine, "mine"); safe(navMore, "more"); safe(footer, "foot"); safe(extraDelegate, "clicks");
  H.classList.add("alf-ready");
  if (!sget("seen") && !isGuest() && id === "board" && !isErr) setTimeout(openSoglia, 300);
}
if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", start); else start();

})();
