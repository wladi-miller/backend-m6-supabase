type LogLevel = "INFO" | "WARN" | "ERROR";

const formatMessage = (level: LogLevel, message: string, meta?: unknown) => {
  const timestamp = new Date().toISOString();
  return meta
    ? `[${timestamp}] [${level}] ${message} ${JSON.stringify(meta)}`
    : `[${timestamp}] [${level}] ${message}`;
};

export const logger = {
  info(message: string, meta?: unknown) {
    console.log(formatMessage("INFO", message, meta));
  },
  warn(message: string, meta?: unknown) {
    console.warn(formatMessage("WARN", message, meta));
  },
  error(message: string, meta?: unknown) {
    console.error(formatMessage("ERROR", message, meta));
  },
};
