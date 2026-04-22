import { Button } from "@/components/ui/button";

interface DateTimelineProps {
  selectedDate: Date;
  onDateChange: (date: Date) => void;
  daysToShow?: number;
}

export function DateTimeline({ selectedDate, onDateChange, daysToShow = 8 }: DateTimelineProps) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const selected = new Date(selectedDate);
  selected.setHours(0, 0, 0, 0);

  const timelineDays = Array.from({ length: daysToShow }, (_, index) => {
    const day = new Date(today);
    day.setDate(today.getDate() + index);
    return day;
  });

  return (
    <div className="w-full overflow-x-auto pb-1">
      <div className="flex gap-2 min-w-max">
        {timelineDays.map((day) => {
          const isSelected = day.getTime() === selected.getTime();
          const isToday = day.getTime() === today.getTime();

          return (
            <Button
              key={day.toISOString()}
              variant={isSelected ? "default" : "outline"}
              onClick={() => onDateChange(day)}
              className="h-11 px-4 justify-start"
            >
              <span className="text-xs uppercase tracking-wide mr-2">{isToday ? "Aujourd'hui" : day.toLocaleDateString("fr-FR", { weekday: "short" })}</span>
              <span className="font-semibold">{day.toLocaleDateString("fr-FR", { day: "numeric", month: "short" })}</span>
            </Button>
          );
        })}
      </div>
    </div>
  );
}
