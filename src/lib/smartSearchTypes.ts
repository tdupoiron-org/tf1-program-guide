export type SmartSearchEvent =
  | { type: "delta"; content: string }
  | { type: "programs"; programIds: string[] }
  | { type: "done"; programIds: string[] }
  | { type: "error"; message: string };
