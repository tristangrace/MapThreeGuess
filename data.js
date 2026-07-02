/**
 * Country dataset for Terra Incognita.
 *
 * id     — ISO 3166-1 numeric code (matches world-atlas topojson feature ids)
 * iso2   — ISO 3166-1 alpha-2 (used for flag images via flagcdn.com)
 * popM   — population in millions (UN World Population Prospects, 2024 estimates)
 * gdpB   — nominal GDP in billions of USD (IMF World Economic Outlook, 2024 estimates)
 * lat/lng — visual centroid used for camera targeting
 * z      — camera altitude when zoomed in (larger countries need a higher view)
 */
const COUNTRIES = [
  // ——— North & Central America, Caribbean ———
  { id: 840, iso2: "us", name: "United States",      region: "North America", lat: 39.8,  lng: -98.6,  popM: 340.1,  gdpB: 29200, z: 1.6  },
  { id: 124, iso2: "ca", name: "Canada",             region: "North America", lat: 60.0,  lng: -100.0, popM: 39.9,   gdpB: 2210,  z: 1.6  },
  { id: 484, iso2: "mx", name: "Mexico",             region: "North America", lat: 23.9,  lng: -102.5, popM: 130.9,  gdpB: 1850,  z: 1.0  },
  { id: 320, iso2: "gt", name: "Guatemala",          region: "North America", lat: 15.7,  lng: -90.2,  popM: 18.4,   gdpB: 110,   z: 0.45 },
  { id: 188, iso2: "cr", name: "Costa Rica",         region: "North America", lat: 9.9,   lng: -84.2,  popM: 5.2,    gdpB: 96,    z: 0.4  },
  { id: 591, iso2: "pa", name: "Panama",             region: "North America", lat: 8.5,   lng: -80.1,  popM: 4.5,    gdpB: 87,    z: 0.4  },
  { id: 214, iso2: "do", name: "Dominican Republic", region: "North America", lat: 18.9,  lng: -70.5,  popM: 11.4,   gdpB: 124,   z: 0.4  },
  { id: 388, iso2: "jm", name: "Jamaica",            region: "North America", lat: 18.1,  lng: -77.3,  popM: 2.8,    gdpB: 20,    z: 0.35 },

  // ——— South America ———
  { id: 76,  iso2: "br", name: "Brazil",             region: "South America", lat: -10.8, lng: -52.9,  popM: 212.0,  gdpB: 2190,  z: 1.5  },
  { id: 32,  iso2: "ar", name: "Argentina",          region: "South America", lat: -35.4, lng: -65.2,  popM: 45.7,   gdpB: 633,   z: 1.2  },
  { id: 152, iso2: "cl", name: "Chile",              region: "South America", lat: -37.7, lng: -71.4,  popM: 19.8,   gdpB: 330,   z: 1.1  },
  { id: 170, iso2: "co", name: "Colombia",           region: "South America", lat: 3.9,   lng: -73.1,  popM: 52.9,   gdpB: 418,   z: 0.8  },
  { id: 604, iso2: "pe", name: "Peru",               region: "South America", lat: -9.2,  lng: -75.0,  popM: 34.2,   gdpB: 289,   z: 0.9  },
  { id: 218, iso2: "ec", name: "Ecuador",            region: "South America", lat: -1.6,  lng: -78.4,  popM: 18.1,   gdpB: 121,   z: 0.5  },
  { id: 68,  iso2: "bo", name: "Bolivia",            region: "South America", lat: -16.7, lng: -64.4,  popM: 12.4,   gdpB: 48,    z: 0.8  },
  { id: 858, iso2: "uy", name: "Uruguay",            region: "South America", lat: -32.8, lng: -55.9,  popM: 3.4,    gdpB: 81,    z: 0.5  },
  { id: 600, iso2: "py", name: "Paraguay",           region: "South America", lat: -23.3, lng: -58.2,  popM: 6.9,    gdpB: 45,    z: 0.6  },

  // ——— Europe ———
  { id: 826, iso2: "gb", name: "United Kingdom",     region: "Europe", lat: 54.0, lng: -2.5,  popM: 69.1,  gdpB: 3590, z: 0.6  },
  { id: 250, iso2: "fr", name: "France",             region: "Europe", lat: 46.6, lng: 2.5,   popM: 68.5,  gdpB: 3170, z: 0.6  },
  { id: 276, iso2: "de", name: "Germany",            region: "Europe", lat: 51.1, lng: 10.4,  popM: 84.5,  gdpB: 4660, z: 0.6  },
  { id: 380, iso2: "it", name: "Italy",              region: "Europe", lat: 42.8, lng: 12.5,  popM: 58.9,  gdpB: 2380, z: 0.6  },
  { id: 724, iso2: "es", name: "Spain",              region: "Europe", lat: 40.2, lng: -3.6,  popM: 48.4,  gdpB: 1730, z: 0.6  },
  { id: 620, iso2: "pt", name: "Portugal",           region: "Europe", lat: 39.6, lng: -8.5,  popM: 10.5,  gdpB: 298,  z: 0.45 },
  { id: 528, iso2: "nl", name: "Netherlands",        region: "Europe", lat: 52.2, lng: 5.6,   popM: 18.1,  gdpB: 1220, z: 0.4  },
  { id: 56,  iso2: "be", name: "Belgium",            region: "Europe", lat: 50.6, lng: 4.6,   popM: 11.8,  gdpB: 662,  z: 0.4  },
  { id: 756, iso2: "ch", name: "Switzerland",        region: "Europe", lat: 46.8, lng: 8.2,   popM: 8.9,   gdpB: 938,  z: 0.4  },
  { id: 40,  iso2: "at", name: "Austria",            region: "Europe", lat: 47.6, lng: 14.1,  popM: 9.1,   gdpB: 535,  z: 0.45 },
  { id: 616, iso2: "pl", name: "Poland",             region: "Europe", lat: 52.1, lng: 19.4,  popM: 38.5,  gdpB: 862,  z: 0.6  },
  { id: 203, iso2: "cz", name: "Czechia",            region: "Europe", lat: 49.8, lng: 15.3,  popM: 10.9,  gdpB: 343,  z: 0.45 },
  { id: 752, iso2: "se", name: "Sweden",             region: "Europe", lat: 62.8, lng: 16.7,  popM: 10.6,  gdpB: 610,  z: 0.8  },
  { id: 578, iso2: "no", name: "Norway",             region: "Europe", lat: 64.6, lng: 12.7,  popM: 5.6,   gdpB: 485,  z: 0.8  },
  { id: 246, iso2: "fi", name: "Finland",            region: "Europe", lat: 64.5, lng: 26.3,  popM: 5.6,   gdpB: 306,  z: 0.7  },
  { id: 208, iso2: "dk", name: "Denmark",            region: "Europe", lat: 56.0, lng: 9.5,   popM: 6.0,   gdpB: 412,  z: 0.4  },
  { id: 372, iso2: "ie", name: "Ireland",            region: "Europe", lat: 53.2, lng: -8.1,  popM: 5.3,   gdpB: 560,  z: 0.4  },
  { id: 352, iso2: "is", name: "Iceland",            region: "Europe", lat: 64.9, lng: -18.6, popM: 0.39,  gdpB: 33,   z: 0.45 },
  { id: 300, iso2: "gr", name: "Greece",             region: "Europe", lat: 39.1, lng: 22.9,  popM: 10.4,  gdpB: 245,  z: 0.5  },
  { id: 642, iso2: "ro", name: "Romania",            region: "Europe", lat: 45.9, lng: 25.0,  popM: 19.0,  gdpB: 370,  z: 0.5  },
  { id: 348, iso2: "hu", name: "Hungary",            region: "Europe", lat: 47.2, lng: 19.4,  popM: 9.6,   gdpB: 223,  z: 0.45 },
  { id: 804, iso2: "ua", name: "Ukraine",            region: "Europe", lat: 49.0, lng: 31.4,  popM: 37.9,  gdpB: 184,  z: 0.7  },
  { id: 191, iso2: "hr", name: "Croatia",            region: "Europe", lat: 45.4, lng: 16.4,  popM: 3.9,   gdpB: 89,   z: 0.4  },
  { id: 688, iso2: "rs", name: "Serbia",             region: "Europe", lat: 44.2, lng: 20.8,  popM: 6.6,   gdpB: 82,   z: 0.4  },
  { id: 100, iso2: "bg", name: "Bulgaria",           region: "Europe", lat: 42.8, lng: 25.2,  popM: 6.4,   gdpB: 108,  z: 0.45 },
  { id: 643, iso2: "ru", name: "Russia",             region: "Europe", lat: 61.5, lng: 90.0,  popM: 143.8, gdpB: 2180, z: 1.8  },

  // ——— Asia ———
  { id: 156, iso2: "cn", name: "China",              region: "Asia", lat: 35.9,  lng: 104.2, popM: 1416,  gdpB: 18300, z: 1.5  },
  { id: 392, iso2: "jp", name: "Japan",              region: "Asia", lat: 36.6,  lng: 138.2, popM: 123.7, gdpB: 4070,  z: 0.8  },
  { id: 410, iso2: "kr", name: "South Korea",        region: "Asia", lat: 36.4,  lng: 127.9, popM: 51.7,  gdpB: 1870,  z: 0.45 },
  { id: 356, iso2: "in", name: "India",              region: "Asia", lat: 21.0,  lng: 78.7,  popM: 1451,  gdpB: 3910,  z: 1.2  },
  { id: 586, iso2: "pk", name: "Pakistan",           region: "Asia", lat: 29.9,  lng: 69.4,  popM: 251.3, gdpB: 375,   z: 0.9  },
  { id: 50,  iso2: "bd", name: "Bangladesh",         region: "Asia", lat: 23.7,  lng: 90.4,  popM: 173.6, gdpB: 450,   z: 0.5  },
  { id: 144, iso2: "lk", name: "Sri Lanka",          region: "Asia", lat: 7.9,   lng: 80.7,  popM: 21.9,  gdpB: 85,    z: 0.4  },
  { id: 524, iso2: "np", name: "Nepal",              region: "Asia", lat: 28.2,  lng: 84.0,  popM: 29.7,  gdpB: 44,    z: 0.45 },
  { id: 764, iso2: "th", name: "Thailand",           region: "Asia", lat: 15.1,  lng: 101.0, popM: 71.7,  gdpB: 529,   z: 0.7  },
  { id: 704, iso2: "vn", name: "Vietnam",            region: "Asia", lat: 16.2,  lng: 107.8, popM: 100.9, gdpB: 470,   z: 0.7  },
  { id: 116, iso2: "kh", name: "Cambodia",           region: "Asia", lat: 12.7,  lng: 104.9, popM: 17.6,  gdpB: 47,    z: 0.45 },
  { id: 458, iso2: "my", name: "Malaysia",           region: "Asia", lat: 4.0,   lng: 108.0, popM: 34.6,  gdpB: 422,   z: 0.7  },
  { id: 360, iso2: "id", name: "Indonesia",          region: "Asia", lat: -2.5,  lng: 117.9, popM: 283.5, gdpB: 1400,  z: 1.3  },
  { id: 608, iso2: "ph", name: "Philippines",        region: "Asia", lat: 12.9,  lng: 121.8, popM: 114.9, gdpB: 462,   z: 0.8  },
  { id: 496, iso2: "mn", name: "Mongolia",           region: "Asia", lat: 46.8,  lng: 103.1, popM: 3.5,   gdpB: 23,    z: 0.9  },
  { id: 398, iso2: "kz", name: "Kazakhstan",         region: "Asia", lat: 48.2,  lng: 66.9,  popM: 20.3,  gdpB: 292,   z: 1.1  },
  { id: 860, iso2: "uz", name: "Uzbekistan",         region: "Asia", lat: 41.6,  lng: 63.9,  popM: 36.4,  gdpB: 112,   z: 0.7  },

  // ——— Middle East & West Asia ———
  { id: 792, iso2: "tr", name: "Turkey",             region: "Middle East", lat: 39.0, lng: 35.4, popM: 87.5, gdpB: 1340, z: 0.6  },
  { id: 682, iso2: "sa", name: "Saudi Arabia",       region: "Middle East", lat: 24.2, lng: 44.5, popM: 33.9, gdpB: 1110, z: 0.9  },
  { id: 784, iso2: "ae", name: "United Arab Emirates", region: "Middle East", lat: 23.9, lng: 54.3, popM: 11.0, gdpB: 545, z: 0.4 },
  { id: 634, iso2: "qa", name: "Qatar",              region: "Middle East", lat: 25.3, lng: 51.2, popM: 3.0,  gdpB: 221,  z: 0.3  },
  { id: 414, iso2: "kw", name: "Kuwait",             region: "Middle East", lat: 29.3, lng: 47.6, popM: 4.9,  gdpB: 161,  z: 0.3  },
  { id: 512, iso2: "om", name: "Oman",               region: "Middle East", lat: 20.6, lng: 56.1, popM: 4.7,  gdpB: 110,  z: 0.6  },
  { id: 400, iso2: "jo", name: "Jordan",             region: "Middle East", lat: 31.3, lng: 36.4, popM: 11.5, gdpB: 53,   z: 0.4  },
  { id: 376, iso2: "il", name: "Israel",             region: "Middle East", lat: 31.4, lng: 35.0, popM: 9.4,  gdpB: 528,  z: 0.35 },
  { id: 364, iso2: "ir", name: "Iran",               region: "Middle East", lat: 32.6, lng: 54.3, popM: 90.6, gdpB: 434,  z: 0.9  },
  { id: 368, iso2: "iq", name: "Iraq",               region: "Middle East", lat: 33.1, lng: 43.7, popM: 46.0, gdpB: 265,  z: 0.6  },

  // ——— Africa ———
  { id: 818, iso2: "eg", name: "Egypt",              region: "Africa", lat: 26.8,  lng: 29.8,  popM: 116.5, gdpB: 380, z: 0.7  },
  { id: 504, iso2: "ma", name: "Morocco",            region: "Africa", lat: 31.8,  lng: -7.1,  popM: 38.1,  gdpB: 152, z: 0.6  },
  { id: 12,  iso2: "dz", name: "Algeria",            region: "Africa", lat: 28.2,  lng: 2.6,   popM: 46.8,  gdpB: 266, z: 0.9  },
  { id: 788, iso2: "tn", name: "Tunisia",            region: "Africa", lat: 34.1,  lng: 9.6,   popM: 12.3,  gdpB: 53,  z: 0.4  },
  { id: 566, iso2: "ng", name: "Nigeria",            region: "Africa", lat: 9.6,   lng: 8.1,   popM: 232.7, gdpB: 195, z: 0.7  },
  { id: 288, iso2: "gh", name: "Ghana",              region: "Africa", lat: 7.9,   lng: -1.0,  popM: 34.4,  gdpB: 75,  z: 0.45 },
  { id: 686, iso2: "sn", name: "Senegal",            region: "Africa", lat: 14.4,  lng: -14.5, popM: 18.5,  gdpB: 33,  z: 0.45 },
  { id: 384, iso2: "ci", name: "Côte d'Ivoire",      region: "Africa", lat: 7.6,   lng: -5.6,  popM: 31.9,  gdpB: 87,  z: 0.45 },
  { id: 231, iso2: "et", name: "Ethiopia",           region: "Africa", lat: 8.6,   lng: 39.6,  popM: 132.1, gdpB: 145, z: 0.7  },
  { id: 404, iso2: "ke", name: "Kenya",              region: "Africa", lat: 0.5,   lng: 37.9,  popM: 56.4,  gdpB: 116, z: 0.55 },
  { id: 834, iso2: "tz", name: "Tanzania",           region: "Africa", lat: -6.6,  lng: 34.8,  popM: 68.6,  gdpB: 79,  z: 0.6  },
  { id: 800, iso2: "ug", name: "Uganda",             region: "Africa", lat: 1.4,   lng: 32.3,  popM: 50.0,  gdpB: 55,  z: 0.45 },
  { id: 180, iso2: "cd", name: "DR Congo",           region: "Africa", lat: -2.9,  lng: 23.7,  popM: 109.3, gdpB: 71,  z: 0.9  },
  { id: 24,  iso2: "ao", name: "Angola",             region: "Africa", lat: -12.3, lng: 17.5,  popM: 37.9,  gdpB: 92,  z: 0.8  },
  { id: 894, iso2: "zm", name: "Zambia",             region: "Africa", lat: -13.5, lng: 27.8,  popM: 21.3,  gdpB: 27,  z: 0.6  },
  { id: 716, iso2: "zw", name: "Zimbabwe",           region: "Africa", lat: -19.0, lng: 29.9,  popM: 16.6,  gdpB: 35,  z: 0.5  },
  { id: 508, iso2: "mz", name: "Mozambique",         region: "Africa", lat: -17.3, lng: 35.5,  popM: 34.6,  gdpB: 22,  z: 0.8  },
  { id: 72,  iso2: "bw", name: "Botswana",           region: "Africa", lat: -22.3, lng: 24.7,  popM: 2.5,   gdpB: 20,  z: 0.55 },
  { id: 516, iso2: "na", name: "Namibia",            region: "Africa", lat: -22.1, lng: 17.2,  popM: 3.0,   gdpB: 13,  z: 0.7  },
  { id: 710, iso2: "za", name: "South Africa",       region: "Africa", lat: -29.0, lng: 24.8,  popM: 63.2,  gdpB: 403, z: 0.8  },
  { id: 450, iso2: "mg", name: "Madagascar",         region: "Africa", lat: -19.4, lng: 46.7,  popM: 31.2,  gdpB: 16,  z: 0.7  },

  // ——— Oceania ———
  { id: 36,  iso2: "au", name: "Australia",          region: "Oceania", lat: -25.3, lng: 134.5, popM: 26.7, gdpB: 1800, z: 1.5 },
  { id: 554, iso2: "nz", name: "New Zealand",        region: "Oceania", lat: -41.8, lng: 172.8, popM: 5.2,  gdpB: 252,  z: 0.7 },
  { id: 598, iso2: "pg", name: "Papua New Guinea",   region: "Oceania", lat: -6.5,  lng: 145.2, popM: 10.6, gdpB: 31,   z: 0.6 },
];
