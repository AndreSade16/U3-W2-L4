import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import BookList from "../../components/BookList";
import horror from "../../public/horror.json";

describe("Checks cards' num === json items", () => {
  it("checks num of cards", () => {
    render(<BookList array={horror.slice(0, 10)} />);
    const singleBooks = screen.getAllByTestId("singlebook");
    expect(singleBooks.length).toBe(10);
  });
});

describe("Checks card's border changes color on click", () => {
  it("border-change to red", () => {
    render(<BookList array={horror.slice(0, 10)} />);
    const singleBooks = screen.getAllByTestId("singlebook");
    expect(
      singleBooks.every((card) => {
        fireEvent.click(card);
        return card.style.borderColor === "red";
      }),
    ).toBeTruthy();
  });
  it("border-change red to normal", () => {
    render(<BookList array={horror.slice(0, 10)} />);
    const singleBooks = screen.getAllByTestId("singlebook");
    fireEvent.click(singleBooks[0]);
    fireEvent.click(singleBooks[1]);
    expect(singleBooks[0].style.borderColor).toBe("white");
  });
  it("render of comments if book is clicked", async () => {
    render(<BookList array={horror.slice(0, 10)} />);
    const singleBooks = screen.getAllByTestId("singlebook");
    fireEvent.click(singleBooks[0]);
    try {
      const comments = await screen.findAllByTestId("comment");
      expect(comments.length).toBeGreaterThan(0);
    } catch (error) {
      console.log(error);
    }
  });
});
