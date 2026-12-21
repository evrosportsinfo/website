
type LogContext = Record<string, unknown>;

export const log = {
  info: (msg: string, ctx?: LogContext) => console.info(msg, ctx ?? ""),
  warn: (msg: string, ctx?: LogContext) => console.warn(msg, ctx ?? ""),
  error: (msg: string, ctx?: LogContext) => console.error(msg, ctx ?? ""),
};

export default log;
