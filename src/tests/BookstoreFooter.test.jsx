import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import BookstoreFooter from "../../components/BookstoreFooter";

describe("First mount", () => {
  it("checks if the component mounts correctly", () => {
    render(<BookstoreFooter />);
    const p = screen.getByText(/bookstore/i);
    expect(p).toBeInTheDocument();
  });
});
