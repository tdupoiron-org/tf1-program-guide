import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ProgramCard } from "@/components/ProgramCard";
import type { Program } from "@/lib/types";

const mockProgram: Program = {
  id: "1",
  title: "Le Journal de 20h",
  subtitle: "Édition spéciale",
  channel: "TF1",
  category: "News & Current Affairs",
  startTime: "2026-04-22T20:00:00",
  endTime: "2026-04-22T20:35:00",
  duration: 35,
  description: "Toute l'actualité nationale et internationale.",
  imageUrl: "https://example.com/image.jpg",
  isLive: true,
  isFeatured: true,
};

describe("ProgramCard", () => {
  it("renders the program title", () => {
    render(<ProgramCard program={mockProgram} onClick={() => {}} />);
    expect(screen.getByText("Le Journal de 20h")).toBeInTheDocument();
  });

  it("renders the subtitle", () => {
    render(<ProgramCard program={mockProgram} onClick={() => {}} />);
    expect(screen.getByText("Édition spéciale")).toBeInTheDocument();
  });

  it("renders the channel name", () => {
    render(<ProgramCard program={mockProgram} onClick={() => {}} />);
    expect(screen.getByText("TF1")).toBeInTheDocument();
  });

  it("shows EN DIRECT badge when live", () => {
    render(<ProgramCard program={mockProgram} onClick={() => {}} />);
    expect(screen.getByText("program.live")).toBeInTheDocument();
  });

  it("shows À LA UNE badge when featured", () => {
    render(<ProgramCard program={mockProgram} onClick={() => {}} />);
    expect(screen.getByText("program.featured")).toBeInTheDocument();
  });

  it("does not show live badge when not live", () => {
    const notLive = { ...mockProgram, isLive: false };
    render(<ProgramCard program={notLive} onClick={() => {}} />);
    expect(screen.queryByText("program.live")).not.toBeInTheDocument();
  });

  it("renders the category badge", () => {
    render(<ProgramCard program={mockProgram} onClick={() => {}} />);
    expect(screen.getByText("categories.News & Current Affairs")).toBeInTheDocument();
  });

  it("renders the description", () => {
    render(<ProgramCard program={mockProgram} onClick={() => {}} />);
    expect(screen.getByText(/actualité nationale/)).toBeInTheDocument();
  });
});
