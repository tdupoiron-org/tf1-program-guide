import { Program, Category, TimeSlot, FilterState } from "./types";

export function filterPrograms(programs: Program[], filters: FilterState): Program[] {
  return programs.filter((program) => {
    // Filter by date
    const programDate = new Date(program.startTime);
    const filterDate = new Date(filters.date);
    if (
      programDate.getFullYear() !== filterDate.getFullYear() ||
      programDate.getMonth() !== filterDate.getMonth() ||
      programDate.getDate() !== filterDate.getDate()
    ) {
      return false;
    }

    if (filters.channel !== "all" && program.channel !== filters.channel) {
      return false;
    }

    if (filters.category !== "all" && program.category !== filters.category) {
      return false;
    }

    if (filters.timeSlot !== "all") {
      const startTime = new Date(program.startTime);
      const hour = startTime.getHours();

      switch (filters.timeSlot) {
        case "morning":
          if (hour < 6 || hour >= 12) return false;
          break;
        case "afternoon":
          if (hour < 12 || hour >= 18) return false;
          break;
        case "primetime":
          if (hour < 18 || hour >= 23) return false;
          break;
        case "latenight":
          if (hour < 23 && hour >= 6) return false;
          break;
      }
    }

    if (filters.searchQuery.length >= 3) {
      const query = filters.searchQuery.toLowerCase();
      const matchesTitle = program.title.toLowerCase().includes(query);
      const matchesDescription = program.description.toLowerCase().includes(query);
      const matchesHosts = program.hosts?.some((host) => host.toLowerCase().includes(query)) || false;
      const matchesCast = program.cast?.some((actor) => actor.toLowerCase().includes(query)) || false;

      if (!matchesTitle && !matchesDescription && !matchesHosts && !matchesCast) {
        return false;
      }
    }

    return true;
  });
}

export function formatTime(date: string | Date): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return d.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
}

export function formatDate(date: string | Date): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return d.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" });
}

export function formatDuration(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  
  if (hours === 0) {
    return `${mins}min`;
  }
  
  return mins === 0 ? `${hours}h` : `${hours}h${mins.toString().padStart(2, "0")}`;
}

export function getCategoryColor(category: Category): string {
  const colors: Record<Category, string> = {
    "News & Current Affairs": "bg-blue-100 text-blue-800 border-blue-200",
    "Movies": "bg-purple-100 text-purple-800 border-purple-200",
    "Series & Drama": "bg-pink-100 text-pink-800 border-pink-200",
    "Entertainment & Variety": "bg-yellow-100 text-yellow-800 border-yellow-200",
    "Sports": "bg-green-100 text-green-800 border-green-200",
    "Documentary": "bg-orange-100 text-orange-800 border-orange-200",
    "Kids & Family": "bg-cyan-100 text-cyan-800 border-cyan-200",
  };
  
  return colors[category];
}
