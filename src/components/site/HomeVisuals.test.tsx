import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { GoldDivider } from "./HomeVisuals";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("GoldDivider", () => {
  it("keeps the gold divider slogan centered without parallax on small viewports", () => {
    vi.spyOn(window, "matchMedia").mockImplementation(
      (query) =>
        ({
          matches: query === "(max-width: 767px)",
          media: query,
          addEventListener: () => {},
          removeEventListener: () => {},
        }) as MediaQueryList,
    );

    const { container } = render(<GoldDivider>One World · One Health · One Solution</GoldDivider>);
    const divider = container.querySelector<HTMLDivElement>(".gold-divider");
    const text = container.querySelector(".gold-divider__text");

    expect(divider?.children).toHaveLength(3);
    expect(divider?.style.getPropertyValue("--shift")).toBe("0px");
    expect(text).toHaveTextContent("One World · One Health · One Solution");
  });
});
