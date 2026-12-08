// Original editorial content; HTML is authored here, never supplied by visitors.
const example = (id, title, text) => `<figure class="guide-example"><figcaption><span>${title}</span><button type="button" data-copy-text="${id}" hidden aria-label="Kopiraj primer: ${title}">Kopiraj tekst</button></figcaption><blockquote id="${id}">${text}</blockquote></figure>`;

export default [
  {
    "id": "kada",
    "title": "Kada i kako pozvati goste da upoznaju bebu",
    "html": "<p>Proslava rođenja nema fiksan termin. Neke porodice pozivaju goste već u prvim nedeljama, a neke čekaju nekoliko meseci da se beba i porodica naviknu na novi ritam. Pozivnica treba da pokaže da je to opuštena prilika za upoznavanje, a ne obaveza za porodilju.</p><ul><li><strong>Kratko trajanje.</strong> Napiši od kada do kada traje okupljanje, na primer „od 15 do 17 časova“. Gosti tada znaju kada da dođu i kada da odu.</li><li><strong>Pomoć u organizaciji.</strong> Ako baka ili neko iz porodice prima potvrde, upiši njen kontakt, a ne kontakt porodilje.</li><li><strong>Zdravlje bebe.</strong> Možeš ljubazno da zamoliš goste koji su prehlađeni da ostanu kod kuće. Jedna blaga rečenica je dovoljna.</li><li><strong>Pokloni.</strong> Mnoge porodice radije biraju novčani dar ili ništa. Ako to želiš, napiši na kraju, bez detaljnog objašnjenja.</li></ul>"
  },
  {
    "id": "primeri",
    "title": "Primeri teksta za proslavu rođenja deteta",
    "html": "<p>Tekstovi su napisani tako da važe i za dečaka i za devojčicu. Zameni polja u zagradama i prilagodi rečenice.</p>"
      + example('newborn-simple', '1. Jednostavno obaveštenje', 'Stigla je naša [ime]!\nPozivamo vas da je upoznate i podelite našu radost.\n\n[datum], od [vreme] do [vreme]\n[mesto i adresa]\n\nMolimo vas da javite do [rok] da li dolazite.')
      + example('newborn-warm', '2. Toplo i lično', 'Naš svet je postao veći za jednu malu osobu.\nDođite da upoznate [ime] i proslavite sa nama.\n\n[datum] u [vreme]\n[mesto i adresa]\n\nJavite do [rok] na [kontakt].')
      + example('newborn-playful', '3. Šaljivo', 'Nova šefica kuće je stigla i traži goste!\nDođite na tortu i da upoznate [ime].\n\n[datum] u [vreme]\n[mesto i adresa]\n\nPotvrda do [rok].')
      + example('newborn-grandparents', '4. Od baka i deka', 'Sa velikom radošću pozivamo vas na proslavu rođenja našeg unuka [ime].\n\n[datum] u [vreme]\n[mesto i adresa]\n\nMolimo vas da potvrdite dolazak do [rok].')
      + "<p>Kada je tekst spreman, pogledaj <a href=\"/pozivnice-za-rodjenje-deteta/\">pozivnice za rođenje deteta</a> i izaberi dizajn u kome ime bebe ima dovoljno prostora.</p>"
  },
  {
    "id": "ime",
    "title": "Ime bebe na pozivnici: pravopis i raspored",
    "html": "<p>Ime je najvažnija reč na pozivnici, pa se vredi zaustaviti na detaljima koji se najčešće previde.</p><ul><li><strong>Napiši ime onako kako će se koristiti.</strong> Ako beba ima dva imena, odluči da li ih pišeš oba ili samo prvo. Gosti će ga pamtiti u obliku u kome ga vide.</li><li><strong>Veliko ili malo slovo.</strong> Ime se piše velikim početnim slovom, a ako koristiš dizajn sa velikim slovima, proveri da li se slova sa kvačicama (č, ć, š, ž, đ) lepo prikazuju.</li><li><strong>Dugo ime.</strong> Pri dugim imenima smanji veličinu ili izaberi raspored sa više slobodnog prostora, pre nego što skratiš ime.</li><li><strong>Latinica ili ćirilica.</strong> Biraj jedno pismo za celu pozivnicu. Uputstvo o tome nađi u vodiču o izboru pisma.</li></ul><p>Pre preuzimanja otvori sliku na telefonu i pročitaj ime naglas. To je najlakši način da uočiš slovnu grešku.</p>"
  }
];
