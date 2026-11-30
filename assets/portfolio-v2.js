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
        "summary": "Use the stopwatch to time a run or keep separate countdowns for dinner. When the pasta and the sauce need different cooking times, you can keep track of both."
      },
      "hu": {
        "summary": "Futásnál stopperrel mérheted a köridődet, főzésnél pedig külön időzítőt indíthatsz a tésztának és a szósznak. Így akkor is látod, mennyi idő van hátra, ha egyszerre több dolog készül."
      },
      "de": {
        "summary": "Beim Laufen misst du mit der Stoppuhr deine Rundenzeit. Beim Kochen kannst du für Nudeln und Soße getrennte Timer stellen und siehst, wie lange beides noch braucht."
      },
      "es": {
        "summary": "Usa el cronómetro para medir una vuelta al correr. En la cocina puedes poner un temporizador para la pasta y otro para la salsa y ver cuánto le queda a cada una."
      },
      "fr": {
        "summary": "Chronométrez un tour de piste ou lancez des minuteurs en cuisine. Si les pâtes et la sauce ont des temps de cuisson différents, vous voyez le temps de cuisson restant pour chacune."
      },
      "pt-BR": {
        "summary": "Marque o tempo de uma volta na corrida ou use os temporizadores na cozinha. Se o macarrão e o molho têm tempos de preparo diferentes, dá para acompanhar os dois."
      },
      "pl": {
        "summary": "Stoperem zmierzysz czas okrążenia podczas biegu. W kuchni możesz nastawić osobne minutniki na makaron i sos, żeby wiedzieć, ile czasu potrzebuje każde z nich."
      },
      "it": {
        "summary": "Con il cronometro puoi misurare il tempo di un giro di corsa. In cucina puoi impostare due timer per la pasta e il sugo e vedere quanto manca per ciascuno."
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
        "summary": "Halving a recipe is easier when you can work directly with fractions. You can also follow the calculation step by step to see how you got the answer."
      },
      "hu": {
        "summary": "Ha egy süteményből fél adagot készítesz, a receptben szereplő törtekkel közvetlenül számolhatsz. A levezetést is megnézheted, ha kíváncsi vagy, hogyan jött ki az eredmény."
      },
      "de": {
        "summary": "Beim Halbieren eines Backrezepts kannst du direkt mit den Brüchen aus dem Rezept rechnen. Am Rechenweg siehst du, wie das Ergebnis zustande kommt."
      },
      "es": {
        "summary": "Si quieres preparar la mitad de una receta, puedes calcular con las fracciones tal como aparecen. También puedes seguir la operación paso a paso para entender el resultado."
      },
      "fr": {
        "summary": "Pour diviser une recette en deux, calculez directement avec les fractions qu’elle contient. Vous pouvez aussi suivre le calcul pas à pas pour comprendre le résultat."
      },
      "pt-BR": {
        "summary": "Para fazer meia receita de bolo, você pode calcular diretamente com as frações da receita. Também dá para acompanhar a conta passo a passo e entender o resultado."
      },
      "pl": {
        "summary": "Gdy pieczesz ciasto z połowy porcji, możesz liczyć bezpośrednio na ułamkach z przepisu. Kolejne kroki obliczenia pokażą, skąd wziął się wynik."
      },
      "it": {
        "summary": "Se vuoi preparare metà dose di un dolce, puoi fare i conti direttamente con le frazioni della ricetta. Puoi anche seguire i passaggi per capire come si arriva al risultato."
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
        "summary": "When did you last change the water filter or water the plants? Keep a record of recurring chores so you can see how long it’s been and when they’re due again."
      },
      "hu": {
        "summary": "Mikor cserélted ki a vízszűrőt, vagy mikor locsoltál utoljára? A visszatérő teendőknél láthatod, mennyi idő telt el az utolsó alkalom óta, és mikor esedékes a következő."
      },
      "de": {
        "summary": "Wann hast du zuletzt den Wasserfilter gewechselt oder die Pflanzen gegossen? Halte wiederkehrende Aufgaben fest, damit du siehst, wie lange sie zurückliegen und wann sie wieder anstehen."
      },
      "es": {
        "summary": "¿Cuándo cambiaste el filtro de agua o regaste las plantas por última vez? Anota las tareas que se repiten para ver cuánto tiempo ha pasado y cuándo toca hacerlas de nuevo."
      },
      "fr": {
        "summary": "Quand avez-vous changé le filtre à eau ou arrosé les plantes pour la dernière fois ? Notez ces tâches récurrentes pour savoir depuis combien de temps elles ont été faites et quand les refaire."
      },
      "pt-BR": {
        "summary": "Quando foi a última vez que você trocou o filtro de água ou regou as plantas? Anote as tarefas recorrentes para ver quanto tempo passou e quando será preciso repeti-las."
      },
      "pl": {
        "summary": "Kiedy ostatnio udało ci się wymienić filtr do wody albo podlać rośliny? Zapisuj powtarzające się czynności, żeby wiedzieć, ile czasu minęło i kiedy trzeba je powtórzyć."
      },
      "it": {
        "summary": "Quando hai cambiato il filtro dell’acqua o annaffiato le piante l’ultima volta? Annota le faccende ricorrenti per vedere quanto tempo è passato e quando sarà ora di rifarle."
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
        "summary": "Use your room measurements to estimate how much paint or tile you’ll need. Use the estimate to put together a shopping list before heading to the store."
      },
      "hu": {
        "summary": "Festéshez vagy csempézéshez a szoba méretei alapján megbecsülheted, mennyi anyag kell. A becslésből összeállíthatod a bevásárlólistát, mielőtt elindulsz a boltba."
      },
      "de": {
        "summary": "Schätze anhand der Raummaße, wie viel Farbe oder wie viele Fliesen du brauchst. Daraus kannst du vor dem Besuch im Baumarkt eine Einkaufsliste zusammenstellen."
      },
      "es": {
        "summary": "A partir de las medidas de la habitación puedes estimar cuánta pintura o cuántos azulejos necesitas. Con esa estimación puedes preparar la lista de la compra antes de ir a la tienda."
      },
      "fr": {
        "summary": "À partir des dimensions de la pièce, estimez la quantité de peinture ou de carrelage nécessaire. Vous pouvez ainsi préparer votre liste de courses avant d’aller au magasin de bricolage."
      },
      "pt-BR": {
        "summary": "Use as medidas do cômodo para estimar a quantidade de tinta ou de piso necessária. Com a estimativa, você pode montar a lista de compras antes de ir à loja de materiais de construção."
      },
      "pl": {
        "summary": "Na podstawie wymiarów pomieszczenia oszacujesz, ile farby lub płytek potrzeba do remontu. Zanim pójdziesz do sklepu budowlanego, możesz na tej podstawie przygotować listę zakupów."
      },
      "it": {
        "summary": "Dalle misure della stanza puoi stimare quanta vernice o quante piastrelle servono. La stima ti aiuta a preparare la lista della spesa prima di andare in negozio."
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
        "summary": "Check whether a shelf is level or a post is upright with your phone. On a sloping surface you can also see how steep the tilt is."
      },
      "hu": {
        "summary": "Polc felszerelésekor a telefonoddal ellenőrizheted a vízszintet, egy oszlopnál pedig a függőlegest. Ferde felületen azt is láthatod, mekkora a dőlés."
      },
      "de": {
        "summary": "Mit dem Handy prüfst du, ob ein Regal waagerecht hängt oder ein Pfosten senkrecht steht. Bei einer schrägen Fläche kannst du auch die Neigung ablesen."
      },
      "es": {
        "summary": "Comprueba con el móvil si una balda está nivelada o si un poste está vertical. En una superficie inclinada también puedes ver el ángulo de inclinación."
      },
      "fr": {
        "summary": "Vérifiez avec votre téléphone si une étagère est de niveau ou si un poteau est d’aplomb. Sur une surface en pente, vous pouvez aussi en mesurer l’inclinaison."
      },
      "pt-BR": {
        "summary": "Use o celular para conferir se uma prateleira está nivelada ou se um poste está no prumo. Em uma superfície inclinada, você também pode ver o ângulo da inclinação."
      },
      "pl": {
        "summary": "Telefonem sprawdzisz, czy półka wisi poziomo, a słupek stoi pionowo. Na pochyłej powierzchni możesz też odczytać kąt nachylenia."
      },
      "it": {
        "summary": "Con il telefono puoi verificare se una mensola è in piano o un palo è a piombo. Su una superficie inclinata puoi anche leggere l’angolo di pendenza."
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
        "summary": "Measure the length of a screw or another small object with the on-screen ruler. For sketches or craft projects, the phone also doubles as a protractor."
      },
      "hu": {
        "summary": "Egy csavar vagy más apró tárgy hosszát a képernyőn megjelenő vonalzóhoz mérheted. Rajzolásnál vagy barkácsolásnál szögmérőként is használhatod a telefont."
      },
      "de": {
        "summary": "Miss die Länge einer Schraube oder eines anderen kleinen Gegenstands am Bildschirmlineal. Beim Zeichnen oder Basteln dient das Handy auch als Winkelmesser."
      },
      "es": {
        "summary": "Mide un tornillo u otro objeto pequeño con la regla de la pantalla. Para dibujar o hacer manualidades, el móvil también sirve de transportador de ángulos."
      },
      "fr": {
        "summary": "Mesurez une vis ou un autre petit objet avec la règle à l’écran. Pour le dessin ou le bricolage, votre téléphone peut aussi servir de rapporteur."
      },
      "pt-BR": {
        "summary": "Meça um parafuso ou outro objeto pequeno com a régua na tela. Para desenhar ou fazer trabalhos manuais, o celular também serve como transferidor."
      },
      "pl": {
        "summary": "Długość śruby lub innego drobnego przedmiotu zmierzysz linijką na ekranie. Podczas rysowania lub majsterkowania telefon może też posłużyć jako kątomierz."
      },
      "it": {
        "summary": "Misura una vite o un altro piccolo oggetto con il righello sullo schermo. Per un disegno o un lavoretto puoi usare il telefono anche come goniometro."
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
        "summary": "How much quieter does a room get when you close the window? Use the phone’s microphone to estimate the noise level and see how it changes over time."
      },
      "hu": {
        "summary": "Mennyivel lesz csendesebb a szoba, ha becsukod az ablakot? A telefon mikrofonjával megbecsülheted a zajszintet, és láthatod, hogyan változik az idő múlásával."
      },
      "de": {
        "summary": "Wie viel leiser wird es im Zimmer, wenn du das Fenster schließt? Mit dem Handymikrofon schätzt du den Geräuschpegel und siehst, wie er sich mit der Zeit verändert."
      },
      "es": {
        "summary": "¿Cuánto baja el ruido de la habitación al cerrar la ventana? Con el micrófono del móvil puedes estimar el nivel de ruido y ver cómo cambia con el tiempo."
      },
      "fr": {
        "summary": "De combien le bruit diminue-t-il quand vous fermez la fenêtre ? Le micro du téléphone permet d’estimer le niveau sonore de la pièce et de suivre son évolution."
      },
      "pt-BR": {
        "summary": "Quanto o barulho do quarto diminui quando você fecha a janela? Use o microfone do celular para estimar o nível de ruído e ver como ele muda ao longo do tempo."
      },
      "pl": {
        "summary": "O ile ciszej robi się w pokoju po zamknięciu okna? Mikrofon telefonu pozwala oszacować poziom hałasu i zobaczyć, jak zmienia się on w czasie."
      },
      "it": {
        "summary": "Quanto diminuisce il rumore in una stanza quando chiudi la finestra? Con il microfono del telefono puoi stimare il livello sonoro e vedere come cambia nel tempo."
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
        "summary": "On a hike, use your phone as a compass to check which way you’re facing at a fork in the trail. You can also look up your elevation along the way."
      },
      "hu": {
        "summary": "Túrázáskor iránytűként használhatod a telefonod, ha egy elágazásnál tudni szeretnéd, merre nézel. Útközben azt is megnézheted, milyen magasan jársz."
      },
      "de": {
        "summary": "Auf einer Wanderung zeigt dir der Handykompass an einer Weggabelung, in welche Himmelsrichtung du blickst. Unterwegs kannst du auch deine aktuelle Höhe ablesen."
      },
      "es": {
        "summary": "En una ruta de senderismo puedes usar el móvil como brújula para orientarte en un cruce de caminos. Durante la marcha también puedes consultar a qué altitud estás."
      },
      "fr": {
        "summary": "En randonnée, la boussole du téléphone vous indique dans quelle direction vous regardez à une bifurcation. En chemin, vous pouvez aussi consulter votre altitude."
      },
      "pt-BR": {
        "summary": "Em uma trilha, use a bússola do celular para conferir a direção em que está olhando ao chegar a uma bifurcação. No caminho, você também pode consultar a altitude."
      },
      "pl": {
        "summary": "Na rozwidleniu szlaku kompas w telefonie pokaże, w którą stronę patrzysz. Po drodze możesz też sprawdzić, na jakiej wysokości się znajdujesz."
      },
      "it": {
        "summary": "Durante un’escursione puoi usare il telefono come bussola per orientarti a un bivio. Lungo il sentiero puoi anche controllare a che altitudine ti trovi."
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
        "summary": "See your speed and the distance you’ve covered on a bike ride or a train journey. Your phone uses GPS, so you can check your pace even without a speedometer in front of you."
      },
      "hu": {
        "summary": "Biciklitúrán vagy a vonaton is megnézheted, milyen gyorsan haladsz, és mekkora utat tettél meg. A telefon GPS-e akkor is mutatja a sebességedet, ha nincs előtted sebességmérő."
      },
      "de": {
        "summary": "Auf dem Fahrrad oder im Zug siehst du, wie schnell du unterwegs bist und wie weit du schon gekommen bist. Dank GPS kannst du dein Tempo auch ohne Tacho ablesen."
      },
      "es": {
        "summary": "En bici o en tren puedes ver a qué velocidad vas y qué distancia has recorrido. El GPS del móvil te permite consultar la velocidad aunque no tengas un velocímetro a la vista."
      },
      "fr": {
        "summary": "À vélo ou en train, consultez votre vitesse et la distance parcourue. Le GPS du téléphone vous renseigne même si vous n’avez pas de compteur sous les yeux."
      },
      "pt-BR": {
        "summary": "Na bicicleta ou no trem, veja sua velocidade e a distância percorrida. O GPS do celular permite acompanhar o ritmo mesmo sem um velocímetro à vista."
      },
      "pl": {
        "summary": "Na wycieczce rowerowej lub w pociągu zobaczysz, z jaką prędkością jedziesz i jaki dystans masz już za sobą. GPS w telefonie zastąpi licznik, kiedy nie masz go pod ręką."
      },
      "it": {
        "summary": "In bici o in treno puoi vedere a che velocità viaggi e quanta strada hai fatto. Il GPS del telefono ti permette di controllare l’andatura anche senza un tachimetro davanti."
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
        "summary": "Get to know the hardware in your Android phone. If the screen or a sensor seems to be acting up, a simple check can show you how it responds."
      },
      "hu": {
        "summary": "Megnézheted, milyen alkatrészek vannak az androidos telefonodban. Ha például furcsán viselkedik a kijelző vagy egy érzékelő, egy egyszerű próbával ellenőrizheted a működését."
      },
      "de": {
        "summary": "Finde heraus, welche Hardware in deinem Android-Handy steckt. Wenn das Display oder ein Sensor sich ungewöhnlich verhält, kannst du mit einem einfachen Test die Reaktion prüfen."
      },
      "es": {
        "summary": "Consulta qué componentes lleva tu teléfono Android. Si la pantalla o algún sensor se comporta de forma extraña, puedes hacer una prueba sencilla para ver cómo responde."
      },
      "fr": {
        "summary": "Découvrez les composants de votre téléphone Android. Si l’écran ou un capteur réagit de façon inhabituelle, un test simple permet de vérifier son comportement."
      },
      "pt-BR": {
        "summary": "Veja quais componentes fazem parte do seu celular Android. Se a tela ou algum sensor apresentar um comportamento estranho, um teste simples ajuda a conferir como ele responde."
      },
      "pl": {
        "summary": "Sprawdzisz, jakie podzespoły ma twój telefon z Androidem. Jeśli ekran lub czujnik zachowuje się nietypowo, prosty test pozwoli zobaczyć, jak reaguje."
      },
      "it": {
        "summary": "Scopri quali componenti ci sono nel tuo telefono Android. Se lo schermo o un sensore si comporta in modo insolito, puoi fare una semplice prova per vedere come risponde."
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
        "summary": "When a photo is too large to send, make a smaller copy on your phone. The preview lets you see whether the details you care about are still clear."
      },
      "hu": {
        "summary": "Ha egy fotó túl nagy ahhoz, hogy elküldd, készíthetsz belőle kisebb másolatot a telefonodon. Az előnézetben láthatod, hogy a fontos részletek kivehetők-e még."
      },
      "de": {
        "summary": "Ist ein Foto zu groß zum Verschicken, kannst du auf dem Handy eine kleinere Kopie erstellen. In der Vorschau siehst du, ob wichtige Details noch gut zu erkennen sind."
      },
      "es": {
        "summary": "Si una foto es demasiado grande para enviarla, puedes crear una copia más pequeña en el móvil. En la vista previa verás si aún se distinguen los detalles importantes."
      },
      "fr": {
        "summary": "Si une photo est trop lourde pour être envoyée, créez-en une copie plus légère sur votre téléphone. L’aperçu permet de vérifier que les détails importants restent visibles."
      },
      "pt-BR": {
        "summary": "Se uma foto estiver grande demais para enviar, crie uma cópia menor no celular. Na prévia dá para conferir se os detalhes importantes continuam nítidos."
      },
      "pl": {
        "summary": "Gdy zdjęcie jest za duże do wysłania, możesz utworzyć w telefonie mniejszą kopię. Na podglądzie sprawdzisz, czy ważne szczegóły wciąż są wyraźne."
      },
      "it": {
        "summary": "Se una foto è troppo pesante da inviare, puoi crearne una copia più leggera sul telefono. Nell’anteprima puoi controllare se i dettagli importanti si distinguono ancora."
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
        "summary": "Record a passing thought as a voice note or capture a longer interview. Give each recording a name so you can find it later and listen again."
      },
      "hu": {
        "summary": "Egy futó ötletből hangjegyzetet készíthetsz, de egy hosszabb interjút is rögzíthetsz. A felvételeket elnevezheted, így később könnyebb megtalálni és visszahallgatni őket."
      },
      "de": {
        "summary": "Halte einen spontanen Gedanken als Sprachnotiz fest oder nimm ein längeres Interview auf. Gib den Aufnahmen einen Namen, damit du sie später leicht wiederfindest und anhören kannst."
      },
      "es": {
        "summary": "Graba una idea que se te acabe de ocurrir o una entrevista más larga. Puedes poner nombre a las grabaciones para encontrarlas y escucharlas de nuevo."
      },
      "fr": {
        "summary": "Enregistrez une idée qui vous vient à l’esprit ou un entretien plus long. Donnez un nom aux enregistrements pour les retrouver et les réécouter facilement."
      },
      "pt-BR": {
        "summary": "Grave uma ideia que acabou de surgir ou uma entrevista mais longa. Dê um nome às gravações para ficar mais fácil encontrá-las e ouvir de novo."
      },
      "pl": {
        "summary": "Nagraj przelotną myśl jako notatkę głosową albo zarejestruj dłuższy wywiad. Możesz nadać nagraniom nazwy, żeby łatwiej je później znaleźć i odsłuchać."
      },
      "it": {
        "summary": "Registra un’idea al volo o un’intervista più lunga. Puoi dare un nome alle registrazioni per ritrovarle e riascoltarle facilmente."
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
        "summary": "Check whether a note on your instrument is sharp or flat before you play. When you practise a passage, the metronome gives you a steady beat at the tempo you choose."
      },
      "hu": {
        "summary": "Játék előtt ellenőrizheted, hogy a hangszered hangja magasabb vagy mélyebb-e a kelleténél. Egy nehezebb rész gyakorlásához a metronóm az általad választott tempóban adja az ütemet."
      },
      "de": {
        "summary": "Prüfe vor dem Spielen, ob ein Ton deines Instruments zu hoch oder zu tief ist. Beim Üben einer schwierigen Stelle gibt dir das Metronom den Takt in deinem Wunschtempo vor."
      },
      "es": {
        "summary": "Antes de tocar, comprueba si una nota de tu instrumento suena más aguda o más grave de lo debido. Para practicar un pasaje difícil, el metrónomo marca el pulso al tempo que elijas."
      },
      "fr": {
        "summary": "Avant de jouer, vérifiez si une note de votre instrument est trop haute ou trop basse. Pour travailler un passage difficile, le métronome marque la pulsation au tempo de votre choix."
      },
      "pt-BR": {
        "summary": "Antes de tocar, confira se a nota do instrumento está mais aguda ou mais grave do que deveria. Para praticar um trecho difícil, o metrônomo marca a pulsação no andamento que você escolher."
      },
      "pl": {
        "summary": "Przed grą sprawdzisz, czy dźwięk instrumentu jest za wysoki lub za niski. Podczas ćwiczenia trudnego fragmentu metronom wyznacza puls w wybranym przez ciebie tempie."
      },
      "it": {
        "summary": "Prima di suonare puoi verificare se una nota del tuo strumento è crescente o calante. Per esercitarti su un passaggio difficile, il metronomo scandisce il tempo alla velocità che scegli."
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
        "summary": "For electronics projects, check how voltage, current and resistance relate in a circuit. You can also read a resistor’s value from the coloured bands on the component in front of you."
      },
      "hu": {
        "summary": "Elektronikai barkácsolásnál kiszámolhatod, hogyan függ össze a feszültség, az áramerősség és az ellenállás egy áramkörben. Egy kézbe vett ellenállás értékét a színes sávjaiból is meghatározhatod."
      },
      "de": {
        "summary": "Bei Elektronikprojekten kannst du mit Spannung, Stromstärke und Widerstand eines Stromkreises rechnen. Den Wert eines Widerstandsbauteils kannst du auch anhand seiner Farbringe bestimmen."
      },
      "es": {
        "summary": "En tus proyectos de electrónica puedes calcular cómo se relacionan la tensión, la corriente y la resistencia de un circuito. También puedes identificar el valor de una resistencia por sus bandas de colores."
      },
      "fr": {
        "summary": "Pour vos montages électroniques, faites des calculs à partir de la tension, du courant et de la résistance. Vous pouvez aussi retrouver la valeur d’une résistance grâce à ses anneaux de couleur."
      },
      "pt-BR": {
        "summary": "Nos seus projetos de eletrônica, faça cálculos com a tensão, a corrente e a resistência do circuito. Você também pode identificar o valor de um resistor pelas faixas coloridas."
      },
      "pl": {
        "summary": "Podczas majsterkowania możesz wykonać obliczenia dotyczące napięcia, prądu i rezystancji w obwodzie. Wartość rezystora rozpoznasz też po kolorowych paskach na jego obudowie."
      },
      "it": {
        "summary": "Per i tuoi progetti di elettronica puoi fare calcoli con tensione, corrente e resistenza di un circuito. Puoi anche risalire al valore di un resistore dalle bande colorate sul componente."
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
        "summary": "When you’re preparing to go on air, look up the wavelength for the frequency you’re using. You can also see how far away another amateur radio station is and in which direction it lies."
      },
      "hu": {
        "summary": "Rádióamatőrként megnézheted, milyen hullámhossz tartozik a használt frekvenciához. Két állomás helyéből azt is megállapíthatod, milyen messze és melyik irányban van a másik."
      },
      "de": {
        "summary": "Vor dem nächsten Funkkontakt kannst du die Wellenlänge zu deiner Frequenz ermitteln. Aus zwei Stationsstandorten kannst du auch Entfernung und Richtung zur Gegenstation bestimmen."
      },
      "es": {
        "summary": "Al preparar un contacto de radioaficionado, consulta la longitud de onda de la frecuencia que usas. Con la ubicación de ambas estaciones también puedes saber a qué distancia y en qué dirección está la otra."
      },
      "fr": {
        "summary": "Avant un contact radioamateur, retrouvez la longueur d’onde correspondant à votre fréquence. À partir de l’emplacement des deux stations, vous pouvez aussi déterminer la distance et la direction de votre correspondant."
      },
      "pt-BR": {
        "summary": "Ao preparar um contato de radioamador, consulte o comprimento de onda da frequência que vai usar. Com a localização das duas estações, você também pode ver a distância e a direção até a outra."
      },
      "pl": {
        "summary": "Przygotowując się do łączności krótkofalarskiej, sprawdzisz długość fali dla używanej częstotliwości. Na podstawie położenia obu stacji możesz też określić odległość i kierunek do korespondenta."
      },
      "it": {
        "summary": "Prima di un collegamento radioamatoriale puoi trovare la lunghezza d’onda corrispondente alla tua frequenza. Dalla posizione delle due stazioni puoi anche ricavare distanza e direzione del corrispondente."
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
        "summary": "Pick a familiar game for a short break, whether you feel like filling in a Sudoku grid or uncovering squares in Minesweeper. The collection also works offline."
      },
      "hu": {
        "summary": "Egy rövid szünetben kitölthetsz egy sudokut, vagy próbára teheted magad az aknakeresőben. A klasszikus játékok gyűjteményével internet nélkül is játszhatsz."
      },
      "de": {
        "summary": "Fülle in einer kurzen Pause ein Sudoku aus oder decke bei Minesweeper die nächsten Felder auf. Die Sammlung klassischer Spiele funktioniert auch offline."
      },
      "es": {
        "summary": "En un descanso puedes resolver un sudoku o destapar casillas en el buscaminas. La colección de juegos clásicos también funciona sin conexión."
      },
      "fr": {
        "summary": "Le temps d’une pause, remplissez une grille de sudoku ou découvrez des cases au démineur. Cette collection de jeux classiques fonctionne aussi hors connexion."
      },
      "pt-BR": {
        "summary": "Em uma pausa rápida, você pode preencher um sudoku ou abrir casas no campo minado. A coleção de jogos clássicos também funciona sem internet."
      },
      "pl": {
        "summary": "W krótkiej przerwie możesz rozwiązać sudoku albo odkryć kilka pól w saperze. W kolekcję klasycznych gier zagrasz również bez internetu."
      },
      "it": {
        "summary": "Durante una breve pausa puoi risolvere un sudoku o scoprire qualche casella a campo minato. La raccolta di giochi classici funziona anche senza connessione."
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
        "summary": "Check what’s left in the pantry or the workshop before you buy more. You can see where you put something and what’s running low, even when you’re offline."
      },
      "hu": {
        "summary": "Bevásárlás előtt megnézheted, mi van még a kamrában vagy a műhelyben. A készletnyilvántartásban internet nélkül is láthatod, mit hová tettél, és mi van fogyóban."
      },
      "de": {
        "summary": "Schau vor dem Einkauf nach, was in der Vorratskammer oder Werkstatt noch da ist. Auch offline siehst du, wo etwas liegt und was langsam zur Neige geht."
      },
      "es": {
        "summary": "Antes de comprar más, comprueba qué queda en la despensa o el taller. Incluso sin conexión puedes ver dónde guardaste cada cosa y qué se está acabando."
      },
      "fr": {
        "summary": "Avant de faire des achats, vérifiez ce qu’il reste dans le garde-manger ou l’atelier. Même hors connexion, vous pouvez retrouver où vous avez rangé un article et voir ce qui vient à manquer."
      },
      "pt-BR": {
        "summary": "Antes de fazer compras, confira o que ainda tem na despensa ou na oficina. Mesmo sem internet, você pode ver onde guardou cada item e o que está acabando."
      },
      "pl": {
        "summary": "Przed zakupami sprawdzisz, co jeszcze jest w spiżarni lub warsztacie. Nawet bez internetu możesz zobaczyć, gdzie co leży i czego zaczyna brakować."
      },
      "it": {
        "summary": "Prima di fare acquisti puoi controllare cosa resta in dispensa o in officina. Anche senza connessione puoi vedere dove hai messo un articolo e cosa sta per finire."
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
        "summary": "Follow a training programme and keep a diary of the exercises you do. Next time you train, you can look back at your last session and see your progress over time."
      },
      "hu": {
        "summary": "Edzésprogram alapján gyakorolhatsz, és naplózhatod az elvégzett gyakorlatokat. A következő edzésen visszanézheted, mi ment legutóbb, és követheted a saját fejlődésedet."
      },
      "de": {
        "summary": "Trainiere nach einem Programm und halte deine Übungen in einem Tagebuch fest. Bei der nächsten Einheit kannst du nachsehen, was du zuletzt gemacht hast und wie du vorankommst."
      },
      "es": {
        "summary": "Sigue un programa de entrenamiento y lleva un diario de los ejercicios que haces. En la siguiente sesión puedes repasar la anterior y ver cómo vas progresando."
      },
      "fr": {
        "summary": "Suivez un programme d’entraînement et notez les exercices effectués dans un carnet. À la séance suivante, vous pouvez revoir la précédente et suivre vos progrès au fil du temps."
      },
      "pt-BR": {
        "summary": "Siga um programa de treino e anote os exercícios que fez. Na sessão seguinte, dá para rever o último treino e acompanhar sua evolução ao longo do tempo."
      },
      "pl": {
        "summary": "Ćwicz według programu i zapisuj wykonane ćwiczenia w dzienniku. Przy kolejnym treningu możesz wrócić do poprzedniej sesji i zobaczyć swoje postępy."
      },
      "it": {
        "summary": "Segui un programma di allenamento e tieni un diario degli esercizi svolti. Alla sessione successiva puoi rivedere l’ultimo allenamento e seguire i tuoi progressi nel tempo."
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
        "summary": "Wondering what to cook with what’s already in the fridge? Find meal ideas that use your ingredients or leftovers, and plan what to put on the table during the week."
      },
      "hu": {
        "summary": "Mit főzz abból, ami már a hűtőben van? Az otthoni hozzávalókhoz vagy a tegnapi maradékhoz kereshetsz ételötleteket, és megtervezheted, mi kerüljön az asztalra a héten."
      },
      "de": {
        "summary": "Was lässt sich aus dem kochen, was noch im Kühlschrank liegt? Finde Ideen für deine Zutaten oder die Reste von gestern und plane, was im Lauf der Woche auf den Tisch kommt."
      },
      "es": {
        "summary": "¿Qué puedes cocinar con lo que ya tienes en la nevera? Encuentra ideas para aprovechar tus ingredientes o las sobras y planea qué servir durante la semana."
      },
      "fr": {
        "summary": "Que cuisiner avec ce qu’il reste au frigo ? Trouvez des idées pour utiliser vos ingrédients ou les restes de la veille et prévoyez les repas de la semaine."
      },
      "pt-BR": {
        "summary": "O que dá para cozinhar com o que já tem na geladeira? Encontre ideias para aproveitar os ingredientes ou as sobras de ontem e planeje as refeições da semana."
      },
      "pl": {
        "summary": "Co ugotować z tego, co już jest w lodówce? Znajdziesz pomysły na wykorzystanie składników lub resztek z wczoraj i zaplanujesz posiłki na cały tydzień."
      },
      "it": {
        "summary": "Cosa cucinare con quello che hai già in frigo? Trova idee per usare gli ingredienti che hai in casa o gli avanzi di ieri e organizza i pasti della settimana."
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
        "summary": "If you’re juggling jobs for several clients, keep each job’s tasks and deadline together. Before the next visit you can see what’s still to do and how much time you’ve already spent."
      },
      "hu": {
        "summary": "Ha egyszerre több ügyfélnek dolgozol, megbízásonként együtt tarthatod a teendőket és a határidőt. A következő kiszállás előtt láthatod, mi van még hátra, és mennyi időt fordítottál eddig a munkára."
      },
      "de": {
        "summary": "Wenn du für mehrere Kunden arbeitest, behältst du die Aufgaben und den Termin jedes Auftrags zusammen im Blick. Vor dem nächsten Besuch siehst du, was noch ansteht und wie viel Zeit du bereits investiert hast."
      },
      "es": {
        "summary": "Si llevas encargos de varios clientes, reúne las tareas y el plazo de cada trabajo. Antes de la próxima visita puedes ver qué queda por hacer y cuánto tiempo le has dedicado."
      },
      "fr": {
        "summary": "Si vous travaillez pour plusieurs clients, regroupez les tâches et l’échéance de chaque mission. Avant le prochain déplacement, vous pouvez voir ce qu’il reste à faire et le temps déjà consacré à ce travail."
      },
      "pt-BR": {
        "summary": "Se você atende vários clientes, reúna as tarefas e o prazo de cada serviço. Antes da próxima visita, dá para ver o que falta fazer e quanto tempo você já dedicou ao trabalho."
      },
      "pl": {
        "summary": "Gdy pracujesz dla kilku klientów, możesz trzymać zadania i termin każdego zlecenia w jednym miejscu. Przed kolejną wizytą sprawdzisz, co zostało do zrobienia i ile czasu zajęła praca."
      },
      "it": {
        "summary": "Se segui più clienti, puoi tenere insieme le attività e la scadenza di ogni incarico. Prima della prossima visita puoi vedere cosa resta da fare e quanto tempo hai già dedicato al lavoro."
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
        "summary": "An app for adults aged 18 and over to organise lottery number combinations around their own preferences and compare them with past draws. Draw results are a matter of chance."
      },
      "hu": {
        "summary": "A 18 éven felülieknek szóló appban saját szempontjaid szerint állíthatsz össze lottószámsorokat, és összevetheted őket korábbi húzásokkal. A sorsolás eredménye a véletlenen múlik."
      },
      "de": {
        "summary": "Erwachsene ab 18 Jahren können Lottozahlen nach eigenen Vorlieben zusammenstellen und mit früheren Ziehungen vergleichen. Das Ziehungsergebnis hängt vom Zufall ab."
      },
      "es": {
        "summary": "Las personas de 18 años en adelante pueden organizar combinaciones de lotería según sus preferencias y compararlas con sorteos anteriores. El resultado de cada sorteo depende del azar."
      },
      "fr": {
        "summary": "L’application permet aux personnes de 18 ans et plus de composer des grilles selon leurs préférences et de les comparer à d’anciens tirages. Le résultat des tirages dépend du hasard."
      },
      "pt-BR": {
        "summary": "Pessoas com 18 anos ou mais podem montar combinações de números da loteria de acordo com suas preferências e compará-las com sorteios anteriores. O resultado de cada sorteio depende do acaso."
      },
      "pl": {
        "summary": "Osoby w wieku od 18 lat mogą układać zestawy liczb według własnych preferencji i porównywać je z wcześniejszymi losowaniami. Wynik losowania zależy od przypadku."
      },
      "it": {
        "summary": "Chi ha compiuto 18 anni può comporre combinazioni di numeri secondo le proprie preferenze e confrontarle con le estrazioni passate. Il risultato di ogni estrazione dipende dal caso."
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
        "summary": "Answer and make calls from one phone app on Android. A missed call is easy to return from your call history, and your favourite contacts are close at hand for everyday calls."
      },
      "hu": {
        "summary": "Egy helyről indíthatsz és fogadhatsz hívásokat az androidos telefonodon. Ha lemaradtál egy hívásról, az előzményekből visszahívhatod a számot, a gyakran hívott embereket pedig a kedvenceid között találod."
      },
      "de": {
        "summary": "Mit dieser Telefon-App für Android kannst du Anrufe tätigen und annehmen. Über die Anrufliste rufst du bei einem verpassten Anruf zurück, häufig angerufene Kontakte findest du bei den Favoriten."
      },
      "es": {
        "summary": "Haz y recibe llamadas desde una misma aplicación en Android. Puedes devolver una llamada perdida desde el historial y tener a mano en favoritos a las personas a las que llamas a menudo."
      },
      "fr": {
        "summary": "Passez et recevez vos appels depuis une même application Android. Rappelez un appel manqué depuis l’historique et gardez dans vos favoris les personnes que vous appelez souvent."
      },
      "pt-BR": {
        "summary": "Faça e receba ligações em um só aplicativo no Android. Você pode retornar uma chamada perdida pelo histórico e deixar nos favoritos as pessoas para quem costuma ligar."
      },
      "pl": {
        "summary": "W jednej aplikacji na Androidzie możesz wykonywać i odbierać połączenia. Na nieodebrane połączenie oddzwonisz z historii, a osoby, do których często dzwonisz, możesz mieć w ulubionych."
      },
      "it": {
        "summary": "Fai e ricevi chiamate da un’unica app sul tuo telefono Android. Puoi richiamare un numero dalla cronologia e tenere tra i preferiti le persone che chiami spesso."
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
        "summary": "Guide a warehouse robot as it gets broken machines to the repair bay. The conveyor belts turn the trip across the warehouse floor into a puzzle worth thinking through."
      },
      "hu": {
        "summary": "Egy raktári robottal kell eljuttatnod az elromlott gépeket a javítóállomásra. A szállítószalagok között már az is fejtörő, milyen útvonalon érdemes nekivágni."
      },
      "de": {
        "summary": "Steuere einen Lagerroboter, der defekte Maschinen zur Reparaturstation bringen soll. Zwischen den Förderbändern wird schon die Wahl des Weges durchs Lager zum Rätsel."
      },
      "es": {
        "summary": "Guía a un robot de almacén para llevar las máquinas averiadas al puesto de reparación. Entre tantas cintas transportadoras, elegir el camino ya es un rompecabezas."
      },
      "fr": {
        "summary": "Guidez un robot d’entrepôt pour amener les machines en panne au poste de réparation. Avec les tapis roulants, le choix du chemin devient un casse-tête à part entière."
      },
      "pt-BR": {
        "summary": "Guie um robô pelo armazém para levar as máquinas quebradas até o posto de conserto. Entre as esteiras, descobrir por onde passar já é um quebra-cabeça."
      },
      "pl": {
        "summary": "Pokieruj robotem magazynowym, który dostarcza zepsute maszyny do punktu naprawy. Wśród taśmociągów już sam wybór trasy staje się łamigłówką."
      },
      "it": {
        "summary": "Guida un robot nel magazzino per portare i macchinari guasti alla postazione di riparazione. Tra i nastri trasportatori, anche la scelta del percorso diventa un rompicapo."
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
        "summary": "Dig a path through the mine to reach the trapped miners. Falling rocks make the route back to the exit as much of a puzzle as the rescue itself."
      },
      "hu": {
        "summary": "Áss át a bányán, hogy eljuss a bent rekedt bányászokhoz. A lezuhanó sziklák miatt azt is végig kell gondolnod, merre juttok vissza a kijárathoz."
      },
      "de": {
        "summary": "Grabe einen Weg durch die Mine zu den eingeschlossenen Bergleuten. Wegen herabfallender Felsen musst du auch gut überlegen, wie ihr wieder zum Ausgang kommt."
      },
      "es": {
        "summary": "Excava un camino por la mina para llegar a los mineros atrapados. Con las rocas que caen, también tendrás que pensar cómo volver a la salida con ellos."
      },
      "fr": {
        "summary": "Creusez un passage dans la mine pour rejoindre les mineurs piégés. Avec les chutes de pierres, il faut aussi réfléchir au chemin qui vous ramènera à la sortie."
      },
      "pt-BR": {
        "summary": "Abra um caminho pela mina para chegar aos mineiros presos. Com as rochas que caem, também é preciso pensar em como voltar até a saída."
      },
      "pl": {
        "summary": "Przekop się przez kopalnię, żeby dotrzeć do uwięzionych górników. Przez spadające skały trzeba też przemyśleć, którędy wrócicie do wyjścia."
      },
      "it": {
        "summary": "Scava un passaggio nella miniera per raggiungere i minatori intrappolati. A causa dei massi che cadono devi pensare anche al percorso per tornare all’uscita."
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
        "summary": "Defend a fictional stretch of coast in short arcade rounds. As waves approach from the sea, you’ll need a quick eye and good timing to hold your ground."
      },
      "hu": {
        "summary": "Egy képzeletbeli partszakaszt védesz rövid, árkádjellegű menetekben. Ahogy a tenger felől újabb támadók érkeznek, a gyors helyzetfelismerés és a jó időzítés számít."
      },
      "de": {
        "summary": "Verteidige in kurzen Arcade-Runden einen fiktiven Küstenabschnitt. Wenn sich die nächste Angriffswelle vom Meer nähert, sind ein wachsames Auge und gutes Timing gefragt."
      },
      "es": {
        "summary": "Defiende un tramo de costa ficticio en partidas cortas de estilo arcade. Cuando se acercan nuevas oleadas desde el mar, tendrás que estar atento y reaccionar a tiempo."
      },
      "fr": {
        "summary": "Défendez une côte imaginaire le temps de courtes parties d’arcade. À chaque vague d’assaillants venue du large, il faut avoir l’œil et réagir au bon moment."
      },
      "pt-BR": {
        "summary": "Defenda um trecho de litoral fictício em partidas curtas de fliperama. À medida que novas ondas de atacantes chegam do mar, é preciso estar atento e reagir na hora certa."
      },
      "pl": {
        "summary": "Broń fikcyjnego odcinka wybrzeża w krótkich rozgrywkach zręcznościowych. Gdy od morza zbliżają się kolejne fale napastników, liczą się spostrzegawczość i wyczucie czasu."
      },
      "it": {
        "summary": "Difendi un tratto di costa immaginario in brevi partite arcade. Quando dal mare arrivano nuove ondate di assalitori, servono un occhio attento e il giusto tempismo."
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
        "summary": "Move your basket to catch parcels as they fall. The tricky part is spotting which ones to go for and when to let a dangerous object fall past."
      },
      "hu": {
        "summary": "Kapd el kosárral a fentről potyogó csomagokat. A kihívás abban van, hogy időben észrevedd, melyikért érdemes odasietni, és melyik veszélyes tárgyat jobb elengedni."
      },
      "de": {
        "summary": "Fange die herabfallenden Pakete mit deinem Korb auf. Die Herausforderung liegt darin, rechtzeitig zu erkennen, welches Paket du erwischen willst und welchen gefährlichen Gegenstand du vorbeifallen lässt."
      },
      "es": {
        "summary": "Mueve la cesta para atrapar los paquetes que caen. El reto está en distinguir a tiempo cuáles recoger y cuándo dejar pasar un objeto peligroso."
      },
      "fr": {
        "summary": "Déplacez votre panier pour attraper les colis qui tombent. Tout le défi consiste à repérer ceux qu’il faut récupérer et les objets dangereux qu’il vaut mieux laisser passer."
      },
      "pt-BR": {
        "summary": "Mova a cesta para pegar os pacotes que caem. O desafio é perceber a tempo o que vale a pena pegar e quando é melhor deixar um objeto perigoso passar."
      },
      "pl": {
        "summary": "Przesuwaj kosz, żeby łapać spadające paczki. Sztuka polega na tym, by w porę dostrzec, co warto złapać, a któremu niebezpiecznemu przedmiotowi pozwolić spaść."
      },
      "it": {
        "summary": "Sposta il cesto per prendere i pacchi che cadono. La sfida è capire in tempo quali raccogliere e quando lasciare passare un oggetto pericoloso."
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
        "summary": "Bounce the ball off your paddle to knock down a wall of bricks. When only a few bricks are left, finding the right angle is part of the fun."
      },
      "hu": {
        "summary": "Az ütődről visszapattanó labdával bonthatod le a téglafalat. Amikor már csak néhány tégla marad, az a kihívás, hogy jó szögből találd el őket."
      },
      "de": {
        "summary": "Lass den Ball vom Schläger abprallen, um eine Mauer aus Ziegelsteinen abzutragen. Sind nur noch einzelne Steine übrig, macht die Suche nach dem richtigen Winkel den Reiz aus."
      },
      "es": {
        "summary": "Haz rebotar la pelota en la pala para derribar un muro de ladrillos. Cuando solo quedan unos pocos, parte del reto es encontrar el ángulo justo para alcanzarlos."
      },
      "fr": {
        "summary": "Faites rebondir la balle sur la raquette pour démolir un mur de briques. Quand il n’en reste que quelques-unes, tout le plaisir est de trouver le bon angle pour les atteindre."
      },
      "pt-BR": {
        "summary": "Rebata a bola com a raquete para derrubar a parede de tijolos. Quando sobram poucos, parte da diversão é acertar o ângulo para alcançá-los."
      },
      "pl": {
        "summary": "Odbijaj piłkę paletką, by rozbić mur z cegieł. Gdy zostaje ich już tylko kilka, cała sztuka polega na znalezieniu odpowiedniego kąta odbicia."
      },
      "it": {
        "summary": "Fai rimbalzare la pallina sulla racchetta per abbattere un muro di mattoni. Quando ne restano pochi, il bello è trovare l’angolazione giusta per colpirli."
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
        "summary": "Wash the mud off a car, or enjoy making a fresh mess on the surface you’ve just cleaned. It’s a relaxed game where you decide when the job is done."
      },
      "hu": {
        "summary": "Lemoshatod a sarat egy autóról, aztán akár újra össze is koszolhatod a frissen tisztára törölt felületet. Ebben a nyugodt játékban te döntöd el, mikor vagy kész."
      },
      "de": {
        "summary": "Wasch den Schlamm von einem Auto oder mach die frisch geputzte Fläche gleich wieder schmutzig. In diesem entspannten Spiel entscheidest du, wann du fertig bist."
      },
      "es": {
        "summary": "Lava el barro de un coche o diviértete ensuciando otra vez la superficie que acabas de limpiar. En este juego tranquilo tú decides cuándo has terminado."
      },
      "fr": {
        "summary": "Lavez la boue sur une voiture ou amusez-vous à resalir la surface que vous venez de nettoyer. Dans ce jeu tranquille, c’est vous qui décidez quand vous avez terminé."
      },
      "pt-BR": {
        "summary": "Lave a lama de um carro ou se divirta sujando de novo a superfície que acabou de limpar. Neste jogo tranquilo, você decide quando terminou."
      },
      "pl": {
        "summary": "Zmyj błoto z samochodu albo dla zabawy znów pobrudź świeżo wyczyszczoną powierzchnię. W tej spokojnej grze to ty decydujesz, kiedy skończyć."
      },
      "it": {
        "summary": "Lava via il fango da un’auto o divertiti a sporcare di nuovo la superficie appena pulita. In questo gioco rilassante decidi tu quando hai finito."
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
        "summary": "Draw a line with your finger and watch it repeat around the centre like light in a kaleidoscope. Try a different curve or colour and see what pattern takes shape."
      },
      "hu": {
        "summary": "Húzz egy vonalat az ujjaddal, és nézd, ahogy a fényrajz kaleidoszkópmintává alakul. Egy másik ívvel vagy színnel egészen más mintát rajzolhatsz."
      },
      "de": {
        "summary": "Zieh mit dem Finger eine Linie und schau zu, wie sich die Lichtspur zu einem Kaleidoskopmuster wiederholt. Mit einem anderen Schwung oder einer neuen Farbe entsteht ein ganz anderes Bild."
      },
      "es": {
        "summary": "Traza una línea con el dedo y mira cómo se repite hasta formar un dibujo de luz, como en un caleidoscopio. Prueba otra curva o cambia de color para descubrir un patrón distinto."
      },
      "fr": {
        "summary": "Tracez une ligne du doigt et regardez le trait lumineux se répéter comme dans un kaléidoscope. Essayez une autre courbe ou une autre couleur pour voir le motif se transformer."
      },
      "pt-BR": {
        "summary": "Trace uma linha com o dedo e veja o traço de luz se repetir como num caleidoscópio. Experimente outra curva ou cor para descobrir que desenho se forma."
      },
      "pl": {
        "summary": "Narysuj palcem linię i zobacz, jak świetlny ślad układa się we wzór jak w kalejdoskopie. Wypróbuj inny łuk lub kolor i sprawdź, jaki rysunek powstanie."
      },
      "it": {
        "summary": "Traccia una linea con il dito e guarda la scia luminosa ripetersi come in un caleidoscopio. Prova un’altra curva o un altro colore e scopri quale motivo prende forma."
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
        "summary": "Shape a bowl or a vase as the clay turns on a virtual potter’s wheel. Once you like the silhouette, give the piece its own character with colour and glaze."
      },
      "hu": {
        "summary": "A virtuális fazekaskorongon forgó agyagból tálat vagy vázát formálhatsz. Ha tetszik az alakja, színekkel és mázzal díszítheted a saját edényedet."
      },
      "de": {
        "summary": "Forme aus dem Ton auf der virtuellen Töpferscheibe eine Schale oder eine Vase. Gefällt dir die Form, kannst du deinem Stück mit Farben und Glasur einen eigenen Charakter geben."
      },
      "es": {
        "summary": "Da forma a un cuenco o un jarrón mientras gira la arcilla en el torno virtual. Cuando te guste la silueta, puedes decorarlo con colores y esmalte."
      },
      "fr": {
        "summary": "Façonnez un bol ou un vase sur un tour de potier virtuel. Une fois la forme trouvée, décorez votre pièce avec des couleurs et de l’émail."
      },
      "pt-BR": {
        "summary": "Modele uma tigela ou um vaso enquanto a argila gira na roda de oleiro virtual. Quando gostar do formato, decore a peça com cores e esmalte."
      },
      "pl": {
        "summary": "Uformuj miskę lub wazon z gliny obracającej się na wirtualnym kole garncarskim. Gdy kształt ci się spodoba, ozdób naczynie kolorami i szkliwem."
      },
      "it": {
        "summary": "Modella una ciotola o un vaso con l’argilla che gira sul tornio virtuale. Quando la forma ti piace, decora il tuo pezzo con colori e smalto."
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
        "summary": "Draw lines to claim pieces of the board while opponents move around you. Do you go for a small patch now or wait for a chance to enclose a bigger one?"
      },
      "hu": {
        "summary": "Vonalakat húzva keríthetsz el részeket a pályából, miközben az ellenfelek körülötted mozognak. Beéred most egy kis területtel, vagy kivárod az alkalmat egy nagyobb fogásra?"
      },
      "de": {
        "summary": "Zieh Linien, um Teile des Spielfelds zu erobern, während sich Gegner um dich herum bewegen. Sicherst du dir jetzt ein kleines Stück oder wartest du auf die Chance, ein größeres einzuschließen?"
      },
      "es": {
        "summary": "Traza líneas para conquistar partes del tablero mientras se mueven los rivales. ¿Te quedas ahora con una zona pequeña o esperas la ocasión de encerrar una mayor?"
      },
      "fr": {
        "summary": "Tracez des lignes pour conquérir des portions du terrain pendant que les adversaires se déplacent. Prenez-vous une petite zone maintenant ou attendez-vous l’occasion d’en délimiter une plus grande ?"
      },
      "pt-BR": {
        "summary": "Trace linhas para conquistar partes do tabuleiro enquanto os adversários se movem. Você garante uma área pequena agora ou espera a chance de cercar uma maior?"
      },
      "pl": {
        "summary": "Kreśl linie, by przejmować fragmenty planszy, po której poruszają się przeciwnicy. Zajmiesz teraz mały obszar czy poczekasz na szansę otoczenia większego?"
      },
      "it": {
        "summary": "Traccia linee per conquistare parti del campo mentre gli avversari si muovono. Prendi subito una piccola zona o aspetti l’occasione di racchiuderne una più grande?"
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
        "summary": "Aim coloured bubbles at matching groups to clear space on the board. A well-placed shot can send a whole cluster tumbling."
      },
      "hu": {
        "summary": "Célozz a buborékkal az azonos színű társaira, hogy helyet szabadíts fel a táblán. Egy jól eltalált lövéssel akár egy egész buborékfürtöt lebonthatsz."
      },
      "de": {
        "summary": "Ziele mit farbigen Blasen auf passende Gruppen, um Platz auf dem Spielfeld zu schaffen. Mit einem guten Treffer kannst du eine ganze Traube herunterholen."
      },
      "es": {
        "summary": "Apunta las burbujas hacia grupos de su mismo color para despejar el tablero. Con un buen tiro puedes hacer caer un racimo entero."
      },
      "fr": {
        "summary": "Visez les groupes de même couleur avec vos bulles pour dégager le plateau. Un tir bien placé peut faire tomber toute une grappe."
      },
      "pt-BR": {
        "summary": "Mire as bolhas em grupos da mesma cor para liberar espaço no tabuleiro. Um disparo certeiro pode derrubar um cacho inteiro."
      },
      "pl": {
        "summary": "Celuj bańkami w grupy tego samego koloru, żeby zrobić miejsce na planszy. Celnym strzałem możesz strącić całą kiść."
      },
      "it": {
        "summary": "Lancia le bolle verso i gruppi dello stesso colore per liberare spazio sul tabellone. Con un tiro ben piazzato puoi far cadere un intero grappolo."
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
        "summary": "Prepare a copy of a PDF to share when a document contains a name or address you want to keep private. You can remove those details from the copy and keep the original for your records."
      },
      "hu": {
        "summary": "Ha egy továbbküldendő PDF-ben név vagy lakcím szerepel, a megosztásra szánt másolatból eltávolíthatod ezeket az adatokat. Az eredeti dokumentumot megtarthatod a saját irataid között."
      },
      "de": {
        "summary": "Erstelle eine PDF-Kopie zum Weitergeben, wenn das Dokument einen vertraulichen Namen oder eine Adresse enthält. Diese Angaben kannst du aus der Kopie entfernen und das Original für deine Unterlagen behalten."
      },
      "es": {
        "summary": "Prepara una copia de un PDF para compartir cuando incluya un nombre o una dirección que quieras mantener en privado. Puedes eliminar esos datos de la copia y conservar el original en tu archivo."
      },
      "fr": {
        "summary": "Préparez une copie d’un PDF à transmettre lorsqu’il contient un nom ou une adresse que vous souhaitez garder confidentiels. Vous pouvez retirer ces informations de la copie et conserver l’original dans vos dossiers."
      },
      "pt-BR": {
        "summary": "Prepare uma cópia do PDF para compartilhar quando o documento contiver um nome ou endereço que você queira manter em sigilo. Você pode remover esses dados da cópia e guardar o original nos seus arquivos."
      },
      "pl": {
        "summary": "Przygotuj kopię pliku PDF do udostępnienia, jeśli dokument zawiera nazwisko lub adres, które chcesz zachować dla siebie. Możesz usunąć te dane z kopii i zachować oryginał w swoim archiwum."
      },
      "it": {
        "summary": "Prepara una copia di un PDF da condividere quando il documento contiene un nome o un indirizzo che vuoi tenere riservato. Puoi rimuovere quei dati dalla copia e conservare l’originale nel tuo archivio."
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
        "summary": "When you plan this year’s garden, look back at what grew in each bed last season. Your planting and harvest notes can help you choose where the next crops should go."
      },
      "hu": {
        "summary": "Az idei veteményes tervezésekor visszanézheted, mi termett tavaly az egyes ágyásokban. Az ültetésről és a szüretről készített feljegyzéseid segítenek eldönteni, idén hová mi kerüljön."
      },
      "de": {
        "summary": "Schau bei der Gartenplanung nach, was letzte Saison in welchem Beet gewachsen ist. Deine Notizen zu Pflanzung und Ernte helfen dir bei der Entscheidung, was dieses Jahr wohin kommt."
      },
      "es": {
        "summary": "Al planificar el huerto de este año, puedes repasar qué creció en cada bancal la temporada pasada. Tus notas sobre siembra y cosecha te ayudarán a decidir dónde poner los próximos cultivos."
      },
      "fr": {
        "summary": "Pour préparer le potager de cette année, retrouvez ce qui a poussé dans chaque parcelle la saison dernière. Vos notes de plantation et de récolte vous aident à choisir la place des prochaines cultures."
      },
      "pt-BR": {
        "summary": "Ao planejar a horta deste ano, consulte o que cresceu em cada canteiro na última temporada. As anotações sobre o plantio e a colheita ajudam a decidir onde colocar as próximas culturas."
      },
      "pl": {
        "summary": "Planując tegoroczny warzywnik, możesz sprawdzić, co rosło na każdej grządce w poprzednim sezonie. Notatki z sadzenia i zbiorów pomogą ci zdecydować, gdzie posadzisz kolejne rośliny."
      },
      "it": {
        "summary": "Quando progetti l’orto di quest’anno, puoi rivedere cosa cresceva in ogni aiuola la scorsa stagione. Gli appunti sulle semine e sui raccolti ti aiutano a decidere dove mettere le prossime colture."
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
        "summary": "Practise a skill or a trick with your dog in short, reward-based sessions. Note what went well so that next time you can pick up where you both left off."
      },
      "hu": {
        "summary": "Rövid, jutalmazásra épülő gyakorlatokkal taníthatsz a kutyádnak egy új feladatot vagy trükköt. Feljegyezheted, mi ment már jól, így a következő alkalommal onnan folytathatjátok."
      },
      "de": {
        "summary": "Übe mit deinem Hund in kurzen Einheiten eine neue Fertigkeit oder einen Trick und belohne ihn dabei. Notiere, was schon gut geklappt hat, damit ihr beim nächsten Mal dort anknüpfen könnt."
      },
      "es": {
        "summary": "Practica una habilidad o un truco con tu perro en sesiones cortas basadas en recompensas. Anota qué salió bien para que la próxima vez podáis retomar la práctica desde ese punto."
      },
      "fr": {
        "summary": "Travaillez un exercice ou un tour avec votre chien lors de courtes séances basées sur la récompense. Notez ce qui a bien marché pour reprendre là où vous en étiez la fois suivante."
      },
      "pt-BR": {
        "summary": "Pratique uma habilidade ou um truque com seu cachorro em sessões curtas com recompensas. Anote o que deu certo para vocês retomarem desse ponto na próxima vez."
      },
      "pl": {
        "summary": "Ćwicz z psem nową umiejętność lub sztuczkę w krótkich sesjach opartych na nagradzaniu. Zapisz, co już dobrze wychodzi, żeby następnym razem wrócić do tego miejsca."
      },
      "it": {
        "summary": "Esercitati con il tuo cane su un’abilità o un trucco in brevi sessioni basate sulle ricompense. Annota cosa è andato bene per riprendere da lì la volta successiva."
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
        "summary": "Keep your blood pressure and blood sugar readings alongside a record of when you took your medicines. At an appointment, you can look back at what you recorded on a particular day."
      },
      "hu": {
        "summary": "Egy helyen vezetheted a vérnyomás- és vércukorméréseidet, és feljegyezheted, mikor vetted be a gyógyszeredet. Egy orvosi viziten is visszakeresheted, mit jegyeztél fel egy adott napon."
      },
      "de": {
        "summary": "Halte Blutdruck- und Blutzuckerwerte sowie die Einnahme deiner Medikamente fest. Beim Arzttermin kannst du nachsehen, was du an einem bestimmten Tag eingetragen hast."
      },
      "es": {
        "summary": "Lleva un diario de tus mediciones de presión arterial y glucosa y de cuándo tomaste tus medicamentos. Durante una consulta puedes repasar lo que anotaste un día concreto."
      },
      "fr": {
        "summary": "Consignez vos mesures de tension et de glycémie ainsi que vos prises de médicaments. Lors d’une consultation, vous pouvez retrouver ce que vous avez noté un jour donné."
      },
      "pt-BR": {
        "summary": "Anote suas medidas de pressão arterial e glicemia e quando tomou seus medicamentos. Durante uma consulta, você pode rever o que registrou em determinado dia."
      },
      "pl": {
        "summary": "Zapisuj pomiary ciśnienia i poziomu cukru we krwi oraz pory przyjęcia leków. Podczas wizyty lekarskiej możesz sprawdzić, co udało ci się zanotować danego dnia."
      },
      "it": {
        "summary": "Annota i valori della pressione e della glicemia insieme agli orari in cui hai preso i farmaci. Durante una visita puoi ritrovare quello che hai registrato in un determinato giorno."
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
        "summary": "A board full of arrows, each pointing the way it wants to go. Work out which arrow has a clear path and what to move next to untangle the board."
      },
      "hu": {
        "summary": "Egy táblányi nyíl vár arra, hogy kijusson, de egymás útjában állnak. A fejtörőben azt kell felismerned, melyik előtt szabad az út, és milyen sorrendben ürítheted ki a táblát."
      },
      "de": {
        "summary": "Ein ganzes Spielfeld voller Pfeile wartet auf den Ausweg, doch sie stehen einander im Weg. Finde heraus, welcher Pfeil freie Bahn hat und in welcher Reihenfolge du das Feld räumen kannst."
      },
      "es": {
        "summary": "Un tablero lleno de flechas que quieren salir, pero se estorban entre sí. Descubre cuál tiene el camino libre y en qué orden puedes vaciar el tablero."
      },
      "fr": {
        "summary": "Sur le plateau, les flèches cherchent à sortir mais se bloquent les unes les autres. Repérez celle qui a la voie libre et trouvez l’ordre qui permettra de vider le plateau."
      },
      "pt-BR": {
        "summary": "Um tabuleiro cheio de setas que querem sair, mas bloqueiam o caminho umas das outras. Descubra qual tem passagem livre e em que ordem é possível esvaziar o tabuleiro."
      },
      "pl": {
        "summary": "Na planszy tłoczą się strzałki, które zagradzają sobie drogę do wyjścia. Znajdź strzałkę z wolną drogą i odkryj kolejność, w jakiej można opróżnić planszę."
      },
      "it": {
        "summary": "Su un tabellone pieno di frecce, ognuna cerca l’uscita ma si trova le altre davanti. Scopri quale ha la via libera e in che ordine puoi svuotare il tabellone."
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
        "summary": "Turn a tangle of interlocking rings and look for the one that can slip free. This spatial puzzle asks you to picture how the pieces fit together before you move them."
      },
      "hu": {
        "summary": "Egymásba akadt gyűrűket forgathatsz, amíg rá nem jössz, melyiket lehet kiszabadítani. Ebben a térbeli fejtörőben már a mozdulat előtt érdemes elképzelni, hogyan illeszkednek egymásba a darabok."
      },
      "de": {
        "summary": "Drehe ineinander verschlungene Ringe und finde den Ring, der sich lösen lässt. Bei diesem räumlichen Rätsel hilft es, sich vor dem nächsten Zug vorzustellen, wie die Teile ineinandergreifen."
      },
      "es": {
        "summary": "Gira los anillos entrelazados y busca cuál puedes liberar. En este rompecabezas espacial ayuda imaginar cómo encajan las piezas antes de moverlas."
      },
      "fr": {
        "summary": "Faites tourner les anneaux entrelacés pour trouver celui que vous pouvez dégager. Dans ce casse-tête spatial, imaginez comment les pièces s’emboîtent avant de les déplacer."
      },
      "pt-BR": {
        "summary": "Gire os anéis entrelaçados e procure aquele que dá para soltar. Neste quebra-cabeça espacial, vale imaginar como as peças se encaixam antes de movê-las."
      },
      "pl": {
        "summary": "Obracaj splecione pierścienie i poszukaj tego, który da się uwolnić. W tej przestrzennej łamigłówce warto wyobrazić sobie, jak części się zazębiają, zanim je poruszysz."
      },
      "it": {
        "summary": "Ruota gli anelli intrecciati e cerca quello che puoi liberare. In questo rompicapo spaziale aiuta immaginare come si incastrano i pezzi prima di muoverli."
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
        "summary": "Switch between logic puzzles when you feel like a different challenge. You can try matching pairs in a memory game and return later to the picture you were uncovering in a nonogram."
      },
      "hu": {
        "summary": "Ha másféle fejtörőre vágysz, válthatsz a logikai játékok között. Kereshetsz párokat a memóriajátékban, majd később folytathatod a képrejtvényt ott, ahol abbahagytad."
      },
      "de": {
        "summary": "Wechsle zwischen Logikrätseln, wenn dir nach einer anderen Herausforderung ist. Suche beim Gedächtnisspiel nach Paaren und kehre später zu dem Bild zurück, das du in einem Nonogramm aufdeckst."
      },
      "es": {
        "summary": "Cambia de rompecabezas cuando te apetezca otro reto. Puedes buscar parejas en el juego de memoria y volver más tarde al dibujo que estabas descubriendo en un nonograma."
      },
      "fr": {
        "summary": "Passez d’un jeu de logique à l’autre quand vous avez envie de changer. Cherchez des paires dans le jeu de mémoire, puis reprenez plus tard l’image que vous faisiez apparaître dans un nonogramme."
      },
      "pt-BR": {
        "summary": "Alterne entre os jogos de lógica quando quiser um desafio diferente. Você pode encontrar pares no jogo da memória e voltar depois à imagem que estava revelando em um nonograma."
      },
      "pl": {
        "summary": "Gdy masz ochotę na inną zagadkę, możesz przełączać się między grami logicznymi. Poszukaj par w grze pamięciowej, a później wróć do obrazka odkrywanego w nonogramie."
      },
      "it": {
        "summary": "Passa da un gioco di logica all’altro quando hai voglia di cambiare sfida. Puoi cercare le coppie nel gioco di memoria e tornare più tardi all’immagine che stavi scoprendo in un nonogramma."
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
