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

const channels = ["TF1", "France 2", "France 3", "M6", "Arte"];

const programData: Record<Category, { titles: string[]; descriptions: string[]; hosts: string[][] }> = {
  "News & Current Affairs": {
    titles: [
      "Le Journal de 20h",
      "Sept à Huit",
      "Reportages",
      "Complément d'Enquête",
      "13 Heures",
      "Télématin Info",
    ],
    descriptions: [
      "Toute l'actualité nationale et internationale présentée par nos journalistes. Un rendez-vous incontournable pour rester informé.",
      "Le magazine d'actualité qui explore les grands sujets de société à travers des reportages immersifs et des portraits touchants.",
      "Une série de reportages exclusifs sur les événements qui font l'actualité en France et dans le monde.",
      "Enquêtes approfondies sur les sujets qui font débat dans notre société contemporaine.",
    ],
    hosts: [
      ["Anne-Claire Coudray"],
      ["Harry Roselmack"],
      ["Anne-Sophie Lapix"],
      ["Julien Courbet"],
    ],
  },
  "Movies": {
    titles: [
      "Le Grand Bleu",
      "Intouchables",
      "Amélie Poulain",
      "La Famille Bélier",
      "Les Misérables",
      "L'Arnacoeur",
      "La Haine",
      "Un Long Dimanche de Fiançailles",
      "Le Fabuleux Destin",
      "Bienvenue chez les Ch'tis",
    ],
    descriptions: [
      "Un chef-d'œuvre du cinéma français qui a conquis le monde entier. Une histoire d'amour, d'amitié et de passion.",
      "Une comédie dramatique touchante qui célèbre la différence et l'amitié entre deux personnes que tout oppose.",
      "Un film poétique et enchanteur qui nous plonge dans le Paris romantique et ses petits bonheurs quotidiens.",
      "L'histoire émouvante d'une famille pas comme les autres, portée par des interprétations remarquables.",
      "L'adaptation magistrale du roman de Victor Hugo, une fresque historique bouleversante.",
    ],
    hosts: [],
  },
  "Series & Drama": {
    titles: [
      "Demain Nous Appartient",
      "Ici Tout Commence",
      "Les Enquêtes de Vera",
      "Crime en Provence",
      "Un Si Grand Soleil",
      "Plus Belle La Vie",
      "Candice Renoir",
      "Meurtres à...",
    ],
    descriptions: [
      "Suivez les aventures quotidiennes des habitants de Sète dans cette série addictive qui mêle intrigues familiales et suspense policier.",
      "Au cœur d'un prestigieux institut culinaire, découvrez les passions et rivalités de jeunes apprentis cuisiniers.",
      "Une inspectrice britannique attachante résout des affaires criminelles complexes dans le nord de l'Angleterre.",
      "Une série policière captivante dans le cadre enchanteur du sud de la France.",
      "Suivez le quotidien mouvementé des habitants de Montpellier entre amour, trahisons et secrets de famille.",
    ],
    hosts: [],
  },
  "Entertainment & Variety": {
    titles: [
      "The Voice",
      "Danse avec les Stars",
      "Mask Singer",
      "Koh-Lanta",
      "Top Chef",
      "N'Oubliez Pas les Paroles",
      "Questions pour un Champion",
      "Fort Boyard",
    ],
    descriptions: [
      "Le concours de chant qui révèle les nouveaux talents de la chanson française. Les coachs s'affrontent pour recruter les meilleures voix.",
      "Des célébrités s'associent à des danseurs professionnels pour des performances spectaculaires sur le parquet le plus célèbre de France.",
      "Des personnalités se cachent sous des costumes extravagants et chantent incognito. Saurez-vous deviner qui se cache derrière le masque?",
      "L'aventure extrême qui teste les limites physiques et mentales des candidats sur une île paradisiaque.",
      "La compétition culinaire la plus relevée de la télévision française où les meilleurs chefs s'affrontent.",
    ],
    hosts: [
      ["Nikos Aliagas"],
      ["Camille Combal"],
      ["Nagui"],
      ["Denis Brogniart"],
      ["Stéphane Rotenberg"],
    ],
  },
  Sports: {
    titles: [
      "Ligue 1: PSG - OM",
      "Rugby: France - Angleterre",
      "Tennis: Roland-Garros",
      "Formule 1: Grand Prix de France",
      "Cyclisme: Tour de France",
      "Football: Équipe de France",
      "Basket: NBA en Direct",
      "JO Paris 2024: Les Meilleurs Moments",
    ],
    descriptions: [
      "Le match le plus attendu du championnat de France. Un classique qui promet spectacle et intensité sur le terrain.",
      "Le tournoi des Six Nations bat son plein avec ce choc franco-anglais riche en histoire et en rivalité sportive.",
      "Le rendez-vous incontournable du tennis mondial sur la terre battue parisienne. Les plus grands champions se disputent le titre.",
      "Suivez en direct les bolides de Formule 1 sur le circuit français pour une course spectaculaire à haute vitesse.",
      "La Grande Boucle traverse les plus beaux paysages de France. Suivez l'étape du jour avec nos commentateurs experts.",
    ],
    hosts: [
      ["Grégoire Margotton", "Bixente Lizarazu"],
      ["Denis Balbir"],
    ],
  },
  Documentary: {
    titles: [
      "Planète Terre: Merveilles Naturelles",
      "Les Secrets du Louvre",
      "Versailles: Histoire d'un Palais",
      "Au Cœur des Océans",
      "Civilisations Disparues",
      "La France Sauvage",
      "Patrimoine Mondial",
      "Mystères d'Archives",
    ],
    descriptions: [
      "Un voyage extraordinaire à travers les écosystèmes les plus fascinants de notre planète, capturés en ultra haute définition.",
      "Découvrez les trésors cachés et les histoires méconnues du plus grand musée du monde, commenté par des experts passionnés.",
      "L'histoire fascinante du château de Versailles, symbole du pouvoir royal français et chef-d'œuvre architectural.",
      "Plongez dans les profondeurs marines et découvrez la vie extraordinaire qui peuple nos océans.",
      "Une enquête captivante sur les grandes civilisations qui ont marqué l'histoire de l'humanité avant de disparaître mystérieusement.",
    ],
    hosts: [],
  },
  "Kids & Family": {
    titles: [
      "Les Aventures de Paddington",
      "Super Wings",
      "Pat' Patrouille",
      "Miraculous",
      "Studio Danse",
      "C'est Pas Sorcier",
      "Okoo - Zouzous",
      "Les As de la Jungle",
    ],
    descriptions: [
      "Suivez les aventures amusantes de Paddington, l'adorable ourson qui découvre Londres avec sa famille d'adoption.",
      "Jett, l'avion super robot, livre des colis aux quatre coins du monde et vit des aventures extraordinaires avec ses amis.",
      "L'équipe de chiots courageux est toujours prête à sauver la Grande Vallée. Aucune mission n'est trop difficile pour eux!",
      "Marinette et Adrien se transforment en super-héros pour protéger Paris des méchants. Action et amitié au programme!",
      "Un programme éducatif et divertissant qui éveille la curiosité des enfants sur le monde qui les entoure.",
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
    const category = getRandomElement(categories);
    const categoryData = programData[category];
    const title = getRandomElement(categoryData.titles);
    const description = getRandomElement(categoryData.descriptions);
    const channel = getRandomElement(channels);
    const timeSlot = getRandomElement(timeSlots);
    const { start, end } = generateTimeSlot(date, timeSlot);
    const duration = Math.floor((end.getTime() - start.getTime()) / 60000);
    
    const isToday = date.toDateString() === now.toDateString();
    const isLive = isToday && now >= start && now <= end;
    
    const hosts = categoryData.hosts.length > 0 ? getRandomElement(categoryData.hosts) : undefined;
    
    const imageNum = (i % 12) + 1;
    const imageUrl = `https://picsum.photos/seed/${category.replace(/\s/g, '')}-${i}/800/450`;
    
    programs.push({
      id: `${channel.toLowerCase().replace(/\s/g, '')}-${date.getTime()}-${i}`,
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
