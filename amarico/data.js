// Contenuti del corso. Ogni voce è [latino, fidel, italiano].
// Gli id salvati nei progressi dipendono dalla posizione: aggiungi voci solo in fondo a ogni elenco, e unità solo in fondo.
const U=[
{t:'Saluti',d:'Ciao, grazie, come stai',tip:['In amarico si cambia parola se parli a un uomo o a una donna: <b>näh</b> a lui, <b>näsh</b> a lei. La <b>h</b> e la <b>sh</b> finali tornano spesso con lo stesso ruolo.','Come leggere: <b>ä</b> sta tra “a” ed “e”; <b>ə</b> è una vocale brevissima; <b>ñ</b> è “gn” di gnomo; <b>sh</b> è “sc” di sci; <b>ch</b> è “c” di ciao; <b>j</b> è “g” di gelato; la <b>h</b> si sente.'],
w:[['sälam','ሰላም','ciao, pace'],['dähna','ደህና','bene'],['amäsäggənallähu','አመሰግናለሁ','grazie'],['awo','አዎ','sì'],['ay','አይ','no'],['əshi','እሺ','va bene, ok'],['yəqərta','ይቅርታ','scusa'],['chaw','ቻው','ciao (quando vai via)'],['əbakəh','እባክህ','per favore (a un uomo)'],['əbakəsh','እባክሽ','per favore (a una donna)']],
s:[['dähna näñ','ደህና ነኝ','sto bene'],['əndet näh?','እንዴት ነህ?','come stai? (a un uomo)'],['əndet näsh?','እንዴት ነሽ?','come stai? (a una donna)'],['dähna näñ, amäsäggənallähu','ደህና ነኝ፣ አመሰግናለሁ','sto bene, grazie'],['dähna hun','ደህና ሁን','arrivederci (a un uomo)'],['dähna huñi','ደህና ሁኚ','arrivederci (a una donna)']]},
{t:'Io e tu',d:'Presentarti',tip:['Il verbo va <b>alla fine</b>: “səme Marko näw” è, parola per parola, “nome-mio Marco è”.','Essere: əne <b>näñ</b> (io sono), antä <b>näh</b>, anchi <b>näsh</b>, əssu <b>näw</b>, əsswa <b>nat</b>, əñña <b>nän</b>, ənnässu <b>nachäw</b>.'],
w:[['əne','እኔ','io'],['antä','አንተ','tu (uomo)'],['anchi','አንቺ','tu (donna)'],['səm','ስም','nome'],['man','ማን','chi'],['əssu','እሱ','lui'],['əsswa','እሷ','lei'],['tämari','ተማሪ','studente'],['gwaddäñña','ጓደኛ','amico'],['əñña','እኛ','noi'],['ənnässu','እነሱ','loro'],['ṭaliyan','ጣሊያን','Italia'],['ityoppya','ኢትዮጵያ','Etiopia'],['ṭaliyanawi','ጣሊያናዊ','italiano (persona)']],
s:[['səme Marko näw','ስሜ ማርኮ ነው','mi chiamo Marco'],['səməh man näw?','ስምህ ማን ነው?','come ti chiami? (a un uomo)'],['əne tämari näñ','እኔ ተማሪ ነኝ','io sono studente'],['səməsh man näw?','ስምሽ ማን ነው?','come ti chiami? (a una donna)'],['əssu gwaddäññaye näw','እሱ ጓደኛዬ ነው','lui è il mio amico'],['əne ṭaliyanawi näñ','እኔ ጣሊያናዊ ነኝ','io sono italiano']]},
{t:'Famiglia',d:'Madre, padre, i miei',tip:['“Mio” è una coda: abbat → abbat<b>e</b> (mio padre). Dopo una vocale diventa <b>-ye</b>: gwaddäñña → gwaddäñña<b>ye</b>.','“Ho” si dice <b>alläñ</b>, “non ho” <b>yälläñəm</b>: alla lettera “c’è a me”, “non c’è a me”.'],
w:[['ənnat','እናት','madre'],['abbat','አባት','padre'],['wändəmm','ወንድም','fratello'],['əhət','እህት','sorella'],['ləj','ልጅ','bambino, figlio'],['set','ሴት','donna'],['wänd','ወንድ','uomo, maschio'],['bal','ባል','marito'],['mist','ሚስት','moglie'],['ayat','አያት','nonno, nonna'],['betäsäb','ቤተሰብ','famiglia'],['bet','ቤት','casa']],
s:[['ənnate dähna nat','እናቴ ደህና ናት','mia madre sta bene'],['yəh abbate näw','ይህ አባቴ ነው','questo è mio padre'],['wändəmm alläñ','ወንድም አለኝ','ho un fratello'],['əhət yälläñəm','እህት የለኝም','non ho sorelle'],['yəhəch əhəte nat','ይህች እህቴ ናት','questa è mia sorella'],['betäsäbe təlləq näw','ቤተሰቤ ትልቅ ነው','la mia famiglia è grande']]},
{t:'A tavola',d:'Cibo e caffè',tip:['Per ordinare basta dire la cosa e poi <b>əfälləgallähu</b>, “voglio”: qui non suona scortese.','L’Etiopia è la patria del caffè arabica. Lo si prepara nella <b>jebena</b>, la caffettiera di terracotta che ti accompagna in questa app.'],
w:[['wəha','ውሃ','acqua'],['bunna','ቡና','caffè'],['shay','ሻይ','tè'],['dabbo','ዳቦ','pane'],['ənjära','እንጀራ','injera'],['məgəb','ምግብ','cibo'],['wätät','ወተት','latte'],['səga','ስጋ','carne'],['asa','ዓሣ','pesce'],['ənqulal','እንቁላል','uovo'],['səkwar','ስኳር','zucchero'],["ch'äw",'ጨው','sale'],['fərafre','ፍራፍሬ','frutta'],['muz','ሙዝ','banana']],
s:[['bunna əfälləgallähu','ቡና እፈልጋለሁ','voglio un caffè'],['dabbo allä?','ዳቦ አለ?','c’è del pane?'],['ənjära əwäddallähu','እንጀራ እወዳለሁ','mi piace l’injera'],['səga albälam','ስጋ አልበላም','non mangio carne'],['yalä səkwar','ያለ ስኳር','senza zucchero'],["məgəbu ṭafach' näw",'ምግቡ ጣፋጭ ነው','il cibo è delizioso']]},
{t:'Numeri e prezzi',d:'Contare e comprare',tip:['Da 11 in poi si compone: <b>asra and</b> (11), <b>asra hulätt</b> (12), <b>haya and</b> (21).','Il <b>birr</b> è la moneta etiope. Esistono anche cifre tradizionali: <span class="am">፩ ፪ ፫ ፬ ፭</span> sono 1, 2, 3, 4, 5. Nella vita di tutti i giorni si usano le nostre.'],
w:[['and','አንድ','uno'],['hulätt','ሁለት','due'],['sost','ሶስት','tre'],['aratt','አራት','quattro'],['amməst','አምስት','cinque'],['səddəst','ስድስት','sei (6)'],['säbatt','ሰባት','sette'],['səmmənt','ስምንት','otto'],['zäṭäñ','ዘጠኝ','nove'],['assər','አስር','dieci'],['haya','ሃያ','venti'],['hamsa','ሃምሳ','cinquanta'],['mäto','መቶ','cento'],['shi','ሺህ','mille']],
s:[['sənt näw?','ስንት ነው?','quanto costa?'],['and shay əfälləgallähu','አንድ ሻይ እፈልጋለሁ','voglio un tè'],['hulätt bunna əfälləgallähu','ሁለት ቡና እፈልጋለሁ','voglio due caffè'],['wədd näw','ውድ ነው','è caro'],['rəkash näw','ርካሽ ነው','è economico'],['wagaw mäto bərr näw','ዋጋው መቶ ብር ነው','il prezzo è cento birr']]},
{t:'In città',d:'Chiedere la strada',tip:['L’articolo “il” è una coda: hotel → hotel<b>u</b>; dopo vocale <b>-w</b>: gäbäya → gäbäya<b>w</b>.','<b>wädä</b> vuol dire “verso”: wädä gäbäya, “al mercato”. E riconoscerai <b>mäkina</b>: viene dall’italiano “macchina”.'],
w:[['yät','የት','dove'],['əzzih','እዚህ','qui'],['əzziya','እዚያ','là'],['qäñ','ቀኝ','destra'],['gəra','ግራ','sinistra'],['mängäd','መንገድ','strada'],['kätäma','ከተማ','città'],['gäbäya','ገበያ','mercato'],['suq','ሱቅ','negozio'],['mäkina','መኪና','automobile'],['taksi','ታክሲ','taxi'],['hotel','ሆቴል','albergo'],['hospital','ሆስፒታል','ospedale'],['shənt bet','ሽንት ቤት','bagno']],
s:[['shənt bet yät näw?','ሽንት ቤት የት ነው?','dov’è il bagno?'],['hotelu yät näw?','ሆቴሉ የት ነው?','dov’è l’albergo?'],['gäbäyaw əzzih näw','ገበያው እዚህ ነው','il mercato è qui'],['wädä qäñ','ወደ ቀኝ','a destra'],['taksi əfälləgallähu','ታክሲ እፈልጋለሁ','voglio un taxi'],['wädä gäbäya əhedallähu','ወደ ገበያ እሄዳለሁ','vado al mercato']]},
{t:'Il tempo',d:'Oggi, domani, i giorni',tip:['Attento agli appuntamenti: l’ora etiope parte dall’alba, circa sei ore di differenza. Le nostre 7 del mattino sono l’<b>una</b>, mezzogiorno sono le <b>sei</b>.','Il calendario etiope ha 13 mesi e l’anno è 7 o 8 indietro rispetto al nostro. Il capodanno cade l’11 settembre (il 12 prima di un bisestile).'],
w:[['zare','ዛሬ','oggi'],['nägä','ነገ','domani'],['tənant','ትናንት','ieri'],['ahun','አሁን','adesso'],['ṭäwat','ጠዋት','mattina'],['mata','ማታ','sera'],['qän','ቀን','giorno'],['sammənt','ሳምንት','settimana'],['wär','ወር','mese'],['amät','ዓመት','anno'],['säñño','ሰኞ','lunedì'],['maksäñño','ማክሰኞ','martedì'],['räbu','ረቡዕ','mercoledì'],['hamus','ሐሙስ','giovedì'],['arb','ዓርብ','venerdì'],['qədame','ቅዳሜ','sabato'],['əhud','እሁድ','domenica']],
s:[['zare säñño näw','ዛሬ ሰኞ ነው','oggi è lunedì'],['nägä əmäṭallähu','ነገ እመጣለሁ','domani vengo'],['ahun əhedallähu','አሁን እሄዳለሁ','adesso vado'],['sənt säat näw?','ስንት ሰዓት ነው?','che ore sono?'],['dähna ədär','ደህና እደር','buonanotte (a un uomo)'],['dähna ədäri','ደህና እደሪ','buonanotte (a una donna)']]},
{t:'Verbi utili',d:'Vado, mangio, capisco',tip:['Il presente con “io” ha una cornice fissa: <b>ə-…-allähu</b>. Dentro c’è il verbo: ə-<b>hed</b>-allähu, vado; ə-<b>bäl</b>-allähu, mangio.','Per dire di no la cornice diventa <b>al-…-əm</b>: awqallähu (so) → <b>al</b>awq<b>əm</b> (non so).'],
w:[['əhedallähu','እሄዳለሁ','vado'],['əmäṭallähu','እመጣለሁ','vengo'],['əbälallähu','እበላለሁ','mangio'],['əṭäṭṭallähu','እጠጣለሁ','bevo'],['əfälləgallähu','እፈልጋለሁ','voglio'],['əwäddallähu','እወዳለሁ','amo, mi piace'],['awqallähu','አውቃለሁ','so'],['alawqəm','አላውቅም','non so'],['əsärallähu','እሰራለሁ','io lavoro'],['əmmarallähu','እማራለሁ','imparo, studio'],['ənnaggärallähu','እናገራለሁ','parlo'],['gäbbañ','ገባኝ','ho capito'],['algäbbañəm','አልገባኝም','non ho capito'],['amarəñña','አማርኛ','amarico (la lingua)']],
s:[['bunna əṭäṭṭallähu','ቡና እጠጣለሁ','bevo caffè'],['zare əsärallähu','ዛሬ እሰራለሁ','oggi lavoro'],['amarəñña əmmarallähu','አማርኛ እማራለሁ','imparo l’amarico'],['amarəñña əwäddallähu','አማርኛ እወዳለሁ','mi piace l’amarico'],['yəqərta, algäbbañəm','ይቅርታ፣ አልገባኝም','scusa, non ho capito'],['amarəñña tənnəsh ənnaggärallähu','አማርኛ ትንሽ እናገራለሁ','parlo un po’ di amarico']]},
{t:'Descrivere',d:'Aggettivi e colori',tip:['L’aggettivo sta <b>prima</b> del nome: <b>addis mäkina</b>, “auto nuova”.','Ora sai leggere una capitale: <b>Addis Abäba</b> vuol dire “nuovo fiore”.'],
w:[['təlləq','ትልቅ','grande'],['tənnəsh','ትንሽ','piccolo, un po’'],['ṭəru','ጥሩ','buono'],['mäṭfo','መጥፎ','cattivo'],['qonjo','ቆንጆ','bello, bella'],['bäṭam','በጣም','molto'],['addis','አዲስ','nuovo'],['aroge','አሮጌ','vecchio (di cose)'],['muq','ሙቅ','caldo'],['qäzqazza','ቀዝቃዛ','freddo'],['abäba','አበባ','fiore'],['qäyy','ቀይ','rosso'],["näch'",'ነጭ','bianco'],['ṭəqur','ጥቁር','nero'],["bich'a",'ቢጫ','giallo'],['arängwade','አረንጓዴ','verde'],['sämayawi','ሰማያዊ','blu, azzurro']],
s:[['bäṭam ṭəru näw','በጣም ጥሩ ነው','è molto buono'],['betu təlləq näw','ቤቱ ትልቅ ነው','la casa è grande'],['bunnaw muq näw','ቡናው ሙቅ ነው','il caffè è caldo'],['addis mäkina alläñ','አዲስ መኪና አለኝ','ho un’auto nuova'],['qonjo näsh','ቆንጆ ነሽ','sei bella'],["abäbaw näch' näw",'አበባው ነጭ ነው','il fiore è bianco']]},
{t:'Come mi sento',d:'Bisogni, aiuto, affetto',tip:['Fame, sete e stanchezza finiscono in <b>-oñall</b>: è qualcosa che “ti ha preso”. rəb<b>oñall</b>, ho fame; däkm<b>oñall</b>, sono stanco.','“Ti amo” cambia con chi ascolta: əwäddə<b>h</b>allähu a un uomo, əwäddə<b>sh</b>allähu a una donna.'],
w:[['rəboñall','ርቦኛል','ho fame'],['ṭämtoñall','ጠምቶኛል','ho sete'],['däkmoñall','ደክሞኛል','sono stanco'],['ammoñall','አሞኛል','sto male'],['bärdoñall','በርዶኛል','ho freddo'],['ərdata','እርዳታ','aiuto'],['hakim','ሐኪም','medico'],['mädhanit','መድሃኒት','medicina'],['polis','ፖሊስ','polizia'],['mən','ምን','che cosa'],['əwäddəhallähu','እወድሃለሁ','ti amo (a un uomo)'],['əwäddəshallähu','እወድሻለሁ','ti amo (a una donna)']],
s:[['däss bəloñall','ደስ ብሎኛል','sono contento'],['hakim əfälləgallähu','ሐኪም እፈልጋለሁ','ho bisogno di un medico'],['chəggər yälläm','ችግር የለም','nessun problema'],['ərdata əfälləgallähu','እርዳታ እፈልጋለሁ','ho bisogno di aiuto'],['rasen yammäñall','ራሴን ያመኛል','mi fa male la testa'],['bäṭam däkmoñall','በጣም ደክሞኛል','sono molto stanco']]}
];
// Unità 10-19, in forma compatta: latino|fidel|italiano
const P=s=>s.trim().split('\n').map(l=>l.trim().split('|'));
U.push(
{t:'Da dove vieni',d:'Paese, lingua, lavoro',tip:['<b>kä-</b> attaccato al nome vuol dire “da”: Ṭaliyan → <b>kä</b>ṭaliyan, “dall’Italia”.','Per i nomi delle lingue si aggiunge <b>-əñña</b>: amar<b>əñña</b>, ənglizəñña, ṭaliyanəñña.'],
w:P(`agär|አገር|paese, nazione
säw|ሰው|persona
səra|ሥራ|il lavoro
qwanqwa|ቋንቋ|lingua
ityoppyawi|ኢትዮጵያዊ|etiope (uomo)
ityoppyawit|ኢትዮጵያዊት|etiope (donna)
mämhər|መምህር|insegnante
ənglizəñña|እንግሊዝኛ|inglese (la lingua)
səlk|ስልክ|telefono
rom|ሮም|Roma
əngəda|እንግዳ|ospite
ṭaliyanəñña|ጣሊያንኛ|italiano (la lingua)
shufer|ሹፌር|autista
quṭər|ቁጥር|numero
ədme|ዕድሜ|età`),
s:P(`käyät näh?|ከየት ነህ?|di dove sei? (a un uomo)
käyät näsh?|ከየት ነሽ?|di dove sei? (a una donna)
käṭaliyan näñ|ከጣሊያን ነኝ|vengo dall’Italia
mämhər näñ|መምህር ነኝ|faccio l’insegnante
sərah məndən näw?|ሥራህ ምንድን ነው?|che lavoro fai? (a un uomo)
sərash məndən näw?|ሥራሽ ምንድን ነው?|che lavoro fai? (a una donna)
ənglizəñña təchəlalläh?|እንግሊዝኛ ትችላለህ?|sai l’inglese? (a un uomo)
səlk quṭərəh sənt näw?|ስልክ ቁጥርህ ስንት ነው?|qual è il tuo numero? (a un uomo)`)},
{t:'Casa e cose',d:'Dov’è, che cos’è, di chi è',tip:['Per dire dove, la posizione va <b>dopo</b> la cosa: ṭäräppeza <b>lay</b>, “sul tavolo”; borsa <b>wəsṭ</b>, “nella borsa”.','“Mio”, da solo, è <b>yäne</b>: yəh yäne näw, “questo è mio”. E <b>borsa</b> è proprio la parola italiana.'],
w:P(`kəfəl|ክፍል|stanza
qulf|ቁልፍ|chiave
borsa|ቦርሳ|borsa
bärr|በር|porta
ṭäräppeza|ጠረጴዛ|tavolo
wänbär|ወንበር|sedia
gänzäb|ገንዘብ|soldi
alga|አልጋ|letto
mäskot|መስኮት|finestra
mäts'haf|መጽሐፍ|libro
ləbs|ልብስ|vestiti
ch'amma|ጫማ|scarpe
mäbrat|መብራት|luce
wäṭ bet|ወጥ ቤት|cucina
samuna|ሳሙና|sapone
foṭa|ፎጣ|asciugamano
wəshsha|ውሻ|cane
dəmmät|ድመት|gatto`),
s:P(`yəh məndən näw?|ይህ ምንድን ነው?|che cos’è questo?
qulfu yät näw?|ቁልፉ የት ነው?|dov’è la chiave?
ṭäräppeza lay näw|ጠረጴዛ ላይ ነው|è sul tavolo
yəh yäne näw|ይህ የኔ ነው|questo è mio
mäbrat yälläm|መብራት የለም|non c’è luce
kəflu tənnəsh näw|ክፍሉ ትንሽ ነው|la stanza è piccola
borsaye wəsṭ näw|ቦርሳዬ ውስጥ ነው|è nella mia borsa
gänzäb yälläñəm|ገንዘብ የለኝም|non ho soldi`)},
{t:'Al ristorante',d:'Ordinare e pagare',tip:['<b>yalä</b> vuol dire “senza” e va prima: yalä bärbärre, “senza peperoncino”. Utile: la cucina etiope è piccante.','Per “tu vuoi” cambia la cornice: <b>tə</b>fälləg<b>alläh</b> a un uomo, <b>tə</b>fälləg<b>iyalläsh</b> a una donna.'],
w:P(`məgəb bet|ምግብ ቤት|ristorante
menu|ሜኑ|menù
hisab|ሒሳብ|conto
məsa|ምሳ|pranzo
wäṭ|ወጥ|stufato, sugo
shəro|ሽሮ|crema di ceci
bärbärre|በርበሬ|peperoncino
bira|ቢራ|birra
makiyato|ማኪያቶ|caffè macchiato
qurs|ቁርስ|colazione
doro|ዶሮ|pollo
ch'əmmaqi|ጭማቂ|succo
wäyn|ወይን|vino
ruz|ሩዝ|riso
ərat|እራት|cena
dənnəch|ድንች|patata
shənkurt|ሽንኩርት|cipolla
timatim|ቲማቲም|pomodoro
qəbe|ቅቤ|burro
mar|ማር|miele`),
s:P(`mən təfälləgalläh?|ምን ትፈልጋለህ?|che cosa vuoi? (a un uomo)
mən təfälləgiyalläsh?|ምን ትፈልጊያለሽ?|che cosa vuoi? (a una donna)
hisab əbakəh|ሒሳብ እባክህ|il conto, per favore (a un uomo)
yalä bärbärre|ያለ በርበሬ|senza peperoncino
yaqaṭṭəlal?|ያቃጥላል?|è piccante?
bäṭam yəṭafṭal|በጣም ይጣፍጣል|è buonissimo
yalä wätät|ያለ ወተት|senza latte
ṭägəbbeyallähu|ጠግቤያለሁ|sono sazio`)},
{t:'Al mercato',d:'Quanto costa, trattare',tip:['Al mercato si tratta. La frase chiave è <b>tənnəsh qännəs</b>, “abbassa un po’”.','Le decine: haya 20, sälasa 30, arba 40, hamsa 50, səlsa 60, säba 70, sämanya 80, zäṭäna 90. Poi si attacca l’unità: <b>arba amməst</b>, 45.'],
w:P(`waga|ዋጋ|prezzo
kilo|ኪሎ|chilo
gəmmash|ግማሽ|metà
mäls|መልስ|resto, risposta
arba|አርባ|quaranta
lomi|ሎሚ|limone
wədd|ውድ|caro, costoso
rəkash|ርካሽ|economico
lela|ሌላ|altro
bərtukan|ብርቱካን|arancia
shämiz|ሸሚዝ|camicia
sälasa|ሰላሳ|trenta
səlsa|ስልሳ|sessanta
mango|ማንጎ|mango
surri|ሱሪ|pantaloni
qämis|ቀሚስ|abito da donna
säba|ሰባ|settanta
sämanya|ሰማንያ|ottanta
zäṭäna|ዘጠና|novanta`),
s:P(`wagaw sənt näw?|ዋጋው ስንት ነው?|qual è il prezzo?
bäṭam wədd näw|በጣም ውድ ነው|è molto caro
yəhən əfälləgallähu|ይህን እፈልጋለሁ|voglio questo
tənnəsh qännəs|ትንሽ ቀንስ|abbassa un po’ (a un uomo)
tənnəsh qännəshi|ትንሽ ቀንሺ|abbassa un po’ (a una donna)
gəmmash kilo|ግማሽ ኪሎ|mezzo chilo
lela allä?|ሌላ አለ?|ce n’è un altro?
alfälləgəm|አልፈልግም|non lo voglio`)},
{t:'In viaggio',d:'Taxi, aeroporto, indicazioni',tip:['Per dare ordini a un uomo si usa la forma nuda: <b>hid</b>, vai; <b>aqum</b>, fermati. A una donna l’ultima consonante si ammorbidisce: <b>hiji</b>, <b>aqumi</b>.','<b>ruq</b> è lontano, <b>qərb</b> è vicino. In città ci si orienta con chiese, ponti e rotonde più che con i nomi delle vie.'],
w:P(`ruq|ሩቅ|lontano
qərb|ቅርብ|vicino
qäṭṭəta|ቀጥታ|dritto
ayyär maräfiya|አየር ማረፊያ|aeroporto
shanṭa|ሻንጣ|valigia
tiket|ቲኬት|biglietto
awtobus|አውቶቡስ|autobus
babur|ባቡር|treno
pasport|ፓስፖርት|passaporto
bank|ባንክ|banca
karta|ካርታ|mappa
dəldəy|ድልድይ|ponte
betä krəstiyan|ቤተ ክርስቲያን|chiesa
mäsgid|መስጊድ|moschea
tärara|ተራራ|montagna
hayq|ሐይቅ|lago
wänz|ወንዝ|fiume
sämen|ሰሜን|nord
däbub|ደቡብ|sud`),
s:P(`ruq näw?|ሩቅ ነው?|è lontano?
qäṭṭəta hid|ቀጥታ ሂድ|vai dritto (a un uomo)
qäṭṭəta hiji|ቀጥታ ሂጂ|vai dritto (a una donna)
wädä gəra|ወደ ግራ|a sinistra
əzzih aqum|እዚህ አቁም|fermati qui (a un uomo)
wädä ayyär maräfiya|ወደ አየር ማረፊያ|all’aeroporto
mängäd ṭäffañ|መንገድ ጠፋኝ|mi sono perso
tiket əfälləgallähu|ቲኬት እፈልጋለሁ|voglio un biglietto`)},
{t:'Tu, lui, lei',d:'I verbi con tutte le persone',tip:['Cambiano l’inizio e la fine: <b>tə</b>…<b>alläh</b> tu (uomo), <b>yə</b>…<b>al</b> lui, <b>tə</b>…<b>alläch</b> lei, <b>ənnə</b>…<b>allän</b> noi, <b>yə</b>…<b>allu</b> loro.','Il soggetto si può togliere, perché lo dice già il verbo. Allenati in <b>Frasi</b>: cambi la persona e vedi cosa si muove.'],
w:P(`təhedalläh|ትሄዳለህ|vai (uomo)
yəhedal|ይሄዳል|lui va
təhedalläch|ትሄዳለች|lei va
ənnəhedallän|እንሄዳለን|noi andiamo
yəhedallu|ይሄዳሉ|loro vanno
təhejiyalläsh|ትሄጂያለሽ|vai (donna)
yəfälləgal|ይፈልጋል|lui vuole
təfälləgalläch|ትፈልጋለች|lei vuole
yəbälal|ይበላል|lui mangia
təṭäṭṭalläch|ትጠጣለች|lei beve
ənnəbälallän|እንበላለን|noi mangiamo
yəsäral|ይሰራል|lui lavora
təsäralläch|ትሰራለች|lei lavora
yəmäṭallu|ይመጣሉ|loro vengono`),
s:P(`wädet təhedalläh?|ወዴት ትሄዳለህ?|dove vai? (a un uomo)
wädet təhejiyalläsh?|ወዴት ትሄጂያለሽ?|dove vai? (a una donna)
mən təṭäṭṭalläh?|ምን ትጠጣለህ?|che cosa bevi? (a un uomo)
əssu bunna yəfälləgal|እሱ ቡና ይፈልጋል|lui vuole un caffè
əsswa hospital təsäralläch|እሷ ሆስፒታል ትሰራለች|lei lavora in ospedale
ənnəhid!|እንሂድ!|dai, andiamo!
ənnəbla!|እንብላ!|dai, mangiamo!`)},
{t:'No e domande',d:'Negare, chiedere perché',tip:['Il no abbraccia il verbo: <b>al</b>…<b>əm</b>. alfälləg<b>əm</b> non voglio, alhed<b>əm</b> non vado. Con tu e lei diventa <b>attə</b>…<b>əm</b>, con lui <b>ay</b>…<b>əm</b>.','“Non essere” ha una parola sua: <b>aydällähum</b> non sono, <b>aydälläm</b> non è. Per fare una domanda basta il tono della voce, come in italiano.'],
w:P(`mäche|መቼ|quando
lämən|ለምን|perché (nelle domande)
alhedəm|አልሄድም|non vado
allä|አለ|c’è
yälläm|የለም|non c’è
əchəlallähu|እችላለሁ|posso, so fare
alchələm|አልችልም|non posso
mənəm|ምንም|niente
yätəññaw|የትኛው|quale
aydälläm|አይደለም|non è
aydällähum|አይደለሁም|non sono
albälam|አልበላም|non mangio
mannəm|ማንም|nessuno
alṭäṭṭam|አልጠጣም|non bevo
almäṭam|አልመጣም|non vengo`),
s:P(`zare alchələm|ዛሬ አልችልም|oggi non posso
mənəm alfälləgəm|ምንም አልፈልግም|non voglio niente
bunna alṭäṭṭam|ቡና አልጠጣም|non bevo caffè
əne tämari aydällähum|እኔ ተማሪ አይደለሁም|non sono studente
mäche təmäṭalläh?|መቼ ትመጣለህ?|quando vieni? (a un uomo)
lämən attəmäṭam?|ለምን አትመጣም?|perché non vieni? (a un uomo)
chəggər allä?|ችግር አለ?|c’è un problema?`)},
{t:'Ieri',d:'Raccontare il passato',tip:['Al passato sparisce la parte davanti e resta la coda: <b>-ku</b> o <b>-hu</b> io, <b>-k</b> o <b>-h</b> tu (uomo), <b>-sh</b> tu (donna), <b>-ä</b> lui, <b>-äch</b> lei.','“Ero” è <b>näbbärku</b>, “era” o “c’era” è <b>näbbär</b>: ṭəru näbbär, “era buono”.'],
w:P(`hedku|ሄድኩ|sono andato
bällahu|በላሁ|ho mangiato
ṭäṭṭahu|ጠጣሁ|ho bevuto
näbbär|ነበር|era, c’era
mäṭṭahu|መጣሁ|sono venuto
hedä|ሄደ|lui è andato
hedäch|ሄደች|lei è andata
gäzzahu|ገዛሁ|ho comprato
ayyähu|አየሁ|ho visto
näbbärku|ነበርኩ|ero
mäṭṭa|መጣ|lui è venuto
bälla|በላ|lui ha mangiato
särrahu|ሰራሁ|ho lavorato
tämarku|ተማርኩ|ho imparato
alhedkum|አልሄድኩም|non sono andato
tənant mata|ትናንት ማታ|ieri sera
balläfäw sammənt|ባለፈው ሳምንት|la settimana scorsa`),
s:P(`tənant wädä gäbäya hedku|ትናንት ወደ ገበያ ሄድኩ|ieri sono andato al mercato
bunna ṭäṭṭahu|ቡና ጠጣሁ|ho bevuto un caffè
ṭəru näbbär|ጥሩ ነበር|era buono
tənant bet näbbärku|ትናንት ቤት ነበርኩ|ieri ero a casa
mən bällah?|ምን በላህ?|che cosa hai mangiato? (a un uomo)
addis ch'amma gäzzahu|አዲስ ጫማ ገዛሁ|ho comprato scarpe nuove
əhəte mäṭṭach|እህቴ መጣች|mia sorella è venuta`)},
{t:'Domani e progetti',d:'Voglio fare, ci vediamo',tip:['Il futuro è facile: si usa il presente. <b>nägä əhedallähu</b>, “domani vado”.','“Voglio + verbo”: metti <b>mä-</b> davanti al verbo e poi əfälləgallähu. <b>mä</b>hed əfälləgallähu, “voglio andare”.'],
w:P(`bähwala|በኋላ|dopo, più tardi
bäfit|በፊት|prima
mähed|መሄድ|andare
mäblat|መብላት|mangiare
mämmar|መማር|imparare
hulgize|ሁልጊዜ|sempre
guzo|ጉዞ|viaggio
andand gize|አንዳንድ ጊዜ|a volte
känägä wädiya|ከነገ ወዲያ|dopodomani
mäṭäṭṭat|መጠጣት|bere
bäal|በዓል|festa
lədät|ልደት|compleanno, nascita
film|ፊልም|film
əqqəd|ዕቅድ|piano, progetto
səbsäba|ስብሰባ|riunione
särg|ሰርግ|matrimonio
əräft|ዕረፍት|riposo, vacanza`),
s:P(`mähed əfälləgallähu|መሄድ እፈልጋለሁ|voglio andare
mämmar əfälləgallähu|መማር እፈልጋለሁ|voglio imparare
nägä ənnəggänañ|ነገ እንገናኝ|ci vediamo domani
bähwala ədäwwəlallähu|በኋላ እደውላለሁ|chiamo più tardi
nägä mən təsäralläh?|ነገ ምን ትሰራለህ?|che cosa fai domani? (a un uomo)
mälkam guzo|መልካም ጉዞ|buon viaggio
mälkam lədät|መልካም ልደት|buon compleanno
mälkam əddəl|መልካም ዕድል|buona fortuna`)},
{t:'Dire la tua',d:'Opinioni e parole che legano',tip:['Con <b>gən</b> (ma), <b>ənna</b> (e), <b>səläzzih</b> (quindi) e <b>məknəyatum</b> (perché) unisci le frasi che già sai.','Due modi di dire “o”: <b>wäyəm</b> nelle affermazioni, <b>wäyəss</b> quando chiedi di scegliere: bunna <b>wäyəss</b> shay?'],
w:P(`ənna|እና|e
gən|ግን|ma, però
wäyəss|ወይስ|o (nelle domande)
wäyəm|ወይም|oppure
qällal|ቀላል|facile
käbbad|ከባድ|difficile, pesante
məknəyatum|ምክንያቱም|perché (nelle risposte)
səläzzih|ስለዚህ|quindi
bəcha|ብቻ|solo, soltanto
əwnät|እውነት|verità
təkəkkəl|ትክክል|giusto, esatto
mənalbat|ምናልባት|forse
hassab|ሐሳብ|idea, pensiero
dägmo|ደግሞ|anche, inoltre
asfällagi|አስፈላጊ|importante, necessario
fəqər|ፍቅር|amore
dässəta|ደስታ|gioia
həywät|ሕይወት|vita`),
s:P(`bunna wäyəss shay?|ቡና ወይስ ሻይ?|caffè o tè?
mən malät näw?|ምን ማለት ነው?|che cosa vuol dire?
bamarəñña mən yəbbalal?|በአማርኛ ምን ይባላል?|come si dice in amarico?
əwnät näw?|እውነት ነው?|è vero?
ṭəru hassab näw|ጥሩ ሐሳብ ነው|è una buona idea
təkəkkəl näh|ትክክል ነህ|hai ragione (a un uomo)
dägməh bäl|ደግመህ በል|ripeti, per favore (a un uomo)
amarəñña käbbad näw, gən əwäddäwallähu|አማርኛ ከባድ ነው፣ ግን እወደዋለሁ|l’amarico è difficile, ma mi piace`)}
);

// Tappe: ordine in cui si incontrano le unità.
const TAPPE=[
{t:'Primi contatti',d:'Salutare, presentarti, dire da dove vieni',u:[0,1,10]},
{t:'Persone',d:'Parlare di te, della famiglia, di come stai',u:[2,8,11,9]},
{t:'Vita pratica',d:'Ordinare, comprare, chiedere la strada',u:[3,12,4,13,5,14]},
{t:'Parlare davvero',d:'I verbi con tutte le persone, il no, le domande',u:[7,15,16]},
{t:'Ieri e domani',d:'Raccontare cosa hai fatto e cosa farai',u:[6,17,18,19]}
];

// Dialoghi: chi|latino|fidel|italiano e, se la frase è rivolta a te e cambia per una donna, |latino|fidel.
// A = l'altra persona, T = tu. {N} è il nome scelto nelle impostazioni.
const DLG={
0:['Un amico ti saluta per strada',P(`A|sälam, əndet näh?|ሰላም፣ እንዴት ነህ?|Ciao, come stai?|sälam, əndet näsh?|ሰላም፣ እንዴት ነሽ?
T|dähna näñ, amäsäggənallähu|ደህና ነኝ፣ አመሰግናለሁ|Sto bene, grazie
T|antäs?|አንተስ?|E tu?
A|ənem dähna näñ|እኔም ደህና ነኝ|Anch’io sto bene
T|dähna hun|ደህና ሁን|Arrivederci
A|chaw!|ቻው!|Ciao!`)],
1:['Conosci Hanna a una festa',P(`A|sälam, səməh man näw?|ሰላም፣ ስምህ ማን ነው?|Ciao, come ti chiami?|sälam, səməsh man näw?|ሰላም፣ ስምሽ ማን ነው?
T|səme {N} näw. anchis?|ስሜ {N} ነው። አንቺስ?|Mi chiamo {N}. E tu?
A|səme Hanna näw|ስሜ ሐና ነው|Mi chiamo Hanna
T|tämari näsh?|ተማሪ ነሽ?|Sei studentessa?
A|awo, tämari näñ|አዎ፣ ተማሪ ነኝ|Sì, sono studentessa`)],
10:['Ti chiedono da dove vieni',P(`A|käyät näh?|ከየት ነህ?|Di dove sei?|käyät näsh?|ከየት ነሽ?
T|käṭaliyan näñ|ከጣሊያን ነኝ|Vengo dall’Italia
A|amarəñña təchəlalläh?|አማርኛ ትችላለህ?|Sai l’amarico?|amarəñña təchəyalläsh?|አማርኛ ትችያለሽ?
T|tənnəsh əchəlallähu|ትንሽ እችላለሁ|Lo so un po’
A|gobbäz!|ጎበዝ!|Bravo!
T|amäsäggənallähu|አመሰግናለሁ|Grazie`)],
2:['Mostri una foto di famiglia',P(`A|yəhəch man nat?|ይህች ማን ናት?|Chi è questa?
T|yəhəch əhəte nat|ይህች እህቴ ናት|Questa è mia sorella
A|wändəmm alläh?|ወንድም አለህ?|Hai un fratello?|wändəmm alläsh?|ወንድም አለሽ?
T|awo, wändəmm alläñ|አዎ፣ ወንድም አለኝ|Sì, ho un fratello
A|betäsäbəh yät näw?|ቤተሰብህ የት ነው?|Dov’è la tua famiglia?|betäsäbəsh yät näw?|ቤተሰብሽ የት ነው?
T|ṭaliyan näw|ጣሊያን ነው|È in Italia`)],
8:['Un amico ti mostra casa sua',P(`A|yəh addisu bete näw|ይህ አዲሱ ቤቴ ነው|Questa è la mia casa nuova
T|bäṭam qonjo näw!|በጣም ቆንጆ ነው!|È molto bella!
A|gən tənnəsh näw|ግን ትንሽ ነው|Però è piccola
T|ay, təlləq näw|አይ፣ ትልቅ ነው|No, è grande
A|bunna təfälləgalläh?|ቡና ትፈልጋለህ?|Vuoi un caffè?|bunna təfälləgiyalläsh?|ቡና ትፈልጊያለሽ?
T|awo, əbakəh|አዎ፣ እባክህ|Sì, per favore`)],
11:['Non trovi più la chiave',P(`T|qulfe yät näw?|ቁልፌ የት ነው?|Dov’è la mia chiave?
A|ṭäräppeza lay näw|ጠረጴዛ ላይ ነው|È sul tavolo
T|əzzih yälläm|እዚህ የለም|Qui non c’è
A|borsah wəsṭ?|ቦርሳህ ውስጥ?|Nella tua borsa?|borsash wəsṭ?|ቦርሳሽ ውስጥ?
T|awo! əzzih näw|አዎ! እዚህ ነው|Sì! È qui`)],
9:['Non ti senti bene',P(`A|mən honk?|ምን ሆንክ?|Che cos’hai?|mən honsh?|ምን ሆንሽ?
T|rasen yammäñall|ራሴን ያመኛል|Mi fa male la testa
A|hakim təfälləgalläh?|ሐኪም ትፈልጋለህ?|Vuoi un medico?|hakim təfälləgiyalläsh?|ሐኪም ትፈልጊያለሽ?
T|ay, wəha əfälləgallähu|አይ፣ ውሃ እፈልጋለሁ|No, voglio dell’acqua
A|əshi, əzzih täqämäṭ|እሺ፣ እዚህ ተቀመጥ|Va bene, siediti qui|əshi, əzzih täqämäch'i|እሺ፣ እዚህ ተቀመጪ
T|amäsäggənallähu|አመሰግናለሁ|Grazie`)],
3:['A tavola da amici',P(`A|rəbohal?|ርቦሃል?|Hai fame?|rəboshal?|ርቦሻል?
T|awo, rəboñall|አዎ፣ ርቦኛል|Sì, ho fame
A|ənjära təwäddalläh?|እንጀራ ትወዳለህ?|Ti piace l’injera?|ənjära təwäjjiyalläsh?|እንጀራ ትወጂያለሽ?
T|awo, bäṭam əwäddallähu|አዎ፣ በጣም እወዳለሁ|Sì, mi piace molto
A|bəla!|ብላ!|Mangia!|bəyi!|ብዪ!
T|məgəbu ṭafach' näw|ምግቡ ጣፋጭ ነው|Il cibo è delizioso`)],
12:['Ordini al ristorante',P(`A|mən təfälləgalläh?|ምን ትፈልጋለህ?|Che cosa vuoi?|mən təfälləgiyalläsh?|ምን ትፈልጊያለሽ?
T|shəro əfälləgallähu, yalä bärbärre|ሽሮ እፈልጋለሁ፣ ያለ በርበሬ|Voglio lo shiro, senza peperoncino
A|bira wäyəss wəha?|ቢራ ወይስ ውሃ?|Birra o acqua?
T|and bira əbakəh|አንድ ቢራ እባክህ|Una birra, per favore
A|əshi|እሺ|Va bene
T|hisab əbakəh|ሒሳብ እባክህ|Il conto, per favore`)],
4:['Due caffè al bar',P(`T|sälam, hulätt bunna əfälləgallähu|ሰላም፣ ሁለት ቡና እፈልጋለሁ|Ciao, voglio due caffè
A|səkwar təfälləgalläh?|ስኳር ትፈልጋለህ?|Vuoi lo zucchero?|səkwar təfälləgiyalläsh?|ስኳር ትፈልጊያለሽ?
T|ay, yalä səkwar|አይ፣ ያለ ስኳር|No, senza zucchero
A|əshi|እሺ|Va bene
T|sənt näw?|ስንት ነው?|Quanto costa?
A|hamsa bərr näw|ሃምሳ ብር ነው|Sono cinquanta birr`)],
13:['Tratti sul prezzo di una camicia',P(`T|yəh shämiz sənt näw?|ይህ ሸሚዝ ስንት ነው?|Quanto costa questa camicia?
A|amməst mäto bərr näw|አምስት መቶ ብር ነው|Cinquecento birr
T|bäṭam wədd näw. tənnəsh qännəs|በጣም ውድ ነው። ትንሽ ቀንስ|È molto cara. Abbassa un po’
A|əshi, aratt mäto|እሺ፣ አራት መቶ|Va bene, quattrocento
T|ṭəru, əgäzallähu|ጥሩ፣ እገዛለሁ|Bene, la compro`)],
5:['Cerchi il mercato',P(`T|yəqərta, gäbäyaw yät näw?|ይቅርታ፣ ገበያው የት ነው?|Scusa, dov’è il mercato?
A|qäṭṭəta hid|ቀጥታ ሂድ|Vai dritto|qäṭṭəta hiji|ቀጥታ ሂጂ
T|ruq näw?|ሩቅ ነው?|È lontano?
A|ay, qərb näw|አይ፣ ቅርብ ነው|No, è vicino
T|qäñ wäyəss gəra?|ቀኝ ወይስ ግራ?|Destra o sinistra?
A|wädä qäñ|ወደ ቀኝ|A destra
T|amäsäggənallähu|አመሰግናለሁ|Grazie`)],
14:['Prendi un taxi per l’aeroporto',P(`T|wädä ayyär maräfiya sənt näw?|ወደ አየር ማረፊያ ስንት ነው?|Quanto costa fino all’aeroporto?
A|sost mäto bərr|ሶስት መቶ ብር|Trecento birr
T|wədd näw. hulätt mäto?|ውድ ነው። ሁለት መቶ?|È caro. Duecento?
A|əshi, gəba|እሺ፣ ግባ|Va bene, sali|əshi, gəbi|እሺ፣ ግቢ
T|əzzih aqum, əbakəh|እዚህ አቁም፣ እባክህ|Fermati qui, per favore
A|mälkam guzo!|መልካም ጉዞ!|Buon viaggio!`)],
7:['Qualcuno parla troppo in fretta',P(`A|amarəñña tənnaggäralläh?|አማርኛ ትናገራለህ?|Parli amarico?|amarəñña tənnaggäriyalläsh?|አማርኛ ትናገሪያለሽ?
T|tənnəsh ənnaggärallähu|ትንሽ እናገራለሁ|Parlo un po’
A|yät tämark?|የት ተማርክ?|Dove hai imparato?|yät tämarsh?|የት ተማርሽ?
T|yəqərta, algäbbañəm. qäss bäl|ይቅርታ፣ አልገባኝም። ቀስ በል|Scusa, non ho capito. Piano
A|yät tämark?|የት ተማርክ?|Dove hai imparato?|yät tämarsh?|የት ተማርሽ?
T|gäbbañ! bäsəlk əmmarallähu|ገባኝ! በስልክ እማራለሁ|Ho capito! Imparo con il telefono`)],
15:['Incontri un amico che ha fretta',P(`A|wädet təhedalläh?|ወዴት ትሄዳለህ?|Dove vai?|wädet təhejiyalläsh?|ወዴት ትሄጂያለሽ?
T|wädä gäbäya əhedallähu. antäs?|ወደ ገበያ እሄዳለሁ። አንተስ?|Vado al mercato. E tu?
A|wädä bet əhedallähu|ወደ ቤት እሄዳለሁ|Vado a casa
T|Hanna yät nat?|ሐና የት ናት?|Dov’è Hanna?
A|hospital təsäralläch|ሆስፒታል ትሰራለች|Lavora in ospedale
T|əshi, chaw!|እሺ፣ ቻው!|Va bene, ciao!`)],
16:['Rifiuti un invito, con garbo',P(`A|zare mata təmäṭalläh?|ዛሬ ማታ ትመጣለህ?|Vieni stasera?|zare mata təmäch'iyalläsh?|ዛሬ ማታ ትመጪያለሽ?
T|yəqərta, zare alchələm|ይቅርታ፣ ዛሬ አልችልም|Scusa, oggi non posso
A|lämən?|ለምን?|Perché?
T|däkmoñall. nägäs?|ደክሞኛል። ነገስ?|Sono stanco. E domani?
A|əshi, nägä ənnəggänañ|እሺ፣ ነገ እንገናኝ|Va bene, ci vediamo domani`)],
6:['Fissi un appuntamento',P(`A|mäche ənnəggänañ?|መቼ እንገናኝ?|Quando ci vediamo?
T|nägä ṭäwat|ነገ ጠዋት|Domani mattina
A|sənt säat?|ስንት ሰዓት?|A che ora?
T|sost säat|ሶስት ሰዓት|Alle tre (le nostre nove)
A|əshi, sost säat|እሺ፣ ሶስት ሰዓት|Va bene, alle tre
T|dähna ədär|ደህና እደር|Buonanotte`)],
17:['Racconti la giornata di ieri',P(`A|tənant yät näbbärk?|ትናንት የት ነበርክ?|Dov’eri ieri?|tənant yät näbbärsh?|ትናንት የት ነበርሽ?
T|wädä gäbäya hedku|ወደ ገበያ ሄድኩ|Sono andato al mercato
A|mən gäzzah?|ምን ገዛህ?|Che cosa hai comprato?|mən gäzzash?|ምን ገዛሽ?
T|bunna ənna fərafre gäzzahu|ቡና እና ፍራፍሬ ገዛሁ|Ho comprato caffè e frutta
A|ṭəru näbbär?|ጥሩ ነበር?|È stato bello?
T|awo, bäṭam ṭəru näbbär|አዎ፣ በጣም ጥሩ ነበር|Sì, molto bello`)],
18:['Organizzi una serata',P(`A|nägä mən təsäralläh?|ነገ ምን ትሰራለህ?|Che cosa fai domani?|nägä mən təsäriyalläsh?|ነገ ምን ትሰሪያለሽ?
T|film mayät əfälləgallähu|ፊልም ማየት እፈልጋለሁ|Voglio vedere un film
A|ənem! mäche?|እኔም! መቼ?|Anch’io! Quando?
T|mata, hulätt säat|ማታ፣ ሁለት ሰዓት|Di sera, alle due (le nostre venti)
A|əshi, ədäwwəlallähu|እሺ፣ እደውላለሁ|Va bene, ti chiamo
T|nägä ənnəggänañ!|ነገ እንገናኝ!|Ci vediamo domani!`)],
19:['Ti chiedono perché studi l’amarico',P(`A|amarəñña käbbad näw?|አማርኛ ከባድ ነው?|L’amarico è difficile?
T|awo, gən əwäddäwallähu|አዎ፣ ግን እወደዋለሁ|Sì, ma mi piace
A|lämən təmmaralläh?|ለምን ትማራለህ?|Perché lo impari?|lämən təmmariyalläsh?|ለምን ትማሪያለሽ?
T|məknəyatum qonjo qwanqwa näw|ምክንያቱም ቆንጆ ቋንቋ ነው|Perché è una bella lingua
A|gobbäz näh!|ጎበዝ ነህ!|Bravo!|gobbäz näsh!|ጎበዝ ነሽ!
T|amäsäggənallähu, gwaddäññaye|አመሰግናለሁ፣ ጓደኛዬ|Grazie, amico mio`)]
};

// Verbi per "Costruisci frasi". p/P: tema presente (latino, fidel senza ultima consonante, codice dell'ultima consonante).
// f: tema con tu donna. x/X: tema passato. weak: verbo che finisce in vocale (bere, mangiare...).
const VERBI=[
{it:'volere',p:'fälləg',am:['ፈል','ገ'],f:['fälləgi','ፈልጊ'],x:'fälläg',xa:['ፈለ','ገ'],pr:['voglio','vuoi','vuole','vogliamo','volete','vogliono'],pp:'voluto',o:['bunna','wəha','shay','dabbo']},
{it:'bere',weak:1,p:'ṭäṭṭ',am:['ጠ','ጠ'],f:["ṭäch'ch'i",'ጠጪ'],x:'ṭäṭṭ',xa:['ጠ','ጠ'],pr:['bevo','bevi','beve','beviamo','bevete','bevono'],pp:'bevuto',o:['bunna','wəha','shay','bira']},
{it:'mangiare',weak:1,p:'bäl',am:['በ','ለ'],f:['bäyi','በዪ'],x:'bäll',xa:['በ','ለ'],pr:['mangio','mangi','mangia','mangiamo','mangiate','mangiano'],pp:'mangiato',o:['ənjära','dabbo','səga','fərafre']},
{it:'andare',p:'hed',am:['ሄ','ደ'],f:['heji','ሄጂ'],x:'hed',xa:['ሄ','ደ'],pr:['vado','vai','va','andiamo','andate','vanno'],pp:'andat',ess:1,o:['wädä gäbäya','wädä bet','wädä suq']},
{it:'venire',weak:1,p:'mäṭ',am:['መ','ጠ'],f:["mäch'i",'መጪ'],x:'mäṭṭ',xa:['መ','ጠ'],pr:['vengo','vieni','viene','veniamo','venite','vengono'],pp:'venut',ess:1,o:['wädä bet','wädä gäbäya']},
{it:'lavorare',weak:1,p:'sär',am:['ሰ','ረ'],f:['säri','ሰሪ'],x:'särr',xa:['ሰ','ረ'],pr:['lavoro','lavori','lavora','lavoriamo','lavorate','lavorano'],pp:'lavorato',o:[]}
];
const OGG={bunna:['ቡና','un caffè'],'wəha':['ውሃ','dell’acqua'],shay:['ሻይ','un tè'],dabbo:['ዳቦ','del pane'],bira:['ቢራ','una birra'],'ənjära':['እንጀራ','l’injera'],'səga':['ስጋ','la carne'],'fərafre':['ፍራፍሬ','la frutta'],'wädä gäbäya':['ወደ ገበያ','al mercato'],'wädä bet':['ወደ ቤት','a casa'],'wädä suq':['ወደ ሱቅ','al negozio']};
const PERS=[['io','əne','እኔ',0],['tu (uomo)','antä','አንተ',1],['tu (donna)','anchi','አንቺ',1],['lui','əssu','እሱ',2],['lei','əsswa','እሷ',2],['noi','əñña','እኛ',3],['voi','ənnantä','እናንተ',4],['loro','ənnässu','እነሱ',5]];

// Guida ai suoni: [segno, nome, spiegazione, parola latina, fidel, italiano]
const SUONI=[
['ä','tra “a” ed “e”','Bocca rilassata, a metà strada tra “a” ed “e”. È la vocale più frequente.','sälam','ሰላም','ciao'],
['ə','vocale brevissima','Un suono appena accennato, come la vocale che scappa tra due consonanti. In molte parole quasi non si sente.','əshi','እሺ','va bene'],
['ñ','“gn” di gnomo','Identico all’italiano.','dähna näñ','ደህና ነኝ','sto bene'],
['ṭ','t esplosiva','Metti la lingua come per “t”, trattieni il fiato e lasciala scoppiare con un piccolo schiocco, senza soffio.','ṭəru','ጥሩ','buono'],
['q','k esplosiva','Come una “k” in fondo alla gola, trattenuta e poi rilasciata con uno schiocco.','qäñ','ቀኝ','destra'],
["ch'",'“c” di ciao esplosiva','Parti dalla “c” di ciao, blocca il fiato, poi rilascia di colpo.',"ch'amma",'ጫማ','scarpe'],
["ts'",'“z” esplosiva','Come la “z” di pizza, ma trattenuta e secca.',"mäts'haf",'መጽሐፍ','libro'],
['h','h aspirata','Si sente sempre, come nell’inglese “house”. È spesso ciò che distingue “tu uomo”.','wəha','ውሃ','acqua'],
['gg, ll, nn','consonanti doppie','Come in italiano, “pala” e “palla” sono parole diverse. La scrittura etiope non segna le doppie: le lettere latine qui ti aiutano.','allä','አለ','c’è']
];
// Coppie minime: due parole che cambiano per un solo suono.
const COPPIE=[
[['alä','አለ','disse'],['allä','አለ','c’è'],'l semplice o doppia'],
[['gäna','ገና','ancora'],['gänna','ገና','Natale'],'n semplice o doppia'],
[['təl','ትል','verme'],['ṭəl','ጥል','lite'],'t normale o esplosiva'],
[['näh','ነህ','sei (uomo)'],['näsh','ነሽ','sei (donna)'],'h o sh'],
[['əbakəh','እባክህ','per favore (a un uomo)'],['əbakəsh','እባክሽ','per favore (a una donna)'],'h o sh']
];

// Coniugazione. t: 'pres' | 'past'. Restituisce {pre, stem, suf, la, am}.
const ord=(c,n)=>String.fromCharCode(c.charCodeAt(0)+n);
const coniuga=(v,p,t,neg)=>{let pre='',stem=v.p,suf='',A='',[b,c]=v.am;
 if(t=='pres'){
  pre=neg?['al','attə','attə','ay','attə','annə','attə','ay'][p]:['ə','tə','tə','yə','tə','ənnə','tə','yə'][p];
  A=neg?['አል','አት','አት','አይ','አት','አን','አት','አይ'][p]:['እ','ት','ት','ይ','ት','እን','ት','ይ'][p];
  if(p==2){stem=v.f[0];suf=neg?'m':'yalläsh';A+=v.f[1]+(neg?'ም':'ያለሽ')}
  else if(neg){suf=p>5?'um':v.weak?'am':'əm';A+=b+ord(c,p>5?1:v.weak?3:5)+'ም'}
  else{suf=['allähu','alläh','','al','alläch','allän','allachəhu','allu'][p];A+=b+(p==7?ord(c,3)+'ሉ':ord(c,3)+['ለሁ','ለህ','','ል','ለች','ለን','ላችሁ'][p])}
 }else{
  stem=v.x;[b,c]=v.xa;pre=neg?'al':'';A=neg?'አል':'';
  suf=(v.weak?['ahu','ah','ash','a','ach','an','achəhu','u']:['ku','k','sh','ä','äch',neg?'n':'ən','achəhu','u'])[p];
  A+=b+(v.weak?[ord(c,3)+'ሁ',ord(c,3)+'ህ',ord(c,3)+'ሽ',ord(c,3),ord(c,3)+'ች',ord(c,3)+'ን',ord(c,3)+'ችሁ',ord(c,1)]:[ord(c,5)+'ኩ',ord(c,5)+'ክ',ord(c,5)+'ሽ',c,c+'ች',ord(c,5)+'ን',ord(c,3)+'ችሁ',ord(c,1)])[p];
  if(neg){suf+=/[aäu]$/.test(suf)?'m':'əm';A+='ም'}
 }
 return{pre,stem,suf,la:pre+stem+suf,am:A}};
