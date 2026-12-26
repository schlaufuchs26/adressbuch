import type { RoundData } from "../types";

/**
 * Every round is three real addresses from one country, written the way they
 * are written there: no country name, no flag, no phone code. Streets and
 * towns are real (checked against postal-code lookups where a code was less
 * than certain), so the postcode shapes are the ones a letter would carry.
 */
export const ROUNDS_DATA: RoundData[] = [
  {
    country: "DE",
    addresses: [
      { lines: ["Hauptstraße 42", "10827 Berlin"] },
      { lines: ["Marktplatz 3", "72070 Tübingen"] },
      { lines: ["Holstenstraße 10", "24103 Kiel"] },
    ],
    format:
      "Five-digit postcode before the town, house number after the street. Austria and Switzerland write German too, but their postcodes have four digits.",
  },
  {
    country: "AT",
    addresses: [
      { lines: ["Kärntner Straße 10", "1010 Wien"] },
      { lines: ["Herrengasse 5", "8010 Graz"] },
      { lines: ["Landstraße 12", "4020 Linz"] },
    ],
    format:
      "Four-digit postcode before the town; the house number follows the street. Wien is Vienna, and Austrian German keeps the ß.",
  },
  {
    country: "CH",
    addresses: [
      { lines: ["Bahnhofstrasse 1", "8001 Zürich"] },
      { lines: ["Marktgasse 10", "3011 Bern"] },
      { lines: ["Freie Strasse 20", "4001 Basel"] },
    ],
    format:
      "Four-digit postcode before the town. Swiss German writes Strasse without ß, and Zürich, Bern and Basel are the country's three biggest cities.",
  },
  {
    country: "FR",
    addresses: [
      { lines: ["12 Rue de la Paix", "75002 Paris"] },
      { lines: ["8 Place Bellecour", "69002 Lyon"] },
      { lines: ["15 Rue Crébillon", "44000 Nantes"] },
    ],
    format:
      "House number before the street (12 Rue …), five-digit postcode before the town. The first two digits name the département: 75 Paris, 69 Rhône, 44 Loire-Atlantique.",
  },
  {
    country: "NL",
    addresses: [
      { lines: ["Prinsengracht 263", "1016 GV Amsterdam"] },
      { lines: ["Oudegracht 100", "3511 AW Utrecht"] },
      { lines: ["Grote Markt 20", "9711 LV Groningen"] },
    ],
    format:
      "Postcode of four digits, a space and two letters before the town (1016 GV); the house number follows the street name.",
  },
  {
    country: "BE",
    addresses: [
      { lines: ["Rue de la Loi 10", "1000 Bruxelles"] },
      { lines: ["Rue Saint-Paul 20", "4000 Liège"] },
      { lines: ["Rue de Fer 5", "5000 Namur"] },
    ],
    format:
      "French street names with four-digit postcodes. Belgium is bilingual: Flemish towns write Straat and Dutch street names, Wallonia writes French like this.",
  },
  {
    country: "SE",
    addresses: [
      { lines: ["Drottninggatan 10", "111 51 Stockholm"] },
      { lines: ["Kungsportsavenyen 20", "411 36 Göteborg"] },
      { lines: ["Södergatan 15", "211 34 Malmö"] },
    ],
    format:
      "Five-digit postcode written 3+2 with a space before the town; the house number follows the street name. The letters å, ä and ö belong to Swedish.",
  },
  {
    country: "DK",
    addresses: [
      { lines: ["Nørregade 10", "1165 København K"] },
      { lines: ["Søndergade 20", "8000 Aarhus C"] },
      { lines: ["Kongensgade 10", "5000 Odense C"] },
    ],
    format:
      "Four-digit postcode before the town, with a letter for the district after it (København K, Aarhus C, Odense C). The Danish letters are æ, ø and å.",
  },
  {
    country: "NO",
    addresses: [
      { lines: ["Karl Johans gate 10", "0154 Oslo"] },
      { lines: ["Torgallmenningen 10", "5014 Bergen"] },
      { lines: ["Munkegata 20", "7011 Trondheim"] },
    ],
    format:
      "Four-digit postcode before the town; gate means street and gata ends many street names. Swedish postcodes have five digits, Danish ones carry a district letter.",
  },
  {
    country: "IS",
    addresses: [
      { lines: ["Laugavegur 10", "101 Reykjavík"] },
      { lines: ["Hafnarstræti 20", "600 Akureyri"] },
      { lines: ["Austurvegur 5", "800 Selfoss"] },
    ],
    format:
      "Three-digit postcodes. The Icelandic letters ð, þ, æ and ö, and street endings like -vegur (road) and -stræti (street), place it on the North Atlantic.",
  },
  {
    country: "PL",
    addresses: [
      { lines: ["ul. Floriańska 10", "31-021 Kraków"] },
      { lines: ["ul. Długi Targ 1", "80-828 Gdańsk"] },
      { lines: ["ul. Świdnicka 10", "50-066 Wrocław"] },
    ],
    format:
      "Postcode written two digits, a hyphen, three digits (31-021); ul. is short for ulica, street. The letter ł and the ogonek in ą and ę are Polish.",
  },
  {
    country: "CZ",
    addresses: [
      { lines: ["Václavské náměstí 1", "110 00 Praha 1"] },
      { lines: ["Masarykova 10", "602 00 Brno"] },
      { lines: ["Dolní náměstí 5", "779 00 Olomouc"] },
    ],
    format:
      "Postcode written 3+2 with a space (110 00), often followed by the city district (Praha 1); náměstí means square. Polish postcodes use a hyphen instead.",
  },
  {
    country: "GR",
    addresses: [
      { lines: ["Οδός Ερμού 10", "105 63 Αθήνα"] },
      { lines: ["Οδός Τσιμισκή 20", "546 24 Θεσσαλονίκη"] },
      { lines: ["Οδός Αγίου Ανδρέου 5", "262 21 Πάτρα"] },
    ],
    format:
      "Greek alphabet; five-digit postcode written 3+2 (105 63) before the town; Οδός means street. Αθήνα is Athens and Θεσσαλονίκη is Thessaloniki.",
  },
  {
    country: "RU",
    addresses: [
      { lines: ["ул. Тверская, д. 7, кв. 12", "125009 Москва"] },
      { lines: ["ул. Баумана, д. 15, кв. 4", "420111 Казань"] },
      { lines: ["Красный проспект, д. 20, кв. 8", "630099 Новосибирск"] },
    ],
    format:
      "Cyrillic; six-digit postcode on its own line. ул. is ulitsa (street), д. is dom (house), кв. is kvartira (flat), проспект is avenue.",
  },
  {
    country: "UA",
    addresses: [
      { lines: ["вул. Хрещатик, 22", "01001 Київ"] },
      { lines: ["вул. Руська, 10", "79005 Львів"] },
      { lines: ["вул. Дерибасівська, 10", "65000 Одеса"] },
    ],
    format:
      "Cyrillic with the Ukrainian letters і, ї, є and ґ; five-digit postcode; вул. is vulytsia (street). The cities are Київ, Львів and Одеса.",
  },
  {
    country: "PT",
    addresses: [
      { lines: ["Rua Augusta 100", "1100-053 Lisboa"] },
      { lines: ["Rua de Santa Catarina 20", "4000-442 Porto"] },
      { lines: ["Rua Ferreira Borges 10", "3000-180 Coimbra"] },
    ],
    format:
      "Postcode written 4+3 with a hyphen (1100-053); Rua is street. Brazil writes a postcode in the same shape, but with five digits before the hyphen.",
  },
  {
    country: "ES",
    addresses: [
      { lines: ["Gran Vía 10", "28013 Madrid"] },
      { lines: ["Calle Sierpes 20", "41004 Sevilla"] },
      { lines: ["Paseo de la Independencia 10", "50001 Zaragoza"] },
    ],
    format:
      "Five-digit postcode before the town; Calle, Paseo and Plaza name streets, avenues and squares. Spanish also uses ¿ and ñ.",
  },
  {
    country: "IT",
    addresses: [
      { lines: ["Via del Corso 18", "00186 Roma"] },
      { lines: ["Via Indipendenza 20", "40121 Bologna"] },
      { lines: ["Via Sparano 10", "70121 Bari"] },
    ],
    format:
      "Five-digit postcode (the CAP) before the town; Via is street, Corso an avenue, Piazza a square.",
  },
  {
    country: "GB",
    addresses: [
      { lines: ["17 Mill Lane", "Bristol BS1 5TR"] },
      { lines: ["42 Briggate", "Leeds LS1 6HD"] },
      { lines: ["10 Elm Hill", "Norwich NR3 1HG"] },
    ],
    format:
      "House number first; the postcode sits at the end of the town line, letters and digits mixed (BS1 5TR). No state code, no comma, no country name.",
  },
  {
    country: "IE",
    addresses: [
      { lines: ["O'Connell Street Lower", "Dublin 1, D01 F5P2"] },
      { lines: ["12 St Patrick's Street", "Cork, T12 X8Y9"] },
      { lines: ["5 Shop Street", "Galway, H91 Y2X3"] },
    ],
    format:
      "Eircode at the end: a three-character routing key and four more characters (D01 F5P2). Dublin addresses carry a postal district number, Dublin 1.",
  },
  {
    country: "US",
    addresses: [
      { lines: ["350 Fifth Avenue", "New York, NY 10118"] },
      { lines: ["1200 Market Street", "St. Louis, MO 63103"] },
      { lines: ["100 Peachtree Street NW", "Atlanta, GA 30303"] },
    ],
    format:
      "House number first; a two-letter state code and a five-digit ZIP at the end (St. Louis, MO 63103).",
  },
  {
    country: "CA",
    addresses: [
      { lines: ["301 Front Street West", "Toronto, ON M5V 2T6"] },
      { lines: ["200 8 Avenue SW", "Calgary, AB T2P 1B5"] },
      { lines: ["1549 Barrington Street", "Halifax, NS B3J 1Z6"] },
    ],
    format:
      "Like its southern neighbour with a province code, but the postcode alternates letter and digit (M5V 2T6) and sits after the province.",
  },
  {
    country: "MX",
    addresses: [
      {
        lines: [
          "Av. Chapultepec 500, Col. Americana",
          "44160 Guadalajara, JAL",
        ],
      },
      { lines: ["Av. Constitución 100, Col. Centro", "64000 Monterrey, NL"] },
      { lines: ["Av. Juárez 100, Col. Centro", "72000 Puebla, PUE"] },
    ],
    format:
      "Five-digit postcode before the town; Col. names the colonia (neighbourhood); a two- or three-letter state code follows the city (JAL, NL, PUE).",
  },
  {
    country: "BR",
    addresses: [
      { lines: ["Av. Paulista, 1578", "01310-200 São Paulo, SP"] },
      {
        lines: ["Rua Visconde de Pirajá, 100", "22410-002 Rio de Janeiro, RJ"],
      },
      { lines: ["Rua da Bahia, 1000", "30160-011 Belo Horizonte, MG"] },
    ],
    format:
      "Postcode written 5+3 with a hyphen (01310-200); the two-letter state code follows the city; Av. is short for avenida. Portuguese with ã and ç.",
  },
  {
    country: "AR",
    addresses: [
      { lines: ["Av. 9 de Julio 1000", "C1073ABA Buenos Aires"] },
      { lines: ["Av. Vélez Sarsfield 100", "X5000JHT Córdoba"] },
      { lines: ["Calle Córdoba 1000", "S2000CWT Rosario"] },
    ],
    format:
      "CPA postcode: a letter for the province, four digits and three letters (C1073ABA). Av. is avenida; Argentine Spanish uses voseo.",
  },
  {
    country: "JP",
    addresses: [
      { lines: ["〒100-0001", "東京都千代田区千代田1-1"] },
      { lines: ["〒980-0021", "宮城県仙台市青葉区中央1-1-1"] },
      { lines: ["〒900-0015", "沖縄県那覇市久茂地1-1-1"] },
    ],
    format:
      "The 〒 mark introduces the postcode (3+4 digits). The address runs from the largest unit to the smallest: prefecture (東京都), ward (千代田区), block, building number.",
  },
  {
    country: "KR",
    addresses: [
      { lines: ["서울특별시 강남구 테헤란로 123", "06151"] },
      { lines: ["부산광역시 해운대구 해운대로 100", "48095"] },
      { lines: ["대전광역시 유성구 대학로 99", "34134"] },
    ],
    format:
      "Hangul; road-name addresses (…로 123, …대로 100); the five-digit postcode stands on its own line; 구 is a district and 시 a city.",
  },
  {
    country: "TW",
    addresses: [
      { lines: ["台北市大安區忠孝東路四段100號", "106"] },
      { lines: ["高雄市苓雅區四維三路2號", "802"] },
      { lines: ["台中市西區台灣大道二段99號", "403"] },
    ],
    format:
      "Traditional Chinese characters with a three-digit postcode on its own line; 號 is number, 段 a section, 區 a district. Mainland addresses use simplified characters and six-digit codes.",
  },
  {
    country: "CN",
    addresses: [
      { lines: ["北京市朝阳区建国路88号", "100022"] },
      { lines: ["上海市黄浦区南京东路100号", "200001"] },
      { lines: ["广州市越秀区中山五路100号", "510030"] },
    ],
    format:
      "Simplified characters and a six-digit postcode. The address runs from city to district to street number: 88号 is No. 88, 路 a road.",
  },
  {
    country: "TH",
    addresses: [
      { lines: ["123 ถนนสุขุมวิท", "กรุงเทพมหานคร 10110"] },
      { lines: ["45 ถนนนิมมานเหมินท์", "เชียงใหม่ 50200"] },
      { lines: ["99 ถนนมิตรภาพ", "ขอนแก่น 40000"] },
    ],
    format:
      "Thai script; five-digit postcode after the city; ถนน (thanon) means road. กรุงเทพมหานคร is Bangkok, เชียงใหม่ is Chiang Mai.",
  },
  {
    country: "VN",
    addresses: [
      {
        lines: [
          "123 Đường Nguyễn Huệ, Phường Bến Nghé",
          "Quận 1, TP. Hồ Chí Minh 700000",
        ],
      },
      {
        lines: [
          "45 Phố Hàng Bài, Phường Hàng Bài",
          "Quận Hoàn Kiếm, Hà Nội 100000",
        ],
      },
      {
        lines: [
          "10 Đường Bạch Đằng, Phường Thạch Thang",
          "Quận Hải Châu, Đà Nẵng 550000",
        ],
      },
    ],
    format:
      "Vietnamese with its diacritics; six-digit postcode at the end; Đường is street, Phường a ward, Quận a district, TP. a city.",
  },
  {
    country: "ID",
    addresses: [
      { lines: ["Jl. Jenderal Sudirman No. 10", "Jakarta 10220"] },
      { lines: ["Jl. Asia Afrika No. 100", "Bandung 40112"] },
      { lines: ["Jl. Pemuda No. 50", "Surabaya 60271"] },
    ],
    format:
      "Five-digit postcode after the city; Jl. is short for Jalan (street), No. for nomor (number).",
  },
  {
    country: "IN",
    addresses: [
      { lines: ["42 Mahatma Gandhi Road", "Bengaluru, Karnataka 560001"] },
      { lines: ["10 Lakshmi Road", "Pune, Maharashtra 411002"] },
      { lines: ["20 Mirza Ismail Road", "Jaipur, Rajasthan 302001"] },
    ],
    format:
      "Six-digit PIN code at the end after the state; Road, Marg and Nagar recur in English and transliterated Hindi street names.",
  },
  {
    country: "TR",
    addresses: [
      { lines: ["İstiklal Caddesi No: 10 D: 4", "34435 Beyoğlu / İstanbul"] },
      {
        lines: [
          "Kıbrıs Şehitleri Caddesi No: 20 D: 3",
          "35220 Alsancak / İzmir",
        ],
      },
      {
        lines: [
          "Tunalı Hilmi Caddesi No: 50 D: 6",
          "06680 Kavaklıdere / Ankara",
        ],
      },
    ],
    format:
      "Five-digit postcode; Caddesi is avenue, No: the street number, D: the apartment (daire); district and city are separated by a slash. Turkish letters: ı, ş, ğ, ç, ö, ü.",
  },
  {
    country: "ZA",
    addresses: [
      { lines: ["123 Main Road, Rondebosch", "Cape Town 7700"] },
      { lines: ["45 Commissioner Street", "Johannesburg 2001"] },
      { lines: ["10 Florida Road, Morningside", "Durban 4001"] },
    ],
    format:
      "Four-digit postcode after the town, no state code. Street names come in English or Afrikaans (Straat, Laan); South Africa has three capitals and 12 official languages.",
  },
  {
    country: "MA",
    addresses: [
      { lines: ["12 Avenue Hassan II", "Casablanca 20000"] },
      { lines: ["5 Avenue Mohammed V", "Rabat 10000"] },
      { lines: ["20 Rue de la Liberté", "Marrakech 40000"] },
    ],
    format:
      "French street words with Arabic town names in daily use; five-digit postcode after the town. Tunisia's postcodes have four digits, Algeria's five.",
  },
  {
    country: "AU",
    addresses: [
      { lines: ["Level 3, 100 George Street", "Sydney NSW 2000"] },
      { lines: ["50 Bourke Street", "Melbourne VIC 3000"] },
      { lines: ["20 Queen Street", "Brisbane QLD 4000"] },
    ],
    format:
      "State abbreviation before the four-digit postcode (NSW 2000, VIC 3000, QLD 4000); Level 3 comes first for an office. Postcodes cluster by state: 2xxx New South Wales, 3xxx Victoria, 4xxx Queensland.",
  },
  {
    country: "NZ",
    addresses: [
      { lines: ["42 Queen Street", "Auckland 1010"] },
      { lines: ["10 Lambton Quay", "Wellington 6011"] },
      { lines: ["100 Riccarton Road", "Christchurch 8041"] },
    ],
    format:
      "Four-digit postcode after the town and no state code; Quay, Road and Street in English. Australian addresses carry a state abbreviation before the postcode; these do not.",
  },
];
