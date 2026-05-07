import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Welcome from "../../components/Welcome";

describe("First Mount", () => {
  it("Checks component is mounted", () => {
    render(<Welcome />);
    const p = screen.getByText(/the coolest Book shop in town!/i);
    expect(p).toBeInTheDocument();
  });
});
