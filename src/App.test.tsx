import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Chance from "chance";
import { beforeEach, describe, expect, it } from "vitest";
import App from "./App";
import {
  LANGUAGE_STORAGE_KEY,
  LANGUAGES,
  SUPPORTED_LANGUAGES,
} from "./contexts/LanguageContextDef";

const chance = new Chance();

describe.each(SUPPORTED_LANGUAGES)("<App /> — %s language", (language) => {
  beforeEach(() => {
    localStorage.clear();

    if (language === "spanish")
      localStorage.setItem(LANGUAGE_STORAGE_KEY, "spanish");
  });

  const t = LANGUAGES[language];

  describe("When on the Login screen", () => {
    describe("Presentational behavior", () => {
      it("Renders the heading, both buttons, and the theme toggle", () => {
        render(<App />);

        expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
          t.login(),
        );
        expect(
          screen.getByRole("button", {
            name: new RegExp(t.loginAs("CHAD 💪"), "i"),
          }),
        ).toBeInTheDocument();
        expect(
          screen.getByRole("button", {
            name: new RegExp(t.loginAs("CHUD 🤓"), "i"),
          }),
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
          screen.getByRole("button", {
            name: new RegExp(t.loginAs("CHAD 💪"), "i"),
          }),
        );

        expect(
          screen.getByText(new RegExp(t.dashboardLede("CHAD"), "i")),
        ).toBeInTheDocument();
        expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
          new RegExp(t.welcome("CHAD"), "i"),
        );
      });

      it("Shows the CHUD dashboard with no welcome message if logged in as CHUD", async () => {
        render(<App />);

        await userEvent.click(
          screen.getByRole("button", {
            name: new RegExp(t.loginAs("CHUD 🤓"), "i"),
          }),
        );

        expect(
          screen.getByText(new RegExp(t.dashboardLede("CHUD"), "i")),
        ).toBeInTheDocument();
        expect(screen.queryByText(/welcome/i)).not.toBeInTheDocument();
      });
    });

    describe("Interactive behavior", () => {
      describe("The Back button", () => {
        it("Returns to login when Back is pressed", async () => {
          render(<App />);
          await userEvent.click(
            screen.getByRole("button", {
              name: new RegExp(t.loginAs("CHAD 💪"), "i"),
            }),
          );

          await userEvent.click(
            screen.getByRole("button", {
              name: new RegExp(t.back(), "i"),
            }),
          );
          expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
            t.login(),
          );
        });
      });

      describe("The form", () => {
        it("Appends to the list on submit", async () => {
          render(<App />);
          await userEvent.click(
            screen.getByRole("button", {
              name: new RegExp(t.loginAs("CHAD 💪"), "i"),
            }),
          );

          const inputs = Array.from({
            length: chance.integer({ min: 1, max: 10 }),
          }).map(() => chance.animal());
          for (const input of inputs) {
            await userEvent.type(screen.getByRole("textbox"), input);
            await userEvent.click(
              screen.getByRole("button", {
                name: new RegExp(t.submit(), "i"),
              }),
            );
          }

          inputs.forEach((input) => {
            expect(screen.getByText(input)).toBeInTheDocument();
          });
        });

        it("Clears the input after submit", async () => {
          render(<App />);

          await userEvent.click(
            screen.getByRole("button", {
              name: new RegExp(t.loginAs("CHAD 💪"), "i"),
            }),
          );
          const input = screen.getByRole("textbox");
          await userEvent.type(input, chance.sentence());
          await userEvent.click(
            screen.getByRole("button", {
              name: new RegExp(t.submit(), "i"),
            }),
          );

          expect(input).toHaveValue("");
        });

        it("Does not append if empty or whitespace-only", async () => {
          render(<App />);

          await userEvent.click(
            screen.getByRole("button", {
              name: new RegExp(t.loginAs("CHAD 💪"), "i"),
            }),
          );
          await userEvent.click(
            screen.getByRole("button", {
              name: new RegExp(t.submit(), "i"),
            }),
          );

          expect(screen.queryByRole("listitem")).not.toBeInTheDocument();
        });
      });
    });
  });
});
