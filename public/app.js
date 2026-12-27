(async () => {
// Qytetet dhe cmimet vijne nga serveri: data/cities.js
const C = await (await fetch('/api/cities')).json();
const $=i=>document.getElementById(i);
const T={
n1:['Oferta','Offers'],n2:['Guida','Guides'],n3:['Ushqim','Food'],n4:['Atraksione','Sights'],n5:['Evente','Events'],n6:['Suvenire','Souvenirs'],svs:['Dhurata tipike për familjen dhe ku t’i blini pa paguar çmimin e turistëve.','Typical gifts for the family and where to buy them without paying tourist prices.'],svbuy:['Çfarë të blesh','What to buy'],svwhere:['Ku i gjen më lirë','Where it is cheaper'],svcopyb:['Kopjo listën e suvenireve për klientin','Copy the souvenir list for the client'],svnote:['Këshillë: pijet dhe vajrat mbaji në valixhen e madhe (në çantën e dorës lejohen vetëm deri 100 ml). Kontrollo kufijtë e doganës për pijet alkoolike, ushqimet dhe bimët.','Tip: pack drinks and oils in checked luggage (hand luggage allows only up to 100 ml). Check customs limits for alcohol, food and plants.'],as:['Vendet më të njohura dhe çfarë mund të bësh në secilin.','The best-known places and what you can do at each.'],credit:['Fotot: Wikipedia / Wikimedia Commons. Videot: Wikimedia Commons dhe Pexels; autori dhe licenca dalin mbi video. Kalo miun mbi një kartë me video ose shtyp ▶. Shtyp emrin për të lexuar më shumë.','Photos: Wikipedia / Wikimedia Commons. Videos: Wikimedia Commons and Pexels; the author and licence show on the video. Hover over a card with a video or press ▶. Press a name to read more.'],hl:['Zgjidh qytetin, sa veta jeni dhe sa netë. Të tregojmë paketat me çmim për person, çfarë të shohësh, eventet dhe ku të hash.','Pick a city, how many of you and how many nights. We show the packages with the price per person, what to see, the events and where to eat.'],fitb:['Më e mira për buxhetin','Best fit for your budget'],vid:['Video','Video'],playv:['Luaj videon','Play video'],pausev:['Ndalo videon','Pause video'],todo:['Çfarë të bësh','What to do'],interest:['Çfarë i pëlqen klientit? Zgjidh një ose më shumë:','What does the client like? Pick one or more:'],sugcopy:['Kopjo sugjerimet për klientin','Copy suggestions for the client'],onmap:['Në hartë','On the map'],h1:['Ku shkojmë nga Tirana?','Where to from Tirana?'],
people:['Persona','People'],nights:['Netë','Nights'],date:['Nisja','Departure'],budget:['Buxheti për person (€)','Budget per person (€)'],
sample:['Çmimet janë vlerësime. Ne zgjedhim hotelin dhe turet dhe ju konfirmojmë çmimin përfundimtar pasi të dërgoni kërkesën.','Prices are estimates. We choose the hotel and tours and confirm the final price after you send your request.'],
cs:['Paketa ekonomike për person, me të njëjtin grup dhe të njëjtat netë. Shtyp një qytet për ta hapur.','Economy package per person, for the same group and nights. Press a city to open it.'],
gs:['Guida private ka çmim fiks për grupin, prandaj bëhet më e lirë për person sa më shumë të jeni.','A private guide has a fixed price per group, so it gets cheaper per person the more of you there are.'],
dish:['Provo këto','Try these'],area:['Lagjet ku hahet mirë','Good areas to eat'],
ey1:['Oferta të agjencisë','Agency offers'],book:['Rezervo','Book'],own:['Çmimi ynë','Our price'],incl:['Përfshihet','Included'],toursT:['Turet','Tours'],
bkey:['Kërkesë për rezervim','Booking request'],bkh:['Rezervo këtë paketë','Book this package'],bkname:['Emri dhe mbiemri','Full name'],bkphone:['Telefoni ose WhatsApp','Phone or WhatsApp'],bkemail:['Email (jo i detyrueshëm)','Email (optional)'],bkmsg:['Shënim (jo i detyrueshëm)','Note (optional)'],
bknote:['Nuk paguani tani. Ju kontaktojmë për të konfirmuar hotelin, turet dhe çmimin përfundimtar. Pagesa bëhet direkt me ne, me transfertë bankare ose në zyrë.','You do not pay now. We contact you to confirm the hotel, tours and final price. You pay us directly, by bank transfer or at our office.'],
bksend:['Dërgo kërkesën','Send request'],bksending:['Po dërgohet…','Sending…'],bkcancel:['Anulo','Cancel'],bkokh:['Faleminderit!','Thank you!'],bkokp:['Kërkesa u dërgua. Do t\'ju kontaktojmë së shpejti për të konfirmuar detajet.','Your request has been sent. We will contact you soon to confirm the details.'],bkdone:['Mbyll','Close'],bkfail:['Kërkesa nuk u dërgua. Provo përsëri.','The request was not sent. Please try again.'],findb:['Llogarit udhëtimin','Price my trip'],ey2:['Krahaso qytetet','Compare cities'],fdest:['Ku shkojmë herën tjetër?','Where to next?'],prev:['Më parë','Previous'],next:['Më tej','Next'],
foot:['Rezervoni dhe paguani direkt me ne. Ne zgjedhim hotelin dhe turet për grupin tuaj.','Book and pay directly with us. We choose the hotel and tours for your group.'],
tier:[['Ekonomike','Mesatare','Komode'],['Economy','Standard','Comfort']],
fl:[['Çantë dore, orari më i lirë','Me valixhe','Orar i mirë, me valixhe'],['Hand bag, cheapest time','With a suitcase','Good times, with a suitcase']],
ho:[['Hotel i thjeshtë','Hotel 3 yje','Hotel 4 yje në qendër'],['Simple hotel','3-star hotel','4-star hotel, central']],
gu:[['Shëtitje me guidë në grup të hapur','Tur me biletë hyrjeje','Guidë private për grupin tuaj'],['Open-group walking tour','Tour with entry ticket','Private guide for your group']],
flight:['Fluturimi','Flight'],hotel:['Hoteli','Hotel'],guide:['Guida','Guide'],food:['Ushqimi','Food'],
pp:['për person','per person'],total:['Totali për grupin','Group total'],inb:['Brenda buxhetit','Within budget'],
copy:['Kopjo ofertën për grupin','Copy offer for the group'],copied:['U kopjua','Copied'],nocopy:['Kopjimi nuk u lejua','Copy was blocked'],
flights:['Fluturime','Flights'],hotels:['Hotele','Hotels'],tours:['Ture','Tours'],best:['Më e lira për ju','Cheapest for you'],map:['Restorante në hartë','Restaurants on the map']};
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const plus=(s,n)=>{const [y,m,d]=s.split('-').map(Number);return iso(new Date(y,m-1,d+n))};
const dm=s=>s.split('-').reverse().join('.');
const today=iso(new Date());
let S={l:'sq',c:0,people:6,nights:3,date:plus(today,42),budget:350};
const LIM={people:[1,50],nights:[1,21],budget:[0,9999]};
const take=o=>{if(!o||typeof o!='object')return;if(o.l=='en'||o.l=='sq')S.l=o.l;if(C[o.c])S.c=+o.c;for(const k in LIM)if(Number.isFinite(o[k]))S[k]=Math.min(LIM[k][1],Math.max(LIM[k][0],Math.round(o[k])));if(/^\d{4}-\d\d-\d\d$/.test(o.date)&&o.date>=today)S.date=o.date};
const L=()=>S.l=='sq'?0:1,t=k=>T[k][L()],eur=n=>'€'+Math.round(n).toLocaleString(L()?'en-GB':'de-DE');
// V: cmimet reale nga serveri. Pa to perdoren vleresimet te data/cities.js
let V={},vkey='',busy=false;
// F: fotot e atraksioneve sipas id te qytetit, nga /api/photos. K: koncertet nga Ticketmaster
const F={},K={};
// Vd: videot e atraksioneve sipas id te qytetit, nga /api/videos (Pexels ose linku i agjencise)
const Vd={};
const vids=c=>{if(Vd[c.id])return;Vd[c.id]='wait';fetch('/api/videos/'+c.id).then(x=>x.ok?x.json():{}).catch(()=>({})).then(a=>{Vd[c.id]=a;if(C[S.c].id==c.id)later()})};
// Photos and videos that arrive while a video plays wait until it stops, so the card is not redrawn under the finger.
let redo=false;const later=()=>{if(document.querySelector('#sights .want'))redo=true;else sights()};
const vidOf=(c,a)=>{if(a.vid)return{src:a.vid,page:a.vp,credit:a.vc};const v=Vd[c.id];return v&&v!=='wait'?v[a.id]:null};
let shown=null; // qyteti i fundit i vizatuar te atraksionet, per animacionin e hyrjes
const pics=c=>{if(F[c.id])return;F[c.id]='wait';fetch('/api/photos/'+c.id).then(x=>x.ok?x.json():{}).catch(()=>({})).then(a=>{F[c.id]=a;if(C[S.c].id==c.id)later()})};
const CAT={histori:['Histori','History'],muze:['Muze dhe art','Museums and art'],natyre:['Natyrë dhe pamje','Nature and views'],argetim:['Argëtim','Fun'],familje:['Për familje','For families'],nate:['Jetë nate','Nightlife'],blerje:['Pazar dhe blerje','Shopping'],ushqim:['Ushqim','Food'],sport:['Sport','Sport']};
const KIND={koncert:['Koncert','Concert'],festival:['Festival','Festival'],teater:['Teatër','Theatre'],sport:['Sport','Sport'],panair:['Panair / treg','Fair / market'],tjeter:['Event','Event']};
const MON=[['jan','shk','mar','pri','maj','qer','kor','gus','sht','tet','nën','dhj'],['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']];
let want=new Set(); // interesat e klientit
const sights=()=>{const l=L(),c=C[S.c],ph=F[c.id]&&F[c.id]!=='wait'?F[c.id]:{},q=encodeURIComponent;
$('ah').textContent=l?`What to see and do in ${c.n[1]}`:`Çfarë të shohësh dhe të bësh në ${c.n[0]}`;
const cats=[...new Set(c.att.map(a=>a.cat))];want=new Set([...want].filter(x=>cats.includes(x)));
$('cats').innerHTML=cats.map(k=>`<button type="button" data-cat="${k}" aria-pressed="${want.has(k)}">${esc((CAT[k]||[k,k])[l])} <small>${c.att.filter(a=>a.cat==k).length}</small></button>`).join('');
const list=want.size?c.att.filter(a=>want.has(a.cat)):c.att;
const fresh=shown!==c.id;shown=c.id;$('sights').classList.toggle('enter',fresh);
$('sights').innerHTML=list.map((a,k)=>{const p=ph[a.id],img=a.img||p?.img,u=p?.page,v=vidOf(c,a);const name=esc(a.n[l]);
const cred=!v?'':v.from?`<a class="vcred" href="${esc(v.page||'https://www.pexels.com')}" target="_blank" rel="noopener">Video: ${esc(v.by||v.from)} / ${esc(v.from)}</a>`:v.credit?(v.page?`<a class="vcred" href="${esc(v.page)}" target="_blank" rel="noopener">${esc(v.credit)}</a>`:`<span class="vcred">${esc(v.credit)}</span>`):'';
const play='';
return`<article class="sight${k?'':' big'}" style="--i:${k}"${v?` data-v="${esc(v.src)}"`:''}><div class="ph">${img?`<img src="${esc(img)}" alt="${name}" loading="lazy">`:(v&&v.poster?`<img src="${esc(v.poster)}" alt="${name}" loading="lazy">`:'')}<span class="tag">${esc((CAT[a.cat]||[a.cat,a.cat])[l])}</span>${cred}${play}</div><div class="sx"><h3>${u?`<a href="${esc(u)}" target="_blank" rel="noopener">${name}</a>`:name}</h3>${a.todo[l]?`<p><b>${t('todo')}:</b> ${esc(a.todo[l])}</p>`:''}<a class="link" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&amp;query=${q(a.n[1]+' '+c.n[1])}">${t('onmap')}</a></div></article>`}).join('');
$('suggest').hidden=!want.size;$('suggest').textContent=t('sugcopy')};
// Muajt e udhetimit, per te gjetur eventet qe bien gjate tij
const tripMonths=()=>{const m=new Set();for(let d=S.date;d<=plus(S.date,S.nights);d=plus(d,1))m.add(+d.slice(5,7));return m};
const inMonths=(e,ms)=>e.mf&&e.mt&&[...ms].some(m=>e.mf<=e.mt?m>=e.mf&&m<=e.mt:m>=e.mf||m<=e.mt);
const during=(e,ms)=>e.start?e.start<=plus(S.date,S.nights)&&(e.end||e.start)>=S.date:inMonths(e,ms);
const when=(e,l)=>e.start?dm(e.start)+(e.end&&e.end!==e.start?' – '+dm(e.end):''):(l?'Every year, ':'Çdo vit, ')+MON[l][e.mf-1]+(e.mt!==e.mf?' – '+MON[l][e.mt-1]:'');
const concerts=c=>{const key=c.id+'|'+S.date+'|'+S.nights;if(K[key]!==undefined)return K[key];K[key]='wait';
fetch(`/api/concerts/${c.id}?date=${S.date}&nights=${S.nights}`).then(x=>x.ok?x.json():null).catch(()=>null).then(a=>{K[key]=a;if(C[S.c].id==c.id)events()});return 'wait'};
const events=()=>{const l=L(),c=C[S.c],ms=tripMonths(),q=encodeURIComponent,live=concerts(c);
$('eh').textContent=l?`Events and concerts in ${c.n[1]}`:`Evente dhe koncerte në ${c.n[0]}`;
const ev=[...c.ev].sort((a,b)=>during(b,ms)-during(a,ms));
const card=(e,on)=>{const link=e.url||`https://www.google.com/search?q=${q(e.title+' '+c.n[1]+' '+S.date.slice(0,4))}`;const dt=e.start?[+e.start.slice(8,10),MON[l][+e.start.slice(5,7)-1]]:[MON[l][e.mf-1],l?'yearly':'çdo vit'];return`<li class="${on?'on':''}"><div class="dt" aria-hidden="true"><b>${dt[0]}</b><span>${dt[1]}</span></div><div><span class="kind">${esc((KIND[e.kind]||[e.kind,e.kind])[l])}</span>${on?`<span class="kind hot">${l?'During your trip':'Gjatë udhëtimit'}</span>`:''}<h3><a href="${esc(link)}" target="_blank" rel="noopener">${esc(e.title)}</a></h3><p class="when">${esc(when(e,l))}${e.venue?', '+esc(e.venue):''}</p>${e.desc&&e.desc[l]?`<p>${esc(e.desc[l])}</p>`:''}</div>${e.img?`<img class="th" src="${esc(e.img)}" alt="" loading="lazy">`:'<span></span>'}${e.price?`<b class="pr">${eur(e.price)}<small>${l?'from':'nga'}</small></b>`:'<b></b>'}</li>`};
let h=ev.map(e=>card(e,during(e,ms))).join('');
if(Array.isArray(live)&&live.length)h=live.map(e=>card({title:e.title,kind:/music/i.test(e.kind)?'koncert':/sport/i.test(e.kind)?'sport':/arts|theatre/i.test(e.kind)?'teater':'tjeter',start:e.date,venue:[e.venue,e.time].filter(Boolean).join(', '),price:e.price,url:e.url,img:e.img},true)).join('')+h;
$('evs').innerHTML=h||`<li><div class="dt" aria-hidden="true"><b>–</b></div><div>${l?'No events added for this destination yet.':'Ende nuk ka evente për këtë destinacion.'}</div><b></b></li>`;
$('es').textContent=live==='wait'?(l?'Looking for concerts on your dates…':'Po kërkohen koncerte për datat tuaja…'):Array.isArray(live)?(l?`Ticketmaster events on your dates are shown first. Annual festivals show their usual month: check the exact dates before booking.`:`Eventet nga Ticketmaster për datat tuaja dalin të parat. Për festivalet vjetore tregohet muaji i zakonshëm: kontrollo datat e sakta para rezervimit.`):(l?'Annual festivals show their usual month: check the exact dates before booking.':'Për festivalet vjetore tregohet muaji i zakonshëm: kontrollo datat e sakta para rezervimit.')};
// Ofertat speciale qe shton agjencia nga paneli i adminit
const offers=()=>{const l=L(),c=C[S.c];$('special').hidden=!c.of.length;
$('sh').textContent=l?`Our offers for ${c.n[1]}`:`Ofertat tona për ${c.n[0]}`;
$('offers').innerHTML=c.of.map(o=>`<article class="offer${o.featured?' feat':''}">${o.img?`<img src="${esc(o.img)}" alt="" loading="lazy">`:''}<div class="ox">${o.featured?`<span class="kind hot">${l?'Recommended':'E rekomanduar'}</span>`:''}<h3>${esc(o.title[l])}</h3><p class="pp">${eur(o.price)} <small>${t('pp')}</small></p><p class="when">${[o.nights?o.nights+' '+(l?'nights':'netë'):'',o.from?dm(o.from)+(o.to?' – '+dm(o.to):''):''].filter(Boolean).join(', ')}</p>${o.desc[l]?`<p>${esc(o.desc[l])}</p>`:''}${o.inc[l]?`<p><b>${l?'Included':'Përfshihet'}:</b> ${esc(o.inc[l])}</p>`:''}<p class="tot"><span>${t('total')} (${ppl()})</span><span>${eur(o.price*S.people)}</span></p><div class="go">${o.url?`<a href="${esc(o.url)}" target="_blank" rel="noopener">${l?'Details':'Detaje'}</a>`:''}<button type="button" data-offer="${o.id}">${t('copy')}</button></div></div></article>`).join('')};
// Suveniret: çfarë të blesh dhe ku kushton më lirë
const souv=()=>{const l=L(),c=C[S.c],q=encodeURIComponent,has=c.sv.length||c.sh.length;$('suvenire').hidden=!has;if(!has)return;
$('svh').textContent=l?`Souvenirs from ${c.n[1]}`:`Suvenire nga ${c.n[0]}`;
$('svl').innerHTML=c.sv.map(d=>`<li><b>${esc(d[0])}</b><span>${esc(d[1][l])}</span></li>`).join('');
$('shl').innerHTML=c.sh.map(d=>`<li><b>${esc(d[0])}</b><span>${esc(d[1][l])}</span><a class="link" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&amp;query=${q(d[0].replace(/\(.*?\)/g,'')+' '+c.n[1])}">${t('onmap')}</a></li>`).join('');
$('svcopy').textContent=t('svcopyb')};
// Pamja nga dritarja e avionit (public/window-seat.js). Pikat e shikimit dhe shteti sipas aeroportit.
const WSV={FCO:[41.8925,12.4853,13.2,'Itali','Italy'],IST:[41.025,28.985,12.6,'Turqi','Turkey'],BCN:[41.39,2.17,12.7,'Spanjë','Spain'],CDG:[48.858,2.32,12.8,'Francë','France'],VIE:[48.2085,16.3725,13,'Austri','Austria'],BGY:[45.464,9.19,13,'Itali','Italy'],LTN:[51.507,-0.11,12.8,'Mbretëria e Bashkuar','United Kingdom'],ATH:[37.9715,23.7257,13.3,'Greqi','Greece'],BUD:[47.5,19.045,13,'Hungari','Hungary'],PRG:[50.087,14.415,13.2,'Çeki','Czechia'],BER:[52.517,13.39,12.8,'Gjermani','Germany'],AMS:[52.372,4.893,13.2,'Holandë','Netherlands'],DXB:[25.15,55.2,11.9,'Emiratet e Bashkuara Arabe','United Arab Emirates']};
const TIA=[41.4147,19.7206],km=(a,b)=>{const r=Math.PI/180,x=Math.sin((b[0]-a[0])*r/2)**2+Math.cos(a[0]*r)*Math.cos(b[0]*r)*Math.sin((b[1]-a[1])*r/2)**2;return 12742*Math.asin(Math.sqrt(x))};
const wsDest=c=>{const l=L(),v=WSV[c.a],at=v?[v[0],v[1]]:c.at,d=Math.round(km(TIA,at)/10)*10,m=Math.round((d/800*60+30)/5)*5;
 return{id:c.id,code:c.a,name:c.n[l],country:v?v[3+l]:'',lat:at[0],lng:at[1],zoom:v?v[2]:12.8,info:`${d.toLocaleString(l?'en-GB':'de-DE')} km · ${Math.floor(m/60)}h ${String(m%60).padStart(2,'0')}m`}};
const WST=[{cta:'Shiko paketat',play:'Luaj lëvizjen',pause:'Ndalo lëvizjen',title:'Pamje nga dritarja e avionit',failed:'Pamja live nuk u ngarkua'},{}];
/* Pamja nga dritarja ne banner: fluturon kur ndryshon qyteti, vetem rifreskon tekstin kur ndryshon gjuha */
let seat=null,seatKey='';
const seatSync=()=>{if(!window.WindowSeat)return;const c=C[S.c],k=c.id+'|'+S.l;if(k===seatKey)return;const same=seatKey.split('|')[0]==String(c.id);seatKey=k;
 if(!seat){seat=WindowSeat.mount($('seat'),{spot:$('spot'),hud:$('seatHud'),start:wsDest(c),text:WST[L()],onCta:()=>$('oferta').scrollIntoView({behavior:'smooth'})});return}
 const d=wsDest(c);if(same)seat.setText(WST[L()],d);else{seat.setText(WST[L()]);seat.select(d)}};
const esc=s=>String(s).replace(/[&<>"']/g,m=>'&#'+m.charCodeAt(0)+';');
const exact=c=>V[c.a]?.flights?.exact||null;
const group=c=>(V[c.a]?.tours||[]).filter(x=>!x.private);
const tour=(c,i)=>{const a=group(c);return i>1||!a.length?null:a[i?Math.floor(a.length/2):0]};
const fly=(c,i)=>exact(c)?exact(c).price+c.f[i]-c.f[0]:c.f[i];
const guide=(c,i)=>{const x=tour(c,i);return x?x.price*S.people:i<2?c.g[i]*S.people:c.g[2]*Math.ceil(S.people/15)};
let timer;
const load=()=>{const key=S.date+'|'+S.nights;if(key===vkey)return;vkey=key;V={};busy=true;clearTimeout(timer);
timer=setTimeout(async()=>{let got={};try{const x=await fetch(`/api/live?date=${S.date}&nights=${S.nights}`);if(x.ok)got=await x.json()}catch{}
if(key!==vkey)return;V=got;busy=false;draw()},400)};
const cost=(c,i)=>{const p=S.people,rooms=Math.ceil(p/2),f=fly(c,i)*p,h=c.h[i]*rooms*S.nights,g=guide(c,i),e=c.e[i]*S.nights*p;return{f,h,g,e,rooms,sum:f+h+g+e}};
// The agency's own choice for a tier (admin panel > Paketat), and the group total: its price when it has one, otherwise the estimate
const pkOf=(c,i)=>(c.pk&&c.pk[i])||null;
const sumOf=(c,i)=>{const k=pkOf(c,i);return k&&k.price?k.price*S.people:cost(c,i).sum};
const ppl=()=>S.people+' '+(L()?(S.people==1?'person':'people'):(S.people==1?'person':'persona'));
const nts=()=>S.nights+' '+(L()?(S.nights==1?'night':'nights'):(S.nights==1?'natë':'netë'));

const draw=()=>{load();pics(C[S.c]);vids(C[S.c]);const l=L(),c=C[S.c],p=S.people,N=c.n[l];document.documentElement.lang=S.l;
document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));{const H=t('h1'),k=H.search(/ (nga|from) /);$('h1').innerHTML=k>0?esc(H.slice(0,k))+' <em>'+esc(H.slice(k+1))+'</em>':esc(H)}document.querySelectorAll('[data-scroll]').forEach(b=>{const k=b.dataset.scroll.endsWith('-1')?'prev':'next';b.setAttribute('aria-label',t(k));b.title=t(k)});
document.querySelectorAll('[data-l]').forEach(e=>e.setAttribute('aria-pressed',e.dataset.l==S.l));
$('cities').innerHTML=C.map((x,i)=>`<button type="button" data-c="${i}" aria-pressed="${i==S.c}">${x.n[l]}</button>`).join('');
$('fcities').innerHTML=C.map((x,i)=>`<li><button type="button" data-c="${i}" data-up="1" aria-current="${i==S.c}">${x.n[l]}</button></li>`).join('');
for(const k of['people','nights','budget','date'])if(document.activeElement!==$(k))$(k).value=S[k];$('date').min=today;seatSync();
const R=[0,1,2].map(i=>{const r=cost(c,i),k=pkOf(c,i);return k&&k.price?{...r,sum:k.price*p,own:true}:r}),ok=R.filter(r=>r.sum/p<=S.budget).length,back=plus(S.date,S.nights),en=c.n[1];
$('oh').textContent=`${N}: ${ppl()}, ${nts()}`;
$('os').textContent=l?`${ok} of 3 packages fit ${eur(S.budget)} per person. ${dm(S.date)} to ${dm(back)}.`:`${ok} nga 3 paketa futen në ${eur(S.budget)} për person. ${dm(S.date)} deri ${dm(back)}.`;
const stops=x=>(x.stops?(l?`${x.stops} stop${x.stops>1?'s':''}`:`${x.stops} ndalesë`):(l?'Direct':'Direkt'))+(x.airline?', '+x.airline:'');
const q=encodeURIComponent;
const fits=R.map((r,i)=>[r.sum,i]).filter(([v])=>v/p<=S.budget).sort((a,b)=>b[0]-a[0]),pick=fits.length?fits[0][1]:-1;
$('packs').innerHTML=R.map((r,i)=>{const x=r.sum/p,o=x-S.budget,rm=r.rooms+' '+(l?(r.rooms==1?'double room':'double rooms'):(r.rooms==1?'dhomë dyshe':'dhoma dyshe'));
const row=(a,s,v,real)=>`<li><span>${a}<small>${esc(s)}</small><small class="${real?'real':''}">${real?(l?'Found price':'Çmim i gjetur'):(l?'Estimate':'Vlerësim')}</small></span><b>${eur(v)}</b></li>`;
const k=pkOf(c,i),tl=k&&k.tours.length?k.tours.map(z=>z[0]).join(', '):'';
const ownList=r.own?`<li><span>${t('hotel')}<small>${esc(k.hotel||t('ho')[i])}${k.hn[l]?', '+esc(k.hn[l]):''}</small></span></li>${tl?`<li><span>${t('toursT')}<small>${esc(tl)}</small></span></li>`:''}${k.note[l]?`<li><span>${t('incl')}<small>${esc(k.note[l])}</small></span></li>`:''}`:'';
return`<article class="pack${i==pick?' pick':''}${r.own?' own':''}">${i==pick?`<span class="badge">${t('fitb')}</span>`:''}<h3>${t('tier')[i]}</h3><p class="pp">${eur(x)} <small>${t('pp')}</small></p>${r.own?`<p class="ownp">${t('own')}</p>`:''}<p class="fit ${o>0?'over':''}">${o>0?eur(Math.ceil(o))+(l?' over budget':' mbi buxhet'):t('inb')}</p><ul>${r.own?ownList:row(t('flight'),i==0&&exact(c)?stops(exact(c)):t('fl')[i],r.f,i==0&&!!exact(c))+row(t('hotel'),(k&&k.hotel?k.hotel:t('ho')[i])+', '+rm,r.h)+row(t('guide'),tl||(tour(c,i)?(l?'Group tour':'Tur në grup'):t('gu')[i]),r.g,!tl&&!!tour(c,i))+row(t('food'),eur(c.e[i])+(l?' per person a day':' për person në ditë'),r.e)}</ul><p class="tot"><span>${t('total')}</span><span>${eur(r.sum)}</span></p><div class="go"><button type="button" class="book" data-book="${i}">${t('book')}</button><button type="button" class="cp" data-copy="${i}">${t('copy')}</button></div></article>`}).join('');
const mo=V[c.a]?.flights?.month,sv=mo?fly(c,0)-mo.price:0,D=$('deal');D.hidden=!(mo&&(!exact(c)||sv>=1)&&(mo.date!==S.date||mo.nights!==S.nights));
if(!D.hidden){D.dataset.date=mo.date;D.dataset.nights=mo.nights;D.textContent=l?`Flight found for ${eur(mo.price)}: ${dm(mo.date)}, ${mo.nights} nights. Use these dates`:`Fluturim i gjetur për ${eur(mo.price)}: ${dm(mo.date)}, ${mo.nights} netë. Përdor këto data`}
const anyF=C.some(exact),anyT=C.some(x=>group(x).length);
$('note').textContent=busy?(l?'Looking for real prices…':'Po kërkohen çmime reale…'):(anyF||anyT)?(l?'“Found price” is a recent market price and can change. Everything marked “Estimate” is approximate. We confirm the final price after your request.':'“Çmim i gjetur” është çmim i fundit i tregut dhe mund të ndryshojë. Çdo gjë me “Vlerësim” është e përafërt. Çmimin përfundimtar e konfirmojmë pas kërkesës suaj.'):t('sample');
const A=C.map((x,i)=>({i,n:x.n[l],v:sumOf(x,0)/p})).sort((a,b)=>a.v-b.v),mx=A[A.length-1].v;
$('ch').textContent=l?`${A[0].n} is the cheapest for your group`:`${A[0].n} del më lirë për grupin tuaj`;
$('bars').innerHTML=A.map((a,k)=>`<button type="button" data-c="${a.i}" data-up="1" class="${k?'':'best'}"><span>${a.n}</span><i style="width:${a.v/mx*100}%"></i><span>${eur(a.v)}</span></button>`).join('');
const VT=V[c.a]?.tours||[];$('gs').textContent=VT.length?(l?'Popular tours on Viator rated 4 or higher, cheapest first. Prices start from the amount shown.':'Ture të njohura te Viator me vlerësim 4 e lart, nga më e lira. Çmimet fillojnë nga shuma e treguar.'):t('gs');
const G=[0,1,2].map(i=>({i,v:guide(c,i)/p})).sort((a,b)=>a.v-b.v);
$('gh').textContent=l?`Guides in ${N}, cheapest first`:`Guida në ${N}, nga më e lira`;
$('gl').innerHTML=VT.length?VT.map(x=>`<li><div><h3>${esc(x.title)}</h3>★ ${x.rating.toFixed(1)} (${x.reviews})${x.private?(l?', private':', private'):''}</div><b>${eur(x.price)}<small>${l?'from':'nga'}</small></b></li>`).join(''):G.map((g,k)=>`<li><div><h3>${t('gu')[g.i]}</h3>${k?'':`<em>${t('best')}</em>`}</div><b>${eur(g.v)}<small>${t('pp')}</small></b></li>`).join('');
$('gv').hidden=true;
const OT=[...new Map((c.pk||[]).filter(Boolean).flatMap(k=>k.tours).map(z=>[z[0],z])).values()];
if(OT.length){$('gl').innerHTML=OT.map(z=>`<li><div><h3>${esc(z[0])}</h3>${esc(z[1][l]||'')}</div><b></b></li>`).join('');$('gs').textContent=l?`The tours we choose for our groups in ${N}. They are included in our packages.`:`Turet që zgjedhim për grupet tona në ${N}. Përfshihen në paketat tona.`}
$('fh').textContent=l?`What to eat in ${N}`:`Çfarë të hash në ${N}`;
const li=a=>a.map(d=>`<li><b lang="">${d[0]}</b>${d[1][l]}</li>`).join('');$('dishes').innerHTML=li(c.d);
$('areas').innerHTML=c.r.map(d=>`<li><b>${d[0]}</b>${d[1][l]}<br><a class="link" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&amp;query=${q('restaurants '+d[0]+' '+en)}">${t('map')}</a></li>`).join('');
souv();sights();events();offers();
try{localStorage.setItem('nisemi',JSON.stringify(S))}catch{}};

document.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;const D=b.dataset;
if(b.id=='deal'){take({date:D.date,nights:+D.nights});draw()}
else if(D.l){S.l=D.l;draw()}
else if(D.cat){want.has(D.cat)?want.delete(D.cat):want.add(D.cat);sights()}
else if(b.id=='suggest'){const l=L(),c=C[S.c];const txt=[(l?`Suggestions for ${c.n[1]}`:`Sugjerime për ${c.n[0]}`),...c.att.filter(a=>want.has(a.cat)).map(a=>`• ${a.n[l]}: ${a.todo[l]}`)].join('\n');try{await navigator.clipboard.writeText(txt);b.textContent=t('copied')}catch{b.textContent=t('nocopy')}setTimeout(()=>{if(b.isConnected)b.textContent=t('sugcopy')},1800)}
else if(D.offer){const l=L(),c=C[S.c],o=c.of.find(x=>x.id==D.offer);if(!o)return;const txt=[`${o.title[l]} (${c.n[l]})`,o.nights?`${o.nights} ${l?'nights':'netë'}${o.from?', '+dm(o.from)+(o.to?' – '+dm(o.to):''):''}`:'',o.desc[l],o.inc[l]?(l?'Included: ':'Përfshihet: ')+o.inc[l]:'',`${eur(o.price)} ${t('pp')}`,`${t('total')} (${ppl()}): ${eur(o.price*S.people)}`,o.url||''].filter(Boolean).join('\n');try{await navigator.clipboard.writeText(txt);b.textContent=t('copied')}catch{b.textContent=t('nocopy')}setTimeout(()=>{if(b.isConnected)b.textContent=t('copy')},1800)}
else if(b.id=='svcopy'){const l=L(),c=C[S.c];const txt=[(l?`Souvenirs from ${c.n[1]}`:`Suvenire nga ${c.n[0]}`),'',t('svbuy')+':',...c.sv.map(d=>`• ${d[0]}: ${d[1][l]}`),'',t('svwhere')+':',...c.sh.map(d=>`• ${d[0]}: ${d[1][l]}`)].join('\n');try{await navigator.clipboard.writeText(txt);b.textContent=t('copied')}catch{b.textContent=t('nocopy')}setTimeout(()=>{if(b.isConnected)b.textContent=t('svcopyb')},1800)}

else if(D.book!==undefined)openBook(+D.book);
else if('close' in D)$('book').close();
else if(D.scroll){const[id,d]=D.scroll.split(','),el=$(id);el.scrollBy({left:+d*el.clientWidth*.85,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}
else if(D.c){S.c=+D.c;draw();if(D.up)$('top').scrollIntoView();else $('cities').children[S.c].focus()}
else if(D.s){const[k,v]=D.s.split(',');take({[k]:S[k]+ +v});draw()}
else if(D.copy){const i=+D.copy,c=C[S.c],r=cost(c,i),l=L();const k=pkOf(c,i),own=!!(k&&k.price);const txt=own?[`${c.n[l]}, ${t('tier')[i]}`,`${dm(S.date)} – ${dm(plus(S.date,S.nights))}, ${ppl()}, ${nts()}`,k.hotel?`${t('hotel')}: ${k.hotel}`:'',k.tours.length?`${t('toursT')}: ${k.tours.map(z=>z[0]).join(', ')}`:'',k.note[l]?`${t('incl')}: ${k.note[l]}`:'',`${t('total')}: ${eur(k.price*S.people)} (${eur(k.price)} ${t('pp')})`].filter(Boolean).join('\n'):[`${c.n[l]}, ${t('tier')[i]}`,`${dm(S.date)} – ${dm(plus(S.date,S.nights))}, ${ppl()}, ${nts()}`,`${t('flight')}: ${eur(r.f)}`,`${t('hotel')}: ${eur(r.h)}`,`${t('guide')}: ${eur(r.g)}`,`${t('food')}: ${eur(r.e)}`,`${t('total')}: ${eur(r.sum)} (${eur(r.sum/S.people)} ${t('pp')})`,l?'Approximate prices, may change':'Çmime të përafërta, mund të ndryshojnë'].join('\n');
try{await navigator.clipboard.writeText(txt);b.textContent=t('copied')}catch{b.textContent=t('nocopy')}setTimeout(()=>{if(b.isConnected)b.textContent=t('copy')},1800)}});
// Booking request: the client sends name and phone; the agency confirms hotel, tours and price and takes the payment itself
let BK=null;
const openBook=i=>{const c=C[S.c],l=L(),k=pkOf(c,i),own=!!(k&&k.price),tot=sumOf(c,i);
BK={city_id:c.id,tier:i,people:S.people,nights:S.nights,date:S.date,price_pp:Math.round(tot/S.people),total:Math.round(tot),own_price:own,lang:S.l};
$('bksum').textContent=`${c.n[l]} · ${t('tier')[i]} · ${ppl()} · ${nts()} · ${dm(S.date)} – ${dm(plus(S.date,S.nights))} · ${eur(tot/S.people)} ${t('pp')}${own?'':' ('+(l?'estimate':'vlerësim')+')'}`;
$('bkerr').textContent='';$('bkf').hidden=false;$('bkok').hidden=true;$('book').showModal();$('bkname').focus()};
$('bkf').addEventListener('submit',async e=>{e.preventDefault();const btn=$('bkf').querySelector('.bkgo'),l=L(),v=id=>$(id).value.trim();
if(v('bkname').length<2){$('bkerr').textContent=l?'Please write your name.':'Shkruani emrin.';$('bkname').focus();return}
if(v('bkphone').replace(/\D/g,'').length<6){$('bkerr').textContent=l?'Please write a phone number we can call or message.':'Shkruani një numër telefoni ku mund t\'ju telefonojmë ose shkruajmë.';$('bkphone').focus();return}
btn.disabled=true;btn.textContent=t('bksending');$('bkerr').textContent='';
try{const x=await fetch('/api/book',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...BK,name:v('bkname'),phone:v('bkphone'),email:v('bkemail'),message:v('bkmsg'),website:$('bkweb').value})});
const j=await x.json().catch(()=>({}));if(!x.ok)throw new Error(j.error||t('bkfail'));
$('bkf').reset();$('bkf').hidden=true;$('bkok').hidden=false;$('bkok').querySelector('button').focus()}
catch(err){$('bkerr').textContent=err.message||t('bkfail')}
finally{btn.disabled=false;btn.textContent=t('bksend')}});
const calm=matchMedia('(prefers-reduced-motion: reduce)'),touch=matchMedia('(hover: none)');
// YouTube links play in YouTube's own embedded player (allowed by YouTube when the owner allows embedding); files play in <video>.
const ytId=s=>(/(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/.exec(s)||[])[1];
const ytStart=s=>+(/[?&](?:t|start)=(\d+)/.exec(s)||[])[1]||0;
const stopV=card=>{const v=card.querySelector('video');if(v)v.pause();card.querySelector('iframe')?.remove();clearTimeout(card._t);card.classList.remove('want','playing')};
const idle=()=>{if(redo&&!document.querySelector('#sights .want')){redo=false;setTimeout(sights,0)}};
const startV=card=>{const src=card.dataset.v;if(!src)return;document.querySelectorAll('#sights .want').forEach(x=>x!==card&&stopV(x));
card.classList.add('want');const id=ytId(src);
if(id){if(card.querySelector('iframe'))return;const f=document.createElement('iframe');
f.src=`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&controls=0&loop=1&playlist=${id}&playsinline=1&rel=0&disablekb=1&iv_load_policy=3&modestbranding=1&start=${ytStart(src)}&origin=${encodeURIComponent(location.origin)}`;
Object.assign(f,{title:'',tabIndex:-1});f.setAttribute('allow','autoplay; encrypted-media');f.referrerPolicy='strict-origin-when-cross-origin';f.setAttribute('aria-hidden','true');
card.querySelector('.ph').insertBefore(f,card.querySelector('.tag'));
// YouTube shows a black frame and a title while loading: fade the video in once it is running
const show=()=>{if(card.classList.contains('want')&&card.contains(f))card.classList.add('playing')};
f.addEventListener('load',()=>setTimeout(show,900));card._t=setTimeout(show,2500);return}
let v=card.querySelector('video');
if(!v){v=document.createElement('video');Object.assign(v,{muted:true,loop:true,playsInline:true,preload:'auto',src});v.setAttribute('aria-hidden','true');
v.addEventListener('playing',()=>{if(card.classList.contains('want'))card.classList.add('playing')});
v.addEventListener('error',()=>{stopV(card);delete card.dataset.v;v.remove()});
card.querySelector('.ph').insertBefore(v,card.querySelector('.tag'))}
v.play().catch(()=>stopV(card))};
// Arrows only where a card row has more cards than fit
const railNav=()=>document.querySelectorAll('.arrows').forEach(n=>{const el=$(n.querySelector('[data-scroll]').dataset.scroll.split(',')[0]);n.hidden=el.scrollWidth<=el.clientWidth+4});
const RO=new ResizeObserver(railNav),MO=new MutationObserver(railNav);['offers','sights','evs'].forEach(id=>{RO.observe($(id));MO.observe($(id),{childList:true})});
const SG=$('sights');
// Computer: the video starts when the mouse is over the card (or keyboard focus is in it) and stops when it leaves.
SG.addEventListener('pointerover',e=>{if(e.pointerType!=='mouse'||calm.matches)return;const c=e.target.closest('.sight[data-v]');if(c&&!c.contains(e.relatedTarget))startV(c)});
SG.addEventListener('pointerout',e=>{if(e.pointerType!=='mouse')return;const c=e.target.closest('.sight.want');if(c&&!c.contains(e.relatedTarget)){stopV(c);idle()}});
SG.addEventListener('focusin',e=>{if(calm.matches||!e.target.matches(':focus-visible'))return;const c=e.target.closest('.sight[data-v]');if(c)startV(c)});
SG.addEventListener('focusout',e=>{const c=e.target.closest('.sight.want');if(c&&!c.contains(e.relatedTarget)){stopV(c);idle()}});
// Phone (no mouse): the card crossing the middle of the screen plays; everything stops when it leaves the screen.
const IO='IntersectionObserver' in window&&new IntersectionObserver(es=>es.forEach(x=>{if(!x.isIntersecting&&x.target.classList.contains('want')){stopV(x.target);idle()}}));
const MID='IntersectionObserver' in window&&new IntersectionObserver(es=>{if(!touch.matches||calm.matches)return;for(const x of es)if(x.isIntersecting)startV(x.target)},{rootMargin:'-45% 0px -45% 0px'});
new MutationObserver(()=>{for(const o of [IO,MID])if(o){o.disconnect();SG.querySelectorAll('.sight[data-v]').forEach(x=>o.observe(x))}}).observe(SG,{childList:true});
$('f').addEventListener('submit',e=>e.preventDefault());
$('f').addEventListener('input',e=>{const x=e.target;if(x.value==='')return;take({[x.id]:x.id=='date'?x.value:+x.value});draw()});
$('f').addEventListener('change',e=>{e.target.value=S[e.target.id]});
try{take(JSON.parse(localStorage.getItem('nisemi')))}catch{}
draw();
})();
