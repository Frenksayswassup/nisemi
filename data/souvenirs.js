// Starting souvenir tips per city (by airport code). Copied into the database once; after that edited in the admin panel.
// buy: [name, what it is / who it suits (sq), (en)]   where: [place, why it is cheaper / tip (sq), (en)]
module.exports = {
  FCO: {
    buy: [
      ['Limoncello', 'Liker limoni nga jugu i Italisë. Shishet e vogla janë dhuratë e mirë për të rriturit.', 'Lemon liqueur from southern Italy. Small bottles make a good gift for adults.'],
      ['Kafe dhe moka Bialetti', 'Kafe italiane e bluar dhe xhezve klasike moka, për këdo që pi kafe në shtëpi.', 'Ground Italian coffee and the classic moka pot, for anyone who makes coffee at home.'],
      ['Makarona dhe erëza', 'Pako makaronash në forma të veçanta, pesto dhe erëza, të lehta për t’u mbajtur në valixhe.', 'Unusual pasta shapes, pesto and spices, easy to carry in a suitcase.'],
      ['Rruzare dhe kujtime nga Vatikani', 'Dhuratë e çmuar për gjyshërit dhe familjet besimtare.', 'A treasured gift for grandparents and religious families.'],
    ],
    where: [
      ['Supermarketet (Conad, Carrefour, Coop)', 'Limoncello, kafe, makarona dhe pesto kushtojnë shumë më lirë se në dyqanet pranë monumenteve.', 'Limoncello, coffee, pasta and pesto cost far less than in shops near the monuments.'],
      ['Porta Portese (vetëm të dielën në mëngjes)', 'Tregu më i madh i Romës për gjëra të lira. Pazarllëku pranohet.', 'Rome’s biggest market for cheap finds. Bargaining is expected.'],
      ['Mercato di Testaccio', 'Treg ushqimi i romakëve, me çmime më të mira se Campo de’ Fiori.', 'A food market used by Romans, with better prices than Campo de’ Fiori.'],
    ],
  },
  IST: {
    buy: [
      ['Lokum dhe bakllava', 'Lokum me fëstëk ose trëndafil dhe bakllava në kuti, dhurata më e pëlqyer për të gjithë familjen.', 'Pistachio or rose Turkish delight and boxed baklava, the favourite gift for the whole family.'],
      ['Çaj dhe kafe turke me xhezve', 'Çaj turk, gota çaji në formë tulipani dhe kafe turke me xhezve bakri.', 'Turkish tea, tulip-shaped tea glasses and Turkish coffee with a copper pot.'],
      ['Syri i keq (nazar)', 'Varëse dhe byzylykë kundër syrit të keq, të vegjël, të lirë dhe të pëlqyer nga fëmijët.', 'Evil-eye charms and bracelets: small, cheap and loved by children.'],
      ['Peshtemal dhe peshqirë pambuku', 'Peshqirë të hollë turkë për banjë ose plazh, praktikë për çdo shtëpi.', 'Thin Turkish cotton towels for the bath or beach, useful in any home.'],
    ],
    where: [
      ['Tregu i Kadıköy-t (ana aziatike)', 'Lokum, erëza dhe çaj me çmime për vendasit, shumë më lirë se në qendrën turistike.', 'Turkish delight, spices and tea at local prices, much cheaper than in the tourist centre.'],
      ['Supermarketet Migros dhe BİM', 'Çaj, kafe turke dhe lokum i paketuar me çmim fiks, pa pazarllëk.', 'Tea, Turkish coffee and packed Turkish delight at fixed prices, no haggling.'],
      ['Pazari i Erëzave dhe Grand Bazaar', 'Për ambient janë të mrekullueshëm, por bëj pazar: fillo nga gjysma e çmimit që të thonë.', 'Wonderful for the atmosphere, but haggle: start at half the first price.'],
    ],
  },
  BCN: {
    buy: [
      ['Turrón', 'Ëmbëlsirë tradicionale me bajame dhe mjaltë, në pako që nuk prishen.', 'Traditional almond and honey nougat, in packs that keep well.'],
      ['Vaj ulliri dhe shafran', 'Vaj ulliri spanjoll dhe shafran, dhuratë e vlefshme për ata që gatuajnë.', 'Spanish olive oil and saffron, a valuable gift for people who cook.'],
      ['Espadrile', 'Këpucë tradicionale prej kanavaci me shollë spango, për fëmijë dhe të rritur.', 'Traditional canvas shoes with rope soles, for children and adults.'],
      ['Mozaikë në stilin e Gaudít', 'Hardhuca dhe pjata me mozaik me ngjyra si në Park Güell.', 'Colourful mosaic lizards and plates like those in Park Güell.'],
    ],
    where: [
      ['Mercadona dhe supermarketet e tjera', 'Turrón, vaj ulliri dhe shafran me çmime shumë më të ulëta se në La Boqueria.', 'Turrón, olive oil and saffron at much lower prices than at La Boqueria.'],
      ['Mercat de Sant Antoni', 'Treg i vendasve. Të dielën ka edhe treg librash dhe kartolinash të vjetra.', 'A locals’ market. On Sundays it also has a market for books and old postcards.'],
      ['Mos bli në La Rambla', 'Dyqanet e suvenireve në La Rambla dhe rreth Sagrada Família janë më të shtrenjtat.', 'The souvenir shops on La Rambla and around Sagrada Família are the most expensive.'],
    ],
  },
  CDG: {
    buy: [
      ['Kozmetikë franceze nga farmacia', 'Kremra La Roche-Posay, Avène, Caudalie e të tjerë: dhuratë e pëlqyer për nënat dhe motrat.', 'Creams from La Roche-Posay, Avène, Caudalie and others: a favourite gift for mothers and sisters.'],
      ['Makarona dhe çokollata', 'Ëmbëlsira franceze në kuti të bukura, për t’i ngrënë brenda pak ditësh.', 'French sweets in pretty boxes, to be eaten within a few days.'],
      ['Mustardë dhe erëza të Provencës', 'Mustardë Dijon dhe herbes de Provence, të lehta dhe të lira.', 'Dijon mustard and herbes de Provence, light and cheap.'],
      ['Kulla Eiffel në miniaturë', 'Kujtimi klasik për fëmijët dhe për këdo që s’ka qenë në Paris.', 'The classic keepsake for children and anyone who hasn’t been to Paris.'],
    ],
    where: [
      ['City Pharma (Rue du Four, Saint-Germain)', 'Farmacia më e lirë e Parisit për kozmetikë franceze. Shko herët se mbushet shpejt.', 'The cheapest pharmacy in Paris for French cosmetics. Go early, it gets crowded.'],
      ['Monoprix dhe Carrefour', 'Mustardë, çokollata, erëza dhe biskota franceze me çmime normale.', 'Mustard, chocolate, spices and French biscuits at normal prices.'],
      ['Dyqanet poshtë Montmartre-it', 'Miniaturat e Kullës Eiffel dhe magnetët kushtojnë më pak në rrugicat poshtë Sacré-Cœur-it.', 'Eiffel Tower miniatures and magnets cost less in the streets below Sacré-Cœur.'],
    ],
  },
  VIE: {
    buy: [
      ['Mozartkugeln', 'Topthat e çokollatës me marzipan me fytyrën e Mozartit, simboli i Vjenës.', 'Chocolate and marzipan balls with Mozart’s face, the symbol of Vienna.'],
      ['Vafera Manner', 'Vaferat rozë me lajthi, të dashura për fëmijët dhe të lira.', 'The pink hazelnut wafers, loved by children and cheap.'],
      ['Sachertorte në kuti', 'Torta e famshme me çokollatë dhe kajsi, në kuti druri që zgjat disa ditë.', 'The famous chocolate and apricot cake, in a wooden box that keeps for a few days.'],
      ['Kujtime të Sisit', 'Yje, kuti dhe gota me motivet e perandoreshës Elisabeth.', 'Stars, boxes and cups with Empress Elisabeth motifs.'],
    ],
    where: [
      ['Supermarketet Billa dhe Spar', 'Mozartkugeln dhe vafera Manner kushtojnë shumë më lirë se në dyqanet e qendrës.', 'Mozartkugeln and Manner wafers cost far less than in central shops.'],
      ['Naschmarkt (të shtunën edhe tregu i vjetërsirave)', 'Erëza, çaj dhe ëmbëlsira. Të shtunën në mëngjes ka edhe tregun e gjërave të përdorura.', 'Spices, tea and sweets. On Saturday mornings there is also a flea market.'],
      ['Mos bli rreth Stephansplatz', 'Dyqanet e suvenireve pranë katedrales janë më të shtrenjtat e qytetit.', 'The souvenir shops by the cathedral are the most expensive in town.'],
    ],
  },
  BGY: {
    buy: [
      ['Panettone', 'Kek tradicional milanez, sidomos para Krishtlindjeve, dhuratë për gjithë familjen.', 'Milan’s traditional sweet bread, especially before Christmas, a gift for the whole family.'],
      ['Parmigiano dhe ushqime italiane', 'Djathë Parmigiano i paketuar me vakum, pesto dhe vaj ulliri.', 'Vacuum-packed Parmigiano, pesto and olive oil.'],
      ['Kafe dhe moka Bialetti', 'Bialetti vjen nga zona e Milanos: xhezvet moka janë dhuratë praktike.', 'Bialetti comes from the Milan area: moka pots are a practical gift.'],
      ['Veshje dhe aksesorë', 'Milano është qyteti i modës. Veshjet e markave kushtojnë më pak në dyqanet outlet.', 'Milan is the fashion capital. Brand clothes cost less in outlet stores.'],
    ],
    where: [
      ['Supermarketet Esselunga dhe Carrefour', 'Parmigiano, panettone dhe kafe me çmime shumë më të mira se në qendër.', 'Parmigiano, panettone and coffee at much better prices than in the centre.'],
      ['Corso Buenos Aires', 'Një nga rrugët më të gjata të dyqaneve në Evropë, me marka për çdo buxhet.', 'One of Europe’s longest shopping streets, with brands for every budget.'],
      ['Serravalle Designer Outlet', 'Outlet i madh jashtë qytetit, me autobus nga Milano: marka me zbritje të mëdha.', 'A large outlet outside the city, by bus from Milan: brands at big discounts.'],
    ],
  },
  LTN: {
    buy: [
      ['Çaj anglez dhe biskota shortbread', 'Çaj Twinings ose Yorkshire dhe biskota me gjalpë në kuti metalike.', 'Twinings or Yorkshire tea and butter shortbread in tins.'],
      ['Gjëra Harry Potter', 'Shkopinj magjikë, shalle të shtëpive të Hogwarts-it dhe ëmbëlsira, të pëlqyera nga fëmijët.', 'Wands, Hogwarts house scarves and sweets, loved by children.'],
      ['Autobusi i kuq dhe kabina telefonike', 'Miniatura dhe kuti çaji me simbolet e Londrës.', 'Miniatures and tea tins with London’s symbols.'],
      ['Çokollata Cadbury', 'Çokollata britanike që nuk gjenden njësoj në shtëpi.', 'British chocolate that tastes different from the versions at home.'],
    ],
    where: [
      ['Supermarketet Tesco, Sainsbury’s dhe Lidl', 'Çaj, biskota dhe çokollata me çmime normale, shumë më lirë se dyqanet turistike.', 'Tea, biscuits and chocolate at normal prices, much cheaper than tourist shops.'],
      ['Primark (Oxford Street)', 'Bluza, çanta dhe kujtime të Londrës me çmimet më të ulëta.', 'London T-shirts, bags and keepsakes at the lowest prices.'],
      ['Tregjet Camden dhe Portobello Road', 'Gjëra origjinale dhe të përdorura. Portobello ka ditën më të mirë të shtunën.', 'Original and second-hand finds. Portobello is best on Saturdays.'],
    ],
  },
  ATH: {
    buy: [
      ['Vaj ulliri dhe sapun ulliri', 'Vaj ulliri grek dhe sapunë natyralë, dhuratë e dobishme dhe e lirë.', 'Greek olive oil and natural soaps, a useful and cheap gift.'],
      ['Mjaltë trumze dhe çaj mali', 'Mjaltë grek dhe çaj mali (sideritis), të pëlqyer nga gjyshërit.', 'Greek thyme honey and mountain tea (sideritis), loved by grandparents.'],
      ['Syri grek (mati) dhe komboloi', 'Varëse kundër syrit të keq dhe rruaza kombolói për të rriturit.', 'Evil-eye charms and komboloi worry beads for adults.'],
      ['Uzo', 'Pija tradicionale greke me anason, për të rriturit.', 'The traditional Greek anise drink, for adults.'],
    ],
    where: [
      ['Tregu Qendror dhe rruga Evripidou', 'Erëza, çaj mali dhe ullinj me çmime për vendasit.', 'Spices, mountain tea and olives at local prices.'],
      ['Supermarketet Sklavenitis dhe AB', 'Vaj ulliri, mjaltë dhe uzo shumë më lirë se në Plaka.', 'Olive oil, honey and ouzo much cheaper than in Plaka.'],
      ['Tregu i Monastirakit', 'Për suvenire dhe gjëra të vjetra bëj pazar. Të dielën ka më shumë tezga.', 'Haggle for souvenirs and antiques. Sundays have the most stalls.'],
    ],
  },
  BUD: {
    buy: [
      ['Paprika hungareze', 'Paprika e ëmbël dhe djegëse, dhurata më tipike e Hungarisë.', 'Sweet and hot paprika, Hungary’s most typical gift.'],
      ['Sallam Pick', 'Sallami i famshëm hungarez, që zgjat shumë pa frigorifer.', 'The famous Hungarian salami, which keeps long without a fridge.'],
      ['Verë Tokaji', 'Verë e ëmbël e famshme hungareze, për të rriturit.', 'Hungary’s famous sweet wine, for adults.'],
      ['Qëndisma dhe porcelan', 'Mbulesa të qëndisura me lule dhe porcelan i pikturuar me dorë.', 'Embroidered floral cloths and hand-painted porcelain.'],
    ],
    where: [
      ['Supermarketet Spar dhe Lidl', 'Paprika dhe sallam Pick kushtojnë shumë më pak se në dyqanet e suvenireve.', 'Paprika and Pick salami cost far less than in souvenir shops.'],
      ['Tregu Qendror (Nagyvásárcsarnok)', 'Kati i parë ka qëndisma dhe suvenire: krahaso çmimet midis tezgave para se të blesh.', 'The upper floor has embroidery and souvenirs: compare stalls before buying.'],
      ['Mos bli në rrugën Váci', 'Rruga Váci është më e shtrenjta për suvenire në Budapest.', 'Váci Street is the most expensive place for souvenirs in Budapest.'],
    ],
  },
  PRG: {
    buy: [
      ['Kristal Bohemie', 'Gota dhe vazo kristali, dhuratë e veçantë për prindërit.', 'Crystal glasses and vases, a special gift for parents.'],
      ['Krtek (Urithi i vogël)', 'Kukulla e njohur e filmave vizatimorë çekë, e dashur për fëmijët.', 'The well-known mole from Czech cartoons, loved by children.'],
      ['Becherovka', 'Liker çek me bimë, për të rriturit.', 'A Czech herbal liqueur, for adults.'],
      ['Vafera Karlovy Vary dhe marioneta', 'Vafera të rrumbullakëta banjash dhe marioneta druri.', 'Round spa wafers and wooden marionettes.'],
    ],
    where: [
      ['Supermarketet Albert, Billa dhe Lidl', 'Becherovka dhe vaferat kushtojnë shumë më lirë se në Qytetin e Vjetër.', 'Becherovka and wafers cost much less than in the Old Town.'],
      ['Dyqanet e lodrave në qytet', 'Krtek gjendet në dyqanet e zakonshme të lodrave me çmim më të ulët se pranë Urës së Karlit.', 'Krtek is cheaper in ordinary toy shops than near Charles Bridge.'],
      ['Kujdes me kristalin dhe granatin', 'Bli në dyqane me certifikatë: shumë dyqane turistike shesin imitime.', 'Buy from certified shops: many tourist shops sell imitations.'],
    ],
  },
  BER: {
    buy: [
      ['Ampelmann', 'Njeriu i semaforit të Berlinit Lindor, në bluza, çanta dhe ëmbëlsira, i pëlqyer nga fëmijët.', 'East Berlin’s traffic-light man, on T-shirts, bags and sweets, loved by children.'],
      ['Ritter Sport dhe Haribo', 'Çokollata katrore dhe karamele gjermane, të lira dhe të pëlqyera nga të gjithë.', 'Square chocolate bars and German gummies, cheap and loved by all.'],
      ['Ariu i Berlinit', 'Simboli i qytetit, si lodër pelushi ose figurë.', 'The city’s symbol, as a plush toy or figure.'],
      ['Kujtime të Murit', 'Kartolina dhe libra për historinë e Murit të Berlinit.', 'Postcards and books about the history of the Berlin Wall.'],
    ],
    where: [
      ['Supermarketet Rewe, Edeka dhe Lidl', 'Ritter Sport dhe Haribo me çmimet më të ulëta.', 'Ritter Sport and Haribo at the lowest prices.'],
      ['Tregu i Mauerpark (të dielën)', 'Treg i madh i gjërave të përdorura dhe të punuara me dorë.', 'A big flea market for second-hand and handmade items.'],
      ['Bunte Schokowelt (Ritter Sport)', 'Fëmijët mund të bëjnë vetë çokollatën e tyre: argëtim dhe dhuratë njëkohësisht.', 'Children can make their own chocolate bar: fun and a gift at once.'],
    ],
  },
  AMS: {
    buy: [
      ['Stroopwafel', 'Vafera me karamel, të lehta për t’u mbajtur dhe të pëlqyera nga fëmijët.', 'Caramel waffle cookies, easy to carry and loved by children.'],
      ['Djathë Gouda', 'Djathë holandez i paketuar me vakum, mund të mbahet në valixhe.', 'Vacuum-packed Dutch cheese that travels in a suitcase.'],
      ['Qeramikë Delft blu', 'Pjata dhe mullinj të vegjël me ngjyrë blu dhe të bardhë.', 'Blue-and-white plates and little windmills.'],
      ['Tulipanë dhe nallane druri', 'Qepë tulipanësh me certifikatë eksporti dhe nallane të vogla për fëmijët.', 'Tulip bulbs with an export certificate and small wooden clogs for children.'],
    ],
    where: [
      ['Supermarketet Albert Heijn dhe Jumbo', 'Stroopwafel dhe Gouda kushtojnë shumë më pak se në dyqanet e djathit në qendër.', 'Stroopwafels and Gouda cost far less than in the cheese shops in the centre.'],
      ['Tregu Albert Cuyp', 'Treg rruge i përditshëm (përveç të dielës), me suvenire dhe stroopwafel të freskët.', 'A daily street market (closed Sundays), with souvenirs and fresh stroopwafels.'],
      ['Bloemenmarkt', 'Qepë tulipanësh të certifikuara për eksport. Kontrollo rregullat e doganës për bimët.', 'Tulip bulbs certified for export. Check customs rules for plants.'],
    ],
  },
  DXB: {
    buy: [
      ['Hurma', 'Hurma arabe të llojeve të ndryshme, edhe me bajame ose çokollatë.', 'Arabian dates of many kinds, also filled with almonds or covered in chocolate.'],
      ['Parfume arabe dhe oud', 'Parfume me vaj dhe temjan oud, dhuratë e veçantë për të rriturit.', 'Oil perfumes and oud incense, a special gift for adults.'],
      ['Erëza', 'Shafran, kardamom dhe përzierje erëzash nga souk-u.', 'Saffron, cardamom and spice mixes from the souk.'],
      ['Çokollatë me qumësht deveje', 'Çokollata Al Nassma, e veçantë për Dubain.', 'Al Nassma chocolate, unique to Dubai.'],
    ],
    where: [
      ['Carrefour dhe Lulu Hypermarket', 'Hurma, erëza dhe çokollata me çmim fiks, shumë më lirë se në qendrat tregtare.', 'Dates, spices and chocolate at fixed prices, much cheaper than in the malls.'],
      ['Souk-ët e Deirës (Erëzat dhe Ari)', 'Pazarllëku pritet: fillo nga gjysma ose një e treta e çmimit të parë.', 'Haggling is expected: start at a half or a third of the first price.'],
      ['Dragon Mart', 'Qendër e madhe me mallra të lira për shtëpi dhe lodra.', 'A huge centre with cheap household goods and toys.'],
    ],
  },
};
