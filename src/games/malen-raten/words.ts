// src/games/malen-raten/words.ts — Begriffe zum Malen, nach Kategorien. Einfach ergänzen, die Tests prüfen Dopplungen und Länge.
// Liegt nur auf dem Server: Der Browser darf diese Datei nicht importieren, sonst kann jeder nachsehen.
import type { Cat } from "./shared";

const list = (s: string) => s.split(",").map((w) => w.trim().replace(/\s+/g, " ")).filter(Boolean);

export const WORDS: Record<Cat, { easy: string[]; hard: string[] }> = {
  // Tiere
  tiere: {
    easy: list(`
      Hund, Katze, Maus, Ratte, Hamster, Meerschweinchen, Kaninchen, Hase, Igel, Eichhörnchen, Maulwurf, Fledermaus, Fuchs, Wolf, Bär, Eisbär, Pandabär, Koala, Waschbär, Dachs, Biber, Otter, Reh,
      Hirsch, Elch, Rentier, Wildschwein, Schwein, Ferkel, Kuh, Kalb, Stier, Schaf, Lamm, Ziege, Pferd, Pony, Fohlen, Esel, Zebra, Giraffe, Elefant, Nashorn, Nilpferd, Löwe, Tiger, Leopard, Gepard,
      Panther, Affe, Gorilla, Schimpanse, Kamel, Lama, Känguru, Faultier, Ameisenbär, Gürteltier, Stinktier, Huhn, Hahn, Küken, Ente, Gans, Schwan, Truthahn, Taube, Spatz, Amsel, Rabe, Specht, Eule,
      Adler, Falke, Geier, Papagei, Kolibri, Pfau, Flamingo, Storch, Pelikan, Pinguin, Möwe, Strauß, Fisch, Goldfisch, Hai, Wal, Delfin, Robbe, Walross, Krake, Tintenfisch, Qualle, Seestern,
      Seepferdchen, Krebs, Hummer, Garnele, Muschel, Schildkröte, Krokodil, Schlange, Eidechse, Chamäleon, Frosch, Kröte, Molch, Schnecke, Regenwurm, Spinne, Biene, Wespe, Hummel, Fliege, Mücke,
      Schmetterling, Raupe, Marienkäfer, Käfer, Ameise, Libelle, Grashüpfer, Floh, Skorpion, Tausendfüßler, Dinosaurier, Mammut, Kuhfladen, Vogelnest, Spinnennetz, Bienenstock, Ameisenhaufen,
      Schneckenhaus, Hundehütte, Hundeknochen, Pfote, Feder, Geweih, Rüssel, Pferdeschwanz, Ei, Aquarium, Vogelkäfig, Hufeisen, Pudel, Dackel, Welpe, Kätzchen`),
    hard: list(`
      Erdmännchen, Hyäne, Schakal, Luchs, Puma, Jaguar, Ozelot, Antilope, Gazelle, Gnu, Büffel, Bison, Yak, Steinbock, Gämse, Alpaka, Dromedar, Tapir, Okapi, Orang-Utan, Pavian, Lemur, Gibbon,
      Schnabeltier, Beuteltier, Wombat, Stachelschwein, Murmeltier, Siebenschläfer, Wiesel, Marder, Hermelin, Frettchen, Nerz, Chinchilla, Spitzmaus, Feldmaus, Wühlmaus, Lemming, Bisamratte, Seeotter,
      Seelöwe, Seekuh, Seeelefant, Orca, Blauwal, Pottwal, Buckelwal, Narwal, Hammerhai, Weißer Hai, Rochen, Aal, Lachs, Forelle, Karpfen, Hecht, Thunfisch, Hering, Scholle, Kugelfisch, Clownfisch,
      Schwertfisch, Piranha, Wels, Anglerfisch, Fliegender Fisch, Seeigel, Seeanemone, Koralle, Schwamm, Einsiedlerkrebs, Languste, Auster, Miesmuschel, Weinbergschnecke, Nacktschnecke, Blutegel,
      Bandwurm, Holzwurm, Seidenraupe, Heuschrecke, Grille, Kakerlake, Wanze, Laus, Zecke, Milbe, Motte, Glühwürmchen, Hirschkäfer, Maikäfer, Mistkäfer, Borkenkäfer, Ohrwurm, Gottesanbeterin,
      Hornisse, Bienenkönigin, Wasserläufer, Vogelspinne, Kreuzspinne, Weberknecht, Assel, Bussard, Habicht, Uhu, Schleiereule, Kuckuck, Kakadu, Wellensittich, Kanarienvogel, Nymphensittich, Tukan,
      Nashornvogel, Eisvogel, Zaunkönig, Rotkehlchen, Meise, Fink, Star, Schwalbe, Lerche, Nachtigall, Elster, Krähe, Dohle, Eichelhäher, Kranich, Reiher, Ibis, Albatros, Kormoran, Papageientaucher,
      Fasan, Rebhuhn, Wachtel, Perlhuhn, Auerhahn, Emu, Kiwi, Kobra, Python, Boa, Klapperschlange, Ringelnatter, Kreuzotter, Blindschleiche, Leguan, Gecko, Komodowaran, Alligator, Kaulquappe,
      Laubfrosch, Feuersalamander, Axolotl, Galapagos-Schildkröte, Tyrannosaurus, Stegosaurus, Triceratops, Flugsaurier, Langhals-Dinosaurier, Säbelzahntiger, Urvogel, Bernhardiner, Dalmatiner,
      Schäferhund, Mops, Bulldogge, Windhund, Boxer, Labrador, Husky, Chihuahua, Terrier, Rottweiler, Neufundländer, Perserkatze, Siamkatze, Straßenköter, Hirtenhund, Blindenhund, Polizeihund,
      Schlittenhund, Wachhund, Spürhund, Zugvogel, Brieftaube, Rennpferd, Ackergaul, Zirkuspferd, Milchkuh, Legehenne, Kampfhahn, Zuchtbulle, Mutterschaf, Ziegenbock, Schwarzes Schaf, Leitwolf, Rudel,
      Vogelschwarm, Fischschwarm, Schafherde, Elefantenherde, Kuhherde, Stoßzahn, Löwenmähne, Haifischflosse, Giftzahn, Tigerfell, Stachel, Kokon, Froschlaich, Winterschlaf, Fuchsbau, Biberdamm,
      Dachsbau, Mauseloch, Hasenstall, Schweinestall, Pferdestall, Hühnerstall, Ententeich, Futternapf, Katzenklo, Kratzbaum, Hundeleine, Maulkorb, Hundekorb, Katzenkorb, Hamsterrad, Vogelhaus,
      Fressnapf, Terrarium, Fischglas, Sattel, Zügel, Steigbügel, Kuhglocke, Honigwabe, Entenfamilie, Gänsemarsch, Kaninchenbau, Löwenbändiger, Hundefriseur, Katzenbuckel, Bärentatze, Hundeschule,
      Tierarzt, Tierheim, Artenschutz, Futterstelle, Köder, Fährte`),
  },
  // Essen und Trinken
  essen: {
    easy: list(`
      Apfel, Birne, Banane, Orange, Zitrone, Kirsche, Erdbeere, Himbeere, Brombeere, Heidelbeere, Weintraube, Pflaume, Pfirsich, Melone, Wassermelone, Ananas, Kokosnuss, Kiwifrucht, Mango, Avocado,
      Tomate, Gurke, Karotte, Kartoffel, Zwiebel, Knoblauch, Paprika, Mais, Erbse, Bohne, Salat, Kohl, Brokkoli, Blumenkohl, Radieschen, Spargel, Pilz, Kürbis, Aubergine, Brot, Brötchen, Brezel,
      Croissant, Toast, Sandwich, Hamburger, Hotdog, Pommes, Pizza, Spaghetti, Nudeln, Reis, Suppe, Spiegelei, Käse, Wurst, Bratwurst, Schinken, Speck, Steak, Hähnchen, Fischstäbchen, Butter, Honig,
      Marmelade, Zucker, Salz, Pfeffer, Ketchup, Senf, Schokolade, Bonbon, Lutscher, Kaugummi, Gummibärchen, Keks, Lebkuchen, Kuchen, Torte, Muffin, Donut, Waffel, Pfannkuchen, Eis, Eis am Stiel,
      Popcorn, Chips, Nuss, Erdnuss, Milch, Wasser, Saft, Limonade, Cola, Kaffee, Tee, Kakao, Bier, Wein, Sekt, Cocktail, Milchshake, Strohhalm, Apfelsaft, Apfelkuchen, Käsebrot, Eiswürfel,
      Zuckerwatte, Teebeutel, Kaffeebohne, Pudding, Döner, Schnitzel, Knödel, Müsli, Joghurt, Sahne, Quark, Rosinen, Maiskolben, Bratapfel, Obstkorb, Nussknacker, Sushi, Taco, Fischgräte, Brotkorb,
      Milchflasche, Apfelbaum, Butterbrot`),
    hard: list(`
      Papaya, Granatapfel, Feige, Dattel, Litschi, Maracuja, Limette, Grapefruit, Mandarine, Blutorange, Aprikose, Nektarine, Mirabelle, Stachelbeere, Johannisbeere, Preiselbeere, Holunderbeere,
      Rhabarber, Quitte, Drachenfrucht, Sternfrucht, Zucchini, Fenchel, Sellerie, Lauch, Mangold, Spinat, Grünkohl, Rotkohl, Rosenkohl, Kohlrabi, Rote Bete, Rettich, Artischocke, Chicorée, Rucola,
      Feldsalat, Eisbergsalat, Kopfsalat, Süßkartoffel, Ingwer, Meerrettich, Chilischote, Peperoni, Olive, Linse, Kichererbse, Sojabohne, Champignon, Steinpilz, Pfifferling, Trüffel, Walnuss,
      Haselnuss, Mandel, Cashewkern, Pistazie, Marone, Sonnenblumenkerne, Vollkornbrot, Baguette, Knäckebrot, Zwieback, Fladenbrot, Laugenstange, Bagel, Rosinenbrötchen, Milchbrötchen, Schwarzbrot,
      Knoblauchbrot, Semmelknödel, Kartoffelpuffer, Bratkartoffeln, Kartoffelbrei, Kartoffelsalat, Nudelsalat, Gurkensalat, Tomatensalat, Obstsalat, Nudelauflauf, Lasagne, Ravioli, Tortellini,
      Spätzle, Maultaschen, Gnocchi, Risotto, Paella, Couscous, Ratatouille, Gulasch, Rouladen, Sauerbraten, Schweinshaxe, Spanferkel, Frikadelle, Leberkäse, Weißwurst, Currywurst, Leberwurst,
      Blutwurst, Salami, Mettbrötchen, Kasseler, Gänsebraten, Hähnchenschenkel, Entenbrust, Lammkeule, Wiener Schnitzel, Cordon bleu, Königsberger Klopse, Labskaus, Sauerkraut, Eisbein, Linsensuppe,
      Hühnersuppe, Tomatensuppe, Kürbissuppe, Erbsensuppe, Zwiebelsuppe, Buchstabensuppe, Nudelsuppe, Eintopf, Rollmops, Matjes, Räucherlachs, Fischbrötchen, Kaviar, Rührei, Omelett, Frühstücksei,
      Käsefondue, Raclette, Käsespätzle, Käseplatte, Camembert, Mozzarella, Parmesan, Schafskäse, Schweizer Käse, Schmelzkäse, Frischkäse, Frühlingsrolle, Burrito, Falafel, Gyros, Kebab, Bratnudeln,
      Reispfanne, Sojasoße, Mayonnaise, Olivenöl, Essig, Salatsoße, Bratensoße, Pesto, Erdnussbutter, Nougatcreme, Marmeladenbrot, Honigbrötchen, Ahornsirup, Zimt, Zimtstange, Zimtschnecke, Vanille,
      Muskatnuss, Kümmel, Petersilie, Schnittlauch, Basilikum, Rosmarin, Minze, Lorbeerblatt, Currypulver, Berliner, Käsekuchen, Marmorkuchen, Streuselkuchen, Bienenstich, Baumkuchen, Donauwelle,
      Gugelhupf, Zwetschgenkuchen, Erdbeertorte, Apfelstrudel, Sachertorte, Tiramisu, Obsttorte, Eisbombe, Eistorte, Windbeutel, Eclair, Makrone, Vanillekipferl, Christstollen, Spekulatius,
      Dominostein, Marzipan, Nougat, Praline, Trüffelpraline, Schokoriegel, Schokokuss, Schokohase, Lakritz, Brause, Karamell, Baiser, Götterspeise, Milchreis, Grießbrei, Kaiserschmarrn, Rote Grütze,
      Vanillesoße, Spaghettieis, Bananensplit, Eisbecher, Eiswaffel, Softeis, Schlagsahne, Zuckerguss, Streusel, Salzstange, Erdnussflips, Reiswaffel, Müsliriegel, Haferflocken, Cornflakes, Espresso,
      Cappuccino, Latte Macchiato, Eiskaffee, Eistee, Kamillentee, Pfefferminztee, Grüner Tee, Früchtetee, Mineralwasser, Leitungswasser, Orangensaft, Tomatensaft, Traubensaft, Multivitaminsaft,
      Smoothie, Buttermilch, Sojamilch, Glühwein, Punsch, Bowle, Rotwein, Weißwein, Champagner, Schnaps, Likör, Whisky, Weizenbier, Bierfass, Bierkrug, Weinflasche, Weinglas, Sektkorken, Korkenzieher,
      Weinberg, Pausenbrot, Fertiggericht, Tiefkühlpizza, Resteessen, Mitternachtssnack, Sonntagsbraten, Schulessen, Festmahl, Vorspeise, Nachtisch, Speisekarte, Trinkgeld, Kochrezept, Diät,
      Heißhunger, Vegetarier, Löwenanteil, Fingerfood, Buffet, Kaffeeklatsch, Pommesbude, Eisdiele, Brunch, Frühstück, Abendbrot, Picknickkorb, Vesperdose, Proviant, Angebrannt, Versalzen, Zu scharf,
      Schimmel, Krümel, Kaffeefleck, Fettnäpfchen, Futterneid, Naschkatze`),
  },
  // Pflanzen und Natur
  natur: {
    easy: list(`
      Baum, Tannenbaum, Palme, Blume, Rose, Tulpe, Sonnenblume, Gänseblümchen, Löwenzahn, Kaktus, Kleeblatt, Blatt, Ast, Wurzel, Gras, Wiese, Wald, Berg, Tal, Hügel, Vulkan, Insel, Strand, Meer,
      Welle, See, Fluss, Bach, Wasserfall, Teich, Pfütze, Wüste, Stein, Felsen, Sand, Höhle, Eisberg, Feuer, Lagerfeuer, Rauch, Eichel, Kastanie, Tannenzapfen, Busch, Hecke, Dorn, Moos, Seerose,
      Pusteblume, Blumenstrauß, Blumentopf, Blumenwiese, Baumstamm, Baumstumpf, Laubhaufen, Heuhaufen, Fliegenpilz, Bambus, Efeu, Schilf, Samen, Getreide, Feld, Acker, Weg, Klippe, Gletscher, Sumpf,
      Dschungel, Holz, Maisfeld, Muschelstrand, Sandburg, Kieselstein, Diamant, Kristall, Gold, Baumhaus, Astloch, Rosenstrauß, Vogelnest im Baum`),
    hard: list(`
      Eiche, Birke, Buche, Trauerweide, Fichte, Kiefer, Ahorn, Ahornblatt, Linde, Pappel, Mammutbaum, Olivenbaum, Kirschbaum, Kirschblüte, Kokospalme, Zitronenbaum, Orangenbaum, Birnbaum, Nussbaum,
      Bonsai, Mangrove, Lilie, Orchidee, Nelke, Narzisse, Krokus, Schneeglöckchen, Maiglöckchen, Veilchen, Stiefmütterchen, Vergissmeinnicht, Hyazinthe, Geranie, Petunie, Hortensie, Dahlie, Aster,
      Chrysantheme, Pfingstrose, Mohnblume, Kornblume, Klatschmohn, Lavendel, Flieder, Ginster, Hibiskus, Jasmin, Magnolie, Rhododendron, Edelweiß, Enzian, Distel, Brennnessel, Heidekraut,
      Wasserlilie, Kamille, Johanniskraut, Farn, Flechte, Alge, Seetang, Lianen, Fleischfressende Pflanze, Venusfliegenfalle, Mistel, Stechpalme, Hagebutte, Vogelbeere, Holunder, Weizen, Roggen,
      Gerste, Hafer, Raps, Hopfen, Tabakpflanze, Baumwolle, Zuckerrohr, Zuckerrübe, Sonnenblumenfeld, Rapsfeld, Kornfeld, Kornkreis, Reisfeld, Teeplantage, Weinrebe, Weinlese, Obstwiese,
      Streuobstwiese, Gemüsebeet, Rosenbeet, Rosenbusch, Blumenbeet, Kräuterbeet, Hochbeet, Steingarten, Unkraut, Komposthaufen, Blumenzwiebel, Knospe, Blüte, Blütenstaub, Blütenblatt, Stängel,
      Stachelbusch, Keimling, Baumkrone, Baumrinde, Jahresringe, Harz, Tannennadel, Laub, Herbstlaub, Astgabel, Zweig, Waldweg, Waldlichtung, Waldrand, Waldbrand, Regenwald, Nadelwald, Laubwald,
      Urwald, Märchenwald, Moor, Heide, Steppe, Savanne, Tundra, Oase, Fata Morgana, Düne, Wattenmeer, Watt, Ebbe, Flut, Sturmflut, Gezeiten, Priel, Deich, Bucht, Lagune, Riff, Korallenriff, Atoll,
      Halbinsel, Inselgruppe, Meeresgrund, Meeresspiegel, Tiefsee, Brandung, Gischt, Strömung, Strudel, Quelle, Flussmündung, Flussdelta, Stromschnelle, Staudamm, Stausee, Bergsee, Baggersee, Geysir,
      Thermalquelle, Tümpel, Schlucht, Canyon, Gipfel, Gipfelkreuz, Bergkette, Bergwand, Steilhang, Felsvorsprung, Felsspalte, Gletscherspalte, Tropfsteinhöhle, Stalaktit, Eishöhle, Eisscholle,
      Packeis, Polarlicht, Lava, Lavastrom, Krater, Vulkanausbruch, Erdbeben, Erdrutsch, Lawine, Steinschlag, Treibsand, Schlammlawine, Hochwasser, Überschwemmung, Dürre, Tsunami, Fossil, Bernstein,
      Edelstein, Rubin, Smaragd, Saphir, Perle, Goldklumpen, Goldader, Kohle, Marmor, Granit, Schiefer, Lehm, Ton, Schlamm, Kies, Kreidefelsen, Funke, Flamme, Glut, Asche, Rauchzeichen, Echo,
      Schatten, Lichtstrahl, Spiegelung, Luftblase, Tropfen, Tautropfen, Dampf, Rost, Spinnwebe, Bestäubung, Photosynthese, Nahrungskette, Naturschutz, Umweltverschmutzung, Klimawandel, Artenvielfalt,
      Aussichtspunkt, Wanderweg, Trampelpfad, Holzstapel, Hochsitz, Vogelfutter, Windbruch, Wurzelwerk, Kahlschlag, Baumfäller, Gießkanne im Garten, Blumenerde, Strandgut, Treibholz, Schatzinsel,
      Einsame Insel, Findling`),
  },
  // Wetter und Weltall
  wetter: {
    easy: list(`
      Sonne, Mond, Stern, Wolke, Regen, Schnee, Blitz, Donner, Regenbogen, Wind, Sturm, Nebel, Schneeflocke, Schneemann, Schneeball, Eiszapfen, Hagel, Erde, Planet, Saturn, Rakete, Raumschiff, Ufo,
      Alien, Astronaut, Satellit, Komet, Sternschnuppe, Sonnenuntergang, Sonnenaufgang, Halbmond, Vollmond, Sternenhimmel, Thermometer, Regenschirm, Gummistiefel, Tornado, Gewitter, Regentropfen,
      Regenwolke, Teleskop, Frühling, Sommer, Herbst, Winter, Tag, Nacht, Himmel, Wetterhahn, Windrad, Schneeschaufel, Schneeballschlacht, Drachen steigen lassen, Iglu, Globus, Weltkugel,
      Sonnenbrille, Sonnenschirm, Raumanzug`),
    hard: list(`
      Merkur, Venus, Mars, Jupiter, Uranus, Neptun, Sonnensystem, Milchstraße, Galaxie, Schwarzes Loch, Urknall, Mondlandung, Mondkrater, Mondfinsternis, Sonnenfinsternis, Sonnenfleck, Neumond, Großer
      Wagen, Kleiner Bär, Sternbild, Sternwarte, Polarstern, Nordstern, Asteroid, Meteorit, Meteoriteneinschlag, Raumstation, Raumsonde, Raumfähre, Marsrover, Marsmensch, Weltraumspaziergang,
      Raketenstart, Umlaufbahn, Schwerelosigkeit, Weltraumschrott, Außerirdischer, Fliegende Untertasse, Astronautennahrung, Lichtgeschwindigkeit, Lichtjahr, Erdachse, Erdkern, Äquator, Nordpol,
      Südpol, Erdumlaufbahn, Atmosphäre, Ozonloch, Treibhauseffekt, Horizont, Morgenröte, Abenddämmerung, Morgentau, Mitternacht, Mittagshitze, Hitzewelle, Hitzefrei, Kältewelle, Frost, Raureif,
      Glatteis, Eisblume, Eisregen, Schneeregen, Nieselregen, Platzregen, Dauerregen, Wolkenbruch, Sommerregen, Regenzeit, Monsun, Regenpfütze, Regenrinne, Regentonne, Regenmantel, Wetterbericht,
      Wetterkarte, Wetterfrosch, Wetterstation, Wetterballon, Windstille, Windstärke, Windhose, Windsack, Windböe, Orkan, Hurrikan, Taifun, Sandsturm, Schneesturm, Schneeverwehung, Schneeschmelze,
      Neuschnee, Schneewehe, Schneekette, Schneepflug, Schneeengel, Schneekugel, Schneeschuhe, Schneemobil, Streusalz, Tauwetter, Blitzableiter, Blitzeinschlag, Donnerwetter, Gewitterwolke,
      Kugelblitz, Wolkendecke, Schäfchenwolke, Nebelhorn, Nebelbank, Nebelscheinwerfer, Smog, Luftfeuchtigkeit, Luftdruck, Barometer, Kompass, Temperatur, Sonnenbrand, Sonnenstich, Sonnencreme,
      Sonnenuhr, Sonnenstrahl, Sonnenblende, Sonnendeck, Sonnenenergie, Solaranlage, Sommersonnenwende, Jahreszeiten, Aprilwetter, Altweibersommer, Zeitumstellung, Zeitzone, Schaltjahr, Kalenderblatt,
      Mondlicht, Mondfahrzeug, Mann im Mond, Mondsüchtig, Schlafwandler, Sternzeichen, Widder, Zwillinge, Waage, Schütze, Wassermann, Horoskop, Sternengucker, Planetarium, Kosmonaut, Kontrollzentrum,
      Countdown, Zeitmaschine, Paralleluniversum, Teleportation, Laserstrahl, Radioteleskop, Funkstille, Heißluft, Gegenwind, Rückenwind, Seitenwind, Kaltfront, Hochdruckgebiet, Tiefdruckgebiet,
      Unwetterwarnung, Umgestülpter Regenschirm`),
  },
  // Haus und Wohnen
  wohnen: {
    easy: list(`
      Haus, Dach, Tür, Fenster, Treppe, Schornstein, Garage, Balkon, Garten, Zaun, Briefkasten, Klingel, Schlüssel, Schloss, Bett, Kissen, Decke, Schrank, Regal, Tisch, Stuhl, Hocker, Sofa, Sessel,
      Lampe, Kerze, Spiegel, Teppich, Vorhang, Uhr, Wecker, Bild, Vase, Badewanne, Dusche, Waschbecken, Toilette, Toilettenpapier, Handtuch, Seife, Zahnbürste, Zahnpasta, Kamm, Haarbürste, Föhn,
      Rasierer, Eimer, Besen, Staubsauger, Waschmaschine, Bügeleisen, Wäscheleine, Wäscheklammer, Mülleimer, Kühlschrank, Herd, Backofen, Mikrowelle, Toaster, Wasserkocher, Kaffeemaschine, Topf,
      Pfanne, Teller, Tasse, Glas, Schüssel, Flasche, Messer, Gabel, Löffel, Kochlöffel, Schere, Kerzenständer, Kamin, Heizung, Steckdose, Lichtschalter, Glühbirne, Schaukelstuhl, Hochbett, Wiege,
      Schublade, Kommode, Fernseher, Radio, Telefon, Ventilator, Leiter, Gartenstuhl, Gartenzwerg, Rasenmäher, Gießkanne, Schubkarre, Rechen, Hängematte, Grill, Teekanne, Nudelholz, Schneebesen,
      Dosenöffner, Flaschenöffner, Eierbecher, Serviette, Tischdecke, Klobürste, Badeente, Wäschekorb, Kleiderbügel, Fußmatte, Korb, Kiste, Karton, Dose, Tablett`),
    hard: list(`
      Dachboden, Keller, Kellertreppe, Dachfenster, Dachziegel, Dachrinne, Dachterrasse, Wintergarten, Gewächshaus, Gartenhaus, Gartenlaube, Gartentor, Gartenschlauch, Rasensprenger, Heckenschere,
      Laubbläser, Vogeltränke, Sandkasten, Planschbecken, Swimmingpool, Carport, Einfahrt, Hausnummer, Türklinke, Türspion, Türschild, Türklopfer, Türrahmen, Türschwelle, Haustür, Drehtür, Schiebetür,
      Geheimtür, Falltür, Katzenklappe, Sicherheitsschloss, Schlüsselbund, Schlüsselloch, Schlüsselbrett, Fensterbrett, Fensterladen, Jalousie, Rollladen, Gardinenstange, Fliegengitter, Wendeltreppe,
      Treppengeländer, Aufzug, Rolltreppe, Flur, Wohnzimmer, Schlafzimmer, Kinderzimmer, Badezimmer, Gästezimmer, Arbeitszimmer, Abstellkammer, Rumpelkammer, Speisekammer, Garderobe, Hutablage,
      Schuhschrank, Schuhregal, Kleiderschrank, Kleiderhaken, Kleiderständer, Schminktisch, Nachttisch, Nachttischlampe, Stehlampe, Kronleuchter, Lavalampe, Lichterkette, Taschenlampe, Leselampe,
      Laterne, Himmelbett, Doppelbett, Gitterbett, Wasserbett, Luftmatratze, Matratze, Feldbett, Klappbett, Bettdecke, Bettlaken, Bettwäsche, Kopfkissen, Kuscheldecke, Wolldecke, Wärmflasche,
      Bettvorleger, Tagesdecke, Schlafsofa, Ohrensessel, Sitzsack, Sofakissen, Fernsehsessel, Barhocker, Klappstuhl, Kinderstuhl, Liegestuhl, Gartenbank, Strandkorb, Hollywoodschaukel, Esstisch,
      Couchtisch, Schreibtisch, Schreibtischstuhl, Wickeltisch, Bücherregal, Weinregal, Vitrine, Truhe, Tresor, Sparschwein, Schmuckkästchen, Bilderrahmen, Wandtattoo, Tapete, Fototapete, Wandfarbe,
      Farbrolle, Fliesen, Parkett, Dielenboden, Fußbodenheizung, Kachelofen, Kaminholz, Rauchmelder, Feuerlöscher, Alarmanlage, Gegensprechanlage, Sicherungskasten, Verlängerungskabel,
      Mehrfachstecker, Kabelsalat, Batterie, Fernbedienung, Klimaanlage, Luftbefeuchter, Kuckucksuhr, Standuhr, Wanduhr, Eieruhr, Sanduhr, Pendeluhr, Zimmerpflanze, Übertopf, Blumenampel,
      Räucherstäbchen, Duftkerze, Teelicht, Aschenbecher, Feuerzeug, Streichholz, Streichholzschachtel, Papierkorb, Mülltonne, Gelber Sack, Altpapier, Altglascontainer, Müllbeutel, Abfluss,
      Verstopfter Abfluss, Pömpel, Rohrbruch, Wasserhahn, Tropfender Wasserhahn, Duschkopf, Duschvorhang, Duschhaube, Badvorleger, Badezimmerspiegel, Bademantel, Badewannenstöpsel, Schaumbad, Bidet,
      Klodeckel, Plumpsklo, Klopapierrolle, Seifenspender, Seifenblase, Waschlappen, Schwamm und Seife, Wattestäbchen, Wattebausch, Nagelschere, Nagelfeile, Nagellack, Lippenstift, Wimperntusche,
      Parfüm, Deo, Haarspray, Haargel, Shampoo, Lockenwickler, Lockenstab, Glätteisen, Haarspange, Haargummi, Rasierschaum, Rasierpinsel, Elektrische Zahnbürste, Zahnseide, Mundspülung,
      Wäschetrockner, Wäscheständer, Waschpulver, Weichspüler, Bügelbrett, Nähmaschine, Nähkasten, Nadelkissen, Sicherheitsnadel, Fingerhut, Garnrolle, Wollknäuel, Stricknadel, Häkelnadel, Knopfloch,
      Fleck, Fleckenentferner, Wischmopp, Putzlappen, Putzeimer, Gummihandschuhe, Kehrblech, Handfeger, Staubwedel, Staubtuch, Staubfänger, Fensterputzer, Teppichklopfer, Saugroboter, Spülmaschine,
      Spülbecken, Spülschwamm, Abtropfgitter, Geschirrtuch, Geschirrstapel, Dunstabzugshaube, Herdplatte, Gasherd, Gefrierschrank, Kühltruhe, Mixer, Pürierstab, Küchenwaage, Messbecher,
      Küchenmaschine, Küchenrolle, Alufolie, Frischhaltefolie, Backpapier, Backblech, Backform, Kuchenform, Muffinform, Ausstechform, Springform, Teigschaber, Topflappen, Ofenhandschuh, Schneidebrett,
      Brotmesser, Brotkasten, Küchenmesser, Messerblock, Wetzstein, Sparschäler, Käsereibe, Salatschleuder, Salatbesteck, Suppenkelle, Pfannenwender, Schaumkelle, Sieb, Nudelsieb, Zitronenpresse,
      Knoblauchpresse, Pfeffermühle, Salzstreuer, Zuckerdose, Gewürzregal, Eierkarton, Eierschneider, Eierkocher, Waffeleisen, Sandwichtoaster, Raclettegrill, Schnellkochtopf, Wok, Bratpfanne,
      Auflaufform, Suppenteller, Untertasse, Milchkännchen, Thermoskanne, Trinkflasche, Kaffeefilter, Kaffeemühle, Espressokocher, Stövchen, Teelöffel, Suppenlöffel, Kuchengabel, Tortenheber,
      Essstäbchen, Besteckkasten, Besteck, Sektglas, Schnapsglas, Bierglas, Karaffe, Untersetzer, Platzdeckchen, Tischbein, Tischlein deck dich, Frühstücksbrett, Einmachglas, Vorratsdose, Brotdose,
      Babyphone, Laufstall, Schaukelpferd, Windel, Wickeltasche, Umzugskarton, Mietvertrag, Hausschlüssel vergessen, Nachbarschaftsstreit, Wohngemeinschaft, Einweihungsparty, Hausmeister, Hausordnung,
      Kehrwoche, Untermieter, Frühjahrsputz, Heimwerker, Renovierung, Schimmelfleck, Wasserschaden, Mausefalle, Fliegenklatsche, Insektenspray, Mottenkugel`),
  },
  // Kleidung und Mode
  kleidung: {
    easy: list(`
      Hose, Hemd, T-Shirt, Pullover, Jacke, Mantel, Kleid, Rock, Bluse, Unterhose, Socke, Strumpf, Strumpfhose, Schuh, Stiefel, Sandale, Hausschuh, Turnschuh, Badehose, Bikini, Badeanzug, Schlafanzug,
      Bademütze, Mütze, Hut, Zylinder, Kappe, Helm, Schal, Handschuh, Fäustling, Gürtel, Krawatte, Brille, Ring, Kette, Ohrring, Armband, Armbanduhr, Krone, Knopf, Reißverschluss, Tasche, Handtasche,
      Rucksack, Koffer, Geldbeutel, Schürze, Kapuze, Jeans, Kurze Hose, Anzug, Brautkleid, Stöckelschuh, Schnürsenkel, Herzkette, Pudelmütze, Cowboyhut, Kochmütze, Schultasche, Skibrille,
      Taucherbrille, Haarband, Haarschleife, Perlenkette, Sporttasche, Flip-Flops`),
    hard: list(`
      Latzhose, Jogginghose, Leggings, Lederhose, Schlaghose, Radlerhose, Reithose, Skihose, Regenhose, Karohemd, Hawaiihemd, Poloshirt, Unterhemd, Tanktop, Rollkragenpullover, Kapuzenpullover,
      Strickjacke, Weste, Weihnachtspullover, Lederjacke, Jeansjacke, Daunenjacke, Steppjacke, Regenjacke, Windjacke, Bomberjacke, Pelzmantel, Trenchcoat, Poncho, Umhang, Kimono, Sari, Dirndl, Kilt,
      Minirock, Faltenrock, Ballkleid, Abendkleid, Sommerkleid, Cocktailkleid, Hochzeitsanzug, Smoking, Frack, Uniform, Blaumann, Overall, Strampler, Lätzchen, Kittel, Nachthemd, Morgenmantel,
      Boxershorts, Korsett, Kniestrumpf, Stützstrumpf, Wollsocken, Loch in der Socke, Einzelne Socke, Ringelsocken, Zehensocken, Stulpen, Gamaschen, Ballerinas, Pumps, Plateauschuhe, Cowboystiefel,
      Reitstiefel, Skischuhe, Schlittschuh, Rollschuh, Inlineskates, Fußballschuhe, Wanderschuhe, Ballettschuhe, Clownsschuhe, Holzschuhe, Badeschuhe, Lackschuhe, Schuhsohle, Absatz, Abgebrochener
      Absatz, Schuhlöffel, Schuhcreme, Klettverschluss, Schnalle, Hosenträger, Hosentasche, Hosenknopf, Hosenbein, Hosenschlitz, Ärmel, Kragen, Manschettenknopf, Einstecktuch, Druckknopf, Saum, Falte,
      Flicken, Nieten, Etikett, Preisschild, Kleidergröße, Umkleidekabine, Schaufensterpuppe, Schneiderpuppe, Nadel und Faden, Strickmuster, Streifen, Karomuster, Punktemuster, Leopardenmuster,
      Tarnmuster, Schottenmuster, Strohhut, Sombrero, Baskenmütze, Bommelmütze, Fellmütze, Matrosenmütze, Schirmmütze, Zipfelmütze, Nachtmütze, Turban, Kopftuch, Schleier, Diadem, Tiara, Stirnband,
      Ohrenschützer, Ohrenwärmer, Haarreif, Haarnadel, Perücke, Toupet, Falscher Bart, Augenklappe, Monokel, Lesebrille, Kontaktlinse, Brillenetui, Halstuch, Stola, Federboa, Fächer, Handfächer, Muff,
      Boxhandschuh, Gartenhandschuh, Einmalhandschuh, Ehering, Verlobungsring, Siegelring, Nasenring, Piercing, Tattoo, Brosche, Anhänger, Medaillon, Amulett, Fußkettchen, Taschenuhr, Smartwatch,
      Creole, Goldkette, Diamantring, Bauchtasche, Umhängetasche, Einkaufstasche, Jutebeutel, Aktentasche, Kulturbeutel, Kosmetiktasche, Brieftasche, Reisetasche, Rollkoffer, Hutschachtel,
      Schmuckkasten, Gürtelschnalle, Gürteltasche, Werkzeuggürtel, Nietengürtel, Schwimmflügel, Schwimmweste, Warnweste, Schutzweste, Kettenhemd, Ritterrüstung, Taucheranzug, Neoprenanzug, Rennanzug,
      Judoanzug, Tutu, Trikot, Stutzen, Schienbeinschoner, Knieschoner, Gipsbein, Modenschau, Laufsteg, Modedesigner, Modepüppchen, Partnerlook, Ausverkauf, Schaufensterbummel, Schnäppchen,
      Kleidersammlung, Waschzettel, Zu heiß gewaschen, Eingelaufener Pullover, Verkehrt herum angezogen, Offener Hosenstall, Laufmasche, Zweireiher, Kleiderordnung, Dresscode, Barfuß, Halbschuh,
      Gesichtsmaske, Schlafmaske, Verkleidung, Schulterpolster, Schulterriemen, Reflektor, Regenponcho, Kleiderhaufen, Schmutzwäsche, Lippenstiftfleck, Friseurbesuch, Dauerwelle, Dutt, Zopf,
      Flechtzopf, Irokesenschnitt, Pony im Haar, Seitenscheitel, Glatze, Locken, Bubikopf, Mittelscheitel, Rastalocken, Vokuhila`),
  },
  // Fahrzeuge und Verkehr
  verkehr: {
    easy: list(`
      Auto, Bus, Zug, Straßenbahn, Fahrrad, Motorrad, Roller, Dreirad, Traktor, Lastwagen, Feuerwehrauto, Polizeiauto, Krankenwagen, Müllwagen, Bagger, Kran, Taxi, Rennwagen, Wohnwagen, Wohnmobil,
      Flugzeug, Hubschrauber, Heißluftballon, Fallschirm, Schiff, Segelboot, Ruderboot, Schlauchboot, U-Boot, Floß, Fähre, Kanu, Skateboard, Schlitten, Kutsche, Kinderwagen, Rollstuhl, Einkaufswagen,
      Ampel, Straße, Brücke, Tunnel, Kreuzung, Kreisverkehr, Zebrastreifen, Stoppschild, Parkplatz, Tankstelle, Bahnhof, Flughafen, Hafen, Rad, Reifen, Lenkrad, Hupe, Scheinwerfer, Auspuff, Motor,
      Anker, Schiene, Lokomotive, Dampflok, Bahnschranke, Bushaltestelle, Fahrradhelm, Fahrradklingel, Einrad, Tandem, Laufrad, Dampfer, Leuchtturm, Rettungsring, Paddel, Segel, Flügel, Propeller,
      Verkehrsschild, Pfeil, Autobahn, Fahrkarte, Kettcar, Tretroller, Bobbycar`),
    hard: list(`
      Cabrio, Kombi, Geländewagen, Sportwagen, Oldtimer, Limousine, Stretchlimousine, Kleinwagen, Elektroauto, Kleinbus, Doppeldeckerbus, Reisebus, Schulbus, Lieferwagen, Pick-up, Tieflader,
      Sattelschlepper, Tankwagen, Abschleppwagen, Betonmischer, Kipplaster, Planierraupe, Gabelstapler, Radlader, Dampfwalze, Kehrmaschine, Streufahrzeug, Mähdrescher, Pflug, Anhänger am Traktor,
      Pferdeanhänger, Eiswagen, Leichenwagen, Hochzeitsauto, Panzer, Seifenkiste, Gokart, Quad, Golfwagen, Rasenmähertraktor, Mofa, Motorroller, Moped, Chopper, Seitenwagen, Elektroroller, Rennrad,
      Mountainbike, Klapprad, Hochrad, Liegerad, Lastenrad, Rikscha, Fahrradanhänger, Fahrradkette, Fahrradsattel, Fahrradpumpe, Fahrradschloss, Fahrradständer, Gepäckträger, Stützräder, Speiche,
      Pedal, Lenker, Katzenauge, Platter Reifen, Ersatzreifen, Wagenheber, Radkappe, Winterreifen, Reifenwechsel, Reifenprofil, Bremsspur, Bremse, Gaspedal, Kupplung, Handbremse, Schalthebel, Tacho,
      Navi, Rückspiegel, Seitenspiegel, Blinker, Warnblinker, Scheibenwischer, Windschutzscheibe, Motorhaube, Kofferraum, Stoßstange, Nummernschild, Schiebedach, Dachgepäckträger, Anhängerkupplung,
      Airbag, Sicherheitsgurt, Anschnallen, Kindersitz, Rücksitz, Beifahrer, Handschuhfach, Autoschlüssel, Zündkerze, Tankdeckel, Benzinkanister, Zapfsäule, Leerer Tank, Ladesäule, Ölwechsel,
      Starthilfe, Autowaschanlage, Autowerkstatt, Autobatterie, Autopanne, Pannendreieck, Verbandskasten, Autounfall, Auffahrunfall, Wildunfall, Blechschaden, Beule im Auto, Totalschaden,
      Schrottplatz, Autobahnkreuz, Autobahnausfahrt, Raststätte, Standstreifen, Leitplanke, Mittelstreifen, Baustellenampel, Umleitung, Sackgasse, Einbahnstraße, Vorfahrt, Rechts vor links,
      Überholverbot, Halteverbot, Tempolimit, Blitzer, Radarfalle, Strafzettel, Parkuhr, Parkscheibe, Parkhaus, Tiefgarage, Parkkralle, Parklücke, Einparken, Falschparker, Geisterfahrer, Drängler,
      Raser, Autostopp, Anhalter, Mitfahrgelegenheit, Rushhour, Stau, Stauende, Feierabendverkehr, Rettungsgasse, Blaulicht, Martinshorn, Straßensperre, Verkehrspolizist, Verkehrskontrolle,
      Führerschein, Fahrschule, Fahrprüfung, Fußgänger, Fußgängerzone, Fußgängerbrücke, Bürgersteig, Bordstein, Fahrradweg, Schlagloch, Gullydeckel, Straßenlaterne, Pflasterstein, Pylone,
      Bahnübergang, Bahnsteig, Gleis, Weiche, Prellbock, Zugabteil, Schlafwagen, Speisewagen, Güterzug, Hochgeschwindigkeitszug, U-Bahn, S-Bahn, Schwebebahn, Seilbahn, Zahnradbahn, Bergbahn,
      Geisterbahn, Magnetschwebebahn, Draisine, Schaffner, Lokführer, Fahrplan, Zugverspätung, Verpasster Zug, Schwarzfahrer, Notbremse, Haltestange, Gepäckablage, Schließfach, Wartesaal, Busfahrer,
      Doppeldecker, Segelflugzeug, Wasserflugzeug, Papierflieger, Düsenjet, Überschallflugzeug, Drohne, Zeppelin, Drachenflieger, Gleitschirm, Ultraleichtflugzeug, Rettungshubschrauber, Jetpack,
      Fliegender Teppich, Cockpit, Pilot, Stewardess, Schleudersitz, Flugschreiber, Landebahn, Notlandung, Bruchlandung, Turbulenzen, Kondensstreifen, Kontrollturm, Gepäckband, Sicherheitskontrolle,
      Metalldetektor, Bordkarte, Reisepass, Handgepäck, Übergepäck, Verlorener Koffer, Schwimmweste im Flugzeug, Fensterplatz, Jetlag, Kreuzfahrtschiff, Containerschiff, Frachtschiff, Öltanker,
      Eisbrecher, Flugzeugträger, Piratenschiff, Wikingerschiff, Schaufelraddampfer, Hausboot, Fischerboot, Fischkutter, Motorboot, Schnellboot, Tretboot, Gondel, Katamaran, Kajak, Einbaum,
      Luftkissenboot, Rettungsboot, Speedboot, Jetski, Yacht, Dreimaster, Galeere, Geisterschiff, Flaschenschiff, Schiffswrack, Gesunkenes Schiff, Mast, Krähennest, Bullauge, Kajüte, Schiffsschraube,
      Steuerrad, Bug, Reling, Galionsfigur, Kapitän, Matrose, Steuermann, Leichtmatrose, Schiffbrüchiger, Seekrank, Rettungsweste, Fernrohr, Periskop, Torpedo, Boje, Steg, Schleuse, Kanal, Zugbrücke,
      Hängebrücke, Containerkran, Werft, Stapellauf, Kielwasser, Seemannsknoten, Landungssteg, Rentierschlitten, Hundeschlitten, Bobschlitten, Postkutsche, Planwagen, Pferdekarren, Bollerwagen,
      Sackkarre, Handkarren, Rollator, Sänfte, Stelzen, Sessellift, Skilift, Schlepplift`),
  },
  // Orte und Gebäude
  orte: {
    easy: list(`
      Schule, Kindergarten, Kirche, Krankenhaus, Supermarkt, Bäckerei, Apotheke, Restaurant, Café, Kino, Theater, Museum, Zoo, Zirkus, Schwimmbad, Spielplatz, Park, Bauernhof, Scheune, Stall, Burg,
      Palast, Turm, Hochhaus, Wolkenkratzer, Fabrik, Windmühle, Zelt, Hütte, Hotel, Bank, Post, Polizeiwache, Feuerwache, Gefängnis, Friedhof, Denkmal, Brunnen, Marktplatz, Dorf, Stadt, Campingplatz,
      Stadion, Sporthalle, Bibliothek, Kiosk, Rathaus, Pyramide, Tempel, Moschee, Synagoge, Eiffelturm, Freiheitsstatue, Rutsche, Schaukel, Wippe, Karussell, Riesenrad, Achterbahn, Sandstrand,
      Berghütte, Baustelle, Holzhütte, Telefonzelle, Litfaßsäule, Parkbank, Leuchtreklame, Kuhstall, Ziehbrunnen`),
    hard: list(`
      Brandenburger Tor, Kölner Dom, Schloss Neuschwanstein, Berliner Mauer, Fernsehturm, Reichstag, Schiefer Turm von Pisa, Kolosseum, Akropolis, Triumphbogen, Chinesische Mauer, Taj Mahal, Sphinx,
      Stonehenge, Big Ben, Tower Bridge, Golden Gate Bridge, Weißes Haus, Machu Picchu, Osterinsel, Oper von Sydney, Venedig, Paris, London, New York, Rom, Berlin, Hamburg, München, Amsterdam,
      Ägypten, Italien, Frankreich, Spanien, Griechenland, Türkei, China, Japan, Indien, Australien, Brasilien, Mexiko, Kanada, Russland, Schweiz, Österreich, Holland, Norwegen, Schottland, Irland,
      Island, Grönland, Hawaii, Afrika, Amerika, Asien, Europa, Antarktis, Alpen, Nordsee, Ostsee, Mittelmeer, Schwarzwald, Loreley, Bermudadreieck, Mount Everest, Matterhorn, Niagarafälle, Grand
      Canyon, Amazonas, Nil, Rhein, Sahara, Wilder Westen, Atlantis, Kathedrale, Kapelle, Kirchturm, Glockenturm, Kanzel, Altar, Beichtstuhl, Kirchenfenster, Krypta, Gruft, Grabstein, Mausoleum,
      Pagode, Obelisk, Säule, Ruine, Burgruine, Burggraben, Burgmauer, Burgtor, Burgverlies, Rittersaal, Thronsaal, Schatzkammer, Schießscharte, Wachturm, Stadtmauer, Stadttor, Aussichtsturm,
      Wasserturm, Schachtturm, Kühlturm, Funkturm, Hochspannungsmast, Strommast, Kraftwerk, Atomkraftwerk, Wasserkraftwerk, Windpark, Bohrinsel, Ölplattform, Bergwerk, Steinbruch, Kiesgrube, Sägewerk,
      Mühle, Wassermühle, Molkerei, Brauerei, Käserei, Metzgerei, Konditorei, Imbissbude, Kantine, Mensa, Kneipe, Biergarten, Bierzelt, Weinkeller, Cocktailbar, Diskothek, Tanzschule, Ballettsaal,
      Konzertsaal, Opernhaus, Bühne, Zuschauerraum, Orchestergraben, Zirkuszelt, Manege, Kunstgalerie, Wachsfigurenkabinett, Spiegelkabinett, Freizeitpark, Wasserpark, Kletterpark, Minigolfplatz,
      Golfplatz, Tennisplatz, Fußballplatz, Bolzplatz, Tribüne, Eishalle, Kletterhalle, Bowlingbahn, Fitnessstudio, Sauna, Dampfbad, Wellnesshotel, Hallenbad, Freibad, Sprungturm, Wasserrutsche,
      Whirlpool, Bademeisterturm, Strandpromenade, Strandbar, Jugendherberge, Berghotel, Ferienwohnung, Bauernhaus, Fachwerkhaus, Reihenhaus, Mehrfamilienhaus, Plattenbau, Villa, Bungalow, Blockhaus,
      Pfahlbau, Leuchtturmwärterhaus, Baumwipfelpfad, Tipi, Jurte, Lehmhütte, Schneehütte, Almhütte, Geisterhaus, Spukschloss, Hexenhaus, Knusperhäuschen, Puppenhaus, Kartenhaus, Luftschloss,
      Wartezimmer, Arztpraxis, Operationssaal, Labor, Altersheim, Waisenhaus, Universität, Hörsaal, Klassenzimmer, Pausenhof, Turnhalle, Umkleide, Kaserne, Bunker, Botschaft, Parlament, Gerichtssaal,
      Standesamt, Arbeitsamt, Finanzamt, Zollstation, Grenze, Schlagbaum, Notaufnahme, Rettungswache, Einkaufszentrum, Kaufhaus, Baumarkt, Möbelhaus, Gartencenter, Spielzeugladen, Buchhandlung,
      Schuhgeschäft, Juwelier, Blumenladen, Friseursalon, Waschsalon, Secondhandladen, Antiquariat, Trödelladen, Pfandhaus, Zoohandlung, Bauernmarkt, Wochenmarkt, Fischmarkt, Basar, Marktstand,
      Supermarktkasse, Kassenschlange, Pfandautomat, Geldautomat, Fotoautomat, Zigarettenautomat, Fahrstuhlschacht, Notausgang, Hintertür, Hinterhof, Gasse, Dorfplatz, Maibaum, Dorfbrunnen,
      Springbrunnen, Reiterdenkmal, Bushäuschen, Schrebergarten, Labyrinth, Irrgarten, Heckenlabyrinth, Vogelwarte, Forsthaus, Jagdhütte, Schießstand, Schießbude, Losbude, Wurfbude, Autoscooter,
      Kettenkarussell, Wildwasserbahn, Müllhalde, Recyclinghof, Kläranlage, Kanalisation, Rohbau, Baugerüst, Baugrube, Richtfest, Dachstuhl, Planetenweg, Hafenkneipe, Fischerdorf, Geisterstadt,
      Bergdorf, Großstadt, Skyline, Landkarte, Stadtplan, Schatzkarte, Weltkarte, Wegweiser, Ortsschild, Souvenirladen, Touristeninformation, Rezeption, Hotelzimmer, Wellblechhütte, Hochseilgarten,
      Barfußpfad`),
  },
  // Berufe und Menschen
  berufe: {
    easy: list(`
      Arzt, Zahnarzt, Krankenschwester, Lehrer, Polizist, Feuerwehrmann, Koch, Bäcker, Metzger, Kellner, Friseur, Gärtner, Bauer, Fischer, Maler, Maurer, Schreiner, Elektriker, Mechaniker,
      Briefträger, Müllmann, Busfahrerin, Pilotin, Schauspieler, Sänger, Tänzer, Musiker, Clown, Zauberer, Artist, Fotograf, Richter, Soldat, König, Königin, Prinz, Prinzessin, Ritter, Pirat, Cowboy,
      Räuber, Dieb, Detektiv, Baby, Kind, Junge, Mädchen, Mann, Frau, Oma, Opa, Mutter, Vater, Familie, Zwillingsschwestern, Freunde, Liebespaar, Brautpaar, Schneider, Schuster, Schornsteinfeger,
      Taucherin, Bergsteiger, Boxkämpfer, Schwimmer, Fußballer, Reiter, Jäger, Förster, Nonne, Mönch, Pfarrer, Papst, Bettler, Tourist, Schüler, Student, Ballerina, Kassiererin, Kapitänin, Nikolaus`),
    hard: list(`
      Tierärztin, Chirurg, Augenarzt, Hautarzt, Kinderarzt, Psychologe, Hebamme, Altenpfleger, Physiotherapeut, Masseur, Apotheker, Optiker, Sanitäter, Notarzt, Rettungsschwimmer, Bademeister,
      Skilehrer, Fahrlehrer, Sportlehrer, Musiklehrer, Grundschullehrerin, Professor, Wissenschaftler, Chemiker, Physiker, Biologe, Archäologe, Historiker, Philosoph, Mathematiker, Informatiker,
      Programmierer, Hacker, Ingenieur, Architekt, Bauarbeiter, Bauleiter, Kranführer, Baggerfahrer, Dachdecker, Zimmermann, Fliesenleger, Klempner, Schlosser, Schmied, Hufschmied, Goldschmied,
      Glasbläser, Töpfer, Bildhauer, Tischler, Holzfäller, Schweißer, Bergmann, Stahlarbeiter, Lackierer, Tapezierer, Bodenleger, Raumausstatter, Uhrmacher, Geigenbauer, Buchbinder, Buchhändler,
      Bibliothekarin, Schriftsteller, Dichter, Journalist, Reporter, Nachrichtensprecher, Moderator, Regisseur, Kameramann, Stuntman, Souffleuse, Maskenbildnerin, Bühnenbildner, Komiker, Pantomime,
      Bauchredner, Marionettenspieler, Jongleur, Seiltänzer, Trapezkünstler, Akrobat, Feuerschlucker, Schwertschlucker, Schlangenbeschwörer, Hypnotiseur, Wahrsagerin, Dompteur, Zirkusdirektor,
      Straßenmusiker, Straßenkünstler, Dirigent, Komponist, Pianist, Geiger, Gitarrist, Schlagzeuger, Opernsängerin, Rapper, Rockstar, Popstar, DJ, Model, Influencer, Kosmetikerin, Visagistin,
      Tätowierer, Designer, Grafiker, Kunstmaler, Karikaturist, Porträtmaler, Bankräuber, Einbrecher, Taschendieb, Bankangestellter, Buchhalter, Steuerberater, Börsenmakler, Millionär, Manager, Chef,
      Sekretärin, Praktikant, Azubi, Verkäufer, Staubsaugervertreter, Marktschreier, Makler, Versicherungsvertreter, Anwalt, Staatsanwalt, Notar, Gerichtsvollzieher, Kommissar, Spion, Geheimagent,
      Leibwächter, Türsteher, Nachtwächter, Wachmann, Gefängniswärter, Häftling, Zeuge, Verdächtiger, Entführer, Schmuggler, Zöllner, Politiker, Bundeskanzler, Präsident, Bürgermeister, Diplomat,
      Kaiser, Pharao, Sultan, Häuptling, Kleopatra, Napoleon, Cäsar, Mozart, Beethoven, Einstein, Goethe, Kolumbus, Hofnarr, Knappe, Burgfräulein, Bogenschütze, Gladiator, Wikinger, Samurai, Ninja,
      Sumoringer, Musketier, Sheriff, Kopfgeldjäger, Goldgräber, Höhlenmensch, Neandertaler, Steinzeitmensch, Nomade, Beduine, Einsiedler, Pilger, Missionar, Bischof, Guru, Schamane, Medizinmann,
      Butler, Zimmermädchen, Putzfrau, Hausfrau, Hausmann, Kindermädchen, Tagesmutter, Kindergärtnerin, Babysitter, Chauffeur, Taxifahrer, Lastwagenfahrer, Fahrradkurier, Paketbote, Pizzabote,
      Möbelpacker, Tankwart, Parkwächter, Politesse, Straßenfeger, Gebäudereiniger, Schrotthändler, Kammerjäger, Bestatter, Totengräber, Imker, Winzer, Hirte, Schäfer, Melker, Stallbursche, Jockey,
      Tierpfleger, Zoowärter, Hundetrainer, Falkner, Angler, Perlentaucher, Seemann, Leuchtturmwärter, Astronautin, Meteorologe, Pilzsammler, Briefmarkensammler, Barkeeper, Sommelier, Konditor,
      Eisverkäufer, Spargelstecher, Erntehelfer, Müller, Sternekoch, Tellerwäscher, Schiedsrichter, Linienrichter, Trainer, Torwart, Balljunge, Cheerleader, Bodybuilder, Gewichtheber, Marathonläufer,
      Weltmeister, Olympiasieger, Rennfahrer, Boxer im Ring, Fallschirmspringer, Obdachloser, Punk, Rocker, Hippie, Gothic, Nerd, Streber, Klassenclown, Angeber, Besserwisser, Tollpatsch, Pechvogel,
      Glückspilz, Angsthase, Faulpelz, Schlafmütze, Morgenmuffel, Nachteule, Bücherwurm, Leseratte, Wasserratte, Frechdachs, Quasselstrippe, Geizhals, Vielfraß, Feinschmecker, Dickkopf, Stubenhocker,
      Couchpotato, Partylöwe, Mauerblümchen, Einzelgänger, Außenseiter, Traumtänzer, Draufgänger, Lügner, Petze, Spielverderber, Spaßbremse, Stammgast, Zuschauer, Nachbar, Untermieterin, Ehepaar,
      Trauzeuge, Schwiegermutter, Stiefmutter, Urgroßvater, Enkelkind, Drillinge, Zwilling, Säugling, Kleinkind, Teenager, Rentner, Seniorin, Riese, Rothaarige, Brillenträger, Linkshänder,
      Bauchtänzerin, Doppelgänger, Superheld, Held, Bösewicht, Demonstrant, Wähler, Auswanderer, Weltenbummler, Rucksacktourist, Blinder Passagier, Schatzsucher, Erfinder, Verrückter Professor,
      Entdecker, Gedankenleser, Schlangenmensch`),
  },
  // Sport
  sport: {
    easy: list(`
      Fußball, Handball, Basketball, Volleyball, Tennis, Tischtennis, Golf, Hockey, Eishockey, Boxen, Schwimmen, Tauchen, Laufen, Springen, Reiten, Skifahren, Snowboard, Schlittschuhlaufen, Rodeln,
      Klettern, Turnen, Tanzen, Radfahren, Segeln, Rudern, Surfen, Angeln, Kegeln, Bowling, Federball, Ball, Tor, Tennisschläger, Tischtennisplatte, Basketballkorb, Golfball, Trillerpfeife, Medaille,
      Pokal, Hantel, Springseil, Trampolin, Kletterwand, Surfbrett, Skier, Startblock, Zielflagge, Fußballtor, Bowlingkugel, Kegel, Dartscheibe, Pfeil und Bogen, Hula-Hoop-Reifen, Wasserball,
      Gymnastikball, Siegertreppchen, Judo, Karate, Yoga, Joggen, Wandern, Salto, Purzelbaum, Handstand, Kopfball, Elfmeter, Anfeuern, Eckfahne, Football, Rote Karte, Gelbe Karte, Boxring,
      Goldmedaille, Tauchermaske, Schnorchel, Flossen, Rennen`),
    hard: list(`
      Rugby, American Football, Baseball, Cricket, Wasserpolo, Polo, Lacrosse, Squash, Badminton, Beachvolleyball, Beachtennis, Curling, Biathlon, Triathlon, Marathon, Hürdenlauf, Staffellauf, Sprint,
      Hundertmeterlauf, Hochsprung, Weitsprung, Dreisprung, Stabhochsprung, Kugelstoßen, Diskuswerfen, Speerwurf, Hammerwerfen, Gewichtheben, Bankdrücken, Liegestütze, Klimmzug, Kniebeuge, Sit-ups,
      Hampelmann, Spagat, Radschlag, Flickflack, Schwebebalken, Barren, Reck, Stufenbarren, Ringe an Seilen, Pauschenpferd, Bockspringen, Sprungkasten, Sprungbrett, Turnmatte, Kletterstange,
      Seilklettern, Rhythmische Gymnastik, Bodenturnen, Aerobic, Zumba, Pilates, Spinning, Crosstrainer, Laufband, Stepper, Rudermaschine, Heimtrainer, Kettlebell, Muskelprotz, Sixpack, Muskelkater,
      Seitenstechen, Schweißband, Fechten, Degen, Ringen, Sumo, Taekwondo, Kickboxen, Kung-Fu, Aikido, Wrestling, Schwarzer Gürtel, Knockout, Boxsack, Schattenboxen, Mundschutz, Armdrücken,
      Fingerhakeln, Tauziehen, Bogenschießen, Tontaubenschießen, Dartpfeil, Billard, Snooker, Billardkugel, Queue, Boccia, Boule, Eisstockschießen, Minigolf, Frisbee, Bumerang, Kricketschläger,
      Crossgolf, Hole-in-one, Golfschläger, Golfloch, Caddy, Abschlag, Matchball, Aufschlag, Schmetterball, Tennisarm, Tennisnetz, Ballwurfmaschine, Dribbeln, Dreipunktewurf, Slam Dunk, Korbleger,
      Freiwurf, Fallrückzieher, Flugkopfball, Grätsche, Foul, Schwalbe im Strafraum, Abseits, Freistoß, Eckball, Einwurf, Hattrick, Eigentor, Elfmeterschießen, Torjubel, Torschützenkönig,
      Torwarthandschuhe, Pfostenschuss, Latte, Mauer beim Freistoß, Auswechselbank, Ersatzbank, Halbzeit, Verlängerung, Anstoß, Mannschaftsfoto, Mannschaftsbus, Trikottausch, Fankurve, Fanschal,
      Vuvuzela, La-Ola-Welle, Flitzer, Stadionwurst, Videobeweis, Trainerbank, Stadionsprecher, Weltmeisterschaft, Olympische Spiele, Olympische Ringe, Olympisches Feuer, Fackellauf, Siegerehrung,
      Silbermedaille, Bronzemedaille, Lorbeerkranz, Urkunde, Weltrekord, Stoppuhr, Zielfoto, Startschuss, Fehlstart, Kraulen, Brustschwimmen, Rückenschwimmen, Schmetterlingsstil, Delfinschwimmen,
      Synchronschwimmen, Turmspringen, Kopfsprung, Arschbombe, Bauchklatscher, Seepferdchen-Abzeichen, Schwimmbrille, Schwimmnudel, Schwimmbrett, Tauchring, Sauerstoffflasche, Schnorcheln,
      Freitauchen, Apnoetauchen, Wellenreiten, Windsurfen, Kitesurfen, Stand-up-Paddling, Wasserski, Wakeboard, Rafting, Kanufahren, Kajakfahren, Drachenboot, Achter mit Steuermann, Regatta,
      Hochseeangeln, Eisangeln, Fliegenfischen, Langlauf, Skispringen, Sprungschanze, Slalom, Abfahrtslauf, Tiefschneefahren, Buckelpiste, Halfpipe, Skistock, Skipass, Skihütte, Skiunfall, Bobfahren,
      Skeleton, Eiskunstlauf, Pirouette, Eisschnelllauf, Eistanz, Puck, Eishockeytor, Eisbahn, Schneeballwerfen, Schneeschuhwandern, Freeclimbing, Bouldern, Abseilen, Kletterseil, Karabinerhaken,
      Bergsteigen, Eispickel, Steigeisen, Bungeejumping, Fallschirmspringen, Paragliding, Drachenfliegen, Wingsuit, Slackline, Parkour, Skateboarden, Halfpipe-Trick, BMX, Tour de France, Gelbes
      Trikot, Bergetappe, Radrennen, Kunstradfahren, Rollschuhlaufen, Rollschuhdisco, Inlinehockey, Motocross, Formel Eins, Boxenstopp, Rallye, Gokartfahren, Seifenkistenrennen, Pole-Position,
      Springreiten, Dressurreiten, Voltigieren, Galopprennen, Pferderennen, Trabrennen, Hindernisrennen, Hufschlag, Rodeo, Stierkampf, Torero, Lasso, Windhundrennen, Sackhüpfen, Eierlauf,
      Dreibeinlauf, Schubkarrenrennen, Bundesjugendspiele, Wandertag im Regen, Nordic Walking, Orientierungslauf, Hindernislauf, Schlammlauf, Schnitzeljagd, Geocaching, Paintball, Lasertag, Gotcha,
      Völkerball, Brennball, Schlagball, Medizinball, Kletternetz, Jonglierball, Diabolo, Ballett, Breakdance, Walzer, Tango, Polonaise, Limbo, Stepptanz, Bauchtanz, Rock 'n' Roll, Square Dance,
      Salsa, Schuhplattler, Capoeira, Poledance, Tanzpaar, Tanzkurs, Cheerleading, Pompons, Maskottchen, Einlaufkinder, Sportverletzung, Bänderriss, Fahrradsturz, Aufwärmen, Dehnen, Personal Trainer,
      Mannschaft, Kapitänsbinde, Ehrenrunde, Pokalübergabe, Sektdusche`),
  },
  // Musik und Kunst
  musik: {
    easy: list(`
      Gitarre, Klavier, Geige, Flöte, Trompete, Trommel, Schlagzeug, Mundharmonika, Akkordeon, Harfe, Saxofon, Triangel, Glocke, Xylofon, Rassel, Mikrofon, Kopfhörer, Lautsprecher, Note,
      Notenschlüssel, Schallplatte, CD, Radio hören, Singen, Klatschen, Konzert, Band, Chor, Orchester, Pinsel, Farbe, Bleistift, Buntstift, Filzstift, Wachsmalstift, Malkasten, Staffelei, Gemälde,
      Foto, Kamera, Statue, Knete, Papier, Maske, Bühnenvorhang, Kasperletheater, Handpuppe, Puppe, Marionette, Film, Filmklappe, Buch, Comic, Zeitung, Brief, Herz malen, Strichmännchen,
      Regenbogenfarben, Spieluhr, Blockflöte, Tamburin`),
    hard: list(`
      E-Gitarre, Kontrabass, Cello, Bratsche, Bassgitarre, Ukulele, Banjo, Mandoline, Zither, Laute, Leier, Geigenbogen, Gitarrensaite, Plektrum, Notenständer, Notenblatt, Notenlinien, Taktstock,
      Metronom, Stimmgabel, Klavierhocker, Klaviertasten, Flügel im Konzertsaal, Keyboard, Synthesizer, Orgel, Kirchenorgel, Drehorgel, Orgelpfeife, Leierkastenmann, Klarinette, Oboe, Fagott,
      Querflöte, Panflöte, Piccoloflöte, Dudelsack, Posaune, Tuba, Waldhorn, Alphorn, Jagdhorn, Didgeridoo, Kazoo, Maultrommel, Schalmei, Pauke, Bongos, Conga, Djembe, Becken, Gong, Kuhglocke im
      Orchester, Kastagnetten, Maracas, Trommelstock, Trommelwirbel, Glockenspiel, Klangschale, Triangelspieler, Singende Säge, Theremin, Beatboxen, Jodeln, Pfeifen, Summen, Karaoke, Schlaflied,
      Kinderlied, Volkslied, Nationalhymne, Ohrwurm im Kopf, Kanon, Solo, Refrain, Tonleiter, Dur und Moll, Violinschlüssel, Bassschlüssel, Achtelnote, Viertelnote, Pause in der Musik, Lautstärke,
      Klassische Musik, Jazz, Blues, Rap, Hip-Hop, Techno, Heavy Metal, Rockkonzert, Punkrock, Reggae, Countrymusik, Blasmusik, Blaskapelle, Volksmusik, Schlager, Operette, Oper, Musical,
      Straßenmusik, Hausmusik, Festival, Open-Air-Konzert, Stagediving, Pogo, Headbangen, Luftgitarre, Zugabe, Autogramm, Backstage, Groupie, Plattenspieler, Plattencover, Goldene Schallplatte,
      Jukebox, Grammofon, Kassette, Kassettenrekorder, Walkman, Ghettoblaster, Mischpult, Verstärker, Discokugel, Tanzfläche, Marschkapelle, Spielmannszug, Streichquartett, Dreigesang, Knabenchor,
      Musikschule, Talentshow, Castingshow, Kunstwerk, Selbstporträt, Porträt, Landschaftsbild, Stillleben, Aktzeichnung, Karikatur, Skizze, Bauplan, Graffiti, Spraydose, Wandmalerei, Höhlenmalerei,
      Fingerfarben, Aquarell, Ölgemälde, Kreidebild, Straßenkreide, Kohlezeichnung, Tuschezeichnung, Kalligrafie, Tintenfass, Schreibfeder, Füller, Farbpalette, Farbtube, Farbklecks, Farbkreis,
      Leinwand, Schablone, Kartoffeldruck, Stempel, Stempelkissen, Radierung, Holzschnitt, Mosaik, Collage, Origami, Papierkranich, Faltstern, Scherenschnitt, Kleister, Bastelkleber, Klebestift,
      Klebeband, Glitzer, Perlen auffädeln, Freundschaftsband, Makramee, Batik, Töpferscheibe, Tonkrug, Gipsabdruck, Büste, Skulptur, Reiterstandbild, Eisskulptur, Sandskulptur, Denkmalsockel,
      Wachsfigur, Mona Lisa, Der Schrei, Sonnenblumen im Bild, Abstrakte Kunst, Kunstfälscher, Kunstraub, Kunstausstellung, Vernissage, Bilderrahmen schief, Fotoalbum, Fotostudio, Passfoto,
      Klassenfoto, Selfie, Selfiestick, Gruppenfoto, Schnappschuss, Dunkelkammer, Blitzlicht, Stativ, Objektiv, Sofortbildkamera, Polaroid, Paparazzi, Roter Teppich, Filmstar, Drehbuch, Filmrolle,
      Filmprojektor, Kinoleinwand, Kinokarte, Popcorneimer, 3D-Brille, Stummfilm, Schwarzweißfilm, Zeichentrickfilm, Trickfilm, Horrorfilm, Liebesfilm, Western, Actionfilm, Krimi, Science-Fiction,
      Dokumentarfilm, Untertitel, Abspann, Happy End, Spezialeffekte, Stunt, Greenscreen, Theatervorhang, Theatermaske, Schattenspiel, Schattentheater, Puppentheater, Kasperle, Freilichtbühne,
      Lampenfieber, Generalprobe, Applaus, Standing Ovations, Buhrufe, Verbeugung, Drama, Komödie, Tragödie, Sketch, Improvisationstheater, Stand-up-Comedy, Zauberkunststück, Gedicht, Reim, Roman,
      Tagebuch, Kochbuch, Kinderbuch, Bilderbuch, Märchenbuch, Wörterbuch, Lexikon, Atlas, Telefonbuch, Hörbuch, E-Book, Lesezeichen, Eselsohr, Buchrücken, Bücherstapel, Sprechblase, Comicheld,
      Daumenkino, Zeitschrift, Kreuzworträtsel, Schlagzeile, Leserbrief, Liebesbrief, Postkarte, Ansichtskarte, Briefmarke, Briefumschlag, Schreibmaschine, Buchdruck, Keilschrift, Hieroglyphen,
      Papyrusrolle, Blindenschrift, Geheimschrift, Unterschrift`),
  },
  // Werkzeug und Technik
  technik: {
    easy: list(`
      Hammer, Nagel, Säge, Schraube, Schraubenzieher, Zange, Bohrer, Bohrmaschine, Axt, Beil, Schaufel, Spaten, Werkzeugkasten, Maßband, Zollstock, Lupe, Magnet, Seil, Knoten, Haken, Zahnrad,
      Computer, Laptop, Tastatur, Computermaus, Bildschirm, Drucker, Handy, Tablet, Roboter, Fernsehantenne, Stecker, Kabel, Batterien, Taschenrechner, Mikroskop, Fernglas, Kompassnadel,
      Windkraftanlage, Knopf drücken, Brecheisen, Wasserwaage, Schraubenschlüssel, Mistgabel, Hacke, Harke, Feile, Gummiband, Büroklammer, Reißzwecke, Schraubstock, Bombe, Kanone, Pistole, Schwert,
      Schild, Speer`),
    hard: list(`
      Akkuschrauber, Kreissäge, Stichsäge, Kettensäge, Bandsäge, Laubsäge, Bügelsäge, Schleifpapier, Schleifmaschine, Winkelschleifer, Hobel, Meißel, Stemmeisen, Vorschlaghammer, Gummihammer,
      Presslufthammer, Dübel, Unterlegscheibe, Flügelmutter, Inbusschlüssel, Kreuzschlitz, Schlitzschraube, Kombizange, Kneifzange, Rohrzange, Schraubzwinge, Cuttermesser, Taschenmesser,
      Heißklebepistole, Sekundenkleber, Lötkolben, Schweißgerät, Schweißerbrille, Schutzbrille, Bauhelm, Gehörschutz, Tacker, Nagelpistole, Mausefalle bauen, Spachtel, Maurerkelle, Mörtel,
      Ziegelstein, Zementsack, Betonwand, Holzbrett, Bretterstapel, Sägespäne, Werkbank, Hobelbank, Werkstatt, Flaschenzug, Hebel, Seilwinde, Hebebühne, Rohr, Ventil, Dichtung, Pumpe, Wasserpumpe,
      Luftpumpe, Kompressor, Generator, Turbine, Dynamo, Kolben, Kurbel, Dampfmaschine, Verbrennungsmotor, Elektromotor, Fließband, Roboterarm, Gewindestange, Stahlträger, Stacheldraht,
      Maschendrahtzaun, Vorhängeschloss, Zahlenschloss, Dietrich, Fingerabdruck, Überwachungskamera, Bewegungsmelder, Lichtschranke, Funkgerät, Walkie-Talkie, Morsezeichen, Morseapparat, Megafon,
      Sirene, Radar, Echolot, Satellitenschüssel, Sendemast, Funkloch, WLAN, Router, Netzwerkkabel, USB-Stick, Festplatte, Diskette, Speicherkarte, Ladekabel, Ladegerät, Powerbank, Akku leer,
      Steckdosenleiste, Kurzschluss, Stromausfall, Stromschlag, Sicherung, Stromzähler, Solarzelle, Glasfaserkabel, Mikrochip, Platine, Leuchtdiode, Neonröhre, Halogenlampe, Dimmer, Touchscreen,
      Smartphone, Klapphandy, Wählscheibe, Schnurloses Telefon, Anrufbeantworter, Warteschleife, Mailbox, SMS, Klingelton, Emoji, Smiley, App, Update, Absturz, Bluescreen, Ladebalken, Sanduhr am
      Bildschirm, Mauszeiger, Doppelklick, Bildschirmschoner, Desktop, Papierkorb am Computer, Ordner, Passwort, Spam, Computervirus, Firewall, Suchmaschine, Webseite, Link, Download, Cloud, E-Mail,
      Klammeraffe, Hashtag, Like, Follower, Livestream, Videochat, Webcam, Headset, Joystick, Gamepad, Spielkonsole, Videospiel, Virtual-Reality-Brille, 3D-Drucker, Scanner, Kopierer, Papierstau,
      Druckerpatrone, Faxgerät, Aktenvernichter, Beamer, Laserpointer, Barcode, QR-Code, Strichcodescanner, Registrierkasse, Waage im Labor, Reagenzglas, Erlenmeyerkolben, Bunsenbrenner, Pipette,
      Petrischale, Zentrifuge, Atom, Molekül, DNA, Magnetfeld, Elektromagnet, Stromkreis, Prisma, Brennglas, Hohlspiegel, Zerrspiegel, Pendel, Kettenreaktion, Explosion, Dynamit, Zündschnur, Gewehr,
      Revolver, Zielfernrohr, Armbrust, Katapult, Steinschleuder, Schleuder, Morgenstern, Lanze, Dolch, Säbel, Streitaxt, Rammbock, Dreizack, Harpune, Peitsche, Handschellen, Pfefferspray,
      Wasserpistole, Elektrozaun, Vogelscheuche, Melkmaschine, Sense, Sichel, Dreschflegel, Heugabel, Heuballen, Strohballen, Silo, Futtertrog, Spritzpistole, Hochdruckreiniger, Schneefräse,
      Rasentrimmer, Häcksler, Holzspalter, Hackklotz, Amboss, Blasebalg, Schmiedefeuer, Spinnrad, Webstuhl, Mühlrad, Mühlstein, Wasserrad, Wünschelrute, Sextant, Astrolabium, Rechenschieber, Abakus,
      Geigerzähler, Metronom ticken, Lügendetektor, Röntgengerät, Hörgerät, Herzschrittmacher, Prothese, Künstliche Intelligenz, Sprachassistent, Cyborg, Humanoider Roboter, Selbstfahrendes Auto,
      Perpetuum mobile, Rube-Goldberg-Maschine, Erfindung, Patent, Bedienungsanleitung, Garantie, Ersatzteil, Wackelkontakt, Kaputtes Handy, Riss im Display`),
  },
  // Schule und Büro
  schule: {
    easy: list(`
      Tafel, Kreide, Heft, Stift, Lineal, Radiergummi, Anspitzer, Zirkel, Geodreieck, Federmäppchen, Schulranzen, Schultüte, Klebstoff, Schulheft, Stundenplan, Tafelschwamm, Schulglocke, Pause,
      Zeugnis, Hausaufgabe, Buchstabe, Zahl, Fragezeichen, Ausrufezeichen, Plus, Minus, Mal, Geteilt, Kreis, Dreieck, Quadrat, Rechteck, Würfel, Kugel, Schreibtischlampe, Aktenordner, Locher,
      Heftklammer, Kalender, Stempel im Büro, Briefwaage, Notizblock, Notizzettel, Kaffeetasse, Lesen, Schreiben, Rechnen, Malen, Basteln, Pult, Schulbank, Einmaleins, Alphabet, Landkarte an der Wand,
      Schultafel, Turnbeutel`),
    hard: list(`
      Einschulung, Abschlussball, Abitur, Doktorhut, Diplom, Doktorarbeit, Klassenarbeit, Mathearbeit, Diktat, Aufsatz, Referat, Vokabeltest, Vokabelheft, Prüfung, Prüfungsangst, Mündliche Prüfung,
      Spickzettel, Abschreiben, Nachsitzen, Strafarbeit, Blauer Brief, Sitzenbleiben, Schulschwänzer, Klassenfahrt, Wandertag, Schulausflug, Schüleraustausch, Schulbusfahrt, Elternabend,
      Elternsprechtag, Schulhofprügelei, Klassensprecher, Schulleiter, Schulchor, Schultheater, Schulfest, Schulferien, Letzter Schultag, Schneeballverbot, Handyverbot, Papierkugel, Papierschiff,
      Melden, Vorlesen, Kopfrechnen, Bruchrechnung, Prozentzeichen, Wurzel ziehen, Satz des Pythagoras, Gleichung, Tortendiagramm, Balkendiagramm, Kurve, Koordinatensystem, Parabel, Winkel, Rechter
      Winkel, Parallelen, Diagonale, Durchmesser, Radius, Sechseck, Achteck, Trapez, Raute, Ellipse, Spirale, Zickzack, Unendlichkeit, Pi, Null, Römische Zahlen, Primzahl, Gerade Zahl,
      Biologieunterricht, Chemieunterricht, Physikunterricht, Kunstunterricht, Musikunterricht, Sportunterricht, Religionsunterricht, Geschichtsunterricht, Erdkunde, Deutschunterricht,
      Englischunterricht, Skelett im Bioraum, Periodensystem, Chemieexperiment, Frosch sezieren, Overheadprojektor, Kreidestaub, Klassenbuch, Lehrerzimmer, Schulkantine, Schulkiosk, Schulbibliothek,
      Schließfächer, Füllfederhalter, Tintenpatrone, Tintenkiller, Kugelschreiber, Textmarker, Permanentmarker, Druckbleistift, Collegeblock, Karopapier, Liniertes Papier, Karteikarte, Schnellhefter,
      Ringbuch, Klemmbrett, Klarsichthülle, Pinnwand, Pinnnadel, Whiteboard, Klebezettel, Haftnotiz, Büro, Großraumbüro, Homeoffice, Bürostuhl, Bürostuhlrennen, Ablage, Papierstapel, Aktenschrank,
      Aktenkoffer, Papierkram, Formular, Antrag, Vertrag, Rechnung, Quittung, Mahnung, Kündigung, Bewerbung, Lebenslauf, Vorstellungsgespräch, Visitenkarte, Terminkalender, Terminstress, Überstunden,
      Feierabend, Mittagspause, Kaffeepause, Kaffeeküche, Wasserspender, Betriebsausflug, Betriebsfest, Weihnachtsfeier im Büro, Betriebsrat, Streik, Demonstration, Gewerkschaft, Gehaltserhöhung,
      Beförderung, Karriereleiter, Rente, Urlaubsantrag, Krankmeldung, Besprechung, Konferenz, Videokonferenz, Präsentation, Protokoll, Brainstorming, Mindmap, Organigramm, Handschlag, Geschäftsessen,
      Geschäftsreise, Börse, Aktienkurs, Börsencrash, Inflation, Steuererklärung, Bilanz, Sparbuch, Kontoauszug, Kreditkarte, Überweisung, Geldschein, Münze, Kleingeld, Goldbarren, Geldkoffer,
      Falschgeld, Schulden, Erbschaft, Spende, Versteigerung, Auktionshammer, Werbung, Werbeplakat, Flugblatt, Prospekt, Gutschein, Rabatt, Kundenkarte, Einkaufszettel, Paket, Paketband, Postfach,
      Einschreiben, Kettenbrief, Flaschenpost, Rauchverbot, Rauchpause, Stempeluhr, Montagmorgen, Freitagnachmittag, Büroschlaf, Multitasking, Burn-out, Fließbandarbeit, Nachtschicht, Firmenwagen,
      Chefsessel, Schwarzes Brett`),
  },
  // Spielzeug und Freizeit
  freizeit: {
    easy: list(`
      Teddybär, Kuscheltier, Spielzeugauto, Eisenbahn, Bauklötze, Puzzle, Würfelspiel, Kartenspiel, Schach, Domino, Memory, Kreisel, Jo-Jo, Luftballon, Drachen, Murmel, Seifenblasen, Sandförmchen,
      Eimer und Schaufel, Steckenpferd, Puppenwagen, Puppenstube, Hüpfburg, Rutschbahn, Klettergerüst, Himmel und Hölle, Verstecken, Fangen, Springball, Knetmasse, Malbuch, Angel, Zeltlager,
      Schlafsack, Picknick, Grillen, Schwimmreifen, Sandspielzeug, Rätsel, Zauberwürfel, Zauberstab, Zaubertrick, Computerspiel, Fernsehen, Schatzkiste, Schatz, Urlaub, Reise, Strandtuch, Spielkarte,
      Flugdrachen, Papierhut, Trommeln, Spielfigur, Holzklotz, Stofftier, Zinnsoldat, Kaufladen, Spielhaus, Wasserbombe, Seilbahn im Park`),
    hard: list(`
      Matroschka, Stehaufmännchen, Kaleidoskop, Kinderpost, Modelleisenbahn, Modellflugzeug, Flaschenschiff basteln, Ferngesteuertes Auto, Fingerpuppe, Wackeldackel, Quietscheente, Babyrassel,
      Schnuller, Mobile, Spielteppich, Murmelbahn, Dominosteine umwerfen, Kartentrick, Schachbrett, Schachmatt, Schachfigur, Springer, Läufer, Bauer im Schach, Turm im Schach, Dame, Mühle spielen,
      Halma, Backgammon, Poker, Pokerface, Skat, Schwarzer Peter, Mau-Mau, Patience, Solitär, Herz-Ass, Kreuz-Bube, Pik-Dame, Karo-König, Joker, Royal Flush, Falschspieler, Spielcasino, Roulette,
      Einarmiger Bandit, Spielautomat, Glücksrad, Lotto, Lottogewinn, Rubbellos, Lose, Bingo, Tombola, Würfelbecher, Sechserpasch, Stein Schere Papier, Schiffe versenken, Galgenmännchen, Käsekästchen,
      Stadt Land Fluss, Stille Post, Flaschendrehen, Wahrheit oder Pflicht, Topfschlagen, Blinde Kuh, Reise nach Jerusalem, Sackhüpfen im Garten, Dosenwerfen, Gummitwist, Seilspringen, Räuber und
      Gendarm, Schnick Schnack Schnuck, Pantomime spielen, Brettspiel, Spieleabend, Spielanleitung, Schlechter Verlierer, Gesellschaftsspiel, Tischkicker, Flipperautomat, Airhockey, Darts werfen,
      Escape Room, Quizshow, Millionenfrage, Publikumsjoker, Kirmes, Jahrmarkt, Hau den Lukas, Entenangeln, Zuckerapfel, Gebrannte Mandeln, Lebkuchenherz, Freifallturm, Kinderkarussell, Zauberkasten,
      Kaninchen aus dem Hut, Hypnose, Kugelbahn, Drachen basteln, Pfadfinder, Lagerfeuerromantik, Stockbrot, Marshmallow, Nachtwanderung, Zelt aufbauen, Zelthering, Isomatte, Campingkocher, Gaskocher,
      Campingtoilette, Camping im Regen, Wohnwagengespann, Gruselgeschichte, Wanderstock, Wanderkarte, Schneekugelsammlung, Briefmarkenalbum, Münzsammlung, Stammbuch, Poesiealbum, Freundebuch,
      Sammelkarten, Sammelalbum, Flohmarkt, Trödelmarkt, Gartenarbeit, Rasen mähen, Blumen gießen, Unkraut jäten, Heimkino, Serienmarathon, Zappen, Fernsehabend, Testbild, Wellness, Massage,
      Gurkenmaske, Fußbad, Maniküre, Sonnenbad, Sonnenliege, Mittagsschlaf, Hängemattenschlaf, Nichtstun, Faulenzen, Lesen im Bett, Badeurlaub, Strandurlaub, Skiurlaub, Städtereise, Kreuzfahrt,
      Safari, Weltreise, Hochzeitsreise, Abenteuerurlaub, Pauschalreise, Last-Minute-Reise, Reiseführer, Reisebüro, Reiseleiter, Reisegruppe, Reisekrankheit, Reiseapotheke, Kofferpacken, Koffer geht
      nicht zu, Urlaubsfoto, Souvenir, Heimweh, Fernweh, Strandverkäufer, Bananenboot, Muscheln sammeln, Sandburgenwettbewerb, Im Sand eingegraben, Quallenstich, Badeverbot, Bernsteinsuche,
      Wattwanderung, Ballonfahrt, Kutschfahrt, Bootsfahrt, Kanutour, Fahrradtour, Schneewanderung, Schlittenfahrt, Eisessen, Kaffeefahrt, Museumsbesuch, Kinobesuch, Zoobesuch, Konzertkarte, Schlange
      stehen, Eintrittskarte, Autokino, Kegelabend, Stammtisch, Sommerfest, Straßenfest, Grillabend, Grillzange, Grillkohle, Grillschürze, Lampionfest, Tretbootfahren, Angelschein, Angelrute,
      Angelhaken, Stricken, Häkeln, Sticken, Nähen, Töpfern, Filzen, Schnitzen, Drechseln, Tagebuch schreiben, Musik hören, Ahnenforschung, Stammbaum, Sudoku, Bilderrätsel, Wimmelbild, Suchbild, Malen
      nach Zahlen, Scherzkeks, Scherzartikel, Furzkissen, Juckpulver, Aprilscherz, Klingelstreich, Streich, Witz, Zungenbrecher, Trinkspiel, Mutprobe, Wette, Kitzeln, Kissenschlacht,
      Übernachtungsparty, Baumhaus bauen, Höhle aus Decken, Piratenspiel, Kaufmannsladen, Prinzessin spielen, Schaukeln, Drehwurm, Huckepack, Schulterritt`),
  },
  // Feste und Bräuche
  feste: {
    easy: list(`
      Geburtstag, Geburtstagskuchen, Geburtstagstorte, Geschenk, Geschenkpapier, Schleife, Luftschlange, Konfetti, Partyhut, Wunderkerze, Feuerwerk, Silvester, Weihnachten, Weihnachtsmann,
      Weihnachtsbaum, Christbaumkugel, Adventskranz, Adventskalender, Engel, Krippe, Weihnachtsstern, Nikolausstiefel, Ostern, Osterhase, Osterei, Osternest, Ostereier suchen, Karneval, Fasching,
      Kostüm, Halloween, Kürbislaterne, Gespenst, Hexe, Skelett, Laternenumzug, Laterne basteln, Hochzeit, Hochzeitstorte, Braut, Bräutigam, Trauring, Taufe, Muttertag, Valentinstag, Party, Einladung,
      Kerzen auspusten, Glückwunschkarte, Sektgläser anstoßen, Rosenmontagszug, Clownsnase, Tischfeuerwerk, Glocken läuten, Weihnachtsgeschenk, Zuckerstange, Schokoladenei, Weihnachtslied, Bescherung,
      Lebkuchenmann`),
    hard: list(`
      Kindergeburtstag, Überraschungsparty, Volljährig, Runder Geburtstag, Piñata, Partykeller, Partyzelt, Partyservice, Luftrüssel, Knallbonbon, Knallfrosch, Silvesterrakete, Böller, Bleigießen,
      Neujahr, Neujahrsvorsatz, Guten Rutsch, Dinner for One, Glücksschwein, Glücksklee, Glückskeks, Glücksbringer, Sektempfang, Mitternachtskuss, Heiligabend, Christkind, Christkindlmarkt,
      Weihnachtsmarkt, Weihnachtsgans, Weihnachtsbäckerei, Plätzchen backen, Weihnachtsdekoration, Weihnachtspyramide, Räuchermännchen, Schwibbogen, Lametta, Christbaumspitze, Weihnachtsbaumverkauf,
      Tannenbaum schmücken, Wunschzettel, Wichteln, Wichtelgeschenk, Mistelzweig, Knecht Ruprecht, Rute, Rentier am Schlitten, Jesuskind, Maria und Josef, Hirten auf dem Feld, Heilige Drei Könige,
      Sternsinger, Stern von Bethlehem, Weihrauch, Krippenspiel, Mitternachtsmesse, Weihnachtsstress, Geschenke umtauschen, Ostersonntag, Osterfeuer, Osterlamm, Osterglocke, Osterkerze, Palmsonntag,
      Karfreitag, Auferstehung, Pfingsten, Himmelfahrt, Vatertag, Vatertagstour, Kommunion, Konfirmation, Firmung, Abendmahl, Erntedankfest, Oktoberfest, Maßkrug, Festzelt, Festumzug, Schützenfest,
      Schützenkönig, Sankt Martin, Martinsgans, Mantel teilen, Totensonntag, Reformationstag, Mauerfall, Nationalfeiertag, Tag der Arbeit, Tanz in den Mai, Walpurgisnacht, Hexentanz, Weiberfastnacht,
      Krawatte abschneiden, Aschermittwoch, Fastenzeit, Büttenrede, Karnevalswagen, Karnevalsprinz, Funkenmariechen, Tanzgarde, Kamelle, Narrenkappe, Konfettikanone, Polonaise tanzen, Kostümball,
      Maskenball, Venezianische Maske, Gruselkostüm, Süßes oder Saures, Kürbis schnitzen, Vampirzähne, Kunstblut, Fledermauskostüm, Mumienkostüm, Polterabend, Junggesellenabschied, Verlobung,
      Heiratsantrag, Jawort, Brautstrauß, Brautstrauß werfen, Brautentführung, Reis werfen, Trauung, Hochzeitstanz, Hochzeitstag, Silberhochzeit, Goldene Hochzeit, Flitterwochen, Blechdosen am Auto,
      Blumenmädchen, Ringkissen, Ehegelübde, Scheidung, Taufbecken, Taufkleid, Babyparty, Jugendweihe, Schulabschlussfeier, Richtkranz, Jubiläum, Klassentreffen, Familientreffen, Sommerfest im Garten,
      Grillparty, Poolparty, Schaumparty, Beachparty, Mottoparty, Kostümparty, Disco, Diskofieber, Karaokeabend, Tanzwettbewerb, Buffet plündern, Letzter Gast, Kater nach der Party,
      Kopfschmerztablette, Partymuffel, Türsteher vor der Disco, Lichterfest, Chanukka, Menora, Ramadan, Zuckerfest, Fastenbrechen, Chinesisches Neujahr, Chinesischer Drache, Holi-Fest, Tag der Toten,
      Thanksgiving, Freudenfeuer, Sommersonnwendfeuer, Leuchtrakete, Trinkspruch, Tischrede, Ehrengast, Gästeliste, Tischkärtchen, Festtafel, Girlande, Lampion, Ballontier, Heliumballon, Mickrige
      Torte, Torte im Gesicht, Geschenkkorb, Geldgeschenk, Geschenkband, Blumenkranz, Beerdigung, Sarg, Trauerkranz, Trauermarsch, Schweigeminute, Leichenschmaus, Urne, Kerze am Grab`),
  },
  // Märchen und Fantasie
  fantasie: {
    easy: list(`
      Drache, Einhorn, Fee, Elfe, Zwerg, Riesin, Hexenhut, Hexenbesen, Zauberer mit Hut, Zauberbuch, Kristallkugel, Meerjungfrau, Vampir, Werwolf, Zombie, Mumie, Monster, Geist, Teufel, Troll, Kobold,
      Schatztruhe, Prinz auf dem Pferd, Froschkönig, Rotkäppchen, Schneewittchen, Aschenputtel, Dornröschen, Rapunzel, Hänsel und Gretel, Der gestiefelte Kater, Rumpelstilzchen, Böser Wolf,
      Lebkuchenhaus, Zaubertrank, Zauberhut, Königsschloss, Goldene Kugel, Vergifteter Apfel, Spieglein an der Wand, Sieben Zwerge, Frau Holle, Schlafende Prinzessin, Ritterburg, Seeungeheuer,
      Meermann, Nixe, Fliegendes Pferd, Zahnfee, Sandmann, Schutzengel, Wunschbrunnen, Totenkopf, Piratenflagge, Hakenhand, Holzbein, Goldtopf, Drachenei`),
    hard: list(`
      Bremer Stadtmusikanten, Rotkäppchen und der Wolf, Hans im Glück, Sterntaler, Goldmarie, Pechmarie, Der Hase und der Igel, König Drosselbart, Goldesel, Knüppel aus dem Sack, Die Gänsemagd,
      Däumling, Däumelinchen, Die kleine Meerjungfrau, Des Kaisers neue Kleider, Das hässliche Entlein, Die Schneekönigin, Aladins Wunderlampe, Ali Baba, Sesam öffne dich, Fliegender Holländer,
      Rattenfänger von Hameln, Heinzelmännchen, Münchhausen, Kugelritt, Till Eulenspiegel, Schildbürger, Pinocchio, Lange Lügennase, Peter und der Wolf, Zauberlehrling, Gläserner Sarg, Gläserner
      Schuh, Spindel, Rosenhecke, Langer Zopf am Turm, Brotkrümelspur, Hexe im Ofen, Siebenmeilenstiefel, Zauberspiegel, Zauberbohne, Riesenbohne, Zauberwald, Zauberring, Tarnkappe, Unsichtbarkeit,
      Wunderlampe, Flaschengeist, Drei Wünsche, Fluch, Zauberspruch, Verwandlung, Liebestrank, Hexenkessel, Hexenhäuschen, Hexenkatze, Hexenschuss, Kräuterhexe, Wahrsagerkugel, Tarotkarten, Handlesen,
      Pendeln, Geisterbeschwörung, Geisterstunde, Poltergeist, Kopfloser Reiter, Burggespenst, Weiße Frau, Rasselnde Ketten, Untoter, Vampirjäger, Vampirsarg, Holzpflock, Knoblauchkette, Silberkugel,
      Vollmondnacht, Werwolfsbiss, Frankensteins Monster, Dracula, Dr. Jekyll und Mr. Hyde, Golem, Riesenkrake, Yeti, Bigfoot, Ungeheuer von Loch Ness, Zyklop, Zentaur, Minotaurus, Medusa, Pegasus,
      Phönix, Greif, Sphinx als Fabelwesen, Hydra, Zerberus, Sirene am Felsen, Satyr, Gorgone, Basilisk, Kentaur mit Bogen, Lindwurm, Drachentöter, Drachenhöhle, Drachenreiter, Feuerspeiender Drache,
      Dreiköpfiger Drache, Siegfried, Lindenblatt, Nibelungenschatz, König Artus, Tafelrunde, Schwert im Stein, Merlin, Heiliger Gral, Robin Hood, Wilhelm Tell, Apfelschuss, Ork, Waldelf,
      Zwergenkönig, Hobgoblin, Gnom, Wichtel, Irrlicht, Erdgeist, Wassergeist, Waldgeist, Schneefrau, Eiskönigin, Eispalast, Wolkenschloss, Schlaraffenland, Paradies, Hölle, Fegefeuer, Himmelspforte,
      Sensenmann, Schicksal, Amor, Liebespfeil, Zeus, Poseidon, Herkules, Achillesferse, Ikarus, Trojanisches Pferd, Büchse der Pandora, Ariadnefaden, Sisyphos, Odysseus, Atlas mit Weltkugel, Nymphe,
      Muse, Thor, Odin, Walhalla, Walküre, Loki, Anubis, Fluch des Pharao, Arche Noah, Adam und Eva, Verbotene Frucht, Turmbau zu Babel, David gegen Goliath, Mose teilt das Meer, Zehn Gebote, Jona im
      Wal, Erzengel, Heiligenschein, Weltuntergang, Apokalypse, Jungbrunnen, Stein der Weisen, Alchemist, Orakel, Prophezeiung, Zeitreisender, Zeitreise, Unsichtbarer Mann, Superkraft, Röntgenblick,
      Gedankenlesen, Superheldenumhang, Superschurke, Geheimversteck, Weltherrschaft, Laserschwert, Riesenroboter, Killerroboter, Außerirdische Invasion, Ufo-Entführung, Tentakelmonster, Monster unter
      dem Bett, Monster im Schrank, Kuschelmonster, Schleimmonster, Krümeldieb, Butzemann, Piratenkapitän, Piratenschatz, Papagei auf der Schulter, Kanonenkugel, Über die Planke gehen, Meuterei,
      Kapern, Enterhaken, Schatzkarte mit Kreuz, Piratenversteck, Buddel voll Rum, Turnier, Ritterturnier, Lanzenstechen, Ritterschlag, Knappe mit Fahne, Fehdehandschuh, Minnesänger, Burgbelagerung,
      Schwertkampf, Duell, Königsthron, Zepter, Reichsapfel, Königsmantel, Krönung, Staatsstreich, Entthronter König, Schlossgespenst, Geheimgang, Geheimtreppe, Zauberkessel, Alraune, Runenstein,
      Traumfänger, Traumwelt, Albtraum, Lügenbaron, Märchenonkel, Märchenprinz, Es war einmal, Happy End im Märchen, Moral von der Geschichte, Däumling im Ohr, Sprechendes Tier, Wetterhexe,
      Sprechender Baum, Lebendiger Schneemann, Wunderland, Verrückter Hutmacher, Grinsekatze, Weißes Kaninchen, Spiegelwelt, Seemannsgarn, Klabautermann, Rübezahl`),
  },
  // Körper und Gesundheit
  koerper: {
    easy: list(`
      Kopf, Gesicht, Auge, Nase, Ohr, Mund, Zunge, Zahn, Lippen, Haar, Bart, Schnurrbart, Augenbraue, Wimper, Kinn, Hals, Schulter, Arm, Ellenbogen, Hand, Finger, Daumen, Faust, Fingernagel, Brust,
      Bauch, Bauchnabel, Rücken, Po, Bein, Knie, Fuß, Zeh, Ferse, Herz, Gehirn, Knochen, Muskel, Blut, Haut, Träne, Fußabdruck, Handabdruck, Pflaster, Verband, Gips, Krücke, Spritze, Tablette,
      Fieberthermometer, Beule, Narbe, Pickel, Schnupfen, Husten, Niesen, Taschentuch, Zahnlücke, Zahnspange, Lächeln, Kuss, Winken, Daumen hoch, Daumen runter, Zeigefinger, Totenschädel, Schwangere,
      Krankenbett, Bauchschmerzen, Kopfschmerzen, Zahnschmerzen, Blaues Auge, Sommersprossen`),
    hard: list(`
      Stirn, Schläfe, Wange, Nasenloch, Nasenhaar, Gaumen, Weisheitszahn, Milchzahn, Backenzahn, Schneidezahn, Eckzahn, Zahnfleisch, Zahnwurzel, Goldzahn, Gebiss, Drittes Gebiss im Glas, Zahnlos,
      Karies, Zahnarztbohrer, Zahnfüllung, Ohrläppchen, Trommelfell, Ohrenschmalz, Pupille, Iris, Netzhaut, Augenlid, Augenringe, Glasauge, Schielen, Zwinkern, Blinzeln, Kurzsichtig, Sehtest,
      Farbenblind, Doppelkinn, Kinngrübchen, Lachgrübchen, Adamsapfel, Nacken, Kehlkopf, Mandeln, Stimmbänder, Luftröhre, Speiseröhre, Lunge, Leber, Niere, Magen, Darm, Dickdarm, Blinddarm,
      Blinddarmnarbe, Milz, Galle, Blase, Wirbelsäule, Rippe, Schlüsselbein, Schulterblatt, Becken im Skelett, Hüfte, Oberschenkel, Wade, Schienbein, Knöchel, Kniescheibe, Achillessehne, Fußsohle,
      Großer Zeh, Kleiner Finger, Ringfinger, Mittelfinger, Handgelenk, Handfläche, Fingerkuppe, Achselhöhle, Achselhaare, Brusthaare, Bizeps, Waschbrettbauch, Bierbauch, Rettungsringe am Bauch,
      Hüftgold, Gelenk, Sehne, Nerv, Ader, Arterie, Puls, Blutdruck, Blutgruppe, Blutspende, Blutstropfen, Weiße Blutkörperchen, Bakterien, Virus, Gen, Zelle, Gänsehaut, Muttermal, Leberfleck, Warze,
      Hühnerauge, Blase am Fuß, Hornhaut, Fußpilz, Schweißfüße, Käsefüße, Schweißperle, Schweißfleck, Mundgeruch, Knutschfleck, Schnittwunde, Schürfwunde, Blauer Fleck, Splitter im Finger,
      Verbrennung, Brandblase, Nasenbluten, Ausschlag, Allergie, Heuschnupfen, Windpocken, Masern, Mumps, Grippe, Erkältung, Fieber, Schüttelfrost, Halsschmerzen, Rückenschmerzen, Migräne, Durchfall,
      Verstopfung, Übelkeit, Erbrechen, Schwindel, Ohnmacht, Schluckauf, Rülpsen, Pupsen, Gähnen, Schnarchen, Husten im Konzert, Heiserkeit, Schlaflosigkeit, Schlafwandeln, Zähneknirschen, Nägelkauen,
      Nasebohren, Daumenlutschen, Stottern, Seekrankheit, Höhenkrankheit, Kater, Vergiftung, Schlangenbiss, Wespenstich, Mückenstich, Zeckenbiss, Hundebiss, Knochenbruch, Armbruch, Verstauchter
      Knöchel, Gehirnerschütterung, Schleudertrauma, Herzinfarkt, Herzrasen, Schlaganfall, Lungenentzündung, Asthma, Inhalator, Diabetes, Impfung, Impfpass, Quarantäne, Epidemie, Pest, Pestmaske,
      Kopfläuse, Läusekamm, Untersuchung, Stethoskop, Reflexhammer, Blutabnahme, Röntgenbild, Ultraschall, Ultraschallbild, Computertomografie, Skalpell, Narkose, Operation, Organspende,
      Herztransplantation, Geburt, Schwangerschaftstest, Brutkasten, Nabelschnur, Embryo, Stillen, Babybauch, Zellteilung, Infusion, Tropf, Pillendose, Vitamin, Hustensaft, Hustenbonbon, Nasenspray,
      Augentropfen, Ohrentropfen, Salbe, Kühlpack, Heizkissen, Akupunktur, Schröpfen, Homöopathie, Kräutertee, Kur, Moorbad, Fangopackung, Heilfasten, Entspannungsübung, Meditation, Erste Hilfe,
      Mund-zu-Mund-Beatmung, Herzdruckmassage, Stabile Seitenlage, Defibrillator, Trage, Bettpfanne, Rollstuhlfahrer, Blindenstock, Gebärdensprache, Lippenlesen, Beinprothese, Halskrause, Armschlinge,
      Zahnspangenlächeln, Schönheitsoperation, Gesichtslifting, Falten, Lachfalten, Zornesfalte, Graue Haare, Geheimratsecken, Haarausfall, Schuppen, Spliss, Bettfrisur, Dreitagebart, Vollbart,
      Ziegenbart, Koteletten, Rasur, Sonnenbräune, Bräunungsstreifen, Solarium, Sauna-Aufguss, Körpergröße, Größenvergleich, Personenwaage, Übergewicht, Skelettmodell, Wadenkrampf, Eingeschlafener
      Fuß, Plattfuß, X-Beine, O-Beine, Buckel, Riesennase, Segelohren, Schmollmund, Zungenrolle, Herausgestreckte Zunge, Vogel zeigen, Victory-Zeichen, Gefaltete Hände, Gekreuzte Finger, Verschränkte
      Arme, Händedruck, Nasenstüber, Ohrfeige, Kopfnuss, Nackenmassage, Fünf Sinne, Geschmackssinn, Geruchssinn, Tastsinn, Sechster Sinn, Biologische Uhr, Lebenslinie`),
  },
  // Tätigkeiten
  tun: {
    easy: list(`
      Schlafen, Essen, Trinken, Kochen, Backen, Weinen, Lachen, Gehen, Sitzen, Stehen, Liegen, Werfen, Fangen spielen, Schießen, Schwimmen gehen, Fliegen, Fallen, Stolpern, Klettern am Baum, Kriechen,
      Krabbeln, Hüpfen, Tanzen gehen, Küssen, Umarmen, Schreien, Flüstern, Zuhören, Telefonieren, Fotografieren, Putzen, Waschen, Zähneputzen, Duschen, Baden, Kämmen, Rasieren, Anziehen, Schminken,
      Einkaufen, Bezahlen, Schneiden, Kleben, Graben, Gießen, Pflanzen, Pflücken, Ernten, Bauen, Sägen, Hämmern, Bohren, Kehren, Staubsaugen, Bügeln, Spülen, Tragen, Ziehen, Schieben, Heben, Drücken,
      Klopfen, Klingeln, Öffnen, Schließen, Suchen, Finden, Denken, Zeigen, Trösten, Streicheln, Füttern, Melken, Schleichen, Verstecken spielen, Gewinnen, Verlieren, Beten, Zaubern`),
    hard: list(`
      Aufwachen, Aufstehen, Verschlafen, Einschlafen, Träumen, Tagträumen, Frieren, Schwitzen, Zittern, Sich strecken, Sich kratzen, Sich verlaufen, Sich verbrennen, Sich schneiden, Sich setzen, Sich
      verbeugen, Sich verstecken, Sich streiten, Sich vertragen, Sich verlieben, Sich trennen, Sich verkleiden, Sich beeilen, Sich langweilen, Sich erschrecken, Sich schämen, Sich entschuldigen,
      Knutschen, Kuscheln, Flirten, Verabschieden, Begrüßen, Winken am Bahnhof, Nicken, Kopfschütteln, Schulterzucken, Klatsch und Tratsch, Lästern, Lügen, Schwindeln, Schummeln, Stehlen, Einbrechen,
      Verhaften, Fesseln, Befreien, Fliehen, Verfolgen, Beobachten, Spionieren, Belauschen, Entdecken, Erfinden, Experimentieren, Messen, Wiegen, Zählen, Sortieren, Stapeln, Aufräumen, Ausmisten,
      Entrümpeln, Umziehen, Möbel aufbauen, Möbel rücken, Renovieren, Tapezieren, Wand streichen, Fliesen legen, Nagel einschlagen, Auf den Daumen hauen, Glühbirne wechseln, Holz hacken, Feuer machen,
      Löschen, Fenster putzen, Boden wischen, Staub wischen, Müll rausbringen, Müll trennen, Abwaschen, Abtrocknen, Tisch decken, Tisch abräumen, Betten machen, Wäsche waschen, Wäsche aufhängen,
      Wäsche falten, Schuhe putzen, Schuhe zubinden, Knopf annähen, Socken stopfen, Kartoffeln schälen, Zwiebeln schneiden, Teig kneten, Teig ausrollen, Kuchen anschneiden, Eier aufschlagen, Umrühren,
      Abschmecken, Würzen, Braten, Pizza bestellen, Kaffee kochen, Tee trinken, Wein einschenken, Anstoßen, Flasche öffnen, Dose öffnen, Verschütten, Schlürfen, Schmatzen, Kauen, Schlucken, Sich
      verschlucken, Löffel ablecken, Naschen, Kaugummiblase, Kaugummi am Schuh, Autofahren, Bremsen, Hupen, Überholen, Abbiegen, Wenden, Rückwärts einparken, Tanken, Auto waschen, Auto schieben, Bus
      verpassen, Auf den Bus warten, Fahrrad reparieren, Fahrrad schieben, Freihändig fahren, Trampen, Umsteigen, Verreisen, Koffer tragen, Karte lesen, Nach dem Weg fragen, Zelten, Sonnenbaden,
      Eincremen, Planschen, Untertauchen, Retten, Wiederbeleben, Sandburg bauen, Schneemann bauen, Schnee schippen, Schlitten ziehen, Eis kratzen, Ausrutschen, Balancieren, Jonglieren, Schaukel
      anstoßen, Rutschen, Wippen, Trampolin springen, Auf Bäume klettern, Drachen steigen, Pfeifen auf den Fingern, Schnipsen, Trommeln auf dem Tisch, Mitsingen, Dirigieren, Applaudieren, Auftreten,
      Vorsingen, Vortanzen, Schauspielern, Filmen, Zeichnen, Unterschreiben, Stempeln, Briefmarke ablecken, Brief schreiben, Brief einwerfen, Tippen, Kopieren, Löschen am Computer, Googeln, Chatten,
      Zocken, Handy verlieren, Handy suchen, Selfie machen, Fernsehen schauen, Umschalten, Lesen lernen, Vorlesen am Bett, Abfragen, Büffeln, Unterrichten, Erklären, Diskutieren, Argumentieren,
      Abstimmen, Wählen, Protestieren, Predigen, Segnen, Taufen, Heiraten, Beerdigen, Gratulieren, Auspacken, Einpacken, Verschenken, Überraschen, Warten, Drängeln, Vordrängeln, Anstehen, Hinfallen,
      Aufhelfen, Tragen über die Schwelle, Huckepack nehmen, Baby wickeln, Baby füttern, Kinderwagen schieben, Mit dem Hund Gassi gehen, Stöckchen werfen, Hundehaufen aufsammeln, In Hundehaufen
      treten, Katze streicheln, Pferd satteln, Kuh melken, Schaf scheren, Hühner füttern, Fisch ausnehmen, Pilze sammeln, Beeren pflücken, Äpfel ernten, Weintrauben stampfen, Umgraben, Säen, Hecke
      schneiden, Laub harken, Baum fällen, Baum pflanzen, Blumen pflücken, An Blumen riechen, Wünsche pusten, Sterne beobachten, Wolken gucken, Spazieren gehen, Schlendern, Humpeln, Auf Zehenspitzen
      gehen, Marschieren, Rückwärts gehen, Im Kreis drehen, Kopfstand, Rolle vorwärts, Auf einem Bein stehen, Treppen steigen, Treppe runterfallen, Geländer rutschen, Tür eintreten, Tür zuknallen,
      Schlüssel suchen, Schloss knacken, Tresor knacken, Tunnel graben, Ausbrechen, Über die Mauer klettern, Abheben, Landen, Fallschirm öffnen, Ballon aufblasen, Ballon platzen lassen, Seifenblasen
      pusten, Kerze anzünden, Kerze auspusten, Rauchen, Räuspern, Spucken, Pinkeln, Auf dem Klo sitzen, Haare schneiden, Haare färben, Haare föhnen, Haare waschen, Nägel schneiden, Nägel lackieren,
      Lippen schminken, Ohren putzen, Nase putzen, Fieber messen, Pille schlucken, Bandagieren, Impfen, Operieren, Röntgen, Massieren, Kneifen, Kratzen, Beißen, Treten, Schubsen, Prügeln, Schlagen,
      Ohrfeigen, Stechen, Fechten mit Stöcken, Zielen, Treffen ins Schwarze, Danebenschießen, Jagen, Fische fangen, Netz auswerfen, Schmuggeln, Bestechen, Erpressen, Entführen, Verkaufen, Feilschen,
      Tauschen, Sparen, Geld zählen, Teilen, Betteln, Spenden, Helfen, Pflegen, Zwinkern an der Bar, Sich totlachen, Sich freuen, Freudensprung, Luftsprung, Sich ducken, Anschleichen, Lauern,
      Auflauern, Zerbrechen, Zerreißen, Reparieren, Schrauben, Schweißen, Löten, Verputzen, Mauern, Zersägen, Aufhängen, Runterfallen, Umkippen, Einstürzen, Überfluten, Schmelzen, Gefrieren,
      Verdampfen, Explodieren, Leuchten, Blenden, Spiegeln, Wachsen, Schrumpfen, Verwelken, Blühen, Schlüpfen, Häuten, Nest bauen, Eier legen, Brüten, Schnurren, Bellen, Miauen, Wiehern, Krähen,
      Knurren, Fauchen`),
  },
  // Gefühle und Zustände
  gefuehle: {
    easy: list(`
      Liebe, Freude, Glück, Traurig, Wütend, Müde, Krank, Hungrig, Durstig, Angst, Verliebt, Überrascht, Kalt, Heiß, Groß, Klein, Dick, Dünn, Lang, Kurz, Schnell, Langsam, Laut, Leise, Hell, Dunkel,
      Nass, Trocken, Schwer, Leicht, Alt, Jung, Stark, Schwach, Reich, Arm sein, Voll, Leer, Kaputt, Schmutzig, Sauber, Süß, Sauer, Scharf, Hoch, Tief, Schön, Hässlich, Freundschaft, Streit,
      Langeweile, Geheimnis, Traum, Idee, Frieden, Krieg, Herzklopfen, Oben, Unten, Links, Rechts, Schlaf, Lärm, Stille`),
    hard: list(`
      Eifersucht, Neid, Schadenfreude, Vorfreude, Stolz, Scham, Reue, Schuldgefühl, Mitleid, Sehnsucht, Liebeskummer, Gebrochenes Herz, Erste Liebe, Schmetterlinge im Bauch, Rosarote Brille, Trauer,
      Verzweiflung, Hoffnung, Enttäuschung, Verrat, Vertrauen, Misstrauen, Mut, Tapferkeit, Feigheit, Panik, Schreck, Gruseln, Ekel, Hass, Wutanfall, Trotzphase, Tobsucht, Rache, Versöhnung,
      Dankbarkeit, Zufriedenheit, Gelassenheit, Innere Ruhe, Entspannung, Stress, Hektik, Zeitdruck, Ungeduld, Geduld, Erschöpfung, Frühjahrsmüdigkeit, Winterdepression, Schlechte Laune, Gute Laune,
      Lachanfall, Freudentränen, Krokodilstränen, Höhenangst, Platzangst, Flugangst, Spinnenangst, Angst im Dunkeln, Zahnarztangst, Peinlichkeit, Fettnäpfchen treten, Schüchternheit, Eitelkeit,
      Arroganz, Bescheidenheit, Geiz, Gier, Habgier, Völlerei, Faulheit, Fleiß, Ehrgeiz, Neugier, Verwirrung, Vergesslichkeit, Gedächtnislücke, Déjà-vu, Geistesblitz, Erleuchtung, Weisheit, Dummheit,
      Intelligenz, Kreativität, Fantasie, Einsamkeit, Heimlichkeit, Gemütlichkeit, Romantik, Romantisches Abendessen, Leidenschaft, Treue, Untreue, Freiheit, Gefangenschaft, Gerechtigkeit,
      Ungerechtigkeit, Wahrheit, Lüge, Lügengeschichte, Notlüge, Ausrede, Versprechen, Zusammenhalt, Teamwork, Hilfsbereitschaft, Nächstenliebe, Toleranz, Vorurteil, Gegensatz, Gleichgewicht, Chaos,
      Ordnung, Unordnung, Durcheinander, Harmonie, Reichtum, Armut, Luxus, Macht, Ohnmächtig, Ruhm, Erfolg, Misserfolg, Niederlage, Sieg, Unentschieden, Pech, Zufall, Risiko, Gefahr, Sicherheit,
      Vergangenheit, Gegenwart, Zukunft, Ewigkeit, Augenblick, Kindheit, Jugend, Pubertät, Midlife-Crisis, Alter, Leben, Wiedergeburt, Seele, Gewissen, Unterbewusstsein, Nüchtern, Schlaftrunken,
      Hellwach, Hundemüde, Todmüde, Bärenhunger, Wolfshunger, Pappsatt, Durstig in der Wüste, Splitternackt, Klatschnass, Pudelnass, Eiskalt, Kochend heiß, Lauwarm, Steinhart, Butterweich,
      Federleicht, Bleischwer, Hauchdünn, Riesengroß, Winzig, Haushoch, Meilenweit, Spindeldürr, Kugelrund, Kerzengerade, Schief, Krumm, Spitz, Stumpf, Rund, Eckig, Glatt, Rau, Klebrig, Schleimig,
      Glitschig, Rutschig, Stachelig, Flauschig, Haarig, Kuschelig, Zerbrechlich, Durchsichtig, Unsichtbar, Glänzend, Glitzernd, Bunt, Kunterbunt, Schwarz-weiß, Gestreift, Gepunktet, Kariert,
      Knallrot, Kreidebleich, Blass, Rot werden, Grün vor Neid, Blau machen, Schwarz ärgern, Goldrichtig, Kerngesund, Topfit, Muskulös, Steinreich, Pleite, Mucksmäuschenstill, Ohrenbetäubend,
      Stockdunkel, Blitzschnell, Schneckentempo, Pfeilschnell, Windig, Neblig, Staubig, Verstaubt, Verrostet, Verbrannt, Verfault, Verwelkt, Zerknittert, Zerrissen, Verbogen, Verknotet, Verschlossen,
      Verboten, Verdächtig, Verrückt, Verzaubert, Versteinert, Verloren, Vergessen, Verlassen, Gefährlich, Giftig, Bissig, Wild, Zahm, Brav, Frech, Höflich, Unhöflich, Eingebildet, Sprachlos, Atemlos,
      Ratlos, Kopflos, Schlaflos, Schwerelos, Endlos, Kostenlos, Wertlos, Herrenlos, Kopfüber, Verkehrt herum, Rückwärts, Mittendrin, Nebeneinander, Übereinander, Dazwischen, Dahinter, Allein,
      Gemeinsam, Eng, Weit, Nah und fern, Vorher und nachher, Heute und morgen, Halb voll, Halb leer, Doppelt, Dreifach, Halbiert, Verschieden, Gleich, Einzigartig, Durchschnitt`),
  },
  // Redensarten
  sprueche: {
    easy: list(`
      Schwein haben, Kalte Füße bekommen, Auf Wolke sieben, Alles in Butter, Kopf hoch, Aus dem Häuschen, Dicke Luft, Hals- und Beinbruch, Pech gehabt, Lange Nase, Null Bock, Hand aufs Herz, Tomaten
      auf den Augen, Vogel haben, Nadel im Heuhaufen, Dickes Fell, Bärenstark, Mäuschenstill, Daumen drücken, Unter der Decke stecken, Ins Gras beißen, Kopf in den Sand stecken, Auf dem Schlauch
      stehen, Hahn im Korb, Dumm wie Brot, Katze im Sack`),
    hard: list(`
      Den Faden verlieren, Perlen vor die Säue, Eine lange Leitung haben, Auf den Hund gekommen, Die Katze im Sack kaufen, Zwei linke Hände, Einen Korb bekommen, Krokodilstränen weinen, Flöhe im
      Bauch, Hummeln im Hintern, Eulen nach Athen tragen, Da steppt der Bär, Schlafende Hunde wecken, Wie Hund und Katze, Das fünfte Rad am Wagen, Auf Teufel komm raus, Öl ins Feuer gießen, Zwischen
      zwei Stühlen, Ein Brett vor dem Kopf, Den Löffel abgeben, Das Handtuch werfen, Die Hosen anhaben, Die Hose voll haben, Hinter den Ohren grün, Viel um die Ohren, Übers Ohr hauen, Die Ohren
      spitzen, Ganz Ohr sein, Die Nase voll haben, Die Nase rümpfen, Hochnäsig, An der Nase herumführen, Der Nase nach, Auge um Auge, Unter vier Augen, Ein Auge zudrücken, Die Augen verdrehen, Den
      Mund halten, Den Mund voll nehmen, Haare auf den Zähnen, Die Zähne zusammenbeißen, Auf den Zahn fühlen, Haarspalterei, Um Haaresbreite, Ein Haar in der Suppe, Mit Haut und Haar, Sich die Haare
      raufen, Den Kopf verlieren, Kopf an Kopf, Rauchender Kopf, Den Kopf zerbrechen, Bis zum Hals in Arbeit, Einen Kloß im Hals, Sich den Hals verrenken, Hand in Hand, Von der Hand in den Mund, Alle
      Hände voll zu tun, Aus der Hand fressen, Etwas in den Sand setzen, Lange Finger machen, Um den Finger wickeln, Auf die Finger schauen, Die Finger davon lassen, Mit dem Feuer spielen, Das Herz
      auf der Zunge, Ein Herz aus Stein, Ein Herz und eine Seele, Das Herz ausschütten, Herz in der Hose, Aus dem Bauch heraus, Wut im Bauch, Mit dem Rücken zur Wand, Weiche Knie, Übers Knie brechen,
      Sich kein Bein ausreißen, Lügen haben kurze Beine, Auf eigenen Füßen stehen, Auf großem Fuß leben, Im Regen stehen lassen, Vom Regen in die Traufe, Alles im grünen Bereich, Ins Schwarze treffen,
      Schwarz auf weiß, Schwarz sehen, Blaues Wunder, Blau sein, Rot sehen, Der rote Faden, Auf dem Holzweg, Auf dem Teppich bleiben, Unter den Teppich kehren, Zwischen Tür und Angel, Offene Türen
      einrennen, Die Wände hochgehen, Wände haben Ohren, Die Kuh vom Eis holen, Schweinehund überwinden, Innerer Schweinehund, Saumäßig, Pferde stehlen, Das beste Pferd im Stall, Affentheater, Einen
      Affen machen, Mein Name ist Hase, Falscher Hase, Schlau wie ein Fuchs, Hungrig wie ein Wolf, Wolf im Schafspelz, Mit den Wölfen heulen, Störrisch wie ein Esel, Eselsbrücke, Bienenfleißig,
      Wespentaille, Grillen im Kopf, Einen Vogel zeigen, Den Vogel abschießen, Vogelfrei, Taube auf dem Dach, Federn lassen, Rabeneltern, Weiße Weste, Schwanengesang, Kein Hahn kräht danach, Hühnchen
      rupfen, Dummes Huhn, Das Gelbe vom Ei, Wie aus dem Ei gepellt, Eiertanz, Ei des Kolumbus, Wie ein Fisch im Wasser, Stumm wie ein Fisch, Kleine Fische, Dicker Fisch, Haifischbecken, Fischen im
      Trüben, Am Haken haben, Seinen Senf dazugeben, Um den heißen Brei reden, Die Suppe auslöffeln, Abwarten und Tee trinken, Kalter Kaffee, Reinen Wein einschenken, Ein Fass ohne Boden, Zankapfel,
      Kirsche auf der Torte, Die Rosinen herauspicken, Harte Nuss, Das ist mir Wurst, Beleidigte Leberwurst, Es geht um die Wurst, Extrawurst, Wie Pech und Schwefel, Kleine Brötchen backen, Brotlose
      Kunst, Honig ums Maul schmieren, Wo der Pfeffer wächst, Das Salz in der Suppe, Zuckerbrot und Peitsche, Kein Zuckerschlecken, Wie warme Semmeln, Treulose Tomate, Heiße Kartoffel, Wie Pilze aus
      dem Boden, Auf dem Trockenen sitzen, Stille Wasser sind tief, Das Wasser bis zum Hals, Bei Wasser und Brot, Ins Schwimmen kommen, Über Wasser halten, Alle in einem Boot, Ruhe vor dem Sturm,
      Sturm im Wasserglas, In den Wind schreiben, Viel Wind um nichts, Wie vom Winde verweht, Schnee von gestern, Auf dünnem Eis, Das Eis brechen, Die Spitze des Eisbergs, Berge versetzen, Goldene
      Nase verdienen, Reden ist Silber, Auf Sand gebaut, Sand im Getriebe, Steine in den Weg legen, Stein auf Stein, Der erste Stein, Stein des Anstoßes, Feuer und Flamme, Schall und Rauch, Auf dem
      Vulkan tanzen, Hinters Licht führen, In den Mond gucken, Hinter dem Mond leben, Nach den Sternen greifen, Unter einem guten Stern, Schuss in den Ofen, Schuss nach hinten, Das Kriegsbeil
      begraben, Auf Kriegsfuß stehen, Eine Leiche im Keller, Ein Dorn im Auge, Keine Rose ohne Dornen, Durch die Blume sagen, Vergissmeinnicht sagen, Auf Rosen gebettet, Das Gras wachsen hören, Über
      den Zaun brechen, Wink mit dem Zaunpfahl, Bäume ausreißen, Holz in den Wald tragen, Wie Sand am Meer, Zur Salzsäule erstarren, Unter die Räder kommen, Das Rad neu erfinden, Am Rad drehen, Auf
      der Bremse stehen, Bahnhof verstehen, Abgefahrener Zug, Aufs Abstellgleis, Grünes Licht geben, In der Klemme stecken, Im Dreieck springen, Im gleichen Takt, Die erste Geige spielen, Auf die
      Pauke hauen, Andere Saiten aufziehen, Der Ton macht die Musik, Alte Leier, Ein offenes Buch, Wie gedruckt lügen, Sprechen wie ein Buch, Das Blatt wendet sich, Ein Ass im Ärmel, Schlechte Karten
      haben, In den Sternen stehen, Die Würfel sind gefallen, Jemanden matt setzen, Ein Bauernopfer, Nach Strich und Faden, Am seidenen Faden hängen, Alle Fäden in der Hand, Wie am Schnürchen, Knoten
      im Taschentuch, Der Knoten ist geplatzt, Auf Nadeln sitzen, Alte Schachtel, Schäfchen zählen, Im siebten Himmel, Aufs Korn nehmen, Ende gut alles gut, Übung macht den Meister, Kleider machen
      Leute, Zeit ist Geld, Liebe macht blind, Scherben bringen Glück, Not macht erfinderisch, Wer zuletzt lacht, Rom an einem Tag erbaut`),
  },
};
