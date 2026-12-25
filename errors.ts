export class EntryError extends Error {
  readonly reason: string;

  constructor(reason: string) {
    super(`entry: ${reason}`);
    this.name = "EntryError";
    this.reason = reason;
  }
}

export function isEntryError(error: unknown): error is EntryError {
  return error instanceof EntryError;
}
