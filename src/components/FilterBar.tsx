import { Category, TimeSlot } from "@/lib/types";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MagnifyingGlass, X, CaretLeft, CaretRight, Funnel } from "@phosphor-icons/react";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { formatDate } from "@/lib/filters";

interface FilterBarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  category: Category | "all";
  onCategoryChange: (value: Category | "all") => void;
  timeSlot: TimeSlot;
  onTimeSlotChange: (value: TimeSlot) => void;
  selectedDate: Date;
  onDateChange: (date: Date) => void;
  resultCount: number;
}

const categories: (Category | "all")[] = [
  "all",
  "News & Current Affairs",
  "Movies",
  "Series & Drama",
  "Entertainment & Variety",
  "Sports",
  "Documentary",
  "Kids & Family",
];

const timeSlots: { value: TimeSlot; label: string }[] = [
  { value: "all", label: "Toute la journée" },
  { value: "morning", label: "Matin (6h-12h)" },
  { value: "afternoon", label: "Après-midi (12h-18h)" },
  { value: "primetime", label: "Prime Time (18h-23h)" },
  { value: "latenight", label: "Soirée (23h-6h)" },
];

export function FilterBar({
  searchQuery,
  onSearchChange,
  category,
  onCategoryChange,
  timeSlot,
  onTimeSlotChange,
  selectedDate,
  onDateChange,
  resultCount,
}: FilterBarProps) {
  const minDate = new Date();
  minDate.setDate(minDate.getDate() - 7);
  const maxDate = new Date();
  maxDate.setDate(maxDate.getDate() + 7);

  const handlePreviousDay = () => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() - 1);
    if (newDate >= minDate) {
      onDateChange(newDate);
    }
  };

  const handleNextDay = () => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() + 1);
    if (newDate <= maxDate) {
      onDateChange(newDate);
    }
  };

  const hasActiveFilters = category !== "all" || timeSlot !== "all" || searchQuery.length >= 3;

  const clearFilters = () => {
    onCategoryChange("all");
    onTimeSlotChange("all");
    onSearchChange("");
  };

  return (
    <div className="sticky top-0 z-40 bg-background/80 backdrop-blur-lg border-b">
      <div className="container max-w-7xl mx-auto px-4 py-4 space-y-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <MagnifyingGlass
              size={20}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              weight="bold"
            />
            <Input
              placeholder="Rechercher un programme, acteur, présentateur..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-10 pr-10 h-11"
            />
            {searchQuery && (
              <Button
                variant="ghost"
                size="sm"
                className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 p-0"
                onClick={() => onSearchChange("")}
              >
                <X size={16} />
              </Button>
            )}
          </div>

          <div className="flex gap-2 flex-wrap md:flex-nowrap">
            <Select value={category} onValueChange={onCategoryChange}>
              <SelectTrigger className="w-full md:w-[200px] h-11">
                <div className="flex items-center gap-2">
                  <Funnel size={16} weight="bold" />
                  <SelectValue placeholder="Catégorie" />
                </div>
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat === "all" ? "Toutes catégories" : cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={timeSlot} onValueChange={onTimeSlotChange}>
              <SelectTrigger className="w-full md:w-[180px] h-11">
                <SelectValue placeholder="Horaire" />
              </SelectTrigger>
              <SelectContent>
                {timeSlots.map((slot) => (
                  <SelectItem key={slot.value} value={slot.value}>
                    {slot.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="h-11 px-3 min-w-[140px] justify-start">
                  <span className="text-sm font-medium capitalize truncate">
                    {formatDate(selectedDate).split(" ").slice(0, 2).join(" ")}
                  </span>
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="end">
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={(date) => date && onDateChange(date)}
                  disabled={(date) => date < minDate || date > maxDate}
                  initialFocus
                />
              </PopoverContent>
            </Popover>

            <div className="flex gap-1 border rounded-lg p-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={handlePreviousDay}
                disabled={selectedDate <= minDate}
                className="h-9 w-9 p-0"
              >
                <CaretLeft size={20} weight="bold" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleNextDay}
                disabled={selectedDate >= maxDate}
                className="h-9 w-9 p-0"
              >
                <CaretRight size={20} weight="bold" />
              </Button>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">{resultCount}</span> programme{resultCount !== 1 ? "s" : ""} trouvé{resultCount !== 1 ? "s" : ""}
          </p>
          {hasActiveFilters && (
            <Button variant="ghost" size="sm" onClick={clearFilters} className="text-sm">
              <X size={16} className="mr-1" />
              Réinitialiser les filtres
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
