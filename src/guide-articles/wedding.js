// Original editorial content; HTML is authored here, never supplied by visitors.
const example = (id, title, text) => `<figure class="guide-example"><figcaption><span>${title}</span><button type="button" data-copy-text="${id}" hidden aria-label="Kopiraj primer: ${title}">Kopiraj tekst</button></figcaption><blockquote id="${id}">${text}</blockquote></figure>`;

export default [
  {
    "id": "podaci",
    "title": "Koje podatke mora da ima pozivnica za venčanje",
    "html": "<p>Gosti pozivnicu čitaju na brzinu i često je sačuvaju kao sliku da bi se na nju vratili nedelju dana pre venčanja. Zato prvo proveri da li se iz nje bez pitanja može saznati sve što je potrebno za dolazak.</p><ul><li><strong>Imena mladenaca:</strong> kako se zovete u svakodnevnom životu, ne mora ceo zvaničan oblik.</li><li><strong>Datum, dan u nedelji i vreme:</strong> dan u nedelji pomaže gostima da planiraju slobodan dan i putovanje.</li><li><strong>Mesto ceremonije:</strong> naziv, ulica i grad. Ako se obred održava u crkvi ili opštini, a slavlje u restoranu, navedi oba mesta zasebno.</li><li><strong>Mesto slavlja i vreme okupljanja:</strong> mnogi gosti ne znaju da li je okupljanje pre ili posle obreda.</li><li><strong>Potvrda dolaska:</strong> do kog datuma i kome se javlja (broj telefona ili poruka). Bez roka većina odgovora stiže tek pred sam događaj.</li><li><strong>Napomene:</strong> da li je poziv za dvoje, da li deca mogu da dođu, da li postoji prevoz ili smeštaj. To je najbolje napisati jednom rečenicom, a ne ostaviti da gosti pogađaju.</li></ul><p>Ako ti nešto od ovoga ne staje na dizajn, nemoj smanjivati slova do nečitljivosti. Bolje je da dodatne informacije pošalješ u poruci uz sliku, a da na pozivnici ostanu imena, datum, vreme i mesta.</p>"
  },
  {
    "id": "svecani",
    "title": "Svečani tekstovi: od mladenaca i od porodica",
    "html": "<p>Svečan ton se najčešće bira kada su u slavlje uključene obe porodice ili kada je obred u crkvi. Rečenice su kratke i mirne, bez previše ukrasa. Zameni sve što je u uglastim zagradama.</p>"
      + example('wedding-formal', '1. Poziv od mladenaca', 'Sa radošću vas pozivamo da nam se pridružite\nna dan kada postajemo porodica.\n\n[ime] i [ime]\n\n[dan u nedelji], [datum] u [vreme]\n[mesto ceremonije, adresa, grad]\n\nSlavlje nastavljamo u [naziv restorana, adresa].\nMolimo vas da prisustvo potvrdite do [rok] na [kontakt].')
      + example('wedding-families', '2. Poziv od roditelja i mladenaca', 'Sa radošću vas obaveštavamo da će se venčati\nnaša deca\n\n[ime mlade] i [ime mladoženje]\n\ni pozivamo vas da nam se pridružite u njihovom velikom danu.\n\n[datum] u [vreme], [mesto ceremonije]\nSlavlje: [restoran, adresa]\n\nRoditelji: [prezime] i [prezime]\nPotvrda dolaska do [rok]: [kontakt]')
      + "<p>U drugom primeru obrati pažnju na redosled imena. Na srpskim pozivnicama se uobičajeno prvo piše ime mlade, ali to nije pravilo. Bitno je da se na svim materijalima koristi isti redosled.</p>"
  },
  {
    "id": "opusteni",
    "title": "Opušteni i kratki tekstovi",
    "html": "<p>Ako slavite u užem krugu, na otvorenom ili u restoranu bez klasičnog protokola, poziv može da zvuči kao da ga pričaš licem u lice. Dovoljno je nekoliko rečenica.</p>"
      + example('wedding-casual', '3. Kratko i toplo', 'Venčavamo se!\nI jedva čekamo da taj dan podelimo sa tobom.\n\n[datum] u [vreme]\n[mesto i adresa]\n\nJavi nam do [rok] da li dolaziš.\n[ime] i [ime]')
      + example('wedding-nogifts', '4. Kada ne želite poklone', 'Najlepši poklon biće nam vaše društvo.\nZato vas pozivamo da zajedno proslavimo naše venčanje.\n\n[datum] u [vreme]\n[mesto i adresa]\n\nMolimo vas da dolazak potvrdite do [rok].')
      + "<p>Kod teme poklona budi direktan, ali ljubazan. Rečenica o koverti ili poklonu treba da bude jedna i da stoji na kraju, ne u naslovu pozivnice.</p>"
  },
  {
    "id": "pre-slanja",
    "title": "Šta proveriti pre nego što pošalješ pozivnicu",
    "html": "<ol><li><strong>Pročitaj datum naglas.</strong> Najčešća greška na pozivnicama nije pravopisna, nego pogrešan dan u nedelji uz tačan datum.</li><li><strong>Proveri adresu u mapi.</strong> Ukucaj je u mobilnu navigaciju i uveri se da te vodi na pravo mesto.</li><li><strong>Neka je pogleda još neko.</strong> Osoba koja nije učestvovala u pisanju bolje vidi propuste, na primer da nigde ne piše vreme okupljanja.</li><li><strong>Probaj na telefonu.</strong> Otvori preuzetu sliku na telefonu i proveri da li se sve čita bez zumiranja.</li><li><strong>Pošalji prvo najbližima.</strong> Ako neko postavi pitanje koje pozivnica ne objašnjava, dopuni poruku pre nego što je pošalješ ostalima.</li></ol><p>Kako da preuzetu sliku pošalješ preko Vibera ili WhatsApp-a, objašnjavamo u <a href=\"/vodici/kako-poslati-digitalnu-pozivnicu-viber-whatsapp/\">posebnom vodiču</a>, a za štampu pogledaj <a href=\"/vodici/kako-odstampati-pozivnicu-u-pravoj-velicini/\">uputstvo za štampu u pravoj veličini</a>.</p>"
  }
];
