import z, { ZodError } from "zod";

export function getDtoError(error: ZodError) {
  return z.treeifyError(error);
}