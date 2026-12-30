// What shops and restaurants sell. Generated from data/lists/shops.txt, don't edit by hand.
// Shops and brands (ah, jumbo, lidl, nl): contains information from Open Food Facts (https://openfoodfacts.org), made available under the
// Open Database License (https://opendatacommons.org/licenses/odbl/1-0/). That part is offered under the same licence.
// Restaurants: from their own nutrition tables, as ABOUT says.
// barcodes or id|kind of food or =category|unit|portions|name|brand|other words|kcal,p,c,sug,fib,f,sat,salt|more
export const ABOUT = [
  "From McDonald's Poland's own nutrition table, December 2026.",
  "From the nutrition calculator of McDonald's Netherlands, December 2026.",
  "From McDonald's Netherlands' own product page, December 2026, collected by menusprijzen.nl.",
  "From McDonald's Netherlands' own product page, December 2026, collected by menusprijzen.nl. McDonald's gives no weight for it: the grams are an estimate, the values for the whole thing are its own.",
  'From burgerking.nl, December 2026, collected by menusprijzen.nl. Burger King Netherlands gives no weights and no salt: the grams are an estimate, the values for a whole piece are its own.',
  'Values for 100 g from febo.nl, December 2026, collected by menusprijzen.nl. FEBO gives no weight: 85 g for a piece is an estimate.',
  "From KFC Poland's own nutrition table of 23 November 2026.",
  "From KFC Netherlands' own nutrition table of 24 November 2026.",
  "From KFC Netherlands' own nutrition table of 24 November 2026. KFC lists 162 kcal for a portion of about 50 g, roughly two wings.",
  "From KFC Netherlands' own nutrition table of 24 November 2026. KFC lists 96 kcal for a portion.",
  "From Burger King Poland's own nutrition table, December 2026.",
  "From Burger King Poland's own nutrition table, December 2026. The kcal here follow from the kJ in the table. The 336 kcal it prints don't fit the rest of its row.",
  "From Subway Netherlands' own nutrition table, July 2026. With the recommended bread and vegetables. The table says nothing about sauce.",
  "From Subway Netherlands' own nutrition table, July 2026. The table says nothing about sauce.",
  "From Subway Netherlands' own nutrition table, July 2026. The table says nothing about dressing.",
  "From Subway Netherlands' own nutrition table, July 2026.",
  "From Subway Netherlands' own nutrition table, July 2026. The table counts the fibre among the carbs; taken out here.",
];
export const SHOP_DATA = {
  'ah': `
8718907874465|c32145||portion:40,pack:400|Krokante muesli chocolade 0% suiker|||400.8,10,64,0.6,7.8,14,2.9,0.45
8718907432320,8718907887120|c32140||portion:50,pack:500,big pack:1000|Volkoren havermout|||375,14,59,0.7,10,7,1.3,0.03
8719587206027|c7180||piece:80,pack:320|Eiwitrijk flatbread|||302,19,45,4.6,2.3,4.6,1.1,0.95
8718907887137|c32140||portion:40,pack:1000|Volkoren havermout fijne vlokken|||375,14,59,0.7,10,7,1.5,0.03
8718906908185,8719587104637|c7110||piece:50|Volkoren bollen|||232,12,38,3.2,6.6,2,0.6,0.73
8719587044056,8710400044000|c7111||slice:35|Zaans volkorenbrood|||231,12,38,0.8,6.9,1.9,0.6,0.9
8719587172056|c7815||piece:62,pack:370|Tortilla's naturel (6 stuks)|||308.1,9.8,51.6,1.9,2.3,6.5,1.3,0.94
8718907873017,8718906821958|c32145||portion:40,pack:900|Krokante muesli chocolade|||457.5,10,57,14,13,18,4.4,0.15
8718907883771|c32145||portion:40,pack:500|Vegan granola chocolade amandel|||420,12,54,1.8,16,13,2.5,0.03
8718906733633,8718906733626|c7116||slice:40,pack:480|Glutenvrij meerzadenbrood|||227.5,5.4,32,1.3,9.5,6.2,1.5,0.86
2244863003190,8719587019863|c7255||slice:35,pack:570|Liefde & Passie spelt boekweit|||254,10,45,0.9,5.5,2.6,0.4,1.06
8710400130123,2287570001356|c7111||slice:35,pack:770|Tijgerbrood bruin|||239,9.3,45,2.7,4.4,1.3,0.3,0.88
8718265821675|c7351||piece:25,pack:250|Basic crackers|||432,9.8,72,2.3,2.8,11,1.1,1.18
8718907883795|c32145||portion:40,pack:400|Granola proteïne|||475,24,32,3.8,16,24,2.6,0
8718907166966|c32014||portion:25,pack:500|Bran flakes naturel|||359,12,65,9.8,17,2.3,0.7,0.45
8719587016183|c7815||piece:40,pack:320|Volkoren tortilla's|||276.1,9.5,46,0.5,3.3,4.8,0.5,
2273525002295,2274245001193|c7255||slice:35|Liefde & Passie pain boulogne|||254,13,36,4.3,7.6,4.8,0.8,0.9
2289532002197|c7255||slice:40|Bakkersbrood|||252,14,33,3,7.2,5.5,0.7,0.65
8719587229033|c32014||bowl:30|Chocosmaak ringen|||367,11,62,2.7,18,4.3,1.3,0.2
2298733001892|c7255||slice:40|Liefde & Passie petit (255 kcal)|||255,11,42,1.1,6.1,3.4,0.5,0.98
8710400433378|c7410||piece:7.5,pack:250|Luchtige crackers (250 g)|||380,13,72,5,,3.5,0.7,1.2
8718907644303|c7351||piece:31,pack:250|Mini crackers|||439,11,68,1.6,3.1,13,8.7,0.98
8718906865150|c32138||portion:40|Muesli naturel|||345,11,61,7.5,9.5,4,,0
2266553003198|c7255||slice:40|Oerdesembrood zonnepit rogge|||278,9.8,42,1.8,6.1,6.5,0.7,0.93
8718907097703|c7180||piece:80|Pitabroodjes volkoren|||225,9.1,40,2,8.7,1.2,0.2,1
8718907458658|c32140||portion:40,pack:500|Volkoren havervlokken|||375,14,59,0.7,10,7,1.3,0.03
2287584001090|c7111||slice:35,pack:400|Volkorenbrood, half|||230,9.2,42,0.9,6.7,1.3,0.2,0
8718907589888|c7410||piece:15,pack:225|Volkoren knäckebröd met tarwebloem|||369,14,64,2.7,12,3.7,0.5,1.15
8710400313991|s18353||piece:50|Witte bolletjes|||253,9.9,48,3.7,,2,0.8,0.88
8718907261043|c7259||piece:81,pack:324|Luxe hamburgerbroodjes|||277,8.8,51,14,4.5,3.2,0.3,1.11
8718907601894|c7730||piece:80,pack:360|Chocoladebroodjes|||417.8,7.4,47,12,2.4,21,11,0.83
8718907126052|c7351||piece:23,pack:180|Crackers|||439.1,13.9,52.2,1.7,,17.8,3.5,1.41
8718907166843|c32138||portion:55,pack:1000|Fruitmuesli|||353,10,61,19,9.5,5.4,2,0.08
8718906822276|c32145||bowl:50,tbsp:12,pack:300|Geroosterde muesli zaden|||415,13,53,5,,13,1.5,0.4
8718907561532|c32145||bowl:50,tbsp:12|Krokante muesli speculaassmaak|||454,9.2,63,18,6.3,17,1.8,0.21
8719587050484|c7710||piece:65|Rozijnen-krentenbollen|||273,8,53,24,3.3,2.5,1,0.59
8718907765473|s18293||piece:40,pack:160|Proteïne pancakes (239 kcal)|||239,13,28,7.6,1.5,7.6,1.2,0.88
8718907086912|c7410||piece:15,pack:375|Volkoren knäckebröd|||386.7,13.3,64,3.3,12,6,0.7,
8718907922296|=grain||portion:40,pack:150|Gepofte volkoren spelt|||360,16,66,0.7,9,2,0.5,0.25
8718907940993|c7255||slice:40|Zaans bruin meergranen bio|||269,11,42,0.7,5.4,5.1,0.6,
8718907299404|c32138||portion:20,pack:450|Biologische volkoren muesli fruit & noten|||354,11,58,13,10,6.4,1,0.03
8719587238295|c32145||bowl:50,tbsp:12,pack:350|Krokante muesli proteïne|||407,21,36,2.7,22,15,3.3,0.05
2286510002897|c7255||slice:40|Liefde & Passie meergranen|||270,13,41,2.1,5.7,4.7,0.7,1.05
2221428002799|c7255||slice:40|Oerdesembrood meerzaden|||274,9.8,44,1,4.5,5.5,0.7,0.87
8718906822696|c32014||portion:40,pack:300|Biologische cornflakes naturel|||370,8,80,0.3,5,1,0.2,0.1
8719587106167|c7111||slice:35,pack:770|Volkorenbrood extra lang lekker|||270,14,40,3,6,4.7,0.6,1.03
8718907994224|c7180||piece:60,pack:200|Flatbread (200 g)|||281,10,42,5.8,6.4,6.7,1.3,0.77
8719587056530|c32140||portion:40,pack:450|Glutenvrije volkoren havermout|||365,17,56,1.5,11,7,1,0
8719587057056|c7351||piece:33,pack:200|Glutenvrije gezouten crackers|||431,2,80,,,11,,
8718907883757|c32145||portion:40,pack:500|Granola fruit|||425,12,63,13,8.5,12,1.6,0
8719587044032|c7111||slice:35|Bruin brood, half|||237.1,9.7,42.9,1.1,6.3,1.4,0.6,0.95
8718265746060|c32140||portion:40,pack:500|Havermout|||375,14,59,0.7,10,7,1.5,0
8718907441278|lproteinbread||slice:35,pack:350|Koolhydraatverlaagd volkorenbrood (350 g)|||234.3,18,16,0.8,18,8.5,0.9,0.9
8718907455893|c32145||bowl:50,tbsp:12,pack:350|Krokante muesli chocolade & hazelnoot bio|||445,9.1,63,11,6.3,17,3,0.01
2289534002393|c7255||slice:34,pack:770|Liefde & Passie pain bastille, heel|||252,14,33,3,7.2,5.5,0.7,0.65
8718907427241|c7710||piece:40,pack:360|Mini rozijnen-krentenbollen|||282.5,8.1,55,25,3,2.7,1.5,0.92
2221061002996|c7255||slice:40,pack:900|Oerdesembrood meergranen bio|||241,9.4,45,2.3,5.6,1.3,0.2,0.85
2221438002796|c7255||slice:44|Oerdesembrood donker meergranen|||260,12,36,1.1,6.6,6.1,0.7,0.85
8719587020548|c7815||piece:29,pack:232|Mini tortilla's naturel|||301,9.1,53,1.5,4.4,4.9,1,0.79
8718796047582|c7180||piece:80,pack:400|Pitabroodjes|||245,8.4,49,1.9,2.9,1,0.2,1
8719587065396|s18293||piece:40,pack:160|Proteïne pancakes (215 kcal)|||215,13,24,11,1.2,7.2,1.1,0.87
8719587238226|c7351||piece:9.1,pack:100|Snack crackers volkoren|||461.5,13.2,58.2,2.2,11,16.5,2.2,
8718907126069|c7351||piece:25|Stevige crackers volkoren|||429,14,44,1.6,13,19,3.5,0.65
8719587172049|c7815||piece:40,pack:320|Tarwetortilla's|||312.5,10,52.5,2,2.3,6.5,1.3,0.93
2286424001092|c7200||slice:30|Tijgerbrood tarwe mais|||251,9.7,47,1.1,3.2,2,0.2,0.9
8718907521178|c7200||piece:70|Tostibrood wit|||248.6,8.9,50,4.1,3.1,1.1,0.2,
2289538002795|c7255||slice:40|Volkoren bakkersbrood|||253,15,34,1.3,6.9,4.8,0.6,0.9
8718907257619|c7110||roll:65,pack:200|Volkoren bollen (200 g)|||267,16,35,2,7.2,5.4,0.7,0.96
8718907521123|c7255||slice:40|Waldkorn meergranen|||268,13,40,2.1,6,4.9,1,1.05
8718265761773|s18353||piece:50,pack:500|Witte bollen|||250,9.5,45,3.5,1.5,2,0.5,0.9
8718907441285|c7110||piece:70,pack:700|Afbakbroodjes|||227,11,39,0.9,7.4,1.4,0.3,1.05
8719587056424|c7116||piece:85|Glutenvrije Italiaanse bol|||253,1.1,53,2.7,3.4,3.3,0.5,0.98
8710400394013|c23799||piece:68|Pannenkoeken naturel|||237,5.8,26,3.7,1,12,1.5,0.75
8718907382731|c7111||slice:35|Volkorenbrood rond, heel|||221,9.7,38,1.1,6.7,1.9,0.4,0.9
2242459002695|c7255||slice:35,pack:600|Biologisch batard volkoren zonnepit|||280,15,34,1.6,8.6,7.4,0.9,0.86
8710400197430|c7300||piece:9|Biologische melba toast|||413,14,73,1.2,5,6.1,1.6,1.18
8710400406457|c7742||piece:50,pack:400|Brioche|||366,7.1,52,13,2,14,5.1,0.96
8718907126106|c7351||piece:18,pack:175|Dunne crackers volkoren|||470,18,36,1.5,12.8,25,4,0.7
8718907405607|c7180||piece:35,pack:210|Flatbread (210 g)|||311,10,50,2.5,2.8,7.3,1.1,0.78
8719587057018|c7815||piece:60,pack:180|Glutenvrije wraps|||294,4.6,49,2.9,4.8,7.8,1,0.88
2289544001096|c7255||slice:40|Halfvolkoren meerzadenbrood|||252,14,33,3,7.2,5.5,0.7,0.65
8718907227438|c32014||bowl:30,pack:375|Honingringen|||385,9,77,19,,3,2.5,0.63
8718906929845|c7710||piece:65|Kaas-uienbollen|||250,13,36,3.4,2,5.5,1.6,1.08
8718265625709|lproteinbread||slice:35|Koolhydraatverlaagd volkorenbrood|||230,16,14,1.5,13,8.5,0.7,0.9
8718907872997|c32145||portion:40,pack:900|Krokante muesli noten|||417.5,11,54,11,13,18,2,
2289886001297|c7255||slice:35,pack:250|Les Pains triomphe, half|||283,12,44,1.2,4.2,5.6,0.7,0.64
2221623003195|c7255||slice:40|Liefde & Passie emmerbrood|||274,12,46,,,3.7,,
2286655002295|c7255||piece:27,pack:500|Liefde & Passie petit volkoren|||237,12,37,1.2,6.9,3,0.4,1.05
2298723001895|c7255||slice:40|Liefde & Passie petit (253 kcal)|||253,8.9,49,1.8,2.7,1.3,0.7,0.9
8719587056660|c7410||piece:6.5,pack:130|Luchtige crackers (130 g)|||350,7,76,0.6,2.3,1.5,0.5,0.9
8718907614924|c7001||piece:60,pack:250|Meergranenstokbrood|||269,11,46,3,5,3.4,0.5,0.88
8718907297547|c7300||piece:9|Melbatoast|||385,12,77,3.2,3.9,2.4,1.3,1.9
8718907472678|c7351||piece:25,pack:250|Mini crackers met zout|||432,9.8,72,2.3,2.8,11,1.1,2.2
8718907681285|c7710||piece:42,pack:382|Mini mueslibollen|||314,12,36,11,6.9,12,1.9,0.74
8718907437448|c7710||piece:100|Super rozijnenbol|||272,7.9,54,24,2.7,2.1,0.9,0.9
8719587020517|c7815||piece:62|Tortillawraps naturel|||301,9.1,53,1.5,4.4,4.9,1,0.79
2244899002693|c7255||slice:30,pack:600|Vloerbrood meergranen, heel|||262,11,47,0.9,5.2,2.2,0.3,0.64
8718906169890|c7180||piece:80|Zachte speltpitabroodjes|||246,9.6,48,1.6,2.7,1.1,0.2,0.9
8718907614948|c7110||piece:80,pack:320|Pompoenbroodjes|||263,10,44,3.1,4.3,4.3,0.7,1.43
8719587266052|c7351||piece:30|Scrocchi grande|||420,10,66.7,2.3,3,12,,1.97
8719587238240|c7351||piece:7,pack:100|Snack crackers appel & kaneel|||436.4,12,66,11,9.1,12,1.3,0.2
8718907126090|c7351||pack:175|Speltcrackers|||480,18,44,0.8,12,23,18,0.6
2276763003192|c7255||slice:35,pack:528|Speltbrood volkoren|||283,11,37,0.6,7.2,8.8,1,0
8719587018668|c7351||piece:25,pack:200|Stevige crackers kaas|||468,15.2,52,0.8,3.6,21.2,9.6,0
8719587016176|c7815||piece:40,pack:320|Volkoren wraps 35% wortel|||281,11,44,4,6.5,5.3,1.4,0.74
8719587118191|c7815||piece:40,pack:320|Proteïne tortilla's|||302.5,18,38,2.4,4.7,7.8,1.4,0.77
8710400130147|c7111||slice:35,pack:400|Tijgerbrood bruin (400 g)|||244,7.8,48,0.9,5.2,1.2,0.1,0.88
2287484001947|c7200||slice:25|Tijgerbrood|||225,9.5,43,1.5,4,1,0.1,0.92
2287580001353|c7111||slice:45|Tijgerbrood volkoren|||221,12,36,1.4,6.3,1.8,0.2,0.9
8718907887144|c32140||portion:40|Volkoren havermout appel kaneel|||373,12,58,12,11,7.9,1.6,
8710400314004|s18353||piece:46,pack:460|Voordeelbollen|||239,11,41,3.3,6.2,2.2,0.4,0.7
8719587104644|c7200||slice:35|Witbrood extra lang lekker|||253,8.7,51,1,2.4,1,0.3,0.88
8718907855884,8718907855891,8718907855853|c15202||tbsp:15,pack:350,big pack:600,biggest pack:1000|100% pindakaas|||597,27,12,5.9,9.2,47,6.2,0
8718907855877,8718907855907,8718906424944|c15202||tbsp:15,pack:350,big pack:600|100% pindakaas met stukjes|||597,27,12,5.9,9.2,47,6.4,0
8718907826198,8718907112918|s12195||tbsp:15,pack:340|100% amandelpasta|||636,27,6.2,4,8.6,54,4.4,0
8718907855921|c15202||tbsp:15,pack:350|Pindakaas 100% met stukjes|||606,24,11,5.5,8.1,50,9.5,0
8719587238349,8710400405481|c31024||tbsp:10,pack:450|Extra jam aardbei|||245,0.4,60,55,1,0.2,0,0.03
8718906652750|c15202||tbsp:15,pack:350|Biologische 100% pindakaas met stukjes|||662,31,8.7,4,8.8,54,11,0.1
8719587164600|c20904||portion:100,pack:500|Biologische tofu grootverpakking|AH Terra||93,10,0.9,0.4,1.5,5.2,0.8,0
8718907870597,8719587284810,8719587284773|c31008||tbsp:15,pack:500|Bloemenhoning|||326,0.4,81,81,0,0,0,0.01
8718907855860|c15202||tbsp:15,pack:1000|Pindakaas 100% naturel|||630,27,13,5.5,9.8,50,6.5,0
8718907260954,8719587284797|c31008||tbsp:15,pack:350|Honing|||326,0.4,81,81,0,0,0,0
8718907824330|c25621||tbsp:10,pack:200|Plantaardige hummus pikant|AH Terra||291,5.5,11,2.5,4.3,24,3.2,0.9
8718907855273|c25621||tbsp:25,pack:175|Hummus zongedroogde tomaat|||306,6.7,6.7,2,9.3,26,2.5,1.05
8718906652743|c15202||tbsp:15,pack:350|Biologische 100% pindakaas naturel|||662,31,8.7,4,8.8,54,11,0.1
8718265538269,8719587254462|c31032||tbsp:20,tsp:8,pack:400|Biologische hazelnootpasta|||573,5.6,52,50,4.7,37,6.3,0.4
8718907715799,8718907852555|c28963||slice:9.6,pack:70,big pack:125|Kipfilet minder vet (vleeswaren)|||109,20,1.8,0.8,0.3,2.4,0.7,1.48
8719587254431|c31032||tbsp:15,pack:400|Hazelnootpasta|AH Terra||555,3.6,55,48,3,35,5,0
8718907824347|c25621||tbsp:10,pack:200|Plantaardige hummus zongedroogde tomaat|AH Terra||257,5.5,9,1.7,4.8,21,2.8,1.1
8718907824392,8718907599627|=sauce||tbsp:15,pack:150|Groentespread komkommer tomaat|||116,2.4,8.6,3.1,3.1,7.3,0.8,0.59
8718907161121,8718906563865|c15202||tbsp:15,pack:500|Pindakaas|||640,23,10,5,7.5,55,10,0.45
8710400130444,8719587253526|c31032||tbsp:15,pack:400|Chocoladepasta melk|||580,3,55,55,1.5,38,8.5,0.1
8719587216804,8718907979009|=cold||pack:300|Tonijnsalade|||264,11,7.2,4.9,1.2,21,1.9,0
8719587264034|c25621||tbsp:10|Hummus|||214,6.5,11,0.3,4.7,15,,0.88
8718907455985|c15202||tbsp:15,pack:1000|100% pindakaas (1 kg)|||615,28,14,6.5,7.5,48,6.5,0.03
8718907871990|c31089||tbsp:10,pack:350|Agavesiroop|||301,0,75,75,0.3,0,0,0
8718906915046,8719587223789|c31032||tbsp:15,pack:400|Speculoospasta|||596,3.3,55,31,1.2,40,7.2,0.41
8719587244357|c25571||piece:25,pack:200|Falafel|||187.3,8.7,17,,,8.7,,
8718907604413|c26046||portion:15,pack:250|Surimisticks|||122,6.7,13,2.9,,4.9,0.4,2.16
8718907832366|s12195||tbsp:15,pack:340|100% amandelpasta met stukjes|||636,27,6.2,4.5,8.6,54,4.4,0
8718907826174|c15202||tbsp:15,pack:340|Pinda-amandel-cashewpasta|||605,25,14,5.4,8.6,48,5.7,0
8719587238325,8718906714700|c31024||portion:30,pack:250|Biologische fruitspread aardbei|||152,0.5,36,36,0,0.3,0,0.03
8718907716802|c28963||slice:12.5,pack:150|Scharrelkipfilet (vleeswaren)|||128,19,2.7,1.2,0.3,4.5,1.4,1.8
8718907832205|c25621||tbsp:10,pack:350|Plantaardige hummus naturel|AH Terra||307,6,9.9,0.6,4.6,26,3.3,1.2
8718907636148|c25621||tbsp:15,pack:200|Hummus naturel (200 g)|||302,6,8.8,0.1,4.6,26,3.4,1.2
8718907888363|=sauce||tbsp:10,pack:193|Party dip|||430,0.5,10,7.6,1.5,43,3.4,0.88
8718907825412|c20591||portion:100|Plantaardig rulgehakt|||104,20,2.6,0.9,5.9,0.6,0.1,1.18
8718907832892|c20914||piece:90,pack:200|Plantaardige burger|||110,11,5.4,1.9,6.4,3.5,0.5,1.1
8718907582254,8718907825771|c20904||portion:100,pack:550|Tofu naturel|||113,13,0.8,0.5,2.1,5.9,1,0.01
8719587196960|c15202||tbsp:18,tsp:7,pack:600|Pindakaas met stukjes 87% pinda's|||659,23,12,4,7.5,56,8.2,0.5
8719587250433,8718907210416|c31032||tbsp:15,pack:750|Choco spread|||574,1.4,58,57,1.7,37,8.7,0.03
8718907984829|c31032||tbsp:15,pack:750|Hazelnootpasta (750 g)|||577.3,5.3,52,49,3.1,38,5.6,0.42
8710400412830|c31008||tbsp:15,pack:450|Biologische bloemenhoning crème|||326,0.4,81,,,0,,
8718906611030|=sweet||portion:30,pack:330|Fruitstroop 100% appel|||265,0.8,63,50,5.5,0.1,0,0
8718907267410|=sweet||tbsp:20,pack:600|Hagelslag|||450,3.2,76,69,3.4,14,5.5,0
8718906998155|c26230||pack:100|Flame roasted zalm|||168,21,0.4,0.1,0.1,9.2,1.4,3.03
8718907855242|c25621||tbsp:25,pack:175|Hummus naturel (175 g, 240 kcal)|||240,7.8,5.7,0.5,12,18,1.9,1.08
8718907622905|c25621||tbsp:25,pack:175|Hummus pesto|||280,7.8,5.5,0.7,,23,3.3,1
8718265062658|c28963||slice:15|Kipfilet (vleeswaren)|||110,18,2.5,1,,3,1,2.5
8718907336888|c20914||portion:100,pack:300|Vegetarische kipstukjes|||168,21,2.8,0.6,1.2,7.8,0.9,1.45
8718907874960|=sauce||portion:80|Zoete-aardappelspread chili madras (220 kcal)|||220,2.6,14,7.8,,16,2,1.13
8719587081808|=nut||tbsp:15,pack:150|Pistachepasta|||608,21,20,18,6,48,6.8,0
8719587253519|c31032||tbsp:15,pack:400|Chocoladepasta puur|||576,2.5,52,51,3.7,39,8.4,0.03
8719587250426|c31032||tbsp:15,pack:750|Choco duo spread|||573,0.7,61,61,0.9,36,9.6,0.05
8718907987479|c20914||piece:90,pack:200|Spinazieschnitzel|AH Terra||249,5.4,31,1.1,,11,3,1.18
8718907825719|c20917||portion:100,pack:250|Tempeh|AH Terra||208,19,2.7,0.5,6.8,12,2.4,0
8718907618892|c10007||portion:100,piece:10,pack:200|Gekookte en gepelde garnalen|||71,16,0,0,0,0.8,0.3,1.77
8718907328500|c25620||tbsp:20,pack:175|Guacamole (175 g)|||198,2,4,1.5,2.5,19,2.5,0.9
8718907804288|c25621||tbsp:10,pack:175|Hummus harissa|||216,6.7,6.3,1.4,10,16,2.2,1.15
8719587264119|c25621||tbsp:15,pack:175|Pikante hummus|||209,7.2,8.1,3,11,14,1.5,1.18
8718907715812|c28964||slice:10,pack:125|Kalkoenfilet (vleeswaren)|||104,22,2,1.1,0.1,0.9,0.3,1.5
8710400379539|=cold||pack:100|Knabbelspek|||571,55,0.1,0.1,,39,14,2.8
8719587333808|c20914||portion:100|Plantaardige smokey worstjes tomaat|||152.1,11,7.1,2.1,6.5,7.5,1.5,0.94
8718907336871|c20914||portion:80|Stukjes als van kip|||165,14,3.8,3,0,9.5,2.6,2.04
8718907421225|=cold||portion:30,pack:150|Vegan farmersalade|||291,0.6,9.7,6.3,2.4,28,2.1,0.63
8719587186350|c20914||portion:48,pack:225|Veganistische worstjes|||187,11,7.4,2.5,7.1,11,9.1,1
8710400003076|c15202||tbsp:18,tsp:7|Pindakaas (647 kcal)|||646.7,20,14,9,,55,9.5,0.7
8719587223796|c31032||tbsp:20,tsp:8,pack:400|Speculoospasta crunchy|||577,3.7,55,29,1.3,38,,0.47
8718906618633|c31008||tbsp:15,pack:350|Biologische bloemenhoning|||320,0.4,81,81,0,0,0,0
8719587238172|c31024||tbsp:20,tsp:8,pack:335|Fruitspread bosvruchten|||120,0.6,28,27,2.3,0.1,0.1,0.13
8718907716758|c28902||slice:25,pack:150|Achterham|||102,16,4.8,0.6,0.1,2.1,0.8,2.25
8710400403616|c28902||pack:100|Flinterdunne achterham|||102,16,4.8,0.6,0.1,2.1,0.8,2.21
8719587252116|c26037||portion:25,pack:100|Gravad lachs|||210,23,0.2,0.2,0.2,13,2,2.46
8710400109662|c26011||pack:75|Haring met uitjes|||151.9,15,0.6,0.6,0.2,9.9,2.2,1.8
8710400313809|c26030||piece:100|Kabeljauwburger gepaneerd|||232.6,14,19,0.9,0.8,11,0.8,1.1
8718907824651|c20914||slice:6.5,pack:80|Plantaardige pepersalami|AH Terra||148,7.4,5.1,2,5.1,9.7,1.3,1.55
8719587284735|=sauce||tbsp:20,pack:190|Pompoen-mangospread|AH Terra||95,3,13,7.5,2.2,3,1.5,0.59
8718906321441|=cold||tbsp:20,pack:300|Eiersalade basic|||235,8.3,5.5,3.3,0,20,2.9,1.13
8718906864474|c20914||portion:100,pack:200|Vegetarische rulstukjes basis|||135,21,8,0.9,,0.7,0.1,0.9
8719587244364|c25571||piece:25,pack:320|Biologische falafel|||189,8.7,17,2,0.1,8.7,1.9,1.33
8718265814233|=cold||portion:30,pack:150|Eiersalade bieslook|||253.3,8.3,3.3,2,0.2,23,3.3,0.62
8718907825375|c25571||piece:25,pack:200|Falafel (169 kcal)|||169,6.8,17,1.4,6.3,6.8,0.8,1.15
8718907788342|c30176||slice:8,pack:130|Gelderse gekookte worst|||263,13,3,0.1,0.3,22,,2.16
8718907312196|c26037||pack:50|Gerookte zalmfilet|||206,20,0,0,0,14,2,2.46
8718907651103|c30350||slice:13,pack:150|Goudsalami|||388,20,0.5,0.5,,34,13,2.85
8718907824385|=sauce||tbsp:5,pack:150|Groentespread gegrilde paprika bruine boon|||166,3.5,14,3.6,3.1,10,0.8,0.79
8719587262191|c25620||tbsp:10,pack:150|Guacamole (150 g)|||198,2,2.4,1.7,4.1,19,2.4,0.8
8718907855198|c25621||tbsp:15,pack:175|Hummus naturel (175 g, 221 kcal)|||221,6.8,10,0.1,5.1,18,2.1,1.1
8718907636162|c25621||tbsp:10|Hummus pikant (294 kcal)|||294,6.1,11,2.5,,24,3.1,
8718907855259|c25621||tbsp:10,pack:175|Hummus pikant (219 kcal)|||219,7,8.6,2.6,,15,2.1,1.23
8718907013703|c25621||tbsp:25,pack:175|Hummus zongedroogde tomaten (334 kcal)|||334,8.2,7.9,3.7,,29,3.3,1.2
8710400037316|c25606||portion:150,pack:600|Huzarensalade|||145,2.5,15,4.5,,7.5,0.8,1.2
8718907825153|=sauce||portion:30,pack:150|Indische pindaspread|||251,9.4,13,6.4,4.3,17,2.4,1.35
8718907651271|c28902||slice:25,pack:150|Jambonneau|||132,19,0.6,0.6,,6,2.1,
8718906838833|c26036||portion:125,pack:250|Malse zalmfilet (diepvries)|||179,20,0,0,0,11,2,0.1
8718907825597|c20914||portion:90,pack:180|Mini frikandel plantaardig|||139,11,11,2.4,4.8,4.6,0.5,1.03
8718907874915|=sauce||tbsp:10|Muhammara|||228,3.5,23,13,2.5,13,1.5,0.4
8718907832137|c25571||piece:25|Pittige falafel|||189,7,28,1.5,5.8,4.2,0.3,
8718907987585|c20914||portion:100,pack:200|Plantaardige balletjes|||202,18,12,2,5.4,7.9,0.9,
8718907824316|=cold||tbsp:15,pack:150|Plantaardige salade kipsaté|||278,10,16,13,1.4,19,1.9,0.8
8718907833028|c20914||portion:60,pack:160|Plantaardige soepballetjes|||160,12,7.7,1.7,,7.5,0.8,1.12
8719587284728|=sauce||tbsp:15,pack:200|Rode-bietspread aardbei|||63,3,9.5,2.8,2.8,0.8,0.1,0.69
8718907984614|c26037||slice:25,pack:100|Gerookte zalm hosonaki|||207,20,0.3,0,0.1,14,2.4,2.7
8718907651158|c28963||slice:13|Gerookte scharrelkipfilet (vleeswaren)|||129,17,3.2,1.4,0,5.3,1.6,1.99
8710506091458|=sauce||tbsp:15|Groentespread pompoen, Oet Twente|Johma||160,4,22,12.7,3.3,5.3,0.7,1.32
8718907752893|c26037||portion:25,pack:100|Sockeye zalmfilet|||112,23,0,0,0,2.2,0.7,2.5
8718906716995|=sauce||tbsp:10,pack:145|Tapenade paddenstoelen met truffel|||306,3.6,3.9,1.2,7.7,29,2.2,1.55
8718907825207|c25621||tbsp:25,pack:175|Hummus tomaat olijf|AH Terra||302,4.8,7.4,2.2,,27,2.7,1.15
8718907363631|c19863||tbsp:15,pack:150|Tzatziki|||203,4.4,5.7,3.9,0.4,18,1.5,
8718907294454|=cold||pack:150|Vegetarische kerriesalade|||352,7.3,8.3,4.7,,32,2.5,1.35
8718907461122|c20914||portion:100|Vegan grillworst|||156,8.5,5.3,2.7,7.3,9.6,1.3,1.58
8718907336895|c20914||portion:100|Vegetarische balletjes|||158,17,11,,,4.3,0.5,
8718906725270|=sauce||tbsp:15|Zoete-aardappelspread chili madras (190 kcal)|||190,2.5,17,9,,12,2,0.9
8718907538350|c15202||tbsp:15,pack:350|Pindakaas grove stukjes|||615,28,14,7.3,7,48,6.7,0
8710400003083|c15202||tbsp:18,tsp:7,pack:350|Pindakaas met stukjes pinda|||635,21,13,8.5,6,54,9.5,0.6
8719587194973|c15202||tbsp:18,tsp:7,pack:350|Smeuïge pindakaas met stukjes pinda|||640,21,14,8.6,7.1,54,8.5,0.65
8718907856140|c15202||tbsp:15|Crunchy pindakaas American style|||600,25,15,9.5,8.4,47,8.5,0.72
8719587238189|c31024||tbsp:20,tsp:8,pack:335|Fruitspread bosbes|||120,0.4,28,28,2.2,0.2,0.1,0.03
8719587081754|s12195||tbsp:18,tsp:7|Amandelcrème|||545,11,50,48,2,33,7,0.22
8718906716179|c31024||tbsp:20,tsp:8|Biologische fruitspread abrikoos|||155,0.9,37,37,,0.1,0,0
8719587081761|c31032||tbsp:20,tsp:8|Cacao-hazelnootcrème|||569,4,57,57,,35,7,
8718907252409|=sweet||tbsp:15,pack:220|Chocomix|||491,5.8,64,46,2.5,23,14,0.43
8718906354777|c31008||tbsp:15,pack:450|Crème honing|||326,0.4,81,81,0,0,0,0
8718907872003|=sweet||tbsp:15,pack:350|Dadelstroop|||300,0,73.3,,,0,,
8710400405580|c31024||tbsp:20,tsp:8,pack:450|Extra jam bosvruchten|||251.8,0.4,60,54,2,0.2,,
8710400409229|c31024||tbsp:15,pack:450|Extra jam gember|||260,0,65,65,1,0,0,0
8718907539562|c31024||tbsp:15|Fruitspread rood fruit|||118,0.6,28,27,,0,0,
8718907565349|=sweet||tbsp:15,pack:340|Kokospasta|||549,3.7,61,61,,32,14,0.23
8710400307822,8710400197652,8719587387146|c19644||portion:150,pack:500|Magere kwark|||52,9,4,4,0,0,0,0.1
8718907824811,8718906843608,8718907824880|lalm|m|glass:200,pack:1000|Amandeldrink ongezoet|AH Terra||15,0.5,0.8,0,0,1.1,0.1,0.13
8718906515772,8719587094969,4718900515772|s01012||tbsp:15,pack:200,big pack:400|Cottage cheese|||91,12,2.8,2.8,0,3.5,2.2,0.59
8718907893190,8718906981126|c19860||portion:150,pack:1000|Griekse stijl yoghurt 10% vet|||128,4.5,5,5,0,10,6.5,0.1
8718906666276,8719587326060,8719587326008|lsky||portion:150,pack:500,big pack:1000|Skyr IJslandse stijl|||62,11,4,4,0,0.2,0.1,0.08
8718907824798|c18901|m|glass:200,pack:1000|Sojadrink ongezoet|AH Terra||33,3,1.4,0.4,0.2,1.7,0.2,0.08
8719587266397|s01012||tbsp:15,pack:200|Cottage cheese naturel|||94,12,2.5,2.5,0.2,4,2.7,0.69
8718906254954,8718907824927,8718907506311|c19694||portion:250,pack:500,big pack:1000|Sojagurt naturel|||43,4.5,0.4,0.4,0.3,2.5,0.4,0.08
8718907824439|=dairy||slice:25,pack:200|Plantaardige plakken mild|||276,0.3,19,0.2,0.2,22,19,
8710400497271,8718265515970|c16400||tsp:5,pack:250|Roomboter|||743,0.6,0.6,0.6,0,82,49,0
8718906696853|lkef|m|glass:200,pack:1000|Kefir naturel|||42,3.4,3.8,3.8,0,1.5,1,0.1
8718907824736|c18899|m|glass:200,pack:1000|Haverdrink|||50,0.6,8.1,1.4,1.1,1.4,0.2,0.24
8718906993396|c18899|m|glass:250,splash:30,pack:1000|Haverdrink ongezoet|||50,0.6,8,1.5,1,1.5,0.2,0.1
8719587289273|=dairy||portion:150,pack:500|Kokosgurt ongezoet|||167,1.6,1.4,1.4,,17,16,0
8710400014546,8710400003601|c19041|m|glass:200,pack:500,big pack:1000|Halfvolle melk|||48,3.6,4.7,4.7,0,1.6,1.1,0.13
8710400169482|c19023|m|glass:250,splash:30,pack:1000|Biologische volle melk (Puur & Eerlijk)|||65,3.5,4.5,4.5,0,3.5,2.5,
8710400666295|c22000||medium:50,large:60|Biologische eieren (Puur & Eerlijk)|||131,12,0.2,0.2,0,9.1,3,0.37
8718907826051|c16591||tsp:5|Halvarine lekker op brood|||353,0,0.6,0,0,39,11,0.3
8710400538080|c18901|m|glass:250,splash:30,pack:1000|Sojadrink zacht naturel|||37,3,2.5,2.5,0.7,1.5,0.3,0.2
8719587109724|c19694|m|portion:150,pack:1000|Sojagurt (1 liter)|||46,4.4,1.8,0,0.7,2.2,0.3,0.15
8718796113935|c19644||portion:150,pack:1000|Magere Franse kwark|||52,9,4,4,0,0,0,0.1
8718907824804|lalm|m|glass:200,pack:1000|Amandeldrink|||24,0.3,3,3,0.4,1.1,0.1,0.13
8710400376590,8718796106081|c22000||medium:50,large:60|Vrije uitloopeieren M|||131,12,0.2,0.2,0,9.1,3,0.38
8718907832199|c18899|m|glass:250,splash:30,pack:1000|Barista haverdrink|||56,1,6.1,2.7,0.5,3,0.2,0.1
8710400169468,8710400280507|c19041|m|glass:200,pack:1000|Biologische halfvolle melk|||48,3.6,4.7,4.7,0,1.6,1.1,0.13
8718907411158|c12120||portion:15,pack:150|Geraspte Grana Padano|||398,33,0,0,0,29,18,1.5
8718907778381|c16400||tsp:5,tbsp:12,pack:250|Grasboter|||744,0.7,0.8,0.8,0,82,55,0
8718907824835|c18907|m|glass:200,pack:1000|Kokosdrink|||27,0.2,2.8,1.9,0.7,1.5,1.4,0.13
8718907490207|lcr18|m|splash:10,pack:250|Kookroom|||212,3,5.1,4.2,0,20,12,0.1
8718907538176,8718265516007|c16400||tsp:5,tbsp:12,pack:250|Roomboter gezouten|||725,0.7,0.6,0.6,0,80,48,0.98
8719587326084,8719587115190|lskf||portion:150,pack:500,big pack:1000|Skyr IJslandse stijl vanille|||71,10,7.2,6.8,0,0.2,0.1,0.1
8718906846586,8718907956017|=dairy|m|splash:10,pack:200|Soja om mee te koken|||187,2.7,5.4,1.2,0.8,17,2,0.1
8718907425957|c12068||tbsp:20|Zuivelspread knoflook & kruiden|||210,3.8,3.6,3,0.2,20,12,1.15
8718907845175,8710400336822|c12736||slice:28.6,pack:400|Goudse kaas 48+ jong belegen|||375,24,0,0,0,31,21,1.97
8710400383819|lskf||portion:90,pack:360|Kwarksnack aardbei|||78,6.8,8.8,6.8,0.1,1.7,1.1,
8719587113417|c16591||tsp:5,pack:500|Plantaardige halvarine lekker op brood|AH Terra||358,0,1.8,0,0,39,7.2,0.3
8719587147689|s01012||tbsp:10,pack:200|Cottage cheese bieslook|||97,11,3,3,0,4.5,2.9,0.15
8718907099202|c12061||slice:30,pack:200|Feta|||280,17,0.7,0.7,0,23,17,2.25
8719587086025|c16591||tsp:5,pack:500|Halvarine|||351,0,0,0,0,39,11,0.3
8718907855129,8718907676601|=dairy||portion:150,pack:500|Kokosgurt|||81,0.6,4.9,0.6,1.4,6.2,5.7,0.03
8718907426077|c19590||portion:40,pack:200|Mozzarella|||247,18,1,,,19,,
8718906443983|c19644||portion:150,pack:500|Volle kwark (102 kcal)|||102,7,3.5,3.5,0,6.5,4.5,0.2
8718907425940|fcreamchees||portion:30,pack:200|Zuivelspread naturel light|||97,12,3.3,3.3,0,4,2.6,0.24
8718907425933|c12068||tbsp:15,pack:200|Zuivelspread|||188,7.8,3.3,3.3,1.9,16,10,0.8
8718906826397|c19593|m|portion:150,pack:1000|Biologische halfvolle yoghurt|||53,4.5,5.2,5.2,0,1.6,1.1,0.15
8719587326138|lkef|m|glass:250,pack:1000|Kefir frambozensmaak|||42,3.4,3.8,3.8,0,1.5,1,0.1
8719587297278|c18901|m|glass:200,pack:1000|Biologische sojadrink ongezoet|||32,3,1,0.4,0.2,1.7,0.2,0.1
8719587297308|c18899|m|glass:250,splash:30|Haverdrink ongezoet (42 kcal)|||42,0.7,7.8,4.5,0.6,0.8,0.1,0.07
8719587113424|c16415||tsp:5,pack:500|Smeerbaar light|||253,0,0,0,0.6,28,5,0.03
8718907825030|c19694||portion:150,pack:500|Sojagurt ongezoet|||46,4.5,1.2,0.4,0.3,2.5,0.4,0.27
8719587109748|c19694||portion:150,pack:500|Sojakwark|||66,5.7,2.9,1.4,0.9,3.3,0.4,0
8718907824729|=dairy||tbsp:10,pack:250|Plantaardige topping (alternatief voor slagroom)|||256,0.5,14,11,0,22,19,0.05
8710400377665|c19644||portion:150,pack:500|Volle kwark|||121,8,4,4,0,8,5,0.08
8718907788496|c12060||slice:30,pack:200|Witte kaas|||206,14,1.4,1.4,0,16,10,2.5
8718907167239|c22000||medium:50,large:60|Witte scharreleieren|||131,12,0.2,0.2,,9.1,3,0.38
8718907845069|c12736||slice:32,pack:190|Goudse kaas 48+ jong zacht|||360,23,0,0,0,30,20,1.77
8719587326527|c16591||tsp:5,thin spread:7,pack:500|Plantaardige halvarine goed begin|AH Terra||355,0,1.1,0,0,39,11,0.2
8714719027310|c16400||tsp:5,tbsp:12,pack:250|Biologische roomboter ongezouten|||745,0.7,0.8,0.8,0,82,55,0
8718907824750|c18901|m|glass:250,splash:30,pack:1000|Erwtendrink ongezoet|||40,3.3,0.2,0.2,1.9,2.5,0.2,0.63
8718906981065|c19860||portion:150,pack:500|Griekse stijl yoghurt 10% vet (500 g)|||122,4.5,3.5,3.5,0,10,7.5,0.2
8718906564992|s01256||pack:150|Griekse stijl yoghurt 2% vet|||60,6,4.5,4.5,1.5,2,1.5,0.1
8718906392076|c19644||portion:150,pack:500|Halfvolle kwark|||74,7.5,3.9,3.9,0,3.1,2,0.08
8718907855167|c18899|m|glass:225,pack:1000|Havermelk|||28,0.4,4.8,2.8,0.3,0.7,0.6,0.1
8718907425612|lalm|m|glass:250,splash:30,pack:1000|Hazelnootdrink ongezoet|||17,0.3,1.2,0.3,0.2,1.2,0.1,0
8718265453869|c19060|m|glass:200,pack:1000|Lactosevrije halfvolle melk|||46,3.3,4.7,4.7,,1.6,0.9,0.25
8718907826068|c16415||tsp:5,pack:500|Halvarine light|||272,0,0.2,0.2,,30,5.8,0
8718907778367|c16400||tsp:5,tbsp:12,pack:200|Ongezouten roomboter|||752,0.7,0.6,0.6,0,83,57,0.05
8719587171981|c19860||portion:150,pack:1000|Plantaardig alternatief voor Griekse yoghurt 10%|||116,4,2.3,,,10,,
8718907824453|=dairy||tbsp:20,pack:200|Plantaardige rasp (alternatief voor Goudse kaas)|||276,0.3,18,0.3,2.6,22,19,2.05
8718907767972|lskf||pack:200|Protein kwark perzik passievrucht|||66,12,3.5,3,0.2,0.4,0.3,0.13
8718907768054|lpud||pack:209|Protein pudding karamel|||76,10,5.5,4,0.2,1.5,1,0.2
8718907824965|c19694||pack:150|Sojakwark ongezoet|||59,5.8,1.2,0.3,0,3.4,0.5,0.1
8718907405041|c19694||portion:150,pack:500|Sojayoghurt aardbei|||75,3.8,10,9.7,0.2,2.1,0.3,0.05
8710400025924|=dairy|m|splash:7,pack:463|Volle koffiemelk|||165,8,14,14,0,8.5,6,0.4
8710400003595|c19023|m|glass:250,splash:30,pack:1000|Volle melk|||65,3.5,4.6,4.6,0,3.6,2.4,0.13
8718907845090|c12736||slice:20,pack:190|Goudse kaas jong belegen mild|||375,24,0,0,0,31,21,2
8718907804790|c12736||handful:30,pack:120|Goudse kaasblokjes 48+ jong belegen|||375,24,0,0,0,30,21,2
8710400388517|c12736||tbsp:20,pack:175|Geraspte Goudse kaas 48+ jong|||370,23,2,0,0,30,21,2.07
8718906515789|s01012||tbsp:25,pack:200|Biologische cottage cheese|||92,13,1,1,0,4,2.5,0.7
8710400169529|c19594|m|portion:150,pack:1000|Biologische magere yoghurt|||40,4.2,4.8,4.2,0,0.4,0.3,0.15
8718265168510|s01028||handful:30,pack:150|Geraspte mozzarella|||305,25,2,0,0,22,15,1.4
8719587326145|lkef|m|glass:250,pack:1000|Kefir vanillesmaak|||42,3.4,3.8,3.8,0,1.5,1,0.1
8718907211338|c19420||portion:15,pack:250|Slagroom gezoet|||323,2.2,11,11,0,30,20,0.2
8718907824828|c18904|m|pack:200|Plantaardige rijstdrink naturel|AH Terra||50.4,0.2,10,2.6,0.3,1,0.1,0.1
8719587285213|c18899|m|glass:250,splash:30|Barista haverdrink vanille|||66,1,8.5,4.9,0.5,3,0.2,0.1
8719587284667|c19023|m|glass:250,splash:30|Biologische baristamelk|||66,3.4,4.5,4.5,0,3.8,2.6,0.1
8718906812079|c16591||tsp:5,thin spread:7,pack:400|Biologische halvarine|||362,0,0.1,0.1,0.7,40,11,0.3
8718906110915|c19860||portion:150|Biologische Griekse stijl yoghurt|||125,5,4,4,0,10,6.5,0.2
8710400280484|c19023|m|glass:250,splash:30,pack:1000|Biologische volle melk|||68,3.4,4.9,4.9,0,3.9,2.6,0.13
8719587011669|c12303||tbsp:15,pack:200|Smeuïge smeerkaas naturel|||255,14,2.5,2.5,0,21,15,2.07
8718907296632|c12001||slice:20,pack:150|Clémont rouge|||418,14,0.5,0.5,,40,26,1.7
8719587310557|s01012||tbsp:20,pack:200|Cottage cheese appel kaneel|||98,11,4.6,2.9,0.1,4.2,3.1,0.6
8719587147696|s01012||tbsp:20,pack:60|Cottage cheese sweet chili|||105,9.9,7.4,7.4,0.1,4,2.6,0
8710400169642|lsc18|m|splash:20,pack:125|Crème fraîche|||288,2,2.5,2.5,0,30,19,0.13
8718265409637|c19535|m|glass:200,pack:1000|Drinkyoghurt banaan kiwi|||28,3.1,3.6,3.4,0,0.1,0.1,0.08
8718907426053|c12020||slice:10,pack:200|Franse brie|||364,17,2,2,0,32,23,1.4
8718907096515|c12120||portion:20,pack:200|Grana Padano|||398,33,0,0,,29,18,3.75
8718265161702|c19860||portion:150,pack:500|Griekse stijl yoghurt 5% vet|||77,3.5,4.5,4.5,0,5,3.3,0.1
8718796045984|s01256||portion:150,pack:500|Griekse stijl yoghurt 0% vet|||45,6,4.9,4.9,0,0,0,0.1
8718907824712|=dairy|m|pack:200|Haverroom|||91,0.6,5.3,0.8,0.9,7.4,0.9,0.25
8710400231097|s01088|m|glass:250,pack:1000|Karnemelk|||33,3.5,3.5,3.5,0,0.5,0.1,0.1
8718907825047|=dairy||pack:150|Kokosgurt (150 g)|||178,1.5,4.7,2.2,0.2,17,15,0.03
8718907824682|c18041|m|tbsp:15,pack:200|Kokos om mee te koken|||97,0.8,3.1,2.6,0.3,9,8.5,0.1
8718907490214|lcr18|m|splash:10,pack:250|Kookzuivel 7% vet|||97,2.4,5.7,4.5,0,7,4.5,0.1
8710400528081|fcreamchees||tbsp:15,pack:125|Kruidenkaas light|||157,11,4.7,,,10,,
8710400000303|c12068||tbsp:10,pack:125|Kruidenroomkaas|||288,4.6,4.4,4.2,,28,18,1.4
8710400462866|c19535|m|glass:200,pack:1000|Magere drinkyoghurt frambozensmaak|||27,3.1,3.5,3.3,0,0.1,0.1,0.1
8719587081600|lskf||portion:150,pack:500|Magere kwark vanille|||43,6.4,4.3,3.7,0,0,0,0.1
8710400357582|c19050|m|glass:200,pack:1000|Magere melk|||34,3.5,5,5,0,0,0,0.1
8719587310052|s01028||slice:20|Mozzarella light|||167,21,1.5,1.5,0,8.5,6,0.49
8718907826150|c18901|m|glass:250,splash:30,pack:1000|Plantaardig alternatief voor halfvolle melk|||49,3.6,4.3,1.2,0.5,1.8,0.2,0.15
8718907832151|c19694||portion:150,pack:500|Plantaardig alternatief voor kwark|||73,9,4.4,2.4,1.3,2.4,0.7,0.18
8718907832069|=dairy||pack:150|Plantaardig alternatief voor witte kaas|||303,0.4,10,0.1,0.1,29,27,2.35
8718907832045|=fat||tbsp:10,pack:100|Plantaardige kruidencrème|||663,0.4,1,0.1,0,73,35,1.13
8719587068960|lskf||pack:200|Protein gurt banaan|||60,10,4.7,4.3,0.5,0,0,0
8718907768078|lpud||pack:200|Protein pudding chocolade|||77,10,5.5,4,0.7,1.5,0.5,0.13
2391403003964|c12736||slice:20|Manchego|||455,27,1.3,1.3,,38,26,1.9
8718907623063|c12068||tbsp:10,pack:125|Zuivelspread rode biet geitenkaas|||296,5.2,5.3,4.7,0.8,28,12,0.88
8718265745261|c22000||medium:50,large:60|Rondeel-eieren|||130,12,0.2,0.2,0,9,3,0.4
8719587097335|lskf||portion:150,pack:500|Skyr perzik|||82,10,10,9.8,0,0.2,0.1,0.08
8718906812215|c16400||tsp:5,tbsp:12|Smeerbare roomboter ongezouten|||680,0.6,0.5,0.5,,75,38,0
8710400079545|s01055||tbsp:20,pack:125|Verse sour cream|||118,3,4,4,0,10,6.5,0.1
8718907789752|c16400||tsp:5,pack:100|Zeezoutboter|||725,0.4,0.8,0.8,0,80,,2.36
8718907991926,8718907991919,8710400042983|c9102||portion:75,pack:400,big pack:1000|Zilvervliesrijst|||346,7.3,70,0.5,5.9,2.8,0.9,0
8719587003701,8719587003763,8719587003732,8710400243434|c17270|m|tbsp:15,pack:250,big pack:500,biggest pack:1000|Extra vierge olijfolie|||828,0,0,0,0,92,14,0.01
8718907796835,8719587146415|c11054|m|tbsp:15,pack:650|Mayonaise (618 kcal)|||618,1,2.8,2.8,,67,5.4,0.98
8718907382069,8710400325130|c13014||portion:125,pack:400,big pack:500|Aardbeien|||25,0.7,5.1,5.1,3.8,0,0,0
8719587085271,8718907032469|c20524||portion:200,pack:400|Kidneybonen|||101,8,12,0.5,7,0.8,0.3,0
8719587085264|c20532||tbsp:20,pack:400|Kikkererwten (400 g)|||115,6.9,14,0.5,,2.5,0.8,0
8719587146750,8710400338512|c11054|m|tbsp:15,pack:750|Mayonaise (633 kcal)|||633,0.9,4,3.2,0.2,68,5.2,0.69
8710400388142|c13004||half:75,whole:150|Avocado|||183,2,1.8,0.5,4.5,18,2.1,0.03
8710400258353,8710400019190|c20260||glass:250,tbsp:15,pack:500,big pack:690|Gezeefde tomaten|||37,1.4,6.8,5,2.1,0,0.1,0.49
8718906423497,8719587144879|c20137||portion:200,pack:400|Biologische tomatenblokjes|||22,1,4,3.5,0.6,0.1,0.1,0.03
8719587254400|c20260||glass:250,tbsp:15,pack:500|Passata gezeefd|||33,1.7,5,3.9,1.5,0.4,0.1,0.63
8710400468431,8718907581417|c13028||portion:40,pack:200,big pack:300|Blauwe bessen|||52,0.7,11,10,2.4,0,0,0
8718265184886|c13005||medium:120,large:150|Bananen|||91,1.1,20,16,1.9,0.3,0.1,0
8718907321457,8718907045445|lsambal||tbsp:5,pack:200,big pack:280|Sambal oelek|||52,1.7,4.9,4.5,1.5,1.9,0.4,10.45
8719587146347,8719587146354|c11008|m|tbsp:15,pack:500|Tomatenketchup|||83,1.1,19,16,1.2,0,0,1.77
8710400008668|c11004||portion:25,pack:360|Augurken zoetzuur|||34,0.6,6.3,6.3,0.9,0.2,0.1,0.7
8718907783248,8710400011675|c13187||pouch:100,tbsp:15,pack:360,big pack:710|Appelmoes|||53,0.3,12,12,1.7,0.1,0,0
8719587124130|fkimchi||portion:50,pack:300|Kimchi|||22,1.3,2,1,3,0.3,0.3,1.9
8710400261803|c13024||portion:85,pack:1000|Mandarijnen|||45,0.7,9.9,8.2,,0.1,0,0
8710400276951,8718907253895|c20217||portion:42.5,pack:40,big pack:85|Rucola|||22,3.6,0,0,1.9,0.4,0.1,0.08
8718907304825,8718907974073|c9119||portion:75,pack:1000|Basmatirijst|||353,8.4,77,0.1,1.3,1,0.2,0.03
8718907502405|c20066||portion:70,pack:140|Maiskorrels (140 g)|||84,2.6,14,9.7,1.7,1.4,0.3,0
8718906512290|fsweetpotat||portion:200,pack:400|Ovenfriet zoete aardappel|||96.5,1.2,21,5.7,2.4,0.3,0.1,0.1
8719587210963|=dish||bowl:250|Smoothie bowl pink dragon|||143.1,4.4,21,4.7,4.5,3.7,1.6,
8718907211451|c20172||portion:50,pack:500|Snoeptomaten|||31,0.9,4,4,1.6,0.8,0.1,0
8718906436664|c13046||tbsp:15,handful:30,pack:750|Rozijnen|||344,3,80,59,3.5,0.5,0.1,0
8718907269940|=veg||pack:150|Gebakken uitjes|||590,6,40,9,5,44,21,0.9
8719587261750|c11179||tbsp:10,pack:90|Groene pesto|||568,7.9,2.9,1.2,1.4,58,6.9,0.94
8710400597834|c9436||tbsp:12,cup:150,pack:1000|Biologische tarwebloem|||342,11,69,0.4,4.1,1.5,0.2,
8718265082151|c25914|m|portion:285,pack:570|Biologische tomatensoep|||49,1.2,5.3,3.8,,2.2,1.9,0.47
8718907974448|c9340||portion:75,pack:400|Driekleurenquinoa|||370,12,64,3.5,6.8,5.8,0.8,0.05
8710400580461|c13178||tbsp:12,pack:250|Gedroogde cranberries|||333,0.2,78,73,5.3,1.1,0,0.02
8710400165583|c13033||piece:4,pack:240|Groene olijven zonder pit|||162,1,0,0,2.5,18,3,2.9
8718906243026|c18041|m|tbsp:15,pack:50|Kokosmelk (50 ml)|||172,1.8,2.5,1.4,1.1,17,16,0.03
8718907136303|c11054|m|tbsp:15,pack:750|Mayonaise romig van smaak|||635,0.9,3,3,0.2,68,5,0.69
8710400001232|c9821||portion:80,pack:500|Mienestjes|||345,11,70,3.3,3.5,1.5,0.1,0.03
8719587146385|c11013||tbsp:10|Mosterd|||100,6,2,2,5,6,0.4,3.45
8710400187851|c13395||handful:100,pack:500|Pitloze witte druiven|||76,0.5,17,16,1.4,0.4,0.1,0
8718907046473|c4018||portion:200|Aardappelpuree uit poeder (bereid)|||64,1.7,13,,,0.1,,
8718907182423|=dish||pack:300|Quiche kip pesto spinazie|||241,9.7,16,1.6,1.3,15,4.9,1
8718906797581|c16591|m|tbsp:15,pack:750|Vloeibaar basis (roerbakken en braden)|||650,0,0,0,0,72,7,0.9
8718907730488|c11107||portion:120,pack:520|Pastasaus basilicum|||48.3,1.8,7.5,3.5,1,1,0.1,0.8
8718265202757|c11054||tbsp:20,tsp:8|Belgische mayonaise|||730,1.5,0.8,0.1,0.4,80,6.5,1
8710400200895|c20172||piece:15,handful:100,pack:250|Cherrytomaten|||31,0.9,4,4,1.2,0.8,0.1,0
8718907032452|c20524||portion:200|Chilibonen|||85,5,12,3,5.5,0.8,0.5,0.55
8710400338536|=sauce||tbsp:15|Currysaus|||96,0.4,22,17,0.7,0.3,0,1.1
8718907600521|c25647||pack:180|Eggwrap kip kruidenroomkaas|||159,9.2,11,2.3,1.2,8.4,2.6,0.88
8718907653916|c9810||portion:100,pack:500|Fusilli|||351,12,71,3.5,2.7,1.5,0.1,0.03
8719587056677|c9810||portion:100,pack:500|Glutenvrije fusilli|||349,5.5,79,1,2,0.8,0.6,0.03
8718907823524|c13032||portion:20,pack:240|Kalamata olijven|||176,1.4,0.6,0.1,0,18,2.2,3.3
8710400665533|c13187||portion:90,pack:360|Knijpfruit|||55,0.5,12,12,1.8,0.1,,0
8719587106884|c18041|m|portion:50,pack:200|Kokosmelk light|||60,0.6,0.8,0.4,0.6,6,,0
8718906896130|c18041||tbsp:15|Kokosmelk|||183,1.9,2.7,1.5,1.2,18,16,0.03
8719587061572|c25900||portion:250,pack:500|Linzensoep|||65.2,2.1,7.2,3.3,2.1,2.5,1.9,0.64
8710400397755|c25628||pack:450|Maaltijdsalade kip Caesar|||110,6.7,7.3,1.7,1.1,5.7,1.8,1.45
8710400502685|=dish||pack:450|Maaltijdsalade tomaat mozzarella|||113,5.1,8.9,3.3,1.7,6,1.3,0
8710400397816|=dish||pack:450|Maaltijdsalade walnoot geitenkaas|||149,4.6,11,5.7,1.9,9.2,2.4,0.33
8710400023708|c20066||portion:40,pack:285|Maiskorrels (285 g)|||71,2.1,11,5.2,2.8,1.4,0.3,0.03
8718907653930|c9810||portion:65,pack:500|Orzo bio|||362,12,73,6,3.5,1.9,0.6,0
8719587007808|c9119||portion:75,pack:400|Pandanrijst|||352,6.7,80,0.2,1,0.4,,0.03
8718265745308|c7500||portion:15,pack:400|Paneermeel|||357,13,70,1.7,7.2,1.6,0.4,0.98
8718265082175|c25945|m|portion:285,pack:570|Pompoensoep|||22,0.5,3.1,1.5,2,0.4,0.3,0.59
8710400524649|=dish||pack:300|Quiche mediterrane groenten|||217,6.7,17,2.7,1.1,13,4.6,0.98
8718907497725|=dish||pack:300|Quiche tomaat mozzarella|||238,9.2,15,3.1,2.9,15,5.3,1
8710400274117|c25149||portion:125,pack:250|Ravioli funghi porcini|||273,8,43,5.3,3.6,6.9,1.5,0.87
8710400161974|c17400|m|tbsp:10,tsp:5,pack:250|Sesamolie|||825,0,0,0,0,92,13,0
8718907132923|c9810||portion:80,pack:500|Spaghetti|||355,12,72,3.5,2.5,1.5,0.1,0
8718265811522|c17440||tbsp:10,tsp:5|Zonnebloemolie|||828,0,0,,,92,,
8710400004448|c9610||tbsp:12,portion:40,pack:500|Tarwegriesmeel|||340,11,69,0,7,0.8,0.5,0
8719587146361|c11008|m|tbsp:15,pack:500|Tomatenketchup zero|||42,1.1,8.6,3.9,1.2,0.1,0,0.15
8718906665798|c20385||medium:125,slice:20,pack:400|Tomaten|||31,0.9,4,4,,0.8,0.1,0
8719587096338|c20194||portion:180,pack:360|Witte bonen in tomatensaus|||76,4.2,11,,,0.5,,
8718265771857|c25647||pack:134|Wrap Caesar kip bacon|||259,12,18,1.4,1.9,15,2.3,1.21
8719587085301|s16015||portion:200,pack:400|Zwarte bonen|||104,7.7,13,0.5,8.1,0.5,0.1,0.05
8710400510543|c4003||portion:200|Aardappelballetjes|||137,2.2,21,0.7,2.2,4.4,0.5,0.69
8710400259060|c4008||medium:90,portion:250,pack:1000|Aardappelen iets kruimig|||88,2,19,1,1.8,0,0,0
8718907257695|c4018||portion:200,pack:450|Aardappelpuree|||83,2.3,13,1.5,1.6,2,0.3,0
8710400006879|c11004||piece:30|Augurken groot|||31,0.6,5.5,5.5,0.9,0.2,0.1,0
8710400195238|c11004||portion:15,pack:530|Augurkenplakken zoetzuur|||30,0.6,5.5,5.5,0.3,0.2,0.1,0.17
8718907212922|c11179||tbsp:18,pack:190|Pesto rosso|||424,4,3.5,2.2,1.5,43,4.4,1.02
8710400402978|=dish||portion:300|Pizzadeeg en tomatensaus|||180.9,6.7,30,2.7,2.1,3.3,0.5,0.94
8719587085035|c20532||tbsp:20,pack:200|Kikkererwten|AH Terra||115.4,6.9,14,0.7,4.6,2.5,0.8,0
8718907947787|c17100|m|tbsp:10,tsp:5,pack:500|Avocado-olie|||828,0,0,0,,92,15,
8718907447812|c11091|m|tbsp:16,pack:250|Balsamicoazijn|||116,0,29,29,,0,,0.1
8718907974479|c9119||portion:75,pack:400|Biologische basmatirijst|||359,11,75,0.9,1.8,1.3,0.5,
8718265573451|c20137||pack:400|Biologische gepelde tomaten|||22,1.2,3.8,3.4,0.6,0.1,0,0.03
8718907823517|c13033||piece:4,pack:240|Biologische groene olijven zonder pit|||144,0.9,2.4,0.1,2.4,14,2.5,2.95
8718906350298|c16050|m|tbsp:10,tsp:5,pack:1000|Biologische kokosolie|||900,0,0,0,0,100,92,0.1
8718906150201|c20260||glass:250,tbsp:15,pack:690|Biologische passata di pomodoro|||37,1.4,6.8,5,2.1,0,0,0.5
8718907378055|c25948||cup:250|Visbouillon (bereid)|||6,0.2,0.5,0.1,,0.3,0.2,0.88
8719587014189|c26264||portion:200,pack:500|Gnocchi van aardappel|||154,4.2,33,0.2,1.1,0.3,0.1,1.63
8710400572916|c25575||portion:194|Clubsandwich kip|||242,10,19,2.6,4.3,13,1.5,0.83
8718906831773|=grain||pack:300|Doperwten-rodelinzenrijst|||335,24,52,2,,2,0.5,0.1
8718906442498|=sauce||portion:30|Fajita kruidenmix|||310,10,57,20,,3.5,0.4,15
8718907094252|c13997||handful:80,pack:250|Fruitmix|||42,1.1,7.8,7.3,2.5,0.2,0,0
8718907120999|c9870||portion:100,pack:500|Fusilli volkoren|||336,14,62,3.5,8,2,0.1,0.03
8710400206606|=dish||portion:225,pack:450|Groentepannetje Hollands|||110,2.8,11,2.6,2.9,5.4,1.9,0.65
8719587002445|=dish||pack:450|Gyoza bowl|||103.3,2.9,17.1,4.7,1.7,2.2,0.3,0.6
8719587091418|=dish||portion:20,pack:240|Gyoza kip|||161,5.9,26,2,1.6,3.4,1.2,1.2
8719587101513|c25900|m|portion:285,pack:570|Harira Marokkaanse stijl|||75,2.9,7.7,1.4,3,3,0.4,0.54
8718907433549|c11008||tbsp:15|Ketchup|||87,1.2,20,15,1.2,0,0,
8719587085318|c20511||tbsp:20,pack:400|Limabonen|||103,6.8,13,0.7,6.5,1.2,0.5,0
8718907032483|c20587||portion:150|Linzen|||87,6.5,12,0.4,4,0.5,0.1,0.26
8718907656627|c9870||portion:100,pack:500|Macaroni volkoren|||338,14,62,3.5,8,2,0.1,0.03
8718906815698|c11054|m|tbsp:20,tsp:8,pack:220|Mayonaise met olijfolie|||630,1,3,2,,68,8,
8718906812468|c11054|m|tbsp:15,pack:175|Mayonaise suikervrij|||735,1,0.2,0,0.2,81,6.5,0.9
8719587146736|c11079||tbsp:15|Mayonaise (427 kcal)|||426.7,0.7,12,8,0.3,41.3,4,1.5
8718906697294|c13011||portion:16,pack:250|Medjouldadels|||278,1.7,64,60,6.7,0.3,0.1,0
8718907418645|c4003||portion:200,pack:600|Mini krieltjes barbecue|||79,2.2,16,0.3,2.7,0.2,0,0.29
8718907766517|=veg||sheet:2.5|Nori vellen|||287,41,0.7,0,45,3.4,1.1,1.9
8710400200857|c20087||portion:140,pack:420|Paprika (3 stuks)|||24,0.8,3.8,3.8,2.2,0.1,0,0
8718907764995|c25149||portion:125,pack:250|Pasta fresca mozzarella & zongedroogde tomaat|||241,8.8,31,5.2,2.9,8.4,3.2,0.83
8719587209370|c11107||portion:120,pack:225|Pastasaus arrabbiata|||51,1.8,6.8,4.7,1.5,1.5,0.2,0.87
8719587128107|c9810||portion:100|Penne proteïne|||350,24,56,2.9,3.2,2.6,0.4,0.79
8719587100622|c11179||portion:27,pack:135|Pesto alla genovese|||626,2.8,3.7,0.8,3.1,66,6.5,2.85
8719587312933|=dish||pack:400|Pokébowl kip teriyaki|||142,4.8,21,,,4.1,,
8719587061565|c25945||pack:250|Verse pompoensoep|||40.8,1,4.4,2.8,1,1.9,1.7,0.62
8718907974455|c9340||portion:50|Quinoa|||370,12,64,3.5,6.8,5.8,0.8,0.05
8718906930599|c20045||piece:12,bunch:150,pack:200|Radijs|||22,1,4,3,0.9,0,0,0.1
8718907578943|c25149||portion:250|Ravioli spinaci|||225,4.8,34,0.8,,7.3,2.1,0.63
8718906831803|c20535||portion:75,pack:250|Penne rode linzen|||334,25,52,1,6,1.5,0.4,0.03
8710400023104|c20200||portion:35,pack:200|Slamelange ijsbergsla|||17,1.1,2,1.8,1.5,0.2,0.1,0.05
8718265422810|=grain||portion:15,pack:75|Soepbolletjes krokant|||556.1,6.5,52,0.8,3.5,36,21,1.9
8718906478350|c20059||handful:30,pack:200|Spinazie|||26,3.2,0.9,0,2,0.6,0.1,0.03
8710400146001|c13716||portion:140,pack:227|Ananasstukjes op sap|||57,0.3,13,13,1.5,0.1,0,0
3760199059414|c25456||piece:25|Sushi menu Hachi|||176,5.4,22,3.8,0.9,7.2,1.9,0.39
8718907045407|lsweetchilli||tbsp:18|Sweet chilisaus|||157,0.4,38,35,0.9,0.2,0.1,2.65
8710400190974|c9821||portion:125,pack:250|Tagliatelle all'uovo|||285,10,53,1.8,2.9,3,0.8,0.07
8710400338550|c11008|m|tbsp:15,pack:250|Tomatenketchup original taste|||89,1,20,15,1,0,0,1.6
8710400044567|c20268||tbsp:20,tsp:7,pack:140|Tomatenpuree|||89,4.8,15,15,3.6,0.3,0.1,0.2
8718906489578|c25914|m|portion:250,pack:800|Tomatensoep met soepballetjes en vermicelli|||49,1.7,7.6,4.7,0.8,1.1,0.4,0
8719587144596|c25149||portion:125,pack:250|Tortelloni ricotta spinaci|||251.2,8.4,43,4.8,2,4.3,0.9,0.92
8718265821699|=dish||pack:234|Trio sandwich bacon & egg|||264.1,11.5,21.8,0.7,1.1,14.1,3,1.06
8710400429012|c4030||portion:150,pack:200|Verse Franse friet|||157,2.5,23,0.6,2,5.7,0.6,0
8710400369431|c13025||half:120,pack:275|Mango|||50,0.7,10,10,1.1,0.6,0.5,0.01
8710400339977|c9102||portion:75,pack:1000|Vezelrijke zilvervliesrijst|||345,9,68,0.4,6,2.5,0.6,0.1
8718907466943|c13013||portion:10,pack:200|Vijgenbrood met amandelen|||316,8.5,44,38,16,8.2,0.6,0.4
8718907549431|c16591|m|tbsp:15,pack:750|Vloeibaar bak- en braadproduct|||814,0.4,0.7,0.7,,90,8.7,
8718907825993|c16591|m|tbsp:15,pack:500|Vloeibaar balans (roerbakken en braden)|||630,0,0,0,0,70,8.6,0
8710400161936|c17220||tbsp:10,tsp:5|Walnootolie|||830,0,0,0,,92,8.5,0
8710400368960|c20056||piece:20,portion:100,pack:400|Witte champignons|||18,2.5,0.4,0.2,,0.5,0.1,0.03
8718265033023|c20009||portion:200,pack:500|Wortelen|||33,0.6,5.5,4,3,0.3,0.1,0.1
8719587146743|c11079|m|tbsp:15,pack:750|Yogonaise|||297,1.2,14,8.3,0.1,26,,1.52
8718906173842|c13028||handful:60,pack:1000|Blauwe bessen (diepvries)|||52.2,0.7,11,8.5,2.7,0,0.1,0
8719587032282|c13997||handful:80,pack:1000|Zomerfruit (diepvries)|||69,1,13,6.9,4.7,0,0,0
8718907028295|c20256||piece:8,pack:295|Zongedroogde tomaten|||250,8,14,14,8,16,1.5,3
8718907222389,8718907222235|c23850||piece:39,pack:468|Roomboterstroopwafels|||453.8,3.6,61.5,33.3,2.6,21,12.1,0.71
8719587133484,8718906502222,8718907694957,8718907179287|c15005||handful:25,pack:200,big pack:300|Ongebrande walnoten|||685,16,5.3,3.5,7.3,65,6,0
8718907567176,8718907468312|c7354||piece:25|Dunne maiswafels met zeezout|||380,8.9,78,1.2,6.2,2.2,0.5,0.75
8718906921320,8719587091586,8718907179140,8718907549646|c15000||handful:25,pack:100,big pack:400,biggest pack:500|Ongebrande amandelen|||613,26,6,3.9,8.3,52,4.3,0
8718906268050|c7354||piece:7,pack:130|Maiswafels (130 g)|||382.4,6.5,87,0.6,1.5,0.7,0,0.29
8718907057769|c7354||piece:26,pack:100|Dunne maiswafels paprika|||423.1,7.4,75,3.3,2.9,8.5,0.8,1.06
8718907235334|c7352||piece:7,pack:130|Rijstwafels naturel|||380,7.5,79,1,4,3,0.7,0.22
8718907992961,8718907133289,8718906813397|c15054||handful:30,pack:160,big pack:200,biggest pack:250|Gezouten cashewnoten|||613,19,22,6,3.8,49,9.3,0.68
8718907468299|c7352||piece:7.7,pack:100.1|Biologische rijstwafels naturel|||389,7.9,81,0.9,3.4,3,0.6,0.28
8718907556842,8718907116312|c15002||handful:25,pack:250,big pack:500|Gezouten pinda's|||628,26,9.6,5,8.5,50,6,0.7
8718907549684,8718907992923,8710400452379|c15001||handful:25,pack:250,big pack:295,biggest pack:500|Ongezouten pinda's|||623,25,11,5.4,8.3,51,8,0
8718907642590,8718907341455,8718907940146|c2070|m|glass:200,bottle:1500|Sinaasappelsap|||42,0.7,8.7,8.7,0.2,0.2,0.1,0
8718906074118,4718900074118|c31074||piece:7,pack:100|Pure chocolade (12 g suiker)|||586,10,16,12,16,50,30,0
8718907739504|c7354||piece:15|Dunne maiswafels proteïne|||371,25,60,0.6,2.2,2.9,0,1.18
8718907073325|c7354||piece:6,pack:25|Maiswafels (25 g)|||400,6.7,83.3,0,3.3,3.3,0,0.95
8718907542456|c24001||piece:15,pack:400|Suikervrije digestive biscuits|||465,6.9,63,0.3,,20,1.8,0.85
8719587287231,8719587199879|c7351||portion:35,pack:100,big pack:175|Zaden bites tomaat basilicum|||494,18,31,1.9,14,30,3.5,0.57
8719587091555|s12637||handful:20,pack:500|Ongebrande notenmix|AH Terra||668,19,10,3.5,6.4,58,5.9,0
8718907341448,8710400507505|c2074|m|glass:250,bottle:1500|Appelsap|||42,0.1,10,9.8,0.2,0,0,0
8719587170083|c7352||piece:4.9,pack:88|Kikkererwtenwafels|||396,12,78,1.1,4,3.1,0.4,
8718906425224|c18011|m|glass:200,bottle:1000|Kokoswater|||15,0.1,3.5,3.5,0,0.1,0.1,0.2
8718907992947|s12087||handful:50,pack:250|Cashewnoten|||622,19,22,6,3.9,50,9.4,0
8719587091616|c15008||piece:4,pack:200|Ongebrande paranoten|AH Terra||709,14,2.1,1.9,7.5,70,18,0
8718265401990|c31074||piece:4.2,pack:100|Pure chocolade (28 g suiker)|||580,8.5,32,28,11,44,25,0
8710400629658|c7352||piece:10,pack:120|Dikke rijstwafels meergranen|||369,8,74,1.5,6,3.2,0.7,0.78
8719587229071|c7352||piece:24|Linzenwafels|||358.3,29.2,50,1.3,12.9,1.7,0.4,1.35
8719587229095|c7352||piece:29,pack:115|Linzenwafels met paprikasmaak|||413.8,25.2,44.8,3.4,12.1,12.1,1,0.84
8718907447553,8718906632936|c31106||bar:25,pack:125,big pack:150|Mueslireep naturel|||359,6.5,49,17,27,8.4,2,0.23
8718907321389|s12087||handful:25,pack:200|Ongebrande cashewnoten|||599,19,23,6,4,47,9,0.03
8718907993586|=drink|m|bottle:500|Vitamin drink mango & guave|||2,0,0.4,0.4,0,0,0,0
8718906124073|c2074|m|glass:250,bottle:1000|Biologisch appelsap|||44,0.1,11,11,,0.1,0,0
8718906117631|c39515||portion:50,pack:500|Biologisch vanilleroomijs|||200,4,21,21,0.2,11,7,0.1
8718907116213|c15044||handful:25,pack:350|Gezouten pistaches|||608,26,15.2,6,0,48,6,1.49
8718907542418|c24655||piece:15,pack:300|Biologische haverkoekjes|||474,8.6,62,25,6.2,20,2.1,0.83
8718907399531|c23850||piece:55,pack:550|Luikse wafels|||438.2,4.7,50.9,25.5,1.5,23.6,11.1,0.77
8718907766135|lwpc||scoop:30,pack:330|Whey protein shake vanillesmaak|||373,69,14,13,0.7,4.4,3.1,1.48
8718907399494|=sweet||piece:58,pack:350|Reuzemergpijpen|||437,3.4,63,52,1.1,19,11,0.5
8719587229170|c7352||piece:7.7,pack:100|Spelt-rijstwafels met haver|||372,13,69,0.6,7.8,3.2,0.6,0.2
8718907384599|c18066|m|glass:250,bottle:500|Water koolzuurvrij|||0,0,0,0,0,0,0,0.01
8719587283868|=sweet||pack:25|Curly bites paprika|||440,14,60,6.8,9.6,14,1.6,0.79
8718907630658|c2500|m|bottle:500|Vers geperste smoothie mango maracuja|||42,0.6,9.5,9.5,,0,0,0
8718906117228|c31074||square:5|Biologische extra pure chocolade|||575,8.5,31,26,14,43,27,0.03
8718907144322|c31004||square:5,pack:100|Melkchocolade hazelnoot (100 g)|||519.8,8,49,49,1.4,36,18,0.4
8718907177733|c15047||tbsp:10,pack:100|Chiazaad (100 g)|||428,17,7.7,0,34,29,3.3,0.05
8718907385053|c18060|m|glass:200,bottle:1500|Cola no sugar|||1,0,0.1,0,0,0,0,0.03
8718907959902|c31005||piece:6.3,pack:200|Pure chocolade (200 g)|||514,5.1,52,50,8,30,18,0
8718906562073|c24001||piece:15,pack:400|Digestive|||470,7,67,20,,18,1.5,1.2
8719587013021|c31106||bar:25,pack:150|Mueslireep naturel (344 kcal)|||344,7,51,13,22,7.6,0.9,0.1
8718907178969|c15064||tbsp:10,handful:30,pack:500|Pompoenpitten|||599,30,7.9,1.4,7.8,48,9.9,0.03
8718907073288|c7352||piece:17|Rijstwafels melkchocolade|||490,6.5,65,32,3,22,13,0.2
8710400629641|c7352||piece:10,pack:120|Rijstwafels zeezout|||381,7.5,79,1,4,3,0.7,0.78
8718906230484|c15000||handful:30,pack:150|Rookamandelen gezouten|||635,25,6.3,4.3,8.1,55,4.7,1.18
8718907133036|c15048||handful:25,pack:200|Studentenhaver|||575,13,29,25,5.4,44,5.2,0.02
8718907589703|c15048||handful:30,pack:500|Notenmix cranberry ongezouten|||596,16,28,19,7.4,45,4.9,0
8718907269278|c24684||piece:14,pack:125|Zaanse huisjes melkchocolade|||510,7,61,39,2.5,26,16,0.5
8719587133538|c4004||handful:30|Ribbelchips paprika|||520,5.3,51,2.4,4.9,31,2.6,1.21
8719587057032|c31106||pack:140|Glutenvrije granolareep pinda amandel blauwe bes|||460,14,31,11,23,26,3,0.03
8719587013304|c31004||piece:13,pack:250|Chocolade zeevruchten|||566,6.9,50,49,2.6,37,23,0.08
8718907615518|=drink|m|bottle:1000|Cranberrydrank|||50,0,12,12,0,0,0,0
8719587255063|=sweet||portion:3,pack:60|Crispy sticks linzen & erwten bio|||361,23,59,3.4,7,2.1,0.3,2.25
8719587332177|=sweet||portion:25,pack:200|Crunchy beans tuinbonen sourcream|||444,25,40,4,11,18,1.7,0.63
8718907763981|c18353|m|bottle:250|Energydrink zonder suiker|||2,0,0.1,0.1,0,0,0,0.15
8718907931229|=drink|m|glass:200,bottle:1500|Drank framboos cranberry zonder suiker|||1,0,0.1,0.1,0,0,0,0.03
8718907268165|c18075|m|glass:200,bottle:1500|Ice tea green|||14,0,3.6,3.6,0,0,0,0.01
8719587067468|c18151|m|bottle:250|IJskoffie cappuccino proteïne|||50,8,4.2,4.2,0.2,0.1,0.1,0.13
2290062002977|=sweet||piece:75|Kersenroomcake|||318.8,4.1,37,23,,17,1.9,
8719587309797|c18011|m|glass:250,bottle:1000|Kokoswater aardbei|||17,0,4.2,3.1,0,0,0,0.15
8718906948631|c4004||pack:25|Mini friet chips naturel|||515,5.5,51,0.5,4,31,3,1.2
8710400456322|c38417||portion:25,pack:200|Nachochips naturel|||470,6.5,64,0.8,4.5,20,2.4,
8718906496743|s12637||handful:30,pack:200|Ongebrande notenmix (200 g)|||650,19,10,3.7,6.1,58,7.1,0
8718907102315|c15044||handful:30,pack:200|Pistaches|||639,20,16,6.1,4.3,54,10,1.5
8718907825788|c39515||portion:50,pack:285|Plantaardig ijs caramel seasalt|||227,2.4,31,18,1.7,10,6.7,0.55
8718907578714|c9230||portion:25,pack:100|Zoute popcorn|||552,8.3,58,1.5,,29,3.9,1.5
8718907073295|c7352||piece:17,pack:150|Rijstwafels pure chocolade|||485,6.5,59,27,7,23,13,0
8718907567237|c7352||piece:34,pack:136|Rijstwafels choco|||483,7.4,65,28,2.4,21,12,0
8718907684873|c2070|m|bottle:500|Vers sinaasappelsap|||38,0.7,8.5,8.5,0.7,0,0,0
2289830003308|c24017||piece:110|Triple chocolate cookie|||436.4,6.4,51.8,38.2,2.6,21.8,11.8,0
8718907269254|c24684||piece:14,pack:125|Zaanse huisjes|||505,6.6,61,37,5,25,9,0.25
8718907178983|c15011||tbsp:10,pack:500|Zonnebloempitten|||610,29,9,3.5,7.5,49,10,0.25
8719587110706|c4004||portion:25,pack:250|Ribbelchips sour cream & onion|||516,6.7,55,2.8,4.1,29,2.4,1.7
8718907005753|c31074||piece:6.5,pack:100|Pure chocolade 75% fleur de sel|||553.8,9.2,26.2,21.5,15.4,41.5,24.6,1.19
8719587322673|=drink|m|bottle:125|Groenteshot 85%|||38,1.1,2.7,1.9,2.6,2,1.8,0.1
8718906183636|c18066|m|glass:250,bottle:1500|Bruisend mineraalwater citroen|||0,0,0,0,0,0,,0
8718907216074|c24684||piece:13,pack:400|Gesuikerde biscuits pure chocolade|||457.5,6.5,70,25.5,4.5,16,8.8,0.47
8719587013014|c31106||bar:25|Mueslireep chocolade|||393,7.2,50,17,20,13,5.2,0.23
8710400446583|c18066|m|glass:250,bottle:1500|Natuurlijk mineraalwater licht bruisend|||0,0,0,0,0,0,0,0
8719587150740|=drink|m|glass:200|Siroop tropical 0% suiker (verdund)|||2,0,0.5,0.5,0,0,0,0.03
8718907630689|c2500|m|bottle:250|Vers geperste smoothie mango ananas|||46,0.4,10,8.9,0.6,0.4,0.1,0
8719587290347|c15054||handful:25,pack:150|Chili lime cashewnoten|||621,19,24,5.9,3.9,49,9.2,0.03
8718265742543|c15064||handful:25,pack:250|Pittige pepitamix gezouten|||594,24,15,5.4,7.7,47,6.6,0.62
8710400015253|c24001||piece:6,pack:400|Amandelspeculaas|||505.9,6.5,63,25,,25,15,0.5
8718906881464|=drink|m|glass:200|Biologische vlierbloesemsiroop (verdund)|||24,0,6.1,6.1,,0,0,0
8718906117204|c31074||square:5,pack:100|Biologische pure chocolade met hazelnoot|||590,8,46,43,,41,20,0.2
8719587293959|c24017||piece:20|Biscuits met 11% chocoladestukjes|||475,8,60,18,8,21,4,0.39
8710400059288|c24001||piece:15,pack:400|Brosse digestive|||485,6.5,66,16,3.2,21,1.8,0.19
2296852002974|=sweet||piece:80|Carrot cake|||311,2.6,52,36,1.2,10,2.9,
8718907959872|c31004||piece:6.3,pack:200|Melkchocolade hazelnoot|||591,7.9,48,44,3.7,40,23,0.1
8718907454742|c15047||tbsp:10,pack:180|Chiazaad (180 g)|||460,20,5,1,32,33,4,0.03
8718907028660|c18104|m|glass:200,bottle:1000|Chocolademelk|||76,3.6,8.1,7.7,0.8,3.1,1.8,0.1
8718907977531|s12637||handful:25,pack:300|Cocktail borrelnoten|||531,14,42,7.6,5.1,33,4.8,1.68
8718907384902|c18018|m|glass:250,bottle:1500|Cola regular|||25,0,6.1,6.1,0,0,0,0
8718907937801|=sweet||piece:40,pack:249|Custardcakeje|||415,4.7,57,34,0.4,17,5.2,0.47
8718265745490|c31005||piece:4,pack:100|Pure chocolade (47 g suiker)|||510,7,50,47,11,29,18,0
8718907057752|c7354||piece:11,pack:138|Dikke maïswafels met zeezout|||381,8.7,79,1.8,5.5,2.2,0.3,
8718907116251|s12637||handful:30,pack:150|Dry roasted pinda's|||596,25,14,5.8,8.4,47,7.5,1.68
8710400093466|=sweet||piece:30|Eierkoeken|||320,8.5,66,37,0.8,2,0.6,0.6
8718906757172|c24001||piece:36,pack:182|Fruitbiscuit yoghurt bosvruchten|||391,5.7,67,35,5.5,9.9,5.7,0.3
8718907081559|c7352||piece:6,pack:70|Gepofte wafels naturel|||390,10,84,0.3,6.7,1,0.2,1.3
8718907216098|c24684||piece:13,pack:400|Gesuikerde biscuits|||457,6.9,70,35,1.7,16,9.2,0.52
8718907384889|s14136|m|glass:250,bottle:1000|Ginger ale|||13,0,3.2,3,,0,0,0
8718907456876|=drink|m|bottle:125|Ginger power (shot)|||35,0.5,8.1,7.7,,0,0,0
8719587293911|c31106||bar:40,pack:200|Granolareep chocolade|||425,8.5,45,1.5,22,20,3.5,0.32
8718907093835|c4004||handful:30,pack:100|Groentechips zeezout bio|||470,6,43,23,12,28,3.5,0.8
8718265434356|c24655||piece:15,pack:300|Haverkoekjes|||471,8.5,63,22,6.1,19,8.4,0.8
8718907116275|c15002||handful:30,pack:250|Katjang pedis|||530,19,34,9.5,6.5,34,5,1.33
8710400653721|c38107||piece:7.5,pack:150|Kaasstengels|||506.7,13,57,1.4,4,24,15,2.13
8719587293928|c31106||bar:40,pack:200|Krokante haverreep cranberry|||413,8.7,44,1.5,23,18,2,0.3
8719587308295|c31106||piece:8,pack:144|Krokante haversnack|||449,20,32,2.5,20,23,5,0.63
8718265498754|c39200||pack:230|Luchtige chocolademousse|||175,5,23,21,2,6.5,4.5,0.1
8719587064917|=sweet||piece:39,pack:590|Luxe feeststol|||350,8.6,52,31,3.7,11,3.2,0.59
8718907227490|c7354||piece:26|Maiswafels (26 g)|||400,6.9,73.1,3.1,2.7,8.5,0.8,
8718907850094|c7354||piece:26|Maiswafels pizza & kruiden|||415,7.4,75,2.8,3.4,8.7,0.8,1.06
8710400306641|c2071|m|glass:200,bottle:1000|Mango-sinaasappelsap|||49,0.5,11,11,0.5,0.2,0.1,0
2278012003502|c24017||piece:15|Matcha cookie|||430,5.5,59,35,3,19,10,1.16
8718907766913|lbar||bar:55|Protein bar melkchocolade|||392,33,24,3.8,7.3,20,8.6,1.33
8718907766920|lbar||bar:55|Protein bar witte chocolade|||396.4,32,26,3.2,6.4,20,9.3,
8718907144308|c31004||piece:4,pack:100|Melkchocolade|||539,5.2,59,55,1.9,31,20,0.38
2273709002189|c23951||piece:90|Muffin vanille choco|||455,5.4,42,26,2,29,5.1,0.83
8718907565097|s12637||handful:30,pack:140|Notenmix Asian|||580,20,25,6.3,,43,6.5,1.06
8718907437912|c18022|m|cup:250|Kruidenthee ochtendmelange|||1,0,0.2,0.1,,0,0,0
8719587091654|c15026||handful:25,pack:200|Ongebrande pecannoten|||721,10,9.9,3.1,5.5,70,7.6,0
8718906775800|s12637||pack:25|Ongezouten notenmix|||677,20,6.2,3,9.2,62,7,0
8718907439602|c31060||handful:30|Panda's met fruitsmaak|||339,0.2,84,57,,0.2,0.2,0.1
8718906662858|c18004|m|cup:200|Perla koffie aroma (gezet)|||1.2,0.2,0.1,0.1,0,0,,0
8719587101773|c15025||tbsp:9,pack:100|Pijnboompitten|||653,12,8.6,0,11,61,9.4,0.18
8718907108416|c9230||portion:90,pack:270|Popcorn zout|||435,8.5,48,0.7,10,21,10,2
2266584001507|c23951||piece:58,pack:116|Portugese ster muffin|||481,6.7,48,24,0.8,29,2.8,0.98
8718907959810|lwpc||scoop:27,pack:324|Proteïnepoeder vanille|||403.7,78,3.2,0.2,2.8,8,,4.53
8718907859967|c7352||piece:10,pack:120|Rijstwafels groot|||380,8,79,4,1,3,1,0.01
8718907630481|c2071|m|bottle:330|Sap sinaasappel appel mango|||42,0.4,9.6,9.4,1,0,0,0
8710400293415|c39524||scoop:50,pack:300|Sorbetijs bosvruchten|||94,0,23.3,23,1.1,0,0,0
8710400406051|c39524||scoop:50,pack:300|Sorbetijs mango|||96,0.2,23,23,0.7,0.2,0,0
8719587349779|c15054||handful:30|Cashewnoten sourcream|||615.4,19,24,1.7,,49,,0.08
8718907627443|c24001||piece:25,pack:450|Speculaasbrokken amandel|||516,6.9,65,27,1.9,25,16,0.88
8718907384797|c18348|m|bottle:500|Sportdrank hypotoon blue|||20,0,5.1,5.1,,0,0,0
8719587332092|s12637||handful:25,pack:150|Notenmix Thai style sweet chili|||620,22,15,5.3,6.6,51,7.4,0.03
8718906692152|c39503||piece:72|Vanille-ijs|||344,5,31,29,1.1,22,14,0.5
8719587036754|c39515||portion:50,pack:250|Veganistisch vanille-ijs|||194,0.8,24,21,3.1,9.8,8.9,0.15
8718907993593|=drink|m|bottle:500|Vitamin drink granaatappel & framboos|||2,0,0.4,0.4,0,0,0,0
8718907993609|=drink|m|bottle:500|Vitamin drink limoen & lychee|||2,0,0.4,0.4,0,0,0,0
4056489547617|=sweet||piece:70|Vlugge Japie|||301,3.1,68.6,38.1,3.2,0.9,0.1,0.39
8710400653745|c38107||piece:7.5,pack:150|Zoute stengels|||494,10,57,1.4,3.5,23,15,2
8718906442627|c18154|m|glass:150|Zwarte thee earl grey|||1.3,0,0,,,0,,
`,
  'jumbo': `
8718452896431|=sweet||pack:330|100% appelstroop|||230,0.9,54.1,48.9,3.8,0.3,0,0.05
8718452896448|=sweet||pack:330|100% dadelstroop|||281,1.3,67.6,63.9,1.7,0.3,0,0.14
8718452567232|c15202||tbsp:15,pack:1000|100% pindakaas met stukjes|||602,26,12,5.5,9,48,7,0
8718452861309,8718452861224,8718452861231,8718452491643,8718452321223,8718452567225,8718452809356,8718452491650,8718452861255|c15202||tbsp:15,pack:350,big pack:600,biggest pack:1000|100% pindakaas naturel|||602,26,12,5.5,9,48,7,0
8718452850839|c30995||tbsp:15,pack:335|Aardbeien fruitspread|||108,0.5,24,24,1.7,0.3,0.1,0.01
8718452621033|c31089||tbsp:20|Agavesiroop|||307,0.5,75,75,,0.5,0.1,0.03
8718452980253|s12195||tbsp:18,tsp:7|Amandelpasta|||632,23.5,11.5,6.2,11.6,52.1,4.2,0.05
8718452304653|=sweet||pack:450|Appelstroop|||277,1.7,64,56,4,0.2,0.1,0.1
8726900035028|=bread||piece:28.8|BBQ linzenwafels|||409.7,25,44.8,1.7,11.5,11.8,1,1.16
8718452818402|=grain||portion:30,pack:350|Beertjes en ringen|||379,10.9,72.1,14.1,8.8,3.3,0.9,0.39
8718452617333|c7300||piece:9.6|Beschuit naturel|||396,13.7,68.9,8.8,2.1,6.9,2.5,0.71
8718452839759|c7410||piece:15|Biologisch knäckebröd sesam|||393,14,59,2.7,13,8.3,1.1,1.08
8718452584444|c7410||piece:16.7,pack:250|Biologisch volkoren knäckebröd|||365,11.8,68.5,3.2,12.9,2,0.3,0.8
8718452591077|c15202||tbsp:15|Biologische 100% pindakaas met stukjes|||588,25,8.3,3.3,11,48.1,8.8,0.03
8718452861354|c15202||tbsp:18,tsp:7,pack:350|Biologische 100% pindakaas naturel|||587,25,8.3,3.3,11,48,8.8,0.03
8718452909766|c31032||tbsp:20,tsp:8,pack:350|Biologische chocopasta hazelnoot|||571,5.6,52.4,49.6,4.7,36.6,6.3,0.07
8718452575077|c31032||tbsp:15,pack:350|Biologische chocopasta puur|||571,6.9,38.8,34.8,12.7,40.3,8.5,0.08
8718452138487|c31032||tbsp:20,tsp:8,pack:350|Biologische chocopasta puur (559 kcal)|||559,7.2,37.8,35,9.1,40.1,8.5,0.1
8718452575558|c32140||portion:40|Biologische havermout (Organic oatmeal)|||364,14.2,55,1.2,12.2,6.1,1,
8718452842230|c32140||portion:50,tbsp:10,pack:500|Biologische havermout Oats classic|||357,12,66,0,11,2.6,0.5,0
8718452877652|c31008||tbsp:15,pack:350|Biologische honing|||324,0.4,80.5,80.5,0,0,0,0
8718452877645|c31008||tsp:8,tbsp:22,pack:350|Biologische honing vloeibaar|||326,0.6,81.7,79.8,0,0,0,0.01
8718452178599|c7354||piece:6.9|Biologische maïswafels|||385,6.9,85.9,0.5,1.8,1.2,0.3,0.3
8718452138425|c15202||tbsp:15,pack:350|Biologische pindakaas met een snufje zeezout|||608,26.5,11.9,5.7,8.9,48.5,7.7,0.3
8718452573967|=sweet||portion:30,pack:330|Biologische rinse appelstroop|||265,0.7,66,58,2.8,0.1,0,0.05
8718452842223|c32140||portion:50,pack:500|Biologische volkoren havervlokken|||359,14,54,,,7,,
8718452842216|c32138||portion:30,pack:500|Biologische volkoren muesli met rozijnen|||344,9.7,67,20,8,2.4,0.4,0.03
8718452538355|c30995||tbsp:20,tsp:8,pack:290|Blauwe bes fruitspread|||113,0.5,25,25,2.4,0.3,0.1,0.1
8718452877690,8718452877683,8726900025210|c31008||tbsp:15|Bloemenhoning|||326.7,0.7,80.7,80.7,0,0,0,0
8718452142286,8718452587049,8726900020055|c31008||tbsp:18|Bloemenhoning (302 kcal)|||302,0.4,75,75,0,0,0,0
8718452811632|c7111||slice:35,pack:805|Boerenbrood volkoren tijger|||222,9.8,38.8,1.4,7.3,1.4,0.2,1
8718452839711|c7200||slice:51,pack:420|Boerenbrood wit tijger|||247.1,8.4,50.2,1.4,3.3,1,0.2,1.52
8718452635795|c7200||slice:35|Casinobrood wit|||252,8.6,50.6,1,1.5,1.4,0.2,1.05
8718452397594,8718452807352|=grain||portion:30,pack:500|Choco chips (ontbijtgranen)|||373,10,72,20,9,2.8,1.2,0.63
8718452807376|=grain||portion:40|Choco kussentjes|||446,7.1,66,19.6,6.1,15.7,,0.38
8718452927364|=grain||portion:30,pack:500|Choco rice|||376,10.2,75.6,16.9,7.1,2.1,0.8,0.18
8718452377343|c23850||piece:65,pack:455|Choco suikerwafels|||467,6.2,56.3,35.8,1.6,24.1,12.2,1
8718452720613|=sweet||pack:300|Chocoladevlokken melk|||504,6.4,63.3,60.6,1.8,24.6,15.9,
8718452802982|c32014||portion:40|Cornflakes|||375,7.8,83,5.9,3.8,0.5,0.1,0.88
8718452634583,8718452634576|c31008||tbsp:15,pack:350,big pack:450|Crème honing|||324,0.4,80.5,80.5,0,0,0,0
8726900010407|c32145||portion:30|Crunchy muesli cacao chunks|||430,9.9,44.2,2.2,22.1,18.8,4.5,0.09
8718452794546|c32145||portion:30,pack:425|Crunchy muesli Chocolicious|||433.3,8.1,62.7,19.9,9.9,14.3,3.7,
8718452802883|c32145||portion:30,pack:500|Crunchy muesli pure chocolade|||437,9.9,56.3,11.2,12.6,16.3,4.3,
8718452802920,8718452369966,8726900028242,8718452802876|c32145||portion:20,pack:900|Crunchy muesli vier noten|||446,10.9,53.3,7.5,12.4,18.3,1.8,0.01
8718452652440|c7354||piece:10,pack:120|Dikke maïswafels|||385,10.8,73.5,2.2,5.5,4.1,0.6,0.69
8718452834402,8718452923236,8718452923229,8718452834419|=sweet||tbsp:10,pack:380,big pack:600|Duo hagelslagmix|||450,3,76.3,69.3,3.3,14.1,8.2,0.01
8718452717088,8718452449910|c31032||tbsp:15,pack:750|Duopasta hazelnoot & wit|||567,2.4,60.2,57.8,1.7,34.8,5.8,0.05
8718452387182|c23850||piece:43,pack:260|Eierwafel|||472,7.8,51.4,34.4,1.7,25.8,11.6,0.75
8718452979714|c23850||piece:75,pack:300|Eierwafels met scharrelei|||481,8.1,49.4,32.1,1.1,27.6,8.8,0.95
8718452544660|c31024||tbsp:10|Extra jam abrikoos|||222,0.3,53.6,53.4,1,0.1,,
8718452811366|c31024||tbsp:15,pack:430|Extra jam bosvruchten|||224,0.5,53.6,53.6,1.6,0,,0.03
8718452811410|c31024||tbsp:15,pack:430|Extra jam framboos|||225,0.7,53.9,53.9,1.5,0.1,0.1,0.01
8718452513161|c31024||portion:25,pack:200|Extra jam kleintjes|||244,0.4,59.2,50,0.4,0.4,0.4,0
8718452880119|=bread||pack:200|Flatbreads briochestijl|||318,10.8,51.4,4.9,3.3,6.9,1.3,0.88
8718452633364|=bread||piece:50,pack:200|Flatbreads naturel|||287,8.2,50.4,2.2,3.7,5,0.6,2.15
8718452612536|s18973||piece:120,pack:240|Focaccia knoflook mozzarella|||324.2,9.7,41.5,,,12.5,,
8718452850853|c30995||tbsp:20,tsp:8,pack:335|Framboos fruitspread|||109,0.7,24,23,2.4,0.2,0.1,0.1
8718452811700,8718452538386|c30995||tbsp:15|Fruitspread aardbei-rabarber|||105,0.5,23,23,2.2,0.2,0.1,0.1
8718452538324|c30995||tbsp:15|Fruitspread abrikoos|||103,0.6,23,23,1.8,0.1,0.1,0.1
8718452635573|c32145||bowl:50,tbsp:12|Granola Chocolicious|||433.3,6.7,64.3,22.3,7.7,14.3,4,0
8718452927340|c32145||bowl:50,tbsp:12,pack:500|Granola haver, pitten & bessen|||440,11.8,59.9,14,8.2,15.2,2,0
8726900010377|c32145||bowl:50,tbsp:12,pack:325|Granola rood fruit|||410,11.6,49.3,6.3,20.1,14,1.8,0.02
8718452670499|c7111||slice:35|Grof volkorenbrood|||231.4,10.3,39.1,1.4,7.7,2,0.3,
8718452611416|=sweet||tbsp:10,pack:380|Hagel XXL melk & disco|||459,6,72.2,71.2,4.4,15.2,9.5,0.11
8718452611775|=sweet||pack:20|Hagel XXL puur|||455,5.2,70.6,68.5,6.7,15.4,9.4,0.21
8718452465422,8718452611737|=sweet||tbsp:20,pack:600|Hagelslag melk|||461,6.2,69,68,3.6,17,9.8,0.12
8718452227488,8718452611645,8718452923205,8718452611720|=sweet||tbsp:20,pack:380,big pack:600|Hagelslag puur|||441,5.1,68,65,6.6,15,8.9,0.1
8718452670512|c7111||slice:35,pack:400|Half volkorenbrood|||228.6,10.1,39.4,1.4,7.6,1.8,0.3,1
8718452887347,8718452240265|c32140||portion:40,pack:450,big pack:500|Havermout|||372.5,13.5,58.8,0.8,10,7,1.3,0.03
8718452240272|c32140||portion:40,pack:450|Havermout fijne vlokken|||370,13.2,59.5,0.8,9.8,6.8,1,0.25
8718452887330|c32140||portion:40,pack:500|Havermout fijne vlokken volkoren|||372.5,13.5,58.8,0.8,10,7,1.3,0.01
8718452410088|c32140||portion:45,pack:450|Havermout glutenvrij|Jumbo Lekker Vrij||365,14,56,1.5,11,7,1,
8718452803026|c32140||portion:27,pack:135|Havermout porties|||375,11,66.2,16.7,8.1,5.6,1,0.25
8718452927401|c32140||portion:40,pack:500|Havermout proteïne|||391,19.7,49.2,1,9.7,10.7,1.5,0.04
8718452575527|c32138||portion:30|Havermuesli vezelrijk|||363,10.5,57.8,20.9,8.2,8.1,1.1,
8718452838868|c31032||tbsp:10|Hazelnoot chocopasta|||548,5.3,54,53,2.6,34,7.1,0.1
8718452877713|c31008||tbsp:15|Honing|||324,0.4,80.5,80.5,0,0,0,0
8718452913589|=grain||portion:30,pack:500|Honing rings|||375,10.6,69.8,16.9,10.7,3.6,0.7,0.37
8718452689569|=grain||portion:30,pack:375|Honing rings (375 g)|||381,9.2,76.4,18,6.6,2.8,0.5,0.63
8718452652945|s18353||roll:55,pack:200|Italiaanse bollen|||269,8.1,48,2,2.4,4.4,0.8,2.5
8718452811359|c31024||tbsp:15,pack:430|Jam aardbeien|||219,0.3,53.1,52.9,1,0.1,0,0.01
8718452637362|s18353||piece:50,pack:200|Kaiserbroodjes|||260,8.3,52.8,3,2.4,1.2,0.5,1.03
8718452708802|=bread||piece:5.8,pack:70|Kikkererwtencrackers|||375,12.7,68.9,9.6,9.7,4,0.6,0.14
8718452924097|c7410||piece:16.6,pack:265|Knäckebröd pompoenpit|||403.6,13.4,68.3,1.4,5.5,7.6,1.1,0.81
8718452732319|c7410||piece:16.6|Knäckebröd pompoenpit met sesamzaad|||433,15,68,4.5,5.5,10,1.5,0.93
8718452617302,8718452215706|c7410||piece:15|Knäckebröd sesam|||417,12,67,1.3,6.9,9.7,1.1,0.68
8718452924134|c7410||piece:15,pack:375|Knäckebröd sesam (375 g)|||406.7,12.7,69.3,1.3,4.7,8,2,0.65
8718452215690,8718452732296|c7410||piece:15,pack:300|Knäckebröd volkoren met tarwebloem|||371,11,64,1.8,14,4.8,0.5,0.73
8718452924103|c7410||piece:10,pack:265|Knäckebröd zonnebloempit|||403,12.5,68.5,1.4,6.2,7.4,0.8,0.84
8718452786008|c32145||bowl:50,tbsp:12,pack:1000|Krokante muesli met rozijnen|||422,10.2,66.3,17,7.2,11.3,1.7,0.01
8718452617357,8718452838363|c7351||piece:8,pack:260|Luchtige crackers 3 granen|||361,9.2,69,3.8,11,2.9,0.4,1.23
8718452632527|c7351||piece:7.5,pack:250|Luchtige crackers naturel|||385,13,70,3.5,8.4,4,0.5,1.2
8718452834884|c7351||piece:7.5,pack:250|Luchtige crackers vezelrijk|||352,10,63,3.9,14,3.6,0.1,1.18
8718452377336|c23850||piece:55,pack:550|Luikse wafels|||450,6.3,53.7,24.1,1.5,23.3,12.3,0.92
8718452633395|c7180||piece:80,pack:400|Maaltijdpita's|||245,8.4,49,1.9,3,1,0.2,1
8718452916108|c7255||piece:56,pack:500|Meergranenbrood|||211,8.1,30.7,1.1,8.4,5,0.3,0.04
8718452594610|c7815||piece:80,pack:160|Meergranentortilla glutenvrij|||252,1.8,40.3,2.1,9.3,7.2,2.1,0.98
8718452393763|c7710||piece:35|Melkbroodjes|||340,8.8,57,15,,7.8,1.6,1.28
8718452687480|c7710||piece:35|Melkbroodjes met chocoladestukjes|||354.3,8.6,55.1,18.3,2.9,10,3.4,1.09
8718452205936|c7351||portion:31,pack:250|Mini crackers olijfolie en oregano|||438,10,72,2.1,3.2,12,2.2,2
8718452778201|c7710||piece:40|Mini roomboter rozijnenbollen|||298,8.4,54.4,25.8,2.7,4.6,2.6,
8718452810710|c32138||portion:30,pack:1000|Muesli|||366,10.1,58.3,19.7,9.7,8.1,1.3,0.07
8718452810703|c32138||portion:30,pack:1000|Muesli fruit|||356.9,10,61.6,19.4,10,5.3,1.8,0.08
8718452146499|c32138||bowl:60,tbsp:12|Muesli fruit & zaden|||363,7,62.9,27,,7.2,2.7,0.1
8718452824359|s12195||tbsp:18,tsp:7|Notenpasta|||619,24.3,13.3,,,50,,0.01
8718452530915|c7106||piece:55.6|Oberländer tarwe-roggebrood|||223,7.5,44,4.6,5.1,0.8,0.1,1.04
8718452581214,8718452581207|c23200||piece:25,pack:280,big pack:550|Ontbijtkoek|||292,2.7,66.5,38.2,4,0.8,0.1,0.82
8718452565474|c23200||bar:50|Ontbijtkoekreep minder suiker|||279,3.2,58.8,22.8,11.3,0.9,0.1,0.58
8718452803088|c32140||portion:40,pack:500|Ontbijtpap volkoren|||349,12.6,63,0.6,14.3,2,0.3,0.48
8718452844418|c23799||piece:75,pack:600|Pannenkoeken naturel|||238,5.4,27.6,4.4,1,11.5,1.6,0.65
8718452794348|c23799||piece:50|Pannenkoekenmix volkoren (bereid)|||153,7.6,21.8,1.6,7.3,3.5,0.6,4.36
8718452809448,8718452809431,8718452584468|c15202||tbsp:15,pack:600,big pack:825|Pindakaas|||655,23,12,4,5.5,56,8.5,0.55
8718452901739|c15202||tbsp:18,tsp:7,pack:290|Pindakaas (290 g)|||644,25,13,4.4,6.9,53,8,2.01
8718452861262|c15202||tbsp:18,tsp:7,pack:350|Pindakaas karamel zeezout|||593,22,22,16,6.1,45,6,0
8718452378173,8718452809462,8718452378210|c15202||tbsp:15,pack:350,big pack:600|Pindakaas naturel|||643,22.6,10.2,4.9,7.6,55.2,10.2,0.59
8718449009516,8718452378203|c15202||tbsp:15,pack:600|Pindakaas stukjes pinda|||624,21.4,18.2,9.6,6.1,50.4,8.8,0.6
8718452644803|c7255||piece:75,pack:300|Pistolet meerzaden|||261.7,8.7,43.6,2.7,5.7,3.6,0.9,1.87
8718452357062|c7710||piece:40|Reuze rozijnenbollen|||291,8.3,55.4,26.4,2.7,3.4,1.5,0.92
8718452648528,8718452644254|c7352||piece:6.5,pack:130|Rijstwafels|||384.6,8.7,77,0.6,3.7,3.2,0.7,1.3
8718452271597|c7352||piece:10,pack:125|Rijstwafels meergranen|||383,9,74.6,2.6,4.9,4.3,0.9,0.7
8718452938902|c7352||piece:50|Rijstwafels yoghurtsmaak|||494,5.5,67.3,34.7,,22.2,12.8,
8718452588480|=sweet||tbsp:15,pack:450|Rinse appelstroop|||272,1.9,66.8,59,3.4,0,0,0.16
8718452644742|c7615||piece:45,pack:180|Roomboter croissants|||414,9.6,45.4,5.5,2.2,21.1,14.3,1.1
8718452785278|=bread||piece:25|Roomboter pasteibakjes|||552,7.7,39.6,0.8,1.8,39.9,25.2,2.5
8718452994489|c7710||piece:65,pack:390|Rozijnen-krentenbollen|||272,7.5,54.1,24,2.8,2.2,0.9,0.98
8718452966479|s18353||piece:70,pack:700|Schnittbroodjes wit|||247,8.3,49.9,0.4,2.9,0.9,0.5,1.08
8718452548453|c38107||piece:6,pack:125|Soepstengels met zout|||414,11.9,70.6,2.8,2.8,8.7,1.3,2.95
8718452548446|c38107||piece:6.3,pack:125|Soepstengels naturel|||404,12.1,73.3,1.5,2.5,6.4,1,1.25
8718452347056,8718452802975|=grain||pack:300|Special flakes chocolade|||398,9.5,71,10,7.4,7.4,4.1,0.93
8718452347049|=grain||portion:30,pack:350|Special flakes naturel|||363,9.6,76,1.3,7.2,1.7,0.3,1.15
8718452347063|=grain||portion:30,pack:400|Special flakes rode vruchten|||366,9.7,76,3.8,8.3,1.4,0.2,1.1
8718452776115,8718452971138|=sweet||tbsp:20,pack:400|Speculoospasta|||586.7,3.3,54.6,31.1,1.2,39.5,7.2,0
8718452673469|=sweet||tbsp:15,pack:400|Speculoospasta (580 kcal)|||580,3.4,58.2,34.2,0.8,36.8,7.5,0.49
8718452971435|=sweet||tbsp:15|Speculoospasta crunchy|||580,3.7,55.4,29.2,1.3,37.9,7.6,0.48
8718452916115|c7255||slice:37,pack:300|Speltbrood|||237,13.5,28.5,,,6.4,,
8718452816002|c7351||piece:25,pack:200|Stevige crackers volkoren|||438,15.5,43.8,1.2,12.8,19.4,3.6,0
8718452860708|c7813||piece:11.3,pack:135|Taco shells|||461,6.5,61.2,0.8,5,20,2.4,0.88
8718452860913|c7815||piece:62|Tomatentortilla|||285,10,47,1.6,,5,1.4,0.74
8718452726875,8718452336890|c7815||piece:40,pack:320|Tortilla naturel|||302.5,9,53,1.5,4.5,5,1,0.79
8718452726820,8718452726851|c7815||piece:61.7,pack:370,big pack:740|Tortilla naturel XL|||301.5,9.1,53,1.5,4.4,4.9,1,0.79
8718452792368|c7200||slice:35,pack:385|Tostibrood|||254,8.1,51.4,2,2.3,1.2,0.4,1.07
8718452838103|c7410||piece:15,pack:375|Volkoren knäckebröd|||394,14,65,3.2,12,6,0.7,0.71
8718452924127|c7410||piece:15,pack:375|Volkoren knäckebröd (373 kcal)|||373.3,14.8,63.6,2,15.8,4,1.7,2.4
8726900010544|c7815||piece:61.7|Volkoren tarwetortilla's|||282,9.2,46,1.5,6.2,5.4,1.2,0.5
8718452336845|c7815||piece:40,pack:320|Volkoren tortilla|||290,9.3,46.5,2.5,8,5.5,1,1.2
8718452336913|c7815||piece:61|Volkoren tortilla XL|||291.8,9.2,47,2.5,8,5.6,1,1.21
8718452726868|c7815||piece:40,pack:320|Volkoren tortillawraps|||280,9.5,46,1.4,7.9,4.7,1,0.67
8718452726844|c7815||piece:61.7,pack:370|Volkoren tortillawraps XL|||280.4,9.5,46,1.4,7.9,4.7,0.1,0.67
8717228612299|c7111||slice:35|Volkorenbrood|||234.3,11.1,37.1,1.7,7.1,3.1,0.6,0.45
8718452647460|c7255||piece:90,pack:180|Voorgebakken meergranenbroodjes|||335,13.6,44,2.3,7.2,10,1.5,1.02
8718452991754|=bread||portion:50|Voorgebakken witte platte tarwebroden|||283,10.6,41.8,3.2,6.3,6.8,1.3,1.27
8718452654338|c7200||piece:60|Wit tarwebrood|||252,8.1,50.8,3.9,3.1,1.1,0.1,0.5
8718452838820|c31032||tbsp:20,tsp:8,pack:400|Witte chocopasta|||570,3.5,58,,,36,,
8718452875436|c28902||slice:7,pack:140|Achterham|||101,19,1.2,0.1,,2.2,0.9,1.59
8718452711222|=dairy||portion:150,pack:400|Amandel variatie op yoghurt|||68,0.7,8,1.1,0.3,3.6,2,0.97
8718452475919,8718452876297|lalm|m|glass:250,pack:1000|Amandeldrink naturel|||24,0.5,2.9,2.9,0.1,1.1,0.1,0.38
8718452876259|lalm|m|glass:250,pack:1000|Amandeldrink ongezoet|||13,0.5,0.2,0.2,0.1,1.1,0.1,0.14
8718452576227|c22000||medium:50,large:60|Biologische eieren|||135,12.3,0.2,0.2,0,9.5,3,0.4
8718452874286|c16591||tsp:5,thin spread:7,pack:250|Biologische halvarine|||362,0,0.1,0.1,0.7,40,11,0.3
8718452675746|c19644||portion:150,pack:500|Biologische magere kwark|||55.3,9.5,3.5,3.5,0,0.1,0.1,0.11
8718452874323|c6256||portion:125,pack:180|Biologische runderburgers|||239,16.1,1.4,0.1,,18.7,7.8,1.18
8718452146833|c19023|m|glass:250,splash:30,pack:1000|Biologische volle melk lang houdbaar|||62.7,3.3,4.5,4.5,0,3.5,2.2,0.1
8718452362691|c19593||portion:150,pack:500|Biologische volle yoghurt Biogarde|||60,3.5,3.5,3.5,0,3.5,2.5,0.1
8718452797738|c19590||portion:30,pack:125|Burrata|||216,12,1.6,1,0,18,11,0.69
8718452623884|c12300||slice:18,pack:150|Cheddar kaas (267 kcal)|||267,16.5,3,3,0,21,15.4,2.77
8718452299652|c18104|m|glass:200,big bottle:1000|Chocolademelk|||88,3.5,11.4,11.4,0.7,3,1.7,0.1
8718452299676|c18104|m|glass:200,big bottle:1000|Chocolademelk (49 kcal)|||49,3.6,4.7,4.7,0.4,1.7,1,0.1
8718452581580|c10007||portion:100,piece:10,pack:450|Cocktailgarnalen (diepvries)|||62,14,0,0,0,0.7,0.1,0.79
8718452858088|fchickenort||piece:160,pack:250|Cordon bleu|||218,10.9,12.5,0.8,2,13.4,2.2,1.16
8718452538553,8718452831623|s01012||tbsp:20,pack:200|Cottage cheese|||93,11.8,3,3,0,3.5,2.2,0.59
8718452831616|s01016||portion:60,pack:200|Cottage cheese light|||71,12.7,4,4,0,0.3,0.2,0.6
8718452720224|c39229|m|portion:150,pack:1000|Dubbelvla chocolade-vanille|||94,2.5,14.5,10.6,0.2,2.8,1.9,0.12
8718452253272|c20914||portion:50,pack:250|Fijn gekruide balletjes|Jumbo Veggie Chef||167,17.6,12.3,1.3,4.2,4.3,0.6,1.5
8718452513659|c19644||portion:150,pack:500|Franse kwark halfvol|||81,7.4,4.7,4.7,0,3.2,2.2,0
8718452979462,8718452513666,8718452979509,8718452286102|c19644||portion:150,pack:500,big pack:1000|Franse kwark mager|||59,9,4.4,4.4,0.5,0.5,0.2,0.11
8718452513642,8718452979486|c19644||portion:150,pack:500|Franse kwark vol|||127,7.1,4.4,4.4,0.5,8.6,5.8,0.11
8718452709076|c12805||pack:190|Geitenkaas 50+ jong belegen|||399,23.4,0,0,0,33.5,24.4,1.77
8718452575442|c12805||tbsp:20,pack:180|Geitenkaas ongesneden naturel|||295,16.3,1.7,1.7,0,24.8,17.6,1.3
8718452575411|c12805||tbsp:18,pack:125|Geitenkaas schijfjes honing|||285,16,8,,,21,,
8718452888542|c22010||medium:50,large:60|Gekookte gekleurde eieren|||128,12.3,0,0,0,8.8,2.9,0.37
8718452995295|c30789||slice:20,pack:500|Gekookte worst|||253,13.2,4,0.2,0.6,20.3,8.1,2.07
8718452798810|s05332||portion:125,pack:300|Gekruid kipgehakt|||165,17.2,1.1,0,0,9.9,3.4,0
8717228611360|c12726||tbsp:20|Geraspte cheddarkaas 50+|||389,25,1.8,0,0,31,23,1.97
8718452695270|c12736||portion:75,pack:175|Geraspte kaas|||405,25,2,,,33,21,
8718452695249|c12736||tbsp:20,pack:175|Geraspte kaas jong|||370,23,2,0,0,30,19,1.7
8718452183869|c19590||tbsp:20,pack:150|Geraspte mozzarella|||291,24.3,2.6,0,0,20.4,14.1,1.17
8718452922970|c28963||slice:15,pack:120|Gerookte kipfiletreepjes|||99,21,0.1,0,0,1.6,0.5,1.72
8718452837175|c26037||slice:25,pack:200|Gerookte zalm|||198,22,1.6,0,0,11.3,2,2.46
8718452660339|c26037||slice:25|Gerookte zalm (231 kcal)|||231,20.3,0.5,0.5,1.6,15.9,2.2,2.15
8718452849369|c16400||tsp:5,tbsp:12|Gezouten roomboter|||739,1,1,0.8,0,81.2,57.4,0.98
8718452708963|c12736||slice:20,pack:190|Gouda Holland|||377,23,0,0,0,31,22,1.7
8710477001272,8718452695126|c12736||slice:30,pack:400,big pack:1000|Goudse kaas 48+ jong|||377,23,0,0,0,31,22,1.67
8718452695058|c12736||slice:33,pack:400|Goudse kaas 48+ jong (400 g)|||359,23,0,,,29,21,2.07
8710477001241,8718452695089|c12736||slice:33,pack:400|Goudse kaas 48+ jong belegen|||368,23,0,0,0,30,21,2.16
8718452695065|c12736||slice:20,pack:250|Goudse kaas 48+ pittig|||389,24,1.8,,,31,22,
8718452597529|s01256||portion:150,pack:1000|Griekse stijl yoghurt 0% vet|||43,6,4,4,0,0.1,0.1,0.13
8718452635207|c19587||pack:100|Griekse stijl yoghurt vanille|||136.7,2.6,12.3,11.7,1.2,8.2,5.7,0.1
8718452528615|c19860||pack:150|Griekse yoghurt|||123,4,4.2,4.2,0.2,10,6.9,0.01
8718452720354,8718452461387|=dairy|m|pack:465|Halfvolle koffiemelk|||118,7.4,12.5,12.5,0,4.3,2.9,0.3
8718452136261,8717228611803,8718452645213,8718452647613,8718452754038,8718449005167|c19041|m|glass:125,pack:1000,big pack:1500|Halfvolle melk|||46,3.2,4.7,4.7,0,1.6,0.9,0.1
8718452879588|c16591||tsp:3,pack:500|Halvarine|||353,0,0.6,0,0,39,11,0.3
8718452697069|c16591||tsp:5,pack:500|Halvarine bewust|||347,0.1,1.1,0,0,38,11.4,0.21
8718452697038|c16591||tsp:5,pack:500|Halvarine bewust light|||271,0,0.2,0.2,0.4,30,5.8,0.01
8718452468034|c16591||tsp:5,pack:500|Halvarine goed begin|||347,0.1,1.1,0,0,38,11.4,0.21
8718452538621|c18899|m|glass:250,pack:1000|Haverdrink|||47,0.3,7.4,3.5,0.7,1.6,0.2,
8718452718153|lpud||portion:200|High protein pudding|||86,10,6.1,4.9,0.9,1.5,1,0
8718452838042|lpud||pack:200|High protein pudding karamel|||87.5,10,9.1,6.9,1.4,0.9,0.6,0.17
8718452629251|c19041|m|glass:250,pack:1000|Houdbare halfvolle melk|||46,3.4,4.6,4.6,0,1.5,1,0.1
8718452320530|c19060|m|glass:250,pack:1000|Houdbare lactosevrije halfvolle melk|||46,3.3,4.7,4.7,0,1.6,0.9,0.1
8718452136254|c19023|m|glass:200,pack:1000|Houdbare volle melk|||64,3.2,4.7,4.7,0,3.6,2.1,0.25
8718452929092|c25621||tbsp:15,pack:200|Houmous gegrilde paprika|||241,6.8,8.3,1.1,5.6,18.6,1.9,1.13
8718452549986|c25621||tbsp:15,pack:200|Houmous naturel|||296,6.1,6.9,0.5,6.6,25.6,2.6,1.03
8718452941827|c25621||tbsp:10,pack:200|Houmous zongedroogde tomaat|||199,5.7,9.1,1.7,4.1,14.5,1.6,0.54
8718452854448|c25621||tbsp:25,pack:200|Hummus|||228,6.2,7.7,0.8,7.1,17.6,1.9,1
8718452854455|c25621||tbsp:25,pack:200|Hummus pikant|||197,5.8,7.9,0.8,4.5,14.5,1.7,1.07
8718452695225|c12736||slice:30,pack:300|Kaas 30+|||288,30,0,,,18,13,1.57
8718452695379,8718452709007|c12736||slice:48,pack:190,big pack:430|Kaas 30+ belegen|||301,31,0,0,0,19,13,1.6
8718452695256,8718452708987|c12736||slice:30,pack:190,big pack:400|Kaas 48+ belegen|||403,25,0,0,0,33,23,1.87
8718452695119|c12736||slice:20,pack:400|Kaas 48+ jong belegen|||390,24,0,,0,32,23,1.77
8718452760916|c12736||piece:20,pack:160|Kaasstrips|||295,26.7,0.5,0.5,,20.8,14.1,1.5
8718452842155|c28964||slice:12.5,pack:100|Kalkoenfilet (vleeswaren)|||87,18.9,0.5,0.5,0.1,1,0.3,1.54
8718452305759|s01088|m|glass:200,pack:1000|Karnemelk|||24,2.6,3.2,3.2,0,0.1,0.1,0.1
8718452754007|s01088|m|glass:250|Karnemelk (31 kcal)|||31,3,3.6,3.6,0,0.5,0.4,0.09
8718452690725|lkef|m|bottle:500|Kefir blauwe bes|||62,3.2,8.6,8.6,,1.6,1.1,
8718452925476|lkef|m|glass:250,pack:1000|Kefir naturel|||44,3.6,3.9,3.9,0,1.6,1.1,0
8718452775286|=meat||portion:125|Kip tuinkruiden|||141,17.2,3.7,1.9,0.2,6.3,2,1.65
8718452630370|c28963||slice:15,pack:135|Kipfilet flakes BBQ|||109,23.2,0.3,0.1,0.3,1.6,0.6,1.21
8718452630387|c28963||pack:135|Kipfilet plakjes|||110,23.2,0.7,0.4,0.3,1.5,0.6,
8710939006449|c28963||slice:15,pack:175|Kipfilet plakken|||112,18,4.6,0,0,2.4,0.9,1.9
8718452685400|c30131||piece:50,pack:320|Kipknakworst|||258,14.6,2.4,0.3,0.3,21,8.2,2.75
8718452684793|s05058||portion:125,pack:250|Kipschnitzel XXL|||242,14,17,1,0.5,13,2.1,2.2
8718452648597|c30134||piece:20|Knakworst|||163,12.2,3,0.3,0,11,4.1,1.57
8718452491384|=dairy||pack:400|Koffiecreamer|||559,2.1,59,9.5,0,35,32,1
8718452878437|=dairy||pack:400|Kokos variatie op yoghurt vanille|||138,1,9.5,6.3,0.7,10.5,9.6,0.03
8718452709014|c12736||portion:31.7,pack:190|Komijnekaas jong|||392,24.7,0.3,0,0,32,23,1.77
8718452237869|lcr18|m|splash:10,pack:250|Kookroom 20% vet|||207,2.6,4,4,0.4,20,13.6,0.1
8718452650040|c26030||portion:125,pack:250|Lekkerbek|||197,7.4,16.7,0.9,0.7,11,1.3,1.4
8718452912636|c20914||piece:90,pack:200|Linzenburger|||181,8.5,16.1,,,7.8,,
8718452454129|c19535|m|glass:250,pack:1000|Magere drinkyoghurt limoen|||32,3.1,4.1,3.6,0,0,0,0.11
8718452908400|lskf||portion:150,pack:500|Magere kwark aardbei framboos|||55.3,7.2,5.8,4.7,0.2,0,0,0.1
8718452605224|lskf||portion:150,pack:500|Magere kwark met yoghurt blauwe bes|||42,6,4.5,2.9,0.3,0,0,0.09
8718452908394|lskf||portion:125,pack:500|Magere kwark met yoghurt vanille|||55,8.1,4.8,4.5,0.5,0,0,0.1
8718452637454,8718452637485|c19590||tbsp:20,pack:125,big pack:250|Mozzarella|||216,17,1,1,0,16,11,0.7
8718452637478|c19590||pack:250|Mozzarella di bufala Campana|||262,13,0.7,0.7,,23,16,
8718452637461|c19590||tbsp:9,pack:210|Mozzarella mini's|||216,17,1,1,0,16,11,0.69
8718452671311|c26037||slice:25|Noorse gerookte zalm|||187,22,0.5,0.5,0.5,11,3.9,2.5
8718452671304|c26037||pack:100|Noorse zalm houtgerookt|||201,19.7,0.1,0.1,0,13.5,2,2.46
8718452712311|c18899|m|glass:250|Oats (haverdrink)|||52,0.9,7.6,3.5,0.6,1.8,0.2,0.08
8718452565412,8718452876327|c18899|m|splash:90,pack:1000|Oats barista (haverdrink)|||51,1.4,7.7,2.3,0.4,1.5,0.2,0.12
8718452876341|c18899|m|glass:250,pack:1000|Oats ongezoet (haverdrink)|||29,0.9,3.7,0.3,1,1,0.1,0.1
8718452708970|c12736||portion:32,pack:190|Oude kaas|||416,26,0,0,0,34,24,1.9
8718452637447|c12120||tbsp:8,portion:20,pack:125|Parmigiano Reggiano flakes|||402,32,0,0,0,30,20,1.57
8718452432158|c30315||slice:6,pack:250|Pittige chorizo|||477,22,0.5,0.5,0,43,15.9,2.9
8718452832385|=dairy||slice:25,pack:200|Plantaardig alternatief voor Goudse kaas|||268,0.3,18.5,0.2,0.2,21.4,18.7,0.01
8718452888382|c20914||portion:100,pack:200|Plantaardige nuggets krokant|||221,7.5,18,1.2,5.4,12,1.5,1.1
8718452600007|=dairy||pack:200|Plantaardige plakken (kaasalternatief)|||259,0.3,18.2,0.6,0.6,20.4,18.5,1.88
8718452718146|lpud||portion:200|Protein pudding karamel|||76,10,5.6,4.5,,1.5,1,
8718452914289|lskf||portion:150,pack:450|Romige kwark vanille|||106,6.8,13,12,0.5,2.6,1.8,0.1
8718452401895,8718452849352,8718452401918|c16400||tbsp:10,pack:400|Roomboter ongezouten|||744,0.6,1,1,0,82,56.6,0.03
8718452860302|c6256||portion:110,pack:440|Runderburger|||235,14.5,2.2,0.1,0.3,18.6,8.4,1.11
8718452849505|c6256||portion:250,pack:1000|Rundergehakt|||244,16.9,0,0,0,19.6,9.5,0
8710946477522,8710946479250|c22000||medium:50,large:60|Scharreleieren|||148,12.7,0.5,0.2,0,10,3.2,0.3
8718452698011|c22000||medium:50,large:60|Scharreleieren L-XL|||132,12.3,0.2,0.2,0,9.1,3.4,0.38
8718452802036|c22000||medium:50,large:60|Scharreleieren M/L|||132,12.3,0.2,0.2,,9.1,3.4,0.95
8718452969340,8718452710836|c28963||slice:10,pack:100,big pack:120|Scharrelkipfilet gerookt|||124,16,5,1.5,0,4.4,1.4,1.82
8718452875474,8718452564002|c28963||slice:13,pack:135|Scharrelkipfilet plakken|||143,20,4.5,2,0,5,2,2.21
8718452688456|c36017||handful:30,pack:600|Scharrelkipfiletblokjes|||106,24.7,0,0,0,0.8,0.4,0
8718452825653|lsky||portion:150,pack:1000|Skyr naturel|||61.3,11,4,4,0,0.2,0.1,0.1
8718452635191|lskf||portion:150,pack:500|Skyr vanille|||73,9.5,8.3,7.6,0,0.3,0.2,0.1
8718452875528|c28902||slice:20,pack:140|Slagersachterham|||123,18.5,2.2,2.2,,4.5,1.7,
8718449092709|c19417||tbsp:10,pack:250|Slagroom gezoet|||305,2.3,11,11,0,28,,0.08
8711715877178|c19417||tbsp:10,pack:250|Slagroom gezoet (348 kcal)|||348,2.1,13,13,0,32,23,0.08
8718452697045|c16400||tsp:3,pack:250|Smeerbare roomboter|||631,0.1,0.1,0.1,0,70,27.8,0.2
8718452731107|c12303||tbsp:15,pack:200|Smeerkaas (135 kcal)|||135,16.9,1.5,1.5,4.8,5.7,3.9,1.6
8718452443314|c12303||slice:15,pack:200|Smeerkaas light 20+|||144,17,2.8,2.8,0,7.2,5,2
8718452731077,8726900019196|c12303||slice:12,pack:200|Smeerkaas naturel 48+|||250,13,2.2,2.2,0,21,14.7,2.1
8718452876334|c18901|m|glass:250,splash:30|Soja barista opschuimbaar|||33,3.2,1.1,0.5,,1.7,0.3,0.1
8718452750221,8718452878376,8718452541812|c19694||portion:150,pack:500|Soja variatie op yoghurt ongezoet|||46,4.2,1.8,0,0.6,2.3,0.4,0.18
8718452878413|c19694||portion:150,pack:500|Soja variatie op yoghurt vanille|||76,3.7,10.8,9.1,0.6,1.9,0.3,0.14
8718452475896,8718452132249,8718452876280|c18901|m|glass:200,pack:1000|Sojadrink naturel|||38,3,2.6,2.1,0.5,1.6,0.2,0.08
8718452876273,8718452475902,8718452132256|c18901|m|glass:250,pack:1000|Sojadrink ongezoet|||34,3.3,1.2,0.5,0.4,1.7,0.3,0.07
8718452540693|c26046||portion:50|Surimi sticks|||118,6.6,17,5.4,0,2.9,0.3,1.98
8718452550081|c25621||tbsp:25,pack:210|Trio houmous|||309,6.5,20.3,1.7,4.1,21.5,2.6,0.74
8718452705504|c20914||portion:100,pack:200|Vegan balletjes|||110,11.6,5.5,1.9,4.6,3.6,0.6,1.05
8718452694914|c20917||portion:100|Vegan tempeh|||180,22,5,0.5,0.2,8,1,
8718452383184|c20914||portion:20,pack:240|Vegetarische ovenkipvarianten|Jumbo Veggie Chef||259,6.9,22.3,1.1,3.4,15,1.3,1.67
8718452490547|s01053|m|splash:10,pack:500|Verse slagroom|||336,2.2,3.1,3.1,,35,20.6,0.09
8718452691432|c26028||piece:30|Vissticks|||181,12,15,1,0.9,7.9,1.1,0.92
8718452348060|c39229||pack:200|Vlaflip|||88,3.9,11.6,11,0.2,2.9,1,0.11
8718452645220,8718452629244,8718452753420|c19023|m|glass:250,pack:1000|Volle melk|||65,3.6,4.6,4.6,0,3.6,2.4,0.13
8718452752799|c19023|m|glass:250,pack:1000|Volle melk van Boer Kees|||75,4.2,4.5,4.5,,4.5,3.4,0
8718452581269|c26036||portion:125,pack:250|Wilde zalmfilet (diepvries)|||99,19,0,0,0,2.5,0.6,0.25
8718452684373|c22000||medium:50,large:60|Witte eieren|||136,12.3,0.2,0.2,,9.5,3,
8718452949441|c12060||tbsp:25,pack:250|Witte kaas 45+, gerijpt in pekel|||263,17,0.7,0.7,0,21,13.9,2.85
8718452864942|c22000||medium:50,large:60|Witte vrije-uitloopeieren|||132.8,12.8,0.2,0.2,0,9.1,3.4,0.38
8718452325375|c19587||pack:200|Yoghurt met vanillesmaak|||84,4.1,10.1,9.6,0,3.1,2,0.14
8718452252138|c19587||pack:200|Yoghurtje fruit met aardbeien|||89,3.9,11.9,11.3,0.3,2.8,1.8,0.1
8718452979387,8718452978700,8718452979424|c26036||portion:115,pack:230|Zalmfilet|||221.7,18,0,0,0,16.7,2.7,0
8718452446124|c16400||tbsp:10|Zeezoutboter|||730,0.4,0.9,0.8,0.8,80.5,49,0.79
8718452839599,8718452454785|c12068||tbsp:25,pack:200|Zuivelspread bieslook|||178,7.4,4.5,3.4,0.4,14.2,9,1.3
8718375477656|c12068||tbsp:20,pack:200|Zuivelspread licht|||177,7.4,4.6,3.4,0,14,8.9,1.3
8718452839551,8718452839568|c12068||tbsp:15,pack:200,big pack:300|Zuivelspread naturel|||190,7.8,3.3,3.3,0,16,10.2,0
8718452454808|c12068||tbsp:20|Zuivelspread naturel (252 kcal)|||252,4.5,3,3,,24.5,15.6,
8718452973378|c4025||portion:200,pack:600|Aardappelpartjes kruidenbotersmaak|||80,1.9,17,0.5,2.3,0.1,0,0.4
8718452456963|c13014||portion:90,pack:400|Aardbeien|||32,0.7,7.7,5.4,2,0.3,0,0.01
8718452723751|c15000||handful:25,pack:150|Amandelen met rooksmaak|||667,21,21,4.9,11,53,4.1,0.79
8718452646036|c13187||portion:125,pack:710|Appelmoes|||62,1.2,14,12,0.6,0,0,0
8718452372836|c13187||portion:125,pack:350|Appelmoes zonder toevoegingen|||54,0.3,12,12,1.5,0,0,0
8718452704897|s04042|m|tbsp:10,pack:1000|Arachideolie|||828,0,0,0,0,92,15,0
8718452407613|c11004||piece:30,pack:670|Augurken middel zoetzuur|||34,1.1,6,5,1.5,0,0,0.8
8718452407606|c11004||piece:30,pack:370|Augurken zuur fijn|||19,1.1,2,1,1.5,0,0,0.9
8718452407637|c11004||portion:10,pack:330|Augurkplakjes zoetzuur|||40,0.3,8.5,8.5,0.3,0.1,0.1,0.8
8718452818303|c20274||portion:225,pack:450|Bamigroente|||32.7,2,4,3.1,2.5,0.5,,0.03
8718452893065|=dish||pack:115|Bapao rundvlees|||239,8.3,37,,1.8,5.9,1.1,
8718452474370,8718452306640|c9119||portion:60,pack:1000|Basmatirijst|||355,8.8,78,0,1.6,0.5,0.1,0.01
8718452492770|c32140||portion:50,tbsp:10,pack:400|Biologisch havermeel|||375,11,66,0.4,5,6.3,1.2,0
8718452830244|c20587||portion:240|Biologische bruine linzen|||94,7.5,13.5,0.1,3.3,0.4,0,0
8718452617784|c13011||portion:20,pack:500|Biologische dadels|||310,2,73,70,7.5,0,0.1,0.03
8718452514441|=legume||pack:275|Biologische erwtencouscous|||354,22,54,2.9,16,2,0.7,0.1
8718452107476|c20003||portion:150|Biologische gekookte bietjes|||30,1.2,4.6,4.6,2.9,0.1,0,0.16
8718452558735|c13033||piece:4|Biologische groene olijven zonder pit|||137,0.9,0.5,0.5,3.9,13.7,2.3,2.08
8718452593330|c16050||tbsp:15,pack:500|Biologische kokosolie|||828,0,0,0,0,92,83.7,0.01
8718452558643|c18041||tbsp:15|Biologische light kokosmelk|||60,0.5,0.9,0.9,0,6,5.7,0.01
8718452889068|c20066||portion:285,pack:330|Biologische maïs|||107,3.9,19.4,7.5,1.2,1.3,0.2,0.2
8718452838394|c17270|m|tbsp:10,tsp:5,pack:1000|Biologische olijfolie extra vierge|||823,0,0,0,0,91.4,13.9,0
8718452814633|c25903|m|bowl:300,pack:570|Biologische romige aspergesoep|||63,1,5.3,1.3,0.5,4.1,1.6,0.68
8718452810093|=veg||portion:225|Biologische spinazie à la crème|||45,2,2.4,1,1.9,2.6,0.7,0.63
8718452550227|c9436||tbsp:12,cup:150,pack:1000|Biologische tarwebloem|||349,11,72,1.1,3.5,1.1,0.2,0.01
8718452504527|c20137||handful:30,pack:400|Biologische tomatenblokjes|||23,1.3,3.1,2.7,1.2,0.2,,0.02
8718452800131|c13028||handful:60,pack:750|Blauwe bessen (diepvries)|||52,0.7,11,10,2.4,0,0,0.01
8718452550678|=sweet||tbsp:15,pack:150|Cacaonibs|||567,12.2,5.5,0.5,18.5,51,32,0.04
8718452739707|c15054||handful:30|Cashewnoten gebakken en gezouten|||617,19,22.2,6,3.8,49.4,9.3,0.67
8718452756650|c15054||handful:25,pack:500|Cashewnoten gezouten|||613,20.8,20.4,4.9,5.2,49,20.4,0.02
8718452756629|c15054||handful:25,pack:200|Cashewnoten ongezouten|||622,21.5,22.9,3.1,3.6,48.6,8.2,0.02
8718452510757|c15054||handful:30,pack:200|Cashewnoten ongezouten (624 kcal)|||624,20.7,17.5,6.3,6.9,50.8,8.9,0.03
8718452550654|c15047||tbsp:15,pack:210|Chiazaad|||466,20.3,4.9,0.7,32.1,33.4,4,0.01
8718452617821|c15047||tbsp:12|Chiazaad (454 kcal)|||454,16.5,7.7,,34.4,30.7,3.3,0.04
8718452723652|c15048||handful:25,pack:200|Cranberry-notenmix ongezouten|||584,15.2,22.6,17,6.1,46.9,4.8,0.05
8718452488568|c13011||portion:7,pack:225|Dadels|||283,1.8,64.7,64.7,7.3,0.3,0.1,0.04
8718452863402|=sauce||tbsp:20,pack:195|Dip & smeer|||455,0.4,8.8,7.2,0.8,46.2,3.9,0.03
8718452605309|=sauce||tbsp:15,pack:300|Dipsaus hot|||39,1,8,3.8,1,0.1,0.1,0.08
8711715881939|c13395||handful:100,pack:500|Druiven pitloos|||76,0.5,17,16,1.4,0.4,0.1,0.01
8718452815111|s11212||portion:200,pack:450|Edamame boontjes gepeld|||138,12,3.3,1.5,9.3,6.6,1.1,0
8718452272235|c9821||portion:25|Eiermie|||376,12,74.6,2.6,3.2,2.4,0.8,0.08
8718452757787|=dish||pack:150|Eiersalade|||205,2.5,2.8,2.6,0.2,20.8,2.7,0.3
8718452764761|c20326||portion:100,tbsp:15,pack:180|Extra fijne doperwten en wortelen|||50,2.3,8.1,2.9,3.7,0.1,0,0
8718452295074|c4030||portion:150|Friet|||126,2.3,21,0.4,,3.1,,
8718452659340|c11079|m|tbsp:15,pack:1000|Fritessaus (mayo)|||298,0.4,14.7,10.5,0.3,26.6,1.9,1.6
8718452542482|c13187||tbsp:15,pack:90|Fruithapje|||66,0,16,12.7,1,0,0,0.03
8718452563715|=veg||portion:5,pack:150|Gebakken uitjes|||590,6,40,9,5,44,21,1.2
8718452870745|c15034||tbsp:10,pack:500|Gebroken lijnzaad|||477,19,13,0,34.8,31,2.9,0.07
8718452469352|c13178||tbsp:12,pack:200|Gedroogde cranberry's|||343,0.2,82.1,71.3,5.1,0.3,0.1,0.02
8718452469345|c13042||piece:9|Gedroogde pruimen zonder pit|||222,2,45,45,16.1,0,0,0.03
8718452940271|c20535||portion:60,tbsp:15,pack:500|Gedroogde rode linzen|||306,21,43,1,18,1.5,0.3,0.01
8718452722617|c20083||portion:200,pack:450|Gehakte spinazie|||29.9,2.8,0.6,0.5,2.6,0.3,0.1,0.17
8718452469369|c15007||handful:30,pack:200|Gemalen kokos|||393,4,3.1,1,13.6,37.5,30.5,0.09
8718452862009|c20101||portion:50,pack:450|Gemengde groente|||40,2.1,5.7,2.5,3.8,0.1,0,0.04
8718452707058|c20137||portion:100|Gepelde tomaten|||29,1.3,4.1,,,0.4,,
8718452327799|c26264||portion:200,pack:500|Gnocchi|||166,4.3,36,0.4,1.2,0.3,0,0.58
8718452182190|c13033||piece:4,pack:130|Groene olijven in plakjes|||180,0.9,0,0,2.2,19,3,4
8718452552467,8718452552450|c13033||piece:4,pack:340|Groene olijven zonder pit|||172,1,0,0,2.3,18,3,0
8718452745159|c11179||tbsp:20,pack:190|Groene pesto|||365,4.1,4.8,2.5,,35.9,4.3,1.89
8718452745203|c11179||tbsp:18,pack:190|Groene pesto vegan|||399,4,4.5,2.3,2.4,39.8,4.8,1.6
8718452845453|c25620||portion:62.5,pack:125|Guacamole dip|||172,2.5,1.7,1.4,3.1,16.5,3.6,0.8
8718452659371|c11079|m|tbsp:15,pack:350|Halvanaise|||279,0.5,10.8,5.2,0.2,25.8,1.9,1.46
8718452868766|s06169|m|tsp:5,pack:700|Hot chilisaus|||126,0.1,28.2,25.9,0.2,0.1,0.1,1.71
8718452724789|c15002||handful:25,pack:250|Katjang pedis|||542,19.2,31.1,7.7,6.5,36.4,5.8,1.3
8718452262083|c11104||tbsp:16,tsp:5|Ketjap manis|||258,1.4,63,60,0,0,0,0.03
8718452830275,8718452817818|c20524||portion:125|Kidneybonen|||106,8,14,0.5,5.4,0.8,0.1,0.2
8718452334018|c20532||portion:130,pack:200|Kikkererwten|||113.1,7,13,0.7,6,2.3,0.3,0.25
8718452838387|=dish||portion:400|Kip-pestosalade|||134,5.1,10,2.2,1.9,7.8,1,1.25
8718452771295|c25947|m|cup:250,pack:340|Kippenbouillon|||12,1.6,0.1,0.1,0.1,0.6,0.2,0.82
8718452730957|c25908|m|pack:300|Kippensoep|||21,1.6,2.1,0.2,0.2,0.6,0.2,0.8
8718452804894|c11168|m|tbsp:15,pack:300|Knoflooksaus|||282,1,11.3,7.8,0.2,25.7,2,1.28
8718452516537,8718452367016|c18041|m|tbsp:15,pack:400|Kokosmelk light 6%|||59,0.5,0.6,0.6,0.4,6,5.6,0.01
8718452194735|c20019||portion:100|Komkommer|||13,0.7,1.3,1.3,0.6,0.4,0.1,
8718452809912|c4025||portion:200,pack:425|Krieltjes kruidenbotersmaak|||97,1.9,16.8,0.6,2.4,2,0.2,1
8718452068340|c31016||tsp:5,tbsp:14,pack:1000|Kristalsuiker|||400,0,100,100,0,0,0,0
8718452873562|c25081||pack:400|Lasagne bolognese|||149,6.8,13,2.2,0.6,7.6,2.7,0.74
8718452658800|=dish||portion:552,pack:1300|Maaltijdpakket Surinaamse roti|||96,5.4,12,1.9,1.6,2.5,0.4,0.3
8718452695966|=dish||portion:450|Maaltijdsalade kip Caesar|||138,7,7.4,1.5,1,8.7,1.6,
87351262|=dish||pack:450|Maaltijdsalade mozzarella|||153,5.3,11,2.5,1.3,9.5,3,0.25
8718452723744|c15048||handful:25,pack:200|Macadamia-notenmix|||648,17.2,22,4,7.6,53.2,7.6,0.81
8718452723737|c15048||handful:25,pack:200|Macadamia-notenmix ongezouten|||648,20,12,4,8.4,56,6.8,0.04
8718452764693|c20066||tbsp:15|Maïskorrels|||66,3,9,4,2.3,1.5,0.1,0
8711715881847|c13024||portion:60,pack:1000|Mandarijnen|||45,0.7,9.8,8.2,0.9,0.1,0,2.5
8718452889358|c13025||portion:125,pack:750|Mangoblokjes (diepvries)|||65,0.6,14.3,14.3,1.6,0.2,0.1,0
8718452659319,8718452659333|c11054|m|tbsp:20,tsp:8,pack:350,big pack:1000|Mayonaise|||627,0.9,3.5,3.5,0.1,67.6,5,0.77
8718452261550|c9900||portion:75,pack:250|Mihoen|||332,6.4,73.7,0.9,2.2,0.8,0.2,0.06
8718452070473|=sauce||tbsp:15,pack:300|Nacho dipper mild|||50,1.2,9.7,6,1.5,0.2,0.1,1.4
8718452360574|c15048||handful:30,pack:130|Notenmix macadamia (130 g)|||665,16,14,5.1,7,59,7.5,0.01
8718452978779|c15048||handful:30|Notenmix ongezouten|||633,21.6,10,4.3,7.1,54.7,8.6,0.03
8718452724857|c15048||handful:30,pack:200|Notenmix rood fruit|||484,12.2,46.1,33.3,5.6,26.7,3.6,0.05
8718452541157,8718452541225|c17270|m|tbsp:10,tsp:5,pack:1000|Olijfolie|||823,0,0,0,0,91.4,15,0
8718452541201,8718452541218,8718452972258|c17270|m|tbsp:10,pack:250,big pack:1000|Olijfolie extra vierge|||823,0,0,0,0,91.4,15,0
8718452724383|c15000||handful:25,pack:200|Ongebrande amandelen|||612,26,6,4,8.4,52,4.4,0
8718452724369|c15026||handful:25,pack:200|Ongebrande pecannoten|||715,10.2,9.9,3.1,5.5,69.3,7.6,0.01
8726900044907|=dish||portion:568|Pakket voor erwtensoep|||84.2,5.3,9,1.2,1.4,2.7,1,0.53
8718452882113|c9681||portion:75,pack:400|Parelcouscous|||375,10,80,2,3,1,0.3,0
8718452407651|c11004||portion:10,pack:360|Party sticks zoetzuur|||46,0.3,10,10,0.3,0.1,0.1,1.1
8718452870950|c11107||portion:120,pack:500|Pastasaus tradizionale|||79,1.6,6.1,6.1,0.8,5.2,0.7,0.98
8718452667338|c9810||portion:80,pack:500|Penne rigate|||350,11.8,73.7,3.5,2.7,1.5,0.1,0.03
8718452726202|c11179||tbsp:10,pack:190|Pesto pistache|||327,4.9,3.9,3.7,2.9,31.8,3.9,3.84
8718452830633|c15002||handful:30,pack:500|Pinda's|||602,26.4,12,6.2,8.3,48,7.1,0.01
8718452723690|c15002||handful:30,pack:200|Pinda's dry roasted gezouten|||564,24.5,15.9,5,6.5,43.1,6.3,1.77
8718452369768|c15002||handful:30,pack:500|Pinda's gezouten|||610,26.3,11.5,6.4,8.5,49.1,6.9,0.7
8718452261062,8718452369751|c15002||handful:30,pack:250|Pinda's ongezouten|||616,26.6,11.6,6.5,8.6,49.6,7,0.1
8718452723775,8718452738915|c15044||handful:25,pack:140,big pack:200|Pistachenoten gezouten|||604,24,9.4,7.6,10,50,6.4,1.25
8718452749997|c25404||portion:300,pack:900|Pizza margherita|||218,9,34.5,3.2,2.5,4.3,2,0
8718452993147|c11301||tbsp:15|Pokebowlsaus Japanese style|||217,3,41.7,26.4,1,3.8,1,5.47
8718452665235|c9340||portion:70,pack:275|Quinoa drie kleuren|||381.4,14,64.1,,10,6,0.7,
8718452456857|c20045||piece:12,bunch:150|Radijs|||22,1,4,3,0.9,0,0,0.08
8718452750252|c25912|m|pack:250|Romige champignonsoep|||44,1.4,4.6,1,0.6,2.2,0.2,1.14
8718452461554|c25945|m|portion:570|Romige pompoensoep|||29,0.5,4.5,1.8,0.7,0.8,0.2,0.44
8718452793396,8718452793327|c20217||portion:35,pack:40,big pack:85|Rucola|||22,3.6,0,0,1.9,0.4,0.1,0.08
8718452349937|c25930|m|cup:250,pack:350|Runderfond|||14,1.2,1.2,0.8,0,0.5,0.5,11.8
8718452830749|=dish||pack:1000|Rundvleessalade|||135,2,16,4.2,1.3,6.7,0.6,0
8718452634552|=sauce||portion:40,pack:400|Satésaus|||214,4.9,24.7,18,1.8,10.3,1.4,1.48
8718452836895|c9681||portion:75,pack:400|Smeuïge durumcouscous|||344,12,65,0.9,3.2,2.1,,0
8718452740970|c20172||portion:200,pack:500|Snacktomaatjes|||22,0.7,3,3,1.4,0.5,0.1,0.01
8718452788620|c20009||portion:70,pack:300|Snackworteltjes|||33,0.7,5.3,3.9,2.9,0.3,0.1,0.07
8718452723454|c11104|m|tbsp:16,tsp:5,pack:150|Sojasaus|||75,9.3,6.1,2.9,0.8,0,0,14.75
8718452309863|c20059||handful:30|Spinazie|||26,3.2,0.9,0,2,0.6,0.1,0.04
8718452877843|lsriracha|m|tsp:5,tbsp:16,pack:250|Srirachasaus|||107,0.9,22.8,18.3,2.2,0.5,0.1,6.5
8718452723713|c15048||handful:25,pack:200|Studentenhaver|||528,13,29.2,21.5,7,38.4,4.4,0.04
8718452738908|c15048||handful:50,pack:200|Studentenhaver ongezouten|||497,11.4,36.9,30.9,6.4,32.3,3.7,0.01
8718452567331,8718452468676|c13046||portion:15,pack:250,big pack:750|Sultana rozijnen|||326,3.1,75.5,75.5,3.7,0.5,0.2,0.09
8718452868759|lsweetchilli|m|tbsp:18,pack:700|Sweet chilisaus|||160,0.1,36.2,33.7,0.2,0.1,0.1,1.36
8718452667406|c9810||portion:80,pack:500|Tagliatelle|||359,14.4,66,3.5,2.7,3.5,0.9,0.1
8718452504602|c11107||pack:100|Tomaten frito|||66,1.3,8.7,5.5,1.1,3.1,0.3,0.92
8718452707041|c20137||portion:200,pack:400|Tomatenblokjes|||22,1.3,3.1,2.7,1.2,0.1,0,0.02
8718452327133,8718452795956,8718452795970|c11008||tbsp:15,pack:500,big pack:560,biggest pack:996|Tomatenketchup|||100,1.4,23,23,1.2,0,0,1.8
8718452623020|c20260||portion:200,pack:680|Tomatenpassata|||28,1.6,4.2,4.2,1.7,0.1,0,0.29
8718452620944|c20137||portion:200,pack:400|Tomatenpolpa|||30,1.1,4.9,3.7,1.5,0.1,0.1,0.03
8718452504473,8718452627769|c20268||portion:17,pack:70,big pack:200|Tomatenpuree|||91,4.8,14.5,14.5,2.3,1,0.2,0.6
8718452504534|c20268||tbsp:20,tsp:7,pack:140|Tomatenpuree (47 kcal)|||47.1,1.4,7.5,3.6,2.4,0.4,0.1,0.51
8718452605293|c11107||portion:120,pack:300|Tomatensaus mild met paprika|||39,1,8,3.5,1,0.1,0.1,0.88
8718452651900|c25914|m|portion:250,pack:800|Tomatensoep|||53,1.7,8,4.8,0.8,1.4,0.4,0.55
8718452870943|c11107||portion:120,pack:500|Verse pastasaus basilico|||79,1.6,6,6,0.7,5.2,0.7,0.98
8718452173037|c9102||portion:80|Vezelrijke zilvervliesrijst|||342,8.8,68,0.4,6.2,2.5,0.6,0.1
8718452474424|c9681||portion:75,pack:275|Volkoren couscous|||337.3,12,65.1,3.1,8,1.5,0.4,
8718452667413|c9870||portion:80,pack:500|Volkoren macaroni|||336,13.5,62,1,3.4,2,0.2,0
8718452160938|c9415||tbsp:12,cup:150|Volkoren tarwemeel|||335,12.4,63.4,2.3,7.7,1.9,0.4,0.25
8718452454761|c9822||portion:150,pack:300|Volkoren woknoedels|||171,7.7,27.1,0.6,4.3,3,0.4,0.43
8718452723812,8718452723805|c15005||half:3,pack:25,big pack:200|Walnoten ongebrand|||682,16,5.3,3.5,7.3,65,5,0
8718452586936|c9822||portion:150,pack:300|Woknoedels|||152,5.9,29.9,0.8,1.4,0.6,0.4,0.4
8718452870752|=nut||pack:250|Zaden- en pittenmix|||458.7,18.6,11.9,1.6,19.7,36.2,3.4,0.04
8718452474455|c9102||portion:75,pack:400|Zilvervlies basmatirijst|||370,7.5,76,0.7,3.6,3.2,0.6,
8718452474332|c9102||portion:75,pack:1000|Zilvervliesrijst|||362,6.9,75.9,0.6,3,2.7,0.8,0
8718452928149|=veg||portion:100|Zoetzure rode uienringen|||43,1.3,5.7,5.7,2.5,0.4,0.1,0.88
8718452288229,8718452570409|c20256||portion:45,pack:180|Zongedroogde tomaten|||243,5,22.1,13.5,8,13.2,0.3,4
8718452503742,8718452704927|c17440|m|tbsp:10,pack:500,big pack:1000|Zonnebloemolie|||828,0,0,0,0,91.9,9.2,0
8718452552474|c13032||portion:10,pack:340|Zwarte olijven zonder pit|||134,0.5,0,0,3,14,2.2,1.87
8718452846641|c2071|m|glass:250,bottle:750|100% sap sinaasappel, mango en appel|||49,0.3,11.3,11,0.5,0.2,0.1,0.01
8718452672202|c2071|m|glass:250,big bottle:1500|A.C.E.-drink|||35.2,0.2,8.1,8.1,0.1,0,0,0.01
8718452646319|c2074|m|glass:250,big bottle:1500|Appelnectar|||34,0,8.1,7.9,0.1,0,0,0.01
8718452648955,8718452646111|c2074|m|glass:200,big bottle:1500|Appelsap|||44,0.1,10.3,9.9,0.2,0.1,0,0.01
8718452700387|c24001||piece:12.5,pack:600|Bakkersspeculaas|||500,6,69,29,1,22,9.5,1.85
8718452847037|=sweet||pack:110|Bavarois aardbei|||227,1.9,19.5,16.8,0.3,15.7,13,0.05
8718452522125|c39515||scoop:50,pack:500|Biologisch roomijs vanille|||191,4.1,21,21,0.2,10,6.4,0.14
8718452938308|c31074||piece:25,pack:100|Biologische chocolade extra puur 85%|||596,9.1,20.5,13.4,14.7,49.8,31.4,0.02
8726900017680|c4004||handful:30,pack:100|Biologische groentechips met aardappel|||491,6.7,48.6,15.4,9.6,27.8,2.7,0.8
8718452851324|c24684||piece:23.8,pack:500|Biscuits met chocovulling|||447,5.9,73.4,34.3,2.4,13.9,6.7,0.04
8718452361847|c4004||portion:25,pack:75|Cassavekroepoek|||468,1,72,12.3,3.1,18.9,1.5,2.24
8718452498000|c4004||handful:30|Chips bolognese|||516,6.5,55,1.2,4.1,29.1,3.4,11.8
8718452836260|c4004||portion:25,pack:250|Chips naturel|||528,6.1,54.6,0.5,4.2,30.7,2.5,2.75
8718452918010|c4004||portion:25,pack:150|Chips salt & vinegar|||473,7,51,1.3,7.8,25,2.5,3.75
8718452918034|c4004||handful:30,pack:150|Chips sea salt|||479,7.2,50,0.2,8.1,26,2.6,1.2
8718452871759|=sweet||piece:25,pack:400|Choco pinda's|||492.4,9.2,61.2,57.2,4,22.4,9.2,0.12
8718452540280|c31074||piece:25,pack:100|Chocolade extra puur 72%|||573,7.5,32.3,29.7,12.1,43.2,27.2,0.02
8718452153138,8718452540273|c31074||piece:25,pack:100|Chocolade extra puur 85%|||596,9.1,20.5,17.3,14.7,49.8,31.4,0.1
8718452939176,8718452877508|c31074||piece:25,pack:100|Chocolade extreme puur 92%|||620.7,11.1,10.8,7,13.1,56.8,34.6,0.02
8718452501663|c31074||piece:10|Chocolade intense puur|||612.6,8.2,20.4,14,13.1,53.3,33.6,0.02
8718452813407|c31004||square:5,pack:140|Chocolade nogat-hazelnoot|||534,6.6,56,54,2.2,31,17.4,0.42
8718452990610|c23585||slice:80|Chocoladecake|||520,5.6,49.2,46.3,0,33.2,18.1,0.35
8718452730711|c23585||slice:80|Chocoladetaart|||428,4.9,44,35.7,,25.2,,4.82
8718452321681|c24017||piece:18.8,pack:225|Chocolate cookies melk en puur|||502,7,58,32,4.1,26,14,0.68
8718452829422|c18018|m|glass:250,big bottle:1500|Cola regular|||24,0,6,6,0,0,,0.02
8718452467044|c18060|m|can:330|Cola zero kokos|||0.5,0,0.1,0,0.1,0,0,0.09
8718452537303,8718452712137,8718452537280,8718452639540|c18060|m|can:250,big can:330,bottle:500|Cola zero sugar|||0.5,0.1,0.1,0.1,0,0,0,0.05
8718452315130|c18060|m|glass:250,can:330|Cola zero vanille|||1,0,0.1,0.1,0.1,0,0,0.03
8718452887279|c23585||piece:33.3,pack:200|Confetti cakejes|||456.5,4.5,53.8,38.1,0.9,25.2,12,
8718452913558,8718452896318|c39503||piece:65,pack:520,big pack:1000|Cornetto's vanille|||291,3.8,40.5,27.7,0.8,12.5,10.6,0.14
8718452174591|c39503||piece:65,pack:390|Cornetto's vanille (281 kcal)|||281,3.5,37.2,27.9,0.6,13,11,0.15
8718452923007|c31106||bar:35,pack:140|Dadelreep kaneel-appel|||377.1,6.9,54.9,49.4,7.1,12.9,1.7,0
8718449023536|c24001||piece:6|Digestive biscuits|||492,6.7,66.6,19.8,4,21.2,1.8,1.2
8718452689828|c31060||handful:30,pack:350|Dropmix zacht & zoet|||347,4,81.4,53.1,0.3,0.5,0.4,0.16
8718452387748|c24001||piece:30,pack:300|Eierkoeken|||332,7.4,66.9,36.6,0.8,3.9,1.2,0.25
8718452537662|c18010|m|glass:250,big bottle:1500|Fresh lemon drink zero|||0.5,0.1,0,0,0,0,0,0.01
8718452861682|c24001||piece:6,pack:262|Fruitbiscuits bosvruchten|||376,6.8,69.4,28.9,6.1,6.7,0.9,0.35
8718452889174|=drink|m|glass:250|Fruitsiroop aardbei met appel, 0% suiker toegevoegd (bereid)|||3,0.1,0.8,0.7,0.1,0.1,0.1,0.01
8718452889129|=drink|m|glass:250|Fruitsiroop bosvruchten met appel (bereid)|||21,0.1,5.2,5.1,0.1,0.1,0,0.01
8718452191444|c24001||piece:23.8|Gevulde vanillekoeken|||455,4.9,76.9,38.6,1.2,13.9,7.5,
8718452615964|c18075|m|glass:250,big bottle:1500|Green ice tea|||10,0,2.4,2.3,0,0,0,0.04
8718452788408|c18075|m|glass:250,big bottle:1500|Green ice tea zero sugar mango|||1,0.1,0.1,0.1,0.1,0,0,0.03
8718452540969|c4004||handful:30,pack:125|Hoola's ui & kruiden|||521,7.5,56.8,2.7,2.5,28.8,3.9,0
8718452729500|c18151|m|glass:250|IJskoffie cappuccino|||59,3,8.6,,,1.3,,
8718452608805|c18151|m|can:250|IJskoffie latte macchiato|||79,2.8,7.7,7.7,0.2,4.1,2.6,0.12
8718452939183|c31074||square:5|Intense pure chocolade|||616,10.1,17.6,14.2,,53,32.2,
8718452741823|=sweet||piece:25,pack:250|Japanse mix|||401,7.7,75.8,8,3.1,6.8,1.6,1.2
8718452361861|c4004||portion:37,pack:75|Java kroepoek mild gekruid|||522,2.6,67.6,8.7,2.1,26.3,,
8718452387786|c24017||piece:9,pack:300|Koekjesmix|||521,5.4,63.9,36.3,2.7,26.5,13.6,0.49
8718452393787|=sweet||piece:50|Koffiebroodjes met rozijnen & bakkersroom|||306,7.4,46.8,,,9,,
8718452396689|c24312||piece:35,pack:175|Koffiewafels|||507,3.3,60,35,0.7,28,16,0.11
8718452391493|c31005||square:5|Krachtige pure chocolade|||530,5.4,48.7,45.5,7.9,32.8,20.6,0.02
8718452731855|c9230||portion:30,pack:270|Magnetronpopcorn zout|||390,9.7,54.3,0.7,11.3,12.3,5,1.48
8718452577002|c39524||piece:50,pack:600|Mangowaterijsjes|||104,0.2,25.6,22.8,0.3,0,0,0.25
8718452065431|c24001||piece:6|Mariabiscuits|||449,8.5,73.5,18.5,2.8,12.2,1,1.02
8718452477050|c24001||piece:37.5,pack:225|Meergranenbiscuits bosvruchten|||382,7.9,65.2,32,9,8.1,3.6,0.54
8718452631971|c18066|m|glass:250,big bottle:1500|Mineraalwater bruisend|||0,0,0,0,0,0,0,0.01
8718452766215,8718452631964|c18066|m|glass:250|Mineraalwater zonder koolzuur|||0,0,0,0,0,0,0,0
8718452887217,8718452939046|c31106||bar:25,pack:150|Mueslireep hazelnoot|||364,7.1,45.1,6.8,24.8,12.3,1.1,0.18
8718452500765|c31106||bar:25|Mueslireep hazelnoot (388 kcal)|||388,8.1,47.7,10.5,25.1,13.3,2.6,0.05
8718452885350|c31106||bar:25,pack:150|Mueslireep melkchocolade|||379,7.3,49.5,15.1,19.9,12.9,5.1,0.34
8718452939053|c31106||bar:25|Mueslireep naturel|||339,6.9,50.4,13,22.6,7.7,0.9,0.19
8718452707201|c31106||bar:25,pack:125|Mueslireep naturel vezelrijk|||352,6.4,52.3,20.3,23.7,8.2,2.1,0.23
8718452648894,8718452646135|c2071|m|glass:250,can:330,big bottle:1500|Multifruitsap|||49,0.2,11.6,11.3,0.3,0,0,0.01
8718452631902,8718452860715|c38417||portion:25,pack:200|Nachochips|||472,6.6,64.4,0.8,4,20,2,0.88
8718452689156|c4004||portion:30,pack:125|Ovenzoutjes sour cream|||400,6.8,72,14.4,3.9,8.5,1,1.41
8718452836253|c4004||portion:25,pack:250|Paprikachips|||515,6.1,55,3.1,4.3,29.1,2.5,1.18
8718452584406|c24312||piece:18.8,pack:150|Penny wafels|||555,5.6,49,29,1.8,37,24,0.28
8718452512188|c24001||pack:200|Pindakoeken|||538,11.5,57.5,25.5,2.5,28.5,9,0.46
8718452731800|c9230||portion:30,pack:100|Popcorn zout|||481,9.4,51.1,0.6,11.8,23.9,2.1,1.05
8718452877010,8718452876976|c31005||piece:25|Pure chocolade|||535,6.2,50.8,45.7,8,32.1,19.3,0.01
8718452540297|c31005||square:5,pack:100|Pure chocolade hazelnoot|||577,6.6,40,34.6,8.5,41.5,20.8,0.01
8718452352098|c24684||piece:13.9,pack:125|Pure chocoladebiscuits|||505,6.6,61,37,5,25,16,0.25
8718452498024,8718452836307,8718452836284|c4004||portion:25,pack:250,big pack:335|Ribbelchips naturel|||527,6.1,54.4,0.5,4.1,30.7,2.5,1.2
8718452836291,8718452836277|c4004||portion:25,pack:335|Ribbelchips paprika|||523,6.1,55,2.9,4.3,30,2.4,1.18
8718452818891,8718452381333,8718452225682|c24312||piece:39,pack:468|Roomboter stroopwafels|||458,3.5,63,36,1.5,21,14,0.58
8718452794904|c24001||piece:55,pack:330|Roze koeken|||429.1,4,59.8,37.6,1.1,19.5,7.3,0.63
8718452650361|c31060||piece:9,pack:500|Roze mix zoet & zacht|||339,1.6,81.8,57.1,0.3,0.2,0.2,0.12
8718452864331|c2070|m|glass:250,big bottle:1500|Sinaasappelsap|||43,0.7,8.9,8.9,0.2,0.2,,0.03
8718452800599|c18010|m|glass:250,big bottle:1500|Sinas zero|||2,0.1,0.4,0.4,0.1,0.1,0,0.01
8718452918058|c4004||handful:30,pack:150|Slow cooked chips black truffle|||477,7,52,0.4,7.8,25,2.5,0.96
8718452742165|c4004||handful:30,pack:200|Smikkels kaas|||548,6.7,51.8,3.3,1.8,34.5,4.9,1.86
8718452501786|c4004||portion:25,pack:150|Sticks naturel (aardappelsticks)|||516,5.6,51.6,0.9,1.8,31.2,0.1,0.05
8718452410033|c24312||piece:35,pack:240|Stroopwafels glutenvrij|Jumbo Lekker Vrij||435,4.4,66.4,42.4,2.3,16.2,7.5,0.15
8718452381357|c24312||portion:36.5,pack:365|Stroopwafels met honing|||443,3.5,66,39.1,1.5,18,12.1,0.58
8718452634217|c19698||portion:100|Tiramisu|||271,4.1,32.1,20.8,0.6,12.7,10.2,4.03
8718452502073|c38417||handful:30,pack:170|Tortillachips|||473,7.9,59.2,3.9,5.7,21.5,2.5,1.67
8718452502066|c38417||portion:25,pack:170|Tortillachips sweet chili|||471,7.6,60.5,3.9,5.8,20.9,2,1.57
8718452590759|c31005||square:5,pack:80|Vegan choc classic|||587,2.1,51.9,44.7,2.5,40.5,26.6,0.12
8718452590773|c31004||square:5,pack:80|Vegan choc hazelnoot classic|||600,4.9,43.2,36.7,2,44.8,22.3,0.09
8718452361892|c4004||handful:30,pack:75|Vegetarische kroepoek|||523,0.1,67,10.4,1.4,28,2.4,2.02
8718452863730|c2500|m|glass:250|Versgeperste smoothie|||45,0.5,10.3,9.2,0.8,0,0,0.01
8718452178018|c39524||piece:60|Waterijsje sinaasappel met roomijs|||60,0.6,10.5,9.9,0.1,1.7,1.5,
8718452784936|c31010||piece:8,pack:190|Witte chocolade cookies & cream|||562,4.9,56,54.3,1.4,35,22.6,1.1
8718452774760|c39515||scoop:50,pack:250|Yoghurtijs bosvruchten|||161,2.7,25.6,22.3,0.8,5.1,4.3,0.16
8718452845941|c31004||piece:25,pack:250|Zeevruchten praliné|||568,6.8,50,49.6,2.8,37.2,14.4,0.08
`,
  'lidl': `
20000653|c31024||tbsp:15,pack:450|Aardbeienconfituur|Maribel||241,0.4,57.8,57.7,1.2,0.3,0.1,0.01
4056489719694|c31024||tbsp:15,pack:450|Aardbeienjam|Maribel||224,0.4,54.2,53.7,1.1,0.1,0,0.02
20430955|c5030|m|can:330|Alcoholvrij bier|Lidl||13,0.6,3.6,1.1,0,0.5,0,0.01
4056489450603|c2074|m|can:200|Appelsap|Solevita||44,0.5,10.3,9.8,0.5,0.5,0.1,
4056489126669|c2074|m|glass:250,big bottle:1500|Appelsap uit concentraat|Naturis||44,0.1,10.5,10,0.2,0.1,0.1,0.01
20336905|c23490||slice:130,pack:600|Appeltaart met roomboter|Lidl||281,3.1,40.4,23.6,1.6,11.5,7.6,0.16
4056489895121|c4004||portion:15,pack:85|Barbecue linzenchips|Snaktastic||440,11.4,62.7,3.7,3.4,15.2,1.4,2.56
4056489944751|=drink|m|bottle:330|BCAA-drink|Lidl||2.7,0.7,0,0,0,0,0,0
4056489031765|c7300||piece:10.8,pack:140|Beschuit volkoren|Tastino||387,16.4,59.6,8.9,7.7,7.6,2.7,0.73
4056489358435|c30995||tbsp:20,tsp:8,pack:260|Bio dżem z czarnej porzeczki|Maribel||140,0.7,30.6,30.6,,0.5,0.1,0.08
4056489254157|c32140||portion:40,pack:500|Bio płatki owsiane błyskawiczne|Crownfield||365,14.2,55.1,1.2,12.3,6.9,1,0.01
20325800|c24001||piece:17|Biszkopty klasyczne|Sondey||367,9.5,71,,,5.4,,
20071080|=bread||piece:30,pack:150|Bladerdeegstengels met roomboter en zout|Lidl||499,10,57,5,6.4,25,16,2.56
4056489987451|c31008||tsp:8,tbsp:22|Bloemenhoning vloeibaar|Maribel||324,0.5,79.3,79.3,0,0.5,0,0.02
4056489126348|c31008||tsp:8,tbsp:22|Blossom honey from Olympus|Lidl||337,0.2,84.1,76,,0,0,0
20621483|=grain||portion:50,pack:500|Bran flakes|Crownfield||362,10.3,65.7,13.6,17.5,2.6,0.6,0.63
4056489953685|c4004||handful:30|Chips chilli|Lidl||521,6.2,55.9,3.2,4.3,29.3,2.4,2.78
20806965|c4004||handful:30,pack:250|Chips gekruid|Snack Day||519,6.1,55.4,3.1,4.3,29.4,2.4,1.19
20806927|c4004||handful:30,pack:250|Chips naturel|Snack Day||528,6.1,54.6,0.5,4.2,30.7,2.5,1.2
4056489405115|c4004||handful:30,pack:150|Chipsy karbowane słodkie chilli|Snack Day||524,5.6,51,4.1,4.6,32,3,1.1
4056489534457|c4004||handful:30|Chipsy wielozbożowe o smaku serowym|Snack Day||507,7.1,58,6.7,4.7,26.4,2,1.28
4056489534464|c4004||handful:30|Chipsy wielozbożowe smak pomidor z bazylią|Snack Day||489,7.2,59.4,8,6.2,23.3,1.8,1.74
4056489486459|c4004||handful:30|Chipsy ziemniaczane solone|Snack Day||542,5.5,49,0.6,,35,3.2,1.1
20818661|c7116||slice:50,pack:250|Chleb biały bezglutenowy|Tastino||228,4.1,42.3,2.7,3.7,3.9,0.3,3.53
4056489922575|c7125||slice:35|Chleb pszenno-żytni|Lidl||254,9.3,48,,,2,,
4056489717225|c7200||slice:25,pack:500|Chleb tostowy pszenny|Lidl||277,7.5,55,1.9,,2.6,0.1,1.38
4056489810773|c7255||slice:40|Chleb wieloziarnisty|Lidl||286,11.2,41.2,2.9,5.3,7.3,0.9,1.1
20859671|c7106||slice:45,pack:450|Chleb żytni ze słonecznikiem i płatkami owsianymi|Lidl||236,6.2,34,1.3,9.1,6.3,0.8,0.95
4056489978701|=grain||pack:500|Choco muszelki|Crownfield||368,8.8,73.2,23.5,6.7,2.9,1.2,0.22
20067274|=grain||portion:50,pack:500|Choco shells|Crownfield||377,9.6,74.4,22.4,8.3,2.7,1.1,0.29
20016388|c31032||tbsp:20,tsp:8,pack:750|Chocopasta|Mister Choc||571,2.1,57.7,57.1,,36.3,8,0.23
4056489262565|c4004||piece:30,pack:125|Chrupki o smaku ketchupu|Snack Day||506,5.7,68,5.8,,23,1.7,1.9
4056489784043|=sweet||piece:8.6,pack:120|Chrupki papryka barbecue|Tastino||412,7.4,75,3.3,2.9,8.5,0.8,1.6
20029968|c24001||piece:40,pack:400|Ciastka kruche|Sondey||541,4.6,61.8,23.1,3.7,30.1,14.8,0.48
4056489446156|c24655||piece:15,pack:120|Ciastka marchewkowe z jagłami i siemieniem lnianym|Sondey||515,9.5,51,3.8,5.2,29,2.7,0.31
20421250|c18010|m|can:200|Citroenlimonade|Freeway||17,0,4.2,4.1,0,0,0,0.02
20383480,4056489985136|c18018|m|glass:250,can:330|Cola|Freeway||39,0.1,9.8,9.7,0.1,0,0,0.01
20229108,20385866|c18060|m|glass:250|Cola zero|Freeway||1,0.1,0.1,0.1,0.1,0.1,0.1,0
20452728|c24017||piece:25,pack:200|Cookies witte chocolade en cranberry|Lidl||490,5.1,64.4,45.2,,22.9,10.9,0.66
20775049|c32145||portion:50|Crunchy muesli|Crownfield||427,9.3,66.7,14.4,16.6,12.2,2.8,0.03
4056489167570|c32145||portion:50,pack:1000|Crunchy muesli (1 kg)|Crownfield||416,10.1,67.5,17.9,7.1,10.2,1.5,0.01
20545512|c7351||pack:75|Crusti croc craks|Snack Day||457,9.9,65,6.4,,17,1.8,1.9
4056489302520|c31060||handful:30|Cytrusowe frulisie|Sweet Corner||332,4.9,76,50,,0.1,0.1,0.05
20022464|c31074||piece:20,pack:100|Czekolada gorzka 74% (pure chocolade)|Fin Carré||571,9.9,32,26,12.6,42,26,0.02
20029838|c31004||piece:16.7,pack:100|Czekolada mleczna z orzechami|Lidl||554,7.9,51.6,50.4,2.5,34.6,16.9,0.22
4056489154495|c31060||piece:10,pack:400|Droppers mix|Sweet Corner||319,4.7,74.8,53.1,,0.1,0.1,0.09
20662929|c31032||tbsp:15,pack:600|Duetti duopasta (chocopasta)|Lidl||566.7,2.7,58,56.7,2,36,8.7,0.07
4056489358480|c30995||tbsp:20,tsp:8,pack:400|Dżem truskawkowy|Maribel||133,0.5,33,33,0.7,0.5,0.1,0
4056489358466|c30995||tbsp:20,tsp:8,pack:400|Dżem z czarnej porzeczki|Maribel||129,0.5,30,30,3.2,0.1,0.1,0.09
20715564|c24001||piece:30,pack:360|Eierkoeken|Sondey||308,8.3,60.4,32.3,2.8,3.2,1.2,0.3
20431013|c18353|m|can:250|Energydrink suikervrij|Kong Strong||4,0.4,0.1,0.1,0,0.1,0.1,0.23
4056489366461|c31074||piece:20,pack:100|Extra dark 85% cacao (czekolada gorzka)|Lidl||588,10.5,21.2,12.8,14,48.1,29,0.02
20897871|c31024||tbsp:20,tsp:8,pack:250|Extra jam vijg|1001 delights||233,0.6,53.9,49.3,2.6,0.8,0.3,0.01
4056489471264|c31074||piece:12.5,pack:125|Extra pure chocolade|J.D. Gross||593,11.5,16.6,7.4,15.3,50,30.2,0.02
4056489869122|s18973||piece:165,pack:330|Focaccia paprika en olijf|Chef Select||236,6.7,36.1,0.9,2.5,6.6,1.9,1.15
4056489371588,4056489371618|=drink|m|splash:25|Fruitsiroop|Solevita||216,0.1,52.8,50.3,,0.1,0.1,0.03
4056489276531|=drink|m|glass:250|Fruitsiroop aardbei (bereid)|Lidl||4,0.1,0.9,0.9,0,0.1,0.1,0.1
4056489371625|=drink|m|bottle:750|Fruitsiroop cassis|Solevita||216,0,52.9,52.6,,0.1,0.1,0.03
4056489487241|c24001||piece:16.7,pack:150|Glutenvrije koekjes met chocolade|Sondey||509,4.2,62.9,34.7,3,25.7,9,0.22
4056489182528|c23850||piece:21,pack:250|Gofry|Sondey||453,7.1,53.2,27.5,1,23.3,2.8,0.36
20061449|=grain||pack:250|Goldini (płatki)|Crownfield||409,8.5,81.2,23.2,2.3,5.1,0.9,1.28
4056489623021|c32145||bowl:50,tbsp:12|Granola brownie|Lidl||461,9.4,64,22,7.1,17,3.9,0.68
4056489496854|c32145||portion:50,pack:300|Granola zaden & pitten|Crownfield||415,11.8,57,6.7,15.1,12.2,1.8,0.01
4056489440222|c18155|m|cup:250|Green tea with matcha|Lord Nelson||1,0,0.2,0.1,,0,0,0
4056489784432|=grain||portion:20,pack:60|Gryka ekspandowana|Crownfield||376,5.6,84,0.5,2.8,1.3,0.3,0.01
4056489874317|=sweet||pack:20|Hagelslag mix|Mister Choc||445,3,75.5,68.5,3.5,14,8,0.05
20141820,4056489874300|=sweet||tbsp:20,pack:600|Hagelslag Twinkelz puur|Mister Choc||441,5.4,67.6,64.2,7,15,8.7,0.02
4056489682271|=sweet||tbsp:20|Hagelslag XXL Twinkelz puur|Mister Choc||450,5,67.9,65.1,6.4,16.1,9.2,
20698874|c24655||piece:15,pack:525|Haverkoekjes met chocolade|Sondey||507,4.9,67.7,41.4,2.8,23.5,12.5,1.05
20003166|c32140||portion:50,tbsp:10,pack:500|Havervlokken fijn|Crownfield||372,13.5,58.7,0.7,10,7,1.3,0.02
4056489762720|c31004||pack:90|High protein melkchocolade crisp|Fin Carré||506,30,27,7.9,6.3,32,17.1,0.48
4056489051923|c2071|m|glass:200,big bottle:1500|Ice cold aardbei-sinaasappel|Solevita||49,0.4,11.3,11.1,,0,0,0
20436117|c2071|m|glass:250|Ice cold multifruit|Solevita||45,0.2,10.4,10.2,0.2,0.1,0,0.01
4056489681236|c39515||scoop:50,pack:355|IJs met chocopopcorn|Lidl||203,5,31.3,29.6,0.4,6.3,4.1,0.26
20616779|c39515||pack:270|IJs met honingsiroop|Eridanous||177,3.1,29,27,,5.2,3.1,0.04
4056489375227|c39503||portion:75,pack:450|IJs salted caramel supreme|Bon Gelati||275,3.5,40.3,28.4,0.9,10.9,8.9,0.43
20001278|c39503||portion:33,pack:528|IJsstokjes (16 x 33 g)|Gelatelli||301,2,22.7,20,0.9,22.3,19.5,0.1
20363703|s18353||roll:55,pack:200|Italiaanse bollen|Tastino||270,8.1,48.4,2,2.4,4.4,0.8,0.94
4056489784425|=grain||portion:40|Jagły ekspandowane|Crownfield||354,12,68,1.1,,3.1,,0.01
20977771|=sweet||pack:175|Japanse mix|Rivercote||412,11.4,72.5,10.4,,8,1.7,0.96
20067816|c7410||piece:10,pack:300|Knäckebröd|Tastino||345,10.8,59.2,1.5,20,2.8,0.5,1.2
4056489476092|=sweet||piece:30,pack:300|Kokosbrood|Maribel||413,2.7,67.2,42.3,5.5,13.6,12.8,
20261863|c4004||handful:30|Kroepoek Java style|Snack Day||526.8,2.6,67.5,6.8,2.1,26.9,21,3.11
4056489496885|c32145||portion:50,pack:320|Krokante muesli melkchocolade|Crownfield||456,12.1,58.9,14.2,8.5,17.2,2.8,0.08
20724054|c31060||piece:19,pack:200|Kwaśne żelki owocowe (Sour fruits)|Sugarland||323,3.9,75,51.7,,0,0,0.1
20034153|c24001||piece:8.2,pack:400|Lange vingers (biszkopty)|Sondey||378,8.5,76.5,42,1.7,3.8,1.1,0.25
4056489215158|c23001||piece:90,pack:180|Lemon cheesecake|Deluxe||306,5.6,32,19,1.1,17,9.5,0.27
4056489793731|c7351||piece:8,pack:196|Lichte crackers volkoren|Tastino||416,12,62,3.3,10,10,1.8,0.89
20219895|c39515||pack:90|Lody Creme al pistacchio|Gelatelli||328,4.3,30.2,28.4,2.9,20.5,14.2,0.11
4056489267331|c39515||portion:110|Lody owoce leśne z sosem owocowym|Gelatelli||126,1.7,23.2,21.3,1.8,2.5,2.2,0.06
20072452|c39515||portion:50,pack:500|Lody śmietankowe z bakaliami|Ballino||210,3.5,24,22,1,11,6.9,0.08
20218225|c39515||scoop:50,pack:460|Lody śmietankowe z czekoladą|Ballino||169,2.9,23.1,21.4,,7.1,5.1,0.08
4056489751328|=sweet||pack:400|Mandarijnsoesjes|Sol&Mar||222,5.6,24.6,15.1,1,11,5.7,0.22
20920654|c2071|m|glass:250,big bottle:1000|Mango-passievruchtnectar|Vitasia||49,0,11.7,11.7,0.4,0,0,0
20258733|c15201||piece:15,pack:100|Marsepein met hazelnootnougat|Favorina||499,7.2,55.2,54.4,4.3,26.8,7.4,0.03
20474478|c15202||tbsp:18,tsp:7,pack:650|Masło orzechowe|McEnnedy||653,23.1,12,5.1,5.9,55.6,7.6,0.6
4056489922087|lbar||pack:50|Miękkie ciasteczko proteinowe brownie|Sondey||422,23,8.1,6.3,32,26,14,0.66
20005825|c31004||piece:16.7,pack:100|Mleczna czekolada|Fin Carré||535,6.9,57.9,56.6,1.9,30.2,18.4,0.25
20202859|c32138||portion:50,pack:750|Muesli met fruit, noten en zaden (musli)|Crownfield||377,7.9,60.5,24.8,8.2,9.7,5.1,0.07
4056489238133|c2071|m|glass:250|Multifruitnectar|Solevita||45,0.2,10.4,10.2,,0.1,0,
20055363|s28307||piece:130,pack:260|Naan naturel|Taste Of||339,10,60,3.8,4.3,5.5,0.8,0.88
20094904|s28307||piece:130|Naanbroodjes|Vitasia||271,8,50.5,3.8,4.2,3.7,0.5,1.15
20258740|=sweet||pack:125|Nougathapjes|Favorina||530,6.8,55.3,52.9,4.5,30.3,7.5,0.05
20237981|c23200||slice:35,pack:500|Ontbijtkoek|Sondey||312,3.3,71,38,,0.9,0.2,0.3
4056489064503|=grain||pack:65|Owsianka truskawkowa|Crownfield||387.7,9.5,65,18,6.5,8,1.1,0.6
20156213|=bread||portion:50|Paluszki z soczewicy, solone|Lidl||435,15,55,4,5.5,16,1.9,0.98
4056489985983|c23799||piece:50,pack:600|Pannenkoeken|Lidl||252,5,35,13,0.9,10,1.1,0.59
4056489975953|c23799||piece:75|Pannenkoeken naturel|Chef Select||234,5.5,27.5,5.5,1,11.1,1.4,0.67
4056489740544|=sweet||portion:55,pack:110|Passievruchtdessert|Vitasia||300,4.2,31.4,24,0.4,16.3,10.8,0.06
20237998|c23200||slice:35,pack:400|Peperkoek met walnoten|Lidl||361,3.9,70,39,3.2,6.6,0.7,0.31
4056489059806|c7410||piece:7,pack:200|Pieczywo chrupkie żytnie|Lidl||353,8.7,72,4.9,11,0.9,0,1.46
4056489627951|c15202||tbsp:15|Pindakaas|Vita D'or||643,23.2,10.4,5,7.9,54.8,9,0.55
4056489620921|c15202||tbsp:18,tsp:7,pack:600|Pindakaas (604 kcal)|Lidl||604,27.3,12.2,5.9,9.3,47.5,6.2,0
20977931|c15202||tbsp:15,pack:600|Pindakaas met stukjes pinda|Vita D'or||638,22.8,14.5,8.5,6,53,6.2,0.55
20977955|c15202||tbsp:15,pack:800|Pindakaas XXL|Vita D'or||651,23.6,11,4.6,5.4,55.8,6.8,0.55
4056489721413|=sweet||pack:190|Pistachecrème (krem pistacjowy)|Deluxe||599,8.1,46,45,1.3,42,13,0
4056489964407|=sweet||piece:25,pack:150|Pistachenoten met pure chocolade|Italiamo||568,9,50.5,38.7,5,35.5,15.2,0.43
20651541,4056489547792,20114350|c7180||piece:80,pack:400,big pack:480,biggest pack:500|Pitabroodjes|Tastino||243,8.4,48.5,1.9,3,1,0.2,1
4056489180968|c32140||portion:50,tbsp:10,pack:1000|Płatki owsiane górskie|Crownfield||354,12.5,55.9,1.2,11.6,6.3,1.6,0.01
4056489671756|=sweet||piece:57,pack:450|Profiteroles|Italiamo||302,5,37,17.6,3,13.2,11.9,0.25
20005832|c31005||piece:16.7,pack:100|Pure chocolade (czekolada gorzka)|Fin Carré||523,5.4,49.6,47.1,8.5,31.8,19.1,0.01
4056489189244|c31074||piece:20,pack:100|Pure chocolade 70% zonder toegevoegde suiker|Lidl||522,8.2,34.3,1.2,7.7,42.2,26.9,0.03
20995553|c31074||piece:12.5,pack:125|Pure chocolade 85% cacao|J.D. Gross||554,11.5,19.9,12.7,15.4,44.2,26.7,0.03
20309954|c31005||square:5,pack:125|Pure chocolade met amandelstukjes|Favorina||598,14.3,31.8,24.6,0,44.6,11.9,0.06
20706852|c31005||piece:9.5,pack:200|Pure chocolade met mint|Lidl||461,1.9,71,61,2.8,18,13,0.02
20430962|c5004|m|bottle:330|Radler citroen 0.0|Kordaat||25,0,6,5.7,0,0,0,0
20806941|c4004||portion:30,pack:250|Ribbelchips salt & pepper|Lidl||519,6.4,56.2,4.1,1.4,29.1,2.4,2.67
20473587|=sweet||tbsp:15,pack:450|Rinse appelstroop|Maribel||293.3,1.8,67,60,4.1,0.5,0,0.21
4056489236269|c23001||piece:80,pack:475|Salted caramel cheesecake|McEnnedy||291,6.3,41.3,27.6,1.1,10.9,6,0.29
20282950|=sweet||tbsp:15,pack:210|Salted caramel spread|Hatherwood||423,3.8,50,50,0.1,23,15,1.2
20046569|c7111||slice:35|Sesamvolkorenbrood|Lidl||242,12.6,38,1.4,8.7,2.5,0.6,0.9
20753429|c2070|m|glass:250|Sinaasappelsap|Solevita||41.6,0.7,9,9,0.2,0,0,0.01
4056489237754|c31032||tbsp:20,pack:400|Smeerpasta met cacao en hazelnoot|Mister Choc||557,2.2,60.1,59.5,,33.6,7.4,0.1
4056489881117|c2071|m|glass:250,bottle:750|Sok 100% tłoczony jabłko i marchew|Solevita||37,0,9.2,8.8,0,0,0,0
4056489217374|c2071|m|glass:250,big bottle:1000|Sok 100% tłoczony jabłko, pomarańcza, mango|Solevita||54,0.4,12.7,11.8,,0.1,0,0.01
4056489315605|c2071|m|glass:250,big bottle:1000|Sok 100% tłoczony pomarańcza-grejpfrut-pitaja|Solevita||41,0.7,8.8,8.7,,0,0,0.01
20351120,20933432|c2074|m|glass:250,big bottle:1000|Sok jabłkowy 100%|Solevita||42,0.1,10.2,10,0,0.1,0,0.02
20569105|c2074|m|glass:150,big bottle:1000|Sok jabłkowy tłoczony|Solevita||45.3,0.1,10.4,9.9,0.3,0.1,0.1,0.01
20982119|=grain||portion:30,pack:250|Space cookies (ontbijtgranen)|Crownfield||375,8.3,75,25,7.5,3,1.2,0.53
4056489848868|=grain||portion:30|Special flakes|Crownfield||372,9.6,76,1.3,7.2,1.7,0.3,1.18
20036126|c24001||piece:24,pack:600|Speculooskoekjes|Favorina||472,5.9,68,0,0,19,0,0.65
4056489215226|=sweet||tbsp:15,pack:400|Speculoospasta creamy|Mister Choc||584,3.4,55,30.5,0.9,38.7,7.7,0.54
20651657|c7300||piece:23,pack:230|Speltbeschuit|Tastino||448,10.5,51.4,4.6,7.6,16.5,2.2,0.75
4056489787136|c31034|m|tbsp:20,pack:250|Syrop klonowy|Maribel||355,0,87,82,0,0,0,0.01
4056489790372|c31089||tbsp:20,pack:250|Syrop z agawy|Lidl||305,0.1,75,75,,0.5,0.1,0.03
20724603|c7813||piece:25,pack:266|Taco dinner kit (taco shells)|Kania||461,6.5,61.2,0.8,5,20,2,0
4056489145820|c7111||slice:35,pack:800|Tijgerbrood bruin|Lidl||246,8.3,46,0.3,,1.7,0.3,0.91
4056489890553|c19698||pack:125|Tiramisu|Deluxe||262,3,29,17,0.8,14,9.6,0.3
20421168|=bread||piece:14.5|Toastjes knoflook en peterselie|Certossa||479,8.1,63,2.5,2.9,21,2.4,1.18
20211301|c38417||portion:30,pack:125|Tortilla rolls (chipsy)|El Tequito||502,6,59,59,4,26,2.6,1.6
4056489328766|c7815||piece:61.7,pack:370|Tortilla wraps|Snack Day||310,9.9,52,1.9,2.3,6.5,1.3,0.95
20501396|c7815||piece:62,pack:740|Tortilla wraps|Lidl||297,7.9,50,4.7,4.3,6,1.1,1.08
4056489018636|c7815||piece:61.7,pack:370|Tortilla wraps|Grafschafter||301,9.3,48,2.6,7.7,6.3,1.4,0.96
20121525|c7815||piece:40,pack:240|Tortilla wraps garlic|El Tequito||329,9.9,51.8,1.8,1.3,8.8,1.4,0.92
4056489061366|c7200||slice:25,pack:500|Tost maślany|Tastino||265,8.6,50,2.9,2,3,1.7,1.2
4056489908449|=sweet||pack:400|Turks fruit amandel (Almond delight)|1001 delights||367,0.6,86.4,70.6,4.9,1,1,0.03
4056489908456|=sweet||pack:400|Turks fruit mix (Mix delight)|1001 delights||360,0.6,89.3,66,0.1,0,0,0
4056489908432|=sweet||pack:400|Turks fruit roos (Rose delights)|1001 delights||360,0.6,89.3,66,0.1,0,0,0
20871857|c4004||portion:30,pack:200|Tzatziki chips|Eridanous||535,6.5,51,1.7,4,33,3,1.3
4056489601135|c31060||handful:30,pack:600|Vegan gummies|Favorina||339,0.5,83,54,,0.5,0.1,0.03
4056489976363|c2071|m|bottle:500|Vers sap ananas, meloen, mango en passievrucht|Chef Select||48,0.6,10.8,10.5,0.7,0.1,0,0.04
4056489681670|c24001||piece:10,pack:300|Vezelrijke theebiscuits|Sondey||454,8.6,67,18.2,5.4,15.7,1.3,0.59
20659523|=sweet||pack:200|Vijgen-amandelcake|Deluxe||286,5,51.2,48,9.3,4.7,0.5,0.2
20058203|=sweet||pack:330|Vijgencompote|Saveurs de Nos Régions||201,0.9,48,47,1.7,0.5,0.1,0.03
20384838|=drink|m|glass:250,bottle:500|Vitaminedrank|Saskia||17,0,4.1,4.1,0,0,0,0.01
20046613|c7111||slice:35,pack:800|Volkoren meergranenbrood|Lidl||243,13.1,35.3,1.1,7.5,3.8,0.5,0.78
4056489374794|c7815||piece:61.7,pack:370|Volkoren tortillawraps|Tastino||280.4,9.5,46,2.2,8,4.7,1,0.83
20388102|c7111||slice:35|Volkorenbrood fijn|Lidl||232,12.6,38.2,2.2,7,1.6,0.4,0.9
4056489053033|c7111||slice:28|Volkorenbrood fijn (228 kcal)|Lidl||228,10,39.1,0.9,7,1.4,0.2,0.9
4056489680468|=sweet||tbsp:10|Vruchtenhagel|Mister Choc||395,0,98.6,92.5,0,0,0,0
4056489303947|c24312||piece:40|Wafelek Roger mleczny|Lidl||502,7.1,58.3,36.6,,25.5,15.6,0.4
20858667|c7352||piece:10,pack:100|Wafle ryżowe musli|Castello||390,8,78,5,5,5,2,0.2
20146986|c7352||pack:100|Wafle ryżowe naturalne|Tastino||386,10,77,,,3.4,,
4056489305095|=drink|m|big bottle:1500|Water met appel-peersmaak|Saskia||1,0,0,0,0,0,0,0.04
20425258|=drink|m|glass:250|Water met citroensmaak|Saskia||1,0,0,,,0,,0
4056489817666|c39524||piece:80,pack:480|Waterijs citroen met dropstokje|Gelatelli||138,1,30,23,,1,0.8,0.15
20266929|=sweet||pack:200|Witte pasta met kokos|Mister Choc||581,5.4,51.3,51.2,0.9,39.2,13.2,0.3
20763015|c18066|m|glass:250,big bottle:1500|Woda mineralna|Saguaro||0,0,0,0,0,0,0,0.01
20055998,20056001|c18066|m|glass:250,big bottle:1500|Woda źródlana|Saguaro||0,0,0,0,0,0,0,0.01
4056489983507|c7815||piece:80,pack:320|Wrapy wysokobiałkowe|Lidl||293,18,37,1.5,6,7,1.4,1.08
4056489626794|=grain||pack:500|Zevengranenontbijt|Crownfield||343,12.4,64.2,2,8.9,2.1,0.4,0.3
4056489011606|c18022|m|cup:250|Zoethoutthee|Lord Nelson||1,0,0.2,0.1,0,0,0,0
20094683|c26039||portion:56,pack:168|Albacore tonijn naturel|Nixe||122,26,0,0,0,0.7,0.5,1.12
20050894|lalm|m|glass:200,pack:1000|Amandeldrink|Milbona||35,0.3,6,6,,1,0.1,0.1
4056489695332|lalm|m|glass:200,pack:1000|Amandeldrink ongezoet|Lidl||16,0.5,0,,0.2,1.5,0.1,0.15
4056489437604|=dairy|m|portion:250,pack:1000|Ayran|1001 delights||38,2.4,2.4,2.4,0,1.9,1.2,0.7
4056489687641|lalm|m|glass:250,splash:30,pack:1000|Bio amandeldrink|Vemondo||38,1.3,0.5,0.5,0.8,3.3,0.3,0.2
4056489452676|c26037||portion:50,pack:100|Bio gerookte zalm (łosoś wędzony)|Nautica||154,20.5,0,0,0,8,1.8,3.18
4056489997511,4056489041320,4056489989356|c18899|m|glass:250,pack:1000|Bio haverdrink (napój owsiany)|Vemondo||37,0.4,5.6,3.3,1,1.2,0.2,0.08
4056489986188|c19041|m|glass:200|Bio houdbare halfvolle melk|Milbona||50,3.5,5.2,5.2,0,1.6,1.1,0.1
4056489041313|lalm|m|glass:200,pack:1000|Bio napój migdałowy|Vemondo||22.6,0.5,2.4,2.3,0.1,1.2,0.1,0.1
4056489687610|c18899|m|glass:250,splash:30,pack:1000|Bio napój owsiany kakaowy|Vemondo||54,0.6,9.1,6.8,1,1.5,0.2,0.14
4056489695387|c18901|m|glass:225,pack:1000|Bio sojadrink (napój sojowy)|Vemondo||32,3,1,0.4,0.2,1.7,0.2,0.08
4056489037972,4056489153863|c22000||medium:50,large:60|Biologische eieren|Lidl||134.8,11.8,0.3,0.3,0,8.4,2.6,0.36
20934545|c12520||pack:120|Blue Rival, ser z niebieską pleśnią|Pilos||307,19,1.5,0,0,25,17,0.01
4056489064169|c28502||slice:15,pack:100|Boczek wędzony|Pikok||301,15.1,0.5,0.1,,26.5,7.6,2.16
20001872|c26030||piece:100,pack:500|Calamares|Ocean Sea||235,6.6,27.4,1.3,1.5,10.6,1.9,1.26
20024864|=dairy||pack:250|Cancoillotte (kaas)|Saveurs de Nos Régions||155,14,0,0,0,11,7.7,1.88
4056489567790|c18104|m|glass:200,big bottle:1000|Chocolademelk|Milbona||89,3.4,12,12,0,2.9,1.9,0.1
20618605|c39200|m|pack:1000|Chocoladevla|Milbona||94,2.7,13.7,10,0.5,3,2,0.15
20879730|c30315||slice:6,pack:200|Chorizo extra dulce|Sol&Mar||476,23,1.5,0.5,1.9,42,14,4.3
4056489810803|fchickenort||piece:160,pack:500|Cordon bleu|Chef Select||196,18,10,1,1.4,9,2.2,1
20002183|s01012||pack:200|Cottage cheese|Milbona||98,11.5,2.8,2.8,0,4.5,3,0.53
4056489537663|c19535|m|glass:200,pack:1000|Drinkyoghurt aardbei-kers|Milbona||32,3.1,4,3.4,0,1.2,0,0.1
20198473|c19535|m|pack:200|Drinkyoghurt aardbei-kers (200 ml)|Milbona||27,3.1,3.5,,,0.1,,
4056489217039|c12736||slice:20,pack:250|Extra belegen kaas|Milbona||379,24.8,0,0,0,31.1,19.4,2.02
20048402|c28963||pack:125|Filet z kurczaka, plasterki|Dulano||107,20,2,1.8,0.5,2,0.8,1.87
20760717|c30134||piece:50,pack:450|Frankfurterki z szynki|Pikok||232,18.5,0.4,0.3,0,17.4,6.6,2.25
20586218|c30134||piece:35,pack:350|Frankfurterki z szynki wieprzowej|Pikok||247,18.5,0.4,0.3,0,19,7.2,2
20146252|c12068||tbsp:20,pack:150|Fromello, serek z cebulą i szczypiorkiem|Pilos||250,5.8,4.9,3.8,,23,16,0.7
4056489374282|c28902||slice:18,pack:125|Gebraden fricandeau|Zwagerman||120,21.9,0.5,0.3,0.1,3.3,1.4,
4056489792390|c28964||slice:15,pack:150|Gebraden kalkoenfilet|Zwagerman||103,18,2,0.9,0.3,2.5,0.8,1.97
4056489548867|c28964||slice:15,pack:125|Gebraden kalkoenfilet (125 g)|Zwagerman||97,20,0.7,0.7,0,1.6,0.5,1.7
4056489681021|c28902||slice:20,pack:150|Gegrilde beenham|Zwagerman||112,21,1.4,0.5,0,2.5,1,1.7
4056489476139|c28902||slice:30,pack:125|Gegrilde beenham (128 kcal)|Zwagerman||128,19.1,2.4,1,0.1,6,2.3,2.06
4056489471554|c12736||tbsp:25,pack:250|Geraspte Goudse kaas 48+ jong belegen|Milbona||381,25.1,2.4,0,0,30.1,18.3,1.88
4056489405757|c12736||handful:30|Geraspte kaasmix|Milbona||329.8,28,2,0.5,0,23.5,15.7,1.67
4056489129691|c19590||handful:30,pack:200|Geraspte mozzarella|Milbona||331,25,2,0.1,0,24.5,15.9,1.3
4056489680536|c28963||slice:9.4,pack:150|Gerookte kipfilet|Zwagerman||134,18.8,2.7,1.3,0.6,5.2,1.9,2.1
20177089|c26037||pack:100|Gerookte Noorse zalm (łosoś wędzony)|Nautica||162,20.4,0,0,0,9,1.4,6.32
20465834|c12303||pack:100|Gouda, ser topiony kremowy|Pilos||222,12,7.4,5.6,0,16,11,2
4056489788614|c12736||slice:20|Goudse kaas 30+ jong|Milbona||264,26,0,0,0,17.8,11.2,0
20047573|c12736||slice:20,pack:400|Goudse kaas 48+ jong|Milbona||361,25,0.1,0.1,0,29,19,1.67
20968007|c12736||slice:28,pack:190|Goudse kaas jong|Milbona||370,25,0,0,0,30,21,1.9
20089238|c12736||slice:20,pack:400|Goudse kaas jong, plakken|Milbona||373,23.5,0,0,,30.6,21.2,1.8
20155520|c12120||tbsp:8,portion:20,pack:200|Grana Padano|Milbona||398,33,0,0,0,29,18,1.5
20047559|c19860||portion:125,pack:1000|Griekse stijl yoghurt 10% vet|Pilos||121,4.6,3.2,3.2,0.5,10,6.6,0.1
20416690|s01256||portion:200,pack:1000|Griekse stijl yoghurt 2% vet|Milbona||58,6,4,4,0,2,1.4,0.13
4056489020196|c19587||portion:150,pack:600|Griekse stijl yoghurt met fruit (4 x 150 g)|Milbona||122,2.5,13.8,13.2,0.5,6.2,4.2,0.14
20651749|mporkbeef||portion:125,pack:1000|Half-om-half gehakt|Lidl||214,18.6,0.4,0.1,,15.2,7.4,0.2
4056489549413|c19041|m|glass:200,pack:1000|Halfvolle melk|Milbona||46,3.4,4.6,4.6,0,1.5,1,0.09
20426613|c19593|m|portion:250,pack:1000|Halfvolle milde yoghurt|Milbona||51,5,4.2,4.2,0,1.6,1,0.15
20329358|c19587|m|portion:150,pack:1000|Halfvolle vanilleyoghurt|Milbona||82,3.2,14,12.3,,1.5,1,0.1
4056489208907|c16591||tsp:5,thin spread:7,pack:500|Halvarine bewust|Vita D'or||405,0,0,0,0,45,9.2,0.01
4056489336396,20234836|c16591||tsp:5,pack:500|Halvarine goed begin|Vita D'or||346,0,1.1,0,0,38,11.3,0.33
20481148|=meat||portion:50,pack:250|Hamburgery wieprzowe|Dania Express||214,15,6.6,0.6,1,14,3.6,2
4056489474784|=dairy||pack:300|Haver variatie op yoghurt ongezoet|Vemondo||106,2.1,9,3.3,1.2,6.6,4.7,0.09
4056489695301|c18899|m|glass:250,pack:1000|Haverdrink|Lidl||34,0.7,6.4,3.6,0.5,0.5,0.1,0.1
4056489216162|lpud||pack:200|High protein chocoladepudding|Milbona||76,10,5.2,4,0.9,1.5,1,0.12
4056489582311|lskf||pack:125|High protein deser twarogowy solony karmel|Pilos||100,8,8.1,5.8,,3.9,2.4,0.26
4056489723233|=dairy||pack:350|High protein drink aardbei|Milbona||65,10.6,5.3,5.3,0,0.2,0.1,0.13
4056489723240|=dairy|m|pack:330|High protein drink banaan (napój bananowy)|Milbona||63,10,5.2,5.2,0,0.2,0.1,0.13
4056489751076|lskf||pack:200|High protein jogurt bananowy|Milbona||74,10,7.3,6.2,0.1,0.3,0.2,0.23
4056489216216|lskf||pack:200|High protein kwark vanille|Milbona||66,12.5,3,2.4,0,0.4,0.3,0.14
4056489472261|lpud||pack:200|High protein pudding hazelnoot|Lidl||77,10,5.8,4.8,0.2,1.5,1,0.19
4056489857334|lpud||pack:200|High protein rijstdessert|Milbona||93,7.7,10.4,3.6,0.1,2.3,1.5,0.3
4056489567684,20919801|c19041|m|glass:200,pack:1000|Houdbare halfvolle melk|Milbona||48,3.5,4.8,4.8,0,1.6,1.1,0.09
4056489109556|c19023|m|glass:250,pack:1000|Houdbare volle melk|Milbona||65,3.4,4.8,4.8,0,3.6,2.5,0.11
4056489306344|c25621||tbsp:25,pack:160|Hummus klasyczny|Vemondo||277,7.8,9.5,1.9,5,22,2.3,0.82
20901882|c25621||tbsp:25,pack:160|Hummus klasyczny|Chef Select||272,7.9,9.5,2.2,6.9,21,2.2,1.4
4056489546993|c25621||tbsp:15,pack:200|Hummus met peperpasta en cashewnoten|1001 delights||315,6.9,9.9,2.4,5.6,26.3,2.7,1.21
4056489220268|c25621||tbsp:25,pack:200|Hummus ras el hanout|Chef Select||286,6.3,11.3,1.7,,22.8,2.2,1.18
4056489374534|c25621||tbsp:20,pack:200|Hummus zongedroogde tomaat|Lidl||297,5,8.8,3.4,4.9,25.8,2.4,1.1
20147242|c22000||medium:50,large:60|Jaja z wolnego wybiegu|Złota Nioska||124.6,11.2,0.5,,0,8.6,2.6,0
20857967|c19593||pack:200|Jogurt naturalny|Pilos||69,4.9,5.7,5.7,,3,2,0.1
20761776|c19860||portion:150,pack:400|Jogurt naturalny typu greckiego|Pilos||125,3.8,5,5,0,10,6,0.1
4056489745518|lsky||portion:125,pack:330|Jogurt naturalny wysokobiałkowy (330 g)|Pilos||67,11,3.6,3.6,0,0.4,0.2,0.23
20710699|c19587||portion:150,pack:400|Jogurt owoce leśne|Pilos||88,3.4,11.5,10.8,0.2,2.7,1.8,0.13
4056489585480|lkab||pack:90|Kabanosy drobiowo-wieprzowe|Pikok||545,27,4.9,1.8,0.5,46,16,2.1
20149307|lkab||piece:25,pack:400|Kabanosy klasyczne drobiowe z dodatkiem wieprzowiny|Pikok||428,21,6.4,2.3,,35,13,3.1
4056489654933|c26030||piece:100,pack:400|Kabeljauwburger|Lidl||218,13,16.9,0.9,0.8,10.8,0.8,1.1
4056489052708|c16591||tsp:5,thin spread:7|Keukenmargarine|Vita D'or||720,0,0,,,80,31.9,0.89
4056489812548|s07916||piece:100,slice:10|Kiełbasa śląska z szynki|Pikok||245,17,1.4,1.1,,19,7.5,
4056489922018|s07916||slice:16|Kiełbasa wieprzowa z dodatkiem mięsa baraniego|Pikok||341,21,3,0.8,1.2,27,10,4.75
4056489717447|c20914||portion:100,pack:180|Kiełbaski roślinne w stylu węgierskim|Vemondo||297,22.8,13.1,3.4,5.7,15.8,4.2,1.59
20951320|c36027||piece:18|Kipnuggets (chicken nuggets)|Culinea||230,10.9,16.5,1.5,1.6,13,2.1,1.33
20352868|s05058||piece:130,pack:500|Kipschnitzels|El Tequito||205,16.1,16.1,1.6,1.1,8.2,1.1,1.73
4056489625476|c22000||medium:50,large:60|Kipster eieren|Lidl||132,12.3,1.6,0.2,0,9.1,3.1,0.15
4056489535768|=dairy||tbsp:8,pack:400|Koffiecreamer|Milbona||552,1.8,62,9.6,,33,29,0.52
20047610|=dairy||pack:500|Koffiemelk|Lidl||165,8.1,13.8,13.8,,8.6,6.2,
4056489412175,4056489724087|=dairy||portion:60,pack:400|Kokos variatie op yoghurt|Vemondo||97,0.8,4.9,1.2,0.5,8.1,7.6,0.06
4056489346364|c18907|m|pack:250|Kokos-rijstdrink|Vemondo||19,0,2.8,1.9,0.1,0.9,0.9,0.29
4056489760849|c26030||piece:100,pack:200|Koolvisburger|Lidl||191,13.1,12.7,0.2,0.9,9.5,0.9,1.07
4056489813286|c26010||piece:60|Koreczki śledziowe po kaszubsku|Nautica||189,11.4,6,6,,13.3,1.3,3.2
4056489813279|lher||pack:230|Koreczki śledziowe w oleju|Nautica||198,11,4.7,3.8,0.5,15,1.5,0.82
4056489219521|s05058||portion:90,pack:220|Krokante kipschnitzel|Lidl||235,12.3,17.6,1.4,5.3,11.7,0.8,0.82
4056489155638|s05058||piece:130,pack:500|Krokante schnitzels|Lidl||243,12.6,19,1.6,,12.8,1.8,1.27
4056489814795|lskf||portion:200,pack:400|Latte macchiato kwarkdessert|Pilos||49,7.4,4,3.5,0.5,0.2,0.1,0.1
20933876|c26036||portion:125,pack:500|Łosoś atlantycki, porcje fileta ze skórą|Gastronomia Di Mare||204,22.2,0,0,0,12.8,1.6,0.09
4056489564775,4056489564768|c19644||portion:150,pack:500,big pack:1000|Magere kwark|Milbona||52,8.5,4.6,4.6,0.5,0,0.1,0.09
20288723|c16591||tbsp:10,pack:1000|Margaryna roślinna 20%|Lidl||180,0,0,0,,20,6,1
20857998,4056489061052|c16400||tsp:5,tbsp:12,pack:200|Masło ekstra 82%|Pilos||744,0.7,0.7,0.6,0,82,55,0.02
4056489059622|s05305||portion:125|Mięso mielone z fileta z piersi indyka|Lidl||106,22,0,0.2,,1.9,1.5,0.88
4056489119029|c36304||portion:150,pack:300|Mięso z fileta z piersi indyka|Lidl||109,22,0.5,0.2,,2,0.6,0.17
4056489283423|c19060|m|glass:250,pack:1000|Mleko bez laktozy UHT 1,5%|Pilos||46,3.3,4.8,4.8,0,1.5,1,0.1
20820282|c19023|m|glass:250,pack:1000|Mleko świeże 3,2%|Pilos||60,3.2,4.7,4.7,,3.2,2,0.1
20062057|c19060|m|glass:250,pack:1000|Mleko świeże bez laktozy 2%|Pilos||49,3,4.7,4.7,0,2,1.2,0.1
20820268|c19041|m|glass:150,pack:1000|Mleko UHT 1,5%|Pilos||46,3.3,4.8,4.8,,1.5,1,0.1
4056489167501|c19590||pack:125|Mozzarella|Pilos||226,17.5,0.8,0.8,0,17,12,0.4
20531805|c19590||slice:20,pack:125|Mozzarella di bufala Campana DOP|Lidl||268,14.5,0.8,0.8,,23,15,0.5
20097776|s01028||pack:125|Mozzarella light|Milbona||165,20.5,1.5,0,1.5,8.5,6,0.5
4056489346357|lalm|m|glass:250,pack:1000|Napój migdałowy bez cukru|Vemondo||14,0.5,0,0,0.2,1.2,0.1,0.13
4056489989363|c18899|m|glass:250,splash:30,pack:1000|Napój owsiany barista|Vemondo||60,0.9,6.3,2,1,3.2,0.2,0.11
4056489530268|c26037||slice:25,pack:200|Noorse gerookte zalm|Lidl||151,20.5,0,0,0.1,7.7,1.1,3.2
4056489025115|c26046||piece:17,pack:250|Paluszki surimi|Ocean Sea||136,8.3,15.3,3.3,0.1,4.9,0.4,1.97
4056489876601|=dairy||pack:125|Parmesan style (kaasalternatief)|Way To Go||454,18.9,25.2,1.8,9.1,28.8,5.4,1.56
20516901|c12120||pack:100|Parmigiano Reggiano|Milbona||402,32.4,0,0,0,29.7,19.6,1.63
20806088|c12120||tbsp:8,portion:20,pack:100|Parmigiano Reggiano shavings|Lovilio||402,32,0,0,,30,20,1.5
4056489444435|c30131||pack:180|Parówki z filetem z indyka premium|Pikok||226,14,1.7,0.8,0.5,18,5,1.67
4056489357391,4056489921028|c30134||piece:41.6,pack:500|Parówki z szynki wieprzowej premium|Pikok||277,14,1.3,1.1,,24,8.4,1.9
4056489301738|c36017||portion:150|Paski z piersi kurczaka|Lidl||102,20.6,0.2,,,2.2,,
4056489508274|c8211||slice:30,pack:95|Pasztet z indyka|Pikok||309,10,2,0.5,2,29,3.5,1.1
20187071|=meat||pack:500|Pieczeń rzymska (Hackbraten)|Pikok||234,10.8,9.5,0.5,,17,5.7,1.7
4056489284383|c36027||pack:400|Polędwiczki z piersi kurczaka|Chef Select||171,18.3,7.6,0.6,0,7.5,0.7,1.73
4056489582892|lpud||pack:200|Pudding wysokobiałkowy karmelowy|Lidl||80,10,6.7,4.9,0,1.5,0.9,0.1
4056489796237|c19585||tbsp:25,pack:250|Ricotta|Milbona||150,7.5,2.9,2.9,0,12,8.4,0.29
20487935,4056489549017|c16400||tbsp:25,pack:250|Roomboter ongezouten|Milbona||748,0.6,0.8,0.8,0,82.5,53.6,0.05
20336837|c20914||portion:100,pack:500|Roślinne filety kukurydziane (Corny filets)|Toppo||207,4.7,29,4.8,2.5,7.1,0.6,1.2
4056489476627|c6254||portion:200,pack:500|Rundergehakt|Lidl||220,19.7,0.6,0.2,,15,5.6,0.23
20158712|c30176||slice:30|Saksische leverworst|Zwagerman||240,14,0.8,0.7,0.5,20,7.3,
4056489450139|c12060||slice:30,pack:400|Salad cheese (saladekaas)|Lidl||247,16,0.8,0.8,,20,17.9,2.5
20073664|c30350||pack:100|Salami dojrzewające z papryką|Pikok||440,22,2.4,1.2,0,38,14,2.85
4056489766537|c30350||slice:6,pack:80|Salami wieprzowo-wołowe|Pikok||391,21,2.4,2,,33,12,3.24
20849580|c30350||slice:6,pack:80|Salamini italiani alla cacciatora|Italiamo||404,24,0.5,0.5,,34,11,4.5
4056489131304,4056489131311|c22000||medium:50,large:60|Scharreleieren|Lidl||132,12.3,0.2,0.2,0,9.1,3,0.39
4056489472346|c36017||portion:150|Scharrelkipfilet naturel|Zwagerman||101,17.5,3,,0.5,2,,1.87
20980443|c12736||pack:350|Ser podpuszczkowy|Bluedino||343,25,0,0,0,27,17,1.3
20980610|c12736||slice:20,pack:300|Ser salami|Pilos||343,25,0,0,0,27,17,1.3
4056489129622|c12300||slice:18|Ser topiony w plastrach|Pilos||231,13.7,6.1,6,,16,0.8,3.1
20762186|c19715||portion:150|Serek waniliowy|Pilos||127,6,11,10.8,0.3,6.5,4.2,0.11
20465384|s01016||pack:200|Serek wiejski lekki 3%|Pilos||80,11,2.3,2.3,0,3,2,0.64
20858018|s01012||tbsp:25,pack:200|Serek wiejski naturalny|Pilos||99,11,2.5,2.5,,5,3,0.64
4056489118190|lskf||portion:125,pack:500|Skyr vanille|Milbona||54,8.8,4.1,3.3,0.1,0.2,0.1,0.1
20544508|lher||fillet:60,pack:600|Śledzie wiejskie|Nautica||188,9.4,7.6,5.8,0.8,13.1,2.9,2.91
4056489117575|c12303||pack:200|Smeerkaas|Milbona||283,11.2,7,,,23,15.2,2.16
4056489475200|c12303||tbsp:10,pack:200|Smeerkaas light|Milbona||135,17,2.8,2.8,0,7.2,5,1.9
4056489475187|c12303||pack:200|Smeerkaas naturel|Milbona||250,12,3.3,2.9,0,21,14,0.61
4056489466598|c19694||portion:150,pack:500|Soja variatie op yoghurt|Vemondo||47.2,4.2,2.1,0,0.6,2.2,0.4,0.18
4056489695370|c18901|m|glass:150,pack:1000|Sojadrink gezoet|Vemondo||40,3,3.1,2.5,1.1,1.7,0.2,0.4
4056489689720|c18901|m|glass:250,pack:1000|Sojadrink high protein (napój sojowy wysokobiałkowy)|Vemondo||50,5,2.4,2.4,0,2.2,0.3,0.21
4056489219507|c20914||piece:90|Spinazie-kaasrondo|Vemondo||232,11.1,21.7,1,2.5,10.6,4.5,1.18
4056489766315|c20914||portion:100,pack:200|Sznycel roślinny|Vemondo||223,15.3,16.3,3.1,2.9,10.1,0.9,1.7
4056489185161|c28964||slice:22,pack:250|Szynka z fileta z indyka|Pikok||115,19,2.7,2,0.6,3,0.9,2
4056489717591|c20904||portion:100|Tofu|Vemondo||120,13.6,0.4,0.4,2.2,6.9,1.1,0
4056489068822|c20904||portion:90,pack:180|Tofu BBQ|Grill & Fun||132,13,1.5,0.5,1,8,1,1.5
4056489067566|c20904||portion:100,pack:180|Tofu naturalne|Vemondo||125,12,2.3,0.5,0.1,7.5,1,0.2
4056489332831|c20904||portion:100,pack:180|Tofu teriyaki|Vemondo||127,13,3,1.7,1,7,0.9,1.18
4056489067740|c20912||portion:100,pack:180|Tofu wędzone|Vemondo||138,14,2,0.5,1,8,1.1,1
4056489254683|c26039||pack:150|Tonijn naturel (tuńczyk w sosie własnym)|Nixe||119,27.8,0,0,0,0.9,0.3,0.9
20858087|ltwc||portion:100,tbsp:25,pack:250|Twaróg chudy|Pilos||96,20,3.5,3.5,,0.2,0.1,0.05
20858100|ltwt||portion:100,tbsp:25,pack:250|Twaróg tłusty|Pilos||148,15,4,4,,8,5.2,0.05
20046699|c39229|m|portion:150,pack:1000|Vanillevla|Milbona||88,2.5,13,9,0,2.9,1.9,0.12
4056489625025|c20914||portion:113.5,pack:227|Vegan burger|Vemondo||165,14,1.3,0,6.7,10,0.9,1.2
4056489697565|c20914||portion:100,pack:200|Vegan nuggets|Vemondo||285,15.7,24.4,2.4,4.2,12.7,1.2,1.71
4056489474760|=dairy||slice:25,pack:200|Vegan plakken goudasmaak|Vemondo||268,0.3,18.5,0.2,0.2,21.4,18.7,2.02
4056489219538|c20914||portion:100|Vegan shoarma|Chef Select||163,18,6.9,0.7,,5.7,0.7,1.22
20330750|c20914||piece:90,pack:100|Vegetarische burger|Lidl||170,17.5,14.3,3.7,3.7,3.9,0.5,1.53
4056489219286|c20914||portion:80,pack:160|Vegetarische champignonburger|Chef Select||184,8.6,9.2,1.5,4.9,11.4,3.7,1.5
4056489340317|=legume||pack:150|Vegetarische filet americain|Vemondo||308,3.8,12.1,4.4,,26.6,2.2,1.38
4056489052722|c16591|m|tbsp:20,pack:750|Vloeibaar bakken en braden|Vita D'or||795,0.3,0.5,0.5,0,88,8,0.02
4056489052715|c16591|m|tbsp:10,pack:500|Vloeibare margarine met olijf|Vita D'or||675,0,0,0,,75.1,8.1,0
4056489564782|c19644||portion:150|Volle kwark|Milbona||124,7.6,4,4,0.5,8.6,5.9,0.11
20054724|c19644||portion:150|Volle kwark (fromage blanc)|Milbona||122,8.2,2.7,2.7,,8.8,5.6,0.1
20919818,4056489155041,4056489739432|c19023|m|glass:200,pack:1000|Volle melk|Milbona||65.4,3.3,4.8,4.2,0,3.6,2.4,0.11
4056489484844|c22000||medium:50,large:60|Vrije-uitloopeieren|Lidl||132,12.3,0.2,,0,9.1,3.1,0.37
4056489785194|c20914||portion:100|Wegańskie plastry kanapkowe|Vemondo||104,4.2,8.8,0.7,3.5,5,0.4,3.2
4056489663560|c30134||piece:50|Wienerki z cielęciną|Pikok||289,16,2.2,1,,24,10,1.57
20298340|c19587||pack:125|Yoghurt granaatappel|Milbona||91,3.1,12.6,12.6,,3.2,1.9,0.28
4056489032458|c26036||portion:125,pack:250|Zalmfilet|Ocean Sea||206,20,0,0,0.1,14,1.7,0.2
4056489655800|=grain||portion:40|Aardappelkroketten|Harvest Basket||178,2.4,23,1,2.2,8,1,0.89
20058210|c4018||portion:200|Aardappelpuree van vitelotte|Deluxe||109,1.7,14,1.4,,4.8,2.4,0.63
4056489440116|c15000||handful:30,pack:500|Amandelen|Alesto||621,24.5,4.8,4.8,12.1,53.3,4.3,0.01
20558123|c15000||handful:30,pack:150|Amandelen geroosterd en gezouten|Alesto||643,24.9,5.8,3.8,8,56,4.8,0.8
20253929|c13716||slice:35,pack:567|Ananas w plastrach|Freshona||56,0.5,13,13,1,0.5,0,0.01
4056489100553|c13716||slice:35,pack:340|Ananasstukjes|Freshona||56,0.5,13,13,1,0.5,0,0.01
20003999|c13716||slice:35,pack:565|Ananasstukjes op lichte siroop|Freshona||64,0.5,15,15,,0.5,0,0.01
4056489223139|c13187||pouch:100,tbsp:15,pack:350|Appelmoes 0% toegevoegde suikers|Freshona||57,0.3,12.5,11.6,1.4,0.4,0.1,0.01
20004330|c11004||piece:30,pack:670|Augurken|Freshona||33,1,5.6,4.5,1.5,0.1,0.1,1.2
20622411|c11004||piece:30,pack:670|Augurken voor burgers|Freshona||39,0.4,7.8,7.7,1.2,0.4,0.1,0.7
4056489546849|c11046||tsp:4|Bakpoeder|Belbake||139,0.6,33.8,0.9,0.5,0.5,0.1,57.5
4056489739845|=dish||pack:800|Balletjes in tomatensaus|Kania||113,7,6.3,2.6,0.7,6.4,1.7,1.1
4056489940357|=dish||portion:40,pack:160|Bao buns jackfruit|Lidl||257.5,5,42,11,3.8,7,3,0.73
4056489845171|c9119||portion:75,pack:1000|Basmatirijst|Taste Of||353,8.2,78,0.2,1.2,0.5,0.1,0.01
20564353|=sauce||tbsp:15,pack:365|Belgian style pickles|Kania||43,0.8,7.9,4.7,,0.5,0.2,3.2
20763992|=nut||pack:150|Bio kokoschips (chipsy kokosowe)|Alesto||677,7.7,7.4,7.4,16,65,57,0.09
4056489281795|c20217||handful:20,pack:80|Bio rukola|Chef Select||19,2.9,0.2,0.2,2.6,0.2,0.1,0.05
20620387|c9102||portion:90|Bio ryż brązowy długoziarnisty|Golden Sun||361,7.5,77.4,1.2,1.9,1.9,0.5,0.02
20995751|c9870||portion:80,pack:500|Bio volkoren penne|Combino||343,13,65,4.3,7,1.9,0.6,0
20764265|=legume||pack:400|Black eyed beans (zwarteogenbonen)|Sol&Mar||110,6.4,17,0.5,3.3,0.7,0.2,0.56
20095260|=dish||portion:125,pack:1000|Bladerdeeg met feta en spinazie|Eridanous||269,7.8,28.6,2.8,1.5,13.4,5,0.98
20003937|c11114||portion:210,pack:400|Bolognesesaus|Combino||82,3.9,6.3,4.6,1.4,4.3,1.8,0.79
4056489179733|c20057||portion:150|Broccoli (diepvries)|Lidl||29,2.7,2.4,2.3,2.3,0.4,0.1,0
20149642|c7500||tbsp:10,pack:750|Bułka tarta|Lidl||355,12.5,71,5.8,7.3,1.2,0.2,0.8
20900229|c20003||portion:150,pack:520|Buraczki zasmażane z cebulką|Freshona||71,1,13,12,1.4,2,0.4,0.67
20849917|c25157||portion:250,pack:300|Cappelletti al prosciutto crudo|Chef Select||297,11.2,49.7,1.9,,5.6,2.3,1.18
20908157|c15054||handful:30,pack:200|Cashewnoten dry roasted pittig|Alesto||596,18.3,28,5.9,3.9,44.8,8.7,2.3
4056489547907|c15054||handful:30|Cashewnoten gebrand en gezouten|Way To Go||610,16.8,26.6,5,3.3,47.8,,0.69
20267605|c15054||handful:30,pack:200|Cashewnoten ongebrand (orzechy nerkowca)|Alesto||600,20.5,19.8,6.5,5.2,47.6,9,0.02
20774486|c25912|m|bowl:300,pack:800|Champignonsoep|Kania||54,1.3,4.4,0.5,0.2,3.4,0.4,0.75
20469320|c11107||portion:120,pack:330|Cherrytomatensaus|Italiamo||44,1.2,8,7.4,0,0.5,0.1,0.5
4056489154372|c15047||tbsp:10,pack:200|Chiazaad|Crownfield||442,16.5,7.7,0,34.4,30.7,3.3,0.04
20652135|=dish||portion:125|Chilli cheese nuggets|Chef Select||257,8.2,25.3,2,2.8,13,5.3,1.38
20103699|c9821||portion:80,pack:250|Chow mein noodles|Combino||364,11.8,75.6,1.7,2.9,1,0.4,0.24
20690168|c13111||handful:20,pack:40|Chrupiące plasterki jabłka|Alesto||344,2.3,75,68,17,0.5,0.1,0.02
20850586|c9810||portion:100|Conchiglioni|Deluxe||353,14,70,3.1,3,1.2,0.3,0
20004408|c20014||portion:100,pack:680|Czerwona kapusta w zalewie octowej|Freshona||59,1.4,11.1,10.4,0,0.2,0.1,0.5
4056489431138|c20084||portion:250,pack:800|Erwten|Freshona||69,5.2,9,3.1,4.6,0.3,0.1,0.08
20009847|c20194||portion:200,pack:420|Fasola biała w sosie pomidorowym|Lidl||83,4.1,12.4,5,5.9,0.6,0.2,0.85
4056489666028|c20524||portion:255|Fasola czerwona kidney|Freshona||99,7.5,13,0.5,6,0.6,0.1,0.5
20173074|=veg||portion:100|Gebakken uitjes (cebulka prażona)|Lidl||590,6,40,9,5,44,21,1.18
4056489150220|=fruit||portion:30,pack:125|Gedroogde mango|Lidl||330,2.7,71,51.7,7.7,1.7,1.7,0.13
4056489983309|=dish||pack:250|Gefrituurde bladerdeegsticks met edamame|Vitasia||272,8,23.2,3.9,3.5,15.6,4.1,0.9
4056489011774|c20083||portion:200,pack:800|Gehakte spinazie|Freshona||24,2.3,1.7,0.9,,0.4,0,0.06
20069490|c11179||portion:60,pack:190|Genovese style pesto|Baresa||364,4.1,4.8,2.5,2.6,35.9,4.3,1.92
20058401|=dish||portion:300|Geroosterde kip met aardappelpuree|Lidl||84,5.6,7.1,0.5,0.9,3.5,1.4,0.8
4056489041917,4056489891437|c26264||portion:200|Gnocchi classic|Combino||152,4.2,32,0.2,1.1,0.5,0.2,0.63
4056489883616|c25948||tbsp:12,pack:120|Groentebouillon|Kania||10,0.5,0.5,0.5,0.5,0.5,0.2,0.95
4056489762478|c20274||portion:200,pack:450|Groentepannetje Italiaanse stijl|Freshona||52,1.6,4.2,3.3,2.1,2.7,0.9,
20774462|c25903|m|bowl:300,pack:800|Groentesoep|Kania||30,1.5,2.8,0.9,0.5,1,0.4,0.66
20715533|s06169||tsp:5,pack:700|Hot chilisaus|Kania||190,0.4,45.3,41.7,1,0.3,0.1,2.4
4056489554899|c9119||portion:65|Jasmijnrijst|Golden Sun||351,6.7,78.8,0,1,0.8,0.2,0
20932367|=grain||pack:400|Kasza orkiszowa|Kuchnia Lidla||339,11,63,5.9,9.6,2.6,0.6,0.01
4056489987758|c11008||tbsp:18,tsp:6|Ketchup łagodny|Lidl||114,1.7,25,22,0,0,0,2.4
4056489119074|c11008||tbsp:18,tsp:6,pack:560|Ketchup pikantny|Kania||144,1.8,32.1,29.8,2.2,0.1,0.1,2.85
20302313|=legume||portion:215,pack:430|Kidneybonen en maïs in tomatensaus|Freshona||81,4.8,12,5.7,4.5,0.5,0.1,1.1
20468583|c20532||tbsp:20,pack:540|Kikkererwten (ciecierzyca)|Sol&Mar||117,6.3,15,1.2,7.6,2.4,0.5,0.4
4056489152903|fkimchi||tbsp:20,portion:80,pack:190|Kimchi|Vitasia||53,1.3,10.5,9.6,1.5,0.3,0,1.97
4056489811312|fkimchi||tbsp:20,portion:80,pack:290|Kimchi ostre|Freshona||46,1.8,8,2.5,1.8,0.4,0.1,2.7
4056489145448|c25947|m|cup:250,pack:340|Kippenbouillon|Lidl||12,1.5,0.2,0.1,,0.6,0.2,0.83
20774479|c25908|m|bowl:300,pack:800|Kippensoep|Kania||24,2.2,2.2,0.2,0.2,0.7,0.2,0.08
4056489717331|=dish||portion:66.7|Kluski drożdżowe na parze|Chef Select||253,7.8,48.9,2.1,,2.8,0.4,0.87
4056489314851|c13187||portion:90,pack:360|Knijpfruit wortel, mango, banaan en appel|Lupilu||58,0.8,11.6,10.7,2.1,0.5,0.1,0.05
4056489146735|c11168||tbsp:18|Knoflooksaus|Kania||282,1,11.2,7.8,0.2,25.7,2,1.27
4056489104254|c15007||handful:25,pack:250|Kokosrasp|Belbake||680,7.4,8.4,6.6,14.8,65.2,61.6,0.05
4056489445029|c20268||tbsp:20,tsp:7,pack:200|Koncentrat pomidorowy 30%|Kania||106,7.3,18.5,16.5,3.9,0.3,,
4056489372134|c31016||tsp:5,tbsp:14|Kristalsuiker|Lidl||400,0,100,100,0,0,0,0
4056489682653|c20587||portion:150,pack:400|Linzen (blik)|Lidl||88,6.4,12.1,0.5,4,0.6,0.5,0.02
20047900|c4025||portion:200,pack:750|Łódeczki ziemniaczane|Lidl||127,2.2,21,0.5,2.3,3.3,0.6,0.61
4056489793120|c25674||portion:200,pack:400|Loempia's met kip|Chef Select||155,5.9,17,,,6.6,,0.55
20153229|c20066||tbsp:15,pack:285|Maïs knapperig (kukurydza)|Freshona||77,2.6,11.5,5.5,2.8,1.7,0.3,0.28
4056489810964|c9436||tbsp:12,cup:150|Mąka luksusowa typ 550|Kuchnia Lidla||346,11,71,0.5,2,1.6,0.3,0
20052652|c9436||tbsp:12,cup:150,pack:1000|Mąka pszenna typ 650|Lidl||346,12,70,2.2,2.1,1.5,0.4,0
20492748|c13011||piece:24,pack:1000|Medjoul dadels|Deluxe||273,3.1,62,48,6.3,0,0,0.03
4056489617822|c9821||portion:62.5,pack:250|Mie noedels|Vitasia||361,11.1,74.8,2.1,3.1,1.2,0.4,0.4
20168414|=nut||pack:175|Mieszanka nasion|Alesto||541,29.1,19.4,2.2,7,37,5.5,0.03
20005726|c15048||handful:30,pack:200|Mieszanka studencka classic|Alesto||531,13.1,33.9,31.4,7,36.5,4.5,0.02
4056489694397|c15000||handful:30,pack:200|Migdały prażone|Alesto||668,26.4,3.2,3.2,10.4,57.8,5.1,0.02
4056489535645|c20272||handful:30|Mix sałat|Lidl||16,1.5,0.9,,,0.2,,
20561338|c18041|m|tbsp:15,pack:400|Mleko kokosowe light|Freshona||127,0.9,1.1,0,0.6,13.2,12.5,0.07
4056489475644|=sauce||tbsp:15|Muhammara|Lidl||192,3.1,15.5,5.6,5,12,1,0.44
4056489584421|c13187||pouch:100,tbsp:15,pack:200|Mus jabłko & morela|Solevita||55,0.4,12.3,10.2,1.3,0.2,0,0.01
20949150|c15047||tbsp:10,pack:160|Nasiona chia|Alesto||433,21.3,5.1,1,33,29,3.3,0
20047238,20816445|c15048||handful:30,pack:200,big pack:500|Notenmix (mieszanka orzechów)|Alesto||646,20.4,6.4,4.2,8.5,58,6.4,0.01
4056489784449|s11941||large:110|Ogórki małosolne|Chef Select||15,1.2,2,1.6,1.1,0.5,0,0.6
4056489973034|c17270|m|tbsp:10,tsp:5,pack:500|Olijfolie classico|Primadonna||828,0,0,0,0,92,14,0
4056489268758|c9810||portion:100,pack:500|Orecchiette arcobaleno (gekleurde pasta)|Lidl||378,12,78,2.6,,1.3,0.5,0.32
4056489033042|c15004||handful:30,pack:200|Orzechy laskowe prażone (hazelnoten)|Lidl||723.3,14.3,3.5,3.5,8.2,70.5,6.8,0.03
20005702|c15002||handful:30,pack:200|Orzeszki ziemne w skorupce o smaku paprykowym|Alesto||561,15,44,7.5,4.8,35,4,2.16
20984045|c15002||handful:30|Orzeszki ziemne w skorupce o smaku zielonej cebulki|Alesto||519,14.7,43.9,8.4,,30.5,4.2,2.4
4056489475637|=dish||pack:300|Oude-kaassalade|Chef Select||418,8.3,6.8,3.1,0.6,39.4,10.6,1.35
20422103|=veg||portion:5,pack:170|Papryczki chili w oleju|Italiamo||336,1,2.5,0.5,3.4,35,6,2.4
20146467|fpeppersswe||piece:30,pack:650|Papryka konserwowa|Freshona||34,0.8,6.3,6.3,0.8,0.1,0.1,0.38
20004385|fpeppersswe||piece:30,pack:650|Papryka pomidorowa czerwona ćwiartki|Freshona||38,0.7,6.7,6.7,2,0.2,0.1,1.15
20164041|c20260||glass:250,tbsp:15,pack:700|Passata|Freshona||36,1.7,6.4,5.7,2,0.1,0,0.5
4056489302407|=sauce||tbsp:15,pack:115|Pasta ze słonecznika i suszonych pomidorów|My best veggie||298,7.1,3.9,3.7,4.2,27.3,2,1.4
4056489496670|c11107||portion:120,pack:480|Pastasaus|Combino||67,1.4,6.4,5.3,1.3,4.1,0.4,0.95
20300623|c11107||portion:200,pack:400|Pastasaus arrabbiata|Combino||49,1.3,5.4,4.8,1.6,2.1,0.3,0.8
4056489764724|=sauce||portion:235,pack:470|Pastasaus carbonara met pancetta en kaas|Combino||154,3,5,0.8,0.1,13.5,7,0.7
20037154|c11107||portion:200,pack:420|Pastasaus met basilicum|Combino||45,1.3,6.2,4.4,2,1.2,0.2,0.8
20003142|c9436||tbsp:12,cup:150,pack:1000|Patentbloem|Belbake||344,10,72.3,0.7,2.8,1,0.1,0.01
20202408,4056489682677|c15026||handful:30,pack:200|Pecannoten (orzechy pekan)|Alesto||725,11.5,4.2,4.1,10,71.4,6.8,0.01
20707170|c15064||tbsp:10,pack:200|Pestki dyni|Alesto||593,34.4,3.6,1.4,5.6,47.7,8.8,0.03
20425555|c11179||tbsp:18,pack:190|Pesto alla Genovese|Baresa||468,4.3,13.2,6.1,3,43.6,5.8,3.2
4056489984368|c11179||tbsp:18|Pesto z rukolą|Baresa||273,3.4,7.3,2.8,2.5,25,3.7,2.15
4056489261032|lpierogimeat||portion:200,pack:400|Pierogi z mięsem|Chef Select||217,11,20,0.4,2,9.9,2.6,0.95
20982072|fpierogi||portion:280|Pierogi z ziemniakami, twarogiem i cebulą|Lidl||149,5.4,25.2,1.9,2.1,2.5,0.4,1.18
4056489283577|=dish||pack:230|Pierożki gyoza z kurczakiem|Chef Select||138,6,21,2.8,1.7,2.9,0.8,1.09
20090074|c15025||tbsp:9,pack:50|Pijnboompitten|Alesto||596,24,7.3,0.1,7.2,50.7,6.1,0.01
4056489374275|=nut||pack:275|Pinda-pretzelmix|Alesto||534,15.1,41.3,22.1,4.2,33.4,10.9,1.46
20054793|c15002||handful:30,pack:500|Pinda's geroosterd en gezouten|Alesto||619,24,11,5.3,8.2,51.4,7.9,0.8
20032982|c15044||handful:30,pack:500|Pistachenoten|Alesto||605,26.5,10.3,5.6,7.6,49.2,6.3,1.78
20198107|c20137||pack:400|Pomidory bez skórki w soku pomidorowym|Baresa||23,0.8,3.5,2.5,1.9,0.4,0,0.28
4056489357117|c15048||handful:30,pack:150|Protein mix z orzechami i soją|Lidl||586.7,30.8,6.8,3.8,11.3,45.9,6.7,1.03
20164034|c20260||portion:340,pack:700|Przecier pomidorowy|Baresa||29,1.5,4.4,4.4,1.7,0.1,0,0.04
4056489717324|c4018||portion:180|Puree w kubku z boczkiem i cebulą|Kania||106,3.6,17,2.3,,2.4,1.1,0.94
4056489679370|=dish||portion:300|Quiche mediterrane groenten|Chef Select||206,5.1,20.7,2.4,1.7,11,6,0
4056489752479|c20014||portion:100,pack:360|Rodekool met appel|Freshona||52,0.7,11,9.7,1.7,0.2,0,0.3
4056489283393|c13046||tbsp:15,handful:30,pack:200|Rodzynki|Alesto||312,3,71.1,69.3,4.2,0.9,0.2,0.02
4056489976639|c11054||tbsp:15,pack:750|Romige mayonaise|Kania||626.7,1.3,4,3.3,0.7,67.3,5.3,0.65
4056489471134|c15048||handful:30,pack:200|Rood fruit-notenmix|Alesto||486,11.3,46.7,35,6.9,26.5,3.4,0
20816506|c4008||portion:250|Roodschillige aardappelen|Lidl||88,2,19,1,1.8,0,,
20716592,20353025|c15048||handful:30,pack:200,big pack:300|Royal notenmix|Alesto||674,20.9,4.2,3.4,7.7,61.8,5.8,0.02
4056489883630|c25930||portion:450|Runderbouillon|Kania||10,0.5,0.5,0.5,0.5,0.5,0.3,0.95
20983758|c9119||portion:100,pack:400|Ryż biały basmati (4 x 100 g)|Lidl||350,8.9,75,0.5,2.4,1.1,0.7,0.01
20053956,4056489538417|c9100||portion:75,pack:600,big pack:1000|Ryż biały długoziarnisty|Golden Sun||349,7.2,78.5,0.7,0.5,0.7,0.2,0.01
20983734|c9102||portion:100,pack:400|Ryż brązowy długoziarnisty|Kuchnia Lidla||341,7.5,75,0.9,4.2,2,0.5,0.01
4056489880899|c25674||portion:200,pack:230|Sajgonki z warzywami|Chef Select||223,3.1,29.1,7.3,2.8,9.8,0.8,1.08
4056489547884|=dish||pack:100|Salade met gekookte quinoa|Lidl||204,8,9.7,2.2,7,13.6,1.4,0.18
20692841|c25438||piece:50,pack:240|Samosy warzywne|Vitasia||145,8.9,26.1,1.8,,0.6,0.1,1.97
4056489793632|=sauce||tbsp:15,pack:520|Satésaus kant & klaar|Kania||244,7.5,22,16,2.2,13.5,1.9,1.21
4056489793649|=sauce||tbsp:15|Satésaus, aan te maken met water|Kania||223,6.3,19.4,14.1,2,12.9,1.7,1.07
4056489880486|c13042||piece:9,pack:200|Śliwki suszone|Lidl||245,2.3,53.7,36.5,8.2,0.5,0.2,0.02
20320003|c15011||tbsp:10,handful:30,pack:100|Słonecznik łuskany|Alesto||658,21.3,4.5,4,10.1,59.4,8,1
20350437|c15011||tbsp:10,handful:30,pack:500|Słonecznik łuskany (500 g)|Alesto||616,21.4,5.1,3.4,12.6,53.9,4.5,0.05
20716639|c15048||handful:50,pack:300|Snackmix met pistache, geroosterd en gezouten|Alesto||598,22.8,19.2,6.5,7.6,46.1,6.1,0.98
20561864|s20114||portion:75,pack:300|Soba noodles|Vitasia||347,14.5,68.8,4.2,2,1.5,0.3,1.5
4056489537274|=sauce||tbsp:15,pack:380|Sos do frytek|Kania||508,1,5.5,3.5,0.1,53.5,4.3,0.68
4056489584131|=sauce||tbsp:15,pack:430|Sos do tortilli|Kania||295,1.6,22,19,,22,1.6,
20431464|c11107||portion:120,pack:350|Sos pomidorowy z wędzonym boczkiem|Italiamo||89,4,6.4,5.9,1.7,4.9,1.7,0.8
20003463|c9810||portion:125,pack:500|Spaghetti|Combino||350,12.5,70.5,3.2,3.5,1.2,0.3,0
4056489450924|c25404||portion:335,pack:670|Stonebaked pizza|Trattoria Alfredo||216,9.5,24,3.5,2.3,8.6,3.4,0.75
4056489443025|c25404||pack:300|Stonebaked pizza margherita|Trattoria Alfredo||204,8.6,31,3.7,2.6,4.5,2,0.9
20170196|lsweetchilli|m|tbsp:15,pack:700|Sweet chili sauce|Kania||155,0.5,36.2,33.7,1.1,0.2,0.1,7.83
4056489281771|c20059||handful:30,pack:150|Szpinak baby|Ryneczek Lidla||21,2.6,0.4,0.4,2.7,0.4,0,0.06
4056489330196|=sauce||tbsp:15|Tikka masala saus|Kania||114,2,12.5,7,0.8,6,1.5,1.4
20004132|c20137||handful:30,pack:400|Tomatenblokjes in tomatensap (pomidory krojone)|Freshona||26,1.3,4,2.7,1.8,0.2,0.1,1.3
4056489470847,4056489846796|c11008|m|tbsp:15,pack:500|Tomatenketchup|Kania||81,1.3,18.1,15.6,1.1,0.1,0,0.88
4056489373667|=dish||pack:300|Tonijnsalade|Chef Select||275,12.1,8.3,5,0.2,21.3,1.7,1.33
4056489988922|=grain||portion:125,pack:250|Tortellini prosciutto crudo|Combino||384,13,61,2.2,3.5,9,1.5,2
20462673|c9810||portion:200,pack:500|Trofie|Italiamo||362,12.5,72.4,1.1,,1.9,0.2,0.01
4056489168997|=dish||pack:450|Varkensvleespastei|Lidl||256,8.1,32,3.2,2.6,10,1.8,1.1
20339449|c4008||portion:250|Vastkokende aardappelen|Lidl||68,1.8,14.9,1.1,1.8,0.1,0.1,0.01
4056489815600|c11168|m|tbsp:18,pack:250|Vegan aioli|Vemondo||489,1.2,8.1,4.1,0.3,50,3.6,0.84
20850678|c25404||pack:380|Vegan pizza margherita uit de houtoven|Vemondo||234,6.3,36,1.6,2.9,6.6,2.2,1.7
4056489681380|=sauce||portion:30,pack:130|Veganistische spread|Lidl||229,1.3,8.9,1.2,0.3,20.8,18.8,1.05
20005733|c15005||handful:30,pack:200|Walnoten Californië (orzechy włoskie)|Alesto||712,15.5,3.7,3,6.8,69.1,6.8,0.02
20279967|c9100||portion:75,pack:1000|Witte snelkookrijst|Golden Sun||350,7.4,77.5,0.1,1.2,0.9,0.3,0.01
20567392|c9822||portion:200,pack:300|Woknoedels curry|Vitasia||151,6.4,27.5,0.6,1.8,1.3,0.5,0.18
4056489961864|=dish||portion:375|Wokschotel op Kantonese wijze|Chef Select||72,4.7,5.4,3.7,2.3,3,0.4,0
4056489785170|=dish||portion:300|Zestaw surówek z porem, kukurydzą i burakiem|Chef Select||103,1.2,10,7,2.1,6,,0.93
20443375|c13033||piece:4,pack:170|Zielone oliwki bez pestek|Baresa||172,1,0,0,2.3,18,3,3
4056489180227|c25903||pack:450|Zupa inspiracja tajska|Chef Select||56,1.6,4.9,2,1.2,3.5,1.7,0.81
4056489666011|s16015||portion:150,pack:240|Zwarte bonen in water|Freshona||108,7.6,13.1,0.5,7.1,1,0.1,0.03
20918545|c9102||portion:60,pack:500|Zwarte rijst|Vitasia||361,8.6,73,0.7,2.1,3.4,1,0.01
4056489753261|c9900||portion:75,pack:250|Zwarte-rijstnoedels|Vitasia||353,7.3,72.1,0,3.2,2.3,0.6,0
`,
  'nl': `
8717163800300|c15202||tbsp:15,pack:350|100% pindakaas|Calvé||601,27,12,5.7,8.9,48,5.9,0.01
8717163800324|c15202||tbsp:15,pack:350|100% pindakaas met stukjes|Calvé||573.3,26,16,6.2,9.7,44,5.7,0
8713500011156|c31024||tbsp:15,pack:600|Aardbeienjam extra|Hero||224,0.5,54,53,1.2,0.2,0,0.02
8713500012955|c30995||tbsp:15,pack:325|Aardbeienjam minder suiker|Hero||122,0.5,28,28,1.3,0.5,0,0.04
8713500011248|c30995||tbsp:15,pack:295|Aardbeienjam zero|Hero||47,0.8,12.3,5.2,1.8,0.2,0,0
8713500013822|c30995||tbsp:15,pack:255|Aardbeienjam zonder stukjes|Hero||159,0.5,38,37,1.6,0.2,,0.02
8713500013433|c30995||tbsp:15,pack:300|Abrikozenjam zero|Hero||47,0.8,12,5.2,1.8,0.2,0,0
8713500010210|=sweet||tbsp:15,pack:450|Appelstroop|Hero||299,0.5,72,71,,0.5,0,0.08
8714779000292|=sauce||portion:25,pack:200|Baba ganoush|Maza||320,1,6.6,2,1.4,31.9,3.7,1.17
4251097421322|s19002||pack:40|Beef jerky original|Jack Link's||250,35,20,18,,3.5,1.5,5
4251097402918|s19002||slice:25|Beef jerky sweet & hot|Jack Link's||278,35,26,24,,3.7,1.6,3
4251097402970|s19002||slice:25|Beef jerky teriyaki|Jack Link's||270,35,24,21,,3.7,1.8,5
8714685902086,8714685907562|c25621||tbsp:30,pack:170,big pack:200|Biologische houmous|Florentin||207,7.6,9,0.5,7.9,14.9,2,0.9
8710861999338|=dish||piece:20|Bitterballen (boulettes apéro)|Mora||235,6.2,22,0.9,1.5,13,5.1,1.1
8713500012917|c31024||tbsp:15|Bosbessenjam|Hero||230,0.5,56,50,1.5,0.2,0,0.02
8713500013440|c30995||tbsp:15,pack:300|Bosbessenjam zero|Hero||48,0.4,13,5.6,2,0.2,0,0.01
8710496978609|=sweet||tbsp:15,pack:300|Bosvruchtenhagel|De Ruijter||399,0,99,94,0,0,0,0
8713500012979|c30995||tbsp:15,pack:325|Bosvruchtenjam minder suiker|Hero||124,0.7,28,28,1.8,0.5,0,0.04
8715700124865|=grain||portion:35,pack:250|Brinta graanontbijt appel & rozijn|Brinta||350,8.3,72,27,8.1,1.7,0.4,0.4
8714700994980|=grain||portion:35,pack:500|Brinta volkoren graanontbijt|Brinta||347,14,64,4.6,10,1.9,0.4,0.52
8718868678119|lproteinbread||slice:50,pack:250|Brood lijnzaad|TastyBasics||264,22,7.5,0.9,14,13,1.4,1.1
8710861985003|=dish||piece:120|Broodje hamburger|Mora||226,12,30,7.1,,5.9,2.2,1.7
1230000156431|c20914||piece:90,pack:200|Burger jalapeño|Beyond Meat||188,16,5.6,0.6,1.5,11,2.7,0.75
8710861913082|=dish||piece:20,pack:240|Chili cheese bites|Mora||274,10,18,1.7,1.6,17,7.7,2.1
8710496979125,8715700124209|=sweet||tbsp:20,pack:610|Chocoladehagel puur|De Ruijter||428,5,67,64,6.8,15,8.8,0.02
8710391936933,8710391937367|=sweet||tbsp:15,pack:400|Chocoladehagelslag puur|Venz||445,4.7,68,65,6.3,17,10,0.01
7622201400958|c31032||tbsp:20,tsp:8,pack:350|Chocoladepasta|Milka||552,3.8,57,57,,34,5.7,0.18
5410018797420|c31032||tbsp:15,pack:600|Chocoladepasta puur|Kwatta||571,3.2,51,49,0,38,9,0
87135077|=sweet|m|tbsp:15,pack:125|Chocoladesaus|Hero||350,2.1,74,42,2.6,4.6,2.9,
8710496979002|=sweet||tbsp:15,pack:300|Chocoladevlokken puur|De Ruijter||443,5.2,66,63,,16,,
8710398507990|c32145||portion:45,pack:450|Chunky granola noten & zaden|Quaker||431.1,9.6,71.1,11.3,6.9,10.7,1.6,0.02
8445291849068|c20914||portion:100,pack:200|Classic balls|Garden Gourmet||181,19.6,5.8,2.2,5.9,7.5,0.7,1.3
8710482534178|c7351||piece:15|Crackers|Bolletje||439,12,64,1.5,7.8,12,1.6,0.9
8710861912382,8710861912399|=dish||piece:30,pack:240|Crispy Chick'n original|Mora||248.3,15,22,0.3,0.6,11,1.2,1.38
8710398516862,8710398530592|c32145||portion:45,pack:900|Cruesli chocolade|Quaker||455,8.1,57,16,10,19,4.9,0.48
8710398535061|c32145||portion:45,pack:400|Cruesli protein kokos-vanille|Quaker||418,22,33,4.3,22,17,3.4,0.21
8710398535047|c32145||portion:30,pack:400|Cruesli protein salted caramel brownie|Quaker||415.6,21,35,7,20,17,2.8,0.23
8710398517043|c32145||portion:45,pack:450|Cruesli rood fruit|Quaker||449,7.4,65,12,8.3,16,1.7,0.01
8710398532459|c32145||portion:25,pack:400|Cruesli zero sugar added|Quaker||421,7.5,48,3.8,24,17,1.8,0.12
8710398525789|c32145||portion:45,pack:400|Cruesli zero sugar added aardbei-perzik|Quaker||405,7.3,45,5.1,25,16,1.7,0.13
8710398525802|c32145||portion:35,pack:400|Cruesli zero sugar added appel-pecan-kaneel|Quaker||419,7.3,44,5.6,25,18,1.9,0.11
8710398529633|c32145||portion:45,pack:400|Cruesli zero sugar added chocolade|Quaker||413,8.7,48,3.4,21,18,2.2,0.13
8721398329079|=grain||portion:15,pack:350|Crunchy loops choco|Holie's||367,22,41,4.7,26,6.8,1.6,0.29
8721398329086|=grain||portion:50,pack:350|Crunchy loops kaneel|Holie's||374,23,45,4.9,22,6.2,0.9,0.45
8720256082361|c32145||portion:35,pack:400|Crunchy muesli chocolade|Holie's||406,11,51,2.1,22,13,2.9,0.01
5010477363473,5010477363459|c32145||bowl:50,tbsp:12,pack:450,big pack:750|Crunchy muesli naturel|Jordans||411,10.4,66.1,21,6.1,10.3,1.4,0.03
8721398329055|c32145||portion:40,pack:400|Crunchy muesli protein appelcrumble|Holie's||426,27,38,4.9,20,14,1.9,0.08
5410041397406|c7354||piece:16.3|Dunne maïswafels|LU||486,7.4,60.3,32,4.9,22.8,11.7,1.09
87172980|c31032||tbsp:10,pack:400|Duo chocoladepasta|Penotti||573.3,3.1,58,57,1.8,36,9.5,0.03
7613039945018|c25571||portion:95,pack:190|Falafelballetjes|Garden Gourmet||198,6.5,17,3.4,9,9.5,1,0.9
7290109352428|c25571||portion:95,pack:190|Falafelballetjes spinazie|Garden Gourmet||203,9.1,15,1.3,8.7,9.9,0.9,0.87
8001505005042|c30995||tbsp:15,pack:260|Fiordifrutta aardbei|Rigoni di Asiago||155,0,37,36,2.6,0,0,0.07
8052575091480|c30995||tbsp:15,pack:240|Fiordifrutta abrikoos|Rigoni di Asiago||80,0.5,18,13,2.4,0.5,0,0.09
8052575091527|c30995||tbsp:15,pack:240|Fiordifrutta bosvruchten|Rigoni di Asiago||96,0.5,22,15,2.7,0.5,0,1
0612322000776|c7351||piece:12.5,pack:150|Flatbreads rozemarijn & zeezout|Nairn's||432,8.8,63.2,3.2,7.2,14.4,5.6,1.8
8008698004678|s18973||piece:66.6,pack:199.8|Focaccia rozemarijn glutenvrij|Schär||253,3.8,42,4.1,8.2,6.1,0.8,1.3
8713500013471|c30995||tbsp:15,pack:325|Frambozenjam minder suiker|Hero||127,0.5,29,29,3.8,0.5,0,0.03
8710482533614|c7106||piece:55.5,pack:500|Fries roggebrood|Bolletje||202,5.9,35,9.3,9.1,2.1,0.3,0.94
8710861914683,8710861986710|=dish||piece:70,pack:280,big pack:560|Frikandellen (oven & airfryer)|Mora||247,13,8.7,2,1.1,18,4.9,1.77
5059319035482|=grain||portion:30,pack:375|Froot Loops|Kellogg's||386,8.1,79,25,4.7,3.1,0.8,1.18
5053827185530|=grain||portion:30,pack:375|Frosties|Kellogg's||375,4.5,87,37,2,0.6,0.1,0.83
8710861948176|=dish||piece:60,pack:240|Garnaalkroketten (oven & airfryer)|Mora||222,9.4,24,1.2,,9.7,5.3,1.3
8720182718495|s07916||portion:95,pack:285|Gelderse rookworst|Unox||284,13,0.5,0.5,,26,10,1.77
8718868678447|c32145||portion:30|Granola noten & pitten|TastyBasics||473,27,17,6.6,22,29,3.5,0.01
5013803000110|c32145||portion:60,pack:400|Granola super protein|Eat Natural||509,16.7,35.7,12.8,5.9,32,6.7,0.23
8710398533036|c32145||portion:45,pack:400|Granola zero sugar added pecan & paranoot|Quaker||441,9,47,3.3,20,20,2.7,0.09
7613039676202|c20914||piece:90,pack:180|Griekse rondo|Garden Gourmet||207,8.3,15,3.2,7.3,11,3.8,1.1
8710482534031|c7351||piece:12.5,pack:200|Groentecrackers spinazie|Bolletje||461,28,38,1.4,11,19,1.8,0.99
8710496979927,8715700119472,8710496976780|=sweet||tbsp:20,pack:200,big pack:220|Hagelslag intens puur|De Ruijter||420,8.9,48,43,12.6,20,12,0
8710398507631|c32140||portion:40,pack:600|Havermout|Quaker||375,11,60,1.1,9,8,1.5,0.01
8710398503183|c32145||portion:45|Havermout granola|Quaker||414,8.3,74,12,6.7,7.9,1.2,0.02
8710472001116|c31032||tbsp:15,pack:375|Hazelnootpasta palmolievrij|Flower Farm||547,5.6,55,53,,34,5.2,0.03
8720938614422|c23799||piece:40,pack:160|High protein pancakes cacao|XXL Nutrition||255,13,32.7,12.6,2,7.7,1.5,1.08
8720182223128|c30134||piece:37.5,pack:550|Hotdogs|Unox||178,13,4.6,0.5,,12,4.6,
8714779001190|c25621||tbsp:10,pack:200|Houmous|Maza||326,6.2,6.5,0,4,30,3.4,1.2
8714779006492|c25621||tbsp:10,pack:200|Houmous spicy mango|Maza||252,4,15.7,9,2.9,18.7,2.2,0.93
8714779000704|c25621||tbsp:20,pack:200|Houmous zongedroogde tomaat|Maza||288,5.5,7.1,1.5,3.6,25.6,2.9,1.11
8716221098284|c28963||slice:15,pack:125|Kipfilet|Wahid||92,14.4,4.8,0.5,,1.7,0.5,2.8
8720182202062|c20914||portion:80,pack:160|Kipstuckjes|De Vegetarische Slager||142,21,2.9,0.5,6.2,3.6,0.4,1.1
7312082002104|c7410||piece:13,pack:200|Knäckebröd|Leksands||350,8.9,60,0.5,20,1.6,0.3,1.2
7300400481731|c7410||piece:10,pack:300|Knäckebröd vezelrijk|Wasa||333,13,46,2,26,5,1,1.1
7312080004278|c7410||piece:14,pack:200|Knäckebröd zaden & zeezout|Leksands||360,10,63,0.4,15.5,3.9,0.6,1.2
8720182686794|c30134||piece:20,pack:220|Knakworst|Unox||187,11,5.6,0.5,0.2,13,5.1,1.7
8718300873522|c20914||piece:90,pack:200|Krokante schnitzel als kip|Vivera||237.6,11,17,0.2,3.4,13,1,1.2
8710391937411,8710391936834|=sweet||tbsp:15,pack:400|Kwinkslag puur-vanille|Venz||454,2.7,77,74,,14,11,0.06
8720182920195|c20914||piece:80,pack:160|Lekker burgerlijk|De Vegetarische Slager||180,11,4.5,0.7,6.2,11,2.8,1.1
8710991000478|c30176||tbsp:20,pack:230|Leverworst|Kips||269,14,1.5,0.2,0.2,23,8.8,1.78
8710861986192|=dish||pack:150|Loaded fries Indisch stoofvlees|Mora||96,4.2,13,7.6,0.8,2.8,0.4,1.48
8718215836445|=bread||piece:7.7|Lovely Lentil naturel|Leev||366,27.1,58.2,1.5,5.1,1.6,0.3,0.5
8718215837749|=bread||piece:9,pack:117|Lovely Lentil paprika|Leev||419,23.2,52.4,3.1,5,11.8,1.3,0.8
8718215837756|=bread||piece:9,pack:117|Lovely Lentil rozemarijn|Leev||417,22.8,52.7,1.8,4.6,11.7,1.2,1.6
8710482534949|c7351||piece:12.5,pack:200|Low carb groentecrackers paprika|Bolletje||456,27,40,2.5,12,18,1.8,1
5060120285355|c32145||bowl:50,tbsp:12,pack:400|Low sugar granola amandel-hazelnoot|Rude Health||471,11,58,4.8,7.3,20,2.5,0.13
7622210475176|c7351||portion:31.3,pack:250|Mini crackers tomaat-basilicum|LU||430,10,65,2.3,3.9,13,4.8,3
8710861999321|=dish||portion:100,pack:300|Mini-kaassoufflés|Mora||308,7.2,33,0.8,1.5,16,8.4,1.3
5010477363633|c32138||bowl:60,tbsp:12,pack:800|Muesli de luxe|Jordans||362,10,60,17,8.8,7.2,2,0.03
8052575090438|c31032||tbsp:20,tsp:8,pack:250|Nocciolata bianca|Rigoni di Asiago||545,14.5,46,43,2.8,33,4.6,0.19
8710398168764|c32140||portion:27,pack:324|Oats Express naturel|Quaker||370.4,11.1,59.3,1.1,8.9,7.8,1.1,0
8710482535076|c7410||slice:18.8,pack:300|Oer knäckebröd waldkorn|Bolletje||426,16,57,1.4,13,11,1.1,0.87
8710482533348|c7351||piece:21,pack:250|Ontbijtcrackers|Bolletje||452.4,13,53,3.7,16,17,1.6,0.91
8710482531702|c7351||slice:22,pack:270|Ontbijtcrackers meerzaden|Bolletje||451,13,54,2.5,14,17,1.7,0.88
8710482534055,8710482534079|=grain||portion:45,pack:375|Ontbijtgranen|Bolletje||431,10,58,6.6,12,15,1.8,0.18
8710397041983|c23200||slice:30,pack:450|Ontbijtkoek Belgische chocolade|Peijnenburg||324,2.8,66.8,38.9,3.6,4.2,1.5,0.65
8710397381805|c23200||slice:36.7|Ontbijtkoek met gedroogd fruit|Peijnenburg||303,6.2,52,7.6,15,7.1,0.9,0.52
8710397361555,8710397381553,8710397181665,8710397111563|c23200||slice:28,pack:345|Ontbijtkoek naturel|Peijnenburg||307,3.4,69,38,3.1,1.4,0.4,0.49
8710397211645|c23200||slice:34,pack:348|Ontbijtkoek parelkandij|Peijnenburg||313,3.3,68,40,3,2.2,0,0.37
8710397251665|c23200||slice:28,pack:345|Ontbijtkoek volkoren|Peijnenburg||307,3.7,66,39,5.1,1.9,0.5,0.51
8710466302120|c23799||piece:50|Pannenkoekenmix (bereid)|Koopmans||161,4.8,29,3.4,0.8,2.7,0.5,0.37
8710466301925|c23799||piece:50|Pannenkoekenmix schudfles (bereid)|Koopmans||171,6.7,27,4.1,0.8,3.7,1.2,0.47
8714100753736|c30134||piece:50,pack:213|Party knaks|Unox||215,13,6.4,0.5,,16,7.1,2
8710445024111|c7351||piece:5,pack:200|Party toast original|Haust||475,6,66,9.2,,20,10,1.43
8711200431632|c15202||tbsp:15,pack:650|Pindakaas|Calvé||650,20,15,7,0,55,8.5,0.55
8711200432394|c15202||tbsp:15,pack:1000|Pindakaas (1 kg)|Calvé||664,21,11,6.7,6.7,58,8.7,0
8711200430970|c15202||tbsp:15|Pindakaas creamy|Calvé||663,18,15,8,6.8,58,8.5,0.42
5013665116639|c15202||tbsp:18,tsp:7,pack:320|Pindakaas drizzler|Whole Earth||596,30,12,5.9,8.5,46,8.7,0
0037600106412|c15202||tbsp:18,tsp:7,pack:340|Pindakaas extra crunchy|Skippy||622,26,13,9.2,5.8,50,9.5,0.82
8711200430567|c15202||tbsp:18,tsp:7,pack:350|Pindakaas extra crunchy|Calvé||664,21,11,6.4,6.6,58,8.5,0.55
8711200429004|c15202||tbsp:15,pack:350|Pindakaas light|Calvé||573.3,16,31,6,23,40,5.8,0.49
8711200430925,8711200431571,8722700462989|c15202||tbsp:15,pack:350,big pack:650|Pindakaas met stukjes pinda|Calvé||646,20,16,9.9,6.5,55,7,0.52
8711200431045|c15202||tbsp:15,pack:1000|Pindakaas met stukjes pinda (1 kg)|Calvé||664,21,11,6.4,6.6,58,8.5,0.55
8712247231544|=bread||piece:140,pack:280|Pizzabodem|Bertolli||282,7.7,47,6.8,3,6.3,1.2,1
8000500426494|c31032||tbsp:15,pack:350|Plant-based hazelnootpasta|Nutella||534,6.8,53.4,45.4,,31.8,11,0.07
8718300877513|c20914||portion:100,pack:175|Plantaardige shoarma|Vivera||133,17,0.6,0.2,5.2,5.9,0.8,1.2
5010477367839|=grain||portion:40,pack:400|Pop & crisp chocolade|Jordans||414,8.5,64,20,12,11,1.6,0.01
5010477367853|=grain||portion:40,pack:400|Pop & crisp honing|Jordans||417,8.5,60,16,14,13,1.2,0.01
8710482534512|c7351||piece:15.8,pack:190|Protein & low carb crackers|Bolletje||487.3,35.4,15.2,3.2,16.5,27.8,3.2,0.06
8719327097649|c32145||portion:25,pack:350|Protein granola hazelnoot-amandel|Holie's||451,20,30,2.8,15,24,2.9,0.01
8720256082422|c15202||tbsp:15,pack:350|Protein pindakaas|Holie's||467,20,27,3.4,15,28,3.8,0.01
8718774017279|c7815||piece:65.8,pack:395|Protein wraps|Body & Fit||296.4,19.8,28.9,1.8,8.4,9.7,1.7,1.6
8713576001983|lproteinbread||slice:50,pack:250|Proteïnebrood|Terrasana||238,20,14,1.7,11,8.9,1,1
8710398523365|c7352||piece:10.8|Rijstwafeltjes karamel|Snack a Jacks||364,5.5,77,17,11,1.4,0.3,0.58
8720182717702|s07916||portion:90,pack:275|Rookworst extra mager|Unox||185,15,1.9,0.5,0.5,13,5.2,1.8
8710861993916|=dish||piece:70,pack:280|Rundvleeskroketten|Mora||225,7.7,18,0.3,,13,5.2,1.2
8710861995248|=dish||piece:80,pack:320|Rundvleeskroketten (oven & airfryer)|Mora||264,7.2,24,1.6,1.7,15,5.1,1.08
8715700416021|=sauce||tbsp:15,pack:300|Sandwich Spread komkommer|Heinz||165,1.5,12,11,0.8,12,0.8,1.9
8720289703967|c26040||portion:85,pack:120|Sardines in olijfolie|Fish Tales||220,25,0.3,,,13,3,0.49
8710437003513|=sweet||tbsp:15,pack:600|Schenkstroop|Van Gilse||288,0,72,72,0,0,0,0.5
8710437003520|=sweet||tbsp:15,pack:600|Schenkstroop karamel|Van Gilse||320,0,80,80,0,0,0,0.4
8710482532112|=sweet||portion:15,pack:300|Schuddebuikjes|Bolletje||478.6,6,68,27,5,19,8.8,0.95
7613036915137|c20914||portion:113,pack:226|Sensational burger|Garden Gourmet||197,14,2,0.6,5,14,4,0.74
8445291070790|c20914||portion:90,pack:180|Sensational merguez|Garden Gourmet||210,11.8,3,1.2,6.4,15.3,1,1.1
5059319035987|=grain||portion:30,pack:320|Special K High protein cacao-hazelnoot|Special K||379,21,64,13,7.6,2.6,0.9,0.26
5410126006957|=sweet||tbsp:15,pack:400|Speculoospasta|Lotus Biscoff||584,2.9,57,36.8,0.8,38.1,7.6,0.54
5410126016949|=sweet||tbsp:15,pack:400|Speculoospasta crunchy|Lotus Biscoff||571,3.2,58.8,36.2,0.9,35.7,7.9,0.59
7613039676431|c20914||piece:90|Spinazie-kaasrondo|Garden Gourmet||214.4,9.4,18.9,,3.6,10.4,,
3449865384769|c30350||slice:10,pack:60|Stickado salami|Aoste||418,33,4,3,,30,12,5.8
7311312008251|c7813||piece:8.6,pack:86|Taco tubs|Santa Maria||488.4,5.8,57,0.5,7,24.4,2.8,6.23
5016599010653|c26180||pack:145|Tonijn in olijfolie|John West||210,21,0.1,0,,14,2.4,0.9
5000171058119|c26180||portion:125|Tonijnstukken in olijfolie|John West||235,25,0,0,0,15,2.1,0.9
5000171058072|c26039||pack:145|Tonijnstukken in water|John West||113,27,0,0,0,0.5,0.2,1
7311311020636|c7815||piece:40,pack:320|Tortilla wraps|Santa Maria||280,8,47,2.4,5.2,5.5,1.5,1.2
7311310331276|c7815||piece:40,pack:320|Tortilla wraps klein|Santa Maria||302,8.3,55,2,2.5,4.9,1.2,1.4
8710912300380|c20914||portion:96,pack:160|Vega chik'n crispy sticks|Valess||230,11,23,0.6,4.8,9.4,1.2,1.3
8710991000812|c20914||portion:20,pack:128|Vega smeerworst|Kips||265,6.3,5.5,1.4,0.9,24,12,1.53
8710991000874|c20914||portion:15,pack:125|Vegapaté|Kips||253,6.1,5.2,1.4,0.9,23,8.9,1.53
8710991001628|c20914||portion:100,pack:125|Vegapaté mediterraans|Kips||259,6.4,8.5,1.8,0.8,22,8,1.65
8710861994050|c25674||piece:175|Vegetarische groenteloempia|Mora||115,3.4,18,1.9,2.1,2.8,0.8,0.9
8710861912900|c20914||piece:60,pack:240|Vegetarische kipkorn|Mora||274,8.3,21,1.6,4.2,17,4.9,1.77
8720182711724,8710522698075|c20914||portion:100,pack:400|Vegetarische knaks|Unox||187,5.6,8.9,1,4.8,14,1.6,1.7
8710861986291|c20914||portion:100,pack:160|Veggie saté|Mora||194,12,14,8.3,2,9.9,1.2,1.08
8720195571568,8717774266366|c26028||piece:30,pack:300,big pack:420|Vissticks|Iglo||212,12,20,1.1,0.9,9.1,0.7,1
8710482534185|c7410||piece:16.6,pack:265|Volkoren knäckebröd|Bolletje||397.6,12.7,56.6,1.8,15.1,10.2,1.2,0.89
8710482535069|c7410||piece:18.8,pack:300|Volkoren knäckebröd (300 g)|Bolletje||425.4,15.4,58.5,2.7,12.2,10.1,1.1,0.89
7311311022401|c7815||piece:62,pack:371|Volkoren tortilla wraps|Santa Maria||280,8,47,2.4,5.2,5.5,1.5,1.2
8710496978616|=sweet||tbsp:15,pack:400|Vruchtenhagel|De Ruijter||402,0,100,94,0.1,0,0,0.02
5010029000023|=grain||biscuit:18.8,portion:37.5,pack:430|Weetabix|Weetabix||362,12,69,4.2,10,2,0.6,0.28
8720182761019,8710522693285|c7815||piece:40,pack:240,big pack:370|Wortelwraps|Knorr||290,10,48,3,6,4.9,1.4,0.77
8710391936872|=sweet||tbsp:15|XXL hagel melk|Venz||455,3.1,74,72,,16,9.2,0.1
8711327667020|c39515||scoop:50,pack:403|Ben & Jerry's Bohemian Raspberry vegan|Ben & Jerry's||212,1.4,35,22,0.9,7.2,5.5,0.06
8711327374324|c39515||scoop:50,pack:405|Ben & Jerry's Caramel Brownie Party|Ben & Jerry's||228,3.5,27,23,0.5,12,7.4,0.39
8711327370708|c39515||piece:87,pack:408|Ben & Jerry's Chocolate Fudge Brownie|Ben & Jerry's||251,4.3,30,26,2,13,7.8,0.2
8711327373105|c39515||scoop:50,pack:406|Ben & Jerry's Cookie Dough|Ben & Jerry's||273,4.1,31,25,0.3,15,9.2,0.17
8711327626386|c39515|m|scoop:50,pack:465|Ben & Jerry's Cookies on Cookie Dough vegan|Ben & Jerry's||255,1.7,37,22,1,11,7.5,0.15
8711327374515|c39515||piece:142,pack:425|Ben & Jerry's Peanut Butter Cup|Ben & Jerry's||310,6.5,24,23,1.2,21,12,0.44
8711327629394|c39515||scoop:50,pack:392|Ben & Jerry's Spectacu-love|Ben & Jerry's||294,3.8,26,22,0.5,19,11,0.19
8711327374126|c39515||scoop:50,pack:416|Ben & Jerry's Strawberry Cheesecake|Ben & Jerry's||243,3.3,27,24,0.5,14,7.4,0.25
8711327666962|c39515||scoop:50|Ben & Jerry's Sweet Mango Memories|Ben & Jerry's||255,3.6,26,24,0.5,15,10,0.14
3178530408485|=sweet||piece:25,pack:175|Bonne Maman madeleines|Bonne Maman||459,6.9,45,24,,28,16,0.92
5000159557771,5000159557542,5000159610582|c31000||bar:28.5,pack:57,big pack:85,biggest pack:285|Bounty|Bounty||489.5,3.9,60,48.1,0,26,21.1,0.26
5000159500845,5000159565776|=sweet||portion:27,pack:196,big pack:296|Celebrations|Mars||495,5.5,62.3,54.9,,24.5,13.9,0.4
5410063007864|c24684||piece:10.5,pack:126|Céréal Choco koeken puur|Céréal||427,6.9,60,0.5,8.8,20,8.8,0.26
5410063040908|c24001||piece:6,pack:150|Céréal Happy Digest|Céréal||458,7.3,54,17,12,21,2,0.2
5410063023932|=sweet||portion:40,pack:230|Céréal Mini cakes met chocolade|Céréal||434,4.4,51,28,7,22,3.6,0.23
5410063023949|=sweet||piece:33,pack:200|Céréal Mini marmercakes|Céréal||441,5.6,53,27,4.3,23,3.8,0.29
8410031936506,8410031936469|c31059||piece:12,pack:192|Chupa Chups lolly's|Chupa Chups||386,0,95,82,0,0.2,0.2,0.13
7622200006793|c31059||piece:5,pack:250|Côte d'Or Chokotoff|Côte d'Or||460,2.4,69,51,3.1,18.5,12,0.2
7622210996268|c31004||portion:15,pack:180|Côte d'Or melkchocolade hele hazelnoten|Côte d'Or||555,9.3,45,43,5.1,36,14,0.18
7622210995049|c31004||portion:30,pack:180|Côte d'Or melkchocolade rozijnen & hazelnoten|Côte d'Or||519,8.5,50,49,4.2,30,13,0.18
7622202271434|c31005||portion:30,pack:180|Côte d'Or pure chocolade|Côte d'Or||526.7,5,56.7,53.3,7.7,29.7,18.3,0.03
7622210996299|c31005||portion:30,pack:180|Côte d'Or pure chocolade hazelnoot (bloc)|Côte d'Or||569,7.3,43,40,7.8,39,16,0.01
8713621883243|c24312||piece:39,pack:390|Daelmans stroopwafels|Daelmans||429,3.5,67,38,1.5,16,9,0.59
87111781|lglu||piece:3.4,pack:47|Dextro Energy Citroen + vitamine C (tabletten)|Dextro Energy||367,0,90,81,,0.5,0.3,0.02
8710434301032|c24001||piece:18.6,pack:298|Echte Enkhuizer jodenkoeken original|Echte Enkhuizer||510.8,5.4,64.5,28.5,3.7,25.3,10.8,0.9
1230000168045|c31004||pack:60|Feastables melkchocolade|Feastables||535,7.4,55.4,42.7,2.2,34.4,20.7,0.19
1230000168465|c31004||square:5,pack:60|Feastables melkchocolade amandel|Feastables||568,9.2,48,46,3.3,37,19,0.17
1230000168007|c31004||pack:60|Feastables melkchocolade crunch|Feastables||536,7.3,55.4,46.5,2.1,31,18.6,0.04
8000500192801|=sweet||piece:12.5,pack:100|Ferrero Rocher|Ferrero||603,8.2,44.4,39.9,0,42.7,14.1,0.15
8437020396011|=sweet||portion:50,pack:150|Franui frambozen in melkchocolade|Franui||358,5.2,35,34,1.2,22,13,105
3415581113716|c39515|m|scoop:50,pack:460|Häagen-Dazs Belgian chocolate|Häagen-Dazs||302,4.6,26,25.3,2.4,19.4,12.4,0.12
3415581152715|c39515||piece:86,pack:386|Häagen-Dazs cookies & cream|Häagen-Dazs||262,4.4,22.4,19.3,0.3,17.1,10.7,0.17
3415581176711|c39515|m|scoop:50,pack:460|Häagen-Dazs strawberry cheesecake|Häagen-Dazs||253,3.6,28.8,25.7,0.4,13.6,9.3,0.28
4001686372586|c31060||pack:45|Haribo Mega Roulette|Haribo||348.9,6.9,77,46,,0.5,0.1,0.07
8711327619623|c39515||scoop:50|Hertog aardbei-meringue-vanille-ijs|Hertog||178,1.4,29,24,,5.6,4.9,0.06
8711327671157|c39515||scoop:50|Hertog IJssalon drie chocolades|Hertog||215,3.4,30,27,0.9,8.8,6.6,0.15
8711327338357|c39515||scoop:50|Hertog slagroomijs|Hertog||221,3.7,23,21,,13,8.5,0.14
8711327616707|c39515||scoop:50|Hertog tiramisu-ijs|Hertog||196,2.3,31,23,,6.2,5.5,0.09
8711327338326|c39515||scoop:50|Hertog vanilleroomijs|Hertog||197,2.7,25,20,,9.6,6.4,0.09
3017627101604,8000500111581|c31004||bar:12.5,pack:200,big pack:300|Kinder chocolade|Kinder||566,8.7,53.5,53.3,1.2,35,22.6,0.31
80310167|c31004||bar:21,pack:126|Kinder Maxi|Kinder||563.4,8.6,53.3,53.3,0,35.2,22.4,0.31
8000500384794|c24312||piece:18,pack:90|Kinder Tronky|Kinder||521,9.8,57.1,43.2,2.2,27.8,14.2,0.43
4014400928877,4014400929010|c24312||piece:25,pack:125,big pack:200|Knoppers|Knoppers||546,9.2,51.6,34.2,,32.8,18.4,0.39
40144559|c24312||piece:25|Knoppers Black & White wafel|Knoppers||525,9.1,53.5,35.1,,30.6,18.5,0.43
40144474|c31000||bar:40|Knoppers KokosRiegel|Knoppers||518,6.7,54.1,41.6,,30.2,19.3,0.42
4014400929065|c31000||bar:40,pack:200|Knoppers NussRiegel|Knoppers||531,8.4,52.2,38.3,0,31.6,14.1,0.39
40144467|c31000||bar:40|Knoppers NussRiegel pinda|Knoppers||513,10,51.2,38.8,,29.4,14.3,1.65
40144627|c24312||piece:25|Knoppers wafel (25 g)|Knoppers||537,10.7,49.9,33.3,0,32,18.2,0.68
7622210410900|c24655||piece:37.5,pack:225|Liga Evergreen krenten|Liga||383,6.9,65,27,7.5,9.1,0.9,0.65
3046920028004|c31074||square:10,pack:100|Lindt Excellence 70% cacao|Lindt||566,9.5,35,30,12.2,41,24,0.02
3046920029780|c31074||square:10,pack:100|Lindt Excellence 70% cacao mild|Lindt||610,6.9,33,29,,48,29,0.01
3046920010047|c31074||square:10,pack:100|Lindt Excellence 78% cacao|Lindt||576,10,24,17,0,46,29,0.05
3046920028363|c31074||square:10,pack:100|Lindt Excellence 85% cacao|Lindt||584,12.5,19,11,5,46,28,0.02
3046920028370|c31005||square:10,pack:100|Lindt Excellence sinaasappel intens|Lindt||534,7,50,46.7,7.3,33,16.7,0.08
7610400085946|c31005||square:5,pack:150|Lindt Les Grandes pure chocolade, amandel & zeezout|Lindt||563,10,42,39,,38,14,0.14
7610400066198|c31010||square:5,pack:150|Lindt Les Grandes witte chocolade & amandel|Lindt||590,12,40,39,,42,17,0.17
8003340094052|c31074||piece:12.5,pack:200|Lindt Lindor 70% puur|Lindt||634,6.6,29,25,,53,38,0.03
8003340098609|c31004||piece:12.5,pack:200|Lindt Lindor melk|Lindt||625,5.3,43,42,,48,34,0.2
3046920020305|c31005||square:10,pack:100|Lindt pure chocolade gekarameliseerde hazelnoot|Lindt||535,6.3,52,48,,32,17,0.1
3046920045308|c31005||square:5,pack:150|Lindt Sensation Fruit bosbes & açaí|Lindt||466,3.6,59,54,,21,13,0.06
5410126676747|c24684||piece:22,pack:132|Lotus Biscoff Biscoff met Belgische chocolade|Lotus Biscoff||497,5.4,68.2,8.7,0.4,22,2.9,0.16
5410126003703|c31004||portion:15,pack:180|Lotus Biscoff melkchocolade met Biscoff|Lotus Biscoff||559,4.7,57,45,1.6,34,20,0.37
5410126006025|c24001||piece:6,pack:1200|Lotus Biscoff speculoos koekjes|Lotus Biscoff||484,4.9,72.6,38.1,1.3,19,8,0.92
5410126673753|c31010||square:5,pack:180|Lotus Biscoff witte chocolade met Biscoff|Lotus Biscoff||566,3.6,60,49,0.4,35,20,0.4
5410041138504|=sweet||piece:30,pack:150|LU cakejes|LU||393.3,5.2,59,30,1.7,15,2.9,0.58
5410041485301|c24684||piece:12,pack:150|LU Le Petit Chocolatier|LU||500,6.1,61,36,4.5,25,16,0.55
3017760002905|c24684||piece:20,pack:120|LU Petit Écolier melkchocolade|LU||513,6.3,61,43,2,27,15,0.35
5410041005707|c24684||piece:12.5,pack:150|LU Pim's sinaasappel|LU||397,3.3,66,48,2.5,13,5.8,0.44
7622210124401|c24684||piece:28.5,pack:171|LU Prince chocoprince vanille|LU||488,5.3,69,42,2.5,21,8.8,0.46
7622210495723,7622210495716|c24684||piece:18.7,pack:187.5,big pack:200|LU Prince ministars|LU||505,6.1,63,37,3.2,25,11,0.65
7622210120861|c24684||piece:28.5,pack:171|LU Prince omhuld met melkchocolade|LU||480,6.1,66,40,4,20,9.2,0.43
5410041169607|c24684||portion:50,pack:300|LU Prince start|LU||474,7.2,70,29,4.9,17,8.6,0.64
7622210776327|c24684||piece:15,pack:300|LU Prince vanille|LU||470,5.1,73,35,2.3,17,5.3,0.55
6194008533920|c24684||piece:15,pack:130|LU Prince vanille (130 g)|LU||513,5,70,32,3.6,23,12,0.25
5410041337501|c24655||piece:28.5|LU Time Out|LU||450,8.1,64,25,5.4,17,4.2,1.52
7622300501792|c24655||piece:28.5|LU Time Out speculaas|LU||493,6.9,67,28,3.1,21,5.9,0.93
8699141059101|=sweet||piece:23|Luppo Cake bite choco|Luppo||424,5.8,64,40,1.9,16,8.7,0.75
8711327640306|c39503||piece:14,pack:168|Magnum Bon bons salted caramel & amandel|Magnum||360,4.9,38,32,0,21,12,0.34
8711327640450|c39503||piece:14,pack:168|Magnum Bon bons white chocolate & cookies|Magnum||413,5.2,36,8.6,0.5,27,3.8,0.35
8721274813876|c39515||scoop:50,pack:300|Magnum Crackables almond|Magnum||311,4.6,32,28,4.6,18,9.7,0.12
8721274813562|c39515||scoop:50|Magnum Crackables classic|Magnum||289,3.6,31,10,1,16,10,0.12
8711327483729|c39503||piece:71,pack:284|Magnum Double gold caramel billionaire|Magnum||333,4.5,39,30,0.5,17,12,0.29
8721274816563|c39515||scoop:50,pack:305|Magnum Gold caramel billionaire|Magnum||290,3.8,35,27,0,15,9.1,0.26
8714100635674|c39503|m|piece:55,pack:330|Magnum Mini classic|Magnum||261,2.7,25,22,0,16,11,0.1
8711327578517|c39503||piece:47,pack:282|Magnum Mini deluxe caramel|Magnum||303,3.1,31,26,1.5,18,13,0.19
8711327663695|c39503||piece:71,pack:213|Magnum Utopia double cherry|Magnum||299,2.8,38,29,1.7,14,9.6,0.15
8711327665873|c39503||piece:70.5,pack:211.5|Magnum Utopia double hazelnut|Magnum||348,4.6,37,29,0.8,20,12,0.46
8711327612945|c39503||piece:79|Magnum White|Magnum||310,4.2,31,28,,19,13,0.17
8721274814453|c39515||scoop:50|Magnum White chocolate cookies|Magnum||326,4.6,34,29,0.6,19,11,0.22
5000159555777,5000159555692|=sweet||portion:25,pack:135,big pack:273|Maltesers|Maltesers||504,8.3,62,53,,25,15,0.38
4001686583388|c31060||handful:30,pack:325|Maoam Partymixx|Maoam||409,1.5,84,58,,7.8,4,0.01
5900951311277|c31000||piece:45,pack:225|Mars|Mars||443,4.5,70,61,,16,7.4,1.67
5000396056747|c24684||piece:16.7,pack:266|McVitie's Digestive chocolade|McVitie's||496,6,61.1,26.6,4.3,24.3,12.9,0.82
5000396045802|c24001||piece:15,pack:400|McVitie's Digestive original|McVitie's||483,7,63.6,15.1,3.7,21.3,10.1,1.3
87317763|c31059||piece:2.7,pack:190|Mentos fruit|Mentos||387,0,92,69,0.1,1.9,1.7,0.1
87317756|c31059||piece:2.7,pack:37.5|Mentos Mint|Mentos||389,0,93,69,,1.9,1.8,0
87311396|c31059||piece:2.7,pack:37.5|Mentos Rainbow|Mentos||387,0,92,69,,1.9,1.7,0.1
4014400900217|c31004||piece:12.5,pack:400|Merci Finest Selection|Merci||573,8,49.2,47.2,3.2,37.5,20.5,0.18
4014400901405|c31004||piece:12.5,pack:250|Merci Finest Selection melkchocolade|Merci||579,8.1,50.1,48.3,0,37.8,20.4,0.21
4014400925395|c31004||piece:5.2,pack:128|Merci Petits|Merci||574,8.2,49,46.9,,37.8,21.2,0.24
4014400934175|c31004||piece:12.5,pack:250|Merci yoghurt & fruit|Merci||578,6.2,51.5,49.5,,38.2,22,0.29
7622202050725|c31004||portion:20,pack:100|Milka Alpenmelk crème|Milka||579,5.2,52,51,1.2,38,22,0.27
7622202365829|c31004||square:5,pack:100|Milka Biscoff|Milka||523,5.7,60,59,2.4,28,17,0.25
7622300784751|=sweet||piece:35,pack:175|Milka Cake & Choc|Milka||428,5.5,56,30,1.4,21,4.1,0.57
7622210396334|=sweet||piece:25,pack:175|Milka Choc & Choc|Milka||454,5.6,58,40,1.6,22,7.9,0.57
7622300292508|=sweet||piece:30,pack:180|Milka Choco Supreme|Milka||533.3,6.7,56,43,2.8,31,18,0.28
7622300344757|c24312||piece:30,pack:180|Milka Choco wafer|Milka||535,5.6,60,47,1.3,30,17,0.29
7622400005176|c24684||piece:15,pack:100|Milka Choco-biscuit|Milka||531,6,61,52,1,29,16,0.35
7622202034107|c31004||portion:17,pack:85|Milka crème|Milka||556,6,55,54,1.7,34,20,0.25
7622202261626|c31004||portion:15,pack:90|Milka hazelnoten|Milka||552,7.2,52,51,2.9,34,17,0.25
7622300086404|c31004||portion:20,pack:100|Milka karamel|Milka||545,4.3,56,51,1.2,33,19,0.26
7622202296239|c31004||portion:31.6,pack:190|Milka karamel, zout & amandel|Milka||542,8,52,51,3.6,33,16,0.61
7622202271700,7622210656599,7622202304996|c31004||portion:15,pack:90,big pack:100,biggest pack:190|Milka melkchocolade|Milka||539,6.5,57,55,2.3,31,19,0.28
7622201137052|c24017||pack:110|Milka Mini cookies|Milka||503.7,5.9,62,34,3,25,13,0.94
7622202261442|c31004||square:5,pack:250|Milka MMMAX hele hazelnoten|Milka||560,7.9,48,47,3.5,36,16,0.23
7622201676810|c24312||portion:30,pack:270|Milka MMMAX Nussini choco wafer|Milka||556,5.7,54,50,2.4,34,18,0.25
7622210656490|c31004||piece:7,pack:100|Milka Oreo chocolade|Milka||564,4.8,56,49,1.6,35,20,0.32
7622210824721|c24684||piece:18.4,pack:92|Milka Oreo sandwich|Milka||518,5.7,61,50,2.1,27,16,0.5
7622201109615|c31010||portion:20,pack:100|Milka Oreo witte chocolade|Milka||560,3.8,59,54,0.5,34,19,0.32
7622202261565|c31004||pack:95|Milka vegan hazelnoot|Milka||563,8.2,47,45,3.7,37,16,
7622202286698|c31010||portion:15|Milka witte chocolade|Milka||533.3,4,65.3,65.3,0,28,17.3,0.27
5010822115078|=sweet||piece:32.5,pack:195|Mrs Crimbles kokosmacaroons|Mrs Crimbles||448,3.7,53.7,39.6,3.3,22.9,20.3,0.1
0612322000028|c24655||piece:10,pack:160|Nairn's haverkoekjes gember|Nairn's||460,8,62,17,6,19,8,5.04
0612322000783|c24655||portion:40,pack:160|Nairn's haverkoekjes pure chocolade-kokos|Nairn's||478,8.5,55.8,18.8,7.7,22.9,11.1,0.78
0612322030209|c24655||piece:15,pack:160|Nairn's Oaties|Nairn's||493,7.5,59.8,20.3,5.9,23.5,8,0.97
8000500390306|c24684||piece:13.8,pack:193.2|Nutella biscuits|Nutella||515,7.9,64,35.8,,24.8,1.6,0.55
8593893769687|c31000||piece:30,pack:150|Nuts|Nuts||491,5,61.2,53.1,1.7,24.7,10.3,0.15
7622210137258|c24684||piece:14.2,pack:157|Oreo Double Creme|Oreo||492,4.3,67,40,2.3,22,7.4,0.58
7622300489434|c24684||piece:20.5,pack:246|Oreo Enrobed melkchocolade|Oreo||505,4,65,47,2.3,25,12,0.49
7622300489427|c24684||piece:20.5|Oreo Enrobed wit|Oreo||507.3,4.9,63.4,47.8,1.5,24.4,11.2,0.48
4008400183022|=sweet||piece:10,pack:230|Raffaello|Raffaello||627,7.4,38.6,33.6,,48.3,29.5,0.27
4000417025005|c31005||piece:6.5,pack:100|Ritter Sport marsepein|Ritter Sport||496,7,52,51,6.2,27,11,0.01
4000417700001|c31004||piece:5,pack:100|Ritter Sport melkchocolade hele hazelnoten|Ritter Sport||566,9,48,43,0,37,14,0.15
4000417702005|c31005||piece:6.3,pack:100|Ritter Sport pure chocolade hele hazelnoten|Ritter Sport||577,8.4,39,37,3.7,41,16,0.01
4000417652706|c31004||square:5,pack:176|Ritter Sport schokowürfel mix|Ritter Sport||570,6.5,50,47,0.8,38,21,0.33
4000417701008|c31010||piece:6.3,pack:100|Ritter Sport witte chocolade hele hazelnoten|Ritter Sport||583.6,7.9,48,44,0,40,16,0.22
8008698013021|c24017||piece:33,pack:100|Schär Choco chip cookies glutenvrij|Schär||523,4.3,62,21,2.8,28,15,0.55
8008698001318|=sweet||piece:35,pack:350|Schär Pausa Ciok glutenvrij|Schär||424.5,5.3,59,36,,18,11,0.42
8710412042742|c24655||pack:43.5|Sultana fruitbiscuit bosvruchten|Sultana||356.3,5.1,69,25.1,4.6,7.1,0.7,0.61
8710412042766|c24655||piece:15,pack:175|Sultana fruitbiscuit peer & kaneel|Sultana||374,5.2,72.7,26.3,4.5,7.2,0.8,0.62
7614500010013|c31004||portion:25,pack:100|Toblerone melkchocolade|Toblerone||529,5.6,61,60,2.4,28,17,0.12
4014400900576|=sweet||piece:8.3,pack:400|Toffifee|Toffifee||521,6,58.9,48.8,,29,12.7,0.27
4014400932133|=sweet||piece:8.3,pack:125|Toffifee Coconut|Toffifee||524,5.4,58.5,48.7,0,29.9,15.5,0.27
8717677334094|c31004||pack:100|Tony's Chocolonely melkchocolade 32%|Tony's Chocolonely||543,7.7,52,51,0,33,20,0.21
8717677332175|c31004||piece:8,pack:180|Tony's Chocolonely melkchocolade hazelnoot|Tony's Chocolonely||559,8.4,47,46,1.1,36,18,0.19
8720701148840|c31004||square:5,pack:127|Tony's Chocolonely Praline hazelnoot crunch|Tony's Chocolonely||554,8.2,49,48,,35,15,0.16
8717677337828|c31010||portion:20,pack:180|Tony's Chocolonely witte chocolade framboos-knettersuiker|Tony's Chocolonely||559,6.1,55.2,53.8,0.1,34.6,20.8,0.2
8721274803761|c39524||piece:50|Twister Mini pineapple|Twister||86,1,18.6,14.2,1,0.5,0.4,0.02
5000159560726|c31000||piece:20,pack:333|Twix Mini|Twix||495,4.5,65,48,,23.5,14,0.39
5000159527279|c31000||piece:23,pack:230|Twix Salted caramel|Twix||491,4.3,65,49,1.8,24,14,0.83
8710412236257|c24001||piece:12|Verkade Brosse biscuits tarwe|Verkade||458,7.5,70.8,21.7,,15,6.7,1.17
8710412973121|c24001||piece:5.8,pack:200|Verkade Café Noir|Verkade||458,4.9,76,39,,14,3.9,0.07
8710412045446|c24684||piece:16.7|Verkade Chocorondjes melk|Verkade||527,7,60,33,1.7,28,17,0.83
8710412047204|c24655||piece:15,pack:255|Verkade Crunchy haverkoek|Verkade||470,7.2,60.5,22.4,6.4,20.7,8.8,0.8
5000396045840|c24684||piece:16.7,pack:400|Verkade Digestive pure chocolade|Verkade||495,6,60.8,27.6,4.2,24.2,12.8,0.88
8710412046818|c31004||piece:11.6,pack:93|Verkade Dubai Style melkchocolade|Verkade||535,7.7,55.5,47.7,2.2,33.5,16,0.34
8710412973633|c24001||piece:11.4,pack:220|Verkade Knappertjes|Verkade||432,8.2,78.2,17.8,1.7,9.2,4.1,1.1
8710412042254,8710412240063|c24684||portion:30,pack:150|Verkade Lange Nekken|Verkade||493,6.4,67.6,38.7,2,21.3,11.6,0.53
8710412046863|c24001||piece:8.7,pack:261|Verkade mariakoekjes volkoren|Verkade||444,8.6,65.7,22.1,6.4,14.9,6.3,1.38
8710412041066|c31004||portion:21.2,pack:100|Verkade melkchocolade hazelnoot|Verkade||579,7.9,48.6,44.6,4.1,38.3,14.7,0.11
8710412973572|c24001||piece:10,pack:240|Verkade Nizza kokos|Verkade||453,6,77.3,32,1.6,13,6.5,0.69
8710412043060|c24001||piece:11.9,pack:177|Verkade Nizza kokos & puur|Verkade||479,6.2,69.8,32.1,3,18.8,10.2,0.58
8710412044388|c31005||portion:22.5,pack:90|Verkade pure chocolade 52%|Verkade||521,5.4,49.6,46.9,8.5,31.6,18.9,0
8710412044425|c31074||portion:25,pack:90|Verkade pure chocolade extra puur|Verkade||528,9.6,31.2,25.6,15.2,37.2,22.4,0.04
8710412042612,8710412046887,8710412974401|c24001||piece:8.4,pack:250|Verkade San Francisco naturel|Verkade||441,7.3,77.6,23.9,1.5,10.9,5,0.97
8710412042575|c24001||portion:25,pack:150|Verkade Sprits|Verkade||530,5.1,62.2,24.2,1.1,28.7,14.8,0.72
8710412043800|c24684||portion:25,pack:100|Verkade Tops|Verkade||498,5.8,60.9,27.8,3.9,24.8,13.7,0.89
8713500081012,8713500013273|lbar||bar:24,pack:96|B'tween Protein reep pinda & chocolade|B'tween||552,17,38,20,5.1,36,5.3,0.28
8713500081104|c31106||bar:23|B'tween reep cinnamon roll|B'tween||426.1,7.6,64,25,3,15,11,0.55
8713500080213|c31106||bar:25,pack:150|B'tween reep kokos & chocolade|B'tween||462,5.7,59,28,5.5,22,17,0.42
5000159532921|c31106||bar:30,pack:90|Be-Kind reep karamel, amandel & zeezout|Be-Kind||534,16,19,14,17,40,7.9,0.72
5000159528481|c31106||bar:40|Be-Kind reep pure chocolade, noten & zeezout|Be-Kind||523,17,24,16,13,37,7.6,0.75
8719153015145|c4004||handful:30,pack:75|BioToday linzenchips zeezout|BioToday||442,12,57,0.7,3.2,18,1.7,1.7
8718247991976|c4004||portion:30,pack:150|Boerderij aardappelchips gezouten|Boerderij||466.7,7.5,54.9,0,4.7,24.5,2.3,0.98
8718247992836|c4004||portion:30,pack:150|Boerderij aardappelchips zonder zout|Boerderij||451,7.5,54.7,0.3,0,22.5,2.2,0
8710482534871|c31106||bar:22.2,pack:200|Bolletje Goed Bezig protein reep|Bolletje||439.7,22,45,14,14,16,1.8,0.37
8710482533119|c38107||portion:30,pack:115|Bolletje Pepsels kaas|Bolletje||453,12,63,1.5,2.8,16,2.8,2.6
8710482533782|c31106||bar:40,pack:240|Bolletje reep amandel & havermout|Bolletje||418,11,39,8.5,24,19,4.2,0.03
8710482534864|c31106||bar:25,pack:226|Bolletje zaden- en pittenreep|Bolletje||558,17,28,2.1,13,39,3.7,0.34
8710398502308,8710398535825|c38417||portion:30,pack:125,big pack:170|Bugles Nacho cheese|Bugles||529,5.9,58,6.4,1,30,2.9,1.7
8710398517845|c38417||handful:30,pack:125|Bugles Original|Bugles||534,5.8,58,3.6,1,31,2.9,1.8
8710398502711|c38417||handful:30,pack:125|Bugles Sweet chilli|Bugles||532,6.4,57,4.3,1,31,2.9,1.67
8710873997193|=bread||portion:25,pack:75|Buiteman kaaskoekjes oude geitenkaas|Buiteman||524,15,36,0.5,,35,18,2.3
8711200337774,8710522950302|c31106||bar:35|Calvé pindakaasreep|Calvé||486,20,27,13,14,30,5.5,0.6
8710398529732|c38417||portion:30|Cheetos Chipito paprika|Cheetos||517,5.4,61,5,2.1,28,2.2,1.7
8710398520036|c38417||portion:30|Cheetos Crunchetos|Cheetos||541,5.3,58,3.3,1.1,32,4.2,
8710398502506|c4004||portion:30,pack:110|Cheetos Nibb-it Sticks|Cheetos||470,4.3,64,3.2,2.9,21,1.8,2.7
8710398502490|c38417||portion:30,pack:110|Cheetos Spinners paprika|Cheetos||462,7,68,3.3,2.3,17,1.6,2.1
8710398525291|c38417||portion:65|Cheetos Twisted Flamin' Hot|Cheetos||534,5.5,60,,1.1,30,,
8710532457273,8710532446673|c4004||pack:30,big pack:170|Chio Heartbreakers|Chio||514,4.8,58,4.2,2.2,29,2.3,1.77
8710532467562|c4004||portion:30,pack:90|Chio Pom-Bär original|Chio||511,3,63.4,2.2,5,26.1,2.6,1.5
8710522975602|=other||portion:25,pack:100|Conimex bali-kroepoek|Conimex||504,1.1,70,10,1.1,24,1.9,1.87
8710522975589|=other||portion:25,pack:75|Conimex cassavekroepoek|Conimex||483,1.2,66,9.2,4.6,23,2.2,1.3
8710522975961,8710522975985|=other||portion:25,pack:75|Conimex Jakarta-kroepoek|Conimex||508,1.3,64,11,2.9,27,2.1,2.1
8710522975626|=other||portion:25,pack:20|Conimex Java-kroepoek|Conimex||503,1.2,69,8.9,1.2,24,1.9,2.3
8710522975015|=other||portion:25|Conimex kroepoek naturel|Conimex||493,1.8,64,9.4,3.1,25,2,3.44
8710522975664|=other||portion:25,pack:75|Conimex pittige cassavekroepoek|Conimex||483,1.6,65,9.3,4.5,23,2.2,1.5
5414359962646|c4004||portion:30,pack:150|Croky Explosions paprika|Croky||513,6.3,55,2.8,4.3,29,2.4,1.57
5414359972652|c4004||handful:30,pack:150|Croky Explosions sriracha|Croky||517,6.2,55,3.8,4.4,29,2.4,1.28
5414359962677|c4004||handful:30,pack:150|Croky Explosions sweet chili|Croky||517,6.1,56,3.8,4,29,2.3,1.61
5414359962615|c4004||portion:30,pack:150|Croky Explosions Thai curry|Croky||517,6.5,54.7,2.4,4.3,29.3,2.4,1.51
5414359995682|c38417||pack:160|Croky tortillachips bolognese|Croky||471,7.7,60,3.1,5.7,21,2,1.2
5414359995668|c38417||portion:30,pack:160|Croky tortillachips nacho cheese|Croky||473,8,59,2.7,5.8,21,2.1,1.4
8710398523617|c38417||handful:30,pack:170|Doritos Cool American|Doritos||476.7,6.1,62,1.9,5.6,22,1.8,1.1
8710398161987,8710398531636|c38417||portion:30,pack:140,big pack:170|Doritos Nacho cheese|Doritos||480,6.8,61,3.7,5.5,22,2.2,0.89
8710398523679|c38417||handful:30,pack:170|Doritos pure paprika|Doritos||479,6.1,60,2.9,6,22,1.9,1.1
8710398510600|c38417||handful:30,pack:272|Doritos Sweet chili pepper|Doritos||477,6.4,60,4.5,5.5,22,2,1.1
8710398603319|c38417||pack:44|Doritos Sweet chili pepper (44 g)|Doritos||499,6,59,5.2,5.7,25,2.7,1.1
8710398517340|=nut||handful:30,pack:275|Duyvis borrelnootjes|Duyvis||539,15,41,6.3,3,34,4.9,1.4
8710398517449|=nut||handful:30,pack:450|Duyvis borrelnootjes (450 g)|Duyvis||578,15,38,6.3,,40,5.3,1.7
8710398530769|=nut||handful:30,pack:500|Duyvis borrelnootjes cocktail|Duyvis||527,13,43,6.9,4.6,32,3.5,1.28
8710398509901|=nut||handful:30|Duyvis borrelnootjes red pepper & garlic|Duyvis||574,14,39,7.4,,40,5.2,2.1
8710398535474|=nut||handful:30,pack:300|Duyvis borrelnootjes sweet chilli pepper|Duyvis||532,15,41,6.8,2.9,34,4.9,1.28
8710398517364|=nut||handful:30,pack:275|Duyvis Borrelplankje|Duyvis||541,15,41,6.4,3.1,34,4.9,1.38
8710398011572|=nut||handful:30,pack:200|Duyvis Crac-a-Nut barbecue|Duyvis||525,13,43,6.9,4.6,32,3.5,1.28
8710398520876|=nut||handful:30,pack:175|Duyvis Oven Baked smoked paprika|Duyvis||509,15,52,6.1,,26,4.2,1.5
8710398169662,8710398527622|c15002||handful:30|Duyvis pinda's gezouten|Duyvis||613,26,11,6.9,6.8,52,7.7,0.73
8710398162625|c15002||handful:30,pack:235|Duyvis pinda's gezouten (235 g)|Duyvis||633,26,11,6.9,6.8,52,7.7,0.73
8710398529800|=nut||handful:30,pack:275|Duyvis Tijgernootjes|Duyvis||533,14,43,6.3,4.8,33,3.9,1.2
8710398517524|=nut||handful:30,pack:275|Duyvis Tijgernootjes paprika|Duyvis||541,14,45,7.2,4.8,33,4.9,2
8000500416938|c31106||bar:40,pack:120|Eat Natural reep protein pinda & pure chocolade|Eat Natural||551,19.5,33.4,24.9,5.9,36.3,14.1,0.25
5060878780386|c4004||portion:19,pack:95|Eat Real linzenchips|Eat Real||456,13,59,0.7,4.4,18,1.5,2.16
4250519666099|lwpi||scoop:30,pack:300|ESN Isoclear|ESN||350,82,2.5,0.5,,0.3,0.2,0.21
4250519679709|lwpi||scoop:30,pack:300|ESN Isoclear aardbei-limoen|ESN||349,83,0.7,0.4,,0,0,0.1
5391532120096|lbar||bar:55|Fulfil proteïnereep chocolate hazelnut|Fulfil||383.6,34.5,29.1,25.5,6.2,16.4,6.9,0.2
5391532121710|lbar||bar:55|Fulfil proteïnereep salted caramel|Fulfil||372,37,29,2.6,4.7,15,8.8,0.64
8720256082750|c31106||bar:20,pack:40|Holie's Crunchy bar amandel-speculaas|Holie's||465,16.4,39.6,3.3,21.3,25.8,2.5,0.32
8721161523123|c24017||piece:20,pack:120|Holie's Protein cookies chocolate chip|Holie's||499,22,23.4,3.6,19.2,31.5,4,0.2
8721161523048|lbar||bar:40,pack:120|Holie's Protein koekreep|Holie's||458,22,23.3,4.6,21.4,26.3,4.5,0.17
8713276011336|c9230||bowl:40|Jimmy's popcorn original|Jimmy's||469,8.4,50.5,0,11.5,24.9,8.7,2.4
8713276011312|c9230||portion:20,pack:100|Jimmy's popcorn zoet|Jimmy's||471,5.9,59.2,23.4,9.2,21.8,7.6,0
8718781203252|c4004||handful:30|Kettle chips sea salt|Kettle||503,6.4,49,0.7,5.1,30,2.5,0.9
8718781203276|c4004||handful:30,pack:130|Kettle chips sea salt & black pepper|Kettle||489,6.4,50,1,5,28,2.3,1.3
8710398536228|c4004||portion:30|Lay's Gourmet zeezout, olijfolie & kruiden|Lay's||514,6.7,49,1.3,5.5,31,2.5,0.97
8710398502285|c4004||portion:30,pack:125|Lay's Grills|Lay's||493,6.6,60,3.4,2.9,24,3.1,2.1
8710398502292|c4004||handful:30,pack:125|Lay's Mama Mia's kaas-paprika|Lay's||476,3.5,63,1.2,4.2,22,1.7,2.9
8710398529886,8710398524195,8710398531728|c4004||portion:30,pack:125,big pack:185,biggest pack:275|Lay's Max paprika|Lay's||515,6.7,49,2,4.8,31,2.3,1.2
8710398536471|c4004||portion:30|Lay's Max patatje mayo-pinda|Lay's||514,7.4,49,3.1,4.8,31,2.3,1.4
8710398524157|c4004||portion:30,pack:185|Lay's Max pickles|Lay's||512,6.7,50,3.5,4.6,31,3.2,1.2
8710398529862|c4004||portion:30,pack:275|Lay's Max salt 'n pepper|Lay's||520,6.7,50,1.5,4.8,32,3.2,0.92
8710398526014,8710398604606,8710398500410,8710398526694|c4004||portion:30,pack:40,big pack:200,biggest pack:275|Lay's Naturel|Lay's||517,6,52,0.5,4.6,30,2.3,1.1
8710398160911|c4004||pack:150|Lay's Oven Baked barbecue|Lay's||427,5.2,69,7.1,6,13,1.2,0.77
8710398160881|c4004||portion:30,pack:150|Lay's Oven Baked geroosterde paprika|Lay's||427,5.1,69,6.9,6.1,13,1.2,0.81
8710398160850|c4004||handful:30,pack:150|Lay's Oven Baked mediterrane kruiden|Lay's||426,5.6,69,6.9,5.9,13,1.3,0.82
8710398160829,8710398526588|c4004||portion:30,pack:150|Lay's Oven Baked naturel|Lay's||428,5.1,70,5.1,5.9,13,1.2,0.85
8710398525918,8710398500434|c4004||portion:30,pack:200,big pack:275|Lay's Paprika|Lay's||507,6,54,2.6,4.7,29,2.2,0.65
8710398526038,8710398532220|c4004||portion:30,pack:200|Lay's Pickles|Lay's||503,6.3,55,1.8,5,27,2.1,1.3
8710398160034|c4004||portion:30,pack:150|Lay's Sensations Mexican peppers & cream|Lay's||490,6.5,56,3.4,5.2,25,2.1,0.77
8710398160027|c4004||portion:30,pack:150|Lay's Sensations Thai sweet chili|Lay's||489,6.4,56,3.6,5.2,25,1.9,0.64
5000159516198|lbar||bar:50|Mars Protein reep|Mars||385,20,54,32,,11,6.3,0.64
4255719308718|lwpi||scoop:30,pack:300|More Clear protein ice tea perzik|More||346.7,80,2.7,,0,0,,
4255719308169|lwpc||scoop:25,pack:300|More Protein iced coffee|More||378,65,16,6.6,2.3,5.9,3.4,0.55
4255719310735|lwpc||scoop:30,pack:300|More Protein iced matcha latte|More||372,66,8.4,5.2,4,6,3.1,0.52
5059883468587|lwpi||scoop:30,pack:480|Myprotein Impact whey isolate chocolade|Myprotein||354,79,4.1,1.6,,1.8,1,0.61
0612322030339|c31106||bar:40,pack:160|Nairn's haverreep rozijn, appel & kaneel|Nairn's||448,7,62,12.1,7.8,17.4,6.8,1.02
5060088705087|c31106||bar:35,pack:140|Nākd reep cocoa delight|Nākd||390,8.3,53,43,9.4,14,2.9,0.03
5060088700549|c31106||bar:44|Nākd reep fruit & fibre aardbei-framboos|Nākd||389,11,42,33,14,16,2.6,0.02
5060088707401|c31106||bar:35|Nākd reep lemon cake|Nākd||388.6,6,51.4,45.7,11.1,15.1,7.1,0.03
8410076601414|c31106||portion:42,pack:210|Nature Valley Crunchy haver & honing|Nature Valley||467,8.7,64.3,26.8,6.4,18.1,2.2,0.85
8410076610546|lbar||bar:40,pack:160|Nature Valley Protein reep salted caramel & noten|Nature Valley||495,26,26.1,15.8,10.8,29.5,6.8,0.92
5060751997955|lwpi||scoop:24,pack:240|Optimum Nutrition Clear whey & collageen|Optimum Nutrition||350,83.3,2.9,0,,0,0,0
5060751994602|lwpc||scoop:30|Optimum Nutrition Gold Standard whey chocolade|Optimum Nutrition||374,76,5.3,3.2,2.3,4.6,1.7,0.38
5060751994626|lwpc||scoop:30,pack:300|Optimum Nutrition Gold Standard whey vanille-ijs|Optimum Nutrition||374,79,5.6,4,,4,1.8,0
5060751994763|lbar||bar:70|Optimum Nutrition proteïnereep nutty chocolate caramel|Optimum Nutrition||345.7,28.6,24.3,9.3,7.9,15.7,7.4,0.75
5053990161607,5053990161669|c4004||portion:30,pack:40,big pack:165|Pringles Paprika|Pringles||522,6.7,54,3.2,4.4,30,2.8,1.3
5053990151035|c4004||handful:30,pack:165|Pringles Pizza|Pringles||521,6.6,54,3.5,4.1,30,2.9,1.2
5053990127740|c4004||handful:30,pack:165|Pringles Sour cream & onion|Pringles||511,6.1,54,4.9,4.9,29,2.7,1.1
5060283762199|c4004||portion:20,pack:85|Proper linzenchips zeezout|Proper||482,9.7,63.6,1,0.7,20.8,3,1.84
5060283760072|c9230||portion:28,pack:90|Proper popcorn zoet & zout|Proper||464.3,7.5,56.4,11.4,12.5,20.4,1.8,0.63
7311312008183|c38417||handful:30,pack:475|Santa Maria nachochips original|Santa Maria||472,6.6,64,0.8,4,20,2,0.88
7311312008107|c38417||portion:40,pack:185|Santa Maria tortillachips kaas|Santa Maria||472,6.6,64,1.5,4,20,2,1.6
8008698031018|c4004||portion:24,pack:170|Schär Curvies glutenvrij|Schär||491,4.7,61,4,4.9,24,1.8,0.81
8710398533876|c4004||portion:30|Smiths Sticks paprika|Smiths||491,6.2,60,2.8,3.9,24,2.1,1.3
5000159516211|lbar||bar:47|Snickers Protein reep|Snickers||409,23,42,30,,17,6.1,0.57
8412600047484|c38417||portion:25,pack:100|Takis Blue Heat|Takis||497,5.9,54,2.3,8.5,27,9.8,1.7
5060088709948|lbar||bar:50|Trek Protein flapjack pindakaas|Trek||487,18,46,23,3,25,10,0.94
5713388060102|c13011||portion:10|True Dates dadels caramel popcorn|True Dates||332,2.4,69,65,11,2.7,1.7,0.31
5745000657230|c13011||portion:40|True Dates dadels sweet peach|True Dates||334,2.3,70,68,10,2.7,1.9,0.02
5410041143508|c7351||piece:5,pack:100|TUC crackers bacon|TUC||476.7,8.5,66,7,2.4,19,8.9,2.2
7622300571351|c7351||piece:5,pack:100|TUC crackers kaas|TUC||501,7.6,63,6,2.1,24,11,2.1
5410041332209|c7351||piece:5,pack:100|TUC crackers salt & pepper|TUC||500,7.5,62,4.6,2.3,23,11,3.13
5060042641437|c4004||pack:150|Tyrrells chips mature cheddar & chive|Tyrrells||469,6.9,50,3.8,5.4,26,2.6,1.3
5060042641406|c4004||portion:30|Tyrrells chips sea salt & cider vinegar|Tyrrells||467,5.8,51,2.2,5.1,25,2.2,1.8
8720986898485|=supp||pack:50|Upfront Chiapudding framboos (poeder)|Upfront||427,25,39,11,22,14,6.7,0.21
8720986899840|lbar||bar:50|Upfront eiwitreep choco-hazelnoot|Upfront||439.5,25,34,24,7.9,21,7.7,0.4
8720986894500|lbar||bar:50|Upfront eiwitreep crisp framboos-witte chocolade|Upfront||355,29,31,23,14,9.7,5.6,0.29
8710412973657|c7351||portion:30,pack:150|Verkade Shuttels kaas & ui|Verkade||495,11.1,59.6,7.2,2.2,23.1,16.5,2.06
8719881036429|lwpc||scoop:30,pack:600|XXL Nutrition Whey protein|XXL Nutrition||393.3,77,8.1,7.7,0,6.7,4.2,0.13
8711812407780|c31106||bar:25,pack:75|Zonnatura notenreep amandel|Zonnatura||549,21,27,23.7,7.4,38,4.8,0.01
8711812425470|=legume||portion:100|Zonnatura snackmix veggie|Zonnatura||459,38,16,7.1,,24,4,1.3
8722200962828|c18348|m|bottle:500|AA Drink High Energy|AA Drink||41,0,9.9,9.5,,0,,0.02
8712000059309|c5004|m|can:330|Amstel Radler 0.0 citroen|Amstel||28,0.1,6.9,5.6,,0.1,0,0.01
8720157464310|c2070|m|glass:250,big bottle:1000|Appelsientje 100% sinaasappelsap|Appelsientje||41,0.7,8.6,8.6,0.3,0,0,0
0613008730772|c18075|m|glass:250,bottle:500|Arizona Blueberry white tea|Arizona||20,0,5.2,4.9,0.3,0,0,0
0613008739027|c18010|m|glass:250|Arizona cocktail fruit|Arizona||35,0,8.9,8.4,0,0,0,0.01
0613008742409|c18075|m|glass:250,big bottle:1000|Arizona ijsthee perzik|Arizona||21,0,4.9,4.8,0,0,0,0
8714800011426|c5030|m|can:500|Bavaria Malt original|Bavaria||19,0.3,4.5,1.9,,0,0,0
4000177030042|=drink|m|pack:200|Capri-Sun Multi zero|Capri-Sun||3,0,0.5,0.5,,0,0,0
6430056289847|c18353|m|can:250|Celsius Kiwi guava|Celsius||3,0,0,,,0,,
6430056289854|c18353|m|can:250|Celsius Peach vibe|Celsius||3,0,0,0,0,0,0,0
5449000050205|c18060|m|can:330|Coca-Cola Light|Coca-Cola||0.2,0,0,0,0,0,0,0.02
5000112658620,5000112544602,5000112648461|c18018|m|can:250,bottle:500,big bottle:1000|Coca-Cola Original taste|Coca-Cola||42,0,10.6,10.6,0,0,0,0
5000112658873,5000112646702,5000112650884,5000112648478|c18060|m|glass:250,can:330,bottle:500|Coca-Cola Zero sugar|Coca-Cola||0.3,0,0,0,0,0,0,0.01
8713300049847|c2070|m|glass:200,big bottle:1000|Coolbest Premium orange|Coolbest||42,0.7,8.9,8.9,0.5,0,0,0
8720157467632|=drink|m|glass:250,pack:1500|DubbelFrisss 1kcal appel-zwarte bes|DubbelFrisss||1,0,0.2,0,0,0,0,0
8720157403838|=drink|m|glass:250|DubbelFrisss 1kcal blauwe bes-bubblegum|DubbelFrisss||1,0,0.2,,,0,,0
8720157400769|=drink|m|bottle:350|DubbelFrisss 1kcal framboos-cranberry|DubbelFrisss||1,0,0.1,0.1,,0,,0
8720157468615|=drink|m|glass:250|DubbelFrisss 1kcal sinaasappel-mandarijn|DubbelFrisss||1,0,0.2,0.2,,0,0,0
4002103019107|c5030|m|bottle:500|Erdinger Weizen alcoholvrij|Erdinger||25,0,5.3,3.6,0,0,0,0
5000112659306,5000112659559|c18010|m|can:330,big can:250|Fanta Orange|Fanta||19.2,0,4.4,4.4,0,0,0,0
5060108450386,5060108457927|s14136|m|can:250,bottle:500|Fever-Tree Ginger beer|Fever-Tree||40,0,10.1,9,0,0,0,0
5060108450447|s14136|m|glass:250,bottle:500|Fever-Tree Ginger beer light|Fever-Tree||19,0,4.9,4,,0,0,0
5060108450508,5060108450546|c18344|m|can:200,bottle:500|Fever-Tree Mediterranean tonic|Fever-Tree||34,0,7.9,7.9,0,0,0,0.02
5060108451697|c18344|m|glass:200,bottle:500|Fever-Tree Mediterranean tonic light|Fever-Tree||17,0,4.2,4.2,,0,,0.02
8714363153519|c2074|m|glass:200,big bottle:1000|Flevosap appel-peersap|Flevosap||41,0.1,10,9.6,,0,,0
5449000238771|c18075|m|glass:250,big bottle:1500|Fuze Tea Green ice tea|Fuze Tea||20,0,4.7,4.6,,0,0,0.05
87167672|c5004|m|bottle:300|Grolsch Radler|Grolsch||30,0.4,6.8,3.6,,0,0,0.01
5000213024829|c5030|m|can:440|Guinness Draught 0.0|Guinness||17,0.3,3.8,0.7,,0,,
8720157467212|c2071|m|glass:250,big bottle:1000|Healthy People Boosting golden kiwi|Healthy People||47,0.2,11.2,10.5,0.4,0,0,0
8717677035007|c2017|m|glass:250,big bottle:1000|Healthy People granaatappelsap|Healthy People||38,0.1,9.3,9.1,,0.1,0,0.01
8713500013006|c18010|m|can:250|Hero Cassis (blikje 250 ml)|Hero||28,0.1,6.6,6.5,0,0.1,0,0.01
8713500008460|c18010|m|glass:250,pack:1250|Hero Cassis original|Hero||46,0,11.4,11.4,,0,0,0.03
8713500011712,8713500013013,8713500008477|c18010|m|can:250,pack:1250|Hero Cassis zero|Hero||4,0,1,1,0,0,0,0.03
8725000654276|c5030|m|bottle:300|Hertog Jan 0.0% bier|Hertog Jan||18,0.4,4.2,0.8,,0,0,0
96203446|=drink|m|bottle:80|Innocent Immunity shot gember|Innocent||26,0,6.5,6.5,,0,,
5038862138161|c18011|m|bottle:500|Innocent kokoswater|Innocent||14,0.2,3.2,2.5,0,0,0,0.06
5038862233354|c2500|m|bottle:300|Innocent Super smoothie antioxidant|Innocent||53,1.3,13,11,0.9,0.1,0,0
5038862239769|c2500|m|bottle:300|Innocent Super smoothie berry energise|Innocent||53,1.5,11,10,1.4,0,0,0
5038862134750|c2071|m|glass:250,bottle:900|Innocent Tropical juice|Innocent||43,0.4,10,9.5,0.4,0,0,0
8715700122434|=drink|m|portion:30,bottle:600|Karvan Cévitam siroop aardbei|Karvan Cévitam||264,0,64,56,,0,0,0.02
8710395948628|=drink|m|portion:30,bottle:600|Karvan Cévitam siroop aardbei zero|Karvan Cévitam||9,0,0.7,0.5,0,0,0,0
8715700122472|=drink|m|portion:30,bottle:600|Karvan Cévitam siroop cassis|Karvan Cévitam||232,0,56,55,,0,0,0.02
8715700122427|=drink|m|portion:30,bottle:600|Karvan Cévitam siroop framboos|Karvan Cévitam||262,0,64,63,,0,0,0.03
8710395948659|=drink|m|portion:30,bottle:600|Karvan Cévitam siroop multivruchten zero|Karvan Cévitam||8,0,0.5,0.5,,0,0,0
8715700122397|=drink|m|portion:30,bottle:600|Karvan Cévitam siroop tropical|Karvan Cévitam||262,0,62,62,,0,0,0.02
8711327549869|c18075|m|bottle:500|Lipton Ice tea green zero|Lipton||1,0,0,0,0,0,0,
8711327596696|c18075|m|can:330|Lipton Ice tea zero|Lipton||2,0,0,0,,0,0,0.12
8711327579057|c18075|m|bottle:500|Lipton Peach ice tea|Lipton||13,0,3.1,3,0,0,0,0.03
8711327550919|c18075|m|bottle:500|Lipton Peach ice tea zero|Lipton||1,0,0,0,,0,,
8714100616963|c18075|m|glass:250,can:330|Lipton Sparkling ice tea original|Lipton||20,0.5,4.7,4.5,,0.5,0.1,0.11
8718226323040|=drink|m|glass:250,pack:1000|Maaza mangodrank|Maaza||46,0,10.8,10.8,,0,0,0
8718226323064|=drink|m|glass:250,pack:1000|Maaza passievruchtdrank|Maaza||48,0.5,11,11,0,0,0,0
8445291509429|c18151|m|cup:250|Nescafé Frappé (bereid)|Nescafé||79,3.6,12,11.9,0.3,1.7,1.1,
1200101008335|=drink|m|glass:250,pack:1000|Ocean Spray Cranberry-perzik pink|Ocean Spray||36,0,8.5,8,,0,0,0
3124480200433|c18010|m|glass:250,big bottle:1500|Orangina|Orangina||39,0.1,9.2,9.1,0,0.1,0,0.01
3124480185020|c18010|m|glass:200,big bottle:1500|Orangina Zero|Orangina||5,0.1,0.7,0.5,0,0.1,0,0.02
8715600249002|c18060|m|glass:250,bottle:500|Pepsi Zero sugar|Pepsi||0.4,0.1,0,0,,0,0,0.01
8594404023298|c5030|m|bottle:330|Peroni 0.0%|Peroni||23,0.2,5.6,0.8,,0,0,0
5000112668353|c18348|m|glass:250,bottle:500|Powerade Sportdrank|Powerade||18,0,4,4,,0,,0.13
87331004|=drink|m|glass:200,bottle:750|Raak siroop multivruchten zero|Raak||1,0,0.2,0,0,0,0,0
90453618|c18353|m|can:250|Red Bull Sugarfree|Red Bull||3,0.1,0,,,0,,0.1
8715600246490|=drink|m|glass:250,pack:1500|Rivella framboos|Rivella||5,0,1,1,0,0,0,0.03
8715600227604,8715600243444,8715600243390,8715600243413|=drink|m|glass:250,bottle:500,pack:1500,big bottle:1000|Rivella original|Rivella||5,0,1,1,0,0,0,0.01
8710395946549|=drink|m|portion:30,bottle:500|Roosvicee siroop vruchtenmix|Roosvicee||230,0.4,57,56,,0.1,0,0.04
8715600244762|c18344|m|glass:250,big bottle:1000|Royal Club Bitter lemon|Royal Club||2,0,0,0,,0,0,0.01
8002270556944|c18010|m|can:330|San Pellegrino Aranciata rossa light|San Pellegrino||6,0,1,1,0.1,0,0,0.02
8002270966767|c18010|m|can:330|San Pellegrino Clementina|San Pellegrino||38,0.1,8.8,8.8,0.1,0,0,0
3124480183217|c18010|m|glass:200,big bottle:1000|Schweppes Agrum|Schweppes||19,0,5.8,5.7,,0,0,0.01
5410221305108|c18010|m|glass:250,can:330|Schweppes Agrum zero|Schweppes||2.3,0,0,0.3,0,0,0,0
5410221309786|c18010|m|can:330|Schweppes Pink grapefruit|Schweppes||20,0,4.5,4.5,0,0,0,0
8719214811198|=drink|m|portion:30,bottle:650|Slimpie siroop citroen|Slimpie||8,0,0,0,,0,0,0.22
8719214811143|=drink|m|portion:30,bottle:650|Slimpie siroop framboos|Slimpie||10,0,0.6,0.5,,0,0,0.22
8719214811181|=drink|m|portion:30,bottle:650|Slimpie siroop ice tea perzik|Slimpie||6,0,0.1,0,,0,0,0.21
5711953023972|c18151|m|cup:220|Starbucks Cappuccino ijskoffie|Starbucks||70,2.8,8.9,8.5,,2.4,1.5,0.23
5760466920490|c18151|m|cup:220|Starbucks Caramel macchiato ijskoffie|Starbucks||60,2.9,9,8.7,,1.3,0.8,0.09
8713300042855|=drink|m|glass:250,pack:1500|Taksi tropisch fruit|Taksi||11,0.1,2.4,2.4,,0,0,0.04
8720157466932|=drink|m|glass:250|Taksi tropisch fruit (1 kcal)|Taksi||1,0,0.2,0.2,0,0,0,0
3092718638658|=drink|m|portion:30,bottle:600|Teisseire siroop aardbei-framboos zero|Teisseire||13,0,3.2,1,,0,,0.03
3092718638085|=drink|m|portion:30,bottle:600|Teisseire siroop cassis zonder suikers|Teisseire||16,0,3.2,1,0,0,0,0.03
7350042718955|=drink|m|bottle:500|Vitamin Well Hydrate|Vitamin Well||17,0,4.2,4.2,0,0,,0.03
8711900016948|=drink|m|glass:250,pack:1500|Wicky aardbei|Wicky||24,0.1,5.8,5.7,,0.1,0,0.02
8711900016887|=drink|m|pack:200|Wicky fruit|Wicky||24,0.1,5.8,5.7,,0.1,,
8711812419370|lalm|m|glass:250,splash:30,pack:1000|Amandeldrink ongezoet|Zonnatura||27,0.8,0,0,0.6,2.5,0.2,0.1
5711953115875|c12060||slice:30,pack:150|Apetina witte kaas|Arla||260,18,0.6,0.6,,20,13,2.5
8719200276253|c16591||tsp:5,thin spread:7,pack:1000|Bakboter (margarine)|Planta||675,0.5,0.5,0.5,,75,28,0.3
87187755|c12303||tbsp:15,pack:100|Balans smeerkaas naturel 15+|ERU||125,17,3,2.9,,5,3.6,1.9
8712800037095|c18899|m|glass:250,splash:30,pack:1000|Barista haver|Friesche Vlag||53,1.1,5.9,2.8,,2.8,0.3,0.09
8712800000990|c18899|m|splash:120,pack:1000|Barista haver|Campina||53,1.1,5.9,2.8,0,2.8,0.3,0.09
8719587217481|c12736||slice:25|Belegen kaas|Zaanlander||397,25,0,0,0,33,23,1.97
8718166011014,8718166011243|c19023|m|glass:250,splash:30,pack:1000,big pack:1500|Biologische volle melk|Arla||64,3.3,4.6,4.6,0,3.6,2.5,0.11
8715300257253|c16591||tbsp:10,pack:225|Botergoud halfvolle boter|Campina||370,0.5,2.4,1,0,40,27,0.31
8712800005612|c16400||tbsp:10,pack:250|Botergoud ongezouten roomboter|Campina||744,0.5,1,1,0,82,58,0.02
3153126826003|c12001||portion:30,pack:250|Camembert|Le Rustique||268,21,1,0.5,0,20,14,1.5
8719200263116|c16591||tbsp:10,pack:500|Croma Bakken & braden|Croma||870,0.5,0.5,0.5,,97,43,1.2
8719200017597|c16591|m|tbsp:10,pack:750|Croma vloeibaar|Croma||765,0.5,0.5,0.5,,86,85,1.08
5411188121329|=dairy|m|tbsp:15,pack:250|Cuisine plantaardige room 5%|Alpro||61,2,2.3,0.7,0.6,4.7,0.6,0.15
8002710412007,8002710411147|c12120||tbsp:10,pack:100,big pack:200|Grana Padano|Zanetti||398,33,0,0,0,29,18,1.48
8718166007321|=dairy|m|splash:10,pack:465|Halfvolle koffiemelk|Melkunie||118,7.5,13,13,,4.5,3,0.3
8712800006961,8712800006398,8713300002903|c19041|m|glass:250,splash:30|Halfvolle melk|Campina||48,3.6,4.8,4.8,0,1.5,1.1,0.13
8718166030381|c19041|m|glass:250,splash:30|Halfvolle melk|Melkunie||47,3.6,4.7,4.7,0,1.5,1.1,0.12
8712800102403|=dairy|m|splash:8|Halvamel|Friesche Vlag||117,7.4,11.9,11.9,,4.3,3,0.39
8719200250413|c16591||tsp:5,pack:500|Halvarine|Blue Band||366,0.5,1.1,0.5,0.1,39,12,0.31
8719200250444|c16591||tsp:5,pack:500|Halvarine goede start|Blue Band||356,0.5,1.1,0.5,0,39,11,0.31
7394376615931|=dairy|m|pack:250|Haver kookroom|Oatly||148,1,7.1,3,0.9,13,1.1,0.28
7394376616501|c18899|m|splash:50,pack:1000|Haverdrank barista|Oatly||61,1.1,7.1,3.4,0.8,3,0.3,0.1
7394376623714|c18899|m|glass:250,splash:30,pack:1000|Haverdrank barista karamel|Oatly||70,1.1,8.8,5.1,0.8,3.2,0.3,0.1
7394376623813|c18899|m|pack:250|Haverdrank matcha latte|Oatly||63,1.1,7.8,4.5,1,2.8,0.3,0.15
7394376620768|c18899|m|portion:200,pack:1000|Haverdrank vol|Oatly||59,1.1,7,3.4,0.8,2.8,0.3,0.1
7394376620904|c18899|m|portion:200,pack:1000|Haverdrank zonder suiker|Oatly||44,1,6.3,0,0.7,1.5,0.2,0.12
8712800000976|c18899|m|glass:250,splash:30,pack:1000|Haverdrink|Campina||46,1.7,6.2,3.5,1.1,1.5,0.2,0.18
5060120285867|c18899|m|glass:250,splash:30,pack:1000|Haverdrink barista|Rude Health||58,0.9,6.9,4.5,0.6,2.8,0.5,0.1
5411188124689|c18899|m|glass:250,splash:30,pack:1000|Haverdrink zonder suikers|Alpro||44,0.8,6.4,0,0.7,1.5,0.2,0.1
8710912013280|c12736||slice:25,pack:150|Kaas 30+ jong|Milner||283,29,0,0,0,18,13,1.57
8712243044452|c12736||slice:25,pack:150|Kaas 48+ jong belegen|Beemster||381,24.8,0,0,,31.3,22.5,1.77
8710243909160|c12736||slice:25,pack:150|Kaas 50+ jong, plakken|Maaslander||383,22.6,0,0,0,32.5,22.5,1.48
5060120285904|c18907|m|glass:250,splash:30,pack:1000|Kokosdrink|Rude Health||54,0.8,7,4.5,0.9,2.3,1.2,0.1
5411188116592|c18907|m|glass:250,splash:30,pack:1000|Kokosdrink|Alpro||20,0.1,2.7,1.9,0.1,1,0.9,0.12
8718166012158|c19060|m|glass:250,splash:30,pack:1000|Lactosevrije halfvolle melk|Arla||39,3.5,2.7,2.7,,1.5,1,0.1
8721800408880|c12115||slice:17,pack:160|Leerdammer jong belegen, plakken|Leerdammer||280,28,0.1,0.1,0,18.5,14.7,1.97
8721800408866|c12115||slice:20,pack:160|Leerdammer jong, plakken|Leerdammer||352,26,0,0,0,27.5,18.5,1.5
3073781138634|c12115||slice:20,pack:160|Leerdammer Original, plakken|Leerdammer||352,26,0,0,0,27.5,18.5,1.5
8719200263574,8719200313736,8719200273719,8719200261402|c16591||tbsp:10,pack:250,big pack:550|Light halvarine|Becel||269,0.5,3.9,0.5,0,28,6.5,0.03
8719200053915|c16591||tbsp:15,pack:750|Margarine|Blue Band||621,0.5,0.5,0.5,,69,6.4,0.86
8719200254619|c16591||tsp:5,pack:500|Margarine (59% vet)|Planta||531,0.5,0.5,0.5,,59,22,0.3
8719200258617|c16591||tsp:5,thin spread:7,pack:225|Margarine (75% vet)|Becel||677,0.5,0.5,0.5,,75,20,0.3
8710472000102|c16591||tsp:5,pack:375|Margarine Eat Plants, palmolievrij|Flower Farm||540,1,4,0,,60,30,1
8710472001178|c16591||tbsp:10,pack:375|Margarine light palmolievrij|Flower Farm||320,0.1,0.5,0.5,1,35,8,0.22
8710472000119,8710472003097|c16591||tbsp:10,pack:225,big pack:375|Margarine palmolievrij|Flower Farm||540,0.1,0.4,0.4,0,60,15,0.49
8719200296831|c16591||tsp:5,thin spread:7,pack:225|Met boter|Becel||633,0.5,0.5,0.5,,70,24,0.29
8000430133035|c19590||pack:125|Mozzarella|Galbani||220,17,2,1,0,16,11,0.7
8000430139273|c19590||portion:75,pack:150|Mozzarella mini bufala|Galbani||285,14,1,1,0,25,16,0.6
8710243910777|c12736||slice:25,pack:140|Old Amsterdam kaas 35+|Old Amsterdam||325,29.4,0,0,,23,16,2
8710243909757|c12736||pack:80|Old Amsterdam kaas met boerenworstjes|Old Amsterdam||434,26.1,1.1,0.2,,36,18.9,2.6
8710243910753,8710243910050|c12736||slice:25,pack:200|Old Amsterdam kaas, plakken|Old Amsterdam||401,26,0,,,33,22.9,2.16
8719200314641,8719200314672|c16591||tsp:5,pack:225,big pack:550|Original halvarine|Becel||378,0.5,0.5,0.5,,42,10,0.2
8000430392661|c12120||tbsp:8,portion:20,pack:60|Parmezaan|Galbani||402,32,0,0,0,30,20,1.6
8002710430018|c12120||portion:30,pack:40|Parmigiano Reggiano geraspt|Zanetti||402,32,0,0,0,30,20,1.6
8719200265608|c16591||tsp:5,thin spread:7,pack:250|ProActiv original|Becel||309.3,0,0,,,35,17,
5413209993489|s01016||portion:175|Protein cottage cheese|Lindahls||67,13,2.5,2.5,,0.5,0.3,0.76
5413209993397|c12736||slice:25,pack:125|Protein kaas, plakken|Lindahls||269,30,1,1,0,16.5,11,1.6
8000430194012|c19585||pack:250|Ricotta|Galbani||164,8,6,4.5,,12,8.3,0.4
87153569,8712800037484|lcr18|m|tbsp:15,pack:200|Room culinair|Campina||212,2.4,4.8,3.2,1.2,20.2,14.3,0.32
5740900401372|c16400||tsp:5,pack:250|Roomboter met koolzaadolie, ongezouten|Lurpak||679,0.5,0.6,0.6,,75,35,0
7622201803469|c12068||portion:30,pack:175|Roomkaas extra protein|Philadelphia||87,11,4.9,4.9,0.4,2.5,1.7,0.85
7622202285363|c12068||tbsp:15,pack:175|Roomkaas feta & komkommer|Philadelphia||136.7,7,4.9,4.7,0.4,9.8,6.6,1.08
3272770094702,3272770014212|c12068||tbsp:25,pack:90,big pack:250|Roomkaas knoflook & fijne kruiden|Paturain||333,6.8,2.3,2.3,1.6,33,23,1.1
3175460000024|c12068||tbsp:15,pack:80|Roomkaas knoflook & fijne kruiden|Boursin||396,8.5,3,2.5,0,39,26,1.2
3272770017114|c12068||tbsp:20,pack:150|Roomkaas naturel|Paturain||205,8.3,3,3,,17.8,13.2,1.2
3175460030083|c12068||tbsp:20,pack:150|Roomkaas sjalot & bieslook|Boursin||401,8,2.5,2.5,,40,27,1.2
8712800145257|c19420||portion:10,pack:250|Slagroom (spuitbus)|Campina||304,2.3,11,11,,28,20,0.08
8719200261792|c16591||tsp:5,pack:250|Smeerbare olijfolie (vlootje)|Bertolli||531,0.5,0.5,0,0,59,15,0.2
8710912042228|c12303||triangle:20|Smeerkaas sambal 20+|Slankie||135,17,1,1,,7,4.5,2
8712800000983|c18901|m|glass:200,pack:1000|Sojadrink|Campina||41,3.1,3.1,2.5,,1.8,0.2,0.1
5411188122029|c18901|m|glass:250,pack:750|Sojadrink banaan|Alpro||58,3,7.3,5.9,0.6,1.7,0.3,0.14
5411188127307|c18901|m|glass:250,splash:30,pack:1000|Sojadrink barista|Alpro||42,3.3,2.6,2.5,,1.9,0.3,0.09
5411188117742,5411188111252|c18901|m|glass:250,splash:30,pack:1000|Sojadrink original|Alpro||39,3,2.5,2.5,0.5,1.7,0.3,0.09
5411188135142|c18901|m|glass:250,splash:30,pack:1000|Sojadrink plant protein|Alpro||57,5,2.5,2.5,0.9,2.9,0.5,0.1
5411188140368|c18901|m|glass:250,splash:30,pack:1000|Sojadrink protein vanille|Alpro||67,5,4.8,4.8,0.9,2.9,0.5,0.12
8719200211605|c16591||tsp:5,thin spread:7,pack:250|Vioblock plantaardige boter|Violife||711,0.5,0.5,0.5,,79,48,0
8712800001157,8713300002712|c19023|m|glass:250,splash:30,pack:1000|Volle melk|Campina||66,3.5,4.7,4.7,0,3.6,2.5,0.13
8711271110887|c11004||piece:30,pack:300|Amsterdamse augurkjes|Kesbeke||17,1.5,1.1,0.9,1.5,0.4,0,0.25
4012200046654|c11004||piece:30,pack:300|Augurkenmix Schlemmertöpfchen|Kühne||61,1.4,12,11,1.3,0.2,0.1,2.3
8000850501919|c11091||tbsp:16,pack:260|Balsamicocrème|Bertolli||171,0.6,42,40,,0,0,0
8710522652121|c11054||tbsp:15,pack:430|Belgische mayonaise|Calvé||604,1,1.1,0.5,0,67,5.4,0.87
8711741355916|c18041|m|tbsp:15,pack:270|Biologische kokosmelk|Fairtrade Original||162,0.2,1.6,1,,17,16,0.05
8711200403271|=sauce||portion:25,pack:390|Boemboe sajoer boontjes|Conimex||409,3.6,47,30,2.4,22,5.1,3.93
5060262486931|c25947|m|portion:250,pack:500|Brilliant broth kip-ramen|Itsu||25,1.3,0.8,0.8,0.5,1.8,0.3,0.72
8720182255082|=sauce|m|tbsp:15,pack:250|Broodje Unox-saus|Calvé||259,1.2,13,9.3,0.2,22,1.8,1.87
8710605030273|lsweetchilli|m|tbsp:10,pack:270|Chilisaus original sweet|Go-Tan||176,0.1,44,41,,0,0,1.48
0078895141849|=sauce||tbsp:15,pack:170|Chiu chow chili-olie|Lee Kum Kee||649,3.9,6.5,3.4,,66,9.4,6.9
5414972116563|=sauce|m|tbsp:15,pack:300|Cocktailsaus|Devos Lemmens||595,1.5,8.2,6.9,0.6,62,5,1
8712566246496|c11004||portion:30,pack:220|Cornichons|Maille||22,1.2,0.5,0.5,2.7,0.5,0.1,2.4
8710605021660|=sauce||tbsp:15|Crispy chili-olie|Go-Tan||641,2.3,15,,,61,11,
6921804700269|=sauce||tsp:5,tbsp:15|Crispy chili-olie|Lee Kum Kee||717,5.9,9.6,3.8,7.3,71.1,11.7,2.9
8713277754898|=sauce|m|tbsp:15,pack:465|Currysaus zoet & pittig|Oliehoorn||153,0.3,37.7,32.7,0,0.1,0,1.4
8720182556738|c11013||tbsp:10,pack:360|Dijonmosterd|Maille||144,7.6,2.6,2,3.8,10,0.7,4.9
7311312002365|=sauce||tbsp:15,pack:250|Dipsalsa medium|Santa Maria||32,1.5,5.1,4.2,1.6,0,0,0.78
0078895147070|c11104||tbsp:16,tsp:5|Donkere sojasaus|Lee Kum Kee||148,6.1,31,17,,0.5,0.1,18.98
8719189240207|=sauce|m|tbsp:17,pack:236|Dressing geroosterde sesam|Kewpie||433,2.6,16,16,,40,3.1,2.75
8720182798053|=sauce|m|tbsp:15,pack:250|Fiesta Picante-saus|Calvé||67,1,14,11.2,1.1,0.5,0,1.92
40198293|c11013||tsp:6,pack:265|Franse mosterd|Kühne||101.8,5.3,4.2,3.1,3.8,5.9,0.3,3.8
8710448636922|=sauce|m|tbsp:20,pack:500|Frites saus American|Remia||211,0.6,8.5,3.6,0.4,19,1.5,1.7
8710448636908,8710448691587|c11054||tbsp:15,pack:500|Frites saus classic|Remia||293.3,0.7,13.3,9.3,0.1,26,2,1.7
8710448694632|c11079|m|tbsp:15,pack:350|Friteslijn|Remia||99,0.6,10,3.3,0.1,5.3,0.6,0
8713277075047|c11054||tbsp:20,tsp:8,pack:750|Fritessaus|Oliehoorn||291,0.5,14.1,8.3,0,25.7,2.1,1.77
8710605030938|=veg||tbsp:5,pack:100|Gebakken uitjes|Go-Tan||590,6,40,9,4.1,44,21,1.2
8714100360019|=veg||tbsp:5,pack:100|Gebakken uitjes|Conimex||590,6,40,9,5,44,21,1
8720182601926|lredcurry||portion:30,pack:90|Gele currypasta|Conimex||149,2.5,14,8.5,0,8.4,0.7,5.01
8714700994904|=sauce||portion:75|Groentesaus fijne tuinkruiden (bereid)|Honig||52,0.4,8.9,0.9,0.1,1.6,0.9,0.84
8720182255556|=sauce|m|tbsp:15,pack:430|Hamburgersaus|Calvé||250,1.1,12,7.2,0,22,1.7,1.4
8853662056272|s06175|m|tbsp:15,pack:200|Hoisinsaus|Flying Goose||238,2.3,53,49,0,1.9,0.3,7.67
0078895141924|s06175||tbsp:10,pack:210|Hoisinsaus|Lee Kum Kee||228,1.8,53,47,6,0.7,0.1,6.3
8714700170308|=sauce||pack:68|Italiaanse kruidensaus (poeder)|Honig||314,6.2,63,,,2.2,,
8712100725692|=sauce||tbsp:15,pack:300|Kerriesaus|Knorr||241,1.1,6,2.9,1.1,24,8,1.3
8711200382309,8710604790147|c11104|m|tbsp:16,tsp:5,pack:500|Ketjap manis|Conimex||245,3.4,57,49,0.5,0.5,0.1,7.18
8711200382347|c11104|m|portion:25,pack:250|Ketjap manis (250 ml)|Conimex||227,3.5,53,48,0.1,0.1,0.1,8.2
8712566383955|c11168|m|tbsp:18,pack:320|Knoflooksaus|Calvé||252.6,1.1,13,9.4,,22,1.9,1.7
8720182255563,8720181202650,8711200558568|c11168|m|tbsp:15,pack:250,big pack:430|Knoflooksaus (250 ml)|Calvé||290,1.1,13,9,0.6,26,2.2,1.79
8710605096170,8710605092288|c18041|m|tbsp:15,pack:250|Kokosmelk|Go-Tan||186,1.8,3.4,1.9,0,18,16,0.06
8711741305355|c18041|m|tbsp:15,pack:400|Kokosmelk|Fairtrade Original||164,1.2,1.6,1.1,0.5,17,16,0.04
8714700170322,8714700170339|=sauce||pack:125|Lasagnesaus (poeder)|Honig||332,8.9,66,13,4.2,2.4,0.3,5.8
8714100905951|c11079|m|tbsp:15,pack:450|Licht & Romig (mayonaise)|Calvé||286,0.5,9.1,5.5,0.5,27,2.2,1.4
8722700498339|c11079||tbsp:10|Light mayonaise|Hellmann's||266,0.5,6.1,2.3,,26,2.6,1.7
8719189240177|c11054|m|tbsp:20,tsp:8,pack:355|Mayonaise|Kewpie||694,1.9,4.1,1.8,0,74,6.6,2.5
8710448636939|c11054|m|tbsp:15|Mayonaise|Remia||625,0.9,3.3,3.3,0,67,5.1,0.79
5410056195349|c11054|m|tbsp:15,pack:450|Mayonaise|Devos Lemmens||739,1.2,1.9,1.5,,81,6.5,1.2
8718403012415|c11054|m|tbsp:20,tsp:8,pack:245|Mayonaise|Jean Bâton||743,0.9,0.3,0.1,0,82,8.2,1.3
8710522615003,8720182765789,8720182764690,8720182765796,8712423000643|c11054|m|tbsp:15,pack:450,big pack:650|Mayonaise|Calvé||640,0.9,3.5,3.4,0,69,5.5,0.88
8710604778732|c11054|m|tbsp:15,pack:250|Mayonaise (682 kcal)|Hellmann's||682,1,1.3,1.3,0,75,5.8,1.18
8719189240184|c11054||tbsp:15,pack:470|Mayonaise (725 kcal)|Kewpie||725,2.2,1.5,1.5,,79,6.8,1.9
5410056197749|c11054|m|tbsp:15,pack:450|Mayonaise citroen|Devos Lemmens||739,1.2,1.8,1.5,0,81,6.5,1.2
8720182828637|c11054|m|tbsp:15,pack:825|Mayonaise classica (825 ml)|Calvé||614,0.8,0.5,0.1,0,67,8.1,2.75
8718403010534|c11054||tbsp:20,tsp:8,pack:135|Mayonaise truffel|Jean Bâton||724,1.3,3.8,3.5,0.1,78,6.4,1.77
8718403012446|c11054||tbsp:20,tsp:8|Mayonaise vegan|Jean Bâton||653,0.1,5.5,4,0,70,4.9,1.2
5060262487518|c20916||portion:21,pack:105|Misosoep traditional (pasta)|Itsu||102,8.2,8,5.3,3,3.5,0.9,8
5060194791530|=veg||pack:10|Norisnack|Saitaku||637,21,19,0,0,53,7,1.77
8710605018714|c11223|m|tbsp:18,pack:140|Oestersaus|Go-Tan||108,0.4,26,23,,0,,11
8002470017689|c17270||tbsp:10,tsp:5,pack:200|Olijfolie classico spray|Bertolli||821,0,0,0,0,91,15,0.01
8002470016804,8002470014848,8000606000130,8002470032378|c17270|m|tbsp:10,tsp:5,pack:250,big pack:500,biggest pack:750|Olijfolie extra vierge|Bertolli||823,0,0,0,0,91,14,0
80053828,80508847,8005510001501|c17270|m|tbsp:10,tsp:5,pack:500|Olijfolie extra vierge|Monini||828,0,0,0,0,92,14,0
8002210133594|c17270|m|tbsp:15,pack:750|Olijfolie extra vierge|Filippo Berio||822,0,0,0,0,91,14,0
5060194790939|c7500||tbsp:10,pack:150|Panko|Saitaku||375,11,77,4.6,7.4,1.6,0.5,0.8
80024101|c11179||tbsp:18,pack:185|Pesto alla Genovese|Grand'Italia||470,7.1,8.5,7.6,1.4,45,5.8,2.5
8712247232077|c11179||tbsp:18,pack:185|Pesto rosso|Bertolli||374,5.3,9,5.6,1.5,34.9,5.3,2.65
8715700128665|c11008|m|tbsp:18,tsp:6,pack:400|Pickle ketchup|Heinz||102,1.2,23.2,22.8,,0.1,0.1,1.8
8721201922404|c11054|m|tbsp:20,tsp:8,pack:340|Plant-based mayonaise (473 kcal)|Hellmann's||473,0.5,4.5,1.7,,50,3.7,1.38
8710437004626|c31016||tsp:5,tbsp:14,pack:250|Poedersuiker|Van Gilse||396,0,99,99,0,0,0,0
8715035590304|c25947|m|cup:250|Ramenbouillon|Kikkoman||14,0.7,0.8,0.6,0.3,0.6,0,2.16
8720182269966|=sauce|m|tbsp:15,pack:250|Ravigottesaus|Calvé||405,0.8,7.8,3.3,0.1,41,3.2,1.67
8722700102632,8710604778725,8712100592744|c11054|m|tbsp:15,pack:210,big pack:430|Real mayonaise|Hellmann's||667,1,1.2,1.2,0,73,5.7,1.4
8710448634805|=sauce|m|tbsp:15,pack:250|Salata dressing naturel zero|Remia||6,0.1,0.5,0.2,0,0.1,0,1.5
8714100748268|lsambal||tsp:5,pack:200|Sambal badjak|Conimex||195,1.9,28,,,8,,
8714100736005|lsambal||tsp:5,pack:200|Sambal brandal|Conimex||177,1.8,29,18,2.4,5.6,2.1,8.7
8714100748282|lsambal||tsp:5,pack:200|Sambal manis|Conimex||215,1.8,39,29,2.2,5.3,0.4,8.3
8714100736166,8714100734599|lsambal||tsp:5,pack:200,big pack:375|Sambal oelek|Conimex||50,1.7,8.4,2.9,2.8,0.5,0.5,10.82
8720182755698|=sauce|m|tbsp:15,pack:320|Sambasaus|Calvé||187,0.1,15,11,0.2,14,1.1,1.77
8714100860571|=sauce|m|tbsp:15,pack:250|Schaschliksaus|Calvé||102,1.3,19,16,1.3,1.5,0.1,2.1
8715700115351,8715700209128,8715700111148|c11054||tbsp:20,tsp:8,pack:395|Seriously Good mayonaise|Heinz||644,0.8,3,1.5,0.1,70,5.3,1
8710605030235|lsriracha|m|tsp:5,tbsp:16,pack:215|Smokey sriracha|Go-Tan||134,2.1,29,23,,0.3,0.1,7.3
8711200208401|c11104|m|tbsp:15,pack:175|Sojasaus|Conimex||78,9.4,10,1.5,3.1,0,0,9.49
8710605030150|c11008|m|tbsp:20,pack:215|Sriracha ketchup|Go-Tan||110.4,0.8,25.8,23.9,1,0.2,0,0.87
8710605030396|lsriracha|m|tbsp:15,pack:290|Srirachasaus|Go-Tan||132,2.1,29,24,0,0.3,0,9.7
8000050016244|c11107||portion:120,pack:690|Sugocasa tradizionale|Grand'Italia||36.1,1.5,6.5,2.3,0.9,0.2,0,0.62
7311312002082|=sauce|m|tbsp:15,pack:230|Tacosaus|Santa Maria||34,1.4,5.2,3.8,1.4,0,0,0.73
8714700170360|=sauce||pack:62|Tagliatelle roomsaus (poeder)|Honig||435,11,49,4.9,2,21,6.7,7.7
8715035150300|c11104|m|tbsp:16,tsp:5,pack:250|Tamari sojasaus|Kikkoman||57,10,2,0,2.5,0,0,16.4
8720182860736|=sauce||tbsp:15|Tartaarsaus|Calvé||273.3,0.7,8.7,6.7,,26,2,4.33
8710448636977|c11008|m|tbsp:15,pack:500|Tomatenketchup|Remia||84,1,18.5,13.9,1.5,0,0,1
8715700016504,87157246,8715700124834,8715700124780|c11008||tbsp:10,pack:250,big pack:650,biggest pack:875|Tomatenketchup|Heinz||102,1.2,23.2,22.8,0,0.1,0,0
8715700122021,8715700124797|c11008||tbsp:20,pack:235,big pack:625|Tomatenketchup minder suiker & zout|Heinz||64,1.4,12,11,1.3,0.1,0,0.9
8715700126234|c11008||tbsp:15,pack:425|Tomatenketchup zero (44 kcal)|Heinz||44,1.6,5.4,4.4,1.6,0.1,0,0.05
8410066139231|c11107||tbsp:10,pack:350|Tomato frito|Heinz||73,1.1,9.3,6,1.2,3.5,0.4,0.91
8005110003158|c11107||portion:120,pack:300|Tomato frito|Mutti||60,1.4,5.8,5.7,,3,0.4,0.44
8410066139477|c11107|m|portion:120,pack:330|Tomato frito bio|Heinz||71,1.1,10,6.4,0.8,3.2,0.4,0.89
8711200428779|c11054|m|tbsp:15,pack:710|Vegan mayonaise|Hellmann's||619,0.5,3.7,2.6,0,68,4.7,1.38
8711200558438|c11110||tbsp:12|Vinaigrette sesam-soja|Maille||431,2.2,6.5,5.7,2.6,43,5.2,3.11
8720182251497|=sauce|m|tbsp:15,pack:250|Whiskycocktailsaus (250 ml)|Calvé||249,0.7,13,6.8,0.7,21,1.7,1.2
8720182743824|=sauce|m|tbsp:15,pack:320|Whiskycocktailsaus (320 ml)|Calvé||183,0.7,13,7,0.4,14,1.2,1.28
8710605027051|=sauce|m|tbsp:15,pack:240|Woksaus black bean|Go-Tan||123,2.4,26,23,,0.5,0.1,4.5
8711200431670|=sauce|m|portion:88,pack:175|Woksaus teriyaki zoet|Conimex||220,3.1,50,,,0.5,,
8710605027006|c11163|m|portion:45,pack:240|Woksaus zoetzuur|Go-Tan||96,1.7,21,17,0,0.5,0.1,4
7311312001481|=sauce|m|tbsp:15,pack:220|Wrapsalsa medium|Santa Maria||32,1.6,5.7,4.8,1,0,0,0.95
8714100906002|c11079|m|tbsp:15,pack:650|Yofresh|Calvé||288,1,12,9.2,,26,2.3,1.8
8710716030254,8710716030100|c11054|m|tbsp:10,pack:325,big pack:750|Zaanse mayonaise|Van Wijngaarden||735,1.2,1.4,1.2,0,80.4,6.4,0.06
5060194790465|c15010||tbsp:9,pack:95|Zwart sesamzaad|Saitaku||581,21,6,0,0,54,8,0
8720600613944|c13187||portion:100,pack:350|Appelcompote zonder toegevoegde suiker|HAK||47,0.3,10,9.5,2,0.2,0,0.01
8720600620850,8720600606779|c13187||portion:100,pack:355,big pack:700|Appelmoes extra kwaliteit|HAK||61,0.3,13.5,13,1.9,0.2,0,0.01
8720600621758|c13187||portion:100,pack:345|Appelmoes met stukjes, zonder toegevoegde suiker|HAK||49,0.3,10.5,9.8,1.9,0.2,0,0
8720600666087|c13187||portion:100,pack:700|Appelmoes Pink Lady|HAK||47,0.3,10,9.5,2,0.2,0,0.01
8720182848734|c25243||portion:300|Asia noodles groente (bereid)|Knorr||85,1.8,10,1.2,0.6,3.8,0.5,1.65
8714700170513|=dish||pack:107|Basis voor Franse champignonsoep (poeder)|Honig||417,9,55,0.7,1.6,17,8.6,9.1
8712423010345|c25903|m|bowl:300|Biologische broccolisoep|Unox||51,1.2,4.6,1.3,,3.1,1.3,0.63
8720182123213|c25945|m|portion:285,pack:570|Biologische pompoensoep|Unox||30,0.8,6.1,2.3,0.8,0.5,0.1,0.65
8715700119939|c20137||pack:390|Biologische tomatenblokjes|Heinz||23,1.5,3.7,3.5,,0.2,0,0.1
8720182100696|c25914|m|portion:250|Biologische tomatensoep|Unox||42,1,5.7,3.7,0.8,1.5,0.1,0.66
8720600610813,8720600610783|=legume||portion:200,pack:360,big pack:700|Bonenschotel voor chili con carne|HAK||63,3.1,9.7,2.7,4,0.4,0.1,0.75
8720600612824|c20524||portion:100,pack:240|Bruine bonen|HAK||109,6,15.6,1.1,8,0.7,0.1,0.4
8720600612848|c20524||portion:100,pack:465|Bruine bonen (465 g)|HAK||119,7.9,16.3,1.1,7.1,0.9,0.2,0.39
8801073110502,8801073116474|s06583||pack:140|Buldak hot chicken ramen|Samyang||400,10,61.4,5,1.4,12.9,5,3
8801073141896|s06583||portion:140,pack:700|Buldak hot chicken ramen (5-pack)|Samyang||384,7.8,60,4.1,2.2,12,5,3.1
8720600616426|=dish||portion:275,pack:550|Burritoschotel|HAK||76,4.4,11.9,3.9,5.1,0.5,0.1,0.39
4001724015635|c25404||pack:410|Casa di Mama 4 formaggi|Dr. Oetker||217,9.4,27,3.3,1.8,7.6,4.9,1.2
8710522778722|c25912||pack:175|Champignoncrèmesoep (cup)|Unox||42.9,0.9,5.1,0.3,0.3,2.1,0.6,0.37
5060960663474|=dish||pack:168|Chicken soup dumplings|Itsu||142.9,7.7,15.5,0.8,3.3,5.1,1,1.05
8721082520423|=dish||pack:425|Chicken teriyaki (maaltijd)|XXL Nutrition||131,8.3,18,1.9,1,2.6,0.4,0.5
7311310396374|=legume||portion:125,pack:410|Chili beans|Santa Maria||111,7,16,2,5.3,0.6,0.1,1.1
8720600618161|=dish||portion:275,pack:550|Chili sin carne-schotel|HAK||84,4.1,10.6,3.5,4.5,1.7,0.2,0.49
8710604785990|c25914|m|portion:285,pack:570|Chinese tomatensoep|Unox||60,1.4,7.1,4.1,2,2.5,0.4,0.57
8710522674994|c25914||portion:250,pack:800|Chinese tomatensoep (blik 800 g)|Unox||60,1.3,8,4.2,0.6,2.4,0.4,0.67
8710438133998|c4030||portion:150|Classic fries|McCain||118,2,18,0.5,3,3.5,0.5,0.5
5997523313005|c25243||portion:350|Cup noodles kip (bereid)|Nissin||77,2.3,9.6,0.7,,3.1,1.6,1.18
8852018201045|c25243||portion:330|Cup soup garnaal (bereid)|Yum Yum||94,1.9,13,1.1,,3.6,1.5,1.18
8721317700293|c25914|m|cup:175|Cup-a-Soup Chinese tomaat (bereid)|Unox||32.6,0.9,6.9,3.8,0.6,0.3,0.1,0.69
8721317703072|c25965||cup:175|Cup-a-Soup erwt (bereid)|Unox||47,1.8,6.6,1.2,1.7,0.8,0.4,0.84
8711327460249|c25903||cup:175|Cup-a-Soup groente (bereid)|Unox||34.3,0.7,5.7,2.2,0.3,0.9,0.4,0.73
8721317701382|c25903|m|cup:175|Cup-a-Soup Hongaarse goulash (bereid)|Unox||25.8,1,4.7,0.7,0.5,0.5,0.1,0.81
8711327460454|c25903|m|cup:175|Cup-a-Soup kerrie (bereid)|Unox||41.1,0.7,5.2,,0.3,1.9,1,0.67
8721317700453|c25908||portion:175|Cup-a-Soup kip (bereid)|Unox||24,0.6,4.4,2.9,0.5,0.5,0.3,1.73
8720600609794,8720600609855|c20326||portion:150,pack:230,big pack:680|Doperwtjes|HAK||69,4,11,1,4.5,0,0,0.21
8720600608711,8720600610042|c20326||portion:150,pack:200,big pack:230|Doperwtjes met worteltjes|HAK||49,2.2,7.8,3.1,3.6,0.2,0.1,0.21
8005110005404|c20268||tbsp:20,tsp:7,pack:130|Dubbel geconcentreerde tomatenpuree|Mutti||96,4.2,17,14,4.6,0.2,0.1,0.5
8720600620331|s11212||portion:100,pack:150|Edamamebonen|HAK||126,12.2,2.5,0.3,6,6.2,0.9,0.29
8710506039023|=dish||tbsp:15|Eiersalade|Johma||303,7.8,3.2,2.4,0.2,28.6,3.7,1.4
8717163815052|c25903|m|portion:285,pack:570|Franse uiensoep|Unox||28,0.5,2.4,0.7,0.5,1.8,0.8,0.65
8001250120342|c9810||portion:100,pack:500|Fusilli|De Cecco||351,14,69,3.4,2.9,1.5,0.3,0
8005110413544|c20137||pack:400|Gepelde tomaten|Mutti||22,1.1,3.6,2.9,1.3,0,0,0.1
8410066139200|c20260||portion:130,pack:520|Gezeefde tomaten|Heinz||36,1.5,7.3,4.7,1.9,0.1,0,0.26
8001250009999|c26264||portion:200,pack:500|Gnocchi di patate|De Cecco||155,3.3,32,0,2.6,1,0,1.3
8710522627570|c25243||bowl:300|Good Noodles (bereid)|Unox||85,1.8,10,1.2,0.6,3.8,0.5,0.66
8720182874481|s06583||portion:70|Good Noodles (droog)|Unox||484.3,9.1,60,4.3,2.3,21.4,,
8710522949641|c25243||bowl:350|Good Noodles chili (bereid)|Unox||81.7,1.6,10.3,1.6,1,3.4,1.7,0.51
8712566365166|=dish||bowl:270|Good Pasta carbonara (bereid)|Unox||105,3.7,16,2.1,0.6,3,1,0.71
8714100829769|=dish||bowl:269|Good Pasta romige kaassaus (bereid)|Unox||102,3.5,16,1.9,,2.5,0.5,2.1
8710522674802|c25903|m|pack:300|Groentesoep|Unox||33,1.8,4,1,0.6,0.9,0.4,0.72
4016337911472|=dish||portion:150,pack:300|Gyoza beef bulgogi|Bibigo||178,8.4,24,4.5,2.6,5,1.9,1.18
4016337911212|=dish||portion:150,pack:300|Gyoza kimchi & kip|Bibigo||160,8.6,23,3,3.2,3.3,0.9,1.5
4016337960074|=dish||portion:150,pack:300|Gyoza kip & groente|Bibigo||157,7.6,20.4,2.8,2.4,4.4,1.4,1
4016337960098|=dish||portion:150,pack:300|Gyoza tofu & groente|Bibigo||152,5.2,26,2.9,1.7,2.6,0.3,1.4
4016337982502|=dish||portion:150,pack:300|Gyoza vegan Korean BBQ|Bibigo||202,10.6,28.9,6.4,2.8,4.2,0.4,1.4
8720600625305|=dish||portion:275,pack:550|HAK Shakshuka|HAK||64,2.8,8.1,3.3,3.3,1.5,0.2,0.48
8717163889381|c25903|m|portion:285|Heldere groentesoep|Unox||22,1.2,2.9,0.5,0.5,0.5,0.2,0.67
8720182643124|c25965|m|portion:285,pack:570|Hollandse erwtensoep|Unox||79,4.2,6.6,1.5,2.5,3.3,0.9,0.68
8720182656773|c25903|m|portion:285,pack:570|Hongaarse goulashsoep|Unox||57,2.4,4.9,1.1,1.8,2.6,0.4,0.59
8720182660442|c25903|m|portion:285,pack:570|Indiase currysoep|Unox||59,2.8,5.4,1.5,1,2.7,0.9,0.6
8720600616341|=dish||portion:250,pack:550|Indiase linzen-curryschotel|HAK||60,2.9,7.8,2.8,3.3,1.2,0.8,0.46
8852018201052|c25243||portion:330|Instantnoedels Aziatisch (bereid)|Yum Yum||100,1.9,13.3,1,0.8,4.1,2,0.46
8852018511045|c25243||bowl:300|Instantnoedels garnaal (bereid)|Yum Yum||75,1.3,9.2,0.7,,3.6,1.4,0.92
8852018511052|c25243||bowl:300|Instantnoedels kip (bereid)|Yum Yum||76,1.3,10,0.4,0,3.3,1.6,0.8
8005110550508|c20137||pack:400|Kerstomaatjes|Mutti||28,1.2,4.4,3.4,,0,0,0.01
8720600624445|c20524||portion:100,pack:190|Kidneybonen|HAK||105,9,12,0.5,6.6,0,0,0.2
8720600616303|c20524||portion:275,pack:550|Kidneybonen in chilisaus|HAK||74,4.5,10.5,3,5.1,0.4,0.1,0.44
8720600624421,8720600624407|c20532||portion:100,pack:190,big pack:230|Kikkererwten|HAK||135,6.4,17.9,0.4,2.9,2.8,0.4,12.39
8720600613258|c20532||portion:100,pack:200|Kikkererwten (200 g)|HAK||142,8.8,21.2,0,4.2,1.5,0,0.25
8720600615245|c20532||portion:100,pack:360|Kikkererwten (360 g)|HAK||138,7.6,15.9,0.3,8.8,3,0.4,0.3
8711271116124|fkimchi||tbsp:20,portion:80,pack:385|Kimchi|Kesbeke||19,0.5,3,2.9,,0.4,0,1.57
8801043157742|s06583||pack:120|Kimchi ramyun|Nongshim||427,9.6,68,4.9,,13,6.5,4.5
8717163850060|c25914|m|portion:285,pack:570|Klassieke tomatensoep|Unox||48,1.6,5.4,3.7,1.2,2,0.5,0.58
8710438121636|s11296||piece:15,pack:350|Krokante uienringen|McCain||244,3,30,5.5,2,12,1.5,0.9
8710604786003|c25914|m|portion:285,pack:570|Kruidige tomatensoep|Unox||51,1.1,5.9,3.6,1,2.6,0.2,0.49
8008698006757|c25081||pack:300|Lasagne glutenvrij|Schär||128,5.3,13.7,2.8,1.5,5.3,2.3,0.01
8714700999916|c9810||portion:100,pack:250|Lasagnebladen|Honig||342,12,69,3.5,3.4,1.5,0.1,0
8001250120076|c9810||portion:100,pack:500|Linguine|De Cecco||351,14,69,3.4,2.9,1.5,0.3,0.01
8720600624506,8720600624704|c20587||portion:50,pack:380|Linzen|HAK||88,6.8,12.6,0.2,5.2,0.9,0,0.2
8715700126418|c9810||portion:100,pack:700|Macaroni|Honig||346,11,70,3.3,3.5,1.5,0.1,0.03
8720600663789|c20066||portion:60,pack:120|Mais|HAK||66,2.1,12,4,1.3,0.9,0,0.2
8001250120021|c9810||portion:100,pack:500|Malfaldine|De Cecco||351,14,69,3.4,2.9,1.5,0.3,0
8720600610790,8720600610820|=legume||portion:200,pack:360|Mexicaanse bonenschotel|HAK||61,3.5,8.8,2.6,4,0.4,0.1,0.75
8720600621734|=dish||portion:275,pack:550|Mexicaanse taco's (schotel)|HAK||70,3.1,9.3,4.2,3.6,1.4,,0.47
8001250120267|c9810||portion:200,pack:500|Mezzi rigatoni|De Cecco||351,14,69,1.7,3.4,1.5,0.3,
0089686170733|s06583||portion:80,pack:400|Mi goreng|Indomie||458.8,9.6,59.8,6.3,2.3,24.3,10.9,2.21
8994963002817|s06583||pack:80|Mi goreng (80 g)|Indomie||475,9,62,8,4,21,9,2.5
8714700996984|c9810||portion:100,pack:500|Mie|Honig||353,11,72,3.5,2.5,1.5,0.1,0.02
4001724048831|c25404||portion:96,pack:288|Mini pizza|Dr. Oetker||236,12,26,3.5,2.5,9,4.8,0.95
8717163955055|c9870||portion:100,pack:250|Noedels|Conimex||349.2,14,64,2.1,6.7,1.4,0.3,0.58
8710438128840|=grain||portion:150,pack:550|Noisettes|McCain||194,3,27,0.5,3,7.5,0.8,0.55
8710522674697,8710522674765|c25908|m|portion:250,pack:300,big pack:800|Originele kippensoep|Unox||28,2.3,2.8,0.4,,0.8,0.3,0.82
8720182646309|c25914|m|portion:285,pack:570|Paprika-tomatensoep|Unox||55,2.2,6,1.7,2.2,1.7,0.4,0.67
8410066139507|c20260||glass:250,tbsp:15,pack:350|Passata|Heinz||38,1.6,7.8,5,2,0.1,0.1,0.25
8005110191015|c20260||glass:250,tbsp:15,pack:700|Passata basilicum|Mutti||36,1.6,5.1,4.5,1,0.1,0.1,0.5
8005110006951|c20260||glass:250,tbsp:15,pack:400|Passata La Vellutata|Mutti||36,1.6,5.1,4.5,,0.5,0.1,0.49
8712100807008|c25903|m|portion:250,pack:570|Pindasoep|Conimex||107,2.9,8,6,1,7.2,1.8,0.91
8008698026090|c25404||pack:300|Pizza margherita glutenvrij|Schär||230,7.5,27,1.4,3.8,9.2,5,1.1
8005110170300,8005110170461|c20137||portion:400,pack:1200|Polpa fijne tomatenpulp|Mutti||26,1.2,3.9,2.8,1.2,0.2,0.1,0.3
8720600304101|c20320||portion:150,pack:180|Prinsessenbonen|HAK||19,1.4,1.4,1.1,2.5,0.3,0.1,0.34
8720600666940|=dish||portion:277.5,pack:555|Protein bowl linzencurry met couscous|HAK||76,6.3,6.7,2.6,4.3,1.7,0.8,0.73
8720600666964|=dish||portion:277.5,pack:555|Protein bowl Mexicaanse chili|HAK||94,6.4,10.3,3.5,4,2.1,0.3,0.74
40804255|=veg||tbsp:20,pack:190|Pusztasalade|Kühne||39,0.7,8,6.4,0.6,0.1,0.1,1.2
8720600608858|=fruit||portion:100,pack:360|Rabarbercompote|HAK||80,0.9,18.3,17,1.5,0,0,0.01
8801043061674|s06583||pack:131|Ramyun gourmet spicy|Nongshim||407.4,8.1,64.4,5.9,7,13.3,6.3,2.5
8710605092011|c9900||portion:75,pack:250|Rijstnoedels|Go-Tan||365,7.7,80,0,,1,0.9,0.1
8712100837616|c9901||portion:200|Rijstnoedels (bereid)|Conimex||165,2.9,37,0.5,0.5,0.5,0.1,0.06
4001724039235|c25435||pack:375|Ristorante bolognese|Dr. Oetker||210,8.2,23,3,1.9,9,2.2,1
4001724039594|c25462||pack:350|Ristorante diavola|Dr. Oetker||241.1,8.9,24,3.1,1.9,12,3.9,1.3
4001724038931|c25404||pack:365|Ristorante funghi|Dr. Oetker||227.1,7.9,22.2,2.3,1.9,11.5,2.7,0.96
4001724039082|c25435||pack:355|Ristorante hawaii|Dr. Oetker||217,8.5,26,5.3,1.8,8.5,2.8,1
4001724039563|c25404||pack:295|Ristorante margherita|Dr. Oetker||260,10,27,3.1,1.8,12,4.5,1
4001724039174|c25435||pack:355|Ristorante pollo|Dr. Oetker||208,8.8,23.7,2.8,1.8,8.2,2.6,0.98
4001724038962|c25435||pack:340|Ristorante prosciutto|Dr. Oetker||230,10,24.1,2.7,1.7,9.4,2.8,1.24
4001724038870|c25404||pack:340|Ristorante quattro formaggi|Dr. Oetker||257,11,24,2.8,1.6,13,5.6,1
4001724039297|c25462||pack:360|Ristorante salame-mozzarella-pesto|Dr. Oetker||256,9,23,2.9,1.7,14,4.4,1.2
4001724039051|c25435||pack:345|Ristorante speciale|Dr. Oetker||241.7,10.4,23.5,2.6,1.8,11.3,3.8,1.25
4001724039020|c25404||pack:390|Ristorante spinaci|Dr. Oetker||221,7.1,21,2.4,1.9,11,2.9,0.98
8720600613661|c20524||portion:100,pack:225|Rode & bruine bonenmix|HAK||136,9.5,17.3,0.9,11.2,0.7,0.1,0.25
8720600609893,8720600608810|c20003||portion:150,pack:705|Rode bieten|HAK||38,0.9,7.2,5.8,2.1,0.1,0,0.3
8712100806964|c25903|m|portion:285,pack:570|Rode currysoep|Conimex||66,2.4,5.7,2.7,0.5,3.7,0.8,0.8
8720600619786|c20014||portion:100,pack:700|Rodekool|HAK||48,0.7,10.2,8.9,1.6,0,0,0.39
8720600096105,8720600619724|c20014||portion:150,pack:700|Rodekool met appel|HAK||47,0.7,10.2,8.9,1.6,0,0,0.4
8720600619762|c20014||portion:150,pack:350|Rodekool met appel, minder suiker|HAK||27,0.8,4.6,4.3,1.9,0.2,0,0.04
8717163896303|c25912|m|portion:200,pack:570|Romige champignonsoep|Unox||42,1.4,3.8,1,0.5,2.3,0.2,0.67
8717163889350|c25912|m|portion:285,pack:570|Romige kip-champignonsoep|Unox||36,1.8,3.8,0.7,0.5,1.4,0.4,0.68
8717163850053|c25945|m|portion:285,pack:570|Romige pompoensoep|Unox||32,0.6,4,2.1,0.7,1.3,0.3,0.63
7613037683417|s06583||pack:75|Saucy noodles sesam-kip|Maggi||463,9.1,62.3,7.6,2.4,19.1,1.5,0.01
8801043031011|s06583||pack:68|Shin Cup|Nongshim||436,7.6,70,4.8,,14,6.7,4.9
8801043150620|s06583||pack:120|Shin Ramyun|Nongshim||422,8.2,68,3,,13,6.1,3.8
5997523324377,5997523313234|=dish||portion:240|Soba yakitori chicken (bereid)|Nissin||211,4.3,25.3,2.9,0,9.7,4.3,1.3
4016337915043|=dish||portion:175,pack:350|Soy honey fried chicken|Bibigo||148,13,10,3.4,0,6.1,1.3,1.2
8001250004840|c9810||portion:100,pack:500|Spaghettoni quadrati|De Cecco||351,14,69,3.4,2.9,1.5,0.3,0
8720600114106,8720600608919,8720600609930|c20320||portion:150,pack:185,big pack:675|Sperziebonen|HAK||25,1.8,2.2,1.2,2.9,0.4,0.1,0.34
8801043069588|s06583||pack:120|Spicy chicken ramyun|Nongshim||408,8.3,62,3,0,13,6.4,3.5
4001724050650|c25462||pack:425|Suprema salame romano|Dr. Oetker||236.7,10.6,27.5,4,2,8.9,3.8,1.32
8720600668234|=dish||pack:400|Teriyaki noodles|HAK||76,3.7,10.1,2.6,2,1.8,0.2,1.55
8720182673152|=dish||portion:286|Teriyaki noodles (bereid)|Knorr||105,2.9,17,2.4,0.8,2.8,0.3,0.61
8720600668272|=dish||pack:400|Tex-Mex chili|HAK||70,2.7,10,2.9,3.1,1.4,0.2,0.52
8712100807046|c25903|m|portion:285,pack:570|Tom kha kai|Conimex||59,1.9,4.8,1.9,0.5,3.5,0.7,0.75
8710604786034|c25914|m|portion:285,pack:570|Tomaat-groentesoep|Unox||42,1.8,5.3,2.5,0.7,1.4,0.5,0.64
8720182660299|c25914|m|portion:285,pack:570|Tomaten-kidneybonensoep extra rijkgevuld|Unox||55,2.6,5.7,1.8,2.5,1.8,0.2,0.68
8710522675090,8710522684948|c25914|m|portion:250,pack:300,big pack:800|Tomatencrèmesoep|Unox||50,1.2,6.2,3.8,0.5,2.1,0.2,0.67
8710908976353|c25914||portion:285,pack:570|Tomatensoep|Unox||57,2.2,6.6,5.2,0.9,2.5,1,0
8004030352612|=dish||pack:160|Tonijnsalade Messicana|Rio Mare||197,10,8.5,1.8,,13,2,1.2
8004030022010|=dish||pack:160|Tonijnsalade met maïs en erwten|Rio Mare||192,8.8,6.4,2.4,4.8,14,1.7,1.1
8720600620638|=dish||portion:275,pack:550|Tortillaschotel|HAK||82,3.7,11.2,3.2,3.7,1.7,0.2,0.48
5060262489833|c9822||pack:150|Udonnoedels|Itsu||124,3.3,27,0.4,1.8,0.5,0.1,0.45
8720600621635|=dish||pack:300|Uit de oven: couscous met sperziebonen|HAK||78,2.3,10.4,4.8,2.7,2.4,1.1,0.5
8711200373185|c25903|m|portion:285,pack:570|Vegetarische groentesoep|Unox||30,1.6,3.4,0.7,1.6,1,0.1,0.66
8710604786010|c25914|m|portion:285,pack:570|Vegetarische tomatensoep met balletjes|Unox||58,2,6.1,3.7,1.5,2.8,0.3,0.68
5011157888132|s20037||portion:125,pack:250|Volkoren basmatirijst (voorgekookt)|Tilda||128,2.6,24,0.2,2.7,1.9,0.4,0.03
8000050137505|c9870||portion:100,pack:500|Volkoren fusilli|Grand'Italia||352,13,63,4.7,8.9,3.3,0.6,0.01
8715700116433|c9870||portion:100,pack:550|Volkoren macaroni|Honig||342,14,64,1.6,6.8,2,0.3,0.06
8718781602185|c9870||portion:100,pack:275|Volkoren orzo|Lassie||344,11.5,65.7,3.2,7.5,2.2,0.6,0.05
8711571093262|=grain||portion:150,pack:600|Waffle fries seasoned|LambWeston||176,2.7,22,,,7.5,,
8720600609992|c20511||portion:100,pack:720|Witte bonen|HAK||125,8,17.7,1.4,7.2,0.9,0.2,0.3
8720600609022|c20511||portion:100,pack:365|Witte bonen (365 g)|HAK||113,7.8,13.4,0.6,9.9,1,0.2,0.3
8715700131207|c20194||portion:200,pack:415|Witte bonen in tomatensaus|Heinz||81,4.8,15.5,4.3,3.9,0.4,0.1,0.6
8720600610004|c20194||portion:200,pack:720|Witte bonen in tomatensaus|HAK||85,4.9,11.9,4.8,6,0.6,0.1,0.78
8712566488407|=grain||portion:62,pack:248|Woknoedels|Conimex||163,4,26,0.5,0.6,4.8,2.4,0.34
8720600666841|s16015||portion:150,pack:380|Zwarte bonen|HAK||106,7.6,13.1,0.5,7.1,1,0.1,0.2
8713576282528|c9900||portion:75,pack:250|Zwarte-rijstnoedels|Terrasana||364,7.3,76.4,0,1.8,3.6,0.9,0
8718166011052|s01088|m|glass:200,pack:1000|Biologische karnemelk|Arla||31.7,3.2,3.6,3.6,1.5,0.5,0.4,0.11
8711399023137|c39200||portion:150,pack:450|Boer'n cup vanille-chocoladevla|Zuivelhoeve||104,3.2,15,11,,3.4,2.2,0.13
8711399026732|c39229||portion:150|Boer'n vla karamel|Zuivelhoeve||120,3,18,13,,4,,0.6
8711399022703|c19587||portion:150,pack:750|Boer'n yoghurt aardbei|Zuivelhoeve||87,4.3,9.5,9,0,3.5,2.2,0.15
8711399023038|c19587||pack:170|Boer'n yoghurt bosvruchten|Zuivelhoeve||129,4.7,16,11,0.9,4.9,2.4,0.22
8711399025254|c19587||pack:170|Boer'n yoghurt mango-passievrucht|Zuivelhoeve||135,4.9,17,12,0.9,5,2.5,0.22
8711399022994|c19587||pack:170|Boer'n yoghurt naturel & muesli|Zuivelhoeve||107,5.6,8.9,4.7,0.7,5.3,3.1,0.22
8711399023052|c19587||pack:170|Boer'n yoghurt vanille|Zuivelhoeve||133,4.9,17,12,0.7,4.9,2,0.22
8711723144309|c39229||portion:200,pack:1000|Boeren vanillevla|Den Eelder||96,3.1,13,10.6,,3.5,2.2,0.18
8711723141100|s01088|m|glass:180,pack:1000|Boerenkarnemelk|Den Eelder||33,3.6,3.6,2.3,,0.5,0.3,0.1
8711399023113,8711399026770|c39229||portion:150,pack:450|Boerenvla|Zuivelhoeve||102,3.1,15,12,,3.3,2.1,0.13
8718166031906|c39229|m|portion:200,pack:1000|Bolletjesvla vanille|Melkunie||100,1.9,18,13,,2.4,1.8,0.16
8718166008335|c19587||pack:200|Breaker appeltaart|Melkunie||90,3.2,12,11,,3.3,2,0.1
8718166030923|c19587||pack:200|Breaker banaan|Melkunie||88,3.1,11,9.5,1.8,3,2,0.09
8718166030862|c19587||pack:200|Breaker kers & zonnebloempitten|Melkunie||96,3.6,11,9.2,,4,2.1,0.11
8718166008373|c19587||pack:200|Breaker zero aardbei|Melkunie||64,3.2,6.7,3.9,,3,2,0.11
8718166008380|c19587||pack:200|Breaker zero banaan|Melkunie||67,3.3,7.3,4.5,,3,2,0.11
8711000468128|c18104|m|cup:250|Choco pads (bereid)|Milka||50,1.9,5.8,4.4,0,1.9,1.7,0.25
8712800000709|c39200|m|portion:200,pack:500|Chocoladevla|Campina||99,3.1,14.5,10.5,0.5,2.9,2,0.11
8712800002123,8712800037385|c18104|m|glass:200,big bottle:1000|Chocomel 0% toegevoegde suiker|Chocomel||50,3.4,5.2,5,,1.6,1.1,0.14
8712800188346|c18104|m|glass:250,big bottle:1000|Chocomel Dark|Chocomel||80,3.5,9.7,9.4,0.8,2.7,1.8,0.15
8712800188339|c18104|m|glass:200,big bottle:1000|Chocomel halfvol|Chocomel||70,3.3,10,9.8,0.6,1.6,1.1,0.12
8712800132448|c18104|m|glass:200,big bottle:1000|Chocomel lactosevrij|Chocomel||69,3.3,10.1,9.8,,1.6,1.1,0.12
8712800000549|c18104|m|glass:200,big bottle:1000|Chocomel Plant Based|Chocomel||59,1.8,8.3,7,0.8,1.8,1,0.2
8712800002635,8712800011972|c18104|m|can:300|Chocomel Proteïne|Chocomel||60,8.4,4.8,4.6,,0.5,0.3,0.13
8712800188322,8712800187660,8712800187646,8712800189930,8712800145196|c18104|m|glass:200,big bottle:1000|Chocomel vol|Chocomel||87.2,3.2,12,11.4,0.4,2.7,1.9,0.11
8718166031159|c39229||portion:200,pack:500|Citroenvla|Melkunie||91,2.2,14,10,,2.8,2,0.2
5711953195921|c19593||portion:150,pack:450|Cultura naturel|Arla||66,5.5,3.8,3.8,1.7,2.5,1.6,0.11
5411188141389|=dairy||pack:135|Dessert apple pie|Alpro||72,3.6,9,8.6,1,2.1,0.4,0.21
5411188141365|=dairy||pack:135|Dessert citroencheesecake|Alpro||71,3.7,8.7,8.4,0.8,2.2,0.4,0.11
5411188137764|lpud||pack:200|Dessert proteïne chocolade|Alpro||95,10.2,6.7,4.9,1.7,2.8,0.8,0.34
5411188094159|c39200||portion:125,pack:500|Dessert pure chocolade|Alpro||95,3.1,14.7,11.8,1.4,2.3,0.8,0.13
8712800036029,8712800018469|c19535|m|pack:200,big pack:500|Drinkyoghurt aardbei|Vifit||50,3.1,6.4,6.5,0,0.8,0.5,0.11
8712800177609|c19535|m|glass:200,pack:1000|Drinkyoghurt aardbei|Optimel||31,3.1,3.8,3.2,0.7,0.1,0,0.08
5410146416606|c19535||portion:100,pack:800|Drinkyoghurt aardbei|Actimel||76,2.8,12,11.9,,1.5,1,0.1
5411188138570|c19535|m|glass:200,pack:750|Drinkyoghurt aardbei-kers|Alpro||47,2.3,6.2,6.1,0.5,1.3,0.2,0.07
8712800035718,8712800035626|c19535|m|glass:200,pack:1000|Drinkyoghurt framboos|Optimel||31,3.2,3.7,3.3,1,0.1,0,0.11
8712800002697|c19535|m|glass:200,pack:1500|Drinkyoghurt framboos-granaatappel|Optimel||31,3.1,3.8,3.3,,0,0,30.49
8712800100966|c19535|m|glass:150,pack:500|Drinkyoghurt mango-passievrucht|Optimel||31,3.1,3.9,3.4,0.5,0,0,0.2
8712800012030|c19535|m|glass:225,pack:1000|Drinkyoghurt met vezels|Optimel||28,2.9,3.8,3,3.9,0,0,0.08
8712800020400|c19535|m|glass:200,pack:500|Drinkyoghurt perzik|Vifit||51,3.1,6.5,6.5,,0.8,0.5,0.11
8712800019404|c19535|m|glass:225,pack:1000|Drinkyoghurt perzik-aardbei|Optimel||31,3.1,3.9,3.3,0.6,0.1,0,0.08
8712800034841|c19535|m|glass:200|Drinkyoghurt rode vruchten|Vifit||51,3.1,6.6,6.6,,0.8,0.5,0.11
8711399025018|=dairy||pack:200|Fit Oats appel-kaneel|Zuivelhoeve||102,8,9.8,6,,3.3,1.9,0.12
8711399025032|=dairy||pack:200|Fit Oats banaan-pindakaas|Zuivelhoeve||95,8,8.1,5,,3.3,1.9,0.13
8711399024714|c19587||portion:150,pack:200|Fit yoghurt aardbei|XXL Nutrition||84,10,7.4,4.2,0.5,1.5,0.6,0.11
8711399024752|c19587||pack:200|Fit yoghurt vanille|XXL Nutrition||82,10,7.1,4,0.5,1.5,0.6,0.11
8711399024837|lskf||pack:205|Fitquark aardbei|XXL Nutrition||67,12,3.3,2.8,,0.4,0.3,0.13
8711399024813|lskf||pack:205|Fitquark perzik-passievrucht|XXL Nutrition||68,12,3.5,3,0,0.4,0.3,0.13
8712800196457|=dairy|m|glass:200,pack:250|Fristi rood fruit|Fristi||44,1.8,8,8,,0,0,0.12
8712800006442|c19535|m|glass:200,pack:1000|Fruitmelk|Campina||55,3.3,9,7.3,0,0.1,0.1,0.09
8712800148456|c19535|m|pack:400|Goedemorgen kiwi-aardbei-banaan|Vifit||58,3.3,7.7,6.7,1.1,0.8,0.4,0.11
8712800034919|c19535|m|glass:200,pack:1000|Goedemorgen kiwi-aardbei-banaan (1 l)|Vifit||63,3.4,8.8,7.6,,0.8,0.5,0.11
4002971253207|c39200||pack:190|Grand Dessert dubbel chocolade|Ehrmann||115,2.8,16,13,0,4.4,2.9,0.1
4002971253603|c39229||pack:190|Grand Dessert toffee|Ehrmann||114,2.5,16,13,,4.4,2.9,0.18
4002971253108|c39229||pack:190|Grand Dessert vanille|Ehrmann||116,2.6,16,13,,4.6,3,0
8712800002840|lskf||portion:175,pack:350|Green powerbowl|Campina||96,8.9,10,9.1,0.5,1.7,0.9,0.07
8712800121619|c19860||portion:150,pack:1000|Griekse stijl yoghurt 10%|Campina||125,4.3,3.8,3.8,,10,7,0.15
8712800100775|s01256||portion:150,pack:1000|Griekse stijl yoghurt 2%|Campina||63,6.4,4.1,4.1,,2,1.4,0.25
4016241031280|c19860||portion:250,pack:450|Griekse stijl yoghurt 8%|Arla||105,3.5,4.2,4.1,,8,5.1,0.13
4025500125776|c19587||portion:150,pack:500|Griekse stijl yoghurt walnoot|Almhof||147,2.9,13.4,12.6,0,8.8,5.5,0.1
5201168415865|c19860||portion:150,pack:1000|Griekse yoghurt 10%|Dodoni||125,5.9,2.9,2.9,,10,6,0.18
5201168418170|c19860||portion:200,pack:1000|Griekse yoghurt 5%|Dodoni||88,7.9,2.8,2.8,,5,3.4,0.2
8711399023151|c19587||portion:185|Griekse yoghurt aardbei & granola|Zuivelhoeve||119,4.7,15,11,1.6,4.1,2.3,
8718166031432|=dairy||portion:250,pack:500|Griesmeelpap|Melkunie||96,2.5,15,10,,2.9,2,0.14
8712800006350|c19593|m|portion:150,pack:1000|Halfvolle yoghurt|Campina||47,4.1,3.5,3.5,,1.6,1.1,0.15
8712800012054|c19593|m|portion:150,pack:1000|Halfvolle yoghurt proteïne|Campina||61,5.5,5.1,5.1,,1.5,1,0
8712800001560|c19587|m|portion:150,pack:1000|Halfvolle yoghurt vanille|Campina||74,3.1,11.1,10,1.3,1.6,1.1,0.11
8718166031425|=dairy||portion:250,pack:500|Havermoutpap|Melkunie||75,2.9,8.2,4.1,1,3.3,2.1,0.55
4002971283907|lpud||pack:200|High protein mousse vanille|Ehrmann||76,10,5,4,,1.8,1.2,0.1
4002971247602|lpud||pack:200|High protein pudding vanille met topping|Ehrmann||81,10,5,4,,2.3,1.5,0.24
8712800011989|c19860||portion:150,pack:225|High protein yoghurt Griekse stijl 5%|Campina||99,9.3,3.3,3.3,0,5,3.3,0.5
8711399023694|c39229||portion:150,pack:450|Hopjesvla|Zuivelhoeve||116,4.7,17,13,,3.2,2.1,0.18
8713788123619|lskf||pack:200|Kwark banaan|HiPro||70,12.4,4,3.3,,0.4,0.3,0.12
8713788002099|lskf||portion:150,pack:450|Kwark bosbes|Danio||104,5.6,13.5,13.1,0.4,2.9,2,0.12
8713788122841|lskf||portion:150,pack:450|Kwark kers|Danio||101,5.6,13.1,12.5,,2.9,2,0.12
8713788124135|lskf||portion:150,pack:450|Kwark kokos-limoen|Danio||113,5.7,13.2,12.6,,4.1,3.1,0.12
5410146404320|lskf||portion:150,pack:450|Kwark perzik|Danio||105,5.6,13.9,13.2,,2.9,2,0.08
8713788009296|lskf||portion:150,pack:450|Kwark stracciatella|Danio||119,5.7,14.7,14.3,,4.1,2.8,0.09
8712800020370|lskf||portion:250,pack:500|Magere kwark aardbei|Optimel||45,6.5,3.8,3.5,0,0,0,0.12
8712800000723|lskf||portion:150,pack:450|Magere kwark bosbes|Optimel||47,6.5,4,3.7,0,0,0,0.12
8712800019039|lskf||portion:180,pack:500|Magere kwark moccaccino|Optimel||45,6.4,3.8,3.3,0.3,1.2,0.7,0.18
8712800182238|c19644||portion:150,pack:500|Magere kwark naturel|Optimel||45.7,6.8,3.4,3.1,,0,0,0
8712800000839,8712800001218|c19594|m|portion:150,pack:500,big pack:1000|Magere yoghurt|Campina||38,4.4,3.7,3.7,,0,0,0.12
5411188121411|c19694||portion:150,pack:750|Mild & creamy kokos|Alpro||54,3.9,2.3,2.1,0.8,3,1.1,0.32
5411188136798|c19694||portion:150,pack:755|Mild & creamy zonder suikers|Alpro||42,4,0,0,0.9,2.3,0.4,0.24
8712800144533|lskf||portion:150,pack:500|Milde kwark kokos|Campina||76,9,7.8,7.5,0.3,0.5,0.5,0.09
8712800116264|lskf||portion:150,pack:500|Milde kwark mango|Campina||71,9.2,7.4,0,0.2,0.1,0,0
8712800171058|c19644||portion:150,pack:1000|Milde kwark naturel|Campina||55,10,2.7,2.7,0,0.1,0,0.1
8712800144540|lskf||portion:150,pack:500|Milde kwark vanille|Campina||69,9,7.3,7,0.1,0.1,0,0.1
8712800037422|lskf||pack:225|Milde kwark vanille & granola|Campina||112,9.3,12.9,7.1,0.9,1.7,0.2,
8712800000181|lskf||portion:150,pack:450|Optimale proteïne kwark|Optimel||54,8.5,4,3.7,,0,,0.13
5413209993274|=dairy|m|pack:500|Pro+ melk|Lindahls||48,6,5.3,4.4,0.2,0.3,0.2,
5711953173547,8718166030442|c18104|m|bottle:333,big bottle:1000|Protein chocoladedrink|Melkunie||51,5.7,4.9,4.7,,0.9,0.6,0.17
5711953194085|=dairy|m|pack:330|Protein drink chocolade-mokka|Starbucks||52,6.1,4.1,3.8,,1.1,0.7,0
5711953194115|=dairy|m|bottle:330|Protein drink koffie|Starbucks||51,6.1,4,3.8,1.1,1.1,0.7,0.13
5413209993151|=dairy||portion:250|Protein melk|Lindahls||50,6,5.6,4.6,0.2,0.3,0.2,0.12
7340001800951|=dairy|m|glass:330|Protein milkshake aardbei|Barebells||57.9,7.3,3.9,3.6,,1.4,0.9,0.06
7340001800944|=dairy|m|pack:330|Protein milkshake chocolade|Barebells||57,7.3,3.6,3.5,,1.3,0.8,0.2
7340001807172|=dairy|m|pack:330|Protein milkshake cookies & cream|Barebells||59,7.3,3.8,,,1.5,,
7340001800975|=dairy|m|glass:330|Protein milkshake vanille|Barebells||57.9,7.3,3.9,3.9,0,1.4,0.9,0.22
3023290082911|lpud||pack:150|Protein pudding chocolade-cookies|Lindahls||75,10,7.4,4.6,,0.3,0.2,0
8717982009250|=dairy|m|pack:382|Protein shake banaan|Müller||62,6.5,5.4,5.4,,1.5,1,0.2
8718166007949|=dairy|m|pack:250|Protein shake chocolade|Melkunie||73,8.1,6.3,4.5,,1.2,0.7,0.16
8718166007918|=dairy|m|pack:225|Protein shake framboos-aardbei|Melkunie||76,9,6.5,6.4,,1.6,1,0.1
8712800002918|c19535|m|pack:330|Proteïne drinkyoghurt framboos|Optimel||55,6.1,5.6,1.6,1.6,0,0,0.17
8712800002925|c19535|m|bottle:330|Proteïne drinkyoghurt mango-sinaasappel|Optimel||50,6.1,4.4,3.8,1.7,0,0,0.06
8712800002376|c19535|m|glass:150,pack:1000|Proteïne drinkyoghurt perzik-peer|Optimel||46,6,4.3,3.9,1.1,0,0,0.12
5411188139560|=dairy||pack:200|Proteïne rood fruit|Alpro||82,7.5,7,6.8,1.1,2.3,0.4,0.18
8713788123848|=dairy|m|pack:300|Proteïnedrank|Danone||60,8.3,5.5,5.2,,0.5,0.3,0.17
3033491977428|=dairy|m|pack:330|Proteïnedrink koffie|HiPro||52,7.6,5,4.8,,0.2,0.1,0.2
6413300019735|lskf||pack:200|Proteïnekwark bosbes|Melkunie||56.8,10,6.4,6,,0.2,0.1,0.11
8713788123633|lskf||pack:200|Proteïnekwark bosvruchten|Danone||66,12.4,3.6,2.8,0.3,0.4,0.3,0.12
3023290094976|lskf||portion:112.5,pack:450|Proteïnekwark framboos|Lindahls||59,10,4.1,3.7,,0.2,0.1,0.12
3023290094914|lskf||portion:112.5,pack:450|Proteïnekwark stracciatella|Lindahls||63,10.1,4.1,3.8,1.2,0.6,0.4,0.12
8711399023199|lskf||portion:200|Proteïneyoghurt aardbei|Zuivelhoeve||89,10,7.9,4.2,0.5,1.6,0.6,
8718166007642|lskf||pack:200|Proteïneyoghurt aardbei|Melkunie||71,10,5.6,5.3,,0.6,0.4,0.11
8718166007659|lskf||pack:200|Proteïneyoghurt mango|Melkunie||71,10,5.5,5.1,,0.6,0.4,0
8712800037408|c19594||portion:150,pack:450|Proteïneyoghurt naturel|Optimel||52,8.7,3.7,3.5,1.1,0.1,0,0.14
8711399023236|lskf||portion:200|Proteïneyoghurt vanille|Zuivelhoeve||88,10,7.7,4,0.5,1.6,0.6,0.18
8718166031418|c39212||portion:250,pack:500|Rijstepap|Melkunie||87,2.7,13,4.2,,2.9,1.9,
8710477300849|c19587||portion:150,pack:500|Roomyoghurt perzik-maracuja|Almhof||141,2.7,13.5,12.9,3,8.2,5.5,0.09
5060360508795|lskf||pack:270|Skyr aardbei|Danone||61.1,6,8.7,8.5,,0.2,0.1,0.17
5690845000973|lskf||portion:200,pack:400|Skyr aardbei-witte chocolade|Ísey||85,8.5,4.3,3.7,0,3.7,2.2,0.09
4016241030887|lskf||portion:150,pack:450|Skyr bosfruit|Arla||59.3,8.7,7.9,7.2,1.5,0,0,0.13
5690845000324|lskf||pack:170|Skyr citroencheesecake|Ísey||59,9.5,4.8,3.8,,0.2,0.2,0.2
5690516995508|lskf||pack:170|Skyr crème brûlée|Ísey||77,9.5,4,3.4,,2.4,1.5,0.14
5690527993302|lskf||pack:170|Skyr gebakken appel|Ísey||54,8.9,4.1,3.6,0.1,0.2,0.1,0
4016241050656|lskf||portion:150,pack:450|Skyr kokosnoot|Arla||71,8.6,8,7.5,1.1,0.5,0.4,0.13
8713788124449|lsky||portion:225,pack:450|Skyr naturel|Danone||51,9,3.4,3.4,0,0.1,0.1,0.09
5690845001321|lsky||portion:200,pack:400|Skyr naturel|Ísey||62,9.6,5.2,4.3,0.2,0.3,0.1,0.08
5690845002748,5690845002328|lskf||portion:200,pack:140,big pack:400|Skyr perzik|Ísey||70,8.9,3.9,3.5,,2.1,1.3,0.14
4016241050991|lskf||portion:225,pack:450|Skyr perzik-passievrucht|Arla||69,8.5,7.8,7.1,1.4,0,0,0.12
8713788123541|lskf||portion:160,pack:450|Skyr style vanille|HiPro||53,9.4,3.6,3.1,0,0.1,0.1,0.09
4016241030924,4016241040947|lskf||portion:250,pack:450,big pack:1000|Skyr vanille|Arla||74,9.1,8.3,7.5,0,0.5,0.1,0.12
8713788124456|lskf||portion:145,pack:450|Skyr vanille|Danone||70,8,9.2,8.6,0,0.1,0.1,0.1
5690516997304|lskf||pack:140|Skyr vanille|Ísey||71,9.3,3.6,3.1,,2.1,1.3,0.13
8712800000938|lskf||portion:150,pack:450|Sterke Start|Campina||75,8.1,6.1,6,1.5,1.7,1.1,0.13
8712800025597|c39229||portion:164,pack:491|Vanillepudding met aardbeiensaus|Mona||113,4.1,18.8,16.6,,2.3,1.6,0.17
8712800001225|c39229|m|portion:150,pack:1000|Vanillevla|Campina||89,2.8,13,9,0,2.8,1.9,0.13
8712800015406|c39229|m|portion:150,pack:1000|Vanillevla|Optimel||50,3.5,8.4,4.4,,0,0,0.16
5411188133377|c19694||portion:150,pack:400|Variatie op kwark zonder suikers|Alpro||60,5.8,0,0,,3.4,0.6,0.33
8712800012016|c19587||portion:150,pack:500|Vezelyoghurt aardbei-bosbes|Optimel||56,4.5,6,4.2,1.2,0.1,0,0.13
8712800145158|c39229|m|portion:150,pack:1000|Vlaflip met rode vruchten|Campina||78,3.4,12,11,,1.5,1,0.13
8712800000600|c19644||portion:150,pack:500|Volle kwark|Campina||129,7.8,2.9,2.9,,8.8,5.8,
8710477300221|lskf||portion:250,pack:500|Volle kwark aardbei|Almhof||128,5.7,13,12.4,0.6,5.5,3.7,0.1
4025500120832|lskf||portion:200,pack:500|Volle kwark sinaasappel|Almhof||130,5.6,14.2,13.3,,5.4,3.6,0.1
8712800147923,8712800100768|c19644||portion:150,pack:500|Volle milde kwark naturel|Campina||127,8.5,2.8,2.8,0,8.8,5.8,0.1
8718166011007|c19593|m|portion:150,pack:1000|Volle yoghurt|Arla||61,3.6,4,4,1.6,3.1,2.1,0.12
5412971116072|c19593||portion:150,pack:500|Volle yoghurt|Pur Natur||72,4.3,5.1,5.1,0,3.8,2.4,0.1
8712800001201|c19593|m|portion:150,pack:1000|Volle yoghurt|Campina||60,3.8,3.5,3.5,0,3,2.1,0.12
8713108010810|c19535|m|bottle:65|Yakult Balance|Yakult||27,0.8,8.7,2.8,0,0,0,0.03
8713108020819|c19535|m|bottle:65,pack:520|Yakult Plus|Yakult||46,1.3,11,4.2,3.2,0,0,0.04
4260556631738|=dairy|m|pack:500|Yfood This is Food (drinkmaaltijd)|Yfood||100,6,7.2,4.6,1.7,4.9,1,0
8711399023014|c19587||pack:170|Yoghurt aardbei|Zuivelhoeve||130,4.9,16,11,0.9,4.9,2.4,0.22
5410146417887|c19587||portion:125,pack:500|Yoghurt aardbei|Activia||89,3.9,11.8,11.8,,2.8,2,0.14
8712800024354|c19587|m|portion:150,pack:1000|Yoghurt aardbei|Optimel||36,3.3,4.7,3.4,,0,0,0.14
5412971116607|c19587||portion:150|Yoghurt framboos|Pur Natur||87,3.7,10.8,10.7,,3.2,2,0.1
5412971116225|c19587||portion:150,pack:500|Yoghurt granaatappel|Pur Natur||95,3.7,12.8,12.7,,3.2,2,0.1
8718166008410|c19535|m|pack:350|Yoghurtsmoothie mango|Melkunie||76,3.1,10,10,,2.1,1.4,0.1
8712800007654|=dairy|m|portion:150,pack:1000|Zacht & luchtig banaan|Campina||87,1.8,10,7.9,,4.6,3.6,0.08
`,
  'mcd-nl': `
ff-mcdonalds-nl-hamburger|c25413||piece:103.3|Hamburger|McDonald's NL||238.8,12.58,27.72,6.64,2.13,8.24,3.28,1.162|about=2
ff-mcdonalds-nl-cheeseburger|c25414||piece:117|Cheeseburger|McDonald's NL||253.7,13.36,25.19,6.52,1.67,10.52,5.22,1.34|about=2
ff-mcdonalds-nl-big-mac|c25415||piece:229.3|Big Mac|McDonald's NL||228.6,11.78,18.76,3.88,1.48,11.78,4.32,1.003|about=2
ff-mcdonalds-nl-single-quarter-pounder|c25414||piece:208.2|Single Quarter Pounder|McDonald's NL||256.2,15.08,18.6,5.18,1.21,13.22,6.29,1.112|about=2
ff-mcdonalds-nl-single-big-tasty|c25414||piece:286.1|Single Big Tasty|McDonald's NL||233.8,12.54,13.42,3.46,0.94,14.19,5.56,0.908|about=2
ff-mcdonalds-nl-double-big-tasty|c25415||piece:370.9|Double Big Tasty|McDonald's NL||243.9,15.03,10.35,2.67,0.73,15.62,6.36,0.809|about=2
ff-mcdonalds-nl-mckroket|=dish||piece:149.6|McKroket|McDonald's NL||223.9,7.21,31.86,4.51,1.69,7.11,2.04,1.182|about=2
ff-mcdonalds-nl-mcchicken|c25502||piece:199.5|McChicken|McDonald's NL||234.6,10.62,23.82,3.64,1.7,10.41,1.23,0.988|about=2
ff-mcdonalds-nl-filet-o-fish|=dish||piece:132|Filet-O-Fish|McDonald's NL||245.7,11.5,26.61,3.89,1.76,10.02,1.86,1.016|about=2
ff-mcdonalds-nl-glutenvrije-hamburger|c25413||piece:133.3|Glutenvrije Hamburger|McDonald's NL||269,7.98,34.92,5.42,2.63,10.26,3.12,1.171|about=2
ff-mcdonalds-nl-glutenvrije-cheeseburger|c25414||piece:147.5|Glutenvrije Cheeseburger|McDonald's NL||275.4,9.01,32.29,5.24,2.38,11.74,4.48,1.388|about=2
ff-mcdonalds-nl-chicken-mcnuggets|c36027||portion of 6:108.6,portion of 9:162.9,portion of 20:362,piece:18.1|Chicken McNuggets|McDonald's NL||243.8,15.22,18.64,0.66,0.9,11.84,1.44,1.133|about=2
ff-mcdonalds-nl-franse-frietjes|c4032||medium:114,small:80,large:150|Franse frietjes|McDonald's NL||289,3.44,36.31,0.32,3.53,13.68,1.3,0.467|about=2
ff-mcdonalds-nl-fritessaus|c11054||tub:36.4|Fritessaus|McDonald's NL||300,1,13.2,6.4,0.3,27.1,2.3,1.77|about=2
ff-mcdonalds-nl-mayonaise|c11054||tub:34|Mayonaise|McDonald's NL||656,1.3,3.8,3.7,0,70.7,5.8,1.2|about=2
ff-mcdonalds-nl-ketchup|c11008||tub:39.9|Ketchup|McDonald's NL||116.1,1.57,26.01,20.86,2,0.2,0,2.054|about=2
ff-mcdonalds-nl-barbecuesaus|c11100||tub:29.3|Barbecuesaus|McDonald's NL||164,0.7,38.4,32.6,0,0.9,0.07,1.49|about=2
ff-mcdonalds-nl-zoetzure-saus|c11163||tub:29.5|Zoetzure saus|McDonald's NL||166,0.3,38.1,32.9,1.23,1.08,0.13,1.04|about=2
ff-mcdonalds-nl-kerriesaus|=sauce||tub:29|Kerriesaus|McDonald's NL||163,0.9,34.5,33.1,1.4,1.3,0.21,1.12|about=2
ff-mcdonalds-nl-mosterdsaus|=sauce||tub:27.5|Mosterdsaus|McDonald's NL||213,2,23.2,20.6,1.45,12.1,1.02,1.88|about=2
ff-mcdonalds-nl-mcflurry-m-ms-pinda|c39515||cup:183|McFlurry M&M's Pinda|McDonald's NL||195.1,4.51,27.93,25.47,0.6,7.11,3.76,0.13|about=2
ff-mcdonalds-nl-sundae-ijs-karamelsaus|c39515||cup:160.7|Sundae ijs karamelsaus|McDonald's NL||178.8,3.47,29.3,21.04,0.34,5.23,2.33,0.154|about=2
ff-mcdonalds-nl-sundae-ijs-aardbeiensaus|c39515||cup:156.8|Sundae ijs aardbeiensaus|McDonald's NL||173.9,3.82,28.33,24.57,0.72,4.89,2.07,0.106|about=2
ff-mcdonalds-nl-ijshoorn|=sweet||piece:90.4|IJshoorn|McDonald's NL||151.9,3.81,25.31,19.45,0.26,3.86,2.36,0.153|about=2
ff-mcdonalds-nl-triple-chocolate-cookie|c24017||piece:80|Triple Chocolate Cookie|McDonald's NL||456,5.1,56,38,2.2,23,13,0.53|about=2
ff-mcdonalds-nl-white-chocolate-raspberry-cookie|=sweet||piece:80|White Chocolate Raspberry Cookie|McDonald's NL||473,4.5,61,36,1.4,23,12,0.5|about=2
ff-mcdonalds-nl-double-cheeseburger|c25415||piece:172.3|Double Cheeseburger|McDonald's NL||254.2,15.09,17.99,4.76,1.28,12.77,6.96,1.393|about=3
ff-mcdonalds-nl-big-arch|c25415||piece:389.8|Big Arch|McDonald's NL||267.1,14.11,14.11,3.85,0.59,16.93,6.41,0.949|about=3
ff-mcdonalds-nl-big-arch-jalapeno-bacon|c25415||piece:421.3|Big Arch Jalapeño Bacon|McDonald's NL||265.6,14.48,13.29,3.8,0.57,16.85,6.41,1.116|about=3
ff-mcdonalds-nl-mccrispy|c25502||piece:225|McCrispy|McDonald's NL||239.1,9.78,27.11,3.91,1.07,9.78,1.2,1.111|about=4
ff-mcdonalds-nl-mccrispy-honey-mustard|c25502||piece:255|McCrispy Honey Mustard|McDonald's NL||256.9,11.37,26.27,5.1,1.8,11.37,3.02,1.098|about=4
ff-mcdonalds-nl-chili-chicken|c25502||piece:127.9|Chili Chicken|McDonald's NL||244.7,9.38,32.84,7.58,1.88,8.6,1.33,1.016|about=3
ff-mcdonalds-nl-mcwrap-sweet-chili|c25647||piece:258.2|McWrap Sweet Chili|McDonald's NL||259.1,11.23,28.27,3.37,1.51,10.84,2.09,1.162|about=3
ff-mcdonalds-nl-mcfish|=dish||piece:122.7|McFish|McDonald's NL||228.2,11.41,30.97,6.6,2.04,6.03,0.73,1.059|about=3
ff-mcdonalds-nl-meatless-crispy-chicken|=dish||piece:205|Meatless Crispy Chicken|McDonald's NL||209.3,8.29,25.37,4.88,2.29,8.29,0.73,1.122|about=4
ff-mcdonalds-nl-meatless-chicken-burger|=dish||piece:193.1|Meatless Chicken Burger|McDonald's NL||222.7,9.32,25.38,4.35,3.26,8.8,0.93,1.139|about=3
ff-mcdonalds-nl-meatless-chicken-wrap-sweet-chili|=dish||piece:208.2|Meatless Chicken Wrap Sweet Chili|McDonald's NL||235.4,9.61,26.9,4.51,3.75,9.61,2.02,1.153|about=3
ff-mcdonalds-nl-glutenvrije-quarter-pounder|c25414||piece:225.8|Glutenvrije Quarter Pounder|McDonald's NL||264.4,12.4,22.14,4.25,1.59,13.73,6.2,1.373|about=3
ff-mcdonalds-nl-chilisaus|c11163||tub:30.5|Chilisaus|McDonald's NL||193.4,0.33,45.9,45.9,0.33,0,0,1.246|about=3
ff-mcdonalds-nl-appelpartjes|=fruit||portion:60|Appelpartjes|McDonald's NL||58.3,0.17,13,10.33,1.83,0.17,0,0|about=3
ff-mcdonalds-nl-worteltjes|=veg||portion:60|Worteltjes|McDonald's NL||30,0.67,6,5.67,2.33,0.5,0,0.1|about=3
ff-mcdonalds-nl-mcflurry-oreo|c39515||cup:213.1|McFlurry Oreo|McDonald's NL||203.2,3.94,32.38,26.75,0.7,6.57,4.36,0.267|about=3
ff-mcdonalds-nl-mcflurry-maltesers|c39515||cup:218.1|McFlurry Maltesers|McDonald's NL||212.3,4.31,32.1,28.89,0.6,7.34,5.04,0.225|about=3
ff-mcdonalds-nl-mcflurry-magnum-utopia-double-cherry|c39515||cup:200|McFlurry Magnum Utopia Double Cherry|McDonald's NL||164,2.9,30,25,0.05,3.55,2.5,0.13|about=3
ff-mcdonalds-nl-sundae-ijs-chocoladesaus|c39515||cup:158|Sundae ijs chocoladesaus|McDonald's NL||175.9,4.18,24.68,22.15,0.95,6.33,3.73,0.177|about=4
ff-mcdonalds-nl-milkshake-aardbei|=sweet||medium:276.2|Milkshake aardbei|McDonald's NL||117.3,3.04,21.36,19.55,0,2.14,1.48,0.109|about=3
ff-mcdonalds-nl-milkshake-vanille|=sweet||medium:276.1|Milkshake vanille|McDonald's NL||115.5,3.04,21.01,18.47,0,2.14,1.48,0.109|about=3
ff-mcdonalds-nl-egg-mcmuffin|=dish||piece:130|Egg McMuffin|McDonald's NL||218.5,11.54,20.77,1.69,1.46,9.23,4.38,0.923|about=3
ff-mcdonalds-nl-mcmuffin-bacon-egg|=dish||piece:135.3|McMuffin Bacon & Egg|McDonald's NL||227.6,12.56,19.96,1.63,1.4,10.35,4.8,0.961|about=3
ff-mcdonalds-nl-mcmuffin-beef-egg|=dish||piece:167.3|McMuffin Beef & Egg|McDonald's NL||224.7,13.75,16.14,1.37,1.26,11.36,5.2,0.837|about=3
ff-mcdonalds-nl-mcmuffin-double-egg-bacon|=dish||piece:208.1|McMuffin Double Egg & Bacon|McDonald's NL||214.3,12.97,13.46,1.39,0.91,12.01,5.29,1.009|about=3
ff-mcdonalds-nl-croissant|c7615||piece:63|Croissant|McDonald's NL||412.7,8.73,39.68,8.73,1.27,23.81,15.56,1.016|about=3
ff-mcdonalds-nl-volkoren-pancakes|s18293||portion:120|Volkoren pancakes|McDonald's NL||285,7.5,30.83,12.5,3.67,14.17,2.83,1|about=3
ff-mcdonalds-nl-fruitbeleg-aardbei|=sweet||tub:25|Fruitbeleg aardbei|McDonald's NL||260,0.4,64,64,0,0,0,0.04|about=3
ff-mcdonalds-nl-stroop|=sweet||tub:30|Stroop|McDonald's NL||286.7,0,73.33,73.33,0,0,0,0.5|about=3
ff-mcdonalds-nl-vers-sinaasappelsap|c2070|m|cup:260.5|Vers sinaasappelsap|McDonald's NL||38,0.69,8.45,8.45,0.69,0,0,0|about=3
ff-mcdonalds-nl-smoothie-aardbei-banaan|c2500|m|cup:262|Smoothie aardbei-banaan|McDonald's NL||51.9,0.5,11.83,11.45,1.11,0,0,0|about=3
ff-mcdonalds-nl-cappuccino|c18151|m|cup:181.7|Cappuccino|McDonald's NL||35.2,2.7,3.52,3.52,0,1.1,0.77,0.099|about=3
`,
  'mcd-pl': `
ff-mcdonalds-pl-hamburger|c25413||piece:106.4|Hamburger|McDonald's PL||242.5,12.22,27.26,6.39,2.16,8.93,3.48,1.034|about=1
ff-mcdonalds-pl-cheeseburger|c25414||piece:120.6|Cheeseburger|McDonald's PL||253.8,13.27,24.88,6.05,1.91,10.78,5.06,1.327|about=1
ff-mcdonalds-pl-mcdouble|c25415||piece:161.3|McDouble|McDonald's PL||252.9,14.88,18.6,4.53,1.43,13.02,5.89,1.24|about=1
ff-mcdonalds-pl-big-mac|c25415||piece:235.5|Big Mac|McDonald's PL||231,11.46,17.83,3.74,1.7,12.31,4.4,0.98|about=1
ff-mcdonalds-pl-mcroyal|c25414||piece:213.3|McRoyal|McDonald's PL||256.4,15.47,17.81,4.8,1.41,13.59,6.3,1.219|about=1
ff-mcdonalds-pl-podwojny-mcroyal|c25415||piece:303.5|Podwójny McRoyal|McDonald's PL||263,17.79,12.52,3.4,0.99,15.49,7.2,0.989|about=1
ff-mcdonalds-pl-wiesmac|c25414||piece:232|WieśMac|McDonald's PL||261.6,13.36,15.09,3.53,1.16,16.38,5.3,0.8|about=1
ff-mcdonalds-pl-podwojny-wiesmac|c25415||piece:347|Podwójny WieśMac|McDonald's PL||278.7,15.85,10.38,2.62,0.84,19.31,6.8,0.84|about=1
ff-mcdonalds-pl-jalapeno-burger|c25414||piece:121.1|Jalapeño Burger|McDonald's PL||250.2,11.56,23.12,4.87,1.82,11.56,3.39,1.214|about=1
ff-mcdonalds-pl-mcchicken|c25502||piece:189.2|McChicken|McDonald's PL||228.9,11.1,25.37,4.23,1.43,9,1.11,1.015|about=1
ff-mcdonalds-pl-chikker|c25502||piece:149.8|Chikker|McDonald's PL||271.7,9.6,30.04,3.6,1.74,12.01,1.27,1.068|about=1
ff-mcdonalds-pl-red-chikker|c25502||piece:152|Red Chikker|McDonald's PL||225,9.4,32.24,5.59,1.71,6.12,0.79,1.316|about=1
ff-mcdonalds-pl-mccrispy|c25502||piece:232.4|McCrispy|McDonald's PL||236.7,11.62,24.1,4.7,1.7,9.9,1.16,1.011|about=1
ff-mcdonalds-pl-spicy-mccrispy|c25502||piece:220.1|Spicy McCrispy|McDonald's PL||254.5,13.18,24.99,3.95,1.64,10.91,2.3,1.422|about=1
ff-mcdonalds-pl-mccrispy-bacon-supreme|c25502||piece:260.9|McCrispy Bacon Supreme|McDonald's PL||233.4,12.26,22.23,4.3,1.61,9.96,2.38,1.157|about=1
ff-mcdonalds-pl-mcveggie-deluxe|=dish||piece:232.8|McVeggie DeLuxe|McDonald's PL||214.8,8.9,21.91,4.8,3.14,9.5,2.02,0.979|about=1
ff-mcdonalds-pl-burger-drwala|c25415||piece:318.7|Burger Drwala|McDonald's PL||289.6,12.24,22.28,3.9,1.38,16.63,6.2,1.199|about=1
ff-mcdonalds-pl-burger-drwala-serowy|c25415||piece:349.3|Burger Drwala Serowy|McDonald's PL||278.8,12.02,21.47,3.5,1.37,16.03,5.9,1.314|about=1
ff-mcdonalds-pl-burger-drwala-z-zurawina|c25415||piece:341.2|Burger Drwala z żurawiną|McDonald's PL||280.5,11.43,23.15,5.4,1.44,15.83,5.8,1.12|about=1
ff-mcdonalds-pl-burger-drwala-na-ostro|c25415||piece:337.3|Burger Drwala na ostro|McDonald's PL||278.7,11.86,21.35,3.5,1.36,16.01,5.9,1.316|about=1
ff-mcdonalds-pl-burger-drwala-z-kurczakiem|c25502||piece:314.7|Burger Drwala z kurczakiem|McDonald's PL||280.5,10.48,27.64,3.81,1.6,14.3,3.9,1.373|about=1
ff-mcdonalds-pl-mcwrap-chrupiacy-klasyczny|c25647||piece:273.9|McWrap Chrupiący Klasyczny|McDonald's PL||208.8,9,23.36,3.58,1.28,8.5,2.04,1.278|about=1
ff-mcdonalds-pl-mcwrap-chrupiacy-bekon-deluxe|c25647||piece:261.6|McWrap Chrupiący Bekon DeLuxe|McDonald's PL||247.7,9.6,22.55,2.64,1.41,12.62,1.99,1.032|about=1
ff-mcdonalds-pl-mcwrap-veggie-deluxe|=dish||piece:262.6|McWrap Veggie DeLuxe|McDonald's PL||225.8,8.5,21.71,3.31,2.82,11.04,2.25,1.104|about=1
ff-mcdonalds-pl-snack-wrap|c25647||piece:135.5|Snack Wrap|McDonald's PL||216.9,8.5,26.56,2.8,1.4,8.3,1.33,1.158|about=1
ff-mcdonalds-pl-chicken-mcnuggets|c36027||portion of 6:108.6,piece:18.1,portion of 4:72.4,portion of 9:162.9,portion of 20:361.9|Chicken McNuggets|McDonald's PL||241.2,14.73,19.34,0.74,0.9,11.05,1.38,1.105|about=1
ff-mcdonalds-pl-mccrispy-strips|c36027||portion of 3:153,piece:51,portion of 5:255,portion of 8:408|McCrispy Strips|McDonald's PL||246.4,16.99,18.3,0.33,0.78,11.76,1.3,1.673|about=1
ff-mcdonalds-pl-frytki|c4032||medium:114,small:80,large:150|Frytki|McDonald's PL||286.8,3.6,35.96,0.26,3.6,13.16,1.32,0.667|about=1
ff-mcdonalds-pl-frytki-zakrecone|c4032||portion:119|Frytki zakręcone|McDonald's PL||311.8,3.03,34.46,0.42,4.03,16.81,2.5,1.547|about=1
ff-mcdonalds-pl-mcshaker-fries-pizza-z-serem|c4032||portion:116.6|McShaker Fries pizza z serem|McDonald's PL||287.4,4.03,34.31,0.94,4.3,13.73,1.46,0.463|about=1
ff-mcdonalds-pl-chrupiace-serki-brie|=dish||portion:75,piece:25|Chrupiące serki brie|McDonald's PL||364,17,15,0.8,1.2,26,12,3.7|about=1
ff-mcdonalds-pl-salatka-mala|=dish||portion:146.4|Sałatka mała|McDonald's PL||26.6,1.3,3.69,2.12,1.91,0.27,0,0.041|about=1
ff-mcdonalds-pl-salatka-kurczak-premium|=dish||portion:254.8|Sałatka Kurczak Premium|McDonald's PL||129.1,9.2,7.3,1.41,1.49,6.7,2.2,0.53|about=1
ff-mcdonalds-pl-marcheweczki|=veg||portion:70|Marcheweczki|McDonald's PL||50,0.9,9.6,4.7,2.8,0.2,0,0.17|about=1
ff-mcdonalds-pl-jabluszka|=fruit||portion:69.8|Jabłuszka|McDonald's PL||63,0.3,13.89,10.46,2.4,0.2,0,0|about=1
ff-mcdonalds-pl-mctost-ser|=dish||piece:64.2|McTost ser|McDonald's PL||295,11.53,41,7.7,2.7,8.6,4.4,1.6|about=1
ff-mcdonalds-pl-mctost-bekon-i-ser|c25547||piece:85.4|McTost bekon i ser|McDonald's PL||319,15,33,6.4,2.1,14,7.6,2|about=1
ff-mcdonalds-pl-mctost-pieczarki-i-ser|=dish||piece:105.9|McTost pieczarki i ser|McDonald's PL||269.2,10.39,26.45,5.29,2.65,13.23,7.75,1.512|about=1
ff-mcdonalds-pl-mcmuffin-jajko|=dish||piece:116.5|McMuffin jajko|McDonald's PL||228.3,12.02,21.46,1.63,1.37,10.3,5.32,0.94|about=1
ff-mcdonalds-pl-mcmuffin-jajko-i-bekon|=dish||piece:123.6|McMuffin jajko i bekon|McDonald's PL||243.6,12.95,20.23,1.54,1.29,11.33,5.99,1.052|about=1
ff-mcdonalds-pl-mcmuffin-wieprzowy-z-jajkiem|=dish||piece:163.9|McMuffin wieprzowy z jajkiem|McDonald's PL||250.1,14.03,15.86,1.22,0.98,14.64,6.6,1.037|about=1
ff-mcdonalds-pl-mcmuffin-farmerski|=dish||piece:124.6|McMuffin farmerski|McDonald's PL||301.8,13.65,20.87,1.85,1.44,17.66,6.26,1.365|about=1
ff-mcdonalds-pl-mcmuffin-avocado|=dish||piece:159.3|McMuffin avocado|McDonald's PL||177.6,7.4,16.95,1.32,1.26,8.79,2.89,0.609|about=1
ff-mcdonalds-pl-mcmuffin-twarozek-i-rzodkiewka|=dish||piece:130.9|McMuffin twarożek i rzodkiewka|McDonald's PL||210.1,6.8,19.86,2.6,1.53,10.7,7.41,0.9|about=1
ff-mcdonalds-pl-kajzerka-kurczak-premium|c25502||piece:212.6|Kajzerka Kurczak Premium|McDonald's PL||208.8,10.35,24.92,2.21,1.69,7.6,0.85,1.035|about=1
ff-mcdonalds-pl-kajzerka-wieloziarnista-kurczak-premium|c25502||piece:212.6|Kajzerka wieloziarnista Kurczak Premium|McDonald's PL||217.3,10.35,23.52,2.07,1.83,9.3,1.03,1.176|about=1
ff-mcdonalds-pl-podwojna-kajzerka-wieprzowa-deluxe|=dish||piece:228.5|Podwójna kajzerka wieprzowa DeLuxe|McDonald's PL||272.7,13.13,17.95,1.75,1.09,16.63,6,1.313|about=1
ff-mcdonalds-pl-podwojna-kajzerka-wieloziarnista-wieprzowa-d|=dish||piece:228.6|Podwójna kajzerka wieloziarnista wieprzowa DeLuxe|McDonald's PL||280.4,13.56,16.19,1.62,1.27,18.38,6.1,1.444|about=1
ff-mcdonalds-pl-kajzerka-jajko-i-pieczarki|=dish||piece:201|Kajzerka jajko i pieczarki|McDonald's PL||216.9,8.2,20.4,1.84,2.14,11.44,5.6,1.045|about=1
ff-mcdonalds-pl-kajzerka-wieloziarnista-jajko-i-pieczarki|=dish||piece:201.1|Kajzerka wieloziarnista jajko i pieczarki|McDonald's PL||225.8,8.3,18.4,1.69,2.34,13.43,5.8,1.144|about=1
ff-mcdonalds-pl-sniadaniowy-mcwrap-jajecznica-i-bekon|=dish||piece:210|Śniadaniowy McWrap jajecznica i bekon|McDonald's PL||169.5,8.4,18.1,1.48,1.33,6.9,2.62,1.048|about=1
ff-mcdonalds-pl-sniadaniowy-mcwrap-jajecznica-i-pieczarki|=dish||piece:230.6|Śniadaniowy McWrap jajecznica i pieczarki|McDonald's PL||160.1,6.8,16.48,1.39,1.65,7.2,3.17,0.93|about=1
ff-mcdonalds-pl-sniadaniowy-mcwrap-jajecznica-i-wieprzowina|=dish||piece:250.2|Śniadaniowy McWrap jajecznica i wieprzowina|McDonald's PL||185.5,9.5,15.19,1.28,1.12,9.4,3.6,1.039|about=1
ff-mcdonalds-pl-sos-czosnkowy|c11168||tub:23.7|Sos czosnkowy|McDonald's PL||709,1.1,3.6,2.8,0.3,77,5.7,1.516|about=1
ff-mcdonalds-pl-sos-smietanowy|=sauce||tub:25|Sos śmietanowy|McDonald's PL||432,1.9,9.2,8.5,0.4,43,5.5,1.799|about=1
ff-mcdonalds-pl-sos-sriracha-mayo|=sauce||tub:26.4|Sos sriracha mayo|McDonald's PL||248,0.8,17.02,14,0.7,19,1.5,1.816|about=1
ff-mcdonalds-pl-sos-barbecue|c11100||tub:29.3|Sos barbecue|McDonald's PL||152,1.1,34,33,1.5,1.2,0.2,1.604|about=1
ff-mcdonalds-pl-sos-slodko-kwasny|c11163||tub:29.4|Sos słodko-kwaśny|McDonald's PL||172,0.3,39,36,0.8,1.3,0.1,1.087|about=1
ff-mcdonalds-pl-sos-honey-mustard|=sauce||tub:26|Sos honey mustard|McDonald's PL||305,2.3,11.92,9.4,1.9,27,1.92,1.7|about=1
ff-mcdonalds-pl-sos-sesame-korean|=sauce||tub:26.8|Sos sesame korean|McDonald's PL||298,2.1,20.54,17.18,0.6,23,1.9,1.5|about=1
ff-mcdonalds-pl-sos-blue-cheese|=sauce||tub:25|Sos blue cheese|McDonald's PL||391,3.3,5.9,3.9,0.2,39.15,4.7,1.998|about=1
ff-mcdonalds-pl-dip-zurawinowy|=sauce||tub:28.6|Dip żurawinowy|McDonald's PL||182,0.1,43,39,2.2,0.7,0.1,0|about=1
ff-mcdonalds-pl-ketchup|c11008||sachet:11.5|Ketchup|McDonald's PL||119,1.4,27.04,19.19,1.8,0,0,2.094|about=1
ff-mcdonalds-pl-sos-1000-wysp-do-salatki|=sauce||sachet:40.8|Sos 1000 wysp do sałatki|McDonald's PL||202,1.1,6.7,4.4,0.3,19,1.5,1.398|about=1
ff-mcdonalds-pl-sos-vinegret-do-salatki|c11110||sachet:39.2|Sos vinegret do sałatki|McDonald's PL||478,0.3,2.9,3,0.5,52,3.6,1.811|about=1
ff-mcdonalds-pl-sos-jogurtowo-koperkowy-do-salatki|=sauce||sachet:41.9|Sos jogurtowo-koperkowy do sałatki|McDonald's PL||62,1.1,10.5,8.2,0.4,1.4,0.3,1.789|about=1
ff-mcdonalds-pl-lody-w-waflu-z-polewa-czekoladowa|=sweet||piece:160.1|Lody w waflu z polewą czekoladową|McDonald's PL||195.5,4.25,33.1,26.23,0.56,5.18,3.7,0.212|about=1
ff-mcdonalds-pl-lody-w-waflu-z-polewa-karmelowa|=sweet||piece:162.7|Lody w waflu z polewą karmelową|McDonald's PL||199.1,3.38,36.87,23.35,0.18,4.12,2.58,0.184|about=1
ff-mcdonalds-pl-lody-w-waflu-z-polewa-truskawkowa|=sweet||piece:158.8|Lody w waflu z polewą truskawkową|McDonald's PL||166.9,3.09,32.12,23.93,0.57,3.02,1.83,0.12|about=1
ff-mcdonalds-pl-lody-w-kubeczku-z-polewa-czekoladowa|c39515||cup:151.4|Lody w kubeczku z polewą czekoladową|McDonald's PL||184.9,3.9,29.72,27.08,0.66,5.35,4.16,0.218|about=1
ff-mcdonalds-pl-lody-w-kubeczku-z-polewa-karmelowa|c39515||cup:153.7|Lody w kubeczku z polewą karmelową|McDonald's PL||187.4,3.19,34.49,26.03,0,3.97,2.67,0.189|about=1
ff-mcdonalds-pl-lody-w-kubeczku-z-polewa-truskawkowa|c39515||cup:149.9|Lody w kubeczku z polewą truskawkową|McDonald's PL||152.7,2.73,28.68,25.35,0.4,2.8,1.87,0.113|about=1
ff-mcdonalds-pl-mcflurry-lion|c39515||cup:158.8|McFlurry Lion|McDonald's PL||173.2,3.78,27.08,22.04,0.25,5.29,3.4,0.183|about=1
ff-mcdonalds-pl-mcflurry-lion-z-polewa-czekoladowa|c39515||cup:196.8|McFlurry Lion z polewą czekoladową|McDonald's PL||202.2,4.06,32.01,27.94,0.66,6.2,4.57,0.234|about=1
ff-mcdonalds-pl-mcflurry-lion-z-polewa-karmelowa|c39515||cup:199.5|McFlurry Lion z polewą karmelową|McDonald's PL||204.5,3.36,35.58,25.56,0.2,5.3,3.36,0.21|about=1
ff-mcdonalds-pl-mcflurry-lion-z-polewa-truskawkowa|c39515||cup:195.7|McFlurry Lion z polewą truskawkową|McDonald's PL||177.3,3.12,31.16,26.05,0.51,4.34,2.76,0.153|about=1
ff-mcdonalds-pl-mcflurry-kitkat|c39515||cup:162.8|McFlurry KitKat|McDonald's PL||183,3.81,27.64,23.34,0.31,6.2,3.99,0.141|about=1
ff-mcdonalds-pl-mcflurry-kitkat-z-polewa-czekoladowa|c39515||cup:200.9|McFlurry KitKat z polewą czekoladową|McDonald's PL||209,4.08,32.35,28.37,0.55,6.9,4.78,0.199|about=1
ff-mcdonalds-pl-mcflurry-kitkat-z-polewa-karmelowa|c39515||cup:203.6|McFlurry KitKat z polewą karmelową|McDonald's PL||211.7,3.34,35.86,26.52,0.25,5.89,3.83,0.177|about=1
ff-mcdonalds-pl-mcflurry-kitkat-z-polewa-truskawkowa|c39515||cup:199.7|McFlurry KitKat z polewą truskawkową|McDonald's PL||186.2,3.15,31.54,27.03,0.55,5.1,3.25,0.12|about=1
ff-mcdonalds-pl-mcflurry-zimowe-snickers-z-polewa-karmelowa|c39515||cup:193.8|McFlurry Zimowe Snickers z polewą karmelową|McDonald's PL||230.6,4.08,36.11,29.92,0.41,7.6,3.87,0.191|about=1
ff-mcdonalds-pl-mcflurry-zimowe-snickers-z-polewa-czekoladow|c39515||cup:191|McFlurry Zimowe Snickers z polewą czekoladową|McDonald's PL||227.7,4.76,32.46,30.36,0.73,8.4,4.7,0.199|about=1
ff-mcdonalds-pl-mcflurry-m-ms-i-brownie-z-polewa-czekoladowa|c39515||cup:194.1|McFlurry M&M's i brownie z polewą czekoladową|McDonald's PL||222.5,4.02,35.54,31.94,0.57,6.9,4.84,0.221|about=1
ff-mcdonalds-pl-mcflurry-m-ms-i-brownie-z-polewa-karmelowa|c39515||cup:196.7|McFlurry M&M's i brownie z polewą karmelową|McDonald's PL||225.7,3.35,38.63,31.51,0.3,6.1,4.02,0.213|about=1
ff-mcdonalds-pl-shake-czekoladowy|=sweet||large:276.9,small:173|Shake czekoladowy|McDonald's PL||117.7,3.32,20.59,17.34,0.4,2.31,1.59,0.173|about=1
ff-mcdonalds-pl-shake-waniliowy|=sweet||large:276.2,small:172.5|Shake waniliowy|McDonald's PL||115.5,3.04,21,18.46,0,2.14,1.48,0.109|about=1
ff-mcdonalds-pl-shake-truskawkowy|=sweet||large:276.2,small:172.6|Shake truskawkowy|McDonald's PL||117.3,3.04,21.36,19.55,0,2.14,1.48,0.109|about=1
ff-mcdonalds-pl-ciacho-z-kawalkami-czekolady|c24017||piece:72|Ciacho z kawałkami czekolady|McDonald's PL||514,5.6,62,44,3.1,26,13.61,0.76|about=1
ff-mcdonalds-pl-ciacho-slony-karmel|=sweet||piece:76|Ciacho słony karmel|McDonald's PL||455,4.1,59,32,0.7,22,9.8,1|about=1
ff-mcdonalds-pl-ciacho-owsiane|=sweet||piece:77|Ciacho owsiane|McDonald's PL||474,6.9,59,33,4.5,22,11.56,0.35|about=1
ff-mcdonalds-pl-ciacho-red-velvet|=sweet||piece:77|Ciacho Red Velvet|McDonald's PL||482,5.2,62,38,1.3,24,11.56,0.79|about=1
ff-mcdonalds-pl-muffin-jablko-i-cynamon|c23951||piece:100.7|Muffin jabłko i cynamon|McDonald's PL||354.6,3.58,44.7,23.84,1.39,17.88,2.88,0.417|about=1
ff-mcdonalds-pl-croissant-maslany|c7615||piece:61.2|Croissant maślany|McDonald's PL||366,6.2,39,5.7,1.3,20,13.08,0.97|about=1
ff-mcdonalds-pl-croissant-z-nadzieniem-kakaowym|c7730||piece:89|Croissant z nadzieniem kakaowym|McDonald's PL||438,7.4,40,13,1.9,27,12,0.697|about=1
ff-mcdonalds-pl-ciastko-jablkowe|=sweet||piece:81|Ciastko jabłkowe|McDonald's PL||285,3.3,35,10.49,2.1,14,4.1,0.4|about=1
ff-mcdonalds-pl-ciastko-sliwka-i-krem-waniliowy|=sweet||piece:80.9|Ciastko śliwka i krem waniliowy|McDonald's PL||325,3.3,40,16,1.2,17,5.2,0.4|about=1
ff-mcdonalds-pl-mcpops-czerwone-owoce|c23881||piece:25|McPops czerwone owoce|McDonald's PL||422,5.7,45,21.18,1.5,24,11.19,0.68|about=1
ff-mcdonalds-pl-mcpops-biala-czekolada|=sweet||piece:25|McPops biała czekolada|McDonald's PL||489,7.2,51,28,1.3,28,11.19,0.74|about=1
ff-mcdonalds-pl-mcpops-pistacjowy|=sweet||piece:25|McPops pistacjowy|McDonald's PL||491,7.6,46,24,2.2,29.99,12,0.74|about=1
ff-mcdonalds-pl-makaronik-czekoladowy|=sweet||piece:18|Makaronik czekoladowy|McDonald's PL||491,9.4,59,55.02,2.7,23.34,7.8,0.12|about=1
ff-mcdonalds-pl-makaronik-malinowy|=sweet||piece:18|Makaronik malinowy|McDonald's PL||469,9.5,70,67,4.4,16.13,0,0.111|about=1
ff-mcdonalds-pl-makaronik-kokosowy|=sweet||piece:17.9|Makaronik kokosowy|McDonald's PL||524,10.61,57,55.26,4.1,28,11,0.13|about=1
ff-mcdonalds-pl-cafe-latte|c18151|m|medium:296.6,small:189.4,large:378.7|Café latte|McDonald's PL||49.2,2.63,3.8,3.8,0,2.6,1.72,0.081|about=1
ff-mcdonalds-pl-cappuccino|c18151|m|medium:245.7,small:163.5,large:317.2|Cappuccino|McDonald's PL||46.8,2.52,3.66,3.66,0,2.48,1.63,0.077|about=1
ff-mcdonalds-pl-flat-white|c18151|m|medium:307.1,small:204.3|Flat white|McDonald's PL||46.6,2.51,3.6,3.6,0,2.47,1.63,0.078|about=1
ff-mcdonalds-pl-kawa-z-mlekiem|c18151|m|medium:293.5,small:217.2,large:445.1|Kawa z mlekiem|McDonald's PL||21.8,1.26,1.7,1.7,0,1.12,0.75,0.034|about=1
ff-mcdonalds-pl-caramel-latte-macchiato|=drink|m|cup:384.9|Caramel latte macchiato|McDonald's PL||78.7,2.49,10.91,7.6,0,2.8,1.84,0.104|about=1
ff-mcdonalds-pl-choco-latte-macchiato|=drink|m|cup:421|Choco latte macchiato|McDonald's PL||98.6,3.1,12.83,12.12,0.26,3.8,2.8,0.143|about=1
ff-mcdonalds-pl-piernikowa-latte|=drink|m|cup:392.9|Piernikowa latte|McDonald's PL||66.9,2.37,9.1,9.16,0,2.34,1.55,0.076|about=1
ff-mcdonalds-pl-herbata-zimowa-z-jablkami|=drink|m|cup:401.5|Herbata zimowa z jabłkami|McDonald's PL||46.3,0.02,11.21,10.71,0.2,0.02,0,0.007|about=1
ff-mcdonalds-pl-burger-wolowy-4-1-dodatkowy|=meat||piece:91.4|Burger wołowy 4:1, dodatkowy|McDonald's PL||278,23,0,0,0,20,9.1,0.48|about=1
ff-mcdonalds-pl-kurczak-panierowany-dodatkowy|s05058||piece:84.8|Kurczak panierowany, dodatkowy|McDonald's PL||238,17,15,0.5,1.2,12,1.5,1.05|about=1
ff-mcdonalds-pl-bekon-dodatkowy|=cold||portion:10|Bekon, dodatkowy|McDonald's PL||508,40.9,4.1,0.5,0,35.92,16.96,2.594|about=1
ff-mcdonalds-pl-ser-cheddar-dodatkowy|=dairy||slice:14.2|Ser cheddar, dodatkowy|McDonald's PL||335,19,7.6,3.6,0,26.03,16.88,3.377|about=1
ff-mcdonalds-pl-jajko-sadzone-dodatkowe|c22505||piece:45|Jajko sadzone, dodatkowe|McDonald's PL||139,12.44,0.6,0,0,9.7,3.2,0.4|about=1
`,
  'kfc-nl': `
ff-kfc-nl-zinger-burger|c25502||piece:215.6|Zinger Burger|KFC NL||238.8,12.06,20.22,2.37,,11.83,1.58,0.974|about=8
ff-kfc-nl-fire-zinger-burger|c25502||piece:210|Fire Zinger Burger|KFC NL||238.5,12,20.66,2.33,,12.09,1.62,1|about=8
ff-kfc-nl-fire-zinger-stacker|c25502||piece:315|Fire Zinger Stacker|KFC NL||252.7,16,17.49,2.7,,12.99,2.89,1.397|about=8
ff-kfc-nl-original-burger|c25502||piece:210.6|Original Burger|KFC NL||214.6,12.25,19.71,2.42,,9.31,1.14,1.092|about=8
ff-kfc-nl-double-crunch-burger|c25502||piece:201.4|Double Crunch Burger|KFC NL||238.8,11.47,22.49,2.23,,10.92,1.39,1.142|about=8
ff-kfc-nl-crunchy-burger|c25502||piece:133.6|Crunchy Burger|KFC NL||241.8,11.23,29.42,6.44,,8.83,2.25,1.722|about=8
ff-kfc-nl-colonel-burger|c25502||piece:220|Colonel Burger|KFC NL||232.8,13,19.69,2.41,,9.27,1.09,1.228|about=8
ff-kfc-nl-colonel-stacker|c25502||piece:304.1|Colonel Stacker|KFC NL||215.7,15.98,16.57,2.5,,9.01,2.2,1.513|about=8
ff-kfc-nl-doom-burger|c25502||piece:257.7|Doom Burger|KFC NL||199.1,11.21,18.78,6.33,,8.34,1.75,1.552|about=8
ff-kfc-nl-veggie-burger|=dish||piece:215|Veggie Burger|KFC NL||203.7,8.6,21.21,2.7,,9.39,1.07,0.93|about=8
ff-kfc-nl-twister|c25647||piece:185.7|Twister|KFC NL||211.1,8.83,24.13,4.74,,8.78,1.13,0.915|about=8
ff-kfc-nl-fire-twister|c25647||piece:187.6|Fire Twister|KFC NL||211.7,8.9,25.8,6.45,,8.1,1.07,0.906|about=8
ff-kfc-nl-hot-wings|s05058||portion:50.1|Hot Wings|KFC NL||323.3,19.76,9.18,0.4,,22.95,5.39,1.397|about=9
ff-kfc-nl-crispy-tender|s05058||piece:69|Crispy Tender|KFC NL||323,17.38,16.95,0.29,,20.57,2.17,1.304|about=8
ff-kfc-nl-filet-bites|s05058||portion:46.4|Filet Bites|KFC NL||205,18,11.6,0.4,,9.5,1.3,1.6|about=10
ff-kfc-nl-veggie-tender|=dish||piece:41|Veggie Tender|KFC NL||199.8,13.89,12.18,0.24,,10.48,1.22,1.462|about=8
ff-kfc-nl-original-recipe-kipstuk-borst|s05058||piece:124.6|Original Recipe kipstuk, borst|KFC NL||219.1,24,6.34,0.16,,10.84,2.09,1.364|about=8
ff-kfc-nl-original-recipe-kipstuk-dij|s05058||piece:102.9|Original Recipe kipstuk, dij|KFC NL||265.3,16.91,7.39,0.29,,18.66,4.86,1.458|about=8
ff-kfc-nl-original-recipe-kipstuk-drumstick|s05058||piece:50.1|Original Recipe kipstuk, drumstick|KFC NL||249.3,23.73,5.38,0.2,,14.56,3.19,1.197|about=8
ff-kfc-nl-original-recipe-kipstuk-rib|s05058||piece:121.1|Original Recipe kipstuk, rib|KFC NL||251.1,22.22,7.27,0.33,,14.62,3.14,1.817|about=8
ff-kfc-nl-original-recipe-kipstuk-vleugel|s05058||piece:56|Original Recipe kipstuk, vleugel|KFC NL||296.3,23.91,9.1,0.36,,17.85,4.1,1.785|about=8
ff-kfc-nl-friet|c4032||medium:103.6,small:91.5,large:121.1|Friet|KFC NL||309,3.6,39.9,0.2,,15,1.6,0.3|about=8
ff-kfc-nl-kentucky-loaded-fries|c4032||portion:163.2|Kentucky Loaded Fries|KFC NL||344.9,6.92,33.32,1.41,,19.85,5.15,1.164|about=8
ff-kfc-nl-maiskolf|c20049||piece:125.4|Maïskolf|KFC NL||115.6,4.23,19.54,16.59,,2.31,0.24,0|about=8
ff-kfc-nl-bacon-extra|=cold||portion:17.8|Bacon, extra|KFC NL||454.5,35.35,0.56,0.56,,35.35,14.03,3.927|about=8
ff-kfc-nl-cheddar-extra|=dairy||slice:11.6|Cheddar, extra|KFC NL||328.2,19,3.46,3.46,,26.78,17.28,3.455|about=8
ff-kfc-nl-fritessaus|c11054||tub:25|Fritessaus|KFC NL||275.5,0.4,11.18,7.19,,25.16,2,1.997|about=8
ff-kfc-nl-ketchup|c11008||tub:25.1|Ketchup|KFC NL||103.8,0.8,23.94,23.55,,0,0,2.394|about=8
ff-kfc-nl-green-smoky-mayo|=sauce||tub:40.3|Green Smoky Mayo|KFC NL||234,0.5,15,9.9,,19,1.5,1|about=8
ff-kfc-nl-doom-cola-bbq-sauce|c11100||tub:39.4|Doom Cola BBQ Sauce|KFC NL||113,0.5,28.1,20.2,,0,0,0.8|about=8
ff-kfc-nl-milkshake-vanille|=sweet||medium:320.3|Milkshake vanille|KFC NL||146.4,2.44,21.79,18.02,,5.43,3.84,0.156|about=8
ff-kfc-nl-milkshake-aardbei|=sweet||medium:335.2|Milkshake aardbei|KFC NL||124.4,2.33,17.01,13.43,,5.19,3.67,0.149|about=8
ff-kfc-nl-milkshake-kokos|=sweet||medium:319.9|Milkshake kokos|KFC NL||166.3,2.72,20.95,16.98,,7.91,4.47,0.156|about=8
ff-kfc-nl-sundae-aardbei|c39515||cup:124.9|Sundae aardbei|KFC NL||158.5,2.48,26.66,21.78,,4.4,3.2,0.32|about=8
ff-kfc-nl-ijshoorntje|=sweet||piece:75|IJshoorntje|KFC NL||181.3,3.47,28.67,19.33,,5.6,3.6,0.4|about=8
ff-kfc-nl-double-chocolate-cookie|c24017||piece:72.1|Double Chocolate Cookie|KFC NL||482.7,4.86,63.95,38.98,,23.03,14.01,0.555|about=8
ff-kfc-nl-triple-chocolate-cookie|c24017||piece:72|Triple Chocolate Cookie|KFC NL||480.3,5.14,60.94,38.04,,23.04,14.02,0.555|about=8
`,
  'kfc-pl': `
ff-kfc-pl-zinger-burger|c25502||piece:170|Zinger Burger|KFC PL||261.8,14.71,21.18,2.82,,12.94,1.88,1.782|about=7
ff-kfc-pl-zinger-max|c25502||piece:240|Zinger Max|KFC PL||245.8,17.08,17.08,2.08,,12.08,2.08,1.879|about=7
ff-kfc-pl-zinger-ser-i-bekon|c25502||piece:200|Zinger ser i bekon|KFC PL||262,15,20,2.3,,13,2.5,1.68|about=7
ff-kfc-pl-grander-burger|c25502||piece:300|Grander Burger|KFC PL||252,12.33,20.33,4.9,,12.67,2.8,2.18|about=7
ff-kfc-pl-grander-max|c25502||piece:415|Grander Max|KFC PL||259,14.46,19.52,1.81,,13.49,2.8,1.88|about=7
ff-kfc-pl-grander-kentucky-gold|c25502||piece:320|Grander Kentucky Gold|KFC PL||263.1,11.25,24.38,4.41,,14.06,2.59,1.559|about=7
ff-kfc-pl-longer|c25502||piece:127|Longer|KFC PL||243.3,11.81,33.86,7.4,,6.4,0.79,1.89|about=7
ff-kfc-pl-cheeseburger|c25502||piece:125|Cheeseburger|KFC PL||247.2,13.6,32,7.04,,7.2,2.24,2.08|about=7
ff-kfc-pl-halloumi-vege-burger|=dish||piece:280|Halloumi Vege Burger|KFC PL||252.9,11.07,19.64,4.21,,13.93,7.1,1.829|about=7
ff-kfc-pl-twister|c25647||piece:226|Twister|KFC PL||256.2,10.18,25.22,1.55,,13.27,0.93,1.15|about=7
ff-kfc-pl-itwist|c25647||piece:132|iTwist|KFC PL||265.2,8.33,28.79,0.83,,13.64,1.52,1.182|about=7
ff-kfc-pl-twister-halloumi-vege|=dish||piece:260|Twister Halloumi Vege|KFC PL||268.1,10.77,16.92,2.12,,16.92,7.4,1.781|about=7
ff-kfc-pl-mega-pocket|c25647||piece:287|Mega Pocket|KFC PL||249.1,10.45,21.6,1.81,,12.89,1.71,1.941|about=7
ff-kfc-pl-qurrito|c25647||piece:230|Qurrito|KFC PL||300.9,15.22,23.04,4.61,,16.52,6.2,1.622|about=7
ff-kfc-pl-qurrito-grande|c25647||piece:320|Qurrito Grande|KFC PL||336.9,14.37,25,4.91,,20,6.3,1.581|about=7
ff-kfc-pl-kentucky-gold-wrapper|c25647||piece:350|Kentucky Gold Wrapper|KFC PL||342,12,26,4.51,,22,4.4,2.1|about=7
ff-kfc-pl-hot-wings|s05058||piece:36|Hot Wings|KFC PL||320,19.44,13.89,0.5,,20.56,3.8,2.43|about=7
ff-kfc-pl-hot-spicy-strips|s05058||piece:37|Hot & Spicy Strips|KFC PL||288,20.54,9.9,0.4,,19,3.3,4.15|about=7
ff-kfc-pl-hot-spicy-bites|s05058||portion:90|Hot & Spicy Bites|KFC PL||330,18,16,0.3,,22,3.1,1.78|about=7
ff-kfc-pl-kurczak-kentucky-nozka|s05058||piece:69|Kurczak Kentucky, nóżka|KFC PL||246,22,8.8,0.5,,14,2.6,2.05|about=7
ff-kfc-pl-kurczak-kentucky-udko|s05058||piece:111|Kurczak Kentucky, udko|KFC PL||248.6,20.72,5.77,0.36,,15.32,3.6,1.45|about=7
ff-kfc-pl-kurczak-kentucky-piers|s05058||piece:100|Kurczak Kentucky, pierś|KFC PL||236,27,7.3,1,,11,2,1.35|about=7
ff-kfc-pl-kurczak-kentucky-zebro|s05058||piece:150|Kurczak Kentucky, żebro|KFC PL||206.7,26.67,5.07,0.47,,9.33,1.67,1.247|about=7
ff-kfc-pl-kurczak-kentucky-skrzydlo|s05058||piece:65|Kurczak Kentucky, skrzydło|KFC PL||291,24,11.08,0.5,,17,3.1,1.7|about=7
ff-kfc-pl-kurczak-hot-spicy-nozka|s05058||piece:89|Kurczak Hot & Spicy, nóżka|KFC PL||231,21,6.8,0.5,,13,2.5,1.9|about=7
ff-kfc-pl-kurczak-hot-spicy-udko|s05058||piece:139|Kurczak Hot & Spicy, udko|KFC PL||285.6,17.99,8.6,0.43,,20,4.1,1.626|about=7
ff-kfc-pl-kurczak-hot-spicy-piers|s05058||piece:126|Kurczak Hot & Spicy, pierś|KFC PL||239.7,23.81,6.9,0.48,,13,2.3,1.849|about=7
ff-kfc-pl-kurczak-hot-spicy-zebro|s05058||piece:203|Kurczak Hot & Spicy, żebro|KFC PL||229.6,17.73,12.81,0.49,,12,2.22,1.631|about=7
ff-kfc-pl-kurczak-hot-spicy-skrzydelko|s05058||piece:74|Kurczak Hot & Spicy, skrzydełko|KFC PL||315,22,9.3,0.4,,21,4,2.38|about=7
ff-kfc-pl-ryz-i-strips-sweet-chilli|=dish||standard:260,grande:330|Ryż i strips sweet chilli|KFC PL||268.1,7.3,46.15,5,,6,0.69,1.181|about=7
ff-kfc-pl-ryz-i-strips-teriyaki|=dish||standard:260,grande:330|Ryż i strips teriyaki|KFC PL||183.1,5.2,28.08,6.5,,5.9,0.81,1.48|about=7
ff-kfc-pl-bites-sweet-chilli|s05058||standard:182,grande:307|Bites sweet chilli|KFC PL||308.2,14.84,20.33,5.71,,18.68,2.69,1.6|about=7
ff-kfc-pl-bites-teriyaki|s05058||standard:180,grande:307|Bites teriyaki|KFC PL||315,15.56,21.67,6.72,,18.89,2.72,2.2|about=7
ff-kfc-pl-poke-bowl-california-sun-ryz-i-stripsy|=dish||portion:362|Poke Bowl California Sun, ryż i stripsy|KFC PL||132,5,16.02,1.35,,5.7,0.94,0.63|about=7
ff-kfc-pl-poke-bowl-california-sun-ryz-i-halloumi|=dish||portion:372|Poke Bowl California Sun, ryż i halloumi|KFC PL||109.9,6.3,12.9,4.17,,4.2,2.42,0.651|about=7
ff-kfc-pl-poke-bowl-california-sun-salata-i-stripsy|=dish||portion:282|Poke Bowl California Sun, sałata i stripsy|KFC PL||123,6.2,12.06,5,,6.2,1.21,0.851|about=7
ff-kfc-pl-poke-bowl-california-sun-salata-i-halloumi|=dish||portion:292|Poke Bowl California Sun, sałata i halloumi|KFC PL||94.9,4.1,9.3,6.3,,5.2,2.84,0.829|about=7
ff-kfc-pl-poke-bowl-sweetest-chilli-ryz-i-stripsy|=dish||portion:332|Poke Bowl Sweetest Chilli, ryż i stripsy|KFC PL||131,6.9,15.66,1.05,,4.8,0.72,0.449|about=7
ff-kfc-pl-poke-bowl-sweetest-chilli-ryz-i-halloumi|=dish||portion:342|Poke Bowl Sweetest Chilli, ryż i halloumi|KFC PL||119,6,14.62,1.58,,4.6,2.95,0.48|about=7
ff-kfc-pl-poke-bowl-sweetest-chilli-salata-i-stripsy|=dish||portion:252|Poke Bowl Sweetest Chilli, sałata i stripsy|KFC PL||125,8.6,7.9,1.87,,6.9,1.03,0.631|about=7
ff-kfc-pl-poke-bowl-sweetest-chilli-salata-i-halloumi|=dish||portion:262|Poke Bowl Sweetest Chilli, sałata i halloumi|KFC PL||109.2,6.87,6.6,2.29,,6.3,4.2,0.531|about=7
ff-kfc-pl-cezar-poke|=dish||portion:240|Cezar Poke|KFC PL||290,12.92,10,0.79,,22.08,5,1.279|about=7
ff-kfc-pl-qurrito-sniadaniowe|=dish||piece:220|Qurrito śniadaniowe|KFC PL||249.1,13.64,11.36,0,,15.91,6.7,0.618|about=7
ff-kfc-pl-tost-z-jajkiem-i-serem|=dish||piece:150|Tost z jajkiem i serem|KFC PL||245.3,11.33,20.67,1.27,,13.33,3.87,0.76|about=7
ff-kfc-pl-podwojny-tost-z-jajkiem-serem-i-bekonem|=dish||piece:300|Podwójny tost z jajkiem, serem i bekonem|KFC PL||246,11.67,18.33,1.2,,13.67,4.3,0.77|about=7
ff-kfc-pl-brioszka-sniadaniowa|=dish||piece:250|Brioszka śniadaniowa|KFC PL||272,12,27.2,3.72,,13.2,1.6,1.132|about=7
ff-kfc-pl-bajgiel-sniadaniowy|=dish||piece:240|Bajgiel śniadaniowy|KFC PL||265.8,12.08,29.17,2.83,,10.83,2.21,0.871|about=7
ff-kfc-pl-frytki|c4032||regular:80,large:115,bucket:240|Frytki|KFC PL||252,3.6,37,0.3,,10,0.9,0.64|about=7
ff-kfc-pl-kentucky-gold-fries|c4032||portion:155|Kentucky Gold Fries|KFC PL||305.2,4,32.26,4.77,,16.77,2.77,0.703|about=7
ff-kfc-pl-krazki-cebulowe|s11296||portion of 6:60,piece:10,portion of 3:30|Krążki cebulowe|KFC PL||320,5.1,42,4.6,,15,6.3,0.7|about=7
ff-kfc-pl-cheezy-patty|=dish||piece:90|Cheezy Patty|KFC PL||349,6.7,28,3.7,,23,11,1.8|about=7
ff-kfc-pl-coleslaw|c26259||portion:140|Coleslaw|KFC PL||105,1.5,10.71,4.93,,7.14,0.5,0.307|about=7
ff-kfc-pl-kukurydza-z-maslem|c20049||piece:125|Kukurydza z masłem|KFC PL||134.4,3.7,24.8,2.4,,1.6,0.72,0.248|about=7
ff-kfc-pl-sos-kentucky-gold|=sauce||tub:25|Sos Kentucky Gold|KFC PL||430,0.7,26,21,,36,2.6,1.8|about=7
ff-kfc-pl-sos-majonezowo-czosnkowy|c11168||tub:25|Sos majonezowo-czosnkowy|KFC PL||432,2.4,8,5.1,,43,3.4,1.5|about=7
ff-kfc-pl-sos-majonezowy|=sauce||tub:25|Sos majonezowy|KFC PL||435,1.1,7,4.4,,45,3.5,1.5|about=7
ff-kfc-pl-sos-bbq|c11100||tub:25|Sos BBQ|KFC PL||102,1.5,23,21,,0,0.1,2.1|about=7
ff-kfc-pl-sos-sweet-chili|=sauce||tub:25|Sos sweet chili|KFC PL||172,0.5,42,33,,1,0.1,0.8|about=7
ff-kfc-pl-sos-mango-bango|=sauce||tub:25|Sos Mango Bango|KFC PL||134,0.5,33,30,,0,0.1,1.3|about=7
ff-kfc-pl-sos-wasabi-mayo|=sauce||tub:20|Sos wasabi mayo|KFC PL||461,0.9,9,6.8,,47,3.6,2|about=7
ff-kfc-pl-sos-extra-spicy|=sauce||tub:25|Sos extra spicy|KFC PL||91,1.4,20,15,,0,0.1,2.5|about=7
ff-kfc-pl-ketchup|c11008||sachet:12|Ketchup|KFC PL||123,1.2,28,26,,0,0.1,1.7|about=7
ff-kfc-pl-pancakes-bez-sosu|s18293||portion:180|Pancakes bez sosu|KFC PL||386.1,5.06,40,16.11,,22.22,10,2.3|about=7
ff-kfc-pl-pancakes-z-sosem-czekoladowym-2-szt|=sweet||portion:130|Pancakes z sosem czekoladowym, 2 szt.|KFC PL||356.2,4.85,38.46,23.85,,19.54,3.38,1.062|about=7
ff-kfc-pl-pancakes-z-sosem-czekoladowym-3-szt|=sweet||portion:180|Pancakes z sosem czekoladowym, 3 szt.|KFC PL||496.1,6.83,52.22,30,,27.78,4.22,1.439|about=7
ff-kfc-pl-churros-bez-sosu|=sweet||portion:40|Churros bez sosu|KFC PL||330,6.6,45,8,,13,1.4,1.34|about=7
ff-kfc-pl-shake-waniliowy|=sweet||medium:270,small:180,large:400|Shake waniliowy|KFC PL||120,3.11,20,15.93,,3.52,2.52,0.13|about=7
ff-kfc-pl-shake-truskawka|=sweet||medium:270,small:180,large:410|Shake truskawka|KFC PL||130,2.81,24.07,18.89,,2.81,1.89,0.13|about=7
ff-kfc-pl-shake-czekolada|=sweet||medium:265,small:180,large:410|Shake czekolada|KFC PL||181.1,3.62,28.68,19.25,,5.8,4.2,0.151|about=7
ff-kfc-pl-shake-krowka|=sweet||medium:265,small:180,large:410|Shake krówka|KFC PL||155.1,2.87,27.92,24.53,,3.6,2.6,0.151|about=7
ff-kfc-pl-shake-maslo-orzechowe|=sweet||medium:245,small:180,large:390|Shake masło orzechowe|KFC PL||173.1,6.9,17.55,17.55,,8.4,3.18,0.192|about=7
ff-kfc-pl-shake-coffee-frappe|=sweet||medium:265,small:180,large:410|Shake coffee frappe|KFC PL||101.9,3.09,15.47,15.09,,3.1,2.11,0.121|about=7
ff-kfc-pl-lody-w-wafelku|=sweet||piece:74|Lody w wafelku|KFC PL||379,8.9,58,35,,12.3,7.9,0.1|about=7
ff-kfc-pl-creamies-krowka|c39515||cup:150|Creamies krówka|KFC PL||188,3.6,27.33,24,,7.5,4.4,0.02|about=7
ff-kfc-pl-creamies-czekolada|c39515||cup:150|Creamies czekolada|KFC PL||184,3.73,26,23.33,,7.2,4.2,0.033|about=7
ff-kfc-pl-ice-cream-deluxe-czekolada|c39515||small:101,large:294|Ice Cream Deluxe czekolada|KFC PL||210.9,2.6,29.7,25.74,,8.4,7.03,0.059|about=7
ff-kfc-pl-ice-cream-deluxe-truskawka|c39515||small:101,large:294|Ice Cream Deluxe truskawka|KFC PL||204,2.6,29.7,26.73,,8.2,7.03,0.079|about=7
ff-kfc-pl-ice-cream-deluxe-karmel|c39515||small:95,large:294|Ice Cream Deluxe karmel|KFC PL||241,3.2,32,27,,11,7.4,0.17|about=7
ff-kfc-pl-iced-latte|c18151|m|cup:300|Iced latte|KFC PL||37,2.33,3.5,3.4,,1.67,1,0.07|about=7
`,
  'bk-nl': `
ff-burger-king-nl-whopper|c25414||piece:282|Whopper|Burger King NL||219.8,10.6,17.94,4.79,0.92,11.6,3.3,|about=5
ff-burger-king-nl-double-whopper|c25415||piece:362|Double Whopper|Burger King NL||234.7,13.9,14.01,3.76,0.72,13.56,4.7,|about=5
ff-burger-king-nl-whopper-jr|c25414||piece:160|Whopper Jr.|Burger King NL||232.6,11.25,20.69,4.88,1.25,11.56,3.38,|about=5
ff-burger-king-nl-big-king|c25415||piece:217|Big King|Burger King NL||280.7,16.04,15.99,4.06,0.83,16.77,6.59,|about=5
ff-burger-king-nl-big-king-xxl|c25415||piece:374|Big King XXL|Burger King NL||265.6,15.88,13.56,3.56,0.53,16.26,6.74,|about=5
ff-burger-king-nl-hamburger|c25413||piece:120|Hamburger|Burger King NL||249,14.42,26.08,5.33,1.25,9.39,4,|about=5
ff-burger-king-nl-cheeseburger|c25414||piece:134|Cheeseburger|Burger King NL||261.6,15,23.96,5.45,1.19,11.64,5.22,|about=5
ff-burger-king-nl-double-cheeseburger|c25415||piece:184|Double Cheeseburger|Burger King NL||285.4,18.75,17.66,4.18,0.87,15.38,7.39,|about=5
ff-burger-king-nl-double-cheeseburger-xxl|c25415||piece:269|Double Cheeseburger XXL|Burger King NL||300,20.26,17.77,4.35,0.63,16.32,7.51,|about=5
ff-burger-king-nl-double-cheese-king|c25415||piece:336|Double Cheese King|Burger King NL||290.2,19.49,14.26,3.24,0.42,17.15,8.45,|about=5
ff-burger-king-nl-double-bacon-king|c25415||piece:355|Double Bacon King|Burger King NL||300.2,18.37,14.17,3.83,0.45,18.76,7.63,|about=5
ff-burger-king-nl-brutal-bacon|c25414||piece:307|Brutal Bacon|Burger King NL||284.9,12.9,17.07,3.71,0.65,18.19,5.99,|about=5
ff-burger-king-nl-x-tra-long-chili-cheese|c25415||piece:276|X-tra Long Chili Cheese|Burger King NL||289.7,17.5,15.58,2.9,0.94,17.25,6.96,|about=5
ff-burger-king-nl-freakingdel|=dish||piece:184|Freakingdel|Burger King NL||260.2,10.76,20.54,4.46,2.12,14.52,3.64,|about=5
ff-burger-king-nl-chicken-burger|c25502||piece:135|Chicken Burger|Burger King NL||286.2,8.3,31.56,4,1.63,13.73,3.04,|about=5
ff-burger-king-nl-crispy-chicken|c25502||piece:184|Crispy Chicken|Burger King NL||276.7,9.4,24.29,3.64,1.41,15.6,3.1,|about=5
ff-burger-king-nl-long-chicken|c25502||piece:214|Long Chicken|Burger King NL||277.7,10.56,25.65,3.18,1.26,14.63,1.4,|about=5
ff-burger-king-nl-crunchy-chicken-deluxe|c25502||piece:242|Crunchy Chicken Deluxe|Burger King NL||254.9,10.08,26.4,4.13,1.12,11.78,1.03,|about=5
ff-burger-king-nl-brutal-bacon-chicken|c25502||piece:314|Brutal Bacon Chicken|Burger King NL||275.2,11.18,21.85,3.69,0.92,15.69,3.76,|about=5
ff-burger-king-nl-chicken-nuggets|c36027||portion of 9:180,piece:20,portion of 6:120|Chicken Nuggets|Burger King NL||232.8,13.28,19.17,0.78,1.17,11.22,0.94,|about=5
ff-burger-king-nl-chicken-tenders|c36027||portion of 5:240,piece:48,portion of 3:144|Chicken Tenders|Burger King NL||254,17.21,17.71,0.29,1.29,12.42,1.21,|about=5
ff-burger-king-nl-chili-cheese-nuggets|=dish||portion of 9:180,piece:20,portion of 6:120|Chili Cheese Nuggets|Burger King NL||271.2,7.94,25.17,0.83,1.72,15.06,6.5,|about=5
ff-burger-king-nl-veggie-whopper|=dish||piece:281|Veggie Whopper|Burger King NL||204.6,9.54,18.79,5.05,3.42,9.54,1.67,|about=5
ff-burger-king-nl-veggie-cheeseburger|=dish||piece:124|Veggie Cheeseburger|Burger King NL||237.2,12.74,27.1,6.21,3.15,8.15,2.98,|about=5
ff-burger-king-nl-veggie-long-chicken|=dish||piece:214|Veggie Long Chicken|Burger King NL||271.9,7.9,26.17,3.41,3.74,14.3,1.31,|about=5
ff-burger-king-nl-veggie-chicken-nuggets|=dish||portion of 9:180,piece:20,portion of 6:120|Veggie Chicken Nuggets|Burger King NL||202.5,6.56,17.89,0.72,4.33,10.72,0.72,|about=5
`,
  'bk-pl': `
ff-burger-king-pl-whopper|c25413||piece:282|Whopper|Burger King PL||222,9.57,18.79,4.9,,12.41,3.5,0.993|about=11
ff-burger-king-pl-double-whopper|c25413||piece:362|Double Whopper|Burger King PL||239,12.43,14.64,3.8,,14.92,5.2,0.801|about=11
ff-burger-king-pl-whopper-junior|c25413||piece:141|Whopper Junior|Burger King PL||221.3,9.6,19.86,4.89,,11.35,2.62,0.922|about=11
ff-burger-king-pl-bacon-cheese-whopper|c25414||piece:318|Bacon & Cheese Whopper|Burger King PL||238.1,11.01,16.98,4.5,,14.15,5,1.289|about=11
ff-burger-king-pl-double-bacon-cheese-whopper|c25415||piece:401|Double Bacon & Cheese Whopper|Burger King PL||252.1,13.47,13.47,3.6,,16.21,6.2,1.097|about=11
ff-burger-king-pl-big-king|c25415||piece:187|Big King|Burger King PL||271.1,14.44,15.51,4.12,,16.58,6,1.283|about=11
ff-burger-king-pl-big-king-xxl|c25415||piece:374|Big King XXL|Burger King PL||269,14.44,13.9,3.5,,17.38,7.3,1.31|about=11
ff-burger-king-pl-hamburger|c25413||piece:103|Hamburger|Burger King PL||242.7,12.62,25.24,5.92,,9.71,3.2,1.068|about=11
ff-burger-king-pl-cheeseburger|c25414||piece:115|Cheeseburger|Burger King PL||254.5,13.91,22.61,5.65,,11.3,4.7,1.391|about=12
ff-burger-king-pl-double-cheeseburger|c25415||piece:159|Double Cheeseburger|Burger King PL||269.8,16.35,16.98,4.34,,15.09,6.6,1.384|about=11
ff-burger-king-pl-chili-cheese-burger|c25414||piece:109|Chili Cheese Burger|Burger King PL||304.6,11.01,27.52,6.15,,16.51,3.67,1.101|about=11
ff-burger-king-pl-steakhouse|c25414||piece:291|Steakhouse|Burger King PL||292.4,12.37,19.59,4.6,,18.56,7.7,1.203|about=11
ff-burger-king-pl-double-steakhouse|c25415||piece:371|Double Steakhouse|Burger King PL||294.6,14.56,15.36,3.6,,19.68,8.4,0.997|about=11
ff-burger-king-pl-bacon-king|c25415||piece:242|Bacon King|Burger King PL||312,14.88,21.07,5.2,,19.01,6.7,1.612|about=11
ff-burger-king-pl-bacon-king-jr|c25414||piece:128|Bacon King Jr.|Burger King PL||310.2,14.84,21.09,5.63,,17.97,5.7,1.563|about=11
ff-burger-king-pl-ranch-burger|c25414||piece:130|Ranch Burger|Burger King PL||283.1,13.08,28.46,6.5,,13.08,5.54,1.231|about=11
ff-burger-king-pl-lord-pepper|c25414||piece:299|Lord Pepper|Burger King PL||277.3,13.71,16.05,3.08,,17.73,6.5,0.936|about=11
ff-burger-king-pl-lord-pepper-chicken|c25502||piece:307|Lord Pepper Chicken|Burger King PL||260.9,11.73,20.85,3.16,,14.98,3.7,1.368|about=11
ff-burger-king-pl-cheester-beef-king|c25414||piece:320|Cheester Beef King|Burger King PL||306.3,14.37,19.06,2.59,,19.69,5.7,1.063|about=11
ff-burger-king-pl-cheester-beef-king-double|c25415||piece:420|Cheester Beef King Double|Burger King PL||300,16.67,14.52,1.9,,20,6.5,0.81|about=11
ff-burger-king-pl-cheester-king-chicken|c25502||piece:325|Cheester King Chicken|Burger King PL||291.1,12.62,23.38,2.68,,16.31,3.2,1.477|about=11
ff-burger-king-pl-cheester-king-chicken-double|c25502||piece:430|Cheester King Chicken Double|Burger King PL||277,13.95,21.16,2.09,,13.95,2.6,1.395|about=11
ff-burger-king-pl-loaded-chili-cheese|c25414||piece:270|Loaded Chili Cheese|Burger King PL||265.2,12,22.59,4.6,,14.07,6.4,1.37|about=11
ff-burger-king-pl-loaded-chili-cheese-jr|c25414||piece:192|Loaded Chili Cheese Jr|Burger King PL||266.1,13.02,21.35,5.7,,13.54,5.5,1.302|about=11
ff-burger-king-pl-loaded-chili-cheese-wrap|=dish||piece:262|Loaded Chili Cheese Wrap|Burger King PL||279,12.21,21.76,3.4,,14.89,6.9,1.45|about=11
ff-burger-king-pl-loaded-chicken|c25502||piece:272|Loaded Chicken|Burger King PL||264,9.93,26.84,3.35,,12.5,3.27,1.875|about=11
ff-burger-king-pl-loaded-chicken-jr|c25502||piece:196|Loaded Chicken Jr|Burger King PL||278.1,9.4,26.02,3.42,,14.29,4.59,1.48|about=11
ff-burger-king-pl-loaded-chicken-wrap|c25647||piece:264|Loaded Chicken Wrap|Burger King PL||278,10.23,26.14,2.12,,14.02,3.64,1.97|about=11
ff-burger-king-pl-crispy-chicken|c25502||piece:170|Crispy Chicken|Burger King PL||274.1,9.3,22.35,3.59,,15.88,3,1.176|about=11
ff-burger-king-pl-long-chicken|c25502||piece:214|Long Chicken|Burger King PL||278.5,10.28,24.77,2.9,,14.95,1.59,1.402|about=11
ff-burger-king-pl-long-chicken-bacon-cheese|c25502||piece:254|Long Chicken Bacon Cheese|Burger King PL||292.9,12.6,20.87,2.76,,16.93,3.8,1.811|about=11
ff-burger-king-pl-chicken-burger|c25502||piece:127|Chicken Burger|Burger King PL||281.9,8.4,28.35,4.17,,14.17,2.91,1.181|about=11
ff-burger-king-pl-krispper-tender-classic-burger|c25502||piece:193|Krispper Tender Classic Burger|Burger King PL||276.2,12.44,22.28,3.11,,14.51,2.23,1.71|about=11
ff-burger-king-pl-krispper-tender-bbq-burger|c25502||piece:202|Krispper Tender BBQ Burger|Burger King PL||304,13.86,25.25,4.6,,15.84,4.11,1.931|about=11
ff-burger-king-pl-krispper-tender-spicy-burger|c25502||piece:199|Krispper Tender Spicy Burger|Burger King PL||258.8,12.06,22.11,3.52,,13.07,2.16,1.709|about=11
ff-burger-king-pl-krispper-tenders|s05058||portion of 3:144,piece:48,portion of 2:96,portion of 5:240,portion of 8:384|Krispper Tenders|Burger King PL||254.2,17.36,17.36,0.28,,12.5,1.18,2.014|about=11
ff-burger-king-pl-wrap-classic|c25647||piece:128|Wrap Classic|Burger King PL||270.3,8,27.34,2.11,,14.06,2.66,1.016|about=11
ff-burger-king-pl-wrap-spicy|c25647||piece:111|Wrap Spicy|Burger King PL||262.2,8.9,28.83,2.07,,11.71,1.62,1.171|about=11
ff-burger-king-pl-wrap-bbq|c25647||piece:126|Wrap BBQ|Burger King PL||207.1,8,26.98,3.49,,7.06,1.03,1.349|about=11
ff-burger-king-pl-plant-based-whopper|=dish||piece:281|Plant-Based Whopper|Burger King PL||200,8.5,18.51,5,,9.4,1.35,1.103|about=11
ff-burger-king-pl-plant-based-double-whopper|=dish||piece:326|Plant-Based Double Whopper|Burger King PL||207.1,10.9,15.95,4,,10.4,1.78,1.104|about=11
ff-burger-king-pl-plant-based-whopper-junior|=dish||piece:141|Plant-Based Whopper Junior|Burger King PL||204.3,8.3,20.57,5.11,,9.2,1.21,0.993|about=11
ff-burger-king-pl-plant-based-big-king|=dish||piece:194|Plant-Based Big King|Burger King PL||247.9,12.37,15.98,4.38,,13.92,3.92,1.495|about=11
ff-burger-king-pl-plant-based-big-king-xxl|=dish||piece:374|Plant-Based Big King XXL|Burger King PL||236.9,13.1,14.97,3.8,,13.1,4,1.524|about=11
ff-burger-king-pl-plant-based-long-chicken|=dish||piece:214|Plant-Based Long Chicken|Burger King PL||268.2,7.94,25.23,3.18,,14.02,1.21,1.355|about=11
ff-burger-king-pl-plant-based-hamburger|=dish||piece:103|Plant-Based Hamburger|Burger King PL||228.2,11.65,26.21,6.21,,6.89,1.26,1.262|about=11
ff-burger-king-pl-plant-based-cheeseburger|=dish||piece:118|Plant-Based Cheeseburger|Burger King PL||233.9,11.86,23.73,5.85,,9,3.05,1.61|about=11
ff-burger-king-pl-plant-based-double-cheeseburger|=dish||piece:159|Plant-Based Double Cheeseburger|Burger King PL||242.1,13.84,18.24,4.59,,10.69,4.21,1.572|about=11
ff-burger-king-pl-plant-based-wrap-classic|=dish||piece:128|Plant-Based Wrap Classic|Burger King PL||290.6,6.25,27.34,2.19,,16.41,2.66,0.938|about=11
ff-burger-king-pl-plant-based-nuggets|=dish||portion of 6:120,piece:20,portion of 4:80|Plant-Based Nuggets|Burger King PL||300,8.4,20,0.75,,19.17,1.5,1.333|about=11
ff-burger-king-pl-chicken-nuggets|c36027||portion of 6:120,piece:20,portion of 4:80,portion of 9:180,portion of 20:400|Chicken Nuggets|Burger King PL||238.3,13.33,18.33,0.67,,11.67,1.58,1.5|about=11
ff-burger-king-pl-chili-cheese-nuggets|=dish||portion of 6:120,piece:20,portion of 4:80,portion of 9:180|Chili Cheese Nuggets|Burger King PL||300.8,8,24.17,0.92,,18.33,7.33,1.917|about=11
ff-burger-king-pl-krazki-cebulowe|s11296||portion of 6:72,piece:12,portion of 4:48,portion of 9:108|Krążki cebulowe|Burger King PL||319,4,39,4.2,,16,7.5,1.1|about=11
ff-burger-king-pl-frytki|c4032||medium:116,small:74,large:180|Frytki|Burger King PL||237.1,3.45,31.9,0.17,,10.34,3.1,1.466|about=11
ff-burger-king-pl-prime-fries|c4032||portion:160|Prime Fries|Burger King PL||238.8,3.9,30,0.19,,11.25,1.19,2.188|about=11
ff-burger-king-pl-chili-cheese-loaded-fries|c4032||portion:172|Chili Cheese Loaded Fries|Burger King PL||308.7,3.3,28.49,2.91,,19.77,5.41,0.814|about=11
ff-burger-king-pl-cheese-dip|=sauce||tub:50|Cheese dip|Burger King PL||238,9.6,8.9,6.4,,18.2,13,2.8|about=11
ff-burger-king-pl-bbq-korean-dip|c11100||tub:50|BBQ Korean dip|Burger King PL||123,2.2,27,22,,0.6,0.1,2.7|about=11
ff-burger-king-pl-chipotle-dip|=sauce||tub:50|Chipotle dip|Burger King PL||603,1.1,9.6,5.1,,62,5.1,1.9|about=11
ff-burger-king-pl-pepper-yoghurt-dip|=sauce||tub:50|Pepper yoghurt dip|Burger King PL||338,0.6,7.1,3.8,,34,2.5,1.3|about=11
ff-burger-king-pl-horseradish-dip|=sauce||tub:50|Horseradish dip|Burger King PL||644,0.5,4.6,3.5,,69,5.6,2.1|about=11
ff-burger-king-pl-truffle-dip|=sauce||tub:50|Truffle dip|Burger King PL||549,0.1,8.9,5.8,,57,4.6,1.7|about=11
ff-burger-king-pl-churros-czekolada-10-szt|=sweet||portion:110|Churros czekolada, 10 szt.|Burger King PL||292.7,4.18,42.73,15.45,,10.91,2.27,0.81|about=11
ff-burger-king-pl-churros-truskawka-10-szt|=sweet||portion:110|Churros truskawka, 10 szt.|Burger King PL||279.1,3.73,43.64,16.36,,9.5,0.73,0.69|about=11
ff-burger-king-pl-churros-pistacja-10-szt|=sweet||portion:110|Churros pistacja, 10 szt.|Burger King PL||372.7,4.36,40.91,14.55,,20.91,2.09,0.75|about=11
ff-burger-king-pl-churros-karmel-10-szt|=sweet||portion:110|Churros karmel, 10 szt.|Burger King PL||303.6,3.64,49.09,22.73,,9.5,0.73,1.091|about=11
ff-burger-king-pl-fusion-oreo-czekolada|c39515||cup:170|Fusion Oreo czekolada|Burger King PL||187.6,2.35,31.76,24.71,,5.53,3.06,0.37|about=11
ff-burger-king-pl-fusion-oreo-karmel|c39515||cup:170|Fusion Oreo karmel|Burger King PL||192.4,2.12,34.71,27.65,,4.76,2.35,0.47|about=11
ff-burger-king-pl-fusion-oreo-pistacja|c39515||cup:170|Fusion Oreo pistacja|Burger King PL||222.4,2.41,31.18,24.12,,10,3,0.34|about=11
ff-burger-king-pl-fusion-oreo-truskawka|c39515||cup:170|Fusion Oreo truskawka|Burger King PL||197.6,2.29,34.12,25.29,,5.6,2.53,0.34|about=11
ff-burger-king-pl-fusion-kitkat-czekolada|c39515||cup:170|Fusion KitKat czekolada|Burger King PL||190,2.41,31.18,25.88,,6.1,4.12,0.3|about=11
ff-burger-king-pl-fusion-kitkat-karmel|c39515||cup:170|Fusion KitKat karmel|Burger King PL||194.7,2.18,34.12,29.41,,5.35,3.4,0.4|about=11
ff-burger-king-pl-fusion-kitkat-truskawka|c39515||cup:170|Fusion KitKat truskawka|Burger King PL||184.1,2.18,31.76,26.47,,5.35,3.41,0.25|about=11
ff-burger-king-pl-sundae-czekolada|c39515||cup:150|Sundae czekolada|Burger King PL||150,2,26.67,23.33,,3.73,2.73,0.32|about=11
ff-burger-king-pl-sundae-karmel|c39515||cup:150|Sundae karmel|Burger King PL||155.3,1.73,30,26.67,,2.87,2,0.43|about=11
ff-burger-king-pl-sundae-pistacja|c39515||cup:150|Sundae pistacja|Burger King PL||189.3,2.07,26,22.67,,8.5,2.67,0.29|about=11
ff-burger-king-pl-sundae-truskawka|c39515||cup:150|Sundae truskawka|Burger King PL||143.3,1.73,27.33,23.33,,2.87,2,0.26|about=11
ff-burger-king-pl-shake-czekoladowy|=sweet||large:355,small:176|Shake czekoladowy|Burger King PL||115.5,2.37,19.44,16.9,,3.2,2.17,0.24|about=11
ff-burger-king-pl-shake-karmelowy|=sweet||large:355,small:176|Shake karmelowy|Burger King PL||119.4,2.17,21.69,19.44,,2.51,1.61,0.33|about=11
ff-burger-king-pl-shake-pistacjowy|=sweet||large:355,small:176|Shake pistacjowy|Burger King PL||144.5,2.42,18.59,16.34,,6.7,2.11,0.22|about=11
ff-burger-king-pl-shake-truskawkowy|=sweet||large:355,small:176|Shake truskawkowy|Burger King PL||110.7,2.2,19.72,17.18,,2.51,1.61,0.2|about=11
`,
  'subway-nl': `
ff-subway-nl-sub-american-steakhouse-melt|=dish||15 cm:239,30 cm:478|Sub American Steakhouse Melt|Subway NL||178.7,8.8,18.83,3.64,2.22,6.8,3.64,0.711|about=13
ff-subway-nl-sub-b-l-t|=dish||15 cm:175,30 cm:350|Sub B.L.T.|Subway NL||176,7.7,25.14,4.69,2.23,4.51,1.83,0.857|about=13
ff-subway-nl-sub-bbq-pulled-pork|=dish||15 cm:183,30 cm:366|Sub BBQ Pulled Pork|Subway NL||189.6,13.7,22.95,4.54,1.53,4.15,1.75,0.874|about=13
ff-subway-nl-sub-chicken-nacho-ranch|c25476||15 cm:250,30 cm:500|Sub Chicken Nacho Ranch|Subway NL||206.8,10.4,21.2,3.08,1.72,8.4,1.88,0.76|about=13
ff-subway-nl-sub-chicken-filet|c25476||15 cm:208,30 cm:416|Sub Chicken Filet|Subway NL||150,11.06,18.75,3.56,1.39,3.13,1.25,0.721|about=13
ff-subway-nl-sub-chicken-fajita|c25476||15 cm:240,30 cm:480|Sub Chicken Fajita|Subway NL||155.8,10.42,24.58,7.3,2,1.54,0.63,2.625|about=13
ff-subway-nl-sub-chicken-teriyaki|c25476||15 cm:231,30 cm:462|Sub Chicken Teriyaki|Subway NL||133.8,9.2,20.35,4.29,1.69,1.47,0.65,0.779|about=13
ff-subway-nl-sub-ham|=dish||15 cm:199,30 cm:398|Sub Ham|Subway NL||143.2,8.1,22.11,4.07,2.11,2.06,0.85,0.704|about=13
ff-subway-nl-sub-italian-b-m-t|=dish||15 cm:221,30 cm:442|Sub Italian B.M.T.|Subway NL||187.3,9.3,20.36,3.57,1.86,7.3,2.76,1.176|about=13
ff-subway-nl-sub-kalkoenfilet|c25476||15 cm:168,30 cm:336|Sub Kalkoenfilet|Subway NL||145.8,5.95,25.6,4.46,2.26,1.61,0.77,0.536|about=13
ff-subway-nl-sub-pulled-chicken|c25476||15 cm:166,30 cm:332|Sub Pulled Chicken|Subway NL||161.4,12.05,22.29,3.13,1.51,2.47,0.18,0.64|about=13
ff-subway-nl-sub-spicy-italian|=dish||15 cm:205,30 cm:410|Sub Spicy Italian|Subway NL||208.8,8.5,21.46,3.71,1.85,9.4,3.56,1.317|about=13
ff-subway-nl-sub-spicy-steak-bacon-melt|=dish||15 cm:263,30 cm:526|Sub Spicy Steak & Bacon Melt|Subway NL||186.3,11.03,17.87,4.1,1.37,7.6,3.19,1.217|about=13
ff-subway-nl-sub-steak-cheese|=dish||15 cm:225,30 cm:450|Sub Steak & Cheese|Subway NL||155.6,9.5,21.78,4.8,1.87,3.16,1.73,0.756|about=13
ff-subway-nl-sub-subway-melt|=dish||15 cm:244,30 cm:488|Sub Subway Melt|Subway NL||157.8,10.66,18.44,3.61,1.68,4.2,2.01,1.025|about=13
ff-subway-nl-sub-tonijn|c25575||15 cm:231,30 cm:462|Sub Tonijn|Subway NL||163.6,8.5,19.48,3.64,1.65,5.5,0.91,0.736|about=13
ff-subway-nl-sub-vegan-patty|=dish||15 cm:242,30 cm:484|Sub Vegan Patty|Subway NL||159.1,8.2,21.07,4.01,3.22,4.05,1.2,0.702|about=13
ff-subway-nl-sub-vegan-supreme|=dish||15 cm:237,30 cm:474|Sub Vegan Supreme|Subway NL||172.2,5.4,24.89,3.46,3.63,4.9,1.05,0.717|about=13
ff-subway-nl-sub-veggie-delite|=dish||15 cm:157,30 cm:314|Sub Veggie Delite|Subway NL||149,5.03,27.39,4.78,2.42,1.59,0.76,0.51|about=13
ff-subway-nl-wrap-american-steakhouse-melt|=dish||piece:322|Wrap American Steakhouse Melt|Subway NL||191.3,9.6,15.84,2.05,2.33,9.2,4.2,0.87|about=14
ff-subway-nl-wrap-b-l-t|=dish||piece:206|Wrap B.L.T.|Subway NL||204.4,8.7,23.79,2.9,2.23,7.8,2.33,1.262|about=14
ff-subway-nl-wrap-bbq-pulled-pork|=dish||piece:268|Wrap BBQ Pulled Pork|Subway NL||200.7,14.2,22.01,3.66,1.83,4.9,1.9,1.1|about=14
ff-subway-nl-wrap-chicken-nacho-ranch|c25647||piece:331|Wrap Chicken Nacho Ranch|Subway NL||203.6,11.5,19.64,1.87,1.84,8.2,1.75,0.9|about=14
ff-subway-nl-wrap-chicken-filet|c25647||piece:283|Wrap Chicken Filet|Subway NL||156.5,12.01,18.37,2.37,1.66,3.25,0.92,0.954|about=14
ff-subway-nl-wrap-chicken-fajita|c25647||piece:282|Wrap Chicken Fajita|Subway NL||144,11.35,18.44,2.7,1.63,2.45,0.43,1.206|about=14
ff-subway-nl-wrap-chicken-teriyaki|c25647||piece:318|Wrap Chicken Teriyaki|Subway NL||133.6,10.38,16.98,2.92,1.42,2.23,0.38,1.226|about=14
ff-subway-nl-wrap-ham|=dish||piece:254|Wrap Ham|Subway NL||148,9.1,19.29,2.24,2.05,3.43,0.67,0.984|about=14
ff-subway-nl-wrap-italian-b-m-t|=dish||piece:298|Wrap Italian B.M.T.|Subway NL||212.4,10.74,16.78,1.81,1.7,11.07,3.5,1.644|about=14
ff-subway-nl-wrap-kalkoenfilet|=dish||piece:284|Wrap Kalkoenfilet|Subway NL||135.9,10.56,16.9,1.8,1.55,2.57,0.39,1.021|about=14
ff-subway-nl-wrap-pulled-chicken|c25647||piece:247|Wrap Pulled Chicken|Subway NL||172.1,12.96,19.84,1.5,1.74,3.93,0.57,0.891|about=14
ff-subway-nl-wrap-spicy-italian|=dish||piece:266|Wrap Spicy Italian|Subway NL||248.9,9.8,18.42,1.77,1.65,14.66,4.9,1.88|about=14
ff-subway-nl-wrap-spicy-steak-bacon-melt|=dish||piece:370|Wrap Spicy Steak & Bacon Melt|Subway NL||203.5,12.97,16.22,3.1,1.51,9.5,3.4,1.514|about=14
ff-subway-nl-wrap-steak-cheese|=dish||piece:286|Wrap Steak & Cheese|Subway NL||166.1,11.19,20.28,3.8,1.92,4.4,1.4,1.049|about=14
ff-subway-nl-wrap-subway-melt|=dish||piece:332|Wrap Subway Melt|Subway NL||160.5,12.35,15.36,2.05,1.54,5.3,1.78,1.295|about=14
ff-subway-nl-wrap-vegan-patty|=dish||piece:255|Wrap Vegan Patty|Subway NL||166.5,7.4,21.57,2.63,3.29,5.1,0.98,0.824|about=14
ff-subway-nl-wrap-vegan-supreme|=dish||piece:330|Wrap Vegan Supreme|Subway NL||188.5,5.15,23.94,1.79,4.2,7.1,1,0.909|about=14
ff-subway-nl-wrap-veggie-delite|=dish||piece:170|Wrap Veggie Delite|Subway NL||160.6,4.06,27.65,2.65,2.59,3.24,0.41,0.647|about=14
ff-subway-nl-salade-american-steakhouse-melt|=dish||portion:307|Salade American Steakhouse Melt|Subway NL||77.5,4.9,2.77,2.12,1.37,4.8,2.51,0.391|about=15
ff-subway-nl-salade-b-l-t|=dish||portion:234|Salade B.L.T.|Subway NL||35,2.01,2.91,2.39,1.15,1.54,0.51,0.214|about=15
ff-subway-nl-salade-bbq-pulled-pork|=dish||portion:226|Salade BBQ Pulled Pork|Subway NL||77.4,8.4,4.03,2.7,1.02,2.48,1.46,0.4|about=15
ff-subway-nl-salade-chicken-nacho-ranch|c25628||portion:265|Salade Chicken Nacho Ranch|Subway NL||148.7,7.5,7.17,1.92,1.25,9.4,2,0.604|about=15
ff-subway-nl-salade-chicken-filet|c25628||portion:203|Salade Chicken Filet|Subway NL||53.7,7.5,2.22,1.97,0.89,1.38,0.79,0.394|about=15
ff-subway-nl-salade-chicken-fajita|c25628||portion:281|Salade Chicken Fajita|Subway NL||39.9,5.2,3.06,2.42,1,0.6,0.14,0.463|about=15
ff-subway-nl-salade-chicken-teriyaki|c25628||portion:299|Salade Chicken Teriyaki|Subway NL||40.5,5.1,3.28,2.58,0.97,0.6,0.13,0.401|about=15
ff-subway-nl-salade-ham|=dish||portion:267|Salade Ham|Subway NL||36.3,3.8,2.77,2.21,1.16,0.94,0.22,0.337|about=15
ff-subway-nl-salade-italian-b-m-t|=dish||portion:289|Salade Italian B.M.T.|Subway NL||78.2,5.1,2.73,1.97,1.04,5.19,1.76,0.727|about=15
ff-subway-nl-salade-kalkoenfilet|=dish||portion:282|Salade Kalkoenfilet|Subway NL||36.2,4.7,2.45,1.99,0.96,0.64,0.14,0.39|about=15
ff-subway-nl-salade-pulled-chicken|c25628||portion:167|Salade Pulled Chicken|Subway NL||52.1,8.1,1.44,1.2,0.9,1.26,0.24,0.299|about=15
ff-subway-nl-salade-spicy-italian|=dish||portion:273|Salade Spicy Italian|Subway NL||87.9,4.2,2.75,1.98,0.99,6.5,2.31,0.769|about=15
ff-subway-nl-salade-spicy-steak-bacon-melt|=dish||portion:263|Salade Spicy Steak & Bacon Melt|Subway NL||112.9,8.8,4.18,2.74,0.95,6.8,2.74,0.951|about=15
ff-subway-nl-salade-steak-cheese|=dish||portion:294|Salade Steak & Cheese|Subway NL||55.4,5.3,4.1,2.93,1.09,1.87,0.99,0.374|about=15
ff-subway-nl-salade-subway-melt|=dish||portion:312|Salade Subway Melt|Subway NL||63.1,6.4,2.66,2.12,0.96,2.79,1.25,0.609|about=15
ff-subway-nl-salade-tonijn|=dish||portion:299|Salade Tonijn|Subway NL||63.5,4.5,2.74,2.07,0.9,3.7,0.4,0.368|about=15
ff-subway-nl-salade-vegan-patty|=dish||portion:325|Salade Vegan Patty|Subway NL||61.3,4.3,4.4,2.4,2.12,2.52,0.6,0.338|about=15
ff-subway-nl-salade-vegan-supreme|=dish||portion:232|Salade Vegan Supreme|Subway NL||85.8,2.63,8.6,1.81,2.84,4.01,0.56,0.431|about=15
ff-subway-nl-salade-veggie-delite|=dish||portion:225|Salade Veggie Delite|Subway NL||20.4,0.9,2.84,2.36,1.2,0.4,0.09,0.089|about=15
ff-subway-nl-tosti-ham-and-cheese|c25547||piece:150|Tosti Ham and Cheese|Subway NL||253.3,13.33,26,4.2,1.8,10.67,3.47,1.4|about=16
ff-subway-nl-tosti-chickngarlic|=dish||piece:228|Tosti Chick'n'Garlic|Subway NL||236.8,14.47,18.86,4.25,1.23,11.4,4.21,1.053|about=16
ff-subway-nl-tosti-grand-cheesesteak|=dish||piece:305|Tosti Grand Cheesesteak|Subway NL||270.8,8.85,17.7,5.3,1.3,18.03,3.8,1.246|about=16
ff-subway-nl-tosti-big-mama-mia|=dish||piece:277|Tosti Big Mama Mia|Subway NL||319.5,9.03,16.97,4.1,1.23,23.83,5.5,1.625|about=16
ff-subway-nl-breakfast-sub-ei-en-kaas|=dish||piece:158|Breakfast sub ei en kaas|Subway NL||223.4,10.76,27.22,4.11,2.22,8.5,2.78,1.139|about=16
ff-subway-nl-breakfast-sub-ham-ei-en-kaas|=dish||piece:186|Breakfast sub ham, ei en kaas|Subway NL||208.1,11.83,23.12,3.71,2.04,7.8,2.53,1.237|about=16
ff-subway-nl-breakfast-sub-bacon-ei-en-kaas|=dish||piece:167|Breakfast sub bacon, ei en kaas|Subway NL||233.5,11.98,25.75,4.13,2.16,9.6,3.23,1.317|about=16
ff-subway-nl-breakfast-sub-steak-ei-en-kaas|=dish||piece:193|Breakfast sub steak, ei en kaas|Subway NL||206.7,12.44,23.83,4.3,1.97,7.3,2.44,1.14|about=16
ff-subway-nl-kids-sub-ham|=dish||piece:133|Kids sub ham|Subway NL||142.9,8.1,21.8,4.06,2.11,2.11,0.83,0.752|about=16
ff-subway-nl-kids-sub-kalkoenfilet|c25476||piece:112|Kids sub kalkoenfilet|Subway NL||145.5,5.98,25.89,4.5,2.23,1.61,0.71,0.536|about=16
ff-subway-nl-kids-sub-veggie-delite|=dish||piece:105|Kids sub Veggie Delite|Subway NL||148.6,5.05,27.62,4.8,2.38,1.62,0.76,0.476|about=16
ff-subway-nl-to-go-chicken-and-bacon|c25476||piece:189|To go Chicken and Bacon|Subway NL||224.9,14.81,21.69,4.44,1.85,8.4,3.86,1.429|about=16
ff-subway-nl-to-go-chicken-teriyaki|c25476||piece:216|To go Chicken Teriyaki|Subway NL||196.3,14.81,17.59,4.31,3.01,6.6,2.64,0.972|about=16
ff-subway-nl-to-go-italian-bmt|=dish||piece:214|To go Italian BMT|Subway NL||274.3,14.02,22.43,3.3,1.78,14.49,6.3,1.682|about=16
ff-subway-nl-to-go-cheese-onion|=dish||piece:168|To go Cheese & Onion|Subway NL||257.1,11.31,25,4.94,2.08,13.1,5,1.131|about=16
ff-subway-nl-to-go-ham-cheese|=dish||piece:160|To go Ham & Cheese|Subway NL||224.4,12.5,24.38,3.81,2,8.6,3.1,1.25|about=16
ff-subway-nl-to-go-tuna-mayo|c25575||piece:196|To go Tuna Mayo|Subway NL||197.4,10.71,20.41,3.32,1.38,8.16,1.58,0.918|about=16
ff-subway-nl-chicken-triangles|c36027||portion:72|Chicken Triangles|Subway NL||236,16,20,0.7,0.97,9.9,1.2,1.3|about=16
ff-subway-nl-waffle-fries|c4032||portion:100|Waffle Fries|Subway NL||184,2.8,23,0.3,4,8.2,1.1,0.9|about=16
ff-subway-nl-cheesy-loaded-waffle-fries|=dish||portion:194|Cheesy Loaded Waffle Fries|Subway NL||207.2,8.2,17.53,4.18,2.42,11.34,5.1,1.495|about=16
ff-subway-nl-steak-loaded-waffle-fries|=dish||portion:250|Steak Loaded Waffle Fries|Subway NL||229.6,10,12.8,1.56,1.88,15.2,4.6,1.28|about=16
ff-subway-nl-fajita-chicken-loaded-waffle-fries|=dish||portion:250|Fajita Chicken Loaded Waffle Fries|Subway NL||212,11.2,12,1.68,1.8,12.8,4.4,1.52|about=16
ff-subway-nl-falafel-bites-met-dip|c25571||portion:118|Falafel Bites met dip|Subway NL||295.8,5.76,13.83,2.6,9.9,22.03,1.78,1.441|about=17
ff-subway-nl-coleslaw|c26259||regular:40,double:80|Coleslaw|Subway NL||150,1,6,5.3,2,13,1,0.575|about=16
ff-subway-nl-mac-cheese|=dish||portion:491|Mac & Cheese|Subway NL||194.7,8.7,13.85,0.88,1.14,11.41,5.2,0.672|about=16
ff-subway-nl-cheeseburger-mac-cheese|=dish||portion:580|Cheeseburger Mac & Cheese|Subway NL||180.7,9.4,12.24,1.14,1.28,10.17,5.3,0.776|about=16
ff-subway-nl-margherita-pizza-mac-cheese|=dish||portion:582|Margherita Pizza Mac & Cheese|Subway NL||198.6,9.6,12.89,1.29,1.05,12.03,5.9,0.739|about=16
ff-subway-nl-chicken-fajita-mac-cheese|=dish||portion:561|Chicken Fajita Mac & Cheese|Subway NL||174.5,9.8,12.66,1.27,1.1,9.2,4.6,0.945|about=16
ff-subway-nl-cheeseburger-mini-melt|c25414||piece:118|Cheeseburger Mini Melt|Subway NL||252.5,12.71,16.1,4.07,1.61,15.25,6.61,1.356|about=16
ff-subway-nl-bacon-cheeseburger-mini-melt|c25414||piece:127|Bacon Cheeseburger Mini Melt|Subway NL||263.8,14.17,15.75,4.02,1.6,16.54,6.93,1.496|about=16
ff-subway-nl-nacho-chicken-burger-mini-melt|c25502||piece:117|Nacho Chicken Burger Mini Melt|Subway NL||270.9,12,21.37,3.76,1.45,15.38,4.96,1.624|about=16
ff-subway-nl-margarita-pizza|c25404||pizza:380,half:190|Margarita Pizza|Subway NL||214.7,9.21,32.11,2.11,1.34,6.05,3.16,1.263|about=16
ff-subway-nl-pepperoni-pizza|c25462||pizza:376,half:188|Pepperoni Pizza|Subway NL||219.1,9.04,32.18,2.07,1.36,6.65,2.93,1.436|about=16
ff-subway-nl-chicken-pizza|=dish||pizza:408,half:204|Chicken Pizza|Subway NL||194.6,10.05,29.9,2.16,1.25,4.17,2.01,1.25|about=16
ff-subway-nl-veggie-pizza|c25404||pizza:410,half:205|Veggie Pizza|Subway NL||173.4,6.34,30.24,2.39,1.63,3.41,1.41,1.22|about=16
ff-subway-nl-chocolate-chunk-cookie|c24017||piece:45|Chocolate Chunk Cookie|Subway NL||480,5.1,63,37,2.2,22,11.56,0.6|about=16
ff-subway-nl-double-chocolate-chip-cookie|c24017||piece:45|Double Chocolate Chip Cookie|Subway NL||478,5.1,64,43,2.4,21.78,12.67,1.1|about=16
ff-subway-nl-milk-chocolate-and-coconut-cookie|c24017||piece:45|Milk Chocolate and Coconut Cookie|Subway NL||481,4.8,53,34,2.4,26,15.11,0.5|about=16
ff-subway-nl-white-chip-macadamia-nut-cookie|c24017||piece:45|White Chip Macadamia Nut Cookie|Subway NL||473,5.3,61,38,1.8,23,11.33,1.1|about=16
ff-subway-nl-chocolate-chip-rainbow-cookie|c24017||piece:45|Chocolate Chip Rainbow Cookie|Subway NL||478,5.11,63,38,2.8,22,11.33,0.6|about=16
ff-subway-nl-salted-caramel-brownie|c23032||piece:45|Salted Caramel Brownie|Subway NL||420,5.3,61.78,37.11,2.4,16.29,7.8,0.822|about=16
ff-subway-nl-oreo-cookie-cup|c24017||piece:64|Oreo Cookie Cup|Subway NL||498,3.9,59.06,37.97,2.5,27.03,13,0.6|about=16
ff-subway-nl-warm-mini-cookies|c24017||portion of 8:126,piece:15.8|Warm Mini Cookies|Subway NL||422.2,3.8,62.7,38.1,2.1,16.7,8.7,0.6|about=16
`,
  'febo': `
ff-febo-frikandel|=dish||piece:85|Frikandel|FEBO||201.6,8.7,9.2,,,14.3,6.1,1.6|about=6
ff-febo-rundvleeskroket|=dish||piece:85|Rundvleeskroket|FEBO||218.7,7.6,17.4,1.1,,13.1,4.5,1.4|about=6
ff-febo-kalfsvleeskroket|=dish||piece:85|Kalfsvleeskroket|FEBO||225.3,8.2,17.3,1.2,,13.4,5.1,1.4|about=6
ff-febo-kaassouffle|=dish||piece:85|Kaassoufflé|FEBO||296.2,8.4,30.7,1,,15.6,8.45,1.8|about=6
ff-febo-speciaaltje|=dish||piece:85|Speciaaltje|FEBO||228.9,9.5,13.6,1.9,,15,6.7,2|about=6
`,
};
