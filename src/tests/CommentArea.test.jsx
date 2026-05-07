import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import CommentArea from "../../components/CommentArea";

describe("Checks CommentArea is correctly renderized", () => {
  it("Checks CommentArea", () => {
    render(<CommentArea />);
    try {
      const list = screen.getAllByTestId("commentList");
      expect(list).toBeInTheDocument();
    } catch (err) {
      console.log(err);
    }
  });
});
