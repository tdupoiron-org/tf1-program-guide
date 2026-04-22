export interface Program {
  id: string;
  title: string;
  subtitle?: string;
  channel: string;
  category: Category;
  startTime: string;
  endTime: string;
  duration: number;
  description: string;
  imageUrl: string;
  rating?: string;
  hosts?: string[];
  cast?: string[];
  isLive: boolean;
  isFeatured?: boolean;
}

export type Category =
  | "News & Current Affairs"
  | "Movies"
  | "Series & Drama"
  | "Entertainment & Variety"
  | "Sports"
  | "Documentary"
  | "Kids & Family";

export type TimeSlot = "all" | "morning" | "afternoon" | "primetime" | "latenight";

export interface FilterState {
  channel: string | "all";
  category: Category | "all";
  timeSlot: TimeSlot;
  date: Date;
  searchQuery: string;
}
