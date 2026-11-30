// Public app presentations from the current canonical JN86 AppSpecs.
// Public status policy: owner requests; Ott e! and Unit Converter released, FC, ADT, MC and Mini Games coming soon (2026-11-24).
const APP_STATUSES = Object.freeze(['creating', 'soon', 'released']);

// URL shape is checked here. Public production availability must be verified
// independently before a maintainer assigns status=released and a Play URL.
function isPlayStoreUrl(value) {
  if (typeof value !== 'string' || !value || value.trim() !== value) return false;
  try {
    const url = new URL(value);
    const packageName = url.searchParams.get('id');
    return url.protocol === 'https:' && url.hostname === 'play.google.com' &&
      !url.port && !url.username && !url.password && !url.hash &&
      url.pathname === '/store/apps/details' &&
      url.searchParams.getAll('id').length === 1 &&
      /^[A-Za-z][A-Za-z0-9_]*(?:\.[A-Za-z][A-Za-z0-9_]*)+$/.test(packageName || '') &&
      [...url.searchParams.keys()].every(key => ['id', 'hl', 'gl'].includes(key));
  } catch { return false; }
}
function getPlayUrl(app) {
  return app.status === 'released' && isPlayStoreUrl(app.playUrl) ? app.playUrl : null;
}
function appAvailabilityKey(status) {
  return status === 'released' ? 'availability_released' :
    status === 'soon' ? 'availability_soon' : 'availability_text';
}
const portfolioApps = [
  {
    "id": "unit-converter",
    "name": "Unit Converter",
    "status": "released",
    "icon": "assets/ic_unit_converter_512.png?v=18199c16b800",
    "copy": {
      "en": {
        "summary": "77 offline unit conversions and calculators, with favorites and calculation history.",
        "overview": "Use Unit Converter when a recipe, measurement or technical task uses unfamiliar units. Enter a value once to see related results. Useful calculators cover density, data-transfer time, dilution, energy costs, lighting and concentration.",
        "features": [
          "Length, temperature, mass, speed and more.",
          "Several conversion results from one value.",
          "Search, reorder favorites, see 10 recent tools and reopen up to 50 calculations.",
          "Offline calculations without an account."
        ]
      },
      "hu": {
        "summary": "77 offline mértékegység-átváltó és kalkulátor, kedvencekkel és számítási előzményekkel.",
        "overview": "A Unit Converter akkor segít, ha egy receptben, mérésnél vagy műszaki feladatban más mértékegységgel találkozol. Egy érték megadásából több kapcsolódó eredményt láthatsz. Sűrűséghez, adatátviteli időhöz, hígításhoz, energiaköltséghez, világításhoz és koncentrációhoz is ad kalkulátort.",
        "features": [
          "Hossz, hőmérséklet, tömeg, sebesség és további egységek.",
          "Egy értékből több átváltási eredmény.",
          "Keresés, átrendezhető kedvencek, 10 friss eszköz és legfeljebb 50 visszatölthető számítás.",
          "Offline számítások fiók nélkül."
        ]
      },
      "de": {
        "summary": "77 Offline-Umrechnungen und Rechner mit Favoriten und Berechnungsverlauf.",
        "overview": "Unit Converter hilft bei ungewohnten Einheiten in Rezepten, Messungen und technischen Aufgaben. Eine Eingabe liefert mehrere passende Ergebnisse. Rechner unterstützen Dichte, Datenübertragungszeit, Verdünnung, Energiekosten, Beleuchtung und Konzentration.",
        "features": [
          "Länge, Temperatur, Masse, Geschwindigkeit und mehr.",
          "Mehrere Umrechnungsergebnisse aus einem Wert.",
          "Suche, sortierbare Favoriten, 10 zuletzt genutzte Funktionen und bis zu 50 abrufbare Berechnungen.",
          "Offline rechnen ohne Benutzerkonto."
        ]
      },
      "es": {
        "summary": "77 conversiones y calculadoras sin conexión, con favoritos e historial de cálculos.",
        "overview": "Unit Converter ayuda cuando una receta, medida o tarea técnica utiliza unidades poco familiares. Introduce un valor para ver varios resultados relacionados. Incluye calculadoras de densidad, tiempo de transferencia de datos, dilución, coste energético, iluminación y concentración.",
        "features": [
          "Longitud, temperatura, masa, velocidad y más.",
          "Varios resultados de conversión a partir de un valor.",
          "Búsqueda, favoritos ordenables, 10 herramientas recientes y hasta 50 cálculos recuperables.",
          "Cálculos sin conexión y sin cuenta."
        ]
      },
      "fr": {
        "summary": "77 conversions et calculateurs hors ligne, avec favoris et historique des calculs.",
        "overview": "Unit Converter aide lorsqu’une recette, une mesure ou une tâche technique utilise des unités inhabituelles. Une seule valeur donne plusieurs résultats associés. Des calculateurs couvrent densité, durée de transfert, dilution, coût de l’énergie, éclairage et concentration.",
        "features": [
          "Longueur, température, masse, vitesse et plus encore.",
          "Plusieurs conversions à partir d’une seule valeur.",
          "Recherche, favoris réorganisables, 10 outils récents et jusqu’à 50 calculs à rouvrir.",
          "Calculs hors ligne, sans compte."
        ]
      },
      "pt-BR": {
        "summary": "77 conversões e calculadoras offline, com favoritos e histórico de cálculos.",
        "overview": "Unit Converter ajuda quando uma receita, medida ou tarefa técnica usa unidades pouco familiares. Digite um valor para ver vários resultados relacionados. Há calculadoras de densidade, tempo de transferência de dados, diluição, custo de energia, iluminação e concentração.",
        "features": [
          "Comprimento, temperatura, massa, velocidade e mais.",
          "Vários resultados de conversão a partir de um valor.",
          "Busca, favoritos reordenáveis, 10 ferramentas recentes e até 50 cálculos para reabrir.",
          "Cálculos offline sem conta."
        ]
      },
      "pl": {
        "summary": "77 przeliczeń i kalkulatorów offline z ulubionymi i historią obliczeń.",
        "overview": "Unit Converter pomaga przy nieznanych jednostkach w przepisach, pomiarach i zadaniach technicznych. Jedna wartość daje kilka powiązanych wyników. Kalkulatory obejmują gęstość, czas przesyłania danych, rozcieńczanie, koszty energii, oświetlenie i stężenie.",
        "features": [
          "Długość, temperatura, masa, prędkość i inne wielkości.",
          "Kilka wyników przeliczenia z jednej wartości.",
          "Wyszukiwanie, układ ulubionych, 10 ostatnich narzędzi i do 50 obliczeń do ponownego otwarcia.",
          "Obliczenia offline bez konta."
        ]
      },
      "it": {
        "summary": "77 conversioni e calcolatori offline, con preferiti e cronologia dei calcoli.",
        "overview": "Unit Converter aiuta quando una ricetta, una misura o un compito tecnico usa unità poco familiari. Un solo valore mostra più risultati collegati. I calcolatori coprono densità, tempo di trasferimento dati, diluizione, costo energetico, illuminazione e concentrazione.",
        "features": [
          "Lunghezza, temperatura, massa, velocità e altro.",
          "Più risultati di conversione da un solo valore.",
          "Ricerca, preferiti riordinabili, 10 strumenti recenti e fino a 50 calcoli da riaprire.",
          "Calcoli offline senza account."
        ]
      }
    },
    "playUrl": "https://play.google.com/store/apps/details?id=hu.jn86.unitconverter",
    "productStage": "development"
  },
  {
    "id": "ott-e",
    "name": "Ott e!",
    "status": "released",
    "icon": "assets/ic_otte_master_1024_reference.png",
    "copy": {
      "en": {
        "summary": "An offline touch game for cats with seven moving prey species and timed sessions.",
        "overview": "A moving prey appears one at a time for the cat to chase and tap. Each species moves differently and reacts to successful touches. Choose playtime and prey before starting; settings stay hidden while the cat plays.",
        "features": [
          "Fly, mosquito, ladybird, beetle, cockroach, grasshopper and spider.",
          "Choose 1, 3, 5, 10, 15 or 20 minutes, plus prey, sound and vibration.",
          "Full-screen play on tablets and phones.",
          "Offline, ad-free play without an account."
        ]
      },
      "hu": {
        "summary": "Offline érintős játék macskáknak hét mozgó zsákmányfajjal és állítható játékidővel.",
        "overview": "A képernyőn egyszerre egy mozgó zsákmány jelenik meg, amelyet a macska követhet és megérinthet. Minden faj másként mozog, és reagál a sikeres érintésre. Indítás előtt választhatsz játékidőt és zsákmányokat; játék közben a beállítások rejtve maradnak.",
        "features": [
          "Légy, szúnyog, katica, bogár, csótány, szöcske és pók.",
          "1, 3, 5, 10, 15 vagy 20 perc; választható zsákmány, hang és rezgés.",
          "Teljes képernyős játék tableten és telefonon.",
          "Offline, reklámmentes játék fiók nélkül."
        ]
      },
      "de": {
        "summary": "Offline-Touchspiel für Katzen mit sieben beweglichen Beutearten und wählbarer Spieldauer.",
        "overview": "Jeweils eine bewegte Beute lädt die Katze zum Verfolgen und Antippen ein. Jede Art bewegt sich anders und reagiert auf erfolgreiche Berührungen. Spieldauer und Beute werden vor dem Start gewählt; die Einstellungen bleiben während des Spiels verborgen.",
        "features": [
          "Fliege, Mücke, Marienkäfer, Käfer, Schabe, Heuschrecke und Spinne.",
          "1, 3, 5, 10, 15 oder 20 Minuten; Beute, Ton und Vibration wählen.",
          "Vollbildspiel auf Tablets und Smartphones.",
          "Offline und werbefrei, ohne Benutzerkonto."
        ]
      },
      "es": {
        "summary": "Juego táctil sin conexión para gatos, con siete presas en movimiento y duración ajustable.",
        "overview": "Una presa en movimiento aparece cada vez para que el gato la persiga y toque. Cada especie se mueve de forma distinta y reacciona a los toques acertados. Elige duración y presas antes de empezar; los ajustes quedan ocultos durante el juego.",
        "features": [
          "Mosca, mosquito, mariquita, escarabajo, cucaracha, saltamontes y araña.",
          "Elige 1, 3, 5, 10, 15 o 20 minutos, además de presas, sonido y vibración.",
          "Juego a pantalla completa en tabletas y teléfonos.",
          "Sin conexión, sin anuncios y sin cuenta."
        ]
      },
      "fr": {
        "summary": "Jeu tactile hors ligne pour chats, avec sept proies mobiles et une durée réglable.",
        "overview": "Une seule proie en mouvement apparaît à la fois pour que le chat la poursuive et la touche. Chaque espèce bouge différemment et réagit aux touches réussies. Choisissez durée et proies avant de commencer ; les réglages restent cachés pendant le jeu.",
        "features": [
          "Mouche, moustique, coccinelle, coléoptère, cafard, sauterelle et araignée.",
          "Choix de 1, 3, 5, 10, 15 ou 20 minutes, des proies, du son et des vibrations.",
          "Jeu en plein écran sur tablette et téléphone.",
          "Hors ligne, sans publicité et sans compte."
        ]
      },
      "pt-BR": {
        "summary": "Jogo de toque offline para gatos, com sete presas em movimento e duração ajustável.",
        "overview": "Uma presa em movimento aparece por vez para o gato perseguir e tocar. Cada espécie se move de um jeito e reage aos toques certeiros. Escolha duração e presas antes de começar; as configurações ficam ocultas durante a brincadeira.",
        "features": [
          "Mosca, mosquito, joaninha, besouro, barata, gafanhoto e aranha.",
          "Escolha 1, 3, 5, 10, 15 ou 20 minutos, presas, som e vibração.",
          "Jogo em tela cheia em tablets e celulares.",
          "Offline, sem anúncios e sem conta."
        ]
      },
      "pl": {
        "summary": "Dotykowa gra offline dla kotów z siedmioma ruchomymi zdobyczami i ustawianym czasem zabawy.",
        "overview": "Na ekranie pojawia się jedna ruchoma zdobycz, którą kot może śledzić i dotykać. Każdy gatunek porusza się inaczej i reaguje na trafne dotknięcia. Wybierz czas i zdobycze przed startem; ustawienia pozostają ukryte podczas gry.",
        "features": [
          "Mucha, komar, biedronka, chrząszcz, karaluch, konik polny i pająk.",
          "Wybór 1, 3, 5, 10, 15 lub 20 minut, zdobyczy, dźwięku i wibracji.",
          "Gra na pełnym ekranie tabletu i telefonu.",
          "Offline, bez reklam i bez konta."
        ]
      },
      "it": {
        "summary": "Gioco touch offline per gatti, con sette prede in movimento e durata regolabile.",
        "overview": "Una preda in movimento compare alla volta perché il gatto possa seguirla e toccarla. Ogni specie si muove diversamente e reagisce ai tocchi riusciti. Scegli durata e prede prima di iniziare; le impostazioni restano nascoste durante il gioco.",
        "features": [
          "Mosca, zanzara, coccinella, coleottero, scarafaggio, cavalletta e ragno.",
          "Scegli 1, 3, 5, 10, 15 o 20 minuti, prede, suono e vibrazione.",
          "Gioco a schermo intero su tablet e telefoni.",
          "Offline, senza pubblicità e senza account."
        ]
      }
    },
    "playUrl": "https://play.google.com/store/apps/details?id=hu.jn86.otte",
    "productStage": "development"
  },
  {
    "id": "age-date-toolkit",
    "name": "Age & Date Toolkit",
    "status": "released",
    "icon": "assets/icons/age-date-toolkit.png",
    "copy": {
      "en": {
        "summary": "Find exact ages, compare calendar dates, count down to anniversaries and save dates for later.",
        "overview": "Calculate exact age, date differences and time until the next birthday or anniversary; add or subtract calendar periods from dates. The date tools work offline.",
        "features": [
          "Age in years, months and days.",
          "Add or subtract years, months, weeks and days.",
          "Save named dates and copy results.",
          "Offline weekday, day of the year and ISO week lookup."
        ]
      },
      "hu": {
        "summary": "Számíts pontos életkort, hasonlíts össze dátumokat, számolj vissza évfordulókig, és ments el dátumokat.",
        "overview": "Pontos életkor, dátumkülönbség és a következő születésnapig vagy évfordulóig hátralévő idő számítása; naptári időszakok hozzáadása és kivonása. A dátumszámítások internetkapcsolat nélkül is működnek.",
        "features": [
          "Életkor években, hónapokban és napokban.",
          "Évek, hónapok, hetek és napok hozzáadása vagy kivonása.",
          "Elnevezett dátumok mentése és eredmények másolása.",
          "Hét napja, évnap és ISO-hétszám offline."
        ]
      },
      "de": {
        "summary": "Berechne das genaue Alter, vergleiche Kalenderdaten, zähle bis zu Jahrestagen und speichere Daten für später.",
        "overview": "Exaktes Alter, Datumsabstände und Zeit bis zum nächsten Geburtstag oder Jahrestag berechnen; Kalenderzeiträume zu Daten addieren oder abziehen. Die Datumswerkzeuge funktionieren auch offline.",
        "features": [
          "Alter in Jahren, Monaten und Tagen.",
          "Jahre, Monate, Wochen und Tage addieren oder abziehen.",
          "Benannte Daten speichern und Ergebnisse kopieren.",
          "Wochentag, Tag des Jahres und ISO-Kalenderwoche offline."
        ]
      },
      "es": {
        "summary": "Calcula edades exactas, compara fechas, consulta cuánto falta para aniversarios y guarda fechas.",
        "overview": "Calcula edad exacta, diferencias entre fechas y tiempo hasta el próximo cumpleaños o aniversario; suma o resta periodos de calendario. Las herramientas de fechas funcionan sin conexión.",
        "features": [
          "Edad en años, meses y días.",
          "Suma o resta años, meses, semanas y días.",
          "Guarda fechas con nombre y copia los resultados.",
          "Día de la semana, día del año y semana ISO sin conexión."
        ]
      },
      "fr": {
        "summary": "Calculez un âge exact, comparez des dates, comptez les jours jusqu’aux anniversaires et enregistrez vos dates.",
        "overview": "Calcule l’âge exact, les écarts entre dates et le temps jusqu’au prochain anniversaire ; ajoute ou retire des périodes calendaires. Les outils de calcul de dates fonctionnent hors ligne.",
        "features": [
          "Âge en années, mois et jours.",
          "Ajout ou retrait d’années, de mois, de semaines et de jours.",
          "Dates nommées enregistrées et résultats copiables.",
          "Jour de la semaine, jour de l’année et semaine ISO hors ligne."
        ]
      },
      "pt-BR": {
        "summary": "Calcule idades exatas, compare datas, veja quanto falta para aniversários e salve datas.",
        "overview": "Calcula idade exata, diferenças entre datas e tempo até o próximo aniversário; soma ou subtrai períodos do calendário. As ferramentas de datas funcionam offline.",
        "features": [
          "Idade em anos, meses e dias.",
          "Some ou subtraia anos, meses, semanas e dias.",
          "Salve datas com nome e copie resultados.",
          "Dia da semana, dia do ano e semana ISO offline."
        ]
      },
      "pl": {
        "summary": "Obliczaj dokładny wiek, porównuj daty, odliczaj do rocznic i zapisuj daty.",
        "overview": "Oblicza dokładny wiek, różnice między datami i czas do kolejnych urodzin lub rocznicy; dodaje i odejmuje okresy kalendarzowe. Narzędzia do obliczania dat działają offline.",
        "features": [
          "Wiek w latach, miesiącach i dniach.",
          "Dodawanie i odejmowanie lat, miesięcy, tygodni i dni.",
          "Zapisywanie nazwanych dat i kopiowanie wyników.",
          "Dzień tygodnia, dzień roku i tydzień ISO offline."
        ]
      },
      "it": {
        "summary": "Calcola l’età esatta, confronta le date, conta i giorni agli anniversari e salva le date.",
        "overview": "Calcola età esatta, differenze tra date e tempo al prossimo compleanno o anniversario; aggiunge e sottrae periodi di calendario. Gli strumenti per le date funzionano offline.",
        "features": [
          "Età in anni, mesi e giorni.",
          "Aggiungi o sottrai anni, mesi, settimane e giorni.",
          "Salva date con un nome e copia i risultati.",
          "Giorno della settimana, giorno dell’anno e settimana ISO offline."
        ]
      }
    },
    "playUrl": "https://play.google.com/store/apps/details?id=hu.jn86.agedatetoolkit",
    "productStage": "development",
    "gallery": {
      "images": [
        "assets/screenshots/age-date-toolkit/01-period-1080x1920.png",
        "assets/screenshots/age-date-toolkit/02-age-1080x1920.png",
        "assets/screenshots/age-date-toolkit/03-difference-1080x1920.png",
        "assets/screenshots/age-date-toolkit/04-anniversary-1080x1920.png",
        "assets/screenshots/age-date-toolkit/05-date-info-1080x1920.png",
        "assets/screenshots/age-date-toolkit/06-saved-dates-1080x1920.png",
        "assets/screenshots/age-date-toolkit/07-languages-1080x1920.png"
      ],
      "copy": {
        "en": {
          "title": "Screenshots",
          "note": "The screenshots show the English interface.",
          "slides": [
            {
              "caption": "Add or subtract a period",
              "alt": "The calculator adds two months and three days, subtracts one week, and shows the resulting date."
            },
            {
              "caption": "Exact age",
              "alt": "Age for a birth date of May 20, 1990, shown in years, months and days, with the total number of days."
            },
            {
              "caption": "Difference between two dates",
              "alt": "The result shows the calendar difference between two dates, the total days and the breakdown in weeks."
            },
            {
              "caption": "Next anniversary",
              "alt": "The next anniversary result shows the date, weekday and days remaining."
            },
            {
              "caption": "Date information",
              "alt": "December 20, 2026, is shown as a Sunday, with its day of the year and ISO week."
            },
            {
              "caption": "Saved dates",
              "alt": "The saved list contains a birthday, wedding anniversary, summer holiday, project deadline and family reunion."
            },
            {
              "caption": "Interface languages",
              "alt": "The selector lists English, Hungarian, German, French, Spanish, Italian, Polish and Brazilian Portuguese."
            }
          ]
        },
        "hu": {
          "title": "Képernyőképek",
          "note": "A képernyőképek az angol felületet mutatják.",
          "slides": [
            {
              "caption": "Időszak hozzáadása vagy kivonása",
              "alt": "A kalkulátor hozzáad két hónapot és három napot, kivon egy hetet, és megmutatja a kapott dátumot."
            },
            {
              "caption": "Pontos életkor",
              "alt": "Az 1990. május 20-i születési dátumhoz tartozó életkor években, hónapokban és napokban, az eltelt napok teljes számával."
            },
            {
              "caption": "Két dátum különbsége",
              "alt": "Az eredmény a két dátum közötti naptári különbséget, a teljes napok számát és a hetek szerinti bontást mutatja."
            },
            {
              "caption": "Következő évforduló",
              "alt": "Az eredményen a következő évforduló dátuma, a hét napja és a hátralévő napok száma látható."
            },
            {
              "caption": "Dátuminformáció",
              "alt": "A képernyőn látszik, hogy 2026. december 20. vasárnapra esik, hányadik napja az évnek és melyik ISO-hétbe tartozik."
            },
            {
              "caption": "Mentett dátumok",
              "alt": "A listában születésnap, házassági évforduló, nyári nyaralás, projekthatáridő és családi összejövetel szerepel."
            },
            {
              "caption": "A felület nyelvei",
              "alt": "A nyelvválasztóban angol, magyar, német, francia, spanyol, olasz, lengyel és brazil portugál választható."
            }
          ]
        },
        "de": {
          "title": "Screenshots",
          "note": "Die Screenshots zeigen die englische Benutzeroberfläche.",
          "slides": [
            {
              "caption": "Zeitraum addieren oder abziehen",
              "alt": "Der Rechner addiert zwei Monate und drei Tage, zieht eine Woche ab und zeigt das Ergebnisdatum."
            },
            {
              "caption": "Genaues Alter",
              "alt": "Das Alter zum Geburtsdatum 20. Mai 1990 erscheint in Jahren, Monaten und Tagen sowie als Gesamtzahl der Tage."
            },
            {
              "caption": "Abstand zwischen zwei Daten",
              "alt": "Das Ergebnis zeigt den Kalenderabstand zwischen zwei Daten, die Gesamtzahl der Tage und die Aufteilung in Wochen."
            },
            {
              "caption": "Nächster Jahrestag",
              "alt": "Die Anzeige nennt das Datum, den Wochentag und die verbleibenden Tage bis zum nächsten Jahrestag."
            },
            {
              "caption": "Datumsinformationen",
              "alt": "Der 20. Dezember 2026 wird als Sonntag mit dem Tag des Jahres und der ISO-Kalenderwoche angezeigt."
            },
            {
              "caption": "Gespeicherte Termine",
              "alt": "Die Liste enthält einen Geburtstag, einen Hochzeitstag, einen Sommerurlaub, eine Projektfrist und ein Familientreffen."
            },
            {
              "caption": "Sprachen der Benutzeroberfläche",
              "alt": "Zur Auswahl stehen Englisch, Ungarisch, Deutsch, Französisch, Spanisch, Italienisch, Polnisch und brasilianisches Portugiesisch."
            }
          ]
        },
        "es": {
          "title": "Capturas de pantalla",
          "note": "Las capturas muestran la interfaz en inglés.",
          "slides": [
            {
              "caption": "Sumar o restar un periodo",
              "alt": "La calculadora suma dos meses y tres días, resta una semana y muestra la fecha resultante."
            },
            {
              "caption": "Edad exacta",
              "alt": "La edad para la fecha de nacimiento del 20 de mayo de 1990 se muestra en años, meses y días, junto con el total de días."
            },
            {
              "caption": "Diferencia entre dos fechas",
              "alt": "El resultado muestra la diferencia entre dos fechas del calendario, el total de días y el desglose en semanas."
            },
            {
              "caption": "Próximo aniversario",
              "alt": "El resultado indica la fecha y el día de la semana del próximo aniversario, así como los días que faltan."
            },
            {
              "caption": "Información de la fecha",
              "alt": "El 20 de diciembre de 2026 aparece como domingo, con su número de día del año y su semana ISO."
            },
            {
              "caption": "Fechas guardadas",
              "alt": "La lista incluye un cumpleaños, un aniversario de boda, unas vacaciones de verano, el plazo de un proyecto y una reunión familiar."
            },
            {
              "caption": "Idiomas de la interfaz",
              "alt": "El selector ofrece inglés, húngaro, alemán, francés, español, italiano, polaco y portugués de Brasil."
            }
          ]
        },
        "fr": {
          "title": "Captures d’écran",
          "note": "Les captures d’écran montrent l’interface en anglais.",
          "slides": [
            {
              "caption": "Ajouter ou retirer une période",
              "alt": "Le calculateur ajoute deux mois et trois jours, retire une semaine et affiche la date obtenue."
            },
            {
              "caption": "Âge exact",
              "alt": "Pour une naissance le 20 mai 1990, l’âge s’affiche en années, mois et jours, avec le nombre total de jours."
            },
            {
              "caption": "Écart entre deux dates",
              "alt": "Le résultat affiche l’écart calendaire entre deux dates, le nombre total de jours et le détail en semaines."
            },
            {
              "caption": "Prochain anniversaire",
              "alt": "Le résultat donne la date du prochain anniversaire, le jour de la semaine et le nombre de jours restants."
            },
            {
              "caption": "Informations sur la date",
              "alt": "Le 20 décembre 2026 est indiqué comme un dimanche, avec son rang dans l’année et sa semaine ISO."
            },
            {
              "caption": "Dates enregistrées",
              "alt": "La liste contient un anniversaire, un anniversaire de mariage, des vacances d’été, une échéance de projet et une réunion de famille."
            },
            {
              "caption": "Langues de l’interface",
              "alt": "Le sélecteur propose l’anglais, le hongrois, l’allemand, le français, l’espagnol, l’italien, le polonais et le portugais du Brésil."
            }
          ]
        },
        "pt-BR": {
          "title": "Capturas de tela",
          "note": "As capturas de tela mostram a interface em inglês.",
          "slides": [
            {
              "caption": "Somar ou subtrair um período",
              "alt": "A calculadora soma dois meses e três dias, subtrai uma semana e mostra a data resultante."
            },
            {
              "caption": "Idade exata",
              "alt": "A idade para a data de nascimento de 20 de maio de 1990 aparece em anos, meses e dias, com o total de dias."
            },
            {
              "caption": "Diferença entre duas datas",
              "alt": "O resultado mostra a diferença entre duas datas do calendário, o total de dias e a divisão em semanas."
            },
            {
              "caption": "Próxima data comemorativa",
              "alt": "O resultado mostra a data, o dia da semana e quantos dias faltam para a próxima comemoração."
            },
            {
              "caption": "Informações da data",
              "alt": "20 de dezembro de 2026 aparece como domingo, com o número do dia no ano e a semana ISO."
            },
            {
              "caption": "Datas salvas",
              "alt": "A lista inclui um aniversário, um aniversário de casamento, férias de verão, o prazo de um projeto e um encontro de família."
            },
            {
              "caption": "Idiomas da interface",
              "alt": "O seletor oferece inglês, húngaro, alemão, francês, espanhol, italiano, polonês e português do Brasil."
            }
          ]
        },
        "pl": {
          "title": "Zrzuty ekranu",
          "note": "Zrzuty ekranu przedstawiają interfejs w języku angielskim.",
          "slides": [
            {
              "caption": "Dodawanie lub odejmowanie okresu",
              "alt": "Kalkulator dodaje dwa miesiące i trzy dni, odejmuje tydzień i pokazuje datę wynikową."
            },
            {
              "caption": "Dokładny wiek",
              "alt": "Wiek osoby urodzonej 20 maja 1990 r. jest podany w latach, miesiącach i dniach oraz jako łączna liczba dni."
            },
            {
              "caption": "Różnica między dwiema datami",
              "alt": "Wynik pokazuje różnicę kalendarzową między dwiema datami, łączną liczbę dni i przeliczenie na tygodnie."
            },
            {
              "caption": "Najbliższa rocznica",
              "alt": "Wynik pokazuje datę najbliższej rocznicy, dzień tygodnia i liczbę pozostałych dni."
            },
            {
              "caption": "Informacje o dacie",
              "alt": "20 grudnia 2026 r. jest pokazany jako niedziela, wraz z numerem dnia roku i tygodnia ISO."
            },
            {
              "caption": "Zapisane daty",
              "alt": "Na liście znajdują się urodziny, rocznica ślubu, wakacje, termin projektu i spotkanie rodzinne."
            },
            {
              "caption": "Języki interfejsu",
              "alt": "Do wyboru są angielski, węgierski, niemiecki, francuski, hiszpański, włoski, polski i portugalski brazylijski."
            }
          ]
        },
        "it": {
          "title": "Schermate",
          "note": "Le schermate mostrano l’interfaccia in inglese.",
          "slides": [
            {
              "caption": "Aggiungere o sottrarre un periodo",
              "alt": "Il calcolatore aggiunge due mesi e tre giorni, sottrae una settimana e mostra la data risultante."
            },
            {
              "caption": "Età esatta",
              "alt": "Per la data di nascita del 20 maggio 1990, l’età è espressa in anni, mesi e giorni, con il totale dei giorni."
            },
            {
              "caption": "Differenza tra due date",
              "alt": "Il risultato mostra la differenza di calendario tra due date, il totale dei giorni e il conteggio in settimane."
            },
            {
              "caption": "Prossimo anniversario",
              "alt": "Il risultato mostra la data del prossimo anniversario, il giorno della settimana e quanti giorni mancano."
            },
            {
              "caption": "Informazioni sulla data",
              "alt": "Il 20 dicembre 2026 è indicato come domenica, con il numero del giorno dell’anno e la settimana ISO."
            },
            {
              "caption": "Date salvate",
              "alt": "L’elenco include un compleanno, un anniversario di matrimonio, una vacanza estiva, la scadenza di un progetto e una riunione di famiglia."
            },
            {
              "caption": "Lingue dell’interfaccia",
              "alt": "Il selettore offre inglese, ungherese, tedesco, francese, spagnolo, italiano, polacco e portoghese brasiliano."
            }
          ]
        }
      }
    }
  },
  {
    "id": "stopwatch-multi-timer",
    "name": "Stopwatch & Multi Timer",
    "status": "creating",
    "icon": "assets/icons/stopwatch-multi-timer.png",
    "copy": {
      "en": {
        "summary": "Time activities with a stopwatch and several named countdown timers running together.",
        "overview": "Stopwatch with current laps plus multiple named timers, presets and timer history.",
        "features": [
          "Record lap and split times.",
          "Save timer presets and view timer history.",
          "Timers continue with the screen off.",
          "Sound, vibration and notifications when time is up."
        ]
      },
      "hu": {
        "summary": "Stopper és több párhuzamos, elnevezhető visszaszámláló a hétköznapi időméréshez.",
        "overview": "Stopper aktuális köridőkkel, több elnevezhető időzítővel, presetekkel és időzítő-előzményekkel.",
        "features": [
          "Köridők és részidők rögzítése.",
          "Mentett időzítőbeállítások és időzítő-előzmények.",
          "Az időzítők kikapcsolt kijelzőnél is futnak.",
          "Lejáratkor hang, rezgés és értesítés."
        ]
      },
      "de": {
        "summary": "Eine Stoppuhr und mehrere benennbare Countdown-Timer für die Zeitmessung im Alltag.",
        "overview": "Stoppuhr mit aktuellen Runden sowie mehrere benannte Timer, Vorlagen und Timer-Verlauf.",
        "features": [
          "Runden- und Zwischenzeiten erfassen.",
          "Timer-Vorlagen speichern und Timer-Verlauf ansehen.",
          "Timer laufen bei ausgeschaltetem Bildschirm weiter.",
          "Ton, Vibration und Benachrichtigung bei Ablauf."
        ]
      },
      "es": {
        "summary": "Mide el tiempo con un cronómetro y varios temporizadores con nombre funcionando a la vez.",
        "overview": "Cronómetro con vueltas actuales y varios temporizadores con nombre, preajustes e historial de temporizadores.",
        "features": [
          "Registra tiempos de vuelta y parciales.",
          "Guarda ajustes y consulta el historial de temporizadores.",
          "Los temporizadores siguen con la pantalla apagada.",
          "Sonido, vibración y aviso al terminar."
        ]
      },
      "fr": {
        "summary": "Mesurez le temps avec un chronomètre et plusieurs minuteurs nommés fonctionnant ensemble.",
        "overview": "Chronomètre avec tours en cours, plusieurs minuteurs nommés, préréglages et historique des minuteurs.",
        "features": [
          "Enregistrement des tours et temps intermédiaires.",
          "Préréglages et historique des minuteurs.",
          "Les minuteurs continuent quand l’écran est éteint.",
          "Son, vibration et notification à la fin."
        ]
      },
      "pt-BR": {
        "summary": "Meça o tempo com um cronômetro e vários temporizadores com nome funcionando juntos.",
        "overview": "Cronômetro com voltas atuais e vários timers nomeados, predefinições e histórico de timers.",
        "features": [
          "Registre voltas e tempos parciais.",
          "Salve configurações e veja o histórico de temporizadores.",
          "Os temporizadores continuam com a tela apagada.",
          "Som, vibração e aviso quando o tempo acaba."
        ]
      },
      "pl": {
        "summary": "Mierz czas stoperem i kilkoma nazwanymi minutnikami działającymi jednocześnie.",
        "overview": "Stoper z bieżącymi okrążeniami oraz wiele nazwanych minutników, szablony i historia minutników.",
        "features": [
          "Zapisywanie okrążeń i międzyczasów.",
          "Zapisane ustawienia i historia minutników.",
          "Minutniki działają przy wyłączonym ekranie.",
          "Dźwięk, wibracje i powiadomienie po upływie czasu."
        ]
      },
      "it": {
        "summary": "Misura il tempo con un cronometro e più timer con nome attivi insieme.",
        "overview": "Cronometro con giri correnti e più timer nominabili, preset e cronologia dei timer.",
        "features": [
          "Registra tempi sul giro e intermedi.",
          "Salva impostazioni e consulta la cronologia dei timer.",
          "I timer continuano a schermo spento.",
          "Suono, vibrazione e notifica allo scadere."
        ]
      }
    },
    "playUrl": null,
    "productStage": "planned"
  },
  {
    "id": "fraction-calculator",
    "name": "Fraction Calculator",
    "status": "soon",
    "icon": "assets/icons/fraction-calculator.png",
    "copy": {
      "en": {
        "summary": "Calculate with fractions, mixed numbers and decimals, see the steps and recall past calculations.",
        "overview": "Add, subtract, multiply, divide and simplify fractions and mixed numbers, with step-by-step working and fraction–decimal conversion.",
        "features": [
          "Add, subtract, multiply, divide and simplify.",
          "Convert between fractions and decimals.",
          "Local history of up to 100 calculations and persistent memory.",
          "Fractional-inch helper for practical measurements."
        ]
      },
      "hu": {
        "summary": "Számolj törtekkel, vegyes számokkal és tizedes törtekkel, nézd meg a lépéseket és tölts vissza korábbi számításokat.",
        "overview": "Törtek és vegyes számok összeadása, kivonása, szorzása, osztása és egyszerűsítése lépésenkénti levezetéssel, valamint tört–tizedes átváltással.",
        "features": [
          "Összeadás, kivonás, szorzás, osztás és egyszerűsítés.",
          "Átváltás tört és tizedes szám között.",
          "Legfeljebb 100 helyi előzmény és tartós memória.",
          "Segéd a tört hüvelykben megadott méretekhez."
        ]
      },
      "de": {
        "summary": "Rechne mit Brüchen, gemischten Zahlen und Dezimalzahlen, sieh die Schritte und rufe frühere Berechnungen ab.",
        "overview": "Brüche und gemischte Zahlen addieren, subtrahieren, multiplizieren, dividieren und kürzen, mit Rechenschritten und Dezimalumrechnung.",
        "features": [
          "Addieren, subtrahieren, multiplizieren, dividieren und kürzen.",
          "Zwischen Brüchen und Dezimalzahlen umrechnen.",
          "Bis zu 100 lokale Verlaufseinträge und dauerhafter Rechenspeicher.",
          "Hilfe für Maße in Zollbrüchen."
        ]
      },
      "es": {
        "summary": "Calcula con fracciones, números mixtos y decimales, consulta los pasos y recupera cálculos anteriores.",
        "overview": "Suma, resta, multiplica, divide y simplifica fracciones y números mixtos, con pasos de cálculo y conversión a decimales.",
        "features": [
          "Suma, resta, multiplica, divide y simplifica.",
          "Convierte entre fracciones y decimales.",
          "Historial local de hasta 100 cálculos y memoria persistente.",
          "Ayuda para medidas en fracciones de pulgada."
        ]
      },
      "fr": {
        "summary": "Calculez avec des fractions, nombres mixtes et décimaux, consultez les étapes et reprenez les calculs précédents.",
        "overview": "Addition, soustraction, multiplication, division et simplification de fractions et nombres mixtes, avec étapes et conversion décimale.",
        "features": [
          "Addition, soustraction, multiplication, division et simplification.",
          "Conversion entre fractions et nombres décimaux.",
          "Jusqu’à 100 calculs dans l’historique local et mémoire persistante.",
          "Aide pour les mesures en fractions de pouce."
        ]
      },
      "pt-BR": {
        "summary": "Calcule com frações, números mistos e decimais, veja as etapas e recupere cálculos anteriores.",
        "overview": "Soma, subtrai, multiplica, divide e simplifica frações e números mistos, com etapas e conversão decimal.",
        "features": [
          "Some, subtraia, multiplique, divida e simplifique.",
          "Converta entre frações e decimais.",
          "Histórico local de até 100 cálculos e memória persistente.",
          "Auxílio para medidas em frações de polegada."
        ]
      },
      "pl": {
        "summary": "Obliczaj ułamki, liczby mieszane i dziesiętne, sprawdzaj kroki i przywołuj wcześniejsze obliczenia.",
        "overview": "Dodawanie, odejmowanie, mnożenie, dzielenie i skracanie ułamków oraz liczb mieszanych, z krokami i zamianą na dziesiętne.",
        "features": [
          "Dodawanie, odejmowanie, mnożenie, dzielenie i skracanie.",
          "Zamiana ułamków na liczby dziesiętne i odwrotnie.",
          "Lokalna historia do 100 obliczeń i trwała pamięć.",
          "Pomoc przy wymiarach w ułamkach cala."
        ]
      },
      "it": {
        "summary": "Calcola con frazioni, numeri misti e decimali, segui i passaggi e richiama i calcoli precedenti.",
        "overview": "Somma, sottrazione, moltiplicazione, divisione e semplificazione di frazioni e numeri misti, con passaggi e conversione decimale.",
        "features": [
          "Somma, sottrai, moltiplica, dividi e semplifica.",
          "Converti tra frazioni e numeri decimali.",
          "Cronologia locale fino a 100 calcoli e memoria persistente.",
          "Aiuto per misure in frazioni di pollice."
        ]
      }
    },
    "playUrl": null,
    "productStage": "development"
  },
  {
    "id": "last-done",
    "name": "Last Done",
    "status": "creating",
    "icon": "assets/icons/last-done.png",
    "copy": {
      "en": {
        "summary": "Remember when you last did a recurring task and when it is due again.",
        "overview": "Record a recurring task with one tap, see when it was last done and its history, and optionally set intervals, reminders and a due-date countdown.",
        "features": [
          "Record completion with one tap.",
          "See past completions and elapsed time.",
          "Choose repeat intervals and optional reminders.",
          "Organize tasks into categories."
        ]
      },
      "hu": {
        "summary": "Jegyezd meg, mikor végeztél el utoljára egy visszatérő teendőt, és mikor esedékes újra.",
        "overview": "Egy érintéssel rögzíti az ismétlődő teendőt, mutatja az utolsó alkalmat és az előzményeket; opcionális időköz, emlékeztető és esedékességi visszaszámlálás állítható.",
        "features": [
          "Elvégzés rögzítése egy érintéssel.",
          "Korábbi alkalmak és az eltelt idő megtekintése.",
          "Állítható ismétlődési időköz és opcionális emlékeztető.",
          "Teendők rendezése kategóriákba."
        ]
      },
      "de": {
        "summary": "Festhalten, wann eine wiederkehrende Aufgabe zuletzt erledigt wurde und wann sie wieder ansteht.",
        "overview": "Wiederkehrende Aufgaben mit einem Tipp erfassen, letzte Erledigung und Verlauf sehen und optional Intervalle, Erinnerungen und einen Fälligkeits-Countdown einstellen.",
        "features": [
          "Erledigung mit einem Tipp speichern.",
          "Frühere Erledigungen und vergangene Zeit ansehen.",
          "Intervalle und optionale Erinnerungen festlegen.",
          "Aufgaben in Kategorien ordnen."
        ]
      },
      "es": {
        "summary": "Recuerda cuándo hiciste por última vez una tarea recurrente y cuándo toca repetirla.",
        "overview": "Registra tareas recurrentes con un toque, consulta la última vez y el historial, y configura opcionalmente intervalos, recordatorios y cuenta atrás hasta el vencimiento.",
        "features": [
          "Registra la tarea realizada con un toque.",
          "Consulta las veces anteriores y el tiempo transcurrido.",
          "Elige intervalos y recordatorios opcionales.",
          "Organiza las tareas por categorías."
        ]
      },
      "fr": {
        "summary": "Retrouvez quand vous avez effectué une tâche récurrente et quand elle sera à refaire.",
        "overview": "Enregistre une tâche récurrente d’un geste, affiche la dernière fois et l’historique, avec intervalles, rappels et compte à rebours facultatifs.",
        "features": [
          "Enregistrement d’une tâche effectuée en un geste.",
          "Historique des réalisations et temps écoulé.",
          "Intervalles et rappels facultatifs.",
          "Classement des tâches par catégorie."
        ]
      },
      "pt-BR": {
        "summary": "Lembre quando fez uma tarefa recorrente pela última vez e quando deve repeti-la.",
        "overview": "Registra uma tarefa recorrente com um toque, mostra a última vez e o histórico, com intervalos, lembretes e contagem regressiva opcionais.",
        "features": [
          "Registre a conclusão com um toque.",
          "Veja as conclusões anteriores e o tempo decorrido.",
          "Escolha intervalos e lembretes opcionais.",
          "Organize tarefas por categorias."
        ]
      },
      "pl": {
        "summary": "Pamiętaj, kiedy ostatnio wykonano powtarzalne zadanie i kiedy trzeba je powtórzyć.",
        "overview": "Zapisuje powtarzalne zadanie jednym dotknięciem, pokazuje ostatnie wykonanie i historię oraz opcjonalne odstępy, przypomnienia i odliczanie do terminu.",
        "features": [
          "Zapisanie wykonania jednym dotknięciem.",
          "Historia wykonań i czas od ostatniego.",
          "Odstępy powtórzeń i opcjonalne przypomnienia.",
          "Porządkowanie zadań w kategorie."
        ]
      },
      "it": {
        "summary": "Ricorda quando hai svolto un’attività ricorrente e quando dovrai ripeterla.",
        "overview": "Registra un’attività ricorrente con un tocco, mostra l’ultima esecuzione e la cronologia, con intervalli, promemoria e conto alla rovescia facoltativi.",
        "features": [
          "Registra il completamento con un tocco.",
          "Consulta i completamenti precedenti e il tempo trascorso.",
          "Scegli intervalli e promemoria facoltativi.",
          "Organizza le attività in categorie."
        ]
      }
    },
    "playUrl": null,
    "productStage": "planned"
  },
  {
    "id": "material-calculator",
    "name": "Material Calculator",
    "status": "soon",
    "icon": "assets/icons/material-calculator.png",
    "copy": {
      "en": {
        "summary": "Estimate quantities for eight materials, then organize calculations, shopping lists and PDFs by project.",
        "overview": "Estimate paint, wallpaper, laminate, tiles, concrete, mulch, topsoil and gravel from your measurements. Save calculations in projects, review material totals, check off a shopping list and create PDFs offline.",
        "features": [
          "Eight calculators with metric and imperial units.",
          "Dimensions, deductions, allowance and whole packs.",
          "45 editable starter products, saved projects and shopping lists.",
          "Offline PDF, sharing and complete data backup."
        ]
      },
      "hu": {
        "summary": "Becsüld meg nyolc anyag mennyiségét, majd rendezd projektbe a számításokat, bevásárlólistákat és PDF-eket.",
        "overview": "Méretekből becsülheted a festék, tapéta, laminált padló, csempe, beton, mulcs, termőföld és kavics mennyiségét. Projektbe mentheted a számításokat, összesítheted az anyagigényt, kipipálhatod a bevásárlólistát és offline PDF-et készíthetsz.",
        "features": [
          "Nyolc kalkulátor metrikus és angolszász egységekkel.",
          "Méretek, levonások, ráhagyás és egész csomagok.",
          "45 szerkeszthető kezdőtermék, mentett projektek és bevásárlólisták.",
          "Offline PDF, megosztás és teljes adatmentés."
        ]
      },
      "de": {
        "summary": "Schätze den Bedarf für acht Materialien und organisiere Berechnungen, Einkaufslisten und PDFs nach Projekt.",
        "overview": "Schätze Farbe, Tapete, Laminat, Fliesen, Beton, Mulch, Mutterboden und Kies anhand deiner Maße. Speichere Berechnungen in Projekten, prüfe Materialmengen, hake Einkäufe ab und erstelle PDFs offline.",
        "features": [
          "Acht Rechner mit metrischen und imperialen Einheiten.",
          "Maße, Abzüge, Zuschläge und ganze Packungen.",
          "45 bearbeitbare Startprodukte, gespeicherte Projekte und Einkaufslisten.",
          "Offline-PDF, Teilen und vollständige Datensicherung."
        ]
      },
      "es": {
        "summary": "Estima cantidades de ocho materiales y organiza cálculos, listas de compra y PDF por proyecto.",
        "overview": "Estima pintura, papel pintado, laminado, baldosas, hormigón, acolchado, tierra y grava con tus medidas. Guarda cálculos en proyectos, revisa totales, marca compras y crea PDF sin conexión.",
        "features": [
          "Ocho calculadoras con unidades métricas e imperiales.",
          "Medidas, deducciones, margen y paquetes enteros.",
          "45 productos iniciales editables, proyectos guardados y listas de compra.",
          "PDF sin conexión, compartir y copia completa de datos."
        ]
      },
      "fr": {
        "summary": "Estimez les quantités de huit matériaux et organisez calculs, listes d’achats et PDF par projet.",
        "overview": "Estimez peinture, papier peint, stratifié, carrelage, béton, paillage, terre et gravier à partir de vos mesures. Enregistrez les calculs dans des projets, consultez les totaux, cochez les achats et créez des PDF hors ligne.",
        "features": [
          "Huit calculateurs avec unités métriques et impériales.",
          "Dimensions, déductions, marge et paquets entiers.",
          "45 produits de départ modifiables, projets enregistrés et listes d’achats.",
          "PDF hors ligne, partage et sauvegarde complète."
        ]
      },
      "pt-BR": {
        "summary": "Estime quantidades de oito materiais e organize cálculos, listas de compras e PDFs por projeto.",
        "overview": "Estime tinta, papel de parede, laminado, revestimentos, concreto, cobertura morta, terra e cascalho com suas medidas. Salve cálculos em projetos, confira os totais, marque compras e crie PDFs offline.",
        "features": [
          "Oito calculadoras com unidades métricas e imperiais.",
          "Dimensões, descontos, margem e pacotes inteiros.",
          "45 produtos iniciais editáveis, projetos salvos e listas de compras.",
          "PDF offline, compartilhamento e backup completo."
        ]
      },
      "pl": {
        "summary": "Oszacuj ilość ośmiu materiałów i uporządkuj obliczenia, listy zakupów i PDF-y według projektu.",
        "overview": "Oszacuj farbę, tapetę, panele, płytki, beton, ściółkę, ziemię i żwir na podstawie wymiarów. Zapisuj obliczenia w projektach, sprawdzaj sumy materiałów, zaznaczaj zakupy i twórz PDF offline.",
        "features": [
          "Osiem kalkulatorów z jednostkami metrycznymi i imperialnymi.",
          "Wymiary, odliczenia, zapas i pełne opakowania.",
          "45 edytowalnych produktów startowych, zapisane projekty i listy zakupów.",
          "PDF offline, udostępnianie i pełna kopia danych."
        ]
      },
      "it": {
        "summary": "Stima le quantità di otto materiali e organizza calcoli, liste della spesa e PDF per progetto.",
        "overview": "Stima vernice, carta da parati, laminato, piastrelle, calcestruzzo, pacciamatura, terriccio e ghiaia dalle tue misure. Salva calcoli nei progetti, consulta i totali, spunta gli acquisti e crea PDF offline.",
        "features": [
          "Otto calcolatori con unità metriche e imperiali.",
          "Dimensioni, detrazioni, margine e confezioni intere.",
          "45 prodotti iniziali modificabili, progetti salvati e liste della spesa.",
          "PDF offline, condivisione e backup completo."
        ]
      }
    },
    "playUrl": null,
    "productStage": "development"
  },
  {
    "id": "bubble-level-inclinometer",
    "name": "Bubble Level & Inclinometer",
    "status": "creating",
    "icon": "assets/icons/bubble-level-inclinometer.png",
    "copy": {
      "en": {
        "summary": "Check whether a surface is level and measure its tilt with your phone’s sensors.",
        "overview": "Use available sensors for horizontal, vertical and two-axis leveling, slope and inclination readings, with calibration and relative zero. Accuracy depends on the device.",
        "features": [
          "Horizontal, vertical and two-axis leveling.",
          "Calibration and a relative zero point.",
          "Freeze a reading for easier viewing.",
          "Accuracy depends on your device and calibration."
        ]
      },
      "hu": {
        "summary": "Ellenőrizd, vízszintes-e egy felület, és mérd meg a dőlését a telefon érzékelőivel.",
        "overview": "A rendelkezésre álló szenzorokkal vízszintes, függőleges és kéttengelyes szintezés, lejtés- és dőlésmérés végezhető, kalibrálással és relatív nullázással. A pontosság készülékfüggő.",
        "features": [
          "Vízszintes, függőleges és kéttengelyes szintezés.",
          "Kalibrálás és relatív nullpont beállítása.",
          "A mért érték kimerevítése a leolvasáshoz.",
          "A pontosság a készüléktől és a kalibrálástól függ."
        ]
      },
      "de": {
        "summary": "Mit den Handysensoren prüfen, ob eine Fläche gerade ist, und ihre Neigung messen.",
        "overview": "Verfügbare Sensoren für horizontale, vertikale und zweiachsige Nivellierung sowie Neigung nutzen, mit Kalibrierung und relativem Nullpunkt. Die Genauigkeit hängt vom Gerät ab.",
        "features": [
          "Horizontale, vertikale und zweiachsige Nivellierung.",
          "Kalibrierung und relativer Nullpunkt.",
          "Messwert zum Ablesen einfrieren.",
          "Genauigkeit hängt von Gerät und Kalibrierung ab."
        ]
      },
      "es": {
        "summary": "Comprueba si una superficie está nivelada y mide su inclinación con los sensores del teléfono.",
        "overview": "Usa los sensores disponibles para nivel horizontal, vertical y de dos ejes, pendiente e inclinación, con calibración y cero relativo. La precisión depende del dispositivo.",
        "features": [
          "Nivel horizontal, vertical y de dos ejes.",
          "Calibración y punto cero relativo.",
          "Fija una lectura para verla con facilidad.",
          "La precisión depende del dispositivo y la calibración."
        ]
      },
      "fr": {
        "summary": "Vérifiez le niveau d’une surface et mesurez son inclinaison avec les capteurs du téléphone.",
        "overview": "Utilise les capteurs disponibles pour niveau horizontal, vertical et à deux axes, pente et inclinaison, avec étalonnage et zéro relatif. La précision dépend de l’appareil.",
        "features": [
          "Niveau horizontal, vertical et sur deux axes.",
          "Étalonnage et zéro relatif.",
          "Lecture figée pour faciliter la consultation.",
          "Précision dépendant de l’appareil et de l’étalonnage."
        ]
      },
      "pt-BR": {
        "summary": "Confira se uma superfície está nivelada e meça sua inclinação com os sensores do celular.",
        "overview": "Usa sensores disponíveis para nivelamento horizontal, vertical e em dois eixos, declive e inclinação, com calibração e zero relativo. A precisão depende do aparelho.",
        "features": [
          "Nivelamento horizontal, vertical e em dois eixos.",
          "Calibração e ponto zero relativo.",
          "Congele uma leitura para facilitar a consulta.",
          "A precisão depende do aparelho e da calibração."
        ]
      },
      "pl": {
        "summary": "Sprawdź poziom powierzchni i zmierz jej nachylenie czujnikami telefonu.",
        "overview": "Używa dostępnych czujników do poziomowania poziomego, pionowego i dwuosiowego oraz pomiaru nachylenia, z kalibracją i zerem względnym. Dokładność zależy od urządzenia.",
        "features": [
          "Poziomowanie poziome, pionowe i w dwóch osiach.",
          "Kalibracja i względny punkt zerowy.",
          "Zatrzymanie wskazania do wygodnego odczytu.",
          "Dokładność zależy od urządzenia i kalibracji."
        ]
      },
      "it": {
        "summary": "Verifica se una superficie è in piano e misura l’inclinazione con i sensori del telefono.",
        "overview": "Usa i sensori disponibili per livellamento orizzontale, verticale e su due assi, pendenza e inclinazione, con calibrazione e zero relativo. La precisione dipende dal dispositivo.",
        "features": [
          "Livellamento orizzontale, verticale e su due assi.",
          "Calibrazione e punto zero relativo.",
          "Blocca una lettura per consultarla meglio.",
          "La precisione dipende dal dispositivo e dalla calibrazione."
        ]
      }
    },
    "playUrl": null,
    "productStage": "planned"
  },
  {
    "id": "ruler-protractor",
    "name": "Ruler & Protractor",
    "status": "creating",
    "icon": "assets/icons/ruler-protractor.png",
    "copy": {
      "en": {
        "summary": "Measure small objects and angles with a calibrated ruler and protractor on your screen.",
        "overview": "A calibrated on-screen ruler with metric and imperial scales, plus 0–180° and 0–360° protractor modes for short objects and angles.",
        "features": [
          "Metric and imperial ruler scales.",
          "Move markers to measure between two points.",
          "Protractor modes from 0–180° and 0–360°.",
          "Calibrate against a known length."
        ]
      },
      "hu": {
        "summary": "Rövid tárgyak és szögek mérése kalibrált képernyős vonalzóval és szögmérővel.",
        "overview": "Kalibrált képernyős vonalzó metrikus és angolszász skálával, valamint 0–180° és 0–360° szögmérő rövid tárgyakhoz és szögekhez.",
        "features": [
          "Metrikus és angolszász vonalzóskála.",
          "Mozgatható jelölők két pont távolságához.",
          "0–180° és 0–360° szögmérő mód.",
          "Kalibrálás ismert hosszúság alapján."
        ]
      },
      "de": {
        "summary": "Kleine Gegenstände und Winkel mit einem kalibrierten Bildschirmlineal und Winkelmesser messen.",
        "overview": "Kalibriertes Bildschirmlineal mit metrischer und imperialer Skala sowie Winkelmesser für 0–180° und 0–360° bei kurzen Gegenständen und Winkeln.",
        "features": [
          "Metrische und imperiale Linealskalen.",
          "Abstand zwischen zwei verschiebbaren Markierungen.",
          "Winkelmesser für 0–180° und 0–360°.",
          "Mit einer bekannten Länge kalibrieren."
        ]
      },
      "es": {
        "summary": "Mide objetos pequeños y ángulos con una regla y un transportador calibrados en pantalla.",
        "overview": "Regla calibrada en pantalla con escalas métrica e imperial, y transportador de 0–180° y 0–360° para objetos cortos y ángulos.",
        "features": [
          "Escalas métricas e imperiales.",
          "Marcadores móviles para medir entre dos puntos.",
          "Transportador de 0–180° y 0–360°.",
          "Calibra con una longitud conocida."
        ]
      },
      "fr": {
        "summary": "Mesurez de petits objets et des angles avec une règle et un rapporteur étalonnés à l’écran.",
        "overview": "Règle étalonnée à l’écran en unités métriques et impériales, avec rapporteur 0–180° et 0–360° pour petits objets et angles.",
        "features": [
          "Graduations métriques et impériales.",
          "Repères mobiles pour la distance entre deux points.",
          "Rapporteurs de 0–180° et de 0–360°.",
          "Étalonnage avec une longueur connue."
        ]
      },
      "pt-BR": {
        "summary": "Meça objetos pequenos e ângulos com régua e transferidor calibrados na tela.",
        "overview": "Régua calibrada na tela com escalas métrica e imperial, além de transferidor de 0–180° e 0–360° para objetos curtos e ângulos.",
        "features": [
          "Escalas métricas e imperiais.",
          "Marcadores móveis para medir entre dois pontos.",
          "Transferidor de 0–180° e 0–360°.",
          "Calibre com um comprimento conhecido."
        ]
      },
      "pl": {
        "summary": "Mierz małe przedmioty i kąty skalibrowaną linijką oraz kątomierzem na ekranie.",
        "overview": "Skalibrowana linijka ekranowa w jednostkach metrycznych i imperialnych oraz kątomierz 0–180° i 0–360° do małych przedmiotów i kątów.",
        "features": [
          "Skale metryczne i imperialne.",
          "Ruchome znaczniki do pomiaru między dwoma punktami.",
          "Kątomierz 0–180° i 0–360°.",
          "Kalibracja według znanej długości."
        ]
      },
      "it": {
        "summary": "Misura piccoli oggetti e angoli con righello e goniometro calibrati sullo schermo.",
        "overview": "Righello calibrato sullo schermo con scale metriche e imperiali, più goniometro 0–180° e 0–360° per oggetti piccoli e angoli.",
        "features": [
          "Scale metriche e imperiali.",
          "Marcatori mobili per misurare tra due punti.",
          "Goniometro da 0–180° e da 0–360°.",
          "Calibra con una lunghezza nota."
        ]
      }
    },
    "playUrl": null,
    "productStage": "planned"
  },
  {
    "id": "sound-meter",
    "name": "Sound Meter",
    "status": "creating",
    "icon": "assets/icons/sound-meter.png",
    "copy": {
      "en": {
        "summary": "Estimate the sound level around you using your phone’s microphone.",
        "overview": "Estimate ambient sound from the microphone with current, minimum, average and maximum readings, a time graph and calibration offset. Includes a sound-pressure/dB SPL calculator; it is not a certified meter.",
        "features": [
          "Current, minimum, average and maximum readings.",
          "A graph shows changes during the measurement.",
          "Adjust calibration for the chosen microphone.",
          "Results are estimates, not certified measurements."
        ]
      },
      "hu": {
        "summary": "Becsüld meg a környezet hangszintjét a telefon mikrofonjával.",
        "overview": "Mikrofonos környezeti hangszintbecslés aktuális, minimum-, átlag- és maximumértékkel, időgrafikonnal és kalibrációs eltéréssel. Hangnyomás/dB SPL kalkulátor is tartozik hozzá; nem hitelesített műszer.",
        "features": [
          "Aktuális, minimum-, átlag- és maximumérték.",
          "Grafikon a hangszint változásáról mérés közben.",
          "A kiválasztott mikrofon kalibrálásának beállítása.",
          "Becsült értékek, nem hitelesített mérések."
        ]
      },
      "de": {
        "summary": "Den Schallpegel in der Umgebung mit dem Mikrofon des Smartphones abschätzen.",
        "overview": "Schätzung des Umgebungsschalls per Mikrofon mit aktuellem, minimalem, mittlerem und maximalem Wert, Zeitdiagramm und Kalibrierungs-Offset. Mit Schalldruck-/dB-SPL-Rechner; kein geeichtes Messgerät.",
        "features": [
          "Aktueller, kleinster, mittlerer und größter Wert.",
          "Grafik der Änderungen während der Messung.",
          "Kalibrierung für das gewählte Mikrofon anpassen.",
          "Schätzwerte, keine zertifizierten Messungen."
        ]
      },
      "es": {
        "summary": "Estima el nivel de sonido a tu alrededor con el micrófono del teléfono.",
        "overview": "Estima el sonido ambiental con el micrófono: lectura actual, mínima, media y máxima, gráfico temporal y ajuste de calibración. Incluye calculadora de presión sonora/dB SPL; no es un medidor certificado.",
        "features": [
          "Valores actual, mínimo, medio y máximo.",
          "Gráfico de cambios durante la medición.",
          "Ajusta la calibración del micrófono elegido.",
          "Son estimaciones, no mediciones certificadas."
        ]
      },
      "fr": {
        "summary": "Estimez le niveau sonore autour de vous avec le microphone du téléphone.",
        "overview": "Estime le bruit ambiant au microphone : valeurs actuelle, minimale, moyenne et maximale, graphique temporel et décalage d’étalonnage. Avec calculateur pression acoustique/dB SPL ; ce n’est pas un appareil certifié.",
        "features": [
          "Valeurs actuelle, minimale, moyenne et maximale.",
          "Graphique des variations pendant la mesure.",
          "Réglage d’étalonnage du microphone choisi.",
          "Des estimations, pas des mesures certifiées."
        ]
      },
      "pt-BR": {
        "summary": "Estime o nível de som ao redor usando o microfone do celular.",
        "overview": "Estima o som ambiente pelo microfone com leituras atual, mínima, média e máxima, gráfico temporal e ajuste de calibração. Inclui calculadora de pressão sonora/dB SPL; não é um medidor certificado.",
        "features": [
          "Valores atual, mínimo, médio e máximo.",
          "Gráfico das mudanças durante a medição.",
          "Ajuste a calibração do microfone escolhido.",
          "São estimativas, não medições certificadas."
        ]
      },
      "pl": {
        "summary": "Oszacuj poziom dźwięku wokół siebie za pomocą mikrofonu telefonu.",
        "overview": "Szacuje dźwięk otoczenia z mikrofonu: wartość bieżącą, minimum, średnią i maksimum, wykres czasu i korektę kalibracji. Z kalkulatorem ciśnienia akustycznego/dB SPL; nie jest miernikiem certyfikowanym.",
        "features": [
          "Wartość bieżąca, minimalna, średnia i maksymalna.",
          "Wykres zmian podczas pomiaru.",
          "Ustawienie kalibracji wybranego mikrofonu.",
          "Wyniki szacunkowe, bez certyfikowanej dokładności."
        ]
      },
      "it": {
        "summary": "Stima il livello sonoro intorno a te con il microfono del telefono.",
        "overview": "Stima il suono ambientale dal microfono con valore attuale, minimo, medio e massimo, grafico temporale e offset di calibrazione. Include un calcolatore pressione sonora/dB SPL; non è uno strumento certificato.",
        "features": [
          "Valori attuale, minimo, medio e massimo.",
          "Grafico dei cambiamenti durante la misura.",
          "Regola la calibrazione del microfono scelto.",
          "Stime, non misurazioni certificate."
        ]
      }
    },
    "playUrl": null,
    "productStage": "planned"
  },
  {
    "id": "compass-altimeter",
    "name": "Compass & Altimeter",
    "status": "creating",
    "icon": "assets/icons/compass-altimeter.png",
    "copy": {
      "en": {
        "summary": "Check direction, coordinates and altitude using the sensors available on your phone.",
        "overview": "A practical aid for checking direction and height outdoors. Magnetic direction comes from the phone’s sensors; true north is shown only when reliable location and magnetic correction data are available. GPS and barometric altitude stay clearly distinguished, with quality information.",
        "features": [
          "Magnetic north and, with reliable data, true north.",
          "Choose from five coordinate formats and copy them.",
          "Separate GPS and barometric altitude readings.",
          "See the data source, quality and available accuracy."
        ]
      },
      "hu": {
        "summary": "Irány, koordináták és magasság megtekintése a telefon elérhető érzékelőivel.",
        "overview": "Gyakorlati segítség az irány és a magasság ellenőrzéséhez a szabadban. A mágneses irányt a telefon érzékelői adják; valódi észak csak megbízható helyadat és mágneses korrekció mellett jelenik meg. A GPS- és barométeres magasság elkülönül, minőségjelzéssel.",
        "features": [
          "Mágneses észak, megbízható adatokkal valódi észak is.",
          "Öt választható és másolható koordinátaformátum.",
          "Külön GPS- és barométeres magasságérték.",
          "Az adatforrás, minőség és elérhető pontosság jelzése."
        ]
      },
      "de": {
        "summary": "Richtung, Koordinaten und Höhe mit den verfügbaren Handysensoren anzeigen.",
        "overview": "Eine praktische Hilfe für Richtung und Höhe im Freien. Die Sensoren liefern die magnetische Richtung; wahrer Norden erscheint nur bei zuverlässigen Standort- und Korrekturdaten. GPS- und barometrische Höhe werden mit Qualitätsangaben getrennt angezeigt.",
        "features": [
          "Magnetischer Norden und bei zuverlässigen Daten wahrer Norden.",
          "Fünf Koordinatenformate auswählen und kopieren.",
          "Getrennte GPS- und barometrische Höhenwerte.",
          "Datenquelle, Qualität und verfügbare Genauigkeit sehen."
        ]
      },
      "es": {
        "summary": "Consulta dirección, coordenadas y altitud con los sensores disponibles en el teléfono.",
        "overview": "Una ayuda práctica para consultar dirección y altitud al aire libre. Los sensores indican la dirección magnética; el norte verdadero solo aparece con datos fiables de ubicación y corrección magnética. La altitud GPS y barométrica se distinguen con información de calidad.",
        "features": [
          "Norte magnético y, con datos fiables, norte verdadero.",
          "Cinco formatos de coordenadas para elegir y copiar.",
          "Altitud GPS y barométrica por separado.",
          "Consulta origen, calidad y precisión disponible de los datos."
        ]
      },
      "fr": {
        "summary": "Consultez la direction, les coordonnées et l’altitude avec les capteurs disponibles du téléphone.",
        "overview": "Une aide pratique pour consulter direction et altitude en extérieur. Les capteurs donnent la direction magnétique ; le nord géographique nécessite une position et une correction magnétique fiables. Les altitudes GPS et barométrique restent distinctes, avec leur qualité.",
        "features": [
          "Nord magnétique et nord géographique avec des données fiables.",
          "Cinq formats de coordonnées à choisir et copier.",
          "Altitudes GPS et barométrique affichées séparément.",
          "Source, qualité et précision disponible des données."
        ]
      },
      "pt-BR": {
        "summary": "Veja direção, coordenadas e altitude com os sensores disponíveis no celular.",
        "overview": "Uma ajuda prática para consultar direção e altitude ao ar livre. Os sensores mostram a direção magnética; o norte verdadeiro aparece apenas com localização e correção magnética confiáveis. As altitudes GPS e barométrica ficam separadas, com informação de qualidade.",
        "features": [
          "Norte magnético e, com dados confiáveis, norte verdadeiro.",
          "Cinco formatos de coordenadas para escolher e copiar.",
          "Altitude GPS e barométrica mostradas separadamente.",
          "Veja origem, qualidade e precisão disponível dos dados."
        ]
      },
      "pl": {
        "summary": "Sprawdź kierunek, współrzędne i wysokość dzięki dostępnym czujnikom telefonu.",
        "overview": "Praktyczna pomoc w sprawdzaniu kierunku i wysokości w terenie. Czujniki wskazują kierunek magnetyczny; północ prawdziwa wymaga wiarygodnej lokalizacji i korekty magnetycznej. Wysokości GPS i barometryczna są rozróżnione i mają informacje o jakości.",
        "features": [
          "Północ magnetyczna i prawdziwa przy wiarygodnych danych.",
          "Pięć formatów współrzędnych do wyboru i kopiowania.",
          "Osobne wysokości GPS i barometryczna.",
          "Źródło, jakość i dostępna dokładność danych."
        ]
      },
      "it": {
        "summary": "Consulta direzione, coordinate e altitudine con i sensori disponibili sul telefono.",
        "overview": "Un aiuto pratico per direzione e altitudine all’aperto. I sensori danno la direzione magnetica; il nord vero compare solo con posizione e correzione magnetica affidabili. Altitudine GPS e barometrica restano distinte, con informazioni sulla qualità.",
        "features": [
          "Nord magnetico e, con dati affidabili, nord vero.",
          "Cinque formati di coordinate da scegliere e copiare.",
          "Altitudine GPS e barometrica separate.",
          "Fonte, qualità e precisione disponibile dei dati."
        ]
      }
    },
    "playUrl": null,
    "productStage": "planned"
  },
  {
    "id": "gps-speedometer",
    "name": "GPS Speedometer",
    "status": "creating",
    "icon": "assets/icons/gps-speedometer.png",
    "copy": {
      "en": {
        "summary": "See your GPS speed, distance and journey time on a large, clear display.",
        "overview": "Large GPS speed display with current, maximum and average speed, distance, elapsed time, signal-quality feedback and an optional mirrored display.",
        "features": [
          "Current, maximum and average speed.",
          "Kilometres per hour, miles per hour or knots.",
          "Distance, elapsed time and moving time.",
          "GPS quality indicator and optional mirrored display."
        ]
      },
      "hu": {
        "summary": "GPS-alapú sebesség, megtett távolság és menetidő nagy, jól olvasható kijelzőn.",
        "overview": "Nagy GPS-sebességkijelzés aktuális, maximum- és átlagsebességgel, távolsággal, menetidővel, jelminőség-visszajelzéssel és opcionális tükrözött kijelzéssel.",
        "features": [
          "Aktuális, maximum- és átlagsebesség.",
          "Kilométer/óra, mérföld/óra vagy csomó.",
          "Távolság, eltelt idő és mozgásban töltött idő.",
          "GPS-minőségjelzés és opcionális tükrözött kijelzés."
        ]
      },
      "de": {
        "summary": "GPS-Geschwindigkeit, Strecke und Fahrtzeit auf einer großen, gut lesbaren Anzeige sehen.",
        "overview": "Große GPS-Anzeige für aktuelle, maximale und mittlere Geschwindigkeit, Strecke, Zeit und Signalqualität, optional mit gespiegelter Anzeige.",
        "features": [
          "Aktuelle, höchste und durchschnittliche Geschwindigkeit.",
          "Kilometer pro Stunde, Meilen pro Stunde oder Knoten.",
          "Strecke, verstrichene Zeit und Bewegungszeit.",
          "GPS-Qualität und optional gespiegelte Anzeige."
        ]
      },
      "es": {
        "summary": "Ve la velocidad GPS, la distancia y el tiempo de viaje en una pantalla grande y clara.",
        "overview": "Pantalla GPS grande con velocidad actual, máxima y media, distancia, tiempo, calidad de señal y pantalla reflejada opcional.",
        "features": [
          "Velocidad actual, máxima y media.",
          "Kilómetros por hora, millas por hora o nudos.",
          "Distancia, tiempo transcurrido y tiempo en movimiento.",
          "Indicador de calidad GPS y pantalla reflejada opcional."
        ]
      },
      "fr": {
        "summary": "Affichez la vitesse GPS, la distance et la durée du trajet en grand, pour une lecture facile.",
        "overview": "Grand affichage GPS de vitesse actuelle, maximale et moyenne, distance, durée et qualité du signal, avec affichage miroir facultatif.",
        "features": [
          "Vitesse actuelle, maximale et moyenne.",
          "Kilomètres par heure, miles par heure ou nœuds.",
          "Distance, temps écoulé et temps en mouvement.",
          "Qualité GPS et affichage miroir facultatif."
        ]
      },
      "pt-BR": {
        "summary": "Veja velocidade GPS, distância e tempo de percurso em uma tela grande e clara.",
        "overview": "Tela GPS grande com velocidade atual, máxima e média, distância, tempo, qualidade do sinal e display espelhado opcional.",
        "features": [
          "Velocidade atual, máxima e média.",
          "Quilômetros por hora, milhas por hora ou nós.",
          "Distância, tempo decorrido e tempo em movimento.",
          "Indicador de qualidade GPS e tela espelhada opcional."
        ]
      },
      "pl": {
        "summary": "Zobacz prędkość GPS, dystans i czas podróży na dużym, czytelnym ekranie.",
        "overview": "Duży ekran GPS z prędkością bieżącą, maksymalną i średnią, dystansem, czasem, jakością sygnału i opcjonalnym lustrzanym ekranem.",
        "features": [
          "Prędkość bieżąca, maksymalna i średnia.",
          "Kilometry na godzinę, mile na godzinę lub węzły.",
          "Dystans, czas całkowity i czas w ruchu.",
          "Wskaźnik jakości GPS i opcjonalne odbicie lustrzane."
        ]
      },
      "it": {
        "summary": "Vedi velocità GPS, distanza e tempo di viaggio su un display grande e leggibile.",
        "overview": "Grande display GPS con velocità attuale, massima e media, distanza, tempo, qualità del segnale e display specchiato opzionale.",
        "features": [
          "Velocità attuale, massima e media.",
          "Chilometri orari, miglia orarie o nodi.",
          "Distanza, tempo trascorso e tempo in movimento.",
          "Indicatore di qualità GPS e display specchiato facoltativo."
        ]
      }
    },
    "playUrl": null,
    "productStage": "planned"
  },
  {
    "id": "device-info-diagnostics",
    "name": "Device Info & Diagnostics",
    "status": "creating",
    "icon": "assets/icons/device-info-diagnostics.png",
    "copy": {
      "en": {
        "summary": "Explore your phone’s hardware and system information, and run simple checks.",
        "overview": "Browse hardware, system, battery, display, camera and sensor information, run selected live checks and share a privacy-filtered TXT or JSON report.",
        "features": [
          "Battery, storage, screen, camera and sensor details.",
          "Touch, display, audio and live sensor checks.",
          "Copy information or share a text or JSON report.",
          "Reports omit sensitive device identifiers."
        ]
      },
      "hu": {
        "summary": "Ismerd meg a telefon hardverét és rendszeradatait, és végezz egyszerű ellenőrzéseket.",
        "overview": "Hardver-, rendszer-, akkumulátor-, kijelző-, kamera- és szenzoradatok, kijelölt élő ellenőrzések és adatvédelmi szűrésű TXT/JSON riport megosztása.",
        "features": [
          "Akkumulátor-, tárhely-, kijelző-, kamera- és szenzoradatok.",
          "Érintés-, kijelző-, hang- és élő szenzorteszt.",
          "Adatok másolása, szöveges vagy JSON-riport megosztása.",
          "Az érzékeny eszközazonosítók kimaradnak a riportból."
        ]
      },
      "de": {
        "summary": "Hardware und Systemdaten des Smartphones erkunden und einfache Prüfungen durchführen.",
        "overview": "Hardware-, System-, Akku-, Display-, Kamera- und Sensordaten ansehen, ausgewählte Live-Tests ausführen und einen datenschutzgefilterten TXT-/JSON-Bericht teilen.",
        "features": [
          "Akku, Speicher, Bildschirm, Kamera und Sensoren.",
          "Touch-, Display-, Audio- und Live-Sensortests.",
          "Informationen kopieren oder Text-/JSON-Bericht teilen.",
          "Berichte lassen sensible Gerätekennungen weg."
        ]
      },
      "es": {
        "summary": "Explora el hardware y la información del sistema del teléfono y realiza comprobaciones sencillas.",
        "overview": "Consulta hardware, sistema, batería, pantalla, cámara y sensores, realiza pruebas en vivo seleccionadas y comparte un informe TXT/JSON filtrado por privacidad.",
        "features": [
          "Datos de batería, almacenamiento, pantalla, cámara y sensores.",
          "Pruebas táctiles, de pantalla, audio y sensores en vivo.",
          "Copia datos o comparte un informe de texto o JSON.",
          "Los informes omiten identificadores sensibles del dispositivo."
        ]
      },
      "fr": {
        "summary": "Découvrez le matériel et les informations système du téléphone et effectuez des vérifications simples.",
        "overview": "Consulte matériel, système, batterie, écran, caméra et capteurs, effectue certains tests en direct et partage un rapport TXT/JSON filtré pour la confidentialité.",
        "features": [
          "Batterie, stockage, écran, caméra et capteurs.",
          "Tests tactiles, d’affichage, audio et de capteurs en direct.",
          "Copie des données ou partage d’un rapport texte ou JSON.",
          "Les rapports excluent les identifiants sensibles de l’appareil."
        ]
      },
      "pt-BR": {
        "summary": "Conheça o hardware e os dados do sistema do celular e faça verificações simples.",
        "overview": "Consulta hardware, sistema, bateria, tela, câmera e sensores, executa testes ao vivo selecionados e compartilha relatório TXT/JSON com filtro de privacidade.",
        "features": [
          "Dados de bateria, armazenamento, tela, câmera e sensores.",
          "Testes de toque, tela, áudio e sensores ao vivo.",
          "Copie informações ou compartilhe um relatório de texto ou JSON.",
          "Os relatórios omitem identificadores sensíveis do aparelho."
        ]
      },
      "pl": {
        "summary": "Poznaj sprzęt i dane systemowe telefonu oraz wykonaj proste sprawdzenia.",
        "overview": "Pokazuje sprzęt, system, baterię, ekran, aparat i czujniki, wykonuje wybrane testy na żywo i udostępnia raport TXT/JSON z filtrem prywatności.",
        "features": [
          "Bateria, pamięć, ekran, kamera i czujniki.",
          "Testy dotyku, ekranu, dźwięku i czujników na żywo.",
          "Kopiowanie danych i udostępnianie raportu tekstowego lub JSON.",
          "Raporty pomijają wrażliwe identyfikatory urządzenia."
        ]
      },
      "it": {
        "summary": "Esplora hardware e informazioni di sistema del telefono ed esegui semplici controlli.",
        "overview": "Mostra hardware, sistema, batteria, schermo, fotocamera e sensori, esegue alcuni test dal vivo e condivide un rapporto TXT/JSON filtrato per la privacy.",
        "features": [
          "Batteria, memoria, schermo, fotocamera e sensori.",
          "Test di tocco, schermo, audio e sensori in tempo reale.",
          "Copia dati o condividi un rapporto di testo o JSON.",
          "I rapporti omettono identificativi sensibili del dispositivo."
        ]
      }
    },
    "playUrl": null,
    "productStage": "planned"
  },
  {
    "id": "image-resizer-compressor",
    "name": "Image Resizer & Compressor",
    "status": "creating",
    "icon": "assets/icons/image-resizer-compressor.png",
    "copy": {
      "en": {
        "summary": "Resize and compress photos on your device, with previews and batch processing.",
        "overview": "Make photos smaller for sharing or adjust their dimensions for printing. Process several images together, preview the changes and choose whether to keep their metadata. All image processing happens on your device.",
        "features": [
          "Choose dimensions, quality or target file size.",
          "Keep proportions or crop to fit.",
          "Preview changes and control image metadata.",
          "Calculate print size from pixels and print resolution."
        ]
      },
      "hu": {
        "summary": "Képek átméretezése és tömörítése a készüléken, előnézettel és több kép együttes feldolgozásával.",
        "overview": "Csökkentsd a képek méretét megosztáshoz, vagy állítsd be a méreteiket nyomtatáshoz. Több képet együtt is feldolgozhatsz, előnézetben ellenőrizheted a változásokat, és eldöntheted, megtartod-e a képek kísérőadatait. A képfeldolgozás a készüléken történik.",
        "features": [
          "Méret, minőség vagy célfájlméret megadása.",
          "Képarány megtartása vagy méretre vágás.",
          "Előnézet és a képadatok megtartásának beállítása.",
          "Nyomtatási méret számítása pixelméretből és felbontásból."
        ]
      },
      "de": {
        "summary": "Bilder auf dem Gerät verkleinern und komprimieren, mit Vorschau und Stapelverarbeitung.",
        "overview": "Bilder zum Teilen verkleinern oder ihre Abmessungen für den Druck anpassen. Mehrere Bilder gemeinsam bearbeiten, Änderungen in der Vorschau prüfen und entscheiden, ob Metadaten erhalten bleiben. Die Bildverarbeitung erfolgt auf deinem Gerät.",
        "features": [
          "Abmessungen, Qualität oder gewünschte Dateigröße festlegen.",
          "Seitenverhältnis bewahren oder passend zuschneiden.",
          "Änderungen ansehen und Bildmetadaten auswählen.",
          "Druckgröße aus Pixeln und Druckauflösung berechnen."
        ]
      },
      "es": {
        "summary": "Redimensiona y comprime imágenes en el dispositivo, con vista previa y procesamiento por lotes.",
        "overview": "Reduce el tamaño de las fotos para compartirlas o ajusta sus dimensiones para imprimirlas. Procesa varias imágenes juntas, previsualiza los cambios y decide si conservar sus metadatos. Todo el procesamiento se realiza en tu dispositivo.",
        "features": [
          "Elige dimensiones, calidad o tamaño de archivo deseado.",
          "Mantén las proporciones o recorta para ajustar.",
          "Previsualiza cambios y controla los metadatos.",
          "Calcula tamaño de impresión con píxeles y resolución."
        ]
      },
      "fr": {
        "summary": "Redimensionnez et compressez vos images sur l’appareil, avec aperçu et traitement par lots.",
        "overview": "Réduisez les photos pour les partager ou adaptez leurs dimensions à l’impression. Traitez plusieurs images ensemble, vérifiez l’aperçu et choisissez de conserver ou retirer leurs métadonnées. Le traitement reste sur votre appareil.",
        "features": [
          "Dimensions, qualité ou taille de fichier souhaitée.",
          "Proportions conservées ou recadrage adapté.",
          "Aperçu des changements et choix des métadonnées.",
          "Taille d’impression calculée avec les pixels et la résolution."
        ]
      },
      "pt-BR": {
        "summary": "Redimensione e comprima imagens no aparelho, com prévia e processamento em lote.",
        "overview": "Diminua fotos para compartilhar ou ajuste as dimensões para impressão. Processe várias imagens juntas, confira a prévia e escolha se quer manter os metadados. Todo o processamento acontece no aparelho.",
        "features": [
          "Escolha dimensões, qualidade ou tamanho de arquivo desejado.",
          "Mantenha proporções ou recorte para ajustar.",
          "Veja a prévia e controle os metadados da imagem.",
          "Calcule tamanho de impressão com pixels e resolução."
        ]
      },
      "pl": {
        "summary": "Zmieniaj rozmiar i kompresuj zdjęcia na urządzeniu, z podglądem i przetwarzaniem wielu plików.",
        "overview": "Zmniejszaj zdjęcia do udostępniania lub dopasuj wymiary do wydruku. Przetwarzaj kilka obrazów razem, sprawdzaj podgląd i wybieraj, czy zachować metadane. Całe przetwarzanie odbywa się na urządzeniu.",
        "features": [
          "Wymiary, jakość lub docelowy rozmiar pliku.",
          "Zachowanie proporcji lub dopasowane kadrowanie.",
          "Podgląd zmian i wybór metadanych obrazu.",
          "Rozmiar wydruku z pikseli i rozdzielczości druku."
        ]
      },
      "it": {
        "summary": "Ridimensiona e comprimi immagini sul dispositivo, con anteprima e più file insieme.",
        "overview": "Riduci le foto per condividerle o adatta le dimensioni alla stampa. Elabora più immagini insieme, controlla l’anteprima e scegli se conservare i metadati. Tutta l’elaborazione avviene sul dispositivo.",
        "features": [
          "Scegli dimensioni, qualità o dimensione del file desiderata.",
          "Mantieni le proporzioni o ritaglia per adattare.",
          "Vedi l’anteprima e controlla i metadati.",
          "Calcola le dimensioni di stampa da pixel e risoluzione."
        ]
      }
    },
    "playUrl": null,
    "productStage": "planned"
  },
  {
    "id": "voice-recorder",
    "name": "Voice Recorder",
    "status": "creating",
    "icon": "assets/icons/voice-recorder.png",
    "copy": {
      "en": {
        "summary": "Record speech, notes and interviews, then organize and share your recordings.",
        "overview": "Local audio recording in M4A/AAC, MP3 or WAV, with quality profiles, waveform and markers, plus pause/resume and background recording.",
        "features": [
          "Pause and continue the same recording.",
          "Name recordings, add tags and search them.",
          "Add markers to find important moments.",
          "Background recording and selectable quality."
        ]
      },
      "hu": {
        "summary": "Rögzíts beszédet, hangjegyzetet és interjút, majd rendszerezd és oszd meg a felvételeket.",
        "overview": "Helyi hangfelvétel M4A/AAC, MP3 vagy WAV formátumban minőségi profilokkal, hullámformával és jelölőkkel, szünet/folytatással és háttérrögzítéssel.",
        "features": [
          "Egy felvétel szüneteltetése és folytatása.",
          "Elnevezés, címkék és keresés.",
          "Jelölők a fontos részek gyors megtalálásához.",
          "Háttérben is működő felvétel, választható minőséggel."
        ]
      },
      "de": {
        "summary": "Sprache, Notizen und Interviews aufnehmen, ordnen und teilen.",
        "overview": "Lokale Aufnahmen in M4A/AAC, MP3 oder WAV mit Qualitätsprofilen, Wellenform, Markern, Pause/Fortsetzen und Hintergrundaufnahme.",
        "features": [
          "Dieselbe Aufnahme pausieren und fortsetzen.",
          "Aufnahmen benennen, markieren und durchsuchen.",
          "Wichtige Stellen mit Zeitmarken wiederfinden.",
          "Hintergrundaufnahme mit wählbarer Qualität."
        ]
      },
      "es": {
        "summary": "Graba voz, notas y entrevistas, y organiza y comparte tus grabaciones.",
        "overview": "Grabación local en M4A/AAC, MP3 o WAV con perfiles de calidad, forma de onda, marcadores, pausa/reanudación y grabación en segundo plano.",
        "features": [
          "Pausa y continúa la misma grabación.",
          "Pon nombres y etiquetas y busca grabaciones.",
          "Añade marcadores para encontrar momentos importantes.",
          "Grabación en segundo plano con calidad seleccionable."
        ]
      },
      "fr": {
        "summary": "Enregistrez voix, notes et entretiens, puis classez et partagez vos enregistrements.",
        "overview": "Enregistrement local en M4A/AAC, MP3 ou WAV avec profils de qualité, forme d’onde, repères, pause/reprise et capture en arrière-plan.",
        "features": [
          "Pause et reprise d’un même enregistrement.",
          "Noms, étiquettes et recherche.",
          "Repères pour retrouver les moments importants.",
          "Enregistrement en arrière-plan et qualité au choix."
        ]
      },
      "pt-BR": {
        "summary": "Grave voz, notas e entrevistas, depois organize e compartilhe as gravações.",
        "overview": "Gravação local em M4A/AAC, MP3 ou WAV com perfis de qualidade, forma de onda, marcadores, pausa/retomada e gravação em segundo plano.",
        "features": [
          "Pause e continue a mesma gravação.",
          "Dê nomes, adicione etiquetas e busque gravações.",
          "Use marcadores para encontrar momentos importantes.",
          "Gravação em segundo plano com qualidade selecionável."
        ]
      },
      "pl": {
        "summary": "Nagrywaj głos, notatki i wywiady, a potem porządkuj i udostępniaj nagrania.",
        "overview": "Lokalne nagrania M4A/AAC, MP3 lub WAV z profilami jakości, przebiegiem fali, znacznikami, pauzą/wznowieniem i nagrywaniem w tle.",
        "features": [
          "Wstrzymywanie i kontynuacja tego samego nagrania.",
          "Nazwy, tagi i wyszukiwanie nagrań.",
          "Znaczniki ułatwiające znalezienie ważnych chwil.",
          "Nagrywanie w tle i wybór jakości."
        ]
      },
      "it": {
        "summary": "Registra voce, appunti e interviste, poi organizza e condividi le registrazioni.",
        "overview": "Registrazione locale in M4A/AAC, MP3 o WAV con profili di qualità, forma d’onda, marcatori, pausa/ripresa e registrazione in background.",
        "features": [
          "Metti in pausa e riprendi la stessa registrazione.",
          "Assegna nomi e tag e cerca le registrazioni.",
          "Usa marcatori per trovare i momenti importanti.",
          "Registrazione in background con qualità selezionabile."
        ]
      }
    },
    "playUrl": null,
    "productStage": "planned"
  },
  {
    "id": "tuner-metronome",
    "name": "Tuner & Metronome",
    "status": "creating",
    "icon": "assets/icons/tuner-metronome.png",
    "copy": {
      "en": {
        "summary": "Tune an instrument and keep time while practising with a tuner and metronome.",
        "overview": "Chromatic tuner with note, frequency and cents plus reference tone; metronome with 20–400 BPM, saved tempos, subdivisions and background playback.",
        "features": [
          "See the note, frequency and tuning difference.",
          "Adjust the reference pitch or play a reference tone.",
          "Set tempo, beats and subdivisions.",
          "Save tempos and run the metronome in the background."
        ]
      },
      "hu": {
        "summary": "Hangold be a hangszered, és tartsd a ritmust gyakorlás közben a hangolóval és metronómmal.",
        "overview": "Kromatikus hangoló hangjegy-, frekvencia- és centértékkel, referenciahanggal; metronóm 20–400 BPM-mel, mentett tempókkal, felosztásokkal és háttérlejátszással.",
        "features": [
          "Hangjegy, frekvencia és hangolási eltérés jelzése.",
          "Állítható referenciahang és referenciahang-lejátszás.",
          "Tempó, ütem és felosztások beállítása.",
          "Menthető tempók és háttérben futó metronóm."
        ]
      },
      "de": {
        "summary": "Instrumente stimmen und beim Üben den Takt halten, mit Stimmgerät und Metronom.",
        "overview": "Chromatisches Stimmgerät mit Ton, Frequenz, Cent und Referenzton; Metronom mit 20–400 BPM, gespeicherten Tempi, Unterteilungen und Hintergrundwiedergabe.",
        "features": [
          "Ton, Frequenz und Stimmabweichung sehen.",
          "Referenzton einstellen oder abspielen.",
          "Tempo, Takt und Unterteilungen wählen.",
          "Tempi speichern und Metronom im Hintergrund nutzen."
        ]
      },
      "es": {
        "summary": "Afina un instrumento y mantén el ritmo al practicar con un afinador y un metrónomo.",
        "overview": "Afinador cromático con nota, frecuencia, centésimas y tono de referencia; metrónomo de 20–400 BPM con tempos guardados, subdivisiones y reproducción en segundo plano.",
        "features": [
          "Consulta nota, frecuencia y desviación de afinación.",
          "Ajusta o reproduce un tono de referencia.",
          "Configura tempo, compás y subdivisiones.",
          "Guarda tempos y usa el metrónomo en segundo plano."
        ]
      },
      "fr": {
        "summary": "Accordez votre instrument et gardez le rythme avec un accordeur et un métronome.",
        "overview": "Accordeur chromatique avec note, fréquence, cents et son de référence ; métronome de 20–400 BPM avec tempos enregistrés, subdivisions et lecture en arrière-plan.",
        "features": [
          "Note, fréquence et écart d’accordage.",
          "Réglage ou lecture d’un son de référence.",
          "Tempo, mesure et subdivisions au choix.",
          "Tempos enregistrés et métronome en arrière-plan."
        ]
      },
      "pt-BR": {
        "summary": "Afine o instrumento e mantenha o ritmo ao praticar com afinador e metrônomo.",
        "overview": "Afinador cromático com nota, frequência, cents e tom de referência; metrônomo de 20–400 BPM com tempos salvos, subdivisões e reprodução em segundo plano.",
        "features": [
          "Veja nota, frequência e diferença de afinação.",
          "Ajuste ou reproduza um tom de referência.",
          "Defina tempo, compasso e subdivisões.",
          "Salve tempos e use o metrônomo em segundo plano."
        ]
      },
      "pl": {
        "summary": "Strój instrument i utrzymuj rytm podczas ćwiczeń ze stroikiem i metronomem.",
        "overview": "Stroik chromatyczny z nutą, częstotliwością, centami i tonem wzorcowym; metronom 20–400 BPM z zapisanymi tempami, podziałami i działaniem w tle.",
        "features": [
          "Nuta, częstotliwość i odchylenie stroju.",
          "Ustawianie lub odtwarzanie dźwięku wzorcowego.",
          "Tempo, metrum i podział rytmu.",
          "Zapisane tempa i metronom działający w tle."
        ]
      },
      "it": {
        "summary": "Accorda lo strumento e mantieni il tempo durante la pratica con accordatore e metronomo.",
        "overview": "Accordatore cromatico con nota, frequenza, cent e tono di riferimento; metronomo 20–400 BPM con tempi salvati, suddivisioni e riproduzione in background.",
        "features": [
          "Nota, frequenza e scostamento dall’accordatura.",
          "Regola o riproduci un tono di riferimento.",
          "Imposta tempo, battute e suddivisioni.",
          "Salva tempi e usa il metronomo in background."
        ]
      }
    },
    "playUrl": null,
    "productStage": "planned"
  },
  {
    "id": "electrical-toolkit",
    "name": "Electrical Toolkit",
    "status": "creating",
    "icon": "assets/icons/electrical-toolkit.png",
    "copy": {
      "en": {
        "summary": "Work out common electrical and electronic values from the measurements you enter.",
        "overview": "An offline helper for electronics projects and practical calculations. Enter voltage, current, resistance and component values to work out power, choose LED resistors, combine components or estimate voltage drop in a wire. You can also read resistor colour bands and printed codes.",
        "features": [
          "Ohm’s law, power and component calculations.",
          "Read resistor colour bands and printed codes.",
          "Calculate resistor networks and LED resistors.",
          "Wire resistance and voltage drop from entered data."
        ]
      },
      "hu": {
        "summary": "Gyakori villamos és elektronikai értékek kiszámítása a megadott adatokból.",
        "overview": "Offline segéd elektronikai munkákhoz és gyakorlati számításokhoz. Megadott feszültségből, áramból, ellenállásból és alkatrészértékekből teljesítményt számolhatsz, LED-előtétet választhatsz, alkatrészeket kombinálhatsz vagy vezeték-feszültségesést becsülhetsz. Az ellenállások színsávjait és feliratait is értelmezheted.",
        "features": [
          "Ohm-törvény, teljesítmény- és alkatrészszámítások.",
          "Ellenállások színsávjainak és feliratainak értelmezése.",
          "Ellenálláshálózatok és LED-előtétek számítása.",
          "Vezetékellenállás és feszültségesés a bevitt adatokból."
        ]
      },
      "de": {
        "summary": "Häufige elektrische und elektronische Werte aus eingegebenen Daten berechnen.",
        "overview": "Eine Offline-Hilfe für Elektronikprojekte und praktische Berechnungen. Aus Spannung, Strom, Widerstand und Bauteilwerten Leistung berechnen, LED-Vorwiderstände auswählen, Bauteile kombinieren oder den Spannungsabfall einer Leitung schätzen. Auch Farbringe und Widerstandsaufdrucke lassen sich lesen.",
        "features": [
          "Ohmsches Gesetz, Leistung und Bauteilberechnungen.",
          "Widerstandsfarbringe und Aufdrucke lesen.",
          "Widerstandsnetze und LED-Vorwiderstände berechnen.",
          "Leitungswiderstand und Spannungsabfall aus Eingaben."
        ]
      },
      "es": {
        "summary": "Calcula valores eléctricos y electrónicos habituales con los datos que introduces.",
        "overview": "Una ayuda offline para proyectos electrónicos y cálculos prácticos. Introduce tensión, corriente, resistencia y valores de componentes para calcular potencia, elegir resistencias LED, combinar componentes o estimar la caída de tensión de un cable. También interpreta colores y códigos de resistencias.",
        "features": [
          "Ley de Ohm, potencia y cálculos de componentes.",
          "Interpreta bandas de colores y códigos de resistencias.",
          "Calcula redes de resistencias y resistencias para LED.",
          "Resistencia del cable y caída de tensión con tus datos."
        ]
      },
      "fr": {
        "summary": "Calculez des valeurs électriques et électroniques courantes à partir des données saisies.",
        "overview": "Une aide hors ligne pour les projets électroniques et les calculs pratiques. Saisissez tension, courant, résistance et valeurs de composants pour calculer puissance, résistances LED, associations de composants ou chute de tension d’un fil. Elle aide aussi à lire les couleurs et codes de résistances.",
        "features": [
          "Loi d’Ohm, puissance et calculs de composants.",
          "Lecture des bandes de couleur et codes de résistances.",
          "Réseaux de résistances et résistances pour LED.",
          "Résistance des fils et chute de tension avec vos données."
        ]
      },
      "pt-BR": {
        "summary": "Calcule valores elétricos e eletrônicos comuns com os dados que você informa.",
        "overview": "Uma ajuda offline para projetos eletrônicos e cálculos práticos. Informe tensão, corrente, resistência e valores de componentes para calcular potência, escolher resistores LED, combinar componentes ou estimar a queda de tensão de um fio. Também ajuda a ler cores e códigos de resistores.",
        "features": [
          "Lei de Ohm, potência e cálculos de componentes.",
          "Leia faixas de cores e códigos de resistores.",
          "Calcule redes de resistores e resistores para LED.",
          "Resistência do fio e queda de tensão com seus dados."
        ]
      },
      "pl": {
        "summary": "Obliczaj typowe wartości elektryczne i elektroniczne z wprowadzonych danych.",
        "overview": "Pomoc offline w projektach elektronicznych i obliczeniach praktycznych. Wprowadź napięcie, prąd, rezystancję i wartości elementów, by obliczyć moc, wybrać rezystor LED, łączyć elementy lub oszacować spadek napięcia przewodu. Odczytuj też paski i kody rezystorów.",
        "features": [
          "Prawo Ohma, moc i obliczenia elementów.",
          "Odczyt pasków barwnych i kodów rezystorów.",
          "Sieci rezystorów i rezystory do LED.",
          "Rezystancja przewodu i spadek napięcia z podanych danych."
        ]
      },
      "it": {
        "summary": "Calcola valori elettrici ed elettronici comuni a partire dai dati inseriti.",
        "overview": "Un aiuto offline per progetti elettronici e calcoli pratici. Inserisci tensione, corrente, resistenza e valori dei componenti per calcolare potenza, scegliere resistori LED, combinare componenti o stimare la caduta di tensione di un filo. Leggi anche bande e codici dei resistori.",
        "features": [
          "Legge di Ohm, potenza e calcoli dei componenti.",
          "Leggi bande di colore e codici dei resistori.",
          "Calcola reti di resistori e resistori per LED.",
          "Resistenza dei fili e caduta di tensione dai tuoi dati."
        ]
      }
    },
    "playUrl": null,
    "productStage": "planned"
  },
  {
    "id": "ham-tools",
    "name": "Ham Tools / Radio RF Toolkit",
    "status": "creating",
    "icon": "assets/icons/ham-tools.png",
    "copy": {
      "en": {
        "summary": "Radio tools for wavelength, power, signal calculations, locators and Morse practice.",
        "overview": "A practical offline toolkit for radio enthusiasts. Work with wavelength, power, antenna matching and signal paths using your own parameters. Convert coordinates to Maidenhead locators, calculate distance and bearing between stations, and practise Morse.",
        "features": [
          "Frequency, wavelength and cable velocity factor.",
          "Power, antenna mismatch and entered cable losses.",
          "Maidenhead locators, distance and bearing.",
          "Morse conversion, playback and practice."
        ]
      },
      "hu": {
        "summary": "Rádiós segédeszközök hullámhosszhoz, teljesítményhez, jelszámításokhoz, helymeghatározáshoz és Morse-gyakorláshoz.",
        "overview": "Gyakorlati offline eszköztár rádióamatőröknek. Saját adataidból számolhatsz hullámhosszt, teljesítményt, antennaillesztést és jelterjedési összefüggéseket. A koordinátákat Maidenhead lokátorrá alakíthatod, állomások távolságát és irányát számolhatod, valamint Morse-ot gyakorolhatsz.",
        "features": [
          "Frekvencia, hullámhossz és kábelrövidülési tényező.",
          "Teljesítmény, antennaillesztés és megadott kábelveszteség.",
          "Maidenhead lokátorok, távolság és irányszög.",
          "Morse-átalakítás, lejátszás és gyakorlás."
        ]
      },
      "de": {
        "summary": "Funkwerkzeuge für Wellenlänge, Leistung, Signalberechnungen, Locator und Morseübungen.",
        "overview": "Ein praktisches Offline-Werkzeug für Funkbegeisterte. Wellenlänge, Leistung, Antennenanpassung und Funkstrecken werden aus eigenen Parametern berechnet. Koordinaten in Maidenhead-Locator umwandeln, Entfernung und Peilung zwischen Stationen berechnen und Morse üben.",
        "features": [
          "Frequenz, Wellenlänge und Kabel-Verkürzungsfaktor.",
          "Leistung, Antennenanpassung und eingegebene Kabelverluste.",
          "Maidenhead-Locator, Entfernung und Peilung.",
          "Morse umwandeln, abspielen und üben."
        ]
      },
      "es": {
        "summary": "Herramientas de radio para longitud de onda, potencia, señales, localizadores y práctica Morse.",
        "overview": "Un conjunto de herramientas offline para aficionados a la radio. Calcula longitud de onda, potencia, adaptación de antena y enlaces con tus parámetros. Convierte coordenadas a localizadores Maidenhead, calcula distancia y rumbo entre estaciones y practica Morse.",
        "features": [
          "Frecuencia, longitud de onda y factor de velocidad del cable.",
          "Potencia, adaptación de antena y pérdidas de cable indicadas.",
          "Localizadores Maidenhead, distancia y rumbo.",
          "Conversión, reproducción y práctica Morse."
        ]
      },
      "fr": {
        "summary": "Des outils radio pour longueur d’onde, puissance, signaux, localisateurs et entraînement Morse.",
        "overview": "Une boîte à outils hors ligne pour les passionnés de radio. Calculez longueur d’onde, puissance, adaptation d’antenne et liaisons à partir de vos paramètres. Convertissez les coordonnées en localisateurs Maidenhead, calculez distance et azimut entre stations et pratiquez le Morse.",
        "features": [
          "Fréquence, longueur d’onde et facteur de vélocité du câble.",
          "Puissance, adaptation d’antenne et pertes de câble saisies.",
          "Localisateurs Maidenhead, distance et azimut.",
          "Conversion, lecture et entraînement Morse."
        ]
      },
      "pt-BR": {
        "summary": "Ferramentas de rádio para comprimento de onda, potência, sinais, localizadores e prática Morse.",
        "overview": "Ferramentas offline para entusiastas de rádio. Calcule comprimento de onda, potência, casamento de antena e enlaces com seus parâmetros. Converta coordenadas em localizadores Maidenhead, calcule distância e direção entre estações e pratique Morse.",
        "features": [
          "Frequência, comprimento de onda e fator de velocidade do cabo.",
          "Potência, casamento de antena e perdas de cabo informadas.",
          "Localizadores Maidenhead, distância e direção.",
          "Conversão, reprodução e prática Morse."
        ]
      },
      "pl": {
        "summary": "Narzędzia radiowe do długości fali, mocy, sygnałów, lokatorów i nauki Morse’a.",
        "overview": "Praktyczny zestaw offline dla miłośników radia. Obliczaj długość fali, moc, dopasowanie anteny i łącza z własnych parametrów. Zamieniaj współrzędne na lokatory Maidenhead, obliczaj odległość i azymut między stacjami oraz ćwicz Morse’a.",
        "features": [
          "Częstotliwość, długość fali i współczynnik skrócenia kabla.",
          "Moc, dopasowanie anteny i podane straty kabla.",
          "Lokatory Maidenhead, odległość i azymut.",
          "Konwersja, odtwarzanie i ćwiczenie Morse’a."
        ]
      },
      "it": {
        "summary": "Strumenti radio per lunghezza d’onda, potenza, segnali, locatori e pratica Morse.",
        "overview": "Strumenti offline per appassionati di radio. Calcola lunghezza d’onda, potenza, adattamento d’antenna e collegamenti con i tuoi parametri. Converti coordinate in locatori Maidenhead, calcola distanza e direzione tra stazioni e pratica il Morse.",
        "features": [
          "Frequenza, lunghezza d’onda e fattore di velocità del cavo.",
          "Potenza, adattamento d’antenna e perdite del cavo inserite.",
          "Locatori Maidenhead, distanza e direzione.",
          "Conversione, riproduzione e pratica Morse."
        ]
      }
    },
    "playUrl": null,
    "productStage": "planned"
  },
  {
    "id": "mini-games",
    "name": "Mini Games",
    "status": "soon",
    "icon": "assets/icons/mini-games.png",
    "copy": {
      "en": {
        "summary": "Play eleven classic puzzles and small games offline in one app.",
        "overview": "Eleven offline games in one app, from linking number tiles in 2248 to taking turns at Nine Men’s Morris on a shared device.",
        "features": [
          "2248, Sudoku, Minesweeper, Snake, Reversi.",
          "15 Puzzle, Gomoku, Nine Men’s Morris, Solitaire · Klondike.",
          "Tic-tac-toe, Block Puzzle.",
          "Resume saved games, view local results and control sound and vibration separately."
        ]
      },
      "hu": {
        "summary": "Tizenegy klasszikus fejtörő és rövid játék egyetlen offline alkalmazásban.",
        "overview": "Tizenegy offline játék egy appban, a 2248 számozott lapkáinak összekötésétől az egy készüléken játszható Malomig.",
        "features": [
          "2248, Sudoku, Aknakereső, Kígyó, Reversi.",
          "15-ös kirakó, Gomoku, Malom, Pasziánsz · Klondike.",
          "Amőba 3×3, Block Puzzle.",
          "Folytasd a mentett játszmát, nézd meg a helyi eredményeket, és állítsd külön a hangot és a rezgést."
        ]
      },
      "de": {
        "summary": "Elf klassische Denkspiele und kleine Spiele offline in einer App.",
        "overview": "Elf Offline-Spiele in einer App, vom Verbinden der Zahlen in 2248 bis zur Mühle zu zweit am selben Gerät.",
        "features": [
          "2248, Sudoku, Minesweeper, Schlange, Reversi.",
          "15-Puzzle, Gomoku, Mühle, Solitär · Klondike.",
          "Tic-Tac-Toe, Block Puzzle.",
          "Setze Spielstände fort, sieh lokale Ergebnisse und schalte Ton und Vibration getrennt."
        ]
      },
      "es": {
        "summary": "Once rompecabezas y juegos clásicos para jugar sin conexión en una sola app.",
        "overview": "Once juegos sin conexión en una app, desde unir fichas en 2248 hasta jugar al Molino por turnos en un mismo dispositivo.",
        "features": [
          "2248, Sudoku, Buscaminas, Serpiente, Reversi.",
          "Rompecabezas del 15, Gomoku, Molino, Solitario · Klondike.",
          "Tres en raya, Block Puzzle.",
          "Continúa partidas guardadas, consulta resultados locales y ajusta el sonido y la vibración por separado."
        ]
      },
      "fr": {
        "summary": "Onze casse-têtes et petits jeux classiques hors ligne dans une seule application.",
        "overview": "Onze jeux hors ligne dans une seule application, des chaînes de tuiles de 2248 au jeu du moulin à deux sur le même appareil.",
        "features": [
          "2248, Sudoku, Démineur, Serpent, Reversi.",
          "Taquin, Gomoku, Jeu du moulin, Solitaire · Klondike.",
          "Morpion, Block Puzzle.",
          "Reprenez vos parties, consultez vos résultats sur l’appareil et réglez séparément le son et les vibrations."
        ]
      },
      "pt-BR": {
        "summary": "Onze quebra-cabeças e jogos clássicos offline em um só aplicativo.",
        "overview": "Onze jogos offline em um app, de ligar peças numeradas no 2248 a jogar Trilha em dupla no mesmo dispositivo.",
        "features": [
          "2248, Sudoku, Campo minado, Cobrinha, Reversi.",
          "Jogo dos quinze, Gomoku, Trilha, Paciência · Klondike.",
          "Jogo da velha, Block Puzzle.",
          "Retome partidas, veja os resultados no dispositivo e ajuste som e vibração separadamente."
        ]
      },
      "pl": {
        "summary": "Jedenaście klasycznych łamigłówek i małych gier offline w jednej aplikacji.",
        "overview": "Jedenaście gier offline w jednej aplikacji, od łączenia płytek w 2248 po grę w Młynek na jednym urządzeniu.",
        "features": [
          "2248, Sudoku, Saper, Wąż, Reversi.",
          "Piętnastka, Gomoku, Młynek, Pasjans · Klondike.",
          "Kółko i krzyżyk, Block Puzzle.",
          "Wznawiaj zapisane rozgrywki, sprawdzaj lokalne wyniki i ustawiaj osobno dźwięk i wibracje."
        ]
      },
      "it": {
        "summary": "Undici rompicapi e giochi classici offline in una sola app.",
        "overview": "Undici giochi offline in una sola app, dalle catene di tessere in 2248 al Mulino a turni sullo stesso dispositivo.",
        "features": [
          "2248, Sudoku, Campo minato, Serpente, Reversi.",
          "Gioco del quindici, Gomoku, Mulino, Solitario · Klondike.",
          "Tris, Block Puzzle.",
          "Riprendi partite salvate, consulta i risultati sul dispositivo e regola separatamente audio e vibrazione."
        ]
      }
    },
    "playUrl": null,
    "productStage": "development"
  },
  {
    "id": "readystock",
    "name": "Inventory / ReadyStock",
    "status": "creating",
    "icon": "assets/icons/readystock.png",
    "copy": {
      "en": {
        "summary": "Keep track of supplies at home, in a workshop or in a small business, offline.",
        "overview": "Keep track of food, household supplies and workshop parts, including their quantities, storage places and expiry dates. Use low-stock views and restock lists, and estimate reserve duration from your own consumption rates. Barcode and text recognition on the device help with entry; you confirm suggested details.",
        "features": [
          "Quantities, storage locations and expiry dates.",
          "Low-stock alerts and automatic restock lists.",
          "Barcode and on-device text recognition help with entry.",
          "Estimate how long reserves will last from your rates."
        ]
      },
      "hu": {
        "summary": "Tartsd számon a háztartás, műhely vagy kisvállalkozás készleteit internet nélkül.",
        "overview": "Kövesd az élelmiszerek, háztartási készletek és műhelyalkatrészek mennyiségét, tárolási helyét és lejáratát. Áttekintheted a fogyó készleteket és az utánpótlási listát, saját fogyási adatokból pedig tartalékidőt becsülhetsz. A helyi vonalkód- és szövegfelismerés segít a bevitelben; a javasolt adatokat te erősíted meg.",
        "features": [
          "Mennyiségek, tárolási helyek és lejáratok.",
          "Alacsonykészlet-jelzés és automatikus utánpótlási lista.",
          "Helyi vonalkód- és szövegfelismerés a bevitelhez.",
          "Tartalékidő becslése a megadott fogyási adatokból."
        ]
      },
      "de": {
        "summary": "Vorräte zu Hause, in der Werkstatt oder im Kleinbetrieb offline verwalten.",
        "overview": "Lebensmittel, Haushaltsvorräte und Werkstattteile mit Mengen, Lagerorten und Ablaufdaten verwalten. Wenig Bestand und Nachkauflisten überblicken sowie die Vorratsdauer aus eigenen Verbrauchswerten schätzen. Lokale Barcode- und Texterkennung helfen bei der Eingabe; Vorschläge bestätigst du selbst.",
        "features": [
          "Mengen, Lagerorte und Ablaufdaten.",
          "Warnungen bei wenig Bestand und automatische Nachkauflisten.",
          "Lokale Barcode- und Texterkennung als Eingabehilfe.",
          "Vorratsdauer anhand eigener Verbrauchswerte schätzen."
        ]
      },
      "es": {
        "summary": "Controla existencias en casa, el taller o un pequeño negocio sin conexión.",
        "overview": "Controla alimentos, suministros domésticos y piezas de taller con cantidades, ubicación y caducidades. Consulta existencias bajas y listas de reposición, y estima cuánto durarán con tu consumo. La lectura local de códigos y texto ayuda a introducir datos; tú confirmas las propuestas.",
        "features": [
          "Cantidades, lugares de almacenamiento y caducidades.",
          "Avisos de pocas existencias y listas automáticas de reposición.",
          "Códigos de barras y lectura de texto local para la entrada.",
          "Estima cuánto durarán las reservas según tu consumo."
        ]
      },
      "fr": {
        "summary": "Gérez hors ligne les stocks de la maison, de l’atelier ou d’une petite entreprise.",
        "overview": "Suivez aliments, réserves domestiques et pièces d’atelier avec quantités, emplacements et dates de péremption. Consultez les stocks faibles et listes de réapprovisionnement, puis estimez la durée avec votre consommation. La lecture locale de codes-barres et de texte facilite la saisie ; vous confirmez les suggestions.",
        "features": [
          "Quantités, emplacements et dates de péremption.",
          "Alertes de stock faible et listes de réapprovisionnement automatiques.",
          "Codes-barres et lecture locale de texte pour faciliter la saisie.",
          "Durée des réserves estimée avec votre consommation."
        ]
      },
      "pt-BR": {
        "summary": "Controle estoques em casa, na oficina ou em um pequeno negócio, sem internet.",
        "overview": "Controle alimentos, suprimentos domésticos e peças de oficina com quantidades, locais e validades. Veja estoques baixos e listas de reposição e estime a duração com seu consumo. A leitura local de códigos e texto ajuda no cadastro; você confirma os dados sugeridos.",
        "features": [
          "Quantidades, locais de armazenamento e validades.",
          "Alertas de estoque baixo e listas automáticas de reposição.",
          "Códigos de barras e leitura local de texto ajudam no cadastro.",
          "Estime a duração das reservas com seu consumo informado."
        ]
      },
      "pl": {
        "summary": "Zarządzaj zapasami domu, warsztatu lub małej firmy bez internetu.",
        "overview": "Śledź żywność, zapasy domowe i części warsztatowe wraz z ilościami, miejscem i terminami ważności. Sprawdzaj niskie stany i listy uzupełnień oraz szacuj czas zapasów z własnego zużycia. Lokalne odczytywanie kodów i tekstu pomaga we wprowadzaniu; samodzielnie potwierdzasz propozycje.",
        "features": [
          "Ilości, miejsca przechowywania i terminy ważności.",
          "Alerty niskiego stanu i automatyczne listy uzupełnień.",
          "Lokalne odczytywanie kodów i tekstu pomaga we wprowadzaniu.",
          "Szacowanie czasu zapasów według podanego zużycia."
        ]
      },
      "it": {
        "summary": "Gestisci le scorte di casa, officina o piccola attività senza internet.",
        "overview": "Tieni traccia di alimenti, scorte domestiche e parti di officina con quantità, luoghi e scadenze. Consulta scorte basse e liste di riordino e stima la durata con i tuoi consumi. La lettura locale di codici e testo aiuta l’inserimento; confermi tu i dati suggeriti.",
        "features": [
          "Quantità, luoghi di conservazione e scadenze.",
          "Avvisi di scorte basse e liste di riordino automatiche.",
          "Codici a barre e lettura locale del testo aiutano l’inserimento.",
          "Stima la durata delle riserve con i tuoi consumi."
        ]
      }
    },
    "playUrl": null,
    "productStage": "planned"
  },
  {
    "id": "workout-training",
    "name": "Workout / Training",
    "status": "creating",
    "icon": "assets/icons/workout-training.png",
    "copy": {
      "en": {
        "summary": "Follow expert-designed exercise programs and keep a record of your training.",
        "overview": "Training guidance for beginners, people returning to exercise and gym users, supported by a training diary and personal records. Programs and exercise demonstrations will need specialist review; the starting selection is still being prepared.",
        "features": [
          "Exercise demonstrations and equipment guidance.",
          "Record sets, repetitions, weight and duration.",
          "Rest timer, training history and personal records.",
          "Use downloaded training modules offline."
        ]
      },
      "hu": {
        "summary": "Kövesd a szakértők által összeállított edzésprogramokat, és naplózd az edzéseidet.",
        "overview": "Edzésútmutatás kezdőknek, újrakezdőknek és konditermi felhasználóknak, edzésnaplóval és személyes rekordokkal. A programok és gyakorlatbemutatók szakértői felülvizsgálatot igényelnek; az induló választék még összeállítás alatt áll.",
        "features": [
          "Gyakorlatbemutatók és géphasználati útmutatók.",
          "Sorozatok, ismétlések, súlyok és időtartam rögzítése.",
          "Pihenőidő, edzéstörténet és személyes rekordok.",
          "A letöltött edzésmodulok offline is használhatók."
        ]
      },
      "de": {
        "summary": "Von Fachleuten erstellten Trainingsprogrammen folgen und das Training dokumentieren.",
        "overview": "Trainingsanleitungen für Anfänger, Wiedereinsteiger und Studiobesucher mit Trainingstagebuch und persönlichen Bestleistungen. Programme und Übungsvorführungen müssen fachlich geprüft werden; die erste Auswahl wird noch zusammengestellt.",
        "features": [
          "Übungsvorführungen und Anleitungen für Trainingsgeräte.",
          "Sätze, Wiederholungen, Gewicht und Dauer erfassen.",
          "Pausentimer, Trainingsverlauf und persönliche Bestleistungen.",
          "Heruntergeladene Trainingsmodule offline nutzen."
        ]
      },
      "es": {
        "summary": "Sigue programas de ejercicio diseñados por expertos y registra tus entrenamientos.",
        "overview": "Guía de entrenamiento para principiantes, quienes retoman el ejercicio y usuarios de gimnasio, con diario y marcas personales. Los programas y demostraciones requieren revisión profesional; la selección inicial sigue en elaboración.",
        "features": [
          "Demostraciones de ejercicios y guías de máquinas.",
          "Registra series, repeticiones, peso y duración.",
          "Temporizador de descanso, historial y marcas personales.",
          "Usa sin conexión los módulos descargados."
        ]
      },
      "fr": {
        "summary": "Suivez des programmes d’exercice conçus par des experts et notez vos entraînements.",
        "overview": "Des guides pour débuter, reprendre l’exercice ou s’entraîner en salle, avec journal et records personnels. Programmes et démonstrations nécessitent une validation spécialisée ; la sélection initiale est encore en préparation.",
        "features": [
          "Démonstrations d’exercices et guides d’utilisation des machines.",
          "Séries, répétitions, poids et durée enregistrés.",
          "Minuteur de repos, historique et records personnels.",
          "Modules téléchargés utilisables hors ligne."
        ]
      },
      "pt-BR": {
        "summary": "Siga programas de exercícios criados por especialistas e registre seus treinos.",
        "overview": "Orientação para iniciantes, quem retoma os exercícios e usuários de academia, com diário e recordes pessoais. Programas e demonstrações precisam de revisão especializada; a seleção inicial ainda está em elaboração.",
        "features": [
          "Demonstrações de exercícios e guias de aparelhos.",
          "Registre séries, repetições, peso e duração.",
          "Tempo de descanso, histórico e recordes pessoais.",
          "Use offline os módulos de treino baixados."
        ]
      },
      "pl": {
        "summary": "Realizuj programy ćwiczeń opracowane przez ekspertów i zapisuj treningi.",
        "overview": "Wskazówki dla początkujących, wracających do ćwiczeń i użytkowników siłowni, z dziennikiem i rekordami. Programy i pokazy ćwiczeń wymagają oceny specjalistów; początkowy zestaw nadal powstaje.",
        "features": [
          "Pokazy ćwiczeń i instrukcje obsługi sprzętu.",
          "Zapis serii, powtórzeń, ciężaru i czasu.",
          "Minutnik odpoczynku, historia i rekordy osobiste.",
          "Pobrane moduły treningowe działają offline."
        ]
      },
      "it": {
        "summary": "Segui programmi di esercizio creati da esperti e registra gli allenamenti.",
        "overview": "Guide per principianti, chi riprende l’attività e utenti della palestra, con diario e record personali. Programmi e dimostrazioni richiedono una revisione specialistica; la selezione iniziale è ancora in preparazione.",
        "features": [
          "Dimostrazioni degli esercizi e guide alle attrezzature.",
          "Registra serie, ripetizioni, peso e durata.",
          "Timer di riposo, cronologia e record personali.",
          "Usa offline i moduli di allenamento scaricati."
        ]
      }
    },
    "playUrl": null,
    "productStage": "planned"
  },
  {
    "id": "meal-planner",
    "name": "Meal Planner — „Mit főzzek?”",
    "status": "creating",
    "icon": "assets/icons/meal-planner.png",
    "copy": {
      "en": {
        "summary": "Find ideas for what to cook, use ingredients and leftovers, and plan your week.",
        "overview": "Reduce the daily effort of deciding what to cook. Get up to three recipe suggestions based on your choices or ingredients at home, or use a separate option for prepared leftovers. Plan one recipe per day for seven days, keep the days you like and change others. The recipe selection and ingredient recognition are still being checked.",
        "features": [
          "Up to three suitable recipe suggestions.",
          "Separate options for ingredients and prepared leftovers.",
          "Seven-day plan with one chosen recipe per day.",
          "Own recipes, preferences and a combined shopping list."
        ]
      },
      "hu": {
        "summary": "Ötletek a napi főzéshez, az otthoni alapanyagok és maradékok felhasználásához, valamint a heti tervezéshez.",
        "overview": "Kevesebb töprengés azon, hogy mit főzz. Választásaid vagy az otthoni alapanyagok alapján legfeljebb három receptjavaslatot kaphatsz, az elkészített maradékokat pedig külön lehetőséggel használhatod fel. Hét napra napi egy receptet tervezhetsz, a bevált napokat rögzítheted, a többit cserélheted. A receptválaszték és az alapanyag-felismerés ellenőrzése még folyamatban van.",
        "features": [
          "Legfeljebb három megfelelő receptjavaslat.",
          "Külön lehetőség alapanyagokhoz és elkészített maradékokhoz.",
          "Hétnapos terv, naponta egy választott recepttel.",
          "Saját receptek, preferenciák és összevont bevásárlólista."
        ]
      },
      "de": {
        "summary": "Kochideen finden, Zutaten und Reste verwenden und die Woche planen.",
        "overview": "Weniger Grübeln darüber, was gekocht werden soll. Bis zu drei Rezeptvorschläge richten sich nach deinen Wünschen oder vorhandenen Zutaten; für zubereitete Reste gibt es eine eigene Option. Plane sieben Tage mit einem Rezept täglich, behalte passende Tage und ändere andere. Rezeptauswahl und Zutatenerkennung werden noch geprüft.",
        "features": [
          "Bis zu drei passende Rezeptvorschläge.",
          "Eigene Optionen für Zutaten und zubereitete Reste.",
          "Sieben Tage mit einem gewählten Rezept pro Tag.",
          "Eigene Rezepte, Vorlieben und gemeinsame Einkaufsliste."
        ]
      },
      "es": {
        "summary": "Encuentra ideas para cocinar, aprovecha ingredientes y sobras y planifica la semana.",
        "overview": "Dedica menos esfuerzo a decidir qué cocinar. Recibe hasta tres recetas según tus preferencias o ingredientes, con una opción separada para sobras ya preparadas. Planifica siete días con una receta diaria, fija los días que te gustan y cambia los demás. El recetario y el reconocimiento de ingredientes aún se están comprobando.",
        "features": [
          "Hasta tres sugerencias de recetas adecuadas.",
          "Opciones separadas para ingredientes y sobras preparadas.",
          "Plan de siete días con una receta elegida por día.",
          "Recetas propias, preferencias y lista de compra conjunta."
        ]
      },
      "fr": {
        "summary": "Trouvez des idées de cuisine, utilisez vos ingrédients et restes et planifiez la semaine.",
        "overview": "Simplifiez le choix de ce que vous allez cuisiner. Jusqu’à trois recettes sont proposées selon vos choix ou ingrédients, avec une option distincte pour les restes déjà préparés. Planifiez une recette par jour sur sept jours, gardez certains jours et changez les autres. Le choix de recettes et la reconnaissance des ingrédients sont encore en vérification.",
        "features": [
          "Jusqu’à trois suggestions de recettes adaptées.",
          "Options distinctes pour ingrédients et restes déjà préparés.",
          "Sept jours avec une recette choisie par jour.",
          "Recettes personnelles, préférences et liste de courses groupée."
        ]
      },
      "pt-BR": {
        "summary": "Encontre ideias para cozinhar, aproveite ingredientes e sobras e planeje a semana.",
        "overview": "Simplifique a decisão do que cozinhar. Receba até três receitas conforme suas escolhas ou ingredientes, com uma opção separada para sobras já preparadas. Planeje sete dias com uma receita por dia, fixe os dias que gostou e troque os outros. As receitas e o reconhecimento de ingredientes ainda estão sendo verificados.",
        "features": [
          "Até três sugestões de receitas adequadas.",
          "Opções separadas para ingredientes e sobras preparadas.",
          "Plano de sete dias com uma receita escolhida por dia.",
          "Receitas próprias, preferências e lista de compras conjunta."
        ]
      },
      "pl": {
        "summary": "Znajdź pomysły na gotowanie, wykorzystuj składniki i resztki oraz planuj tydzień.",
        "overview": "Mniej zastanawiania się, co ugotować. Do trzech przepisów dopasowanych do wyborów lub składników w domu, z osobną opcją dla już przygotowanych resztek. Planuj siedem dni z jednym przepisem dziennie, zachowuj wybrane dni i zmieniaj pozostałe. Zestaw przepisów i rozpoznawanie składników są nadal sprawdzane.",
        "features": [
          "Do trzech pasujących propozycji przepisów.",
          "Osobne opcje dla składników i gotowych resztek.",
          "Siedem dni z jednym wybranym przepisem dziennie.",
          "Własne przepisy, preferencje i wspólna lista zakupów."
        ]
      },
      "it": {
        "summary": "Trova idee per cucinare, usa ingredienti e avanzi e pianifica la settimana.",
        "overview": "Semplifica la decisione di cosa cucinare. Fino a tre ricette in base alle scelte o agli ingredienti, con un’opzione separata per avanzi già preparati. Pianifica sette giorni con una ricetta al giorno, fissa i giorni che ti piacciono e cambia gli altri. Ricette e riconoscimento degli ingredienti sono ancora in verifica.",
        "features": [
          "Fino a tre suggerimenti di ricette adatte.",
          "Opzioni separate per ingredienti e avanzi già preparati.",
          "Sette giorni con una ricetta scelta al giorno.",
          "Ricette personali, preferenze e lista della spesa comune."
        ]
      }
    },
    "playUrl": null,
    "productStage": "planned"
  },
  {
    "id": "work-manager",
    "name": "Work Manager",
    "status": "creating",
    "icon": "assets/icons/work-manager.png",
    "copy": {
      "en": {
        "summary": "Organize clients, jobs, deadlines and costs, with a clear view of the next task.",
        "overview": "Keep client jobs and their next steps together on your device. Track tasks, deadlines, materials, recorded costs and working time, then prepare a PDF work sheet. Voice entry helps capture a new job while you work and asks you to confirm the details.",
        "features": [
          "Job status, tasks and reminders.",
          "Materials, recorded costs and working time.",
          "Capture a new job by voice, then confirm it.",
          "Create readable PDF work sheets."
        ]
      },
      "hu": {
        "summary": "Ügyfelek, munkák, határidők és költségek rendezése, hogy lásd a következő teendőt.",
        "overview": "Az ügyfélmunkák és a következő teendők együtt, a készülékeden maradnak. Követheted a feladatokat, határidőket, anyagokat, rögzített költségeket és munkaidőt, majd PDF-munkalapot készíthetsz. A hangos bevitel munka közben segít az új megbízás felvételében, az adatokat pedig megerősítheted.",
        "features": [
          "Munkastátuszok, feladatok és emlékeztetők.",
          "Anyagok, rögzített költségek és munkaidő.",
          "Új munka hangos felvétele, majd megerősítése.",
          "Jól olvasható PDF-munkalapok készítése."
        ]
      },
      "de": {
        "summary": "Kunden, Aufträge, Termine und Kosten ordnen und die nächste Aufgabe im Blick behalten.",
        "overview": "Kundenaufträge und nächste Schritte bleiben zusammen auf deinem Gerät. Aufgaben, Fristen, Materialien, erfasste Kosten und Arbeitszeit verfolgen und daraus ein PDF-Arbeitsblatt erstellen. Spracheingabe hilft, neue Aufträge während der Arbeit zu erfassen; die Angaben werden bestätigt.",
        "features": [
          "Auftragsstatus, Aufgaben und Erinnerungen.",
          "Materialien, erfasste Kosten und Arbeitszeit.",
          "Neuen Auftrag per Sprache erfassen und bestätigen.",
          "Gut lesbare PDF-Arbeitsblätter erstellen."
        ]
      },
      "es": {
        "summary": "Organiza clientes, trabajos, plazos y costes para saber qué tarea viene después.",
        "overview": "Reúne en tu dispositivo los trabajos de clientes y sus próximos pasos. Sigue tareas, plazos, materiales, costes registrados y tiempo de trabajo, y prepara una ficha PDF. La entrada por voz ayuda a registrar nuevos encargos mientras trabajas y pide confirmar los detalles.",
        "features": [
          "Estado de trabajos, tareas y recordatorios.",
          "Materiales, costes registrados y tiempo de trabajo.",
          "Captura un nuevo trabajo por voz y confírmalo.",
          "Crea fichas de trabajo PDF fáciles de leer."
        ]
      },
      "fr": {
        "summary": "Organisez clients, travaux, échéances et coûts pour savoir quelle tâche vient ensuite.",
        "overview": "Regroupez sur votre appareil les travaux des clients et les prochaines étapes. Suivez tâches, échéances, matériaux, coûts saisis et temps de travail, puis créez une fiche PDF. La saisie vocale facilite l’enregistrement d’un nouveau travail et vous demande de confirmer les détails.",
        "features": [
          "État des travaux, tâches et rappels.",
          "Matériaux, coûts enregistrés et temps de travail.",
          "Saisie vocale d’un nouveau travail, suivie d’une confirmation.",
          "Fiches de travail PDF faciles à lire."
        ]
      },
      "pt-BR": {
        "summary": "Organize clientes, trabalhos, prazos e custos para saber qual é a próxima tarefa.",
        "overview": "Reúna no aparelho os trabalhos dos clientes e seus próximos passos. Acompanhe tarefas, prazos, materiais, custos registrados e horas, depois prepare uma ficha PDF. A entrada por voz ajuda a registrar um novo serviço durante o trabalho e pede confirmação dos detalhes.",
        "features": [
          "Status dos trabalhos, tarefas e lembretes.",
          "Materiais, custos registrados e tempo de trabalho.",
          "Registre um novo trabalho por voz e confirme.",
          "Crie fichas de trabalho PDF fáceis de ler."
        ]
      },
      "pl": {
        "summary": "Porządkuj klientów, zlecenia, terminy i koszty, aby wiedzieć, co zrobić dalej.",
        "overview": "Zlecenia klientów i kolejne kroki pozostają razem na urządzeniu. Śledź zadania, terminy, materiały, zapisane koszty i czas pracy, a następnie twórz karty PDF. Wprowadzanie głosowe pomaga zapisać nowe zlecenie podczas pracy i wymaga potwierdzenia szczegółów.",
        "features": [
          "Status zleceń, zadania i przypomnienia.",
          "Materiały, zapisane koszty i czas pracy.",
          "Głosowe zapisanie nowego zlecenia z potwierdzeniem.",
          "Tworzenie czytelnych kart pracy PDF."
        ]
      },
      "it": {
        "summary": "Organizza clienti, lavori, scadenze e costi per sapere qual è la prossima attività.",
        "overview": "Riunisci sul dispositivo i lavori dei clienti e i passi successivi. Segui attività, scadenze, materiali, costi registrati e ore, poi prepara una scheda PDF. L’inserimento vocale aiuta a registrare un nuovo lavoro mentre sei impegnato e chiede di confermare i dettagli.",
        "features": [
          "Stato dei lavori, attività e promemoria.",
          "Materiali, costi registrati e tempo di lavoro.",
          "Registra un nuovo lavoro a voce e confermalo.",
          "Crea schede di lavoro PDF leggibili."
        ]
      }
    },
    "playUrl": null,
    "productStage": "planned"
  },
  {
    "id": "lottery-filter",
    "name": "Lottery Filter",
    "status": "creating",
    "icon": "assets/icons/lottery-filter.png",
    "copy": {
      "en": {
        "summary": "Create and filter lottery combinations using rules you choose, for adults aged 18 and over.",
        "overview": "An offline tool for adults aged 18 and over to organize number combinations and apply mathematical filters. Set required or excluded numbers, use number patterns and compare against past draws you import. It does not predict winning numbers or promise improved odds.",
        "features": [
          "Required or excluded numbers and number patterns.",
          "Save game settings and filter profiles.",
          "Compare with past draws you import.",
          "No winning-number predictions or promised better odds."
        ]
      },
      "hu": {
        "summary": "Lottókombinációk készítése és szűrése saját szabályokkal, 18 éven felülieknek.",
        "overview": "Offline eszköz 18 éven felülieknek a számsorok rendezéséhez és matematikai szűréséhez. Megadhatsz kötelező vagy kizárt számokat, használhatsz számmintákat, és összevetheted a kombinációkat saját importált korábbi húzásokkal. Nem jósol nyerőszámot és nem ígér jobb nyerési esélyt.",
        "features": [
          "Kötelező vagy kizárt számok és számminták.",
          "Menthető játékbeállítások és szűrőprofilok.",
          "Összevetés a saját importált korábbi húzásokkal.",
          "Nincs nyerőszám-jóslás vagy jobb nyerési esély ígérete."
        ]
      },
      "de": {
        "summary": "Lottokombinationen mit eigenen Regeln erstellen und filtern, für Erwachsene ab 18 Jahren.",
        "overview": "Ein Offline-Werkzeug ab 18 Jahren, um Zahlenkombinationen zu ordnen und mathematisch zu filtern. Pflichtzahlen, Ausschlüsse und Zahlenmuster festlegen sowie mit eigenen importierten Ziehungen vergleichen. Es sagt keine Gewinnzahlen voraus und verspricht keine besseren Gewinnchancen.",
        "features": [
          "Pflichtzahlen, ausgeschlossene Zahlen und Zahlenmuster.",
          "Spieleinstellungen und Filterprofile speichern.",
          "Mit selbst importierten früheren Ziehungen vergleichen.",
          "Keine Vorhersage von Gewinnzahlen oder besseren Gewinnchancen."
        ]
      },
      "es": {
        "summary": "Crea y filtra combinaciones de lotería con tus propias reglas, para mayores de 18 años.",
        "overview": "Una herramienta offline para mayores de 18 años que organiza combinaciones y aplica filtros matemáticos. Elige números obligatorios o excluidos, usa patrones y compara con sorteos que importes. No predice números ganadores ni promete mejorar las probabilidades.",
        "features": [
          "Números obligatorios o excluidos y patrones numéricos.",
          "Guarda ajustes de juego y perfiles de filtro.",
          "Compara con sorteos anteriores que tú importes.",
          "Sin predicciones ni promesas de mejores probabilidades."
        ]
      },
      "fr": {
        "summary": "Créez et filtrez des combinaisons de loterie selon vos règles, pour les adultes de 18 ans et plus.",
        "overview": "Un outil hors ligne pour les adultes de 18 ans et plus, afin d’organiser des combinaisons et d’appliquer des filtres mathématiques. Définissez des numéros requis ou exclus, utilisez des motifs et comparez avec les tirages importés. Il ne prédit aucun numéro gagnant et ne promet pas de meilleures chances.",
        "features": [
          "Numéros requis ou exclus et motifs numériques.",
          "Réglages de jeu et profils de filtre enregistrés.",
          "Comparaison avec les anciens tirages que vous importez.",
          "Aucune prédiction ni promesse de meilleures chances de gain."
        ]
      },
      "pt-BR": {
        "summary": "Crie e filtre combinações de loteria com suas regras, para adultos a partir de 18 anos.",
        "overview": "Uma ferramenta offline para adultos a partir de 18 anos, para organizar combinações e aplicar filtros matemáticos. Defina números obrigatórios ou excluídos, use padrões e compare com sorteios importados. Não prevê números vencedores nem promete melhores chances.",
        "features": [
          "Números obrigatórios ou excluídos e padrões numéricos.",
          "Salve configurações do jogo e perfis de filtro.",
          "Compare com sorteios anteriores que você importar.",
          "Sem previsões ou promessas de melhores chances de ganhar."
        ]
      },
      "pl": {
        "summary": "Twórz i filtruj kombinacje lotto według własnych reguł, dla osób od 18 lat.",
        "overview": "Narzędzie offline dla osób od 18 lat do porządkowania kombinacji i stosowania filtrów matematycznych. Ustaw wymagane lub wykluczone liczby, wzorce i porównuj z importowanymi losowaniami. Nie przewiduje zwycięskich liczb ani nie obiecuje większej szansy wygranej.",
        "features": [
          "Wymagane lub wykluczone liczby oraz wzorce.",
          "Zapisywanie ustawień gry i profili filtrów.",
          "Porównanie z samodzielnie importowanymi dawnymi losowaniami.",
          "Bez prognoz i obietnic większej szansy wygranej."
        ]
      },
      "it": {
        "summary": "Crea e filtra combinazioni della lotteria con le tue regole, per adulti dai 18 anni.",
        "overview": "Uno strumento offline per adulti dai 18 anni per organizzare combinazioni e applicare filtri matematici. Imposta numeri obbligatori o esclusi, usa schemi e confronta con estrazioni importate. Non prevede numeri vincenti e non promette maggiori probabilità di vincita.",
        "features": [
          "Numeri obbligatori o esclusi e schemi numerici.",
          "Salva impostazioni di gioco e profili di filtro.",
          "Confronta con estrazioni passate che importi tu.",
          "Nessuna previsione o promessa di maggiori probabilità di vincita."
        ]
      }
    },
    "playUrl": null,
    "productStage": "planned"
  },
  {
    "id": "dialer",
    "name": "Dialer",
    "status": "creating",
    "icon": "assets/icons/dialer.png",
    "copy": {
      "en": {
        "summary": "An Android phone app for calls, contacts and call history, with configurable automatic redial.",
        "overview": "A complete default phone app for Android, covering everyday incoming, outgoing and ongoing calls. Find people through the dialpad or system contacts, use favorites and call history, choose a SIM and keep call notes. Automatic redial has separate settings for intervals and attempt limits.",
        "features": [
          "Dialpad, T9 contact search and favorites.",
          "Incoming and ongoing call controls.",
          "Choose a SIM, block numbers and add call notes.",
          "Set redial intervals and attempt limits."
        ]
      },
      "hu": {
        "summary": "Android telefonalkalmazás hívásokhoz, névjegyekhez és híváselőzményekhez, állítható automatikus újratárcsázással.",
        "overview": "Teljes értékű alapértelmezett telefonalkalmazás Androidra a hétköznapi bejövő, kimenő és folyamatban lévő hívásokhoz. Tárcsázóval vagy a rendszer névjegyeiben kereshetsz, elérheted a kedvenceket és híváselőzményeket, SIM-et választhatsz és jegyzetelhetsz. Az automatikus újratárcsázás időköze és próbálkozásszáma külön állítható.",
        "features": [
          "Tárcsázó, T9 névjegykeresés és kedvencek.",
          "Bejövő és folyamatban lévő hívások kezelése.",
          "SIM-választás, számtiltás és hívásjegyzetek.",
          "Újratárcsázási időközök és próbálkozásszám beállítása."
        ]
      },
      "de": {
        "summary": "Eine Android-Telefon-App für Anrufe, Kontakte und Anrufverlauf mit einstellbarer automatischer Wahlwiederholung.",
        "overview": "Eine vollständige Standard-Telefon-App für Android für eingehende, ausgehende und laufende Anrufe. Suche über Wähltastatur oder Systemkontakte, nutze Favoriten und Anrufverlauf, wähle eine SIM und erfasse Notizen. Die automatische Wahlwiederholung hat eigene Intervalle und Versuchslimits.",
        "features": [
          "Wähltastatur, T9-Kontaktsuche und Favoriten.",
          "Eingehende und laufende Anrufe steuern.",
          "SIM auswählen, Nummern sperren und Anrufnotizen ergänzen.",
          "Wahlwiederholungsintervall und Versuchslimit einstellen."
        ]
      },
      "es": {
        "summary": "Una app de teléfono Android para llamadas, contactos e historial, con rellamada automática configurable.",
        "overview": "Una app telefónica predeterminada completa para Android, con llamadas entrantes, salientes y en curso. Busca desde el teclado o los contactos del sistema, usa favoritos e historial, elige SIM y guarda notas. La rellamada automática permite configurar intervalos y límites de intentos por separado.",
        "features": [
          "Teclado, búsqueda T9 de contactos y favoritos.",
          "Controles para llamadas entrantes y en curso.",
          "Elige SIM, bloquea números y añade notas de llamada.",
          "Configura intervalos y límites de intentos de rellamada."
        ]
      },
      "fr": {
        "summary": "Une application Téléphone Android pour appels, contacts et historique, avec rappel automatique réglable.",
        "overview": "Une application Téléphone Android complète pour les appels entrants, sortants et en cours. Recherchez avec le clavier ou les contacts système, utilisez favoris et historique, choisissez une SIM et gardez des notes. Le rappel automatique dispose de ses propres intervalles et limites de tentatives.",
        "features": [
          "Clavier, recherche T9 des contacts et favoris.",
          "Commandes pour les appels entrants et en cours.",
          "Choix de SIM, blocage de numéros et notes d’appel.",
          "Intervalles et limites de tentatives de rappel réglables."
        ]
      },
      "pt-BR": {
        "summary": "Um app de telefone Android para chamadas, contatos e histórico, com rediscagem automática configurável.",
        "overview": "Um app de telefone padrão completo para Android, com chamadas recebidas, feitas e em andamento. Busque pelo teclado ou contatos do sistema, use favoritos e histórico, escolha o SIM e faça anotações. A rediscagem automática tem configurações próprias de intervalo e limite de tentativas.",
        "features": [
          "Teclado, busca T9 de contatos e favoritos.",
          "Controles para chamadas recebidas e em andamento.",
          "Escolha o SIM, bloqueie números e adicione notas.",
          "Defina intervalos e limites de tentativas de rediscagem."
        ]
      },
      "pl": {
        "summary": "Aplikacja telefoniczna Android do połączeń, kontaktów i historii z ustawianym automatycznym ponawianiem połączeń.",
        "overview": "Pełna domyślna aplikacja telefoniczna Android do połączeń przychodzących, wychodzących i trwających. Szukaj klawiaturą lub w kontaktach systemowych, korzystaj z ulubionych i historii, wybieraj SIM i zapisuj notatki. Automatyczne ponawianie ma osobne ustawienia odstępów i limitów prób.",
        "features": [
          "Klawiatura, wyszukiwanie kontaktów T9 i ulubione.",
          "Obsługa połączeń przychodzących i trwających.",
          "Wybór SIM, blokowanie numerów i notatki z rozmów.",
          "Ustawienie odstępów ponawiania i limitu prób."
        ]
      },
      "it": {
        "summary": "Un’app Telefono Android per chiamate, contatti e cronologia, con richiamata automatica configurabile.",
        "overview": "Un’app Telefono predefinita completa per Android, per chiamate in arrivo, in uscita e in corso. Cerca dal tastierino o nei contatti di sistema, usa preferiti e cronologia, scegli SIM e salva note. La richiamata automatica ha impostazioni separate per intervalli e limiti dei tentativi.",
        "features": [
          "Tastierino, ricerca T9 dei contatti e preferiti.",
          "Controlli per chiamate in arrivo e in corso.",
          "Scegli SIM, blocca numeri e aggiungi note.",
          "Imposta intervalli e limiti dei tentativi di richiamata."
        ]
      }
    },
    "playUrl": null,
    "productStage": "planned"
  },
  {
    "id": "warehouse-robot",
    "name": "Warehouse Robot Puzzle",
    "names": {
      "en": "Warehouse Robot Puzzle",
      "hu": "Raktári robot – Logikai játék",
      "de": "Lagerroboter: Logikrätsel",
      "es": "Robot de almacén: puzle",
      "fr": "Robot d’entrepôt : casse-tête",
      "pt-BR": "Robô do armazém: quebra-cabeça",
      "pl": "Robot magazynowy: łamigłówka",
      "it": "Robot di magazzino: rompicapo"
    },
    "status": "creating",
    "icon": "assets/icons/warehouse-robot.png?v=5108db24c2a0",
    "copy": {
      "en": {
        "summary": "A turn-based warehouse puzzle about getting damaged machines to the repair bay.",
        "overview": "A conveyor can move several objects after a single command. The planned solo campaign asks you to read the belt directions and find a route while the robot still has energy.",
        "features": [
          "Moving and waiting",
          "Gates and repair bays",
          "100 solo puzzles",
          "Free features and optional banner removal"
        ],
        "availability": "This app is being planned and is not yet available to download. The description presents its intended functions."
      },
      "hu": {
        "summary": "Körökre osztott raktári fejtörő, amelyben sérült gépeket kell a javítóállásra juttatni.",
        "overview": "Egyetlen parancs után a szalag több tárgyat is elmozdíthat. A tervezett egyjátékos kampányban a szalagok irányát és a robot maradék energiáját is érdemes figyelni.",
        "features": [
          "Lépés és várakozás",
          "Kapuk és javítóállások",
          "100 egyjátékos pálya",
          "Minden funkció ingyenes, a banner eltávolítása választható"
        ],
        "availability": "Az alkalmazás tervezés alatt áll, még nem tölthető le. A bemutató a tervezett működését ismerteti."
      },
      "de": {
        "summary": "Ein rundenbasiertes Lagerrätsel rund um den Transport beschädigter Maschinen zur Reparatur.",
        "overview": "Nach einem einzigen Befehl kann ein Förderband mehrere Gegenstände bewegen. In der geplanten Solokampagne zählen die Laufrichtung der Bänder und die verbleibende Energie des Roboters.",
        "features": [
          "Gehen und Warten",
          "Tore und Reparaturplätze",
          "100 Einzelspieler-Rätsel",
          "Alle Funktionen kostenlos, Banner optional entfernbar"
        ],
        "availability": "Diese App wird geplant und ist noch nicht zum Download verfügbar. Die Beschreibung erläutert ihre vorgesehenen Funktionen."
      },
      "es": {
        "summary": "Un rompecabezas por turnos para llevar máquinas averiadas al puesto de reparación.",
        "overview": "Una cinta puede mover varios objetos tras una sola orden. En la campaña individual prevista habrá que observar la dirección de las cintas y la energía que le queda al robot.",
        "features": [
          "Moverse y esperar",
          "Puertas y puestos de reparación",
          "100 puzles individuales",
          "Funciones gratuitas y retirada opcional del banner"
        ],
        "availability": "Esta app está en preparación y aún no se puede descargar. La descripción explica las funciones previstas."
      },
      "fr": {
        "summary": "Un jeu de réflexion au tour par tour pour acheminer des machines en panne vers leur atelier.",
        "overview": "Un convoyeur peut déplacer plusieurs objets après une seule commande. Dans la campagne solo prévue, il faudra tenir compte du sens des tapis et de l’énergie restante du robot.",
        "features": [
          "Avancer ou attendre",
          "Portes et postes de réparation",
          "100 énigmes en solo",
          "Fonctions gratuites et retrait facultatif de la bannière"
        ],
        "availability": "Cette application est en préparation et ne peut pas encore être téléchargée. La description présente les fonctions prévues."
      },
      "pt-BR": {
        "summary": "Um quebra-cabeça por turnos para levar máquinas danificadas até o posto de reparo.",
        "overview": "Uma esteira pode mover vários objetos depois de um único comando. Na campanha individual planejada, será preciso observar o sentido das esteiras e a energia restante do robô.",
        "features": [
          "Mover ou esperar",
          "Portões e postos de reparo",
          "100 desafios individuais",
          "Funções gratuitas e remoção opcional do banner"
        ],
        "availability": "Este app está em planejamento e ainda não está disponível para download. A descrição apresenta as funções previstas."
      },
      "pl": {
        "summary": "Turowa łamigłówka o dostarczaniu uszkodzonych maszyn na stanowiska naprawcze.",
        "overview": "Po jednym poleceniu taśmociąg może przesunąć kilka przedmiotów. W planowanej kampanii dla jednej osoby liczą się kierunki taśm i zapas energii robota.",
        "features": [
          "Ruch i czekanie",
          "Bramy i stanowiska naprawcze",
          "100 zagadek dla jednej osoby",
          "Bezpłatne funkcje i opcjonalne usunięcie banera"
        ],
        "availability": "Aplikacja jest w fazie planowania i nie można jej jeszcze pobrać. Opis przedstawia zamierzone funkcje."
      },
      "it": {
        "summary": "Un rompicapo a turni in cui portare macchine guaste alle postazioni di riparazione.",
        "overview": "Dopo un singolo comando un nastro può spostare più oggetti. Nella campagna in solitaria prevista conteranno il verso dei nastri e l’energia rimasta al robot.",
        "features": [
          "Muoversi o attendere",
          "Porte e postazioni di riparazione",
          "100 rompicapi in solitaria",
          "Funzioni gratuite e rimozione facoltativa del banner"
        ],
        "availability": "Questa app è in preparazione e non è ancora scaricabile. La descrizione presenta le funzioni previste."
      }
    },
    "playUrl": null,
    "productStage": "planned"
  },
  {
    "id": "rockfall-rescue",
    "name": "Rockfall Rescue",
    "names": {
      "en": "Rockfall Rescue",
      "hu": "Bányamentő",
      "de": "Rettung im Bergwerk",
      "es": "Rescate en la mina",
      "fr": "Sauvetage à la mine",
      "pt-BR": "Resgate na mina",
      "pl": "Ratunek w kopalni",
      "it": "Salvataggio in miniera"
    },
    "status": "creating",
    "icon": "assets/icons/rockfall-rescue.png?v=3f12ca9ee0e0",
    "copy": {
      "en": {
        "summary": "A mining puzzle about freeing trapped miners and finding a way out.",
        "overview": "The planned mine changes as you dig. Removing the ground beneath a rock can change the escape route on the next turn.",
        "features": [
          "Digging and rescue",
          "100 solo levels",
          "Local team play and races",
          "Free features and optional banner removal"
        ],
        "availability": "This app is being planned and is not yet available to download. The description presents its intended functions."
      },
      "hu": {
        "summary": "Bányászós fejtörő, amelyben ki kell szabadítani a bent rekedteket és kijutni a bányából.",
        "overview": "A tervezett játékban az ásás átalakítja a járatokat. Ha egy szikla alól eltűnik a talaj, a következő körre változhat a menekülőút.",
        "features": [
          "Ásás és mentés",
          "100 egyjátékos pálya",
          "Helyi csapatjáték és verseny",
          "Minden funkció ingyenes, a banner eltávolítása választható"
        ],
        "availability": "Az alkalmazás tervezés alatt áll, még nem tölthető le. A bemutató a tervezett működését ismerteti."
      },
      "de": {
        "summary": "Ein Grubenrätsel über die Rettung verschütteter Bergleute und den Weg ins Freie.",
        "overview": "Beim Graben sollen sich die Stollen verändern. Fehlt einem Felsen die Stütze, kann der Rückweg schon im nächsten Zug anders aussehen.",
        "features": [
          "Graben und Retten",
          "100 Sololevel",
          "Lokales Teamspiel und Rennen",
          "Alle Funktionen kostenlos, Banner optional entfernbar"
        ],
        "availability": "Diese App wird geplant und ist noch nicht zum Download verfügbar. Die Beschreibung erläutert ihre vorgesehenen Funktionen."
      },
      "es": {
        "summary": "Un puzle minero para rescatar a quienes han quedado atrapados y encontrar la salida.",
        "overview": "Al excavar cambiarían los túneles. Quitar el suelo bajo una roca podría alterar la ruta de escape en el turno siguiente.",
        "features": [
          "Excavación y rescate",
          "100 niveles en solitario",
          "Cooperación y carreras locales",
          "Funciones gratuitas y retirada opcional del banner"
        ],
        "availability": "Esta app está en preparación y aún no se puede descargar. La descripción explica las funciones previstas."
      },
      "fr": {
        "summary": "Un jeu de réflexion minier pour secourir des mineurs bloqués et rejoindre la sortie.",
        "overview": "Creuser modifierait les galeries. Retirer la terre sous un rocher pourrait changer le chemin du retour dès le tour suivant.",
        "features": [
          "Creuser et secourir",
          "100 niveaux en solo",
          "Coopération et courses locales",
          "Fonctions gratuites et retrait facultatif de la bannière"
        ],
        "availability": "Cette application est en préparation et ne peut pas encore être téléchargée. La description présente les fonctions prévues."
      },
      "pt-BR": {
        "summary": "Um quebra-cabeça de mineração para resgatar mineiros presos e encontrar a saída.",
        "overview": "A escavação mudaria os túneis. Tirar a terra debaixo de uma rocha poderia alterar a rota de fuga no turno seguinte.",
        "features": [
          "Escavação e resgate",
          "100 fases individuais",
          "Cooperação e corridas locais",
          "Funções gratuitas e remoção opcional do banner"
        ],
        "availability": "Este app está em planejamento e ainda não está disponível para download. A descrição apresenta as funções previstas."
      },
      "pl": {
        "summary": "Górnicza łamigłówka o ratowaniu uwięzionych osób i szukaniu wyjścia.",
        "overview": "Kopanie ma zmieniać układ tuneli. Usunięcie ziemi spod głazu może już w następnej turze zmienić drogę powrotną.",
        "features": [
          "Kopanie i ratunek",
          "100 plansz solo",
          "Lokalna współpraca i wyścigi",
          "Bezpłatne funkcje i opcjonalne usunięcie banera"
        ],
        "availability": "Aplikacja jest w fazie planowania i nie można jej jeszcze pobrać. Opis przedstawia zamierzone funkcje."
      },
      "it": {
        "summary": "Un rompicapo in miniera per salvare i minatori intrappolati e raggiungere l’uscita.",
        "overview": "Scavare cambierebbe le gallerie. Togliere il terreno sotto una roccia potrebbe modificare la via di fuga già al turno successivo.",
        "features": [
          "Scavi e salvataggi",
          "100 livelli in solitaria",
          "Cooperazione e gare locali",
          "Funzioni gratuite e rimozione facoltativa del banner"
        ],
        "availability": "Questa app è in preparazione e non è ancora scaricabile. La descrizione presenta le funzioni previste."
      }
    },
    "playUrl": null,
    "productStage": "planned"
  },
  {
    "id": "beach-defense",
    "name": "Beach Defense: Survival",
    "names": {
      "en": "Beach Defense: Survival",
      "hu": "Partvédelem: Túlélés",
      "de": "Küstenverteidigung",
      "es": "Defensa de la playa",
      "fr": "Défense de la plage",
      "pt-BR": "Defesa da praia",
      "pl": "Obrona wybrzeża",
      "it": "Difesa della spiaggia"
    },
    "status": "creating",
    "icon": "assets/icons/beach-defense.png?v=91c4cdb89995",
    "copy": {
      "en": {
        "summary": "A fictional 2D arcade game set on a beach under attack.",
        "overview": "The planned game puts the player at a fixed spot on screen. Short missions and a separate survival run would offer different challenges.",
        "features": [
          "On-screen aiming",
          "50 missions",
          "Endless survival",
          "Free features and optional banner removal"
        ],
        "availability": "This app is being planned and is not yet available to download. The description presents its intended functions."
      },
      "hu": {
        "summary": "Fiktív, kétdimenziós ügyességi játék egy támadás alatt álló partszakaszon.",
        "overview": "A terv szerint a játékos egy rögzített pontról irányítja a céljelet. A rövid küldetések és a külön túlélőfutam más-más kihívást adnának.",
        "features": [
          "Célzás a képernyőn",
          "50 küldetés",
          "Végtelen túlélőmód",
          "Minden funkció ingyenes, a banner eltávolítása választható"
        ],
        "availability": "Az alkalmazás tervezés alatt áll, még nem tölthető le. A bemutató a tervezett működését ismerteti."
      },
      "de": {
        "summary": "Ein fiktives 2D-Arcadespiel an einem umkämpften Strand.",
        "overview": "Im geplanten Spiel bleibt die Position auf dem Bildschirm fest. Kurze Missionen und ein eigener Überlebensmodus sollen unterschiedliche Herausforderungen bieten.",
        "features": [
          "Zielen auf dem Bildschirm",
          "50 Missionen",
          "Endloses Überleben",
          "Alle Funktionen kostenlos, Banner optional entfernbar"
        ],
        "availability": "Diese App wird geplant und ist noch nicht zum Download verfügbar. Die Beschreibung erläutert ihre vorgesehenen Funktionen."
      },
      "es": {
        "summary": "Un juego arcade ficticio en 2D ambientado en una playa bajo ataque.",
        "overview": "El jugador ocuparía un punto fijo en pantalla. Las misiones breves y una partida de supervivencia independiente ofrecerían retos distintos.",
        "features": [
          "Puntería en pantalla",
          "50 misiones",
          "Supervivencia sin fin",
          "Funciones gratuitas y retirada opcional del banner"
        ],
        "availability": "Esta app está en preparación y aún no se puede descargar. La descripción explica las funciones previstas."
      },
      "fr": {
        "summary": "Un jeu d’arcade fictif en 2D sur une plage prise d’assaut.",
        "overview": "Le joueur occuperait un point fixe à l’écran. De courtes missions et un mode de survie indépendant proposeraient des défis différents.",
        "features": [
          "Visée à l’écran",
          "50 missions",
          "Survie sans fin",
          "Fonctions gratuites et retrait facultatif de la bannière"
        ],
        "availability": "Cette application est en préparation et ne peut pas encore être téléchargée. La description présente les fonctions prévues."
      },
      "pt-BR": {
        "summary": "Um jogo de fliperama fictício em 2D em uma praia sob ataque.",
        "overview": "O jogador ficaria em um ponto fixo na tela. Missões curtas e um modo de sobrevivência separado trariam desafios diferentes.",
        "features": [
          "Mira na tela",
          "50 missões",
          "Sobrevivência sem fim",
          "Funções gratuitas e remoção opcional do banner"
        ],
        "availability": "Este app está em planejamento e ainda não está disponível para download. A descrição apresenta as funções previstas."
      },
      "pl": {
        "summary": "Fikcyjna gra zręcznościowa 2D na atakowanej plaży.",
        "overview": "Gracz miałby zajmować stałe miejsce na ekranie. Krótkie misje i osobny tryb przetrwania stawiałyby przed nim różne wyzwania.",
        "features": [
          "Celowanie na ekranie",
          "50 misji",
          "Przetrwanie bez końca",
          "Bezpłatne funkcje i opcjonalne usunięcie banera"
        ],
        "availability": "Aplikacja jest w fazie planowania i nie można jej jeszcze pobrać. Opis przedstawia zamierzone funkcje."
      },
      "it": {
        "summary": "Un gioco arcade di fantasia in 2D ambientato su una spiaggia sotto attacco.",
        "overview": "Il giocatore occuperebbe una posizione fissa sullo schermo. Le missioni brevi e la modalità sopravvivenza separata offrirebbero sfide diverse.",
        "features": [
          "Mira sullo schermo",
          "50 missioni",
          "Sopravvivenza senza fine",
          "Funzioni gratuite e rimozione facoltativa del banner"
        ],
        "availability": "Questa app è in preparazione e non è ancora scaricabile. La descrizione presenta le funzioni previste."
      }
    },
    "playUrl": null,
    "productStage": "planned"
  },
  {
    "id": "package-catcher",
    "name": "Package Catcher",
    "names": {
      "en": "Package Catcher",
      "hu": "Csomagelkapó",
      "de": "Pakete fangen",
      "es": "Atrapa los paquetes",
      "fr": "Attrape les colis",
      "pt-BR": "Pegue as encomendas",
      "pl": "Łap paczki",
      "it": "Acchiappa i pacchi"
    },
    "status": "creating",
    "icon": "assets/icons/package-catcher.png?v=08be61e41505",
    "copy": {
      "en": {
        "summary": "A catching game about sliding a basket beneath falling parcels.",
        "overview": "The plan mixes quick decisions with rewards earned through play. Catch useful parcels and let hazardous objects fall past.",
        "features": [
          "Sideways movement",
          "50 challenges",
          "15 basket designs and endless play",
          "Free features and optional banner removal"
        ],
        "availability": "This app is being planned and is not yet available to download. The description presents its intended functions."
      },
      "hu": {
        "summary": "Ügyességi játék, amelyben oldalra húzott kosárral lehet elkapni a hulló csomagokat.",
        "overview": "A tervek szerint a gyors döntésekért játékkal megszerezhető jutalom járna. A jó csomagokat el kell kapni, a veszélyes tárgyakat át kell engedni.",
        "features": [
          "Oldalirányú mozgás",
          "50 kihívás",
          "15 kosárminta és végtelen játék",
          "Minden funkció ingyenes, a banner eltávolítása választható"
        ],
        "availability": "Az alkalmazás tervezés alatt áll, még nem tölthető le. A bemutató a tervezett működését ismerteti."
      },
      "de": {
        "summary": "Ein Fangspiel mit einem Korb für herabfallende Pakete.",
        "overview": "Schnelle Entscheidungen sollen mit erspielbaren Mustern belohnt werden. Gute Pakete gehören in den Korb, gefährliche Gegenstände dürfen vorbeifallen.",
        "features": [
          "Seitlich bewegen",
          "50 Herausforderungen",
          "15 Korbmuster und Endlosrunde",
          "Alle Funktionen kostenlos, Banner optional entfernbar"
        ],
        "availability": "Diese App wird geplant und ist noch nicht zum Download verfügbar. Die Beschreibung erläutert ihre vorgesehenen Funktionen."
      },
      "es": {
        "summary": "Un juego de atrapar paquetes que caen moviendo una cesta.",
        "overview": "Habría que decidir deprisa qué paquetes recoger y qué objetos peligrosos dejar pasar. Las recompensas se conseguirían jugando.",
        "features": [
          "Movimiento lateral",
          "50 desafíos",
          "15 diseños de cesta y juego sin fin",
          "Funciones gratuitas y retirada opcional del banner"
        ],
        "availability": "Esta app está en preparación y aún no se puede descargar. La descripción explica las funciones previstas."
      },
      "fr": {
        "summary": "Un jeu d’adresse pour attraper des colis qui tombent dans un panier mobile.",
        "overview": "Il faudrait choisir vite quels colis attraper et quels objets dangereux laisser passer. Les récompenses se gagneraient en jouant.",
        "features": [
          "Déplacement latéral",
          "50 défis",
          "15 motifs de panier et partie sans fin",
          "Fonctions gratuites et retrait facultatif de la bannière"
        ],
        "availability": "Cette application est en préparation et ne peut pas encore être téléchargée. La description présente les fonctions prévues."
      },
      "pt-BR": {
        "summary": "Um jogo de pegar pacotes que caem deslizando um cesto.",
        "overview": "A ideia é decidir rapidamente quais pacotes pegar e quais objetos perigosos deixar passar. As recompensas seriam conquistadas jogando.",
        "features": [
          "Movimento lateral",
          "50 desafios",
          "15 estampas de cesto e modo sem fim",
          "Funções gratuitas e remoção opcional do banner"
        ],
        "availability": "Este app está em planejamento e ainda não está disponível para download. A descrição apresenta as funções previstas."
      },
      "pl": {
        "summary": "Gra zręcznościowa o łapaniu spadających paczek do przesuwanego kosza.",
        "overview": "Trzeba byłoby szybko wybierać paczki do złapania i przepuszczać niebezpieczne przedmioty. Nagrody zdobywałoby się podczas gry.",
        "features": [
          "Ruch na boki",
          "50 wyzwań",
          "15 wzorów kosza i gra bez końca",
          "Bezpłatne funkcje i opcjonalne usunięcie banera"
        ],
        "availability": "Aplikacja jest w fazie planowania i nie można jej jeszcze pobrać. Opis przedstawia zamierzone funkcje."
      },
      "it": {
        "summary": "Un gioco di abilità in cui far scorrere un cesto sotto i pacchi in caduta.",
        "overview": "Bisognerebbe scegliere rapidamente i pacchi da raccogliere e lasciar passare gli oggetti pericolosi. Le ricompense si otterrebbero giocando.",
        "features": [
          "Movimento laterale",
          "50 sfide",
          "15 motivi per il cesto e gioco infinito",
          "Funzioni gratuite e rimozione facoltativa del banner"
        ],
        "availability": "Questa app è in preparazione e non è ancora scaricabile. La descrizione presenta le funzioni previste."
      }
    },
    "playUrl": null,
    "productStage": "planned"
  },
  {
    "id": "paddle-vault",
    "name": "Paddle Vault: Brick Game",
    "names": {
      "en": "Paddle Vault: Brick Game",
      "hu": "Téglatörő: Ütő és labda",
      "de": "Paddle Vault: Steine knacken",
      "es": "Paddle Vault: Rompebloques",
      "fr": "Paddle Vault : Casse-briques",
      "pt-BR": "Paddle Vault: Quebra-blocos",
      "pl": "Paddle Vault: Rozbij cegły",
      "it": "Paddle Vault: Rompimattoni"
    },
    "status": "creating",
    "icon": "assets/icons/paddle-vault.png?v=853c18a479e1",
    "copy": {
      "en": {
        "summary": "A paddle-and-ball arcade game with brick patterns to break.",
        "overview": "Where the ball meets the paddle would shape its next bounce. The planned boards invite players to try different angles to reach the remaining bricks.",
        "features": [
          "Paddle control",
          "100 campaign levels",
          "Endless score chase",
          "Free features and optional banner removal"
        ],
        "availability": "This app is being planned and is not yet available to download. The description presents its intended functions."
      },
      "hu": {
        "summary": "Ütős-labdás ügyességi játék, amelyben téglaalakzatokat kell lebontani.",
        "overview": "A tervek szerint a labda attól függően pattanna tovább, hol találja el az ütőt. A még álló téglákhoz más-más szögből érdemes próbálkozni.",
        "features": [
          "Az ütő irányítása",
          "100 kampánypálya",
          "Végtelen pontfutam",
          "Minden funkció ingyenes, a banner eltávolítása választható"
        ],
        "availability": "Az alkalmazás tervezés alatt áll, még nem tölthető le. A bemutató a tervezett működését ismerteti."
      },
      "de": {
        "summary": "Ein Arcade-Spiel mit Schläger, Ball und Ziegelmustern zum Abräumen.",
        "overview": "Die Stelle, an der der Ball den Schläger trifft, soll die Richtung bestimmen. Unterschiedliche Winkel könnten helfen, die letzten Ziegel zu erreichen.",
        "features": [
          "Schlägersteuerung",
          "100 Kampagnenlevel",
          "Endlose Punktejagd",
          "Alle Funktionen kostenlos, Banner optional entfernbar"
        ],
        "availability": "Diese App wird geplant und ist noch nicht zum Download verfügbar. Die Beschreibung erläutert ihre vorgesehenen Funktionen."
      },
      "es": {
        "summary": "Un arcade de pala y pelota con formaciones de ladrillos para romper.",
        "overview": "El punto de contacto con la pala determinaría el rebote. Probar distintos ángulos ayudaría a alcanzar los ladrillos restantes.",
        "features": [
          "Control de la pala",
          "100 niveles de campaña",
          "Puntuación sin fin",
          "Funciones gratuitas y retirada opcional del banner"
        ],
        "availability": "Esta app está en preparación y aún no se puede descargar. La descripción explica las funciones previstas."
      },
      "fr": {
        "summary": "Un casse-briques avec une raquette, une balle et des motifs à démolir.",
        "overview": "Le point de contact sur la raquette déterminerait le rebond. Varier l’angle permettrait de viser les dernières briques.",
        "features": [
          "Contrôle de la raquette",
          "100 niveaux de campagne",
          "Course au score sans fin",
          "Fonctions gratuites et retrait facultatif de la bannière"
        ],
        "availability": "Cette application est en préparation et ne peut pas encore être téléchargée. La description présente les fonctions prévues."
      },
      "pt-BR": {
        "summary": "Um jogo de raquete e bola com formações de tijolos para quebrar.",
        "overview": "O ponto de contato com a raquete definiria o rebote. Experimentar ângulos diferentes ajudaria a alcançar os tijolos restantes.",
        "features": [
          "Controle da raquete",
          "100 fases de campanha",
          "Pontuação sem fim",
          "Funções gratuitas e remoção opcional do banner"
        ],
        "availability": "Este app está em planejamento e ainda não está disponível para download. A descrição apresenta as funções previstas."
      },
      "pl": {
        "summary": "Gra zręcznościowa z paletką, piłką i układami cegieł do rozbicia.",
        "overview": "Miejsce trafienia w paletkę ma wpływać na kierunek odbicia. Różne kąty pomogłyby sięgnąć ostatnich cegieł.",
        "features": [
          "Sterowanie paletką",
          "100 poziomów kampanii",
          "Gra na rekord bez końca",
          "Bezpłatne funkcje i opcjonalne usunięcie banera"
        ],
        "availability": "Aplikacja jest w fazie planowania i nie można jej jeszcze pobrać. Opis przedstawia zamierzone funkcje."
      },
      "it": {
        "summary": "Un gioco arcade con racchetta, palla e formazioni di mattoni da rompere.",
        "overview": "Il punto di contatto sulla racchetta determinerebbe il rimbalzo. Provare angoli diversi aiuterebbe a raggiungere gli ultimi mattoni.",
        "features": [
          "Controllo della racchetta",
          "100 livelli di campagna",
          "Caccia al record senza fine",
          "Funzioni gratuite e rimozione facoltativa del banner"
        ],
        "availability": "Questa app è in preparazione e non è ancora scaricabile. La descrizione presenta le funzioni previste."
      }
    },
    "playUrl": null,
    "productStage": "planned"
  },
  {
    "id": "clean-and-mess",
    "name": "Clean & Mess Up",
    "names": {
      "en": "Clean & Mess Up",
      "hu": "Tisztíts és koszolj!",
      "de": "Putzen und Kleckern",
      "es": "Limpia y ensucia",
      "fr": "Nettoie et salis",
      "pt-BR": "Limpe e faça bagunça",
      "pl": "Sprzątaj i brudź",
      "it": "Pulisci e sporca"
    },
    "status": "creating",
    "icon": "assets/icons/clean-and-mess.png?v=008b84ace24f",
    "copy": {
      "en": {
        "summary": "A free-play activity for cleaning a surface and making it messy again.",
        "overview": "The plan gives equal room to wiping and making marks. Players would decide when a surface is finished, without having to beat a clock or earn points.",
        "features": [
          "20 surfaces",
          "Five cleaning tools",
          "Five tools for making a mess",
          "Free features and optional banner removal"
        ],
        "availability": "This app is being planned and is not yet available to download. The description presents its intended functions."
      },
      "hu": {
        "summary": "Szabad játék, amelyben egy felület megtisztítható, majd újra összekoszolható.",
        "overview": "A tervben a törlés és a nyomhagyás egyformán fontos. A játékos dönthetné el, mikor van kész, időkorlát és kötelező pontgyűjtés nélkül.",
        "features": [
          "20 felület",
          "Öt tisztítóeszköz",
          "Öt koszolóeszköz",
          "Minden funkció ingyenes, a banner eltávolítása választható"
        ],
        "availability": "Az alkalmazás tervezés alatt áll, még nem tölthető le. A bemutató a tervezett működését ismerteti."
      },
      "de": {
        "summary": "Freies Spiel zum Reinigen und erneuten Verschmutzen einer Oberfläche.",
        "overview": "Wischen und Spuren hinterlassen sollen gleichwertig sein. Wann eine Fläche fertig ist, entscheidet man selbst, ohne Zeitdruck oder Pflichtpunkte.",
        "features": [
          "20 Oberflächen",
          "Fünf Reinigungswerkzeuge",
          "Fünf Werkzeuge für neue Spuren",
          "Alle Funktionen kostenlos, Banner optional entfernbar"
        ],
        "availability": "Diese App wird geplant und ist noch nicht zum Download verfügbar. Die Beschreibung erläutert ihre vorgesehenen Funktionen."
      },
      "es": {
        "summary": "Un espacio de juego libre para limpiar una superficie y volver a ensuciarla.",
        "overview": "Limpiar y dejar marcas tendrían el mismo protagonismo. Cada persona decidiría cuándo terminar, sin reloj ni puntuación obligatoria.",
        "features": [
          "20 superficies",
          "Cinco herramientas de limpieza",
          "Cinco herramientas para ensuciar",
          "Funciones gratuitas y retirada opcional del banner"
        ],
        "availability": "Esta app está en preparación y aún no se puede descargar. La descripción explica las funciones previstas."
      },
      "fr": {
        "summary": "Un espace de jeu libre pour nettoyer une surface puis la salir de nouveau.",
        "overview": "Effacer et laisser des traces auraient la même place. Chacun choisirait quand terminer, sans chronomètre ni score imposé.",
        "features": [
          "20 surfaces",
          "Cinq outils de nettoyage",
          "Cinq outils pour salir",
          "Fonctions gratuites et retrait facultatif de la bannière"
        ],
        "availability": "Cette application est en préparation et ne peut pas encore être téléchargée. La description présente les fonctions prévues."
      },
      "pt-BR": {
        "summary": "Um espaço de brincadeira livre para limpar uma superfície e sujá-la de novo.",
        "overview": "Limpar e deixar marcas teriam a mesma importância. Cada pessoa decidiria quando terminar, sem cronômetro ou pontuação obrigatória.",
        "features": [
          "20 superfícies",
          "Cinco ferramentas de limpeza",
          "Cinco ferramentas para sujar",
          "Funções gratuitas e remoção opcional do banner"
        ],
        "availability": "Este app está em planejamento e ainda não está disponível para download. A descrição apresenta as funções previstas."
      },
      "pl": {
        "summary": "Swobodna zabawa w czyszczenie powierzchni i ponowne jej brudzenie.",
        "overview": "Ścieranie i zostawianie śladów mają być równie ważne. Gracz sam wybierałby moment zakończenia, bez presji czasu i obowiązkowych punktów.",
        "features": [
          "20 powierzchni",
          "Pięć narzędzi do czyszczenia",
          "Pięć narzędzi do brudzenia",
          "Bezpłatne funkcje i opcjonalne usunięcie banera"
        ],
        "availability": "Aplikacja jest w fazie planowania i nie można jej jeszcze pobrać. Opis przedstawia zamierzone funkcje."
      },
      "it": {
        "summary": "Uno spazio di gioco libero per pulire una superficie e sporcarla di nuovo.",
        "overview": "Pulire e lasciare tracce avrebbero pari spazio. Si potrebbe decidere quando fermarsi, senza limiti di tempo o punteggi obbligatori.",
        "features": [
          "20 superfici",
          "Cinque strumenti per pulire",
          "Cinque strumenti per sporcare",
          "Funzioni gratuite e rimozione facoltativa del banner"
        ],
        "availability": "Questa app è in preparazione e non è ancora scaricabile. La descrizione presenta le funzioni previste."
      }
    },
    "playUrl": null,
    "productStage": "planned"
  },
  {
    "id": "neon-kaleidoscope",
    "name": "Neon Kaleidoscope Drawing",
    "names": {
      "en": "Neon Kaleidoscope Drawing",
      "hu": "Neon kaleidoszkóp",
      "de": "Neon-Kaleidoskop zeichnen",
      "es": "Dibujo con caleidoscopio neón",
      "fr": "Dessin au kaléidoscope néon",
      "pt-BR": "Desenho com caleidoscópio neon",
      "pl": "Neonowy kalejdoskop",
      "it": "Disegna col caleidoscopio neon"
    },
    "status": "creating",
    "icon": "assets/icons/neon-kaleidoscope.png?v=47fa8d168d10",
    "copy": {
      "en": {
        "summary": "A drawing space for turning finger strokes into glowing radial patterns.",
        "overview": "The planned canvas repeats a stroke around a centre as it is drawn. A work in progress could stay editable even after a still image is exported.",
        "features": [
          "Ten brushes",
          "Ten symmetry settings",
          "Editable gallery and PNG",
          "Free features and optional banner removal"
        ],
        "availability": "This app is being planned and is not yet available to download. The description presents its intended functions."
      },
      "hu": {
        "summary": "Rajzfelület, ahol az ujj mozdulatából fénylő, körszimmetrikus minta születhet.",
        "overview": "A tervezett vászon már rajzolás közben megsokszorozná a vonást a középpont körül. Az alkotás az állókép exportálása után is szerkeszthető maradhatna.",
        "features": [
          "Tíz ecset",
          "Tíz szimmetriabeállítás",
          "Szerkeszthető galéria és PNG",
          "Minden funkció ingyenes, a banner eltávolítása választható"
        ],
        "availability": "Az alkalmazás tervezés alatt áll, még nem tölthető le. A bemutató a tervezett működését ismerteti."
      },
      "de": {
        "summary": "Eine Zeichenfläche für leuchtende, kreisförmige Muster aus Fingerstrichen.",
        "overview": "Ein Strich soll beim Zeichnen um einen Mittelpunkt wiederholt werden. Auch nach dem Bildexport könnte das Werk bearbeitbar bleiben.",
        "features": [
          "Zehn Pinsel",
          "Zehn Symmetrieeinstellungen",
          "Bearbeitbare Galerie und PNG",
          "Alle Funktionen kostenlos, Banner optional entfernbar"
        ],
        "availability": "Diese App wird geplant und ist noch nicht zum Download verfügbar. Die Beschreibung erläutert ihre vorgesehenen Funktionen."
      },
      "es": {
        "summary": "Un lienzo para convertir trazos con el dedo en patrones radiales luminosos.",
        "overview": "El trazo se repetiría alrededor de un centro mientras se dibuja. La obra podría seguir siendo editable tras exportar una imagen fija.",
        "features": [
          "Diez pinceles",
          "Diez ajustes de simetría",
          "Galería editable y PNG",
          "Funciones gratuitas y retirada opcional del banner"
        ],
        "availability": "Esta app está en preparación y aún no se puede descargar. La descripción explica las funciones previstas."
      },
      "fr": {
        "summary": "Un espace de dessin pour transformer un trait du doigt en motifs lumineux autour d’un centre.",
        "overview": "Le trait se répéterait autour du centre à mesure qu’on le dessine. L’œuvre resterait modifiable après l’export d’une image fixe.",
        "features": [
          "Dix pinceaux",
          "Dix réglages de symétrie",
          "Galerie modifiable et PNG",
          "Fonctions gratuites et retrait facultatif de la bannière"
        ],
        "availability": "Cette application est en préparation et ne peut pas encore être téléchargée. La description présente les fonctions prévues."
      },
      "pt-BR": {
        "summary": "Uma tela para transformar traços do dedo em padrões radiais luminosos.",
        "overview": "O traço se repetiria ao redor do centro enquanto fosse desenhado. A obra poderia continuar editável depois da exportação de uma imagem estática.",
        "features": [
          "Dez pincéis",
          "Dez ajustes de simetria",
          "Galeria editável e PNG",
          "Funções gratuitas e remoção opcional do banner"
        ],
        "availability": "Este app está em planejamento e ainda não está disponível para download. A descrição apresenta as funções previstas."
      },
      "pl": {
        "summary": "Płótno do tworzenia świetlistych, promienistych wzorów ruchem palca.",
        "overview": "Kreska ma powtarzać się wokół środka już podczas rysowania. Po wyeksportowaniu obrazu praca nadal mogłaby pozostać edytowalna.",
        "features": [
          "Dziesięć pędzli",
          "Dziesięć ustawień symetrii",
          "Edytowalna galeria i PNG",
          "Bezpłatne funkcje i opcjonalne usunięcie banera"
        ],
        "availability": "Aplikacja jest w fazie planowania i nie można jej jeszcze pobrać. Opis przedstawia zamierzone funkcje."
      },
      "it": {
        "summary": "Una tela per trasformare i tratti del dito in motivi luminosi disposti a raggiera.",
        "overview": "Il tratto si ripeterebbe attorno a un centro mentre si disegna. L’opera potrebbe restare modificabile anche dopo l’esportazione di un’immagine fissa.",
        "features": [
          "Dieci pennelli",
          "Dieci impostazioni di simmetria",
          "Galleria modificabile e PNG",
          "Funzioni gratuite e rimozione facoltativa del banner"
        ],
        "availability": "Questa app è in preparazione e non è ancora scaricabile. La descrizione presenta le funzioni previste."
      }
    },
    "playUrl": null,
    "productStage": "planned"
  },
  {
    "id": "pottery-wheel",
    "name": "Pottery Wheel: Clay Art",
    "names": {
      "en": "Pottery Wheel: Clay Art",
      "hu": "Fazekasműhely – Korongozás",
      "de": "Töpfern auf der Drehscheibe",
      "es": "Torno de alfarero",
      "fr": "Tour de potier : art en argile",
      "pt-BR": "Roda de oleiro: arte em argila",
      "pl": "Koło garncarskie",
      "it": "Tornio da vasaio"
    },
    "status": "creating",
    "icon": "assets/icons/pottery-wheel.png?v=e415e2fdf31e",
    "copy": {
      "en": {
        "summary": "A virtual pottery wheel for shaping clay and decorating vessels.",
        "overview": "The planned workshop follows a pot from its first outline to its finish. A saved piece could be reopened to try a different decoration.",
        "features": [
          "Ten starting shapes",
          "Paint and decoration",
          "Ten glazes and a gallery",
          "Free features and optional banner removal"
        ],
        "availability": "This app is being planned and is not yet available to download. The description presents its intended functions."
      },
      "hu": {
        "summary": "Virtuális fazekaskorong agyagedények formázásához és díszítéséhez.",
        "overview": "A tervezett műhelyben az első körvonaltól a kész felületig alakítható az edény. A mentett tárgyat újra meg lehetne nyitni másféle díszítéshez.",
        "features": [
          "Tíz kiinduló forma",
          "Festés és díszítés",
          "Tíz máz és saját galéria",
          "Minden funkció ingyenes, a banner eltávolítása választható"
        ],
        "availability": "Az alkalmazás tervezés alatt áll, még nem tölthető le. A bemutató a tervezett működését ismerteti."
      },
      "de": {
        "summary": "Eine virtuelle Töpferscheibe zum Formen und Verzieren von Gefäßen.",
        "overview": "Die geplante Werkstatt begleitet ein Gefäß vom ersten Umriss bis zur fertigen Oberfläche. Ein gespeichertes Stück ließe sich für eine andere Verzierung wieder öffnen.",
        "features": [
          "Zehn Ausgangsformen",
          "Bemalen und Verzieren",
          "Zehn Glasuren und eine Galerie",
          "Alle Funktionen kostenlos, Banner optional entfernbar"
        ],
        "availability": "Diese App wird geplant und ist noch nicht zum Download verfügbar. Die Beschreibung erläutert ihre vorgesehenen Funktionen."
      },
      "es": {
        "summary": "Un torno virtual para modelar arcilla y decorar vasijas.",
        "overview": "El taller previsto acompañaría la pieza desde el contorno inicial hasta el acabado. Sería posible reabrir una obra guardada para probar otra decoración.",
        "features": [
          "Diez formas iniciales",
          "Pintura y decoración",
          "Diez esmaltes y una galería",
          "Funciones gratuitas y retirada opcional del banner"
        ],
        "availability": "Esta app está en preparación y aún no se puede descargar. La descripción explica las funciones previstas."
      },
      "fr": {
        "summary": "Un tour de potier virtuel pour façonner l’argile et décorer des récipients.",
        "overview": "L’atelier prévu accompagnerait la pièce de la première silhouette à la finition. Une création enregistrée pourrait être rouverte pour essayer un autre décor.",
        "features": [
          "Dix formes de départ",
          "Peinture et motifs",
          "Dix glaçures et une galerie",
          "Fonctions gratuites et retrait facultatif de la bannière"
        ],
        "availability": "Cette application est en préparation et ne peut pas encore être téléchargée. La description présente les fonctions prévues."
      },
      "pt-BR": {
        "summary": "Um torno virtual para modelar argila e decorar vasos.",
        "overview": "A oficina planejada acompanharia a peça do primeiro contorno ao acabamento. Uma criação salva poderia ser reaberta para experimentar outra decoração.",
        "features": [
          "Dez formas iniciais",
          "Pintura e decoração",
          "Dez esmaltes e uma galeria",
          "Funções gratuitas e remoção opcional do banner"
        ],
        "availability": "Este app está em planejamento e ainda não está disponível para download. A descrição apresenta as funções previstas."
      },
      "pl": {
        "summary": "Wirtualne koło garncarskie do formowania gliny i zdobienia naczyń.",
        "overview": "Planowana pracownia ma prowadzić od zarysu naczynia do wykończenia powierzchni. Zapisaną pracę można byłoby otworzyć ponownie i wypróbować inne zdobienie.",
        "features": [
          "Dziesięć form początkowych",
          "Malowanie i zdobienie",
          "Dziesięć szkliw i galeria",
          "Bezpłatne funkcje i opcjonalne usunięcie banera"
        ],
        "availability": "Aplikacja jest w fazie planowania i nie można jej jeszcze pobrać. Opis przedstawia zamierzone funkcje."
      },
      "it": {
        "summary": "Un tornio virtuale per modellare l’argilla e decorare i vasi.",
        "overview": "Il laboratorio previsto seguirebbe il pezzo dal primo profilo alla finitura. Un’opera salvata si potrebbe riaprire per provare una decorazione diversa.",
        "features": [
          "Dieci forme iniziali",
          "Pittura e decorazione",
          "Dieci smalti e una galleria",
          "Funzioni gratuite e rimozione facoltativa del banner"
        ],
        "availability": "Questa app è in preparazione e non è ancora scaricabile. La descrizione presenta le funzioni previste."
      }
    },
    "playUrl": null,
    "productStage": "planned"
  },
  {
    "id": "area-cut",
    "name": "Area Cut: Territory Arcade",
    "names": {
      "en": "Area Cut: Territory Arcade",
      "hu": "Területfoglaló",
      "de": "Flächen erobern",
      "es": "Conquista de territorio",
      "fr": "Conquête de territoire",
      "pt-BR": "Conquista de território",
      "pl": "Podbój terytorium",
      "it": "Conquista il territorio"
    },
    "status": "creating",
    "icon": "assets/icons/area-cut.png?v=bdbfb0d3802b",
    "copy": {
      "en": {
        "summary": "A territory arcade game about enclosing part of a moving playfield.",
        "overview": "The planned game starts at the safe border. Leaving it opens a cut that stays exposed until the player returns to the edge.",
        "features": [
          "Drawing a cut",
          "Closing territory",
          "100 levels and endless play",
          "Free features and optional banner removal"
        ],
        "availability": "This app is being planned and is not yet available to download. The description presents its intended functions."
      },
      "hu": {
        "summary": "Ügyességi területfoglaló, amelyben mozgó ellenfelek mellett kell bekeríteni a pálya egy részét.",
        "overview": "A tervezett játék a védett peremen indul. A perem elhagyásával megkezdett vágás a visszatérésig sebezhető marad.",
        "features": [
          "Vágás rajzolása",
          "Terület lezárása",
          "100 pálya és végtelen mód",
          "Minden funkció ingyenes, a banner eltávolítása választható"
        ],
        "availability": "Az alkalmazás tervezés alatt áll, még nem tölthető le. A bemutató a tervezett működését ismerteti."
      },
      "de": {
        "summary": "Ein Arcade-Spiel, in dem Teile eines Spielfelds mit beweglichen Gegnern eingeschlossen werden.",
        "overview": "Vom sicheren Rand aus soll ein Schnitt ins freie Feld führen. Bis zur Rückkehr an den Rand bleibt die Linie gefährdet.",
        "features": [
          "Eine Linie ziehen",
          "Flächen schließen",
          "100 Level und Endlosmodus",
          "Alle Funktionen kostenlos, Banner optional entfernbar"
        ],
        "availability": "Diese App wird geplant und ist noch nicht zum Download verfügbar. Die Beschreibung erläutert ihre vorgesehenen Funktionen."
      },
      "es": {
        "summary": "Un arcade de conquista de territorio con rivales en movimiento.",
        "overview": "El juego previsto partiría del borde seguro. Al salir de él se abriría un corte vulnerable hasta volver al borde.",
        "features": [
          "Trazar un corte",
          "Cerrar territorio",
          "100 niveles y modo sin fin",
          "Funciones gratuitas y retirada opcional del banner"
        ],
        "availability": "Esta app está en preparación y aún no se puede descargar. La descripción explica las funciones previstas."
      },
      "fr": {
        "summary": "Un jeu d’arcade où l’on délimite des zones face à des adversaires mobiles.",
        "overview": "Le jeu prévu partirait du bord protégé. Le quitter ouvrirait une ligne vulnérable jusqu’au retour sur le bord.",
        "features": [
          "Tracer une ligne",
          "Enfermer une zone",
          "100 niveaux et mode sans fin",
          "Fonctions gratuites et retrait facultatif de la bannière"
        ],
        "availability": "Cette application est en préparation et ne peut pas encore être téléchargée. La description présente les fonctions prévues."
      },
      "pt-BR": {
        "summary": "Um jogo de fliperama para cercar partes de um campo com adversários em movimento.",
        "overview": "O jogo planejado começaria na borda segura. Sair dela abriria um corte vulnerável até o retorno à borda.",
        "features": [
          "Traçado do corte",
          "Fechamento de território",
          "100 fases e modo sem fim",
          "Funções gratuitas e remoção opcional do banner"
        ],
        "availability": "Este app está em planejamento e ainda não está disponível para download. A descrição apresenta as funções previstas."
      },
      "pl": {
        "summary": "Gra zręcznościowa o wydzielaniu terytorium na planszy z ruchomymi przeciwnikami.",
        "overview": "Rozgrywka ma zaczynać się na bezpiecznej krawędzi. Opuszczenie jej otwiera linię narażoną na przerwanie aż do powrotu.",
        "features": [
          "Rysowanie linii",
          "Zamykanie obszaru",
          "100 plansz i tryb bez końca",
          "Bezpłatne funkcje i opcjonalne usunięcie banera"
        ],
        "availability": "Aplikacja jest w fazie planowania i nie można jej jeszcze pobrać. Opis przedstawia zamierzone funkcje."
      },
      "it": {
        "summary": "Un arcade di conquista del territorio su un campo con avversari in movimento.",
        "overview": "Si partirebbe dal bordo sicuro. Uscirne aprirebbe un taglio vulnerabile fino al ritorno sul bordo.",
        "features": [
          "Tracciare un taglio",
          "Chiudere un’area",
          "100 livelli e modalità infinita",
          "Funzioni gratuite e rimozione facoltativa del banner"
        ],
        "availability": "Questa app è in preparazione e non è ancora scaricabile. La descrizione presenta le funzioni previste."
      }
    },
    "playUrl": null,
    "productStage": "planned"
  },
  {
    "id": "bubble-arc",
    "name": "Bubble Arc: Color Match",
    "names": {
      "en": "Bubble Arc: Color Match",
      "hu": "Buboréklövő",
      "de": "Bubble Arc: Blasenspiel",
      "es": "Bubble Arc: Dispara burbujas",
      "fr": "Bubble Arc : Tir à bulles",
      "pt-BR": "Bubble Arc: Estoure bolhas",
      "pl": "Bubble Arc: Strzelaj bańkami",
      "it": "Bubble Arc: Sparabolle"
    },
    "status": "creating",
    "icon": "assets/icons/bubble-arc.png?v=fa78e1892b32",
    "copy": {
      "en": {
        "summary": "A bubble-matching arcade game that pairs colours with pattern markings.",
        "overview": "The planned board shows the next bubble before each shot. Choosing where it lands could clear a group and release bubbles hanging below it.",
        "features": [
          "Aiming and matching",
          "200 campaign boards",
          "Endless score mode",
          "Free features and optional banner removal"
        ],
        "availability": "This app is being planned and is not yet available to download. The description presents its intended functions."
      },
      "hu": {
        "summary": "Színek és mintajelek szerint párosítható buborékokból álló ügyességi játék.",
        "overview": "A tervezett táblán minden lövés előtt látszana a következő buborék. A találkozási pont megválasztásával egy csoport és az alatta függő buborékok is leválhatnak.",
        "features": [
          "Célzás és párosítás",
          "200 kampánypálya",
          "Végtelen pontgyűjtés",
          "Minden funkció ingyenes, a banner eltávolítása választható"
        ],
        "availability": "Az alkalmazás tervezés alatt áll, még nem tölthető le. A bemutató a tervezett működését ismerteti."
      },
      "de": {
        "summary": "Ein Arcade-Spiel zum Kombinieren von Blasen anhand von Farben und Mustern.",
        "overview": "Vor jedem Schuss soll die nächste Blase sichtbar sein. Ein passender Treffer könnte eine Gruppe und die darunter hängenden Blasen lösen.",
        "features": [
          "Zielen und Zuordnen",
          "200 Kampagnenfelder",
          "Endlose Punktejagd",
          "Alle Funktionen kostenlos, Banner optional entfernbar"
        ],
        "availability": "Diese App wird geplant und ist noch nicht zum Download verfügbar. Die Beschreibung erläutert ihre vorgesehenen Funktionen."
      },
      "es": {
        "summary": "Un arcade para combinar burbujas identificadas por colores y símbolos.",
        "overview": "El tablero mostraría la siguiente burbuja antes de cada tiro. Una buena colocación podría soltar un grupo y las burbujas que cuelgan debajo.",
        "features": [
          "Puntería y combinaciones",
          "200 tableros de campaña",
          "Puntuación sin fin",
          "Funciones gratuitas y retirada opcional del banner"
        ],
        "availability": "Esta app está en preparación y aún no se puede descargar. La descripción explica las funciones previstas."
      },
      "fr": {
        "summary": "Un jeu d’arcade pour associer des bulles repérées par couleur et par motif.",
        "overview": "Le plateau montrerait la prochaine bulle avant chaque tir. Un bon placement pourrait détacher un groupe et les bulles suspendues dessous.",
        "features": [
          "Visée et associations",
          "200 tableaux de campagne",
          "Score sans fin",
          "Fonctions gratuites et retrait facultatif de la bannière"
        ],
        "availability": "Cette application est en préparation et ne peut pas encore être téléchargée. La description présente les fonctions prévues."
      },
      "pt-BR": {
        "summary": "Um jogo de combinar bolhas identificadas por cores e padrões.",
        "overview": "O tabuleiro mostraria a próxima bolha antes de cada disparo. Uma boa colocação poderia soltar um grupo e as bolhas penduradas abaixo dele.",
        "features": [
          "Mira e combinações",
          "200 tabuleiros de campanha",
          "Pontuação sem fim",
          "Funções gratuitas e remoção opcional do banner"
        ],
        "availability": "Este app está em planejamento e ainda não está disponível para download. A descrição apresenta as funções previstas."
      },
      "pl": {
        "summary": "Gra zręcznościowa o dopasowywaniu bąbelków według kolorów i wzorów.",
        "overview": "Przed każdym strzałem plansza ma pokazywać następny bąbelek. Trafne umieszczenie go pozwoliłoby odczepić grupę i wiszące pod nią bąbelki.",
        "features": [
          "Celowanie i dopasowanie",
          "200 plansz kampanii",
          "Punktacja bez końca",
          "Bezpłatne funkcje i opcjonalne usunięcie banera"
        ],
        "availability": "Aplikacja jest w fazie planowania i nie można jej jeszcze pobrać. Opis przedstawia zamierzone funkcje."
      },
      "it": {
        "summary": "Un arcade per abbinare bolle contrassegnate da colori e motivi.",
        "overview": "Il tabellone mostrerebbe la prossima bolla prima di ogni tiro. Un buon posizionamento potrebbe staccare un gruppo e le bolle sospese sotto di esso.",
        "features": [
          "Mira e abbinamenti",
          "200 schemi di campagna",
          "Punteggio senza fine",
          "Funzioni gratuite e rimozione facoltativa del banner"
        ],
        "availability": "Questa app è in preparazione e non è ancora scaricabile. La descrizione presenta le funzioni previste."
      }
    },
    "playUrl": null,
    "productStage": "planned"
  },
  {
    "id": "pdf-redactor",
    "name": "PDF Redactor: Remove Content",
    "names": {
      "en": "PDF Redactor: Remove Content",
      "hu": "PDF – Biztonságos kitakarás",
      "de": "PDF-Inhalte schwärzen",
      "es": "Borrar contenido de PDF",
      "fr": "Effacer du contenu PDF",
      "pt-BR": "Remover conteúdo de PDF",
      "pl": "Usuwanie treści z PDF",
      "it": "Rimuovi contenuti dai PDF"
    },
    "status": "creating",
    "icon": "assets/icons/pdf-redactor.png?v=d8b3f5fda0c3",
    "copy": {
      "en": {
        "summary": "A planned tool for marking content to remove from a separate copy of a static PDF.",
        "overview": "The plan starts with checking whether a document can be processed. Redaction results would need independent testing before the app is released.",
        "features": [
          "Supported documents",
          "Marking areas",
          "Separate output",
          "Free features and optional banner removal"
        ],
        "availability": "This app is being planned and is not yet available to download. The description presents its intended functions."
      },
      "hu": {
        "summary": "Tervezett eszköz statikus PDF-ek kijelölt tartalmának eltávolításához, külön másolatban.",
        "overview": "Első lépésként az alkalmazás megvizsgálná, hogy feldolgozható-e a dokumentum. A kitakarás eredményét a kiadás előtt független vizsgálattal kell ellenőrizni.",
        "features": [
          "Támogatott dokumentumok",
          "Területek kijelölése",
          "Külön kimeneti fájl",
          "Minden funkció ingyenes, a banner eltávolítása választható"
        ],
        "availability": "Az alkalmazás tervezés alatt áll, még nem tölthető le. A bemutató a tervezett működését ismerteti."
      },
      "de": {
        "summary": "Ein geplantes Werkzeug, um Inhalte in einer separaten Kopie einer statischen PDF-Datei zu schwärzen.",
        "overview": "Zunächst soll geprüft werden, ob ein Dokument verarbeitet werden kann. Die Ergebnisse der Schwärzung müssen vor der Veröffentlichung unabhängig getestet werden.",
        "features": [
          "Unterstützte Dokumente",
          "Bereiche markieren",
          "Separate Ausgabedatei",
          "Alle Funktionen kostenlos, Banner optional entfernbar"
        ],
        "availability": "Diese App wird geplant und ist noch nicht zum Download verfügbar. Die Beschreibung erläutert ihre vorgesehenen Funktionen."
      },
      "es": {
        "summary": "Herramienta prevista para marcar contenido que se quiere eliminar de una copia independiente de un PDF estático.",
        "overview": "Primero se comprobaría si el documento se puede procesar. El resultado de la eliminación deberá someterse a pruebas independientes antes del lanzamiento.",
        "features": [
          "Documentos compatibles",
          "Selección de zonas",
          "Archivo de salida separado",
          "Funciones gratuitas y retirada opcional del banner"
        ],
        "availability": "Esta app está en preparación y aún no se puede descargar. La descripción explica las funciones previstas."
      },
      "fr": {
        "summary": "Un outil prévu pour marquer les éléments à retirer d’une copie distincte d’un PDF statique.",
        "overview": "La première étape consisterait à vérifier si le document peut être traité. Le résultat du caviardage devra faire l’objet de tests indépendants avant la sortie.",
        "features": [
          "Documents pris en charge",
          "Sélection de zones",
          "Fichier de sortie distinct",
          "Fonctions gratuites et retrait facultatif de la bannière"
        ],
        "availability": "Cette application est en préparation et ne peut pas encore être téléchargée. La description présente les fonctions prévues."
      },
      "pt-BR": {
        "summary": "Ferramenta planejada para marcar conteúdo a ser removido de uma cópia separada de um PDF estático.",
        "overview": "Primeiro seria verificado se o documento pode ser processado. O resultado da remoção precisará de testes independentes antes do lançamento.",
        "features": [
          "Documentos compatíveis",
          "Seleção de áreas",
          "Arquivo de saída separado",
          "Funções gratuitas e remoção opcional do banner"
        ],
        "availability": "Este app está em planejamento e ainda não está disponível para download. A descrição apresenta as funções previstas."
      },
      "pl": {
        "summary": "Planowane narzędzie do zaznaczania treści przeznaczonej do usunięcia z osobnej kopii statycznego pliku PDF.",
        "overview": "Najpierw aplikacja ma sprawdzać, czy dokument nadaje się do przetworzenia. Wynik usuwania treści wymaga niezależnych testów przed wydaniem.",
        "features": [
          "Obsługiwane dokumenty",
          "Zaznaczanie obszarów",
          "Osobny plik wynikowy",
          "Bezpłatne funkcje i opcjonalne usunięcie banera"
        ],
        "availability": "Aplikacja jest w fazie planowania i nie można jej jeszcze pobrać. Opis przedstawia zamierzone funkcje."
      },
      "it": {
        "summary": "Uno strumento previsto per segnare i contenuti da rimuovere da una copia separata di un PDF statico.",
        "overview": "Per prima cosa verrebbe verificato se il documento può essere elaborato. Il risultato della rimozione richiederà prove indipendenti prima del rilascio.",
        "features": [
          "Documenti supportati",
          "Selezione delle aree",
          "File di uscita separato",
          "Funzioni gratuite e rimozione facoltativa del banner"
        ],
        "availability": "Questa app è in preparazione e non è ancora scaricabile. La descrizione presenta le funzioni previste."
      }
    },
    "playUrl": null,
    "productStage": "planned"
  },
  {
    "id": "garden-planner",
    "name": "Garden Planner & Weather",
    "names": {
      "en": "Garden Planner & Weather",
      "hu": "Kerttervező és vetésforgó",
      "de": "Gartenplaner und Wetter",
      "es": "Plan del huerto y el tiempo",
      "fr": "Potager : planning et météo",
      "pt-BR": "Horta: planejamento e clima",
      "pl": "Plan ogrodu i pogoda",
      "it": "Pianifica l’orto e il meteo"
    },
    "status": "creating",
    "icon": "assets/icons/garden-planner.png?v=eb6f86b32695",
    "copy": {
      "en": {
        "summary": "A garden planner for beds, crop rotations and harvests across seasons.",
        "overview": "The planned garden map keeps track of what grew in each bed. Past plantings and harvest notes would help with the next season’s plan.",
        "features": [
          "Multi-year beds",
          "Harvest journal",
          "Weather and daily tasks",
          "Free features and optional banner removal"
        ],
        "availability": "This app is being planned and is not yet available to download. The description presents its intended functions."
      },
      "hu": {
        "summary": "Kerttervező az ágyások, a vetésforgó és több szezon termésének követésére.",
        "overview": "A tervezett kerttérképen látszana, melyik ágyásban mi termett. A korábbi ültetések és a szüreti feljegyzések segítenék a következő szezon megtervezését.",
        "features": [
          "Többéves ágyásterv",
          "Termésnapló",
          "Időjárás és napi teendők",
          "Minden funkció ingyenes, a banner eltávolítása választható"
        ],
        "availability": "Az alkalmazás tervezés alatt áll, még nem tölthető le. A bemutató a tervezett működését ismerteti."
      },
      "de": {
        "summary": "Ein Gartenplaner für Beete, Fruchtfolgen und Ernten über mehrere Saisons.",
        "overview": "Der geplante Gartenplan soll zeigen, was in welchem Beet gewachsen ist. Frühere Pflanzungen und Ernten würden bei der nächsten Planung helfen.",
        "features": [
          "Mehrjährige Beetplanung",
          "Erntetagebuch",
          "Wetter und tägliche Aufgaben",
          "Alle Funktionen kostenlos, Banner optional entfernbar"
        ],
        "availability": "Diese App wird geplant und ist noch nicht zum Download verfügbar. Die Beschreibung erläutert ihre vorgesehenen Funktionen."
      },
      "es": {
        "summary": "Un planificador de huerto para bancales, rotaciones y cosechas de varias temporadas.",
        "overview": "El plano previsto mostraría qué creció en cada bancal. Las plantaciones anteriores y las notas de cosecha ayudarían a preparar la siguiente temporada.",
        "features": [
          "Bancales a varios años",
          "Diario de cosechas",
          "Tiempo y tareas diarias",
          "Funciones gratuitas y retirada opcional del banner"
        ],
        "availability": "Esta app está en preparación y aún no se puede descargar. La descripción explica las funciones previstas."
      },
      "fr": {
        "summary": "Un carnet de potager pour les parcelles, la rotation des cultures et les récoltes de plusieurs saisons.",
        "overview": "Le plan prévu garderait la trace de ce qui a poussé dans chaque parcelle. Les cultures précédentes et les récoltes aideraient à préparer la saison suivante.",
        "features": [
          "Parcelles sur plusieurs années",
          "Journal des récoltes",
          "Météo et tâches du jour",
          "Fonctions gratuites et retrait facultatif de la bannière"
        ],
        "availability": "Cette application est en préparation et ne peut pas encore être téléchargée. La description présente les fonctions prévues."
      },
      "pt-BR": {
        "summary": "Um planejador de horta para canteiros, rotação de culturas e colheitas ao longo das safras.",
        "overview": "O mapa planejado mostraria o que cresceu em cada canteiro. Plantios anteriores e anotações da colheita ajudariam a preparar a próxima safra.",
        "features": [
          "Canteiros ao longo dos anos",
          "Diário da colheita",
          "Tempo e tarefas do dia",
          "Funções gratuitas e remoção opcional do banner"
        ],
        "availability": "Este app está em planejamento e ainda não está disponível para download. A descrição apresenta as funções previstas."
      },
      "pl": {
        "summary": "Planer ogrodu do śledzenia grządek, płodozmianu i zbiorów przez kolejne sezony.",
        "overview": "Plan ogrodu ma pokazywać, co rosło na każdej grządce. Poprzednie nasadzenia i zapiski o zbiorach pomogłyby przygotować następny sezon.",
        "features": [
          "Grządki na wiele lat",
          "Dziennik zbiorów",
          "Pogoda i zadania dnia",
          "Bezpłatne funkcje i opcjonalne usunięcie banera"
        ],
        "availability": "Aplikacja jest w fazie planowania i nie można jej jeszcze pobrać. Opis przedstawia zamierzone funkcje."
      },
      "it": {
        "summary": "Un’agenda per l’orto con aiuole, rotazioni e raccolti di più stagioni.",
        "overview": "La mappa prevista terrebbe traccia di ciò che è cresciuto in ogni aiuola. Gli impianti precedenti e le note sui raccolti aiuterebbero a preparare la stagione seguente.",
        "features": [
          "Aiuole su più anni",
          "Diario dei raccolti",
          "Meteo e attività giornaliere",
          "Funzioni gratuite e rimozione facoltativa del banner"
        ],
        "availability": "Questa app è in preparazione e non è ancora scaricabile. La descrizione presenta le funzioni previste."
      }
    },
    "playUrl": null,
    "productStage": "planned"
  },
  {
    "id": "dog-training",
    "name": "Dog Training & Progress",
    "names": {
      "en": "Dog Training & Progress",
      "hu": "Kutyakiképzés és trükkök",
      "de": "Hundetraining und Fortschritt",
      "es": "Adiestramiento canino",
      "fr": "Éducation et progrès du chien",
      "pt-BR": "Adestramento e evolução do cão",
      "pl": "Szkolenie psa i postępy",
      "it": "Addestramento del cane"
    },
    "status": "creating",
    "icon": "assets/icons/dog-training.png?v=3e1672d65ff8",
    "copy": {
      "en": {
        "summary": "Short, reward-based dog training lessons with a practice journal.",
        "overview": "The planned guide would help an owner choose a lesson, practise at the dog’s pace and record what happened for the next session.",
        "features": [
          "40 lessons in five topics",
          "Practice at your own pace",
          "Progress journal",
          "Free features and optional banner removal"
        ],
        "availability": "This app is being planned and is not yet available to download. The description presents its intended functions."
      },
      "hu": {
        "summary": "Rövid, jutalmazásra épülő kutyás leckék gyakorlási naplóval.",
        "overview": "A tervezett útmutatóval a gazdi leckét választhatna, a kutya tempójában gyakorolhatna, és feljegyezhetné a tapasztalatokat a következő alkalomra.",
        "features": [
          "40 lecke öt témában",
          "Gyakorlás saját tempóban",
          "Fejlődési napló",
          "Minden funkció ingyenes, a banner eltávolítása választható"
        ],
        "availability": "Az alkalmazás tervezés alatt áll, még nem tölthető le. A bemutató a tervezett működését ismerteti."
      },
      "de": {
        "summary": "Kurze Hundetrainingslektionen mit Belohnungen und einem Übungstagebuch.",
        "overview": "Der geplante Leitfaden soll bei der Lektionswahl helfen. Halter könnten im Tempo ihres Hundes üben und Beobachtungen für die nächste Einheit festhalten.",
        "features": [
          "40 Lektionen in fünf Themenbereichen",
          "Üben im eigenen Tempo",
          "Fortschrittstagebuch",
          "Alle Funktionen kostenlos, Banner optional entfernbar"
        ],
        "availability": "Diese App wird geplant und ist noch nicht zum Download verfügbar. Die Beschreibung erläutert ihre vorgesehenen Funktionen."
      },
      "es": {
        "summary": "Lecciones breves de adiestramiento canino con recompensas y un diario de práctica.",
        "overview": "La guía permitiría elegir una lección, practicar al ritmo del perro y anotar lo ocurrido para la sesión siguiente.",
        "features": [
          "40 lecciones en cinco temas",
          "Práctica al propio ritmo",
          "Diario de progreso",
          "Funciones gratuitas y retirada opcional del banner"
        ],
        "availability": "Esta app está en preparación y aún no se puede descargar. La descripción explica las funciones previstas."
      },
      "fr": {
        "summary": "De courtes leçons d’éducation canine par récompense, avec un carnet de pratique.",
        "overview": "Le guide prévu aiderait à choisir une leçon, à travailler au rythme du chien et à noter les observations pour la prochaine séance.",
        "features": [
          "40 leçons en cinq thèmes",
          "Pratique à son rythme",
          "Carnet de progression",
          "Fonctions gratuites et retrait facultatif de la bannière"
        ],
        "availability": "Cette application est en préparation et ne peut pas encore être téléchargée. La description présente les fonctions prévues."
      },
      "pt-BR": {
        "summary": "Lições curtas de adestramento com recompensas e um diário de prática.",
        "overview": "O guia planejado ajudaria o tutor a escolher uma lição, praticar no ritmo do cão e anotar o que aconteceu para a próxima sessão.",
        "features": [
          "40 lições em cinco temas",
          "Prática no próprio ritmo",
          "Diário de progresso",
          "Funções gratuitas e remoção opcional do banner"
        ],
        "availability": "Este app está em planejamento e ainda não está disponível para download. A descrição apresenta as funções previstas."
      },
      "pl": {
        "summary": "Krótkie lekcje szkolenia psa oparte na nagradzaniu, z dziennikiem ćwiczeń.",
        "overview": "Planowany poradnik pomógłby wybrać lekcję, ćwiczyć w tempie psa i zanotować obserwacje na następne spotkanie.",
        "features": [
          "40 lekcji w pięciu grupach tematycznych",
          "Ćwiczenia we własnym tempie",
          "Dziennik postępów",
          "Bezpłatne funkcje i opcjonalne usunięcie banera"
        ],
        "availability": "Aplikacja jest w fazie planowania i nie można jej jeszcze pobrać. Opis przedstawia zamierzone funkcje."
      },
      "it": {
        "summary": "Brevi lezioni di educazione cinofila basate sui premi, con un diario di pratica.",
        "overview": "La guida prevista aiuterebbe a scegliere una lezione, esercitarsi al ritmo del cane e annotare quanto accaduto per la sessione successiva.",
        "features": [
          "40 lezioni in cinque temi",
          "Pratica al proprio ritmo",
          "Diario dei progressi",
          "Funzioni gratuite e rimozione facoltativa del banner"
        ],
        "availability": "Questa app è in preparazione e non è ancora scaricabile. La descrizione presenta le funzioni previste."
      }
    },
    "playUrl": null,
    "productStage": "planned"
  },
  {
    "id": "health-diary",
    "name": "Health Diary: BP, Sugar & Meds",
    "names": {
      "en": "Health Diary: BP, Sugar & Meds",
      "hu": "Egészségnapló",
      "de": "Gesundheitstagebuch",
      "es": "Diario de salud",
      "fr": "Carnet de santé",
      "pt-BR": "Diário de saúde",
      "pl": "Dziennik zdrowia",
      "it": "Diario della salute"
    },
    "status": "creating",
    "icon": "assets/icons/health-diary.png?v=32360f2cac0a",
    "copy": {
      "en": {
        "summary": "A personal diary for blood pressure, blood sugar and medication records.",
        "overview": "The planned diary would record measurements and medication times entered by the user. It is intended for record keeping and would neither diagnose conditions nor calculate doses.",
        "features": [
          "Three separate logs",
          "Free 30-day chart and PDF",
          "Access to original entries",
          "Ad-free diary with optional Pro"
        ],
        "availability": "This app is being planned and is not yet available to download. The description presents its intended functions."
      },
      "hu": {
        "summary": "Saját napló vérnyomásmérések, vércukorértékek és gyógyszerbevételek feljegyzéséhez.",
        "overview": "A tervezett napló a felhasználó által megadott méréseket és gyógyszerbevételi időpontokat rögzítené. Naplózásra szolgálna, diagnózis felállítására és gyógyszeradag kiszámítására nem.",
        "features": [
          "Három külön napló",
          "Ingyenes 30 napos grafikon és PDF",
          "Hozzáférés az eredeti bejegyzésekhez",
          "Reklámmentes napló választható Pro bővítéssel"
        ],
        "availability": "Az alkalmazás tervezés alatt áll, még nem tölthető le. A bemutató a tervezett működését ismerteti."
      },
      "de": {
        "summary": "Ein persönliches Tagebuch für Blutdruck, Blutzucker und Medikamenteneinnahmen.",
        "overview": "Das geplante Tagebuch würde selbst eingegebene Messwerte und Einnahmezeiten festhalten. Es dient der Dokumentation und soll weder Diagnosen stellen noch Dosierungen berechnen.",
        "features": [
          "Drei getrennte Protokolle",
          "Kostenloses 30-Tage-Diagramm und PDF",
          "Zugang zu Originaleinträgen",
          "Werbefreies Tagebuch mit optionaler Pro-Erweiterung"
        ],
        "availability": "Diese App wird geplant und ist noch nicht zum Download verfügbar. Die Beschreibung erläutert ihre vorgesehenen Funktionen."
      },
      "es": {
        "summary": "Un diario personal para anotar la presión arterial, la glucemia y la toma de medicamentos.",
        "overview": "El diario registraría mediciones y horarios introducidos por el usuario. Su finalidad sería llevar un registro, sin diagnosticar enfermedades ni calcular dosis.",
        "features": [
          "Tres registros separados",
          "Gráfico y PDF gratuitos de 30 días",
          "Acceso a las anotaciones originales",
          "Diario sin anuncios con Pro opcional"
        ],
        "availability": "Esta app está en preparación y aún no se puede descargar. La descripción explica las funciones previstas."
      },
      "fr": {
        "summary": "Un carnet personnel pour la tension artérielle, la glycémie et les prises de médicaments.",
        "overview": "Le carnet prévu consignerait les mesures et les horaires saisis par la personne. Il servirait au suivi des notes, sans poser de diagnostic ni calculer de dose.",
        "features": [
          "Trois journaux distincts",
          "Graphique et PDF gratuits sur 30 jours",
          "Accès aux entrées d’origine",
          "Carnet sans publicité avec option Pro"
        ],
        "availability": "Cette application est en préparation et ne peut pas encore être téléchargée. La description présente les fonctions prévues."
      },
      "pt-BR": {
        "summary": "Um diário pessoal para anotar pressão arterial, glicemia e uso de medicamentos.",
        "overview": "O diário planejado registraria medições e horários informados pela própria pessoa. Serviria para manter registros, sem diagnosticar doenças nem calcular doses.",
        "features": [
          "Três registros separados",
          "Gráfico e PDF gratuitos de 30 dias",
          "Acesso aos registros originais",
          "Diário sem anúncios com Pro opcional"
        ],
        "availability": "Este app está em planejamento e ainda não está disponível para download. A descrição apresenta as funções previstas."
      },
      "pl": {
        "summary": "Osobisty dziennik do zapisywania ciśnienia, poziomu cukru i przyjmowania leków.",
        "overview": "Planowany dziennik miałby rejestrować pomiary i godziny przyjęcia leków podane przez użytkownika. Służyłby do zapisu, bez stawiania diagnoz i obliczania dawek.",
        "features": [
          "Trzy osobne dzienniki",
          "Bezpłatny wykres i PDF z 30 dni",
          "Dostęp do pierwotnych wpisów",
          "Dziennik bez reklam z opcjonalnym Pro"
        ],
        "availability": "Aplikacja jest w fazie planowania i nie można jej jeszcze pobrać. Opis przedstawia zamierzone funkcje."
      },
      "it": {
        "summary": "Un diario personale per registrare pressione arteriosa, glicemia e assunzione di farmaci.",
        "overview": "Il diario previsto registrerebbe misurazioni e orari inseriti dalla persona. Servirebbe a tenere traccia dei dati, senza formulare diagnosi o calcolare dosi.",
        "features": [
          "Tre registri separati",
          "Grafico e PDF gratuiti di 30 giorni",
          "Accesso alle registrazioni originali",
          "Diario senza pubblicità con Pro facoltativo"
        ],
        "availability": "Questa app è in preparazione e non è ancora scaricabile. La descrizione presenta le funzioni previste."
      }
    },
    "playUrl": null,
    "productStage": "planned"
  },
  {
    "id": "arrow-exit",
    "name": "Arrow Exit: Logic Puzzle",
    "names": {
      "en": "Arrow Exit: Logic Puzzle",
      "hu": "Nyíllabirintus – Fejtörő",
      "de": "Pfeillabyrinth: Logikrätsel",
      "es": "Laberinto de flechas",
      "fr": "Labyrinthe de flèches",
      "pt-BR": "Labirinto de setas",
      "pl": "Labirynt strzałek",
      "it": "Labirinto di frecce"
    },
    "status": "creating",
    "icon": "assets/icons/arrow-exit.png?v=cdf06a387f87",
    "copy": {
      "en": {
        "summary": "A logic puzzle about finding the order in which arrows can leave a crowded board.",
        "overview": "Each arrow’s head points towards its exit. The planned puzzle asks which path is clear now and which will open after another arrow leaves.",
        "features": [
          "Straight exits",
          "Blocked paths",
          "500 puzzles",
          "Free features and optional banner removal"
        ],
        "availability": "This app is being planned and is not yet available to download. The description presents its intended functions."
      },
      "hu": {
        "summary": "Logikai fejtörő, amelyben a nyilak távozási sorrendjét kell megtalálni egy zsúfolt táblán.",
        "overview": "Minden nyíl hegye a saját kijárata felé mutat. A tervezett feladatban fel kell ismerni, melyik út szabad, és melyik nyílik meg egy másik nyíl távozása után.",
        "features": [
          "Egyenes kijutás",
          "Elzárt útvonalak",
          "500 feladvány",
          "Minden funkció ingyenes, a banner eltávolítása választható"
        ],
        "availability": "Az alkalmazás tervezés alatt áll, még nem tölthető le. A bemutató a tervezett működését ismerteti."
      },
      "de": {
        "summary": "Ein Logikrätsel über die Reihenfolge, in der Pfeile ein dichtes Feld verlassen können.",
        "overview": "Jede Pfeilspitze weist zum eigenen Ausgang. Gesucht wäre ein freier Weg oder ein Pfeil, dessen Entfernung einen anderen Weg öffnet.",
        "features": [
          "Gerade Ausgänge",
          "Blockierte Wege",
          "500 Rätsel",
          "Alle Funktionen kostenlos, Banner optional entfernbar"
        ],
        "availability": "Diese App wird geplant und ist noch nicht zum Download verfügbar. Die Beschreibung erläutert ihre vorgesehenen Funktionen."
      },
      "es": {
        "summary": "Un puzle de lógica para descubrir en qué orden pueden salir las flechas de un tablero lleno.",
        "overview": "La punta de cada flecha indica su salida. Habría que distinguir los caminos libres de los que se abren al retirar otra flecha.",
        "features": [
          "Salidas rectas",
          "Caminos bloqueados",
          "500 puzles",
          "Funciones gratuitas y retirada opcional del banner"
        ],
        "availability": "Esta app está en preparación y aún no se puede descargar. La descripción explica las funciones previstas."
      },
      "fr": {
        "summary": "Un jeu de logique pour trouver dans quel ordre des flèches peuvent quitter un plateau encombré.",
        "overview": "Chaque pointe indique la direction de sortie. Il faudrait repérer les passages libres et ceux qu’une autre flèche peut dégager.",
        "features": [
          "Sorties en ligne droite",
          "Passages bloqués",
          "500 énigmes",
          "Fonctions gratuites et retrait facultatif de la bannière"
        ],
        "availability": "Cette application est en préparation et ne peut pas encore être téléchargée. La description présente les fonctions prévues."
      },
      "pt-BR": {
        "summary": "Um quebra-cabeça de lógica para descobrir a ordem de saída das setas em um tabuleiro cheio.",
        "overview": "A ponta de cada seta indica a saída. Seria preciso distinguir os caminhos livres daqueles que se abrem quando outra seta sai.",
        "features": [
          "Saídas em linha reta",
          "Caminhos bloqueados",
          "500 desafios",
          "Funções gratuitas e remoção opcional do banner"
        ],
        "availability": "Este app está em planejamento e ainda não está disponível para download. A descrição apresenta as funções previstas."
      },
      "pl": {
        "summary": "Łamigłówka logiczna o kolejności, w jakiej strzałki mogą opuścić zatłoczoną planszę.",
        "overview": "Grot każdej strzałki wskazuje jej wyjście. Trzeba rozpoznać wolne drogi i te, które otworzą się po usunięciu innej strzałki.",
        "features": [
          "Wyjście na wprost",
          "Zablokowane drogi",
          "500 zagadek",
          "Bezpłatne funkcje i opcjonalne usunięcie banera"
        ],
        "availability": "Aplikacja jest w fazie planowania i nie można jej jeszcze pobrać. Opis przedstawia zamierzone funkcje."
      },
      "it": {
        "summary": "Un rompicapo logico per trovare l’ordine in cui le frecce possono uscire da un tabellone affollato.",
        "overview": "La punta di ogni freccia indica l’uscita. Occorrerebbe riconoscere i passaggi liberi e quelli che si aprono rimuovendo un’altra freccia.",
        "features": [
          "Uscite in linea retta",
          "Percorsi bloccati",
          "500 rompicapi",
          "Funzioni gratuite e rimozione facoltativa del banner"
        ],
        "availability": "Questa app è in preparazione e non è ancora scaricabile. La descrizione presenta le funzioni previste."
      }
    },
    "playUrl": null,
    "productStage": "planned"
  },
  {
    "id": "ring-unlock",
    "name": "Ring Unlock: Logic Puzzle",
    "names": {
      "en": "Ring Unlock: Logic Puzzle",
      "hu": "Gyűrűforgató – Fejtörő",
      "de": "Ringe lösen: Logikrätsel",
      "es": "Libera los anillos",
      "fr": "Démêle les anneaux",
      "pt-BR": "Solte os anéis",
      "pl": "Uwolnij pierścienie",
      "it": "Libera gli anelli"
    },
    "status": "creating",
    "icon": "assets/icons/ring-unlock.png?v=09e0ad7e7ef8",
    "copy": {
      "en": {
        "summary": "A logic puzzle about rotating interlocked rings until they can be lifted free.",
        "overview": "The planned board shows the gaps and connecting points of each ring. A rotation would line up an opening, while a separate action would lift the ring.",
        "features": [
          "Aligning gaps",
          "Lifting a ring",
          "500 puzzles with up to ten rings",
          "Free features and optional banner removal"
        ],
        "availability": "This app is being planned and is not yet available to download. The description presents its intended functions."
      },
      "hu": {
        "summary": "Logikai fejtörő, amelyben összekapcsolt gyűrűket kell elforgatni, majd kiemelni.",
        "overview": "A tervezett táblán látszanak a rések és a kapcsolópontok. A forgatás beállítaná a nyílást, majd külön mozdulattal lehetne kiemelni a gyűrűt.",
        "features": [
          "A rések beállítása",
          "Gyűrű kiemelése",
          "500 feladvány, legfeljebb tíz gyűrűvel",
          "Minden funkció ingyenes, a banner eltávolítása választható"
        ],
        "availability": "Az alkalmazás tervezés alatt áll, még nem tölthető le. A bemutató a tervezett működését ismerteti."
      },
      "de": {
        "summary": "Ein Logikrätsel, bei dem sich verschlungene Ringe durch Drehen und Herausheben lösen lassen.",
        "overview": "Das geplante Feld zeigt Lücken und Verbindungspunkte. Eine Drehung würde eine Öffnung ausrichten, ein eigener Schritt den Ring herausheben.",
        "features": [
          "Lücken ausrichten",
          "Einen Ring herausheben",
          "500 Rätsel mit bis zu zehn Ringen",
          "Alle Funktionen kostenlos, Banner optional entfernbar"
        ],
        "availability": "Diese App wird geplant und ist noch nicht zum Download verfügbar. Die Beschreibung erläutert ihre vorgesehenen Funktionen."
      },
      "es": {
        "summary": "Un puzle de lógica para girar anillos entrelazados hasta poder extraerlos.",
        "overview": "El tablero mostraría las aberturas y los puntos de unión. Un giro alinearía la abertura y otra acción extraería el anillo.",
        "features": [
          "Alinear aberturas",
          "Extraer un anillo",
          "500 puzles de hasta diez anillos",
          "Funciones gratuitas y retirada opcional del banner"
        ],
        "availability": "Esta app está en preparación y aún no se puede descargar. La descripción explica las funciones previstas."
      },
      "fr": {
        "summary": "Un jeu de logique où l’on tourne des anneaux imbriqués pour pouvoir les retirer.",
        "overview": "Le plateau montrerait les ouvertures et les points de liaison. Une rotation alignerait l’ouverture et une action distincte retirerait l’anneau.",
        "features": [
          "Aligner les ouvertures",
          "Retirer un anneau",
          "500 énigmes jusqu’à dix anneaux",
          "Fonctions gratuites et retrait facultatif de la bannière"
        ],
        "availability": "Cette application est en préparation et ne peut pas encore être téléchargée. La description présente les fonctions prévues."
      },
      "pt-BR": {
        "summary": "Um quebra-cabeça de lógica para girar anéis entrelaçados até conseguir retirá-los.",
        "overview": "O tabuleiro mostraria as aberturas e os pontos de conexão. Um giro alinharia a abertura e uma ação separada retiraria o anel.",
        "features": [
          "Alinhamento das aberturas",
          "Retirada de um anel",
          "500 desafios com até dez anéis",
          "Funções gratuitas e remoção opcional do banner"
        ],
        "availability": "Este app está em planejamento e ainda não está disponível para download. A descrição apresenta as funções previstas."
      },
      "pl": {
        "summary": "Łamigłówka logiczna o obracaniu splecionych pierścieni tak, aby można było je wyjąć.",
        "overview": "Plansza ma pokazywać szczeliny i punkty połączenia. Obrót ustawiałby szczelinę, a osobna czynność wyjmowałaby pierścień.",
        "features": [
          "Ustawianie szczelin",
          "Wyjmowanie pierścienia",
          "500 zagadek z maksymalnie dziesięcioma pierścieniami",
          "Bezpłatne funkcje i opcjonalne usunięcie banera"
        ],
        "availability": "Aplikacja jest w fazie planowania i nie można jej jeszcze pobrać. Opis przedstawia zamierzone funkcje."
      },
      "it": {
        "summary": "Un rompicapo logico per ruotare anelli intrecciati finché sia possibile sfilarli.",
        "overview": "Il tabellone mostrerebbe aperture e punti di collegamento. Una rotazione allineerebbe l’apertura, mentre un’azione separata solleverebbe l’anello.",
        "features": [
          "Allineare le aperture",
          "Sfilare un anello",
          "500 rompicapi con un massimo di dieci anelli",
          "Funzioni gratuite e rimozione facoltativa del banner"
        ],
        "availability": "Questa app è in preparazione e non è ancora scaricabile. La descrizione presenta le funzioni previste."
      }
    },
    "playUrl": null,
    "productStage": "planned"
  },
  {
    "id": "mini-games-2",
    "name": "Mini Games 2",
    "names": {
      "en": "Mini Games 2",
      "hu": "Minijátékok 2",
      "de": "Minispiele 2",
      "es": "Minijuegos 2",
      "fr": "Mini-jeux 2",
      "pt-BR": "Minijogos 2",
      "pl": "Minigry 2",
      "it": "Minigiochi 2"
    },
    "status": "creating",
    "icon": "assets/icons/mini-games-2.png?v=46439d8272d0",
    "copy": {
      "en": {
        "summary": "Nine logic games in one collection, each with its own saved progress.",
        "overview": "The planned collection lets a player switch puzzles and pick up each game where it was left. Seven games would use fixed boards and two would generate new rounds locally.",
        "features": [
          "Six sets of 500 boards",
          "100 peg solitaire boards",
          "Code breaking and memory pairs",
          "Free features and optional banner removal"
        ],
        "availability": "This app is being planned and is not yet available to download. The description presents its intended functions."
      },
      "hu": {
        "summary": "Kilenc logikai játék egy gyűjteményben, játékonként külön mentett haladással.",
        "overview": "A tervezett gyűjteményben a játékos válthatna a feladatok között, és mindegyiket ott folytathatná, ahol abbahagyta. Hét játéknak rögzített pályái lennének, kettő helyben állítana elő új meneteket.",
        "features": [
          "Hat, egyenként 500 pályás készlet",
          "100 Peg Solitaire-feladvány",
          "Színkód-fejtörő és Memóriapárok",
          "Minden funkció ingyenes, a banner eltávolítása választható"
        ],
        "availability": "Az alkalmazás tervezés alatt áll, még nem tölthető le. A bemutató a tervezett működését ismerteti."
      },
      "de": {
        "summary": "Neun Logikspiele in einer Sammlung mit jeweils eigenem Spielstand.",
        "overview": "Beim Wechsel zwischen Rätseln soll jedes Spiel an seiner letzten Stelle fortgesetzt werden können. Sieben Spiele hätten feste Felder, zwei würden neue Runden auf dem Gerät erzeugen.",
        "features": [
          "Sechs Reihen mit je 500 Feldern",
          "100 Solitärrätsel mit Stiften",
          "Codes knacken und Paare finden",
          "Alle Funktionen kostenlos, Banner optional entfernbar"
        ],
        "availability": "Diese App wird geplant und ist noch nicht zum Download verfügbar. Die Beschreibung erläutert ihre vorgesehenen Funktionen."
      },
      "es": {
        "summary": "Nueve juegos de lógica en una colección con progreso independiente para cada uno.",
        "overview": "Se podría cambiar de puzle y reanudar cada juego donde se dejó. Siete juegos tendrían tableros fijos y dos generarían rondas en el dispositivo.",
        "features": [
          "Seis colecciones de 500 tableros",
          "100 tableros de solitario de clavijas",
          "Descifrar códigos y encontrar parejas",
          "Funciones gratuitas y retirada opcional del banner"
        ],
        "availability": "Esta app está en preparación y aún no se puede descargar. La descripción explica las funciones previstas."
      },
      "fr": {
        "summary": "Neuf jeux de logique dans une collection, chacun avec sa propre progression.",
        "overview": "On pourrait passer d’une énigme à l’autre puis reprendre chaque jeu où on l’a laissé. Sept jeux auraient des grilles fixes et deux créeraient leurs manches sur l’appareil.",
        "features": [
          "Six séries de 500 grilles",
          "100 grilles de solitaire à pions",
          "Codes secrets et paires à retrouver",
          "Fonctions gratuites et retrait facultatif de la bannière"
        ],
        "availability": "Cette application est en préparation et ne peut pas encore être téléchargée. La description présente les fonctions prévues."
      },
      "pt-BR": {
        "summary": "Nove jogos de lógica em uma coleção, cada um com progresso próprio.",
        "overview": "Seria possível trocar de desafio e retomar cada jogo de onde parou. Sete jogos teriam tabuleiros fixos e dois gerariam novas rodadas no aparelho.",
        "features": [
          "Seis conjuntos com 500 tabuleiros",
          "100 tabuleiros de resta um",
          "Código secreto e jogo da memória",
          "Funções gratuitas e remoção opcional do banner"
        ],
        "availability": "Este app está em planejamento e ainda não está disponível para download. A descrição apresenta as funções previstas."
      },
      "pl": {
        "summary": "Dziewięć gier logicznych w jednym zbiorze, każda z osobnym zapisem postępów.",
        "overview": "Można byłoby zmieniać zagadki i wracać do każdej gry w miejscu przerwania. Siedem gier miałoby stałe plansze, a dwie generowałyby rundy na urządzeniu.",
        "features": [
          "Sześć zestawów po 500 plansz",
          "100 plansz samotnika",
          "Łamanie kodu i dobieranie par",
          "Bezpłatne funkcje i opcjonalne usunięcie banera"
        ],
        "availability": "Aplikacja jest w fazie planowania i nie można jej jeszcze pobrać. Opis przedstawia zamierzone funkcje."
      },
      "it": {
        "summary": "Nove giochi di logica in una raccolta, ciascuno con progressi salvati separatamente.",
        "overview": "Si potrebbe cambiare rompicapo e riprendere ogni gioco dal punto lasciato. Sette giochi avrebbero schemi fissi e due genererebbero nuove partite sul dispositivo.",
        "features": [
          "Sei raccolte da 500 schemi",
          "100 schemi di solitario con pedine",
          "Codice segreto e coppie di memoria",
          "Funzioni gratuite e rimozione facoltativa del banner"
        ],
        "availability": "Questa app è in preparazione e non è ancora scaricabile. La descrizione presenta le funzioni previste."
      }
    },
    "playUrl": null,
    "productStage": "planned"
  }
];

for (const app of portfolioApps) {
  if (!APP_STATUSES.includes(app.status)) throw new Error(`Invalid app status: ${app.id}`);
  if (app.playUrl !== null && !isPlayStoreUrl(app.playUrl)) throw new Error(`Invalid Play URL: ${app.id}`);
  for (const lang of L) {
    const copy = app.copy[lang];
    if (!copy?.summary || !copy.overview || copy.features.length !== 4 || copy.features.some(v => !v)) {
      throw new Error(`Missing app translation: ${app.id}/${lang}`);
    }
  }
  apps.push(app);
}
setLanguage(document.getElementById('languageSelect').value);
