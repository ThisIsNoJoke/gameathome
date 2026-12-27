// src/games/malen-raten/words.ts — Begriffe zum Malen. Einfach ergänzen, die Tests prüfen Dopplungen und Länge.
const list = (s: string) => s.split(",").map((w) => w.trim()).filter(Boolean);

/** Dinge mit klarer Form, auch für Kinder */
export const EASY = list(`
Apfel, Banane, Birne, Erdbeere, Kirsche, Ananas, Karotte, Tomate, Pilz, Brezel, Pizza, Spiegelei, Käse, Eis am Stiel, Torte, Lutscher, Hamburger, Pommes, Brot, Maiskolben,
Hund, Katze, Maus, Elefant, Giraffe, Löwe, Schlange, Schildkröte, Pinguin, Ente, Eule, Schwein, Kuh, Pferd, Schaf, Hase, Igel, Fisch, Hai, Wal, Krake, Krebs, Schnecke, Spinne, Biene, Schmetterling, Marienkäfer, Frosch, Krokodil, Affe, Bär, Fuchs, Flamingo, Papagei, Kamel, Zebra, Dinosaurier, Drache, Einhorn,
Haus, Zelt, Burg, Kirche, Leuchtturm, Windmühle, Brücke, Iglu, Leiter, Zaun, Tür, Fenster, Treppe, Bett, Stuhl, Tisch, Sofa, Lampe, Kerze, Uhr, Spiegel, Badewanne, Toilette, Dusche, Schrank,
Auto, Bus, Traktor, Fahrrad, Motorrad, Zug, Flugzeug, Hubschrauber, Rakete, Segelboot, U-Boot, Heißluftballon, Feuerwehrauto, Bagger, Schlitten, Skateboard,
Sonne, Mond, Stern, Wolke, Regenbogen, Blitz, Schneemann, Schneeflocke, Berg, Vulkan, Insel, Palme, Baum, Tannenbaum, Blume, Kaktus, Kleeblatt, Blatt, Lagerfeuer, Regen,
Brille, Hut, Krone, Schuh, Socke, Handschuh, Hose, Kleid, T-Shirt, Krawatte, Rucksack, Regenschirm, Ring, Koffer,
Hand, Fuß, Auge, Nase, Ohr, Zahn, Zunge, Herz, Skelett, Bart, Zopf,
Schere, Hammer, Säge, Messer, Gabel, Löffel, Tasse, Flasche, Topf, Schlüssel, Bleistift, Buch, Brief, Besen, Zahnbürste, Luftballon, Geschenk, Würfel, Fußball, Drachen, Teddybär, Puppe, Roboter, Gespenst, Kürbis, Anker, Schatzkiste, Angel, Ampel, Handy, Fernseher, Kamera, Gitarre, Trommel, Trompete, Klavier, Glocke, Glühbirne, Pinsel, Lupe, Osterei, Engel, Hexe, Pirat, Clown, König, Ritter, Mumie, Meerjungfrau
`);

/** Tätigkeiten, Orte, Zusammengesetztes und Redensarten */
export const HARD = list(`
Schnarchen, Niesen, Kitzeln, Tauchen, Zaubern, Jonglieren, Träumen, Bügeln, Staubsaugen, Zähneputzen, Klettern, Seilspringen, Angeln gehen, Skifahren, Eislaufen, Tanzen, Verstecken, Aufwachen, Umarmen, Weinen, Abwaschen, Grillen, Verschlafen, Purzelbaum, Handstand, Kissenschlacht, Tauziehen, Armdrücken, Limbo, Yoga,
Stau, Kreuzung, Tankstelle, Flughafen, Bahnhof, Baustelle, Supermarkt, Schwimmbad, Zirkus, Zoo, Bibliothek, Museum, Kino, Friedhof, Campingplatz, Spielplatz, Bauernhof, Achterbahn, Riesenrad, Karussell, Freibad, Wüste, Dschungel, Wasserfall, Tropfsteinhöhle, Nordpol, Weltall, Schwarzes Loch,
Hochzeit, Geburtstag, Silvester, Ostern, Karneval, Schultüte, Klassenfahrt, Hausaufgaben, Elternabend, Zeugnis, Mittagspause, Urlaub, Umzug, Führerschein, Prüfung, Flohmarkt, Picknick, Schnitzeljagd, Weltmeister, Siegerehrung,
Zahnarzt, Friseur, Feuerwehrmann, Polizist, Kellner, Gärtner, Detektiv, Astronaut, Bäcker, Einbrecher, Schiedsrichter, Dirigent, Taucher, Imker, Postbote, Schornsteinfeger, Dachdecker, Richter, Babysitter, Superheld,
Sonnenbrand, Muskelkater, Schluckauf, Mückenstich, Gänsehaut, Kopfschmerzen, Beule, Pflaster, Gips, Lampenfieber, Höhenangst, Albtraum, Ohrwurm, Heißhunger, Fernweh, Langeweile, Eifersucht, Schadenfreude, Glückspilz, Angsthase, Pechvogel, Bücherwurm, Wasserratte, Faulpelz, Morgenmuffel, Naschkatze, Schlafmütze, Frechdachs, Leseratte, Nachteule,
Schwerkraft, Echo, Schatten, Spiegelbild, Zeitreise, Überraschung, Geheimnis, Stromausfall, Hochwasser, Lawine, Erdbeben, Sonnenfinsternis, Sternschnuppe, Gewitter, Klimaanlage, Fernbedienung, Waschmaschine, Staubsauger, Rasenmäher, Kettensäge, Taschenlampe, Fallschirm, Hängematte, Mausefalle, Vogelscheuche, Sandburg, Flaschenpost, Bumerang, Labyrinth, Fata Morgana, Sackgasse, Umleitung, Rolltreppe, Drehtür, Notausgang, Falschparker, Blitzer, Selfie, Funkloch, Passwort, Akku leer,
Tomaten auf den Augen, Schwein haben, Den Faden verlieren, Kalte Füße, Dicke Luft, Perlen vor die Säue, Elefant im Porzellanladen, Nadel im Heuhaufen, Auf Wolke sieben, Eine lange Nase
`);
