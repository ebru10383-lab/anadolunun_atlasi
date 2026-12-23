// 81 şehrin tüm yöresel lezzetleri için gerçek Türkçe ve İngilizce malzemeler
// Anahtar önceliği: "Şehir|Yemek" (şehre özel tarifler için), yoksa "Yemek"
const MALZEMELER = {
  // 4 - Ağrı
  "Ağrı|Ayran Aşı": ["Süzme yoğurt|Aşurelik buğday|Nohut|Taze nane|Tuz|Su", "Strained yoghurt|Cracked wheat|Chickpeas|Fresh mint|Salt|Water"],
  "Ağrı|Kete": ["Un|Süt|Yaş maya|Tereyağı|Sıvı yağ|Tuz|Yumurta sarısı", "Flour|Milk|Fresh yeast|Butter|Vegetable oil|Salt|Egg yolk"],

  // 5 - Amasya
  "Amasya|Amasya Çöreği": ["Un|Süt|Yaş maya|Haşhaş ezmesi|Ceviz içi|Tereyağı|Yumurta|Tuz", "Flour|Milk|Fresh yeast|Poppy seed paste|Walnuts|Butter|Egg|Salt"],
  "Amasya|Bakla Dolması": ["Kuru bakla|İri bulgur|Soğan|Asma yaprağı|Kemikli kuzu eti|Domates salçası|Reyhan|Tereyağı|Tuz", "Dried fava beans|Coarse bulgur|Onion|Vine leaves|Bone-in lamb|Tomato paste|Purple basil|Butter|Salt"],
  "Amasya|Elma Tatlısı": ["Amasya elması|Toz şeker|Su|Karanfil|Tarçın çubuğu|Ceviz içi|Kaymak", "Amasya apples|Granulated sugar|Water|Cloves|Cinnamon stick|Walnuts|Clotted cream"],

  // 6 - Ankara
  "Ankara|Ankara Tava": ["Kuzu eti (kuşbaşı veya incik)|Arpa şehriye|Tereyağı|Domates|Sivri biber|Soğan|Sarımsak|Et suyu|Karabiber, tuz", "Lamb (diced or shank)|Orzo pasta|Butter|Tomatoes|Green peppers|Onion|Garlic|Meat stock|Black pepper, salt"],
  "Ankara|Ayaş Domatesi Yemekleri": ["Ayaş domatesi|Zeytinyağı|Sarımsak|Soğan|Taze biber|Tuz|Karabiber|Taze kekik", "Ayaş tomatoes|Olive oil|Garlic|Onion|Fresh peppers|Salt|Black pepper|Fresh thyme"],
  "Ankara|Höşmerim": ["Un|Süt|Toz şeker|Tereyağı|Ceviz içi", "Flour|Milk|Granulated sugar|Butter|Walnuts"],

  // 7 - Antalya
  "Antalya|Şiş Köfte": ["Dana ve kuzu kıyma|Soğan|Maydanoz|Kimyon|Karabiber|Pul biber|Tuz|Domates, yeşil biber", "Beef and lamb mince|Onion|Parsley|Cumin|Black pepper|Chili flakes|Salt|Tomatoes, green peppers"],
  "Antalya|Kabak Tatlısı": ["Bal kabağı|Toz şeker|Tahin|Ceviz içi|Su", "Pumpkin|Granulated sugar|Tahini|Walnuts|Water"],
  "Antalya|Gülüklü Çorba": ["Kıyma|Pirinç|Nohut|Domates salçası|Tereyağı|Limon suyu|Kuru nane|Un|Tuz, karabiber", "Minced meat|Rice|Chickpeas|Tomato paste|Butter|Lemon juice|Dried mint|Flour|Salt, black pepper"],

  // 8 - Artvin
  "Artvin|Hamsili Pilav": ["Taze hamsi|Pirinç|Soğan|Dolmalık fıstık|Kuş üzümü|Maydanoz|Tereyağı|Zeytinyağı|Yenibahar, karabiber, tuz", "Fresh anchovies|Rice|Onion|Pine nuts|Currants|Parsley|Butter|Olive oil|Allspice, black pepper, salt"],
  "Artvin|Laz Böreği": ["Baklavalık yufka|Tereyağı|Süt|Un|Yumurta|Toz şeker|Vanilya|Karabiber (isteğe bağlı)|Şerbet (su, şeker, limon)", "Phyllo dough|Butter|Milk|Flour|Eggs|Granulated sugar|Vanilla|Black pepper (optional)|Syrup (water, sugar, lemon)"],
  "Artvin|Puçuko": ["Kuru fasulye|Soğan|Tereyağı|Sarımsak|Mısır unu|Tuz|Pul biber", "Dried white beans|Onion|Butter|Garlic|Cornmeal|Salt|Chili flakes"],

  // 9 - Aydın
  "Aydın|Paşa Böreği": ["Un, yumurta, su (yufka için)|Kıyma|Soğan|Et suyu|Yoğurt|Sarımsak|Tereyağı|Pul biber|Tuz", "Flour, egg, water (for phyllo)|Minced meat|Onion|Meat stock|Yoghurt|Garlic|Butter|Chili flakes|Salt"],

  // 10 - Balıkesir
  "Balıkesir|Höşmerim": ["Tuzsuz taze peynir (veya peynir mayalı süt)|İrmik|Toz şeker|Yumurta sarısı|Tereyağı", "Unsalted fresh cheese (or renneted milk)|Semolina|Granulated sugar|Egg yolk|Butter"],
  "Balıkesir|Balıkesir Mantısı": ["Un|Yumurta|Su|Tuz|Kıyma|Soğan|Nohut|Et suyu|Sarımsaklı yoğurt|Tereyağı, salça", "Flour|Egg|Water|Salt|Minced meat|Onion|Chickpeas|Meat stock|Garlic yoghurt|Butter, tomato paste"],
  "Balıkesir|Tirit": ["Bayat ekmek veya pide|Kemikli kuzu veya dana eti|Et suyu|Yoğurt|Sarımsak|Tereyağı|Kuru nane, pul biber|Tuz", "Stale bread or pide|Bone-in lamb or beef|Meat stock|Yoghurt|Garlic|Butter|Dried mint, chili flakes|Salt"],
  "Balıkesir|Ayvalık Tostu": ["Ayvalık tost ekmeği|Kaşar peyniri|Sucuk|Sosis|Salam|Domates|Kornişon turşu|Rus salatası|Tereyağı, ketçap, mayonez", "Ayvalık toast bread|Kashar cheese|Turkish sausage|Frankfurter|Salami|Tomato|Gherkins|Russian salad|Butter, ketchup, mayo"],
  "Balıkesir|Zeytinyağlı Yemekler": ["Mevsim sebzeleri (enginar, bakla, fasulye vb.)|Edremit zeytinyağı|Soğan|Sarımsak|Domates|Limon suyu|Tuz, toz şeker|Dereotu", "Seasonal vegetables|Edremit olive oil|Onion|Garlic|Tomato|Lemon juice|Salt, sugar|Dill"],

  // 11 - Bilecik
  "Bilecik|Bilecik Güveci": ["Kuşbaşı kuzu veya dana eti|Patlıcan|Patates|Yeşil biber|Domates|Arpacık soğan|Sarımsak|Domates salçası|Tereyağı|Tuz, kekik", "Diced lamb or beef|Eggplant|Potatoes|Green peppers|Tomatoes|Shallots|Garlic|Tomato paste|Butter|Salt, thyme"],
  "Bilecik|Nohutlu Mantı": ["Un|Yumurta|Su|Tuz|Haşlanmış nohut|Soğan|Tereyağı|Et suyu|Sarımsaklı yoğurt|Kuru nane, pul biber", "Flour|Egg|Water|Salt|Boiled chickpeas|Onion|Butter|Meat stock|Garlic yoghurt|Dried mint, chili flakes"],
  "Bilecik|Dağ Eriği Ekşisi": ["Yabani dağ eriği|Su|Tuz", "Wild mountain plums|Water|Salt"],
  "Bilecik|Bıldırcın Kebabı": ["Bıldırcın|Tereyağı|Zeytinyağı|Sarımsak|Kekik|Karabiber|Tuz|Taze biber|Domates", "Quail|Butter|Olive oil|Garlic|Thyme|Black pepper|Salt|Fresh peppers|Tomatoes"],
  "Bilecik|Höşmerim": ["Un|Süt|Toz şeker|Tereyağı|Tuzsuz peynir (isteğe bağlı)", "Flour|Milk|Granulated sugar|Butter|Unsalted cheese (optional)"],

  // 12 - Bingöl
  "Bingöl|Mastuva": ["Pirinç|Süzme yoğurt|Sarımsak|Tereyağı|Su|Tuz", "Rice|Strained yoghurt|Garlic|Butter|Water|Salt"],
  "Bingöl|Kavurma": ["Kuşbaşı dana veya koyun eti|Kuyruk yağı (veya iç yağı)|Tuz", "Diced beef or mutton|Tail fat (or suet)|Salt"],
  "Bingöl|Ayran Çorbası": ["Aşurelik buğday|Nohut|Yoğurt|Su|Taze nane|Tuz|Tereyağı", "Cracked wheat|Chickpeas|Yoghurt|Water|Fresh mint|Salt|Butter"],
  "Bingöl|Tutmaç Çorbası": ["Ev eriştesi|Yeşil mercimek|Nohut|Yoğurt|Un|Yumurta sarısı|Tereyağı|Soğan|Kuru nane, tuz", "Homemade noodles|Green lentils|Chickpeas|Yoghurt|Flour|Egg yolk|Butter|Onion|Dried mint, salt"],
  "Bingöl|Kalbur Hurması": ["Un|İrmik|Tereyağı|Sıvı yağ|Yoğurt|Kabartma tozu|Ceviz içi|Şerbet (şeker, su, limon)", "Flour|Semolina|Butter|Vegetable oil|Yoghurt|Baking powder|Walnuts|Syrup (sugar, water, lemon)"],

  // 13 - Bitlis
  "Bitlis|Büryan Kebabı": ["Kemikli kuzu eti (göğüs ve kaburga)|Kaya tuzu|Su", "Bone-in lamb (brisket and ribs)|Rock salt|Water"],
  "Bitlis|İçli Köfte": ["İnce köftelik bulgur|Yarma (dövme)|Kıyma|Soğan|Ceviz içi|Reyhan|Maydanoz|Salça|Tuz, karabiber", "Fine bulgur|Cracked wheat|Minced meat|Onion|Walnuts|Purple basil|Parsley|Tomato paste|Salt, black pepper"],
  "Bitlis|Katıklı Dolma": ["Kabak (veya patlıcan)|İnce bulgur|Kıyma|Soğan|Reyhan|Domates salçası|Sarımsaklı yoğurt|Tereyağı|Tuz, pul biber", "Zucchini (or eggplant)|Fine bulgur|Minced meat|Onion|Purple basil|Tomato paste|Garlic yoghurt|Butter|Salt, chili flakes"],
  "Bitlis|Çorti Aşı": ["Lahana turşusu (çorti)|Aşurelik buğday (yarma)|Nohut|Kuşbaşı et (veya kavurma)|Soğan|Salça|Tereyağı|Pul biber, tuz", "Pickled cabbage (çorti)|Cracked wheat|Chickpeas|Diced meat (or kavurma)|Onion|Tomato paste|Butter|Chili flakes, salt"],
  "Bitlis|Avşor Çorbası": ["Kemikli kuzu eti|Aşurelik buğday|Nohut|Tereyağı|Salça|Limon suyu|Pul biber|Tuz", "Bone-in lamb|Cracked wheat|Chickpeas|Butter|Tomato paste|Lemon juice|Chili flakes|Salt"],

  // 14 - Bolu
  "Bolu|Bolu Köftesi": ["Dana kıyma|Bayat ekmek içi|Soğan|Sarımsak|Yumurta|Kimyon|Karabiber|Tuz|Tereyağı", "Ground beef|Stale breadcrumbs|Onion|Garlic|Egg|Cumin|Black pepper|Salt|Butter"],
  "Bolu|Abant Kebabı": ["Kuşbaşı kuzu eti|Patlıcan|Kültür mantarı|Domates|Yeşil biber|Soğan|Sarımsak|Kaşar peyniri|Tereyağı|Domates salçası, tuz", "Diced lamb|Eggplant|Mushrooms|Tomatoes|Green peppers|Onion|Garlic|Kashar cheese|Butter|Tomato paste, salt"],
  "Bolu|Kedi Batmaz": ["Mısır unu|Un|Su|Tuz|Tereyağı|Ceviz içi|Kaz eti veya keş (peynir)", "Cornmeal|Flour|Water|Salt|Butter|Walnuts|Goose meat or keş cheese"],
  "Bolu|Ovmaç Çorbası": ["Un|Su|Tuz|Domates salçası|Tereyağı|Kuru nane|Et suyu", "Flour|Water|Salt|Tomato paste|Butter|Dried mint|Meat stock"],
  "Bolu|Bolu Çikolatası": ["Kakao kitlesi|Kakao yağı|Toz şeker|Süt tozu|Fındık veya fıstık|Vanilya", "Cocoa mass|Cocoa butter|Granulated sugar|Milk powder|Hazelnuts or pistachios|Vanilla"],

  // 15 - Burdur
  "Burdur|Burdur Şiş": ["Orta yağlı dana kıyma|Tuz|Pide ekmeği|Sumaklı soğan|Domates, biber", "Medium-fat ground beef|Salt|Pide bread|Sumac onions|Tomatoes, peppers"],
  "Burdur|Ceviz Ezmesi": ["Ceviz içi|Toz şeker|İrmik|Su|Tarçın (isteğe bağlı)", "Walnuts|Granulated sugar|Semolina|Water|Cinnamon (optional)"],
  "Burdur|Testi Kebabı": ["Kuşbaşı kuzu veya dana eti|Arpacık soğan|Sarımsak|Domates|Yeşil biber|Patates|Tereyağı|Domates salçası|Kekik, karabiber, tuz", "Diced lamb or beef|Shallots|Garlic|Tomatoes|Green peppers|Potatoes|Butter|Tomato paste|Thyme, black pepper, salt"],
  "Burdur|Gölhisar Kavurması": ["Kuzu eti (kaburga veya kol)|Kuyruk yağı|Kaya tuzu|Su", "Lamb (ribs or shoulder)|Tail fat|Rock salt|Water"],
  "Burdur|Haşhaş Helvası": ["Haşhaş ezmesi|Toz şeker|Su|Un|Tereyağı|Limon suyu", "Poppy seed paste|Granulated sugar|Water|Flour|Butter|Lemon juice"],

  // 16 - Bursa
  "Bursa|İskender Kebap": ["Dana ve kuzu döner eti|Tırnak pide|Domates sosu (domates, salça)|Közlenmiş biber ve domates|Süzme yoğurt|Bursa tereyağı", "Beef and lamb döner meat|Flatbread (pide)|Tomato sauce|Roasted pepper and tomato|Strained yoghurt|Bursa butter"],
  "Bursa|İnegöl Köfte": ["Dana ve kuzu kıyma|Soğan suyu|Ekmek kırıntısı|Karbonat|Tuz|Karabiber", "Beef and lamb mince|Onion juice|Breadcrumbs|Baking soda|Salt|Black pepper"],
  "Bursa|Pideli Köfte": ["Dana kıyma|Ekmek içi|Soğan|Tırnak pide|Domates sosu|Yoğurt|Kızdırılmış tereyağı|Tuz, karabiber", "Ground beef|Breadcrumbs|Onion|Flatbread (pide)|Tomato sauce|Yoghurt|Sizzling butter|Salt, black pepper"],
  "Bursa|Kemalpaşa Tatlısı": ["Tuzsuz taze peynir|Un|İrmik|Yumurta|Kabartma tozu|Toz şeker|Su|Limon suyu|Kaymak", "Unsalted fresh cheese|Flour|Semolina|Egg|Baking powder|Granulated sugar|Water|Lemon juice|Clotted cream"],
  "Bursa|Kestane Şekeri": ["Uludağ kestanesi|Toz şeker|Su|Vanilya çubuğu", "Uludağ chestnuts|Granulated sugar|Water|Vanilla bean"],

  // 17 - Çanakkale
  "Çanakkale|Peynir Helvası": ["Tuzsuz taze peynir|İrmik|Toz şeker|Yumurta sarısı|Tereyağı|Su", "Unsalted fresh cheese|Semolina|Granulated sugar|Egg yolk|Butter|Water"],
  "Çanakkale|Ezine Peyniri": ["Koyun, keçi ve inek sütü karışımı|Doğal peynir mayası|Deniz tuzu", "Blend of sheep, goat and cow milk|Natural rennet|Sea salt"],
  "Çanakkale|Sardalya": ["Taze Gelibolu sardalyası|Zeytinyağı|Deniz tuzu|Limon|Defne yaprağı (veya asma yaprağı)|Kuru soğan", "Fresh Gallipoli sardines|Olive oil|Sea salt|Lemon|Bay leaf (or vine leaf)|Onion"],
  "Çanakkale|Bayramiç Beyazı": ["Taze Bayramiç beyazı (nektarin)|Su", "Fresh Bayramiç white nectarines|Water"],
  "Çanakkale|Çırpma": ["Un|Su|Tuz|Yumurta|Yoğurt|Lor veya beyaz peynir|Ispanak veya pırasa (isteğe bağlı)|Zeytinyağı", "Flour|Water|Salt|Egg|Yoghurt|Curd or white cheese|Spinach or leek (optional)|Olive oil"],

  // 18 - Çankırı
  "Çankırı|Yaren Güveci": ["Kuşbaşı kuzu eti|Patlıcan|Patates|Domates|Yeşil biber|Soğan|Sarımsak|Tereyağı|Kuyruk yağı|Kaya tuzu, karabiber", "Diced lamb|Eggplant|Potatoes|Tomatoes|Green peppers|Onion|Garlic|Butter|Tail fat|Rock salt, black pepper"],
  "Çankırı|İncegeliş Hamuru": ["Un|Su|Tuz|Tereyağı|Ceviz içi|Yoğurt", "Flour|Water|Salt|Butter|Walnuts|Yoghurt"],
  "Çankırı|Yumurta Tatlısı": ["Yumurta|Un|Toz şeker|Su|Limon suyu|Sıvı yağ (kızartmak için)|Ceviz içi", "Eggs|Flour|Granulated sugar|Water|Lemon juice|Oil (for frying)|Walnuts"],
  "Çankırı|Çankırı Ekmeği": ["Buğday unu|Ekşi maya|Su|Çankırı kaya tuzu", "Wheat flour|Sourdough starter|Water|Çankırı rock salt"],
  "Çankırı|Tarhana Çorbası": ["Ev yapımı tarhana|Et suyu (veya su)|Domates salçası|Tereyağı|Sarımsak|Kuru nane|Pul biber|Tuz", "Homemade tarhana|Meat stock (or water)|Tomato paste|Butter|Garlic|Dried mint|Chili flakes|Salt"],

  // 19 - Çorum
  "Çorum|İskilip Dolması": ["Kuzu eti (kemikli)|Pirinç|Soğan|Tereyağı|Karabiber|Tuz|Et suyu|Un (tencere mühürlemek için)", "Bone-in lamb|Rice|Onion|Butter|Black pepper|Salt|Meat stock|Flour (to seal the pot)"],
  "Çorum|Çorum Leblebisi": ["Kuru nohut|Tuz|Baharat (isteğe bağlı)", "Dried chickpeas|Salt|Spices (optional)"],
  "Çorum|Kargı Tulum Peyniri": ["Koyun ve keçi sütü|Doğal peynir mayası|Kaya tuzu", "Sheep and goat milk|Natural rennet|Rock salt"],
  "Çorum|Madımak": ["Taze madımak otu|İnce bulgur (veya pirinç)|Soğan|Domates salçası|Pastırma veya kıyma (isteğe bağlı)|Sarımsak|Tereyağı|Tuz, pul biber", "Fresh knotgrass (madımak)|Fine bulgur (or rice)|Onion|Tomato paste|Pastırma or mince (optional)|Garlic|Butter|Salt, chili flakes"],
  "Çorum|Hingal": ["Un|Yumurta|Su|Tuz|Haşlanmış patates veya kıyma|Soğan|Sarımsaklı yoğurt|Tereyağı|Pul biber, nane", "Flour|Egg|Water|Salt|Boiled potato or minced meat|Onion|Garlic yoghurt|Butter|Chili flakes, mint"],

  // 20 - Denizli
  "Denizli|Denizli Kebabı": ["Kuzu eti (kaburga, boyun veya kol)|Tuz|Pide ekmeği|Domates|Kuru soğan|Yeşil biber", "Lamb (ribs, neck or shoulder)|Salt|Pide bread|Tomatoes|Onion|Green peppers"],
  "Denizli|Zafer Gazozu": ["Karbonatlı su|Toz şeker|Sitrik asit|Doğal meyve aroması", "Carbonated water|Granulated sugar|Citric acid|Natural fruit flavoring"],
  "Denizli|Çaput Aşı": ["Asma yaprağı|Kırık bulgur (veya pirinç)|Kuşbaşı et|Soğan|Domates salçası|Tereyağı|Kuru nane|Tuz, karabiber", "Vine leaves|Cracked bulgur (or rice)|Diced meat|Onion|Tomato paste|Butter|Dried mint|Salt, black pepper"],
  "Denizli|Börülce Taratoru": ["Kuru veya taze börülce|Süzme yoğurt|Sarımsak|Zeytinyağı|Limon suyu|Ceviz içi|Tuz", "Black-eyed peas|Strained yoghurt|Garlic|Olive oil|Lemon juice|Walnuts|Salt"],
  "Denizli|Kale Biberi Yemekleri": ["Kale biberi|Zeytinyağı|Domates|Sarımsak|Soğan|Tuz|Kıyma veya peynir (dolma için)", "Kale peppers|Olive oil|Tomatoes|Garlic|Onion|Salt|Mince or cheese (for stuffing)"],

  // 21 - Diyarbakır
  "Diyarbakır|Kaburga Dolması": ["Kuzu kaburga|Pirinç|Badem|Dolmalık fıstık|Kuşbaşı kuzu eti|Soğan|Maydanoz|Tereyağı|Reyhan, yenibahar, karabiber, tuz", "Lamb ribs|Rice|Almonds|Pine nuts|Diced lamb|Onion|Parsley|Butter|Purple basil, allspice, black pepper, salt"],
  "Diyarbakır|Ciğer Kebabı": ["Kuzu ciğeri|Kuyruk yağı|Kimyon|Pul biber|Tuz|Lavaş|Sumaklı soğan|Közlenmiş biber, domates", "Lamb liver|Tail fat|Cumin|Chili flakes|Salt|Lavash|Sumac onions|Roasted pepper, tomato"],
  "Diyarbakır|Mumbar Dolması": ["Temizlenmiş koyun bağırsağı|Pirinç|Kıyma|Kuyruk yağı|Soğan|Domates ve biber salçası|Reyhan, nane|Kimyon, pul biber, tuz", "Cleaned sheep casings|Rice|Minced meat|Tail fat|Onion|Tomato and pepper paste|Purple basil, mint|Cumin, chili flakes, salt"],
  "Diyarbakır|Burma Kadayıf": ["Tel kadayıf|Tereyağı|Antep fıstığı (veya ceviz)|Şerbet (toz şeker, su, limon)", "Shredded kadayıf pastry|Butter|Pistachios (or walnuts)|Syrup (sugar, water, lemon)"],
  "Diyarbakır|Karpuz": ["Taze Diyarbakır karpuzu", "Fresh Diyarbakır watermelon"],

  // 22 - Edirne
  "Edirne|Edirne Ciğeri": ["Dana ciğeri|Un|Sıvı yağ (kızartmak için)|Tuz|Kurutulmuş Karaağaç acı biberi|Soğan|Domates", "Beef liver|Flour|Vegetable oil (for frying)|Salt|Dried Karaağaç hot pepper|Onion|Tomatoes"],
  "Edirne|Kavala Kurabiyesi": ["Un|Badem (file ve dövülmüş)|Tereyağı|Pudra şekeri|Yumurta beyazı|Kabartma tozu|Vanilya", "Flour|Almonds (sliced and ground)|Butter|Powdered sugar|Egg white|Baking powder|Vanilla"],
  "Edirne|Badem Ezmesi": ["Soyulmuş tatlı badem|Toz şeker|Su|Limon suyu", "Blanched sweet almonds|Granulated sugar|Water|Lemon juice"],
  "Edirne|Zerde": ["Pirinç|Su|Toz şeker|Safran|Zerdeçal|Nişasta|Gül suyu|Kuş üzümü|Dolmalık fıstık|Nar taneleri", "Rice|Water|Granulated sugar|Saffron|Turmeric|Cornstarch|Rose water|Currants|Pine nuts|Pomegranate seeds"],
  "Edirne|Ciğer Sarma": ["Kuzu gömleği (iç yağı)|Kuzu ciğeri|Pirinç|Soğan|Dolmalık fıstık|Kuş üzümü|Taze nane, dereotu|Yenibahar, tarçın, karabiber, tuz", "Lamb caul fat|Lamb liver|Rice|Onion|Pine nuts|Currants|Fresh mint, dill|Allspice, cinnamon, black pepper, salt"],

  // 23 - Elazığ
  "Elazığ|Harput Köftesi": ["İnce köftelik bulgur|Yağsız dana kıyma|Soğan|Maydanoz|Reyhan|Salça|Tereyağı|Pul biber, karabiber, tuz", "Fine bulgur|Lean ground beef|Onion|Parsley|Purple basil|Tomato paste|Butter|Chili flakes, black pepper, salt"],
  "Elazığ|Orcik": ["Üzüm şırası (şıra)|Ceviz içi|Un|Nişasta|Bal veya pekmez", "Grape must|Walnuts|Flour|Starch|Honey or molasses"],
  "Elazığ|Palu Tava": ["Kuşbaşı kuzu eti|Patlıcan|Yeşil biber|Domates|Sarımsak|Tereyağı|Biber salçası|Pul biber, karabiber, tuz", "Diced lamb|Eggplant|Green peppers|Tomatoes|Garlic|Butter|Pepper paste|Chili flakes, black pepper, salt"],
  "Elazığ|Sırın": ["İnce sac yufkası|Süzme yoğurt|Sarımsak|Tereyağı|Pul biber|Et suyu (isteğe bağlı)|Tuz", "Thin flatbread (yufka)|Strained yoghurt|Garlic|Butter|Chili flakes|Meat stock (optional)|Salt"],
  "Elazığ|Ağın Leblebisi": ["Nohut|Tuz|Temiz kum (kavurma için)", "Chickpeas|Salt|Clean sand (for roasting)"],

  // 24 - Erzincan
  "Erzincan|Erzincan Tulum Peyniri": ["Karaman koyunu sütü|Doğal peynir mayası|Kemah kaya tuzu", "Karaman sheep milk|Natural rennet|Kemah rock salt"],
  "Erzincan|Kesme Çorbası": ["Ev eriştesi|Yeşil mercimek|Soğan|Domates salçası|Tereyağı|Kuru nane|Pul biber|Et suyu|Tuz", "Homemade noodles|Green lentils|Onion|Tomato paste|Butter|Dried mint|Chili flakes|Meat stock|Salt"],
  "Erzincan|Kemaliye Lökü": ["Kuru dut|Ceviz içi", "Dried mulberries|Walnuts"],
  "Erzincan|Babuko": ["Un|Su|Tuz|Sarımsaklı yoğurt|Sızma tereyağı|Pul biber", "Flour|Water|Salt|Garlic yoghurt|Clarified butter|Chili flakes"],
  "Erzincan|Cimin Üzümü": ["Taze Cimin siyah üzümü", "Fresh Cimin black grapes"],

  // 25 - Erzurum
  "Erzurum|Cağ Kebabı": ["Kuzu budu veya kol eti|Soğan|Süt veya yoğurt|Karabiber|Tuz|Lavaş|Domates, biber, soğan", "Lamb leg or shoulder|Onion|Milk or yoghurt|Black pepper|Salt|Lavash|Tomatoes, peppers, onion"],
  "Erzurum|Kadayıf Dolması": ["Yaş tel kadayıf|Ceviz içi|Yumurta|Sıvı yağ (kızartmak için)|Şerbet (toz şeker, su, limon)", "Fresh shredded kadayıf|Walnuts|Eggs|Oil (for frying)|Syrup (sugar, water, lemon)"],
  "Erzurum|Ayran Aşı": ["Aşurelik buğday|Süzme yoğurt|Aşotu (kişniş)|Taze nane|Yumurta|Un|Tuz|Su", "Cracked wheat|Strained yoghurt|Coriander (aşotu)|Fresh mint|Egg|Flour|Salt|Water"],
  "Erzurum|Civil Peyniri": ["Yağsız inek sütü|Doğal peynir mayası|Tuz", "Skimmed cow milk|Natural rennet|Salt"],
  "Erzurum|Su Böreği": ["Un|Yumurta|Su|Tuz|Erzurum civil peyniri|Lor peyniri|Maydanoz|Tereyağı", "Flour|Eggs|Water|Salt|Erzurum civil cheese|Curd cheese|Parsley|Butter"],

  // 26 - Eskişehir
  "Eskişehir|Çiğ Börek": ["Un|Su|Sirke|Tuz|Kıyma|Rendelenmiş soğan|Karabiber|Sıvı yağ (kızartmak için)", "Flour|Water|Vinegar|Salt|Minced meat|Grated onion|Black pepper|Oil (for frying)"],
  "Eskişehir|Balaban Köfte": ["Dana kıyma|Bayat ekmek içi|Soğan|Tırnak pide|Et suyu|Süzme yoğurt|Domates sosu|Tereyağı|Tuz, karabiber", "Ground beef|Stale breadcrumbs|Onion|Flatbread (pide)|Meat stock|Strained yoghurt|Tomato sauce|Butter|Salt, black pepper"],
  "Eskişehir|Met Helvası": ["Un|Toz şeker|Su|Limon suyu|Tereyağı|Kakao (isteğe bağlı)", "Flour|Granulated sugar|Water|Lemon juice|Butter|Cocoa (optional)"],
  "Eskişehir|Haşhaşlı Gözleme": ["Un|Su|Tuz|Sıvı yağ|Sarı haşhaş ezmesi|Tereyağı", "Flour|Water|Salt|Vegetable oil|Yellow poppy seed paste|Butter"],
  "Eskişehir|Boza": ["Darı (bulgur veya mısır)|Su|Toz şeker|Boza mayası|Tarçın|Sarı leblebi (süs için)", "Millet (or bulgur/corn)|Water|Granulated sugar|Boza starter|Cinnamon|Roasted chickpeas (topping)"],

  // 27 - Gaziantep
  "Gaziantep|Antep Baklavası": ["Un, yumurta, nişasta (yufka)|Boz Antep fıstığı|Sade yağ (tereyağı)|Toz şeker|Su|Limon suyu", "Flour, egg, starch (phyllo)|Green Antep pistachios|Clarified butter|Granulated sugar|Water|Lemon juice"],
  "Gaziantep|Antep Lahmacunu": ["İnce pide hamuru (un, maya, su, tuz)|Kuzu kıyma|Sarımsak|Domates|Kapya ve yeşil biber|Maydanoz|Biber salçası|İsot, karabiber, tuz", "Thin dough (flour, yeast, water, salt)|Minced lamb|Garlic|Tomatoes|Red and green peppers|Parsley|Pepper paste|Isot, black pepper, salt"],
  "Gaziantep|Beyran": ["Kuzu gerdan veya incik eti|Pirinç|Sarımsak|Et suyu|İç yağı veya tereyağı|Pul biber|Karabiber|Limon|Tuz", "Lamb neck or shank|Rice|Garlic|Meat stock|Suet or butter|Chili flakes|Black pepper|Lemon|Salt"],
  "Gaziantep|Katmer": ["İnce açılmış hamur (un, su, tuz)|Kaymak|Boz Antep fıstığı|Toz şeker|Sade yağ (tereyağı)", "Paper-thin dough (flour, water, salt)|Clotted cream|Green Antep pistachios|Granulated sugar|Clarified butter"],
  "Gaziantep|Ali Nazik": ["Közlenmiş patlıcan|Süzme yoğurt|Sarımsak|Kuşbaşı veya kıyma kuzu eti|Tereyağı|Biber salçası|Pul biber, tuz", "Roasted eggplant|Strained yoghurt|Garlic|Diced or minced lamb|Butter|Pepper paste|Chili flakes, salt"],

  // 28 - Giresun
  "Giresun|Hamsi Böreği": ["Taze hamsi|Pirinç|Soğan|Maydanoz|Yufka|Tereyağı|Süt|Yumurta|Tuz, karabiber", "Fresh anchovies|Rice|Onion|Parsley|Phyllo sheets|Butter|Milk|Egg|Salt, black pepper"],
  "Giresun|Karalahana Çorbası": ["Karalahana|Barbunya veya kuru fasulye|Mısır yarması|Mısır unu|Soğan|İç yağı veya tereyağı|Salça|Acı biber, tuz", "Collard greens|Cranberry or white beans|Cracked corn|Cornmeal|Onion|Suet or butter|Tomato paste|Hot pepper, salt"],
  "Giresun|Fındık": ["Giresun tombul fındığı", "Giresun plump hazelnuts"],
  "Giresun|Kuymak": ["Mısır unu|Köy tereyağı|Kolot veya telli peynir|Su|Tuz", "Cornmeal|Village butter|Kolot or string cheese|Water|Salt"],
  "Giresun|Pide": ["Un, maya, su, tuz|Kıyma veya kuşbaşı et|Soğan|Biber, domates|Kaşar peyniri (peynirli için)|Tereyağı", "Flour, yeast, water, salt|Mince or diced meat|Onion|Peppers, tomatoes|Kashar cheese|Butter"],

  // 29 - Gümüşhane
  "Gümüşhane|Pestil ve Köme": ["Dut şırası|Bal|Süt|Un|Ceviz içi (köme için)|Fındık içi (isteğe bağlı)", "Mulberry must|Honey|Milk|Flour|Walnuts (for köme)|Hazelnuts (optional)"],
  "Gümüşhane|Sirton": ["İnce sac yufkası|Süzme yoğurt|Sarımsak|Tereyağı|Et suyu|Pul biber|Tuz", "Thin flatbread (yufka)|Strained yoghurt|Garlic|Butter|Meat stock|Chili flakes|Salt"],
  "Gümüşhane|Lemis": ["Un|Su|Tuz|Çökelek veya beyaz peynir|Pazı veya ıspanak (isteğe bağlı)|Tereyağı", "Flour|Water|Salt|Curd or white cheese|Chard or spinach (optional)|Butter"],
  "Gümüşhane|Kuşburnu Çayı": ["Kurutulmuş yabani kuşburnu|Su|Bal veya şeker (isteğe bağlı)", "Dried wild rosehips|Water|Honey or sugar (optional)"],
  "Gümüşhane|Gendime Çorbası": ["Aşurelik buğday (gendime)|Süzme yoğurt|Nohut|Tereyağı|Kuru nane|Un|Tuz|Su", "Cracked wheat (gendime)|Strained yoghurt|Chickpeas|Butter|Dried mint|Flour|Salt|Water"],

  // 30 - Hakkari
  "Hakkari|Doğaba": ["Kuşbaşı kuzu eti|Nohut|Aşurelik buğday|Süzme yoğurt|Köfte (kıyma, bulgur)|Tereyağı|Kuru nane|Tuz", "Diced lamb|Chickpeas|Cracked wheat|Strained yoghurt|Meatballs (mince, bulgur)|Butter|Dried mint|Salt"],
  "Hakkari|Kiris": ["Un|Su|Tuz|Otlu peynir veya lor|Soğan|Tereyağı", "Flour|Water|Salt|Herbed or curd cheese|Onion|Butter"],
  "Hakkari|Keledoş": ["Kurut (kurutulmuş yoğurt)|Aşurelik buğday|Nohut|Mercimek|Kuşbaşı et|Ak pancar ve yöresel otlar|Soğan|Tereyağı|Pul biber, tuz", "Kurut (dried yoghurt)|Cracked wheat|Chickpeas|Lentils|Diced meat|Wild herbs and chard|Onion|Butter|Chili flakes, salt"],
  "Hakkari|Hakkari Balı": ["Yüksek yayla çiçek nektarı (ham süzme/petek bal)", "Highland wildflower nectar (raw/comb honey)"],
  "Hakkari|Cevizli Sucuk": ["Üzüm şırası|Ceviz içi|Un|Nişasta|Pekmez", "Grape must|Walnuts|Flour|Starch|Molasses"],

  // 31 - Hatay
  "Hatay|Künefe": ["Yaş tel kadayıf|Tuzsuz Hatay künefe peyniri|Tereyağı (sade yağ)|Şerbet (toz şeker, su, limon)|Antep fıstığı", "Fresh shredded kadayıf|Unsalted Hatay künefe cheese|Clarified butter|Syrup (sugar, water, lemon)|Pistachios"],
  "Hatay|Tepsi Kebabı": ["Orta yağlı kuzu-dana kıyma|Kapya biber|Sarımsak|Maydanoz|Biber salçası|Domates|Yeşil biber|Karabiber, pul biber, tuz", "Lamb-beef mince|Red bell pepper|Garlic|Parsley|Pepper paste|Tomatoes|Green peppers|Black pepper, chili flakes, salt"],
  "Hatay|Humus": ["Haşlanmış nohut|Tahin|Sarımsak|Limon suyu|Kimyon|Zeytinyağı|Pul biber|Tuz|Tereyağı ve çam fıstığı (isteğe bağlı)", "Boiled chickpeas|Tahini|Garlic|Lemon juice|Cumin|Olive oil|Chili flakes|Salt|Butter and pine nuts (optional)"],
  "Hatay|Oruk": ["İnce köftelik bulgur|Yağsız kıyma|İrmik|Soğan|Ceviz içi|Biber salçası|Kimyon, yenibahar, karabiber, tuz|Sıvı yağ", "Fine bulgur|Lean mince|Semolina|Onion|Walnuts|Pepper paste|Cumin, allspice, black pepper, salt|Oil"],
  "Hatay|Biberli Ekmek": ["Un, maya, su, tuz (hamur)|Biber salçası|Soğan|Çökelek|Susam|Zeytinyağı|Kimyon, zahter (kekik)|Tuz", "Flour, yeast, water, salt (dough)|Pepper paste|Onion|Curd cheese|Sesame|Olive oil|Cumin, wild thyme|Salt"],

  // 32 - Isparta
  "Isparta|Kabune Pilavı": ["Pirinç|Haşlanmış kuzu eti (tiftiklenmiş)|Haşlanmış nohut|Soğan|Tereyağı|Et suyu|Karabiber|Tuz", "Rice|Shredded boiled lamb|Boiled chickpeas|Onion|Butter|Meat stock|Black pepper|Salt"],
  "Isparta|Banak": ["Kemikli kuzu eti|Tırnak pide veya yufka|Et suyu|Sarımsak|Tereyağı|Sirke (isteğe bağlı)|Tuz, karabiber", "Bone-in lamb|Pide bread or yufka|Meat stock|Garlic|Butter|Vinegar (optional)|Salt, black pepper"],
  "Isparta|Gül Reçeli": ["Taze Isparta gülü yaprağı|Toz şeker|Su|Limon suyu", "Fresh Isparta rose petals|Granulated sugar|Water|Lemon juice"],
  "Isparta|Fırın Kebabı": ["Kuzu eti (kaburga ve kol)|Su|Tuz|Pide ekmeği", "Lamb (ribs and shoulder)|Water|Salt|Pide bread"],
  "Isparta|Haşhaşlı Pide": ["Un, maya, su, tuz|Sarı haşhaş ezmesi|Sıvı yağ|Ceviz içi (isteğe bağlı)|Pekmez veya şeker", "Flour, yeast, water, salt|Yellow poppy seed paste|Vegetable oil|Walnuts (optional)|Molasses or sugar"],

  // 33 - Mersin
  "Mersin|Tantuni": ["İnce doğranmış dana veya kuzu eti|Pamuk yağı veya sıvı yağ|Toz kırmızı biber|Lavaş veya somun ekmek|Domates|Soğan|Maydanoz|Sumak, limon, tuz", "Finely diced beef or lamb|Cottonseed or vegetable oil|Paprika|Lavash or bread|Tomatoes|Onion|Parsley|Sumac, lemon, salt"],
  "Mersin|Cezerye": ["Havuç|Toz şeker|Ceviz veya Antep fıstığı|Tarçın, zencefil, karanfil|Hindistan cevizi rendesi", "Carrots|Granulated sugar|Walnuts or pistachios|Cinnamon, ginger, cloves|Grated coconut"],
  "Mersin|Kerebiç": ["İrmik|Un|Tereyağı|Sıvı yağ|Antep fıstığı veya ceviz|Pudra şekeri|Çöven otu kökü (beyaz köpük için)|Tarçın", "Semolina|Flour|Butter|Vegetable oil|Pistachios or walnuts|Powdered sugar|Soapwort root (for foam)|Cinnamon"],
  "Mersin|Batırık": ["İnce bulgur|Kavrulmuş susam|Yer fıstığı veya ceviz|Tahin|Domates|Salatalık|Maydanoz, taze soğan|Nar ekşisi, limon|Biber salçası, tuz", "Fine bulgur|Roasted sesame|Peanuts or walnuts|Tahini|Tomatoes|Cucumber|Parsley, spring onion|Pomegranate molasses, lemon|Pepper paste, salt"],
  "Mersin|Şalgam": ["Mor havuç|Şalgam turpu|Bulgur unu veya bulgur|Ekşi hamur|Kaya tuzu|Su|Acı süs biberi (isteğe bağlı)", "Purple carrots|Turnip|Bulgur flour or bulgur|Sourdough starter|Rock salt|Water|Hot chili pepper (optional)"],

  // 34 - İstanbul
  "İstanbul|Sultanahmet Köftesi": ["Dana kıyma|Bayat ekmek içi|Soğan|Sarımsak|Kimyon|Karabiber|Tuz|Piyazlık kuru fasulye ve soğan (yanında)", "Ground beef|Stale breadcrumbs|Onion|Garlic|Cumin|Black pepper|Salt|Bean and onion salad (on the side)"],
  "İstanbul|Balık Ekmek": ["Taze uskumru fileto|Yarım somun ekmek|Kuru soğan|Domates|Yeşil marul|Limon suyu|Tuz|Sıvı yağ", "Fresh mackerel fillet|Half loaf of bread|Onion|Tomato|Lettuce|Lemon juice|Salt|Vegetable oil"],
  "İstanbul|Kanlıca Yoğurdu": ["Tam yağlı inek/manda sütü|Yoğurt mayası|Pudra şekeri (servis için)", "Whole cow/buffalo milk|Yoghurt starter|Powdered sugar (for serving)"],
  "İstanbul|Vefa Bozası": ["Darı veya bulgur|Su|Toz şeker|Boza mayası|Tarçın|Sarı leblebi (üzerine)", "Millet or bulgur|Water|Granulated sugar|Boza starter|Cinnamon|Roasted chickpeas (topping)"],
  "İstanbul|Simit": ["Un|Su|Yaş maya|Tuz|Üzüm pekmezi|Kavrulmuş susam", "Flour|Water|Fresh yeast|Salt|Grape molasses|Roasted sesame seeds"],

  // 35 - İzmir
  "İzmir|Boyoz": ["Un|Su|Tuz|Sıvı yağ|Tahin (isteğe bağlı)|Haşlanmış yumurta (servis için)", "Flour|Water|Salt|Vegetable oil|Tahini (optional)|Boiled egg (for serving)"],
  "İzmir|Kumru": ["Susamlı kumru ekmeği|Tulum peyniri|Sucuk|Salam|Sosis|Domates|Yeşil biber|Turşu|Ketçap, mayonez", "Sesame kumru bread|Tulum cheese|Turkish sausage|Salami|Frankfurter|Tomato|Green pepper|Pickles|Ketchup, mayo"],
  "İzmir|İzmir Köfte": ["Dana kıyma|Bayat ekmek içi|Soğan|Sarımsak|Maydanoz|Patates|Domates|Yeşil biber|Domates salçası|Kimyon, karabiber, tuz", "Ground beef|Stale breadcrumbs|Onion|Garlic|Parsley|Potatoes|Tomatoes|Green peppers|Tomato paste|Cumin, black pepper, salt"],
  "İzmir|Lokma": ["Un|Ilık su|Yaş maya|Toz şeker|Tuz|Sıvı yağ (kızartmak için)|Şerbet (şeker, su, limon)|Tarçın", "Flour|Warm water|Fresh yeast|Granulated sugar|Salt|Oil (for frying)|Syrup (sugar, water, lemon)|Cinnamon"],
  "İzmir|Enginar Dolması": ["Taze enginar|Pirinç|Soğan|Dereotu|Taze nane|Dolmalık fıstık|Kuş üzümü|Zeytinyağı|Limon suyu|Tuz, toz şeker", "Fresh artichokes|Rice|Onion|Dill|Fresh mint|Pine nuts|Currants|Olive oil|Lemon juice|Salt, sugar"],

  // 36 - Kars
  "Kars|Kars Kaşarı": ["Yüksek yayla inek sütü|Doğal şirden mayası|Kaya tuzu", "Highland cow milk|Natural calf rennet|Rock salt"],
  "Kars|Kaz Eti": ["Kurutulmuş tuzlu kaz eti|Su|Bulgur|Kaz yağı|Soğan|Tereyağı", "Dried salted goose meat|Water|Bulgur|Goose fat|Onion|Butter"],
  "Kars|Hangel": ["Un|Yumurta|Su|Tuz|Kuru soğan|Tereyağı|Sarımsaklı yoğurt|Pul biber", "Flour|Egg|Water|Salt|Onion|Butter|Garlic yoghurt|Chili flakes"],
  "Kars|Evelik Çorbası": ["Kurutulmuş evelik otu|Yeşil mercimek|Erişte (veya bulgur)|Soğan|Domates salçası|Tereyağı|Kuru nane, pul biber|Tuz", "Dried evelik (dock leaf)|Green lentils|Noodles (or bulgur)|Onion|Tomato paste|Butter|Dried mint, chili flakes|Salt"],
  "Kars|Kars Balı": ["Kafkas arısı yayla çiçek nektarı (ham bal)", "Caucasian bee highland wildflower honey"],

  // 37 - Kastamonu
  "Kastamonu|Etli Ekmek": ["Un|Su|Tuz|Dana kıyma|Soğan|Maydanoz|Karabiber|Tereyağı", "Flour|Water|Salt|Ground beef|Onion|Parsley|Black pepper|Butter"],
  "Kastamonu|Banduma": ["Sac yufkası|Haşlanmış köy tavuğu veya hindi|Tavuk suyu|Tereyağı|Ceviz içi|Tuz", "Thin flatbread (yufka)|Boiled village chicken or turkey|Chicken stock|Butter|Walnuts|Salt"],
  "Kastamonu|Siyez Bulguru Pilavı": ["Siyez bulguru|Tereyağı|Soğan|Domates|Yeşil biber|Et veya tavuk suyu|Tuz, karabiber", "Einkorn (siyez) bulgur|Butter|Onion|Tomato|Green pepper|Meat or chicken stock|Salt, black pepper"],
  "Kastamonu|Taşköprü Sarımsağı": ["Taze Taşköprü sarımsağı", "Fresh Taşköprü garlic"],
  "Kastamonu|Çekme Helva": ["Un|Toz şeker|Tereyağı|Su|Limon suyu|Antep fıstığı (isteğe bağlı)", "Flour|Granulated sugar|Butter|Water|Lemon juice|Pistachios (optional)"],

  // 38 - Kayseri
  "Kayseri|Kayseri Mantısı": ["Un, yumurta, su, tuz (hamur)|Dana kıyma|Soğan|Karabiber|Sarımsaklı yoğurt|Tereyağı|Domates salçası|Kuru nane, sumak, pul biber", "Flour, egg, water, salt (dough)|Ground beef|Onion|Black pepper|Garlic yoghurt|Butter|Tomato paste|Dried mint, sumac, chili flakes"],
  "Kayseri|Pastırma": ["Dana antrikot veya kontrfile eti|Kaya tuzu|Çemen unu (buyotu)|Sarımsak|Toz kırmızı biber|Kimyon", "Beef ribeye or sirloin|Rock salt|Fenugreek flour (çemen)|Garlic|Paprika|Cumin"],
  "Kayseri|Sucuk": ["Dana eti ve yağ|Sarımsak|Kimyon|Karabiber|Tatlı ve acı kırmızı biber|Yenibahar|Tuz|Doğal bağırsak kılıfı", "Beef and fat|Garlic|Cumin|Black pepper|Sweet and hot paprika|Allspice|Salt|Natural casing"],
  "Kayseri|Yağlama": ["Un, maya, su, tuz (şebit/lavaş)|Dana kıyma|Soğan|Domates|Biber|Domates salçası|Sarımsaklı yoğurt|Tereyağı|Baharat, tuz", "Flour, yeast, water, salt (flatbread)|Ground beef|Onion|Tomatoes|Peppers|Tomato paste|Garlic yoghurt|Butter|Spices, salt"],
  "Kayseri|Nevzine Tatlısı": ["Un|Tereyağı|Sıvı yağ|Süt|Tahin|Ceviz içi|Kabartma tozu|Üzüm pekmezi|Toz şeker, su, limon", "Flour|Butter|Vegetable oil|Milk|Tahini|Walnuts|Baking powder|Grape molasses|Sugar, water, lemon"],

  // 39 - Kırklareli
  "Kırklareli|Kırklareli Köftesi": ["Dana ve kuzu kıyma|Bayat ekmek içi|Soğan|Sarımsak|Kimyon|Karabiber|Tuz", "Beef and lamb mince|Stale breadcrumbs|Onion|Garlic|Cumin|Black pepper|Salt"],
  "Kırklareli|Hardaliye": ["Kırmızı üzüm (Papazkarası vb.)|Siyah hardal tohumu|Vişne yaprağı", "Red grapes|Black mustard seeds|Sour cherry leaves"],
  "Kırklareli|Peynir Helvası": ["Tuzsuz taze peynir|İrmik|Toz şeker|Tereyağı|Yumurta sarısı", "Unsalted fresh cheese|Semolina|Granulated sugar|Butter|Egg yolk"],
  "Kırklareli|Kıvırcık Kuzu Eti": ["Trakya kıvırcık kuzu eti|Deniz tuzu|Taze kekik|Sarımsak|Zeytinyağı", "Thrace kıvırcık lamb|Sea salt|Fresh thyme|Garlic|Olive oil"],
  "Kırklareli|Bulama": ["Üzüm pekmezi|Çöven otu suyu|Ceviz içi|Susam", "Grape molasses|Soapwort root water|Walnuts|Sesame"],

  // 40 - Kırşehir
  "Kırşehir|Çullama": ["Haşlanmış tavuk|Un|Tereyağı|Tavuk suyu|Domates salçası|Pul biber|Tuz", "Boiled chicken|Flour|Butter|Chicken stock|Tomato paste|Chili flakes|Salt"],
  "Kırşehir|Kesme Aşı": ["Ev eriştesi|Yeşil mercimek|Soğan|Domates salçası|Tereyağı|Kuru nane|Pul biber|Tuz", "Homemade noodles|Green lentils|Onion|Tomato paste|Butter|Dried mint|Chili flakes|Salt"],
  "Kırşehir|Madımak": ["Taze madımak otu|Bulgur|Soğan|Salça|Tereyağı|Sarımsak|Pastırma (isteğe bağlı)|Tuz", "Fresh madımak herb|Bulgur|Onion|Tomato paste|Butter|Garlic|Pastırma (optional)|Salt"],
  "Kırşehir|Kırşehir Köftesi": ["Dana kıyma|İnce bulgur|Soğan|Maydanoz|Kimyon|Karabiber|Pul biber|Tuz", "Ground beef|Fine bulgur|Onion|Parsley|Cumin|Black pepper|Chili flakes|Salt"],
  "Kırşehir|Höşmerim": ["Un|Süt|Toz şeker|Tereyağı|Ceviz içi", "Flour|Milk|Granulated sugar|Butter|Walnuts"],

  // 41 - Kocaeli
  "Kocaeli|Pişmaniye": ["Toz şeker|Un|Tereyağı|Su|Limon suyu|Antep fıstığı veya kakao (isteğe bağlı)", "Granulated sugar|Flour|Butter|Water|Lemon juice|Pistachios or cocoa (optional)"],
  "Kocaeli|Maşukiye Alabalığı": ["Taze alabalık|Tereyağı|Sarımsak|Mantar|Kaşar peyniri|Domates, yeşil biber|Limon|Tuz, karabiber", "Fresh trout|Butter|Garlic|Mushrooms|Kashar cheese|Tomato, green pepper|Lemon|Salt, black pepper"],
  "Kocaeli|Kandıra Yoğurdu": ["Manda ve inek sütü|Doğal yoğurt mayası", "Buffalo and cow milk|Natural yoghurt starter"],
  "Kocaeli|Ciğceli Kavurma": ["Kuşbaşı et|Kuru soğan|Tereyağı|Süt kaymağı (ciğce)|Tuz, karabiber", "Diced meat|Onion|Butter|Milk cream (ciğce)|Salt, black pepper"],
  "Kocaeli|Ereğli Pidesi": ["Un, maya, su, tuz|Kıyma veya peynir|Soğan|Tereyağı|Yumurta (isteğe bağlı)", "Flour, yeast, water, salt|Mince or cheese|Onion|Butter|Egg (optional)"],

  // 42 - Konya
  "Konya|Etli Ekmek": ["Un, maya, su, tuz (ince hamur)|Dana kıyma|Domates|Yeşil biber|Soğan|Maydanoz|Tuz, karabiber", "Flour, yeast, water, salt (thin dough)|Ground beef|Tomatoes|Green peppers|Onion|Parsley|Salt, black pepper"],
  "Konya|Fırın Kebabı": ["Kuzu eti (kaburga ve ön kol)|Kaya tuzu|Tırnak pide|Kuru soğan", "Lamb (ribs and shoulder)|Rock salt|Pide bread|Onion"],
  "Konya|Bamya Çorbası": ["Kurutulmuş çiçek bamya|Kuşbaşı kuzu eti|Soğan|Domates salçası|Limon suyu|Tereyağı|Et suyu|Tuz", "Dried baby okra|Diced lamb|Onion|Tomato paste|Lemon juice|Butter|Meat stock|Salt"],
  "Konya|Mevlâna Şekeri": ["Toz şeker|Su|Limon tuzu|Doğal aroma (bergamot, gül, nane vb.)", "Granulated sugar|Water|Citric acid|Natural flavorings (bergamot, rose, mint etc.)"],
  "Konya|Tirit": ["Bayat ekmek veya pide|Kuşbaşı dana/kuzu eti|Et suyu|Sarımsaklı yoğurt|Soğan|Sumak|Maydanoz|Domates|Tereyağı", "Stale bread or pide|Diced beef/lamb|Meat stock|Garlic yoghurt|Onion|Sumac|Parsley|Tomato|Butter"],

  // 43 - Kütahya
  "Kütahya|Sıkıcık Çorbası": ["İnce bulgur|Tarhana|Kuru soğan|Domates salçası|Tereyağı|Sarımsaklı yoğurt|Kuru nane|Tuz", "Fine bulgur|Tarhana|Onion|Tomato paste|Butter|Garlic yoghurt|Dried mint|Salt"],
  "Kütahya|Cimcik": ["Un|Yumurta|Su|Tuz|Sarımsaklı yoğurt|Tereyağı|Pul biber, nane", "Flour|Egg|Water|Salt|Garlic yoghurt|Butter|Chili flakes, mint"],
  "Kütahya|Haşhaşlı Gözleme": ["Un|Su|Tuz|Sıvı yağ|Sarı haşhaş ezmesi|Tereyağı", "Flour|Water|Salt|Vegetable oil|Yellow poppy seed paste|Butter"],
  "Kütahya|Tosunum": ["Un|Su|Tuz|Haşlanmış yeşil mercimek|Soğan|Haşhaş ezmesi|Sıvı yağ", "Flour|Water|Salt|Boiled green lentils|Onion|Poppy seed paste|Vegetable oil"],
  "Kütahya|Kütahya Güveci": ["Kuşbaşı kuzu veya dana eti|Patlıcan|Patates|Domates|Yeşil biber|Sarımsak|Arpacık soğan|Tereyağı|Domates salçası, tuz", "Diced lamb or beef|Eggplant|Potatoes|Tomatoes|Green peppers|Garlic|Shallots|Butter|Tomato paste, salt"],

  // 44 - Malatya
  "Malatya|Malatya Kayısısı": ["Taze veya gün kurusu Malatya kayısısı", "Fresh or sun-dried Malatya apricots"],
  "Malatya|Analı Kızlı": ["İnce köftelik bulgur|Yarma|Dana kıyma|Soğan|Nohut|Domates ve biber salçası|Reyhan|Tereyağı|Limon veya nar ekşisi|Tuz, pul biber", "Fine bulgur|Cracked wheat|Ground beef|Onion|Chickpeas|Tomato and pepper paste|Purple basil|Butter|Lemon or pomegranate molasses|Salt, chili flakes"],
  "Malatya|Kağıt Kebabı": ["Kemikli kuzu eti (göğüs ve kaburga)|Kuyruk yağı|Kaya tuzu|Yağlı kağıt|Lavaş", "Bone-in lamb (brisket and ribs)|Tail fat|Rock salt|Parchment paper|Lavash"],
  "Malatya|Kiraz Yaprağı Sarması": ["Taze veya salamura kiraz yaprağı|İnce bulgur|Soğan|Tereyağı|Süzme yoğurt (ayranlı sos)|Kuru nane, pul biber|Tuz", "Fresh or brined cherry leaves|Fine bulgur|Onion|Butter|Strained yoghurt|Dried mint, chili flakes|Salt"],
  "Malatya|Malatya Köftesi": ["İnce köftelik bulgur|Dana kıyma|Soğan|Un|Domates salçası|Maydanoz|Reyhan|Tuz, pul biber", "Fine bulgur|Ground beef|Onion|Flour|Tomato paste|Parsley|Purple basil|Salt, chili flakes"],

  // 45 - Manisa
  "Manisa|Mesir Macunu": ["41 çeşit baharat ve şifalı ot (tarçın, zencefil, karanfil, kakule, yenibahar, karabiber, safran, kişniş, çörek otu, rezene vb.)|Toz şeker|Su|Limon suyu", "41 spices and herbs (cinnamon, ginger, cloves, cardamom, allspice, black pepper, saffron, coriander, fennel etc.)|Granulated sugar|Water|Lemon juice"],
  "Manisa|Manisa Kebabı": ["Kuzu ve dana kıyma|Tırnak pide|Domates|Yeşil biber|Süzme yoğurt|Tereyağı|Sumaklı soğan|Maydanoz|Tuz, karabiber", "Lamb and beef mince|Pide bread|Tomatoes|Green peppers|Strained yoghurt|Butter|Sumac onions|Parsley|Salt, black pepper"],
  "Manisa|Akhisar Köftesi": ["Dana kıyma|Soğan|Tuz|Pide ekmeği|Sumak|Domates, biber|Tereyağı", "Ground beef|Onion|Salt|Pide bread|Sumac|Tomatoes, peppers|Butter"],
  "Manisa|Sultaniye Üzümü": ["Taze veya kuru çekirdeksiz Sultaniye üzümü", "Fresh or dried seedless Sultana grapes"],
  "Manisa|Sinkonta": ["Bal kabağı|Kuru soğan|Zeytinyağı|Domates salçası|Biber salçası|Sarımsak|Süzme yoğurt|Tuz, pul biber", "Pumpkin|Onion|Olive oil|Tomato paste|Pepper paste|Garlic|Strained yoghurt|Salt, chili flakes"],

  // 46 - Kahramanmaraş
  "Kahramanmaraş|Maraş Dondurması": ["Keçi sütü|Doğal dağ salebi|Toz şeker", "Goat milk|Wild orchid salep|Granulated sugar"],
  "Kahramanmaraş|Tarhana": ["Dövme buğday (yarma)|Süzme yoğurt|Kekik|Tuz|Su", "Cracked wheat (dövme)|Strained yoghurt|Thyme|Salt|Water"],
  "Kahramanmaraş|Eli Böğründe": ["Kuşbaşı kuzu eti|Kuyruk yağı|Domates|Yeşil biber|Kuru soğan|Sarımsak|Kekik, pul biber, karabiber|Tuz", "Diced lamb|Tail fat|Tomatoes|Green peppers|Onion|Garlic|Thyme, chili flakes, black pepper|Salt"],
  "Kahramanmaraş|Maraş Biberi": ["Güneşte kurutulmuş Maraş kırmızı biberi|Zeytinyağı|Tuz", "Sun-dried Maraş red chili peppers|Olive oil|Salt"],
  "Kahramanmaraş|Fıstık Ezmesi": ["Boz Antep fıstığı|Toz şeker|Su", "Green pistachios|Granulated sugar|Water"],

  // 47 - Mardin
  "Mardin|Kaburga Dolması": ["Kuzu kaburga|Pirinç|Badem|Kuşbaşı et|Soğan|Tereyağı|Reyhan, tarçın, yenibahar, karabiber|Biber salçası, tuz", "Lamb ribs|Rice|Almonds|Diced meat|Onion|Butter|Purple basil, cinnamon, allspice, black pepper|Pepper paste, salt"],
  "Mardin|İkbebet": ["İnce köftelik bulgur|İrmik|Dana kıyma|Soğan|Ceviz içi|Pul biber, yenibahar, karabiber|Tuz", "Fine bulgur|Semolina|Ground beef|Onion|Walnuts|Chili flakes, allspice, black pepper|Salt"],
  "Mardin|Sembusek": ["Un|Su|Tuz|Kuzu kıyma|Soğan|Domates|Biber|Maydanoz|Salça|Pul biber, yenibahar, karabiber", "Flour|Water|Salt|Minced lamb|Onion|Tomato|Pepper|Parsley|Paste|Chili flakes, allspice, black pepper"],
  "Mardin|Mardin Kahvesi": ["Kavrulmuş ince çekilmiş kahve|Kakule (veya mırra özütü)|Su", "Finely ground dark-roasted coffee|Cardamom (or mırra extract)|Water"],
  "Mardin|Badem Şekeri": ["Yerli tatlı badem|Toz şeker|Tarçın|Hayalet/mavi doğal renk (isteğe bağlı)", "Local sweet almonds|Granulated sugar|Cinnamon|Natural food color (optional)"],

  // 48 - Muğla
  "Muğla|Çökertme Kebabı": ["Dana bonfile veya biftek|Kibrit patates|Süzme yoğurt|Sarımsak|Domates sosu|Tereyağı|Kekik, pul biber, tuz", "Beef tenderloin or steak|Matchstick potatoes|Strained yoghurt|Garlic|Tomato sauce|Butter|Thyme, chili flakes, salt"],
  "Muğla|Muğla Köftesi": ["Dana kıyma|Bayat ekmek içi|Soğan|Sarımsak|Maydanoz|Kimyon, karabiber, tuz", "Ground beef|Stale breadcrumbs|Onion|Garlic|Parsley|Cumin, black pepper, salt"],
  "Muğla|Keşkek": ["Aşurelik buğday|Dana veya tavuk eti|Tereyağı|Soğan|Kırmızı toz biber|Tuz", "Cracked wheat|Beef or chicken|Butter|Onion|Paprika|Salt"],
  "Muğla|Çam Balı": ["Çam pamuklu koşnili salgısı (ham Muğla çam balı)", "Pine honeydew (raw Muğla pine honey)"],
  "Muğla|Sakızlı Dondurma": ["Süt|Toz şeker|Doğal salep|Damla sakızı", "Milk|Granulated sugar|Natural salep|Mastic gum"],

  // 49 - Muş
  "Muş|Muş Köftesi": ["Yağsız dana eti (veya kıyma)|İnce bulgur|Soğan|Maydanoz|Reyhan|Domates salçası|Tereyağı|Tuz, pul biber", "Lean beef (or mince)|Fine bulgur|Onion|Parsley|Purple basil|Tomato paste|Butter|Salt, chili flakes"],
  "Muş|Keledoş": ["Kurut|Aşurelik buğday|Nohut|Mercimek|Kuşbaşı et|Ak pancar|Soğan|Tereyağı|Pul biber, tuz", "Kurut (dried yoghurt)|Cracked wheat|Chickpeas|Lentils|Diced meat|Wild chard|Onion|Butter|Chili flakes, salt"],
  "Muş|Herse": ["Aşurelik buğday (dövme)|Kuzu veya dana eti (veya tavuk)|Tereyağı|Pul biber|Tuz", "Cracked wheat|Lamb or beef (or chicken)|Butter|Chili flakes|Salt"],
  "Muş|Muş Lalesi Balı": ["Yüksek yayla çiçek nektarı (ham süzme bal)", "Highland wildflower nectar (raw honey)"],
  "Muş|Ayran Aşı": ["Aşurelik buğday|Süzme yoğurt|Nohut|Taze nane|Tuz|Su", "Cracked wheat|Strained yoghurt|Chickpeas|Fresh mint|Salt|Water"],

  // 50 - Nevşehir
  "Nevşehir|Testi Kebabı": ["Kuşbaşı kuzu veya dana eti|Arpacık soğan|Sarımsak|Domates|Yeşil biber|Patates|Tereyağı|Salça|Kekik, karabiber, tuz", "Diced lamb or beef|Shallots|Garlic|Tomatoes|Green peppers|Potatoes|Butter|Tomato paste|Thyme, black pepper, salt"],
  "Nevşehir|Nevşehir Tavası": ["Kuşbaşı kuzu eti|Yeşil biber|Domates|Sarımsak|Kuyruk yağı|Tereyağı|Pul biber, karabiber, tuz", "Diced lamb|Green peppers|Tomatoes|Garlic|Tail fat|Butter|Chili flakes, black pepper, salt"],
  "Nevşehir|Düğün Çorbası": ["Haşlanmış kuzu eti|Un|Tereyağı|Yumurta sarısı|Süzme yoğurt|Limon suyu|Et suyu|Pul biber, tuz", "Boiled lamb|Flour|Butter|Egg yolk|Strained yoghurt|Lemon juice|Meat stock|Chili flakes, salt"],
  "Nevşehir|Avanos Çömleğinde Güveç": ["Kuşbaşı kuzu/dana eti|Patlıcan|Patates|Domates|Biber|Soğan|Sarımsak|Tereyağı|Salça|Tuz, kekik", "Diced lamb/beef|Eggplant|Potatoes|Tomatoes|Peppers|Onion|Garlic|Butter|Tomato paste|Salt, thyme"],
  "Nevşehir|Köftür": ["Üzüm pekmezi|Un|Nişasta|Su|Ceviz içi (isteğe bağlı)", "Grape molasses|Flour|Starch|Water|Walnuts (optional)"],

  // 51 - Niğde
  "Niğde|Niğde Tavası": ["Kuşbaşı kuzu eti|Yeşil sivri biber|Domates|Sarımsak|Kuyruk yağı|Tuz|Karabiber", "Diced lamb|Green peppers|Tomatoes|Garlic|Tail fat|Salt|Black pepper"],
  "Niğde|Niğde Gazozu": ["Karbonatlı su|Toz şeker|Sitrik asit|Doğal ahududu ve meyve aroması", "Carbonated water|Granulated sugar|Citric acid|Natural raspberry and fruit flavoring"],
  "Niğde|Söğürme": ["Patlıcan|Yeşil biber|Domates|Sarımsak|Kuşbaşı kuzu eti (isteğe bağlı)|Tereyağı|Tuz, karabiber", "Eggplant|Green peppers|Tomatoes|Garlic|Diced lamb (optional)|Butter|Salt, black pepper"],
  "Niğde|Ayva Boranası": ["Ayva|Kuşbaşı kuzu eti|Nohut|Soğan|Üzüm pekmezi|Tereyağı|Domates salçası|Tuz", "Quince|Diced lamb|Chickpeas|Onion|Grape molasses|Butter|Tomato paste|Salt"],
  "Niğde|Köfter": ["Üzüm şırası (pekmez)|Un|Nişasta|Ceviz içi (isteğe bağlı)", "Grape must (molasses)|Flour|Starch|Walnuts (optional)"],

  // 52 - Ordu
  "Ordu|Ordu Pidesi": ["Un, maya, su, tuz|Kıyma veya kuşbaşı et|Soğan|Biber|Domates|Kaşar veya yöresel peynir|Tereyağı", "Flour, yeast, water, salt|Mince or diced meat|Onion|Peppers|Tomatoes|Kashar or local cheese|Butter"],
  "Ordu|Hamsi Buğulama": ["Taze hamsi|Kuru soğan|Domates|Limon|Yeşil biber|Maydanoz|Tereyağı|Zeytinyağı|Tuz, karabiber", "Fresh anchovies|Onion|Tomatoes|Lemon|Green peppers|Parsley|Butter|Olive oil|Salt, black pepper"],
  "Ordu|Karalahana Döşemesi": ["Karalahana|Mısır yarması|Kuru fasulye|Soğan|İç yağı veya tereyağı|Domates salçası|Pul biber, tuz", "Collard greens|Cracked corn|White beans|Onion|Suet or butter|Tomato paste|Chili flakes, salt"],
  "Ordu|Fındık": ["Ordu tombul fındığı", "Ordu plump hazelnuts"],
  "Ordu|Mısır Ekmeği": ["Mısır unu|Buğday unu|Süt veya yoğurt|Sıvı yağ|Kabartma tozu|Tuz|Sıcak su", "Cornmeal|Wheat flour|Milk or yoghurt|Vegetable oil|Baking powder|Salt|Warm water"],

  // 53 - Rize
  "Rize|Rize Kavurması": ["Dana veya koyun eti|İç yağı veya tereyağı|Kaya tuzu", "Beef or mutton|Suet or butter|Rock salt"],
  "Rize|Muhlama": ["Mısır unu|Köy tereyağı|Kolot veya telli peynir|Su|Tuz", "Cornmeal|Village butter|Kolot or string cheese|Water|Salt"],
  "Rize|Hamsikoli": ["Taze hamsi|Mısır unu|Pazı veya ıspanak|Taze soğan|Maydanoz|Nane|Zeytinyağı|Tuz, karabiber", "Fresh anchovies|Cornmeal|Chard or spinach|Spring onions|Parsley|Mint|Olive oil|Salt, black pepper"],
  "Rize|Laz Böreği": ["Baklavalık yufka|Tereyağı|Süt|Un|Yumurta|Toz şeker|Vanilya|Şerbet (şeker, su, limon)", "Phyllo dough|Butter|Milk|Flour|Eggs|Granulated sugar|Vanilla|Syrup (sugar, water, lemon)"],
  "Rize|Rize Çayı": ["Rize siyah çay yaprağı|Yumuşak içme suyu", "Rize black tea leaves|Soft drinking water"],

  // 54 - Sakarya
  "Sakarya|Islama Köfte": ["Dana kıyma|Bayat ekmek içi|Soğan|Tereyağı|Kemik suyu|Toz kırmızı biber|Dilimlenmiş ekmek|Kimyon, karabiber, tuz", "Ground beef|Stale breadcrumbs|Onion|Butter|Bone broth|Paprika|Sliced bread|Cumin, black pepper, salt"],
  "Sakarya|Dartılı Keşkek": ["Aşurelik buğday|Tavuk veya dana eti|Dartı (kaymak tereyağı sosu)|Tereyağı|Toz kırmızı biber|Tuz", "Cracked wheat|Chicken or beef|Dartı (caramelized cream butter)|Butter|Paprika|Salt"],
  "Sakarya|Kabak Tatlısı": ["Adapazarı bal kabağı|Toz şeker|Tahin|Ceviz içi|Kaymak (isteğe bağlı)", "Adapazarı pumpkin|Granulated sugar|Tahini|Walnuts|Clotted cream (optional)"],
  "Sakarya|Köstebek Pastası": ["Un|Kakao|Yumurta|Toz şeker|Süt|Sıvı yağ|Kabartma tozu|Muz|Krem şanti|Çikolata parçaları", "Flour|Cocoa|Eggs|Granulated sugar|Milk|Vegetable oil|Baking powder|Bananas|Whipped cream|Chocolate chips"],
  "Sakarya|Çerkez Tavuğu": ["Haşlanmış tavuk eti|Ceviz içi|Bayat ekmek içi|Tavuk suyu|Sarımsak|Toz kırmızı biber|Tereyağı|Tuz", "Boiled chicken|Walnuts|Stale bread|Chicken stock|Garlic|Paprika|Butter|Salt"],

  // 55 - Samsun
  "Samsun|Bafra Pidesi": ["Un, maya, su, tuz|Dana kıyma|Soğan|Tereyağı|Karabiber, tuz", "Flour, yeast, water, salt|Ground beef|Onion|Butter|Black pepper, salt"],
  "Samsun|Samsun Simidi": ["Un|Su|Yaş maya|Tuz|Üzüm pekmezi|Kavrulmuş susam", "Flour|Water|Fresh yeast|Salt|Grape molasses|Roasted sesame seeds"],
  "Samsun|Kaz Tiridi": ["Kurutulmuş kaz eti|Kaz suyu|Bulgur|Yufka (tiritlik)|Tereyağı|Soğan|Tuz", "Dried goose meat|Goose broth|Bulgur|Thin flatbread (yufka)|Butter|Onion|Salt"],
  "Samsun|Nokul": ["Un|Süt|Tereyağı|Sıvı yağ|Yaş maya|Ceviz içi|Kuru üzüm|Toz şeker|Tarçın", "Flour|Milk|Butter|Vegetable oil|Fresh yeast|Walnuts|Raisins|Granulated sugar|Cinnamon"],
  "Samsun|Hamsi Tava": ["Taze hamsi|Mısır unu|Tuz|Sıvı yağ (kızartmak için)|Limon", "Fresh anchovies|Cornmeal|Salt|Oil (for frying)|Lemon"],

  // 56 - Siirt
  "Siirt|Büryan Kebabı": ["Kemikli kuzu eti (göğüs ve kaburga)|Kaya tuzu|Su", "Bone-in lamb (brisket and ribs)|Rock salt|Water"],
  "Siirt|Perde Pilavı": ["Pirinç|Haşlanmış tavuk|Badem|Dolmalık fıstık|Kuş üzümü|Tereyağı|Un, yumurta, yoğurt (hamur için)|Yenibahar, tarçın, karabiber, tuz", "Rice|Boiled chicken|Almonds|Pine nuts|Currants|Butter|Flour, egg, yoghurt (for dough)|Allspice, cinnamon, black pepper, salt"],
  "Siirt|Siirt Fıstığı": ["Kavrulmuş Siirt fıstığı|Tuz", "Roasted Siirt pistachios|Salt"],
  "Siirt|İçli Köfte": ["İnce köftelik bulgur|Yarma|Kıyma|Soğan|Ceviz içi|Maydanoz|Biber salçası|Reyhan, pul biber, tuz", "Fine bulgur|Cracked wheat|Minced meat|Onion|Walnuts|Parsley|Pepper paste|Purple basil, chili flakes, salt"],
  "Siirt|Pervari Balı": ["Pervari yayla çiçek nektarı (ham bal)", "Pervari highland wildflower honey"],

  // 57 - Sinop
  "Sinop|Sinop Mantısı": ["Un, yumurta, su, tuz (hamur)|Dana kıyma|Soğan|Karabiber|Sarımsaklı yoğurt|Tereyağı|Ceviz içi|Pul biber", "Flour, egg, water, salt (dough)|Ground beef|Onion|Black pepper|Garlic yoghurt|Butter|Walnuts|Chili flakes"],
  "Sinop|Nokul": ["Un|Süt|Tereyağı|Yaş maya|Ceviz içi|Kuru üzüm|Toz şeker|Tarçın", "Flour|Milk|Butter|Fresh yeast|Walnuts|Raisins|Granulated sugar|Cinnamon"],
  "Sinop|Hamsi Buğulama": ["Taze hamsi|Soğan|Domates|Limon|Yeşil biber|Maydanoz|Tereyağı|Tuz, karabiber", "Fresh anchovies|Onion|Tomatoes|Lemon|Green peppers|Parsley|Butter|Salt, black pepper"],
  "Sinop|Kaşık Çıkartması": ["Un|Su|Tuz|Sarımsaklı yoğurt|Ceviz içi|Tereyağı|Pul biber", "Flour|Water|Salt|Garlic yoghurt|Walnuts|Butter|Chili flakes"],
  "Sinop|Sinop Kestanesi": ["Taze Sinop kestanesi", "Fresh Sinop chestnuts"],

  // 58 - Sivas
  "Sivas|Sivas Köftesi": ["Dana kaburga ve döş eti kıyması|Tuz|Pide ekmeği|Domates, biber", "Beef rib and brisket mince|Salt|Pide bread|Tomatoes, peppers"],
  "Sivas|Sivas Katmeri": ["Un|Süt|Su|Yaş maya|Tereyağı|Tuz|Yumurta sarısı", "Flour|Milk|Water|Fresh yeast|Butter|Salt|Egg yolk"],
  "Sivas|Madımak": ["Taze madımak otu|Bulgur|Soğan|Domates salçası|Sarımsak|Pastırma veya çemen (isteğe bağlı)|Tereyağı|Tuz", "Fresh madımak herb|Bulgur|Onion|Tomato paste|Garlic|Pastırma or çemen (optional)|Butter|Salt"],
  "Sivas|Hingel": ["Un|Yumurta|Su|Tuz|Haşlanmış patates|Soğan|Tereyağı|Pul biber|Sarımsaklı yoğurt", "Flour|Egg|Water|Salt|Boiled potatoes|Onion|Butter|Chili flakes|Garlic yoghurt"],
  "Sivas|Divriği Pilavı": ["Pirinç|Kuşbaşı kuzu eti|Nohut|Kuru üzüm|Soğan|Tereyağı|Yenibahar, tarçın, karabiber|Et suyu, tuz", "Rice|Diced lamb|Chickpeas|Raisins|Onion|Butter|Allspice, cinnamon, black pepper|Meat stock, salt"],

  // 59 - Tekirdağ
  "Tekirdağ|Tekirdağ Köftesi": ["Dana kıyma|Bayat ekmek içi|Soğan|Sarımsak|Kimyon|Karabiber|İrmik (isteğe bağlı)|Tuz", "Ground beef|Stale breadcrumbs|Onion|Garlic|Cumin|Black pepper|Semolina (optional)|Salt"],
  "Tekirdağ|Peynir Helvası": ["Tuzsuz taze peynir|İrmik|Toz şeker|Tereyağı|Yumurta sarısı", "Unsalted fresh cheese|Semolina|Granulated sugar|Butter|Egg yolk"],
  "Tekirdağ|Hayrabolu Tatlısı": ["Tuzsuz taze peynir|İrmik|Un|Yumurta|Kabartma tozu|Toz şeker, su, limon|Kaymak|Fındık veya ceviz", "Unsalted fresh cheese|Semolina|Flour|Egg|Baking powder|Sugar, water, lemon|Clotted cream|Hazelnuts or walnuts"],
  "Tekirdağ|Malkara Eski Kaşarı": ["İnek ve koyun sütü|Doğal şirden mayası|Tuz", "Cow and sheep milk|Natural calf rennet|Salt"],
  "Tekirdağ|Bulama": ["Üzüm pekmezi|Çöven otu suyu|Ceviz içi|Susam", "Grape molasses|Soapwort root water|Walnuts|Sesame"],

  // 60 - Tokat
  "Tokat|Tokat Kebabı": ["Kuzu eti|Kuyruk yağı|Patlıcan|Patates|Domates|Yeşil biber|Sarımsak|Lavaş|Tuz", "Lamb|Tail fat|Eggplant|Potatoes|Tomatoes|Green peppers|Garlic|Lavash|Salt"],
  "Tokat|Bat": ["Yeşil mercimek|İnce bulgur|Ceviz içi|Taze soğan|Dereotu|Maydanoz|Reyhan|Salça|Asma yaprağı|Tuz, pul biber", "Green lentils|Fine bulgur|Walnuts|Spring onions|Dill|Parsley|Purple basil|Tomato paste|Vine leaves|Salt, chili flakes"],
  "Tokat|Zile Pekmezi": ["Beyaz üzüm şırası|Yumurta beyazı|Çöven otu özütü|Pekmez toprağı", "White grape must|Egg white|Soapwort extract|Pekmez earth (clarifier)"],
  "Tokat|Tokat Yaprağı Sarması": ["Salamura Tokat asma yaprağı|Pirinç (veya bulgur)|Soğan|Maydanoz, dereotu, nane|Zeytinyağı|Domates salçası|Limon|Tuz, karabiber", "Brined Tokat vine leaves|Rice (or bulgur)|Onion|Parsley, dill, mint|Olive oil|Tomato paste|Lemon|Salt, black pepper"],
  "Tokat|Çökelikli Pide": ["Un, maya, su, tuz|Çökelek peyniri|Taze soğan veya maydanoz|Tereyağı|Pul biber", "Flour, yeast, water, salt|Curd cheese (çökelek)|Spring onion or parsley|Butter|Chili flakes"],

  // 61 - Trabzon
  "Trabzon|Akçaabat Köftesi": ["Dana kıyma|Bayat Trabzon ekmeği içi|Sarımsak|İç yağı|Karabiber|Tuz", "Ground beef|Stale Trabzon bread|Garlic|Beef fat|Black pepper|Salt"],
  "Trabzon|Kuymak": ["Mısır unu|Trabzon tereyağı|Kolot veya telli peynir|Su|Tuz", "Cornmeal|Trabzon butter|Kolot or string cheese|Water|Salt"],
  "Trabzon|Hamsili Pilav": ["Taze hamsi|Pirinç|Soğan|Dolmalık fıstık|Kuş üzümü|Maydanoz|Tereyağı|Yenibahar, karabiber, tuz", "Fresh anchovies|Rice|Onion|Pine nuts|Currants|Parsley|Butter|Allspice, black pepper, salt"],
  "Trabzon|Trabzon Pidesi": ["Un, maya, su, tuz|Trabzon peyniri (kolot/kaşar)|Kıyma veya kavurma (isteğe bağlı)|Tereyağı|Yumurta", "Flour, yeast, water, salt|Trabzon cheese (kolot/kashar)|Mince or kavurma (optional)|Butter|Egg"],
  "Trabzon|Laz Böreği": ["Baklavalık yufka|Tereyağı|Süt|Un|Yumurta|Toz şeker|Vanilya|Şerbet (şeker, su, limon)", "Phyllo dough|Butter|Milk|Flour|Eggs|Granulated sugar|Vanilla|Syrup (sugar, water, lemon)"],

  // 62 - Tunceli
  "Tunceli|Zerefet": ["Un|Su|Tuz|Sarımsaklı yoğurt|Tereyağı|Pul biber", "Flour|Water|Salt|Garlic yoghurt|Butter|Chili flakes"],
  "Tunceli|Gulik": ["Yabani gulik (dağ ıspanağı) otu|Yumurta|Soğan|Tereyağı|Sarımsaklı yoğurt|Tuz, pul biber", "Wild gulik greens|Eggs|Onion|Butter|Garlic yoghurt|Salt, chili flakes"],
  "Tunceli|Dut Tatlıları": ["Kuru veya taze dut|Ceviz içi|Üzüm veya dut pekmezi|Un|Nişasta", "Dried or fresh mulberries|Walnuts|Grape or mulberry molasses|Flour|Starch"],
  "Tunceli|Siron": ["İnce sac yufkası|Süzme yoğurt|Sarımsak|Tereyağı|Et suyu|Pul biber|Tuz", "Thin flatbread (yufka)|Strained yoghurt|Garlic|Butter|Meat stock|Chili flakes|Salt"],
  "Tunceli|Munzur Balı": ["Munzur Dağları çiçek nektarı (ham bal)", "Munzur Mountains wildflower honey"],

  // 63 - Şanlıurfa
  "Şanlıurfa|Urfa Kebap": ["Zırhlı erkek kuzu kıyma|Kuyruk yağı|Tuz|Lavaş|Közlenmiş domates, biber|Soğan, maydanoz", "Hand-minced male lamb|Tail fat|Salt|Lavash|Roasted tomato, pepper|Onion, parsley"],
  "Şanlıurfa|Çiğ Köfte": ["İnce köftelik bulgur|Yağsız dövülmüş et|Urfa isot biberi|Domates ve biber salçası|Soğan|Sarımsak|Taze soğan, maydanoz|Tuz, baharat", "Fine bulgur|Lean pounded meat|Urfa isot pepper|Tomato and pepper paste|Onion|Garlic|Spring onion, parsley|Salt, spices"],
  "Şanlıurfa|Şıllık Tatlısı": ["Un, süt, su, yumurta (ince krep)|Ceviz içi veya Antep fıstığı|Sade yağ (tereyağı)|Şerbet (toz şeker, su)", "Flour, milk, water, egg (thin crepe)|Walnuts or pistachios|Clarified butter|Syrup (sugar, water)"],
  "Şanlıurfa|Borani": ["Pazı veya ıspanak sapı|Kuşbaşı kuzu eti|Nohut|Börülce|Sarımsaklı yoğurt|Tereyağı|Soğan|Tuz, pul biber", "Chard or spinach stems|Diced lamb|Chickpeas|Black-eyed peas|Garlic yoghurt|Butter|Onion|Salt, chili flakes"],
  "Şanlıurfa|Mırra": ["Koyu kavrulmuş Arap kahvesi|Kakule|Su", "Dark-roasted Arabica coffee|Cardamom|Water"],

  // 64 - Uşak
  "Uşak|Uşak Tarhanası": ["Buğday unu|Süzme yoğurt|Kırmızı kapya biber|Soğan|Nane|Domates|Tuz|Et suyu (pişirirken)", "Wheat flour|Strained yoghurt|Red bell pepper|Onion|Mint|Tomatoes|Salt|Meat stock (when cooking)"],
  "Uşak|Cendere Tatlısı": ["Un, yumurta, süt, tereyağı (hamur)|Ceviz içi|Nişasta|Toz şeker|Su|Limon suyu", "Flour, egg, milk, butter (dough)|Walnuts|Starch|Granulated sugar|Water|Lemon juice"],
  "Uşak|Alabalık": ["Taze alabalık|Tereyağı|Limon|Sarımsak|Defne yaprağı|Tuz, karabiber", "Fresh trout|Butter|Lemon|Garlic|Bay leaf|Salt, black pepper"],
  "Uşak|Döndürme": ["Un|Su|Tuz|Sıvı yağ|Kabak veya ıspanak|Soğan|Beyaz peynir (isteğe bağlı)", "Flour|Water|Salt|Vegetable oil|Zucchini or spinach|Onion|White cheese (optional)"],
  "Uşak|Haşhaşlı Pide": ["Un, maya, su, tuz|Sarı haşhaş ezmesi|Sıvı yağ|Ceviz içi (isteğe bağlı)", "Flour, yeast, water, salt|Yellow poppy seed paste|Vegetable oil|Walnuts (optional)"],

  // 65 - Van
  "Van|Van Kahvaltısı": ["Van otlu peyniri|Kavut|Murtuğa|Karakovan balı|Manda kaymağı|Cacık|Tereyağı|Van çöreği|Tandır ekmeği|Demli çay", "Van herbed cheese|Kavut|Murtuğa|Honeycomb honey|Buffalo cream|Cacık|Butter|Van çörek|Tandoor bread|Black tea"],
  "Van|Otlu Peynir": ["Koyun ve inek sütü|Yöresel otlar (sirmo, mendi, heliz)|Doğal maya|Tuz", "Sheep and cow milk|Local wild herbs (sirmo, mendi, heliz)|Natural rennet|Salt"],
  "Van|Murtuğa": ["Un|Tereyağı|Yumurta|Tuz", "Flour|Butter|Eggs|Salt"],
  "Van|Kavut": ["Kavrulmuş buğday unu|Tereyağı|Su|Bal veya toz şeker (isteğe bağlı)", "Roasted wheat flour|Butter|Water|Honey or sugar (optional)"],
  "Van|İnci Kefali": ["Taze Van Gölü inci kefali|Un veya mısır unu|Tuz|Sıvı yağ|Limon", "Fresh Lake Van pearl mullet|Flour or cornmeal|Salt|Oil|Lemon"],

  // 66 - Yozgat
  "Yozgat|Arabaşı": ["Haşlanmış tavuk veya kaz eti|Un|Tereyağı|Domates ve biber salçası|Acı pul biber|Su|Tuz", "Boiled chicken or goose|Flour|Butter|Tomato and pepper paste|Hot chili flakes|Water|Salt"],
  "Yozgat|Testi Kebabı": ["Kuşbaşı kuzu veya dana eti|Domates|Yeşil biber|Sarımsak|Arpacık soğan|Tereyağı|Karabiber, tuz", "Diced lamb or beef|Tomatoes|Green peppers|Garlic|Shallots|Butter|Black pepper, salt"],
  "Yozgat|Yozgat Tandır Kebabı": ["Kuzu eti (kaburga ve kol)|Kaya tuzu|Tırnak pide|Domates, soğan", "Lamb (ribs and shoulder)|Rock salt|Pide bread|Tomatoes, onion"],
  "Yozgat|Madımak": ["Taze madımak otu|Bulgur|Soğan|Domates salçası|Sarımsak|Tereyağı|Tuz, pul biber", "Fresh madımak herb|Bulgur|Onion|Tomato paste|Garlic|Butter|Salt, chili flakes"],
  "Yozgat|Çiğdem Pilavı": ["Bulgur (veya pirinç)|Taze çiğdem yumrusu|Tereyağı|Su|Tuz", "Bulgur (or rice)|Wild crocus bulbs|Butter|Water|Salt"],

  // 67 - Zonguldak
  "Zonguldak|Beyaz Baklava": ["Baklavalık yufka|Ceviz içi|Tereyağı|Süt|Toz şeker|Su|Limon suyu", "Phyllo dough|Walnuts|Butter|Milk|Granulated sugar|Water|Lemon juice"],
  "Zonguldak|Ereğli Pidesi": ["Un, maya, su, tuz|Kıyma veya kuşbaşı et|Soğan|Kaşar peyniri|Tereyağı|Yumurta", "Flour, yeast, water, salt|Mince or diced meat|Onion|Kashar cheese|Butter|Egg"],
  "Zonguldak|Uğmaç Çorbası": ["Un|Su|Tuz|Süt veya et suyu|Tereyağı|Kuru nane", "Flour|Water|Salt|Milk or meat stock|Butter|Dried mint"],
  "Zonguldak|Hamsi Buğulama": ["Taze hamsi|Soğan|Domates|Limon|Yeşil biber|Maydanoz|Tereyağı|Tuz, karabiber", "Fresh anchovies|Onion|Tomatoes|Lemon|Green peppers|Parsley|Butter|Salt, black pepper"],
  "Zonguldak|Devrek Simidi": ["Un|Su|Yaş maya|Tuz|Dut veya üzüm pekmezi|Kavrulmuş susam", "Flour|Water|Fresh yeast|Salt|Mulberry or grape molasses|Roasted sesame seeds"],

  // 68 - Aksaray
  "Aksaray|Aksaray Tava": ["Kuşbaşı kuzu eti|Yeşil biber|Domates|Sarımsak|Kuyruk yağı|Karabiber|Pul biber|Tuz", "Diced lamb|Green peppers|Tomatoes|Garlic|Tail fat|Black pepper|Chili flakes|Salt"],
  "Aksaray|İnceğiz Çorbası": ["Kıyma|İnce bulgur|Yoğurt|Yumurta|Un|Tereyağı|Kuru nane|Tuz", "Minced meat|Fine bulgur|Yoghurt|Egg|Flour|Butter|Dried mint|Salt"],
  "Aksaray|Saray Tatlısı": ["Un|Tereyağı|Süt|Yumurta|Ceviz içi|Şerbet (toz şeker, su, limon)", "Flour|Butter|Milk|Eggs|Walnuts|Syrup (sugar, water, lemon)"],
  "Aksaray|Bamya Çorbası": ["Kurutulmuş çiçek bamya|Kuşbaşı kuzu eti|Soğan|Salça|Limon suyu|Tereyağı|Tuz", "Dried baby okra|Diced lamb|Onion|Tomato paste|Lemon juice|Butter|Salt"],
  "Aksaray|Köftür": ["Üzüm pekmezi|Un|Nişasta|Ceviz içi (isteğe bağlı)", "Grape molasses|Flour|Starch|Walnuts (optional)"],

  // 69 - Bayburt
  "Bayburt|Bayburt Tava": ["Kuşbaşı kuzu eti|Domates|Yeşil biber|Patates|Sarımsak|Tereyağı|Pul biber, karabiber, tuz", "Diced lamb|Tomatoes|Green peppers|Potatoes|Garlic|Butter|Chili flakes, black pepper, salt"],
  "Bayburt|Galacoş": ["Kavut/kuru ekmek (lavaş)|Kurut (kurutulmuş yoğurt)|Yeşil mercimek|Kıyma veya kavurma|Soğan|Tereyağı|Salça|Tuz, pul biber", "Stale flatbread|Kurut (dried yoghurt)|Green lentils|Mince or kavurma|Onion|Butter|Tomato paste|Salt, chili flakes"],
  "Bayburt|Kesme Çorbası": ["Ev eriştesi|Yeşil mercimek|Soğan|Salça|Tereyağı|Kuru nane|Tuz", "Homemade noodles|Green lentils|Onion|Tomato paste|Butter|Dried mint|Salt"],
  "Bayburt|Tatlı Çorba": ["Aşurelik buğday|Kuru kayısı|Kuru üzüm|Kuru erik|Nohut|Toz şeker|Ceviz içi|Tarçın", "Cracked wheat|Dried apricots|Raisins|Prunes|Chickpeas|Granulated sugar|Walnuts|Cinnamon"],
  "Bayburt|Bayburt Balı": ["Bayburt yüksek yayla çiçek nektarı (ham bal)", "Bayburt highland wildflower honey"],

  // 70 - Karaman
  "Karaman|Calla": ["Kuşbaşı kuzu eti|Patlıcan|Domates|Yeşil biber|Sarımsak|Kuyruk yağı|Tuz, karabiber", "Diced lamb|Eggplant|Tomatoes|Green peppers|Garlic|Tail fat|Salt, black pepper"],
  "Karaman|Arabaşı": ["Haşlanmış tavuk eti|Un|Tereyağı|Salça|Acı pul biber|Su|Tuz", "Boiled chicken|Flour|Butter|Tomato paste|Hot chili flakes|Water|Salt"],
  "Karaman|Divle Obruk Peyniri": ["Koyun ve keçi sütü|Doğal peynir mayası|Tuz", "Sheep and goat milk|Natural rennet|Salt"],
  "Karaman|Zengibar Helvası": ["Un|Tereyağı|Toz şeker|Su|Pekmez veya tahin", "Flour|Butter|Granulated sugar|Water|Molasses or tahini"],
  "Karaman|Batırık": ["İnce bulgur|Kavrulmuş susam|Tahin|Domates|Salatalık|Maydanoz|Nar ekşisi, limon|Biber salçası, tuz", "Fine bulgur|Roasted sesame|Tahini|Tomatoes|Cucumber|Parsley|Pomegranate molasses, lemon|Pepper paste, salt"],

  // 71 - Kırıkkale
  "Kırıkkale|Keskin Tava": ["Kuşbaşı kuzu eti|Kuyruk yağı|Domates|Yeşil sivri biber|Sarımsak|Tuz, karabiber", "Diced lamb|Tail fat|Tomatoes|Green peppers|Garlic|Salt, black pepper"],
  "Kırıkkale|Tuvalak": ["İnce köftelik bulgur|Un|Yumurta|Domates salçası|Sarımsaklı yoğurt|Tereyağı|Kuru nane, pul biber|Tuz", "Fine bulgur|Flour|Egg|Tomato paste|Garlic yoghurt|Butter|Dried mint, chili flakes|Salt"],
  "Kırıkkale|Madımak": ["Taze madımak otu|Bulgur|Soğan|Domates salçası|Sarımsak|Tereyağı|Tuz", "Fresh madımak herb|Bulgur|Onion|Tomato paste|Garlic|Butter|Salt"],
  "Kırıkkale|Kırıkkale Pidesi": ["Un, maya, su, tuz|Kıyma veya kuşbaşı et|Soğan|Biber, domates|Tereyağı", "Flour, yeast, water, salt|Mince or diced meat|Onion|Peppers, tomatoes|Butter"],
  "Kırıkkale|Saray Tatlısı": ["Un|Tereyağı|Süt|Yumurta|Ceviz içi|Şerbet (şeker, su, limon)", "Flour|Butter|Milk|Eggs|Walnuts|Syrup (sugar, water, lemon)"],

  // 72 - Batman
  "Batman|Batman Köftesi": ["İnce bulgur|Yağsız dana kıyma|Soğan|Reyhan|Salça|Tereyağı|Pul biber, tuz", "Fine bulgur|Lean ground beef|Onion|Purple basil|Tomato paste|Butter|Chili flakes, salt"],
  "Batman|Perde Pilavı": ["Pirinç|Haşlanmış tavuk|Badem|Dolmalık fıstık|Kuş üzümü|Tereyağı|Un, yumurta, yoğurt (hamur)|Yenibahar, tarçın, karabiber, tuz", "Rice|Boiled chicken|Almonds|Pine nuts|Currants|Butter|Flour, egg, yoghurt (dough)|Allspice, cinnamon, black pepper, salt"],
  "Batman|Şam Böreği": ["Un|Su|Tuz|Kuzu kıyma|Soğan|Maydanoz|Biber salçası|Pul biber, karabiber", "Flour|Water|Salt|Minced lamb|Onion|Parsley|Pepper paste|Chili flakes, black pepper"],
  "Batman|İçli Köfte": ["İnce köftelik bulgur|Yarma|Kıyma|Soğan|Ceviz içi|Maydanoz|Reyhan|Pul biber, tuz", "Fine bulgur|Cracked wheat|Minced meat|Onion|Walnuts|Parsley|Purple basil|Chili flakes, salt"],
  "Batman|Sason Balı": ["Sason yüksek dağ çiçek nektarı (ham bal)", "Sason mountain wildflower honey"],

  // 73 - Şırnak
  "Şırnak|Kipe": ["Temizlenmiş koyun bağırsağı ve işkembesi|Pirinç|Kıyma|Soğan|Salça|Reyhan|Kimyon, pul biber, tuz", "Cleaned sheep casing and tripe|Rice|Minced meat|Onion|Tomato paste|Purple basil|Cumin, chili flakes, salt"],
  "Şırnak|Perde Pilavı": ["Pirinç|Tavuk eti|Badem|Dolmalık fıstık|Kuş üzümü|Tereyağı|Un, yumurta, yoğurt (hamur)|Yenibahar, tarçın, tuz", "Rice|Chicken|Almonds|Pine nuts|Currants|Butter|Flour, egg, yoghurt (dough)|Allspice, cinnamon, salt"],
  "Şırnak|Serbidev": ["Aşurelik buğday|Süzme yoğurt|Et suyu|Kıyma veya kavurma|Tereyağı|Tuz", "Cracked wheat|Strained yoghurt|Meat stock|Mince or kavurma|Butter|Salt"],
  "Şırnak|İçli Köfte": ["İnce köftelik bulgur|Kıyma|Soğan|Ceviz içi|Salça|Reyhan|Baharat, tuz", "Fine bulgur|Minced meat|Onion|Walnuts|Paste|Purple basil|Spices, salt"],
  "Şırnak|Şırnak Balı": ["Yüksek yayla çiçek nektarı (ham bal)", "Highland wildflower honey"],

  // 74 - Bartın
  "Bartın|Amasra Salatası": ["Marul|Kırmızı lahana|Havuç|Domates|Salatalık|Taze soğan|Maydanoz, dereotu, roka|Turp|Zeytinyağı, limon, tuz", "Lettuce|Red cabbage|Carrot|Tomato|Cucumber|Spring onion|Parsley, dill, arugula|Radish|Olive oil, lemon, salt"],
  "Bartın|Bartın Mantısı": ["Un, yumurta, su, tuz|Kıyma|Soğan|Et suyu|Sarımsaklı yoğurt|Tereyağı|Pul biber, nane", "Flour, egg, water, salt|Minced meat|Onion|Meat stock|Garlic yoghurt|Butter|Chili flakes, mint"],
  "Bartın|Pumpum Çorbası": ["Mısır unu|Su veya et suyu|Tereyağı|Kavurma veya pastırma|Tuz", "Cornmeal|Water or meat stock|Butter|Kavurma or pastırma|Salt"],
  "Bartın|İncir Dondurması": ["Kuru incir|Süt|Toz şeker", "Dried figs|Milk|Granulated sugar"],
  "Bartın|Tatlı Börek": ["İnce yufka|Ceviz içi|Tereyağı|Toz şeker|Su|Limon suyu", "Thin phyllo sheets|Walnuts|Butter|Granulated sugar|Water|Lemon juice"],

  // 75 - Ardahan
  "Ardahan|Ardahan Kazı": ["Kurutulmuş tuzlu kaz eti|Su|Bulgur|Kaz yağı|Soğan|Tuz", "Dried salted goose meat|Water|Bulgur|Goose fat|Onion|Salt"],
  "Ardahan|Hangel": ["Un|Yumurta|Su|Tuz|Kuru soğan|Tereyağı|Sarımsaklı yoğurt|Pul biber", "Flour|Egg|Water|Salt|Onion|Butter|Garlic yoghurt|Chili flakes"],
  "Ardahan|Ardahan Balı": ["Kafkas arısı çiçek nektarı (ham süzme/petek bal)", "Caucasian bee wildflower honey"],
  "Ardahan|Evelik Çorbası": ["Kurutulmuş evelik otu|Yeşil mercimek|Bulgur veya erişte|Soğan|Salça|Tereyağı|Tuz", "Dried evelik herb|Green lentils|Bulgur or noodles|Onion|Tomato paste|Butter|Salt"],
  "Ardahan|Kaşar Peyniri": ["Ardahan yayla inek sütü|Doğal şirden mayası|Tuz", "Ardahan highland cow milk|Natural calf rennet|Salt"],

  // 76 - Iğdır
  "Iğdır|Bozbaş": ["Kemikli kuzu eti|Nohut|Patates|Kuru soğan|Zerdeçal (sarı kök)|Kuru erik veya alça (isteğe bağlı)|Tuz", "Bone-in lamb|Chickpeas|Potatoes|Onion|Turmeric|Dried plum (optional)|Salt"],
  "Iğdır|Taş Köfte": ["Yağsız dana eti|İnce bulgur|Yumurta|Soğan|Pirinç|Nohut|Zerdeçal|Domates salçası|Tereyağı|Tuz", "Lean beef|Fine bulgur|Egg|Onion|Rice|Chickpeas|Turmeric|Tomato paste|Butter|Salt"],
  "Iğdır|Iğdır Kayısısı": ["Taze Iğdır kayısısı", "Fresh Iğdır apricots"],
  "Iğdır|Katlet": ["Haşlanmış patates|Dana kıyma|Soğan|Yumurta|Galeta unu|Maydanoz|Sıvı yağ|Tuz, karabiber", "Boiled potatoes|Ground beef|Onion|Egg|Breadcrumbs|Parsley|Oil|Salt, black pepper"],
  "Iğdır|Omaç Aşı": ["Un|Su|Tuz|Soğan|Domates salçası|Tereyağı|Kuru nane|Sarımsaklı yoğurt", "Flour|Water|Salt|Onion|Tomato paste|Butter|Dried mint|Garlic yoghurt"],

  // 77 - Yalova
  "Yalova|Yalova Sütlüsü": ["Süt|Toz şeker|Un|Nişasta|Yumurta sarısı|Tereyağı|Vanilya|Baklavalık yufka", "Milk|Granulated sugar|Flour|Starch|Egg yolk|Butter|Vanilla|Phyllo dough"],
  "Yalova|Termal Kaplıca Yemekleri": ["Mevsim sebzeleri|Zeytinyağı|Dana veya kuzu eti|Soğan|Sarımsak|Domates|Taze otlar|Tuz", "Seasonal vegetables|Olive oil|Beef or lamb|Onion|Garlic|Tomatoes|Fresh herbs|Salt"],
  "Yalova|Karamürsel Sepeti": ["Fındık dalı (geleneksel el sanatı ürünüdür, yenmez)|Su", "Hazelnut branches (traditional woven craft, not edible)|Water"],
  "Yalova|Çınarcık Balığı": ["Taze Marmara mevsim balığı (istavrit, lüfer, levrek vb.)|Un veya mısır unu|Zeytinyağı|Tuz|Limon", "Fresh Marmara fish|Flour or cornmeal|Olive oil|Salt|Lemon"],
  "Yalova|Yalova Kivisi": ["Taze Yalova kivisi", "Fresh Yalova kiwifruit"],

  // 78 - Karabük
  "Karabük|Safranbolu Lokumu": ["Toz şeker|Nişasta|Su|Safran|Limon tuzu|Fındık veya fıstık (isteğe bağlı)|Pudra şekeri", "Granulated sugar|Starch|Water|Saffron|Citric acid|Hazelnuts or pistachios (optional)|Powdered sugar"],
  "Karabük|Peruhi": ["Un, yumurta, su, tuz (hamur)|Süzme yoğurt veya keş/lor peyniri|Tereyağı|Ceviz içi|Pul biber, nane", "Flour, egg, water, salt (dough)|Strained yoghurt or curd cheese|Butter|Walnuts|Chili flakes, mint"],
  "Karabük|Bükme": ["Un|Su|Tuz|Ispanak veya pırasa|Soğan|Sıvı yağ|Tereyağı", "Flour|Water|Salt|Spinach or leek|Onion|Vegetable oil|Butter"],
  "Karabük|Safran": ["Kurutulmuş Safranbolu safran teli", "Dried Safranbolu saffron threads"],
  "Karabük|Yayım": ["Ev eriştesi|Sarımsaklı yoğurt|Tereyağı|Ceviz içi|Pul biber, nane|Tuz", "Homemade noodles|Garlic yoghurt|Butter|Walnuts|Chili flakes, mint|Salt"],

  // 79 - Kilis
  "Kilis|Kilis Tava": ["Orta yağlı kuzu-dana kıyma|Patlıcan|Kapya biber|Domates|Sarımsak|Soğan|Maydanoz|Biber salçası|Karabiber, pul biber, tuz", "Lamb-beef mince|Eggplant|Red bell pepper|Tomatoes|Garlic|Onion|Parsley|Pepper paste|Black pepper, chili flakes, salt"],
  "Kilis|Oruk": ["İnce köftelik bulgur|Yağsız kıyma|Soğan|Ceviz içi|Biber salçası|Maydanoz|Karabiber, kimyon, tuz|Sıvı yağ", "Fine bulgur|Lean mince|Onion|Walnuts|Pepper paste|Parsley|Black pepper, cumin, salt|Oil"],
  "Kilis|Cennet Çamuru": ["Tel kadayıf|Tereyağı (sade yağ)|Antep fıstığı|Toz şeker|Su|Limon suyu|Kaymak", "Shredded kadayıf|Clarified butter|Pistachios|Granulated sugar|Water|Lemon juice|Clotted cream"],
  "Kilis|Kilis Katmeri": ["İnce hamur (un, su, tuz)|Kaymak|Antep fıstığı|Toz şeker|Sade yağ (tereyağı)", "Thin dough (flour, water, salt)|Clotted cream|Pistachios|Granulated sugar|Clarified butter"],
  "Kilis|Şıhıl Mahşi": ["Kabak|Kıyma|Haşlanmış nohut|Soğan|Maydanoz|Domates salçası|Sarımsaklı yoğurt|Tereyağı|Kuru nane, tuz, karabiber", "Zucchini|Minced meat|Boiled chickpeas|Onion|Parsley|Tomato paste|Garlic yoghurt|Butter|Dried mint, salt, black pepper"],

  // 80 - Osmaniye
  "Osmaniye|Osmaniye Fıstığı": ["Kavrulmuş Osmaniye yer fıstığı|Tuz", "Roasted Osmaniye peanuts|Salt"],
  "Osmaniye|Etli Kömbe": ["Un, maya, su, tuz (hamur)|Kuşbaşı veya kıyma et|Soğan|Biber salçası|Sıvı yağ|Baharat, tuz", "Flour, yeast, water, salt (dough)|Diced or minced meat|Onion|Pepper paste|Vegetable oil|Spices, salt"],
  "Osmaniye|Bayram Kömbesi": ["Un|Sıvı yağ|Tereyağı|Toz şeker|Süt|Tarçın, mahlep, karanfil, zencefil, yenibahar|Susam", "Flour|Vegetable oil|Butter|Granulated sugar|Milk|Cinnamon, mahleb, cloves, ginger, allspice|Sesame"],
  "Osmaniye|Tirşik Çorbası": ["Tirşik otu (yılan pancarı)|Yoğurt|Un|İnce bulgur|Nohut|Sarımsak|Tuz|Su", "Tirşik herb (arum)|Yoghurt|Flour|Fine bulgur|Chickpeas|Garlic|Salt|Water"],
  "Osmaniye|Fıstıklı Tatlılar": ["Osmaniye yer fıstığı|Toz şeker|Su|Un veya kadayıf|Tereyağı|Limon suyu", "Osmaniye peanuts|Granulated sugar|Water|Flour or kadayıf|Butter|Lemon juice"],

  // 81 - Düzce
  "Düzce|Düzce Köftesi": ["Dana kıyma|Bayat ekmek içi|Soğan|Sarımsak|Mısır unu (isteğe bağlı)|Kimyon, karabiber, tuz", "Ground beef|Stale breadcrumbs|Onion|Garlic|Cornmeal (optional)|Cumin, black pepper, salt"],
  "Düzce|Melengücceği Tatlısı": ["Un|Süt|Yumurta|Tereyağı|Ceviz içi|Kaymak|Toz şeker, su, limon", "Flour|Milk|Eggs|Butter|Walnuts|Clotted cream|Sugar, water, lemon"],
  "Düzce|Çerkez Tavuğu": ["Haşlanmış tavuk|Ceviz içi|Bayat ekmek içi|Tavuk suyu|Sarımsak|Toz kırmızı biber|Tereyağı|Tuz", "Boiled chicken|Walnuts|Stale bread|Chicken stock|Garlic|Paprika|Butter|Salt"],
  "Düzce|Akçakoca Balığı": ["Taze Karadeniz balığı (hamsi, istavrit, palamut vb.)|Mısır unu|Tuz|Sıvı yağ|Limon", "Fresh Black Sea fish|Cornmeal|Salt|Oil|Lemon"],
  "Düzce|Konuralp Pirinci Pilavı": ["Konuralp pirinci|Tereyağı|Su veya et suyu|Tuz|Limon damlası", "Konuralp rice|Butter|Water or meat stock|Salt|Drop of lemon juice"]
};
