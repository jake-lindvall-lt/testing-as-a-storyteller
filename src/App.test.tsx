import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Chance from "chance";
import { beforeEach, describe, expect, it } from "vitest";
import App from "./App";

const chance = new Chance();

describe("<App />", () => {
  describe("When on the Login screen", () => {
    describe("Presentational behavior", () => {
      it("Renders the heading, both buttons, and the theme toggle", () => {
        render(<App />);

        expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
          "Log in",
        );
        expect(
          screen.getByRole("button", { name: /log in as chad/i }),
        ).toBeInTheDocument();
        expect(
          screen.getByRole("button", { name: /log in as chud/i }),
        ).toBeInTheDocument();
        expect(
          screen.getByRole("button", { name: /🌙|☀️/ }),
        ).toBeInTheDocument();
      });
    });

    describe("Interactive behavior", () => {
      describe("The theme toggle", () => {
        it("Defaults to light, but can be toggled back and forth", async () => {
          render(<App />);

          const toggle = screen.getByRole("button", { name: /🌙|☀️/ });

          await userEvent.click(toggle);

          expect(document.querySelector("[data-theme]")).toHaveAttribute(
            "data-theme",
            "dark",
          );

          await userEvent.click(toggle);

          expect(document.querySelector("[data-theme]")).toHaveAttribute(
            "data-theme",
            "light",
          );
        });
      });
    });
  });

  describe("When on the Dashboard screen", () => {
    describe("Presentational behavior", () => {
      it("Shows the CHAD dashboard and welcome message if logged in as CHAD", async () => {
        render(<App />);

        await userEvent.click(
          screen.getByRole("button", { name: /log in as chad/i }),
        );

        expect(
          screen.getByText(/dashboard view for the CHAD role/i),
        ).toBeInTheDocument();
        expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
          /welcome, chad/i,
        );
      });

      it("Shows the CHUD dashboard with no welcome message if logged in as CHUD", async () => {
        render(<App />);

        await userEvent.click(
          screen.getByRole("button", { name: /log in as chud/i }),
        );

        expect(
          screen.getByText(/dashboard view for the CHUD role/i),
        ).toBeInTheDocument();
        expect(screen.queryByText(/welcome/i)).not.toBeInTheDocument();
      });
    });

    describe("Interactive behavior", () => {
      describe("The Back button", () => {
        it("Returns to login when Back is pressed", async () => {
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

      describe("The form", () => {
        it("Appends to the list on submit", async () => {
          render(<App />);
          await userEvent.click(
            screen.getByRole("button", { name: /log in as chad/i }),
          );

          const inputs = Array.from({
            length: chance.integer({ min: 1, max: 10 }),
          }).map(() => chance.animal());
          for (const input of inputs) {
            await userEvent.type(screen.getByRole("textbox"), input);
            await userEvent.click(
              screen.getByRole("button", { name: /submit/i }),
            );
          }

          inputs.forEach((input) => {
            expect(screen.getByText(input)).toBeInTheDocument();
          });
        });

        it("Clears the input after submit", async () => {
          render(<App />);

          await userEvent.click(
            screen.getByRole("button", { name: /log in as chad/i }),
          );
          const input = screen.getByRole("textbox");
          await userEvent.type(input, chance.sentence());
          await userEvent.click(
            screen.getByRole("button", { name: /submit/i }),
          );

          expect(input).toHaveValue("");
        });

        it("Does not append if empty or whitespace-only", async () => {
          render(<App />);

          await userEvent.click(
            screen.getByRole("button", { name: /log in as chad/i }),
          );
          await userEvent.click(
            screen.getByRole("button", { name: /submit/i }),
          );

          expect(screen.queryByRole("listitem")).not.toBeInTheDocument();
        });
      });
    });
  });

  describe("Language context — localStorage", () => {
    beforeEach(() => {
      localStorage.clear();
    });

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
