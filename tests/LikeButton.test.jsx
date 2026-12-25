import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import LikeButton from "../src/components/LikeButton.jsx";

describe("LikeButton", () => {
  it("increments the displayed likes to 2 after two clicks", async () => {
    const user = userEvent.setup();
    render(<LikeButton />);

    const button = screen.getByRole("button", { name: "Likes: 0" });

    await user.click(button);
    await user.click(button);

    expect(screen.getByRole("button", { name: "Likes: 2" })).toBeInTheDocument();
  });
});
