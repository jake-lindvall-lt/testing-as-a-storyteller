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
import { ROLES } from "./types/role";

const chance = new Chance();

describe.each(SUPPORTED_LANGUAGES)(
  "💻💻💻 The Testing as a Storyteller Application: 🌍🌍🌍%s language",
  (language) => {
    beforeEach(() => {
      localStorage.clear();

      if (language === "spanish")
        localStorage.setItem(LANGUAGE_STORAGE_KEY, "spanish");
    });

    const t = LANGUAGES[language];

    describe("🔐🔐🔐 When on the Login screen, the user will have the option to toggle the theme and pick a role for login", () => {
      describe("🎨🎨🎨 Presentational behavior", () => {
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

      describe("🤌🤌🤌 Interactive behavior", () => {
        describe("🌚🌚🌚 The theme toggle, which changes from light to dark mode", () => {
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

    describe("📊📊📊 When on the Dashboard screen, the user can optionally see a greeting, and otherwise can interact with a submission form", () => {
      const ExpectationsByRole = ROLES.map((role) => ({
        role,
        buttonIcon: role === "CHAD" ? "💪" : "🤓",
        shouldExpectWelcome: role === "CHAD",
      }));

      describe.each(ExpectationsByRole)(
        "👤👤👤 When logged in as the $role $buttonIcon role",
        ({ role, buttonIcon, shouldExpectWelcome }) => {
          const loginAsCurrentRole = async () => {
            await userEvent.click(
              screen.getByRole("button", {
                name: new RegExp(t.loginAs(`${role} ${buttonIcon}`), "i"),
              }),
            );
          };

          describe("🎨🎨🎨 Presentational behavior", () => {
            it(`Shows the ${role} dashboard content${shouldExpectWelcome ? ", and a kind welcome message!" : ""}`, async () => {
              render(<App />);
              await loginAsCurrentRole();

              expect(
                screen.getByText(new RegExp(t.dashboardLede(role), "i")),
              ).toBeInTheDocument();
              if (shouldExpectWelcome) {
                expect(
                  screen.getByRole("heading", { level: 1 }),
                ).toHaveTextContent(new RegExp(t.welcome(role), "i"));
              }
            });
          });

          describe("🤌🤌🤌 Interactive behavior", () => {
            describe("🔙🔙🔙 The Back button, which serves as primary navigation", () => {
              it("Returns to Login when Back is pressed", async () => {
                render(<App />);
                await loginAsCurrentRole();

                await userEvent.click(
                  screen.getByRole("button", {
                    name: new RegExp(t.back(), "i"),
                  }),
                );
                expect(
                  screen.getByRole("heading", { level: 1 }),
                ).toHaveTextContent(t.login());
              });
            });

            describe("📝📝📝 The form input, which allows submitting to a local list of text items", () => {
              it("Appends to the list on submit", async () => {
                render(<App />);
                await loginAsCurrentRole();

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
                await loginAsCurrentRole();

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
                await loginAsCurrentRole();

                await userEvent.click(
                  screen.getByRole("button", {
                    name: new RegExp(t.submit(), "i"),
                  }),
                );

                expect(screen.queryByRole("listitem")).not.toBeInTheDocument();
              });
            });
          });
        },
      );
    });
  },
);
