// Original editorial content; HTML is authored here, never supplied by visitors.
const example = (id, title, text) => `<figure class="guide-example"><figcaption><span>${title}</span><button type="button" data-copy-text="${id}" hidden aria-label="Kopiraj primer: ${title}">Kopiraj tekst</button></figcaption><blockquote id="${id}">${text}</blockquote></figure>`;

export default [
  {
    "id": "zasto",
    "title": "Kako napisati napomenu o poklonima",
    "html": "<p>Pitanje poklona je među onim stvarima o kojima gosti najviše razmišljaju, a najmanje se usuđuju da pitaju. Jedna kratka rečenica na pozivnici uklanja nelagodu za obe strane. Ključ je da zvuči kao želja, a ne kao uslov.</p><ul><li><strong>Budi kratak.</strong> Jedna rečenica na kraju poziva. Duže objašnjenje deluje kao da je pitanje poklona važnije od proslave.</li><li><strong>Ne objašnjavaj zašto.</strong> „Radije bismo da nema poklona“ je dovoljno. Nije potrebno da nabrajaš razloge.</li><li><strong>Ne stavljaj u naslov.</strong> Napomena ide pri dnu, posle datuma, mesta i potvrde dolaska.</li><li><strong>Za strane goste.</strong> Ako imaš goste iz inostranstva ili iz drugih sredina, jasnije je da napišeš šta tačno želiš (novac, doprinos, ništa) umesto da pretpostavljaš da će razumeti.</li></ul>"
  },
  {
    "id": "primeri",
    "title": "Primeri formulacija za različite povode",
    "html": "<p>Izaberi rečenicu koja zvuči kao ti i prilagodi je povodu.</p>"
      + example('gift-none', '1. Bez poklona', 'Vaše prisustvo je najlepši poklon.')
      + example('gift-wedding', '2. Venčanje, bez poklona ili uz doprinos', 'Najveći poklon biće nam vaše društvo. Ako želite da nas darujete, rado ćemo primiti doprinos za naš zajednički početak.')
      + example('gift-child', '3. Dečji rođendan', 'Najviše nas raduje vaše društvo. Ako želite da ponesete poklon, [ime] voli [interesovanje, npr. knjige i slagalice].')
      + example('gift-baby', '4. Rođenje deteta', 'Ne tražimo poklone, dovoljno nam je što ćete biti sa nama. Hvala vam na pažnji.')
      + example('gift-18', '5. 18. rođendan', 'Poklone ne očekujem, a ako želiš da me obradujete, ostavi mi lepu poruku ili uspomenu.')
      + "<p>Ako ti ni jedna ne odgovara, pogledaj tekstove za <a href=\"/vodici/tekstovi-za-pozivnice-za-vencanje/\">venčanje</a>, <a href=\"/vodici/tekstovi-za-pozivnice-za-18-rodjendan/\">18. rođendan</a> i <a href=\"/vodici/tekstovi-za-pozivnice-za-deciji-rodjendan/\">dečji rođendan</a>, gde su cele pozivnice.</p>"
  }
];
