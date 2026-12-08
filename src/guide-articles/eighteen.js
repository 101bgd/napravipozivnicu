// Original editorial content; HTML is authored here, never supplied by visitors.
const example = (id, title, text) => `<figure class="guide-example"><figcaption><span>${title}</span><button type="button" data-copy-text="${id}" hidden aria-label="Kopiraj primer: ${title}">Kopiraj tekst</button></figcaption><blockquote id="${id}">${text}</blockquote></figure>`;

export default [
  {
    "id": "ton",
    "title": "Kako da izabereš ton poziva za 18. rođendan",
    "html": "<p>Osamnaesti rođendan je prelaz između dečje proslave i prve „prave“ žurke, pa ton poziva zavisi od toga kakvo slavlje planiraš. Pre pisanja odgovori sebi na tri pitanja: ko dolazi, gde se slavi i da li je to žurka ili svečana večera.</p><ul><li><strong>Žurka sa društvom:</strong> kratke rečenice, humor, nešto što zvuči kao ti. Gosti su vršnjaci, pa nema potrebe za zvaničnim tonom.</li><li><strong>Večera sa porodicom i prijateljima:</strong> toplije i svečanije, uz zahvalnost što ljudi dolaze. Dobro je da jasno piše kada počinje večera.</li><li><strong>Mešovito slavlje:</strong> neutralan ton koji odgovara i drugarima i bakama. Izbegni žargon, ali ne piši ni previše zvanično.</li></ul><p>Ako pozivnicu šalješ i roditeljima gostiju, na kraju dodaj do kada se završava slavlje. To roditeljima olakšava organizaciju prevoza.</p>"
  },
  {
    "id": "primeri",
    "title": "Šest primera teksta za 18. rođendan",
    "html": "<p>Svaki primer je kratak da bi stao na pozivnicu. Zameni polja u uglastim zagradama svojim podacima.</p>"
      + example('eighteen-simple', '1. Jednostavno', 'Punim 18 i slavim!\nDođi da zajedno proslavimo.\n\n[datum] u [vreme]\n[mesto i adresa]\n\nJavi do [rok] da li dolaziš.\n[ime]')
      + example('eighteen-party', '2. Za žurku', 'Osamnaest godina, jedna noć, tvoje društvo.\nIme na listi već stoji, fali samo tvoj dolazak.\n\n[datum], od [vreme]\n[mesto i adresa]\n\nPotvrdi do [rok]: [kontakt]')
      + example('eighteen-dinner', '3. Za svečanu večeru', 'Sa zahvalnošću i radošću pozivam vas\nna proslavu svog 18. rođendana.\n\nVečera će biti upriličena [datum] u [vreme]\nu [naziv mesta, adresa].\n\nMolim vas da dolazak potvrdite do [rok].\n[ime]')
      + example('eighteen-parents', '4. Poziv koji šalju roditelji', 'Naša [ime] ulazi u punoletstvo!\nSa radošću vas pozivamo da to proslavimo zajedno.\n\n[datum] u [vreme]\n[mesto i adresa]\n\nPotvrdu dolaska očekujemo do [rok] na [kontakt].')
      + example('eighteen-theme', '5. Tematska žurka', 'Dress code: [tema, npr. crna i zlatna].\nMuzika: dobra. Torta: još bolja.\n\nSlavim 18. rođendan [datum] u [vreme]\n[mesto i adresa]\n\nJavi do [rok] da li stižeš.')
      + example('eighteen-short', '6. Samo osnovno', '[ime] slavi 18. rođendan\n[datum] u [vreme]\n[mesto i adresa]\nPotvrdi dolazak do [rok]')
  },
  {
    "id": "detalji",
    "title": "Detalji koje gosti zaborave da pitaju",
    "html": "<p>Kod žurki najviše nesporazuma nastaje oko stvari koje autor smatra očiglednim. Prođi kroz ovu listu i dodaj samo ono što je za tvoje slavlje važno.</p><ul><li><strong>Dress code:</strong> jedna rečenica je dovoljna.</li><li><strong>Do kada traje:</strong> pomaže gostima mlađim od 18 i njihovim roditeljima.</li><li><strong>Da li se plaća ulaz ili piće:</strong> ako je slavlje u lokalu, bolje je da gosti to znaju unapred.</li><li><strong>Da li je dozvoljeno da dovedu nekoga:</strong> napiši „poziv važi za jednu osobu“ ili „možeš da povedeš prijatelja“.</li><li><strong>Rok za potvrdu:</strong> bez roka nećeš znati koliko ljudi dolazi kada rezervišeš prostor.</li></ul><p>Ako ti je preostalo malo mesta na pozivnici, detalje pošalji u poruci uz sliku, a na pozivnici ostavi ime, datum, vreme i mesto. Za slanje preko telefona pogledaj <a href=\"/vodici/kako-poslati-digitalnu-pozivnicu-viber-whatsapp/\">vodič za Viber i WhatsApp</a>.</p>"
  }
];
