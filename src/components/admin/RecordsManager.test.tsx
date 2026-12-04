import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/query", () => ({
  useCachedData: (query: { key: string }) => ({
    data:
      query.key === "admin:products"
        ? [
            {
              id: "product-1",
              name: "Product One",
              image_url: "/product-images/product-one.png",
              division: "human_health",
              published: true,
            },
          ]
        : [],
    isPending: false,
    error: undefined,
  }),
  useDataCache: () => ({ invalidate: () => {}, clear: () => {} }),
}));

import { RecordsManager } from "./RecordsManager";

describe("Products admin cards", () => {
  it("shows product images using the product storage URL", () => {
    render(<RecordsManager table="products" />);

    const image = screen.getByRole("img", { name: "Product One" });
    expect(image).toHaveAttribute(
      "src",
      expect.stringContaining("/storage/v1/object/public/product-images/product-one.png"),
    );
  });
});
