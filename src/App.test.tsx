import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Chance from "chance";
import { beforeEach, describe, expect, it } from "vitest";
import App from "./App";

const chance = new Chance();

beforeEach(() => {
  localStorage.clear();
});

describe("<App />", () => {
  describe("Login screen", () => {
    it("renders the login heading", () => {
      render(<App />);

      expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
        "Log in",
      );
    });

    it("renders both login buttons", () => {
      render(<App />);

      expect(
        screen.getByRole("button", { name: /log in as chad/i }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: /log in as chud/i }),
      ).toBeInTheDocument();
    });

    it("renders the theme toggle", () => {
      render(<App />);

      expect(screen.getByRole("button", { name: /🌙|☀️/ })).toBeInTheDocument();
    });
  });

  describe("Navigating to the dashboard", () => {
    it("shows the CHAD dashboard after clicking Log In as CHAD", async () => {
      render(<App />);

      await userEvent.click(
        screen.getByRole("button", { name: /log in as chad/i }),
      );

      expect(
        screen.getByText(/dashboard view for the CHAD role/i),
      ).toBeInTheDocument();
    });

    it("shows the CHUD dashboard after clicking Log In as CHUD", async () => {
      render(<App />);

      await userEvent.click(
        screen.getByRole("button", { name: /log in as chud/i }),
      );

      expect(
        screen.getByText(/dashboard view for the CHUD role/i),
      ).toBeInTheDocument();
    });

    it("shows the Welcome message only for CHAD", async () => {
      render(<App />);

      await userEvent.click(
        screen.getByRole("button", { name: /log in as chad/i }),
      );

      expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
        /welcome, chad/i,
      );
    });

    it("does not show a Welcome message for CHUD", async () => {
      render(<App />);

      await userEvent.click(
        screen.getByRole("button", { name: /log in as chud/i }),
      );

      expect(screen.queryByText(/welcome/i)).not.toBeInTheDocument();
    });
  });

  describe("Back navigation", () => {
    it("returns to login when Back is pressed", async () => {
      render(<App />);
      await userEvent.click(
        screen.getByRole("button", { name: /log in as chad/i }),
      );

      await userEvent.click(screen.getByRole("button", { name: /back/i }));
      expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
        "Log in",
      );
    });
  });

  describe("Dashboard submissions", () => {
    it("appends submissions to the list on submit", async () => {
      render(<App />);
      await userEvent.click(
        screen.getByRole("button", { name: /log in as chad/i }),
      );

      const input1 = chance.animal();
      const input2 = chance.animal();
      const input3 = chance.animal();
      await userEvent.type(screen.getByRole("textbox"), input1);
      await userEvent.click(screen.getByRole("button", { name: /submit/i }));
      await userEvent.type(screen.getByRole("textbox"), input2);
      await userEvent.click(screen.getByRole("button", { name: /submit/i }));
      await userEvent.type(screen.getByRole("textbox"), input3);
      await userEvent.click(screen.getByRole("button", { name: /submit/i }));

      expect(screen.getByText(input1)).toBeInTheDocument();
      expect(screen.getByText(input2)).toBeInTheDocument();
      expect(screen.getByText(input3)).toBeInTheDocument();
    });

    it("clears the input after submit", async () => {
      render(<App />);

      await userEvent.click(
        screen.getByRole("button", { name: /log in as chad/i }),
      );
      const input = screen.getByRole("textbox");
      await userEvent.type(input, chance.sentence());
      await userEvent.click(screen.getByRole("button", { name: /submit/i }));

      expect(input).toHaveValue("");
    });

    it("does not append empty or whitespace-only submissions", async () => {
      render(<App />);

      await userEvent.click(
        screen.getByRole("button", { name: /log in as chad/i }),
      );
      await userEvent.click(screen.getByRole("button", { name: /submit/i }));

      expect(screen.queryByRole("listitem")).not.toBeInTheDocument();
    });
  });

  describe("Theme toggle", () => {
    it("defaults to light theme", () => {
      render(<App />);

      expect(document.querySelector("[data-theme]")).toHaveAttribute(
        "data-theme",
        "light",
      );
    });

    it("switches to dark theme when toggled", async () => {
      render(<App />);

      await userEvent.click(screen.getByRole("button", { name: /🌙|☀️/ }));

      expect(document.querySelector("[data-theme]")).toHaveAttribute(
        "data-theme",
        "dark",
      );
    });

    it("toggles back to light when clicked again", async () => {
      render(<App />);

      const toggle = screen.getByRole("button", { name: /🌙|☀️/ });
      await userEvent.click(toggle);
      await userEvent.click(toggle);

      expect(document.querySelector("[data-theme]")).toHaveAttribute(
        "data-theme",
        "light",
      );
    });
  });

  describe("Language context — localStorage", () => {
    it("defaults to english when localStorage is empty", () => {
      render(<App />);

      expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
        "Log in",
      );
    });

    it("reads spanish from localStorage on mount", () => {
      localStorage.setItem("lang", "spanish");
      render(<App />);

      expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
        "Iniciar sesión",
      );
    });

    it("writes english to localStorage when nothing is stored", () => {
      render(<App />);

      expect(localStorage.getItem("lang")).toBe("english");
    });

    it("renders spanish on the dashboard after login if the language is set to spanish", async () => {
      localStorage.setItem("lang", "spanish");
      render(<App />);

      await userEvent.click(
        screen.getByRole("button", { name: /entrar como chad/i }),
      );

      expect(screen.getByText(/panel para el rol CHAD/i)).toBeInTheDocument();
    });
  });
});
