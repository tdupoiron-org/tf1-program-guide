import { Category, TimeSlot } from "@/lib/types";
import { TF1_GROUP_CHANNELS } from "@/lib/mockData";
import { useTranslation } from "react-i18next";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MagnifyingGlass, X, Funnel } from "@phosphor-icons/react";
import { DateTimeline } from "@/components/DateTimeline";

interface FilterBarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  channel: string | "all";
  onChannelChange: (value: string | "all") => void;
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

const allChannels: string[] = ["all", ...TF1_GROUP_CHANNELS];

function isAllowedChannel(value: string): value is string | "all" {
  return allChannels.includes(value);
}

function isAllowedCategory(value: string): value is Category | "all" {
  return categories.includes(value as Category | "all");
}

function isAllowedTimeSlot(value: string): value is TimeSlot {
  return ["all", "morning", "afternoon", "primetime", "latenight"].includes(value);
}

export function FilterBar({
  searchQuery,
  onSearchChange,
  channel,
  onChannelChange,
  category,
  onCategoryChange,
  timeSlot,
  onTimeSlotChange,
  selectedDate,
  onDateChange,
  resultCount,
}: FilterBarProps) {
  const { t } = useTranslation();

  const timeSlots: { value: TimeSlot; label: string }[] = [
    { value: "all", label: t("filters.allDay") },
    { value: "morning", label: t("filters.morning") },
    { value: "afternoon", label: t("filters.afternoon") },
    { value: "primetime", label: t("filters.primetime") },
    { value: "latenight", label: t("filters.latenight") },
  ];

  const hasActiveFilters = channel !== "all" || category !== "all" || timeSlot !== "all" || searchQuery.length >= 3;

  const clearFilters = () => {
    onChannelChange("all");
    onCategoryChange("all");
    onTimeSlotChange("all");
    onSearchChange("");
  };

  return (
    <div className="sticky top-0 z-40 bg-background/80 backdrop-blur-lg border-b">
      <div className="container max-w-7xl mx-auto px-4 py-4 space-y-4">
        <DateTimeline selectedDate={selectedDate} onDateChange={onDateChange} />

        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <MagnifyingGlass
              size={20}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              weight="bold"
            />
            <Input
              placeholder={t("filters.search")}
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
            <Select
              value={channel}
              onValueChange={(value) => {
                if (isAllowedChannel(value)) {
                  onChannelChange(value);
                }
              }}
            >
              <SelectTrigger className="w-full md:w-[180px] h-11">
                <SelectValue placeholder={t("filters.channel")} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t("filters.allChannels")}</SelectItem>
                {TF1_GROUP_CHANNELS.map((tf1Channel) => (
                  <SelectItem key={tf1Channel} value={tf1Channel}>
                    {tf1Channel}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select
              value={category}
              onValueChange={(value) => {
                if (isAllowedCategory(value)) {
                  onCategoryChange(value);
                }
              }}
            >
              <SelectTrigger className="w-full md:w-[200px] h-11">
                <div className="flex items-center gap-2">
                  <Funnel size={16} weight="bold" />
                  <SelectValue placeholder={t("filters.category")} />
                </div>
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {t(`categories.${cat}`)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select
              value={timeSlot}
              onValueChange={(value) => {
                if (isAllowedTimeSlot(value)) {
                  onTimeSlotChange(value);
                }
              }}
            >
              <SelectTrigger className="w-full md:w-[180px] h-11">
                <SelectValue placeholder={t("filters.timeSlot")} />
              </SelectTrigger>
              <SelectContent>
                {timeSlots.map((slot) => (
                  <SelectItem key={slot.value} value={slot.value}>
                    {slot.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">{resultCount}</span>{" "}
            {t("filters.resultsCount", { count: resultCount })}
          </p>
          {hasActiveFilters && (
            <Button variant="ghost" size="sm" onClick={clearFilters} className="text-sm">
              <X size={16} className="mr-1" />
              {t("filters.clearFilters")}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
