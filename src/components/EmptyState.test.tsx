import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { EmptyState } from "@/components/EmptyState";

describe("EmptyState", () => {
  it("renders the empty state message", () => {
    render(<EmptyState onClearFilters={() => {}} />);
    expect(screen.getByText("Aucun programme trouvé")).toBeInTheDocument();
  });

  it("renders the reset filters button", () => {
    render(<EmptyState onClearFilters={() => {}} />);
    expect(screen.getByRole("button", { name: /réinitialiser/i })).toBeInTheDocument();
  });

  it("calls onClearFilters when button is clicked", async () => {
    const { default: userEvent } = await import("@testing-library/user-event");
    const onClear = vi.fn();
    render(<EmptyState onClearFilters={onClear} />);
    await userEvent.click(screen.getByRole("button", { name: /réinitialiser/i }));
    expect(onClear).toHaveBeenCalledOnce();
  });
});
