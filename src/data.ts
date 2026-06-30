import { Product, PromoCode } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Jambon Ibérique Pata Negra",
    price: 24.99,
    desc: "Tranché finement, 100g de pur bonheur.",
    longDesc: "Le joyau de la gastronomie espagnole. Ce jambon d'exception provient de porcs de race ibérique pure, élevés en plein air dans les pâturages d'Estrémadure et nourris exclusivement de glands (bellotas). Affiné lentement pendant 36 mois minimum, sa texture est d'un fondant absolu et ses arômes de noisette sont d'une finesse incomparable.",
    img: "https://images.unsplash.com/photo-1627662236973-4f8259fa2441?w=600&auto=format&fit=crop&q=80",
    category: 'charcuterie',
    origin: "Dehesa de Extremadura, Espagne",
    weight: "100g",
    nutrition: {
      energy: "375 kcal / 1560 kJ",
      fat: "27g (dont saturés 9.5g)",
      carbs: "0.5g (dont sucres 0g)",
      protein: "31g"
    },
    pairings: ["Pain frotté à la tomate", "Vin rouge de la Rioja Reserva", "Fromage Manchego vieux"],
    stars: 4.9,
    reviewCount: 124
  },
  {
    id: 2,
    name: "Huile d'Olive Extra Vierge Andalouse",
    price: 12.50,
    desc: "Première pression à froid, bouteille de 75cl.",
    longDesc: "Une huile d'olive de catégorie supérieure obtenue directement des olives de la variété Picual en Andalousie. Récoltées au début de l'automne pour capturer le maximum de fraîcheur, les olives sont pressées à froid le jour même. Elle se caractérise par une robe vert émeraude, un nez fruité d'herbe fraîche coupée, et une légère ardence poivrée en fin de bouche.",
    img: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600&auto=format&fit=crop&q=80",
    category: 'epicerie',
    origin: "Jaén, Andalousie, Espagne",
    weight: "750ml",
    nutrition: {
      energy: "824 kcal / 3389 kJ",
      fat: "91.6g (dont saturés 13.8g)",
      carbs: "0g",
      protein: "0g"
    },
    pairings: ["Salades de tomates fraîches", "Poissons grillés", "Simple tranche de pain artisanal"],
    stars: 4.8,
    reviewCount: 89
  },
  {
    id: 3,
    name: "Riz pour Paella (Bomba)",
    price: 4.20,
    desc: "Le riz idéal pour absorber toutes les saveurs, 1kg.",
    longDesc: "Le riz Bomba est la variété la plus réputée pour la préparation de la paella authentique. Cultivé dans le parc naturel de l'Albufera à Valence, ce grain rond a la particularité de doubler de volume en absorbant le bouillon de cuisson sans jamais s'ouvrir ni coller, garantissant des grains parfaitement détachés et imprégnés d'arômes.",
    img: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600&auto=format&fit=crop&q=80",
    category: 'epicerie',
    origin: "Albufera de Valencia, Espagne",
    weight: "1000g",
    nutrition: {
      energy: "348 kcal / 1481 kJ",
      fat: "0.8g (dont saturés 0.2g)",
      carbs: "78g (dont sucres 0.1g)",
      protein: "7g"
    },
    pairings: ["Paella de Valence", "Arroz a la banda", "Bouillon de fruits de mer concentré"],
    stars: 4.7,
    reviewCount: 65
  },
  {
    id: 4,
    name: "Turrón de Jijona (Mouture tendre)",
    price: 6.80,
    desc: "Le touron traditionnel espagnol aux amandes, 200g.",
    longDesc: "Une douceur légendaire élaborée à Jijona dans la province d'Alicante. Ce touron mou bénéficie d'une Indication Géographique Protégée. Il est fabriqué à partir de 64% d'amandes Marcona torréfiées, de miel d'oranger espagnol et de blanc d'œuf, mélangés amoureusement selon des méthodes séculaires pour obtenir cette texture fondante si particulière.",
    img: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=600&auto=format&fit=crop&q=80",
    category: 'confiserie',
    origin: "Jijona, Alicante, Espagne",
    weight: "200g",
    nutrition: {
      energy: "542 kcal / 2253 kJ",
      fat: "35g (dont saturés 3.2g)",
      carbs: "41g (dont sucres 39g)",
      protein: "14g"
    },
    pairings: ["Café Expresso serré", "Verre de Cava catalan", "Digestif de liqueur d'herbes"],
    stars: 4.9,
    reviewCount: 112
  },
  {
    id: 5,
    name: "Chorizo Ibérique de Bellota",
    price: 8.50,
    desc: "Chorizo de porc ibérique nourri aux glands, 200g.",
    longDesc: "Un chorizo haut de gamme confectionné à partir des meilleurs morceaux de porc ibérique de Bellota. Relevé de piment doux fumé espagnol (Pimentón de la Vera) et d'un soupçon d'ail sauvage, il est ensuite embossé dans un boyau naturel et séché dans des séchoirs naturels pendant 4 mois pour affiner sa rondeur gustative.",
    img: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=600&auto=format&fit=crop&q=80",
    category: 'charcuterie',
    origin: "Guijuelo, Salamanque, Espagne",
    weight: "200g",
    nutrition: {
      energy: "410 kcal / 1701 kJ",
      fat: "32g (dont saturés 11g)",
      carbs: "1.2g",
      protein: "28g"
    },
    pairings: ["Pain grillé", "Vin rouge de la Rioja ou Ribera del Duero", "Olives Manzanilla"],
    stars: 4.8,
    reviewCount: 74
  },
  {
    id: 6,
    name: "Fromage Manchego Vieux AOP",
    price: 14.90,
    desc: "Fromage de brebis Manchego affiné 12 mois, 250g.",
    longDesc: "Véritable Manchego certifié par l'Appellation d'Origine Protégée, élaboré uniquement avec du lait de brebis de race Manchega dans la région de la Castille-La Manche. Affiné patiemment pendant 12 mois (Gran Reserva), il offre une texture ferme, un goût intense, complexe et légèrement piquant, parsemé de petits cristaux de tyrosine typiques des longs affinages.",
    img: "https://images.unsplash.com/photo-1486887396153-fa416525c108?w=600&auto=format&fit=crop&q=80",
    category: 'epicerie',
    origin: "Tolède, Castille-La Manche, Espagne",
    weight: "250g",
    nutrition: {
      energy: "420 kcal / 1735 kJ",
      fat: "35.8g (dont saturés 24.5g)",
      carbs: "0.5g",
      protein: "26g"
    },
    pairings: ["Pâte de coing (Membrillo)", "Noix et amandes", "Vin blanc de Rueda Verdejo"],
    stars: 4.9,
    reviewCount: 96
  },
  {
    id: 7,
    name: "Safran de la Manche en filaments",
    price: 9.95,
    desc: "L'or rouge d'Espagne d'appellation protégée, pot de 1g.",
    longDesc: "Le safran de la Manche (AOP) est considéré comme le meilleur safran au monde pour sa puissance aromatique et ses nuances de terre chaude et de miel. Récolté à la main fleur par fleur à l'aube en automne, les stigmates sont ensuite torréfiés délicatement au feu de bois pour développer cette couleur pourpre et ce parfum extraordinaire.",
    img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&auto=format&fit=crop&q=80",
    category: 'epicerie',
    origin: "Consuegra, Castille-La Manche, Espagne",
    weight: "1g",
    nutrition: {
      energy: "310 kcal / 1297 kJ",
      fat: "5.8g",
      carbs: "65g",
      protein: "11.4g"
    },
    pairings: ["Bouillon de Paella", "Soupes de poissons", "Sauce crème de safran pour pâtes"],
    stars: 4.7,
    reviewCount: 38
  },
  {
    id: 8,
    name: "Anchois de Santoña à l'Huile d'Olive",
    price: 7.50,
    desc: "Anchois de Cantabrie préparés à la main, 50g.",
    longDesc: "Anchois pêchés de manière responsable au printemps dans le golfe de Gascogne, réputés pour leur chair tendre et charnue. Nettoyés et équeutés à la main un par un, ils sont salés et maturés pendant 6 mois, puis filetés à l'aide d'un couteau et conservés dans une huile d'olive vierge extra de première qualité. Une texture fondante divine et peu salée.",
    img: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&auto=format&fit=crop&q=80",
    category: 'epicerie',
    origin: "Santoña, Cantabrie, Espagne",
    weight: "50g",
    nutrition: {
      energy: "210 kcal / 875 kJ",
      fat: "11g (dont saturés 1.8g)",
      carbs: "0.2g",
      protein: "27g"
    },
    pairings: ["Poivrons rouges grillés au four (Piquillos)", "Tranche de baguette grillée", "Vermouth rouge de Reus"],
    stars: 4.8,
    reviewCount: 52
  }
];

export const PROMO_CODES: PromoCode[] = [
  {
    code: "HOLA10",
    type: "percent",
    value: 10,
    description: "10% de réduction sur l'ensemble de votre commande !"
  },
  {
    code: "ESPAGNE5",
    type: "fixed",
    value: 5.0,
    description: "5 € offerts dès 40 € d'achat.",
    minSpend: 40
  },
  {
    code: "GRATUIT",
    type: "fixed",
    value: 5.90,
    description: "Frais de livraison offerts !",
    minSpend: 25
  }
];
