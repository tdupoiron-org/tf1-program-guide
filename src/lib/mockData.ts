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
];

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

function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function generatePrograms(daysCount: number): Program[] {
  const programs: Program[] = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const slots: ("morning" | "afternoon" | "primetime" | "latenight")[] = ["morning", "afternoon", "primetime", "latenight"];

  for (let dayOffset = 0; dayOffset < daysCount; dayOffset++) {
    const day = new Date(today);
    day.setDate(today.getDate() + dayOffset);
    const rand = seededRandom(day.getFullYear() * 10000 + (day.getMonth() + 1) * 100 + day.getDate());

    for (const channel of TF1_GROUP_CHANNELS) {
      const affinities = channelCategoryAffinities[channel] || categories;

      for (const slot of slots) {
        const programsInSlot = 1 + Math.floor(rand() * 2);
        for (let p = 0; p < programsInSlot; p++) {
          const category = affinities[Math.floor(rand() * affinities.length)];
          const data = programData[category];
          const title = data.titles[Math.floor(rand() * data.titles.length)];
          const description = data.descriptions[Math.floor(rand() * data.descriptions.length)];
          const hosts = data.hosts.length > 0 ? data.hosts[Math.floor(rand() * data.hosts.length)] : undefined;

          let startHour: number;
          let slotDuration: number;
          switch (slot) {
            case "morning":
              startHour = 6 + Math.floor(rand() * 6);
              slotDuration = 30 + Math.floor(rand() * 90);
              break;
            case "afternoon":
              startHour = 12 + Math.floor(rand() * 6);
              slotDuration = 30 + Math.floor(rand() * 120);
              break;
            case "primetime":
              startHour = 18 + Math.floor(rand() * 5);
              slotDuration = 60 + Math.floor(rand() * 120);
              break;
            case "latenight":
              startHour = 23 + Math.floor(rand() * 3);
              slotDuration = 45 + Math.floor(rand() * 90);
              break;
          }

          const start = new Date(day);
          start.setHours(startHour, Math.floor(rand() * 12) * 5, 0, 0);
          const end = new Date(start.getTime() + slotDuration * 60000);
          const duration = Math.max(slotDuration, 15);

          programs.push({
            id: `${channel.toLowerCase().replace(/\s+/g, "-")}-${day.toISOString().slice(0, 10)}-${slot}-${p}`,
            title,
            channel,
            category,
            startTime: start.toISOString(),
            endTime: end.toISOString(),
            duration,
            description,
            imageUrl: `https://picsum.photos/seed/${encodeURIComponent(title)}-${dayOffset}-${slot}/400/225`,
            hosts,
            isLive: slot === "morning" && category === "News & Current Affairs" && rand() > 0.5,
            isFeatured: slot === "primetime" && rand() > 0.7,
          });
        }
      }
    }
  }

  return programs.sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime());
}

export const tf1Programs: Program[] = generatePrograms(10);
