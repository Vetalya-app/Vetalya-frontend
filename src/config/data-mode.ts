const configuredMode = process.env.NEXT_PUBLIC_DATA_MODE ?? "mock";
if (configuredMode !== "api" && configuredMode !== "mock") {
  throw new Error("NEXT_PUBLIC_DATA_MODE must be mock or api.");
}

export const dataMode = configuredMode;
export const apiBaseUrl =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8080/api/v1";
