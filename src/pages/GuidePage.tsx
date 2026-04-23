import { useState, useMemo, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Program, Category, TimeSlot, FilterState } from "@/lib/types";
import { tf1Programs } from "@/lib/mockData";
import { filterPrograms } from "@/lib/filters";
import { ProgramCard } from "@/components/ProgramCard";
import { ProgramDetail } from "@/components/ProgramDetail";
import { FilterBar } from "@/components/FilterBar";
import { EmptyState } from "@/components/EmptyState";
import { Toaster } from "@/components/ui/sonner";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export function GuidePage() {
  const [searchParams] = useSearchParams();

  const [filters, setFilters] = useState<FilterState>({
    channel: "all",
    category: "all",
    timeSlot: "all",
    date: new Date(),
    searchQuery: "",
  });

  useEffect(() => {
    const category = searchParams.get("category");
    const channel = searchParams.get("channel");
    setFilters((prev) => ({
      ...prev,
      ...(category ? { category: category as Category } : {}),
      ...(channel ? { channel } : {}),
    }));
  }, [searchParams]);

  const [selectedProgram, setSelectedProgram] = useState<Program | null>(null);

  const allPrograms = useMemo(() => {
    return tf1Programs;
  }, []);

  const filteredPrograms = useMemo(() => {
    return filterPrograms(allPrograms, filters);
  }, [allPrograms, filters]);

  const handleChannelChange = (channel: string | "all") => {
    setFilters((prev) => ({ ...prev, channel }));
  };

  const handleCategoryChange = (category: Category | "all") => {
    setFilters((prev) => ({ ...prev, category }));
  };

  const handleTimeSlotChange = (timeSlot: TimeSlot) => {
    setFilters((prev) => ({ ...prev, timeSlot }));
  };

  const handleSearchChange = (searchQuery: string) => {
    setFilters((prev) => ({ ...prev, searchQuery }));
  };

  const handleDateChange = (date: Date) => {
    setFilters((prev) => ({ ...prev, date }));
  };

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
          <div className="flex items-center gap-4 mb-2">
            <Link to="/">
              <Button variant="ghost" size="sm" className="gap-2">
                <ArrowLeft size={16} />
                Accueil
              </Button>
            </Link>
          </div>
          <h1 className="text-4xl font-display font-bold tracking-tight">
            Programme TV — Groupe TF1
          </h1>
          <p className="text-muted-foreground mt-2">
            Découvrez les émissions et programmes des chaînes du groupe TF1
          </p>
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
      </main>

      <ProgramDetail
        program={selectedProgram}
        open={selectedProgram !== null}
        onClose={() => setSelectedProgram(null)}
      />

      <Toaster />
    </div>
  );
}
