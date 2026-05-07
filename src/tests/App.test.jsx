import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "../App";

describe("Checks if input in navbar displays filtered book cards", () => {
  it("check input with string 'the'", () => {
    render(<App />);
    const input = screen.getByPlaceholderText(/search your book/i);
    expect(input).toBeInTheDocument();
    fireEvent.change(input, { target: { value: "the" } });
    const cards = screen.getAllByTestId("singlebook");
    expect(cards.length).toBeLessThan(10);
  });
  it("check input with empty string", () => {
    render(<App />);
    const input = screen.getByPlaceholderText(/search your book/i);
    expect(input).toBeInTheDocument();
    const cards = screen.getAllByTestId("singlebook");
    expect(cards.length).toBe(10);
  });
});
