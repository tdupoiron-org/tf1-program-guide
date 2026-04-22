import { Program, Category } from "./types";

const categories: Category[] = [
  "News & Current Affairs",
  "Movies",
  "Series & Drama",
  "Entertainment & Variety",
  "Sports",
  "Documentary",
  "Kids & Family",
];

export const TF1_GROUP_CHANNELS = [
  "TF1",
  "TMC",
  "TFX",
  "TF1 Séries Films",
  "LCI",
  "TV Breizh",
  "Histoire TV",
  "Ushuaïa TV",
  "Serieclub",
] as const;

const channelCategoryAffinities: Record<string, Category[]> = {
  TF1: ["News & Current Affairs", "Entertainment & Variety", "Series & Drama", "Sports", "Movies"],
  TMC: ["Entertainment & Variety", "Movies", "Series & Drama", "Documentary"],
  TFX: ["Entertainment & Variety", "Series & Drama", "Movies"],
  "TF1 Séries Films": ["Movies", "Series & Drama"],
  LCI: ["News & Current Affairs", "Documentary"],
  "TV Breizh": ["Series & Drama", "Movies", "Entertainment & Variety"],
  "Histoire TV": ["Documentary", "News & Current Affairs"],
  "Ushuaïa TV": ["Documentary", "Kids & Family"],
  Serieclub: ["Series & Drama", "Movies"],
};

const programData: Record<Category, { titles: string[]; descriptions: string[]; hosts: string[][] }> = {
  "News & Current Affairs": {
    titles: [
      "Le Journal de 20h",
      "Le 13H",
      "Sept à Huit",
      "Reportages Découverte",
      "24h Pujadas",
      "LCI Midi",
    ],
    descriptions: [
      "Toute l'actualité nationale et internationale présentée par la rédaction.",
      "Le magazine d'information qui décrypte les grands sujets de société.",
      "Des reportages immersifs au plus près du terrain.",
      "Analyses et débats en direct avec experts et invités.",
    ],
    hosts: [["Anne-Claire Coudray"], ["Gilles Bouleau"], ["Harry Roselmack"], ["David Pujadas"]],
  },
  Movies: {
    titles: [
      "Cinéma du Dimanche",
      "Grand Film du Soir",
      "Film Policier",
      "Comédie Française",
      "Thriller de la Soirée",
    ],
    descriptions: [
      "Un long-métrage événement pour une grande soirée cinéma.",
      "Le meilleur du cinéma grand public à partager en famille.",
      "Un film culte ou inédit présenté en prime time.",
    ],
    hosts: [],
  },
  "Series & Drama": {
    titles: [
      "Demain Nous Appartient",
      "Ici Tout Commence",
      "HPI",
      "Section de Recherches",
      "Les Mystères de l'Amour",
      "Profilage",
    ],
    descriptions: [
      "Les intrigues quotidiennes d'une série française incontournable.",
      "Suspense, émotions et rebondissements dans chaque épisode.",
      "Une fiction rythmée portée par des personnages forts.",
    ],
    hosts: [],
  },
  "Entertainment & Variety": {
    titles: [
      "The Voice",
      "Danse avec les Stars",
      "Mask Singer",
      "Koh-Lanta",
      "Star Academy",
      "Ninja Warrior",
    ],
    descriptions: [
      "Le grand divertissement qui réunit toute la famille.",
      "Une compétition spectaculaire portée par des personnalités emblématiques.",
      "Un show événement avec performances et surprises.",
    ],
    hosts: [["Nikos Aliagas"], ["Camille Combal"], ["Denis Brogniart"], ["Iris Mittenaere"]],
  },
  Sports: {
    titles: [
      "Téléfoot",
      "Football: Équipe de France",
      "Magazine Champions League",
      "Rugby: Match International",
      "Grands Moments du Sport",
    ],
    descriptions: [
      "Toute l'actualité et les coulisses du sport de haut niveau.",
      "Le rendez-vous des grandes compétitions et des meilleurs joueurs.",
      "Résumés, analyses et interviews exclusives.",
    ],
    hosts: [["Grégoire Margotton", "Bixente Lizarazu"], ["Hervé Mathoux"]],
  },
  Documentary: {
    titles: [
      "Ushuaïa Nature",
      "Enquêtes et Découvertes",
      "Chroniques d'Histoire",
      "Planète et Océans",
      "Mémoire du XXe Siècle",
    ],
    descriptions: [
      "Un documentaire immersif sur le monde, l'histoire ou l'environnement.",
      "Des images spectaculaires et des récits passionnants.",
      "Un éclairage expert sur les enjeux de notre époque.",
    ],
    hosts: [["Nicolas Hulot"]],
  },
  "Kids & Family": {
    titles: ["TFou", "Miraculous", "Les Schtroumpfs", "Barbapapa", "Les Aventures de Paddington"],
    descriptions: [
      "Un programme jeunesse pensé pour divertir toute la famille.",
      "Des aventures ludiques et éducatives pour les plus jeunes.",
      "Un rendez-vous animé plein d'humour et de bonne humeur.",
    ],
    hosts: [],
  },
};

function getRandomElement<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

function generateTimeSlot(date: Date, slot: "morning" | "afternoon" | "primetime" | "latenight"): { start: Date; end: Date } {
  const startDate = new Date(date);

  let startHour: number;
  let duration: number;

  switch (slot) {
    case "morning":
      startHour = 6 + Math.floor(Math.random() * 6);
      duration = 30 + Math.floor(Math.random() * 90);
      break;
    case "afternoon":
      startHour = 12 + Math.floor(Math.random() * 6);
      duration = 30 + Math.floor(Math.random() * 120);
      break;
    case "primetime":
      startHour = 18 + Math.floor(Math.random() * 5);
      duration = 60 + Math.floor(Math.random() * 120);
      break;
    case "latenight":
      startHour = 23 + Math.floor(Math.random() * 3);
      duration = 45 + Math.floor(Math.random() * 90);
      break;
  }

  startDate.setHours(startHour, Math.floor(Math.random() * 12) * 5, 0, 0);
  const endDate = new Date(startDate.getTime() + duration * 60000);

  return { start: startDate, end: endDate };
}

export function generatePrograms(date: Date = new Date(), count: number = 60): Program[] {
  const programs: Program[] = [];
  const now = new Date();

  const timeSlots: ("morning" | "afternoon" | "primetime" | "latenight")[] = ["morning", "afternoon", "primetime", "latenight"];

  for (let i = 0; i < count; i++) {
    const channel = getRandomElement([...TF1_GROUP_CHANNELS]);
    const channelCategories = channelCategoryAffinities[channel] || categories;
    const category = getRandomElement(channelCategories);
    const categoryData = programData[category];
    const title = getRandomElement(categoryData.titles);
    const description = getRandomElement(categoryData.descriptions);
    const timeSlot = getRandomElement(timeSlots);
    const { start, end } = generateTimeSlot(date, timeSlot);
    const duration = Math.floor((end.getTime() - start.getTime()) / 60000);

    const isToday = date.toDateString() === now.toDateString();
    const isLive = isToday && now >= start && now <= end;

    const hosts = categoryData.hosts.length > 0 ? getRandomElement(categoryData.hosts) : undefined;

    const imageUrl = `https://picsum.photos/seed/${category.replace(/\s/g, "")}-${i}/800/450`;

    programs.push({
      id: `${channel.toLowerCase().replace(/\s/g, "")}-${date.getTime()}-${i}`,
      title,
      subtitle: i % 4 === 0 ? `Épisode ${Math.floor(Math.random() * 50) + 1}` : undefined,
      channel,
      category,
      startTime: start.toISOString(),
      endTime: end.toISOString(),
      duration,
      description,
      imageUrl,
      rating: i % 3 === 0 ? "Tous publics" : i % 3 === 1 ? "-12" : "-16",
      hosts,
      isLive,
      isFeatured: i % 8 === 0,
    });
  }

  return programs.sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime());
}
