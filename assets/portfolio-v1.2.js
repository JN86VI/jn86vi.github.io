(()=>{
const copy={
'en':{
status:'Planned',
unit:'Fast, comprehensive unit conversion and related technical calculators for everyday and specialist use, with 11 V1.0 categories and offline core functionality.',
sound:"How much quieter does a room get when you close the window? Use the phone’s microphone to estimate the noise level and see how it changes over time.",
image:"When a photo is too large to send, make a smaller copy on your phone. The preview lets you see whether the details you care about are still clear.",
electrical:"For electronics projects, check how voltage, current and resistance relate in a circuit. You can also read a resistor’s value from the coloured bands on the component in front of you.",
ham:"When you’re preparing to go on air, look up the wavelength for the frequency you’re using. You can also see how far away another amateur radio station is and in which direction it lies.",
inventory:"Check what’s left in the pantry or the workshop before you buy more. You can see where you put something and what’s running low, even when you’re offline.",
lottery:"An app for adults aged 18 and over to organise lottery number combinations around their own preferences and compare them with past draws. Draw results are a matter of chance."
},
'hu':{
status:'Tervezett',
unit:'Gyors, átfogó mértékegység-átváltás és kapcsolódó műszaki kalkulátorok hétköznapi és szakmai használatra, 11 V1.0 kategóriával és offline alapműködéssel.',
sound:"Mennyivel lesz csendesebb a szoba, ha becsukod az ablakot? A telefon mikrofonjával megbecsülheted a zajszintet, és láthatod, hogyan változik az idő múlásával.",
image:"Ha egy fotó túl nagy ahhoz, hogy elküldd, készíthetsz belőle kisebb másolatot a telefonodon. Az előnézetben láthatod, hogy a fontos részletek kivehetők-e még.",
electrical:"Elektronikai barkácsolásnál kiszámolhatod, hogyan függ össze a feszültség, az áramerősség és az ellenállás egy áramkörben. Egy kézbe vett ellenállás értékét a színes sávjaiból is meghatározhatod.",
ham:"Rádióamatőrként megnézheted, milyen hullámhossz tartozik a használt frekvenciához. Két állomás helyéből azt is megállapíthatod, milyen messze és melyik irányban van a másik.",
inventory:"Bevásárlás előtt megnézheted, mi van még a kamrában vagy a műhelyben. A készletnyilvántartásban internet nélkül is láthatod, mit hová tettél, és mi van fogyóban.",
lottery:"A 18 éven felülieknek szóló appban saját szempontjaid szerint állíthatsz össze lottószámsorokat, és összevetheted őket korábbi húzásokkal. A sorsolás eredménye a véletlenen múlik."
},
'de':{
status:'Geplant',
unit:'Schnelle, umfassende Einheitenumrechnung und passende technische Rechner für Alltag und Fachanwendungen, mit 11 V1.0-Kategorien und offline nutzbaren Kernfunktionen.',
sound:"Wie viel leiser wird es im Zimmer, wenn du das Fenster schließt? Mit dem Handymikrofon schätzt du den Geräuschpegel und siehst, wie er sich mit der Zeit verändert.",
image:"Ist ein Foto zu groß zum Verschicken, kannst du auf dem Handy eine kleinere Kopie erstellen. In der Vorschau siehst du, ob wichtige Details noch gut zu erkennen sind.",
electrical:"Bei Elektronikprojekten kannst du mit Spannung, Stromstärke und Widerstand eines Stromkreises rechnen. Den Wert eines Widerstandsbauteils kannst du auch anhand seiner Farbringe bestimmen.",
ham:"Vor dem nächsten Funkkontakt kannst du die Wellenlänge zu deiner Frequenz ermitteln. Aus zwei Stationsstandorten kannst du auch Entfernung und Richtung zur Gegenstation bestimmen.",
inventory:"Schau vor dem Einkauf nach, was in der Vorratskammer oder Werkstatt noch da ist. Auch offline siehst du, wo etwas liegt und was langsam zur Neige geht.",
lottery:"Erwachsene ab 18 Jahren können Lottozahlen nach eigenen Vorlieben zusammenstellen und mit früheren Ziehungen vergleichen. Das Ziehungsergebnis hängt vom Zufall ab."
},
'es':{
status:'Planificada',
unit:'Conversión rápida y completa de unidades y calculadoras técnicas relacionadas para uso cotidiano y especializado, con 11 categorías en V1.0 y funciones básicas offline.',
sound:"¿Cuánto baja el ruido de la habitación al cerrar la ventana? Con el micrófono del móvil puedes estimar el nivel de ruido y ver cómo cambia con el tiempo.",
image:"Si una foto es demasiado grande para enviarla, puedes crear una copia más pequeña en el móvil. En la vista previa verás si aún se distinguen los detalles importantes.",
electrical:"En tus proyectos de electrónica puedes calcular cómo se relacionan la tensión, la corriente y la resistencia de un circuito. También puedes identificar el valor de una resistencia por sus bandas de colores.",
ham:"Al preparar un contacto de radioaficionado, consulta la longitud de onda de la frecuencia que usas. Con la ubicación de ambas estaciones también puedes saber a qué distancia y en qué dirección está la otra.",
inventory:"Antes de comprar más, comprueba qué queda en la despensa o el taller. Incluso sin conexión puedes ver dónde guardaste cada cosa y qué se está acabando.",
lottery:"Las personas de 18 años en adelante pueden organizar combinaciones de lotería según sus preferencias y compararlas con sorteos anteriores. El resultado de cada sorteo depende del azar."
},
'fr':{
status:'Prévue',
unit:'Conversion rapide et complète des unités et calculateurs techniques associés pour les usages courants et spécialisés, avec 11 catégories en V1.0 et des fonctions principales hors ligne.',
sound:"De combien le bruit diminue-t-il quand vous fermez la fenêtre ? Le micro du téléphone permet d’estimer le niveau sonore de la pièce et de suivre son évolution.",
image:"Si une photo est trop lourde pour être envoyée, créez-en une copie plus légère sur votre téléphone. L’aperçu permet de vérifier que les détails importants restent visibles.",
electrical:"Pour vos montages électroniques, faites des calculs à partir de la tension, du courant et de la résistance. Vous pouvez aussi retrouver la valeur d’une résistance grâce à ses anneaux de couleur.",
ham:"Avant un contact radioamateur, retrouvez la longueur d’onde correspondant à votre fréquence. À partir de l’emplacement des deux stations, vous pouvez aussi déterminer la distance et la direction de votre correspondant.",
inventory:"Avant de faire des achats, vérifiez ce qu’il reste dans le garde-manger ou l’atelier. Même hors connexion, vous pouvez retrouver où vous avez rangé un article et voir ce qui vient à manquer.",
lottery:"L’application permet aux personnes de 18 ans et plus de composer des grilles selon leurs préférences et de les comparer à d’anciens tirages. Le résultat des tirages dépend du hasard."
},
'pt-BR':{
status:'Planejado',
unit:'Conversão rápida e abrangente de unidades e calculadoras técnicas relacionadas para uso cotidiano e especializado, com 11 categorias na V1.0 e funções principais offline.',
sound:"Quanto o barulho do quarto diminui quando você fecha a janela? Use o microfone do celular para estimar o nível de ruído e ver como ele muda ao longo do tempo.",
image:"Se uma foto estiver grande demais para enviar, crie uma cópia menor no celular. Na prévia dá para conferir se os detalhes importantes continuam nítidos.",
electrical:"Nos seus projetos de eletrônica, faça cálculos com a tensão, a corrente e a resistência do circuito. Você também pode identificar o valor de um resistor pelas faixas coloridas.",
ham:"Ao preparar um contato de radioamador, consulte o comprimento de onda da frequência que vai usar. Com a localização das duas estações, você também pode ver a distância e a direção até a outra.",
inventory:"Antes de fazer compras, confira o que ainda tem na despensa ou na oficina. Mesmo sem internet, você pode ver onde guardou cada item e o que está acabando.",
lottery:"Pessoas com 18 anos ou mais podem montar combinações de números da loteria de acordo com suas preferências e compará-las com sorteios anteriores. O resultado de cada sorteio depende do acaso."
},
'pl':{
status:'Planowana',
unit:'Szybkie i kompleksowe przeliczanie jednostek oraz powiązane kalkulatory techniczne do codziennych i specjalistycznych zastosowań, z 11 kategoriami V1.0 i podstawowymi funkcjami offline.',
sound:"O ile ciszej robi się w pokoju po zamknięciu okna? Mikrofon telefonu pozwala oszacować poziom hałasu i zobaczyć, jak zmienia się on w czasie.",
image:"Gdy zdjęcie jest za duże do wysłania, możesz utworzyć w telefonie mniejszą kopię. Na podglądzie sprawdzisz, czy ważne szczegóły wciąż są wyraźne.",
electrical:"Podczas majsterkowania możesz wykonać obliczenia dotyczące napięcia, prądu i rezystancji w obwodzie. Wartość rezystora rozpoznasz też po kolorowych paskach na jego obudowie.",
ham:"Przygotowując się do łączności krótkofalarskiej, sprawdzisz długość fali dla używanej częstotliwości. Na podstawie położenia obu stacji możesz też określić odległość i kierunek do korespondenta.",
inventory:"Przed zakupami sprawdzisz, co jeszcze jest w spiżarni lub warsztacie. Nawet bez internetu możesz zobaczyć, gdzie co leży i czego zaczyna brakować.",
lottery:"Osoby w wieku od 18 lat mogą układać zestawy liczb według własnych preferencji i porównywać je z wcześniejszymi losowaniami. Wynik losowania zależy od przypadku."
},
'it':{
status:'Pianificata',
unit:'Conversione rapida e completa delle unità e calcolatori tecnici correlati per uso quotidiano e specialistico, con 11 categorie nella V1.0 e funzioni principali offline.',
sound:"Quanto diminuisce il rumore in una stanza quando chiudi la finestra? Con il microfono del telefono puoi stimare il livello sonoro e vedere come cambia nel tempo.",
image:"Se una foto è troppo pesante da inviare, puoi crearne una copia più leggera sul telefono. Nell’anteprima puoi controllare se i dettagli importanti si distinguono ancora.",
electrical:"Per i tuoi progetti di elettronica puoi fare calcoli con tensione, corrente e resistenza di un circuito. Puoi anche risalire al valore di un resistore dalle bande colorate sul componente.",
ham:"Prima di un collegamento radioamatoriale puoi trovare la lunghezza d’onda corrispondente alla tua frequenza. Dalla posizione delle due stazioni puoi anche ricavare distanza e direzione del corrispondente.",
inventory:"Prima di fare acquisti puoi controllare cosa resta in dispensa o in officina. Anche senza connessione puoi vedere dove hai messo un articolo e cosa sta per finire.",
lottery:"Chi ha compiuto 18 anni può comporre combinazioni di numeri secondo le proprie preferenze e confrontarle con le estrazioni passate. Il risultato di ogni estrazione dipende dal caso."
}
};
function applyPortfolioV12(){
 const grid=document.getElementById('appGrid'); if(!grid)return;
 const lang=document.documentElement.lang||'en'; const t=copy[lang]||copy.en;
 const cards=[...grid.querySelectorAll('.app-card')];
 const set=(name,text)=>{const c=cards.find(x=>x.querySelector('h3')?.textContent===name);if(c){const p=c.querySelector('p');if(p){p.textContent=text;p.dataset.expanded='1';}}};
 set('Unit Converter',t.unit);
 set('Sound Meter',t.sound);
 set('Image Resizer & Compressor',t.image);
 set('Electrical Toolkit',t.electrical);
 set('Ham Tools / Radio RF Toolkit',t.ham);
 let inv=cards.find(c=>c.querySelector('h3')?.textContent==='Inventory'||c.querySelector('h3')?.textContent==='Inventory / ReadyStock');
 if(inv){inv.querySelector('h3').textContent='Inventory / ReadyStock';const p=inv.querySelector('p');if(p){p.textContent=t.inventory;p.dataset.expanded='1';}}
 let lottery=[...grid.querySelectorAll('.app-card')].find(c=>c.querySelector('h3')?.textContent==='Lottery Filter');
 if(!lottery){lottery=document.createElement('article');lottery.className='app-card';grid.appendChild(lottery);}
 lottery.innerHTML=`<span class="badge plan">${t.status}</span><h3>Lottery Filter</h3><p>${t.lottery}</p>`;
}
applyPortfolioV12();
const s=document.getElementById('languageSelect');if(s)s.addEventListener('change',()=>setTimeout(applyPortfolioV12,1));
})();