import { useState, useMemo, useCallback } from "react";
import { Program, Category, TimeSlot, FilterState } from "@/lib/types";
import { tf1Programs } from "@/lib/mockData";
import { filterPrograms } from "@/lib/filters";
import { ProgramCard } from "@/components/ProgramCard";
import { ProgramListItem } from "@/components/ProgramListItem";
import { ProgramTimeline } from "@/components/ProgramTimeline";
import { ProgramDetail } from "@/components/ProgramDetail";
import { FilterBar } from "@/components/FilterBar";
import { EmptyState } from "@/components/EmptyState";
import { SmartSearch } from "@/components/SmartSearch";
import { useAgenda } from "@/hooks/useAgenda";
import { Toaster } from "@/components/ui/sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SquaresFour, Rows, CalendarDots, Sparkle, CalendarCheck } from "@phosphor-icons/react";

type ViewMode = "grid" | "list" | "timeline";

function App() {
  const [filters, setFilters] = useState<FilterState>({
    channel: "all",
    category: "all",
    timeSlot: "all",
    date: new Date(),
    searchQuery: "",
  });

  const [selectedProgram, setSelectedProgram] = useState<Program | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [smartSearchOpen, setSmartSearchOpen] = useState(false);
  const { addToAgenda, removeFromAgenda, isInAgenda, agendaIds } = useAgenda();

  // Cmd+K shortcut to open Smart Search
  useState(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSmartSearchOpen(true);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  });

  const allPrograms = useMemo(() => {
    return tf1Programs;
  }, []);

  const filteredPrograms = useMemo(() => {
    return filterPrograms(allPrograms, filters);
  }, [allPrograms, filters]);

  const handleChannelChange = useCallback((channel: string | "all") => {
    setFilters((prev) => ({ ...prev, channel }));
  }, []);

  const handleCategoryChange = useCallback((category: Category | "all") => {
    setFilters((prev) => ({ ...prev, category }));
  }, []);

  const handleTimeSlotChange = useCallback((timeSlot: TimeSlot) => {
    setFilters((prev) => ({ ...prev, timeSlot }));
  }, []);

  const handleSearchChange = useCallback((searchQuery: string) => {
    setFilters((prev) => ({ ...prev, searchQuery }));
  }, []);

  const handleDateChange = useCallback((date: Date) => {
    setFilters((prev) => ({ ...prev, date }));
  }, []);

  const clearFilters = () => {
    setFilters({
      channel: "all",
      category: "all",
      timeSlot: "all",
      date: new Date(),
      searchQuery: "",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="container max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-4xl font-display font-bold tracking-tight">
                Programme TV — Groupe TF1
              </h1>
              <p className="text-muted-foreground mt-2">
                Découvrez les émissions et programmes des chaînes du groupe TF1
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {agendaIds.length > 0 && (
                <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <CalendarCheck size={16} weight="fill" className="text-primary" />
                  <Badge variant="secondary" className="rounded-full">
                    {agendaIds.length}
                  </Badge>
                </div>
              )}
              <Button
                onClick={() => setSmartSearchOpen(true)}
                className="gap-2 shadow-sm"
                size="sm"
              >
                <Sparkle size={16} weight="fill" />
                Smart Search
                <kbd className="hidden sm:inline-flex items-center gap-0.5 opacity-60 text-[10px] bg-primary-foreground/20 rounded px-1 py-0.5">
                  ⌘K
                </kbd>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <FilterBar
        searchQuery={filters.searchQuery}
        onSearchChange={handleSearchChange}
        channel={filters.channel}
        onChannelChange={handleChannelChange}
        category={filters.category}
        onCategoryChange={handleCategoryChange}
        timeSlot={filters.timeSlot}
        onTimeSlotChange={handleTimeSlotChange}
        selectedDate={filters.date}
        onDateChange={handleDateChange}
        resultCount={filteredPrograms.length}
      />

      <main className="container max-w-7xl mx-auto px-4 py-8">
        {filteredPrograms.length === 0 ? (
          <EmptyState onClearFilters={clearFilters} />
        ) : (
          <>
            {/* View mode switcher */}
            <div className="flex items-center justify-end mb-6 gap-1">
              <button
                onClick={() => setViewMode("grid")}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                  viewMode === "grid"
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:bg-accent/50"
                }`}
                title="Vue grille"
              >
                <SquaresFour size={16} weight={viewMode === "grid" ? "fill" : "regular"} />
                <span className="hidden sm:inline">Grille</span>
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                  viewMode === "list"
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:bg-accent/50"
                }`}
                title="Vue liste"
              >
                <Rows size={16} weight={viewMode === "list" ? "fill" : "regular"} />
                <span className="hidden sm:inline">Liste</span>
              </button>
              <button
                onClick={() => setViewMode("timeline")}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                  viewMode === "timeline"
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:bg-accent/50"
                }`}
                title="Vue timeline"
              >
                <CalendarDots size={16} weight={viewMode === "timeline" ? "fill" : "regular"} />
                <span className="hidden sm:inline">Timeline</span>
              </button>
            </div>

            {viewMode === "grid" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPrograms.map((program) => (
                  <ProgramCard
                    key={program.id}
                    program={program}
                    onClick={() => setSelectedProgram(program)}
                  />
                ))}
              </div>
            )}

            {viewMode === "list" && (
              <div className="flex flex-col gap-2">
                {filteredPrograms.map((program) => (
                  <ProgramListItem
                    key={program.id}
                    program={program}
                    onClick={() => setSelectedProgram(program)}
                  />
                ))}
              </div>
            )}

            {viewMode === "timeline" && (
              <div className="rounded-lg border bg-card overflow-hidden">
                <ProgramTimeline
                  programs={filteredPrograms}
                  onClick={(program) => setSelectedProgram(program)}
                />
              </div>
            )}
          </>
        )}
      </main>

      <ProgramDetail
        program={selectedProgram}
        open={selectedProgram !== null}
        onClose={() => setSelectedProgram(null)}
      />

      <SmartSearch
        open={smartSearchOpen}
        onClose={() => setSmartSearchOpen(false)}
        onProgramClick={setSelectedProgram}
        isInAgenda={isInAgenda}
        onAddToAgenda={addToAgenda}
        onRemoveFromAgenda={removeFromAgenda}
      />

      <Toaster />
    </div>
  );
}

export default App;
