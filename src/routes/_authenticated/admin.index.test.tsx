import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/query", () => ({
  useCachedData: () => ({
    data: {
      counts: [1, 2, 3, 4],
      recent: [
        {
          id: "enquiry-1",
          full_name: "Alex Morgan",
          product_name: "Health product",
          status: "pending",
          created_at: "2026-12-01T00:00:00Z",
        },
      ],
    },
    isPending: false,
    error: undefined,
  }),
}));

import { DashboardPage } from "./admin.index";

describe("Admin dashboard recent enquiries", () => {
  it("shows cards by default and lets the user switch to list view", () => {
    render(
      <MemoryRouter>
        <DashboardPage />
      </MemoryRouter>,
    );

    const enquiry = screen.getByRole("link", { name: /Alex Morgan/ });
    const cardsButton = screen.getByRole("button", { name: "Show recent enquiries as cards" });
    const listButton = screen.getByRole("button", { name: "Show recent enquiries as a list" });

    expect(cardsButton).toHaveAttribute("aria-pressed", "true");
    expect(enquiry).toHaveClass("rounded-lg");

    fireEvent.click(listButton);

    expect(listButton).toHaveAttribute("aria-pressed", "true");
    expect(cardsButton).toHaveAttribute("aria-pressed", "false");
    expect(enquiry).toHaveClass("flex");
  });
});
