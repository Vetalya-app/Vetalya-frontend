// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { FormField } from "@/components/ui/form-field";

afterEach(cleanup);

it("associates a visible field label and error with its input", () => {
  render(
    <FormField label="Pet" error="Enter pet.">
      {(attributes) => <input {...attributes} />}
    </FormField>,
  );

  const input = screen.getByRole("textbox", { name: "Pet" });
  expect(input).toHaveAttribute("aria-invalid", "true");
  expect(input).toHaveAccessibleDescription("Enter pet.");
});
