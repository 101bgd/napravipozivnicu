// Original editorial text, written per design. HTML is built by renderTemplateUsage; nothing here comes from visitors.
import { USAGE_FIRST_BABY } from './template-usage-first-baby.js';
import { USAGE_BIRTHDAY_18 } from './template-usage-birthday-18.js';
import { USAGE_WEDDING_BAPTISM } from './template-usage-wedding-baptism.js';
// A design with an entry here has its own page content and is listed in search results and the sitemap.
export const TEMPLATE_USAGE = {
  // ---- 1. rođendan
  'prva-morska-plovidba': {
    intro: 'Pozivnica za prvi rođendan sa jedrilicom i nasmejanim kitom prirodno vodi ka morskoj temi: plava i krem paleta, balonići u obliku talasa, torta sa malom jedrilicom. Zaobljeno ime i veliki broj jedan jasno kažu čiji je dan, pa je dovoljno da ispod ostane samo ono što gosti moraju da znaju.',
    tips: 'Prvi rođendani se često održavaju u vreme između dva dremanja, zato napiši tačan početak i okvirno trajanje. Datum i vreme su na ovoj pozivnici u zasebnim redovima, pa ih ne spajaj u jednu dugu rečenicu. Ako slavite kod kuće, dodaj sprat ili broj stana: kolica i torbe sa stvarima bebe teško traže ulaz.',
    example: 'Naš mali kapetan puni godinu dana!\nPlovimo zajedno u prvu rođendansku avanturu.\n\n[datum] u [vreme]\n[mesto i adresa]\n\nJavite nam do [rok] ko se ukrcava.\n[ime roditelja]'
  },
  'labudicev-prvi-ples': {
    intro: 'Beli labudić sa ružičastom mašnom i nežnim cvetovima dobro stoji uz porodično okupljanje u prolećnoj ili letnjoj bašti, uz roze i krem detalje. Rukopisno ime u boji maline daje pozivnici toplu, devojačku notu, a svetla pozadina ostavlja prostor za sve podatke.',
    tips: 'Podaci o proslavi su na ovom dizajnu sa desne strane ilustracije, pa vodi računa da adresa bude kratka: naziv mesta, ulica i broj, grad. Ako goste moliš da ne donose poklone ili da donesu nešto drugo, to je najbolje napisati u jednoj rečenici pri dnu, a ne u poruci uvoda. Za bebe je korisno navesti da li je u prostoru predviđen kutak za igru ili presvlačenje.',
    example: 'Jedan mali ples, jedna velika godina.\nPozivamo vas da sa nama proslavite prvi rođendan naše [ime].\n\n[datum], od [vreme]\n[mesto i adresa]\n\nPotvrdu dolaska očekujemo do [rok] na [kontakt].'
  },
  'misji-prvi-piknik': {
    intro: 'Mali miš sa šumskim jagodama, na toploj podlozi sa geometrijskim dezenom, prirodno se uklapa u piknik ili proslavu u dvorištu. Veliko ime i povezan broj jedan stoje ispod ilustracije, pa je pozivnica čitljiva i kada je gledaš na malom ekranu telefona.',
    tips: 'Kod proslave napolju najkorisnije što možeš da napišeš je plan za lošije vreme: „u slučaju kiše slavimo u [mesto]“. Napomeni i da li gosti mogu da ponesu ćebe ili stolicu. Pošto se svi tekstovi na ovom šablonu menjaju u editoru, mesto za takvu napomenu napravi tako što ćeš skratiti uvodnu rečenicu.',
    example: 'Mali miš poziva na svoj prvi piknik!\n[ime] slavi prvi rođendan.\n\n[datum] u [vreme]\n[mesto i adresa]\n\nU slučaju kiše slavimo u [rezervno mesto].\nJavite do [rok] da li dolazite.'
  },
  'kolacic-prve-radosti': {
    intro: 'Topla boja kajsije, svečani kolačić, jagodica i tirkizna korpica daju pozivnici slatku, pekarsku temu koja se lako prenosi na tortu i stolove. Namenjena je prvom rođendanu devojčice, a veliko ime i grupa sa brojem jedan vode pogled odozgo nadole.',
    tips: 'Ako planiraš posebnu tortu za bebu ili „smash cake“, nije potrebno da to piše na pozivnici, ali jeste korisno da napomeneš ako nešto nije za jelo malom detetu ili ako je u prostoru zabranjeno pušenje. Datum i adresa su raspoređeni uz slobodan prostor pored ilustracije, pa ih drži u dva reda i izbegavaj duge nazive restorana.',
    example: 'Prvi kolačić, prva sveća, prva velika radost!\nPozivamo vas na prvi rođendan naše [ime].\n\n[datum] u [vreme]\n[mesto i adresa]\n\nMolimo vas da dolazak potvrdite do [rok].'
  },
  'sareni-vetric': {
    intro: 'Papirna vetrenjača u donjem levom uglu donosi vedar, letnji ton i dobro ide uz proslavu na otvorenom, u parku ili bašti. Veliko ime i broj jedan imaju čist prostor iznad ilustracije, a datum, vreme i adresa pripadaju slobodnoj desnoj strani.',
    tips: 'Pošto su sva slova i broj zasebni slojevi, možeš da povećaš ime ako je kratko ili da ga smanjiš ako je dugo, ali ostavi dovoljno prostora da vreme i adresa ostanu najčitljiviji. Za prvi rođendan dečaka najčešće dolaze porodice sa više dece, pa je korisno napisati da su starija braća i sestre dobrodošli.',
    example: 'Vetar donosi dobre vesti: [ime] puni godinu dana!\nDođite da zajedno proslavimo.\n\n[datum] u [vreme]\n[mesto i adresa]\n\nStarija braća i sestre su dobrodošli.\nJavite do [rok] na [kontakt].'
  },
  // ---- 18. rođendan
  'bordo-gala': {
    intro: 'Bordo svileni talasi, zlatne čestice i veliki krem broj 18 daju pozivnici ton večeri sa dress codeom. Zlatni natpis „Punoletstvo“ u kurzivu i ime velikim slovima čine klasičnu, uravnoteženu kompoziciju koja odgovara svečanoj večeri u restoranu ili salonu.',
    tips: 'Ovaj dizajn traži malo teksta: poruku skrati na dve rečenice, a datum, vreme i mesto ostavi odvojene da ih gosti brzo nađu. Ako je pozivnica za svečanu večeru, na kraju dodaj dress code i do kada traje slavlje. To pomaže gostima mlađim od 18 i njihovim roditeljima da isplaniraju prevoz.',
    example: 'Osamnaest godina, jedna elegantna noć.\nSa zahvalnošću vas pozivam da sa mnom proslavite punoletstvo.\n\n[datum] u [vreme]\n[mesto i adresa]\n\nDress code: [npr. svečano, tamne nijanse].\nPotvrdite do [rok]. [ime]'
  },
  'oniks-potpis': {
    intro: 'Crna satenska mašna sa brošem i zlatni ornamenti na krem podlozi ostavljaju utisak ručno pisane, svečane pozivnice. Kaligrafsko ime ispod mašne i veoma veliki tamni broj 18 jasno ističu slavljenicu, dok su ugljenocrni i zlatni tonovi dovoljni da se pozivnica lepo štampa.',
    tips: 'Pošto je dizajn bez okvira za fotografiju, čitav utisak zavisi od teksta, pa izaberi jedan ton i drži ga do kraja: ili potpuno svečan, ili toplo prijateljski. Ako štampaš, probni otisak pokaže da li zlatna slova ostaju dovoljno kontrastna na krem podlozi pre nego što odštampaš ceo tiraž.',
    example: 'Nova stranica, novo poglavlje.\nPozivam vas na proslavu mog 18. rođendana.\n\n[datum] u [vreme]\n[mesto i adresa]\n\nOčekujem vas do [rok] da potvrdite dolazak.\n[ime]'
  },
  'kobaltni-prelom': {
    intro: 'Kobaltni lukovi, grafitna podloga i tanke metalik linije daju moderan, skoro klupski izgled. Veliko ime i istaknut broj osamnaest zauzimaju široko tamno polje, pa je pozivnica dobar izbor za žurku u lokalu, kafiću ili iznajmljenom prostoru.',
    tips: 'Kod žurke u lokalu gosti najčešće pitaju tri stvari: da li se plaća ulaz, do kada traje i da li mogu da povedu nekoga. Dovoljna je jedna rečenica za svako od toga. Ako rezervišeš prostor, rok za potvrdu stavi bar nedelju dana pre slavlja da bi znao tačan broj gostiju.',
    example: 'Osamnaest. Nova pravila, ista ekipa.\nSlavim punoletstvo i računam na tebe.\n\n[datum], od [vreme]\n[naziv lokala i adresa]\n\n[Ulaz je slobodan / cena ulaza]. Javi do [rok] da li stižeš.\n[ime]'
  },
  'rubinski-sjaj': {
    intro: 'Rubinski broš i precizni zlatni detalji na tamnoljubičastoj podlozi daju pozivnici svečan, ženstven ton. Kaligrafsko ime ima zaseban prostor uz nakit, pa je pozivnica dobar izbor za večeru sa porodicom i najbližim prijateljima.',
    tips: 'Pošto su uzrast, poziv gostima i praktični podaci raspoređeni ispod imena, poruku drži kratkom. Ako imaš goste raznih generacija, napiši poziv tako da ga razume i baka i drugarica: bez žargona, ali ni previše zvanično. Spomeni da li je predviđena večera ili samo posluženje, jer to utiče na to u koje vreme gosti dolaze.',
    example: 'Sa radošću vas pozivam na proslavu svog 18. rođendana.\nBiće mi drago da taj dan podelim sa vama.\n\n[datum] u [vreme]\n[mesto i adresa]\n\nVečera je predviđena u [vreme].\nPotvrdite do [rok]. [ime]'
  },
  'sledeci-nivo': {
    intro: 'Crveni gejming kontroler na tamnoj podlozi nagoveštava „sledeći nivo“, što je jasna tema za slavljenika ili slavljenicu koji vole igrice. Krupno ime i broj osamnaest stoje u gornjem delu, a duže ime se automatski prilagođava širini.',
    tips: 'Tematski poziv najbolje radi sa humorom koji gosti prepoznaju: „novi nivo“, „bonus život“, „level up“. Ako planiraš turnir ili igranje, napiši da li gosti treba da ponesu svoje kontrolere ili laptop. Ostale podatke (datum, vreme, adresa, potvrda) zadrži u običnom jeziku, da ih niko ne mora da dešifruje.',
    example: 'Level 18 otključan!\nPozivam te na rođendansku žurku sa turnirom i dobrom hranom.\n\n[datum] u [vreme]\n[mesto i adresa]\n\nPonesi [kontroler/laptop] ako želiš da se takmičiš.\nJavi do [rok] da rezervišem mesto.'
  },
  // ---- Dečji rođendani
  'lemurova-dzungla': {
    intro: 'Detaljno nacrtan lemur, tropsko lišće i narandžasti cvet daju pozivnici živu zelenu i narandžastu paletu. Primer na pozivnici je za šesti rođendan dečaka, a uzrast od tri do deset godina, ime i sve detalje možeš da promeniš u editoru.',
    tips: 'Džungla je zahvalna tema za igre: potraga za blagom, „životinjski“ kostimi, tropsko voće na stolu. Ako deca treba da se obuku u skladu sa temom, napiši to u jednoj rečenici. Ime i uzrast su u gornjem levom delu, a datum, vreme i mesto imaju zaseban prostor desno, pa adresu drži kratkom.',
    example: 'Lemur čeka tvoju ekipu u džungli!\n[ime] slavi [broj]. rođendan.\n\n[datum] u [vreme]\n[igraonica ili adresa]\n\nObuci se kao istraživač džungle!\nJavite do [rok] na [kontakt].'
  },
  'aksolotlova-zurka': {
    intro: 'Veseli ružičasti aksolotl koji pliva među tirkiznim mehurićima na kobaltnoj podlozi izdvaja se od uobičajenih dečjih tema, a boje su dovoljno jake da se pozivnica lepo vidi i kada je pošalješ preko poruke. Primer je za peti rođendan devojčice.',
    tips: 'Pošto je kobaltna pozadina intenzivna, tekst drži kratkim i proveri da li je dovoljno čitljiv. Za petogodišnjake je dobro da roditelji znaju da li ostaju na proslavi ili ostavljaju decu, kao i do kada traje igra. To navedi odmah ispod adrese. Ako na stolu imaš hranu na koju su deca često alergična (orasi, mleko), napomena u poruci uz sliku uštedi pitanja.',
    example: 'Mehurići, osmesi i jedan aksolotl!\n[ime] slavi [broj]. rođendan.\n\n[datum], [vreme] do [vreme]\n[mesto i adresa]\n\nRoditelji mogu da ostanu ili da pokupe decu u [vreme].\nJavite do [rok] na [kontakt].'
  },
  'zamak-veselih-zastava': {
    intro: 'Zamak sa tri kule, tirkizno nebo, ljubičasti krovovi i topla žuta livada čine pozivnicu koja podjednako dobro prolazi za devojčice i dečake. Veliko ime i uzrast stoje iznad zamka, a primer je za peti rođendan.',
    tips: 'Tema zamka otvara mnogo mogućnosti za pozivnicu: viteške i princezine kostime, igre sa zastavicama, kruna za slavljenika. Napiši poziv u obliku „kraljevskog“ pisma samo ako ti se to dopada, ali neka vreme i adresa budu u običnim rečenicama. Broj godina, ime i svi podaci menjaju se u editoru, pa pazi da uzrast bude isti na svim pozivnicama koje šalješ.',
    example: 'Kralj i kraljica [ime] pozivaju\nna svečanost povodom [broj]. rođendana.\n\n[datum] u [vreme]\nZamak: [mesto i adresa]\n\nDobrodošli su vitezovi, princeze i zmajevi.\nJavite do [rok] na [kontakt].'
  },
  'sladoledna-zurka': {
    intro: 'Malinasti, tirkizni i koralni sladoledi na sunčanoj žutoj podlozi pozivaju na letnju proslavu, a donji deo pozivnice je pun šarenih kugli. Ime i izmenjiv uzrast čine jasnu celinu iznad ilustracije, a početni primer je za četvrti rođendan.',
    tips: 'Sladoled kao tema znači da će deca verovatno i jesti sladoled, pa roditeljima vredi javiti ako postoji alergija na mleko, oraščiće ili gluten. Ako se slavi u zatvorenom prostoru, napiši i da li postoji alternativa za decu koja ne jedu sladoled. Datum, vreme i adresa su dovoljno veliki da ih pročitaš sa telefona, ali izbegavaj dodatno dugačke nazive igraonica.',
    example: 'Jedna kugla, dve kugle, tri kugle...\n[ime] slavi [broj]. rođendan uz mnogo sladoleda!\n\n[datum] u [vreme]\n[mesto i adresa]\n\nJavite nam do [rok] ako dete ima alergiju na neku namirnicu.'
  },
  'kameleonova-zurka': {
    intro: 'Zeleni kameleon među šarenim tropskim listovima donosi živu i vedru atmosferu, a pozivnica ima dovoljno prostora da se vide ime, uzrast i detalji proslave. Uzrast se menja od tri do deset godina, pa isti dizajn možeš da koristiš za mlađu i stariju decu.',
    tips: 'Kameleon je dobra tema za igre sa bojama: igra „promeni boju“, oslikavanje lica ili majice u istoj boji. Ako želiš da deca dođu obučena u određenu boju, napiši to jasno. Sačuvaj PNG za slanje preko poruke, a ako deliš pozivnice u školi ili vrtiću, PDF je pogodan za štampu na A4 papiru.',
    example: 'Kameleon menja boje, a ja menjam godine!\n[ime] slavi [broj]. rođendan.\n\n[datum] u [vreme]\n[mesto i adresa]\n\nDođi obučen u svojoj omiljenoj boji.\nJavi do [rok] da li dolaziš.'
  },
  // ---- Venčanje
  'anemonin-potpis': {
    intro: 'Bele anemone i fine grančice u gornjem delu daju pozivnici čist, botanički izgled bez preteranog ukrašavanja. Velika kurzivna imena mladenaca imaju širok prostor ispod, a datum je zajednički za oba događaja.',
    tips: 'Kod venčanja koje se održava na dva mesta (opština ili crkva, pa restoran) pozivnica ima zasebna polja za obred i svadbenu proslavu. Popuni oba i napiši vreme okupljanja za slavlje, jer gosti često ne znaju da li da dođu pre ili posle obreda. Ako je slavlje samo za deo gostiju, dodaj poseban tekst koji to jasno kaže.',
    example: 'Sa radošću vas pozivamo na naše venčanje.\n\n[ime] i [ime]\n\nObred: [mesto], [vreme]\nSlavlje: [restoran i adresa], [vreme]\n\nPotvrdite dolazak do [rok] na [kontakt].'
  },
  'jasminov-zavet': {
    intro: 'Beli jasmin i prirodne grančice na dubokoj zelenoj podlozi daju mirnu, svečanu atmosferu koja prija letnjem venčanju ili proslavi u bašti. Velika kaligrafska imena prate prostor uz cvetove, a ispod su široki redovi za obred i svadbenu proslavu.',
    tips: 'Kaligrafska imena izgledaju najbolje kada su kratka. Ako nosiš dugo ime ili dva prezimena, razmisli da li da ga skratiš na pozivnici ili da ga napišeš punim oblikom manjim slovima. Ako se slavlje održava napolju, upiši i rezervno mesto za slučaj lošeg vremena, jer na proslavi pod vedrim nebom to gosti najčešće pitaju.',
    example: 'Dva imena, jedan zavet.\nSa ljubavlju vas pozivamo da nam se pridružite.\n\n[ime] i [ime]\n[dan u nedelji], [datum] u [vreme]\n[mesto ceremonije i adresa]\n\nSlavlje u [restoran/bašta]. Potvrda do [rok].'
  },
  'jesenji-vinograd': {
    intro: 'Jesenji grozd i zlatni vinovi listovi na toploj crvenoj pozadini idealni su za venčanje u septembru, oktobru ili u vinogradu i etno restoranu. Svetla tipografija prati boje pozadine, a imena mladenaca imaju zaseban istaknut prostor.',
    tips: 'Jesenje venčanje često znači kraće dane i hladnije večeri. Napiši tačno vreme početka obreda i okvirni kraj slavlja, a ako gosti dolaze izvan grada, dodaj savet o smeštaju ili prevozu. Obred i svadbena proslava uređuju se odvojeno, pa u svako polje upiši i naziv mesta i adresu.',
    example: 'U vreme berbe, dobre ljubavi i dobre muzike\npozivamo vas na naše venčanje.\n\n[ime] i [ime]\n[datum] u [vreme]\n[mesto obreda]\nSlavlje: [mesto i adresa]\n\nMolimo vas da potvrdite do [rok].'
  },
  'zavet-pomorandzinog-cveta': {
    intro: 'Mediteranska grana sa cvetom pomorandže, zelenim grančicama i zrelim plodovima zauzima levu stranu, a velika rukopisna imena prate desnu osu. Pozivnica je prirodan izbor za venčanje u primorju, u bašti ili za proslavu sa letnjom, svetlom kolor šemom.',
    tips: 'Pošto su tekst i ilustracija raspoređeni uporedo, duge rečenice mogu da prelome ime u više redova. Poruku drži kratkom, a podatke o obredu i slavlju upiši u odvojena polja. Ako se venčanje održava u drugom gradu, dodaj kratak opis kako se stiže ili da li postoji organizovan prevoz.',
    example: 'Pod suncem i mirisom pomorandže\nrađa se naša nova priča.\n\n[ime] i [ime] vas pozivaju na venčanje\n[datum] u [vreme]\n[mesto obreda i adresa]\n\nSlavlje: [mesto i adresa].\nPotvrda dolaska do [rok].'
  },
  'dva-zlatna-kruga': {
    intro: 'Dve zlatne burme na ljubičastoj svili jednostavno i jasno govore o čemu se radi, a topla zlatna boja na tamnoj podlozi daje pozivnici raskošan, večernji karakter. Pogodna je za svečano venčanje sa večernjom svadbenom proslavom.',
    tips: 'Pozivnica ima odvojena polja za imena, vreme i mesto obreda i svadbene proslave. Popuni oba polja i dodaj dress code ako ga imaš. Za večernje venčanje korisno je navesti i vreme kada se služi večera, jer gosti tada planiraju dolazak i povratak.',
    example: 'Dva zlatna kruga, jedan zajednički put.\nSa radošću vas pozivamo na naše venčanje.\n\n[ime] i [ime]\n[datum] u [vreme]\n[mesto obreda]\n\nSvečana večera: [mesto i adresa], [vreme].\nPotvrdite do [rok].'
  },
  // ---- Krštenje
  'plava-nit-blagoslova': {
    intro: 'Plava brojanica sa srebrnim krstom na svetloplavoj teksturi daje mirnu, svečanu pozivnicu za krštenje dečaka. Veliko klasično ime stoji ispod kratkog uvoda, a obred i porodična proslava imaju zasebna polja za vreme i lokaciju.',
    tips: 'Obred u crkvi i okupljanje posle njega često su na različitim mestima i u različito vreme, pa ih uvek upiši odvojeno: naziv crkve i vreme obreda, pa mesto i vreme ručka ili okupljanja. Ako ne očekuješ sve goste i u crkvi i na proslavi, to napiši jasno i bez neprijatnosti, na primer „obred u užem krugu, proslava za sve“.',
    example: 'Sa radošću vas pozivamo na krštenje našeg [ime].\n\nObred: [naziv crkve, grad], [datum] u [vreme]\nProslava: [mesto i adresa], od [vreme]\n\nKumovi: [imena].\nMolimo vas da potvrdite dolazak do [rok].'
  },
  'biser-krstenja': {
    intro: 'Sedefna školjka, biser i mali zlatni krst daju pozivnici nežan, svečan karakter za krštenje devojčice. Veliko serifno ime ima slobodan prostor u gornjem delu, a podaci o obredu i porodičnoj proslavi uređuju se odvojeno.',
    tips: 'Pozadina nema ugrađen tekst, pa sve što je napisano na pozivnici dolazi iz editora. Izaberi ime u punom obliku i proveri da li se duže ime vidi u celini. Možeš da ga napišeš na latinici ili ćirilici, ali isto pismo koristi na svim delovima pozivnice. Ako se krštenje održava van mesta stanovanja, upiši grad uz naziv crkve.',
    example: 'Jedan mali biser, jedan veliki dan.\nPozivamo vas na krštenje naše [ime].\n\nObred: [naziv crkve, grad], [datum] u [vreme]\nPorodična proslava: [mesto i adresa]\n\nJavite nam do [rok] da li dolazite.'
  },
  'srebrno-zvonce': {
    intro: 'Malo srebrno zvono i zlatni krst na svetloplavoj podlozi prate svečan porodični povod: krštenje dečaka. Krupno ime stoji u čistom svetlom prostoru, a zasebna polja imaju vreme i adresu obreda i porodične proslave.',
    tips: 'Zvono je tema koju možeš da iskoristiš i u poruci: „zvona zvone za našeg [ime]“. Najvažnije je da naziv crkve, grad i vreme budu tačni, jer gosti ponekad dolaze iz drugih mesta. Ako postoji ograničenje (na primer samo za porodicu), napiši to uz obred, a ne uz proslavu.',
    example: 'Zvono zvoni za našeg [ime].\nPozivamo vas da sa nama podelite radost njegovog krštenja.\n\n[naziv crkve], [datum] u [vreme]\nOkupljanje posle obreda: [mesto i adresa]\n\nPotvrdite do [rok]. Hvala vam.'
  },
  'molitva-u-lila': {
    intro: 'Zlatni krst i mali molitvenik uokviruju centriran tekst na lila podlozi, što pozivnici daje mirnu, tihu notu pogodnu za krštenje devojčice. Ime je krupno, a molitvenik ostaje vidljiv ispod podataka.',
    tips: 'Pošto je tekst centriran, najlepše izgleda kada su redovi približno iste dužine. Skrati rečenice umesto da ostavljaš dugačke nizove reči. Kod crkve upiši tačan naziv i grad, a za porodičnu proslavu napiši koji deo dana: ručak, večera ili popodnevna kafa, jer od toga zavisi kada gosti dolaze.',
    example: 'Blagoslov, svetlost i velika radost.\nPozivamo vas na krštenje naše [ime].\n\nObred: [naziv crkve], [datum] u [vreme]\nRučak: [mesto i adresa], u [vreme]\n\nMolimo vas da dolazak potvrdite do [rok].'
  },
  'klas-blagoslova': {
    intro: 'Zlatni krst, klasje i zeleni listovi daju pozivnici toplu, prirodnu atmosferu, uz motiv klasa koji u tradiciji simbolizuje obilje i blagoslov. Ime deteta, vreme i mesto obreda i proslave ostaju odvojena izmenjiva polja.',
    tips: 'Ovaj dizajn je dobar izbor kada imaš više podataka: obred, proslavu, kumove i napomene. Odvoji ih u kratke blokove i izbaci sve što gost ne mora da zna unapred. Ako se krštenje održava zimi ili u neko hladnije doba godine, napiši da li su deca dobrodošla na obred.',
    example: 'Sa blagoslovom i zahvalnošću\npozivamo vas na krštenje našeg deteta.\n\n[ime]\nObred: [naziv crkve, grad], [datum] u [vreme]\nProslava: [mesto i adresa], u [vreme]\n\nPotvrdite do [rok] na [kontakt].'
  },
  // ---- Rođenje deteta
  'polarni-mali-zagrljaj': {
    intro: 'Susret polarne medvedice i mladunčeta u gornjem delu pozivnice najavljuje novu porodičnu radost. Veliko kurzivno ime bebe i jasan poziv na proslavu rođenja imaju prostor ispod, a mirna zimska scena daje pozivnici nežan ton.',
    tips: 'Proslava rođenja se često održava u kućnom okruženju i traje kratko, zbog bebe i majke. Napiši okvirno trajanje i, ako je potrebno, zamoli goste da ne dolaze bolesni. Ime, poruka, datum, vreme i mesto menjaju se u editoru, pa ostavi dovoljno prostora da ime bebe bude u centru.',
    example: 'Naš svet je postao veći.\nPozivamo vas da upoznate [ime] i podelite našu radost.\n\n[datum], od [vreme] do [vreme]\n[mesto i adresa]\n\nMolimo vas da potvrdite dolazak do [rok].'
  },
  'zvecka-nove-radosti': {
    intro: 'Prirodan ton drveta i koralna mašna najavljuju novu porodičnu radost, a drvena zvečka u gornjem delu daje pozivnici nežan, ručno rađen utisak. Krupno ime bebe i poziv na proslavu rođenja nalaze se ispod, uz slobodan prostor za praktične podatke.',
    tips: 'Svi podaci su zasebna izmenjiva polja, pa možeš da dodaš i napomenu o poklonima ili da ih izostaviš. Ako dolaze porodice sa malom decom, korisno je napisati da su deca dobrodošla. Adresu piši tako da je moguće ukucati u mapu bez dodatnih pitanja.',
    example: 'Zvečka je zazvečala, stigla je naša [ime]!\nPozivamo vas na malu proslavu rođenja.\n\n[datum] u [vreme]\n[mesto i adresa]\n\nDeca su dobrodošla.\nJavite do [rok] na [kontakt].'
  },
  'tigricev-nezni-san': {
    intro: 'Usnuli tigrić na listu najavljuje novu porodičnu radost, a mirne boje i krupno ime bebe daju pozivnici smiren i nežan ton. Namenjena je proslavi rođenja dečaka, uz ime, poruku, datum, vreme i adresu koji se menjaju zasebno.',
    tips: 'Pozadina nema ugrađena slova, pa možeš da napišeš duži ili kraći tekst nego na drugim dizajnima, ali ime bebe ostavi najvećim. Ako se proslava održava u prvim nedeljama posle porođaja, napiši da je poseta kratka i da su dobrodošli samo zdravi gosti. To je ljubazan način da se smanji rizik za bebu.',
    example: 'Tigrić je zaspao, a mi slavimo!\nPozivamo vas da upoznate našeg [ime].\n\n[datum] u [vreme]\n[mesto i adresa]\n\nMolimo vas da posetu zakažete unapred.\nJavite do [rok] na [kontakt].'
  },
  'koalin-zagrljaj': {
    intro: 'Topao zagrljaj koale i mladunčeta nalazi se iznad velikog imena bebe, a ljubičasti tekst prati koralnu i lavanda paletu. Donji listovi eukaliptusa ostaju van glavnog teksta, pa je pozivnica pregledna i uz duža imena.',
    tips: 'Pozivnica je dizajnirana kao poziv na proslavu rođenja devojčice, sa izmenjivim imenom, porukom, datumom, vremenom i adresom. Ako baka, deka ili tetke pomažu u organizaciji, upiši kontakt osobe koja prima potvrde dolaska, da se pitanja ne gomilaju kod porodilje.',
    example: 'Mali zagrljaj, velika ljubav.\nPozivamo vas da upoznate našu [ime].\n\n[datum] u [vreme]\n[mesto i adresa]\n\nPotvrdu dolaska pošaljite [ime osobe] na [kontakt] do [rok].'
  },
  'pingvinova-radost': {
    intro: 'Nežna porodica pingvina u plavom zimskom pejzažu čini pozivnicu za proslavu rođenja dečaka toplom, iako su boje hladne. Pingvini koji stoje zajedno prirodno prenose poruku o porodici koja se povećala.',
    tips: 'Ime bebe, poruku, datum i adresu uneseš u editoru i možeš da preuzmeš sliku za slanje ili PDF za štampu. Ako gostima šalješ i poruku, dodaj u nju mapu ili opis dolaska, a na pozivnici ostavi samo ono što mora da se vidi odmah. Ako je proslava zimi, pomeni garderobu ili parking.',
    example: 'Naša porodica je porasla za jednog malog pingvina!\nPozivamo vas da upoznate [ime].\n\n[datum] u [vreme]\n[mesto i adresa]\n\nJavite do [rok] da li dolazite.\n[imena roditelja]'
  }
};
Object.assign(TEMPLATE_USAGE, USAGE_FIRST_BABY, USAGE_BIRTHDAY_18, USAGE_WEDDING_BAPTISM);
// Designs managed in the admin panel get a generated id but keep a stable slug, so the text is also found by slug.
TEMPLATE_USAGE['besplatna-pozivnica-za-prvi-rodjendan-labudic-masna'] = TEMPLATE_USAGE['labudicev-prvi-ples'];
TEMPLATE_USAGE['besplatna-pozivnica-za-1-rodjendan-jedrilica-kit'] = TEMPLATE_USAGE['prva-morska-plovidba'];
export const usageFor = template => template ? TEMPLATE_USAGE[template.id] || TEMPLATE_USAGE[template.slug] : undefined;
export const hasTemplateContent = template => Boolean(usageFor(template));
