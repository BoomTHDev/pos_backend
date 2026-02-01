import { Context } from "hono";
import { ContentfulStatusCode } from "hono/utils/http-status";

export const ok = <TData, TStatus extends ContentfulStatusCode = 200>(
  c: Context,
  data: TData,
  status?: TStatus,
) => {
  const resolvedStatus = (status ?? 200) as TStatus;
  return c.json({ success: true, data }, resolvedStatus);
};

export const fail = <TStatus extends ContentfulStatusCode = 400>(
  c: Context,
  error: Error,
  status?: TStatus,
) => {
  const resolvedStatus = (status ?? 400) as TStatus;
  return c.json({ success: false, error: error.message }, resolvedStatus);
};
