export const quoteServices = [
  "Structured Cabling",
  "CCTV & Security Cameras",
  "Fiber Optic Installation",
  "Network Rack Installation",
  "Access Control Systems",
  "Commercial Technology Installation",
  "Other / Not Sure",
] as const;
export const propertyTypes = ["Residential", "Commercial", "Other"] as const;
export const quoteFields = [
  "name",
  "email",
  "phone",
  "city",
  "service",
  "propertyType",
  "details",
] as const;
export type QuoteField = (typeof quoteFields)[number];
export type QuoteState = {
  status: "idle" | "success" | "error";
  message:
    | ""
    | "invalid"
    | "unavailable"
    | "sendError"
    | "success"
    | "error"
    | "rateLimited";
  fieldErrors?: Partial<Record<QuoteField, "invalid" | "invalidEmail">>;
};
