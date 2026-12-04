import { render, screen } from "@testing-library/react";
import { MemoryRouter, Outlet, Route, Routes } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";

const { useCachedData } = vi.hoisted(() => ({
  useCachedData: vi.fn(),
}));

vi.mock("@/lib/query", () => ({ useCachedData }));
vi.mock("./AdminShell", () => ({
  AdminShell: () => (
    <div data-testid="admin-shell">
      <Outlet />
    </div>
  ),
}));

import { RequireAdmin } from "./RequireAdmin";

describe("RequireAdmin", () => {
  beforeEach(() => {
    useCachedData.mockReset();
  });

  function renderAdminPath(initialEntry: string) {
    return render(
      <MemoryRouter initialEntries={[initialEntry]}>
        <Routes>
          <Route path="/auth" element={<p>Sign in</p>} />
          <Route path="/admin" element={<RequireAdmin />}>
            <Route path="products" element={<p>Products admin page</p>} />
          </Route>
        </Routes>
      </MemoryRouter>,
    );
  }

  it("redirects direct admin deep links when the user is not an administrator", () => {
    useCachedData.mockReturnValue({ data: null, isLoading: false });

    renderAdminPath("/admin/products");

    expect(screen.getByText("Sign in")).toBeInTheDocument();
    expect(screen.queryByText("Products admin page")).not.toBeInTheDocument();
  });

  it("renders a directly opened admin page only for an administrator", () => {
    useCachedData.mockReturnValue({ data: { isAdmin: true }, isLoading: false });

    renderAdminPath("/admin/products");

    expect(screen.getByTestId("admin-shell")).toBeInTheDocument();
    expect(screen.getByText("Products admin page")).toBeInTheDocument();
  });
});
