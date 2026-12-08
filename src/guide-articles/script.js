// Original editorial content; HTML is authored here, never supplied by visitors.
const example = (id, title, text) => `<figure class="guide-example"><figcaption><span>${title}</span><button type="button" data-copy-text="${id}" hidden aria-label="Kopiraj primer: ${title}">Kopiraj tekst</button></figcaption><blockquote id="${id}">${text}</blockquote></figure>`;

export default [
  {
    "id": "razlika",
    "title": "Latinica ili ćirilica: kako da izabereš",
    "html": "<p>Oba pisma su u svakodnevnoj upotrebi u Srbiji, pa na pozivnici nema „pogrešnog“ izbora. Važnije je da pismo odgovara gostima i povodu i da bude dosledno na celoj pozivnici.</p><ul><li><strong>Latinica</strong> je češća na pozivnicama za dečje i rođendanske proslave, jer je većina gostiju čita brzo, naročito na telefonu.</li><li><strong>Ćirilica</strong> se često bira za krštenja i venčanja, naročito kada je pozivnica tradicionalna ili je šalješ starijim članovima porodice.</li><li><strong>Mešovito pismo</strong> (ime latinicom, ostalo ćirilicom ili obrnuto) obično izgleda nehotično. Izbegni ga, osim ako je to namerni dizajnerski izbor.</li></ul><p>Ako nisi siguran, pitaj sebe kojim pismom bi pisao poruku tim gostima. Najčešće je to dobar odgovor.</p>"
  },
  {
    "id": "provera",
    "title": "Šta proveriti kada pišeš ćirilicom",
    "html": "<p>Ćirilica na pozivnici zahteva malo više pažnje nego latinica, jer je lakše napraviti grešku koju nećeš odmah primetiti.</p><ol><li><strong>Izaberi font koji podržava sva slova.</strong> Neki ukrasni fontovi nemaju slova ђ, ћ, љ, њ ili џ i umesto njih prikažu prazne kvadrate ili slova iz drugog fonta. Proveri svako slovo u imenu.</li><li><strong>Napiši datum rečima.</strong> Mesec napisan rečima („12. jun“) lakše je prepoznati nego niz cifara, a to važi i za ćirilicu.</li><li><strong>Proveri naziv mesta.</strong> Nazive restorana i ulica koji su zapisani latinicom na ulazu možeš da napišeš kako ih gosti pamte. Ako ih transkribuješ, proveri da li se slažu sa mapom.</li><li><strong>Otvori preuzetu sliku.</strong> Pre slanja pogledaj gotov PNG ili PDF, a ne samo pregled u editoru.</li></ol>"
      + example('script-cyr', 'Primer na ćirilici', 'Драги пријатељи,\nпозивамо вас на прославу нашег венчања.\n\n[Датум] у [време]\n[Место и адреса]\n\nМолимо вас да потврдите долазак до [рок].')
      + example('script-lat', 'Isti tekst na latinici', 'Dragi prijatelji,\npozivamo vas na proslavu našeg venčanja.\n\n[Datum] u [vreme]\n[Mesto i adresa]\n\nMolimo vas da potvrdite dolazak do [rok].')
      + "<p>Tekstovi za krštenje na ćirilici i latinici su u <a href=\"/vodici/sta-napisati-na-pozivnici-za-krstenje/\">vodiču za krštenje</a>.</p>"
  }
];
