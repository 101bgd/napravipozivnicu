// Original editorial content; HTML is authored here, never supplied by visitors.
const example = (id, title, text) => `<figure class="guide-example"><figcaption><span>${title}</span><button type="button" data-copy-text="${id}" hidden aria-label="Kopiraj primer: ${title}">Kopiraj tekst</button></figcaption><blockquote id="${id}">${text}</blockquote></figure>`;

export default [
  {
    "id": "ko-poziva",
    "title": "Ko poziva na prvi rođendan i kako to da napišeš",
    "html": "<p>Prvi rođendan je zapravo proslava roditelja i cele porodice, jer beba još ne zna šta je rođendan. Zato se poziv najčešće piše u ime roditelja, a ne u ime deteta. Ton je obično topao i emotivan, uz malo humora.</p><ul><li><strong>U ime roditelja:</strong> „Naša [ime] puni godinu dana“. Najčešći izbor, pogodan i za porodicu i za prijatelje.</li><li><strong>U ime bebe:</strong> „Imam godinu dana i pozivam vas na tortu“. Šaljivo, više za prijatelje nego za starije rođake.</li><li><strong>U ime porodice:</strong> kada rođendan organizuju bake i deke ili kada se slavi sa više dece istovremeno.</li></ul><p>Odluči i ko je dobrodošao: samo odrasli, porodice sa decom ili cela porodica. To jednom rečenicom izbegava nesporazume, na primer „deca su dobrodošla“.</p>"
  },
  {
    "id": "primeri",
    "title": "Pet primera teksta za prvi rođendan",
    "html": "<p>Zameni polja u uglastim zagradama. Ako ti neka rečenica ne treba, izbaci je u celosti umesto da ostaviš prazno mesto.</p>"
      + example('first-warm', '1. Toplo, od roditelja', 'Godinu dana nežnosti, osmeha i prvih koraka.\nPozivamo vas na prvi rođendan naše [ime].\n\n[datum] u [vreme]\n[mesto i adresa]\n\nJavite nam do [rok] da li dolazite.')
      + example('first-playful', '2. Šaljivo, u ime bebe', 'Imam godinu dana, dva zuba i mnogo planova za tortu!\nDođite da proslavimo moj prvi rođendan.\n\n[datum] u [vreme]\n[mesto i adresa]\n\nPotvrdite mami ili tati do [rok].')
      + example('first-themed', '3. Uz temu pozivnice', '[Tema, npr. Mali kapetan] puni prvu godinu!\nPridružite nam se u slavlju.\n\n[datum] od [vreme]\n[mesto i adresa]\n\nJavite do [rok] na [kontakt].')
      + example('first-family', '4. Samo za porodicu', 'U krugu najbližih slavimo prvi rođendan naše [ime].\nBiće nam drago da nam se pridružite na porodičnom ručku.\n\n[datum] u [vreme]\n[mesto i adresa]\n\nDeca su dobrodošla. Molimo vas da javite do [rok].')
      + example('first-short', '5. Najkraće', '[ime] ima godinu dana!\n[datum] u [vreme], [mesto i adresa]\nJavite do [rok] na [kontakt].')
  },
  {
    "id": "organizacija",
    "title": "Šta je specifično kod prvog rođendana",
    "html": "<p>Prvi rođendan se razlikuje od kasnijih jer su glavni gosti odrasli, a beba je u središtu pažnje samo nekoliko minuta. Nekoliko stvari vredi uzeti u obzir pre nego što napišeš poziv.</p><ul><li><strong>Vreme slavlja.</strong> Bebe imaju svoj ritam spavanja. Zakaži početak kada je beba odmorna, obično pre podne ili kasnije popodne, i naznači okvirno trajanje.</li><li><strong>Mesto.</strong> Prostor koji je siguran za puzanje i ima mesto za kolica i presvlačenje olakšava dan i bebi i gostima.</li><li><strong>Hrana.</strong> Ako beba prvi put jede tortu, nemoj reklamirati to kao iznenađenje za goste. Napomena o alergijama ili ishrani je korisna samo ako imaš goste sa decom.</li><li><strong>Pokloni.</strong> Ako ne želiš igračke ili želiš doprinos za nešto konkretno, napiši jednu ljubaznu rečenicu na kraju poziva.</li><li><strong>Fotografije.</strong> Ako ne želiš da gosti objavljuju slike bebe na društvenim mrežama, to je legitimna želja. Reci je na proslavi, a ne u pozivu.</li></ul><p>Kada tekst bude spreman, izaberi dizajn koji odgovara temi i <a href=\"/pozivnice-za-prvi-rodjendan/\">napravi pozivnicu za prvi rođendan</a>. Savete o tome kada slati i kako tražiti odgovor nađi u <a href=\"/vodici/kako-traziti-potvrdu-dolaska-na-pozivnici/\">vodiču o potvrdi dolaska</a>.</p>"
  }
];
