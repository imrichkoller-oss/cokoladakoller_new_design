// Automaticky migrovaný kompletný katalóg z cokoladakoller.sk (30 produktov)

export interface SeedCategory {
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  accent_color: string;
  sort_order: number;
}

export interface SeedProduct {
  sku: string;
  slug: string;
  name: string;
  short_description: string;
  description: string;
  ingredients: string;
  cocoa_percentage: string;
  weight_grams: number;
  price: number;
  category_slug: string;
  image_url: string;
  gallery: string[];
  in_stock: boolean;
  is_featured: boolean;
  is_gift_box: boolean;
  sort_order: number;
}

export const SEED_CATEGORIES: SeedCategory[] = [
  {
    slug: 'horka-cokolada',
    name: 'Horká čokoláda',
    subtitle: 'Intenzívnych min. 70 % kakaa & vanilka Bourbon Madagascar',
    description: 'Poctivá tmavá čokoláda s hlbokým kakaovým telom, jemným lomom a vyváženými tónmi ovocia, korenia či pražených orechov.',
    accent_color: '#4A2C1D',
    sort_order: 1,
  },
  {
    slug: 'mliecna-cokolada',
    name: 'Mliečna čokoláda',
    subtitle: 'Zamatových min. 36 % kakaa & smotanový základ',
    description: 'Harmonická mliečna čokoláda, ktorá sa pomaly rozplýva na jazyku a dokonale ladí s citrusmi, lyofilizovaným ovocím i orechmi.',
    accent_color: '#8B5A32',
    sort_order: 2,
  },
  {
    slug: 'biela-cokolada',
    name: 'Biela čokoláda',
    subtitle: 'Vysoký podiel kakaového masla & prírodná vanilka',
    description: 'Krémovo jemná biela čokoláda bez zbytočnej presladenosti, oživená sviežimi lyofilizovanými malinami, jahodami či chrumkavými orechmi.',
    accent_color: '#D8C3A5',
    sort_order: 3,
  },
];

export const SEED_PRODUCTS: SeedProduct[] = [
  {
    "sku": "033",
    "slug": "biela-cokolada-s-lyofilizovanym-ovocim",
    "name": "Biela čokoláda s lyofilizovanými jahodami, malinami, ríbezľami",
    "short_description": "Jemná biela čokoláda doplnená o mix lyofilizovaného ovocia, ktorý jej dodáva sviežu a mierne kyslastú chuť.",
    "description": "Jemná biela čokoláda doplnená o mix lyofilizovaného ovocia, ktorý jej dodáva sviežu a mierne kyslastú chuť. Jahody, maliny a ríbezle sa navzájom pekne dopĺňajú a vytvárajú vyvážený kontrast k sladkosti čokolády.\nV každom kúsku sa strieda sladké s ovocnou sviežosťou, takže nepôsobí ťažko ani presladene. Chuť je ľahká, trochu hravá a ideálna pre tých, ktorí majú radi ovocné kombinácie.\nSkvelá voľba na osvieženie počas dňa alebo ako drobná sladká radosť.\nHmotnosť: 100g",
    "ingredients": "cukor, sušené plnotučné mlieko, kakaové maslo, emulgátor ( sójový lecitín), prírodný výťažok z vanilky, lyofilizované jahody, maliny, ríbezle.",
    "cocoa_percentage": "kakaové maslo",
    "weight_grams": 100,
    "price": 6.2,
    "category_slug": "biela-cokolada",
    "image_url": "/images/products/biela-cokolada-s-lyofilizovanym-ovocim.jpg",
    "gallery": [
      "/images/products/biela-cokolada-s-lyofilizovanym-ovocim.jpg",
      "https://cokoladakoller.sk/wp-content/uploads/2020/03/biela_lyofilizovane_ovocie-1-scaled.jpg",
      "https://cokoladakoller.sk/wp-content/uploads/2020/03/biela_lyofilizovane_ovocie2.jpg"
    ],
    "in_stock": true,
    "is_featured": true,
    "is_gift_box": true,
    "sort_order": 1
  },
  {
    "sku": "027",
    "slug": "biela-cokolada-s-malinami",
    "name": "Biela čokoláda s lyofilizovanými malinami",
    "short_description": "Jemná biela čokoláda doplnená o kúsky lyofilizovaných malín, ktoré jej dodávajú príjemnú sviežosť a jemne kyslastý tón.",
    "description": "Jemná biela čokoláda doplnená o kúsky lyofilizovaných malín, ktoré jej dodávajú príjemnú sviežosť a jemne kyslastý tón. Práve táto kombinácia pekne vyvažuje sladkosť čokolády, takže nepôsobí ťažko.\nMaliny sa v chuti prirodzene presadzujú, no zároveň nechávajú vyniknúť aj krémovú jemnosť čokolády. Výsledok je jednoduchý, ale veľmi príjemný – sladký s ľahkým ovocným osviežením.\nIdeálna voľba pre tých, ktorí majú radi čisté, nekomplikované kombinácie chutí.\nHmotnosť: 100g",
    "ingredients": "cukor, sušené plnotučné mlieko, kakaové maslo, emulgátor ( sójový lecitín), prírodný výťažok z vanilky, lyofilizované maliny",
    "cocoa_percentage": "kakaové maslo",
    "weight_grams": 100,
    "price": 4.2,
    "category_slug": "biela-cokolada",
    "image_url": "/images/products/biela-cokolada-s-malinami.jpg",
    "gallery": [
      "/images/products/biela-cokolada-s-malinami.jpg",
      "https://cokoladakoller.sk/wp-content/uploads/2020/03/biela_maliny-scaled.jpg"
    ],
    "in_stock": true,
    "is_featured": true,
    "is_gift_box": false,
    "sort_order": 2
  },
  {
    "sku": "019",
    "slug": "mliecna-cokolada-s-mandlami",
    "name": "Mliečna čokoláda s mandľami",
    "short_description": "Jemná mliečna čokoláda doplnená o kúsky mandlí, ktoré jej dodávajú príjemnú chrumkavosť a jemne orieškovú chuť.",
    "description": "Jemná mliečna čokoláda doplnená o kúsky mandlí, ktoré jej dodávajú príjemnú chrumkavosť a jemne orieškovú chuť. Sladká, krémová čokoláda sa tu dobre dopĺňa s prirodzenou chuťou mandlí, vďaka čomu pôsobí vyvážene a nie príliš sladko.\nKaždé sústo je jednoduché, no príjemne pestré – raz viac vynikne čokoláda, inokedy mandle.\nDobrá voľba pre tých, ktorí majú radi klasické kombinácie bez zbytočných experimentov.\nHmotnosť: 100g",
    "ingredients": "cukor, kakao min. 36%, kakaové maslo, sušené mlieko, emulgátor (sójový lecitín), vanilkový extrakt, mandle. V krabičke.",
    "cocoa_percentage": "min. 36 % kakaa",
    "weight_grams": 100,
    "price": 4.0,
    "category_slug": "mliecna-cokolada",
    "image_url": "/images/products/mliecna-cokolada-s-mandlami.jpg",
    "gallery": [
      "/images/products/mliecna-cokolada-s-mandlami.jpg",
      "https://cokoladakoller.sk/wp-content/uploads/2020/03/mliecna_mandle.jpg"
    ],
    "in_stock": true,
    "is_featured": true,
    "is_gift_box": false,
    "sort_order": 3
  },
  {
    "sku": "004",
    "slug": "horka-cokolada-s-limetkou",
    "name": "Horká čokoláda s limetkou",
    "short_description": "Horká tabuľka čokolády s lyofilizovanou limetkou.",
    "description": "Charakteristická horká čokoláda, ktorej tmavý a zemitý základ nečakane prebúdza svieža stopa limetky. Kým čokoláda prináša intenzívny kakaový zážitok, limetka do celkového profilu vnáša ľahkosť a jemne kyslastý akcent, ktorý príjemne kontrastuje s horkosťou.\nChuťový zážitok začína plynulým rozplývaním tmavej textúry, ktorú vzápätí prežiari jasná citrusová aróma. Výsledok pôsobí veľmi moderne, čisto a v závere zanecháva osviežujúci dojazd.\nRafinovaná voľba pre milovníkov horkej čokolády, ktorí hľadajú netradičné spojenie a chuťovú dynamiku.\nHmotnosť: 100g",
    "ingredients": "kakaová hmota ( min. 70% kakaa), cukor, kakaový prášok so zníženým obsahom tuku, kakaové maslo, emulgátor (sójový lecitín a polyglycerol-polyricín-oleát), vanilkový extrakt Bourbon Madagascar, limetka.",
    "cocoa_percentage": "min. 70 % kakaa",
    "weight_grams": 100,
    "price": 3.9,
    "category_slug": "horka-cokolada",
    "image_url": "/images/products/horka-cokolada-s-limetkou.jpg",
    "gallery": [
      "/images/products/horka-cokolada-s-limetkou.jpg",
      "https://cokoladakoller.sk/wp-content/uploads/2020/03/horka_limetka.jpg"
    ],
    "in_stock": true,
    "is_featured": true,
    "is_gift_box": false,
    "sort_order": 4
  },
  {
    "sku": "013",
    "slug": "horka-cokolada-s-pomarancom",
    "name": "Horká čokoláda s pomarančovou kôrou",
    "short_description": "Charakteristická horká čokoláda, ktorej hĺbku zvýrazňujú kúsky kandizovanej pomarančovej kôry.",
    "description": "Charakteristická horká čokoláda, ktorej hĺbku zvýrazňujú kúsky kandizovanej pomarančovej kôry. Spojenie zemitého kakaa a sviežich citrusových tónov vytvára iskrivý kontrast, ktorý čokoládu príjemne odľahčuje a dodáva jej šťavnatý rozmer.\nKaždé sústo začína intenzívnou chuťou tmavej čokolády, ktorú vzápätí vystrieda aromatická stopa ovocia a jemne sladký, citrusový dojazd.\nElegantná voľba pre tých, ktorí v horkej čokoláde hľadajú osvieženie a rafinovanú hru chutí.\nHmotnosť: 100g",
    "ingredients": "kakaová hmota ( min. 70% kakaa), cukor, kakaový prášok so zníženým obsahom tuku, kakaové maslo, emulgátor (sójový lecitín a polyglycerol-polyricín-oleát), vanilkový extrakt Bourbon Madagascar, pomarančová kôra",
    "cocoa_percentage": "min. 70 % kakaa",
    "weight_grams": 100,
    "price": 3.9,
    "category_slug": "horka-cokolada",
    "image_url": "/images/products/horka-cokolada-s-pomarancom.jpg",
    "gallery": [
      "/images/products/horka-cokolada-s-pomarancom.jpg",
      "https://cokoladakoller.sk/wp-content/uploads/2020/03/horka_pomaranc.jpg"
    ],
    "in_stock": true,
    "is_featured": true,
    "is_gift_box": false,
    "sort_order": 5
  },
  {
    "sku": "005",
    "slug": "mliecna-cokolada-s-limetkou",
    "name": "Mliečna čokoláda s limetkou",
    "short_description": "Jemná mliečna čokoláda, ktorej sladký a krémový základ osviežuje jasný citrusový tón limetky.",
    "description": "Jemná mliečna čokoláda, ktorej sladký a krémový základ osviežuje jasný citrusový tón limetky. Kým čokoláda prináša známy pocit plnosti a hladkosti, limetka do celkového profilu vnáša ľahkosť a jemne kyslastý akcent, ktorý príjemne šteklí na jazyku.\nChuťový zážitok začína plynulým rozplývaním mliečnej textúry, ktorú vzápätí prežiari svieža aróma citrusov. Výsledok pôsobí veľmi moderne, čisto a nečakane ľahko.\nZaujímavá voľba pre tých, ktorí majú radi mliečnu klasiku, no hľadajú v nej niečo nové, svieže a povzbudzujúce.\nHmotnosť: 100g",
    "ingredients": "cukor, kakao min. 36%, kakaové maslo, sušené mlieko, emulgátor (sójový lecitín), vanilkový extrakt, limetka",
    "cocoa_percentage": "min. 36 % kakaa",
    "weight_grams": 100,
    "price": 3.9,
    "category_slug": "mliecna-cokolada",
    "image_url": "https://cokoladakoller.sk/wp-content/uploads/2020/03/mliecna_s_limetkou_2026.jpeg",
    "gallery": [
      "https://cokoladakoller.sk/wp-content/uploads/2020/03/mliecna_s_limetkou_2026.jpeg",
      "https://cokoladakoller.sk/wp-content/uploads/2020/03/mlilecna_limetka.jpg"
    ],
    "in_stock": true,
    "is_featured": true,
    "is_gift_box": false,
    "sort_order": 6
  },
  {
    "sku": "022",
    "slug": "biela-cokolada-s-brusnicami-mandlami-a-lieskovcami",
    "name": "Biela čokoláda s brusnicami, mandľami a lieskovými orieškami",
    "short_description": "Jemná biela čokoláda doplnená o sušené brusnice a kombináciu mandlí s lieskovými orieškami.",
    "description": "Jemná biela čokoláda doplnená o sušené brusnice a kombináciu mandlí s lieskovými orieškami. Sladkosť čokolády tu vyvažuje ľahko kyslastá chuť brusníc, ktorá jej dodáva sviežejší charakter.\nOrechy prinášajú príjemnú chrumkavosť a plnšiu chuť, takže každé sústo nepôsobí jednotvárne. Raz viac vynikne ovocie, inokedy oriešky, no všetko spolu prirodzene ladí.\nPríjemná kombinácia pre tých, ktorí majú radi sladšie čokolády doplnené o ovocný a orieškový kontrast.\nHmotnosť: 100g",
    "ingredients": "cukor, sušené plnotučné mlieko, kakaové maslo, emulgátor ( sójový lecitín), prírodný výťažok z vanilky, mandle, lieskové orechy, brusnice",
    "cocoa_percentage": "kakaové maslo",
    "weight_grams": 100,
    "price": 3.0,
    "category_slug": "biela-cokolada",
    "image_url": "/images/products/biela-cokolada-s-brusnicami-mandlami-a-lieskovcami.jpg",
    "gallery": [
      "/images/products/biela-cokolada-s-brusnicami-mandlami-a-lieskovcami.jpg",
      "https://cokoladakoller.sk/wp-content/uploads/2020/03/biela_brusnice_mandle_lieskovce-1-scaled.jpg"
    ],
    "in_stock": true,
    "is_featured": true,
    "is_gift_box": false,
    "sort_order": 7
  },
  {
    "sku": "024",
    "slug": "horka-cokolada-s-chilli",
    "name": "Horká čokoláda s CHILLI",
    "short_description": "Výrazná horká čokoláda s jemným štipľavým dozvukom chilli.",
    "description": "Výrazná horká čokoláda s jemným štipľavým dozvukom chilli. Na začiatku cítiť plnú, intenzívnu chuť čokolády, ktorú postupne doplní hrejivá pikantnosť.\nChilli nie je prehnané – len príjemne zvýrazní chuť a dodá čokoláde zaujímavý charakter. Vďaka tomu nepôsobí ostro, ale skôr netradične a trochu odvážne.\nIdeálna voľba pre tých, ktorí radi skúšajú nové kombinácie a chcú si klasickú horkú čokoládu vychutnať trochu inak.\nHmotnosť: 100g",
    "ingredients": "kakaová hmota ( min. 70% kakaa), cukor, kakaový prášok so zníženým obsahom tuku, kakaové maslo, emulgátor (sójový lecitín a polyglycerol-polyricín-oleát), vanilkový extrakt Bourbon Madagascar, drvené chilli.",
    "cocoa_percentage": "min. 70 % kakaa",
    "weight_grams": 100,
    "price": 3.0,
    "category_slug": "horka-cokolada",
    "image_url": "/images/products/horka-cokolada-s-chilli.jpg",
    "gallery": [
      "/images/products/horka-cokolada-s-chilli.jpg",
      "https://cokoladakoller.sk/wp-content/uploads/2020/03/horka_chilli-1-scaled.jpg"
    ],
    "in_stock": true,
    "is_featured": true,
    "is_gift_box": false,
    "sort_order": 8
  },
  {
    "sku": "031",
    "slug": "biela-cokolada-s-lyofilizovanymi-jahodami-a-orechmi",
    "name": "Biela čokoláda s lyofilizovanými jahodami, pekanovými orechami, mandľami",
    "short_description": "Jemná biela čokoláda doplnená o kúsky lyofilizovaných jahôd a mix orechov, ktorý jej dodáva zaujímavú chuť aj textúru.",
    "description": "Jemná biela čokoláda doplnená o kúsky lyofilizovaných jahôd a mix orechov, ktorý jej dodáva zaujímavú chuť aj textúru. Sladkosť čokolády pekne vyvažuje jemne kyslastý tón jahôd, zatiaľ čo pekany a mandle pridávajú príjemnú chrumkavosť.\nVýsledkom je kombinácia, ktorá nie je presladená a v každom kúsku ponúkne trochu niečo iné – raz viac ovocnú, inokedy viac orieškovú chuť.\nIdeálna ako malá odmena počas dňa alebo niečo dobré ku káve.\nHmotnosť: 100g",
    "ingredients": "cukor, sušené plnotučné mlieko, kakaové maslo, emulgátor ( sójový lecitín), prírodný výťažok z vanilky, lyofilizované jahody, pekanové orechy, mandle.",
    "cocoa_percentage": "kakaové maslo",
    "weight_grams": 100,
    "price": 6.2,
    "category_slug": "biela-cokolada",
    "image_url": "/images/products/biela-cokolada-s-lyofilizovanymi-jahodami-a-orechmi.jpg",
    "gallery": [
      "/images/products/biela-cokolada-s-lyofilizovanymi-jahodami-a-orechmi.jpg",
      "https://cokoladakoller.sk/wp-content/uploads/2020/03/biela_jahody_mandle_pek_orechy-1-scaled.jpg"
    ],
    "in_stock": true,
    "is_featured": false,
    "is_gift_box": true,
    "sort_order": 9
  },
  {
    "sku": "030",
    "slug": "horka-cokolada-s-lyofilizovanym-ovocim",
    "name": "Horká čokoláda s lyofilizovanými jahodami, malinami, ríbezlami",
    "short_description": "Horká čokoláda s lyofilizovaným ovocím v darčekovej krabičke",
    "description": "Intenzívna chuť horkej čokolády doplnená o svieži mix lyofilizovaného ovocia. Jahody, maliny a ríbezle prinášajú jemne kyslastý kontrast, ktorý pekne vyvažuje prirodzenú horkosť čokolády.\nVďaka tomu nepôsobí ťažko – práve naopak, jednotlivé chute sa postupne rozvíjajú a každé sústo je trochu iné. Raz viac čokoládové, inokedy výraznejšie ovocné.\nDobrá voľba pre tých, ktorí majú radi výraznejšie chute, ale nechcú sa vzdať ovocnej sviežosti.\nHmotnosť: 100g",
    "ingredients": "kakaová hmota ( min. 70% kakaa), cukor, kakaový prášok so zníženým obsahom tuku, kakaové maslo, emulgátor (sójový lecitín a polyglycerol-polyricín-oleát), vanilkový extrakt Bourbon Madagascar, lyofilizované jahody, maliny, ríbezle.",
    "cocoa_percentage": "min. 70 % kakaa",
    "weight_grams": 100,
    "price": 6.2,
    "category_slug": "horka-cokolada",
    "image_url": "/images/products/horka-cokolada-s-lyofilizovanym-ovocim.jpg",
    "gallery": [
      "/images/products/horka-cokolada-s-lyofilizovanym-ovocim.jpg",
      "https://cokoladakoller.sk/wp-content/uploads/2020/03/horka_lyofilizovane_ovocie1.jpg",
      "https://cokoladakoller.sk/wp-content/uploads/2020/03/horka_lyofilizovane_ovocie2.jpg"
    ],
    "in_stock": true,
    "is_featured": false,
    "is_gift_box": true,
    "sort_order": 10
  },
  {
    "sku": "029",
    "slug": "horka-cokolada-s-lyofilizovanymi-jahodami-a-orechmi",
    "name": "Horká čokoláda s lyofilizovanými jahodami, pekanovými orechami, mandľami",
    "short_description": "Horká čokoláda s lyofilizovanými jahodami a orechmi v darčekovej krabičke",
    "description": "Horká čokoláda s lyofilizovanými jahodami, pekanovými orechami, mandľami z ručnej výroby Čokoláda Koller — poctivá 70 % horká čokoláda v darčekovej krabičke s lyofilizovanými jahodami, pekanovými orechmi a chrumkavými mandľami.",
    "ingredients": "kakaová hmota ( min. 70% kakaa), cukor, kakaový prášok so zníženým obsahom tuku, kakaové maslo, emulgátor (sójový lecitín a polyglycerol-polyricín-oleát), vanilkový extrakt Bourbon Madagascar, lyofilizované jahody, pekanové orechy, mandle.",
    "cocoa_percentage": "min. 70 % kakaa",
    "weight_grams": 100,
    "price": 6.2,
    "category_slug": "horka-cokolada",
    "image_url": "/images/products/horka-cokolada-s-lyofilizovanymi-jahodami-a-orechmi.jpg",
    "gallery": [
      "/images/products/horka-cokolada-s-lyofilizovanymi-jahodami-a-orechmi.jpg",
      "https://cokoladakoller.sk/wp-content/uploads/2020/03/horka_jahody_orechy-scaled.jpg"
    ],
    "in_stock": true,
    "is_featured": false,
    "is_gift_box": true,
    "sort_order": 11
  },
  {
    "sku": "028",
    "slug": "mliecna-cokolada-s-lyofilizovanym-ovocim",
    "name": "Mliečna čokoláda s lyofilizovanými jahodami, malinami, ríbezľami",
    "short_description": "Mliečna čokoláda s lyofilizovaným v darčekovej krabičke",
    "description": "Jemná mliečna čokoláda doplnená o kúsky lyofilizovaného ovocia, ktoré jej dodávajú svieži a mierne kyslastý nádych. Jahody, maliny a ríbezle príjemne narúšajú sladkosť čokolády, takže výsledok nepôsobí ťažko ani presladene.\nChuť je vyvážená – krémová čokoláda sa strieda s ovocnými tónmi, ktoré ju oživia a dodajú jej ľahkosť. V každom kúsku je cítiť kombináciu sladkého a sviežeho.\nIdeálna voľba pre tých, ktorí majú radi klasickú mliečnu čokoládu, ale chcú v nej niečo navyše.\nHmotnosť: 100g",
    "ingredients": "cukor, kakao min. 36%, kakaové maslo, sušené mlieko, emulgátor (sójový lecitín), vanilkový extrakt, lyofilizované jahody, maliny, ríbezle.",
    "cocoa_percentage": "min. 36 % kakaa",
    "weight_grams": 100,
    "price": 6.2,
    "category_slug": "mliecna-cokolada",
    "image_url": "/images/products/mliecna-cokolada-s-lyofilizovanym-ovocim.jpg",
    "gallery": [
      "/images/products/mliecna-cokolada-s-lyofilizovanym-ovocim.jpg",
      "https://cokoladakoller.sk/wp-content/uploads/2020/03/mliecna_lyofilizovane_ovocie.jpg"
    ],
    "in_stock": true,
    "is_featured": false,
    "is_gift_box": true,
    "sort_order": 12
  },
  {
    "sku": "018",
    "slug": "mliecna-cokolada-s-lyofilizovanymi-jahodami-a-orechmi",
    "name": "Mliečna čokoláda s lyofilizovanými jahodami, pekanovými orechami, mandľami",
    "short_description": "Jemná mliečna čokoláda doplnená o kúsky lyofilizovaných jahôd a mix pekanových orechov s mandľami.",
    "description": "Jemná mliečna čokoláda doplnená o kúsky lyofilizovaných jahôd a mix pekanových orechov s mandľami. Sladká, krémová chuť čokolády sa tu prirodzene dopĺňa s jemne kyslastými jahodami, ktoré ju príjemne oživia.\nPekanové orechy pridávajú ľahko maslový tón, zatiaľ čo mandle sa postarajú o chrumkavosť a vyváženie celej kombinácie.\nVýsledok je pestrý, ale stále harmonický – sladký, ovocný aj jemne orieškový v jednom.\nIdeálny na chvíle, keď má človek chuť na niečo trochu zaujímavejšie.\nHmotnosť: 100g",
    "ingredients": "cukor, kakao min. 36%, kakaové maslo, sušené mlieko, emulgátor (sójový lecitín), vanilkový extrakt, lyofilizované jahody, mandle, pekanové orechy",
    "cocoa_percentage": "min. 36 % kakaa",
    "weight_grams": 100,
    "price": 6.2,
    "category_slug": "mliecna-cokolada",
    "image_url": "/images/products/mliecna-cokolada-s-lyofilizovanymi-jahodami-a-orechmi.jpg",
    "gallery": [
      "/images/products/mliecna-cokolada-s-lyofilizovanymi-jahodami-a-orechmi.jpg",
      "https://cokoladakoller.sk/wp-content/uploads/2020/03/mliecna_jahody_orechy-scaled.jpg"
    ],
    "in_stock": true,
    "is_featured": false,
    "is_gift_box": true,
    "sort_order": 13
  },
  {
    "sku": "025",
    "slug": "horka-cokolada-s-malinami-a-kesu",
    "name": "Horká čokoláda s lyofilizovanými malinami a kešu",
    "short_description": "Výrazná horká čokoláda doplnená o lyofilizované maliny a kúsky kešu orechov.",
    "description": "Výrazná horká čokoláda doplnená o lyofilizované maliny a kúsky kešu orechov. Horkosť čokolády sa tu pekne dopĺňa s jemne kyslastými malinami, zatiaľ čo kešu pridávajú mierne sladkastý, krémový tón.\nChuť je vyvážená a postupne sa rozvíja – najprv výrazná čokoláda, potom ovocná sviežosť a nakoniec jemná oriešková dochuť.\nZaujímavá kombinácia pre tých, ktorí majú radi kontrasty, ale zároveň chcú, aby všetko spolu prirodzene ladilo.\nHmotnosť: 100g",
    "ingredients": "kakaová hmota ( min. 70% kakaa), cukor, kakaový prášok so zníženým obsahom tuku, kakaové maslo, emulgátor (sójový lecitín a polyglycerol-polyricín-oleát), vanilkový extrakt Bourbon Madagascar, lyofilizované maliny a kešu",
    "cocoa_percentage": "min. 70 % kakaa",
    "weight_grams": 100,
    "price": 4.2,
    "category_slug": "horka-cokolada",
    "image_url": "/images/products/horka-cokolada-s-malinami-a-kesu.jpg",
    "gallery": [
      "/images/products/horka-cokolada-s-malinami-a-kesu.jpg",
      "https://cokoladakoller.sk/wp-content/uploads/2020/03/horka_maliny_kesu.jpg"
    ],
    "in_stock": true,
    "is_featured": false,
    "is_gift_box": false,
    "sort_order": 14
  },
  {
    "sku": "026",
    "slug": "mliecna-cokolada-s-malinami-a-kesu",
    "name": "Mliečna čokoláda s lyofilizovanými  malinami a kešu",
    "short_description": "Jemná mliečna čokoláda doplnená o lyofilizované maliny a kúsky kešu orechov.",
    "description": "Jemná mliečna čokoláda doplnená o lyofilizované maliny a kúsky kešu orechov. Sladká, krémová chuť čokolády sa tu prirodzene stretáva s jemne kyslastými malinami a mäkkou, mierne maslovou chuťou kešu.\nVýsledok je vyvážený – niečo medzi sladkým a sviežim, doplnený o príjemnú textúru, ktorá nie je príliš tvrdá ani výrazná.\nDobrá voľba pre tých, ktorí majú radi jemnejšie kombinácie s ovocným nádychom a nechcú nič príliš výrazné.\nHmotnosť: 100g",
    "ingredients": "cukor, kakao min. 36%, kakaové maslo, sušené mlieko, emulgátor (sójový lecitín), vanilkový extrakt, lyofilizované maliny a kešu",
    "cocoa_percentage": "min. 36 % kakaa",
    "weight_grams": 100,
    "price": 4.2,
    "category_slug": "mliecna-cokolada",
    "image_url": "/images/products/mliecna-cokolada-s-malinami-a-kesu.jpg",
    "gallery": [
      "/images/products/mliecna-cokolada-s-malinami-a-kesu.jpg",
      "https://cokoladakoller.sk/wp-content/uploads/2020/03/mliecna_maliny_kesu.jpg"
    ],
    "in_stock": true,
    "is_featured": false,
    "is_gift_box": false,
    "sort_order": 15
  },
  {
    "sku": "016",
    "slug": "biela-cokolada-s-lieskovymi-orechmi",
    "name": "Biela čokoláda s lieskovými orieškami",
    "short_description": "Jemná biela čokoláda doplnená o chrumkavé lieskové oriešky, ktoré jej dodávajú výraznejšiu chuť aj textúru.",
    "description": "Jemná biela čokoláda doplnená o chrumkavé lieskové oriešky, ktoré jej dodávajú výraznejšiu chuť aj textúru. Sladkosť čokolády sa tu prirodzene spája s typickou orieškovou arómou, vďaka čomu nepôsobí jednotvárne.\nV každom kúsku cítiť príjemnú kombináciu jemnosti a chrumkavosti, ktorá sa hodí či už ku káve, alebo len tak, keď má človek chuť na niečo sladké.\nJednoduchá klasika, ktorá nesklame.\nHmotnosť: 100g",
    "ingredients": "cukor, sušené plnotučné mlieko, kakaové maslo, emulgátor ( sójový lecitín), prírodný výťažok z vanilky, lieskové orechy.",
    "cocoa_percentage": "kakaové maslo",
    "weight_grams": 100,
    "price": 4.0,
    "category_slug": "biela-cokolada",
    "image_url": "/images/products/biela-cokolada-s-lieskovymi-orechmi.jpg",
    "gallery": [
      "/images/products/biela-cokolada-s-lieskovymi-orechmi.jpg",
      "https://cokoladakoller.sk/wp-content/uploads/2020/03/biela_lieskove_orechy-1-scaled.jpg"
    ],
    "in_stock": true,
    "is_featured": false,
    "is_gift_box": false,
    "sort_order": 16
  },
  {
    "sku": "017",
    "slug": "biela-cokolada-s-mandlami",
    "name": "Biela čokoláda s mandľami",
    "short_description": "Jemná biela čokoláda doplnená o kúsky mandlí, ktoré jej dodávajú príjemnú chrumkavosť a ľahko orieškový tón.",
    "description": "Jemná biela čokoláda doplnená o kúsky mandlí, ktoré jej dodávajú príjemnú chrumkavosť a ľahko orieškový tón. Sladká, krémová chuť čokolády sa tu dobre dopĺňa s prirodzenou chuťou mandlí, takže nepôsobí príliš jednotvárne.\nKaždé sústo je jednoduché, ale vyvážené – jemnosť čokolády sa strieda s chrumkavosťou orechov.\nIdeálna voľba pre tých, ktorí majú radi čisté, klasické kombinácie bez zbytočných prísad.\nHmotnosť: 100g",
    "ingredients": "cukor, sušené plnotučné mlieko, kakaové maslo, emulgátor ( sójový lecitín), prírodný výťažok z vanilky, mandle.",
    "cocoa_percentage": "kakaové maslo",
    "weight_grams": 100,
    "price": 4.0,
    "category_slug": "biela-cokolada",
    "image_url": "/images/products/biela-cokolada-s-mandlami.jpg",
    "gallery": [
      "/images/products/biela-cokolada-s-mandlami.jpg",
      "https://cokoladakoller.sk/wp-content/uploads/2020/03/biela_mandle-1-scaled.jpg"
    ],
    "in_stock": true,
    "is_featured": false,
    "is_gift_box": false,
    "sort_order": 17
  },
  {
    "sku": "015",
    "slug": "horka-cokolada-s-lieskovymi-orechmi",
    "name": "Horká čokoláda s lieskovými orieškami",
    "short_description": "Výrazná horká čokoláda doplnená o chrumkavé lieskové oriešky, ktoré jej dodávajú plnšiu chuť a jemne pražený orieškový tón.",
    "description": "Výrazná horká čokoláda doplnená o chrumkavé lieskové oriešky, ktoré jej dodávajú plnšiu chuť a jemne pražený orieškový tón. Horkosť čokolády sa tu prirodzene dopĺňa s ich mierne sladkastou arómou, takže výsledok pôsobí vyvážene.\nKaždé sústo je jednoduché, ale poctivé – intenzívna čokoláda a k tomu príjemná chrumkavosť orechov.\nDobrá voľba pre tých, ktorí majú radi klasiku v trochu výraznejšom prevedení.\nHmotnosť: 100g",
    "ingredients": "kakaová hmota ( min. 70% kakaa), cukor, kakaový prášok so zníženým obsahom tuku, kakaové maslo, emulgátor (sójový lecitín a polyglycerol-polyricín-oleát), vanilkový extrakt Bourbon Madagascar, lieskové orechy.",
    "cocoa_percentage": "min. 70 % kakaa",
    "weight_grams": 100,
    "price": 4.0,
    "category_slug": "horka-cokolada",
    "image_url": "/images/products/horka-cokolada-s-lieskovymi-orechmi.jpg",
    "gallery": [
      "/images/products/horka-cokolada-s-lieskovymi-orechmi.jpg",
      "https://cokoladakoller.sk/wp-content/uploads/2020/03/horka_lieskove_orechy.jpg"
    ],
    "in_stock": true,
    "is_featured": false,
    "is_gift_box": false,
    "sort_order": 18
  },
  {
    "sku": "014",
    "slug": "horka-cokolada-s-mandlami",
    "name": "Horká čokoláda s mandľami",
    "short_description": "Poctivá horká čokoláda v spojení s celými, jemne chrumkavými mandľami, ktoré jej dodávajú štruktúru a hlboký, zemitejší charakter.",
    "description": "Poctivá horká čokoláda v spojení s celými, jemne chrumkavými mandľami, ktoré jej dodávajú štruktúru a hlboký, zemitejší charakter. Prirodzená intenzita kakaa sa tu stretáva s jemnou sladkosťou mandlí, čo vytvára veľmi čistý a priamočiary chuťový profil.\nKaždý kúsok ponúka kombináciu hladkej textúry čokolády a výrazného pukania orechov, pričom dochuť zostáva dlhá a príjemne hrejivá.\nJe to osvedčená voľba pre milovníkov tradičných chutí, ktorí hľadajú v čokoláde najmä kvalitu a prirodzenú synergiu surovín.\nHmotnosť: 100g",
    "ingredients": "kakaová hmota ( min. 70% kakaa), cukor, kakaový prášok so zníženým obsahom tuku, kakaové maslo, emulgátor (sójový lecitín a polyglycerol-polyricín-oleát), vanilkový extrakt Bourbon Madagascar, mandle.",
    "cocoa_percentage": "min. 70 % kakaa",
    "weight_grams": 100,
    "price": 4.0,
    "category_slug": "horka-cokolada",
    "image_url": "/images/products/horka-cokolada-s-mandlami.jpg",
    "gallery": [
      "/images/products/horka-cokolada-s-mandlami.jpg",
      "https://cokoladakoller.sk/wp-content/uploads/2020/03/horka_mandle.jpg"
    ],
    "in_stock": true,
    "is_featured": false,
    "is_gift_box": false,
    "sort_order": 19
  },
  {
    "sku": "020",
    "slug": "mliecna-cokolada-s-lieskovymi-orechmi",
    "name": "Mliečna čokoláda s lieskovými orieškami",
    "short_description": "Jemná mliečna čokoláda doplnená o chrumkavé lieskové oriešky, ktoré jej dodávajú plnšiu chuť a príjemnú textúru.",
    "description": "Jemná mliečna čokoláda doplnená o chrumkavé lieskové oriešky, ktoré jej dodávajú plnšiu chuť a príjemnú textúru. Sladká, krémová čokoláda sa tu prirodzene spája s výraznejšou orieškovou arómou.\nKaždé sústo je jednoduché, ale zároveň uspokojujúce – kombinácia, ktorá funguje bez zbytočných komplikácií.\nIdeálna voľba pre tých, ktorí majú radi overenú klasiku v jemnejšom prevedení.\nHmotnosť: 100g",
    "ingredients": "cukor, kakao min. 36%, kakaové maslo, sušené mlieko, emulgátor (sójový lecitín), vanilkový extrakt, lieskové orechy. V krabičke.",
    "cocoa_percentage": "min. 36 % kakaa",
    "weight_grams": 100,
    "price": 4.0,
    "category_slug": "mliecna-cokolada",
    "image_url": "/images/products/mliecna-cokolada-s-lieskovymi-orechmi.jpg",
    "gallery": [
      "/images/products/mliecna-cokolada-s-lieskovymi-orechmi.jpg",
      "https://cokoladakoller.sk/wp-content/uploads/2020/03/mliecna_lieskove_orechy.jpg"
    ],
    "in_stock": true,
    "is_featured": false,
    "is_gift_box": false,
    "sort_order": 20
  },
  {
    "sku": "012",
    "slug": "mliecna-cokolada-s-pomarancom",
    "name": "Mliečna čokoláda s pomarančom",
    "short_description": "Zamatovo jemná mliečna čokoláda, ktorej sladký a krémový profil dopĺňajú aromatické kúsky pomarančovej kôry.",
    "description": "Zamatovo jemná mliečna čokoláda, ktorej sladký a krémový profil dopĺňajú aromatické kúsky pomarančovej kôry. Citrusová stopa tu nepôsobí ako kontrast k horkosti, ale skôr ako svieže oživenie mliečneho základu, ktorému dodáva ľahkosť a ovocnú iskru.\nKaždý kúsok sa v ústach pomaly rozplýva a postupne uvoľňuje prirodzenú vôňu pomaranča, čo vytvára veľmi harmonický a prístupný chuťový zážitok.\nIdeálna voľba pre milovníkov jemných dezertov, ktorí hľadajú klasickú kombináciu v mäkšom a sladšom prevedení.\nHmotnosť: 100g",
    "ingredients": "cukor, kakao min. 36%, kakaové maslo, sušené mlieko, emulgátor (sójový lecitín), vanilkový extrakt, pomarančová kôra.",
    "cocoa_percentage": "min. 36 % kakaa",
    "weight_grams": 100,
    "price": 3.9,
    "category_slug": "mliecna-cokolada",
    "image_url": "/images/products/mliecna-cokolada-s-pomarancom.jpg",
    "gallery": [
      "/images/products/mliecna-cokolada-s-pomarancom.jpg",
      "https://cokoladakoller.sk/wp-content/uploads/2020/03/mliecna_pomaranc.jpg"
    ],
    "in_stock": true,
    "is_featured": false,
    "is_gift_box": false,
    "sort_order": 21
  },
  {
    "sku": "021",
    "slug": "horka-cokolada-s-goji",
    "name": "Horká čokoláda s Goji",
    "short_description": "Výrazná horká čokoláda doplnená o sušené goji, ktoré jej dodávajú jemne sladkastú a mierne kyslastú chuť.",
    "description": "Výrazná horká čokoláda doplnená o sušené goji, ktoré jej dodávajú jemne sladkastú a mierne kyslastú chuť. Táto kombinácia pekne zjemňuje intenzitu čokolády a zároveň jej pridáva zaujímavý ovocný nádych.\nChuť sa postupne rozvíja – najprv plná horká čokoláda, potom sa objaví jemná ovocná sladkosť goji. Výsledok pôsobí vyvážene a nie je presladený.\nDobrá voľba pre tých, ktorí chcú vyskúšať niečo trochu iné, ale stále si užiť klasickú chuť horkej čokolády.\nHmotnosť: 100g",
    "ingredients": "kakaová hmota ( min. 70% kakaa), cukor, kakaový prášok so zníženým obsahom tuku, kakaové maslo, emulgátor (sójový lecitín a polyglycerol-polyricín-oleát), vanilkový extrakt Bourbon Madagascar, goji.",
    "cocoa_percentage": "min. 70 % kakaa",
    "weight_grams": 100,
    "price": 3.0,
    "category_slug": "horka-cokolada",
    "image_url": "/images/products/horka-cokolada-s-goji.jpg",
    "gallery": [
      "/images/products/horka-cokolada-s-goji.jpg",
      "https://cokoladakoller.sk/wp-content/uploads/2020/03/horka_goji-1-scaled.jpg"
    ],
    "in_stock": true,
    "is_featured": false,
    "is_gift_box": false,
    "sort_order": 22
  },
  {
    "sku": "023-H",
    "slug": "horka-cokolada-s-brusnicami-mandlami-a-lieskovcami",
    "name": "Horká čokoláda s brusnicami, mandľami a lieskovými orieškami",
    "short_description": "Intenzívna horká čokoláda doplnená o sušené brusnice a mix mandlí s lieskovými orieškami.",
    "description": "Intenzívna horká čokoláda doplnená o sušené brusnice a mix mandlí s lieskovými orieškami. Horkosť čokolády tu príjemne vyvažuje jemná sladko-kyslá chuť brusníc, zatiaľ čo orechy dodávajú chrumkavosť a plnšiu, orieškovú arómu.\nKaždé sústo ponúkne trochu inú kombináciu – raz viac ovocnú, inokedy viac orieškovú, no vždy s výrazným čokoládovým základom.\nDobrá voľba pre tých, ktorí majú radi výraznejšie chute doplnené o jemný ovocný kontrast a chrumkavú textúru.\nHmotnosť: 100g",
    "ingredients": "kakaová hmota ( min. 70% kakaa), cukor, kakaový prášok so zníženým obsahom tuku, kakaové maslo, emulgátor (sójový lecitín a polyglycerol-polyricín-oleát), vanilkový extrakt Bourbon Madagascar, mandle, lieskové orechy a brusnice",
    "cocoa_percentage": "min. 70 % kakaa",
    "weight_grams": 100,
    "price": 3.0,
    "category_slug": "horka-cokolada",
    "image_url": "/images/products/horka-cokolada-s-brusnicami-mandlami-a-lieskovcami.jpg",
    "gallery": [
      "/images/products/horka-cokolada-s-brusnicami-mandlami-a-lieskovcami.jpg",
      "https://cokoladakoller.sk/wp-content/uploads/2020/03/horka_brusnice_mandle_lieskovce.jpg"
    ],
    "in_stock": true,
    "is_featured": false,
    "is_gift_box": false,
    "sort_order": 23
  },
  {
    "sku": "023",
    "slug": "mliecna-cokolada-s-brusnicami-mandlami-a-lieskovcami",
    "name": "Mliečna čokoláda s brusnicami, mandľami a lieskovými orieškami",
    "short_description": "Jemná mliečna čokoláda doplnená o sušené brusnice a mix mandlí s lieskovými orieškami.",
    "description": "Jemná mliečna čokoláda doplnená o sušené brusnice a mix mandlí s lieskovými orieškami. Sladká, krémová chuť čokolády sa tu pekne dopĺňa s jemne kyslastými brusnicami, ktoré ju príjemne odľahčia.\nOrechy dodávajú chrumkavosť a plnšiu chuť, vďaka čomu je každé sústo o niečo zaujímavejšie. Výsledok je vyvážený – sladký, mierne ovocný a s príjemnou orieškovou bodkou na záver.\nIdeálna voľba pre tých, ktorí majú radi klasiku, ale chcú si ju vychutnať v trochu pestrejšej kombinácii.\nHmotnosť: 100g",
    "ingredients": "cukor, kakao min. 36%, kakaové maslo, sušené mlieko, emulgátor (sójový lecitín), vanilkový extrakt, mandle, lieskové orechy, brusnice",
    "cocoa_percentage": "min. 36 % kakaa",
    "weight_grams": 100,
    "price": 3.0,
    "category_slug": "mliecna-cokolada",
    "image_url": "/images/products/mliecna-cokolada-s-brusnicami-mandlami-a-lieskovcami.jpg",
    "gallery": [
      "/images/products/mliecna-cokolada-s-brusnicami-mandlami-a-lieskovcami.jpg",
      "https://cokoladakoller.sk/wp-content/uploads/2020/03/mliecna_brusnice_mandle_lieskovce.jpg"
    ],
    "in_stock": true,
    "is_featured": false,
    "is_gift_box": false,
    "sort_order": 24
  },
  {
    "sku": "007",
    "slug": "biela-cokolada",
    "name": "Biela čokoláda",
    "short_description": "Zamatovo krémová biela čokoláda, ktorej základom je vysoký podiel kvalitného kakaového masla a výberového mlieka.",
    "description": "Zamatovo krémová biela čokoláda, ktorej základom je vysoký podiel kvalitného kakaového masla a výberového mlieka. Jej chuť je plná, maslová a sprevádzaná prirodzene sladkým, vanilkovým tónom, ktorý sa v ústach rozplýva s mimoriadnou ľahkosťou.\nTextúra je hladká a hutná, pričom každé sústo ponúka čistý pôžitok bez akýchkoľvek rušivých elementov. Výsledkom je vyvážený chuťový profil, ktorý nie je presladený, ale pôsobí jemne a ušľachtilo.\nIdeálna voľba pre milovníkov jemných, mliečnych tónov a tých, ktorí hľadajú v čokoláde maximálnu hladkosť.\nHmotnosť: 100g",
    "ingredients": "cukor, sušené plnotučné mlieko, kakaové maslo, emulgátor ( sójový lecitín), prírodný výťažok z vanilky.",
    "cocoa_percentage": "kakaové maslo",
    "weight_grams": 100,
    "price": 2.6,
    "category_slug": "biela-cokolada",
    "image_url": "/images/products/biela-cokolada.jpg",
    "gallery": [
      "/images/products/biela-cokolada.jpg",
      "https://cokoladakoller.sk/wp-content/uploads/2020/03/biela_cokolada_cista.jpg"
    ],
    "in_stock": true,
    "is_featured": false,
    "is_gift_box": false,
    "sort_order": 25
  },
  {
    "sku": "006",
    "slug": "horka-cokolada",
    "name": "Horká čokoláda",
    "short_description": "Ušľachtilá horká čokoláda, ktorá predstavuje ideálnu rovnováhu medzi intenzívnym kakaovým telom a jemným dozvukom sladkosti.",
    "description": "Ušľachtilá horká čokoláda, ktorá predstavuje ideálnu rovnováhu medzi intenzívnym kakaovým telom a jemným dozvukom sladkosti. Jej chuťový profil je plný a hlboký, s prirodzenými tónmi pražených kakaových bôbov a slabým náznakom ovocnosti v závere.\nVďaka vysokému podielu kakaového masla sa čokoláda na jazyku rozplýva postupne a uvoľňuje svoju arómu bez toho, aby pôsobila trpko. Textúra je hladká a kompaktná, presne taká, akú očakávate od poctivej tmavej čokolády.\nSkvelá voľba pre tých, ktorí hľadajú výrazný čokoládový zážitok, ale stále si radi vychutnajú aj jemne sladký a vyvážený charakter.\nHmotnosť: 100g",
    "ingredients": "kakaová hmota ( min. 70% kakaa), cukor, kakaový prášok so zníženým obsahom tuku, kakaové maslo, emulgátor (sójový lecitín a polyglycerol-polyricín-oleát), vanilkový extrakt Bourbon Madagascar.",
    "cocoa_percentage": "min. 70 % kakaa",
    "weight_grams": 100,
    "price": 2.6,
    "category_slug": "horka-cokolada",
    "image_url": "/images/products/horka-cokolada.jpg",
    "gallery": [
      "/images/products/horka-cokolada.jpg",
      "https://cokoladakoller.sk/wp-content/uploads/2020/03/horka_cokolada_cista.jpg"
    ],
    "in_stock": true,
    "is_featured": false,
    "is_gift_box": false,
    "sort_order": 26
  },
  {
    "sku": "008",
    "slug": "mliecna-cokolada",
    "name": "Mliečna čokoláda",
    "short_description": "Klasická mliečna čokoláda so zameraním na plnú, smotanovú chuť a vysoký podiel kvalitného kakaa.",
    "description": "Klasická mliečna čokoláda so zameraním na plnú, smotanovú chuť a vysoký podiel kvalitného kakaa. Jej charakter definuje jemná sladkosť a zamatová textúra, ktorá sa v ústach rozplýva rovnomerne a zanecháva dlhú mliečnu dochuť.\nV každom kúsku cítiť poctivý základ – vyvážený pomer kakaového masla a mlieka, bez rušivých elementov. Výsledkom je čistý a upokojujúci chuťový zážitok.\nDobrá voľba pre tých, ktorí oceňujú tradičnú receptúru v jej najčistejšej a najjemnejšej podobe.\nHmotnosť: 100g",
    "ingredients": "cukor, kakao min. 36%, kakaové maslo, sušené mlieko, emulgátor (sójový lecitín), vanilkový extrakt.",
    "cocoa_percentage": "min. 36 % kakaa",
    "weight_grams": 100,
    "price": 2.6,
    "category_slug": "mliecna-cokolada",
    "image_url": "/images/products/mliecna-cokolada.jpg",
    "gallery": [
      "/images/products/mliecna-cokolada.jpg",
      "https://cokoladakoller.sk/wp-content/uploads/2020/03/mliecna_cokolada_cista.jpg"
    ],
    "in_stock": true,
    "is_featured": false,
    "is_gift_box": false,
    "sort_order": 27
  },
  {
    "sku": "002",
    "slug": "lizatko-srdce-biele",
    "name": "Lízatko srdce z bielej čokolády",
    "short_description": "Lízatko z bielej čokolády v tvare srdca",
    "description": "Jemná a zamatovo krémová biela čokoláda v hravom tvare srdca. Jej chuť definuje poctivý podiel kakaového masla a výberového mlieka, čo vytvára hladký, maslový profil s prirodzene sladkým vanilkovým tónom.\nKaždé sústo pôsobí ľahko a ušľachtilo, pričom v ústach zanecháva čistý a upokojujúci mliečny dozvuk bez prehnanej sladkosti.\nMilý darček pre milovníkov jemných a rozplývajúcich sa chutí, ktoré pohladia zmysly.\nHmotnosť: 15g",
    "ingredients": "cukor, sušené plnotučné mlieko, kakaové maslo, emulgátor ( sójový lecitín), prírodný výťažok z vanilky.",
    "cocoa_percentage": "kakaové maslo",
    "weight_grams": 15,
    "price": 0.85,
    "category_slug": "biela-cokolada",
    "image_url": "/images/products/lizatko-srdce-biele.jpg",
    "gallery": [
      "/images/products/lizatko-srdce-biele.jpg",
      "https://cokoladakoller.sk/wp-content/uploads/2020/03/lizatko_srdce_biele.jpg"
    ],
    "in_stock": true,
    "is_featured": false,
    "is_gift_box": false,
    "sort_order": 28
  },
  {
    "sku": "001",
    "slug": "lizatko-srdce",
    "name": "Lízatko srdce z horkej čokolády",
    "short_description": "Lízatko z horkej čokolády v tvare srdca",
    "description": "Poctivá horká čokoláda s vysokým podielom kakaa v elegantnom tvare srdca. Ponúka hlboký a intenzívny chuťový zážitok, v ktorom dominujú zemité kakaové tóny s jemným náznakom prirodzenej sladkosti v závere.\nNapriek svojej výraznosti si zachováva príjemnú hladkosť a zamatovú textúru, ktorá sa na jazyku rozplýva postupne.\nŠtýlový spôsob, ako si dopriať kúsok kvalitnej tmavej čokolády alebo obdarovať niekoho, kto oceňuje charakter a silu pravého kakaa.\nHmotnosť: 15g",
    "ingredients": "kakaová hmota ( min. 70% kakaa), cukor, kakaový prášok so zníženým obsahom tuku, kakaové maslo, emulgátor (sójový lecitín a polyglycerol-polyricín-oleát), vanilkový extrakt Bourbon Madagascar.",
    "cocoa_percentage": "min. 70 % kakaa",
    "weight_grams": 15,
    "price": 0.85,
    "category_slug": "horka-cokolada",
    "image_url": "/images/products/lizatko-srdce.jpg",
    "gallery": [
      "/images/products/lizatko-srdce.jpg",
      "https://cokoladakoller.sk/wp-content/uploads/2020/03/lizatko_srdce_horke.jpg"
    ],
    "in_stock": true,
    "is_featured": false,
    "is_gift_box": false,
    "sort_order": 29
  },
  {
    "sku": "003",
    "slug": "lizatko-srdce-mliecne",
    "name": "Lízatko srdce z mliečnej čokolády",
    "short_description": "Lízatko z mliečnej čokolády v tvare srdca",
    "description": "Tradičná mliečna čokoláda v hravej forme srdca, ktorá v sebe spája poctivú receptúru a jemný, krémový charakter. Jej chuť je postavená na plných tónoch kakaa a mlieka, ktoré sa na jazyku rozplývajú s ľahkosťou a zanechávajú príjemne sladký pocit.\nTextúra je hladká a zamatová, presne taká, akú poznáte z našich klasických tabuliek, len v tvare, ktorý poteší oko aj chuťové poháriky.\nMilá pozornosť pre tých, ktorí si chcú vychutnať kvalitnú mliečnu čokoládu v praktickom a nápaditom prevedení.\nHmotnosť: 15g",
    "ingredients": "cukor, kakao min. 36%, kakaové maslo, sušené mlieko, emulgátor (sójový lecitín), vanilkový extrakt.",
    "cocoa_percentage": "min. 36 % kakaa",
    "weight_grams": 15,
    "price": 0.85,
    "category_slug": "mliecna-cokolada",
    "image_url": "/images/products/lizatko-srdce-mliecne.jpg",
    "gallery": [
      "/images/products/lizatko-srdce-mliecne.jpg",
      "https://cokoladakoller.sk/wp-content/uploads/2020/03/lizatko_srdce_mliecne.jpg"
    ],
    "in_stock": true,
    "is_featured": false,
    "is_gift_box": false,
    "sort_order": 30
  }
];

export const REFRESHED_PRODUCT_IMAGES: Record<string, string> = {
  "biela-cokolada-s-lyofilizovanym-ovocim": "/images/products/biela-cokolada-s-lyofilizovanym-ovocim.jpg",
  "biela-cokolada-s-malinami": "/images/products/biela-cokolada-s-malinami.jpg",
  "mliecna-cokolada-s-mandlami": "/images/products/mliecna-cokolada-s-mandlami.jpg",
  "horka-cokolada-s-limetkou": "/images/products/horka-cokolada-s-limetkou.jpg",
  "horka-cokolada-s-pomarancom": "/images/products/horka-cokolada-s-pomarancom.jpg",
  "biela-cokolada-s-brusnicami-mandlami-a-lieskovcami": "/images/products/biela-cokolada-s-brusnicami-mandlami-a-lieskovcami.jpg",
  "horka-cokolada-s-chilli": "/images/products/horka-cokolada-s-chilli.jpg",
  "biela-cokolada-s-lyofilizovanymi-jahodami-a-orechmi": "/images/products/biela-cokolada-s-lyofilizovanymi-jahodami-a-orechmi.jpg",
  "horka-cokolada-s-lyofilizovanym-ovocim": "/images/products/horka-cokolada-s-lyofilizovanym-ovocim.jpg",
  "horka-cokolada-s-lyofilizovanymi-jahodami-a-orechmi": "/images/products/horka-cokolada-s-lyofilizovanymi-jahodami-a-orechmi.jpg",
  "mliecna-cokolada-s-lyofilizovanym-ovocim": "/images/products/mliecna-cokolada-s-lyofilizovanym-ovocim.jpg",
  "mliecna-cokolada-s-lyofilizovanymi-jahodami-a-orechmi": "/images/products/mliecna-cokolada-s-lyofilizovanymi-jahodami-a-orechmi.jpg",
  "horka-cokolada-s-malinami-a-kesu": "/images/products/horka-cokolada-s-malinami-a-kesu.jpg",
  "mliecna-cokolada-s-malinami-a-kesu": "/images/products/mliecna-cokolada-s-malinami-a-kesu.jpg",
  "biela-cokolada-s-lieskovymi-orechmi": "/images/products/biela-cokolada-s-lieskovymi-orechmi.jpg",
  "biela-cokolada-s-mandlami": "/images/products/biela-cokolada-s-mandlami.jpg",
  "horka-cokolada-s-lieskovymi-orechmi": "/images/products/horka-cokolada-s-lieskovymi-orechmi.jpg",
  "horka-cokolada-s-mandlami": "/images/products/horka-cokolada-s-mandlami.jpg",
  "mliecna-cokolada-s-lieskovymi-orechmi": "/images/products/mliecna-cokolada-s-lieskovymi-orechmi.jpg",
  "mliecna-cokolada-s-pomarancom": "/images/products/mliecna-cokolada-s-pomarancom.jpg",
  "horka-cokolada-s-goji": "/images/products/horka-cokolada-s-goji.jpg",
  "horka-cokolada-s-brusnicami-mandlami-a-lieskovcami": "/images/products/horka-cokolada-s-brusnicami-mandlami-a-lieskovcami.jpg",
  "mliecna-cokolada-s-brusnicami-mandlami-a-lieskovcami": "/images/products/mliecna-cokolada-s-brusnicami-mandlami-a-lieskovcami.jpg",
  "biela-cokolada": "/images/products/biela-cokolada.jpg",
  "horka-cokolada": "/images/products/horka-cokolada.jpg",
  "mliecna-cokolada": "/images/products/mliecna-cokolada.jpg",
  "lizatko-srdce-biele": "/images/products/lizatko-srdce-biele.jpg",
  "lizatko-srdce": "/images/products/lizatko-srdce.jpg",
  "lizatko-srdce-mliecne": "/images/products/lizatko-srdce-mliecne.jpg"
};
