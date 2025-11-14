import { ZodType } from "zod";
import { alertRef } from "../contexts/alertContext";

export function hZodValidate<T>(callback: () => void, data: T, schema: ZodType<T>) {
  const result = schema.safeParse(data);

  if (!result.success) {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    for (const _ of result.error.issues) {
      alertRef.setAlert({
        message: result.error.issues[0].message,
        type: "warning",
      });
    }
    return;
  }

  callback();
}
