// Starting content for the database. Used only when the database is new and empty;
// after that everything is edited in the admin panel (/admin).

// Category of the attractions already in cities.js, by their Wikipedia title.
const categoryOf = {
  'Colosseum': 'histori', 'Trevi Fountain': 'histori', 'Pantheon, Rome': 'histori', 'Vatican Museums': 'muze',
  'Hagia Sophia': 'histori', 'Topkapı Palace': 'muze', 'Grand Bazaar, Istanbul': 'blerje', 'Bosphorus': 'natyre',
  'Sagrada Família': 'histori', 'Park Güell': 'natyre', 'La Rambla, Barcelona': 'blerje', 'Casa Batlló': 'muze',
  'Eiffel Tower': 'histori', 'Louvre': 'muze', 'Montmartre': 'histori', 'Palace of Versailles': 'histori',
  'Schönbrunn Palace': 'histori', "St. Stephen's Cathedral, Vienna": 'histori', 'Hofburg': 'muze', 'Wiener Riesenrad': 'familje',
  'Milan Cathedral': 'histori', 'Galleria Vittorio Emanuele II': 'blerje', 'Sforza Castle': 'muze', 'Navigli': 'nate',
  'Big Ben': 'histori', 'Tower Bridge': 'histori', 'British Museum': 'muze', 'London Eye': 'familje',
  'Acropolis of Athens': 'histori', 'Plaka': 'ushqim', 'Temple of Olympian Zeus, Athens': 'histori', 'Mount Lycabettus': 'natyre',
  'Hungarian Parliament Building': 'histori', 'Széchenyi thermal bath': 'argetim', "Fisherman's Bastion": 'histori', 'Buda Castle': 'histori',
  'Charles Bridge': 'histori', 'Prague Castle': 'histori', 'Prague astronomical clock': 'histori', 'Old Town Square': 'histori',
  'Brandenburg Gate': 'histori', 'Berlin Wall Memorial': 'histori', 'Museum Island': 'muze', 'Reichstag building': 'histori',
  'Rijksmuseum': 'muze', 'Anne Frank House': 'muze', 'Canals of Amsterdam': 'argetim', 'Van Gogh Museum': 'muze',
  'Burj Khalifa': 'argetim', 'Dubai Mall': 'blerje', 'Palm Jumeirah': 'natyre', 'Dubai Creek': 'blerje',
};

// More attractions of other kinds, by city airport: [Wikipedia title, category, [name sq, en], [what to do sq, en]]
const moreAttractions = {
  FCO: [
    ['Villa Borghese gardens', 'natyre', ['Villa Borghese', 'Villa Borghese'], ['Merr me qira biçikletë ose varkë në liqen dhe vizito Galerinë Borghese (vetëm me rezervim).', 'Rent a bike or a rowing boat on the lake and visit the Borghese Gallery (booking required).']],
    ['Trastevere', 'nate', ['Trastevere', 'Trastevere'], ['Darkë në tratoritë e rrugicave dhe pije në sheshin Santa Maria in Trastevere.', 'Dinner in the trattorias of the lanes and drinks on Piazza Santa Maria in Trastevere.']],
  ],
  IST: [
    ['Galata Bridge', 'ushqim', ['Ura e Galatës', 'Galata Bridge'], ['Ha sanduiç peshku pranë urës, shiko peshkatarët dhe ngjitu te Kulla e Galatës afër.', 'Eat a fish sandwich by the bridge, watch the anglers and climb the nearby Galata Tower.']],
    ['İstiklal Avenue', 'blerje', ['Rruga İstiklal', 'İstiklal Avenue'], ['Rruga e dyqaneve me tramvajin e kuq historik. Natën rrugët anësore mbushen me bare.', 'The shopping street with the red heritage tram. At night the side streets fill with bars.']],
  ],
  BCN: [
    ['Montjuïc', 'natyre', ['Montjuïc', 'Montjuïc'], ['Ngjitu me teleferik te kështjella dhe në mbrëmje shiko Shatërvanin Magjik (kontrollo oraret).', 'Ride the cable car up to the castle and watch the Magic Fountain in the evening (check the times).']],
    ['Camp Nou', 'sport', ['Camp Nou', 'Camp Nou'], ['Bëj turin e stadiumit dhe muzeun e FC Barcelonës, ose shiko një ndeshje.', 'Take the stadium tour and FC Barcelona museum, or see a match.']],
  ],
  CDG: [
    ['Disneyland Paris', 'familje', ['Disneyland Paris', 'Disneyland Paris'], ['Një ditë e plotë për fëmijë dhe të rritur, rreth 40 minuta me trenin RER A.', 'A full day for kids and adults, about 40 minutes on the RER A train.']],
    ['Jardin du Luxembourg', 'natyre', ['Kopshti i Luksemburgut', 'Luxembourg Gardens'], ['Pusho pranë shatërvanit në karriget e gjelbra. Fëmijët lëshojnë varka të vogla në pellg.', 'Relax by the fountain on the green chairs. Kids sail little boats on the pond.']],
  ],
  VIE: [
    ['Naschmarkt', 'ushqim', ['Naschmarkt', 'Naschmarkt'], ['Provo ushqime nga gjithë bota. Të shtunave ka edhe treg antikash.', 'Try food from all over the world. On Saturdays there is also a flea market.']],
    ['Vienna State Opera', 'argetim', ['Opera Shtetërore', 'State Opera'], ['Biletat në këmbë kushtojnë vetëm pak euro. Ditën mund të bësh turin me guidë.', 'Standing tickets cost only a few euros. By day you can take a guided tour.']],
  ],
  BGY: [
    ['Lake Como', 'natyre', ['Liqeni i Komos', 'Lake Como'], ['Një ditë me tren deri në Varenna ose Como dhe lundrim me traget mes fshatrave.', 'A day trip by train to Varenna or Como and a ferry ride between the villages.']],
    ['San Siro', 'sport', ['San Siro', 'San Siro'], ['Bëj turin e stadiumit dhe muzeun e Interit dhe Milanit, ose shiko një ndeshje.', 'Take the stadium and Inter/AC Milan museum tour, or see a match.']],
  ],
  LTN: [
    ['Hyde Park, London', 'natyre', ['Hyde Park', 'Hyde Park'], ['Merr me qira varkë në Serpentine ose biçikletë. Në dimër aty hapet Winter Wonderland.', 'Rent a boat on the Serpentine or a bike. In winter Winter Wonderland opens here.']],
    ['Camden Market', 'blerje', ['Tregu i Camden', 'Camden Market'], ['Tezga me rroba vintage, ushqim rruge dhe muzikë të gjallë.', 'Stalls with vintage clothes, street food and live music.']],
    ['Warner Bros. Studio Tour London – The Making of Harry Potter', 'familje', ['Studio e Harry Potter', 'Harry Potter studio tour'], ['Ec nëpër dekoret e filmave. Ndodhet jashtë Londrës, rezervo shumë më parë.', 'Walk through the film sets. It is outside London, so book well ahead.']],
  ],
  ATH: [
    ['Sounion', 'natyre', ['Kepi Sunion', 'Cape Sounion'], ['Udhëtim gjysmëditor te Tempulli i Poseidonit për perëndimin e diellit mbi det.', 'A half-day trip to the Temple of Poseidon for sunset over the sea.']],
    ['Monastiraki', 'blerje', ['Monastiraki', 'Monastiraki'], ['Tregu i pleshtave me antika dhe suvenire, me suvlaqe përreth.', 'Flea market with antiques and souvenirs, with souvlaki all around.']],
  ],
  BUD: [
    ['Margaret Island', 'natyre', ['Ishulli Margareta', 'Margaret Island'], ['Ishull-park në Danub me shatërvan muzikor, pistë vrapimi dhe pishina.', 'A park island in the Danube with a musical fountain, running track and pools.']],
    ['Szimpla Kert', 'nate', ['Szimpla Kert', 'Szimpla Kert'], ['Bari “rrënojë” më i njohur, në një ndërtesë të vjetër plot objekte të çuditshme.', 'The best-known ruin bar, in an old building full of odd objects.']],
  ],
  PRG: [
    ['Petřín', 'natyre', ['Kodra Petřín', 'Petřín Hill'], ['Ngjitu me funikular, shiko kullën vrojtuese dhe labirintin e pasqyrave.', 'Ride the funicular up to the lookout tower and the mirror maze.']],
    ['Vyšehrad', 'histori', ['Vyšehrad', 'Vyšehrad'], ['Kështjellë mbi lumë me varreza të famshme dhe pamje të qetë, pa turma.', 'A fortress above the river with a famous cemetery and calm views, without crowds.']],
  ],
  BER: [
    ['East Side Gallery', 'muze', ['East Side Gallery', 'East Side Gallery'], ['Pjesa më e gjatë e mbetur e murit, e mbuluar me murale. Falas, gjithë ditën.', 'The longest remaining stretch of the Wall, covered in murals. Free, all day.']],
    ['Großer Tiergarten', 'natyre', ['Tiergarten', 'Tiergarten'], ['Park i madh në qendër. Ngjitu në Kolonën e Fitores për pamje mbi qytet.', 'A huge central park. Climb the Victory Column for views over the city.']],
  ],
  AMS: [
    ['Vondelpark', 'natyre', ['Vondelpark', 'Vondelpark'], ['Piknik, biçikleta dhe teatër falas në ambient të hapur gjatë verës.', 'Picnics, bikes and free open-air theatre in summer.']],
    ['Zaanse Schans', 'histori', ['Zaanse Schans', 'Zaanse Schans'], ['Mullinj me erë dhe shtëpi druri, rreth 20 minuta me tren. Shiko si bëhen nallanet prej druri.', 'Windmills and wooden houses, about 20 minutes by train. Watch clogs being made.']],
  ],
  DXB: [
    ['Al Marmoom Desert Conservation Reserve', 'natyre', ['Shkretëtira Al Marmoom', 'Al Marmoom desert'], ['Liqenet Al Qudra në shkretëtirë: biçikletë, piknik dhe perëndim dielli. Safari me xhip rezervohet me agjenci.', 'The Al Qudra lakes in the desert: cycling, picnics and sunset. Jeep safaris are booked with an agency.']],
    ['Global Village (Dubai)', 'familje', ['Global Village', 'Global Village'], ['Park me pavijone nga dhjetëra vende, ushqim dhe shfaqje. Hapet zakonisht nga tetori deri në maj.', 'A park with pavilions from dozens of countries, food and shows. Usually open October to May.']],
  ],
};

// Annual events: the usual months only, exact dates change every year. [title, kind, from month, to month, sq, en]
const events = {
  FCO: [
    ['Rock in Roma', 'koncert', 6, 7, 'Koncerte verore me artistë ndërkombëtarë.', 'Summer concerts with international artists.'],
    ['Festa del Cinema di Roma', 'festival', 10, 10, 'Festivali i filmit me premiera dhe yje.', 'Film festival with premieres and stars.'],
  ],
  IST: [
    ['Istanbul Music Festival', 'koncert', 6, 6, 'Muzikë klasike në kisha, pallate dhe salla historike.', 'Classical music in churches, palaces and historic halls.'],
    ['Istanbul Jazz Festival', 'koncert', 7, 7, 'Koncerte xhaz në të gjithë qytetin.', 'Jazz concerts across the city.'],
  ],
  BCN: [
    ['Primavera Sound', 'koncert', 5, 6, 'Festival i madh muzike me shumë skena pranë detit.', 'A big music festival with many stages by the sea.'],
    ['Sónar', 'koncert', 6, 6, 'Festival i muzikës elektronike dhe artit dixhital.', 'Festival of electronic music and digital art.'],
    ['La Mercè', 'festival', 9, 9, 'Festa e qytetit me koncerte falas, kala njerëzore dhe fishekzjarre.', 'The city festival with free concerts, human towers and fireworks.'],
  ],
  CDG: [
    ['Fête de la Musique', 'koncert', 6, 6, 'Më 21 qershor ka koncerte falas në çdo rrugë.', 'On 21 June there are free concerts on every street.'],
    ['Rock en Seine', 'koncert', 8, 8, 'Festival rock dhe pop në një park pranë Parisit.', 'Rock and pop festival in a park near Paris.'],
  ],
  VIE: [
    ['Donauinselfest', 'koncert', 6, 6, 'Festival falas me koncerte në ishullin e Danubit.', 'Free open-air concerts on the Danube Island.'],
    ['Wiener Christkindlmarkt', 'panair', 11, 12, 'Tregjet e Krishtlindjeve me verë të nxehtë dhe dhurata.', 'Christmas markets with mulled wine and gifts.'],
    ['Vienna Opera Ball', 'tjeter', 2, 2, 'Balloja më e famshme e Vjenës, në Operën Shtetërore.', 'Vienna’s most famous ball, at the State Opera.'],
  ],
  BGY: [
    ['Milan Design Week', 'panair', 4, 4, 'Salone del Mobile dhe ekspozita dizajni në gjithë qytetin.', 'Salone del Mobile and design shows across the city.'],
    ['I-Days Milano', 'koncert', 6, 7, 'Koncerte të mëdha verore me yje ndërkombëtarë.', 'Big summer concerts with international stars.'],
  ],
  LTN: [
    ['BST Hyde Park', 'koncert', 6, 7, 'Koncerte verore me yje të mëdhenj në Hyde Park.', 'Summer concerts with big names in Hyde Park.'],
    ['Notting Hill Carnival', 'festival', 8, 8, 'Karnavali karaibik më i madh në Evropë, në fundjavën e fundit të gushtit.', 'Europe’s biggest Caribbean carnival, on the last weekend of August.'],
    ['Hyde Park Winter Wonderland', 'panair', 11, 1, 'Lojëra, patinazh dhe treg Krishtlindjesh.', 'Rides, ice skating and a Christmas market.'],
  ],
  ATH: [
    ['Athens Epidaurus Festival', 'teater', 6, 8, 'Teatër dhe muzikë në teatrot antike.', 'Theatre and music in ancient theatres.'],
    ['Release Athens', 'koncert', 6, 7, 'Festival koncertesh verore.', 'Summer concert festival.'],
  ],
  BUD: [
    ['Sziget Festival', 'koncert', 8, 8, 'Një nga festivalet më të mëdha të muzikës në Evropë, në një ishull të Danubit.', 'One of Europe’s biggest music festivals, on a Danube island.'],
    ['Budapest Christmas Fair', 'panair', 11, 12, 'Treg Krishtlindjesh në sheshin Vörösmarty.', 'Christmas market on Vörösmarty Square.'],
  ],
  PRG: [
    ['Prague Spring International Music Festival', 'koncert', 5, 6, 'Festival i njohur i muzikës klasike.', 'A renowned classical music festival.'],
    ['Prague Christmas Markets', 'panair', 11, 1, 'Tregje Krishtlindjesh në sheshet e Qytetit të Vjetër.', 'Christmas markets on the Old Town squares.'],
  ],
  BER: [
    ['Karneval der Kulturen', 'festival', 5, 6, 'Paradë dhe festë rruge me kultura nga gjithë bota.', 'A parade and street party with cultures from around the world.'],
    ['Festival of Lights', 'festival', 10, 10, 'Monumentet ndriçohen me projeksione drite natën.', 'Landmarks are lit with light projections at night.'],
    ['Berlin Christmas Markets', 'panair', 11, 12, 'Dhjetëra tregje Krishtlindjesh në gjithë qytetin.', 'Dozens of Christmas markets across the city.'],
  ],
  AMS: [
    ['King’s Day', 'festival', 4, 4, 'Më 27 prill qyteti vishet portokalli: festë në rrugë dhe kanale.', 'On 27 April the city turns orange: parties in the streets and canals.'],
    ['Amsterdam Dance Event', 'koncert', 10, 10, 'Festival i madh i muzikës elektronike në klube të ndryshme.', 'A big electronic music festival in clubs across the city.'],
    ['Amsterdam Light Festival', 'festival', 12, 1, 'Instalime drite përgjatë kanaleve.', 'Light art installations along the canals.'],
  ],
  DXB: [
    ['Dubai Shopping Festival', 'panair', 12, 1, 'Ulje çmimesh, koncerte dhe fishekzjarre.', 'Sales, concerts and fireworks.'],
    ['New Year’s Eve at Burj Khalifa', 'festival', 12, 12, 'Fishekzjarret e Vitit të Ri te ndërtesa më e lartë në botë.', 'New Year fireworks at the world’s tallest building.'],
  ],
};

module.exports = { categoryOf, moreAttractions, events };
