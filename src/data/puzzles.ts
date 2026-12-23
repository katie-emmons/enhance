export type Puzzle = {
  id: number;
  category: string;
  image: string;
  answer: string;
  acceptedAnswers?: string[];
  attribution: {
    author: string;
    license: string;
    licenseUrl: string;
    sourceUrl: string;
    creditText: string;
    title?: string;
    modifications?: string;
  };
};

export const puzzles: Puzzle[] = [
  {
    id: 1,
    category: "Animals",
    image: "/images/elephant.jpg",
    answer: "elephant",
    attribution: {
      author: "Charles J. Sharp",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:African_elephant_(Loxodonta_africana)_2.jpg",
      creditText: "Charles J. Sharp, CC BY-SA 4.0, via Wikimedia Commons",
      title: "African elephant (Loxodonta africana) 2",
      modifications: "Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  },
  {
    id: 2,
    category: "Animals",
    image: "/images/flamingos.jpg",
    answer: "flamingo",
    acceptedAnswers: ["flamingos", "flamingoes"],
    attribution: {
      author: "Christian Mehlführer, User:Chmehl",
      license: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:James_Flamingos_MC.jpg",
      creditText: "Christian Mehlführer, User:Chmehl, CC BY 3.0, via Wikimedia Commons",
      title: "James Flamingos MC",
      modifications: "Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  },
  {
    id: 3,
    category: "Animals",
    image: "/images/giraffe.jpeg",
    answer: "giraffe",
    acceptedAnswers: ["giraffes"],
    attribution: {
      author: "Luca Galuzzi (Lucag)",
      license: "CC BY-SA 2.5",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/2.5/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Giraffe_Ithala_KZN_South_Africa_Luca_Galuzzi_2004.JPG",
      creditText: "Luca Galuzzi (Lucag), CC BY-SA 2.5, via Wikimedia Commons",
      title: "Giraffe Ithala KZN South Africa Luca Galuzzi 2004",
      modifications: "Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  },
  {
    id: 4,
    category: "Animals",
    image: "/images/orca.jpg",
    answer: "orca",
    acceptedAnswers: ["orcas", "killer whale", "killer whales", "whale"],
    attribution: {
      author: "Robert Pittman",
      license: "Public domain",
      licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Killerwhales_jumping_(cropped).jpg",
      creditText: "Robert Pittman, Public domain, via Wikimedia Commons",
      title: "Killerwhales jumping (cropped)",
      modifications: "Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  },
  {
    id: 5,
    category: "Animals",
    image: "/images/panda.jpg",
    answer: "panda",
    acceptedAnswers: ["pandas", "giant panda", "giant pandas", "panda bear", "panda bears"],
    attribution: {
      author: "Benjamín Núñez González",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Ailuropoda_melanoleuca_en_el_Zoo_de_Madrid,_Espa%C3%B1a,_2017_17.jpg",
      creditText: "Benjamín Núñez González, CC BY-SA 4.0, via Wikimedia Commons",
      title: "Ailuropoda melanoleuca en el Zoo de Madrid, España, 2017 17",
      modifications: "Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  },
  {
    id: 6,
    category: "Landmarks",
    image: "/images/golden_gate_bridge.jpg",
    answer: "golden gate bridge",
    acceptedAnswers: ["the golden gate bridge", "golden gate"],
    attribution: {
      author: "Rich Niewiroski Jr.",
      license: "CC BY 2.5",
      licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:GoldenGateBridge-001.jpg",
      creditText: "Rich Niewiroski Jr., CC BY 2.5, via Wikimedia Commons",
      title: "GoldenGateBridge-001",
      modifications: "Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  },
  {
    id: 7,
    category: "Landmarks",
    image: "/images/machu_picchu.jpeg",
    answer: "machu picchu",
    acceptedAnswers: ["machu pichu"],
    attribution: {
      author: "Diego Delso",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Machu_Picchu,_Per%C3%BA,_2015-07-30,_DD_47.JPG",
      creditText: "Diego Delso, CC BY-SA 4.0, via Wikimedia Commons",
      title: "Machu Picchu, Perú, 2015-07-30, DD 47",
      modifications: "Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  },
  {
    id: 8,
    category: "Landmarks",
    image: "/images/statue_of_liberty.jpg",
    answer: "statue of liberty",
    acceptedAnswers: ["the statue of liberty", "lady liberty"],
    attribution: {
      author: "William Warby",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Statue_of_Liberty,_NY_(cropped).jpg",
      creditText: "William Warby, CC BY 2.0, via Wikimedia Commons",
      title: "Statue of Liberty",
      modifications: "Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  },
  {
    id: 9,
    category: "Landmarks",
    image: "/images/taj_mahal.jpg",
    answer: "taj mahal",
    acceptedAnswers: ["the taj mahal"],
    attribution: {
      author: "© Vyacheslav Argenberg",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Taj_Mahal_Eternal_2,_Agra,_India.jpg",
      creditText: "© Vyacheslav Argenberg, CC BY 4.0, via Wikimedia Commons",
      title: "Taj Mahal Eternal 2, Agra, India",
      modifications: "Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  },
  {
    id: 10,
    category: "Landmarks",
    image: "/images/tour_eiffel.jpg",
    answer: "eiffel tower",
    acceptedAnswers: ["the eiffel tower", "tour eiffel"],
    attribution: {
      author: "© William Crochot",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Tour_Eiffel_-_20150801_13h38_(10610).jpg",
      creditText: "© William Crochot / Wikimedia Commons, CC BY-SA 4.0",
      title: "Tour Eiffel - 20150801 13h38 (10610)",
      modifications: "Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  },
  {
    id: 11,
    category: "Food",
    image: "/images/strawberries.jpg",
    answer: "strawberries",
    acceptedAnswers: ["strawberry"],
    attribution: {
      author: "Brian Prechtel",
      license: "Public domain",
      licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Strawberries.jpg",
      creditText: "Brian Prechtel, Public domain, via Wikimedia Commons",
      title: "Strawberries",
      modifications: "Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  },
  {
    id: 12,
    category: "Food",
    image: "/images/pizza.jpg",
    answer: "pizza",
    attribution: {
      author: "Dale Cruse from San Francisco, CA, USA",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Pizza_(48835114221).jpg",
      creditText: "Dale Cruse from San Francisco, CA, USA, CC BY 2.0, via Wikimedia Commons",
      title: "pizza",
      modifications: "Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  },
  {
    id: 13,
    category: "Food",
    image: "/images/watermelon.jpg",
    answer: "watermelon",
    acceptedAnswers: ["watermelons"],
    attribution: {
      author: "Harsha K R",
      license: "CC BY-SA 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Sliced_Watermelon.jpg",
      creditText: "Harsha K R, CC BY-SA 2.0, via Wikimedia Commons",
      title: "Sliced Watermelon",
      modifications: "Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  },
  {
    id: 14,
    category: "Food",
    image: "/images/corn.jpg",
    answer: "corn",
    acceptedAnswers: ["corn on the cob", "sweet corn"],
    attribution: {
      author: "darwin Bell",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Corn_on_the_cob.jpg",
      creditText: "darwin Bell, CC BY 2.0, via Wikimedia Commons",
      title: "corntastic",
      modifications: "Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  },
  {
    id: 15,
    category: "Food",
    image: "/images/oranges.jpg",
    answer: "oranges",
    acceptedAnswers: ["orange"],
    attribution: {
      author: "Andrew Malone",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Oranges_(356298118).jpg",
      creditText: "Andrew Malone, CC BY 2.0, via Wikimedia Commons",
      title: "Oranges",
      modifications: "Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  },
  {
    id: 16,
    category: "Animals",
    image: "/images/tiger.jpg",
    answer: "tiger",
    acceptedAnswers: ["tigers"],
    attribution: {
      author: "Steve Wilson",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Tiger_Face_(10971343685).jpg",
      creditText: "Steve Wilson, CC BY 2.0, via Wikimedia Commons",
      title: "Tiger Face",
      modifications: "Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  },
  {
    id: 17,
    category: "Animals",
    image: "/images/puffin.jpg",
    answer: "puffin",
    acceptedAnswers: ["puffins"],
    attribution: {
      author: "Jakub Hałun",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Fratercula_arctica,_Borgarfj%C3%B6r%C3%B0ur_eystri,_Iceland,_20240717_1207_1970.jpg",
      creditText: "Jakub Hałun, CC BY 4.0, via Wikimedia Commons",
      title: "Fratercula arctica, Borgarfjörður eystri, Iceland, 20240717 1207 1970",
      modifications: "Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  },
  {
    id: 18,
    category: "Food",
    image: "/images/bananas.jpg",
    answer: "banana",
    acceptedAnswers: ["bananas"],
    attribution: {
      author: "Brett Jordan",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Bananas_(48585009292).jpg",
      creditText: "Brett Jordan, CC BY 2.0, via Wikimedia Commons",
      title: "Bananas",
      modifications: "Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  },
  {
    id: 19,
    category: "Food",
    image: "/images/kiwi_fruit.jpg",
    answer: "kiwi",
    acceptedAnswers: ["kiwis", "kiwi fruit", "kiwifruit"],
    attribution: {
      author: "Justus Blümer from Deutschland",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Kiwi_(halbiert)_(6042946191).jpg",
      creditText: "Justus Blümer from Deutschland, CC BY 2.0, via Wikimedia Commons",
      title: "Kiwi (halbiert)",
      modifications: "Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  },
  {
    id: 20,
    category: "Food",
    image: "/images/avocado.jpg",
    answer: "avocado",
    acceptedAnswers: ["avocados"],
    attribution: {
      author: "Personal Creations",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Avocado_cross_section_cut_pit_(27802865303).jpg",
      creditText: "Personal Creations, CC BY 2.0, via Wikimedia Commons",
      title: "avocado cross section cut pit",
      modifications: "Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  },
  {
    id: 21,
    category: "Food",
    image: "/images/dragon_fruit.jpg",
    answer: "dragon fruit",
    acceptedAnswers: ["dragonfruit", "pitaya", "pitahaya"],
    attribution: {
      author: "Maja Dumat from Deutschland (Germany)",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Pitahaya_(Hylocereus_undatus).jpg",
      creditText: "Maja Dumat from Deutschland (Germany), CC BY 2.0, via Wikimedia Commons",
      title: "Pitahaya (Hylocereus undatus)",
      modifications: "Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  },
  {
    id: 22,
    category: "Food",
    image: "/images/carrots.jpeg",
    answer: "carrot",
    acceptedAnswers: ["carrots"],
    attribution: {
      author: "domdomegg",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Carrots_at_Ljubljana_Central_Market.JPG",
      creditText: "domdomegg, CC BY 4.0, via Wikimedia Commons",
      title: "Carrots at Ljubljana Central Market",
      modifications: "Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  },
  {
    id: 23,
    category: "Food",
    image: "/images/pumpkins.jpeg",
    answer: "pumpkin",
    acceptedAnswers: ["pumpkins"],
    attribution: {
      author: "Matt Longmire",
      license: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:500px_photo_(233156695).jpeg",
      creditText: "Matt Longmire, CC BY 3.0, via Wikimedia Commons",
      title: "October 24",
      modifications: "Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  },
  {
    id: 24,
    category: "Food",
    image: "/images/cherries.jpg",
    answer: "cherries",
    acceptedAnswers: ["cherry"],
    attribution: {
      author: "spurekar",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Cherry_season_(48216568227).jpg",
      creditText: "spurekar, CC BY 2.0, via Wikimedia Commons",
      title: "Cherry season",
      modifications: "Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  },
  {
    id: 25,
    category: "Food",
    image: "/images/donut.jpg",
    answer: "donut",
    acceptedAnswers: ["donuts", "doughnut", "doughnuts"],
    attribution: {
      author: "Ryan Dickey",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Donut_(20947978454).jpg",
      creditText: "Ryan Dickey, CC BY 2.0, via Wikimedia Commons",
      title: "Donut (20947978454)",
      modifications: "Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  },
  {
    id: 26,
    category: "Food",
    image: "/images/pancakes.jpeg",
    answer: "pancakes",
    acceptedAnswers: ["pancake"],
    attribution: {
      author: "Anna",
      license: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Ricotta_Pancakes_(211739913).jpeg",
      creditText: "Anna, CC BY 3.0, via Wikimedia Commons",
      title: "Ricotta Pancakes",
      modifications: "Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  },
  {
    id: 27,
    category: "Food",
    image: "/images/fries.jpg",
    answer: "french fries",
    acceptedAnswers: ["fries", "chips", "french fry"],
    attribution: {
      author: "Cody and Maureen",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Fries_(3670229193).jpg",
      creditText: "Cody and Maureen, CC BY 2.0, via Wikimedia Commons",
      title: "IMG_1391",
      modifications: "Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  },
  {
    id: 28,
    category: "Food",
    image: "/images/sushi.jpg",
    answer: "sushi",
    attribution: {
      author: "Tim Reckmann from Hamm, Deutschland",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Sushi_(14744409778).jpg",
      creditText: "Tim Reckmann from Hamm, Deutschland, CC BY 2.0, via Wikimedia Commons",
      title: "Sushi",
      modifications: "Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  },
  {
    id: 29,
    category: "Food",
    image: "/images/ice_cream.jpg",
    answer: "ice cream",
    acceptedAnswers: ["icecream", "ice cream cone", "strawberry ice cream"],
    attribution: {
      author: "TheCulinaryGeek from Chicago, USA",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Strawberry_Ice_Cream_Cone_(5076899310).jpg",
      creditText: "TheCulinaryGeek from Chicago, USA, CC BY 2.0, via Wikimedia Commons",
      title: "Strawberry Ice Cream Cone",
      modifications: "Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  },
  {
    id: 30,
    category: "Animals",
    image: "/images/zebra.jpg",
    answer: "zebra",
    acceptedAnswers: ["zebras"],
    attribution: {
      author: "Brian Snelson from Hockley, Essex, England",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Cape_Mountain_Zebra_and_Young.jpg",
      creditText: "Brian Snelson from Hockley, Essex, England, CC BY 2.0, via Wikimedia Commons",
      title: "Cape Mountain Zebra and Young",
      modifications: "Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  },
  {
    id: 31,
    category: "Animals",
    image: "/images/penguin.jpg",
    answer: "penguin",
    acceptedAnswers: ["penguins"],
    attribution: {
      author: "Stanislav Stelmakhovich",
      license: "CC0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Portrait_of_an_African_penguin_on_beach.jpg",
      creditText: "Stanislav Stelmakhovich, CC0, via Wikimedia Commons",
      title: "Portrait of an African penguin on beach",
      modifications: "Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  },
  {
    id: 32,
    category: "Animals",
    image: "/images/peacock.jpg",
    answer: "peacock",
    acceptedAnswers: ["peacocks", "peafowl"],
    attribution: {
      author: "Shino jacob koottanad",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Indian_peafowl_(Pavo_cristatus)_peafowl_dance.jpg",
      creditText: "Shino jacob koottanad, CC BY-SA 4.0, via Wikimedia Commons",
      title: "Indian peafowl (Pavo cristatus) peafowl dance",
      modifications: "Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  },
  {
    id: 33,
    category: "Animals",
    image: "/images/kangaroo.jpg",
    answer: "kangaroo",
    acceptedAnswers: ["kangaroos"],
    attribution: {
      author: "Yi-Kai Tea",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Macropus_giganteus_335059334.jpg",
      creditText: "Yi-Kai Tea, CC BY-SA 4.0, via Wikimedia Commons",
      title: "Macropus giganteus 335059334",
      modifications: "Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  },
  {
    id: 34,
    category: "Animals",
    image: "/images/koala.jpg",
    answer: "koala",
    acceptedAnswers: ["koalas", "koala bear", "koala bears"],
    attribution: {
      author: "Thomas",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Koala_Bear.jpg",
      creditText: "Thomas, CC BY 2.0, via Wikimedia Commons",
      title: "Koala Bear",
      modifications: "Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  },
  {
    id: 35,
    category: "Animals",
    image: "/images/polar_bear.jpg",
    answer: "polar bear",
    acceptedAnswers: ["polar bears"],
    attribution: {
      author: "Alun Williams333",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Arth_wen_Ursus_maritimus.jpg",
      creditText: "Alun Williams333, CC BY-SA 4.0, via Wikimedia Commons",
      title: "Arth wen Ursus maritimus",
      modifications: "Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  },
  {
    id: 36,
    category: "Animals",
    image: "/images/gorilla.jpg",
    answer: "gorilla",
    acceptedAnswers: ["gorillas"],
    attribution: {
      author: "William Warby",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Gorilla_gorilla_gorilla,_London_Zoo_(1).jpg",
      creditText: "William Warby, CC BY 2.0, via Wikimedia Commons",
      title: "Gorilla gorilla gorilla, London Zoo (1)",
      modifications: "Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  },
  {
    id: 37,
    category: "Animals",
    image: "/images/cheetah.jpg",
    answer: "cheetah",
    acceptedAnswers: ["cheetahs"],
    attribution: {
      author: "Charles J. Sharp",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Cheetah_(Acinonyx_jubatus)_female_2.jpg",
      creditText: "Charles J. Sharp, CC BY-SA 4.0, via Wikimedia Commons",
      title: "Cheetah (Acinonyx jubatus) female 2",
      modifications: "Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  },
  {
    id: 38,
    category: "Animals",
    image: "/images/sea_turtle.jpg",
    answer: "sea turtle",
    acceptedAnswers: ["sea turtles", "turtle", "turtles"],
    attribution: {
      author: "Brocken Inaglory",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Green_turtle_swimming_in_Kona_May_2010.jpg",
      creditText: "Brocken Inaglory, CC BY-SA 3.0, via Wikimedia Commons",
      title: "Green turtle swimming in Kona May 2010",
      modifications: "Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  },
  {
    id: 39,
    category: "Animals",
    image: "/images/butterfly.jpg",
    answer: "butterfly",
    acceptedAnswers: ["butterflies"],
    attribution: {
      author: "Alias 0591 from the Netherlands",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Orange_tiger_butterfly_(11840219303).jpg",
      creditText: "Alias 0591 from the Netherlands, CC BY 2.0, via Wikimedia Commons",
      title: "Orange tiger butterfly",
      modifications: "Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  },
  {
    id: 40,
    category: "Animals",
    image: "/images/fox.jpg",
    answer: "fox",
    acceptedAnswers: ["foxes", "red fox", "red foxes"],
    attribution: {
      author: "Bouke ten Cate",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Rode_vos_-_red_fox_-_Vulpes_vulpes_6.tif",
      creditText: "Bouke ten Cate, CC BY 4.0, via Wikimedia Commons",
      title: "Rode vos - red fox - Vulpes vulpes 6",
      modifications: "Converted from TIFF to JPEG. Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  },
  {
    id: 41,
    category: "Animals",
    image: "/images/toucan.jpg",
    answer: "toucan",
    acceptedAnswers: ["toucans"],
    attribution: {
      author: "Keenanhye",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Toucan_Closeup.jpg",
      creditText: "Keenanhye, CC BY 4.0, via Wikimedia Commons",
      title: "Toucan Closeup",
      modifications: "Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  },
  {
    id: 42,
    category: "Landmarks",
    image: "/images/big_ben.jpg",
    answer: "big ben",
    acceptedAnswers: ["big ben clock tower", "elizabeth tower"],
    attribution: {
      author: "David Iliff (Diliff)",
      license: "CC BY 2.5",
      licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Clock_Tower_-_Palace_of_Westminster,_London_-_May_2007.jpg",
      creditText: "Photo by David Iliff, CC BY 2.5, via Wikimedia Commons",
      title: "Clock Tower - Palace of Westminster, London - May 2007",
      modifications: "Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  },
  {
    id: 43,
    category: "Landmarks",
    image: "/images/colosseum.png",
    answer: "colosseum",
    acceptedAnswers: ["the colosseum", "coliseum", "roman colosseum", "rome colosseum"],
    attribution: {
      author: "unbekannt270",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Colosseum_2015.png",
      creditText: "unbekannt270, CC BY 4.0, via Wikimedia Commons",
      title: "Colosseum 2015",
      modifications: "Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  },
  {
    id: 44,
    category: "Landmarks",
    image: "/images/space_needle.jpg",
    answer: "space needle",
    acceptedAnswers: ["the space needle", "seattle space needle"],
    attribution: {
      author: "SEAotter206",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Space_Needle_up_close.jpg",
      creditText: "SEAotter206, CC BY 4.0, via Wikimedia Commons",
      title: "Space Needle up close",
      modifications: "Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  },
  {
    id: 45,
    category: "Landmarks",
    image: "/images/sydney_opera_house.jpg",
    answer: "sydney opera house",
    acceptedAnswers: ["the sydney opera house"],
    attribution: {
      author: "David Stanley from Nanaimo, Canada",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Sydney_Opera_House_(32380040285).jpg",
      creditText: "David Stanley from Nanaimo, Canada, CC BY 2.0, via Wikimedia Commons",
      title: "Sydney Opera House",
      modifications: "Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  },
  {
    id: 46,
    category: "Landmarks",
    image: "/images/mount_rushmore.jpg",
    answer: "mount rushmore",
    acceptedAnswers: ["mt rushmore", "rushmore"],
    attribution: {
      author: "Winkelvi",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Mount_Rushmore_Closeup_2017.jpg",
      creditText: "Winkelvi, CC BY 4.0, via Wikimedia Commons",
      title: "Mount Rushmore Closeup 2017",
      modifications: "Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  },
  {
    id: 47,
    category: "Landmarks",
    image: "/images/leaning_tower_of_pisa.jpg",
    answer: "leaning tower of pisa",
    acceptedAnswers: ["the leaning tower of pisa", "tower of pisa", "pisa tower"],
    attribution: {
      author: "PaestumPaestum",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Exterior_of_the_Leaning_Tower_(Pisa)_in_April_2024.jpg",
      creditText: "PaestumPaestum, CC BY 4.0, via Wikimedia Commons",
      title: "Exterior of the Leaning Tower (Pisa) in April 2024",
      modifications: "Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  },
  {
    id: 48,
    category: "Landmarks",
    image: "/images/stonehenge.jpg",
    answer: "stonehenge",
    attribution: {
      author: "garethwiscombe",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Stonehenge2007_07_30.jpg",
      creditText: "garethwiscombe, CC BY 2.0, via Wikimedia Commons",
      title: "Stonehenge2007 07 30",
      modifications: "Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  },
  {
    id: 49,
    category: "Landmarks",
    image: "/images/hollywood_sign.jpg",
    answer: "hollywood sign",
    acceptedAnswers: ["the hollywood sign", "hollywood"],
    attribution: {
      author: "Flickr user: raindog808",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Hollywood_sign_354080327.jpg",
      creditText: "Flickr user: raindog808, CC BY 2.0, via Wikimedia Commons",
      title: "Hollywood sign 354080327",
      modifications: "Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  },
  {
    id: 50,
    category: "Landmarks",
    image: "/images/brandenburg_gate.jpeg",
    answer: "brandenburg gate",
    acceptedAnswers: ["the brandenburg gate", "brandenburger tor"],
    attribution: {
      author: "Pierre Selim Huard",
      license: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Brandenburg_Gate_(131402083).jpeg",
      creditText: "Pierre Selim Huard, CC BY 3.0, via Wikimedia Commons",
      title: "Brandenburg Gate",
      modifications: "Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  },
  {
    id: 51,
    category: "Landmarks",
    image: "/images/mount_fuji.jpeg",
    answer: "mount fuji",
    acceptedAnswers: ["mt fuji", "fuji", "fujisan"],
    attribution: {
      author: "Midori",
      license: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Lake_Kawaguchiko_Sakura_Mount_Fuji_3.JPG",
      creditText: "Midori, CC BY 3.0, via Wikimedia Commons",
      title: "Lake Kawaguchiko Sakura Mount Fuji 3",
      modifications: "Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  },
  {
    id: 52,
    category: "Landmarks",
    image: "/images/great_wall_of_china.jpg",
    answer: "great wall of china",
    acceptedAnswers: ["the great wall of china", "great wall", "the great wall"],
    attribution: {
      author: "Peter Dowley from Dubai, United Arab Emirates",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Great_Wall_of_China_(2639612640).jpg",
      creditText: "Peter Dowley from Dubai, United Arab Emirates, CC BY 2.0, via Wikimedia Commons",
      title: "Great Wall of China",
      modifications: "Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  },
  {
    id: 53,
    category: "Animals",
    image: "/images/cow.jpg",
    answer: "cow",
    acceptedAnswers: ["cows", "cattle"],
    attribution: {
      author: "Trougnouf (Benoit Brummer)",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Cow_along_the_RAVeL_5_L38_in_Thimister-Clermont,_Belgium_(DSCF6054).jpg",
      creditText: "Trougnouf (Benoit Brummer), CC BY 4.0, via Wikimedia Commons",
      title: "Cow along the RAVeL 5 L38 in Thimister-Clermont, Belgium (DSCF6054)",
      modifications: "Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  },
  {
    id: 54,
    category: "Food",
    image: "/images/apple.jpg",
    answer: "apple",
    acceptedAnswers: ["apples", "red apple", "red apples"],
    attribution: {
      author: "Abhijit Tembhekar from Mumbai, India",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Red_Apple.jpg",
      creditText: "Abhijit Tembhekar from Mumbai, India, CC BY 2.0, via Wikimedia Commons",
      title: "Red Apple",
      modifications: "Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  },
  {
    id: 55,
    category: "Food",
    image: "/images/green_pepper.jpg",
    answer: "bell pepper",
    acceptedAnswers: ["bell peppers", "green pepper", "green peppers", "green bell pepper"],
    attribution: {
      author: "Sharunas Jurevic from Vilnius, Lithuania",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Green_Pepper_(5572058462).jpg",
      creditText: "Sharunas Jurevic from Vilnius, Lithuania, CC BY 2.0, via Wikimedia Commons",
      title: "Green Pepper",
      modifications: "Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  },
  {
    id: 56,
    category: "Food",
    image: "/images/tomato.jpeg",
    answer: "tomatoes",
    acceptedAnswers: ["tomato"],
    attribution: {
      author: "Rochellecarr",
      license: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:The_First_Tomato_(92571527).jpeg",
      creditText: "Rochellecarr, CC BY 3.0, via Wikimedia Commons",
      title: "The First Tomato",
      modifications: "Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  },
  {
    id: 57,
    category: "Landmarks",
    image: "/images/niagra_falls.jpg",
    answer: "niagara falls",
    acceptedAnswers: ["niagra falls", "niagara waterfall"],
    attribution: {
      author: "Boris  Dzhingarov",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Niagra_Falls_-_Waterfalls_(9856069786).jpg",
      creditText: "Boris  Dzhingarov, CC BY 2.0, via Wikimedia Commons",
      title: "Niagra Falls - Waterfalls",
      modifications: "Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  },
  {
    id: 58,
    category: "Landmarks",
    image: "/images/petra.jpg",
    answer: "petra",
    acceptedAnswers: ["al khazneh", "al-khazneh", "the treasury at petra", "petra treasury"],
    attribution: {
      author: "© Vyacheslav Argenberg",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Al-Khazneh,_Petra,_Jordan.jpg",
      creditText: "© Vyacheslav Argenberg, CC BY 4.0, via Wikimedia Commons",
      title: "Al-Khazneh, Petra, Jordan",
      modifications: "Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  },
  {
    id: 59,
    category: "Landmarks",
    image: "/images/grand_canyon.jpg",
    answer: "grand canyon",
    acceptedAnswers: ["the grand canyon"],
    attribution: {
      author: "Paul Fundenburg",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      sourceUrl: "https://www.flickr.com/photos/fundenburg/2614575323",
      creditText: "Paul Fundenburg, CC BY 2.0, via Flickr",
      title: "Grand Canyon",
      modifications: "Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  },
  {
    id: 60,
    category: "Landmarks",
    image: "/images/st_basils_cathedral.jpg",
    answer: "st. basil's cathedral",
    acceptedAnswers: ["saint basils cathedral", "st basil cathedral", "saint basil cathedral", "st basils"],
    attribution: {
      author: "verygreen",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      sourceUrl: "https://www.flickr.com/photos/29673072@N03/3334505382",
      creditText: "verygreen, CC BY 2.0, via Flickr",
      title: "St. Basil's Cathedral / Храм Василия Блаженного",
      modifications: "Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  },
  {
    "id": 61,
    "category": "Animals",
    "image": "/images/meerkat.jpg",
    "answer": "meerkat",
    "acceptedAnswers": [],
    "attribution": {
      "author": "Charles J. Sharp",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Meerkat_(Suricata_suricatta)_with_3_young.jpg",
      "creditText": "Charles J. Sharp, CC BY-SA 4.0, via Wikimedia Commons",
      "title": "Meerkat (Suricata suricatta) with 3 young",
      "modifications": "Displayed with a square crop as needed and progressively pixelated during gameplay."
    }
  },
  {
    "id": 62,
    "category": "Animals",
    "image": "/images/squirrel.jpg",
    "answer": "squirrel",
    "acceptedAnswers": [
      "grey squirrel",
      "gray squirrel"
    ],
    "attribution": {
      "author": "Charles J. Sharp",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Grey_squirrel_(Sciurus_carolinensis)_02.jpg",
      "creditText": "Charles J. Sharp, CC BY-SA 4.0, via Wikimedia Commons",
      "title": "Grey squirrel (Sciurus carolinensis) 02",
      "modifications": "Displayed with a square crop as needed and progressively pixelated during gameplay."
    }
  },
  {
    "id": 63,
    "category": "Animals",
    "image": "/images/sheep.jpg",
    "answer": "sheep",
    "acceptedAnswers": [
      "lamb",
      "mountain sheep",
      "mt sheep"
    ],
    "attribution": {
      "author": "Basotxerri",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Stubai_-_Tiroler_Bergschaf_-BT-_01.jpg",
      "creditText": "Basotxerri, CC BY-SA 4.0, via Wikimedia Commons",
      "title": "Stubai - Tiroler Bergschaf -BT- 01",
      "modifications": "Displayed with a square crop as needed and progressively pixelated during gameplay."
    }
  },
  {
    "id": 64,
    "category": "Food",
    "image": "/images/patates.jpg",
    "answer": "potatoes",
    "acceptedAnswers": [
      "potato"
    ],
    "attribution": {
      "author": "Scott Bauer, USDA ARS",
      "license": "Public domain",
      "licenseUrl": "https://commons.wikimedia.org/wiki/File:Patates.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Patates.jpg",
      "creditText": "Scott Bauer, USDA ARS, Public domain, via Wikimedia Commons",
      "title": "Patates",
      "modifications": "Displayed with a square crop as needed and progressively pixelated during gameplay."
    }
  },
  {
    "id": 65,
    "category": "Food",
    "image": "/images/zucchini.jpg",
    "answer": "zucchini",
    "acceptedAnswers": [
      "summer squash",
      "squash"
    ],
    "attribution": {
      "author": "nociveglia from Appennino Emiliano, Italy",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Cucurbita_pepo_Summer_Squash_Yellow_and_Green_Zucchini_zucchine.jpg",
      "creditText": "nociveglia from Appennino Emiliano, Italy, CC BY 2.0, via Wikimedia Commons",
      "title": "Cucurbita pepo Summer Squash Yellow and Green Zucchini zucchine",
      "modifications": "Displayed with a square crop as needed and progressively pixelated during gameplay."
    }
  },
  {
    "id": 66,
    "category": "Food",
    "image": "/images/green_beans.jpg",
    "answer": "green beans",
    "acceptedAnswers": [
      "beans"
    ],
    "attribution": {
      "author": "Undeka 11",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Macro_of_Fresh_Green_Beans_Buncis.jpg",
      "creditText": "Undeka 11, CC BY-SA 4.0, via Wikimedia Commons",
      "title": "Macro of Fresh Green Beans Buncis",
      "modifications": "Displayed with a square crop as needed and progressively pixelated during gameplay."
    }
  },
  {
    "id": 67,
    "category": "Landmarks",
    "image": "/images/fontana_di_trevi.jpg",
    "answer": "trevi fountain",
    "acceptedAnswers": [
      "trevi",
      "fontana di trevi",
      "la fontana di trevi"
    ],
    "attribution": {
      "author": "Gary0078",
      "license": "CC0",
      "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:La_Fontana_di_Trevi_a_Roma.jpg",
      "creditText": "Gary0078, CC0, via Wikimedia Commons",
      "title": "La Fontana di Trevi a Roma",
      "modifications": "Displayed with a square crop as needed and progressively pixelated during gameplay."
    }
  },
  {
    "id": 68,
    "category": "Landmarks",
    "image": "/images/CN_tower.jpg",
    "answer": "cn tower",
    "acceptedAnswers": [],
    "attribution": {
      "author": "Diego Delso",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:CN_Tower,_Toronto,_Canada9.jpg",
      "creditText": "Diego Delso, CC BY-SA 3.0, via Wikimedia Commons",
      "title": "CN Tower, Toronto, Canada9",
      "modifications": "Displayed with a square crop as needed and progressively pixelated during gameplay."
    }
  },
  {
    "id": 69,
    "category": "Landmarks",
    "image": "/images/london_eye.jpg",
    "answer": "london eye",
    "acceptedAnswers": [],
    "attribution": {
      "author": "Bob Collowan",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:London_Eye_at_sunset_2013-07-19.jpg",
      "creditText": "Bob Collowan, CC BY-SA 3.0, via Wikimedia Commons",
      "title": "London Eye at sunset 2013-07-19",
      "modifications": "Displayed with a square crop as needed and progressively pixelated during gameplay."
    }
  },
  {
    "id": 70,
    "category": "Animals",
    "image": "/images/lion.jpg",
    "answer": "lion",
    "acceptedAnswers": [],
    "attribution": {
      "author": "John Torcasio",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Male_lion.jpg",
      "creditText": "John Torcasio, CC BY-SA 3.0, via Wikimedia Commons",
      "title": "Male lion",
      "modifications": "Displayed with a square crop as needed and progressively pixelated during gameplay."
    }
  },
  {
    "id": 71,
    "category": "Animals",
    "image": "/images/rhino.jpg",
    "answer": "rhinoceros",
    "acceptedAnswers": [
      "rhino"
    ],
    "attribution": {
      "author": "Tisha Mukherjee",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Indian_rhinoceros_in_Kaziranga_National_Park_March_2025_by_Tisha_Mukherjee_05.jpg",
      "creditText": "Tisha Mukherjee, CC BY-SA 4.0, via Wikimedia Commons",
      "title": "Indian rhinoceros in Kaziranga National Park March 2025 by Tisha Mukherjee 05",
      "modifications": "Displayed with a square crop as needed and progressively pixelated during gameplay."
    }
  },
  {
    "id": 72,
    "category": "Animals",
    "image": "/images/chameleon.jpg",
    "answer": "chameleon",
    "acceptedAnswers": [],
    "attribution": {
      "author": "Charles J. Sharp",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Panther_chameleon_(Furcifer_pardalis)_male_Nosy_Be.jpg",
      "creditText": "Charles J. Sharp, CC BY-SA 4.0, via Wikimedia Commons",
      "title": "Panther chameleon (Furcifer pardalis) male Nosy Be",
      "modifications": "Displayed with a square crop as needed and progressively pixelated during gameplay."
    }
  },
  {
    "id": 73,
    "category": "Animals",
    "image": "/images/owl.jpg",
    "answer": "owl",
    "acceptedAnswers": [
      "barn owl"
    ],
    "attribution": {
      "author": "Kev747 at English Wikipedia",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "http://creativecommons.org/licenses/by-sa/3.0/",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Barn_owl.jpg",
      "creditText": "Kev747 at English Wikipedia, CC BY-SA 3.0, via Wikimedia Commons",
      "title": "Barn owl",
      "modifications": "Displayed with a square crop as needed and progressively pixelated during gameplay."
    }
  },
  {
    "id": 74,
    "category": "Animals",
    "image": "/images/sea_otter.jpg",
    "answer": "otter",
    "acceptedAnswers": [
      "sea otter"
    ],
    "attribution": {
      "author": "Paxson Woelber",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Sea_Otter._Little_Tutka_Bay,_Alaska.jpg",
      "creditText": "Paxson Woelber, CC BY-SA 4.0, via Wikimedia Commons",
      "title": "Sea Otter. Little Tutka Bay, Alaska",
      "modifications": "Displayed with a square crop as needed and progressively pixelated during gameplay."
    }
  },
  {
    "id": 75,
    "category": "Animals",
    "image": "/images/frog.jpg",
    "answer": "frog",
    "acceptedAnswers": [
      "tree frog"
    ],
    "attribution": {
      "author": "Charles J. Sharp",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:White-lipped_tree_frog_(Nyctimystes_infrafrenatus)_Daintree.jpg",
      "creditText": "Charles J. Sharp, CC BY-SA 4.0, via Wikimedia Commons",
      "title": "White-lipped tree frog (Nyctimystes infrafrenatus) Daintree",
      "modifications": "Displayed with a square crop as needed and progressively pixelated during gameplay."
    }
  },
  {
    "id": 76,
    "category": "Animals",
    "image": "/images/hippo.jpg",
    "answer": "hippo",
    "acceptedAnswers": [
      "hippopotamus"
    ],
    "attribution": {
      "author": "A.Savin, Wikipedia",
      "license": "FAL",
      "licenseUrl": "http://artlibre.org/licence/lal/en",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:ET_Amhara_asv2018-02_img068_Lake_Tana_at_Bahir_Dar.jpg",
      "creditText": "A.Savin, Wikipedia, FAL, via Wikimedia Commons",
      "title": "ET Amhara asv2018-02 img068 Lake Tana at Bahir Dar",
      "modifications": "Displayed with a square crop as needed and progressively pixelated during gameplay."
    }
  },
  {
    "id": 77,
    "category": "Animals",
    "image": "/images/ladybug.jpg",
    "answer": "ladybug",
    "acceptedAnswers": [],
    "attribution": {
      "author": "",
      "license": "Public domain",
      "licenseUrl": "https://commons.wikimedia.org/wiki/File:Ladybug.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Ladybug.jpg",
      "creditText": "Public domain, via Wikimedia Commons",
      "title": "Ladybug",
      "modifications": "Displayed with a square crop as needed and progressively pixelated during gameplay."
    }
  },
  {
    "id": 78,
    "category": "Animals",
    "image": "/images/sloth.jpg",
    "answer": "sloth",
    "acceptedAnswers": [],
    "attribution": {
      "author": "Stefan Laube ( Tauchgurke )",
      "license": "Public domain",
      "licenseUrl": "https://commons.wikimedia.org/wiki/File:Bradypus.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Bradypus.jpg",
      "creditText": "Stefan Laube ( Tauchgurke ), Public domain, via Wikimedia Commons",
      "title": "Bradypus",
      "modifications": "Displayed with a square crop as needed and progressively pixelated during gameplay."
    }
  },
  {
    "id": 79,
    "category": "Animals",
    "image": "/images/bald_eagle.jpg",
    "answer": "bald eagle",
    "acceptedAnswers": [
      "y"
    ],
    "attribution": {
      "author": "Martin Falbisoner",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Bald_Eagle_Head_sq.jpg",
      "creditText": "Martin Falbisoner, CC BY-SA 3.0, via Wikimedia Commons",
      "title": "Bald Eagle Head sq",
      "modifications": "Displayed with a square crop as needed and progressively pixelated during gameplay."
    }
  },
  {
    "id": 80,
    "category": "Animals",
    "image": "/images/racoon.jpg",
    "answer": "racoon",
    "acceptedAnswers": [
      "y"
    ],
    "attribution": {
      "author": "GoToVan",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Racoon_@_Stanley_Park_(7338482342).jpg",
      "creditText": "GoToVan, CC BY 2.0, via Wikimedia Commons",
      "title": "Racoon @ Stanley Park (7338482342)",
      "modifications": "Displayed with a square crop as needed and progressively pixelated during gameplay."
    }
  },
  {
    "id": 81,
    "category": "Food",
    "image": "/images/burger.jpg",
    "answer": "hamburger",
    "acceptedAnswers": [
      "burger",
      "cheeseburger"
    ],
    "attribution": {
      "author": "Mosa Meat",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Cultivated_hamburger,_2013.jpg",
      "creditText": "Mosa Meat, CC BY 4.0, via Wikimedia Commons",
      "title": "Cultivated hamburger, 2013",
      "modifications": "Displayed with a square crop as needed and progressively pixelated during gameplay."
    }
  },
  {
    "id": 82,
    "category": "Food",
    "image": "/images/croissant.jpg",
    "answer": "croissant",
    "acceptedAnswers": [],
    "attribution": {
      "author": "Herry Wibisono ( herryway )",
      "license": "CC0",
      "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Croissants_au_beurre_(18953292873).jpg",
      "creditText": "Herry Wibisono ( herryway ), CC0, via Wikimedia Commons",
      "title": "Croissants au beurre (18953292873)",
      "modifications": "Displayed with a square crop as needed and progressively pixelated during gameplay."
    }
  },
  {
    "id": 83,
    "category": "Food",
    "image": "/images/tacos.jpg",
    "answer": "tacos",
    "acceptedAnswers": [
      "taco"
    ],
    "attribution": {
      "author": "Bex Walton",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tacos_from_Tacos_Padre.jpg",
      "creditText": "Bex Walton, CC BY 2.0, via Wikimedia Commons",
      "title": "Tacos from Tacos Padre",
      "modifications": "Displayed with a square crop as needed and progressively pixelated during gameplay."
    }
  },
  {
    "id": 84,
    "category": "Food",
    "image": "/images/waffle.jpg",
    "answer": "waffle",
    "acceptedAnswers": [
      "belgian waffle"
    ],
    "attribution": {
      "author": "Ronnie Liew",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Waffle_with_cream_and_sugar.jpg",
      "creditText": "Ronnie Liew, CC BY 2.0, via Wikimedia Commons",
      "title": "Waffle with cream and sugar",
      "modifications": "Displayed with a square crop as needed and progressively pixelated during gameplay."
    }
  },
  {
    "id": 85,
    "category": "Food",
    "image": "/images/pretzel.jpeg",
    "answer": "pretzel",
    "acceptedAnswers": [],
    "attribution": {
      "author": "Arnaud 25",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Bretzel_03.JPG",
      "creditText": "Arnaud 25, CC BY-SA 4.0, via Wikimedia Commons",
      "title": "Bretzel 03",
      "modifications": "Displayed with a square crop as needed and progressively pixelated during gameplay."
    }
  },
  {
    "id": 86,
    "category": "Food",
    "image": "/images/popcorn.jpeg",
    "answer": "popcorn",
    "acceptedAnswers": [],
    "attribution": {
      "author": "Vikiçizer",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Patlam%C4%B1%C5%9F_m%C4%B1s%C4%B1r.JPG",
      "creditText": "Vikiçizer, CC BY-SA 4.0, via Wikimedia Commons",
      "title": "Patlamış mısır",
      "modifications": "Displayed with a square crop as needed and progressively pixelated during gameplay."
    }
  },
  {
    "id": 87,
    "category": "Food",
    "image": "/images/broccoli.jpg",
    "answer": "broccoli",
    "acceptedAnswers": [],
    "attribution": {
      "author": "Steffen Bauer SaatPilot",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Brassica_oleracea_var._italica_Calabrese_(broccoli),_view_2_(SaatPilot).jpg",
      "creditText": "Steffen Bauer Saatpilot.de, CC BY 4.0, via Wikimedia Commons",
      "title": "Brassica oleracea var. italica Calabrese (broccoli), view 2 (SaatPilot)",
      "modifications": "Displayed with a square crop as needed and progressively pixelated during gameplay."
    }
  },
  {
    "id": 88,
    "category": "Food",
    "image": "/images/cupcake.jpg",
    "answer": "cupcake",
    "acceptedAnswers": [],
    "attribution": {
      "author": "Clever Cupcakes from Montreal, Canada",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Cran-Raspberry_Cupcake_(4357512712).jpg",
      "creditText": "Clever Cupcakes from Montreal, Canada, CC BY 2.0, via Wikimedia Commons",
      "title": "Cran-Raspberry Cupcake (4357512712)",
      "modifications": "Displayed with a square crop as needed and progressively pixelated during gameplay."
    }
  },
  {
    "id": 89,
    "category": "Food",
    "image": "/images/cinnamon_rolls.jpg",
    "answer": "cinnamon rolls",
    "acceptedAnswers": [
      "cinnamon roll"
    ],
    "attribution": {
      "author": "Whodunit1978",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Cinnamon_Rolls.png",
      "creditText": "Whodunit1978, CC BY-SA 4.0, via Wikimedia Commons",
      "title": "Cinnamon Rolls",
      "modifications": "Displayed with a square crop as needed and progressively pixelated during gameplay."
    }
  },
  {
    "id": 90,
    "category": "Food",
    "image": "/images/pomegranate.jpeg",
    "answer": "pomegranate",
    "acceptedAnswers": [],
    "attribution": {
      "author": "Augustus Binu / instagram",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Pomegranate_DSW.JPG",
      "creditText": "Augustus Binu, CC BY-SA 3.0, via Wikimedia Commons",
      "title": "Pomegranate DSW",
      "modifications": "Displayed with a square crop as needed and progressively pixelated during gameplay."
    }
  },
  {
    "id": 91,
    "category": "Landmarks",
    "image": "/images/pyramids_of_giza.jpg",
    "answer": "pyramids of giza",
    "acceptedAnswers": [
      "great pyramids",
      "giza",
      "the great pyramids of giza"
    ],
    "attribution": {
      "author": "Chloekwak",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:The_Pyramids_of_Giza_in_Egypt.jpg",
      "creditText": "Chloekwak, CC BY-SA 4.0, via Wikimedia Commons",
      "title": "The Pyramids of Giza in Egypt",
      "modifications": "Displayed with a square crop as needed and progressively pixelated during gameplay."
    }
  },
  {
    "id": 92,
    "category": "Landmarks",
    "image": "/images/christ_the_redeemer.jpg",
    "answer": "christ the redeemer",
    "acceptedAnswers": [],
    "attribution": {
      "author": "PLBechly",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Christ_the_Redeemer_2.jpg",
      "creditText": "PLBechly, CC BY-SA 4.0, via Wikimedia Commons",
      "title": "Christ the Redeemer 2",
      "modifications": "Displayed with a square crop as needed and progressively pixelated during gameplay."
    }
  },
  {
    "id": 93,
    "category": "Landmarks",
    "image": "/images/moai.jpg",
    "answer": "moai",
    "acceptedAnswers": [
      "easter island"
    ],
    "attribution": {
      "author": "Aurbina",
      "license": "Public domain",
      "licenseUrl": "https://commons.wikimedia.org/wiki/File:Moai_Rano_raraku.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Moai_Rano_raraku.jpg",
      "creditText": "Aurbina, Public domain, via Wikimedia Commons",
      "title": "Moai Rano raraku",
      "modifications": "Displayed with a square crop as needed and progressively pixelated during gameplay."
    }
  },
  {
    "id": 94,
    "category": "Landmarks",
    "image": "/images/angkor_wat.jpg",
    "answer": "angkor wat",
    "acceptedAnswers": [],
    "attribution": {
      "author": "Jakub Hałun",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:20171126_Angkor_Wat_4712_DxO.jpg",
      "creditText": "Jakub Hałun, CC BY-SA 4.0, via Wikimedia Commons",
      "title": "20171126 Angkor Wat 4712 DxO",
      "modifications": "Displayed with a square crop as needed and progressively pixelated during gameplay."
    }
  },
  {
    "id": 95,
    "category": "Landmarks",
    "image": "/images/tower_bridge.jpeg",
    "answer": "tower bridge",
    "acceptedAnswers": [],
    "attribution": {
      "author": "Diego Delso",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Puente_de_la_Torre,_Londres,_Inglaterra,_2014-08-11,_DD_092.JPG",
      "creditText": "Diego Delso, CC BY-SA 4.0, via Wikimedia Commons",
      "title": "Puente de la Torre, Londres, Inglaterra, 2014-08-11, DD 092",
      "modifications": "Displayed with a square crop as needed and progressively pixelated during gameplay."
    }
  },
  {
    "id": 96,
    "category": "Landmarks",
    "image": "/images/mt_everest.jpg",
    "answer": "mount everest",
    "acceptedAnswers": [
      "mt everest",
      "everest"
    ],
    "attribution": {
      "author": "Photo by Pavel Novak",
      "license": "CC BY-SA 2.5",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Everest_kalapatthar_crop.jpg",
      "creditText": "Photo by Pavel Novak, CC BY-SA 2.5, via Wikimedia Commons",
      "title": "Everest kalapatthar crop",
      "modifications": "Displayed with a square crop as needed and progressively pixelated during gameplay."
    }
  },
  {
    "id": 97,
    "category": "Landmarks",
    "image": "/images/half_dome.jpg",
    "answer": "half dome",
    "acceptedAnswers": [],
    "attribution": {
      "author": "Diliff",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Half_Dome_from_Glacier_Point,_Yosemite_NP_-_Diliff.jpg",
      "creditText": "Diliff, CC BY-SA 3.0, via Wikimedia Commons",
      "title": "Half Dome from Glacier Point, Yosemite NP - Diliff",
      "modifications": "Displayed with a square crop as needed and progressively pixelated during gameplay."
    }
  },
];
