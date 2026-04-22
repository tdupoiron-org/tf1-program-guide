import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ProgramDetail } from "@/components/ProgramDetail";
import type { Program } from "@/lib/types";

const mockProgram: Program = {
  id: "1",
  title: "Film du Dimanche",
  subtitle: "Director's Cut",
  channel: "TMC",
  category: "Movies",
  startTime: "2026-04-22T20:55:00",
  endTime: "2026-04-22T23:00:00",
  duration: 125,
  description: "Un grand classique du cinéma français.",
  imageUrl: "https://example.com/movie.jpg",
  isLive: false,
  rating: "Tous publics",
  hosts: ["Présentateur A"],
  cast: ["Acteur 1", "Acteur 2"],
};

describe("ProgramDetail", () => {
  it("renders nothing when program is null", () => {
    const { container } = render(
      <ProgramDetail program={null} open={false} onClose={() => {}} />
    );
    expect(container.innerHTML).toBe("");
  });

  it("renders program title when open", () => {
    render(<ProgramDetail program={mockProgram} open={true} onClose={() => {}} />);
    expect(screen.getByText("Film du Dimanche")).toBeInTheDocument();
  });

  it("renders the subtitle", () => {
    render(<ProgramDetail program={mockProgram} open={true} onClose={() => {}} />);
    expect(screen.getByText("Director's Cut")).toBeInTheDocument();
  });

  it("renders the channel name", () => {
    render(<ProgramDetail program={mockProgram} open={true} onClose={() => {}} />);
    expect(screen.getByText("TMC")).toBeInTheDocument();
  });

  it("renders the synopsis", () => {
    render(<ProgramDetail program={mockProgram} open={true} onClose={() => {}} />);
    expect(screen.getByText(/grand classique/)).toBeInTheDocument();
  });

  it("renders the rating", () => {
    render(<ProgramDetail program={mockProgram} open={true} onClose={() => {}} />);
    expect(screen.getByText("Tous publics")).toBeInTheDocument();
  });

  it("renders hosts", () => {
    render(<ProgramDetail program={mockProgram} open={true} onClose={() => {}} />);
    expect(screen.getByText("Présentateur A")).toBeInTheDocument();
  });

  it("renders cast members", () => {
    render(<ProgramDetail program={mockProgram} open={true} onClose={() => {}} />);
    expect(screen.getByText("Acteur 1")).toBeInTheDocument();
    expect(screen.getByText("Acteur 2")).toBeInTheDocument();
  });
});
