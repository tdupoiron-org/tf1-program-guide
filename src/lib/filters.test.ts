import { describe, it, expect } from "vitest";
import { filterPrograms, formatTime, formatDate, formatDuration, getCategoryColor } from "@/lib/filters";
import type { Program, FilterState } from "@/lib/types";

function makeProgram(overrides: Partial<Program> = {}): Program {
  return {
    id: "1",
    title: "Test Program",
    channel: "TF1",
    category: "Movies",
    startTime: "2026-04-22T20:00:00",
    endTime: "2026-04-22T22:00:00",
    duration: 120,
    description: "A test program description",
    imageUrl: "https://example.com/image.jpg",
    isLive: false,
    ...overrides,
  };
}

function makeFilters(overrides: Partial<FilterState> = {}): FilterState {
  return {
    channel: "all",
    category: "all",
    timeSlot: "all",
    date: new Date("2026-04-22"),
    searchQuery: "",
    ...overrides,
  };
}

describe("filterPrograms", () => {
  const programs: Program[] = [
    makeProgram({ id: "1", title: "Le Journal", channel: "TF1", category: "News & Current Affairs", startTime: "2026-04-22T08:00:00" }),
    makeProgram({ id: "2", title: "Film du soir", channel: "TMC", category: "Movies", startTime: "2026-04-22T20:30:00" }),
    makeProgram({ id: "3", title: "Sport Live", channel: "TF1", category: "Sports", startTime: "2026-04-22T14:00:00", hosts: ["Denis Brogniart"] }),
    makeProgram({ id: "4", title: "Late Show", channel: "TFX", category: "Entertainment & Variety", startTime: "2026-04-22T23:30:00" }),
    makeProgram({ id: "5", title: "Dessin Animé", channel: "TF1", category: "Kids & Family", startTime: "2026-04-22T02:00:00" }),
  ];

  it("returns all programs when no filters active", () => {
    expect(filterPrograms(programs, makeFilters())).toHaveLength(5);
  });

  it("filters by channel", () => {
    const result = filterPrograms(programs, makeFilters({ channel: "TF1" }));
    expect(result).toHaveLength(3);
    expect(result.every((p) => p.channel === "TF1")).toBe(true);
  });

  it("filters by category", () => {
    const result = filterPrograms(programs, makeFilters({ category: "Movies" }));
    expect(result).toHaveLength(1);
    expect(result[0].title).toBe("Film du soir");
  });

  it("filters by morning time slot (6h-12h)", () => {
    const result = filterPrograms(programs, makeFilters({ timeSlot: "morning" }));
    expect(result).toHaveLength(1);
    expect(result[0].title).toBe("Le Journal");
  });

  it("filters by afternoon time slot (12h-18h)", () => {
    const result = filterPrograms(programs, makeFilters({ timeSlot: "afternoon" }));
    expect(result).toHaveLength(1);
    expect(result[0].title).toBe("Sport Live");
  });

  it("filters by primetime slot (18h-23h)", () => {
    const result = filterPrograms(programs, makeFilters({ timeSlot: "primetime" }));
    expect(result).toHaveLength(1);
    expect(result[0].title).toBe("Film du soir");
  });

  it("filters by latenight slot (23h-6h)", () => {
    const result = filterPrograms(programs, makeFilters({ timeSlot: "latenight" }));
    expect(result).toHaveLength(2);
  });

  it("filters by search query on title", () => {
    const result = filterPrograms(programs, makeFilters({ searchQuery: "journal" }));
    expect(result).toHaveLength(1);
    expect(result[0].title).toBe("Le Journal");
  });

  it("filters by search query on hosts", () => {
    const result = filterPrograms(programs, makeFilters({ searchQuery: "Brogniart" }));
    expect(result).toHaveLength(1);
    expect(result[0].title).toBe("Sport Live");
  });

  it("ignores search query shorter than 3 chars", () => {
    const result = filterPrograms(programs, makeFilters({ searchQuery: "Le" }));
    expect(result).toHaveLength(5);
  });

  it("combines multiple filters", () => {
    const result = filterPrograms(programs, makeFilters({ channel: "TF1", timeSlot: "morning" }));
    expect(result).toHaveLength(1);
    expect(result[0].title).toBe("Le Journal");
  });
});

describe("formatTime", () => {
  it("formats a date string to HH:MM", () => {
    const result = formatTime("2026-04-22T14:30:00");
    expect(result).toMatch(/14[h:]30/);
  });

  it("formats a Date object", () => {
    const result = formatTime(new Date("2026-04-22T09:05:00"));
    expect(result).toMatch(/09[h:]05/);
  });
});

describe("formatDate", () => {
  it("formats a date string to French locale", () => {
    const result = formatDate("2026-04-22T14:30:00");
    expect(result.toLowerCase()).toContain("avril");
  });
});

describe("formatDuration", () => {
  it("formats minutes-only durations", () => {
    expect(formatDuration(45)).toBe("45min");
  });

  it("formats whole-hour durations", () => {
    expect(formatDuration(60)).toBe("1h");
    expect(formatDuration(120)).toBe("2h");
  });

  it("formats hours and minutes", () => {
    expect(formatDuration(90)).toBe("1h30");
    expect(formatDuration(125)).toBe("2h05");
  });
});

describe("getCategoryColor", () => {
  it("returns color classes for each category", () => {
    expect(getCategoryColor("Movies")).toContain("bg-purple");
    expect(getCategoryColor("Sports")).toContain("bg-green");
    expect(getCategoryColor("News & Current Affairs")).toContain("bg-blue");
    expect(getCategoryColor("Kids & Family")).toContain("bg-cyan");
  });
});
