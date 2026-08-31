(()=>{
const copy={
'en':{status:'Planned',inventory:"Check what’s left in the pantry or the workshop before you buy more. You can see where you put something and what’s running low, even when you’re offline.",lottery:"An app for adults aged 18 and over to organise lottery number combinations around their own preferences and compare them with past draws. Draw results are a matter of chance."},
'hu':{status:'Tervezett',inventory:"Bevásárlás előtt megnézheted, mi van még a kamrában vagy a műhelyben. A készletnyilvántartásban internet nélkül is láthatod, mit hová tettél, és mi van fogyóban.",lottery:"A 18 éven felülieknek szóló appban saját szempontjaid szerint állíthatsz össze lottószámsorokat, és összevetheted őket korábbi húzásokkal. A sorsolás eredménye a véletlenen múlik."},
'de':{status:'Geplant',inventory:"Schau vor dem Einkauf nach, was in der Vorratskammer oder Werkstatt noch da ist. Auch offline siehst du, wo etwas liegt und was langsam zur Neige geht.",lottery:"Erwachsene ab 18 Jahren können Lottozahlen nach eigenen Vorlieben zusammenstellen und mit früheren Ziehungen vergleichen. Das Ziehungsergebnis hängt vom Zufall ab."},
'es':{status:'Planificada',inventory:"Antes de comprar más, comprueba qué queda en la despensa o el taller. Incluso sin conexión puedes ver dónde guardaste cada cosa y qué se está acabando.",lottery:"Las personas de 18 años en adelante pueden organizar combinaciones de lotería según sus preferencias y compararlas con sorteos anteriores. El resultado de cada sorteo depende del azar."},
'fr':{status:'Prévue',inventory:"Avant de faire des achats, vérifiez ce qu’il reste dans le garde-manger ou l’atelier. Même hors connexion, vous pouvez retrouver où vous avez rangé un article et voir ce qui vient à manquer.",lottery:"L’application permet aux personnes de 18 ans et plus de composer des grilles selon leurs préférences et de les comparer à d’anciens tirages. Le résultat des tirages dépend du hasard."},
'pt-BR':{status:'Planejado',inventory:"Antes de fazer compras, confira o que ainda tem na despensa ou na oficina. Mesmo sem internet, você pode ver onde guardou cada item e o que está acabando.",lottery:"Pessoas com 18 anos ou mais podem montar combinações de números da loteria de acordo com suas preferências e compará-las com sorteios anteriores. O resultado de cada sorteio depende do acaso."},
'pl':{status:'Planowana',inventory:"Przed zakupami sprawdzisz, co jeszcze jest w spiżarni lub warsztacie. Nawet bez internetu możesz zobaczyć, gdzie co leży i czego zaczyna brakować.",lottery:"Osoby w wieku od 18 lat mogą układać zestawy liczb według własnych preferencji i porównywać je z wcześniejszymi losowaniami. Wynik losowania zależy od przypadku."},
'it':{status:'Pianificata',inventory:"Prima di fare acquisti puoi controllare cosa resta in dispensa o in officina. Anche senza connessione puoi vedere dove hai messo un articolo e cosa sta per finire.",lottery:"Chi ha compiuto 18 anni può comporre combinazioni di numeri secondo le proprie preferenze e confrontarle con le estrazioni passate. Il risultato di ogni estrazione dipende dal caso."}
};
function applyPortfolioUpdate(){
 const grid=document.getElementById('appGrid'); if(!grid)return;
 const lang=document.documentElement.lang||'en'; const t=copy[lang]||copy.en;
 const cards=[...grid.querySelectorAll('.app-card')];
 const inv=cards.find(c=>c.querySelector('h3')?.textContent==='Inventory');
 if(inv){inv.querySelector('h3').textContent='Inventory / ReadyStock'; const p=inv.querySelector('p'); if(p){p.textContent=t.inventory;p.dataset.expanded='1';}}
 let lottery=[...grid.querySelectorAll('.app-card')].find(c=>c.querySelector('h3')?.textContent==='Lottery Filter');
 if(!lottery){lottery=document.createElement('article');lottery.className='app-card';grid.appendChild(lottery);}
 lottery.innerHTML=`<span class="badge plan">${t.status}</span><h3>Lottery Filter</h3><p>${t.lottery}</p>`;
}
applyPortfolioUpdate();
const s=document.getElementById('languageSelect');if(s)s.addEventListener('change',()=>setTimeout(applyPortfolioUpdate,1));
})();