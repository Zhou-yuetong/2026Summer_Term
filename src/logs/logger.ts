type LogLevel = 'info' | 'warn' | 'error' | 'debug';

const formatMessage = (level: LogLevel, message: string) => {
  const timestamp = new Date().toISOString();
  return `[Dashboard][${timestamp}][${level.toUpperCase()}] ${message}`;
};

export const logger = {
  info(message: string) {
    console.info(formatMessage('info', message));
  },
  warn(message: string) {
    console.warn(formatMessage('warn', message));
  },
  error(message: string) {
    console.error(formatMessage('error', message));
  },
  debug(message: string) {
    if (import.meta.env.DEV) {
      console.debug(formatMessage('debug', message));
    }
  }
};
