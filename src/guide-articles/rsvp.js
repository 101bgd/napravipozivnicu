// Original editorial content; HTML is authored here, never supplied by visitors.
const example = (id, title, text) => `<figure class="guide-example"><figcaption><span>${title}</span><button type="button" data-copy-text="${id}" hidden aria-label="Kopiraj primer: ${title}">Kopiraj tekst</button></figcaption><blockquote id="${id}">${text}</blockquote></figure>`;

export default [
  {
    "id": "kada",
    "title": "Koliko ranije poslati pozivnicu",
    "html": "<p>Idealno vreme zavisi od vrste proslave i od toga koliko gosti moraju da se organizuju. Ovo su okvirne preporuke, a ne pravilo.</p><ul><li><strong>Dečji rođendan:</strong> oko dve nedelje ranije. Roditelji treba da uklope termin među vikend obaveze, a ti da znaš broj dece.</li><li><strong>18. rođendan:</strong> dve do tri nedelje ranije, a ako se slavi u lokalu sa rezervacijom, i nešto ranije.</li><li><strong>Krštenje:</strong> tri do četiri nedelje, jer dolaze i rođaci iz drugih mesta, a kumovi i porodica se obično pozovu i ranije, usmeno.</li><li><strong>Venčanje:</strong> šest do osam nedelja ranije, a za goste koji putuju ili dolaze iz inostranstva i nekoliko meseci. Ako je termin poznat odavno, možeš poslati kratku najavu datuma, a pozivnicu tek kasnije.</li><li><strong>Proslava rođenja deteta:</strong> dve do tri nedelje, uz prilagođavanje zdravlju bebe i majke.</li></ul><p>Ako pozivnicu šalješ prekasno, gosti će već imati druge planove. Ako je pošalješ previše rano, zaboraviće na nju. Zato je najbolje da rok za potvrdu staviš nedelju do deset dana pre događaja.</p>"
  },
  {
    "id": "potvrda",
    "title": "Kako da tražiš potvrdu dolaska",
    "html": "<p>Najčešća greška je da se na pozivnici napiše „potvrdite dolazak“ bez ikakvih daljih informacija. Gosti tada ne znaju kome da se jave ni do kada. Dobra potvrda ima tri dela:</p><ol><li><strong>Kome:</strong> ime i broj telefona ili aplikacija, na primer „javi se Milici na Viber“.</li><li><strong>Do kada:</strong> konkretan datum, a ne „što pre“.</li><li><strong>Šta se javlja:</strong> da li dolazi i koliko osoba, ako je poziv za porodicu.</li></ol>"
      + example('rsvp-short', 'Kratka formulacija', 'Molimo te da potvrdiš dolazak do [datum] na [broj telefona].')
      + example('rsvp-family', 'Za porodice sa decom', 'Javite nam do [datum] ko sve dolazi i da li imate posebne zahteve u ishrani: [kontakt].')
      + example('rsvp-casual', 'Opušteno', 'Samo mi javi do [datum] da li stižeš, da znam koliko torte da naručim.')
      + "<p>Ako dobiješ odgovor tek posle roka, ne zameraj. Pošalji gostima koji se nisu javili kratku, ljubaznu poruku, na primer: „Samo da proverimo da li si dobio pozivnicu.“ Često je razlog zaboravnost, ne odbijanje.</p>"
  },
  {
    "id": "evidencija",
    "title": "Spisak gostiju i praćenje odgovora",
    "html": "<p>Za dečji rođendan ili manje slavlje dovoljna je beležnica ili beleška u telefonu. Za venčanje i veća slavlja korisna je tabela sa kolonama: ime, kontakt, poslata pozivnica, odgovor, broj osoba, napomena.</p><ul><li><strong>Pravi spisak odmah.</strong> Dodaj sve koje želiš da pozoveš, pa tek onda zaokruži listu prema prostoru i budžetu.</li><li><strong>Označi ko je dobio pozivnicu.</strong> Kod slanja preko poruka lako se zaboravi ko je ostao nepozvan.</li><li><strong>Zabeleži i odgovore „ne mogu“.</strong> Oni ti oslobađaju mesta i pomažu da proceniš koliko gostiju stvarno dolazi.</li><li><strong>Računaj na odstupanje.</strong> Uobičajeno je da se neki gosti odazovu, a ne dođu, i obrnuto, pa broj za ketering i torte planiraj sa malom rezervom.</li></ul><p>Pozivnicu možeš da napraviš za nekoliko minuta, a poslati je gostima možeš preko iste aplikacije u kojoj vodiš odgovore. Pogledaj <a href=\"/vodici/kako-poslati-digitalnu-pozivnicu-viber-whatsapp/\">kako da pošalješ digitalnu pozivnicu</a>.</p>"
  }
];
