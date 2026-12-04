// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it } from "vitest";
import { initialValues } from "@/features/records/record-rules";
import { useRecords, useWriteRecord } from "@/features/records/use-records";
import { demoRepository } from "@/lib/api/record-service";
import { writeDemoSession } from "@/lib/auth/demo-session";
import {
  WorkspaceProvider,
  useWorkspace,
} from "@/providers/workspace-provider";

const values = {
  ...initialValues("patients"),
  pet: "Maple",
  speciesBreed: "Dog / Indie",
  caregiver: "Demo caregiver",
};

function PatientDirectory() {
  const patients = useRecords("patients");
  const write = useWriteRecord("patients");
  const { setOrganization } = useWorkspace();

  return (
    <>
      <ul>
        {patients.data?.items.map(({ id, values }) => (
          <li key={id}>{values.pet}</li>
        ))}
      </ul>
      <button onClick={() => write.mutate({ kind: "create", values })}>
        Add Maple
      </button>
      <button onClick={() => setOrganization("solo-practice")}>
        Switch practice
      </button>
    </>
  );
}

beforeEach(() => {
  demoRepository.reset();
  writeDemoSession({
    account: "clinic-demo",
    workspace: { organizationId: "green-paws", locationId: "pune-main" },
  });
});

afterEach(() => {
  cleanup();
  writeDemoSession(null);
});

it("refetches the list after a write and shows only the newly selected scope", async () => {
  render(
    <WorkspaceProvider>
      <PatientDirectory />
    </WorkspaceProvider>,
  );
  expect(await screen.findByText("Bruno")).toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: "Add Maple" }));
  expect(await screen.findByText("Maple")).toBeInTheDocument();
  expect(screen.queryByText("Pepper")).not.toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: "Switch practice" }));
  expect(await screen.findByText("Pepper")).toBeInTheDocument();
  expect(screen.queryByText("Maple")).not.toBeInTheDocument();
  expect(screen.queryByText("Bruno")).not.toBeInTheDocument();
});
